# 76 PANCAKES — THE UI/UX FINISHING SITTING (S16) · Z.ai · 2026-12-31

**One document, no prior context assumed.** Written for the Owner, MUSE and the Architect from the three follow-up offerings (Muse's merged letter, GPT's independent prompt, Particle's v3 — none of them an instruction; your own read of the tree outranks all three, and this is mine). Every number was measured in this sitting; the receipt for each is named. Labels: **VERIFIED** (I ran it) · **REPORTED** (someone else's claim) · **INFERRED** · **OPEN** (awaits a ruling).

> **Package note (2027-01-01).** This zip supersedes a first S16 package of the same name (sha256 `7f9de399…`). That package never reached the Owner — the links in my reply were wrong paths — and, re-checked the way he would receive it, its own gate read one RED: the seal lists the three dataset CSVs the zip deliberately leaves out (§7). Fixed here. The Owner then offered more time, which went to the two items §8 had named as waiting on nothing: the per-season career list (§3.3) and a measured frame budget (§3.7) — and the measurement found the shell's own biggest stall, now fixed. The composite re-ran at these bytes (38 steps).

---

## 1 · Where things stand, in one paragraph

The S15 tree was the one every seat would build on; its four red claims were the packaging ritual run in the wrong order, and its one functional gap was a dead link — the account panel sent players to `/account/` and no such page shipped. This sitting closes that gap, fixes every measured contrast failure in both themes and for all 32 teams (the Owner's "no failures at launch"), builds the Owner's legend tiers as a surface with no score anywhere, gives the draft board its card typography and the draft recap its atmosphere, adds the per-season career list, measures the frame budget — which found the shell's own biggest stall (the board's gone-odds replays blocked every DRAFT tap for 2.5 s) and removes it without changing a number — and re-runs the one composite at the final bytes with the sidecar present from the first seal so the tree certifies itself, in the working tree and in the zip as received. What is not built is named in §8 with the decision it waits on.

## 2 · What Claude has been doing, and where the merge stands

**VERIFIED.** His tip moved from `835ce8b` (what S15 copied) to `architect/engine-and-seats@272ce09`. The diff between the two touches twelve files, none of them the shell's dependencies:

| His change since S15 | What it means for the shell |
|---|---|
| `server/src/auth.ts`, `worker.ts`: review fixes — no service tokens kept, extra fields refused, request size capped, any allowed username works, NFC passwords, plain passkey labels | server-side; the shell never handles a credential. Nothing it assumes moved. |
| `colors/public/account/account.js` — two lines | vendored at the new bytes (below). |
| the privacy note rewritten for the multi-provider, no-email world; `NOW.md`; the trial script | his; the shell's account and sync copy was checked against the note and promises nothing it does not (§9). |

**The engine has not moved.** `colors/src/core/**`, `sports/nfl/engine/**`, `src/sync/**` and `src/boot/**` are byte-identical between his two commits; the shell's engine snapshot still matches pin `408410477` (the composite's fence step re-proves it). The loader and sync copies in `src/lib/port/` are therefore still import-only diffs.

**How the merge is shaped now.** Everything he built that the shell consumes enters through the one door (`port/seam.ts`) or as byte-identical copies with provenance. The one new copy is his account page: `public/account/account.js` is his file byte for byte — git blob `d051e15ac7652a6026736c188486971f7e3889fe` at `272ce09`, asserted by a probe every run — and `public/account/index.html` is his document restyled in the shell's chrome (every id, `data-view`, button type and label the script touches kept; his copy verbatim plus one line under the unsigned-play rule). Vite copies `public/` into every build, so `/account/` exists in the dist. `docs/CLAUDE-INTEGRATION-NOTES-S16.md` carries the proposals that belong to his side of the fence, each with the check that would prove it.

## 3 · The UI/UX work

