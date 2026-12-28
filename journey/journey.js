/* One clock from the mechanical drawing to the transistor.
   Each row holds a cue, a landing frame, an anchor, a date, an event and a result. */
(() => {
'use strict';
const stage=$('#stage'),frame=$('#frame'),board=$('#macro'),sheet=$('#seek-image');
const watch=$('#watch'),cuts=$('#cuts'),voice=$('#voice'),elapsed=$('#time'),bar=$('#scrub');
const section=$('#journey'),loop=$('#die-loop'),years=Array.from(document.querySelectorAll('#acts button'));
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const end=64,december=['12 月','December'],model=['CPU117 · 版图渲染','CPU117 · Layout rendering'];
const script=[
 [0,1.5,'mechanical',2024,['9 月','September'],['同济大学 · 机械大类入学','Mechanical engineering at Tongji University'],['机械与能源工程学院','School of Mechanical Engineering'],.42],
 [3.4,5.3,'transfer',2025,['',''],['转入微电子科学与工程专业','Transfer to Microelectronics Science and Engineering'],['同济大学电子与信息工程学院','School of Electronics and Information Engineering'],.42,['CMOS 反相器 · 原理图与版图','CMOS inverter · Schematic and layout']],
 [6.5,10.35,'navigation',2026,['春季','Spring'],['中德学院 · 机器人路径规划实习','Robot motion planning internship'],['靳文瑞老师指导 · 用扩散模型生成轨迹，用强化学习训练导航策略','Sino-German College · Trajectory generation and navigation with Wenrui Jin'],.8,['路径规划示意','Illustrative route']],
 [11,14.7,'cpu117',2026,['夏季','Summer'],['带队设计 CPU117 六级流水线处理器','Team lead · Six-stage CPU117 processor'],['集创赛 SoC 赛道 · 省级二等奖','IC Design Competition · Provincial second prize in the SoC track'],1.05],
 [15.5,19.36,'modeling',2026,['9 月','September'],['全国大学生数学建模竞赛 · 干扰源定位','Mathematical modeling · Locating radio interference'],['五次测向，覆盖半径缩至 10.69 米 · 省级二等奖','Five bearings narrowed the radius to 10.69 m · Provincial second prize'],.94],
 [20,23.52,'distillation',2026,['秋季','Fall'],['多教师知识蒸馏 · 皮肤镜图像分类','Multi-teacher distillation for dermoscopic images'],['三个教师模型，六张参考图 · AI + 医学赛道优胜奖','Three teachers, six reference images · Merit award in AI and Medicine'],.85],
 [24,27.95,'stream72',2026,['11 月','November'],['蜂鸟 E203 上的 KWT-1 加速器','KWT-1 accelerator for Hummingbird E203'],['12 项仿真通过，152,064 个写回字逐位一致','12 simulations passed · 152,064 output words matched bit for bit'],1,['嵌入式大赛 · ASIC 赛道','Embedded systems competition · ASIC track']],
 [28.5,32.3,'antenna',2026,['',''],['天线设计与计算电磁学','Antenna design and computational electromagnetics'],['童美松教授指导 · 参与 AI 辅助天线设计与论文撰写','AI-assisted antenna design and manuscript preparation with Prof. Mei Song Tong'],.82,['半波振子方向图示意','Half-wave dipole pattern · Illustration']],
 [33,37.28,'optics',2026,december,['条件扩散 · 光学超表面逆设计','Inverse design of optical metasurfaces'],['两步去噪生成 64 × 64 图案，RCWA 复核 13 个候选结构','Two denoising steps per 64 × 64 pattern · 13 designs checked with RCWA'],1.1,['MetaGen B2 · 38 号候选','MetaGen B2 · Candidate 38']],
 [38,41.95,'metal',2026,december,['KWT-1 赛后重构 · Stream72','Stream72 · Redesign of the KWT-1 accelerator'],['保留 72 块加速器 SRAM 宏，完成整芯片布局布线','72 accelerator SRAM macros · Full-chip placement and routing complete'],.95,['Stream72 · 版图渲染','Stream72 · Layout rendering']],
 [42.5,45.94,'placement',2026,december,['CPU117 赛后重构 · 六级改七级','CPU117 redesign · From six stages to seven'],['取指拆为两级，IF1 发出请求，IF2 接收指令','Instruction fetch split into IF1 for requests and IF2 for responses'],1.06],
 [47,49.15,'layout',2026,december,['CPU117 · 七级 RISC-V 处理器','CPU117 · Seven-stage RISC-V processor'],['23 组测试程序通过，版图通过 DRC 和 LVS 检查','23 test programs passed · DRC and LVS clean'],.85,model],
 [52.5,56.37,'wiring',2026,december,['CPU117 · 五层金属互连','CPU117 · Five metal layers'],['从顶层金属 M5 进入标准单元的 M1 布线','From the top metal layer, M5, down to M1 in a standard cell'],1.1,['SKY130 · 层间距为展示效果','SKY130 · Illustrative layer spacing']],
 [58.9,63.5,'gate',2026,december,['CPU117 内的 CMOS 反相器','A CMOS inverter inside CPU117'],['标准单元 _6091_ · NMOS 版图栅长 150 nm','Cell _6091_ · Drawn NMOS gate length of 150 nm'],1.08,['SKY130 · 栅极高亮示意','SKY130 · Gate highlighted for clarity']]
];
const clamp=x=>Math.min(1,Math.max(0,x)),bound=t=>end*clamp(t/end);
const chapter=t=>script.reduce((k,c,i)=>t>=c[0]?i:k,0);
const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const aliases={compute:'cpu117',inverter:'transfer',transistor:'gate',waves:'optics',award:'cpu117'};
const hashIndex=key=>script.findIndex(c=>c[2]===(aliases[key]??key));
const date=c=>[c[3],pair(c[4])].filter(Boolean).join(' · ');
let scrollIntent=false,home=true,auto=false,manual=false,which=-1,pos=0,raf=0,last=0,pausedAt=null;
let top=0,H=1,travel=1,off=true,video=null,pending=null,failed=false,playPending=false;
const request=()=>{if(!raf)raf=requestAnimationFrame(paint)};
function measure(){
 H=stage.clientHeight;top=section.getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=Math.max(1,section.offsetHeight-H);
 request()
}
function cover(visible){
 if(home!==visible){
  home=visible;stage.classList.toggle('at-home',home);
  $('#about').inert=!home;
 }
 if(!visible||document.hidden||motion.matches||scrollY>top+H){
  if(!loop.paused)loop.pause();return
 }
 if(!loop.src){
  loop.muted=true;loop.defaultMuted=true;loop.src='journey/signal-die.mp4';
 }
 if(loop.paused)loop.play().catch(()=>{})
}
function player(){
 const label=auto?tr('暂停','Pause'):pos>end-.1?tr('重播','Replay'):pos<.1?tr('播放','Play'):tr('继续','Resume');
 if(watch.textContent!==label)watch.textContent=label;
 watch.setAttribute('aria-pressed',String(auto))
}
function controls(){
 player();which=-1;
 cuts.innerHTML=script.map((c,i)=>{
  const title=date(c)+' · '+pair(c[5]);
  return '<button type="button" data-stop="'+i+'" style="--at:'+(100*c[0]/end)+'%" title="'+title+'" aria-label="'+title+'"><span></span></button>'
 }).join('');
 bar.setAttribute('aria-label',tr('历程进度','Journey position'))
}
// Keep diagrams uncropped on phones. A close-up can fill more of the
// portrait viewport as the camera moves into the interconnect stack.
function crop(t){
 const fade=(a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
 return 100+26*(fade(28.25,29.4)-fade(32,33))
  +36*(fade(33,34.2)-fade(41.4,42.5))
  +46*fade(46.65,48)+78*fade(49.6,52.35)
}
function caption(t){
 if(stage.clientWidth<H*.88)frame.style.setProperty('--crop',crop(t).toFixed(2)+'%');
 const i=chapter(t),c=script[i],since=t-c[0],left=(script[i+1]?.[0]??end+1)-t;
 if(which!==i){
  voice.innerHTML='<div class="year">'+c[3]+'<span>'+pair(c[4])+'</span></div><div class="event"><h2>'+pair(c[5])+'</h2><p>'+pair(c[6])+'</p></div>';
  $('#credit').textContent=c[8]?pair(c[8]):'';
  [...cuts.children].forEach((b,k)=>b.setAttribute('aria-current',i===k?'step':'false'));
  years.forEach(b=>b.setAttribute('aria-current',String(+b.dataset.year===c[3])));
  bar.setAttribute('aria-valuetext',date(c)+' · '+pair(c[5]));
  which=i
 }
 const animate=auto&&!motion.matches;
 const a=animate?clamp(Math.min(i?since:1,left)*5.8):1;
 voice.style.opacity=a;$('#credit').style.opacity=a;
 voice.style.setProperty('--reveal',animate?clamp((since-c[7])/.32):1);
 const code=stamp(t)+' / '+stamp(end);
 if(code!==elapsed.textContent)elapsed.textContent=code;
 bar.style.setProperty('--done',100*t/end+'%');
 if(!manual)bar.value=t.toFixed(2);
 if(!auto)player()
}
function still(t){
 const i=Math.min(191,Math.floor(t*3));
 const xy=(i%14*100/13)+'% '+(Math.floor(i/14)*100/13)+'%';
 board.style.backgroundPosition=xy;
 sheet.style.backgroundPosition=xy;sheet.classList.add('show')
}
// Seeking is coalesced. Keep a visible image in place while an older
// decoder request is completing and land on the most recent target.
function flush(){
 if(!video||failed||pending===null||video.seeking||video.readyState<1)return;
 const t=pending;pending=null;
 if(Math.abs(video.currentTime-t)>.008)video.currentTime=t
}
function resume(){
 if(document.hidden||!auto||failed||!video||!video.src||playPending||!video.paused)return;
 playPending=true;
 video.play().catch(e=>{
  if(auto&&e.name!=='AbortError')stop()
 }).finally(()=>{playPending=false;request()})
}
function prepare(){
 if(video||failed)return;
 const v=video=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';v.className='journey-film';
 v.setAttribute('aria-hidden','true');
 v.onloadedmetadata=v.onloadeddata=v.onseeked=v.oncanplay=()=>{flush();request()};
 v.onended=v.onplaying=request;
 frame.append(v);
 const error=()=>{failed=true;v.pause();v.classList.remove('loaded');still(pos);request()};
 if(!window.attachJourney)return error();
 window.attachJourney(v,()=>pos,()=>{pending=pos;flush();resume();request()},error)
}
function present(t,force=false){
 caption(t);
 const frozen=motion.matches&&!auto&&!manual;
 if(frozen){video?.pause();still(script[which][1]);return}
 if(!video)prepare();
 if(!video||failed){still(t);return}
 const gap=Math.abs(video.currentTime-t);
 if(force||!auto){
  if(gap>.12||video.readyState<2)still(t);
  pending=force||video.seeking||gap>.008?Math.min(63.983,t):null;
  flush()
 }
 if(!video.seeking&&pending===null&&video.readyState>=2&&Math.abs(video.currentTime-t)<.1){
  video.classList.add('loaded');sheet.classList.remove('show')
 }else if(!video.classList.contains('loaded'))still(t);
 if(auto)resume()
}
function stop(){
 pausedAt=pos;auto=false;last=0;video?.pause();player();request()
}
function align(t){
 const goal=Math.round(top+travel*t/end);
 if(Math.abs(scrollY-goal)>.6)scrollTo({top:goal,behavior:'instant'})
}
function seek(t){
 cover(false);pos=bound(t);if(!auto)pausedAt=pos;
 align(pos);off=false;present(pos,true);request()
}
function start(){
 const t=pausedAt??pos;
 auto=true;pausedAt=null;last=0;
 seek(t>end-.08||scrollY<top-3||scrollY>top+travel+3?0:t);
 player();request()
}
function gotoStop(i,play=false){
 if(!script[i])return;
 stop();measure();seek(play?script[i][0]:script[i][1]);
 if(play&&!motion.matches)start()
}
function reset(){
 stop();scrollIntent=false;pausedAt=null;pos=0;pending=null;cover(true);align(0);caption(0)
}
window.gotoStop=(i,play=false)=>gotoStop(i===5?hashIndex('metal'):i===6?hashIndex('layout'):i,play);
cuts.addEventListener('click',e=>{
 const b=e.target.closest('[data-stop]');if(!b)return;
 e.stopPropagation();gotoStop(+b.dataset.stop)
});
for(const b of years)b.onclick=()=>gotoStop(script.findIndex(c=>c[3]===+b.dataset.year),true);
watch.onclick=()=>auto?stop():start();
bar.onpointerdown=()=>{stop();manual=true};
bar.oninput=()=>{stop();seek(+bar.value)};
bar.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
 e.preventDefault();stop();const dt=e.shiftKey?(pos>=47.5?1/60:1/24):.5;
 seek(pos+(['ArrowLeft','ArrowDown'].includes(e.key)?-dt:dt))
};
for(const ev of ['pointerup','pointercancel','blur'])addEventListener(ev,()=>{manual=false;request()});
for(const ev of ['wheel','touchstart','touchmove','pointerdown','keydown'])addEventListener(ev,e=>{
 if(ev==='wheel'||ev==='touchmove'||ev==='pointerdown'&&e.target===document.documentElement||
    ev==='keydown'&&['ArrowUp','ArrowDown','PageDown','PageUp','Home','End',' '].includes(e.key))scrollIntent=true;
 if(ev!=='wheel'&&(watch.contains(e.target)||e.target===$('#lang')||e.target===bar||
    ev==='keydown'&&['Tab','Shift'].includes(e.key)))return;
 if(auto)stop();
 pausedAt=null
},{passive:true});
function paint(ms){
 raf=0;
 const y=scrollY-top;
 if(document.hidden||$('#viewer').open||(!auto&&(y+innerHeight< -30||y>travel+H+30))){
  last=0;off=true;video?.pause();loop.pause();return
 }
 // Focus may scroll a cover link to the viewport centre before its click.
 // Let explicit scrolling start the journey immediately, even for a small delta.
 if(!auto&&!manual&&pausedAt===null&&(y<3||home&&!scrollIntent&&y<H*.48)){
  if(!home)scrollIntent=false;
  pos=0;cover(true);return
 }
 if(home)cover(false);
 const dt=last?(ms-last)/1000:0;last=ms;
 if(auto){
  if(failed)pos=bound(pos+Math.min(.08,dt));
  else if(video&&video.readyState>=2&&!video.seeking&&pending===null)
   pos=video.ended?end:bound(video.currentTime);
  if(pos>end-.005||video?.ended&&!failed&&pending===null&&!video.seeking)pos=end;
  align(pos);
  if(pos>=end)stop()
 }else{
  const exact=pausedAt!==null&&y>=-2&&y<=travel+2;
  if(!exact)pausedAt=null;
  const goal=exact?pausedAt:clamp(y/travel)*end,delta=goal-pos;
  if(off||exact||manual||motion.matches||Math.abs(delta)>5||Math.abs(delta)<.01)pos=goal;
  else{pos+=delta*(1-Math.exp(-17*Math.min(.08,dt||.016)));request()}
 }
 off=false;
 present(pos);
 if(auto)request()
}
$('#lang').onclick=()=>{
 const at=pausedAt??pos,inScene=!home&&scrollY>=top-4&&scrollY<top+travel+5;
 const anchor=[...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop(),dy=anchor?.getBoundingClientRect().top;
 en=!en;
 try{
  localStorage.setItem('academicLang',en?'en':'zh');
  const u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');
  if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)
 }catch{}
 fillPage();controls();measure();
 if(inScene){
  caption(at);
  if(!auto){pausedAt=at;align(at)}
 }else if(anchor){
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy)
 }
};
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 if(key==='journey')return gotoStop(0,true);
 if(key==='about'||key==='top'||!key)return reset();
 const i=hashIndex(key);
 if(i>=0)gotoStop(i);
 else if(key!=='en'){stop();pausedAt=null;document.getElementById(key)?.scrollIntoView()}
}
document.addEventListener('click',e=>{
 const href=e.target.closest('a')?.getAttribute('href');
 if(href==='#about'||href==='#top'){
  e.preventDefault();reset();
  if(location.hash)history.replaceState(null,'',location.pathname+location.search)
 }
 if(href==='#layout'){
  e.preventDefault();gotoStop(hashIndex('layout'),true)
 }
});
$('#viewer').addEventListener('close',request);
addEventListener('scroll',request,{passive:true});
addEventListener('resize',()=>{
 const inScene=!home&&scrollY>=top-4&&scrollY<=top+travel+4;
 measure();if(inScene)align(pos)
});
document.addEventListener('visibilitychange',()=>{
 last=0;
 if(document.hidden){video?.pause();loop.pause()}
 request()
});
motion.addEventListener?.('change',()=>{if(!home)stop();else cover(true)});
controls();measure();document.fonts.ready.then(measure);
if(location.hash)requestAnimationFrame(jump);
addEventListener('hashchange',jump);
})();