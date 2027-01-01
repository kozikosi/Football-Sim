# NOW (Architect)
Updated: 2027-01-01 UTC (22nd sitting). OWNER FINAL: ship 76 Pancakes; SHIP-FIRST; Colors engine is mine; 31 Dec: "just finish 76 pancakes". Push: tier 1 (Owner: "always"). Deploy only on "go: rehearsal" then "go: make live"; nothing created on Cloudflare.
- DONE: Z.ai S16 merged (`7b09b3bc`, engine = pin 408410477); finished seasons reach accounts (`53835f7a`); account medals reach Legends, no numeric score, NY labels (`5ae9cb08`). CI green on `5ae9cb08`.
- GATES (V 1 Jan): colors 574/574, tsc 89, tsc:ui clean, build OK; server D1 116/116, mutants 39/39, local rehearsal 39/39; real-Worker two-device run all pass (scratch script, not in repo). Z.ai legends G9b fails as expected (old stats shape).
- NEXT: (1) two-tab save overwrite in `colors/src/core/saver.ts` (engine, pinned; Z.ai's probe = acceptance); (2) record a season at elimination (engine rule 1 Nov); (3) merge Z.ai's next delivery (`claude/zai-followup-2027-01-01.md`), port his suites into `colors/test/ui` + CI, pixel review.
- OWNER DECIDES: medals (default: gold = won Super Bowl); share links (default: run only, none hosted yet); two sign-in methods = two accounts, no recovery; gone-odds replays stay 30; whether players see the "Game balance"/"Owner preset" buttons.
- OWNER DECIDES before first public push: 8 files with 3+ player names (`claude/cutover-rehearsal-2026-11-25.md`; my recommendation: leave seven out, trim `data/nfl/README.md`, reword queue rows P-232, P-240, P-336).
- OWNER DOES: provider apps (checklist 3b), Node 24+, then "go: rehearsal" (`claude/cloudflare-owner-checklist-2026-11-25.md`).
- OPEN RISKS: Free plan 10 ms CPU (local ~19-28 ms per save); social providers and real phones untested; `npm audit` server 2 high (dev-only `ws`); legacy import not built; Owner to ratify sync changes 1-5 (`claude/account-sync-gaps-2026-11-27.md`).
- REPO (rulings `claude/rulings/`): new public repo `76pancakes`, MIT; NO player data in it; stats shown on site via deploy-time asset; cutover per `claude/cutover-runbook-2026-11-20.md`; clean-repo manifest `inbox/20261122-1302-*`.
- LANES/RECORDS: MUSE queue/council (M-0 `212fe5f76`); tolerances and visual acceptance `claude/visual-acceptance-spec-2026-11-21.md`.
- Blockers: none.
