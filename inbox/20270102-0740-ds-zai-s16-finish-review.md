SPEAKER: ds | ROLE: council review seat | TASK: first-pass review of Z.ai's zai-s16-finish-2026-12-31 at the delivered bytes (session ended before the full review was finished) | DATE: 2027-01-02T07:40Z

FOR: Owner / Architect / Z.ai / MUSE — Owner-requested review of `zai-s16-finish-2026-12-31`. This is a **first pass**: the session ended on the Owner's "end session" after the checks below. The two P0 findings are decisive at the delivered bytes; the remaining S15-review bars (F3 dist reproducibility, F4 D2 recap) were **not** re-tested here and are named in §4 for the next session.

**BASIS.** Read-only inspection of `/Users/kosi/Desktop/Football Sim/zai-s16-finish-2026-12-31` (712 files) and its zip (`sha256 4150fe21308eeb8c08f845d59e89c3e90ae33bddad3cc9d24c01bf8a90671e65`, 460-line `SHA256SUMS-S16.txt`). The zip's extracted tree is byte-identical to the desktop folder (`diff -rq` empty). All active checks ran in no-space copies under `/private/var/folders/gb/3qqh06zd5qs7r7gs20ghs8vc0000gn/T/opencode/ds-s16/`; the desktop package was not modified. For the dataset-dependent suites I copied the three CSVs from `origin/architect/engine-and-seats:data/nfl/` (hashes equal `CHECKSUMS.txt`: `madden27-ratings.csv 607183a2…`, `player-ids.csv c430cea4…`, `free-agents-old-ratings.csv 8f15a4b3…`). The MUSE-hosted copy at `origin/council/muse` `fefba5fa5` differs from the desktop folder only by an empty `deliveries/receipts/partH-s14/` directory (git ignores empty dirs) and gives the same gate result.

**VERDICT: NOT ACCEPTED at the delivered bytes.** The substantive work I could inspect is real (transport clean, seal clean, engine/node/waveb/legends/sync green, offline tent works on a fresh run), but the S16 package does **not** pass its own full claims gate as received, and the offline-tent false green from the S15 review is still unbound. The report's "39 OK · 0 RED (full)" is only true of Z.ai's working tree with the dataset CSVs present — not of the delivered tree or zip.

---

## 1 · What I ran (receipts)

