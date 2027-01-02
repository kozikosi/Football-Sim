// Sim to End (Owner, 1 Jan 2027): the CPU logic finishes every remaining pick, the user's included.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pool as players } from '../nfl/fixture.ts';
import { createStore, restoreDraft } from '../../src/sports/nfl/app/store.ts';
import { finishedRecord } from '../../src/ui/lib/port/simToEnd.ts';

const start = () => { const s = createStore(players); s.dispatch({ type: 'START', seed: 76, userTeam: 13 }); return s; };

test('fills every pick, keeps the picks already made, and LOADs as a finished draft', () => {
  const s = start(), before = s.getState().record!;
  const done = finishedRecord(before);
  assert.deepEqual(done.picks.slice(0, before.picks.length), before.picks);
  const d = restoreDraft(done);
  assert.equal(done.picks.length, d.order.length);
  s.dispatch({ type: 'LOAD', record: done });
  assert.equal(s.getState().error, null);
  assert.equal(s.getState().status, 'done');
});

test('same draft in, same result out; the input record is not changed', () => {
  const rec = start().getState().record!, copy = structuredClone(rec);
  assert.deepEqual(finishedRecord(rec), finishedRecord(rec));
  assert.deepEqual(rec, copy);
});

test('undo after Sim to End puts the user back on the clock', () => {
  const s = start();
  s.dispatch({ type: 'LOAD', record: finishedRecord(s.getState().record!) });
  s.dispatch({ type: 'UNDO' });
  assert.equal(s.getState().status, 'drafting');
});
