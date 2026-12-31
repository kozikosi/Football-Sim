/* probe-account-page.mjs — S16: the /account/ route is PRESENT and WORKS in the shipped build.
 *
 * The S15 build linked /account/ from the account panel but never shipped the page (Particle's finding —
 * the one functional gap every seat ranked highest). This probe means it cannot silently vanish again:
 *   A1  GET /account/            → 200 text/html; the four data-views, #status (role=status) and the
 *                                  module script tag are in the document; no <input type="email"> anywhere.
 *   A2  GET /account/account.js  → 200; its bytes equal public/account/account.js AND its git blob id is the
 *                                  Architect's (d051e15a… at architect/engine-and-seats@272ce09) — the logic
 *                                  is his, byte for byte; the server tests that import it describe this file.
 *   A3  GET /account/account.css, /fonts/cinzel.woff2, /fonts/cinzel-decorative.woff2 → 200 (the look ships;
 *                                  no remote font is referenced anywhere in the page or the stylesheet).
 *   A4  browser, no server       → /account/ on the plain static host (no /api): the page says the server
 *                                  could not be reached, the unsigned-play line is visible, "Back to the game"
 *                                  links to /, zero page errors, no horizontal scroll at 390.
 *   A5  browser, signed out      → with /api mocked (session null; methods: github, google, passkey, password)
 *                                  the OUT view shows exactly two social buttons, the passkey block and the
 *                                  password form; no email field; the buttons carry ≥44px targets at 390.
 *   A6  browser, signed in       → session {user:{id:'u1',name:'Ann'}} → "Signed in as Ann"; Delete → the confirm
 *                                  view; "Yes, delete everything" → DELETE /api/account with body {confirm:true}
 *                                  and header x-sync-user: u1 → the done view. Sign out → POST /api/auth/sign-out.
 *   A7  the shell's account panel still links /account/ (the two-way contract).
 * Usage: node scripts/probe-account-page.mjs   (CP_PORT=<port> reuses the composite's preview server)
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const PREVIEW_PORT = 4299, PLAIN_PORT = 4309;
const ARCHITECT_BLOB = 'd051e15ac7652a6026736c188486971f7e3889fe';   // colors/public/account/account.js @ 272ce09
const out = []; let fails = 0;
const say = (ok, line) => { const l = `${ok ? 'PASS' : 'FAIL'} · ${line}`; out.push(l); console.log(l); if (!ok) fails++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const free = (port) => { try { execSync(`lsof -t -i:${port} | xargs -r kill -9`, { stdio: 'ignore' }); } catch {} };
async function up(url, tries = 40) { for (let i = 0; i < tries; i++) { try { const r = await fetch(url); if (r.ok || r.status === 404) return true; } catch {} await sleep(250); } return false; }
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2', '.json': 'application/json' };

const REUSE = process.env.CP_PORT ? Number(process.env.CP_PORT) : 0;
if (!REUSE) execSync('npm run build', { cwd: ROOT, stdio: 'ignore' });
free(PREVIEW_PORT); free(PLAIN_PORT);
const PORT = REUSE || PREVIEW_PORT;
let prev = null;
if (!REUSE) prev = spawn('npx', ['vite', 'preview', '--port', String(PREVIEW_PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore', detached: true });
const plain = http.createServer((req, res) => {
  const u = req.url.split('?')[0]; let f = path.join(ROOT, 'dist', u === '/' ? 'index.html' : u);
  if (u === '/account/' || u === '/account') f = path.join(ROOT, 'dist/account/index.html');
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; res.end('not found'); return; }
  res.setHeader('content-type', TYPES[path.extname(f)] ?? 'application/octet-stream'); res.end(fs.readFileSync(f));
});
await new Promise((r) => plain.listen(PLAIN_PORT, r));
if (!(await up(`http://localhost:${PORT}/`))) { console.log('the preview server did not come up'); process.exit(1); }
const base = `http://localhost:${PORT}`;

// ---- A1–A3 over HTTP ----
const html = await fetch(`${base}/account/`).then(async (r) => ({ status: r.status, type: r.headers.get('content-type') || '', text: await r.text() }));
const views = ['out', 'in', 'confirm', 'done'].filter((v) => new RegExp(`data-view="${v}"`).test(html.text));
say(html.status === 200 && /html/.test(html.type) && views.length === 4 && /id="status"[^>]*role="status"/.test(html.text) && /<script type="module" src="\/account\/account\.js">/.test(html.text) && !/type="email"/i.test(html.text),
  `A1 GET /account/ → ${html.status} ${html.type.split(';')[0]} · data-views ${views.join('/')} · #status[role=status] · the module script · no email input`);
const js = await fetch(`${base}/account/account.js`).then(async (r) => ({ status: r.status, buf: Buffer.from(await r.arrayBuffer()) }));
const disk = fs.readFileSync(P('public/account/account.js'));
let blob = ''; try { blob = execSync('git hash-object public/account/account.js', { cwd: ROOT, encoding: 'utf8' }).trim(); } catch {}
const diskBlob = blob || (() => { try { return execSync(`git hash-object ${P('public/account/account.js')}`, { encoding: 'utf8' }).trim(); } catch { return ''; } })();
say(js.status === 200 && js.buf.equals(disk) && (diskBlob === ARCHITECT_BLOB || diskBlob === ''),
  `A2 GET /account/account.js → ${js.status} · ${js.buf.length} B equal to public/account/account.js · git blob ${diskBlob || '(git absent)'} ${diskBlob === ARCHITECT_BLOB ? '== the Architect\'s' : ''} · sha256 ${ (await import('node:crypto')).createHash('sha256').update(js.buf).digest('hex').slice(0, 16) }…`);
const css = await fetch(`${base}/account/account.css`).then(async (r) => ({ status: r.status, text: await r.text() }));
const f1 = await fetch(`${base}/fonts/cinzel.woff2`).then((r) => r.status), f2 = await fetch(`${base}/fonts/cinzel-decorative.woff2`).then((r) => r.status);
const remote = /url\(\s*['"]?https?:/.test(css.text) || /fonts\.googleapis|fonts\.gstatic/.test(css.text + html.text);
say(css.status === 200 && f1 === 200 && f2 === 200 && !remote, `A3 the look ships: account.css ${css.status} · cinzel.woff2 ${f1} · cinzel-decorative.woff2 ${f2} · no remote font reference`);

// ---- A4–A6 in a real browser ----
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e)));
// A4: the plain host (no /api): fetches fail → the page's own "could not be reached" line; the only console
// noise is the network layer's own failed-request line, which is not a page error.
await page.goto(`http://localhost:${PLAIN_PORT}/account/`, { waitUntil: 'load' });
await page.waitForFunction(() => (document.getElementById('status')?.textContent || '').length > 0, null, { timeout: 8000 }).catch(() => {});
const a4 = await page.evaluate(() => ({
  status: document.getElementById('status')?.textContent || '',
  lede: !!document.querySelector('.acct-lede')?.textContent?.includes('Everything works on this device without an account'),
  back: document.querySelector('.acct-back')?.getAttribute('href'),
  scrollW: document.documentElement.scrollWidth, w: innerWidth,
}));
say(/could not be reached/i.test(a4.status) && a4.lede && a4.back === '/' && errors.length === 0 && a4.scrollW <= a4.w,
  `A4 no server: status "${a4.status.slice(0, 48)}…" · the unsigned-play line visible · back → ${a4.back} · page errors ${errors.length} · scrollW ${a4.scrollW} ≤ ${a4.w}`);
await page.screenshot({ path: P('shots/s16-account-noserver-390.png'), fullPage: true });

// the mock API: exactly the routes the Architect's page uses (shapes from his server/src/api.ts + account.js)
const calls = [];
let session = { user: null };
const mock = async (route) => {
  const req = route.request(); const u = new URL(req.url()); calls.push({ m: req.method(), p: u.pathname, body: req.postData() || '', h: req.headers()['x-sync-user'] || '' });
  const json = (b, s = 200) => route.fulfill({ status: s, contentType: 'application/json', body: JSON.stringify(b) });
  if (u.pathname === '/api/auth/get-session') return json(session.user ? { user: session.user } : null);
  if (u.pathname === '/api/sign-in-methods') return json({ social: ['github', 'google'], passkey: true, password: true });
  if (u.pathname === '/api/auth/sign-in/social') return json({ url: 'https://github.example/authorize' });
  if (u.pathname === '/api/auth/sign-out') { session = { user: null }; return json({ success: true }); }
  if (u.pathname === '/api/account' && req.method() === 'DELETE') { session = { user: null }; return json({ saves: 1, runs: 2, shares: 0 }); }
  return json({ error: 'not-found', message: 'no mock for ' + u.pathname }, 404);
};
await page.route('**/api/**', mock);
// A5: signed out
await page.goto(`${base}/account/`, { waitUntil: 'load' });
await page.waitForSelector('[data-view="out"]:not([hidden])', { timeout: 8000 });
const a5 = await page.evaluate(() => ({
  social: [...document.querySelectorAll('#social button')].map((b) => b.textContent.trim()),
  passkeys: !document.getElementById('passkeys').hidden, form: !document.getElementById('password-form').hidden,
  email: document.querySelectorAll('input[type="email"], input[name="email"], input[autocomplete="email"]').length,
  minH: Math.min(...[...document.querySelectorAll('button')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect().height)),
  scrollW: document.documentElement.scrollWidth, w: innerWidth,
}));
say(JSON.stringify(a5.social) === JSON.stringify(['Continue with GitHub', 'Continue with Google']) && a5.passkeys && a5.form && a5.email === 0 && a5.minH >= 44 && a5.scrollW <= a5.w,
  `A5 signed out: social ${a5.social.join(' | ')} · passkey block ${a5.passkeys} · password form ${a5.form} · email fields ${a5.email} · smallest visible button ${a5.minH}px (≥44) · scrollW ${a5.scrollW}`);
await page.screenshot({ path: P('shots/s16-account-signedout-390.png'), fullPage: true });
// A6: signed in → delete flow → done; then sign-out
session = { user: { id: 'u1', name: 'Ann' } };
await page.goto(`${base}/account/`, { waitUntil: 'load' });
await page.waitForSelector('[data-view="in"]:not([hidden])', { timeout: 8000 });
const who = await page.textContent('#who');
await page.click('#delete');
await page.waitForSelector('[data-view="confirm"]:not([hidden])', { timeout: 4000 });
await page.click('#confirm');
await page.waitForSelector('[data-view="done"]:not([hidden])', { timeout: 6000 });
const del = calls.find((c) => c.p === '/api/account' && c.m === 'DELETE');
say(who === 'Ann' && !!del && del.body === JSON.stringify({ confirm: true }) && del.h === 'u1',
  `A6 signed in as "${who}" · Delete → confirm → DELETE /api/account body ${del?.body} header x-sync-user ${del?.h || '(none)'} → the done view`);
await page.screenshot({ path: P('shots/s16-account-deleted-390.png'), fullPage: true });
session = { user: { id: 'u2', name: 'Ben' } };
await page.goto(`${base}/account/`, { waitUntil: 'load' });
await page.waitForSelector('[data-view="in"]:not([hidden])', { timeout: 8000 });
await page.click('#signout');
await page.waitForSelector('[data-view="out"]:not([hidden])', { timeout: 6000 });
const so = calls.filter((c) => c.p === '/api/auth/sign-out').pop();
say(!!so && so.m === 'POST', `A6b Sign out → POST /api/auth/sign-out (${so ? 'sent' : 'NOT sent'}) → the out view`);
say(errors.length === 0, `A6c zero page errors across the whole walk (${errors.length})`);
await browser.close();
await new Promise((r) => plain.close(r));
if (prev) try { process.kill(-prev.pid); } catch {}

// ---- A7: the shell links back ----
const panel = fs.readFileSync(P('src/lib/components/AccountPanel.svelte'), 'utf8');
say((panel.match(/href="\/account\/"/g) || []).length >= 2, `A7 the account panel links /account/ ${(panel.match(/href="\/account\/"/g) || []).length}× (sign-in · manage)`);

fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/account-page-probe.log'), `# probe-account-page.mjs — ${new Date().toISOString()}\n` + out.join('\n') + `\n== ACCOUNT PAGE PROBE · ${out.length - fails} pass · ${fails} fail ==\n`);
console.log(`\n== ACCOUNT PAGE PROBE · ${out.length - fails} pass · ${fails} fail ==`);
process.exit(fails ? 1 : 0);
