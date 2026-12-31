/* probe-legends.mjs — S16: the LEGENDS surface in a real browser (the Owner's per-team tiers).
 *   L1 empty state   — no ledger: "No legends yet — finish a season." + how tiers are earned; 0 tiles
 *   L2 seeded ledger — six finished seasons across three teams: 32 tiles, the right data-tier on each tiered
 *                      team, the list ordered gold > silver > bronze with captions and screen-reader labels,
 *                      no mid-word split at 390, no horizontal scroll, zero page errors; light + dark frames
 *   L3 team select   — the tiered teams' pills carry data-legend (the badge is a pseudo-element: the button's
 *                      text is STILL exactly the team name — every text law that reads it holds)
 *   L4 the live path — a draft is loaded, a season is played to its end through the UI: the ledger gains one
 *                      row for the user's team and the earned toast appeared
 *   L5 the dock      — LEGENDS navigates to #/legends and the pill is current
 *   L6 the career list — twelve recorded seasons: a first page of ten, the newest first, each row its own
 *                      record · playoff run · tier · caption; "Show all 12 seasons" → twelve, "Show fewer";
 *                      a row from before the playoff-games field reads as wins only; no split, no horizontal
 *                      scroll at 390 (light + dark) and 1280
 * Needs the step-6 preview (CP_PORT) or starts its own; the dataset arrives through the preview plugin.
 * Run: node --import ./scripts/node-port-register.mjs scripts/probe-legends.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const PORT = process.env.CP_PORT || 4319;
const out = []; let fails = 0;
const say = (ok, line) => { const l = `${ok ? 'PASS' : 'FAIL'} · ${line}`; out.push(l); console.log(l); if (!ok) fails++; };
const { chromium } = await import('playwright');
const { buildPool, newDraft, DEFAULT_CONFIG, runDraft, snakeOrder, freezePool, makeRng, TEAMS } = await import(P('src/lib/port/seam.ts'));
let prev = null;
if (!process.env.CP_PORT) { try { fs.rmSync(path.join(ROOT, 'dist'), { recursive: true, force: true }); } catch {}; prev = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--outDir', 'dist'], { cwd: ROOT, stdio: 'ignore', detached: true }); }
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch {} await new Promise((r) => setTimeout(r, 250)); }
const base = `http://localhost:${PORT}`;

const SEED = [
  { team: 'Kansas City Chiefs', year: 2027, w: 14, l: 3, t: 0, outcome: 'champion', playoffWins: 4, perfect: false, at: '2027-02-01T00:00:00.000Z' },
  { team: 'Kansas City Chiefs', year: 2028, w: 9, l: 8, t: 0, outcome: 'missed-playoffs', playoffWins: 0, perfect: false, at: '2028-02-01T00:00:00.000Z' },
  { team: 'Buffalo Bills', year: 2027, w: 11, l: 6, t: 0, outcome: 'super-bowl-loss', playoffWins: 3, perfect: false, at: '2027-02-01T00:00:00.000Z' },
  { team: 'Miami Dolphins', year: 2027, w: 10, l: 7, t: 0, outcome: 'wild-card', playoffWins: 0, perfect: false, at: '2027-02-01T00:00:00.000Z' },
  { team: 'Miami Dolphins', year: 2029, w: 12, l: 5, t: 0, outcome: 'divisional', playoffWins: 1, perfect: false, at: '2029-02-01T00:00:00.000Z' },
  { team: 'Philadelphia Eagles', year: 2030, w: 17, l: 0, t: 0, outcome: 'champion', playoffWins: 3, perfect: true, at: '2030-02-01T00:00:00.000Z' },
];
const browser = await chromium.launch();
async function ctxFor(w, h, colorScheme) { const c = await browser.newContext({ viewport: { width: w, height: h }, colorScheme }); const p = await c.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(String(e).slice(0, 160))); return { c, p, errs }; }

// ---- L1 empty ----
{
  const { c, p, errs } = await ctxFor(390, 844, 'light');
  await p.goto(`${base}/#/legends`, { waitUntil: 'load' });
  await p.waitForSelector('.cp-legends', { timeout: 10000 });
  const r = await p.evaluate(() => ({ empty: document.querySelector('.cp-leg-empty')?.textContent || '', seasons: document.querySelector('.cp-legends')?.getAttribute('data-seasons'), tiles: document.querySelectorAll('.cp-leg-tile').length, mapping: document.querySelector('.cp-legends')?.getAttribute('data-mapping') }));
  say(/No legends yet — finish a season/.test(r.empty) && /Bronze for the playoffs, silver for a playoff win, gold for the Super Bowl, legendary for 20-0/.test(r.empty) && r.seasons === '0' && r.tiles === 0 && /zai-A/.test(r.mapping || '') && errs.length === 0,
    `L1 empty state: "${r.empty.slice(0, 34)}" · seasons=${r.seasons} · tiles=${r.tiles} · mapping ${r.mapping} · page errors ${errs.length}`);
  await p.screenshot({ path: P('shots/s16-legends-empty-390-light.png'), fullPage: true });
  await c.close();
}
// ---- L2 seeded, 390 + 1280, light + dark ----
for (const [w, h, scheme] of [[390, 844, 'light'], [390, 844, 'dark'], [1280, 950, 'light'], [1280, 950, 'dark']]) {
  const { c, p, errs } = await ctxFor(w, h, scheme);
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.evaluate((seed) => localStorage.setItem('sim:nfl:legends', JSON.stringify({ v: 1, rows: seed })), SEED);
  await p.goto(`${base}/?seeded=1#/legends`, { waitUntil: 'load' });   // a fresh document: the ledger is read at mount
  await p.waitForSelector('.cp-leg-grid', { timeout: 10000 });
  const r = await p.evaluate(() => ({
    tiles: document.querySelectorAll('.cp-leg-tile').length,
    tiers: Object.fromEntries([...document.querySelectorAll('.cp-leg-tile')].filter((t) => t.getAttribute('data-tier') !== 'none').map((t) => [t.getAttribute('data-team'), t.getAttribute('data-tier')])),
    list: [...document.querySelectorAll('.cp-leg-row')].map((li) => `${li.getAttribute('data-tier')}:${li.querySelector('.cp-lg-cap')?.textContent?.trim()}`),
    sr: [...document.querySelectorAll('.cp-leg-row .cp-sr-only')].map((s) => s.textContent),
    splits: [...document.querySelectorAll('.cp-leg-tile, .cp-leg-row, .cp-leg-keyrow')].filter((el) => el.scrollWidth > el.clientWidth + 1).length,
    scrollW: document.documentElement.scrollWidth, w: innerWidth,
    medals: document.querySelectorAll('.cp-leg-key .cp-leg-medal, .cp-leg-list .cp-leg-medal').length,   // the key's four + the tiered teams' (the career list's medals are lawed in L6)
  }));
  const wantTiers = { 'Kansas City Chiefs': 'gold', 'Buffalo Bills': 'silver', 'Miami Dolphins': 'silver', 'Philadelphia Eagles': 'legendary' };
  const order = r.list.map((x) => x.split(':')[0]).join(',');
  say(r.tiles === 32 && Object.keys(wantTiers).every((k) => r.tiers[k] === wantTiers[k]) && Object.keys(r.tiers).length === 4 && order === 'legendary,gold,silver,silver' && r.sr.every((s) => /^(Bronze|Silver|Gold|Legendary) — .+ with the .+$/.test(s || '')) && r.splits === 0 && r.scrollW <= r.w && errs.length === 0 && r.medals === 8,
    `L2 ${w} ${scheme}: tiles ${r.tiles} · tiered ${Object.keys(r.tiers).length} (KC gold · BUF silver · MIA silver · PHI legendary) · list ${r.list.join(' | ')} · SR labels ${r.sr.length} · mid-word splits ${r.splits} · scrollW ${r.scrollW} ≤ ${r.w} · errors ${errs.length}`);
  await p.screenshot({ path: P(`shots/s16-legends-${w}-${scheme}.png`), fullPage: true });
  // ---- L3 team select badges (once, light 390) ----
  if (w === 390 && scheme === 'light') {
    await p.goto(`${base}/#/team`, { waitUntil: 'load' });
    await p.waitForSelector('.cp-ts-team', { timeout: 10000 });
    const b = await p.evaluate(() => ({ badged: [...document.querySelectorAll('.cp-ts-team[data-legend]')].map((x) => `${x.textContent.trim()}=${x.getAttribute('data-legend')}`), kcText: document.querySelector('.cp-ts-team:nth-of-type(1)')?.textContent.trim(), count: document.querySelectorAll('.cp-ts-team').length,
      kc: [...document.querySelectorAll('.cp-ts-team')].find((x) => x.textContent.trim() === 'Kansas City Chiefs')?.textContent.trim() }));
    say(b.count === 32 && b.badged.length === 4 && b.badged.includes('Kansas City Chiefs=gold') && b.badged.includes('Philadelphia Eagles=legendary') && b.kc === 'Kansas City Chiefs',
      `L3 team select: 32 pills · ${b.badged.length} carry a legend badge (${b.badged.join(', ')}) · the pill text is still exactly the team name`);
    await p.screenshot({ path: P('shots/s16-teamselect-badges-390-light.png'), fullPage: true });
  }
  await c.close();
}
// ---- L4 the live path: a season played to its end → the ledger + the toast ----
{
  const { c, p, errs } = await ctxFor(1180, 950, 'light');
  const pool = buildPool(fs.readFileSync(P('data/nfl/madden27-ratings.csv'), 'utf8'), fs.readFileSync(P('data/nfl/free-agents-old-ratings.csv'), 'utf8'), fs.readFileSync(P('data/nfl/player-ids.csv'), 'utf8'));
  const st = newDraft(pool, makeRng(2026).fork('draft'), DEFAULT_CONFIG, snakeOrder());
  runDraft(st, makeRng(2026).fork('run'), { team: 0, policy: 'greedy' });
  // the __cp LOAD bypasses the shell's loadDraft() (which sets the user's team), so the season begins as
  // TEAMS[0] — the record is built for team 0 so the roster and the name agree
  const RECORD = { seed: 2026, userTeam: 0, pool: freezePool(pool), picks: st.log.map((x) => ({ overall: x.overall, team: x.team, pid: x.player.id, slot: x.slot })) };
  await p.goto(`${base}/?dev=1`, { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.__cp, null, { timeout: 15000 });
  await p.evaluate(async (rec) => { await window.__cp.store.dispatchAsync({ type: 'LOAD', record: rec }); }, RECORD);
  await p.evaluate(() => window.__cp.refresh && window.__cp.refresh());
  await p.evaluate(() => window.__cp.go('complete'));
  await p.waitForSelector('.cp-done .cp-cta', { timeout: 15000 });
  await p.locator('.cp-done .cp-cta').first().click({ timeout: 5000 }); await p.waitForTimeout(800);
  // the shell battery's proven S7 loop, verbatim in shape: 22 weeks through the real UI, the feed closed with its own tool
  let toastSeen = ''; let steps = 0;
  while (steps < 22) {
    const btn = p.locator('.cp-hub .cp-cta, .cp-week .cp-cta').first();
    if (!(await btn.count()) || !(await btn.isVisible().catch(() => false))) break;
    await btn.click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(250); steps++;
    const t = await p.locator('[data-tier-toast]').textContent({ timeout: 50 }).catch(() => '');
    if (t) toastSeen = t;
    if (await p.locator('.zrl-t').count()) { await p.locator('.cp-feedtool', { hasText: 'BOARD' }).first().click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(150); }
    if (!(await p.locator('.cp-hub').count())) { await p.locator('.cp-navbtn', { hasText: 'SEASON' }).first().click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(150); }
  }
  // the season's last step fires the record; the toast lives ~5 s — read the ledger, then poll once more for the toast
  await p.waitForTimeout(300);
  const t2 = await p.locator('[data-tier-toast]').textContent({ timeout: 50 }).catch(() => ''); if (t2) toastSeen = t2;
  const ledger = await p.evaluate(() => localStorage.getItem('sim:nfl:legends'));
  const rows = ledger ? JSON.parse(ledger).rows : [];
  say(rows.length === 1 && rows[0].team === TEAMS[0].name && typeof rows[0].outcome === 'string' && Number.isFinite(rows[0].playoffWins) && errs.length === 0,
    `L4 a season played to its end (${steps} steps): the ledger holds ${rows.length} row — ${rows[0]?.team} ${rows[0]?.w}-${rows[0]?.l}-${rows[0]?.t} ${rows[0]?.outcome} · playoff wins ${rows[0]?.playoffWins} · perfect ${rows[0]?.perfect} · errors ${errs.length}`);
  say(rows.length > 0 && rows[0].outcome !== 'missed-playoffs' ? /reached (BRONZE|SILVER|GOLD|LEGENDARY)/.test(toastSeen) : rows.length === 1,
    `L4b the earned toast: ${rows[0]?.outcome === 'missed-playoffs' ? 'no tier earned this season, so no toast (correct)' : `seen "${toastSeen}"`}`);
  await c.close();
}
// ---- L6 the career list: season by season, the newest first, a first page of ten, the show-all toggle ----
// twelve recorded seasons (four teams); the 2028 row predates the playoff-games field and reads as wins only
const CAREER = Array.from({ length: 12 }, (_, i) => { const w = 9 + (i % 7), t = i % 5 === 0 ? 1 : 0; return { team: ['Kansas City Chiefs', 'Buffalo Bills', 'Miami Dolphins', 'Philadelphia Eagles'][i % 4], year: 2027 + i, w, l: 17 - w - t, t, outcome: ['champion', 'super-bowl-loss', 'wild-card', 'missed-playoffs', 'divisional', 'conference'][i % 6], playoffWins: [4, 3, 0, 0, 1, 2][i % 6], ...(i === 1 ? {} : { playoffGames: [4, 4, 1, 0, 2, 3][i % 6] }), perfect: false, at: `${2027 + i}-02-01T00:00:00.000Z` }; });
for (const [w, h, scheme] of [[390, 844, 'light'], [390, 844, 'dark'], [1280, 950, 'light']]) {
  const { c, p, errs } = await ctxFor(w, h, scheme);
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.evaluate((seed) => localStorage.setItem('sim:nfl:legends', JSON.stringify({ v: 1, rows: seed })), CAREER);
  await p.goto(`${base}/?seeded=1#/legends`, { waitUntil: 'load' });
  await p.waitForSelector('.cp-career', { timeout: 10000 });
  const read = () => p.evaluate(() => ({
    rows: [...document.querySelectorAll('.cp-career-row')].map((li) => ({ year: li.getAttribute('data-year'), team: li.getAttribute('data-team'), rec: li.getAttribute('data-record'), tier: li.getAttribute('data-tier'), text: [...(li.querySelector('.cp-career-line')?.children ?? [])].map((s) => s.textContent.trim()).join(' ') })),
    total: document.querySelector('.cp-legends')?.getAttribute('data-career'),
    btn: document.querySelector('.cp-career-more')?.textContent?.trim() || '', expanded: document.querySelector('.cp-career-more')?.getAttribute('aria-expanded'),
    splits: [...document.querySelectorAll('.cp-career-row, .cp-career-line, .cp-career-team')].filter((el) => el.scrollWidth > el.clientWidth + 1).length,
    scrollW: document.documentElement.scrollWidth, w: innerWidth,
  }));
  const a = await read();
  const desc = a.rows.every((r, i, arr) => i === 0 || Number(arr[i - 1].year) > Number(r.year));
  say(a.rows.length === 10 && a.total === '12' && a.rows[0].year === '2038' && a.rows[0].team === 'Philadelphia Eagles' && a.rows[0].rec === '13-4' && a.rows[0].tier === 'silver' && /playoffs 2-1/.test(a.rows[0].text) && desc && a.btn === 'Show all 12 seasons' && a.expanded === 'false' && a.splits === 0 && a.scrollW <= a.w && errs.length === 0,
    `L6 ${w} ${scheme}: the career list shows ${a.rows.length} of ${a.total} seasons, the newest first (${a.rows[0].year} ${a.rows[0].team} ${a.rows[0].rec} · ${a.rows[0].text}) · button "${a.btn}" · mid-word splits ${a.splits} · scrollW ${a.scrollW} ≤ ${a.w} · errors ${errs.length}`);
  await p.locator('.cp-career-more').click(); await p.waitForTimeout(150);
  const b = await read();
  const legacy = b.rows.find((r) => /playoff wins/.test(r.text));
  say(b.rows.length === 12 && b.btn === 'Show fewer' && b.expanded === 'true' && !!legacy && b.rows[11].year === '2027' && b.splits === 0 && b.scrollW <= b.w,
    `L6b ${w} ${scheme}: "Show all" → ${b.rows.length} rows (the oldest ${b.rows[11]?.year}), the button reads "${b.btn}" · a row recorded before the playoff games were stored reads "${legacy?.text}"`);
  await c.close();
}
// ---- L5 the dock ----
{
  const { c, p, errs } = await ctxFor(390, 844, 'light');
  await p.goto(`${base}/`, { waitUntil: 'load' });
  await p.waitForSelector('.cp-navbtn', { timeout: 10000 });
  await p.locator('.cp-navbtn', { hasText: 'LEGENDS' }).first().click();
  await p.waitForSelector('.cp-legends', { timeout: 5000 });
  const cur = await p.locator('.cp-navbtn[aria-current="true"]').first().textContent();
  say((cur || '').trim() === 'LEGENDS' && /#\/legends/.test(p.url()) && errs.length === 0, `L5 the LEGENDS dock pill → ${p.url().replace(base, '')} · current pill "${(cur || '').trim()}"`);
  await c.close();
}
await browser.close();
if (prev) try { process.kill(-prev.pid); } catch {}
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/legends-probe.log'), `# probe-legends.mjs — ${new Date().toISOString()}\n` + out.join('\n') + `\n== LEGENDS PROBE · ${out.length - fails} pass · ${fails} fail ==\n`);
console.log(`\n== LEGENDS PROBE · ${out.length - fails} pass · ${fails} fail ==`);
process.exit(fails ? 1 : 0);
