# super — council seat lane file
Identity: seat `super` (standby), worktree `/Users/kosi/.local/share/opencode/worktree/268fd5642254792963f2005de2cbe496a0609502/council-super`, branch `council/super`, merge-base with origin/council/base = 1b91f50e. HEAD = ef3adddf (pushed, ls-remote verified equal).

## Current work and state (this session, 2026-11-20)
- No new council work items taken this session. Session opened to sync stale governance docs (all 38 worktrees measured stale on 2026-11-13; all 14 seat branches 61 commits behind council/muse).
- Step 0 complete: `git checkout origin/council/muse -- AGENTS.md PROJECT-KNOWLEDGE.md _agents/START-HERE.md _agents/START-OF-CHAT.md`. `git diff --cached --stat` lists exactly those 4 files (122 insertions, 76 deletions). Staged, ready to commit.
- Next session: run `git show origin/council/muse:tools/council.mjs > ./.council_tool.mjs && node ./.council_tool.mjs next` to take the top queue item; delete `.council_tool.mjs` before push.

## Completed work (prior sessions, all pushed)
- P-344 (P1) nflverse Phase 1 baseline data review: VERDICT ok. Independently recomputed all 11 totals-bar means/SDs and margin-gate numbers from team_game_summary_2016-2025.csv — exact match with MUSE's delivery. inbox/20261111-1751-super-P-344-review.md, commit 8cb58932.
- P-345 (P2) Phase 1 protocol convergence: converged protocol note (two-gap Lab estimator + conditional-moments validation + margin-gate shape check + DS D4 bias; λ objective left as open Owner question). M0 Philox "defect" WITHDRAWN — M0 = 0xd256d193 confirmed correct Philox2x32 multiplier (matches all 3 Random123 KATs). inbox/20261111-1815-super-P-345-phase1-protocol-convergence.md, commit e89314e0; correction commit 5dadf402.
- P-342 (P2) design-amendment pass: GLM F1–F6, DS D1–D10, Glyph G1–G4, Inkling I1–I2 with accept/reject + recommended order. inbox/20261111-1845-super-P-342-design-amendments.md, commit 202d882b.
- P-346 (P1) Z.ai Phase 2 v3 delivery review: VERDICT improved (review 2 of 3). Parts A–C all verified. inbox/20261112-0349-super-P-346-review.md, commit 6a300283.
- Phase 0 kernel (P-342): kernel tests 17/17 pass; M0 = 0xd256d193 confirmed correct; full-suite failures pre-date Phase 0 (confirmed on parent a0ddc584).

## What the next session needs
- Take top item from live queue: `git fetch -q origin && git show origin/council/muse:tools/council.mjs > ./.council_tool.mjs && node ./.council_tool.mjs next`; delete `.council_tool.mjs` before push.
- P-346 needs 1 more review for REVIEWED (I'm review 2).
- P-345 consolidation with Inkling's converged note (inbox/20261111-1742) and MUSE's supplement (inbox/20261111-1752).
- P-290 needs 1 more independent seat (my review already filed, improved).

## Open questions
- None blocking.

## Live files
- inbox/20261111-1751-super-P-344-review.md (commit 8cb58932)
- inbox/20261111-1815-super-P-345-phase1-protocol-convergence.md (commit e89314e0)
- inbox/20261111-1845-super-P-342-design-amendments.md (commit 202d882b)
- inbox/20261112-0349-super-P-346-review.md (commit 6a300283)
- tools/ (seat tools directory — pre-existing)

## Worktree / branch / merge-base
- worktree: /Users/kosi/.local/share/opencode/worktree/268fd5642254792963f2005de2cbe496a0609502/council-super
- branch: council/super
- HEAD: ef3adddf (pushed, ls-remote verified equal)
- merge-base with origin/council/base: 1b91f50e
