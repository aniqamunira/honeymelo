/* Honeymelo catalog. Sample listings: real audio files are not connected yet. */
(function(){
const HM = window.HM = window.HM || {};

HM.INTERESTS = ['Quran recitation','Tafsir','Seerah','Stories of the Prophets','Duas and adhkar','Nasheeds','Halal lofi',"Kids' stories",'Podcasts','Self-improvement','History','Family and parenting','Sleep and calm','Audiobooks','Ramadan'];

HM.SHOWS = [
 {id:'seerah',title:'Seerah in Stories',type:'podcast',cat:'Seerah',tier:1,tags:['calm','commute','family','hopeful'],about:'The life of the Prophet, told one gentle story at a time.',eps:[['Before the revelation',28],['The first revelation',24],['Quiet days in Makkah',31],['The journey to Taif',26],['Hijrah to Madinah',34],['Building the masjid',22]]},
 {id:'habits',title:'Hearts and Habits',type:'podcast',cat:'Self-improvement',tier:2,tags:['focus','commute','hopeful','stressed','repentant'],about:'Small, steady habits for a calmer and more grateful life.',eps:[['Small steps that stick',19],['Guarding your time',23],['Gratitude as a habit',17],['Patience in practice',21],['Keeping up with prayer',25],['Slow mornings',15]]},
 {id:'friday',title:'Friday Reminders',type:'podcast',cat:'Podcasts',tier:3,tags:['commute','focus','grateful','repentant','hopeful'],about:'Short reminders to carry you through the week.',eps:[['Being kind to neighbours',12],['The value of silence',10],['Repairing relationships',14],['Giving quietly',9],['Turning back',13],['Trust and effort',11]]},
 {id:'kids',title:'Bedtime Stories for Little Ones',type:'podcast',cat:"Kids' stories",tier:4,tags:['family','sleep','calm'],about:'Calm stories for children, with nothing scary.',eps:[['The Boy Who Dreamed of Stars',3.4,'the-boy-who-dreamed-of-stars',202],['The Honeybee and the Mountain',2.4,'the-honeybee-and-the-mountain',144],['The Kind Shepherd',2.3,'the-kind-shepherd',135],['Yusuf and the well',12],['The little whale',7],['A garden for Maryam',10],['The night traveller',8]]},
 {id:'adhkar',title:'Morning and Evening Adhkar',type:'podcast',cat:'Duas and adhkar',tier:5,tags:['calm','worried','stressed','sad','lonely','grateful'],about:'Daily remembrance, read slowly with meaning.',eps:[['Morning remembrance, part one',8],['Morning remembrance, part two',9],['Evening remembrance',10],['Duas for worry and calm',7],['Duas for gratitude',6],['Before sleep',6]]},
 {id:'ramadan',title:'Ramadan Ready',type:'podcast',cat:'Ramadan',tier:1,tags:['hopeful','joyful','family'],about:'Plan, prepare and make the most of every night.',eps:[['Before the crescent',20],['Planning your Ramadan',24],['Fasting with focus',18],['The last ten nights',27],['Family iftar',15],['After Ramadan',19]]},
 {id:'calm',title:'Calm Minds',type:'podcast',cat:'Sleep and calm',tier:2,tags:['sleep','calm','worried','stressed','sad','lonely'],about:'Slow breathing, remembrance and quiet reflection to unwind.',eps:[['Slow breathing and remembrance',14],['Unwinding the day',18],['Letting go of worry',16],['Night reflection',20],['Quiet reminders',12],['A gentle ending',10]]},
 {id:'history',title:'History of the Ummah',type:'podcast',cat:'History',tier:3,tags:['focus','commute'],about:'Scholars, libraries and trade routes across the centuries.',eps:[['The rightly guided leaders',32],['Libraries of Baghdad',29],['Andalus',35],['Scholars and scientists',30],['Trade routes',26],['Women of knowledge',28]]}
];

HM.NASHEEDS = [
 ['Tala\u2019a al-Badru Alayna',4,['joyful','grateful','family']],
 ['Hasbi Rabbi',5,['worried','sad','hopeful']],
 ['Ya Nabi Salam Alayka',4,['grateful','joyful']],
 ['Asma ul Husna',6,['calm','sleep','hopeful']],
 ['Salawat on the Prophet',3,['calm','repentant','grateful']],
 ['A morning nasheed',3,['joyful','family','commute']],
 ['Serenity of the Soul',2,['calm','sleep','grateful','hopeful'],'serenity-of-the-soul'],
 ['Tasbih of Peace',2,['calm','sleep','grateful','repentant'],'tasbih-of-peace'],
 ['Serene Remembrance',2,['calm','sleep','hopeful','worried'],'serene-remembrance'],
 ['Subhan Allah',2,['calm','grateful','hopeful','joyful'],'subhan-allah'],
 ['Weightless I',2,['calm','focus','sleep'],'weightless-1'],
 ['Weightless II',2,['calm','focus','sleep'],'weightless-2'],
 ['Weightless III',2,['calm','focus','hopeful'],'weightless-3'],
 ['Weightless IV',2,['calm','focus','hopeful'],'weightless-4']
];

HM.LOFI = [
 {title:'Rainy study desk',sub:'Soft chords and rain',preset:0,tags:['focus','calm']},
 {title:'Midnight focus',sub:'Slow pads, low and steady',preset:1,tags:['focus','sleep','calm']},
 {title:'Soft morning',sub:'Warm keys and birdsong air',preset:2,tags:['calm','hopeful','commute']},
 {title:'Quiet library',sub:'Muted piano, gentle crackle',preset:3,tags:['focus','stressed','lonely']}
];

HM.MOODS = [
 {k:'sad',t:'Sad',s:'Gentle company',tier:4,intro:'It is okay to feel low. Here is some gentle company.',surahs:[93,94,12],ic:'M7 15a4 4 0 010-8 5 5 0 019.6 1A3.500 3.500 0 0117 15zM9 18v2M13 18v2'},
 {k:'grateful',t:'Grateful',s:'Say alhamdulillah',tier:2,intro:'Gratitude is worth sitting with. Take your time.',surahs:[55,1,14],ic:'M12 20s-7-4.400-7-10a4 4 0 017-2.600A4 4 0 0119 10c0 5.600-7 10-7 10z'},
 {k:'worried',t:'Worried',s:'Find some calm',tier:1,intro:'Slow down for a moment. One breath at a time.',surahs:[94,93,113],ic:'M4 9c2-2 4-2 6 0s4 2 6 0 3-1 4 0M4 15c2-2 4-2 6 0s4 2 6 0 3-1 4 0'},
 {k:'lonely',t:'Lonely',s:'You are not alone',tier:3,intro:'You are not alone. Here is something to keep you company.',surahs:[93,50,57],ic:'M12 12a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM5 20c.8-3.200 3.500-5 7-5s6.200 1.800 7 5'},
 {k:'hopeful',t:'Hopeful',s:'Look ahead',tier:5,intro:'Hold on to that hope. Here is something to carry it.',surahs:[94,39,12],ic:'M4 18h16M7 18a5 5 0 0110 0M12 6v3M5.500 9.500l1.600 1.600M18.500 9.500l-1.600 1.600'},
 {k:'stressed',t:'Stressed',s:'Slow it all down',tier:4,intro:'Let the pace drop. There is no rush here.',surahs:[1,94,20],ic:'M13 3L5 14h6l-1 7 8-11h-6z'},
 {k:'joyful',t:'Joyful',s:'Celebrate it',tier:2,intro:'Lovely. Let the happiness settle in.',surahs:[55,87,110],ic:'M12 3l1.800 5.200L19 10l-5.200 1.800L12 17l-1.800-5.200L5 10l5.200-1.800z'},
 {k:'repentant',t:'Repentant',s:'Return and renew',tier:3,intro:'Returning is always possible. Start gently.',surahs:[39,110,1],ic:'M4 12a8 8 0 108-8M4 4v5h5'}
];

HM.RECITERS = [
 ['Mishary Alafasy','Kuwait'],['Abdul Basit Abdus Samad','Egypt'],['Saad Al-Ghamdi','Saudi Arabia'],
 ['Maher Al-Muaiqly','Saudi Arabia'],['Abdurrahman As-Sudais','Saudi Arabia'],['Yasser Al-Dosari','Saudi Arabia'],
 ['Mahmoud Khalil Al-Husary','Egypt'],['Nasser Al-Qatami','Saudi Arabia']
];

HM.QUOTES = [
 {label:"QUR'AN",lead:'',quote:"And your Lord inspired the bee, saying: \u2018Take for yourself dwellings in the mountains and in the trees and in that which they construct. Then eat from all the fruits and follow the ways of your Lord made easy.\u2019 There emerges from their bellies a drink of varying colours, in which there is healing for people. Indeed in that is a sign for a people who give thought.",src:'Quran 16:68-69',fs:15,lh:23},
 {label:'HADITH',lead:'Narrated from Ibn Abbas (RA), the Prophet \ufdfa said:',quote:'\u201cHealing is in three things: a gulp of honey, cupping, and cauterisation with fire. But I forbid my Ummah from cauterisation.\u201d',src:'Sahih al-Bukhari 5681',fs:20,lh:29},
 {label:'HADITH',lead:'Aishah (RA) narrated:',quote:'\u201cAllah\u2019s Messenger \ufdfa used to love sweet edible things and honey\u201d',src:'Sahih al-Bukhari 5431; also 5599',fs:22,lh:32}
];

/* ----- tracks ----- */
const T = HM.tracks = {};
const ORDER = HM.order = {quran:[],talk:[],nasheed:[],lofi:[]};
HM.SHOWS.forEach(sh=>{
  sh.eps.forEach((e,i)=>{
    const id='s:'+sh.id+':'+i;
    T[id]={id,title:e[0],sub:sh.title,kind:'talk',type:sh.type,show:sh.id,secs:e[1]*60,tier:sh.tier,tags:sh.tags,ep:i+1};
    if(e[2]){ T[id].img='img/art/'+e[2]+'.jpg'; T[id].book=true; if(e[3]) T[id].secs=e[3]; }
    ORDER.talk.push(id);
  });
});
HM.NASHEEDS.forEach((n,i)=>{const id='n:'+i;T[id]={id,title:n[0],sub:n[3]?'Nasheed':'Nasheed \u00b7 Vocals only',kind:'nasheed',secs:n[1]*60,tier:5,tags:n[2]};if(n[3]){T[id].img='img/art/'+n[3]+'.jpg';T[id].secs=120;}ORDER.nasheed.push(id);});
ORDER.nasheed=ORDER.nasheed.filter(id=>T[id].img).concat(ORDER.nasheed.filter(id=>!T[id].img));
HM.LOFI.forEach((l,i)=>{const id='l:'+i;T[id]={id,title:l.title,sub:'Halal lofi \u00b7 '+l.sub,kind:'lofi',secs:3600,tier:3,tags:l.tags,preset:l.preset,live:true};ORDER.lofi.push(id);});

HM.quranLoaded = false;
HM.surahs = [];
HM.loadQuran = async function(){
  if(HM.quranLoaded) return HM.surahs;
  const r = await fetch('data/quran.json');
  const d = await r.json();
  d.forEach(s=>{
    s.cum=[0];
    s.v.forEach(a=>{
      const letters=a[0].replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF]/g,'').replace(/\s/g,'').length;
      const d2=Math.max(3.5, letters*0.13+1.6);
      s.cum.push(s.cum[s.cum.length-1]+d2);
    });
    s.secs=Math.round(s.cum[s.cum.length-1]);
    const id='q:'+s.n;
    T[id]={id,title:'Surah '+s.tl,sub:s.en+' \u00b7 '+s.v.length+' ayahs',kind:'quran',surah:s.n,secs:s.secs,tier:1,tags:['calm'],ar:s.ar};
    ORDER.quran.push(id);
  });
  HM.surahs=d; HM.quranLoaded=true;
  return d;
};
HM.surah = n => HM.surahs[n-1];

