/* Honeymelo core: state, helpers, icons, theme engine, router */
(function(){
const HM = window.HM = window.HM || {};
const KEY='hm-state-v1';

/* ---------- store (localStorage with memory fallback) ---------- */
const DEF = ()=>({
  user:null, onboarded:false, interests:[],
  theme:{t:0, fx:'comb', pickedAuto:false},
  set:{ayNum:true,hl:true,showTr:true,gapless:true,autoplay:true,fb:true,mono:false,bigvid:false,pip:false,norm:true,datasaver:false,private:false,hideInstr:false,transcripts:true,lang:'English',notif:true,notifNew:true,notifFriends:true},
  saved:[], colls:[], follows:[], recent:[], progress:{},
  friends:{list:[{u:'hannah.honeybun',n:'Hannah'},{u:'nabilah.nectar',n:'Nabilah'},{u:'yusuf.snackattack',n:'Yusuf'},{u:'zubayr.zoomies',n:'Zubayr'},{u:'humayra.hummus',n:'Humayra'},{u:'ikhlas.is.typing',n:'Ikhlas'},{u:'jafar.notthevillain',n:'Jafar'},{u:'hacer.teatime',n:'Hacer'},{u:'nafisa.noodles',n:'Nafisa'},{u:'nimra.naps',n:'Nimra'}],reqs:[{u:'bushra.buzz',n:'Bushra'}],shared:[]},
  quran:{reciter:0,view:'ayahs',size:1,last:{surah:1,ayah:0},marks:[]},
  stats:{total:0,byDay:{}}, mood:null
});
let mem=null;
function load(){
  try{ const r=localStorage.getItem(KEY); if(r){ const o=JSON.parse(r), d=DEF(); deep(d,o); { const fl=d.friends&&d.friends.list; if(fl&&fl.length===2&&fl[0].u==='yusuf.reads'&&fl[1].u==='maryam_k') d.friends.list=DEF().friends.list; } { const f=d.friends, rq=f&&f.reqs; if(rq&&rq.length===1&&rq[0].u==='ibrahim.h'){ f.reqs=[{u:'bushra.buzz',n:'Bushra'}]; f.list=(f.list||[]).filter(x=>x.u!=='bushra.buzz'); } } if(d.theme.t==='auto'&&!d.theme.pickedAuto) d.theme.t=0; return d; } }catch(e){}
  return mem?deep(DEF(),mem):DEF();
}
function deep(d,o){ for(const k in o){ if(o[k]&&typeof o[k]==='object'&&!Array.isArray(o[k])&&d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])) deep(d[k],o[k]); else d[k]=o[k]; } return d; }
const store = HM.store = {
  s:load(),
  reset(){ this.s=DEF(); this.save(); },
  save(){ mem=JSON.parse(JSON.stringify(this.s)); try{ localStorage.setItem(KEY,JSON.stringify(this.s)); }catch(e){} },
  recent(id){ const r=this.s.recent.filter(x=>x!==id); r.unshift(id); this.s.recent=r.slice(0,30); this.save(); },
  addListen(dt){
    if(this.s.set.private) return;
    const d=new Date().toISOString().slice(0,10); this.s.stats.total+=dt; this.s.stats.byDay[d]=(this.s.stats.byDay[d]||0)+dt;
    if(!this._ls||performance.now()-this._ls>8000){ this._ls=performance.now(); this.save(); }
  },
  weekMins(){ let t=0; for(let i=0;i<7;i++){ const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10); t+=this.s.stats.byDay[d]||0; } return Math.round(t/60); },
  streak(){ let n=0; for(let i=0;i<400;i++){ const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10); if((this.s.stats.byDay[d]||0)>=30) n++; else if(i>0) break; else if(i===0) continue; } return n; },
  isSaved(id){ return this.s.saved.indexOf(id)>=0; },
  toggleSave(id){ const i=this.s.saved.indexOf(id); if(i>=0) this.s.saved.splice(i,1); else this.s.saved.unshift(id); this.save(); return i<0; }
};

/* ---------- helpers ---------- */
HM.$ = (s,r)=> (r||document).querySelector(s);
HM.$$ = (s,r)=> Array.from((r||document).querySelectorAll(s));
HM.esc = s=> String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
HM.fmt = s=>{ s=Math.max(0,Math.floor(s)); const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0'); };
HM.mins = s=>{ const m=Math.max(s>0?1:0,Math.round(s/60)); return m>=60?(Math.floor(m/60)+' h '+(m%60?m%60+' min':'')).trim():m+' min'; };
HM.pick = (a,n)=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a.slice(0,n); };

