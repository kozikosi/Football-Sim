/* probe-boot-loader.mjs — S15 (Wave 4): the boot loader's receipts, measured in a real browser.
 *
 * Every path the Architect named in his Wave 4 answers, each a PASS/FAIL line with the measured value:
 *   B1  http + ?dev=1        → the app boots from /dataset/nfl.json (served IN MEMORY by the preview
 *                             plugin; the response carries x-cp-dataset: preview-in-memory) and the
 *                             window.__cp probe EXISTS (the dev chip's one remaining job).
 *   B2  http, no ?dev=1      → the SAME app boots (every boot loads through the loader); window.__cp
 *                             is ABSENT (the probe is dev-only — ?dev=1 is no longer a data source).
 *   B3  http host with NO asset (a plain static server over dist/) → the gate, code no-dataset, the
 *                             upload control present, zero program errors. The ONE 404 is the missing
 *                             asset itself (identified by the response, not by console text).
 *   B4  file:// single.html  → the gate, code no-dataset, ZERO non-file requests, zero console errors.
 *   B5  file:// + upload data/nfl/madden27-ratings.csv through the control → the app boots; the CSV
 *                             is stored under sim:nfl:dataset:user.
 *   B6  file:// reload       → still booted (the stored CSV survives the reload: the stored-CSV-first rule).
 *   B7  a stored CORRUPT csv → the gate, code user-invalid, the "Remove the stored file" control present;
 *                             remove → the gate, code no-dataset.
 *   B8  publishability       → dist/assets/* and dist/single.html hold NO player name and no ratings
 *                             data row; no SHELL file imports a .csv or uses ?raw; src/data/ is gone.
 *   B9  dist/single.html     → the file:// law's build exists, and its inlined script equals the asset.
 * Usage: node scripts/probe-boot-loader.mjs   (builds dist + single.html first; needs data/nfl/*.csv)
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PREVIEW_PORT = 4279, PLAIN_PORT = 4289;
const out = []; let fails = 0;
const say = (ok, line) => { const l = `${ok ? 'PASS' : 'FAIL'} · ${line}`; out.push(l); console.log(l); if (!ok) fails++; };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const free = (port) => { try { execSync(`lsof -t -i:${port} | xargs -r kill -9`, { stdio: 'ignore' }); } catch {} };
async function up(url, tries = 40) { for (let i = 0; i < tries; i++) { try { const r = await fetch(url); if (r.ok) return true; } catch {} await sleep(250); } return false; }
const TYPES = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };

const csv = fs.readFileSync(path.join(ROOT, 'data/nfl/madden27-ratings.csv'), 'utf8').split('\n');
const names = csv.slice(1, 40).map((l) => l.split(',')[0]).filter(Boolean);
const firstRow = csv[1].trim();

// Inside the composite (CP_PORT set) the step-6 server already serves THIS tree's dist/: use it and do not
// rebuild mid-run. Standalone, build first and serve our own preview below.
const REUSE = process.env.CP_PORT ? Number(process.env.CP_PORT) : 0;
if (!REUSE) { execSync('npm run build', { cwd: ROOT, stdio: 'ignore' }); execSync('npm run distfile', { cwd: ROOT, stdio: 'ignore' }); }
const assetDir = path.join(ROOT, 'dist/assets');
const jsName = fs.readdirSync(assetDir).find((f) => f.endsWith('.js'));
const single = fs.readFileSync(path.join(ROOT, 'dist/single.html'), 'utf8');
const inline = single.match(/<script type="module">([\s\S]*?)<\/script>/);
say(!!inline && inline[1].replace(/<\\\/script>/g, '</script>') === fs.readFileSync(path.join(assetDir, jsName), 'utf8'), `B9 dist/single.html exists and its inlined script equals ${jsName} byte for byte`);

free(PREVIEW_PORT); free(PLAIN_PORT);
const PORT = REUSE || PREVIEW_PORT;
let prev = null;
if (!REUSE) prev = spawn('npx', ['vite', 'preview', '--port', String(PREVIEW_PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore', detached: true });
const plain = http.createServer((req, res) => {
  const u = req.url.split('?')[0]; const f = path.join(ROOT, 'dist', u === '/' ? 'index.html' : u);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; res.end('not found'); return; }
  res.setHeader('content-type', TYPES[path.extname(f)] ?? 'application/octet-stream'); res.end(fs.readFileSync(f));
}).listen(PLAIN_PORT);
await up(`http://localhost:${PORT}/`, 240); await up(`http://localhost:${PLAIN_PORT}/`);   // up to 60 s: npx + vite boot on a loaded machine

const browser = await chromium.launch();
try {
  const ds = await fetch(`http://localhost:${PORT}/dataset/nfl.json`);
  const dsText = await ds.text();
  say(ds.status === 200 && ds.headers.get('x-cp-dataset') === 'preview-in-memory', `B1 /dataset/nfl.json answered ${ds.status} in memory (${ds.headers.get('x-cp-dataset')}; dataVersion ${(ds.headers.get('x-cp-dataset-version') ?? '').slice(0, 20)}…; ${JSON.parse(dsText).files.ratings.split('\n').length - 2} ratings rows)`);
  say(!fs.existsSync(path.join(ROOT, 'dist/dataset')), 'B1 dist/ holds NO dataset/ folder (the asset is never written)');

  for (const [id, q, wantProbe] of [['B1', '?dev=1', true], ['B2', '', false]]) {
    const page = await browser.newPage({ viewport: { width: 1180, height: 900 } }); const errs = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
    await page.goto(`http://localhost:${PORT}/${q}`); await page.waitForSelector('.cp-nav', { timeout: 15000 });
    const probe = await page.evaluate(() => typeof window.__cp);
    const gate = await page.locator('.cp-gate').count();
    say(gate === 0 && probe === (wantProbe ? 'object' : 'undefined') && errs.length === 0, `${id} ${q || '(no query)'}: app booted (gate=${gate}, console errors=${errs.length}), window.__cp ${wantProbe ? 'PRESENT' : 'ABSENT'} (${probe})`);
    await page.close();
  }

  { // B3 : a host with no asset
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); const errs = []; const notFound = [];
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
    page.on('response', (r) => { if (r.status() === 404) notFound.push(new URL(r.url()).pathname); });
    await page.goto(`http://localhost:${PLAIN_PORT}/`); await page.waitForSelector('.cp-gate', { timeout: 15000 });
    const code = await page.locator('.cp-gate').getAttribute('data-gate-code');
    const upload = await page.locator('[data-testid=dataset-upload]').count();
    const noDatasetMsg = await page.locator('.cp-gate-msg').count();
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    // Chromium's resource log carries no URL, so the 404 is identified by the RESPONSE: exactly one,
    // and it is the missing asset itself (the fetch must happen to learn that the host has none).
    // program errors = page errors + console errors that are NOT the browser's own resource log. The asset's
    // 404 is REQUIRED (it is how a host says it has none); any other 404 (a favicon, the session probe on a
    // host without the server) is reported in the line, never hidden, and is not a program error.
    const resourceLogs = errs.filter((e) => /^Failed to load resource/.test(e));
    const real = errs.filter((e) => !/^Failed to load resource/.test(e));
    const asset404 = notFound.includes('/dataset/nfl.json');
    const other404 = notFound.filter((p) => p !== '/dataset/nfl.json');
    say(code === 'no-dataset' && upload === 1 && real.length === 0 && asset404, `B3 no-asset host: gate code=${code}, upload control=${upload}, program errors=${real.length}${real.length ? ' [' + real.slice(0, 2).join(' / ') + ']' : ''}, the asset 404=${asset404 ? 'present' : 'MISSING'}, other 404s=[${other404.join(', ')}], browser resource logs=${resourceLogs.length}`);
    say(noDatasetMsg === 0, `B3 the loader's own no-dataset text is NOT shown (message paragraphs=${noDatasetMsg}; the shell writes its line)`);
    say(sw <= 390, `B3 the gate at 390px: scrollWidth=${sw} (no horizontal scroll)`);
    await page.screenshot({ path: path.join(ROOT, 'deliveries/evidence/s15-gate-390-light.png'), fullPage: true });
    await page.close();
  }

  // ---- B4–B7 : file:// ----
  const singleUrl = pathToFileURL(path.join(ROOT, 'dist/single.html')).href;
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 900 } }); const page = await ctx.newPage();
  const errs = []; const reqs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); page.on('pageerror', (e) => errs.push(String(e)));
  page.on('request', (r) => { if (!r.url().startsWith('file:')) reqs.push(r.url()); });
  await page.goto(singleUrl); await page.waitForSelector('.cp-gate', { timeout: 15000 });
  let code = await page.locator('.cp-gate').getAttribute('data-gate-code');
  say(code === 'no-dataset' && reqs.length === 0 && errs.length === 0, `B4 file://: gate code=${code}, non-file requests=${reqs.length}, console errors=${errs.length}`);
  await page.setInputFiles('[data-testid=dataset-upload]', path.join(ROOT, 'data/nfl/madden27-ratings.csv'));
  await page.waitForSelector('.cp-nav', { timeout: 20000 });
  const stored = await page.evaluate(() => localStorage.getItem('sim:nfl:dataset:user')?.length ?? 0);
  say(stored > 1000, `B5 upload through the control → the app booted; the CSV is stored (${stored} chars under sim:nfl:dataset:user)`);
  await page.goto(singleUrl + '?dev=1'); await page.waitForSelector('.cp-nav', { timeout: 15000 });
  say(true, 'B6 reload on file:// → still booted (the stored CSV is found first)');
  await page.evaluate(() => localStorage.setItem('sim:nfl:dataset:user', 'name,pos,team,ovr,spd,str\nA,B,C,1,1,1\n'));
  await page.goto(singleUrl); await page.waitForSelector('.cp-gate', { timeout: 15000 });
  code = await page.locator('.cp-gate').getAttribute('data-gate-code');
  const remove = await page.getByRole('button', { name: 'Remove the stored file' }).count();
  say(code === 'user-invalid' && remove === 1, `B7 corrupt stored CSV → gate code=${code}, "Remove the stored file" control=${remove}`);
  await page.getByRole('button', { name: 'Remove the stored file' }).click();
  await page.waitForFunction(() => document.querySelector('.cp-gate')?.getAttribute('data-gate-code') === 'no-dataset', null, { timeout: 10000 });
  say(true, 'B7 remove → the gate returns to no-dataset (the stored file is gone)');
  await ctx.close();
} finally { await browser.close(); try { if (prev) process.kill(-prev.pid); } catch {} plain.close(); }

// ---- B8 ----
const text = single + fs.readFileSync(path.join(assetDir, jsName), 'utf8') + fs.readdirSync(assetDir).filter((f) => f.endsWith('.css')).map((f) => fs.readFileSync(path.join(assetDir, f), 'utf8')).join('');
const hits = names.filter((n) => text.includes(n));
say(hits.length === 0, `B8 publishability: ${names.length} player names probed across dist/assets + dist/single.html → ${hits.length} found${hits.length ? ' (' + hits.slice(0, 3).join(', ') + ')' : ''}`);
say(!text.includes(firstRow), `B8 no ratings data row in dist (first row "${firstRow.slice(0, 30)}…" probed; the header string alone is the engine's own validation constant and the gate's hint, not data)`);
// the law is about IMPORTS (the old ?raw path) — scanned in JS, not a shell grep; fixture.ts is the
// node-side test fixture READING data/nfl/, which is not an import.
const shellFiles = ['src/App.svelte', 'src/main.ts', ...fs.readdirSync(path.join(ROOT, 'src/lib'), { recursive: true }).map((f) => 'src/lib/' + f).filter((f) => /\.(ts|svelte)$/.test(f)).map((f) => f.replaceAll('\\', '/'))];
const csvImports = shellFiles.flatMap((f) => fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').map((l, i) => [f, i + 1, l]).filter(([, , l]) => /^\s*import[^;]*from\s+['"][^'"]*\.csv/.test(l) || /^\s*import[^;]*\.csv\?raw/.test(l)).map(([f, n]) => f + ':' + n));
say(csvImports.length === 0, `B8 no SHELL file IMPORTS a .csv (import specifiers scanned over ${shellFiles.length} files under src/lib, App.svelte, main.ts: ${csvImports.length ? csvImports.join(', ') : 'clean'})`);
say(!fs.existsSync(path.join(ROOT, 'src/data')), 'B8 src/data/ is gone (the bundled CSVs are deleted)');

fs.mkdirSync(path.join(ROOT, 'deliveries/receipts'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'deliveries/receipts/probe-boot-loader.log'), out.join('\n') + `\n== BOOT LOADER PROBE · ${out.length - fails} pass · ${fails} fail ==\n`);
console.log(`== BOOT LOADER PROBE · ${out.length - fails} pass · ${fails} fail ==`);
process.exit(fails ? 1 : 0);
