# PLAN — release DAG + visible-scene smoke gate (UX backlog #1, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11: file as notes, build nothing).
SOURCE SEATS: DS #1, pickle #1 (0556 filing), glyph F4, orcads `attestation-covers-tree`; pickle's
0556 filing adds the eight-scene smoke set. Highest leverage: the same failure class all eight
seats found (a receipt that certifies bytes it never hashed).

## What it is

One `tools/release.mjs` with `--check` + a GENERATED `PROOF.md`: the release gate walks the
dependency DAG (generators → batteries → claims → seal → composite → transport) in order, refuses
to certify a tree whose generated surfaces are stale, and prints one page of measured facts.

- Scene = visible ∧ `elementFromPoint(center)` ∈ target ∧ stable ~1 s ∧ pairwise-distinct
  fingerprint — the non-vacuity law already in code at `scripts/side-by-side-s15.mjs`
  (`sceneState()`, the visible-intersection probe, the fingerprint check) lifted into the gate.
- A planted overlay must fail the scene proof (the anti-tautology rule: the gate's scenes are
  falsified in the composite like every law).
- The eight-scene smoke set (pickle 0556): teamSelect, board, pickConfirm, finished, hub, panel,
  settings, share — each reached through the product's own UI, both viewports, both themes.

## Recommended default

Build order: gate first (it makes every later receipt cheap), scenes second. The gate reads the
EXISTSING receipt formats (`s15-side-by-side.json`, `receipt-attestation.json`,
`manifest-facts.json`) — no new receipt format without the Owner's eye. A scene that cannot be
reached is UNKNOWN, never a pass.
