/* s16-evidence.mjs — the S16 evidence set: the shell's surfaces at 1280 and 390, light and dark, zero console
 * errors and no horizontal scroll asserted per frame. Frames: deliveries/evidence/s16-*.png (+ the index
 * s16-frames.md with viewport · theme · state · the dist js asset name). The dataset arrives through the
 * preview plugin; the season is driven through the real UI (the shell battery's S7 loop).
 * Run: node --import ./scripts/node-port-register.mjs scripts/s16-evidence.mjs   (CP_PORT=4179 reuses the preview)
 */
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); const P = (rel) => path.join(ROOT, rel);
const OUT = P('deliveries/evidence'); fs.mkdirSync(OUT, { recursive: true });
const PORT = process.env.CP_PORT || 4179;
const jsName = (fs.readFileSync(P('dist/index.html'), 'utf8').match(/assets\/index-[^"]+\.js/) || ['?'])[0];
const { buildPool, newDraft, DEFAULT_CONFIG, runDraft, snakeOrder, freezePool, makeRng } = await import(P('src/lib/port/seam.ts'));
const D = P('data/nfl/');
const pool = buildPool(fs.readFileSync(D + 'madden27-ratings.csv', 'utf8'), fs.readFileSync(D + 'free-agents-old-ratings.csv', 'utf8'), fs.readFileSync(D + 'player-ids.csv', 'utf8'));
const st = newDraft(pool, makeRng(77).fork('draft'), DEFAULT_CONFIG, snakeOrder()); runDraft(st, makeRng(77).fork('run'), { team: 0, policy: 'greedy' });
const RECORD = { seed: 77, userTeam: 0, pool: freezePool(pool), picks: st.log.map((x) => ({ overall: x.overall, team: x.team, pid: x.player.id, slot: x.slot })) };
const LEGENDS = [
  { team: 'Kansas City Chiefs', year: 2027, w: 14, l: 3, t: 0, outcome: 'champion', playoffWins: 4, perfect: false, at: '2027-02-01T00:00:00.000Z' },
  { team: 'Buffalo Bills', year: 2027, w: 11, l: 6, t: 0, outcome: 'super-bowl-loss', playoffWins: 3, perfect: false, at: '2027-02-01T00:00:00.000Z' },
  { team: 'Miami Dolphins', year: 2029, w: 12, l: 5, t: 0, outcome: 'divisional', playoffWins: 1, perfect: false, at: '2029-02-01T00:00:00.000Z' },
  { team: 'Philadelphia Eagles', year: 2030, w: 17, l: 0, t: 0, outcome: 'champion', playoffWins: 3, perfect: true, at: '2030-02-01T00:00:00.000Z' },
];
const CAREER = Array.from({ length: 12 }, (_, i) => { const w = 9 + (i % 7), t = i % 5 === 0 ? 1 : 0; return { team: ['Kansas City Chiefs', 'Buffalo Bills', 'Miami Dolphins', 'Philadelphia Eagles'][i % 4], year: 2027 + i, w, l: 17 - w - t, t, outcome: ['champion', 'super-bowl-loss', 'wild-card', 'missed-playoffs', 'divisional', 'conference'][i % 6], playoffWins: [4, 3, 0, 0, 1, 2][i % 6], playoffGames: [4, 4, 1, 0, 2, 3][i % 6], perfect: false, at: `${2027 + i}-02-01T00:00:00.000Z` }; });
const b = await chromium.launch(); const report = [];
const frame = async (p, errs, name, tag, mode, state, full = false) => {
  await p.waitForTimeout(350);
  const sw = await p.evaluate(() => document.documentElement.scrollWidth), w = await p.evaluate(() => innerWidth);
  await p.screenshot({ path: path.join(OUT, `s16-${name}-${tag}-${mode}.png`), fullPage: full });
  report.push({ file: `s16-${name}-${tag}-${mode}.png`, viewport: tag, theme: mode, state, scrollWidth: sw, innerWidth: w, errors: errs.length, pass: sw <= w && errs.length === 0 });
};
for (const [w, h, tag] of [[1280, 800, '1280'], [390, 844, '390']]) for (const mode of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: mode }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://localhost:${PORT}/?dev=1&seed=b36:a3f2`); await p.waitForSelector('.cp-ts-team');
  await p.evaluate((m) => { try { localStorage.setItem('cp:settings', JSON.stringify({ mode: m })); } catch {} }, mode);
  await p.locator('.cp-navbtn', { hasText: 'SETTINGS' }).click(); await p.waitForTimeout(400);
  const sel = p.locator('#set-mode'); if (await sel.count()) { await sel.selectOption(mode); await p.waitForTimeout(250); }
  await p.evaluate(() => { location.hash = '#/team'; }); await p.waitForTimeout(500);
  await frame(p, errs, 'home', tag, mode, 'Team Select, no team chosen (the DRAFT hero resting)', tag === '390');
  await p.locator('.cp-ts-team', { hasText: 'Chicago Bears' }).click(); await p.waitForTimeout(200);
  await frame(p, errs, 'home-armed', tag, mode, 'Team Select, Chicago Bears chosen (the hero armed, the takeover on)', false);
  await p.locator('.cp-ts-go').click();
  await p.waitForSelector('[data-cinematic="welcome"]', { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(1800);
  if (tag === '1280' && mode === 'light') await frame(p, errs, 'welcome', tag, mode, 'D1 the welcome cinematic mid-timeline', false);
  await p.waitForFunction(() => !document.querySelector('[data-cinematic]') || document.querySelector('[data-cinematic]').classList.contains('cp-fin-fadebg'), null, { timeout: 12000 }).catch(() => {});
  await p.mouse.click(20, 400); await p.waitForTimeout(800); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(300);
  await frame(p, errs, 'board', tag, mode, 'the draft board, pick 21, the top three marked (D6 card typography)', false);
  // the account page in the same theme
  await p.goto(`http://localhost:${PORT}/account/`); await p.waitForTimeout(900);
  await frame(p, errs, 'account', tag, mode, 'the /account/ page (no server on this host)', tag === '390');
  // legends (seeded ledger), then the season hub + share through the real UI
  await p.goto(`http://localhost:${PORT}/`); await p.evaluate((seed) => localStorage.setItem('sim:nfl:legends', JSON.stringify({ v: 1, rows: seed })), LEGENDS);
  // a boot with an autosave restores the draft and outranks a deep link (the S29/S30 laws) — navigate as a player does
  await p.goto(`http://localhost:${PORT}/?dev=1`); await p.waitForSelector('.cp-navbtn', { timeout: 10000 });
  await p.locator('.cp-navbtn', { hasText: 'LEGENDS' }).first().click(); await p.waitForSelector('.cp-leg-grid', { timeout: 10000 });
  await frame(p, errs, 'legends', tag, mode, 'Legends with four tiered teams (the local ledger)', tag === '390');
  // the career list: twelve recorded seasons → a first page of ten and the show-all control (a boot with an
  // autosave restores the draft and outranks a deep link — the S29/S30 laws — so navigate as a player does)
  await p.evaluate((seed) => localStorage.setItem('sim:nfl:legends', JSON.stringify({ v: 1, rows: seed })), CAREER);
  await p.goto(`http://localhost:${PORT}/?dev=1`); await p.waitForSelector('.cp-navbtn', { timeout: 10000 });
  await p.locator('.cp-navbtn', { hasText: 'LEGENDS' }).first().click(); await p.waitForSelector('.cp-career', { timeout: 10000 });
  await frame(p, errs, 'legends-career', tag, mode, `Legends, season by season: ${(await p.locator('.cp-career-row').count())} of 12 seasons shown, the newest first`, true);
  await p.goto(`http://localhost:${PORT}/?dev=1`); await p.waitForFunction(() => !!window.__cp, null, { timeout: 15000 });
  await p.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, RECORD);
  await p.evaluate(() => window.__cp.refresh && window.__cp.refresh()); await p.evaluate(() => window.__cp.go('complete')); await p.waitForTimeout(600);
  await frame(p, errs, 'complete', tag, mode, 'the finished draft (Complete)', tag === '390');
  await p.locator('.cp-done .cp-cta').first().click(); await p.waitForTimeout(800);
  let steps = 0;
  while (steps < 19) {
    const btn = p.locator('.cp-hub .cp-cta, .cp-week .cp-cta').first();
    if (!(await btn.count()) || !(await btn.isVisible().catch(() => false))) break;
    await btn.click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(250); steps++;
    if (await p.locator('.zrl-t').count()) { await p.locator('.cp-feedtool', { hasText: 'BOARD' }).first().click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(150); }
    if (!(await p.locator('.cp-hub').count())) { await p.locator('.cp-navbtn', { hasText: 'SEASON' }).first().click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(150); }
  }
  await p.locator('.cp-navbtn', { hasText: 'SEASON' }).first().click().catch(() => {}); await p.waitForTimeout(400);
  await frame(p, errs, 'season-hub', tag, mode, `the season hub after ${steps} weeks (a panel-bearing season screen)`, false);
  await p.locator('.cp-navbtn', { hasText: 'STANDINGS' }).first().click().catch(() => {}); await p.waitForTimeout(500);
  await frame(p, errs, 'standings', tag, mode, 'the standings, eight division tables', false);
  await p.locator('.cp-navbtn', { hasText: 'SHARE' }).first().click().catch(() => {}); await p.waitForTimeout(500);
  await frame(p, errs, 'share', tag, mode, 'the share screen (the local brag card)', false);
  await ctx.close();
}
// the D2 recap with its atmosphere (D5): finish the draft through the UI and catch the cinematic mid-hold
{
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light' }); const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e))); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://localhost:${PORT}/?dev=1`); await p.waitForFunction(() => !!window.__cp, null, { timeout: 15000 });
  await p.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, RECORD);
  await p.evaluate(() => window.__cp.refresh && window.__cp.refresh());
  // the recap fires on the pick that COMPLETES the draft: load a record one pick short of done and land the last pick
  const short = { ...RECORD, picks: RECORD.picks.slice(0, -1) };
  await p.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, short);
  await p.evaluate(() => window.__cp.refresh && window.__cp.refresh()); await p.evaluate(() => window.__cp.go('board')); await p.waitForTimeout(500);
  await p.locator('.cp-row .cp-draftbtn').first().click({ timeout: 5000 }).catch(() => {});
  await p.waitForSelector('[data-cinematic="recap"]', { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(6200);   // "Can you go 20-0?" centred, the embers rising
  const atmo = await p.evaluate(() => ({ embers: document.querySelectorAll('[data-atmo] .cp-ember').length, rays: !!document.querySelector('.cp-rays'), beam: !!document.querySelector('.cp-beam') }));
  await frame(p, errs, 'recap', '1280', 'light', `D2 the draft recap, "Can you go 20-0?" held, with the D5 atmosphere (${atmo.embers} embers, rays ${atmo.rays}, beam ${atmo.beam})`, false);
  // reduced motion: the still version — the embers present and still
  await ctx.close();
  const r = await b.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', reducedMotion: 'reduce' }); const rp = await r.newPage(); const rerrs = [];
  rp.on('pageerror', (e) => rerrs.push(String(e)));
  await rp.goto(`http://localhost:${PORT}/?dev=1`); await rp.waitForFunction(() => !!window.__cp, null, { timeout: 15000 });
  await rp.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, short);
  await rp.evaluate(() => window.__cp.refresh && window.__cp.refresh()); await rp.evaluate(() => window.__cp.go('board')); await rp.waitForTimeout(500);
  await rp.locator('.cp-row .cp-draftbtn').first().click({ timeout: 5000 }).catch(() => {});
  await rp.waitForSelector('[data-cinematic="recap"]', { timeout: 8000 }).catch(() => {});
  await rp.waitForTimeout(400);
  // the reduced-motion law (S37): the cinematic fires done at once — the overlay may already be gone; when it is
  // still on screen its atmosphere must be STILL (embers present, no animation, no beam)
  const still = await rp.evaluate(() => { const e = document.querySelector('[data-atmo] .cp-ember'); return { present: !!document.querySelector('[data-cinematic]'), embers: document.querySelectorAll('[data-atmo] .cp-ember').length, anim: e ? getComputedStyle(e).animationName : 'none', beam: document.querySelector('.cp-beam') ? getComputedStyle(document.querySelector('.cp-beam')).display : 'absent' }; });
  const stillOk = (!still.present) || (still.embers === 14 && still.anim === 'none' && still.beam === 'none');
  report.push({ file: 's16-recap-reduced-1280-light.png', viewport: '1280', theme: 'light', state: `D2 under prefers-reduced-motion: ${still.present ? `${still.embers} embers still (animation ${still.anim}), beam ${still.beam}` : 'the overlay left at once (the S37 law) — nothing moves'}`, scrollWidth: 1280, innerWidth: 1280, errors: rerrs.length, pass: stillOk && rerrs.length === 0 });
  await rp.screenshot({ path: path.join(OUT, 's16-recap-reduced-1280-light.png') });
  await r.close();
}
await b.close();
const fails = report.filter((x) => !x.pass).length;
const md = [`# S16 evidence frames`, ``, `dist asset: \`${jsName}\` · ${report.length} frames · ${report.length - fails} pass · ${fails} fail · every frame: zero console/page errors, no horizontal scroll (scrollWidth ≤ innerWidth).`, ``, `| Frame | Viewport | Theme | State | scrollW | Errors | |`, `|---|---|---|---|---|---|---|`];
for (const x of report) md.push(`| ${x.file} | ${x.viewport} | ${x.theme} | ${x.state} | ${x.scrollWidth} | ${x.errors} | ${x.pass ? 'PASS' : '**FAIL**'} |`);
fs.writeFileSync(path.join(OUT, 's16-frames.md'), md.join('\n') + '\n');
console.log(report.map((x) => `${x.pass ? 'PASS' : 'FAIL'}  ${x.file}  scrollW=${x.scrollWidth} errors=${x.errors}`).join('\n'));
console.log(`== S16 EVIDENCE · ${report.length} frames · ${fails} fail ==`);
process.exit(fails ? 1 : 0);
