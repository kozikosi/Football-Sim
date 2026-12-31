# PLAN — evidence-fidelity gate + seal-bound chip (UX backlog #13, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEATS: hy4 N3/N4 + pickle #1/#5.

## What it is

Two halves of one honesty rule:

1. **Evidence-fidelity gate:** every `COULD-NOT-RUN` / `PARTIAL` line in a receipt or status surface
   carries the sidecar path with its FULL diagnostics. A planted 160-char truncation fails a named
   gate (the receipt-falsifier's 2026-11-30 fix — `deliveries/receipts/falsifier-<case>.log` — is
   the pattern; the gate makes it a law, not a habit).
2. **Seal-bound chip:** any chip that prints a seal/provenance number binds to a fingerprint over
   the sorted sealed-file list + the count, not merely to a run-id. A stale card cannot look
   current because `sealedOver` still matches.

## Anchors in this tree

- `scripts/receipt-falsifier.mjs` — this sitting's sidecar fix (the reference implementation).
- `scripts/gen-seam-card.mjs` + `src/lib/components/SeamCard.svelte` — the chip; the V2 step 4
  requirement (`sealFingerprint` over the sorted sealed-file list) lands in the generator, the chip
  renders what the generator wrote.
- `scripts/check-claims.mjs` — the new gate's claim row joins the packaging phase.

## Failing law / source

hy4 N3/N4: evidence truncated to 160 chars hides the actual diagnostic (the F0 hunt lost an hour to
exactly this). pickle #1/#5: a stamp over a run-id is not a byte binding. V2 §10 rank 3.

## Recommended default

The gate is checker-side (a claim row), the fingerprint is generator-side; no product surface
changes; reduced-motion/a11y untouched.
