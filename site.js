// The website (Admin Road Path Builder + Separate Pickup & Drop Locations)
export const HTML = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>School Bus</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>
<style>
:root{--bg:#FFFDF7;--card:#fff;--tx:#1B1F2A;--mut:#5B6270;--line:#E8E1D0;--acc:#F5B301;--ok:#0F766E;--warn:#C2410C;--soft:#F4EFE2;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#14161C;--card:#1E212A;--tx:#F3F1EA;--mut:#A7ADBB;--line:#2E323E;--soft:#2A2E39;--ok:#34D399;--warn:#FB923C}}
:root[data-theme="dark"]{--bg:#14161C;--card:#1E212A;--tx:#F3F1EA;--mut:#A7ADBB;--line:#2E323E;--soft:#2A2E39;--ok:#34D399;--warn:#FB923C}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font-family:Inter,system-ui,sans-serif;font-size:15px}
header{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:var(--card);border-bottom:1px solid var(--line);gap:10px;flex-wrap:wrap}
.brand{display:flex;gap:10px;align-items:center;font-weight:700;font-size:18px}.logo{width:44px;height:44px;border-radius:12px;background:var(--acc);color:#1B1F2A;display:flex;align-items:center;justify-content:center}
.wrap{padding:16px 20px;max-width:1280px;margin:auto}.main{display:grid;grid-template-columns:1fr 390px;gap:16px}
@media(max-width:860px){.main{grid-template-columns:1fr}}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
button,.btn{min-height:42px;padding:0 14px;border:0;border-radius:10px;background:var(--acc);color:#1B1F2A;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none}
button.ghost,.btn.ghost{background:var(--soft);color:var(--tx)}button.ok{background:var(--ok);color:#fff}button.red{background:#B91C1C;color:#fff}button.blue{background:#1D4ED8;color:#fff}
.tabs{display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap}.tabs button{background:var(--soft);color:var(--tx)}.tabs button.on,.seg button.on{background:var(--acc);color:#1B1F2A}
.seg{display:flex;gap:6px}.seg button{flex:1;background:var(--soft);color:var(--tx)}
label{display:flex;flex-direction:column;gap:5px;font-weight:600;font-size:13px;margin:8px 0}
input,select{height:42px;border:1px solid var(--line);border-radius:10px;padding:0 12px;font:15px Inter,system-ui,sans-serif;background:var(--card);color:var(--tx)}
.mut{color:var(--mut);font-size:13px}.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.grow{flex:1}
.item{display:flex;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}
.num{width:32px;height:32px;border-radius:50%;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
.chip{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px;background:var(--soft)}
#gmapbox{position:relative;z-index:0}.pin{width:30px;height:30px;border-radius:50%;color:#fff;font:700 12px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 1px 4px #0006}
.wpin{width:22px;height:22px;border-radius:50%;background:#1D4ED8;color:#fff;font:700 11px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 1px 4px #0006}
.dpin{width:28px;height:28px;border-radius:8px;background:#7C3AED;color:#fff;font:700 11px Inter,sans-serif;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 1px 4px #0006}
.busp{width:44px;height:44px;background:#F5B301;color:#1B1F2A;border:3px solid #1B1F2A;font-size:12px}
#gmapbox,#gmap{height:540px;border-radius:14px;border:1px solid var(--line);background:var(--soft);overflow:hidden}
.login{min-height:80vh;display:flex;align-items:center;justify-content:center;padding:20px}.lcard{width:360px;max-width:100%}
.ov{position:fixed;inset:0;background:#0008;display:flex;align-items:center;justify-content:center;z-index:9;padding:16px}.modal{background:var(--card);border-radius:14px;padding:18px;width:430px;max-width:100%;max-height:92vh;overflow:auto}
.err{color:#B91C1C;font-weight:600;min-height:20px}h1,h2,h3{margin:6px 0}
.sec-box{background:var(--soft);padding:10px 12px;border-radius:12px;margin:10px 0}
.sec-title{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin-bottom:4px}
:root{--grad:linear-gradient(135deg,#111827,#1F2A44)}
body{background:radial-gradient(1100px 480px at 8% -8%,#FFF1BD 0,transparent 60%),var(--bg);letter-spacing:.1px}
header{background:var(--grad);color:#fff;border:0;padding:14px 22px;box-shadow:0 8px 26px #0003}
header .logo{width:42px;height:42px;border-radius:14px;box-shadow:0 4px 14px #f5b30166}
header .sub{font-size:12px;opacity:.75;font-weight:500}header button.ghost{background:#ffffff22;color:#fff}
.card{border-radius:20px;box-shadow:0 10px 30px #1b1f2a14;padding:18px}
.hero{background:linear-gradient(135deg,#FFF8E1,#fff);border:1px solid #F5B30155}
@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .hero{background:linear-gradient(135deg,#2A2616,#1E212A)}}
.kicker{font-size:12px;font-weight:700;letter-spacing:.12em;color:var(--mut)}
button{border-radius:12px;box-shadow:0 3px 10px #f5b30147;transition:transform .12s}button:hover{transform:translateY(-1px)}button.ghost,button.blue{box-shadow:none}
.tabs button{border-radius:999px;box-shadow:none}.lcard{border-radius:24px;padding:28px}
.eta{font-size:16px;margin:8px 0}.eta b{font-size:28px;color:#1D4ED8}.steps{padding-left:20px;margin:6px 0;color:var(--mut)}.steps li{margin:4px 0}
.bell{position:relative;width:44px;padding:0}.badge{position:absolute;top:2px;right:2px;background:#DC2626;color:#fff;border-radius:999px;font-size:11px;min-width:18px;height:18px;display:flex;align-items:center;justify-content:center}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1B1F2A;color:#fff;padding:12px 18px;border-radius:14px;z-index:99;box-shadow:0 10px 30px #0006;max-width:90vw;animation:up .3s}
@keyframes up{from{opacity:0;transform:translate(-50%,12px)}}#gmapbox{box-shadow:0 10px 30px #1b1f2a26}
.item{padding:12px 4px}.note{padding:10px 0;border-bottom:1px solid var(--line)}.note.new{font-weight:700}
</style></head><body><div id="app"></div>
<script>
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),cap=s=>s[0].toUpperCase()+s.slice(1);
const BUS='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="2"/><path d="M4 11h16M8 21v-4M16 21v-4"/></svg>';
var S={routes:[],stops:[],users:[],bus:{},absent:[],notes:[],contacts:[]},me=null,unsubs=[],ui={moving:null,drawMode:false,rdet:null,ok:'',role:'parent',tab:'stops',route:null,form:null,err:'',sim:null,gps:null,morning:true,logging:false};
const rr=()=>{if(!ui.form)render()};
const em=e=>/already-in-use/.test((e&&(e.code||e.message))||'')?'Username already used':((e&&e.message)||String(e));
const parsePath=p=>{try{const a=JSON.parse(p||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
const mapRoute=r=>({id:r.id,name:r.name,path:parsePath(r.path)});
const mapStop=d=>({
  id:d.id,routeId:d.routeId,childName:d.childName||'',parentName:d.parentName||'',phone:d.phone||'',
  addr:d.name||'',x:d.lng,y:d.lat,
  dropAddr:d.dropName||d.name||'',dropX:(d.dropLng!=null?d.dropLng:d.lng),dropY:(d.dropLat!=null?d.dropLat:d.lat),
  hasCustomDrop:(d.dropLat!=null&&d.dropLng!=null&&(d.dropLat!==d.lat||d.dropLng!==d.lng||d.dropName!==d.name)),
  o:d.order||0,done:!!d.done,parentUid:d.parentUid||''
});
// Active stop point depending on Morning (Pickup) vs Afternoon (Drop)
const stopPt=s=>ui.morning?{x:s.x,y:s.y,addr:s.addr}:{x:s.dropX,y:s.dropY,addr:s.dropAddr};
const ordered=r=>{
  const a=S.stops.filter(s=>s.routeId===r).sort((a,b)=>a.o-b.o);
  return ui.morning?a:a.slice().reverse();
};
function watchAll(){unsubs.forEach(u=>u());unsubs=[];S={routes:[],stops:[],users:[],bus:{},absent:[],notes:[],contacts:[]};seen=null;
 const w=(c,f)=>unsubs.push(FB.watch(c,d=>{f(d);rr()}));
 w('routes',d=>S.routes=d.map(mapRoute));w('stops',d=>S.stops=d.map(mapStop));w('users',d=>S.users=d);w('absent',d=>S.absent=d);w('contacts',d=>S.contacts=d);
 w('bus',d=>{S.bus={};d.forEach(b=>{if(b.lat!=null)S.bus[b.id]={x:b.lng,y:b.lat}})});
 w('me',d=>{if(d[0]&&me){Object.assign(me,d[0]);if(me.role==='driver')ui.route=me.routeId||null}});
 unsubs.push(FB.watch('notes',gotNotes));
 if(me.role==='driver')ui.route=me.routeId||null}
window.fbReady=()=>render();
window.fbAuth=async uid=>{if(ui.logging)return;if(!uid){if(me){me=null;render()}return}if(me)return;const u=await FB.user(uid);if(!u){await FB.signOut();return}me=u;ui.role=u.role;watchAll();render()};

// ---------- Map: OpenStreetMap + Leaflet + Admin Custom Road Path
let gm=null,gdiv=null,glayer=null,gpend=null,lastKey='';
function hav(a,b){const R=6371,r=Math.PI/180,dl=(b.y-a.y)*r,dn=(b.x-a.x)*r,q=Math.sin(dl/2)**2+Math.cos(a.y*r)*Math.cos(b.y*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(q))}
function mapV(st,bus,rPath){gpend={st,bus,rPath:rPath||[]};return '<div id="gmap"></div>'}
function placeMap(){const ph=$('#gmap');if(!ph)return;if(!gdiv){gdiv=document.createElement('div');gdiv.id='gmapbox'}ph.replaceWith(gdiv);
 if(typeof L==='undefined'){gdiv.innerHTML='<div class="card"><b>Map could not load.</b><p class="mut">Check your internet connection and reload the page.</p></div>';return}
 if(!gm){gdiv.innerHTML='';gm=L.map(gdiv).setView([28.6139,77.2090],13);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap contributors'}).addTo(gm);
  glayer=L.layerGroup().addTo(gm);
  gm.on('click',e=>{if(me&&me.role==='admin'&&ui.tab==='stops'&&ui.route&&!ui.form)mapClick(e.latlng.lng,e.latlng.lat)})}
 else gm.invalidateSize();
 drawMap()}

function drawMap(){
 const{st,bus,rPath}=gpend;glayer.clearLayers();
 const act=st.filter(s=>!isAbs(s)),nx=act.find(s=>!s.done);
 // 1) Draw Admin-decided Road Path in Blue (snaps to real road via OSRM if >=2 points)
 const pathPts=ui.morning?rPath:rPath.slice().reverse();
 if(pathPts.length>1){
  const road=getRoad(pathPts,4);
  if(road)L.polyline(road.line,{color:'#2563EB',weight:6,opacity:.92}).addTo(glayer);
  else L.polyline(pathPts.map(p=>[p.y,p.x]),{color:'#2563EB',weight:5,opacity:.75,dashArray:'8 6'}).addTo(glayer);
 }else if(act.length>1){
  const pts=act.map(s=>stopPt(s));
  const full=getRoad(pts,4);
  if(full)L.polyline(full.line,{color:'#2563EB',weight:6,opacity:.9}).addTo(glayer);
  else L.polyline(pts.map(p=>[p.y,p.x]),{color:'#2563EB',weight:4,opacity:.5,dashArray:'6 8'}).addTo(glayer);
 }
 // Show admin road waypoints when drawing road
 if(me&&me.role==='admin'&&ui.drawMode){
  rPath.forEach((p,idx)=>{
   L.marker([p.y,p.x],{icon:L.divIcon({className:'',html:\`<div class="wpin">R\${idx+1}</div>\`,iconSize:[22,22],iconAnchor:[11,11]})})
    .bindTooltip('Road point #'+(idx+1)).addTo(glayer);
  });
 }
 // 2) Active blue leg from Bus to Next Stop
 const nxPt=nx?stopPt(nx):null;
 const leg=legFor(bus,nxPt);
 if(leg){L.polyline(leg.line,{color:'#fff',weight:11,opacity:.9}).addTo(glayer);L.polyline(leg.line,{color:'#1D4ED8',weight:7}).addTo(glayer)}
 // 3) Stop Markers (Pickup + Drop if parent view or distinct)
 st.forEach((s,i)=>{
  const a=isAbs(s),pt=stopPt(s);
  const labelMode=me&&me.role==='parent'?'P':(i+1);
  L.marker([pt.y,pt.x],{icon:L.divIcon({className:'',html:\`<div class="pin" style="background:\${a?'#7C3AED':s.done?'#0F766E':s===nx?'#C2410C':'#2563EB'}">\${labelMode}</div>\`,iconSize:[30,30],iconAnchor:[15,15]})})
   .bindTooltip((me&&me.role==='parent'?'Pickup: ':'Stop #'+(i+1)+' ')+esc(s.childName)+(a?' (absent today)':'')).addTo(glayer);
  // In Parent View, also show Drop marker if different from Pickup
  if(me&&me.role==='parent'&&s.hasCustomDrop){
   L.marker([s.dropY,s.dropX],{icon:L.divIcon({className:'',html:'<div class="dpin">D</div>',iconSize:[28,28],iconAnchor:[14,14]})})
    .bindTooltip('Drop location: '+esc(s.dropAddr)).addTo(glayer);
  }
 });
 if(bus)L.marker([bus.y,bus.x],{icon:L.divIcon({className:'',html:'<div class="pin busp">BUS</div>',iconSize:[44,44],iconAnchor:[22,22]}),zIndexOffset:1000}).bindTooltip('School Bus (live)').addTo(glayer);
 const fitPts=[...st.map(q=>[stopPt(q).y,stopPt(q).x]),...rPath.map(p=>[p.y,p.x])];
 if(me&&me.role==='parent'&&st[0]&&st[0].hasCustomDrop)fitPts.push([st[0].dropY,st[0].dropX]);
 const key=(ui.route||'')+'|'+st.map(q=>q.id).join()+'|'+rPath.length;
 if(key!==lastKey&&fitPts.length){lastKey=key;gm.fitBounds(fitPts,{padding:[40,40],maxZoom:16})}
}

// Driver phone/laptop GPS = real bus location
let wl=null;
async function keepAwake(on){try{if(on&&navigator.wakeLock)wl=await navigator.wakeLock.request('screen');else if(wl){await wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ui.gps!=null)keepAwake(true)});
function gps(){if(!navigator.geolocation)return alert('No GPS on this device');
 if(ui.gps!=null){navigator.geolocation.clearWatch(ui.gps);ui.gps=null;keepAwake(false);return render()}
 const rid=ui.route;
 ui.gps=navigator.geolocation.watchPosition(p=>FB.set('bus',rid,{lat:p.coords.latitude,lng:p.coords.longitude,ts:FB.now()}),
  e=>{ui.gps=null;keepAwake(false);alert(e.code===1?'Please allow location for this website in your browser settings, then try again.':'Could not get your location. Try near a window or outside.');render()},{enableHighAccuracy:true,maximumAge:5000});
 keepAwake(true);render()}

// ---------- forms (with separate Pickup & Drop locations)
function openForm(title,fields,fn,ctx){ui.form={title,fields,fn,ctx};render()}
function formV(){
 const f=ui.form;
 return \`<div class="ov"><div class="modal"><h3>\${f.title}</h3>\${f.fields.map((x,i)=>{
  if(x[0]==='SECTION')return \`<div class="sec-title" style="margin-top:14px">\${x[1]}</div>\`;
  return \`<label>\${x[0]}\${x[2]==='select'?\`<select id="f\${i}">\${x[3].map(o=>\`<option value="\${esc(o[0])}" \${o[0]===x[1]?'selected':''}>\${esc(o[1])}</option>\`).join('')}</select>\`:\`<input id="f\${i}" type="\${x[2]||'text'}" placeholder="\${esc(x[4]||'')}" value="\${esc(x[1])}">\`}</label>\`;
 }).join('')}<div class="row" style="margin-top:12px"><button class="ghost" onclick="ui.form=null;render()">Cancel</button><button onclick="submitForm()">Save</button></div></div></div>\`;
}
function submitForm(){
 const f=ui.form,v={};
 f.fields.forEach((x,i)=>{if(x[0]!=='SECTION')v[x[5]||i]=$('#f'+i).value.trim()});
 ui.form=null;H[f.fn](v,f.ctx);
}
const H={
 async stop(v,c){
  if(!v.child)return render();
  try{
   let uid=c.uid||'';
   const lat=parseFloat(v.lat),lng=parseFloat(v.lng);
   if(!isFinite(lat)||!isFinite(lng)||lat<-90||lat>90||lng<-180||lng>180){ui.err='Enter valid Pickup Latitude and Longitude';return render()}
   const dLat=v.dLat!==''?parseFloat(v.dLat):lat;
   const dLng=v.dLng!==''?parseFloat(v.dLng):lng;
   if(!isFinite(dLat)||!isFinite(dLng)||dLat<-90||dLat>90||dLng<-180||dLng>180){ui.err='Enter valid Drop Latitude and Longitude';return render()}
   if(v.pu&&(v.pp||'').length>=6){
    uid=await FB.createUser({role:'parent',name:v.parent,username:v.pu,password:v.pp,routeId:ui.route});
    ui.ok='Login created – username: '+v.pu.toLowerCase()+' · password: '+v.pp;
   }
   const d={
    childName:v.child,parentName:v.parent,phone:v.phone,
    name:v.addr,lat:+lat.toFixed(6),lng:+lng.toFixed(6),
    dropName:v.dAddr||v.addr,dropLat:+dLat.toFixed(6),dropLng:+dLng.toFixed(6),
    parentUid:uid
   };
   if(c.id)await FB.update('stops',c.id,d);
   else await FB.add('stops',{...d,routeId:ui.route,order:Date.now(),done:false});
   ui.err='';
  }catch(e){ui.err=em(e)}
  render();
 },
 async route(v,c){if(!v.rname)return render();try{if(c.id)await FB.update('routes',c.id,{name:v.rname});else ui.route=await FB.add('routes',{name:v.rname,path:'[]'})}catch(e){ui.err=em(e)}render()},
 async driver(v){if(!v.du||v.dp.length<6)return render();try{await FB.createUser({role:'driver',name:v.dname,phone:v.dphone,username:v.du,password:v.dp,routeId:v.droute});ui.ok='Driver created – username: '+v.du.toLowerCase()+' · password: '+v.dp;ui.err=''}catch(e){ui.err=em(e)}render()},
 async driverEdit(v,c){try{await FB.patchUser(c.id,{name:v.dname,phone:v.dphone,routeId:v.droute});ui.ok='Driver updated';ui.err=''}catch(e){ui.err=em(e)}render()},
 async pw(v,c){if(v.npw.length<6){ui.err='Password must be at least 6 characters';return render()}
  try{await FB.setPassword(c.uid,v.npw);ui.err='';ui.ok='Password changed. New password: '+v.npw}catch(e){ui.err='Could not change password. '+em(e)}render()}
};

function openStop(id,x,y){
 const s=id&&S.stops.find(s=>s.id===id);
 const curLat=s?s.y:(y!=null?+y.toFixed(6):28.6139);
 const curLng=s?s.x:(x!=null?+x.toFixed(6):77.2090);
 const curDLat=s?s.dropY:curLat;
 const curDLng=s?s.dropX:curLng;
 const f=[
  ['Child name',s?s.childName:'','text',null,'','child'],
  ['Parent name',s?s.parentName:'','text',null,'','parent'],
  ['Contact number',s?s.phone:'','tel',null,'','phone'],
  ['SECTION','Pickup Location (Morning)'],
  ['Pickup address / landmark',s?s.addr:'','text',null,'e.g. Gate 2, Palm Olympia','addr'],
  ['Pickup Latitude',String(curLat),'text',null,'28.613900','lat'],
  ['Pickup Longitude',String(curLng),'text',null,'77.209000','lng'],
  ['SECTION','Drop Location (Afternoon — leave same or edit)'],
  ['Drop address / landmark',s?s.dropAddr:'','text',null,'Same as pickup if left blank','dAddr'],
  ['Drop Latitude',String(curDLat),'text',null,'28.613900','dLat'],
  ['Drop Longitude',String(curDLng),'text',null,'77.209000','dLng']
 ];
 if(!(s&&s.parentUid)){
  f.push(['SECTION','Parent Login Account']);
  f.push(['Parent username (login)','','text',null,'','pu']);
  f.push(['Parent password (min 6)','','password',null,'','pp']);
 }
 openForm(s?'Edit child stop (Pickup & Drop)':'Add child stop (Pickup & Drop)',f,'stop',{id,uid:s?s.parentUid:''});
}

// ---------- Admin Road Path Controls
async function saveRoutePath(rid,pts){
 const r=S.routes.find(x=>x.id===rid);
 if(r)r.path=pts;
 try{await FB.update('routes',rid,{path:JSON.stringify(pts)})}catch(e){ui.err=em(e)}
 render();
}
function undoRoadPt(){
 const r=S.routes.find(x=>x.id===ui.route);
 if(!r||!r.path.length)return;
 saveRoutePath(r.id,r.path.slice(0,-1));
}
function clearRoadPath(){
 const r=S.routes.find(x=>x.id===ui.route);
 if(!r)return;
 saveRoutePath(r.id,[]);
}
function snapStopsToRoad(){
 // Orders stops automatically along the admin's drawn road path
 const r=S.routes.find(x=>x.id===ui.route);
 if(!r||r.path.length<2){toast('Draw at least 2 road points first');return}
 const st=S.stops.filter(s=>s.routeId===r.id);
 const segPos=pt=>{
  let best=0,bestD=1e9;
  for(let i=0;i<r.path.length-1;i++){
   const a=r.path[i],b=r.path[i+1],dx=b.x-a.x,dy=b.y-a.y,l2=dx*dx+dy*dy;
   const t=l2?Math.max(0,Math.min(1,((pt.x-a.x)*dx+(pt.y-a.y)*dy)/l2)):0;
   const px=a.x+t*dx,py=a.y+t*dy,d=Math.hypot(pt.x-px,pt.y-py);
   if(d<bestD){bestD=d;best=i+t}
  }
  return best;
 };
 st.sort((a,b)=>segPos(a)-segPos(b)).forEach((s,idx)=>{
  s.o=idx+1;
  FB.update('stops',s.id,{order:idx+1});
 });
 toast('All stops aligned to your road sequence!');
 render();
}

async function delStop(id){try{await FB.del('stops',id)}catch(e){ui.err=em(e);render()}}
async function delRoute(id){try{for(const x of S.stops.filter(s=>s.routeId===id))await FB.del('stops',x.id);await FB.del('routes',id);if(ui.route===id)ui.route=null}catch(e){ui.err=em(e)}render()}
async function delUser(id){try{await FB.del('users',id);for(const x of S.stops.filter(s=>s.parentUid===id))await FB.update('stops',x.id,{parentUid:''})}catch(e){ui.err=em(e)}render()}
async function newTrip(){for(const x of S.stops.filter(s=>s.routeId===ui.route))await FB.update('stops',x.id,{done:false})}
async function toggleTrip(){ui.morning=!ui.morning;await newTrip();render()}

// ---------- dates, absences, notifications, in-app road directions
var seen=null;
const todayStr=()=>new Date().toLocaleDateString('en-CA');
const isAbs=(s,d)=>S.absent.some(a=>a.stopId===s.id&&a.date===(d||todayStr()));
const BELL='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),6000)}
function gotNotes(d){S.notes=d;const fresh=seen?d.filter(n=>!n.read&&!seen.has(n.id)):[];seen=new Set(d.map(n=>n.id));
 fresh.forEach(n=>{toast(n.msg);try{if(window.Notification&&Notification.permission==='granted')new Notification('School Bus',{body:n.msg});if(navigator.vibrate)navigator.vibrate(200)}catch(e){}});rr()}
function toggleBell(){ui.bell=!ui.bell;if(ui.bell){if(window.Notification&&Notification.permission==='default')Notification.requestPermission();if(S.notes.some(n=>!n.read))FB.readNotes()}render()}
function bellV(){return \`<div class="wrap" style="padding-bottom:0"><div class="card"><h3>Notifications</h3>\${S.notes.map(n=>\`<div class="note \${n.read?'':'new'}">\${esc(n.msg)}<div class="mut" style="font-size:12px">\${new Date(n.ts).toLocaleString()}</div></div>\`).join('')||'<p class="mut">No notifications yet.</p>'}<p class="mut" style="font-size:13px">Alerts pop up while this page is open. Allow notifications in your browser to get them as phone alerts.</p></div></div>\`}
const RC={},RQ={};var lastRoad=0;
function getRoad(pts,prec){if(pts.length<2)return null;prec=prec||4;
 const k=pts.map(p=>(+p.x).toFixed(prec)+','+(+p.y).toFixed(prec)).join(';');
 if(RC[k])return RC[k];
 if(!RQ[k]&&Date.now()-lastRoad>1200){RQ[k]=1;lastRoad=Date.now();if(Object.keys(RC).length>60)for(const x in RC)delete RC[x];
  fetch('https://router.project-osrm.org/route/v1/driving/'+pts.map(p=>p.x+','+p.y).join(';')+'?overview=full&geometries=geojson&steps=true').then(r=>r.json()).then(j=>{const r=j.routes&&j.routes[0];
   if(r){RC[k]={line:r.geometry.coordinates.map(c=>[c[1],c[0]]),dist:r.distance,dur:r.duration,steps:r.legs.flatMap(l=>l.steps)};if(!ui.form)render()}else RQ[k]=0}).catch(()=>{RQ[k]=0})}
 return null}
const legFor=(bus,nx)=>bus&&nx?getRoad([bus,nx],3):null;
function instr(s){const m=s.maneuver||{},t=m.type,mo=m.modifier||'',d=s.distance>=1000?(s.distance/1000).toFixed(1)+' km':(Math.round(s.distance/10)*10)+' m',road=s.name?' onto '+s.name:'';
 const a=t==='arrive'?'Arrive at the stop':t==='depart'?'Head out'+(s.name?' on '+s.name:''):(t==='roundabout'||t==='rotary')?'Take the roundabout':/left|right/.test(mo)?'Turn '+mo+road:'Continue straight'+(s.name?' on '+s.name:'');return a+' · '+d}
async function absent(ds){try{const s=S.stops.find(x=>x.parentUid===me.id);await FB.absent(s.id,ds);ui.err='';toast('The driver has been told.')}catch(e){ui.err=em(e)}render()}
function absentRange(){const f=$('#af').value,t=$('#at').value||f;if(!f)return;const ds=[];for(let d=new Date(f+'T00:00:00');d<=new Date(t+'T00:00:00')&&ds.length<31;d.setDate(d.getDate()+1))ds.push(d.toLocaleDateString('en-CA'));absent(ds)}
async function unabsent(id,d){try{await FB.unabsent(id,d)}catch(e){ui.err=em(e)}render()}
async function findPlace(){const q=($('#q').value||'').trim();if(!q||!gm)return;try{const j=await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q))).json();if(!j[0]){toast('Place not found');return}const la=+j[0].lat,ln=+j[0].lon;gm.flyTo([la,ln],17);L.popup().setLatLng([la,ln]).setContent(esc(j[0].display_name)+'<br><i>Click the map here</i>').openOn(gm)}catch(e){toast('Search failed')}}
function locate(id){const s=S.stops.find(x=>x.id===id);if(s&&gm){const pt=stopPt(s);gm.flyTo([pt.y,pt.x],17);L.popup().setLatLng([pt.y,pt.x]).setContent('<b>'+esc(s.childName)+'</b><br>Pickup: '+esc(s.addr)+'<br>Drop: '+esc(s.dropAddr)).openOn(gm)}}
const routeOpts=()=>[['','— none —'],...S.routes.map(r=>[r.id,r.name])];
function newDriver(){openForm('New driver login',[['Driver name','','text',null,'','dname'],['Phone number','','tel',null,'','dphone'],['Username','','text',null,'','du'],['Password (min 6)','','password',null,'','dp'],['Route to drive',S.routes[0]?S.routes[0].id:'','select',routeOpts(),'','droute']],'driver',{})}
function editDriver(id){const u=S.users.find(x=>x.id===id);openForm('Driver details',[['Driver name',u.name||'','text',null,'','dname'],['Phone number',u.phone||'','tel',null,'','dphone'],['Route to drive',u.routeId||'','select',routeOpts(),'','droute']],'driverEdit',{id})}
function accountsV(){return \`<div class="card"><div class="row"><h2 class="grow">Accounts</h2><button onclick="newDriver()">New driver</button></div><div class="err">\${esc(ui.err)}</div><div style="color:var(--ok);font-weight:600">\${esc(ui.ok||'')}</div>\${S.users.map(u=>{const r=S.routes.find(x=>x.id===u.routeId);return \`<div class="item"><div class="grow"><b>\${esc(u.name)}</b><div class="mut">\${u.role} · username: \${esc(u.username)}\${u.role==='driver'?' · '+esc(u.phone||'no phone')+' · route: '+esc(r?r.name:'not assigned'):''}</div></div>\${u.role==='driver'?\`<button class="ghost" onclick="editDriver('\${u.id}')">Route / phone</button>\`:''}<button class="ghost" onclick="pwForm('\${u.id}')">Change password</button>\${u.role==='admin'?'':\`<button class="red" onclick="delUser('\${u.id}')">Remove</button>\`}</div>\`}).join('')}</div>\`}

function defPos(r){const l=S.stops.filter(s=>s.routeId===r).sort((a,b)=>a.o-b.o).pop();return {x:l?l.x+0.003:77.209,y:l?l.y:28.6139}}
function mapClick(x,y){
 if(ui.drawMode&&ui.route){
  const r=S.routes.find(z=>z.id===ui.route);
  const next=[...(r?r.path:[]),{x:+x.toFixed(6),y:+y.toFixed(6)}];
  saveRoutePath(ui.route,next);
  return;
 }
 if(ui.moving){
  const id=ui.moving;ui.moving=null;
  if(ui.morning)FB.update('stops',id,{lat:y,lng:x});
  else FB.update('stops',id,{dropLat:y,dropLng:x});
  render();return;
 }
 openStop(null,x,y);
}
function moveStop(id){const s=S.stops.find(x=>x.id===id);if(!s)return;ui.moving=id;ui.drawMode=false;ui.route=s.routeId;ui.tab='stops';render()}
function addParent(rid){ui.route=rid;ui.ok='';const p=defPos(rid);openStop(null,p.x,p.y)}
function pwForm(id){const u=S.users.find(x=>x.id===id);if(u)openForm('New password for '+u.name+' ('+u.username+')',[['New password (min 6)','','password',null,'','npw']],'pw',{uid:id})}
function routesV(){
 if(ui.rdet&&S.routes.some(r=>r.id===ui.rdet)){const r=S.routes.find(x=>x.id===ui.rdet),st=S.stops.filter(s=>s.routeId===r.id).sort((a,b)=>a.o-b.o);
  const rows=st.map(s=>{const u=S.users.find(x=>x.id===s.parentUid);
   return \`<div class="item"><div class="grow"><b>\${esc(s.parentName||'Parent')}</b> <span class="mut">(child: \${esc(s.childName)})</span><div class="mut">Pickup: \${esc(s.addr)} · Drop: \${esc(s.dropAddr)}</div><div class="mut">\${esc(s.phone)} · \${u?'username: '+esc(u.username):'no login yet'}</div></div>\${u?\`<button class="ghost" onclick="pwForm('\${u.id}')">Change password</button>\`:''}<button class="ghost" onclick="moveStop('\${s.id}')">Place on map</button><button class="ghost" onclick="openStop('\${s.id}')">\${u?'Edit':'Edit / add login'}</button><button class="red" onclick="delStop('\${s.id}')">Remove</button></div>\`}).join('');
  return \`<div class="card"><div class="row"><button class="ghost" onclick="ui.rdet=null;ui.err='';ui.ok='';render()">← Routes</button><h2 class="grow">\${esc(r.name)}</h2><button onclick="addParent('\${r.id}')">Add parent</button></div><div class="err">\${esc(ui.err)}</div><div style="color:var(--ok);font-weight:600;margin:6px 0">\${esc(ui.ok||'')}</div>\${rows||'<p class="mut">No parents on this route yet.</p>'}</div>\`}
 return \`<div class="card"><div class="row"><h2 class="grow">Routes</h2><button onclick="openForm('New route',[['Route name','','text',null,'','rname']],'route',{})">New route</button></div>\${S.routes.map(r=>\`<div class="item"><div class="grow"><b>\${esc(r.name)}</b><div class="mut">\${S.stops.filter(s=>s.routeId===r.id).length} stops · \${r.path.length} road waypoints</div></div><button onclick="ui.rdet='\${r.id}';ui.err='';ui.ok='';render()">Open</button><button class="ghost" onclick="openForm('Rename route',[['Route name','\${esc(r.name)}','text',null,'','rname']],'route',{id:'\${r.id}'})">Rename</button><button class="red" onclick="delRoute('\${r.id}')">Delete</button></div>\`).join('')}</div>\`}
function loginV(){if(window.NO_API)return noApiV();if(window.NEEDS_SETUP)return firstRunV();return \`<div class="login"><div class="card lcard"><div class="logo">\${BUS}</div><h1>School Bus</h1><p class="mut">Sign in to see the route and live bus location.</p>
<div class="seg">\${['parent','driver','admin'].map(r=>\`<button class="\${ui.role===r?'on':''}" onclick="ui.role='\${r}';ui.err='';render()">\${cap(r)}</button>\`).join('')}</div>
<label>Username<input id="lu" autocomplete="username"></label><label>Password<input id="lp" type="password" autocomplete="current-password"></label>
<div class="err">\${esc(ui.err)}</div><button style="width:100%" onclick="login()">Log in</button><p class="mut" style="font-size:13px">Accounts are created by the school admin.</p></div></div>\`}
async function login(){if(!window.FB){ui.err='Server is not connected yet';return render()}
 const u=$('#lu').value.trim(),p=$('#lp').value;ui.logging=true;ui.err='';
 try{const uid=await FB.signIn(u,p),x=await FB.user(uid);
  if(!x||x.role!==ui.role){await FB.signOut();ui.err='This is not a '+ui.role+' account. Choose the right button.'}
  else{me=x;ui.tab='stops';ui.route=null;watchAll()}}catch(e){ui.err='Wrong username or password'}
 ui.logging=false;render()}
function logout(){clearInterval(ui.sim);ui.sim=null;if(ui.gps!=null)navigator.geolocation.clearWatch(ui.gps);ui.gps=null;keepAwake(false);unsubs.forEach(f=>f());unsubs=[];me=null;S={routes:[],stops:[],users:[],bus:{}};if(window.FB)FB.signOut();render()}
function firstRunV(){return \`<div class="login"><div class="card lcard"><div class="logo">\${BUS}</div><h1>First-time setup</h1><p class="mut">Create the admin account. You need the SETUP_KEY you saved in Cloudflare.</p><label>Setup key<input id="sk" type="password"></label><label>Admin username<input id="su" value="admin"></label><label>Admin password (min 8)<input id="sp" type="password"></label><div class="err">\${esc(ui.err)}</div><button style="width:100%" onclick="doSetup()">Create admin</button></div></div>\`}
async function doSetup(){ui.err='';try{await FB.setup($('#sk').value,$('#su').value.trim(),$('#sp').value);window.NEEDS_SETUP=false;me=await FB.user();ui.role='admin';ui.tab='stops';ui.route=null;watchAll()}catch(e){ui.err=em(e)}render()}
function noApiV(){return \`<div class="login"><div class="card lcard"><h2>Server not connected</h2><p>The database is not set up yet. Follow the Cloudflare steps (D1 database and the DB binding), then reload.</p></div></div>\`}
function routeSel(){return \`<label>Route<select onchange="ui.route=this.value;ui.drawMode=false;render()">\${S.routes.map(r=>\`<option value="\${r.id}" \${r.id===ui.route?'selected':''}>\${esc(r.name)}</option>\`).join('')}</select></label>\`}

function adminV(){
 if(!ui.route||!S.routes.some(r=>r.id===ui.route))ui.route=S.routes[0]?S.routes[0].id:null;
 const tabs=\`<div class="tabs">\${[['stops','Stops & Road Path'],['routes','Routes'],['accounts','Accounts']].map(t=>\`<button class="\${ui.tab===t[0]?'on':''}" onclick="ui.tab='\${t[0]}';render()">\${t[1]}</button>\`).join('')}</div>\`;
 if(ui.tab==='routes')return tabs+routesV();
 if(ui.tab==='accounts')return tabs+accountsV();
 if(!ui.route)return tabs+'<div class="card">Create a route first (Routes tab).</div>';
 const r=S.routes.find(x=>x.id===ui.route),st=ordered(ui.route);
 const roadBar=\`<div class="sec-box"><div class="sec-title">Admin Bus Road Control (\${r?r.path.length:0} points)</div><div class="row">
  <button class="\${ui.drawMode?'blue':'ghost'}" onclick="ui.drawMode=!ui.drawMode;ui.moving=null;render()">\${ui.drawMode?'Done Drawing Road':'Draw Bus Road on Map'}</button>
  \${r&&r.path.length?\`<button class="ghost" onclick="undoRoadPt()">Undo Point</button><button class="ghost" onclick="clearRoadPath()">Clear Road</button>\`:''}
  \${r&&r.path.length>=2&&st.length>=2?\`<button class="ghost" onclick="snapStopsToRoad()">Align Stops to Road</button>\`:''}
 </div><div class="mut" style="margin-top:4px">\${ui.drawMode?'Click along the exact roads on the map that the bus must follow.':'Click "Draw Bus Road on Map" to lock which road the bus takes.'}</div></div>\`;
 return tabs+\`<div class="main"><div>
  <div class="row" style="margin-bottom:8px"><input id="q" class="grow" placeholder="Search address or landmark on map"><button onclick="findPlace()">Search</button><button class="ghost" onclick="addParent('\${ui.route}')">+ Add by coordinates</button></div>
  \${roadBar}
  \${mapV(st,S.bus[ui.route],r?r.path:[])}
  <p class="mut">\${ui.drawMode?'ROAD MODE ON: Click roads in sequence to draw the blue bus path.':ui.moving?'Click the map to move this stop pin.':'Click map to add a stop (Pickup + Drop), or use Draw Bus Road above.'}</p>
 </div><div class="card">\${routeSel()}<div class="err">\${esc(ui.err)}</div>\${st.map((s,i)=>\`<div class="item"><div class="num" style="background:#2563EB">\${i+1}</div><div class="grow"><b>\${esc(s.childName)}</b><div class="mut">Pickup: \${esc(s.addr)}</div>\${s.hasCustomDrop?\`<div class="mut">Drop: \${esc(s.dropAddr)}</div>\`:''}<div class="mut">\${esc(s.parentName)} · \${esc(s.phone)}</div></div><button class="ghost" onclick="locate('\${s.id}')">Locate</button><button class="ghost" onclick="moveStop('\${s.id}')">Move</button><button class="ghost" onclick="openStop('\${s.id}')">Edit</button><button class="red" onclick="delStop('\${s.id}')">Remove</button></div>\`).join('')||'<p class="mut">No stops yet.</p>'}</div></div>\`;
}

function driverV(){
 if(!ui.route)return '<div class="card hero"><h2>No route assigned yet</h2><p class="mut">Ask the admin to give you a route to drive.</p></div>';
 const st=ordered(ui.route),act=st.filter(s=>!isAbs(s)),nx=act.find(s=>!s.done),r=S.routes.find(x=>x.id===ui.route),bus=S.bus[ui.route];
 const nxPt=nx?stopPt(nx):null,leg=legFor(bus,nxPt);
 const ctl=\`<div class="row" style="margin-bottom:12px"><span class="chip">\${esc(r?r.name:'')}</span><button class="ghost" onclick="toggleTrip()">\${ui.morning?'Morning Pickup':'Afternoon Drop'} (switch)</button><button class="ghost" onclick="newTrip()">New trip</button><button class="\${ui.gps!=null?'ok':''}" onclick="gps()">\${ui.gps!=null?'GPS sharing ON (tap to stop)':'Start GPS (share bus location)'}</button><button class="ghost" onclick="sim()">\${ui.sim?'Stop':'Simulate'}</button></div>\`;
 const nc=nx?\`<div class="card hero" style="margin-bottom:12px"><div class="kicker">NEXT \${ui.morning?'PICKUP':'DROP'} STOP</div><h2>\${esc(nx.childName)}</h2><div>Parent: \${esc(nx.parentName)} · \${esc(nx.phone)}</div><div class="mut">\${esc(nxPt.addr)}</div>\${leg?\`<div class="eta"><b>\${Math.max(1,Math.round(leg.dur/60))} min</b> · \${(leg.dist/1000).toFixed(1)} km away</div><ol class="steps">\${leg.steps.slice(0,4).map(x=>\`<li>\${esc(instr(x))}</li>\`).join('')}</ol>\`:'<div class="mut" style="margin-top:6px">Start GPS to see blue road directions to this stop.</div>'}<div class="row" style="margin-top:10px"><a class="btn ghost" href="tel:\${esc(nx.phone.replace(/\\s/g,''))}">Call parent</a><button class="ok" onclick="mark('\${nx.id}')">Done</button></div></div>\`:'<div class="card hero" style="margin-bottom:12px"><h2>All stops done</h2></div>';
 const list=st.map((s,i)=>{const a=isAbs(s),pt=stopPt(s);return \`<div class="item"><div class="num" style="background:\${a?'#7C3AED':s.done?'#0F766E':s===nx?'#C2410C':'#2563EB'}">\${i+1}</div><div class="grow"><b>\${esc(s.childName)}</b><div class="mut">\${a?'Absent today – do not wait':esc(pt.addr)+' · '+esc(s.phone)}</div></div><span class="chip">\${a?'Absent':s.done?'Done':s===nx?'Next':'Pending'}</span></div>\`}).join('');
 return ctl+\`<div class="main"><div>\${mapV(st,bus,r?r.path:[])}</div><div>\${nc}<div class="card">\${list||'<p class="mut">No stops on this route yet.</p>'}</div></div></div>\`;
}

function mark(id){FB.update('stops',id,{done:true})}
function sim(){if(ui.sim){clearInterval(ui.sim);ui.sim=null;return render()}
 ui.sim=setInterval(()=>{
  const t=ordered(ui.route).find(s=>!s.done&&!isAbs(s));
  if(!t){sim();return}
  const tp=stopPt(t);
  const b=S.bus[ui.route]||{x:tp.x-0.005,y:tp.y-0.005},dx=tp.x-b.x,dy=tp.y-b.y,d=Math.hypot(dx,dy);
  if(d<0.0004){t.done=true;FB.update('stops',t.id,{done:true})}
  else{b.x+=dx/d*0.0003;b.y+=dy/d*0.0003}
  S.bus[ui.route]=b;FB.set('bus',ui.route,{lat:b.y,lng:b.x,ts:FB.now()});render();
 },900);render();
}

function parentV(){
 const s=S.stops.find(x=>x.parentUid===me.id);if(!s)return '<div class="card">No stop assigned yet. Contact the school.</div>';
 const r=S.routes.find(x=>x.id===s.routeId);
 const bus=S.bus[s.routeId],ab=isAbs(s),targetPt=stopPt(s),leg=!ab&&!s.done?legFor(bus,targetPt):null,dr=S.contacts[0];
 const msg=ab?'Marked absent today':s.done?'Picked up / dropped':!bus?'Bus not started yet':leg?\`Bus arrives in about \${Math.max(1,Math.round(leg.dur/60))} min (\${(leg.dist/1000).toFixed(1)} km)\`:\`Bus is \${hav(bus,targetPt).toFixed(1)} km away\`;
 const ups=S.absent.filter(a=>a.stopId===s.id).sort((a,b)=>a.date<b.date?-1:1),tm=new Date(Date.now()+864e5).toLocaleDateString('en-CA');
 return \`<div class="main"><div>\${mapV([s],bus,r?r.path:[])}<p class="mut">Blue line shows the official bus route. <b>P</b> = Pickup location\${s.hasCustomDrop?' · <b>D</b> = Drop location':''}.</p></div><div>
  <div class="card hero" style="margin-bottom:12px">
   <div class="kicker">YOUR CHILD’S ROUTE & STOPS</div>
   <h2>\${esc(s.childName)}</h2>
   <div class="sec-box">
    <div><b>Pickup:</b> \${esc(s.addr)} <span class="mut">(\${s.y.toFixed(5)}, \${s.x.toFixed(5)})</span></div>
    <div style="margin-top:4px"><b>Drop:</b> \${esc(s.dropAddr)} <span class="mut">(\${s.dropY.toFixed(5)}, \${s.dropX.toFixed(5)})</span></div>
   </div>
   <h2 style="color:var(--ok)">\${msg}</h2>
   \${dr?\`<div class="row" style="margin-top:8px"><div class="grow"><b>Driver: \${esc(dr.name||'')}</b><div class="mut">\${esc(dr.phone||'No number added yet')}</div></div>\${dr.phone?\`<a class="btn" href="tel:\${esc(dr.phone.replace(/\\s/g,''))}">Call driver</a>\`:''}</div>\`:''}
  </div>
  <div class="card"><h3>Child not coming?</h3><p class="mut">Mark the date so the driver does not wait for your child.</p><button onclick="absent(['\${tm}'])">Absent tomorrow</button>
   <label>From date<input id="af" type="date" min="\${todayStr()}" value="\${tm}"></label><label>To date (optional, for many days)<input id="at" type="date" min="\${todayStr()}"></label><div class="err">\${esc(ui.err)}</div><button onclick="absentRange()">Mark these dates absent</button>
   \${ups.length?\`<h3 style="margin-top:16px">Upcoming absences</h3>\${ups.map(a=>\`<div class="item"><div class="grow">\${a.date}</div><button class="ghost" onclick="unabsent('\${s.id}','\${a.date}')">Undo</button></div>\`).join('')}\`:''}
  </div>
 </div></div>\`;
}

function render(){const a=$('#app'),keep={};['af','at','q'].forEach(i=>{const e=document.getElementById(i);if(e)keep[i]=e.value});
 if(!me){a.innerHTML=loginV();return}
 const un=S.notes.filter(n=>!n.read).length;
 a.innerHTML=\`<header><div class="brand"><div class="logo">\${BUS}</div><div><div>School Bus</div><div class="sub">\${cap(me.role)} · \${esc(me.name)}</div></div></div><div class="row"><button class="ghost bell" onclick="toggleBell()" aria-label="Notifications">\${BELL}\${un?\`<span class="badge">\${un}</span>\`:''}</button><button class="ghost" onclick="logout()">Log out</button></div></header>\${ui.bell?bellV():''}<div class="wrap">\${me.role==='admin'?adminV():me.role==='driver'?driverV():parentV()}</div>\${ui.form?formV():''}\`;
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
  now:()=>null,readNotes:()=>api('POST','notes/read',{}).then(()=>sync()),absent:(stopId,dates)=>api('POST','absences',{stopId,dates}).then(()=>sync()),unabsent:(id,d)=>api('DELETE','absences/'+id+'/'+d).then(()=>sync()),patchUser:(id,d)=>api('PATCH','users/'+id,d).then(()=>sync()),
  async setup(k,u,p){const r=await api('POST','setup',{key:k,username:u,password:p});tok=r.token;localStorage.setItem(T,tok);return r.uid}};
 api('GET','status').then(s=>{window.NEEDS_SETUP=!!s.needsSetup;if(window.fbReady)window.fbReady()}).catch(()=>{window.NO_API=true;if(window.fbReady)window.fbReady()});
 if(tok)api('GET','me').then(u=>window.fbAuth&&window.fbAuth(u.id)).catch(()=>{tok='';localStorage.removeItem(T)});
})();
</script></body></html>`;
