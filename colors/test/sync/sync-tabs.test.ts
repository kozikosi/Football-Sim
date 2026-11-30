// Several tabs of one browser: one localStorage, one sign-in cookie, one sync record. Found by server/scripts/sync-fuzz.ts (29 Nov 2026):
// each tab kept its own copy of the record, so a delete could come back and a save could reach another account.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSync } from '../../src/sync/sync.ts';
import type { SyncDeps, SyncTransport } from '../../src/sync/types.ts';
import type { SlotName } from '../../src/core/envelope.ts';
import { recordKey } from '../../src/sync/record.ts';
import { Clock, FakeServer, T0, env, memStorage, tabLock } from './fake.ts';

const K = (s: SlotName) => 'sim:nfl:slot:' + s;
const tick = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r)); };
function browser(local: Record<string, string> = {}) {
  const storage = memStorage(local), server = new FakeServer(), lock = tabLock();
  const tab = (over: Partial<SyncDeps> = {}) => {
    const clock = new Clock();
    const sync = createSync({ storage, transport: server, now: clock.now, setTimer: clock.setTimer, clearTimer: clock.clearTimer, newId: () => 'dev-1', random: () => 1, lock, ...over });
    const save = (s: SlotName, text: string, why: 'week' | 'edit' = 'week') => { storage.data.set(K(s), text); sync.notifySaved(s, why); };
    const del = (s: SlotName) => { storage.data.delete(K(s)); sync.notifyDeleted(s); };
    const focus = async () => { sync.onVisible(60_000); await sync.idle(); };
    return { sync, clock, save, del, focus };
  };
  const rec = () => JSON.parse(storage.data.get(recordKey('nfl')) ?? 'null');
  const saveId = (s: SlotName) => JSON.parse(storage.data.get(K(s)) ?? 'null')?.saveId ?? null;
  return { storage, server, lock, tab, rec, saveId };
}
/** The server, with one method that answers only after release(). */
function stalled(server: FakeServer, method: keyof SyncTransport) {
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  let open = false;
  const transport = new Proxy(server, {
    get: (t, k) => {
      const f = Reflect.get(t, k) as any;
      if (typeof f !== 'function') return f;
      return k === method ? async (...a: unknown[]) => { if (!open) await gate; return f.apply(t, a); } : f.bind(t);
    },
  }) as SyncTransport;
  return { transport, release: () => { open = true; release(); } };
}

/** The server, with one method that acts at once and answers only after release(): the reply is out of date when it arrives. */
function lateReply(server: FakeServer, method: keyof SyncTransport) {
  let release!: () => void;
  const gate = new Promise<void>((r) => { release = r; });
  let held = false;
  const transport = new Proxy(server, {
    get: (t, k) => {
      const f = Reflect.get(t, k) as any;
      if (typeof f !== 'function') return f;
      return k === method ? async (...a: unknown[]) => { const v = await f.apply(t, a); if (held) await gate; return v; } : f.bind(t);
    },
  }) as SyncTransport;
  return { transport, hold: () => { held = true; }, release: () => { held = false; release(); } };
}

test('tabs: what one tab notes in the sync record is not overwritten by the other', async () => {
  const w = browser(), a = w.tab(), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  a.save('A', env('A', 'one', 1)); await a.sync.idle();
  b.save('B', env('B', 'two', 1)); await b.sync.idle();
  assert.deepEqual(w.rec().serverRev, { A: 1, B: 1 });
});

test('tabs: a delete made in one tab is not undone by the other, even when the write it deletes never answered', async () => {
  const w = browser(), a = w.tab(), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  w.server.lose.add('put C'); a.save('C', env('C', 'gone', 1)); await a.sync.idle();
  b.del('C'); await b.sync.idle(); await a.focus(); await b.focus();
  assert.equal(w.saveId('C'), null); assert.equal(w.server.rows.get('C')!.deleted, true);
});

