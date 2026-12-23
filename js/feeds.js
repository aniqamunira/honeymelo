/* Approved podcast feeds. Only shows listed here can appear in Honeymelo.
   Episode audio streams from the publisher's own host (nothing is copied).
   Each entry carries a saved snapshot so the app has content before the live feed loads. */
(function(){
const HM=window.HM, T=HM.tracks, ORDER=HM.order;
const mm=(h,m,s)=>h*3600+m*60+s;
HM.FEEDS=[
 {id:'yaqeen',title:'Yaqeen Podcast',author:'Yaqeen Institute for Islamic Research',type:'lecture',cat:'Lectures',tier:3,
  tags:['focus','commute','hopeful','repentant'],feed:'https://rss.buzzsprout.com/1014445.rss',site:'https://yaqeeninstitute.org',
  about:'Islamic lectures, conversations and discussions from Yaqeen Institute for Islamic Research, with khutbahs, series and short reminders.',
  snap:'12 Dec 2026',
  eps:[
   ['To Be Helpers of Allah: Turning Knowledge Into Action | Lecture by Dr. Tahir Wyatt',1739,'https://www.buzzsprout.com/1014445/episodes/20202051-to-be-helpers-of-allah-turning-knowledge-into-action-lecture-by-dr-tahir-wyatt.mp3'],
   ['\u201cWho Am I To Judge?\u201d Has A Limit | Signs of the Hour Ep. 24 | Dr. Omar Suleiman',925,'https://www.buzzsprout.com/1014445/episodes/20081571-who-am-i-to-judge-has-a-limit-signs-of-the-hour-ep-24-dr-omar-suleiman.mp3'],
   ['When To Ignore A Doubt | Anchored Ep. 7 | Sh. Mohammad Elshinawy',1357,'https://www.buzzsprout.com/1014445/episodes/20081608-when-to-ignore-a-doubt-anchored-ep-7-sh-mohammad-elshinawy.mp3'],
   ['The Strongest Sahabi Turned His Strength Against Himself | Khutbah by Sh. Mohammad Elshinawy',1118,'https://www.buzzsprout.com/1014445/episodes/20081594-the-strongest-sahabi-turned-his-strength-against-himself-khutbah-by-sh-mohammad-elshinawy.mp3'],
   ['The Disappearance of Haya (Modesty) | Signs of the Hour Ep. 23 | Dr. Omar Suleiman',1019,'https://www.buzzsprout.com/1014445/episodes/20081565-the-disappearance-of-haya-modesty-signs-of-the-hour-ep-23-dr-omar-suleiman.mp3'],
   ['What You Will Regret At Life\u2019s End, And How To Avoid It | Khutbah by Dr. Omar Suleiman',1453,'https://www.buzzsprout.com/1014445/episodes/20081590-what-you-will-regret-at-life-s-end-and-how-to-avoid-it-khutbah-by-dr-omar-suleiman.mp3'],
   ['How Much Divorce Are You Seeing? | Signs of the Hour Ep. 22 | Dr. Omar Suleiman',919,'https://www.buzzsprout.com/1014445/episodes/20081562-how-much-divorce-are-you-seeing-signs-of-the-hour-ep-22-dr-omar-suleiman.mp3']
  ]},
 {id:'dsis',title:'The Digital Sisterhood',author:'The Digital Sisterhood',type:'podcast',cat:'Podcasts',tier:5,
  tags:['hopeful','sad','lonely','grateful','calm'],feed:'https://feeds.megaphone.fm/NEXTBFZ9418844130',site:'https://www.thedigitalsisterhood.com',
  about:'Stories that connect us and reveal universal truths. Muslim women share honest, personal journeys of faith, loss, healing and hope.',
  snap:'12 Dec 2026',
  eps:[
   ['The Crown of Light',4991,'https://pdst.fm/e/traffic.megaphone.fm/APL5764212105.mp3'],
   ['Buried Seeds Still Bloom',4419,'https://pdst.fm/e/traffic.megaphone.fm/APL8621099987.mp3'],
   ['The Sorrow That Bore Fruit',3940,'https://pdst.fm/e/traffic.megaphone.fm/APL2580960014.mp3?updated=1774475123'],
   ['The Golden Journey',6243,'https://pdst.fm/e/traffic.megaphone.fm/APL2098964610.mp3'],
   ['Chapter II, Page VI: Finding Mawadda',4388,'https://pdst.fm/e/traffic.megaphone.fm/APL8309816854.mp3'],
   ['Chapter II, Page IV: The Lonely Matchmaker',3963,'https://pdst.fm/e/traffic.megaphone.fm/APL4241493743.mp3'],
   ['Chapter II, Page V: Our Serendipity',3836,'https://pdst.fm/e/traffic.megaphone.fm/APL4401279870.mp3']
  ]}
];
HM.feedStatus={};
function put(f,eps){
  Object.keys(T).forEach(id=>{ if(T[id].show===f.id){ delete T[id]; const k=ORDER.talk.indexOf(id); if(k>=0) ORDER.talk.splice(k,1); } });
  eps.forEach((e,i)=>{ const id='s:'+f.id+':'+i;
    T[id]={id,title:e[0],sub:f.title,kind:'talk',type:f.type,show:f.id,secs:e[1],tier:f.tier,tags:f.tags,ep:i+1,url:e[2],feed:true};
    ORDER.talk.push(id); });
}
HM.FEEDS.forEach(f=>{
  HM.SHOWS.push({id:f.id,title:f.title,type:f.type,cat:f.cat,tier:f.tier,tags:f.tags,about:f.about,eps:f.eps,feed:true,author:f.author,site:f.site});
  put(f,f.eps); HM.feedStatus[f.id]='snapshot';
});
/* try the live feed. Works when the page is hosted where the feed allows it; otherwise the snapshot stays. */
HM.refreshFeeds=async function(){
  for(const f of HM.FEEDS){
    try{
      const ctl=new AbortController(); const to=setTimeout(()=>ctl.abort(),6000);
      const r=await fetch(f.feed,{signal:ctl.signal}); clearTimeout(to);
      if(!r.ok) continue;
      const x=new DOMParser().parseFromString(await r.text(),'text/xml');
      const eps=[...x.querySelectorAll('item')].map(it=>{
        const en=it.querySelector('enclosure'), du=(it.getElementsByTagName('itunes:duration')[0]||{}).textContent||'';
        const p=du.split(':').map(Number); let secs=p.length>1?p.reduce((a,b)=>a*60+(b||0),0):(+du||0);
        return [(it.querySelector('title')||{}).textContent||'Episode',secs,en&&en.getAttribute('url')];
      }).filter(e=>e[2]&&e[1]>=180).slice(0,30);
      if(!eps.length) continue;
      const sh=HM.SHOWS.find(s=>s.id===f.id); sh.eps=eps; put(f,eps); HM.feedStatus[f.id]='live';
    }catch(e){}
  }
  if(HM.feedStatus.yaqeen==='live'||HM.feedStatus.dsis==='live'){ try{ HM.R.render(); }catch(e){} }
};
})();
