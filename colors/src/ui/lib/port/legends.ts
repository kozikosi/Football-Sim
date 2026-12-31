// port/legends.ts — S16: LEGEND TIERS (the Owner's ruling, 2026-12-30, verbatim):
//   "legend score: this seems confusing. no score for now. not intuitive numbers by your exmaples. instead
//    player could reach bronze, silver, golld, legendary (20-0), with each team based on how far they get
//    in the playoffs with each team for example"
// So: NO numeric score anywhere (the server's legendPoints is ignored by the shell); per TEAM, a tier —
// bronze · silver · gold · legendary — earned by how far the player got in the playoffs with that team; a
// team keeps its HIGHEST tier. The mapping is DATA (TIER_MAPPING) so the Owner can ratify or switch it
// without a code change; the default is Z.ai's proposal (REPORT-S16 §5):
//   bronze    reached the playoffs
//   silver    won a playoff game (a conference title lost in the Super Bowl is silver too — its caption says so)
//   gold      won the Super Bowl
//   legendary a 20-0 season (every game won, playoffs included, and the title)
// The one alternative on file (Solar's) — gold = REACHED the Super Bowl — is one switch: gold: 'super-bowl'.
// Pure TypeScript, no DOM, no engine import beyond the payload types the shell already builds. The season
// facts come from the shell's own SeasonPayload (userOutcome is the ENGINE's classifier; playoff wins are
// counted from the recorded results, the same way the Architect's server derives a run's outcome).
import type { SeasonPayload, UserOutcome } from './seam.ts';

export type Tier = 'bronze' | 'silver' | 'gold' | 'legendary';
export const TIER_ORDER: readonly Tier[] = ['bronze', 'silver', 'gold', 'legendary'];
export type Milestone = 'playoffs' | 'playoff-win' | 'champion' | 'super-bowl' | 'perfect';

/** The mapping the Owner ratifies. Default: Z.ai's proposal. Switch `gold: 'super-bowl'` for Solar's. */
export const TIER_MAPPING: Record<Tier, { when: Milestone; label: string; caption: string }> = {
  bronze: { when: 'playoffs', label: 'Bronze', caption: 'reached the playoffs' },
  silver: { when: 'playoff-win', label: 'Silver', caption: 'won a playoff game' },
  gold: { when: 'champion', label: 'Gold', caption: 'won the Super Bowl' },
  legendary: { when: 'perfect', label: 'Legendary', caption: 'a 20-0 season' },
};
export const MAPPING_ID = () => TIER_MAPPING.gold.when === 'champion' ? 'zai-A (gold = won the Super Bowl)' : 'solar-B (gold = reached the Super Bowl)';

/** One finished season, as the shell records it. The only facts a tier needs. */
export interface SeasonFact {
  team: string;                 // the franchise name (TEAMS[].name)
  year: number;
  w: number; l: number; t: number;
  outcome: UserOutcome;         // the engine's classifier
  playoffWins: number;          // playoff games the player's team WON (counted from the results)
  playoffGames: number;         // playoff games the player's team PLAYED (wins + losses; 0 on rows recorded before this field)
  perfect: boolean;             // every game won, playoffs included, and the title
  at: string;                   // ISO, when the season finished (display only)
}

export const isPlayoffRound = (r: unknown): boolean => r === 'Wild Card' || r === 'Divisional' || r === 'Conference' || r === 'Super Bowl';

/** Derive the season facts from the shell's own finished-season payload. Tolerant: a payload without
 *  playoff rounds or a table still yields a fact (zeros), never a throw. */
export function factOfSeason(p: SeasonPayload, at = new Date().toISOString()): SeasonFact {
  const me = p.userTeam;
  const mine = (p.userResults ?? []).filter((g) => g.home === me || g.away === me);
  // who won is read from the score, exactly as the Architect's server derives a run (derive.ts): mine > theirs
  const won = (g: { home: string; away: string; hs: number; as: number }) => (g.home === me ? g.hs : g.as) > (g.home === me ? g.as : g.hs);
  const playoff = mine.filter((g) => isPlayoffRound((g as { round?: unknown }).round));
  const playoffWins = playoff.filter(won).length;
  const allWon = mine.length > 0 && mine.every(won);
  const row = (p.table ?? []).find((r) => r.team === me);
  return {
    team: me, year: p.year, w: row?.w ?? 0, l: row?.l ?? 0, t: row?.t ?? 0,
    outcome: p.userOutcome ?? 'missed-playoffs', playoffWins, playoffGames: playoff.length,
    perfect: allWon && p.userOutcome === 'champion', at,
  };
}

/** The playoff run a season's fact supports: its wins, and its losses when the games played were recorded
 *  (a row written before the field existed knows its wins only — `l` is null, never a guess). */
