import { HTML } from './site.js';

// School bus API for Cloudflare Pages Functions + D1 (no Firebase).
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const err = (m, s = 400) => J({ error: m }, s);
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
async function hashPw(pw, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 100000 }, k, 256));
}
function same(a, b) { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; }
const str = (v, n = 200) => String(v ?? '').trim().slice(0, n);
const UNAME = /^[a-z0-9._-]{3,30}$/;
const SC = { routeId: 'routeId', childName: 'childName', parentName: 'parentName', phone: 'phone', name: 'name', lat: 'lat', lng: 'lng', order: 'ord', done: 'done', parentUid: 'parentUid' };
const SEL = 'SELECT id,routeId,childName,parentName,phone,name,lat,lng,ord AS "order",done,parentUid FROM stops';
const val = (k, v) => k === 'done' ? (v ? 1 : 0) : (k === 'lat' || k === 'lng' || k === 'order') ? Number(v) : str(v);
async function newSession(DB, uid) {
  const t = rnd(32);
  await DB.prepare('DELETE FROM sessions WHERE created<?').bind(Date.now() - 30 * 864e5).run();
  await DB.prepare('INSERT INTO sessions(token,userId,created) VALUES(?,?,?)').bind(t, uid, Date.now()).run();
  return t;
}
export async function onRequest({ request, env, params }) {
  const DB = env.DB;
  if (!DB) return err('Database not connected', 500);
  const p = params.path || [], m = request.method, path = p.join('/');
  let b = {};
  if (m === 'POST' || m === 'PUT' || m === 'PATCH') { try { b = await request.json(); } catch { } }
  try {
    const hasAdmin = () => DB.prepare("SELECT 1 x FROM users WHERE role='admin' LIMIT 1").first();
    if (path === 'status') return J({ needsSetup: !(await hasAdmin()) });
    if (path === 'setup' && m === 'POST') {
      if (await hasAdmin()) return err('Already set up', 403);
      if (!env.SETUP_KEY || !same(str(b.key), String(env.SETUP_KEY))) return err('Wrong setup key', 403);
      const u = str(b.username).toLowerCase();
      if (!UNAME.test(u) || str(b.password).length < 8) return err('Username: 3-30 letters or numbers. Password: at least 8 characters.');
      const id = rnd(8), salt = rnd(16);
      await DB.prepare('INSERT INTO users(id,role,name,username,salt,hash) VALUES(?,?,?,?,?,?)').bind(id, 'admin', 'Admin', u, salt, await hashPw(str(b.password), salt)).run();
      return J({ token: await newSession(DB, id), uid: id });
    }
    if (path === 'login' && m === 'POST') {
      const u = await DB.prepare('SELECT id,salt,hash FROM users WHERE username=?').bind(str(b.username).toLowerCase()).first();
      const h = await hashPw(String(b.password ?? ''), u ? u.salt : '00');
      if (!u || !same(h, u.hash)) return err('Wrong username or password', 401);
      return J({ token: await newSession(DB, u.id), uid: u.id });
    }
    const tok = (request.headers.get('authorization') || '').slice(7);
    const me = tok ? await DB.prepare('SELECT u.id,u.role,u.name,u.username,u.routeId FROM sessions s JOIN users u ON u.id=s.userId WHERE s.token=?').bind(tok).first() : null;
    if (!me) return err('Login required', 401);
    const adm = me.role === 'admin', drv = me.role === 'driver';
    if (path === 'me') return J(me);
    if (path === 'logout') { await DB.prepare('DELETE FROM sessions WHERE token=?').bind(tok).run(); return J({ ok: 1 }); }
    if (path === 'sync') {
      const q = async (sql, ...a) => (await DB.prepare(sql).bind(...a).all()).results;
      return J({
        routes: adm || drv ? await q('SELECT id,name FROM routes ORDER BY name') : [],
        stops: me.role === 'parent' ? await q(SEL + ' WHERE parentUid=?', me.id) : await q(SEL),
        users: adm ? await q('SELECT id,role,name,username,routeId FROM users ORDER BY role,name') : [],
        bus: await q('SELECT id,lat,lng,ts FROM bus'),
      });
    }
    const [c, id, sub] = p;
    if (c === 'routes') {
      if (!adm) return err('Admins only', 403);
      if (m === 'POST') { const i = rnd(8); await DB.prepare('INSERT INTO routes(id,name) VALUES(?,?)').bind(i, str(b.name, 80)).run(); return J({ id: i }); }
      if (m === 'PATCH' && id) { await DB.prepare('UPDATE routes SET name=? WHERE id=?').bind(str(b.name, 80), id).run(); return J({ ok: 1 }); }
      if (m === 'DELETE' && id) {
        await DB.batch([DB.prepare('DELETE FROM stops WHERE routeId=?').bind(id), DB.prepare('DELETE FROM bus WHERE id=?').bind(id), DB.prepare('DELETE FROM routes WHERE id=?').bind(id)]);
        return J({ ok: 1 });
      }
    }
    if (c === 'stops') {
      if (m === 'POST') {
        if (!adm) return err('Admins only', 403);
        const k = Object.keys(b).filter(x => SC[x]);
        if (!k.length) return err('No data');
        const i = rnd(8);
        await DB.prepare(`INSERT INTO stops(id,${k.map(x => SC[x]).join(',')}) VALUES(?${k.map(() => ',?').join('')})`).bind(i, ...k.map(x => val(x, b[x]))).run();
        return J({ id: i });
      }
      if (m === 'PATCH' && id) {
        const k = Object.keys(b).filter(x => SC[x] && (adm || (drv && x === 'done')));
        if (!k.length) return err('Not allowed', 403);
        await DB.prepare(`UPDATE stops SET ${k.map(x => SC[x] + '=?').join(',')} WHERE id=?`).bind(...k.map(x => val(x, b[x])), id).run();
        return J({ ok: 1 });
      }
      if (m === 'DELETE' && id) { if (!adm) return err('Admins only', 403); await DB.prepare('DELETE FROM stops WHERE id=?').bind(id).run(); return J({ ok: 1 }); }
    }
    if (c === 'users') {
      if (!adm) return err('Admins only', 403);
      if (m === 'POST' && !id) {
        const role = b.role, u = str(b.username).toLowerCase(), pw = str(b.password);
        if (!['driver', 'parent'].includes(role)) return err('Bad role');
        if (!UNAME.test(u)) return err('Username: 3-30 letters, numbers, dot, dash or underscore');
        if (pw.length < 6) return err('Password must be at least 6 characters');
        if (await DB.prepare('SELECT 1 x FROM users WHERE username=?').bind(u).first()) return err('Username already used', 409);
        const i = rnd(8), salt = rnd(16);
        await DB.prepare('INSERT INTO users(id,role,name,username,routeId,salt,hash) VALUES(?,?,?,?,?,?,?)').bind(i, role, str(b.name), u, str(b.routeId), salt, await hashPw(pw, salt)).run();
        return J({ id: i });
      }
      if (m === 'POST' && id && sub === 'password') {
        const pw = str(b.password);
        if (pw.length < 6) return err('Password must be at least 6 characters');
        const salt = rnd(16);
        await DB.batch([DB.prepare('UPDATE users SET salt=?,hash=? WHERE id=?').bind(salt, await hashPw(pw, salt), id), DB.prepare('DELETE FROM sessions WHERE userId=? AND token<>?').bind(id, tok)]);
        return J({ ok: 1 });
      }
      if (m === 'DELETE' && id) {
        const t = await DB.prepare('SELECT role FROM users WHERE id=?').bind(id).first();
        if (!t || t.role === 'admin') return err('Cannot remove this user', 403);
        await DB.batch([DB.prepare('DELETE FROM sessions WHERE userId=?').bind(id), DB.prepare("UPDATE stops SET parentUid='' WHERE parentUid=?").bind(id), DB.prepare('DELETE FROM users WHERE id=?').bind(id)]);
        return J({ ok: 1 });
      }
    }
    if (c === 'bus' && m === 'PUT' && id) {
      if (!drv) return err('Drivers only', 403);
      const la = Number(b.lat), ln = Number(b.lng);
      if (!isFinite(la) || !isFinite(ln)) return err('Bad location');
      await DB.prepare('INSERT INTO bus(id,lat,lng,ts) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET lat=excluded.lat,lng=excluded.lng,ts=excluded.ts').bind(id, la, ln, Date.now()).run();
      return J({ ok: 1 });
    }
    return err('Not found', 404);
  } catch (e) { return err('Server error', 500); }
}

// ---- Worker entry: /api/* -> server code above, everything else -> the website
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const path = url.pathname.slice(5).split('/').filter(Boolean);
      return onRequest({ request, env, params: { path } });
    }
    return new Response(HTML, { headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-cache',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'permissions-policy': 'geolocation=(self)',
    } });
  },
};
