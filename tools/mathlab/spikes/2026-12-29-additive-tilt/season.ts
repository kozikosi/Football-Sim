// THROWAWAY SPIKE, not product code and not a test. Three questions about the 25 Nov pool tilt:
// (1) can the finishing target (a near scoring dial) be dropped, (2) can the per-matchup solve be replaced by one linear step,
// (3) do league games (strength spread + home edge) land inside the 18 Nov tolerances.
// Usage (repo root): node --experimental-strip-types tools/mathlab/spikes/2026-12-29-additive-tilt/season.ts [gamesPerLeague] [h] [leagueSeeds,comma] [variant,comma]
import fs from 'node:fs';
const R = new URL('../../../../colors', import.meta.url).pathname;
const imp = (p: string) => import(R + '/' + p);
const { makePack } = await imp('src/core/pack.ts');
const { gameKeyOf } = await imp('src/core/keyedrng.ts');
const { pexp } = await imp('src/core/pmath.ts');
const { makeRng } = await imp('src/core/rng.ts');
const { loadPools, sample, CALL, OC } = await imp('src/sports/nfl/sim/pools.ts');
const { runGame } = await import('../2026-11-25-pool-tilt/tiltgame.ts');
const { fixtureLeague } = await imp('test/nfl/fixture.ts');
const { matchupModel } = await imp('src/sports/nfl/engine/matchup.ts');
const { teamIdentity } = await imp('src/sports/nfl/engine/plans.ts');
const { simulateGame } = await imp('src/sports/nfl/engine/drives.ts');
const P = loadPools(makePack(JSON.parse(fs.readFileSync(R + '/../data/packs/nfl-pools-fit2023-2025.json', 'utf8'))));
const T = P.tuples;

