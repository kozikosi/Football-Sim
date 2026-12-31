# PLAN — named first-run state machine, local-saves label, thumb-zone Draft bar (UX backlog #20, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: hy4 N5/N6/N7.

## What it is

Three first-run/contact-point laws:

1. **Named first-run state machine:** the loader's states (`bundled-missing`, `user-invalid`,
   `loaded`, `no-dataset`) are one named enum rendered through the dev strip — each state has ONE
   name, one affordance set (the Wave-4 answers' §3), and no anonymous branch.
2. **Local-saves label:** Settings says "This device: local saves only" (pending the Owner's
   ratification of the account-sync behaviour changes — sync stays plan-only here).
3. **Thumb-zone Draft bar:** at 390×844 the Draft/Undo bar is one-handed and the gone-ribbon never
   intersects it (measured, not eyeballed).

## Anchors in this tree

- `src/lib/App.svelte` — the boot states (Wave 4 contract §3-§4: upload control on every failed
  result, retry/remove affordances, `r.error.message` as text).
- `src/lib/screens/Settings.svelte` — the label line (the `.cp-setrow` caption form — the a11y
  sweep's caption-not-label rule).
- `src/lib/components/DraftBoard.svelte` + BoardRow — the 390 walk (the visual battery's law; the
  ribbon's geometry is already measured in the 390 px walk legs).

## Failing law / source

hy4 N5/N6/N7: an anonymous loader state renders as a blank panel; an unlabeled local-saves surface
over-promises sync; a thumb-unreachable bar fails the phone card deck's premise. V2 §10 rank 10.

## Recommended default

The enum lives in the port layer (framework-blind), the dev strip is `?dev=1`-gated, the label
ships only after the Owner ratifies the sync behaviour list (V2 §8 item 3), and the thumb-zone
check joins the 390 px walk with a named measurement.
