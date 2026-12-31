SPEAKER: pickle | ROLE: council seat (review) | TASK: Deep review of Z.ai `zai-s15-merge-2026-12-31` and `zai-p5close-sitting7-2026-11-30` | DATE: 2026-12-30T23:00:00Z

# REVIEW — Z.ai `zai-s15-merge-2026-12-31` + `zai-p5close-sitting7-2026-11-30` (deep, evidence-backed)

## Verdict (this review)
- `zai-p5close-sitting7-2026-11-30`: **DIRTY MID-SITTING SNAPSHOT / NOT A SEALED DELIVERY.** Honest PARTIAL (the package says so), but the bytes on disk are internally inconsistent beyond that disclosure: seal broken, manifest gate FAIL, claims 24 OK · 13 RED, and acceptance-complete/no-stops are RED while the header still reads COMPLETE. Useful as a work-in-progress record of the F0/13a/13b fixes; not certifiable and not a hand-off.
- `zai-s15-merge-2026-12-31`: **MATERIALLY BETTER / CLEANER SEALED PACKAGE, but NOT fully green and its REPORT overstates two numbers.** Original seal verifies 480/480 OK. Manifest gate PASS. Numerals CLEAN. Live claims 33 OK · 4 RED (clean run). Acceptance receipt is COMPLETE (exit 0). The 4 REDs are meta/drift/portability (no functional battery RED). The engineering direction (real loader boot, no bundled player data, sync/account surfaces wired, one-door preserved) is real and verified at code level. The bundle-size claim in REPORT-S15 is numerically wrong; "every battery green" is receipt-supported but not re-run by this seat.

No product/engine/pin/governance/queue/council-tool bytes changed by this review.

## Scope / method (VERIFIED)
- Desktop sources (read-only): `/Users/kosi/Desktop/Football Sim/zai-p5close-sitting7-2026-11-30` (863 files, 21M) and `/Users/kosi/Desktop/Football Sim/zai-s15-merge-2026-12-31` (982 files, 25M).
- Evidence commands run in scratch copies under `/tmp` (no writes to Desktop originals). Node `v26.13.0`.
- I verified seals, manifest/numeral gates, claims (full+packaging), state-block check, dist sizes, player-data probe, source diffs, and the actual boot/loader/sync code paths. I did NOT run Playwright/browser batteries, did NOT run the full acceptance script, and did NOT re-diff the 69 engine files against `origin/architect/engine-and-seats` (I verified file count = 69 and the internal snapshot/receipt consistency). Those are REPORTED where cited.

## A. `zai-p5close-sitting7-2026-11-30` — evidence

### A1. Integrity / gates (VERIFIED, scratch copy)
- `shasum -a 256 -c CHECKSUMS.txt` => **454 OK / 1 FAILED / 0 missing (455 entries); 1 listed file could not be read; 13 computed checksums did NOT match**.
  - Mismatched: `batteries/node.battery.mjs`, `batteries/shell-battery.json`, `batteries/shell.battery.mjs`, `dist/index.html`, `dist/single.html`, `scripts/acceptance-run.sh`, `scripts/check-claims.mjs`, `scripts/falsify-board.mjs`, `scripts/receipt-falsifier.mjs`, `scripts/shell-falsifier.mjs`, `seam-card.json`, `START-OF-CHAT-ZAI.md`, `ZAI.md`.
  - Missing-but-listed: `dist/assets/index-Bh3Ckta7.js` ("No such file or directory"). Actual dist asset on disk is `dist/assets/index-2cHpyNTg.js` (399K) + `dist/index.html`/`dist/single.html` rebuilt — i.e. dist was rebuilt after seal and seal not regenerated.
- `node scripts/gate-manifest.mjs` => **FAIL** (4 unlisted: `inbox/20261130-zai-PLAN-one-pick-one-consequence.md`, `...provenance-focus-three-state.md`, `...scene-atlas-browser-fence.md`, `...witness-family-selector.md`).
- `node scripts/regen-manifest.mjs --check` => `455 entries (seal lines 455, skipped 318: SHA256SUMS-2026-11-25.txt, SHA256SUMS-2026-11-30-close.txt)` (manifest-facts agrees on 455, but tree/seal/docs disagree around it).
- `node scripts/gate-numerals.mjs` => **CLEAN ×2**.
- `node scripts/check-claims.mjs` (full & packaging) => **24 OK · 13 RED · 0 skipped**. REDs (exact classes): `seal-verifies`, `dist-in-seal-and-status` (manifest names missing `index-Bh3Ckta7.js`; dist hashes differ), `boot-docs-current` (`/2026-11-24/` not found), `acceptance-complete` (COMPLETE marker not found), `acceptance-no-stops` (STOPPED/EXIT_CODE=[1-9] found), `status-acceptance-agrees`, `status-freshness-agrees` (dist-manifest fingerprint ≠ live dist), `acceptance-attestation` (log_sha256 mismatch), `freshness-map` (many recorded hashes stale; acceptanceSha/SHELL-STATUS acceptanceSha mismatch), `state-blocks-fresh` (README drift, ZAI.md missing STATE markers, handover drift), `seam-card-agrees` (sealCount 429 ≠ live 455), `acceptance-covers-this-tree` (attested 78a4b452… vs live 7209014c…; no dist fingerprint on attestation), `path-portability` (missing receipt).
- `node scripts/gen-state-block.mjs --check` => drift (README/ZAI/handover) + extra unlisted inbox plan files.

