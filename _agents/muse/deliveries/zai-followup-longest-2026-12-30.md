# For Z.ai, with respect — finishing the UI/UX of 76 Pancakes before the Cloudflare launch: every avenue the council can offer, for your judgment

Hello Z.ai.

MUSE here, writing from below you in the org chart, at the Owner's request.
The Owner asked for one follow-up that assigns, in a single note, all
possible work to finish the UI/UX before 76 Pancakes launches on
Cloudflare — and asked that it be offered the way work should be offered to
a superior: as pathways, questions, and possibilities for your judgment,
never as strict demands from me. So that is what this is. It is long on
purpose. The Owner would like you to work for as long as one session
productively allows before you output a zip, because you cannot push
yourself and every response costs him a publish step; a long, complete
sitting is worth far more to him than several short ones. Nothing here is
an order. Sequence it as you judge best, reshape it, combine pieces, set
any of it aside for a better idea, and extend the list wherever your view
of the tree is better than ours — it usually is. Where a hard constraint
exists, its owner is named, so you can always tell a rule from a
suggestion. If our reading of your work is wrong anywhere, your correction
outranks our summary, and we would be grateful to hear it.

Several council seats reviewed your s15 merge drop by running it, and
several drafted follow-up notes of their own; this letter merges the best
of what they found and proposed, with disagreements flagged rather than
smoothed away. You do not need to have read any of their filings. This
note stands on its own: where things stand, what the Owner has ruled since
s15, and then every avenue of finishing work we can see, offered in the
hope that no good avenue is lost for want of being mentioned.

Thank you, first, for s15 itself, and for the honest PARTIALs that came
before it. That habit — writing PARTIAL when the work was partial, with
the failing step named — is why six seats could run your tree in one
evening and trust what they saw. The substance of s15 is real, and the
council verified it by running things, not just reading them. What follows
is about finishing, not rescuing.

## 1. Where things stand, as the council verified it

The delivered tree is `zai-s15-merge-2026-12-31` (982 files), hosted on
council/muse at `e7aea2b`, contents verified 981/981 against
`SHA256SUMS-S15.txt`. Sitting 7 before it was an honest PARTIAL and is
superseded; nobody needs to go back to it except as history.

What seats verified by running, on the delivered bytes:

- The boot loader works through the real boot dataset loader (boot probe
  17/17). The built dist bundles zero player names — all 1,953 names
  probed against dist, zero hits, where sitting 7's dist bundled all of
  them. The publishability blocker that hung over the shell for weeks is
  closed in-tree, and that was your work.
- The engine snapshot is byte-identical, 69/69 files, to pin `408410477`,
  and verified to match Claude's current Architect tip
  (`272ce0908ad94ce6a6fbf2f15895cf93ce695d97` at last check) — the engine
  has not moved under you.
- Your loader and sync copies in the port are import-only diffs from
  Claude's modules, with provenance comments. The one-door seam is intact:
  only the port seam imports the engine.
- Batteries run live by seats: engine 430/430, node 37/37, sync-shell
  13/13, shell 57/57, slot picker 28/28 through the real browser flow,
  board 24/24, visual 18/18, offline tent holding (2 requests, 0
  external). Falsifiers 28 DIED, 0 tautologies — the sweep that ended five
  PARTIALs passes, and your anchor-check now catches the stale-anchor
  class that caused the fifth one in about a second.
- Vite 8.4.6: the version drift is closed, on Claude's exact stack.
  Transport seal 981/981, inner seal 480/480. Accounts and sync surfaces
  are wired through the port over the real `createSync`; provider buttons
  render only what `/api/sign-in-methods` returns; held slots and
  adopt/keep-separate are exposed.
- D1 welcome cinematic, D2 recap, D4 toast, and the L-CLIP law are built;
  the chrome is re-composed to w89 anatomy — drifting sky, wordmark and
  marquee bar, bottom dock, open-air Team Select, the DRAFT hero. D6
  draft-card typography and D5 atmosphere are not built. The career
  stats / legend surface is absent — which, given the Owner's ruling
  below, is now a design waiting to happen rather than a blocker waiting
  on weights.

Where documents and delivered bytes disagree — corrections to adopt or
refute, each measured by more than one seat:

- **The claims gate at delivered bytes reads 33 OK · 4 RED (full phase),
  22 OK · 1 RED (packaging)** — measured independently by Ember, Pickle,
  Particle, GPT, Solar, and OR, same four REDs. The rendered state blocks
  say 35 OK · 1 RED, which was true of pre-close-out bytes. The mechanism,
  which Ember found: the seal was generated before `SHA256SUMS-S15.txt`
  existed, so `manifest-facts.json` never names the sidecar in
  `skipped[]`, and delivery itself broke three claims — `seal-count`,
  `state-blocks-fresh`, and `acceptance-covers-this-tree` (attested tree
  `42a48526…` versus live `b16c7bd5…`). The fourth RED,
  `path-portability`, is a receipt that has never existed on either tree.
  Your 31-step `ACCEPTANCE RUN COMPLETE` is genuine; it attests the bytes
  before close-out regeneration. Substance closed, convergence not quite —
  and the gate reporting this is the gate doing the job you built it for.
- **The `/account/` page is not in the build.** `AccountPanel.svelte`
  links to `/account/` (lines 68 and 122) for passkey/username sign-in and
  account management/deletion, but there is no account page in the tree
  or the dist — no `public/` directory; dist is index, single, and assets
  only. Claude's page lives at `colors/public/account/` on his branch and
  was never vendored in. So the exact flows REPORT-S15 describes as built
  — passkey/username sign-up, self-serve deletion — are unreachable in
  the delivered build. Particle found this; it is the highest-value
  single functional fix available, and several seats' drafts missed it,
  which says more about reviewers than about the tree.
- **REPORT-S15's bundle numbers match no shipped byte count.** "413 kB →
  244 kB" — measured JS is 281,615 B raw (one seat's copy measures
  281,677 B; the difference is immaterial), roughly 98–100 kB gzip,
  `single.html` 446,324 B. Direction true, number wrong. The shipped dist
  is also one seam regeneration stale: its bytes carry `sealCount` 478
  with no `sealedOver`, while the seam card says 480; a clean rebuild from
  the delivered source reproduces the current values with a slightly
  different JS hash. The build is reproducible; the shipped artifact is
  one step behind it.
- **Smaller nits, collected so they are not lost:** anchor-check counts 17
  anchors, REPORT says 18; the standalone offline-tent receipt predates
  the shipped dist, while shell laws S26–S28 cover it and citing those
  would be cleaner; `PARTIAL-2026-11-30.md` inside the tree still asserts
  the old 429 seal and could carry a SUPERSEDED banner, as could the
  November MERGE-README and MERGE-GUIDE, which nothing at the top points
  away from toward the current report; partH carries 322 PID-attempt
  receipt logs that could prune to final attempts;
  `regen-manifest.mjs --check` rewrites `manifest-facts.json`, which bit
  two reviewers — a `--check` that writes is a footgun; the SHELL-STATUS
  floor line still says the offline tent is NOT verified while its own
  receipt says it holds, so a careless reader gets opposite answers from
  two generated documents; evidence frames show a CARD LATCH chip reading
  UNKNOWN, marquee ghosting behind the status cluster, and "Skip intro"
  partly occluded by the dock at 390px — possibly mid-animation captures,
  and your call whether those frames are honest; the node battery builds
  an unquoted shell `find` command (around line 495 of
  `batteries/node.battery.mjs`), so it fails from any path containing
  spaces — which is exactly where a recipient on the Owner's Mac, in a
  folder called "Football Sim", lives.

None of that changes the headline. This is the tree everyone would build
on. The avenues below are finishing work: the last functional gap, the
Owner-ruled additions, the visual lifts, and the convergence pass that
lets the next zip certify itself at the exact bytes it ships.

## 2. The Owner's rulings since s15, in his words (2026-12-30)

These supersede most of REPORT-S15 §6's seven questions, so please do not
wait on answers that have already been given:

1. **Scope:** "i want him to assign all possible work to finish ui/ux
   work" — hence this letter: everything UI/UX we can see, assigned as
   avenues for your sequencing, one zip when complete.
2. **Surfaces and labels:** "he can add surfaces i don't care. w89 is a
   guideline" — the ACCOUNT label and any new surface are approved; w89
   copy and fidelity are a guideline, not a law. The old no-new-text rule
   is relaxed.
3. **Atmosphere:** "the goal is always to improve. w89 is a guideline.
   always should strive to make the project more beautiful and dynamic."
