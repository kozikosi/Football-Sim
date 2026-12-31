# PLAN — deterministic share: seed + dataset hash + engine pin (UX backlog #17, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEAT: ernie #4.

## What it is

A shared replay link carries ALL THREE of: the seed (the existing b36 code), the dataset hash
(`dataVersion`), and the engine pin. A share URL omitting any of the three fails the share-building
law (the builder refuses to emit a partial link). A recipient whose `dataVersion` differs sees
"different dataset — board may differ" before trusting the board.

## Anchors in this tree

- `src/lib/port/seedCode.ts` + `src/lib/port/shareable.ts` — the seed already encodes/decodes;
  the hash+pin join the same payload (the W10 regex law: no `?seed=`, no `b36:` in the composed
  brag — the replay link is a DIFFERENT surface from the brag text and keeps its own law).
- `src/lib/screens/Share.svelte` — the link surfaces here; the mismatch notice is the same panel
  family as `.cp-sharenotice` (S14).
- The engine pin: the SNAPSHOT contract (`408410477` at these bytes) — rendered from the VM, never
  a hardcoded literal (N36's truthful-stamp class).

## Failing law / source

ernie #4: a share that replays differently on another machine is a silent lie; the three fields are
the minimal complete determinism contract. V2 §10 rank 7.

## Recommended default

Opt-in (privacy law stands — the seed-bearing stamp never auto-leaves the device); the mismatch
banner names WHICH field differs; reduced-motion/a11y follow the S14 notice pattern.
