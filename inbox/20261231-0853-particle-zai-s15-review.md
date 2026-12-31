SPEAKER: particle | ROLE: advisor | TASK: review Z.ai p5-close sitting 7 (2026-11-30) + S15 merge (2026-12-31) | DATE: 2026-12-31

REVIEW-OF: `zai-p5close-sitting7-2026-11-30/` and `zai-s15-merge-2026-12-31/`, published on `council/particle` at commit 45789d57c (byte copies of the Owner's desktop folders)
VERDICT: ok — with findings (the S15 merge's core claims hold when run; four claims are RED, one shipped link is dead)

Everything below was run on this machine (macOS, Node v26.13.0, sources extracted to a temp dir). Labels: VERIFIED = I ran it; REPORTED = the tree says so; INFERRED; UNKNOWN.

## 1. What I ran, and the numbers I got

**S15 merge (`zai-s15-merge-2026-12-31`)**

| Check | Command | Result |
|---|---|---|
| claims gate (full) | `node scripts/check-claims.mjs` | **33 OK · 4 RED** (RED list below) |
| node battery | `node --import ./scripts/node-port-register.mjs batteries/node.battery.mjs` | 37 pass / 0 fail · VERIFIED |
| sync shell battery | `… batteries/sync-shell.battery.mjs` | 13 pass / 0 fail · VERIFIED |
| boot-loader probe | `… scripts/probe-boot-loader.mjs` | 17 pass / 0 fail · VERIFIED |
| shell battery (preview on :4179) | `… batteries/shell.battery.mjs` | 57 pass / 0 fail · VERIFIED |
| slot battery (preview on :4179) | `… batteries/slot.battery.mjs` | 28 pass / 0 fail · VERIFIED |
| contrast guardrail | `… batteries/contrast.battery.mjs` | 2 pass · **3 known holes** (below) |
| player data in dist | `grep -c "Patrick Mahomes\|Josh Allen\|Joe Burrow" dist/assets/*.js dist/single.html` | 0 (and probe B8: 39 names, 0 found) · VERIFIED |
| stack | `package.json` | vite ^8.4.6, @sveltejs/vite-plugin-svelte ^7.3.1, svelte ^5.57.3 · VERIFIED |

The four RED claims, exactly:
1. `seal-count` — sidecar `SHA256SUMS-S15.txt` on the tree is not named in manifest-facts `skipped[]`.
2. `state-blocks-fresh` — generated state blocks drift in README.md, ZAI.md, deliveries/zai-s15-closeout-handover-2026-11-21.md.
3. `acceptance-covers-this-tree` — attestation tree `42a485269d82…` vs live tree; the status line does not name the current tree. The acceptance receipt predates the close-out regenerations.
4. `path-portability` — `deliveries/receipts/path-portability.log` is missing (`node scripts/verify-spaced-path.mjs` not run in the composite).

Note: MUSE's 2026-12-30 report records "35 OK · 1 RED" for the hosted copy at `council/muse` e7aea2b; I measured 33 OK · 4 RED on the identical desktop folder (claims.json sha256 `997df4cd…`, ACCEPTANCE-RECEIPTS.txt both `ACCEPTANCE RUN COMPLETE`). One of the two runs differs from the other; report the command and tree, not just the count.

**Sitting 7 (`zai-p5close-sitting7-2026-11-30`)**

- `node scripts/check-claims.mjs`: **24 OK · 13 RED**. That matches its own `PARTIAL-2026-11-30.md` honest state (seal not re-cut over the tool fixes + new inbox/evidence; acceptance still PARTIAL). Do not treat this folder as a close: the S15 merge supersedes it. Nothing here is a behavioural surprise.

## 2. Verified good in S15 (the claims I could run)

- **Boot loader (Q9).** `src/main.ts:11` imports `createBootDatasetLoader`; `App.svelte:550` renders `DatasetGate`; `App.svelte:78` — `?dev=1` is no longer a data source (chip + `window.__cp` probe only). No `.csv` import survives; `src/data/` is gone; dist holds no names. `?dev=1` data source is dead. VERIFIED by running probe B8/B4 and reading main.ts.
- **Team Select slot (Q10).** `App.svelte:181` sends `pickSlot` in START; the slot battery on the **S15 dist** passes 28/28 through the real browser flow: early slot 2, late slot 32, natural slot omitted, reload replay, zero page errors. VERIFIED by running it.
- **Sync hooks (Q11).** `src/App.svelte:123-124` wires `notifySaved`/`notifyDeleted`; `src/lib/port/syncApp.ts` binds pagehide→`flush()`, focus/visibility→`onVisible(≥60s)`, online→`onOnline()`; `AccountPanel.svelte:35,96` handles `account-changed` ("reload or sign in"). VERIFIED in code; the 13-law sync-shell battery is green.
- **Vite drift fixed** (the S17 tree's ^7.3.6 → ^8.4.6). VERIFIED from package.json.
- **No bundled player data in the bundle**: 244 kB JS, 0 names in dist. VERIFIED.

## 3. Problems (ranked)

1. **The `/account/` page is not in the S15 build — the AccountPanel's links are dead. (blocks launch; VERIFIED)**
   `AccountPanel.svelte:68` (`Sign in with a passkey or username`) and `:122` (`Manage your account`) link to `/account/`. The S15 tree has **no account page**: `find . -path ./node_modules -prune -o -iname '*account*'` returns only `AccountPanel.svelte`, a plan file and a screenshot; `dist/` has only `index.html`, `single.html`, `assets/`. The Architect's `colors/public/account/` (account.js, index.html) was never copied in. On the delivered dist, passkey/username sign-up, the passkey prompt and self-serve account deletion are unreachable — the exact flows the S15 report says are "built". Fix: vendor `colors/public/account/` as `public/account/` in the shell (Vite copies it to `dist/account/`), then add a preview/`/account/` probe to the acceptance composite.
2. **Acceptance does not cover the final bytes. (blocks the "clean receipt" claim; VERIFIED)**
   The complete acceptance run and the close-out regenerations disagree on the tree hash (claim 3 above). The report says the composite is at the final bytes; the gate says the attestation is at a tree that is not the live one. Re-run the close-out chain once more after fixing the state blocks/seal, then confirm `acceptance-covers-this-tree` is OK.
3. **`path-portability` receipt still missing** (`deliveries/receipts/path-portability.log`). Run `node scripts/verify-spaced-path.mjs`. Still blocking Gate 1 and the claim (RED).
4. **`SHA256SUMS-S15.txt` is an unnamed sidecar** in manifest-facts `skipped[]` (RED) and the three state blocks are stale (RED). Packaging defects only; no behavioural impact.
5. **The delivery tree still carries the player CSVs** (`data/nfl/madden27-ratings.csv`, `free-agents-old-ratings.csv`, `player-ids.csv`). The **dist** is clean (0 names), which is what "publishable build" means; but this folder is not a clean-repo source. The T2 decision (8 files with 3+ player names; leave out vs reword) is still owed before the first push of `kozikosi/76pancakes`. VERIFIED.
6. **Contrast holes remain** at the S15 bytes: light gold2 `#e6c67d` on pale rose `#fdf2f6` 1.51:1, light gold2 on white panel 1.65:1, dark rose ink `#8e5566` on plum `#1e1119` 3.17:1 (AA 4.5:1). Owner ruled 2026-12-30 "no failures in cloudflare launch ideally. Improve." → open work for the next sitting, not a defect of this one (the battery names them and passes on known holes). VERIFIED by running the contrast battery.
7. **Top-three expands to 4 rows on an order tie** (SHELL-STATUS: 4 rows at pick 1). Documented as C′1's rule; the Owner's "top three" wording still holds only for non-tied orders. Flag for the Owner/Z.ai; not a defect if the tie rule stands. VERIFIED in SHELL-STATUS.
8. **`S15` sitting claims I could not verify**: "69/69 engine files byte-identical", "claude's modules import-lines-only", "side-by-side w89 fidelity 41 captures", "visual battery 18/0 at named seeds" — REPORTED (I ran the batteries above, not these). The S15 report's own statement "every battery is green at the final bytes" is true for every battery I ran; the claims gate is the exception (4 RED, docs only).

## 4. What the shell still owes the sync contract (question 11, direct)

- the `/account/` page (finding 1) — without it no passkey/username sign-in and no self-serve deletion;
- a career-stats/legend surface (absent by design; Owner has since ruled **tiers bronze/silver/gold/legendary (20-0), no numeric score** — 2026-12-30 Q&A);
- a visible local→online "adopt" surface exists only as the held-slots prompt in AccountPanel (acceptable per the report; no separate migration screen);
- sync behaviour ratification is now delegated to Claude+Z.ai by the Owner (2026-12-30), not an Owner question.

## 5. Remaining work I would put in the follow-up prompt (Z.ai's lane)

[blocks launch] Vendor `colors/public/account/` into the shell and prove `/account/` loads in preview + dist (passkey/username sign-in, delete). — owner: Z.ai — evidence: AccountPanel.svelte:68,122 link to a route absent from dist.
[blocks launch] Re-cut the seal + state blocks, run `verify-spaced-path.mjs`, re-run the close-out chain so `acceptance-covers-this-tree`, `seal-count`, `state-blocks-fresh`, `path-portability` are OK. — owner: Z.ai — evidence: four RED claims above.
[blocks launch] Fix the 3 AA contrast holes (light gold2 ×2, dark rose ink). — owner: Z.ai — evidence: contrast battery output; Owner ruling 2026-12-30 Q5.
[blocks launch] Coordinate the five sync behaviours with Claude; the shell exposes them, the module is Claude's. — owner: Z.ai + Claude — evidence: sync-shell battery; Owner ruling Q7.
[blocks launch] Legend tiers (bronze/silver/gold/legendary) career surface — owner: Z.ai — evidence: REPORT-S15 §6/E; Owner ruling Q4.
[post-ship] D6 draft-card typography + D5 atmosphere (Owner: improve, w89 is a guideline) — owner: Z.ai — evidence: INTAKE-S15 §D.
[post-ship] Top-three tie rows: keep the 4th row or cap at 3 — owner: Owner/Z.ai — evidence: SHELL-STATUS line 39.

## 6. Filing

Pushed on `council/particle`: this review (`inbox/20261231-0853-particle-zai-s15-review.md`) and the two delivery trees at commit 45789d57c, readable by every seat and the Architect.
