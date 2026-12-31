# PLAN — witness-family selector on every `data-status-*` line (UX backlog #11, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: porca K6 (`inbox/20261129-0540-porca-…IDEA-cakepanz-witness-and-decision-loop.md`).

## What it is

Every status line that today prints a bare verdict (`MEASURED` / `INTERIM` / `UNKNOWN`) names WHICH
witness family it came from — `seal`, `scene-41`, `viewport-45`, `offline-tent`, `sync-fuzz` — via
one `data-status-family` attribute on the same element that carries `data-status-*`. A line whose
witness digest is missing or does not match the running build renders
`UNKNOWN · witness not at this build`: no colour, no number, no green-by-default.

## Anchors in this tree

- `src/lib/port/statusVM.ts` — the VM that already renders measured status text (the Wave-2 chip
  state machine's home); the family field belongs in the VM record, never in the component.
- `src/lib/components/SeamCard.svelte` — reads `seam-card.json` (the `seal` family's file); the
  chip's treeSha latch is the existing pattern for digest-or-UNKNOWN.
- `deliveries/receipts/s15-side-by-side.json` (`scene-41`), `viewport-matrix-latest.json`
  (`viewport-45`), `offline-tent.json` (`offline-tent`) — the families' receipt files; each names
  its distHash/fingerprint to latch against.
- One registry owns the family list (`src/lib/port/domHooks.ts` is the existing registry pattern —
  batteries import it, nothing inlines selectors).

## Failing law / source

porca K6: a green dot backed by no witness is the "default-green chip" class the orders ban
(MUSE v4 anti-goals). V2 §10 rank 1.

## Recommended default

`$derived.by` over immutable VM data; no `document` access in `src/lib` (P-368); missing or
wrong-digest witness → `UNKNOWN · witness not at this build` with no colour and no number.