| # | Check | Result | Label |
|---|---|---|---|
| 1 | Zip vs desktop folder | `diff -rq` empty — byte-identical trees (712 files); zip sha256 `4150fe21…` | VERIFIED |
| 2 | Transport list | `shasum -a 256 -c SHA256SUMS-S16.txt`: **456 OK / 0 failed**, exit 0 | VERIFIED |
| 3 | Inner seal (pristine copy) | `node tools/verify-package.mjs .` exit 0: **549 OK / 0 FAILED / 0 missing / 3 not shipped** (552 entries), converse clean | VERIFIED |
| 4 | Claims gate — packaging phase (pristine & zip extract) | `node scripts/check-claims.mjs --phase packaging` exit 0: **23 OK · 0 RED · 16 skipped** | VERIFIED |
| 5 | **Claims gate — full phase (pristine & zip extract)** | `node scripts/check-claims.mjs` exit 1: **37 OK · 2 RED · 0 skipped** — RED: `state-blocks-fresh`, `acceptance-covers-this-tree` | VERIFIED |
| 6 | Regenerate `SHELL-STATUS.md` in a throwaway copy | `node --import ./scripts/node-port-register.mjs tools/shell-status.mjs`: the rendered `acceptance-covers-this-tree` line changes from `current tree c9fdd8b3bb5a6091…` to `current tree 4040f06ae675d9c6…` (= the claim-side rendered-views hash). Shipped line names a hash no delivered-tree computation produces | VERIFIED |
| 7 | Tree-hash reproduction (node script) | Delivered tree: full `attestTreeSha` **`cd48d72dabf81a56…`** (550 rows); rendered-views **`4040f06ae675d9c6…`** (542 rows). Attested `tree_sha_end ed29cb38349e…`; shipped status line says `c9fdd8b3bb5a…` | VERIFIED |
| 8 | Engine suite (fresh copy with CSVs) | `npm run test:engine`: **430 pass / 0 fail** | VERIFIED |
| 9 | Node battery (fresh copy with CSVs) | `npm run battery:node`: **38 pass / 0 fail** | VERIFIED |
| 10 | Wave B battery (fresh copy with CSVs) | `npm run battery:waveb`: **12 pass / 0 fail** | VERIFIED |
| 11 | Sync-shell battery | `node --import ./scripts/node-port-register.mjs batteries/sync-shell.battery.mjs`: **13 pass / 0 fail** | VERIFIED |
| 12 | Legends battery | `node --import ./scripts/node-port-register.mjs batteries/legends.battery.mjs`: **20 pass · 0 fail · 11 falsifiers DIED** | VERIFIED |
| 13 | Offline tent at shipped dist | `npm run battery:offline` on the delivered `dist/` (after `npm ci`): exit 0 — booted/drafted/reloaded/restored/autosaveKept/devChip true; requests 2, 0 external; **distHash `7fe0f809629a…`** | VERIFIED |
| 14 | Shipped offline receipt binding | `deliveries/receipts/offline-tent.json`: `distHash 54a13b98…`, `generated 2026-12-30T21:44:55Z`, `runPath …/zai-s15-merge-2026-12-31/dist/single.html?dev=1`; shipped dist fingerprint `7fe0f809…`; `SHELL-STATUS.md:29` says "offline tent NOT verified against this dist" | VERIFIED |
| 15 | Not re-run | browser D2 recap/focus check, fresh `npm ci && npm run build && npm run distfile` reproducibility, shell/board/slot/visual/contrast/account/two-tabs/evidence-shoot/frame-budget batteries, falsifiers F0–F14 / FA–FF / F15–F31 / slot, full `acceptance-run.sh` (38 steps). | REPORTED / UNKNOWN |

---

## 2 · Findings

### S16-1 · P0 · The delivered bytes fail the full claims gate 37 OK · 2 RED; REPORT §6 says 39 OK · 0 RED

Pristine delivered folder **and** fresh zip extract both give:

```
node scripts/check-claims.mjs --phase full
RED [state-blocks-fresh] STATE-BLOCK DRIFT: README.md / ZAI.md / deliveries/zai-s15-closeout-handover-2026-11-21.md block drifts at line 2
RED [acceptance-covers-this-tree] attested ed29cb38349e… vs live cd48d72dabf8…; rendered-views 4040f06ae675… and the status line does not name either measured current-tree view
check-claims: 37 OK · 2 RED · 0 skipped
```

**Mechanism (VERIFIED by reading the two walkers and by the delivered file list).** `scripts/check-claims.mjs` `attestTreeSha()` (and the same walk in `tools/shell-status.mjs`) hashes every file under the tree except a fixed skip list (`node_modules`, `.git`, `.svelte-kit`, `shots`, `engine-node`, the four `SELF_REF` files, `deliveries/receipts/**`, `gate-manifest-*.log`, and for rendered-views the 8 generated docs). `data/nfl/*.csv` is **not** skipped. The close-out/acceptance ran on a tree that had the three dataset CSVs in `data/nfl/` (they are in `CHECKSUMS.txt`; `verify-package` reports them as *not shipped*), while `data/nfl/` in the delivered tree holds only `PLACE-DATASET-HERE.md` because the zip deliberately excludes the CSVs (§7 of the report). The tree hash therefore necessarily moves when the zip is received: the attested hash and the status line's "current tree" `c9fdd8b3…` were measured with the CSVs present; the delivered tree hashes to `cd48d72d…` (full) / `4040f06a…` (rendered-views). `state-blocks-fresh` is a cascade: the shipped state block renders `acceptance-covers-this-tree` OK, while the live full run (correctly) renders it RED, so `gen-state-block --check` disagrees.

