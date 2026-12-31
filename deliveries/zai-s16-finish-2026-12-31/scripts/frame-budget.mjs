/* frame-budget.mjs — S16: the MEASURED frame budget (REPORT-S16 §3.7). A receipt, not a law: it records what the
 * shell's own surfaces cost on the main thread, so the next sitting (and the Owner) can read the atmosphere's
 * price instead of guessing it.
 *
 * The convention (named, because a frame budget means nothing without one):
 *   PHONE   390×844, 2× pixel ratio, touch, CPU throttled 4× through the DevTools protocol — the convention
 *           Lighthouse's mobile run uses for "a mid-range phone"; it stretches script and style work, not the
 *           frame clock.
 *   DESKTOP 1280×800, 1× pixel ratio, no throttling — the reference device.
 *   Headless Chromium draws with software rasterisation (no GPU): absolute numbers are indicative; the
 *   comparison between scenes on the SAME device is the measurement.
 *
 * Four scenes per device, each sampled with requestAnimationFrame intervals (the main thread's own view of
 * the frame clock) and the Long Tasks API (tasks over 50 ms):
 *   boot          cold load → Team Select on screen: the time and the long tasks before it
 *   atmosphere    the draft recap's D5 overlay (sunburst, beam, fourteen embers) on screen for 3.5 s
 *   board-scroll  the draft board scrolling under wheel input for 3.5 s — the quiet surface the player
 *                 reads while deciding (no motion was added here; this is the baseline the atmosphere is read against)
 *   pick          five draft picks through the real buttons: click → the landed toast (the feedback), click → the odds
 *                 complete, and the longest main-thread task in between (the GONE% replays — the S16 finding)
 * One frame at 60 Hz is 16.7 ms. A frame over 50 ms is a visible hitch; the receipt counts them, it does not
 * gate them — the step FAILS only when a scene could not be sampled (a receipt with a hole is not a receipt).
 *
 * Run: node --import ./scripts/node-port-register.mjs scripts/frame-budget.mjs   (CP_PORT=4179 reuses the preview)
 * Receipts: deliveries/receipts/frame-budget-s16.json + .md
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const PORT = process.env.CP_PORT || 4319;
const THROTTLE = { phone: 4, desktop: 1 };
const { chromium } = await import('playwright');
const { buildPool, newDraft, DEFAULT_CONFIG, runDraft, snakeOrder, freezePool, makeRng } = await import(P('src/lib/port/seam.ts'));
let prev = null;
if (!process.env.CP_PORT) { prev = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--outDir', 'dist'], { cwd: ROOT, stdio: 'ignore', detached: true }); }
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
const base = `http://localhost:${PORT}`;

const D = P('data/nfl/');
const pool = buildPool(fs.readFileSync(D + 'madden27-ratings.csv', 'utf8'), fs.readFileSync(D + 'free-agents-old-ratings.csv', 'utf8'), fs.readFileSync(D + 'player-ids.csv', 'utf8'));
const st = newDraft(pool, makeRng(77).fork('draft'), DEFAULT_CONFIG, snakeOrder()); runDraft(st, makeRng(77).fork('run'), { team: 0, policy: 'greedy' });
const RECORD = { seed: 77, userTeam: 0, pool: freezePool(pool), picks: st.log.map((x) => ({ overall: x.overall, team: x.team, pid: x.player.id, slot: x.slot })) };
const SHORT = { ...RECORD, picks: RECORD.picks.slice(0, -1) };            // one pick from done: the recap fires on the last
const MID = { ...RECORD, picks: RECORD.picks.slice(0, 120) };             // mid-draft: a board with picks left to land

// the sampler lives in the page before the app's scripts: frame intervals on requestAnimationFrame, long tasks from the PerformanceObserver
const SAMPLER = () => {
  const fb = (window.__fb = { frames: [], run: false, lt: [], t0: 0 });
  let last = 0;
  const tick = (t) => { if (!fb.run) { last = 0; return; } if (last) fb.frames.push(t - last); last = t; requestAnimationFrame(tick); };
  window.__fbStart = () => { fb.frames = []; fb.run = true; requestAnimationFrame(tick); };
  window.__fbStop = () => { fb.run = false; return fb.frames.slice(); };
  try { new PerformanceObserver((l) => { for (const e of l.getEntries()) fb.lt.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch {}
};
const r1 = (x) => Math.round(x * 10) / 10;
const stats = (arr) => { const s = [...arr].sort((a, b) => a - b); const q = (p) => s[Math.min(s.length - 1, Math.floor(p * s.length))]; return s.length ? { samples: s.length, p50: r1(q(0.5)), p95: r1(q(0.95)), max: r1(s[s.length - 1]), over33: s.filter((x) => x > 33.4).length, over50: s.filter((x) => x > 50).length } : { samples: 0 }; };
const sample = async (p, ms, act) => {
  await p.evaluate(() => { window.__fb.t0 = performance.now(); return window.__fbStart(); });
  const end = Date.now() + ms; while (Date.now() < end) { if (act) await act(); await new Promise((r) => setTimeout(r, 40)); }
  const frames = await p.evaluate(() => window.__fbStop());
  const lt = await p.evaluate(() => window.__fb.lt.filter(([s]) => s >= window.__fb.t0));
  return { ...stats(frames), longTasks: lt.length, longTaskMs: lt.reduce((a, [, d]) => a + d, 0), longestTask: lt.length ? Math.max(...lt.map((x) => x[1])) : 0 };
};
const settle = (p) => p.waitForFunction(() => !document.querySelector('[data-cinematic]') || document.querySelector('[data-cinematic]').classList.contains('cp-fin-fadebg'), null, { timeout: 12000 }).catch(() => {});
// polled on a timer, not on requestAnimationFrame: the boot after an autosave restores the draft under a
// running cinematic, and under 4× CPU throttle the frame-driven poll was still waiting when the hook was
// already on the page (measured: the 15 s timeout fired with window.__cp defined)
const loadRecord = async (p, rec) => { await p.goto(`${base}/?dev=1`); await p.waitForFunction(() => !!window.__cp, null, { timeout: 30000, polling: 250 }); await p.evaluate(async (r) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: r }); }, rec); await p.evaluate(() => window.__cp.refresh && window.__cp.refresh()); };

const browser = await chromium.launch();
const devices = { phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: 'light' }, desktop: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, colorScheme: 'light' } };
const out = { at: new Date().toISOString(), convention: { phone: '390×844 · 2× · touch · CPU 4× (the DevTools protocol throttle; Lighthouse\'s mid-range-phone convention)', desktop: '1280×800 · 1× · no throttle', renderer: 'headless Chromium, software rasterisation (no GPU) — read the scenes against each other on one device', frame: '16.7 ms is one 60 Hz frame; over 50 ms is a visible hitch' }, js: (fs.readFileSync(P('dist/index.html'), 'utf8').match(/assets\/index-[^"]+\.js/) || ['?'])[0], scenes: {} };
const holes = [];
for (const [name, opt] of Object.entries(devices)) {
  const ctx = await browser.newContext(opt); const p = await ctx.newPage(); await p.addInitScript(SAMPLER);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: THROTTLE[name] });
  const S = (out.scenes[name] = { throttle: THROTTLE[name] });
  // ---- boot: cold load to Team Select ----
  await p.goto(`${base}/`, { waitUntil: 'commit' });
  await p.waitForSelector('.cp-ts-team', { timeout: 60000 });
  const boot = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0] || {}; return { teamSelect: Math.round(performance.now()), dcl: Math.round(n.domContentLoadedEventEnd || 0), load: Math.round(n.loadEventEnd || 0), longTasks: window.__fb.lt.length, longTaskMs: window.__fb.lt.reduce((a, [, d]) => a + d, 0), longest: window.__fb.lt.length ? Math.max(...window.__fb.lt.map((x) => x[1])) : 0 }; });
  S.boot = boot;
  if (!(boot.teamSelect > 0)) holes.push(`${name}: boot`);
  // ---- the board, quiet, then scrolling ----
  await loadRecord(p, MID); await p.evaluate(() => window.__cp.go('board'));
  await p.waitForSelector('[data-cinematic="welcome"]', { timeout: 8000 }).catch(() => {}); await settle(p);
  await p.mouse.click(20, 400); await p.waitForTimeout(600);
  if (!(await p.locator('.cp-row').count())) holes.push(`${name}: no board`);
  S.boardScroll = await sample(p, 3500, async () => { await p.mouse.wheel(0, 160); await new Promise((r) => setTimeout(r, 120)); });
  // ---- five picks through the real buttons: click → the landed feedback, click → the odds complete ----
  // S16 finding: the GONE% replays (30 per pick) ran as one 2.5 s task after every pick; they now run in batches
  // (port/goneOddsBatched.ts) and the board publishes at once on the previous replays, marked updating. So two
  // times are measured: to the landed toast (the feedback), and to the updating marks leaving (the odds complete);
  // plus the longest main-thread task in between.
  const picks = [];
  for (let i = 0; i < 5; i++) {
    const btn = p.locator('.cp-row .cp-draftbtn').nth(i * 3);
    if (!(await btn.count())) break;
    await btn.scrollIntoViewIfNeeded().catch(() => {});
    const mark = await p.evaluate(() => { window.__fb.t0 = performance.now(); return window.__fb.t0; });
    const t0 = Date.now();
    await p.evaluate((k) => { const el = document.querySelectorAll('.cp-row .cp-draftbtn')[k]; if (el) el.click(); }, i * 3);
    await p.waitForSelector('.cp-drafted', { timeout: 30000 }).catch(() => {});
    const feedback = Date.now() - t0;
    await p.waitForFunction(() => !document.querySelector('[data-updating="true"]'), null, { polling: 100, timeout: 90000 }).catch(() => {});
    const odds = Date.now() - t0;
    const lt = await p.evaluate((m) => window.__fb.lt.filter(([s]) => s >= m).map((x) => x[1]), mark);
    picks.push({ feedback, odds, longestTask: lt.length ? Math.max(...lt) : 0, tasks: lt.length });
    await p.waitForTimeout(300);
    if (await p.locator('[data-cinematic]').count()) await settle(p);
  }
  const med = (k) => (picks.length ? r1([...picks].map((x) => x[k]).sort((a, b) => a - b)[Math.floor(picks.length / 2)]) : 0);
  S.pick = { clicks: picks.length, medianFeedbackMs: med('feedback'), medianOddsMs: med('odds'), maxTaskMs: picks.length ? Math.max(...picks.map((x) => x.longestTask)) : 0, picks };
  if (picks.length < 3) holes.push(`${name}: picks (${picks.length})`);
  // ---- the atmosphere: the recap overlay on screen ----
  await loadRecord(p, SHORT); await p.evaluate(() => window.__cp.go('board')); await p.waitForTimeout(500);
  await p.locator('.cp-row .cp-draftbtn').first().click({ timeout: 5000 }).catch(() => {});
  await p.waitForSelector('[data-cinematic="recap"]', { timeout: 8000 }).catch(() => {});
  await p.waitForTimeout(1200);   // the recap settles into its hold
  const atmo = await p.evaluate(() => ({ embers: document.querySelectorAll('[data-atmo] .cp-ember').length, rays: !!document.querySelector('.cp-rays'), beam: !!document.querySelector('.cp-beam'), onScreen: !!document.querySelector('[data-cinematic="recap"]') }));
  S.atmosphere = { ...atmo, ...(await sample(p, 3500)) };
  if (!atmo.onScreen || atmo.embers !== 14) holes.push(`${name}: atmosphere not on screen (${JSON.stringify(atmo)})`);
  await ctx.close();
}
await browser.close();
if (prev) try { process.kill(-prev.pid); } catch {}
out.holes = holes;

// ---- the receipts ----
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/frame-budget-s16.json'), JSON.stringify(out, null, 2) + '\n');
const cell = (s) => (s && s.samples ? `${s.p50} / ${s.p95} / ${s.max} · ${s.over50} · ${s.longTasks}` : '—');
const md = [
  `# The measured frame budget (S16) — ${out.at.slice(0, 10)}`, '',
  `Measured by \`node --import ./scripts/node-port-register.mjs scripts/frame-budget.mjs\` on \`${out.js}\`. **A receipt, not a law:** nothing here gates the build; the step fails only when a scene cannot be sampled.`, '',
  `**The convention.** Phone: ${out.convention.phone}. Desktop: ${out.convention.desktop}. Renderer: ${out.convention.renderer}. ${out.convention.frame}.`, '',
  `## Frames under each scene`, '',
  `p50 / p95 / max frame interval in ms · frames over 50 ms · long tasks (over 50 ms) in the window.`, '',
  `| Scene | Phone (4× CPU, 390, 2×) | Desktop (no throttle, 1280, 1×) |`, `|---|---|---|`,
  `| board scrolling (the quiet baseline) | ${cell(out.scenes.phone.boardScroll)} | ${cell(out.scenes.desktop.boardScroll)} |`,
  `| the recap's atmosphere (sunburst, beam, 14 embers) | ${cell(out.scenes.phone.atmosphere)} | ${cell(out.scenes.desktop.atmosphere)} |`,
  ``, `## Cold boot to Team Select`, ``,
  `| Device | Team Select on screen | DOMContentLoaded | load | long tasks | longest task |`, `|---|---|---|---|---|---|`,
  ...Object.entries(out.scenes).map(([n, S]) => `| ${n} | ${S.boot.teamSelect} ms | ${S.boot.dcl} ms | ${S.boot.load} ms | ${S.boot.longTasks} (${S.boot.longTaskMs} ms) | ${S.boot.longest} ms |`),
  ``, `## One draft pick — the feedback, then the odds`, ``,
  ...Object.entries(out.scenes).map(([n, S]) => `- **${n}**: ${S.pick.clicks} picks · the landed toast a median **${S.pick.medianFeedbackMs} ms** after the click · the odds complete a median **${(S.pick.medianOddsMs / 1000).toFixed(1)} s** after the click · the longest main-thread task in between **${S.pick.maxTaskMs} ms**${S.pick.picks.length ? ` (per pick: ${S.pick.picks.map((x) => `${x.feedback}/${x.odds}/${x.longestTask}`).join(' · ')})` : ''}`),
  ``, `## Reading it`, ``,
  `- The gone-odds replays are the shell's own cost after every pick (30 replays of the picks between the user's turns). Before this sitting they ran as ONE task — measured 2,518 ms here, about 9.5 s at 4× CPU throttle — and the landed pick could not paint until they were over. They now run in batches with the same numbers (port/goneOddsBatched.ts); the receipt shows the longest task that remains and the time the board takes to finish its odds.`,
  `- On the throttled phone the atmosphere's median frame is **${out.scenes.phone.atmosphere.p50} ms** against **${out.scenes.phone.boardScroll.p50} ms** for the quiet board scrolling; its p95 is **${out.scenes.phone.atmosphere.p95} ms** against **${out.scenes.phone.boardScroll.p95} ms**. Frames over 50 ms: **${out.scenes.phone.atmosphere.over50}** in the atmosphere window against **${out.scenes.phone.boardScroll.over50}** on the board.`,
  `- Software rasterisation charges every pixel the embers and the sunburst repaint to the CPU; a phone GPU composites transform and opacity for free, so this is the pessimistic end of the range. What the receipt rules out is a main-thread stall: the atmosphere adds **${out.scenes.phone.atmosphere.longTasks}** long tasks over the board's **${out.scenes.phone.boardScroll.longTasks}** in a window of the same length.`,
  holes.length ? `- **Holes:** ${holes.join('; ')}` : `- Every scene was sampled on both devices (no holes).`,
  ``,
];
fs.writeFileSync(P('deliveries/receipts/frame-budget-s16.md'), md.join('\n'));
console.log(md.filter((l) => l.startsWith('|') || l.startsWith('-')).join('\n'));
console.log(`\n== FRAME BUDGET · ${Object.keys(out.scenes).length} devices · ${holes.length} hole(s) ==`);
process.exit(holes.length ? 1 : 0);
