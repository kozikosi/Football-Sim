// Every way to sign up, end to end in workerd with the outside services mocked at the network edge (D1_BACKEND=miniflare only).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { MIGRATIONS } from '../src/schema.ts';
import worker from '../src/worker.ts';
import { memoryD1 } from './sqlite-d1.ts';

const live = process.env.D1_BACKEND === 'miniflare';
const skip = !live && 'needs D1_BACKEND=miniflare';
const ORIGIN = 'https://play.76pancakes.workers.dev';
const SOCIAL = ['github', 'google', 'discord', 'microsoft', 'facebook', 'twitch'];
const keys = Object.fromEntries(SOCIAL.flatMap((p) => [[p.toUpperCase() + '_CLIENT_ID', p + '-id'], [p.toUpperCase() + '_CLIENT_SECRET', p + '-secret']]));
const jwt = (o: object) => [{ alg: 'none' }, o].map((x) => Buffer.from(JSON.stringify(x)).toString('base64url')).join('.') + '.x';
const oid = '11111111-2222-3333-4444-555555555555';
let mf: Miniflare; let d1: any;

before(async () => {
  if (!live) return;
  const out = await build({ entryPoints: [new URL('../src/worker.ts', import.meta.url).pathname], bundle: true, format: 'esm', platform: 'neutral', conditions: ['workerd', 'worker', 'browser'], mainFields: ['module', 'main'], external: ['node:*'], write: false, logLevel: 'silent' });
  mf = new Miniflare(convertV4MiniflareOptions({
    modules: [{ type: 'ESModule', path: 'worker.mjs', contents: out.outputFiles[0].text }], modulesRoot: '.',
    compatibilityDate: '2026-08-06', compatibilityFlags: ['nodejs_compat'], d1Databases: { DB: 'signin' },
    bindings: { BASE_URL: ORIGIN, BETTER_AUTH_SECRET: 's'.repeat(48), ...keys },
    // one player, "pat", at every service; each answer carries a real-looking email that must not be kept
    outboundService: async (req) => {
      const u = new URL(req.url), at = u.host + decodeURIComponent(u.pathname);
      const claims = { sub: 'pat-1', oid, tid: '9188040d-6c67-4c5b-b112-36a304b66dad', name: 'Pat', preferred_username: 'Pat', email: 'pat@example.com', email_verified: true, picture: 'https://example.com/p.png', aud: 'x', iss: 'x', exp: 9999999999 };
      if (/token$/.test(u.pathname) && u.pathname !== '/debug_token') return Response.json({ access_token: 'tok', token_type: 'bearer', expires_in: 3600, id_token: at.startsWith('graph.facebook') ? undefined : jwt(claims), scope: '' });
      if (at === 'api.github.com/user') return Response.json({ id: 7, login: 'pat', name: 'Pat', email: 'pat@example.com', avatar_url: 'https://example.com/p.png' });
      if (at === 'api.github.com/user/emails') return Response.json([{ email: 'pat@example.com', primary: true, verified: true }]);
      if (at === 'discord.com/api/users/@me') return Response.json({ id: '80351110224678912', username: 'pat', global_name: 'Pat', discriminator: '0', avatar: null });   // no email at all
      if (u.pathname === '/debug_token') return Response.json({ data: { is_valid: true, app_id: 'facebook-id', user_id: '42' } });
      if (u.host === 'graph.facebook.com') return Response.json({ id: '42', name: 'Pat', picture: { data: { url: 'https://example.com/p.png' } } });   // no email
      return new Response('blocked ' + at, { status: 502 });
    },
  }));
  d1 = await mf.getD1Database('DB');
  await d1.prepare('CREATE TABLE d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL)').run();
  for (const f of MIGRATIONS) {
    for (const s of readFileSync(new URL('../migrations/' + f, import.meta.url), 'utf8').split(/;\s*\n/).map((x) => x.replace(/^(\s*--.*\n)+/g, '').trim()).filter(Boolean)) await d1.prepare(s).run();
    await d1.prepare('INSERT INTO d1_migrations (name) VALUES (?)').bind(f).run();
  }
});
after(async () => { if (mf) await mf.dispose(); });

