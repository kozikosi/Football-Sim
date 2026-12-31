/* write-sidecar.mjs — S16: the transport sidecar, written over the PRODUCT bytes BEFORE the composite starts.
 *
 * Why this exists: S15's claims gate read `seal-count` RED because SHA256SUMS-S15.txt was created after the seal,
 * so manifest-facts.json never named it in skipped[] — and `acceptance-covers-this-tree` RED because the sidecar
 * and the state blocks were written after the attestation. The S16 order (REPORT-S16 §7): the sidecar exists
 * from the first regen, and it hashes only the bytes that do not change during the composite or the close-out
 * chain — the product tree. The meta layer (seal, manifest facts, freshness, dist manifest, the attestation, the
 * acceptance receipt, the generated state blocks, the receipts and the evidence frames) and the private dataset
 * are EXCLUDED BY DESIGN and named in the header, so writing them later cannot move a product hash.
 *
 * Usage: node scripts/write-sidecar.mjs            (writes SHA256SUMS-<TAG>.txt; TAG = S16 by default)
 *        TAG=S17 node scripts/write-sidecar.mjs    (a later sitting)
 * Verify: sha256sum -c SHA256SUMS-S16.txt          (inside the extracted tree)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TAG = process.env.TAG || 'S16';
const OUT = `SHA256SUMS-${TAG}.txt`;
const SKIP_DIRS = new Set(['node_modules', '.git', '.svelte-kit', 'shots', 'engine-node']);
// the meta layer + the dataset: hashed by nobody here, named in the header
const META_DIRS = ['dist', 'deliveries/receipts', 'deliveries/evidence'];
const META_FILES = new Set(['CHECKSUMS.txt', 'MANIFEST.txt', 'manifest-facts.json', 'freshness.json', 'dist-manifest.json', 'receipt-attestation.json', 'ACCEPTANCE-RECEIPTS.txt', 'SHELL-STATUS.md', 'README.md', 'ZAI.md', 'seam-card.json', 'START-OF-CHAT-ZAI.md', 'END-OF-CHAT-ZAI.md', 'REPORT-S16.md', 'INTAKE-S16.md', 'bulletin-entry-s16.md', 'deliveries/CUTOVER-PROOF.md', 'deliveries/zai-s15-closeout-handover-2026-11-21.md', 'deliveries/CLAIMS-INDEX.md', OUT]);   // the sitting's own documents cite the composite and are written after it
const DATASET = /^data\/nfl\/.*\.csv$/;
const rows = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(d, f.name), rel = path.relative(ROOT, p);
    if (SKIP_DIRS.has(f.name)) continue;
    if (f.isDirectory()) { if (META_DIRS.includes(rel)) continue; walk(p); }
    else if (META_FILES.has(rel) || DATASET.test(rel) || /^SHA256SUMS-.*\.txt$/.test(rel)) continue;
    else rows.push([crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'), rel]);
  }
};
walk(ROOT);
const head = [
  `# SHA256SUMS-${TAG}.txt — the PRODUCT bytes of deliveries/zai-${TAG.toLowerCase()}-finish-2026-12-31/ (Z.ai, S16)`,
  `# ${rows.length} files, sha256, sorted by path. Written BEFORE the acceptance composite so the seal names this file from its first regen.`,
  `# Excluded by design (they change during the composite / the close-out chain, or are private): ${META_DIRS.join(', ')}, ${[...META_FILES].filter((x) => x !== OUT).join(', ')}, data/nfl/*.csv, node_modules, shots/, any SHA256SUMS-*.txt.`,
  `# Verify inside the extracted tree: sha256sum -c ${OUT}`,
];
fs.writeFileSync(path.join(ROOT, OUT), head.join('\n') + '\n' + rows.map(([h, r]) => `${h}  ${r}`).join('\n') + '\n');
console.log(`write-sidecar: ${OUT} — ${rows.length} product files hashed (the meta layer, receipts, evidence, dist and the dataset excluded by design)`);