test('tabs: one tab at a time talks to the server', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave');
  const a = w.tab({ transport: slow.transport }), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  a.save('A', env('A', 'one', 1)); await tick();
  const before = w.server.calls.length;
  b.save('B', env('B', 'two', 1)); await tick();
  assert.equal(w.server.calls.length, before, 'the second tab waits for its turn');
  slow.release(); await a.sync.idle(); await b.sync.idle();
  assert.deepEqual([...w.server.rows.keys()].sort(), ['A', 'B']);
});

test('tabs: a delete made while another tab has its turn is kept and sent', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave');
  const a = w.tab({ transport: slow.transport }), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  w.server.lose.add('put C'); a.save('C', env('C', 'gone', 1)); await tick();
  b.del('C'); await tick();
  slow.release(); await a.sync.idle(); await b.sync.idle(); await a.focus();
  assert.equal(w.saveId('C'), null); assert.equal(w.server.rows.get('C')!.deleted, true);
});

test('tabs: a delete made while another tab is in the middle of a round is not refilled by that round', async () => {
  const w = browser({ [K('A')]: env('A', 's', 1) }), slow = stalled(w.server, 'listSaves');
  const a = w.tab({ transport: slow.transport }), b = w.tab();
  await b.sync.signIn('u1');
  const joining = a.sync.signIn('u1'); await tick();
  b.del('A'); await tick();
  slow.release(); await joining; await b.sync.idle();
  assert.equal(w.saveId('A'), null); assert.equal(w.server.rows.get('A')!.deleted, true);
});

