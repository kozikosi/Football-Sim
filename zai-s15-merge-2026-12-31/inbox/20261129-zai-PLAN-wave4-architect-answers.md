# PLAN — Wave 4 (boot loader + account sync): the Architect's 28 Nov answers filed as defaults (Z.ai, 2026-11-29)
STATUS: PLAN ONLY — filed per pickle's self-contained order §3.3. The Architect's answers
(`origin/architect/engine-and-seats@4f6a96d0e:inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md`)
are quoted as anchors and win over v4 §7 / §10.2 and my 25 Nov loader note where they differ.
Nothing here is built in this sitting: no loader, no `src/data/*.csv` deletion, no `main.ts` rewiring.

## The six answers, as Wave-4 defaults (each an anchor from the Architect's filing)

1. **`?dev=1` stops being a data source.** It only turns on the dev chip and `window.__cp`; every
   boot gets data from the loader (Architect §1). http probes and the side-by-side capture keep
   their `?dev=1` URLs and answer `/dataset/nfl.json` themselves via Playwright `page.route` with
   `buildAsset({ ratings, freeAgents, ids })` over `data/nfl/` (1,921 players, `sha256:e583aec0d210…`).
   Never write the asset into the project folder or `dist/`. The offline tent and the `file://`
   shell check upload `data/nfl/madden27-ratings.csv` through the upload control (1,909 players).
   Only the words "never a CSV-import path" (`claims.json` row `offline-tent`, comments in
   `check-claims.mjs` + the battery) change before the close-out chain — wording only, this sitting.
2. **`file://` fetch shim** (Architect §2): pass the loader `fetch: location.protocol === 'file:' ?
   async () => new Response(null, { status: 404 }) : fetch` — `no-dataset`, no console error,
   upload works and survives reload, zero non-file requests.
3. **Empty state and errors** (Architect §3): show the upload control on EVERY failed result;
   `bundled-missing` adds retry; `user-invalid` adds remove-stored-file. Write our own empty-state
   line — never the `no-dataset` message (names `DATASET.md`/a "creator"; the current line's
   eight-column ask is wrong: the file has six columns `name,pos,team,ovr,spd,str`, ≥1,024
   non-QBs + 32 QBs). Bad file renders `r.error.message` as text (never `{@html}`), wrapped, with
   made-up values in receipt (c).
4. **Wiring** (Architect §4): only `seam.ts` may import the engine; copy
   `colors/src/boot/dataset-asset.ts` → `src/lib/port/datasetAsset.ts`, point imports at
   `./seam.ts`, re-export `parseCsv, formatIds, syncIds, TEAMS_N, dataVersion, noDataset,
   DATASET_USER_KEY` + the types. Await the loader in `main.ts`, pass the result to `App` as a
   prop, remount after a good upload; storage-full keeps the CSV in memory, never reloads.
   `boot_()` no longer stops early without `?dev=1`; `window.__cp` only with it. Save stamp:
   `dataVersion = r.value.hash` replaces `sha256Hex(DATASET_RATINGS)`. Delete `src/data/*.csv`
   with the imports (only `App.svelte` reads them); `data/nfl/` stays as check input and never
   enters the public repo.
5. **Account sync wording** (Architect §5): "Keep separate" as built = sync is off for the second
   account on that device; the page reports signed out, local saves untouched
   (`colors/src/sync/sync.ts:472`). No view of that account's cloud saves. Replaces "empty slate".
6. **Do not publish today's build** — `dist/single.html` and `dist/assets/*.js` contain the player
   data (Architect §4, VERIFIED by the Architect; honoured: no deploy/publish in this sitting).

## Owner decisions still owed before Wave 4 builds (ASK — defaults per the order §10)

- ASK: whether any demo/sample data may be bundled in the build at all (Architect §1 leaves it to
  the Owner; recommended default: none — labelled-DEV + the upload control only).
- ASK: the offline first-run product choice (built-in labelled sample roster vs CSV import) — the
  Architect owns the wiring, the Owner owns the product choice (order §11 group 6).
- The five behaviour changes in `claude/account-sync-gaps-2026-11-27.md` await Owner ratification
  (Architect NOW.md) — not a Z.ai call.
