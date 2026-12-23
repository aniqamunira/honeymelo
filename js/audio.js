/* Playback engine.
   - lofi tracks: generated live with WebAudio (real sound)
   - tracks with a file in data/audio.json: played with an <audio> element
   - everything else: preview mode, a silent clock so the whole app can be used */
(function(){
const HM = window.HM;

/* ---------- generative halal lofi (no vocals, no drums) ---------- */
const PRESETS = [
 {bpm:70,chords:[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]],rain:.14,crackle:.45},
 {bpm:58,chords:[[57,60,64,67],[53,57,60,64],[50,53,57,60],[52,56,59,62]],rain:.05,crackle:.3},
 {bpm:76,chords:[[65,69,72,76],[62,65,69,72],[67,71,74,77],[60,64,67,71]],rain:0,crackle:.2},
 {bpm:64,chords:[[62,66,69,73],[59,62,66,69],[64,67,71,74],[57,61,64,68]],rain:.03,crackle:.8}
];
const hz = m => 440*Math.pow(2,(m-69)/12);
const Lofi = {
  ctx:null, master:null, timer:null, nextT:0, beat:0, p:null, noiseSrc:null, live:false,
  ensure(){
    if(!this.ctx){
      const AC = window.AudioContext||window.webkitAudioContext; if(!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = 0;
      const lp = this.ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3000; lp.Q.value=.3;
      this.master.connect(lp); lp.connect(this.ctx.destination);
      this.delay = this.ctx.createDelay(1); this.delay.delayTime.value=.42;
      const fb = this.ctx.createGain(); fb.gain.value=.32; this.delay.connect(fb); fb.connect(this.delay);
      const dg = this.ctx.createGain(); dg.gain.value=.5; this.delay.connect(dg); dg.connect(this.master);
      const len = this.ctx.sampleRate*2, buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate), d=buf.getChannelData(0);
      for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
      this.noiseBuf=buf;
    }
    return true;
  },
  start(preset){
    if(!this.ensure()) return;
    this.stop(true);
    const c=this.ctx; if(c.state==='suspended') c.resume();
    this.p=PRESETS[preset%PRESETS.length]; this.beat=0; this.nextT=c.currentTime+.15; this.live=true;
    this.master.gain.cancelScheduledValues(c.currentTime); this.master.gain.setValueAtTime(this.master.gain.value,c.currentTime);
    this.master.gain.linearRampToValueAtTime(.55,c.currentTime+1.5);
    // rain bed
    const g=c.createGain(); g.gain.value=this.p.rain*.5; const bp=c.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=1400; bp.Q.value=.5;
    const src=c.createBufferSource(); src.buffer=this.noiseBuf; src.loop=true; src.connect(bp); bp.connect(g); g.connect(this.master); src.start();
    this.noiseSrc=src; this.rainG=g;
    this.timer=setInterval(()=>this.sched(),180); this.sched();
  },
  stop(quick){
    this.live=false;
    if(this.timer){clearInterval(this.timer);this.timer=null;}
    if(!this.ctx) return;
    const c=this.ctx, t=c.currentTime, ns=this.noiseSrc;
    this.master.gain.cancelScheduledValues(t); this.master.gain.setValueAtTime(this.master.gain.value,t);
    this.master.gain.linearRampToValueAtTime(0,t+(quick?.05:.5));
    if(ns){ try{ns.stop(t+(quick?.06:.6));}catch(e){} this.noiseSrc=null; }
  },
  pause(){ if(this.ctx&&this.live) this.ctx.suspend(); },
  resume(){ if(this.ctx&&this.live) this.ctx.resume(); },
  sched(){
    const c=this.ctx, bd=60/this.p.bpm;
    while(this.nextT < c.currentTime+.9){
      const t=this.nextT, b=this.beat, ch=this.p.chords[Math.floor(b/8)%this.p.chords.length];
      if(b%8===0) ch.forEach((m,k)=>this.pad(hz(m)*(k===0?.5:1),t,bd*8.5,k));
      if(Math.random()<.55){
        const note=ch[Math.floor(Math.random()*ch.length)]+12+(Math.random()<.25?12:0);
        this.pluck(hz(note),t+(Math.random()<.4?bd*.5:0),Math.random()<.5);
      }
      if(Math.random()<this.p.crackle*.6) this.tick(t+Math.random()*bd);
      this.nextT+=bd; this.beat++;
    }
  },
  pad(f,t,dur,k){
    const c=this.ctx, g=c.createGain(), lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900;
    [['triangle',0],['sine',k%2?6:-6]].forEach(([type,det])=>{
      const o=c.createOscillator(); o.type=type; o.frequency.value=f; o.detune.value=det; o.connect(lp); o.start(t); o.stop(t+dur+1.4);
    });
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.075,t+1.4); g.gain.setValueAtTime(.075,t+dur-.5); g.gain.linearRampToValueAtTime(0,t+dur+1.2);
    lp.connect(g); g.connect(this.master);
  },
  pluck(f,t,toDelay){
    const c=this.ctx, o=c.createOscillator(), g=c.createGain(); o.type='sine'; o.frequency.value=f;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.09,t+.012); g.gain.exponentialRampToValueAtTime(.0008,t+1.6);
    o.connect(g); g.connect(this.master); if(toDelay) g.connect(this.delay); o.start(t); o.stop(t+1.7);
  },
  tick(t){
    const c=this.ctx, s=c.createBufferSource(); s.buffer=this.noiseBuf; const g=c.createGain(), hp=c.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=2500;
    g.gain.setValueAtTime(.03+Math.random()*.03,t); g.gain.exponentialRampToValueAtTime(.0005,t+.025);
    s.connect(hp); hp.connect(g); g.connect(this.master); s.start(t,Math.random()*1.5,.04);
  }
};

