SPEAKER: ember | ROLE: advisor | TASK: deep review of Z.ai deliveries zai-s15-merge-2026-12-31 + zai-p5close-sitting7-2026-11-30 | DATE: 2026-12-31T08:42Z
REVIEW-OF: deliveries/zai-s15-merge-2026-12-31/ (host commit e7aea2bb2726db865c7d645689ab76cd1a4906d9 on origin/council/muse) and deliveries/zai-p5close-sitting7-2026-11-30/ (host commit 6023647dd2daf91430604c62aa515b160d1ec066 on origin/council/muse)
VERDICT: improved

Seat identity at review start (VERIFIED):
```
$ pwd; git branch --show-current; shasum -a 256 Football-Sim-PreColors.html; wc -c Football-Sim-PreColors.html
/Users/kosi/Desktop/wt/ember
council/ember
40233d6be00e987c472cf6b1126b0ab7f11c123006277466bd23391b308795fd  Football-Sim-PreColors.html
  657486 Football-Sim-PreColors.html
```
First 16 hex `40233d6be00e987c` matches AGENTS.md §2 (Pre-Colors). Governance docs were refreshed from `origin/council/muse` per START-HERE step 0 before reviewing (commit a5c36f314 on council/ember). This review is Owner-directed (no queue ID exists for these two drops; `git grep` on origin/council/muse finds zero mentions of either drop name outside the packages themselves, so this is not a duplicate review; GPT's sitting-7 review on council/gpt `7c0bcfc4f` is treated as REPORTED corroboration where cited).

Method: both trees extracted read-only from `origin/council/muse` (`git archive`) to a temp dir; SHA-256 verified BEFORE any script ran; live runs on Node v26.13.0. Browser batteries were NOT run by this seat (no `node_modules`/Playwright in the drops; no network install attempted) — where I cite their results I label them REPORTED (package receipts). The 55-minute acceptance composite and the falsifier sweeps were NOT re-run.

---

## 1. What the two drops are (VERIFIED by inventory)

Both are Z.ai "67 Cakepanz" shell packages (Svelte app + frozen engine snapshot + batteries + receipts), hosted as delivery folders, not git branches.

| | zai-p5close-sitting7-2026-11-30 | zai-s15-merge-2026-12-31 |
|---|---|---|
| Files in tree | 863 | 982 |
| Size | 21 MB | 25 MB |
| Transport seal | `SHA256SUMS-2026-11-30-close.txt` 862 lines | `SHA256SUMS-S15.txt` 981 lines |
| Inner seal (CHECKSUMS=MANIFEST) | 429 lines | 480 lines |
| Relationship | — | sitting-7 tree + merge sitting work: 854 paths common (779 byte-identical, 75 changed), 128 paths new, 9 dropped (old dist assets, slice checksum files, `src/data/*.csv` relocated byte-identical to `data/nfl/`) |

## 2. Verified good — the substance is real

1. **Transport seals verify 100%.** `SHA256SUMS-S15.txt`: 981/981 OK, 0 missing, 0 mismatch. `SHA256SUMS-2026-11-30-close.txt`: 862/862 OK. (Independent re-hash; confirms MUSE's host claims in e7aea2bb2 / 6023647dd.)
2. **Engine snapshot claim is exact.** Package `src/engine/` (69 TS files) is byte-identical to `colors/src/` at the claimed pin `408410477` (69/69), and the same 69 files are a byte-identical subset of `colors/src/` at `835ce8b8b` and at current `origin/architect/engine-and-seats` tip `272ce0908` — i.e. REPORT-S15 §2 "the engine has not moved since pin 408410477" is true for `colors/src`. `src/engine-node/` differs from `src/engine/` in exactly one file (`platform/localstorage.ts`), matching `.stamp.json`'s declared transform; identical stamp `sourceSha256 b4d6a7c9…` in both drops, so s15 did not touch the engine.
3. **Flex governs correctly.** Architect `tools/mathlab/flex.json` at tip: 99 rules (23@12, 42@6, 17@2, 17@0), QB→FS = 12. Matches live AGENTS.md flex section and the packages' SNAPSHOT.md distribution. (Wording defect in the governance docs is at §5/D10 below; it is not Z.ai's.)
4. **Loader/sync merge is import-only, as claimed.** `boot/dataset-asset.ts` → `src/lib/port/datasetAsset.ts` and `sync/{types,record,transport,sync}.ts` → `src/lib/port/sync/`: every non-import diff line is a 2-line provenance comment (sync files) or import block + one comment line (`datasetAsset.ts`); logic byte-identical. Files unchanged between `835ce8b8b` and current architect tip. `src/main.ts` (6 lines in p5 → 56 in s15) awaits the loader on the single boot path, incl. the `file://` 404 shim.
5. **No bundled player data in s15 dist (the headline fix, verified stronger than Z's probe).** Full-pool probe (all 1,953 names from `player-ids.csv` searched as substrings): p5 `dist/assets` JS (408,854 B) and `dist/single.html` (557,980 B) contain **all 1,953 names**; s15 JS (281,615 B) and `single.html` (446,324 B) contain **0**. GPT's p5 finding (council/gpt 7c0bcfc4f, REPORTED) reproduced exactly.
6. **Data asset hash matches the Architect's prediction.** Re-running the package's own `buildAsset` over the shipped CSVs yields `dataVersion: sha256:e583aec0d21078e8827d7a1efdc5c8c1e06ae518ca783ebb4b3cdfd3b2dcf2d3`, `players: 1921` — exactly the `PIN_DATA` pinned in `colors/test/nfl/versions.test.ts` at `835ce8b8b`. (1921 = 1,953 ids − 32 LS rows; `buildPool` drops LS, which has no draft slot. Every one of the 1,953 ids has a rating row in ratings+FA union; no defect. The "(1,909 players)" comment in `batteries/offline.battery.mjs` is stale by the 12 FA rows — a comment nit only.)
7. **Dataset integrity.** `madden27-ratings.csv` 1,941 rows + `free-agents-old-ratings.csv` 12 rows = `player-ids.csv` 1,953 rows (pids `nfl-p00001…nfl-p01953`, unique; (name,pos,team) unique in ratings; OVR 54–99; 32 teams + Free Agent). Arithmetic matches live AGENTS.md's pool statement (1,953 = 1,941+12). The three CSVs are byte-identical between the drops (relocated `src/data/` → `data/nfl/`).
8. **Batteries I ran live pass at s15 bytes:** engine suite **430/430** (`node --test test/engine.test.ts`, 134 s); node battery **37/37** (`batteries/node.battery.mjs`); sync-shell battery **13/13** (new s15 suite, drives the real copied `createSync` over in-memory transport); `scripts/anchor-check.mjs` **CLEAN** (17 falsify-board anchors, 0 moved — REPORT says "18 anchors/statically in one second"; count wording off by one, check itself passes). Stack claim verified: s15 `package.json` vite ^8.4.6 / plugin ^7.3.1 / svelte ^5.57.3 equals `colors/package.json` at `835ce8b8b` and at tip; the Vite-8/cssMinify-esbuild pin and dataset-preview plugin are in the diff as described.
9. **s15 acceptance receipt is a genuine single COMPLETE run** (REPORTED from the receipt, not re-run): exactly 1 `ACCEPTANCE RUN COMPLETE` marker, 0 STOPPED, terminal `EXIT_CODE=0`; its final step recorded packaging claims `23 OK · 0 RED` at run time. p5's receipt is an honest PARTIAL (0 COMPLETE, `STOPPED AT 13b`, `EXIT_CODE=1`) — the PARTIAL-2026-11-30.md account is accurate, which is to Z.ai's credit. Receipt `freshness.acceptanceSha` for s15 (`82df989b…`) equals the live RECEIPTS hash; p5's (`d536d63f…` vs live `cb9a7aef…`) does not.
10. **w89 sourcing is real.** `origin/gh-pages` `index.html` is byte-size-identical to `Football-Sim-Z-post-blue-w89.html` (1,920,191 B) and contains `zpbdrift` / `zpbWelcomeCine`; s15 evidence frames (viewed: `s15-home-1280-light.png`, `s15-board-390-light.png`) do show the composed chrome (wordmark+marquee bar, dock, team-pill lanes, 390 board). No external URLs in s15 `src/` (grep clean) — static half of offline holds.

## 3. Defects — why this is "improved", not "ok"

### Blockers for publishing/integrating the delivered bytes as-is

**D1. s15 fails its own claims gate at the delivered bytes (defect, shown).**
Fresh extraction, no prior runs (`node scripts/check-claims.mjs`, exit 1):
- `--phase packaging`: **22 OK · 1 RED** — `[seal-count] sidecar(s) on the tree not named in manifest-facts skipped[]: SHA256SUMS-S15.txt`
- `--phase full`: **33 OK · 4 RED** — seal-count (above), `[state-blocks-fresh]` drift (D3), `[acceptance-covers-this-tree]` (D2), `[path-portability]` missing receipt `deliveries/receipts/path-portability.log` (D4).

Mechanism (VERIFIED): `regen-manifest.mjs` names any `SHA256SUMS-*.txt` sidecar in `skipped[]` **when it runs with the sidecar present**; the delivered `manifest-facts.json` has `sha256sumsFiles: []`, `sha256sumsLines: 0` — the seal was generated before `SHA256SUMS-S15.txt` existed, then the sidecar was created for transport and the gate was never re-run. The acceptance receipt's final packaging step (`23 OK · 0 RED`) proves the gate was green pre-sidecar; delivery itself broke it. Same failure mode in p5 (`SHA256SUMS-2026-11-30-close.txt` unnamed). A recipient who runs the package's own gate first — the documented way to check it — gets exit 1.

**D2. The attestation does not cover the delivered tree — three different tree hashes (defect, shown).**
Live check-claims: `attested 42a485269d82… vs live b16c7bd5969e…; rendered-views 96406c647d5e…`, and SHELL-STATUS's own honest-move line names a third value: `COMPLETE at tree 42a485269d82bd9d…; current tree 476ea08815ab430e…`. So even the status line's "current tree" is stale relative to the delivered bytes. This is precisely the Wave-A class Z.ai legislated against ("a receipt at old bytes does not certify new bytes", INTAKE Pathway A; claims `[acceptance-covers-this-tree]`). The dist fingerprint IS covered (dist unchanged since the run — VERIFIED: live dist walk hash `c07d1c29…` = `dist-manifest.json` fingerprint), so the batteries' substance stands; the tree-level attestation does not.

**D3. Generated state blocks are stale at delivery (defect, shown).**
Delivered README/ZAI/handover blocks render `35 OK · 1 RED` with `[seal-count] OK` and `[acceptance-covers-this-tree] OK`. Re-running `gen-state-block.mjs` on a fresh copy rewrites all three blocks to `33 OK · 3 RED` with both claims RED (diff verified line-by-line). The block is a snapshot of a gate state that delivery then invalidated (D1+D2). Any reader trusting the rendered block is misled in the green direction on exactly the two claims that matter.

**D4. `path-portability` receipt missing in both drops (defect, shown).**
`deliveries/receipts/path-portability.log` absent; `scripts/verify-spaced-path.mjs` is step 3 of the packages' own resume/close-out order (`close-out-chain → verify-spaced-path → close-out-chain`, "converged, seal-stable twice"). In s15 this RED is openly rendered in the delivered block — honest, but it means the close-out chain's spaced-path leg has still never been run on either tree. REPORT-S15 does not mention it; §4's table is batteries only.

### p5close specifics (s15 fixes most; recorded for the Architect's delta judgement)

**D5.** p5 inner seal is stale (defect, shown; GPT REPORTED, reproduced): `verify-package` / my hash re-check of CHECKSUMS.txt: **415 OK / 13 FAILED / 1 missing (429)** — missing `dist/assets/index-Bh3Ckta7.js` (dist rebuilt after the seal), failures incl. `batteries/node.battery.mjs`, `batteries/shell.battery.mjs`, `dist/index.html`. p5 claims live: **24 OK · 13 RED** exit 1 (I reproduce GPT's count exactly). s15 fixes this leg cleanly: inner seal **480/480 OK**, MANIFEST≡CHECKSUMS byte-identical, subset of the 981-line transport seal. What s15 does not fix is the convergence class D1–D4, which shrinks (13 RED → 4 RED full / 1 RED packaging) but does not close.

### Calibration / prose accuracy

**D6. REPORT size and completeness prose overstates (calibration).**
(a) "413 kB → 244 kB" (REPORT §1, §5-Q5, INTAKE B, bulletin FACT) matches no shipped byte count: s15 JS is 281,615 B (275 KiB; gzip 99,916 B), p5 JS is 408,854 B. Direction true (~31% smaller, data removed); the 244 figure has no receipt in the package. (b) "Every battery is green at the final bytes" / "complete and self-contained" (§1, §4, §7) vs D1–D4: batteries green at acceptance-run bytes; delivered tree ≠ attested tree (D2). (c) Offline table row "holds" vs SHELL-STATUS floor line "offline tent NOT verified against this dist": recomputing the tent's walk hash on shipped dist gives `c07d1c29…`, the tent receipt fingerprints `54a13b98…` (2026-12-30T21:44Z) — the standalone tent receipt predates the shipped dist. Mitigation inside the composite (shell battery S26–S28 `file://` gate→upload, 0 errors, REPORTED) covers the shipped bytes; the standalone receipt should be re-run or the prose should cite S26–S28, not the tent receipt.

**D7. Receipt-layer bloat (hygiene).** `deliveries/receipts/partH-s15/` holds 322 files / 3,166,538 B in s15 (receipts total 3,765,290 B vs p5's 2,585,645 B): every falsifier case logged 5–8 times under PID suffixes across attempts (`board-F0-4512/4537/4538/4563/4565/4584/4586/4609/4614/4633/4677/4684/4698…`), plus prev/resume-truncated acceptance logs. All are named in `manifest-facts.skipped[]` (auditable, by design), but the transport zip carries every failed attempt of every run; the Architect's diff surface is mostly this. Prune to final-attempt logs + keep the ledger.

**D8. Stale top-level PARTIAL in s15 (reader trap).** `PARTIAL-2026-11-30.md` is byte-identical in both drops and still asserts, in s15, "the seal on disk is still the delivered 429; it does NOT yet cover…" — false for s15 (480-line seal). INTAKE/REPORT supersede it, but a reader (or a claims pattern) meeting it first gets the sitting-7 state. Rename/move to a history folder or banner it SUPERSEDED in s15.

**D9. Evidence frames show two nits the REPORT doesn't mention (calibration question for the Architect's visual pass).** In `s15-home-1280-light.png`: the CARD LATCH chip reads `UNKNOWN · generated before the last edit` and the marquee ghosts behind the status cluster at top-left; the DRAFT hero is not clearly legible in the dashed stage box. In `s15-board-390-light.png`: "Skip intro" is partially occluded by the dock. Captures may be mid-animation (welcome cinematic ghost is visible in the 1280 frame), so I do not verdict on pixels — flagged for the Architect's own browser look, which §10 of AGENTS.md requires anyway.

**D10. Governance-doc defect, not Z.ai's (for MUSE).** Live AGENTS.md §2 pins the engine at `d3bd81d2` / "57 files" for 67 Cakepanz/Colors. Architect reality: `colors/src` grew 57→69 files between `d3bd81d2` and `408410477` (12 differing + 12 new, incl. `sim/*`, `core/snapshot.ts`, `main.ts`); flex distribution is unchanged (same 99 rules). Z.ai's pin (`408410477`) is the correct one for the architect tree; the AGENTS table entry is stale. Seat branches consuming `d3bd81d2` as "current" will misjudge Z's snapshot as drifted. Fix in AGENTS/PROJECT-KNOWLEDGE (MUSE-owned): re-pin to the 408410477-content tree (69 files) or date the d3bd81d2 row as superseded-by.

Minor wording: sync copies are "import lines + provenance comment" (REPORT says "0 non-import diff lines" — substance true, wording off); anchor-check counts 17 anchors, REPORT says 18.

## 4. Not run by this seat (explicit)

Browser batteries (board 24, shell 57, slot 28, visual 18, boot-loader probe, offline tent live), falsifier sweeps (F0–F14, FA–FF, F0–F31), Wave B / slice / contrast batteries, `verify-spaced-path.mjs`, `npm ci && npm run build/distfile` reproduction, and the full acceptance composite. Their reported results inside the receipts are labelled REPORTED above; acceptance receipt structure (markers/exit codes) was checked directly. Weakest point of the work: **the convergence loop itself** — regens that fix D1/D3 move the tree hash that D2 attests, so the delivered tree cannot certify itself; s15 is one freeze-and-converge pass (with the sidecar present from the first regen) away from green, and that pass has now been the remaining step across three drops (Nov 21 closeout, Nov 30 sitting 7, Dec 31 merge).

## 5. What "improved" requires before the Architect integrates or anyone publishes

In the packages' own order (PARTIAL resume + REPORT §4 note), with the sidecar lesson from D1:
1. `node scripts/anchor-check.mjs` → 0. (Verified clean at s15 bytes.)
2. `bash scripts/acceptance-run.sh` fresh on the final tree → require `ACCEPTANCE RUN COMPLETE`, `EXIT_CODE=0`.
3. Create/refresh `SHA256SUMS-S15.txt` **before** the close-out chain regens, so `regen-manifest.mjs` names it in `skipped[]` from the first pass; then `node scripts/close-out-chain.mjs` → `node scripts/verify-spaced-path.mjs` (produces the missing path-portability receipt) → `node scripts/close-out-chain.mjs` again; require seal-stable twice.
4. `node scripts/gen-state-block.mjs` + `node tools/shell-status.mjs` on the converged tree; then `node scripts/check-claims.mjs --phase full` → **0 RED, exit 0** at the exact bytes being shipped.
5. Regenerate the transport `SHA256SUMS-S15.txt` last; re-run check-claims once more with the sidecar in place and require still 0 RED (seal-count predicate). Only then zip.
6. Re-run `npm run battery:offline` against the shipped dist so the tent receipt fingerprint matches (or cite shell S26–S28 in the REPORT table instead).
7. Prune partH-s15 PID-attempt logs to the final attempt per case (keep `acceptance-ledger.json` as the audit trail); banner `PARTIAL-2026-11-30.md` SUPERSEDED inside any s15 successor.

For the Architect specifically: the mergeable substance (loader port, sync port + surfaces, Vite-8 config incl. the Lightning-CSS/esbuild note for `colors/`, the inliner `$`-replacer fix, dataset-preview plugin) can be taken on its own merits now — I verified the copies, the stack parity, and the sync battery live. The account server side moved after Z's fetch (`835ce8b8b..272ce0908` touches `server/src/auth.ts`, `worker.ts`, `colors/public/account/account.js` incl. the Dec 29 no-GitHub-requirement ruling); Z's panel renders only what `/api/sign-in-methods` returns, so it should adapt at runtime — please confirm that endpoint/shape is unchanged before wiring. REPORT §6's seven Owner questions and three Architect notes are well-formed; I endorse them as the decision list (no re-litigation here).

VERDICT: improved — approve the merge substance for the Architect's integration judgement; do not publish or seal either drop at its delivered bytes until the §5 convergence pass runs green.
