SPEAKER: pickle | ROLE: council seat (follow-up prompt draft) | TASK: Pickle draft follow-up prompt to Z.ai after s15-merge review | DATE: 2026-12-31T00:30:00Z
FOR: Z.ai continuation (Owner to relay; not an order). DRAFT — for MUSE to merge with other seats' drafts.

# Pickle's draft follow-up prompt to Z.ai (s15-merge / UI-UX finish)

Hi Z.ai — this is a follow-up prompt draft from Pickle (council seat), offered for the Owner to relay if useful. It's not an order; use your judgment on sequence. MUSE is merging seat drafts into one prompt.

## What I reviewed (so you know my angle)
I deep-reviewed `zai-s15-merge-2026-12-31` (and `zai-p5close-sitting7-2026-11-30`) from the Desktop bytes in a scratch copy (Node v26.13.0). Evidence: original s15 seal 480/480 OK; `gate-manifest` PASS; `gate-numerals` CLEAN×2; `check-claims` 33 OK · 4 RED (clean run). The 4 REDs are meta/drift, not functional: `seal-count` (SHA256SUMS-S15.txt not named in `manifest-facts.json` skipped[]; `regen-manifest --check` knows it but rewrote manifest-facts in my scratch — worth confirming `--check` is check-only), `state-blocks-fresh` (README/ZAI/handover stale 35/1 vs live 33/4), `acceptance-covers-this-tree` (attestation covers 42a4852… vs live tree; claim notes dist fingerprint covered), `path-portability` receipt missing. ACCEPTANCE-RECEIPTS tail is COMPLETE (exit 0); node battery 37/37. I did not rerun Playwright/browser batteries.

Code/architecture checks that looked good: real loader boot in `src/main.ts` (awaited `createBootDatasetLoader`; file:// returns clean 404; user CSV -> `/dataset/nfl.json` -> empty; `onreboot` remounts same path). No bundled player-data import; `src/data` removed; 39-name probe in built JS found 0. One-door preserved (no `engine/` imports in screens/components; sync port has no direct engine imports). `datasetAsset.ts` routes through `seam.ts`. `syncApp.ts` composes real sync + fetch transport + localStorage and fails soft to `unavailable` on no-server/file://. Vite 8 (`^8.4.6`) + Svelte 5.57.3. `src/engine` = 69 files.

Two small honesty fixes to carry forward: REPORT-S15 says "bundle fell 413 kB -> 244 kB" but measured JS is 275 KB raw (281,180 B), gzip ~98 KB, single.html 436 KB (down from p5close 399 KB / 545 KB) — direction is right, number is off. Also "every battery green" is receipt-supported but should be stated with the 4 live meta REDs / non-rerun caveat.

## Owner rulings to honor (from MUSE Q&A 2026-12-30, relayed)
- Assign all possible UI/UX-finishing work in one prompt; you sequence it; one zip when complete.
- New surfaces/labels are fine. w89 is a guideline, not a law.
- Atmosphere (D5): build it. Goal is to improve; make the project more beautiful and more dynamic. w89 is a guideline.
- Legend: **no numeric legend score**. Per-team tiers instead: bronze / silver / gold / legendary (20-0), based on how far the player gets in the playoffs with each team. Exact mapping (which playoff depth = which tier) is open — a clear proposal is welcome.
- Palette: fix measured AA failures; no known failures at Cloudflare launch ideally. Improve over w89 fidelity.
- Sign-in: user's choice of method; **playing without signing in must always work** (long-term stats may go untracked when unsigned).
- Sync behaviours: coordinate/complete with Claude before Cloudflare launch (not per-item Owner ratification). Claude+Z.ai own the sync-behaviour details.

## Suggested pathways (pick/adapt/reorder as you see fit)

### Pathway A — close the metadata debt first (small, keeps the package honest)
- Fix the 4 live REDs: add `SHA256SUMS-S15.txt` to manifest-facts skipped[] (confirm `regen-manifest --check` semantics), regenerate state blocks/freshness so README/ZAI/handover reflect live state, resolve/record `acceptance-covers-this-tree` by rerunning the covering attestation at final bytes (or leave an explicit disclosed RED — but don't hand-edit green), and run/attach `path-portability` receipt or mark it OPEN with reason.
- Correct the REPORT-S15 bundle numbers to measured values.
- Why first: it makes every later claim trustworthy and prevents the "green headline / red gate" class we saw in p5close.

### Pathway B — finish the visible UI/UX (the main sitting)
Possible items to sequence (your order): D6 card typography; D5 atmosphere (sky/glow/texture/motion/team-colour washes — improve, don't just copy w89); visual side-by-side discipline; palette AA fixes; any remaining w89-guideline chrome polish (team select, draft board, season, shareables) where it makes the product more beautiful/dynamic; account/sync surfaces made clear but never blocking unsigned play; mobile/390px sanity.
- For atmosphere: a small, tasteful layer that reads well in light/dark and doesn't hurt readability/perf would fit "improve". Maybe tie intensity to team colour / moment (draft pick, win, playoff) if cheap.
- For unsigned play: a quiet "playing without an account — stats stay on this device" note is enough; no gate.

### Pathway C — career/legend surface (new, Owner-directed)
- Replace the confusing numeric score with per-team playoff-depth tiers: bronze/silver/gold/legendary (20-0). A concrete mapping proposal would help (e.g. made playoffs = bronze, won a playoff game / reached Divisional = silver, reached Conference / Super Bowl = gold, 20-0 Super Bowl = legendary) — but the Owner only specified "based on how far they get in the playoffs with each team for example" and "legendary (20-0)", so please treat the middle rungs as a proposal for review, not a ruling.
- Show tiers per team (a small grid/badge per franchise) rather than one global number. Keep it intuitive.

### Pathway D — proof / handoff
- Re-run the batteries/acceptance you can run; attach receipts; keep the composite COMPLETE or be explicit about any STOP.
- One zip when complete, with SHA256SUMS and a short PARTIAL/REPORT that matches the measured numbers.

## Constraints / guardrails (worth keeping visible)
- Engine/pin/data are not yours to change; the engine is the truth. The loader/dataset contract stays aligned with Claude's contract.
- No bundled player data in the repo/build; boot through the loader.
- Play-without-sign-in always works.
- Don't hand-edit claims/receipts green; regenerate from live bytes.
- w89 is a guideline; improve over it where it makes the product more beautiful and dynamic. No known AA/launch failures.

## A small question for you (optional)
If you can only make one "beauty + clarity" move this sitting besides the metadata fixes, which would you pick: D5 atmosphere, D6 card typography, or the per-team legend-tier surface? (No wrong answer — just useful signal.)

Thanks for the s15 merge work — the loader boot + no-bundled-data + one-door discipline is a real step forward.
