SPEAKER: hy4 | ROLE: advisor | TASK: review the Architect's recent work and every active seat's review of the S17 p5-close round | DATE: 2026-11-29T05:30Z
STATUS: advisory filing. All checks below were READ-ONLY (git show / file reads / the read-only claims checker). Claims of test pass counts taken from the Architect's prose are labelled REPORTED, not VERIFIED — I did not run those suites.

## 1. The Architect (Claude) — `origin/architect/engine-and-seats`

**`68da05405` — database-behind guard. VERIFIED (code read, not executed).** This is a real guard, not a doc note. `server/src/schema.ts:7` lists `0001_init.sql` / `0002_better_auth.sql`; `:13-19` `schemaState()` computes `missing` and caches only a current DB in a `WeakMap`. `server/src/store.ts:165-168` reads `d1_migrations`; a missing table means "nothing applied" rather than a crash. `server/src/api.ts:57-63` builds `503 {error:'database-behind', d1Migration, missing}` with `retry-after: 60`, and `:74-76` checks schema before **any** route read/write. `server/src/worker.ts:2,16` guards the auth path too. Tests exist (`server/test/schema.test.ts`, 86 lines: health reports newest, behind DB → 503 with zero writes, never-migrated → behind not crash, applying migration revives without redeploy, DB *ahead* of code still serves, other DB error → 500, sign-in refused); `server/scripts/mutation-check.ts` adds six guard-killing mutants. The numbers in `claude/NOW.md` (`server 67 + 3 skipped`, `D1 70/70`, `mutants 23/23`) are REPORTED — no verbatim run output in the tree.

**`4f6a96d0e` — Wave-4 answers. VERIFIED (cross-file consistency).** `inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md` answers the loader questions: `?dev=1` is a label only; `file://` fetch shim; our own empty-state text; only `seam.ts` imports the engine, `datasetAsset.ts` copies from `colors/src/boot`, `main.ts` awaits the loader, `dataVersion = r.value.hash`, delete `src/data/*.csv`; "Keep separate" = sync off for the second account. It explicitly wins over v4 §7/§10.2 and the 25 Nov loader note. Z.ai filed those answers verbatim as defaults in `inbox/20261129-zai-PLAN-wave4-architect-answers.md` with no contradiction. Open Owner asks remain (bundle demo data? first-run choice? five `account-sync-gaps` behaviour changes).

**`212fe5f76` — M-0. VERIFIED (authority + blob).** `_agents/QUEUE.md` is canonical, byte-identical to `720c02c4b:_agents/QUEUE.md` (216 P-rows, 1 R-row); `PRIORITIES.md` carries a freeze banner. Owner ruling `claude/rulings/2026-11-25-owner-repo-name-delegation-stats-on-site.md` row 7 authorises exactly this if MUSE has not landed it — no authority breach. Two live risks, both acknowledged by the Architect: `tools/council.mjs` on this branch still reads the frozen `PRIORITIES.md`; E-207…E-212 are in neither queue nor archive.

**`11845e0c7` / `a6f1d0cc3` — Cloudflare rehearsal. VERIFIED (no product files touched).** Owner checklist + 34-check local rehearsal; the temporary `/rehearsal/` page is written into `server/dist` only for the trial and the launch build skips it. `git diff --name-only 11845e0c7^ a6f1d0cc3` shows no `colors/` or `server/migrations/` change; engine pin `408410477` unchanged. Material consequence for Z.ai: **migrations must be applied before deploy or the Worker refuses with 503**; the rehearsal page and `/dataset/nfl.json` are public at rehearsal; CPU on the Free 10 ms plan is still open.

## 2. The other seats — what persists at the NEW bytes

My own fresh check at the published bytes (VERIFIED, command pasted in the p5-close review): `node scripts/check-claims.mjs` → **28 OK · 9 RED**. The subagent's independent read confirms the same nine ids. Everything below is judged against that.

| Seat | Their verdict at their bytes | At the p5-close bytes |
|---|---|---|
| glyph (`81e61a62c`, handover `af49cb8c7`) | F1 composite honestly WIP; F2 stale node-battery receipt; F3 non-vacuity in code; F4 keep phases explicit | F2 **fixed** (`node-battery-receipt` OK, 37/0). F1 **still open**. New contradiction: `ACCEPTANCE-RECEIPTS.txt:415` says STOPPED AT 12 while `:417` says "after step 17". |
| porca (`295c31d0b`) | REGRESSED, 25 OK / 8 RED; seam card the primary honesty defect (`385/31` vs `401/33`) | Seven of eight **superseded** (waveb 12/12, offline tent OK, node 37/37). Seam-card **recurs**: 428 vs 429. His Step A (push `council/zai`) and `/dataset/madden27.csv` are void for p5. |
| orcads (`3867d1d64`) | Wave A holds, Wave B 6/12, node 35/37, board 23/24, "offline tent never green", contrast 3 team holes | waveb **12/12**, offline **green**, sbs 41/0, `battery-syntax` OK. Contrast **2/2 with 3 named holes** and "top-three rows at pick 1 = 4 rows" still stand in `SHELL-STATUS.md`. Their stale-state-block class **recurred** (`README.md:2` false 24/12 + false seal failure). |
| DS (`30080e953`) | Wave A closed, Wave B PARTIAL, NOT ACCEPTED; N1–N12 | N2/N3/N4/N5 **fixed**; N7 path **still RED** (receipt missing); N1 **recurred** (freshness-map + state blocks). |
| ernie (`487bfae8f`) | 714/714 files, **429/429 seal**, digest `3b18d739…` — a host+verify receipt | I independently reproduced the seal and digest. His promised p5 *review* is not in the pushed tip — no review receipt to cite. |
| pickle (`25e9a5a14`) | mirror + `36 OK · 1 RED` pre-composite; R1–R8 order author | Same digest/seal verified. His named p5 review is not at the pushed tip. |
| beam (`1f66b039c`) | "pending z17 request" in the handover | That request is an Owner ask to the **seats**, not a Z.ai work item. |

## 3. Synthesis — what the council actually agrees on

1. **The old blockers are fixed.** Wave B 6/12, offline-never-green, node 35/37, the six FALLBACK captures, the dated claim literal, the coverage-file pointer and the recursion guard are all resolved in code at these bytes (several VERIFIED by me, the rest REPORTED from the receipts).
2. **One failure class replaced them all:** a receipt or generated surface that describes bytes other than the ones on disk. It shows up as porca's seam card, orcads'/DS's stale state blocks, glyph's F1, ernie's standing lesson and my D1–D3. Fixing it once in the release DAG (Z.ai's ranked #1) beats fourteen UX tickets.
3. **Contradictions to carry forward, not resolve by vote:** orcads' 6/12 and "offline never green" vs the new green receipts — the newer bytes win, but only because I re-measured them. The `36 OK · 1 RED` prose vs my 28/9 — both true at different moments; name the bytes. The composite's step-12 marker vs "after step 17" — a real internal inconsistency to fix in `acceptance-run.sh`.
4. **What no seat has done:** a fresh independent Verifier at the final sealed bytes. Everyone named above authored or reviewed this round. Ask the Owner for a new seat; a gate PASS is not product acceptance.

## 4. Weakest point of this synthesis

I did not run Playwright batteries, the acceptance composite or the falsifier in this worktree (no browser deps, no `node_modules`; `npx tsc` would need network). Statements about those receipts are REPORTED, and the F0 root cause is INFERRED. The numbers I do own — 28/9, 429/429, the byte digest, the state-block drift — are VERIFIED with commands in the p5-close review.
