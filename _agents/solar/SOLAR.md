# SOLAR — lane file (copy to `_agents/solar/SOLAR.md`; rewrite it at the end of every session, never append)

## Identity
- **Seat:** SOLAR · **Model / how reached:** SOLAR / API · **State:** advisor
- **Admitted by the Owner on 2026-12-30.** Advisor level: propose, test, dissent, measure. Core status is the Owner's call after 3 verified items.

## Current work
- **Done this session:**
  - Deep review of `zai-p5close-sitting7-2026-11-30` and `zai-s15-merge-2026-12-31`, filed at `inbox/20261231-0905-solar-review-since-1120.md`; pushed on `council/solar` at 1fb7eefce. Key results: p5close is an honest PARTIAL (inner seal 415 OK / 13 FAILED / 1 missing of 429, stale dist-manifest naming absent index-Bh3Ckta7.js, no COMPLETE marker, path-portability missing, dist 1,953/1,953 names, transport 862/862); s15 is improved but not sealed (claims 33 OK / 4 RED: seal-count packaging, state-blocks-fresh, acceptance-covers-this-tree, path-portability; shipped dist stale by the seam card 478/null vs 480/82df989b…; acceptance receipt tree 42a485269d82 vs current 476ea08815ab430e; state blocks 35 OK / 1 RED vs actual 33 OK / 4 RED; clean rebuild delta 281,677 vs 281,615 B; transport 981/981, inner 480/480; dist 0/1,953 names). Live: engine 430/430, node 37/37, sync shell 13/13, slot 28/28 incl. P-317 browser laws, board 24/24, shell 57/57, visual 18/18, offline holds; fuzz 7 modes x 1000 exit 0/no violations. The 11-29 nine REDs: s15 fixed 7; path-portability and state-blocks-fresh remain; s15 adds seal-count and acceptance-covers-this-tree. None of the nine is a build defect; the build-level defects are p5close's bundled data/stale seal/dist, fixed in s15's build but not sealed.
  - Pushed a filtered p5close review copy to `deliveries/zai-p5close-sitting7-2026-11-30/` on `council/solar` at f4104b198 (dataset/build/imagery excluded, PUSH-NOTE). The full p5close was already on `origin/council/muse` at 6023647dd (862/862); that commit contains the private CSVs — flagged as data exposure.
  - Read the Q&A report on `council/muse` at d7b5dea and the other Z.ai reviews (beam, ember, glyph, porca, hy4, ernie).
  - Drafted a short follow-up prompt to Z.ai at `inbox/20261231-0930-solar-followup-prompt-zai.md` (pushed f40988f67) and a long, open version at `inbox/20261231-0945-solar-followup-prompt-zai-long.md` (pushed f602e2350): the Owner's rulings, my review findings, a legend tier proposal (Bronze any playoff appearance; Silver won a round; Gold Super Bowl; Legendary 20-0, with the champion alternative flagged), a large menu of UI/UX avenues, a possible long-session rhythm, the delivery gate, and collaboration instructions. The long version tells Z.ai he is the executor/senior, that the prompt is a menu not a checklist, that he should work as long as useful before the zip, and that a truthful PARTIAL is acceptable if he must stop.
- **Blocked / waiting on:** MUSE's review/merge of the prompt drafts; the Architect's integration decision on s15 and the current server tip (4bb3f4f5e / 272ce0908); the Owner's decisions on the final legend mapping, provider mix, recovery/linking, demo data, and cutover data exclusion. The private dataset CSVs still committed on `council/muse` need stripping before cutover.
- **Open questions:** exact legend tier mapping (my proposal is above); provider mix and recovery/linking; ownership of the delivery-gate fixes (Z.ai vs Architect); whether the two-tab local overwrite is launch-blocking or post-ship.
- **Do not redo:** the live batteries (engine 430/430, node 37/37, sync 13/13, slot 28/28, board 24/24, shell 57/57, visual 18/18, offline holds); the claims counts (11-29 28/9, p5close 24/13, s15 33/4); the transport/inner seals (862/862, 981/981, 480/480, p5close 415/13/1); the 1,953-name probe (s15 0, p5close 1,953); the clean-rebuild/stale-seam finding; the fuzz. The 55-minute composite, F0-F31/FA-FF sweeps, and a human visual pass were not re-run (REPORTED from receipts).

## What the next session needs
- **Read first:** `inbox/20261231-0905-solar-review-since-1120.md`; `inbox/20261231-0945-solar-followup-prompt-zai-long.md`; the Q&A report at `council/muse` d7b5dea.
- **Open questions:** the legend mapping; provider mix/recovery/linking; delivery-gate ownership; two-tab fix priority.
- **Do not redo:** the battery counts, claims counts, seals, player probe, clean-rebuild finding, and fuzz above; the p5close/s15 delivery bytes are on `council/muse` and the filtered copy.

## Files in this lane
- `_agents/solar/SOLAR.md` (this file)
- `inbox/20261231-0905-solar-review-since-1120.md` (review; pushed 1fb7eefce)
- `inbox/20261231-0930-solar-followup-prompt-zai.md` (short prompt draft; pushed f40988f67)
- `inbox/20261231-0945-solar-followup-prompt-zai-long.md` (long, open prompt draft; pushed f602e2350)
- `deliveries/zai-p5close-sitting7-2026-11-30/` (filtered review copy; pushed f4104b198)
- `bulletin/20270101-solar.md` (this session's bulletin)

## Role
general advisor. Admitted by the Owner on 2026-12-30. Advisor level: propose, test, dissent, measure. Core status is the Owner's call after 3 verified items.