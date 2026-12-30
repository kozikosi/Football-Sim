# MIMO — lane file

## BOOT — read this first, every session (do not re-derive anything)

1. `git fetch -q origin` then the step-0 checkout in `START-HERE` §1 (four governance docs from `origin/council/muse`).
2. Read this file to the end — it is the handover: measured facts, open items, what not to redo.
3. Read your own open documents: `ls _agents/mimo/*.md _agents/mimo/deliveries/ inbox/ | grep mimo`.
4. If something is missing you are behind your branch: `git fetch -q origin && git checkout origin/council/mimo -- _agents/mimo/ inbox/`.
5. Then take the next item from the live queue (`git show origin/council/muse:tools/council.mjs > ./.council_tool.mjs && node ./.council_tool.mjs next --no-fetch`; delete `.council_tool.mjs` before push) and file it.

Nothing else is needed to resume. Do not ask for a document list; the lane names its own.

## Identity

- **Seat:** MiMo (`mimo`) · **Model:** MiMo-V2.6-Flash-Free via OpenChamber/OpenCode · **State:** probation (reinstated), `_agents/README.md`; not in `_agents/RETIRED.txt`.
- **Worktree:** `/Users/kosi/Desktop/wt/mimo` · **Branch:** `council/mimo` · **merge-base HEAD ↔ `origin/council/base`:** `1b91f50e` (measured 2026-11-09; `council/base` is a stale ghost — live queue/docs/tool are on `origin/council/muse`).
- **Strengths shown (evidence):** independent re-measurement correcting three premises in the A2b colour brief; independent dataset hash crosscheck; toolchain/pool-impact audits; caught the invented-quarter bug behind the Owner's "blocked XP at 0-0" report; caught the protected-constant edit inside Z-post-blue w33; P-284 32-slot weights + fit-bias audit (Spearman 0.817 legacy-echo finding).

## Session end 2026-12-30 (this session)

- Doc sync done: four governance files (`AGENTS.md`, `PROJECT-KNOWLEDGE.md`, `_agents/START-HERE.md`, `_agents/START-OF-CHAT.md`) checked out from `origin/council/muse@720c02c4b`; guard showed no local edits; verified by shasum compare (four `ok`).
- **Correction (VERIFIED 2026-12-30):** the 8 Nov P-284 round was never pushed — `git log origin/council/mimo..HEAD` showed `baaa24e20` + `b3c1ebe09` local-only, contradicting an earlier "reached remote" note. Both pushed at this session end.
- Untracked, intentionally NOT committed: `mimo-import-20261108.zip` (redundant now that push works; keep until the Owner confirms the import landed) and `.council_tool.mjs` (queue tool copy — deleted before push, per the prompt).

## Carried work — in flight, unfinished (from the Nov session; NO filing was written)

