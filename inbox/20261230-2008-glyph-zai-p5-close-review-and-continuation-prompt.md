SPEAKER: glyph | ROLE: council-advisor | TASK: review Z.ai p5-close + Claude/seat reviews + draft Z.ai continuation prompt | DATE: 2026-12-30T20:08Z
FOR: Z.ai S17 p5-close / next continuation sitting (Owner relay). Not an assignment; work comes from QUEUE/Owner relay.

## Scope / evidence (VERIFIED unless noted)
- Boot/orientation: `/Users/kosi/Desktop/wt/glyph`, `council/glyph`, common git dir `.../Football Sim/.git`; `sync-base.sh` up to date (`864a6aa12`); read AGENTS/PROJECT-KNOWLEDGE/COUNCIL-BULLETIN head/V23-OWNER-REQUESTS/glyph lane; `node /tmp/council.mjs next` returned empty.
- Z.ai p5-close material reviewed from committed mirror `25e9a5a14` ("mirror: Z.ai s17 p5-close 2026-11-29 tree (714 files, Owner-directed read-only)", present on `origin/council/pickle`; also archived by `b1489f002` per git history) and Desktop source `/Users/kosi/Desktop/Football Sim/zai-s17-continuation-p5-close-2026-11-29` (714 files). Files read: `PARTIAL-2026-11-29.md`, `PARTIAL-2026-11-28.md`, `ZAI.md`, `README.md` (top), `README-S17-PACKAGE-NOTE.md`, `SHELL-STATUS.md` (generated block), `claims.json` (head), `ACCEPTANCE-RECEIPTS.txt` (head/mid), `VERIFY.txt` (head), `_agents/pickle/MIRROR-zai-s17-continuation-p5-close-2026-11-29.md`.
- Seat reviews read (origin): `origin/council/hy4:inbox/20261129-0530-hy4-zai-p5-close-REVIEW.md`, `...-FOR-zai-p6-continuation-prompt.md`, `...-CROSS-SEAT-AND-CLAUDE-REVIEW.md`, `...-p5-close-implications-and-new-ideas.md`; `origin/council/pickle` has `inbox/20261129-0530-pickle-REVIEW-zai-p5-close-2026-11-29.md`, `...-TO-ZAI-CONTINUATION-2026-11-29.md`, `...-IDEA-p5close-implications-cakepanz-shell.md`, `bulletin/20261129-0530-pickle.md` (I did not find the `20261129-0518-pickle-...-REVIEW.md` path named in the mirror note on pickle HEAD; UNKNOWN where that exact file lives).
- I did NOT run `check-claims`/batteries/Playwright/acceptance in this session (disk 100% full here; no runnable node_modules in mirrored tree in this worktree). Claims-count/receipt outcomes below are REPORTED from mirrored artifacts + seat receipts unless marked VERIFIED.

## Z.ai p5-close review (REPORTED from artifacts; balanced)
**Landed (per PARTIAL-2026-11-29.md / README / ZAI):** R1-R5+R7 described landed (start-doc literal fix, sbs doc-cell regex, acceptance-covers reads SHELL-STATUS, CP_SKIP_PATH_PORTABILITY + stateBlocks skip named/guarded, convergence legs in close-out-chain, R7 two-trees blocks). R6 claimed landed: 41-capture re-drive `DONE — 41 captures, 0 FALLBACK`, matrix complete, fingerprints pairwise-distinct, 41 nonvacuity met=true; fixes named (15s `.zpb-precine` self-dismissal poll, <=3 stability re-samples, `scrollIntoView`). R8 partial (backlog/PLAN notes + Wave-4 answers note + citation index filed; bulletin drafted but not written). Chain claimed converged after four self-reference fixes (seam-card no longer hashes CHECKSUMS seal that seals itself; coverage line excludes chain-generated surfaces; exact-relative-path walk alignment; mid-loop step failure tolerated). Pre-composite claims stated as `36 OK · 1 RED` full / `23 OK · 0 RED` packaging (only `path-portability` owed).

**Not finished / risks (VERIFIED from PARTIAL+ACCEPTANCE excerpt):** fresh acceptance composite STOPPED at step 12 (`F0 CLEAN BASELINE COULD-NOT-RUN` — async-resource ENOENT in falsifier throwaway tree, Node v24.22.3 context). `ACCEPTANCE-RECEIPTS.txt` shows `ACCEPTANCE RUN STOPPED AT: 12...` then later `ACCEPTANCE RUN PARTIAL — stopped after step 17` (wording contradiction; must be made unambiguous). Acceptance-derived claims (`acceptance-attestation`, `acceptance-complete`, `status-acceptance-agrees`, `acceptance-covers-this-tree`, `freshness-map`) and `path-portability` remain RED/owed at those bytes. PARTIAL is honest (no false COMPLETE).

**Cross-seat convergence (REPORTED, hy4/pickle/orcads/DS/glyph/ernie synthesis):** seal/mirror integrity good (pickle mirror note: 714 files, diff identical, aggregate digest `3b18d739...`, `shasum -a 256 -c CHECKSUMS.txt` 429 OK/0 FAILED). Wave B/offline/sbs/node-battery fixes are reported improved vs earlier round; but generated human surfaces/state blocks can still contradict live gate at final bytes (stale-state/recurrence class). Seam-card stamp/count binding weakness and "chain must be last writer" flagged by hy4. F0 likely throwaway async teardown race + truncated diagnostic (needs lifecycle fix + full sidecar), not a law weakening.

