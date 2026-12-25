/* Shared UI pieces ported from the wireframes */
(function(){
const HM=window.HM, ic=HM.ic, esc=HM.esc, st=()=>HM.store.s, T=HM.tracks, IC=HM.IC;
/* wireframe icon shapes */
IC.play='<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>';
IC.pause='<path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" stroke="none"/>';
IC.prev='<path d="M6 5h2v14H6zM20 5v14L9 12z" fill="currentColor" stroke="none"/>';
IC.next='<path d="M16 5h2v14h-2zM4 5v14l11-7z" fill="currentColor" stroke="none"/>';
IC.dl='<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>';
IC.filter='<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>';
IC.bm='<path d="M6 4h12v17l-6-4-6 4z"/>';
IC.tl='<path d="M4 5h16v11H9l-5 4z"/>';
IC.speed='<path d="M4 16a8 8 0 1116 0M12 16l4-5"/>';
IC.transcript='<path d="M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h6"/>';
IC.ayahs='<path d="M4 7h16M4 12h10M4 17h14"/>';
IC.pages='<path d="M12 6c-1.500-1.500-4-2-8-2v14c4 0 6.500.5 8 2 1.500-1.500 4-2 8-2V4c-4 0-6.500.5-8 2zM12 6v14"/>';
IC.expand='<path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7"/>';
IC.pin='<path d="M8 3h8l-1 7 3 3v2h-5v6l-1 1-1-1v-6H6v-2l3-3z"/>';
IC.shareA='<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>';
IC.search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
IC.stack='<path d="M6 3.500h12a1.500 1.500 0 011.500 1.500v2.500A1.500 1.500 0 0118 9H6a1.500 1.500 0 01-1.500-1.500V5A1.500 1.500 0 016 3.500zM6 10.500h12a1.500 1.500 0 011.500 1.500v2.500A1.500 1.500 0 0118 16H6a1.500 1.500 0 01-1.500-1.500V12A1.500 1.500 0 016 10.500zM6 17.500h12a1.500 1.500 0 011.500 1.500v.5A1.500 1.500 0 0118 21H6a1.500 1.500 0 01-1.500-1.500V19A1.500 1.500 0 016 17.500z"/>';
const U=HM.u={};
const rb=(inner,attrs,x)=>'<button class="rb" '+(attrs||'')+(x?' style="'+x+'"':'')+'>'+inner+'</button>';
U.rb=rb;
U.back=(act)=>rb(ic('left'),'data-a="'+(act||'back')+'" aria-label="Back"');
U.more=(attrs)=>rb(ic('dots'),'aria-label="More options" '+(attrs||''));
const initial=()=>esc(((st().user&&st().user.name)||'A').trim().charAt(0).toUpperCase());
HM.initial=initial;
U.avatar=(sz,fs)=>'<button data-a="drawer" aria-label="Open account menu" style="width:'+(sz||44)+'px;height:'+(sz||44)+'px;border-radius:'+((sz||44)/2)+'px;background:var(--t2a);box-shadow:inset 0 0 0 1px var(--line);color:#fff;display:flex;align-items:center;justify-content:center;font-size:'+(fs||14)+'px;font-weight:700;flex:none">'+initial()+'</button>';
U.progress=(n)=>'<div style="margin-top:14px;display:flex;gap:6px"><div style="flex:1;height:4px;border-radius:2px;background:var(--acc)"></div><div style="flex:1;height:4px;border-radius:2px;background:'+(n>1?'var(--acc)':'var(--line2)')+'"></div></div>';
U.tog=(on,attrs)=>'<button class="tog'+(on?' on':'')+'" role="switch" aria-checked="'+!!on+'" '+(attrs||'')+'><i></i></button>';
U.sec=(t,right)=>'<div style="margin-top:22px;display:flex;align-items:baseline;justify-content:space-between"><h2 class="h2b">'+t+'</h2>'+(right||'')+'</div>';
U.link=(t,attrs)=>'<button '+attrs+' style="font-size:14px;font-weight:600;color:var(--acc-txt)">'+t+'</button>';
HM.head=(title,o)=>{o=o||{};return '<div style="display:flex;align-items:center;gap:12px">'+(o.noBack?'':U.back())+'<h1 style="margin:0;flex:1;font-size:26px;font-weight:700;letter-spacing:-.01em">'+esc(title)+'</h1>'+(o.right||'')+'</div>';};

/* track list rows in the Collection style */
/* Show covers: every show gets a designed cover (monogram plus a motif). A publisher image is layered on top when one is provided and loads. */
HM.monogram=x=>{ const w=String(x.title||'?').replace(/[^A-Za-z\u00c0-\u024f ]/g,' ').split(/\s+/).filter(w=>w&&!/^(the|of|a|an|and)$/i.test(w)); return ((w[0]||'?')[0]+((w[1]||'')[0]||'')).toUpperCase(); };
HM.coverSvg=x=>{
  let h=0; String(x.id).split('').forEach(c=>h=(h*31+c.charCodeAt(0))>>>0); const m=h%4, st='fill="none" stroke="rgba(255,255,255,.26)" stroke-width="1.5"';
  const hex=(cx,cy,r)=>{ let d=''; for(let i=0;i<6;i++){ const a=Math.PI/3*i+Math.PI/6; d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1); } return '<path d="'+d+'Z" '+st+'/>'; };
  let g='';
  if(m===0){ [[100,34],[126,49],[100,64],[74,49],[126,79],[100,94],[152,34]].forEach(p=>g+=hex(p[0],p[1],15)); }
  else if(m===1){ [34,60,86].forEach(r=>g+='<circle cx="118" cy="30" r="'+r+'" '+st+'/>'); }
  else if(m===2){ g+='<rect x="76" y="12" width="50" height="50" '+st+'/><rect x="76" y="12" width="50" height="50" transform="rotate(45 101 37)" '+st+'/><circle cx="101" cy="37" r="9" '+st+'/>'; }
  else { [[70,52],[84,66],[98,80]].forEach(a=>g+='<path d="M'+(a[0]-0)+' 140V'+(a[1]+40)+'a'+(60-(a[0]-70))+' '+(60-(a[0]-70))+' 0 0 1 '+(2*(60-(a[0]-70)))+' 0V140" '+st+' transform="translate('+(a[0]-42)+' -20) scale(.9)"/>'); g='<g>'+[0,1,2].map(i=>'<path d="M'+(78+i*12)+' 140V'+(66+i*12)+'a'+(34-i*12)+' '+(34-i*12)+' 0 0 1 '+(68-i*24)+' 0V140" '+st+'/>').join('')+'</g>'; }
  return '<svg viewBox="0 0 140 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%">'+g+'<text x="14" y="102" font-family="Space Grotesk,Inter,system-ui,sans-serif" font-weight="700" font-size="46" letter-spacing="-1.5" fill="#fff">'+HM.esc(HM.monogram(x))+'</text></svg>';
};
/* Your own cover files: drop img/covers/<show id>.jpg into the site and it shows on that show. */
HM.coverImg=x=>{ const src=x.img||('img/covers/'+x.id+'.jpg'); return '<img src="'+HM.esc(src)+'" alt="" loading="lazy" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'; };
/* label strip with the publisher, on larger covers */
HM.pubOf=x=>{ if(!x.feed) return ''; const m={yaqeen:'Yaqeen Institute',dsis:'The Digital Sisterhood',belal:'Belal Assaad',yqseerah:'Seerah of the Prophet'}; if(m[x.id]) return m[x.id]; return 'Muslim Central'; };
HM.coverBand=(x,fs)=>{ const l=HM.pubOf(x); return l?'<div style="position:absolute;left:0;right:0;bottom:0;height:'+Math.round(fs*2.3)+'px;background:#0a0a0a;border-top:2px solid var(--acc);display:flex;align-items:center;padding:0 '+Math.round(fs*1.1)+'px;font-size:'+fs+'px;font-weight:600;color:#fff;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+HM.esc(l)+'</div>':''; };
HM.cover=(x,size,r)=>'<div class="cov" style="position:relative;width:'+size+'px;height:'+size+'px;border-radius:'+(r==null?15:r)+'px;overflow:hidden;flex:none;background:var(--t'+(x.tier||1)+'a);box-shadow:inset 0 0 0 1px var(--line)">'+HM.coverSvg(x)+HM.coverImg(x)+(size>=100?HM.coverBand(x,Math.max(10,Math.round(size*.075))):'')+'</div>';
HM.showOf=t=>t&&t.show&&HM.SHOWS.find(x=>x.id===t.show);
HM.trackImg=src=>'<img src="'+HM.esc(src)+'" alt="" loading="lazy" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">';
HM.showImg=t=>{ const sh=HM.showOf(t); if(sh&&!t.img) return HM.coverSvg(sh)+HM.coverImg(sh)+HM.coverBand(sh,12); return t&&t.img?HM.trackImg(t.img):''; };
HM.lists={}; HM.L=(k,ids)=>{HM.lists[k]=ids;return k;};
const dur=t=>t.kind==='lofi'?'Live':HM.fmt(t.secs);
HM.trackRow=(id,key,i,o)=>{
  const t=T[id]; if(!t) return ''; o=o||{};
  const on=HM.player.track&&HM.player.track.id===id;
  return '<div role="button" tabindex="0" data-a="playList" data-k="'+key+'" data-i="'+i+'" style="height:64px;display:flex;align-items:center;gap:12px;border-top:1px solid var(--line);color:var(--ink);cursor:pointer">'+
   '<div style="width:24px;font-size:15px;font-weight:600;color:'+(on?'var(--acc-txt)':'var(--muted)')+'">'+(on?ic('play','').replace('class="i ','style="width:16px;height:16px" class="i '):(i+1))+'</div>'+
   '<div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:600;color:'+(on?'var(--acc-txt)':'var(--ink)')+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.title)+'</div><div style="font-size:13px;color:var(--muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.sub)+'</div></div>'+
   '<div style="font-size:13px;color:var(--muted)">'+dur(t)+'</div>'+
   '<button data-a="trackMenu" data-id="'+id+'" aria-label="More options" style="width:32px;height:44px;display:flex;align-items:center;justify-content:center;color:var(--muted)">'+ic('dots').replace('<svg class="i ','<svg style="width:20px;height:20px;transform:rotate(90deg)" class="i ')+'</button></div>';
};
HM.trackList=(ids,key)=>{ if(st().set.hideInstr) ids=ids.filter(id=>T[id]&&T[id].kind!=='lofi'); HM.L(key,ids); return '<div style="display:flex;flex-direction:column">'+ids.map((id,i)=>HM.trackRow(id,key,i)).join('')+'</div>'; };
/* flat card tiles */
HM.mosaic=(tiers,size,imgs,cover)=>{
  const box='width:'+size+'px;height:'+size+'px;border-radius:15px;overflow:hidden;flex:none;position:relative;background:var(--surf2)';
  if(cover) return '<div style="'+box+';box-shadow:inset 0 0 0 1px var(--line)">'+HM.trackImg(cover)+'</div>';
  return '<div style="'+box+';display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px">'+[0,1,2,3].map(i=>'<div style="position:relative;background:var(--t'+tiers[i%tiers.length]+'a);box-shadow:inset 0 0 0 1px var(--line)">'+((imgs&&imgs[i])?HM.trackImg(imgs[i]):'')+'</div>').join('')+'</div>';
};

/* ---------- mini player ---------- */
const CIRC=2*Math.PI*21;
HM.syncMini=()=>{
  const P=HM.player, t=P.track, m=HM.$('#mini'); if(!t) return;
  m.innerHTML='<div data-a="openNP" role="button" tabindex="0" aria-label="Open player" style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;cursor:pointer">'+HM.art(t,44,14)+'<div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.title)+'</div><div style="font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.sub)+'</div></div></div>'+
   '<button data-a="toggle" aria-label="'+(P.playing?'Pause':'Play')+'" style="width:48px;height:48px;position:relative;color:var(--acc-txt);flex:none"><svg width="48" height="48" viewBox="0 0 48 48" style="position:absolute;left:0;top:0"><circle cx="24" cy="24" r="21" fill="none" stroke="var(--line2)" stroke-width="3"/><circle id="miniRing" cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+CIRC+'" stroke-dashoffset="'+CIRC+'" transform="rotate(-90 24 24)"/></svg><span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">'+ic(P.playing?'pause':'play').replace('class="i ','style="width:20px;height:20px" class="i ')+'</span></button>';
  HM.tickMini();
};
HM.tickMini=()=>{ const P=HM.player,r=HM.$('#miniRing'); if(r&&P.dur) r.style.strokeDashoffset=String(CIRC*(1-Math.min(1,P.pos/P.dur))); };
})();
