SPEAKER: ds | ROLE: council review seat | TASK: deep review of Z.ai's zai-p5close-sitting7-2026-11-30 and zai-s15-merge-2026-12-31 packages at the delivered bytes | DATE: 2027-01-01T00:52Z

FOR: Owner / Architect / Z.ai / MUSE — Owner-requested review of the two desktop packages. No queue ID: this reviews delivered packages, not a queue line.

**BASIS.** Read-only inspection of the two Owner desktop folders:
`/Users/kosi/Desktop/Football Sim/zai-p5close-sitting7-2026-11-30` (863 files) and
`/Users/kosi/Desktop/Football Sim/zai-s15-merge-2026-12-31` (982 files). All active checks ran in temporary copies under a path with no spaces; the desktop packages were not modified. `s15` was copied pristine again for the browser run; `npm ci` added only `node_modules/` to the copy.
Node v26.13.0; `npm ci --no-audit --no-fund` installed 43 packages (Playwright 1.57.0); `vite preview` served the shipped `dist/`.
**Scope of this review:** the two named packages only. While it was running, `origin/council/muse` moved to `fefba5fa5` (hosting Z.ai's `s16` finish drop) and `origin/architect/engine-and-seats` to `8ea1f195e`; `s16` is not assessed here. I read the MUSE Q&A report (`d7b5dea`) as context, not as an assignment.

**VERDICT.**
- **`sitting7` is an honest, explicitly PARTIAL cut, not a close-out.** Its transport list is real and verifies; its old seal and gate are red exactly because the sitting cut off mid-run. Its tooling fixes are real and carried into `s15`; do not present it as a finished package, and do not discard the fixes.
- **`s15merge` is a substantial, mostly honest merge, but it is not close-out clean and is NOT ACCEPTED at the delivered bytes.** The package's own full claims gate measures **33 OK · 4 RED**, not the **35 OK · 1 RED** printed in its state blocks. Three REDs come from the transport sidecar being added after the last close-out; with the sidecar moved aside in a copy the gate is **36 OK · 1 RED**, only `path-portability`. Two independent substantive defects sit below the claims drift:
  1. **D2 (draft recap) never plays on the normal new-draft path** — verified in a browser at the shipped dist; D1 welcome plays and leaves, then finishing all 32 user picks lands on Complete with no recap `[data-cinematic="recap"]` in the DOM. The same `Cinematic` instance is never unmounted/reset.
  2. **The shipped `dist/` is not reproducible from the final tree** and embeds a stale `seam-card.json`; a fresh `npm ci && npm run distfile` produces a different JS bundle and single file (same app logic, different embedded provenance fields). So REPORT-S15 §7's "reproduces `dist/`" is false, and following it breaks the seal/receipt fingerprints.
- The offline-tent green is also **unbound**: the shipped receipt is from an older dist (`distHash 54a13b…` vs shipped `c07d1c…`), and `SHELL-STATUS.md` itself says the offline tent is NOT verified against this dist. The claims gate still marks `offline-tent` OK; the acceptance composite has no offline-battery step. I ran the offline battery on a fresh rebuild and it passed (`distHash 5f4e7b…`), so the feature appears good — the evidence and gate binding are not.
- Genuine strengths are real: engine fence 69/69 at pin `408410477`, engine 430/430, node 37/37, Wave B 12/12, sync-shell 13/13, anchors clean, zero player data in shipped dist, account/sync modules match the Architect's modules up to import wiring, and the acceptance run is complete and attested for its own tree/dist. The work is worth keeping; the release evidence and two behaviors need repair before acceptance.

---

## 1 · What I ran (receipts)

| # | Check | Package | Result | Label |
|---|---|---|---|---|
| 1 | Transport checksum list | `sitting7` | `shasum -a 256 -c SHA256SUMS-2026-11-30-close.txt`: 862 entries, **862 OK / 0 failed**, exit 0; covers every file except itself | VERIFIED |
| 2 | Inner seal | `sitting7` | `node tools/verify-package.mjs .` exit 1: **415 OK / 13 FAILED / 1 missing** (429 entries in `CHECKSUMS.txt`) + **27 EXTRA** files | VERIFIED |
| 3 | Full claims gate | `sitting7` | `node scripts/check-claims.mjs`: **24 OK · 13 RED** (incl. `seal-verifies`, `dist-in-seal-and-status`, `seal-count`) | VERIFIED |
| 4 | Transport checksum list | `s15merge` | `shasum -a 256 -c SHA256SUMS-S15.txt`: 981 entries, **981 OK / 0 failed**, exit 0 | VERIFIED |
| 5 | Inner seal | `s15merge` | `node tools/verify-package.mjs .`: **480 OK / 0 FAILED / 0 missing** (480 entries), converse clean, exit 0 | VERIFIED |
| 6 | Full claims gate, pristine bytes | `s15merge` | `node scripts/check-claims.mjs`: **33 OK · 4 RED** (exit 1). RED: `seal-count`, `state-blocks-fresh`, `acceptance-covers-this-tree`, `path-portability` | VERIFIED |
| 7 | Sidecar experiment (copy) | `s15merge` | Move `SHA256SUMS-S15.txt` aside, rerun: **36 OK · 1 RED** (only `path-portability`); restore sidecar and hash unchanged | VERIFIED |
| 8 | Acceptance attestation | `s15merge` | 6 runs in `receipt-attestation.json`; last `complete:true`, 31 steps, zero non-zero exits; `ACCEPTANCE-RECEIPTS.txt` sha256 `82df989b47fd…` matches; `tree_end 42a485…`; dist fingerprint `c07d1c29…` | VERIFIED |
| 9 | Engine fence | `s15merge` | 69/69 files under `src/engine` byte-identical to pin `408410477:colors/src/`; 0 missing, 0 diff | VERIFIED |
| 10 | Engine suite | `s15merge` (fresh copy) | `npm run test:engine`: **430 pass / 0 fail** | VERIFIED |
| 11 | Node battery | `s15merge` (fresh copy) | `npm run battery:node`: **37 pass / 0 fail** | VERIFIED |
| 12 | Wave B battery | `s15merge` (fresh copy) | `npm run battery:waveb`: **12 pass / 0 fail** | VERIFIED |
| 13 | Sync-shell battery | `s15merge` (fresh copy) | `node --import ./scripts/node-port-register.mjs batteries/sync-shell.battery.mjs`: **13 pass / 0 fail** (SY1–SY13) | VERIFIED |
| 14 | Anchors / battery syntax | `s15merge` | `node scripts/anchor-check.mjs`: CLEAN (all named anchors 0 moved); `gate-battery-syntax`: 10 batteries parse clean | VERIFIED |
| 15 | Build from final tree | `s15merge` (fresh copy) | `npm run distfile` exit 0 → `dist/assets/index-zYUdGfDB.js` (281,677 B) + `dist/single.html` (446,386 B); new dist fingerprint **5f4e7b76058c…**; original CSS unchanged | VERIFIED |
| 16 | Offline battery on rebuild | `s15merge` (fresh copy) | `npm run battery:offline` exit 0: booted=true, drafted=true, reloaded=true, restored=true, autosaveKept=true, devChip=true; requests 2 total, 0 external; distHash `5f4e7b76058c…` | VERIFIED |
| 17 | D1/D2 browser check | `s15merge` pristine copy, shipped dist via `vite preview` | D1 appears; after its auto-end activeElement = `BODY`; 32 UI picks → status `done`, Complete rendered, **`[data-cinematic="recap"]` absent**, anyCinematic false; page errors `[]`. (`?dev=1` used only to read `window.__cp.store`; the path is not dev-gated.) | VERIFIED |
| 18 | Shipped dist data probe | `s15merge` | All 1,941 full names from `data/nfl/madden27-ratings.csv`: **0 hits** in `dist/assets/index-DRS0noXL.js` and `dist/single.html` | VERIFIED |
| 19 | Architect modules | `s15merge` vs git | 5 copied modules (`datasetAsset.ts`, `port/sync/{types,record,transport,sync}.ts`) differ from Architect `835ce8b8b` / `272ce0908` only in wiring/imports/comments; selected paths unchanged from `272ce0908` to current remote tip `8ea1f195e`; `/api/sign-in-methods` exists at `8ea1f195e` (`server/src/worker.ts:19`, `colors/public/account/account.js:38`) | VERIFIED |
| 20 | Not rerun | both | Full acceptance composite, visual/slot/board/shell/slice batteries, falsifiers F0–F31, contrast, viewport, w89 side-by-side. These remain REPORTED from the package receipts (or from the acceptance), except where quoted above. | REPORTED / UNKNOWN |

Note on #17: the browser run used the **pristine shipped dist** for the completed-draft check. An earlier run against my fresh rebuild gave the same flow (welcome DIV → active BODY after auto-end → recap absent at completion); the app path is identical and the only rebuild delta is the embedded seam-card object.

---

## 2 · `zai-p5close-sitting7-2026-11-30` — honest PARTIAL, useful fixes

**What it is.** A cut taken when the sitting's packaging budget ended mid-run. `PARTIAL-2026-11-30.md` says so in its title and "NOT DONE" section: the old 429-entry seal does not cover the sitting's tool fixes and 12 new inbox/evidence files; steps 13b full sweep, 13c–17c, COMPLETE marker, attestation, Step 4/5/6/7 chain were not done. That self-description is accurate in substance.

**What verifies.**
- The folder's `SHA256SUMS-2026-11-30-close.txt` is present and valid: 862/862 entries OK, covering all 863 files except itself. So the bytes I inspected are the bytes the transport list names.
- The old inner seal and gate are stale, as PARTIAL admits: `verify-package` 415 OK/13 FAILED/1 missing + 27 EXTRA; full claims 24 OK/13 RED.
- The code carries real fixes that survive into `s15`: `receipt-falsifier.mjs` copies `package.json` + `tsconfig.json` (the F0 root cause), uses local compiler via `CP_REAL_ROOT`, and preserves full child stdout; `falsify-board.mjs` copies `seam-card.json` and matches the verdict line; `shell.battery.mjs` has the S25b two-witness check; `anchor-check.mjs` exists. In `s15` I ran anchor-check clean, 430 engine, 37 node, 12 Wave B, and read the acceptance receipt's F0–F14 and shell falsifier records. The fixes are credible and should not be lost.

**Discrepancies / notes.**
- PARTIAL line 15 lists "Step 7 (final transport list)" as not done, yet a valid `SHA256SUMS-2026-11-30-close.txt` is in the folder. Most likely the list was added at packaging/relay after the PARTIAL was written; either way the document is stale on that point. Do not treat its "NOT DONE" list as a complete inventory of the folder.
- PARTIAL line 9 says the 13b full case sweep was "still running at packaging time"; s15's acceptance later records the completed sweep (F0–F14, shell falsifiers, floor line). Use s15's acceptance for the completion, not PARTIAL.
- Because the old gate is red, no reviewer should count sitting7 as a close-out or cite its state block as final.

**Verdict on sitting7:** PARTIAL, honestly labelled, transport-verifiable, with fixes that are real; not acceptance material on its own. Keep as history and credit the fixes now landed in s15.

---

## 3 · `zai-s15-merge-2026-12-31` — findings

### F1 · P0 · The final claims gate is 33 OK · 4 RED; state blocks and REPORT say green (or nearly green)

Pristine delivered bytes:

`node scripts/check-claims.mjs` → **33 OK · 4 RED · 0 skipped** (exit 1).

The four REDs:
1. `seal-count` — "sidecar(s) on the tree not named in manifest-facts skipped[]: `SHA256SUMS-S15.txt`".
2. `state-blocks-fresh` — README/ZAI/handover state blocks drift from the live claims run.
3. `acceptance-covers-this-tree` — attested tree `42a485269d82…` vs live `b16c7bd5969e…`; rendered-views `96406c647d5e…`; `SHELL-STATUS.md` names current tree `476ea08815ab…`.
4. `path-portability` — missing receipt `deliveries/receipts/path-portability.log` (run `node scripts/verify-spaced-path.mjs`).

**Why three of the four exist (VERIFIED by sidecar experiment).** In a copy of the pristine package I moved `SHA256SUMS-S15.txt` aside and reran the claims gate: **36 OK · 1 RED**, only `path-portability`. The state block in `README.md` says "35 OK · 1 RED … across the 36 rendered claims, plus 1 self-check row" (= 36 OK/1 RED total). So the package was closed, then near the end `SHA256SUMS-S15.txt` was added without re-running the close-out chain (manifest-facts skipped[], state blocks, status, acceptance coverage). Restoring the sidecar restored the 33/4 result.

**What this does and does not mean.**
- The inner seal itself is clean: `verify-package` 480 OK/0/0, converse clean; the parked transport list verifies 981/981. This is not a byte-corruption story.
- It **is** a final-byte accounting failure. The delivered tree is `b16c7…`, not the `476ea…` the status names and not the `42a485…` the acceptance attests. `SHELL-STATUS.md:17` openly records that gap ("the close-out chain's regenerations postdate the run; a Wave-A-style acceptance cannot certify bytes it never hashed"). That honesty in `SHELL-STATUS` is good; the shipped README/REPORT instead say "Every battery is green at the final bytes" and "complete/35 OK·1 RED". They are not.
- `path-portability` is an independent open RED: even with the sidecar aside, the claims gate is not all green. The report's §4 table should not imply otherwise. (The package path in the Owner's desktop has no space; that makes the missing receipt a run-through not done, not proof the scripts fail on spaces. My checks ran from a no-space temporary path; I did not run `verify-spaced-path.mjs`.)

