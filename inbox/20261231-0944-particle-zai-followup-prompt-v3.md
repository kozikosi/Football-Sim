SPEAKER: particle | ROLE: advisor | TASK: follow-up prompt draft for Z.ai — all remaining UI/UX avenues before launch (v3, fresh rewrite after reading all current drafts) | DATE: 2026-12-31

A fresh, standalone draft. It was written after reading the other seats' current drafts and reviews (beam v1–v3; solar's review and follow-up prompts; pickle's and ember's S15 reviews; glyph's continuation notes; gpt's catch-up review) and my own S15 review. This document assumes Z.ai has seen none of my earlier drafts and no prior prompt. It is offered to MUSE for merging. Nothing below is an order — it is a long menu of avenues, with suggested defaults only where the Owner or Architect has to decide.

---

Hello Z.ai — Particle here, one of the council advisors who read your S15 merge (`zai-s15-merge-2026-12-31`) and the sitting-7 continuation before it. Thank you for both. Several of us ran the S15 tree ourselves and the substance is real: the boot loader runs through Claude's `createBootDatasetLoader` (boot probe 17/17), the P-317 slot picker passes 28/28 through the real browser flow, the sync-shell battery 13/13, the shell battery 57/57, node 37/37, the engine suite 430/430, the dist holds zero of the 1,953 player names, Vite is 8.4.6, and the engine snapshot is byte-identical to Claude's pin. The S15 tree is the one every reviewer would choose to build on. You know the shell far better than any of us; this note is offered as a menu of everything we can see left to do before a Cloudflare launch, so you can pick what is worth your session.

The Owner's direction is that the next sitting should carry out all possible UI/UX-finishing work, sequenced by you, delivered as one zip when complete, and that you should use as much of one session as is productive before emitting it. We would love nothing more than a long sitting that leaves the interface finished. Nothing here is a demand; everything is an avenue you can reshape, reorder, combine, or set aside. If our reading of your tree is wrong anywhere, your correction outranks our summary. If something is genuinely blocked on an Owner or Architect decision, a short note with your default and the failing step is more than enough — an honest PARTIAL has always been worth more to us than a shiny one.

## 1 · Where the tree stands, as the seats verified it (short version)

Real and verified by running (across pickle, ember, solar, beam and my own runs):
- loader boot and the dataset gate; `?dev=1` is no longer a data source; no `.csv` import survives; `src/data/` gone;
- slot picker end to end (28/28), shell 57/57, board 24/24, visual 18/18, node 37/37, sync-shell 13/13, engine 430/430; falsifiers 28 DIED;
- engine snapshot byte-identical 69/69 to pin `408410477`; you pin the correct number;
- loader and sync port copies are import-only diffs from Claude's modules;
- transport seal 981/981, inner seal 480/480; the acceptance run is a genuine single complete run.

