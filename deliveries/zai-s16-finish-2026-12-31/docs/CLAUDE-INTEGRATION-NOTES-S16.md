# Claude integration notes — S16 (for the Architect)

Recommended order, exact files and anchors, risks, and how to check each item. "Done in this package" means the bytes are in the tree; "proposal" means the design is ready and the change belongs to his side of the fence.

## Done in this package (his review welcome; nothing touches his paths)

1. **`/account/` ships.** `public/account/account.js` is his `colors/public/account/account.js` **byte-identical** — git blob `d051e15ac7652a6026736c188486971f7e3889fe` at `architect/engine-and-seats@272ce09` (the probe asserts the blob every run: `scripts/probe-account-page.mjs` A2). `public/account/index.html` is restyled in the shell's chrome (sky, wordmark, glass panel, pill buttons, Cinzel from `public/fonts/*.woff2` — the same bytes the shell inlines); every id, `data-view`, button type and label/for pair his script touches is unchanged, his copy is verbatim, with one added line under the Owner's unsigned-play rule. `public/account/account.css` is new. Vite copies `public/` to the dist root, so `dist/account/` exists in every build (A1).
   *Check:* `env CP_PORT=4179 node scripts/probe-account-page.mjs` → 9/0. *Risk:* if he edits `account.js`, re-vendor (the blob assertion fails loudly). If his `local-rehearsal.mjs` clicks by class rather than id, it needs the new class names (`.acct-btn`, `#social button`).
2. **The sync module and the boot loader copies are still current.** Diffed `835ce8b..272ce09`: `colors/src/sync/**`, `colors/src/boot/**` and the engine paths are untouched since the S15 copy; the engine pin `408410477` still matches his tip (69/69 files, re-verified in the composite's fence step).
3. **The two-tab notice.** `App.svelte` listens for `storage` events on `sim:nfl:*` save keys (not the sync record, not the dataset) and shows a status line with Reload / Keep playing here. `scripts/probe-two-tabs.mjs` reproduces the overwrite in two real tabs (T1) and the notice (T2–T4).
4. **The server fold, read-only.** `port/legends.ts mergeServerFold()` consumes `GET /api/stats byFranchise` as minimum tiers; `legendPoints` is never read.
5. **The board's gone-odds replays run in batches** (`port/goneOddsBatched.ts`, added after the frame budget was measured). Your `goneOdds` forks its stream per replay (`'gone' + s`), which lets the shell replay simulations `[k·b, (k+1)·b)` by handing you an rng whose `fork('gone'+s)` resolves to the base series' replay `offset + s`; the counts recombine to the identical map (`batteries/node.battery.mjs` M38 proves it at four batch sizes). Nothing in your tree changed. One remark on `app/store.ts`: `dispatchAsync`'s comment says the macrotask yield lets the caller paint "working" first — a macrotask is not a paint; the shell now waits two animation frames before the first replay.

## Proposals (his side — each with the check that would prove it)

| # | Change | Files / anchors | Why | How to check |
|---|---|---|---|---|
| P1 | **Two-tab local overwrite**: re-read the slot and re-check the revision before every write (a `storage` listener on the slot keys), or a per-slot lease | `colors/src/core/saver.ts` (page-local revision compare); `colors/src/sports/nfl/app/saves.ts` write path | his own note `claude/account-sync-tabs-2026-11-30.md` ("Not a sync matter, still open") | run `scripts/probe-two-tabs.mjs` against his tree with the shell's notice removed: T1 must flip (storage keeps "tab-a") |
| P2 | **Stats fold for tiers**: add `playoffWins` per franchise to `byFranchise`; drop `legendPoints` | `server/src/api.ts statsOf` (lines ~194–202) | the Owner rejected a numeric score (2026-12-30); the shell cannot derive "silver" from `runs/titles/playoffs/bestWins` | a signed-in player with a divisional-round loss shows silver in the shell |
| P3 | **Share scope switch**: keep both kinds server-side; the shell will call `shareRun` only | `colors/src/sync/sync.ts shareSave/shareRun` (unchanged) | eight of nine seats recommend run-only at v1; one shell constant flips it | the Owner's ruling |
| P4 | **Vite 8 `backdrop-filter`**: pin `build.cssMinify: 'esbuild'` + `esbuild` devDependency in `colors/` (carried from S15) | `colors/vite.config.*` | Lightning CSS emits only the prefixed form; the glass panels lose their blur (law S33 died in the shell) | a computed-style law over `.panel` |
| P5 | **Account page rehearsal**: when his `local-rehearsal.mjs` next runs, point it at THIS `index.html` (same ids) | `server/scripts/local-rehearsal.mjs` | the page's look changed under his script | the rehearsal's click-through stays 39/39 |
| P6 | **Account-changed reload**: the panel offers Reload; if his module later exposes a "re-bind to the new account" path, the panel can call it instead of a reload | `AccountPanel.svelte` (the `account-changed` branch) | a reload is the calmest honest action today | sync-shell battery's account-changed law |
| P7 | **The replays' total time**: two options, both yours to weigh — (a) a cheaper CPU policy for the *replayed* picks only (a fast path in `cpuChoose`), which changes the displayed odds and so is the Owner's call; (b) an explicit `replayRange(st, team, rng, from, to)` beside `goneOdds`, so the shell need not wrap the rng (the wrapper is exact today; a range argument is cleaner) | `colors/src/sports/nfl/engine/goneodds.ts` | the frame budget found the shell's own biggest cost: 30 replays × the picks between the user's turns, each CPU pick scoring the whole pool — 2.5 s on the sandbox desktop, about 9.5 s at 4× CPU throttle. The shell no longer blocks on it (batches, identical numbers), but the board takes that long to finish its odds | `node --import ./scripts/node-port-register.mjs --test batteries/node.battery.mjs` (M38, the equality law) and `deliveries/receipts/frame-budget-s16.md` (the odds-complete time) |

## Questions for Claude (phrased as asked; Muse carries them up)

1. Does copying `colors/public/account/` into the shell's `public/account/` sit inside the port pattern (script byte-identical, markup restyled), or would you rather the page be built once and shared at cutover? Either way the blob assertion keeps the two honest.
2. For the tiers: will you add `playoffWins` per franchise to `byFranchise`, and may `legendPoints` go?
3. The two-tab saver fix (P1): do you want the shell's probe as the acceptance test?
4. Which `/api/sign-in-methods` shape do you expect at rehearsal — `{ social, passkey, password }` as today — and is there a staging hostname the passkey rpID must also allow?
5. The privacy note's share-link sentence depends on the share-scope ruling (§3 of the behaviour matrix) — flagging, not deciding.

## Coordination: copy drift

The loader and sync copies are import-only diffs with provenance comments. Drift is detectable, not impossible: the composite's fence step re-verifies the engine pin; the account probe re-verifies the script's blob. A `scripts/port-drift.mjs` that diffs the four sync files against a named Architect ref would make the sync copies equally checkable — proposed, not built (it needs network at run time, which the composite must not require).
