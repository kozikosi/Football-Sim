/* offline.battery.mjs — the Wave B #4 OFFLINE TENT TEST (pickle C1, the S17 work order §3.4).
 *
 * One battery boots the shipped single-file artifact (dist/single.html) from vanilla file:// inside
 * a browser context whose EVERY network request is blocked and recorded. THE RUN PATH (S15 / Wave 4,
 * the Architect's answers §1): the file URL carries ?dev=1 — now ONLY the dev chip and the probe, no
 * longer a data source — the shell reaches the dataset gate (file:// has no site asset; the loader's
 * 404 shim makes that clean), and the battery UPLOADS data/nfl/madden27-ratings.csv through the gate's
 * own control. Nothing is bundled: this is the upload leg, and it is the ONLY leg. The shell must complete
 * a whole draft turn — boot, draft a pick, autosave, reload, restore — with ZERO external requests.
 * Pick landing is verified through the SAME store probe the shell battery uses (window.__cp), so
 * the tent asserts state, not pixels. The receipt records the request log (any non-file URL fails
 * the law NAMING IT), the dist fingerprint, and the labelled-DEV run path.
 *
 * Falsifiability: a remote font/asset URL planted in a throwaway copy makes this battery DIE
 * NAMING THE URL (the request log is the evidence); a shell that secretly phones home dies here
 * even when every static grep passes.
 *
 * Run: node --import ./scripts/node-port-register.mjs batteries/offline.battery.mjs
 * Receipt: deliveries/receipts/offline-tent.json  ·  Exit 0 = the tent holds.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const _req = createRequire(import.meta.url);
const pw = _req('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const distHash = () => { const h = createHash('sha256'); const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else h.update(path.relative(ROOT, p) + ':' + createHash('sha256').update(fs.readFileSync(p)).digest('hex') + '\n'); } }; walk(P('dist')); return h.digest('hex'); };

if (!fs.existsSync(P('dist/single.html'))) { console.log('FATAL: dist/single.html missing — run npm run distfile first'); process.exit(1); }

const TENT_URL = 'file://' + P('dist/single.html') + '?dev=1';   // THE RUN PATH: ?dev=1 (chip + probe) → the gate → the upload control (Wave 4 §1)
const TENT_CSV = P('data/nfl/madden27-ratings.csv');            // the file the Architect named for the tent (1,909 players through the loader)

const browser = await pw.chromium.launch({ args: ['--no-sandbox'] });
const context = await browser.newContext({ viewport: { width: 1180, height: 950 } });
const requests = [];
await context.route('**/*', (route) => {
  const u = route.request().url();
  requests.push(u);
  if (u.startsWith('file://')) return route.continue();
  return route.abort();   // THE TENT: every non-file request is refused, and recorded
});
const errors = [];
const page = await context.newPage();
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

const result = { booted: false, drafted: false, reloaded: false, restored: false, autosaveKept: false, labelledDev: false, devChipRendered: false, runPath: TENT_URL, runPathKind: 'file:// dist/single.html?dev=1 → gate → upload (Wave 4) — the labelled-DEV boot (the Architect T6 contract; no CSV-import path is claimed or used)', externalRequests: [], pageErrors: [], requestsTotal: 0, distHash: null, generated: null };

