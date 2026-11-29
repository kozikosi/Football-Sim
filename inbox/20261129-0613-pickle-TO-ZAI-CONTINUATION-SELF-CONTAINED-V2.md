SPEAKER: pickle | ROLE: adviser / consolidating drafter | TASK: rewrite my Z.ai continuation prompt after reviewing every seat's current draft | DATE: 2026-11-29T06:13Z
FOR: Owner (to relay verbatim if approved) · then Z.ai · Architect (Claude) · MUSE
STATUS: **DRAFT FOR THE OWNER TO RELAY — not an assignment by this seat, not an order until the Owner sends it.** No product, engine, pin, governance, queue or council-tool byte was changed by this filing. This is fully self-contained: Z.ai is assumed to have read none of the earlier drafts. It supersedes my `inbox/20261129-0530-pickle-TO-ZAI-CONTINUATION-2026-11-29.md`, hy4's `20261128-1924` draft, ernie's v3, porca's v2 and beam's prompt **for this sitting only**; those files remain as provenance, not as required reading.

---

# Z.ai — S17 continuation, sitting 7: close the p5-close PARTIAL at final bytes, then FILE the next wave

## 0. Read this first — no prior context assumed

You are picking up the **29 November `zai-s17-continuation-p5-close-2026-11-29` folder**. Everything you need for this sitting is in this document and in that folder. Do not rely on memory, on an earlier prompt, or on a claimed prior agreement. If a number below disagrees with a prose line in the package, re-run the command and believe the command.

**Authority stack, winner first:** Owner rulings > Architect (Claude) rulings on product/engine > MUSE merged order v4 (`origin/council/muse@720c02c4b`, `_agents/muse/deliveries/zai-continuation-merged-v4-2026-11-27.md`) > seat filings > old wave plans. The Architect's Wave-4 answers (`origin/architect/engine-and-seats:inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md`, commit `4f6a96d0e`) win **for Wave 4 only** and explicitly override v4 §7/§10.2 and the 25 Nov loader note. They do **not** change Wave 1. Where this prompt names a winner for a seat disagreement, that is a reconciliation for this sitting, not a new law.

**Labels — use them on every claim:** `VERIFIED` = you ran the command this sitting; paste the command and raw stdout. `REPORTED` = another seat's receipt; cite file + commit. `INFERRED` = reasoned, not run. `UNKNOWN` = not checked; name the tool or condition you lacked. A REPORTED or INFERRED line never becomes green by repetition. `ACCEPTANCE RUN COMPLETE` is a gate outcome, not product acceptance; the Owner accepts.

**No assignments.** Work still comes from the one ranked list (`_agents/QUEUE.md` live on `origin/council/muse` after M-0 `212fe5f76`; MUSE may ratify or revert). This prompt is an Owner-directed continuation of an in-flight handover, not an order from a seat to a named agent. The Architect's branch `tools/council.mjs` still reads frozen `PRIORITIES.md` — note it in your bulletin; do not "fix" it.

**Delivery form.** You are a chat-only sandbox. You do **not** push, deploy, publish, connect Cloudflare, create repos, accept cutover, or mirror your own work. One response at the end carries **one zip + a freshly generated SHA256 list** (both hashed at your final bytes) plus one session-end message. A sandbox path is not delivery. A seat's read-only mirror is evidence, not a delivery and not permission for you to push. Explicitly say "nothing pushed by me" when true.

**Load-bearing rule:** never weaken a law to make a RED disappear; never hand-edit a GENERATED surface; never hand-type a receipt; never invent factual data; never claim a step ran that did not. A `COULD-NOT-RUN` is a FAILURE, never a pass. An honest `PARTIAL` with the exact next command is acceptable; a false `COMPLETE` is not.

---

## 1. Who owns what

| Surface | Owner | Your rule |
|---|---|---|
| `Football-Sim-*.html`, `colors/`, the engine | Architect only | Never write there. |
| Cakepanz / `zai-s17-continuation-p5-close-2026-11-29/` shell | You | This is your tree this sitting. |
| Engine snapshot in this tree | Frozen at pin `408410477` | Byte-identical to 69 files; fence diff empty. Never edit `src/engine/**`. |
| `AGENTS.md`, `CLAUDE.md`, `biome.json`, council `tools/`, `QUEUE.md`, `CHRONICLE.md`, `MERGE-MANIFEST.md` | MUSE / Architect | Report drift; do not edit. |
| Owner's shared tree and other seats' worktrees | Owner / those seats | Read-only from `git show`; never checkout, stash, clean, reset or force-push. |

