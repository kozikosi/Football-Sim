# Every detail that differs: 76 Pancakes (current) vs best of w80–w89

Owner direction 2027-01-01: "take much more time and outline every detail that is
different and push this list for all seats to see." Companion files on
council/muse: `claude-ui-plan-2027-01-01.md` (Claude's plan verbatim, approval
PENDING) and `ui-minimalism-plan-2027-01-01.md` (improved plan + reconciliation).

Method: three static audit passes. w89 evidence from its own bytes
(`origin/gh-pages:Football-Sim-Z-post-blue-w89.html`, 18,222 lines, citations
w89:NNNN) and on-file filings; current state VERIFIED by static read of the S16 tree (App + 14 components +
16 screens + CSS; UI now merged at `colors/src/ui/`, Architect tip `b448670` —
audit was of S16 bytes, not merged tree); page heights/header %/first-screen
are REPORTED by Claude (both running; conditions UNKNOWN to MUSE). Severity:
**blocker/S1** breaks w89 flow or minimal screen · **major/S2** added surface,
text, or relocated/missing control · **minor/S3** noise, debug text, polish.
UNKNOWN = no source; never invented. Owner's detailed enumeration still coming
and overrides this list wherever they conflict.

Diagnosis in one line: w89's best was subtraction discipline; the rebuild kept
w89's shapes and added a second app's worth of chrome, status text, panels,
and screens on top — while dropping w89's control row, roster column, recent
picks, search, logos, and two tools outright (two more partial).

## Counts

- Details outlined: **92 numbered items (~115 counting compound sub-items)** across chrome, team select, draft, roster, season,
  week, standings, playoffs, complete, awards, review, stats, cards, book,
  share, guide, legends, settings, account, tools, typography, color, glass,
  motion, phone.
- Draft page height: **~4,500px vs w89 ~1,600px desktop; ~7,300 vs ~2,600
  phone (2.8×)**. Phone first screen: **no player visible** (Claude).
- Footer/nav: **16 always-visible tabs + Light/Dark pill** vs w89 **6 tabs +
  pill**. Claude's "19 tabs" reconciled: router has 19 SCREEN_IDS (16 nav +
  hidden complete/feed/saves) — INFERRED he counted routes; 16 NAV / 19 routes
  VERIFIED in tree (GPT Phase 0 reconciliation task).
- Header: **9 elements (7 added)** vs w89 wordmark + marquee only, 54px (42 phone);
  current phone header wraps to 3 rows, ~25% of screen (Claude).
- Home interactive elements: **65 post-selection, chrome excluded** (32 pills
  + 32 slots + hero; initial 32 + disabled hero) vs w89 **3**. Severity
  ours-alone: GPT/Particle/every older seat downgrade team-select.
- Board: **7 columns + button, no header row, top 60 rows** vs w89 **9
  columns with headers, top 150**.
- Hardcoded hexes outside tokens: **93 occurrences, 39 distinct**. Radii:
  **13 distinct values**, w89's 22px among the rarest. Font sizes: **164
  declarations, 33 distinct sizes**, no 14px body base.
- Season: **8 separate screens + 5 more** in the dock vs w89 one season screen
  with in-page tabs + phase dock. Sim controls, TRY AGAIN, RUN IT BACK,
  collapsed league view: **absent everywhere** (zero `<details>` in tree).

## 1. Chrome / global

1. Header contents (blocker): w89 wordmark+marquee only → +origin chip, sync
   chip, status label+action, 3 valuation pills, Saves button.
2. Header height unstable/wraps; phone 3 rows vs w89 single 42px (blocker).
3. Marquee: 35 `20-0` spans, asymmetric tracks (18/17) break loop seam;
   cluster paints opaque block over marquee mask (minor/major).
4. Wordmark double shine on one glyph; Bodoni not bundled, face varies by
   machine (minor). Inlined Cinzel vs w89 Google Fonts = improvement, keep.
5. Dock: 16 tabs always visible incl. dead pre-draft tabs vs w89 6 live tabs
   (blocker). Only GUIDE overlaps.
6. Dock has glass pill chrome + fade + glow active pill; w89 bare text tabs,
   no panel chrome (major). Fixed overlay forces 118px bottom padding.
