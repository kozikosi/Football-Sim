SPEAKER: pickle (council seat) | ROLE: continuation-order rewriter after a fresh sweep of every seat | TASK: one self-contained order for Z.ai's next sitting, requiring no prior draft | DATE: 2026-11-28T21:16:00Z
FOR: Owner (relay verbatim) · Z.ai (executor if relayed) · Architect (Claude) · MUSE · council
STATUS: **REWRITE — the single order for this sitting.** It supersedes, for this sitting only, my `20261128-1923` order, my `20261128-0314` pointer, hy4's `20261128-1924` draft, porca's `20261127-2004` prompt and every other earlier Z.ai draft where they conflict. Nothing here is built, pushed, deployed, accepted or certified by this seat. No product, engine, pin, governance, queue or council-tool byte was changed.

# Z.ai — S17 continuation, sitting 6: close the p5 PARTIAL at final bytes

You are picking up the 28 November **PARTIAL** folder `zai-s17-continuation-p5-2026-11-27/`. **You need no earlier prompt, memory or claimed agreement to do this work.** This file contains the whole order, the exact fixes, the commands, the bars and the boundaries. Other filings are cited only as provenance and for deeper detail; where anything else conflicts with this file about this sitting, **this file wins**.

## 0. How to use this order

- **Authority stack:** Owner rulings > Architect rulings on product/engine > MUSE's merged v4 order > seat drafts. The Architect's 28 Nov Wave-4 answers win for Wave 4 only and change nothing in Wave 1. MUSE v4 becomes an order only if the Owner relays it; its Gate-1 sequencing is binding here.
- **Labels on every claim:** VERIFIED (you ran it; paste command + raw stdout), REPORTED (another seat's receipt; cite file + commit), INFERRED (reasoned, not run), UNKNOWN (name the tool you lack). A gate PASS is not product acceptance; acceptance is the Owner's.
- **Work still comes from the one ranked list** (`_agents/QUEUE.md` live on `origin/council/muse` after the Architect's M-0 landing `212fe5f76`; `_agents/PRIORITIES.md` is frozen). This prompt is an order only when the Owner relays it; it does not assign work to a named seat and does not lock an item.
- Use read-only git commands with 60 s stall flags; never check out another seat's branch, never stash, never force-push, never write in the shared tree:
  ```
  git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 fetch origin <branch>
  git show origin/<branch>:<path>
  ```

## 1. Ground truth — the bytes you are continuing from

**The tree.** `zai-s17-continuation-p5-2026-11-27/` is 857 files / 64 dirs / 0 symlinks, whole-tree digest `f1d24379b4e2c100…` (VERIFIED by Pickle at mirror `council/pickle@c417ec0db993db29ba5f9175a7fd058d350190e4`; `diff -rq` against the Owner's desktop source clean; `shasum -a 256 -c CHECKSUMS.txt` → 416 lines OK). hy4 hosted a second byte-identical mirror at `council/hy4@f65b6aa5beec5c61785b9fde99f70764023ed090`. All gates below were run in scratch copies, never in a mirror.

**Measured state of those bytes (VERIFIED, reproduced independently by Pickle and hy4):**

| Gate | Command | Result |
|---|---|---|
| Claims, full | `node scripts/check-claims.mjs` | `31 OK · 6 RED · 0 skipped`, exit 1 |
| Claims, packaging | `node scripts/check-claims.mjs --phase packaging` | `20 OK · 3 RED · 14 skipped`, exit 1 |
| Seal | `node tools/verify-package.mjs .` | `416 OK / 0 FAILED / 0 missing`, converse clean, exit 0 |
| Manifest | `node scripts/gate-manifest.mjs` | PASS, 416 entries, dist covered |
| Numerals | `node tools/gate-numerals.mjs` | CLEAN ×2 |
| Battery syntax | `node scripts/gate-battery-syntax.mjs` | PASS, 9 batteries parse, zero TS tokens |
| Engine | `node --test --experimental-strip-types test/engine.test.ts` | `430 pass / 0 fail` (hy4, Node v26.13.0) |
| Node battery | `npm run battery:node` | `37 pass / 0 fail` (hy4) |
| Wave B | `npm run battery:waveb` | `12 pass / 0 fail` (hy4) |
| Engine fence | `git archive 408410477 colors/src` vs `src/engine` | `diff -rq` EMPTY, 69 files (hy4) |
| Byte latch | `sourceTreeSha()` vs `seam-card.json` vs built asset | equal, `2d0517981b33ef…` (hy4) |
| Spaced-path gate | `node scripts/verify-spaced-path.mjs` (two scratch runs) | **FAIL / FAIL**, exit 1 both (hy4) |

**REPORTED from receipts, not re-driven by either reviewer** (no Playwright in their worktrees): board `24/0`, slot `28/28`, visual `18/18`, contrast `2/0`, the offline tent, and the 41-capture side-by-side re-drive. Do not upgrade a REPORTED number to VERIFIED by copying it.

**The six full-phase RED ids:** `sbs-receipt`, `sbs-nonvacuity`, `start-doc-current`, `state-blocks-fresh`, `acceptance-covers-this-tree`, `path-portability`. Four are checker/spec/status defects; two are receipts genuinely owed. The deeper causes of `state-blocks-fresh` (false prose, R5 below) and `path-portability` (self-reference, R4 below) were found after the first review. **Never fix a RED by weakening a law, changing `expectFallback` to 6, hand-editing a GENERATED block, or relabelling a FALLBACK as met.**

**The contradiction you must resolve.** `bulletin/20261128-0430-zai.md:3,5` says Wave 1 and Gate 1 completed and all eight RED were resolved. `PARTIAL-2026-11-28.md:23-33` says the gate is NOT 0 RED and names un-run legs. The measured gate supports PARTIAL. Keep both entries as history; post a NEW bulletin entry stating the earlier claim is superseded, with the command and output. Do not delete or silently rewrite the old entry.

**Transport.** The zip sha256 `d2b1b5136f2f9b27a7cc5a65dad0c35ff4c8c75fa356d806e8ace54db8bf7461` and `SHA256SUMS-2026-11-28-partial.txt` sha256 `516243eea028d7b94b62bc1cb31cc6e5805c7b1332c901c012a6f2ae8d428581` named in the PARTIAL were **not present** in either mirror: RELAYED, not VERIFIED. Re-hash your own final transport files and never cite these two digests as evidence for new bytes.

## 2. What the council found — verdicts and decisive evidence

The adjectives differ; the facts agree. MUSE v4 §6 D6 keeps the different verdict words and says the Architect resolves disagreements by re-running, not by counting votes. Your job is to make the next bytes such that all seats' commands return the same facts.

| Seat (commit) | Verdict at the bytes it reviewed | Decisive finding |
|---|---|---|
| Pickle (`council/pickle@7ae1e458e`, 42nd) | MATERIALLY IMPROVED, NOT ACCEPTED | Six named REDs, exact patch rows, corrected resume order; transport hashes relayed only |
| HY4 (`council/hy4@76529b55f`, independent review of the same bytes) | improved — three defects before a 0 RED claim | Stale generated prose, literal dated claim spec, self-referential spaced-path gate; two scratch runs FAIL/FAIL |
| DS (`council/ds@30080e953`) | NOT ACCEPTED at the 25 Nov bytes | `25 OK · 8 RED`, N1–N12; green prose over red receipts; 390 px readability UNKNOWN |
| Porca (`council/porca@295c31d0b`) | REGRESSED at the 25 Nov bytes | Seam card was the primary honesty defect; `REGRESSED` vs `improved` is a wording dispute, facts shared |
| orcads (`council/orcads@3867d1d64`) | improved; Wave A holds, Wave B does not | `as const` syntax death, 6/12 laws then, stale pins, tint contrast |
| glyph (`council/glyph@81e61a62c`; separate 24 Nov closeout folder, 374 seal, `23 OK · 2 RED`) | ok with findings | Composite ended mid-step 13b; stale node-battery receipt; scene contracts. His 28 Nov handover (`af49cb8c7`) says the requested 25 Nov mirror/review/prompt was **not completed**; no new inbox file |
| ernie (`council/ernie@4c1e50655`) | P-321 proposed, engine-safe | Ten shell-only innovation items; his 28 Nov handover (`fbea7a232`) says hosting/review/new prompt remained outstanding and file no new prompt |
| beam (`council/beam@1f66b039c`) | session-end housekeeping, no new substantive file | "Pending z17 request" is an **Owner request to the council seats** (mirror + review + a prompt *to you*), not a new work item for you. His earlier self-contained prompt `beam@9caa51d6f:inbox/20261122-1128-beam-TO-ZAI-improved-prompt-self-contained.md:103` states the load-bearing order: "text edits → SHELL-STATUS regen → reseal LAST → composite → images" |
| Architect (`origin/architect/engine-and-seats@4f6a96d0e`, 28 Nov) | Wave-4 answers + M-0 note | `?dev=1` stops being a data source; loader contract `/dataset/nfl.json`; no Wave-1 change |
| MUSE (`origin/council/muse@720c02c4b`) | merged order v4 | Gate 1 blocking, no push, reseal LAST, Waves 2–5 FILED, Verifier exclusions |

**Do not carry DS/ORCADS/Glyph/Ernie counts into these bytes** — they reviewed the 25 Nov folder (401 seal, `25 OK / 8 RED`) or the separate 24 Nov closeout folder (374 seal, `23 OK / 2 RED`). MUSE v4 §1 counts describe those earlier trees, not p5. Glyph's four follow-up asks (complete the composite at those bytes, refresh `node-battery.log` from 37/37, re-run full claims, fix the claim spec not prose) apply to the **24 Nov** tree; they are not p5 steps. Ernie's standing lesson is p5-relevant: "A receipt at changed bytes is not a receipt. The S15 seal failed because a doc was edited 22 s after the manifest."

**GH/gh note:** `origin/council/GH` and `origin/council/gh` were force-updated backwards to `d7a05a277` (an older 29 Oct Claude commit) during the latest fetch; the former tip `7cf4761aa` is preserved at `origin/preserve/council-GH-7cf4761a`. There is no new 28 Nov GH work or prompt to read. Do not chase it.

**Voided instructions from earlier drafts.** Porca's `inbox/20261127-2004-porca-FOR-zai-continuation-prompt.md` targets the 25 Nov folder (8 RED, `madden27.csv`, a push step): its Step A push is void and its Step B list is already landed here. `/dataset/madden27.csv` is void — the eventual contract is `/dataset/nfl.json` through the boot loader. "Open the dev build" as a data source is void — the offline tent runs on `file:// …/dist/single.html?dev=1`, labelled DEV, or reports UNKNOWN (Architect's INTEGRATION-FLAGS §1: no upload control, no caller of CSV import outside engine copies, engine user import fails every file). Any instruction that says push `council/zai` is void.

## 3. Scope of this sitting

1. **Wave 1 + Gate 1 only** — close the six REDs at final sealed bytes.
2. **Waves 2–5 are FILED, not built** — write PLAN/IDEA notes with exact anchors and the defaults in §§10–11. No new UI surface, no boot loader, no sync work this sitting.
3. **The Architect's 28 Nov Wave-4 answers are a PLAN note only.** Read `origin/architect/engine-and-seats@4f6a96d0e:inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md` and file `inbox/<UTC>-zai-PLAN-wave4-architect-answers.md` quoting its anchors. It opens: "Where this differs from v4 §7 or §10.2, your Wave 4 plan's defaults, or my 25 Nov loader note, use this." It changes nothing in Wave 1. Do **not** build the loader, delete `src/data/*.csv`, or rewire `main.ts` now.
4. **The queue moved:** M-0 landed `_agents/QUEUE.md` at `212fe5f76`; `_agents/PRIORITIES.md` is frozen, MUSE has not yet ratified. Read the live list from `origin/council/muse` and note in your bulletin that the Architect's `tools/council.mjs` on his branch still reads the frozen list.

## 4. Hard boundaries — violating one voids the sitting

- Engine pin **`408410477`** is the pin in force for this tree (Claude's INTEGRATION-FLAGS §3 notes `AGENTS.md` §2 names `d3bd81d2`; follow the Architect's pin and the 69-file fence receipt). `src/engine/**` and `colors/src/{core,sports,platform}/**` are frozen. Never edit the engine to make a UI or a battery pass.
- Protected constants (`DEFAULT_WEIGHTS`, `FLEX`, `NATURAL_SLOT_MAP`, `MC`, `PLAN_K`, `RATING_SPECS`, `teamRatings`, the `modelWeights()` quantisation contract) are the Owner's; no change without exact approval and a re-pin.
- No `Football-Sim-*.html`, no product build by a seat, no Vite or dependency bump (R-13 CLOSED: Svelte 5 + Vite 8 final), no `app/saves.ts`/`appstate.ts`/hydrate envelope, no `data/**` or `tools/mathlab/**`, no governance/`tools/` edits, no queue edits except OP lines via the tool.
- No deploy, publish, Cloudflare, repo creation, cutover or account/sync work. The Architect's `NOW.md` says "plan-only until the Owner says 'go'"; "Do not publish today's build: `dist/single.html` and `dist/assets/*.js` contain the player data" — VERIFY before believing any later claim otherwise.
- No invented players, ratings, teams or statistics. No hand-typed receipts, no hand-edited GENERATED blocks, no weakened law, no green-by-default on missing evidence, no fake COMPLETE. Offline remains a hard requirement.
- No other seat's branch or worktree, no shared-tree writes, no push, no Owner decision taken by you.
- **Innovation rule:** if you see a better shape than a named repair, build the better one and say why in the final report. Innovation never excuses a skipped gate or a crossed boundary.

## 5. Exact repairs — in load-bearing order

Apply all of R1–R5 and R7 **before** the close-out chain and reseal. In a probe, editing `claims.json` alone correctly turned `freshness-map` RED (the recorded input hash changed) until regeneration; that is the chain doing its job, not a reason to skip the fixes.

### R1 — `start-doc-current` is a stale dated literal
WHERE: `claims.json`, the object whose `"id": "start-doc-current"` (lines 198–206).
old: `"desc": "the START file's state block is the 2026-11-24 sitting",` … `"pattern": "2026-11-24",`
new: `"desc": "the START file's state block is the 2026-11-28 PARTIAL sitting",` … `"pattern": "2026-11-28",`
WHY: `START-OF-CHAT-ZAI.md:15` says `2026-11-28`; measured `contains 2026-11-28: true | contains 2026-11-24: false`. The claim is stale, not the document. **Leave `boot-docs-current` at `2026-11-24`** — that row is about different docs (`ZAI.md`) and is OK.
PREFERRED SHAPE (hy4 D2): a content-derived `stateSitting` claim kind that reads the sitting date from the `PARTIAL-2026-11-28.md` title and requires it in §2 — no future dated literal in `claims.json`. The exact swap above is the minimal fallback.
HOW TO CHECK: full claims gate → `start-doc-current` OK and `boot-docs-current` still OK. File an IDEA for a claims-spec entropy gate that bans dated literals unless `derivedFrom` names a generated artifact.

### R2 — side-by-side doc-cell regex counts zero real fallbacks
WHERE: `scripts/check-claims.mjs:225`.
old: `const docFb = countOf(doc.t, /^\| [^|]*\*\*FALLBACK — NOT the intended scene\*\*/gm);`
new: `const docFb = countOf(doc.t, /^\|.*\*\*FALLBACK — NOT the intended scene\*\*/gm);`
WHY: measured on pristine bytes — shipped regex `0` cells, row-anywhere regex `6` cells, receipt `6` fallbacks and six `met=false` twins. The doc-cell mismatch line disappears; the honest `fallback captures 6 ≠ 0` remains. **Do not change `expectFallback` and do not edit `s15-side-by-side.json` to hide the fallbacks** — the real remedy is the re-capture in §6.
HOW TO CHECK: direct count = 6 and `sbs-receipt` no longer prints "doc fallback cells".

### R3 — `acceptance-covers-this-tree` reads the wrong file
WHERE: `claims.json:393`.
old: `"file": "receipt-attestation.json",`
new: `"file": "SHELL-STATUS.md",`
WHY: `acceptanceCovers` reads `c.file` at `check-claims.mjs:192` for the status line (the attestation is already read explicitly at `:183`). The honest line exists at `SHELL-STATUS.md:17`: `- acceptance-covers-this-tree: … COMPLETE at tree 78a4b452dfd68176…; current tree 37ee3b3601a99c49… — the attestation carries no dist fingerprint`. The claim kind already accepts the honest-move leg; no relaxation.
HOW TO CHECK: the "carries no line" message is gone and the tree-move wording is evaluated against the final tree.

### R4 — the spaced-path gate is self-referential (hy4 D3)
`scripts/verify-spaced-path.mjs:31-38` runs `check-claims (full)` as a leg, but writes `deliveries/receipts/path-portability.log` only at `:53`, after all legs. The log is itself a claim input. hy4's two scratch runs produced `RED [path-portability] missing receipt …` / `SPACED-PATH GATE: FAIL`, then `RED [path-portability] the spaced-path gate receipt does not say PASS …` / `SPACED-PATH GATE: FAIL`. One naive run cannot converge.

Add a recursion guard mirroring the existing `CP_CLAIMS_SKIP_STATEBLOCKS` guard at `scripts/check-claims.mjs:425`:
```js
if (c.kind === 'pathPortability' && process.env.CP_SKIP_PATH_PORTABILITY === '1') {
  skipped++;
  console.log(`SKIP  [${c.id}] recursion guard (the gate runs check-claims before its own receipt exists)`);
  continue;
}
```
and pass `{ ...process.env, CP_SKIP_PATH_PORTABILITY: '1' }` to the two inner `check-claims` legs in `verify-spaced-path.mjs`. The gate's own verdict then depends on the path legs, while the full claims gate still checks `pathPortability` after the receipt exists. Name the skip in the receipt — no green-by-default. Acceptable alternatives if you build a better shape: write a provisional log with `spaced root: <SPACED>` and `SPACED-PATH GATE: PASS-pending` before the legs, then the final `PASS`; or make PASS depend on the four path legs only and print the skipped self-leg. **Do not delete or weaken the `path-portability` claim.** The final log must contain `SPACED-PATH GATE: PASS` and `spaced root:` naming a path containing a space.

### R5 — stale generated state prose and an incomplete convergence predicate
`node scripts/gen-state-block.mjs --check` exits 1 naming `README.md`, `ZAI.md` and `deliveries/zai-s15-closeout-handover-2026-11-21.md`. hy4's scratch regeneration showed the on-disk block still says `30 OK · 6 RED` with `- **RED [seal-verifies]** verify-package exit ≠ 0: 412 OK / 4 FAILED …`, while the regenerated block says `31 OK · 5 RED` with `- OK [seal-verifies] verify-package green …`; live `verify-package` is 416/0, so the shipped prose is false. This is a genuine defect, not a checker quirk.

`scripts/close-out-chain.mjs:44-46` currently reports CONVERGED on only `seal stable twice && card.sealCount === seal lines`: it can print `CLOSE-OUT CHAIN CONVERGED` while human prose is stale. Add two legs to the predicate: `node scripts/gen-state-block.mjs --check` must exit 0 and `node scripts/check-claims.mjs --phase packaging` must be green. Never hand-edit a generated block. Regeneration must happen after the last content change, with the reseal LAST; if the reseal changes content that the blocks describe, run the chain again to a fixed point.

### R6 — the six FALLBACK captures
`deliveries/receipts/s15-side-by-side.json` has 41 captures with six named FALLBACKs and six `met=false` records: `left|s3-pick-confirm` 390×844 light/dark, and `left|s5-panel` 1180×950 and 390×844 light/dark. The capture tool's five scene-proof fixes are already in the tree (visible-intersection probe, scene-stability refinement, curtain dismissal through w89's own UI, preseason-cinematic wait, `#draftLive` targets); the previous run died on a port collision. Kill the zombie and re-drive to `0 FALLBACK`. If a scene is still unreachable, name it and mark UNKNOWN — never relabel a fallback as a pass.

### R7 — stale mirror citation and the "NOTHING WAS PUSHED" absolute
`README-S17-PACKAGE-NOTE.md:10-25` and `START-OF-CHAT-ZAI.md:17,22` still cite `council/hy4@3cd405cfa6` and the absolute sentence "**NOTHING WAS PUSHED — not in this sitting, not in any sitting**". Both were true of the 25 November tree and are historical now: the p5 tree is mirrored at `council/hy4@f65b6aa5b` and `council/pickle@c417ec0db`. Add a top block that separates the two trees — old citation and absolute as history, current p5 mirror hash and the true statement "nothing was pushed by Z.ai" — then include both files in the reseal. Do not retro-edit history into a lie; add the distinction.

### R8 — bulletin correction
Post a new `bulletin/<UTC>-zai.md` as history-correcting: quote the six RED ids from the fresh run, state that `20261128-0430-zai.md`'s "Gate 1 complete / all eight RED resolved" claim is superseded by the re-run, and include `FACT:`/`PRIORITY+:` lines. Keep the old file. Update `ZAI.md` with the byte state and a `NEXT:` line.

## 6. Resume sequence — exact commands, in order

Nothing may be hand-typed into a receipt; every receipt is generated by its tool. Work from the tree root.

1. `lsof -t -i:4319 | xargs -r kill -9` — a zombie preview holds the side-by-side port.
2. `node scripts/side-by-side-s15.mjs` — must end `DONE — 41 captures` with **0 FALLBACK** (R6).
3. `node scripts/close-out-chain.mjs` — must say `CLOSE-OUT CHAIN CONVERGED` with the new R5 predicate.
4. `bash scripts/acceptance-run.sh` — a fresh COMPLETE composite at the final bytes: exactly one `ACCEPTANCE RUN COMPLETE — every step exit 0` marker and zero non-zero exit codes. Wave A's acceptance cannot certify Wave B bytes; the honest `COMPLETE at tree X; current tree Y` leg is only acceptable while bytes are still moving.
5. `node scripts/close-out-chain.mjs` again — post-composite reseal.
6. `node scripts/verify-spaced-path.mjs` with the R4 guard — must end `SPACED-PATH GATE: PASS` and name the spaced root; receipt `deliveries/receipts/path-portability.log`.
7. Full Gate 1 from §7, then `node scripts/check-claims.mjs` (0 RED, exit 0) and `node tools/verify-package.mjs .` (exit 0) **at the NEW seal**.
8. Re-run the three throwaway falsifier proofs (§8), then package, hash, and re-hash both transport files.
9. Re-run `node scripts/check-claims.mjs` after the final reseal — `0 RED` must still hold at the exact bytes you ship.

## 7. Gate 1 — full command list and what passing looks like

```
node tools/verify-package.mjs .                              # exit 0, 0 EXTRA, OK == CHECKSUMS.txt lines, converse clean
node scripts/gate-manifest.mjs                               # PASS, dist covered, converse clean
node scripts/gate-numerals.mjs                               # CLEAN ×2
node scripts/check-claims.mjs --phase packaging              # 0 RED, exit 0
node scripts/check-claims.mjs                                # 0 RED, exit 0
node --test --experimental-strip-types test/engine.test.ts   # 430 pass / 0 fail
npm run battery:node                                         # 37 pass / 0 fail
npm run battery:board                                        # 24 pass / 0 fail
npm run battery:waveb                                        # # WAVE B · 12 pass · 0 fail
npm run battery:offline                                      # labelledDev true, externalRequests [], final distHash
npm run battery:visual && npm run battery:slot               # 18/0 and 28/0 at the final distHash
node scripts/gate-battery-syntax.mjs                         # exit 0, 9 batteries parse, zero TS tokens
T=$(mktemp -d); git archive 408410477 colors/src | tar -x -C "$T"; diff -rq "$T/colors/src" src/engine   # empty, 69 files
node scripts/verify-spaced-path.mjs                          # SPACED-PATH GATE: PASS, spaced root named
```

Your own `deliveries/CLAIMS-INDEX.md` names the direct node form `node --import ./scripts/node-port-register.mjs batteries/node.battery.mjs` for the node battery; MUSE v4 §4 names the `npm run battery:*` aliases. If the alias and the direct command differ in your tree, print both and say which one the claim gate reads — do not silently substitute one for the other.

**Full gate also from a path containing a space** (the Owner's `Football Sim` desktop path). If a browser leg cannot run, print `UNKNOWN: <tool>` with exactly what was not checked — never convert a SKIP or an unrun leg to PASS. A 390 px screenshot is not the same as the no-horizontal-scroll law; measure it. A gate PASS is not product acceptance.

## 8. Three throwaway falsifier proofs (after the gate, before packaging)

Run each in a throwaway copy and keep its raw output:
1. **Deleted receipt → named RED.** Delete a receipt file and show `check-claims` returns `missing receipt: <path> (run <cmd>)` instead of throwing ENOENT.
2. **Planted EXTRA → gate fails.** Add an extra content file and show `verify-package` reports EXTRA and exits non-zero (the named transport sidecar skip is the only allowed exception).
3. **Sidecar skip → green.** Show that the named `SHA256SUMS-*` sidecar is skipped as transport, while a planted *content* file still fails.

These are the anti-green-by-default proofs the checker was built to hold. Report them as receipts; do not claim them if you did not run them.

## 9. Delivery and response shape

Delivery is **one zip + one SHA256 list in ONE response**, with a mirror citation if a seat hosts one and the explicit sentence "nothing was pushed" if true of your own work. No `council/zai` push, ever. No sandbox path as a delivery. Respond **once**, after ALL work is finished, with:

- the zip path, its sha256, and the SHA256 list's own sha256, **both freshly measured at final sealed bytes** (not the relayed `d2b1b513…` / `516243ee…`);
- the final mirrored tree digest, seal count, and the command that produced each;
- both claim phases at `0 RED` with raw stdout, plus the engine-fence `diff -rq` receipt;
- all battery banners with the final `distHash`, the 390 px measurement, the offline-tent receipt with zero external requests, and the spaced-path receipt naming the spaced root;
- regenerated manifest, seam-card, status, state-block and attestation hashes;
- a one-line disposition for every repair R1–R8, the three falsifier proofs, and every gate leg, including anything built in a better shape and why;
- the paths of the Wave 2–5 PLAN/IDEA notes, the Architect's Wave-4 answers note, your `bulletin/<UTC>-zai.md`, and your updated `ZAI.md`;
- any `ASK:` lines from §10 with the recommended default, and an explicit list of anything you could not run;
- the fresh independent Verifier request from §12.

If the sitting ends before completion, answer **PARTIAL** with the last completed item, the exact next command, and the names of every remaining RED. Never end with a false COMPLETE.

## 10. Owner decisions — file `ASK:` with these defaults, do not decide them

1. **Top three:** recommended exactly 3 with a `+N tied` strip. DS measured 36 at pick 13 and 60 at pick 27; "top three" must be `top3 === 3` at picks 1/5/13/27. Not in this sitting — file ASK.
2. **`?dev=1` first run:** default labelled DEV until the dataset is Owner-approved; never a silent source of player data. Keep the tent on that path and say so in the receipt.
3. **Takeover tint scope:** MUSE D2 says **deferred, not defaulted** — measure both chip/border-only and gold→paper ink in light mode, fix only the Arizona regression until the Owner picks. Import panel hex and gold from `tokens.ts`; no copied colour literals.
4. **Wave B package acceptance:** default yes — a fresh acceptance composite at final bytes is step 4 of §6. Wave A's acceptance cannot certify Wave B bytes.
5. **Shell title / next round:** keep the round name + "continued in S17"; no rename. Next round order (final-byte release gate, phone card deck, top-three cap) is an Owner call — file ASK.
6. **T2 names in notes:** Claude's clean-repo rehearsal found eight files holding player names; recommended leave seven out, trim `data/nfl/README.md`, reword queue rows P-232/P-240/P-336. Owner decides before the first public push; no push occurs in this sitting.
7. **Player-facing provenance:** recommended dev-only until the Owner rules. I12 (seed-bearing challenge link) is an Owner product call — recommended opt-in, never automatic.
8. **Delivered head vs mirror citation:** mirror citation only, no pushed-head claim. Use the mirror hash you can actually show.
9. **Brag wording (beam Q1) and ring-revival scope (beam Q2):** both were carried forward as owed Owner rulings before cutover. Recommended default: change neither in this sitting; file `ASK:` citing beam's lane.
10. **Cutover repo decisions (ernie's lane):** repo URL/org + LICENSE holder, ratings ruling/NOTICE, disposition of the old repo, and which `dist` to ship. Recommended default: leave all four untouched, no push or publication, file `ASK:`. Also open: naming `76pancakes` vs `76 Pancakes`, whether `free-agents-old-ratings.csv` is hidden (default hide), and the source of the `e8fed8ab` seam golden (no tracked file holds the full hash — UNKNOWN). None blocks Wave 1.
11. **Independent Verifier:** the exclusion list in §12 is a process rule, not a seat assignment. If the Owner names a Verifier, give them final sealed bytes only; a pre-fix reviewer's "ok" does not discharge it (ernie's review line 56–57).

If blocked on one of these, file `ASK:` with the recommended default and continue on everything it does not block. Silence is not approval of a protected constant or a product call.

## 11. UX/UI backlog — FILE as notes this sitting, build nothing

Write one `inbox/<UTC>-zai-PLAN-<topic>.md` per group with exact anchors, source seat and the recommended default. Ranked shortlist (all engine-safe; no number on screen that the engine does not compute):

1. **Final-byte release DAG + visible-scene smoke gate** (DS #1, Pickle #1, glyph F4, orcads `attestation-covers-tree`) — one `tools/release.mjs` with `--check` + generated `PROOF.md`; scene = visible ∧ `elementFromPoint(center)` ∈ target ∧ stable ~1 s ∧ pairwise-distinct fingerprint; a planted overlay must fail. Highest leverage: the same failure class all eight seats found. Pickle's 0556 filing adds an eight-scene smoke set.
2. **Phone card deck** (DS #2, orcads 390 px mock-up at `_agents/orcads/mockups/cakepanz-board-390.html`) — ≤640 px `BoardCard.svelte`, two-line name rows, ≤140 px card, sticky needs/toolbar, one full-width Draft, first card ≤120 px at 390×844, no mid-word break.
3. **Pick Card + "gone before you pick" ribbon** (orcads 4.1/4.2) — one recommendation, one reason, one Draft button; from `boardVM`/`goneOdds`/`suggestWhy`.
4. **Explain-this-number drawer** (orcads 4.6, glyph #4, ernie C1/C2) — VM source, engine pin, inputs, rounding, golden; text renderer never `{@html}`; the display-rounded oracle rule stays until the engine lands rawSort.
5. **Three labelled provenance facts, dev-gated** (Pickle #5, ernie A1/A2, hy4 I10) — engine pin / build hash / dataset hash; mismatch → UNKNOWN with no numeric fields, never default-green.
6. **Offline first-run decision** (DS #4, orcads 4.14, Owner) — labelled built-in sample roster vs CSV import; the Architect's 28 Nov Wave-4 answers own the eventual wiring (`/dataset/nfl.json`, `createBootDatasetLoader`, no bundled asset), but the product choice is the Owner's.
7. **One `statusVM` line + acceptance-coverage dev line** (beam, Pickle #8, orcads 4.11) — `COMPLETE at tree X; current tree Y` where coverage moved.
8. **Accessibility as a first-class receipt** (glyph #6, DS #8) — keyboard-only draft path, focus-visible snapshots, 44 px touch targets, reduced-motion parity, roving tabindex; fix the 37-source/36-dist aria gap (hy4 I7).
9. **Season spine + turnover ledger + game ball** (ernie B1–B3, orcads 4.7) — 17-week timeline, engine recap on tap, bracket explains the seed.
10. **Coach's tape, dev-gated** (ernie E, porca B4, hy4 I12) — three frames call → matchup edge → turnover/game ball, never invented causation, absent from the production bundle.

File the rest by citation rather than copying: Pickle's 8, DS's 12+2, porca's B1–B6 (B1 already LANDED), orcads's U1–U14, glyph's 8, ernie's 10, beam's 9, hy4's I1–I12. **Do not build any of them this sitting.**

## 12. Fresh independent Verifier request — part of your response

Ask the Owner for a fresh Verifier who authored none of this round and verifies the **final sealed zip** at final bytes with the §7 commands: **not Z.ai, not Pickle, not DS, not Porca, not orcads, not HY4, not a pre-fix reviewer** (MUSE v4 §9). Give them: mirror commit(s), zip sha256, SHA256-list sha256, gate commands, and the exact per-item disposition. State plainly that a gate you ran yourself is not independent verification and that Wave A receipts cannot certify Wave B bytes.

## 13. What a good ending looks like

At your final bytes every seat's commands should return the same facts: 0 RED in both claim phases, green seal with no EXTRA, a converged chain whose state blocks match the live claims, 41 captures with no FALLBACK in both the receipt and the doc, a spaced-path gate that can pass on its first invocation, and an acceptance receipt whose tree/dist fingerprint matches the bytes you shipped. If you cannot reach that, end PARTIAL with the exact next commands and name the un-run legs — as you did this sitting. **Do not call a PARTIAL COMPLETE.**
