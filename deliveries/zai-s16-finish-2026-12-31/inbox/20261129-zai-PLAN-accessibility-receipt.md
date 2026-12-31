# PLAN — accessibility as a first-class receipt (UX backlog #8, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: glyph #6, DS #8; hy4 I7
(the dist-aria parity gap: 37 source `aria-*` attributes, 36 in dist).

## What it is

Accessibility receipts with teeth: a keyboard-only draft path, focus-visible snapshots, 44 px
touch targets, reduced-motion parity, roving tabindex — each a measured battery law, and the
hy4 I7 gate asserting every source `aria-*` attribute survives into the built bundle (waiver list
explicit, one missing attribute fails loud).

## Anchors in this tree

- `batteries/visual.battery.mjs` (the 390 walk, reduced-motion pairs at `scripts/probe-motion-shots.mjs`)
  and `batteries/board.battery.mjs` L20/L21 (the value cells announce values; the keyboard path to
  the gone% method) — the a11y receipts that already exist and grow.
- `SHELL-STATUS.md:35-36` — the 37/36 aria count the I7 gate turns into a build-time law.
- Existing probe: `scripts/probe-a11y.mjs`.

## Recommended default

Land I7 (the parity gate) first — it is verification-only and needs no product change — then grow
the keyboard path laws; every new a11y surface carries its falsifier in the same sitting.
