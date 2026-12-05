'use strict';
const A={ctx:null,live:[],pad:[],bi:null,
init(){try{if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext,c=this.ctx=new C();this.m=c.createGain();this.m.connect(c.destination);this.mu=c.createGain();this.mu.connect(this.m);this.fx=c.createGain();this.fx.connect(this.m);
const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b;this.w=this.lay('lowpass',420);this.r=this.lay('bandpass',1500);setInterval(()=>this.tick(),90)}this.ctx.resume();this.vol()}catch(e){}},
lay(type,f){const c=this.ctx,s=c.createBufferSource();s.buffer=this.nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;const g=c.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(this.mu);s.start();return{fl,g}},
vol(){if(!this.ctx)return;this.m.gain.value=S.snd?.9:0;this.mu.gain.value=S.mus?.8:0},
note(f,t,v,d,dst){try{const c=this.ctx,o=c.createOscillator(),p=c.createOscillator(),g=c.createGain();o.frequency.value=f;p.type='triangle';p.frequency.value=f*2.005;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);p.connect(g);g.connect(dst);o.start(t);p.start(t);o.stop(t+d);p.stop(t+d)}catch(e){}},
sfx(f){if(this.ctx)this.note(f,this.ctx.currentTime,.3,1.6,this.fx)},
tap(){if(this.ctx)this.note(660,this.ctx.currentTime,.08,.15,this.fx)},
start(b){if(!this.ctx)return;this.stop();const c=this.ctx,t=c.currentTime;this.bi=b;this.w.g.gain.setTargetAtTime(b.w,t,1);this.r.g.gain.setTargetAtTime(b.r,t,1);
[.5,.75,1].forEach(k=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=b.root*k;g.gain.value=0;g.gain.setTargetAtTime(.05,t,2);o.connect(g);g.connect(this.mu);o.start();this.pad.push({o,g})})},
add(f){if(this.ctx)this.live.push({f,n:this.ctx.currentTime+.4,p:[1.2,1.8,2.4,3][this.live.length%4]})},
stop(){if(!this.ctx)return;const t=this.ctx.currentTime;this.live=[];this.bi=null;this.pad.forEach(x=>{x.g.gain.setTargetAtTime(0,t,.3);try{x.o.stop(t+2)}catch(e){}});this.pad=[];this.w.g.gain.setTargetAtTime(0,t,.5);this.r.g.gain.setTargetAtTime(0,t,.5)},
tick(){const c=this.ctx;if(!c||c.state!=='running')return;const T=c.currentTime+.3;for(const s of this.live)while(s.n<T){this.note(s.f,s.n,.1,3,this.mu);s.n+=s.p}
if(this.bi&&Math.random()<.12)this.note(this.bi.root*4*[1,1.125,1.25,1.5][Math.random()*4|0],c.currentTime+Math.random()*.2,.015,.08,this.mu)}};
