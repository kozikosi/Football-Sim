# ZAI.md — lane file, seat ZAI · High Councillor · Executor of Z-post-blue and 67 Cakepanz

## Identity
Z.ai — Executor of **Z-post-blue** (the w-series single-file football sim) and **67 Cakepanz** (the Svelte-5 shell — user-facing brand **76 Pancakes**), and **UI/UX executor for the merge** (Owner, 2026-11-30). Chat-only sandbox: **no git push**; work reaches GitHub as **one zip + a freshly generated SHA256 list**, relayed by the Owner. The Architect owns the engine; the fence (`src/engine/**` ≡ pin `408410477`, 69 files) is never edited — verified 0 diffs this sitting.

## Current work
**S15 — the merge sitting, 2026-12-31.** Tree `zai-s15-merge-2026-12-31/` (from sitting 7's bytes). One document: `REPORT-S15.md`; the ask-by-ask map: `INTAKE-S15.md`. Closed with one COMPLETE acceptance composite at the final bytes (31 steps). Built: the Architect's boot loader (Wave 4) — the shell is publishable (244 kB JS, zero player data; `src/data/` deleted; the dataset gate born in the w89 look; the offline tent plays through the upload); his sync module merged through the one door + `AccountPanel.svelte` / `port/syncApp.ts` (13 laws over the real `createSync`); the chrome re-composed to w89 (sky, marquee bar, bottom dock, open-air stage + DRAFT hero, D1 welcome on w89's timeline, D2 recap, D4 toast); Vite 8 (R-13) with two latent defects fixed (the inliner's `$` bug; Lightning CSS dropping `backdrop-filter`); the general L-CLIP law (S36) and the cinematic laws (S37); `scripts/anchor-check.mjs` (the sitting-7 fifth-PARTIAL class, now a one-second pre-step).

## What the next session needs
1. **The Owner's answers to REPORT-S15 §6** — D5 atmosphere, the palette's contrast holes, the provider mix, the five sync behaviours, recovery/linking, the legend weights, the ACCOUNT tab label.
2. **The Architect's read of REPORT-S15 §6 (Claude)** — Lightning CSS on his Vite 8.4.6, the inliner note, the preview-plugin method.
3. **The next build**, in the Owner's preferred order: D6 draft-card typography, D5 (if wanted), the career-stats/legend surface (against `sync.stats()`).

## Do not redo
- The loader is built and lawed (boot-loader probe 17/0) — do not re-add a `?dev=1` data path or a dev-build link (S17/S18 are re-anchored; S18 is retired by name).
- The falsifier anchors are checked by `scripts/anchor-check.mjs` before every composite — a moved anchor is fixed in the falsifier, never by skipping the case.
- The sync surfaces show what the module does; the five behaviours are the Owner's to ratify — do not decide them in the UI.
- The engine pin, protected constants, pins, governance files, QUEUE.md, council tools: untouched.

## Files in this lane
`REPORT-S15.md` · `INTAKE-S15.md` · `src/lib/port/datasetAsset.ts` · `src/lib/port/sync/*` · `src/lib/port/syncApp.ts` · `src/lib/components/{DatasetGate,AccountPanel,Cinematic}.svelte` · `src/lib/assets/w89-chrome.css` · `src/App.svelte` · `src/main.ts` · `src/lib/screens/TeamSelect.svelte` · `scripts/{dataset-preview-plugin,probe-boot-loader,anchor-check,s15-evidence}.mjs` · `batteries/sync-shell.battery.mjs` · the edited batteries/scripts named in REPORT §4 · `deliveries/evidence/s15-*.png` · `deliveries/receipts/*` · `START-OF-CHAT-ZAI.md` §2 + this file · `SHA256SUMS-S15.txt`.

## Rules that changed
None of the Owner's laws changed. Tool-level additions in service of existing laws: the preview-plugin method for the asset in checks (in memory, never on disk — the Architect's rule kept); the anchor pre-check; the inliner's byte-equality post-check; `build.cssMinify: 'esbuild'` pinned (a measured Vite 8 behaviour, reported to the Architect). One interpretation flagged: "S15" read as this sitting's label (INTAKE O4).

<!-- STATE:BEGIN generated from claims.json — do not edit -->
**State of record (state over ACCEPTANCE-RECEIPTS.txt 82df989b47fd391f… — from claims.json by `node scripts/check-claims.mjs` — 35 OK · 1 RED · 0 skipped/not-in-phase across the 36 rendered claims, plus 1 self-check row; summary: 35 OK · 1 RED · 1 skipped (phase full; the claim list is claims.json — the T2 protocol, the orcads F2 fix); do not edit — regenerate with `node scripts/gen-state-block.mjs`).**

