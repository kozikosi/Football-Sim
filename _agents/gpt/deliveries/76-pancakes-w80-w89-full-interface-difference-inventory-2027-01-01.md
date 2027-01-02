# 76 Pancakes vs W80–W89: full interface difference inventory

**Companion to:** `claude/ui-plan-2027-01-01.md` and `_agents/gpt/deliveries/76-pancakes-ui-recovery-plan-w80-89-2027-01-01.md`.  
**Purpose:** enumerate the visible and interaction-level differences that explain why the current 76 Pancakes build feels cluttered and unfinished beside the best of W80–W89. This is an additive review aid for all seats; it does not replace either plan, choose implementation ownership, or authorize a redesign.

## How to read the evidence

- **OWNER:** directly stated by the Owner in this conversation.
- **ARCHITECT-REPORTED:** findings and measurements in Claude/Architect’s plan, attributed as reported because the raw screenshots were not available to this GPT review.
- **SOURCE:** direct inspection of the tracked S16 source at Architect commit `5ae9cb089d0f4cef73729cbb325c8e1f01532791`.
- **W89-REFERENCE:** direct inspection of the archived W89 HTML, a cumulative endpoint carrying many ideas from earlier waves.
- **SERIES-SPEC:** W80–W89 design-series notes. These identify intended system principles; they are not all separate visual audits.
- **NOT VERIFIED:** route-name absence, screenshot-only claims, and details requiring a running build remain open until checked against the exact localhost build.

W89 is used as the clearest concrete baseline. The available evidence does not support claiming that every item below was separately re-rendered in all ten waves. W80–W84 and intermediate W85–W88 contributions are represented through W89 and the series notes where available. This distinction is intentional.

## A. What the Owner experienced

1. **Draft completion is undiscoverable.** The Owner began a draft and could not find how to simulate to the end. (OWNER)
2. **The interface reads as cluttered.** Too many visible elements compete before the player can understand the board. (OWNER)
3. **The draft board is substantially weaker.** It lacks the clear, compact, browsable experience expected from W80–W89. (OWNER)
4. **Footer/navigation chrome is overwhelming.** Too much persistent interface occupies the bottom of the page. (OWNER)
5. **Team selection does not carry visually.** The selected team’s colors do not synchronize through the UI. (OWNER)
6. **There is too much text.** Explanations and labels compete with the task; W89 felt much more minimal. (OWNER)
7. **The product is not close to launch in its present form.** The detailed issue list is still forthcoming; this inventory captures visible evidence and a baseline for that list. (OWNER)

## B. Full difference inventory

