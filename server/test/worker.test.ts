// The deployed entry point with the real sign-in library in front, where handle()'s injected sign-in cannot show what goes wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { memoryD1 } from './sqlite-d1.ts';
import { draftEnv } from './helpers.ts';
import worker from '../src/worker.ts';
import { handle } from '../src/api.ts';

const ORIGIN = 'https://play.76pancakes.workers.dev';
const SECRET = 'worker-test-' + 'k7!Qz2#mVx9@'.repeat(4);

async function signedIn() {
  const db = await memoryD1();
  const now = new Date().toISOString(), later = new Date(Date.now() + 864e5 * 30).toISOString();
  await db.run('INSERT INTO "user" (id, name, email, "emailVerified", image, "createdAt", "updatedAt") VALUES (\'u\', \'u\', \'u@example.com\', 1, NULL, ?, ?)', now, now);
  await db.run('INSERT INTO "session" VALUES (\'s\', ?, \'tok\', ?, ?, NULL, NULL, \'u\')', later, now, now);
  const env = { DB: db, BASE_URL: ORIGIN, BETTER_AUTH_SECRET: SECRET, GITHUB_CLIENT_ID: 'g', GITHUB_CLIENT_SECRET: 's' };
  const cookie = '__Secure-better-auth.session_token=' + encodeURIComponent('tok.' + createHmac('sha256', SECRET).update('tok').digest('base64'));
  const send = async (method: string, path: string, body?: unknown) => {
    const r = await worker.fetch(new Request(ORIGIN + path, { method, headers: { cookie, origin: ORIGIN, 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }), env);
    return { status: r.status, retryAfter: r.headers.get('retry-after'), json: await r.json() as any };
  };
  return { db, send };
}

test('at the daily database limit a signed-in sync request is told to pause, not that the server broke', async () => {
  const { db, send } = await signedIn();
  assert.deepEqual((await send('GET', '/api/saves')).json, { saves: [] });
  for (const kind of ['read', 'write']) {
    db.failWith(`D1_ERROR: Your account has exceeded D1's free tier daily row ${kind} limit. Upgrade to a paid plan or wait until tomorrow (midnight UTC) to continue.`);
    for (const r of [await send('GET', '/api/saves'), await send('PUT', '/api/saves/nfl/A', { envelope: draftEnv('A', 's1', 1), base: null })]) {
      assert.equal(r.status, 503, kind); assert.equal(r.json.error, 'sync-paused');
      assert.ok(Number(r.retryAfter) >= 60 && Number(r.retryAfter) <= 86400, 'retry-after ' + r.retryAfter);
    }
  }
  db.failWith('D1_ERROR: Network connection lost.');
  assert.equal((await send('GET', '/api/saves')).status, 500, 'any other database failure is still an error');
});

test('an unexpected failure is written to the server log with its cause, and the visitor is told nothing about it', async (t) => {
  const db = await memoryD1(), logged = t.mock.method(console, 'error', () => {});
  db.failWith('D1_ERROR: something broke inside');
  const r = await handle(new Request(ORIGIN + '/api/saves'), { DB: db }, async () => 'u');
  assert.deepEqual([r.status, await r.json()], [500, { error: 'internal', message: 'unexpected error' }]);
  assert.equal(logged.mock.callCount(), 1);
  assert.match(logged.mock.calls[0].arguments.map(String).join(' '), /GET \/api\/saves.*something broke inside/);
});

test('a shared link\'s secret is not written to the server log', async (t) => {
  const db = await memoryD1(), logged = t.mock.method(console, 'error', () => {});
  db.failWith('D1_ERROR: something broke inside');
  assert.equal((await handle(new Request(ORIGIN + '/api/share/0123456789abcdef0123456789abcdef'), { DB: db }, async () => null)).status, 500);
  const line = logged.mock.calls[0].arguments.map(String).join(' ');
  assert.ok(line.includes('/api/share/') && !line.includes('0123456789abcdef'), line);
});

test('the first signed-in request on a fresh server does not stop to read the table layout: our migration record already says it is current', async () => {
  const { db, send } = await signedIn(), asked: string[] = [], prepare = db.prepare;
  db.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  assert.equal((await send('GET', '/api/saves')).status, 200);
  assert.deepEqual(asked.filter((q) => /pragma|sqlite_(master|schema)/i.test(q)), []);
  assert.ok(asked.length <= 4, asked.length + ' queries:\n' + asked.join('\n'));   // migration record, session, user, save list
});

// Between the first deploy and the step that sets the secrets, the library would fall back to a secret that is printed in its public source.
test('with no session secret, or a short one, nobody is signed in and the reply says the server is not set up', async (t) => {
  const logged = t.mock.method(console, 'error', () => {});
  const db = await memoryD1();
  for (const BETTER_AUTH_SECRET of [undefined, '', 'too-short', 'better-auth-secret-12345678901234567890']) {
    const env = { DB: db, BASE_URL: ORIGIN, BETTER_AUTH_SECRET: BETTER_AUTH_SECRET as string, GITHUB_CLIENT_ID: 'g', GITHUB_CLIENT_SECRET: 's' };
    for (const [method, path, body] of [['GET', '/api/saves', undefined], ['GET', '/api/auth/get-session', undefined], ['POST', '/api/auth/sign-in/social', '{"provider":"github"}']] as const) {
      const r = await worker.fetch(new Request(ORIGIN + path, { method, headers: { origin: ORIGIN, 'content-type': 'application/json' }, body }), env);
      assert.deepEqual([r.status, ((await r.json()) as any).error, r.headers.get('retry-after')], [503, 'not-configured', '60'], method + ' ' + path + ' with ' + BETTER_AUTH_SECRET);
    }
    assert.equal((await worker.fetch(new Request(ORIGIN + '/api/health'), env)).status, 200, 'the health check still answers');
  }
  assert.ok(logged.mock.calls.some((c) => c.arguments.join(' ').includes('BETTER_AUTH_SECRET')), 'the log names what is missing');
});
