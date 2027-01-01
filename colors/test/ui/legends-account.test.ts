// What a signed-in account adds to the Legends screen (GET /api/stats byFranchise, folded over this device's seasons).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bestTier, careerOf, legendsByTeam, mergeServerFold, type SeasonFact } from '../../src/ui/lib/port/legends.ts';

const team = (over: Record<string, number> = {}) => ({ runs: 1, titles: 0, superBowls: 0, playoffs: 0, playoffWins: 0, perfect: 0, bestWins: 9, bestLosses: 8, bestTies: 0, ...over });
const fold = (byFranchise: Record<string, ReturnType<typeof team>>) => ({ byFranchise });
const device = (over: Partial<SeasonFact> = {}): SeasonFact => ({ team: 'Bears', year: 2026, w: 12, l: 5, t: 0, outcome: 'wild-card', playoffWins: 0, playoffGames: 1, perfect: false, at: '2026-12-01T00:00:00.000Z', ...over });

test('each medal is earned from the account alone', () => {
  const tier = (o: Record<string, number>) => bestTier('Bears', mergeServerFold([], fold({ Bears: team(o) })));
  assert.equal(tier({}), null);
  assert.equal(tier({ playoffs: 1 }), 'bronze');
  assert.equal(tier({ playoffs: 1, playoffWins: 1 }), 'silver');
  assert.equal(tier({ playoffs: 1, playoffWins: 3, superBowls: 1, titles: 1 }), 'gold');
  assert.equal(tier({ playoffs: 1, playoffWins: 3, superBowls: 1, titles: 1, perfect: 1 }), 'legendary');
});

test('legendary belongs to the team that went 20-0, with any number of teams on the account', () => {
  const m = mergeServerFold([], fold({ Bears: team({ playoffs: 1, titles: 1, perfect: 1 }), Lions: team({ playoffs: 1 }) }));
  assert.equal(bestTier('Bears', m), 'legendary');
  assert.equal(bestTier('Lions', m), 'bronze');
});

test('the best record and season count come from real seasons, never invented ones', () => {
  const [row] = legendsByTeam(mergeServerFold([], fold({ Bears: team({ runs: 4, playoffs: 1, bestWins: 13, bestLosses: 3, bestTies: 1 }) })));
  assert.deepEqual([row.seasons, row.bestW, row.bestL, row.bestT], [4, 13, 3, 1]);
});

test('seasons on this device are not counted twice, and the better record wins', () => {
  const [row] = legendsByTeam(mergeServerFold([device()], fold({ Bears: team({ runs: 3, playoffs: 2, bestWins: 14, bestLosses: 3 }) })));
  assert.deepEqual([row.seasons, row.bestW, row.bestL], [3, 14, 3]);
  const [local] = legendsByTeam(mergeServerFold([device(), device({ at: '2026-12-02T00:00:00.000Z' })], fold({ Bears: team({ runs: 1 }) })));
  assert.deepEqual([local.seasons, local.bestW, local.bestL], [2, 12, 5], 'this device may be ahead of the account');
});

test('account entries never appear in the season-by-season list', () => {
  assert.equal(careerOf(mergeServerFold([device()], fold({ Bears: team({ playoffs: 1 }) }))).length, 1);
});
