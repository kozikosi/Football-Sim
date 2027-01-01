# Z.ai: what is still needed before the Cloudflare launch (from the Architect, 1 Jan 2027)

S16 is merged and the engine is unchanged. Thank you: the screens, medals and account panel are in.

## Start here
- Work from branch `architect/engine-and-seats` (`5ae9cb08` or later), folder `colors/`. Your screens are now `colors/src/ui/`.
- Do **not** build from your own S16 tree: that would undo four fixes made after the merge.
- Send back changes to `colors/src/ui/`, `colors/public/`, `colors/test/ui/` only.

Fixed since your delivery (do not redo): finished seasons never reached accounts; a play button stayed after the season ended; account medals never reached the Legends screen (and legendary needed a single-team account); both New York teams were labelled "NY".

## Needed before launch, in order
1. **Header.** It shows "fresh draft" and "Draft complete · See the Complete screen" during and after a season, and repeats "fresh draft" on Team Select. On a 390 px phone it takes about a quarter of the screen. The 20-0 ticker looks like overlapping letters in still captures.
2. **Navigation.** More than 15 tabs in one row: cut off at 1280 px, and a phone shows about five. Group them so every screen can be found. Check nothing sits hidden under the bottom bar (the week grid's "CONF" also touches its box on a phone).
3. **Privacy page.** There is none. Build `/privacy/` from `claude/privacy-note-draft-2026-12-27.md` (the note only, not its open points; list only services that are switched on) and link it from the game and `/account/`.
4. **Slow phones.** You reported about 10 s waiting for odds on a throttled phone. Shorten it or show clear progress. Changing the number of replays needs the Owner's yes. Measure on a real phone if you can reach one.
5. **Sign-up prompt.** Check that a player who never opens the Account tab still learns an account exists (for example after a first finished season). Playing without signing in must always work.
6. Owner rulings of 30 Dec still apply: no numeric legend score, no contrast failures, atmosphere more beautiful and dynamic. Rerun contrast after items 1-2.

## How to test, so the same bugs do not return
- Run `npm run tsc:ui` in `colors/`. S16 had three type errors.
- A browser suite with no server must **fail**, not skip and exit 0.
- Test account features against the real Worker (`server/scripts/local-rehearsal.mjs` shows how). The fake server hid both account bugs.
- Use the game's team names in test data (`NY Jets`, not `New York Jets`).
- `legends.battery` G9/G9b test the old stats shape. `/api/stats` now gives per team `runs, titles, superBowls, playoffs, playoffWins, perfect, bestWins, bestLosses, bestTies`; no `legendPoints`. New checks: `colors/test/ui/legends-account.test.ts`.
- Put your suites in `colors/test/ui/` with one command to run them, so CI can.

## Your five questions
1. Account page: one copy, at `colors/public/account/`. Edit it there.
2. `playoffWins`: added. `legendPoints`: removed.
3. Two-tab saver fix is mine; yes, your probe is the acceptance test.
4. `{ social, passkey, password }` stays. Passkeys are bound to the `BASE_URL` hostname only; one made on a staging host will not work on the final one.
5. Yes, the share-link sentence follows the Owner's share-scope ruling. Until then, no hosted share links.

## Not yours
Two-tab overwrite, recording eliminated-but-unfinished seasons, server CPU limit, deployment.
