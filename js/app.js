/* Honeymelo app: actions, events, live updates, boot */
(function(){
const HM=window.HM, R=HM.R, P=HM.player, st=()=>HM.store.s, T=HM.tracks, $=HM.$;
const ONB=new Set(['splash','welcome','signup','interests']);
const NOREDRAW=new Set(['signup','account','search','mood','mix','mixResult','friends','addFriend','reciters','splash']);

/* onboarding is always orange, the rest follows the chosen theme */
const baseRender=R.render;
R.render=function(k){ const top=R.stack[R.stack.length-1]; HM.refreshTheme(!!top&&ONB.has(top.name)); baseRender.call(R,k); };

const top=()=>R.stack[R.stack.length-1]||{};
const npOpen=()=>$('#np').classList.contains('on');
const kb=()=>{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); };
const toast=m=>HM.ui.toast(m);
const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9._]/g,'');
const sheetOpen=()=>$('#sheet').classList.contains('on');
function keepRender(){ /* re-render the current screen, keeping nested scroll positions */
  const m=$('.mushaf-ar'), ms=m?m.scrollTop:0; R.render(true); const m2=$('.mushaf-ar'); if(m2&&m) m2.scrollTop=ms;
}
function refresh(){ if(npOpen()) HM.renderNP(); if(!NOREDRAW.has(top().name)) keepRender(); }
function openNP(){ if(!P.track) return; HM.renderNP(); $('#np').classList.add('on'); }
function closeNP(){ $('#np').classList.remove('on'); }
function textRefresh(){ if(sheetOpen()&&$('#tsPrev')) HM.sheets.text(); if(npOpen()) HM.renderNP(); if(!NOREDRAW.has(top().name)) keepRender(); }

