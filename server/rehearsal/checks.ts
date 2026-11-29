// TEMPORARY: the logic of the trial-deploy check page. Added to a rehearsal build only (build.mjs); never part of the game.
// Every function takes fetch and returns lines to show. No line carries a name, an email or an account id.
// It writes test saves to server slots B and C of the signed-in account, refuses a slot holding anything it did not make,
// and never reads or writes the browser's storage, so the game's saves on the device are untouched.
import { createBootDatasetLoader } from '../../colors/src/boot/dataset-asset.ts';
import { serialize } from '../../colors/src/sports/nfl/app/saves.ts';

export interface Line { mark: 'PASS' | 'FAIL' | 'INFO'; text: string }
export type SignIn = { ok: true; url: string } | { ok: false; message: string };
const pass = (text: string): Line => ({ mark: 'PASS', text });
const fail = (text: string): Line => ({ mark: 'FAIL', text });
const info = (text: string): Line => ({ mark: 'INFO', text });

const OURS = 'rehearsal-';
const SENT = OURS + 'send-';

interface Reply { status: number; type: string; text: string; json: any; said: string }
const why = (e: unknown): string => (e instanceof Error ? e.message : String(e));

// Throws only when no answer came back at all.
async function ask(f: typeof fetch, method: string, path: string, o: { user?: string; body?: unknown; anonymous?: boolean } = {}): Promise<Reply> {
  const headers: Record<string, string> = {};
  if (o.user !== undefined) headers['x-sync-user'] = o.user;     // the server refuses if the session now belongs to another account
  if (o.body !== undefined) headers['content-type'] = 'application/json';
  const res = await f(path, { method, headers, credentials: o.anonymous ? 'omit' : 'same-origin', cache: 'no-store', ...(o.body === undefined ? {} : { body: JSON.stringify(o.body) }) });
  const text = await res.text();
  let json: any = null;
  try { json = JSON.parse(text); } catch { /* an error page, or the game page */ }
  const said = res.status + ' ' + (typeof json?.error === 'string' ? json.error + ': ' + json.message : text.slice(0, 120));
  return { status: res.status, type: res.headers.get('content-type') ?? '', text, json, said };
}
async function guarded(what: string, run: () => Promise<Line[]>): Promise<Line[]> {
  try { return await run(); } catch (e) { return [fail(what + ': no answer (' + why(e) + ')')]; }
}
const one = (what: string, run: () => Promise<Line>): Promise<Line[]> => guarded(what, async () => [await run()]);

export async function checkSite(f: typeof fetch): Promise<Line[]> {
  const health = one('server health', async () => {
    const r = await ask(f, 'GET', '/api/health');
    return r.status === 200 && r.json?.ok === true ? pass('server answers; database at ' + r.json.d1Migration) : fail('server health: ' + r.said);
  });
  const anonymous = one('request without sign-in', async () => {
    const r = await ask(f, 'GET', '/api/saves', { anonymous: true });
    return r.status === 401 ? pass('a request without sign-in is refused') : fail('a request without sign-in was answered with ' + r.said);
  });
  const data = one('player data file', async () => {
    const r = await createBootDatasetLoader({ fetch: (u) => f(u, { cache: 'no-store' }) }).load();
    if (r.ok) return pass(`player data file loads: ${r.value.rows.length} players, version ${r.value.hash.slice(0, 19)}`);
    return fail(r.error.code === 'no-dataset' ? 'no player data file on this site: the step that adds it was skipped' : r.error.message);
  });
  // Version skew (a rollback removes build files an open tab may still ask for). Recorded, not judged.
  const missing = one('missing build file', async () => {
    const r = await ask(f, 'GET', '/assets/rehearsal-missing-file.json');
    return info(`a build file that does not exist is answered with ${r.status} ${r.type}`);
  });
  return (await Promise.all([health, anonymous, data, missing])).flat();
}

export async function whoAmI(f: typeof fetch): Promise<string | null> {
  try { const r = await ask(f, 'GET', '/api/auth/get-session'); return typeof r.json?.user?.id === 'string' ? r.json.user.id : null; }
  catch { return null; }
}
export async function signInUrl(f: typeof fetch): Promise<SignIn> {
  try {
    const r = await ask(f, 'POST', '/api/auth/sign-in/social', { body: { provider: 'github', callbackURL: '/rehearsal/' } });
    return r.status === 200 && typeof r.json?.url === 'string' ? { ok: true, url: r.json.url } : { ok: false, message: 'sign-in could not start: ' + r.said };
  } catch (e) { return { ok: false, message: 'sign-in could not start: no answer (' + why(e) + ')' }; }
}
export async function signOut(f: typeof fetch): Promise<void> {
  try { await ask(f, 'POST', '/api/auth/sign-out', { body: {} }); } catch { /* the next session check shows the truth */ }
}

