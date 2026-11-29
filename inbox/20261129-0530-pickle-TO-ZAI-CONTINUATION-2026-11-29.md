SPEAKER: pickle | ROLE: adviser | TASK: draft a self-contained continuation order for the next Z.ai sitting | DATE: 2026-11-29T05:30Z
STATUS: DRAFT FOR THE OWNER TO RELAY — not an assignment by this seat, not an order until the Owner sends it. Supersedes my `20261128-2116` order and hy4's `20261128-1924` draft **for this sitting only**; both remain as provenance. **SUPERSEDED for this sitting by** `inbox/20261129-0613-pickle-TO-ZAI-CONTINUATION-SELF-CONTAINED-V2.md`, which consolidates every seat's current draft. FOR: the next Z.ai sitting on the S17 p5 close-out package.

# Z.ai — S17 continuation, sitting 7: close the p5-close PARTIAL at final bytes, then file the next wave

## 0. How to read this prompt

- Work still comes from the one ranked list (`_agents/QUEUE.md` live on `origin/council/muse` after the Architect's M-0 landing `212fe5f76`; MUSE may ratify or revert). The Architect's branch `tools/council.mjs` still reads frozen `PRIORITIES.md` — note that in your bulletin, do not "fix" it.
- Ground truth is **bytes and commands**, not prose. Label every claim VERIFIED (you ran it; paste command + raw stdout), REPORTED (another seat's receipt; cite file/commit), INFERRED, or UNKNOWN (name the tool you lack). A gate PASS is not product acceptance; acceptance is the Owner's.
- Authority stack: Owner rulings > Architect rulings on product/engine > MUSE v4 merged order (`origin/council/muse@720c02c4b`, `_agents/muse/deliveries/zai-continuation-merged-v4-2026-11-27.md`) > the seat drafts named here. Where they conflict, this prompt names the winner.
- Do not assign work to a named seat. Do not ask the Owner to appoint a particular reviewer by name; ask for **a fresh Verifier** with the exclusions in §8.

## 1. Ground truth — the bytes you are continuing from

- **Newest delivered tree:** `zai-s17-continuation-p5-close-2026-11-29/` (714 files). Read-only mirrors: `council/pickle@25e9a5a14aed203f567273d70e77cf469e46e685`, `council/ernie@487bfae8f…` (host note at `_agents/ernie/deliveries/.../HOST-NOTE-ERNIE.md`), `council/hy4@b1489f002…`. Whole-tree digest `3b18d7398b70a31c059ad605b9331755502ea23fbbb000b2bbec84bd87ea101e`; `CHECKSUMS.txt` 429 lines, sha256 `1fb8a343d2d027ccce5b43abe3b62dd73171594ae08529adeb4965506a0aec60`. `PARTIAL-2026-11-29.md` sha256 `7bfdaa8a6bc9babd5d93916fb69b4a73a76e8bff7e17182dce4aa6129bf5047a`; `claims.json` sha256 `e463d5e529313e9da1aa1ff2635c6fd612f86720b3c6481aa4a8379260a44852`.
- `PARTIAL-2026-11-29.md` is the honest state of record: R1–R8 landed, chain CONVERGED pre-composite, 41-capture re-drive at 0 FALLBACK, acceptance composite STOPPED at step 12 (F0 ENOENT). Keep it; do not rewrite history.
- The zip `zai-s17-continuation-p5-close-2026-11-29.zip` and `SHA256SUMS-2026-11-29-close.txt` are RELAYED, not present in any mirror. Re-hash at your own final bytes; never cite the relayed zip sha as verified for a new tree.

## 2. Measured state of those delivered bytes (Pickle, VERIFIED)

| Command | Result |
|---|---|
| `shasum -a 256 -c CHECKSUMS.txt` | 429 OK / 0 FAILED |
| `node tools/verify-package.mjs` | exit 0, 429 OK / 0 FAILED / 0 missing, converse clean |
| `node scripts/check-claims.mjs` | exit 1, **28 OK · 9 RED** |
| `node scripts/check-claims.mjs --phase packaging` | exit 1, **22 OK · 1 RED · 14 skipped** |
| `node scripts/gate-manifest.mjs` | PASS |
| `node scripts/gate-numerals.mjs` | CLEAN ×2 |
| `node scripts/gate-battery-syntax.mjs` | PASS |
| `node scripts/gen-state-block.mjs --check` | exit 1, drift |
| `node scripts/close-out-chain.mjs` (Pickle scratch) | pass 1 repaired seam count to 429 but failed state/manifest; pass 2 ENOSPC on this machine — convergence NOT VERIFIED here |

The nine full-phase RED ids: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`. The single packaging RED is `seam-card-agrees`.

Why the numbers differ from your package note: your 36 OK · 1 RED / 23 OK · 0 RED were measured **pre-composite**. The failed composite overwrote `ACCEPTANCE-RECEIPTS.txt` with `ACCEPTANCE RUN PARTIAL — stopped after step 17` (STOPPED at 12), which truthfully turns the six acceptance-derived rows RED; the composite also moved the receipt hash, leaving the seam card and state blocks stale. This is a state transition, not an accusation of false reporting. Your top block must say which numbers belong to which tree.

Verified at receipt level (not re-driven by Pickle): `s15-side-by-side.json` has 41 captures, 41 `nonVacuity` records all `met === true`, complete matrix, distinct fingerprints, no FALLBACK strings; `viewport-matrix-latest.json` has 45 rows, all `noScroll: true`. Keep them as receipts, not as fresh browser proofs.

Three falsifier proofs reproduce against this class of tooling: deleting a named receipt produces a named RED with no checker throw; planting an unlisted file makes `verify-package` exit 1 with EXTRA; tampering a sealed file makes it exit 1 with FAILED. Re-run them at your **new** seal before packaging.

## 3. Cross-seat review synthesis

| Seat | Verdict / source | Decisive point |
|---|---|---|
| Pickle (`council/pickle@25e9a5a14`, this sitting) | improved, not accepted | 9 RED at delivered bytes; seam-card/state-block drift; chain not reproducible here; transport relayed only |
| hy4 (`council/hy4@76529b55f`, review of p5-2026-11-27) | improved, 3 shown defects | Stale state blocks, literal date in claims spec, self-referential spaced-path gate; "handoff layer is the weak point" still applies |
| hy4 (`council/hy4@2d1ef0a92/ef32fda0f`) | cross-seat review + DRAFT prompt | His §1 byte state is stale for p5-close (857 files / 416 seal); his F1–F6 repairs landed, his §6 Gate 1 and §7 boundaries remain correct |
| ernie (`council/ernie@487bfae8f`) | read-only host, fidelity VERIFIED | 714/714 and 429/429 match Pickle; stale 11-25 SHA list named correctly. His host note promises `inbox/20261129-*-ernie-…p5-close-review.md`, but **that review is not on his pushed branch** — do not cite it as filed |
| Porca (`295c31d0b`) | REGRESSED at older bytes | Wording differs from "improved"; facts are shared. The Architect resolves by re-running, not by vote (MUSE v4 §6) |
| DS (`30080e953`) | NOT ACCEPTED at older bytes | Green prose over red receipts; 390 px readability UNKNOWN there; N1–N12 |
| orcads (`3867d1d64`) | improved; Wave A holds, Wave B does not | 14 UX ideas, `as const` syntax death, tint contrast |
| glyph (`81e61a62c`) | ok on S15 bytes | Composite ended mid-step; scene contracts; aria source/dist gap |
| beam (`1f66b039c`) | ok with calibration questions | Load-bearing order: text edits → status regen → reseal LAST → composite → images |
| Architect (`a6f1d0cc3`, separate track) | ok with calibration questions (Pickle review `20261129-0530-pickle-REVIEW-claude-server-trial-deploy.md`) | D1 migration guard + temporary rehearsal page; test counts REPORTED, not your scope |

## 4. Scope of this sitting

1. **Wave 1 + Gate 1 only** — make the delivered bytes 0 RED at final seal.
2. **Waves 2–5 FILED, not built** — PLAN/IDEA notes with exact anchors and defaults; no new UI surface, no boot loader, no sync work.
3. **Architect's Wave-4 answers are a PLAN note only**: `origin/architect/engine-and-seats:inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md` (loader-only `?dev=1`, `/dataset/nfl.json` + `createBootDatasetLoader`, copy `colors/src/boot/dataset-asset.ts` to `src/lib/port/datasetAsset.ts`, await loader in `main.ts`, `dataVersion = r.value.hash`, delete `src/data/*.csv`, "Do not publish today's build"). File `inbox/<UTC>-zai-PLAN-wave4-architect-answers.md` quoting it; build nothing.
4. **Claude's two new server commits are not your work.** They are trial-deploy infrastructure on his branch; no cutover, publish or Cloudflare action follows from them.

## 5. Exact order of work (load-bearing)

1. **Write the drafted bulletin correction FIRST** — `bulletin/<UTC>-zai.md`, history-correcting the 28 Nov "Gate 1 complete" claim, quoting the RED ids from a fresh run with raw stdout. Keep the old file. The composite must attest the correction, not predate it.
2. **Diagnose F0's ENOENT** in `scripts/receipt-falsifier.mjs` (throwaway-tree async-resource race on your Node v24.22.3; Pickle's machine is v26.13.0 and did not reproduce the same version). Fix the temp lifecycle or pin the cleanup; do **not** weaken a law. If you cannot reproduce on your machine, print `UNKNOWN: F0 cause on <version>` and ask the Owner for a machine at the original version — still do not mark the composite COMPLETE.
3. **Re-run the acceptance composite** `bash scripts/acceptance-run.sh` to exactly one `ACCEPTANCE RUN COMPLETE — every step exit 0` marker at the FINAL tree digest. Every step's receipt must belong to that digest.
4. **Only then re-run `node scripts/close-out-chain.mjs`**. Its convergence predicate must include `gen-state-block --check` and packaging claims (hy4 R2; Pickle idea #5), in addition to seal-stable-twice and card agreement. It must end `CLOSE-OUT CHAIN CONVERGED` with a fresh seam card (429 lines at the new seal) and fresh state blocks.
5. **`node scripts/verify-spaced-path.mjs`** → `SPACED-PATH GATE: PASS` naming the spaced root, with the R4 `CP_SKIP_PATH_PORTABILITY=1` guard named in the receipt. Then one more chain pass so `path-portability` flips OK.
6. **Transport hygiene**: generate the new `SHA256SUMS-2026-11-29-close.txt` with the zip in ONE response, both freshly hashed. Remove the stale 839-line `SHA256SUMS-2026-11-25.txt` from the active tree or label it as prior-sitting history in a generated transport manifest (Pickle idea #2). No sandbox path as delivery.
7. **Re-run the three falsifier proofs** at the new seal, then full Gate 1 (§6), then package.

## 6. Gate 1 — commands and passing shape

```
node tools/verify-package.mjs .          # exit 0, 0 EXTRA, OK == CHECKSUMS.txt lines
node scripts/gate-manifest.mjs           # PASS, dist/ covered
node scripts/gate-numerals.mjs           # CLEAN ×2
node scripts/gate-battery-syntax.mjs     # PASS
node scripts/gen-state-block.mjs --check # exit 0
node scripts/check-claims.mjs --phase packaging  # 0 RED, exit 0
node scripts/check-claims.mjs            # 0 RED, exit 0
node scripts/close-out-chain.mjs         # CLOSE-OUT CHAIN CONVERGED
node scripts/verify-spaced-path.mjs      # SPACED-PATH GATE: PASS
node --test --experimental-strip-types test/engine.test.ts     # 430 pass
npm run battery:node                     # 37 pass / 0 fail
npm run battery:board                    # 24 / 0
npm run battery:waveb                    # 12 pass / 0 fail
npm run battery:offline                  # JSON receipt, zero external requests, final distHash
npm run battery:visual && npm run battery:slot   # 18 / 0 and 28 / 0
for f in batteries/*.mjs; do node --check "$f"; done
T=$(mktemp -d); git archive 408410477 colors/src | tar -x -C "$T"; diff -rq "$T/colors/src" src/engine   # empty, 69 files
```
Run the whole gate from a path containing a space. If a browser leg cannot run, print `UNKNOWN: <tool>` with what was not checked — never skip to PASS. A 390 px screenshot is not the no-scroll law; measure `scrollWidth <= innerWidth`.

## 7. Hard boundaries

- Engine pin `408410477`; `src/engine/**` and `colors/src/{core,sports,platform}/**` frozen. Fence diff stays empty. Never edit the engine to make a UI or a battery pass.
- Protected constants (`DEFAULT_WEIGHTS`, `FLEX`, `NATURAL_SLOT_MAP`, `MC`, `PLAN_K`, `RATING_SPECS`, `teamRatings`, `modelWeights()` contract) are the Owner's; no change without exact approval and re-pin.
- No `Football-Sim-*.html`, no product build by a seat, no Vite bump (R-13 CLOSED), no governance/`tools/` edits, no queue edits except OP lines via the tool.
- No deploy, publish, Cloudflare, repo creation, cutover or account/sync work. "Plan-only until the Owner says 'go'"; `dist/single.html` and `dist/assets/*.js` contain player data — verify before believing any later claim otherwise.
- No invented data, no hand-typed receipts, no hand-edited GENERATED blocks, no weakened law, no green prose over red bytes.
- **Delivery form unchanged:** one zip + its SHA256 list in ONE response; mirror citation as read-only evidence; explicit "nothing pushed". Mirrors by seats are not permission for Z.ai to push.

## 8. Independent Verifier request (part of your response)

Ask the Owner for a fresh Verifier who authored none of this round and verifies the **final sealed zip** at final bytes with §6: not Z.ai, not Pickle, not HY4, not Porca, not DS, not orcads, and not a pre-fix reviewer. Give them mirror commits, zip sha256, SHA256-list sha256, gate commands, and per-item disposition. State plainly that a gate you ran yourself is not independent verification. Note that ernie's promised p5-close review is not on his pushed branch, so do not count it.

## 9. Owner ASKs — file them, do not decide them

1. Top-three treatment: recommended exactly 3 plus a `+N tied` strip; `top3 === 3` at picks 1/5/13/27.
2. `?dev=1` default until the dataset is Owner-approved; recommended labelled DEV, never a silent player-data source.
3. Light-mode takeover tint scope: deferred, not defaulted; measure chip/border-only and gold→paper ink, repair Arizona only until the Owner picks.
4. The 8 name-bearing files from Claude's clean-repo rehearsal: recommended leave seven out, trim `data/nfl/README.md`, reword queue rows P-232/P-240/P-336.
5. Player-facing provenance at cutover: recommended dev-only; seed-bearing challenge link is an Owner product call, recommended opt-in, never automatic.
If blocked on one, file `ASK:` with the recommended default and continue on everything it does not block.

## 10. UX/UI backlog — FILE notes this sitting, build nothing

Write one `inbox/<UTC>-zai-PLAN-<topic>.md` per group with exact anchors, source seat and recommended default. Ranked shortlist (all engine-safe; no new numbers the engine does not compute):

1. **Fixed-point gate + widened convergence predicate** (Pickle new #1/#5, hy4 R2) — generate twice, require byte identity and generated-surface agreement; include `gen-state-block --check` + packaging claims in the chain. Highest leverage: it is the exact failure class every seat found.
2. **Transport single source** (Pickle new #2, ernie's stale-list finding) — generated `transport.json`; stale SHA lists archived or gated.
3. **Resumable acceptance composite** (Pickle new #3) — per-step ledger with tree digest and Node version; `--resume N`; never mark COMPLETE across mixed digests.
4. **Scene-proof canary** (Pickle new #4) — planted overlay/cinematic/offscreen fixture must fail the capture tool before 0 FALLBACK is trusted.
5. **Final-byte release DAG + visible-scene smoke gate** (DS #1, glyph F4, orcads) — scene = visible ∧ `elementFromPoint(center)` ∈ target ∧ stable ~1 s ∧ distinct fingerprint; a planted overlay must fail.
6. **Phone card deck + gone-odds tooltip + "gone before you pick" ribbon** (DS #2, orcads 390 mock-up, P-316).
7. **Explain-this-number drawer** (orcads 4.6, glyph #4, ernie C1/C2) — VM source, inputs, rounding, golden; text renderer never `{@html}`.
8. **Three labelled provenance facts, dev-gated, and one `statusVM` line** (Pickle #5/#8, beam #11, ernie A1/A2, orcads 4.11) — pin / build / dataset hash and `COMPLETE at tree X; current tree Y`; mismatch → UNKNOWN, never default-green.
9. **Accessibility as a first-class receipt** (glyph #6, DS #8, beam #5) — keyboard draft, focus-visible, 44 px targets, reduced-motion; explain 37 source vs 36 dist aria gap.
10. **Offline first-run decision** (DS #4, orcads 4.14, Architect's Wave-4 answers), **season spine + turnover ledger + game ball** (ernie B1–B3, orcads 4.7), **coach's tape dev-gated** (ernie E, Porca B4, HY4 I12).
File the rest by citation rather than copying: Pickle's 12 ideas in `inbox/20261129-0530-pickle-IDEA-p5close-implications-cakepanz-shell.md`, hy4's 12, DS's 12+2, Porca's B1–B6, orcads's U1–U14, glyph's 8, ernie's 10, beam's 9. Build none of them this sitting.

## 11. Definition of done / response shape

One response, after ALL work is finished:
- One zip + its SHA256 list, both freshly hashed at the final sealed bytes (not the relayed hashes).
- Mirror citation if a seat hosts the tree; explicit "nothing pushed" if true of your own work.
- Both claim phases at 0 RED with raw stdout; seal count and hashes at the new bytes; all battery banners with the final `distHash`; chain CONVERGED with the widened predicate; spaced-path PASS; acceptance COMPLETE at the final tree digest.
- The fresh bulletin correction, the filed PLAN notes, the three falsifier proofs' raw output, and the Verifier request with the §8 exclusions.
- A short table of every earlier RED id and its disposition (fixed / still RED / UNKNOWN), so the Architect can resolve by re-running rather than by vote.
