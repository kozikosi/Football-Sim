// End to end in workerd: the real Worker bundle (src/worker.ts + Better Auth + our API) on Miniflare's D1, with GitHub mocked at the network edge.
// Only with D1_BACKEND=miniflare. What it is not: production Cloudflare, or the real GitHub (the OAuth app, secrets and callback URL are the rehearsal).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { getMigrations } from 'better-auth/db/migration';
import { authOptions } from '../src/auth.ts';
import { MIGRATIONS } from '../src/schema.ts';
import { draftEnv } from './helpers.ts';

const live = process.env.D1_BACKEND === 'miniflare';
const ORIGIN = 'https://play.76pancakes.workers.dev';
let mf: Miniflare; let d1: any;

before(async () => {
  if (!live) return;
  const out = await build({ entryPoints: [new URL('../src/worker.ts', import.meta.url).pathname], bundle: true, format: 'esm', platform: 'neutral', conditions: ['workerd', 'worker', 'browser'], mainFields: ['module', 'main'], external: ['node:*'], write: false, logLevel: 'silent' });
  mf = new Miniflare(convertV4MiniflareOptions({
    modules: [{ type: 'ESModule', path: 'worker.mjs', contents: out.outputFiles[0].text }], modulesRoot: '.',
    compatibilityDate: '2026-08-06', compatibilityFlags: ['nodejs_compat'], d1Databases: { DB: 'e2e' },
    bindings: { BASE_URL: ORIGIN, BETTER_AUTH_SECRET: 'e2e-' + Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join(''), GITHUB_CLIENT_ID: 'e2e-client', GITHUB_CLIENT_SECRET: 'e2e-secret' },
    outboundService: async (req) => {
      const u = req.url;
      if (u.startsWith('https://github.com/login/oauth/access_token')) { const code = new URLSearchParams(await req.text()).get('code'); return Response.json({ access_token: 'tok-' + code, token_type: 'bearer', scope: 'read:user,user:email' }); }
      const who = (req.headers.get('authorization') ?? '').replace(/^(Bearer|token) tok-/i, '');
      if (u === 'https://api.github.com/user') return Response.json({ id: 1000 + who.length * 7 + who.charCodeAt(0), login: who, name: who, email: who + '@example.com', avatar_url: 'https://example.com/a.png' });
      if (u === 'https://api.github.com/user/emails') return Response.json([{ email: who + '@example.com', primary: true, verified: true }]);
      return new Response('blocked ' + u, { status: 502 });
    },
  }));
  d1 = await mf.getD1Database('DB');
  // Applied and recorded the way `wrangler d1 migrations apply` does it.
  await d1.prepare('CREATE TABLE d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL)').run();
  for (const f of MIGRATIONS) {
    for (const s of readFileSync(new URL('../migrations/' + f, import.meta.url), 'utf8').split(/;\s*\n/).map((x) => x.replace(/^(\s*--.*\n)+/g, '').trim()).filter(Boolean)) await d1.prepare(s).run();
    await d1.prepare('INSERT INTO d1_migrations (name) VALUES (?)').bind(f).run();
  }
});
after(async () => { if (mf) await mf.dispose(); });

const send = (path: string, init: RequestInit & { cookie?: string; origin?: string | null } = {}) => {
  const { cookie, origin = ORIGIN, ...rest } = init;
  const headers: Record<string, string> = { 'content-type': 'application/json', ...(rest.headers as Record<string, string> | undefined) };
  if (cookie) headers.cookie = cookie;
  if (origin) headers.origin = origin;
  return mf.dispatchFetch(ORIGIN + path, { redirect: 'manual', ...rest, headers });
};
const cookiePairs = (r: Response) => r.headers.getSetCookie().map((c) => c.split(';')[0]);
let addresses = 0;
async function login(user: string): Promise<{ cookie: string; setCookie: string }> {
  // Each sign-in comes from its own address, as separate players do, so the per-address limit is not what these tests meet.
  const start = await send('/api/auth/sign-in/social', { method: 'POST', headers: { 'cf-connecting-ip': '10.0.0.' + ++addresses }, body: JSON.stringify({ provider: 'github', callbackURL: '/' }) });
  assert.equal(start.status, 200);
  const state = new URL(((await start.json()) as any).url).searchParams.get('state')!;
  const cb = await send('/api/auth/callback/github?code=' + user + '&state=' + state, { cookie: cookiePairs(start).join('; ') });
  assert.equal(cb.status, 302);
  const session = cb.headers.getSetCookie().find((c) => c.includes('session_token'))!;
  assert.ok(session, 'the callback set a session cookie');
  return { cookie: session.split(';')[0], setCookie: session };
}