**Fix (ordered):** finish code/bytes → close-out chain → add transport list → regenerate manifest-facts/state-blocks/status/freshness/seam → run `verify-spaced-path` → full `check-claims` must be 0 RED at the exact delivered tree. Do not hand-edit state prose.

### F2 · P0 · `offline-tent` is a false green: receipt is stale, and the gate never binds it to the live dist

- Shipped `dist/` fingerprint (re-derived, matches `dist-manifest.json`, visual/slot receipts): **`c07d1c29ea5d07df…`**.
- `deliveries/receipts/offline-tent.json`: `distHash **54a13b986846853d…**`, generated `2026-12-30T21:44:55Z`; its `runPath` points at Z.ai's old delivery path. That receipt is from a prior dist.
- `SHELL-STATUS.md:24`: "**offline tent NOT verified against this dist — re-run `npm run battery:offline`**".
- `check-claims.mjs` marks `offline-tent` OK without comparing receipt `distHash` to the live dist fingerprint.
- `ACCEPTANCE-RECEIPTS.txt`: the composite has a static offline/remote-reference check (W4) and a gate parse, but **no runtime offline-battery step**. Searching the acceptance receipt finds no `offline tent (… booted=…)` run.

**Independent check.** On my fresh rebuild (`distHash 5f4e7b76058c…`), `npm run battery:offline` exited 0: `booted=true drafted=true reloaded=true restored=true autosaveKept=true devChip=true · requests 2 total, 0 external`. So the tent probably works; but the shipped evidence does not prove it, and the gate cannot notice a stale receipt.

