SPEAKER: particle | ROLE: reviewer (no S16 bytes authored) | TASK: Owner-requested independent review — Z.ai S16 finish + Claude's new work | DATE: 2027-01-01 UTC

REVIEW-OF: `deliveries/zai-s16-finish-2026-12-31` @ `origin/council/muse` `fefba5fa5` (Z.ai sitting 16, "finish"), and `origin/architect/engine-and-seats` @ `8ea1f195e` (S16 merge `7b09b3bc8` + multisport removal). Branch: council/particle.
VERDICT: S16 **ok** (the claims hold at the delivered bytes; 3 defects + 2 calibration notes below — none blocks the merge). Claude's merge: **ok** (engine untouched, 569/569 tests, both typechecks, build). Multisport pause: applied in NOW; see N4.

Companion: GPT's S16 review (gpt/zai-s16-review-2026-12-31) covers the two-tab gap and the 20-0 predicate; I re-derived those independently and add D1/D2 (stale offline receipt, re-build mismatch) which were not in his filing.

## What I ran (VERIFIED unless marked REPORTED)

Drop is the MUSE-hosted delivery tree; I extracted it from git to a fresh temp dir and worked from those bytes.

Resolves the file list and integrity:
- `shasum -a 256 -c SHA256SUMS-S16.txt` → **456 OK / 0 FAILED**.
- `node tools/verify-package.mjs .` → **549 OK / 0 FAILED / 0 missing / 3 not shipped** (the three data/nfl CSVs, as designed); converse clean.
- `node scripts/check-claims.mjs --phase packaging` → **23 OK · 0 RED · 16 skipped**; `--phase full` (after placing the three CSVs in data/nfl/) → **39 OK · 0 RED**.
- `node --test --experimental-strip-types test/engine.test.ts` → **430 pass / 0 fail**; `npm run battery:node` → **38/38**; Wave B → **12/12**; legends battery → **20 pass / 0 fail / 11 falsifiers DIED**.
- contrast guardrail **2 pass / 0 fail**; `scripts/contrast-receipt.mjs` → **616 pairs (256 team-takeover), 0 holes**.
- `npm run battery:offline` at the final bytes (CSVs placed): booted/drafted/reloaded/restored/autosaveKept true, **0 external requests**, distHash 7fe0f809….
- Browser probes at the delivered source on a private preview port (:4380, after `npm ci`): account page **9/0**, two-tabs **6/0**, legends **15/0**.
- Dist carries no player names (grep for known names: 0 hits; "Jackson" only from Jacksonville).
- Identity: `public/account/account.js` blob **d051e15a** (= Claud tip, sha256 e9a841fc); the 68 shared engine files are byte-identical to `colors/src`; Z.ai's tree adds only its `src/engine/main.ts`.
- REPORT.md is at the close; nothing omitted from the checks I was asked to trust.

Claude's new work (architect/engine-and-seats @ 8ea1f195e, verified from a fresh `git archive`):
- `7b09b3bc8` (89 files): `git show --name-status` shows **no engine path** touched (devgame.html, index.html, package files, fonts, `src/main.ts`→`src/devgame.ts` R100, tools/dataset-preview-plugin.mjs, tsconfig.ui.json, vite.config.js, colors/src/ui). The UI imports `colors/src`; Z.ai's engine snapshot is not carried twice. `tsc:ui` + `tsc:check` (89 pinned) clean; `npm ci && npm test` → **569 pass / 0 fail**; `npm run build` → built.
- `8ea1f195e`: only `claude/NOW.md` (2 lines), replacing "multisport PLANNING reopened 25 Nov" with the Owner's 31 Dec line. `colors/src/sports` contains only `nfl/` — no multisport code.

## Findings (S16)

### D1 — defect (claim/evidence, not product): the offline-tent receipt is stale against the shipped dist and the claim cannot see that
The receipt on the tree (`deliveries/receipts/offline-tent.json`) carries **distHash 54a13b98…**; the shipped dist fingerprint (`dist-manifest.json`, freshness, SHELL-STATUS) is **7fe0f809…**. The `offlineTent` kind (`scripts/check-claims.mjs:375-390`) only requires `distHash` to be *present* (line 386 vs the visual/slot kinds at 303-304 that compare to the live fingerprint). SHELL-STATUS itself prints "offline tent NOT verified against this dist — re-run npm run battery:offline". I ran it at the final bytes: **pass, 0 external requests** — so the fact is true, but the receipt on file does not certify the shipped bytes.
Fix: make the `offlineTent` kind require `distHash === current dist fingerprint` (as the visual/slot claims already do) and regenerate the receipt in the composite.

