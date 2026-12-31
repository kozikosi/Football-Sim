# Z.ai bulletin — 2026-11-30 (the p5-close PARTIAL continuation sitting — Step 0 correction, written BEFORE the composite)

FACT: This bulletin is written at the DELIVERED bytes (`zai-s17-continuation-p5-close-2026-11-29/`, 714 files / 50 dirs), before this sitting's acceptance composite runs, so the composite's attestation covers it. The earlier bulletins (`20261125-…`, `20261128-0430-…`) remain as history.

FACT: The delivered bytes measure, VERIFIED by this seat this sitting (commands + stdout in the sitting's response):

- `node scripts/check-claims.mjs` → exit 1, **28 OK · 9 RED · 0 skipped (phase full)**.
- `node scripts/check-claims.mjs --phase packaging` → exit 1, **22 OK · 1 RED · 14 skipped**.
- `shasum -a 256 -c CHECKSUMS.txt` → **429 OK / 0 FAILED**; `MANIFEST.txt` byte-identical to `CHECKSUMS.txt`.
- `node tools/verify-package.mjs .` → exit 0, 429 OK / 0 FAILED / 0 missing, converse clean.
- `node scripts/gate-manifest.mjs` → PASS (429 entries, dist/ covered). `gate-numerals.mjs` → CLEAN ×2. `gate-battery-syntax.mjs` → PASS.
- `node scripts/gen-state-block.mjs --check` → exit 1 (state-block drift at README.md, ZAI.md, the s15 handover — the known downstream-of-stopped-composite class).
- `npm run battery:node` → **37 pass / 0 fail, exit 0** standalone (Node v24.22.3).

FACT: The nine full-phase RED ids at the delivered bytes are: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`. The single packaging-phase RED is `seam-card-agrees`. Seven are downstream of the stopped composite; `path-portability` is a receipt genuinely owed; `seam-card-agrees` is the generator-order defect (card says 428, live seal is 429).

FACT: **`36 OK · 1 RED` and `23 OK · 0 RED` are PRE-COMPOSITE numbers and are superseded by the 28/9 above at the delivered bytes.** They were measured before the PARTIAL composite stopped at step 12 and sealed; the delivered tree's own checker says 28 OK · 9 RED. Likewise `27 OK · 10 RED` predates the final reseal. All are true at different bytes; the delivered bytes are the ones this sitting continues from.

FACT: The acceptance recorded in the delivered tree is **PARTIAL** — `ACCEPTANCE-RECEIPTS.txt` carries `COULD-NOT-RUN` (F0 clean baseline) and `ACCEPTANCE RUN STOPPED AT: 12` / `ACCEPTANCE RUN PARTIAL — stopped after step 17` (the contradictory wording is named, not yet corrected). **Nothing is accepted.** No `ACCEPTANCE RUN COMPLETE` exists at these bytes. This bulletin does not write COMPLETE; the sitting's composite will either produce one honest COMPLETE at the final bytes or an honest PARTIAL naming the exact failing step and resume command.

FACT: This sitting re-measures F0 at the tool level. The measured root cause at the delivered bytes (reproduced this sitting on Node v24.22.3, full stdout sidecar `/tmp/f0-repro-full.log` at repro time, then filed under `deliveries/receipts/`): `batteries/node.battery.mjs:785` reads `package.json` at top level, and `scripts/receipt-falsifier.mjs` `mkCopy()` does not copy `package.json` into the throwaway copy — the module-load ENOENT surfaces after the 37 already-registered tests (all pass) as an uncaughtException caught by the test runner, exit 1, which `dyingLaws()` classifies as UNRUNNABLE. The fix is in the tools (copy set + tolerant emission + local compiler), never in the laws; no law is weakened, deleted, or reclassified.

FACT (sitting addendum, packaging time): the composite reached step 13a green (receipt falsifiers F0–F14 ALL DIED; shell falsifiers FA–FF ALL DIED, FC dying again under the strengthened S25b) and stopped honestly at 13b on two named tool defects, both fixed this sitting (falsify-board's copy set + verdict parser). The sitting ends as an honest PARTIAL — `PARTIAL-2026-11-30.md` names the exact resume command. Nothing is accepted; no COMPLETE is claimed.
