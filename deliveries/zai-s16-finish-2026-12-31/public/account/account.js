// Create, sign in to and delete your own account. Served at /account/ by every build. Every function takes fetch, so server/test/account-page.test.ts drives it.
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
    if (r.status === 200 && typeof u?.id === 'string') return { state: 'in', id: u.id, name: String(u.name ?? '') };
    if (r.status === 200 && r.parsed && r.json === null) return { state: 'out' };
    return { state: 'error', message: r.json?.message ?? UNREACHABLE };
  } catch { return { state: 'error', message: UNREACHABLE }; }
}

export const PROVIDERS = { github: 'GitHub', google: 'Google', discord: 'Discord', microsoft: 'Microsoft', facebook: 'Facebook', twitch: 'Twitch' };
const TOO_MANY = 'Too many tries. Wait 10 seconds and press it again.';
const FAILED = 'Sign-in could not start. Try again in a minute.';
// one request; a success is {ok:true, json}, anything else says why in words
async function send(f, method, path, body, fallback = FAILED) {
  try {
    const r = await ask(f, method, path, body === undefined ? {} : { body });
    if (r.status === 200 && r.parsed) return { ok: true, json: r.json };
    return { ok: false, message: r.status === 429 ? TOO_MANY : r.json?.message ?? fallback };
  } catch { return { ok: false, message: UNREACHABLE }; }
}

export async function signInMethods(f) {
  const r = await send(f, 'GET', '/api/sign-in-methods');
  return r.ok && Array.isArray(r.json?.social) ? r.json : null;
}

export async function signInUrl(f, provider) {
  const r = await send(f, 'POST', '/api/auth/sign-in/social', { provider, callbackURL: '/account/' });
  if (r.ok) return typeof r.json?.url === 'string' ? { ok: true, url: r.json.url } : { ok: false, message: FAILED };
  return r;
}

// --- username + password. The stretching happens here (the free server cannot afford it) and must never change, or old accounts stop opening.
export async function passwordKey(username, password) {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('76pancakes.v1:' + username.toLowerCase()), iterations: 600000 }, base, 256);
  return Array.from(new Uint8Array(bits), (x) => x.toString(16).padStart(2, '0')).join('');
}
export function passwordProblem(username, password) {
  if (!/^[a-zA-Z0-9_.]{3,30}$/.test(username)) return 'A username is 3 to 30 letters, numbers, dots or underscores.';
  if (password.length < 10) return 'Use a password of at least 10 characters.';
  if (password.toLowerCase() === username.toLowerCase()) return 'The password cannot be the username.';
  return null;
}
export async function createWithPassword(f, username, password) {
  const problem = passwordProblem(username, password);
  if (problem) return { ok: false, message: problem };
  // the server replaces name and email with its own; no real email is asked for or kept
  const r = await send(f, 'POST', '/api/auth/sign-up/email', { username, name: username, email: 'none@users.invalid', password: await passwordKey(username, password) }, 'The account was not created.');
  return r.ok ? { ok: true } : r;
}
export async function signInWithPassword(f, username, password) {
  if (!username || !password) return { ok: false, message: 'Type your username and password.' };
  const r = await send(f, 'POST', '/api/auth/sign-in/username', { username, password: await passwordKey(username, password) }, 'That username and password did not match.');
  return r.ok ? { ok: true } : r;
}

// --- passkeys. `creds` is the browser's WebAuthn (null when this browser is too old for it).
export function browserPasskeys() {
  const P = globalThis.PublicKeyCredential;
  if (!P?.parseCreationOptionsFromJSON || !P.parseRequestOptionsFromJSON || !navigator.credentials) return null;
  return {
    parse: (o, kind) => (kind === 'create' ? P.parseCreationOptionsFromJSON(o) : P.parseRequestOptionsFromJSON(o)),
    create: (publicKey) => navigator.credentials.create({ publicKey }),
    get: (publicKey) => navigator.credentials.get({ publicKey }),
  };
}
async function ceremony(f, creds, kind, optionsPath, verifyPath, extra) {
  const options = await send(f, 'GET', optionsPath);
  if (!options.ok) return options;
  let made;
  try { made = await creds[kind](creds.parse(options.json, kind)); }
  catch { return { ok: false, message: 'The passkey was cancelled or not available. Nothing changed.' }; }
  const r = await send(f, 'POST', verifyPath, { response: typeof made.toJSON === 'function' ? made.toJSON() : made, ...extra }, 'The passkey was not accepted.');
  return r.ok ? { ok: true } : r;
}
export const createPasskey = (f, creds, name) => ceremony(f, creds, 'create', '/api/auth/passkey/generate-register-options?context=' + encodeURIComponent(name || 'Player'), '/api/auth/passkey/verify-registration', { createSession: true });
export const signInWithPasskey = (f, creds) => ceremony(f, creds, 'get', '/api/auth/passkey/generate-authenticate-options', '/api/auth/passkey/verify-authentication', {});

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
  const creds = browserPasskeys();
  let user = null, userName = '';
  const say = (text) => { el('status').textContent = text; };
  const view = (name) => { for (const s of document.querySelectorAll('[data-view]')) s.hidden = s.dataset.view !== name; };
  const busy = (on) => { for (const b of document.querySelectorAll('button')) b.disabled = on; };
  const on = (node, event, work) => node.addEventListener(event, async (e) => { e.preventDefault(); busy(true); try { await work(); } finally { busy(false); } });
  async function load() {
    view(''); say('Checking sign-in…');
    const me = await whoAmI(f);
    if (me.state === 'error') { say(me.message); return; }
    say('');
    if (me.state === 'out') { view('out'); return; }
    user = me.id; userName = me.name;
    el('who').textContent = userName;
    el('addpasskey').hidden = !creds;
    view('in');
  }
  const done = async (r) => { if (r.ok) await load(); else say(r.message); };
  async function offer() {
    const methods = await signInMethods(f);
    for (const id of methods?.social ?? []) {
      if (!PROVIDERS[id]) continue;
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = 'Continue with ' + PROVIDERS[id];
      on(b, 'click', async () => { say(''); const s = await signInUrl(f, id); if (s.ok) location.assign(s.url); else say(s.message); });
      el('social').append(b);
    }
    el('passkeys').hidden = !(methods?.passkey && creds);
    el('password-form').hidden = !methods?.password;
  }
  on(el('passkey-create'), 'click', async () => { say(''); await done(await createPasskey(f, creds, el('display').value.trim())); });
  on(el('passkey-signin'), 'click', async () => { say(''); await done(await signInWithPasskey(f, creds)); });
  const typed = () => [el('username').value.trim(), el('password').value];
  on(el('password-form'), 'submit', async () => { say('Signing in…'); await done(await signInWithPassword(f, ...typed())); });
  on(el('password-create'), 'click', async () => { say('Creating your account…'); const r = await createWithPassword(f, ...typed()); if (r.ok) el('password').value = ''; await done(r); });
  on(el('addpasskey'), 'click', async () => { say(''); const r = await createPasskey(f, creds, userName); say(r.ok ? 'Passkey added.' : r.message); });
  on(el('signout'), 'click', async () => { await signOut(f); el('password').value = ''; await load(); });
  on(el('delete'), 'click', async () => { say(''); view('confirm'); });
  on(el('cancel'), 'click', async () => { say(''); view('in'); });
  on(el('confirm'), 'click', async () => {
    say('Deleting…');
    const r = await deleteMyAccount(f, user);
    if (r.ok) { view('done'); say(''); } else say(r.message);
  });
  void offer().then(load);
}
if (typeof document !== 'undefined') start();