// A small draft save made of filler rows; `rows` sets its size (1250 is about 88 KB, 3600 about 252 KB, the cap being 256 KB).
function testSave(slot: 'B' | 'C', saveId: string, saveRevision: number, rows: number): unknown {
  const at = new Date();
  const pool = Array.from({ length: rows }, () => ['id', 'n'.repeat(40), 'QB', 'X', 70, 70, 70, 0] as const);
  const meta = { engineVersion: 'rehearsal', dataVersion: 'sha256:' + '0'.repeat(64), saveId, saveRevision, createdAt: at.toISOString() };
  return JSON.parse(serialize('draft', slot, meta, { seed: 1, userTeam: 0, picks: [], pool: pool as never }, at));
}
// The server revision to write over, or a refusal if the slot holds a save this page did not make.
async function writable(f: typeof fetch, user: string, slot: 'B' | 'C'): Promise<{ base: number | null } | Line> {
  const r = await ask(f, 'GET', '/api/saves', { user });
  if (r.status !== 200 || !Array.isArray(r.json?.saves)) return fail('could not list saves: ' + r.said);
  const m = r.json.saves.find((s: any) => s.sport === 'nfl' && s.slot === slot);
  if (m && !m.deleted && !String(m.saveId).startsWith(OURS)) return fail(`slot ${slot} holds a save this page did not make; nothing was changed`);
  return { base: m ? m.serverRev : null };
}
const fourDigits = (): string => String(1000 + (crypto.getRandomValues(new Uint16Array(1))[0] % 9000));

export async function sendTestSave(f: typeof fetch, user: string, code: () => string = fourDigits): Promise<Line[]> {
  return one('send', async () => {
    const w = await writable(f, user, 'C');
    if ('mark' in w) return w;
    const c = code();
    const r = await ask(f, 'PUT', '/api/saves/nfl/C', { user, body: { envelope: testSave('C', SENT + c, 1, 32), base: w.base } });
    return r.status === 200 ? pass(`sent code ${c}. On the other device, press Receive and compare.`) : fail('the test save was not stored: ' + r.said);
  });
}
export async function receiveTestSave(f: typeof fetch, user: string): Promise<Line[]> {
  return one('receive', async () => {
    const r = await ask(f, 'GET', '/api/saves/nfl/C', { user });
    if (r.status === 404) return fail('nothing to receive yet: send from the other device first');
    if (r.status !== 200) return fail('the test save could not be read: ' + r.said);
    const id = String(r.json?.envelope?.saveId ?? '');
    if (!id.startsWith(SENT)) return fail('nothing to receive: slot C holds a save this page did not make');
    return pass(`received code ${id.slice(SENT.length)}. It must match the code on the sending device.`);
  });
}

const ROUNDS = { uploads: 10, downloads: 5, lists: 5 };
/** Real requests of two save sizes, for the dashboard's processor-time graph. 41 requests, under the limit of 60 a minute. */
export async function measure(f: typeof fetch, user: string): Promise<Line[]> {
  return guarded('processor-time run', async () => {
    const w = await writable(f, user, 'B');
    if ('mark' in w) return [w];
    let base = w.base, revision = 0;
    const out: Line[] = [];
    for (const rows of [1250, 3600]) {
      let sent = 0, ok = 0, bytes = 0;
      const refused = new Map<string, number>();
      const count = (r: Reply): boolean => { sent++; if (r.status === 200) { ok++; return true; } refused.set(r.said, (refused.get(r.said) ?? 0) + 1); return false; };
      for (let i = 0; i < ROUNDS.uploads; i++) {
        const envelope = testSave('B', OURS + 'load', ++revision, rows);
        bytes = new TextEncoder().encode(JSON.stringify(envelope)).length;
        const r = await ask(f, 'PUT', '/api/saves/nfl/B', { user, body: { envelope, base } });
        if (count(r)) base = r.json.serverRev;
      }
      for (let i = 0; i < ROUNDS.downloads; i++) count(await ask(f, 'GET', '/api/saves/nfl/B', { user }));
      for (let i = 0; i < ROUNDS.lists; i++) count(await ask(f, 'GET', '/api/saves', { user }));
      const head = `save of ${bytes} bytes: ${ok} of ${sent} requests succeeded`;
      out.push(ok === sent ? pass(head) : fail(head + '; ' + [...refused].map(([said, n]) => n + ' × ' + said).join('; ')));
    }
    out.push(info('now read the dashboard: the play Worker, Metrics, CPU time and the "Exceeded CPU Time Limits" errors'));
    return out;
  });
}

export async function testRateLimit(f: typeof fetch, user: string): Promise<Line[]> {
  return one('rate limit', async () => {
    let allowed = 0, refused = 0;
    for (let i = 0; i < 70; i++) {
      const r = await ask(f, 'GET', '/api/saves', { user });
      if (r.status === 200) allowed++;
      else if (r.status === 429) refused++;
      else return fail('rate limit run stopped: ' + r.said);
    }
    if (refused === 0) return info(`no limit applied: all ${allowed} requests were allowed (the setting is off, or the account does not offer it)`);
    if (allowed === 0) return info('your allowance was already used up; wait a minute and run this again');
    return pass(`a limit is applied: ${allowed} allowed, ${refused} refused. Wait a minute before other tests.`);
  });
}

export async function deleteTestData(f: typeof fetch, user: string): Promise<Line[]> {
  return one('delete', async () => {
    const r = await ask(f, 'DELETE', '/api/account', { user, body: { confirm: true } });
    return r.status === 200 ? pass('this account and every save in it were deleted; you are signed out') : fail('nothing was deleted: ' + r.said);
  });
}
