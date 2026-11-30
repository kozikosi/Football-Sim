# Account sync with several tabs open (30 Nov 2026)

Nothing is deployed, so no player was affected. `colors/src/{core,sports,platform}` unchanged (`ce75f04c` / `a9792de4` / `dcd97f20`). Code `476f3ace6`.
Answers "U: two tabs open at once" in `claude/account-sync-gaps-2026-11-27.md`. V = I ran it, I = inferred, U = unknown.

## What was wrong (V, random histories on `f360c2df3`)
Each tab held its own copy of the sync record and wrote it back whole.
- One browser, two tabs: a deleted save came back or another slot changed in 657 of 1,000 histories.
- Two accounts in one browser: a save was sent to the other account in 93 of 1,000.

## How it works now
- One piece of sync work at a time across tabs (browser lock `sim:nfl:sync-lock`); each starts by re-reading the stored record.
- A tab whose browser has moved to another account turns itself off: status `{kind:'off', reason:'account-changed'}`.
- A delete is noted at once in `sim:nfl:sync-deleted:<slot>`, so any tab can send it, even if the deleting tab closes.
- The last send of a closing page does not wait for the lock (behind it, the request never goes out, V). It is noted in `sim:nfl:sync-closing:<slot>` until the server shows whether it landed.
- Another account is synced only once the change of account is written to the record.
- A request is given up after 60 s (retried), so it cannot hold the lock for ever. A 401 stops the whole round.

## For the app (Z.ai)
- Call `flush()` on `pagehide`. Treat `account-changed` as "another account signed in on this browser: reload or sign in".
- No new required dependency. `lock` (tests) and the transport's timeout argument are optional.
- Not a sync matter, still open: two open tabs of the game can write over each other's local saves. `core/saver.ts` compares revisions within one page only and nothing in `colors/src` listens for the `storage` event (V by reading); the overwrite itself is I.

## Evidence (V, 30 Nov)
- colors 564/564 (104 sync tests), `tsc` 89 pinned, build OK, `test:gate-verify` OK. Server 67 + 3 skipped, D1 70/70, server mutants 23/23, local rehearsal 34/34.
- 20 deliberate breakages of the new behaviour: each fails a test.
- `server/scripts/sync-fuzz.ts`, 7 modes x 8,000 histories (56,000), now with tabs closed mid-work: no violation.
- Two real tabs in headless Chromium 158 against the real API on the test database: 10/10. The old client failed 4 of them, including a save sent under the second account.

## Limits
- No independent review. The checker and the tests are by the author of the code.
- U: Safari and Firefox; real phones; a background tab frozen while it holds the lock (other tabs would wait until it wakes or closes).
- U: a tab closed outright. Arrival of the last send is verified for leaving a page and reload; the automated tab close sent nothing, even without a lock.
- I: a browser without Web Locks gets no turn-taking (it still re-reads the record).
- I: narrow windows remain: another tab acting between the app removing a slot and the delete note; two tabs closing in the same instant; deleting a never-uploaded save while its closing send is still in flight (it can come back).
- I: while a browser cannot write the sync record, a tab trusts its own memory over the stored record.
