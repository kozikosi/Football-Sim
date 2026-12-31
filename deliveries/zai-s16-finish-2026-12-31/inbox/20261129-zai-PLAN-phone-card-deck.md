# PLAN — phone card deck ≤640 px (UX backlog #2, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: DS #2; orcads' 390 px
mock-up at `origin/council/orcads@3867d1d64:_agents/orcads/mockups/cakepanz-board-390.html`.

## What it is

A `BoardCard.svelte` used ≤640 px: the board rows become cards, two-line name rows, cards ≤140 px
tall, sticky needs/toolbar, one full-width Draft button, first card ≤120 px at 390×844, no
mid-word break (the orcads mock-up is the visual contract — measure, do not eyeball).

## Anchors in this tree

- `src/lib/components/BoardRow.svelte` — the current row (one visible `.cp-draftbtn` per row, the
  L16 law; `batteries/node.battery.mjs` pins the gone cell + three aria-labels + the tooltip).
- `batteries/visual.battery.mjs` — the 390 walk (18/0) gains the card laws; the h-scroll law stays
  measured (`no horizontal scroll at 390` — a screenshot is not the law).
- Style law holds: integers only, no number the engine does not compute.

## Recommended default

Ship the deck behind the existing breakpoint (≤640 px) with the aria contract carried over 1:1
(37 source `aria-*` attributes — hy4 I7's dist-parity gate should land BEFORE the deck so a lost
attribute fails loud at build time, not at the next audit).
