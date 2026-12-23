// The website (Single Clean Road Line + Driver SOS/Delay + Admin Live Fleet Map + ChatPro Liquid Glass UI)
export const HTML = `<!DOCTYPE html>
<html lang="en" data-theme="liquid"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>School Bus Pro</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>
<style>
/* ---------- ChatPro-Style Liquid Glass Themes ---------- */
:root, :root[data-theme="liquid"] {
  --bg: #070b14;
  --bg-grad: radial-gradient(900px 500px at 10% -10%, rgba(56, 189, 248, 0.22), transparent 60%), radial-gradient(800px 500px at 90% 10%, rgba(245, 179, 1, 0.16), transparent 55%), #070b14;
  --glass: rgba(17, 24, 39, 0.62);
  --glass-strong: rgba(15, 23, 42, 0.82);
  --spec: rgba(255, 255, 255, 0.14);
  --line: rgba(255, 255, 255, 0.10);
  --tx: #F8FAFC;
  --mut: #94A3B8;
  --soft: rgba(255, 255, 255, 0.08);
  --acc: #38BDF8;
  --acc-tx: #082F49;
  --acc-glow: 0 0 22px rgba(56, 189, 248, 0.45);
  --gold: #FACC15;
  --ok: #10B981;
  --warn: #F97316;
}
:root[data-theme="cyber"] {
  --bg: #090514;
  --bg-grad: radial-gradient(900px 500px at 15% -5%, rgba(168, 85, 247, 0.28), transparent 60%), radial-gradient(800px 500px at 85% 15%, rgba(236, 72, 153, 0.2), transparent 55%), #090514;
  --glass: rgba(24, 14, 46, 0.65);
  --glass-strong: rgba(20, 10, 38, 0.85);
  --spec: rgba(216, 180, 254, 0.2);
  --line: rgba(216, 180, 254, 0.12);
  --tx: #FAF5FF;
  --mut: #C4B5FD;
  --soft: rgba(168, 85, 247, 0.14);
  --acc: #C084FC;
  --acc-tx: #1E0B36;
  --acc-glow: 0 0 22px rgba(192, 132, 252, 0.5);
  --gold: #FDE047;
  --ok: #34D399;
  --warn: #FB923C;
}
:root[data-theme="emerald"] {
  --bg: #04120e;
  --bg-grad: radial-gradient(900px 500px at 10% -5%, rgba(16, 185, 129, 0.25), transparent 60%), radial-gradient(800px 500px at 90% 10%, rgba(250, 204, 21, 0.14), transparent 55%), #04120e;
  --glass: rgba(6, 32, 25, 0.65);
  --glass-strong: rgba(4, 24, 19, 0.86);
  --spec: rgba(110, 231, 183, 0.18);
  --line: rgba(110, 231, 183, 0.12);
  --tx: #ECFDF5;
  --mut: #A7F3D0;
  --soft: rgba(16, 185, 129, 0.12);
  --acc: #34D399;
  --acc-tx: #022C22;
  --acc-glow: 0 0 22px rgba(52, 211, 153, 0.45);
  --gold: #FACC15;
  --ok: #10B981;
  --warn: #FB923C;
}
:root[data-theme="light"] {
  --bg: #F3F6FB;
  --bg-grad: radial-gradient(900px 500px at 10% -10%, rgba(56, 189, 248, 0.18), transparent 60%), radial-gradient(800px 500px at 90% 10%, rgba(245, 179, 1, 0.18), transparent 55%), #F3F6FB;
  --glass: rgba(255, 255, 255, 0.78);
  --glass-strong: rgba(255, 255, 255, 0.94);
  --spec: rgba(255, 255, 255, 0.95);
  --line: rgba(15, 23, 42, 0.10);
  --tx: #0F172A;
  --mut: #475569;
  --soft: rgba(15, 23, 42, 0.06);
  --acc: #2563EB;
  --acc-tx: #FFFFFF;
  --acc-glow: 0 4px 16px rgba(37, 99, 235, 0.35);
  --gold: #F59E0B;
  --ok: #059669;
  --warn: #EA580C;
}

*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;min-height:100vh;background:var(--bg-grad);background-attachment:fixed;color:var(--tx);font-family:Inter,system-ui,-apple-system,sans-serif;font-size:15px;-webkit-font-smoothing:antialiased}

header{position:sticky;top:0;z-index:50;display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:var(--glass-strong);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid var(--spec);gap:10px;flex-wrap:wrap;box-shadow:0 8px 32px rgba(0,0,0,0.25)}
.brand{display:flex;gap:12px;align-items:center;font-weight:800;font-size:18px;letter-spacing:-0.3px}
.logo{width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,var(--acc),var(--gold));color:#090d16;display:flex;align-items:center;justify-content:center;box-shadow:var(--acc-glow)}
.sub{font-size:12px;color:var(--mut);font-weight:600}

.wrap{padding:18px 20px;max-width:1320px;margin:auto}
.main{display:grid;grid-template-columns:1fr 400px;gap:18px}
@media(max-width:880px){.main{grid-template-columns:1fr}}

.card{background:var(--glass);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--spec);border-top-color:rgba(255,255,255,0.22);border-radius:20px;padding:18px;box-shadow:0 12px 36px rgba(0,0,0,0.22)}
.hero{background:linear-gradient(135deg,rgba(56,189,248,0.12),rgba(250,204,21,0.08)),var(--glass);border-color:var(--acc)}

button,.btn{min-height:40px;padding:0 14px;border:1px solid transparent;border-radius:12px;background:var(--acc);color:var(--acc-tx);font:700 13.5px Inter,system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none;box-shadow:var(--acc-glow);transition:all .16s ease}
button:hover,.btn:hover{transform:translateY(-1px);filter:brightness(1.08)}
button.ghost,.btn.ghost{background:var(--soft);color:var(--tx);border-color:var(--line);box-shadow:none}
button.ghost:hover,.btn.ghost:hover{background:rgba(255,255,255,0.14)}
button.ok{background:var(--ok);color:#fff;box-shadow:0 0 18px rgba(16,185,129,0.4)}
button.warn{background:var(--warn);color:#fff;box-shadow:0 0 16px rgba(249,115,22,0.4)}
button.red{background:#DC2626;color:#fff;box-shadow:0 0 16px rgba(220,38,38,0.4)}
button.blue{background:#2563EB;color:#fff;box-shadow:0 0 18px rgba(37,99,235,0.45)}
button.sm{min-height:30px;padding:0 9px;font-size:12px;border-radius:8px}

.tabs{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap}
.tabs button{background:var(--glass);color:var(--tx);border:1px solid var(--line);border-radius:999px;box-shadow:none;padding:0 16px}
.tabs button.on,.seg button.on{background:var(--acc);color:var(--acc-tx);border-color:transparent;box-shadow:var(--acc-glow)}
.seg{display:flex;gap:6px;background:var(--soft);padding:4px;border-radius:14px;border:1px solid var(--line)}
.seg button{flex:1;background:transparent;color:var(--mut);box-shadow:none;border-radius:10px}
.theme-sel{height:38px;border-radius:999px;background:var(--soft);color:var(--tx);border:1px solid var(--spec);padding:0 12px;font-weight:700;font-size:12.5px;cursor:pointer}

label{display:flex;flex-direction:column;gap:5px;font-weight:600;font-size:13px;margin:9px 0;color:var(--tx)}
input,select,textarea{height:42px;border:1px solid var(--line);border-radius:12px;padding:0 12px;font:14.5px Inter,system-ui,sans-serif;background:rgba(0,0,0,0.22);color:var(--tx);outline:none;transition:border-color .15s}
:root[data-theme="light"] input,:root[data-theme="light"] select{background:rgba(255,255,255,0.85)}
input:focus,select:focus{border-color:var(--acc);box-shadow:0 0 0 3px rgba(56,189,248,0.18)}
.mut{color:var(--mut);font-size:13px}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.grow{flex:1}
.item{display:flex;gap:10px;align-items:center;padding:11px 6px;border-bottom:1px solid var(--line)}
.item:last-child{border-bottom:0}
.num{width:32px;height:32px;border-radius:50%;color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none}
.chip{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--soft);border:1px solid var(--line)}
.kicker{font-size:11px;font-weight:800;letter-spacing:.12em;color:var(--acc);text-transform:uppercase}

.ad-wrap{margin-bottom:14px;display:grid;gap:10px}
.ad-card{position:relative;display:flex;gap:14px;align-items:center;padding:12px 16px;border-radius:16px;background:linear-gradient(135deg,rgba(250,204,21,0.14),rgba(56,189,248,0.10)),var(--glass);backdrop-filter:blur(16px);border:1px solid rgba(250,204,21,0.35);text-decoration:none;color:var(--tx);transition:transform .15s}
.ad-card:hover{transform:translateY(-2px)}
.ad-img{width:56px;height:56px;border-radius:12px;object-fit:cover;flex:none;border:1px solid var(--spec)}
.ad-tag{font-size:10px;font-weight:800;letter-spacing:.08em;padding:2px 7px;border-radius:999px;background:var(--gold);color:#090d16;text-transform:uppercase}

.line-route{position:relative;padding-left:28px;margin:8px 0}
.line-route::before{content:'';position:absolute;left:13px;top:14px;bottom:14px;width:4px;background:var(--acc);border-radius:4px;opacity:.45}
.lr-step{position:relative;padding:8px 0 12px 10px;border-bottom:1px dashed var(--line);display:flex;gap:10px;align-items:flex-start}
.lr-step:last-child{border-bottom:0}
.lr-dot{position:absolute;left:-26px;top:10px;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.4);z-index:2}
.lr-done .lr-dot{background:#10B981;color:#fff}
.lr-next .lr-dot{background:#22C55E;color:#fff;box-shadow:0 0 0 5px rgba(34,197,94,0.3)}
.lr-abs .lr-dot{background:#8B5CF6;color:#fff}
.lr-wait .lr-dot{background:#334155;color:#FACC15}
.lr-school .lr-dot{background:#0F172A;color:#FACC15;border-color:#FACC15}
.lr-bus-tag{display:inline-flex;align-items:center;gap:4px;background:#FACC15;color:#090d16;font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;margin-top:4px}

.map-shell{position:relative;border-radius:20px;overflow:hidden;border:1px solid var(--spec);box-shadow:0 14px 40px rgba(0,0,0,0.35);background:var(--glass)}
#gmapbox{position:relative;z-index:0}
#gmapbox,#gmap{height:540px;width:100%}
.route-strip{background:rgba(15,23,42,0.92);color:#FACC15;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:14px;border-bottom:1px solid var(--line)}
.pin{width:30px;height:30px;border-radius:50%;color:#fff;font:700 13px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 2px 8px #0008}
.pin-next{background:#16A34A!important;transform:scale(1.12)}
.pin-std{background:#1E293B!important;color:#FDE047!important;border-color:#FDE047!important}
.pin-school{width:34px;height:34px;border-radius:50%;background:#0F172A;color:#FACC15;border:3px solid #FACC15;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px #0008}
.eta-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(15,23,42,0.94);color:#FACC15;border:2px solid #FACC15;border-radius:999px;padding:3px 10px 3px 8px;font:700 12px Inter,sans-serif;white-space:nowrap;box-shadow:0 4px 12px #0008}
.eta-pill .pnum{background:#FACC15;color:#0F172A;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:12px}
.wpin{width:22px;height:22px;border-radius:50%;background:#2563EB;color:#fff;font:700 11px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
.dpin{width:28px;height:28px;border-radius:8px;background:#8B5CF6;color:#fff;font:700 11px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
.busp{width:40px;height:40px;background:#0F172A;color:#FACC15;border:3px solid #FACC15;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 0 16px rgba(250,204,21,0.65)}
.upd-badge{position:absolute;left:10px;bottom:76px;z-index:500;background:rgba(15,23,42,0.88);color:#F8FAFC;font:700 11px Inter,sans-serif;padding:4px 9px;border-radius:8px;border:1px solid rgba(255,255,255,0.18);pointer-events:none}
.fav-bar{background:rgba(15,23,42,0.92);color:#fff;padding:8px 10px;display:flex;align-items:center;gap:10px;border-top:1px solid var(--line)}
.fav-lbl{color:#FACC15;font-weight:800;font-size:12px;line-height:1.15;min-width:54px}
.fav-card{flex:1;background:linear-gradient(135deg,#FACC15,#F59E0B);color:#0F172A;border-radius:10px;padding:6px 12px;display:flex;align-items:center;gap:12px}
.fav-num{font-size:26px;font-weight:900;line-height:1}
.fav-info{flex:1;min-width:0}
.fav-top{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;font-size:15px}
.fav-sub{font-size:12px;font-weight:600;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.login{min-height:92vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:16px}
.lcard{width:390px;max-width:100%;padding:26px}
.ov{position:fixed;inset:0;background:rgba(0,0,0,0.7);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:999;padding:16px}
.modal{background:var(--glass-strong);border:1px solid var(--spec);border-radius:20px;padding:20px;width:440px;max-width:100%;max-height:92vh;overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,0.5)}
.err{color:#F87171;font-weight:700;min-height:20px;font-size:13px}
h1,h2,h3{margin:6px 0}
.sec-box{background:var(--soft);padding:12px;border-radius:14px;margin:10px 0;border:1px solid var(--line)}
.sec-title{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);margin-bottom:6px}
.eta{font-size:15px;margin:8px 0}.eta b{font-size:28px;color:var(--acc)}.steps{padding-left:20px;margin:6px 0;color:var(--mut)}.steps li{margin:4px 0}
.bell{position:relative;width:40px;padding:0}.badge{position:absolute;top:-2px;right:-2px;background:#EF4444;color:#fff;border-radius:999px;font-size:10px;min-width:18px;height:18px;display:flex;align-items:center;justify-content:center;font-weight:800}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--glass-strong);border:1px solid var(--acc);color:var(--tx);padding:12px 18px;border-radius:14px;z-index:999;box-shadow:0 10px 30px rgba(0,0,0,0.45);max-width:90vw;animation:up .25s}
@keyframes up{from{opacity:0;transform:translate(-50%,12px)}}
.note{padding:10px 0;border-bottom:1px solid var(--line)}.note.new{font-weight:700;color:var(--acc)}
</style></head><body><div id="app"></div>
<script>
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),cap=s=>s[0].toUpperCase()+s.slice(1);
const BUS='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4"/></svg>';
const SCHOOL_SVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>';

const THEMES=[['liquid','Liquid Glass'],['cyber','Neon Cyber'],['emerald','Emerald Night'],['light','Daylight Glass']];
let curTheme=localStorage.getItem('busTheme')||'liquid';
document.documentElement.setAttribute('data-theme',curTheme);
function setTheme(t){curTheme=t;localStorage.setItem('busTheme',t);document.documentElement.setAttribute('data-theme',t);render()}

var S={routes:[],stops:[],users:[],bus:{},absent:[],notes:[],contacts:[],ads:[]},me=null,unsubs=[],ui={moving:null,drawMode:false,walkRec:false,walkWatch:null,rdet:null,ok:'',role:'parent',tab:'stops',route:null,form:null,err:'',sim:null,gps:null,morning:true,logging:false};
const rr=()=>{if(!ui.form)render()};
const em=e=>/already-in-use/.test((e&&(e.code||e.message))||'')?'Username already used':((e&&e.message)||String(e));
const parsePath=p=>{try{const a=JSON.parse(p||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
const mapRoute=r=>({id:r.id,name:r.name,path:parsePath(r.path),schoolName:r.schoolName||'School',schoolLat:r.schoolLat,schoolLng:r.schoolLng});
const mapStop=d=>({
  id:d.id,routeId:d.routeId,childName:d.childName||'',parentName:d.parentName||'',phone:d.phone||'',
  addr:d.name||'',x:d.lng,y:d.lat,
  dropAddr:d.dropName||d.name||'',dropX:(d.dropLng!=null?d.dropLng:d.lng),dropY:(d.dropLat!=null?d.dropLat:d.lat),
  hasCustomDrop:(d.dropLat!=null&&d.dropLng!=null&&(d.dropLat!==d.lat||d.dropLng!==d.lng||d.dropName!==d.name)),
  o:d.order||0,done:!!d.done,parentUid:d.parentUid||''
});
const stopPt=s=>ui.morning?{x:s.x,y:s.y,addr:s.addr}:{x:s.dropX,y:s.dropY,addr:s.dropAddr};
const ordered=r=>{
  const a=S.stops.filter(s=>s.routeId===r).sort((a,b)=>a.o-b.o);
  return ui.morning?a:a.slice().reverse();
};
function watchAll(){unsubs.forEach(u=>u());unsubs=[];S={routes:[],stops:[],users:[],bus:{},absent:[],notes:[],contacts:[],ads:[]};seen=null;
 const w=(c,f)=>unsubs.push(FB.watch(c,d=>{f(d);rr()}));
 w('routes',d=>S.routes=d.map(mapRoute));w('stops',d=>S.stops=d.map(mapStop));w('users',d=>S.users=d);w('absent',d=>S.absent=d);w('contacts',d=>S.contacts=d);w('ads',d=>S.ads=d);
 w('bus',d=>{S.bus={};d.forEach(b=>{if(b.lat!=null)S.bus[b.id]={x:b.lng,y:b.lat,ts:b.ts}})});
 w('me',d=>{if(d[0]&&me){Object.assign(me,d[0]);if(me.role==='driver')ui.route=me.routeId||null}});
 unsubs.push(FB.watch('notes',gotNotes));
 if(me.role==='driver')ui.route=me.routeId||null}
window.fbReady=()=>render();
window.fbAuth=async uid=>{if(ui.logging)return;if(!uid){if(me){me=null;render()}return}if(me)return;const u=await FB.user(uid);if(!u){await FB.signOut();return}me=u;ui.role=u.role;watchAll();render()};

function adsBannerV(list){
 const act=(list||[]).filter(a=>a.active!==0);
 if(!act.length)return '';
 return \`<div class="ad-wrap">\${act.map(a=>\`<\${a.link?'a href="'+esc(a.link)+'" target="_blank" rel="noopener"':'div'} class="ad-card">\${a.img?\`<img class="ad-img" src="\${esc(a.img)}" alt="">\`:''}<div class="grow"><div class="row" style="gap:6px;margin-bottom:2px"><span class="ad-tag">Sponsored</span><b>\${esc(a.title)}</b></div><div class="mut">\${esc(a.body)}</div></div>\${a.link?'<span class="chip">Open →</span>':''}</\${a.link?'a':'div'}>\`).join('')}</div>\`;
}

// ---------- Map: OpenStreetMap + Leaflet (SINGLE CLEAN ROAD LINE)
let gm=null,gdiv=null,glayer=null,gpend=null,lastKey='',liveAdminPos=null;
function hav(a,b){const R=6371,r=Math.PI/180,dl=(b.y-a.y)*r,dn=(b.x-a.x)*r,q=Math.sin(dl/2)**2+Math.cos(a.y*r)*Math.cos(b.y*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(q))}
const fmtTime=ts=>ts?new Date(ts).toLocaleTimeString([],{hour:'numeric',minute:'2-digit',second:'2-digit'}):new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit',second:'2-digit'});

function etaMinsForStop(st,idx,bus,legToNext){
 if(!bus)return null;
 const nxIdx=st.findIndex(s=>!s.done&&!isAbs(s));
 if(nxIdx<0||idx<nxIdx)return null;
 let sec=0;
 if(legToNext){sec+=legToNext.dur}else{sec+=(hav(bus,stopPt(st[nxIdx]))/28)*3600}
 for(let k=nxIdx;k<idx;k++){if(isAbs(st[k+1]))continue;sec+=(hav(stopPt(st[k]),stopPt(st[k+1]))/28)*3600+45}
 return Math.max(1,Math.round(sec/60));
}

function mapV(st,bus,routeObj,favStopId,fleetMode){
 gpend={st,bus,routeObj,favStopId,fleetMode:!!fleetMode};
 if(fleetMode){
  const activeCount=Object.keys(S.bus).length;
  return \`<div class="map-shell"><div class="route-strip"><span>All Buses Live Fleet Map</span><span>\${activeCount} active</span></div><div id="gmap"></div></div>\`;
 }
 const rName=routeObj?routeObj.name:'Route';
 const dirTxt=ui.morning?'Morning Pickup Line':'Afternoon Drop Line';
 const updTxt=bus?'Updated '+fmtTime(bus.ts):'Waiting for bus GPS...';
 let favHtml='';
 if(st.length){
  const fIdx=favStopId?st.findIndex(x=>x.id===favStopId):st.findIndex(x=>!x.done&&!isAbs(x));
  const showIdx=fIdx>=0?fIdx:0;
  const fs=st[showIdx],fpt=stopPt(fs);
  const nx=st.find(x=>!x.done&&!isAbs(x));
  const leg=legFor(bus,nx?stopPt(nx):null);
  const mins=etaMinsForStop(st,showIdx,bus,leg);
  const etaTxt=isAbs(fs)?'Absent today':fs.done?(ui.morning?'Picked up':'Dropped'):(mins!=null?mins+' minutes':'Not started');
  favHtml=\`<div class="fav-bar"><div class="fav-lbl">\${favStopId?'Your<br>Stop':'Next<br>Stop'}</div><div class="fav-card"><div class="fav-num">\${showIdx+1}</div><div class="fav-info"><div class="fav-top"><span>\${esc(fs.childName)}</span><span>\${etaTxt}</span></div><div class="fav-sub">\${esc(fpt.addr)}</div></div></div></div>\`;
 }
 return \`<div class="map-shell"><div class="route-strip"><span>\${esc(rName)} · \${dirTxt}</span><span>\${st.length} stops</span></div><div id="gmap"></div><div class="upd-badge">\${updTxt}</div>\${favHtml}</div>\`;
}

function lineRouteV(st,bus,routeObj,favStopId,isDriver){
 const nx=st.find(s=>!s.done&&!isAbs(s));
 const leg=legFor(bus,nx?stopPt(nx):null);
 const schoolNode=routeObj?\`<div class="lr-step lr-school"><div class="lr-dot">S</div><div class="grow"><b>\${esc(routeObj.schoolName||'School')}</b><div class="mut">\${ui.morning?'Final destination (Drop at school)':'Starting point (Pickup from school)'}</div></div></div>\`:'';
 const items=st.map((s,i)=>{
  const a=isAbs(s),pt=stopPt(s),isNext=(s===nx),isFav=(favStopId&&s.id===favStopId);
  const cls=a?'lr-abs':s.done?'lr-done':isNext?'lr-next':'lr-wait';
  const mins=etaMinsForStop(st,i,bus,leg);
  const statusTxt=a?'Absent — skipped':s.done?(ui.morning?'Picked up':'Dropped'):isNext?(mins!=null?'Next in line · ~'+mins+' min':'Next in line'):(mins!=null?'~'+mins+' min':'Waiting in line');
  return \`<div class="lr-step \${cls}"><div class="lr-dot">\${s.done?'✓':(i+1)}</div><div class="grow"><div><b>\${esc(s.childName)}</b> \${isFav?'<span class="chip" style="background:#FACC15;color:#0F172A">Your Child</span>':''}</div><div class="mut">\${esc(pt.addr)}</div><div class="mut" style="font-weight:600">\${statusTxt}</div>\${isNext&&bus?'<div class="lr-bus-tag">🚌 Bus heading here</div>':''}</div>\${isDriver&&isNext&&!a?\`<button class="ok sm" onclick="mark('\${s.id}')">\${ui.morning?'Picked Up':'Dropped'}</button>\`:''}</div>\`;
 }).join('');
 return \`<div class="line-route">\${ui.morning?(items+schoolNode):(schoolNode+items)}</div>\`;
}

function placeMap(){const ph=$('#gmap');if(!ph)return;if(!gdiv){gdiv=document.createElement('div');gdiv.id='gmapbox'}ph.replaceWith(gdiv);
 if(typeof L==='undefined'){gdiv.innerHTML='<div class="card"><b>Map could not load.</b><p class="mut">Check your internet connection and reload the page.</p></div>';return}
 if(!gm){gdiv.innerHTML='';gm=L.map(gdiv).setView([28.6139,77.2090],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(gm);
  glayer=L.layerGroup().addTo(gm);
  gm.on('click',e=>{if(me&&me.role==='admin'&&ui.tab==='stops'&&ui.route&&!ui.form)mapClick(e.latlng.lng,e.latlng.lat)})}
 else gm.invalidateSize();
 drawMap()}

function projectOntoRoad(lng,lat,rPath){
 if(!rPath||!rPath.length)return {x:+lng.toFixed(6),y:+lat.toFixed(6),onRoad:false,pos:Date.now()};
 if(rPath.length===1){const dKm=hav({x:lng,y:lat},rPath[0]);return dKm<0.15?{x:rPath[0].x,y:rPath[0].y,onRoad:true,pos:0}:{x:+lng.toFixed(6),y:+lat.toFixed(6),onRoad:false,pos:Date.now()}}
 let best={x:lng,y:lat,dKm:1e9,onRoad:false,pos:Date.now()};
 for(let i=0;i<rPath.length-1;i++){
  const a=rPath[i],b=rPath[i+1],dx=b.x-a.x,dy=b.y-a.y,l2=dx*dx+dy*dy;
  const t=l2?Math.max(0,Math.min(1,((lng-a.x)*dx+(lat-a.y)*dy)/l2)):0;
  const px=a.x+t*dx,py=a.y+t*dy,d=hav({x:lng,y:lat},{x:px,y:py});
  if(d<best.dKm)best={x:+px.toFixed(6),y:+py.toFixed(6),dKm:d,onRoad:d<0.12,pos:Math.round((i+t)*10000)};
 }
 return best;
}

function drawMap(){
 const{st,bus,routeObj,favStopId,fleetMode}=gpend;glayer.clearLayers();
 // Master Fleet Map Mode (shows all buses on one map)
 if(fleetMode){
  const pts=[];
  S.routes.forEach(r=>{
   const b=S.bus[r.id];
   if(b){
    pts.push([b.y,b.x]);
    L.marker([b.y,b.x],{icon:L.divIcon({className:'',html:\`<div class="busp">\${BUS}</div>\`,iconSize:[40,40],iconAnchor:[20,20]}),zIndexOffset:1000})
     .bindTooltip('<b>'+esc(r.name)+'</b><br>Updated '+fmtTime(b.ts)).addTo(glayer);
   }
  });
  if(pts.length&&lastKey!=='fleet:'+pts.length){lastKey='fleet:'+pts.length;gm.fitBounds(pts,{padding:[50,50],maxZoom:15})}
  return;
 }

 const rPath=(routeObj&&routeObj.path)||[];
 const act=st.filter(s=>!isAbs(s)),nx=act.find(s=>!s.done);
 const nxPt=nx?stopPt(nx):null,leg=legFor(bus,nxPt);

 // SINGLE CLEAN ROAD LINE (no overlapping double/multi roads!)
 const pathPts=ui.morning?rPath:rPath.slice().reverse();
 let drewMainLine=false;
 if(pathPts.length>1){
  const road=getRoad(pathPts,4);
  if(road){L.polyline(road.line,{color:'#2563EB',weight:6,opacity:.95}).addTo(glayer);drewMainLine=true}
  else{L.polyline(pathPts.map(p=>[p.y,p.x]),{color:'#2563EB',weight:5,opacity:.85}).addTo(glayer);drewMainLine=true}
 }else if(act.length>1){
  const pts=act.map(s=>stopPt(s));
  if(routeObj&&routeObj.schoolLat!=null&&routeObj.schoolLng!=null){if(ui.morning)pts.push({x:routeObj.schoolLng,y:routeObj.schoolLat});else pts.unshift({x:routeObj.schoolLng,y:routeObj.schoolLat})}
  const full=getRoad(pts,4);
  if(full){L.polyline(full.line,{color:'#2563EB',weight:6,opacity:.95}).addTo(glayer);drewMainLine=true}
  else{L.polyline(pts.map(p=>[p.y,p.x]),{color:'#2563EB',weight:5,opacity:.75}).addTo(glayer);drewMainLine=true}
 }
 // Only draw bus-to-next-stop line if there is NO main route line yet (e.g., single stop route)
 if(!drewMainLine&&leg){
  L.polyline(leg.line,{color:'#2563EB',weight:6,opacity:.95}).addTo(glayer);
 }

 if(me&&me.role==='admin'&&(ui.drawMode||ui.walkRec)){
  rPath.forEach((p,idx)=>L.marker([p.y,p.x],{icon:L.divIcon({className:'',html:\`<div class="wpin">R\${idx+1}</div>\`,iconSize:[22,22],iconAnchor:[11,11]})}).bindTooltip('Road point #'+(idx+1)).addTo(glayer));
 }
 if(me&&me.role==='admin'&&liveAdminPos)L.circleMarker([liveAdminPos.y,liveAdminPos.x],{radius:8,color:'#1D4ED8',fillColor:'#3B82F6',fillOpacity:.9}).bindTooltip('Your live road position').addTo(glayer);

 if(routeObj&&routeObj.schoolLat!=null&&routeObj.schoolLng!=null){
  L.marker([routeObj.schoolLat,routeObj.schoolLng],{icon:L.divIcon({className:'',html:\`<div class="pin-school">\${SCHOOL_SVG}</div>\`,iconSize:[34,34],iconAnchor:[17,17]})}).bindTooltip(esc(routeObj.schoolName||'School')).addTo(glayer);
 }
 st.forEach((s,i)=>{
  const a=isAbs(s),pt=stopPt(s),num=i+1,isFav=(favStopId&&s.id===favStopId),mins=etaMinsForStop(st,i,bus,leg);
  const showPill=(isFav||(s===nx&&!favStopId))&&!a&&!s.done&&mins!=null;
  let marker;
  if(showPill)marker=L.marker([pt.y,pt.x],{icon:L.divIcon({className:'',html:\`<div class="eta-pill">\${isFav?'★ ':''}\${mins} min <span class="pnum">\${num}</span></div>\`,iconSize:[115,28],iconAnchor:[57,14]}),zIndexOffset:600});
  else{
   const cls=a?'':s.done?'':s===nx?'pin-next':'pin-std',bg=a?'#8B5CF6':s.done?'#10B981':'';
   marker=L.marker([pt.y,pt.x],{icon:L.divIcon({className:'',html:\`<div class="pin \${cls}" style="\${bg?'background:'+bg:''}">\${num}</div>\`,iconSize:[30,30],iconAnchor:[15,15]})});
  }
  marker.bindTooltip('Stop #'+num+': '+esc(s.childName)+' ('+esc(pt.addr)+')'+(a?' [Absent]':'')).addTo(glayer);
  marker.on('click',L.DomEvent.stopPropagation);
  marker.on('click',()=>{if(me&&me.role==='admin'){ui.selectedStop=s.id;toast('Marked Stop #'+num+': '+s.childName);render()}else if(me&&me.role==='driver'){locate(s.id)}});
  if(isFav&&s.hasCustomDrop)L.marker([s.dropY,s.dropX],{icon:L.divIcon({className:'',html:'<div class="dpin">D</div>',iconSize:[28,28],iconAnchor:[14,14]})}).bindTooltip('Drop: '+esc(s.dropAddr)).addTo(glayer);
 });
 if(bus)L.marker([bus.y,bus.x],{icon:L.divIcon({className:'',html:\`<div class="busp">\${BUS}</div>\`,iconSize:[40,40],iconAnchor:[20,20]}),zIndexOffset:1000}).bindTooltip('School Bus (live)').addTo(glayer);
 const fitPts=[...st.map(q=>[stopPt(q).y,stopPt(q).x]),...rPath.map(p=>[p.y,p.x])];
 if(routeObj&&routeObj.schoolLat!=null&&routeObj.schoolLng!=null)fitPts.push([routeObj.schoolLat,routeObj.schoolLng]);
 const key=(ui.route||'')+'|'+st.map(q=>q.id).join()+'|'+rPath.length;
 if(key!==lastKey&&fitPts.length){lastKey=key;gm.fitBounds(fitPts,{padding:[44,44],maxZoom:16})}
}

// Driver GPS, Broadcast Alerts & Admin Walk Recorder
let wl=null;
async function keepAwake(on){try{if(on&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen');else if(wl){await wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ui.gps!=null)keepAwake(true)});
function gps(){if(!navigator.geolocation)return alert('No GPS on this device');
 if(ui.gps!=null){navigator.geolocation.clearWatch(ui.gps);ui.gps=null;keepAwake(false);return render()}
 const rid=ui.route;
 ui.gps=navigator.geolocation.watchPosition(p=>FB.set('bus',rid,{lat:p.coords.latitude,lng:p.coords.longitude,ts:FB.now()}),
  e=>{ui.gps=null;keepAwake(false);alert(e.code===1?'Please allow location in browser settings.':'Could not get GPS.');render()},{enableHighAccuracy:true,maximumAge:5000});
 keepAwake(true);render()}

async function sendAlert(msg){
 if(!confirm('Send alert to Admin & all Parents on this route?\\n\\n"'+msg+'"'))return;
 try{await FB.sendAlert(ui.route,msg);toast('Alert broadcast sent!')}catch(e){ui.err=em(e);render()}
}

function toggleWalkRecord(){
 if(ui.walkRec){if(ui.walkWatch!=null)navigator.geolocation.clearWatch(ui.walkWatch);ui.walkWatch=null;ui.walkRec=false;keepAwake(false);toast('Road recording stopped.');return render()}
 if(!navigator.geolocation)return alert('No GPS on this device');
 const rid=ui.route;ui.walkRec=true;ui.drawMode=false;
 ui.walkWatch=navigator.geolocation.watchPosition(p=>{
  const pt={x:+p.coords.longitude.toFixed(6),y:+p.coords.latitude.toFixed(6)};liveAdminPos=pt;if(gm)gm.panTo([pt.y,pt.x]);
  const r=S.routes.find(z=>z.id===rid);if(!r)return;
  const last=r.path[r.path.length-1];if(!last||hav(last,pt)>0.015)saveRoutePath(rid,[...r.path,pt]);else render();
 },e=>{ui.walkRec=false;keepAwake(false);alert('Could not read GPS location.');render()},{enableHighAccuracy:true,maximumAge:2000});
 keepAwake(true);toast('Road Recorder ON — marking road as you move.');render();
}

// ---------- Forms
function openForm(title,fields,fn,ctx){ui.form={title,fields,fn,ctx};render()}
function formV(){
 const f=ui.form;
 return \`<div class="ov"><div class="modal"><h3>\${f.title}</h3>\${f.fields.map((x,i)=>{
  if(x[0]==='SECTION')return \`<div class="sec-title" style="margin-top:14px">\${x[1]}</div>\`;
  return \`<label>\${x[0]}\${x[2]==='select'?\`<select id="f\${i}">\${x[3].map(o=>\`<option value="\${esc(o[0])}" \${o[0]===x[1]?'selected':''}>\${esc(o[1])}</option>\`).join('')}</select>\`:\`<input id="f\${i}" type="\${x[2]||'text'}" placeholder="\${esc(x[4]||'')}" value="\${esc(x[1])}">\`}</label>\`;
 }).join('')}<div class="row" style="margin-top:14px"><button class="ghost" onclick="ui.form=null;render()">Cancel</button><button onclick="submitForm()">Save</button></div></div></div>\`;
}
function submitForm(){const f=ui.form,v={};f.fields.forEach((x,i)=>{if(x[0]!=='SECTION')v[x[5]||i]=$('#f'+i).value.trim()});ui.form=null;H[f.fn](v,f.ctx)}
const H={
 async stop(v,c){
  if(!v.child)return render();
  try{
   let uid=c.uid||'';
   const lat=parseFloat(v.lat),lng=parseFloat(v.lng);
   if(!isFinite(lat)||!isFinite(lng)||lat<-90||lat>90||lng<-180||lng>180){ui.err='Enter valid Pickup Latitude and Longitude';return render()}
   const dLat=v.dLat!==''?parseFloat(v.dLat):lat,dLng=v.dLng!==''?parseFloat(v.dLng):lng;
   if(!isFinite(dLat)||!isFinite(dLng)||dLat<-90||dLat>90||dLng<-180||dLng>180){ui.err='Enter valid Drop Latitude and Longitude';return render()}
   if(v.pu&&(v.pp||'').length>=6){uid=await FB.createUser({role:'parent',name:v.parent,username:v.pu,password:v.pp,routeId:ui.route});ui.ok='Login created – '+v.pu.toLowerCase()+' / '+v.pp}
   const r=S.routes.find(z=>z.id===ui.route);
   const autoOrd=r&&r.path.length>=2?projectOntoRoad(lng,lat,r.path).pos:Date.now();
   const d={childName:v.child,parentName:v.parent,phone:v.phone,name:v.addr,lat:+lat.toFixed(6),lng:+lng.toFixed(6),dropName:v.dAddr||v.addr,dropLat:+dLat.toFixed(6),dropLng:+dLng.toFixed(6),parentUid:uid};
   if(c.id)await FB.update('stops',c.id,d);else await FB.add('stops',{...d,routeId:ui.route,order:autoOrd,done:false});
   ui.err='';
  }catch(e){ui.err=em(e)}render();
 },
 async route(v,c){
  if(!v.rname)return render();
  try{
   const sLat=v.slat!==''?parseFloat(v.slat):null,sLng=v.slng!==''?parseFloat(v.slng):null;
   const payload={name:v.rname,schoolName:v.sname||'School',schoolLat:isFinite(sLat)?+sLat.toFixed(6):null,schoolLng:isFinite(sLng)?+sLng.toFixed(6):null};
   if(c.id)await FB.update('routes',c.id,payload);else ui.route=await FB.add('routes',{...payload,path:'[]'});
  }catch(e){ui.err=em(e)}render();
 },
 async ad(v,c){
  if(!v.title)return render();
  try{
   const payload={title:v.title,body:v.body,link:v.link,img:v.img,active:true};
   if(c.id)await FB.update('ads',c.id,payload);else await FB.add('ads',payload);
   ui.ok='Advertisement saved';ui.err='';
  }catch(e){ui.err=em(e)}render();
 },
 async driver(v){if(!v.du||v.dp.length<6)return render();try{await FB.createUser({role:'driver',name:v.dname,phone:v.dphone,username:v.du,password:v.dp,routeId:v.droute});ui.ok='Driver created – '+v.du.toLowerCase()+' / '+v.dp;ui.err=''}catch(e){ui.err=em(e)}render()},
 async driverEdit(v,c){try{await FB.patchUser(c.id,{name:v.dname,phone:v.dphone,routeId:v.droute});ui.ok='Driver updated';ui.err=''}catch(e){ui.err=em(e)}render()},
 async pw(v,c){if(v.npw.length<6){ui.err='Password min 6 characters';return render()}try{await FB.setPassword(c.uid,v.npw);ui.err='';ui.ok='Password changed: '+v.npw}catch(e){ui.err=em(e)}render()}
};

function openAdForm(a){
 openForm(a?'Edit Advertisement':'New Advertisement / Sponsor',[
  ['Title',a?a.title:'','text',null,'e.g. Admissions Open 2027 / Local Sponsor','title'],
  ['Short message',a?a.body:'','text',null,'e.g. Visit our website or call 9876543210','body'],
  ['Click link URL (optional)',a?a.link:'','url',null,'https://...','link'],
  ['Image / Logo URL (optional)',a?a.img:'','url',null,'https://.../logo.png','img']
 ],'ad',{id:a?a.id:null});
}
async function toggleAd(id,cur){try{await FB.update('ads',id,{active:!cur})}catch(e){ui.err=em(e)}render()}
async function delAd(id){try{await FB.del('ads',id)}catch(e){ui.err=em(e)}render()}
function adsAdminV(){
 return \`<div class="card"><div class="row"><h2 class="grow">Advertisements & Sponsors</h2><button onclick="openAdForm(null)">+ New Ad</button></div><p class="mut">Active ads appear as sleek glass cards on the Login, Parent, and Driver screens.</p><div class="err">\${esc(ui.err)}</div><div style="color:var(--ok);font-weight:700">\${esc(ui.ok||'')}</div>\${S.ads.map(a=>\`<div class="item">\${a.img?\`<img class="ad-img" src="\${esc(a.img)}" alt="">\`:''}<div class="grow"><div class="row" style="gap:6px"><b>\${esc(a.title)}</b><span class="chip" style="color:\${a.active?'var(--ok)':'var(--mut)'}">\${a.active?'Active':'Paused'}</span></div><div class="mut">\${esc(a.body)}</div>\${a.link?\`<div class="mut">\${esc(a.link)}</div>\`:''}</div><button class="ghost sm" onclick="toggleAd('\${a.id}',\${a.active?1:0})">\${a.active?'Pause':'Activate'}</button><button class="ghost sm" onclick="openAdForm(S.ads.find(x=>x.id==='\${a.id}'))">Edit</button><button class="red sm" onclick="delAd('\${a.id}')">Delete</button></div>\`).join('')||'<p class="mut">No advertisements yet. Click "+ New Ad" to add one.</p>'}</div>\`;
}

function fleetAdminV(){
 const now=Date.now();
 return \`<div class="main"><div>\${mapV([],null,null,null,true)}</div><div class="card"><h3>Active Buses</h3>\${S.routes.map(r=>{const b=S.bus[r.id],live=b&&(now-b.ts<180000);return \`<div class="item"><div class="grow"><b>\${esc(r.name)}</b><div class="mut">\${b?'Last GPS: '+fmtTime(b.ts):'No GPS signal yet'}</div></div><span class="chip" style="color:\${live?'var(--ok)':'var(--mut)'}">\${live?'● Online':'Offline'}</span></div>\`}).join('')||'<p class="mut">No routes created yet.</p>'}</div></div>\`;
}

function openRouteForm(r){
 openForm(r?'Edit Route & School':'New Route & School',[
  ['Route name',r?r.name:'','text',null,'e.g. Bus 5 - Morning','rname'],
  ['SECTION','School Destination Pin (Optional)'],
  ['School name',r?r.schoolName:'School','text',null,'','sname'],
  ['School Latitude',r&&r.schoolLat!=null?String(r.schoolLat):'','text',null,'e.g. 28.613900','slat'],
  ['School Longitude',r&&r.schoolLng!=null?String(r.schoolLng):'','text',null,'e.g. 77.209000','slng']
 ],'route',{id:r?r.id:null});
}
function openStop(id,x,y){
 const s=id&&S.stops.find(s=>s.id===id);
 const curLat=s?s.y:(y!=null?+y.toFixed(6):28.6139),curLng=s?s.x:(x!=null?+x.toFixed(6):77.2090);
 const curDLat=s?s.dropY:curLat,curDLng=s?s.dropX:curLng;
 const f=[
  ['Child name',s?s.childName:'','text',null,'','child'],
  ['Parent name',s?s.parentName:'','text',null,'','parent'],
  ['Contact number',s?s.phone:'','tel',null,'','phone'],
  ['SECTION','Pickup Location (Morning)'],
  ['Pickup address / landmark',s?s.addr:'','text',null,'e.g. Main Road Stop 1','addr'],
  ['Pickup Latitude',String(curLat),'text',null,'28.613900','lat'],
  ['Pickup Longitude',String(curLng),'text',null,'77.209000','lng'],
  ['SECTION','Drop Location (Afternoon — leave same or edit)'],
  ['Drop address / landmark',s?s.dropAddr:'','text',null,'Same as pickup if left blank','dAddr'],
  ['Drop Latitude',String(curDLat),'text',null,'28.613900','dLat'],
  ['Drop Longitude',String(curDLng),'text',null,'77.209000','dLng']
 ];
 if(!(s&&s.parentUid)){f.push(['SECTION','Parent Login Account']);f.push(['Parent username (login)','','text',null,'','pu']);f.push(['Parent password (min 6)','','password',null,'','pp'])}
 openForm(s?'Edit child stop':'Add child stop',f,'stop',{id,uid:s?s.parentUid:''});
}

async function saveRoutePath(rid,pts){const r=S.routes.find(x=>x.id===rid);if(r)r.path=pts;try{await FB.update('routes',rid,{path:JSON.stringify(pts)})}catch(e){ui.err=em(e)}render()}
function undoRoadPt(){const r=S.routes.find(x=>x.id===ui.route);if(r&&r.path.length)saveRoutePath(r.id,r.path.slice(0,-1))}
function clearRoadPath(){const r=S.routes.find(x=>x.id===ui.route);if(r)saveRoutePath(r.id,[])}
function snapStopsToRoad(){
 const r=S.routes.find(x=>x.id===ui.route);if(!r||r.path.length<2){toast('Record or draw at least 2 road points first');return}
 S.stops.filter(s=>s.routeId===r.id).sort((a,b)=>projectOntoRoad(a.x,a.y,r.path).pos-projectOntoRoad(b.x,b.y,r.path).pos).forEach((s,idx)=>{s.o=(idx+1)*10;FB.update('stops',s.id,{order:s.o})});
 toast('All stops ordered in line along the road!');render();
}
async function reorderStop(id,dir){
 const st=S.stops.filter(s=>s.routeId===ui.route).sort((a,b)=>a.o-b.o);
 const idx=st.findIndex(s=>s.id===id),swapIdx=idx+dir;
 if(idx<0||swapIdx<0||swapIdx>=st.length)return;
 const tmp=st[idx];st[idx]=st[swapIdx];st[swapIdx]=tmp;
 for(let i=0;i<st.length;i++){st[i].o=(i+1)*10;await FB.update('stops',st[i].id,{order:st[i].o})}render();
}

async function delStop(id){try{await FB.del('stops',id)}catch(e){ui.err=em(e);render()}}
async function delRoute(id){try{for(const x of S.stops.filter(s=>s.routeId===id))await FB.del('stops',x.id);await FB.del('routes',id);if(ui.route===id)ui.route=null}catch(e){ui.err=em(e)}render()}
async function delUser(id){try{await FB.del('users',id);for(const x of S.stops.filter(s=>s.parentUid===id))await FB.update('stops',x.id,{parentUid:''})}catch(e){ui.err=em(e)}render()}
async function newTrip(){for(const x of S.stops.filter(s=>s.routeId===ui.route))await FB.update('stops',x.id,{done:false})}
async function toggleTrip(){ui.morning=!ui.morning;await newTrip();render()}

var seen=null;
const todayStr=()=>new Date().toLocaleDateString('en-CA');
const isAbs=(s,d)=>S.absent.some(a=>a.stopId===s.id&&a.date===(d||todayStr()));
const BELL='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),5500)}
function gotNotes(d){S.notes=d;const fresh=seen?d.filter(n=>!n.read&&!seen.has(n.id)):[];seen=new Set(d.map(n=>n.id));
 fresh.forEach(n=>{toast(n.msg);try{if(window.Notification&&Notification.permission==='granted')new Notification('School Bus',{body:n.msg});if(navigator.vibrate)navigator.vibrate(200)}catch(e){}});rr()}
function toggleBell(){ui.bell=!ui.bell;if(ui.bell){if(window.Notification&&Notification.permission==='default')Notification.requestPermission();if(S.notes.some(n=>!n.read))FB.readNotes()}render()}
function bellV(){return \`<div class="wrap" style="padding-bottom:0"><div class="card"><h3>Notifications</h3>\${S.notes.map(n=>\`<div class="note \${n.read?'':'new'}">\${esc(n.msg)}<div class="mut" style="font-size:12px">\${new Date(n.ts).toLocaleString()}</div></div>\`).join('')||'<p class="mut">No notifications yet.</p>'}</div></div>\`}
const RC={},RQ={};var lastRoad=0;
function getRoad(pts,prec){if(pts.length<2)return null;prec=prec||4;
 const k=pts.map(p=>(+p.x).toFixed(prec)+','+(+p.y).toFixed(prec)).join(';');
 if(RC[k])return RC[k];
 if(!RQ[k]&&Date.now()-lastRoad>1200){RQ[k]=1;lastRoad=Date.now();if(Object.keys(RC).length>60)for(const x in RC)delete RC[x];
  fetch('https://router.project-osrm.org/route/v1/driving/'+pts.map(p=>p.x+','+p.y).join(';')+'?overview=full&geometries=geojson&steps=true&continue_straight=true').then(r=>r.json()).then(j=>{const r=j.routes&&j.routes[0];
   if(r){RC[k]={line:r.geometry.coordinates.map(c=>[c[1],c[0]]),dist:r.distance,dur:r.duration,steps:r.legs.flatMap(l=>l.steps)};if(!ui.form)render()}else RQ[k]=0}).catch(()=>{RQ[k]=0})}
 return null}
const legFor=(bus,nx)=>bus&&nx?getRoad([bus,nx],3):null;
function instr(s){const m=s.maneuver||{},t=m.type,mo=m.modifier||'',d=s.distance>=1000?(s.distance/1000).toFixed(1)+' km':(Math.round(s.distance/10)*10)+' m',road=s.name?' onto '+s.name:'';
 const a=t==='arrive'?'Arrive at the stop':t==='depart'?'Head out'+(s.name?' on '+s.name:''):(t==='roundabout'||t==='rotary')?'Take the roundabout':/left|right/.test(mo)?'Turn '+mo+road:'Continue straight'+(s.name?' on '+s.name:'');return a+' · '+d}
async function absent(ds){try{const s=S.stops.find(x=>x.parentUid===me.id);await FB.absent(s.id,ds);ui.err='';toast('The driver has been told.')}catch(e){ui.err=em(e)}render()}
function absentRange(){const f=$('#af').value,t=$('#at').value||f;if(!f)return;const ds=[];for(let d=new Date(f+'T00:00:00');d<=new Date(t+'T00:00:00')&&ds.length<31;d.setDate(d.getDate()+1))ds.push(d.toLocaleDateString('en-CA'));absent(ds)}
async function unabsent(id,d){try{await FB.unabsent(id,d)}catch(e){ui.err=em(e)}render()}
async function findPlace(){const q=($('#q').value||'').trim();if(!q||!gm)return;try{const j=await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q))).json();if(!j[0]){toast('Place not found');return}const la=+j[0].lat,ln=+j[0].lon;gm.flyTo([la,ln],17);L.popup().setLatLng([la,ln]).setContent(esc(j[0].display_name)+'<br><i>Click on the road to add a stop</i>').openOn(gm)}catch(e){toast('Search failed')}}
function locate(id){const s=S.stops.find(x=>x.id===id);if(s&&gm){ui.selectedStop=id;const pt=stopPt(s);gm.flyTo([pt.y,pt.x],17);L.popup().setLatLng([pt.y,pt.x]).setContent('<b>'+esc(s.childName)+'</b><br>Pickup: '+esc(s.addr)+'<br>Drop: '+esc(s.dropAddr)).openOn(gm);render()}}
const routeOpts=()=>[['','— none —'],...S.routes.map(r=>[r.id,r.name])];
function newDriver(){openForm('New driver login',[['Driver name','','text',null,'','dname'],['Phone number','','tel',null,'','dphone'],['Username','','text',null,'','du'],['Password (min 6)','','password',null,'','dp'],['Route to drive',S.routes[0]?S.routes[0].id:'','select',routeOpts(),'','droute']],'driver',{})}
function editDriver(id){const u=S.users.find(x=>x.id===id);openForm('Driver details',[['Driver name',u.name||'','text',null,'','dname'],['Phone number',u.phone||'','tel',null,'','dphone'],['Route to drive',u.routeId||'','select',routeOpts(),'','droute']],'driverEdit',{id})}
function accountsV(){return \`<div class="card"><div class="row"><h2 class="grow">Accounts</h2><button onclick="newDriver()">New driver</button></div><div class="err">\${esc(ui.err)}</div><div style="color:var(--ok);font-weight:700">\${esc(ui.ok||'')}</div>\${S.users.map(u=>{const r=S.routes.find(x=>x.id===u.routeId);return \`<div class="item"><div class="grow"><b>\${esc(u.name)}</b><div class="mut">\${u.role} · username: \${esc(u.username)}\${u.role==='driver'?' · '+esc(u.phone||'no phone')+' · route: '+esc(r?r.name:'not assigned'):''}</div></div>\${u.role==='driver'?\`<button class="ghost sm" onclick="editDriver('\${u.id}')">Route / phone</button>\`:''}<button class="ghost sm" onclick="pwForm('\${u.id}')">Password</button>\${u.role==='admin'?'':\`<button class="red sm" onclick="delUser('\${u.id}')">Remove</button>\`}</div>\`}).join('')}</div>\`}

function defPos(r){const l=S.stops.filter(s=>s.routeId===r).sort((a,b)=>a.o-b.o).pop();return {x:l?l.x+0.003:77.209,y:l?l.y:28.6139}}
function mapClick(x,y){
 if(ui.drawMode&&ui.route){const r=S.routes.find(z=>z.id===ui.route);saveRoutePath(ui.route,[...(r?r.path:[]),{x:+x.toFixed(6),y:+y.toFixed(6)}]);return}
 const r=S.routes.find(z=>z.id===ui.route),snapped=projectOntoRoad(x,y,r?r.path:[]);
 if(ui.moving){const id=ui.moving;ui.moving=null;if(ui.morning)FB.update('stops',id,{lat:snapped.y,lng:snapped.x,order:snapped.pos});else FB.update('stops',id,{dropLat:snapped.y,dropLng:snapped.x});toast('Stop moved');render();return}
 openStop(null,snapped.x,snapped.y);
}
function moveStop(id){const s=S.stops.find(x=>x.id===id);if(!s)return;ui.moving=id;ui.drawMode=false;ui.route=s.routeId;ui.tab='stops';render()}
function addParent(rid){ui.route=rid;ui.ok='';const p=defPos(rid);openStop(null,p.x,p.y)}
function pwForm(id){const u=S.users.find(x=>x.id===id);if(u)openForm('New password for '+u.name,[['New password (min 6)','','password',null,'','npw']],'pw',{uid:id})}
function routesV(){
 if(ui.rdet&&S.routes.some(r=>r.id===ui.rdet)){const r=S.routes.find(x=>x.id===ui.rdet),st=S.stops.filter(s=>s.routeId===r.id).sort((a,b)=>a.o-b.o);
  const rows=st.map((s,i)=>{const u=S.users.find(x=>x.id===s.parentUid);return \`<div class="item"><div class="num" style="background:#1E293B;color:#FACC15">\${i+1}</div><div class="grow"><b>\${esc(s.parentName||'Parent')}</b> <span class="mut">(child: \${esc(s.childName)})</span><div class="mut">Pickup: \${esc(s.addr)} · Drop: \${esc(s.dropAddr)}</div><div class="mut">\${esc(s.phone)} · \${u?'username: '+esc(u.username):'no login yet'}</div></div>\${u?\`<button class="ghost sm" onclick="pwForm('\${u.id}')">Password</button>\`:''}<button class="ghost sm" onclick="moveStop('\${s.id}')">Map</button><button class="ghost sm" onclick="openStop('\${s.id}')">Edit</button><button class="red sm" onclick="delStop('\${s.id}')">×</button></div>\`}).join('');
  return \`<div class="card"><div class="row"><button class="ghost sm" onclick="ui.rdet=null;ui.err='';ui.ok='';render()">← Routes</button><h2 class="grow">\${esc(r.name)}</h2><button onclick="addParent('\${r.id}')">Add parent</button></div><div class="err">\${esc(ui.err)}</div><div style="color:var(--ok);font-weight:700">\${esc(ui.ok||'')}</div>\${rows||'<p class="mut">No parents yet.</p>'}</div>\`}
 return \`<div class="card"><div class="row"><h2 class="grow">Routes</h2><button onclick="openRouteForm(null)">New route</button></div>\${S.routes.map(r=>\`<div class="item"><div class="grow"><b>\${esc(r.name)}</b><div class="mut">\${S.stops.filter(s=>s.routeId===r.id).length} stops · \${r.path.length} road points\${r.schoolLat!=null?' · School pin set':''}</div></div><button class="sm" onclick="ui.rdet='\${r.id}';ui.err='';ui.ok='';render()">Open</button><button class="ghost sm" onclick="openRouteForm(S.routes.find(x=>x.id==='\${r.id}'))">Edit / School</button><button class="red sm" onclick="delRoute('\${r.id}')">Delete</button></div>\`).join('')}</div>\`}

function themePickerV(){return \`<select class="theme-sel" onchange="setTheme(this.value)" aria-label="App Theme">\${THEMES.map(t=>\`<option value="\${t[0]}" \${curTheme===t[0]?'selected':''}>🎨 \${t[1]}</option>\`).join('')}</select>\`}

function loginV(){if(window.NO_API)return noApiV();if(window.NEEDS_SETUP)return firstRunV();return \`<div class="login"><div class="card lcard"><div class="row" style="justify-content:space-between;margin-bottom:8px"><div class="logo">\${BUS}</div>\${themePickerV()}</div><h1>School Bus Pro</h1><p class="mut">Live route tracking, pickup/drop line & school alerts.</p>
<div class="seg" style="margin:12px 0">\${['parent','driver','admin'].map(r=>\`<button class="\${ui.role===r?'on':''}" onclick="ui.role='\${r}';ui.err='';render()">\${cap(r)}</button>\`).join('')}</div>
<label>Username<input id="lu" autocomplete="username"></label><label>Password<input id="lp" type="password" autocomplete="current-password"></label>
<div class="err">\${esc(ui.err)}</div><button style="width:100%;margin-top:6px" onclick="login()">Log in</button><p class="mut" style="font-size:12px;text-align:center;margin-top:12px">Accounts are managed by your school admin.</p></div><div style="width:390px;max-width:100%">\${adsBannerV(window.PUB_ADS||[])}</div></div>\`}
async function login(){if(!window.FB){ui.err='Server is not connected yet';return render()}
 const u=$('#lu').value.trim(),p=$('#lp').value;ui.logging=true;ui.err='';
 try{const uid=await FB.signIn(u,p),x=await FB.user(uid);
  if(!x||x.role!==ui.role){await FB.signOut();ui.err='This is not a '+ui.role+' account.'}
  else{me=x;ui.tab='stops';ui.route=null;watchAll()}}catch(e){ui.err='Wrong username or password'}
 ui.logging=false;render()}
function logout(){clearInterval(ui.sim);ui.sim=null;if(ui.gps!=null)navigator.geolocation.clearWatch(ui.gps);ui.gps=null;if(ui.walkWatch!=null)navigator.geolocation.clearWatch(ui.walkWatch);ui.walkWatch=null;ui.walkRec=false;keepAwake(false);unsubs.forEach(f=>f());unsubs=[];me=null;S={routes:[],stops:[],users:[],bus:{},absent:[],notes:[],contacts:[],ads:[]};if(window.FB)FB.signOut();render()}
function firstRunV(){return \`<div class="login"><div class="card lcard"><div class="logo">\${BUS}</div><h1>First-time setup</h1><p class="mut">Create the admin account using your Cloudflare SETUP_KEY.</p><label>Setup key<input id="sk" type="password"></label><label>Admin username<input id="su" value="admin"></label><label>Admin password (min 8)<input id="sp" type="password"></label><div class="err">\${esc(ui.err)}</div><button style="width:100%" onclick="doSetup()">Create admin</button></div></div>\`}
async function doSetup(){ui.err='';try{await FB.setup($('#sk').value,$('#su').value.trim(),$('#sp').value);window.NEEDS_SETUP=false;me=await FB.user();ui.role='admin';ui.tab='stops';ui.route=null;watchAll()}catch(e){ui.err=em(e)}render()}
function noApiV(){return \`<div class="login"><div class="card lcard"><h2>Server not connected</h2><p class="mut">Check your Cloudflare D1 database binding and reload.</p></div></div>\`}
function routeSel(){return \`<label>Route<select onchange="ui.route=this.value;ui.drawMode=false;render()">\${S.routes.map(r=>\`<option value="\${r.id}" \${r.id===ui.route?'selected':''}>\${esc(r.name)}</option>\`).join('')}</select></label>\`}

function adminV(){
 if(!ui.route||!S.routes.some(r=>r.id===ui.route))ui.route=S.routes[0]?S.routes[0].id:null;
 const tabs=\`<div class="tabs">\${[['stops','Stops & Line'],['fleet','Live Fleet Map'],['routes','Routes'],['accounts','Accounts'],['ads','Ads / Sponsors']].map(t=>\`<button class="\${ui.tab===t[0]?'on':''}" onclick="ui.tab='\${t[0]}';render()">\${t[1]}</button>\`).join('')}</div>\`;
 if(ui.tab==='fleet')return tabs+fleetAdminV();
 if(ui.tab==='routes')return tabs+routesV();
 if(ui.tab==='accounts')return tabs+accountsV();
 if(ui.tab==='ads')return tabs+adsAdminV();
 if(!ui.route)return tabs+'<div class="card">Create a route first (Routes tab).</div>';
 const r=S.routes.find(x=>x.id===ui.route),st=ordered(ui.route);
 const roadBar=\`<div class="sec-box"><div class="sec-title">Single Road Line Control (\${r?r.path.length:0} points)</div><div class="row">
  <button class="\${ui.walkRec?'red':'ok'} sm" onclick="toggleWalkRecord()">\${ui.walkRec?'Stop Recording':'Go on Road (Auto-Mark)'}</button>
  <button class="\${ui.drawMode?'blue':'ghost'} sm" onclick="ui.drawMode=!ui.drawMode;ui.walkRec=false;ui.moving=null;render()">\${ui.drawMode?'Done Drawing':'Draw Road'}</button>
  \${r&&r.path.length?\`<button class="ghost sm" onclick="undoRoadPt()">Undo</button><button class="ghost sm" onclick="clearRoadPath()">Clear</button>\`:''}
  \${r&&r.path.length>=2&&st.length>=2?\`<button class="ghost sm" onclick="snapStopsToRoad()">Align Stops</button>\`:''}
  \${r?\`<button class="ghost sm" onclick="openRouteForm(r)">School Pin</button>\`:''}
 </div></div>\`;
 return tabs+\`<div class="main"><div>
  <div class="row" style="margin-bottom:10px"><input id="q" class="grow" placeholder="Search address or landmark on map"><button onclick="findPlace()">Search</button><button class="ghost" onclick="addParent('\${ui.route}')">+ Coordinates</button></div>
  \${roadBar}\${mapV(st,S.bus[ui.route],r,null,false)}
 </div><div class="card">\${routeSel()}<div class="err">\${esc(ui.err)}</div>\${st.map((s,i)=>{const sel=ui.selectedStop===s.id;return \`<div class="item" style="\${sel?'background:var(--soft);border-radius:12px;padding:10px':''}" onclick="ui.selectedStop='\${s.id}';render()"><div class="num" style="background:\${sel?'#16A34A':'#1E293B'};color:\${sel?'#fff':'#FACC15'}">\${i+1}</div><div class="grow"><b>\${esc(s.childName)}</b><div class="mut">P: \${esc(s.addr)}</div>\${s.hasCustomDrop?\`<div class="mut">D: \${esc(s.dropAddr)}</div>\`:''}</div><div class="row" style="gap:4px"><button class="ghost sm" onclick="event.stopPropagation();reorderStop('\${s.id}',-1)">↑</button><button class="ghost sm" onclick="event.stopPropagation();reorderStop('\${s.id}',1)">↓</button><button class="ghost sm" onclick="event.stopPropagation();locate('\${s.id}')">Locate</button><button class="ghost sm" onclick="event.stopPropagation();openStop('\${s.id}')">Edit</button><button class="red sm" onclick="event.stopPropagation();delStop('\${s.id}')">×</button></div></div>\`}).join('')||'<p class="mut">No stops yet.</p>'}</div></div>\`;
}

function driverV(){
 if(!ui.route)return adsBannerV(S.ads)+'<div class="card hero"><h2>No route assigned yet</h2><p class="mut">Ask the admin to assign your route.</p></div>';
 const st=ordered(ui.route),act=st.filter(s=>!isAbs(s)),nx=act.find(s=>!s.done),r=S.routes.find(x=>x.id===ui.route),bus=S.bus[ui.route];
 const nxPt=nx?stopPt(nx):null,leg=legFor(bus,nxPt);
 const ctl=\`<div class="row" style="margin-bottom:10px"><span class="chip">\${esc(r?r.name:'')}</span><button class="ghost sm" onclick="toggleTrip()">\${ui.morning?'Morning Pickup':'Afternoon Drop'} (switch)</button><button class="ghost sm" onclick="newTrip()">New trip</button><button class="\${ui.gps!=null?'ok':''} sm" onclick="gps()">\${ui.gps!=null?'GPS ON':'Start GPS'}</button><button class="ghost sm" onclick="sim()">\${ui.sim?'Stop Sim':'Simulate'}</button></div>\`;
 const sosBar=\`<div class="sec-box" style="margin-bottom:12px"><div class="sec-title">1-Tap Driver Broadcasts (Alerts Admin & Parents)</div><div class="row"><button class="warn sm" onclick="sendAlert('Traffic delay: bus is running ~10 minutes late.')">Traffic Delay (10m)</button><button class="warn sm" onclick="sendAlert('Bus breakdown / flat tire. Backup transport being arranged.')">Breakdown</button><button class="red sm" onclick="sendAlert('EMERGENCY SOS! Please contact the driver immediately.')">🚨 SOS Emergency</button></div></div>\`;
 const nc=nx?\`<div class="card hero" style="margin-bottom:14px"><div class="kicker">NEXT IN LINE (\${ui.morning?'PICKUP':'DROP'})</div><h2>\${esc(nx.childName)}</h2><div>Parent: \${esc(nx.parentName)} · \${esc(nx.phone)}</div><div class="mut">\${esc(nxPt.addr)}</div>\${leg?\`<div class="eta"><b>\${Math.max(1,Math.round(leg.dur/60))} min</b> · \${(leg.dist/1000).toFixed(1)} km</div><ol class="steps">\${leg.steps.slice(0,3).map(x=>\`<li>\${esc(instr(x))}</li>\`).join('')}</ol>\`:''}<div class="row" style="margin-top:10px"><a class="btn ghost" href="tel:\${esc(nx.phone.replace(/\\s/g,''))}">Call parent</a><button class="ok" onclick="mark('\${nx.id}')">\${ui.morning?'Mark Picked Up':'Mark Dropped'}</button></div></div>\`:'<div class="card hero" style="margin-bottom:14px"><h2>All stops completed!</h2></div>';
 return adsBannerV(S.ads)+ctl+sosBar+\`<div class="main"><div>\${mapV(st,bus,r,null,false)}</div><div>\${nc}<div class="card"><h3>\${ui.morning?'Morning Pickup Line':'Afternoon Drop Line'}</h3>\${st.length?lineRouteV(st,bus,r,null,true):'<p class="mut">No stops yet.</p>'}</div></div></div>\`;
}

function mark(id){FB.update('stops',id,{done:true})}
function sim(){if(ui.sim){clearInterval(ui.sim);ui.sim=null;return render()}
 ui.sim=setInterval(()=>{
  const t=ordered(ui.route).find(s=>!s.done&&!isAbs(s));if(!t){sim();return}
  const tp=stopPt(t),b=S.bus[ui.route]||{x:tp.x-0.005,y:tp.y-0.005},dx=tp.x-b.x,dy=tp.y-b.y,d=Math.hypot(dx,dy);
  if(d<0.0004){t.done=true;FB.update('stops',t.id,{done:true})}else{b.x+=dx/d*0.0003;b.y+=dy/d*0.0003}
  S.bus[ui.route]=b;FB.set('bus',ui.route,{lat:b.y,lng:b.x,ts:FB.now()});render();
 },900);render();
}

function parentV(){
 const s=S.stops.find(x=>x.parentUid===me.id);if(!s)return adsBannerV(S.ads)+'<div class="card">No stop assigned yet. Contact your school.</div>';
 const r=S.routes.find(x=>x.id===s.routeId),routeStops=ordered(s.routeId),stopIdx=routeStops.findIndex(x=>x.id===s.id);
 const bus=S.bus[s.routeId],ab=isAbs(s),targetPt=stopPt(s),nx=routeStops.find(x=>!x.done&&!isAbs(x));
 const legToNext=!ab&&!s.done?legFor(bus,nx?stopPt(nx):null):null,mins=etaMinsForStop(routeStops,stopIdx>=0?stopIdx:0,bus,legToNext),dr=S.contacts[0];
 const msg=ab?'Marked absent today':s.done?(ui.morning?'Picked up by bus':'Dropped by bus'):!bus?'Bus not started yet':mins!=null?\`Arrives in ~\${mins} min (\${hav(bus,targetPt).toFixed(1)} km)\`:\`Bus is \${hav(bus,targetPt).toFixed(1)} km away\`;
 const ups=S.absent.filter(a=>a.stopId===s.id).sort((a,b)=>a.date<b.date?-1:1),tm=new Date(Date.now()+864e5).toLocaleDateString('en-CA');
 return adsBannerV(S.ads)+\`<div class="main"><div>\${mapV(routeStops,bus,r,s.id,false)}</div><div>
  <div class="card hero" style="margin-bottom:14px">
   <div class="kicker">YOUR CHILD’S STOP (#\${stopIdx+1} IN LINE)</div>
   <h2>\${esc(s.childName)}</h2>
   <div class="sec-box"><div><b>Pickup:</b> \${esc(s.addr)}</div><div style="margin-top:4px"><b>Drop:</b> \${esc(s.dropAddr)}</div></div>
   <h2 style="color:var(--ok)">\${msg}</h2>
   \${dr?\`<div class="row" style="margin-top:8px"><div class="grow"><b>Driver: \${esc(dr.name||'')}</b><div class="mut">\${esc(dr.phone||'No number')}</div></div>\${dr.phone?\`<a class="btn sm" href="tel:\${esc(dr.phone.replace(/\\s/g,''))}">Call driver</a>\`:''}</div>\`:''}
  </div>
  <div class="card" style="margin-bottom:14px"><h3>Live Route Line</h3>\${lineRouteV(routeStops,bus,r,s.id,false)}</div>
  <div class="card"><h3>Child not coming?</h3><p class="mut">Mark absent dates so the driver skips waiting.</p><button class="sm" onclick="absent(['\${tm}'])">Absent tomorrow</button>
   <label>From date<input id="af" type="date" min="\${todayStr()}" value="\${tm}"></label><label>To date (optional)<input id="at" type="date" min="\${todayStr()}"></label><div class="err">\${esc(ui.err)}</div><button class="sm" onclick="absentRange()">Mark dates absent</button>
   \${ups.length?\`<h3 style="margin-top:14px">Upcoming absences</h3>\${ups.map(a=>\`<div class="item"><div class="grow">\${a.date}</div><button class="ghost sm" onclick="unabsent('\${s.id}','\${a.date}')">Undo</button></div>\`).join('')}\`:''}
  </div>
 </div></div>\`;
}

function render(){const a=$('#app'),keep={};['af','at','q'].forEach(i=>{const e=document.getElementById(i);if(e)keep[i]=e.value});
 if(!me){a.innerHTML=loginV();return}
 const un=S.notes.filter(n=>!n.read).length;
 a.innerHTML=\`<header><div class="brand"><div class="logo">\${BUS}</div><div><div>School Bus Pro</div><div class="sub">\${cap(me.role)} · \${esc(me.name)}</div></div></div><div class="row">\${themePickerV()}<button class="ghost bell" onclick="toggleBell()" aria-label="Notifications">\${BELL}\${un?\`<span class="badge">\${un}</span>\`:''}</button><button class="ghost sm" onclick="logout()">Log out</button></div></header>\${ui.bell?bellV():''}<div class="wrap">\${me.role==='admin'?adminV():me.role==='driver'?driverV():parentV()}</div>\${ui.form?formV():''}\`;
 for(const k in keep){const e=document.getElementById(k);if(e)e.value=keep[k]}
 placeMap()}
render();
</script>
<script>
(function(){
 const T='busToken';let tok=localStorage.getItem(T)||'',W=[],sp=null;
 async function api(method,path,body){const r=await fetch('/api/'+path,{method,headers:{'content-type':'application/json',...(tok?{authorization:'Bearer '+tok}:{})},body:body?JSON.stringify(body):undefined});let j={};try{j=await r.json()}catch(e){}if(!r.ok)throw new Error(j.error||('Error '+r.status));return j}
 async function run(){try{const d=await api('GET','sync');W.forEach(w=>{const v=d[w.col]||[],s=JSON.stringify(v);if(s!==w.last){w.last=s;w.cb(v)}})}catch(e){}}
 const sync=()=>{if(!tok||!W.length)return;return sp||(sp=run().finally(()=>sp=null))};
 setInterval(()=>{if(!document.hidden)sync()},5000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
 window.FB={
  async signIn(u,p){const r=await api('POST','login',{username:u,password:p});tok=r.token;localStorage.setItem(T,tok);return r.uid},
  async signOut(){try{await api('POST','logout',{})}catch(e){}tok='';localStorage.removeItem(T)},
  user:()=>api('GET','me'),
  watch(col,cb){const w={col,cb,last:null};W.push(w);sync();return()=>{const i=W.indexOf(w);if(i>=0)W.splice(i,1)}},
  async add(c,d){const r=await api('POST',c,d);sync();return r.id},
  async set(c,i,d){await api('PUT',c+'/'+i,d);sync()},
  async update(c,i,d){await api('PATCH',c+'/'+i,d);sync()},
  async del(c,i){await api('DELETE',c+'/'+i);sync()},
  async createUser(d){const r=await api('POST','users',d);sync();return r.id},
  setPassword:(uid,pw)=>api('POST','users/'+uid+'/password',{password:pw}),
  sendAlert:(routeId,msg)=>api('POST','alert',{routeId,msg}).then(()=>sync()),
  now:()=>null,readNotes:()=>api('POST','notes/read',{}).then(()=>sync()),absent:(stopId,dates)=>api('POST','absences',{stopId,dates}).then(()=>sync()),unabsent:(id,d)=>api('DELETE','absences/'+id+'/'+d).then(()=>sync()),patchUser:(id,d)=>api('PATCH','users/'+id,d).then(()=>sync()),
  async setup(k,u,p){const r=await api('POST','setup',{key:k,username:u,password:p});tok=r.token;localStorage.setItem(T,tok);return r.uid}};
 api('GET','status').then(s=>{window.NEEDS_SETUP=!!s.needsSetup;window.PUB_ADS=s.ads||[];if(window.fbReady)window.fbReady()}).catch(()=>{window.NO_API=true;if(window.fbReady)window.fbReady()});
 if(tok)api('GET','me').then(u=>window.fbAuth&&window.fbAuth(u.id)).catch(()=>{tok='';localStorage.removeItem(T)});
})();
</script></body></html>`;