HM.collections = [
 {id:'morning',t:'Morning adhkar',tier:1,cover:'img/collections/morning.jpg',cpos:'50% 60%',f:t=>t.show==='adhkar'||(t.kind==='lofi'&&t.preset===2)},
 {id:'gentle',t:'Gentle Quran start',tier:2,cover:'img/collections/gentle.jpg',cpos:'50% 26%',f:null,ids:()=>[1,93,94,108,112,113,114].map(n=>'q:'+n)},
 {id:'ten',t:'Ten minute reminders',tier:3,cover:'img/collections/ten.jpg',cpos:'50% 68%',f:t=>t.kind==='talk'&&t.secs<=720},
 {id:'kids',t:"Kids' stories",tier:4,f:t=>t.show==='kids'},
 {id:'duas',t:'Duas and adhkar',tier:1,f:t=>t.show==='adhkar'},
 {id:'seerah',t:'Seerah',tier:2,f:t=>t.show==='seerah'},
 {id:'nasheeds',t:'Nasheeds',tier:5,f:t=>t.kind==='nasheed',s:'Vocals and more'},
 {id:'lofi',t:'Halal lofi',tier:3,f:t=>t.kind==='lofi',s:'Study and focus'},
 {id:'podcasts',t:'Podcasts',tier:2,f:t=>t.kind==='talk'}
];
HM.collIds = function(c){
  if(c.ids) return c.ids();
  return Object.keys(T).filter(id=>c.f(T[id]));
};

HM.interestMap = {
 'Quran recitation':t=>t.kind==='quran','Tafsir':t=>t.show==='habits','Seerah':t=>t.show==='seerah','Stories of the Prophets':t=>t.show==='kids'||t.show==='seerah',
 'Duas and adhkar':t=>t.show==='adhkar','Nasheeds':t=>t.kind==='nasheed','Halal lofi':t=>t.kind==='lofi',"Kids' stories":t=>t.show==='kids',
 'Podcasts':t=>t.kind==='talk','Self-improvement':t=>t.show==='habits','History':t=>t.show==='history','Family and parenting':t=>(t.tags||[]).indexOf('family')>=0,
 'Sleep and calm':t=>(t.tags||[]).indexOf('sleep')>=0,'Audiobooks':t=>t.show==='kids','Ramadan':t=>t.show==='ramadan'
};
})();
