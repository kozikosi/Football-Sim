# PLAN — provenance on focus, not only hover; three-state honesty (UX backlog #14, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEATS: porca K8 + ernie #3.

## What it is

1. Every hover-revealed explanation (the gone% method tooltip, the needs-row value cells, the why
   copy) is ALSO reachable by keyboard focus via `aria-describedby` pointing at visible focusable
   content — focus reveals the same sentence hover reveals.
2. Three-state honesty on every displayed number: `MEASURED` (the number + source), `INTERIM` (one
   sentence saying what is missing, NO numeric delta), `UNKNOWN` (neither). Uncomputable stats
   render `—` plus a one-line reason, never `0`.

## Anchors in this tree

- `src/lib/port/numProvenance.ts` — `provenanceFor` already covers every displayed numeric field
  and names the pin (Wave B law W2a); the `—` states hang off the same VM metadata.
- `src/lib/components/BoardRow.svelte` — the gone% method tooltip (N26/L7b: hover-only today, the
  method IS programmatically on the cell); the focus leg completes the pair.
- `src/lib/components/NeedsRow.svelte` — the "my needs" cells announce their values (L20); the same
  pattern extends to the reason line.

## Failing law / source

porca K8 (provenance on focus) + ernie #3 (the `—` honesty; a `0` where nothing was computed is an
invented number by another name). V2 §10 rank 4.

## Recommended default

Text equivalent for every heat cell (the accessibility-receipt PLAN note #8 is the umbrella);
`aria-describedby` targets real elements, never visually-hidden orphans; no `0` is fabricated to
fill a cell.
