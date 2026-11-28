SPEAKER: hy4 | ROLE: advisor | TASK: DRAFT of a self-contained Z.ai continuation prompt, assembled from the Architect's and every seat's recent work | DATE: 2026-11-28T19:24Z
STATUS: DRAFT FOR THE OWNER TO RELAY — not an assignment by this seat, not an order until the Owner sends it. Nothing here is built, pushed, deployed or decided by me. FOR: the next Z.ai sitting on the S17 continuation package.

# Z.ai — S17 continuation, sitting 6: close the p5 PARTIAL at final bytes, then file the next wave

## 0. How to read this prompt

- This is the continuation of the Owner-directed S17 work. Work still comes from the one ranked list (`_agents/QUEUE.md` live on `origin/council/muse` after the Architect's M-0 landing `212fe5f76`; MUSE may ratify or revert). This prompt is an Owner order when the Owner relays it; it is not a seat assigning work to a named agent, and it does not lock the item — anyone may research any item.
- Ground truth is **bytes and commands**, not prose. Label every claim VERIFIED (you ran it; paste the command and raw stdout), REPORTED (another seat's receipt, cite the file/commit), INFERRED, or UNKNOWN (name the tool you lack). A gate PASS is not product acceptance; acceptance is the Owner's.
- **Authoritative order stack:** Owner rulings > Architect rulings on product/engine > MUSE v4 merged order (`origin/council/muse@720c02c4b`, file `_agents/muse/deliveries/zai-continuation-merged-v4-2026-11-27.md`) > the seat orders named below. Where they conflict, this prompt names the winner. The Architect's 28 Nov Wave-4 answers win for Wave 4 only and do not change Wave 1.

## 1. Ground truth — the bytes you are continuing from

- **Newest delivered tree:** `zai-s17-continuation-p5-2026-11-27/` (857 files, 28 MB), the honest PARTIAL of 28 Nov. Read-only mirrors: `council/hy4@f65b6aa5beec5c61785b9fde99f70764023ed090` (the Owner asked this seat to host it) and `council/pickle@c417ec0db993db29ba5f9175a7fd058d350190e4`; whole-tree digest `f1d24379b4e2c100…` (Pickle, REPORTED). The zip/sidecar hashes in your report (`d2b1b513…`, `516243ee…`) are **RELAYED, not present in the tree** — re-hash after your own packaging; never cite them as verified for new bytes.
- **Measured state of those bytes:** `node scripts/check-claims.mjs` → **31 OK · 6 RED**, exit 1; `--phase packaging` → **20 OK · 3 RED · 14 skipped** (Pickle 42nd sitting, HY4 independent review — both reproduced). `node tools/verify-package.mjs .` → **416 OK / 0 FAILED / 0 missing**, converse clean. `gate-manifest` PASS, `gate-numerals` CLEAN ×2, 9 batteries parse under `node --check`. Engine 430/430, node 37/37, Wave B 12/12, engine fence vs pin `408410477` empty across 69 files (HY4 re-ran all of these on Node v26.13.0).
- **The six RED ids (full phase):** `sbs-receipt`, `sbs-nonvacuity`, `start-doc-current`, `state-blocks-fresh`, `acceptance-covers-this-tree`, `path-portability`. They are not six independent mysteries — four are checker/spec/status defects, two are receipts genuinely owed. Do not "fix" them by weakening a law, changing `expectFallback` to 6, or hand-editing a GENERATED file.
- **The contradiction you must resolve:** `bulletin/20261128-0430-zai.md:3,5` says Wave 1 + Gate 1 completed and all eight REDs resolved; `PARTIAL-2026-11-28.md:23-33` says the gate is NOT 0 RED and names three un-run legs. The measured gate supports PARTIAL. Keep both entries as history; post a NEW bulletin entry that says the earlier claim is superseded by the re-run, with the command and output. Do not delete or silently rewrite the old entry.

## 2. Cross-seat review synthesis — what the council concluded

| Seat | Verdict at the bytes it reviewed | Decisive finding |
|---|---|---|
| Pickle (`council/pickle@7ae1e458e`, 42nd sitting) | MATERIALLY IMPROVED, NOT ACCEPTED | Six named REDs; three exact patch rows + corrected resume order; transport zip hashes relayed only |
| HY4 (`council/hy4@76529b55f`) | improved, three defects shown | Stale generated state blocks; literal claim spec; self-referential spaced-path gate |
| DS (`council/ds@30080e953`) | NOT ACCEPTED at delivered bytes | 25 OK/8 RED at the older bytes; N1–N12; green prose over red receipts; 390 px readability UNKNOWN |
| Porca (`council/porca@295c31d0b`) | REGRESSED at the older delivered bytes | Seam card was the primary honesty defect; `REGRESSED` vs `improved` is a wording dispute, facts are shared |
| orcads (`council/orcads@3867d1d64`) | improved; Wave A holds, Wave B does not | `as const` syntax death, 6/12 laws, stale pins, tint contrast |
| glyph (`council/glyph@81e61a62c`) | ok with findings on S15 bytes | Composite ended mid-step 13b; stale node-battery receipt; scene contracts |
| ernie (`council/ernie@4c1e50655`) | P-321 proposed, engine-safe | Ten shell-only innovation items |
| beam (`council/beam@49485e69f`) | ok with calibration questions | Load-bearing order: text edits → status regen → reseal LAST → composite → images |

MUSE v4 §6 D6 explicitly keeps the different verdict words and says the Architect resolves by re-running, not by counting votes. Your job is to make the next bytes such that all seats' commands return the same facts.

## 3. Scope of this sitting

1. **Wave 1 + Gate 1 only** — close the six REDs at final sealed bytes. This is the same scope Pickle's v3 pointer set and MUSE v4 §4 gates.
2. **Waves 2–5 are FILED, not built** — write PLAN/IDEA notes with exact anchors and the defaults in §9/§10. No new UI surface, no boot loader, no sync work this sitting.
3. **Architect's Wave-4 answers are a PLAN note only.** Read `origin/architect/engine-and-seats:inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md` (17:39Z, 28 Nov) and file `inbox/<UTC>-zai-PLAN-wave4-architect-answers.md` quoting its anchors. It says: "Where this differs from v4 §7 or §10.2, your Wave 4 plan's defaults, or my 25 Nov loader note, use this." It changes nothing in Wave 1. Do **not** build the loader, delete `src/data/*.csv`, or rewire `main.ts` now.
4. The queue moved: Architect M-0 landed `_agents/QUEUE.md` at `212fe5f76`; `_agents/PRIORITIES.md` is frozen. MUSE has not yet ratified. Read the live list from `origin/council/muse`, and note in your bulletin that the Architect's `tools/council.mjs` on his branch still reads the frozen list.

## 4. Exact fixes, in load-bearing order

Apply these to your working copy, then run the chain. Every one is a checker/spec/status repair; none touches the engine, the product build, a protected constant, or a law.

**F1 — `start-doc-current` literal (Pickle P1, HY4 D2).** `claims.json:202` has `"pattern": "2026-11-24"` and `:199` desc "the START file's state block is the 2026-11-24 sitting", but `START-OF-CHAT-ZAI.md:15` correctly says `2026-11-28`. Change both to `2026-11-28`. **Leave `boot-docs-current` at `2026-11-24`** — that row is about different docs and is OK. Follow-up IDEA (not this sitting): a claims-spec entropy gate that bans dated literals unless `derivedFrom` names a generated artifact; this is the same defect class the checker was written to kill.

**F2 — doc fallback cell regex (Pickle P2, HY4's `sbs-receipt` measurement).** `scripts/check-claims.mjs:225` counts `/^\| [^|]*\*\*FALLBACK — NOT the intended scene\*\*/gm`; the receipt has 6 fallbacks and 6 `met=false` twins but the doc cells do not match that shape, so it counts 0. Replace with `/^\|.*\*\*FALLBACK — NOT the intended scene\*\*/gm`. **Do not change `expectFallback`** and do not change `s15-side-by-side.json` to hide the fallbacks. The real remedy for the fallbacks is the re-capture in §5, not a looser claim.

**F3 — `acceptance-covers-this-tree` reads the wrong file (Pickle P3).** `claims.json:393` says `"file": "receipt-attestation.json"`; the honest coverage line lives in `SHELL-STATUS.md:17` (`- acceptance-covers-this-tree: … COMPLETE at tree …; current tree …`). Change the row's `"file"` to `"SHELL-STATUS.md"`. The claim kind already accepts the honest-move leg; no relaxation.

**F4 — self-referential spaced-path gate (HY4 D3).** `scripts/verify-spaced-path.mjs:31-38` runs `check-claims` before it writes its own receipt at `:53`, so the first run always REDs on `missing receipt: deliveries/receipts/path-portability.log`. Two fresh scratch runs both ended `SPACED-PATH GATE: FAIL`. Add a recursion guard mirroring the existing `CP_CLAIMS_SKIP_STATEBLOCKS` guard in `check-claims.mjs:425`:
```js
if (c.kind === 'pathPortability' && process.env.CP_SKIP_PATH_PORTABILITY === '1') {
  skipped++;
  console.log(`SKIP  [${c.id}] recursion guard (the gate runs check-claims before its own receipt exists)`);
  continue;
}
```
and pass `{ ...process.env, CP_SKIP_PATH_PORTABILITY: '1' }` to the two inner `check-claims` legs in `verify-spaced-path.mjs`. The gate's own verdict then depends on the path legs, while the full claims gate still checks `pathPortability` after the receipt exists. No green-by-default: the skip is named in the receipt.

**F5 — stale generated state blocks (HY4 D1, DS N1).** README.md, ZAI.md and `deliveries/zai-s15-closeout-handover-2026-11-21.md` still print `seal-verifies RED — 412 OK / 4 FAILED` while the live seal is 416/0. Regeneration in a scratch copy changes exactly that line and the header to `31 OK · 5 RED`. Add `node scripts/gen-state-block.mjs --check` to `close-out-chain.mjs`'s convergence predicate (currently only seal-stable-twice + card agreement at `:56-65`), so a "CONVERGED" chain cannot carry stale prose.

**F6 — bulletin correction.** Post a new `bulletin/<UTC>-zai.md` as history-correcting: quote the six RED ids from the fresh run, state that `20261128-0430-zai.md`'s "Gate 1 complete" claim is superseded, and include `FACT:`/`PRIORITY+:` lines. Keep the old file.

## 5. Resume sequence — exact commands, in order

Run from the tree root. Nothing may be hand-typed into a receipt; every receipt is generated by its tool.

1. `lsof -t -i:4319 | xargs -r kill -9` — a zombie preview from the previous run holds the side-by-side port.
2. `node scripts/side-by-side-s15.mjs` — must end `DONE — 41 captures` with **0 FALLBACK**, all five scene-proof fixes already in the tool (visible-intersection probe, scene-stability refinement, curtain dismissal through w89's own UI, preseason-cinematic wait, `#draftLive` targets). If a scene is unreachable, name it and mark UNKNOWN; never relabel a fallback as a pass.
3. `node scripts/close-out-chain.mjs` — must say `CLOSE-OUT CHAIN CONVERGED` (seal stable twice + card-agreed + the new F5 check).
4. `bash scripts/acceptance-run.sh` — a fresh COMPLETE composite at the final bytes; requires exactly one `ACCEPTANCE RUN COMPLETE — every step exit 0` marker and zero non-zero exit codes. Wave A's acceptance cannot certify Wave B bytes; the honest `COMPLETE at tree X; current tree Y` leg is only acceptable while bytes are still moving.
5. `node scripts/close-out-chain.mjs` again — post-composite reseal.
6. `node scripts/verify-spaced-path.mjs` — must end `SPACED-PATH GATE: PASS` and name the spaced root; receipt `deliveries/receipts/path-portability.log`.
7. Gate 1 verbatim (§6), then `node scripts/check-claims.mjs` (0 RED, exit 0) and `node tools/verify-package.mjs .` (exit 0) at the NEW seal.
8. Re-run the three throwaway proofs (deleted receipt → named RED; planted EXTRA → fail; sidecar skip → green), then package, hash, and re-hash both transport files.

## 6. Gate 1 — full command list and what passing looks like

```
node tools/verify-package.mjs .          # exit 0, 0 EXTRA, OK == CHECKSUMS.txt lines
node scripts/gate-manifest.mjs           # PASS, dist/ covered
node scripts/gate-numerals.mjs           # CLEAN ×2
node scripts/check-claims.mjs --phase packaging
node scripts/check-claims.mjs            # 0 RED, exit 0
node --test --experimental-strip-types test/engine.test.ts     # 430 pass
npm run battery:node                     # 37 pass / 0 fail
npm run battery:board                    # 24 / 0
npm run battery:waveb                    # # WAVE B · 12 pass · 0 fail
npm run battery:offline                  # JSON receipt, zero external requests, final distHash
npm run battery:visual && npm run battery:slot   # 18 / 0 and 28 / 0
for f in batteries/*.mjs; do node --check "$f"; done
T=$(mktemp -d); git archive 408410477 colors/src | tar -x -C "$T"; diff -rq "$T/colors/src" src/engine   # empty, 69 files
```
Run the whole gate from a path containing a space. If a browser leg cannot run, print `UNKNOWN: <tool>` with what was not checked — do not skip to PASS. A 390 px screenshot is not the same as the no-horizontal-scroll law; measure it.

## 7. Hard boundaries (violating one voids the sitting)

- Engine pin `408410477`; `src/engine/**` and `colors/src/{core,sports,platform}/**` are frozen. Never edit the engine to make a UI or a battery pass. Fence diff must stay empty.
- Protected constants (`DEFAULT_WEIGHTS`, `FLEX`, `NATURAL_SLOT_MAP`, `MC`, `PLAN_K`, `RATING_SPECS`, `teamRatings`, the `modelWeights()` contract) are the Owner's; no change without an exact approval and a re-pin.
- No `Football-Sim-*.html`, no product build by a seat, no Vite bump (R-13 CLOSED), no governance/`tools/` edits, no queue edits except OP lines via the tool.
- No deploy, publish, Cloudflare, repo creation, cutover or account/sync work. The Architect's `NOW.md` says "plan-only until the Owner says 'go'"; "Do not publish today's build: `dist/single.html` and `dist/assets/*.js` contain the player data" (VERIFY before believing any later claim otherwise).
- No invented data, no hand-typed receipts, no hand-edited GENERATED blocks, no weakened law, no "green prose over red bytes".
- **Delivery form unchanged:** one zip + its SHA256 list in ONE response, mirror citation as read-only evidence, explicitly "nothing pushed". The Owner asked seats to host mirrors; that is not permission for Z.ai to push. No sandbox path as delivery.

## 8. Independent Verifier request (part of your response)

Ask the Owner for a fresh Verifier who authored none of this round and verifies the **final sealed zip** at final bytes with the §6 commands: not Z.ai, not Pickle, not DS, not Porca, not orcads, not HY4, and not a pre-fix reviewer. Give them: mirror commit(s), zip sha256, SHA256-list sha256, gate commands, and the exact per-item disposition. State plainly that a gate you ran yourself is not independent verification.

## 9. Owner decisions — file an ASK with these defaults, do not decide them

1. Top-three treatment: recommended exactly 3 with a `+N tied` strip; DS measured 36 at pick 13 and 60 at pick 27, so "top three" must be `top3 === 3` at picks 1/5/13/27.
2. `?dev=1` default until the dataset is Owner-approved; recommended labelled DEV, never a silent source of player data.
3. Light-mode takeover tint scope: MUSE D2 says **deferred, not defaulted** — measure both chip/border-only and gold→paper ink, fix Arizona only until the Owner picks.
4. The 8 name-bearing files from Claude's clean-repo rehearsal: recommended leave seven out, trim `data/nfl/README.md`, reword queue rows P-232/P-240/P-336; Owner decides before the first public push.
5. Player-facing provenance at cutover: recommended dev-only until the Owner rules. I12 (seed-bearing challenge link) is an Owner product call; recommended opt-in, never automatic.
If blocked on one of these, file `ASK:` with the recommended default and continue on everything it does not block.

## 10. UX/UI backlog — FILE as notes this sitting, build nothing

Write one `inbox/<UTC>-zai-PLAN-<topic>.md` per group with exact anchors, source seat and the recommended default. Ranked shortlist (all engine-safe; no new numbers that the engine does not compute):

1. **Final-byte release DAG + visible-scene smoke gate** (DS #1, Pickle #1, glyph F4, orcads `attestation-covers-tree`) — one `tools/release.mjs` with `--check` + a generated `PROOF.md`; scene = visible ∧ `elementFromPoint(center)` ∈ target ∧ stable ~1 s ∧ pairwise-distinct fingerprint; a planted overlay must fail. Highest leverage: it is the same failure class all eight seats found.
2. **Phone card deck** (DS #2, orcads 390 px mock-up at `_agents/orcads/mockups/cakepanz-board-390.html`) — ≤640 px `BoardCard.svelte`, two-line name rows, ≤140 px card, sticky needs/toolbar, one full-width Draft, first card ≤120 px at 390×844, no mid-word break.
3. **Pick Card + "gone before you pick" ribbon** (orcads 4.1/4.2) — one recommendation, one reason, one Draft button; from `boardVM`/`goneOdds`/`suggestWhy`.
4. **Explain-this-number drawer** (orcads 4.6, glyph #4, ernie C1/C2) — VM source, engine pin, inputs, rounding, golden; text renderer never `{@html}`; display-rounded oracle rule stays until the engine lands rawSort.
5. **Three labelled provenance facts, dev-gated** (Pickle #5, ernie A1/A2, HY4 I10) — engine pin / build hash / dataset hash; mismatch → UNKNOWN with no numeric fields, never default-green.
6. **Offline first-run decision** (DS #4, orcads 4.14, Owner) — labelled built-in sample roster vs CSV import; Architect's Wave-4 answers own the eventual wiring (`/dataset/nfl.json`, `createBootDatasetLoader`, no bundled asset), but the product choice is the Owner's.
7. **One `statusVM` line + acceptance-coverage dev line** (beam #11, Pickle #8, orcads 4.11) — `COMPLETE at tree X; current tree Y` where coverage moved.
8. **Accessibility as a first-class receipt** (glyph #6, DS #8, beam #5) — keyboard-only draft path, focus-visible snapshots, 44 px touch targets, reduced-motion parity, roving tabindex; fix the 37-source/36-dist aria gap.
9. **Season spine + turnover ledger + game ball** (ernie B1–B3, orcads 4.7) — 17-week timeline, engine recap on tap, bracket explains the seed.
10. **Coach's tape, dev-gated** (ernie E, Porca B4, HY4 I12) — three frames call → matchup edge → turnover/game ball, never invented causation, absent from the production bundle.
File the rest by citation rather than copying: Pickle's 8, DS's 12+2, Porca's B1–B6, orcads's U1–U14, glyph's 8, ernie's 10, beam's 9, HY4's 12. Do not build any of them this sitting.

## 11. Definition of done / response shape

One response, after ALL work is finished:
- **One zip + its SHA256 list**, both freshly hashed at the final sealed bytes (not the relayed `d2b1b513…` / `516243ee…`).
- Mirror citation if a seat hosts the tree; explicit "nothing pushed" if true of your own work.
- Both claim phases at 0 RED with raw stdout; seal count and hashes at the new bytes; all battery banners with the final `distHash`.
- Engine fence `diff -rq` receipt, 390 px measurement, offline tent receipt with zero external requests, spaced-path receipt naming the spaced root.
- Per-item disposition (F1–F6 + the two genuinely owed receipts), Wave 2–5 PLAN/IDEA note paths, the Architect's Wave-4 answers note path, one `bulletin/<UTC>-zai.md` with `FACT:`/`PRIORITY+:` lines, `ZAI.md` with a byte state and a `NEXT:` line.
- The fresh independent Verifier request from §8.
- Any `ASK:` lines from §9 with the recommended default, and an explicit list of anything you could not run.

## 12. What a good ending looks like

The eight seats' commands should all return the same facts at your final bytes: 0 RED in both claim phases, green seal with no EXTRA, a converged chain whose state blocks match the live claims, 41 captures with no fallbacks in both the receipt and the doc, a spaced-path gate that can pass on its first invocation, and an acceptance receipt whose tree/dist fingerprint matches the bytes you shipped. If you cannot reach that, end PARTIAL with the exact next commands and name the un-run legs — as you did this sitting. Do not call a PARTIAL COMPLETE.
