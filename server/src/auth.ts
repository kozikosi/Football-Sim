// Better Auth wiring (contract section 4; Owner 29 Dec: every practical way to sign up, none requiring GitHub).
// Outside services appear only when BOTH their keys are set. Passkeys and username + password need no outside service.
// No email address is ever stored: every account gets a placeholder under users.invalid, so nothing can be merged, guessed or leaked by email.
import { betterAuth } from 'better-auth';
import { APIError, createAuthMiddleware, getSessionFromCtx } from 'better-auth/api';
import { username } from 'better-auth/plugins/username';
import { passkey } from '@better-auth/passkey';

export const SOCIAL = ['github', 'google', 'discord', 'microsoft', 'facebook', 'twitch'] as const;
export type Social = (typeof SOCIAL)[number];

export type AuthEnv = {
  DB: unknown;                       // the D1 binding; Better Auth detects it (batch/exec/prepare) and uses its built-in D1 dialect
  BASE_URL: string;                  // fixed public origin (a var, not derived from the request). Passkeys are tied to its hostname.
  BETTER_AUTH_SECRET: string;        // `wrangler secret put`, set by the Owner, 32+ random bytes
} & { [K in `${Uppercase<Social>}_CLIENT_ID` | `${Uppercase<Social>}_CLIENT_SECRET`]?: string };

const keysOf = (env: AuthEnv, p: Social): { clientId: string; clientSecret: string } | null => {
  const up = p.toUpperCase() as Uppercase<Social>, clientId = env[`${up}_CLIENT_ID`], clientSecret = env[`${up}_CLIENT_SECRET`];
  return clientId && clientSecret ? { clientId, clientSecret } : null;
};
export const signInMethods = (env: AuthEnv) => ({ social: SOCIAL.filter((p) => keysOf(env, p) !== null), passkey: true, password: true });

const placeholder = (kind: string, id: unknown): string => `${kind}-${String(id).toLowerCase()}@users.invalid`;
// Each service's stable account id. The email and picture it sends are dropped here, before anything is written.
const ID_OF: Record<Social, string> = { github: 'id', google: 'sub', discord: 'id', microsoft: 'oid', facebook: 'id', twitch: 'sub' };
// Ask each service for a sign-in and a name, and nothing else: nothing here uses an email address.
const only = (...scope: string[]) => ({ disableDefaultScope: true, scope });
const EXTRA: Record<Social, Record<string, unknown>> = {
  github: only('read:user'),
  google: only('openid', 'profile'),
  discord: only('identify'),
  microsoft: { ...only('openid', 'profile'), tenantId: 'common', disableProfilePhoto: true },
  facebook: only('public_profile'),
  twitch: { ...only('openid'), claims: ['preferred_username'] },
};
// A service's tokens can carry the email and picture, and nothing here ever calls a service again: none of them is stored.
const NO_TOKENS = { accessToken: null, refreshToken: null, idToken: null, accessTokenExpiresAt: null, refreshTokenExpiresAt: null };

// What each sign-in request may contain. Everything else is refused, not ignored: the library accepts many more fields (a token sign-in,
// extra permissions, free-form data it then stores), and a hook cannot remove a field, only reject the request.
const FIELDS: Record<string, readonly string[]> = {
  '/sign-in/social': ['provider', 'callbackURL', 'errorCallbackURL', 'newUserCallbackURL'],
  '/sign-up/email': ['username', 'name', 'email', 'password'],
  '/sign-in/username': ['username', 'password'],
  '/passkey/verify-registration': ['response', 'createSession'],
  '/passkey/verify-authentication': ['response'],
};
const utf8Hex = (s: string): string => hex(new TextEncoder().encode(s));
function socialProviders(env: AuthEnv): Record<string, unknown> {
  return Object.fromEntries(SOCIAL.flatMap((p) => {
    const keys = keysOf(env, p);
    return keys ? [[p, { ...keys, ...EXTRA[p], mapProfileToUser: (profile: Record<string, unknown>) => ({ email: placeholder(p, profile[ID_OF[p]] ?? profile.sub), emailVerified: false, image: undefined }) }]] : [];
  }));
}

