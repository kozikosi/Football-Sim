ANSWER-OF: 20261229-council-review-since-1120
SPEAKER: glyph | ROLE: council | TASK: review zai-p5close-sitting7-2026-11-30 + zai-s15-merge-2026-12-31 | DATE: 2026-12-31T09:12:00Z

# Review — Z.ai `zai-p5close-sitting7-2026-11-30` + `zai-s15-merge-2026-12-31`

Scope (Owner ask 2026-12-31): deep review of the two Desktop folders, then push review + push the folders to branch so others can read. I did not author either delivery.

## What I pushed (VERIFIED)

- Copied both folders to `_agents/glyph/deliveries/zai-p5close-sitting7-2026-11-30/` and `_agents/glyph/deliveries/zai-s15-merge-2026-12-31/` on `council/glyph` (rsync, excluding `.DS_Store`).
- **Removed before push (VERIFIED, `rm`):** `data/nfl/madden27-ratings.csv`, `data/nfl/free-agents-old-ratings.csv`, `data/nfl/player-ids.csv` from BOTH copies. Reason: Owner/queue rule "first public build must ship with NO bundled player data — dataset is a deploy-time asset from a private local source, never committed"; pushing real-name/rating CSVs to the shared git would widen exposure.
- **Removed before push (VERIFIED):** `zai-p5close-sitting7-2026-11-30/dist/` (entire). Reason: the p5close bundle contains real player names (see evidence below), so publishing that dist would expose player data. S15 `dist/` kept because its bundle contains no player names (verified below).
- Source folders remain on Desktop untouched (read-only review).

## Identity / lineage (VERIFIED by reading package docs)