/* ---------- actions ---------- */
const A=HM.act={
  noop(){},
  soon(){ toast('Coming soon'); },
  plus(){ toast('Honeymelo Plus is not available yet'); },
  dl(){ toast('Downloads are not available yet'); },
  back(){ R.back(); },
  go(el){ const d=Object.assign({},el.dataset); const s=d.s; if(s==='addFriend') HM.addQ=''; if(s==='friends') HM.friendQ=''; delete d.a; delete d.s; delete d.close; R.go(s,d); },
  tab(el){ closeNP(); R.setTab(el.dataset.s); },
  drawer(){ HM.renderDrawer(); HM.ui.drawer(true); },
  drawerClose(){ HM.ui.drawer(false); },
  drawerGo(el){ HM.ui.closeAll(); R.go(el.dataset.s,{}); },
  closeAll(){ HM.ui.closeAll(); },
  closeSheet(){ HM.ui.closeSheet(); },
  skipSplash(){ HM.finishSplash(); },

  /* onboarding */
  obNext(){ R.go('signup'); },
  showPass(el){ const i=$('#su-pass'); if(!i) return; const show=i.type==='password'; i.type=show?'text':'password'; el.textContent=show?'Hide':'Show'; },
  signup(){
    const n=$('#su-name').value.trim(), e=$('#su-email').value.trim(), pw=$('#su-pass').value, err=$('#su-err');
    if(!n){ err.textContent='Please add your name.'; return; }
    if(!/^\S+@\S+\.\S+$/.test(e)){ err.textContent='Please add a valid email address.'; return; }
    if(pw.length<8){ err.textContent='Your password needs at least 8 characters.'; return; }
    if(!$('#su-terms').checked){ err.textContent='Please agree to the Terms and Privacy Policy.'; return; }
    const u=slug(n.split(' ')[0])||slug(e.split('@')[0])||'listener';
    st().user={name:n,u:u.length<3?u+'123':u,email:e}; HM.store.save(); R.go('interests');
  },
  interest(el){ const v=el.dataset.v, a=st().interests, i=a.indexOf(v); if(i>=0) a.splice(i,1); else a.push(v); HM.store.save(); R.render(true); },
  finishOb(el){ if(!st().user) st().user={name:'Friend',u:'friend'}; st().onboarded=true; HM.store.save(); R.reset('discover',{},'home'); },

  /* playing lists */
  playList(el){ const ids=HM.lists[el.dataset.k]; if(!ids) return; P.setQueue(ids,+el.dataset.i,true); },
  playAll(el){ const ids=HM.lists[el.dataset.k]; if(!ids||!ids.length) return; if(el.dataset.shuffle){ P.shuffle=true; P.setQueue(ids,Math.floor(Math.random()*ids.length),true); } else P.setQueue(ids,0,true); },
  openCont(el){ const id=el.dataset.id; if(id&&id.indexOf('q:')===0) R.go('surah',{n:id.slice(2)}); else if(T[id]&&T[id].show) R.go('show',{id:T[id].show}); },
  playShow(el){ const ids=Object.keys(T).filter(id=>T[id].show===el.dataset.id); if(ids.length){ P.setQueue(ids,0,true); toast('Playing the first episode'); } },
  save(el){ const on=HM.store.toggleSave(el.dataset.id); toast(on?'Saved to your library':'Removed from saved'); refresh(); },
  trackMenu(el){ HM.sheets.track(el.dataset.id); },
  playNext(el){ const id=el.dataset.id; if(!P.queue.length){ P.setQueue([id],0,true); return; } P.queue.splice(P.i+1,0,id); toast('Will play next'); },
  addQueue(el){ const id=el.dataset.id; if(!P.queue.length){ P.setQueue([id],0,true); return; } P.queue.push(id); toast('Added to queue'); },
  toColl(el){ if(!st().colls.length) HM.sheets.newColl([el.dataset.id]); else HM.sheets.toColl(el.dataset.id); },
  newCollWith(el){ HM.sheets.newColl([el.dataset.id]); },
  addToColl(el){ const c=st().colls.find(x=>x.id===el.dataset.cid); if(c&&c.ids.indexOf(el.dataset.id)<0) c.ids.push(el.dataset.id); HM.store.save(); HM.ui.closeSheet(); toast('Added to '+(c?c.t:'collection')); refresh(); },
  newColl(){ HM.sheets.newColl([]); },
  makeColl(){ const n=$('#cname').value.trim(); if(!n){ $('#cname').focus(); return; } st().colls.unshift({id:'u'+Date.now(),t:n,ids:(HM.pendingIds||[]).slice()}); HM.store.save(); HM.ui.closeSheet(); toast('Created \u201c'+n+'\u201d'); refresh(); },
  delColl(el){ const i=st().colls.findIndex(x=>x.id===el.dataset.id); if(i>=0) st().colls.splice(i,1); HM.store.save(); R.back(); toast('Collection deleted'); },
  create(){ HM.sheets.create(); },
  libTab(el){ HM.libTab=el.dataset.v; R.render(true); },
  showTab(el){ top().p.tab=el.dataset.v; R.render(true); },
  follow(el){ const a=st().follows, i=a.indexOf(el.dataset.id); if(i>=0) a.splice(i,1); else a.push(el.dataset.id); HM.store.save(); toast(i>=0?'Unfollowed':'Following'); R.render(true); },
  browseTo(el){ const id=el.dataset.id; if(id==='quran') return R.go('quranHome'); R.go('category',{id}); },
  kids(){ R.go('collection',{id:'kids'}); },

  /* search */
  searchScope(el){ HM.scope=el.dataset.v; if(top().name==='search'){ $('#scopes').innerHTML=HM.scopeBtns(); $('#results').innerHTML=HM.searchResults($('#q').value); } else R.go('search'); },
  sq(el){ const i=$('#q'); if(!i) return; i.value=el.dataset.v; $('#results').innerHTML=HM.searchResults(i.value); remember(i.value); },
  sq2(el){ HM.pendingQ=el.dataset.v; R.go('search'); },

  /* mood and mix */
  mood(el){ if(top().name==='moodResult'){ top().p.k=el.dataset.k; R.render(false); $('#screen').scrollTop=0; } else R.go('moodResult',{k:el.dataset.k}); },
  moodPick(el){ HM.moodSel=el.dataset.k; R.render(true); },
  moodMix(el){ const m=HM.MOODS.find(x=>x.k===el.dataset.k)||HM.MOODS[2], ms=HM.mixState; ms.idea='calm'; ms.txt='Something gentle for when I feel '+m.t.toLowerCase(); ms.len=1; ms.inc={quran:true,talk:true,nasheed:true,lofi:true}; HM.buildMix(); R.go('mixResult'); },
  quickMix(el){ const k=el.dataset.v, i=HM.MIXIDEAS.find(x=>x[1]===k)||HM.MIXIDEAS[0], ms=HM.mixState; ms.idea=i[1]; ms.txt=i[2]; ms.len=i[3]; HM.buildMix(); R.go('mixResult'); },
  mixIdea(el){ const i=HM.MIXIDEAS.find(x=>x[1]===el.dataset.v); if(!i) return; const ms=HM.mixState; ms.idea=i[1]; ms.txt=i[2]; ms.len=i[3]; R.render(true); },
  mixLen(el){ HM.mixState.len=+el.dataset.v; R.render(true); },
  mixInc(el){ const m=HM.mixState, k=el.dataset.v; m.inc[k]=!m.inc[k]; if(!Object.values(m.inc).some(Boolean)) m.inc[k]=true; R.render(true); },
  mixBuild(){ const ids=HM.buildMix(); if(top().name==='mixResult'){ R.render(true); $('#screen').scrollTop=0; } else R.go('mixResult'); if(!ids.length) toast('Try including more types'); },
  mixDrop(el){ const mx=HM.mixLast; if(!mx) return; mx.ids=mx.ids.filter(id=>id!==el.dataset.id); R.render(true); },
  mixTweak(el){ tweak(el.dataset.v); },
  mixAsk(){ const i=$('#mixtweak'), t=(i.value||'').toLowerCase().trim(); if(!t){ toast('Tell me what to change'); return; }
    const ks=[]; if(/short|less|quick|smaller/.test(t)) ks.push('short'); if(/long|more time|bigger/.test(t)) ks.push('long'); if(/talk|podcast|lecture|reminder/.test(t)) ks.push('talk'); if(/quran|qur.an|recit/.test(t)) ks.push('quran'); if(/nasheed/.test(t)) ks.push('nasheed'); if(/lofi|study|focus|instrumental/.test(t)) ks.push('lofi');
    if(!ks.length){ toast('Try \u201cshorter\u201d, \u201cadd a talk\u201d or \u201cmore nasheeds\u201d'); return; } ks.forEach(k=>tweak(k,true)); i.value=''; rebuild(); },
  saveMix(){ const mx=HM.mixLast; if(!mx||!mx.ids.length) return; if(mx.key&&st().colls.some(c=>c.mixKey===mx.key)){ toast('Already in your library'); return; } mx.key='k'+Date.now(); st().colls.unshift({id:'u'+Date.now(),t:mx.title+' mix',ids:mx.ids.slice(),mixKey:mx.key}); HM.store.save(); toast('Saved as a collection in your library'); R.render(true); },

  /* Qur'an */
  qhTab(el){ HM.qhTab=+el.dataset.v; R.render(true); },
  recFilter(el){ HM.recFilter=el.dataset.v; R.render(true); },
  reciter(el){ st().quran.reciter=+el.dataset.i; HM.store.save(); toast('Reciter chosen'); if(top().name==='reciters') R.back(); else if(top().name==='search') {} else refresh(); },
  resumeQuran(){ const l=st().quran.last||{surah:1,ayah:0}; P.playAyah(l.ayah||0,l.surah||1); openNP(); },
  qview(el){ const v=el.dataset.v, t=top(); if(v==='listen'){ const id='q:'+t.p.n; if(!P.track||P.track.id!==id) P.setQueue([id],0,true); HM.npMode='listen'; openNP(); return; } st().quran.view=v; HM.store.save(); t.p.page=null; R.render(false); $('#screen').scrollTop=0; },
  qBack(){ R.back(); },
  npView(el){ const v=el.dataset.v; if(v==='pages'){ const t=P.track; closeNP(); if(t&&t.kind==='quran'){ st().quran.view='pages'; HM.store.save(); if(top().name==='surah'&&String(top().p.n)===String(t.surah)){ top().p.page=null; R.render(false); } else R.go('surah',{n:t.surah}); } return; } HM.npMode=v; HM.renderNP(); },
  playSurah(el){ const n=+el.dataset.n, id='q:'+n; if(P.track&&P.track.id===id){ P.toggle(); } else P.setQueue([id],0,true); HM.npMode='ayahs'; openNP(); },
  playAyah(el){ if(HM._held) return; const n=+el.dataset.n, ay=+el.dataset.ay; if(P.track&&P.track.id==='q:'+n&&P.holdAyah!=null&&P.holdAyah!==ay) P.holdAyah=null; P.playAyah(ay,n); },
  playAyahNP(el){ P.holdAyah=null; P.playAyah(+el.dataset.ay,+el.dataset.n); HM.npMode='ayahs'; openNP(); },
  mark(el){ const s=+el.dataset.n, a=+el.dataset.ay, m=st().quran.marks, i=m.findIndex(x=>x.s===s&&x.a===a); if(i>=0) m.splice(i,1); else m.unshift({s,a}); HM.store.save(); toast(i>=0?'Bookmark removed':'Ayah bookmarked'); refresh(); },
  shareAyah(el){ const s=HM.surah(+el.dataset.n), a=s.v[+el.dataset.ay]; const txt=a[0]+'\n'+a[1]+'\n\u2014 Surah '+s.tl+' ('+s.n+':'+(+el.dataset.ay+1)+')'; copy(txt,'Ayah copied'); },
  pagePlay(el){ const n=+el.dataset.n, id='q:'+n; if(P.track&&P.track.id===id){ P.toggle(); return; } const s=HM.surah(n), pg=HM.pagesOf(s,st().quran.size), p=top().p, r=pg[Math.min(pg.length-1,p.page||0)]; P.playAyah(r?r[0]:0,n); },
  pg(el){ const t=top(), s=HM.surah(+t.p.n), len=HM.pagesOf(s,st().quran.size).length; t.p.page=Math.max(0,Math.min(len-1,(t.p.page||0)+(+el.dataset.d))); R.render(false); },
  textSheet(){ HM.sheets.text(); },
  tsz(el){ st().quran.size=+el.dataset.v; HM.store.save(); const t=top(); if(t.p&&t.name==='surah') t.p.page=null; textRefresh(); },
  tszd(el){ const z=Math.max(0,Math.min(4,st().quran.size+(+el.dataset.d))); if(z===st().quran.size) return; st().quran.size=z; HM.store.save(); const t=top(); if(t.p&&t.name==='surah') t.p.page=null; textRefresh(); },
  arStyle(el){ if(el.dataset.v!=='Uthmani') toast('Only the Uthmani style is available for now'); },

  /* now playing */
  openNP, closeNP,
  npReciter(){ closeNP(); R.go('reciters'); },
  prevAyah(){ const t=P.track; if(!t||t.kind!=='quran') return; const s=HM.surah(t.surah), ay=P.ayah, back=P.pos-s.cum[ay]>2?ay:ay-1; P.holdAyah=null; P.seek(s.cum[Math.max(0,back)]); },
  nextAyah(){ const t=P.track; if(!t||t.kind!=='quran') return; const s=HM.surah(t.surah), ay=P.ayah; P.holdAyah=null; if(ay+1<s.v.length) P.seek(s.cum[ay+1]); else P.next(false); },
  repeatSurah(){ P.repeat=P.repeat==='one'?'off':'one'; toast(P.repeat==='one'?'Repeating this surah':'Repeat off'); P.emit('state'); },
  transcript(){ const t=P.track; if(!t) return; if(st().set.transcripts===false){ toast('Transcripts are off in Content and display'); return; } const x=HM.TRANSCRIPTS&&HM.TRANSCRIPTS[t.title]; if(!x){ toast('No transcript for this audio yet'); return; }
    HM.ui.sheet('<div style="display:flex;gap:14px;align-items:center;margin-bottom:6px">'+HM.art(t,56,14)+'<div style="min-width:0"><div style="font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--acc-txt)">TRANSCRIPT</div><div style="font-size:18px;font-weight:700;line-height:23px">'+HM.esc(t.title)+'</div></div></div><div style="margin-top:14px;display:flex;flex-direction:column;gap:14px;font-size:17px;line-height:27px;color:var(--ink)">'+x.map(p=>'<p style="margin:0">'+HM.esc(p)+'</p>').join('')+'</div>'); },
  toggle(){ if(!P.track) return; P.toggle(); },
  skip(el){ P.skip(+el.dataset.d); },
  next(){ P.next(false); },
  prev(){ P.prev(); },
  shuffle(){ P.shuffle=!P.shuffle; toast(P.shuffle?'Shuffle on':'Shuffle off'); P.emit('state'); },
  repeat(){ P.repeat=P.repeat==='off'?'all':P.repeat==='all'?'one':'off'; toast('Repeat '+(P.repeat==='off'?'off':P.repeat==='all'?'all':'this track')); P.emit('state'); },
  speedSheet(){ HM.sheets.speed(); },
  sleepSheet(){ HM.sheets.sleep(); },
  queueSheet(){ HM.sheets.queue(); },
  rate(el){ P.setRate(+el.dataset.v); HM.ui.closeSheet(); },
  sleep(el){ const v=el.dataset.v; P.setSleep(v==='end'?'end':+v||null); HM.ui.closeSheet(); toast(v==='0'?'Sleep timer off':'Sleep timer set'); P.emit('state'); },
  jump(el){ P.jump(+el.dataset.i); HM.ui.closeSheet(); },

  /* sharing */
  shareSheet(el){ const id=el.dataset.id||(P.track&&P.track.id); if(id) HM.sheets.share(id); },
  shareToFriend(el){ const id=(P.track&&P.track.id)||st().recent.find(x=>T[x])||'q:18'; HM.sheets.share(id,+el.dataset.i); },
  shareToggle(el){ const i=+el.dataset.i, a=HM.shareSel, k=a.indexOf(i); if(k>=0) a.splice(k,1); else a.push(i); HM.shareRefresh(); },
  shareSend(){ const l=st().friends.list, names=HM.shareSel.map(i=>l[i]).filter(Boolean); if(!names.length) return; const note=($('#snote')||{}).value||''; names.forEach(f=>st().friends.shared.unshift({id:HM.shareId,to:f.u,note})); HM.store.save(); HM.ui.closeSheet(); toast('Shared with '+names.map(f=>f.n).join(', ')+' (preview only)'); },
  shareCopy(){ const t=T[HM.shareId]||{}; copy((t.title||'Honeymelo')+' on Honeymelo','Link text copied'); },
  shareMore(){ const t=T[HM.shareId]||{}; if(navigator.share) navigator.share({title:t.title||'Honeymelo',text:(t.title||'')+' on Honeymelo'}).catch(()=>{}); else toast('Sharing to other apps is not available here'); },
  shareSave(){ if(HM.shareId&&!HM.store.isSaved(HM.shareId)) HM.store.toggleSave(HM.shareId); toast('Saved for later'); },

  /* account, settings, friends */
  editProfile(){ R.go('account'); },
  copyProfile(){ copy('@'+(st().user?st().user.u:'you')+' on Honeymelo','Profile name copied'); },
  saveAccount(){ const n=$('#e-name').value.trim(), u=slug($('#e-user').value); if(!n||u.length<3){ toast('Add a name and a username of 3 or more characters'); return; } st().user=Object.assign({},st().user,{name:n,u}); HM.store.save(); R.back(); toast('Saved'); },
  tog(el){ const k=el.dataset.k; st().set[k]=!st().set[k]; HM.store.save(); if(k==='hideInstr') toast(st().set[k]?'Instrumental audio hidden in lists':'Instrumental audio shown'); if(k==='private') toast(st().set[k]?'Private listening on':'Private listening off'); if(sheetOpen()&&$('#tsPrev')){ HM.sheets.text(); } if(npOpen()) HM.renderNP(); if(!NOREDRAW.has(top().name)||top().name==='account') keepRender(); },
  setTheme(el){ const v=el.dataset.v; st().theme.t=v==='auto'?'auto':+v; if(v==='auto') st().theme.pickedAuto=true; HM.store.save(); R.render(true); },
  setFx(el){ st().theme.fx=el.dataset.v; HM.store.save(); R.render(true); },
  themeGo(){ R.go('theme'); },
  langSheet(){ HM.sheets.lang(); },
  lang(el){ st().set.lang=el.dataset.v; HM.store.save(); HM.ui.closeSheet(); R.render(true); },
  addFriend(el){ const u=slug(el.dataset.u); if(u.length<3) return; const f=st().friends; f.sent=f.sent||[]; if(f.sent.indexOf(u)<0) f.sent.push(u); HM.store.save(); toast('Request sent to @'+u+' (preview only)'); R.render(true); },
  copyInvite(){ copy('honeymelo.app/add/'+(st().user?st().user.u:'you'),'Invite link copied'); },
  shareInvite(){ if(navigator.share) navigator.share({title:'Honeymelo',text:'Add me on Honeymelo'}).catch(()=>{}); else copy('honeymelo.app/add/'+(st().user?st().user.u:'you'),'Invite link copied'); },
  acceptFriend(el){ const f=st().friends, r=f.reqs.splice(+el.dataset.i,1)[0]; if(r) f.list.push(r); HM.store.save(); R.render(true); },
  declineFriend(el){ st().friends.reqs.splice(+el.dataset.i,1); HM.store.save(); R.render(true); },
  removeFriend(el){ st().friends.list.splice(+el.dataset.i,1); HM.store.save(); R.render(true); },
  logout(){ HM.sheets.logout(); },
  logoutGo(){ P.pause(); P.stopOutputs(); P.queue=[]; P.i=-1; HM.store.reset(); HM.ui.closeAll(); closeNP(); HM.libTab='colls'; $('#mini').classList.add('hide'); R.reset('welcome',{},'home'); }
};