let address = 0;
const send = (path: string, body?: unknown, o: { cookie?: string; origin?: string | null; method?: string } = {}) => {
  const headers: Record<string, string> = { 'content-type': 'application/json', 'cf-connecting-ip': '10.1.' + (++address >> 8) + '.' + (address & 255) };
  if (o.cookie) headers.cookie = o.cookie;
  if (o.origin !== null) headers.origin = o.origin ?? ORIGIN;
  return mf.dispatchFetch(ORIGIN + path, { method: o.method ?? (body === undefined ? 'GET' : 'POST'), headers, redirect: 'manual', ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
};
const session = (r: Response | any) => r.headers.getSetCookie().find((c: string) => c.includes('session_token'))?.split(';')[0] as string | undefined;
const me = async (cookie: string) => ((await (await send('/api/auth/get-session', undefined, { cookie })).json()) as any)?.user;
const key = (s: string) => createHash('sha256').update(s).digest('hex');   // stands in for the browser's stretched password
const count = async (sql: string, ...a: unknown[]) => ((await d1.prepare(sql).bind(...a).first()) as any).n as number;
const remove = async (cookie: string) => { const r = await send('/api/account', { confirm: true }, { cookie, method: 'DELETE' }); assert.equal(r.status, 200); return ((await r.json()) as any).deleted; };

test('the server says which ways to sign in are on: only services with both keys', { skip }, async () => {
  assert.deepEqual(await (await send('/api/sign-in-methods')).json(), { social: SOCIAL, passkey: true, password: true });
  const env = { DB: await memoryD1(), BASE_URL: ORIGIN, BETTER_AUTH_SECRET: 'x'.repeat(40), DISCORD_CLIENT_ID: 'a', DISCORD_CLIENT_SECRET: 'b', GOOGLE_CLIENT_ID: 'only-half' };
  const r = await worker.fetch(new Request(ORIGIN + '/api/sign-in-methods'), env as never);
  assert.deepEqual(await r.json(), { social: ['discord'], passkey: true, password: true });
});

for (const provider of SOCIAL) {
  test(`${provider}: sign up, keep no email or picture, delete`, { skip }, async () => {
    const start = await send('/api/auth/sign-in/social', { provider, callbackURL: '/account/' });
    assert.equal(start.status, 200);
    const state = new URL(((await start.json()) as any).url).searchParams.get('state')!;
    const cb = await send(`/api/auth/callback/${provider}?code=c&state=${state}`, undefined, { cookie: start.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ') });
    const cookie = session(cb);
    assert.ok(cookie, 'signed in: ' + cb.headers.get('location'));
    const user = await me(cookie);
    assert.match(user.email, new RegExp('^' + provider + '-.+@users\\.invalid$'));
    assert.equal(user.image ?? null, null);
    assert.equal(await count('SELECT COUNT(*) n FROM "user" WHERE email LIKE ?', '%example.com'), 0);
    assert.equal((await remove(cookie)).users, 1);
  });
}

test('username and password: sign up, sign in, wrong password, taken name, delete', { skip }, async () => {
  const up = await send('/api/auth/sign-up/email', { username: 'Gridiron_Pat', name: 'ignored', email: 'discord-1@users.invalid', password: key('pat') });
  assert.equal(up.status, 200, await up.clone().text());
  const first = await me(session(up)!);
  assert.equal(first.email, 'u-gridiron_pat@users.invalid', 'whatever email a client sends is replaced');
  assert.equal(first.name, 'Gridiron_Pat');
  const stored = ((await d1.prepare('SELECT password FROM account WHERE "userId" = ?').bind(first.id).first()) as any).password as string;
  assert.ok(stored.startsWith('s1$') && !stored.includes(key('pat')), 'only a salted hash of the key is stored');
  assert.equal((await send('/api/auth/sign-up/email', { username: 'gridiron_pat', name: 'x', email: 'a@b.co', password: key('other') })).status >= 400, true, 'a taken name is refused whatever its capitals');
  assert.equal((await send('/api/auth/sign-in/username', { username: 'gridiron_pat', password: key('wrong') })).status, 401);
  const back = await send('/api/auth/sign-in/username', { username: 'gridiron_PAT', password: key('pat') });
  assert.equal((await me(session(back)!)).id, first.id);
  const d = await remove(session(back)!);
  assert.deepEqual([d.users, d.accounts], [1, 1]);
  assert.equal((await send('/api/auth/sign-in/username', { username: 'gridiron_pat', password: key('pat') })).status, 401);
});

test('sign-up refuses a missing name or a password that was not stretched in the browser', { skip }, async () => {
  const before = await count('SELECT COUNT(*) n FROM "user"');
  for (const body of [{ name: 'x', email: 'a@b.co', password: key('p') }, { username: 'shorty', name: 'x', email: 'a@b.co', password: 'hunter22hunter' }, { username: 'no spaces', name: 'x', email: 'a@b.co', password: key('p') }])
    assert.ok((await send('/api/auth/sign-up/email', body)).status >= 400, JSON.stringify(body));
  assert.equal(await count('SELECT COUNT(*) n FROM "user"'), before);
});

test('another site can neither create accounts nor sign anyone in', { skip }, async () => {
  for (const origin of ['https://evil.example', null])
    for (const path of ['/api/auth/sign-up/email', '/api/auth/sign-in/username', '/api/auth/passkey/verify-registration', '/api/auth/passkey/verify-authentication'])
      assert.equal((await send(path, { username: 'csrf', name: 'x', email: 'a@b.co', password: key('p') }, { origin })).status, 403, path);
});

test('passkey: asking for a registration challenge creates no account', { skip }, async () => {
  const before = await count('SELECT COUNT(*) n FROM "user"');
  const r = await send('/api/auth/passkey/generate-register-options?context=Pat');
  assert.equal(r.status, 200, await r.clone().text());
  const o = (await r.json()) as any;
  assert.equal(o.rp.id, 'play.76pancakes.workers.dev');
  assert.equal(o.authenticatorSelection.residentKey, 'required');
  assert.equal(await count('SELECT COUNT(*) n FROM "user"'), before);
});

test('routes that would list, edit or remove passkeys or link accounts stay closed', { skip }, async () => {
  for (const [method, path] of [['GET', '/api/auth/passkey/list-user-passkeys'], ['POST', '/api/auth/passkey/delete-passkey'], ['POST', '/api/auth/passkey/update-passkey'], ['POST', '/api/auth/link-social'], ['POST', '/api/auth/sign-in/email'], ['POST', '/api/auth/is-username-available']])
    assert.equal((await send(path, method === 'POST' ? {} : undefined, { method })).status, 404, path);
});