7. Dock overflows side-scroll, hidden scrollbar, active tab never scrolled
   into view; most tabs undiscoverable on phone (blocker).
8. Dark pill: placement matches; titlecase vs DARK/LIGHT, second dock row,
   ~90–100px dock total (minor). Pill logic bug: system default lost on first
   click, no visible change on dark-system machines (major).
9. Colour mode settable in 2–3 places with different option sets (minor).
10. Valuation switch in header every screen, visible-but-disabled whole draft;
    provenance sentence repeated on board/Cards/Guide/Settings — 5 surfaces
    for one fact; w89 none (blocker).
11. Saves 2 ways, account 3 ways, settings dock tab; 19 routes vs 16 tabs —
    inconsistent mental model (major).
12. Toasts/notices: up to 5 transient text surfaces over board (minor).
13. Breakpoints patchwork (900/720/600/480/430/390, some dead CSS); no dock/
    table treatment (major).

## 2. Team select / home

14. Team picker: two selects → 32 pills in 8 division boxes + 10 headings
    (blocker, biggest home clutter source).
15. Draft position: one select → 32 slot buttons (major).
16. Two title lines (`Pick your team` + slogan) vs w89 slogan (minor).
17. Detail aside always present: rivals, order preview, ~60 words (major).
18. Legend tier word badges on pills, padding-right 74px (minor; feature
    Owner-ruled, shrink to dot/star).
19. DRAFT hero label up to 5 words vs `DRAFT`; hero below fold after 64
    buttons (blocker).
20. Team colour not applied on selection — only at START; browsing shows no
    sync. Direct cause of Owner's colour complaint (blocker).
21. Selected pill/hero/active nav lose gold ramp under takeover → neutral
    panel + border; colour removed exactly where chosen (major).

## 3. Draft board controls

22. **Sim to End absent**; w89 top row Slow·Instant·Undo·Sim to End (blocker).
23. **Slow/Instant pace absent** (blocker).
24. **Search absent** in S16 (blocker; Orcads found unlabelled search in S17c,
    Beam assumed it exists — removed or misread, undiscoverable either way.
    GPT: audit capability before declaring absent).
25. Position select absent; replaced by ≤32 needs chips + ≤32 heat cells
    (major).
26. Table/Cards toggle absent on board; Cards separate screen, no Draft
    action on cards (major).
27. Sort: 3 pills in footer below all rows vs w89 control row (major).
28. Undo in footer, 4-word label, duplicate in toast vs top-row `Undo` (major).
29. Board header states round/pick/overall twice, ~18 words (major).
30. Needs chips: open-slot only (32→0), no filled counts vs w89 `QB 0/1`
    count chips; sticky strip + scroll-margin tax (major).
31. Heat strip duplicates needs slots, extra row (major).
32. Confidence line with dev jargon verbatim: "(INTERIM — display-rounded,
    awaiting rawSort)" (major).
33. Provenance line above board (major). Seed code in footer (minor).
34. Confirm banner second pick path for flex chips (minor). Near-dead Play
    week 1 footer button (minor).
35. All controls at wrong end: footer cluster below 60 rows vs w89 top row
    (blocker). 7 text layers before first player row vs w89 ~4.

## 4. Board rows / columns

36. Columns 9 → 7+button; **Fills column missing**, hidden in expand panel
    (major).
37. **No column header row** — four numbers unlabeled on screen (blocker).
38. Rows top 150 → top 60, no show-more; deep players unreachable (major).
39. No team logos (Claude); team = dot+name, name invisible ≤430px (minor/
    major; logos = Owner trademark call).
40. Pos chip, OVR 36px bubble force ~58px rows vs table density (minor).
41. Expanded row: flex chips + duplicate Draft chip + ~45-word gone-odds
    method paragraph; hidden focusable method button per row = +60 tab stops
    (minor/major).
42. Draft button label `Draft at <SLOT>` vs `Draft`; wraps full-width on
    phone doubling row height (minor). Pulse/sheen/TOP law correct — protect.
43. Why-lines top-3 only per ring-removal law; cap words (minor). Conflict:
    HY4 records Owner Nov 20 why under every player; later law assumed to
    supersede, Owner enumeration can settle.
44. Board surface fixed dark slab `#221820` radius 14, ignores light mode and
    takeover (major).

