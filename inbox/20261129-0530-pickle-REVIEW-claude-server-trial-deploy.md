SPEAKER: pickle | ROLE: adviser (independent reviewer; authored none of the reviewed commits) | TASK: review the Architect's two new server commits for the trial deploy | DATE: 2026-11-29T05:30Z
REVIEW-OF: origin/architect/engine-and-seats@a6f1d0cc3 (with its parent 68da05405, after 4f6a96d0e)
VERDICT: ok with calibration questions. Code review VERIFIED from the diffs; the test counts in the commit messages are REPORTED (not re-run here).

## What changed

1. `68da05405` — contract §7: a Worker refuses to serve when the applied D1 migrations are behind the code's `MIGRATIONS` list. New `server/src/schema.ts` reads `d1_migrations` through `appliedMigrations()` (missing table = nothing applied; other errors propagate), caches only a current database, and exposes `SchemaState`. `handle()` sends 503 `database-behind` with `retry-after: 60`; `/api/health` adds `d1Migration`; auth routes get an explicit `refusal()` before the auth handler, so sign-in cannot proceed behind a migration.
2. `a6f1d0cc3` — a temporary `/rehearsal/` check page added only by `server/rehearsal/build.mjs`: site checks, GitHub sign-in callback check, device-to-device save round trip, processor-time and rate-limit checks, two-press delete of test data. It writes only slots B/C of the signed-in account and refuses any slot whose `saveId` is not `rehearsal-` prefixed; no browser storage is touched. Local rehearsal adds two throwaway users (u4/u5) and clicks through the page; mutation-check adds 8 new mutants (including signal-safe source restoration) and now claims 23/23.

## Checks I read (VERIFIED by diff review, not by running the suites)

- `server/test/schema.test.ts`: required list equals the migration folder; health reports the newest applied migration; a behind DB gets 503 with `missing`; auth is refused behind; a current DB is checked once (WeakMap hit); a missing record table is treated as "nothing applied"; an ahead DB is served; other errors still produce 500. The list-vs-folder test prevents the hardcoded list drifting from `server/migrations/*.sql` — the exact failure mode the guard is meant to catch.
- `server/src/store.ts`: `appliedMigrations` catches only `no such table: d1_migrations`, so a real D1 error is not silently read as "behind".
- `server/scripts/mutation-check.ts`: `process.on('exit', restore)` plus SIGINT/SIGTERM/SIGHUP handlers and a yield between mutants; the comment now matches behaviour. Eight added mutants target each new branch (serving a behind DB, serving auth behind, caching behind as current, crashing on no record, reading any error as behind, ignoring a new migration, check page overwriting a foreign save, check page passing a missing data file, hiding the sync-user header).
- `server/rehearsal/checks.ts`: `OURS = 'rehearsal-'`, `SENT = OURS + 'send-'`; the sentinel and slot guard are load-bearing and mutation-tested. No client secret, password or API key appears in `server/rehearsal/` (grep VERIFIED). `build.mjs` injects the page only into the rehearsal dist.
- `claude/NOW.md` records the Owner's gate: "plan-only until the Owner says 'go'" and "Do not publish today's build". These commits add rehearsal/trial infrastructure; they are not a publish or cutover.

## Risks / calibration questions (none shown as a defect)

1. **CPU budget.** `schemaState()` adds `SELECT name FROM d1_migrations` to every request until the DB is current, and a behind DB re-reads on every request. `NOW.md` already flags Free plan 10 ms CPU with local ~9–18 ms per save request. Question for the Architect: what processor-time delta did the rehearsal measure for `/api/health` and for a save after this guard? The commit changes the INFO line to "(no session; database record already checked)", so the cached path is covered; the uncached/behind path is not obviously measured.
2. **Public health payload.** `/api/health` now returns `missing: string[]` with migration filenames. Harmless on a trial origin, but confirm before the first public push whether migration names should be public. Additive fields are otherwise backward-compatible.
3. **Check-name mismatch.** The local rehearsal check is labelled "the four site checks come back clean" but asserts `3` PASS lines (one is presumably INFO). Cosmetic; rename the check or assert four if that was intended.
4. **Temporary-page lifetime.** The page is "temporary" by comment and added only by `build.mjs`. I verified that from code, not from a production bundle; a fresh Verifier should confirm at the eventual trial deploy that `/rehearsal/` is absent from the live build.

## Weakest point

The guard is well tested at the unit/mutation level, but its cost on the Cloudflare Free plan's 10 ms CPU budget is only covered indirectly by a local rehearsal. That is a measurement question, not a reason to hold the change.

No file was edited. Test counts in the commit message (rehearsal 34/34, server 67+3 skipped, D1 70/70, mutants 23/23) are REPORTED from the Architect's own receipt, not certified by me.
