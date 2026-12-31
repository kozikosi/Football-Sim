// port/seam.ts — THE ONE DOOR (M1). The ONLY file in the shell that imports src/engine/**.
// Everything the shell needs from the frozen snapshot crosses here, typed and named. The engine is
// consumed byte-identical to the pin — never forked, never patched, never re-implemented.
//   M1  one door   — grep "engine/" over src/lib/**/*.svelte returns zero hits; screens import this folder.
//   M2  one directory — delete src/engine/ and every error roots HERE (a missing module in one file).
//   M3  the swap test — replace src/engine/ with a new pin's snapshot, build + battery, zero edits here.
//   M4  the contract — SNAPSHOT.md (repo root) carries the pin, the sha256s, and the re-pin procedure.
//   M5  a thin seam — the app-touch count is measured in the battery (MERGE-GUIDE.md §seam).
import { createStore, freezePool, thawPool, parseRecord, restoreDraft, saveTo, loadFrom, SAVE_KEY, draftOrder } from '../../../sports/nfl/app/store.ts';
import type { Store, DraftStoreState, DraftStoreAction, SaveRecord, Status } from '../../../sports/nfl/app/store.ts';
import type { Player } from '../../../sports/nfl/engine/players.ts';
import { buildPool } from '../../../sports/nfl/engine/players.ts';
import { newDraft, DEFAULT_CONFIG, snakeOrder, openSlots, candidates, cpuChoose, applyPick, roundOf, runDraft } from '../../../sports/nfl/engine/draft.ts';
import type { DraftState, DraftConfig, Pick, Roster, Candidate } from '../../../sports/nfl/engine/draft.ts';
import { boardVM, slotLabel } from '../../../sports/nfl/view/draftBoard.ts';
import type { BoardVM, BoardRowVM, BoardHeaderVM, BoardSort, AlsoFitVM } from '../../../sports/nfl/view/draftBoard.ts';
import { goneOdds, goneChance } from '../../../sports/nfl/engine/goneodds.ts';
import type { GoneOdds } from '../../../sports/nfl/engine/goneodds.ts';
import { lineupFor, optimalLineup, adviseLineup, placementOf, valueOf, EMPTY_OVR, WINS_PER_UNIT } from '../../../sports/nfl/engine/lineup.ts';
import type { Lineup, Assignment } from '../../../sports/nfl/engine/lineup.ts';
import { fit, FLEX, EMERGENCY_PENALTY } from '../../../sports/nfl/engine/flex.ts';
import { SLOTS, SLOT_IDS, fieldSlots, DL5_SHARE } from '../../../sports/nfl/engine/slots.ts';
import type { SlotId, SlotDef, Dest, Unit } from '../../../sports/nfl/engine/slots.ts';
import { TEAMS, TEAM_BY_NAME, DIVS, divisionTeams } from '../../../sports/nfl/engine/league.ts';
import type { TeamDef, Conf, Div } from '../../../sports/nfl/engine/league.ts';
import { TEAM_COLORS } from '../../../sports/nfl/view/teamColors.ts';
import { buildPool as _bp } from '../../../sports/nfl/engine/players.ts';
import { teamRatings, spotsOf, leagueBaseline, spotsFromRecord } from '../../../sports/nfl/engine/ratings.ts';
import type { Ratings, Spot, RatingKey } from '../../../sports/nfl/engine/ratings.ts';
import { returnerRating, returnerCandidates, pickReturner } from '../../../sports/nfl/engine/returner.ts';
import { netPts, slotWins, WEIGHT_UNIT_WINS } from '../../../sports/nfl/engine/value.ts';
import { makeRng, forkSeed } from '../../../core/rng.ts';
import type { Rng } from '../../../core/rng.ts';
import { startSeason, playWeek, fixtures, gameSeed, gameLabel, roundOfWeek, isFinished, table } from '../../../sports/nfl/engine/seasonrun.ts';
import type { RunState, Score } from '../../../sports/nfl/engine/seasonrun.ts';
import { simulateSeason, initialRanks, tds } from '../../../sports/nfl/engine/season.ts';
import type { SeasonResult, GameLog, LeagueTeam, Round, Record3 } from '../../../sports/nfl/engine/season.ts';
import { buildSchedule } from '../../../sports/nfl/engine/schedule.ts';
import type { Game } from '../../../sports/nfl/engine/schedule.ts';
import { seedPlayoffs } from '../../../sports/nfl/engine/standings.ts';
import type { Played, Seeding } from '../../../sports/nfl/engine/standings.ts';
import { newSeasonStats, addBox, leaders, seasonAwards, LEADER_KEYS } from '../../../sports/nfl/engine/awards.ts';
import type { SeasonStats, SeasonLine, Awards } from '../../../sports/nfl/engine/awards.ts';
import { buildBoxScore, lineOf, pointsOf, STAT_KEYS, blankStats } from '../../../sports/nfl/engine/boxscore.ts';
import type { BoxScore, PlayerLine, StatKey, Stats, GameSide } from '../../../sports/nfl/engine/boxscore.ts';
import { buildRecap, nickname, statLine, gradeOf, offensePts, defensePts } from '../../../sports/nfl/engine/recap.ts';
import type { Recap, RecapLine, TurnoverLine, StarLine } from '../../../sports/nfl/engine/recap.ts';
import { matchupModel, DEFAULT_PLAN } from '../../../sports/nfl/engine/matchup.ts';
import type { Matchup } from '../../../sports/nfl/engine/matchup.ts';
import type { Base } from '../../../sports/nfl/engine/slots.ts';
import { simulateGame } from '../../../sports/nfl/engine/drives.ts';
import type { GameResult } from '../../../sports/nfl/engine/drives.ts';
import { gameFeed } from '../../../sports/nfl/app/feed.ts';
import type { GameFeed, DriveEvent, ScoreKind, Conv } from '../../../sports/nfl/app/feed.ts';
import { serialize, restore, assertSlotMatchesKey } from '../../../sports/nfl/app/saves.ts';
import type { AnyEnvelope, DraftPayload, WeekPayload, SeasonPayload, DraftEnvelope, WeekEnvelope, SeasonEnvelope, GameScore, FrozenPlayer, FrozenPoolRow, DraftPick } from '../../../sports/nfl/app/saves.ts';
import { hydrateWeek, hydrateSeasonConsistency } from '../../../sports/nfl/app/hydrate.ts';
import type { HydrateResult } from '../../../sports/nfl/app/hydrate.ts';
import { toWeekPayload, fromWeekPayload, userGameSeed } from '../../../sports/nfl/app/weekmap.ts';
import type { LoadedWeek, WeekContext, MapResult } from '../../../sports/nfl/app/weekmap.ts';
import { userOutcome, statsDue } from '../../../sports/nfl/app/outcome.ts';
import type { UserOutcome } from '../../../sports/nfl/app/outcome.ts';
import { sha256Hex } from '../../../core/hash.ts';
import { createLocalStorageModule } from '../../../platform/localstorage.ts';
import type { StorageModule } from '../../../core/app.ts';
import { sportKey } from '../../../core/keys.ts';
import { SLOT_NAMES, SCHEMA_VERSION } from '../../../core/envelope.ts';
import type { SlotName, SaveMeta } from '../../../core/envelope.ts';
import { showInt, showDecimal, goneDisplay, ONE_DECIMAL_KINDS } from '../../../sports/nfl/engine/display.ts';
import type { OneDecimalKind } from '../../../sports/nfl/engine/display.ts';
import { stamps, drift, engineVersion } from '../../../sports/nfl/app/versions.ts';
import type { Drift } from '../../../sports/nfl/app/versions.ts';
import { teamIdentity } from '../../../sports/nfl/engine/plans.ts';
import type { Identity, Projection } from '../../../sports/nfl/engine/plans.ts';
import type { Plan, OffPlan, DefPlan } from '../../../sports/nfl/engine/specs.ts';
import type { PlanState } from '../../../sports/nfl/app/appstate.ts';

