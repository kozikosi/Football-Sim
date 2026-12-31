<!-- 67 Cakepanz · S15 (Wave 4) — THE DATASET GATE: the boot loader's empty state, its error lines and
     its upload path, born in the w89 look (the merge spec D7: every NEW merge surface copies the recipe,
     never invents a second look — tokens only, --font-display headline, glass panel, pill controls).
     The Architect's rules (Wave 4 answers §3), all honoured here:
       • the upload control shows on EVERY failed result;
       • 'bundled-missing' also offers retry; 'user-invalid' also offers to remove the stored file;
       • the shell writes its own empty-state line (the loader's no-dataset text names DATASET.md and a
         "creator" and is never shown); a bad file's message is shown AS IS, as text, wrapped — never
         {@html} — because it can quote a line of the user's own file on their own screen;
       • a good upload stores the CSV, then re-boots through the ONE boot path (main.ts re-mounts);
         if the storage write fails the text is kept in memory for this page (never lost to a full disk). -->
<script lang="ts">
  import { userDataset, CSV_HEADER } from '../../../boot/dataset-asset.ts';
  import { createLocalStorageModule, DATASET_USER_KEY } from '../port/seam.ts';

  let { code, message, onreboot, rememberCsv }: {
    code: 'no-dataset' | 'user-invalid' | 'bundled-missing';
    message: string;
    onreboot: () => Promise<void>;
    rememberCsv: (text: string) => void;
  } = $props();

  let fileInput = $state<HTMLInputElement | null>(null);
  let busy = $state(false);
  let problem = $state('');        // the upload's own refusal, shown as text
  let fileNote = $state('');       // the name of the file being imported

  async function onFile(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || busy) return;
    busy = true; problem = ''; fileNote = file.name;
    try {
      const text = await file.text();
      const u = await userDataset(text);
      if (!u.ok) { problem = u.error.message; return; }   // shown verbatim, as text
      const w = await createLocalStorageModule().write(DATASET_USER_KEY, text);
      if (!w.ok) rememberCsv(text);                        // storage full: keep it for this page
      await onreboot();                                    // the ONE boot path, again
    } catch (err) {
      problem = 'the file could not be read: ' + (err instanceof Error ? err.message : String(err));
    } finally { busy = false; input.value = ''; }
  }
  async function removeStored() {
    busy = true;
    try { await createLocalStorageModule().remove(DATASET_USER_KEY); await onreboot(); }
    finally { busy = false; }
  }
  const headline = $derived(code === 'no-dataset' ? 'Bring your league' : 'One more step');
  const own = $derived(code === 'no-dataset'
    ? 'No player ratings are on this site yet. Upload a ratings CSV to play.'
    : '');
</script>

<section class="cp-gate" class:cp-gate-bad={code !== 'no-dataset'} aria-live="polite" data-gate-code={code}>
  <h1 class="cp-gate-title">{headline}</h1>
  {#if own}<p class="cp-gate-line">{own}</p>{/if}
  {#if code !== 'no-dataset'}<p class="cp-gate-msg">{message}</p>{/if}
  {#if problem}<p class="cp-gate-msg" role="alert">{problem}</p>{/if}
  <p class="cp-sub cp-gate-shape">A ratings CSV starts with the line <code>{CSV_HEADER}</code> — at least 1,024 players who are not quarterbacks, and 32 quarterbacks.</p>
  <div class="cp-gate-actions">
    <button class="cp-gate-upload" onclick={() => fileInput?.click()} disabled={busy}>Upload ratings CSV</button>
    <input class="cp-gate-file" type="file" accept=".csv,text/csv" bind:this={fileInput} onchange={onFile} aria-label="Upload a ratings CSV" data-testid="dataset-upload" />
    {#if code === 'bundled-missing'}
      <button class="cp-gate-quiet" onclick={() => onreboot()} disabled={busy}>Try again</button>
    {/if}
    {#if code === 'user-invalid'}
      <button class="cp-gate-quiet" onclick={removeStored} disabled={busy}>Remove the stored file</button>
    {/if}
  </div>
  {#if fileNote}<p class="cp-sub">Importing {fileNote}…</p>{/if}
</section>

<style>
  .cp-gate { max-width: 560px; margin: 8vh auto 0; padding: 28px 26px; text-align: center;
    background: var(--glass); border: 1px solid var(--glassbd); border-radius: 22px; box-shadow: var(--shadow);
    backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2); }
  .cp-gate-title { margin: 0 0 10px; font-family: var(--font-display); font-weight: 700; letter-spacing: 0.18em;
    text-transform: uppercase; font-size: 1.35rem; color: var(--gold-ink); }
  .cp-gate-line, .cp-gate-msg { margin: 6px auto; max-width: 46ch; font-family: var(--font-body); font-size: 0.95rem; line-height: 1.5;
    color: var(--zcream); overflow-wrap: anywhere; white-space: pre-wrap; }
  .cp-gate-msg { color: var(--text); }
  .cp-gate-shape { margin: 12px auto 0; }
  .cp-gate-shape code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85em; color: var(--gold-ink); }
  .cp-gate-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 18px; }
  .cp-gate-upload { padding: 10px 26px; border-radius: 999px; border: 1px solid var(--gold2); cursor: pointer;
    background: linear-gradient(180deg, var(--gold3), var(--goldm)); color: var(--on-gold); font-family: var(--font-display);
    font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; font-size: 0.95rem;
    box-shadow: 0 0 22px var(--glow); animation: cpBtnPulse 1.5s ease-in-out infinite; }
  .cp-gate-upload:hover { filter: brightness(1.05); }
  .cp-gate-upload:disabled { opacity: 0.6; cursor: default; animation: none; }
  .cp-gate-upload:focus-visible, .cp-gate-quiet:focus-visible { outline: 2px solid var(--gold-ink); outline-offset: 3px; }
  .cp-gate-quiet { padding: 8px 18px; border-radius: 999px; border: 1px solid var(--hairline); cursor: pointer;
    background: transparent; color: var(--zcream); font-family: inherit; font-size: 0.88rem; }
  .cp-gate-quiet:hover { background: color-mix(in srgb, var(--goldm) 12%, transparent); }
  .cp-gate-file { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .cp-gate-upload { animation: none; } }
  :global(body.cp-reduced) .cp-gate-upload { animation: none; }
  @keyframes cpBtnPulse { 0%, 100% { box-shadow: 0 0 10px var(--glow); } 50% { box-shadow: 0 0 26px var(--glow); } }
  @media (max-width: 480px) { .cp-gate { margin-top: 4vh; padding: 22px 16px; } .cp-gate-title { font-size: 1.15rem; } }
</style>
