// port/ink.ts — the readable team ink (ported from slice 4). The colours are the Owner's 22 Oct
// 32-team table from the SNAPSHOT (via the seam — not invented here); this file only picks WHICH of the
// three hexes reads on the panel, and lightens the too-dark ones until they read. Pure presentation:
// relative luminance + a WCAG 2.1 contrast check; no engine edits.
// S16 (the Owner's palette ruling 2026-12-30: "no failures in cloudflare launch ideally. Improve."):
// the pale form is now SOLVED to AA (4.5:1) on the mode's panel — the old form mixed the best colour
// 55% toward the neutral and stopped, which left three teams below AA (Ravens dark, Chargers and
// Dolphins light — the three KNOWN-HOLE rows the contrast battery carried). The mix fraction walks
// until the pair reads; the result is a plain hex (no color-mix left to resolve at render time).
import { TEAM_COLORS } from './seam.ts';
import { PANEL_HEX_DARK, PANEL_HEX_LIGHT, TEAM_FALLBACK } from './tokens.ts';

const lum = (hex: string): number => {
  const n = hex.replace('#', '');
  const c = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string): number => {
  const l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};
export const AA_TEXT = 4.5;   // WCAG 2.1 AA, normal text
const NEUTRAL_DARK = '#f2e7d5';    // the never-recoloured cream (dark panels)
const NEUTRAL_LIGHT = '#53382b';   // the never-recoloured neutral (light panels)
const mixHex = (a: string, b: string, t: number): string => {
  const ch = (h: string, i: number) => parseInt(h.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => Math.round(ch(a, i) * (1 - t) + ch(b, i) * t).toString(16).padStart(2, '0')).join('');
};

export interface TeamInk { ink: string; pale: string }   // pale = the readable form for very dark / very light primaries

export function inkOf(teamName: string, dark = true): TeamInk {
  const cols = TEAM_COLORS[teamName] ?? [...TEAM_FALLBACK];
  const panel = dark ? PANEL_HEX_DARK : PANEL_HEX_LIGHT;
  const neutral = dark ? NEUTRAL_DARK : NEUTRAL_LIGHT;
  const ordered = [...cols].sort((a, b) => contrast(b, panel) - contrast(a, panel));
  const best = ordered[0];
  if (contrast(best, panel) >= AA_TEXT) return { ink: best, pale: best };
  // below AA even in its best slot colour: keep the hex for the border, walk the text toward the
  // neutral in 5% steps until it reads (the team's own hue stays dominant for as long as it can)
  for (let t = 0.05; t <= 1.0001; t += 0.05) {
    const pale = mixHex(best, neutral, t);
    if (contrast(pale, panel) >= AA_TEXT) return { ink: best, pale };
  }
  return { ink: best, pale: neutral };
}

export const inkMapFor = (names: readonly string[], dark = true): Record<string, TeamInk> =>
  Object.fromEntries(names.map((n) => [n, inkOf(n, dark)]));
