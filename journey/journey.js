/* Synchronous chapter titles for four silent reels. Times are on one
   continuous 24 fps timeline. The second time in each row is the still
   to use for chapter links and reduced motion. Keep in sheet order. */
(() => {
'use strict';
const stage=$('#stage'),frame=$('#frame'),board=$('#macro'),watch=$('#watch'),cuts=$('#cuts'),voice=$('#voice');
const elapsed=$('#time'),bar=$('#scrub'),section=$('#journey');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const end=51;
const december=['12 月','December'];
// Start, landing, hash, year, period, event, outcome, delay until outcome.
const script=[
 [0,0,'mechanical',2024,['9 月','September'],['同济大学 · 机械大类入学','Mechanical engineering at Tongji University'],['机械与能源工程学院','School of Mechanical Engineering'],.48],
 [3.4,5,'transfer',2025,['',''],['转入微电子科学与工程专业','Transfer to Microelectronics Science and Engineering'],['同济大学电子与信息工程学院','School of Electronics and Information Engineering'],.62],
 [6.5,10.7,'navigation',2026,['春季','Spring'],['中德学院 · 机器人路径规划实习','Robot motion planning internship'],['靳文瑞老师指导 · 扩散模型轨迹生成与强化学习导航','Sino-German College · Trajectory generation and navigation with Wenrui Jin'],1.4,['路径规划示意','Illustrative route']],
 [11.5,14.9,'cpu117',2026,['夏季','Summer'],['带队设计 CPU117 六级流水线处理器','Team lead · Six-stage CPU117 processor'],['集创赛 SoC 赛道 · 省级二等奖','IC Design Competition · Provincial second prize in the SoC track'],1.95],
 [16,19.5,'modeling',2026,['9 月','September'],['全国大学生数学建模竞赛 · 干扰源定位','Mathematical modeling · Radio interference localization'],['五次测向，覆盖半径缩至 10.69 米 · 省级二等奖','Five bearings narrowed the radius to 10.69 m · Provincial second prize'],2.35],
 [20,23.48,'distillation',2026,['秋季','Fall'],['皮肤镜图像分类 · 多教师知识蒸馏','Multi-teacher distillation for dermoscopic images'],['三个教师模型，六张参考图 · AI + 医学赛道优胜奖','Three teachers, six reference images · Merit award in AI and Medicine'],1.35],
 [24,27.4,'antenna',2026,['',''],['天线设计与计算电磁学','Antenna design and computational electromagnetics'],['童美松教授指导 · 参与 AI 辅助天线设计与论文撰写','AI-assisted antenna design and manuscript preparation with Prof. Mei Song Tong'],.88,['半波振子方向图示意','Half-wave dipole pattern · Illustration']],
 [28,31.4,'stream72',2026,['11 月','November'],['嵌入式大赛 · 蜂鸟 E203 上的 KWT-1 加速器','KWT-1 accelerator for Hummingbird E203'],['12 项仿真全部通过 · 152,064 个写回字逐位一致','All 12 simulations passed · 152,064 output words matched bit for bit'],1.95],
 [32,35.59,'metal',2026,december,['KWT-1 赛后重构 · Stream72','Stream72 · Redesign of the KWT-1 accelerator'],['72 块加速器 SRAM 宏 · 完成整芯片布局布线','72 accelerator SRAM macros · Full-chip placement and routing complete'],1.56],
 [36,40.45,'optics',2026,december,['光学超表面逆设计 · 条件扩散','Inverse design of optical metasurfaces'],['两步去噪生成 64 × 64 图案 · RCWA 复核 13 个候选结构','Two denoising steps per 64 × 64 pattern · 13 designs checked with RCWA'],1.88,['MetaGen B2  ·  38 号候选','MetaGen B2  ·  Candidate 38']],
 [41,44.3,'placement',2026,december,['CPU117 赛后重构 · 六级改七级','CPU117 redesign · From six stages to seven'],['取指拆为两级 · IF1 发出请求，IF2 接收指令','Instruction fetch split into IF1 for requests and IF2 for responses'],1.77],
 [45.15,50.87,'layout',2026,december,['CPU117 七级处理器 · 布局布线','Seven-stage CPU117 · Placed and routed'],['23 组程序通过 · 版图通过 DRC 和 LVS 检查','23 test programs passed · DRC and LVS clean'],2.58,['版图分层渲染','Layout rendering']]
];
const reels=[
 [0,16,'years'],[16,32,'fieldwork'],[32,41,'december'],[41,51,'cpu117-finale']
].map(([start,finish,file])=>({start,finish,file}));
const chapter=t=>script.reduce((k,c,j)=>t>=c[0]?j:k,0);
const clamp=x=>Math.min(1,Math.max(0,x)),stamp=t=>'0:'+String(Math.floor(t+.001)).padStart(2,'0');
const aliases={compute:'cpu117',inverter:'transfer',transistor:'layout',waves:'optics',award:'cpu117'};
const hashIndex=key=>script.findIndex(c=>c[2]===(aliases[key]??key));
let pausedAt=null,raf=0,last=0,pos=0,which=-1,auto=false,manual=false,off=true;
let travel=1,top=0,H=0,active=null;
const request=()=>{if(!raf)raf=requestAnimationFrame(paint)};
function measure(){
 H=stage.clientHeight;
 top=section.getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=Math.max(1,section.offsetHeight-H);
 request()
}
function player(){
 const label=auto?tr('暂停','Pause'):pos>end-.1?tr('重播','Replay'):pos<.1?tr('播放历程','Play'):tr('继续','Resume');
 if(watch.textContent!==label)watch.textContent=label;
 watch.setAttribute('aria-pressed',String(auto))
}
const date=c=>[c[3],pair(c[4])].filter(Boolean).join(' · ');
function controls(){
 player();which=-1;
 cuts.innerHTML=script.map((c,i)=>{
  const title=date(c)+' · '+pair(c[5]);
  return '<button type="button" data-stop="'+i+'" style="--at:'+(100*c[0]/end)+'%" title="'+title+'" aria-label="'+title+'"><span></span></button>'
 }).join('');
 bar.setAttribute('aria-label',tr('历程进度','Journey position'))
}
function caption(t,i){
 const c=script[i],since=t-c[0],left=(script[i+1]?.[0]??end+1)-t;
 if(which!==i){
  voice.innerHTML='<div class="year">'+c[3]+'<span>'+pair(c[4])+'</span></div><div class="event"><h2>'+pair(c[5])+'</h2><p>'+pair(c[6])+'</p></div>';
  $('#credit').textContent=c[8]?pair(c[8]):'';
  board.style.backgroundPosition=(i%4*100/3)+'% '+(Math.floor(i/4)*50)+'%';
  [...cuts.children].forEach((b,k)=>b.setAttribute('aria-current',i===k?'step':'false'));
  which=i
 }
 const a=auto?clamp(Math.min(i?since:1,left)*4.4):1;
 const r=auto?clamp((since-c[7])/.36):1;
 voice.style.opacity=a;$('#credit').style.opacity=a;
 voice.style.setProperty('--reveal',r);
 const code=stamp(t)+' / '+stamp(end);
 if(code!==elapsed.textContent)elapsed.textContent=code;
 bar.style.setProperty('--done',100*t/end+'%');
 if(!manual)bar.value=t.toFixed(2);
 if(!auto)player()
}
function stop(){
 pausedAt=pos;auto=false;last=0;active?.video?.pause();player();request()
}
function seek(t){
 pos=Math.min(end,Math.max(0,t));
 if(!auto)pausedAt=pos;
 scrollTo({top:top+travel*pos/end,behavior:'instant'});off=false;
 present(pos,true);request()
}
function start(){
 const current=pausedAt??pos;
 auto=true;
 seek(current>end-.1||scrollY<top-3||scrollY>top+travel+3?0:current);
 pausedAt=null;last=0;player();request()
}
function gotoStop(i,play=false){
 if(!script[i])return;
 stop();measure();seek(script[i][1]);
 if(play&&!motion.matches)start()
}
// Project buttons outside the reel retain their original numeric targets.
window.gotoStop=(i,play=false)=>gotoStop(i===5?8:i===6?11:i,play);
cuts.addEventListener('click',e=>{
 const b=e.target.closest('[data-stop]');if(!b)return;
 e.stopPropagation();gotoStop(+b.dataset.stop)
});
watch.onclick=()=>auto?stop():start();
bar.onpointerdown=()=>{stop();manual=true};
bar.oninput=()=>{stop();seek(+bar.value)};
bar.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();stop();seek(pos+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1))
};
for(const ev of ['pointerup','pointercancel','blur'])addEventListener(ev,()=>{manual=false});
for(const ev of ['wheel','touchstart','pointerdown','keydown'])addEventListener(ev,e=>{
 // Focusing a sticky header can scroll the viewport. Preserve an explicit
 // seek until the viewer takes control of scrolling again.
 if(ev!=='wheel'&&(watch.contains(e.target)||e.target===$('#lang')||e.target===bar||
    ev==='keydown'&&['Tab','Shift'].includes(e.key)))return;
 if(auto)stop();
 pausedAt=null
},{passive:true});
// Retain the next reel ahead of a cut, but avoid fetching the whole film
// on a visit to the profile. The contact sheet also covers non-video clients.
function prepare(reel){
 if(reel.video||reel.failed)return;
 const v=document.createElement('video');reel.video=v;
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';
 v.setAttribute('aria-hidden','true');v.className='journey-film';
 v.onerror=()=>{reel.failed=true;v.remove();request()};
 v.onloadedmetadata=v.onloadeddata=v.onseeked=v.onended=v.oncanplay=request;
 v.src='journey/'+reel.file+'.mp4';
 frame.append(v)
}
function present(t,force=false){
 const still=motion.matches&&!auto&&!manual;
 const r=reels.find(x=>t<x.finish)||reels.at(-1);
 if(active!==r){
  active?.video?.pause();active?.video?.classList.remove('loaded');
  active=r;force=true
 }
 if(still){
  r.wanted=null;r.video?.pause();r.video?.classList.remove('loaded');return
 }
 prepare(r);
 if(auto&&r.finish-t<5){
  const next=reels[reels.indexOf(r)+1];if(next)prepare(next)
 }
 const v=r.video;if(!v||r.failed)return;
 const i=chapter(t);
 // A paused timeline should land on visible footage even within a dip to black.
 const safe=auto||force?t:Math.min((script[i+1]?.[0]??end+1)-.29,Math.max(t,
  [0,1,11].includes(i)?t:script[i][0]+.25));
 const u=Math.min(r.finish-r.start-1/24,Math.max(0,safe-r.start));
 // A seek requested before metadata is ready is replayed on loadedmetadata.
 if(force)r.wanted=u;
 if(v.readyState<1)return;
 if(!auto)r.wanted=u;
 if(r.wanted!=null && (force||!v.seeking)){
  const goal=r.wanted;r.wanted=null;
  if(Math.abs(v.currentTime-goal)>.026)v.currentTime=goal
 }
 if(v.readyState>=2&&Math.abs(v.currentTime-u)<.16)v.classList.add('loaded');
 else if(Math.abs(v.currentTime-u)>.42)v.classList.remove('loaded');
 if(auto&&v.paused&&!v.ended&&!r.playing){
  r.playing=true;
  v.play().catch(e=>{
   if(auto&&r===active&&e.name!=='AbortError')stop()
  }).finally(()=>{r.playing=false})
 }
}
function paint(ms){
 raf=0;
 const y=scrollY-top;
 if(document.hidden||$('#viewer').open||(!auto&&(y+innerHeight< -30||y>travel+H+30))){
  last=0;off=true;active?.video?.pause();return
 }
 const dt=last?(ms-last)/1000:0;last=ms;
 if(auto){
  const v=active?.video;
  if(active?.failed)pos=Math.min(end,pos+Math.min(.12,dt));
  else if(v&&v.readyState>=2&&!v.seeking&&active.wanted==null)
   pos=v.ended?active.finish:Math.min(active.finish,active.start+v.currentTime);
  if(pos>end-.001)pos=end;
  scrollTo({top:top+travel*pos/end,behavior:'instant'});
  if(pos>=end)stop()
 }else{
  const exact=pausedAt!=null&&Math.abs(y-travel*pausedAt/end)<1.5;
  const goal=exact?pausedAt:clamp(y/travel)*end,delta=goal-pos;
  if(off||exact||manual||motion.matches||Math.abs(delta)>6||Math.abs(delta)<.014)pos=goal;
  else{pos+=delta*(1-Math.exp(-14*Math.min(.075,dt||.016)));request()}
 }
 off=false;
 caption(pos,chapter(pos));present(pos);
 if(auto)request()
}
$('#lang').onclick=()=>{
 const at=pausedAt??pos,inScene=scrollY>=top-4&&scrollY<top+travel+5;
 const anchor=[$('.hero'),...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop(),dy=anchor?.getBoundingClientRect().top;
 en=!en;try{localStorage.setItem('academicLang',en?'en':'zh');let u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)}catch{}
 fillPage();controls();measure();
 if(inScene){
  seek(at);
  // Restore after the new language has reflowed as well as before paint.
  if(!auto)requestAnimationFrame(()=>{if(pausedAt===at&&!auto){measure();seek(at)}})
 }else if(anchor){
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy)
 }
};
function jump(){
 pausedAt=null;
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 if(key==='journey')return gotoStop(0,true);
 const idx=hashIndex(key);
 if(idx>=0)gotoStop(idx);
 else if(key&&key!=='en')document.getElementById(key)?.scrollIntoView()
}
$('#viewer').addEventListener('close',request);
addEventListener('scroll',request,{passive:true});addEventListener('resize',measure);
document.addEventListener('visibilitychange',()=>{last=0;request()});motion.addEventListener?.('change',stop);
controls();measure();document.fonts.ready.then(measure);
if(location.hash)requestAnimationFrame(jump);
addEventListener('hashchange',jump);
})();