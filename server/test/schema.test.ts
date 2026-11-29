// Contract section 7: the Worker refuses to serve if the database is behind what the code needs, and /api/health reports it.
// `wrangler d1 migrations apply` records each applied file in the d1_migrations table; that table is what is checked.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { memoryD1 } from './sqlite-d1.ts';
import { call, draftEnv } from './helpers.ts';
import { MIGRATIONS } from '../src/schema.ts';
import worker from '../src/worker.ts';
import type { D1Like } from '../src/d1.ts';

const NEWEST = MIGRATIONS[MIGRATIONS.length - 1];
const put = (db: D1Like) => call(db, 'u1', 'PUT', '/api/saves/nfl/A', { envelope: draftEnv('A', 's1', 1), base: null });

test('the list the code requires is exactly the migration files, in order', () => {
  assert.deepEqual([...MIGRATIONS], readdirSync(new URL('../migrations/', import.meta.url)).filter((f) => f.endsWith('.sql')).sort());
});

test('health reports the newest applied migration', async () => {
  const r = await call(await memoryD1(), null, 'GET', '/api/health');
  assert.deepEqual([r.status, r.json], [200, { ok: true, apiVersion: '1', d1Migration: NEWEST }]);
});

test('a database missing the newest migration: health says so, and nothing is read or written', async () => {
  const db = await memoryD1({ applied: MIGRATIONS.slice(0, -1) });
  const h = await call(db, null, 'GET', '/api/health');
  assert.equal(h.status, 503);
  assert.deepEqual([h.json.ok, h.json.error, h.json.d1Migration, h.json.missing], [false, 'database-behind', MIGRATIONS.at(-2), [NEWEST]]);
  assert.equal(h.headers.get('retry-after'), '60');
  assert.equal(h.headers.get('x-api-version'), '1');
  const w = await put(db);
  assert.deepEqual([w.status, w.json.error], [503, 'database-behind']);
  assert.equal((await call(db, null, 'GET', '/api/share/anything')).status, 503);
  assert.equal((await db.get<{ n: number }>('SELECT count(*) AS n FROM saves')).n, 0);
});

test('a database that was never migrated is behind, not a crash', async () => {
  const h = await call(await memoryD1({ applied: null }), null, 'GET', '/api/health');
  assert.equal(h.status, 503);
  assert.deepEqual([h.json.error, h.json.d1Migration, h.json.missing], ['database-behind', null, [...MIGRATIONS]]);
});

test('applying the migration brings the running server back without a redeploy', async () => {
  const db = await memoryD1({ applied: MIGRATIONS.slice(0, -1) });
  assert.equal((await put(db)).status, 503);
  await db.run('INSERT INTO d1_migrations (name) VALUES (?)', NEWEST);
  assert.equal((await put(db)).status, 200);
});

test('a current database is checked once, not on every request', async () => {
  const inner = await memoryD1();
  let checks = 0;
  const db: D1Like = { prepare: (sql) => { if (sql.includes('d1_migrations')) checks++; return inner.prepare(sql); }, batch: (s) => inner.batch(s) };
  for (let i = 0; i < 3; i++) assert.equal((await call(db, 'u1', 'GET', '/api/saves')).status, 200);
  assert.equal(checks, 1);
});

test('a database ahead of the code serves: rolling the code back must not stop sync', async () => {
  const db = await memoryD1({ applied: [...MIGRATIONS, '0003_later.sql'] });
  const h = await call(db, null, 'GET', '/api/health');
  assert.deepEqual([h.status, h.json.d1Migration], [200, '0003_later.sql']);
});

test('the daily limit during the check still reads as sync paused', async () => {
  const db = await memoryD1();
  db.failWith("D1_ERROR: Your account has exceeded D1's free tier daily row read limit.");
  const r = await call(db, null, 'GET', '/api/health');
  assert.deepEqual([r.status, r.json.error], [503, 'sync-paused']);
});

test('any other database error is a server error, never reported as behind', async () => {
  const db = await memoryD1();
  db.failWith('D1_ERROR: Network connection lost.');
  const r = await call(db, null, 'GET', '/api/health');
  assert.deepEqual([r.status, r.json.error], [500, 'internal']);
});

test('sign-in is refused too while the database is behind, and a failing check does not throw', async () => {
  const env = (DB: D1Like) => ({ DB, BASE_URL: 'https://play.76pancakes.workers.dev', BETTER_AUTH_SECRET: 'x'.repeat(40), GITHUB_CLIENT_ID: 'g', GITHUB_CLIENT_SECRET: 's' });
  const ask = (DB: D1Like) => worker.fetch(new Request('https://play.76pancakes.workers.dev/api/auth/get-session'), env(DB) as never);
  const behind = await ask(await memoryD1({ applied: [] }));
  assert.deepEqual([behind.status, ((await behind.json()) as { error: string }).error], [503, 'database-behind']);
  const broken = await memoryD1();
  broken.failWith('D1_ERROR: Network connection lost.');
  assert.equal((await ask(broken)).status, 500);
});
