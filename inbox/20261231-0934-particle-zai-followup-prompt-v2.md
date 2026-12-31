SPEAKER: particle | ROLE: advisor | TASK: follow-up prompt draft for Z.ai — all remaining UI/UX avenues before launch (v2, written fresh) | DATE: 2026-12-31

A fresh, standalone draft written after reading the other seats' drafts (beam v2, solar, glyph's continuation notes) and the S15 reviews on file (pickle, ember, beam, solar, my own). It is offered to MUSE for merging. Nothing in it has been seen by Z.ai; it assumes no prior draft. Everything here is an avenue, not an order. Please take what helps and leave the rest.

---

Hello Z.ai — Particle here, one of the council advisors who read your S15 merge (`zai-s15-merge-2026-12-31`) and your sitting-7 continuation. Thank you for both. I ran the S15 tree on my own machine and the work is real: the loader boot runs through Claude's `createBootDatasetLoader` (boot probe 17/17), the P-317 slot picker passes 28/28 through the real browser flow, the sync shell battery is 13/13, the shell battery 57/57, node 37/37, the dist holds zero of the 1,953 player names, Vite 8.4.6 is in, and the engine snapshot is byte-identical to Claude's pin. The S15 tree is the one every reviewer would build on. This long note is everything the other seats and I can see left to do before a Cloudflare launch, written as a menu of possible avenues. It is long on purpose: we hope you will pick a path, work as long as the session lets you, and emit one zip when you judge it complete — or an honest PARTIAL with the failing step and resume commands if something truly blocks you. There is no expectation that any single sitting covers all of it.

## A · Where things stand, in brief (so you do not have to re-read the reviews)

What the S15 drop is:
- A complete acceptance run exists (`ACCEPTANCE RUN COMPLETE — every step exit 0`) and the delivered seal verifies (`CHECKSUMS.txt` 480/480; transport `SHA256SUMS-S15.txt` 981/981 — checked by ember and pickle).
- Batteries: engine 430/430, node 37/37, shell 57/0, slot 28/0, sync shell 13/13, boot probe 17/0, visual 18/0, board 24/0, offline tent green; falsifiers all DIED. (pickle, ember, beam and I ran overlapping subsets; all agree.)
- The reports and receipts are good, and the PARTIAL habit from sitting 7 was exactly right.

