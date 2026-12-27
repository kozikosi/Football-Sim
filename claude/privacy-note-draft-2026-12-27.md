# Privacy note: DRAFT for the Owner (not published, not legal advice)

Written from what the code does at this commit. Check the open points before it goes on the site.

---

**Privacy on 76 Pancakes**

76 Pancakes is run by OG. Questions or requests: 76pancakes@gmail.com.

**Playing without signing in.** The game keeps your saves in your own browser. They are not sent to us.

**If you sign in with GitHub**, we store:
- your name, email address and profile picture from GitHub, and the access token GitHub gives us (stored encrypted);
- your saved games, up to three earlier copies of each, and the results of seasons you finish;
- a random ID for the browser that last wrote each save;
- for each sign-in, your IP address and browser name.

We use this only to sign you in and keep your saves in step between your devices. We do not sell it or use it for advertising.

**Share links.** A link you create shows a copy of that save or season to anyone who has the link. It stops working after 90 days, or sooner if you revoke it. Deleting the save it came from does not switch the link off.

**How long we keep it**
- Saved games: until you delete them or your account.
- A deleted save: 30 more days, so it can be restored.
- Results of finished seasons: until you delete your account. Deleting a save does not delete them.
- Expired or revoked share links: removed 30 days later.
- Sign-in records (IP address, browser name): removed when you sign out, or after the sign-in expires (30 days after its last renewal).
- Server logs: 7 days. They record each request, including the address requested, and can include your IP address, browser details and approximate location.
- Database recovery history kept by our host: 7 days, including things you have since deleted.

**Deleting your account.** To delete it, email 76pancakes@gmail.com from the address on your GitHub account. Deleting your account removes your name, email address, picture, access token, saves, results, share links and sign-in records from the live database at once. Server logs and recovery history age out as above. Saves in your own browser stay there until you clear them.

**Who else handles it.** Cloudflare hosts the site and database. GitHub handles the sign-in.

**Cookies and storage.** One sign-in cookie, and your browser's storage for saves. No advertising or tracking cookies.

---

## Open points (for the Owner and Architect, not part of the note)

1. **The game has no delete-account button yet**, so the note asks people to email. When someone does, check the message comes from the account's address, then run this in the Cloudflare dashboard (D1, database `play`, Console), with their address in place of `THEIR@EMAIL` (lower case):
   ```sql
   SELECT id, name, email FROM "user" WHERE email = 'THEIR@EMAIL';
   DELETE FROM shares WHERE user_id IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM runs WHERE user_id IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM save_history WHERE user_id IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM saves WHERE user_id IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM "session" WHERE "userId" IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM "account" WHERE "userId" IN (SELECT id FROM "user" WHERE email = 'THEIR@EMAIL');
   DELETE FROM "user" WHERE email = 'THEIR@EMAIL';
   ```
   The first line should show one row; the account row goes last. Tested on a local database, not in the dashboard. If their GitHub address is hidden and they cannot send from it, ask me before deleting anything.
2. Name and contact: given by the Owner 27 Dec. The address will be public on the site and is in the public repo.
3. Rate limiting reads the IP address in memory, and Cloudflare processes visitor addresses as the host. Confirm the wording covers that for your audience.
4. Laws on children's data and on EU/UK visitors may require more (age statement, legal basis, a way to get a copy of one's data; there is no export today). Not reviewed.
5. Recheck "no tracking cookies" against the final site.

Checked 27 Dec by running a local server: deleting a save leaves its share link working and its season result stored, also after the 30-day purge; signing out removes the sign-in record. The log fields are from Cloudflare's documentation, not from a live deployment.

Sources in code: `server/src/auth.ts`, `server/src/store.ts` (`purgeExpired`, `deleteAccount`), `server/src/api.ts` (`SHARE_DAYS`). Host: [D1 Time Travel, 7 days on Free](https://developers.cloudflare.com/d1/reference/time-travel/), [logs, 7 days on Free](https://developers.cloudflare.com/observability/pricing/), [what logs record](https://developers.cloudflare.com/workers/observability/logs/workers-logs/).
