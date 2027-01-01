# 76 Pancakes UI recovery plan: detailed W80–W89 gap review

**Companion to:** Architect draft `claude/ui-plan-2027-01-01.md`, commit `b448670b998b260e2295cf82f86faeeef028ac5f`.  
**Purpose:** make the plan actionable and show where the current Colors/Svelte interface loses the strongest ideas in the W80–W89 series. This is a separate advisory document; it does not replace Claude’s plan or approve implementation.

## 1. Design direction

Use the mature W89 experience as the visual and interaction reference, while keeping the current Colors engine, Svelte application, save model, offline behavior, account work, and accessibility improvements. Rebuild the interface around the player’s task, then place advanced tools where players can find them without making every tool permanent chrome.

The goal is not “make every page short.” W89 had a distinctive visual identity, team-color takeover, useful motion, and several real player tools. The goal is to make the current experience feel as composed as W89: one obvious next action, a compact first screen, a small number of persistent destinations, and detail available at the moment it helps.

Multisport remains paused until 76 Pancakes fully launches.

## 2. Evidence and comparison limits

- **OWNER-REPORTED:** the first play felt cluttered and inferior to W80–W89; the player could not find how to simulate the draft to completion; the board, footers, team colors, and copy need major work.
- **REPORTED by the Architect:** the dev-server comparison at 1280 px and 390 px found no Sim to End, Slow/Instant controls, recent-picks ticker, search, or board logos; about 4,500 px of draft page at desktop and 7,300 px on phone versus about 1,600/2,600 px for W89; no player visible on the first phone screen; duplicated needs strips; developer-facing copy; and 19 bottom tabs plus a Dark button. The raw screenshots were not available in this review, so these measurements remain reported.
- **INFERRED from tracked source at Architect commit `5ae9cb089d0f4cef73729cbb325c8e1f01532791`:** `App.svelte` renders 16 fixed navigation destinations; `BoardFooter.svelte` has no Sim to End control and only offers “Play week 1” after the draft is done; `draftBoard.ts` limits the board to 60 rows by default; `DraftBoard.svelte` has a needs row, heat strip, confidence line, table, and a separate LineupAdvice surface; `BoardRow.svelte` already has a direct, one-click “Draft at [slot]” button. The 19-control screenshot count and the 16-entry tracked nav may describe different dev-server states or different counting rules. Reconcile them before using a final count.
- **REFERENCE READ:** W89’s actual HTML and the existing W89/cakepanz structural review show six primary destinations plus a separate theme toggle, explicit Slow/Instant/Sim to End controls, a recent-picks list, search, position filters, a dense player table, and team-aware styling. W89 is a cumulative endpoint for many prior waves. W80–W84 are not all independently re-rendered in this review; the comparison below uses W89’s surviving system and the archived wave notes, rather than claiming ten fresh visual audits.

## 3. Where the current experience strays from W80–W89

