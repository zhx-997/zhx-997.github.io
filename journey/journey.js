/* One playhead, in seconds, drives scrolling, the camera and the subtitles.
   The static stops double as a reduced-motion reading mode. */
(() => {
'use strict';
const stage=$('#stage'),board=$('#macro'),watch=$('#watch'),cuts=$('#cuts'),voice=$('#voice');
const elapsed=$('#time'),bar=$('#scrub'),section=$('#journey');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const end=44;
// Subtitle in point, landing frame for chapter links, legacy anchor, credit, narration.
const script=[
 [0,0,'mechanical',['机械制图','Mechanical drawing'],
  ['大一在机械学院，我用线条画出零件的形状。','In my first year in mechanical engineering, I drew parts in three views.']],
 [4.05,6.3,'transfer',['同济大学中德学院','Sino-German College'],
  ['转到微电子后，我在中德学院研究机器人导航。','After switching to microelectronics, I studied robot navigation at Tongji’s Sino-German College.']],
 [8,9.2,'navigation',['路径规划','Path planning'],
  ['这回，我要画一条能让小车绕开障碍的线。','This time, the line had to take the robot around the part.']],
 [11.75,13.45,'compute',['从算法到硬件','From algorithms to hardware'],
  ['小车转个弯，要执行多少条指令？','How many instructions does it take to make one turn?']],
 [15.35,16.35,'cpu117',['CPU117  /  RISC-V','CPU117  /  RISC-V'],
  ['我带队做了 CPU117。一条指令要走过六级流水线。','I led the CPU117 team and traced an instruction through all six pipeline stages.']],
 [18.78,19.55,'placement',['CPU117  /  赛后重构','CPU117  /  Redesign'],
  ['赛后，我把取指拆成两步，六级就变成了七级。','After the contest, I split instruction fetch in two. That gave us a seventh stage.']],
 [22.4,24.4,'stream72',['蜂鸟 E203  /  KWT-1','Hummingbird E203  /  KWT-1'],
  ['做语音加速器时，我开始关心乘加阵列会不会空等。','On our speech accelerator, I wondered how much time the MAC array spent waiting.']],
 [26.68,29,'metal',['Stream72  /  数据搬运','Stream72  /  Data movement'],
  ['这批数据还没算完，下一批权重能送到吗？','Can the next weights arrive before the current computation finishes?']],
 [30.9,33,'inverter',['CMOS  /  反相器','CMOS  /  Inverter'],
  ['沿着金属线往下看，信号最后要送到晶体管的栅极。','I followed the metal traces down to the gate of a transistor.']],
 [35.09,37.6,'waves',['电磁场与电磁波','Electromagnetics'],
  ['学电磁场时，我又好奇，光的路径也能设计吗？','In electromagnetics, I wondered if I could design a path for light, too.']],
 [39.24,42.7,'optics',['光学超表面  /  逆设计','Optical metasurfaces  /  Inverse design'],
  ['这次，我先画出光要去的方向，再反推超表面的形状。','This time, I start with the beam directions and work backwards to the shape of the surface.']]
];
const chapter=t=>script.reduce((k,c,j)=>t>=c[0]?j:k,0);
const clamp=x=>Math.min(1,Math.max(0,x)),stamp=t=>'0:'+String(Math.floor(t)).padStart(2,'0');
const hashIndex=key=>key==='transistor'?8:script.findIndex(c=>c[2]===key);
let pausedAt=null;
let raf=0,last=0,pos=0,which=-1,auto=false,manual=false,off=true;
let travel=1,top=0,W=0,H=0,lens=null,video=null,ready=false,slow=0,quality=1,waiting=false,failed=false;
const request=()=>{if(!raf)raf=requestAnimationFrame(paint)};
function measure(){
 W=stage.clientWidth;H=stage.clientHeight;
 top=section.getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=Math.max(1,section.offsetHeight-H);
 const density=Math.min(devicePixelRatio||1,2,Math.sqrt(1770000/Math.max(1,W*H)))*quality;
 const w=Math.max(1,Math.round(W*density)),h=Math.max(1,Math.round(H*density));
 if(board.width!==w||board.height!==h){board.width=w;board.height=h}
 request()
}
function player(){
 const label=auto?tr('暂停','Pause'):pos>end-.1?tr('重播','Replay'):pos<.1?tr('播放历程','Play'):tr('继续','Resume');
 if(watch.textContent!==label)watch.textContent=label;
 watch.setAttribute('aria-pressed',String(auto))
}
function controls(){
 player();which=-1;
 cuts.innerHTML=script.map((c,i)=>'<button type="button" data-stop="'+i+'" style="--at:'+(100*c[0]/end)+'%" title="'+pair(c[3])+'" aria-label="'+pair(c[3])+'"><span></span></button>').join('');
 bar.setAttribute('aria-label',tr('历程进度','Journey position'))
}
function caption(t,i){
 if(which!==i){
  voice.innerHTML='<p>'+pair(script[i][3])+'</p><h2>'+pair(script[i][4])+'</h2>';
  [...cuts.children].forEach((b,k)=>b.setAttribute('aria-current',i===k?'step':'false'));
  which=i
 }
 const near=Math.min(i?t-script[i][0]:1,i+1<script.length?script[i+1][0]-t:1);
 voice.style.opacity=auto?Math.min(1,Math.max(.01,near*3.8)):1;
 const code=stamp(t)+' / 0:44';
 if(code!==elapsed.textContent)elapsed.textContent=code;
 const percent=100*t/end;
 bar.style.setProperty('--done',percent+'%');if(!manual)bar.value=t.toFixed(2);
 if(!auto)player()
}
function stop(){
 pausedAt=pos;auto=false;last=0;slow=0;video?.pause();player();request()
}
function seek(t){
 pos=Math.min(end,Math.max(0,t));
 if(!auto)pausedAt=pos;
 if(video?.readyState>=1&&Math.abs(video.currentTime-pos)>.04)video.currentTime=Math.min(pos,end-.05);
 scrollTo({top:top+travel*pos/end,behavior:'instant'});off=false;request()
}
function start(){
 const current=pausedAt??pos;
 seek(current>end-.1||scrollY<top-3||scrollY>top+travel+3?0:current);
 pausedAt=null;
 auto=true;last=0;player();request()
}
function gotoStop(i,play=false){
 if(!script[i])return;
 stop();measure();seek(script[i][1]);
 if(play&&!motion.matches)start()
}
window.gotoStop=gotoStop;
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
function playMovie(){
 if(video||failed)return;
 video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';
 video.setAttribute('aria-hidden','true');video.className='journey-film';
 const movie=video;
 movie.onloadedmetadata=()=>{movie.currentTime=Math.min(pos,end-.05)};
 movie.onloadeddata=()=>{movie.classList.add('loaded');stage.classList.add('recorded');request()};
 movie.onseeked=request;
 movie.onerror=()=>{
  // A device may support WebGL but lack an H.264 decoder.
  failed=true;movie.remove();video=null;stage.classList.remove('recorded');if(!lens)stage.classList.add('stills');request()
 };
 movie.src='journey/workbench.mp4?v=film1';
 board.after(movie);
}
function init(){
 if(ready)return;ready=true;board.style.visibility='';
 try{lens=window.makeLens(board)}catch(err){console.warn('3D context unavailable',err)}
 if(!lens){board.style.visibility='hidden';playMovie()}
}
board.addEventListener('webglcontextlost',e=>{e.preventDefault();lens=null;playMovie()});
board.addEventListener('webglcontextrestored',()=>{if(!video){ready=false;request()}});
function present(t){
 init();
 if(video){
  if(video.readyState<2)return;
  if(auto){
   if(video.paused&&!waiting){
    waiting=true;
    video.play().catch(()=>{if(auto)stop()}).finally(()=>{waiting=false})
   }
  }else if(!video.seeking&&Math.abs(video.currentTime-Math.min(end-.05,t))>.04)video.currentTime=Math.min(end-.05,t);
 }else if(lens){
  try{lens(t)}catch(err){console.warn('Switching to rendered film',err);lens=null;playMovie()}
 }else{
  stage.style.backgroundImage='url(journey/poster-'+(t<5?0:t<14?1:t<35?2:3)+'.webp)'
 }
}
function paint(ms){
 raf=0;
 let y=scrollY-top;
 if(document.hidden||$('#viewer').open||(!auto&&(y+innerHeight< -30||y>travel+H+30))){
  last=0;off=true;video?.pause();return
 }
 const delta=last?(ms-last)/1000:0;last=ms;
 if(auto){
  if(!video&&delta>.055){
   if(++slow===9&&quality===1){quality=.71;measure()}
   if(slow>=25&&!failed)playMovie()
  }else if(delta>0&&delta<.043)slow=Math.max(0,slow-1);
  if(video){
   if(video.readyState>=2&&!video.seeking)pos=video.ended?end:video.currentTime;
  }else pos=Math.min(end,pos+Math.min(.12,delta));
  scrollTo({top:top+travel*pos/end,behavior:'instant'});
  if(pos>=end-.0005){pos=end;stop()}
 }else{
  const goal=clamp(y/travel)*end,deltaT=goal-pos;
  if(off||manual||motion.matches||Math.abs(deltaT)>9||Math.abs(deltaT)<.013)pos=goal;
  else{pos+=deltaT*(1-Math.exp(-13*Math.min(.075,delta||.016)));request()}
 }
 off=false;
 const i=chapter(pos),t=motion.matches&&!auto&&!manual?script[i][1]:pos;
 caption(pos,i);present(t);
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