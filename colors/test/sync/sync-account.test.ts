// Deleting the account from the game (contract section 4, DELETE /api/account).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSync } from '../../src/sync/sync.ts';
import { Clock, FakeServer, env, memStorage } from './fake.ts';

const K = 'sim:nfl:slot:A', REC = 'sim:nfl:sync';
function setup() {
  const server = new FakeServer(), clock = new Clock(), storage = memStorage({ [K]: env('A', 's1', 2) });
  let n = 0;
  const sync = createSync({ storage, transport: server, now: clock.now, setTimer: clock.setTimer, clearTimer: clock.clearTimer, newId: () => 'dev-' + ++n });
  return { server, storage, sync };
}

test('after deleting the account nothing more is sent, and the next account is asked before this device\'s saves go to it', async () => {
  const { server, storage, sync } = setup();
  await sync.signIn('u1');
  assert.deepEqual(await sync.deleteAccount(), { ok: true, value: undefined });
  assert.deepEqual(sync.status(), { kind: 'off', reason: 'signed-out' });
  assert.ok(storage.data.has(K), 'the save stays on the device');
  const before = server.calls.length;
  sync.notifySaved('A', 'week'); await sync.idle();
  assert.equal(server.calls.length, before);
  assert.deepEqual(await sync.signIn('u2'), { kind: 'needs-account-choice', deviceUserId: 'u1' });
  assert.equal(server.rows.size, 0, 'nothing uploaded without the player saying so');
});

test('a delete that does not get through changes nothing here, and says why', async () => {
  const { server, storage, sync } = setup();
  await sync.signIn('u1');
  const record = storage.data.get(REC);
  server.offline = true;
  assert.deepEqual(await sync.deleteAccount(), { ok: false, error: 'offline' });
  assert.notEqual(sync.status().kind, 'off');
  assert.equal(storage.data.get(REC), record);
  server.offline = false;
  assert.equal(server.rows.size, 1);
});

test('signed out, there is no account to delete and nothing is asked of the server', async () => {
  const { server, sync } = setup();
  assert.deepEqual(await sync.deleteAccount(), { ok: false, error: 'sign in first' });
  assert.deepEqual(server.calls, []);
});

test('signing out while the delete is on its way still reports that the account was deleted', async () => {
  const { server, sync } = setup();
  await sync.signIn('u1');
  server.during.set('delete account', () => sync.signOut());
  assert.deepEqual(await sync.deleteAccount(), { ok: true, value: undefined });
});
