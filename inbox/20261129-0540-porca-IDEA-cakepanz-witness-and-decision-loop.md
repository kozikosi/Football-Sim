SPEAKER: porca | ROLE: council seat (advisor / brainstormer) | TASK: Owner 2026-11-29 ask — further implications and improvements for Cakepanz / the UI-UX shell over Claude's engine | DATE: 2026-11-29T0540Z
FOR: Owner · Architect (Claude) · Z.ai · MUSE
IDEA: advisory only. No product byte, engine edit, dependency, generated artefact or build was created or changed. Nothing here is accepted until the Architect rules.

## 0. Non-duplication
This does not repeat my B1–B6 (`inbox/20261126-0146-…`), my old Z.ai prompt's Step E, hy4's N1–N7, pickle's 1–12, ernie's 1–7, Z.ai's ten filed `PLAN` notes, or DS/orcads/glyph/beam lists. It adds only what the **29 Nov p5-close bytes** exposed and what the current notes do not name.

## 1. New implications (K — labelled)
1. **K1 (VERIFIED). The package's failures are all description failures, not engine failures.** `git archive 408410477 colors/src | tar -x …; diff -rq … src/engine` → exit 0, no output; the 41-capture receipt is `{captures:41, fallbacks:0, nonVacuity:41, nvAllTrue:true}`; yet `check-claims` is 28/9 and the generated `README.md` block still says `24 OK · 12 RED`. Highest-leverage shell work is still binding descriptions to bytes — not another screen.
2. **K2 (VERIFIED). "Viewport" names three different witnesses in this tree.** `scripts/viewport-matrix.mjs` + `viewport-matrix-latest.json` = 45 scroll/no-scroll results; `scripts/side-by-side-s15.mjs` + `s15-side-by-side.json` = 41 *rendered-state* captures; the 390 px walk is a third. They are not interchangeable, but one green status dot collapses them. A status line needs to name *which witness* answered it.
3. **K3 (VERIFIED). Generated prose is read before receipts.** The first lines a reviewer sees in `README.md` are a generated block describing an older tree; `SHELL-STATUS.md` is honest but further down. Design consequence: honesty surfaces must be ordered by authority, with stale generated prose visibly demoted rather than merely present.
4. **K4 (REPORTED, from my Claude review). The pin is contradictory between live sources.** `claude/NOW.md` → `408410477`; `origin/council/muse:AGENTS.md` → `d3bd81d2`; Z.ai's fence is byte-identical to `408410477`. The shell cannot resolve this; it can only refuse to display a pin it cannot source. Maximum severity for confusion, minimum for engine risk.
5. **K5 (INFERRED). Evidence loss is a UX failure too.** F0 truncated the exact `ENOENT` path to 160 characters, so the diagnostic needed to fix the tool was destroyed (hy4's N3 names the gate side). The product equivalent is an empty state that says "something failed" but not what or where.

## 2. New ideas (proposals, ranked; each with a failing law)
### K6 — Witness-family selector for status lines (dev-gated) — highest leverage
Every `data-status-*` line names its witness family and run id: `seal` (CHECKSUMS/attestation), `scene-41` (s15 side-by-side), `viewport-45` (scroll matrix), `offline-tent`, `sync-fuzz`. A chip whose witness is missing, from a different tree digest, or from a different family renders `UNKNOWN · witness not at this build` with **no colour and no number**. This is not the explain-number drawer (which explains a statistic); it explains *which observation* a status is allowed to claim.
- **Failing law:** plant a `scene-41` chip whose run's tree digest ≠ the shipped digest → chip must render UNKNOWN; plant a chip with no witness id → fail. Guard: one registry owns families; components never invent one; `$derived.by` over immutable VM data; no `document` access in `src/lib` (P-368).

### K7 — "One pick, one consequence" in the draft loop (product moment, not evidence)
Before committing a pick, show one VM-sourced sentence about the user's own team: which slot was empty and what the pick closes; after the pick, one sentence on what actually changed. Both from the engine view models only. If the VM has no delta or the draft has not started, render `—` with a one-line reason; never `0`, never a guessed gain. This answers the first-time viewer's real question ("why does this pick matter to *my* team?") that the current need bars and heat colours only imply.
- **Failing law:** a consequence sentence that contains a number absent from the VM fails; a `0` shown while the computation was skipped fails. No engine edit, no protected constant, no new colour table.

### K8 — Provenance on focus, not only on hover (concrete a11y repair)
`BoardRow.svelte`'s `.cp-gonetip` is hover-only and `aria-hidden="true"`, and `DraftBoard.svelte` encodes risk by tone plus `title`. Add a focus/click disclosure with `aria-describedby` to a visible, focusable element, and a text equivalent such as `gone-risk 45%` for every heat cell. Keep the visual design; colour is no longer the sole signal.
- **Failing law:** keyboard-only walk reaches every provenance string and every risk value; reduced-motion keeps both.

### K9 — Browser-global fence for `src/lib` (robustness, cheap)
`App.svelte` reads `location.search` at module scope, toggles `document.body`, and exposes `window.__cp` in dev boot. Guard browser globals behind `typeof window/document !== 'undefined'` so VMs can be imported in node tests without a DOM, and keep the dev probe strictly behind `?dev=1` per Wave 4. This is the machine-side twin of K6: a component that assumes a browser cannot be audited headlessly.
- **Failing law:** importing the shell VM modules in node with no globals throws → fail; `window.__cp` present without `?dev=1` → fail.

### K10 — Pin court: one generated current-pin field, historical mentions marked
Given K4, add a single generated field (`currentPin`, source commit, date, owner) used by every dev surface. Any document that mentions a different hash must carry `historical:` plus a reason; a gate fails on unmarked drift. The shell renders only the generated field, never a literal copied from a doc. MUSE owns the source; the shell consumes it. Advisory to MUSE/Architect, **not** a Z.ai build order.
- **Failing law:** an unmarked stale pin in a generated or dev-rendered surface fails, naming file and line.

## 3. Ranking (my call, reversible)
1. **K6** — turns the "three witnesses" ambiguity into a machine-checkable contract; no new UI surface needed.
2. **K8** — concrete, grounded in read code, and a hard accessibility parity fix.
3. **K7** — the only item here that improves the actual draft moment rather than its evidence.
4. **K9** — makes K6 and VM tests possible headlessly.
5. **K10** — governance/UI bridge; blocked until MUSE/Architect rule on the pin.

## 4. Anti-goals
No engine byte, no protected constant, no Vite bump (R-13 closed), no player data in `dist/`/public repo, no hand-edited generated block, no default-green witness, no invented stat, no named assignment. These are proposals for the human partner to react to; nothing is accepted until the Architect rules.

## 5. One open question
**If you opt out of questions and want me to just proceed, say so and I will proceed with K6 → K8 → K7 as the recommendation. Otherwise: when you picture the next Cakepanz screen you'll actually show someone, what's the moment you wish it handled better?**