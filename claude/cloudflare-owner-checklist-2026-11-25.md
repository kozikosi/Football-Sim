# Cloudflare setup: your checklist (Owner)

Written 27 Nov 2026 (T5), updated 26 Dec (newer Wrangler; security updates). **Nothing has been created, connected or deployed.** Labels: V checked here, R reported, I inferred, U unknown.
Local results behind this: `claude/cloudflare-local-rehearsal-2026-11-27.md`.

**Rules for every step:** never paste a password, secret or token into a chat, a file or a commit. When you paste command output back to me, delete any line showing an account ID or your email.

## Part A. Any time (web browser; publishes nothing)

1. **Cloudflare account.** Sign up at `dash.cloudflare.com/sign-up`, free plan, verify the email. Turn on two-factor sign-in.
2. **Address.** In *Workers & Pages*, set your `workers.dev` subdomain to `76pancakes`. If it is taken, pick the closest free one. The site will be `https://play.<subdomain>.workers.dev`.
   **Send me:** the subdomain, spelled exactly.
3. **GitHub sign-in app** (needs step 2). `github.com/settings/developers` → *OAuth Apps* → *New OAuth App*:
   - Application name: `76 Pancakes`
   - Homepage URL: `https://play.<subdomain>.workers.dev`
   - Authorization callback URL: `https://play.<subdomain>.workers.dev/api/auth/callback/github`

   Register it and stop there. You copy its two values in step 10. **Send me:** "done".
3b. **Other sign-in buttons (each optional; do any, now or later).** Passkeys and username + password already work with no setup. For each service below, create an app, and give it the callback address `https://play.<subdomain>.workers.dev/api/auth/callback/<name>`, with `<name>` as shown. A button appears on `/account/` only once both its values are set (step 10). None of these has been tried against the real service (U), and their menus change (U).

   | `<name>` | Where to create the app | Watch for |
   |---|---|---|
   | `google` | `console.cloud.google.com/apis/credentials` | Whether Google accepts a `workers.dev` address is not confirmed (U) |
   | `discord` | `discord.com/developers/applications` | |
   | `twitch` | `dev.twitch.tv/console/apps` | May require two-factor sign-in on your Twitch account (R). Try one real sign-in before relying on it |
   | `microsoft` | `entra.microsoft.com` (App registrations; allow personal accounts) | A personal Microsoft account may not be able to register apps without a directory (R) |
   | `facebook` | `developers.facebook.com/apps` | Asks for a public privacy-policy address before going live (R); the note is not on the site yet |

Dashboard menu names may differ slightly from the ones above (U).

## Part B. Saying "go"

Write **"go: rehearsal"** in chat. That covers a trial deploy only; the launch needs a separate **"go: make live"**. I record each in `claude/rulings/` the same day.

Before you agree, two facts about the rehearsal:
- Its address is public to anyone who knows it, **including the player data file** `/dataset/nfl.json`.
- It runs the colors build, whose page title still says `20-0` and which has no sign-in button (V). For the rehearsal there is a temporary check page at `/rehearsal/` with the sign-in button and the save tests. It passes the local trial (V); real GitHub sign-in is untested until the rehearsal (U).
- The check page is public too. Anyone who finds it and signs in with GitHub gets their own account and sees only their own saves.

