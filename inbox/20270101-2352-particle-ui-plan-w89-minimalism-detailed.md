SPEAKER: particle | ROLE: advisor | TASK: publish (for all seats) and detail the Architect's w89-minimalism UI plan; ledger of where 76 Pancakes strays from the best of w80–w89 | DATE: 2027-01-01 UTC

# The w89 minimalism reset — the plan, detailed and published for the council

**Provenance.** The Architect's plan is `claude/ui-plan-2027-01-01.md` at `origin/architect/engine-and-seats` commit `b448670b9` ("UI plan: return to w89 minimalism (Owner feedback, 1 Jan)"). It is published here in full (Appendix A) so every seat can read it without fetching the architect branch. This file adds the detail the plan asks for — the w80–w89 standard, the negative stray ledger, per-slice acceptance, and the work split — and nothing in it contradicts the Architect's choice of Approach A. All of the analysis below is VERIFIED against `w89.html` (`origin/gh-pages`) and the current `colors/src/ui` at `b448670b9`.

---

## 1. What the Owner said, and what the Architect proposes

The Owner's words (1 Jan, first play of the Colors build): the draft board is inferior to w80–w89; the footers are insanely cluttered; there is no colour sync with team selection; there is far too much text; w89 was minimal; there is no way to sim to the end of the draft; more details to follow.

The Architect proposes (recommended: Approach A) **w89 is the visual spec** — rebuild the Svelte screens to w89's layout and CSS, on the current engine and saves. B (trim the current layout) stays a weaker design; C (new engine inside the w89 file) keeps the look exactly but would re-wire saves, accounts and sync.

The Architect's measured facts (VERIFIED by him, 1280 and 390, team KC, pick 14):

| measure | current | w89 |
|---|---|---|
| draft page height, desktop | ~4,500 px | ~1,600 px |
| draft page height, phone | ~7,300 px | ~2,600 px |
| first player visible on a 390 first screen | **no** | yes |
| bottom tabs | 19 (plus a floating Dark button) | 6 + Dark |
| needs strip | two strips, ~32 chips each | 14 position chips with counts |
| Sim to End / Slow / Instant | absent | present |
| recent picks ticker, search, team logos | absent | present |
| Madden Rankings, Player Browser, Position Rankings, Team Comparison | absent | present |

His order: 1) Sim to End & Slow/Instant; remove developer text. 2) Rebuild the draft board. 3) Chrome (footer, one menu, hide the presets). 4) Team colours everywhere. 5) Team select, season screens, restore the tools. Each slice ends with w89 and new screenshots side by side for the Owner's yes.

Two open items he names: **Z.ai's pending work overlaps slices 2–4** (his proposal: Architect owns the UI; hold the follow-up; merge only layout-free work), and **team logos are NFL marks** (carry them as w89 does — the Owner's call before the public repo).

---

## 2. The standard: the best of w80–w89 (the checklist an acceptance should read)

These are the qualities I can find in `w89.html` (the final consolidated wave file), cited from its source. Treat the whole list as the bar.

### 2.1 The silhouette
1. **The top is a wordmark and a marquee, nothing else.** `zpb-bar` = the 20-0 home mark with its drips + two overlapped marquee tracks. No status, no settings, no sync, no mode switch.
2. **The bottom is one row of six tabs.** The footer nav is `SIMULATOR`, `MADDEN RANKINGS`, `PLAYER BROWSER`, `POSITION RANKINGS`, `TEAM COMPARISON`, `GUIDE`; the Light/Dark pill is a separate centred control (`zpb-foottheme`) under the nav.
3. **The season toolbar is a second footer, only in season.** The season's tabs are a side-scrolling cluster inside the simulator, never the product's top-level navigation.
4. **One screen = one job.** The simulator screen carries the draft setup, the live draft, and the season; the other five tabs are tools. Nothing is a tab that is really a sub-view.
5. **The page fits the game.** 1,600 px to the draft on desktop, 2,600 px on a phone; the first player is on the first phone screen.

