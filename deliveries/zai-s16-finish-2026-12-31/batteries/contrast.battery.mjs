/* contrast.battery.mjs — the contrast GUARDRAIL (node-side, zero deps): every team colour pair the
 * shell can render as body text is MEASURED against WCAG 2.1 AA (4.5:1), per mode, and every failing
 * pair is NAMED.
 *
 * S16 (the Owner's palette ruling 2026-12-30: "w89 is a guideline. no failures in cloudflare launch
 * ideally. Improve."): the three team holes and the three token holes the battery used to carry as
 * KNOWN are FIXED (--gold-ink for every gold word, a dark --text, an AA-solved team ink) — so the
 * laws now have teeth: ANY hole FAILS (exit 1). Planting a break (a pale form that stops at 3:1, a
 * gold2 word) must turn this battery red — that is the falsifier's job.
 *
 *   C1  the 32 team inks × 2 modes: the rendered TEXT colour (ink.ts's pale form) reads ≥ 4.5:1 on
 *       the mode's panel — failing teams NAMED.
 *   C2  the shell token pairs AS WORDS: the text gold (--gold-ink) on bg/panel/panel2 in both modes,
 *       the body inks, the sub inks, the focus/meaningful-border golds — ≥ 4.5:1 (text) / 3:1 (borders).
 *
 * Run: node --import ./scripts/node-port-register.mjs batteries/contrast.battery.mjs
 * Exit 0 = green; exit 1 = any hole or a law died.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const results = [];
const ok = (law, pass, detail = '') => { results.push({ law, verdict: pass ? 'PASS' : 'FAIL', detail }); console.log(`   ${pass ? 'PASS' : 'FAIL'}  ${law}${detail ? ' — ' + detail : ''}`); };

const { TEAM_COLORS } = await import(P('src/lib/port/seam.ts'));
const { inkOf } = await import(P('src/lib/port/ink.ts'));
const { PANEL_HEX_DARK, PANEL_HEX_LIGHT, TEAM_FALLBACK } = await import(P('src/lib/port/tokens.ts'));

// ---------- WCAG 2.1, same math as probe-contrast.mjs / ink.ts ----------
const lum = (hex) => {
  const n = hex.replace('#', '');
  const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
// resolve ink.ts's pale form: color-mix(in srgb, X 55%, BASE) — 55% of X over the base, per channel
const resolvePale = (pale) => {
  const m = /color-mix\(in srgb, (#[0-9a-fA-F]{6}) 55%, (#[0-9a-fA-F]{6})\)/.exec(pale);
  if (!m) return pale;   // a plain hex (the ink reads as-is)
  const mix = (x, y) => {
    const a = parseInt(x.slice(1), 16), b = parseInt(y.slice(1), 16);
    const ch = (s) => Math.round(0.55 * ((a >> s) & 255) + 0.45 * ((b >> s) & 255));
    return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('');
  };
  return mix(m[1], m[2]);
};

// ---------- C1: the 32 team inks × 2 modes ----------
const teams = Object.keys(TEAM_COLORS);
const AA = 4.5;
// the PRE-EXISTING team holes at the delivered c10 bytes (the same ink.ts algorithm over the same
// Owner table — teamColors.ts is byte-identical across the re-pin and ink.ts carries no delta this
// sitting): named on the record, the Owner's to fix. A NEW team hole below FAILS the battery.
const KNOWN_TEAM_HOLES = new Set([]);   // S16: none — the three c10 holes are fixed (ink.ts walks to AA)
const holes = [];
const newTeamHoles = [];
for (const mode of [true, false]) {
  const panel = mode ? PANEL_HEX_DARK : PANEL_HEX_LIGHT;
  const modeName = mode ? 'dark' : 'light';
  for (const t of teams) {
    const { pale } = inkOf(t, mode);
    const eff = resolvePale(pale);
    const r = ratio(eff, panel);
    if (r < AA) { const hole = `${modeName} ${t}: ${eff} on ${panel} = ${r.toFixed(2)}:1`; holes.push(hole); if (!KNOWN_TEAM_HOLES.has(`${modeName} ${t}`)) newTeamHoles.push(hole); }
  }
}
const fallbackDark = resolvePale(inkOf('(no such team)', true).pale);
const fallbackLight = resolvePale(inkOf('(no such team)', false).pale);
for (const [modeName, eff, panel] of [['dark fallback', fallbackDark, PANEL_HEX_DARK], ['light fallback', fallbackLight, PANEL_HEX_LIGHT]]) {
  const r = ratio(eff, panel);
  if (r < AA) { const hole = `${modeName} (the no-team fallback): ${eff} on ${panel} = ${r.toFixed(2)}:1`; holes.push(hole); newTeamHoles.push(hole); }
}
for (const h of holes) console.log(`   ${newTeamHoles.includes(h) ? 'NEW-HOLE' : 'KNOWN-HOLE'}  team ink  ${h}${newTeamHoles.includes(h) ? '' : ' · pre-existing at the c10 bytes, the Owner to fix'}`);
ok('C1 the 32 team inks × 2 modes read ≥ 4.5:1 as body text (every failing team NAMED; any hole FAILS — S16)', holes.length === 0,
  `${teams.length} teams × 2 modes measured · ${holes.length} AA hole(s) named, ${newTeamHoles.length} NEW · ${holes.join(' | ') || 'all clear'}`);
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/contrast-audit-latest.json'), JSON.stringify({ aa: 4.5, holes, results }, null, 2));

// ---------- C2: the shell token pairs (the Owner's audit; the two KNOWN holes stay named) ----------
// S16: the pairs AS WORDS. [name, fg, bg, threshold] — text 4.5:1, a meaningful border/outline 3:1.
const tokenPairs = [
  ['light --gold-ink #8a5f18 on bg #fdf2f6', '#8a5f18', '#fdf2f6', AA],
  ['light --gold-ink #8a5f18 on panel #ffffff', '#8a5f18', '#ffffff', AA],
  ['light --gold-ink #8a5f18 on panel2 #f9e9f0', '#8a5f18', '#f9e9f0', AA],
  ['light --text #8e5566 on bg #fdf2f6', '#8e5566', '#fdf2f6', AA],
  ['light --sub #885261 on bg #fdf2f6', '#885261', '#fdf2f6', AA],
  ['light --zcream #53382b on panel #ffffff', '#53382b', '#ffffff', AA],
  ['light --on-gold #241708 on --goldm #ad7f2e (the ramp a pill label sits on)', '#241708', '#ad7f2e', AA],
  ['dark --text #d4a8b8 on bg #1e1119', '#d4a8b8', '#1e1119', AA],
  ['dark --text #d4a8b8 on panel #291a24', '#d4a8b8', '#291a24', AA],
  ['dark --sub #c99cae on bg #1e1119', '#c99cae', '#1e1119', AA],
  ['dark --zcream #f2e7d5 on bg #1e1119', '#f2e7d5', '#1e1119', AA],
  ['dark --gold-ink #e8c87e on bg #1e1119', '#e8c87e', '#1e1119', AA],
  ['dark --gold-ink #e8c87e on panel #291a24', '#e8c87e', '#291a24', AA],
  ['dark --on-gold #1a0f04 on --goldm #c39a4a', '#1a0f04', '#c39a4a', AA],
  ['light focus outline --gold-ink on panel (non-text 3:1)', '#8a5f18', '#ffffff', 3],
  ['dark focus outline --gold-ink on panel (non-text 3:1)', '#e8c87e', '#291a24', 3],
];
const measured = tokenPairs.map(([name, a, b, th]) => ({ name, r: ratio(a, b), th }));
const newHoles = measured.filter((x) => x.r < x.th);
for (const x of measured) console.log(`   ${x.r >= x.th ? 'measured   ' : 'HOLE       '} ${x.r.toFixed(2)}:1 (need ${x.th}:1) ${x.r >= x.th ? 'PASS' : 'FAIL'} — ${x.name}`);
ok('C2 the shell token audit: every text token ≥ 4.5:1 and every meaningful border ≥ 3:1 in both modes; any hole FAILS (S16: the c10 holes are fixed)',
  newHoles.length === 0,
  newHoles.length === 0 ? `${measured.length} pairs measured · 0 holes` : `hole(s): ${newHoles.map((x) => `${x.name} ${x.r.toFixed(2)}:1`).join(' | ')}`);

const pass = results.filter((r) => r.verdict === 'PASS').length;
const fail = results.filter((r) => r.verdict === 'FAIL').length;
console.log(`\n== CONTRAST GUARDRAIL · ${pass} pass · ${fail} fail · AA 4.5:1 text / 3:1 borders · ${holes.length} team hole(s), ${newHoles.length} token hole(s) ==`);
if (fail > 0) { console.log('   FAILED LAWS: ' + results.filter((r) => r.verdict === 'FAIL').map((r) => r.law).join(' | ')); process.exit(1); }
