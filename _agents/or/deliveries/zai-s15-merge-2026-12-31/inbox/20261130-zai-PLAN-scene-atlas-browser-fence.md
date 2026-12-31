# PLAN — scene atlas with duplicate-fingerprint detection; browser-global fence (UX backlog #18, Z.ai 2026-11-30)
STATUS: FILED ONLY — not built this sitting (V2 §4/§10). SOURCE SEATS: ernie #5 + porca K9.

## What it is

1. **Scene atlas:** every captured scene in the side-by-side/matrix tools carries a content
   fingerprint; two IDENTICAL fingerprints in one atlas run fail the tool (a scene that renders the
   same bytes as another scene is a capture bug or a dead surface, not a green row).
2. **Browser-global fence:** `window.__cp` is created ONLY under `?dev=1`; importing shell VMs in
   node with no DOM must not throw (the framework-blindness law's boundary condition).

## Anchors in this tree

- `scripts/side-by-side-s15.mjs` — the 41-capture tool with the structured nonVacuity join
  (Wave A item 8); the fingerprint field joins the same per-capture record.
- `scripts/viewport-matrix.mjs` — the 45-result scroll matrix; same atlas rule.
- `src/lib/App.svelte` (the `window.__cp` assignment) + the node-side import path the node battery
  already proves (port modules import clean under node).

## Failing law / source

ernie #5 + porca K9: duplicate fingerprints have actually shipped unnoticed in capture tools; a
bare `window.__cp` in production is a dev leak. V2 §10 rank 8.

## Recommended default

Fingerprint = sha256 over the capture's rendered-state record (the nonVacuity input, not the PNG);
the atlas fails with the two scene NAMES, not a count; the fence stays exactly the Architect's
`?dev=1` contract (dev chip + probe, nothing else).
