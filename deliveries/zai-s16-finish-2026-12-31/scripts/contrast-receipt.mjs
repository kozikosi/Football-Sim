/* contrast-receipt.mjs — S16: the rerunnable CONTRAST RECEIPT the council asked for (Muse §9, GPT §6,
   Particle §E): every pair the shell renders as words or as a meaningful border, measured with WCAG 2.1
   relative luminance, in both modes, for the default palette AND all 32 team takeovers. Output:
     deliveries/receipts/contrast-receipt-s16.json  (machine-readable: pairs, ratios, thresholds, verdicts)
     deliveries/receipts/contrast-receipt-s16.md    (the human table: 32 teams × 2 modes)
   Thresholds: text 4.5:1 (AA normal) · large text 3:1 · meaningful non-text (borders, outlines) 3:1.
   Exit 0 = zero holes; exit 1 = a hole (named). Nothing here changes a colour — it measures the sheet.
   Run: node --import ./scripts/node-port-register.mjs scripts/contrast-receipt.mjs
*/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);

const { TEAM_COLORS, TEAMS } = await import(P('src/lib/port/seam.ts'));
const { LIGHT, DARK, teamAccents } = await import(P('src/lib/port/tokens.ts'));
const { inkOf } = await import(P('src/lib/port/ink.ts'));