// ---------- re-exports: the contract surface the shell compiles against ----------
// S15 (Wave 4, the Architect's wiring §4): the boot loader's needs cross here too — the shell copies
// colors/src/boot/dataset-asset.ts to port/datasetAsset.ts and points ITS imports at this file, so the
// one-door law (M1b) holds for the loader as well. Nothing goes inside src/engine.
import { parseCsv } from '../../../sports/nfl/engine/players.ts';
import { formatIds, syncIds } from '../../../sports/nfl/engine/playerids.ts';
import type { IdRow } from '../../../sports/nfl/engine/playerids.ts';
import { TEAMS_N } from '../../../sports/nfl/engine/draft.ts';
import { dataVersion } from '../../../sports/nfl/app/versions.ts';
import { noDataset, DATASET_USER_KEY } from '../../../sports/nfl/app/dataset.ts';
import type { DatasetRow } from '../../../sports/nfl/app/dataset.ts';
import type { DatasetLoader, LoadedDataset, Result } from '../../../core/app.ts';
// S15 (C — account sync): the sync module's needs cross here too (parseEnvelope + the envelope types)
import { parseEnvelope } from '../../../core/envelope.ts';
import type { Envelope, SportId } from '../../../core/envelope.ts';
export type {
  // draft store
  // draft store
  Store, DraftStoreState, DraftStoreAction, SaveRecord, Status,
  // players + pool
  Player, FrozenPoolRow, FrozenPlayer,
  // draft
  DraftState, DraftConfig, Pick, Roster, Candidate,
  // board
  BoardVM, BoardRowVM, BoardHeaderVM, BoardSort, AlsoFitVM, GoneOdds,
  // lineup / slots
  Lineup, Assignment, SlotId, SlotDef, Dest, Unit, Base,
  // league
  TeamDef, Conf, Div,
  // ratings
  Ratings, Spot, RatingKey,
  // season
  RunState, Score, SeasonResult, GameLog, LeagueTeam, Round, Record3, Game,
  Played, Seeding,
  // awards / box / recap
  SeasonStats, SeasonLine, Awards, BoxScore, PlayerLine, StatKey, Stats, GameSide,
  Recap, RecapLine, TurnoverLine, StarLine,
  // matchup / drives / feed
  Matchup, GameResult, GameFeed, DriveEvent, ScoreKind, Conv,
  // saves
  AnyEnvelope, DraftPayload, WeekPayload, SeasonPayload, DraftEnvelope, WeekEnvelope, SeasonEnvelope,
  GameScore, DraftPick,
  HydrateResult, LoadedWeek, WeekContext, MapResult, UserOutcome,
  StorageModule, SlotName, SaveMeta, OneDecimalKind, Drift, Identity, Projection, Plan, OffPlan, DefPlan, PlanState,
  Rng,
  // the boot loader (S15 / Wave 4)
  DatasetRow, DatasetLoader, LoadedDataset, Result, IdRow,
  // account sync (S15)
  Envelope, SportId,
};
export {
  // draft store (the only DraftStoreState/DraftStoreAction, F1)
  createStore, freezePool, thawPool, parseRecord, restoreDraft, saveTo, loadFrom, SAVE_KEY,
  // P-317: the store's own order builder — the shell never computes the order itself
  draftOrder,
  // draft engine (newDraft carries the ORDER param — P-317's seam)
  newDraft, DEFAULT_CONFIG, snakeOrder, openSlots, candidates, cpuChoose, applyPick, roundOf, runDraft,
  // board
  boardVM, slotLabel, goneOdds, goneChance,
  // lineup
  lineupFor, optimalLineup, adviseLineup, placementOf, valueOf, EMPTY_OVR, WINS_PER_UNIT, fit, FLEX, EMERGENCY_PENALTY,
  SLOTS, SLOT_IDS, fieldSlots, DL5_SHARE,
  // league + colors
  TEAMS, TEAM_BY_NAME, DIVS, divisionTeams, TEAM_COLORS,
  // ratings
  buildPool, teamRatings, spotsOf, leagueBaseline, spotsFromRecord, returnerRating, returnerCandidates, pickReturner,
  netPts, slotWins, WEIGHT_UNIT_WINS,
  // rng
  makeRng, forkSeed,
  // season stepping (the week stepper's engine half)
  startSeason, playWeek, fixtures, gameSeed, gameLabel, roundOfWeek, isFinished, table,
  simulateSeason, initialRanks, tds, buildSchedule, seedPlayoffs,
  // awards / box / recap
  newSeasonStats, addBox, leaders, seasonAwards, LEADER_KEYS,
  buildBoxScore, lineOf, pointsOf, STAT_KEYS, blankStats,
  buildRecap, nickname, statLine, gradeOf, offensePts, defensePts,
  // game-level
  matchupModel, teamIdentity, DEFAULT_PLAN, simulateGame, gameFeed,
  // saves + hydration
  serialize, restore, assertSlotMatchesKey, hydrateWeek, hydrateSeasonConsistency,
  toWeekPayload, fromWeekPayload, userGameSeed, userOutcome, statsDue,
  createLocalStorageModule, sportKey, SLOT_NAMES, SCHEMA_VERSION,
  // display + versions
  showInt, showDecimal, goneDisplay, ONE_DECIMAL_KINDS, stamps, drift, engineVersion, sha256Hex,
  // the boot loader (S15 / Wave 4): parseCsv/formatIds/syncIds/TEAMS_N/dataVersion/noDataset/DATASET_USER_KEY
  parseCsv, formatIds, syncIds, TEAMS_N, dataVersion, noDataset, DATASET_USER_KEY,
  // account sync (S15)
  parseEnvelope,
};