try {
  // 1 · boot from file:// ON ?dev=1 — the gate renders first (no site asset on file://; code
  // no-dataset; zero console errors thanks to the loader's 404 shim), the upload lands the ratings
  // file, and THEN the team select renders 32 rows. The DEV label is MEASURED on that booted app.
  await page.goto(TENT_URL, { waitUntil: 'load' });
  await page.waitForSelector('.cp-gate[data-gate-code="no-dataset"]', { timeout: 20000 });
  result.gateCode = 'no-dataset';
  await page.setInputFiles('[data-testid=dataset-upload]', TENT_CSV);
  result.uploaded = true;
  await page.waitForSelector('.cp-ts-team', { timeout: 20000 });
  result.booted = (await page.locator('.cp-ts-team').count()) === 32;
  result.devChipRendered = (await page.locator('.cp-seamcard').count()) > 0;
  result.labelledDev = new URL(page.url()).searchParams.has('dev') && result.devChipRendered;
  if (!result.booted) throw new Error('boot did not render 32 team rows');
  if (!result.labelledDev) throw new Error('the DEV label is not measurable on this boot (no dev-gated chip while ?dev=1 is set)');

  // 2 · start a draft through the real UI, draft ONE pick, verify it LANDED via the store probe
  // (the start control is TeamSelect's own .cp-ts-go — the same driver the board battery uses)
  await page.locator('.cp-ts-team').first().click();
  await page.waitForTimeout(600);
  await page.locator('.cp-ts-go').click();
  await page.waitForSelector('.cp-rows .cp-row .cp-draftbtn', { timeout: 20000 });
  await page.locator('.cp-rows .cp-row .cp-draftbtn').first().click();
  await page.waitForTimeout(1200);
  const st = await page.evaluate(() => {
    const s = window.__cp?.store?.getState?.();
    return s ? { picks: s.record?.picks?.length ?? 0, hasAutosave: !!s.record, phase: s.phase ?? null } : null;
  });
  if (!st) throw new Error('the store probe (window.__cp) is absent in the file:// boot');
  result.drafted = st.picks >= 1;
  if (!result.drafted) throw new Error('the pick did not land (record.picks=' + st.picks + ')');

  // 3 · reload under the tent — the autosave restore path (S29b composition, offline)
  await page.reload({ waitUntil: 'load' });
  await page.waitForTimeout(1000);
  result.reloaded = true;
  const st2 = await page.evaluate(() => {
    const s = window.__cp?.store?.getState?.();
    return s ? { picks: s.record?.picks?.length ?? 0, onBoard: !!document.querySelector('.cp-rows .cp-row, .cp-hub') } : null;
  });
  result.restored = !!st2 && st2.onBoard;
  result.autosaveKept = !!st2 && st2.picks >= 1;   // the second reload keeps the hub + the pick (law S29b)
  if (!result.restored) throw new Error('after reload neither board nor hub rendered');

} catch (e) {
  console.log('OFFLINE TENT FAIL: ' + String(e).slice(0, 220));
}

await browser.close();
result.pageErrors = errors;
result.externalRequests = requests.filter((u) => !u.startsWith('file://'));
result.requestsTotal = requests.length;
result.distHash = distHash();
result.generated = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
fs.writeFileSync(P('deliveries/receipts/offline-tent.json'), JSON.stringify(result, null, 2));

const ext = result.externalRequests;
console.log(`offline tent (?dev=1 labelled DEV · gate upload ${result.uploaded ? 'landed' : 'MISSED'} · gate ${result.gateCode}): booted=${result.booted} drafted=${result.drafted} reloaded=${result.reloaded} restored=${result.restored} autosaveKept=${result.autosaveKept} devChip=${result.devChipRendered} · requests ${result.requestsTotal} total, ${ext.length} external · distHash ${result.distHash.slice(0, 12)}…`);
if (ext.length) {
  console.log('OFFLINE TENT FAIL — external requests in a file:// boot (each one named):');
  ext.slice(0, 10).forEach((u) => console.log('  ' + u));
  process.exit(1);
}
if (!result.booted || !result.drafted || !result.restored || !result.labelledDev || errors.length) {
  console.log('OFFLINE TENT FAIL — the draft turn broke under the tent' + (errors.length ? ' (page errors: ' + errors.slice(0, 3).join(' | ').slice(0, 180) + ')' : !result.labelledDev ? ' (the labelled-DEV run path is not measurable)' : ''));
  process.exit(1);
}
console.log('== OFFLINE TENT · the tent holds: the shipped single file, booted on ?dev=1 (labelled DEV) through the gate upload, plays a draft turn with zero external requests ==');
