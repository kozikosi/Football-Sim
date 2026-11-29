// TEMPORARY: wiring for the trial-deploy check page. All logic is in checks.ts.
import { checkSite, deleteTestData, measure, receiveTestSave, sendTestSave, signInUrl, signOut, testRateLimit, whoAmI } from './checks.ts';
import type { Line } from './checks.ts';

const f: typeof fetch = (input, init) => fetch(input, init);
const el = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const button = (id: string): HTMLButtonElement => el<HTMLButtonElement>(id);
const NEEDS_SIGN_IN = ['send', 'receive', 'measure', 'limit', 'delete'];
const report: string[] = [];
let user: string | null = null;
let busy = false;

function show(title: string, lines: Line[]): void {
  const stamp = new Date().toISOString().slice(11, 19) + ' UTC';
  const block = document.createElement('section');
  const h = document.createElement('h3'); h.textContent = `${title} (${stamp})`; block.append(h);
  report.push(`${title} (${stamp})`);
  for (const l of lines) {
    const p = document.createElement('p'); p.className = l.mark.toLowerCase(); p.textContent = `${l.mark}  ${l.text}`; block.append(p);
    report.push(`  ${l.mark}  ${l.text}`);
  }
  el('results').prepend(block);
}
function paint(): void {
  for (const b of document.querySelectorAll('button')) b.disabled = busy || (user === null && NEEDS_SIGN_IN.includes(b.id));
  el('who').textContent = busy ? 'Working…' : user === null ? 'Not signed in.' : 'Signed in.';
  el('signin').hidden = user !== null;
  el('signout').hidden = user === null;
}
async function during(work: () => Promise<void>): Promise<void> {
  if (busy) return;
  busy = true; paint();
  try { await work(); } catch (e) { show('Page error', [{ mark: 'FAIL', text: e instanceof Error ? e.message : String(e) }]); }
  user = await whoAmI(f);
  busy = false; paint();
}
const on = (id: string, work: () => Promise<void>): void => button(id).addEventListener('click', () => void during(work));
const action = (id: string, title: string, run: (u: string) => Promise<Line[]>): void => on(id, async () => { if (user !== null) show(title, await run(user)); });

on('site', async () => show('Site', await checkSite(f)));
on('signin', async () => { const r = await signInUrl(f); if (r.ok) location.assign(r.url); else show('Sign-in', [{ mark: 'FAIL', text: r.message }]); });
on('signout', () => signOut(f));
action('send', 'Send', (u) => sendTestSave(f, u));
action('receive', 'Receive', (u) => receiveTestSave(f, u));
action('measure', 'Processor time', (u) => measure(f, u));
action('limit', 'Rate limit', (u) => testRateLimit(f, u));
// Deleting takes two presses.
const confirmRow = el('confirm');
button('delete').addEventListener('click', () => { confirmRow.hidden = false; });
button('keep').addEventListener('click', () => { confirmRow.hidden = true; });
action('really', 'Delete', async (u) => { confirmRow.hidden = true; return deleteTestData(f, u); });
button('copy').addEventListener('click', () => {
  const text = report.join('\n');
  const box = el<HTMLTextAreaElement>('copied');
  box.value = text; box.hidden = false; box.select();
  navigator.clipboard?.writeText(text).then(() => { el('copynote').textContent = 'Copied.'; }, () => { el('copynote').textContent = 'Select the text below and copy it.'; });
});

void during(async () => show('Site', await checkSite(f)));
