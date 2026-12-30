// The /account/ page in a real Chromium against the real Worker (Miniflare's D1), with a virtual passkey device. Local only.
// Run from the repo root (needs Playwright + Chromium):  node server/scripts/account-browser.mjs [folder for screenshots]
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const root = new URL('../', import.meta.url);
const require = createRequire(new URL('package.json', root));
const { build } = require('esbuild');
const { Miniflare, convertV4MiniflareOptions } = require('miniflare');
const { chromium } = createRequire(import.meta.url)('playwright');
const PORT = 8788, ORIGIN = 'http://localhost:' + PORT, shots = process.argv[2];

const out = await build({ entryPoints: [new URL('src/worker.ts', root).pathname], bundle: true, format: 'esm', platform: 'neutral', conditions: ['workerd', 'worker', 'browser'], mainFields: ['module', 'main'], external: ['node:*'], write: false, logLevel: 'silent' });
const mf = new Miniflare(convertV4MiniflareOptions({
  modules: [{ type: 'ESModule', path: 'worker.mjs', contents: out.outputFiles[0].text }], modulesRoot: '.', compatibilityDate: '2026-08-06', compatibilityFlags: ['nodejs_compat'], d1Databases: { DB: 'page' },
  bindings: { BASE_URL: ORIGIN, BETTER_AUTH_SECRET: 'b'.repeat(48), GITHUB_CLIENT_ID: 'g', GITHUB_CLIENT_SECRET: 's', GOOGLE_CLIENT_ID: 'g', GOOGLE_CLIENT_SECRET: 's', DISCORD_CLIENT_ID: 'd', DISCORD_CLIENT_SECRET: 's' },
}));
const d1 = await mf.getD1Database('DB');
await d1.prepare('CREATE TABLE d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL)').run();
for (const f of readdirSync(new URL('migrations/', root)).sort()) {
  for (const s of readFileSync(new URL('migrations/' + f, root), 'utf8').split(/;\s*\n/).map((x) => x.replace(/^(\s*--.*\n)+/g, '').trim()).filter(Boolean)) await d1.prepare(s).run();
  await d1.prepare('INSERT INTO d1_migrations (name) VALUES (?)').bind(f).run();
}
const count = async (t) => (await d1.prepare(`SELECT COUNT(*) n FROM "${t}"`).first()).n;

const site = createServer(async (req, res) => {
  if (req.url.startsWith('/api/')) {
    const chunks = []; for await (const c of req) chunks.push(c);
    const headers = { ...req.headers, 'cf-connecting-ip': '10.9.' + Math.floor(Math.random() * 250) + '.' + Math.floor(Math.random() * 250) }; delete headers.host; delete headers.connection;
    const r = await mf.dispatchFetch(ORIGIN + req.url, { method: req.method, headers, redirect: 'manual', ...(chunks.length ? { body: Buffer.concat(chunks) } : {}) });
    const h = Object.fromEntries([...r.headers].filter(([k]) => k !== 'set-cookie')); if (r.headers.getSetCookie().length) h['set-cookie'] = r.headers.getSetCookie();
    res.writeHead(r.status, h); res.end(Buffer.from(await r.arrayBuffer())); return;
  }
  const js = req.url.startsWith('/account/account.js');
  res.writeHead(200, { 'content-type': js ? 'text/javascript' : 'text/html; charset=utf-8' });
  res.end(readFileSync(new URL('../colors/public/account/' + (js ? 'account.js' : 'index.html'), root)));
});
await new Promise((ok) => site.listen(PORT, ok));

const browser = await chromium.launch();
let failed = 0;
for (const [label, width] of [['phone', 390], ['desktop', 1280]]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('WebAuthn.enable');
  const { authenticatorId } = await cdp.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true } });
  const see = (sel) => page.locator(sel).waitFor({ state: 'visible', timeout: 15000 });
  const gone = async () => { await page.click('#delete'); await page.click('#confirm'); await see('[data-view="done"]'); assert.deepEqual([await count('user'), await count('passkey'), await count('account'), await count('session')], [0, 0, 0, 0]); };
  try {
    await page.goto(ORIGIN + '/account/'); await see('#passkeys');
    assert.deepEqual(await page.locator('#social button').allTextContents(), ['Continue with GitHub', 'Continue with Google', 'Continue with Discord']);
    if (shots) await page.screenshot({ path: `${shots}/account-${label}.png`, fullPage: true });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scroll');

    // passkey: create, sign out, sign back in, delete
    await page.fill('#display', 'Gridiron Pat'); await page.click('#passkey-create'); await see('[data-view="in"]');
    assert.equal(await page.textContent('#who'), 'Gridiron Pat');
    assert.deepEqual([await count('user'), await count('passkey')], [1, 1]);
    await page.click('#signout'); await see('#passkeys'); await page.click('#passkey-signin'); await see('[data-view="in"]');
    await gone();
    // the device still holds the deleted account's passkey: choosing it must sign nobody in
    await page.goto(ORIGIN + '/account/'); await see('#passkeys'); await page.click('#passkey-signin');
    await page.waitForFunction(() => /not found/i.test(document.getElementById('status').textContent), null, { timeout: 15000 });
    assert.equal(await count('session'), 0);
    await cdp.send('WebAuthn.clearCredentials', { authenticatorId });

    // username and password: create, sign out, wrong password, right password, add a passkey, delete
    await page.goto(ORIGIN + '/account/'); await see('#password-form');
    await page.fill('#username', 'pat_' + label); await page.fill('#password', 'long enough password'); await page.click('#password-create'); await see('[data-view="in"]');
    await page.click('#signout'); await see('#password-form');
    await page.fill('#username', 'pat_' + label); await page.fill('#password', 'the wrong password'); await page.click('#password-form button[type="submit"]');
    await page.waitForFunction(() => /invalid|did not match/i.test(document.getElementById('status').textContent), null, { timeout: 15000 });
    await page.fill('#password', 'long enough password'); await page.click('#password-form button[type="submit"]'); await see('[data-view="in"]');
    await page.click('#addpasskey'); await page.waitForFunction(() => document.getElementById('status').textContent === 'Passkey added.', null, { timeout: 15000 });
    assert.deepEqual([await count('user'), await count('passkey')], [1, 1], 'the passkey joined this account');
    await page.click('#signout'); await see('#passkeys'); await page.click('#passkey-signin'); await see('[data-view="in"]');
    assert.equal(await page.textContent('#who'), 'pat_' + label);
    await gone();
    assert.deepEqual(errors, []);
    console.log('PASS', label, width);
  } catch (e) { failed++; console.log('FAIL', label, e.message, '| status:', await page.textContent('#status'), errors); }
  await page.close();
}
await browser.close(); site.close(); await mf.dispose();
process.exit(failed ? 1 : 0);