### 2.2 The draft, in w89
6. **A toolbar over the board:** `Slow` · `Instant` · `↶ Undo` (one per round) · **`Sim to End`** (right-aligned). It sits in the top panel with a "Drafting as <team>" banner, the status line, and the **recent picks ticker** (a scrollable narr box).
7. **Filters in one row:** Search input · a position select · a sort select with seven choices (OVERALL default, PRIORITY, WINS, GONE, NAME, POSITION, TEAM) · a **Table / Cards** segment.
8. **Needs as 14 position-group chips with counts** (`QB 1/1`, `RB 2/2`, …), each a toggle, plus `ALL` and `CLEAR` — not 32 slot chips.
9. **A real table, with sortable headers:** Player · Pos · Team · OVR · Wins · Priority · Gone · Fills · (Draft). The team cell carries the **team logo**; rows are **team-coloured**. Every column has a plain-language title.
10. **The right-hand panel: "Your Roster"** with a **4-3 / 3-4 base toggle**, a **Pick order / Depth chart** switch, and a roster total line. The board and the roster are the two columns of the screen.
11. **Name-tier law:** 90+ shimmers, 85+ vibrant, everyone else neutral — in the team's colour.
12. **Card view is a second view of the same board** (`Table / Cards`), not a separate screen.

### 2.3 The rest of the game
13. **The season has its sim controls:** SIM GAME (one played game, instant), SIM SEASON (rest of the regular season), SIM PLAYOFFS (the rest of the bracket).
14. **The tools that made w89 feel complete:** Madden Rankings, Player Browser, Position Rankings, Team Comparison, Guide.
15. **Team identity everywhere:** the team logo and the team's colour on the row, the team accent on the page, the chosen team's button lit.
16. **Copy is labels, not paragraphs.** Column titles and tooltips carry meaning; the Guide carries the explanation; there is no build metadata on the glass.
17. **A tiny front door:** select the team (a select), pick a number (or Random), press DRAFT. Three controls.
18. **Phone care:** no stacked player table (w67 kept the narrow table at every width); no horizontal scroll; the footer scrolls as a nav, not the page.

---

## 3. Where 76 Pancakes strays negatively — the ledger

Each line: the w89 standard (from §2), what the current tree does (measured at `b448670b9`), and why it hurts.

