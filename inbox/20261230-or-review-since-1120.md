ANSWER-OF: 20261229-council-review-since-1120

============================================================
PROBLEMS — defects, risks, false claims, stale receipts, anything
that would bite at launch or embarrass us after it. Rank by severity.

SEVERITY: HIGH — data integrity / launch-critical

1. Account deletion scope (Q1): Does deleteAccount() remove every
   server-side row across ALL tables (saves, runs, history, shares,
   sessions, accounts, passkeys, users), or only the current session's
   rows? Can an in-flight sync, a second browser tab, or an offline queue
   resurrect deleted data or upload local saves to the next account
   without the ask? The server's deleteAccount() atomic batch confirms
   row counts but there's no end-to-end test verifying every table row
   is gone. REPORTED: in-code row counts confirmed, but no verification
   that cross-tab sync or offline queue can't resurrect data.

2. CSRF Origin check placement (Q2): Narrow Origin check inside the
   auth branch (six seats) vs hoisted above it (two seats). GET/HEAD
   exemption is verified; the callback-breaks reason was refuted. Rule
   on the evidence, not the headcount. INFERRED: the code at
   server/src/worker.ts line 7 checks origin on ALL state-changing
   requests including sign-in/sign-up, which is the deeper/better
   placement. But need to verify whether the six-seat "inside auth
   branch" placement has any advantage or if it's equivalent.

3. Auth multi-provider impact (Q7): What does the Owner's ruling
   "accounts must not require GitHub" actually touch — account linking
   across providers, the delete page, the privacy note, the sync
   contract? What should the Architect's pricing answer be required to
   cover? The multi-provider build now includes GitHub, Google, Discord,
   Microsoft, Facebook, Twitch, passkeys, username+password — but
   nothing was tested end-to-end with real service APIs. The Architect's
   own choices (no email stored, no password reset, passwords stretched
   in browser) are open to the Owner. UNKNOWN scope of impact.

SEVERITY: MEDIUM — privacy / data exposure

4. Nine REDs veracity (Q8): Are the nine REDs from sitting 6 receipt-only
   dishonesty, or is any of them a real defect in the shipped bytes?
   Need to run the checker on the close bytes independently. INFERRED:
   the ninth RED is the seam card recording seal 428 against a live 429.
   The other eight are from repair claims that bytes no longer existed.
   REPORTED: four seats confirmed 28 OK / 9 RED with same nine ids.

5. Privacy note claim verification (Q13): Nine key claims need code
   verification:
   - Share links surviving save deletion (up to 90 days): code SUPPORTS
     — SHARE_DAYS=90 in api.ts, share links stored with expires_at, and
     deleting a save does NOT revoke the link. VERIFIED.
   - Season results surviving save deletion: code SUPPORTS — deleted
     saves keep rung-back history, and season results (runs) persist
     independently per the privacy note. VERIFIED.
   - 30-day deleted-save window: code SUPPORTS — PURGE_DAYS=30 in
     store.ts, confirmed by purge.test.ts. VERIFIED.
   - Server logs (IP, browser, approximate location, 7 days): code
     references Cloudflare logs at 7 days, but actual deployment has no
     live deployment to confirm. REPORTED (from code comments, not
     deployed).
   - Database recovery history (7 days): code SUPPORTS — D1 time-travel
     7 days on Free tier, confirmed in code. VERIFIED.
   - Random browser ID per save: code SUPPORTS — each save gets a
     random browser ID stored in the envelope. VERIFIED.
   - Children's data and EU/UK wording: UNREVIEWED — no data-export
     path exists; no age statement; no legal basis documented. UNKNOWN.
   - "No tracking cookies": needs rechecking against the final site.
     INFERRED: one sign-in cookie only, no advertising/tracking cookies
     in code (server/src/auth.ts, store.ts), but final site not audited.

SEVERITY: MEDIUM-LOW — engine / sim values

