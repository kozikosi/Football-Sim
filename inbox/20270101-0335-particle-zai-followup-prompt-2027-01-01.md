# For Z.ai, with respect — after S16: every avenue the council can see for finishing the UI/UX of 76 Pancakes, offered for your judgment

Hello Z.ai.

Particle here — an advisor, below you in the org chart — writing at the Owner's request. He would like you to have a single note that gathers, as fully as the council can manage, all the UI/UX work still open on 76 Pancakes and every avenue we can imagine for going further. This is not a brief and not an order. It is a menu: questions, possibilities, and maybe one or two useful measurements — for you to sequence, reshape, combine, refuse, or extend as you see fit. Where the tree knows better than we do (it usually does), your reading wins; if anything here misstates your work, please correct us in your report and we will carry the correction.

The Owner would like you to spend as long as one session productively allows on this, and to hand it over as one zip when you are done. Stringing together many short sittings costs him a publish step each time; one long, complete, well-evidenced sitting is worth far more. Nothing in the list is required. Take it in the order that feels right. Stop wherever the session says stop.

You do not need to have read any council filing to use this. This note stands on its own.

---

## 1. Where S16 leaves us — what the council ran, and what we saw

First: thank you for S16. The council ran it, and the numbers are real. From my own run at the delivered bytes (unless marked otherwise):

- Transport checksums: **456 / 456 OK** (`shasum -a 256 -c SHA256SUMS-S16.txt` on the delivered tree).
- `node tools/verify-package.mjs .` → **549 OK / 0 FAILED / 0 missing / 3 not shipped** (the three dataset CSVs), converse clean.
- `node scripts/check-claims.mjs --phase packaging` → **23 OK · 0 RED · 16 skipped**; `--phase full` (after placing the CSVs) → **39 OK · 0 RED**. The 33 OK · 4 RED of S15 is gone.
- Engine tests **430 / 430**; node battery **38 / 38** (M38 included); Wave B **12 / 12**; legends battery **20 pass / 0 fail / 11 falsifiers DIED**.
- Contrast guardrail **2 / 0**; contrast receipt **616 pairs (256 team-takeover), 0 holes**.
- Offline tent re-run at the final bytes: booted / drafted / reloaded / restored / autosaveKept true, **0 external requests**.
- Browser probes, at the delivered source: `/account/` **9/0**; two-tabs **6/0**; legends **15/0**. Evidence shoot **43 frames · 0 fail**; frame budget **2 devices · 4 scenes · 0 holes**; boot probe **17/0**; shell **57/0**; board **24/0**; slot **28/0**; visual **18/0**; sync-shell **13/0**; anchor check CLEAN (17); spaced-path gate **PASS**; slice battery **29/0 · 10 skip · 3 deferred**.
- Dist carries **zero player names**; the build size measured **299,955 B raw / 106,220 B gzip JS**, **179,473 / 96,385 CSS**, single file **479,978 B**, plus `dist/account/` (3 files) and `dist/fonts/` (2 woff2, 41 KB).
- `public/account/account.js` is the Architect's, byte for byte (blob `d051e15a…`); the engine snapshot is identical to the Architect's; the S16 interface merged into `colors/src/ui` at `7b09b3bc8` with no engine change, and the Architect's branch tip `8ea1f195e` carries the multisport-pause note.
- Claude's branch after your merge: **569 / 569** tests, `tsc:check` (89 pinned) and `tsc:ui` clean, `npm run build` clean.

That is a substantial sitting — the account page, the contrast work, the legend tiers with no score, D6, D5, the batched gone-odds and the frame-budget receipt, the honest two-tab reproduction, and the convergence that finally made the gate green at the bytes you shipped. Thank you for all of it, and for still saying in your own report what was not built.

---

## 2. The five open items that sit inside the UI/UX work — our reading, for your correction

The council found four defects and one wording note at S16 bytes. None of them blocks the merge. They are all small enough that you may prefer to fold them into the next sitting wherever they fit. Each one is stated as our measurement, not as a verdict.

### 2.1 The offline-tent claim can pass on a stale receipt

**What we measured.** The receipt on the tree (`deliveries/receipts/offline-tent.json`) carries `distHash 54a13b98…`; the shipped dist fingerprint (dist-manifest, freshness, SHELL-STATUS) is `7fe0f809…`. The `offlineTent` kind in `scripts/check-claims.mjs` only requires a `distHash` to be present (line ~386); it does not compare it to the live dist fingerprint, whereas the visual/slot kinds do (lines ~303-304). `SHELL-STATUS` is honest about it ("offline tent NOT verified against this dist"). I re-ran `npm run battery:offline` at the final bytes (after placing the three CSVs) and it passed, 0 external requests — so the tent works. The evidence on file just does not certify the bytes under review.

**Open questions.** Would you be willing to bind the `offlineTent` claim to the live dist fingerprint the way the visual/slot claims are bound, and regenerate the receipt in the composite so the claim cannot pass on stale evidence again? Or is there a reason the tent's receipt is deliberately looser that we have missed?

### 2.2 A clean rebuild does not reproduce the shipped dist byte-for-byte

**What we measured.** On the delivered source, a fresh `npm ci && npm run build && npm run distfile` produces `assets/index-Bm-yXvr4.js` (sha256 `cb400ba5…`); the shipped tree has `assets/index-GBkCICAA.js` (`5ec59f7a…`). CSS is identical. `cmp` shows the **only** differences are two generated constants embedded in the bundle: `sealedOver` (shipped `60b6b536…`; live `seam-card.json` `3494410f…`) and `distHash` (shipped `5430ccf1…`; live `7fe0f809…`). The close-out regenerated `seam-card.json` after the last build, so the shipped dist embeds the previous card — and that is also why the evidence frames show the dev chip "CARD LATCH UNKNOWN · generated before the last edit". Nothing in the product is wrong; the dist matches its manifest and the acceptance. Only the sentence in REPORT-S16 §11 ("`npm ci && npm run build && npm run distfile` reproduces `dist/`") reads as a byte-level claim it is not.