export function playoffRecord(f: SeasonFact): { w: number; l: number | null } {
  return { w: f.playoffWins, l: f.playoffGames >= f.playoffWins && f.playoffGames > 0 ? f.playoffGames - f.playoffWins : null };
}

/** The milestones a season reaches, as booleans. */
export function milestonesOf(f: SeasonFact): Record<Milestone, boolean> {
  const reached = f.outcome !== 'missed-playoffs' || f.playoffWins > 0;
  return {
    playoffs: reached,
    'playoff-win': f.playoffWins > 0,
    champion: f.outcome === 'champion',
    'super-bowl': f.outcome === 'champion' || f.outcome === 'super-bowl-loss',
    perfect: f.perfect && f.outcome === 'champion',
  };
}

/** The tier ONE season earns under the mapping — or null when it earned none (missed the playoffs). */
export function tierOfSeason(f: SeasonFact, mapping = TIER_MAPPING): Tier | null {
  const m = milestonesOf(f);
  for (let i = TIER_ORDER.length - 1; i >= 0; i--) {
    const t = TIER_ORDER[i];
    if (m[mapping[t].when]) return t;
  }
  return null;
}

/** The one-line caption for a season's tier — the mapping's caption, made specific where the season says more
 *  (a conference title lost in the Super Bowl is silver under mapping A; the caption still says it). */
export function captionOf(f: SeasonFact, mapping = TIER_MAPPING): string {
  const t = tierOfSeason(f, mapping);
  if (!t) return 'missed the playoffs';
  if (t === 'silver' && mapping.silver.when === 'playoff-win' && f.outcome === 'super-bowl-loss') return 'reached the Super Bowl';
  if (t === 'gold' && mapping.gold.when === 'super-bowl' && f.outcome === 'super-bowl-loss') return 'reached the Super Bowl';
  if (t === 'gold' && mapping.gold.when === 'super-bowl' && f.outcome === 'champion') return 'won the Super Bowl';
  return mapping[t].caption;
}

export const rankOf = (t: Tier | null): number => (t === null ? -1 : TIER_ORDER.indexOf(t));

/** A team's best tier over its seasons: the highest any single season earned (a team keeps its highest tier). */
export function bestTier(team: string, facts: readonly SeasonFact[], mapping = TIER_MAPPING): Tier | null {
  let best: Tier | null = null;
  for (const f of facts) if (f.team === team) { const t = tierOfSeason(f, mapping); if (t && rankOf(t) > rankOf(best)) best = t; }
  return best;
}

/** Every team with at least one season → its best tier, best record and season count. */
export interface TeamLegend { team: string; tier: Tier | null; seasons: number; bestW: number; bestL: number; bestT: number; bestAt: string; caption: string }
export function legendsByTeam(facts: readonly SeasonFact[], mapping = TIER_MAPPING): TeamLegend[] {
  const by = new Map<string, SeasonFact[]>();
  for (const f of facts) by.set(f.team, [...(by.get(f.team) ?? []), f]);
  return [...by.entries()].map(([team, rows]) => {
    const best = rows.slice().sort((a, b) => (b.w - a.w) || (a.l - b.l) || a.at.localeCompare(b.at))[0];
    const tierBest = rows.map((f) => ({ f, r: rankOf(tierOfSeason(f, mapping)) })).sort((a, b) => b.r - a.r)[0];
    return { team, tier: bestTier(team, facts, mapping), seasons: rows.length, bestW: best.w, bestL: best.l, bestT: best.t, bestAt: best.at, caption: tierBest ? captionOf(tierBest.f, mapping) : 'missed the playoffs' };
  }).sort((a, b) => rankOf(b.tier) - rankOf(a.tier) || b.bestW - a.bestW || a.team.localeCompare(b.team));
}

/** Did a finished season raise a team's tier? Returns the rise (for the earned toast) or null. */
export function tierRise(prevFacts: readonly SeasonFact[], next: SeasonFact, mapping = TIER_MAPPING): { team: string; from: Tier | null; to: Tier } | null {
  const before = bestTier(next.team, prevFacts.filter((f) => f !== next), mapping);
  const after = bestTier(next.team, [...prevFacts.filter((f) => f !== next), next], mapping);
  if (!after || rankOf(after) <= rankOf(before)) return null;
  return { team: next.team, from: before, to: after };
}

// ---- the career list: season by season, what this device actually finished ----
/** One row of the career list: a finished season with the tier it earned and its caption. */
export interface CareerRow { fact: SeasonFact; tier: Tier | null; caption: string }

/** Every season recorded on this device, the most recently finished first. The server fold's rows
 *  (at === 'server') are tiers an account vouches for, not seasons this device played — a career lists
 *  the seasons, so they are left out here (they still count for the team tiers above). */
