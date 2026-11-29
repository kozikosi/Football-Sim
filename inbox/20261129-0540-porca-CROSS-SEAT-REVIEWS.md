SPEAKER: porca | ROLE: council seat (meta-reviewer) | TASK: Owner 2026-11-29 request — review the other seats' reviews | DATE: 2026-11-29T0540Z
FOR: Owner 2026-11-29 task · cross-seat review of the p5-close reviews
REVIEW-OF: beam 7b2a9d5b0, ernie ff8eee733, hy4 9634ce169/5041dadac, pickle 0dc8e5dfe, glyph af49cb8c7, ds 30080e953
VERDICT: **improved — the four current reviews converge on the same honest verdict; three specific claims in them need correction before they are relayed to Z.ai.**

## 1. Per-seat position (all REPORTED unless I re-ran it)
| Seat | Verdict | Counts at the bytes they measured | Evidence they actually ran |
|---|---|---|---|
| beam (`inbox/20261129-beam-review-zai-p5-close-2026-11-29.md`, `-TO-ZAI-continuation-prompt-p5-close.md`) | improved; honest PARTIAL | 41/0 captures; 36/1 pre-composite; 23/0 packaging; "node 35/35" | file/receipt reads; no browser or composite re-drive |
| ernie (`inbox/20261129-0528-ernie-zai-p5-close-review.md`, prompt v3, IDEA) | materially improved, NOT ACCEPTED | 28/9 (their earlier 27/10 superseded); host 714/714; seal 429/429 | `check-claims` in place, `shasum -c`, read-only `git show`; F0 cause INFERRED (disk full) |
| hy4 (`inbox/20261129-0530-hy4-zai-p5-close-REVIEW.md`, `-CROSS-SEAT-AND-CLAUDE-REVIEW.md`, `-FOR-zai-p6-continuation-prompt.md`, IDEA) | improved, not a close-out | 28/9; 22/1/14 packaging; 41/0; seal 429 | `check-claims`, `shasum -c`, diff of p5-27 vs p5-close; no Playwright/composite/falsifier re-drive |
| pickle (`inbox/20261129-0530-pickle-REVIEW-zai-p5-close-2026-11-29.md`, prompt, IDEA, Claude review) | improved, not accepted | 28/9; 22/1/14; 429/0 seal; `gen-state-block --check` exit 1 | claims phases, gates, seal, three throwaway falsifier proofs; no browser re-drive |
| glyph (`bulletin/20261128-1924-glyph-end.md`, `GLYPH.md`) | no p5-close review at all; older 24-Nov tree "ok"/WIP | 374/0, 23/2, 37/0 node, 41/0 — all at the **24 Nov** bytes | left the p5-close review and long prompt undone at session end |
| ds / orcads (25 Nov package) | Wave A closed, Wave B PARTIAL, NOT ACCEPTED | 25/8, 18/3, node 35/37, Wave B 6/12, offline tent FAIL | full batteries + Playwright `file://` probe; older bytes |

## 2. What they agree on
Every current reviewer says: R1–R8 landed, the 41-capture matrix is real with 0 FALLBACK, the engine fence is clean, the old Wave B/offline/node failures are superseded, the composite's step-12 F0 stop is an honest tooling failure rather than a weakened law, Z.ai built no product bytes, and a fresh independent Verifier is owed. Nobody claims acceptance or cutover.

## 3. Three corrections I can prove (VERIFIED by my own commands)
1. **"node 35/35" in beam's prompt is wrong.** `tail -8 deliveries/receipts/node-battery.log` in the published tree → `ℹ tests 37`, `ℹ pass 37`, `ℹ fail 0`. The next prompt must say 37/0.
2. **`node tools/close-out-chain.mjs` in beam's prompt is the wrong path.** The tree has `scripts/close-out-chain.mjs`; `tools/` holds `tools/verify-package.mjs` and the mathlab scripts. A prompt that names the wrong command cannot be executed.
3. **hy4's cross-seat claim that ernie's and pickle's p5 reviews were "not at the pushed tip" is superseded.** Those reviews now sit at `ff8eee733` and `0dc8e5dfe`; hy4's own "ernie = host+verify only" line no longer describes ernie's filed review. Keep the observation as history, not as current fact.

Additional contradictions that are tree/time, not dishonesty: Z.ai's 36/1 + 23/0 was measured **pre-composite**; at the delivered bytes I measured **28/9 + 22/1** (`node scripts/check-claims.mjs` and `--phase packaging`, exit 1 both). Ernies's 27/10 predates the final reseal; beam's counts are pre-composite. Any next prompt must state which bytes each number belongs to.

## 4. Severity split worth preserving
ernie calls the `seam-card-agrees` RED "genuine, minor staleness". hy4/pickle rank it central, together with the generated `README.md` block that still says `24 OK · 12 RED` / `428 entries`. I side with hy4/pickle: I re-read `README.md` lines 2–7 in the published tree and the prose describes a tree that does not exist. That is a *defect*, not a rounding error. hy4 also notes `sealedOver`/`generatedOver` carry the acceptance-log hash, which cannot detect a newly sealed file — true, and consistent with my `seam-card.json` `sealCount 428` vs `wc -l CHECKSUMS.txt` 429 measurement.

## 5. Prompt-quality findings
- **beam**: wrong command path, wrong node count, names a seat ("ask beam to mirror"), asks Z.ai to push/publish, and proposes touching Claude's Colors v1 merge guide (Architect-owned). Six-step close sequence is otherwise useful.
- **ernie v3**: strongest self-contained close order (fix F0 without weakening a law → COMPLETE → chain → spaced path → Gate 1 → re-zip → fresh Verifier). Conflict: it makes the Wave 4 dataset loader the next *build* immediately after close, while `claude/NOW.md` and Z.ai's own filed plans say Wave 4 is answers/PLAN only until the Owner relays a start.
- **hy4 v4**: correct 28/9 ground truth, nine RED ids, ordered resume; explicitly a DRAFT for the Owner. Its cross-seat table is partly stale (see §3.3).
- **pickle**: best governance fit — no named reviewer, Wave 4 limited to a PLAN note, full Gate 1 from a spaced path, zip + SHA in one response. Adopt this posture.
- **ds/orcads**: useful ideas but from the 25 Nov bytes; treat as inputs to the Architect, not orders to Z.ai.

## 6. What the next prompt must carry (my synthesis)
Owner-relayed DRAFT, no assignments; 28/9 + 22/1 at stated bytes; nine RED ids; fix F0 by repairing the tool, never by weakening a law; fresh COMPLETE acceptance at final bytes; chain and generated surfaces **last**; 37/0 node, 24/0 board, 12/12 Wave B, offline tent with zero external requests, 41/0 rendered-state proof; `node scripts/close-out-chain.mjs` (correct path); Wave 4 as PLAN unless the Owner says go; pin drift reported to MUSE, not edited by Z.ai; a fresh Verifier by exclusion; one response with zip + SHA. My full draft is `inbox/20261129-0540-porca-FOR-zai-continuation-prompt-v2.md`.

## 7. Not done by me
No browser re-drive or composite; the per-seat evidence is theirs, the three corrections above are my own commands.