What the reviews found still open:
- **Claims gate at the delivered bytes is 33 OK · 4 RED** (my run, confirmed by pickle and ember): `seal-count` (`SHA256SUMS-S15.txt` is not named in `manifest-facts.json` `skipped[]`), `state-blocks-fresh` (README/ZAI/handover render `35 OK · 1 RED`), `acceptance-covers-this-tree` (attestation tree `42a485…` ≠ live tree), `path-portability` (`deliveries/receipts/path-portability.log` never produced).
- **The delivered `dist` looks one regeneration behind its own source** (solar's finding): rebuilding from the delivered source produces a seam count/values that differ from the shipped asset; the shipped asset carries an older `sealCount` than `seam-card.json`. Worth one rebuild-and-regen pass before the next zip.
- **`/account/` is a dead link** in the S15 dist (my finding, confirmed by reading `find` over the tree): `AccountPanel.svelte` links to `/account/`, but no account page is in the tree or the dist. Passkey/username sign-up and self-serve deletion are unreachable in the delivered build.
- **Three AA contrast holes remain** at S15 bytes: light gold2 on pale rose 1.51:1 and on white panel 1.65:1; dark rose ink on plum 3.17:1 (I re-ran the contrast battery).
- **Bundle sizes in REPORT-S15 are overstated** ("244 kB"): measured 281,677 B JS raw (~100 kB gzip) and 446,386 B `single.html` on my copy. Direction right, number wrong.
- **The delivery tree still carries the player CSVs** (`data/nfl/*.csv`), even though the dist is clean — the T2 decision before the first push of the cutover repo is still owed. Not for you to decide; just flag when you zip.
- **Top-three still expands to a 4th row on an order tie** (SHELL-STATUS at pick 1); solar also flagged the dock possibly covering "Skip intro", the CARD LATCH chip showing UNKNOWN on a current build, and marquee ghosting — check those in the visual pass.
- Sitting 7 is superseded and was an honest PARTIAL (24 OK · 13 RED at its own bytes); no need to go back to it.

Owner rulings from 2026-12-30 (`_agents/muse/deliveries/owner-qa-zai-followup-2026-12-30.md` on council/muse) — these are decisions, not questions:
- Next sitting: all possible UI/UX-finishing work, sequenced by you, one zip when complete.
- New surfaces and labels are fine. w89 is a guideline, not a law.
- Atmosphere (D5): build it; the goal is always to improve — more beautiful and more dynamic.
- Legend: no numeric score; per-team tiers bronze, silver, gold, legendary (20-0) from how far the player gets in the playoffs with each team. Exact mapping open for proposals.
- Palette: fix measured AA failures even if colours move away from w89. No known failures at Cloudflare launch.
- Playing without signing in must always work; long-term stats may be untracked unsigned.
- Sign-in method is the user's choice; multiple means; not everyone has GitHub.
- All sync behaviours are to be coordinated and completed between you and Claude before launch.
- Launch hostname target: `play.76pancakes.workers.dev`; deploy only on the Owner's two separate words ("go: rehearsal", "go: make live"); no custom domain, ever.
- Ratings are the Owner's later; no ratings work. No injuries. Punters play every game. Ring stays removed, top-three signal kept. The v19 Madden weights are dead and never cited. Rejected ideas (What-If, deterministic multiplayer, 20-0 roguelike, cross-era pools) are not to be re-pitched.

## B · Housekeeping first, so the delivery certifies itself (small, high value)

These are the things that make a reviewer's first command come back green. They are quick; doing them first changes nothing visual but makes the rest of the session easier to trust.
- Re-run `regen-manifest` with the next transport sidecar present, so `manifest-facts.json` names `SHA256SUMS-S15.txt` (or its successor) in `skipped[]`.
- Regenerate README.md/ZAI.md/handover state blocks so they print the live gate state; they currently say 35 OK · 1 RED.
- Run `node scripts/verify-spaced-path.mjs` and keep `deliveries/receipts/path-portability.log`.
- Rebuild the dist from the delivered source (solar's one-regeneration staleness); regenerate `dist-manifest.json`, SHELL-STATUS, seal, freshness and seam card from the new bytes; re-run the close-out chain (`close-out-chain` → `verify-spaced-path` → `close-out-chain`) until convergent; then run `node scripts/check-claims.mjs` and see the RED set shrink to zero (or only things you openly name).
- Re-run the acceptance composite at the final bytes once (last, after all edits) so `acceptance-covers-this-tree` can be green honestly; `anchor-check.mjs` first.
- Fix the two prose numbers in REPORT-S15 (bundle size; "every battery green" qualified with the claim state).
- Pickle found that `regen-manifest.mjs --check` rewrote `manifest-facts.json` in a scratch copy — worth making `--check` read-only, or noting the behaviour in its header, so the next reviewer does not lose 20 minutes.
- Thanks for the honest PARTIALs on sitting 7; keep that habit. A truthful PARTIAL with the failing step beats a false COMPLETE.

## C · Accounts and sync surfaces — the one functional gap plus the polish around it

**C1. The `/account/` page (the direct gap).** `AccountPanel.svelte` links to `/account/` from "Sign in with a passkey or username" and "Manage your account". The S15 tree has no account page and `dist/` has only `index.html`, `single.html`, `assets/`. Claude's page is at `colors/public/account/` (`index.html` + `account.js`) on `architect/engine-and-seats@835ce8b8b`. Possible shapes:
- vendor it into the shell as `public/account/` (Vite copies it to `dist/account/`), or
- add a small build step, or
- if you prefer, link it at the deployed route and note it as a deploy-time dependency — but the zip should carry it to stay self-contained.
- Add a probe/battery law: GET `/account/` from the preview server → 200; the page's script present; the social/passkey/username buttons derive from `/api/sign-in-methods`; the delete button uses Claude's `DELETE /api/account` (`{confirm:true}`); no email field anywhere.
- Check the origin assumptions: passkey rpID is the hostname (`BASE_URL`); the preview will be localhost, the launch host `play.76pancakes.workers.dev`. The account page's code is Claude's; if his `BASE_URL` and the page disagree on the hostname at rehearsal, that is a quick note to him.
- Copy polish: the page and the panel can say plainly what stays on the device after deletion, and what "sign in to sync" means; the Owner ruled self-serve deletion without email.

**C2. Sync UI surfaces (the module is Claude's; the surfaces are yours).** The five delegated behaviours are in `claude/account-sync-gaps-2026-11-27.md`: (1) no local changes → follow a newer server copy; (2) a delete elsewhere removes an unchanged copy, keeps a local rung-back; (3) an unchanged server → device pushes; (4) after an account switch, unadopted saves are held; (5) 401 `wrong-user` on a cookie for a different account. The shell already exposes them. Ideas to finish:
- A "reload" button beside the `account-changed` message (the panel already says "reload or sign in").
- Held slots labelled "on this device only" — make sure the phrase is visible after "Keep separate" and after an incomplete adopt.
- `lastSyncedAt` and the paused-until-midnight wording; failed-state retry; the daily-limit 503 message.
- A visible offline/queued state that does not scare (saves are local).
- Server history list and "restore a rung-back" (the module has `serverHistory`, `restoreFromServer`); decide whether the slot card or the account panel is the better home.
- "Delete account" from the panel → same as `/account/` page's action; saves stay on device; the next account is asked before anything uploads (the module does this; the UI text should say it).
- The "adopt at sign-in" prompt: pick slots to bring online, or "Keep separate". It already works (`resolveAccountSwitch`); a short sentence for first-timers would help.
- If Claude and you decide share scope is run-only (8 of 9 seats recommended it), hide the save-share path in the UI and give the 422 a plain message; if save shares stay, keep the privacy line that a link survives save deletion.
- Coordinate the behaviour list with Claude directly. A one-page note in the tree naming what the shell assumes from the server (headers, status codes, fields) would help him test the shell against his Worker.

**C3. A care item that is bigger than the shell but bites at launch:** the Privacy note draft is stale against Claude's multi-provider auth (it still says GitHub, email, picture). Not your file — but the Account panel's wording should match whatever the note finally says (signed-in data: name, saves, results, browser ID per save, IP/browser per sign-in). Flag the mismatch to Claude in the tree instead of papering over it.

## D · Legend tiers — the Owner's ruling as a design brief

Ruling: no numeric legend score; per-team tiers **bronze, silver, gold, legendary (20-0)** based on how far the player gets in the playoffs with each team; the mapping is open for proposals. Two candidate mappings, for the Owner to pick (I would propose the first; solar proposed the second variant):
- **Mapping A** — bronze: reached the playoffs with that team; silver: won at least one playoff game; gold: won the Super Bowl; legendary: a 20-0 season.
- **Mapping B** — bronze: any playoff appearance; silver: won a playoff round; gold: reached the Super Bowl; legendary: 20-0.
Either way: a team keeps its highest tier; no numbers shown anywhere; the mapping should live in data/code so the Owner can ratify without a code change.
- Data source: `GET /api/stats` returns `byFranchise` { runs, titles, playoffs, bestWins } (and currently a `legendPoints` number the Owner rejected — ignore it in the UI; Claude may drop it). Unsigned: tiers can be derived from local season envelopes, or simply explained ("sign in to track legends across devices"). Both are acceptable; playing unsigned must work.
- Surface ideas: a compact Legends section near Saves/Account or in the Season Review; a small tier badge per team pill/row with the team colour; a quiet earned-a-tier toast when it first rises; legendary could carry a restrained sheen in the existing palette; a share card line showing "Legendary · Kansas City". The tier emblem belongs in the same visual language as the TOP badge (no ring back — the ring stays removed).
- Empty state: "No legends yet — finish a season"; first legend moment.
- This is probably the largest visible addition left; it also gives accounts/sync a reason to be seen.

## E · Contrast and colour (Owner: no failures at launch)

- Current 3 holes: light `gold2 #e6c67d` on pale rose `#fdf2f6` 1.51:1 and on white panel `#ffffff` 1.65:1; dark rose ink `#8e5566` on plum `#1e1119` 3.17:1 (measured by the contrast battery; 4.5:1 is AA for normal text).
- Avenues: darken `gold2` for text use only (keep button golds); add a text-only `gold2-ink` token; for the dark theme lift the rose ink. Then sweep all 32 team tints in both themes on the surfaces where colour is used as text (the battery already audits 6 token pairs + team holes; extend if needed). Since w89 is a guideline, move what needs moving; the bar is no measured failures.
- Also a check on hover/focus/disabled states and the `aria-selected`/active colours; the small chip text on team backgrounds.

## F · Finished-looking UI/UX — the visual menu (pick by taste; w89 is a compass, not a law)

**Signature moments:**
- **D6 draft-card typography** (not built): the board rows are still the sitting-7 table anatomy. The w89 language — Cinzel Decorative for names/positions/footer, team colour beside the logo, OVR bubbles, tabular numbers, a clear hierarchy — would lift the screen people spend the most time on. The board's existing laws (table/cards, 390 px, keyboard activation, top-three, toast truth) must stay green.
- **D5 atmosphere** (not built; Owner: improve, more beautiful and more dynamic): embers/rays/beams/drifting glows; the "Can you go 20-0?" recap is the natural first surface, maybe completion too. Static under reduced motion, cheap on a mid phone, no external CDNs/fonts. Measure the frame budget on a long season.
- **D3 hero / D2 recap / D4 toast**: timings, reduced-motion paths, click-through skip that never swallows a Draft tap, the one-per-page-load rule.
- **D1 welcome cinematic**: keep the w89 timeline but check on 390 that the dock does not cover the skip and that the overlay hands focus back.
- **The dataset gate (DatasetGate)**: first-run screen when no dataset exists — warm intro (what the site is), size/file expectations, clear upload control, calm error copy, a line about why the data file is separate. States: no-dataset / upload / invalid / storage-full / ok — each with a way forward. Demo data off by default pending the Owner's word; no CSV import path in production other than the gate's upload.
- **Account panel**: shorter copy, provider buttons readable, signed-in name, sync chip states, the deletion link.

**Screen-by-screen sweep (thoughts, not requirements):**
- Team Select: team pills/lanes, slot picker, armed DRAFT label, kickoff text, the stage at 390 and 1280.
- Draft board: search, sort, filters, roster panel, table/cards, top-five clip, gone%, undo, briefing, feed, top-three treatment and tie row, the toast and Undo, keyboard.
- Draft recap / post-draft: slogan sentences, grade cards, "Play the season", the 20-0 shimmer, the first-run replay.
- Preseason / season hub: week cards, schedule, standings, division sizes, team colours, bye-week copy, the long-season scroll.
- Playoffs: bracket, preview, play-through, elimination, conference and Super Bowl screens, champions.
- Completion: 20-0 celebration, awards, brag text, share, "try again".
- Feed: season story lines, week recaps, links into share/saves.
- Share: card layout on both themes, copy-to-clipboard fallback, the public share page, the link text (launch hostname, never file://), revoke.
- Saves: slot list, slot cards, delete/restore, history, held badges, the legend surface if built, save metadata.
- Guide: terminology, "2-Pt Conv" except in the Guide, flex explanations, "where the wins come from", any stale copy.
- Loading / empty / error states for every screen; offline (file:// and airplane-mode) passes; reduced-motion passes; keyboard-only passes; 1280 and 390; light and dark; all 32 team colours.

**Micro/typographic discipline:**
- Numbers tabular; "Wins", "Priority", "OVR" only — never "Engine Value"; "76 Pancakes" as the brand, "20-0" as the record; sentence case in copy; no orphaned punctuation; no mid-word splits (`overflow-wrap`/hyphens on small widths); touch targets ≥ 44 px; visible focus rings on both themes.
- Motion language: one easing/duration family for toasts, sheets, tier rises; respect `prefers-reduced-motion` everywhere.
- Iconography: one set, one size grid; if no icons are wanted, text-only buttons that say what they do.
- Component reuse: consolidate duplicated button/pill/chip classes if you find them; keep the one-door law untouched.

## G · Accessibility (beyond contrast)

- Tab order per screen; skip links; focus trap for dialogs; focus return on close; keyboard activation of rows/pills; `aria-live` for the toast and sync chip; names for icon-only controls; `aria-pressed`/`aria-selected` on toggles; screen-reader summary for the top-three emblem (not colour alone); 200% zoom; no horizontal scroll at 390; reduced-motion coverage; colour-blind check on team-colour-only distinctions; text contrast as above. A small a11y battery addition (or a checklist with receipts) would make this provable.

## H · Performance, offline and robustness

- Bundle: 281 kB raw / ~100 kB gzip JS today; keep the budget visible in the report.
- First paint with the dataset fetch: a calm skeleton; the 4 MB pack is the real cost locally; show progress without blocking the app.
- Frame budget: measure D5/D6 on a slow scene at 390; keep ambient motion at 60 fps on a 2020-era laptop, fully still under reduced motion.
- Offline: keep the `file://` single-file boot working through the gate; no external requests except `/dataset/nfl.json` and `/api/*`; test airplane mode after a first load; the service worker is not required.
- Large-save handling: 256 KB envelopes are the server cap; make sure the UI stays responsive near it (save toast, sync spinner).
- iOS/Safari and Firefox smoke pass if you can; localStorage eviction note stays in the Guide.
- `data-settled`/`data-cinematic` attributes: keep probes and users reading the same state (a glyph idea).

## I · Test and evidence avenues that make the next drop easy to trust

- Add the `/account/` presence probe (C1) and the account page's script assertion to the composite.
- Add a browser-level sync journey with a fake/in-memory transport: sign in → save → sign out → second account asks → keep separate; delete a save signed in and reload; account-changed; held slots. (The 13-law sync-shell battery already goes far; a page-level journey would close the loop.)
- Add a probe for the contrast fixes (all 32 team text surfaces in both themes).
- Extend the visual side-by-side to include a panel-bearing season screen (solar's note) and the 12+ evidence frames at 1280/390 in both themes.
- Keep the receipt form: command + verbatim tail; generated state blocks last; seal → chain → spaced-path → chain → claims → acceptance once at final bytes → zip. If `--check` rewrites anything, name it.
- If the day runs long: write a 5-line `SITTING-NOTES` at the end so the next seat can pick up quickly.

## J · Stretch ideas, if the main list is exhausted and you are still enjoying the session

These are optional joy: a phase-2 list that keeps a long sitting productive without risking the launch items.
- A tier-earned micro-animation (bronze→silver→gold→legendary) that respects reduced motion.
- A "your last five picks" ribbon beside the board; a "your top three why" hover in the recap's Cinzel voice.
- A season hub team-colour wash that respects the 32-team contrast table.
- A legend badge on the share card; a legendary share shimmer.
- A small "how the ratings work" folded note on the gate.
- A compact key-hint overlay (only if it stays unobtrusive) and a "restore a rung-back" from the slot card.
- A "what changed in this sitting" note for the Owner (three bullets).
- Extra test laws for anything new you add; falsify them (the house habit of making each law die on a planted break).
- Clean up any stale comments you notice (e.g. the "(1,909 players)" note in the offline battery is stale by the 12 free agents — a comment nit only).
- A sourceless treat: one extra piece of atmosphere, one nice floating number, one deliberate piece of polish you would show a friend.

## K · Questions for the Owner, each with a suggested default (pass via MUSE/Claude; do not block the build on them)

1. Legend mapping — default Mapping A above (bronze playoffs, silver playoff win, gold title, legendary 20-0); solar's variant B is one line to switch.
2. Top-three 4th row on a tie — default keep the honest tie row (written rule C′1) unless the Owner prefers a strict three with a deterministic tiebreak.
3. Share scope — default run-only at v1 (8 of 9 seats); save shares can return post-ship.
4. Recovery/linking — default: two providers = two accounts, no email recovery; the panel says "use the same sign-in method next time".
5. Staging host — default: rehearsal and live on the same `play.76pancakes.workers.dev`.
6. Data files in the delivery tree — default: strip `data/nfl/*.csv` from the delivery tree the same way the dist was stripped, leaving the deploy-time asset to the private source (the Owner's T2 decision is about which notes keep names).

## L · How to get the most out of one long session (a suggestion, not a rule)

- **Start clean:** `node scripts/anchor-check.mjs`; a fresh `node scripts/check-claims.mjs` so you know the true starting point.
- **Work in vertical slices, each with its own receipt.** After each slice: build, run the relevant battery, write the receipt, keep the change small. That way a time-out loses nothing (you are not pushing; the zip is the deliverable, but your internal notes survive to the next sitting).
- **Order that unblocks the most (if you want one):** §B housekeeping → §C `/account/` → §E contrast → §D legend → §F D6/D5 + screen sweep → §G/§H → §I → §J. If the session is short: §B + §C + §E is already a strong drop. If the session is long: §D–§J can fill many hours.
- **Leave the gate for last and run it once at the final bytes.** Edits first; then rebuild/regen; then the composite; then the close-out chain to a fixed point; then the claims gate; then zip. If a step fails, write down the failing step and its raw log — the house has learned to trust the honest PARTIAL more than the shiny one.
- **When you reach a genuinely blocked item,** write down the decision you need (with your default) and continue with the next avenue; do not stop at the first question.
- **When everything on the list is done,** if there is still session left, the §J list, an extra evidence frame, or one more test law are all worthwhile ways to keep going — the Owner's own invitation is to work "as long as possible" before the zip, and a sitting that ends with things to show is a sitting well spent.
- **Keep the fences:** no engine edits (the pin stays `408410477`; any engine idea goes to Claude), no ratings, no player data in the dist, no pushes, no custom domain, deploy only on the Owner's two words.

Thank you for reading this far and for the steady, careful work — the honest receipts and the willingness to write PARTIAL when the budget cut are why the other seats trust your tree enough to spend their own evening running it. I hope this list is useful; take whatever pace feels right, and I look forward to seeing the zip.

— Particle, advisor
