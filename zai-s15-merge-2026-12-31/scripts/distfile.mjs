/* distfile.mjs — the w89 single-file discipline: post-build, inline every asset into dist/index.html
 * and strip crossorigin so the page boots from vanilla file:// with zero blocked requests.
 * Output: dist/single.html (the self-contained artifact the file:// battery boots). */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TREE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');   // scripts/ -> <tree>
const distDir = path.join(TREE, 'dist');
const index = path.join(distDir, 'index.html');
let html = fs.readFileSync(index, 'utf8');

// inline every local <script src> and <link href> asset — S15 §4.10: vite base is '/' now, so the
// asset URLs are ROOT-RELATIVE (/assets/…); the legacy ./assets/… form still matches (both inline)
const scriptRe = /<script type="module"[^>]*src="(?:\.|\/)+(assets\/[^"]+)"[^>]*><\/script>/g;
const linkRe = /<link rel="stylesheet"[^>]*href="(?:\.|\/)+(assets\/[^"]+)"[^>]*>/g;

// S15 (G — the Vite 8 rider surfaced this): the replacement is a FUNCTION. A string replacement makes
// String.replace interpret `$` patterns — `$$` becomes one `$` — and the Svelte 5 runtime's `$$events`
// came out as `$events` (measured: single.html died on file:// with "missing ) after argument list" while
// the same asset ran). A function replacer inserts the text verbatim.
for (const m of [...html.matchAll(scriptRe)]) {
  const js = fs.readFileSync(path.join(distDir, m[1]), 'utf8');
  html = html.replace(m[0], () => `<script type="module">${js.replace(/<\/script>/g, '<\\/script>')}</script>`);
}
for (const m of [...html.matchAll(linkRe)]) {
  const css = fs.readFileSync(path.join(distDir, m[1]), 'utf8');
  html = html.replace(m[0], () => `<style>${css}</style>`);
}
// POST-CHECK (the receipt law): every inlined script must equal its asset byte for byte once the one
// escaping is undone. A divergence here means the inline step changed the program — refuse the file.
for (const m of [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)]) {
  const jsName = fs.readdirSync(distDir + '/assets').find((f) => f.endsWith('.js'));
  const asset = fs.readFileSync(path.join(distDir, 'assets', jsName), 'utf8');
  if (m[1].replace(/<\\\/script>/g, '</script>') !== asset) { console.error('distfile: the inlined script differs from ' + jsName + ' — refusing to write single.html'); process.exit(1); }
}
// strip crossorigin (file:// needs no CORS and the attribute triggers warnings)
html = html.replace(/ crossorigin(="")?/g, '');

const out = path.join(distDir, 'single.html');
fs.writeFileSync(out, html);
const kb = (fs.statSync(out).size / 1024).toFixed(1);
console.log(`single-file dist written: dist/single.html (${kb} KB) — no external refs: ${!/src="(?:\.|\/)+assets/.test(html) && !/href="(?:\.|\/)+assets/.test(html)}`);
