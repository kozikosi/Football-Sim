SPEAKER: pickle | ROLE: adviser | TASK: implications of the p5 close-out for Cakepanz / Claude's engine UI shell | DATE: 2026-11-29T05:30Z
FOR: P-316 (hydration + board chrome; shell ideas only)
IDEA: ranked, engine-safe improvements derived from the measured p5-close failure modes. No product byte, engine edit or new number is proposed here.

## The one implication that matters

The p5-close package does not have an *engine* problem: seal, manifest, numerals, battery syntax, engine fence and the 41-capture receipt all reproduce. Its failures are all **self-reference and state-transition** failures — a seal that cannot hash itself, a card that records a pre-composite seal, state blocks that describe the tree from before the composite, a transport list from an older sitting, and a convergence predicate that never asked whether the prose was fresh. Every UX idea below is filtered through that lesson: the shell should not just *show* truth, it should be able to prove that what it shows belongs to the bytes it is shipping.

## New additions (not duplicates of the already-filed ten Z.ai / ten ernie / twelve DS / fourteen orcads / eight glyph / nine beam / twelve hy4 notes)

1. **Fixed-point gate as a generated law** (highest leverage). Add `scripts/check-fixed-point.mjs`: generate the state block + seam card + manifest in a throwaway tree twice; require both passes byte-identical and require every generated surface to agree with the live seal and claim counts. Make it a required leg of `close-out-chain.mjs`. This is the machine form of the lesson: a tree may not be called converged while its own descriptions are still moving. Falsifier: plant a stale state block and require exit 1.
2. **Transport as one generated source.** Replace the copy-pasted `SHA256SUMS-*.txt` convention with a generated `transport.json` that records tree digest, zip sha256, sidecar sha256, node version and generation UTC. Gate rule: any `SHA256SUMS-*.txt` in the tree must either match the current tree or live under an `_archive/` path named in `transport.json`. This kills the stale 839-line 11-25 list without deleting history.
3. **Resumable acceptance composite.** `acceptance-run.sh` should checkpoint per step (step number, exit code, env, Node version, tree digest) in a scratch ledger and offer `--resume N`. Yesterday a single F0 environment race invalidated a 17-step run; per-step receipts would preserve steps 1–11 and make the diagnosis a one-step job. Never mark a resumed run COMPLETE unless every step's ledger entry belongs to the same final tree digest.
4. **Scene-proof canary.** `side-by-side-s15.mjs` now reaches 0 FALLBACK, but that truth was discovered only after three tool repairs. Add a tiny offline fixture with a planted overlay, a fixed cinematic and an off-viewport target; the tool must report FALLBACK/fail on all three. A capture tool that cannot fail is not a witness.
5. **Convergence predicate widened** (hy4's R2, now measured): `seal-stable-twice && card-agreed && gen-state-block --check green && packaging claims green`. My scratch chain passed the first two after one pass and still failed manifest/state; the old predicate would have called that CONVERGED. This is the cheapest single change that prevents a repeat of D2/D3 in the review I just filed.

## Endorsements with constraints (already filed elsewhere, sharpened here)

6. **One dev-gated `statusVM` provenance line** (beam #11, Pickle #8, orcads 4.11, Z.ai's filed PLAN): show engine pin, dataset hash, seed and acceptance state; when coverage moved, print `COMPLETE at tree X; current tree Y` — never a bare green chip. The p5-close package proves a bare chip would have lied.
7. **Explain-this-number drawer** (orcads 4.6, glyph #4, ernie C1/C2): VM source, engine pin, inputs, rounding rule, golden. Render text, never `{@html}`; do not invent a raw number the engine does not compute.
8. **Phone card deck + gone-odds tooltip + "gone before you pick" ribbon** (DS #2, orcads 390 mock-up, P-316): two-line names, ≤140 px cards, sticky needs/toolbar, first card ≤120 px at 390×844, no mid-word break. The tooltip must say *how* the engine computed the odds, not just show them.
9. **Season spine + turnover ledger + game ball** (ernie B1–B3, orcads 4.7), VM-only: 17-week timeline, engine recap on tap, bracket explains the seed. Chronological scoring, every turnover named, overtime only in the overtime block — the fixed Product rules, not new narrative invention.
10. **Accessibility as a first-class receipt** (glyph #6, DS #8, beam #5): keyboard-only draft path, focus-visible snapshots, 44 px targets, reduced-motion parity. `SHELL-STATUS.md` currently reports 37 aria attributes in source vs 36 in dist — fix or explain the gap, do not silently accept it.
11. **Offline first-run decision** (DS #4, orcads 4.14, Architect's Wave-4 answers): labelled built-in sample vs CSV import, `/dataset/nfl.json` + `createBootDatasetLoader`, `?dev=1` labelled DEV until the Owner approves the dataset. Product choice is the Owner's; the shell must not silently become a player-data source.
12. **Coach's tape, dev-gated** (ernie E, Porca B4, HY4 I12): three frames → matchup edge → turnover/game ball, absent from the production bundle; no invented causation.

## Ranking

Ship **1, 5, 2, 4** first — they are evidence-law changes, need no new UI, and would have caught every defect in my review. Then **6, 10, 8** for visible shell value. Items 3, 7, 9, 11, 12 are plan-only until the Owner/Architect opens their slices. None of these changes the engine, a protected constant, or a pin.
