# PLAN — dataset provenance card; self-certification ban (UX backlog #15, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEATS: ernie #1/#2.

## What it is

1. **Dataset provenance card** — one line where the dataset status lives:
   `Dataset · 1,921 players · sha e583aec0… · bundled` (or `uploaded`, or `missing`). The card is
   the single surface a player can check to know WHICH data is running; the hash is the loader's
   `dataVersion`, never a re-computed look-alike.
2. **Self-certification ban** — no "verified/live/measured" badge may be produced only from its own
   component state. Every badge names an EXTERNAL anchor it did not compute (a receipt hash, the
   seal, the loader's dataVersion).

## Anchors in this tree

- Wave 4's contract (the Architect's answers, `origin/architect/engine-and-seats:inbox/20261128-1739-…WAVE4-ANSWERS.md` §3-§4): the empty state, the upload control, `dataVersion = r.value.hash` — the card renders those VM values.
- `src/lib/App.svelte` — the boot/empty-state owner; `src/lib/port/numProvenance.ts` — the badge pattern to extend.
- `src/lib/components/SeamCard.svelte` — the existing byte-latched chip; the dataset card follows its UNKNOWN-on-mismatch shape.

## Failing law / source

ernie #1/#2: a component that attests itself is the tautology class the falsifiers kill in tests;
in the product it would be a green badge with no witness. V2 §10 rank 5.

## Recommended default

The card is VM-fed (`bundled` / `uploaded` / `missing` from the loader result, hash from
`dataVersion`); a missing dataset renders `Dataset · missing` + the upload line — never a default
count; no badge word without an external anchor.
