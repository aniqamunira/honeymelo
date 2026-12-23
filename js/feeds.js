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
 {id:'belal',title:'Belal Assaad',author:'Belal Assaad',type:'lecture',cat:'Lectures',tier:2,
  tags:['focus','commute','hopeful','repentant','grateful'],feed:'https://media.rss.com/belalassaad/feed.xml',site:'https://rss.com/podcasts/belalassaad',
  about:'Talks and reminders from Sheikh Belal Assaad on faith, character and everyday life as a Muslim.',
  snap:'23 Dec 2026',
  eps:[
   ['Why are we so obsessed with our appearance?',3794,'https://content.rss.com/episodes/224902/3387696/belalassaad/2026_12_06_05_50_59_b5a8e1e0-0b2a-4706-b98b-f627b53c9784.mp3'],
   ['The etiquettes of joking in Islam',3994,'https://content.rss.com/episodes/224902/3375620/belalassaad/2026_12_02_04_56_30_848253a1-e118-4606-a893-6d30305f1f9b.mp3'],
   ['Assume well of Allah',3126,'https://content.rss.com/episodes/224902/3341547/belalassaad/2026_11_21_20_37_48_13d544cf-dc4f-4612-90ac-151a3a867420.mp3'],
   ['The Path to Sweetness of Faith',3345,'https://content.rss.com/episodes/224902/3326210/belalassaad/2026_11_16_21_58_00_75497abe-60c5-48c7-bbb6-5c785e5140b4.mp3'],
   ['Doublethink: Are you lying to yourself?',4089,'https://content.rss.com/episodes/224902/3313373/belalassaad/2026_11_12_04_19_11_4f212099-267b-44e9-9e7d-1b9a9397c650.mp3'],
   ['Men and Women: Understanding our rights and responsibilities',2863,'https://content.rss.com/episodes/224902/3233861/belalassaad/2026_10_14_11_18_59_634425e5-86c6-4cba-bece-12a289d95e08.mp3']
  ]},
 {id:'yqseerah',title:'Seerah of the Prophet, Yasir Qadhi',author:'Supporting Yasir Qadhi',type:'lecture',cat:'Seerah',tier:1,
  tags:['calm','commute','focus','hopeful'],feed:'https://anchor.fm/s/1789206c/podcast/rss',site:'https://podcasters.spotify.com/pod/show/seerahoftheprophet',
  about:'The full Seerah lecture series by Shaykh Dr. Yasir Qadhi, studying the life of the Prophet from the original sources.',
  snap:'23 Dec 2026',
  eps:[
   ['Seerah Part 104: The 1st Rightful Khalifah of Islam (2)',4657,'https://anchor.fm/s/1789206c/podcast/play/16630959/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-15%2F6712142fb87223d1c39ab606bf0e7588.m4a'],
   ['Seerah Part 103: The 1st Rightful Khalifah of Islam (1)',1648,'https://anchor.fm/s/1789206c/podcast/play/16630680/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-15%2F1f913c0b20960626b2728927b953f7f7.m4a'],
   ['Seerah Part 102: The Mosque and Grave of Muhammad',5205,'https://anchor.fm/s/1789206c/podcast/play/16521475/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-13%2F7ed6b4f6508ace5c3fdaf518bfbda391.m4a'],
   ['Seerah Part 101: The Death of Prophet Muhammad',6420,'https://anchor.fm/s/1789206c/podcast/play/16521413/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-13%2F7def240eecc14a06a269e2cdf8cd643a.m4a'],
   ['Seerah Part 100: The Farewell Hajj',4885,'https://anchor.fm/s/1789206c/podcast/play/16521374/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-13%2F6328ac70b6b207eef417d30e8f2b76aa.m4a'],
   ['Seerah Part 99: Verse of the Sword and Hajj of Abu Bakr',4438,'https://anchor.fm/s/1789206c/podcast/play/16521346/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2020-07-13%2F7b2eba0476343f695e59a7ffa30bede2.m4a']
  ]},
 {id:'omar',title:'Omar Suleiman',author:'Muslim Central',type:'lecture',cat:'Lectures',tier:3,
  tags:['focus','commute','hopeful','sad'],feed:'https://rss.muslimcentral.com/omar-suleiman.rss',site:'https://muslimcentral.com',
  about:'Reminders, series and Qur\u2019an reflections from Dr. Omar Suleiman, including Signs of the Hour. Free audio from Muslim Central.',
  snap:'23 Dec 2026',
  eps:[
   ["What If You're Chasing The Wrong Success",1384,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-what-if-youre-chasing-the-wrong-success-2026-12-18.mp3'],
   ['Signs Of The Hour #30 How Will You Know Who The Mahdi Is',3340,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-signs-of-the-hour-30-how-will-you-know-who-the-mahdi-is-2026-12-15.mp3'],
   ['Why Is This Surah Named After Sajdah - Prostration, Surah As-Sajdah #02',1220,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-why-is-this-surah-named-after-sajdah-prostration-surah-as-sajdah-02-2026-12-14.mp3'],
   ['Why Did Allah Create Us Weak',1455,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-why-did-allah-create-us-weak-2026-12-11.mp3'],
   ['Signs Of The Hour #29 Where Should Muslims Go Before The Dajjal',1922,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-signs-of-the-hour-29-where-should-muslims-go-before-the-dajjal-2026-12-08.mp3'],
   ['How To Connect To Every Surah In The Quran, Surah As-Sajdah Ep. 1',2759,'https://podcasts.muslimcentral.com/omar-suleiman/omar-suleiman-muslimcentral.com-how-to-connect-to-every-surah-in-the-quran-surah-as-sajdah-ep-1-2026-12-07.mp3']
  ]},
 {id:'menk',title:'Mufti Menk',author:'Muslim Central',type:'lecture',cat:'Lectures',tier:2,
  tags:['hopeful','grateful','sad','commute','family'],feed:'https://rss.muslimcentral.com/mufti-menk.rss',site:'https://muslimcentral.com',
  about:'Talks and reminders from Mufti Ismail Menk on faith, patience, gratitude and family life. Free audio from Muslim Central.',
  snap:'23 Dec 2026',
  eps:[
   ['Why Is This Happening to Me: Trusting Allah Through Hardship',2469,'https://podcasts.muslimcentral.com/mufti-menk/mufti-menk-muslimcentral.com-divince-legacy-tour-2026-melbourne-why-is-this-happening-to-me-trusting-allah-through-hardship-2026-11-15.mp3'],
   ['Gratitude and Giving Thanks',631,'https://podcasts.muslimcentral.com/mufti-menk/mufti-menk-muslimcentral.com-gratitude-and-giving-thanks-al-ameen-college-2026-11-13.mp3'],
   ['Why Make Peace Resolving Your Disputes',1554,'https://podcasts.muslimcentral.com/mufti-menk/mufti-menk-muslimcentral.com-why-make-peace-resolving-your-disputes-2026-11-06.mp3'],
   ['Lessons from African Roads and Safari',2437,'https://podcasts.muslimcentral.com/mufti-menk/mufti-menk-muslimcentral.com-lessons-from-african-roads-safari-cape-town-2026-10-28.mp3'],
   ['Lessons from the Prophetic Household',2148,'https://podcasts.muslimcentral.com/mufti-menk/mufti-menk-muslimcentral.com-lessons-from-the-prophetic-household-light-upon-light-tanzania-2026-2026-10-27.mp3']
  ]},
 {id:'yasmin',title:'Yasmin Mogahed',author:'Muslim Central',type:'lecture',cat:'Lectures',tier:4,
  tags:['calm','sad','lonely','hopeful','grateful'],feed:'https://rss.muslimcentral.com/yasmin-mogahed.rss',site:'https://muslimcentral.com',
  about:'Talks on the heart, healing and finding peace from Yasmin Mogahed. Free audio from Muslim Central.',
  snap:'23 Dec 2026',
  eps:[
   ['Restored Roots: Breaking the Curse of Generational Trauma',8779,'https://podcasts.muslimcentral.com/yasmin-mogahed/yasmin-mogahed-muslimcentral.com-restored-roots-breaking-the-curse-ofgenerational-trauma-2026-11-24.mp3'],
   ['From stuck to serene',3371,'https://podcasts.muslimcentral.com/yasmin-mogahed/yasmin-mogahed-muslimcentral.com-from-stuck-to-serene-2026-10-31.mp3'],
   ['The duniya deception',2101,'https://podcasts.muslimcentral.com/yasmin-mogahed/yasmin-mogahed-muslimcentral.com-the-duniya-deception-2026-10-01.mp3'],
   ['The Pleasure trap',3948,'https://podcasts.muslimcentral.com/yasmin-mogahed/yasmin-mogahed-muslimcentral.com-the-pleasure-trap-2026-10-01.mp3'],
   ['The true happiness formula',3354,'https://podcasts.muslimcentral.com/yasmin-mogahed/yasmin-mogahed-muslimcentral.com-the-true-happiness-formula-2026-09-17.mp3']
  ]},
 {id:'tim',title:'Tim Humble',author:'Muslim Central',type:'lecture',cat:'Lectures',tier:3,
  tags:['focus','commute','repentant','hopeful'],feed:'https://rss.muslimcentral.com/tim-humble.rss',site:'https://muslimcentral.com',
  about:'Lessons on seeking knowledge, character and the early generations of Islam from Shaykh Tim Humble. Free audio from Muslim Central.',
  snap:'23 Dec 2026',
  eps:[
   ['Stories of Golden Generations of Islam #05: Why a True Believer Never Needs to Hide Behind Lies',4020,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-stories-of-golden-generations-of-islam-05-why-a-true-believer-never-needs-to-hide-behind-lies-2026-12-10.mp3'],
   ['Taiyyah Abu Ishaq Al-Ilbiri #15: Why We Reject The Advice We Need Most',3502,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-taiyyah-abu-ishaq-al-ilbiri-15-why-we-reject-the-advice-we-need-most-2026-11-30.mp3'],
   ['Taiyyah Abu Ishaq Al-Ilbiri #14: New to Seeking Knowledge, Get This Right From the Start',3305,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-taiyyah-abu-ishaq-al-ilbir-14-new-to-seeking-knowledge-get-this-right-from-the-start-2026-11-10.mp3'],
   ['Taiyyah Abu Ishaq Al-Ilbiri #13: What Will You Say When Allah Asks About Your Knowledge',3678,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-taiyyah-abu-ishaq-al-ilbiri-13-what-will-you-say-when-allah-asks-about-your-knowledge-2026-10-14.mp3'],
   ['Taiyyah Abu Ishaq Al-Ilbiri #12: What Ruins A Student Of Knowledge',2483,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-taiyyah-abu-ishaq-al-ilbiri-12-what-ruins-a-student-of-knowledge-2026-09-18.mp3'],
   ['Taiyyah Abu Ishaq Al-Ilbiri #11: Why You Keep Giving Up On Seeking Knowledge',2568,'https://podcasts.muslimcentral.com/tim-humble/tim-humble-muslimcentral.com-taiyyah-abu-ishaq-al-ilbiri-11-why-you-keep-giving-up-on-seeking-knowledge-2026-08-27.mp3']
  ]},
 {id:'dunia',title:'Dunia Shuaib',author:'Muslim Central',type:'lecture',cat:'Lectures',tier:5,
  tags:['hopeful','family','grateful','calm'],feed:'https://rss.muslimcentral.com/dunia-shuaib.rss',site:'https://muslimcentral.com',
  about:'Talks on faith, family, healing and doing good from Dunia Shuaib. Free audio from Muslim Central.',
  snap:'23 Dec 2026',
  eps:[
   ['Reconnect QA',3917,'https://podcasts.muslimcentral.com/dunia-shuaib/dunia-shuaib-muslimcentral.com-reconnect-qa-2026-11-29.mp3'],
   ['Reconnect Q&A',3449,'https://podcasts.muslimcentral.com/dunia-shuaib/dunia-shuaib-muslimcentral.com-reconnect-q-a-2026-11-27.mp3'],
   ['Do These Easy Actions For Big Rewards in Ramadan',3120,'https://podcasts.muslimcentral.com/dunia-shuaib/dunia-shuaib-muslimcentral.com-do-these-easy-actions-for-big-rewards-in-ramadan-2024-03-14.mp3'],
   ['The Psychological Effects of Doing Good and Forbidding Evil',1302,'https://podcasts.muslimcentral.com/dunia-shuaib/dunia-shuaib-muslimcentral.com-the-psychological-effects-of-doing-good-and-forbidding-evil-by-icna-mas-convention-2023-03-27.mp3'],
   ['Justice starts at home',1421,'https://podcasts.muslimcentral.com/dunia-shuaib/dunia-shuaib-muslimcentral.com-sr-icna-mas-convention-2022-baltimore-md-2023-03-27.mp3']
  ]},
 {id:'dsis',title:'The Digital Sisterhood',author:'The Digital Sisterhood',type:'podcast',cat:'Podcasts',tier:5,
  tags:['hopeful','sad','lonely','grateful','calm'],feed:'https://feeds.megaphone.fm/NEXTBFZ9418844130',site:'https://www.thedigitalsisterhood.com',
  about:'Stories that connect us and reveal universal truths. Muslim women share honest, personal journeys of faith, loss, healing and hope.',
  img:'https://megaphone-images.spotifycdn.com/podcasts/87d769da-8353-11ed-908c-a37b5b4c94f6/image/3ebf44640ca41e2fee537bf9be90f46c.jpeg?max-w=600&max-h=600&fit=crop&auto=format,compress',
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
  HM.SHOWS.push({id:f.id,title:f.title,type:f.type,cat:f.cat,tier:f.tier,tags:f.tags,about:f.about,eps:f.eps,feed:true,author:f.author,site:f.site,img:f.img});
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