| # | Surface / detail | W80–W89 pattern, clearest in W89 | 76 Pancakes / S16 difference | Evidence | Why this harms the experience | Recovery direction |
|---:|---|---|---|---|---|---|
| 1 | Draft completion | Three clear modes: Slow, Instant, and Sim to End. | No full-draft Sim to End control in the tracked board footer. | W89-REFERENCE, SOURCE, OWNER | The player cannot tell how to finish the main task and may assume they are stuck. | Put Slow / Instant / Sim to End together in the active draft header. Make “to end” mean all remaining picks, including the user team’s picks. |
| 2 | Simulation speed | Slow mode advances visibly; Instant finishes the run without the viewing cadence. | No equivalent visible Slow/Instant mode controls in the tracked board. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | No agency over whether to watch the draft or move through it quickly. | Keep speed choice adjacent to Sim to End, expose active state, and preserve same engine outcome for each speed. |
| 3 | Full-draft status | Recent picks and current position give a clear sense of movement. | Progress is represented through board/team state, but there is no W89-like recent-picks feed. | W89-REFERENCE, SOURCE | A long draft feels static and makes it hard to see whether simulation is advancing. | Show current round/pick, picks remaining, and a compact recent-pick rail. |
| 4 | Draft header | Team identity, pick number, round, overall pick, and on-clock state form a compact orientation strip. | Current components distribute state across header, needs, heat, confidence, and footer surfaces. | W89-REFERENCE, SOURCE | The player must scan multiple modules for basic “where am I?” context. | Consolidate team, round/pick, and clock context into one short header. |
| 5 | First player visibility | Board controls lead directly into the player list; W89’s reported comparison showed rows in the first desktop viewport. | Architect reports no player visible on the first phone screen. | ARCHITECT-REPORTED | A draft screen without a player row does not immediately communicate that drafting can begin. | Place the first row and its Draft action in the first phone viewport. |
| 6 | Screen length | Draft board is a compact task surface with secondary context bounded or revealed on demand. | Architect measured about 4,500 px desktop and 7,300 px phone, versus W89 about 1,600 / 2,600 px. | ARCHITECT-REPORTED | Repeated vertical panels make the primary table feel buried and increase navigation effort. | Re-measure same state/build and remove or collapse repeated/secondary material above and below the table. |
| 7 | Search | W89 has a visible player search; it expands on focus and becomes full-width on narrow screens. | Architect reports no search; search was not found in the tracked board component path. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | Long player lists become difficult to navigate by name. | Restore immediate search with a clear reset and mobile-friendly width. |
| 8 | Position filtering | One compact position filter set; filter options support quick scanning. | Current board has a needs surface listing open roster slots; Architect reports two long strips of roughly 32 chips. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | Slot-by-slot chips consume vertical space and resemble duplicated filters. | Use one compact 14-position filter row with counts; expose exact open slots in a separate concise roster view. |
| 9 | Filter counts | Position counts tell the player how many results are available. | Current needs component is organized around open lineup slots rather than W89-style position result counts. | W89-REFERENCE, SOURCE | Players cannot quickly gauge which positions still have available candidates. | Add result counts to filters and preserve open-slot counts in the roster summary. |
| 10 | Table density | Compact table with Player, Pos, Team, OVR, Wins, Priority, Gone, Fills, and row action. | Current table is a 60-row default view surrounded by extra board surfaces; it carries model-specific values and expandable row details. | W89-REFERENCE, SOURCE | Too much surrounding UI competes with comparing candidates. | Make the player table the dominant surface; retain only the columns useful for a pick and make secondary details optional. |
| 11 | Default result window | W89 shows a bounded initial table and has an explicit “Show all players” expansion. | Current view defaults to 60 players, with no demonstrated W89-style explicit full-list expansion. | W89-REFERENCE, SOURCE | A smaller default list can feel incomplete when the user cannot see how to reach the rest. | Make the visible result count explicit; offer “Show all” or progressive loading and preserve responsive performance. |
| 12 | Row action | Each W89 row has a direct Draft button. | Current source already has a direct, one-click, slot-specific “Draft at [slot]” action. | W89-REFERENCE, SOURCE | This is already parity; replacing it with a multi-step flow would be a regression. | Keep this current strength. Do not repeat the stale cakepanz three-click critique as a S16 defect. |
| 13 | Draft action clarity | Action sits in the row and clearly identifies the player/selection consequence. | Current action is slot-specific, but the board’s other visual layers and explanatory copy compete for attention. | W89-REFERENCE, SOURCE | A good action can still be hard to find amid visual noise. | Keep one clear row-level Draft action and use selected-team accent for emphasis. |
| 14 | Recent-pick feed | Recent picks are shown in a compact feed with team identity. | Missing from the tracked S16 board path; Architect also reports it absent. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | The player loses draft narrative and cannot quickly inspect what just happened. | Add a bounded recent-pick rail, with a collapse option on phones. |
| 15 | Team marks in the board | Team names/marks help identify who selected a player and who is on the clock. | Architect reports no team logos in the new board. The source has team text/dot treatment; no embedded logo equivalence was established. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | The table has less instant team recognition. | Restore marks if approved/provenanced; otherwise use consistent abbreviations, colors, and accessible team names. |
| 16 | Suggestion emphasis | W89 highlights a small set of top recommendations, tied to current pick and team palette. | Current board includes heat strip, confidence copy, and row-level suggestion explanations. | W89-REFERENCE, SOURCE | Multiple kinds of emphasis may compete without telling users which one to trust. | Keep one unmistakable recommendation treatment; explain why behind a short disclosure. |
| 17 | Team roster context | Team needs support the pick without becoming the entire board. | Current S16 puts a needs row and separate LineupAdvice alongside the board. | SOURCE | Roster fit and candidate discovery occupy parallel surfaces and can repeat information. | Keep exact lineup slots in a compact roster panel; show advice only when it informs the next action. |
| 18 | Table/roster balance | Player discovery remains central; team context supports it. | Current composition gives persistent space to needs, heat, confidence, board, and footer. | SOURCE, ARCHITECT-REPORTED | The player list may lose visual primacy. | Allocate most of the first screen to player rows and controls; keep roster detail adjacent or collapsible. |
| 19 | Sort and reset | W89 has sort and filtering controls within the draft tool. | Current source has sort controls in the board footer and supports model-oriented sorting. | W89-REFERENCE, SOURCE | Useful controls are physically separated from the list they affect. | Place sort/search/filter controls directly above the table and keep reset discoverable there. |
| 20 | Current pick orientation | Round/pick/overall and on-clock context are concise. | Current source has board header and draft seed/count information in separate locations. | W89-REFERENCE, SOURCE | Context is split between useful state and technical metadata. | Keep round/pick prominent; move seed/debug metadata out of player-facing chrome. |
| 21 | Developer language | W89 keeps implementation notes out of the player journey. | Current board includes “INTERIM … awaiting rawSort” and “the label travels with the numbers”; another draft seed code is visible. | ARCHITECT-REPORTED, SOURCE | Users see unfinished implementation language rather than guidance about the game. | Remove internal provenance and engineering-status copy from the production UI. |
| 22 | Explanation placement | Main controls remain concise; longer definitions live in Guide or optional help. | Current app puts a valuation-mode explanation immediately over the board; draft rows can expand into more rationale. | W89-REFERENCE, SOURCE | Users must parse the model before understanding the immediate action. | Keep labels short; put definitions and model rationale behind Guide, tooltip, or “Why?” disclosure. |
| 23 | Text volume | W89 favors short labels and compact status; explanations are available on demand. | The Owner reports too much text; source shows explicit confidence/model-language surfaces around the board. | OWNER, SOURCE | The player’s eye is drawn to copy instead of names, positions, and actions. | Rewrite each line for the player’s immediate question; remove duplicate explanations and state labels. |
| 24 | Persistent navigation count | Six primary destinations: Simulator, Madden Rankings, Player Browser, Position Rankings, Team Comparison, Guide; theme toggle separate. | Tracked App.svelte has 16 shown navigation entries. Architect reports 19 visible controls in their localhost screenshot. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | A large dock asks the player to choose among many destinations before the task is complete. | Group routes under a small number of destinations and reconcile screenshot vs tracked build counts. |
| 25 | Footer composition | A small destination nav and separate theme control; task actions live in the task surface. | Owner calls out “insane clutter of the footers”; source has nav dock and a Light/Dark control, plus draft footer actions. | OWNER, W89-REFERENCE, SOURCE | The board shares limited viewport height with global controls and task controls. | Reduce persistent footer chrome and keep draft actions near the draft header/table. |
| 26 | Header composition | Brand and task-relevant state lead; the rest is secondary. | Current shell includes brand, moving marquee, boot-origin chip, sync/status, value-mode controls, and save access. | SOURCE | Multiple status and system controls compete with product identity and current task. | Keep brand and the active context; move account/save/settings and advanced model controls into a quiet menu. |
| 27 | Persistent system status | W89 keeps the user in the simulator rather than making system state the main event. | New shell surfaces sync state and boot origin persistently. | SOURCE | System details add cognitive load even when no decision is required. | Surface status when it changes, fails, or needs user action; keep routine healthy state subtle. |
| 28 | Team color application | W89’s team takeover maps selected team colors to accent, action, border and selected surfaces while retaining neutral page/panel structure. | Architect reports KC selection leaves a gold team button and dark maroon board over a pink page. | W89-REFERENCE, ARCHITECT-REPORTED | Color is inconsistent and can make the selected team feel disconnected from the game. | Trace selected team palette from selection through board and season; preserve neutral background and readable contrast. |
| 29 | Team color semantics | Team colors identify franchise; warning/success/error semantics retain their own meaning. | New build’s visible colors appear unsynchronized according to the report. Exact token cause not established. | ARCHITECT-REPORTED, SERIES-SPEC | Inconsistent accents reduce cohesion and can confuse state meaning. | Audit token mapping in light/dark modes and across all 32 teams; never use team colors as the only state cue. |
| 30 | Theme system | W89 has deliberate light and dark palettes, not only a global invert. | Current app has a Light/Dark toggle, but reported team styling does not reconcile with the selected team. | W89-REFERENCE, SOURCE, ARCHITECT-REPORTED | A theme toggle alone does not guarantee each surface was composed for both themes. | Verify Team Select, Draft, Complete and season screens in both themes with selected-team tokens active. |
| 31 | Typography | W89 has a distinctive display/chrome type system and calmer body text. | Current source carries Svelte token/style machinery, but screenshot reports indicate the overall result is less composed. | W89-REFERENCE, SERIES-SPEC, ARCHITECT-REPORTED | Typography can be present in CSS while hierarchy still feels noisy due to density and competing surfaces. | Reuse type roles consistently: display for identity, restrained chrome for labels, readable sans for dense data. |
| 32 | Surface treatment | W89 uses glass/panel surfaces as a visual frame, with deliberate accent restraint. | Current board stacks multiple surfaces and indicators around the table. | W89-REFERENCE, SOURCE | Every panel becomes a separate visual headline. | Reduce nested card-on-card treatment; reserve accent and elevation for the current action and key context. |
| 33 | Motion | W89 uses purpose-specific motion and supports reduced-motion preference. | Current interface includes marquee/status effects; direct parity of its motion system was not established. | W89-REFERENCE, SOURCE | Motion can add more activity to an already noisy screen if it does not explain state. | Preserve only useful motion, keep it brief, and honor reduced-motion preferences everywhere. |
| 34 | Focus and accessibility | W89 includes reduced-motion CSS and accessible controls, though it is an older implementation. | Current S16 source includes named row actions and newer Svelte interaction structure. | W89-REFERENCE, SOURCE | Visual minimalism must not remove keyboard and assistive-technology clarity. | Keep S16’s semantic actions and verify keyboard order, focus visibility, zoom, labels, and reduced motion. |
| 35 | Player comparison | W89’s compact columns support scan and comparison without opening each row. | Current rows combine several values and expandable flex/suggestion details. | W89-REFERENCE, SOURCE | If every decision needs expansion, the table is slower; if all details stay open, it is noisy. | Show a stable comparison core; expose deeper values only when requested. |
| 36 | Information hierarchy | W89 presents a clear sequence: orient → filter/search → scan → draft → review. | Current sequence includes multiple explanation/status modules before player action. | W89-REFERENCE, SOURCE | The interface does not immediately teach a first-time player what to do. | Order components around the player’s decision and make each next step visually obvious. |
| 37 | Draft end handoff | W89 can finish a draft and show a clear next path into simulator/season actions. | Current footer only exposes “Play week 1” after the draft is complete; the separate Complete view adds a handoff. | SOURCE, W89-REFERENCE | The player can miss that draft completion is possible or understand the transition only after the fact. | Give completion its own compact state: roster recap, clear “Start Week 1,” and secondary review actions. |
| 38 | Supporting research destinations | W89 has Madden Rankings, Player Browser, Position Rankings, Team Comparison. | Architect did not find these names in new build. They may be renamed, embedded, or absent. | W89-REFERENCE, ARCHITECT-REPORTED, NOT VERIFIED | Player research and comparison affordances may have been lost or become hard to discover. | Map capability-by-capability to current routes before declaring each tool missing. |
| 39 | Route breadth | Current app has more explicit destinations than W89’s six-tab shell. | The 16 routes may reflect broader functionality, not only clutter. | SOURCE | Collapsing tabs without grouping can hide valuable season/account features. | Preserve capabilities while reducing always-visible choices; group by Draft, Season, History/Tools, and Account as appropriate. |
| 40 | Account and saves | Current app adds account/sync and save surfaces beyond the old single-file W89 experience. | These controls add persistent chrome, but they support newer product capabilities. | SOURCE, NOW/Architect context | Benefits are obscured by being always prominent during the draft. | Retain the capability; reduce global visibility and make state/action discoverable at the right time. |
| 41 | Data model and engine | W89’s interface is a single-file legacy app; current build uses a newer engine and explicit store flow. | Current internal architecture is different and not itself a user-visible failure. | SOURCE | Replacing the engine to reproduce styling would risk saves, accounts, and simulation behavior. | Port the visual/interaction principles to the current Svelte surface; keep the engine and data model unless separately justified. |
| 42 | Pick sequencing | Current store advances the engine and CPU picks between user turns. | User still must fill their own open starter slots manually without a full-draft action. | SOURCE | CPU automation can create the impression the rest is automated while leaving the user’s required picks unresolved. | Sim to End should invoke the existing recommendation/pick policy for every remaining pick, then finish cleanly. |
| 43 | Selection feedback | Current row action and slot-specific wording are a useful direct affordance. | No source-backed claim that selection feedback is worse than W89; screenshot evidence would be needed. | SOURCE, NOT VERIFIED | Unsupported assumptions can lead to removing a working flow. | Preserve one-click selection and inspect hover/selected/confirmation states in the exact running build. |
| 44 | Mobile control reach | W89 adapts the search and nav for small screens. | Architect reports a taller page and no player on first phone view; exact current touch behavior not independently verified. | W89-REFERENCE, ARCHITECT-REPORTED | The player must scroll before reaching the main task and may lose access to controls. | Keep primary controls at the top, avoid horizontal page scrolling, use touch targets and a compact/collapsible recent-pick rail. |
| 45 | Mobile footer | W89’s bottom nav is limited and deliberate. | Current many-item dock plus theme button reportedly dominates the footer. | W89-REFERENCE, OWNER, ARCHITECT-REPORTED | Persistent navigation crowds the primary board on a small screen. | Reduce destinations at once; use a scroll-safe or menu pattern with clear active state. |
| 46 | First-run comprehension | W89 makes the draft task legible with player rows and direct action. | Owner could not discover full-draft completion in their first draft. | OWNER | The product requires prior knowledge for an essential path. | On first use, labels and brief helper text should explain manual pick, slow simulation, instant finish, and what completes. |
| 47 | Debug/model concepts | W89 keeps most model detail out of the decision surface. | Current app exposes mode/model explanation and internal data concepts on the board. | SOURCE, ARCHITECT-REPORTED | Users must distinguish product instructions from system implementation. | Put model choice in advanced settings; explain valuation only where it changes a player decision. |
| 48 | Visual calm | W89 can be expressive through its palette, type and contained animation while keeping the core task legible. | The Owner says W89 was much more minimal; the current screen combines many chips, panels, copy blocks, header controls and footer entries. | OWNER, SOURCE, ARCHITECT-REPORTED | Visual emphasis is spread too evenly, so no element wins. | One dominant board, one compact context line, one clear next action; make supporting information available on demand. |
| 49 | Completion confidence | W89 shows draft activity and completion progression through recognizable simulator states. | No visible full-draft path means users cannot confidently predict the end state. | W89-REFERENCE, SOURCE, OWNER | Players cannot tell whether the draft is active, waiting, or done. | Show draft status and remaining picks; after completion, explicitly confirm roster and next season action. |
| 50 | Naming consistency | W89 labels map cleanly to task destinations and actions. | Current routes and labels differ; no complete user-facing route map was verified. | W89-REFERENCE, SOURCE, NOT VERIFIED | Familiar tools may be hard to find under different names. | Make a route/capability map and use player language consistently in nav, page titles, and action labels. |

