import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryD1 } from './sqlite-d1.ts';
import type { TestDb } from './sqlite-d1.ts';
import { call, results, seasonEnv, weekEnv, W17 } from './helpers.ts';

const post = (db: TestDb, ...envs: unknown[]) => call(db, 'u1', 'POST', '/api/runs', { envelopes: envs });
const row = (db: TestDb, saveId: string) => db.get('SELECT * FROM runs WHERE save_id = ?', saveId);

test('20-0: a 17-0 team that wins three playoff games is both undefeated and perfect', async () => {
  const db = await memoryD1();
  assert.equal((await post(db, seasonEnv('A', 'p', 1, results(W17, [['Divisional', 'W'], ['Conference', 'W'], ['Super Bowl', 'W']])))).json.inserted, 1);
  const r = await row(db, 'p');
  assert.deepEqual([r.w, r.l, r.undefeated, r.perfect, r.outcome], [17, 0, 1, 1, 'champion']);
});

test('17-0 then out in the Divisional: undefeated, not perfect, outcome divisional', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 'q', 1, results(W17, [['Divisional', 'L']])));
  const r = await row(db, 'q');
  assert.deepEqual([r.undefeated, r.perfect, r.outcome], [1, 0, 'divisional']);
});

test('a champion with a regular-season loss: not undefeated, not perfect', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 'r', 1, results('WWWWWWWWWWWWWWWWL', [['Wild Card', 'W'], ['Divisional', 'W'], ['Conference', 'W'], ['Super Bowl', 'W']])));
  const r = await row(db, 'r');
  assert.deepEqual([r.w, r.l, r.undefeated, r.perfect, r.outcome], [16, 1, 0, 0, 'champion']);
});

test('missed playoffs; and a tie breaks "undefeated"', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 's', 1, results('WWWWWWWWLLLLLLLLL')));
  assert.equal((await row(db, 's')).outcome, 'missed-playoffs');
  await post(db, seasonEnv('B', 't', 1, results('WWWWWWWWWWWWWWWWT')));
  const t = await row(db, 't'); assert.deepEqual([t.t, t.undefeated], [1, 0]);
});

test('the server recomputes: a lying userOutcome in the payload is ignored', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 'liar', 1, results(W17, [['Divisional', 'W'], ['Conference', 'L']]), { userOutcome: 'champion' }));
  assert.equal((await row(db, 'liar')).outcome, 'conference');
  assert.equal((await row(db, 'liar')).perfect, 0);
});

test('replaying a run (retry, or a migration run twice) changes nothing', async () => {
  const db = await memoryD1();
  const e = seasonEnv('A', 'once', 3, results(W17, [['Divisional', 'L']]), { run: 2 });
  assert.deepEqual((await post(db, e)).json, { inserted: 1, ignored: 0 });
  assert.deepEqual((await post(db, e)).json, { inserted: 0, ignored: 1 });
  assert.equal((await db.get('SELECT COUNT(*) n FROM runs')).n, 1);
});

test('an unfinished season, a non-season save, or a run that does not end the season is refused', async () => {
  const db = await memoryD1();
  assert.equal((await post(db, seasonEnv('A', 'x', 1, results(W17), { statsRecorded: false }))).status, 422);
  assert.equal((await post(db, seasonEnv('A', 'y', 1, results(W17, [['Divisional', 'W']])))).status, 422, 'still alive after a win before the Super Bowl');
  assert.equal((await post(db, { not: 'an envelope' })).status, 422);
  assert.equal((await call(db, 'u1', 'POST', '/api/runs', { envelopes: [] })).status, 422);
  assert.equal((await db.get('SELECT COUNT(*) n FROM runs')).n, 0);
});

test('stats are folds over the ledger', async () => {
  const db = await memoryD1();
  await post(db,
    seasonEnv('A', 'a1', 1, results(W17, [['Divisional', 'W'], ['Conference', 'W'], ['Super Bowl', 'W']])),
    seasonEnv('B', 'a2', 1, results(W17, [['Divisional', 'L']])),
    seasonEnv('C', 'a3', 1, results('WWWWWWWWLLLLLLLLL')));
  const s = (await call(db, 'u1', 'GET', '/api/stats')).json;
  assert.deepEqual([s.runs, s.titles, s.superBowls, s.playoffs, s.undefeatedSeasons, s.perfectSeasons], [3, 1, 1, 2, 2, 1]);
  assert.equal(s.byFranchise.Me.runs, 3);
  // one entry per team, with what the screens need for its medal: playoff games won and 20-0 seasons. No numeric score (Owner, 30 Dec).
  assert.deepEqual(s.byFranchise.Me, { runs: 3, titles: 1, superBowls: 1, playoffs: 2, playoffWins: 3, perfect: 1, bestWins: 17, bestLosses: 0, bestTies: 0 });
  assert.equal('legendPoints' in s, false);
});

test('playoff wins: a loss in the first playoff game adds none, and a home or road win both count', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 'w1', 1, results(W17, [['Wild Card', 'L']])));
  assert.equal((await call(db, 'u1', 'GET', '/api/stats')).json.byFranchise.Me.playoffWins, 0);
  await post(db, seasonEnv('B', 'w2', 1, results(W17, [['Wild Card', 'W'], ['Divisional', 'L']])));
  const road = seasonEnv('C', 'w3', 1, results(W17, [['Wild Card', 'W'], ['Divisional', 'L']]));
  const g = (road as any).payload.userResults[17]; [g.home, g.away, g.hs, g.as] = [g.away, g.home, g.as, g.hs];
  await post(db, road);
  assert.equal((await call(db, 'u1', 'GET', '/api/stats')).json.byFranchise.Me.playoffWins, 2);
});