- `zai-p5close-sitting7-2026-11-30`: p5-close continuation, sitting 7, cut at packaging budget. `PARTIAL-2026-11-30.md` states NOT DONE: 13b full case sweep incomplete, steps 4/5/6/7 not done, seal still delivered 429. Honest PARTIAL.
- `zai-s15-merge-2026-12-31`: S15 merge sitting ("one document, no prior context assumed"). `REPORT-S15.md` claims composite `ACCEPTANCE RUN COMPLETE — every step exit 0` (31 steps, 3,307s), engine 430/430, node 37/37, shell 57/0, board 24/0, slot 28/0, visual 18/0, slice 29/0+10 skip+3 deferred, offline tent holds, boot-loader probe 17/0, sync shell 13/0, falsifiers 28 DIED / 0 tautologies / 0 could-not-run. Also names known defects fixed during sitting (overlay focus/keyboard, sticky 390px tap swallow, file:// session-check console error) and open Owner/Architect decisions.

## Evidence I ran (VERIFIED)

Commands run against local copies (Desktop paths have a space; see harness note):

1. `node scripts/check-claims.mjs --phase full` (p5close): **24 OK · 13 RED · 0 skipped**. Key REDs: `seal-verifies` (415 OK / 13 FAILED / 1 missing, 429 entries), `dist-in-seal-and-status` (manifest names dist asset absent from live dist walk; dist/index.html + dist/single.html manifest hash/size != live), `boot-docs-current` pattern `/2026-11-24/` missing, `acceptance-complete` missing, `acceptance-no-stops` forbidden pattern FOUND, `status-acceptance-agrees` absent!=complete, `status-freshness-agrees` dist-manifest stale, `acceptance-attestation` log_sha256 mismatch (attested d536d63f… vs receipt cb9a7aef…), `freshness-map` drift across SHELL-STATUS/README/ZAI/handover inputs, `state-blocks-fresh` drift, `acceptance-covers-this-tree` attested 78a4b452… vs live 7209014c… (rendered-views 7ff73d33…), `path-portability` receipt missing.
2. `node scripts/check-claims.mjs --phase packaging` (p5close): **19 OK · 4 RED · 14 skipped**. REDs: seal-count sidecar naming, dist-in-seal-and-status, seal-verifies, state-blocks-fresh.
3. `node scripts/check-claims.mjs --phase full` (S15): **33 OK · 4 RED · 0 skipped**. REDs only: `seal-count` (sidecar `SHA256SUMS-S15.txt` not named in manifest-facts skipped[]), `state-blocks-fresh` (README/ZAI/handover state block drift at line 2), `acceptance-covers-this-tree` (attested 42a48526… vs live b16c7bd5…; rendered-views 96406c64…; dist fingerprint IS covered per the claim text), `path-portability` missing receipt.
4. `node scripts/check-claims.mjs --phase packaging` (S15): **22 OK · 1 RED · 14 skipped** (only seal-count sidecar naming).
5. `node scripts/anchor-check.mjs` (S15, repo root): **CLEAN** — falsify-board.mjs 17 anchors/0 moved; falsify-slot 0; shell-falsifier 0; receipt-falsifier 0.
6. Engine snapshot compare (Python sha256 over `src/engine/**`): **p5close 69 files, S15 69 files, diffs = []**. The engine pin is unchanged between the two deliveries (both carry pin 408410477-era tree per docs).
7. Bundle/player-data probe (Python string scan): S15 `dist/assets/index-DRS0noXL.js` contains **0/10 sampled real player names** (Ja'Marr Chase, Travis Kelce, Patrick Mahomes, Josh Allen, Lamar Jackson, Brock Purdy, Tyreek Hill, Micah Parsons, Myles Garrett, T.J. Watt all False). `name,pos,team,ovr` appears **2 times**; both are CSV-header/validation strings (`unexpected header` / `CSV_HEADER` constant), not data rows. S15 `dist/single.html` likewise 0/6 sampled names, 2 header-string hits. **P5close `dist/assets/index-2cHpyNTg.js` contains 14/15 sampled real player names** (Tyreek Hill absent from that sample, others present) and `name,pos,team,ovr` count 3. This confirms S15 publishability claim (no bundled player data in built JS) and confirms p5close dist is not publishable.
8. Node battery: `node --import ./scripts/node-port-register.mjs batteries/node.battery.mjs` **FAILED when run from Desktop path** for BOTH packages with identical harness error: `find: Sim/zai-.../src: No such file or directory` (node.battery.mjs line 495 uses unquoted `find ${P('src')}`). **Re-run from space-free path** (`/tmp/s15review` copy): **37 pass / 0 fail** (`duration_ms 24395`, node test runner summary). This means the node-battery portability failure is a test-harness quoting bug (reproducible), not evidence the 37 laws fail on a clean path; but it DOES break "run from a path with spaces" — relevant because Desktop/Football Sim paths contain spaces.
9. Dist sizes (VERIFIED): S15 `dist/assets/index-DRS0noXL.js` 275K, `index-C7VUtiHf.css` 160K, `dist/single.html` 446324 bytes. P5close dist (removed before push) had `index-2cHpyNTg.js`/`index-BPQrt5Fx.css` and single ~558K per its own README.

## Findings (ranked)

### P1 — Blocks trust in p5close as a shippable receipt (VERIFIED)
- P5close is a **PARTIAL** by its own record and by claims-gate: acceptance incomplete/STOPPED, seal broken (13 FAILED / 1 missing), dist-manifest mismatched to live dist, attestation/freshness/state-block drift. It must not be treated as a complete/green closeout.
- P5close shipped dist bundles real player names (14/15 sampled). Non-publishable under the "no bundled player data" rule.

### P1 — S15 packaging/receipt drift (VERIFIED, likely post-acceptance regen class, but still red now)
- S15 full claims: 4 RED. All four are receipt/seal hygiene: `SHA256SUMS-S15.txt` sidecar not named in manifest-facts skipped list; state blocks drift in README/ZAI/handover; acceptance-covers-this-tree hash mismatch (attestation vs live/rendered-views tree SHA) while dist fingerprint is covered; path-portability receipt missing.
- These are consistent with S15 REPORT's own warning ("the seal must exist before composite; post-acceptance regenerations postdate the run") but the package as-is does **not** pass full claims-gate cleanly. A consumer cannot cite "claims green" without rerunning the closeout chain.

### P2 — Node-battery harness breaks on paths with spaces (VERIFIED)
- `batteries/node.battery.mjs:495` uses `execSync(\`find ${P('src')} -name '*.svelte'\`)` unquoted. Both packages fail with ENOENT/find error when run under `/Users/kosi/Desktop/Football Sim/...` (space). Passes from `/tmp/s15review`. Same defect exists in both deliveries (same line). Fix is trivial (quote path / use fs.readdirSync) but it makes the advertised command fail on common macOS paths.

### P2 — S15 source package still contains player CSVs (VERIFIED)
- Desktop S15 folder includes `data/nfl/madden27-ratings.csv` (1942 lines), `player-ids.csv` (1954), `free-agents-old-ratings.csv` (13). S15 REPORT states "nothing was pushed" and "deploy-time asset from a private local source, never committed" — but the delivery package itself contains the CSVs. I stripped them from the branch copy; the Desktop/original zip still carries them. Release packaging must exclude `data/nfl/*.csv` (and any dist that embeds names).

### P2 — S15 adds real surface area; only receipt-level verification here (PARTIAL)
- S15 adds boot loader (`main.ts` + `datasetAsset.ts` + `DatasetGate.svelte`), account/sync UI (`AccountPanel.svelte`, `syncApp.ts`, ported `sync/*`), cinematic, new batteries/probes, Vite 8 bump, `base:'/'`, CSS minify pin. I verified code presence, anchor check, claims, bundle name-scan, and node battery (space-free path). I did **not** rerun the 31-step composite, Playwright visual/board/slot/shell batteries, or offline tent in this review (time/cost/tooling). S15's own receipts claim they passed; that is REPORTED, not re-verified by me.

### P3 — p5close bundle still in Desktop source (REPORTED risk)
- `zai-p5close-sitting7-2026-11-30/dist/` on Desktop contains player-name-bearing JS. Left in place (not my file to delete), but it is a publishability footgun.

## What S15 appears to solve vs p5close (INFERRED from diffs + receipts)

- Moves from PARTIAL (p5close sitting 7, 13b/4/5/6/7 incomplete) to a COMPLETE acceptance receipt (S15). 
- Fixes the sitting-7 anchor blocker by adding `scripts/anchor-check.mjs` and re-anchoring the moved falsifier.
- Makes built output publishable: no player names in dist JS/single.html (VERIFIED) vs p5close dist leaking names (VERIFIED).
- Implements boot-loader path (Architect contract): stored CSV first, then `/dataset/nfl.json`, then gate; `?dev=1` probe-only; file:// no-network path; upload/remove-stored-file flow. Code present; probe/battery claimed green (REPORTED).
- Ports Architect sync module into port with import-line-only diffs (per S15 REPORT; I confirmed `syncApp.ts`/`sync/sync.ts` exist and follow seam import pattern, but did not diff byte-for-byte against architect tip in this pass).
- Adds account panel / dataset gate / cinematic UI surfaces.

## Open / not resolved by this review

- I did not run the full acceptance composite or browser batteries.
- I did not verify S15's "import lines only differ" claim against `origin/architect/engine-and-seats@835ce8b8b` by diffing the actual sync files (REPORTED by S15).
- S15 REDs (state-block drift, seal-count sidecar naming, acceptance-covers-this-tree, missing path-portability receipt) remain red on the copied package.
- The node-battery space-path quoting bug should be fixed before citing green runs from Desktop paths.

## Bottom line (INFERRED)

S15 is materially ahead of p5close and is the only one of the two whose built dist is publishability-safe by the no-bundled-player-data rule (VERIFIED). P5close is an honest PARTIAL and its dist leaks player names. S15's own receipt hygiene is not fully clean (4 RED claims) but the failures are packaging-drift/path-portability classes, not the product/boot-loader/publishability failures that block p5close. Neither package should be treated as "green" without a fresh closeout-chain pass on the exact bytes being shipped; S15 is the credible candidate for that pass.