| Area | Strong W80–W89 pattern, clearest in W89 | Current Colors gap | Direction |
|---|---|---|---|
| Draft completion | Explicit **Slow**, **Instant**, and **Sim to End** controls. The player can watch picks or finish immediately. | No Sim to End control. The player can reach completion only by making the required picks one by one. This is a core journey failure. | Restore the three-door progression model. Make the default and consequences clear; retain a visible progress count and a clear completion handoff. |
| First phone screen | The live draft starts with its team/pick context and board controls, then puts players in reach. W89’s reference measurement had ten rows visible at 1180×900. | Architect reports that no player is visible at the first phone screen and that the draft page is much taller. | Put team, round/pick, progress, core filters, and at least the first player row within the first phone viewport. Defer help, secondary panels, and technical explanation. |
| Needs and filters | One compact strip of 14 position filters with counts; filtering helps scan rather than repeating the roster in two full-width strips. | Architect reports two strips of roughly 32 chips each. The tracked Svelte board also renders a 32-slot needs surface plus heat/confidence and advice surfaces. | Use one compact position-filter row with counts. Keep exact open roster slots in a compact roster panel or menu; do not turn all 32 slots into persistent chip rows. |
| Board density | A compact table presents player, position, team, OVR, Wins, Priority, Gone, Fills, and a row-level action. W89 shows 151 rows by default and offers “Show all 1148 players.” | Current tracked board presents a 60-row window by default and surrounds it with extra above-table blocks. | Restore a compact, searchable table and make the result window intentional. Keep exact slot fit and a clear Draft action in each row. Avoid making a long stack of explanatory panels the price of using the board. |
| Player discovery | Quiet search, sortable columns, team filtering, position filters, recent picks, and clear “Draft” actions. | Architect reports search, logos, and recent picks missing. The current source keeps sorting and pick explanations, but lacks the W89 recent-pick context. | Restore search and recent picks first. Audit each old tool by capability before declaring it absent; a renamed or embedded version still counts if players can find it. |
| Persistent navigation | Six primary tabs: Simulator, Madden Rankings, Player Browser, Position Rankings, Team Comparison, Guide; theme switch is separate. On phones, the active tab can be reached without dragging the page. | The new app puts 16 tracked routes in the always-visible dock; the Architect reports 19 controls in the running build. A second board footer and a busy header add more persistent chrome. | Use six or fewer primary destinations at once. Group secondary screens by task and put account, save, settings, and theme actions in one compact menu or contextual surface. Keep the precise mapping open until the route inventory is complete. |
| Team identity | W89’s `data-zpbteam` takeover remaps accent, action, border, and selected-state tokens for the chosen team while preserving neutral surfaces and contrast. The selected identity follows the player across screens. | Architect reports that selecting Kansas City leaves the team button gold and the board maroon on a pink page. The Svelte tree contains W89 token machinery, so the visible state is failing to carry the intended selection through the shell. | Trace Team Select → board → recap → season. Apply the selected team’s palette consistently to accents and actions, keep neutral backgrounds/text stable, and test all 32 teams in light and dark modes. |
| Copy and explanation | W89 keeps the main screen terse and moves definitions into Guide/tooltips. Short labels do the work; the interface avoids exposing implementation notes. | Architect reports visible “INTERIM … awaiting rawSort,” “the label travels with the numbers,” and a draft code. The current App source also puts the valuation-mode explanation immediately above the board. | Remove developer language and incidental provenance text from the player path. Explain model concepts only when requested. Keep one short status sentence where state changes need reassurance. |
| Visual hierarchy | The rose/gold palette, Cinzel display type, glass panels, team takeover, and purposeful motion make the interface recognizable without turning every element into a panel. Reduced motion preserves information. | The current app combines a marquee, boot-origin chip, sync chip, status, value controls, saves, many dock routes, sticky needs, heat, confidence, and row-level detail before the board feels primary. The result competes with the task. | Retain the W89 identity and motion selectively. Use fewer containers and accents; make the board the dominant surface. Keep reduced-motion and readable neutral ink behavior. |
| Supporting tools | W89 exposed Madden Rankings, Player Browser, Position Rankings, and Team Comparison as clear destinations. | The Architect reports those names were not found in the new build. A name search alone does not prove the capabilities are absent. | Inventory actual routes and actions. Restore the highest-value player research and comparison capabilities, or document where the equivalent now lives before cutting old destinations. |
| Finish state | W89’s simulator gives the player a deliberate finish and then routes into review/season actions. | Current flow hides the completion action until all starters are filled, then uses “Play week 1” in the board footer and a separate Complete screen. | Present a distinct Draft Complete state with one primary next action and compact review/season alternatives. Do not leave “Play week 1” as the first indication that the draft is over. |

### A useful correction to stale comparisons

Some older comparisons measured the November cakepanz-4 build, not today’s S16-merged Colors source. That older build used an expand → choose slot → confirm path and showed all rows with rounded ties highlighted. The current tracked Svelte source has already restored a direct one-click “Draft at [slot]” row action. Preserve that improvement; do not file the old three-interaction flow as a current defect. Recheck suggestion-ring behavior against current raw values and keep its reason concise.

## 4. Revised work order

### Phase 0 — Pin the comparison state

Before changing layout, record the exact current build/source ref and the exact W89 file used. Capture the same team (Kansas City), draft position, theme, and viewport in both versions at desktop and phone size. Re-measure page height, first visible player row, nav/control count, needs/filter count, and full-draft path.

**Exit:** a short evidence sheet has screenshot names, viewport dimensions, build refs, and which facts are directly observed versus reported. If the current localhost build differs from tracked source, record that rather than mixing them.

### Phase 1 — Restore the end-to-end draft control

Add the W89-style Slow / Instant / Sim to End controls to the active draft. The control must be visible without scrolling, and its label must say whether it finishes the entire draft or only simulates CPU picks. The existing engine already auto-advances CPU picks between user turns; the missing behavior is an explicit way to finish the whole draft, including the player-team picks, using the established recommendation policy.

Show simple progress (round/pick and starters filled), make slow mode visibly active, and ensure the complete action ends at the Draft Complete/season handoff. Decide whether “Sim to End” can be stopped or undone during the run and describe that behavior before implementation.

**Exit checks:** a first-time player can find manual drafting and full simulation unaided; slow and instant produce the same completed draft state; reload/save behavior remains intact; the transition to the season is unmistakable.

### Phase 2 — Recompose the draft board

Build the board in this order:

1. Compact team identity, round/pick, and next-pick context.
2. Slow / Instant / Sim to End controls.
3. Recent picks in a bounded rail or collapsible history.
4. Search, sort, and one 14-position filter strip with counts.
5. Compact player table with row action, team identity, and only the values needed for the next pick.
6. A compact roster/formation panel for exact open starter slots and depth-chart review.

