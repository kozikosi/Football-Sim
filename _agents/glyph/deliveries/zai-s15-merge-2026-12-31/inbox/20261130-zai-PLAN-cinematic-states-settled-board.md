# PLAN — `data-cinematic="playing|done"` + `Skip intro`; `data-settled` on the board (UX backlog #12, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: hy4 N1/N2 (`inbox/20261129-0530-hy4-…-p5-close-implications-and-new-ideas.md`).

## What it is

Two machine-readable scene states that make every later scene receipt cheap:

1. Every cinematic surface (the draft-recap sentences, the 20-0? linger, the welcome fades) carries
   `data-cinematic="playing"` from mount and flips to `"done"` when its final beat completes; a
   keyboard `Skip intro` control jumps straight to `done` without firing a pointer event.
2. The draft board carries `data-settled` once layout/motion has stopped after a pick; a click on a
   moving board is a defined failure, not a race to be retried.

## Anchors in this tree

- `src/lib/port/pace.ts` — the cinematic pace is ONE clamped value with three named speeds and a
  reduced-motion path (Wave B law W7); the `done` transition hangs off the same clock.
- The recap/complete surfaces: `src/lib/screens/Complete.svelte`, `src/lib/screens/Review.svelte`
  (the "How your draft ranks" fade-in), `src/lib/components/DraftBoard.svelte` (post-pick motion).
- Reduced motion must reach `done` without a click (information never drops — the L23 class).

## Failing law / source

hy4 N1/N2: a cinematic that never reaches `done` currently fails nothing; a click on a moving board
is undefined. These two attributes turn both into named, falsifiable laws for the scene batteries.
V2 §10 rank 2.

## Recommended default

Attribute flips are VM/state-driven (not timers in components); `Skip intro` is focusable, labelled,
and reduced-motion-safe; the falsifier plants a never-settling cinematic and expects the scene
battery to catch it.