function copy(txt,msg){ try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(()=>toast(msg),()=>toast('Could not copy here')); return; } }catch(e){} toast('Could not copy here'); }
function remember(q){ q=(q||'').trim(); if(q.length<2) return; const a=(st().rq||[]).filter(x=>x!==q); a.unshift(q); st().rq=a.slice(0,6); HM.store.save(); }
function tweak(k,quiet){ const m=HM.mixState; if(k==='short') m.len=Math.max(0,m.len-1); else if(k==='long') m.len=Math.min(3,m.len+1); else { m.inc[k]=true; } if(!quiet) rebuild(); }
function rebuild(){ const ids=HM.buildMix(); R.render(true); if(!ids.length) toast('Try including more types'); else toast('Mix updated'); }

/* ---------- delegation ---------- */
document.addEventListener('click',e=>{
  const sk=e.target.closest('[data-seek]');
  if(sk&&!e.target.closest('[data-a]')&&P.track&&P.track.kind!=='lofi'){ const r=sk.getBoundingClientRect(), f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)); P.seek(f*P.dur); HM.npSync(); return; }
  const el=e.target.closest('[data-a]'); if(!el||!$('#app').contains(el)) return;
  const a=el.dataset.a; if(!A[a]) return;
  if(el.dataset.close) HM.ui.closeSheet();
  if(['go','tab','drawerGo','playList','signup','mixBuild'].indexOf(a)>=0) kb();
  A[a](el,e);
});
document.addEventListener('keydown',e=>{
  if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button]')){ e.preventDefault(); e.target.click(); }
  if(e.key==='Enter'&&e.target.id==='q') remember(e.target.value);
  if(e.key==='Escape'){ if(sheetOpen()||$('#drawer').classList.contains('on')) HM.ui.closeAll(); else if(npOpen()) closeNP(); }
});
document.addEventListener('change',e=>{ if(e.target.id==='q') remember(e.target.value); });
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='q') $('#results').innerHTML=HM.searchResults(t.value);
  else if(t.id==='rq'){ HM.recQ=t.value; $('#recList').innerHTML=HM.recRows(); }
  else if(t.id==='mixtxt'){ HM.mixState.txt=t.value; const c=$('#mixcount'); if(c) c.textContent=t.value.length+' / 160'; }
  else if(t.id==='addf'){ HM.addQ=t.value; R.render(true); const f=$('#addf'); if(f){ f.focus(); const n=f.value.length; try{ f.setSelectionRange(n,n); }catch(_){} } }
  else if(t.id==='fq'){ HM.friendQ=t.value; R.render(true); const f=$('#fq'); if(f){ f.focus(); const n=f.value.length; try{ f.setSelectionRange(n,n); }catch(_){} } }
});
document.addEventListener('contextmenu',e=>{ if(e.target.closest('.ayah,#holdzone,.ayahcard')) e.preventDefault(); });

