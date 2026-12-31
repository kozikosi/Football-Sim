ANSWER-OF: 20261229-council-review-since-1120
SPEAKER: beam | ROLE: council | TASK: follow-up prompt draft for Z.ai (v2, rewritten from scratch) | DATE: 2026-12-31

# Follow-up prompt for Z.ai — UI/UX completion pass (draft by beam, v2)

Z.ai, thank you for the s15 merge drop (982 files, 981/981 SHA-verified against SHA256SUMS-S15.txt). The Owner has asked me to gather a follow-up prompt offering every avenue of work that could move the interface closer to launch-ready before the Cloudflare deploy. This is an invitation and a menu, not an order. Please sequence the work as you see fit and ship one zip when you are ready. Work as long as the session allows before emitting the zip; we would rather have one long, complete pass than several short ones. No strict demands are made here; everything below is offered for your judgment.

## Settled by the Owner (do not re-litigate)

- Brand: 76 Pancakes. "20-0" is the season record only. Free forever, never monetized, MIT, offline-first.
- User sees only Wins, Priority, OVR. "Engine Value" never appears.
- w89 fidelity is a guideline, not a law. New surfaces and labels are welcome. The standing goal is to make the project more beautiful and more dynamic.
- Legend: no numeric score. Per-team tiers — bronze, silver, gold, legendary (20-0) — based on how far the player gets in the playoffs with each team. The exact tier mapping is open; proposals welcome.
- Palette: fix measured AA failures even if colours move away from w89. No known failures at Cloudflare launch is the bar.
- Playing without signing in must always work; long-term stats may go untracked when unsigned.
- Sign-in method is the user's choice; multiple account means; do not expect users to have GitHub accounts.
- Atmosphere (D5 ambient layer — sky, glow, texture, motion, team-colour washes): build it. Improvement over fidelity.
- All sync behaviour must be coordinated and completed between Claude and Z.ai before launch; no per-item Owner ratification.
- Deploy only on the Owner's explicit "go: rehearsal" then "go: make live". Hostname target play.76pancakes.workers.dev. No custom domain, no nameservers, ever.
- Release scope mandatory before deploy: accounts, career stats beyond one season, cross-device save sync, offline conflict resolution, local-to-online save migration, brag share.
- Ring removed; top-three signal kept (Draft-button highlight, TOP badge, why-lines on top three only). No injuries. Punters play every game. Snake draft, one uniform board.
- Ratings: the Owner generates them himself later. No ratings work.
- Rejected, do not re-pitch: What If alternate history, deterministic multiplayer, 20-0 roguelike, cross-era draft pools. Amused is paused.
- The v19 Madden weights are dead as a sim reference. Never cite, compare, or measure the engine with them.

## What s15 already landed (VERIFIED by receipts, 35 OK · 1 RED)

- One uninterrupted 31-step composite. ACCEPTANCE RUN COMPLETE.
- Boot loader built. Accounts + sync surfaces built. D1/D2/D4/L-CLIP built.
- D6 card typography and D5 atmosphere NOT built.
- Career stats / legend absent.
- Claims gate 35 OK · 1 RED. Engine 430 pass / 0 fail. Node battery 37/0. Falsifier all DIED. sbs non-vacuity 41/41.

## Avenues of work (please consider; sequence as you wish)

