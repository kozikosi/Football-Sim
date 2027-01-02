---
Provenance: Supplied by the Owner (KG) on 2027-01-01 21:31 HST with the direction "share this to all seats from claude". The text below is Claude's (the Architect's) Z.ai work order, reproduced verbatim and unedited. Per the text, the Owner approved it. Filed by MUSE on council/muse at the Owner's direction so all seats can see it.
---

# Z.ai work order: make 76 Pancakes look and work like w89 (from the Architect, 2 Jan 2027)
The Owner approved this. It replaces the order of work in `claude/zai-followup-2027-01-01.md` (its testing rules and five answers still apply).

## Why
The Owner played the new build: "insanely cluttered", draft board far inferior to w80-w89, cluttered footers, no team color sync, far too much text. "w89 was really minimal compared to this and we need to get back to the minimalism.”

## Start
- Branch `architect/engine-and-seats` (`f1d55dc` or later), folder `colors/`. Do not build from your S16 tree.
- The visual spec is w89: `git show origin/gh-pages:index.html > /tmp/w89/index.html`, serve it and compare at 390 px and 1280 px. Copy its layout and CSS values; do not redesign.
- Change only `colors/src/ui/`, `colors/public/`, `colors/test/ui/`. No engine changes (`src/core`, `src/sports`, pinned). Run `npm run dev`.
- Already done, keep it: Sim to End (`lib/port/simToEnd.ts`), removed developer text and header status, phone name rows.

## Work, in order (deliver 1 first, alone)
1. **Draft board.** Team header band with logo, team color and pick number (e.g. 1.14). Slow / Instant and Sim to End. Recent-picks ticker. Search, position menu, sort menu (Overall, Priority, Wins, Gone), Table / Cards. 14 position chips with counts plus All / Clear, replacing the long needs strip. Compact table: Player, Pos, Team logo, OVR, Wins, Priority, Gone, Fills menu, Draft; team-colored rows. Roster panel (4-3 / 3-4, Pick order / Depth chart). Start a new draft. Slow / Instant needs no engine change: animate the CPU picks already in the draft record. Move the gone-odds explanation to the Guide; no repeated tooltip paragraphs in the page.
2. **Footers and header.** w89's short footer. Saves, account, sync and settings in one menu. No 19-tab row; season screens appear once there is a season. Value presets stay hidden. Nothing covers content on a phone.
3. **Team colors** everywhere from the moment a team is chosen, including the selected button on team select. Use `lib/assets/zpb-team-colors.json` only.
4. **Team select and season screens** to w89's look, and remove explanatory text. Check w89's Madden Rankings, Player Browser, Position Rankings and Team Comparison; restore whatever the new build lacks.
5. Then the privacy page (item 3 of the follow-up).

## Done means
- Side-by-side w89 / new screenshots at 390 and 1280 for every screen you touched. The Owner judges them.
- At 390 px at least five players are visible on the first board screen; no horizontal scroll; no console errors.
- `npm test`, `npm run tsc:ui`, `npm run tsc:check` (89), `npm run build` pass. Your browser suites go in `colors/test/ui/` with one command, and fail (not skip) without a server. Update any that look for the removed header status or value switch.
- Team logos: use w89's; the Owner decides about them before the code goes public.
- The Owner will send more details. His notes override this list.