## C. What 76 Pancakes adds or already does well

A recovery should not erase useful progress in the new build:

- Current S16 source has a direct one-click, slot-specific **Draft at [slot]** row action. Keep it.
- The current engine auto-advances CPU picks between user turns. A full-draft mode can build on that simulation logic rather than inventing a parallel engine.
- The current Svelte/store architecture separates UI and simulation responsibilities more clearly than W89’s monolithic HTML. Keep that boundary.
- Account, sync, save, and Legends/account work are newer product capabilities. They need quieter placement and clear status, not automatic removal.
- Expandable row details, flex fit, and pick rationale can support deeper decisions if collapsed until requested.
- A fixed 60-row initial window may be a deliberate performance choice. Pair it with clear search/filter semantics and a path to broader results rather than treating the cap itself as inherently bad.
- The S16 shell contains styling and design-token infrastructure. The reported mismatch points to composition/state application and needs inspection before a ground-up visual replacement.
- Accessibility improvements in the current structured app should be retained and verified; W89 is a visual reference, not a current accessibility specification.

## D. Exact-state reconciliation required before treating numbers as final

1. **Pin the localhost build.** Record branch, commit, dev server root, and whether it is the same tree as the tracked S16 source.
2. **Resolve the nav count.** Tracked `App.svelte` shows 16 entries with `show: true`; Architect reports 19 controls. Count tabs, utility buttons, and theme control separately and identify the exact build.
3. **Re-measure both versions.** Use same 1280×900 and 390×844 viewport, team, draft position, theme, and page state. Record page height, first visible player row, primary actions, nav controls, and chip/row counts.
4. **Inspect the two needs strips.** Source confirms a needs surface plus LineupAdvice. Screenshot report says two long chip strips. Identify what each rendered strip represents and whether either duplicates the other.
5. **Audit tools by behavior.** Search names and routes, then map capabilities. “Not found by name” is not proof a feature is missing.
6. **Check logos and marks.** Determine whether the current build uses a logo, abbreviation, or text fallback and retain licensing/provenance decisions from the existing plan.
7. **Check current team-color state.** Trace the selected team from Team Select through the actual running draft, in light and dark mode; avoid diagnosing from static token presence alone.
8. **Review responsive reach.** At 390 px, record visible action placement and whether filters/table require page-level horizontal scrolling.