/* ---------- player ---------- */
const P = HM.player = {
  queue:[], i:-1, playing:false, pos:0, rate:1, repeat:'off', shuffle:false,
  sleepAt:null, sleepEnd:false, holdAyah:null, fileMap:{}, audio:null, _l:[], _last:0, _lastSave:0,
  on(fn){ this._l.push(fn); },
  emit(t){ this._l.forEach(f=>{try{f(t);}catch(e){console.error(e);}}); },
  get track(){ return HM.tracks[this.queue[this.i]]||null; },
  get dur(){ const t=this.track; return t?t.secs:0; },
  async loadFiles(){ try{ const r=await fetch('data/audio.json'); if(r.ok) this.fileMap=await r.json(); }catch(e){} },
  mode(t){ t=t||this.track; if(!t) return 'none'; if(t.kind==='lofi') return 'lofi'; if(this.fileMap[t.id]||(t.url&&!t.urlBad)) return 'file'; return 'preview'; },
  setQueue(ids,i,autoplay){
    this.queue=ids.slice(); this.i=i||0; this.holdAyah=null;
    this.load(autoplay!==false);
  },
  load(autoplay){
    const t=this.track; this.stopOutputs(); this.pos=0;
    if(!t){ this.playing=false; this.emit('state'); return; }
    HM.store.recent(t.id);
    const m=this.mode(t);
    if(m==='file'){
      if(!this.audio){ this.audio=new Audio(); this.audio.addEventListener('ended',()=>this.ended()); this.audio.addEventListener('error',()=>this.streamFailed()); }
      this.audio.src=this.fileMap[t.id]||t.url; this._stall=0; this.audio.playbackRate=this.rate;
      const resume=HM.store.s.progress[t.id]; if(resume&&resume<t.secs-5) this.audio.currentTime=resume;
    }
    const prog=HM.store.s.progress[t.id]; if(prog&&prog<t.secs-5&&m!=='lofi') this.pos=prog;
    this.playing=false; this.emit('state');
    if(autoplay) this.play();
  },
  streamFailed(){ const t=this.track; if(!t||!t.url||this.fileMap[t.id]||t.urlBad) return; t.urlBad=true; try{this.audio.pause();}catch(e){} this._last=performance.now(); this.emit('state'); },
  stopOutputs(){ Lofi.stop(true); if(this.audio){ try{this.audio.pause();}catch(e){} } },
  play(){
    const t=this.track; if(!t) return;
    const m=this.mode(t); this.playing=true;
    if(m==='lofi'){ if(Lofi.live&&Lofi.ctx) Lofi.resume(); else Lofi.start(t.preset); }
    else if(m==='file'&&this.audio){ this.audio.play().catch(err=>{ if(t.url&&!this.fileMap[t.id]&&!(err&&err.name==='NotAllowedError')){ this.streamFailed(); this.playing=true; } else this.playing=false; this.emit('state'); }); }
    this.emit('state');
  },
  pause(){ this.playing=false; const m=this.mode(); if(m==='lofi') Lofi.pause(); else if(m==='file'&&this.audio) this.audio.pause(); this.saveProg(); this.emit('state'); },
  toggle(){ this.playing?this.pause():this.play(); },
  seek(s){
    const t=this.track; if(!t) return; s=Math.max(0,Math.min(t.secs-.5,s)); this.pos=s;
    if(this.mode()==='file'&&this.audio) this.audio.currentTime=s;
    this.emit('tick');
  },
  skip(d){ this.seek(this.pos+d); },
  next(auto){
    if(!this.queue.length) return;
    if(this.repeat==='one'&&auto){ this.seek(0); this.play(); return; }
    let n=this.i+1;
    if(this.shuffle&&this.queue.length>1){ do{ n=Math.floor(Math.random()*this.queue.length);}while(n===this.i); }
    if(n>=this.queue.length){ if(this.repeat==='all'||!auto){ n=0; } else { this.pause(); this.pos=0; this.emit('state'); return; } }
    this.i=n; this.holdAyah=null; this.load(true);
  },
  prev(){
    if(this.pos>4||this.i<=0){ this.seek(0); return; }
    this.i--; this.load(true);
  },
  jump(i){ this.i=i; this.holdAyah=null; this.load(true); },
  ended(){
    if(this.sleepEnd){ this.sleepEnd=false; this.sleepAt=null; this.pause(); this.pos=0; this.emit('state'); return; }
    this.next(true);
  },
  setRate(r){ this.rate=r; if(this.audio) this.audio.playbackRate=r; this.emit('state'); },
  setSleep(v){
    this.sleepAt=null; this.sleepEnd=false;
    if(v==='end') this.sleepEnd=true; else if(v) this.sleepAt=Date.now()+v*60000;
    this.emit('state');
  },
  saveProg(){ const t=this.track; if(!t||t.kind==='lofi') return; HM.store.s.progress[t.id]=this.pos>=t.secs-3?0:Math.floor(this.pos); HM.store.save(); },
  /* Qur'an helpers */
  ayahAt(pos){
    const t=this.track; if(!t||t.kind!=='quran') return -1; const s=HM.surah(t.surah), c=s.cum;
    let lo=0, hi=s.v.length-1; while(lo<hi){ const m=(lo+hi+1)>>1; if(c[m]<=pos) lo=m; else hi=m-1; }
    return lo;
  },
  get ayah(){ return this.ayahAt(this.pos); },
  playAyah(n,surahNo){
    const id='q:'+surahNo;
    if(!this.track||this.track.id!==id){ this.setQueue([id],0,false); }
    const s=HM.surah(surahNo); this.seek(s.cum[n]); this.play();
  },
  tick(){
    const now=performance.now(), dt=Math.min(1,(now-this._last)/1000); this._last=now;
    if(!this.playing||!this.track) return;
    const t=this.track, m=this.mode();
    if(m==='file'&&this.audio&&t.url&&!this.fileMap[t.id]&&this.audio.readyState===0&&this.playing&&(this._stall=(this._stall||0)+dt)>6){ this.streamFailed(); }
    if(m==='file'&&this.audio&&this.mode()==='file'){ this.pos=this.audio.currentTime; if(this.audio.duration&&isFinite(this.audio.duration)) t.secs=Math.round(this.audio.duration); }
    else this.pos+=dt*this.rate;
    // listening stats
    HM.store.addListen(dt);
    // hold-to-repeat an ayah
    if(t.kind==='quran'&&this.holdAyah!=null){
      const s=HM.surah(t.surah), a=this.holdAyah;
      if(this.pos>=s.cum[a+1]||this.pos<s.cum[a]-.2){ this.pos=s.cum[a]; this.holdCount=(this.holdCount||1)+1; }
    }
    if(this.pos>=t.secs){
      if(m==='lofi'){ this.pos=0; }
      else { this.pos=t.secs; this.saveProg(); this.ended(); return; }
    }
    if(this.sleepAt&&Date.now()>=this.sleepAt){ this.sleepAt=null; this.pause(); this.emit('state'); HM.ui&&HM.ui.toast('Sleep timer finished'); return; }
    if(now-this._lastSave>5000){ this._lastSave=now; this.saveProg(); }
    this.emit('tick');
  }
};
P._last=performance.now();
setInterval(()=>P.tick(),250);
HM.Lofi=Lofi;
})();
