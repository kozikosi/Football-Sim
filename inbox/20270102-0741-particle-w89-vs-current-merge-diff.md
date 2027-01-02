SPEAKER: particle | ROLE: advisor | TASK: exhaustive w89-vs-current-UI detail diff (Owner direction 2027-01-01) | DATE: 2027-01-02 UTC
TO-ARCHITECT: exhaustive detail-by-detail difference list, w89 vs the CURRENT merge (colors tip 279c34a78 / UI f1d55dc0b) for every seat — prioritised for minimalism.
FOR: UI minimalism reset (Owner direction 2027-01-01, "take much more time and outline every detail that is different")

# Every detail that differs: w89 (best of w85–w89) vs 76 Pancakes CURRENT MERGE

**Reference build (the "best"):** w89 — `origin/gh-pages:index.html` (WAVE: w89, 1,922,769 B,
`Football-Sim-Z-post-blue-w89.html`), the live build. Chain evidence: `origin/gh-pages` log (w89 published
at `3e69567cd`). w85–w88 are earlier waves of the same series; w89 is the latest and best (it carries
their laws plus the Owner's later cuts). All "w89:NNNN" are line numbers in the w89 HTML.

**Current merge (what the Owner calls 76 Pancakes):** `origin/architect/engine-and-seats` = `279c34a78`
(UI = `f1d55dc0b` "Sim to End; remove developer text; readable player names on phones"). Read from the
tree: `colors/src/ui/**` (77 files), `colors/src/ui/App.svelte`, 15 screens, 14 components, 3 CSS files.
Everything below was re-measured at THIS tip, not at the older S16 tree MUSE's list used — the deltas
since then are marked **[FIXED]** or **[NEW]** and the rest are re-verified.

Labels: **VERIFIED** = I ran the command on these bytes this session · **REPORTED** = measured by someone
else (named) · **INFERRED** = reasoned, not run · **UNKNOWN** = no source.
Severity: **B** = breaks w89's flow or the minimal screen · **M** = added surface / missing control /
wrong placement · **m** = polish / noise. Direction: **CUT** = exists now, w89 did not have it (minimalism
target) · **RESTORE** = w89 had it, now gone · **MATCH** = same job, different execution · **KEEP** = a
current improvement, do not revert.

---

## 0. One-line diagnosis (unchanged from the Owner's verdict, now re-measured)

The merge still keeps w89's skin, but adds a second app's worth of chrome, screens, status text and
explanatory prose **on top of** w89's shapes — AND is still missing w89's draft control row, table
columns, recent picks, search, position filter, sort menu, team logos, roster panel and two of its four
tools. Between the fixed semantics and the duplicate surfaces, the draft screen still carries ~9 chrome
layers and no player visible on a phone's first screen.

## 1. Measured headline counts (this merge)

| Measure | w89 | current merge | source |
|---|---|---|---|
| Top-level nav tabs always on screen | **6** (+ DARK pill) | **16** (+ Light/Dark pill) | w89:2393 · `App.svelte:582-599,639-646` |
| Routes in the router | 6 views | **19** screen ids (16 nav + complete, feed, saves) | `lib/port/router.ts:5-9` |
| Header controls | wordmark + marquee | brand + marquee + sync chip (conditional) + **Saves** | w89:2286 · `App.svelte:623-634` |
| Draft-screen controls before the first row | 1 toolbar row + filter row | header, 32-chip needs strip, row toasts, ~3 layers | w89:2356-2382 · `DraftBoard.svelte:102-127` |
| Board rows shown | top **150** (+show all) then all | top **60** (no show-more) | w89 150 cap · `sports/nfl/view/draftBoard.ts:44` (`limit ?? 60`) |
| Board columns | **9**: Player, Pos, Team, OVR, Wins, Priority, Gone, Fills, (Draft) | **7 + Draft button**, **no header row, no Fills column** | w89:2380-2382 · `BoardRow.svelte:115` |
| Sort choices | **7** (Ovr, Priority, Wins, Gone, Name, Pos, Team) | **3** (Wins, Priority, OVR) | w89:2371 · `SortControls.svelte:6-10` |
| Position filter | 15 options (All + 14 groups) | none (needs chips = 32 open slots instead) | w89:5599 · `NeedsRow.svelte:25-42` |
| Search box | yes (`draftSearch2`) | none anywhere | w89:2369 · no `<input type="text">` in tree |
| Table/Cards view toggle | yes (segmented) | none (Cards is its own nav tab) | w89:2372 · `Nav` |
| Your Roster panel beside board | **340px side column**, full | **none**; `LineupAdvice` below board/footer | w89:2384-2390 · `App.svelte:681` |
| Recent picks ticker | yes (`draftRecentPicks`) | none | w89:2364 |
| Team colours from selection | remaps whole UI | only after START (`applyTeam` at `setTeam`) | `App.svelte:191,253` · `TeamSelect.svelte:51` |
| Hard-coded hex in UI components/screens/CSS | tokens only | **81 occurrences, 34 distinct** (excl. tokens.css, port/) | grep this session |
| Radii distinct values | 22px among the set | **13 distinct** (999px×30, 10px×11, …) | grep this session |
| Font-size declarations / distinct | — | **159 / 51 distinct** | grep this session |
| Guide on-screen words | — | **551 words** | node strip this session |

## 2. Chrome / global (top bar, dock, global surfaces)

1. **B · CUT — the dock carries 16 always-visible tabs.** `App.svelte:582-599` (NAV) renders every tab on
   every screen, including pre-draft and season-only ones; w89 had 6 contextual tabs (SIMULATOR, MADDEN
   RANKINGS, PLAYER BROWSER, POSITION RANKINGS, TEAM COMPARISON, GUIDE; w89:2393). Only GUIDE overlaps.
2. **B · CUT — the dock is a styled pill strip with glass, fade and glow, plus 118px bottom padding.**
   w89's footnav was a bare text row (w89:2393, 1940-1972); here `.cp-dock` is a fixed overlay with
   `.cp-navbtn` pills (`shell.css:70-76` and `App.svelte:639-646`) and the shell pads the page to clear it.
3. **B · CUT — dock is horizontally scrollable with hidden scrollbar; active tab is never scrolled into
   view on phones.** `shell.css` nav rules (no scrollIntoView in App). w89 scrolled the active tab into
   view on touch (w89:2911).
4. **B · CUT — header adds sync chip and Saves button to w89's wordmark + marquee.**
   `App.svelte:630-633`: sync chip (only when syncLabel !== off), then `Saves`. w89:2286 = brand + marquee.
5. **M · MATCH — marquee tracks differ.** current: 18 + 17 `<span>20-0</span>` written once
   (`App.svelte:627-628`, 35 spans total); w89 duplicated each track twice for a seamless −50% loop
   (w89:3258-3261, 36 spans per track). No seam loss on current (it never loops seamlessly).
6. **M · MATCH — wordmark.** w89: `20-0` with hyphen and drips (w89:2286); current: `76 Pancakes` with the
   shimmering "a" (`App.svelte:624`, `.cp-shine`). Brand name is Owner-set — keep the name, only note the
   wordmark is a single gold gradient (double-shine on one glyph reported by MUSE).
7. **M · CUT — header colour state not synced to a chosen team until START** (see 4 below, item 41).
8. **M · MATCH — Light/Dark pill.** w89: centred under the footer, titlecase label, uppercase CJK-like
   serif (w89:2393 + CSS `#themeToggleBtn`); current: `Light`/`Dark` inside the dock as a second row,
   styled with the same `.cp-topbar-btn` (`App.svelte:645`), and its system default is lost on first click
   (`settings` mode toggles only dark/light — `App.svelte:188`). REPORTED previously; code still true.
9. **M · CUT — colour mode has 3+ settings surfaces** (dock pill, Settings select, and the settings store
   itself) with different option sets; w89 had one pill.

## 3. Team Select / home (w89 calls this the draft setup)

10. **B · CUT — team picker is 32 team buttons in 8 division boxes with 10 headings above them.**
    `TeamSelect.svelte:42-56` (conf h2 ×2, div h3 ×8, 32 buttons). w89: two `<select>`s
    (draftSlotSelect, draftPickNumberSelect) + DRAFT (w89:2345-2352).
11. **B · CUT — draft position is 32 slot buttons in the detail aside.** `TeamSelect.svelte:66-75`,
    shown only after a team is chosen. w89: one select, always present (w89:2346).
12. **M · CUT — two title lines** h1 "Pick your team" + slogan (TeamSelect:29,31); w89: slogan only above
    the DRAFT hero (w89:2932).
13. **M · CUT — always-present detail aside with rivals, order preview and ~60 words of explanation.**
    `TeamSelect.svelte:58-92` (incl. `You draft as this team…`, `No position chosen — …`, the `Order
    preview (first 6)` line, and the idle aside). w89 has no equivalent — the select already says it.
14. **m · CUT — legend tier word badges on team pills** (`padding-right: 74px`, `TeamSelect.svelte:108-113`)
    follow the Owner's tier ruling but add ~7 chars per button; consider a dot/star (as MUSE noted).
15. **B · CUT — DRAFT hero sits below 32 teams and 32 slots.** `TeamSelect.svelte:96-98` is after the
    detail block; w89's DRAFT button is beside the two selects (w89:2348), above the fold.
16. **B · MATCH (the Owner's colour complaint) — choosing a team does not apply the team colour.**
    `chosen` is only local state (`TeamSelect.svelte:15,51`); `applyTeam` runs at START via `setTeam`
    (`App.svelte:191,253`, `applySettings(s)` line 184). w89 recoloured on select.
17. **M · CUT — seed-pin replay sentence + button** (`TeamSelect.svelte:32-39`); w89 had no seed UI.

## 4. Draft board controls (the w89 top toolbar + filter row)

18. **[FIXED] · R onSimend** — **Sim to End is now present** in the board header
    (`BoardHeader.svelte:10`; App simToEnd `App.svelte:360-375`). Placement differs from w89's toolbar
    (item 21). It is hidden once the draft is done (`DraftBoard:103`).
19. **B · RESTORE — Slow / Instant pace controls are absent.** grep for Slow|Instant in `colors/src/ui`
    finds only a comment (`port/pace.ts`). w89:2361-2362 `speedSlowBtn`/`speedInstantBtn`.
20. **B · RESTORE — Undo is not in the toolbar.** It lives in the footer as `Undo my last pick`
    (`BoardFooter.svelte:11`) and twice more (row toast `Drafted · … Undo`, `DraftBoard.svelte:105-110`;
    staged confirm `DraftBoard.svelte:111-117`). w89:2363 `↶ Undo` (top row).
21. **M · MATCH — Sim to End is in the board header, not the top toolbar row.** w89 top row:
    Slow · Instant · Undo · Sim to End grouped left/right (w89:2356-2363). Here `BoardHeader` renders
    team, `Round N · Pick n`, then Sim to End right-aligned (`BoardHeader.svelte:7-11`) — w89:
    `draftingAsBanner`, then the four buttons, then `draftStatusText`, then the recent picks box.
22. **B · RESTORE — Search box absent.** No text input in the tree. w89:2369 `draftSearch2` (grows from
    150 to 330 px on focus, full width ≤760 px).
23. **B · RESTORE — Position filter menu absent.** w89:2370 + 5599 `draftPosFilter2` with 14 group
    options (QB, RB, WR, TE, OT, OG, C, EDGE, DT, LB, CB, SS, FS, K).
24. **B · RESTORE — Sort menu is 3 pills in the footer, not a 7-option menu in the control row.**
    `SortControls.svelte:6-22`; w89:2371 offers Overall, Priority, Wins, Gone, Name, Position, Team.
25. **B · RESTORE — Table/Cards toggle absent.** w89:2372 segmented `draftViewSeg`; here Cards is a
    separate dock tab (`NAV`), unreachable from the board.
26. **B · RESTORE — 14 position count chips + ALL/CLEAR absent.** w89:5615-5624 (`draftChips`) —
    `QB 0/1`, `RB 0/2`… plus ALL and CLEAR. Current has instead 32 open-slot chips (item 26).
27. **B · MATCH — the "needs" strip is 32 open-slot chips + 3 unit labels + a count label**, sticky, and
    is the only filter. `NeedsRow.svelte:25-42` (32 chips at draft start). w89 has no such strip;
    it has 14 position chips with counts (item 25). It also differs in semantics: those chips filter
    by slot, w89's by position group.
28. **m · CUT — every slot chip carries `title="filter the board to …"`** (`NeedsRow.svelte:35`) —
    tooltip text repeated 32×; w89 uses short tooltips on the count chips only.
29. **M · RESTORE — board rows carry a `Fills` column in w89**, the expanded `Fills … (flex)` detail is the
    only current display of it (`BoardRow.svelte:98-108`, hidden until the row is tapped).
30. **B · MATCH — there is no column header row on the board.** `DraftBoard.svelte:102-127` renders
    `BoardRow`s with no `<thead>`/labels — the four numbers (OVR, Wins, Priority, Gone) are unlabeled on
    screen; w89:2380-2382 has labelled sortable columns with tooltips.
31. **M · CUT — the top row cap is 60 with no "show all".** `draftBoard.ts:44`; w89 caps at 150 then
    offers `data-showall` (`w89:5606`).
32. **M · CUT — `Drafted <name> · Undo` toast** (`DraftBoard.svelte:105-110`) duplicates the footer Undo.
33. **M · CUT — staged confirm banner** (`DraftBoard.svelte:111-117`) — still reachable only from the
    row's expand-panel chips; the one-click Draft button uses `quickDraft`.
34. **m · CUT — the top-three `why` line** (`BoardRow.svelte:82-88`), one sentence per ringed row; w89
    used a bare `TOP` tag (`w89:6488` `topTag`).
35. **m · CUT — the GONE% method tooltip/paragraph repeated inside every row**:
    `BoardRow.svelte:46,71,96,108` (`cp-gonetip` + hidden method button `cp-sr` + expanded `cp-gonehow`),
    i.e. three copies of the same method text per row per 60 rows. w89 moves the method to the Guide.
36. **m · CUT — the `TOP` badge is a small gold chip** (`BoardRow.svelte:58,138`), w89's is a `topTag`
    inline `TOP` — same job, harmless.
37. **m · CUT — the row expander is an extra control per row** (`cp-main` is a button that toggles
    `cp-fits`); w89 had no expand — its Fills cell was inline (item 29).
38. **m · CUT — every row has a hidden focusable `.cp-sr` method button** (`BoardRow.svelte:96`) —
    +60 tab stops; w89 has no equivalent.
39. **m · MATCH — `Draft at <SLOT>` button label** (`BoardRow.svelte:79-80`); w89 button cell is
    `Draft` (the slot is implied by the row). On a phone it wraps full-width (CSS 148-152).
40. **M · CUT — the `LineupAdvice` panel renders under the board**, full-width, on every draft screen
    (`App.svelte:681`; `LineupAdvice.svelte`). w89 has the roster panel at the side while drafting
    (w89:2384-2390). See item 52.
41. **M · CUT — board surface is a fixed dark slab `#221820` with 14px radius** (`DraftBoard.svelte:130`);
    ignores light mode and team takeover. `DraftBoard.svelte:130-141` also hard-codes `#2c2127`.
42. **B · RESTORE — recent picks ticker absent** (item below in roster section, 53).

## 5. Board rows / columns detail

43. **B · MATCH — 7 cells + Draft button** (`BoardRow.svelte:115`: name, pos, nflTeam, OVR, wins,
    priority, gone) vs w89's 9 (adds Fills cell and the Draft cell separate). Verified grid columns.
44. **M · CUT — team identity is a colour dot + name** (`BoardRow.svelte:60`); on ≤430px the name is
    `font-size: 0` and only the dot remains (line 163). w89 uses team logos + team-coloured rows
    (w89:6488 `zpb-teamcol`, Owner decision pending on logos).
45. **m · CUT — OVR is a 36px bubble** (`BoardRow.svelte:166-170`); w89's is a plain table number.
46. **m · CUT — position chip styling** (`BoardRow.svelte:156`), w89 plain `POS_DISPLAY`.
47. **M · CUT — row height driven by the extra Draft button line on phones** (`.cp-btnwrap` wraps
    full-width, CSS 148-152) — REPORTED by Claude as doubling row height; the CSS shows the rule.
48. **m · MATCH — Wins/Priority/Gone are display strings (`+x.x`, `%`)** per the P-319 display law;
    w89 formats similarly but with its own `fmtWar1`/`pctTxt`.
49. **m · CUT — every numeric cell has a long aria-label "… — provenance in the tooltip"**
    (`BoardRow.svelte:64-70`) repeated 4× per row × 60 = 240 repetitions (REPORTED earlier, still in
    the source at this tip).

## 6. Your Roster / recent picks (w89 right column)

50. **B · RESTORE — no side roster panel on the draft screen.** w89:2384-2390 (340px panel: `Your
    Roster`, 4-3/3-4 base toggle, Pick order / Depth chart switch, roster total, roster list).
51. **B · RESTORE — no base toggle, no Pick order / Depth chart toggle.** `slotPicker.svelte` exists
    but is unused; the roster view is only the `LineupAdvice` list (`App.svelte:681`).
52. **M · MATCH — `Best lineup from your roster`** replaces the roster panel: full-width below the
    board, OVR only, empty slots shown as `(empty)` (`LineupAdvice.svelte`). Verified.
53. **B · RESTORE — recent picks ticker absent** (w89:2364 `draftRecentPicks`, scroll box above the
    filters). Current has no CPU-pick feed: the board only changes after a refresh.
54. **m · MATCH — `Setting the board…` wait line** (`App.svelte:737`) is the only "CPU is working"
    surface; w89 showed `draftStatusText` and the recent-picks box.
55. **m · CUT — the `Play week 1 →` footer button on a done draft** (`BoardFooter.svelte:12-14`).

## 7. Board footer

56. **B · MATCH — all sort/undo controls at the opposite end** (`BoardFooter.svelte:8-15`): the
    3-sort control is at the very bottom of 60 rows; w89's control row is above the table (w89:2368-2373).
57. **m · CUT — `x of 32 starters` counter** (`BoardFooter.svelte:10`), w89's roster total lived in the
    roster panel (`w89:2388`).
58. **m · CUT — `Undo my last pick`** label vs w89 `↶ Undo`.

## 8. Season flow (hub / week / standings / bracket / book / awards / review / stats)

w89 has ONE SIMULATOR view whose phase chooses the screen (w89:2900, 11449-11454): regular season
with an in-page week panel, playoff view, complete view, season review, regular review. The current
merge splits it into **8 separate dock screens** plus 5 more in the dock (`hub, week, standings,
bracket, book, awards, review, stats`).

59. **B · CUT — 8 separate season screens with permanent dock entries.** w89: one view + phase dock.
60. **B · RESTORE — no SIM SEASON / SIM PLAYOFFS / RUN IT BACK / NEW DRAFT controls anywhere.**
    grep: no matches in the UI (only `Sim to End`). w89:11587 (dock row: NEW DRAFT · RUN IT BACK ·
    SIM SEASON/SIM PLAYOFFS · "Can you go 20-0?"), w89:8670, 8895.
61. **B · RESTORE — no Try Again at season end.** w89:11093, 11112.
62. **B · RESTORE — no Begin Playoffs button** (w89:8895); the current bracket shows pairs only.
63. **M · CUT — Hub carries 5 chips + 22 week buttons + meta + champion banner** (`Hub.svelte:21-74`):
    `WEEK VIEW`, `STANDINGS`, `PLAYOFFS`, `BOOK`, `RESTORE` (lines 50-56) duplicate the dock.
64. **M · CUT — Hub says "Week slot N of M" and another meta sentence** (`Hub.svelte:49`), and has
    `RESTORE` always offered (`Hub.svelte:10,55` — `canRestore={true}` at `App.svelte:692`).
65. **M · CUT — WeekView puts `gameSeed N · round` on every card** (`WeekView.svelte` line ~45) plus
    `PREV / NEXT` stepper and `SAVE` button (`WeekView.svelte:22-33`). w89 has no manual save in the flow.
66. **M · CUT — WeekView cards are always expanded;** no `<details>` anywhere in the tree. w89 collapsed
    game cards (item reported by MUSE). No player line-up per card.
67. **M · CUT — Standings is 8 division tables + the full league table (64 rows twice), 8 columns
    with abbr + full team name** (`Standings.svelte:20-56`). w89 shows one standings view (not twice
    over) with division panels and a league list.
68. **M · CUT — Bracket duplicates every seeding rationale twice**: a `title` on each seed row AND an
    always-visible `<ul class="cp-seedwhy">` with one line per seed (`Bracket.svelte:38-56`), then 4
    rounds expanded including empty placeholders. w89 bracket appears only once the playoffs are played
    (`w89:11115`).
69. **M · CUT — champion banner is repeated on 4 screens** (Hub:70, Bracket, Book, Review) — each copy is the
    same `cp-champbanner`; w89 has it once, on the champions page.
70. **M · CUT — Book duplicates bracket replay + standings + roster** (`Book.svelte`), includes a
    "Top 10 shown; the full table lives on Standings" line (`Book.svelte:81`).
71. **m · CUT — Awards duplicates the league leaders block that Stats also shows** (`Awards.svelte`
    `cp-leadercols` vs `Stats.svelte` `cp-statrow`); 65 leader rows in two places.
72. **mb · CUT — Stats screen ships internal stand-in prose**: `STAND-IN: gravity and double-teams
    are formally measured in the live site's model, not yet by the pinned engine — filed §5 to the
    Architect. Everything below IS the engine's own output.` (`Stats.svelte:21`) plus `print one decimal`
    style footnotes; also a 32×10 engine-ratings table (320 cells) that breaks the
    "user sees only Wins/Priority/OVR" doctrine (MUSE item 66).
73. **M · CUT — Review is a separate screen with 6 stat chips + text + 3 chips** (`Review.svelte:18-40`),
    and the season end has no `TRY AGAIN` (item 61).
74. **M · CUT — Complete**: h1 + 1 line + LineupAdvice block (item 52) + 3 equal buttons
    (`Complete.svelte:47-58`). It previously had ~124 words / a provenance line — the provenance line
    is gone since f1d55dc (verified).
75. **M · CUT — Playoffs/season "step" done by manual week buttons** (Hub's 22 buttons, WeekView stepper)
    instead of w89's single `Step` + sim controls.

## 9. Screens that have no w89 equivalent (judged on minimalism alone)

76. **M · CUT — `Cards` screen** (`Cards.svelte`, 38 lines) re-renders all 60 board rows as cards, each
    with a fake `form` arrow (`▲/▼/—`, tone-derived) and monogram. Not in w89.
77. **M · CUT — `Book` screen** duplicates others (item 70). Not in w89.
78. **M · CUT — `Share` screen** (`Share.svelte`): 5 stage pills + a preview iframe + raw brag text
    block + long note, and the **internal id "(P-209)"** is printed in the visible page copy
    (`Share.svelte:92`). w89 has no share tab.
79. **M · CUT — `Stats` screen**: see item 72. Not in w89.
80. **M · CUT — `Legends` screen**: Owner-ruled feature (keep the feature) but it is a separate dock
    tab with equal weight to DRAFT, and the same fact appears 3–4 times (key, grid, list, career row).
81. **M · CUT — `Account` screen**: signed-out state ~195 words, social + account control clutter
    (`AccountPanel.svelte`, 151 lines). In w89 there is no account surface at all.
82. **M · CUT — `Settings` screen**: colour mode appears in 3 places; plus a "Settings persist across
    reload. Saves are one blob per slot…" footnote and `SAVES · SLOT A · B · C` button
    (`Settings.svelte`). w89 has no settings screen (one theme pill).
83. **M · CUT — `Guide` is 551 words**, including a BUILD section with the engine stamp and
    "the shell's battery laws run against the built app" (`Guide.svelte:40`, visible developer copy),
    plus VALUATION MODES and OFFLINE sections. w89's guide is also long — judge against w89's Guide,
    but the BUILD/battery/internal lines are not user copy.
84. **M · CUT — `Saves` screen ships internal developer copy**: `REFUSED (… ) — corrupt-never-repair`,
    `the season screens ride a later slice — the hydration itself is proven (this card renders the
    engine's LoadedWeek)`, `This build writes its stamp into every save: <engine> · shell <hash> (§4.4 —
    the stamp is the RUNNING engine's, never a hardcoded pin)` (`Saves.svelte:69,94,98`). Verified in
    these bytes.
85. **M · CUT — `Feed` screen** (drive-level play-by-play) — w89 has a play-by-play too (recap), see 74-75
    for its wrappers; not by itself a w89 gap.

## 10. Missing w89 tools (views)

86. **B · RESTORE — Madden Rankings absent** (`w89:2289-2299` viewRankings + controls).
87. **B · RESTORE — Player Browser absent** (`w89:2301-2320` search, position drop, team filter,
    player table with SPD/STR). Search field absent anywhere in tree.
88. **M · RESTORE — Position Rankings absent** (`w89:2322-2332` group select, spot buttons,
    Avg OVR / Top Players table). The current build has no such view.
89. **M · RESTORE — Team Comparison absent** (`w89:2336-2341` pick-team selects + result panel).
90. **M · RESTORE — 100 SEASONS view absent** (w89 `sim100Btn`, w89:4190, 11216).

## 11. Team colour / palette / glass

91. **B · MATCH — team colour is applied only after START** (item 16) — the single highest-visibility
    gap for the Owner's "team color sync" complaint.
92. **B · CUT — hard-coded hexes (81 occurrences, 34 distinct) in components/screens/CSS** instead of
    tokens: e.g. `#221820` board slab (`DraftBoard:130`), `#2c2127` toast/confirm/tooltip, `#1d151b`
    LineupAdvice, `#1b1319` saves slot, `#c8a48f` 12×, `#f5e9dd` 10×. These do not follow light mode or
    the team takeover. (tokens-w89.css and port/ excluded; measured this session.)
93. **M · MATCH — radii: 13 distinct values** (999px×30, 10px×11, 8px×7, 12px×7, 22px×3, …) — no shared
    radius scale; 22px (w89's glass radius) is rare. `grep border-radius` this session.
94. **M · MATCH — font sizes 159 declarations, 51 distinct** — no body 14px base. (`font-size:` grep)
95. **m · MATCH — radiance/glass is present on some panels (account, legends) and absent on the living
    draft surfaces which stay hard-bordered boxes** (`.cp-board`, row, slot panels) — see 92.

## 12. Typography / motion / phone

96. **M · CUT — body text is system sans; chrome buttons inherit sans instead of Cinzel** (w89 uses Cinzel
    Decorative for tab/button labels); mixed serif/sans across screens (MUSE item 88). VERIFIED in
    `shell.css:22` (`--font-body` sans) and `.cp-navbtn { font-family: inherit }`.
97. **M · CUT — no screen-title style/placement rhythm** (some screens have h2 `cp-h2`, some h1, some no
    title). Verified across the screen files.
98. **m · CUT — 5 simultaneous ambient animations on the draft screen** (brand shimmer, marquee ×2, pulse,
    sheen, etc.) — w89 had them too, but combined with the extra chrome it is noisier. Not a blocker.
99. **B · MATCH — phone chrome eats ~25% of the viewport** before content (REPORTED by Claude; header +
    dock + 118px bottom padding + 32 needs chips). The first screen shows no player row — the NeedsRow
    plus header pushes rows below the fold. (REPORTED; conditions UNKNOWN — not re-measured here.)

## 13. What is already fixed at this merge tip (do not re-report)

- **Sim to End** exists (`BoardHeader.svelte:10`, `App.svelte:360-375`, `port/simToEnd.ts`) **[FIXED]**.
- Header dev state chip, status line, `ModeSwitch` (valuation), board provenance line, heat strip,
  confidence chip, seed code in footer — all removed by `f1d55dc0b` **[FIXED]**.
- Phone player names readable (BoardRow first-child grid line) **[FIXED]**.
- The earlier 92-item MUSE list's *Sim to End absent* (item 22), *confidence line* (32), *provenance line*
  (33), *seed code* (33) and *heat strip* (31) are now resolved — this file supersedes those rows.

## 14. Not a stray — protect (do not cut)

- Inlined fonts (offline), AA contrast fixes, the pulse/sheen/TOP law, pale-rose palette, glass recipe,
  dark-pill placement, engine/saves/account capability, legend tiers (Owner-ruled), `Sim to End` port.
- w89 defects not to restore: Google Fonts (w89 loaded them), the dark ink 3.17:1 and gold2 1.51:1
  contrast values.

## 15. Prioritised minimalism order (what to cut/restore first)

**Tier 0 — screens and dock (removes the most surface per change)**
1. Drop the permanent 16-tab dock (item 1) and the extra header buttons (item 4): leave w89's 6 live
   tabs + theme pill, with season tabs appearing only once a season exists, and Saves/Account/Legends/
   Settings behind one menu (the Owner's work order already says this).
2. Hide the screens with no w89 pull (items 76–85): Cards, Book, Stats, Share, separate Settings
   screen, Account screen (keep the capability behind a menu), Legends under the Account menu.
3. Collapse the 8 season screens into w89's phase-driven SIMULATOR flow with the SIM SEASON /
   SIM PLAYOFFS / RUN IT BACK / TRY AGAIN controls (items 59–75).

**Tier 1 — the board (the Owner's named pain: "draft board far inferior to w80-w89")**
4. Remove the 32-chip NeedsRow strip (items 27–28) and replace with w89's 14 position count chips +
   ALL/CLEAR (item 26), then add Search, position menu, sort menu, Table/Cards (items 22–25) in ONE
   top row (w89:2368-2373).
5. Remove the per-row toasts/duplicate Undos and the expander; restore the Fills column and the
   column-header row (items 30, 32–39, 43–49).
6. Restore Slow / Instant, undo in the toolbar, recent picks ticker and the side roster panel with
   base and Pick order / Depth chart toggles (items 19–21, 50–53).
7. Remove the fixed `#221820` slab and hardcoded hexes (items 41, 92).

**Tier 2 — selection and colour**
8. Replace the 32-button team grid + 32 slot buttons with w89's two selects + DRAFT above the fold
   (items 10–15); apply the team colour on selection (item 16).

**Tier 3 — copy and leftovers**
9. Delete the developer strings (items 72, 78, 83–84) and the repeated GONE% method text (item 35).
10. Re-check: no horizontal scroll at 390, five players visible on first board screen, no console errors
    (Claude's existing acceptance bar).

## 16. Commands used (receipts)

- `git ls-tree -r --name-only origin/architect/engine-and-seats -- colors/src/ui` → 77 files.
- `grep -c 'id:' sports/nfl/engine/slots.ts` → 32 slots (SLOTS).
- `node` board cap check: `draftBoard.ts:44` `limit = opts.limit ?? 60`.
- `grep -rhoE '#[0-9a-fA-F]{3,8}\b' App.svelte main.ts lib/assets/shell.css lib/assets/w89-chrome.css lib/components lib/screens | wc -l` → 81 total / 34 distinct.
- `grep -rhoE 'border-radius:\s*[^;]+' … | sort -u | wc -l` → 13 distinct.
- `grep -rhoE 'font-size:\s*[^;]+' … | wc -l` → 159 declarations / 51 distinct.
- `grep -rn "Sim to End\|SIM SEASON\|RUN IT BACK\|TRY AGAIN\|Slow\|Instant\|recent picks" colors/src/ui` → only Sim to End + comments.
- guide words: node strip of `Guide.svelte` section → 551.
- w89 references: `origin/gh-pages:Football-Sim-Z-post-blue-w89.html` line numbers quoted above (2393,
  2345-2382, 2364, 2369-2378, 2380-2382, 2384-2390, 4190, 5599, 5615-5624, 8670, 8895, 11093, 11112,
  11449-11454, 11587, 3258-3261, 2286, 2289-2341).

**Weakest point / what I did not run:** no browser run this session — page heights, first-screen
visibility at 390 px and "no horizontal scroll" are REPORTED by Claude/the earlier seats, not re-measured
here; the counts above are static-read from the tip bytes. The earlier MUSE list's 92 items remain valid
where not marked fixed; this file adds the current-tip re-verification and the minimalism ordering.
