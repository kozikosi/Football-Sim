// A season is recorded the moment the user is out (engine rule, 1 Nov), not only after the Super Bowl.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pool as players } from '../nfl/fixture.ts';
import { createStore } from '../../src/sports/nfl/app/store.ts';
import { finishedRecord } from '../../src/ui/lib/port/simToEnd.ts';
import { TEAMS, startSeason, playWeek, isFinished, userOutcome, parseEnvelope, serialize } from '../../src/ui/lib/port/seam.ts';
import { parsePayload } from '../../src/sports/nfl/app/saves.ts';
import { ratedLeagueOfRecord, rostersOfRecord } from '../../src/ui/lib/port/feedVM.ts';
import { seasonPayloadFromSession } from '../../src/ui/lib/port/seasonSession.ts';
import { factOfSeason, withSeason, parseLedger, emptyLedger } from '../../src/ui/lib/port/legends.ts';
import { deriveRun } from '../../../server/src/derive.ts';

test('every team that goes out before the final week gives a record the server accepts, equal to the final one', () => {
  const store = createStore(players);
  store.dispatch({ type: 'START', seed: 76, userTeam: 13 });
  const rec = finishedRecord(store.getState().record!);
  const league = ratedLeagueOfRecord(rec), rosters = rostersOfRecord(rec);
  let s = startSeason(league, { seed: 76, year: 2027 });
  const early = new Map<string, ReturnType<typeof seasonPayloadFromSession>>();
  while (!isFinished(s)) {
    s = playWeek(league, s).state;
    if (isFinished(s)) break;
    for (const [i, t] of TEAMS.entries()) {
      if (early.has(t.name) || userOutcome(s, t.name) === null) continue;
      early.set(t.name, seasonPayloadFromSession(s, t.name, rosters[i]!));
    }
  }
  assert.equal(early.size, 30);                                   // all but the two Super Bowl teams
  const row = (name: string, p: unknown) => {
    const meta = { engineVersion: 'e', dataVersion: 'd', saveId: 'id-' + name, saveRevision: 1, createdAt: '2027-01-02T00:00:00.000Z' };
    const outer = parseEnvelope(JSON.parse(serialize('season', 'C', meta, p as never, new Date('2027-01-02T00:00:00.000Z'))));
    assert.ok(outer.ok);
    const inner = parsePayload(outer.value as never);
    assert.ok(inner.ok, inner.ok ? '' : inner.message);
    const d = deriveRun(inner.value as never);
    assert.ok(d.ok, d.ok ? '' : d.message);
    return d.row;
  };
  for (const [i, t] of TEAMS.entries()) {
    const p = early.get(t.name);
    if (!p) continue;
    assert.equal(p.statsRecorded, true);
    assert.equal(p.userOutcome, userOutcome(s, t.name));          // never "missed playoffs" for a playoff loser
    assert.deepEqual(row(t.name, p), row(t.name, seasonPayloadFromSession(s, t.name, rosters[i]!)));
  }
});

test('one season is one legend entry, however often it is recorded', () => {
  const p = { seed: 1, year: 2027, run: 0, userTeam: 'X', roster: [], table: [], userResults: [], champion: '', userOutcome: 'missed-playoffs', statsRecorded: true } as const;
  const first = withSeason(emptyLedger(), factOfSeason(p as never, '2027-01-02T00:00:00.000Z', 'save-1:0'));
  const again = withSeason(parseLedger(JSON.stringify(first.ledger)), factOfSeason(p as never, '2027-01-03T00:00:00.000Z', 'save-1:0'));
  assert.equal(again.added, false);
  assert.equal(withSeason(first.ledger, factOfSeason(p as never, '2027-01-03T00:00:00.000Z', 'save-1:1')).added, true);
});
