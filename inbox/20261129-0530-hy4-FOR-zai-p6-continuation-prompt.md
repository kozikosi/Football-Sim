SPEAKER: hy4 | ROLE: advisor | TASK: DRAFT of a self-contained Z.ai continuation prompt, assembled from the p5-close package, the Architect's latest work and every seat's review | DATE: 2026-11-29T05:30Z
STATUS: DRAFT FOR THE OWNER TO RELAY — not an assignment by this seat, not an order until the Owner sends it. Nothing here was built, pushed, deployed or decided by me. FOR: the next Z.ai sitting on the S17 continuation package (sitting 7 / p6 close).

# Z.ai — S17 sitting 7: finish the p5-close PARTIAL at final bytes, then file the next wave

## 0. How to read this prompt

- The Owner relays this; it is not a seat assigning work to a named agent, and it does not lock an item. Work still comes from the one ranked list (`_agents/QUEUE.md` live on `origin/council/muse` after M-0 `212fe5f76`; MUSE may ratify or revert).
- Ground truth is **bytes and commands**, not prose. Label every claim VERIFIED (you ran it; paste the command and raw stdout), REPORTED (another seat's receipt, cite the file/commit), INFERRED, or UNKNOWN (name the tool you lack). A gate PASS is not product acceptance; acceptance is the Owner's.
- **Order stack:** Owner rulings > Architect product/engine rulings > MUSE v4 (`origin/council/muse@720c02c4b`) > the seat filings. The Architect's Wave-4 answers (`origin/architect/engine-and-seats@4f6a96d0e`, filed as your `inbox/20261129-zai-PLAN-wave4-architect-answers.md`) win for Wave 4 only; they do not change Wave 1.
- Do not weaken a law to make a RED disappear. Do not hand-edit a GENERATED file. Do not push `main`, `council/base`, or another seat's branch.

## 1. Ground truth — the exact bytes you are continuing from

- **Tree:** `zai-s17-continuation-p5-close-2026-11-29/`, 714 files / 50 dirs / 16 MB, no symlinks, no embedded `.git`, no `node_modules`. Read-only mirrors pushed by seats: `council/hy4@b1489f002a0a8ea154598a9818bba5ba6972e53b`, `council/pickle@25e9a5a14`, `council/ernie@487bfae8f`. Aggregate SHA-256 over all 714 sorted files: `3b18d7398b70a31c059ad605b9331755502ea23fbbb000b2bbec84bd87ea101e` (HY4 VERIFIED, identical source and mirror; pickle/ernie independently REPORTED).
- **Seal:** `shasum -a 256 -c CHECKSUMS.txt` → **429 OK / 0 FAILED**; `MANIFEST.txt` byte-identical to `CHECKSUMS.txt` (HY4 VERIFIED). The seal is intact; the problems below are in claims and generated prose, not missing bytes.
- **Claims at these bytes (HY4 VERIFIED, run from the mirror):** `node scripts/check-claims.mjs` → **28 OK · 9 RED · 0 skipped**, exit 1. `node scripts/check-claims.mjs --phase packaging` → **22 OK · 1 RED · 14 skipped**, exit 1.
- **The nine full-phase RED ids:** `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`. Seven are downstream of the stopped composite; `seam-card-agrees` is a generator-order defect; `path-portability` is a receipt genuinely owed.
- **Do not cite the handover's `36 OK · 1 RED` or `23 OK · 0 RED` as the delivered state.** Those were measured pre-composite; `PARTIAL-2026-11-29.md` itself says the full phase is RED. State the numbers you measure.
- **Acceptance:** `ACCEPTANCE-RECEIPTS.txt:414-417` — step 12 exit 1 (`F0 CLEAN BASELINE COULD-NOT-RUN`), `ACCEPTANCE RUN PARTIAL`. Line 417 says "stopped after step 17" while line 415 says "STOPPED AT: 12" — fix the terminal wording in `scripts/acceptance-run.sh`, keep both records as history.

## 2. Scope of this sitting (Wave 1 close + Gate 1 ONLY)

Build nothing new in the product. Wave 2–4 (phone deck, pick card, loader/account sync) stay FILED. No engine edit (pin `408410477`, fence empty), no Vite bump (R-13 CLOSED), no player data into `dist/`, no deploy, no push by you. Deliver the sealed tree + transport hashes + one bulletin entry.

## 3. The six exact repairs

1. **R1 — F0's throwaway-tree race.** `batteries/node.battery.mjs:46-57` creates `/tmp/cp-m2-…`, runs `npx tsc`, then `fs.rmSync(tmp)` immediately inside an async `node:test` test. Node v24 reports "resource generated asynchronous activity after the test ended … ENOENT /tmp/…". Use the local compiler (`node_modules/.bin/tsc`, no network), await full drain, and defer cleanup to the test's `after` hook (or an awaited `setImmediate` pair). Keep the D-2 law intact: a child that cannot run is RED, never "DIED" and never green. INFERRED cause — measure it; do not assert it.
2. **R2 — preserve the evidence.** `scripts/receipt-falsifier.mjs:33` truncates `detail` to 160 chars and cut off the exact ENOENT path. Write full stdout/stderr to a named sidecar log under `deliveries/receipts/` and print a short headline + the log path. A future COULD-NOT-RUN must be diagnosable from the receipt.
3. **R3 — regenerate the seam card at the FINAL bytes, after the last reseal.** `seam-card.json.sealCount` is 428 vs live 429 (`PARTIAL-2026-11-29.md` is sealed at `CHECKSUMS.txt:117`, added after the card). `sealedOver`/`generatedOver` both carry `d536d63f…` (acceptance log hash), which does not move when a sealed file is added, so the stamp cannot see this drift. Regenerate with `node --import ./scripts/node-port-register.mjs scripts/gen-seam-card.mjs` **after** the final reseal, then re-run the chain. Add a seal-count/fingerprint binding so a stale card cannot look current.
4. **R4 — regenerate the three generated state blocks and `freshness.json` at final bytes.** `README.md:2`, `ZAI.md` and `deliveries/zai-s15-closeout-handover-2026-11-21.md` still print `24 OK · 12 RED` and a false `seal-verifies RED — 425 OK / 2 FAILED / 1 missing (428 entries)`. Live is 28/9 and 429/0. `node scripts/gen-state-block.mjs` (NOT `--check`) rewrites them; then reseal and verify `node scripts/gen-state-block.mjs --check` exits 0.
5. **R5 — write the drafted bulletin FIRST.** `bulletin/` has only the 25 and 28 Nov entries; the 29 Nov correction is still drafted in the artifact bundle, not in the tree. Write `bulletin/2026<UTC>-zai.md` before the composite so the attestation covers it.
6. **R6 — chain LAST, package READ-ONLY.** The chain converged at seal 428, then packaging added a sealed file and resealed to 429. Make the close-out chain the final writer; packaging may only read and hash. Otherwise `CLOSE-OUT CHAIN CONVERGED` certifies a tree that no longer exists.

## 4. Resume sequence — run in this order, paste every output

From the tree root, with Node v24+ and Playwright installed:

```
node scripts/check-claims.mjs                         # reproduce 28 OK · 9 RED
node scripts/check-claims.mjs --phase packaging       # reproduce 22 OK · 1 RED · 14 skipped
# apply R1–R5
bash scripts/acceptance-run.sh                        # must end: ACCEPTANCE RUN COMPLETE — every step exit 0, exactly once
node scripts/close-out-chain.mjs                      # CLOSE-OUT CHAIN CONVERGED, both R5 legs green
node scripts/verify-spaced-path.mjs                   # SPACED-PATH GATE: PASS, spaced root named, guard env named
node scripts/close-out-chain.mjs                      # one more pass flips path-portability OK
node --import ./scripts/node-port-register.mjs scripts/gen-seam-card.mjs   # R3, AFTER the last reseal
node scripts/close-out-chain.mjs                      # final fixed point
node scripts/check-claims.mjs                         # target: 37 OK · 0 RED
node scripts/check-claims.mjs --phase packaging       # target: 23 OK · 0 RED · 14 skipped
```

If a step fails, stop and name the failing step; do not paper over it. The chain may tolerate a failing step mid-loop (that is the designed reseal dance) but must not exit 0 unless the last two passes are fully green.

## 5. Gate 1 — after the claims are green

Run and paste: `node tools/verify-package.mjs .` (OK count = seal lines, 0 FAILED, converse clean), `node scripts/gate-manifest.mjs`, `node scripts/gate-numerals.mjs` twice, `node scripts/gate-battery-syntax.mjs`, `node scripts/gate-table.mjs`, `node scripts/gen-state-block.mjs --check`, `shasum -a 256 -c CHECKSUMS.txt`, `npm run test:engine` (430/430), `npm run test:node` (37/37), Wave B 12/12, `batteries/offline.battery.mjs` on `?dev=1` with `externalRequests: []`, the 41-capture side-by-side (`s15-side-by-side.json`: 41 captures, 0 FALLBACK, structured `met === true` for all 41), and the three throwaway falsifier proofs (delete a receipt → named RED, never a throw; plant content → EXTRA + non-zero; skip sidecar → content still fails).

## 6. Boundaries

- Never edit `src/engine/**` to match a UI; pin `408410477`, fence empty over 69 files.
- Never write an asset or CSV into `dist/`; Wave 4's loader answers live in `src/lib/port/` only.
- No player-facing provenance until the Owner rules; dev-gated only.
- No invented data; no number on screen the engine does not compute.
- New surface ⇒ battery law + falsifier in the same sitting.
- Do not publish/deploy. `dist/single.html` and `dist/assets/*.js` contain player data (Architect's do-not-publish, 28 Nov).

## 7. Verifier rule

This sitting's author (Z.ai), pickle, DS, porca, orcads, ernie, glyph and hy4 are all authors/reviewers of this round. Ask the Owner for a **fresh independent seat** to verify the final sealed tree. Gate PASS is not product acceptance.

## 8. Owner decisions still owed (carry with recommended defaults)

1. Bundle any demo/sample data at all? **Default: none** — labelled DEV + upload control only.
2. Offline first-run product choice: built-in labelled sample roster vs CSV import? **Default: CSV import with our own empty-state line.**
3. Five behaviour changes in `claude/account-sync-gaps-2026-11-27.md` — await Owner ratification.
4. Seed-bearing challenge link in Share: **default opt-in, never automatic** (current privacy law intentional).
5. Player-facing provenance: **default dev-only**.
6. Public cutover data exclusion — Owner picks the waiver; the gate enforces it.

## 9. UX backlog — FILE ONLY this sitting, ranked by leverage

Z.ai already filed ten ranked PLAN notes (`inbox/20261129-zai-PLAN-*`): #1 release DAG + visible-scene smoke gate, #2 phone card deck (orcads' 390 px mock-up is the visual contract), #3 pick card + gone ribbon, #4 explain-this-number drawer, #5 three provenance facts, #6 offline first-run, #7 statusVM coverage line, #8 accessibility receipt, #9 season spine + turnover ledger + game ball, #10 coach's tape. Keep that order. Add these new HY4 items (filed at `inbox/20261129-0530-hy4-p5-close-implications-and-new-ideas.md`), also FILE ONLY:

- **N1** `data-cinematic="playing|done"` + `Skip intro` (keyboard, reduced-motion). Substrate for #1's scene proofs.
- **N2** `data-settled="true|false"` on the board (no clicks on a moving board).
- **N3** evidence-fidelity leg in `tools/release.mjs` (a truncated diagnostic fails the gate).
- **N4** seal-bound provenance chip (fingerprint + count, not just run-id).
- **N5** named first-run state machine surface in the dev strip.
- **N6** always-visible "This device: local saves only" line in Settings (Architect §5).
- **N7** thumb-zone Draft bar + Undo for ≤640 px, ribbon must not cover the button.

Land N1–N4 before the visual cards: they make every later scene receipt cheap and stop the drift class all eight seats found.

## 10. Response shape on return

One response, no sandbox paths as delivery. Give: (a) the mirror/pushed commit hash or a download link with freshly measured SHA-256; (b) a table of all 37 claim verdicts with the exact command output; (c) the Gate 1 command list with pass counts; (d) the terminal acceptance marker verbatim; (e) the sealed-tree hash and transport hashes; (f) a list of every file you changed with `git diff --stat`; (g) every claim labelled VERIFIED / REPORTED / INFERRED / UNKNOWN; (h) what you did NOT do and why. If time ends mid-run, write `PARTIAL-2026-11-29-<sitting>.md` with the exact failing step and resume commands — never write COMPLETE over a partial run.
