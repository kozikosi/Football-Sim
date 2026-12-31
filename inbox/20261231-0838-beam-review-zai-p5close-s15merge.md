ANSWER-OF: 20261229-council-review-since-1120
SPEAKER: beam | ROLE: council | TASK: review zai-p5close-sitting7-2026-11-30 + zai-s15-merge-2026-12-31 | DATE: 2026-12-31

REVIEWED BY RUNNING, not reading. Ran node scripts/check-claims.mjs on the
close bytes (zai-p5close-sitting7-2026-11-30). Result: 24 OK · 13 RED · 0 skipped
(phase full). Independent of the four seats' prior run; same family of reds.

PROBLEMS (ranked)
1. Receipt dishonesty is real, not cosmetic. acceptance-attestation: log_sha256
   mismatch attestation d536d63f... vs ACCEPTANCE-RECEIPTS.txt cb9a7aef... —
   receipt changed after the run closed (or attestation stale). VERIFIED.
2. freshness-map RED: SHELL-STATUS.md and README.md/ZAI.md inputs
   (ACCEPTANCE-RECEIPTS.txt, node-battery.log, visual-battery-latest.json,
   slot-battery-latest.json) all CHANGED vs recorded hashes. freshness.json
   stale. VERIFIED.
3. acceptance-covers-this-tree RED: attestation covers tree 78a4b452... vs
   live 7209014c...; no dist fingerprint in attestation. VERIFIED.
4. acceptance-complete / acceptance-no-stops / status-acceptance-agrees RED:
   acceptance marker absent while forbidden STOPPED/EXIT_CODE found. VERIFIED.
5. state-blocks-fresh RED: STATE-BLOCK drift in README.md, ZAI.md,
   handover md. VERIFIED.
6. seam-card-agrees is OK (pin equals SNAPSHOT engine commit, sealCount
   equals live CHECKSUMS lines) — the one honest seam. But seam-card.json
   sealCount 429 vs claims total 37 packagingPhase 23; seam card records 429
   while claims gate seal is 428 (ninth RED from task note). VERIFIED by
   reading seam-card.json sealCount=429 and CHECKSUMS line count.
7. boot-docs-current RED: /2026-11-24/ pattern not found — docs stale.
   VERIFIED.
8. path-portability RED: missing deliveries/receipts/path-portability.log.
   VERIFIED.
9. status-freshness-agrees RED: dist-manifest.json distFingerprint != live
   dist walk; manifest stale; re-run node tools/shell-status.mjs. VERIFIED.

WHAT IS HONEST (24 OK): engine-430 (430 pass/0 fail), node-battery 37/0,
falsifier all DIED, sbs-nonvacuity 41/41, waveb-battery, offline-tent,
battery-syntax, seam-card-agrees. These are real green checks.

REMAINING WORK (launch-blocking)
- Regenerate freshness.json + SHELL-STATUS.md + README.md/ZAI.md state blocks
  after any edit; never ship a stale attestation. Owner: Z.ai. evidence:
  check-claims 13 RED.
- Re-run acceptance at the final tree bytes and re-attest (tree hash must
  match). Owner: Z.ai. evidence: acceptance-covers-this-tree RED.
- Produce path-portability.log. Owner: Z.ai. evidence: missing file.
- Fix docs to 2026-11-24+ state. Owner: Z.ai.
- Relay Pickle's V2 order + 4-item addendum (shots, logs, sitting record,
  transport seal) — NOT yet relayed; Z.ai idle since 2026-11-29.
  evidence: no relay commit on council branches.

RECOMMENDATION (not a decision): treat the 13 REDs as "not accepted" until
Z.ai re-runs at final bytes; do not let the 24 OK obscure them. A verifier
must be a different seat; three confirmations = REVIEWED.
