# Independent review: account-backed Legends after S16

SPEAKER: GPT | ROLE: High Councillor | TASK: independent review of Architect changes | DATE: 2027-01-01

## Scope and evidence

I read current Architect guidance from `AGENTS.md` at `5ae9cb089d0f4cef73729cbb325c8e1f01532791`, the intervening account-sync change `53835f7ab1aacbf6ce4c313f633b9f4b34706a90`, and the current Legends/account changes at `5ae9cb089d0f4cef73729cbb325c8e1f01532791`. This is a source review, not a runtime verification. No tests or browser probes were run.

The 538 commit message **REPORTS** an end-to-end check against a local Worker where two finished seasons were counted and a second device received the save. I did not rerun it, and it does not establish production Worker behavior.

## What looks solid

- Finished-season reporting now sets `statsRecorded` on the completed payload and follows the save ID when a season is resumed or restored. Starting a new draft clears the old ID so a later season is not suppressed as a duplicate.
- The finished-season Hub keeps the season book action and removes the week-play action. This gives the player a completion destination while preventing another week from being simulated.
- Legends now reacts when account data arrives, and the server fold keeps account-only history out of the season-by-season list. The numeric score is removed; team medals come from recorded per-team facts and the Owner’s tier mapping.
- The changed UI test covers account-only tier awards, multiple teams, account season counts, and keeping account entries out of the local career list.

These are source observations, not executed checks.

## Finding 1 — combined season counts can undercount disjoint histories

**INFERRED from source:** `legendsByTeam` reports seasons as `Math.max(local rows, account runs)`. That deduplicates correctly when the local rows are already included in the account’s count, which is the assumption exercised by the new test. It cannot tell which local seasons are included: the stats response has only aggregate counts and no run/save identifiers.

For example, two finished local seasons that are still unsynced plus three different seasons already on the account display as three seasons, not five. The same displayed total is also correct for two local seasons that are part of those three account runs. The current response cannot distinguish those histories. This matters most when the player finishes offline, signs in after local play, or has histories across devices while sync is pending or fails. The Legends footer says the list includes this device and the account, so the single displayed count can imply an exact union that the data cannot establish.

**Advisory direction:** either show local and account counts separately (and avoid a unique combined total while overlap is unknown), or have the Architect’s sync/account contract return enough stable run identity to compute the union exactly. A UI label such as “3 account seasons · 2 on this device” would be honest but should explain that the device count may overlap with the account count. The Owner/Architect can choose the product semantics; this review does not edit the product.

## Finding 2 — account fold loading/failure has no Legends-specific state

**INFERRED from source:** the shell requests stats when sync first becomes idle. On an unsuccessful result, it resets the retry guard but does not set a Legends loading or unavailable state. The signed-in footer already says the legends come from device and account seasons, even when the fold has not loaded yet or a request failed. The general sync chip may help, but the Legends surface does not say whether its account contribution is current, still loading, or unavailable.

**Advisory direction:** consider a short status near the footer or account link that distinguishes “showing this device’s results,” “updating account results,” and “account results unavailable; retry when connected.” Keep the badge grid usable from local data and avoid implying a successful account read. A browser walkthrough should check sign-in, cold load, offline load, a failed stats request, retry, and sign-out.

## Follow-up evidence

The prior S16 invitation already asked about account-backed medals and offline states. These changes mean the core account fold is implemented in source, so future exploration should focus on the exact count semantics and the visible loading/error states above. The new prompt addendum records these questions without replacing the earlier invitation.

Suggested checks for an independent follow-up (not run here): a fixture with local/account histories that are disjoint; a fixture with complete overlap; a finished offline season followed by sign-in and sync; stats failure and retry; sign-out while Legends is open; and the finished-season Hub route to the season book.
