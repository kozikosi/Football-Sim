# Contrast receipt — S16 (2026-12-31)

WCAG 2.1 ratios, measured by `node --import ./scripts/node-port-register.mjs scripts/contrast-receipt.mjs`. Thresholds: text **4.5:1**, large text 3:1, meaningful borders/outlines **3:1**. 616 pairs measured · **0 hole(s)**. A pair is "the colour the shell actually renders" — the token sheet's values through the same solver the page runs (`port/tokens.ts`).

## The fixes this sitting (the Owner's ruling 2026-12-30: "no failures in cloudflare launch ideally. Improve.")

| Pair | Before (S15) | After (S16) | How |
|---|---|---|---|
| light gold words on pale rose | #e6c67d · **1.51:1** | #8a5f18 (--gold-ink) · **5.15:1** | a text-gold token; gold2 stays the metal in every ramp |
| light gold words on white panel | #e6c67d · **1.65:1** | #8a5f18 · **5.63:1** | same |
| dark body ink on plum | #8e5566 · **3.17:1** | #d4a8b8 (--text) · **8.78:1** | the dark sheet now sets --text (w89 never did) |
| Ravens dark ink | below AA | **4.82:1** | ink.ts walks the pale form to 4.5:1 instead of stopping at a fixed 55% mix |
| Chargers light ink | below AA | **4.53:1** | same |
| Dolphins light ink | below AA | **4.66:1** | same |
| pill label on the ramp's darkest stop | #3a2a14 on #9a6b1f · **2.96:1** | #241708 on #ad7f2e · **4.87:1** | on-gold darkened; no label sits on gold3 any more |

## The 32 team takeovers — the solved accent as words