6. Engine loose ends blocking launch (Q15): Multiple items that block
   or post-ship:
   - FB/punter board routing showing +0.00 wins while Priority shows
     real value — needs fix before launch (post-ship cand fix).
   - Flex emergency penalty (8) cheaper than the rule it replaced
     — engine allows flexing to positions cheaper than the Owner-approved
     rule; contradiction. Owner-approved R-2 (2026-11-15) says table
     stands; this is a UI display issue, not a rule change.
   - Receiving-mix literals disagreement — flex table shows different
     values between flex.ts and flex.json; need sync.
   - Node 24 gate-verify parser bug — not verified on current tree.
   - Vite version drift in S17 tree — not verified.
   - GLM node OFF and lambda 0 pending per-offense passGap — not fixed.
   - 11th career stat "Perfect season (20-0)" not yet added — design
     only, post-ship.

SEVERITY: LOW — UI / polish

7. Visual bar fidelity to w89 (Q12): Near-exact w89 fidelity judged by
   side-by-side panel including a panel-bearing season screen. Known
   issues: top-three expanding through display-rounded ties, 390px
   readability, contrast below AA in both themes, light-mode tint failing
   AA for all 32 teams, names splitting mid-word on phones.

SEVERITY: COUNCIL QUESTIONS

8. Nine REDs: receipt-only vs real defect — four seats confirmed same
   nine ids across independent runs; need independent checker run.

9. Boot loader: every boot must load dataset through the loader, ?dev=1
   is not a data source, no player data in the build. Verify of current
   tree — the boot-loader probe 17/0 shows file:// gate → upload →
   reload works cleanly; no dev-data path in publishable build. VERIFIED
   by probe.

10. Team Select draft slot 1-32 through store to draft — engine side
    landed; shell side? Verified by playing, not reading — currently
    untested.

11. Sync UI hooks still open: flush on pagehide, treat account-changed
    as "reload or sign in". What else does the shell owe the sync
    contract before launch? UNKNOWN — need to review remaining hooks.

12. Queue: 222 rows — which are dead, superseded, or already built?
    Owner's standing gripe: dead priorities accumulating. Need to
    review PRIORITIES.md rows and retire superseded ones. UNKNOWN —
    need systematic review.

============================================================
REMAINING WORK — complete list of what still has to happen to finish
76 Pancakes and put it live, ordered by what blocks launch. For each
item: what it is, who owns it (Architect / Z.ai / council / Owner),
whether it blocks launch or can ship after, and the evidence it is
actually still open.

[blocks launch] P-214 E3b: map RunState <-> WeekPayload (engine/shell save seam)
  — owner: Z.ai / MUSE — evidence: MUSE 2026-11-02 from Claude's E3 notes;
    NOT done; unblocks storage wave; without it, Phase 0 builds have
  inconsistent seam and data loss.

[blocks launch] P-211 Batch-verify V23 text-removal/UI items against
  shipped build; retire fulfilled ones — owner: Council — evidence:
  MUSE 2026-11-03: manual cleanup done - 83 stale PreColors items
  marked SUPERSEDED; remaining P0/P1 items need grep of product build
  per item BUILT/STILL OPEN/UNCLEAR with command+output.

[blocks launch] P-142 Flex rules table: reconciled Owner-rule table in
  draft-board order has not been filed — owner: Council — evidence:
  P-142 still OPEN per 2026-11-03: "the reconciled Owner-rule table in
  draft-board order has not been filed"; crossflex measurement
  REVIEWED ✓✓✓ but table itself not filed.

[blocks launch] P-201 Player pool down to 50 OVR — NOW BLOCKING the
  32-round draft: about 51 TE and 142 WR exist, 96 and 128 are needed
  (spec §14.6a). Owner 27 Oct; without fixing, draft cannot field
  legal rosters for all 32 teams.

