/* anchor-check.mjs — S15: every mustReplace() anchor in the falsifiers must be present in its target
 * file at the CURRENT bytes. A moved anchor is a falsifier that cannot run (the fifth-PARTIAL class:
 * 13b stopped on F23-w14 TARGET MOVED after seven clean DIEDs). Run this BEFORE a composite.
 * Usage: node scripts/anchor-check.mjs   (exit 1 if any anchor moved) */
// static anchor check: every mustReplace(...) template-literal anchor in a falsifier must be present in the target file
import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] ?? process.cwd();
let anyMoved = 0;
for (const f of ['scripts/falsify-board.mjs', 'scripts/falsify-slot.mjs', 'scripts/shell-falsifier.mjs', 'scripts/receipt-falsifier.mjs']) {
  const src = fs.readFileSync(path.join(ROOT, f), 'utf8'); let bad = 0, n = 0;
  const re = /mustReplace\(\s*path\.join\([^,]+,\s*'([^']+)'\s*\)\s*,\s*`((?:[^`\\]|\\.)*)`/g; let m;
  while ((m = re.exec(src))) {
    n++; const file = path.join(ROOT, m[1]); const anchor = m[2].replace(/\\`/g, '`').replace(/\\\$/g, '$').replace(/\\n/g, '\n');
    const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    const ok = text !== null && text.includes(anchor);
    if (!ok) { bad++; anyMoved++; const line = src.slice(0, m.index).split('\n').length; console.log(`MOVED  ${f}:${line}  ${m[1]}  anchor starts: ${JSON.stringify(anchor.trim().slice(0, 70))}`); }
  }
  console.log(`${f}: ${n} anchors, ${bad} moved`);
}

console.log(`== ANCHOR CHECK · ${anyMoved === 0 ? 'CLEAN' : 'MOVED ' + anyMoved} ==`);
process.exit(anyMoved ? 1 : 0);
