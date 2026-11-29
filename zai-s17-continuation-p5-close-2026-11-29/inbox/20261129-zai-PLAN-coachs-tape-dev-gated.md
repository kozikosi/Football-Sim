# PLAN — coach's tape, dev-gated (UX backlog #10, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: ernie E, porca B4, hy4 I12.

## What it is

A three-frame call → matchup edge → turnover/game-ball view for a matchup — dev-gated, absent
from the production bundle, never invented causation (each frame names the engine output it
renders; where the engine says nothing, the frame says UNKNOWN).

## Anchors in this tree

- `bragText.ts` deliberately strips the seed (the W10 law holds — hy4 I12: a seed-bearing
  challenge link is an explicit opt-in control, never automatic; Owner product call).
- `gamelog-fixture.mjs` + the resume-determinism vectors — the tape replays a FIXED game log
  (hy4 I5's deterministic replay URL is the natural substrate).
- Dev gating: `?dev=1` gates `window.__cp` (the Architect's contract) — the tape rides the same
  gate and is tree-shaken from the production bundle (verify with the dist walk in
  `dist-manifest.json`).

## Recommended default

Build only after the deterministic replay URL exists (I5) — a tape that replays live CPU churn
cannot be receipted. I12's seed-link control stays an Owner ASK (recommended opt-in, never
automatic).