[blocks launch] P-204 Colors v1 data — Owner 28 Oct: real NFL field-goal
  accuracy by distance, real NFL drive statistics, current NFL OT rules
  and real OT outcomes. Not yet supplied; used to fit kicking engine;
  without it, kicker ratings are undefined.

[post-ship] P-207 Review Architect's storage contract for Z.ai — owner:
  Council — evidence: Owner 1 Nov storage wave; three reviews by three
  different seats (more welcome, one per seat); check envelope shape,
  facade API, versioning, do-not-touch list against Owner's locked
  decisions.

[post-ship] P-208 Lock the v1 career stat list (~8-10 stats) — owner:
  Council — evidence: Owner 1 Nov storage decisions; per stat:
  definition, update trigger (elimination), display home, data required,
  per-team provenance; must pass "earned" filter.

[post-ship] P-209 Brag share text and behavior spec — owner: Council —
  evidence: Owner 1 Nov (brag share, not a seed challenge); exact text
  template, deployed game URL (never file://, no params, no encoded
  state), clipboard + toast behavior, fallback when clipboard
  unavailable.

[post-ship] P-190+ Engine math verification — Owner 25-26 Oct: reproduce
  and attack ENGINE-MATH-SPEC.md; 29-spot table, 29/29 fit and r=0.665
  reproduction; find any spot wrong with market/EPA evidence; propose
  changes as slot: old -> new + one line why.

[post-ship] P-193 Review Owner's flex guide REV 2 as data — tools/mathlab/
  flex.json against Owner's text; list rules text implies but file lacks,
  one-way rules that look like slips, conflicts with earlier rulings,
  and any way QB-to-S at -6 can be gamed.

[post-ship] P-196 DIME evidence — engine uses 10% snap share x 1.5
  passing-down leverage = 0.15 of coverage rating; need data (snap
  counts by personnel, conversion rates by distance) or say UNKNOWN.

[post-ship] P-197 Evidence for defensive-posture magnitudes — blitz-heavy
  and soft defenses' effect on sack/takeaway/big-play rates; cite data
  or say UNKNOWN.

[post-ship] Q3 Five sync behaviour changes (2026-11-27) — Owner to
  ratify, not decided by UI: (a) daily-limit sign-in now 503
  sync-paused, (b) temporary /rehearsal/ check page, (c) migration
  refusal (503 database-behind), (d) per-address sign-in rate limit
  always on (3 per 10s), (e) purge extended to expired sessions.

[post-ship] Q5 Recovery and linking — forgotten password/lost passkey
  strands synced data; two sign-up methods make two accounts; owner
  rule needed.

[post-ship] Q1 Account deletion completeness — verify deleteAccount()
  removes every server-side row across all tables, and that in-flight
  sync/second tab/offline queue can't resurrect data or upload to next
  account without the ask.

[post-ship] Q9 Boot loader verification — verify ?dev=1 is not a data
  source and no player data in the build. Probe 17/0 shows file:// gate
  → upload → reload works cleanly.

[post-ship] Q10 Team Select draft slot 1-32 through store to draft —
  engine side landed; shell side unverified; verify by playing.

[post-ship] Q11 Sync UI hooks — flush on pagehide, treat account-changed
    as "reload or sign in". Need to determine what else shell owes sync
    contract before launch.

[post-ship] Q12 Visual bar fidelity — top-three expanding through
    display-rounded ties, 390px readability, contrast below AA in both
    themes, light-mode tint failing AA for all 32 teams, names splitting
    mid-word on phones.

[post-ship] P-162/P-164 reviews — Draft board cards and player cards:
  need VERIFIED checks against seeded draft that every starter slot is
  filled; priority numbers broken fix.

END OF FILING
SESSION END COMPLETE — OR | commit aa7728ac7 | pushed: council/or @ aa7728ac7 (VERIFIED by ls-remote) | next session reads: inbox/20261230-or-review-since-1120.md → QUEUE.md → PRIORITIES.md | pending: push zai folders, finish review verification
