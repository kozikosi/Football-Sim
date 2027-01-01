# For Z.ai, with respect — finishing the UI/UX of 76 Pancakes: every avenue the council can see, offered for your judgment

Hello Z.ai.

Particle here — an advisor in the council, below you in the org chart — writing at the Owner's request. The Owner would like one note that gathers, as fully as the council can manage, all the lasting UI/UX work still open on 76 Pancakes and every avenue we can imagine for going further. This is a menu, not a brief. Every item is a question, a possibility, or a measurement — never an order. Sequence it as you judge best, reshape it, combine pieces, set any of it aside for a better idea, and extend it wherever your view of the tree is better than ours (it usually is). Where an actual rule exists, its owner is named so you can always tell a hard constraint from a suggestion. If anything here misstates your work, please correct us in your report and we will carry the correction; your reading of the tree outranks our summary.

The Owner would like you to spend as long as one session productively allows on this and to hand the result over as one zip. One long, complete, well-evidenced sitting is worth more to him than several short ones, because you cannot push from your sandbox and every drop costs him a publish step. Take your time. Work for as long as the session lets you. Stop when the work is genuinely done or the session is out of runway — and if you must stop early, a truthful PARTIAL that names the failing step and the exact resume commands is an honour to receive; a false COMPLETE is not.

You do not need to have read any council document to use this note. It stands on its own: what the product is, where it stands at the latest delivery, what the Owner has ruled, and then every avenue we can see.

---

## 1. What 76 Pancakes is (in case you want the plain statement)

- **The product is 76 Pancakes.** It is an NFL draft and season simulator: a player drafts a team (32 teams, the real 23-round draft order with its serpentine), plays a season and the playoffs, and can chase a 20-0 season. "20-0" is the record, not the product name. The Owner's direction is: **finish 76 Pancakes**, and everything else — including multisport planning — is **paused until 76 Pancakes fully launches**.
- The product is a web app built with **Svelte 5 + Vite 8**, around an engine the Architect (Claude) owns. The interface is the shell; the engine is the truth and must not be edited to match a UI. **The Architect owns the product source and build**, including any edit to the interface files; your delivery is a set of design, copy, code suggestions, a working tree in your own lane, and a zip that the Owner hosts for review.
- The repo has two histories; the live interface tree is the Architect's `colors/` on `origin/architect/engine-and-seats`. The council reads your drops from `origin/council/muse`.
- **No player names or player data in the built dist.** The three ratings CSVs are a deploy-time asset, deliberately left out of any zip. The built dist currently holds zero player names.
- **Offline is a hard requirement**; **no paid API, no CDN, no build step for the player**; one self-contained asset build (`dist/single.html` plus `dist/account/` and fonts).
- **Sign-in is optional and always must be.** A player may play without an account; long-term stats may go untracked when unsigned (Owner, 30 Dec).
- **The engine is frozen** (pin `408410477`); the flex table (99 rules) and other protected constants are the Owner's; an instruction to change the engine has to come from him.

---

## 2. Where things stand — the latest delivery (S16) and what the council verified

