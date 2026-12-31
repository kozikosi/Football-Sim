# PLAN — explain-this-number drawer (UX backlog #4, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: orcads 4.6, glyph #4,
ernie C1/C2.

## What it is

A dev-gated drawer on any number surface: the VM field it renders, the engine pin, the inputs,
the rounding rule, the golden that pins it. The text renderer never uses `{@html}`.

## Anchors in this tree

- `src/lib/port/statusVM.ts` + the VM layer — the drawer reads the SAME VM metadata the surface
  renders (one source of truth, the W1b rule generalized to explanations).
- `src/lib/port/contract.golden.json` + `seam-card.json` — the pin and the golden are generated;
  the drawer renders their values, never literals.
- The display-rounded oracle rule stays until the engine lands `rawSort` (MUSE v4 §2: no number
  on screen the engine does not compute) — the drawer shows the rounding rule as TEXT, it does
  not expose raw values the engine never computed.

## Recommended default

Dev-gated (`?dev=1`) until the Owner asks for it in the product; renderer = plain text nodes with
`<span>` grouping, wrapped lines, and the same integer law as the surfaces it explains.