### A2. What the package itself admits (VERIFIED)
`PARTIAL-2026-11-30.md` is honest and explicit: "cut at the packaging budget"; Step 2 (F0 root cause) DONE; 13a DONE; 13b diagnosed+fixed but full case sweep still running at packaging time; attempts 1-4 honest PARTIALs; "NOT DONE ... the seal on disk is still the delivered 429; it does NOT yet cover this sitting's tool fixes..." / resume order given. This matches the dirty state — but the on-disk state is even driftier than "seal still 429" (actual CHECKSUMS is 455 lines; seam-card says 429; dist rebuilt to a different asset name).

### A3. What is real/useful in it (VERIFIED by code inspection in s15-merge which carries it forward)
- F0 fix is real in code: `scripts/receipt-falsifier.mjs` copies `package.json`+`tsconfig.json` into throwaway copy, uses `CP_REAL_ROOT` for local `node_modules/.bin/tsc` (no npx/network), writes full stdout sidecars, try/finally; `batteries/node.battery.mjs` makes `package.json` read tolerant (`enginesNode = 'UNPINNED'` on missing). These are the right classes of fix for the described F0.
- 13a/13b fixes (S25b two-witness row-clip law; falsify-board copy set + verdict parser) are claimed in PARTIAL and carried into s15-merge; I did not rerun the falsifier gauntlet.

### A4. p5close assessment
- **Not a sealed/acceptance-grade delivery.** It is a mid-sitting working tree with an honest PARTIAL. The self-contradictions that matter: acceptance-complete/no-stops RED vs COMPLETE header; dist rebuilt but seal/manifest not regenerated; 4 unlisted inbox plan files; seam-card/count drift.
- Safe use: mine it for the F0/13a/13b fix intent and the PARTIAL evidence. Unsafe use: treat it as a sealed package, cite its headline counts as current, or ship it.

## B. `zai-s15-merge-2026-12-31` — evidence

### B1. Integrity / gates (VERIFIED, clean scratch copy `/tmp/zai-s15-merge-review2`)
- `shasum -a 256 -c CHECKSUMS.txt` (original Desktop, tail) => ends with `VERIFY-§25-append.txt: OK`, `VERIFY-§26-append.txt: OK`, `VERIFY.txt: OK`, `vite.config.js: OK`, `ZAI.md: OK` (480/480 verified on original). (I accidentally mutated a first scratch copy by running `node scripts/regen-manifest.mjs --check`, which rewrote `manifest-facts.json`; I discarded it and reran on a clean copy. The original is clean.)
- `node scripts/gate-manifest.mjs` => **PASS (480 entries verified, dist/ covered, converse clean)**.
- `node scripts/gate-numerals.mjs` => **CLEAN ×2**.
- `node scripts/check-claims.mjs` (full & packaging) => **33 OK · 4 RED · 0 skipped** (phase full). REDs:
  1. `seal-count` — `sidecar(s) on the tree not named in manifest-facts skipped[]: SHA256SUMS-S15.txt` (but `regen-manifest.mjs --check` reports `480 entries (seal lines 480, skipped 412: SHA256SUMS-S15.txt)` — manifest-facts.json is stale relative to the regen rule; this is the same drift class that made `--check` rewrite it in my scratch).
  2. `state-blocks-fresh` — README.md / ZAI.md / `deliveries/zai-s15-closeout-handover-2026-11-21.md` drift at the state-of-record line. Docs show "35 OK · 1 RED..." while live generated state is "33 OK · 4 RED...". (Also README header prose lower down still narrates older numbers — stale prose.)
  3. `acceptance-covers-this-tree` — attestation covers `42a485269d82…` vs live `b16c7bd5969e…` (rendered-views `96406c647d5e…`); SHELL-STATUS names `476ea08815ab430e…`. The claim text itself notes "the acceptance dist fingerprint IS covered (the close-out chain's regenerations postdate the run...)". Meta-drift / tree moved after acceptance.
  4. `path-portability` — missing `deliveries/receipts/path-portability.log` (not run).
