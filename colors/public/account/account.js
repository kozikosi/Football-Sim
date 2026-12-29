// Delete your own account. Served at /account/ by every build. Every function takes fetch, so server/test/account-page.test.ts drives it.
// It never reads or writes the browser's storage, so saves on the device stay.

async function ask(f, method, path, { user, body } = {}) {
  const headers = {};
  if (user !== undefined) headers['x-sync-user'] = user;      // the server refuses if the sign-in now belongs to another account
  if (body !== undefined) headers['content-type'] = 'application/json';
  const res = await f(path, { method, headers, credentials: 'same-origin', cache: 'no-store', ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
  let json = null, parsed = true;
  try { json = await res.json(); } catch { parsed = false; }
  return { status: res.status, json, parsed };
}
const UNREACHABLE = 'The server could not be reached. Check your connection and reload this page.';

export async function whoAmI(f) {
  try {
    const r = await ask(f, 'GET', '/api/auth/get-session');
    const u = r.json?.user;
    if (r.status === 200 && typeof u?.id === 'string') return { state: 'in', id: u.id, name: String(u.name ?? ''), email: String(u.email ?? '') };
    if (r.status === 200 && r.parsed && r.json === null) return { state: 'out' };
    return { state: 'error', message: r.json?.message ?? UNREACHABLE };
  } catch { return { state: 'error', message: UNREACHABLE }; }
}

export async function signInUrl(f) {
  try {
    const r = await ask(f, 'POST', '/api/auth/sign-in/social', { body: { provider: 'github', callbackURL: '/account/' } });
    if (r.status === 200 && typeof r.json?.url === 'string') return { ok: true, url: r.json.url };
    if (r.status === 429) return { ok: false, message: 'Too many tries. Wait 10 seconds and press it again.' };
    return { ok: false, message: r.json?.message ?? 'Sign-in could not start. Try again in a minute.' };
  } catch { return { ok: false, message: UNREACHABLE }; }
}

export async function signOut(f) {
  try { await ask(f, 'POST', '/api/auth/sign-out', { body: {} }); } catch { /* the next session check shows the truth */ }
}

export async function deleteMyAccount(f, userId) {
  let r;
  try { r = await ask(f, 'DELETE', '/api/account', { user: userId, body: { confirm: true } }); }
  catch { return { ok: false, message: 'Could not confirm that the account was deleted. Reload this page to check.' }; }
  if (r.status === 200) { await signOut(f); return { ok: true }; }
  if (r.json?.error === 'wrong-user') return { ok: false, message: 'This browser is now signed in as a different account. Nothing was deleted. Reload this page.' };
  return { ok: false, message: 'Nothing was deleted. ' + (r.json?.message ?? 'Try again in a minute.') };
}

function start() {
  const f = (input, init) => fetch(input, init);
  const el = (id) => document.getElementById(id);
  let user = null;
  const say = (text) => { el('status').textContent = text; };
  const view = (name) => { for (const s of document.querySelectorAll('[data-view]')) s.hidden = s.dataset.view !== name; };
  const busy = (on) => { for (const b of document.querySelectorAll('button')) b.disabled = on; };
  async function load() {
    view(''); say('Checking sign-in…');
    const me = await whoAmI(f);
    if (me.state === 'error') { say(me.message); return; }
    say('');
    if (me.state === 'out') { view('out'); return; }
    user = me.id;
    el('who').textContent = me.email ? `${me.name} (${me.email})` : me.name;
    view('in');
  }
  const on = (id, work) => el(id).addEventListener('click', async () => { busy(true); try { await work(); } finally { busy(false); } });
  on('signin', async () => { say(''); const s = await signInUrl(f); if (s.ok) location.assign(s.url); else say(s.message); });
  on('signout', async () => { await signOut(f); await load(); });
  on('delete', async () => { say(''); view('confirm'); });
  on('cancel', async () => { say(''); view('in'); });
  on('confirm', async () => {
    say('Deleting…');
    const r = await deleteMyAccount(f, user);
    if (r.ok) { view('done'); say(''); } else say(r.message);
  });
  void load();
}
if (typeof document !== 'undefined') start();