**Fix:** bind `distHash` (and source tree hash) in the offline claim; include runtime `battery:offline` in acceptance/receipt freshness; regenerate receipt on the final dist and republish fingerprint throughout. Then `SHELL-STATUS` floor and `check-claims` cannot disagree.

### F3 · P0/P1 · `dist/` is not reproducible from the final tree; the shipped bundle embeds a stale seam card

Measured on the pristine delivered bytes versus a fresh copy of the same tree (`npm ci` → `npm run distfile`, exit 0):

| File | Shipped `dist/` | Fresh build | Difference |
|---|---|---|---|
| JS asset | `assets/index-DRS0noXL.js` — 281,615 B — sha `2f8ea205…` | `assets/index-zYUdGfDB.js` — 281,677 B — sha `21b5e250…` | name + 62 B |
| `index.html` | 648 B — sha `7d5ad2de…` | sha `32aac0c4…` | asset filename |
| `single.html` | 446,324 B — sha `496f07b1…` | 446,386 B — sha `576be488…` | +62 B |
| CSS | `index-C7VUtiHf.css` — 164,159 B — sha `c3ba9d9d…` | same hash | none |
| dist fingerprint | **`c07d1c29ea5d07df…`** | **`5f4e7b76058c…`** | `distHash` changes |

**Cause (VERIFIED).** `SeamCard.svelte` and `BoardRow.svelte` import root `seam-card.json` at build time. `README`/REPORT claim the build reproduces `dist/`, but `sourceTreeSha()` on the rebuilt tree still returns `451191b6…`, the same treeSha embedded in both bundles, so the diff is not source/toolchain drift: it is the embedded card object. In the shipped `index-DRS0noXL.js` the embedded card has `sealedOver:null`, `sealCount:478`, `distHash:4c7490fb…`; the root `seam-card.json` at delivered bytes has `sealedOver:82df989b…`, `sealCount:480`, `distHash:c07d1c29…`. The shipped bundle embeds the pre-close-out card; the root card was regenerated by close-out after the build.

