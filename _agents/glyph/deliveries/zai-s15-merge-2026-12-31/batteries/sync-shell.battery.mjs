/* sync-shell.battery.mjs — S15 (C): the account + sync SURFACE's laws, measured against the Architect's
 * REAL client sync (src/lib/port/sync/sync.ts — his module, import lines only differ) over an in-memory
 * transport + storage. Nothing here mocks sync.ts: every status the AccountPanel can render is reached by
 * driving the module the way the page drives it (signIn, notifySaved, notifyDeleted, flush, onVisible,
 * resolveAccountSwitch), and the shell's own glue (syncApp.bind, SYNC_LABEL, the slot hooks) is under test.
 *
 *   SY1  signed out → off/never-signed-in · label "Sync off"
 *   SY2  signIn + a slot save → debounced PUT carries the WHOLE envelope; idle with lastSyncedAt set
 *   SY3  503 sync-paused → paused (untilMs from Retry-After) · label "Sync paused, saving on this device"
 *   SY4  a network failure → failed, retriable → retried with backoff → idle again
 *   SY5  a second account over held saves → needs-account-choice; heldSlots names them; "Keep separate" →
 *        off/signed-out (the Architect's Wave 4 §5 wording: sync OFF for the second account, saves untouched)
 *   SY6  another tab moves the browser to another account → off/account-changed (the reload-or-sign-in notice)
 *   SY7  426 newer-schema → newer-schema naming the slot (never overwritten)
 *   SY8  flush() on pagehide pushes every dirty slot NOW with keepalive
 *   SY9  onVisible pulls only after ≥ 60 s hidden
 *   SY10 syncApp.bind(): pagehide → flush, online → onOnline, focus after a hidden gap → onVisible
 *   SY11 a slot delete → DELETE with the server_rev base; the rung-back is kept server-side
 *   SY12 the slot hooks: saveDraftSlot / saveWeekSlot / saveSeasonSlot each fire notifySaved with the reason
 *   SY13 a host without the server: session() → unavailable, methods() → null (no throw)
 * Run: node --import ./scripts/node-port-register.mjs batteries/sync-shell.battery.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (p) => path.join(ROOT, p);
const { createSync, DEBOUNCE_MS } = await import(P('src/lib/port/sync/sync.ts'));
const { createSyncApp, SYNC_LABEL } = await import(P('src/lib/port/syncApp.ts'));
const savesApp = await import(P('src/lib/port/savesApp.ts'));
const seam = await import(P('src/lib/port/seam.ts'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- an in-memory storage (the StorageModule contract) ----
function memStorage() {
  const m = new Map();
  return {
    m,
    read: async (k) => ({ ok: true, value: m.has(k) ? m.get(k) : null }),
    write: async (k, t) => { m.set(k, t); return { ok: true, value: undefined }; },
    remove: async (k) => { m.delete(k); return { ok: true, value: undefined }; },
    keys: async (prefix = '') => ({ ok: true, value: [...m.keys()].filter((k) => k.startsWith(prefix)).sort() }),
    entries: async (prefix = '') => ({ ok: true, value: [...m.entries()].filter(([k]) => k.startsWith(prefix)).sort() }),
  };
}
// ---- a scripted transport (the SyncTransport contract): every call recorded, answers set per test ----
function fakeTransport() {
  const calls = [];
  const t = {
    calls,
    put: async () => ({ ok: true, value: { serverRev: 1, archived: false } }),
    del: async () => ({ serverRev: 2 }),
    list: async () => [],
    get: async () => null,
    history: async () => [],
    expectUser: (id) => { calls.push(['expectUser', id]); },
    listSaves: async () => { calls.push(['listSaves']); return { ok: true, value: await t.list() }; },
    getSave: async (s, slot) => { calls.push(['getSave', slot]); return { ok: true, value: await t.get(slot) }; },
    putSave: async (s, slot, req, opts) => { calls.push(['putSave', slot, req, opts?.keepalive === true]); const v = await t.put(slot, req); return v.ok ? { ok: true, value: v.value } : { ok: false, failure: v.failure }; },
    postRuns: async () => ({ ok: true, value: { inserted: 0, ignored: 0 } }),
    deleteSave: async (s, slot, base) => { calls.push(['deleteSave', slot, base]); return { ok: true, value: await t.del(slot) }; },
    listHistory: async (s, slot) => { calls.push(['listHistory', slot]); return { ok: true, value: await t.history(slot) }; },
    restoreSave: async () => ({ ok: true, value: { serverRev: 3 } }),
    getStats: async () => ({ ok: true, value: {} }),
    deleteAccount: async () => { calls.push(['deleteAccount']); return { ok: true, value: { deleted: true } }; },
    createShare: async () => ({ ok: true, value: { id: 'i', token: 't', expiresAt: '' } }),
    revokeShare: async () => ({ ok: true, value: { revoked: true } }),
    getShare: async () => ({ ok: true, value: null }),
  };
  return t;
}
// fast timers: the module's 10 s debounce and backoffs run 1/200 here; `now` is real
const fast = () => { const h = new Map(); let n = 0; return {
  setTimer: (fn, ms) => { const id = ++n; h.set(id, setTimeout(fn, Math.max(1, ms / 200))); return id; },
  clearTimer: (id) => { clearTimeout(h.get(id)); h.delete(id); },
}; };
const mk = (storage, transport, extra = {}) => {
  const t = fast();
  return createSync({ storage, transport, now: () => Date.now(), newId: () => 'dev-' + Math.random().toString(36).slice(2, 8), ...t, ...extra });
};
// a REAL envelope, built by the engine's own serialize — a hand-built one lacking createdAt is refused as
// corrupt (measured: "envelope: bad createdAt"), and the module then correctly never pushes it
const env = (saveId, rev, savedAt, slot = 'A') => seam.serialize('draft', slot, { engineVersion: seam.engineVersion(), dataVersion: 'sha256:d', saveId, saveRevision: rev, createdAt: savedAt }, { seed: 1, userTeam: 0, picks: [], pool: [] }, new Date(savedAt));
const slotA = 'sim:nfl:slot:A';
const recKey = 'sim:nfl:sync';

test('SY1 signed out → off/never-signed-in; the chip reads "Sync off"', () => {
  const s = mk(memStorage(), fakeTransport());
  assert.deepEqual(s.status(), { kind: 'off', reason: 'never-signed-in' });
  assert.equal(SYNC_LABEL[s.status().kind], 'Sync off');
});

test('SY2 signIn + a slot save → ONE debounced PUT of the WHOLE envelope, then idle with lastSyncedAt', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  await st.write(slotA, env('s1', 3, '2026-12-31T00:00:00Z'));
  assert.deepEqual(await s.signIn('u1'), { kind: 'ok' });
  await sleep(120);
  // the sign-in whole-sync already pushed the existing local copy (an unmoved server → this device's copy
  // is pushed — the Architect's 2026-11-27 change 3, awaiting the Owner's ratification); count from there
  const atSignIn = tr.calls.filter((c) => c[0] === 'putSave').length;
  assert.equal(atSignIn, 1, 'the sign-in pushed the local copy once: ' + JSON.stringify(tr.calls.map((c) => c[0])));
  s.notifySaved('A', 'edit'); s.notifySaved('A', 'edit');   // two notifies coalesce into ONE push
  await sleep(120);
  const puts = tr.calls.filter((c) => c[0] === 'putSave').slice(atSignIn);
  assert.equal(puts.length, 1, 'coalesced: ' + JSON.stringify(tr.calls.map((c) => c[0])));
  assert.equal(puts[0][1], 'A');
  const e = JSON.parse(JSON.stringify(puts[0][2].envelope));
  assert.equal(e.saveId, 's1'); assert.equal(e.saveRevision, 3);   // whole envelopes, never a field merge
  assert.equal(puts[0][3], false, 'an ordinary edit is not keepalive');
  assert.equal(s.status().kind, 'idle'); assert.equal(typeof s.status().lastSyncedAt, 'number');
  assert.ok(tr.calls.some((c) => c[0] === 'expectUser' && c[1] === 'u1'));
  s.signOut();
});

test('SY3 503 sync-paused → paused with untilMs from Retry-After; the label names it', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  tr.put = async () => ({ ok: false, failure: { type: 'paused', retryAfterSec: 3600 } });
  await st.write(slotA, env('s1', 1, '2026-12-31T00:00:00Z'));
  await s.signIn('u1'); s.notifySaved('A', 'week');
  await sleep(120);
  const stt = s.status();
  assert.equal(stt.kind, 'paused'); assert.ok(stt.untilMs > Date.now() + 3_500_000);
  assert.equal(SYNC_LABEL.paused, 'Sync paused, saving on this device');
  s.signOut();
});

test('SY4 a network failure → failed (retriable) → retried → idle', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  let n = 0; tr.put = async () => { n++; return n <= 8 ? { ok: false, failure: { type: 'transient', message: 'network error' } } : { ok: true, value: { serverRev: 1, archived: false } }; };
  await st.write(slotA, env('s1', 1, '2026-12-31T00:00:00Z'));
  await s.signIn('u1');   // the sign-in push fails (attempt 1) → failed, retriable → the backoff retry (attempt 2) fails too → the chip still says failed
  await sleep(80);
  const f = s.status();
  assert.equal(f.kind, 'failed'); assert.equal(f.retriable, true); assert.equal(f.slot, 'A'); assert.equal(f.reason, 'network error');
  await sleep(900);       // the backoff ladder (1 s, 2 s, 4 s … at 1/200) reaches a good attempt
  assert.equal(s.status().kind, 'idle', 'the retry landed: ' + JSON.stringify(s.status()));
  assert.ok(tr.calls.filter((c) => c[0] === 'putSave').length >= 3, 'retried with backoff: ' + tr.calls.filter((c) => c[0] === 'putSave').length + ' attempts');
  s.signOut();
});

test('SY5 a second account over local saves → needs-account-choice; adopt A leaves B held ("on this device only"); Keep separate → off/signed-out, saves untouched', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  await st.write(slotA, env('s1', 2, '2026-12-31T00:00:00Z'));
  await st.write('sim:nfl:slot:B', seam.serialize('draft', 'B', { engineVersion: seam.engineVersion(), dataVersion: 'sha256:d', saveId: 's2', saveRevision: 1, createdAt: '2026-12-31T00:00:00Z' }, { seed: 2, userTeam: 1, picks: [], pool: [] }, new Date('2026-12-31T00:00:00Z')));
  await st.write(recKey, JSON.stringify({ version: 1, userId: 'u1', deviceId: 'd', serverRev: { A: 5 }, runsSent: [] }));   // u1 synced here once
  const r = await s.signIn('u2');
  assert.equal(r.kind, 'needs-account-choice', JSON.stringify(r));
  assert.equal(s.status().kind, 'needs-account-choice');
  assert.equal(SYNC_LABEL['needs-account-choice'], 'These saves belong to another account on this device.');
  assert.deepEqual(await s.resolveAccountSwitch({ action: 'adopt', slots: ['A'] }), { kind: 'ok' });
  await sleep(120);
  assert.deepEqual(s.heldSlots(), ['B'], 'the slot NOT adopted is held — never sent to this account');
  assert.equal(tr.calls.filter((c) => c[0] === 'putSave').map((c) => c[1]).join(','), 'A', 'only the adopted slot was pushed');
  s.signOut();
  // Keep separate, on a fresh browser state
  const st2 = memStorage(), tr2 = fakeTransport(); const s2 = mk(st2, tr2);
  await st2.write(slotA, env('s1', 2, '2026-12-31T00:00:00Z'));
  await st2.write(recKey, JSON.stringify({ version: 1, userId: 'u1', deviceId: 'd', serverRev: { A: 5 }, runsSent: [] }));
  assert.equal((await s2.signIn('u2')).kind, 'needs-account-choice');
  assert.deepEqual(await s2.resolveAccountSwitch({ action: 'keep-separate' }), { kind: 'ok' });
  assert.deepEqual(s2.status(), { kind: 'off', reason: 'signed-out' }, 'Keep separate = sync OFF for the second account (the Architect, Wave 4 §5)');
  assert.ok((await st2.read(slotA)).value !== null, 'the local save is untouched');
  assert.equal(tr2.calls.filter((c) => c[0] === 'putSave').length, 0, 'nothing was ever sent for the second account');
});

test('SY6 another tab moves this browser to another account → off/account-changed', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  await st.write(slotA, env('s1', 1, '2026-12-31T00:00:00Z'));
  await s.signIn('u1');
  await sleep(50);
  await sleep(80);        // u1's own sign-in push lands first (legitimate: it is u1's session)
  const before = tr.calls.filter((c) => c[0] === 'putSave').length;
  await st.write(recKey, JSON.stringify({ version: 1, userId: 'u9', deviceId: 'd', serverRev: {}, runsSent: [] }));   // the other tab's sign-in
  s.notifySaved('A', 'edit');
  await sleep(120);
  assert.deepEqual(s.status(), { kind: 'off', reason: 'account-changed' });
  assert.equal(tr.calls.filter((c) => c[0] === 'putSave').length, before, 'nothing was sent after the browser moved to another account');
});

test('SY7 426 newer-schema → newer-schema naming the slot; the local copy is never overwritten', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  tr.put = async () => ({ ok: false, failure: { type: 'rejected', status: 426, code: 'newer-schema', message: 'newer' } });
  await st.write(slotA, env('s1', 1, '2026-12-31T00:00:00Z'));
  await s.signIn('u1'); s.notifySaved('A', 'edit');
  await sleep(120);
  assert.deepEqual(s.status(), { kind: 'newer-schema', slot: 'A' });
  assert.equal(SYNC_LABEL['newer-schema'], 'A newer build’s save is on the server');
  s.signOut();
});

test('SY8 flush() on pagehide pushes every dirty slot NOW, keepalive', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  for (const sl of ['A', 'B', 'C']) await st.write('sim:nfl:slot:' + sl, env('s-' + sl, 1, '2026-12-31T00:00:00Z', sl));
  await s.signIn('u1'); await sleep(100);   // the sign-in pushes settle first (not keepalive)
  for (const sl of ['A', 'B', 'C']) s.notifySaved(sl, 'edit');
  s.flush();   // the page is closing: no waiting for the debounce
  await sleep(60);
  const puts = tr.calls.filter((c) => c[0] === 'putSave' && c[3] === true);
  assert.deepEqual(puts.map((p) => p[1]).sort(), ['A', 'B', 'C']);
  assert.ok(puts.every((p) => p[3] === true), 'every closing write is keepalive');
  s.signOut();
});

test('SY9 onVisible pulls only after the page was hidden ≥ 60 s', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  await s.signIn('u1'); await sleep(40);
  const before = tr.calls.filter((c) => c[0] === 'listSaves').length;
  s.onVisible(30_000); await sleep(60);
  assert.equal(tr.calls.filter((c) => c[0] === 'listSaves').length, before, 'a short absence does not pull');
  s.onVisible(61_000); await sleep(60);
  assert.ok(tr.calls.filter((c) => c[0] === 'listSaves').length > before, 'a long absence pulls');
  s.signOut();
});

test('SY10 syncApp.bind(): pagehide → flush, online → onOnline, focus after a hidden gap → onVisible', async () => {
  const app = createSyncApp({ fetchFn: async () => new Response(null, { status: 404 }) });
  const seen = [];
  app.sync.flush = () => seen.push('flush'); app.sync.onOnline = () => seen.push('online'); app.sync.onVisible = (ms) => seen.push('visible:' + (ms >= 60_000 ? 'long' : 'short'));
  const listeners = new Map();
  const win = { addEventListener: (n, f) => listeners.set(n, f), removeEventListener: (n) => listeners.delete(n) };
  const docListeners = new Map();
  const hadDoc = typeof document !== 'undefined';   // the battery runs without a DOM: a stand-in document for the visibilitychange binding
  if (!hadDoc) globalThis.document = { addEventListener: (n, f) => docListeners.set(n, f), removeEventListener: (n) => docListeners.delete(n), visibilityState: 'visible' };
  const unbind = app.bind(win);
  listeners.get('pagehide')(); await sleep(0); listeners.get('online')();
  await sleep(0); listeners.get('focus')();   // focus with no hidden gap → onVisible(0) → short
  assert.deepEqual(seen, ['flush', 'online', 'visible:short']);
  unbind();
  assert.equal(listeners.size, 0, 'unbind removes every window listener');
  if (!hadDoc) delete globalThis.document;
});

test('SY11 a slot delete → DELETE with the last-seen server_rev as base; nothing is pushed for it', async () => {
  const st = memStorage(), tr = fakeTransport(); const s = mk(st, tr);
  await st.write(slotA, env('s1', 1, '2026-12-31T00:00:00Z'));
  await s.signIn('u1'); s.notifySaved('A', 'edit'); await sleep(100);   // synced at serverRev 1
  await st.remove(slotA);
  s.notifyDeleted('A');
  await sleep(120);
  const dels = tr.calls.filter((c) => c[0] === 'deleteSave');
  assert.equal(dels.length, 1); assert.equal(dels[0][1], 'A'); assert.equal(dels[0][2], 1, 'the base is the server_rev last seen');
  s.signOut();
});

test('SY12 the slot hooks: every slot save notifies the sync module with its reason', async () => {
  const st = memStorage(); const seen = [];
  const storage = savesApp.storage;   // the real module (localStorage under Node 24 has no window → an in-memory fallback)
  const meta = { engineVersion: seam.engineVersion(), dataVersion: 'sha256:x', saveId: 'sid', saveRevision: 1, createdAt: new Date().toISOString() };
  const pool = [[ 'nfl-p1', 'A', 'QB', 'X', 80, 80, 80, 0 ]];
  savesApp.slotHooks.onSaved = (slot, reason) => seen.push([slot, reason]);
  const now = new Date();
  assert.equal(await savesApp.saveDraftSlot('A', { seed: 1, userTeam: 0, picks: [], pool }, meta, now), '');
  assert.equal(await savesApp.saveWeekSlot('B', { seed: 1, year: 2027, run: 0, gameSeed: 1, nextWeek: 1, userTeam: 'X', roster: Array.from({ length: 32 }, (_, i) => ({ id: 'nfl-p' + i, name: 'P' + i, pos: 'QB', role: 'QB', team: 'X', ovr: 70, spd: 70, str: 70, freeAgent: false })), ratings: {}, schedule: [], scores: [], plan: null, statsRecorded: false }, meta, now), '');
  assert.equal(await savesApp.saveSeasonSlot('C', { seed: 1, year: 2027, run: 0, userTeam: 'X', roster: Array.from({ length: 32 }, (_, i) => ({ id: 'nfl-p' + i, name: 'P' + i, pos: 'QB', role: 'QB', team: 'X', ovr: 70, spd: 70, str: 70, freeAgent: false })), table: [], userResults: [], champion: 'X', userOutcome: 'champion', statsRecorded: true }, meta, now), '');
  savesApp.slotHooks.onSaved = undefined;
  assert.deepEqual(seen, [['A', 'edit'], ['B', 'week'], ['C', 'elimination']]);
});

test('SY13 a host without the server: session() → unavailable, methods() → null — no throw', async () => {
  const app = createSyncApp({ fetchFn: async () => new Response(null, { status: 404 }) });
  assert.deepEqual(await app.session(), { state: 'unavailable' });
  assert.equal(await app.methods(), null);
  assert.deepEqual(await app.attach({ state: 'out' }), { kind: 'off', reason: 'signed-out' }, 'attach(out) signs the module out — the chip then reads "Signed out — saves stay on this device"');
  assert.equal((await app.socialUrl('github')).ok, false);
});

console.log(`== SYNC SHELL BATTERY · debounce ${DEBOUNCE_MS} ms (run at 1/200) · the REAL createSync over an in-memory transport ==`);
