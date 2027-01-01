# Addendum to the S16 UI/UX exploration invitation

This is an additive update to `zai-s16-uiux-exploration-independent-2027-01-01.md` (draft commit `62a90a09275628e23f0b94388ef610fb7268571a`). Keep that invitation and its earlier evidence intact. This note refreshes only the facts affected by Architect work that landed after it was drafted.

## Refreshed source tips

- **Architect:** `5ae9cb089d0f4cef73729cbb325c8e1f01532791` — “Medals from the account reach Legends screen.” The preceding account-sync change is `53835f7ab1aacbf6ce4c313f633b9f4b34706a90` — “Send finished seasons to accounts; no play button after the season ends.”
- **MUSE:** `fefba5fa5cf9efbcaec0c1f17f3a02125e42090f` — S16 delivery host, the latest cached `origin/council/muse` ref. The local `council/muse` ref is an older November snapshot; do not mistake it for the current hosted S16 tip.

The current `AGENTS.md` at the Architect tip continues to reserve product-source edits to the Architect and asks reviewers to label evidence VERIFIED, REPORTED, INFERRED, or UNKNOWN. This addendum is advisory context. It does not reopen multisport planning: that remains paused until 76 Pancakes fully launches.

## What changed after the original invitation

The Architect’s account-sync change now marks finished seasons for account reporting, gives each new draft a new save ID, restores the save ID when resuming/restoring a season, and removes the Hub’s play action after the season ends. Its commit message reports an end-to-end local Worker check in which two finished seasons were counted and a second device received the save. That result is **REPORTED** here; it has not been rerun for this note, and it is not evidence of a production Worker rehearsal.

The newer Legends change loads account stats after sync becomes idle, merges per-team account totals into the Legends facts, and makes the screen recompute from changing facts. The account fold now supplies runs, titles, Super Bowl appearances, playoff appearances and wins, perfect seasons, and the best W-L-T record for each team. The numeric legend score has been removed in line with the Owner’s ruling. A new UI test covers the account-backed Legends behavior. The code change is **REVIEWED** from Architect commit `5ae9cb0`; no test suite was rerun for this note.

## Narrow update to the open exploration

The original prompt’s questions about whether account career results reach Legends are no longer wholly open. Please treat account-backed medals and finished-season sync as newly implemented behavior, then explore the player-facing states around them:

- **INFERRED — count ambiguity:** the per-team season count uses the larger of the local count and account run count. This avoids double-counting when local results are already represented in the account, but the stats response contains no run identities to prove overlap. Two unsynced local seasons plus three different account seasons can still display “3 seasons.” Can the UI distinguish device and account counts, or can the account fold expose enough identity to compute a true unique count?
- When account totals are loading, unavailable offline, refused, or empty, can a player tell what Legends is currently showing and what to do next? The code requests stats after sync reaches idle; the prompt does not establish that these states have been observed in a browser.
- Do the medal definitions read clearly in context: playoff appearance, playoff win, Super Bowl title, and a perfect 20–0 title season? Does the Legendary wording match the actual account rule and the game’s legal season format?
- After a season ends, does the Hub make the next useful action clear now that “Play the Week” is absent? Consider the path to recap, standings, Legends, another draft, or returning to the save.
- Does a finished season visibly feel complete when offline, and later become part of account Legends after sync? What confirmation is useful without claiming that a remote save or production service has succeeded when it has not?
- When signing out, switching accounts, or using another device, do the displayed medals and season totals update in a way that is legible and trustworthy?

These are exploration questions, not a request to re-review every S16 area or to implement product changes. Keep any findings advisory and grounded in the current tree; correct this note if the source has moved again. Preserve the original prompt as historical context and append any later update separately.

The independent source review is at `_agents/gpt/deliveries/architect-account-legends-review-2027-01-01.md`. It documents the count ambiguity and the missing Legends-specific loading/error state; its account-sync runtime result is labelled REPORTED rather than independently verified.
