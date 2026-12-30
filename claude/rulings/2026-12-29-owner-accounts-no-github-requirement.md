# Owner: accounts must not require GitHub (29 Dec 2026)

Owner's words (verbatim): "76 pancakes should ask the user to create an account through multiple possible means; i don’t think we should expect our users to have github accounts. they should be able to simply delete their 76 pancakes account without requiring github."

This supersedes "GitHub v1" as the only sign-in. Still in force: deleting needs no email (27 Dec).
Not built yet. Waiting on the Owner to pick the sign-in methods. Today: `server/src/auth.ts` has GitHub (Google only if its secrets are set, untested); `/account/` offers GitHub only.

Findings (Architect, same day):
- Password hashing with better-auth 1.7.27 defaults: 56 ms CPU per hash on the cloud test box. Workers Free allows 10 ms per request. Cloudflare's own timing not measured.
- Cloudflare Email Sending on the Free plan sends only to verified addresses (developers.cloudflare.com/email-service), so email links cannot reach the public without paying.
- Passkey-first sign-up exists: `@better-auth/passkey` with `requireSession: false` and `resolveUser` (needs better-auth 1.7.32). CPU cost not measured.
- Google with a workers.dev address: not confirmed either way.