// features: pass [yards, sack, turnover, td]; run [yards, turnover, td]; fg [made]
const feat = (j: number, call: number): number[] => {
  const to = T.oc[j] === OC.int || T.fum[j] === 1 ? 1 : 0;
  if (call === CALL.pass) return [T.yards[j] / 10, T.sack[j], to, T.td[j]];
  if (call === CALL.run) return [T.yards[j] / 5, to, T.td[j]];
  return [T.fg[j]];
};
const slotOf = (call: number) => (call === CALL.pass ? 0 : call === CALL.run ? 1 : call === CALL.fg ? 2 : -1);
const visits = [new Map<any, number>(), new Map<any, number>(), new Map<any, number>()];
for (let n = 0; n < 3000; n++) runGame(P, gameKeyOf('visit:' + n), { sampler: (pl: any, _t: number, call: number, u: number) => { const s = slotOf(call); if (s >= 0) visits[s]!.set(pl, (visits[s]!.get(pl) ?? 0) + 1); return sample(pl, u); } });
const tables = [CALL.pass, CALL.run, CALL.fg].map((call, s) => {
  const all = [...visits[s]!.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
  const W = all.reduce((t, x) => t + x[1], 0);
  const dim = [4, 3, 1][s]!;
  return { dim, pools: all.map(([pl, v]) => {
    const u = new Map<string, number>(), n: number[] = [], f: number[] = []; let prev = 0;
    for (let k = 0; k < pl.ids.length; k++) { const w = (pl.cum[k] - prev) / pl.total; prev = pl.cum[k]; const a = feat(pl.ids[k], call), key = a.join(','); const at = u.get(key); if (at === undefined) { u.set(key, n.length); n.push(w); f.push(...a); } else n[at]! += w; }
    return { w: v / W, n, f };
  }) };
});
function moments(t: any, g: number[], use: number[]) {
  const d = use.length, M = new Array(d).fill(0), C = use.map(() => new Array(d).fill(0));
  for (const p of t.pools) {
    let z = 0; const m = new Array(d).fill(0), s = use.map(() => new Array(d).fill(0));
    for (let k = 0; k < p.n.length; k++) { let e = 0; for (let c = 0; c < d; c++) e += g[c]! * p.f[k * t.dim + use[c]!]; const q = p.n[k] * pexp(e); z += q;
      for (let a = 0; a < d; a++) { const qa = q * p.f[k * t.dim + use[a]!]; if (!qa) continue; m[a] += qa; for (let b = 0; b < d; b++) s[a]![b] += qa * p.f[k * t.dim + use[b]!]; } }
    for (let a = 0; a < d; a++) { M[a] += p.w * m[a] / z; for (let b = 0; b < d; b++) C[a]![b] += p.w * (s[a]![b] / z - (m[a] / z) * (m[b] / z)); }
  }
  return { M, C };
}
function lin(A: number[][], b: number[]): number[] {
  const M = A.map((r, i) => [...r, b[i]!]), n = b.length;
  for (let i = 0; i < n; i++) for (let r = 0; r < n; r++) if (r !== i) { const f = M[r]![i]! / M[i]![i]!; for (let k = i; k <= n; k++) M[r]![k]! -= f * M[i]![k]!; }
  return M.map((r, i) => r[n]! / r[i]!);
}
// a variant says which features are steered (the rest follow) and how the solve is done
interface V { use: number[][]; kP: number; kR: number; exact: boolean; log?: boolean; kTD: number; kFG: number }
const FULL = [[0, 1, 2, 3], [0, 1, 2], [0]], NODIAL = [[0, 1, 2], [0, 1], []];
const VARIANTS: Record<string, V | null> = {
  legacy: null,
  neutral: { use: [[], [], []], kP: 0, kR: 0, exact: true, kTD: 0, kFG: 0 },
  dial: { use: FULL, kP: 0.85, kR: 0.85, exact: true, kTD: 1.5, kFG: 0.5 },
  nodial: { use: NODIAL, kP: 0.85, kR: 0.85, exact: true, kTD: 0, kFG: 0 },
  nodial11: { use: NODIAL, kP: 1.1, kR: 1.1, exact: true, kTD: 0, kFG: 0 },
  nodial13: { use: NODIAL, kP: 1.3, kR: 1.3, exact: true, kTD: 0, kFG: 0 },
  onestep: { use: NODIAL, kP: 0.85, kR: 0.85, exact: false, kTD: 0, kFG: 0 },
  onelog: { use: NODIAL, kP: 0.85, kR: 0.85, exact: false, log: true, kTD: 0, kFG: 0 },
};
const base = tables.map((t) => moments(t, new Array(t.dim).fill(0), [...Array(t.dim).keys()]));
let solveMs = 0, solveN = 0; const perr: number[] = [];
function solve(v: V, ratios: { pass: number; sack: number; to: number; rush: number; pts: number }): number[][] {
  const t0 = performance.now();
  const bp = base[0]!.M, br = base[1]!.M;
  const want = [[bp[0] * ratios.pass ** v.kP, bp[1] * ratios.sack, bp[2] * ratios.to, bp[3] * ratios.pts ** v.kTD], [br[0] * ratios.rush ** v.kR, br[1] * ratios.to, br[2] * ratios.pts ** v.kTD], [base[2]!.M[0] + v.kFG * (ratios.pts - 1)]];
  const out = tables.map((t, s) => {
    const use = v.use[s]!; const full = new Array(t.dim).fill(0); if (!use.length) return full;
    let g = new Array(use.length).fill(0);
    if (v.exact) { for (let it = 0; it < 12; it++) { const { M, C } = moments(t, g, use); const res = use.map((c, i) => want[s]![c]! - M[i]!); if (Math.max(...res.map((r, i) => Math.abs(r / want[s]![use[i]!]!))) < 1e-4) break; const d = lin(C, res); g = g.map((x, i) => x + Math.max(-0.75, Math.min(0.75, d[i]!))); } }
    else { const C = use.map((a) => use.map((b) => base[s]!.C[a]![b]!)); g = lin(C, use.map((c) => { const m0 = base[s]!.M[c]!; return v.log ? m0 * Math.log(want[s]![c]! / m0) : want[s]![c]! - m0; })); }
    use.forEach((c, i) => (full[c] = g[i]!)); return full;
  });
  solveMs += performance.now() - t0; solveN++;
  if (!v.exact) out.forEach((full, s) => { const use = v.use[s]!; if (!use.length) return; const { M } = moments(tables[s], use.map((c) => full[c]!), use); use.forEach((c, i) => perr.push(Math.abs(M[i]! / want[s]![c]! - 1))); });
  return out;
}
function samplerOf(gs: number[][][]) {
  const caches = [new Map<any, any>(), new Map<any, any>()];
  return (pl: any, team: number, call: number, u: number): number => {
    const s = slotOf(call); if (s < 0) return sample(pl, u);
    let c = caches[team]!.get(pl);
    if (!c) { const g = gs[team]![s]!; if (g.every((x) => x === 0)) return sample(pl, u);
      const cum = new Float64Array(pl.ids.length); let total = 0, prev = 0;
      for (let k = 0; k < pl.ids.length; k++) { const n = pl.cum[k] - prev; prev = pl.cum[k]; const a = feat(pl.ids[k], call); let e = 0; for (let i = 0; i < g.length; i++) e += g[i]! * a[i]!; total += n * pexp(e); cum[k] = total; }
      c = { cum, total }; caches[team]!.set(pl, c); }
    const target = u * c.total; let lo = 0, hi = c.cum.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (target < c.cum[m]!) hi = m; else lo = m + 1; }
    return pl.ids[lo];
  };
}
const GAMES = Number(process.argv[2] ?? 1000), H = Number(process.argv[3] ?? 0.03);
const SEEDS = (process.argv[4] ?? '4242,9001,11,12,13,14').split(',').map(Number);
const NAMES = (process.argv[5] ?? Object.keys(VARIANTS).join(',')).split(',');
const leagues = SEEDS.map((seed) => { const { teams, lg } = fixtureLeague(seed); return { seed, teams, lg, id: teams.map((t: any) => teamIdentity(t.ratings, lg)), m0: matchupModel(lg, lg, lg) }; });
// league centring: divide every ratio by its mean over all 32x31 matchups, so the average tilted target is the pool's own
const ratiosOf = (L: any, i: number, j: number, home: boolean) => { const A = L.teams[i], B = L.teams[j], m = matchupModel(A.ratings, B.ratings, L.lg, { off: L.id[i].off, def: L.id[j].def }), h = home ? pexp(H) : pexp(-H);
  return { pass: (m.expPass / L.m0.expPass) * h, rush: (m.expRush / L.m0.expRush) * h, sack: m.lamSack / L.m0.lamSack, to: m.lamTO / L.m0.lamTO, pts: 1 }; };
