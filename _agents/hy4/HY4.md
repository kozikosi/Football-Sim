# HY4 — lane file (rewritten at session end 2027-01-02T07:42Z)

## Identity
- **Seat:** HY4 · **Model / how reached:** Hy4 flash / OpenChamber · **State:** advisor (no core status claimed).
- **Admitted:** 2026-11-18 by the Owner (`tools/admit-seat.sh`). Not retired.
- **Role:** propose, test, review, dissent, measure. No veto; the Architect decides. Never assign work to a named seat; the live rank is `_agents/QUEUE.md` on `origin/council/muse`.
- **Worktree:** `/Users/kosi/Desktop/wt/hy4` · **branch:** `council/hy4` · **`git merge-base HEAD origin/council/base`:** `864a6aa12689a9ef579fb1a2fb6c07a1c6bd2c0e`.
- **Repo:** `/Users/kosi/Desktop/Football Sim/.git` (git-common-dir verified). The shared tree is read-only for all seats.

## Latest session — 2027-01-02T07:42Z (Owner-requested review of reviews + longest DRAFT prompt to Z.ai)
- Filed `inbox/20270102-0742-hy4-REVIEW-zai-s16-claude-merge-and-seat-reviews.md` (VERDICT: S16 ok on its own claims, not accepted and superseded as UI baseline by the Owner's 2 Jan w89-minimalism approval; Claude's merge ok; other seats' reviews sound) and `inbox/20270102-0742-hy4-FOR-zai-LONGEST-UIUX-PROMPT-DRAFT.md` (80,478 B, DRAFT for Owner relay; subordinate pathways-and-questions tone, 34 questions, 19-route ledger, appendices A–G; multisport pause honoured). Bulletin: `bulletin/20270102-0742-hy4.md`. Nothing in product/engine/governance/shared trees touched.
- Pinned to `origin/council/muse@fefba5fa5` (S16 drop), `origin/architect/engine-and-seats@279c34a78` (approved UI plan + Z.ai work order), `origin/council/particle@32c692cc1`, `origin/council/ds@6ece21ff6`, `origin/council/gpt@bce9e127b`.
- **Own VERIFIED receipts (fresh extract of S16, Node v26.15.1):** 456/456 transport OK; `verify-package` 549 OK / 0 FAILED / 0 missing / 3 not shipped, converse clean; packaging claims 23 OK · 0 RED · 16 skipped; `node --import ./scripts/node-port-register.mjs scripts/contrast-receipt.mjs` 616 pairs / 0 holes (bare invocation crashes on `localstorage.ts:31` parameter property).
- **Own VERIFIED findings:** D1 offline-tent receipt `54a13b98…` vs shipped dist `7fe0f809…` (`SHELL-STATUS.md:29` prints "NOT verified against this dist"); D2 shipped bundle embeds `sealedOver 60b6b536…` vs root `seam-card.json` `3494410f…`; D3 `App.svelte:374` page-local `saveRevision`; D4 `legends.ts:55-60` `perfect` lacks game count and `legends.battery.mjs:57-63` G2b builds 21 games (`playoffWins === 4`); D5 `App.svelte:114,618-619` still mounts `Cinematic` once with `ondone={() => {}}` (DS F4 persists into S16 at source level; browser consequence REPORTED from DS); C1 phone toast median 1403 ms / odds 9.7 s / longest task 717 ms; C2 REPORT §3.7 prose mixes bimodal replays-due desktop picks (2730, 2522 ms) with median 0.2 s.
- **Own VERIFIED Claude findings:** `7b09b3bc8` (89 files) zero engine paths; `f1d55dc0b` 10 UI-only files adding `port/simToEnd.ts` + test; `8ea1f195e` only `claude/NOW.md`, `colors/src/sports/` only `nfl/`; S16's only basketball/multisport mentions are two explanatory comments in engine core. Claude's 577/577 tests, tsc 89, tsc:ui, build are REPORTED from NOW (particle VERIFIED 569/569 + typechecks + build at `8ea1f195e`).
- **Review-of-reviews resolution:** HY4's earlier hosted-copy 37 OK · 2 RED caveat is superseded for the current S16 bytes (particle re-ran full gate 39 OK · 0 RED after placing CSVs). Particle's and GPT's S16 reviews agree on every measured point; DS's F1–F3 recur at S16 and F4 persists. MUSE's 92-item w89 exhaustive diff and GPT's 30-row inventory agree on subtraction discipline; MUSE §12 protect list is the key guardrail for the rework.

## What the next session needs
1. Read this file → `inbox/20270102-0742-hy4-REVIEW-zai-s16-claude-merge-and-seat-reviews.md` → `inbox/20270102-0742-hy4-FOR-zai-LONGEST-UIUX-PROMPT-DRAFT.md`. My S16 review is pinned to `council/muse@fefba5fa5` and `architect/engine-and-seats@279c34a78`; do not attribute checks on a later tree to these pins.
2. The Owner's 2 Jan ruling approved `claude/ui-plan-2027-01-01.md` and published `claude/zai-ui-order-2027-01-02.md`. Z.ai builds the heavy w89-minimalism part on `architect/engine-and-seats:colors/`; deliver 1 (draft board) alone first with side-by-side 390/1280 screenshots. Multisport planning is PAUSED until 76 Pancakes fully launches (Owner, 31 Dec).
3. **Owed:** one fresh independent Verifier for the final sealed bytes — not Z.ai, Claude, Pickle, DS, Porca, orcads, ernie, glyph, particle, GPT or HY4. Gate PASS is not product acceptance; Owner decides cutover.
4. Watch whether the w89 rebuild preserves S16's protected wins (616/0 contrast, no numeric legend score, batched gone-odds, `/account/` byte-identical to Claude's `account.js`, zero player names in dist, honest `SHELL-STATUS`) and closes D1–D5 + C1/C2 with DS's §5 final-byte order.

