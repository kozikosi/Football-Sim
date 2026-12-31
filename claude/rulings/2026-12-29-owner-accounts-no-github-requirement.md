# Owner: accounts must not require GitHub (29 Dec 2026)

Owner's words (verbatim): "76 pancakes should ask the user to create an account through multiple possible means; i don’t think we should expect our users to have github accounts. they should be able to simply delete their 76 pancakes account without requiring github."

This supersedes "GitHub v1" as the only sign-in. Still in force: deleting needs no email (27 Dec).
Built 30-31 Dec (not deployed) after the second message below. Before that, `server/src/auth.ts` has GitHub (Google only if its secrets are set, untested); `/account/` offers GitHub only.

Findings (Architect, same day):
- Password hashing with better-auth 1.7.27 defaults: 56 ms CPU per hash on the cloud test box. Workers Free allows 10 ms per request. Cloudflare's own timing not measured.
- Cloudflare Email Sending on the Free plan sends only to verified addresses (developers.cloudflare.com/email-service), so email links cannot reach the public without paying.
- Passkey-first sign-up exists: `@better-auth/passkey` with `requireSession: false` and `resolveUser` (needs better-auth 1.7.32). CPU cost not measured.
- Google with a workers.dev address: not confirmed either way.

## Second message, same day
Owner's words (verbatim): "all possible ways. keep github but add all other logical options"

Built: GitHub, Google, Discord, Microsoft, Facebook, Twitch (each shown only when its keys are set), passkeys, username + password. Commits `835ce8b`, `6a213a6`.
Left out, Architect's judgment: Apple (needs a paid developer membership), X (paid API), emailed links (free plan cannot email the public). Architect's own choices, open to the Owner: no email stored for anyone; no password reset (there is no email); passwords are stretched in the browser because the server cannot afford it.
Independent review found seven problems (the worst: service tokens kept the email); all fixed and re-checked. Not tested: any real service, real devices' passkeys, Cloudflare processor time.
