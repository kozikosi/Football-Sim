// The temporary check page for the trial deploy (server/rehearsal/). Its logic is driven here against the real Worker handler and database;
// only the static files and the session are stood in for. The page itself is clicked through in scripts/local-rehearsal.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { memoryD1 } from './sqlite-d1.ts';
import { call, draftEnv } from './helpers.ts';
import { handle } from '../src/api.ts';
import type { Env } from '../src/api.ts';
import { MIGRATIONS } from '../src/schema.ts';
import { checkSite, deleteTestData, measure, receiveTestSave, sendTestSave, signInUrl, signOut, testRateLimit, whoAmI } from '../rehearsal/checks.ts';
import type { Line } from '../rehearsal/checks.ts';
import { buildAsset, CSV_HEADER } from '../../colors/src/boot/dataset-asset.ts';
import { parseCsv } from '../../colors/src/sports/nfl/engine/players.ts';
import { formatIds, syncIds } from '../../colors/src/sports/nfl/engine/playerids.ts';
import type { D1Like } from '../src/d1.ts';

const USER = 'user-id-7f3a';

// Made-up players: enough for a playable board, no real data.
async function madeUpAsset(): Promise<string> {
  const rows = Array.from({ length: 1300 }, (_, i) => `Made Up ${i},${i < 60 ? 'QB' : 'WR'},ARI,70,70,70`);
  const ratings = [CSV_HEADER, ...rows].join('\n') + '\n';
  const ids = formatIds(syncIds([{ pid: 'nfl-p90000', name: '', pos: 'QB', team: '-' }], parseCsv(ratings, false)).rows.slice(1));
  return (await buildAsset({ ratings, freeAgents: CSV_HEADER + '\n', ids })).text;
}
const ASSET = await madeUpAsset();
const SPA = '<!doctype html><title>game</title>';

type Site = { db: D1Like; user?: string | null; asset?: string | null; rate?: Env['SYNC_RATE']; override?: (path: string, init: RequestInit) => Response | undefined };
function site(s: Site): { fetch: typeof fetch; calls: string[] } {
  const calls: string[] = [];
  const f = async (input: unknown, init: RequestInit = {}) => {
    const path = String(input);
    calls.push((init.method ?? 'GET') + ' ' + path);
    const o = s.override?.(path, init);
    if (o) return o;
    if (path.startsWith('/api/')) {
      const headers = new Headers(init.headers);
      if (s.user && init.credentials !== 'omit') headers.set('x-test-user', s.user);
      return handle(new Request('http://x' + path, { ...init, headers }), { DB: s.db, SYNC_RATE: s.rate }, async (r) => r.headers.get('x-test-user'));
    }
    if (path === '/dataset/nfl.json' && s.asset !== null) return new Response(s.asset ?? ASSET, { headers: { 'content-type': 'application/json' } });
    return new Response(SPA, { headers: { 'content-type': 'text/html; charset=utf-8' } });     // the single-page-app fallback
  };
  return { fetch: f as typeof fetch, calls };
}
const marks = (l: Line[]) => l.map((x) => x.mark);
const text = (l: Line[]) => l.map((x) => x.mark + ' ' + x.text).join('\n');
const allPass = (l: Line[]) => assert.ok(l.length > 0 && l.every((x) => x.mark !== 'FAIL') && marks(l).includes('PASS'), text(l));
const failsWith = (l: Line[], re: RegExp) => assert.ok(l.some((x) => x.mark === 'FAIL' && re.test(x.text)), text(l));

test('a healthy site passes: server, database record, anonymous refusal, player data; a missing build file is only recorded', async () => {
  const l = await checkSite(site({ db: await memoryD1(), user: USER }).fetch);
  assert.deepEqual(marks(l), ['PASS', 'PASS', 'PASS', 'INFO'], text(l));
  assert.match(l[0].text, new RegExp(MIGRATIONS.at(-1)!));
  assert.match(l[2].text, /1300 players/);
  assert.match(l[3].text, /200 text\/html/);
});

test('a skipped data step is caught even though the site answers 200', async () => {
  failsWith(await checkSite(site({ db: await memoryD1(), asset: null }).fetch), /no player data file/);
});

test('a database that was not migrated is named', async () => {
  failsWith(await checkSite(site({ db: await memoryD1({ applied: [] }) }).fetch), /database-behind/);
});

test('with no network every check fails in words and nothing throws', async () => {
  const dead = (async () => { throw new TypeError('Failed to fetch'); }) as unknown as typeof fetch;
  const l = await checkSite(dead);
  assert.ok(l.length >= 3 && l.every((x) => x.mark === 'FAIL'), text(l));
  for (const r of [await sendTestSave(dead, USER), await receiveTestSave(dead, USER), await measure(dead, USER), await testRateLimit(dead, USER), await deleteTestData(dead, USER)]) failsWith(r, /Failed to fetch/);
  assert.equal(await whoAmI(dead), null);
});

test('a save sent from one device arrives on another with the same code, and sending again works', async () => {
  const db = await memoryD1();
  failsWith(await receiveTestSave(site({ db, user: USER }).fetch, USER), /nothing to receive/);
  for (const code of ['4821', '1111']) {
    const sent = await sendTestSave(site({ db, user: USER }).fetch, USER, () => code);
    allPass(sent); assert.match(text(sent), new RegExp(code));
    const got = await receiveTestSave(site({ db, user: USER }).fetch, USER);
    allPass(got); assert.match(text(got), new RegExp(code));
  }
  await call(db, USER, 'DELETE', '/api/saves/nfl/C', { base: 2 });
  allPass(await sendTestSave(site({ db, user: USER }).fetch, USER, () => '2222'));
});

