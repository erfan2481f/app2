'use strict';
const KEY='shabtab_v1',$=s=>document.querySelector(s),ui=$('#ui'),cv=$('#c'),cx=cv.getContext('2d');
const fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),clamp=v=>Math.max(-1,Math.min(1,v));
const def={xp:0,snd:true,mus:true,vib:true,touch:false,streak:0,last:0,ach:{},st:{awake:0,plays:0,biomes:0,daily:0,tilt:0,time:0},done:{},seen:0,pro:false,dm:{d:0,n:0,got:0}};
let S=JSON.parse(JSON.stringify(def));
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&typeof r==='object'){Object.assign(S,r);S.st=Object.assign({},def.st,r.st);S.dm=Object.assign({},def.dm,r.dm);if(!S.ach||typeof S.ach!=='object')S.ach={};if(!S.done||typeof S.done!=='object')S.done={}}}catch(e){}
for(const k of['xp','streak','last','seen'])if(!Number.isFinite(S[k]))S[k]=0;for(const k in def.st)if(!Number.isFinite(S.st[k]))S.st[k]=0;for(const k in def.dm)if(!Number.isFinite(S.dm[k]))S.dm[k]=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const lvl=()=>Math.floor(Math.sqrt(S.xp/40))+1;
const dkey=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate(),today=()=>dkey(new Date());
const vib=ms=>{if(S.vib)try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const rng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const B=[{n:'جنگل شب‌تاب',e:'🌲',f:'#9dffb0',c:['#061a14','#0e4a34'],root:196,sc:[0,2,4,7,9],seeds:5,w:.05,r:0,em:['🍄','🌿','🌸','🪻','🌱']},
{n:'دریاچه‌ی آینه‌ای',e:'🪷',f:'#8fdcff',c:['#06142a','#0d4a70'],root:220,sc:[0,3,5,7,10],seeds:7,w:.02,r:.12,em:['🪷','🐸','🌾','🐚','💧','🦢','🌊']},
{n:'غار بلورین',e:'💎',f:'#d9a8ff',c:['#12062a','#47106e'],root:174.6,sc:[0,2,3,7,8],seeds:9,w:.03,r:.05,em:['💎','🔮','🦇','🪨','⭐','🌙','🕯️','🦋','✨']}];
const ACH=[['جرقه','اولین جوانه را بیدار کن',()=>S.st.awake>=1],['باغبان','۲۵ جوانه',()=>S.st.awake>=25],['جادوگر جنگل','۱۰۰ جوانه',()=>S.st.awake>=100],['اولین شکوفه','یک دنیا را کامل کن',()=>Object.keys(S.done).length>=1],['سه‌گانه','هر سه دنیا',()=>Object.keys(S.done).length>=3],['مسافر','۵ بار بازی',()=>S.st.plays>=5],['روزانه','مرحله‌ی روزانه',()=>S.st.daily>=1],['پیوسته','استریک ۳ روز',()=>S.streak>=3],['وفادار','استریک ۷ روز',()=>S.streak>=7],['ستاره‌ی ۵','رسیدن به سطح ۵',()=>lvl()>=5],['آرام‌جان','۱۰ دقیقه آرامش',()=>S.st.time>=600],['شیب‌باز','با شیب گوشی هدایت کن',()=>S.st.tilt>=1]];
let G=null,W=0,H=0,hasTilt=false,tilt={x:0,y:0},tgt={x:0,y:0},paused=true,lt=0,rr=0,tut=0,tt=0;
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>t.style.opacity=0,2200)};
function gain(n){const o=lvl();S.xp+=n;if(lvl()>o)toast('سطح '+fa(lvl())+' ✨');chk()}
function chk(){for(let i=0;i<ACH.length;i++)if(!S.ach[i]&&ACH[i][2]()){S.ach[i]=1;S.xp+=25;toast('🏅 '+ACH[i][0])}}
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();
addEventListener('deviceorientation',e=>{if(e.gamma==null||e.beta==null)return;hasTilt=true;tilt.x=clamp(e.gamma/22);tilt.y=clamp((e.beta-45)/22);if(Math.abs(e.gamma)>12&&G&&!S.st.tilt){S.st.tilt=1;chk()}});
const ptr=e=>{tgt.x=e.clientX;tgt.y=e.clientY-40};cv.addEventListener('pointerdown',ptr);cv.addEventListener('pointermove',ptr);
const tiltMode=()=>hasTilt&&!S.touch;
const unlocked=i=>i===0||S.done[i-1]||S.pro;
function go(bi,daily){if(!unlocked(bi)){toast('اول دنیای قبلی را کامل کن 🔒');return}
const b=B[bi],r=daily?rng(today()+bi*7):Math.random.bind(Math),seeds=[];
for(let i=0;i<b.seeds;i++){let x,y,k=0;do{x=60+r()*(W-120);y=130+r()*(H-260);k++}while(k<40&&seeds.some(s=>Math.hypot(s.x-x,s.y-y)<95));seeds.push({x,y,p:0,on:0,e:b.em[i%b.em.length],f:b.root*Math.pow(2,b.sc[i%5]/12)*(i>4?2:1),ph:r()*6})}
G={bi,daily,seeds,x:W/2,y:H*.8,vx:0,vy:0,t:0,aw:0,parts:[],tr:[],fin:0};tgt.x=G.x;tgt.y=G.y;
const t=today();if(S.last!==t){S.streak=S.last===dkey(new Date(Date.now()-864e5))?S.streak+1:1;S.last=t}
if(S.dm.d!==t)S.dm={d:t,n:0,got:0};S.st.plays++;chk();save();A.start(b);hud();paused=false;
if(!S.seen){paused=true;tut=0;ui.innerHTML+=tutH()}}
const hud=()=>{const b=B[G.bi];ui.innerHTML=`<div class=hud><button class=ib data-a=pause>⏸</button><div class=hn>${b.e} ${b.n}${G.daily?' · روزانه':''}</div><div class=ib id=hp style="display:grid;place-items:center;font-size:15px">${fa(G.aw)}/${fa(b.seeds)}</div></div>`};
const TUT=['📱 گوشی را کج کن تا گروه شب‌تاب‌ها حرکت کنند. (اگر شیب‌سنج نداری، با انگشت هدایتشان کن.)','🌱 نزدیک جوانه‌های کم‌نور آرام بمان تا بیدار شوند. حرکت تند، بیدار شدن را کند می‌کند.','🎶 هر جوانه یک نت می‌نوازد. همه را بیدار کن تا جنگل شکوفا شود. باد هم گاهی هلت می‌دهد!'];
const tutH=()=>`<div class="scr mid" style="background:rgba(4,14,12,.55)"><div class=card style="text-align:center;line-height:2">${TUT[tut]}</div><button class=btn data-a=tut>${tut<2?'بعدی':'بزن بریم'} (${fa(tut+1)}/۳)</button></div>`;
function awaken(s){const b=B[G.bi];s.on=1;G.aw++;S.st.awake++;S.dm.n++;A.sfx(s.f*2);A.add(s.f);burst(s.x,s.y,b.f,26);vib(25);gain(5);
if(S.dm.n>=10&&!S.dm.got){S.dm.got=1;gain(100);toast('🎁 ماموریت روزانه: ۱۰۰ XP')}
const h=$('#hp');if(h)h.textContent=fa(G.aw)+'/'+fa(b.seeds);
if(G.aw>=b.seeds){G.fin=1;S.done[G.bi]=1;S.st.biomes=Object.keys(S.done).length;if(G.daily)S.st.daily++;gain(G.daily?60:40);vib(80);for(let i=0;i<6;i++)setTimeout(()=>A.sfx(b.root*2*Math.pow(2,b.sc[i%5]/12)),i*160);setTimeout(()=>{if(G&&G.fin){paused=true;sEnd()}},2200)}save()}
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*140;G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}}
function upd(dt){const g=G,b=B[g.bi];g.t+=dt;S.st.time+=dt;
if(tiltMode()){g.vx+=tilt.x*900*dt;g.vy+=tilt.y*900*dt;g.vx*=1-2.4*dt;g.vy*=1-2.4*dt}else{g.vx+=((tgt.x-g.x)*30-g.vx*7)*dt;g.vy+=((tgt.y-g.y)*30-g.vy*7)*dt}
const Wd=(18+g.bi*35)*6;g.vx+=Math.cos(g.t*.5+1)*Wd*dt;g.vy+=Math.sin(g.t*.37)*Wd*dt;
g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.x<20){g.x=20;g.vx*=-.4}if(g.x>W-20){g.x=W-20;g.vx*=-.4}if(g.y<90){g.y=90;g.vy*=-.4}if(g.y>H-30){g.y=H-30;g.vy*=-.4}
const sp=Math.hypot(g.vx,g.vy);g.tr.unshift({x:g.x,y:g.y});if(g.tr.length>30)g.tr.pop();
for(const s of g.seeds)if(!s.on){if(Math.hypot(s.x-g.x,s.y-g.y)<75){s.p+=dt/(sp<260?1.1:3.5);if(s.p>=1)awaken(s)}else s.p=Math.max(0,s.p-dt*.5)}
g.parts=g.parts.filter(p=>(p.l-=dt*.9)>0);for(const p of g.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97}}
function glow(x,y,r,c,a){const q=cx.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,c+'00');cx.globalAlpha=a;cx.fillStyle=q;cx.beginPath();cx.arc(x,y,r,0,6.29);cx.fill();cx.globalAlpha=1}
function draw(){const g=G,b=B[g.bi],q=cx.createLinearGradient(0,0,0,H);q.addColorStop(0,b.c[0]);q.addColorStop(1,b.c[1]);cx.fillStyle=q;cx.fillRect(0,0,W,H);
cx.globalCompositeOperation='lighter';
for(let i=0;i<28;i++){const x=(i*97.3+g.t*(5+i%5))%W,y=(i*61.7+Math.sin(g.t*.3+i)*30+H)%H;glow(x,y,10+i%4*4,b.f,.08)}
for(const s of g.seeds){const f=Math.sin(g.t*2+s.ph);glow(s.x,s.y,s.on?80:30+s.p*40,b.f,s.on?.45:.12+s.p*.5);if(!s.on&&s.p>0){cx.strokeStyle=b.f;cx.lineWidth=3;cx.beginPath();cx.arc(s.x,s.y,28,-1.57,-1.57+s.p*6.28);cx.stroke()}}
cx.globalCompositeOperation='source-over';cx.textAlign='center';cx.textBaseline='middle';
for(const s of g.seeds){cx.globalAlpha=s.on?1:.35+s.p*.6;cx.font=(s.on?38:22)+'px serif';cx.fillText(s.e,s.x,s.y-(s.on?f2(g,s):0))}cx.globalAlpha=1;
cx.globalCompositeOperation='lighter';
for(let i=0;i<14;i++){const t=g.tr[Math.min(i*2,g.tr.length-1)];if(!t)continue;const a=g.t*3+i*1.7;glow(t.x+Math.cos(a)*(6+i),t.y+Math.sin(a*1.3)*(6+i),9-i*.35,i%3?'#ffe27a':b.f,.9)}
glow(g.x,g.y,46,'#fff6b0',.55);
for(const p of g.parts)glow(p.x,p.y,8,p.c,p.l);cx.globalCompositeOperation='source-over'}
const f2=(g,s)=>Math.sin(g.t*2+s.ph)*4;
function loop(t){const dt=Math.min((t-lt)/1000||0,.05);lt=t;if(G){if(!paused)upd(dt);draw()}requestAnimationFrame(loop)}requestAnimationFrame(loop);
const lv=()=>{const l=lvl(),a=40*(l-1)*(l-1),n=40*l*l;return Math.round((S.xp-a)/(n-a)*100)};
function sStart(){ui.innerHTML=`<div class="scr mid"><h1>✨ شب‌تاب ✨</h1><p class=sub>با نور، جنگل را بیدار کن<br>با گوشی کج کن و موسیقی بساز</p><button class=btn data-a=begin>شروع</button></div>`}
function sHome(){G=null;const t=today();if(S.dm.d!==t)S.dm={d:t,n:0,got:0};const di=t%3;
ui.innerHTML=`<div class=scr><h1>✨ شب‌تاب</h1><p class=sub>سطح ${fa(lvl())} · 🔥 استریک ${fa(S.streak)} روز</p>
<div class=bar><i style="width:${lv()}%"></i></div>
${B.map((b,i)=>`<button class="card ${unlocked(i)?'':'lock'}" data-a=play data-v=${i}>${unlocked(i)?b.e:'🔒'} ${b.n}<small>${fa(b.seeds)} جوانه ${S.done[i]?'· ✅ شکوفا':''}</small></button>`).join('')}
<button class=card data-a=daily data-v=${di}>🌟 مرحله‌ی روزانه · ${B[di].n}<small>ماموریت امروز: ${fa(Math.min(S.dm.n,10))}/۱۰ جوانه ${S.dm.got?'✅':'(پاداش ۱۰۰ XP)'}</small></button>
<div class=row><button class=card data-a=prof>🏅 پروفایل</button><button class=card data-a=set>⚙️ تنظیمات</button></div></div>`}
function sProfile(){ui.innerHTML=`<div class=scr><h1>🏅 پروفایل</h1><p class=sub>سطح ${fa(lvl())} · ${fa(S.xp)} XP · استریک ${fa(S.streak)} روز</p><div class=bar><i style="width:${lv()}%"></i></div>
<h2>آمار</h2><div class=card>🌱 جوانه‌های بیدارشده: ${fa(S.st.awake)}<br>🎮 دفعات بازی: ${fa(S.st.plays)}<br>🌍 دنیاهای کامل: ${fa(Object.keys(S.done).length)}/۳<br>⏱ زمان آرامش: ${fa(Math.floor(S.st.time/60))} دقیقه</div>
<h2>نشان‌ها (${fa(Object.keys(S.ach).length)}/${fa(ACH.length)})</h2><div class=grid>${ACH.map((a,i)=>`<div class="ac ${S.ach[i]?'on':''}"><b>${S.ach[i]?'🏅':'🔒'} ${a[0]}</b><br>${a[1]}</div>`).join('')}</div>
<button class=btn data-a=home style="margin-top:16px">بازگشت</button></div>`}
function sSet(){const o=(k,t)=>`<button class=card data-a=${k}>${t}: ${S[k]?'روشن ✅':'خاموش ⛔'}</button>`;
ui.innerHTML=`<div class=scr><h1>⚙️ تنظیمات</h1><p class=sub>&nbsp;</p>${o('snd','🔊 صدا')}${o('mus','🎵 موسیقی')}${o('vib','📳 لرزش')}<button class=card data-a=ctl>🎮 کنترل: ${S.touch?'لمسی':'شیب گوشی (خودکار)'}</button>
<button class=card data-a=reset>${rr?'⚠️ مطمئنی؟ دوباره بزن تا همه‌چیز پاک شود':'🗑 بازنشانی پیشرفت'}</button><button class=btn data-a=home>بازگشت</button></div>`}
const sPause=()=>{paused=true;ui.innerHTML+=`<div class="scr mid"><h1>⏸ مکث</h1><p class=sub>&nbsp;</p><button class=btn data-a=resume>ادامه</button><button class=card data-a=leave style="text-align:center">خانه</button></div>`};
function sEnd(){const b=B[G.bi];A.stop();ui.innerHTML=`<div class="scr mid"><h1>${b.e} شکوفا شد!</h1><p class=sub>جنگل با نور تو زنده شد ✨<br>سطح ${fa(lvl())} · ${fa(S.xp)} XP</p><button class=btn data-a=play data-v=${G.bi}>دوباره</button><button class=card data-a=home style="text-align:center">خانه</button></div>`}
const tog=k=>()=>{S[k]=!S[k];A.vol();save();sSet()};
const act={begin:()=>{A.init();try{DeviceOrientationEvent.requestPermission&&DeviceOrientationEvent.requestPermission().catch(()=>{})}catch(e){}sHome()},home:()=>{A.stop();sHome()},prof:sProfile,set:sSet,play:v=>go(+v,0),daily:v=>go(+v,1),pause:sPause,resume:()=>{hud();paused=false},leave:()=>{A.stop();sHome()},
tut:()=>{if(++tut>2){S.seen=1;save();hud();paused=false}else{hud();ui.innerHTML+=tutH()}},snd:tog('snd'),mus:tog('mus'),vib:tog('vib'),ctl:()=>{S.touch=!S.touch;save();sSet()},
reset:()=>{if(!rr){rr=1}else{S=JSON.parse(JSON.stringify(def));rr=0;save()}sSet()}};
ui.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(!t)return;A.tap();const f=act[t.dataset.a];if(f)f(t.dataset.v)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(G&&!G.fin&&!paused)sPause();try{A.ctx&&A.ctx.suspend()}catch(e){}}else try{A.ctx&&A.ctx.resume()}catch(e){}});
chk();sStart();
