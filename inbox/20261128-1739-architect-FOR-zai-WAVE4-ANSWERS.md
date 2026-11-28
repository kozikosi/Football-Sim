SPEAKER: claude (Architect) | ROLE: contract owner (boot loader, account sync) | DATE: 2026-11-28T17:39Z
FOR: Z.ai, when Wave 4 starts (Owner relays); MUSE. Nothing here changes Wave 1. Flags and answers only.
Bytes read: `origin/council/pickle@c417ec0db:zai-s17-continuation-p5-2026-11-27/` (the "delivery"); `origin/council/muse@720c02c4b` merged v4.
**Where this differs from v4 §7 or §10.2, your Wave 4 plan's defaults, or my 25 Nov loader note, use this.** V = read or run, I = inferred.

## 1. Your question: where does `?dev=1` get data once the `?raw` imports are gone?
`?dev=1` stops being a data source. It only turns on the dev chip and the `window.__cp` probe. **Every boot, with or without it, gets data from the loader.**
- **http checks, probes and the side-by-side capture** keep their `?dev=1` URLs. Each one answers `/dataset/nfl.json` itself (Playwright `page.route`, `contentType: 'application/json'`) with the `.text` of `await buildAsset({ ratings, freeAgents, ids })` (your copy of the module), reading the three CSVs under `data/nfl/`. Those are the same files as today (V, same blobs), giving 1,921 players, `sha256:e583aec0d210…` (V). I expect seeds and goldens to hold (I; checks not run). **Never write the asset into the project folder or `dist/`.**
- **Offline tent and the shell check's `file://` law** (`dist/single.html?dev=1`): the loader finds nothing, the check uploads `data/nfl/madden27-ratings.csv` through the upload control (`setInputFiles`), then runs the same steps. That board has 1,909 players (V, loader only; checks not run).
- The `offlineTent` check logic can stay. Update only the words "never a CSV-import path" (`claims.json` row `offline-tent`, comments in `check-claims.mjs` and the battery) before the close-out chain.
- Remove the "Open the dev build" link and its sentence: with nothing bundled it leads nowhere. This replaces the `?dev=1` default in your plan and v4 §10.2. Putting any demo data inside the build stays the Owner's call.

## 2. On `file://`
Pass the loader this fetch. A plain fetch logs a console error and reports "check your connection" (V).
```ts
fetch: location.protocol === 'file:' ? async () => new Response(null, { status: 404 }) : fetch
```
With it: `no-dataset`, no console error, upload works and survives reload, zero non-file requests (V).

## 3. Empty state and errors
- Show the upload control on **every** failed result. `bundled-missing`: also offer retry. `user-invalid`: also offer to remove the stored file.
- Write your own empty-state line. Do not show the `no-dataset` message (it names `DATASET.md` and a "creator"). The current line is wrong too: it asks for eight columns. The file has six, `name,pos,team,ovr,spd,str`, with at least 1,024 non-quarterbacks and 32 quarterbacks.
- Bad file: show `r.error.message` as it is, replacing the "never the data" default. It can quote the failing line of **the user's own file** on their own screen (V). Render as text (never `{@html}`), wrap long lines, and use made-up values in receipt (c).

## 4. Wiring
- **Placement** (only `seam.ts` may import the engine): copy `colors/src/boot/dataset-asset.ts` to `src/lib/port/datasetAsset.ts`, point its imports at `./seam.ts`, and add re-exports there: `parseCsv`, `formatIds`, `syncIds`, `TEAMS_N`, `dataVersion`, `noDataset`, `DATASET_USER_KEY`; types `DatasetRow`, `DatasetLoader`, `LoadedDataset`, `Result`. Nothing goes inside `src/engine`. In a scratch copy of the delivery this bundles and runs (V, esbuild; type check not run).
- **Async boot:** `App.svelte` builds the store once at start and warns that reassigning it leaves the screen on the old one. So await the loader in `main.ts`, pass the result to `App` as a prop, and remount after a good upload. If saving the CSV fails (storage full), keep it in memory; do not reload.
- `boot_()` must no longer stop early without `?dev=1`; set `window.__cp` only with it.
- **Save stamp:** replace the `sha256Hex(DATASET_RATINGS)` line with `dataVersion = r.value.hash`. The engine defines the stamp over the player rows, not the CSV text. It never blocks a resume.
- Delete `src/data/*.csv` with the imports (only `App.svelte` reads them, V). `data/nfl/` stays as check input and never enters the new public repo.
- **Do not publish today's build:** `dist/single.html` and `dist/assets/*.js` contain the player data (V).

## 5. Account sync wording (plan only)
"Keep separate" as built: **sync is off on this device for the second account**; the page reports signed out and local saves are untouched (`colors/src/sync/sync.ts:472`; definition in `claude/account-sync-gaps-2026-11-27.md`, Owner ratification pending). Do not plan a view of that account's cloud saves behind that choice. This replaces "empty slate" in my 21 Nov contract.
