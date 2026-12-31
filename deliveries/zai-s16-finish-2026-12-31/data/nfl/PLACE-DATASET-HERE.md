# The ratings dataset is NOT in this package

The three CSVs the batteries and the preview plugin read — `madden27-ratings.csv`, `free-agents-old-ratings.csv`, `player-ids.csv` — are the Owner's private player data. They are a deploy-time asset and are excluded from this zip (the seats' default, 2026-12-30; the built `dist/` carries zero player rows — the boot-loader probe's publishability law B8 asserts it every run).

To re-run the composite on a copy of this tree, place the three files in this folder first; `bash scripts/acceptance-run.sh` then runs unchanged. Without them the app still boots on a host that serves `/dataset/nfl.json`, and the DatasetGate's upload path accepts the ratings CSV directly.

The package's own verifier knows this: `node tools/verify-package.mjs .` reports the three as `not shipped` and exits 0, and `node scripts/check-claims.mjs --phase packaging` is green on the extracted zip as you receive it. This holds only for dataset CSVs under this folder that this note names — any other missing file is still `MISSING`, exit 1.
