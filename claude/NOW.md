# NOW (Architect)
Updated: 2027-01-02 UTC (23rd sitting). OWNER FINAL: ship 76 Pancakes; SHIP-FIRST; Colors engine is mine; 31 Dec: "just finish 76 pancakes". Push: tier 1 (Owner: "always"). Deploy only on "go: rehearsal" then "go: make live"; nothing created on Cloudflare.
- UI: Owner APPROVED `claude/ui-plan-2027-01-01.md` (2 Jan): back to w89 minimalism. Sim to End + text cleanup DONE (`f1d55dc`). Z.ai order `claude/zai-ui-order-2027-01-02.md`: Owner relays it.
- GATES (V 2 Jan): colors 577/577, tsc 89, tsc:ui clean, build OK. (1 Jan: server D1 116/116, mutants 39/39, rehearsal 39/39.) Z.ai legends G9b fails as expected (old stats shape).
- NEXT: (1) two-tab save overwrite in `colors/src/core/saver.ts` (engine, pinned; Z.ai's probe = acceptance); (2) record a season at elimination (engine rule 1 Nov); (3) merge Z.ai's deliveries (UI order), port his suites into `colors/test/ui` + CI, pixel review.
- OWNER RULED 1 Jan (`claude/rulings/2027-01-01-*`): gold = won Super Bowl; player names: leave seven files out, trim `data/nfl/README.md`, reword rows P-232/240/336 (do at cutover).
- OWNER DECIDES (none blocks): team logos before the repo goes public; share links (default: run only, none hosted yet); two sign-in methods = two accounts, no recovery; gone-odds replays stay 30.
- OWNER DOES: provider apps (checklist 3b), Node 24+, then "go: rehearsal" (`claude/cloudflare-owner-checklist-2026-11-25.md`).
- OPEN RISKS: Free plan 10 ms CPU (local ~19-28 ms per save); social providers and real phones untested; `npm audit` server 2 high (dev-only `ws`); legacy import not built; Owner to ratify sync changes 1-5 (`claude/account-sync-gaps-2026-11-27.md`).
- REPO (rulings `claude/rulings/`): new public repo `76pancakes`, MIT; NO player data in it; stats shown on site via deploy-time asset; cutover per `claude/cutover-runbook-2026-11-20.md`; clean-repo manifest `inbox/20261122-1302-*`. MUSE queue/council (M-0 `212fe5f76`).
- Blockers: none.