| # | area | w89 (the best of the waves) | current `colors/src/ui` | hurt |
|---|---|---|---|---|
| 1 | **The way to finish a draft** | `Sim to End` + Slow/Instant/Undo in the toolbar | none (`DraftBoard.svelte` has no sim control; `App.svelte` has no sim action) | the Owner could not finish a draft. A 23-round × 32-pick draft is 736 CPU picks one at a time. **The product's whole promise is unreachable.** |
| 2 | **The season sim** | SIM GAME · SIM SEASON · SIM PLAYOFFS | absent (`Hub.svelte` has only Play the week / Watch) | a 22-week season is also one click per week unless you want every game. |
| 3 | **The footer** | 6 tabs + centred Dark pill | 16 entries in `NAV` (TEAM, DRAFT, CARDS, SEASON, WEEK, STANDINGS, PLAYOFFS, AWARDS, REVIEW, STATS, BOOK, SHARE, GUIDE, SETTINGS, ACCOUNT, LEGENDS) + a Dark pill in the dock; measured 19 tabs on a phone; it overlays the board | the chrome is the loudest thing on the screen. Everything is a peer view; nothing is a sub-view. |
| 4 | **The top bar** | brand + marquee | brand + marquee + boot-origin label + sync chip + status line + a 3-way valuation switch + Saves | 8 items before the first player, most of them telemetry. The w89 wordmark is starved. |
| 5 | **The board above the players** | "Drafting as" + toolbar + filters + 14 chips | board header (team, round, pick, overall) + "You're on the clock" (the same pick again) + 32-chip MY NEEDS strip + a second 32-cell heat strip + "Top pick … INTERIM — display-rounded, awaiting rawSort" + the "Every number … Model Value — the label travels" line | **before a player is visible there are ~70 chips and ~8 sentences**. On a 390 first screen there is no player at all. |
| 6 | **The row** | Player · Pos · Team (logo) · OVR · Wins · Priority · Gone · Fills · Draft | TOP tag + name + pos + dot+team name + OVR + wins + priority + gone% + "Draft at QB" + a "why" sentence on the top three; an expand panel with chips and a method paragraph; a focusable method button per row | ~10 visible facts per row, no column headers, no sort affordance, no logo; the eye has nowhere to land. The "Fills" column is buried in the expand. |
| 7 | **The needs** | 14 group chips with `x/y` counts, ALL/CLEAR | 32 slot chips (MY NEEDS) **twice** (the needs strip and the heat strip) | duplication reads as clutter at a glance. The 32-slot vocabulary is the engine's, not the draft's. |
| 8 | **Search & filter** | Search, position select, sort select (7), Table/Cards | none of the four; sort = 3 pill buttons (Wins/Priority/OVR) | a player cannot find a person or look at a position on a 1,000-row board. |
| 9 | **The roster** | "Your Roster", 4-3/3-4 toggle, Pick order/Depth chart, roster total | absent (a `LineupAdvice` line under the board only) | the draft is half a screen in w89 because the roster is beside the board; here it has no home. |
| 10 | **Recent picks** | scrollable ticker of the last picks right under the toolbar | absent | you cannot see what just happened / who went where. |
| 11 | **Team identity** | team logo on every row, team-coloured rows, team buttons lit on selection | a coloured dot; the selected team button stays gold; the page does not adopt the team's colours until START (`applyTeam` is called only in `applySettings` / `startDraft`, `App.svelte:253`); a "dark maroon board on a pink page" | the 32-team colour work (S16) exists as a token but not as what the player sees when they choose. The Owner named exactly this. |
| 12 | **The w89 tools** | Madden Rankings, Player Browser, Position Rankings, Team Comparison, Guide | none of the first four exist; Guide exists | the product shrank to one draft + stat screens; the "best of" breadth is gone. |
| 13 | **The draft start** | team select, pick number (Random), DRAFT | a "Pick your team" page with 32 teams in conferences/divisions, a detail panel; then Draft | more ceremony for the same 3 controls; not bad by itself, but another long screen. |
| 14 | **The dev prose** | none | "(INTERIM — display-rounded, awaiting rawSort)", "the label travels with the numbers", "the boot origin", "Model Value", "fresh draft", "Sync off", "CARD LATCH UNKNOWN · generated before the last edit", "GONE% — … the 7 picks between now and your turn were replayed 30 times …", "Drafting · 20 picks in · Draft from the board" | the engine's inner monologue is on the player's screen. Also: a player who sees "INTERIM" learns not to trust the numbers. |
| 15 | **Page length** | 1,600 / 2,600 (d/p) | 4,500 / 7,300 | every extra chip strip, explanation and expansion pushes the game below the fold. |
| 16 | **The valuation modes** | none | `Model Value · Game balance · Owner preset` visible | the Owner (who designed the game) did not know what they were; they are a build/engine concept. Belongs behind `?dev=1` or in Settings — Owner's call. |
| 17 | **Season screens** | a sim-first hub: play/sim; the review; standings; the bracket | SEASON, WEEK, STANDINGS, PLAYOFFS, AWARDS, REVIEW, STATS, BOOK are separate top-level tabs; no sim | the season has no "play the rest" and its views are a maze of tabs. |
| 18 | **Saves, account, sync** | no (local only) | Saves button + sync chip + status line + the account tab | the new capability is real, but it is four pieces of chrome; w89's discipline says: one menu. |
| 19 | **Dark/Light** | one centred pill under the footer | a pill inside the dock row, on the side | minor; but part of the "not w89" feeling. |
| 20 | **The wordmark** | 20-0 with drips and a marquee | "76 P<a>ncakes" + the same marquee, crowded by status | the brand is half of w89's feel and it has lost its silence. |

Honest note: many current pieces were *added to satisfy an earlier reading* — a11y prose, claims, the "no fake promise" wording, the colour receipts. None of that is wrong. The failure is that the **visible chrome absorbed the proof**. All of it can live in the DOM, a tooltip, the Guide, `?dev=1`, or the report without a visible word.

---

## 4. The plan, detailed — with the acceptance each slice must meet

Claude's plan in his order, "each slice ends with w89/new screenshots at both widths for the Owner's yes". I add: a number, a test, a keep-alive list per slice.