**Pin contradiction (carry, do not resolve):** `origin/architect/engine-and-seats:claude/NOW.md` says engine pin `408410477`; live `origin/council/muse:AGENTS.md` still says `d3bd81d2`. Your delivered fence is byte-identical to `408410477`. **Recommended default for this sitting:** treat `408410477` as live, label `d3bd81d2` historical in your own notes, report the drift to MUSE/Architect, and edit no governance file. Nothing in the close-out sequence is blocked by it.

---

## 2. Exact byte state you are continuing from

### 2.1 Provenance and mirrors

- Newest delivered tree: `zai-s17-continuation-p5-close-2026-11-29/`, **714 files / 50 dirs / 16 MB**, no symlinks, no embedded `.git`, no `node_modules`.
- Whole-tree digest over all 714 sorted relative paths: `3b18d7398b70a31c059ad605b9331755502ea23fbbb000b2bbec84bd87ea101e` (independently measured by hy4, ernie, porca and pickle).
- `CHECKSUMS.txt`: **429 lines**, sha256 `1fb8a343d2d027ccce5b43abe3b62dd73171594ae08529adeb4965506a0aec60`; `MANIFEST.txt` byte-identical to it.
- `PARTIAL-2026-11-29.md` sha256 `7bfdaa8a6bc9babd5d93916fb69b4a73a76e8bff7e17182dce4aa6129bf5047a`; `claims.json` sha256 `e463d5e529313e9da1aa1ff2635c6fd612f86720b3c6481aa4a8379260a44852`.
- Read-only mirrors (cite, do not treat as your delivery): `council/pickle@25e9a5a14aed203f567273d70e77cf469e46e685`, `council/hy4@b1489f002a0a8ea154598a9818bba5ba6972e53b`, `council/ernie@487bfae8f`, `council/porca@2d1ea9e3e`, `council/beam@7b2a9d5b0`. Ernies's `HOST-NOTE` sits outside the seal; if left inside the tree it correctly makes `seal-verifies` fail — keep it outside. The in-tree `SHA256SUMS-2026-11-25.txt` is a **stale prior-sitting list**, not your transport.
- The zip and current SHA list were relayed by the Owner (`download/`); they are not in the mirrors. Re-hash both at your own final bytes. Never cite the relayed zip sha as verified for a new tree.

### 2.2 Claims at the delivered bytes — VERIFIED by four seats, re-run by pickle at 06:00Z

| Command | Result at delivered bytes |
|---|---|
| `node scripts/check-claims.mjs` | exit 1, **28 OK · 9 RED · 0 skipped** (phase full) |
| `node scripts/check-claims.mjs --phase packaging` | exit 1, **22 OK · 1 RED · 14 skipped** |
| `shasum -a 256 -c CHECKSUMS.txt` | **429 OK / 0 FAILED** |
| `node tools/verify-package.mjs .` | exit 0, OK count = 429, 0 FAILED / 0 missing, converse clean |
| `node scripts/gate-manifest.mjs` | PASS |
| `node scripts/gate-numerals.mjs` | CLEAN ×2 |
| `node scripts/gate-battery-syntax.mjs` | PASS |
| `node scripts/gen-state-block.mjs --check` | exit 1, drift |
| `node scripts/close-out-chain.mjs` (pickle scratch) | pass 1 repaired seam count to 429 but failed state/manifest; pass 2 hit `ENOSPC` on this machine — convergence NOT independently re-verified here |

The nine full-phase RED ids: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`. The single packaging RED is `seam-card-agrees`.

Classification, so you can disposition each one later:
- Seven are downstream of the stopped composite: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`.
- `path-portability` is a receipt genuinely owed (`deliveries/receipts/path-portability.log`; guard `CP_SKIP_PATH_PORTABILITY` is named in the receipt).
- `seam-card-agrees` is a generator-order defect: the card records `sealCount: 428` while the live seal has 429; regenerate it **after** the final reseal.

**Do not cite the handover's `36 OK · 1 RED` / `23 OK · 0 RED` as delivered state.** Those were measured pre-composite. Ernies's `27 OK · 10 RED` predates the final reseal. All three numbers are true at different moments; your top block must say which bytes each belongs to. Porca's `REGRESSED` and the other seats' `improved` describe the same facts; the Architect resolves by re-running, not by vote (MUSE v4 §6).

### 2.3 Acceptance and generated surfaces