## 5. Roster / recent picks

45. **No 340px side roster**; LineupAdvice full-width below board+footer,
    invisible while drafting (blocker).
46. Roster framed as "Best lineup" advice, OVR only, empty slots as text
    (major). Weak-slot prop dead code (minor).
47. **Recent picks absent**; CPU picks between turns invisible (blocker).
48. No CPU-pick feed; "Setting the board…" dead air (major).

## 6. Season / week / standings / playoffs

49. Primary action small pill "PLAY THE WEEK" vs w89 full-width "Play the
    [team]" then Continue; zero screens have a full-width primary (blocker).
50. Hub: 5 chips duplicate dock; 22 week buttons duplicate stepper; debug
    meta "Week slot N of M"; triple-duplicated week labels (major).
51. **No SIM SEASON / SIM PLAYOFFS / RUN IT BACK / NEW DRAFT** in season flow;
    22 manual steps (blocker).
52. Finished state: champion banner + Book vs w89 TRY AGAIN bar; no new-draft
    path from season end (blocker).
53. RESTORE always offered; 24-word empty state (major).
54. WeekView: ~16 game cards always expanded vs w89 collapsed `<details>`;
    `gameSeed N` debug on every card ×16 (major/minor).
55. Stepper 5 buttons + slot counter + manual SAVE despite autosave (major).
56. Post-game jumps to Feed, exit "← BOARD" to draft board, no Continue, no
    stats tabs after game (blocker).
57. Standings: divisions + full league = 64 rows twice, 8 columns, abbr+name
    duplicated, no primary action, dead-end screen (major).
58. Bracket: seed explanations twice (tooltip + 14-item prose list, council
    text on player screen); all rounds expanded incl. empty placeholders;
    no way to play playoff game from bracket (blocker/major).
59. Champion banner duplicated ×4 screens, never with TRY AGAIN (major).
60. In-page tabs SEASON/YOUR ROSTER/TEAM COMPARISON gone; roster/comparison
    scattered or absent (major).

## 7. Complete / awards / review / stats

61. Complete: ~124 words, provenance debug line (seed/code/engine/picks/slot/
    mode), pickSlot mechanics paragraph, obvious-narrating subhead (major).
62. LineupAdvice second screen between headline and CTA, hard-coded dark
    (major). Three equal pills; Book premature (major).
63. Awards: 0 buttons/dead end; 65 leader rows duplicate Stats; raw stat keys
    `pyd 4123`; "over expected" language; shimmer hard-coded false (major).
64. Review: banner+chips+sentences triple redundancy; CTA hierarchy ends at
    Book, no TRY AGAIN/SHARE — brag unreachable from season conclusion
    (blocker/major).
65. Stats: internal banner "STAND-IN… filed §5 to the Architect" shipped as
    tab (blocker).
66. Stats: 32×10 raw engine-rating table (320 cells) breaks user-sees-only
    Wins/Priority/OVR doctrine (blocker/major).
67. Leaders duplicated Awards vs Stats; stats permanent dock tab vs w89
    after-game tabs (major).

## 8. New surfaces (no w89 equivalent; judged vs minimalism)

68. Cards: re-renders every board row, fake form arrow presented as data, no
    search/filter/button (major).
69. Book: duplicates bracket/standings/roster, 13 replay buttons, misleading
    pick numbers, 4th champion banner (major).
70. Share: card shown twice (preview + raw text), "(P-209)" internal note,
    draft brag placeholder "your best draft pick" shipped (major).
71. Guide: ~535-540 static-markup words (method-dependent), 9 sections,
    save-blob/engine internals, contradicts Share (major vs minimalism;
    ≤120 target was MUSE-invented, withdrawn).
72. Legends: closest to bar; same fact ×3–4 (key+grid+list+career), dock
    weight equal to DRAFT (minor/major placement).
73. Settings: mode in 3 places, "CLEAR SAVED CHOICES" label lies, save-format
    footnote (minor).
74. Account: all-at-once pitch+6 social+disabled history slots+duplicate sync
    chip, ~184 words; signed-out should be one line + buttons (major).
75. Cinematics kept for draft only (+added Skip button, D5 embers); none for
    season/week/playoff/championship moments (major).

## 9. Missing w89 tools

