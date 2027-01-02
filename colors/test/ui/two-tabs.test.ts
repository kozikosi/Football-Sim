// Two tabs share one localStorage. A tab never overwrites a save that changed since it last saw it (2 Jan 2027).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LocalStorageModule, SAVE_CHANGED } from '../../src/platform/localstorage.ts';

const K = 'sim:nfl:autosave:draft';
function fakeStorage(init: Record<string, string> = {}): Storage {
  const m = new Map(Object.entries(init));
  return { get length() { return m.size; }, key: (i) => [...m.keys()][i] ?? null, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, v); }, removeItem: (k) => { m.delete(k); }, clear: () => m.clear() };
}
const tab = (ls: Storage) => new LocalStorageModule(ls, { guard: true });

test('the tab that did not see the other write is refused, and the other save stays', async () => {
  const ls = fakeStorage({ [K]: 'start' }), a = tab(ls), b = tab(ls);
  assert.equal((await b.write(K, 'b1')).ok, true);
  assert.deepEqual(await a.write(K, 'a1'), { ok: false, error: SAVE_CHANGED });
  assert.equal(ls.getItem(K), 'b1');
  assert.equal((await b.write(K, 'b2')).ok, true);            // the writer goes on writing
});
test('a key that did not exist when the page loaded is covered too', async () => {
  const ls = fakeStorage(), a = tab(ls), b = tab(ls);
  await b.write(K, 'b1');
  assert.equal((await a.write(K, 'a1')).ok, false);
});
test('reading shows the tab the new copy; take-over is the explicit choice to replace it', async () => {
  const ls = fakeStorage(), a = tab(ls), b = tab(ls);
  await b.write(K, 'b1');
  await a.read(K);
  assert.equal((await a.write(K, 'a1')).ok, true);
  assert.equal((await b.write(K, 'b2')).ok, false);
  b.takeOver();
  assert.equal((await b.write(K, 'b2')).ok, true);
});
test('a save removed by another tab is not silently brought back', async () => {
  const ls = fakeStorage({ [K]: 'x' }), a = tab(ls), b = tab(ls);
  await b.remove(K);
  assert.equal((await a.write(K, 'a1')).ok, false);
  assert.equal(ls.getItem(K), null);
});
test('without the guard (sync, tools) writes go through as before', async () => {
  const ls = fakeStorage(), a = new LocalStorageModule(ls), b = new LocalStorageModule(ls);
  await b.write(K, 'b1');
  assert.equal((await a.write(K, 'a1')).ok, true);
});
