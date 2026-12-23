import { HTML } from './site.js';

// School bus API for Cloudflare Workers + D1 (Single Road Line, Driver SOS/Delay, Fleet Map, Ads, Themes)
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
const today = () => new Date(Date.now() + 19800000).toISOString().slice(0, 10); // India time (UTC+5:30)
const km = (a, b, c, d) => { const r = Math.PI / 180, x = (c - a) * r, y = (d - b) * r, q = Math.sin(x / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(y / 2) ** 2; return 12742 * Math.asin(Math.sqrt(q)); };
const note = (DB, uid, msg) => DB.prepare('INSERT INTO notes(userId,msg,ts) VALUES(?,?,?)').bind(uid, msg, Date.now()).run();
let ready = false;
async function ensure(DB) {
  if (ready) return;
  for (const q of [
    'ALTER TABLE users ADD COLUMN phone TEXT',
    'ALTER TABLE users ADD COLUMN routeId TEXT',
    'ALTER TABLE routes ADD COLUMN path TEXT',
    'ALTER TABLE routes ADD COLUMN schoolName TEXT',
    'ALTER TABLE routes ADD COLUMN schoolLat REAL',
    'ALTER TABLE routes ADD COLUMN schoolLng REAL',
    'ALTER TABLE stops ADD COLUMN dropName TEXT',
    'ALTER TABLE stops ADD COLUMN dropLat REAL',
    'ALTER TABLE stops ADD COLUMN dropLng REAL',
    'CREATE TABLE IF NOT EXISTS absences(stopId TEXT NOT NULL, date TEXT NOT NULL, byUser TEXT, PRIMARY KEY(stopId,date))',
    'CREATE TABLE IF NOT EXISTS notes(id INTEGER PRIMARY KEY AUTOINCREMENT, userId TEXT NOT NULL, msg TEXT, ts INTEGER, read INTEGER DEFAULT 0)',
    'CREATE TABLE IF NOT EXISTS sent(k TEXT PRIMARY KEY, ts INTEGER)',
    'CREATE TABLE IF NOT EXISTS ads(id TEXT PRIMARY KEY, title TEXT, body TEXT, link TEXT, img TEXT, active INTEGER DEFAULT 1, ts INTEGER)'
  ]) { try { await DB.prepare(q).run(); } catch (e) { } }
  ready = true;
}
const SC = {
  routeId: 'routeId', childName: 'childName', parentName: 'parentName', phone: 'phone',
  name: 'name', lat: 'lat', lng: 'lng',
  dropName: 'dropName', dropLat: 'dropLat', dropLng: 'dropLng',
  order: 'ord', done: 'done', parentUid: 'parentUid'
};
const SEL = 'SELECT id,routeId,childName,parentName,phone,name,lat,lng,dropName,dropLat,dropLng,ord AS "order",done,parentUid FROM stops';
const val = (k, v) => {
  if (k === 'done') return v ? 1 : 0;
  if (['lat', 'lng', 'dropLat', 'dropLng', 'order'].includes(k)) return (v == null || v === '') ? null : Number(v);
  return str(v);
};
async function newSession(DB, uid) {
  const t = rnd(32);
  await DB.prepare('DELETE FROM sessions WHERE created<?').bind(Date.now() - 30 * 864e5).run();
  await DB.prepare('INSERT INTO sessions(token,userId,created) VALUES(?,?,?)').bind(t, uid, Date.now()).run();
  return t;
}
export async function onRequest({ request, env, params }) {
  const DB = env.DB;
  if (!DB) return err('Database not connected', 500);
  await ensure(DB);
  const p = params.path || [], m = request.method, path = p.join('/');
  let b = {};
  if (m === 'POST' || m === 'PUT' || m === 'PATCH') { try { b = await request.json(); } catch { } }
  try {
    const hasAdmin = () => DB.prepare("SELECT 1 x FROM users WHERE role='admin' LIMIT 1").first();
    if (path === 'status') {
      const pubAds = (await DB.prepare('SELECT id,title,body,link,img FROM ads WHERE active=1 ORDER BY ts DESC LIMIT 5').all()).results;
      return J({ needsSetup: !(await hasAdmin()), ads: pubAds });
    }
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
    const me = tok ? await DB.prepare('SELECT u.id,u.role,u.name,u.username,u.routeId,u.phone FROM sessions s JOIN users u ON u.id=s.userId WHERE s.token=?').bind(tok).first() : null;
    if (!me) return err('Login required', 401);
    const adm = me.role === 'admin', drv = me.role === 'driver';
    if (path === 'me') return J(me);
    if (path === 'logout') { await DB.prepare('DELETE FROM sessions WHERE token=?').bind(tok).run(); return J({ ok: 1 }); }
    if (path === 'sync') {
      const q = async (sql, ...a) => (await DB.prepare(sql).bind(...a).all()).results;
      return J({
        routes: me.role === 'parent'
          ? await q('SELECT id,name,path,schoolName,schoolLat,schoolLng FROM routes WHERE id IN (SELECT routeId FROM stops WHERE parentUid=?)', me.id)
          : await q('SELECT id,name,path,schoolName,schoolLat,schoolLng FROM routes ORDER BY name'),
        stops: me.role === 'parent'
          ? await q(SEL + ' WHERE routeId IN (SELECT routeId FROM stops WHERE parentUid=?)', me.id)
          : await q(SEL),
        users: adm ? await q('SELECT id,role,name,username,routeId,phone FROM users ORDER BY role,name') : [],
        bus: await q('SELECT id,lat,lng,ts FROM bus'),
        absent: me.role === 'parent'
          ? await q('SELECT stopId,date FROM absences WHERE date>=? AND stopId IN (SELECT id FROM stops WHERE routeId IN (SELECT routeId FROM stops WHERE parentUid=?))', today(), me.id)
          : await q('SELECT stopId,date FROM absences WHERE date>=?', today()),
        notes: await q('SELECT id,msg,ts,read FROM notes WHERE userId=? ORDER BY id DESC LIMIT 25', me.id),
        contacts: me.role === 'parent' ? await q("SELECT name,phone FROM users WHERE role='driver' AND routeId IN (SELECT routeId FROM stops WHERE parentUid=?)", me.id) : [],
        ads: adm ? await q('SELECT id,title,body,link,img,active,ts FROM ads ORDER BY ts DESC') : await q('SELECT id,title,body,link,img,active,ts FROM ads WHERE active=1 ORDER BY ts DESC'),
        me: [me],
      });
    }
    if (path === 'notes/read' && m === 'POST') { await DB.prepare('UPDATE notes SET read=1 WHERE userId=?').bind(me.id).run(); return J({ ok: 1 }); }
    // Driver 1-Tap Delay / Breakdown / SOS Broadcast
    if (path === 'alert' && m === 'POST') {
      if (!drv && !adm) return err('Drivers or admins only', 403);
      const rid = str(b.routeId || me.routeId);
      const msg = str(b.msg, 240);
      if (!rid || !msg) return err('Missing route or message');
      const r = await DB.prepare('SELECT name FROM routes WHERE id=?').bind(rid).first();
      const fullMsg = '⚠️ [' + (r ? r.name : 'Bus') + '] ' + msg;
      const parents = (await DB.prepare("SELECT DISTINCT parentUid FROM stops WHERE routeId=? AND parentUid<>''").bind(rid).all()).results;
      const admins = (await DB.prepare("SELECT id FROM users WHERE role='admin'").all()).results;
      const targets = new Set([...parents.map(x => x.parentUid), ...admins.map(x => x.id)]);
      for (const uid of targets) await note(DB, uid, fullMsg);
      return J({ ok: 1, sent: targets.size });
    }
    const [c, id, sub] = p;
    if (c === 'ads') {
      if (!adm) return err('Admins only', 403);
      if (m === 'POST') {
        const i = rnd(8);
        await DB.prepare('INSERT INTO ads(id,title,body,link,img,active,ts) VALUES(?,?,?,?,?,?,?)')
          .bind(i, str(b.title, 100), str(b.body, 300), str(b.link, 300), str(b.img, 400), b.active === false ? 0 : 1, Date.now()).run();
        return J({ id: i });
      }
      if (m === 'PATCH' && id) {
        if (b.title != null) await DB.prepare('UPDATE ads SET title=? WHERE id=?').bind(str(b.title, 100), id).run();
        if (b.body != null) await DB.prepare('UPDATE ads SET body=? WHERE id=?').bind(str(b.body, 300), id).run();
        if (b.link != null) await DB.prepare('UPDATE ads SET link=? WHERE id=?').bind(str(b.link, 300), id).run();
        if (b.img != null) await DB.prepare('UPDATE ads SET img=? WHERE id=?').bind(str(b.img, 400), id).run();
        if (b.active != null) await DB.prepare('UPDATE ads SET active=? WHERE id=?').bind(b.active ? 1 : 0, id).run();
        return J({ ok: 1 });
      }
      if (m === 'DELETE' && id) {
        await DB.prepare('DELETE FROM ads WHERE id=?').bind(id).run();
        return J({ ok: 1 });
      }
    }
    if (c === 'routes') {
      if (!adm) return err('Admins only', 403);
      if (m === 'POST') {
        const i = rnd(8);
        const sLat = b.schoolLat != null && b.schoolLat !== '' ? Number(b.schoolLat) : null;
        const sLng = b.schoolLng != null && b.schoolLng !== '' ? Number(b.schoolLng) : null;
        await DB.prepare('INSERT INTO routes(id,name,path,schoolName,schoolLat,schoolLng) VALUES(?,?,?,?,?,?)')
          .bind(i, str(b.name, 80), str(b.path || '[]', 20000), str(b.schoolName || '', 120), isFinite(sLat) ? sLat : null, isFinite(sLng) ? sLng : null).run();
        return J({ id: i });
      }
      if (m === 'PATCH' && id) {
        if (b.name != null) await DB.prepare('UPDATE routes SET name=? WHERE id=?').bind(str(b.name, 80), id).run();
        if (b.path != null) await DB.prepare('UPDATE routes SET path=? WHERE id=?').bind(str(b.path, 20000), id).run();
        if (b.schoolName !== undefined) await DB.prepare('UPDATE routes SET schoolName=? WHERE id=?').bind(str(b.schoolName, 120), id).run();
        if (b.schoolLat !== undefined) await DB.prepare('UPDATE routes SET schoolLat=? WHERE id=?').bind(b.schoolLat === null || b.schoolLat === '' ? null : Number(b.schoolLat), id).run();
        if (b.schoolLng !== undefined) await DB.prepare('UPDATE routes SET schoolLng=? WHERE id=?').bind(b.schoolLng === null || b.schoolLng === '' ? null : Number(b.schoolLng), id).run();
        return J({ ok: 1 });
      }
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
        if (b.done === true || b.done === 1) {
          const s2 = await DB.prepare('SELECT childName,parentUid FROM stops WHERE id=?').bind(id).first();
          if (s2 && s2.parentUid) await note(DB, s2.parentUid, s2.childName + ' has been picked up / dropped by the bus.');
        }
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
        await DB.prepare('INSERT INTO users(id,role,name,username,routeId,phone,salt,hash) VALUES(?,?,?,?,?,?,?,?)').bind(i, role, str(b.name), u, str(b.routeId), str(b.phone, 30), salt, await hashPw(pw, salt)).run();
        return J({ id: i });
      }
      if (m === 'PATCH' && id) {
        const n = v => v == null ? null : v;
        await DB.prepare('UPDATE users SET name=COALESCE(?,name), phone=COALESCE(?,phone), routeId=COALESCE(?,routeId) WHERE id=?').bind(n(b.name == null ? null : str(b.name)), n(b.phone == null ? null : str(b.phone, 30)), n(b.routeId == null ? null : str(b.routeId)), id).run();
        return J({ ok: 1 });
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
    if (c === 'absences') {
      const ok = async sid => { const s = await DB.prepare('SELECT id,childName,routeId,parentUid FROM stops WHERE id=?').bind(sid).first(); return s && (adm || s.parentUid === me.id) ? s : null; };
      if (m === 'POST') {
        const s = await ok(str(b.stopId)); if (!s) return err('Not allowed', 403);
        const ds = (Array.isArray(b.dates) ? b.dates : [b.date]).map(d => str(d, 10)).filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= today()).slice(0, 31);
        if (!ds.length) return err('Choose a valid date from today onwards');
        for (const d of ds) await DB.prepare('INSERT OR IGNORE INTO absences(stopId,date,byUser) VALUES(?,?,?)').bind(s.id, d, me.id).run();
        const drivers = (await DB.prepare("SELECT id FROM users WHERE role='driver' AND routeId=?").bind(s.routeId).all()).results;
        const msg = s.childName + ' will be absent: ' + (ds.length > 1 ? ds[0] + ' to ' + ds[ds.length - 1] : ds[0]);
        for (const d of drivers) await note(DB, d.id, msg);
        return J({ ok: 1 });
      }
      if (m === 'DELETE' && id && sub) { const s = await ok(id); if (!s) return err('Not allowed', 403); await DB.prepare('DELETE FROM absences WHERE stopId=? AND date=?').bind(id, sub).run(); return J({ ok: 1 }); }
    }
    if (c === 'bus' && m === 'PUT' && id) {
      if (!drv) return err('Drivers only', 403);
      const la = Number(b.lat), ln = Number(b.lng);
      if (!isFinite(la) || !isFinite(ln)) return err('Bad location');
      await DB.prepare('INSERT INTO bus(id,lat,lng,ts) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET lat=excluded.lat,lng=excluded.lng,ts=excluded.ts').bind(id, la, ln, Date.now()).run();
      const t = today();
      const near = (await DB.prepare("SELECT s.id,s.childName,s.parentUid,s.lat,s.lng,s.dropLat,s.dropLng FROM stops s WHERE s.routeId=? AND s.done=0 AND s.parentUid<>'' AND NOT EXISTS(SELECT 1 FROM absences a WHERE a.stopId=s.id AND a.date=?)").bind(id, t).all()).results;
      for (const s2 of near) {
        const dPick = km(la, ln, s2.lat, s2.lng);
        const dDrop = (s2.dropLat != null && s2.dropLng != null) ? km(la, ln, s2.dropLat, s2.dropLng) : 999;
        const d = Math.min(dPick, dDrop);
        // Auto-complete stop hands-free when bus is within 50m (0.05 km)
        if (d < 0.05) {
          await DB.prepare('UPDATE stops SET done=1 WHERE id=?').bind(s2.id).run();
          await note(DB, s2.parentUid, s2.childName + ' has been picked up / dropped by the bus.');
        } else if (d < 0.6) {
          const r = await DB.prepare('INSERT OR IGNORE INTO sent(k,ts) VALUES(?,?)').bind('near:' + s2.id + ':' + t, Date.now()).run();
          if (r.meta && r.meta.changes) await note(DB, s2.parentUid, 'The bus is near ' + s2.childName + "'s stop (about " + Math.round(d * 1000) + ' m away).');
        }
      }
      return J({ ok: 1 });
    }
    return err('Not found', 404);
  } catch (e) { return err('Server error', 500); }
}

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