## E. Priority order for the full list

### P0 — Make the draft finishable

- Add visible Slow, Instant, and Sim to End controls.
- Define “Sim to End” as all remaining picks, including the player team’s open picks.
- Keep progress and completion state visible.
- Give the first-time player an unmistakable completion handoff.

### P1 — Put the board first

- Team + round/pick header.
- One primary search/filter/sort row.
- One compact position filter strip with counts.
- Dense candidate table and one-click row action.
- Recent picks, bounded/collapsible.
- Exact roster slots in a compact panel or reveal.
- Expandable rationale rather than permanently visible explanations.

### P2 — Quiet the shell and restore team identity

- Reduce persistent navigation from 16+ choices to six or fewer at once, without silently deleting route capabilities.
- Move save/account/theme/settings to a lower-noise global surface.
- Remove repeated status and internal/debug copy.
- Carry selected-team accents through the app and keep neutral surfaces stable.
- Preserve separate warning/success/error meanings and both theme palettes.

### P3 — Reconcile the rest of the product

- Map four named W89 tools to current route capabilities.
- Apply the same clarity to Team Select, Complete, Hub, weekly season screens, standings, playoffs, awards, stats/book, Legends, and account.
- Add the Owner’s detailed forthcoming changes as a separate pass.
- Keep multisport paused until 76 Pancakes fully launches.

