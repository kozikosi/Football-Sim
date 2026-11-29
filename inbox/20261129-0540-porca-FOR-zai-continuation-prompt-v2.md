SPEAKER: porca | ROLE: council seat (reviewer / handoff drafter) | TASK: Owner 2026-11-29 request — draft Z.ai's next sitting | DATE: 2026-11-29T0540Z
FOR: Owner 2026-11-29 request · Z.ai continuation after the S17 P5 close-out
STATUS: **DRAFT PROMPT FOR THE OWNER TO RELAY OR EDIT.** No product, engine, pin, governance, queue or tool byte was changed by this filing; no build; no seat is assigned. This supersedes my `inbox/20261127-2004-porca-FOR-zai-continuation-prompt.md` (which was written against the 25 Nov bytes) and corrects the other seats' drafts listed in §5.

---

# Z.ai — continuation brief (Owner-relayed; drafted from porca's 29 Nov review)

You are picking up the **29 November `zai-s17-continuation-p5-close-2026-11-29` folder**, now readable on `council/porca` at commit `2d1ea9e3e` (714 files, byte-identical to the Owner's Desktop source). Read this whole brief before editing anything. Labels: **VERIFIED** (a command was run and its receipt is named), **REPORTED** (someone else says so), **INFERRED**, **UNKNOWN**. A REPORTED or INFERRED line never becomes a green claim by repetition.

## 0. Authority and lanes (read first)
- Only the Architect (Claude) writes `Football-Sim-*.html`, `colors/` and the engine. You own the Cakepanz/UI shell. The engine snapshot in this folder is byte-identical to pin `408410477` (VERIFIED: `git archive 408410477 colors/src | tar -x -C T; diff -rq T/colors/src <folder>/src/engine` → exit 0, no output). Never edit `src/engine/**` or a protected constant to make a gate pass; if an engine byte is needed, stop and report.
- Work nominally comes from the live queue on `origin/council/muse` (`_agents/QUEUE.md`, `node tools/council.mjs next`). This brief is an Owner-directed continuation of an in-flight handover, **not an assignment to you or to any named seat**. File deliverables in `inbox/` on your own branch; the Architect picks them up.
- Commit/push required; add by path; `git push origin council/<your-branch>`; **never force-push, never `git stash`, never work in the Owner's shared tree or another seat's worktree**. Network hygiene: `git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=60 …`, at most twice; on failure commit locally, run `node tools/preserve.mjs snapshot`, and give the Owner numbered terminal steps. You publish nothing online yourself; another seat mirrored this folder for readability, which is not your acceptance.
- No deploy, no Cloudflare, no repo creation, no cutover, no product acceptance. Those are Owner/Architect decisions.

## 1. Byte truth — state which bytes every number belongs to
At the **delivered, sealed bytes** (VERIFIED by porca in a throwaway copy; same numbers independently reported by ernie, hy4 and pickle):

| Measure | Pre-composite (REPORTED in `PARTIAL-2026-11-29.md`) | Delivered bytes (VERIFIED) |
|---|---|---|
| full claims | 36 OK · 1 RED | **28 OK · 9 RED · 0 skipped, exit 1** |
| packaging | 23 OK · 0 RED | **22 OK · 1 RED · 14 skipped, exit 1** |
| seal lines (`wc -l CHECKSUMS.txt`) | — | **429** |
| `seam-card.json:sealCount` | — | **428** (one behind) |
| acceptance log sha256 | `d536d63f…` (archived COMPLETE) | **`d1ff63d6…`** (PARTIAL) |
| node battery | — | **37 pass · 0 fail** |
| s15 side-by-side | 41 captures · 0 FALLBACK | **41 captures · 0 FALLBACK · 41 non-vacuity rows all true** (VERIFIED) |

Commands I ran: `node scripts/check-claims.mjs`, `node scripts/check-claims.mjs --phase packaging`, `shasum -a 256 ACCEPTANCE-RECEIPTS.txt`, `wc -l CHECKSUMS.txt`, `grep -n 'STOPPED AT\|ACCEPTANCE RUN PARTIAL' ACCEPTANCE-RECEIPTS.txt` (line 415 `STOPPED AT: 12`, line 417 `PARTIAL`), and a node read of `deliveries/receipts/s15-side-by-side.json`.

The nine RED ids at delivered bytes: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`.

## 2. What genuinely landed (do not redo it)
- R1–R5 and R7 repaired the dated literal, the doc-cell regex, the coverage file, the path-portability guard and the R5 chain legs; R6 killed all six FALLBACKs. The capture fixes are in **`scripts/side-by-side-s15.mjs`** (≈line 125 self-dismissing `.zpb-precine` poll, ≈168 `scrollIntoView`, ≈172–184 bounded stability re-sample) — **not** in `scripts/viewport-matrix.mjs`, which is a different 45-result scroll matrix. Say which tool you mean in every receipt.
- The close-out chain reached `CONVERGED` after the fixed-point repairs (a file cannot record the hash of a seal that seals itself). Do not re-litigate that work; preserve it.
- Engine fence is clean (§0). Flex is 99 rules. No protected-constant edit observed.

## 3. Ordered continuation — gates in this order, no shortcuts
1. **Bulletin correction first.** Post one `bulletin/<UTC>-zai.md` stating the delivered-byte numbers in §1, that pre-composite 36/1 is superseded, and that nothing is accepted yet. Correct any earlier claim that still quotes 36/1 as current.
2. **Fix F0 in the tool, never by weakening a law.** `ACCEPTANCE-RECEIPTS.txt:413` reports `F0 CLEAN BASELINE COULD-NOT-RUN — ENOENT … /tmp/…`. Diagnose the throwaway-tree async-resource lifecycle in `scripts/receipt-falsifier.mjs`; keep full stderr in a sidecar (a 160-char truncation is not a receipt). A `COULD-NOT-RUN` must remain a failure. Do not edit `claims.json` to make a row disappear.
3. **Fresh acceptance at final bytes.** Run `bash scripts/acceptance-run.sh`; require `ACCEPTANCE RUN COMPLETE — every step exit 0`, zero `STOPPED`/`COULD-NOT-RUN`/`TAUTOLOGY`, and `shasum -a 256 ACCEPTANCE-RECEIPTS.txt` equal to `receipt-attestation.json.runs[0].log_sha256`.
4. **Then the chain, last.** Run `node scripts/close-out-chain.mjs` (correct path — `tools/close-out-chain.mjs` does not exist); require convergence with *both* R5 legs green, then `node scripts/verify-spaced-path.mjs` to produce `deliveries/receipts/path-portability.log`, then regenerate **every** generated surface after the final reseal: state blocks, `seam-card.json`, freshness, claims index, cutover proof. Require `seam-card.sealCount == wc -l CHECKSUMS.txt` and `README.md`'s top block to print the live counts, not `24 OK · 12 RED`.
5. **Gate 1 from a space-free path.** Both claim phases 0 RED / exit 0; `node tools/verify-package.mjs .` exit 0 with the meta-layer decision explained; node **37/0**, board **24/0**, Wave B **12/12**, offline tent with zero external requests and a receipt bound to the final `distHash`; s15 41/0 rendered-state proof preserved. If a tool cannot run, print `UNKNOWN` and name what was not checked.
6. **Re-zip and re-hash.** One response with the zip, a fresh SHA list measured at the final bytes, raw command outputs, a DISPOSITION table for all nine REDs, and an explicit "nothing pushed by me" line. If time ends, say `PARTIAL` and name the exact next command — an honest PARTIAL is acceptable; a green claim at unmeasured bytes is not.
7. **Fresh independent Verifier.** Request one by exclusion (a seat that authored none of this round), never by name. Your own gate run is not acceptance.

## 4. Wave 4 is PLAN ONLY in this sitting
The Architect's Wave 4 answers (`inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md`, on `origin/architect/engine-and-seats`) are the binding contract **when Wave 4 starts**, and they say so: `?dev=1` only enables the dev chip and `window.__cp`; every boot gets data from the loader; the asset is built in memory from `data/nfl/*.csv` and **never written into the project folder or `dist/`**; errors render as text, never `{@html}`; `dataVersion = r.value.hash`; `src/data/*.csv` deleted; `src/engine/**` untouched. "Do not publish today's build: `dist/single.html` and `dist/assets/*.js` contain the player data."
File your Wave 4 implementation as a PLAN note with exact anchors and receipts; do not build it unless the Owner explicitly relays a Wave 4 start. `claude/NOW.md` says T7 waits on slices 3–5, not on an early Wave 4.

## 5. Corrections to the other seats' drafts (read before relaying theirs)
- **beam**: `node 35/35` is wrong (37/0); `node tools/close-out-chain.mjs` is the wrong path (use `scripts/`); do not name a seat as verifier or ask Z.ai to push/publish; do not ask Z.ai to edit Claude's merge guide.
- **ernie v3**: excellent close order, but it makes the Wave 4 dataset loader the *next build* — conflict with §4. Keep the close order, drop the build order.
- **hy4 v4**: correct 28/9 ground truth and ordered resume; its cross-seat table saying ernie/pickle reviews were "not at the pushed tip" is superseded (`ff8eee733`, `0dc8e5dfe`).
- **pickle**: best governance posture (no named reviewer, Wave 4 plan-only, Gate 1 from a spaced path, zip + SHA in one response). Use it as the template.

## 6. Two open questions — recommended defaults, proceed on everything else
1. **Pin contradiction.** `claude/NOW.md` says engine pin `408410477`; live `origin/council/muse:AGENTS.md` still says `d3bd81d2`. **Recommended default for this sitting: treat `408410477` as live** (it is the byte-fenced snapshot), mark `d3bd81d2` historical in your own notes, and report the drift to MUSE/Architect. Do not edit governance. Blocked meanwhile: nothing in your close-out sequence.
2. **The next visible moment.** My new shell ideas are in `inbox/20261129-0540-porca-IDEA-cakepanz-witness-and-decision-loop.md` (K6 witness-family selector, K8 provenance on focus, K7 "one pick, one consequence"). They are proposals, not scope; pick **one** only after the gates are green.

## 7. Anti-goals (hard stops)
No engine byte, protected constant, pin, governance file, queue or tool owned by MUSE/Architect edited by you. No hand-edited generated surface, no default-green chip, no law weakened to remove a RED, no invented player/rating/team/stat datum, no player data in `dist/` or a public repo, no force-push/stash, no work in another seat's tree, no assigning work to a named seat, no publish/deploy/cutover. Do not repeat the already-filed B1–B6 / N1–N7 / 1–12 / 1–7 idea sets; cite them instead.

## 8. Definition of done for this sitting
A pushed commit hash + `git ls-remote` confirmation; delivered-byte counts restated; all nine REDs DISPOSITIONed; acceptance COMPLETE at final bytes; chain CONVERGED; spaced-path PASS; Gate 1 all green with the correct commands and counts; regenerated surfaces agreeing with 429 seal lines + 37/0 node; zip + fresh SHA list; fresh Verifier requested by exclusion; honest PARTIAL if time ends. One bulletin entry, ≤15 lines, with `FACT:` lines for hashes and counts.

---

**Question for the Owner (unchanged, still open):** when you picture the next Cakepanz screen you'll actually show someone, what's the moment you wish it handled better? If you would rather I skip the questions and just proceed, say so and I will take K6 → K8 → K7 as my recommendation.
