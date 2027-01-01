# Claude's UI plan — 2027-01-01 (verbatim, via Owner)

Provenance: supplied by the Owner in chat 2027-01-01 as Claude's actual plan text;
pushed by MUSE at Owner direction so all seats can see it. Claude states the plan is
saved in `claude/ui-plan-2027-01-01.md` and pushed at `b448670` on
`architect/engine-and-seats` (tip verified by ls-remote 2027-01-01; commit subject
"UI plan: return to w89 minimalism (Owner feedback, 1 Jan)"). Owner approval of this
plan is PENDING — Claude asks approval to start step 1 and take over the interface
from Z.ai. Nothing below is approved until the Owner says so.

---

I'll run the boot first, exactly as 00 READ FIRST has it, then get push access and read NOW.md before planning around your UI feedback.

Boot is done (NOW-CHECK fresh) and push access is granted. Next I'm reading the current UI code and running both it and w89 side by side, so the plan rests on what you're actually seeing.

Still comparing: I have both versions running and I'm screenshotting the draft screens. One answer already: **there's no "Sim to End" in the new build.** w89 has that button; the rebuild never got it. That's a missing feature, not something you overlooked.

I've seen both boards at desktop and phone width, and your four complaints all hold up. I'm writing the plan now.

You're right on all four. And you can't sim to the end of the draft: **the new build has no Sim to End button.** w89 has it (with Slow/Instant), and the rebuild never got it.

**What I saw** (VERIFIED, both versions running at desktop and phone width):
- **Draft board:** no search, no team logos and no list of recent picks. On a phone, no player is visible on the first screen.
- **Length:** the draft page is about 4,500 px tall on desktop (w89: 1,600) and 7,300 px on a phone (w89: 2,600). Your needs appear twice, as two long strips of chips.
- **Text:** notes meant for developers are on screen, such as "(INTERIM … awaiting rawSort)”.
- **Footer:** 19 tabs plus a floating Dark button, covering the content.
- **Color:** picking the Chiefs leaves the team button gold, and the board is dark maroon on a pink page.
- **Missing:** I found no Madden Rankings, Player Browser, Position Rankings or Team Comparison, all of which w89 has.

**Plan**

I recommend treating w89 as the design and rebuilding the new screens to match it, keeping the current engine, saves and accounts. Trimming the current layout would be quicker but would stay a weaker design. Putting the new engine inside the old w89 file would mean re-wiring saves and accounts.

1. Add Sim to End and Slow/Instant, and remove the developer text.
2. Rebuild the draft board: team header, recent picks, search, position chips with counts, compact table with logos and team colors, roster panel.
3. Cut the footer back to w89's, with saves, account and settings in one menu. I'd hide the Model Value / Game balance / Owner preset switch from players.
4. Carry your team's colors through the whole app.
5. Fix team select and the season screens from your detailed list, and restore the missing tools.

Each step ends with w89 and new screenshots side by side, and it isn't done until you say it is.

Two things to know:
- **Z.ai:** its pending work overlaps steps 2–4. Please hold that follow-up prompt and let me own the interface.
- **Logos:** they're NFL trademarks. I'd carry them over as w89 does, but that's your call before the code goes public.

The plan is saved in `claude/ui-plan-2027-01-01.md` and pushed (`b448670`). I left multisport out, since on 31 Dec you said to just finish 76 Pancakes; tell me if you want it reopened.

Do you approve this plan, with me starting on step 1 (Sim to End) and taking over the interface from Z.ai?