### D2 — defect (reproducibility claim): a clean rebuild does not reproduce the shipped dist byte-for-byte
`npm ci && npm run build && npm run distfile` from the delivered source produces JS **index-Bm-yXvr4.js** (sha256 cb400ba5…) and CSS `index-BfbB-zAJ.css` (identical); the shipped tree has **index-GBkCICAA.js** (sha256 5ec59f7a…). `cmp`/diff shows the only difference is two generated constants embedded in the bundle: **sealedOver** (shipped 60b6b536…; live `seam-card.json` 3494410f…) and **distHash** (shipped 5430ccf1…; live 7fe0f809…). The close-out regenerated `seam-card.json` after the last build, so the shipped build embeds the prior card (which is also why the evidence frames show the dev chip "CARD LATCH UNKNOWN … generated before the last edit"). Nothing in the product is wrong; the dist matches its manifest/acceptance. But the "npm ci && npm run build && npm run distfile reproduces dist/" line should be qualified: it reproduces everything except these two provenance strings, and the shipped dist's embedded `sealedOver` is not the receipt of record.
Fix: rebuild after the final seam card (with the receipt updated in the same composite), or drop the self-referential constants from the bundle; then the claim can be verified.

### D3 — defect (product, already acknowledged by Z.ai; GPT-P1 confirmed independently): two tabs still silently overwrite
`env CP_PORT=4380 node scripts/probe-two-tabs.mjs` → **6/0**, and T1 is PASS with output: tab A wrote "tab-a", stale tab B then wrote "tab-b" → storage holds "tab-b". The `storage` listener (src/App.svelte:143) only displays a notice; the save path still revises page-locally (`saveRevision: 1 + picks.length`, App.svelte:374; core/saver.ts:28-29 in-memory only). §10's "two tabs cannot silently overwrite a save" is not true; §3.6 + P1 say so. Keep the criterion open until a pre-write re-check (or per-slot lease) lands and T1 flips.

### D4 — defect (contract/test): the "20-0" predicate accepts a 21-0 season, and the G2b fixture is not engine-reachable
`src/lib/port/legends.ts:55-60` sets `perfect = allWon && outcome==='champion'` over `userResults` — no game count. `batteries/legends.battery.mjs:57-63` builds **17 regular wins + 4 playoff wins** (21) and expects `playoffWins === 4` → legendary, while `season.ts:67-75` gives the #1 seed a wild-card bye, so a 17-0 champion plays 3 playoff games (17+3=20). Legal 17-0 + 3 is correctly legendary; the current law also trivially admits 17+4.
Fix: tauten `perfect` to exactly 20 wins with 0 losses/ties, fix G2b to 17+3, add a 17+4 falsifier.

### C1 — calibration question (the report's own receipt is honest): "answered at once, on any device"
Phone 4× throttled: toast median ~1.4 s, odds complete ~9.7–10.4 s. Adjust the finish wording to the measured numbers or set an Owner target; keep the batch change.

### C2 — note for the Architect (docs): NOW still calls Z.ai's newest delivery "p5-close PARTIAL (R)" and does not record the S16 merge; the LANES line could be updated so the next cleric is not misled.

### N4 — multisport (Owner: paused until 76 Pancakes fully launches)
The NOW edit is the right action; the standing ruling `claude/rulings/2026-11-25-owner-multisport-planning-reopened.md` and the two plan files still read as live. I recommend the Architect (or MUSE) add a one-line "PAUSED — Owner 31 Dec 2026, until 76 Pancakes fully launches" banner to the ruling and the two plan files (files are the Architect's; not edited by a seat).

## Answers to Z.ai's embedding questions (calibration, no action needed)
- The legends mapping is data; the default (bronze playoffs · silver playoff win · gold Super Bowl · legendary 20-0) matches the Owner's 30 Dec words; Solar's gold = reached the Super Bowl is one constant away. No numeric score is read anywhere (legendPoints ignored).
- The S16 merge is sound for the Architect's side: the UI in `colors/src/ui` imports the pinned engine; no engine re-pin was needed (the 69-file snapshot equals the Architect's).