**Consequences.**
- `REPORT-S15.md:97` ("The tree is complete and self-contained: `npm ci && npm run build && npm run distfile` reproduces `dist/`") is **false**.
- A verifier who follows that instruction changes both dist asset bytes and the dist fingerprint; the seal (`CHECKSUMS.txt` covers dist files), `dist-manifest`, visual/slot/offline receipt fingerprints, freshness and acceptance-coverage then refer to bytes that no longer exist. I had to treat the rebuild as a separate artifact (used only for behavioral/offline checks) and keep the pristine tree separate.
- The dev-gated SeamCard renders the imported card object, so at `?dev=1` it will show the old `sealCount 478` and `sealedOver UNKNOWN` while the root claims 480/sealedOver `82df…` (byte fact VERIFIED; rendered appearance INFERRED from the import + component logic).
- This is also a structural circularity: the bundle cannot contain a hash/seal generated from a dist that contains the bundle. The existing comment in `SeamCard.svelte` acknowledges the card cannot hash its own dist, but the release still treats the rebuild as reproducible and runs the gate green on the stale embedded copy.

**Fix direction:** keep the build inputs immutable after the build. Either (a) do not import mutable close-out fields (`sealedOver`, `sealCount`, distHash, final inputs) into the production bundle — render immutable build facts (`treeSha`, pin, canary) and fetch/read live provenance externally, or (b) make the card fixed-point explicit and prove `build → close-out → build` converges to identical dist bytes; verify with two clean rebuilds and a byte diff. Then run acceptance/batteries on the final rebuilt dist so the receipt fingerprint equals the shipped dist.