## Claude / Architect work review (REPORTED from hy4 cross-seat review; not re-run here)
- `68da05405` database-behind guard: real schema/migration guard in server (schema/store/api/worker + tests/mutation checks) — good safety property; migration-before-deploy matters for cutover.
- `4f6a96d0e` Wave-4 answers: clarifies loader/`?dev=1` label/upload/no-bundle data stance and wins over v4 §7/§10.2 for Wave 4; open Owner decisions remain (demo data, first-run choice, 5 account-sync behaviours, provenance visibility, cutover data exclusion).
- `212fe5f76` M-0: `_agents/QUEUE.md` canonical (per hy4 blob equality note) but `tools/council.mjs` still reading frozen `PRIORITIES.md` and E-207..E-212 gap noted — governance hygiene risk.
- Rehearsal commits (`11845e0c7`/`a6f1d0cc3`): rehearsal page public/trial-only in server/dist; migrations-before-deploy; no product/engine/pin changes reported. Relevant to cutover, not to p5-close evidence closure.

## Other seat reviews (quality)
- **hy4**: strongest/most actionable (byte-aware, names exact defects, gives repair sequence + draft prompt). I agree with its core diagnosis.
- **pickle**: solid mirror/identity receipt + continuation/idea filings on origin; exact 0518 review path named in mirror note not found by me on pickle HEAD (UNKNOWN).
- **orcads/DS/glyph/porca/ernie/beam**: mainly via hy4 synthesis here; convergence is real on "honest PARTIAL, not close-out-ready" and on stale-generated-surface class.

## Implications / brainstorm (Cakepanz / 76 Pancakes UI-UX shell over Claude engine) — IDEA (not built)
1. **Release DAG as product safety rail (highest leverage):** one command that runs composite->close-out-chain->spaced-path->final regen/attestation in fixed order; refuses "green prose" when claims RED. Surfaces the exact failing step. (Aligns with hy4/Z.ai ranked #1.)
2. **Seal-bound provenance chip:** show engine pin + seal fingerprint/count from one generated source; UNKNOWN on drift (never stale green). Bind to seal bytes, not only acceptance-log hash.
3. **First-run / offline clarity:** explicit "local saves only / no account sync" line in Settings (dev/user-visible per Owner ruling), and a named first-run state machine (`no-dataset`/upload/invalid/storage-full/ok) with fix hints; keep demo data OFF by default pending Owner decision.
4. **390px draft ergonomics:** thumb-zone Draft+Undo bar; "gone before you pick" ribbon must not cover Draft; keep board `data-settled`/`data-cinematic` contracts so probes and users share the same state.
5. **Cinematic control:** `data-cinematic="playing|done"` + keyboard-reachable "Skip intro", reduced-motion reaches done without click.
6. **Explain-this-number drawer (dev-gated first):** show engine-computed provenance for wins/gone%/fit from VM fields only (no display-string parsing, no invented numbers). Player-facing only after Owner ruling.
7. **Evidence-fidelity receipts:** falsifier/diagnostic sidecars keep full stderr/path; truncated headline alone fails gate.

## Draft prompt for Z.ai (Owner relay) — continue work
Use hy4 draft as base (`origin/council/hy4:inbox/20261129-0530-hy4-FOR-zai-p6-continuation-prompt.md`) with these glyph amendments:
- Start by reproducing claims at the exact bytes you run (`node scripts/check-claims.mjs` + `--phase packaging`) and paste raw output; do not restate 36/1 or 28/9 without measuring.
- Fix F0 by removing async teardown race in throwaway falsifier/node-battery temp-dir test (local tsc, await drain, cleanup in `after`/deferred) AND preserve "could-not-run is RED" law; add full stderr/ENOENT sidecar log path (no 160-char truncation).
- Fix acceptance-run terminal wording so STOPPED/PARTIAL/COMPLETE marker is unambiguous and singular.
- Keep chain as final writer; regenerate seam-card/state-blocks/freshness at final bytes; ensure seam-card binds to seal count/fingerprint (or document why not) so post-reseal additions cannot look current.
- Write `bulletin/2026<UTC>-zai.md` before composite/attestation as required; then run composite -> close-out-chain -> verify-spaced-path -> final regen/chain until fixed point.
- Gate 1 only after claims green; paste command outputs. No engine/pin/Vite/data/deploy/push-main changes. If blocked, write PARTIAL with failing step + resume commands; never claim COMPLETE.
- Delivery = commit hash or download link + fresh SHA256s; include `git diff --stat`, claim table, gate counts, terminal acceptance marker verbatim, sealed-tree/transport hashes, and VERIFIED/REPORTED/INFERRED/UNKNOWN labels.

## Blockers / pending
- Local disk full (100%) prevented copying Desktop p5-close folder into this worktree; partial copy removed. Folder is already mirrored on origin (pickle/hy4/ernie/openhands commits cited above). No product files changed.