/* ---------- icons ---------- */
const IC={
 home:'<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z"/>',
 browse:'<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
 quran:'<path d="M5 5.500A2.500 2.500 0 017.500 3H19v15H7.500A2.500 2.500 0 005 20.500z"/><path d="M5 20.500A2.500 2.500 0 007.500 23H19v-5"/><path d="M12 7v5M9.500 9.500h5"/>',
 lib:'<rect x="3.500" y="5" width="4.500" height="15" rx="1.500"/><rect x="9.500" y="3" width="4.500" height="17" rx="1.500"/><path d="M16.200 7.500l3.600-.9a1.500 1.500 0 011.800 1.100l2 8.400" transform="translate(-1.500 .5) scale(.9)"/><path d="M5.700 8v.1M5.700 16v.1M11.700 7v.1M11.700 16v.1"/>',
 search:'<circle cx="11" cy="11" r="6.500"/><path d="M20 20l-4.200-4.200"/>',
 play:'<path d="M8 5.500v13a1 1 0 001.500.9l10.500-6.500a1 1 0 000-1.800L9.500 4.600A1 1 0 008 5.500z" fill="currentColor" stroke="none"/>',
 pause:'<rect x="6" y="5" width="4" height="14" rx="1.200" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.200" fill="currentColor" stroke="none"/>',
 next:'<path d="M6 6l9 6-9 6z" fill="currentColor" stroke="none"/><path d="M18 5v14"/>',
 prev:'<path d="M18 6l-9 6 9 6z" fill="currentColor" stroke="none"/><path d="M6 5v14"/>',
 back15:'<path d="M5 12a7 7 0 107-7H8"/><path d="M10 2.500L7.500 5 10 7.500"/><path d="M9.500 14.500v-4l-1.200 1M12.500 14.500h2.200v-1.600h-2.200V11h2.200"/>',
 fwd15:'<path d="M19 12a7 7 0 11-7-7h4"/><path d="M14 2.500L16.500 5 14 7.500"/><path d="M9.500 14.500v-4l-1.200 1M12.500 14.500h2.200v-1.600h-2.200V11h2.200"/>',
 down:'<path d="M6 9l6 6 6-6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 left:'<path d="M15 5l-7 7 7 7"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 check:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',
 heart:'<path d="M12 20s-7-4.400-7-10a4 4 0 017-2.600A4 4 0 0119 10c0 5.600-7 10-7 10z"/>',
 dots:'<circle cx="5" cy="12" r="1.400" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.400" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.400" fill="currentColor" stroke="none"/>',
 clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',
 share:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>',
 queue:'<path d="M4 7h12M4 12h12M4 17h7M18 14v6M15 17h6"/>',
 user:'<circle cx="12" cy="8.500" r="3.800"/><path d="M4.500 20c.9-3.600 3.800-5.500 7.500-5.500s6.600 1.900 7.500 5.500"/>',
 users:'<circle cx="9" cy="9" r="3.200"/><path d="M3 19c.7-3 3-4.500 6-4.500s5.300 1.500 6 4.500M16 6.200a3 3 0 010 5.600M18 14.800c1.800.6 3 2 3.400 4.200"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M5.600 18.400l1.800-1.800M16.600 7.400l1.800-1.800"/>',
 mood:'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14c.9 1.300 2 2 3.500 2s2.600-.7 3.500-2M9 9.500v.1M15 9.500v.1"/>',
 spark:'<path d="M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800zM19 16l.7 1.800L21.500 18.500l-1.800.7L19 21l-.7-1.800-1.800-.7 1.800-.7z"/>',
 loop:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 01-3 3H4"/>',
 loop1:'<path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 013-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 01-3 3H4"/><path d="M11 10.500l1.200-.8v4.600"/>',
 shuffle:'<path d="M3 7h3c4 0 5 10 9 10h5M3 17h3c1.500 0 2.600-1.300 3.500-2.800M13.500 9.200C14.500 8 15.500 7 17 7h3M17.500 4l3 3-3 3M17.500 14l3 3-3 3"/>',
 moon:'<path d="M20 14.500A8 8 0 019.500 4a8 8 0 1010.500 10.500z"/>',
 text:'<path d="M4 18L9 6l5 12M5.800 14h6.400M16 18l3-7 3 7M16.800 16h4.400"/>',
 book:'<path d="M5 5.500A2.500 2.500 0 017.500 3H19v15H7.500A2.500 2.500 0 005 20.500z"/><path d="M5 20.500A2.500 2.500 0 007.500 23H19"/>',
 page:'<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 8h7M8.500 12h7M8.500 16h4"/>',
 headphones:'<path d="M4 15v-3a8 8 0 0116 0v3"/><rect x="3" y="14" width="4.500" height="6.500" rx="1.800"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="1.800"/>',
 trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
 bell:'<path d="M6 17V11a6 6 0 0112 0v6l1.500 2h-15zM10 21h4"/>',
 shield:'<path d="M12 3l7 3v6c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z"/>',
 phone:'<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>',
 chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
 out:'<path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4M10 8l-4 4 4 4M6 12h11"/>',
 lock:'<rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 018 0v2.500"/>',
 palette:'<path d="M12 3a9 9 0 100 18c1.200 0 1.800-.8 1.800-1.700 0-1.300-1-1.600-1-2.800 0-1 .8-1.700 1.800-1.700H17a4 4 0 004-4c0-4.200-4-7.800-9-7.800z"/>',
 sliders:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>',
 hold:'<path d="M9 11V6a1.800 1.800 0 013.600 0v5M12.600 10.500a1.800 1.800 0 013.600 0V12M16.200 11.500a1.800 1.800 0 013.600 0V15a6 6 0 01-6 6h-1.500a5 5 0 01-4-2L4 14a1.800 1.800 0 012.800-2L9 14"/>'
};
HM.ic=(n,c)=>'<svg class="i '+(c||'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(IC[n]||'')+'</svg>';
HM.IC=IC;
/* original hexagon logo, currentColor */
HM.logo=(animated,paused)=>'<svg class="logo'+(animated&&!paused?' pulse':'')+'" viewBox="-88 -82 176 164" fill="none" aria-hidden="true" style="width:100%;height:100%"><path d="M74.44 -15.00 A30 30 0 0 1 74.44 15.00 L50.21 56.97 A30 30 0 0 1 24.23 71.97 L-24.23 71.97 A30 30 0 0 1 -50.21 56.97 L-74.44 15.00 A30 30 0 0 1 -74.44 -15.00 L-50.21 -56.97 A30 30 0 0 1 -24.23 -71.97 L24.23 -71.97 A30 30 0 0 1 50.21 -56.97 Z" stroke="currentColor" stroke-width="11" stroke-linejoin="round"/><g fill="currentColor"><rect class="bb" x="-14.5" y="-50.25" width="29" height="14.5" rx="7.25"/><rect class="bb" x="-27.5" y="-28.75" width="55" height="14.5" rx="7.25"/><rect class="bb" x="-46" y="-7.25" width="92" height="14.5" rx="7.25"/><rect class="bb" x="-27.5" y="14.25" width="55" height="14.5" rx="7.25"/><rect class="bb" x="-14.5" y="35.75" width="29" height="14.5" rx="7.25"/></g></svg>';

/* ---------- artwork (solid colours, no gradients) ---------- */
HM.art=(t,size,radius)=>{
  { const sh=HM.showOf&&HM.showOf(t); if(sh&&!t.img) return HM.cover(sh,size,radius); }
  const r=radius==null?15:radius, col='var(--t'+((t.tier||1))+'a)';
  const inner = t.kind==='quran'&&size>=44 ? '<div class="ar" style="font-size:'+Math.round(size*.34)+'px;line-height:1;font-weight:700;color:#fff">'+HM.esc(t.ar||'')+'</div>':'';
  return '<div class="art" style="width:'+size+'px;height:'+size+'px;border-radius:'+r+'px;background:'+col+';box-shadow:inset 0 0 0 1px var(--line);display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden;position:relative">'+(HM.showImg?HM.showImg(t):'')+inner+'</div>';
};

/* ---------- theme engine ---------- */
function combSvg(rgb){
  const r=20,hw=r*Math.sqrt(3)/2;
  const hex=(cx,cy)=>'M'+cx+' '+(cy-r)+'L'+(cx+hw)+' '+(cy-r/2)+'L'+(cx+hw)+' '+(cy+r/2)+'L'+cx+' '+(cy+r)+'L'+(cx-hw)+' '+(cy+r/2)+'L'+(cx-hw)+' '+(cy-r/2)+'Z';
  const d=hex(hw,r)+hex(0,r*2.5)+hex(hw*2,r*2.5);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+(hw*2)+'" height="'+(r*3)+'"><path d="'+d+'" fill="none" stroke="rgb('+rgb+')" stroke-opacity="0.36" stroke-width="1.2"/></svg>';
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg).replace(/\(/g,'%28').replace(/\)/g,'%29')+'")';
}
HM.autoIndex=()=>{ const h=new Date().getHours(); return h>=5&&h<11?5:h<17?0:h<21?3:1; };
HM.themeIndex=()=>{ const t=store.s.theme.t; return t==='auto'?HM.autoIndex():t; };
HM.applyTheme=(root,idx,fx,force)=>{
  const th=HM_THEMES[idx]||HM_THEMES[0], el=root||document.getElementById('app');
  for(const k in th.v) el.style.setProperty('--'+k,th.v[k]);
  if(force===undefined||force==='comb') el.style.setProperty('--comb-img',combSvg(th.v['pat-rgb']));
  document.body.classList.toggle('plain',fx==='plain');
  const m=document.querySelector('meta[name=theme-color]'); if(m) m.content='#000000';
};
HM.refreshTheme=(onboarding)=>{
  const s=store.s;
  HM.applyTheme(null, onboarding?0:HM.themeIndex(), s.theme.fx);
};

