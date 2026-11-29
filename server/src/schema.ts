// Contract section 7: the Worker refuses to serve if the database is behind what the code needs.
// `wrangler d1 migrations apply` records every applied file in d1_migrations (its default table); that record is what is read.
import { appliedMigrations } from './store.ts';
import type { D1Like } from './d1.ts';

/** Every file in migrations/, in order. A test fails if this list and the folder differ. */
export const MIGRATIONS: readonly string[] = ['0001_init.sql', '0002_better_auth.sql'];

export interface SchemaState { latest: string | null; missing: string[] }
// Only a current database is remembered (applied migrations are not un-applied); a behind one is re-read until it catches up.
const current = new WeakMap<D1Like, SchemaState>();

export async function schemaState(db: D1Like): Promise<SchemaState> {
  const hit = current.get(db);
  if (hit) return hit;
  const names = await appliedMigrations(db);
  const state = { latest: names.at(-1) ?? null, missing: MIGRATIONS.filter((m) => !names.includes(m)) };
  if (state.missing.length === 0) current.set(db, state);
  return state;
}
