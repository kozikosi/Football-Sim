// S15: the Architect's colors/src/sync/ module (architect tip 835ce8b8b) copied into the port; ONLY the import lines differ —
// every engine symbol crosses ../seam.ts (the one door, M1b). Logic byte-identical to his file.
// Client side of account sync (contract: claude/account-sync-contract-2026-11-21.md sections 5 and 9).
// This directory imports core/ (envelope shape, keys, StorageModule) and nothing from sports/. It owns no UI and no engine rule.
// Wire names are the server's (server/src/api.ts): serverRev, archivedSeq, deviceId, current.
import type { SlotName, SportId } from '../seam.ts';

export interface RemoteMeta { slot: string; sport: string; saveId: string; saveRevision: number; serverRev: number; kind: string; savedAt: string; deleted: boolean }

// Every way a call can fail, already classified so the sync logic never reads a status code.
export type Failure =
  | { type: 'conflict'; current: RemoteMeta | null }                       // 409: our base was stale
  | { type: 'unauthenticated' }                                            // 401: signed out
  | { type: 'paused'; retryAfterSec: number }                              // 503 sync-paused: daily free limit, play on locally
  | { type: 'transient'; message: string; retryAfterSec?: number }         // network error, 5xx, rate cap: retry with backoff
  | { type: 'rejected'; status: number; code: string; message: string };   // other 4xx (413, 422, 426, 429 cap, 404 route): stop and surface
export type TResult<T> = { ok: true; value: T } | { ok: false; failure: Failure };

export interface PutRequest { envelope: unknown; base: number | null; deviceId: string }
export interface SyncTransport {
  /** The account every following request is made for; the server refuses a request whose session is someone else's. */
  expectUser?(userId: string): void;
  listSaves(): Promise<TResult<RemoteMeta[]>>;
  /** value null = the server has no such save (404). */
  getSave(sport: SportId, slot: SlotName): Promise<TResult<{ serverRev: number; envelope: unknown } | null>>;
  putSave(sport: SportId, slot: SlotName, req: PutRequest, opts?: { keepalive?: boolean }): Promise<TResult<{ serverRev: number; archived: boolean }>>;
  postRuns(envelopes: unknown[]): Promise<TResult<{ inserted: number; ignored: number }>>;
  /** Soft delete; `base` is the server_rev last seen, so a stale device cannot erase a newer save. The server keeps the deleted copy as a rung-back. */
  deleteSave(sport: SportId, slot: SlotName, base: number): Promise<TResult<{ serverRev: number }>>;
  /** Server rung-backs, newest first. */
  listHistory(sport: SportId, slot: SlotName): Promise<TResult<HistoryEntry[]>>;
  restoreSave(sport: SportId, slot: SlotName, req: { archivedSeq: number; base: number | null }): Promise<TResult<{ serverRev: number }>>;
  getStats(): Promise<TResult<Stats>>;
  /** Removes the signed-in account and everything the server holds for it. */
  deleteAccount(): Promise<TResult<{ deleted: true }>>;
  createShare(req: ShareRequest): Promise<TResult<ShareLink>>;
  revokeShare(id: string): Promise<TResult<{ revoked: true }>>;
  /** The public read of a share link (no sign-in). value null = no such link; a revoked or expired one is rejected with code 'gone'. */
  getShare(token: string): Promise<TResult<SharedSnapshot | null>>;
}

export interface HistoryEntry { archivedSeq: number; saveId: string; saveRevision: number; reason: string; archivedAt: string }
export type ShareRequest = { sport: SportId; kind: 'save'; slot: SlotName } | { sport: SportId; kind: 'run'; saveId: string; run: number };
export interface ShareLink { id: string; token: string; expiresAt: string }
export interface SharedSnapshot { kind: string; sport: string; createdAt: string; snapshot: unknown }
/** The server's fold over the run ledger (server/src/api.ts statsOf); read-only here. */
export type Stats = Record<string, unknown>;

// What the chip next to the save status shows. 'failed' mirrors core SaveStatus's failed (retriable says whether we will try again).
export type SyncStatus =
  | { kind: 'off'; reason: 'signed-out' | 'never-signed-in' | 'account-changed' }   // account-changed: another tab moved this browser to another account
  | { kind: 'idle'; lastSyncedAt: number | null }
  | { kind: 'syncing' }
  | { kind: 'failed'; reason: string; retriable: boolean; slot: SlotName | null }
  | { kind: 'paused'; untilMs: number }                                    // sync-paused: keep playing, we retry after the server's Retry-After
  | { kind: 'needs-account-choice' }                                       // saves on this device belong to another account
  | { kind: 'newer-schema'; slot: SlotName };                              // a copy from a newer build exists; we never overwrite it

export type SaveReason = 'draft-end' | 'week' | 'elimination' | 'edit';
export type SignInResult = { kind: 'ok' } | { kind: 'needs-account-choice'; deviceUserId: string } | { kind: 'failed'; reason: string };
export type AccountChoice = { action: 'keep-separate' } | { action: 'adopt'; slots: SlotName[] };

export interface SyncDeps {
  storage: import('../seam.ts').StorageModule;
  transport: SyncTransport;
  now(): number;
  setTimer(fn: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
  newId(): string;
  sport?: SportId;
  /** Called after sync changed a local slot (pulled, restored or removed), so the UI can re-hydrate it. */
  onPulled?(slot: SlotName): void;
  /** Called, after onPulled, when a slot was removed because it was deleted on another device. A rung-back stays here (localArchive). */
  onRemoved?(slot: SlotName): void;
  /** 0..1, for retry jitter. Default Math.random. */
  random?(): number;
  /** One piece of work at a time across every tab of this browser. Default: the browser's Web Locks where it has them, else none. */
  lock?<T>(work: () => Promise<T>): Promise<T>;
}
