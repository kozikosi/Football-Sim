// Deliberate breakages: each edits one source file, runs the suite, and must make it FAIL. A surviving mutant means a missing test.
// Run: node --experimental-strip-types scripts/mutation-check.ts   (add D1_BACKEND=miniflare to include the workerd tests)
// Files are restored from memory afterwards, even on a crash or when the run is interrupted or timed out. Add a mutant by appending to MUTANTS (the `from` text must occur exactly once).
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

type M = { name: string; file: string; from: string; to: string };
const MUTANTS: M[] = [
  { name: 'playoff wins count losses too', file: 'src/store.ts', from: "json_extract(g.value, '$.hs') > json_extract(g.value, '$.as') ", to: "json_extract(g.value, '$.hs') <> json_extract(g.value, '$.as') " },
  { name: 'account delete skips shares', file: 'src/store.ts', from: "db.prepare('DELETE FROM shares WHERE user_id = ?').bind(userId),", to: '' },
  { name: 'account delete skips sessions', file: 'src/store.ts', from: "db.prepare('DELETE FROM \"session\" WHERE \"userId\" = ?').bind(userId),", to: '' },
  { name: 'account delete hits every other user', file: 'src/store.ts', from: 'DELETE FROM "user" WHERE "id" = ?', to: 'DELETE FROM "user" WHERE "id" <> ?' },
  { name: 'account delete needs no confirm', file: 'src/api.ts', from: 'if (b.body.confirm !== true) return', to: 'if (false) return' },
  { name: 'purge ignores the 30-day cutoff on saves', file: 'src/store.ts', from: 'DELETE FROM saves WHERE deleted_at IS NOT NULL AND deleted_at < ?', to: 'DELETE FROM saves WHERE deleted_at IS NOT NULL AND deleted_at < ? OR 1' },
  { name: 'purge leaves history behind', file: 'src/store.ts', from: "db.prepare('DELETE FROM save_history WHERE EXISTS", to: "db.prepare('DELETE FROM save_history WHERE 0 AND EXISTS" },
  { name: 'another account\'s cookie accepted', file: 'src/api.ts', from: 'if (expected !== null && expected !== userId)', to: 'if (false)' },
  { name: 'rate limit ignored', file: 'src/api.ts', from: 'if (env.SYNC_RATE && !(', to: 'if (false && !(' },
  { name: 'delete keeps no rung-back', file: 'src/store.ts', from: "...keepRungBack(sport, slot, cur.server_rev, 'deleted', now),", to: '' },
  { name: 'labels are read with the save text', file: 'src/store.ts', from: "const META = 'slot, ", to: "const META = 'envelope, slot, " },
  { name: 'sign-in library rebuilt every request', file: 'src/auth.ts', from: 'if (hit) return hit;', to: '' },
  { name: 'download ignores a deleted save', file: 'src/store.ts', from: "slot = ? AND deleted_at IS NULL').bind", to: "slot = ?').bind" },
  { name: 'a behind database is served', file: 'src/api.ts', from: 'if (schema.missing.length) return behind(schema);', to: '' },
  { name: 'sign-in served while the database is behind', file: 'src/worker.ts', from: '(await refusal(env.DB)) ?? ', to: '' },
  { name: 'a behind database is remembered as current', file: 'src/schema.ts', from: 'if (state.missing.length === 0) current.set', to: 'current.set' },
  { name: 'a never-migrated database crashes the check', file: 'src/store.ts', from: 'test(e.message)) return []; throw e;', to: 'test(e.message)) throw e; throw e;' },
  { name: 'any database error reads as behind', file: 'src/store.ts', from: 'test(e.message)) return []; throw e;', to: 'test(e.message)) return []; return [];' },
  { name: 'a new migration file is not required', file: 'src/schema.ts', from: ", '0002_better_auth.sql'];", to: '];' },
  { name: 'check page overwrites a save it did not make', file: 'rehearsal/checks.ts', from: 'if (m && !m.deleted && !String(m.saveId).startsWith(OURS))', to: 'if (false)' },
  { name: 'check page passes a missing data file', file: 'rehearsal/checks.ts', from: 'return fail(r.error.code', to: 'return pass(r.error.code' },
  { name: 'check page does not say whose requests these are', file: 'rehearsal/checks.ts', from: "if (o.user !== undefined) headers['x-sync-user'] = o.user;", to: '' },
  { name: 'purge deletes unexpired shares', file: 'src/store.ts', from: '(expires_at IS NOT NULL AND expires_at < ?)', to: '(expires_at IS NOT NULL)' },
  { name: 'a daily-limit error wrapped by the sign-in library is a plain 500', file: 'src/api.ts', from: 'x = x.cause, depth++', to: 'x = null, depth++' },
  { name: 'a team name can reach built-in objects', file: 'src/api.ts', from: 'const byFranchise = Object.fromEntries(rows.map(', to: 'const byFranchise = ((p: [string, any][]) => p.reduce((o: any, [k, v]) => { o[k] = v; return o; }, {} as any))(rows.map(' },
  { name: 'finished seasons are saved one database call each', file: 'src/api.ts', from: 'const inserted = await db.insertRuns(rows);', to: 'let inserted = 0; for (const one of rows) inserted += await db.insertRuns([one]);' },
  { name: 'statistics hand back one row per run', file: 'src/store.ts', from: 'GROUP BY franchise ORDER BY', to: 'GROUP BY franchise, save_id ORDER BY' },
  { name: 'a download reads and rewrites the save', file: 'src/api.ts', from: "':' + json + '}');", to: "':' + JSON.stringify(JSON.parse(json)) + '}');" },
  { name: 'sign-in limit left to the library', file: 'src/auth.ts', from: 'rateLimit: { enabled: true },', to: '' },
  { name: 'sign-in limit trusts a header the visitor writes', file: 'src/auth.ts', from: "ipAddressHeaders: ['cf-connecting-ip']", to: "ipAddressHeaders: ['x-forwarded-for']" },
  { name: 'table layout read on every fresh server', file: 'src/auth.ts', from: 'validateSchema: false', to: 'validateSchema: true' },
  { name: 'server errors are not logged', file: 'src/api.ts', from: "console.error('server error on '", to: "void ('server error on '" },
  { name: 'expired sessions are kept for ever', file: 'src/store.ts', from: 'DELETE FROM "session" WHERE "expiresAt" < ?', to: 'DELETE FROM "session" WHERE 0 AND "expiresAt" < ?' },
  { name: 'cleanup signs current players out', file: 'src/store.ts', from: 'DELETE FROM "session" WHERE "expiresAt" < ?', to: 'DELETE FROM "session" WHERE "expiresAt" < ? OR 1' },
  { name: 'abandoned sign-ins are kept for ever', file: 'src/store.ts', from: 'DELETE FROM "verification" WHERE "expiresAt" < ?', to: 'DELETE FROM "verification" WHERE 0 AND "expiresAt" < ?' },
  { name: 'the game keeps syncing after the account is deleted', file: '../colors/src/sync/sync.ts', from: "if (running === session) endSession('signed-out');", to: '' },
  { name: 'a shared link secret is logged', file: 'src/api.ts', from: "'$1…'", to: "'$&'" },
  { name: 'a server with no secret signs people in with the library default', file: 'src/auth.ts', from: '  requireSecret(env);\n', to: '' },
  { name: 'the published default secret is accepted', file: 'src/auth.ts', from: ' || s === PUBLIC_DEFAULT', to: '' },
];

