// The player's own delete-account page (colors/public/account/, served at /account/ by every build). Its logic is driven against the real
// Worker handler and database; only the sign-in routes are stood in for. Clicked through in a browser by scripts/local-rehearsal.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryD1 } from './sqlite-d1.ts';
import { call, draftEnv } from './helpers.ts';
import { handle } from '../src/api.ts';
import type { D1Like } from '../src/d1.ts';
// @ts-ignore plain script shipped as it is
import { whoAmI, signInUrl, deleteMyAccount } from '../../colors/public/account/account.js';

// `cookie` is who the browser is signed in as; sign-out clears it.
function browser(db: D1Like, cookie: string | null, override?: (path: string) => Response | undefined) {
  const calls: { path: string; method: string; body: string }[] = [];
  const state = { cookie };
  const f = async (input: unknown, init: RequestInit = {}) => {
    const path = String(input);
    calls.push({ path, method: init.method ?? 'GET', body: String(init.body ?? '') });
    const o = override?.(path);
    if (o) return o;
    if (path === '/api/auth/get-session') return Response.json(state.cookie ? { user: { id: state.cookie, name: 'N ' + state.cookie, email: state.cookie + '@example.com' } } : null);
    if (path === '/api/auth/sign-in/social') return Response.json({ url: 'https://github.example/authorize' });
    if (path === '/api/auth/sign-out') { state.cookie = null; return Response.json({ success: true }); }
    const headers = new Headers(init.headers);
    if (state.cookie) headers.set('x-test-user', state.cookie);
    return handle(new Request('http://x' + path, { ...init, headers }), { DB: db }, async (r) => r.headers.get('x-test-user'));
  };
  return { f: f as typeof fetch, calls, state };
}
const saves = async (db: D1Like, user: string) => (await call(db, user, 'GET', '/api/saves')).json.saves.length;
async function twoPlayers() {
  const db = await memoryD1();
  for (const u of ['ann', 'ben']) assert.equal((await call(db, u, 'PUT', '/api/saves/nfl/A', { envelope: draftEnv('A', u + '-save', 1), base: null })).status, 200);
  return db;
}

test('says who is signed in, or that nobody is', async () => {
  const db = await memoryD1();
  assert.deepEqual(await whoAmI(browser(db, 'ann').f), { state: 'in', id: 'ann', name: 'N ann', email: 'ann@example.com' });
  assert.deepEqual(await whoAmI(browser(db, null).f), { state: 'out' });
});

test('a server that cannot answer is not reported as signed out', async () => {
  const db = await memoryD1();
  const down = browser(db, 'ann', () => Response.json({ error: 'not-configured', message: 'sign-in is not set up' }, { status: 503 }));
  assert.deepEqual(await whoAmI(down.f), { state: 'error', message: 'sign-in is not set up' });
  const dead = (async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch;
  assert.equal((await whoAmI(dead)).state, 'error');
});

test('sign-in comes back to this page', async () => {
  const b = browser(await memoryD1(), null);
  assert.deepEqual(await signInUrl(b.f), { ok: true, url: 'https://github.example/authorize' });
  assert.deepEqual(JSON.parse(b.calls[0].body), { provider: 'github', callbackURL: '/account/' });
});

test('delete removes this account only, then signs the browser out', async () => {
  const db = await twoPlayers();
  const b = browser(db, 'ann');
  assert.deepEqual(await deleteMyAccount(b.f, 'ann'), { ok: true });
  assert.equal(await saves(db, 'ann'), 0);
  assert.equal(await saves(db, 'ben'), 1);
  assert.equal(b.state.cookie, null);
});

test('if the browser has meanwhile signed in as someone else, nothing is deleted', async () => {
  const db = await twoPlayers();
  const b = browser(db, 'ben');                 // the page was opened as ann
  const r = await deleteMyAccount(b.f, 'ann');
  assert.equal(r.ok, false); assert.match(r.message, /different account/i);
  assert.equal(await saves(db, 'ann'), 1); assert.equal(await saves(db, 'ben'), 1);
  assert.equal(b.state.cookie, 'ben');
});

test('a refusal says nothing was deleted; a lost answer says it could not be confirmed', async () => {
  const db = await twoPlayers();
  const refused = await deleteMyAccount(browser(db, null).f, 'ann');
  assert.equal(refused.ok, false); assert.match(refused.message, /nothing was deleted/i);
  const lost = await deleteMyAccount((async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch, 'ann');
  assert.equal(lost.ok, false); assert.match(lost.message, /could not confirm/i);
  assert.equal(await saves(db, 'ann'), 1);
});