| Team | Mode | t1 (text) | on bg | on panel | active pill | team ink |
|---|---|---|---|---|---|---|
| Arizona Cardinals | light | #97233f | 7.31 | 7.99 | 5.77 | 21 |
| Arizona Cardinals | dark | #dd6e89 | 5.8 | 5.26 | 4.83 | 9.43 |
| Atlanta Falcons | light | #a71930 | 6.8 | 7.43 | 5.77 | 21 |
| Atlanta Falcons | dark | #e86278 | 5.61 | 5.09 | 4.8 | 7.2 |
| Baltimore Ravens | light | #241773 | 13.29 | 14.53 | 5.77 | 21 |
| Baltimore Ravens | dark | #9082e6 | 5.67 | 5.15 | 4.88 | 4.82 |
| Buffalo Bills | light | #0759e9 | 5.31 | 5.81 | 5.77 | 11.3 |
| Buffalo Bills | dark | #528ffa | 5.8 | 5.26 | 4.8 | 16.57 |
| Carolina Panthers | light | #006ca4 | 5.22 | 5.7 | 5.77 | 17.89 |
| Carolina Panthers | dark | #0099e9 | 5.86 | 5.31 | 4.76 | 9.08 |
| Chicago Bears | light | #4467a8 | 5.12 | 5.6 | 5.77 | 21 |
| Chicago Bears | dark | #7390c6 | 5.68 | 5.15 | 4.83 | 16.57 |
| Cincinnati Bengals | light | #bf3303 | 5.21 | 5.69 | 5.77 | 21 |
| Cincinnati Bengals | dark | #fb5a23 | 5.73 | 5.2 | 4.87 | 16.57 |
| Cleveland Browns | light | #806134 | 5.22 | 5.71 | 5.77 | 16.08 |
| Cleveland Browns | dark | #b68a4b | 5.85 | 5.31 | 4.68 | 16.57 |
| Dallas Cowboys | light | #003594 | 9.92 | 10.84 | 5.14 | 10.84 |
| Dallas Cowboys | dark | #4d8cff | 5.66 | 5.14 | 4.76 | 16.57 |
| Denver Broncos | light | #bf3303 | 5.21 | 5.69 | 5.77 | 16 |
| Denver Broncos | dark | #fb5a23 | 5.73 | 5.2 | 4.87 | 16.57 |
| Detroit Lions | light | #006ca7 | 5.19 | 5.67 | 4.96 | 21 |
| Detroit Lions | dark | #0099ec | 5.89 | 5.34 | 7.96 | 8.16 |
| Green Bay Packers | light | #2f7363 | 5.12 | 5.6 | 5.77 | 12.71 |
| Green Bay Packers | dark | #5abba5 | 7.91 | 7.17 | 4.65 | 16.57 |
| Houston Texans | light | #396d8b | 5.14 | 5.62 | 5.77 | 16.78 |
| Houston Texans | dark | #5696ba | 5.63 | 5.1 | 4.71 | 16.57 |
| Indianapolis Colts | light | #3b6590 | 5.57 | 6.09 | 5.77 | 13.77 |
| Indianapolis Colts | dark | #6693c1 | 5.66 | 5.13 | 4.81 | 16.57 |
| Jacksonville Jaguars | light | #0e1822 | 16.38 | 17.91 | 5.31 | 17.89 |
| Jacksonville Jaguars | dark | #6592c0 | 5.59 | 5.07 | 4.78 | 7.17 |
| Kansas City Chiefs | light | #ce1632 | 5.07 | 5.55 | 5.18 | 4.72 |
| Kansas City Chiefs | dark | #ee6176 | 5.75 | 5.21 | 7.96 | 16.57 |
| Las Vegas Raiders | light | #7b6832 | 4.97 | 5.43 | 5.77 | 21 |
| Las Vegas Raiders | dark | #c5b072 | 8.55 | 7.75 | 4.87 | 16.57 |
| Los Angeles Chargers | light | #006ca7 | 5.19 | 5.67 | 5.31 | 4.53 |
| Los Angeles Chargers | dark | #0099ec | 5.89 | 5.34 | 7.96 | 16.57 |
| Los Angeles Rams | light | #0758e9 | 5.36 | 5.86 | 5.77 | 10.84 |
| Los Angeles Rams | dark | #528efa | 5.75 | 5.21 | 4.8 | 16.57 |
| Miami Dolphins | light | #007178 | 5.29 | 5.78 | 5.15 | 4.66 |
| Miami Dolphins | dark | #00a4ae | 6.02 | 5.46 | 4.87 | 16.57 |
| Minnesota Vikings | light | #4f2683 | 9.91 | 10.84 | 4.98 | 10.84 |
| Minnesota Vikings | dark | #a77fda | 5.82 | 5.28 | 7.96 | 16.57 |
| New England Patriots | light | #3d6a94 | 5.21 | 5.69 | 5.77 | 16 |
| New England Patriots | dark | #6594c0 | 5.7 | 5.17 | 4.68 | 9.08 |
| New Orleans Saints | light | #7f6531 | 5.04 | 5.51 | 5.77 | 17.89 |
| New Orleans Saints | dark | #d3bc8d | 9.87 | 8.95 | 4.87 | 16.57 |
| NY Giants | light | #3e5998 | 6.22 | 6.8 | 5.77 | 14.68 |
| NY Giants | dark | #7990c8 | 5.77 | 5.24 | 4.87 | 7.2 |
| NY Jets | light | #30765e | 4.95 | 5.41 | 4.96 | 21 |
| NY Jets | dark | #61bf9f | 8.23 | 7.46 | 4.95 | 16.57 |
| Philadelphia Eagles | light | #316f78 | 5.23 | 5.71 | 5.77 | 21 |
| Philadelphia Eagles | dark | #459da8 | 5.78 | 5.24 | 4.87 | 7.2 |
| Pittsburgh Steelers | light | #875e00 | 5.29 | 5.78 | 5.77 | 17.89 |
| Pittsburgh Steelers | dark | #ffb612 | 10.4 | 9.43 | 4.87 | 16.57 |
| San Francisco 49ers | light | #aa0000 | 7.09 | 7.75 | 5.19 | 7.75 |
| San Francisco 49ers | dark | #ff5353 | 5.75 | 5.22 | 6.68 | 16.57 |
| Seattle Seahawks | light | #376187 | 5.96 | 6.52 | 5.77 | 16 |
| Seattle Seahawks | dark | #6293bf | 5.61 | 5.08 | 4.84 | 7.2 |
| Tampa Bay Buccaneers | light | #d50a0a | 4.95 | 5.42 | 5.77 | 13.09 |
| Tampa Bay Buccaneers | dark | #f75a5a | 5.71 | 5.18 | 4.85 | 6.3 |
| Tennessee Titans | light | #246cb5 | 4.94 | 5.4 | 5.77 | 15.79 |
| Tennessee Titans | dark | #4b92db | 5.6 | 5.08 | 4.68 | 5.08 |
| Washington Commanders | light | #ad4747 | 5.1 | 5.57 | 5.77 | 13.59 |
| Washington Commanders | dark | #c87979 | 5.63 | 5.1 | 4.81 | 16.57 |

