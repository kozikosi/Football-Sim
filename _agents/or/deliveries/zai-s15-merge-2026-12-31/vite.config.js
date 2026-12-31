import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { sourceTreeSha } from './scripts/source-tree-sha.mjs';
import { datasetPreview } from './scripts/dataset-preview-plugin.mjs';

// item 10 (byte-latch — orcads R9 / porca B1): the build embeds the SOURCE-TREE hash it was built
// from (__CP_TREE_SHA__, the same walk scripts/gen-seam-card.mjs records as the card's treeSha).
// The dev-gated SeamCard chip shows the card ONLY when the two match; unequal or missing renders
// `UNKNOWN · generated before the last edit` with NO numeric fields — no default-green fallback.
const CP_TREE_SHA = sourceTreeSha();

// S15 (G — the Vite 8 rider): the stack is the Owner's decided one (R-13: Svelte 5 + Vite 8), the
// same toolchain the Architect's colors/ tree runs (vite ^8.4.6, plugin ^7.3.1). The sitting-7 tree
// sat on Vite ^7.3.6 — drift against the decision, closed here.
export default defineConfig({
  plugins: [
    svelte(),
    // S15 (B — the boot loader): dev + preview answer /dataset/nfl.json IN MEMORY from data/nfl/*.csv
    // (the deploy-time asset's rehearsal). Never in dist/, never in the build. See the plugin's header.
    datasetPreview(),
  ],
  // S15 §4.10 (the Workers static hand-over): asset URLs are ROOT-RELATIVE — a Worker serves
  // dist/ at the origin root, so every asset path must resolve from '/'. The single-file
  // distfile inlines everything, so the file:// law is unaffected.
  base: '/',
  server: { port: 5179 },
  preview: { port: 4179 },
  // S15 (G — measured): Vite 8's default CSS minifier (Lightning CSS) emits ONLY `-webkit-backdrop-filter`
  // where the source authors both forms; Vite 7's esbuild kept both. Measured: the glass panel computed
  // backdropFilter "none" in Chromium and law S33 died. Pinning esbuild restores the authored pair byte
  // for byte. (Flagged for the Architect: his colors/ tree is on the same Vite 8.4.6.)
  build: { cssMinify: 'esbuild' },
  define: {
    __CP_TREE_SHA__: JSON.stringify(CP_TREE_SHA),
  },
});