/* ---------- ui: toast, sheet, drawer ---------- */
const ui = HM.ui = {
  toast(msg){ const t=HM.$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(ui._tt); ui._tt=setTimeout(()=>t.classList.remove('on'),2200); },
  sheet(html){ HM.$('#sheet').innerHTML='<div class="grab"></div>'+html; HM.$('#sheet').classList.add('on'); HM.$('#scrim').classList.add('on'); HM.$('#sheet').scrollTop=0; },
  closeSheet(){ HM.$('#sheet').classList.remove('on'); if(!HM.$('#drawer').classList.contains('on')) HM.$('#scrim').classList.remove('on'); },
  drawer(open){ HM.$('#drawer').classList.toggle('on',open); HM.$('#scrim').classList.toggle('on',open||HM.$('#sheet').classList.contains('on')); },
  closeAll(){ HM.$('#sheet').classList.remove('on'); HM.$('#drawer').classList.remove('on'); HM.$('#scrim').classList.remove('on'); }
};

/* ---------- router (in-memory stack) ---------- */
const R = HM.R = { stack:[], tab:'home', scr:{} };
HM.screens = {};
HM.TABS=['home','browse','lib'];
R.render=function(keepScroll){
  const top=R.stack[R.stack.length-1]; if(!top) return;
  const el=HM.$('#screen'), sc=keepScroll?el.scrollTop:(R.scr[top.key]||0);
  const def=HM.screens[top.name]; const o=def(top.p||{})||{};
  const html=typeof o==='string'?o:o.html;
  const hasMini=!!HM.player.track&&!o.nomini; R.nomini=!!o.nomini; R.nodock=!!o.nodock;
  el.className=(o.nodock?'nodock ':'')+(hasMini?'hasmini ':'')+(o.full?'full':'');
  el.innerHTML=html;
  HM.$('#dock').classList.toggle('hide',!!o.nodock);
  const mini=HM.$('#mini'); mini.classList.toggle('hide',!hasMini); mini.classList.toggle('lowmini',!!o.nodock);
  HM.$$('#dock button').forEach(b=>b.classList.toggle('on',b.dataset.p===R.tab));
  el.scrollTop=sc;
  if(o.after) o.after(el);
  HM.syncMini&&HM.syncMini();
  document.body.dataset.screen=top.name;
};
R.go=function(name,p){
  const top=R.stack[R.stack.length-1]; if(top) R.scr[top.key]=HM.$('#screen').scrollTop;
  R.stack.push({name,p:p||{},key:name+'|'+JSON.stringify(p||{})+'|'+R.stack.length}); R.render(false); HM.$('#screen').scrollTop=0;
};
R.back=function(){ if(R.stack.length>1){ R.stack.pop(); R.render(false); } };
R.reset=function(name,p,tab){ R.stack=[{name,p:p||{},key:name+'|'+Date.now()}]; if(tab) R.tab=tab; R.render(false); HM.$('#screen').scrollTop=0; };
R.setTab=function(t){
  const map={home:'discover',browse:'browse',lib:'library'};
  if(R.tab===t&&R.stack.length===1){ HM.$('#screen').scrollTo({top:0,behavior:'smooth'}); return; }
  R.tab=t; R.reset(map[t],{},t);
};
})();
