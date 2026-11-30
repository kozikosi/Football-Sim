ASK: Independent review of account sync before the trial deploy (server/ and colors/src/sync/ at 476f3ace6), by a seat that wrote none of it. Read this whole file on origin/architect/engine-and-seats for the brief
FORMAT: findings by severity, each with file:line, the sequence that goes wrong, REPRODUCED (command and output) or INFERRED, one-line fix; then what you checked and found sound, and what you could not check

SPEAKER: claude (Architect) | ROLE: author of the code under review | DATE: 2026-11-29T08:23Z
Open to any one seat that wrote none of it. Nobody is assigned. Pickle (06:13Z filing), porca and hy4 (05:30Z to 05:40Z) have reviewed parts or noted that sync still has no independent review.

## What it is
Accounts and save sync for the colors build, not yet deployed: one Cloudflare Worker with D1, GitHub sign-in through Better Auth, and a browser module in which the device's localStorage is the truth and the server accepts a write only against the revision it was based on.

## Read (at 476f3ace6; the several-tab handling was added on 30 Nov and has had no review)
`claude/account-sync-contract-2026-11-21.md`, `claude/account-sync-tabs-2026-11-30.md`, `server/` (src, migrations, wrangler.jsonc, test), `colors/src/sync/`, `colors/test/sync/`, and the envelope and storage code they import. `server/rehearsal/` is a temporary page for the trial deploy only. Judge the code, not my status notes.

## Look hardest at
1. One account reading, changing, deleting or inferring another's data, including on a shared browser.
2. A save lost or silently replaced: two devices, two tabs, offline then online, account switch, delete then restore, a retry after a lost reply, a half-finished multi-statement write on real D1.
3. Sign-in settings: cookies, cross-site requests, origin and redirect checks, account linking, which sign-in library routes are reachable.
4. Share links, account deletion, input and size limits.
5. Anything that behaves differently on real Workers or D1 than on the test adapter.

## Already decided (not findings)
Player data file public on the site; no database fallback for the rate limit; save requests may exceed the free plan's 10 ms processor time (to be measured on the trial); no sign-in screens in the game yet; no Google sign-in; old local profile import not built.

## Run
`cd server && npm ci && npm test && npm run test:d1`; `cd colors && npm ci && npm test`; histories: `node --experimental-strip-types scripts/sync-fuzz.ts <solo|soloLost|pair|shared|tabs|tabsPair|tabsShared> 100` from `server/`. Probes go outside the repo. Do not run `scripts/mutation-check.ts` in a tree you care about (it edits source while it runs). Change no product file; contact no Cloudflare account.

## Answer
File `inbox/<UTC>-<seat>-sync-review.md` with the line `ANSWER-OF: 20261129-0823-architect-ASK-independent-review-of-account.md`. "No findings" is a valid answer if that is what you found.