test('e2e: sign-in, isolation, CSRF, route allowlist, sign-out, token encryption', { skip: !live && 'needs D1_BACKEND=miniflare' }, async () => {
  // The migration file matches what Better Auth's D1 dialect expects (nothing left to create or add).
  const m = await getMigrations(authOptions({ DB: d1, BASE_URL: ORIGIN, BETTER_AUTH_SECRET: 'x'.repeat(40), GITHUB_CLIENT_ID: 'x', GITHUB_CLIENT_SECRET: 'x' }) as never);
  assert.deepEqual([m.toBeCreated.length, m.toBeAdded.length], [0, 0]);

  // Public, and anonymous is refused.
  assert.equal((await send('/api/health')).status, 200);
  assert.equal((await send('/api/saves')).status, 401);
  assert.equal(await (await send('/api/auth/get-session')).json(), null);

  const alice = await login('alice'), bob = await login('bob');
  for (const f of ['HttpOnly', 'Secure', 'SameSite=Lax', 'Max-Age=2592000']) assert.ok(alice.setCookie.includes(f), 'session cookie has ' + f + ': ' + alice.setCookie);

  // Alice writes; Bob, with his own real session, sees nothing of hers.
  const put = await send('/api/saves/nfl/A', { method: 'PUT', cookie: alice.cookie, body: JSON.stringify({ envelope: draftEnv('A', 'alice-lineage', 1), base: null }) });
  assert.equal(put.status, 200);
  assert.equal(((await (await send('/api/saves', { cookie: alice.cookie })).json()) as any).saves.length, 1);
  assert.deepEqual(((await (await send('/api/saves', { cookie: bob.cookie })).json()) as any).saves, []);
  assert.equal((await send('/api/saves/nfl/A', { cookie: bob.cookie })).status, 404);
  const bobWrite = await send('/api/saves/nfl/A', { method: 'PUT', cookie: bob.cookie, body: JSON.stringify({ envelope: draftEnv('A', 'bob-lineage', 1), base: 1 }) });
  assert.equal(bobWrite.status, 409); assert.ok(!(await bobWrite.text()).includes('alice'));
  assert.equal(((await (await send('/api/saves/nfl/A', { cookie: alice.cookie })).json()) as any).envelope.saveId, 'alice-lineage');

  // CSRF defence: a state-changing request from another origin, or with none, is refused before it reaches the API.
  for (const origin of ['https://evil.example', null])
    assert.equal((await send('/api/saves/nfl/A', { method: 'PUT', cookie: alice.cookie, origin, body: JSON.stringify({ envelope: draftEnv('A', 'alice-lineage', 2), base: 1 }) })).status, 403);
  assert.equal(((await (await send('/api/saves/nfl/A', { cookie: alice.cookie })).json()) as any).envelope.saveRevision, 1, 'the cross-origin write changed nothing');

  // Only the allowlisted auth routes exist.
  for (const [method, path] of [['POST', '/api/auth/sign-up/email'], ['POST', '/api/auth/sign-in/email'], ['POST', '/api/auth/change-email'], ['POST', '/api/auth/change-password'],
    ['POST', '/api/auth/delete-user'], ['POST', '/api/auth/set-password'], ['POST', '/api/auth/request-password-reset'], ['GET', '/api/auth/list-sessions'], ['POST', '/api/auth/update-user']])
    assert.equal((await send(path, { method, cookie: alice.cookie, body: method === 'POST' ? '{}' : undefined })).status, 404, method + ' ' + path);

  // GitHub's token is not stored in the clear.
  const acc = await d1.prepare('SELECT accessToken, providerId FROM account').all();
  assert.equal(acc.results.length, 2);
  for (const r of acc.results) { assert.equal(r.providerId, 'github'); assert.ok(!String(r.accessToken ?? '').includes('tok-'), 'access token is encrypted at rest'); }

  // Sign-out ends the session.
  assert.equal((await send('/api/auth/sign-out', { method: 'POST', cookie: alice.cookie, body: '{}' })).status, 200);
  assert.equal((await send('/api/saves', { cookie: alice.cookie })).status, 401);
  assert.equal((await send('/api/saves', { cookie: bob.cookie })).status, 200, "Bob's session is unaffected");
});