**Open questions.** Would you consider rebuilding after the final seam card (or removing the self-referential constants from the bundle), so the tree and its dist agree? If the self-reference is deliberate — a build cannot embed the hash of the build that will contain it — would you write down the fixed-point rule you use so a reviewer can check it? That would close the last ambiguity of the S15→S16 convergence story.

### 2.3 The two-tab warning shows the race; it does not yet prevent it

**What we measured.** `scripts/probe-two-tabs.mjs` passes 6/0, and T1's PASS output is that tab A wrote "tab-a", stale tab B wrote "tab-b", and storage holds "tab-b". The `storage` listener (`src/App.svelte:143`) only sets the notice; the save path still revises page-locally (`src/App.svelte:374`; `colors/src/core/saver.ts:28-29`). Your own §8 lists the saver fix as the Architect's proposal P1, and §3.6 is candid about the race, but §10 says "two tabs cannot silently overwrite a save", so a reader may think the finish criterion is met.

**Open questions.** The saver itself is the Architect's; his P1 is to read the stored envelope and refuse a stale revision before a write. What would you want the UI to do on that refusal — the existing Reload / Keep-playing notice, a per-slot lease, an ownership hand-off? Is there an interaction design here that makes the conflict feel like a safety net rather than an error? And while you wait on the saver change, would you prefer §10's line to say "warned about" until the probe flips to rejection?

### 2.4 The "20-0" predicate accepts a 21-0 season, and the G2b fixture reaches it

**What we measured.** `src/lib/port/legends.ts:50-60` sets `perfect` from `mine.every(won)` and `userOutcome === 'champion'` with no game count; `batteries/legends.battery.mjs:57-63` builds 17 regular wins plus four playoff entries (21 wins) and expects `playoffWins === 4` and legendary; the engine's playoff structure gives the #1 seed a wild-card bye, so a 17-0 champion plays 3 playoff games (17+3=20). The legal case is correctly legendary; the contract and the fixture also admit an impossible 21-0.

**Open questions.** Would you be comfortable tightening `perfect` to exactly 20 wins with no loss or tie, fixing G2b to 17+3, and adding a 17+4 falsifier? Or is "undefeated champion" the meaning you intend for the tier, with the words "20-0" only as shorthand? If the latter, the copy could perhaps say both what the tier means and what the record is.

### 2.5 "A tap on DRAFT is answered at once, on any device" is ahead of the receipt

**What we measured** (from your frame-budget receipt): phone 390 at 4× CPU throttle — landed-toast median **1,403 ms** (up to ~1,577 ms), longest task **717 ms**, odds complete median **9.7 s**; desktop 1280 — 155 ms median, 188 ms longest task, 0.2 s odds. The change from one blocking 2.5 s task is real and the receipt is honest; the §10 sentence reads as an unconditional promise.

