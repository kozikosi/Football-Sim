# Sync · account · share — the behaviour matrix (S16, Z.ai)

The Owner's ruling 7 (2026-12-30): "all sync behaviors should be coordinated and completed between claude and z.ai before cloudflare launch." This matrix is Z.ai's half of that coordination: what the Architect's module DOES (read from his code and notes at `architect/engine-and-seats@272ce09`), what the shell SHOWS, where the two agree, where a conversation is still open, and what remains the Owner's alone. Labels: **V** verified by running it in this sitting · **R** read in his code/notes (not run) · **I** inferred · **U** unknown until a real server exists.

## 1 · The five behaviours of 2026-11-27 (now delegated — no per-item Owner ratification)

| # | Behaviour (his module, `port/sync/` byte-identical but for import lines) | What the shell shows | Status |
|---|---|---|---|
| 1 | A copy with no local changes follows a newer server copy (a restore or a replaced game) instead of pushing itself back | the sync chip reads "Synced · time"; the slot re-hydrates through `onPulled` | **Agree.** Nothing to decide. |
| 2 | A delete made elsewhere removes an unchanged copy here and keeps a local rung-back; a changed copy is pushed back | `onRemoved(slot)` fires; the slot card shows the rung-back under History | **Agree.** The shell's History · slot A/B/C lists server rung-backs with Restore. |
| 3 | If the server has not moved since this device last matched it, the device's copy is pushed | transparent | **Agree.** |
| 4 | After an account switch, saves not imported are **held** — never sent to the new account | the panel lists "On this device only: A, B" and keeps saying "saves stay on this device" after Keep separate | **Agree.** The phrase is lawed (sync-shell battery). |
| 5 | The server answers 401 `wrong-user` when the cookie belongs to another account than the page is syncing | the chip turns `off · account-changed`: "Another account signed in on this browser: reload or sign in", with a reload link | **Agree.** |

## 2 · The account journey — each state says what happened, what is safe, what is next

| State | The page says | What is safe | Next action | Source |
|---|---|---|---|---|
| Never signed in | "Not signed in — saves stay on this device"; the panel: "Signing in is optional — everything works on this device without it." | every save, on the device | play; or Continue with a configured service / the account page | V (sync-shell 13/13, account probe) |
| Signed in | "Signed in as Ann · Sign out"; chip "Synced · 10:42" | saves on the device AND the account | — | V (account probe A6) |
| Session check fails (no server, offline) | "Accounts are not available on this host. Your saves stay on this device."; the account page: "The server could not be reached. Check your connection and reload this page." | every save, on the device | retry later | V (account probe A4) |
| Two sign-up methods | — (two accounts — there is no linking, no email) | — | the account page says "Use the same sign-in method next time — two methods make two accounts." | R + copy added S16 |
| Lost passkey / forgotten password | the account page: "There is no password reset, because we hold no email. Keep your password somewhere safe." | saves on the device stay | none for the account — **Owner/Claude stance still open** | R (his copy, verbatim) |
| Delete account | confirm view: "This removes your cloud saves, season results, share links and sign-in details. It cannot be undone here. Saves stored in this browser stay." → done view | the device's saves (the script never touches storage) | the next sign-in on this device is asked before anything uploads (`needs-account-choice`) | V (account probe A6: DELETE /api/account `{confirm:true}` + `x-sync-user`) |
| Another account signed in on this browser | "Another account signed in on this browser: reload or sign in" | local saves untouched | Reload · or sign in | V (sync-shell) |
| Two tabs of the game | "This save just changed in another tab of this game. Reload to pick up the latest copy — playing on here may overwrite it." (new, S16) | the latest copy is in storage; THIS tab may overwrite it if it saves | Reload · Keep playing here | V (two-tabs probe 6/0) — the overwrite itself is **his saver's** to fix (§4) |

Playing unsigned always works (Owner ruling 6): no screen gates on an account; the account entry is a dock tab and a chip, never a modal.

## 3 · Share scope (still open in his code — both `kind:'save'` and `kind:'run'` accepted)

