<!-- 67 Cakepanz · S15 (C) — THE ACCOUNT PANEL: the shell's account + sync surface, born in the w89 look (D7).
     Everything here is a view over the Architect's REAL sync module (port/sync/, SyncApi) and the session
     glue in port/syncApp.ts — this file owns no sync rule. Contract wording (his docs, verbatim where quoted):
       • needs-account-choice → "These saves belong to another account on this device." — never silent; the
         actions are Keep separate (sync is then OFF on this device for the second account; local saves are
         untouched) and Adopt (import the chosen slots into this account);
       • account-changed → "another account signed in on this browser: reload or sign in";
       • paused → "Sync paused, saving on this device" — play continues, we retry after the server's Retry-After;
       • held slots render "on this device only";
       • sign-out keeps local saves and the sync record; account deletion lives on /account/ (Owner 2026-12-28).
     The five 2026-11-27 behaviour changes this surface exposes are BUILT by the Architect and still await
     the Owner's ratification — the panel says what the module does, it does not decide it. -->
<script lang="ts">
  import type { SyncApp, Session, Methods } from '../port/syncApp.ts';
  import { SYNC_LABEL, PROVIDER_NAME } from '../port/syncApp.ts';
  import type { SyncStatus } from '../../../sync/types.ts';
  import type { SlotName } from '../port/seam.ts';

  let { app, onlegends, legendTeams = 0 }: { app: SyncApp; onlegends?: () => void; legendTeams?: number } = $props();
  let session = $state<Session>({ state: 'out' });
  let methods = $state<Methods | null>(null);
  let status = $state<SyncStatus>({ kind: 'off', reason: 'never-signed-in' });
  let held = $state<SlotName[]>([]);
  let notice = $state('');
  let busy = $state(false);
  let adoptSlots = $state<SlotName[]>([]);
  let historyFor = $state<SlotName | null>(null);
  let history = $state<{ slot: SlotName; entries: { archivedSeq: number; reason: string; archivedAt: string }[] } | null>(null);
  const SLOTS: SlotName[] = ['A', 'B', 'C'];
  const unsub = app.sync.subscribe((s) => { status = s; held = app.sync.heldSlots(); });

  async function refreshSession() { session = await app.session(); methods = await app.methods(); status = await app.attach(session); held = app.sync.heldSlots(); }
  $effect(() => { void refreshSession(); return unsub; });
  const label = $derived(SYNC_LABEL[status.kind]);
  const offWhy = $derived(status.kind === 'off' ? ({ 'signed-out': 'Signed out — saves stay on this device', 'never-signed-in': 'Not signed in — saves stay on this device', 'account-changed': 'Another account signed in on this browser: reload or sign in' } as const)[status.reason] : '');
  async function social(id: string) { busy = true; notice = ''; try { const r = await app.socialUrl(id); if (r.ok) location.assign(r.value.url); else notice = r.error; } finally { busy = false; } }
  async function choose(action: 'keep-separate' | 'adopt') {
    busy = true; notice = '';
    try { await app.resolve(action === 'keep-separate' ? { action: 'keep-separate' } : { action: 'adopt', slots: adoptSlots }); status = app.sync.status(); }
    finally { busy = false; }
  }
  async function signOut() { app.sync.signOut(); await fetch('/api/auth/sign-out', { method: 'POST', credentials: 'same-origin' }).catch(() => undefined); await refreshSession(); }
  async function openHistory(slot: SlotName) {
    if (historyFor === slot) { historyFor = null; history = null; return; }
    historyFor = slot; const r = await app.sync.serverHistory(slot);
    history = r.ok ? { slot, entries: r.value } : { slot, entries: [] };
    if (!r.ok) notice = 'history could not be read: ' + r.error;
  }
  async function restore(slot: SlotName, seq: number) { busy = true; try { const r = await app.sync.restoreFromServer(slot, seq); if (!r.ok) notice = 'restore refused: ' + r.error; } finally { busy = false; } }
  const when = (ms: number | null) => ms === null ? '' : new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
</script>