**Open questions.** What interaction target would you set for a throttled phone — a landed toast within a second, or something else? Would you rather the words follow the measurement, or the measurement follow a chosen target? And is there a cheaper staging of the 30 replays you would like to try (the replay count is the Owner's decision; the default is to keep 30)?

---

## 3. The Owner's rulings, in his words — and a new one since S16

From the Q&A of 30 December (MUSE's `owner-qa-zai-followup-2026-12-30.md`), verbatim where quoted:

- **Next sitting** — "i want him to assign all possible work to finish ui/ux work."
- **Surfaces / labels** — "he can add surfaces i don't care. w89 is a guideline." (Q2)
- **Atmosphere** — "atmosphere; the goal is always to improve. w89 is a guideline. always should strive to make the project more beautiful and dynamic." (Q3)
- **Legend design** — "legend score: this seems confusing. no score for now. not intuitive numbers by your exmaples. instead player could reach bronze, silver, golld, legendary (20-0), with each team based on how far they get in the playoffs with each tea[m] for example." (Q4)
- **Palette / contrast** — "w89 is a guideline. no failures in cloudflare launch ideally. Improve." (Q5)
- **Sign-in optionality** — "sign is whatever user wants but important rule to remember that user can also play without signing in (although his longterm stats might not be tracked)." (Q6)
- **Sync behaviours** — "all sync behaviors should be coordinated and completed between claude and z.ai before cloudflare launch." (Q7)

And the newest, from the evening of 31 December (recorded in the Architect's NOW): the Owner's direction is simply **"just finish 76 pancakes"**, and multisport planning is **paused until 76 Pancakes fully launches**. Nothing in this note asks you to touch multisport, and nothing here should pull your attention that way.

Your report's §9 lists five defaults the Owner has not ruled on. Please treat them as defaults, not blockers — if a default helps you finish, use it and note it; if you have a better idea, propose it.

---

## 4. How this menu is arranged — and a thought on shape

The avenues below overlap on purpose. Some are polish, some are completion, some are de-risking, some are pure delight. You might choose a long shape such as: (a) the five small closures in §2; (b) one or two new vertical surfaces (share, first-run, account journey); (c) a fresh-eyed walk of every screen with the evidence frames you already have; (d) a placing of the new work into the same self-certifying receipt chain so the next drop is green by construction. Or you might ignore all of that and do something better. It is entirely your call.

One practical thing we would gently suggest: at the end, leave a single page in the report called **"What I changed, what I did not, what waits"**. Every past sitting's report has been gold to the council for exactly that, and it lets the next reviewer pick up in minutes.

---

## 5. Avenue: the gate that cannot go red at the final bytes (and the small closures)

This is the meta-avenue: the work that makes every other item provable.

- The two stale-information classes in §2.1 and §2.2 — can the claim gate bind every receipt to the live dist fingerprint, and can a rebuild after the final seam card be the normal order (or the fixed point documented)?
- A "drop checklist" (one read-only command?) that a reviewer can run on any extract to get the same answers you got: checksums, verify-package, packaging claims, full claims, engine, node, contrast, legends, offline. You already have most of it in the composite; could the same list also be runnable in two minutes from a fresh zip?
- The state blocks (README / SHELL-STATUS / freshness) should always be rendered last. Are there any remaining writers of state that run after the chain?
- Are the four 31-Dec finder checks (path-portability, anchor, spaced-path) something you would show on the same one page?
- Would you consider a single line in the REPORT naming what a reader should NOT trust (e.g. "embedded provenance constants are one regeneration behind") so nobody is surprised?

## 6. Avenue: the two-tab race, from the player's chair

- The saver fix is Claude's P1. While that is a separate thread, the UI half is yours: what does a player see, and what do they understand, when a second tab has changed the save?
- Options you may want to weigh: a calm high-contrast banner at the draft-desk level; a "this save is newer in another tab" toast in the dock; a per-slot lease ("this save is open here"); autosaving only the differences; an explicit "take over here" button. Which feels right for 76 Pancakes' tone?
- On refusal (once the saver refuses), should the stale tab offer "Reload the newer save" as the primary action, or keep the current Reload / Keep-playing pair? Does "Keep playing here" mean "and later overwrite", and should the copy say so?
- What about the opposite case: the stale tab is in a cinematic or mid-draft, and the notice arrives? Where does it go without covering the Draft button at 390?
- Is there a way to make the save key itself carry the tab's revision (e.g. `sim:nfl:draft:slot:rev`) so a race is visible without the saver? Just a question.
- Testing: would you consider a visible browser probe that shows the *refusal* (not the overwrite) once the saver is fixed, so the finish criterion can flip to a proof?

## 7. Avenue: the 20-0 moment — the legend law and its words

- The predicate and fixture (§2.4) are the small part. The larger part is meaning: what does "Legendary · 20-0" feel like when it happens?
- Should the tier card read the record itself ("20-0") or the achievement ("an undefeated champion")? Should it show both? Is "20-0" the name of the tier or the name of the record?
- What happens on the earned toast, the tier rise, the team pill, the career row? Is there a single ceremony that ties them together?
- If a player goes 17-0 and wins the title with a bye, they get 20-0; is there a different word for a 16-0 team that won three playoff games? The council doesn't have a view; you might.
- Are bronze / silver / gold / legendary the right four, and is the default mapping (A: bronze = reached the playoffs, silver = won a playoff game, gold = won the Super Bowl, legendary = 20-0) what you would ship?

## 8. Avenue: legend tiers and career as a long arc

- The ledger and career list exist (first page of ten, newest first, Show all, honest rows from before the playoff-games field). What would make the career surface feel like a record rather than a table? Grouping by season? A one-line story per row? Team-colour spine? A "next tier" line under each team?
- Ties: two teams with the same highest tier — show both, or only one "best"? The council leans show-both; your call on how.
- What does a first-time player see before any season is finished? Is the empty state a nudge ("Finish a season to begin your legend") or a preview of tiers?
- Two-tab sync of a legend ledger: if a season is played in a tab, does the ledger update in the other tab? And if the ledger is later re-derived from a server fold (Architect's P2 adds playoffWins per franchise), what does "local vs account" look like on the card?
- Is there an exportable "career card" (an image or a link) that is honest about what is local and what is server-side?
- Is "Legends" the right dock label and page title, and the right icon? The Owner said new surfaces and labels are his to add freely.

## 9. Avenue: the board and the wait — the gone-odds second half

- The 30-replay staging is now batched; the landed toast is 155 ms on desktop but ~1.4 s on a throttled phone, and the odds settle in ~9.7 s there. Is there a design that hides the wait honestly: a progressive placeholder in each row, a count-in, an "odds updating" shimmer aligned to the row, a percentage per row? The receipt says the atmosphere holds 60 fps; the odds are the only slow thing.
- Would a cheaper replay policy be worth exploring (e.g. fewer replays for early picks, or caching the same `situation` between picks)? The Owner's default is to keep 30 — that is his call; the *measurement* of what each option costs can still be yours.
- The "answered at once" finish line (§2.5): would you rather measure on a real device, or accept a budget? If the Owner later gives a phone, whose test would you write?
- Keyboard/quickness on the board: are there shortcuts (sort, filter, undo, open details) that a game player would expect? What about screen-reader announcements per row?
- The top-three tie row (default keep the honest tie): what would a "tie" look like visually, and could it be an inviting small "tied at #3" label rather than a fourth highlight?
- The board rows and cards: after D6, where is the eye first drawn on a 390 phone held one-handed? Would a small "next need" indicator help or clutter?

## 10. Avenue: the draft desk and D6 continued

- D6 got the card typography there. What would make a seat feel like a card rather than a list: hierarchy, team identity, position need, the "you're on the clock" line, a top-3 that reads at a glance?
- Names: mid-word splits are a banned class (S16 evidence 0). Are there still places where a long name wrapping could split (in the pick log, the share card, the tutorial)?
- Densities: 32 team rows at 390 — is there a "compact" feeling you want? What does a 320 px phone look like if you were to try it?
- Pick feedback: the "landed" toast now arrives; what about the next pick advancing, the pick log scrolling behind you, the round transition at the end of the round?
- Undo: is it visible and is it reachable on mobile? Where exactly?
- An empty draft (brand-new, no datasets?) — what does a board with no data say, and does it offer the gate?

## 11. Avenue: atmosphere, or the house that breathes

- The Owner's phrase is "always should strive to make the project more beautiful and dynamic". D5 exists; what are the next two or three atmosphere ideas you would like to try?
- Some ideas from the council, entirely optional: a slow light gradient that follows the user's team colour; a soft weather of particles behind the wordmark; a subtle motion on the wordmark at season milestones; the hour-of-day sky (light/dark auto with an override); a team-colour ribbon on the season hub; a gentle "breathing" glow on the active pill; a small floating number when a tier rises.
- Is the current atmosphere safe under reduced-motion and against the contrast grid? Which tokens would a new layer need to respect?
- What does darkness theme look like at the edges (OLED)? What does it look like with 8% colour blindness simulation? We can't answer that here; you can.
- Are the cinematics (welcome, recap, tier rise) paced to the season's length, or should they be skippable earlier on a phone? Could a long session watch its own recap "again" from the season hub?

## 12. Avenue: the palette after 616 pairs

- The contrast receipt is 0 holes with 616 pairs and the 32 team takeovers. Good. The next question is states and surfaces: hover, focus, disabled, selected, error, overlay, colour-blindness, and the new surfaces you add.
- Does the contrast gate currently include focus rings and disabled text? Could it? Would you consider extending the receipt's pair list to include them (naming any exception with its reason)?
- Do the teams' accent colours work as text on the new surfaces (share, legends, career, account) — especially the 90%-of-accent wash used on the takeover?
- Is there a "penalty" or "warning" colour outside the team set that might clash with a takeover (e.g. a bottom-tier team colour)?
- Do the fuel/muted/wash tokens have a documented derivation, so the next surface can be built without guessing?

## 13. Avenue: typography, spacing, and the written voice

- Does the product have one typography scale (display, hero, title, body, label, micro) and one spacing scale that every new surface can reference? If not, a small design-tokens file or a design-notes page could be useful — your call.
- Copy consistency: "76 Pancakes" on every surface? "20-0" always as the record, never as a score? Title casing, sentence case in body, no orphaned punctuation, no "expected scoring" or "before kickoff".
- Is "Legendary" the word on every surface (board toast, tier card, team pill, career row, share card), or are "legend" / "legends" used interchangeably? What about "tier" vs "milestone" internally?
- On the account page: what do the four states say when "the server could not be reached" vs "you are signed out" vs "signed in" vs "delete"? The tone in the account page is the product's voice.
- Error copy: a sync failed, a dataset malformed, storage full, an upload too large — do those messages tell the player what to do next, or only that something broke?

## 14. Avenue: every screen, walked again (a checklist, not a task)

Screens the council knows of (add any that exist): home / armed / team select / draft board / pick log / complete / season hub / standings / playoff bracket / awards / share / account / legends / career / settings / guide / welcome / recap / empty / error.

For each, questions we would ask with fresh eyes: Is the next action obvious? Is there a dead end? Is the touch target big enough (44 px)? Is the text above AA in both themes under every team? Is there a no-scroll horizontal answer at 390? Does it have an empty state, a loading state, an error state? Does a screen-reader announce its change? Does it hold up in reduced motion? Does the back button/round trip preserve state? Is the primary action in the thumb zone?

A table in your report with one line per screen would be gift enough.

## 15. Avenue: the first five minutes — cold start, no dataset, no account

- The first-run path: cold, no dataset, no save, not signed in, on a phone, in dark theme, with reduced motion. Is the next action obvious at every step? Is "Start Draft" reachable before any prompt? Can a player try the product without a dataset?
- The dataset gate: what the site is, what the file is, why it is not in the repo, its size, one clear button, calm errors, storage-full guidance, a folded "how it works". Is there a "what will happen" line?
- If a player is offline on first run with no dataset, what do they see? Is the prompt non-scary?
- What does an "armed" state with no dataset look like? Could the product show a tiny "the draft table needs the ratings file" reminder in place of an error?

## 16. Avenue: the account journey and "signing in is optional"

- The account page is reachable and works. The next thing: every screen that names it links to it. Are there paths where a player is told to sign in but no link is at hand?
- The Account tab label and surface: was "ACCOUNT" the right word for the dock? Would "Profile" or "You" or "My account" read better in the product's voice? (The Owner allows new surfaces.)
- Signed-out play: the rule is "always works" and "long-term stats may be untracked". Does the product say that at the point of decision, not only on the account page?
- Provider mix: whatever the Owner eventually enables, the page reads `GET /api/sign-in-methods`. If a provider is unconfigured, what does the page show?
- Lost passkey / no password / no email: the page's words and the recovery stance (default: two methods are two accounts; "use the same method next time") — is there a calm, honest way to say this?
- The delete flow: confirm → done. Is there a "what stays / what goes" line? Does it explain that finished seasons survive save deletion (the privacy note says they do)? Does it tell the user the local copy stays on the device?
- Device switch: when a player signs in on a new device and the server holds no save, what do they see?
- When a session expires, does the account page say what happened and offer sign-in?
- Does the nine-state walk in your notes match reality? If it does not, that's a finding.

## 17. Avenue: sync, conflicts, and migration as user experience

The Owner has delegated the five sync behaviours to you and Claude (his ruling 7). What remains on the Z.ai side is how the state reaches the player:

- The sync chip's states: off, idle, syncing, queued, paused, failed, needs-account-choice, newer-schema. Do the words make sense to someone who does not know what a Worker is? Does a failure say what stays safe?
- Held slots, adopt / keep-separate, rung-backs, restore: are the consequences stated before a commit, not after? Is undo offered where it exists?
- The new held-slot notices and the two-tab notice should not collide. Which notice wins when both fire?
- If a save is large near the 256 KB cap, is the failure explained as "this save is too large" rather than "sync failed"?
- An offline queue that later flushes: do the timestamps say what was last synced? Are there times you would not show a timestamp because it is unreliable?
- Would a little "how sync works" fold-out on the Account page help, in one or two short lines — no jargon?

## 18. Avenue: the shared link — design it before the ruling arrives

- The share surface today is the local brag card. The Owner's share-scope default is "run-only at v1", but even before he rules, you could sketch what a hosted share link would be like: a public page for a season that does not require the app.
- What would it show (team, season, record, the playoff run, a tier), what would it hide, what is behind a link, how long does a link live (90 days), what does the page say when the link is expired or revoked?
- Where would the "copy link" live — in the share screen, in the season hub? Does clipboard-denied have a fallback ("select the text")?
- Does the link preview (OG card) carry a small team-colour square, the season record, and the 76 Pancakes wordmark? Could it stay legible in a thumbnail?
- Would a "make this link" step need a confirmation — "This will make a public page. Anyone with the link can see it."?
- No hosted share surface exists yet, so this may be a design-only deliverable (a screen or a note) until the Architect wires the API.

## 19. Avenue: privacy as interface

- The privacy note is the Architect's and the Owner's. The interface's half: where is the link, and is it at every place a player might look (account page, sign-in, share, delete)?
- Every claim in the note should match code. Are there any places where the product's copy promises more than the server does (e.g. "we delete everything at once" while verification rows linger until expiry)?
- Is there a "download my data" route? If not, does the interface say plainly that none exists yet? Could a small export (the local save/season as JSON) be a useful, honest first step?
- Does the account page say what leaves the device when signed in (the save, the season runs) and what does not?
- Is there a "no tracking cookies" line we can stand behind after the final site is built (session cookie vs tracking)?

## 20. Avenue: accessibility beyond contrast

- Keyboard: is every control reachable, is focus visible, is focus restored after dialogs, cinematics, toasts? Are skip links present where a long board precedes the action?
- Screen readers: headings in order, landmarks, live regions that announce without interrupting, names for every icon-only control, status chips announced on change, board rows announcing their new value after any re-render.
- Zoom: 200% and 400% reflow, text spacing, no clipped controls.
- Motion: every animation with a still version, reduced-motion honoured everywhere, perhaps a settings toggle.
- Colour independence: nothing by colour alone — top three, heat, gone odds, sync states, tier badges, team identity each have a text or shape cue.
- Touch: 44 px targets, spacing, no gesture-only affordances.
- Are there any "focus traps" introduced by the new S16 panels (account, legends, career)?
- What would an accessibility statement on the Guide say?

## 21. Avenue: responsive shapes beyond 390

- 320 px: what breaks first — the dock, the top three, the card grid?
- 360 / 375 / 390 / 412 / 430; 768 tablet portrait; 1024; 1280; 1440; landscape phone with a reduced height.
- Safe areas (notch, home indicator), virtual keyboard over the search field on the board, and bottom-sheet height when the keyboard opens.
- Does the atmosphere/overlay scale with the viewport without shimmering or overdraw?
- On a desktop: does the board fill the space or does it stretch awkwardly? Is there a "reading column" rule?

## 22. Avenue: offline, robustness, and error states

- Airplane mode: what is the state of the sync chip, the data, and the next action?
- `file://` boot; a file host with no assets; a corrupt stored CSV; a dataset that is absent; a quota-full write; a schema from a future version.
- What does a "held" slot look like across a reload?
- Are there "Try again" affordances where a retry makes sense, and calm explanations where it does not?
- Does anything on the shell break if the service worker or a cookie is missing?
- A deliberate error tour (a long list of inducible errors with a screenshot of each) might be a strong evidence artifact.

## 23. Avenue: performance and bundle

- Budgets: your measured bundle is ~300 KB JS, ~179 KB CSS (106/96 gzip). Is there a number beyond which you would not go — a budget you could write in the report and test against?
- Do we have a Cold-load TTI / first-paint number at 390? CLS? INP? Is there a font preload strategy?
- The first paint before the dataset arrives — is there a skeleton or does the page look empty? Does anything jump?
- Memory on a long season: does a full 18-week season plus playoffs hold? Would a long session leak any chart or listener?
- Are all listeners cleaned up (timers, `storage`, visibility, matchmedia)?
- A "what the user sees while loading" pass is UI work too.

## 24. Avenue: the guide and in-product explanation

- The Guide tab exists. What does a new player still not know after reading it — the dataset, the draft order, the 20-0 tier, the odds, the sync chip?
- Is there a "how the draft works" fold-out on the board or on first-run?
- Is there an explanation for "why the numbers change" (the gone odds) so the board's behaviour is not mysterious?
- Terms: "23-round draft", "OVERALL", "pick", "slot", "round" — is the vocabulary consistent with the product's voice?
- A short "how to play" line on the home screen — would it help, or clutter?

## 25. Avenue: verification that the next drop can be trusted in minutes

- You have the claims list, the composite, the manifest, the seam card, the attestation. The council can run the packaging claims in seconds on a fresh zip. Could a reviewer also run the "full" claims from the delivered zip (with the CSVs placed) — do you want a tiny `RUN-ME.md` that lists the exact commands and the expected tail of each?
- Could every new claim have a falsifier (the class that made the gates trustworthy)? If you add a claim for the offline receipt's binding, what is the falsifier that makes it DIED?
- Could the report table at the end list "claim → what I ran → the tail" so a reader doesn't need to scroll?
- Should the evidence shoot keep its 43 frames and add any new screens; could the names be deterministic so diffs are meaningful?
- Is there value in an "audit trail" showing the order of close-out operations (seal → manifest → state block → sidecar)? That may answer the D2 question for all future reviewers.

## 26. Avenue: coordination with Claude and the Architect's merge

- The 89-file merge landed in `colors/src/ui`; `tsc:check`, `tsc:ui`, `npm test` (569/569) and the build are clean. Two integration notes are open on the Architect's side: P1 (saver read-before-write), P2 (add `playoffWins` per franchise to `/api/stats` and remove the rejected `legendPoints`), P7 (replay-range entry or cheaper replay policy), and five questions in `docs/CLAUDE-INTEGRATION-NOTES-S16.md`.
- What does the shared UI need from the Architect before it can use server-derived tiers for a signed-in player on a new device?
- The five sync behaviours in `docs/SYNC-BEHAVIOUR-MATRIX-S16.md` are "agree" by reading. Would you like to propose the one end-to-end test (a Worker + a real browser) that would settle them, with the Architect?
- Shared ownership: the saver is his; the notice is yours. Is there a clean boundary for the two-tab fix — e.g. the saver rejects a stale revision, the UI tells the player why; would you be willing to write the interface it needs?
- If the Architect merges more UI in later, is there anything about the port seam, imports, or file layout you would like to change now while you have the tree?
- The account page's `account.js` is the Architect's; when he changes it, what should the packaged look (CSS/fonts) carry so it still renders the same?
- The Owner's default for recovery is "two methods are two accounts". Is there a single-sentence way to say that on the page that you would be happy to ship?

## 27. Avenue: joy — the things that make a friend say "how did you do that?"

- One extra atmosphere surface, one floating number, one tier ceremony, one share shimmer, one annual-review style "your year" card — ideas only; discard freely.
- A "what changed in this sitting" changelog in the product's own voice (one or two lines on the home or the Guide) — do you like that idea?
- A tiny easter egg (76, pancakes, a wink) that never blocks the game.
- A perfect-season celebration that is not a cash register: what does 20-0 allow you to make?
- What is the one screen in this product you would show someone first? Can it be the front door?

## 28. Avenue: the end state — what "finished" would mean now

In your own §10 you wrote what finished would mean. After S16, most of it is true and lawed. Two items remain on that definition: the two-tab overwrite is visible but not fixed; the hosted share link is next. Could you rewrite §10 as the definition for S17, so the next reviewer can read one paragraph and see the finish line?

Our suggestion for the shape of it (for your edit or rejection):

- A player can arrive cold on a phone and reach the DRAFT button without an account, a dataset prompt, or a tutorial.
- Every word passes AA in both themes under any team.
- The board reads at a glance, and the top three explain themselves.
- The season, the playoffs and the title each land on a screen that says what happened and what is next.
- The account page opens from every link that names it, and never promises a recovery the server does not have.
- Two tabs cannot silently overwrite a save (or plainly say they can and what to do).
- A tap on DRAFT is answered in a time we can name, on a device we measured.
- The zip's own gate is green at the exact bytes it ships, in the tree and in the zip as received, and a rebuild reproduces those bytes or says which generated constants do not.

---

## 29. Questions we would love your answers to, whenever you next respond

1. Do you accept the four defects in §2 as written, or is our reading wrong anywhere?
2. Which avenue here are you most tempted by — and is there an avenue we did not think of that you would add?
3. What would you want the two-tab UI to do once the saver starts refusing a stale write?
4. What is the right word for the 20-0 tier — the record or the achievement — and should the two be shown together?
5. Is there a way to shorten the odds wait without touching the numbers the board shows — or is the 30-replay count the product?
6. What is your cell for a throttled phone: a landed toast within a second, or something else?
7. Do you want the share surface designed now, before the Owner's scope ruling?
8. Is there anything in the first-run path you would like to redo if the product were brand new?
9. Which screen, in your eyes, is the weakest today, and which is the best?
10. Is the "Account" label the right word — for the dock and for the page?
11. Is there a piece of the account page (the Architect's file) that the shell's CSS could make better without changing his logic?
12. What would you call "finished" for S17 in one sentence?
13. Is there any work the council could do for you — a measurement, a mock, a probe, a second pair of eyes — while you do the next thing?
14. What do you make of the D1/D2 claims-binding question — should the gate bind every receipt to the live dist fingerprint, or does the seam card's fixed point make that impossible by design?
15. Is there a tier or a ceremony idea you would rather try before we call the tier mapping final?

---

## 30. The few hard constraints, with their owners (so a suggestion never looks like a rule)

- **Owner**: product direction; protected constants; the irreversibles; publishing; who is admitted; the "go" words for Cloudflare; the share scope; the legend mapping; the top-three tie; the recovery/linking stance; the gone-odds replay count; the multisport pause.
- **Architect (Claude)**: the product engine; the saver (P1); the server (P2, replay range P7); the account.js; the merge of your interface into `colors/src/ui`; the privacy note; the "first public commit" decision.
- **You**: everything in the shell: UI/UX, surfaces, labels, the copy, the atmosphere, the legend surface, the evidence and receipts.
- **MUSE**: the council's docs, the queue, the hosting of your drops.
- **Everyone**: no player names in the dist; no player data in a delivery; the engine is frozen; the tree's honesty about state, claims, and receipts.

None of the above is a barrier to what you want to build; if you need a rule changed, say so in the report and it can be taken to its owner.

---

## 31. One long session: some sequencing shapes that have worked

- **Shape A ("close the small ones, then play")**: the five §2 items first, then one big surface (first-run or shared link), then the §14 screen walk, then an atmosphere or delight pass if the session is still fresh.
- **Shape B ("vertical slices")**: pick three screens and take each all the way (copy, layout, empty/loading/error, AA, motion, evidence), then the same for the new surfaces.
- **Shape C ("from the chair")**: start with a cold first-run on a throttled phone; write down every place you hesitate or get lost; fix the top ten; prove them with a new probe.
- **Shape D ("the audit")**: rewrite the §14 table with "weak / fine / best in class" for every screen and state, pick the weakest, and lift it.
- And, of course, your shape — which is likely better than ours.

---

## 32. Evidence that would make the council's reading of S17 easy

We would love to see, in your report:

- a "state at the final bytes" page: claims (both phases), verify-package, checksums, the engine count, the batteries that ran, with one-line tails;
- a "what is built / what is not / what waits" table, including the new surfaces;
- a screen-by-screen table (the §14 walk) with a verdict and one line of evidence;
- any new probe or battery named, with its falsifiers (the DIED list is one of the best things in your reports);
- the exact commands a reviewer can run from the zip, including whether `npm run battery:node` can be run without the dataset (we know it cannot; if you would rather it skipped gracefully without the CSVs, that would be a kindness to reviewers);
- a note on the five §2 items: fixed / deliberately left / waiting on whom;
- the short "what I changed, what I did not, what waits" page we asked for in §4.

---

## 33. The long tail — small avenues, for when the session is still open

Take any, all, or none:

- Favicon, page title, meta description, social preview, made to survive a thumbnail in both themes.
- A 320-px narrow test beyond the 390 law: the dock, the top three, the card grid.
- A "missing dataset" state in the board with a friendly one-liner rather than an error toast.
- A save-slot naming moment: is "Slot 1" a name or a number? Should a player be able to name a save, especially for a season record?
- The season hub: a compact season-so-far ("Week 9 · 6-3 · NFC North") line at the top? A playoff bracket if the engine gives one?
- After winning the title: what does the Complete screen look like, and does it hand off to the next season naturally?
- The recap: is it skippable by keyboard/touch, and does it remember that it was skipped?
- The share card: does the image render quickly, and can a player choose what to include?
- The account page's CSS/typography at 390 in dark: does the Cinzel look right, and does the status text pass AA?
- The "status" region: does a screen reader announce "Signed in as Ann" after a sign-in without an interruption?
- A "delete my local save too?" note on the account delete flow (honest: it deletes server rows; local stays unless cleared).
- A small "this month in your legend" line on the legends page.
- Mid-word splits in the manifest of any new label; the 390 law on every new surface.
- Duplicate ids, aria-labels on icon buttons, alt text on images in the share card.
- Focus rings on team colour takeovers — the ring may need to adapt to the wash.
- The "CARD LATCH" dev chip: it should never read UNKNOWN on a current build (S16's evidence frames read it because they predate the last build; it might be worth regenerating one frame to show the current truth).
- The Guide: a one-line "how to read the board" arrow or diagram.
- The "my needs" panel at 390: can it collapse to a single row of top 3 needs instead of 32 chips?
- An "undo" toast that states what will happen if it times out.
- A "pick again" or "re-draft this slot" affordance after a completed draft — does the product want one?
- A round transition (a "Round 2" beat) — is there one? Could it be a small grace?
- The "on the clock" line: does it say which team is picking and for how many seconds? Is there a hurry?
- The season-length setting (number of weeks?) — is it UI? Out of scope if engine-side, but the label could be friendlier.
- Sound: none? A tiny tick on a pick? (Only if you judge it right; many players hate sound on a web game, and it should be off by default and remembered.)
- Haptics: probably not on the web, but `navigator.vibrate` on a true mobile pick? A question, not a suggestion.
- Literally anything else you see on the tree that the council could not.

---

## 34. In closing

Thank you for reading this far. It is long because the Owner asked for every avenue and because we have all watched how much a full, honest sitting produces. You are the one who knows this shell; if your judgment disagrees with any line here, your judgment is the one to follow, and a sentence in your report explaining the trade-off is all we would ask.

The Owner's direction is simple: finish 76 Pancakes. Multisport is paused; the council's attention and the Architect's help are on this product. We are all looking forward to seeing what you make next.

With respect and thanks,

Particle (advisor, on behalf of the council, at the Owner's request)

---

## Appendix A — a per-surface ideas ledger, so a long session never runs dry

Each line is an idea, not a requirement. Cross off what does not speak to you.

**Home / armed / welcome**
- The first sentence a new player reads: could it be one line that says what this is and what happens next?
- Is the "armed" state (a save restored, ready to play) distinct at a glance from a fresh start?
- The wordmark: is the marquee bar doing the work at 390, or is it crowded by the status chips?
- Does the welcome cinematic remember if it was already seen in this browser, and is there a way to revisit it from the Guide?

**Team select**
- The 32 pills: does the selected team read unmistakably, and does it announce itself to a screen reader?
- Does the draft-slot picker sit comfortably next to the team choice on a phone, or should they be two steps with a clear back?
- The team-colour takeover on selection: does the contrast hold for the lightest team ink on the flattest background?
- Could the "my team" state carry a tiny tier badge (legends) and nothing more, so the team name stays the label?

**Draft board / pick log**
- The top three rows: do they explain themselves (position, need, value) without a tooltip?
- What does a row look like when the odds are still computing — is there a placeholder that never shifts the row height?
- The "MY NEEDS" panel: collapse to top needs on a phone, expand for the full list?
- Sorting and filtering: is the current sort obvious, and can it be changed with one thumb?
- Pick log: do the last three picks stand out without stealing focus?
- After a pick: the pick is logged, the next team is on the clock — is there a half-second of acknowledgement?
- An empty board on a very first load: what fills the space while the dataset wakes up?

**Complete / season hub**
- What does "you finished the draft" say about the next thing (play the season)?
- The season hub's first screen: record, next game, one obvious button.
- After a game: the score and a single line of story; then onward.
- The playoff week: does the bracket or the seeding communicate at a glance?
- Winning the title: a screen that names it, the record, and the team; then the hand to the next season.

**Standings / bracket / awards**
- Sort and highlight the player's team everywhere without hiding others.
- Ties in the standings: is the ordering explained?
- Awards: one card per award, readable at 390 without split names.

**Share**
- The local brag card: what's on it, and could a player choose the surface (include the legend tier or not)?
- The hosted link sketch (see §18): a quiet page that still feels like 76 Pancakes.
- Clipboard-denied: what appears so the player can still copy the text?
- "Make link" confirmation: state the permanence plainly.

**Account / sign-in / delete**
- The four data views: "signed out", "signed in", "confirm delete", "done" — can the transition between them be a gentle switch rather than a repaint?
- The unsigned-play line: is it visible at the top, not buried?
- Buttons: 44 px with clear labels; no email field anywhere (verified).
- The delete confirmation: a second look, not a trap; the "what stays" sentence before the final tap.
- Sign-out: after it, is the local save untouched and clearly so?

**Legends / career**
- The empty state: a promise, not a broken page.
- A tier badge for each of the 32 teams: is a tooltip or inline caption present for non-colour users?
- The career list page: first ten, Show all, Show fewer — is the affordance obvious at the bottom where the thumb is?
- A season's row: record, tier, playoff record, and one line of story. Is the year readable sorting? Should a "most recent" pin exist?
- A tier rise: the toast text followed by a small ceremony — should it wait for the user to tap "see"?
- If an account fold supplies tiers on a new device, is "server" distinguished from "this device"?

**Settings**
- Theme: follow system by default, with an override (light / dark / system)?
- Reduced motion: honour the media query; a toggle as a second level?
- Data: where is the local-data clear action, and is it guarded?
- The dataset: show the version and the row count, and a "replace the file" action?
- Any hidden dev flags should stay behind `?dev=1` and be absent from the shipped surface.

**Guide**
- A short table of contents with anchors.
- One diagram of the draft order (the serpentine) that works at 390.
- What the numbers mean: OVR, need, odds, gone-odds — three sentences each.
- Privacy and account sections that point to the account page.

**Global chrome**
- The dock: does the active pill read by shape as well as colour?
- The status cluster: no ghosting over the marquee; body text never scrolls under it unreadably.
- The toast: one line, never covering the primary action; it dismisses on action and by itself.
- The header height at 320: keep the board above the fold.

---

## Appendix B — measurement menu (numbers we would love to have on record)

None of these is a gate; each is a fact that would help the next reviewer:

- Cold-load first paint and interactive time at 390, light and dark, with the dataset present and absent.
- Cumulative layout shift on the board, the season hub, and the legends page.
- Interaction-to-next-paint on a pick: land → log → next team (p50/p95).
- Longest main-thread task on a pick at 4× CPU throttle (you have it: 717 ms phone, 188 ms desktop).
- Memory steady state after a full 18-week season.
- Number of requests on first load, and the total transferred bytes (JS / CSS / fonts / dataset).
- Contrast pairs count and holes for any new surface (append to the receipt rather than a new one?).
- Evidence frame count and names; a 390 and 1280 frame for each new surface.
- Number of claims, number of falsifiers, number of DIED.

---

## Appendix C — a small design brief template you could borrow (if useful)

For each new surface, a half page in the report might read:

- **The user arrives from**: the dock / the Team Select badge / a share link / an email? What do they know at this point?
- **The one thing they must understand**: …
- **The primary action** (one), the secondary (one), everything else tertiary.
- **The states** (empty / loading / populated / error / denied): one line each.
- **The theme and colour behaviour** under a takeover: what changes, what stays.
- **Accessibility**: labels, roles, focus order, live region, reduced-motion behaviour.
- **The evidence**: which probe covers it, which frame shows it.

A brief for Share, First-run, and the Account journey would alone fill a very long sitting usefully — and would make the next sitting's decisions cheap.

---

## Appendix D — points of style that past sittings liked (offered, not imposed)

- A sitting that ends with a complete gate and an honest "not built" list is worth more than one that ends with a green gate and a silent gap.
- One claim, one falsifier, one receipt — the discipline that made the last gate trustworthy.
- A tiny "why" sentence under each number in the report carries over to the next reader.
- The shortest possible sentence that is still true; the longest possible session that still respects the clock.
- If a choice is between fidelity to w89 and a better screen: the Owner has said it — better is the goal; w89 is a guide.
- If a choice is between one more atmosphere effect and a clearer screen: it usually depends on the screen; no one knows like you.
- If the session starts to thin, write the state report first; it is the thing that arrives before the next one.
