#!/usr/bin/env node
/* close-out-chain.mjs — item 3 (close-out chain order — DS N2/N3 / Pickle D2 / HY4 D2).
 *
 * Regenerates the derived surfaces in DEPENDENCY ORDER and files the output at each step, then
 * loops until the chain reaches its fixed point: the seal count stable twice AND seam-card.json's
 * sealCount equal to the live CHECKSUMS.txt lines AND gate-manifest PASS AND the R5 convergence
 * legs green (gen-state-block --check exit 0 + check-claims --phase packaging exit 0 — the chain,
 * 2026-11-28: prose that the seal no longer describes can never converge). The chain:
 *
 *   node scripts/gen-seam-card.mjs          (the provenance card — runs through the port door)
 *   node scripts/gen-contract-golden.mjs    (the seam shape golden — port door)
 *   node scripts/gen-freshness.mjs          (the input-hash map)
 *   node tools/shell-status.mjs             (SHELL-STATUS.md is MEASURED — writes dist-manifest.json too)
 *   node scripts/gen-state-block.mjs        (README/ZAI/hand-over state blocks from the live claims)
 *   node scripts/gen-claims-index.mjs       (the Verifier's one page)
 *   node scripts/gen-cutover-proof.mjs      (the one-page cutover proof)
 *   node scripts/regen-manifest.mjs         (THE RESEAL — CHECKSUMS.txt + MANIFEST.txt + manifest-facts.json)
 *   node scripts/gate-manifest.mjs          (PASS or the chain dies)
 *   node scripts/gate-numerals.mjs          (CLEAN, run twice — ×2 is the law)
 *
 * All generators are DETERMINISTIC at fixed bytes (content stamps, no wall clock), so the loop
 * converges: regen-manifest writes manifest-facts.json after CHECKSUMS.txt, pass 2 lists it (the
 * seal grows by one line), pass 3 stabilises — the loop exits only when a pass changes nothing and
 * a repeat pass changes nothing again.
 *
 * Run: node scripts/close-out-chain.mjs   (exit 0 = converged + gates green; exit 1 = named)
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (rel) => path.join(ROOT, rel);
const run = (name, cmd, args) => {
  console.log(`\n== chain step: ${name}`);
  const o = execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 420000, maxBuffer: 1024 * 1024 * 32, env: { ...process.env, CP_PIN: '408410477' } });
  process.stdout.write(o);
  return o;
};
const sealLines = () => fs.readFileSync(P('CHECKSUMS.txt'), 'utf8').split('\n').filter((l) => l.trim()).length;
const cardSeal = () => JSON.parse(fs.readFileSync(P('seam-card.json'), 'utf8')).sealCount;

const CHAIN = [
  ['gen-seam-card.mjs (port door)', 'node', ['--import', './scripts/node-port-register.mjs', 'scripts/gen-seam-card.mjs']],
  ['gen-contract-golden.mjs (port door)', 'node', ['--import', './scripts/node-port-register.mjs', 'scripts/gen-contract-golden.mjs']],
  ['gen-freshness.mjs', 'node', ['scripts/gen-freshness.mjs']],
  ['tools/shell-status.mjs', 'node', ['--import', './scripts/node-port-register.mjs', 'tools/shell-status.mjs']],
  ['gen-state-block.mjs', 'node', ['scripts/gen-state-block.mjs']],
  ['gen-claims-index.mjs', 'node', ['scripts/gen-claims-index.mjs']],
  ['gen-cutover-proof.mjs', 'node', ['scripts/gen-cutover-proof.mjs']],
  ['regen-manifest.mjs (the reseal)', 'node', ['scripts/regen-manifest.mjs']],
  ['gate-manifest.mjs', 'node', ['scripts/gate-manifest.mjs']],
  ['gate-numerals.mjs (×2 pass 1)', 'node', ['scripts/gate-numerals.mjs']],
  ['gate-numerals.mjs (×2 pass 2)', 'node', ['scripts/gate-numerals.mjs']],
];

let stableTwice = 0, lastSeal = -1, pass = 0;
// R5 (hy4 R2, 2026-11-28): the old predicate (seal stable twice && card agrees) could print
// CLOSE-OUT CHAIN CONVERGED while the HUMAN surfaces were stale — the measured case at the
// 2026-11-28 PARTIAL bytes: the on-disk state blocks said `30 OK · 6 RED` with a false
// `412 OK / 4 FAILED` seal-verifies line while the live seal was 416 OK / 0 FAILED. Two legs close
// that class: the generated prose must be current (gen-state-block --check exit 0) and the
// packaging claims must be green (a RED row means the bytes the seal describes still carry a named
// defect — the chain keeps looping, never seals over it).
const legEnv = { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 420000, maxBuffer: 1024 * 1024 * 32, env: { ...process.env, CP_PIN: '408410477' } };
const legFailures = [];
function convergenceLegs() {
  legFailures.length = 0;
  console.log('\n== convergence legs (R5): the generated prose and the packaging claims must agree with the seal');
  try { process.stdout.write(execFileSync('node', ['scripts/gen-state-block.mjs', '--check'], legEnv)); }
  catch (e) { legFailures.push('gen-state-block --check'); process.stdout.write(String((e.stdout || '') + (e.stderr || ''))); }
  try { process.stdout.write(execFileSync('node', ['scripts/check-claims.mjs', '--phase', 'packaging'], legEnv)); }
  catch (e) { legFailures.push('check-claims --phase packaging'); process.stdout.write(String((e.stdout || '') + (e.stderr || ''))); }
  return legFailures.length === 0;
}
for (pass = 1; pass <= 6; pass++) {
  console.log(`\n########## close-out chain pass ${pass} ##########`);
  // a step may FAIL mid-loop without killing the chain: the reseal ↔ manifest-facts dance needs a
  // second pass to stabilise (measured 2026-11-29: after content changed, pass 1's gate-manifest
  // read the facts hash the seal recorded BEFORE the regen rewrote facts — the designed dance, not
  // a defect). The law holds: convergence requires the LAST TWO passes to run EVERY step green —
  // any failing step resets the stability counter, and the chain never exits 0 on a failed pass.
  let passFailed = false;
  for (const [name, cmd, args] of CHAIN) {
    try { run(name, cmd, args); }
    catch (e) {
      passFailed = true;
      process.stdout.write(String((e.stdout || '') + (e.stderr || '')));
      console.log(`\nchain step ${name} exited ${e.status} — the convergence dance continues (the chain exits 0 only on passes where EVERY step is green)`);
    }
  }
  const seal = sealLines(), card = cardSeal();
  const agrees = seal === card;
  console.log(`\nchain pass ${pass}: seal lines ${seal}, seam-card sealCount ${card}, agreement ${agrees ? 'YES' : 'NO'}${passFailed ? ', a step FAILED this pass' : ''}`);
  if (seal === lastSeal && agrees && !passFailed) stableTwice++; else stableTwice = 0;
  lastSeal = seal;
  if (stableTwice >= 2) {
    if (!convergenceLegs()) {
      console.log(`\nconvergence legs FAILED (${legFailures.join(', ')}) — the seal is stable but the prose/claims are not; the chain keeps looping`);
      stableTwice = 0;
      continue;
    }
    console.log(`\nCLOSE-OUT CHAIN CONVERGED: the seal count was stable and card-agreed across passes ${pass - 1} and ${pass}, and both R5 legs are green (state blocks current, packaging claims green)`);
    process.exit(0);
  }
}
console.error(`close-out chain: NO CONVERGENCE after 6 passes${legFailures.length ? ` — outstanding leg failures: ${legFailures.join(', ')}` : ' — the seal kept changing; investigate before resealing'}`);
process.exit(1);
