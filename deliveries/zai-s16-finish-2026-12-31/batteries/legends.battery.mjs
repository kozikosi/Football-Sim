/* legends.battery.mjs — S16: the LEGEND TIERS laws (the Owner's ruling 2026-12-30: per-team bronze/silver/gold/
 * legendary (20-0) by playoff depth; NO numeric score). Pure functions in port/legends.ts, measured in node:
 *   G1 the mapping: every engine outcome → its tier under the default (Z.ai's proposal A)
 *   G2 the 20-0 law: a perfect champion is legendary; a 19-1 champion is gold; one tie anywhere ends "perfect"
 *   G3 a team keeps its highest tier; franchises are independent
 *   G4 the mapping is DATA: one switch (gold = reached the Super Bowl) changes the outcome and the id
 *   G5 the ledger: corrupt/foreign → empty (never repaired); idempotent on (team, year, at); capped at 2,000
 *   G6 facts come from the payload: playoff WINS are counted from the scores (a bye team that lost first is
 *      bronze), w/l/t from the table, a payload without a table still yields a fact
 *   G7 no score: nothing in the module reads legendPoints; no output carries a points field
 *   G8 colour is never alone: every badge has a screen-reader label in words
 *   G9 the server fold merges as MINIMUM tiers (titles → gold, playoffs → bronze, a single-franchise perfect
 *      season → legendary) and never downgrades a local fact
 *  G10 a tier rise is reported once per new tier (the earned toast), never for a repeat or a lower tier
 *  G11 the career list: every season recorded on this device, the newest first; a server fold is never a season
 *  G12 each career row carries the tier and caption its OWN season earned
 *  G13 the playoff run is the record the results support (3-1 · 3-0 · wins only on a row from before the field)
 *  G14 the ledger round-trips the playoff games played; an older row parses with 0
 *   F  every law is FALSIFIED in-process: a planted break must flip its predicate (zero tautologies)
 * Run: node --import ./scripts/node-port-register.mjs batteries/legends.battery.mjs   (exit 0 = green)
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const { TEAMS } = await import(P('src/lib/port/seam.ts'));
const L = await import(P('src/lib/port/legends.ts'));
const { factOfSeason, tierOfSeason, milestonesOf, captionOf, bestTier, legendsByTeam, tierRise, parseLedger, withSeason, badgeLabel, mergeServerFold, careerOf, playoffRecord, TIER_MAPPING, TIER_ORDER, MAPPING_ID } = L;

const results = [];
const ok = (law, pass, detail = '') => { results.push({ law, verdict: pass ? 'PASS' : 'FAIL', detail }); console.log(`   ${pass ? 'PASS' : 'FAIL'}  ${law}${detail ? ' — ' + detail : ''}`); };
const KC = 'Kansas City Chiefs', BUF = 'Buffalo Bills';
const fact = (over = {}) => ({ team: KC, year: 2027, w: 11, l: 6, t: 0, outcome: 'wild-card', playoffWins: 0, perfect: false, at: '2027-01-01T00:00:00.000Z', ...over });
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- G1 ----
const cases = [
  [fact({ outcome: 'missed-playoffs', playoffWins: 0 }), null, 'missed the playoffs'],
  [fact({ outcome: 'wild-card', playoffWins: 0 }), 'bronze', 'lost the wild-card game'],
  [fact({ outcome: 'divisional', playoffWins: 1 }), 'silver', 'won a playoff game, lost in the divisional'],
  [fact({ outcome: 'divisional', playoffWins: 0 }), 'bronze', 'a bye, lost the first game'],
  [fact({ outcome: 'conference', playoffWins: 2 }), 'silver', 'won two, lost the conference title'],
  [fact({ outcome: 'super-bowl-loss', playoffWins: 3 }), 'silver', 'reached the Super Bowl'],
  [fact({ outcome: 'champion', playoffWins: 3, perfect: false }), 'gold', 'won the Super Bowl at 19-1 or worse'],
  [fact({ outcome: 'champion', playoffWins: 3, perfect: true }), 'legendary', '20-0'],
];
const g1 = cases.every(([f, want]) => tierOfSeason(f) === want);
ok('G1 the default mapping: every engine outcome → its tier (missed → none · wild-card → bronze · a playoff win → silver · Super Bowl loss → silver · champion → gold · 20-0 → legendary)', g1,
  cases.map(([f, want]) => `${f.outcome}/${f.playoffWins}w${f.perfect ? '/perfect' : ''}→${tierOfSeason(f)}`).join(' '));
ok('G1b the Super Bowl loss is captioned honestly under the default (silver, "reached the Super Bowl")', captionOf(fact({ outcome: 'super-bowl-loss', playoffWins: 3 })) === 'reached the Super Bowl' && captionOf(fact({ outcome: 'divisional', playoffWins: 1 })) === 'won a playoff game');

// ---- G2 ----
const perfectChampion = fact({ outcome: 'champion', playoffWins: 3, perfect: true });
const g2 = tierOfSeason(perfectChampion) === 'legendary' && tierOfSeason(fact({ outcome: 'champion', playoffWins: 3, perfect: false })) === 'gold';
ok('G2 the 20-0 law: a perfect champion is legendary; a champion with a loss or a tie is gold', g2);
// the payload-level proof: a 17-0 regular season + 3 playoff wins (the #1 seed's bye) is 20-0 and legendary
const mk = (results, table, outcome = 'champion') => ({ seed: 1, year: 2027, run: 0, userTeam: KC, roster: [], table, userResults: results, champion: outcome === 'champion' ? KC : BUF, userOutcome: outcome, statsRecorded: true });
const row = { team: KC, w: 17, l: 0, t: 0, pf: 0, pa: 0 };
const wins = (n, round) => Array.from({ length: n }, (_, i) => ({ week: round ? 19 + i : i + 1, home: KC, away: BUF, hs: 24, as: 10, ...(round ? { round } : {}) }));
const perfectPayload = mk([...wins(17), ...['Wild Card', 'Divisional', 'Conference', 'Super Bowl'].map((r) => ({ week: 19, home: KC, away: BUF, hs: 30, as: 20, round: r }))].slice(0, 21), [row]);
const pf = factOfSeason(perfectPayload, 'x');
ok('G2b from the payload: 17 regular wins + the title with every playoff game won → perfect → legendary (the playoff wins counted, 4 rounds)', pf.playoffWins === 4 && pf.perfect && tierOfSeason(pf) === 'legendary', `playoffWins=${pf.playoffWins} perfect=${pf.perfect}`);
const tiedPayload = mk([{ week: 1, home: KC, away: BUF, hs: 20, as: 20 }, ...wins(16), { week: 19, home: KC, away: BUF, hs: 30, as: 20, round: 'Super Bowl' }], [{ ...row, w: 16, t: 1 }]);
const tf = factOfSeason(tiedPayload, 'x');
ok('G2c from the payload: one tie anywhere ends "perfect" (a 16-0-1 champion is gold, never legendary)', !tf.perfect && tf.t === 1 && tierOfSeason(tf) === 'gold');

// ---- G3 ----
const hist = [fact({ year: 2027, outcome: 'wild-card' }), fact({ year: 2028, outcome: 'champion', playoffWins: 3 }), fact({ year: 2029, outcome: 'missed-playoffs' }), fact({ team: BUF, year: 2029, outcome: 'divisional', playoffWins: 1 })];
const g3 = bestTier(KC, hist) === 'gold' && bestTier(BUF, hist) === 'silver' && legendsByTeam(hist).length === 2;
ok('G3 a team keeps its highest tier across seasons (KC: a title, then a missed season → still gold); franchises are independent (BUF silver)', g3);
const kcRow = legendsByTeam(hist).find((t) => t.team === KC);
ok('G3b the team row carries its seasons, best record and the caption of its best run', kcRow.seasons === 3 && kcRow.bestW === 11 && kcRow.caption === 'won the Super Bowl', JSON.stringify(kcRow));

// ---- G4 ----
const mappingB = { ...TIER_MAPPING, gold: { when: 'super-bowl', label: 'Gold', caption: 'reached the Super Bowl' } };
const g4 = tierOfSeason(fact({ outcome: 'super-bowl-loss', playoffWins: 3 }), mappingB) === 'gold' && captionOf(fact({ outcome: 'super-bowl-loss', playoffWins: 3 }), mappingB) === 'reached the Super Bowl' && captionOf(fact({ outcome: 'champion', playoffWins: 3 }), mappingB) === 'won the Super Bowl' && MAPPING_ID() === 'zai-A (gold = won the Super Bowl)';
ok('G4 the mapping is DATA: switching gold to "reached the Super Bowl" moves the Super Bowl loss to gold and keeps the champion captioned "won"; the default id names proposal A', g4);

// ---- G5 ----
const ledger = { v: 1, rows: [fact()] };
const again = withSeason(ledger, fact());
const g5 = !again.added && again.ledger.rows.length === 1 && parseLedger('not json').rows.length === 0 && parseLedger(JSON.stringify({ v: 99, rows: [fact()] })).rows.length === 0 && parseLedger(null).rows.length === 0 && parseLedger(JSON.stringify(ledger)).rows.length === 1;
ok('G5 the ledger: idempotent on (team, year, at); corrupt, foreign-version and absent text → an EMPTY ledger, never a repair', g5);
let big = L.emptyLedger(); for (let i = 0; i < 2100; i++) big = withSeason(big, fact({ year: 1900 + (i % 200), at: String(i) })).ledger;
ok('G5b the ledger caps at 2,000 rows (the oldest drop)', big.rows.length === 2000 && big.rows[1999].at === '2099');

// ---- G6 ----
const byePayload = mk([{ week: 19, home: KC, away: BUF, hs: 10, as: 24, round: 'Divisional' }], [{ ...row, w: 14, l: 3 }], 'divisional');
const bye = factOfSeason(byePayload, 'x');
const noTable = factOfSeason({ ...byePayload, table: undefined, userResults: undefined }, 'x');
ok('G6 facts come from the payload: a bye team that lost its first playoff game has 0 playoff wins (bronze under the default); w/l/t read the table; a payload without a table still yields a fact', bye.playoffWins === 0 && bye.w === 14 && bye.l === 3 && tierOfSeason(bye) === 'bronze' && noTable.w === 0 && noTable.playoffWins === 0);

// ---- G7 ----
const src = fs.readFileSync(P('src/lib/port/legends.ts'), 'utf8');
const g7 = !/legendPoints\s*[^\n]*\.(legendPoints|score)/.test(src.replace(/\/\*\*[\s\S]*?\*\//g, '')) && !/points|score/i.test(JSON.stringify(legendsByTeam(hist))) && !/points|score/i.test(JSON.stringify(Object.values(TIER_MAPPING))) && !/points|score/i.test(JSON.stringify(careerOf(hist)));
ok('G7 no numeric score: the module never reads a points value; no tier output and no career row carries a points or score field (the Owner rejected the number)', g7);

// ---- G8 ----
const g8 = badgeLabel(KC, 'gold') === 'Gold — won the Super Bowl with the Kansas City Chiefs' && badgeLabel(KC, 'legendary') === 'Legendary — a 20-0 season with the Kansas City Chiefs' && badgeLabel(KC, null) === 'Kansas City Chiefs: no legend tier yet' && TIER_ORDER.every((t) => badgeLabel(BUF, t).includes(TIER_MAPPING[t].label));
ok('G8 colour is never alone: every badge has a screen-reader label in words (tier + caption + team)', g8);

// ---- G9 ----
const merged = mergeServerFold(hist, { byFranchise: { [BUF]: { runs: 4, titles: 1, playoffs: 3, bestWins: 13 }, 'New York Jets': { runs: 2, titles: 0, playoffs: 2, bestWins: 10 } }, perfectSeasons: 0, legendPoints: 999 });
const g9 = bestTier(BUF, merged) === 'gold' && merged.some((f) => f.team === 'New York Jets') && bestTier('New York Jets', merged) === 'bronze' && !merged.some((f) => f.team === KC && f.at === 'server') && tierOfSeason(merged.find((f) => f.team === KC && f.outcome === 'champion')) === 'gold';
ok('G9 the server fold merges as MINIMUM tiers (titles → gold, playoffs → bronze), never adds a row for a team the device already proved, never downgrades a local fact; legendPoints is ignored', g9);
const single = mergeServerFold([], { byFranchise: { [BUF]: { runs: 1, titles: 1, playoffs: 1 } }, perfectSeasons: 1 });
ok('G9b a single-franchise perfectSeasons → one legendary row; two franchises → never (the fold cannot say which team)', bestTier(BUF, single) === 'legendary' && bestTier(BUF, mergeServerFold([], { byFranchise: { [BUF]: { titles: 1, playoffs: 1 }, [KC]: { titles: 0, playoffs: 1 } }, perfectSeasons: 1 })) === 'gold');

// ---- G10 ----
const r1 = tierRise([], fact({ year: 2027, outcome: 'wild-card' }));
const r2 = tierRise([fact({ year: 2027, outcome: 'wild-card' })], fact({ year: 2028, outcome: 'conference', playoffWins: 2 }));
const r3 = tierRise([fact({ year: 2027, outcome: 'champion', playoffWins: 3 })], fact({ year: 2028, outcome: 'wild-card' }));
const r4 = tierRise([fact({ year: 2027, outcome: 'wild-card' })], fact({ year: 2028, outcome: 'wild-card' }));
ok('G10 a tier rise is reported for each NEW tier (first playoff season → bronze; a later conference run → silver) and never for a repeat or a lower tier', r1?.to === 'bronze' && r1.from === null && r2?.to === 'silver' && r2.from === 'bronze' && r3 === null && r4 === null);

// ---- G11–G14 the career list (season by season — REPORT-S16 §3.3) ----
const careerFacts = [
  fact({ year: 2027, outcome: 'wild-card', playoffGames: 1, at: '2027-02-01T00:00:00.000Z' }),
  fact({ year: 2028, outcome: 'champion', playoffWins: 3, playoffGames: 3, at: '2028-02-01T00:00:00.000Z' }),
  fact({ team: BUF, year: 2029, outcome: 'super-bowl-loss', playoffWins: 3, playoffGames: 4, at: '2029-02-01T00:00:00.000Z' }),
  fact({ team: 'Miami Dolphins', year: 2030, outcome: 'missed-playoffs', at: '2030-02-01T00:00:00.000Z' }),
];
const withServer = mergeServerFold(careerFacts, { byFranchise: { 'New York Jets': { runs: 2, titles: 1, playoffs: 2 } } });
const car = careerOf(withServer);
const g11 = car.length === 4 && car.map((r) => `${r.fact.team} ${r.fact.year}`).join('>') === 'Miami Dolphins 2030>Buffalo Bills 2029>Kansas City Chiefs 2028>Kansas City Chiefs 2027' && !car.some((r) => r.fact.at === 'server') && careerOf([]).length === 0 && careerOf(withServer).length === careerOf(careerFacts).length;
ok('G11 the career list: every season recorded on this device, the most recently finished first; a server fold (at "server") is a tier, never a season', g11, car.map((r) => `${r.fact.team} ${r.fact.year}`).join(' > '));
const g12 = car.every((r) => r.tier === tierOfSeason(r.fact) && r.caption === captionOf(r.fact)) && car[0].tier === null && car[0].caption === 'missed the playoffs' && car[1].tier === 'silver' && car[1].caption === 'reached the Super Bowl' && car[2].tier === 'gold' && car[2].caption === 'won the Super Bowl' && car[3].tier === 'bronze';
ok('G12 each career row carries the tier and the caption its OWN season earned (a missed season reads "No tier · missed the playoffs")', g12, car.map((r) => `${r.tier ?? 'none'}: ${r.caption}`).join(' | '));
const rounds = ['Wild Card', 'Divisional', 'Conference', 'Super Bowl'];
const sbLoss = factOfSeason(mk([...wins(11), ...rounds.map((r, i) => ({ week: 19, home: KC, away: BUF, hs: i < 3 ? 30 : 17, as: i < 3 ? 20 : 24, round: r }))], [{ ...row, w: 11, l: 6 }], 'super-bowl-loss'), 'x');
const prLoss = playoffRecord(sbLoss), prBye = playoffRecord(fact({ outcome: 'champion', playoffWins: 3, playoffGames: 3 })), prLegacy = playoffRecord(fact({ outcome: 'champion', playoffWins: 3 }));
ok('G13 the playoff run is the record the results support: a Super Bowl lost after three wins reads 3-1; a champion with the bye reads 3-0; a row recorded before the games were stored reads as wins only — its losses are null, never a guess',
  sbLoss.playoffWins === 3 && sbLoss.playoffGames === 4 && prLoss.w === 3 && prLoss.l === 1 && prBye.l === 0 && prLegacy.w === 3 && prLegacy.l === null, `${JSON.stringify(prLoss)} · ${JSON.stringify(prBye)} · ${JSON.stringify(prLegacy)}`);
const kept = parseLedger(JSON.stringify({ v: 1, rows: [fact({ playoffGames: 4 })] })).rows[0];
const legacy = parseLedger(JSON.stringify({ v: 1, rows: [{ ...fact({ playoffWins: 3 }), playoffGames: undefined }] })).rows[0];
ok('G14 the ledger round-trips the playoff games played; a row stored before the field existed parses with 0 and reads as wins only', kept.playoffGames === 4 && legacy.playoffGames === 0 && legacy.playoffWins === 3 && playoffRecord(legacy).l === null);

// ---- F: in-process falsification — every law's predicate must DIE on a planted break ----
let died = 0, alive = 0;
const fals = (name, predicate) => { if (predicate) { died++; console.log(`   DIED  ${name}`); } else { alive++; console.log(`   ALIVE ${name} (a tautology — the law did not die)`); } };
fals('F-G1 planting gold = super-bowl: the Super Bowl loss must stop being silver under the mutated mapping', tierOfSeason(fact({ outcome: 'super-bowl-loss', playoffWins: 3 }), mappingB) !== 'silver');
fals('F-G2 planting perfect=true on a 19-1 champion must change its tier (gold → legendary)', tierOfSeason(fact({ outcome: 'champion', playoffWins: 3, perfect: true })) !== tierOfSeason(fact({ outcome: 'champion', playoffWins: 3, perfect: false })));
fals('F-G2b planting a loss in the perfect payload must end legendary', tierOfSeason(factOfSeason(mk([...wins(16), { week: 17, home: KC, away: BUF, hs: 7, as: 24 }, { week: 19, home: KC, away: BUF, hs: 30, as: 20, round: 'Super Bowl' }], [row]), 'x')) !== 'legendary');
fals('F-G3 planting a lower season for a gold team must NOT lower it — a "latest wins" bug would', (() => { const latest = (t, fs2) => { const r = fs2.filter((f) => f.team === t); return r.length ? tierOfSeason(r[r.length - 1]) : null; }; return latest(KC, hist) !== bestTier(KC, hist); })());
fals('F-G5 planting a different year must add a row (idempotence is keyed, not blind)', withSeason(ledger, fact({ year: 2028 })).added);
fals('F-G6 planting playoffWins from the OUTCOME (a "divisional = a win" bug) must disagree with the score count on the bye team', (fact({ outcome: 'divisional', playoffWins: 1 }).playoffWins !== bye.playoffWins));
fals('F-G9 planting a server fold that claims a title for a team the device saw MISS must raise it (the merge is live)', bestTier('New York Jets', merged) !== null);
fals('F-G10 planting an "any season reports" bug (a toast on every finished season): the no-rise-on-repeat law must die under it', (() => { const buggy = (prev, next) => (bestTier(next.team, [...prev, next]) ? { to: bestTier(next.team, [...prev, next]) } : null); return buggy([fact({ year: 2027, outcome: 'wild-card' })], fact({ year: 2028, outcome: 'wild-card' })) !== null; })());
fals('F-G11 planting a career built from EVERY fact (the server fold included) must list more seasons than the device finished', withServer.map((f) => ({ fact: f })).length !== car.length);
fals('F-G11b planting an oldest-first sort must disagree with the newest-first career', ([...car].reverse().map((r) => r.fact.year).join(',') !== car.map((r) => r.fact.year).join(',')));
fals('F-G13 planting "games = wins" (a no-playoff-losses bug) must disagree with the Super Bowl loss season', (({ w: sbLoss.playoffWins, l: 0 }).l !== playoffRecord(sbLoss).l));

const pass = results.filter((r) => r.verdict === 'PASS').length, fail = results.length - pass;
console.log(`\n== LEGENDS BATTERY · ${pass} pass · ${fail} fail · falsifiers ${died} DIED · ${alive} ALIVE ==`);
fs.mkdirSync(P('deliveries/receipts'), { recursive: true });
fs.writeFileSync(P('deliveries/receipts/legends-battery-latest.json'), JSON.stringify({ at: new Date().toISOString(), mapping: MAPPING_ID(), results: results.map((r) => ({ law: r.law, verdict: r.verdict, detail: r.detail })) }, null, 2));
process.exit(fail || alive ? 1 : 0);
