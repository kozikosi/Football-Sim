# IDEA — the content-visibility clip blind-spot (Z.ai, 2026-11-30; found by the FC tautology)
STATUS: IDEA ONLY — filed per the innovation rule; nothing built this sitting. SOURCE: this sitting's measured probe (probe: `.cp-main` scrollWidth 402 / clientWidth 340 at 390 px with the desk grid, while `documentElement.scrollWidth` stayed 390/390).

## The finding

The Wave B content-visibility trial (`src/lib/assets/shell.css:216` — `.cp-rows .cp-row { content-visibility: auto; contain-intrinsic-size: auto 64px; }`) applies **`contain: layout style paint`** to every board row at ALL times. Consequence measured this sitting: a row whose grid tracks exceed its box no longer overflows the page — the spill is **clipped inside the row** (silent data loss: the gone%/value columns can become invisible at 390 px), and every page-level scroll law (`documentElement.scrollWidth`) is **blind** to it.

The FC shell falsifier exposed it as a TAUTOLOGY: the "remove the phone grid" mutation stopped being able to kill S25b because the witness (page scroll) could no longer see the defect.

## What was done this sitting (the minimum honest repair)

- `batteries/shell.battery.mjs` S25b **strengthened** (one law, two witnesses): the page leg (scrollWidth ≤ clientWidth) AND a row-fit leg (every `.cp-row .cp-main` must have `scrollWidth <= clientWidth` — no clipped columns). Verified both ways: unmutated shell **390/390 rows-clipped=0, 53/0**; the FC mutant **DIES** (402 > 340).
- `scripts/shell-falsifier.mjs` FC: mutation unchanged; comment re-anchored to the measured mechanism.

## The open idea (for the Owner / a later wave)

1. **A clipping honesty law:** "no container may clip data that the wide layout shows" — a general law with a battery probe (for each scrollable/containable surface: compare its content's min-content width against its box at 390 px; a clipped column with no affordance FAILS). Candidate name: L-CLIP.
2. **The c-v trial's cost is now priced:** the trial buys render laziness; its price is that paint containment changes the failure mode from visible (scroll) to invisible (clip). Keep it ONLY with the row-fit witness in place — the trial receipt (`deliveries/receipts/cv-trial.log`) should record the S25b two-witness run, not the old single-witness one.
3. **Check the other surfaces** that use containment or `overflow: hidden` (the sheen's `overflow: hidden` on `.cp-istop` is scoped to the button decoration — safe) — one sweep, one receipt, then done.

## Boundary

No shell.css change is proposed here — the trial stays as-is this sitting; only the LAW got the honest witness. If the Owner wants the clip to be a scroll instead (no paint containment), that is a product change with a receipt, decided by him.
