// 67 Cakepanz — the entry. The user-facing brand is 76 Pancakes.
//
// S15 (Wave 4 — the boot loader): the app no longer imports player data. Every boot, with or without
// ?dev=1, gets its rows from the Architect's loader (port/datasetAsset.ts): the user's stored CSV first,
// then the site's deploy-time asset /dataset/nfl.json, then the empty state. The loader is AWAITED HERE
// and its result is handed to App as a prop — the draft store is built once from those rows (App.svelte's
// own note: reassigning the store would leave the screen on the old readable). A good upload re-boots
// through the same function and re-mounts, so there is exactly one boot path.
import { mount, unmount } from 'svelte';
import App from './App.svelte';
import { createBootDatasetLoader } from './lib/port/datasetAsset.ts';
import { createLocalStorageModule, thawPool, DATASET_USER_KEY } from './lib/port/seam.ts';
import type { Player, FrozenPoolRow } from './lib/port/seam.ts';

export type BootResult =
  | { ok: true; players: Player[]; hash: string; source: 'bundled' | 'user' }
  | { ok: false; code: 'no-dataset' | 'user-invalid' | 'bundled-missing'; message: string };

// A CSV whose storage write failed (quota) is kept here for this page's lifetime — the Architect's
// rule: keep it in memory, do not reload, never lose the user's file to a full disk.
let memoryCsv: string | null = null;

export async function bootDataset(): Promise<BootResult> {
  const storage = createLocalStorageModule();
  const loader = createBootDatasetLoader({
    // file:// (the offline tent): a plain fetch logs a console error and would read as "check your
    // connection". Answering 404 ourselves reaches the empty state cleanly, upload works, and the page
    // makes zero non-file requests (the Architect's Wave 4 §2, verbatim).
    fetch: location.protocol === 'file:' ? async () => new Response(null, { status: 404 }) : fetch,
    stored: async () => {
      if (memoryCsv !== null) return memoryCsv;
      const r = await storage.read(DATASET_USER_KEY);
      return r.ok ? r.value : null;
    },
  });
  const r = await loader.load();
  if (r.ok) return { ok: true, players: thawPool(r.value.rows as readonly FrozenPoolRow[]), hash: r.value.hash, source: r.value.source };
  return { ok: false, code: r.error.code, message: r.error.message };
}

const target = document.getElementById('app')!;
let app: ReturnType<typeof mount> | null = null;

async function start(): Promise<void> {
  const boot = await bootDataset();
  app = mount(App, {
    target,
    props: {
      boot,
      // after a good upload: re-run the ONE boot path and re-mount on its result
      onreboot: async () => { if (app) await unmount(app); app = null; await start(); },
      rememberCsv: (text: string) => { memoryCsv = text; },
    },
  });
}
void start();