// Password accounts. The browser stretches the password (PBKDF2, 600,000 rounds, colors/public/account/account.js) and sends the 64-hex result,
// because doing that here would take about 56 ms and the free plan allows 10 per request. The server keeps a salted hash of what it receives.
const STRETCHED = /^[0-9a-f]{64}$/;
const hex = (b: ArrayBuffer | Uint8Array): string => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
const digest = async (salt: string, key: string): Promise<string> => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + key)));
const password = {
  hash: async (key: string) => { const salt = hex(crypto.getRandomValues(new Uint8Array(16))); return `s1$${salt}$${await digest(salt, key)}`; },
  verify: async ({ hash, password: key }: { hash: string; password: string }) => {
    const [v, salt, want] = hash.split('$');
    if (v !== 's1' || !salt || !want) return false;
    const got = await digest(salt, key);
    let diff = got.length ^ want.length;
    for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ want.charCodeAt(i);
    return diff === 0;
  },
};

const PASSKEY_ADD_MINUTES = 10;   // adding a passkey to an existing account needs a sign-in this recent
function passkeys(env: AuthEnv) {
  const origin = new URL(env.BASE_URL);
  return passkey({
    rpID: origin.hostname, rpName: '76 Pancakes', origin: origin.origin,
    authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
    registration: {
      requireSession: false,
      // Nothing is written here: the account is created only after the passkey has been checked.
      resolveUser: async ({ context }: { context?: string | null }) => ({ id: crypto.randomUUID(), name: cleanName(context), displayName: cleanName(context) }),
      afterVerification: async ({ ctx, user }) => {
        const session = await getSessionFromCtx(ctx);
        if (session) {
          if (Date.now() - new Date(session.session.createdAt).getTime() > PASSKEY_ADD_MINUTES * 60000) throw new APIError('FORBIDDEN', { message: 'Sign out and in again, then add the passkey.' });
          return;
        }
        const made = await ctx.context.internalAdapter.createUser({ name: user.name, email: placeholder('pk', user.id), emailVerified: false });
        return { userId: made.id };
      },
    },
  });
}
const cleanName = (s: unknown): string => (typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 40) : '') || 'Player';

export function authOptions(env: AuthEnv) {
  return {
    database: env.DB as never,
    baseURL: env.BASE_URL,
    basePath: '/api/auth',
    secret: env.BETTER_AUTH_SECRET,
    emailAndPassword: { enabled: true, minPasswordLength: 64, maxPasswordLength: 64, password },
    account: { accountLinking: { disableImplicitLinking: true } },
    databaseHooks: {
      account: {
        create: { before: async (data: Record<string, unknown>) => ({ data: { ...data, ...NO_TOKENS } }) },
        update: { before: async (data: Record<string, unknown>) => ({ data: { ...data, ...NO_TOKENS } }) },
      },
    },
    socialProviders: socialProviders(env),
    plugins: [username(), passkeys(env)],
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        const allowed = FIELDS[ctx.path];
        if (!allowed) return;
        const b = (ctx.body ?? {}) as Record<string, unknown>;
        const extra = Object.keys(b).filter((k) => !allowed.includes(k));
        if (extra.length) throw new APIError('BAD_REQUEST', { message: 'This request has a field that is not accepted: ' + extra[0].slice(0, 40) });
        // Username sign-up arrives on the library's email route: require the username and set the email and name ourselves.
        if (ctx.path !== '/sign-up/email') return;
        if (typeof b.username !== 'string' || !b.username) throw new APIError('BAD_REQUEST', { message: 'Choose a username.' });
        if (typeof b.password !== 'string' || !STRETCHED.test(b.password)) throw new APIError('BAD_REQUEST', { message: 'This password was not prepared by the sign-up page.' });
        return { context: { body: { username: b.username, password: b.password, name: b.username, email: placeholder('u', utf8Hex(b.username.toLowerCase())) } } };
      }),
      // The library labels a new passkey with the account's email, which here is a placeholder: show the player's name instead.
      after: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== '/passkey/generate-register-options') return;
        const options = ctx.context.returned as { user?: { name: string; displayName: string } } | undefined;
        if (!options?.user) return;
        const session = await getSessionFromCtx(ctx);
        const name = cleanName(session ? session.user.name : (ctx.query as { context?: string } | undefined)?.context);
        return ctx.json({ ...options, user: { ...options.user, name, displayName: name } });
      }),
    },
    session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },   // 30 days, refreshed at most once a day (one D1 row write)
    // Per-address limit on /api/auth/* (sign-in: 3 in 10 seconds). Counted in each server instance's memory, so it slows a hammering visitor
    // and costs no database rows; it is not a hard global limit. The address is the one Cloudflare itself writes.
    rateLimit: { enabled: true },
    // The library would otherwise read every table's layout on the first request of each fresh server instance. That is processor time and database
    // calls (50 allowed per request) for a question already answered: a test holds the migration file to the installed library, and src/schema.ts
    // refuses to serve a database that is behind.
    advanced: { ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] }, database: { validateSchema: false } },
  };
}