### 3.1 · `/account/` — reachable, in the product's voice
**VERIFIED** (`scripts/probe-account-page.mjs`, 9/0: no-server · signed out · signed in + delete · sign-out; frames `s16-account-*`). On a host with no server the page says so and still shows the way back; signed out it offers exactly the providers the host configures (the probe mocks two), the passkey block and the username form; signed in it names the player; Delete asks for confirmation and sends `DELETE /api/account` with `{confirm:true}` and `x-sync-user`. No email field exists anywhere. The page never touches the browser's storage — saves on the device stay whatever happens there. Two lines were added to his copy: "Signing in is optional. Everything works on this device without an account…" (the Owner's rule 6) and "Use the same sign-in method next time — two methods make two accounts" (the seats' launch default; REPORTED as his server's behaviour).

### 3.2 · Contrast — no known failures, measured
**VERIFIED** (`scripts/contrast-receipt.mjs`: 616 pairs, 0 holes — `receipts/contrast-receipt-s16.{json,md}`). The Owner's ruling ("w89 is a guideline. no failures in cloudflare launch ideally. Improve.") turned the S15 battery's six *named* holes into fixes:

| Pair | S15 | S16 | How |
|---|---|---|---|
| gold words on pale rose (light) | 1.51:1 | **5.15:1** | a text gold, `--gold-ink` (w89's own dark gold `#8a5f18`); every one of the 62 places w89 painted words in its metal now reads the ink — the metal stays in the ramps and the sheen |
| gold words on the white panel | 1.65:1 | **5.63:1** | same |
| body ink on plum (dark) | 3.17:1 | **8.78:1** | the dark sheet never set `--text` (w89's live behaviour); it does now, `#d4a8b8` |
| Ravens dark · Chargers light · Dolphins light team inks | below AA | **4.82 · 4.53 · 4.66** | the team ink walks toward the neutral until it reads, instead of stopping at a fixed 55% mix |
| a pill label on the ramp's darkest stop | 2.96:1 | **4.87:1** | `--on-gold` darkened; no label sits on the darkest stop any more |
| the success / error inks | 3.43 · 4.29 · 3.87 | **≥ 5.6:1** | per-mode `--good` / `--bad` |

Two things the measurement found that no seat had named: **the takeover.** Under a chosen team, w89's recipe repaints the golds with the team's solved colours — and a dark ink on a dark team accent cannot read. The TOP badge, the OVR bubble, the pressed mode pill and the DRAFT hero were all unreadable under, say, the Bears. Now every fill that carries text is the **house metal** (`--house-gold*`, never remapped), and under a takeover the hero and the active pills become neutral chips outlined in the team accent. Accents are also solved against the hardest surface words sit on (`panel2`), which lifted fourteen teams from 4.2–4.4:1 to AA on the dark panels. The contrast battery no longer carries named holes: any hole fails it, and a planted break (a `--gold2` word, a 3:1 ink) turns it red.

### 3.3 · Legends — the Owner's tiers, with no score
**VERIFIED** (`batteries/legends.battery.mjs` 16/0 with 8 in-process falsifiers dead; `scripts/probe-legends.mjs` 9/0 — a season played to its end through the real UI records the row and fires the toast). The Owner's ruling (2026-12-30): no numeric legend score; per team, bronze · silver · gold · legendary (20-0), by how far the player gets in the playoffs. **My proposal (A):**

| Tier | Earned by | Caption on the badge |
|---|---|---|
| Bronze | reaching the playoffs | "reached the playoffs" |
| Silver | winning a playoff game (a conference title lost in the Super Bowl is silver — its caption says "reached the Super Bowl") | "won a playoff game" |
| Gold | winning the Super Bowl | "won the Super Bowl" |
| Legendary | a 20-0 season — every game won, the title included | "a 20-0 season" |

Why gold is the title and not the appearance: with legendary reserved for 20-0, a 19-1 championship must be gold, so the championship cannot share a tier with the runner-up. The alternative on file (Solar's: gold = reached the Super Bowl) is one switch — `TIER_MAPPING.gold.when = 'super-bowl'` — and the battery proves the switch changes the outcome (G4). The mapping is data; the Owner ratifies it without a code change.

Where it lives: a local ledger (`sim:nfl:legends`) of seasons the player actually finished on the device — the row is written the moment a season ends, from the shell's own season payload (the engine's `userOutcome`, playoff wins counted from the recorded scores exactly as the Architect's server derives a run). Nothing is fabricated: the empty state says "No legends yet — finish a season" and how tracking begins. The Legends screen (a dock tab; new surfaces are approved) shows the key, all 32 teams with their tier, and the tiered teams with caption, seasons and best record; the team pills on Team Select carry the tier word as a badge; the first time a team reaches a new tier a quiet toast names it. Colour is never the only signal — every badge carries the word and a screen-reader label. Signed in, the account's season results (`/api/stats`) merge in as minimum tiers; the server's `legendPoints` is never read. Playing unsigned always works — the soft line says the legends live on this device and signing in carries them elsewhere.

**Season by season.** Below the tiers sits the career list: every season finished on this device, the most recent first — the team, the year, the regular-season record, the tier that season earned with its caption, the playoff run as the results support it (`playoffs 3-1`; a row recorded before the games were stored reads `3 playoff wins` — its losses are never guessed), and the month it finished. The first page shows the latest ten; *Show all N seasons* opens the rest. A server fold is a tier, never a season, so it never appears here. No score anywhere: a record is a fact, not a ranking. **VERIFIED** (`legends.battery.mjs` G11–G14 with three more falsifiers dead; `probe-legends.mjs` L6 at 390 light and dark and at 1280 — newest first, the first page of ten, the toggle, no mid-word split, no horizontal scroll).

### 3.4 · D6 — the board reads as a card
**VERIFIED** (board battery 24/0, visual 18/0 at the final bytes; frames `s16-board-*`). The row players see most: the name in Cinzel, the position as a chip, the team as a colour dot beside its name (on a phone the dot alone carries the team — the name stays for screen readers), the OVR in a bubble in three bands (90+ the house gold filled · 85–89 gold-ringed · below cream-ringed), and the two decision numbers — Wins and Priority — large, bold and tabular, with gone odds the quiet third column. Every class, text node and accessible name the batteries read is unchanged; long names wrap at the space, never mid-word at 390.

### 3.5 · D5 — atmosphere, more dynamic, never noisy
**VERIFIED** (frames `s16-recap-1280-light.png`, the reduced-motion pair). The Owner's standing rule ("always should strive to make the project more beautiful and dynamic"), on one strong surface first: the draft recap. Behind "Can you go 20-0?" a slow sunburst turns, one beam sweeps, and fourteen gold embers rise — pure CSS (transform and opacity, nothing loaded before interaction), the house gold so it reads under any team. Under reduced motion the overlay leaves at once as the S15 law requires; when it is on screen nothing moves and the embers are a still field of sparks. The second surface is the sky: under a chosen team the first glow takes the team's own accent at 5% (measured against every body ink for all 32 teams — the receipt's team-wash rows). The draft board stays quiet: no motion was added where a player is deciding.

### 3.6 · Found on the way
- **The top bar could clip at 1280** — a long status ("Restored from autosave · 20 picks in · Continue the draft") plus the dev chip pushed the cluster past the viewport (the evidence shoot's first pass). The cluster now shrinks and wraps on any width.
- **A deep link on a cold boot was ignored** — `#/legends`, `#/account`, `#/guide` all landed on Team Select. A fresh boot now honours the link; a boot that restores a draft or a season still lands where the restore puts it (the S29/S30 laws).
- **The two-tab gap, made visible.** The Architect's note ("two open tabs of the game can write over each other's local saves — the saver compares revisions within one page only") is now a measured fact: `scripts/probe-two-tabs.mjs` reproduces the overwrite in two real tabs (6/0). The fix is his (proposal P1 in the integration notes); the shell's share is a calm notice in the other tab — "This save just changed in another tab… Reload" — never a silent overwrite the player cannot see.

### 3.7 · The frame budget — measured, and the stall it found
**VERIFIED** (`scripts/frame-budget.mjs`; `receipts/frame-budget-s16.{json,md}`; composite step 8m). The convention is named in the receipt: a phone at 390×844 with 2× pixels and the CPU throttled 4× through the DevTools protocol (the convention Lighthouse's mobile run uses for a mid-range phone), and a desktop at 1280 with no throttle. Headless Chromium draws in software (no GPU), so scenes are read against each other on one device, not as absolute phone numbers.

- **Frames.** The recap's atmosphere — the sunburst, the beam, fourteen embers — holds a 16.7 ms median frame on both devices, the same as the quiet board scrolling, with zero frames over 50 ms and zero long tasks in a 3.5 s window. The atmosphere costs the main thread nothing.
- **Boot.** Team Select is on screen at 440 ms on the throttled phone (two long tasks, 209 ms in all, the longest 131 ms) and at 148 ms on the desktop.
- **The finding.** After every DRAFT tap the page froze: one main-thread task of **2,518 ms** on the desktop — about 9.5 s at 4× throttle — during which the landed pick and its toast could not paint. A CPU profile and a node timing split the cause: the engine's PICK dispatch takes **2 ms**; the time is the shell's own gone-odds replays, thirty simulations of the picks between the user's turns, each simulated pick scoring the whole pool.
- **The fix** (`port/goneOddsBatched.ts`; node-battery law M38). The engine's `goneOdds` forks its random stream per replay, so the same thirty replays run in small batches across tasks and recombine to the identical map — proved entry for entry at four batch sizes — and a sort or a valuation change re-publishes the current replays instead of running them again. The board publishes at once on the previous replays, **marked updating** (a dotted underline on GONE% and Priority in the same ink, the words in the screen-reader label, the method text saying where the figure is from), then publishes the fresh odds when they land; the autosave is written again with them so the stored ring matches the board the player sees. Measured after (the composite's own receipt): the landed toast paints a median **155 ms** after the click on the desktop (0.5–1.6 s on the throttled phone); the longest task left is **188 ms** (717 ms on the phone); where replays are due the odds complete 2.5–2.7 s after the click on the desktop and 9.7–10.4 s on the phone, while the page keeps answering — and at once when the player picks twice in a row, for then there is nothing to replay. While a draft's first replays run the board area reads *Setting the board…* instead of standing blank.
- **What it does not change.** The work is the same thirty replays, so a throttled phone still waits about ten seconds for its odds — responsive, and marked. Shortening that is a product decision: fewer replays or a cheaper replay policy change the numbers the board shows, and a Worker would break the single-file build. It is proposed to the Architect as P7 and to the Owner as a default to keep (§9).

## 4 · The palette after the fixes — what moved, what did not
Nothing that was already readable moved. The brand golds are untouched in every ramp, the sheen, the marquee and the hero; `--zcream` is never recoloured; the team chips stay the Owner's three hexes. What moved: gold *words* (now the ink), the dark body ink, the status inks, the team ink's pale form, the accent solver's target surface, and the ink on text-bearing fills. The receipt lists every pair with its ratio; the before/after table is §3.2.

## 5 · Muse's questions (and GPT's, and Particle's)

**Is the seats' reading right?** Yes, every item, and I measured each one myself: 33 OK · 4 RED at the S15 bytes with the sidecar mechanism; `/account/` absent from the build; the bundle figure mislabelled (the S15 report now carries the correction — 281,615 B raw at those bytes); the dist one regeneration behind its source; the anchor count 17.

**Sequencing.** A quick baseline early (the node suites and the palette receipt), then the product work in vertical slices each with its own receipt (the account page → contrast → legends → the board → the atmosphere), then the convergence pass once at the final bytes. The palette work did **not** need its own sitting: it is a token change with a measurement attached, and doing it before the atmosphere meant the new surfaces were born readable.

**The legend mapping** — proposal A, §3.3; the switch is one line.

**What "finished" means** — §10.

## 6 · Verification — every claim with its receipt

All run on the final bytes by the one uninterrupted composite (`bash scripts/acceptance-run.sh`, 38 steps, no step stopped) — its terminal marker reads **`ACCEPTANCE RUN COMPLETE — every step exit 0`**; the receipt is `ACCEPTANCE-RECEIPTS.txt`, the attestation `receipt-attestation.json` (tree `ed29cb38349e…` at finish). The claims gate at these bytes: **39 OK · 0 RED** (full) and **23 OK · 0 RED · 16 skipped** (packaging) — `receipts/` carry both runs. The same packaging phase run on a fresh extract of the zip — the package exactly as it is received — reads **23 OK · 0 RED** too (§7).

| Suite | Result | What it proves |
|---|---|---|
| engine tests (the pin's own) | 430/430 | the pin `408410477` is intact — byte-identical to Claude's tip |
| node battery | 38/38 | the M-laws: one door, the seam golden, the truthful stamp; the takeover remap law names `--gold-ink` and protects the house metal; **M38 (new)** the batched gone-odds replays equal the one-call replays entry for entry at four batch sizes, a retired loop resolves null; N26's two source pins were re-anchored to the batched call (the value is still announced, the meta still rides from the engine) |
| contrast guardrail | **2/0** (was 2/0 with six named holes) | 32 team inks × 2 modes + 16 token pairs — any hole FAILS now |
| **contrast receipt (new)** | **616 pairs · 0 holes** | tokens × 2 modes, the 32 takeovers × 2 modes (accent as words, the active pill, the team ink, the team wash), text 4.5:1 / borders 3:1 — `receipts/contrast-receipt-s16.{json,md}` |
| Wave B node laws | 12/12 | one law per theme; the seam card agrees with the seal |
| **legends battery (new)** | **20/0 · 11 falsifiers DIED** | the mapping, the 20-0 law, a team keeps its highest tier, the mapping is data, the ledger, no score, SR labels, the server fold, the rise; **G11–G14** the career list (newest first, no server row, each row its own tier, the playoff record the results support) |
| shell battery | **57/0** | the M-laws in the browser: the boot path, the uniform board, the cinematics, the glass panel, L-ERR, L-CLIP at 390 (the D6 row included), the offline tent through the gate; S3 and S37a now wait for the board to publish instead of reading a fixed 600 ms — the replays run in batches since §3.7 |
| board battery | 24/0 | the uniform card row, the pulse and the sheen, TOP badge, the toast truth, keyboard |
| slot battery | 28/0 | the draft-position picker end to end |
| visual battery | 18/0 | top-three at named seeds, the 390 walk, identical boards |
| sync shell battery | 13/0 | the REAL `createSync` over an in-memory transport: every chip state, held slots, adopt/keep-separate, the host without a server |
| boot-loader probe | 17/0 | every boot through the loader; `file://` gate → upload → reload; publishability (zero player data in dist) |
| **account page probe (new)** | **9/0** | `/account/` 200 with its four views; his `account.js` byte-identical (blob `d051e15a…`); the look ships; no server / signed out / signed in + the delete flow's exact body and header |
| **two-tabs probe (new)** | **6/0** | the page-local revision gap reproduced in two real tabs; the shell's notice, Reload and Keep-playing; sync and dataset keys never raise it |
| **legends probe (new)** | **15/0** | the empty state; a seeded ledger at 390/1280 light/dark (no mid-word split, no horizontal scroll); the team-pill badges; **L6** the career list with twelve seasons (a first page of ten, the newest first, *Show all*, a row from before the playoff-games field); a season played to its end through the UI → the ledger row + the earned toast; the dock |
| **evidence shoot (new)** | **43 frames · 0 fail** | home · armed · board · account · legends · the career list · complete · season hub · standings · share at 1280/390 light/dark, the welcome, the recap with its atmosphere, the reduced-motion pair — zero console errors, no horizontal scroll (`deliveries/evidence/s16-*.png`, `s16-frames.md`) |
| **frame budget (new, a receipt)** | **2 devices · 4 scenes · 0 holes** | the atmosphere at 16.7 ms frames with no long task; boot 440 ms / 148 ms; five picks: the landed feedback (155 ms median on the desktop), the odds complete, the longest task between (188 ms) — phone 390 at 2× under 4× CPU throttle, desktop 1280 (`receipts/frame-budget-s16.{json,md}`) |
| receipt falsifiers F0–F14 | every law DIED · 0 tautologies · 0 could-not-run | the node laws can fail |
| shell falsifiers FA–FF | 6 DIED | FC's mutation strengthened this sitting: the D6 grid's shrinkable team column is pinned in the mutation, so "the desk grid at 390" still reaches S25b |
| board falsifier | every case DIED | the uniform-board laws can fail |
| slot falsifier | DIED | the slot-ignored mutation fails B1+B3 |
| anchor check | CLEAN (17 anchors) | every falsifier anchor present at these bytes |
| spaced-path gate | **PASS** | the gates run from a path with a space — `receipts/path-portability.log` exists for the first time |
| slice battery | 29/0 · 10 skip · 3 deferred | unchanged |

**Measured by command at these bytes** (`stat`, `gzip -9 -c`): JavaScript **299955 B raw / 106220 B gzip**; CSS 179473 B raw / 96385 B gzip; `dist/single.html` 479978 B; plus `dist/account/` (3 files) and `dist/fonts/` (2 woff2, 41 KB). The dist holds zero player names (39 probed in the quick probe, the full 1,953-name sweep in the composite's B8).

**Re-run order on a fresh copy** (the order that converged; each earlier attempt is on record in the receipt): place the three CSVs in `data/nfl/` → `node scripts/write-sidecar.mjs` → `node scripts/regen-manifest.mjs` until `gate-manifest` passes → `node scripts/close-out-chain.mjs` (it regenerates the seam card the composite's step 3c reads) → `bash scripts/acceptance-run.sh` → `close-out-chain` → `verify-spaced-path` → `close-out-chain` → `check-claims --phase full` → `bash scripts/package-zip.sh` (the zip, then its verifier and packaging gate on the extracted copy).

## 7 · Convergence — the tree certifies itself

The four S15 REDs were the packaging ritual run in the wrong order. The order that holds, and why each RED cannot return:

| RED (S15) | Mechanism | S16 |
|---|---|---|
| `seal-count` | `SHA256SUMS-S15.txt` did not exist when the seal was generated, so `manifest-facts.json` never named it in `skipped[]` | **the sidecar exists from the first regen** — `SHA256SUMS-S16.txt` is written over the product bytes before the composite starts, so every later regen lists it by name (the seal never hashes it) |
| `state-blocks-fresh` | the state blocks were rendered before close-out regenerated the bytes | the chain renders them last, at the final bytes |
| `acceptance-covers-this-tree` | the attestation predates the delivery edits | the composite runs once at the final bytes; nothing in the product tree changes after it (the sidecar excludes the meta layer, so writing its final content cannot move the tree) |
| `path-portability` | the spaced-path receipt never existed | `node scripts/verify-spaced-path.mjs` runs in the close-out chain; its receipt is in `receipts/` |

The claims gate at the shipped bytes: **§6**. `regen-manifest --check` is read-only now (two reviewers were bitten by a "check" that wrote). The composite grew by seven steps (8g–8m: the contrast receipt, the legends battery, the account, two-tabs and legends probes, the evidence shoot, the frame budget).

**A fifth RED, found at the resend.** The first package read **1 RED as received**: run on a fresh extract of the zip, `seal-verifies` said "542 OK / 0 FAILED / 3 missing" — the seal lists the three ratings CSVs, which the zip deliberately leaves out (the seats' default, no player data in a delivery). It was green in the working tree only because the CSVs were there, and the packaging script never ran the gate on the extract. Both are fixed: `tools/verify-package.mjs` now reports those entries as *not shipped* — only a dataset CSV under `data/nfl/` that `PLACE-DATASET-HERE.md` itself names, and only while that note is on the tree; any other missing file is still MISSING, exit 1 (four planted failures each stay RED: the note removed, another file missing, an unnamed CSV, a tampered CSV); and `scripts/package-zip.sh` builds the zip and runs the verifier and the packaging gate on the round-trip extract, refusing to finish on a RED.

**The delivery tree carries no player data.** The three ratings CSVs are excluded from the zip (the seats' default; `data/nfl/PLACE-DATASET-HERE.md` says what a re-run needs). The built dist holds zero player names (the boot probe's publishability law, 39 names probed, 0 found — and the probe's full 1,953-name sweep in the composite).

## 8 · Not built — and what each waits on

| Item | Why not | Waits on |
|---|---|---|
| **Hosted share links** (a public page for a season) | the shell's Share screen is the local brag card; his `shareRun`/`shareSave` have no surface yet. Designed: run-only at v1 (eight of nine seats), a one-constant switch, the privacy sentence that depends on it | the Owner's share-scope ruling (default run-only); then one sitting |
| **A shorter wait for the board's odds** | the thirty replays are the same work (2.5 s on the desktop, about 10 s on a throttled phone); the page no longer blocks on them, but fewer replays or a cheaper replay policy would change the numbers the board shows, and a Worker would break the single-file build | the Owner (the replay count — default keep 30); the Architect (P7: a replay-range entry point, or a cheaper replay policy) |
| **A frame budget on a real phone** | the receipt is headless Chromium with software rasterisation; the throttle convention stands in for a mid-range phone | a device (the Owner's or the seats') |
| **The top-three tie row** (a fourth highlighted row on an order tie) | the written rule keeps the honest tie | the Owner (default: keep) |
| **The two-tab saver fix** | the engine's saver is the Architect's | Claude — proposal P1 |
| **`playoffWins` per franchise in `/api/stats`** | the server fold is his | Claude — proposal P2 |
| **Recovery / linking, the provider mix, the privacy note, the "go" words** | the Owner's and the Architect's | the Owner; Claude |

## 9 · Decisions this work waits on

**For the Owner** (a default each; nothing is blocked):
1. **The legend mapping** — default proposal A (§3.3).
2. **The top-three tie row** — default: keep the honest tie.
3. **Share scope** — default: run-only at v1.
4. **Recovery and linking** — default: two methods are two accounts; the pages say "use the same sign-in method next time".
5. **The gone-odds replay count** — default: keep thirty (the numbers on the board are the product; the page no longer waits on them).

**For Claude** — the five questions and proposal P7 in `docs/CLAUDE-INTEGRATION-NOTES-S16.md`, and the behaviour matrix in `docs/SYNC-BEHAVIOUR-MATRIX-S16.md` (the Owner's ruling 7 delegated the five sync behaviours to us; the matrix marks every row agree / open / Owner).

## 10 · What "UI/UX finished" would mean, in my words

A player can arrive cold on a phone and reach the DRAFT button without an account, a dataset prompt or a tutorial; every word they read passes AA in both themes under any team; the board reads at a glance and the top three explain themselves; the season, the playoffs and the title each land on a screen that says what happened and what is next; the account page opens from every link that names it and never promises a recovery the server does not have; two tabs cannot silently overwrite a save; a tap on DRAFT is answered at once, on any device; and the zip's own gate is green at the exact bytes it ships, in the tree and in the zip as received. After this sitting those are true and lawed; the two-tab overwrite is made visible but not fixed (his saver); the hosted share link is the next sitting's work.

## 11 · Delivery

One zip: `zai-s16-finish-2026-12-31.zip` with `SHA256SUMS-S16.txt` beside it (the product bytes; the meta layer and the dataset are excluded by design). It supersedes the first package of that name (sha256 `7f9de399…`, never delivered). Verify with `sha256sum -c SHA256SUMS-S16.txt` inside the extracted tree; `node tools/verify-package.mjs .` and `node scripts/check-claims.mjs --phase packaging` are green on that extract as it is (the three dataset entries read *not shipped*). `bash scripts/package-zip.sh` rebuilds the zip and runs both on the round trip. `npm ci && npm run build && npm run distfile` reproduces `dist/`; place the three dataset CSVs in `data/nfl/` and `bash scripts/acceptance-run.sh` re-runs the composite. Nothing was pushed.