76. **Madden Rankings: none** (blocker).
77. **Player Browser: none** — zero text inputs in screens/components
    (blocker).
78. Position Rankings: partial, mid-draft only via needs filter (major).
79. Team Comparison: partial, season-only stats table, no pick-two, no
    pre-draft strengths (major).
80. Guide exists but different (see 71). SIMULATOR fragmented across 12+ tabs
    + hidden routes (blocker).

## 10. Colour / team sync / glass

81. Takeover partial: gold stops/hairline/3% whisper only; bg/panel/text/
    glass never remap vs w89 remaps everything (major/blocker feel).
82. 93 hardcoded hexes; fixed dark-plum trio (35 uses) board/tooltip palette
    ignores mode+team — Chiefs: gold button, maroon board, pink page (Claude)
    (blocker).
83. Glass panel correct recipe but 14 uses on secondary screens, stacked
    boxes-in-boxes; living surfaces solid boxy 8–14px (major).
84. Radii 13 values; 22px rarest; token scale lacks 22 (major).
85. Pale-rose/no-black-text matches; AA deviations deliberate (gold-ink two-
    gold system, dark text change) — keep, note (minor).
86. Sky glows extra layer, only 5% team wash (minor).

## 11. Typography / motion / phone

87. No 14px body base; 164 sizes, 33 distinct, 9.28–27.2px, no scale (major).
88. Chrome buttons sans inherit vs Cinzel; Georgia/monospace strays (minor).
89. 21 letter-spacing values; weight 800 synthesizes in Decorative (minor).
90. No consistent screen-title style/placement (minor).
91. Pulse/sheen law OK; pulse runs on disabled buttons; 5 ambient animations
    simultaneous on draft screen (minor).
92. Phone chrome ~25% viewport before content; dock 90–100px + 118px padding
    (blocker). Page heights 2.8× w89 (blocker, Claude measured).

## 12. What is NOT a stray — protect

Inlined fonts (offline), AA contrast fixes, pulse/sheen/TOP law, pale-rose
palette, glass recipe, dark-pill placement, engine/saves/accounts capability,
legend tiers (Owner-ruled), atmosphere where clutter-free. w89 defects not to
restore: Google Fonts, dark-ink 3.17:1, gold2 1.51:1.

## Claude's proposed fix order (UNAPPROVED; trim alternative in plan §§2-6)

Claude's plan: treat w89 as design, rebuild screens to match keeping engine/
saves/accounts; steps 1 Sim to End+Slow/Instant+dev-text out, 2 board rebuild,
3 footer to w89's + one menu + hide valuation switch, 4 team colours through
app, 5 team-select/season from Owner list + restore tools; side-by-side gates
each step. Conflicts with trim-first plan and Z.ai-vs-Claude interface
ownership, logos trademark call, and hold on Z.ai prompt are flagged in the
improved plan §11. **Nothing approved until Owner rules; his enumeration
overrides.**

## Revision 2027-01-01 (seat review) — additions, corrections, re-severities

Owner direction: review other seats' replies/pushes on these issues, improve
ours. Seats read in full: GPT (recovery plan f8227de + prompts), Particle
(reset 871a730 + detailed 7d0e449), Beam, DS, Ember, Glyph, HY4, Pickle,
Solar, Orcads, OR (26 older filings). Crouton/CK ignored. Full review:
`seat-ui-reviews-review-2027-01-01.md` alongside this file. Owner enumeration
still overriding; Claude plan approval still PENDING.

### Added details (missed by first pass, attributed)
93. Recap cinematic never plays on normal new-draft path; focus to BODY;
    listener leak (DS). Item 75 understated: draft recap itself broken (major).
94. FB/P board display "+0.00 wins" beside real Priority — board-truth
    contradiction (HY4, Solar) (major).
95. Aria noise: provenance phrase read 240x/board (Orcads); `TOPBrock` name,
    15-word accessible names (DS); heat/confidence colour-only (Solar) (major).
96. Same-label different-action Draft buttons; toast success before async
    refusal; focus lost after every pick; why/TOP sort-blind (DS, Pickle) (major).