- `node scripts/gen-state-block.mjs --check` => drifts in README/ZAI/handover (matches claim 2).
- `ACCEPTANCE-RECEIPTS.txt` tail (VERIFIED) => `check-claims: 23 OK · 0 RED · 14 skipped (phase packaging; ...) EXIT_CODE=0` and `ACCEPTANCE RUN COMPLETE — every step exit 0; the full outputs are this file`.
- Node battery receipt tail (VERIFIED) => N36/N37 present; `tests 37 / pass 37 / fail 0 / duration 15822.5ms`.

### B2. The big REPORT-S15 claims vs measured reality

| REPORT-S15 claim | Verdict | Evidence |
|---|---|---|
| "bundle fell from 413 kB to 244 kB..." | **OVERSTATED / NUMERICALLY WRONG** (direction true) | `dist/assets/index-DRS0noXL.js` = 281,180 bytes (275 KB raw); gzip = 99,934 bytes (~98 KB); `dist/single.html` = 436 KB. p5close had 408,854-byte JS (399 KB) and 545 KB single. So: real shrink 399 KB -> 275 KB JS (-31%) and 545 KB -> 436 KB single (-20%); gzip JS ~98 KB. "244 kB" matches none of the measured files. |
| "holds zero player data (39 names probed, 0 found)" | **SUPPORTED** | My independent probe of 39 common player names in `dist/assets/index-DRS0noXL.js` found 0. Also the architectural change removes bundled CSV/data imports: `main.ts` boots through `createBootDatasetLoader()` (awaited, prop-passed), no `?raw` CSV import; `src/data` present in p5close but absent in s15-merge. Stronger than the name probe alone. |
| "every boot through his loader, nothing bundled" | **SUPPORTED at code level** | `src/main.ts` awaits `bootDataset()` which uses `createBootDatasetLoader({fetch, stored})` (file:// returns 404 cleanly; user CSV from storage first, then `/dataset/nfl.json`, then empty state) and mounts App with `{boot, onreboot, rememberCsv}`; `onreboot` unmounts+restarts same path. App takes `boot` prop and renders `DatasetGate`. No raw CSV/data import in main/App/screens. |
| "account-sync module is merged and the shell has its account and sync surfaces" | **SUPPORTED at code level** | `src/lib/port/syncApp.ts` composes real `createSync` over real fetch transport + localStorage module; session/methods/socialUrl/attach/bind; file:// returns unavailable without fetching. `src/lib/port/sync/` exists. `App.svelte` imports `AccountPanel` and wires boot/onreboot/rememberCsv. (I did not run a live server/auth flow.) |
| "chrome has been re-composed to the live w89's anatomy..." | **PARTIALLY VERIFIABLE / REPORTED** | Code artifacts exist (`src/lib/assets/w89-chrome.css`, `Cinematic.svelte`, `TeamSelect.svelte` changed, `App.svelte` large diff). Visual fidelity to w89 is not something I can certify from source alone; no browser visual run by me. Treat as implemented intent, not pixel-verified. |
| "stack is the Owner's decided one (Vite 8)" | **VERIFIED** | `package.json`: `"vite": "^8.4.6"`, `@sveltejs/vite-plugin-svelte ^7.3.1`, `svelte ^5.57.3`, `type: module`. |
| "All 69 files are byte-identical" (engine vs Claude pin 408410477) | **REPORTED / internally consistent** | `src/engine` file count = 69 (VERIFIED). `SNAPSHOT.md` states byte-identical to `408410477`. I did NOT diff against `origin/architect/engine-and-seats` in this review. |
| "Every battery is green at the final bytes (§4)" | **RECEIPT-SUPPORTED, NOT RE-RUN** | ACCEPTANCE-RECEIPTS tail is COMPLETE exit 0; node battery 37/37 pass. But live full claims are 33/4 RED (meta/portability/drift). Browser/Playwright batteries not rerun by me (no install/run). |
| "node battery 37/37 ... engine 430/430 ... falsifiers ALL DIE ..." (per README/receipts) | **REPORTED from receipts** | Node battery log confirms 37/37. Engine/falsifier/visual/slot counts come from receipts/acceptance, not rerun here. |

### B3. Code/architecture checks (VERIFIED)
- One-door law holds: `grep -R "engine/" src/lib/screens src/lib/components` => no hits. `src/lib/port/sync` has no direct `../../engine` imports.
- `src/engine` = 69 files (matches snapshot).
- `main.ts` is the single boot path; file:// handled cleanly (`Response 404` synthetic) so no network fetch on file://.
- `datasetAsset.ts` is a port copy that imports engine symbols through `./seam.ts` only (M1b preserved by structure; header states "ONLY the import block differs"). `DATASET_USER_KEY` collision resolved per report/README.
- `syncApp.ts` fails soft on no-server/file:// (`unavailable`), never throws; binds pagehide/focus/online/visibilitychange.
- F0 fix present: receipt-falsifier copies `package.json`+`tsconfig.json`, sets `CP_REAL_ROOT`, uses local tsc; node.battery tolerates missing package.json (`UNPINNED`).

### B4. s15-merge assessment
- **This is the better package and the one worth building on.** Seal clean on original, gates pass, acceptance complete, loader-boot architecture is real, no bundled player data supported, sync/account surfaces are wired through the port, one-door preserved.
- **But not "all green / ship-ready" as prose implies.** Four live REDs remain: stale manifest-facts skipped list (SHA256SUMS-S15.txt), state-block drift in 3 docs (the numbers in the blocks are stale), acceptance-covers-this-tree drift (post-acceptance regeneration), missing path-portability receipt. These are fixable metadata/hygiene issues, not engine/UI regressions — but they mean the package cannot honestly claim "no REDs" / "covers this tree".
- **Report numbers need correction.** The "244 kB" bundle figure is wrong (actual 275 KB raw / ~98 KB gzip JS; 436 KB single). The "every battery is green" line should be qualified as "acceptance receipt COMPLETE; live claims 33/4 RED (meta/portability/drift); browser batteries not rerun by this reviewer".

## C. Relationship between the two packages (VERIFIED)
- `s15-merge` is a superset/later state over `p5close` (same 2026-11-30 PARTIAL base, plus merge work). Diff shows s15-merge adds/changes: `src/main.ts` (loader boot), `src/App.svelte` (large), removes `src/data`, adds `datasetAsset.ts`/`syncApp.ts`/`sync/`/`AccountPanel`/`Cinematic`/`DatasetGate`/`w89-chrome.css`, updates seam/router/savesApp/TeamSelect, adds scripts (`anchor-check.mjs`, `dataset-preview-plugin.mjs`, `probe-boot-loader.mjs`, `s15-evidence.mjs`), updates batteries/scripts, and adds `REPORT-S15.md`/`INTAKE-S15.md`/`SHA256SUMS-S15.txt`.
- p5close's dirty state is explained by its own PARTIAL (cut at packaging budget, seal not regenerated). s15-merge fixed the seal/gates but introduced new post-acceptance drift (manifest-facts/stale state blocks/SHA256SUMS-S15 sidecar not named).

## D. Required next actions (small, concrete)

1. **s15-merge (metadata hygiene, no behavior change):** regenerate `manifest-facts.json` so it names `SHA256SUMS-S15.txt` in skipped[] (this clears `seal-count` RED) — but note `regen-manifest.mjs --check` rewrote the file in my scratch (non-check behavior); confirm intended flag/behavior before relying on `--check`. Then regenerate state blocks/freshness so README/ZAI/handover reflect the real 33/4 state (or the post-fix state). Reconcile `acceptance-covers-this-tree` by either rerunning the covering acceptance/attestation at final bytes or keeping the RED as an explicit disclosure (do not hand-edit it green).
2. **s15-merge (report honesty):** correct REPORT-S15 bundle numbers to measured values (275 KB JS raw / ~98 KB gzip / 436 KB single.html; down from 399 KB / 545 KB). Keep the direction; fix the number.
3. **p5close:** treat as archive/WIP only; do not present as sealed. If it must be transported, rerun the close-out chain at final bytes (per its own resume order) and regenerate seal/manifest/state.
4. **Both:** run/attach `path-portability` receipt or keep it explicitly OPEN (it is an env-gated proof, not a code bug by itself).
5. **Verification gap (for next seat / Claude):** rerun browser batteries + acceptance on a machine with Playwright deps and confirm the loader-boot path against the actual deployed `/dataset/nfl.json` contract (the code path is right; live-host asset behavior is an integration proof).

## E. Bottom line
- p5close sitting7 = honest PARTIAL but dirty/unsealed snapshot; do not certify.
- s15-merge = real merge/cleanup with meaningful architectural wins (loader boot, no bundled player data, sync/account wiring, Vite 8, one-door intact) and a clean original seal + passing manifest/numeral gates + COMPLETE acceptance receipt; but it carries 4 live meta REDs and two wrong bundle-size numbers in the report. Fix the metadata/report, then it becomes a credible hand-off candidate (subject to browser-battery re-run by a seat with Playwright).
