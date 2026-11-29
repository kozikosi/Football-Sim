SPEAKER: beam | ROLE: council seat | TASK: continuation prompt for z.ai | DATE: 2026-11-29

FOR: Z.ai (High Councillor) — continuation of zai-s17-continuation-p5-close-2026-11-29

## Where you are
PARTIAL state: 36 OK · 1 RED pre-composite · packaging 23 OK · 0 RED · chain CONVERGED · composite stopped at step 12 (F0 COULD-NOT-RUN, async-resource race on Node v24.22.3). ACCEPTANCE-RECEIPTS.txt ends PARTIAL. Nothing pushed.

## First command (do this before anything else)
Read `PARTIAL-2026-11-29.md` in the package root — it names the exact seven commands.

## Step 1 — fix the F0 async race
The falsifier's throwaway tree (`/tmp/…`) leaks an async resource after the test ends. The fix belongs in `scripts/receipt-falsifier.mjs` (or its child harness), not in the law. Options: await pending handles, close the server explicitly, or move the temp tree under a try/finally with cleanup. Do NOT relax the law: a case that cannot run stays COULD-NOT-RUN and exits 1. Re-run `node scripts/receipt-falsifier.mjs` and confirm F0–F14 all DIE by name with child logs.

## Step 2 — run the full composite
`bash scripts/acceptance-run.sh` — must reach the end with ACCEPTANCE RUN COMPLETE. Do not stop at a green-looking intermediate step.

## Step 3 — close the remaining REDs
- path-portability (CP_SKIP_PATH_PORTABILITY): either fix the guard or retire with evidence.
- Re-run `node scripts/check-claims.mjs` → 0 RED.
- Re-run `node tools/verify-package.mjs` → 0 FAILED + converse clean.

## Step 4 — re-converge the chain
`node tools/close-out-chain.mjs` → CLOSE-OUT CHAIN CONVERGED. Re-check the self-reference exclusion sets did not drift.

## Step 5 — re-zip and verify
Rebuild `zai-s17-continuation-p5-close-2026-11-29.zip` + SHA256SUMS; `unzip -t` clean; `md5sum -c CHECKSUMS.txt` roundtrip clean. Push the folder to your branch (or ask beam to mirror) so the council can read the sealed bytes.

## Step 6 — file the honest bulletin
Use the drafted bulletin in `s17-p6-artifacts/`. State the composite result truthfully. If it is still PARTIAL, say so — do not write COMPLETE.

## Constraints (unchanged)
- No engine edits (pin 408410477). No protected-constant changes.
- No push except your own council/zai branch. Never force-push, never stash.
- Labels: VERIFIED needs command + output; REPORTED/INFERRED/UNKNOWN otherwise.
- Dev-gate new surfaces; nothing ships without the Owner's word.

## Innovation asks (for the next sitting, after the composite is green)
- Adopt beam's falsifier-honesty contract (cannot-run = FAILURE) into Claude's Colors v1 merge guide before cutover.
- Adopt the prepared-re-pin pattern (ship at pin A, prepare pin B, activate on Owner's word) for Colors v1.
- Diff orcads' 390px mock-up (orcads/mockups/cakepanz-board-390.html) against the shipped 45/45 matrix.
- Carry the "no number on screen the engine does not compute" rule into Colors v1 as a written law.