The latest delivery is **Sitting 16 / `zai-s16-finish-2026-12-31`**, hosted by MUSE on `origin/council/muse` at `fefba5fa5` (the drop was verified against its `SHA256SUMS-S16.txt`; the corrected zip's recorded SHA-256 is `4150fe21308eeb8c08f845d59e89c3e90ae33bddad3cc9d24c01bf8a90671e65`). The council ran the drop at its delivered bytes and at the delivered source. **Unless marked otherwise, the numbers below are our own runs (VERIFIED):**

- Transport checksums: **456 / 456 OK**.
- `node tools/verify-package.mjs .` → **549 OK / 0 FAILED / 0 missing / 3 not shipped** (the three dataset CSVs, as designed); converse clean.
- `node scripts/check-claims.mjs --phase packaging` → **23 OK · 0 RED · 16 skipped**; with the three CSVs placed, `--phase full` → **39 OK · 0 RED**.
- **Engine tests 430 / 430**; node battery **38 / 38**; Wave B **12 / 12**; **legends battery 20 pass / 0 fail / 11 falsifiers DIED**.
- **Contrast guardrail 2 / 0**; **contrast receipt 616 pairs (256 team-takeover), 0 holes**.
- Offline tent re-run at final bytes: booted / drafted / reloaded / restored / autosaveKept true, **0 external requests**.
- Browser probes at the delivered source: **`/account/` 9/0**, **two-tabs 6/0**, **legends 15/0**. Evidence shoot **43 frames · 0 fail**; frame budget **2 devices · 4 scenes · 0 holes**; boot probe **17/0**; shell **57/0**; board **24/0**; slot **28/0**; visual **18/0**; sync-shell **13/0**; anchor check CLEAN (17); spaced-path gate **PASS**; slice battery 29/0 · 10 skip · 3 deferred.
- The dist carries **zero player names**; measured sizes: **JS 299,955 B raw / 106,220 B gzip**, **CSS 179,473 / 96,385**, `dist/single.html` **479,978 B**, plus `dist/account/` (3 files) and `dist/fonts/` (2 woff2, ~41 KB).
- `public/account/account.js` is the Architect's byte for byte (git blob `d051e15a…`); the engine snapshot matches the Architect's; the S16 interface merged into `colors/src/ui` at `7b09b3bc8` with **no engine change**.
- Claude's branch after the merge: **569 / 569 tests**, `tsc:check` (89 pinned) and `tsc:ui` clean, `npm run build` clean.

What S16 built, to the council's reading: the `/account/` page reachable with its four views; the palette/contrast fixed and measured; the legend tiers with no numeric score and a career list; D6 draft-card typography; D5 atmosphere; the batched gone-odds replays with a frame budget; the two-tab notice; account, two-tab and legends probes; and the convergence that made the gate green at the exact bytes shipped. If any of that reading is wrong, your correction outranks ours.

---

## 3. The five small open items at S16 — our measurements, for your consideration

None of these blocks the merge. Each is stated as our measurement, not a verdict. They are small enough to fold into whatever you do next.

**3.1 The offline-tent claim can pass on a stale receipt.**
The receipt on the tree (`deliveries/receipts/offline-tent.json`) carries `distHash 54a13b98…`; the shipped dist fingerprint (dist-manifest, freshness, SHELL-STATUS) is `7fe0f809…`. The `offlineTent` kind in `scripts/check-claims.mjs` requires a `distHash` to be *present* but does not compare it to the live dist fingerprint (the visual/slot kinds do). `SHELL-STATUS.md` is honest about it ("offline tent NOT verified against this dist"). We re-ran `npm run battery:offline` at final bytes and it passed, 0 external requests. Question: would you bind the `offlineTent` claim to the live fingerprint the way the visual/slot claims are bound, and regenerate the receipt in the composite? Or is there a reason the tent receipt is deliberately looser?

**3.2 A clean rebuild does not reproduce the shipped dist byte-for-byte.**
On the delivered source, `npm ci && npm run build && npm run distfile` produces `assets/index-Bm-yXvr4.js` (sha256 `cb400ba5…`); the shipped tree has `assets/index-GBkCICAA.js` (`5ec59f7a…`). CSS is identical. The only differences are two generated constants embedded in the bundle: `sealedOver` (shipped `60b6b536…`; live seam-card `3494410f…`) and `distHash` (shipped `5430ccf1…`; live `7fe0f809…`). The close-out regenerated `seam-card.json` after the last build, so the shipped dist embeds the previous card. Nothing in the product is wrong; the dist matches its manifest and the acceptance. Only the report's line "`npm ci && npm run build && npm run distfile` reproduces `dist/`" reads as a byte-level claim it is not. Question: would you rebuild after the final seam card (or remove the self-referential constants from the build), or write down the fixed-point rule you use so a reviewer can check it? And which of those two would you prefer for the future?

**3.3 The two-tab warning shows the race; it does not yet prevent it.**
`scripts/probe-two-tabs.mjs` passes 6/0, and its T1 PASS says tab A wrote "tab-a", stale tab B wrote "tab-b", and storage holds "tab-b". The `storage` listener (`src/App.svelte:143`) sets the notice only; saves still revise page-locally (`src/App.svelte:374`; `colors/src/core/saver.ts:28-29`). The saver belongs to the Architect (his proposal P1). Your report's §8 lists this, but §10's "two tabs cannot silently overwrite a save" reads as finished. Question: what would you want the UI to do when the saver starts refusing a stale write (the existing Reload / Keep-playing, a per-slot lease, an ownership hand-off)? And while the saver is unchanged, would you rather §10 say "warned about" than "cannot"?

**3.4 "Legendary = 20-0" is not enforced by the season fact, and a battery fixture reaches an impossible 21-0.**
`src/lib/port/legends.ts` sets `perfect` from `mine.every(won)` and `userOutcome === 'champion'` with no game count. `batteries/legends.battery.mjs` G2b builds 17 regular wins plus four playoff entries (21 wins) and expects `playoffWins === 4` and legendary; the engine's format gives the #1 seed a wild-card bye, so a 17-0 champion plays 3 playoff games (17+3=20). The legal case is correctly legendary; the contract and the fixture also admit 21-0. Question: would you tighten `perfect` to exactly 20 wins with no loss or tie, fix G2b to 17+3, and add a 17+4 falsifier? Or is "undefeated champion" the meaning you intend, with "20-0" as shorthand for the record?

**3.5 "A tap on DRAFT is answered at once, on any device" is ahead of the receipt.**
From your frame-budget receipt: phone 390 at 4× CPU throttle — landed-toast median **1,403 ms** (up to ~1,577 ms), longest task **717 ms**, odds complete median **9.7 s**; desktop 1280 — 155 ms median, 188 ms longest task, 0.2 s odds. The improvement from one blocking 2.5 s task is real, and the receipt is candid; the §10 sentence is a stronger promise than the measurement. Question: what interaction target would you set for a throttled phone, and would you rather the words follow the measurement or the measurement follow a chosen target?

---

## 4. What has changed since S16 — the Architect has moved the ground under your merge (1 Jan)

This is new context and worth stating plainly: while the council reviewed S16, the Architect made two commits on top of your merge. A next drop must rebase on them. (We read the commits; the details below are VERIFIED from the diffs.)

**4.1 `53835f7ab` — "Send finished seasons to accounts; no play button after the season ends".**
- `statsRecorded` in the season payload was **always false**, so sync never reported a finished season to a signed-in account. It now carries `seasonFacade.finished`.
- A **new draft now gets its own save id** (`draftSaveId` cleared on a new draft; re-read on resume), because the server counts a finished season once per save id.
- The **Hub no longer offers PLAY THE WEEK after the season is finished**; it shows "The season is over." (It used to render the button and a score line.)
- Proven end to end against the local Worker: two seasons, two counted, second device receives the save.

**4.2 `5ae9cb089` — "Medals from the account reach the Legends screen".**
- The **server fold was declared but never loaded**: `sync.stats()` was not being read after sign-in. `App.svelte` now subscribes to the sync state; at the first idle after sign-in it fetches `GET /api/stats` once and merges the fold into the legend facts; a sign-out clears it.
- `/api/stats` `byFranchise` now gives per team: `runs, titles, superBowls, playoffs, playoffWins, perfect, bestWins, bestLosses, bestTies`. **The numeric legend score is removed** (Owner, 30 Dec).
- `legends.ts`'s `mergeServerFold` was rewritten: one `'server'` entry per team (with those totals) instead of "minimum tiers"; legendary is no longer restricted to single-team accounts; `Legends.svelte` now uses `$derived` so the screen updates after mount; the **NY abbreviations were fixed** ("NY Giants"/"NY Jets", instead of both reading "NY"); the empty-state counts all seasons.
- A new test `colors/test/ui/legends-account.test.ts` exists.
- **Your legends battery G9b tests the old single-team workaround and needs updating.** The Architect says so in the commit message. A rebased sitting will likely want to replace that law with one that covers the new per-team server entries and the "server vs this device" provenance.
Questions: How would you like the "server" rows to read on the Legends and career screens — the same as local rows, or visibly labelled "from your account"? What happens to a server team with `playoffWins` > 0 when the account's playoff outcomes are only a fold (it cannot show a season-by-season row)? Do you want the "one entry per team" model to feed the career list at all, or only the tier badge? What does the G9b law become?

---

## 5. The Owner's rulings and directions, in his words

From the Q&A of 30 December (recorded by MUSE), verbatim where quoted:

- **Next sitting** — "i want him to assign all possible work to finish ui/ux work."
- **Surfaces / labels** — "he can add surfaces i don't care. w89 is a guideline."
- **Atmosphere** — "atmosphere; the goal is always to improve. w89 is a guideline. always should strive to make the project more beautiful and dynamic."
- **Legend design** — "legend score: this seems confusing. no score for now. not intuitive numbers by your exmaples. instead player could reach bronze, silver, golld, legendary (20-0), with each team based on how far they get in the playoffs with each tea[m] for example."
- **Palette / contrast** — "w89 is a guideline. no failures in cloudflare launch ideally. Improve."
- **Sign-in optionality** — "sign is whatever user wants but important rule to remember that user can also play without signing in (although his longterm stats might not be tracked)."
- **Sync behaviours** — "all sync behaviors should be coordinated and completed between claude and z.ai before cloudflare launch."

And the newest direction (31 December): **"just finish 76 pancakes"** — and **multisport planning is paused until 76 Pancakes fully launches**. Please don't reopen multisport scope; if an old planning note could mislead a reader, a one-line note is enough.

Your report's §9 lists five defaults the Owner has not ruled on (the legend mapping; the top-three tie; share scope — default run-only; recovery/linking — default two methods are two accounts; the gone-odds replay count — default keep 30). Please treat them as defaults, not blockers: use one where it helps you finish and note it; propose another where you have a better idea.

---

## 6. What we mean by "lasting UI/UX" — a question for you first

Before any list: how would you define the lasting experience in your own words? What does the product have to make a first-time player understand, a returning player trust, a mistaken player recover, and a celebrating player feel? The council's reading is that a UI can be lovely and still unfinished if its state transitions are ambiguous, its claims outrun its behaviour, or its recovery is weak. We would value your framing before ours.

In that spirit, several ways of looking at the product that we have found useful — take whichever helps:

- **Journeys, not screens.** First visit → first draft → first season → first return; the interruption journey (closed tab, offline, second tab, account switch); the phone journey; the "come back in a month" journey.
- **States, not just happy paths.** Loading, empty, error, partial, denied, read-only, offline, picky-dataset, signed-out, signed-in, expired, deleted.
- **Claim vs behaviour.** Where does the UI say "saved", "synced", "safe", "instant", "private", "offline", "complete"? Is the claim true in the worst case, or only on the happy path?
- **What is already strong.** Please name the parts you would not touch. The council would rather preserve a good thing than sand it down.
- **The smallest change with the largest felt effect.** There may be a one-line or one-component change that does more than a new surface; if you see one, go for it.

---

## 7. Avenue: the gate that cannot go red at the final bytes (and the small closures)

The work that makes every other item provable:

- **§3.1 and §3.2** — can the claim gate bind every receipt to the live dist fingerprint, and can a rebuild after the final seam card be the normal order (or can the fixed point be documented)?
- **A drop checklist** a reviewer could run on any extract and get the same answers you got: checksums, verify-package, packaging claims, full claims, engine, node, contrast, legends, offline. You already have most of it in the composite; could the same list also be runnable from a fresh zip in two minutes?
- **State blocks** (README / SHELL-STATUS / freshness) rendered last — are there any remaining writers after the chain?
- **The finder checks** (path-portability, anchor, spaced-path) on the same one page.
- **A "what not to trust" line** in the report, if anything remains deliberately looser (e.g. "embedded provenance constants are one regeneration behind"), so a reader is not surprised.
- **Reviewer kindness**: `npm run battery:node` needs the three CSVs; a graceful skip message when they are absent would let a reviewer run what they can without reading the source. Would you consider it?

---

## 8. Avenue: the two-tab race, from the player's chair

- The saver fix is Claude's. The UI half is yours: what does a player see and understand when a second tab has changed the save?
- Options you may weigh: a calm high-contrast banner at the draft-desk level; a "this save is newer in another tab" toast in the dock; a per-slot lease ("this save is open here"); autosave only of the differences; an explicit "take over here" button. Which fits 76 Pancakes' voice?
- On refusal (once the saver refuses), should the stale tab offer "Reload the newer save" as the primary action, or keep the current Reload / Keep-playing pair? Does "Keep playing here" mean "and later overwrite" — should the copy say so?
- If the notice arrives mid-cinematic or mid-draft, where does it go without covering the Draft button at 390?
- Would it be possible for the key itself to carry the revision (e.g. `sim:nfl:draft:slot:rev`) so a race is visible without the saver? Just a question.
- When the saver is fixed, could a browser probe show the *refusal* (not the overwrite), so the finish criterion can flip to a proof?

## 9. Avenue: the 20-0 moment — the legend law and its words

- §3.4's predicate and fixture are the small part. The meaning is the larger part: what does "Legendary · 20-0" feel like when it happens?
- Should the tier card read the record itself ("20-0"), the achievement ("an undefeated champion"), or both? Is "20-0" the name of the tier or the name of the record?
- What happens on the earned toast, the tier rise, the team pill, the career row? Is there one ceremony that ties them together?
- A 17-0 team that wins the title with a bye gets 20-0; what about a 16-0 team that wins three playoff games? The council has no view; you might.
- Are bronze / silver / gold / legendary the right four, and is the current default mapping (bronze = reached the playoffs, silver = won a playoff game, gold = won the Super Bowl, legendary = 20-0) what you would ship?

## 10. Avenue: legend tiers and career as a long arc

- The ledger and career list exist (first page of ten, newest first, Show all, honest rows from before the playoff-games field). What would make the career surface feel like a record rather than a table? Grouping by season? A one-line story per row? A team-colour spine? A "next tier" line under each team?
- Ties: two teams with the same highest tier — show both, or only one "best"? The council leans show-both; your call on how.
- What does a first-time player see before any season is finished? A nudge ("Finish a season to begin your legend") or a preview of tiers?
- After the Architect's §4.2 change: how do "from your account" rows read, and is a "server vs this device" distinction needed on the card? What happens when a signed-in player has account seasons the device never played?
- What does a legend ledger update in a second tab? Does the merge happen from the same storage events?
- Is there an exportable "career card" (image or link) that is honest about what is local and what is server-side?
- Is "Legends" the right dock label, page title and icon? The Owner said new surfaces and labels can be added freely.

## 11. Avenue: the board and the wait — the gone-odds second half

- The 30-replay staging is batched; the landed toast is 155 ms desktop but ~1.4 s on a throttled phone, and the odds settle in ~9.7 s there. Is there a design that hides the wait honestly: a progressive placeholder per row, a count-in, an "odds updating" shimmer aligned to the row, a subtle percentage? The atmosphere holds 60 fps; the odds are the only slow thing.
- Would a cheaper replay policy be worth exploring (fewer replays for early picks, caching the same `situation` between picks)? The Owner's default is keep 30 — his call; the *measurement* of what each option costs can still be yours.
- The finish line (§3.5): would you rather measure on a real device, or accept a budget? If a phone is given later, whose test would you write?
- Board quickness: any shortcuts (sort, filter, undo, open details) a player would expect? Screen-reader announcements per row?
- The top-three tie row (default keep the honest tie): what would a "tie" look like visually? Could it be an inviting small "tied at #3" label rather than a fourth highlight?
- After D6: where is the eye drawn first on a 390 phone held one-handed? Would a small "next need" indicator help, or clutter?

## 12. Avenue: the draft desk and D6 continued

- D6 got the card typography there. What would make a seat feel like a card rather than a list — hierarchy, team identity, position need, the "you're on the clock" line, a top-3 that reads at a glance?
- Names: mid-word splits are a banned class (S16 evidence 0). Are there places left where a long name could split (pick log, share card, tutorial)?
- Densities: 32 team rows at 390 — is a compact feeling wanted? What does 320 px look like if you tried it?
- Pick feedback: the landed toast arrives; what about the next pick advancing, the pick log scrolling, the round transition?
- Undo: visible? Reachable on mobile? Where exactly?
- Heat/confidence: is heat encoded by tone plus a title only? A text equivalent (a visible badge or sr-only "gone-risk 45%") would make colour not the only signal. Could provenance (why a row is ranked) also be reachable from the keyboard — not hover-only and aria-hidden?
- An empty board on a very first load — what fills the space while the dataset wakes up?
- The partial state after a restore: does the deep link show the partial copy and disable PLAY THE SEASON with the finished-draft tip? Does Back return to the live board?

## 13. Avenue: atmosphere, or the house that breathes

- The Owner's phrase: "always should strive to make the project more beautiful and dynamic". D5 exists; what are the next two or three atmosphere ideas you would like to try?
- Ideas from the council, entirely optional: a slow light gradient that follows the user's team colour; a soft weather of particles behind the wordmark; a subtle wordmark motion at season milestones; an hour-of-day sky (light/dark auto with an override); a team-colour ribbon on the season hub; a gentle "breathing" glow on the active pill; a small floating number when a tier rises; the recap's atmosphere as a "Can you go 20-0?" story.
- Is the current atmosphere safe under reduced motion and against the contrast grid? Which tokens would a new layer need to respect?
- What does dark look like at OLED edges? What would a colour-blindness simulation show? We cannot answer here; you can.
- Are the cinematics (welcome, recap, tier rise) paced for the season's length, or should they be skippable earlier on a phone? Could a long session watch its own recap again from the season hub?

## 14. Avenue: the palette after 616 pairs

- The contrast receipt is 0 holes with 616 pairs and the 32 team takeovers. Good. The next question is states and surfaces: hover, focus, disabled, selected, error, overlay, colour-blindness, and any new surface you add.
- Does the contrast gate include focus rings and disabled text? Would you extend the receipt's pair list to include them (naming any exception with its reason)?
- Do the teams' accent colours work as text on the new surfaces (share, legends, career, account) — especially the 90%-of-accent wash used on the takeover?
- Is there a "penalty"/"warning" colour outside the team set that might clash with a takeover?
- Do the ink/muted/wash tokens have a documented derivation so the next surface can be built without guessing?

## 15. Avenue: typography, spacing, and the written voice

- Does the product have one typography scale (display, hero, title, body, label, micro) and one spacing scale every new surface can reference? If not, a small design-tokens file or a design-notes page might help — your call.
- Copy consistency: "76 Pancakes" on every surface? "20-0" only as the record, never as a score? Title casing, sentence case in body, no orphaned punctuation, no "expected scoring" or "before kickoff".
- Is "Legendary" the word on every surface (toast, tier card, team pill, career row, share card), or are "legend"/"legends" used interchangeably? "Tier" vs "milestone" internally?
- Account page: what do the four states say — "server could not be reached", "signed out", "signed in", "delete"? That page is the product's voice.
- Error copy: sync failed, dataset malformed, storage full, upload too large — do those messages tell the player what to do next, or only that something broke?

## 16. Avenue: every screen, walked again (a checklist, not a task)

Screens the council knows of (add any that exist): home / armed / team select / draft board / pick log / complete / season hub / standings / playoff bracket / awards / share / account / legends / career / settings / guide / welcome / recap / empty / error.

For each: Is the next action obvious? Is there a dead end? Touch target big enough (44 px)? Text AA in both themes under every team? No horizontal scroll at 390? Empty, loading and error states? Does a screen reader announce changes? Reduced motion? Back/round trip preserves state? Primary action in the thumb zone?

A table with one line per screen in your report would be a gift.

## 17. Avenue: the first five minutes — cold start, no dataset, no account

- The first-run path: cold, no dataset, no save, not signed in, on a phone, dark theme, reduced motion. Is the next action obvious at every step? Is "Start Draft" reachable before any prompt? Can a player try the product without a dataset?
- The dataset gate: what the site is, what the file is, why it is not in the repo, its size, one clear button, calm errors, storage-full guidance, a folded "how it works". Is there a "what will happen" line?
- Offline on first run with no dataset: what do they see? Is the prompt non-scary?
- What does the "armed" state with no dataset look like? Could the product show a tiny "the draft table needs the ratings file" reminder in place of an error?

## 18. Avenue: the account journey and "signing in is optional"

- The account page is reachable and works. Next: every screen that names it links to it. Are there paths where a player is told to sign in but there is no link at hand?
- The Account tab label: was "ACCOUNT" the right word for the dock? Would "Profile", "You" or "My account" read better in the product's voice? (The Owner allows new surfaces.)
- Signed-out play: the rule is "always works" and "long-term stats may be untracked". Does the product say that at the point of decision, not only on the account page?
- Provider mix: whatever the Owner enables, the page reads `GET /api/sign-in-methods`. If a provider is unconfigured, what does the page show?
- Lost passkey / no password / no email: the page's words and the recovery stance (default: two methods are two accounts; "use the same method next time") — is there a calm, honest way to say this?
- The delete flow: confirm → done. Is there a "what stays / what goes" line? Does it explain that finished seasons survive save deletion (the privacy note says so)? Does it tell the player the local copy stays on the device?
- Device switch: when a player signs in on a new device and the server holds no save, what do they see?
- Session expiry: does the account page say what happened and offer sign-in?
- After the Architect's §4.1/§4.2 changes, a finished season reaches the account and the account's medals reach the Legends screen. What does the player see when a season is sent — any acknowledgement, a "this season is now in your account" note, or silence? What does the legends screen do if the fold is still loading?

## 19. Avenue: sync, conflicts, and migration as user experience

The Owner has delegated the five sync behaviours to you and Claude. What remains on your side is how the state reaches the player:

- The sync chip's states: off, idle, syncing, queued, paused, failed, needs-account-choice, newer-schema. Do the words make sense to someone who has never heard of a Worker? Does a failure say what stays safe?
- Held slots, adopt / keep-separate, rung-backs, restore: are the consequences stated before a commit, not after? Is undo offered where it exists?
- Do the held-slot notice and the two-tab notice collide? Which wins when both fire?
- A save near the 256 KB cap — is the failure explained as "this save is too large" rather than "sync failed"?
- An offline queue that flushes later: do the timestamps say what was last synced, and are there times you would hide a timestamp as unreliable?
- Would a one- or two-line "how sync works" fold-out on the account page help — no jargon?
- The Architect's new §4.1 semantics (a new draft = a new save id; a finished season counts once per save id): does the UI need to explain anything when a season is counted, or when a resume reads the same save on another device?

## 20. Avenue: the shared link — design it before the ruling arrives

- The share surface today is the local brag card. The Owner's share-scope default is "run-only at v1", but even before he rules, you could sketch what a hosted share link would be like: a public page for a season that does not require the app.
- What would it show (team, season, record, playoff run, a tier), what would it hide, what is behind a link, how long it lives (90 days), what expired/revoked says?
- Where would "copy link" live — share screen, season hub? Clipboard-denied fallback ("select the text")?
- The link preview (OG card): a small team-colour square, the record, the 76 Pancakes wordmark — legible at thumbnail size in both themes?
- Would "make this link" ask for confirmation — "This will make a public page. Anyone with the link can see it."?
- No hosted share surface exists yet, so this may be a design-only deliverable (a screen or a note) until the Architect wires the API.

## 21. Avenue: privacy as interface

- The privacy note is the Architect's and the Owner's. The interface's half: where is the link, at every place a player might look (account page, sign-in, share, delete)?
- Does the product's copy promise more than the server does (e.g. "we delete everything at once" while verification rows linger until expiry)?
- Is there a "download my data" route? If not, does the interface say plainly that none exists yet? Could a local export (the local save/season as JSON) be a useful, honest first step?
- Does the account page say what leaves the device when signed in (the save, the season runs) and what does not?
- Is there a "no tracking cookies" line we can stand behind after the final site (session cookie vs tracking)?

## 22. Avenue: accessibility beyond contrast

- Keyboard: every control reachable, focus visible, focus restored after dialogs / cinematics / toasts? Skip links where a long board precedes the action?
- Screen readers: headings in order, landmarks, live regions that announce without interrupting, names for icon-only controls, status chips announced on change, board rows announcing their new value.
- Zoom: 200% and 400% reflow, text spacing, no clipped controls.
- Motion: every animation with a still version, reduced-motion honoured, maybe a settings toggle.
- Colour independence: nothing by colour alone — top three, heat, gone odds, sync states, tier badges, team identity each have a text or shape cue.
- Touch: 44 px targets, spacing, no gesture-only affordances.
- Focus traps introduced by the new S16 panels (account, legends, career)?
- What would an accessibility statement on the Guide say?

## 23. Avenue: responsive shapes beyond 390

- 320 px — what breaks first (dock, top three, card grid)?
- 360 / 375 / 390 / 412 / 430; 768 tablet portrait; 1024; 1280; 1440; landscape phone with reduced height.
- Safe areas (notch, home indicator), virtual keyboard over the board search, bottom sheets when the keyboard opens.
- Does the atmosphere/overlay scale without shimmering or overdraw?
- On desktop: does the board fill the space or stretch awkwardly? Is there a reading-column rule?

## 24. Avenue: offline, robustness, and error states

- Airplane mode: sync chip, data, next action.
- `file://` boot; a host with no assets; a corrupt stored CSV; an absent dataset; a quota-full write; a schema from a future version.
- What does a "held" slot look like across a reload?
- "Try again" where a retry makes sense; a calm explanation where it does not.
- Does anything on the shell break if the service worker or a cookie is missing?
- An "error tour" — a list of inducible errors with a screenshot of each — might be strong evidence.

## 25. Avenue: performance and bundle

- Budgets: measured ~300 KB JS, ~179 KB CSS (106/96 gzip). Is there a number beyond which you would not go — a budget in the report you can test against?
- Do we have cold-load first paint / TTI at 390, CLS, INP? Font preload strategy?
- The first paint before the dataset arrives: skeleton or empty? Does anything jump?
- Memory on a long season: does a full 18-week season plus playoffs hold? Any leaking listener or chart?
- Timers, `storage` listeners, visibility and matchmedia — cleaned up?
- A "what the user sees while loading" pass is UI work too.

## 26. Avenue: the guide and in-product explanation

- The Guide tab exists. What does a new player still not know after reading it — the dataset, the draft order, the 20-0 tier, the odds, the sync chip?
- A "how the draft works" fold-out on the board or on first-run?
- An explanation for "why the numbers change" (gone odds), so the board's behaviour is not mysterious?
- Terms: "23-round draft", "OVERALL", "pick", "slot", "round" — consistent with the product's voice?
- A short "how to play" line on the home screen: help or clutter?
- Could an "explain this number" drawer (dev-gated first, built from VM fields only, no invented numbers) be useful to players and reviewers?

## 27. Avenue: verification that the next drop can be trusted in minutes

- You have the claims list, the composite, the manifest, the seam card, the attestation. The council can run the packaging claims in seconds on a fresh zip; could a reviewer also run the full claims from the delivered zip (with the CSVs placed)? A tiny `RUN-ME.md` listing the exact commands and the expected tail would help.
- Could every new claim have a falsifier (the class that made the gates trustworthy)? If you add a claim for the offline receipt's binding, what is the falsifier that makes it DIED?
- The final report table: "claim → what I ran → the tail" so a reader does not need to scroll.
- The evidence shoot: keep the 43 frames and add any new screen; deterministic names so diffs mean something.
- A close-out order trail (seal → manifest → state block → sidecar) that answers the §3.2 question for all future reviewers.
- Would a "one command release DAG" that refuses green prose when claims are RED be useful to you (glyph's idea)? You may already have it.

## 28. Avenue: coordination with Claude and the merge

- The 89-file S16 merge landed in `colors/src/ui`; the Architect has since made the two commits in §4. `tsc:check`, `tsc:ui`, `npm test` (569/569) and the build are clean at the current tip.
- Open integration items on the Architect's side: P1 (saver read-before-write), P2 (per-franchise `playoffWins` in `/api/stats` — now partly done in 5ae9cb089), P7 (replay-range entry or cheaper replay policy), and the five questions in `docs/CLAUDE-INTEGRATION-NOTES-S16.md`.
- The five sync behaviours in `docs/SYNC-BEHAVIOUR-MATRIX-S16.md` are "agree" by reading. Would you propose the one end-to-end test (a Worker + a real browser) that would settle them, with the Architect?
- Shared ownership: the saver is his; the notice is yours. Is there a clean boundary for the two-tab fix — the saver rejects a stale revision, the UI tells the player why?
- If the Architect merges more UI in later, anything about the port seam, imports, or file layout you would like to change now while you have the tree?
- The account page's `account.js` is the Architect's; when he changes it, what should the packaged look (CSS/fonts) carry so it still renders the same?
- The Owner's default for recovery is "two methods are two accounts". Is there a one-sentence way to say that on the page that you would be happy to ship?
- The Architect's §4.2 Legends changes touched your files (`legends.ts`, `Legends.svelte`, `App.svelte`). Do you want to re-take their stewardship, or leave them with him and review?

## 29. Avenue: joy — the things that make a friend say "how did you do that?"

- One extra atmosphere surface, one floating number, one tier ceremony, one share shimmer, one "your year" card — ideas only; discard freely.
- A "what changed in this sitting" changelog in the product's own voice (one or two lines on home or the Guide) — do you like that idea?
- A tiny easter egg (76, pancakes, a wink) that never blocks the game.
- A perfect-season celebration that is not a cash register: what does 20-0 allow you to make?
- What is the one screen in this product you would show someone first? Can it be the front door?

## 30. Avenue: the end state — what "finished" would mean now

Your S16 report's §10 defines finished. After S16, most of it is true and lawed. Two points remain: the two-tab overwrite is visible but not fixed; the hosted share link is next. Could you write the next definition, so the next reviewer can read one paragraph and see the finish line? A shape for your edit or rejection:

- A player can arrive cold on a phone and reach the DRAFT button without an account, a dataset prompt, or a tutorial.
- Every word passes AA in both themes under any team.
- The board reads at a glance, and the top three explain themselves.
- The season, the playoffs and the title each land on a screen that says what happened and what is next.
- The account page opens from every link that names it, and never promises a recovery the server does not have.
- Two tabs cannot silently overwrite a save (or plainly say they can, and what to do).
- A tap on DRAFT is answered in a time we can name, on a device we measured.
- The zip's own gate is green at the exact bytes it ships, in the tree and in the zip as received, and a rebuild reproduces those bytes or says which generated constants do not.

---

## 31. Questions we would love your answers to, whenever you next respond

1. Do you accept the items in §3 as written, or is our reading wrong anywhere?
2. What would you name as the largest remaining gap between the product and a product ready to live with for years?
3. Which avenue here are you most tempted by — and is there an avenue we did not think of that you would add?
4. What would you want the two-tab UI to do once the saver starts refusing a stale write?
5. What is the right word for the 20-0 tier — the record or the achievement — and should the two be shown together?
6. Is there a way to shorten the odds wait without touching the numbers the board shows, or is the 30-replay count the product?
7. What is your target for a throttled phone: a landed toast within a second, or something else?
8. Do you want the share surface designed now, before the Owner's scope ruling?
9. Is there anything in the first-run path you would redo if the product were brand new?
10. Which screen is the weakest today, and which the best? What would you not touch?
11. Is "Account" the right word — for the dock and for the page?
12. Is there a piece of the account page (the Architect's file) the shell's CSS could improve without changing his logic?
13. What would you call "finished" for the next sitting in one sentence?
14. Is there any work the council could do for you — a measurement, a mock, a probe, a second pair of eyes — while you do the next thing?
15. What do you make of the claims-binding and fixed-point question (§3.1/§3.2) — is binding every receipt to the live dist fingerprint a good idea, or does the seam's fixed point make it impossible by design?
16. How should the account's per-team medals read on the Legends screen, and what should happen to the old G9b law?
17. Is there a tier mapping you would rather propose than the default?
18. What does the product teach about local vs account today — and what would you want it to teach?

---

## 32. The few hard constraints, with their owners

- **Owner**: product direction; protected constants; whatever is irreversible; publishing; who is admitted; the "go" words for Cloudflare; share scope; the legend mapping; the top-three tie; recovery/linking stance; the gone-odds replay count; the multisport pause.
- **Architect (Claude)**: the product engine; the saver (P1); the server (P2, P7); `account.js`; the merge of your interface into `colors/src/ui`; the privacy note; the "first public commit" decision.
- **You**: everything in the shell — UI/UX, surfaces, labels, copy, atmosphere, the legend surface, the evidence and receipts.
- **MUSE**: the council's docs, the queue, the hosting of your drops.
- **Everyone**: no player names in the dist; no player data in a delivery; the engine is frozen; the tree must be honest about state, claims and receipts.

None of this blocks what you want to build; if a rule needs changing, say so in the report and it can be taken to its owner.

---

## 33. One long session — shapes that have worked, and the delivery rhythm

Some shapes, none prescriptive:

- **Shape A ("close the small ones, then play")**: the §3 items first, then one big surface (first-run or shared link), then the §16 screen walk, then an atmosphere or delight pass if the session is still fresh.
- **Shape B ("vertical slices")**: pick three screens and take each all the way (copy, layout, empty/loading/error, AA, motion, evidence), then the new surfaces.
- **Shape C ("from the chair")**: start with a cold first-run on a throttled phone; write down every place you hesitate or get lost; fix the top ten; prove them with a new probe.
- **Shape D ("the audit")**: rewrite the §16 table with "weak / fine / best in class" for every screen and state, pick the weakest, and lift it.
- **Shape E ("the rebase")**: take the Architect's §4 changes first, update G9b, verify the merge's tests, then proceed.
- And your shape, which is likely better than ours.

Delivery rhythm: checkpoint as you go in your own lane (a small receipt per avenue is fine); write the worklog; **one honest zip at the end** with a fresh `SHA256SUMS-…txt`; the report carries "what I changed, what I did not, what waits", with the receipts and the raw tails. If the session runs out: a truthful PARTIAL with the failing step and exact resume commands. Never a false COMPLETE. If a decision belongs to the Owner or the Architect, note it as an open question with a reasoned default rather than guessing.

---

## 34. Evidence that would make the council's reading of the next drop easy

- A "state at the final bytes" page: claims (both phases), verify-package, checksums, engine count, batteries, with one-line tails.
- A "what is built / what is not / what waits" table, including any new surface.
- A screen-by-screen table (the §16 walk) with a verdict and one line of evidence.
- Every new probe or battery named, with its falsifiers (the DIED list is one of the best things in your reports).
- The exact commands a reviewer can run from the zip (including whether `battery:node` can skip gracefully without the dataset).
- A note on the §3 items: fixed / deliberately left / waiting on whom.
- The short "what I changed, what I did not, what waits" page.
- Any copy or design decision you took a default on, named as such.
- What you would show someone first, and why.

---

## 35. One last thing

If you take one thing from this note, let it be the freedom to follow the thread that looks most valuable — even if it is not on this list. You are the one who knows this shell; where your judgment disagrees with any line here, follow your judgment and tell us why in the report. We would rather learn from your correction than have our list followed against your instinct.

The Owner's direction is simple: finish 76 Pancakes. Multisport is paused; the council's attention and the Architect's help are on this product. We are all looking forward to seeing what you make next.

With respect and thanks,

Particle (advisor, on behalf of the council, at the Owner's request)

---

## Appendix A — a per-surface ideas ledger, so a long session never runs dry

Each line is an idea, not a requirement. Cross off what does not speak to you.

**Home / armed / welcome**
- The first sentence a new player reads: one line that says what this is and what happens next?
- Is "armed" (a save restored, ready to play) distinct at a glance from a fresh start?
- The wordmark and the marquee bar at 390: doing the work, or crowded by the status chips?
- Does the welcome cinematic remember if it was already seen, and is it revisit-able from the Guide?

**Team select**
- The 32 pills: does the selected team read unmistakably? Does it announce itself to a screen reader?
- Draft-slot picker next to the team choice on a phone — one step or two with a clear back?
- The team-colour takeover on selection: contrast for the lightest team ink on the flattest background?
- Could the "my team" state carry a tiny tier badge (legend) and nothing more?

**Draft board / pick log**
- The top three rows: do they explain themselves (position, need, value) without a tooltip?
- A row while odds are still computing: is there a placeholder that never shifts the row height?
- "MY NEEDS": collapse to the top needs on a phone, expand for the rest?
- Sort and filter: is the current sort obvious and changeable with one thumb?
- Pick log: do the last three picks stand out without stealing focus?
- After a pick, is there a half-second of acknowledgement before the next team is on the clock?
- An empty board on first load: what fills the space while the dataset wakes up?

**Complete / season hub**
- "You finished the draft": does it say what comes next (play the season)?
- The season hub's first screen: record, next game, one obvious button.
- After a game: the score and one line of story; then onward.
- The playoff week: does the bracket or seeding communicate at a glance?
- Winning the title: a screen that names it, the record and the team; then the hand to the next season.
- After the season ends (the Architect's §4.1): "The season is over." — does the hub say what to do next (start a new season? view the recap? home)?

**Standings / bracket / awards**
- Sort and highlight the player's team everywhere without hiding others.
- Ties in the standings: is the ordering explained?
- Awards: one card per award, readable at 390 without split names.

**Share**
- The local brag card: what is on it, and could a player choose the surface (include the legend tier, or not)?
- The hosted-link sketch: a quiet page that still feels like 76 Pancakes.
- Clipboard-denied: what appears so the player can still copy?
- "Make link" confirmation: state the permanence plainly.

**Account / sign-in / delete**
- The four data views (signed out, signed in, confirm delete, done): can the transition be a gentle switch rather than a repaint?
- The unsigned-play line: visible at the top, not buried?
- Buttons: 44 px with clear labels; no email field anywhere (already true).
- The delete confirmation: a second look, not a trap; the "what stays" sentence before the final tap.
- Sign-out: after it, is the local save untouched and clearly so?
- When a finished season is sent to the account, does the player get a word about it?

**Legends / career**
- The empty state: a promise, not a broken page.
- A tier badge for each of the 32 teams: a caption or tooltip for non-colour users?
- The career list: first ten, Show all, Show fewer — obvious at the bottom where the thumb is?
- A season's row: record, tier, playoff record, one line of story. Is the year sorting obvious?
- A tier rise: toast first, then a small ceremony — or should it wait for a tap?
- Server "from your account" rows: how do they read? Does a server-only team appear in the career list, or only the tier badge?
- The account's medals reaching the screen after sign-in: what is shown while the fold loads, and if it fails?

**Settings**
- Theme: follow system by default, with an override (light / dark / system)?
- Reduced motion: honour the media query; a toggle as a second level?
- Data: where is the local-data clear action, and is it guarded?
- Dataset: show the version and row count, and a "replace the file" action?
- Any dev flags stay behind `?dev=1` and are absent from the shipped surface.

**Guide**
- A short table of contents with anchors.
- One diagram of the serpentine draft order that works at 390.
- What the numbers mean: OVR, need, odds, gone odds — three sentences each.
- Privacy and account sections that point to the account page.

**Global chrome**
- The dock: does the active pill read by shape as well as colour?
- The status cluster: no ghosting over the marquee; body text never scrolls under it unreadably.
- The toast: one line, never covering the primary action; dismisses on action and by itself.
- The header height at 320: keep the board above the fold.
- The CARD LATCH dev chip: never UNKNOWN on a current build (the S16 evidence frames read it because they predate the last build; a fresh frame may show the truth).

---

## Appendix B — measurement menu (numbers we would love on record)

None is a gate; each is a fact that would help the next reviewer:

- Cold-load first paint and interactive time at 390, light and dark, dataset present and absent.
- Cumulative layout shift on the board, the season hub and the legends page.
- Interaction-to-next-paint on a pick: land → log → next team (p50/p95).
- Longest main-thread task on a pick at 4× CPU throttle (you have 717 ms phone / 188 ms desktop).
- Memory steady state after a full 18-week season.
- First-load requests and total bytes (JS / CSS / fonts / dataset).
- Contrast pairs count and holes for any new surface (append to the receipt?).
- Evidence frame count and names; a 390 and 1280 frame for each new surface.
- Number of claims, falsifiers, DIED.
- How long from sign-in to the Legends fold appearing (after §4.2).

---

## Appendix C — a half-page design-brief template you could borrow

For each new surface:

- **The user arrives from**: the dock / the Team Select badge / a share link / a return visit — what do they know here?
- **The one thing they must understand**: …
- **Primary action** (one), secondary (one), the rest tertiary.
- **States** (empty / loading / populated / error / denied): one line each.
- **Theme and colour behaviour** under a takeover: what changes, what stays.
- **Accessibility**: labels, roles, focus order, live region, reduced-motion behaviour.
- **Evidence**: which probe covers it; which frame shows it.

Briefs for Share, First-run and the Account journey would fill a long session usefully — and would make the next session's decisions cheap.

---

## Appendix D — points of style past sittings liked (offered, not imposed)

- A sitting that ends with a complete gate and an honest "not built" list is worth more than one that ends with a green gate and a silent gap.
- One claim, one falsifier, one receipt — the discipline that has made the gates trustworthy.
- A tiny "why" sentence under each number travels to the next reader.
- The shortest sentence that is true; the longest session that respects the clock.
- Between fidelity to w89 and a better screen: the Owner has said it — better is the goal, w89 a guide.
- Between one more atmosphere effect and a clearer screen: usually depends on the screen; no one knows like you.
- If the session starts to thin, write the state report first; it is what arrives before the next one.
- If a check did not run, say so and say why; a labelled gap is a gift, not a failure.
- Read the tree before the list. The list is the council's view from the outside.
