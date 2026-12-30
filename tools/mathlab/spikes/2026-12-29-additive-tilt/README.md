# Additive-tilt spike (29 Dec 2026). THROWAWAY: not product code. Builds on the 25 Nov pool-tilt spike.
Run from the repo root: `node --experimental-strip-types tools/mathlab/spikes/2026-12-29-additive-tilt/season.ts 1000 0.03 4242,9001,11,12,13,14 legacy,neutral,dial,nodial,onestep,onelog`
k = 0.85 and home edge 0.03 were chosen on league 777. Table below: 6 other leagues, 6000 games each. Targets are the 18 Nov tolerances.

| | margin SD (12.7-15.6) | one-score (44.5-52.5) | blowout (13.1-19.1) | home win (50.8-58.8) | pts/game |
|---|---|---|---|---|---|
| legacy | 11.64 | 53.9 | 9.3 | 55.8 | 46.2 |
| tilt with finishing dial | 13.83 | 42.8 | 13.8 | 53.1 | 47.3 |
| tilt, no finishing target | 14.16 | 40.7 | 15.1 | 54.0 | 48.3 |

- Dropping the finishing target (the near scoring dial) works; one-score games still miss.
- One-step linear solve: worst per-target miss 61-159%. Rejected; keep the exact solve (about 2 ms a game).
- Centred tilt (each target divided by its league mean), 45,000 games on leagues 4242, 9001, 11: margin SD 13.42, one-score 43.9, blowout 13.1, home 55.1, pts 46.2.
- Not finished: whether a 5-number logistic formula can stand in for simulated win chance on the draft board (`surrogate` argument; the check timed out; cache the solve per matchup first).
- No kicker, punter or returner effect in the no-finishing tilt. Those need their own tilts.