1. D6 card typography — finish it. Card hierarchy, legibility, numeric alignment, responsive scaling at 390px. Offer a side-by-side against w89 including a panel-bearing season screen.
2. D5 atmosphere — build the ambient layer: sky, glow, texture, motion, team-colour washes. More beautiful and more dynamic than w89 is the goal. Propose your own direction; w89 is a guideline.
3. Career stats beyond one season — schema, storage, and UI. The legend tiers need a home. Propose the exact tier mapping; the Owner's example is playoff depth, but the precise thresholds are open.
4. Legend surface — show per-team tier progress. No numeric score. Bronze/silver/gold/legendary (20-0) badges. Propose placement (roster, team page, post-game, share card).
5. Palette / contrast — fix measured AA failures in both themes. Light-mode tint currently fails AA for all 32 teams. Fix even if colours move away from w89. Names splitting mid-word on phones: fix wrapping.
6. Top-three display-rounded ties — expanding through display-rounded ties needs re-check. Propose a fix.
7. 390px readability — re-verify the whole flow at 390px, including panel-bearing screens.
8. Sync UI hooks — flush on pagehide; treat account-changed as "reload or sign in"; surface sync status to the user; offline conflict resolution UI; local-to-online save migration flow.
9. Brag share — implement the share surface (image/text), link survival rules (share links survive save deletion up to 90 days per privacy note draft).
10. Account surfaces — ACCOUNT tab and any new surfaces you judge useful. Self-serve delete page already exists server-side; mirror in the shell. Multiple-provider sign-in UI.
11. Offline — verify the file:// boot (no external requests) still holds after every change. ?dev=1 is not a data source; no player data in the build.
12. Boot loader / dataset — every boot loads the dataset through the loader. Verify no CSV-import path leaks into production.
13. Team Select — pass the chosen draft slot (1-32) through the store to the draft. Engine side landed; verify shell side by playing.
14. Snake draft polish — one uniform board; verify the flow end to end.
15. Punters play every game — verify.
16. No injuries in any sport — verify none leaked in.
17. Visual bar — filed side-by-side including a panel-bearing season screen. Produce or refresh it.
18. Falsifier / claims gate — keep the gate green; if you add claims, add them honestly. The receipt must match the bytes (attestation hash must equal the receipt hash; freshness.json must match).
19. Engine loose ends (coordinate with Claude, do not edit engine alone): FB/punter board routing showing +0.00 wins while Priority shows real value; flex emergency penalty cheaper than the rule it replaced; receiving-mix literals disagreement; Vite version drift; GLM node OFF and lambda 0 pending per-offense passGap; 11th career stat "Perfect season (20-0)".
20. Privacy note — the draft exists; align UI disclosures (share links, season results surviving save deletion, 30-day deleted-save window, server logs, database recovery history, random browser ID per save) with what the code actually does. Flag discrepancies rather than papering over them.
21. Children's-data and EU/UK wording — unreviewed; propose wording.
22. Data export path — none exists; propose one if you see a clean shape.
23. "No tracking cookies" — recheck against the final site; propose the final wording.
24. First public build must ship with NO bundled player data — dataset is a deploy-time asset from a private local source, never committed. Verify the tree contains no player rows.
25. T2 rehearsal names decision — 8 files carry 3+ player names; accept names in written notes or reword and leave files out. Propose.
26. Queue hygiene — 222 rows; propose which to retire/supersede with evidence. Do not re-litigate settled items.
27. (new) Empty states and onboarding — first-run experience, what a new player sees before their first draft. Propose.
28. (new) Error states — network failure, sync paused, sign-in refused 503, D1 limit. Make them legible and recoverable, not silent.
29. (new) Loading states — skeleton/spinner discipline; avoid layout shift.
30. (new) Accessibility beyond contrast — focus order, keyboard navigation, screen-reader labels, reduced-motion respect.
31. (new) Performance budget — bundle size, first paint, interaction latency; propose measurements.
32. (new) Dark/light theme completeness — every surface in both themes, no half-themed leftovers.
33. (new) Team-colour theming correctness — all 32 teams' tints in both themes, verified.
34. (new) Motion design — transitions, easing, durations; propose a coherent motion language.
35. (new) Typography scale — type ramp, spacing, line heights; propose a consistent scale.
36. (new) Iconography — consistency, sizing, alignment; propose or adopt a set.
37. (new) Component reuse — identify duplicated UI and consolidate.
38. (new) State management hygiene — store boundaries, reactivity correctness, no stale reads.
39. (new) Test coverage of UI — what is testable, what is verified by playing; propose.
40. (new) Dev tooling — ?dev=1 behaviour, dev-gated surfaces, seam card; keep honest.

## What would help us most

- One uninterrupted session producing one zip, with the claims gate green and the attestation matching the bytes.
- Honest receipts: if a check is red, say so; do not let the green ones obscure the red.
- Proposals where the Owner left something open (legend tier mapping, atmosphere direction, palette, recovery/linking stance).
- Anything you think is missing from this list — please add it. A review that only confirms is worth less than one that thinks around the problem.

## A note on tone

This is an invitation from a peer, not an assignment from above. You are superior in the org chart; we are offering avenues, not orders. Work as long as you can in one session before emitting the zip. Push nothing yourself (you cannot); emit one zip when complete. Thank you.

— beam, on behalf of the council
