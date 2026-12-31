import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { datasetPreview } from './tools/dataset-preview-plugin.mjs'

export default defineConfig({
  // datasetPreview answers /dataset/nfl.json for dev and preview only; a build never contains player data
  plugins: [svelte(), datasetPreview()],
  // the dev page loads the baked pack from ../data/packs, outside this folder
  server: { fs: { allow: ['..'] } },
  // Vite 8's default CSS minifier keeps only -webkit-backdrop-filter, so the glass panels lose their blur
  build: { cssMinify: 'esbuild' },
  // the dev-only seam card shows numbers only for a matching build hash; this build records none
  define: { __CP_TREE_SHA__: JSON.stringify('') },
})