test('the best record is one real season: most wins, then fewest losses', async () => {
  const db = await memoryD1();
  await post(db,
    seasonEnv('A', 'b1', 1, results('WWWWWWWWWWWWLLLLL')),
    seasonEnv('B', 'b2', 1, results('WWWWWWWWWWWWLLLLT')),
    seasonEnv('C', 'b3', 1, results('WWWWWWWWWWLLLLLLL')));
  const me = (await call(db, 'u1', 'GET', '/api/stats')).json.byFranchise.Me;
  assert.deepEqual([me.bestWins, me.bestLosses, me.bestTies], [12, 4, 1]);
});

test('an empty ledger has no franchises', async () => {
  const db = await memoryD1();
  assert.deepEqual((await call(db, 'u1', 'GET', '/api/stats')).json.byFranchise, {});
});

test('"perfect" needs the title: all wins but no playoff run is not perfect', async () => {
  const db = await memoryD1();
  await post(db, seasonEnv('A', 'np', 1, results(W17)));
  const r = await row(db, 'np'); assert.deepEqual([r.outcome, r.undefeated, r.perfect], ['missed-playoffs', 1, 0]);
});

test('a week save is refused as a run with a 422 (never a 500), even when it claims statsRecorded', async () => {
  const db = await memoryD1();
  const r = await post(db, weekEnv('A', 'wk', 1));
  assert.equal(r.status, 422); assert.match(r.json.message, /finished season/);
});

test('a team name that is also a built-in object word is just a name, and touches nothing shared', async () => {
  const db = await memoryD1();
  const names = ['__proto__', 'constructor', 'toString'];
  const envs = names.map((name, i) => {
    const e = seasonEnv('A', 'odd-' + i, 1, results(W17, [['Divisional', 'L']])) as any;
    e.payload.userTeam = name;
    for (const g of e.payload.userResults) g.home = name;
    return e;
  });
  assert.equal((await post(db, ...envs)).json.inserted, 3);
  try {
    const s = (await call(db, 'u1', 'GET', '/api/stats')).json;
    for (const k of ['runs', 'titles', 'superBowls', 'playoffs', 'playoffWins', 'perfect', 'bestWins', 'bestLosses', 'bestTies']) {
      assert.equal(({} as any)[k], undefined, 'every object in the server gained a "' + k + '" field');
      assert.equal((Object as any)[k], undefined); assert.equal((Object.prototype.toString as any)[k], undefined);
    }
    assert.deepEqual(Object.keys(s.byFranchise).sort(), [...names].sort());
    for (const n of names) assert.deepEqual(Object.getOwnPropertyDescriptor(s.byFranchise, n)!.value, { runs: 1, titles: 0, superBowls: 0, playoffs: 1, playoffWins: 0, perfect: 0, bestWins: 17, bestLosses: 0, bestTies: 0 });
  } finally { for (const k of ['runs', 'titles', 'superBowls', 'playoffs', 'playoffWins', 'perfect', 'bestWins', 'bestLosses', 'bestTies']) delete (Object.prototype as any)[k]; }
});

test('statistics match a plain count of the ledger, over many mixed runs', async () => {
  const db = await memoryD1();
  const outcomes = ['missed-playoffs', 'wild-card', 'divisional', 'conference', 'super-bowl-loss', 'champion'];
  let x = 7; const rnd = (n: number) => { x = (x * 48271) % 2147483647; return x % n; };
  const rows = Array.from({ length: 300 }, (_, i) => ({ i, franchise: 'F' + rnd(5), outcome: outcomes[rnd(6)], w: rnd(18), undefeated: rnd(4) === 0 ? 1 : 0, perfect: rnd(7) === 0 ? 1 : 0 }));
  for (const r of rows) await db.run("INSERT INTO runs VALUES ('u1','nfl',?,0,?,2026,?,?,0,0,0,0,?,?,NULL,'e','d','t','{}')", 'g' + r.i, r.franchise, r.outcome, r.w, r.undefeated, r.perfect);
  await db.run("INSERT INTO runs VALUES ('other','nfl','z',0,'F0',2026,'champion',17,0,0,0,0,1,1,NULL,'e','d','t','{}')");
  const want: any = { runs: 300, titles: 0, superBowls: 0, playoffs: 0, undefeatedSeasons: 0, perfectSeasons: 0, byFranchise: {} };
  for (const r of rows) {
    const f = (want.byFranchise[r.franchise] ??= { runs: 0, titles: 0, superBowls: 0, playoffs: 0, playoffWins: 0, perfect: 0, bestWins: 0, bestLosses: 0, bestTies: 0 });
    f.runs++; f.bestWins = Math.max(f.bestWins, r.w);
    if (r.outcome === 'champion') { want.titles++; f.titles++; }
    if (r.outcome === 'champion' || r.outcome === 'super-bowl-loss') { want.superBowls++; f.superBowls++; }
    if (r.outcome !== 'missed-playoffs') { want.playoffs++; f.playoffs++; }
    want.undefeatedSeasons += r.undefeated; want.perfectSeasons += r.perfect;
    f.perfect += r.perfect;
  }
  assert.deepEqual((await call(db, 'u1', 'GET', '/api/stats')).json, want);
});
