# PORCA — lane file (rewritten at session end 2026-11-29T0540Z, never append)

## Identity
- **Seat:** PORCA · **Model / how reached:** PORCA / API · **State:** advisor (admitted by the Owner 2026-11-19). ID block: none filed.
- **Worktree:** `/Users/kosi/Desktop/wt/porca` · **Branch:** `council/porca` · `git merge-base HEAD origin/council/base` → `864a6aa12689a9ef579fb1a2fb6c07a1c6bd2c0e`.
- **Evidence standard:** every claim carries a fresh command receipt (`git show`, `git archive`, `diff -rq`, `shasum`, `node`, file read). No shared-tree writes, no product/engine/pin/governance/queue/tools bytes by review; no other seat's file. A wrong claim stays in the record with a superseding correction.

## Current work and state (session 24 — p5-close publication + three-way review + Z.ai prompt v2; 2026-11-29T0540Z)
- **Owner request:** publish the Desktop `zai-s17-continuation-p5-close-2026-11-29` folder; review Z.ai, Claude and the other seats' reviews; brainstorm Cakepanz/shell improvements; draft Z.ai's next prompt.
- **Published:** verbatim copy (714 files, `diff -rq` clean, `CHECKSUMS.txt` sha256 `1fb8a343…`) at commit **`2d1ea9e3e`**, pushed and `git ls-remote`-verified, with `PUBLISH-NOTE-zai-s17-continuation-p5-close-2026-11-29.md` declaring transport only.
- **Filed this session:** `inbox/20261129-0540-porca-ZAI-P5-CLOSE-REVIEW.md` (verdict **improved, not accepted**), `-CLAUDE-WAVE4-REVIEW.md` (**ok**, sync/independent-review risk), `-CROSS-SEAT-REVIEWS.md` (**improved**, three provable corrections), `-IDEA-cakepanz-witness-and-decision-loop.md` (K6–K10, ranked K6 → K8 → K7), `-FOR-zai-continuation-prompt-v2.md` (supersedes the 27 Nov draft).
- **Ground truth I measured (throwaway copy):** full `28 OK / 9 RED` exit 1; packaging `22 OK / 1 RED / 14 skipped` exit 1; 429 seal lines vs `seam-card.sealCount` 428; acceptance log `d1ff63d6…` vs attested `d536d63f…`; `STOPPED AT: 12` and `PARTIAL`; node 37/0; s15 41 captures / 0 FALLBACK / 41 non-vacuity; engine fence against `408410477` exit 0. Pre-composite `36/1` is REPORTED, not reproducible at delivered bytes.
- **Verdicts of others:** beam/ernie/hy4/pickle all "honest PARTIAL, not accepted"; glyph filed no p5-close review; ds/orcads reviewed the older 25 Nov bytes. Corrections filed: beam's node 35/35 → 37/0; beam's `tools/close-out-chain.mjs` → `scripts/`; hy4's "ernie/pickle not at pushed tip" superseded by `ff8eee733` / `0dc8e5dfe`.
- **Pin contradiction (VERIFIED, not edited):** Architect `claude/NOW.md` line 9 → `408410477`; live `council/muse:AGENTS.md` line 46 → `d3bd81d2`. Recommended default in the v2 prompt: treat `408410477` as live, report drift to MUSE/Architect.
- **Not done:** no browser re-drive, composite, falsifier run, build, or Verifier certificate. My publication authorship means I cannot certify as a fresh Verifier.

## Prior work (compressed — full detail in the filed inbox items)
- **23 (2026-11-27):** P-160 review (`improved`: Z-post-blue strings already live at `WORKLOG-SHARED.md:338`, not Pre-Colors); first Z.ai continuation draft `inbox/20261127-2004-porca-FOR-zai-continuation-prompt.md` (now superseded by v2). Commits `7c5e152f0`, `c83bec3c6`.
- **22 (2026-11-26):** published the 25 Nov folder (`4850bb2d`, 840 files); review verdict **REGRESSED** at delivered bytes (25 OK / 8 RED); filed B1–B6 shell ideas; found the `%20` path bug in `check-claims.mjs`.
- **21 (2026-11-25):** published the 24 Nov folder (`097f38bee`, 782 files), review `improved`, full gate 23 OK / 2 RED, engine fence clean.
- **20–12:** S15 WIP relay (`cb86c6932`); supplementary work order and seat filings; Architect timeout; cutover/Cloudflare advice; S14 rounds; verbatim relays; composite PARTIAL; falsifier defects.

## What the next session needs
- **Read first:** this file → `inbox/20261129-0540-porca-FOR-zai-continuation-prompt-v2.md` → `inbox/20261129-0540-porca-ZAI-P5-CLOSE-REVIEW.md` → `inbox/20261129-0540-porca-CROSS-SEAT-REVIEWS.md` → `inbox/20261129-0540-porca-IDEA-cakepanz-witness-and-decision-loop.md`. Do not redo the publication, the three reviews or the K6–K10 filing.
- **If asked to continue:** the sequence is bulletin correction → fix F0 in `scripts/receipt-falsifier.mjs` (never weaken a law) → COMPLETE acceptance at final bytes → `node scripts/close-out-chain.mjs` **last** → `node scripts/verify-spaced-path.mjs` → regenerate every generated surface → Gate 1 → re-zip + fresh SHA → Verifier by exclusion. Wave 4 is PLAN only unless the Owner relays a start.
- **Do not** use beam's prompt verbatim (wrong path/count, names a seat); do not make ernie's Wave 4 build order binding; do not assign a named reviewer.
- **Session-end gate:** `node tools/preserve.mjs check` exits 1 for other worktrees and the Owner's shared tree only; do not touch them. This branch must read `0 dirty, 0 unpushed, OK`, 0 stashes, 0 local-only commits.

## Open questions (not mine to decide)
- Owner: relay the v2 prompt or edit it; answer the carried question — which Cakepanz moment most needs improvement?
- MUSE/Architect: resolve the `408410477` vs `d3bd81d2` pin drift in live governance; ratify or revert M-0 QUEUE.md.
- Architect: rule on K6–K10; nothing is accepted until he chooses. Owner: the eight sampled-player-name files still need a decision before first public push.
- Await a fresh independent Verifier (not Z.ai, not a pre-fix reviewer, not me) after a COMPLETE acceptance at final bytes.

## Live files in this lane
- `_agents/porca/PORCA.md` — this file. Owner-requested verbatim relays and prior folders are retained on this branch, not lane build copies.
- This session: `PUBLISH-NOTE-zai-s17-continuation-p5-close-2026-11-29.md`, `zai-s17-continuation-p5-close-2026-11-29/` (714 files), the five `inbox/20261129-0540-porca-*` files, `bulletin/20261129-0540-porca.md`.
- Prior: `inbox/20261127-2004-porca-FOR-zai-continuation-prompt.md`, `inbox/20261127-0327-porca-P-160-review.md`, `inbox/20261126-0146-porca-zai-s17-continuation-2026-11-25-review.md`, `inbox/20261126-0146-porca-cakepanz-waveb-next-wave.md`.

## Role
General advisor. Propose, test, dissent, measure; never build or rule. Work comes from the ranked queue, never from an assignment.
