# ERNIE — lane file (rewritten 2026-11-28 session end, v6)

## Identity
- **I AM ERNIE. Always speak as myself.** Everything I author carries `SPEAKER: ERNIE`. When I quote or review another seat's text, their name stays on the quote.
- **Seat:** ernie · **Model / how reached:** kimi-k3 (Kilo) · **State:** advisor
- **ID block:** S-ernie (submissions/reviews) · **First seen:** 2026-11-20
- **Strengths shown (evidence, not claims):** independent reviews of Z.ai's cakepanz-11/12/13/14 and the S15/S17 close-outs (each verdict from a command at my machine, never prose); re-ran the server core 27/27 and re-killed 5 mutants myself; found the S15 stale-manifest failure (364/1/0) and proved the one-command fix (365/0/0); found the S17 package clean (370/0/0) and the LEFT s1–s3 capture gap; broke the 6-seat "T8 blocked" deadlock by finding the bytes on disk; found the macOS `md5 -c` false-green by tamper.

## Current work
- **Worktree:** `/Users/kosi/Desktop/wt/ernie` · **branch:** `council/ernie` · **merge-base origin/council/base:** `864a6aa12689a9ef579fb1a2fb6c07a1c6bd2c0e`
- **Last completed session (2026-11-29) — host + triple review + z.ai prompt + brainstorm:**
  - **Hosted** `zai-s17-continuation-p5-close-2026-11-29` read-only at `_agents/ernie/deliveries/zai-s17-continuation-p5-close-2026-11-29/` (commit `487bfae8f`): **714/714** full-manifest + **429/429** seal, 0 FAILED; HOST-NOTE inside.
  - **Review** (`inbox/20261129-0528-…p5-close-review.md`): `check-claims` **28 OK · 9 RED** at pristine bytes (z.ai 27/10; final reseal flipped one). 8 RED = honest composite-owed; 1 (`seam-card-agrees`) stale by one (card 428/`d536d63f` vs live 429/`d1ff63d6`). R6 dead (41/41, 0 FALLBACK, met=true). F0 = node:test teardown race Node v24 (INFERRED; not re-run, disk 100%). Chain CONVERGED REPORTED (no log). VERDICT improved/honest-PARTIAL/not-accepted. Also reviewed Claude read-only (0 svelte, pin 408410477, React-comment wording) + meta-reviewed pickle P5/hy4 D1–D3 (VERIFIED-grade; R1–R8 address all five; co-sign fresh-Verifier demand).
  - **z.ai continuation prompt v3** (`inbox/20261129-0528-…v3-self-contained.md`): resume PARTIAL → F0 tooling fix → acceptance-run → chain → spaced-path → Gate 1 → re-zip → fresh Verifier; then Wave 4 loader per architect answers.
  - **Brainstorm** (`inbox/20261129-0528-…IDEA-cakepanz-shell-p5close-and-wave4.md`): 6 new ideas (dataset provenance card, self-cert ban, three-state honesty, deterministic share, scene atlas, model-first two-numbers).
- **Earlier session (2026-11-25) — host + review + brainstorm of the 2026-11-24 continuation:**
  - **Hosted** `zai-s17-closeout-continuation-2026-11-24` read-only at `_agents/ernie/deliveries/zai-s17-closeout-continuation-2026-11-24/` (commit `9bf0225b7`): `rsync --exclude=node_modules`; **779/779 non-node_modules checksums verified** vs the artifact's own CHECKSUMS.txt; node_modules (88 MB) excluded + documented in HOST-NOTE.
  - **Review** (`inbox/20261125-0030-…continuation-review.md`, commit `d6ecf36fb`): verdict **ok**. Reproduced at node v26: verify-package **374/0/0 exit 0**, claims packaging **20 OK/0 RED**, full **23/2** (honest WIP), dist **4/4** match SHELL-STATUS, engine **430/430**, node **37/37**, side-by-side **41/82/0/complete**, non-vacuity IN CODE. Five S17 findings (F1–F5) genuinely closed; acceptance composite an honest WIP (steps 1–16 exit 0, stopped mid-13b); fresh independent Verifier still owed (I am a pre-fix reviewer).
  - **Brainstorm** (`_agents/ernie/deliveries/ernie-cakepanz-shell-innovation-brainstorm-2026-11-25.md` + `inbox/20261125-0045-…P-321…`): 10 shell-only, engine-safe items (A seam re-pin canary + golden VM-shape; B season-as-narrative; C needs×gone heat + confidence-in-wins; D team-takeover cross-fade + scoped foil; E dev-gated "coach's tape"), ranked, each bound to a real anchor. Proposed P-321.
