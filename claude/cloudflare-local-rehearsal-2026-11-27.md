# Local Cloudflare rehearsal (T5 b, c, d), 27 Nov 2026

Local only: `wrangler dev --local` 4.168.0, Chromium (Playwright), local D1. Nothing deployed; no Cloudflare account used. Labels V/R/I/U.

## Run it again

```
cd colors && npm run build && cd ..
WRANGLER=<path to wrangler 4.168.0> node server/scripts/local-rehearsal.mjs --work <empty folder outside the repo> --data <private folder with the three CSVs>
```

## (b) Result (V, updated 29 Nov): 34 checks pass

Built page and dataset asset served; anonymous, tampered-cookie and cross-origin requests refused; sign-in upload; second browser receives, progresses, deletes, restores; offline save sent later; page-leave sends; share and revoke; second account receives nothing; daily purge; rate limit (60 allowed, then refused, other user unaffected); no page errors; 90K and 252 KB saves upload, list and download.

Added 29 Nov: health names the applied migration, and the temporary check page (`server/rehearsal/`, served at `/rehearsal/` after `node server/rehearsal/build.mjs --dist server/dist`) is clicked through: site checks, save sent from a phone-sized browser and received on a desktop one, processor-time run, no sideways scroll at 390px or desktop, delete, rate limit, sign-in button leaving for GitHub with the right callback address.

**Not covered (U):** completing a real GitHub sign-in (sessions were inserted into the local database), production limits, rollback, a real phone.

**Notes**
- `/__scheduled` is answered by the asset handler when a site has assets; the script uses `/cdn-cgi/local/scheduled`.
- A save over the browser's page-leave size (60,000) arrived on localhost anyway. Do not rely on it; the local copy is sent on the next load (V, also checked).

## Processor time (Free plan: 10 ms per request)

Sampled with the runtime profiler, 2-core cloud container, local development instrumentation included. Ranges over repeated runs, ms per request. A guide, not a production figure.

| Request | Before (2 runs) | After (6 runs, two scripts) |
|---|---|---|
| Health (no database, no session) | 4.3 (1 run) | 1.8 to 4.1 |
| Upload, ~88 KB save | 11.6 to 15.2 | 9.3 to 10.8 |
| Download, ~88 KB | 10.1 to 14.7 | 7.3 to 9.9 |
| List, 3 saves of ~88 KB | 9.8 (1 run) | 6.0 to 7.0 |
| Upload, 252 KB | 18.1 to 18.8 | 11.9 to 17.5 |
| Download, 252 KB | 13.9 to 16.5 | 9.9 to 14.9 |
| List, 3 saves of 252 KB | 14.3 (1 run) | 5.7 to 8.8 |

Before and after were measured with different warm-up (the first "before" runs had none), so read the gain as approximate. Two causes fixed, both in `server/` only:
1. `worker.ts` built the sign-in library on every `/api` request. Now one per environment, kept only after its setup finishes (`auth.ts` `authFor`).
2. `store.ts` read whole rows, save text included, to list, upload and delete. Now label columns only; a download reads the text.

Tests: `server/test/cpu.test.ts` (written first, failed, then passed) and 3 new deliberate breakages.

**Verdict (I):** not shown to fit the Free plan. Typical saves sit at the limit here; large ones are over. Cloudflare's docs say CPU time excludes database waiting, allow occasional overruns, and name 10 to 20 ms as typical for sign-in or large-payload work ([limits](https://developers.cloudflare.com/workers/platform/limits/)). Measure on the rehearsal deploy before launch.

## (c) Rate limit if the binding is not on Free

**Decision (Architect, open to the Owner): no database fallback.** A counter in D1 writes a row per request, spending the same 100,000-rows-a-day budget the limit protects, and adds processor time. Without the binding, one signed-in abuser could use up a day's budget; sync then pauses for everyone until midnight UTC and play continues on each device. Accepted for v1. Free-plan availability of the binding stays U until the rehearsal deploy. The binding is per Cloudflare location and approximate ([docs](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)).

## (d) Version skew

| Case | Result |
|---|---|
| Server speaks another API version | page says reload (V, simulated by rewriting the reply header) |
| Save written by a newer build | 426, nothing stored (V) |
| Old tab asks for a build file a rollback removed | local runtime answers **200 with the front page**, not 404 (V, local). Production behaviour U. The colors build fetches one such file, the hashed pools JSON (V). Check on the rehearsal rollback |
| Rollback itself, stale tab | U, real deploy only |

## Added 30 Nov: server fixes before the trial, and a practice run of the checklist

All in `server/` (`4bb4ba6c9`, `1f3241cba`, `d8fd72294`). Each has a test that failed first and at least one deliberate breakage.

| Found | Fixed |
|---|---|
| No session secret (before checklist step 10, or if skipped): the sign-in library signed with a default printed in its public source | 503 `not-configured` until a secret of 32+ characters is set; health still answers. Both cases checked in `wrangler dev` |
| A team named `__proto__` altered built-in objects in the statistics reply | statistics built without writing to those names |
| Daily database limit reached inside sign-in: plain 500 | 503 `sync-paused` |
| Sending 25+ new seasons used more than the Free plan's 50 database calls ([limits](https://developers.cloudflare.com/d1/platform/limits/)) | one batch |
| Sign-in rate limit depended on a Node setting | always on, keyed by `cf-connecting-ip`, 3 per 10 s; counted in each running server instance, so approximate (I) |
| First request on each fresh server read the table layout | off; our migration record already guards it |
| Server errors not logged | logged, share secrets cut out; `observability` on |
| Expired sign-in records (IP address, browser name) never removed | daily cleanup removes them |

Local processor time, medians of 9 alternating runs, before to after `4bb4ba6c9`, ms: 25 new seasons 29.6 to 11.4; statistics over 2000 runs 12.5 to 7.3; save upload, list and download unchanged within noise. First request on a fresh server, 8 runs: 29.5 to 23.1.

Practice run (Node 22.23.5, fresh clone at `4bb4ba6c9`): `npm ci` both packages, checklist step 6 (1921 players, tree stays clean), local migrations, `wrangler dev` with the committed config. Server bundle 1819 KiB unminified (my measure), limit 64 MiB ([limits](https://developers.cloudflare.com/workers/platform/limits/#worker-size)). Node 24 untested.

## Added 26 Dec: security updates to the build and test tools

`npm audit` after a month: the code that runs on Cloudflare (`better-auth` and what it pulls in) had no advisories. Build and test tools did.

| Tool | Advisory | Now |
|---|---|---|
| `vite` 8.3.6 (colors) | [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7), critical: a development server exposed to the network permits remote code execution | 8.4.6, floor `^8.3.7` |
| `miniflare` 4 (server tests) | high, via `sharp`, `undici`, `ws` | 5.20261217.1; the two test files use its `convertV4MiniflareOptions`; `engines` raised to 22.19 |
| `wrangler` 4.168.0 (checklist, rehearsal) | carries an affected `miniflare` | 4.177.0 |

V (Node 22.24.0): colors 564/564, tsc 89, build; server D1 83/83, mutants 38/38; local rehearsal 34/34; `npm audit` 0 in colors, server and a clean wrangler 4.177.0 install. The server code is unchanged.

Processor time, two alternating runs each on one 2-core machine, ms (old wrangler / new): health 5.9 / 6.4-8.3; ~88 KB upload 16.1-16.3 / 20.5-21.6, download 12.2-12.9 / 18.5-22.1; ~252 KB upload 18.9-19.7 / 22.6-25.9, download 13.7-15.0 / 25.2-29.4. Cause not established (U): local runtime or profiler, not our code.

