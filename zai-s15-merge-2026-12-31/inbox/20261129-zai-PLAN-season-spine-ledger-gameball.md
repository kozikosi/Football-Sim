# PLAN — season spine + turnover ledger + game ball (UX backlog #9, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: ernie B1–B3, orcads 4.7.

## What it is

- **Season spine:** a 17-week timeline strip (the season's games as nodes; the current week
  marked).
- **Turnover ledger:** the engine's recap on tap — each turnover row opens the engine-computed
  recap for that game.
- **Game ball:** the recap's player-of-the-game call, from engine output only.
- **Bracket explains the seed** (orcads 4.7): the playoff bracket annotates WHY each seed holds.

## Anchors in this tree

- The engine recap is already exposed through the seam (`contract.golden.json` fields — the drawer
  rule applies: render VM/engine fields, never compose prose the engine did not compute).
- Style law: integers on screen; Wins/Priority one decimal; no number the engine does not compute.
- Batteries: any new surface lands with its laws in `batteries/shell.battery.mjs` /
  `board.battery.mjs` + falsifiers in the same sitting (the F-gauntlet pattern).

## Recommended default

Build after the phone deck (both touch the board shell); spine first (pure display of existing
schedule data), ledger second, game ball only if the engine already names a player — otherwise
UNKNOWN, never a seat's pick.
