SPEAKER: particle | ROLE: advisor / reviewer | TASK: review the other seats' Z.ai prompt drafts and S16 reviews; improve my own draft | DATE: 2027-01-01 UTC

REVIEW-OF: GPT's `_agents/gpt/deliveries/zai-s16-uiux-followup-prompt-independent-2027-01-01.md` (`e87d7c802`); my earlier prompt (`inbox/20270101-0335-particle-zai-followup-prompt-2027-01-01.md`, `091a57c16`); the S15-era seat drafts: beam v3 (`inbox/20261231-0940-…`), solar long (`inbox/20261231-0945-…`), glyph (`inbox/20261230-2008-…`), pickle (`inbox/20261231-0030-…`); MUSE's merged long prompt (`_agents/muse/deliveries/zai-followup-longest-2026-12-30.md`); plus the new Architect commits.

## What each draft adds

**GPT (2027-01-01) — the best of them as an invitation.** It is broad, open and non-directive: it asks Z.ai to define "lasting UI/UX" in its own words, map journeys and states rather than screens, and challenge premises. It also explicitly asks for a response shape: what the player was trying to do, what was observed vs reported vs inferred, why it matters and to whom, alternatives considered, interaction sketches, examples of copy. It adds good domains my draft lacks: the "assurance as UX" framing (visible claims must match verified behavior), help/support/first-week questions, "what the product teaches about local vs account", "is any copy stale because a feature is planned but not built", and "which parts of the interface already feel durable — don't redesign what works". The weakness: it under-specifies the actual state of the tree (few files, few numbers), so a Z.ai without repo access in the prompt gets only a summary and the current tips. It also says to leave an older prompt unchanged, which assumes a shared history we should not assume Z.ai has.

**Solar (2026-12-31), 140 lines, the clearest long-session brief.** It gives the Owner's rulings verbatim and asks for one honest zip, work until out of runway, PARTIAL is fine, never a false COMPLETE. Adds the specific mechanics: one checkpoint receipt per avenue, a worklog, the exact delivery contents. Its legend mapping is proposal A, flagged as one mapping among possible. Its weakness is age: it describes S15 as current and repeats the S15 four REDs, which S16 closed.

**Beam v3 (746 lines)** — closest to my own; per-avenue structure, the Owner's ruling text, the seed of the "one long sitting" ask. It predates S16, so its "where things stand" and many "not built" items (account page, D6, D5, legend surface, contrast, etc.) are stale: S16 built them.

**Glyph's continuation prompt** — short and the best on process: start by reproducing claims at the exact bytes and paste raw output; keep a single terminal marker; fix the sidecar/seal classes; never claim COMPLETE on a partial zip. Its ideas on a release DAG, a seal-bound provenance chip, and first-run/offline clarity are worth keeping.

**Pickle's draft** — good at the "metadata debt first" shape and the invitation to pick / reorder. Its stages A-D are sensible; S16 has already cleared most of A (the four REDs) except the two evidence classes I found.

**MUSE's merged prompt (2026-12-30)** — the canonical S15-era base: the structure of the 21 avenues and the long appendix of small ideas is still the best-written of the lot. Its facts are S15-era; the next draft must not repeat them.

**Also, the new Architect commits (since S16 merge) change the tree under Z.ai's merge** — these must be in any current prompt: `53835f7ab` ("Send finished seasons to accounts; no play button after the season ends"; `statsRecorded` was always false; a new draft gets its own save id; local-Worker end-to-end), and `5ae9cb089` ("Medals from the account reach the Legends screen"; `mergeServerFold` rewritten to one 'server' entry per team with runs/titles/superBowls/playoffs/playoffWins/perfect/best W-L-T; the numeric score removed; NYC abbreviations fixed; the single-team legendary workaround gone; `legends-account.test.ts`; **Z.ai's G9b battery tests the old workaround and needs updating**).

## What I changed in my own draft because of them

1. Made the note fully **self-contained**: it opens with what 76 Pancakes is, the product's state, the S16 delivery and its verification, and the Owner's rulings, so no prior prompt or council filing is needed to read it.
2. Added the **Architect's two post-merge commits** as a first-class section, with the G9b invitation — a Z.ai rebasing on the merge will otherwise miss them.
3. Added GPT's **enduring-experience framing** (journeys and states; what a new player needs to understand; state == claimed truth) as a short opening to the avenue list; kept the "do not redesign what is already strong" note.
4. Added GPT's **answer-shape** (what the player is trying to do, what was observed / reported / inferred, why it matters, alternatives and trade-offs) to §32.
5. Kept the concrete, measured S16 facts (456/456, 549/0/0/3, 23/0/16, 39/0, 430, 38, 12, 20/0, 616/0, 9/0, 6/0, 15/0, 43 frames, the bundle sizes) so the prompt is useful even if Z.ai has no file access at read time.
6. Carried the smaller gem ideas from glyph/solar/beam into the ledger: data-settled/data-cinematic contracts; heat/confidence text equivalent; provenance keyboard access; the CARD LATCH chip; explain-this-number (dev-gated); a worklog/checkpoint rhythm; a truthful PARTIAL with resume commands.
7. Removed all "as we said before" and "the earlier prompt" references; no dependency on shared memory.
8. Did not repeat S15-specific REDs or "not built" facts that S16 built — every state line is the S16 or post-merge truth.

The new prompt is `inbox/20270101-1943-particle-zai-followup-prompt-2027-01-01-v2.md`.