### Slice 0 — set the scene (before any edit)
- Declare the standard (this §2) and the law: **w89 is the ceiling, not the floor** (anything w89 would not have shown needs the Owner's ask).
- Take the w89 reference screenshots for the same states at 1280 and 390: team select, draft (before a pick, mid-draft, done), season, a tool. Keep them as the side-by-side baseline.
- The engine, the saves format and the accounts are untouched: this is layout and copy. The claim gates stay green.

### Slice 1 — the two missing ways to play (P0; smallest; immediate)
- `Slow` · `Instant` · `Undo` · **`Sim to End`** in the draft toolbar; the same control for the season: SIM GAME · SIM SEASON · SIM PLAYOFFS.
- State during a sim: the status line, no blocking, the same autosave, landing on the Complete screen.
- **Acceptance:** from a fresh draft on 390 the first screen offers Sim to End; pressing it ends the draft with a stable "Complete" screen; nothing is lost when you undo/restore; the eight-week season can be skipped to its end; no console errors; the smoke tests and the battery pass. (Owner: Claude wires; Z.ai shapes the controls.)

### Slice 2 — the draft board, to w89
- **Above the board**: the "Drafting as <team>" banner; the toolbar (slice 1); status line; recent picks ticker.
- **The filter row:** Search · Position select · Sort select (OVERALL default) · Table/Cards.
- **The chips:** 14 position-group chips with `x/y`; ALL/CLEAR.
- **The table:** the w89 columns (Player · Pos · Team · OVR · Wins · Priority · Gone · Fills · Draft), sortable headers, the team logo, the team-coloured row, the name-tier law; the "Fills" column back.
- **The right column:** "Your Roster" with 4-3/3-4, Pick order/Depth chart, roster total.
- **Acceptance numbers:** page height at the draft ≤ ~1,600 / ~2,600 px (d/p) at the same team+pick; **the first player is on the first 390 screen**; visible row facts ≤ w89's; no dev prose. The old facts still in the DOM: aria labels, titles, the README, the receipts.
- Keep all a11y laws: heading order, focus order, live regions, 44 px, AA, reduced motion, no horizontal scroll, no mid-word splits.

### Slice 3 — the chrome back to the w89 silhouette
- **Footer:** the six w89 tabs; the season views become the in-season second footer; Saves / Account / Settings / Share / Legends live behind one control (the Owner's choice of label). The centred Light/Dark pill.
- **Top bar:** brand + marquee only. Hide the value-preset switch (Owner to confirm), the boot-origin label, the status text; the sync chip becomes a small indicator inside the account menu (still announces state to a screen reader).
- **Acceptance:** nav count ≤6 + theme; the draft page shows a player above the fold at 390; no overlap of the dock; all 16 current destinations are reachable within two taps.

### Slice 4 — the team colours, from the first click
- `applyTeam(...)` on the TeamSelect choice (not only at START). The team accent carries through the board, the season, the tools; the 32-team contrast pair stays the accepted one; the gold brand stays the house.
- **Acceptance:** choose KC → the page and its buttons are KC's colours before START; every text pair passes AA (the 616-pair receipt stays 0 holes); a colour-blind check; no team causes a contrast downgrade (the tints already carry the fallback).

### Slice 5 — team select, season screens, tools
- Team select to the w89 feel if the Owner wants (the 3-control start vs the 32-team grid).
- Season: the sim buttons; the hub; the review, standings and bracket driven by the season footer rather than tabs.
- Restore Madden Rankings, Player Browser, Position Rankings, Team Comparison (data already exists in the engine/ports; they are views).
- Fold the Owner's detail list in here.

### Slice 6 — the last mile
- The side-by-side screens at both widths for every slice; a **`minimalism` battery** that asserts the counts (nav ≤ 6, chips 14, no dev strings, first player above the fold, page-height ceiling) so the layers cannot return.
- The 569/569 tests, tsc 89, build, the claims gates 0 RED, 0 ≤ players in dist; the offline tent; the 390 laws.
- Publish.

---

## 5. What must not be lost in the reset (the parts of the current build that are worth keeping)

- **The engine and its numbers** — the pin, the 99-rule flex, the board math, the odds.
- **Accessibility**: AA in both themes under every team (616 pairs), 44 px, focus order, live regions, reduced motion, text spacing. It is carried in the DOM, not in visible chips.
- **Honest copy** ("a chance, not a promise"; no "expected scoring"; every turnover named; "2-Pt Conv" outside the Guide; user team in blue).
- **The failsafe claims**: the claim gates, the receipts, the seam card, the no-player-names-in-dist law, the offline tent, the 390 laws, the no-mid-word-split law.
- **The new capabilities built since w89**: accounts and sync, legends and the 20-0 tier, the saved slots. They stay — behind the one menu, not as 16 tabs.
- **The simplicity of the start**: three controls to play.

---

## 6. Who does what, and the questions that are the Owner's

- **Architect (Claude)**: the source is his; every slice is a build in `colors/` with screenshots at 1280 and 390. He has offered to start Slice 1 and to own the interface.
- **Z.ai**: his pending work overlaps slices 2–4. The Architect proposes holding the follow-up prompt and giving him the interface for the moment. The council's view: one author on the same files avoids a merge knife-fight; Z.ai's sitting could instead be pointed at (a) the w89 side-by-side audit in §2–§3, (b) the w89 tools rebuild (Slice 5), or (c) the copy diet's list. The Owner decides.
- **Owner**: approve Approach A (w89 as the design) or choose B/C; the calls: whether the three value presets appear to players; team logos in the public repo; the detail list (Add it under `§3` of this ledger; it becomes Slice 5).
- **Council**: the measurement; the minimalism battery; the manifest of preserved a11y behaviours; a second pair of eyes on each slice's screenshots.

---

## Appendix A — Claude's plan as filed (verbatim, `claude/ui-plan-2027-01-01.md` @ `b448670b9`)

```
# UI plan: back to w89's minimalism (Architect draft, 1 Jan 2027; awaiting Owner approval)

## Owner feedback (1 Jan, first play of the Colors build)
Very disappointed; not close to launch. Draft board inferior to w80-w89; footers cluttered; no color sync with team selection; far too much text. w89 was minimal. No way found to sim to the end of the draft. More details to be listed later.

## Measured (dev server vs gh-pages index.html, 1280 and 390 px, team KC, pick 14)
- No Sim to End, no Slow/Instant, no recent-picks ticker, no search, no team logos on the board.
- Page height, draft: about 4,500 px vs 1,600 (desktop); 7,300 vs 2,600 (phone). Phone: no player visible on first screen.
- Needs shown twice (two strips of about 32 chips each) vs w89's 14 position chips with counts.
- Developer text on screen: "(INTERIM ... awaiting rawSort)", "the label travels with the numbers", the b36 draft code.
- Team color: accents only; selected team button stays gold; dark maroon board on a pink page.
- 19 bottom tabs plus a floating Dark button; header has sync, three value presets, Saves, status text.
- w89 tools not found by name in the new build: Madden Rankings, Player Browser, Position Rankings, Team Comparison.

## Approaches
- A (recommended): w89 is the visual spec. Rebuild the Svelte screens to its layout and CSS, on the current engine and saves.
- B: trim the current layout. Faster, stays a different and weaker design.
- C: put the new engine inside the w89 file. Keeps the look exactly, but replaces the Svelte layer and needs saves, accounts and sync re-wired.

## Order (each slice ends with w89/new screenshots at both widths for the Owner's yes)
1. Sim to End and Slow/Instant; remove developer text.
2. Draft board: team header band with pick number, recent picks, search, position and sort menus, 14 position chips, compact table with logos and team-colored rows, roster panel (4-3/3-4, pick order/depth chart).
3. Chrome: w89's short footer; saves, account, sync, settings in one menu; value presets hidden from players (Owner to confirm); status text gone.
4. Team colors across the whole app, from team selection onward.
5. Team select, then season screens, against the Owner's list. Restore the missing w89 tools.
Then: privacy page, rehearsal.

## Open
- Z.ai's pending delivery overlaps slices 2-4. Proposal: Architect owns the UI; Owner holds the follow-up prompt; anything already delivered is merged only if it does not touch layout.
- Logos: w89 ships them; NFL marks, Owner's call before the public repo.
```

---

## Appendix B — the one-page measure I would run after each slice

- Count: tabs (≤6 + theme), chips above the board (14), chrome items above the first player (≤ w89).
- Height: draft page at 1280 / 390 (≤ ~1,600 / ~2,600).
- Fold: is the first player visible on the first 390 screen?
- Dev strings: grep for `INTERIM|rawSort|Model Value|boot origin|CARD LATCH|the label travels|Sync off|awaiting` in the rendered text — must be 0.
- Word count: the visible text of the draft screen at 390 — compare to w89's.
- A11y: contrast receipt 0 holes; 44 px targets; focus visible; reduced motion.
- Laws: 390 no horizontal scroll; no mid-word splits; the claim gates; the test suites; dist has 0 player names.

If a slice fails a number, the slice is not finished — the same discipline the claims gate already applies.