## F. Acceptance list for a future implementation/review

- [ ] A first-time player finds Sim to End without help.
- [ ] Slow, Instant, and Sim to End are visible before scrolling.
- [ ] Sim to End finishes every remaining pick and reaches a clear completion state.
- [ ] The first player row and Draft action are visible in the first phone viewport.
- [ ] Search, sort, and position filters are grouped immediately above the table.
- [ ] The position strip has 14 position filters with counts; exact lineup slots do not become a second long chip wall.
- [ ] Recent picks show who selected whom and remain compact on mobile.
- [ ] Current one-click slot-specific draft action remains.
- [ ] Secondary player rationale is available without dominating the first screen.
- [ ] No internal phrases such as “INTERIM,” “awaiting rawSort,” or implementation codes appear in player UI.
- [ ] Team colors follow the selected team from selection to draft and season, in light and dark modes.
- [ ] Team colors do not replace warning/success/error meanings or accessible text labels.
- [ ] The first-level nav shows six or fewer destinations, and every existing capability remains findable.
- [ ] The footer does not compete with the board.
- [ ] Current account/save/sync features remain available with clear, quiet state.
- [ ] The exact current build and W89 build are recorded for side-by-side comparisons.
- [ ] Keyboard focus, reduced motion, zoom, contrast and touch target behavior are verified.
- [ ] Current engine, saves, offline behavior and account boundaries survive the interface work.

