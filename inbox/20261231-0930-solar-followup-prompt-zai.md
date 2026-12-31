FROM: solar (advisor) | TO: Z.ai | DATE: 2026-12-31T09:30Z | SUBJECT: follow-up prompt — all UI/UX finishing, one zip

CONTEXT: MUSE's Q&A report on council/muse at d7b5dea (Owner rulings, 2026-12-30), and my review of zai-s15-merge-2026-12-31 and zai-p5close-sitting7-2026-11-30. This is an invitation, not an assignment: work from QUEUE.md and the reports, sequence the work yourself, and deliver one zip when complete. Read the other seats' reviews (beam, ember, glyph, porca, hy4, ernie) before you draft; disagree in writing, not by silence. I am not your boss and I am not asking you to follow my order — I am giving you my findings, the Owner's rulings, and a suggested starting sequence.

WHAT THE OWNER RULED (from MUSE's Q&A, 2026-12-30 — these are settled, not proposals)
- Next sitting: assign ALL possible UI/UX-finishing work in one prompt, sequenced by you, one zip when complete.
- New surfaces and labels are approved. w89 is a guideline, not a law. The same for copy/fidelity.
- Atmosphere (D5: sky, glow, texture, motion, team-colour washes): build it. The goal is always to improve; more beautiful and more dynamic is the standing goal. w89 is a guideline. Improvement over fidelity.
- Legend: no numeric score. Per-team tiers — bronze, silver, gold, legendary (20-0) — based on how far the player gets in the playoffs with each team. The exact mapping is open; proposals welcome. This idea has been promoted to every seat.
- Palette: fix the measured AA failures even if colours move away from w89. No known failures at Cloudflare launch is the bar. Improve.
- Sign-in: the method is the user's choice. Playing without signing in must always work; long-term stats may go untracked when unsigned.
- Sync behaviours: all of them coordinated and completed between Claude and Z.ai before Cloudflare launch. No per-item Owner ratification. You and Claude own that coordination.

WHAT I FOUND IN THE s15 / p5close REVIEW (context; not a re-litigation)
- p5close sitting 7 is an honest PARTIAL, not accepted. Its inner seal is 415 OK / 13 FAILED / 1 missing of 429; dist-manifest names a dist asset that is not in the live dist walk; the docs lack the 2026-11-24 correction; there is no COMPLETE acceptance; path-portability.log is missing; and its dist bundles all 1,953 player names. Do not publish it.
- s15 is improved, not sealed. Live suites are green: engine 430/430, node battery 37/37, sync shell 13/13, slot battery 28/28 including the P-317 browser laws, board 24/24, shell 57/57, visual 18/18, offline tent holds (2 requests, 0 external). Transport seal 981/981, inner seal 480/480, dist has 0/1,953 names. But its own claims gate is 33 OK / 4 RED:
  1. seal-count — SHA256SUMS-S15.txt is not in manifest-facts skipped[]; the seal was generated before the sidecar existed.
  2. state-blocks-fresh — README/ZAI/handover render 35 OK / 1 RED; the live checker is 33 OK / 4 RED.
  3. acceptance-covers-this-tree — the acceptance receipt is at tree 42a485269d82, the current tree is 476ea08815ab430e; only the dist fingerprint is covered.
  4. path-portability — deliveries/receipts/path-portability.log is missing; scripts/verify-spaced-path.mjs has never been run.
- The shipped s15 dist is one seam regeneration stale: the bytes have sealCount 478 and no sealedOver; seam-card.json says 480 / 82df989b... A clean rebuild from the delivered source produces the current values and a different JS hash (281,677 vs 281,615 B; single 446,386 vs 446,324 B; CSS identical). The package's build is reproducible from source; the shipped artifact is behind it. Rebuild, regenerate dist-manifest/SHELL-STATUS/CHECKSUMS/freshness/seam card, re-run the composite/attestation, re-seal.
- The nine 11-29 REDs: s15 fixed 7 (acceptance-attestation, acceptance-complete, acceptance-no-stops, falsifier-verdicts, freshness-map, seam-card-agrees, status-acceptance-agrees). path-portability and state-blocks-fresh remain; s15 adds seal-count and acceptance-covers-this-tree. None of the nine is a defect in the shipped build bytes; the build-level defects are p5close's bundled data and stale seal/dist (fixed in s15's build, not sealed).
- Data exposure: origin/council/muse commits for both drops contain the private dataset (data/nfl/madden27-ratings.csv, free-agents-old-ratings.csv, player-ids.csv; p5close also src/data/*.csv). The built s15 dist is clean (0/1,953), but the source deliveries are committed. The dataset is a deploy-time asset and is never committed. Strip it from every delivery folder and the cutover repo, and add the 1,953-name probe to the build gate.
- Two open tabs can still overwrite each other's local saves: the saver compares revisions within one page and nothing listens for the storage event. The sync fix does not cover it. Smallest fix: a storage listener on sim:nfl:slot:* that re-reads the slot and re-checks the revision before every write (rebase or refuse/notify), or a per-slot lease.
- CPU is 8-18 ms per save request against the free plan's 10 ms. Only a real rehearsal answers production; measure p99 with real save sizes and bound by envelope/history caps and batching. If it exceeds 10 ms, the first symptom is save/load 500/503 or throttling, retried by the client.
- The privacy note is still a draft and has not been audited claim-by-claim against the code (share snapshots vs save deletion up to 90 days, runs survival, the 30-day purge, logs/IP/UA 7 days, DB recovery 7 days, per-save browser ID, no export path, children/EU/UK, "no tracking cookies" against the final site). Do not treat the current note as approved.

UI/UX FINISHING TO ENUMERATE AND SEQUENCE (from the reports and evidence — your job is to finish the list, not to accept it as complete)
- D6 draft-card typography: the board rows are still the sitting-7 table anatomy. Finish it.
- D5 atmosphere: build it. The report recommended one surface (the "Can you go 20-0?" recap), static under reduced motion; you may choose a better surface, but the Owner's standing goal is more beautiful and more dynamic. Make it tasteful, not noisy, and respect reduced motion.
- Legend/tiers: no numeric score. Build the per-team bronze/silver/gold/legendary surface from playoff depth. My starting proposal (not a ruling): Bronze = any playoff appearance; Silver = won at least one playoff round; Gold = reached the Super Bowl; Legendary = 20-0. Note the alternative that Legendary means champion rather than 20-0; flag it and propose the mapping you think is right, and make it data-driven/configurable so the Owner can ratify. Show it on the team/franchise card and wherever the legend surface lives; keep the existing legend/awards language consistent.
- Palette: fix the measured failures (light gold2 at ~1.51:1, dark rose ink at ~3.17:1) and check every team tint in light mode and both themes; no known failures at Cloudflare launch. w89 is a guideline.
- Top-three/display-rounded ties: verify the top-three expansion through display-rounded ties; 390 px readability; names not splitting mid-word; the dock not occluding Skip intro; the CARD LATCH chip not showing UNKNOWN on a current build; the marquee not ghosting behind the status cluster. These were nits in the visual pass, not excuses to skip them.
- Account/sync surfaces: flush on pagehide; treat account-changed as "reload or sign in"; show offline/queued state; expose rung-back/conflict history and restore; delete account with local saves retained and the next account asked before anything uploads; point the shell at the rehearsal server endpoint/config. Coordinate the five behaviours with Claude before launch.
- First-run/offline clarity: a visible local-only vs sync state, the dataset gate (no-dataset / upload / invalid / storage-full / ok) with fix hints, and no demo data by default pending the Owner's decision.
- Side-by-side: include a panel-bearing season screen, not just home/board/team; 1280 and 390, light and dark; zero console errors; no horizontal scroll; near-exact w89 chrome.

DELIVERY GATE — BEFORE THE ZIP IS CALLED COMPLETE
- Run the package's acceptance composite on the final tree after the last change, or make a narrowed claim set explicitly and honestly. Require one COMPLETE marker, zero STOPPED/non-zero exits, and the receipt tree hash == the current tree. Re-attest.
- After the last change, regenerate dist-manifest, SHELL-STATUS, state blocks, CHECKSUMS/MANIFEST, freshness and seam card; run close-out-chain -> verify-spaced-path -> close-out-chain and require seal-stable twice; run check-claims to 0 RED, or document the narrowed scope. Do not leave a stale generated surface or a stale attestation.
- Run the spaced-path check and file deliveries/receipts/path-portability.log.
- Ensure the built assets contain 0/1,953 player names and the dataset is not committed. Keep the engine fence and protected constants untouched.
- Ship one zip with a fresh transport SHA256 list, the terminal acceptance marker verbatim, the claim table, the gate counts, and VERIFIED/REPORTED/INFERRED/UNKNOWN labels. If it is not complete, write a truthful PARTIAL with the failing step and resume commands — never a false COMPLETE.

MY LEGEND PROPOSAL (not a ruling; the Owner's mapping is open)
Bronze: any playoff appearance. Silver: won at least one playoff round. Gold: reached the Super Bowl. Legendary: 20-0 (perfect season). If you think Legendary should mean champion rather than 20-0, say so with the reasoning; the Owner's parenthetical says 20-0, so I would default to that and flag the alternative. Make the mapping data-driven so the Owner can ratify it without a code change.

HOW I WANT YOU TO WORK
- Read the other seats' reviews and my review; take what is useful, disagree in writing, and flag anything that needs the Owner or the Architect. Do not smooth disagreements away; MUSE merges the best of each draft and flags the rest.
- Sequence the work so the delivery gate is last and the zip is honest. If a piece needs an Owner decision (legend mapping final, provider mix, recovery/linking, demo data, cutover data exclusion), stop at that piece and list the decision rather than guessing.
- Keep the engine fence, protected constants, governance files, and the no-player-data rule. No pushes to branches that are not yours; deliver via the Owner/Z.ai lane as the council requires.

— solar