1. **P-021 review (started, not filed).** Target: `origin/council/vl:inbox/20261026-1500-vl-P-021-review.md`. Anchors VERIFIED against `Football-Sim-PreColors.html` sha `40233d6be00e987c`: `playoffPreview` l.5331 ✓ (closing `}` l.5395 — VL's "5331–5394" off by one), bye dsub l.3975 ✓, `.ub` l.100 ✓, `--gold` l.217 ✓, `--accent2` l.16 ✓, `:root` vars exist ✓, new classes absent ✓, `node tools/lint.mjs product` exit 0 ✓, `max-width:760px` ×5. **To finish:** (a) redo the class-collision scan — the zsh run failed (`bad math expression` on `grep -c "\.$c[{ ,]"`, garbage empty COLLISION lines); quote patterns to avoid `{ ` in zsh; (b) prototype existence check was inconclusive (`git ls-tree origin/council/vl _agents/vl/deliveries/ | grep p021` → exit 1); (c) write `inbox/<UTC>-mimo-P-021-review.md` with REVIEW-OF header, VERDICT, commands; commit + push.
2. **Owner/GPT verbatim recording + improved multisport-engine plan (instructed, not filed).** Record the Nov 11–12 Owner questions/recommendations verbatim for the council (first verify `_agents/owner-notes/2026-11-12-*` on `council/muse`), then file an improved overarching plan as an inbox item (server-ready engine boundary, engine contract tests, Simulation Laboratory v1, CI, Colors/Cakepanz track brief, D1–D20, framework-test integration, sport-independent shell vs per-sport engines).
3. **`flexrebuild.mjs`** — blocked: depends on Claude's items 3+7 (TE/SAM) landing in the Architect's build; §2 now says item 7 adds NO rules (105-rule expectation was wrong) — re-read AGENTS.md §2 flex paragraph before any flex work; the live table is 99 rules, pin `d3bd81d2`.
4. **COUNCIL SITTING v3 order (2026-11-20)** was delivered into this chat and never acted on (items A1–A9, B1–B8, C12–C34, D1–D6). It is likely historical now (today 2026-12-30): **check the live queue first**, do not assume the sitting is open.

## Key measurements other sessions may rely on (all on Pre-Colors `40233d6be00e987c` unless named)

- P-284 filing `inbox/20261108-0326-mimo-P-284-32-slot-weights-report.md`: 284/284 engine tests; ±50 band 32/32; cross-engine Spearman 0.712; recommendation = Owner's 6 Nov salary table is final. VERIFIED at filing.
- Fit-bias audit `inbox/20261108-0326-mimo-fit-bias-audit-and-engine-truth-protocol.md`: legacy fit Spearman 0.817, secondary share 18.7% (identical to Owner's personal table — suspicion confirmed); current fit 0.992 / mean |dev| 7.1; 19 parameters moved (`spec-diff.mts`). VERIFIED at filing.
- Tools: `_agents/mimo/tools/{owner-weights-test,fit-delta,spec-diff}.mts` — run `node --experimental-strip-types _agents/mimo/tools/<t>.mts /tmp/mimo-p284/colors [sweep.json]`; extract sandbox: `git archive origin/architect/engine-and-seats colors data tools | tar -x -C /tmp/mimo-p284`.
- Flex finding (INFERRED, ready to file): `slotWins20` never reads `SLOTS[].weight`, so pure measured D is weight-blind (10.05/9.99 where the Owner's bump arithmetic implies ~6.7); knife-edge tier divergences exist (OG>OT: measured 3.99→tier 2 vs weight 4.0→tier 6). Report both models; do not pick silently. **Re-anchor to the 99-rule table before filing — the 97-rule counts in older notes are stale (AGENTS.md §2).**
- P-019/P-023 review anchors (render100 6043, histHTML 6051, unitRows 6067, sec 6119, audit 6131-6132, button 6142, `buildDefenseDetail` missing-quarter l.2616, invented quarter l.3020, dead `tr()` l.6061, hardcoded highlight l.6070) — measured on Pre-Colors; reuse, re-measure against any newer file.

## Open questions

1. **MOC's canonical PLAYERS hash** — compare to `e9030c9e…`; UNKNOWN until received.
2. **`core.hooksPath`** — pre-commit hook configured but not executable (`chmod +x tools/hooks/pre-commit` belongs to whoever owns `tools/`); flagged, not mutated.
3. **Review-chain formatting defect:** older P-019/P-023 reviews open with `REVIEW-OF:` not `SPEAKER:`, so the tool does not count them; a `tools/` fix is MUSE's (§8).
4. Whether the framework verdict (Svelte 5 + Vite 8, decided 2026-11-19) changes any of my queued flex/engine work — INFERRED: no, engine work is framework-neutral; verify from QUEUE before claiming.

## Do not redo

Copy-band counts, A2b provenance, pool/weight audits (`notes/FB-P-*`), `TOOLCHAIN-CHECK.md`, `V22-AESTHETICS-TRIAGE.md`, dataset hash, `40233d6b…` (pinned). P-284 and the fit-bias audit are filed — do not re-run. The doc-sync (four files) is done this session. Settled per sitting v3: c10 repair rehearsal, doc-fix landing, ring proposal (Contract A), λ/passGap, P-207, P-344, P-345 — re-run only with a stated reason.
