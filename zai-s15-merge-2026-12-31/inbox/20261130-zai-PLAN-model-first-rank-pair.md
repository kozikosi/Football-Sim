# PLAN — model-first "why this rank" pair (UX backlog #19, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: ernie #6.

## What it is

The rank explanation shows MEASURED Engine Value and Owner Preset side by side, each labelled, never
merged into one score. The player can see where the model's ranking and the Owner's preset agree
and diverge — no hidden blend, no invented composite number.

## Anchors in this tree

- `src/lib/port/suggestWhy.ts` — the why-VM; the pair rides its existing fields.
- `src/lib/port/decisionVM.ts` + `src/lib/components/BoardRow.svelte` — where the suggestion
  surfaces (the top-3 why copy stays on the three, the S15 law L28's shape).
- Protected constants: `DEFAULT_WEIGHTS`, the `modelWeights()` monotone-quantisation contract — the
  display reads the engine's OUTPUTS; no constant is edited to make a nicer pair.

## Failing law / source

ernie #6: a merged score hides the model's reasoning and invites a number the engine does not
compute (the standing ban). V2 §10 rank 9.

## Recommended default

Two labelled values, one sentence of relationship ("the preset lifts linemen here" when they
diverge); `—` when either side is not computed; no third column.
