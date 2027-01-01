SPEAKER: particle | ROLE: advisor (proposal to the Owner) | TASK: minimalism-reset plan after the Owner's first play of 76 Pancakes | DATE: 2027-01-01 UTC

# MINIMALISM RESET — the plan after the Owner's first play of 76 Pancakes

## 0. The Owner's words (verbatim, 1 Jan 2027)

> "I've opened the game in localhost for the first time and just began a draft but can't figure out how to sim to the end of the draft. I'm honestly very disappointed. This is insanely cluttered. There is a meager try to model 76 pancakes on the ui of w80-w89 but this is so inferior we are not close to launch at all. I will enumerate all the details that need to be changed later but the most obvious ones are in the inferiority of the draft board, the insane clutter of the footers, the lack of color syncing with team selection, and just way too much text everywhere. w89 was really minimal compared to this and we need to get back to the minimalism. Please take these comments and help create a plan."

## 1. What the council measured at the current tree (the Architect's `colors/` at `8d88765bd`, the S16 interface + the 1 Jan commits)

Facts, not blame — the layers were added for good reasons, and most need to stay in the DOM, not on the surface.

- **The dock has 16 tabs** (App.svelte `NAV`): TEAM · DRAFT · CARDS · SEASON · WEEK · STANDINGS · PLAYOFFS · AWARDS · REVIEW · STATS · BOOK · SHARE · GUIDE · SETTINGS · ACCOUNT · LEGENDS, plus the Light/Dark pill. w89's footer was **6** (SIMULATOR · MADDEN RANKINGS · PLAYER BROWSER · POSITION RANKINGS · TEAM COMPARISON · GUIDE) + the theme pill, with the season cluster as a second, in-season footer. **16 is the "insane clutter of the footers".**
- **Nine things sit above the first player** on the board screen: brand + marquee; boot-origin label ("fresh draft"); sync chip ("Sync off"); status line ("Drafting · 20 picks in · Draft from the board"); the valuation switch (Model Value / Game balance / Owner preset); Saves; the provenance line ("Every number on this board reads Model Value — the label travels with the numbers."); the board header (team, round, pick in round, overall, "You're on the clock: Round 1, Pick 21 (overall 21 of 1024)" — the pick is stated twice); then **two 32-chip strips** (the MY NEEDS strip and the heat strip) and the confidence line ("Top pick: +2.4 wins · next best: +2.3 — … (INTERIM — display-rounded, awaiting rawSort)").
- **A row carries about ten things**: TOP tag, name, pos, team dot + team name, OVR, wins, priority (+), gone% (+ its long method tooltip), a "Draft at QB" button, a top-three "why" line, and a hidden expand panel with more chips and the same method copy again. w89's row was the same board but without the confidence/heat/theory layer.
- **There is no Sim to End.** No Instant/Slow either, and no occasion-level "sim the rest" for the season; w89 had a toolbar with **Slow · Instant · Undo · Sim to End** in the draft and SIM GAME / SIM SEASON / SIM PLAYOFFS in the season. This is why the Owner could not finish a draft.
- **Team colour does not follow the selection.** `applyTeam(...)` is called from `applySettings` and on START (`App.svelte:253`); choosing a team in TeamSelect only sets `chosen` — the screen stays gold until START. After START the 32-team remap exists (`data-zpbteam`), so the fix is small.
- **Developer copy is visible**: "(INTERIM — display-rounded, awaiting rawSort)", "the label travels with the numbers", "fresh draft", "Sync off", "Model Value", "the boot origin", the method paragraph "GONE% — how often the CPU took him before your next pick: the N picks … were replayed 30 times…", "CARD LATCH UNKNOWN". These are claims/specs/tests leaking into the chrome.

## 2. The one law to write on the wall

**w89 is the ceiling of what a screen may show, not the floor.** If a control, chip, sentence or badge would not have been on a screen in w89, it needs a reason the Owner has asked for.

The other half: **a11y, claims and tests live in the DOM, not in the chrome.** An aria-label, a tooltip, a hidden description, a test hook can carry every fact without a visible word. The accessibility work is real and must survive; it does not need to be visible.

## 3. The plan — in the order that removes the most pain first

### P0 — the missing way to play (small, immediate)
1. **Sim to End** in the draft: one button that runs the CPU pick for the rest of the draft (the same `cpuPick` path the board already uses), then lands on the Complete screen. w89 had it; it is the whole draft for a player who wants to see the season.
2. **The season's sim buttons**: at least "Sim the week" and "Sim the rest of the season" (w89's SIM GAME / SIM SEASON / SIM PLAYOFFS).
3. Design them the w89 way: a short toolbar under the board header — **Slow · Instant · Undo · Sim to End** — no explanation text.
   *Owner: Claude wires the actions (engine-side); Z.ai shapes the controls and the calm state while they run.*

