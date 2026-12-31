# PLAN — one `statusVM` line + acceptance-coverage dev line (UX backlog #7, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: beam, pickle #8, orcads 4.11.

## What it is

One `statusVM` line rendered where a dev can see it: `COMPLETE at tree X; current tree Y` wherever
acceptance coverage moved — the honest-move wording the `acceptanceCovers` claim already enforces
on `SHELL-STATUS.md`, promoted into the product's dev surface so the gap is visible at runtime,
not only in the package docs.

## Anchors in this tree

- `scripts/check-claims.mjs` kind `acceptanceCovers` (the claim reads `SHELL-STATUS.md:17`'s line
  after this sitting's R3 fix) — the exact wording the VM line must mirror.
- `src/lib/port/statusVM.ts` — the VM that already carries measured status text.
- `receipt-attestation.json` (`tree_sha_start`/`tree_sha_end`) + `manifest-facts.json` — the
  generated inputs; the line renders their values, never literals.

## Recommended default

Dev-gated. The line is GENERATED input → VM text; a mismatch renders the move, never hides it;
absent attestation renders UNKNOWN (no fabricated coverage).
