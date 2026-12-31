# Privacy note: DRAFT for the Owner (not published, not legal advice)

Written from what the code does at this commit. Check the open points before it goes on the site.

---

**Privacy on 76 Pancakes**

76 Pancakes is run by OG. Questions or requests: 76pancakes@gmail.com.

**Playing without signing in.** The game keeps your saves in your own browser. They are not sent to us.

**If you create an account** (with GitHub, Google, Discord, Microsoft, Facebook, Twitch, a passkey, or a username and password), we store:
- a display name, and either the account number that service gives us, your passkey's public key, or a scrambled form of your password. We do not ask for or keep your email address or picture, and we keep no access token from the service;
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

**Deleting your account.** Go to the [account page](/account/), sign in the way you created the account and press Delete. No email is needed. Deleting your account removes your name, sign-in details, saves, results, share links and sign-in records from the live database at once. Server logs and recovery history age out as above. Saves in your own browser stay there until you clear them. A passkey stays on your device until you remove it in your device's settings.

**Lost access.** We hold no email, so we cannot reset a password or restore a lost passkey.

**Who else handles it.** Cloudflare hosts the site and database. If you use GitHub, Google, Discord, Microsoft, Facebook or Twitch, that service handles the sign-in and learns that you used this site.

**Cookies and storage.** One sign-in cookie, and your browser's storage for saves. No advertising or tracking cookies.

---

## Open points (for the Owner and Architect, not part of the note)

1. Deleting is self-serve at `/account/` (`colors/public/account/`, in every build). The game's own screens should link to it once they have sign-in. Someone who can no longer sign in cannot use it.
2. Name and contact: given by the Owner 27 Dec. The address will be public on the site and is in the public repo.
3. Rate limiting reads the IP address in memory, and Cloudflare processes visitor addresses as the host. Confirm the wording covers that for your audience.
4. Laws on children's data and on EU/UK visitors may require more (age statement, legal basis, a way to get a copy of one's data; there is no export today). Not reviewed.
5. Recheck "no tracking cookies" against the final site.

Account lines rewritten 31 Dec from the code (email, picture and tokens are dropped before anything is written; `server/test/signin.test.ts` checks every column). List only the services you actually switch on.

Checked 27 Dec by running a local server: deleting a save leaves its share link working and its season result stored, also after the 30-day purge; signing out removes the sign-in record. The log fields are from Cloudflare's documentation, not from a live deployment.

Sources in code: `server/src/auth.ts`, `server/src/store.ts` (`purgeExpired`, `deleteAccount`), `server/src/api.ts` (`SHARE_DAYS`). Host: [D1 Time Travel, 7 days on Free](https://developers.cloudflare.com/d1/reference/time-travel/), [logs, 7 days on Free](https://developers.cloudflare.com/observability/pricing/), [what logs record](https://developers.cloudflare.com/workers/observability/logs/workers-logs/).
