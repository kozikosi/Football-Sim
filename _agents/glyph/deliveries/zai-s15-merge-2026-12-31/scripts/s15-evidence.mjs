/* s15-evidence.mjs — the S15 side-by-side evidence set: the shell's surfaces at 1280 and 390, both modes,
 * plus the w89 reference frames from the live gh-pages bytes. Receipts: deliveries/evidence/s15-*.png */
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const OUT = path.join(ROOT, 'deliveries/evidence'); fs.mkdirSync(OUT, { recursive: true });
const URL_ = `http://localhost:${process.env.CP_PORT || 4179}/?dev=1&seed=b36:a3f2`;
const b = await chromium.launch(); const report = [];
for (const [w, h, tag] of [[1280, 800, '1280'], [390, 844, '390']]) for (const mode of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: mode }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL_); await p.waitForSelector('.cp-ts-team'); await p.evaluate((m) => { try { localStorage.setItem('cp:settings', JSON.stringify({ mode: m })); } catch {} }, mode);
  await p.evaluate((m) => { const sel = document.querySelector('#set-mode'); }); await p.locator('.cp-navbtn', { hasText: 'SETTINGS' }).click(); await p.waitForTimeout(300);
  const sel = p.locator('#set-mode'); if (await sel.count()) { await sel.selectOption(mode); await p.waitForTimeout(250); }
  await p.evaluate(() => { location.hash = '#/team'; }); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, `s15-home-${tag}-${mode}.png`), fullPage: tag === '390' });
  if (tag === '1280' && mode === 'light') { await p.locator('.cp-ts-team', { hasText: 'Kansas City Chiefs' }).click(); await p.locator('.cp-ts-slot').nth(2).click(); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, 's15-home-armed-1280-light.png') }); }
  await p.locator('.cp-ts-team', { hasText: 'Chicago Bears' }).click(); await p.locator('.cp-ts-go').click();
  await p.waitForSelector('[data-cinematic="welcome"]', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(2000);
  if (tag === '1280' && mode === 'light') await p.screenshot({ path: path.join(OUT, 's15-welcome-1280.png') });
  await p.waitForFunction(() => !document.querySelector('[data-cinematic]') || document.querySelector('[data-cinematic]').classList.contains('cp-fin-fadebg'), null, { timeout: 12000 });
  await p.mouse.click(20, 400); await p.waitForTimeout(700); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(OUT, `s15-board-${tag}-${mode}.png`), fullPage: false });
  if (tag === '1280' && mode === 'light') { await p.locator('.cp-navbtn', { hasText: 'ACCOUNT' }).click(); await p.waitForTimeout(900); await p.screenshot({ path: path.join(OUT, 's15-account-1280-light.png') }); }
  const sw = await p.evaluate(() => document.documentElement.scrollWidth); report.push(`${tag} ${mode}: scrollWidth=${sw} errors=${errs.length}${errs.length ? ' [' + errs[0].slice(0, 60) + ']' : ''}`);
  await ctx.close();
}
await b.close(); console.log(report.join('\n')); console.log('== S15 EVIDENCE · ' + fs.readdirSync(OUT).filter((f) => f.startsWith('s15-')).length + ' files ==');
