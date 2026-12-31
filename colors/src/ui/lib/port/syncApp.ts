// port/syncApp.ts — S15 (C: accounts + sync shell surfaces). The framework-free composition of the
// Architect's client sync (port/sync/, his module byte-identical but for import lines) with the page:
//   • the REAL createSync over the REAL fetch transport and the REAL localStorage module — nothing mocked;
//   • the session glue his /account/ page uses (GET /api/auth/get-session, GET /api/sign-in-methods,
//     POST /api/auth/sign-in/social → {url}) — the shell never handles a credential itself: passkey and
//     password sign-in live on /account/ (his page); the shell renders the social buttons the host has
//     configured and links to /account/ for the rest and for account deletion (Owner ruling 2026-12-28);
//   • the page-lifecycle bindings his client-sync-module note names: pagehide → flush(), focus →
//     onVisible(hiddenForMs) after ≥ 60 s hidden, online → onOnline().
// Every failure is a value, never a throw: a host without the server (file://, a static host) reports
// 'unavailable' and the surface says so in plain words.
import { createSync, type SyncApi } from '../../../sync/sync.ts';
import type { SyncStatus, AccountChoice } from '../../../sync/types.ts';
import { createFetchTransport } from '../../../sync/transport.ts';
import { createLocalStorageModule } from './seam.ts';
import type { SlotName, Result } from './seam.ts';

export type Session = { state: 'in'; id: string; name: string } | { state: 'out' } | { state: 'unavailable' };
export type Methods = { social: string[]; passkey: boolean; password: boolean };
export type SyncApp = ReturnType<typeof createSyncApp>;

export const SYNC_LABEL: Record<SyncStatus['kind'], string> = {
  off: 'Sync off', idle: 'Synced', syncing: 'Syncing…', failed: 'Sync failed', paused: 'Sync paused, saving on this device', 'needs-account-choice': 'These saves belong to another account on this device.', 'newer-schema': 'A newer build’s save is on the server',
};
export const PROVIDER_NAME: Record<string, string> = { github: 'GitHub', google: 'Google', discord: 'Discord', microsoft: 'Microsoft', facebook: 'Facebook', twitch: 'Twitch' };

export function createSyncApp(input: { fetchFn?: typeof fetch; sport?: 'nfl'; onPulled?: (slot: SlotName) => void; onRemoved?: (slot: SlotName) => void } = {}) {
  const fetchFn: typeof fetch = input.fetchFn ?? ((...a: Parameters<typeof fetch>) => fetch(...a));
  const transport = createFetchTransport(fetchFn);
  const sync: SyncApi = createSync({
    storage: createLocalStorageModule(), transport,
    now: () => Date.now(), setTimer: (fn, ms) => setTimeout(fn, ms), clearTimer: (h) => clearTimeout(h as ReturnType<typeof setTimeout>),
    newId: () => crypto.randomUUID(),
    onPulled: input.onPulled, onRemoved: input.onRemoved,
  });

  // Where there is no server there is nothing to ask: file:// never fetches (a plain fetch there would
  // request file:///api/… and log a console error — the file:// zero-error law, caught by the boot probe's B4).
  const noServer = typeof location !== 'undefined' && location.protocol === 'file:';
  async function session(): Promise<Session> {
    if (noServer) return { state: 'unavailable' };
    try {
      const r = await fetchFn('/api/auth/get-session', { credentials: 'same-origin' });
      if (r.status === 404) return { state: 'unavailable' };
      if (!r.ok) return { state: 'out' };
      const j = await r.json() as { user?: { id?: unknown; name?: unknown } } | null;
      const u = j?.user ?? (j as { id?: unknown; name?: unknown } | null);
      return u && typeof u.id === 'string' ? { state: 'in', id: u.id, name: String(u.name ?? '') } : { state: 'out' };
    } catch { return { state: 'unavailable' }; }
  }
  async function methods(): Promise<Methods | null> {
    if (noServer) return null;
    try {
      const r = await fetchFn('/api/sign-in-methods', { credentials: 'same-origin' });
      if (!r.ok) return null;
      const j = await r.json() as Partial<Methods> | null;
      if (!j || !Array.isArray(j.social)) return null;
      return { social: j.social.filter((x): x is string => typeof x === 'string'), passkey: j.passkey !== false, password: j.password !== false };
    } catch { return null; }
  }
  async function socialUrl(provider: string): Promise<Result<{ url: string }>> {
    if (noServer) return { ok: false, error: 'accounts are not available on this host' };
    try {
      const r = await fetchFn('/api/auth/sign-in/social', { method: 'POST', credentials: 'same-origin', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ provider, callbackURL: '/' }) });
      const j = await r.json().catch(() => null) as { url?: unknown } | null;
      return r.ok && typeof j?.url === 'string' ? { ok: true, value: { url: j.url } } : { ok: false, error: 'the sign-in service answered ' + r.status };
    } catch (e) { return { ok: false, error: e instanceof Error ? e.message : 'network error' }; }
  }
  /** Sign the sync module in for the session's account (or leave it signed out). Call after session(). */
  async function attach(s: Session): Promise<SyncStatus> {
    if (s.state === 'in') await sync.signIn(s.id); else sync.signOut();
    return sync.status();
  }
  /** The page-lifecycle bindings. Returns the unbind function. */
  function bind(win: Pick<Window, 'addEventListener' | 'removeEventListener'> = window): () => void {
    let hiddenAt = 0;
    const onHide = () => { hiddenAt = Date.now(); sync.flush(); };                         // pagehide: push every dirty slot now (keepalive)
    const onShow = () => { const hidden = hiddenAt ? Date.now() - hiddenAt : 0; hiddenAt = 0; sync.onVisible(hidden); };   // focus: pull after ≥ 60 s hidden
    const onVis = () => { if (document.visibilityState === 'hidden') onHide(); else onShow(); };
    const onOnline = () => sync.onOnline();
    const onPageshow = () => onShow();
    win.addEventListener('pagehide', onHide); win.addEventListener('pageshow', onPageshow); win.addEventListener('focus', onShow);
    win.addEventListener('online', onOnline); document.addEventListener('visibilitychange', onVis);
    return () => { win.removeEventListener('pagehide', onHide); win.removeEventListener('pageshow', onPageshow); win.removeEventListener('focus', onShow); win.removeEventListener('online', onOnline); document.removeEventListener('visibilitychange', onVis); };
  }
  const resolve = (c: AccountChoice) => sync.resolveAccountSwitch(c);
  return { sync, session, methods, socialUrl, attach, bind, resolve };
}
