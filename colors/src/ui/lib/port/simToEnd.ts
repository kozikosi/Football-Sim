// Sim to End: every remaining pick is made by the CPU logic, the user's included (as w89's button did).
// Returns a finished SaveRecord for the store to LOAD; the store validates it like any save. The input is not changed.
import { restoreDraft } from '../../../sports/nfl/app/store.ts';
import type { SaveRecord } from '../../../sports/nfl/app/store.ts';
import { applyPick, cpuChoose } from '../../../sports/nfl/engine/draft.ts';
import { makeRng } from '../../../core/rng.ts';

export function finishedRecord(rec: SaveRecord): SaveRecord {
  const st = restoreDraft(rec), cpu = makeRng(rec.seed).fork('cpu');   // the store's own CPU stream
  while (st.pos < st.order.length) {
    const team = st.order[st.pos]!;
    const c = cpuChoose(st, team, cpu.fork('p' + st.pos));
    applyPick(st, team, c.player, c.slot);
  }
  return { ...rec, picks: st.log.map((k) => ({ overall: k.overall, team: k.team, pid: k.player.id, slot: k.slot })) };
}