export function careerOf(facts: readonly SeasonFact[], mapping = TIER_MAPPING): CareerRow[] {
  return facts
    .filter((f) => f.at !== 'server')
    .map((f) => ({ fact: f, tier: tierOfSeason(f, mapping), caption: captionOf(f, mapping) }))
    .sort((a, b) => b.fact.at.localeCompare(a.fact.at) || b.fact.year - a.fact.year || a.fact.team.localeCompare(b.fact.team));
}

// ---- the local ledger: the shell's own key, honest recorded seasons only (never a fabricated past) ----
export const LEGENDS_KEY = 'sim:nfl:legends';
export const LEGENDS_VERSION = 1;
export interface LegendLedger { v: number; rows: SeasonFact[] }
export const emptyLedger = (): LegendLedger => ({ v: LEGENDS_VERSION, rows: [] });

/** Parse the stored ledger. Corrupt or foreign → an empty ledger (nothing is repaired, nothing throws). */
export function parseLedger(text: string | null): LegendLedger {
  if (!text) return emptyLedger();
  try {
    const j = JSON.parse(text) as Partial<LegendLedger>;
    if (!j || j.v !== LEGENDS_VERSION || !Array.isArray(j.rows)) return emptyLedger();
    const rows = j.rows.filter((r) => r && typeof r.team === 'string' && Number.isFinite(r.year) && typeof r.outcome === 'string').map((r) => ({
      team: r.team, year: r.year, w: Number(r.w) || 0, l: Number(r.l) || 0, t: Number(r.t) || 0, outcome: r.outcome as UserOutcome,
      playoffWins: Number(r.playoffWins) || 0, playoffGames: Number(r.playoffGames) || 0, perfect: !!r.perfect, at: String(r.at ?? ''),
    }));
    return { v: LEGENDS_VERSION, rows };
  } catch { return emptyLedger(); }
}

/** Append a finished season, idempotent on (team, year, at). Caps the ledger at 2,000 rows (oldest drop). */
export function withSeason(ledger: LegendLedger, fact: SeasonFact): { ledger: LegendLedger; added: boolean } {
  if (ledger.rows.some((r) => r.team === fact.team && r.year === fact.year && r.at === fact.at)) return { ledger, added: false };
  const rows = [...ledger.rows, fact];
  return { ledger: { v: LEGENDS_VERSION, rows: rows.length > 2000 ? rows.slice(rows.length - 2000) : rows }, added: true };
}

/** Merge the server's career fold (GET /api/stats byFranchise: runs/titles/playoffs/bestWins) into the local
 *  facts as MINIMUM tiers — a signed-in player's account may hold seasons this device never played. The
 *  fold cannot express "won a playoff game", so it can only establish bronze (playoffs) and gold (titles);
 *  legendary comes from perfectSeasons only when it is the player's single franchise. legendPoints is
 *  never read (the Owner rejected a numeric score). */
export function mergeServerFold(facts: readonly SeasonFact[], stats: { byFranchise?: Record<string, { runs?: number; titles?: number; playoffs?: number; bestWins?: number }>; perfectSeasons?: number } | null | undefined): SeasonFact[] {
  if (!stats?.byFranchise) return [...facts];
  const out = [...facts];
  const franchises = Object.keys(stats.byFranchise);
  const single = franchises.length === 1;
  for (const [team, r] of Object.entries(stats.byFranchise)) {
    const haveGold = out.some((f) => f.team === team && f.outcome === 'champion');
    const haveBronze = out.some((f) => f.team === team && f.outcome !== 'missed-playoffs');
    const needGold = (r.titles ?? 0) > 0 && !haveGold;
    const needBronze = (r.playoffs ?? 0) > 0 && !haveBronze && !needGold;
    const perfect = single && (stats.perfectSeasons ?? 0) > 0 && !out.some((f) => f.team === team && f.perfect);
    if (perfect) out.push({ team, year: 0, w: 20, l: 0, t: 0, outcome: 'champion', playoffWins: 3, playoffGames: 3, perfect: true, at: 'server' });
    else if (needGold) out.push({ team, year: 0, w: r.bestWins ?? 0, l: 0, t: 0, outcome: 'champion', playoffWins: 0, playoffGames: 0, perfect: false, at: 'server' });
    else if (needBronze) out.push({ team, year: 0, w: r.bestWins ?? 0, l: 0, t: 0, outcome: r.playoffs === r.titles ? 'champion' : 'wild-card', playoffWins: 0, playoffGames: 0, perfect: false, at: 'server' });
  }
  return out;
}

/** Screen-reader text for a team's badge — the tier in words, never the colour alone. */
export function badgeLabel(team: string, tier: Tier | null, mapping = TIER_MAPPING): string {
  if (!tier) return `${team}: no legend tier yet`;
  const caption = tier === 'legendary' ? 'a 20-0 season' : mapping[tier].caption;
  return `${mapping[tier].label} — ${caption} with the ${team}`;
}