/* ---------- press and hold to repeat an ayah ---------- */
let hold=null;
function holdTarget(e){
  const z=e.target.closest('#holdzone'); if(z&&P.track&&P.track.kind==='quran') return {n:P.track.surah,ay:P.ayah,el:z};
  const a=e.target.closest('.ayah'); if(a) return {n:+a.dataset.n,ay:+a.dataset.ay,el:a};
  return null;
}
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,input,textarea')) return;
  const h=holdTarget(e); if(!h) return;
  hold={x:e.clientX,y:e.clientY,h,fired:false,tm:setTimeout(()=>{
    hold.fired=true; HM._held=true; h.el.classList.add('holding');
    const id='q:'+h.n;
    if(!P.track||P.track.id!==id) P.playAyah(h.ay,h.n);
    else if(P.ayah!==h.ay) P.seek(HM.surah(h.n).cum[h.ay]);
    P.holdAyah=h.ay; P.holdCount=1; if(!P.playing) P.play();
    if(navigator.vibrate) try{ navigator.vibrate(15); }catch(_){}
    HM.npSync();
  },450)};
});
document.addEventListener('pointermove',e=>{ if(hold&&!hold.fired&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>10){ clearTimeout(hold.tm); hold=null; } });
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{
  if(!hold) return; clearTimeout(hold.tm);
  if(hold.h.el&&hold.h.el.classList) hold.h.el.classList.remove('holding');
  if(hold.fired){ P.holdAyah=null; HM.npSync(); setTimeout(()=>{ HM._held=false; },400); }
  hold=null;
}));

