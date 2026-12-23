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
HM.showImg=t=>{ const sh=t&&t.show&&HM.SHOWS.find(x=>x.id===t.show); return sh&&sh.img?'<img src="'+HM.esc(sh.img)+'" alt="" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">':''; };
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
HM.mosaic=(tiers,size)=>'<div style="width:'+size+'px;height:'+size+'px;border-radius:15px;overflow:hidden;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;background:var(--surf2);flex:none">'+[0,1,2,3].map(i=>'<div style="background:var(--t'+tiers[i%tiers.length]+'a);box-shadow:inset 0 0 0 1px var(--line)"></div>').join('')+'</div>';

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
