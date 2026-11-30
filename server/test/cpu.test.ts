// Processor-time guards. The Workers free plan allows 10 ms per request, so work that grows with save size, or repeats per request, is kept out.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryD1 } from './sqlite-d1.ts';
import { call, draftEnv, results, seasonEnv, T0, W17 } from './helpers.ts';
import { handle } from '../src/api.ts';
import { authFor } from '../src/auth.ts';
import type { D1Like, D1Stmt } from '../src/d1.ts';

// Records every row the database hands back to the Worker that carries a save's text.
function watched(db: D1Like): { db: D1Like; loaded: string[] } {
  const loaded: string[] = [];
  const raw = new WeakMap<D1Stmt, D1Stmt>();
  const wrap = (s: D1Stmt, sql: string): D1Stmt => {
    const note = (rows: unknown[]) => { for (const r of rows) if (r && typeof r === 'object' && 'envelope' in r) loaded.push(sql); };
    const w: D1Stmt = {
      bind: (...v) => wrap(s.bind(...v), sql),
      first: async <T>() => { const r = await s.first<T>(); note([r]); return r; },
      all: async <T>() => { const r = await s.all<T>(); note(r.results); return r; },
      run: () => s.run(),
    };
    raw.set(w, s);
    return w;
  };
  return { db: { prepare: (sql) => wrap(db.prepare(sql), sql), batch: (stmts) => db.batch(stmts.map((s) => raw.get(s)!)) }, loaded };
}

test('only a download reads the save text back; listing, uploading, refusing and deleting do not', async () => {
  const w = watched(await memoryD1());
  const put = (rev: number, base: number | null, id = 's1') => call(w.db, 'u1', 'PUT', '/api/saves/nfl/A', { envelope: draftEnv('A', id, rev), base });
  assert.equal((await put(1, null)).status, 200);
  assert.equal((await put(2, 1)).status, 200);
  assert.equal((await put(1, 2, 's2')).status, 200);                       // a fork: archives inside the database
  assert.equal((await put(3, 1)).status, 409);                             // stale
  assert.equal((await put(3, null)).status, 409);                          // never seen
  const list = await call(w.db, 'u1', 'GET', '/api/saves');
  assert.deepEqual(list.json.saves.map((s: any) => [s.slot, s.saveId, s.serverRev, s.deleted]), [['A', 's2', 3, false]]);
  assert.equal((await call(w.db, 'u1', 'DELETE', '/api/saves/nfl/A', { base: 2 })).status, 409);
  assert.equal((await call(w.db, 'u1', 'DELETE', '/api/saves/nfl/A', { base: 3 })).status, 200);
  assert.deepEqual(w.loaded, []);
  assert.equal((await put(4, 4, 's2')).status, 200);
  const got = await call(w.db, 'u1', 'GET', '/api/saves/nfl/A');
  assert.equal(got.json.envelope.saveRevision, 4);
  assert.equal(w.loaded.length, 1, 'the download is the one read of the text');
});

test('the sign-in library is built once per environment, not once per request', async () => {
  const stmt = { bind: () => stmt, first: async () => null, all: async () => ({ results: [], meta: {} }), run: async () => ({ results: [], meta: {} }) };
  const env = { DB: { prepare: () => stmt, batch: async () => [], exec: async () => ({}) }, BASE_URL: 'https://play.76pancakes.workers.dev', BETTER_AUTH_SECRET: 'x'.repeat(40), GITHUB_CLIENT_ID: 'g', GITHUB_CLIENT_SECRET: 's' };
  const first = await authFor(env);
  assert.equal(await authFor(env), first);
  assert.notEqual(await authFor({ ...env, BASE_URL: 'https://other.example' }), first, 'a different environment gets its own');
});

// The free plan also allows 50 database calls per request (a batch counts as one), and each call costs processor time.
function counted(db: D1Like): { db: D1Like; calls: () => number; rows: () => number } {
  let calls = 0, rows = 0;
  const raw = new WeakMap<D1Stmt, D1Stmt>();
  const wrap = (s: D1Stmt): D1Stmt => {
    const w: D1Stmt = {
      bind: (...v) => wrap(s.bind(...v)),
      first: async <T>() => { calls++; const r = await s.first<T>(); if (r) rows++; return r; },
      all: async <T>() => { calls++; const r = await s.all<T>(); rows += r.results.length; return r; },
      run: () => { calls++; return s.run(); },
    };
    raw.set(w, s);
    return w;
  };
  return { db: { prepare: (sql) => wrap(db.prepare(sql)), batch: (stmts) => { calls++; return db.batch(stmts.map((s) => raw.get(s)!)); } }, calls: () => calls, rows: () => rows };
}

test('a large batch of finished seasons takes a handful of database calls, not one per season', async () => {
  const real = await memoryD1(), w = counted(real);
  const envelopes = Array.from({ length: 40 }, (_, i) => seasonEnv('A', 'many-' + (i % 39), 1, results(W17, [['Divisional', 'L']])));   // one repeat
  const r = await call(w.db, 'u1', 'POST', '/api/runs', { envelopes });
  assert.deepEqual(r.json, { inserted: 39, ignored: 1 });
  assert.ok(w.calls() <= 3, w.calls() + ' database calls');   // the schema check (once per server instance), the count, one batch
  assert.equal((await real.get('SELECT COUNT(*) n FROM runs')).n, 39);
});

test('statistics read back a handful of rows however long the ledger is', async () => {
  const real = await memoryD1(), w = counted(real);
  await real.run("WITH RECURSIVE n(i) AS (SELECT 0 UNION ALL SELECT i + 1 FROM n WHERE i < 1999) INSERT INTO runs SELECT 'u1','nfl','bulk' || i,0,CASE i % 2 WHEN 0 THEN 'Me' ELSE 'You' END,2026,'champion',1,0,0,1,0,0,0,NULL,'e','d','t','{}' FROM n");
  const r = await call(w.db, 'u1', 'GET', '/api/stats');
  assert.equal(r.json.runs, 2000); assert.equal(r.json.byFranchise.You.titles, 1000);
  assert.ok(w.rows() <= 8, w.rows() + ' rows read back');   // the migration record (2) and one row per franchise
});

test('a download and a shared link send the stored text as it is, without reading it as JSON and writing it again', async () => {
  const db = await memoryD1();
  assert.equal((await call(db, 'u1', 'PUT', '/api/saves/nfl/A', { envelope: draftEnv('A', 's1', 1), base: null })).status, 200);
  const marked = '{ "spaced" :  1.50 }';   // reading and rewriting it would change these characters
  await db.run('UPDATE saves SET envelope = ?', marked);
  const send = (path: string, user: string | null) => handle(new Request('http://x' + path, { headers: user ? { 'x-test-user': user } : {} }), { DB: db }, async (q) => q.headers.get('x-test-user'), T0);
  const got = await send('/api/saves/nfl/A', 'u1');
  assert.equal(got.headers.get('content-type'), 'application/json'); assert.equal(got.headers.get('cache-control'), 'no-store');
  assert.equal(await got.text(), '{"serverRev":1,"envelope":' + marked + '}');
  const mk = await call(db, 'u1', 'POST', '/api/shares', { sport: 'nfl', kind: 'save', slot: 'A' });
  const shared = await send('/api/share/' + mk.json.token, null);
  assert.equal(await shared.text(), '{"kind":"save","sport":"nfl","createdAt":"' + T0.toISOString() + '","snapshot":' + marked + '}');
});