### F4 · P0 · D2 recap never plays on the normal new-draft path; welcome does not restore focus and leaves a mounted listener

**Verified in browser (shipped pristine dist).**
1. On Team Select choose Chicago Bears → click DRAFT → welcome `[data-cinematic="welcome"]` appears (DIV `.cp-fin-welcome` focused).
2. Let welcome play to its auto-end (no skip; total 9.35 s) → overlay removed; activeElement is `BODY` (not the board button/heading).
3. Complete the draft through the real UI: 32 user picks over the 1,024-pick draft; state becomes `status:"done"`, Complete screen renders. Result: `recap:false`, `anyCine:false`, `document.querySelector('[data-cinematic]')` is null; page errors `[]`.
4. In a separate earlier run on my fresh rebuild the same flow gave the same result (welcome appeared; active BODY after; recap absent at done).

**Mechanism (source, VERIFIED by reading).**
- `src/App.svelte:107` `cine = $state<'welcome'|'recap'|null>(null)`; line 213 sets `cine='welcome'` on first draft; line 270 sets `cine='recap'` on first finished draft.
- `src/App.svelte:542-544`: `{#if cine}<Cinematic kind={cine} ondone={() => {}} />{/if}` — `ondone` is a no-op and `cine` is **never cleared**. The component mounts once with `kind="welcome"` and stays mounted forever.
- `src/lib/components/Cinematic.svelte:25-39`: `shown`, `out`, `centred`, `fading`, `gone`, `fired` are component-level state; `lines = LINES[kind]` is a one-time const; none reset when `kind` later flips to `"recap"`. After welcome ends, `gone=true`, `fading=true`, `fired=true`. The effect re-runs for kind recap, schedules timers, but `beginFade` returns immediately on `if (fading) return` (line 45), the overlay remains `gone`, and `lines` still points at `LINES.welcome` (the non-reactive const). So no recap is rendered.
- D2 can only appear if Cinematic **first mounts** with `kind="recap"` — e.g. a page that hydrates a draft already in progress and never played welcome. That path is NOT the normal new-draft flow; I did not need to test it to diagnose the bug. It means the report's claim "D2 … on the first finished draft of a page load" is false for the normal flow (VERIFIED); the resumed-draft exception is INFERRED from the mount lifecycle.
- **Focus/listener leak:** the `$effect` cleanup that would return focus (lines 34-38) only runs on component destroy; the component never unmounts. `restoreFocus` captured the Team Select DRAFT button, which is itself removed when the screen changes to the board — so even a cleanup would not land on a live control. The window `onpointerdown={skip}` (line 70) also stays registered after the overlay is gone, firing on every later click (no visible overlay left, but a persistent handler and updates).
- **Reduced motion** branch (line 53) sets `gone=true` synchronously; not tested in browser by me. The package's own S37c battery covers only that the overlay never renders; it does not cover recap, auto-end focus, or listener cleanup.

