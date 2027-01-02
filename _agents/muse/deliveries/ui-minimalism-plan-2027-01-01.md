# UI minimalism plan — Owner playtest verdict, 2027-01-01

Status: plan only. Nothing here is a ruling except the Owner's words quoted in §1.
Owner's detailed enumeration is still coming (§8) — this plan reserves its slot and
does not invent his details.

Grounding: Owner rulings 2026-12-30 (w89 guideline/improve; atmosphere beautiful and
dynamic; unsigned play always works) and 2027-01-01 (site completely free; launch
without accounts if accounts are truly the only free-plan blocker); S16 deep read
(`zai-s16-deep-read-2026-12-31.md`); Claude's last reply
(`claude-last-reply-2027-01-01.md`); seat reviews/drafts review 2027-01-01.
Current UI home: `colors/src/ui/` on `architect/engine-and-seats` `5ae9cb0`.
S16 tree audited read-only for this plan: `~/workspace/scratch-zai-s16/`.

## 1. Owner verdict (verbatim) and what it changes

> "I've opened the game in localhost for the first time and just began a draft but
> can't figure out how to sim to the end of the draft.
>
> I'm honestly very disappointed. This is insanely cluttered. There is a meager try
> to model 76 pancakes on the ui of w80-w89 but this is so inferior we are not close
> to launch at all. I will ennumerate all the details that need to be changed later
> but the most obvious ones are in the inferiority of the draft board, the insane
> clutter of the footers, the lack of color syncing with team selection, and just way
> too much text everywhere. w89 was really minimal compared to this and we need to
> get back to the minimalism. Please take these comments and help create a plan"

What it changes:

- **Not close to launch.** The launch framing of the last two days (S16 merged,
  finishing sitting, header/nav/privacy as the remaining list) is superseded as a
  readiness claim. Claude independently said "isn't ready to launch"; the Owner's
  first hands-on playtest says the gap is not a punch list but the UI's whole
  density. Launch prep pauses behind the UI bar (§8).
- **Minimalism is now the bar.** The 2026-12-30 ruling stands — w89 is a guideline,
  goal is to improve, more beautiful and dynamic — but this verdict defines what
  improvement means: *within* w89's minimalism, not by addition. Every surface,
  label, footer, and status line added since w89 is presumed guilty until it earns
  its place. "He can add surfaces, I don't care" is not revoked, but a surface that
  adds clutter now fails the Owner's test even if it works.
- **First-playtest evidence outranks receipts.** S16's gate was green (39/0) and the
  seats reviewed it "ok overall" — and the Owner, opening it cold, could not find
  how to sim to the end of the draft. Green batteries measured correctness, not
  findability. From here, acceptance includes a cold-start Owner (or proxy) playtest
  (§7), not only suites and frames.
- The four named defects are the plan's spine: draft board inferiority, footer
  clutter, team-color sync, text everywhere. Header/nav (Claude) fold into the last
  two. The sim-to-end gap is the immediate functional item (§2).

## 2. Immediate functional gap: sim to end of draft

