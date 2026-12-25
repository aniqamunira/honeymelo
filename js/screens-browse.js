/* Browse categories: shelves of shows, albums and collections */
(function(){
const HM=window.HM, S=HM.screens, ic=HM.ic, esc=HM.esc, T=HM.tracks, U=HM.u;
const small=(n,s)=>ic(n).replace('class="i ','style="width:'+s+'px;height:'+s+'px" class="i ');

/* albums for nasheeds and halal lofi */
const ALB=[
 {id:'al-praise',t:'Praise and joy',tier:5,ids:()=>['n:0','n:2','n:5'],s:'Nasheeds for happy moments'},
 {id:'al-hope',t:'Hope and trust',tier:2,ids:()=>['n:1','n:3','n:4'],s:'Nasheeds for when you need calm'},
 {id:'al-salawat',t:'Salawat and remembrance',tier:1,ids:()=>['n:4','n:3','n:2'],s:'Gentle, voice only'},
 {id:'al-serenity',t:'Serenity',tier:1,ids:()=>['n:6','n:7','n:8','n:9'],cover:'img/art/serenity-of-the-soul.jpg',s:'Soft remembrance and tasbih'},
 {id:'al-weightless',t:'Weightless',tier:4,ids:()=>['n:10','n:11','n:12','n:13'],cover:'img/art/weightless-1.jpg',s:'Light, slow and calming'},
 {id:'al-study',t:'Focus and study',tier:3,ids:()=>['l:0','l:1','l:3'],s:'Halal lofi for long sessions'},
 {id:'al-morning',t:'Gentle mornings',tier:4,ids:()=>['l:2','l:0'],s:'Warm and slow'},
 {id:'al-night',t:'Late night calm',tier:5,ids:()=>['l:1','l:3'],s:'Quiet and steady'}
];
ALB.forEach(a=>{ if(!HM.collections.some(c=>c.id===a.id)) HM.collections.push({id:a.id,t:a.t,tier:a.tier,f:null,ids:a.ids,s:a.s,album:true,cover:a.cover}); });

/* story audiobooks */
HM.collections.push({id:'books',t:'Story time',tier:4,f:null,ids:()=>['s:kids:0','s:kids:1','s:kids:2'],s:'Narrated stories, start to finish',cover:'img/art/the-boy-who-dreamed-of-stars.jpg'});

const CATS={
 audiobooks:{t:'Audiobooks',s:'Narrated stories to listen to',tier:4,colls:['books'],more:['kids'],eps:t=>!!t.book,epsT:'Stories'},
 podcasts:{t:'Podcasts',s:'Talks, stories and reminders',tier:2,
  groups:[['Reminders and faith',['omar','menk','yaqeen','belal','tim','friday']],['Heart and healing',['yasmin','dunia','dsis']],['Seerah and history',['yqseerah','seerah','history']],['Family and kids',['kids','calm']],['Daily practice',['adhkar','ramadan','habits']]],
  shows:['omar','dsis','yqseerah','menk','yasmin'],colls:['morning','ten','kids'],eps:t=>t.kind==='talk'},
 nasheeds:{t:'Nasheeds',s:'Vocals and more',tier:5,albums:['al-serenity','al-weightless','al-praise','al-hope','al-salawat'],colls:[],eps:t=>t.kind==='nasheed',epsT:'All nasheeds'},
 lofi:{t:'Halal lofi',s:'Study and focus',tier:3,albums:['al-study','al-morning','al-night'],colls:['gentle'],eps:t=>t.kind==='lofi',epsT:'All tracks',note:'Generated live in your browser. No vocals, no drums.'},
 kids:{t:'Kids\u2019 stories',s:'Calm stories for little ones',tier:4,shows:['kids','calm'],colls:['kids','gentle'],eps:t=>t.show==='kids'},
 duas:{t:'Duas and adhkar',s:'Daily remembrance',tier:1,shows:['adhkar','calm'],colls:['morning','duas'],eps:t=>t.show==='adhkar'},
 seerah:{t:'Seerah',s:'The life of the Prophet',tier:2,shows:['yqseerah','seerah','history','kids'],colls:['seerah'],eps:t=>t.show==='seerah'||t.show==='yqseerah'},
 history:{t:'History',s:'Scholars, libraries and trade routes',tier:3,shows:['history','seerah','friday'],colls:[],eps:t=>t.show==='history'},
 ramadan:{t:'Ramadan',s:'Plan and prepare',tier:5,shows:['ramadan','friday','adhkar'],colls:['gentle','ten'],eps:t=>t.show==='ramadan'},
 sleep:{t:'Sleep and calm',s:'Wind down gently',tier:4,shows:['calm','kids'],colls:['gentle','al-night'],eps:t=>(t.tags||[]).indexOf('sleep')>=0},
 habits:{t:'Self-improvement',s:'Small, steady habits',tier:2,shows:['habits','yasmin','dunia','menk','friday','calm'],colls:['ten'],eps:t=>t.show==='habits'}
};
HM.CATS=CATS;

const collById=id=>HM.collections.find(c=>c.id===id);
const mcard=c=>{ const ids=HM.collIds(c), tiers=ids.slice(0,4).map(i=>(T[i]||{}).tier||c.tier); while(tiers.length<4) tiers.push(c.tier);
  return '<button data-a="go" data-s="collection" data-id="'+c.id+'" style="flex:none;width:140px;text-align:left;color:var(--ink)">'+HM.mosaic(tiers,140,ids.slice(0,4).map(i=>(T[i]||{}).img),c.cover)+'<div style="font-size:15px;font-weight:600;margin-top:8px;line-height:19px">'+esc(c.t)+'</div><div style="font-size:13px;color:var(--muted);margin-top:2px">'+(c.album?'Album':'Collection')+' \u00b7 '+ids.length+' audios</div></button>'; };
const ecard=(id,key,i)=>{ const t=T[id]; if(!t) return ''; const on=HM.player.track&&HM.player.track.id===id;
  return '<button data-a="playList" data-k="'+key+'" data-i="'+i+'" style="flex:none;width:140px;text-align:left;color:var(--ink);position:relative"><div style="position:relative">'+HM.art(t,140)+'<div style="position:absolute;right:8px;bottom:8px;width:36px;height:36px;border-radius:18px;background:var(--acc);color:var(--acc-ink);display:flex;align-items:center;justify-content:center">'+small('play',18)+'</div></div><div style="font-size:15px;font-weight:600;margin-top:8px;line-height:19px;color:'+(on?'var(--acc-txt)':'var(--ink)')+';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">'+esc(t.title)+'</div><div style="font-size:13px;color:var(--muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(t.sub)+'</div></button>'; };
const shelf=(title,cards,right)=>'<div style="margin-top:26px;display:flex;align-items:baseline;justify-content:space-between"><h2 class="h2b" style="margin:0">'+title+'</h2>'+(right||'')+'</div><div class="hs" style="margin-top:12px">'+cards+'</div>';

S.category=p=>{
  const c=CATS[p.id]; if(!c) return {html:'<div class="pg">'+HM.head('Browse')+'<div class="empty">Nothing here yet.</div></div>'};
  const shows=(c.shows||[]).map(id=>HM.SHOWS.find(s=>s.id===id)).filter(Boolean);
  const albums=(c.albums||[]).map(collById).filter(Boolean), colls=(c.colls||[]).map(collById).filter(Boolean);
  const more=(c.more||[]).map(id=>HM.SHOWS.find(s=>s.id===id)).filter(Boolean);
  const ids=Object.keys(T).filter(id=>c.eps(T[id]));
  const key='cat:'+p.id, top5=ids.slice(0,8); HM.L(key,top5);
  /* featured card */
  const f=shows[0]||albums[0]||colls[0]; let feat='';
  if(f){ const isShow=!!f.eps, fids=isShow?Object.keys(T).filter(id=>T[id].show===f.id):HM.collIds(f), fk=HM.L('feat:'+p.id,fids), tier=f.tier||c.tier;
    feat='<div style="margin-top:16px;position:relative;overflow:hidden;border-radius:15px;background:var(--t'+tier+'a);box-shadow:inset 0 0 0 1px var(--line);padding:18px;color:#fff;min-height:176px;display:flex;flex-direction:column;justify-content:flex-end"><div style="position:absolute;right:-50px;top:-50px;width:190px;height:190px;border-radius:95px;background:rgba(255,255,255,.12)"></div><div style="position:absolute;right:30px;top:60px;width:90px;height:90px;border-radius:45px;border:1.5px solid rgba(255,255,255,.22)"></div>'+
     '<div style="position:relative;font-size:11px;font-weight:700;letter-spacing:.08em;color:rgba(255,255,255,.85)">FEATURED</div><div style="position:relative;font-size:24px;line-height:28px;font-weight:700;letter-spacing:-.02em;margin-top:4px;font-family:\'Space Grotesk\',Inter,sans-serif">'+esc(f.title||f.t)+'</div><div style="position:relative;font-size:13px;line-height:18px;color:rgba(255,255,255,.88);margin-top:4px;max-width:260px">'+esc(f.about||f.s||'')+'</div>'+
     '<div style="position:relative;margin-top:14px;display:flex;gap:10px"><button data-a="playAll" data-k="'+fk+'" style="height:44px;padding:0 20px;border-radius:15px;background:#fff;color:#111;font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px">'+small('play',18)+'Play</button><button data-a="go" data-s="'+(isShow?'show':'collection')+'" data-id="'+f.id+'" style="height:44px;padding:0 18px;border-radius:15px;background:rgba(0,0,0,.28);color:#fff;font-size:14px;font-weight:600">View</button></div></div>'; }
  const seeAll=HM.collections.some(x=>x.id===p.id)?'collection':'topic';
  const html='<div class="pg"><div style="display:flex;align-items:center;gap:12px">'+U.back()+'<div style="flex:1;min-width:0"><h1 style="margin:0;font-size:26px;line-height:30px;font-weight:700;letter-spacing:-.02em">'+esc(c.t)+'</h1><div style="font-size:13px;color:var(--muted);margin-top:2px">'+esc(c.s)+'</div></div>'+U.rb(ic('search'),'data-a="go" data-s="search" aria-label="Search"')+'</div>'+
   feat+(c.note?'<div class="banner" style="margin-top:12px">'+esc(c.note)+'</div>':'')+
   (albums.length?shelf('Albums',albums.map(mcard).join('')):'')+
   (c.groups?c.groups.map(g=>{ const xs=g[1].map(id=>HM.SHOWS.find(z=>z.id===id)).filter(Boolean); return xs.length?shelf(g[0],xs.map(HM.showCard).join('')):''; }).join(''):(shows.length?shelf('Shows',shows.map(HM.showCard).join('')):''))+
   (colls.length?shelf('Collections',colls.map(mcard).join('')):'')+
   (more.length?shelf('You might also like',more.map(HM.showCard).join('')):'')+
   (top5.length?shelf(c.epsT||'Popular episodes',top5.map((id,i)=>ecard(id,key,i)).join(''),'<button data-a="go" data-s="'+seeAll+'" data-id="'+p.id+'" style="font-size:14px;font-weight:600;color:var(--acc-txt)">See all</button>'):'')+'</div>';
  return {html};
};
})();
