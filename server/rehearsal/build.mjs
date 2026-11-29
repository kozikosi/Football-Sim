// TEMPORARY: adds the trial-deploy check page to a site folder, at /rehearsal/. For the rehearsal only; the launch build skips this step
// (it starts from an empty server/dist), so the page never ships with the game.
//   node server/rehearsal/build.mjs --dist server/dist
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const i = process.argv.indexOf('--dist');
const dist = i > 0 && process.argv[i + 1] ? resolve(process.argv[i + 1]) : null;
if (!dist || !existsSync(join(dist, 'index.html'))) { console.error('usage: node server/rehearsal/build.mjs --dist <site folder that already has index.html>'); process.exit(2); }
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const esbuild = createRequire(import.meta.url)('esbuild');       // server's own dev dependency
mkdirSync(join(dist, 'rehearsal'), { recursive: true });
await esbuild.build({ entryPoints: [here('./page.ts')], bundle: true, format: 'iife', target: 'es2022', outfile: join(dist, 'rehearsal', 'page.js'), logLevel: 'error' });
copyFileSync(here('./page.html'), join(dist, 'rehearsal', 'index.html'));
console.log('rehearsal check page added at /rehearsal/ (temporary; do not include it in the live build)');