const lum = (hex) => { const n = hex.replace('#', ''); const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
const mix = (a, b, t) => { const ch = (h, i) => parseInt(h.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(ch(a, i) * (1 - t) + ch(b, i) * t).toString(16).padStart(2, '0')).join(''); };
const T = { text: 4.5, large: 3, nontext: 3 };
const pairs = [];
const add = (group, name, fg, bg, th) => pairs.push({ group, name, fg, bg, threshold: th, ratio: +ratio(fg, bg).toFixed(2), pass: ratio(fg, bg) >= th });

// ---- A · the token sheet as words (default palette) ----
for (const [mode, tok] of [['light', LIGHT], ['dark', DARK]]) {
  add('tokens', `${mode} --gold-ink on --bg`, tok.goldInk, tok.bg, T.text);
  add('tokens', `${mode} --gold-ink on --panel`, tok.goldInk, tok.panel, T.text);
  add('tokens', `${mode} --gold-ink on --panel2`, tok.goldInk, tok.panel2, T.text);
  add('tokens', `${mode} --gold-ink on --glass over --bg`, tok.goldInk, mix(tok.bg, tok.panel, 0.58), T.text);
  add('tokens', `${mode} --text on --bg`, tok.text, tok.bg, T.text);
  add('tokens', `${mode} --text on --panel`, tok.text, tok.panel, T.text);
  add('tokens', `${mode} --text on --panel2`, tok.text, tok.panel2, T.text);
  add('tokens', `${mode} --sub on --bg`, tok.sub, tok.bg, T.text);
  add('tokens', `${mode} --sub on --panel`, tok.sub, tok.panel, T.text);
  add('tokens', `${mode} --zcream on --bg`, tok.zcream, tok.bg, T.text);
  add('tokens', `${mode} --zcream on --panel`, tok.zcream, tok.panel, T.text);
  add('tokens', `${mode} --on-gold on --goldm (the active pill / hero ramp's darkest stop)`, tok.onGold, tok.goldm, T.text);
  add('tokens', `${mode} --on-gold on --gold2`, tok.onGold, tok.gold2, T.text);
  add('tokens', `${mode} --on-gold on the HOUSE metal --house-goldm (the elite OVR bubble, never remapped)`, tok.onGold, tok.houseGoldm, T.text);
  add('tokens', `${mode} focus outline --gold-ink on --panel (non-text)`, tok.goldInk, tok.panel, T.nontext);
  add('tokens', `${mode} megame border --gold-ink on --panel (non-text)`, tok.goldInk, tok.panel, T.nontext);
  add('tokens', `${mode} --good ${tok.good} as text on --panel`, tok.good, tok.panel, T.text);
  add('tokens', `${mode} --good as text on --bg`, tok.good, tok.bg, T.text);
  add('tokens', `${mode} --bad ${tok.bad} as text on --panel`, tok.bad, tok.panel, T.text);
  add('tokens', `${mode} --bad as text on --bg`, tok.bad, tok.bg, T.text);
}
// ---- B · the 32 team takeovers × 2 modes: the accent AS WORDS (--gold-ink = the solved primary) on bg/panel,
//         the active pill (the tinted chip under [data-zpbteam]: 24% of the second accent over the panel,
//         labelled in the primary), and the team ink (ink.ts's pale form) on the panel ----
const teamRows = [];
const teamNames = Object.keys(TEAM_COLORS);
for (const team of teamNames) {
  const acc = teamAccents(team);
  for (const [mode, stops, tok] of [['light', acc.light, LIGHT], ['dark', acc.dark, DARK]]) {
    const [t1, t2] = stops;
    // the active pill under a takeover: the panel, a 2px border in the second accent, the label in --text
    const chip = tok.panel; const pillInk = tok.text;
    const r1 = ratio(t1, tok.bg), r1p = ratio(t1, tok.panel), rp = Math.min(ratio(pillInk, chip), ratio(t2, chip));
    const { pale } = inkOf(team, mode === 'dark'); const ri = ratio(pale, tok.panel);
    const washed = mix(tok.bg, t1, 0.05);   // the D5 team wash: the first sky glow at 5% of the accent over --bg
    add('takeover', `${mode} ${team}: --text on the team-washed bg (${washed})`, tok.text, washed, T.text);
    add('takeover', `${mode} ${team}: --sub on the team-washed bg`, tok.sub, washed, T.text);
    add('takeover', `${mode} ${team}: --gold-ink (t1) on the team-washed bg`, t1, washed, T.text);
    add('takeover', `${mode} ${team}: accent t1 as text on --bg`, t1, tok.bg, T.text);
    add('takeover', `${mode} ${team}: accent t1 as text on --panel`, t1, tok.panel, T.text);
    add('takeover', `${mode} ${team}: accent t1 as text on --panel2`, t1, tok.panel2, T.text);
    add('takeover', `${mode} ${team}: active pill label (--text on the panel chip)`, pillInk, chip, T.text);
    add('takeover', `${mode} ${team}: active pill border (t2 on the panel chip, non-text)`, t2, chip, T.nontext);
    add('takeover', `${mode} ${team}: team ink pale on --panel`, pale, tok.panel, T.text);
    teamRows.push({ team, mode, t1, t2, chip, r_bg: +r1.toFixed(2), r_panel: +r1p.toFixed(2), r_pill: +rp.toFixed(2), r_ink: +ri.toFixed(2) });
  }
}

const holes = pairs.filter((p) => !p.pass);
const out = { generatedAt: new Date().toISOString(), thresholds: T, pairs: pairs.length, holes: holes.length, teamPairs: teamRows.length, results: pairs, teams: teamRows };
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/contrast-receipt-s16.json'), JSON.stringify(out, null, 2));
const md = [];
md.push(`# Contrast receipt — S16 (${out.generatedAt.slice(0, 10)})`);
md.push('');
md.push(`WCAG 2.1 ratios, measured by \`node --import ./scripts/node-port-register.mjs scripts/contrast-receipt.mjs\`. Thresholds: text **4.5:1**, large text 3:1, meaningful borders/outlines **3:1**. ${pairs.length} pairs measured · **${holes.length} hole(s)**. A pair is "the colour the shell actually renders" — the token sheet's values through the same solver the page runs (\`port/tokens.ts\`).`);
md.push('');
md.push('## The fixes this sitting (the Owner\'s ruling 2026-12-30: "no failures in cloudflare launch ideally. Improve.")');
md.push('');
md.push('| Pair | Before (S15) | After (S16) | How |');
md.push('|---|---|---|---|');
md.push(`| light gold words on pale rose | #e6c67d · **1.51:1** | #8a5f18 (--gold-ink) · **${ratio(LIGHT.goldInk, LIGHT.bg).toFixed(2)}:1** | a text-gold token; gold2 stays the metal in every ramp |`);
md.push(`| light gold words on white panel | #e6c67d · **1.65:1** | #8a5f18 · **${ratio(LIGHT.goldInk, LIGHT.panel).toFixed(2)}:1** | same |`);
md.push(`| dark body ink on plum | #8e5566 · **3.17:1** | #d4a8b8 (--text) · **${ratio(DARK.text, DARK.bg).toFixed(2)}:1** | the dark sheet now sets --text (w89 never did) |`);
md.push(`| Ravens dark ink | below AA | **${teamRows.find((r) => r.team === 'Baltimore Ravens' && r.mode === 'dark').r_ink.toFixed(2)}:1** | ink.ts walks the pale form to 4.5:1 instead of stopping at a fixed 55% mix |`);
md.push(`| Chargers light ink | below AA | **${teamRows.find((r) => r.team === 'Los Angeles Chargers' && r.mode === 'light').r_ink.toFixed(2)}:1** | same |`);
md.push(`| Dolphins light ink | below AA | **${teamRows.find((r) => r.team === 'Miami Dolphins' && r.mode === 'light').r_ink.toFixed(2)}:1** | same |`);
md.push(`| pill label on the ramp's darkest stop | #3a2a14 on #9a6b1f · **2.96:1** | #241708 on #ad7f2e · **${ratio(LIGHT.onGold, LIGHT.goldm).toFixed(2)}:1** | on-gold darkened; no label sits on gold3 any more |`);
md.push('');
md.push('## The 32 team takeovers — the solved accent as words');
md.push('');
md.push('| Team | Mode | t1 (text) | on bg | on panel | active pill | team ink |');
md.push('|---|---|---|---|---|---|---|');
for (const r of teamRows) md.push(`| ${r.team} | ${r.mode} | ${r.t1} | ${r.r_bg} | ${r.r_panel} | ${r.r_pill} | ${r.r_ink} |`);
md.push('');
md.push('## Token pairs (default palette)');
md.push('');
md.push('| Group | Pair | Ratio | Need | |');
md.push('|---|---|---|---|---|');
for (const p of pairs.filter((x) => x.group === 'tokens')) md.push(`| ${p.group} | ${p.name} | ${p.ratio} | ${p.threshold} | ${p.pass ? 'PASS' : '**HOLE**'} |`);
if (holes.length) { md.push(''); md.push('## Holes'); for (const h of holes) md.push(`- **${h.ratio}:1** (need ${h.threshold}) — ${h.name} (${h.fg} on ${h.bg})`); }
fs.writeFileSync(P('deliveries/receipts/contrast-receipt-s16.md'), md.join('\n') + '\n');

console.log(`== CONTRAST RECEIPT · ${pairs.length} pairs (${teamRows.length * 4} team-takeover) · ${holes.length} hole(s) · text 4.5:1 / borders 3:1 ==`);
for (const p of pairs.filter((x) => x.group === 'tokens')) console.log(`   ${p.pass ? 'PASS' : 'HOLE'}  ${String(p.ratio).padStart(6)}:1 (need ${p.threshold})  ${p.name}`);
for (const h of holes) console.log(`   HOLE  ${h.ratio}:1 (need ${h.threshold})  ${h.name}  ${h.fg} on ${h.bg}`);
console.log(`   receipts: deliveries/receipts/contrast-receipt-s16.{json,md}`);
process.exit(holes.length ? 1 : 0);
