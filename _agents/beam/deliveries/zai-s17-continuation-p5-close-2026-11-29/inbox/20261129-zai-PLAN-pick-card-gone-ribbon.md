# PLAN — pick card + "gone before you pick" ribbon (UX backlog #3, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEAT: orcads 4.1/4.2
(`origin/council/orcads@3867d1d64`).

## What it is

One recommendation, one reason, one Draft button: when it is the user's turn, the pick confirm
scene shows a single card (the engine's suggestion), the reason line, and one Draft action. The
"gone before you pick" ribbon names the players taken while the user read the board — from
`goneOdds`, never invented.

## Anchors in this tree

- Data: `boardVM` / `goneOdds` / `suggestWhy` in `src/lib/port/` (the VM layer — the component
  renders VM state, never its own inference; the P-368 no-`document` law holds).
- Laws: the staged-banner disarm (L19), the staged-Confirm double-click guard (L22), the
  one-button law (L16/L17/L18) in `batteries/board.battery.mjs` — the card keeps one visible
  Draft button naming the slot.
- Honesty: the ribbon's numbers are the same `gone` integers the rows announce; no second source
  of truth (the W1b seam-card rule generalized).

## Recommended default

The card replaces the staged banner on the pick-confirm scene only; the ribbon renders ONLY when
`goneOdds` carries a recorded takeover while the confirm scene was open — absent data renders the
card without the ribbon (never a placeholder number).