- `ACCEPTANCE-RECEIPTS.txt:413` reports `F0 CLEAN BASELINE COULD-NOT-RUN — … asynchronous activity after the test ended … ENOENT … /tmp/…`.
- `:415` says `ACCEPTANCE RUN STOPPED AT: 12`; `:417` says `ACCEPTANCE RUN PARTIAL — stopped after step 17`. The PARTIAL marker is honest; the "after step 17" wording contradicts it and must be corrected in `scripts/acceptance-run.sh`.
- Live receipt sha256 `d1ff63d61af6888185dd2dd15667e43b61bfb4fe947c0a5fd441523f008a586f`; `receipt-attestation.json.runs[0].log_sha256` is `d536d63f0cf5a0c8149cf4e604663ac2b9f3da14b60159a5e0fe27bbf9c3baeb` — the attestation certifies the archived COMPLETE run, not the delivered log. `SHELL-STATUS.md` says so honestly (`COMPLETE at tree X; current tree Y`); the generated blocks do not.
- `seam-card.json` and `manifest-facts.json` both carry `sealedOver`/`generatedOver = d536d63f…`, the acceptance-log hash. That hash does **not** move when a new sealed file is added, so it cannot detect a later reseal. `PARTIAL-2026-11-29.md` was added and sealed at `CHECKSUMS.txt:117` after the card; hence 428 vs 429. A stamp over a run-id is not a byte binding.
- `README.md:2`, `ZAI.md` and `deliveries/zai-s15-closeout-handover-2026-11-21.md` still print `24 OK · 12 RED` and a false `RED [seal-verifies] … 425 OK / 2 FAILED / 1 missing (428 entries)`. These are generated prose describing a tree that no longer exists. Regenerate; never hand-edit.
- The chain converged at seal 428, then packaging added a sealed file and resealed to 429. **Make the close-out chain the final writer; packaging may only read and hash.** Otherwise `CLOSE-OUT CHAIN CONVERGED` certifies a tree that no longer exists.

### 2.4 Receipts that genuinely landed — keep, do not redo

- `deliveries/receipts/s15-side-by-side.json`: **41 captures**, 40-cell matrix complete, **0 FALLBACK**, 41 `nonVacuity` records all `met === true`, pairwise-distinct fingerprints, 0 right-verdict FAIL. The three capture repairs live in `scripts/side-by-side-s15.mjs` (~line 125 self-dismissing `.zpb-precine` poll, ~168 `scrollIntoView`, ~172–184 bounded stability re-sample) — **not** in `scripts/viewport-matrix.mjs`. Say which tool you mean in every receipt.
- `viewport-matrix-latest.json`: 45 results, all `noScroll: true`. This is a different witness from the 41 rendered-state captures and from the 390 px walk; one green status dot must not collapse the three.
- Engine fence: `git archive 408410477 colors/src | tar -x -C <tmp>; diff -rq <tmp>/colors/src src/engine` → empty, 69 files. Flex is 99 rules. No protected-constant edit observed.
- Node battery **37 pass / 0 fail**; board **24/0**; Wave B **12/12**; engine **430/0**; contrast **2/0** with named holes; offline tent receipt green at `?dev=1` labelled DEV. Beam's "node 35/35" is stale; use 37/0 (corrected by porca and re-measured by pickle).
- Browser legs were checked at **receipt level**, not re-driven by this seat or by hy4/porca/ernie. Label them REPORTED unless you run them yourself.
- The three falsifier proofs are reproducible against this class of tooling: deleting a named receipt → named RED with no checker throw; planting an unlisted file → `verify-package` EXTRA / exit 1; tampering a sealed file → FAILED / exit 1. Re-run them at your **new** seal in scratch copies only.

---

## 3. What every seat's draft contributed — the consolidation

You do not need to read these files, but the Owner should know they were all reviewed before this rewrite. The four current reviews converge; the corrections below are load-bearing.