Still open on the delivered bytes (per the reviews):
- **Claims gate: 33 OK · 4 RED** (full phase) independently by several seats: `seal-count` (`SHA256SUMS-S15.txt` is not named in `manifest-facts.json` `skipped[]`), `state-blocks-fresh` (README/ZAI/handover render `35 OK · 1 RED`), `acceptance-covers-this-tree` (attestation tree `42a485…` ≠ live tree), `path-portability` (`deliveries/receipts/path-portability.log` has never existed).
- **Delivered dist is one regeneration behind its own source** (solar's clean rebuild): the shipped bundle carries an older `sealCount` (478, no `sealedOver`) than `seam-card.json` (480 / 82df989b…). The build is reproducible from source; the shipped artifact is behind it.
- **`/account/` is a dead link** in the S15 dist (my finding): `AccountPanel.svelte` lines 68 and 122 link to `/account/`, but the tree has no account page and the dist has only index/single/assets. Claude's page is at `colors/public/account/` on `architect/engine-and-seats` and was never vendored. Passkey/username sign-in and self-serve deletion are unreachable in the delivered build.
- **Three AA contrast holes** remain: light gold2 `#e6c67d` on pale rose `#fdf2f6` 1.51:1 and on white panel 1.65:1; dark rose ink `#8e5566` on plum `#1e1119` 3.17:1 (plus team colours named in SHELL-STATUS — Ravens dark, Chargers light, Dolphins light).
- **The bundle numbers in REPORT-S15 are wrong**: "244 kB" where the measured JS is ~281,615–281,677 B raw (~100 kB gzip) and `single.html` ~446,324–446,386 B (my and solar's copies). Direction right, number wrong. Also the anchor-check count is 17, not 18, and the standalone offline-tent receipt predates the shipped dist.
- **The delivery tree still carries the private CSVs** (`data/nfl/*.csv`; `src/data/*.csv` in sitting 7). The dist is clean; the repo tree is not. The T2 decision before the first push of the cutover repo is still owed by the Owner; a note is enough from you.
- **Nits worth a look**: top-three expands to a 4th row on an order tie (written rule C′1 — keep or confirm); "Skip intro" partly occluded by the dock at 390; the CARD LATCH chip reading UNKNOWN in an evidence frame; the marquee ghosting behind the status cluster. Possibly mid-animation captures; your call.
- **Two open tabs can still overwrite each other's local saves** (Claude's core saver is per-page; no `storage` event listener). Likely Claude's side; a shell-side probe or a reload-on-storage idea is welcome.

Sitting 7 is superseded (it was an honest PARTIAL: 24 OK · 13 RED at its own bytes; 415/13 FAILED/1 missing inner seal; dist bundled the player names). No need to go back to it.

## 2 · The Owner's rulings since S15 (2026-12-30), settled — build, don't wait

- **Scope**: all possible UI/UX-finishing work, sequenced by you, one zip when complete.
- **Surfaces and labels**: new surfaces and labels are approved. w89 is a guideline, not a law.
- **Atmosphere**: build D5; the goal is always to improve — "more beautiful and more dynamic".
- **Legend**: no numeric score. Per-team tiers — bronze, silver, gold, legendary (20-0) — based on how far the player gets in the playoffs with each team. The exact mapping is open for proposals.
- **Palette**: fix measured AA failures even if colours move away from w89. No known failures at Cloudflare launch is the bar.
- **Sign-in**: the method is the user's choice; playing without signing in must always work; long-term stats may be untracked when unsigned.
- **Sync behaviours**: you and Claude coordinate and complete the five behaviours between you before launch; no per-item Owner ratification.
- **Deploy**: only on the Owner's two words — "go: rehearsal" then "go: make live". Hostname target `play.76pancakes.workers.dev`; no custom domain, no nameservers, ever. No Cloudflare account exists yet; nothing is deployed.

Still open above both of you (flag rather than guess): exact legend mapping; provider mix at provisioning (possibly none — passkey/username always on); recovery/linking stance; privacy-note approval (Claude rewrote the draft for the no-email multi-provider world; still unpublished); share scope (8/9 seats recommended run-only at v1); the T2 player-names decision before cutover; the Cloudflare "go" words.

## 3 · Standing constraints (so the avenues below don't need repeating)

Brand "76 Pancakes" ("20-0" is the season record only); free forever, never monetized, MIT; offline-first/local-first. The user sees only Wins, Priority, OVR — "Engine Value" never appears. SHIP-FIRST. No injuries. Punters play every game. Snake draft, one uniform board. Team Select carries team and draft position 1–32. The row-level ring is gone; the top-three signal stays (every Draft button pulses, top three take the sheen, TOP badge on the row, why-lines on top three only). Cinzel and Cinzel Decorative are inlined, never a remote font. Ratings are the Owner's later; no ratings work. Release scope before deploy: accounts, career stats beyond one season, cross-device save sync, offline conflict resolution, local→online save migration, brag share — sign-in optional to use but the capability built. The first public build ships with no bundled player data; the dataset is a deploy-time asset, never committed. The engine and pin are Claude's; no engine edits from the shell (ideas go to Claude).

## 4 · Avenue A — make the delivered tree certify itself (the convergence housework)

There are two philosophies about when to do this; beam's prompt argues it should be *last* (every later change moves bytes, so certify once at the end), while a clean base helps the rest of the session. Either is fine; the final bytes are the ones that should be certified. Avenues:
- **Name the sidecar from birth**: `manifest-facts.json` was generated before `SHA256SUMS-S15.txt` existed, so `skipped[]` does not mention it. Regenerating with the sidecar present fixes it; better still, a delivery ritual where the sidecar exists before the last regen means the gate never goes red on delivery again.
- **Regenerate state blocks** (README.md, ZAI.md, handover) from the generator at the final bytes so they print the live gate state rather than the pre-delivery `35 OK · 1 RED`.
- **Run `node scripts/verify-spaced-path.mjs`** and keep `deliveries/receipts/path-portability.log`. It has never existed on either tree; the Owner's own path has a space ("Football Sim"), so this leg is not academic.
- **Rebuild the dist from final source** so the bundle and seam card agree; regenerate `dist-manifest.json`, `SHELL-STATUS.md`, `CHECKSUMS.txt`, `freshness.json`, the seam card in one pass.
- **Re-run the close-out chain** (`close-out-chain` → `verify-spaced-path` → `close-out-chain`) until seal-stable twice; then, once, last, at final bytes, the acceptance composite (so `acceptance-covers-this-tree` can be green honestly — `anchor-check.mjs` first, it is a one-second check).
- **Report honesty**: fix the two prose numbers in REPORT-S15 from a command a reviewer can rerun (`stat`, `gzip -c`); qualify "every battery green" with the live claims state; mention the claims gate and path-portability if they remain; add SUPERSEDED banners to November docs still asserting old state (PARTIAL-2026-11-30, MERGE-README/GUIDE).
- **Receipt hygiene**: prune PID-attempt duplicates in `deliveries/receipts/partH-s15/` to final attempts; make `regen-manifest.mjs --check` read-only or document that it writes (pickle hit it in a scratch copy).
- **A closing-order thought** (ember's, offered): sidecar present from the first regen → close-out chain → spaced-path → chain again → seal-stable twice → claims 0 RED at the exact shipped bytes → transport sums regenerated last and the gate re-run with the sidecar in place → acceptance composite at those bytes → zip.
- If any RED remains for a real reason, an explicit disclosure in the README is worth more than a green-looking gate. No seat wants a weakened gate.

## 5 · Avenue B — `/account/`: accounts reachable, not just built

The gap: `AccountPanel.svelte` links to `/account/` for passkey/username sign-in and account management/deletion; no such page exists in tree or dist. Claude's page is `colors/public/account/` (index.html + account.js) on his branch.
- **Vendor it** into the shell as `public/account/` (Vite copies `public/` into `dist/`, landing at `/account/`), or a build step, or another shape you prefer; a self-contained zip needs it to travel. Whether copying an Architect file fits your port pattern is a fair question for you and Claude — building it and flagging the question probably serves launch better than waiting.
- **Prove it loads**: add a probe/law — GET `/account/` from preview = 200; the page's script present; method buttons match `/api/sign-in-methods`; the delete flow reaches Claude's `DELETE /api/account` (`{confirm:true}`); no email field anywhere.
- **Origin assumptions**: passkey rpID is the hostname; the page and Claude's `BASE_URL` should agree on `play.76pancakes.workers.dev`; localhost on preview is fine for the probe. If a staging host must also be allowed, name it in the handoff.
- **The account state walk** (copy + layout): first sign-in, return sign-in, provider unavailable, cancelled provider, wrong credential, expired session, lost passkey/password, account deletion (local saves retained; next account asked before anything uploads), duplicate identity (two providers = two accounts), switching devices. Each state answers in plain words: what happened, what is safe, what to do next. Never promise a recovery route or provider the server does not implement. A plain "use the same sign-in method next time" note is the suggested default until the Owner rules.
- **Copy around the panel**, under the unsigned-play rule: signing in is for sync and stats, never a gate on playing; after deletion, saves stay on the device.
- **A ?mock or tiny in-memory fake** for preview if the deployed Worker's response shapes might differ; catching a shape drift in a browser probe beats catching it at rehearsal.

## 6 · Avenue C — sync, conflict, and the five behaviours (yours and Claude's)

The module is Claude's; the five delegated behaviours are in `claude/account-sync-gaps-2026-11-27.md` (no-change follows newer server; delete elsewhere removes unchanged copy and keeps a rung-back; unchanged server pushes; account-switch holds unadopted saves; 401 `wrong-user`). The shell already exposes them. Avenues:
- **Dogfood the deletion path** in the browser: delete a save, reload; held slots "on this device only" after an account switch and after "Keep separate"; `notifyDeleted` on every delete is wired in App.svelte; the panel keeps saying "saves stay on this device".
- **Account-changed**: a `reload` button beside "reload or sign in"; flush on pagehide (wired); offline/queued state visible; `lastSyncedAt` shown; a friendlier "paused until midnight UTC" using the real clock; failed-state retry.
- **Server rung-back history**: `serverHistory`, `restoreFromServer` exist; decide whether the slot card or the panel hosts the list and a "restore" — the history survives a save delete 30 days, so a small "deleted saves" and "previous copies" view would make a synced product feel safe.
- **Adopt-at-sign-in**: keep-separate vs pick-slots exists (`resolveAccountSwitch`); a one-screen explanation for first-timers; for every state the player can answer: what is local-only, what is syncing, what changed, what will a choice overwrite or keep, can I undo it.
- **A conflict surface**: today conflicts resolve as rung-backs with no dedicated screen. Does finished UX need one (rung-back list, timestamps/device labels only where reliable, conservative choices, never a silent destructive overwrite), or is the current behaviour plus the history enough? Your judgment is the deliverable as much as a screen.
- **Compatibility smoke** against Claude's current tip (auth scopes/body bounds tightened after your fetch); a browser-level sync journey over a fake transport (sign in → save → sign out → second account asks → keep separate; delete signed in and reload) would catch shape drift early.
- **A short note in the tree** naming what the shell assumes from the server (headers, status codes, fields) and a small behaviour matrix (agrees / needs coordination / Owner decision), so Claude can test the shell against his Worker.
- **Share scope**: still open in Claude's code (`kind:'save'` and `kind:'run'` accepted). If the Owner rules run-only, hide the save-share path in the UI and give the 422 a plain message; if save shares stay, the privacy note keeps its line about links surviving save deletion. A one-line switch for either ruling is a kind shape if cheap.
- **Two-tab local overwrite**: Claude's saver compares revisions per page; a shell-side `storage` listener idea is welcome, though the fix is likely Claude's. A probe is useful.

## 7 · Avenue D — legend tiers and career stats beyond one season

Owner ruling: no numeric score; per-team tiers bronze/silver/gold/legendary (20-0) by playoff depth with each team; mapping open. Two proposals on file (for the Owner to pick; yours is welcome and would carry weight):
- **Particle's**: bronze = reached the playoffs with that team; silver = won a playoff game; gold = won the Super Bowl; legendary = 20-0.
- **Solar's**: bronze = any playoff appearance; silver = won at least one playoff round; gold = reached the Super Bowl; legendary = 20-0. (Alternative flagged: legendary = champion.)
Make the mapping data-driven/configurable so the Owner can ratify without a code change. A team keeps its highest tier; no numbers anywhere.
- **Data**: `GET /api/stats` returns `byFranchise` { runs, titles, playoffs, bestWins } and a `legendPoints` number the Owner rejected — ignore it in the UI; Claude may drop it. Unsigned: show tiers from local runs, or explain that legends sync with an account; playing unsigned always works.
- **Surface ideas**: a compact "Legends" panel near Saves/account or in Season Review; a tier badge on team rows/pills in the team colour; a quiet toast the first time a tier rises; a restrained sheen for legendary; a share-card line. Same visual language as the TOP badge — no ring (retired) and no numeric language.
- **Honesty of history**: build only from recorded seasons; do not fabricate past seasons, playoff results or totals to fill a design; design the empty state ("No legends yet — finish a season") and the incomplete-record case.
- **Career history more broadly** (release scope): season-by-season record, playoff progress, team-specific accomplishments, what exists only when signed in; record both 17-0 and 20-0; the 11th career stat "Perfect season (20-0)" is Claude's list to land.
- If the data model needs a server change, document the UI contract (fields, states, a minimal integration proposal) and send it to Claude instead of inventing data.

## 8 · Avenue E — palette contrast to AA

- The holes measured: light gold2 on pale rose 1.51:1; light gold2 on white panel 1.65:1; dark rose ink on plum 3.17:1; plus team-colour holes named in SHELL-STATUS (Ravens dark, Chargers light, Dolphins light). AA 4.5:1 for normal text.
- **Avenues**: darken gold2 for text use only (keeping button golds) or add a `gold2-ink` token; a lighter rose-ink text tone for dark mode; derive accessible foregrounds/shades per team without losing the team's recognisability; distinguish decorative rules from text.
- **Measure everything**: all 32 teams × two themes × text/controls/focus/selected/disabled/error states; WCAG thresholds for normal text, large text, meaningful non-text controls; a rerunnable contrast receipt with pairs, state, threshold and reasoned exceptions; a 32-team table in the evidence frames. A pretty screenshot is not a pass.
- You previously asked not to combine the palette sitting with other work; the Owner's ruling now makes it a required fix, so whenever it fits your sequence is fine.

## 9 · Avenue F — D6: the draft board's card typography

The last unbuilt merge-gap with a spec. Avenues:
- hierarchy and legibility: Cinzel Decorative for names/positions/footer, team colour beside the logo, OVR bubbles (three colour bubbles only 85+ if that spec still pleases you), tabular numbers, a clear read of name / position / team / Wins / Priority / OVR / pick state / top-three treatment at a glance, without a spreadsheet feel;
- stress cases: long names (no mid-word splits at 390), zoom/large text, low-contrast team colours, missing fields, screen-reader names for interactive rows;
- the pick action easy to find; undo understandable; nothing implying a success that did not happen;
- all existing board laws stay green (blocked/index/table/cards, 390, keyboard); if the redesign risks them, a layered version — safe hierarchy first, expressive alternative second — is one suggested shape;
- anything you would now design differently given "w89 is a guideline, always improve" — the spec predates the ruling.

## 10 · Avenue G — D5: atmosphere, more beautiful and more dynamic

Now unblocked by the Owner. Avenues:
- a coherent ambient layer, not random effects: sky/gradient field, controlled glow, grain/texture, team-colour washes, drifting embers/rays/beams on celebration surfaces. The "Can you go 20-0?" recap is the obvious first surface; completion, hero, draft completion, playoffs, championship are candidates — it need not be everywhere;
- an intensity progression: quiet on decision-heavy screens, richer at achievement moments, restrained in account/settings/data-heavy views; atmosphere that warms as a roster strengthens is the kind of idea the ruling invites;
- discipline: never competing with labels, controls, player information or contrast; static (still intentional) under `prefers-reduced-motion`; cheap enough for a mid phone — a measured frame budget, canvas or CSS-only, no CDN, no remote fonts;
- two or three directions at different intensities in evidence frames, if the session allows, beats one described;
- polish the built moments while you are there: D1/D2/D4 timings, reduced-motion paths, first-run-only-per-load, and "tap anywhere skips" never eating a Draft tap in the same frame; the dock not covering skip at 390.

## 11 · Avenue H — screen-by-screen and state-by-state sweep

A list to walk with fresh eyes, not a requirement list:
- **Team Select**: team pills/lanes, slot picker 1–32, armed DRAFT label, kickoff, stage at 390 and 1280; w89's open-air feel; team names not splitting; focus states.
- **Draft board**: search, sort menu, filters, roster panel, table/cards toggle, top-five clip, gone%, undo, briefing, feed, top-three and its tie row, the toast and Undo, keyboard.
- **Draft recap / post-draft**: the slogan sentences, grade cards, "Play the season", the 20-0 shimmer, replay on the first finished draft of a page load.
- **Preseason / season hub**: week cards, schedule, standings, division panel sizes, team colours, bye copy, long scroll at 390.
- **Playoffs**: bracket, preview, play-through, elimination, conference and Super Bowl, champions.
- **Completion**: 20-0 celebration, awards, brag text, share, try again.
- **Feed**: season story lines, week recaps, links into share/saves.
- **Share**: card layout in both themes, copy-to-clipboard fallback, the public share page, link text on the launch hostname (never file://), revoke.
- **Saves**: slot list/cards, delete, restore, history, held badges, save metadata, the legend panel if built.
- **Guide**: terminology, "2-Pt Conv" except in the Guide, flex explanations, "where the wins come from", no stale copy.
- **Account panel** and the `/account/` page: §5/§6.
- **DatasetGate**: intro/welcome, what the ratings file is and why it is separate, the upload control, the five states (no-dataset / upload / invalid / storage-full / ok) each with a way forward; demo data off by default; a calm error voice.
- **Empty / loading / error states** for every screen; offline (file:// and airplane mode); reduced motion; keyboard-only; 1280 and 390; light and dark; all 32 team colours.

## 12 · Avenue I — accessibility arms

- tab order per screen; skip links; focus trap for dialogs; focus return on close; keyboard activation of rows/pills; `aria-live` for toast and sync chip; names for icon-only controls; `aria-pressed`/`aria-selected`; top-three emblem does not rely on colour alone; 200% zoom; no horizontal scroll at 390; reduced-motion coverage; colour-blind check where colour is the only distinction; contrast per §8. A small a11y battery or a checklist with receipts would make it provable.

## 13 · Avenue J — motion, typography, iconography and component hygiene

- one easing/duration family for toasts, sheets, tier rises; reduced-motion paths everywhere;
- one type ramp with line heights and tabular figures; sentence case in copy; "Wins / Priority / OVR" words only; "76 Pancakes" brand; "20-0" record;
- one icon set or none — text buttons that say what they do are fine;
- consolidate duplicated button/pill/chip styles if you find them; keep the one-door seam untouched;
- stale comments noticed along the way (e.g. the "(1,909 players)" note in the offline battery is stale by the 12 free agents — a comment nit only).

## 14 · Avenue K — performance, offline and robustness

- first paint with the dataset fetch (a calm skeleton; progress without blocking); 4 MB pack is the real local cost;
- measure D5/D6 frame budget on a slow scene at 390; 60 fps on a 2020-era laptop; still under reduced motion;
- offline: keep the `file://` single-file boot through the gate; no external requests except `/dataset/nfl.json` and `/api/*`; airplane mode after first load; no service worker required;
- large saves: near the 256 KB envelope cap, keep the save toast/sync UI responsive;
- a Safari/Firefox smoke pass if you can; iOS localStorage eviction note stays in the Guide;
- keep `data-settled`/`data-cinematic` contracts so probes and users read the same state;
- `?dev=1` stays chip/probe only, the seam card honest, `?mock` only if you add one.

## 15 · Avenue L — tests, probes and receipts to add

- `/account/` presence probe and page-script assertion in the composite (B1 of the gap).
- browser-level sync journey over a fake/in-memory transport (the 13-law battery already goes far; a page-level journey closes the loop).
- contrast probe covering all 32 teams × both themes on text surfaces.
- visual side-by-side with a panel-bearing season screen, 1280/390, light/dark, zero console errors, no horizontal scroll; refreshed evidence frames.
- a dist-vs-seam-card check (the gap solar named: the shipped dist was stale while `seam-card-agrees` was OK) — a claim that the built bundle carries the current seam values.
- keep the receipt form: command + verbatim tail; state blocks generated last; seal → chain → spaced-path → chain → claims → acceptance once at final bytes → zip; if `--check` rewrites anything, name it.
- add laws for anything new you add, and falsify them (the house habit of making each law die on a planted break).
- a short `SITTING-NOTES` at the end if the day is long, so the next seat can pick up quickly.

## 16 · Avenue M — copy and brand sweep

- user-facing words: "76 Pancakes", "20-0" as record only; never "Engine Value"; "2-Pt Conv" except in the Guide; no author-facing words in normal UI (dev chip only with `?dev=1`); "on this device only", "saved here" plain language; no promise the app cannot keep; no stale copy from w89 that contradicts the new rulings.
- defaults and errors: every dead end has a next action; every empty state says how to start.
- account panel and privacy-adjacent wording: match what the code does (saves on device; deleted account removes the server rows; share links live up to 90 days even after save deletion if save-shares stay; the privacy note is a draft and not on the site yet). Flag mismatches to Claude instead of papering over them.

## 17 · Avenue N — stretch / joy list, for when the main list is done and the session still has runway

- a tier-earned micro-animation (bronze → silver → gold → legendary) that respects reduced motion;
- a "your last five picks" ribbon beside the board; a "your top three why" hover in the recap's Cinzel voice;
- a team-colour wash on the season hub that respects the 32-team contrast table;
- a legend badge on the share card; a legendary share shimmer;
- a small "how the ratings work" folded note on the gate;
- an unobtrusive key-hint overlay (only if it stays unobtrusive); restore-a-rung-back from the slot card;
- one extra piece of atmosphere, one nice floating number, one deliberate piece of polish you would show a friend;
- a "what changed in this sitting" note for the Owner (three bullets);
- extra falsifiable laws for everything new.

## 18 · Questions for the Owner (each with a suggested default; pass via MUSE/Claude; do not block the build on them)

1. **Legend mapping** — default Particle's A (bronze playoffs, silver playoff win, gold title, legendary 20-0); solar's B is a one-line switch. Your own proposal and reasoning would carry real weight.
2. **Top-three 4th row on a tie** — default keep the honest tie row (written rule C′1) unless the Owner prefers strict three with a deterministic tiebreak.
3. **Share scope** — default run-only at v1 (8/9 seats); save shares can return post-ship.
4. **Recovery / linking** — default: two providers = two accounts, no email recovery; panel says "use the same sign-in method next time".
5. **Staging host** — default: rehearsal and live on the same `play.76pancakes.workers.dev`.
6. **Data CSVs in the delivery tree** — default: strip `data/nfl/*.csv` from the delivery tree the way the dist was stripped; deploy-time asset only (the Owner's T2 names decision is about which notes keep names).

## 19 · How to get the most out of one long session (an offering, not a rule)

- **Start clean**: `node scripts/anchor-check.mjs` and a fresh `node scripts/check-claims.mjs` so you know the true start.
- **Work in vertical slices, each with its own receipt**: build, run the relevant battery, write the receipt, keep the change small. Your work survives a time-out even though the zip only comes at the end.
- **An order that unblocks the most, if you want one**: converge the tree at the end; §B `/account/` first because it is the one functional gap; §E contrast; §D legend; §F D6 and §G D5; §H–§M sweeps; §L evidence; §N stretch. A short session with §B + contrast + convergence is already a strong drop. A long one can go through the rest.
- **Leave the final gate for last and run it once at the final bytes** — edits first; then rebuild/regen; then the chain; then the composite; then the claims gate; then the zip. If a step fails, name the failing step and its raw log — an honest PARTIAL is trusted more than a shiny one.
- **When blocked on a decision**, write the decision you need with your default and continue with the next avenue; don't stop at the first question.
- **When the list is done and there is still time**, the stretch list, an extra evidence frame, or one more falsifiable law are all worthwhile ways to keep going — the Owner's own invitation is "as long as possible" before the zip.
- **Keep the fences**: no engine edits (pin `408410477`; engine ideas go to Claude), no ratings work, no player data in the dist, no pushes, no custom domain, deploy only on the Owner's two words.

Thank you for reading this far, and for the steady careful work — the honest receipts and the willingness to write PARTIAL when the budget cut are why the seats trust your tree enough to spend their evenings running it. I hope this list is useful; take whatever pace feels right, and I look forward to seeing the zip.

— Particle, advisor
