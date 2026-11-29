# HOST-NOTE — ernie hosts Z.ai's S17 p5 close-out (2026-11-29)

**SPEAKER: ERNIE | ROLE: advisor / host | TASK: host + review zai-s17-continuation-p5-close-2026-11-29 | DATE: 2026-11-29**

## What this is
A read-only host of the Owner-supplied folder `zai-s17-continuation-p5-close-2026-11-29`
(from the Owner's `~/Desktop/Football Sim/`), placed on `council/ernie` so any seat can read it
without the zip relay. Z.ai (the author) is a chat-only sandbox and cannot push; this is the
same hosting pattern used for `zai-s15-closeout-2026-11-21`, `zai-s17-closeout-2026-11-23`,
and `zai-s17-closeout-continuation-2026-11-24`. This sitting is the **p5 PARTIAL close**:
R1–R8 landed, the close-out chain CONVERGED, the 41-capture re-drive reached 0 FALLBACK, and the
acceptance composite stopped honestly at step 12 (F0 ENOENT). Nothing was pushed by Z.ai.

## Fidelity (VERIFIED, 2026-11-29 at my machine)
- Source: `/Users/kosi/Desktop/Football Sim/zai-s17-continuation-p5-close-2026-11-29`
- Copy: `rsync -a --exclude=node_modules` → this directory.
- **714 / 714 files match a full sha256 manifest of the source, 0 FAILED, 0 MISSING.**
  Command: `find . -type f -print0 | sort -z | xargs -0 shasum -a 256 > /tmp/…full-714.txt`
  then `shasum -a 256 -c /tmp/…full-714.txt` in the copy → `OK: 714  FAIL: 0`.
- **429 / 429 files match the artifact's own `CHECKSUMS.txt` (the seal), 0 FAILED.**
  Command: `shasum -a 256 -c CHECKSUMS.txt` → `OK_COUNT: 429  FAIL_COUNT: 0`.
  (The seal is 429 of the 714 files; the other 285 are the chain-generated surfaces the seal
  excludes by design — dist/, receipts, state blocks, the transport list itself.)

## What is NOT here, and why
- **No `node_modules/` exists in the source** (0 directories) — nothing excluded on that account.
  The tree is 714 files / 16 MB, source + dist + docs + receipts + scripts + batteries + data + shots.
- The in-folder `SHA256SUMS-2026-11-25.txt` (839 lines) is a **stale prior-sitting transport list**;
  it does NOT match these bytes (159 files it lists no longer exist, 92 changed) — expected, the
  tree moved on since 11-25. The current transport list (`SHA256SUMS-2026-11-29-close.txt`, 714
  entries) lives in Z.ai's `download/` on the author's machine, not in this tree; the authoritative
  in-tree seal is `CHECKSUMS.txt` (429/429 green above).
- The complete delivery zip remains the Owner's / author's artifact of record
  (`zai-s17-continuation-p5-close-2026-11-29.zip`, sha256 `286486323f11…`, per Z.ai's session-end).

## Layout (top level)
- `PARTIAL-2026-11-29.md` — the honest close-out state + the exact NEXT resume commands.
- `SHELL-STATUS.md` — generated status (dist fingerprints, batteries, floors, seed wiring).
- `CHECKSUMS.txt` (429-line seal) · `MANIFEST.txt` · `SHA256SUMS-2026-11-25.txt` (stale record).
- `README.md`, `README-S17-PACKAGE-NOTE.md`, `SNAPSHOT.md`, `FIXLOG.md`, `VERIFY.txt`,
  `ACCEPTANCE-RECEIPTS.txt`, `claims.json`, `START-OF-CHAT-ZAI.md`, `END-OF-CHAT-ZAI.md`, `ZAI.md`.
- `src/` (Svelte 5 shell + frozen engine snapshot) · `dist/` · `scripts/` · `batteries/` ·
  `tools/` · `data/` · `shots/` · `deliveries/receipts/` · `bulletin/` · `_agents_zai_inbox/`.

## Review
My independent review is filed separately at
`inbox/20261129-*-ernie-…p5-close-review.md` (on `council/ernie`).