What the server will hold about a visitor (a privacy note on the site should say so before launch):
- On sign-up: a display name and an account number, passkey public key or scrambled password. No email, picture or service token. Their saves, once sent.
- For 7 days, Cloudflare can restore the database, deleted rows included.
- For each sign-in: the visitor's IP address and browser name (V, the sign-in library). Removed at sign-out, on account deletion, or by the daily cleanup after the session expires (30 days after it was last renewed).
- Cloudflare's server log, which I switched on so processor time can be read: it records each request, share-link addresses included, and can include the visitor's IP address, browser details and approximate location. Only you can read it. Free plan from 1 Dec: kept 7 days, collection stops at 0.5 GB a day, no charge (V, [pricing](https://developers.cloudflare.com/observability/pricing/)).

## Part C. Commands (on your computer)

Needed: Git, **Node 24** (LTS) or newer, and a copy of the private repo. Run from the repo folder, one line at a time.

Practice run here, 30 Nov, from a fresh copy (V): `npm ci` in both folders, all of step 6, step 7 against a local database, and the server started locally with the committed settings. Not run: `git pull`, `login`, `d1 create`, `deploy`, `secret put`, anything remote (U). It used Node 22.23.5: the game package asks for 24 or newer, so 22 warns (it still built), and 24 itself is untested here (U). Since then Wrangler moved from 4.168.0 to 4.177.0 because the old one carried tools with security advisories; the new one passed the full local rehearsal, 34/34 (V, 26 Dec, Node 22.24.0), but the practice run was not repeated with it.

4. ```
   git switch architect/engine-and-seats
   git pull
   cd server
   npm ci
   npx wrangler@4.177.0 login
   ```
5. ```
   npx wrangler@4.177.0 d1 create play
   ```
   If it offers to edit a config file for you, answer no. **Send me:** the `database_id` it prints (not a secret).
   I then put it and your address into `server/wrangler.jsonc`, switch on the per-user rate limit there, write the `claude/releases.md` row, and push.
6. Build the site, put the player data beside it and add the check page. The data goes through a folder outside the repo, and the site is deployed from `server/dist` (never committed):
   ```
   cd ..
   git pull
   cd colors
   npm ci
   npm run build
   cd ..
   node -e "const fs=require('fs');fs.rmSync('server/dist',{recursive:true,force:true});fs.cpSync('colors/dist','server/dist',{recursive:true})"
   node -e "const fs=require('fs');fs.mkdirSync('../pancakes-data',{recursive:true});for(const f of ['madden27-ratings','free-agents-old-ratings','player-ids'])fs.copyFileSync('data/nfl/'+f+'.csv','../pancakes-data/'+f+'.csv')"
   node tools/release-assemble.mjs --dist server/dist --dataset ../pancakes-data --log ../pancakes-data/dataset-log.md
   node server/rehearsal/build.mjs --dist server/dist
   ```
   The last line is for the rehearsal only. **Send me:** the output of the last two commands (file fingerprints and one confirmation line, no player data).
7. Set up the database. Do this before step 8: the server refuses to sync with a database that is behind its code.
   ```
   cd server
   npx wrangler@4.177.0 d1 migrations apply play --remote
   ```
8. ```
   npx wrangler@4.177.0 deploy
   ```
   If it refuses because of `ratelimits`, send me the message; I take that line out and you run it again. **Send me:** the address and version ID it prints.
   Until step 10 is done, the pages load but sign-in and saves answer "sign-in is not set up on this server yet". That is intended.
9. Make the session secret. Copy the line this prints, paste it only at the prompt in step 10, and store it nowhere else (a new one later signs everyone out):
   ```
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```
10. Each command asks for one value. In your GitHub app, copy the *Client ID* and use *Generate a new client secret*.
    ```
    npx wrangler@4.177.0 secret put BETTER_AUTH_SECRET
    npx wrangler@4.177.0 secret put GITHUB_CLIENT_ID
    npx wrangler@4.177.0 secret put GITHUB_CLIENT_SECRET
    ```
    For each service from step 3b: `npx wrangler@4.177.0 secret put GOOGLE_CLIENT_ID`, then `..._CLIENT_SECRET` (same for `DISCORD_`, `TWITCH_`, `MICROSOFT_`, `FACEBOOK_`).
    The session secret must be at least 32 characters (step 9 gives 44). If "not set up" remains after all three, redo step 9 and the first command.

I probably cannot run these for you: this cloud workspace has no Cloudflare login and its network is limited (I; not tested, because nothing may connect to Cloudflare before "go").

## Part D. Checks after the deploy (together)

Open `https://play.<subdomain>.workers.dev/rehearsal/` on your computer and your phone. When done, press **Copy results** on each and send me the text (it holds no name, email or account ID).

| # | Do | Pass |
|---|---|---|
| 1 | Open the check page (the site checks run by themselves) | three PASS lines: server and database `0002_better_auth.sql`, request without sign-in refused, player data loads. The fourth line is INFO. A FAIL about player data means step 6 was skipped; a sign-in line answered with 503 `not-configured` means step 10 is not done |
| 2 | Open the game itself (the address without `/rehearsal/`) on your phone | it loads and plays |
| 3 | **Sign in with GitHub** on both devices, **Send** on one, **Receive** on the other | the same 4-digit code. "Too many requests" at sign-in: wait 10 seconds (3 tries per 10 seconds from one address) |
| 4 | **Run processor-time test**, then dashboard → the `play` Worker → *Metrics* | every request succeeds. Read CPU time and the "Exceeded CPU Time Limits" error count; the Worker's logs show the CPU time of each request. The graph may take a few minutes (U). **This is the open risk** (below) |
| 5 | Wait a minute, **Test the rate limit** | PASS: a limit is applied. INFO "no limit": it is off or not offered on your plan; tell me |
| 6 | With me: deploy a second throwaway build, then `npx wrangler@4.177.0 rollback` | record what the dashboard and a tab left open did |
| 7 | **Delete my test data**, then **Delete everything** | PASS: account and saves deleted |
| 8 | Open `/account/`, sign in, **Delete my account**, **Yes, delete everything** | it says your account is deleted; a reload shows the sign-in button |

## The open risk: processor time

The free plan allows **10 ms of processor time per request** (V, [Cloudflare limits](https://developers.cloudflare.com/workers/platform/limits/)). On this test machine (repeated runs, which vary): a save of about 90K characters costs 9 to 17 ms to upload and 8 to 10 ms to download; one near the 256 KB maximum 12 to 18 ms and 9 to 14 ms. The first request a freshly started server handles cost about 23 ms (median of 8), later light ones about 4 (all V, local, measured 30 Nov). On 26 Dec, same server code, the newer Wrangler read higher on a different machine: 19 to 29 ms for save uploads and downloads (old Wrangler on that machine: 12 to 20). Local figures move with the machine and tool, so treat them as a warning, not a forecast (U for Cloudflare). Cloudflare tolerates occasional overruns but stops a Worker that overruns consistently (V, same page). Only check 4 can answer this.

If it fails: (a) I cut more, mainly by having the server store a save without opening it, which changes the sync contract; or (b) the paid plan, minimum $5 a month ([pricing](https://developers.cloudflare.com/workers/platform/pricing/)). (b) breaks your "free now and always" rule, so only you can choose it.

## Not ready for launch yet (not needed for the rehearsal)

- (1 Jan) The game has an Account screen with sign-in and sync (merged from Z.ai S16) that links to `/account/`. Still missing: a privacy page (`claude/zai-followup-2027-01-01.md`).
- No privacy note on the site yet. Draft for you to read: `claude/privacy-note-draft-2026-12-27.md`.
- The live build leaves out the check-page line in step 6. At "make live" we confirm `/rehearsal/` shows the game, not the check page.
- Accounts (31 Dec): GitHub, Google, Discord, Microsoft, Facebook, Twitch, passkey, username + password are built and pass local tests; no real service tried. Check the processor time of sign-up and sign-in in check 4 as well.
- To change the address later (a new subdomain or domain) would stop every passkey from working.