const KEYS = ['pass', 'rush', 'sack', 'to'] as const;
for (const L of leagues as any[]) { const c: any = { pass: 0, rush: 0, sack: 0, to: 0 }; for (let i = 0; i < 32; i++) for (let j = 0; j < 32; j++) if (i !== j) for (const home of [true, false]) { const r: any = ratiosOf(L, i, j, home); for (const k of KEYS) c[k] += r[k] / 1984; } L.c = c; }
const centred = (L: any, i: number, j: number, home: boolean) => { const r: any = ratiosOf(L, i, j, home); for (const k of KEYS) r[k] /= L.c[k]; return r; };
// cached: the solve per matchup; for the test matchups also the sampler (its per-pool tables are the other cost)
const solved = new Map<string, any>(), samplers = new Map<string, any>();
function game(L: any, i: number, j: number, key: string, keep = false) { const id = L.seed + ':' + i + ':' + j; let c = solved.get(id);
  if (!c) { const v = VARIANTS.nodial!, rh = centred(L, i, j, true), ra = centred(L, j, i, false); solved.set(id, c = { rh, ra, gs: [solve(v, rh), solve(v, ra)] }); }
  let s = samplers.get(id); if (!s) { s = samplerOf(c.gs); if (keep) samplers.set(id, s); }
  return { rh: c.rh, ra: c.ra, o: runGame(P, gameKeyOf(key), { sampler: s }) }; }
