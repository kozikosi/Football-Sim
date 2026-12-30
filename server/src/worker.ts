// The deployed entry point. Static assets are served by Cloudflare before this runs; `run_worker_first: ["/api/*"]` sends only /api/* here.
import { failure, handle, refusal } from './api.ts';
import { purgeExpired } from './store.ts';
import { authFor, authPathAllowed, signInMethods } from './auth.ts';
import type { AuthEnv } from './auth.ts';
import type { Env } from './api.ts';
import type { D1Like } from './d1.ts';

const json = (status: number, body: unknown): Response => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// Sign-in is open to anyone, so what it reads is bounded. A passkey answer is under 8 KB; a service's return address can carry a long code.
const MAX_AUTH_BODY = 16 * 1024, MAX_AUTH_QUERY = 4096;

export default {
  async fetch(req: Request, env: AuthEnv & Env): Promise<Response> {
    const url = new URL(req.url);
    // Every state-changing request must come from our own origin (CSRF defence in depth on top of SameSite=Lax), sign-in and sign-up included.
    if (req.method !== 'GET' && req.method !== 'HEAD' && req.headers.get('origin') !== new URL(env.BASE_URL).origin) return json(403, { error: 'bad-origin', message: 'cross-origin request refused' });
    if (req.method === 'GET' && url.pathname === '/api/sign-in-methods') return json(200, signInMethods(env));
    if (url.pathname.startsWith('/api/auth/') || url.pathname === '/api/auth') {
      if (!authPathAllowed(req.method, url.pathname)) return json(404, { error: 'not-found', message: 'unknown route' });
      if (url.search.length > MAX_AUTH_QUERY) return json(414, { error: 'too-long', message: 'request too long' });
      try {
        if (req.method === 'POST') {
          const bytes = await req.arrayBuffer();
          if (bytes.byteLength > MAX_AUTH_BODY) return json(413, { error: 'too-large', message: 'request too large' });
          req = new Request(req.url, { method: 'POST', headers: req.headers, body: bytes });
        }
        return (await refusal(env.DB)) ?? (await (await authFor(env)).handler(req));
      }
      catch (e) { return failure(e, new Date(), req); }
    }
    return handle(req, env, async (r) => (await (await authFor(env)).api.getSession({ headers: r.headers }))?.user.id ?? null);
  },
  // Cron trigger (wrangler.jsonc `triggers.crons`): daily cleanup of saves deleted 30+ days ago.
  async scheduled(_event: unknown, env: { DB: D1Like }): Promise<void> {
    await purgeExpired(env.DB, new Date());
  },
};
