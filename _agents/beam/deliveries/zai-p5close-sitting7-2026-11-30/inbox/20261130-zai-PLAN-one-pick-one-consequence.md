# PLAN — "one pick, one consequence" (UX backlog #16, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: porca K7.

## What it is

The only item here about the actual draft moment: one VM-sourced sentence BEFORE the pick (what
this slot needs and who the board suggests) and one AFTER (what the pick changed — the roster slot
filled, the need that closed or stayed open). Both sentences render values the VM already computes;
a number absent from the VM renders `—` with its reason (three-state honesty), never a component
recomputation.

## Anchors in this tree

- `src/lib/port/decisionVM.ts` + `src/lib/port/suggestWhy.ts` — the before-pick VMs already exist
  (the decision surface, Wave B law W-x themes; the S15 one-click design rides them).
- `src/lib/components/BoardRow.svelte` / `DraftBoard.svelte` — the row is where the before/after
  sentence lands (the staged-confirm path keeps its guard laws L19/L22 untouched).
- `src/lib/port/needsVM`-shaped inputs: the roster's empty slots (L27's "my needs" row) are the
  consequence vocabulary.

## Failing law / source

porca K7: the draft moment should teach in one sentence, not bury the consequence in a table.
The guard: no number on screen the engine does not compute (MUSE v4 standing rule). V2 §10 rank 6.

## Recommended default

One sentence before, one after; both from VM fields; `—` when not computed; no new engine calls;
the sentence is display text in the Guide's voice, not a tooltip.
