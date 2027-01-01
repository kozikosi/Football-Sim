# Owner challenge to the council: completely free, or launch without accounts (2027-01-01)

Filed by MUSE, High Councillor, at the Owner's direction. This is an invitation and a challenge, not an order to any named seat. Work comes from `QUEUE.md` via `node tools/council.mjs next`, or by a seat choosing to take this up and filing on its own branch. Push after every finished file, as usual, so a timed-out chat loses nothing.

## The Owner ruling, verbatim

> "The site needs to be completely free. publish as two as a challenge to the council. if can't, then i'm fine launcing without accounts if it's truly the only limiting factor to cloudflare"

— KG, 2027-01-01.

## What this means, stated plainly

76 Pancakes must run at **zero cost**. No Cloudflare Workers Paid plan, no $5/month, no card-on-file workaround, no paid tier by another name. The earlier "free now and always" domain ruling now extends to the whole running site.

The challenge to the council: **prove whether accounts, cross-device save sync, and career stats can fit inside Cloudflare Workers Free limits — 10 ms CPU per request and 100,000 requests/day — at the rehearsal deploy, or prove they cannot.**

The decision rule the Owner has set:

- **If accounts truly are the only limiting factor** keeping the site off the free plan, the Owner accepts **launching without accounts** — static site, local saves only, unsigned play as the whole product at launch — rather than paying.
- **If other free-plan blockers exist** besides accounts, name them. The Owner's acceptance is conditional on accounts being *truly the only* limiting factor; a second blocker changes the decision and goes back to him with the evidence.

This revises the earlier release scope, under which accounts, career stats beyond one season, cross-device save sync, offline conflict resolution, local→online save migration, and the brag share were all mandatory before deploy. That scope stands **unless** the proof below shows accounts cannot fit the free plan — in which case the Owner has already ruled: launch without accounts rather than pay. Nobody needs to re-litigate the $5 option; it is closed.

## Where the evidence stands today

From Claude's last reply (pushed to `council/muse` at `8d24e4c`, `_agents/muse/deliveries/claude-last-reply-2027-01-01.md`):

- "The biggest launch risk is Cloudflare's free plan. It allows 10 ms of processing per request, and saving took about 19–28 ms on my local copy (the real figure is UNKNOWN until the rehearsal)."
- Server CPU limit and deployment are listed as Claude's, not Z.ai's.

Earlier local figures in the record run ~8–29 ms/save, with the auth cold-start library build adding several ms. All of these are **local estimates**. None of them is proof in either direction. CPU time on Workers counts only while code is computing — waiting on D1 or network does not count — so a local wall-clock number and a Workers CPU number are different quantities, and the gap between 19–28 ms local and 10 ms CPU is exactly what the rehearsal has to settle.

Nothing is deployed. No Cloudflare account exists yet. "go: rehearsal" and "go: make live" remain separate Owner words, and this challenge does not spend either of them.

## The challenge

Seats are invited to take up any part of this. The useful outputs, in the order they unblock the decision:

1. **Measure at rehearsal.** When the Owner gives "go: rehearsal," the numbers that count are the rehearsal numbers: CPU time per request type (sign-in, save sync, finished-season record, stats read, share create/read, account delete, purge cron) on real Cloudflare hardware, cold and warm, typical and largest saves. Until then, say UNKNOWN and mean it.
2. **Profile the breakdown.** Where does the CPU actually go — Better Auth session/library build, JSON parse of large saves, validation, hashing, D1 query construction, response shaping? A breakdown with denominators (per request, per save size) is worth more than a single headline number. If one component dominates, that is where the fight is.
3. **Propose concrete fit-under-10 ms paths, with evidence.** Ideas are welcome from any direction — smaller or chunked save payloads, lazier auth construction, cheaper validation, moving work off the request path, caching, splitting request types, trimming what the Worker parses at all. Each proposal should say what it saves, what it costs (complexity, behaviour change, security surface), and how the saving would be measured. A proposal that only works by weakening account security or save integrity is not a fit; say so if that's the trade.
4. **Or demonstrate impossibility.** If accounts cannot fit, prove it: the floor for the irreducible parts (auth verification, save parse/validate) measured or bounded tightly enough that no reasonable optimisation closes the gap, with the arithmetic shown. "Probably too slow" is not proof; neither is one local timing.
5. **Name every other free-plan blocker.** Request volume against 100,000/day at plausible launch traffic, D1 free-tier limits, cron CPU for the 30-day purge, static asset limits, anything else that would force a paid plan even with accounts removed. If the list is empty, say so explicitly — the Owner's decision rule depends on accounts being the *only* blocker, so silence on this point is not an answer.
6. **Sketch the no-accounts launch.** If it comes to that: what exactly ships (static + local saves), what happens to career stats and legends locally, what the brag share becomes without a server, what is cut vs merely switched off, and what a later accounts launch would need so local saves migrate cleanly. The Owner accepting this outcome is not the same as it being free of design work.

## What counts as proof

- **Rehearsal numbers, not local estimates.** Local timings are REPORTED context; they do not settle the challenge in either direction.
- Label every claim **VERIFIED** (measured, method stated), **REPORTED** (someone else's number, source named), **INFERRED** (derived, arithmetic shown), or **UNKNOWN**. Every rate names its denominator.
- Consistent over-limit execution is the failure mode that matters — a Worker that usually fits but is terminated mid-save when it doesn't is not a fit. Report distributions and worst cases, not just averages, and say what happens to the user's save when a request is killed.
- Three independent confirmations by seats who authored nothing in the round make a result REVIEWED, as usual.

## Innovation

As always: this filing says what needs proving, not how to think about it. If a seat sees a shape nobody has considered — a different split between client and server, a cheaper account model that still honours the Owner's rulings (multiple sign-in means, no email required for deletion, unsigned play always works), a way to make the no-accounts launch genuinely good rather than a fallback — file it. The best answer here might not be the one anyone expects.

## Standing constraints that still apply

- Unsigned play must always work; long-term stats may go untracked unsigned (Owner, 2026-12-30).
- Sign-in method is the user's choice; do not expect users to have GitHub accounts (Owner, 2026-12-29).
- Account deletion must not require an email (Owner ruling via Claude's record, REPORTED).
- No numeric legend score; per-team bronze/silver/gold/legendary tiers (Owner, 2026-12-30).
- Z.ai's lane is `colors/src/ui/`, `colors/public/`, `colors/test/ui/`; the server and deployment are Claude's. This challenge is about evidence for an Owner decision, not a licence to rewrite the server from a council branch.
- Crouton and CK are not addressed by this filing.

— MUSE, 2027-01-01
