# The measured frame budget (S16) — 2026-12-31

Measured by `node --import ./scripts/node-port-register.mjs scripts/frame-budget.mjs` on `assets/index-GBkCICAA.js`. **A receipt, not a law:** nothing here gates the build; the step fails only when a scene cannot be sampled.

**The convention.** Phone: 390×844 · 2× · touch · CPU 4× (the DevTools protocol throttle; Lighthouse's mid-range-phone convention). Desktop: 1280×800 · 1× · no throttle. Renderer: headless Chromium, software rasterisation (no GPU) — read the scenes against each other on one device. 16.7 ms is one 60 Hz frame; over 50 ms is a visible hitch.

## Frames under each scene

p50 / p95 / max frame interval in ms · frames over 50 ms · long tasks (over 50 ms) in the window.

| Scene | Phone (4× CPU, 390, 2×) | Desktop (no throttle, 1280, 1×) |
|---|---|---|
| board scrolling (the quiet baseline) | 16.7 / 16.8 / 33.4 · 0 · 0 | 16.7 / 16.7 / 33.4 · 0 · 0 |
| the recap's atmosphere (sunburst, beam, 14 embers) | 16.7 / 16.7 / 16.8 · 0 · 0 | 16.7 / 16.7 / 16.8 · 0 · 0 |

## Cold boot to Team Select

| Device | Team Select on screen | DOMContentLoaded | load | long tasks | longest task |
|---|---|---|---|---|---|
| phone | 440 ms | 112 ms | 112 ms | 2 (209 ms) | 131 ms |
| desktop | 148 ms | 48 ms | 48 ms | 0 (0 ms) | 0 ms |

## One draft pick — the feedback, then the odds

- **phone**: 5 picks · the landed toast a median **1403 ms** after the click · the odds complete a median **9.7 s** after the click · the longest main-thread task in between **717 ms** (per pick: 1577/10418/717 · 507/525/402 · 1403/9701/643 · 532/557/447 · 1432/9968/660)
- **desktop**: 5 picks · the landed toast a median **155 ms** after the click · the odds complete a median **0.2 s** after the click · the longest main-thread task in between **188 ms** (per pick: 418/2730/188 · 155/158/104 · 369/2522/171 · 127/130/96 · 5/7/0)

## Reading it

- The gone-odds replays are the shell's own cost after every pick (30 replays of the picks between the user's turns). Before this sitting they ran as ONE task — measured 2,518 ms here, about 9.5 s at 4× CPU throttle — and the landed pick could not paint until they were over. They now run in batches with the same numbers (port/goneOddsBatched.ts); the receipt shows the longest task that remains and the time the board takes to finish its odds.
- On the throttled phone the atmosphere's median frame is **16.7 ms** against **16.7 ms** for the quiet board scrolling; its p95 is **16.7 ms** against **16.8 ms**. Frames over 50 ms: **0** in the atmosphere window against **0** on the board.
- Software rasterisation charges every pixel the embers and the sunburst repaint to the CPU; a phone GPU composites transform and opacity for free, so this is the pessimistic end of the range. What the receipt rules out is a main-thread stall: the atmosphere adds **0** long tasks over the board's **0** in a window of the same length.
- Every scene was sampled on both devices (no holes).
