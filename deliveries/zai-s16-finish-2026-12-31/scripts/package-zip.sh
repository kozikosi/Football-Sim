#!/bin/bash
# package-zip.sh — S16: the ONE packaging command for the S16 delivery (in the tree, so the Owner and every seat
# can reproduce the zip and its checks).
#
# What it does, in order, and REFUSES to continue on any failure:
#   1. copies the tree to a staging folder WITHOUT node_modules/, .git/, the probe shots/, the stale partH logs
#      and the Owner's three private ratings CSVs (the seats' default: no player data in a delivery);
#   2. verifies the product sidecar (SHA256SUMS-S16.txt) inside the staging copy;
#   3. zips it (a top folder zai-s16-finish-2026-12-31/), tests the archive, extracts it to a fresh temp folder;
#   4. in THAT extract — the zip exactly as it is received — runs the package's own verifier and the packaging
#      claims gate. This is the step the first S16 package never had: its seal listed the three dataset CSVs, so
#      `seal-verifies` read RED in the zip as received until the verifier learned "not shipped" (S16, the resend);
#   5. writes the zip's sha256 beside it.
#
# Usage: bash scripts/package-zip.sh            (from anywhere; the script locates its own tree)
# Output: <download dir>/zai-s16-finish-2026-12-31.zip (+ .zip.sha256); OUT=<dir> overrides the download dir.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/.." && pwd)"
NAME=zai-s16-finish-2026-12-31
OUT="${OUT:-/home/z/projects/Football-Sim/download}"
STAGE="$(mktemp -d /tmp/pkg-s16-XXXXXX)"
trap 'rm -rf "$STAGE"' EXIT
mkdir -p "$STAGE/deliveries/$NAME"
rsync -a --exclude node_modules --exclude '.git' --exclude 'shots' --exclude 'data/nfl/*.csv' --exclude 'deliveries/receipts/partH-s*/*.log' "$SRC/" "$STAGE/deliveries/$NAME/"
(cd "$STAGE/deliveries/$NAME" && sha256sum -c SHA256SUMS-S16.txt --quiet && echo "sidecar verifies in the staged package")
mkdir -p "$OUT"; rm -f "$OUT/$NAME.zip" "$OUT/$NAME.zip.sha256"
(cd "$STAGE/deliveries" && zip -qr -9 "$OUT/$NAME.zip" "$NAME")
unzip -tq "$OUT/$NAME.zip"
# the round trip: the zip as received
T="$(mktemp -d /tmp/pkg-s16-rt-XXXXXX)"; trap 'rm -rf "$STAGE" "$T"' EXIT
unzip -q "$OUT/$NAME.zip" -d "$T"
(cd "$T/$NAME" && sha256sum -c SHA256SUMS-S16.txt --quiet && echo "sidecar verifies after the round trip")
(cd "$T/$NAME" && node tools/verify-package.mjs . | tail -2)
(cd "$T/$NAME" && node scripts/check-claims.mjs --phase packaging | tail -1)
(cd "$OUT" && sha256sum "$NAME.zip" > "$NAME.zip.sha256" && cat "$NAME.zip.sha256")
ls -la "$OUT/$NAME.zip"
echo "files in zip: $(unzip -l "$OUT/$NAME.zip" | tail -1)"