// ---------- the port object (what controllers consume; keeps one import in the bindings) ----------
export const engine = {
  createStore, freezePool, thawPool, parseRecord, restoreDraft, draftOrder,
  newDraft, DEFAULT_CONFIG, snakeOrder, openSlots, roundOf,
  boardVM, slotLabel, goneOdds, goneChance, lineupFor, fit, SLOTS, SLOT_IDS, fieldSlots,
  TEAMS, TEAM_BY_NAME, DIVS, divisionTeams, TEAM_COLORS,
  buildPool, teamRatings, spotsOf, leagueBaseline, returnerRating, netPts,
  makeRng, forkSeed,
  startSeason, playWeek, fixtures, gameSeed, isFinished, roundOfWeek, table,
  simulateSeason, initialRanks, tds, seedPlayoffs, gameLabel,
  newSeasonStats, addBox, leaders, seasonAwards, buildBoxScore, blankStats, STAT_KEYS,
  buildRecap, statLine, matchupModel, teamIdentity, simulateGame, gameFeed,
  serialize, restore, assertSlotMatchesKey, hydrateWeek, hydrateSeasonConsistency,
  toWeekPayload, fromWeekPayload, userGameSeed, userOutcome, statsDue,
  createLocalStorageModule, sportKey, SLOT_NAMES, SCHEMA_VERSION,
  showInt, showDecimal, goneDisplay, stamps, drift, engineVersion,
};
export type EnginePort = typeof engine;