## Token pairs (default palette)

| Group | Pair | Ratio | Need | |
|---|---|---|---|---|
| tokens | light --gold-ink on --bg | 5.15 | 4.5 | PASS |
| tokens | light --gold-ink on --panel | 5.63 | 4.5 | PASS |
| tokens | light --gold-ink on --panel2 | 4.81 | 4.5 | PASS |
| tokens | light --gold-ink on --glass over --bg | 5.44 | 4.5 | PASS |
| tokens | light --text on --bg | 5.27 | 4.5 | PASS |
| tokens | light --text on --panel | 5.77 | 4.5 | PASS |
| tokens | light --text on --panel2 | 4.93 | 4.5 | PASS |
| tokens | light --sub on --bg | 5.61 | 4.5 | PASS |
| tokens | light --sub on --panel | 6.13 | 4.5 | PASS |
| tokens | light --zcream on --bg | 9.76 | 4.5 | PASS |
| tokens | light --zcream on --panel | 10.67 | 4.5 | PASS |
| tokens | light --on-gold on --goldm (the active pill / hero ramp's darkest stop) | 4.87 | 4.5 | PASS |
| tokens | light --on-gold on --gold2 | 10.61 | 4.5 | PASS |
| tokens | light --on-gold on the HOUSE metal --house-goldm (the elite OVR bubble, never remapped) | 4.87 | 4.5 | PASS |
| tokens | light focus outline --gold-ink on --panel (non-text) | 5.63 | 3 | PASS |
| tokens | light megame border --gold-ink on --panel (non-text) | 5.63 | 3 | PASS |
| tokens | light --good #2c6e45 as text on --panel | 6.13 | 4.5 | PASS |
| tokens | light --good as text on --bg | 5.61 | 4.5 | PASS |
| tokens | light --bad #a8443a as text on --panel | 5.91 | 4.5 | PASS |
| tokens | light --bad as text on --bg | 5.41 | 4.5 | PASS |
| tokens | dark --gold-ink on --bg | 11.3 | 4.5 | PASS |
| tokens | dark --gold-ink on --panel | 10.25 | 4.5 | PASS |
| tokens | dark --gold-ink on --panel2 | 9.31 | 4.5 | PASS |
| tokens | dark --gold-ink on --glass over --bg | 10.74 | 4.5 | PASS |
| tokens | dark --text on --bg | 8.78 | 4.5 | PASS |
| tokens | dark --text on --panel | 7.96 | 4.5 | PASS |
| tokens | dark --text on --panel2 | 7.23 | 4.5 | PASS |
| tokens | dark --sub on --bg | 7.7 | 4.5 | PASS |
| tokens | dark --sub on --panel | 6.98 | 4.5 | PASS |
| tokens | dark --zcream on --bg | 14.94 | 4.5 | PASS |
| tokens | dark --zcream on --panel | 13.54 | 4.5 | PASS |
| tokens | dark --on-gold on --goldm (the active pill / hero ramp's darkest stop) | 7.22 | 4.5 | PASS |
| tokens | dark --on-gold on --gold2 | 11.66 | 4.5 | PASS |
| tokens | dark --on-gold on the HOUSE metal --house-goldm (the elite OVR bubble, never remapped) | 7.22 | 4.5 | PASS |
| tokens | dark focus outline --gold-ink on --panel (non-text) | 10.25 | 3 | PASS |
| tokens | dark megame border --gold-ink on --panel (non-text) | 10.25 | 3 | PASS |
| tokens | dark --good #6cc08a as text on --panel | 7.53 | 4.5 | PASS |
| tokens | dark --good as text on --bg | 8.3 | 4.5 | PASS |
| tokens | dark --bad #f58a7c as text on --panel | 6.95 | 4.5 | PASS |
| tokens | dark --bad as text on --bg | 7.66 | 4.5 | PASS |
