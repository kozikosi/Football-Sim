/* dataset-preview-plugin.mjs — the S15 rehearsal of the deploy-time dataset asset.
 *
 * WHY THIS EXISTS (Wave 4, the Architect's answers §1): with the ?raw imports gone, EVERY boot loads
 * through the loader, and an http boot fetches /dataset/nfl.json — a deploy-time asset that is never
 * committed and never written into dist/. His prescribed method for checks was a per-page
 * Playwright route. This plugin answers the SAME route at the server instead, for `vite dev` and
 * `vite preview` only (never `vite build` — no hook fires there): one place, every battery and every
 * staged falsifier copy inherits it, and the served bytes are built by the engine's OWN buildAsset
 * from data/nfl/*.csv — the same function tools/release-assemble.mjs runs at release time.
 *
 * LAWS
 *   • IN MEMORY ONLY: nothing is written under the project folder or dist/ (the Architect's rule).
 *   • HONEST 404: with data/nfl/*.csv absent the route answers 404, so the shell's empty state is
 *     exactly what a host without the asset shows. No fictional league is ever served.
 *   • IDENTITY: the response carries x-cp-dataset: preview-in-memory and the asset's dataVersion
 *     hash, so a receipt can prove WHICH data a battery ran against.
 *
 * Usage (vite.config.js): plugins: [svelte(), datasetPreview()]  — no options.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DATASET_PATH = '/dataset/nfl.json';
const FILES = { ratings: 'madden27-ratings.csv', freeAgents: 'free-agents-old-ratings.csv', ids: 'player-ids.csv' };

export function datasetPreview() {
  let root = '';
  let cache = null;   // { text, dataVersion, players } | { missing: true }

  async function asset() {
    if (cache) return cache;
    const dir = join(root, 'data', 'nfl');
    const present = Object.values(FILES).every((f) => existsSync(join(dir, f)));
    if (!present) { cache = { missing: true }; return cache; }
    const files = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, readFileSync(join(dir, f), 'utf8')]));
    // The engine runs under Node through the tree's own register (the Part-D precompiled copy), the
    // same door every node battery uses. Absolute file URLs: Vite bundles vite.config.js, so a
    // relative import.meta.url would point at its temp file, not at this tree.
    await import(pathToFileURL(join(root, 'scripts', 'node-port-register.mjs')).href);
    const mod = await import(pathToFileURL(join(root, 'src', 'lib', 'port', 'datasetAsset.ts')).href);
    const built = await mod.buildAsset(files);
    cache = { text: built.text, dataVersion: built.dataVersion, players: built.players };
    return cache;
  }

  const middleware = () => async (req, res, next) => {
    if (!req.url || !req.url.split('?')[0].endsWith(DATASET_PATH)) return next();
    const a = await asset();
    if (a.missing) { res.statusCode = 404; res.setHeader('content-type', 'text/plain'); res.end('no dataset on this host'); return; }
    const body = a.text;
    res.statusCode = 200;
    res.setHeader('content-type', 'application/json');
    res.setHeader('cache-control', 'no-store');
    res.setHeader('x-cp-dataset', 'preview-in-memory');
    res.setHeader('x-cp-dataset-version', a.dataVersion);
    res.end(body);
  };

  return {
    name: 'cp-dataset-preview',
    configResolved(c) { root = c.root; },
    configureServer(s) { s.middlewares.use(middleware()); },
    configurePreviewServer(s) { s.middlewares.use(middleware()); },
  };
}