Keep the current one-click row action and slot-specific “Draft at …” wording. Let the row action carry the user’s team accent. Put long “why,” gone-odds method, flex details, and lineup advice behind a deliberate reveal. Do not show both a 32-chip needs strip and a second 32-chip advice strip as persistent board chrome.

**Exit checks:** first player row and primary action appear in the first phone viewport; the board fits without page-wide horizontal scrolling; search and filters stay reachable; the player can distinguish model suggestion, selected row, and the actual Draft action without relying on color alone.

### Phase 3 — Restore the W89 chrome and color behavior

Reduce persistent navigation to six or fewer primary destinations. Map the 16+ current screens into a compact hierarchy without deleting capabilities silently. Place saves/account/theme/settings in one low-noise global menu or well-defined contextual route. Keep the main header to brand, team/context, and only the state needed now; remove repeated status claims and decorative elements that crowd the board.

Trace selected team identity through all main surfaces. Reuse the existing W89 token system where it is working, repair the missing state application, and preserve neutral page/panel colors and tested contrast. A team accent should signal selected franchise; warning/error/success colors must remain distinct from team identity.

**Exit checks:** no more than six primary nav items are visible at once; phone users can reach every screen; the selected team’s identity is visible from Team Select through season screens; both light and dark modes remain legible.

### Phase 4 — Copy and supporting tools

Remove internal phrases and compress repeated instructions. Keep explanatory definitions in the Guide or in a small “Why?” disclosure. Reconcile Madden Rankings, Player Browser, Position Rankings, and Team Comparison against the new route map; restore or explicitly account for each capability.

The Owner’s decision about exposing Model Value / Game balance / Owner preset remains open in the current Architect handoff. Treat hiding these behind an advanced control as a proposal, not an approved removal.

**Exit checks:** no developer/debug vocabulary appears in the player-facing draft; every visible control has a clear user job; old tool capabilities have an explicit keep, move, or remove decision.

### Phase 5 — Team Select and season surfaces

Apply the same hierarchy and team-color behavior to Team Select, Complete, Hub, week, standings, bracket, awards, book, Legends, and account. Each screen needs one primary next action and a clear way back to the active journey. The detailed Owner list can be folded in as it arrives; do not let those future details block the draft repair.

**Exit checks:** no screen repeats the full navigation and multiple status panels; the player understands where the season stands and what happens next; account and offline states do not claim unsynced results are safely on another device.

### Phase 6 — Side-by-side acceptance and launch gate

For each slice, compare the same state at 1280×900 and 390×844 against W89. Include the first-load team state, pick 14, draft completion, and the first season screen. Check reduced motion, keyboard operation, screen-reader labels, text zoom, and save recovery as part of the current app—not by copying W89’s older implementation.

**Launch gate:** a first-time player can make a pick or finish the draft instantly, see why the draft is complete, and enter the season; the phone view shows the board immediately; the selected team colors carry through; the primary navigation is calm; no internal wording is visible; and the engine/save/account behavior remains intact.

## 5. Decisions and ownership

- **Keep the Architect’s plan as the source plan.** This companion adds comparison detail; it does not change the Architect’s ownership of product source or ask Z.ai to edit it.
- **Overlapping Z.ai work:** the Architect draft proposes holding the follow-up prompt and assigning UI ownership. That is a routing/priority decision, not silently settled by this companion. Keep the prompt and its earlier versions intact; any change to that route should be explicit.
- **Logos:** use the W89 logo treatment only after the Owner settles public-use/provenance. Until then, team abbreviations and names can preserve the table hierarchy.
- **Model controls:** keep the current Owner decision open; do not remove a control as if the plan already had approval.
- **Multisport:** out of scope until 76 Pancakes launches.

## 6. References

- Architect plan: `claude/ui-plan-2027-01-01.md`, commit `b448670b998b260e2295cf82f86faeeef028ac5f`.
- Current tracked app source examined: Architect commit `5ae9cb089d0f4cef73729cbb325c8e1f01532791`; key files `colors/src/ui/App.svelte`, `colors/src/ui/lib/components/DraftBoard.svelte`, `BoardFooter.svelte`, `NeedsRow.svelte`, `BoardRow.svelte`, and `colors/src/sports/nfl/view/draftBoard.ts`.
- W89 reference: `z-post-blue-docs-update-2026-11-10 w89/Football-Sim-Z-post-blue-w89.html`.
- Existing structural review: `z-post-blue-docs-update-2026-11-19-v3-sitting/deliverables/w89-vs-cakepanz.md` (its cakepanz comparison is an earlier build, not the current S16 merge).
- Series design spec: `zai-s16-finish-2026-12-31/inbox/20261130-zai-PLAN-merge-uiux-spec-w80-89.md` (plan/design reference, not a current visual measurement).
- No screenshot/browser review was conducted in this GPT session. The computer-use tool could not access Brave, and the in-app browser had no tabs. The live measurements above are therefore attributed to the Architect report.