/* ---------- live updates from the player ---------- */
let lastAy=-1, lastTrack=null;
function fixMini(){ const sc=$('#screen'), has=!!P.track&&!R.nomini; sc.classList.toggle('hasmini',has); $('#mini').classList.toggle('hide',!has); }
P.on(type=>{
  if(type==='state'){
    HM.syncMini();
    const t=top();
    if(!NOREDRAW.has(t.name)) keepRender(); else fixMini();
    if(npOpen()&&P.holdAyah==null) HM.renderNP(); else HM.npSync();
    lastAy=-1;
    return;
  }
  /* tick */
  if(!P.track) return;
  HM.tickMini();
  const pos=$('#tPos'); if(pos) pos.textContent=HM.fmt(P.pos);
  const dur=$('#tDur'); if(dur&&$('#np .wv')) dur.textContent=P.track.kind==='lofi'?'Live':'-'+HM.fmt(Math.max(0,P.dur-P.pos));
  if(npOpen()) HM.npSync();
  if(P.track.kind==='quran'){
    const ay=P.ayah, s=HM.surah(P.track.surah);
    if(ay!==lastAy||lastTrack!==P.track.id){
      lastAy=ay; lastTrack=P.track.id;
      st().quran.last={surah:s.n,ayah:ay}; HM.store.save();
      if(npOpen()&&P.holdAyah==null) HM.renderNP();
      const t=top();
      if(t.name==='surah'&&String(t.p.n)===String(s.n)){
        if(st().quran.view==='pages'){ const pg=HM.pagesOf(s,st().quran.size), cur=t.p.page||0, r=pg[cur]; if(r&&(ay<r[0]||ay>=r[1])) t.p.page=null; keepRender(); }
        else { keepRender(); const a=$('.ayahcard[data-ay="'+ay+'"]'); if(a){ const sc=$('#screen'), r2=a.getBoundingClientRect(), sr=sc.getBoundingClientRect(); if(r2.top<sr.top+60||r2.bottom>sr.bottom-170) sc.scrollTo({top:sc.scrollTop+r2.top-sr.top-120,behavior:'smooth'}); } }
      }
    }
  }
});

/* ---------- boot ---------- */
HM.finishSplash=function(){
  if(HM._splashDone) return; HM._splashDone=true; clearTimeout(HM._st);
  if(st().onboarded&&st().user) R.reset('discover',{},'home'); else R.reset('welcome',{},'home');
};
(async function boot(){
  HM.refreshTheme(true);
  const q=HM.loadQuran().catch(e=>{ console.error(e); });
  P.loadFiles(); if(HM.refreshFeeds) HM.refreshFeeds();
  R.reset('splash',{},'home');
  HM._st=setTimeout(async()=>{ await q; HM.finishSplash(); },2600);
  await q;
  window.__hmReady=true;
})();
})();