<section class="cp-acct" aria-label="Account and sync" data-sync-kind={status.kind} data-sync-reason={status.kind === 'off' ? status.reason : ''}>
  <h2 class="cp-acct-title">Account</h2>
  {#if session.state === 'unavailable'}
    <p class="cp-acct-line">Accounts are not available on this host. Your saves stay on this device.</p>
  {:else if session.state === 'in'}
    <p class="cp-acct-line">Signed in as <b>{session.name || 'a player'}</b>. <button class="cp-acct-quiet" onclick={signOut} disabled={busy}>Sign out</button></p>
  {:else}
    <p class="cp-acct-line">Sign in to carry your saves between devices. Signing in is optional — everything works on this device without it.</p>
    <div class="cp-acct-actions">
      {#if methods}
        {#each methods.social as id (id)}
          <button class="cp-acct-pill" onclick={() => social(id)} disabled={busy}>Continue with {PROVIDER_NAME[id] ?? id}</button>
        {/each}
      {/if}
      {#if !methods || methods.passkey || methods.password}
        <a class="cp-acct-pill" href="/account/">Sign in with a passkey or username</a>
      {/if}
    </div>
  {/if}

  <p class="cp-chipstat cp-sync" data-sync-kind={status.kind} aria-live="polite">
    <b>{label}</b>
    {#if status.kind === 'idle'}<span> · {status.lastSyncedAt === null ? 'waiting for the first save' : when(status.lastSyncedAt)}</span>{/if}
    {#if status.kind === 'failed'}<span> · {status.reason}{status.retriable ? ' — retrying' : ''}{status.slot ? ` (slot ${status.slot})` : ''}</span>{/if}
    {#if status.kind === 'paused'}<span> · retries {when(status.untilMs)}</span>{/if}
    {#if status.kind === 'newer-schema'}<span> · slot {status.slot} is kept as it is here and never overwritten</span>{/if}
    {#if status.kind === 'off'}<span> · {offWhy}</span>{/if}
  </p>

  {#if status.kind === 'needs-account-choice'}
    <div class="cp-acct-choice" role="alertdialog" aria-label="These saves belong to another account">
      <p>These saves belong to another account on this device.</p>
      <div class="cp-acct-actions">
        <button class="cp-acct-pill" onclick={() => choose('keep-separate')} disabled={busy}>Keep separate</button>
        <span class="cp-acct-adopt">
          Adopt into this account:
          {#each SLOTS as s (s)}<label class="cp-acct-slot"><input type="checkbox" bind:group={adoptSlots} value={s} /> {s}</label>{/each}
          <button class="cp-acct-quiet" onclick={() => choose('adopt')} disabled={busy || adoptSlots.length === 0}>Adopt</button>
        </span>
      </div>
      <p class="cp-sub">Keep separate turns sync off on this device for the second account; your local saves are untouched.</p>
    </div>
  {/if}
  {#if status.kind === 'off' && status.reason === 'account-changed'}
    <p class="cp-acct-line" role="alert">Another account signed in on this browser: <a href="/">reload</a> or sign in.</p>
  {/if}

  {#if held.length}
    <p class="cp-acct-line">On this device only: {held.join(', ')} <span class="cp-sub">(an earlier account’s saves, never sent to this one)</span></p>
  {/if}

  <div class="cp-acct-hist">
    {#each SLOTS as s (s)}
      <button class="cp-acct-quiet" aria-expanded={historyFor === s} onclick={() => openHistory(s)} disabled={session.state !== 'in'}>History · slot {s}</button>
    {/each}
  </div>
  {#if history}
    {#if history.entries.length === 0}
      <p class="cp-sub">No earlier copies on the server for slot {history.slot}.</p>
    {:else}
      <ul class="cp-acct-hlist">
        {#each history.entries as e (e.archivedSeq)}
          <li>{new Date(e.archivedAt).toLocaleString()} · {e.reason} <button class="cp-acct-quiet" onclick={() => restore(history!.slot, e.archivedSeq)} disabled={busy}>Restore</button></li>
        {/each}
      </ul>
    {/if}
  {/if}

  {#if notice}<p class="cp-acct-line" role="alert">{notice}</p>{/if}
  {#if onlegends}
    <p class="cp-acct-line cp-acct-legends">{#if session.state === 'in'}Your legends{:else}Your legends live on this device; signing in carries them to your other devices{/if}{legendTeams ? ` — ${legendTeams} season${legendTeams === 1 ? '' : 's'} recorded` : ''}. <button class="cp-acct-quiet" onclick={onlegends}>Legends</button></p>
  {/if}
  <p class="cp-sub cp-acct-foot"><a href="/account/">Manage your account</a> — sign-in methods and account deletion live there. Signing out or deleting the account never removes the saves on this device.</p>
</section>

<style>
  .cp-acct { max-width: 720px; margin: 8px auto 0; padding: 24px 26px; text-align: center; background: var(--glass); border: 1px solid var(--glassbd);
    border-radius: 22px; box-shadow: var(--shadow); backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
  .cp-acct-title { margin: 0 0 10px; font-family: var(--font-display); font-weight: 700; letter-spacing: .2em; text-transform: uppercase; font-size: 1.3rem; color: var(--gold-ink); }
  .cp-acct-line { margin: 8px auto; font-family: var(--font-body); font-size: .95rem; line-height: 1.5; color: var(--zcream); max-width: 52ch; }
  .cp-acct-line b { color: var(--gold-ink); }
  .cp-acct-actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 10px; margin: 12px 0; }
  .cp-acct-pill { padding: 9px 20px; border-radius: 999px; border: 1px solid var(--gold2); cursor: pointer; text-decoration: none; display: inline-block;
    background: color-mix(in srgb, var(--goldm) 18%, transparent); color: var(--zcream); font-family: var(--font-ui); font-weight: 700; letter-spacing: .08em; font-size: .88rem; }
  .cp-acct-pill:hover { background: color-mix(in srgb, var(--goldm) 30%, transparent); }
  .cp-acct-quiet { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--hairline); background: transparent; color: var(--zcream); cursor: pointer; font: inherit; font-size: .84rem; }
  .cp-acct-quiet:hover { background: color-mix(in srgb, var(--goldm) 12%, transparent); }
  .cp-acct-quiet:disabled, .cp-acct-pill:disabled { opacity: .5; cursor: default; }
  .cp-acct-pill:focus-visible, .cp-acct-quiet:focus-visible { outline: 2px solid var(--gold-ink); outline-offset: 2px; }
  .cp-sync { display: inline-block; margin: 10px auto 0; }
  .cp-acct-choice { margin: 14px auto; padding: 14px 16px; border: 1px solid var(--gold3); border-radius: 16px; background: color-mix(in srgb, var(--goldm) 8%, var(--panel)); font-family: var(--font-body); color: var(--zcream); }
  .cp-acct-adopt { display: inline-flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: .88rem; }
  .cp-acct-slot { display: inline-flex; align-items: center; gap: 4px; }
  .cp-acct-hist { display: flex; justify-content: center; gap: 8px; margin-top: 12px; flex-wrap: wrap; }
  .cp-acct-hlist { list-style: none; padding: 0; margin: 8px 0 0; font-family: var(--font-body); font-size: .86rem; color: var(--zcream); }
  .cp-acct-hlist li { padding: 4px 0; border-top: 1px solid var(--hairline); }
  .cp-acct-foot { margin-top: 14px; }
  .cp-acct a { color: var(--gold-ink); }
</style>