// The ONLY auth routes reachable from outside. The library ships ~40 (change-email, delete-user, link-social, list-passkeys...);
// none of them is wanted at v1, so the Worker forwards nothing outside this list (a test enforces it, end to end).
export const AUTH_ALLOW: readonly [string, RegExp][] = [
  ['POST', /^\/api\/auth\/sign-in\/(social|username)$/],
  ['POST', /^\/api\/auth\/sign-up\/email$/],   // username sign-up (see the hook above)
  ['GET', /^\/api\/auth\/callback\/(github|google|discord|microsoft|facebook|twitch)$/],
  ['GET', /^\/api\/auth\/passkey\/generate-(register|authenticate)-options$/],
  ['POST', /^\/api\/auth\/passkey\/verify-(registration|authentication)$/],
  ['GET', /^\/api\/auth\/get-session$/],
  ['POST', /^\/api\/auth\/sign-out$/],
  ['GET', /^\/api\/auth\/(ok|error)$/],
];
export const authPathAllowed = (method: string, path: string): boolean => AUTH_ALLOW.some(([m, re]) => m === method && re.test(path));

export const makeAuth = (env: AuthEnv) => betterAuth(authOptions(env));

// The server cannot sign anyone in without its own secret. Left to itself the library falls back to a default that is printed in its public
// source (it refuses that default only when NODE_ENV says production), so this is refused here, before the library is built.
export class NotConfigured extends Error { override name = 'NotConfigured'; }
const PUBLIC_DEFAULT = 'better-auth-secret-12345678901234567890';
function requireSecret(env: AuthEnv): void {
  const s = env.BETTER_AUTH_SECRET;
  if (!s || s.length < 32 || s === PUBLIC_DEFAULT) throw new NotConfigured('BETTER_AUTH_SECRET is missing, shorter than 32 characters, or the library default; set it with `wrangler secret put BETTER_AUTH_SECRET`');
}

// Building the library costs several milliseconds and the free plan allows 10 per request, so one instance is kept per environment.
// It is kept only after its own setup has finished: a request must never wait on a promise another request started (workerd refuses that).
const built = new WeakMap<AuthEnv, ReturnType<typeof makeAuth>>();
export async function authFor(env: AuthEnv): Promise<ReturnType<typeof makeAuth>> {
  const hit = built.get(env);
  if (hit) return hit;
  requireSecret(env);
  const auth = makeAuth(env);
  await auth.$context;
  built.set(env, auth);
  return auth;
}