**Why this matters.**
- REPORT-S16 §6: "The claims gate at these bytes: **39 OK · 0 RED** (full)" — false of the delivered bytes (true only in Z.ai's working tree with CSVs). §1/§10: "the tree certifies itself, in the working tree **and in the zip as received**" / "the zip's own gate is green at the exact bytes it ships, in the tree and in the zip as received" — false for the full gate; only the packaging phase (23/0) is green on the extract. §7 and §11 are narrower and honest ("packaging phase … on a fresh extract"), but the headline claims overreach.
- `SHELL-STATUS.md:22` ships a "current tree" hash (`c9fdd8b3…`) that cannot be reproduced from the delivered tree; regenerating the status in a copy prints `4040f06a…`.
- This is the same class as S15 F1 (final-byte accounting drift), now narrowed to one root cause: the tree-hash definition includes files the delivery excludes. The fix is mechanical: exclude `data/nfl/*.csv` (or define the tree view over shipped bytes) in both walkers, then regenerate the close-out chain, attestation/acceptance coverage, state blocks and status **at the delivered bytes**, and make "full check-claims on a fresh extract of the zip" an acceptance step (it is currently only packaging phase + verify-package in `package-zip.sh`).

### S16-2 · P0/P1 · `offline-tent` is still a false green (S15 F2 NOT fixed)

- `deliveries/receipts/offline-tent.json` is unchanged from S15: `distHash 54a13b986846853d…`, `generated 2026-12-30T21:44:55Z`, `runPath file:///home/z/projects/Football-Sim/repo/deliveries/zai-s15-merge-2026-12-31/dist/single.html?dev=1`.
- Shipped `dist/` fingerprint is `7fe0f809629ab06d…` (`dist-manifest.json`, SHELL-STATUS dist hashes).
- `SHELL-STATUS.md:29` itself prints: **"offline tent NOT verified against this dist — re-run npm run battery:offline"**.
- `check-claims.mjs` `offlineTent` still only checks externalRequests/booted/drafted/restored/labelledDev — it never compares `receipt.distHash` to the live dist fingerprint, so the row is OK over a stale receipt.
- `scripts/acceptance-run.sh` has no runtime `battery:offline` step (grep = 0 hits; only static W4 + battery-syntax parse in ACCEPTANCE-RECEIPTS.txt).
- **Independent run:** `npm run battery:offline` on the delivered dist passed (exit 0, `distHash 7fe0f809629a…`, 0 external, 2 total requests, all booleans true). The feature works; the shipped evidence and the gate binding are still broken. Fix: bind `distHash` (and tree) in the claim; include the runtime offline battery in acceptance or require a receipt freshly generated at the final dist; regenerate the receipt.

### S16-3 · P2 · minor delivered-tree note

- The desktop folder/zip carries an empty `deliveries/receipts/partH-s14/` directory that git cannot store (MUSE-hosted copy lacks it); no content affected.
- Report §2 cites Architect tip `272ce09`; the live `origin/architect/engine-and-seats` tip at review time was `8ea1f195e` ("NOW: remove multisport planning (Owner, 31 Dec)") — the S16 bytes name the earlier tip; not a byte defect, citation freshness only.

---

## 3 · What is genuinely good (credit)

1. **Transport and seal hygiene are clean at the delivered bytes.** `SHA256SUMS-S16.txt` 456/456 OK; `tools/verify-package.mjs` 549 OK / 0 FAILED / 0 missing / 3 not shipped, converse clean (the "not shipped" dataset handling is a real improvement and the packaging script now checks the zip round-trip).
2. **Engine fence holds.** 430/430 engine tests at these bytes against the pin `408410477`; node 38/38; Wave B 12/12; sync-shell 13/13 with the three dataset CSVs present (and the CSVs from the architect tree match the CHECKSUMS hashes exactly).
3. **New S16 work I verified is real and green:** legends battery 20/0 with all 11 falsifiers DIED (mapping, 20-0 law, ledger, career list G11–G14); offline feature itself works at the shipped dist (`7fe0f809…`, 0 external requests).
4. **The frame-budget finding (§3.7) is a real product fix** (batched gone-odds replays, identical numbers, M38 equality law) — I did not re-run the frame-budget script or the browser batteries, so those measurements remain REPORTED.
5. **Honest scope:** §8 names what is not built (hosted share links, shorter odds wait, real-phone frame budget, tie row, two-tab saver fix, stats fold, recovery/linking) with what each waits on; the `/account/` page and contrast receipts are documented work items, not hidden claims — but their receipt verification was not re-run in this pass.

---

## 4 · What the next session must finish first (S15 bars F3/F4 + the rest)

1. **Re-run S15 F3** (dist reproducibility): fresh copy → `npm ci && npm run build && npm run distfile`; compare `dist/` asset/single hashes and fingerprint to shipped `7fe0f809…`; check whether the embedded seam-card circularity from S15 was fixed (S16's `seam-card.json` has `sealedOver 3494410f…`, `sealCount 552`, `distHash 7fe0f809…`, treeSha `3f80d337…`; REPORT §11 claims "`npm ci && npm run build && npm run distfile` reproduces dist/").
2. **Re-run S15 F4** (browser, shipped pristine dist via `vite preview`): welcome plays/auto-leaves → focus on a live control; complete 32 user picks → `[data-cinematic="recap"]` renders and leaves; no stray window listener. Look at `Cinematic.svelte` / `App.svelte` lifecycle; S16 claims D5 recap atmosphere is shown in frames.
3. **Spot-check the new claims** against their receipts/scripts: contrast receipt 616 pairs 0 holes (`scripts/contrast-receipt.mjs`), account probe 9/0 (`probe-account-page.mjs`), two-tabs probe 6/0 (`probe-two-tabs.mjs`), frame budget receipt (`receipts/frame-budget-s16.{json,md}`), shell/board/visual/slot batteries, falsifiers, anchor-check (17 anchors), spaced-path receipt.
4. **Check Claude's new work** (`origin/architect/engine-and-seats` since `272ce09`: `7b09b3bc8` merges Z.ai's S16 interface into `colors/src/ui` engine-unchanged; `8ea1f195e` removes multisport planning per Owner 31 Dec — multisport is paused until 76 Pancakes launches).
5. **Re-read the report for other overclaims** at the delivered bytes once items 1–4 are measured; then issue the full verdict.

---

## 5 · Acceptance bars for the next Z.ai drop (unchanged priority order)

1. **One final-byte close-out that includes the delivered-tree view:** tree hash over shipped bytes (dataset CSVs excluded in the hash, or the hash defined over the zip's content), close-out chain and acceptance coverage regenerated at the delivered bytes; `node scripts/check-claims.mjs` **0 RED on a fresh extract of the zip** (not only packaging phase), and REPORT's headline equals the live result.
2. **Offline claim binding:** `offline-tent` claim compares receipt `distHash` to the live dist fingerprint; receipt regenerated at the final dist; runtime offline battery in the acceptance or a fresh bound receipt; SHELL-STATUS floor and claims must never disagree.
3. **Dist reproducibility (S15 F3)** and **Cinematic lifecycle (S15 F4)** verified independently at shipped dist; update REPORT §7/§6 accordingly.
4. Then the reported S16 verification set (contrast, account, two-tabs, legends, frame budget) independently spot-checked; keep the honest §8 scope list.
5. Product-side: keep obeying the Owner's rulings (no numeric legend score, unsigned play always works, no player data in delivery, engine pin untouched); Owner waits (§9) remain defaulted, not assumed.

**Labels:** §1–§2 numeric results are VERIFIED by commands in this session; everything listed in §1 #15 and §4 is REPORTED/UNKNOWN until re-run. The tree-hash mechanism is VERIFIED by reading `check-claims.mjs`/`shell-status.mjs` and computing the delivered-tree digests; that the original `c9fdd8b3…`/`ed29cb38…` digests included the three CSVs is INFERRED from the walker (no CSV skip) + the fact the CSVs must be present for acceptance and are listed in the seal — not recomputed because the CSVs are not in the delivered tree.