97. Column x-shift 62px from why-line; sort/scroll/filter not restored (DS) (minor).
98. "CARD LATCH UNKNOWN · generated before the last edit" on player surface;
    Skip-intro occluded by dock; marquee ghost; DRAFT hero illegible (Ember,
    via Beam/Solar/Particle) (major dev-text class).
99. `SWEEK 1` hub label; hub half-empty, result-less week pills (Orcads) (minor).
100. Offline first run = dataset import gate, demo buried (DS, Orcads) (major).
101. Table/cards desync; Complete partial-state lie; sticky strip swallowing
    Draft taps; cinematic tap eating Draft tap (Solar) (major).
102. Phone odds ~9.7s median to complete (HY4, REPORTED) (major).
103. Legends count `Math.max(local, account)` undercounts disjoint histories;
    no loading/failure state (GPT) (major). Item 72 missed both.
104. Team colour root cause: `applyTeam` only at START (`App.svelte:253`),
    selection sets `chosen` only (Particle) — cheapest fix, sequence early.
105. Nine things / ~70 chips above first player (Particle framing; ours
    counted 7 text layers) (blocker framing adopted).
106. Recap format doctrine absent: turnovers named+time, OT block, team-colour
    scores, user team blue (OR, Solar) (minor).
107. Side-by-side evidence vacuity: occluded/pixel-identical scenes passed
    receipts (Orcads, DS, Glyph) — acceptance must check scene presence.

### Corrections to first pass (what changed, which seat caused it)
- Row render: top-60 everywhere; plan's "all rows / 150+ pulsing" was wrong
  (GPT source read; DS/Orcads 60-row measurements; own audit).
- Sim placement: top toolbar Slow/Instant/Undo/Sim, not draft footer
  (GPT, Particle, Claude, w89).
- 16 vs 19 tabs reconciled as NAV vs routes (own audit; GPT Phase 0).
- Claude measurements relabelled REPORTED, conditions UNKNOWN (label law;
  GPT labelled them REPORTED too).
- Guide ~535-540 method-dependent; ≤120 target withdrawn (own audit).
- Header 9 elements (7 added); home 65 post-selection chrome-excluded;
  marquee 35 spans; ~115 = 92 numbered + sub-items (own audit).
- Contrast headline softened: "unproven product-wide", not failing — HY4
  re-ran 616/0 on curated set; DS rendered-text check decides. Tint scope
  dispute named: Orcads/DS tint never behind text (all-32 AA fail Nov) vs
  remap-everything; GPT neutral bg/text stable, accents carry team. Full
  takeover needs Orcads ink rule or GPT narrowing — Owner/design call.
- Team-select blocker flagged ours-alone (GPT, Particle, all older seats
  downgrade; they would colour/crest pill grid, not return to selects).
- Tools: two absent, two partial; audit capability first (GPT).
- Why-lines conflict named (HY4 Nov 20 record vs ring law).
- Search: absent S16, present-unlabelled S17c per Orcads — removed/misread.

### Severity disputes recorded, not smoothed
Solar/OR/HY4 rated visual post-ship/LOW/fixed — superseded by Owner verdict
+ Claude measurements; their measurements remain usable. DS/Orcads P0 phone/
needs/recap compatible with ours. No seat disputes Sim/search/recent/roster/
header/footer blockers. Particle upgrades valuation/dev-prose (trust),
downgrades team-select/Dark pill. GPT grades nothing, downgrades tools/
team-select/season implicitly, upgrades evidence risk.

### Positions
Rebuild: Claude + Particle (moved trim->rebuild same evening) + GPT lean/
defer; no older seat proposed rebuild. Ownership: Claude asks take-over,
Particle detailed supports + Z.ai redirect (audit/tools/copy-list), GPT
explicitly defers, all older seats unanimous Z.ai-UI/Claude-server standing
split (evidence about standing arrangement, not merits; they never asked
Z.ai for minimalism). Hybrid Claude-design/Z.ai-volume added as MUSE option.
Literal w89 six + season footer (Particle) vs phase nav ≤5+More (ours,
Orcads stepper precedent) vs ≤6 mapping open (GPT). Model Value visible
label: Particle bans it, doctrine keeps it, GPT hiding = Owner decision.
Free-plan: neither GPT nor Particle recovery plan mentions completely-free
ruling/rehearsal/privacy — ours carries it; UI reset must not swallow it.
