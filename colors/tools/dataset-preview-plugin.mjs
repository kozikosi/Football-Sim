// dev and preview only (never build): answers /dataset/nfl.json in memory from ../data/nfl/*.csv, built by the same
// function tools/release-assemble.mjs uses. Nothing is written to disk. Without the CSVs it answers 404.
// From Z.ai's S16 tree; paths adjusted for colors/.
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
    const dir = join(root, '..', 'data', 'nfl');
    const present = Object.values(FILES).every((f) => existsSync(join(dir, f)));
    if (!present) { cache = { missing: true }; return cache; }
    const files = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, readFileSync(join(dir, f), 'utf8')]));
    const mod = await import(pathToFileURL(join(root, 'src', 'boot', 'dataset-asset.ts')).href);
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