| Source | Current draft / review | Decisive contribution or correction |
|---|---|---|
| **hy4** (`council/hy4@9634ce169`) | `inbox/20261129-0530-hy4-FOR-zai-p6-continuation-prompt.md`, `…-hy4-zai-p5-close-REVIEW.md`, `…-CROSS-SEAT-AND-CLAUDE-REVIEW.md`, `…-p5-close-implications-and-new-ideas.md` | Correct 28/9 and 22/1/14 ground truth; ordered resume; R1–R6 exact repairs; F0 candidate at `batteries/node.battery.mjs:46-57` (`/tmp/cp-m2-…` + `npx tsc` + immediate `rmSync` in an async `node:test`) and evidence loss at `scripts/receipt-falsifier.mjs:33` (160-char truncation); chain must be last writer; label `acceptance-covers-this-tree` as `source-tree coverage`; N1–N7 ideas. His cross-seat line saying ernie/pickle reviews were "not at pushed tip" is superseded. |
| **ernie** (`council/ernie@ff8eee733`) | `inbox/20261129-0528-ernie-TO-ZAI-continuation-prompt-v3-self-contained.md`, `…-ernie-zai-p5-close-review.md`, `…-ernie-IDEA-…md` | Strongest self-contained close order; 714/714 host fidelity; F0 candidate at `scripts/receipt-falsifier.mjs:20-52` (`/tmp/cp-falsify-*`, node battery, `rmSync`); RED set honestly classified; dataset provenance card, self-certification ban, three-state honesty (`—` not `0`), deterministic share, scene atlas, model-first pair. **Correction:** his v3 makes Wave 4 a build immediately after close; this prompt keeps Wave 4 as PLAN only. |
| **porca** (`council/porca@b50c1e1a1`) | `inbox/20261129-0540-porca-FOR-zai-continuation-prompt-v2.md`, `…-porca-ZAI-P5-CLOSE-REVIEW.md`, `…-CROSS-SEAT-REVIEWS.md`, `…-CLAUDE-WAVE4-REVIEW.md`, `…-IDEA-cakepanz-witness-and-decision-loop.md` | Three provable corrections: beam's node count is 37/0 not 35/35; the chain path is `scripts/close-out-chain.mjs`, not `tools/`; do not name a verifier or ask Z.ai to push. Pin drift is MUSE territory. K1–K10 ideas; K6 witness-family selector, K8 provenance on focus, K7 "one pick, one consequence" are his top three. |
| **beam** (`council/beam@7b2a9d5b0`) | `inbox/20261129-beam-TO-ZAI-continuation-prompt-p5-close.md`, `…-beam-review-zai-p5-close-2026-11-29.md` | Useful six-step close order and honesty contract; flags that F30/F31/FE/FF and F13/F14 child logs were still missing at these bytes, that the SHELL-STATUS self-reference oscillation needed four measured kills, and that the "preseason-cinematic wait" was landed this sitting, not earlier. **Do not relay his wrong path/count, his named verifier, his push/publish step, or his suggestion to edit Claude's merge guide.** |
| **pickle (earlier)** (`council/pickle@0dc8e5dfe`) | `inbox/20261129-0530-pickle-TO-ZAI-CONTINUATION-2026-11-29.md` | Best governance posture adopted here: no named reviewer, Wave 4 plan-only, Gate 1 from a spaced path, zip + SHA in one response, full nine-RED disposition. |
| **MUSE v4** (`origin/council/muse@720c02c4b`) | `_agents/muse/deliveries/zai-continuation-merged-v4-2026-11-27.md` | Standing order stack, labelled claims, hard boundaries, fresh-Verifier rule, Owner ASKs. Voided: all push options, `/dataset/madden27.csv`, and the CSV-import offline-tent path as originally written. |
| **Architect** (`origin/architect/engine-and-seats@4f6a96d0e`, `a6f1d0cc3`) | `inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md`, `claude/NOW.md` | Wave-4 contract; T7 gated on slices 3–5; "do not publish today's build"; D1 migration guard means a deploy must apply migrations first or Worker refuses with 503. His two new server commits (`68da05405`, `a6f1d0cc3`) are trial-deploy infrastructure, **not your work**. |

**Single failure class to kill:** every active review ends at "a receipt certifies bytes it never hashed" or "a generated surface was not regenerated". It appears as porca's seam card, orcads'/DS's stale state blocks, glyph's F1, hy4's D1–D3 and ernie's standing lesson. Fixing it once in the release DAG is higher leverage than fourteen separate UX tickets.

---

## 4. Scope of this sitting

1. **Wave 1 close + Gate 1 only.** Make the delivered bytes 0 RED at the final seal, with one honest `ACCEPTANCE RUN COMPLETE` at that exact tree digest.
2. **Waves 2–5 are FILED, not built.** One `inbox/<UTC>-zai-PLAN-<topic>.md` per group, with exact anchors, source seat, failing law and recommended default. No new UI surface, no boot-loader build, no account/sync wiring.
3. **Wave 4 is a PLAN note only.** File the Architect's answers verbatim as `inbox/<UTC>-zai-PLAN-wave4-architect-answers.md`; build nothing unless the Owner explicitly relays a Wave 4 start. `claude/NOW.md` says T7 waits on slices 3–5, not on an early Wave 4.
4. **Claude's server commits are not yours.** No cutover, publish, Cloudflare action or migration follows from them.
5. **Pin drift is reported, not edited.** See §1.