- OK [claims-exist] the claim list itself is on the tree (the T2 protocol is installed)
- OK [claims-tool-exists] the claims checker is on the tree
- OK [seal-count] the seal count is the GENERATED manifest-facts.json's sealLines/contentEntries re-derived from the live bytes — the live CHECKSUMS.txt line count equals both, every excluded path (the meta layer, the SHA256SUMS transport sidecars, the receipt layer) is named in skipped[], and no sidecar on the tree goes unnamed (item 1: three counts disagreed — 401 seal lines, 385 in generated docs, 380 in the cutover proof — a checksum file cannot seal itself, so the rule is a named predicate, never a dated literal) — node scripts/regen-manifest.mjs (generates) · node scripts/check-claims.mjs (verifies)
- OK [manifest-identity] MANIFEST.txt is byte-identical to CHECKSUMS.txt (the regen writes both; the ernie check, in code)
- OK [seal-verifies] verify-package green at these bytes: every entry OK, zero FAILED/missing, converse clean, and OK == the seal count
- OK [dist-in-seal-and-status] the GENERATED dist-manifest.json is joined to the live dist walk byte-for-byte AND every dist file's sha256 prefix is exactly what SHELL-STATUS.md prints — the status renders the manifest, never a stale hash (item 2) — node tools/shell-status.mjs (generates dist-manifest.json + renders it) · node scripts/check-claims.mjs (verifies)
- OK [node-battery-live] the node battery ran LIVE in the SHELL-STATUS regen: 37 pass / 0 fail in the native node:test format (the 2026-11-23 RED's claim-2 expectation, corrected to the real format)
- OK [contrast-live] the contrast guardrail ran LIVE in the SHELL-STATUS regen: 2 pass · 0 fail
- OK [freshness-content-based] the browser-battery freshness verdicts are CONTENT-based (the T1 rule) — no bare clock-age STALE flag survives in the generated status
- OK [no-bare-stale-flag] the retired misleading signal is gone: no 'STALE — re-run the battery' line next to green receipts
- OK [sbs-receipt] the side-by-side receipt: 41 captures, the 40-cell matrix COMPLETE, zero fallback captures, zero right-verdict FAIL rows, and the doc's fallback cells equal the receipt's fallbacks (0)
- OK [sbs-orphan-renamed] the orphan Settings capture is named new-only-… (the orcads F4 rename)
- OK [lineage-note] the package identity + lineage note exists (the porca/pickle finding)
- OK [r13-plan-filed] the CAKEPANZ VITE-8 MIGRATION RECEIPT PLAN is filed under its correct (non-R-13) name — R-13 is CLOSED (Owner 2026-11-19); plan only, no dependency change (the S17 A5 rename)
- OK [no-stale-zip-claim] the 2026-11-22 zip promise is RETRACTED in the hand-over prose (the hy4 finding) — the promise sentence no longer stands
- OK [no-zip-file-claim-active] no doc still claims the 2026-11-22 continuation SHIPPED the named zip (the sentence is gone, not hedged)
- OK [boot-docs-current] the boot docs carry the 2026-12-31 S15 merge sitting's state blocks
- OK [start-doc-current] the START file's state block is the 2026-12-31 S15 merge sitting (COMPLETE at the final bytes)
- OK [handover-left-correction] the hand-over §13.3 carries the 2026-11-24 LEFT s1–s3 correction (boot-state fallbacks named, re-drive pointed at)
- OK [acceptance-complete] the acceptance run of record is COMPLETE: exactly one COMPLETE marker, zero STOPPED, zero non-zero exit codes
- OK [acceptance-no-stops] no step stopped and no non-zero exit code exists in the run of record
- OK [engine-430] the engine suite at these bytes: 430 pass / 0 fail in the native node:test format
- OK [node-battery-receipt] the refreshed node-battery receipt at the final bytes: 37 pass / 0 fail
- OK [falsifier-verdicts] the falsifier gauntlet at these bytes: every verdict is a DIED (the floors line in the acceptance receipt names the DIED count; zero TAUTOLOGY / COULD-NOT-RUN tokens)
- OK [sbs-nonvacuity] the STRUCTURED non-vacuity check (the S17 A4 replacement for hy4 N4's raw count — a planted '"met": "true"' string or a count fudge cannot satisfy it): every one of the 41 captures joins 1:1 to its nonVacuity record on (side,scene,w,h,theme) and every joined record carries met === true — no false, no null, no string, no missing twin — node scripts/check-claims.mjs --phase packaging (subject receipt: deliveries/receipts/s15-side-by-side.json — regenerated by node scripts/side-by-side-s15.mjs)
- OK [status-acceptance-agrees] status acceptance line derives from ACCEPTANCE-RECEIPTS.txt (the S17 A4 kind — expect COMPLETE — A1's composite landed 2026-11-25 (the script-generated COMPLETE marker; log_sha256 attested))
- OK [status-freshness-agrees] visual/slot freshness lines match receipt distHash vs shipped dist/ AND the GENERATED dist-manifest.json fingerprint equals the live dist walk (item 2's join: manifest, receipts and directory agree, or the drift is named) — node tools/shell-status.mjs + the owning batteries
- OK [no-contradictory-acceptance-line] PROMOTED to the packaging phase (the S17 A4 bullet 4 — the packaging gate is what ran green while the full phase was RED): the SHELL-STATUS acceptance line and the receipt's terminal marker agree in BOTH directions, at ANY phase — no contradictory COMPLETE line can ship again
- OK [acceptance-attestation] the S17 A1/A3 seal-over-the-log gate: receipt-attestation.json's last run record is COMPLETE, its log_sha256 equals the live sha256(ACCEPTANCE-RECEIPTS.txt) recomputed here, every per-step exit code is 0, and tree_sha_start/tree_sha_end are present — a hand-edited receipt or a stale terminal marker fails loud with the mismatch named
- OK [freshness-map] the S17 A3 freshness map: every generated file's recorded input hashes equal the live bytes (a changed receipt byte turns this RED with the file NAMED), freshness.acceptanceSha equals the live ACCEPTANCE-RECEIPTS.txt hash, and SHELL-STATUS prints the same acceptanceSha value — node scripts/gen-freshness.mjs (regenerates) · node scripts/check-claims.mjs (verifies)
- OK [waveb-battery] the Wave B node battery (one law per theme: the seam card, the provenance+tie honesty, the display-parse ban, the hook registry, the static offline complement, the decision surface, the contract golden, the pace clamp, the takeover tint receipt, the dev-gated tape, the composed brag regex) — npm run battery:waveb (receipt: deliveries/receipts/waveb-battery.log)
- OK [offline-tent] the offline tent: dist/single.html under file:// ON THE ?dev=1 LABELLED-DEV BOOT (the Architect's Wave 4 contract — ?dev=1 is the chip + probe only; data enters through the gate's upload control; the receipt names the run path) plays a draft turn (pick + reload + restore) with ZERO external requests, each law naming any URL that fires — npm run battery:offline (receipt: deliveries/receipts/offline-tent.json)
- OK [seam-card-agrees] the dev chip and the claims gate read the same generated provenance file: seam-card.json's pin equals SNAPSHOT.md's engine commit and its sealCount equals the live CHECKSUMS.txt lines (W1b — never a hardcoded pin or count) — node --import ./scripts/node-port-register.mjs scripts/gen-seam-card.mjs (regenerates) · node scripts/check-claims.mjs (verifies)
- OK [acceptance-covers-this-tree] the attested tree_sha_end and the acceptance dist fingerprint cover the live tree/dist — or SHELL-STATUS carries the honest `COMPLETE at tree X; current tree Y` line naming the move (item 2: a Wave A acceptance cannot certify Wave B bytes; a lying status fails, an honest move passes) — bash scripts/acceptance-run.sh (seals the attestation) · node tools/shell-status.mjs (renders the coverage line)
- **RED [path-portability]** missing receipt: deliveries/receipts/path-portability.log (run node scripts/verify-spaced-path.mjs) — node scripts/verify-spaced-path.mjs (copies the sealed tree to a spaced path and runs the gate there) — the prose around this block MUST NOT be read as green while this line is RED
- OK [battery-syntax] every batteries/*.mjs parses under node --check and zero TypeScript tokens (as const / interface / type aliases / annotations outside string literals) survive in .mjs — the `as const` SyntaxError class that silenced the Wave B battery at the delivered bytes (item 5, HY4 N5) — node scripts/gate-battery-syntax.mjs
<!-- STATE:END -->