test('e2e: DELETE /api/account removes the user and every row, kills the session, spares others, and she can start over', { skip: !live && 'needs D1_BACKEND=miniflare' }, async () => {
  const carol = await login('carol'), dave = await login('dave');
  const del = (cookie: string, body: unknown, origin: string | null = ORIGIN) => send('/api/account', { method: 'DELETE', cookie, origin, body: JSON.stringify(body) });
  for (const c of [carol, dave])
    assert.equal((await send('/api/saves/nfl/A', { method: 'PUT', cookie: c.cookie, body: JSON.stringify({ envelope: draftEnv('A', 'lineage-' + c.cookie.slice(-6), 1), base: null }) })).status, 200);
  const userId = async (email: string) => ((await d1.prepare('SELECT id FROM "user" WHERE email = ?').bind(email).first()) as any)?.id as string | undefined;
  const carolId = (await userId('carol@example.com'))!, daveId = (await userId('dave@example.com'))!;
  assert.ok(carolId && daveId);

  assert.equal((await del(carol.cookie, { confirm: true }, 'https://evil.example')).status, 403, 'cross-origin delete refused');
  assert.equal((await del(carol.cookie, {})).status, 422, 'no confirm, no delete');
  assert.equal((await send('/api/saves', { cookie: carol.cookie })).status, 200);

  const r = await del(carol.cookie, { confirm: true });
  assert.equal(r.status, 200);
  assert.equal(((await r.json()) as any).deleted.users, 1);
  for (const t of ['saves', 'save_history', 'runs', 'shares']) assert.equal(((await d1.prepare(`SELECT COUNT(*) n FROM ${t} WHERE user_id = ?`).bind(carolId).first()) as any).n, 0, t);
  for (const t of ['session', 'account']) assert.equal(((await d1.prepare(`SELECT COUNT(*) n FROM "${t}" WHERE "userId" = ?`).bind(carolId).first()) as any).n, 0, t);
  assert.equal(await userId('carol@example.com'), undefined);
  assert.equal((await send('/api/saves', { cookie: carol.cookie })).status, 401, 'her old cookie no longer works');
  assert.equal((await send('/api/saves', { cookie: dave.cookie })).status, 200, "Dave's session is unaffected");
  assert.equal(((await (await send('/api/saves', { cookie: dave.cookie })).json()) as any).saves.length, 1);

  const again = await login('carol');
  assert.deepEqual(((await (await send('/api/saves', { cookie: again.cookie })).json()) as any).saves, [], 'a fresh, empty account');
  assert.notEqual(await userId('carol@example.com'), carolId, 'a new user id');
});

// Sign-in is the one part anyone on the internet can call, so it is checked from outside, as a stranger would call it.
const startSignIn = (headers: Record<string, string>, body: Record<string, unknown> = { provider: 'github', callbackURL: '/' }, extra: { cookie?: string; origin?: string | null } = {}) =>
  send('/api/auth/sign-in/social', { method: 'POST', headers, body: JSON.stringify(body), ...extra });

test('e2e: repeated sign-in attempts from one address are limited, and a made-up forwarding header buys no more', { skip: !live && 'needs D1_BACKEND=miniflare' }, async () => {
  const from = (ip: string, forged?: string) => startSignIn({ 'cf-connecting-ip': ip, ...(forged ? { 'x-forwarded-for': forged } : {}) });
  const seen: number[] = [];
  for (let i = 0; i < 5; i++) seen.push((await from('203.0.113.5', '198.51.100.' + i)).status);
  assert.deepEqual(seen, [200, 200, 200, 429, 429]);
  assert.equal((await from('203.0.113.6')).status, 200, 'another address is not affected');
});

test('e2e: sign-in never sends anyone to another site, another site cannot sign anyone out, and the error page repeats no markup', { skip: !live && 'needs D1_BACKEND=miniflare' }, async () => {
  const ip = (n: number) => ({ 'cf-connecting-ip': '192.0.2.' + n });
  let n = 10;
  for (const field of ['callbackURL', 'errorCallbackURL', 'newUserCallbackURL'])
    for (const url of ['https://evil.example/', '//evil.example/', '/\\evil.example/', ORIGIN + '.evil.example/'])
      assert.equal((await startSignIn(ip(n++), { provider: 'github', [field]: url })).status, 403, field + ' ' + url);
  const erin = await login('erin');
  assert.ok([401, 403].includes((await send('/api/auth/sign-out', { method: 'POST', cookie: erin.cookie, origin: 'https://evil.example', body: '{}' })).status));
  assert.equal((await send('/api/saves', { cookie: erin.cookie })).status, 200, 'still signed in');
  const page = await send('/api/auth/error?error=' + encodeURIComponent('<script>alert(1)</script>') + '&error_description=' + encodeURIComponent('"><img src=x onerror=alert(1)>'));
  const html = await page.text();
  assert.ok(!html.includes('<script>alert') && !html.includes('<img src=x'), html.slice(0, 400));
});