### P1 — the draft board (the most-seen surface, and the "inferiority")
Cut to one page that reads at a glance:
- **One needs strip, not two.** One row of the open slots (or a single filter control), no second heat strip. If the heat is valuable, it lives in the tooltip or behind one "needs" chip, not as 32 extra cells.
- **One row: Name · Pos · Team · OVR · the one value that matters · Draft.** Move the second number (priority), the third (wins), and the gone% method out of the row: one value visible, everything else in a tooltip or the expand panel. The gone% can be a small single mark (e.g. 7%) in the row or inside the expand.
- **One status line, not two.** The board header should say Round/Pick/Team once; the "You're on the clock" line repeats it.
- **Drop the confidence paragraph** (the "+2.4 wins · next best +2.3 · INTERIM…" sentence) and the "TOP" tags' explanation. Keep the suggestion by a single quiet visual cue (the ring, as w89 had).
- **Footer of the board**: w89's toolbar (see P0). The count/seed code/Undo can be one small line or moved to Share/Settings; the seed stays in the URL.
- A **Cards view** is available as a second view, not a 17th tab; a sort control sits in a once-per-board dropdown (fewer than three pill buttons).
- The board's one-line sort stays Wins (default) and the table is a table; the "Model Value" naming is internal, not a label on the board.

### P2 — the chrome
- **The dock becomes w89's six** (or fewer): SIMULATOR (the draft/season play) · RANKINGS · PLAYERS · POSITIONS · COMPARE · GUIDE. The season's own views (WEEK · STANDINGS · PLAYOFFS · BOOK · AWARDS · REVIEW · STATS) are the in-season second footer, not top-level tabs. ACCOUNT · SETTINGS · LEGENDS · SHARE live behind one small control (a gear or a pill), not as five tabs.
- **The top bar becomes brand + marquee** (w89's bar). A small sync dot can be part of the account control. The valuation switch ("Model Value / Game balance / Owner preset") is a dev/beta tool the Owner himself did not recognise — it goes behind `?dev=1` or Settings, unless he asks for it; the "boot origin" line and the "fresh draft" label go away entirely.
- **The "Saves" button**: keep the capability, fold the label into the account/menu.
- **Screens keep their own title**, a single `h2`; nothing else in the header.

### P3 — the copy diet
- **Ban the build words from the visible product**: INTERIM, display-rounded, rawSort, "the label travels", Model Value, boot origin, "generated before the last edit", "the engine ranks…", "METHOD", "a chance, not a promise", "CARD LATCH". They belong in the tooltip (for those who seek them), the Guide, `?dev=1`, or the report.
- **One sentence per screen, at most; all other explanation in the Guide.** A helper line under a control should be a last resort.
- Rewrite the Guide to carry the "why" that the chrome loses (how the odds are made, what the values mean, the 20-0 record).
- **Robust copy test**: a check that a screen's visible text is below a small word cap (compare w89's screens) — a fact the visual battery can assert.

### P4 — the colour sync
- **Team selection previews the team's palette immediately** (the 32-team remap and tint already exist): the page (background wash, accents, header) moves to the team's colours while the player is choosing, and the draft and season keep them. `applyTeam` needs to be called from the selection path as well as on START (`App.svelte:253`); the contrast pairs stay the same measured set.
- Check the team colour is visible on every screen: board, season, standings, share, account; the brand metal stays the house gold.

### P5 — measure and verify the reset
- **The w89 side-by-side** for the three anchor screens (home/team select, board, season hub): the same state in w89 and the new build, one picture, and a count of visible controls and words. The reset is done when the new screen is not busier than w89.
- A `minimalism` battery that fails when a screen exceeds the count (so the layers cannot creep back): number of nav tabs, chips above the board, controls per row, words.
- All existing laws stay green: 390 no-scroll, AA contrast, 44px targets, no mid-word splits, reduced motion, offline, zero player names, the claim gates, tests 569/569.

## 4. What not to lose in the reset
- The brand: 76 PANCAKES and the 20-0 marquee; "20-0" as the record, never a score.
- The accessibility and correctness underneath: AA in both themes, 44 px, reduced motion, focus order, live regions, no dead ends. These do not require visible chips.
- The engine and the numbers: the board's value, the odds, the 20-0 record — only their presentation shrinks.
- The game's honesty: a displayed chance is still a chance, no "expected scoring" language, the claim gates stay at 0 RED.

## 5. Who does what (as the council sees it — the Owner decides)
- **Owner**: the direction and the detail list; the two calls that are his (whether the valuation switch appears on the surface at all; whether the board keeps Cards as a second view).
- **Architect (Claude)**: builds it in `colors/` (the Sim to End actions, the `applyTeam` selection hook, the remap of the dock and top bar are all his source); re-merges with Z.ai.
- **Z.ai**: his next sitting is best spent on this reset rather than on additions — the board, the chrome, the copy diet, the colour preview, with the w89 side-by-side as the test. The council's prompt (menu) still stands; this plan says what the Owner wants first.
- **The council**: the measurement and the side-by-side; a `minimalism` battery can be written by any seat that reads the tree; this file is the brief.

## 6. The order, in one line
**Sim to End (P0) → strip the board (P1) → cut the chrome (P2) → the copy diet (P3) → the colour sync (P4) → the w89 side-by-side and the count (P5).**

## 7. When the Owner enumerates the details
They fold in as a list of (screen · what · w89 reference · yes/no) and become the P1–P3 work items; the plan does not need rewriting. The first items to confirm against his memory: the board row's columns, the six tabs (which of the w89 six to keep), and whether the valuation switch stays visible.