| | Today | Proposal |
|---|---|---|
| The shell's Share screen | the LOCAL brag card (copy/paste) — no hosted link is created by the shell yet | — |
| Hosted links | `shareSave(slot)` and `shareRun(saveId, run)` exist in his module; no shell surface calls them | **Default v1: run-only** (eight of nine seats). When built, the Share screen offers "Share this season" for a finished season and never "share this save"; the server's 422 for a save-share gets a plain message. One constant (`SHARE_KINDS`) flips it if the Owner rules otherwise. |
| Privacy line that depends on it | the note says a link "stops working after 90 days, or sooner if you revoke it. Deleting the save it came from does not switch the link off." | true only while save-shares exist; with run-only the sentence becomes "Deleting the season's save does not switch the link off." |

## 4 · What is his (the fence), with the shell's evidence attached

| Item | Where | The shell's contribution |
|---|---|---|
| **Two-tab local overwrite** — `core/saver.ts` compares revisions within one page; nothing listens for `storage` | engine (pin 408410477) | reproduced in two real tabs (`receipts/two-tabs-probe.log`, T1: tab A's copy replaced by stale tab B's); the shell shows the notice (T2). Suggested shape: a `storage` listener on the slot keys that re-reads the slot and re-checks the revision before every write, or a per-slot lease — his call. |
| `/api/stats` lacks "won a playoff game" per franchise | `server/src/api.ts statsOf` | the shell derives silver from its own recorded seasons; the server fold can only establish bronze/gold (and legendary for a single-franchise perfect season). **Ask:** add `playoffWins` (or `playoffWinsSeasons`) per franchise to `byFranchise`, and drop `legendPoints` (the Owner rejected a numeric score). |
| `legendPoints` in `GET /api/stats` | server | never read by the shell (legends battery G7). |
| The account page's copy and flow | `colors/public/account/` | vendored byte-identical (script); the HTML restyled in the product's chrome with every id kept (account probe A1–A6 drive his script through his routes). If he changes the script, re-vendor: `git hash-object public/account/account.js` must equal his blob. |
| Provider buttons | `/api/sign-in-methods` | the panel renders exactly what the host returns (account probe A5: two providers → two buttons); passkey/username live on `/account/`. |
| Recovery / linking | none exists (no email stored) | the shell promises nothing; it says "use the same sign-in method next time". The stance is the Owner's. |
| Staging host | passkey rpID = the hostname | nothing in the shell names a host; `/account/` and the panel use same-origin relative paths. |

## 5 · What the shell assumes from the server (so he can test the shell against his Worker)

- `GET /api/auth/get-session` → `{ user: { id, name } }` or `null` (a 404 means "no server here" → the panel says accounts are unavailable; any other non-OK → signed out).
- `GET /api/sign-in-methods` → `{ social: string[], passkey: boolean, password: boolean }`.
- `POST /api/auth/sign-in/social` `{ provider, callbackURL }` → `{ url }` (the panel posts `callbackURL: '/'`; his page posts `'/account/'`).
- `POST /api/auth/sign-out` (body `{}`).
- The sync transport: `GET/PUT/DELETE /api/saves/:sport/:slot`, `POST …/restore`, `POST /api/runs`, `GET /api/stats`, `POST/DELETE /api/shares`, `GET /api/share/:token`; errors `{ error, message }`; `x-sync-user` on every sync request; `x-api-version: 1` on every reply (all his module's — the shell adds nothing).
- `DELETE /api/account` `{ confirm: true }` + `x-sync-user` (his page's call; the probe reproduces the exact body and header).

## 6 · Genuine Owner decisions (not ours)

1. **Recovery and linking** — default: two methods are two accounts, no email recovery; the pages say so.
2. **Share scope** — default: run-only at v1 (§3).
3. **Provider mix** at provisioning — default: passkey + username always on; the social buttons follow the keys.
4. **The privacy note** — his draft, unpublished; the shell's wording matches it today (no email, saves stay, deletion removes the account's data; logs and recovery copies age out in 7 days). Flag: the note's share-link sentence depends on the share-scope ruling.