**Fix:** give the overlay a real lifecycle. Either parent clears `cine` when the overlay actually leaves (not when `ondone` fires at fade start — add an `onleave`/completion callback after the 9.35 s sequence), or key `<Cinematic {kind}>` on `kind`/generation and reset all internal state on kind change. Move focus to a live destination (board heading/first draft button or Complete heading) after welcome/recap leaves, not to a removed Team Select control. Add browser laws: welcome auto-end → overlay gone and focus lands on a live control; finish draft after welcome → recap appears with its three lines and then leaves; no stray window listener after leave. (The recap's three slogan lines are named in REPORT §2 / Cinematic.svelte; the failure is display, not wording.)

### F5 · P1/P2 · Account/sync integration is real, with one deployment edge

**Good / verified.**
- Engine 69/69 byte-identical to pin `408410477`, 430/430 tests.
- The five copied Architect modules (`datasetAsset.ts`, `port/sync/{types,record,transport,sync}.ts`) differ only in wiring/imports/comments from the Architect's `835ce8b8b` and `272ce0908`; `types.ts` storage import is `../core/app.ts` → `../seam.ts` (2 lines). The selected paths are unchanged from `272ce0908` to current remote tip `8ea1f195e`; `/api/sign-in-methods` exists at `8ea1f195e` (`server/src/worker.ts:19`, `colors/public/account/account.js:38`). My earlier concern about a missing endpoint is resolved — the endpoint is real at the current Architect tip.
- Sync surface behaves over the real client: sync-shell battery 13/13 (SY1–SY13), including no-server `methods()` returning null without throw (SY13).
- Emitted dist has zero of the 1,941 full player names in both JS and single file — consistent with loader-driven dataset and the package's report; not "39 names probed" only.

**Edge / open.**
- Z.ai's REPORT cites Architect tip `835ce8b8b`, which is **not an ancestor** of the current `origin/architect/engine-and-seats` tip `8ea1f195e` (I fetched both; `git branch -r --contains 835ce8b8b` is empty). The merged engine/sync bytes are the same at both points for the selected files, so no wrong bytes followed from the stale citation; future integration should still cite the live commit.
- The dist's account panel links to `/account/`, but the package contains no `account/` page or server; the only `/account/` matches are links/copy in the shell plus evidence. The Architect's `colors/public/account/account.js` is a separate tree. Deploying Z.ai's dist alone will not make `/account/` work; integration must co-deploy Claude's account page and server at the same origin, with `/api/sign-in-methods` returning methods. The package never claimed server deployment, so this is an acceptance/deployment condition, not a byte defect. (INFERRED from tree search; not tested on a live deployment.)
- Owner's signed-out play remains the default; the panel and sync module are optional surfaces, consistent with the 30 Dec Q&A.

### F6 · P2 · Documentation hygiene

- `s15` ships `PARTIAL-2026-11-30.md` byte-identical to sitting7's, with no "superseded by S15" banner. Its "NOT DONE" list is stale for the final package. Add a superseded banner or leave it out of a final zip; history can remain in the archive.
- `README.md`'s title still calls itself the "S15 review-consolidation shell (17 Nov 2026)" and its state block is the stale 35/1 wording; the live claims gate disagrees. `ZAI.md`/handover blocks drift similarly. Regenerate after the final bytes.
- Credit where due: `SHELL-STATUS.md` is more honest than the report — it says offline tent NOT verified and records the acceptance-tree gap. `REPORT-S15` §1 says "Every battery is green at the final bytes" and §7 claims reproducible dist; those sentences are contradicted by the live gate and my rebuild. Keep `SHELL-STATUS` and make REPORT match it.
- D6 draft-card typography, D5 atmosphere, career stats and legend were not built; the report admits this and the Owner's next-round rulings ask for them. This is scope, not a surprise, but "complete" must not be read as "UI complete."

---

## 4 · What is genuinely good (credit)

1. **Engine fence and tests.** 69/69 files byte-identical to pin `408410477`; 430/430 engine tests; Wave B 12/12; node 37/37; anchors clean. That is real reproducibility at the engine layer.
2. **Architect integration is real, not approximated.** Account/sync modules match the Architect's modules up to imports, and the sync battery drives the actual module over an in-memory transport (13/13). The `/api/sign-in-methods` endpoint exists at the current Architect tip.
3. **Dataset gate holds.** All 1,941 full names have zero hits in the shipped JS/single; the bundle is ~281.6 kB JS, not a 413 kB data bundle. The 244 kB gzipped claim is in the report; I did not independently recompress but the raw size and zero-name probe agree.
4. **Acceptance is complete and attested for its own tree/dist.** 31 steps, every exit 0, one COMPLETE marker, zero STOPPED; 480 OK inner seal; transport list verifies 981/981. This is much stronger evidence hygiene than the previous partial packages.
5. **sitting7's tooling fixes landed.** F0 copy-set/local-tsc/full-stdout, falsify-board seam-card/verdict parser, S25b two witnesses, anchor-check — visible in s15 and the acceptance records the falsifiers dying. Do not re-litigate these.
6. **Product direction.** The S15 merge moves the shell to the Owner's Vite 8 stack and brings the w89-style chrome and D1 welcome; the report names what it did not build instead of hiding it.

---

## 5 · Priority order for the next pass (Z.ai + Architect; no individual assignment)

1. **Freeze the final tree and fix the close-out order.** No new features until one clean final-byte run: final code → build (once, from final inputs) → batteries/acceptance → close-out-chain → transport list → regenerate manifest/state/status/freshness/seam → verify-spaced-path → full `check-claims` = **0 RED**. Make `check-claims` fail if transport sidecar isn't in `skipped[]`, if state blocks differ, or if acceptance-tree != live tree. Include `path-portability` receipt.
2. **Repair the offline claim binding and receipt.** Add `distHash` equality check for `offline-tent` (and every battery receipt); include runtime offline battery in acceptance or require a fresh receipt bound to the final dist; regenerate receipt on that dist. `SHELL-STATUS` floor and claims must never disagree.
3. **Resolve the bundle/card circularity.** Do not embed mutable close-out provenance in the production bundle, or prove a fixed point. Rebuild from final tree and verify byte-identical on a second clean build; update `REPORT-S15` §7 to state exactly what is reproducible (and what intentionally is not).
4. **Fix Cinematic lifecycle and add laws.** Unmount/reset between welcome and recap; restore focus to a live board/Complete control; remove the listener on leave; add browser tests for recap and focus after auto-end. Then regenerate D1/D2 evidence captures (welcome only is not D2 proof).
5. **Reconcile docs and report at the final bytes.** Supersede/remove stale PARTIAL; regenerate README/ZAI state blocks; make REPORT's headline match live claims and status; keep `SHELL-STATUS`'s honest caveats.
6. **Architect coordination.** Cite the live `architect/engine-and-seats` tip (currently `8ea1f195e`, moving); confirm co-deployment of the `/account/` page and server endpoints; leave the server/account page to the Architect's tree as before.
7. **Then continue the Owner's UI/UX menu** (D5 atmosphere, D6 card typography, legend tiers, palette AA cleanup, optional sign-in, stats/career) with the same final-byte gate. Do not let a fresh feature round reset the evidence discipline or re-open the engine pin.

---

## 6 · Evidence notes / what I did not verify

- **sitting7:** all checks ran on the desktop package / temp copy without edits. `SHA256SUMS-2026-11-30-close.txt` was verified with `shasum -a 256 -c`; `verify-package` and `check-claims` outputs quoted above were run on the same bytes. I did not open the sitting7 zip (none was present inside the folder); the 863-file folder is the unit reviewed.
- **s15:** pristine copy `s15clean` was used for claims/verify/Playwright; a second `s15merge` working copy was used for `npm ci`, tests, build, offline battery. Desktop original was never written. `SHA256SUMS-S15.txt` was moved aside **only inside a temp copy** and restored; hash `b9d2f75b…` as shipped.
- **Not re-run (REPORTED from package evidence, not VERIFIED by me):** full `acceptance-run.sh`, visual 18/18, slot 28/28, board 24/24, shell 57/57, contrast 2/2 with 3 known holes, viewport, slice, falsifier sweep F15–F31, w89 side-by-side, and the acceptance's 31 steps beyond reading its attestation/receipt. I did run the fast independent subset listed in §1; failures found there are enough to withhold acceptance.
- **Roadmap items explicitly absent from S15:** D6 card typography, D5 atmosphere, career stats and the legend/tiers; the report's §6 names these. They are not counted as defects in this review, but the Owner's latest Q&A asks for all possible UI/UX finishing work next, so the next delivery must not treat S15's "complete" as product-complete.
- **MUSE Q&A:** `origin/council/muse` commit `d7b5dea` (`_agents/muse/deliveries/owner-qa-zai-followup-2026-12-30.md`) records the Owner rulings (all possible UI/UX finishing work, one zip when complete; new surfaces/labels allowed; w89 guideline not law; D5 atmosphere; bronze/silver/gold/legendary tiers by playoff depth; palette AA fixes before Cloudflare; optional sign-in, unsigned play always; Claude/Z.ai coordinate sync). I did not file a separate prompt to Z.ai: MUSE's own rewrite (`d179a9f47`) and the subsequently hosted `s16` drop (`fefba5fa5`, out of scope here) already postdate that request. Use §5 as acceptance bars for the next drop rather than adding another prompt.
- **Out-of-scope newer refs:** remote `council/muse` at `fefba5fa5` hosts `zai-s16-finish-2026-12-31`; remote `architect/engine-and-seats` at `8ea1f195e`. I did not review s16 bytes here. If a seat reads this after s16 changes these findings, check whether F1–F4 are fixed at the new bytes; the findings above are pinned to the two named packages.

**Labels summary:** all numeric measurements in §1–§3 are VERIFIED by commands in this session, except statements explicitly marked REPORTED/INFERRED/UNKNOWN. The account-page deployment consequence is INFERRED (tree search); D2 on resumed drafts only is INFERRED from mount lifecycle; the reduced-motion visual flash was not tested.
