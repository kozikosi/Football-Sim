<!-- 67 Cakepanz · S16 — LEGENDS: the Owner's per-team tiers (ruling 2026-12-30), born in the w89 look.
     No numeric score anywhere (the server's legendPoints is never read). Every tier here is earned by a
     season the player actually finished on this device (the local ledger, port/legends.ts) — never a
     fabricated past; the empty state says how tracking begins. Colour is never the only signal: every badge
     carries its tier word and a screen-reader label. -->
<script lang="ts">
  import { TEAMS } from '../port/seam.ts';
  import { inkOf } from '../port/ink.ts';
  import { legendsByTeam, badgeLabel, careerOf, playoffRecord, TIER_MAPPING, TIER_ORDER, MAPPING_ID } from '../port/legends.ts';
  import type { SeasonFact, Tier } from '../port/legends.ts';
  import { inkMapFor } from '../port/ink.ts';
  import { systemReducedMotion } from '../port/settings.ts';

  let { facts, onaccount, signedIn = false }: { facts: readonly SeasonFact[]; onaccount: () => void; signedIn?: boolean } = $props();
  const teams = $derived(legendsByTeam(facts));   // account totals arrive after sign-in, so this must follow `facts`
  const byTeam = $derived(new Map(teams.map((t) => [t.team, t])));
  // the career list (REPORT-S16 §3.3): season by season, newest first; the first page shows the latest ten
  const CAREER_PAGE = 10;
  const career = $derived(careerOf(facts));
  let showAll = $state(false);
  const shown = $derived(showAll ? career : career.slice(0, CAREER_PAGE));
  // the 32 NFL abbreviations (presentation only; the seam's TEAMS carry name/conf/div)
  const TEAM_ABBR: Record<string, string> = { 'Arizona Cardinals': 'ARI', 'Atlanta Falcons': 'ATL', 'Baltimore Ravens': 'BAL', 'Buffalo Bills': 'BUF', 'Carolina Panthers': 'CAR', 'Chicago Bears': 'CHI', 'Cincinnati Bengals': 'CIN', 'Cleveland Browns': 'CLE', 'Dallas Cowboys': 'DAL', 'Denver Broncos': 'DEN', 'Detroit Lions': 'DET', 'Green Bay Packers': 'GB', 'Houston Texans': 'HOU', 'Indianapolis Colts': 'IND', 'Jacksonville Jaguars': 'JAX', 'Kansas City Chiefs': 'KC', 'Las Vegas Raiders': 'LV', 'Los Angeles Chargers': 'LAC', 'Los Angeles Rams': 'LA', 'Miami Dolphins': 'MIA', 'Minnesota Vikings': 'MIN', 'New England Patriots': 'NE', 'New Orleans Saints': 'NO', 'NY Giants': 'NYG', 'NY Jets': 'NYJ', 'Philadelphia Eagles': 'PHI', 'Pittsburgh Steelers': 'PIT', 'San Francisco 49ers': 'SF', 'Seattle Seahawks': 'SEA', 'Tampa Bay Buccaneers': 'TB', 'Tennessee Titans': 'TEN', 'Washington Commanders': 'WAS' };
  // team names always read in the neutral ink (contrast guaranteed on both surfaces); the team colour is a DOT beside the name
  const inks = inkMapFor(TEAMS.map((t) => t.name), false);
  const tiers = $derived(teams.filter((t) => t.tier));
  const seasons = $derived(facts.filter((f) => f.at !== 'server').length);
  const played = $derived(teams.reduce((n, t) => n + t.seasons, 0));   // this device plus the account
  const TIER_NOTE: Record<Tier, string> = { bronze: 'Reached the playoffs', silver: 'Won a playoff game', gold: 'Won the Super Bowl', legendary: 'A 20-0 season — every game won, the title included' };
  const when = (iso: string) => (iso && iso !== 'server' ? new Date(iso).toLocaleDateString([], { month: 'short', year: 'numeric' }) : '');
</script>

<section class="cp-legends" aria-labelledby="cp-legends-title" data-seasons={seasons} data-tiered={tiers.length} data-mapping={MAPPING_ID()} data-career={career.length}>
  <header class="cp-leg-head">
    <h1 id="cp-legends-title" class="cp-leg-title">Legends</h1>
    <p class="cp-leg-sub">How far you have taken each team in the playoffs. A team keeps its highest tier.</p>
  </header>

  <ul class="cp-leg-key" aria-label="How tiers are earned">
    {#each TIER_ORDER as t (t)}
      <li class="cp-leg-keyrow" data-tier={t}><span class="cp-leg-medal" data-tier={t} aria-hidden="true"></span><b>{TIER_MAPPING[t].label}</b><span>{TIER_NOTE[t]}</span></li>
    {/each}
  </ul>

  {#if teams.length === 0}
    <div class="cp-leg-empty" role="status">
      <h2>No legends yet — finish a season.</h2>
      <p>Draft a team, play its season, and the playoff run you take it on is recorded here the moment the season ends. Bronze for the playoffs, silver for a playoff win, gold for the Super Bowl, legendary for 20-0.</p>
      <p class="cp-sub">Tracking begins with your first finished season on this device.</p>
    </div>
  {:else}
    <h2 class="cp-leg-h2">All 32 teams</h2>
    <ul class="cp-leg-grid" aria-label="Legend tier by team">
      {#each TEAMS as t (t.name)}
        {@const lg = byTeam.get(t.name)}
        {@const tier = lg?.tier ?? null}
        <li class="cp-leg-tile" data-tier={tier ?? 'none'} data-team={t.name} style={`--team-ink: ${inks[t.name].ink}`} title={badgeLabel(t.name, tier)} aria-description={badgeLabel(t.name, tier)}>
          <span class="cp-leg-abbr"><i class="cp-leg-dot" data-team-dot aria-hidden="true"></i>{TEAM_ABBR[t.name] ?? t.name.slice(0, 3).toUpperCase()}</span>
          <span class="cp-leg-tier">{tier ? TIER_MAPPING[tier].label : (lg ? 'No tier' : '—')}</span>
        </li>
      {/each}
    </ul>

    <h2 class="cp-leg-h2">Your legends</h2>
    {#if tiers.length === 0}
      <p class="cp-sub">No team has reached the playoffs yet — {played} season{played === 1 ? '' : 's'} played.</p>
    {:else}
      <ol class="cp-leg-list">
        {#each tiers as lg (lg.team)}
          {@const abbr = TEAMS.find((t) => t.name === lg.team)?.abbr ?? '?'}
          <li class="cp-leg-row" data-tier={lg.tier}>
            <span class="cp-leg-medal" data-tier={lg.tier} aria-hidden="true"></span>
            <span class="cp-leg-team" style={`--team-ink: ${inks[lg.team].ink}`}><i class="cp-leg-dot" data-team-dot aria-hidden="true"></i>{lg.team}</span>
            <span class="cp-lg-tier">{TIER_MAPPING[lg.tier!].label}</span>
            <span class="cp-lg-cap">{lg.caption}{when(lg.bestAt) ? ` · ${when(lg.bestAt)}` : ''}</span>
            <span class="cp-lg-meta">{lg.seasons} season{lg.seasons === 1 ? '' : 's'} · best {lg.bestW}-{lg.bestL}{lg.bestT ? `-${lg.bestT}` : ''}</span>
            <span class="cp-sr-only">{badgeLabel(lg.team, lg.tier)}</span>
          </li>
        {/each}
      </ol>
    {/if}
  {/if}

  <!-- the career list: every season finished on this device, the newest first (a server fold is a tier, never a season).
       Hidden on the empty state — that state already says how tracking begins -->
  {#if facts.length}
  <h2 class="cp-leg-h2">Season by season</h2>
  {#if career.length === 0}
    <p class="cp-sub">No season has been finished on this device yet{teams.length ? ' — the tiers above come from your account' : ''}.</p>
  {:else}
    <p class="cp-sub cp-career-sum">{career.length} season{career.length === 1 ? '' : 's'} finished. The regular-season record first, then the playoff run.</p>
    <ol class="cp-career" aria-label="Seasons finished on this device, most recent first">
      {#each shown as r (r.fact.team + r.fact.year + r.fact.at)}
        {@const pr = playoffRecord(r.fact)}
        {@const playoffs = pr.l === null ? (pr.w ? `${pr.w} playoff ${pr.w === 1 ? 'win' : 'wins'}` : '') : `playoffs ${pr.w}-${pr.l}`}
        {@const segs = [r.caption, playoffs, when(r.fact.at)].filter(Boolean)}
        <li class="cp-career-row" data-tier={r.tier ?? 'none'} data-team={r.fact.team} data-year={r.fact.year} data-record={`${r.fact.w}-${r.fact.l}${r.fact.t ? `-${r.fact.t}` : ''}`}>
          {#if r.tier}<span class="cp-leg-medal" data-tier={r.tier} aria-hidden="true"></span>{:else}<span class="cp-leg-medal cp-career-none" aria-hidden="true"></span>{/if}
          <span class="cp-leg-team cp-career-team" style={`--team-ink: ${inks[r.fact.team]?.ink ?? 'var(--sub)'}`}><i class="cp-leg-dot" data-team-dot aria-hidden="true"></i>{r.fact.team}</span>
          <span class="cp-career-year">{r.fact.year}</span>
          <span class="cp-career-rec">{r.fact.w}-{r.fact.l}{r.fact.t ? `-${r.fact.t}` : ''}</span>
          <span class="cp-career-line" data-year={r.fact.year}>
            <b class="cp-career-tier">{r.tier ? TIER_MAPPING[r.tier].label : 'No tier'}</b>
            {#each segs as s, i (i)}<span>{s}{i < segs.length - 1 ? ' ·' : ''}</span>{/each}
          </span>
          <span class="cp-sr-only">{r.fact.year}, {r.fact.w} wins, {r.fact.l} losses{r.fact.t ? `, ${r.fact.t} ties` : ''}. {playoffs ? `${playoffs}. ` : ''}{r.tier ? badgeLabel(r.fact.team, r.tier) : `Missed the playoffs with the ${r.fact.team}`}</span>
        </li>
      {/each}
    </ol>
    {#if career.length > CAREER_PAGE}
      <button class="cp-career-more" type="button" aria-expanded={showAll} onclick={() => (showAll = !showAll)}>{showAll ? 'Show fewer' : `Show all ${career.length} seasons`}</button>
    {/if}
  {/if}
  {/if}

  <p class="cp-sub cp-leg-foot">
    {#if signedIn}
      These legends come from the seasons recorded on this device and from your account's season results. <button class="cp-leg-link" onclick={onaccount}>Account</button>
    {:else}
      These legends live on this device. <button class="cp-leg-link" onclick={onaccount}>Sign in</button> to carry them to your other devices — playing without an account always works.
    {/if}
  </p>
</section>

<style>
  .cp-legends { max-width: 900px; margin: 8px auto 0; padding: 20px 18px; }
  .cp-leg-head { text-align: center; margin-bottom: 14px; }
  .cp-leg-title { margin: 0 0 6px; font-family: var(--font-display); font-weight: 700; letter-spacing: .2em; text-transform: uppercase; font-size: 1.5rem; color: var(--gold-ink); }
  .cp-leg-sub { margin: 0; font-family: var(--font-body); font-size: .95rem; color: var(--zcream); }
  .cp-leg-key { list-style: none; margin: 0 auto 18px; padding: 12px 16px; max-width: 640px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 8px 18px;
    border: 1px solid var(--glassbd); border-radius: 18px; background: var(--glass); backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
  .cp-leg-keyrow { display: grid; grid-template-columns: 18px auto; grid-template-rows: auto auto; column-gap: 10px; align-items: center; font-family: var(--font-body); font-size: .84rem; color: var(--zcream); }
  .cp-leg-keyrow b { font-family: var(--font-ui); color: var(--gold-ink); font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; }
  .cp-leg-keyrow span:last-child { grid-column: 2; color: var(--sub); font-size: .78rem; }
  .cp-leg-h2 { margin: 18px 0 8px; font-family: var(--font-ui); color: var(--gold-ink); letter-spacing: .14em; text-transform: uppercase; font-size: .85rem; }
  .cp-leg-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(8, 1fr); gap: 8px; }
  .cp-leg-tile { border: 1px solid var(--rosehair); border-radius: 12px; padding: 8px 4px 7px; text-align: center; background: var(--glass); min-width: 0; overflow-wrap: anywhere; }
  .cp-leg-tile[data-tier='none'] { opacity: .55; }
  .cp-leg-tile[data-tier='legendary'] { border-color: var(--goldm); box-shadow: 0 0 0 1px var(--gold3), 0 6px 18px var(--glow); }
  .cp-leg-abbr { display: flex; align-items: center; justify-content: center; gap: 5px; font-family: var(--font-ui); font-weight: 700; font-size: .9rem; letter-spacing: .08em; color: var(--zcream); }
  .cp-leg-dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; background: var(--team-ink); border: 1px solid var(--rosehair); flex: 0 0 auto; }
  .cp-leg-tier { display: block; font-family: var(--font-body); font-size: .62rem; letter-spacing: .06em; text-transform: uppercase; color: var(--sub); margin-top: 2px; }
  .cp-leg-tile[data-tier='bronze'] .cp-leg-tier, .cp-leg-tile[data-tier='silver'] .cp-leg-tier, .cp-leg-tile[data-tier='gold'] .cp-leg-tier { color: var(--zcream); }
  .cp-leg-tile[data-tier='legendary'] .cp-leg-tier { color: var(--gold-ink); font-weight: 700; }
  .cp-leg-list { list-style: none; margin: 0; padding: 0; }
  .cp-leg-row { display: grid; grid-template-columns: 22px minmax(120px, auto) 1fr; grid-template-rows: auto auto; column-gap: 12px; align-items: center; padding: 10px 6px; border-bottom: 1px dashed var(--rosehair); font-family: var(--font-body); }
  .cp-leg-medal { grid-row: 1 / span 2; width: 20px; height: 20px; border-radius: 50%; display: inline-block; border: 1px solid rgba(0,0,0,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.6); vertical-align: middle; }
  .cp-leg-medal[data-tier='bronze'] { background: radial-gradient(circle at 35% 30%, #e8b98a, #a8642a 70%); }
  .cp-leg-medal[data-tier='silver'] { background: radial-gradient(circle at 35% 30%, #ffffff, #9aa3ad 70%); }
  .cp-leg-medal[data-tier='gold'] { background: radial-gradient(circle at 35% 30%, #fff1b8, var(--goldm) 55%, var(--gold3)); }
  .cp-leg-medal[data-tier='legendary'] { background: radial-gradient(circle at 35% 30%, #ffffff, var(--gold2) 40%, var(--gold3)); box-shadow: 0 0 12px var(--glow), inset 0 1px 0 #fff; animation: cpshimmer 2.6s linear infinite; }
  .cp-leg-medal[data-tier='legendary']::after { content: '★'; display: block; text-align: center; line-height: 18px; font-size: 12px; color: #3a2a14; }
  .cp-leg-team { font-family: var(--font-ui); font-weight: 700; font-size: .95rem; color: var(--zcream); display: flex; align-items: center; gap: 8px; min-width: 0; overflow-wrap: anywhere; }
  .cp-lg-tier { font-family: var(--font-ui); color: var(--gold-ink); font-size: .8rem; letter-spacing: .12em; text-transform: uppercase; text-align: right; }
  .cp-lg-cap { grid-column: 2 / span 2; color: var(--zcream); font-size: .86rem; }
  .cp-lg-meta { grid-column: 2 / span 2; color: var(--sub); font-size: .74rem; letter-spacing: .04em; }
  .cp-leg-empty { text-align: center; padding: 28px 16px; border: 1px dashed var(--rosehair); border-radius: 18px; background: var(--glass); font-family: var(--font-body); color: var(--zcream); }
  .cp-leg-empty h2 { margin: 0 0 8px; font-family: var(--font-display); color: var(--gold-ink); font-size: 1.15rem; letter-spacing: .1em; }
  .cp-leg-empty p { max-width: 52ch; margin: 6px auto; }
  .cp-career-sum { margin: 0 0 4px; }
  .cp-career { list-style: none; margin: 0; padding: 0 4px; border: 1px solid var(--glassbd); border-radius: 18px; background: var(--glass); backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
  .cp-career-row { display: grid; grid-template-columns: 22px minmax(0, 1fr) auto auto; column-gap: 12px; align-items: center; padding: 10px 14px; border-bottom: 1px dashed var(--rosehair); font-family: var(--font-body); font-variant-numeric: tabular-nums; }
  .cp-career-row:last-child { border-bottom: 0; }
  .cp-career-row .cp-leg-medal { grid-row: 1 / span 2; }
  .cp-career-none { background: transparent; border: 1px dashed var(--sub); box-shadow: none; }
  .cp-career-year { font-family: var(--font-ui); font-weight: 600; color: var(--sub); font-size: .82rem; letter-spacing: .06em; white-space: nowrap; }
  .cp-career-rec { font-family: var(--font-ui); font-weight: 700; color: var(--zcream); font-size: 1rem; white-space: nowrap; }
  .cp-career-line { grid-column: 2 / -1; display: flex; flex-wrap: wrap; column-gap: 6px; color: var(--zcream); font-size: .86rem; min-width: 0; overflow-wrap: anywhere; }
  .cp-career-line b { margin-right: 6px; }
  .cp-career-tier { font-family: var(--font-ui); color: var(--gold-ink); font-size: .78rem; letter-spacing: .12em; text-transform: uppercase; }
  .cp-career-row[data-tier='none'] .cp-career-tier { color: var(--sub); }
  .cp-career-more { display: block; margin: 10px auto 0; background: var(--panel); color: var(--gold-ink); border: 1px solid var(--gold-ink); border-radius: 999px; padding: 7px 18px; font-family: var(--font-ui); font-size: .82rem; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; }
  .cp-career-more:hover { background: var(--panel2); }
  .cp-career-more:focus-visible { outline: 2px solid var(--gold-ink); outline-offset: 2px; }
  .cp-leg-foot { margin-top: 16px; text-align: center; }
  .cp-leg-link { background: transparent; border: 0; padding: 0; color: var(--gold-ink); font: inherit; text-decoration: underline; cursor: pointer; }
  .cp-leg-link:focus-visible { outline: 2px solid var(--gold-ink); outline-offset: 2px; border-radius: 4px; }
  .cp-sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  @media (max-width: 720px) { .cp-leg-grid { grid-template-columns: repeat(4, 1fr); } }
  /* the phone row: the medal · the team · the record on the first line (a long team name keeps its whole line);
     the year leads the detail line instead of taking a column of its own */
  @media (max-width: 480px) {
    .cp-leg-grid { grid-template-columns: repeat(4, 1fr); gap: 6px; } .cp-leg-row { grid-template-columns: 22px minmax(90px, 1fr) auto; } .cp-lg-cap, .cp-lg-meta { grid-column: 2 / span 2; }
    .cp-career-row { grid-template-columns: 20px minmax(0, 1fr) auto; column-gap: 8px; padding: 10px 10px; }
    .cp-career-year { display: none; }
    .cp-career-line { font-size: .82rem; }
    .cp-career-line::before { content: attr(data-year); font-family: var(--font-ui); font-weight: 600; color: var(--sub); margin-right: 6px; }
  }
  @media (prefers-reduced-motion: reduce) { .cp-leg-medal[data-tier='legendary'] { animation: none; } }
  :global(body.cp-reduced) .cp-leg-medal[data-tier='legendary'] { animation: none; }
</style>
