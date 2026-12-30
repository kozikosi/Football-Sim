import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authOptions, authPathAllowed } from '../src/auth.ts';

const env = { DB: {}, BASE_URL: 'https://play.76pancakes.workers.dev', BETTER_AUTH_SECRET: 'x'.repeat(40), GITHUB_CLIENT_ID: 'gid', GITHUB_CLIENT_SECRET: 'gsec' };

test('auth config: only fully keyed services, no implicit merging, tokens encrypted, fixed origin', () => {
  const o = authOptions(env);
  assert.deepEqual(Object.keys(o.socialProviders), ['github']);
  assert.deepEqual(Object.keys(authOptions({ ...env, GOOGLE_CLIENT_ID: 'a', GOOGLE_CLIENT_SECRET: 'b' }).socialProviders), ['github', 'google']);
  assert.deepEqual(Object.keys(authOptions({ ...env, GOOGLE_CLIENT_ID: 'a' }).socialProviders), ['github'], 'half-configured Google stays off');
  assert.deepEqual([o.emailAndPassword.minPasswordLength, o.emailAndPassword.maxPasswordLength], [64, 64], 'only the stretched key fits');
  assert.equal(o.account.accountLinking.disableImplicitLinking, true);
  assert.equal(o.account.encryptOAuthTokens, true);
  assert.equal(o.baseURL, 'https://play.76pancakes.workers.dev');
  assert.equal(o.session.expiresIn, 30 * 86400);
  assert.equal(o.rateLimit.enabled, true, 'said outright: the library otherwise decides from NODE_ENV, which the deployed server may not set');
  assert.deepEqual(o.advanced.ipAddress.ipAddressHeaders, ['cf-connecting-ip'], 'the one address header a visitor cannot write');
});

test('auth allowlist: sign in, sign up, callbacks, passkey ceremonies, session, sign-out, and nothing else', () => {
  const yes: [string, string][] = [['POST', '/api/auth/sign-in/social'], ['POST', '/api/auth/sign-in/username'], ['POST', '/api/auth/sign-up/email'],
    ...['github', 'google', 'discord', 'microsoft', 'facebook', 'twitch'].map((p): [string, string] => ['GET', '/api/auth/callback/' + p]),
    ['GET', '/api/auth/passkey/generate-register-options'], ['GET', '/api/auth/passkey/generate-authenticate-options'], ['POST', '/api/auth/passkey/verify-registration'], ['POST', '/api/auth/passkey/verify-authentication'],
    ['GET', '/api/auth/get-session'], ['POST', '/api/auth/sign-out'], ['GET', '/api/auth/ok'], ['GET', '/api/auth/error']];
  const no: [string, string][] = [['GET', '/api/auth/sign-in/social'], ['POST', '/api/auth/callback/github'], ['GET', '/api/auth/callback/apple'], ['POST', '/api/auth/sign-in/email'], ['GET', '/api/auth/sign-up/email'],
    ['POST', '/api/auth/delete-user'], ['GET', '/api/auth/delete-user/callback'], ['POST', '/api/auth/change-email'], ['GET', '/api/auth/list-sessions'], ['GET', '/api/auth/passkey/list-user-passkeys'], ['POST', '/api/auth/passkey/delete-passkey'],
    ['POST', '/api/auth/link-social'], ['GET', '/api/auth/get-session/x'], ['GET', '/api/auth/'], ['GET', '/api/auth']];
  for (const [m, p] of yes) assert.ok(authPathAllowed(m, p), m + ' ' + p);
  for (const [m, p] of no) assert.ok(!authPathAllowed(m, p), m + ' ' + p);
});
