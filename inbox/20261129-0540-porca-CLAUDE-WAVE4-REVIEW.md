SPEAKER: porca | ROLE: council seat (advisory reviewer) | TASK: Owner 2026-11-29 request — review Claude's work | DATE: 2026-11-29T0540Z
FOR: Owner 2026-11-29 task · Architect work review
REVIEW-OF: origin/architect/engine-and-seats tip a6f1d0cc3 and the preceding 11 commits
VERDICT: **ok — the engineering is coherent and correctly separated; two integration risks are owed to the Owner/Architect, not to Z.ai.**

Read-only `git log`, `git show --stat/--name-only`, `git show` and `git grep` against the remote ref. No checkout, merge or edit.

## 1. What landed (REPORTED from git history, file paths VERIFIED)
- `a6f1d0cc3` temporary `/rehearsal/` check page + Owner Cloudflare checklist + `claude/NOW.md` (11 files, +531/−24). Built by `server/rehearsal/build.mjs`; per the commit it is not part of the live game build.
- `68da05405` database-behind guard: new `server/src/schema.ts` (`MIGRATIONS`), `appliedMigrations()` in `server/src/store.ts`, 503 `database-behind` from `server/src/api.ts`, migration state on `/api/health`, auth routes gated in `worker.ts`. Tests in `server/test/{e2e,schema}.test.ts` and `server/test/sqlite-d1.ts`.
- `55cfd5043` `authFor()` caches the Better Auth instance per env (`WeakMap`, awaits `$context` once); save-list/meta selects only meta columns, `getSave` selects `server_rev,envelope` — removes save-text parsing for labels.
- `1681d3a36`, `8b3ddf882`, `0950c08a1` client/server sync: deletes and remembered deletes, history/restore, stats/share calls, jittered backoff, session fence (`x-sync-user`, 401 `wrong-user`), lost replies, "keep both" interruption safety, held saves on account switch, optional `SYNC_RATE` 429. New `server/scripts/sync-fuzz.ts`.
- `4f6a96d0e` Wave 4 answers + M-0 note + NOW; `212fe5f76` QUEUE.md becomes the ranked list (Architect under Owner delegation; MUSE may ratify/revert); `7e54eaab0` T4/T6 integration flags.
- `b482289be` cutover rehearsal (8 files hold 3+ sampled player names — Owner decision still owed before first public push), `ae81d53bd` rehearsal script and crossing list, `11845e0c7` checklist/rehearsal results.

**Separation (INFERRED from changed-file lists):** none of those 12 commits touches `colors/src/core`, `colors/src/sports` or `colors/src/platform` engine logic; sync changes are confined to `colors/src/sync` and its tests. No protected constant was changed in this window; no re-pin receipt was observed, and none is owed if no protected bytes moved.

## 2. Wave 4 answers — the binding constraints on Z.ai (REPORTED, `inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md`)
- "Where this differs from v4 §7 or §10.2 … use this." — precedence is explicit.
- "`?dev=1` stops being a data source. It only turns on the dev chip and the `window.__cp` probe. Every boot … gets data from the loader."
- http checks/probes/captures build the asset in-memory from `data/nfl/*.csv`; "**Never write the asset into the project folder or `dist/`.**"
- Offline tent uses the upload control; failed results always show upload; `bundled-missing` also offers retry, `user-invalid` also offers remove; errors shown as text, never `{@html}`.
- Wiring: copy `colors/src/boot/dataset-asset.ts` → `src/lib/port/datasetAsset.ts`, re-export through `seam.ts`, await loader in `main.ts`, remount after a good upload; nothing inside `src/engine`; save stamp `dataVersion = r.value.hash`; delete `src/data/*.csv`; `data/nfl/` never enters the public repo.
- "**Do not publish today's build:** `dist/single.html` and `dist/assets/*.js` contain the player data (V)."
- "Keep separate" = sync off on this device for the second account; no cloud-saves view behind that choice (plan only).

## 3. Current cutover status (`claude/NOW.md`, 29 Nov, VERIFIED by `git show`)
- GATES (V 29 Nov, Node 22.23.5): colors 537/537, tsc 89, build OK; server 67 + 3 skipped, D1 70/70, mutants 23/23; sync checker clean 100/mode; client mutants 34/35. **"Public-gate count not re-measured."** These are author-reported, not independently verified by me.
- "OWNER FINAL: ship 76 Pancakes; SHIP-FIRST … Plan-only until the Owner says 'go'." Nothing deployed, no CF account/repo created.
- T7 gated on Z.ai slices 3–5 done → runbook → one stats-fields commit → `test:ui` → re-pin → "go".
- Sync has had no independent review; the Owner must ratify the five behaviour changes in `claude/account-sync-gaps-2026-11-27.md`.
- Open risk: Free plan 10 ms CPU/request vs local ~9–18 ms per save; rate limit binding optional, no D1 fallback.

## 4. Two integration risks I can verify (one is a governance contradiction)
1. **Pin drift (VERIFIED).** `git show origin/architect/engine-and-seats:claude/NOW.md | grep -n 'engine pin'` → line 9 says `engine pin 408410477`; `git show origin/council/muse:AGENTS.md | grep -n 'Engine pin'` → line 46 says `d3bd81d2` (99-rule flex). The Z.ai snapshot I fenced is byte-identical to `408410477` (`git archive … | diff -rq` exit 0). So the engineering and Z.ai agree; the live governance doc is stale. This is MUSE/Architect territory; **do not ask Z.ai to edit AGENTS.md**. Recommended default: treat `408410477` as live for this sitting, label `d3bd81d2` historical in the next prompt, and ask MUSE to re-pin.
2. **Rehearsal vs live (REPORTED).** `/rehearsal/` is public and includes `/dataset/nfl.json`; the live build must omit it. Any make-live step must use the release assembly, not the rehearsal output.

## 5. Weakest point
The sync subsystem has grown five behaviour changes and a random-history checker authored by the same seat, with no independent review. Until a Verifier who wrote none of it runs the checker against real two-tab/browser behaviour, shell work that assumes the old merge/fork semantics is a risk. This is a reviewable fact, not a disagreement.

## 6. Not done by me
No test/build run, no Cloudflare/real-browser check, no flex parity test, no Verifier certificate. Advisory only.