if (process.argv[6] === 'surrogate') {
  const x = (rh: any, ra: any) => [1, ...KEYS.map((k) => Math.log(rh[k]) - Math.log(ra[k]))];
  const margins: number[] = []; let tot = 0; const X: number[][] = [], y: number[] = [];
  const all = leagues as any[], train = all.slice(0, 3), test = all.slice(3, 6), rng = makeRng(99);
  const pair = () => { const i = Math.floor(rng.next() * 32); let j = Math.floor(rng.next() * 31); if (j >= i) j++; return [i, j] as const; };
  for (let n = 0; n < 45000; n++) { const L = train[n % 3], [i, j] = pair(); const { rh, ra, o } = game(L, i, j, 'fit:' + n); X.push(x(rh, ra)); y.push(o.points[0] > o.points[1] ? 1 : o.points[0] === o.points[1] ? 0.5 : 0); const m = o.points[0] - o.points[1]; margins.push(m); tot += o.points[0] + o.points[1]; }
  const N = margins.length, mu = margins.reduce((s, v) => s + v, 0) / N;
  const share = (f: (m: number) => boolean) => (100 * margins.filter(f).length / N).toFixed(1);
  console.log('centred season (fit leagues), games', N, '| margin SD', Math.sqrt(margins.reduce((s, v) => s + (v - mu) ** 2, 0) / N).toFixed(2), '| one-score', share((m) => Math.abs(m) <= 7), '| blowout', share((m) => Math.abs(m) >= 21), '| home win', (100 * y.reduce((s, v) => s + v, 0) / N).toFixed(1), '| pts/game', (tot / N).toFixed(1));
  let b = [0, 0, 0, 0, 0];                                        // logistic regression by Newton steps
  for (let it = 0; it < 12; it++) { const g = b.map(() => 0), Hs = b.map(() => b.map(() => 0));
    for (let n = 0; n < X.length; n++) { const r = X[n]!, p = 1 / (1 + Math.exp(-r.reduce((s, v, k) => s + v * b[k]!, 0))); for (let a = 0; a < 5; a++) { g[a]! += (y[n]! - p) * r[a]!; for (let c = 0; c < 5; c++) Hs[a]![c]! += p * (1 - p) * r[a]! * r[c]!; } }
    const d = lin(Hs, g); b = b.map((v, k) => v + d[k]!); }
  console.log('fitted [home, pass, rush, sack, turnover]', b.map((v) => +v.toFixed(3)).join(' '));
  const gap: number[] = [], sim: number[] = [], fit: number[] = [];
  for (let q = 0; q < 60; q++) { const L = test[q % 3], [i, j] = pair(); let w = 0, last: any; for (let n = 0; n < 4000; n++) { last = game(L, i, j, 'test:' + q + ':' + n, true); const o = last.o; w += o.points[0] > o.points[1] ? 1 : o.points[0] === o.points[1] ? 0.5 : 0; }
    const f = 1 / (1 + Math.exp(-x(last.rh, last.ra).reduce((s, v, k) => s + v * b[k]!, 0))); samplers.clear(); sim.push(w / 4000); fit.push(f); gap.push(Math.abs(f - w / 4000)); }
  const av = (v: number[]) => v.reduce((s, z) => s + z, 0) / v.length, ms = av(sim), mf = av(fit);
  const corr = sim.reduce((s, v, k) => s + (v - ms) * (fit[k]! - mf), 0) / Math.sqrt(sim.reduce((s, v) => s + (v - ms) ** 2, 0) * fit.reduce((s, v) => s + (v - mf) ** 2, 0));
  console.log('surrogate vs simulation on 60 matchups from 3 unseen leagues: corr', corr.toFixed(4), '| mean gap pts', (100 * av(gap)).toFixed(2), '| worst', (100 * Math.max(...gap)).toFixed(2), '| sim wp range', Math.min(...sim).toFixed(2), Math.max(...sim).toFixed(2), '| pure sampling noise mean gap would be about 0.6');
  process.exit(0);
}
console.log('target (real 2016-25)      margin SD 14.158+-10% | one-score 48.5+-4 | blowout(21+) 16.1+-3 | home win 54.8+-4');
for (const name of NAMES) {
  const v = VARIANTS[name]!; const margins: number[] = []; let total = 0, ms = 0; solveMs = 0; solveN = 0; perr.length = 0;
  const wpL: number[] = [], wpV: number[] = [];
  for (const L of leagues) {
    const rng = makeRng(L.seed * 31 + 5);
    for (let n = 0; n < GAMES; n++) {
      const i = Math.floor(rng.next() * 32); let j = Math.floor(rng.next() * 31); if (j >= i) j++;
      const A = L.teams[i], B = L.teams[j];
      const mh = matchupModel(A.ratings, B.ratings, L.lg, { off: L.id[i].off, def: L.id[j].def }), ma = matchupModel(B.ratings, A.ratings, L.lg, { off: L.id[j].off, def: L.id[i].def });
      const t0 = performance.now(); let hp: number, ap: number;
      if (!v) { const r = simulateGame(mh, ma, makeRng(n * 7919 + i * 101 + j), { playoff: false }); hp = r.homeScore; ap = r.awayScore; }
      else {
        const gs = [mh, ma].map((m: any, side) => { const h = side === 0 ? pexp(H) : pexp(-H); const zero = name === 'neutral';
          return zero ? tables.map((t) => new Array(t.dim).fill(0)) : solve(v, { pass: (m.expPass / L.m0.expPass) * h, rush: (m.expRush / L.m0.expRush) * h, sack: m.lamSack / L.m0.lamSack, to: m.lamTO / L.m0.lamTO, pts: (m.structPts + m.extraPts) / (L.m0.structPts + L.m0.extraPts) }); });
        const o = runGame(P, gameKeyOf(L.seed + ':' + n), { sampler: samplerOf(gs) }); hp = o.points[0]; ap = o.points[1];
      }
      ms += performance.now() - t0; margins.push(hp - ap); total += hp + ap;
    }
  }
  const N = margins.length, mean = margins.reduce((s, x) => s + x, 0) / N;
  const sd = Math.sqrt(margins.reduce((s, x) => s + (x - mean) ** 2, 0) / N);
  const share = (f: (m: number) => boolean) => (100 * margins.filter(f).length / N).toFixed(1);
  console.log(name.padEnd(9), 'games', N, '| margin SD', sd.toFixed(2), '| one-score', share((m) => Math.abs(m) <= 7), '| blowout', share((m) => Math.abs(m) >= 21), '| home win', ((100 * (margins.filter((m) => m > 0).length + 0.5 * margins.filter((m) => m === 0).length)) / N).toFixed(1),
    '| pts/game', (total / N).toFixed(1), '| ms/game', (ms / N).toFixed(2), solveN ? '| of which solve ' + (2 * solveMs / solveN).toFixed(2) : '', perr.length ? '| one-step miss mean/max % ' + (100 * perr.reduce((s, x) => s + x, 0) / perr.length).toFixed(2) + '/' + (100 * Math.max(...perr)).toFixed(1) : '');
}
