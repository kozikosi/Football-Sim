```
GENERATED (deterministic — state over ACCEPTANCE-RECEIPTS.txt 3494410fccabe550…) — do not edit (node tools/shell-status.mjs)

## the pin
- engine snapshot: 408410477 (read from SNAPSHOT.md — the contract of record)

## dist (the shipped bytes)
- dist/account/account.css — 8027 B — sha256 c0a7349dcb03f0cf…
- dist/account/account.js — 9696 B — sha256 e9a841fc07d6d009…
- dist/account/index.html — 5022 B — sha256 13b9c94cfe65c794…
- dist/assets/index-BfbB-zAJ.css — 179473 B — sha256 abe45fbff193937e…
- dist/assets/index-GBkCICAA.js — 299955 B — sha256 5ec59f7a758f2d8c…
- dist/fonts/cinzel-decorative.woff2 — 15488 B — sha256 0826d61da654ac98…
- dist/fonts/cinzel.woff2 — 25904 B — sha256 09941fb1c169c38f…
- dist/index.html — 648 B — sha256 66c27f1588fe7fd8…
- dist/single.html — 479978 B — sha256 1d1e856a61651983…

## batteries
- node battery (live): ℹ tests 38 · ℹ pass 38 · ℹ fail 0
- contrast guardrail (live): == CONTRAST GUARDRAIL · 2 pass · 0 fail · AA 4.5:1 text / 3:1 borders · 0 team hole(s), 0 token hole(s) ==
- acceptance run: the acceptance run of record is COMPLETE (ACCEPTANCE-RECEIPTS.txt — every step exit 0; the browser batteries ran inside it)
- acceptance-covers-this-tree: the acceptance receipt is COMPLETE at tree ed29cb38349e5214…; current tree c9fdd8b3bb5a6091… — the acceptance dist fingerprint IS covered (the close-out chain's regenerations postdate the run; a Wave-A-style acceptance cannot certify bytes it never hashed)
- acceptance receipt sha256 (acceptanceSha): 3494410fccabe5503ba035fc15090c5b647cf287e970a4e6c110fd253a8274b9 — receipt-attestation.json records it; claims acceptance-attestation + freshness.json verify the match
- visual battery: last receipt 18/18 (fail 0) at seeds a3f2, k1x9 — content FRESH (the receipt's dist fingerprint matches the shipped dist/)
- slot battery (P-317): last receipt 28/28 (fail 0) at seeds n/a — content FRESH (the receipt's dist fingerprint matches the shipped dist/)

## the ring retirement (S15) and the floors
- 6 ring-era law subjects RETIRED with the ring, by name: L13 (the top-three ring), L16 (the ringed-row qualifier), L21 (the quick leg of the Tab walk), L23 (the backwards ring-only glow), L24 (the ring oracle), L25 (the ring explanation) — reasons per law in deliverables/RING-LAW-RETIREMENT-2026-11-21.md; L17/L18/L19/L20/L22 are KEPT (their subjects — undo/expand, the double-activation guard, the staged disarm, the announced values, the staged-confirm guard — are not ring-bound); every surviving outcome carries a law
- floor is (GENERATED from this run + the receipts on record): node battery 38/38 (live) · contrast 2/2 (live) · engine 430/430 (the acceptance receipt of record) · falsifiers ALL DIE (the acceptance receipt of record) · visual 18/18 (receipt content-FRESH) · slot 28/28 (receipt content-FRESH) · waveb 12/12 (receipt) · offline tent NOT verified against this dist — re-run npm run battery:offline · board 24/24 (the acceptance receipt of record) · shell 57/57 (the acceptance receipt of record) · slice 29/29 · 10 skip (the acceptance receipt of record)

## the seed wiring (T3)
- src/App.svelte:28: import { parseSeedCode, randomSeed, seedToCode, writeSeedToUrl } from './lib/port/seedCode.ts';
- src/App.svelte:99: let seed = $state(777);
- src/App.svelte:207: function parseSeed(): number {
- src/App.svelte:208: return parseSeedCode(new URLSearchParams(location.search).get('seed') || '') ?? randomSeed();
- src/App.svelte:215: // (parseSeed still reads the URL first; nothing is weakened).
- src/App.svelte:234: seed = parseSeed();

## aria attributes
- source (.svelte, 31 files): 66 aria-* attributes
- dist bundle: 65 aria-* occurrences (assets/index-GBkCICAA.js)

## the top-three treatment at a fixed seed (a3f2 · 1180×900, measured headless)
- top-three rows at pick 1: nfl-p00061, nfl-p00071, nfl-p00002, nfl-p00081 (4 rows — >3 only on an order tie, C′1's rule)
- seed code displayed in the footer: b36:a3f2
```