const orig = new Map<string, string>();
const restore = () => { for (const [f, s] of orig) writeFileSync(f, s); };
process.on('exit', restore);
// Without a handler a signal kills the process before 'exit' runs, leaving the breakage in the source. The loop yields between mutants so it runs.
let stop = false;
for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) process.on(s, () => { stop = true; });
let survived = 0;
for (const m of MUTANTS) {
  await new Promise((r) => setImmediate(r));
  if (stop) { console.log('interrupted; the source is restored'); process.exit(130); }
  const src = orig.get(m.file) ?? readFileSync(m.file, 'utf8'); orig.set(m.file, src);
  const n = src.split(m.from).length - 1;
  if (n !== 1) { console.log(`SKIP  ${m.name}: pattern occurs ${n} times (source changed?)`); survived++; continue; }
  writeFileSync(m.file, src.replace(m.from, () => m.to));
  const r = spawnSync('npm', ['test', '--silent'], { encoding: 'utf8' });
  writeFileSync(m.file, src);
  const killed = r.status !== 0;
  console.log(`${killed ? 'killed  ' : 'SURVIVED'} ${m.name}`);
  if (!killed) survived++;
}
console.log(survived ? `${survived} mutant(s) survived or were skipped` : `all ${MUTANTS.length} mutants killed`);
process.exit(survived ? 1 : 0);
