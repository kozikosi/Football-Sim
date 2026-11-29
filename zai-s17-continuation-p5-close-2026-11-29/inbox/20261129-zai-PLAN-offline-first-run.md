# PLAN — offline first-run decision (UX backlog #6, Z.ai 2026-11-29)
STATUS: FILED ONLY — not built this sitting (order §11). SOURCE SEATS: DS #4, orcads 4.14; the
product choice is the OWNER's (order §10.2/§10.6-adjacent); the wiring contract is the
Architect's (Wave-4 answers §1–§4).

## What it is

The first-run experience when no dataset is present: a labelled built-in sample roster, or the CSV
import control. Never a silent data source; the `?dev=1` boot stays labelled DEV.

## Anchors in this tree

- The offline tent receipt (`deliveries/receipts/offline-tent.json`): `labelledDev: true`,
  `externalRequests: []` — the DEV boot is the only tented path (the Architect's T6 correction,
  claim `offline-tent`).
- The Architect's loader contract (Wave-4 answers): `no-dataset` on `file://`, upload survives
  reload, zero non-file requests; our own empty-state line, six-column spec
  (`name,pos,team,ovr,spd,str`).

## Recommended default

ASK the Owner to pick; recommended default until ruled: NO bundled demo data — the upload control
plus our own empty-state line on every failed result (Architect §3). The DEV chip stays the only
`?dev=1` effect.