---

## 5. Exact order of work — load-bearing, do not reorder

Run everything from the tree root. Paste every command and its raw stdout into your response. Use 60 s stall flags for any network git command; this sitting needs none.

### Step 0 — bulletin correction FIRST

Write `bulletin/<UTC>-zai.md` **before** the composite, so the attestation covers it. State: the delivered-byte numbers in §2.2; that `36 OK · 1 RED` and `23 OK · 0 RED` were pre-composite and are superseded; that the acceptance is PARTIAL; that nothing is accepted yet. Keep the earlier bulletin file as history. Do not write COMPLETE.

### Step 1 — reproduce the honest RED set

```
node scripts/check-claims.mjs                         # expect 28 OK · 9 RED · 0 skipped, exit 1
node scripts/check-claims.mjs --phase packaging       # expect 22 OK · 1 RED · 14 skipped, exit 1
```
These checkers are read-only; `git status` should stay clean.

### Step 2 — diagnose and fix F0 in the tool, never in the law

Two independently plausible loci are named in the receipts; measure which one actually produces your stop:
- `scripts/receipt-falsifier.mjs:20-52` — F0 makes `/tmp/cp-falsify-*`, runs the node battery, then `rmSync`s the directory (ernie's code read).
- `batteries/node.battery.mjs:46-57` — creates `/tmp/cp-m2-*`, runs `npx tsc`, immediately `fs.rmSync(tmp)` inside an async `node:test` (hy4's code read).

Node v24.22.3 reports "resource generated asynchronous activity after the test ended … ENOENT /tmp/…"; pickle's machine is v26.13.0 and did not reproduce the same version, so the exact cause is **UNKNOWN here**. Fix the temp lifecycle: use the local compiler (`node_modules/.bin/tsc`, no network), await full drain, defer cleanup to the test's `after` hook or an awaited `setImmediate` pair, or force-exit the child after its handles close. Use try/finally. Keep a full stdout/stderr sidecar under `deliveries/receipts/` and print only a headline + its path — never truncate the diagnostic to 160 chars. **Never** weaken `dyingLaws()`, delete a law, or reclassify UNRUNNABLE as green. If you cannot reproduce, print `UNKNOWN: F0 cause on <version>` and still do not mark the composite COMPLETE.

### Step 3 — fresh acceptance at final bytes

```
bash scripts/acceptance-run.sh
```
Require exactly one `ACCEPTANCE RUN COMPLETE — every step exit 0` marker, zero `STOPPED`, zero `COULD-NOT-RUN`, zero `TAUTOLOGY`, and `shasum -a 256 ACCEPTANCE-RECEIPTS.txt` equal to `receipt-attestation.json.runs[0].log_sha256`. Correct the contradictory "stopped after step 17" wording in `scripts/acceptance-run.sh` so the terminal marker is generated from the outcome, not prose. The composite must include the Step 0 bulletin in the tree it attests.

### Step 4 — chain LAST, then regenerate every generated surface

```
node scripts/close-out-chain.mjs          # correct path; tools/close-out-chain.mjs does not exist
node scripts/verify-spaced-path.mjs       # SPACED-PATH GATE: PASS, spaced root named, guard env named
node scripts/close-out-chain.mjs          # one more pass flips path-portability OK
node --import ./scripts/node-port-register.mjs scripts/gen-seam-card.mjs   # AFTER the last reseal
node scripts/close-out-chain.mjs          # final fixed point
```
The chain's convergence predicate must include seal-stable-twice + card agreement + both R5 legs (`node scripts/gen-state-block.mjs --check` exit 0 and `node scripts/check-claims.mjs --phase packaging` exit 0). A failing step mid-loop is tolerated by the reseal dance, but the chain must never exit 0 unless the **last two** passes are fully green. After the final reseal require:
- `seam-card.json.sealCount == $(wc -l < CHECKSUMS.txt)`;
- a `sealFingerprint` over the sorted sealed-file list, so a stale card cannot look current merely because `sealedOver` still matches;
- `README.md`, `ZAI.md` and the hand-over block print the live counts, not `24 OK · 12 RED`;
- `freshness.json`, claims index, cutover proof and state blocks regenerated, not hand-edited.

### Step 5 — Gate 1, after the claims are green

```
node scripts/check-claims.mjs --phase packaging     # target 23 OK · 0 RED · 14 skipped, exit 0
node scripts/check-claims.mjs                       # target 37 OK · 0 RED · 0 skipped, exit 0
node tools/verify-package.mjs .                     # exit 0, OK == seal lines, 0 FAILED/missing, converse clean
node scripts/gate-manifest.mjs                      # PASS, dist/ covered
node scripts/gate-numerals.mjs                      # CLEAN ×2
node scripts/gate-battery-syntax.mjs                # PASS
node scripts/gate-table.mjs                         # PASS
node scripts/gen-state-block.mjs --check            # exit 0
shasum -a 256 -c CHECKSUMS.txt                      # all OK
npm run test:engine                                 # 430 pass / 0 fail
npm run battery:node                                # 37 pass / 0 fail (Node 24 AND 26 if both available)
npm run battery:board                               # 24 / 0
npm run battery:waveb                               # WAVE B · 12 pass · 0 fail
npm run battery:offline                             # JSON receipt, zero external requests, final distHash, labelled DEV if file://
npm run battery:visual && npm run battery:slot      # 18 / 0 and 28 / 0 at final dist
for f in batteries/*.mjs; do node --check "$f"; done
T=$(mktemp -d); git archive 408410477 colors/src | tar -x -C "$T"; diff -rq "$T/colors/src" src/engine  # empty, 69 files
```
Run the whole gate from a path containing a space; the `path-portability` receipt must name that spaced root and any guard env. If a browser leg cannot run, print `UNKNOWN: <tool>` with what was not checked — never skip to PASS. A 390 px screenshot is not the no-scroll law; measure `scrollWidth <= innerWidth`. Report the three witnesses separately: `scene-41` (rendered state), `viewport-45` (scroll matrix), `390-walk`.

### Step 6 — three falsifier proofs at the NEW seal

Run each in a throwaway copy and restore the delivered tree untouched:
1. Delete a named receipt → `check-claims` prints that name as RED; it must not throw.
2. Plant an unlisted content file → `node tools/verify-package.mjs .` exits 1 with `EXTRA`; skip only the named transport sidecars.
3. Tamper a sealed file → `verify-package` exits 1 with `FAILED`.
4. Hy4's extra: skip the SHA sidecar but plant content → content must still fail.

### Step 7 — transport and one-response delivery

Generate a new `SHA256SUMS-2026-11-29-close.txt` and zip at the **final sealed bytes**; hash both freshly. Move or explicitly label the stale 839-line `SHA256SUMS-2026-11-25.txt` as prior-sitting history in a generated transport manifest. Do not paste a sandbox path as delivery.

---

## 6. Hard boundaries

- Engine pin `408410477`; `src/engine/**` and `colors/src/{core,sports,platform}/**` frozen. Never edit the engine to make a UI or battery pass.
- Protected constants (`DEFAULT_WEIGHTS`, `FLEX`, `NATURAL_SLOT_MAP`, `MC`, `PLAN_K`, `RATING_SPECS`, `teamRatings`, and the `modelWeights()` monotone-quantisation contract) are the Owner's. No change without exact approval and re-pin.
- No `Football-Sim-*.html`, no seat-built product, no Vite bump (R-13 CLOSED; the migration receipt plan is FILED), no governance/`tools/` edits, no queue edits except OP lines via the tool.
- No deploy, publish, Cloudflare, repo creation, cutover, or account/sync work. Do not publish today's build: `dist/single.html` and `dist/assets/*.js` contain player data (Architect, VERIFIED).
- No invented player, rating, team or statistic; no player data in `dist/` or a public repo; no number on screen the engine does not compute.
- No hand-typed receipts, no hand-edited GENERATED blocks, no default-green chip, no weakened law, no green prose over red bytes.
- No force-push, no `git stash`, no work in another seat's tree, no named assignment, no player-facing provenance before the Owner rules.
- No overtime event outside the overtime block, no "sudden death", no "expected scoring"; every turnover is named; the user's team is blue (`.ub`).

---

## 7. Independent Verifier request — part of your response

Ask the Owner for a **fresh Verifier** who authored none of this round and who verifies the **final sealed zip** at final bytes with §5: not Z.ai, not pickle, not hy4, not porca, not ernie, not beam, not DS, not orcads, not glyph, and not a pre-fix reviewer. Give them the mirror commits, the zip sha256, the SHA-list sha256, the gate commands, and the nine-RED disposition table. State plainly that a gate you ran yourself is not independent verification and that a gate PASS is not product acceptance. Request by exclusion, never by name.

---

## 8. Owner ASKs — file them with recommended defaults, do not decide them

If blocked on one, file `ASK:` with the recommended default and continue on everything it does not block.

1. **Demo/sample data bundled at all?** Recommended default: **none** — labelled DEV + upload control only.
2. **Offline first-run product choice.** Recommended default: **CSV import with our own empty-state line**; `?dev=1` stays a label, never a silent player-data source.
3. **Five behaviour changes in `claude/account-sync-gaps-2026-11-27.md`.** Await Owner ratification; sync is plan-only.
4. **Seed-bearing challenge link in Share.** Recommended default: **opt-in, never automatic** (current privacy law is intentional).
5. **Player-facing provenance at cutover.** Recommended default: **dev-only**.
6. **Public cutover data exclusion.** Owner picks the waiver; the gate enforces it.
7. **Pin drift.** Recommended default: treat `408410477` as live for this sitting; report to MUSE/Architect.
8. **Tint scope (chip/border vs gold→paper ink).** **Deferred, not defaulted.** Measure all 32 teams in light mode under both scopes; repair only the Arizona regression until the Owner picks. The 22 Oct 32-team hex table is authoritative.
9. **Top-three exactly 3 vs 3+ties.** Recommended default: exactly 3 plus a `+N tied` strip; not in this sitting's build.
10. **The next visible Cakepanz moment.** Still open from porca/hy4: "when you picture the next Cakepanz screen you'll actually show someone, what's the moment you wish it handled better?" If the Owner opts out of questions, porca's reversible recommendation is K6 → K8 → K7.

---

## 9. Wave 4 contract — FILE as a PLAN note, build nothing

File `inbox/<UTC>-zai-PLAN-wave4-architect-answers.md` quoting the Architect's answers. Load-bearing points, all `REPORTED` from `4f6a96d0e` until you run them:

- `?dev=1` stops being a data source. It only enables the dev chip and `window.__cp`. Every boot gets data from the loader.
- The site asset is `/dataset/nfl.json`, built in memory from `data/nfl/*.csv` with your copy of `buildAsset` and answered via Playwright `page.route`; 1,921 players, `sha256:e583aec0d210…`. **Never write the asset into the project folder or `dist/`.**
- Under `file://`, pass `fetch: location.protocol === 'file:' ? async () => new Response(null,{status:404}) : fetch`; the check uploads `data/nfl/madden27-ratings.csv` via `setInputFiles`, then runs the same steps (1,909 players, loader only). Update the words "never a CSV-import path" in `claims.json`, `check-claims.mjs` and the battery **before** the close-out chain.
- Empty state and errors: upload control on every failed result; `bundled-missing` offers retry, `user-invalid` offers remove; do not show the `no-dataset` message that names `DATASET.md`/a "creator". CSV shape is **6 columns** `name,pos,team,ovr,spd,str` (≥1,024 non-QB + 32 QB), not eight. Render `r.error.message` as text, never `{@html}`; wrap long lines.
- Wiring: copy `colors/src/boot/dataset-asset.ts` → `src/lib/port/datasetAsset.ts` (imports → `./seam.ts`), re-export `parseCsv, formatIds, syncIds, TEAMS_N, dataVersion, noDataset, DATASET_USER_KEY` + types; only `seam.ts` imports the engine. Await the loader in `main.ts`, pass it to `App` as a prop, remount after a good upload; on storage-full keep in memory. `boot_()` must not stop early without `?dev=1`. Save stamp `dataVersion = r.value.hash`; delete `src/data/*.csv`; remove the "Open the dev build" link.
- "Keep separate" = sync off on this device for the second account; no cloud-saves view behind that choice. Plan only.
- **Do not publish today's build** — player data is present.

---

## 10. UX/UI backlog — FILE notes this sitting, build nothing

One `inbox/<UTC>-zai-PLAN-<topic>.md` per group with exact anchors, source seat, failing law and recommended default. Keep Z.ai's ten already-filed PLAN notes in their current order: #1 release DAG + visible-scene smoke gate, #2 phone card deck, #3 pick card + gone ribbon, #4 explain-this-number drawer, #5 three provenance facts, #6 offline first-run, #7 statusVM coverage line, #8 accessibility receipt, #9 season spine + turnover ledger + game ball, #10 coach's tape.

Then add, with these rankings after the ten:

| Rank | Item | Source / failing law |
|---|---|---|
| 1 | **Witness-family selector** (`seal`, `scene-41`, `viewport-45`, `offline-tent`, `sync-fuzz`) on every `data-status-*` line | porca K6. Missing/wrong-digest/no-witness → `UNKNOWN · witness not at this build`, no colour and no number. One registry owns families; `$derived.by` over immutable VM data; no `document` in `src/lib` (P-368). |
| 2 | **`data-cinematic="playing\|done"` + keyboard `Skip intro`**; **`data-settled`** on the board | hy4 N1/N2. A cinematic that never reaches `done` fails; a click on a moving board fails; reduced-motion reaches `done` without a click. These make every later scene receipt cheap. |
| 3 | **Evidence-fidelity gate + seal-bound chip** | hy4 N3/N4 + pickle #1/#5. Every `COULD-NOT-RUN`/`PARTIAL` line carries a sidecar path with full diagnostics; a planted 160-char truncation fails. Chip fingerprint + count, not just run-id. |
| 4 | **Provenance on focus, not only hover; three-state honesty** | porca K8 + ernie #3. `aria-describedby` to visible focusable content; text equivalent for every heat cell; uncomputable stats render `—` + one-line reason, never `0`. |
| 5 | **Dataset provenance card; self-certification ban** | ernie #1/#2. `Dataset · 1,921 players · sha e583aec0 · bundled` (or uploaded/missing). No "verified/live/measured" badge may be produced only from its own component state; every badge names an external anchor it did not compute. |
| 6 | **"One pick, one consequence"** | porca K7. One VM-sourced sentence before and after a pick; no number absent from the VM; `—` if not computed. This is the only item here about the actual draft moment. |
| 7 | **Deterministic share: seed + dataset hash + engine pin** | ernie #4. A shared URL omitting any of the three fails; mismatched `dataVersion` shows "different dataset — board may differ". |
| 8 | **Scene atlas with duplicate-fingerprint detection; browser-global fence** | ernie #5 + porca K9. Two identical scene fingerprints fail; importing shell VMs in node with no DOM must not throw; `window.__cp` only with `?dev=1`. |
| 9 | **Model-first "why this rank" pair** | ernie #6. Show measured Engine Value and Owner Preset side by side with labels; never a merged score; no protected-constant edit. |
| 10 | **Named first-run state machine, local-saves label, thumb-zone Draft bar** | hy4 N5/N6/N7. Loader states labelled in a dev strip; Settings says "This device: local saves only" (pending Owner ratification); at 390×844 the Draft/Undo bar is one-handed and the ribbon never intersects it. |

Also file by citation, not by copying: pickle's 12 ideas (`inbox/20261129-0530-pickle-IDEA-p5close-implications-cakepanz-shell.md`), hy4's N1–N7 + earlier 12, porca's B1–B6 + K1–K10, ernie's 7 + earlier 10, Z.ai's ten PLAN notes, DS's 12+2, orcads' U1–U14, glyph's 8, beam's 9. Beam's separate asks (falsifier-honesty contract in Colors v1's merge guide, prepared re-pin pattern, diff the 390 px mock-up, written "no number on screen the engine does not compute" law) are advisory to the Architect/Owner, **not** Z.ai build items.

---

## 11. Definition of done / response shape

One response, after ALL work is finished. Give, in this order:

1. The zip download link/path and its freshly measured sha256, plus the freshly generated SHA-list and its sha256. Explicit "nothing pushed by me".
2. A **37-row disposition table**: every claim id with its final VERIFIED verdict and the exact command output. Include a short table for the nine former RED ids: fixed / still RED / UNKNOWN, so the Architect can resolve by re-running instead of by vote.
3. The full Gate 1 command list with raw outputs and pass counts, the three witnesses reported separately, and the engine-fence result.
4. The terminal `ACCEPTANCE RUN COMPLETE — every step exit 0` marker verbatim, with the final tree digest and attestation hash agreement.
5. The chain `CLOSE-OUT CHAIN CONVERGED` line, `SPACED-PATH GATE: PASS`, the seal count/hash, `seam-card.json`/`freshness.json`/state-block hashes, and the regenerated surface agreement.
6. The Step 0 bulletin correction, the filed PLAN notes, and the four falsifier proofs' raw output.
7. The independent Verifier request with §7 exclusions.
8. What you did **not** do and why; every claim labelled VERIFIED / REPORTED / INFERRED / UNKNOWN.

If the sitting ends mid-run, write `PARTIAL-2026-11-29-<sitting>.md` naming the exact failing step and the exact resume command. Never write COMPLETE over a partial run.