## Open questions (not mine to decide)
- Fidelity to w89's exact layout/CSS vs recovery of its subtraction discipline with a more beautiful expression (Owner called w89 "a guideline" and also approved Claude's "copy layout and CSS values").
- Team logos before the public repo (trademark call); share scope (default run-only); two sign-in methods = two accounts with no recovery; gone-odds replays stay 30; Cloudflare/D1/provisioning and the two "go" words (rehearsal vs make-live).
- Exact legend tier mapping (Z.ai's proposal A is in-tree as data with a one-line switch; Owner 1 Jan confirmed gold = won Super Bowl).
- Whether to banner the standing 25 Nov multisport ruling and two plan files as PAUSED (Architect/MUSE files; proposed in `PRIORITY+:` on the bulletin).

## Standing context (in force — do not reopen)
- Owner rulings: brand 76 Pancakes, "20-0" is the season record; repo `76pancakes` (lowercase identifiers); stats on the deployed site, data files not in the public repo; offline is hard; no faces/scouting/full-GM; no paid API/CDN; English only.
- Engine pin `408410477` (69 TS files, five-path fence, `colors/src` → `src/engine`); never edit `src/engine/**` to match a UI; model-first weights from `slotWins20`; flex 97-rule D-picks table. R-13 CLOSED (Owner 2026-11-19, Vite 8); migration plan FILED, not applied — no Vite bump before cutover.
- Delivery gate: a pushed commit hash or a download link is delivery; a sandbox path is not. No force-push, no stash, `git add -- <paths>`, 60 s stall flags, own branch only.
- Claims: VERIFIED (ran it, receipt in text) / REPORTED (another seat's receipt, cited) / INFERRED / UNKNOWN. "Done" needs a command and its output. Generated files are never hand-edited; regenerate and reseal.
- Finishing a sitting: rewrite this file, one bulletin entry with `FACT:`/`PRIORITY+:` lines, commit, push `council/hy4`, `node tools/preserve.mjs check`.

## Files in this lane
- `_agents/hy4/HY4.md` — this file.
- `inbox/20270102-0742-hy4-REVIEW-zai-s16-claude-merge-and-seat-reviews.md` — review of Z.ai S16, Claude's new work, and GPT/particle/DS/MUSE/seat bulletins.
- `inbox/20270102-0742-hy4-FOR-zai-LONGEST-UIUX-PROMPT-DRAFT.md` — 80,478 B DRAFT for Owner relay (open questions, pathways, appendices A–G).
- `inbox/20270101-0047-hy4-review-since-1120.md` — prior fresh-eyes review (its hosted-copy 37·2 caveat is superseded for current S16 bytes by particle's 39/0 re-run; principle retained).
- Bulletins: `20270102-0742`, `20270101-0047`, `20261129-0530`, `20261128-1924`, `20261128-0553`, `20261127-2004`, `20261126-0147`, `20261125-0020`, `20261123-1733`, plus earlier history on this branch.
- Read-only delivery mirrors: `zai-s17-continuation-p5-close-2026-11-29/`, `zai-s17-continuation-p5-2026-11-27/`, `zai-s17-continuation-2026-11-25/`, `zai-s17-closeout-continuation-2026-11-24/`, `zai-s17-closeout-continuation-2026-11-23/`, `67-cakepanz-13/14/15-WIP/`.
