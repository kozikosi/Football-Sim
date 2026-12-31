// port/goneOddsBatched.ts — S16 (the frame-budget finding, REPORT-S16 §3.7): the board's GONE% is 30 replays of the
// picks between the user's turns (the engine's goneodds.ts, reached through the seam). Run as ONE call it is a
// single main-thread task — measured on this sandbox: 2,518 ms on the desktop build, about 9.5 s at 4× CPU
// throttle (a mid-range phone) — so after every DRAFT tap the page froze and the "landed" feedback could not
// paint until the replays were over.
//
// The engine's function is pure and forks its stream PER REPLAY ('gone' + s), so the same 30 replays can run in
// small batches across tasks and recombine to the SAME numbers: batch k replays simulations [k·b, (k+1)·b) by
// handing the engine an rng whose fork('gone' + s) resolves to the base rng's 'gone' + (offset + s). Each batch
// returns counts / b; the integer counts are recovered exactly and summed, and divided by `sims` ONCE at the end
// — the engine's own last line. The batteries prove the equality (goneOddsBatched ≡ goneOdds, entry for entry).
//
// Pure TypeScript, no DOM. The yield, the staleness check and the task budget are injected.
import { goneOdds } from './seam.ts';

export interface GoneOddsLike { picksBetween: number; sims: number; gone: ReadonlyMap<string, number> }
/** The engine's Rng shape, structural — the seam stays the one door to the engine (no engine type import here). */
export interface RngLike { next(): number; int(lo: number, hi: number): number; normal(): number; pick<T>(xs: readonly T[]): T; fork(label: string): RngLike }
export type DraftStateLike = Parameters<typeof goneOdds>[0];

export interface BatchOptions {
  /** between batches; default: one macrotask */
  yield?: () => Promise<void>;
  /** true when a newer request has retired this one — the loop stops and resolves null */
  isStale?: () => boolean;
  /** the budget of one batch in ms (default 80); a batch is never smaller than one replay */
  maxTaskMs?: number;
  /** after each batch: replays done, replays total */
  onBatch?: (done: number, of: number) => void;
}

/** An rng that replays simulations [offset, offset + n) of the base rng's 'gone' series as if they were [0, n). */
export function replayOffset(base: RngLike, offset: number): RngLike {
  return {
    next: () => base.next(), int: (lo, hi) => base.int(lo, hi), normal: () => base.normal(), pick: (xs) => base.pick(xs),
    fork: (label) => { const m = /^gone(\d+)$/.exec(label); return m ? base.fork(`gone${offset + Number(m[1])}`) : base.fork(label); },
  };
}

/** goneOdds(…, sims) with the main thread released between batches. Resolves the same value as the one-call
 *  form, or null when retired. Throws exactly what the engine throws (it is not the user's pick). */
export async function goneOddsBatched(st: DraftStateLike, userTeam: number, rng: RngLike, sims = 30, o: BatchOptions = {}): Promise<GoneOddsLike | null> {
  const yield_ = o.yield ?? (() => new Promise<void>((r) => setTimeout(r, 0)));
  const budget = o.maxTaskMs ?? 80;
  // one replay first: it carries the engine's own early return (no picks between the user's turns) and times a batch
  const t0 = performance.now();
  const first = goneOdds(st as DraftStateLike, userTeam, replayOffset(rng, 0), 1);
  const perReplay = Math.max(0.05, performance.now() - t0);
  const counts = new Map<string, number>();
  const add = (part: GoneOddsLike, n: number) => { for (const [id, p] of part.gone) counts.set(id, (counts.get(id) ?? 0) + Math.round(p * n)); };
  add(first, 1);
  let done = 1;
  o.onBatch?.(done, sims);
  while (done < sims) {
    if (o.isStale?.()) return null;
    // nothing to replay (the engine returned at once): finish without yielding thirty times
    if (first.gone.size === 0 && perReplay < 5) { add(goneOdds(st as DraftStateLike, userTeam, replayOffset(rng, done), sims - done), sims - done); done = sims; break; }
    const n = Math.max(1, Math.min(sims - done, Math.floor(budget / perReplay)));
    add(goneOdds(st as DraftStateLike, userTeam, replayOffset(rng, done), n), n);
    done += n;
    o.onBatch?.(done, sims);
    if (done < sims) await yield_();
  }
  if (o.isStale?.()) return null;
  return { picksBetween: first.picksBetween, sims, gone: new Map([...counts].map(([id, c]) => [id, c / sims])) };
}