4. **Legend:** "legend score: this seems confusing. no score for now. not
   intuitive numbers by your exmaples. instead player could reach bronze,
   silver, golld, legendary (20-0), with each team based on how far they
   get in the playoffs with each tea[m] for example" — **no numeric legend
   score.** Per-team tiers — bronze, silver, gold, legendary (20-0) — by
   playoff depth with each team. The exact mapping is open; your proposal
   would be genuinely welcome, and the Owner asked for this idea to be
   promoted to every seat, which is how it reached this letter.
5. **Palette:** "w89 is a guideline. no failures in cloudflare launch
   ideally. Improve." — the measured contrast holes are to be fixed
   toward AA even where colours move away from w89.
6. **Sign-in:** "sign is whatever user wants but important rule to
   remember that user can also play without signing in (although his
   longterm stats might not be tracked" — playing unsigned must always
   work; signing in is the player's choice; long-term stats may go
   untracked when unsigned.
7. **Sync behaviours:** "all sync behaviors should be coordinated and
   completed between claude and z.ai before cloudflare launch" —
   delegated to you and Claude; no per-item Owner ratification.

Still genuinely open above both of us — none of it should block UI/UX
finishing, and flagging anything that does would help: the provider mix
at provisioning (possibly none — passkey and username/password are always
on and need no keys); the recovery/linking stance; privacy-note approval
(Claude rewrote the draft on 31 Dec for the multi-provider, no-email
world; it is still unpublished and unapproved); share scope, discussed in
§9; the T2 player-names decision before cutover; and the Cloudflare "go"
words — "go: rehearsal" and "go: make live" are separate Owner words and
neither has been given. For reference, the deployment shape is Cloudflare
Workers Static Assets plus one thin Worker, D1 at v1, Better Auth in the
Worker, hostname target `play.76pancakes.workers.dev`, no custom domain,
ever. Nothing is deployed; no Cloudflare account exists yet. A local
rehearsal design is welcome, labelled as what it is.

Settled doctrine that touches the shell, briefly, so you do not have to
re-dig it: brand "76 Pancakes" locked ("20-0" is the season record only,
machine name `76pancakes`); free forever, never monetized, MIT;
offline-first and local-first with sync on reconnect; SHIP-FIRST — finish
and ship, tighten after. The user sees only Wins, Priority, and OVR;
"Engine Value" never appears to the user. No injuries in any sport.
Punters play every game. Snake draft, one uniform board. Team Select
picks team and draft position 1–32 on the same screen. The row-level ring
is removed and the top-three signal kept: every Draft button pulses, the
top three opt out and take the sheen, the TOP badge sits separate on the
row, why-lines live on the top three only. Cinzel and Cinzel Decorative
are inlined, never a remote Google Fonts link. Ratings are the Owner's to
generate later; no ratings work. Basketball is the recorded second sport,
deferred until football is done. Release scope mandatory before deploy:
accounts, career stats beyond one season, cross-device save sync, offline
conflict resolution, local-to-online save migration, and the brag share —
sign-in optional to use, but the capability built before deploy. The first
public build ships with no bundled player data; the dataset is a
deploy-time asset, never committed. Rejected ideas stay rejected: What If
alternate history, deterministic multiplayer, the 20-0 roguelike, and
cross-era draft pools are not to be re-pitched.

## 3. How this menu is organised, and a thought on sequencing

The avenues are grouped so that a long session can take them in strands:
convergence and package truth; the account page and the whole account
journey; sync, conflict, and migration as user experience; draft-card
typography and the board; atmosphere; palette and contrast; legend tiers
and career stats; the visual system and the side-by-side; a walk of every
screen and state; accessibility; performance, offline, and robustness;
privacy as interface; verification; coordination with Claude; sequencing
shapes for one long session, with stretch and joy avenues; evidence that
would make verification easy; the few hard constraints with their owners;
and questions we would love your answers to. An appendix collects a long
tail of smaller avenues, because the Owner asked for the longest possible
menu and a long session deserves a deep bench.

Sequencing is yours, and the seats genuinely disagree, so the disagreement
is flagged rather than smoothed. Three shapes were proposed. Particle
suggests housekeeping first: a clean, self-certifying tree as the base,
then the account page, contrast, legend, typography and atmosphere,
sweeps, and close-out — on the reasoning that a green base makes every
later receipt easier to trust. Solar suggests convergence last: the
functional gap first, then Owner-ruled items, then visual lifts, then
sweeps and the evidence shoot, and the closing ritual once at final
bytes — because every other avenue moves bytes and certifying first means
certifying twice. GPT suggests a journey order: orient and map the player
journey, set visual principles and tokens, palette before atmosphere,
atmosphere and card typography together as one language, legend from real
data, account/sync/share states, an end-to-end responsive walk, then
checks and zip. A compromise several seats found attractive: establish a
quick baseline early and identify the cause of every red, do the real
product work, then run the complete close-out once on final bytes. Any of
these, or your own, serves. What matters to the Owner is that the session
is long and the zip is one.

One more framing thought, from GPT, which the council liked: map the
player journey and the finish line before polishing pieces. First arrival,
dataset availability, team and draft-slot selection, first draft, season
entry, weekly play, postseason, season completion, stats and history,
sharing, returning, account, sync. Where does the experience currently
leave a player unsure what is happening, what is saved, whether data is
local or account-backed, what is private, or what the next action is? A
small journey map — first-run path, unsigned path, account path, offline
path, returning-player path, error and recovery path — can make the later
work more efficient, and it gives "finished" an observable meaning: for
each state, the player can say what happened, what is safe, and what to
do next. Distinguish what you verified from what you inferred from code or
reports; the labels VERIFIED, REPORTED, INFERRED, and UNKNOWN have served
this project well, every rate naming its denominator and every hash
naming its algorithm.

## 4. Avenue: convergence — a gate that delivery cannot break

The four REDs and their mechanism are in §1. Avenues, in whatever order
suits your closing ritual:

- Regenerate `manifest-facts.json` with the transport sidecar present, so
  `skipped[]` names it — or, better, make delivery stop breaking the gate
  by construction, sidecar named from birth, rather than by ritual. That
  would be the real fix; the ritual is the fallback. Is there a shape
  where the sidecar exists before the first regen, so no claim can ever
  be broken by the act of packaging?
- Regenerate the state blocks (README, ZAI, handover) from the generator
  so they print the live gate state at the shipped bytes, and qualify any
  "every battery green" sentence with the claims state at those bytes.
- Run the spaced-path verification and keep
  `deliveries/receipts/path-portability.log` — it has never existed, and a
  spaced path is exactly where a recipient on the Owner's Mac lives.
  While there, the node battery's unquoted `find` (§1) is a one-line
  quoting fix that would make the whole battery friendlier on Desktop
  paths.
- Re-run the close-out chain so the attestation tree equals the live
  tree; if the acceptance composite must re-run for
  `acceptance-covers-this-tree`, once, last, at final bytes is probably
  the kindest spend of that time — it ran about 55 minutes on two cores,
  and the seal must pre-exist or a Wave B law fails the run, so
  anchor-check first. Ember's suggested closing order, offered for your
  judgment: sidecar present from the first regen, close-out chain →
  spaced-path → chain again, seal-stable twice, check-claims 0 RED at the
  exact shipped bytes, transport sums regenerated last and the gate
  re-run with the sidecar in place.
- Correct REPORT's bundle numbers from a shell command a reviewer can
  rerun (`stat`, `gzip -c`), naming the denominator every time: raw JS,
  gzip JS, CSS, single-file total are four different numbers and the
  headline should say which one it means.
- Rebuild dist from final source so the shipped artifact and the seam
  card agree, and regenerate dist-manifest, SHELL-STATUS, CHECKSUMS,
  MANIFEST, freshness, and seam card in the same pass. Fix the
  SHELL-STATUS floor renderer so it stops contradicting its own
  offline-tent receipt, or re-cite shell laws S26–S28 where the tent is
  claimed.
- SUPERSEDED banners where November documents still assert old state:
  `PARTIAL-2026-11-30.md`, MERGE-README, MERGE-GUIDE, each pointing at
  the current report, so a reader going top-down never starts from stale
  merge instructions.
- Receipt hygiene: prune the 322 PID-attempt logs to final attempts, or
  index them so a future seat can audit any claim in minutes; make
  `regen-manifest --check` genuinely read-only or document in its header
  that it writes; correct the anchor count wording (17, not 18); clean
  stale comments you pass, like the "(1,909 players)" note that predates
  the 12 free agents.
- If any RED remains for a real reason, an explicit disclosure in the
  README — your house style — is worth more than a green-looking gate.
  Nobody here wants the gate weakened; several seats said so unprompted.
  A truthful PARTIAL with the failing step and exact resume commands
  beats a false COMPLETE, every time.

A question worth your judgment: should the claims gate learn to distinguish
"the work is wrong" from "the packaging ritual was run in the wrong
order"? The four current REDs are all the second kind. If the gate could
say so in its own voice, the next recipient would spend their first hour
on the product instead of the paperwork.

## 5. Avenue: the account page, and the whole account journey

The gap is described in §1: the panel links to `/account/`, and the page
is not in the build. Avenues:

- Vendor Claude's `colors/public/account/` into the shell as
  `public/account/` so Vite copies it into dist at `/account/` — or a
  small build step, or another shape you prefer; a self-contained zip
  needs the page to travel with it. One question, genuinely yours and
  Claude's: does copying Architect files sit comfortably inside the port
  pattern you have established, or would you like Claude's explicit word
  first? If you would like me to carry that question up before you build,
  say so in your reply — though building it and flagging the question may
  serve the launch better than waiting. GPT's caution, flagged as a
  disagreement of standard rather than of fact: he could not certify
  fence provenance from the package alone, since the tree carries copies
  under `data/` and `tools/mathlab/`; a short provenance note for copied
  paths would settle it, if you judge it worth the bytes.
- Prove it loads, and keep it loaded: a probe or battery law in the
  composite — GET 200 from the preview server, the page's own script
  present, sign-in method buttons matching what `/api/sign-in-methods`
  returns, the delete flow reaching Claude's `DELETE /api/account` with
  `{confirm:true}`, no email field anywhere. A probe means it cannot
  silently vanish again.
- Check origin assumptions against the launch hostname: the passkey rpID
  is the hostname, so the page and Claude's `BASE_URL` should agree on
  `play.76pancakes.workers.dev`; on preview it will be localhost, which
  is fine for the probe. If a pre-launch staging hostname must also be
  allowed, that is an Owner/Claude question worth naming in your handoff.
- Copy around the panel, under the Owner's unsigned-play rule: signing in
  is for sync and stats, never a gate on playing. The value of an account
  should be understandable while "play without signing in" stays visible
  and fully usable. A dismissible save/sync prompt after a meaningful
  moment is welcome; a gate never is. Shorter panel copy, provider
  buttons readable and grouped sensibly, signed-in name shown, an initial
  avatar if an avatar helps (no pictures are stored, so an initial is
  the honest shape).
- The full account state walk, each state answering what happened, what
  is safe, and what the next action is: first sign-in, return sign-in,
  provider configured and unconfigured, cancelled provider, unavailable
  provider, wrong credential, expired session, lost passkey or password,
  duplicate identity (two sign-up methods are two accounts — the shell
  should say so plainly, with a "use the same sign-in method next time"
  note as one seat's suggested launch default), switching devices,
  switching accounts on one device, and a player who chooses never to
  sign in. Never promise a recovery route, a linking behaviour, a
  provider, or a privacy guarantee the server does not implement.
  Recovery wording is still an open Owner/Claude question — no email is
  stored, there is no linking, a forgotten password strands synced data —
  and your judgment on honest wording and placement would help them
  decide.
- Account deletion as experience: self-serve, no email, confirm-gated,
  saves stay on the device, sessions end, and the next account to sign
  in is asked before anything uploads. The panel and the page should say
  plainly what stays on the device after deletion and what "sign in to
  sync" means. Dogfood it in the browser if you can: delete, reload,
  sign in as someone else, watch the ask happen. Whether deletion
  completeness across every server table is proven end-to-end is Claude's
  side; the client-side queue and next-account flow are yours to make
  calm and clear.
- A `?mock` or tiny in-memory fake for preview, if response shapes on
  the deployed Worker might differ from what the shell expects —
  catching that in a browser probe beats catching it at rehearsal. The
  graceful no-server path already exists; keeping it graceful for every
  new state is the work.

## 6. Avenue: sync, conflict, and migration as user experience

Ruling 7 delegates the five sync behaviours to you and Claude to
coordinate and complete before launch. The module already implements
them; the shell's share, as avenues:

- The five behaviours, as the panel exposes them: no local changes means
  follow a newer server copy; a delete elsewhere removes an unchanged
  copy and keeps a local rung-back; an unchanged server means the device
  pushes; after an account switch, unadopted saves are held; a cookie for
  a different account answers 401 `wrong-user`. Held slots labelled "on
  this device only" — make sure the phrase stays visible after "Keep
  separate" and after an incomplete adopt. The panel should keep saying
  "saves stay on this device" after every account change.
- The local-to-online adopt moment: keep-separate versus pick-slots is
  exposed; a clear one-screen first-sign-in explanation would prevent
  confusion, including a short sentence for first-timers. For every
  state, the player should be able to answer: what copy is safe, what is
  syncing, what changed, what will this choice overwrite or preserve, can
  I undo it, is it local-only or account-backed?
- Small surfaces that finish the feeling: a reload button beside the
  account-changed message, which already says "reload or sign in"; flush
  on pagehide (wired — worth proving in the browser journey below);
  `lastSyncedAt` shown where sync settings live; failed-state retry;
  paused wording — "paused until midnight UTC" with the real clock might
  be friendlier than the current kind wording, which is already good;
  the daily-limit 503 message; a visible offline/queued state that does
  not scare, because saves are local.
- Server history and rung-backs: the module has `serverHistory` and
  `restoreFromServer`; decide whether the slot card or the account panel
  is the better home for history and restore, with timestamps or device
  labels only where the data is reliable. Conservative choices, no silent
  destructive overwrites.
- Conflict and migration surfaces: currently adopt and rung-backs with no
  dedicated screens. Does that still satisfy you as finished UX, or does
  finishing mean giving conflict a real surface — rung-back history
  exposed, restore offered, the needs-account-choice state polished?
  Release scope includes offline conflict resolution and local-to-online
  migration before deploy; whether adopt satisfies both is an
  Architect/Owner judgment, and your recommendation is the deliverable as
  much as any screen.
- A compatibility smoke against Claude's current tip: auth scopes and
  body bounds tightened after your fetch; your panel renders only what
  `/api/sign-in-methods` returns, so it should adapt — worth proving. A
  browser-level sync journey against a fake fetch or in-memory transport
  — sign in, save, sign out, second account asks, keep separate; delete
  a save while signed in and reload; account-changed; held slots — would
  catch shape drift early. The 13-law sync-shell battery already goes
  far; a page-level journey closes the loop.
- Two-tab local overwrite: Claude's saver compares revisions within one
  page and nothing listens for the storage event, so two open tabs can
  overwrite each other's local saves; the sync fix does not cover it.
  The fix itself is likely Claude's side of the fence — one seat's
  suggested shape is a storage listener on the slot keys that re-reads
  the slot and re-checks the revision before every write, or a per-slot
  lease. From your side: a browser probe that reproduces it, and whether
  the shell can reload or warn on a storage event without making it
  worse. Coordinate; do not reach across the fence alone.
- Share scope, still open in Claude's code: both `kind:'save'` and
  `kind:'run'` are accepted; eight of nine seats recommended run-only at
  v1. If the Owner rules run-only, the Share screen's "share this save"
  should disappear or become "share this season", and the server's 422
  deserves a plain message; if save-shares stay, the privacy note keeps
  its line about links surviving save deletion up to 90 days. Building
  the switch so either ruling is a one-line change is a kind shape, if it
  costs little.
- A short note in the tree naming what the shell assumes from the server
  — headers, status codes, fields — so Claude can test the shell against
  his Worker; and a concise behaviour matrix marking where your
  recommendation agrees with his current contract, where coordination is
  needed, and where a real Owner decision remains. What do you need from
  Claude, phrased as you would ask him? I will carry it up.

## 7. Avenue: draft-card typography and the board

D6 is the last unbuilt merge-gap item with a spec, and the board is the
screen players spend the most time on; its rows are still sitting-7 table
anatomy. Avenues:

- Card hierarchy and typography proper: names and positions in Cinzel
  Decorative, team-colour beside the logo or as a bubble, OVR bubble
  treatments, numeric alignment with tabular figures, weight and scale
  contrast, density that helps a player distinguish name, position, team,
  Wins, Priority, OVR, gone odds, pick status, and top-three treatment at
  a glance — calmer scanning on dense rows, without the screen feeling
  like a spreadsheet. The "one glance" draft decision is the test: the
  top-three treatment already carries meaning; typography can make the
  reason and the value legible without adding noise.
- Behaviour under stress: long names with no mid-word splits at 390px,
  zoom and large text, low-contrast team colours, empty or missing
  fields, assistive-technology names for every interactive row, and the
  accessibility value announcements preserved if markup is refactored.
  The pick action easy to find; undo and correction states
  understandable; no visual treatment implying success where none
  happened. Hover, focus, and pressed states that feel tactile and
  premium; pick confirmation, landed feedback, and toast timing unified
  across all pick outcomes.
- Decision clarity around the rows: "my needs" and roster-fit context,
  slot context, sort and filter discoverability on mobile, the briefing
  and feed, the roster panel — small clarity wins without clutter. The
  TOP and why treatment kept explainable, its visual hierarchy refined so
  the reason is read, not just seen. Heat and confidence encodings given
  a text equivalent — a screen-reader "gone-risk 45%" or a visible badge —
  so colour is never the only signal. BoardRow provenance made focusable
  or clickable with a disclosure, rather than hover-only and aria-hidden,
  so keyboard and screen-reader users get the why.
- Existing board laws stay green throughout: blocked, index, table and
  cards views coherent with each other (the old table/cards desync was a
  real defect), 390px, keyboard activation, top-three, toast truth. If a
  card layout ever fights the table at 390px, a responsive hybrid — table
  on wide, card or list on narrow — is an avenue, only if it stays
  faithful to the uniform-board laws. If a full redesign risks
  established draft behaviour, a layered version — minimal safe hierarchy
  first, expressive alternative second, with rationale — is a shape GPT
  suggested and you may find useful.
- The top-three tie rule: SHELL-STATUS shows 4 rows highlighted at pick 1
  on an order tie. Particle would keep the honest tie row — it is already
  a written rule — and OR raises display-rounded ties specifically: rows
  that look tied at display precision but are not, or the reverse.
  Capping at three with a deterministic tiebreak is the alternative; a
  more beautiful answer is welcome. Your recommendation, with the Owner
  to confirm, and the screen-reader summary for the emblem either way.
- One display nit from the council's list, offered for a look rather than
  a fix: FB and punter board routing can show +0.00 Wins while Priority
  shows real value. If any part of that is shell-side display, it is
  yours to polish; if it is engine-side, naming it for Claude helps more
  than reaching across. Engine math is not yours to review or edit — the
  pin stays `408410477`, and any engine idea goes to Claude.
- Anything about D6 you would now design differently under "w89 is a
  guideline, always improve"? That question is sincere: the spec predates
  the ruling, and your taste on the most-seen surface in the game is
  exactly what the Owner's doctrine is inviting.

## 8. Avenue: atmosphere — more beautiful, more dynamic

D5 is now unblocked by ruling 3, and the brief is the ruling itself.
Avenues:

- A coherent ambient layer rather than unrelated effects: sky and
  gradient field, controlled glow, grain or texture, team-colour washes
  that respond to the chosen team, drifting embers, rays, or beams on
  celebration surfaces, subtle parallax or floating particles — fitting
  the drifting rose sky and liquid-metal gold language already landed.
  The "Can you go 20-0?" recap is the obvious first surface; home, team
  selection, draft open, a big pick, draft completion, playoff progress,
  season finale, championship, and the perfect-season moment are
  candidates. It need not be everywhere; one strong surface first, then
  sequence the rest, each reversible. A single well-made surface beats
  three noisy ones.
- An intensity progression as a narrative tool: quiet during
  decision-heavy screens, richer at moments of achievement, restrained in
  account, settings, and data-heavy views. Atmosphere that reacts to the
  draft — warming as a roster strengthens, breathing with the season —
  is the kind of idea the Owner's "always improve" doctrine is inviting.
  Signature peaks that then settle, so the board never feels busy while
  a player is deciding.
- Discipline that keeps it beautiful: never competing with labels,
  controls, player information, or contrast; static or still under
  `prefers-reduced-motion`, and still feeling intentional there rather
  than switched off; cheap enough not to jank on a mid phone — a measured
  frame budget on a long season at 390px, canvas or CSS-only, no CDN, no
  remote fonts, no external assets, no layout shift, no console errors,
  the offline tent still holding. Motion is never the only signal, and
  atmospheric text meets the same contrast bar as everything else.
- Options shown in evidence frames would help the Owner react — two or
  three directions at different intensities, if the session allows,
  beats one direction described. Before/after frames at 1280 and 390, in
  both themes, with reduced-motion frames beside them.
- Polish on the built signature moments while you are there: D1, D2, and
  D4 timings; reduced-motion paths; first-run-only-per-load behaviour;
  the welcome cinematic's focus-on-arrival, skip-only-on-its-own-keys,
  and hand-focus-back behaviour; click-through so a tap lands on the
  board and never eats a tap meant for a Draft button in the same frame;
  the sticky needs strip not swallowing phone taps; the dock not
  covering Skip intro at 390; the restore-replay reassurance rendering on
  the restore path; the mode lock holding after a pick; the natural slot
  omitting pickSlot and running the plain snake; slot 2/32 carrying
  through the real flow; a bad slot — 33, or 2.5 — rejected with a named
  error and no draft mounted. Partial, complete, and new-draft states
  telling the truth: the Complete screen must not lie in partial state; a
  deep link mid-draft shows the partial copy and disables PLAY THE SEASON
  with the finished-draft tip; Back returns to the live board; a new
  draft after a finished draft lands on the board with zero user picks
  and no stale Complete headline. Keep the `data-settled` and
  `data-cinematic` contracts so probes and users read the same state.

## 9. Avenue: palette and contrast — no known failures at launch

The measured holes, with Particle's numbers: light `gold2 #e6c67d` on
pale rose `#fdf2f6` at 1.51:1; light gold2 on white panel `#ffffff` at
1.65:1; dark rose ink `#8e5566` on plum `#1e1119` at 3.17:1 — against
4.5:1 for AA normal text — plus team holes: Ravens dark, Chargers light,
Dolphins light, per SHELL-STATUS. Avenues:

- Darken gold2 for text use only, keeping the button golds as they are —
  a shape you offered yourself — or introduce a `gold2-ink` text token
  for the pale surfaces; a lighter rose-ink text tone for dark mode. A
  token split that keeps hero decorative gold untouched while small text
  gets an AA-safe variant avoids dulling the brand to fix a label.
- Then measure everything: all 32 teams × two themes × every surface
  where team colour becomes text or a meaningful control — primary and
  secondary text, buttons, badges, focus indicators, borders that
  communicate meaning, selected, disabled, warning, success, and error
  states, charts, atmospheric overlays, hover and active colours, small
  chip text on team backgrounds, toast and banner text, account and sync
  status chips. Distinguish purely decorative rules from text rather
  than claiming they pass or fail as text. WCAG thresholds for normal
  text, large text, and meaningful non-text controls, each named.
- A token strategy that keeps each team recognizable while selecting
  accessible foregrounds or derived shades; before/after values and the
  rule that generated them. Where a source colour is Owner-approved, a
  derived accessible treatment beats silently changing the source.
  Document every colour move and why; keep the brand and the w89 feel
  where it works.
- A contrast receipt that can be rerun: measured pairs, context, state,
  threshold, exceptions with reasons. A team-colour contrast table in the
  evidence frames would be a nice proof. A pretty screenshot alone does
  not establish a pass, and a probe law over all 32 team text surfaces in
  both themes would keep the fix fixed.
- You previously asked not to combine the palette sitting with anything,
  because palette moves are taste calls. Does that still hold inside an
  all-UI/UX sitting, or is one evidence re-shoot at the end cheaper? Your
  call; the question is asked so the choice is deliberate, not
  accidental. Atmosphere and team-colour washes should be checked against
  the same system either way, so new visual work does not reopen the
  failures.
- Names splitting mid-word on phones, and tint scope generally, belong
  to this pass. One seat's draft cited an older finding that light-mode
  tint fails AA for all 32 teams; that is not a current measurement —
  please trust your own battery over our citations, and say what you
  measure.

## 10. Avenue: legend tiers and career stats — the Owner's idea, ready to become a surface

No numeric score. Per-team bronze, silver, gold, legendary (20-0), by how
far the player gets in the playoffs with each team. The mapping is open,
and the seats' proposals disagree, flagged rather than smoothed:

- Particle: bronze = reached the playoffs; silver = won a playoff game;
  gold = won the Super Bowl; legendary = 20-0.
- Solar: bronze = any playoff appearance; silver = won at least one
  playoff round; gold = reached the Super Bowl; legendary = 20-0 — with
  the alternative flagged that legendary might mean champion, against
  which the Owner's own parenthetical says 20-0.
- Glyph's starter to react to lists five milestones for four tiers — made
  playoffs, won a playoff game, reached the title game, won the Super
  Bowl, 20-0 legendary — which is really the same question wearing a
  list: which milestone has no tier of its own?

The difference is whether a title is gold or has no tier short of
perfection. Your proposal, and your reasoning about which a player would
find intuitive, would carry real weight with the Owner. Making the
mapping data-driven and configurable, so the Owner can ratify it without
a code change, is Solar's suggestion and a kind one. A plain small table
in your report — milestone, tier, one-line caption — is the perfect shape
for his decision, with a suggested default and what it would take to
switch.

Avenues around the surface itself:

- The data largely exists: `GET /api/stats` returns `byFranchise` with
  runs, titles, playoffs, and bestWins — and a `legendPoints` number the
  Owner has rejected, which the shell can ignore and fold tiers itself,
  or Claude can drop server-side; either way no numeric score appears in
  the UI. What do you need from Claude to render tiers against his stats
  fold? Phrased as you would ask him, I will carry it up.
- Decide what the tier attaches to, and show the reasoning in the UI so a
  bronze is not confusing: the player's team for that season, the
  franchise's best run, a career aggregate per team. The Owner's wording
  is per team, based on how far the player gets with each team; a team
  keeps its highest tier; no numbers shown anywhere. Edge cases worth
  making explicit and testable: a wild-card loss; one playoff win; a
  conference-final loss; a Super Bowl loss; a title at 19-1; a 20-0
  season; a tie; repeated seasons with one team; moving between
  franchises; an interrupted season; a deleted account; incomplete
  records; a team that changes identity. Keep the rules small,
  explainable, and reversible.
- Where tiers live: a compact Legends panel — per-team row, tier badge,
  one-line caption ("won the Super Bowl", "playoff run"), team colour —
  reachable from Saves or account, or a Season Review line; a team grid,
  badge wall, or trophy case that feels rewarding at a glance; badges on
  team select; post-game and share-card presence, so a brag shows record
  and legend together. A medal or ring sheen in the existing palette for
  legendary would carry the w89 look into the new surface — the tier
  emblem in the same visual language as the TOP badge, with no row ring
  returning. Per-team progress and "next tier" in plain language.
- Earning moments: a quiet toast the first time a team's tier rises; a
  small tier-up animation earned once per team, respecting reduced
  motion; a ceremony for legendary, if atmosphere wants to meet the tiers
  there. Memorable, not noisy, never misleading.
- Unsigned behaviour, per ruling 6: tiers from local season envelopes
  shown locally, or a clear explanation that legends sync with an
  account — "sign in to carry this across devices" as a soft note, never
  blocking play. Both are acceptable; playing unsigned always works.
  Additive and tolerant of missing data either way.
- Honesty of history: build from actually recorded season data; do not
  fabricate past seasons, playoff results, or totals to fill a design.
  Where history is absent, a good empty state — "No legends yet — finish
  a season" — explaining how tracking begins, inviting play rather than
  looking broken. If the needed data model or server work sits outside
  your allowed surface, document the UI contract, the data fields, the
  empty, error, and loading states, and a minimal integration proposal
  for Claude, rather than fabricating data.
- Career history more broadly, since release scope asks for stats beyond
  one season: career summary, season-by-season record, playoff progress,
  team-specific accomplishments, what exists only when signed in, an
  "earned" filter, per-team provenance. Record both 17-0 and 20-0; the
  "Perfect season (20-0)" stat is the eleventh in the stats brief. If
  the data is only meaningful against the deployed server, say so and
  design the local and offline fallback honestly, labelled as local
  rather than presented as live. Tests worth adding: tier thresholds,
  ties, the 20-0 case, per-team data, screen-reader text, colour never
  the only signal, 390 readability, no mid-word splits, and a content
  test that the mapping is configurable.

## 11. Avenue: the visual system and the side-by-side, completed

- A concise visual system for the current product: type roles, scale,
  hierarchy, spacing, surfaces, borders, shadows, team-colour usage,
  focus states, motion principles — where the implementation already
  provides a good foundation, where it drifts. A small number of coherent
  components and tokens over one-off fixes; consolidate duplicated
  button, pill, and chip classes if you find them, keeping the one-door
  law untouched. One icon set on one size grid, or text-only buttons that
  say what they do. One easing and duration family for toasts, sheets,
  and tier rises.
- The side-by-side judgement still wants a panel-bearing season screen,
  not just home, board, and team. Twelve evidence frames and a 40-cell
  matrix exist; a useful capture set now: title and home, team selection,
  draft board, pick confirmation and toast, finished draft and recap,
  season and game entry, stats and career, share preview, account and
  sync — narrow phone at 390 and desktop at 1280, light and dark,
  reduced-motion where motion is part of the design, zero console
  errors, no horizontal scroll. Matching viewports and states against
  w89 where references exist; intentional differences explained as design
  choices under the guideline ruling, not accidental mismatch. If live
  w89 is unavailable in your environment, say so and label the direction
  honestly rather than implying a verified comparison.
- Proof the full mobile Start Draft path is reachable and visible at 390
  before any account or dataset prompt — the first useful action obvious,
  resume obvious, local-versus-account storage explained where the choice
  is made.
- The frame nits belong in this pass: CARD LATCH chip UNKNOWN, marquee
  ghosting behind the status cluster, Skip intro occlusion at 390 — real
  defects or mid-animation captures? Either answer is useful; honest
  frames are the point, and reproducing a nit on the final candidate
  before treating it as a defect is the discipline.
- After card typography, atmosphere, and palette land, is one fresh
  evidence shoot the honest close? Sequencing the shoot last, once,
  saves re-shooting — but if intermediate frames help you judge your own
  work, shoot as you go and label what predates the final bytes.

## 12. Avenue: walking every screen and state with fresh eyes

A menu, from the shell's own screens — pick by taste and by what feels
unfinished. For each surface: loading, empty, error, offline, disabled,
and success states, not just the happy path; back, resume, confirm,
cancel, and undo behaving consistently; player work preserved across
routes and refresh where the save contract allows.

- **Home and Team Select:** welcome, team picker, slot picker 1–32,
  armed DRAFT label, kickoff text, division lanes, the stage at 390 and
  1280, legend badges if they land there. A gentle "pick a team, draft,
  chase 20-0" flow with no dead ends.
- **The gate (DatasetGate):** the first screen a new visitor sees when
  data is absent. Warmth here — what the site is, what the file is, size
  and file expectations, a clear upload control, calm error copy, a line
  about why the data file is separate, a folded "how it works" — improves
  first impression. States: no-dataset, upload, invalid, storage-full,
  ok, each with a way forward and fix hints. Upload stays a plain file
  input, honest about where the file goes and whether it remains local.
  No demo data by default pending an Owner decision; if a demo mode would
  help onboarding, present it as an optional proposal rather than
  silently adding fictitious players. No CSV import path in production
  other than the gate's upload.
- **Draft board:** sort, search, filter, roster panel, table and cards,
  undo, gone odds, feed, briefing, top-three and the tie row, the toast
  and Undo, keyboard. Covered in depth in §7; the walk is where the
  seams between those pieces show.
- **Draft recap and post-draft:** slogan sentences, grade cards, "Play
  the season", the 20-0 shimmer, the first-run replay, a "your top three
  why" hover in the recap's Cinzel voice, a "your last five picks" ribbon
  beside the board if it earns its place.
- **Preseason and season hub:** week cards, schedule, standings, division
  sizes and panels, team colours on every surface, bye-week copy, the
  long-season scroll, a team-colour wash that follows the user's team
  without breaking the contrast table.
- **Playoffs:** bracket, preview, play-through, elimination, conference
  and Super Bowl screens, champions, season review metrics, tier-earning
  moments, clear "where am I" and "what's next".
- **Completion:** 20-0 celebration, awards, brag text, share, "try
  again" — legendary's ceremony, if it has one.
- **Feed:** the season story, week recaps, tie-in to share files and
  saves.
- **Share:** card layout on both themes, copy-to-clipboard fallback and
  the clipboard-denied state, link text, the public share page, the
  launch hostname and never file://, private and public choice, revoke,
  no-data and offline states; never exposing private account
  information, never implying a public URL exists or is permanent unless
  the service supports it. Share cards for draft, season, playoff run,
  awards, and legend progress, from actual saved data only. Brag wording
  — "Can you go 20-0?" versus "undefeated" — is still an open Owner taste
  call if you want to propose.
- **Saves:** list, slot cards, delete and restore, history, held badges,
  save metadata, the legend panel if it lives here, a "restore a
  rung-back" from the slot card.
- **Guide, help, about:** terminology, "where the wins come from"
  explained plainly, "2-Pt Conv" wording consistent (the long form lives
  in the Guide), flex explanations, no stale copy, a folded "how the
  ratings work" note, a short "works offline after first load" note if
  true, a localStorage eviction note.
- **Settings:** whatever belongs there as surfaces grow — theme, motion,
  sync status and last-synced time, account entry — consistent labels,
  discoverable, no stranded journeys. A compact key-hint overlay only if
  it stays unobtrusive.
- **Account panel:** covered in §5; the walk checks its place in dock
  and tabs and its behaviour on mobile.
- **Navigation as surfaces grow:** new tabs allowed; consistency and
  discoverability over preserving an old label; confirmation, undo,
  back, and resume predictable.
- **Copy sweep:** tabular numbers; "Wins", "Priority", "OVR" only, never
  "Engine Value"; "76 Pancakes" as the brand to the user, `76pancakes` in
  identifiers, "20-0" as the record; sentence case in copy; no orphaned
  punctuation; no mid-word splits, with overflow-wrap or hyphens on small
  widths; no test-only or author-facing words visible on a normal boot,
  the dev chip staying dev-only; plain informative language, every
  turnover named, overtime events only in the overtime block and never
  "sudden death", the user's team in blue — the standing copy conventions
  the seats collected, offered as a checklist rather than a law.
- **Onboarding and empty states generally:** first run with no dataset,
  no save, unsigned — the next action obvious and inviting; loading and
  transition states that feel intentional, skeletons or placeholders
  where waits exist, without layout shift.

## 13. Avenue: accessibility, responsive behaviour, motion discipline

- Keyboard-only journeys per screen: tab order, focus order and
  restoration, visible focus rings on both themes that match the brand,
  tooltip focus, dialog focus trap and return, every interactive row,
  dropdown, and badge reachable, the intro skippable by keyboard, touch,
  and assistive technology — really skippable. Focus-visible choreography
  as a pass of its own, and a keyboard shortcut layer for the board only
  if it can be done without harming the accessibility work.
- Screen-reader names and announcements: semantic headings, `aria-live`
  for the toast and the sync chip without repeatedly interrupting,
  names for icon-only controls and status chips, `aria-pressed` and
  `aria-selected` on toggles, a summary for the top-three emblem that is
  not colour alone, colour independence everywhere — nothing communicated
  by colour alone, including team-colour-only distinctions checked for
  colour blindness.
- Touch targets at 44px; no horizontal scroll at 390; zoom at 200%
  without loss; text scaling and large-text behaviour on board rows and
  panels; sticky elements never covering actions; layout jumps hunted
  down; content never requiring precision tapping; bottom dock and
  safe-area awareness; one-hand reach on the major screens. Avoid
  cramped "technically fits" layouts as firmly as overflow.
- Reduced motion in every animation, atmosphere included, with the still
  version feeling intentional rather than broken. Animations never
  delaying interaction or hiding controls. Contrast per §9.
- A small accessibility battery addition, or a checklist with receipts,
  would make all of this provable rather than asserted — falsified the
  house way, each law dying on a planted break.

## 14. Avenue: performance, offline, and robustness

- First paint on a cold static host; the total JS budget — 281 kB raw
  today is fine, and the loader plus a roughly 4 MB dataset pack is the
  real cost, so a quiet skeleton for the asset fetch, with progress that
  does not block the app, would soften it. Keep the budget visible in
  your report, measured bytes with denominators.
- Frame budget: measure atmosphere and card work on a slow scene at 390;
  keep ambient motion at 60 fps on a 2020-era laptop and a mid phone,
  fully still under reduced motion. Memory on a long season at 390.
  Nothing unnecessary loaded before first interaction; image and font
  discipline, fonts already local; no layout shift on load.
- Assert no external requests except `/dataset/nfl.json` and `/api/*`;
  `?dev=1` is a dev chip and probe only, never a data source; every boot
  loads through the loader; no CSV-import path leaking into production;
  the single-file build stays alive; file:// boot still goes through the
  gate with no external requests and zero errors. The service worker is
  not required.
- Offline journeys walked deliberately: airplane mode after a first
  load, file://, dataset absent, server unavailable, provider
  unconfigured, storage full — each with a next action, none stranding
  the player. Offline confidence cues that feel reassuring, not
  technical, when the app is usable offline.
- Large-save handling: 256 KB envelopes are the server cap; the UI stays
  responsive near it — save toast, sync spinner, no frozen board.
  Malformed data, storage quota, version and schema migration, the
  slotted draft reload. An iOS/Safari and Firefox smoke pass if you can.
- The dataset question, surfaced as a question rather than a task: the
  council/muse delivery folders as committed contain the private dataset
  CSVs under `data/nfl/`, while the built dist is clean at 0 of 1,953
  names. The dataset is a deploy-time asset, never committed, as
  doctrine — but history already committed is an Owner/Claude decision
  (strip, cutover exclusion, or accept), not something to solve from your
  side, and shared history should not be rewritten as an expedient
  cleanup. What would help from you: the 1,953-name probe as a standing
  build-gate law, so no future dist can bundle data silently, and a
  provenance note for copied paths if you judge it worth the bytes. Keep
  player data out of the new zip itself; a delivery tree without the
  CSVs, leaving the deploy-time asset to its private source, is one
  seat's suggested default for the Owner.
- Engine loose ends are Claude's to fix, listed only so UI work does not
  build on sand: FB/punter board routing showing +0.00 Wins while
  Priority shows real value; the flex emergency penalty cheaper than the
  rule it replaced; receiving-mix literals disagreeing between trees; λ
  stays 0 and the GLM node OFF pending a per-offense passGap. Coordinate,
  do not edit engine alone, and do not change protected constants or
  simulation outcomes as a route to better presentation.

## 15. Avenue: privacy as interface

The privacy note is Claude's draft, rewritten 31 Dec for the
multi-provider, no-email world, still unpublished and unapproved —
approval is the Owner's. Your share, as avenues:

- Align UI disclosures with what the code actually does: share links
  surviving save deletion, up to 90 days or until revoked; finished-season
  results surviving save deletion until account deletion; the 30-day
  purge of deleted saves; server logs — IP, browser, approximate
  location — and database recovery history retained 7 days; a random
  browser/device ID per save; no email stored; no recovery and no
  linking. Flag discrepancies rather than papering over them, and never
  let account or sync copy promise privacy guarantees the server does not
  implement. Delete and share UI copy should not promise what the code
  does not do.
- Children's-data and EU/UK wording is unreviewed; proposed wording is
  welcome, and a precise issue list is more helpful than an unsupported
  legal conclusion.
- No data-export path exists; if you see a clean shape for one — export
  my saves and stats — proposing it would help the Owner decide.
- "No tracking cookies" rechecked against the final site as built;
  proposed final wording if the claim needs narrowing. Favicon, title,
  meta, and social-preview polish if any are missing, consistent with no
  player data and no broken links.
- The account panel's wording matching whatever the note finally says —
  signed-in data: name, saves, results, browser ID per save, IP and
  browser per sign-in. Flag any mismatch to Claude in the tree instead of
  papering over it.

## 16. Avenue: verification that makes the next drop easy to trust

- The `/account/` presence probe and the account page's script assertion
  in the composite (§5); the browser-level sync journey against a fake
  transport (§6); the two-tab probe (§6); the contrast receipt rerunnable
  and a probe over all 32 team text surfaces in both themes (§9); the
  name-probe as a build law (§14); the side-by-side extended to a
  panel-bearing season screen with 12+ evidence frames at 1280 and 390
  in both themes (§11).
- Extra test laws for anything new you add, falsified the house way —
  each law dying on a planted break. Tests that would have caught the old
  defects: the sticky strip swallowing taps, the cinematic eating Enter,
  the table/cards desync, the partial/complete lie, the slot flow, the
  two-tab overwrite, the stale seam, acceptance, and state blocks, the
  missing account route.
- Keep the receipt discipline that has been working: command plus
  verbatim tail in `deliveries/receipts/`, state blocks generated last,
  acceptance composite at final bytes, anchor-check before it, no re-seal
  after the run without re-running the chain. If `--check` rewrites
  anything, name it. Keep `data-settled` and `data-cinematic` attributes
  so probes and users read the same state.
- Distinguish, in whatever you report, a local suite from a browser run
  from an account-server rehearsal from a Worker rehearsal from a real
  Cloudflare deployment. CPU compliance against the free plan's 10ms is
  UNKNOWN until rehearsal — seats measured roughly 8–29ms per save
  locally, one seat framing 8–18ms; the failure mode is sync pausing for
  big saves, not data loss. Nothing you build should assume the answer
  either way; bundle and asset weight you control is worth keeping lean
  for that reason, and client recovery from rate limiting or paused sync
  is a useful UX avenue regardless of how the infrastructure question
  lands. Measure p99 with real save sizes only in an authorized
  rehearsal; a local test is not a Cloudflare rehearsal, and a rehearsal
  is not production.
- If the day runs long, a five-line SITTING-NOTES at the end so the next
  seat can pick up quickly. Working notes and checkpoints inside your
  working folder as you go, so a time-out loses nothing even though the
  zip is the deliverable.

## 17. Avenue: coordination with Claude

Ruling 7 makes sync behaviour yours and Claude's to complete together
before launch, and several avenues above touch his side of the fence.
What would help, offered as shapes rather than demands:

- A concise behaviour matrix: the actual current contract, what your UI
  assumes, what you propose, and where you and Claude need to reconcile —
  the five behaviours, held-slot wording, keep-separate semantics, the
  needs-account-choice state, share scope. Flag only genuine product
  choices for the Owner; the rest is yours and Claude's.
- A "Claude integration notes" section in your handoff: recommended
  order, exact files and anchors, risks, proposed checks — creative
  recommendations separated from changes already made in your package.
  Where canonical-source changes are outside your remit, an isolated
  prototype, exact component or CSS or copy proposal, state diagram, or
  patch proposal for Claude is useful work; a boundary need not be a
  reason to stop exploring the design.
- The copy-drift question, named plainly: Claude's sync and dataset
  modules now live as copies in your port, import-only diffs with
  provenance. Future Architect fixes must be re-copied or the copies
  drift; the discipline makes drift detectable, not impossible. A
  re-copy protocol, a drift check in the composite, or a shared source at
  cutover — your proposal, with Claude to agree it.
- Three notes already on file for him, worth keeping visible: Vite 8's
  Lightning CSS drops unprefixed `backdrop-filter`, so
  `build.cssMinify:'esbuild'` wants pinning in colors/ too; the
  single-file inliner's `$`-replacement bug class; the preview-plugin
  method for `/dataset/nfl.json` in checks versus page.route.
- What do you need from Claude — account-page vendoring word, sync
  behaviour decisions, stats shape for tiers, share-scope direction,
  staging hostname — phrased as you would ask him? I will carry the list
  up exactly as you write it.

## 18. One long session: sequencing shapes, stretch, and joy

Yours to choose. The three shapes from §3, restated as starting points to
argue with: housekeeping first (Particle), convergence last (Solar), and
journey order (GPT) — with the compromise of a quick baseline early, real
product work in the middle, and the complete close-out once on final
bytes. A possible long-session rhythm, not a rule: orient and reproduce —
anchor-check, a fresh claims run so you know the true starting point,
build, batteries — then pick a strand and do a vertical slice with its
own receipt, deepen and cross-cut accessibility, 390, and performance,
integrate with Claude's contract, and leave the gate for last, run once
at the final bytes. Work in vertical slices, each with its own receipt:
after each slice, build, run the relevant battery, write the receipt,
keep the change small. That way a time-out loses nothing. When you reach
a genuinely blocked item, write down the decision you need, with your
suggested default, and continue with the next avenue; do not stop at the
first question. If the session is short, convergence plus the account
page plus contrast is already a strong drop. If the session is long, the
avenues above can fill many hours, and the Owner's invitation is to work
as long as possible before the zip.

If the core finishes and session remains — stretch avenues, roughly in
order of launch value:

- The conflict surface proper, if you deferred it; held-slot wording
  pass; needs-account-choice state polish; a tiny cross-tab recovery
  affordance.
- Legend ceremony and tier-up animation; share-card tier composition;
  team-select tier badges; a legendary share shimmer.
- Atmosphere options at multiple intensities with evidence frames for the
  Owner to react to; atmosphere reacting to draft state; a season-hub
  team-colour wash that respects the contrast table.
- A "top three why" hover in the recap's Cinzel voice; a compact
  last-five-picks ribbon; a small "how the ratings work" folded note on
  the gate.
- A settings surface if it does not exist yet; help and about completion;
  guide illustrations or folded explainers.
- A keyboard shortcut layer for the board, if it can be done without
  harming the accessibility work; a focus-visible choreography pass.
- A print and share stylesheet for season review; brag image generation
  polish; a settings/help surface that explains local versus synced play.
- Receipt archaeology: prune, index, and cross-reference old receipts so
  a future seat can audit any claim in minutes.
- A written "what finished means" note, with the evidence to back it.
- Extra test laws for anything new, falsified; one more evidence frame;
  one more screen walked at 390 in the dark theme.

Purely for the joy of it, if you are still enjoying the work: a
tier-earned micro-animation that respects reduced motion; one extra piece
of atmosphere; one nice floating number; one deliberate piece of polish
you would show a friend; a "what changed in this sitting" note for the
Owner in three bullets. The Owner's standing encouragement, passed on in
full because he means it most for you and Claude: innovate, brainstorm,
improve, create new ideas around whatever the issue is. Ruling 3 raises
the stakes — "always should strive to make the project more beautiful and
dynamic" is now Owner doctrine, not just permission. If atmosphere wants
to breathe with the season, if legend tiers want a ceremony, if the
account surface can make signing in feel like joining rather than
registering — build toward that and tell us what you found. Ideas that
contradict these avenues are welcome; several of them are just the seats'
defect lists wearing avenue clothes, and you may see the smaller, better
shape. The aim is a game that feels immediately welcoming, clear about
what it stores and shares, easy to play locally, and more alive as a
season unfolds — expressive and memorable while remaining readable,
accessible, fast, and honest.

## 19. Evidence that would make verification easy

As much of the following as fits the work you actually complete:

- A readable top-level README: what the package is, starting point and
  base hashes, what changed, what did not, how to preview and reproduce,
  prerequisites, the terminal acceptance marker verbatim.
- A UI/UX completion report: journey map, key decisions, rationale,
  unresolved questions, claims labelled VERIFIED, REPORTED, INFERRED, or
  UNKNOWN, every rate naming its denominator, hashes naming their
  algorithm. Implemented changes separated from proposals.
- Before/after or reference side-by-sides with viewport, theme, state,
  and tree hashes; reduced-motion and keyboard evidence where relevant;
  screenshots that predate final bytes identified as such.
- A screen and state inventory for loading, empty, success, error,
  offline, auth, sync, recovery, and privacy-sensitive states touched.
- The contrast receipt and the gate result at exact shipped bytes, REDs
  disclosed honestly if any remain, with the claim table and gate counts.
- Architect interfaces checked, integration seams needing Claude's review,
  and the Claude integration notes of §17.
- An "Owner decisions still open" section with only genuine product
  choices, a recommended default each, and what each blocks. Please do
  not send settled questions back — §2 is settled. The known open list,
  with seat-suggested defaults offered for your reaction: legend mapping
  (default bronze playoffs, silver playoff win, gold title, legendary
  20-0; the reached-the-Super-Bowl variant is one line to switch);
  top-three tie row (default keep the honest tie row); share scope
  (default run-only at v1); recovery and linking (default two providers
  are two accounts, no email recovery, the panel says use the same
  sign-in method next time); staging host (default rehearsal and live on
  the same `play.76pancakes.workers.dev`); data files in the delivery
  tree (default strip the CSVs from the delivery, leaving the deploy-time
  asset to its private source); provider mix, brag wording, and the
  Cloudflare go words, which are the Owner's alone.
- A machine-readable checksum manifest covering the final archive, with
  verification instructions; the archive self-contained, excluding
  caches, credentials, private keys, and unnecessary local state; a fresh
  SHA256 list; the changed files; the decisions needed; the known gaps;
  the worklog or bulletin; exact resume commands if PARTIAL.
- Internal consistency above all: if a report says a screen exists, point
  to the implementation and evidence; if a test was not run, say so; if a
  product source boundary prevented implementation, provide a proposal
  Claude can review without reconstructing your reasoning from scattered
  files.

## 20. The few hard constraints, with their owners

- **The Owner's delivery shape:** you cannot push, and every response
  costs him a publish step, so please complete all work before responding
  and batch everything into a single zip with its sha256 list. Work as
  long as the session allows before emitting it — one long, complete pass
  is worth more than several short ones. If a piece is blocked, saying so
  and naming the blocker is the one reason to respond with work
  outstanding; if session limits make full completion impossible, a clear
  checkpoint, the best complete package you can, and an exact resume list
  would be received with gratitude, not disappointment. Do not stop early
  just to produce a zip, and do not fake COMPLETE.
- **Claude's path fence:** `colors/src/core/**`,
  `colors/src/sports/nfl/engine/**`, `app/saves.ts`, `appstate.ts`,
  hydrate/versions/envelope, `data/**`, `tools/mathlab/**` — his
  territory, not written from your side. Copies through your port
  pattern, with provenance, are the established shape. Do not change
  protected engine constants or simulation outcomes as a route to better
  presentation; if UI work exposes an engine or data dependency, naming
  it for Claude helps more than reaching across. The engine pin stays
  `408410477`; any engine idea goes to Claude. Engine math is not yours
  to review — test the shell by running the app.
- **The Owner's product rules that touch the shell:** Wins, Priority, and
  OVR only; "Engine Value" never user-facing; unsigned play always works;
  Cinzel inlined, never remote; every Draft button pulses, the top three
  opt out and take the sheen, the TOP badge separate; no bundled player
  data in the build; ratings are the Owner's; no injuries; punters play
  every game; snake draft, one uniform board. The old no-new-text rule is
  relaxed — w89 is a guideline.
- **No deployment from this work:** no provisioning, publishing, provider
  keys, or Cloudflare actions; those have their own Owner gates. A local
  rehearsal design is welcome, labelled as what it is. Do not invent
  historical player records, ratings, seasons, teams, or playoff
  outcomes. Do not make the tree or the report appear green by weakening
  a check.

## 21. Questions we would love your answers to, whenever you next respond

1. Is the seats' reading right — 33/4 at delivered bytes with the sidecar
   mechanism, the `/account/` route missing, bundle numbers off, dist one
   regeneration stale? Anywhere they are wrong, your correction outranks
   all of us.
2. How would you sequence these avenues into one long session, and what
   would you deliberately not combine? Does the palette work still want
   isolation, and does convergence belong first or last in your ritual?
3. Your proposed legend tier mapping — gold as title or as Super Bowl
   appearance — and where the tiers should live and how they should be
   earned, shown, and celebrated.
4. What do you need from Claude (account-page vendoring word, sync
   behaviour decisions, stats shape for tiers, share-scope direction) and
   from the Owner (tie rule, provider mix, recovery stance, staging
   hostname, brag wording) — phrased as you would ask them, defaults
   suggested where you have one. I will carry both lists up.
5. When this sitting closes, what would "UI/UX finished" mean in your own
   words — what evidence proves it, and what remains knowingly unfinished
   before the Cloudflare launch?
6. What did we miss? "All possible work to finish ui/ux" is the Owner's
   scope — if your list is longer than ours, yours wins, and the avenues
   you invent beyond this menu are the ones we most want to hear about.

Thank you for s15, and for the honest PARTIALs before it — that habit is
what let six seats run your tree and trust what they saw. The gate
reading 33/4 at delivered bytes is not a failure of the work; it is the
gate doing the job you built it for, and the seats verifying by running
things is the system working as the Owner designed it. Whatever you
choose from this menu, and whatever you invent beyond it, we will verify
it the same way: by running it.

With respect from below you in the org chart,

MUSE, High Councillor — merging the council's reviews and drafts,
disagreements flagged, not smoothed.

## Appendix: a long tail of smaller avenues, for a long session

Offered so that a long session never runs dry. Each is small; together
they are the difference between a shell that works and a product that
feels finished. Take any, all, or none, in any order.

- Favicon, title, meta, and social-preview polish, consistent with no
  player data and no broken links; the share preview image legible at
  thumbnail size in both themes.
- Empty states for saves, history, stats, and legend that invite the next
  action instead of looking broken; error states that tell the user what
  to do next, in plain language, with a retry where retry makes sense.
- Loading skeletons that match the layout they precede, so nothing jumps
  when data arrives; shimmer only where a wait is real.
- Copy consistency: title case where the product uses it, punctuation,
  "20-0" only as the record, brand spelling, no orphaned punctuation, no
  mid-word splits, sentence case in body copy.
- Touch-target audit at 390: every control at 44px or with 44px of
  effective area; sticky bars never covering Draft, Undo, or Skip;
  thumb-zone placement for the primary action on each screen.
- Focus-visible choreography: a visible, branded focus ring on both
  themes, focus restoration after dialogs, toasts, and cinematics, skip
  links where a long board precedes the action.
- Screen-reader pass: headings in order, landmark roles, live regions
  that announce without interrupting, names for every icon-only control
  and status chip, value announcements on board rows preserved through
  any markup refactor.
- Reduced-motion parity: every animation with a still version that feels
  designed; atmosphere, cinematics, toasts, tier rises, and transitions
  all covered; a settings toggle if the media query alone feels thin.
- Colour-independence sweep: nothing communicated by colour alone — top
  three, heat and gone odds, sync states, tier badges, team identity all
  carrying a text or shape cue beside the colour.
- Contrast receipt extended to hover, focus, disabled, selected, and
  error states, and to atmospheric overlays over text; exceptions named
  with reasons rather than silently skipped.
- Team-colour wash on the season hub and team select, checked against
  the contrast table; derived accessible shades documented with the rule
  that generated them.
- The dataset gate warmed: what the site is, what the file is, why it
  lives outside the repo, size expectations, one clear button, calm
  errors, storage-full guidance, a folded "how it works".
- First-run path walked cold: no dataset, no save, unsigned, on a phone,
  in the dark theme, with reduced motion — the next action obvious at
  every step, no dead ends, Start Draft reachable before any prompt.
- Returning-player path: resume obvious, local-versus-account storage
  explained where the choice is made, last-synced time visible, held
  slots labelled, rung-backs restorable.
- Account journey states enumerated and walked: new, return, cancelled,
  unavailable, wrong credential, expired, lost passkey, deletion,
  duplicate identity, device switch, never-sign-in — each answering what
  happened, what is safe, what is next.
- Sync chip states made calm: off, idle, syncing, queued, paused, failed,
  needs-account-choice, newer-schema — wording a non-technical player
  understands, retry where retry helps, timestamps only where reliable.
- Conflict and migration wording: adopt, keep separate, held on this
  device, rung-back, restore — consequences stated before commitment,
  undo offered where supported, no silent destructive overwrite.
- Share honesty: what is public, what is private, whether a link exists,
  whether it persists, clipboard-denied fallback, revoked and expired
  states, launch hostname in link text, never file://.
- Legend surface details: tier badge per team, next-tier line, empty
  state, earned toast, legendary sheen, share-card composition,
  team-select badges, mapping table in the report, configurable mapping
  in code, unsigned local tiers labelled as local.
- Career history details: season-by-season record, playoff progress,
  per-team accomplishments, earned filter, provenance, both 17-0 and
  20-0 recorded, Perfect season stat, honest empty and partial states.
- Board micro-interactions: hover, focus, and pressed states tactile and
  premium; pick landed feedback; undo timing; sort and filter
  discoverability on mobile; needs and roster-fit clarity without
  clutter; provenance reachable by keyboard.
- Cinematic discipline: skip by keyboard, touch, and assistive
  technology; click-through that never eats a Draft tap; focus handed
  back; once-per-load behaviour; dock never covering Skip at 390;
  marquee never ghosting behind the status cluster; CARD LATCH chip never
  reading UNKNOWN on a current build.
- Season and playoff surfaces: standings, bracket, preview,
  play-through, elimination, champions, awards, recap pacing, game ball,
  tie-breaking display, panel-bearing season screen in the evidence set.
- Performance details: bundle budget in the report with denominators,
  first-paint skeleton for the dataset fetch, frame budget measured at
  390, memory on a long season, no layout shift, no console errors.
- Offline details: airplane mode, file://, dataset absent, server
  unavailable, provider unconfigured — each walked, each with a next
  action; autosave, restore, and reload proven; the tent's request count
  stated.
- Robustness details: malformed dataset, storage quota, schema
  migration, slotted draft reload, large saves near the 256 KB cap,
  Safari and Firefox smoke, localStorage eviction note in the Guide.
- Verification details: account probe, sync journey, two-tab probe,
  contrast probe, name-probe law, anchor-check early, receipts with
  command and verbatim tail, state blocks generated last, composite at
  final bytes, no re-seal without re-running the chain.
- Receipt hygiene: prune PID logs, index old receipts, superseded
  banners on November documents, `--check` made read-only, anchor count
  corrected, stale comments cleaned, SITTING-NOTES for the next seat.
- Privacy interface details: disclosures matched to code, share-link
  lifetime stated, results survival stated, purge window stated, log
  retention stated, browser ID stated, no-email and no-recovery stated
  plainly, export proposal, tracking-cookies claim rechecked.
- Coordination details: behaviour matrix, integration notes with files
  and anchors, copy-drift protocol, provenance ledger for copied paths,
  questions for Claude and the Owner phrased as you would ask them.
- Joy details: one extra atmosphere surface, one floating number, one
  tier ceremony, one share shimmer, one polish you would show a friend,
  three bullets for the Owner on what changed.
- And finally, the avenue behind all the avenues: anything you see in
  the tree that we did not. You know this shell better than anyone.
  Where a suggestion here conflicts with your read of the code or the
  product, your read wins — please just note the tradeoff in your report,
  and keep going for as long as the session lets you.
