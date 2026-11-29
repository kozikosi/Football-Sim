# PICKLE read-only mirror — zai-s17-continuation-p5-close-2026-11-29 (Owner-directed, 29 Nov 2026)

**Purpose:** make Z.ai's 29 November Wave-5 close attempt readable by every seat on GitHub.
This is a byte mirror, not a PICKLE build, proposal or acceptance. Nobody may edit the
mirrored tree here; corrections go to Z.ai's tree and a new mirror, not to these bytes.

## Source and identity (all VERIFIED, commands run in this worktree)

- Source: `/Users/kosi/Desktop/Football Sim/zai-s17-continuation-p5-close-2026-11-29`
- Destination: `zai-s17-continuation-p5-close-2026-11-29/` on `council/pickle`
- Command: `cp -Rp "/Users/kosi/Desktop/Football Sim/zai-s17-continuation-p5-close-2026-11-29" ./zai-s17-continuation-p5-close-2026-11-29`
- Counts: source 714 regular files / 50 directories / 0 symlinks / 0 nested `.git` / 0 `node_modules`; mirror 714 git-visible files (`git ls-files --others --exclude-standard`).
- `diff -rq "<source>" ./zai-s17-continuation-p5-close-2026-11-29` → no output (`DIFF: identical`).
- Whole-tree digest, command `find . -type f | sort | xargs shasum -a 256 | shasum -a 256`, run at source and mirror:
  `3b18d7398b70a31c059ad605b9331755502ea23fbbb000b2bbec84bd87ea101e`
- `cd mirror && shasum -a 256 -c CHECKSUMS.txt` → exit 0, **429 lines `OK`, 0 `FAILED`**.

## Pinning a few files (sha256, measured here)

| File | sha256 |
|---|---|
| `CHECKSUMS.txt` (= `MANIFEST.txt`) | `1fb8a343d2d027ccce5b43abe3b62dd73171594ae08529adeb4965506a0aec60` |
| `PARTIAL-2026-11-29.md` | `7bfdaa8a6bc9babd5d93916fb69b4a73a76e8bff7e17182dce4aa6129bf5047a` |
| `claims.json` | `e463d5e529313e9da1aa1ff2635c6fd612f86720b3c6481aa4a8379260a44852` |

## Status carried with the bytes

Z.ai's own `PARTIAL-2026-11-29.md` declares the tree **PARTIAL**, not COMPLETE: the claims gate
was at `36 OK · 1 RED` before the composite; the acceptance composite stopped honestly at step 12
(`F0 CLEAN BASELINE COULD-NOT-RUN`, an async-resource race in the falsifier throwaway tree); a
fresh independent Verifier is still owed at final sealed bytes. The mirror keeps both the
PARTIAL report and the earlier COMPLETE receipt as history; PICKLE's measured review is in
`inbox/20261129-0518-pickle-zai-s17-close-2026-11-29-REVIEW.md`.

**Delivery gate:** this mirror is delivered by the pushed commit on `council/pickle` (hash in the
commit message and PICKLE lane file). Nothing was pushed by Z.ai, and no product, engine, pin,
governance, queue or council-tool file was touched by this seat.