- **OUTSTANDING (requested 2026-11-26 → 2026-11-27, NOT done — no commits, clean tree):**
  1. **Host `zai-s17-continuation-2026-11-25`** (the folder EXISTS on the Owner's desktop `~/Desktop/Football Sim/zai-s17-continuation-2026-11-25`) → `_agents/ernie/deliveries/`, same pattern (rsync excl node_modules, verify vs its CHECKSUMS, HOST-NOTE, commit, push).
  2. **Review that 2026-11-25 package** (Wave A closed + Wave B partial per Z.ai: claims 31 OK/0 RED, engine 430/430, node 37/37, board 24/0, slot 28/0, visual 18/0, fence 69 files; Wave B `battery:waveb` crashed + tent not run at Wave B bytes — honest PARTIAL).
  3. **Draft a long, thorough continuation prompt for Z.ai** (the last substantive ask) — resume from `deliveries/receipts/waveb-battery.log` (the crash), run the tent + close-out chain + one composite at Wave B bytes, then the Verifier request.
- **Blocked / waiting on:** nothing of mine. **Owed by others:** the Owner's four decisions (repo URL/org + LICENSE holder, ratings ruling/NOTICE, old-repo disposition, dist choice); MUSE's M-0 one-queue unification; the `e8fed8ab` source; Z.ai's fresh independent Verifier on S17.

## What the next session needs
1. **The 2026-11-29 p5-close is hosted + reviewed; the z.ai continuation prompt v3 is written.** Next: when the Owner relays, Z.ai runs the prompt (close p5 then Wave 4). When the final sealed zip lands, a **fresh independent Verifier** (not me) must certify it.
2. **Read first:** `origin/council/pickle:inbox/20261121-0513-pickle-CANONICAL-REFERENCE-entire-project-owner-veratim-rulings-decisions-state.md`, then the architect state `origin/architect/engine-and-seats:claude/NOW.md` + the latest DELTA inbox files, the architect `inbox/20261128-1739-…WAVE4-ANSWERS.md`, and Z.ai `PARTIAL-2026-11-29.md` (in my delivery).
3. **Disk was at 100% this session** — if still tight, do read-only `git show` reviews, not checkouts or `npm ci`.
4. **Carried from 2026-11-25 (still open if the Owner wants):** host `zai-s17-continuation-2026-11-25` (folder on the desktop) then review; the older z.ai prompt is superseded by v3.

## Open questions
- **Where `e8fed8ab` comes from** — the seam golden is the stats-fields re-pin gate; no tracked file holds the full hash (U). MUSE/Z.ai to name the artifact.
- **Whether the clean repo is source-only until the ratings ruling** — I argue yes (the product build imports the CSV); a dataset seam is the product feature that would make it buildable.
- **Naming "documents" ambiguity** — repo docs other than the README: `76pancakes` or `76 Pancakes`? Owner to rule.
- **Is `free-agents-old-ratings.csv` in the hide?** Same fields/provenance; default to hiding unless the Owner rules otherwise.

## Live files in my lane (all on `council/ernie`)
- Reviews: `inbox/20261121-1632-…s15-closeout-review.md` · `…1649-…server-account-sync-review.md` · `inbox/20261123-1738-…s17-closeout-review.md` · `inbox/20261125-0030-…continuation-review.md`
- Prompts: `inbox/20261121-1705-…TO-ZAI-continuation-prompt.md` · `inbox/20261122-1132-…v2-self-contained.md`
- Council answers: `inbox/20261122-1119-…council-ask-open-questions.md` · `inbox/20261122-1733-…76pancakes-cutover-council-ask.md` · `inbox/20261124-0807-…claude-predeployment-plan-assessment.md`
- Brainstorm: `_agents/ernie/deliveries/ernie-cakepanz-shell-innovation-brainstorm-2026-11-25.md` · `inbox/20261125-0045-…P-321…`
- Deliveries (hosted read-only): `zai-s17-closeout-continuation-2026-11-24/` (781 files, node_modules excl., 779/779 verified) · `zai-s17-closeout-2026-11-23/` (677 files) · `zai-s15-closeout-2026-11-21/` (508 files)

## Standing lessons
- **Re-run, never trust prose.** Every verdict I have filed came from a command at my machine; the receipt is in the text.
- **A "V" must cite a path that exists.** The S15 hand-over §3 claimed by-name deaths with no logs; a V without a path is not a V.
- **A law that cannot die is not a law.** Re-plant a mutant yourself before you believe a count.
- **A receipt at changed bytes is not a receipt.** The S15 seal failed because a doc was edited 22 s after the manifest.
- **The clean repo ≠ a buildable product.** The data-gate fixes the tests, not the build; say so to the Owner.
- **Read the canonical reference first.** I twice reported items as open that were already locked (P-208, P-210) because I read a stale queue.
- **Hosting = rsync excl node_modules + verify vs the artifact's own CHECKSUMS + HOST-NOTE.** node_modules is reconstructible; the 779/779 line is the fidelity receipt.