## G. What this document does not decide

- It does not replace Claude/Architect’s plan or the prior GPT companion plan.
- It does not choose who owns interface implementation or whether Z.ai’s pending prompt should be held.
- It does not settle the use/provenance of NFL logos.
- It does not authorize removing Model Value / Game balance / Owner preset.
- It does not reopen multisport planning.
- It does not claim fresh browser/screenshot verification by GPT. Architect’s measurements remain labeled as reported until the exact state is recaptured.

## H. References

- Architect draft: `claude/ui-plan-2027-01-01.md`, commit `b448670b998b260e2295cf82f86faeeef028ac5f`.
- Existing GPT plan companion: `_agents/gpt/deliveries/76-pancakes-ui-recovery-plan-w80-89-2027-01-01.md`.
- Current tracked S16 source examined at `5ae9cb089d0f4cef73729cbb325c8e1f01532791`: `colors/src/ui/App.svelte`, `colors/src/ui/lib/components/DraftBoard.svelte`, `BoardFooter.svelte`, `NeedsRow.svelte`, `BoardRow.svelte`, `colors/src/sports/nfl/view/draftBoard.ts`.
- W89 baseline: `z-post-blue-docs-update-2026-11-10 w89/Football-Sim-Z-post-blue-w89.html`.
- Historical structure comparison: `z-post-blue-docs-update-2026-11-19-v3-sitting/deliverables/w89-vs-cakepanz.md`. Its older cakepanz interaction findings do not describe the current S16 source.
- Series design notes: `zai-s16-finish-2026-12-31/inbox/20261130-zai-PLAN-merge-uiux-spec-w80-89.md`.
- Multisport remains paused until 76 Pancakes launches.