test('tabs: a delete noted by a tab that closed before its turn is sent by another tab', async () => {
  const w = browser({ [K('A')]: env('A', 's', 1) }), a = w.tab();
  let closed = false;
  const b = w.tab({ lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  closed = true; b.del('A'); await tick();
  await a.focus();
  assert.equal(w.server.rows.get('A')!.deleted, true); assert.equal(w.saveId('A'), null);
});

test('tabs: a delete made in a tab still on the old account is never applied to the new account', async () => {
  const w = browser({ [K('A')]: env('A', 's', 1) }), a = w.tab(), b = w.tab();
  await a.sync.signIn('u1');
  b.sync.signOut(); await b.sync.signIn('u2'); await b.sync.resolveAccountSwitch({ action: 'adopt', slots: ['A'] });
  a.del('A'); await a.sync.idle(); await b.focus();
  assert.deepEqual(w.server.deletes, []); assert.equal(w.saveId('A'), 's', 'the new account’s save comes back to the browser');
});

test('tabs: a tab left open on the old account stops, writes nothing, and cannot take the browser back', async () => {
  const w = browser(), a = w.tab(), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  b.sync.signOut(); await b.sync.signIn('u2'); await b.sync.resolveAccountSwitch({ action: 'adopt', slots: [] });
  const sent = w.server.puts.length;
  a.save('C', env('C', 'later', 1)); await a.sync.idle();
  assert.equal(w.rec().userId, 'u2'); assert.equal(w.server.puts.length, sent);
  assert.deepEqual(a.sync.status(), { kind: 'off', reason: 'account-changed' });
  assert.equal((await a.sync.signIn('u1')).kind, 'needs-account-choice');
});

test('tabs: two sign-ins as different accounts at once: the second is not merged silently', async () => {
  const w = browser({ [K('A')]: env('A', 's', 1) }), a = w.tab(), b = w.tab();
  const [first, second] = await Promise.all([b.sync.signIn('u2'), a.sync.signIn('u1')]);
  assert.equal(first.kind, 'ok'); assert.deepEqual(second, { kind: 'needs-account-choice', deviceUserId: 'u2' });
  assert.equal(w.rec().userId, 'u2'); assert.equal(a.sync.status().kind, 'needs-account-choice');
});

test('tabs: a closing tab sends its unsent save without waiting for its turn', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave');
  const a = w.tab({ transport: slow.transport }), b = w.tab();
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  a.save('A', env('A', 'one', 1)); await tick();                   // a has the turn and is waiting for the server
  b.save('B', env('B', 'two', 1), 'edit'); b.sync.flush(); await tick();
  assert.equal(w.server.rows.get('B')?.envelope.saveId, 'two');
  slow.release(); await a.sync.idle(); await b.sync.idle(); await b.focus();
  assert.deepEqual(w.rec().serverRev, { A: 1, B: 1 }); assert.deepEqual(w.server.puts.map((p) => p.slot).sort(), ['A', 'B'], 'sent once each');
});

test('tabs: a save sent while closing whose reply never came is still recognised, so deleting it works', async () => {
  const w = browser();
  let closed = false;
  const a = w.tab({ lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1');
  closed = true; w.server.lose.add('put B'); a.save('B', env('B', 'two', 1), 'edit'); a.sync.flush(); await tick();
  const again = w.tab(); w.server.offline = true; await again.sync.signIn('u1');
  again.del('B'); await again.sync.idle(); w.server.offline = false; await again.focus();
  assert.equal(w.server.rows.get('B')!.deleted, true); assert.equal(w.saveId('B'), null);
});

test('tabs: when several slots are sent while closing, every one is remembered', async () => {
  const w = browser();
  let closed = false;
  const a = w.tab({ lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1');
  closed = true; w.server.lose.add('put A'); w.server.lose.add('put B'); w.server.lose.add('put C');
  for (const s of ['A', 'B', 'C'] as const) a.save(s, env(s, 'game-' + s, 1), 'edit');
  a.sync.flush(); await tick();
  const again = w.tab(); w.server.offline = true; await again.sync.signIn('u1');
  for (const s of ['A', 'B', 'C'] as const) again.del(s);
  await again.sync.idle(); w.server.offline = false; await again.focus();
  assert.deepEqual(['A', 'B', 'C'].map((s) => w.saveId(s as SlotName)), [null, null, null]);
});

test('tabs: a closing send made while another tab is in the middle of its turn is still remembered', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave');
  let closed = false;
  const a = w.tab({ transport: slow.transport });
  const b = w.tab({ lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  a.save('A', env('A', 'one', 1)); await tick();                                    // a is mid-turn, holding its copy of the record
  closed = true; w.server.lose.add('put B'); b.save('B', env('B', 'two', 1), 'edit'); b.sync.flush(); await tick();
  slow.release(); await a.sync.idle();                                              // a now writes the record back
  w.server.offline = true; a.del('B'); await a.sync.idle(); w.server.offline = false; await a.focus();
  assert.equal(w.server.rows.get('B')!.deleted, true); assert.equal(w.saveId('B'), null);
});

test('tabs: what the old account sent while closing is not noted in the new account’s record', async () => {
  const w = browser();
  let closed = false;
  const a = w.tab({ lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1');
  closed = true; w.server.lose.add('put B'); a.save('B', env('B', 'two', 1), 'edit'); a.sync.flush(); await tick();
  const b = w.tab(); await b.sync.signIn('u2'); w.server.offline = true; await b.sync.resolveAccountSwitch({ action: 'adopt', slots: [] });
  b.del('B'); await b.sync.idle();
  assert.equal(w.rec().userId, 'u2'); assert.equal(w.rec().pendingDelete?.B, undefined, 'nothing of the old account’s is waiting to be deleted');
});

test('tabs: a closing send still on its way when a round looks at the server is recognised when it lands', async () => {
  const w = browser(), late = lateReply(w.server, 'listSaves'), a = w.tab({ transport: late.transport });
  await a.sync.signIn('u1');
  a.save('C', env('C', 'first', 1)); await a.sync.idle();
  late.hold(); a.sync.onVisible(60_000); await tick();                              // the round has the server's answer from before the closing send
  a.save('C', env('C', 'second', 1), 'edit'); a.sync.flush(); await tick();
  a.save('C', env('C', 'third', 1), 'edit');                                        // a new game over the one just sent
  late.release(); await a.sync.idle();
  assert.deepEqual([w.saveId('A'), w.saveId('B')], [null, null], 'our own write is not mistaken for another device’s game and copied aside');
  assert.equal(w.server.rows.get('C')!.envelope.saveId, 'third');
});

/** Two tabs have the same save open; the second sends it again as it closes, and that request is slow to arrive. */
async function lateDuplicate(w: ReturnType<typeof browser>, a: ReturnType<ReturnType<typeof browser>['tab']>) {
  const slow = stalled(w.server, 'putSave');
  let closed = false;
  const b = w.tab({ transport: slow.transport, lock: (work) => (closed ? new Promise<never>(() => {}) : w.lock(work)) });
  await a.sync.signIn('u1'); await b.sync.signIn('u1');
  a.save('C', env('C', 'gone', 1)); await a.sync.idle();
  closed = true; b.sync.notifySaved('C', 'edit'); b.sync.flush(); await tick();
  return async () => { slow.release(); await tick(); };
}

test('tabs: a second copy of a save, still on its way from a closing tab, does not undo a later delete', async () => {
  const w = browser(), a = w.tab(), arrive = await lateDuplicate(w, a);
  await a.focus();                                                                  // the round sees the first copy while the second is still out
  await arrive();
  a.del('C'); await a.sync.idle(); await a.focus();
  assert.equal(w.saveId('C'), null); assert.equal(w.server.rows.get('C')!.deleted, true);
});

test('tabs: a closing tab’s copy that lands between the look and the delete is deleted too', async () => {
  const w = browser();
  let arrive = async () => {};
  const racing = new Proxy(w.server, {
    get: (t, k) => {
      const f = Reflect.get(t, k) as any;
      if (typeof f !== 'function') return f;
      return k === 'deleteSave' ? async (...x: unknown[]) => { await arrive(); return f.apply(t, x); } : f.bind(t);
    },
  }) as SyncTransport;
  const a = w.tab({ transport: racing });
  arrive = await lateDuplicate(w, a);
  a.del('C'); await a.sync.idle(); await a.focus();
  assert.equal(w.saveId('C'), null); assert.equal(w.server.rows.get('C')!.deleted, true);
});

const NOTE = 'sim:nfl:sync-closing:C';
const note = (w: ReturnType<typeof browser>): { f: string; base: number | null }[] => JSON.parse(w.storage.data.get(NOTE) ?? '{"sent":[]}').sent;

test('tabs: a closing send noted while a round is tidying the notes is not lost', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave');
  let during: (() => Promise<void>) | null = null;
  const storage = { ...w.storage, write: async (k: string, v: string) => { if (k === recordKey('nfl') && during) { const f = during; during = null; await f(); } return w.storage.write(k, v); } };
  const first = w.tab(); await first.sync.signIn('u1'); first.save('C', env('C', 'one', 1)); await first.sync.idle();
  const a = w.tab({ storage, transport: slow.transport }); await a.sync.signIn('u1');
  w.storage.data.set(NOTE, JSON.stringify({ userId: 'u1', sent: [{ f: 'long|1|gone', base: 0 }] }));   // spent: the server has moved past it
  a.save('C', env('C', 'two', 1), 'edit');
  during = async () => { a.sync.flush(); await tick(); };
  a.sync.onVisible(60_000); await tick(); await tick();
  assert.deepEqual(note(w).map((c) => c.f.split('|')[0]), ['two']);
});

test('tabs: a note about a write newer than the server’s answer is kept', async () => {
  const w = browser(), a = w.tab();
  await a.sync.signIn('u1'); a.save('C', env('C', 'one', 1)); await a.sync.idle();
  w.storage.data.set(NOTE, JSON.stringify({ userId: 'u1', sent: [{ f: 'next|1|soon', base: 2 }] }));     // sent over a copy this answer predates
  await a.focus();
  assert.equal(note(w).length, 1);
});

test('tabs: a tab told it is signed out stops there, in the middle of a round too', async () => {
  const w = browser(), a = w.tab();
  await a.sync.signIn('u1');
  w.storage.data.set(K('A'), env('A', 'one', 1)); w.storage.data.set(K('B'), env('B', 'two', 1));
  w.server.during.set('put A', () => { w.server.failures.push({ type: 'unauthenticated' }); });   // the cookie now belongs to someone else
  await a.focus();
  assert.deepEqual(a.sync.status(), { kind: 'off', reason: 'signed-out' });
  assert.equal(w.server.calls.includes('put B'), false);
});

test('tabs: a send made on hiding that fails is retried as usual when the page lives on', async () => {
  const w = browser(), a = w.tab();
  await a.sync.signIn('u1');
  w.server.offline = true; a.save('B', env('B', 'two', 1), 'edit'); a.sync.flush(); await a.sync.idle();
  w.server.offline = false; a.sync.onOnline(); await a.sync.idle();
  assert.equal(w.server.rows.get('B')!.envelope.saveId, 'two');
});

test('tabs: another account is never synced unless the change of account could be recorded', async () => {
  const w = browser({ [K('A')]: env('A', 's', 1) }), a = w.tab();
  await a.sync.signIn('u1'); a.sync.signOut();
  const full = { ...w.storage, write: async (k: string, v: string) => (k === recordKey('nfl') ? { ok: false as const, error: 'quota' } : w.storage.write(k, v)) };
  const b = w.tab({ storage: full });
  await b.sync.signIn('u2');
  const sent = w.server.calls.length;
  assert.equal((await b.sync.resolveAccountSwitch({ action: 'adopt', slots: ['A'] })).kind, 'failed');
  assert.equal(w.server.calls.length, sent); assert.equal(w.rec().userId, 'u1');
});

test('tabs: a browser that cannot write the sync record keeps syncing from memory', async () => {
  const w = browser();
  const full = { ...w.storage, write: async (k: string, v: string) => (k === recordKey('nfl') ? { ok: false as const, error: 'quota' } : w.storage.write(k, v)) };
  const a = w.tab({ storage: full });
  await a.sync.signIn('u1');
  a.save('A', env('A', 'one', 1)); await a.sync.idle(); a.save('A', env('A', 'one', 2, T0 + 1000)); await a.sync.idle();
  assert.equal(w.server.rows.get('A')!.envelope.saveRevision, 2); assert.notEqual(a.sync.status().kind, 'off');
});

test('tabs: when the record stops being writable, the newer copy in memory is the one used', async () => {
  const w = browser();
  let broken = false;
  const flaky = { ...w.storage, write: async (k: string, v: string) => (broken && k === recordKey('nfl') ? { ok: false as const, error: 'quota' } : w.storage.write(k, v)) };
  const a = w.tab({ storage: flaky });
  await a.sync.signIn('u1');
  broken = true; a.save('A', env('A', 'one', 1)); await a.sync.idle(); a.del('A'); await a.sync.idle(); await a.focus();
  assert.equal(w.server.rows.get('A')!.deleted, true); assert.equal(w.saveId('A'), null);
});

test('tabs: a closing send answered after the account changed leaves the new account’s record alone', async () => {
  const w = browser(), slow = stalled(w.server, 'putSave'), a = w.tab({ transport: slow.transport });
  await a.sync.signIn('u1');
  a.save('B', env('B', 'two', 1), 'edit'); a.sync.flush(); await tick();
  a.sync.signOut(); await a.sync.signIn('u2'); await a.sync.resolveAccountSwitch({ action: 'adopt', slots: [] });
  slow.release(); await tick(); await a.sync.idle();
  assert.equal(w.rec().userId, 'u2'); assert.deepEqual(w.rec().serverRev, {});
});

test('tabs: in a browser, the browser’s own lock is used without being asked for', async () => {
  const names: string[] = [];
  const g = globalThis as any, hadWindow = 'window' in g, locksBefore = Object.getOwnPropertyDescriptor(g.navigator, 'locks');
  g.window ??= {};
  Object.defineProperty(g.navigator, 'locks', { configurable: true, value: { request: (name: string, work: () => Promise<unknown>) => { names.push(name); return work(); } } });
  try {
    const clock = new Clock();
    const sync = createSync({ storage: memStorage(), transport: new FakeServer(), now: clock.now, setTimer: clock.setTimer, clearTimer: clock.clearTimer, newId: () => 'd' });
    await sync.signIn('u1');
    assert.ok(names.length > 0); assert.deepEqual([...new Set(names)], ['sim:nfl:sync-lock']);
  } finally {
    if (!hadWindow) delete g.window;
    if (locksBefore) Object.defineProperty(g.navigator, 'locks', locksBefore); else delete g.navigator.locks;
  }
});
