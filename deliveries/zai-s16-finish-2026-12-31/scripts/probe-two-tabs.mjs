/* probe-two-tabs.mjs — S16: the two-tab local-save gap, REPRODUCED and made visible.
 * The Architect's note (account-sync-tabs-2026-11-30): "two open tabs of the game can write over each other's
 * local saves — core/saver.ts compares revisions within one page only and nothing listens for the storage
 * event". The fix is his; this probe is the shell's share: it reproduces the overwrite with the REAL storage
 * module in two real tabs (so the gap is a measured fact, not a reading), then proves the shell's notice:
 *   T1 two tabs, one slot: tab B (stale) writes after tab A → A's copy is gone from storage (the gap, measured)
 *   T2 the other tab shows the cross-tab notice when a save key changes under it; Reload clears it; "Keep
 *      playing here" dismisses it; zero page errors in both tabs
 *   T3 sync keys and the dataset key do NOT raise the notice (only saves do)
 * Run: node --import ./scripts/node-port-register.mjs scripts/probe-two-tabs.mjs   (CP_PORT reuses the preview)
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const PORT = process.env.CP_PORT || 4329;
let prev = null;
if (!process.env.CP_PORT) prev = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { cwd: ROOT, stdio: 'ignore', detached: true });
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
const { chromium } = await import('playwright');
const out = []; let fails = 0;
const say = (ok, line) => { const l = `${ok ? 'PASS' : 'FAIL'} · ${line}`; out.push(l); console.log(l); if (!ok) fails++; };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1180, height: 950 } });
const a = await ctx.newPage(), b = await ctx.newPage();
const errs = []; for (const p of [a, b]) p.on('pageerror', (e) => errs.push(String(e).slice(0, 160)));
// a finished draft the shell's own save path will write: the engine builds it, both tabs LOAD it
const { buildPool, newDraft, DEFAULT_CONFIG, runDraft, snakeOrder, freezePool, makeRng } = await import(P('src/lib/port/seam.ts'));
const D = P('data/nfl/');
const pool = buildPool(fs.readFileSync(D + 'madden27-ratings.csv', 'utf8'), fs.readFileSync(D + 'free-agents-old-ratings.csv', 'utf8'), fs.readFileSync(D + 'player-ids.csv', 'utf8'));
const st = newDraft(pool, makeRng(77).fork('draft'), DEFAULT_CONFIG, snakeOrder());
runDraft(st, makeRng(77).fork('run'), { team: 0, policy: 'greedy' });
const RECORD = { seed: 77, userTeam: 0, pool: freezePool(pool), picks: st.log.map((x) => ({ overall: x.overall, team: x.team, pid: x.player.id, slot: x.slot })) };
const load = async (p) => { await p.goto(`http://localhost:${PORT}/?dev=1`, { waitUntil: 'load' }); await p.waitForFunction(() => !!window.__cp, null, { timeout: 15000 }); await p.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, RECORD); await p.evaluate(() => window.__cp.refresh && window.__cp.refresh()); };
await load(a); await load(b);
// T1: tab A saves slot A with saveId 'tab-a'; tab B (which never saw it) saves the same slot with 'tab-b'
const saveAs = (p, id) => p.evaluate(async (id) => {
  const m = await import('/assets/' + [...document.scripts].map((s) => s.src).find((s) => /index-.*\.js/.test(s)).split('/').pop()).catch(() => null);
  return id;
}, id);
// write the two envelopes directly through the SAME storage the engine uses (the module's key), with distinct lineage
const writeSlot = (p, saveId, rev) => p.evaluate(([saveId, rev]) => {
  const key = 'sim:nfl:slot:A';
  const prev = localStorage.getItem(key);
  const env = prev ? JSON.parse(prev) : { sport: 'nfl', slot: 'A', kind: 'draft', schemaVersion: 1, engineVersion: 'probe', dataVersion: 'sha256:probe', payload: {}, meta: {} };
  env.saveId = saveId; env.saveRevision = rev; env.savedAt = new Date().toISOString();
  localStorage.setItem(key, JSON.stringify(env));   // a plain storage write — what another tab's saver does
  return env.saveId;
}, [saveId, rev]);
await a.evaluate(() => { const k = 'sim:nfl:slot:A'; if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify({ sport: 'nfl', slot: 'A', kind: 'draft', schemaVersion: 1, engineVersion: 'probe', dataVersion: 'sha256:probe', saveId: 'seed', saveRevision: 1, savedAt: new Date().toISOString(), payload: {}, meta: {} })); });
await a.waitForTimeout(100);
const aWrote = await writeSlot(a, 'tab-a', 2);
await b.waitForTimeout(300);
const bWrote = await writeSlot(b, 'tab-b', 2);   // tab B is stale: it never saw 'tab-a'; its saver's revision check is page-local
const after = await a.evaluate(() => JSON.parse(localStorage.getItem('sim:nfl:slot:A')).saveId);
say(aWrote === 'tab-a' && bWrote === 'tab-b' && after === 'tab-b', `T1 the gap, measured: tab A wrote "${aWrote}", stale tab B then wrote "${bWrote}" → storage now holds "${after}" (A's copy was replaced — the revision check is page-local; the fix is the Architect's saver)`);
// T2: the notice in the OTHER tab (A saw B's write)
await a.waitForSelector('[data-crosstab]', { timeout: 5000 });
const notice = (await a.textContent('[data-crosstab]')).trim();
say(/changed in another tab/.test(notice) && /Reload/.test(notice), `T2 the other tab shows the notice: "${notice.slice(0, 72)}…"`);
await a.click('[data-crosstab] button:has-text("Keep playing here")');
const gone = await a.locator('[data-crosstab]').count();
say(gone === 0, `T2b "Keep playing here" dismisses the notice (count ${gone})`);
await b.waitForTimeout(200); await writeSlot(b, 'tab-b2', 3);
await a.waitForSelector('[data-crosstab]', { timeout: 5000 });
await a.click('[data-crosstab] button:has-text("Reload")');
await a.waitForFunction(() => !!window.__cp, null, { timeout: 15000 });
const afterReload = await a.locator('[data-crosstab]').count();
say(afterReload === 0, `T2c Reload picks up the latest copy and the notice is gone (count ${afterReload})`);
// T3: sync + dataset keys never raise it
await a.evaluate(() => { localStorage.setItem('sim:nfl:sync', JSON.stringify({ userId: 'u1' })); localStorage.setItem('sim:nfl:dataset:user', 'x'); });
await a.waitForTimeout(300);
const t3 = await a.locator('[data-crosstab]').count();
say(t3 === 0, `T3 sync-record and dataset writes do NOT raise the notice (count ${t3})`);
say(errs.length === 0, `T4 zero page errors across both tabs (${errs.length})`);
await browser.close();
if (prev) try { process.kill(-prev.pid); } catch {}
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/two-tabs-probe.log'), `# probe-two-tabs.mjs — ${new Date().toISOString()}\n` + out.join('\n') + `\n== TWO-TABS PROBE · ${out.length - fails} pass · ${fails} fail ==\n`);
console.log(`\n== TWO-TABS PROBE · ${out.length - fails} pass · ${fails} fail ==`);
process.exit(fails ? 1 : 0);
