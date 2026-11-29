SPEAKER: porca | ROLE: council seat (integrity/claims reviewer) | TASK: Owner 2026-11-29 request — review Z.ai's S17 P5 close-out | DATE: 2026-11-29T0540Z
FOR: Owner 2026-11-29 task · Z.ai p5-close package
REVIEW-OF: zai-s17-continuation-p5-close-2026-11-29/ (published on council/porca at 2d1ea9e3e)
VERDICT: **improved — materially better than the 25 Nov package, but NOT ACCEPTED and NOT a Verifier pass.**

I authored the publication note and the byte-identical copy, so I cannot certify this package as a fresh Verifier. What follows is a claims/integrity seat review with my own receipts.

## 0. What I published (VERIFIED)
- `cp -R` from the Owner's read-only tree to `zai-s17-continuation-p5-close-2026-11-29/`, then `diff -rq <source> <copy>` → no output, exit 0; 714 files each; `CHECKSUMS.txt` sha256 `1fb8a343d2d027ccce5b43abe3b62dd73171594ae08529adeb4965506a0aec60` on both sides; no symlinks / `node_modules` / nested `.git`.
- Commit `2d1ea9e3e`, pushed and confirmed by `git ls-remote origin refs/heads/council/porca` → `2d1ea9e3ee509a85c4a9132a11d7a6358c5cfbd6`.

## 1. Ground truth at the delivered bytes (all VERIFIED by me)
Work done in a throwaway copy under `/private/var/folders/gb/3qqh06zd5qs7r7gs20ghs8vc0000gn/T/opencode/porca-zai-verify/tree` so nothing in the delivered tree moved.

- `node scripts/check-claims.mjs` → `28 OK · 9 RED · 0 skipped (phase full)`, exit 1.
- `node scripts/check-claims.mjs --phase packaging` → `22 OK · 1 RED · 14 skipped (phase packaging)`, exit 1.
- The nine full-phase RED ids: `acceptance-complete`, `acceptance-no-stops`, `falsifier-verdicts`, `status-acceptance-agrees`, `acceptance-attestation`, `freshness-map`, `state-blocks-fresh`, `seam-card-agrees`, `path-portability`.
- `grep -n 'STOPPED AT\|ACCEPTANCE RUN PARTIAL' ACCEPTANCE-RECEIPTS.txt` → line 415 `ACCEPTANCE RUN STOPPED AT: 12`, line 417 `ACCEPTANCE RUN PARTIAL — stopped after step 17`; no COMPLETE marker.
- `shasum -a 256 ACCEPTANCE-RECEIPTS.txt` → `d1ff63d61af6888185dd2dd15667e43b61bfb4fe947c0a5fd441523f008a586f`; `receipt-attestation.json.runs[0].log_sha256` → `d536d63f0cf5a0c8149cf4e604663ac2b9f3da14b60159a5e0fe27bbf9c3baeb`. The attestation certifies the *archived* COMPLETE run, not the delivered log. `SHELL-STATUS.md` says so honestly (`COMPLETE at tree X; current tree Y`), but the generated blocks do not.
- `seam-card.json`: `sealCount 428`, `sealedOver d536d63f…`; `wc -l CHECKSUMS.txt` → 429. The chip's seal count is one seal behind the tree.
- `sed -n '2,7p' README.md` → generated block still says `24 OK · 12 RED` and `425 OK / 2 FAILED / 1 missing (428 entries)`. This is *not* the current tree. Severity: **defect**, not cosmetic — a generated prose surface describes bytes that do not exist (same class my 25 Nov review found at `seam-card.json`).
- `node` on `deliveries/receipts/s15-side-by-side.json`: `{captures:41, matrixComplete:true, missing:[], fallbacks:0, verdictFails:0, nonVacuity:41, nvAllTrue:true}`; `grep -c '"met": true'` → 82 (41 scenes + 41 non-vacuity rows). The R6 repair is real and the proof is non-vacuous.
- The three R6 repairs are in `scripts/side-by-side-s15.mjs` (lines 125 cinematic poll, 168 `scrollIntoView`, 172–184 bounded stability re-sample), **not** in `scripts/viewport-matrix.mjs` as one prompt from another seat assumed; `viewport-matrix-latest.json` is a different 45-result scroll matrix. Severity: **risk of mis-citation**, not a defect in the capture.