test('a save this page did not make is never overwritten', async () => {
  const db = await memoryD1();
  for (const slot of ['B', 'C'] as const) assert.equal((await call(db, USER, 'PUT', '/api/saves/nfl/' + slot, { envelope: draftEnv(slot, 'mine-' + slot, 1), base: null })).status, 200);
  failsWith(await sendTestSave(site({ db, user: USER }).fetch, USER), /did not make/);
  failsWith(await measure(site({ db, user: USER }).fetch, USER), /did not make/);
  failsWith(await receiveTestSave(site({ db, user: USER }).fetch, USER), /nothing to receive/);
  const list = await call(db, USER, 'GET', '/api/saves');
  assert.deepEqual(list.json.saves.map((s: any) => [s.slot, s.saveId, s.serverRev]), [['B', 'mine-B', 1], ['C', 'mine-C', 1]]);
});

test('the processor-time run sends both sizes, stays inside the per-minute limit, and can be repeated', async () => {
  const db = await memoryD1();
  for (let run = 0; run < 2; run++) {
    const s = site({ db, user: USER });
    const l = await measure(s.fetch, USER);
    allPass(l);
    assert.ok(s.calls.length <= 50, String(s.calls.length));
    const sizes = [...text(l).matchAll(/(\d+) bytes/g)].map((m) => Number(m[1]));
    assert.ok(sizes.length === 2 && sizes[0] > 80_000 && sizes[0] < 100_000 && sizes[1] > 240_000 && sizes[1] < 262_144, String(sizes));
  }
});

test('a request stopped for processor time is reported with what the server said', async () => {
  const db = await memoryD1();
  const l = await measure(site({ db, user: USER, override: (_p, init) => (init.method === 'PUT' && String(init.body).length > 200_000 ? new Response('error code: 1102', { status: 503 }) : undefined) }).fetch, USER);
  failsWith(l, /503.*error code: 1102/);
  assert.ok(l.some((x) => x.mark === 'PASS'), 'the smaller size still reports on its own');
});

test('the rate limit check says whether a limit is actually applied', async () => {
  const db = await memoryD1();
  let used = 0;
  allPass(await testRateLimit(site({ db, user: USER, rate: { limit: async () => ({ success: ++used <= 60 }) } }).fetch, USER));
  const none = await testRateLimit(site({ db, user: USER }).fetch, USER);
  assert.deepEqual(marks(none), ['INFO'], text(none));
  assert.match(none[0].text, /no limit/);
});

test('deleting the test data removes it, and no result line ever shows who is signed in', async () => {
  const db = await memoryD1();
  const f = site({ db, user: USER }).fetch;
  const all = [...(await sendTestSave(f, USER)), ...(await measure(f, USER)), ...(await receiveTestSave(f, USER))];
  const gone = await deleteTestData(f, USER);
  allPass(gone);
  assert.deepEqual((await call(db, USER, 'GET', '/api/saves')).json.saves, []);
  assert.ok(!text([...all, ...gone, ...(await checkSite(f))]).includes(USER));
});

test('requests carry the account they were made for, so a changed sign-in writes nothing', async () => {
  const db = await memoryD1();
  failsWith(await sendTestSave(site({ db, user: 'someone-else' }).fetch, USER), /different account/);
  assert.deepEqual((await call(db, 'someone-else', 'GET', '/api/saves')).json.saves, []);
});

test('sign-in asks for GitHub and returns to this page; sign-out posts', async () => {
  const seen: { path: string; method?: string; body?: string }[] = [];
  const f = (async (path: string, init: RequestInit = {}) => {
    seen.push({ path, method: init.method, body: init.body as string });
    if (path === '/api/auth/sign-in/social') return Response.json({ url: 'https://github.com/login/oauth/authorize?x=1', redirect: true });
    if (path === '/api/auth/get-session') return Response.json({ user: { id: USER, email: 'x@example.com' } });
    return Response.json({ success: true });
  }) as unknown as typeof fetch;
  assert.deepEqual(await signInUrl(f), { ok: true, url: 'https://github.com/login/oauth/authorize?x=1' });
  assert.deepEqual(JSON.parse(seen[0].body!), { provider: 'github', callbackURL: '/rehearsal/' });
  assert.equal(await whoAmI(f), USER);
  await signOut(f);
  assert.deepEqual([seen.at(-1)!.path, seen.at(-1)!.method], ['/api/auth/sign-out', 'POST']);
  const refused = (async () => new Response('{"message":"provider not found"}', { status: 404 })) as unknown as typeof fetch;
  const r = await signInUrl(refused);
  assert.ok(!r.ok && /404/.test(r.message));
});

test('the build step adds the page only beside an existing site', () => {
  const script = fileURLToPath(new URL('../rehearsal/build.mjs', import.meta.url));
  const empty = mkdtempSync(join(tmpdir(), 'reh-'));
  assert.notEqual(spawnSync(process.execPath, [script, '--dist', empty]).status, 0);
  assert.ok(!existsSync(join(empty, 'rehearsal')));
  writeFileSync(join(empty, 'index.html'), SPA);
  const ok = spawnSync(process.execPath, [script, '--dist', empty], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(readFileSync(join(empty, 'rehearsal', 'index.html'), 'utf8'), /page\.js/);
  assert.ok(readFileSync(join(empty, 'rehearsal', 'page.js'), 'utf8').length > 1000);
  assert.equal(readFileSync(join(empty, 'index.html'), 'utf8'), SPA);
});
