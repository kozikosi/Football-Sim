# THE MERGE UI/UX SPEC — carrying the best of the w80-89 series into 76 Pancakes
STATUS: FILED 2026-11-30 (Z.ai, UI/UX executor for the merge, per the Owner's relay: "you are the executor of all the ui / ux for the merge and we want to make it look as much like the best of the w80-89 series as possible"). PLAN/DESIGN ONLY — nothing built, no product byte changed this sitting. Companion receipt: `deliveries/receipts/uiux-w89-audit.json` + `deliveries/evidence/uiux-*.jpg` (DEV-labelled captures).

## 1 · What the Architect has been doing (read this sitting, VERIFIED from his branch)

- `claude/NOW.md` (updated 2026-11-30, 18th sitting): OWNER FINAL — ship 76 Pancakes, SHIP-FIRST; the Colors engine is his; sync work continues (two-tab sync fix `476f3ace6`, `claude/account-sync-tabs-2026-11-30.md`); trial-deploy infrastructure commits (`68da05405`, `a6f1d0cc3`) — server answers 503 `database-behind` until migrations apply (the D1 migration guard); gates green (colors 564/564, server 67+3, D1 70/70, mutants, local rehearsal 34/34).
- `inbox/20261128-1739-architect-FOR-zai-WAVE4-ANSWERS.md` (commit `4f6a96d0e`): the loader contract — `?dev=1` stops being a data source; `/dataset/nfl.json` via `createBootDatasetLoader`; the `file://` fetch shim; the empty-state/upload rules; the 6-column CSV shape; `dataVersion` save stamps; "do not publish today's build" (player data in dist).
- T7 (cutover) is GATED on the shell's "slices 3-5 done" + receipts. **The merge this spec serves is: the 67-Cakepanz shell + the Architect's loader/sync/deploy work = the public 76 Pancakes.**

## 2 · What "the best of the w80-89 series" IS (the design target, from the live w89 bytes)

Measured off `Football-Sim-Z-post-blue-w89.html` (gh-pages live index, 1,922,769 B) this sitting:

1. **Type system** — Cinzel Decorative (the display/wordmark face, 700+900 inlined in the shell's
   variant), Cinzel for chrome/UI, system sans for body copy (Part D-1). The wordmark: Bodoni-first
   stack at 600, 1.5rem, 0.22em tracking, the 9 s gold-ramp shimmer (`fxshine` shape).
2. **Two-mode palette** — pale-rose LIGHT default (`#fdf2f6` bg, white panels, plum ink `#8e5566`)
   + true dark (`#1e1119`/`#291a24`), gold family `gold2/goldm/gold3` per mode, `--zcream` the
   never-recolored neutral, hairlines mixed from the mode's own bg.
3. **Glass panels** — w89 :625: `rgba` glass bg, 1px glass border, 22px radii, `blur(14px)
   saturate(1.2)`, the mode's shadow. No blue/orange drift — the golds stay the house golds.
4. **Team takeover** — the 32×3 stop palette (`ZPB_TEAM_COLORS`), `data-zpbteam` remap of the golds
   + hairline + a ≤3% panel whisper; `--zcream`/bg/panel/text NEVER remapped (the w50 law).
5. **Motion family** (the w89 keyframes census this sitting): `zpbBtnPulse` (every Draft button
   breathes 1.5 s) with the top-3 GRADUATION to the `zpbsheen` sweep (2.2 s, the W66 corrected
   glow), `zpbCardIn` (7px rise entries), `zpbRingPop`, `zpbFadeIO`/`zpbCutFade` (cinematic
   fades), `zpbEmberRise`, `zpbRaysSpin`/`zpbBeamIn` (atmosphere), `zpbSbRise`, `fxtoast`,
   `fxpop` — all under the reduced-motion kill (information never drops).
6. **The cinematics** — the welcome (`WELCOME` → `TO THE DRAFT`, skip on click, reduced-motion
   path) and the draft recap ("Play the season." → "Coach your team to the Super Bowl." → "Can you
   go 20-0?" — the last one centred, lingering ≥3 s, twice the others' hold). The `20-0?` line
   carries the gold shimmer everywhere it appears.
7. **Honesty chrome** — integers only (Wins/Priority one decimal), no white text, one shimmer
   rule per surface, explanations live in the Guide, no number the engine does not compute.

## 3 · What the shell ALREADY carries (VERIFIED at these bytes)

- `src/lib/assets/tokens-w89.css` is VARIANT L (live-w89): the two-mode palette, the inlined
  Cinzel/Cinzel Decorative faces (offline-safe — w89's own Google-Fonts link is NOT carried),
  the glass pair, the shadow pair, the `[data-zpbteam]` remap blocks (incl. the system-dark
  media-query trap fixed and lawed in N23), `--zcream` untouched.
- `src/lib/assets/shell.css`: the wordmark stack + shimmer, the `Can you go 20-0?` cygline with
  `.cp-shine`, the glass `.cp-panel`, the CORRECTED w89 glow (`zpbBtnPulse` on every Draft button,
  top-3 graduate to the sheen — the S15 fix of the S14 backwards scope), the takeover cross-fade
  (400 ms, reduced-motion instant), 390 px paddings, the reduced-motion kill laws.
- Batteries already enforce: S33 the glass-panel law (w89 :625), L23 the corrected glow,
  N17 the feed anatomy, N18 the 32-team palette + `.ub` law, W4 zero remote references,
  W8 the tint from the engine's TEAM_COLORS (contrast never degrades).

## 4 · The deltas — what w80-89 has that the shell still lacks (the merge's UI/UX work queue)

Ranked; each is a PLAN/IDEA filing, none built this sitting:

| # | Delta | Evidence (measured this sitting) | Merge action |
|---|---|---|---|
| D1 | **The welcome cinematic** (`WELCOME` → `TO THE DRAFT`, skip-on-click, reduced-motion path) — P-187, P0 Owner wording | present ×5 in w89; ABSENT from the shell (grep: 0 hits) | PLAN note `20261130-zai-PLAN-cinematic-states-settled-board.md` (the `data-cinematic` contract) + new note for the welcome timeline; timeline: WELCOME fades in/out slightly left of centre → TO THE DRAFT → only DRAFT lingers slightly right, equidistant from centre (P-187 verbatim) |
| D2 | **The draft-recap cinematic** ("Play the season." → "Coach your team to the Super Bowl." → "Can you go 20-0?", the pacing P-155 names) — P-155, P0 | present in w89; the shell's Complete screen has no sentence sequence | same PLAN note; the recap joins `Complete.svelte` behind `data-cinematic`; "Draft Complete" removed per P-155 |
| D3 | **Card-entry micro-motion** (`zpbCardIn` 7px rise, `zpbRingPop`) | in w89's cascade; the shell ships no entry animation on rows/cards | fold into the phone-card-deck PLAN (#2) — one entry animation, one ring-pop on the top-3 badge, both reduced-motion-safe |
| D4 | **Toast feedback** (`fxtoast` shape — bottom-centred, rise-and-hold) | in w89; the shell uses inline notices (`.cp-sharenotice`) only | the L31 toast-truth law already governs the one-click toast; give it the fxtoast shape (house token colours, no new hex) |
| D5 | **Atmosphere layer** (`zpbEmberRise`, `zpbRaysSpin`, `zpbBeamIn/Breathe`) | w89 carries them on celebration surfaces | OPTIONAL — Owner's call; if taken, ONE surface only (the 20-0? recap) to respect the one-shimmer rule; reduced-motion renders static |
| D6 | **Draft-card typography** (Cinzel Decorative names/positions/footer, bubbles under 85+ OVR only, "R1.31" format) — P-152, P0 | w89 board cards; the shell's `.cp-pcard` uses the sans body + gold numerals | fold into the draft-board polish item: names/positions in `--font-display`, position-group colours neutral, no white text anywhere |
| D7 | **The merge's NEW surfaces must be born in this look** (not retrofitted): the loader empty state + upload control + error lines (Wave-4 §3), the sync status lines (the Architect's `account-changed`/`off` states), the dataset provenance card, the witness chips | these surfaces DO NOT EXIST yet in the shell | the spec's §5 names the exact token/type/motion recipe per surface — the wave that builds them copies the recipe, never invents a second look |

## 5 · Recipe for every NEW merge surface (so the merge looks w89 from day one)

Common law for all new surfaces: tokens only (no new hex), `--font-display` for headings + the
glass panel wrapper, body copy in `--font-body`, one shimmer per surface max, integers only,
reduced-motion kills movement but never information, 390 px no-scroll measured.

- **Loader empty state** (`no-dataset`): glass panel, `--font-display` headline ("Bring your
  league" class — final wording in the Guide's voice), one upload control styled like
  `.cp-topbar-btn` (pill, gold border), the 6-column shape line in `.cp-sub`, `r.error.message`
  as wrapped text (never `{@html}`), the retry/remove affordances as quiet pills. NO `DATASET.md`
  or "creator" naming (the Architect's §3).
- **Dataset provenance card**: one `.cp-chipstat` chip — `Dataset · N players · sha <8> ·
  bundled|uploaded|missing` — hash from `dataVersion` (VM), `—` when absent; never a default
  count (PLAN #15).
- **Sync status lines** (post-Owner-ratification): the `account-changed` notice = the S14
  notice panel pair (`#2c2127/#f5e9dd` — the one deliberate dark-on-light exception, already
  lawed); `off` states render text, never a coloured dot without a witness (PLAN #11).
- **Witness/status chips**: `.cp-chipstat` family + `data-status-family`; UNKNOWN renders no
  colour and no number (PLAN #11).
- **Welcome/recap cinematics**: tokens + the w89 pacing (P-155: first two faster, the 20-0?
  hold ≥3 s ×2), `data-cinematic` contract (PLAN #12), keyboard `Skip intro`, reduced-motion
  reaches `done` with all three sentences present.

## 6 · Test plan (how each of the above becomes falsifiable, not vibes)

- One scene per new surface joins `scripts/side-by-side-s15.mjs`'s SCENES + the nonVacuity join
  (the fingerprint rules of PLAN #18: two identical fingerprints fail).
- The 390 px walk + viewport matrix gain the thumb-zone measurement (PLAN #20).
- Each honesty chip's falsifier: plant a self-certified badge → named law dies; plant a truncated
  diagnostic → the evidence-fidelity gate fails (PLAN #13).
- The audit receipt (`deliveries/receipts/uiux-w89-audit.json`) is re-run at every future reseal —
  the noScroll law measured, the signature computed-styles pinned.

## 7 · Boundaries (unchanged)

Engine pin `408410477` frozen; no protected-constant edit; no invented ratings/players; no white
text; no deploy/publish/cutover from this seat; the four rejected features stay rejected; sync
surfaces are plan-only until the Owner ratifies the behaviour list (V2 §8 item 3). Nothing in this
spec builds today — it is the look-book the merge builds from.