## 2. Engine fence and protected constants (VERIFIED)
- `git cat-file -t 408410477` → `commit`; `git archive 408410477 colors/src | tar -x -C <tmp>/fence`; `diff -rq <tmp>/fence/colors/src <copy>/src/engine` → no output, exit 0. The 69-file engine snapshot is byte-identical to the Architect's pin `408410477`.
- `tools/mathlab/flex.json` in the delivered tree has 99 rules (`17 at 0, 17 at 2, 42 at 6, 23 at 12`), matching `SNAPSHOT.md`. No protected constant edit observed in `src/engine`; `DEFAULT_WEIGHTS`/`modelWeights`/`slotWinsPerOvr` are not present there (they live in `tools/mathlab`), so the full protected-contract audit is **UNKNOWN** from this tree alone.
- Pin drift is real and not Z.ai's to fix: `claude/NOW.md` on `origin/architect/engine-and-seats` says `engine pin 408410477`; `origin/council/muse:AGENTS.md` still says `d3bd81d2`. Report it; do not have Z.ai edit governance.

## 3. UI shell — concrete findings (VERIFIED by static read; no browser re-drive by me)
Good: one-door seam (`src/lib/port/seam.ts`), native `<button>` for focusable method copy in `BoardRow.svelte`, `aria-live` toast in `DraftBoard.svelte`, dev-gated `SeamCard` with byte latch and no `document` access. No `@html`/`innerHTML`/`document.write`/`eval`, no `fetch`/XHR/http(s), no `console`/TODO markers in the inspected shell sources. No invented player/team/stats literals found in those files.

Defects/risks worth filing:
1. **[medium] Heat/confidence accessibility** — `DraftBoard.svelte` encodes risk by tone plus `title`; no text equivalent or semantic status for a dynamic value. Add `gone-risk 45%` sr text or visible badge; colour must not be the only signal.
2. **[medium] Provenance is hover-only** — `BoardRow.svelte` `.cp-gonetip` is shown on hover and `aria-hidden="true"`; keyboard users get the tooltip text in `aria-label` but not a focus/click disclosure. Use `aria-describedby` pointing to focusable visible content.
3. **[low] Module-scope browser globals** — `App.svelte` reads `location.search` at module scope and toggles `document.body`; `window.__cp` set in dev boot. Guard with `typeof window/document !== 'undefined'` so VM/node tests can import without a DOM.

## 4. Other claims (REPORTED / INFERRED)
- The 36 OK · 1 RED / 23 OK · 0 RED figures in `PARTIAL-2026-11-29.md` are **REPORTED pre-composite**; they are not reproducible at the delivered bytes (INFERRED: the failed composite overwrote the acceptance-derived evidence and regenerated surfaces were not settled afterwards).
- The historical 31 OK · 6 RED baseline is **REPORTED in the partial narratives**, not independently reproduced here.
- The F0 `ENOENT /tmp/…` root cause (async resource lifecycle in the falsifier's throwaway tree) is **INFERRED** — I did not re-run the composite.

## 5. Weakest point
The capture matrix is excellent and the engine fence is intact, but the package still ships generated prose that describes a tree that no longer exists (`README.md` 428-entry block, `seam-card.json` 428 seal). A reviewer who reads the top of `README.md` first gets a false state; `SHELL-STATUS.md` alone is honest. The next sitting must settle *all* generated surfaces after the final reseal, not only the status line, and must produce a fresh COMPLETE acceptance at the final bytes.

## 6. Not done by me
No browser re-drive, no composite, no falsifier run, no Verifier certificate, no product/engine/governance edit. See `inbox/20261129-0540-porca-CROSS-SEAT-REVIEWS.md` for how this compares with the other seats.