Finding (VERIFIED in S16 tree): there is no auto-draft / sim-to-end control on the
draft screen. `BoardFooter.svelte` carries sort controls, filled counter, seed code,
"Undo my last pick", and — only when the draft is already done — "Play week 1 →".
A grep of the draft components finds no auto/sim/finish-draft affordance. The Owner
didn't fail to find it; as far as the delivered UI shows, it isn't there to find.
(If a control exists elsewhere in the merged `colors/src/ui`, it is undiscoverable,
which is the same defect from the player's seat.)

Plan:

- Add one plainly-labelled control on the draft screen: **"Sim to end of draft"**
  (wording Owner's to confirm). It auto-picks the remaining rounds for the player
  (best available by the board's own ordering — Priority — unless Owner rules
  otherwise) and lands on the completed roster / Play week 1 state.
- Placement: in the top control toolbar with Slow/Instant/Undo, as w89 had it
  (corrected 2027-01-01 seat review: GPT, Particle, Claude and w89 all place it
  there; this plan's earlier draft-footer placement was the odd one out),
  visible without scrolling on 390px, not buried in a menu or tab. Semantics to
  settle before building (GPT): stop/undo during the run, Slow and Instant
  producing the identical completed state, label scope (whole draft incl. player
  picks).
  Undo remains available after simming (one undo step back to pre-sim state, or
  per-pick undo — implementer's choice, stated in the delivery).
- Confirm step only if destructive-feeling; default is one tap with undo, matching
  minimalism. No explanatory paragraph.
- Acceptance: a cold player who has just begun a draft can finish it in under
  five seconds of looking. Test that, not just the function.

## 3. Draft board inferiority vs w89

Audit points (S16 tree): `DraftBoard.svelte` + `BoardRow.svelte` (207 lines) +
`BoardHeader.svelte` + `NeedsRow.svelte` + `LineupAdvice.svelte` + `SortControls`
all compete on one screen. User-visible numbers doctrine already exists (Wins,
Priority, OVR only; "Engine Value" never shown) — the board must be judged against
whether a row reads at a glance like w89's.

Concrete cuts to propose (Z.ai to execute, Owner enumeration may override):

- **Row = name, position, Wins, Priority, OVR, Draft button.** Anything else on the
  row (badges, advice fragments, odds text, secondary stats) moves behind a tap or
  is deleted. Why-lines stay on the top three only (standing law).
- **Top-three signal law unchanged:** Draft-button highlight w89-style, separate TOP
  badge, why-lines top three only. **Glow law unchanged:** every Draft button
  pulses; top-three buttons opt out (`animation:none`) and take the sheen. Any
  "glow on top-3 rows" treatment is inverted and wrong — verify in the delivery,
  don't re-litigate.
- **Header row of the board:** column labels only, one line. Sort controls collapse
  to the column headers themselves or a single compact control; no separate sort
  bar plus footer sort duplication.
- **Needs/advice rows:** one slim needs strip maximum; lineup advice text is cut
  from the draft screen unless Owner's enumeration keeps it. Advice that repeats
  what Priority already says is text, not information.
- **Density:** rows per screen on 390px at least w89's; measure and report the
  number side-by-side (§7). Whitespace is w89's, not padding added per component.
- Odds/gone-odds UI: keep the S16 batching fix, but its *display* shrinks to the
  smallest honest signal (updating state), no sentences. Replay count stays 30
  unless Owner rules (his call, already surfaced).

## 4. Footer clutter: inventory and cut/merge

Inventory (VERIFIED in S16 `App.svelte` / components):

1. **Bottom dock footer** (`cp-dock`): 16 always-visible nav tabs — TEAM, DRAFT,
   CARDS, SEASON, WEEK, STANDINGS, PLAYOFFS, AWARDS, REVIEW, STATS, BOOK, SHARE,
   GUIDE, SETTINGS, ACCOUNT, LEGENDS — in one side-scrolling row, plus a Light/Dark
   pill centred beneath. Claude: cut off at 1280px, phone shows about five; check
   nothing hides under the bottom bar.
2. **Draft board footer** (`BoardFooter`): sort controls, filled counter text, seed
   code, undo, Play week 1 when done.
3. **Top bar** (functionally a header-footer): brand, double 20-0 marquee, boot-origin
   label, sync chip, status text with action, mode switch, Saves button. Claude:
   stale status text ("fresh draft" during/after season, repeated on Team Select),
   about a quarter of a 390px phone screen, ticker reads as overlapping letters in
   stills.
4. **Notice stack:** error, legend toast, cross-tab notice, share notice — each a
   full-width text paragraph when present.

Cut/merge plan:

- **One footer, not three.** The screen's primary action lives in one slim bottom
  bar (draft: Sim to end / Play week 1; season: play week). Everything else leaves
  the footer.
- **Nav: group and hide by phase.** Draft phase needs TEAM/DRAFT (+ maybe CARDS);
  season phase needs SEASON/WEEK/STANDINGS/PLAYOFFS; the rest (AWARDS, REVIEW,
  STATS, BOOK, SHARE, GUIDE, SETTINGS, ACCOUNT, LEGENDS) go behind one "More" or a
  hub screen. Target: ≤5 visible tabs on phone, none cut off at 1280px, every
  screen reachable in ≤2 taps. Exact grouping is Z.ai's proposal, Owner's call.
- **Seed code, boot-origin label, sync chip:** developer/state text — remove from
  chrome; seed code belongs in Share/Settings, sync state in Account (with at most
  a dot in chrome), boot origin nowhere user-facing.
- **Light/Dark pill:** into Settings (and/or top bar icon); not a second footer row.
- **Filled counter:** keep as `12/32`-style numerals only, no sentence.
- **Notices:** one toast slot, short text, auto-dismiss; cross-tab warning stays
  (data safety) but one line.
- Nothing may sit hidden under the bottom bar (Claude's week-grid "CONF" example
  is the acceptance check).

## 5. Color syncing with team selection

Owner: "the lack of color syncing with team selection." Standing doctrine already
says *the team is the palette* in light and dark, and S16 claimed all-32 team
takeovers — but the deep read found the 616-pair/0-hole contrast result curated
(453 distinct combos; hardcoded/gradient/board colours invisible), with sub-AA
holes remaining (light-mode dark board, gradient gold2 1.51, legend badge,
sky-glow, none-tiles). The Owner's eye and the audit agree: sync is claimed, not
felt.

Audit to run (Z.ai, reported with frames): pick three teams with very different
palettes; screenshot Team Select → Draft → Season → Week in light and dark; list
every surface that does *not* change with the team (header, dock, board rows,
buttons, footer, toasts) and every hardcoded colour that ignores the palette.

Plan:

- Selecting a team re-themes the whole chrome immediately — header, dock, board
  accents, primary buttons — in both modes. Team Select preview shows the actual
  theme the player will live in, not a swatch.
- One palette source of truth: team tokens drive components; hardcoded hexes in
  components (e.g. footer's `#3a2c31`, `#c8a48f`) are defects to remove.
- Contrast round two rides along: product-wide denominator, not curated list;
  Owner bar is no failures at launch, ideally. Re-run after header/nav/footer cuts.
- Acceptance: side-by-side frames, same screen, three teams — a viewer can tell
  the team from colour alone, and no surface stays in the previous team's or a
  neutral default palette.

## 6. Text everywhere: copy budget

Principle: **every word on screen must earn its place; default is delete.**
w89 was minimal; text added for reassurance, explanation, or state narration is
the clutter the Owner named. Classes to cut:

- **Status narration:** "fresh draft", "Draft complete · See the Complete screen",
  boot-origin labels, sync sentences. State is shown by the screen itself; at most
  numerals (round/pick, filled count, record).
- **Helper/explainer text:** paragraphs under headings, advice lines, tooltip-length
  titles doing UI work. Guidance belongs in GUIDE, once, not repeated per screen.
- **Label duplication:** screen title + tab label + header status all naming the
  same place. One name per screen, shown once.
- **Button verbosity:** "Undo my last pick" → "Undo". Long labels only where the
  action is genuinely ambiguous (Sim to end of draft earns its words).
- **Header (Claude's items):** shrink to brand + at most two controls; status text
  deleted, marquee kept only if it stops reading as overlapping letters and costs
  no vertical space worth naming; "Game balance" / "Owner preset" visibility is
  Owner's open call — default hide from players until he rules.
- **Empty/loading/error states:** one short line each, no essays.
- Privacy page (Claude item 3) is the exception that proves the rule: it is a
  document, linked, not chrome. Build `/privacy/` from the draft note, link from
  game and `/account/`, keep it out of the nav row.

Copy budget to enforce in delivery: report word count of visible text per main
screen (Team Select, Draft, Season, Week) before/after, phone viewport, and the
same count for w89 where measurable. Direction must be down toward w89, with any
increase justified line by line.

## 7. Minimalism principles and acceptance criteria

Principles:

1. One primary action per screen, obvious cold.
2. Chrome (header + dock + footers) is a frame, not content: target ≤15% of a
   390px viewport height combined (Claude measured header alone at ~25%).
3. Text budget (§6) trends to w89; numerals over sentences.
4. Team is the palette (§5), everywhere, both modes.
5. Improvement within minimalism: atmosphere/beauty work (D5) survives only where
   it costs no clutter — colour, light, motion, not added elements.
6. Unsigned play always works; account prompts never block or nag (sign-up
   discoverability after a first finished season, per Claude, is the ceiling).

Acceptance evidence required with the delivery:

- **Filed side-by-side vs w89** for Team Select, Draft (mid-draft), Season/Week —
  same viewport, 390px and desktop — judged by eye, not receipts. Panel-bearing
  season screen included (standing requirement).
- **Cold-start findability:** sim-to-end, start season, find account, find legends —
  each found in seconds by someone who didn't build it; Owner playtest is the
  final gate.
- **Clutter metrics:** visible tab count, chrome height % at 390px, visible word
  count per screen, rows per screen on the board — before/after/w89.
- Contrast product-wide (not curated), zero holes or named exceptions for Owner.
- Evidence frames shot on final bytes (S16's step 8l was a no-op; frames were
  pre-final — do not repeat), full-pool 1,953-name dist probe (S16 probed 39).
- Suites green with real-server account tests (Claude's testing items), `tsc:ui`
  clean, browser suite fails without server rather than skipping.

## 8. Sequencing, split, and what pauses

- **Owner enumeration slot (explicit):** the Owner said he will enumerate all
  details later. That list, when it lands, becomes §8.1 of this plan verbatim and
  overrides proposals here wherever they conflict. Until then, work proceeds only
  on what he already named (this plan's §§2–6) plus Claude's header/nav/privacy/
  testing items. Nobody invents the rest of his list.
- **Z.ai (UI volume, one zip, all work complete before responding):** §§2–6
  execution in `colors/src/ui/`, `colors/public/`, `colors/test/ui/` only, from
  `architect/engine-and-seats` `5ae9cb0` or later — not from his S16 tree (would
  undo Claude's four post-merge fixes). Slow-phone odds (REPORTED ~10s) and
  sign-up discoverability ride in the same sitting; replay-count change needs
  Owner's yes.
- **Claude (Architect):** two-tab saver fix, eliminated-but-unfinished season
  recording, share-scope implementation, free-plan CPU proof (Owner's completely-
  free challenge: fit accounts under 10ms at rehearsal or prove impossible; if
  accounts are truly the only blocker, launch without them). Server work continues
  in parallel; it does not gate the UI sitting.
- **Council:** verify the delivery against §7 evidence (side-by-side, metrics,
  findability), not only gate receipts. Three independent confirmations = REVIEWED.
- **Paused until UI bar met:** launch prep as a countdown — Cloudflare provisioning
  push, go words, release-scope finalisation. The free-plan challenge and privacy
  page continue (they're proof/document work, not launch), but "close to launch"
  language stops until the Owner's next playtest says otherwise.
- One-zip discipline unchanged: Z.ai responds once, complete, or names the blocker.

## 9. Open questions for the Owner (few, sharp)

1. Sim-to-end: auto-pick by Priority (board order), or should it ask/confirm first?
2. Nav grouping: phase-based tabs with a "More" hub (§4), or a different shape you
   already have in mind from w89?
3. Header buttons "Game balance" / "Owner preset": hide from players (default
   proposed) or keep visible?
4. Gold medal = win the Super Bowl (built default) or reach it? (Still open from
   S16 defaults; blocks nothing.)
5. When your enumeration lands, should Z.ai wait for it before starting, or start
   now on §§2–6 and fold your list into the same sitting if it arrives in time?

---

## 10. Where 76 Pancakes strays negatively from the best of w80–w89 (detailed audit, 2027-01-01)

Owner direction: "improve on it in more detail; outline where 76 pancakes strays
negatively from the best of w80-w89". Method: w89's own bytes are local
(`origin/gh-pages:Football-Sim-Z-post-blue-w89.html`, 18,222 lines; citations
**w89:NNNN**), read against a static audit of the S16 tree
(`~/workspace/scratch-zai-s16/`, UI = `App.svelte` + 14 components + 16 screens,
3,892 lines; citations are S16 paths). Claude's side-by-side run (his plan,
`claude-ui-plan-2027-01-01.md`, pushed `b448670`) supplies the measured page
heights. Labels: VERIFIED = read in bytes/tree; REPORTED = on-file claim;
UNKNOWN = no local evidence, do not quote a number.

The one-line diagnosis: **w89's best was subtraction discipline; the rebuild
kept w89's shapes and added a second app's worth of chrome, status text, and
panels on top of them.** Almost every stray below is an addition, not a
mistranslation.

### 10.1 Sim / auto-draft — the missing control

- w89 best (VERIFIED): draft screen top row is **Slow · Instant · ↶ Undo ·
  Sim to End**, right-aligned, with status line and recent-picks box
  (w89:2357-2363). `simToEnd()` CPU-picks every remaining pick including the
  user's (w89:6239-6247). Season equivalents are phase-gated single doors:
  SIM SEASON / SIM GAME / SIM PLAYOFFS / 100 SEASONS in the dock (w89:11587).
- Current (VERIFIED): **absent entirely.** Zero matches for
  auto-draft/autopick/sim-to-end in App/components/screens; board controls are
  per-row Draft, expand chips, Undo, sort, needs filter, Play week 1
  post-draft. Season steps one week at a time; no sim-to-end-of-season either.
- Delta: a core w89 verb was never ported. Owner's first-playtest failure.
- Fix: Claude step 1 (Sim to End + Slow/Instant). Acceptance §2/§7.

### 10.2 Draft board density, columns, text

- w89 best (VERIFIED): 9 columns, one line each — Player · Pos · Team · OVR ·
  Wins · Priority · Gone · Fills · Draft (w89:2379-2381). Explanations in
  header `title=` tooltips, not on screen. Row text minimal: TOP tag + name,
  pos, crest/abbr, OVR, Wins, Priority, Gone %, Fills slot label only
  (`CB2 (-6)`), Draft button (w89:6488). No why-sentences in rows. w89
  actively deleted text over waves: subtitles, '+wins' column, badges,
  roster-total narration (w89:4-5). Controls above board: Search +
  All-positions + sort select + Table/Cards (w89:2372-2375); position chips
  `QB 0/1` filled/total (w89:6420-6427). Board + roster side-by-side
  `1fr 340px` (w89:217-218). Renders top 150 rows, "SHOW ALL N PLAYERS"
  (w89:6480-6493; GPT: 151 rows default + "Show all 1148 players"). Draft page
  ~1,600px desktop / ~2,600px phone (REPORTED by Claude, both running;
  viewport/draft-state conditions UNKNOWN to MUSE).
- Current (VERIFIED): stack above/below the rows is provenance line ("Every
  number on this board reads Model Value — the label travels with the
  numbers"), BoardHeader (round/pick/overall stated **twice**), NeedsRow
  (up to 32 chips), a second heat-chip row duplicating the same slots, a
  confidence sentence with developer jargon verbatim ("INTERIM —
  display-rounded, awaiting rawSort", `decisionVM.ts:40-53`), top-60 rows
  rendered (`draftBoard.ts` limit 60; corrected — earlier "all rows" was wrong,
  GPT + DS/Orcads measurements agree on 60), BoardFooter, then LineupAdvice (up to 32
  slot/name/OVR lines) below. Rows: 7-column grid + Draft button + why-line;
  **no visible column headers** — four numbers unlabeled on screen; expanded
  row adds flex chips, a duplicate "Draft at {slot}" chip, and the full
  gone-odds method paragraph. No search, no logos, no recent picks (Claude).
  Page ~4,500px desktop / ~7,300px phone — **2.8× w89's height**; on a phone
  no player is visible on the first screen (Claude).
- Delta: needs shown twice as chip strips; advice/provenance/confidence text
  w89 exiled to the Guide now sits on the board; unlabeled numbers where w89
  labeled columns; fewer rows reachable (60, no show-more) where w89 showed
  150 + show-all, yet page height still 2.8x (REPORTED, Claude) — the height
  is chrome/text, not rows.
- Fix: Claude step 2 (rebuild board to w89: team header, recent picks,
  search, position chips with counts, compact table with logos/team colors,
  roster panel). §3 cuts are the minimum if trimming instead (§11 conflict).

### 10.3 Footer / nav chrome

- w89 best (VERIFIED): main footer is **6 tabs** — SIMULATOR · MADDEN
  RANKINGS · PLAYER BROWSER · POSITION RANKINGS · TEAM COMPARISON · GUIDE —
  plus one DARK/LIGHT pill beneath (w89:2393-2400). No panel chrome: border/
  background/shadow/backdrop all none, "always the last thing on the page"
  (w89:1647-1652). Season phase gets a second, phase-scoped dock (NEW DRAFT ·
  RUN IT BACK · SIM SEASON/PLAYOFFS · "Can you go 20-0?", w89:11574-11587).
  Nav appears when the phase needs it.
- Current (VERIFIED): **16 always-visible tabs** in a fixed side-scrolling
  dock (TEAM…LEGENDS, all `show:true`) plus a separate Light/Dark pill beneath
  on every screen; 118px page bottom padding to clear it. Claude counted 19
  tabs + floating Dark covering content at his viewport (count differs by
  build/viewport; direction identical). Cut off at 1280px, phone shows ~5.
- Delta: every screen of the app is one tap away at all times — the opposite
  of phase-scoped minimalism; the dock covers content w89's footer never did.
- Fix: Claude step 3 (cut footer back to w89's; saves/account/settings in one
  menu) or §4 phase grouping. Either way ≤6 visible, nothing hidden under it.

### 10.4 Header / status text

- w89 best (VERIFIED): one 54px bar (42px phone): gold "20-0" wordmark left,
  drifting marquee filling the rest, hairlines, **nothing else** — no status
  text, no chips, no buttons (w89:640-641, 1640-1646, 2286). Home stage is
  open air: two selects, one huge DRAFT hero ~17vh down (w89:2344-2351).
- Current (VERIFIED): brand + marquee of 35 overlapped (18/17 tracks) "20-0" spans on two
  counter-drifting tracks + right cluster of 7 text items: state-origin chip
  ("fresh draft"/"autosave restored"…), sync chip, status "{label} ·
  {action}" (7 phases, duplicating the origin chip), 3 valuation pills
  (Model Value / Game balance / Owner preset), Saves button. Chips are
  essentially unstyled plain text. Claude: ~25% of a 390px screen; stale
  status ("fresh draft" during/after season).
- Delta: w89's header said nothing; the rebuild's narrates state three times
  (origin chip + status label + status action) and exposes owner/dev switches
  to players.
- Fix: header back to wordmark + marquee + at most two controls; status
  narration deleted (§6); valuation switch hidden from players (Claude step
  3; Owner call §9.3).

### 10.5 Team color sync

- w89 best (VERIFIED): takeover remaps **everything** — accent, accent2,
  rose, text, sub, border, glassbd, glow, sky glows, bg, ongold, all six
  gold-ramp stops, liquid-metal stops (w89:566-577 + dark twin). "The homepage
  and every footer page wear the highlighted team's colors immediately —
  season or not" (w89:4294). Rows wear each player's own team wash
  (w89:788-810). One deliberate exception: `--zcream` never recolored.
  Owner rule 2026-11-15 (REPORTED): "every team's color changes almost every
  aspect of the color palette."
- Current (VERIFIED): takeover remaps only gold stops, hairline mixes, and a
  ≤3% panel whisper; `--bg`, `--panel`, `--text` never remapped by design.
  **93 hardcoded hex occurrences** in UI files outside the token sheet. The
  board is a fixed dark plum island (`#221820`) with fixed cream ink in both
  modes and for every team. Claude's example: picking the Chiefs leaves the
  team button gold, board dark maroon on a pink page.
- Delta: sync was narrowed from "almost every aspect" to accents-and-borders.
  This is the mechanical cause of the Owner's "lack of color syncing."
- Fix: Claude step 4 (carry team colors through the whole app) / §5. Restore
  w89's remap scope; hardcoded hexes are defects; contrast round two
  product-wide (S16's 616/0 was curated).

### 10.6 Typography

- w89 best (VERIFIED): Cinzel Decorative = display (DRAFT hero, footer links,
  cygline), Cinzel = chrome/UI, **body copy 14px system sans** (w89:113),
  wordmark/marquee Bodoni Moda-first shimmer (w89:644-650). Few sizes, clear
  roles.
- Current (VERIFIED): faces inlined correctly (Cinzel + Decorative base64 —
  an improvement over w89's Google Fonts, which broke offline; do not
  restore). But **164 font-size declarations**, mass at .62–.85rem
  (≈10–13.6px): nav .74rem, needs .68/.62rem, TOP badge .62rem, why .72rem.
  Brand/marquee Bodoni stack is not inlined, falls back offline.
- Delta: type shrank and fragmented — many small sizes doing hierarchy work
  that w89 did with space and two display faces. Small text is clutter's
  accomplice: more words fit, so more words were added.
- Fix: restore w89 size roles; body text back to readable sans; delete text
  before shrinking it (§6).

### 10.7 Glass / panel vocabulary

- w89 best (VERIFIED): `.panel` = glass bg, 1px glass border, **22px radius**,
  `blur(14px) saturate(1.2)`, mode shadow (w89:625-626); pale-rose light
  default, "no black text anywhere" (w89:13612-13621); two drifting
  franchise-tinted sky glows.
- Current (VERIFIED): true glass exists (`.panel`/`.cp-panel`, 22px, blur 14)
  but only on secondary screens (14 uses). The surfaces the player lives on —
  draft board (14px solid `#221820`), advice (12px solid), needs (10px),
  game cards/bracket/awards/player cards (8px solid) — are boxy solid panels.
  Radius census: 999px×29, 10px×11, 8px×8, 12px×7, 22px×4. Backdrop blur in
  only 9 rules.
- Delta: glass became the exception; solid dark boxes became the norm —
  exactly inverted from w89, and the dark boxes are what refuse team color
  (§10.5).
- Fix: panels less boxy, more colourful (standing doctrine); board/roster/
  season surfaces back to glass vocabulary or open air.

### 10.8 Glow / top-three signal

- w89 best (VERIFIED): every Draft button pulses; top-3 opt out
  (`animation:none`) and take the sheen + Cinzel Decorative 900
  (w89:12849-12854). Top-3 = best Priority per needed group (w89:6410-6412);
  signal = TOP badge + sheen button. No ring, no why-text in rows.
- Current (VERIFIED): pulse/sheen law is implemented correctly (every button
  pulses, top-3 sheen + TOP badge, reduced-motion respected). Strays are
  additions around it: why-line text on top-3 rows, top-3 extended beyond
  three on display-rounded ties, and up to 60 pulsing Draft buttons
  (top-60 render, §10.2 corrected) competing with the top-3 sheen.
- Delta: the law survived; its context didn't. A signal designed for a calm
  board now competes with chip strips, heat cells, and a confidence sentence.
- Fix: keep law verbatim; cut the competing signals, not the signal.

### 10.9 Season screen

- w89 best (VERIFIED): one primary action per state — "Week N of 17" panel +
  matchup + big **Play the [team]** hero; then full-width Continue button,
  results title retired (w89:8670-8683). Around-league scores collapsed in
  `<details>`. Stats tabs appear only after a game is played. Repeated-math
  panels deleted by Owner ruling. Ceremony over chrome (welcome/recap
  cinematics; champions page opens on TRY AGAIN bar).
- Current (VERIFIED): Hub stacks title, game card, meta panel ("Week slot N
  of M · you are at the latest played week" + 5 buttons duplicating dock
  tabs), THE WEEKS panel with one button per week slot, champ banner.
  WeekView: 6-control stepper + game cards each carrying a `gameSeed N`
  debug line. Complete screen: paragraph + provenance line (seed · code ·
  engine version · picks · slot · mode) + slot-trade explanation + full
  32-line LineupAdvice + 3 CTAs.
- Delta: debug/provenance text on player surfaces; navigation duplicated
  inside panels; every week a button where w89 had one door.
- Fix: Claude step 5 (season screens from Owner's list); §6 copy budget;
  debug lines out.

### 10.10 Copy volume

- w89 best (REPORTED/VERIFIED): "explanations live in the Guide, no number
  the engine does not compute"; column explanations are tooltips; why-plans
  explainer "lives only in the Guide now" (w89:9882). Wave-over-wave trend
  was deletion. House rule (REPORTED): "zero new user-facing text beyond the
  w89 inventory without the Owner's word."
- Current (INFERRED, static markup, method-dependent — corrected): Guide
  ~535-540 words depending on expression counting; other screens' static
  counts are not visible-word counts (conditional branches double-count) and
  are withdrawn as evidence until measured rendered. Provenance sentence on
  TeamSelect, board, Cards, Complete (4 surfaces) + Guide paraphrase +
  Settings label + header switch.
  developer notes on screen ("INTERIM … awaiting rawSort", `gameSeed N`,
  engine version). UNKNOWN: no measured visible-word-count per screen exists
  for w89 — §6/§7 propose measuring both; do not quote invented counts.
- Delta: text that w89 confined to Guide/tooltips migrated onto every screen,
  plus a new class w89 never had: developer/state narration.
- Fix: §6 budget, delete-by-default, report before/after/w89 counts.

### 10.11 Phone layout

- w89 best (VERIFIED): board never side-scrolls; phone rows become compact
  2-line grid cards (name + Draft; Pos · Team · OVR · Wins · Priority · Gone
  · Fills with data-labels, w89:17195-17207). Header 42px. Touch polish:
  no tap flash, manipulation, safe-area insets.
- Current (VERIFIED static + REPORTED Claude): ≤430px board grid tightens, team name hidden
  (dot only), Draft button wraps full-width; dock stays 16 scrolling tabs +
  pill; header wraps to three rows. Page 7,300px vs w89 2,600px; **no player
  visible on the first phone screen** (Claude). Week grid "CONF" touches its
  box; content hides under the bottom bar (Claude).
- Delta: w89 phone = board first; current phone = chrome first, board below
  the fold.
- Fix: acceptance §7 — first phone screen shows players; chrome ≤15% of
  viewport height; side-by-side frames at 390px on final bytes.

### 10.12 Missing w89 tools

- w89 best (VERIFIED): footer tools MADDEN RANKINGS · PLAYER BROWSER ·
  POSITION RANKINGS · TEAM COMPARISON · GUIDE (§10.3).
- Current (REPORTED Claude, none found; VERIFIED static: no text/search field
  in UI): two tools absent as screens (Madden Rankings, Player Browser), two
  partial in-flow (Position Rankings, Team Comparison). GPT caution adopted:
  audit capability before declaring absent.
- Delta: the rebuild added app screens (Account, Legends, Book, Share…) and
  dropped w89's player tools — breadth traded for account chrome.
- Fix: Claude step 5 (restore missing tools). Logo/trademark call is Owner's
  (Claude flags NFL trademarks; carry over as w89 does is his recommendation,
  not a ruling).

### 10.13 What is NOT a stray (do not "restore")

- Inlined Cinzel faces vs w89's Google Fonts (offline law).
- Contrast fixes to w89's known defects (dark `--text` never set, 3.17:1;
  light gold2 1.51:1) — S16 fixing these is improvement; round two must be
  product-wide, not curated.
- Engine, saves, accounts, sync, unsigned play: new capability w89 never had;
  the stray is their chrome, not their existence.
- Atmosphere/beauty (D5) where it costs no clutter: colour, light, motion.

## 11. Reconciliation: Claude's plan vs this plan — conflicts for the Owner

Claude's plan (verbatim in `claude-ui-plan-2027-01-01.md` alongside this file;
his `claude/ui-plan-2027-01-01.md` pushed `b448670`) and §§1–9 agree on the
diagnosis and on Sim to End, footer cut, team colors, side-by-side acceptance,
and Owner's detailed list governing team-select/season fixes. Conflicts:

1. **Trim vs rebuild.** §§2–6 propose cutting the current layout down to
   minimalism. Claude recommends treating w89 as the design and rebuilding
   the screens to match it (keeping engine/saves/accounts), arguing trimming
   "would stay a weaker design." §10's audit supports his premise — the
   strays are structural (page height 2.8×, missing tools, narrowed color
   remap) — but rebuild scope/timing is the Owner's call. **Owner approval
   pending; neither path is approved.**
2. **Who owns the interface.** §8 assigns UI execution to Z.ai (one zip).
   Claude asks to take over the interface from Z.ai and to hold the Z.ai
   follow-up prompt, since Z.ai's pending work overlaps his steps 2–4. This
   reverses the standing volume-to-Z.ai split for the UI; Owner's call.
   Until he rules, the Z.ai prompt stays unsent (no evidence it was sent).
3. **Step order.** Claude starts with Sim to End + dev-text removal (step 1),
   board rebuild second. §8 sequenced Z.ai's whole sitting at once. Claude's
   per-step side-by-side gates fit §7 acceptance either way.
4. **Logos.** Claude would carry NFL logos over as w89 does; trademark call
   is Owner's before code goes public. New open question, added to §9 list.
5. **Multisport** left out per 31 Dec direction (Claude); reopening is
   Owner's word. Consistent with this plan's silence on it.

Owner enumeration slot (§8) unchanged: his detailed list, when it lands,
overrides both plans wherever they conflict.

## 12. Revision 2027-01-01 after seat review

Seats read in full: GPT, Particle, Beam, DS, Ember, Glyph, HY4, Pickle,
Solar, Orcads, OR. Review: `seat-ui-reviews-review-2027-01-01.md`.
Corrections applied in place above (top-60 rows, Sim top-toolbar placement
+ GPT semantics, REPORTED labels for Claude measurements, marquee 35,
Guide count, tools absent/partial). Additions adopted: GPT Phase 0
pin-and-remeasure evidence sheet before layout (reconcile counts first);
Particle `applyTeam:253` early colour fix, DOM-not-chrome law, minimalism
battery + dev-string grep as failing gate, Z.ai redirect options if Claude
takes UI; DS/Orcads evidence scene-presence checks; Orcads tint-ink rule /
GPT neutral-stable colour narrowing as design fork; DS recap, Pickle
toast/focus, HY4 FB/P + phone odds, GPT Legends max() defects into list.
Consensus core: Sim/Slow/Instant + season sim, board recompose, ≤6 nav +
one menu, header brand+marquee, dev text out, colour from selection, tools
back, side-by-side counts acceptance. Still Owner calls, none approved:
rebuild vs trim, UI ownership (incl. hybrid), literal six vs phase nav,
colour scope, Model Value label, Draft vs Draft-at-slot, team-select
severity, logos. Completely-free challenge stands separate: GPT/Particle
launch gates omit it and would pass a UI that cannot launch free.
Owner enumeration overrides all of the above.
