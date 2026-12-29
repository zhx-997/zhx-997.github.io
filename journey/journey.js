/* The document scroll offset is the sole source of motion. Each cue pairs a
   frame range with a date, an event and its outcome in both languages. */
(() => {
'use strict';
const section=$('#journey'),stage=$('#stage'),frame=$('#frame'),sheet=$('#seek-image');
const voice=$('#voice'),period=$('#period'),motion=matchMedia('(prefers-reduced-motion: reduce)');
const end=64,dec=['12 月','December'];
const script=[
 [0,1.5,'mechanical',2024,['9 月','September'],['机械大类入学','Mechanical engineering'],['同济大学机械与能源工程学院','Tongji University · School of Mechanical Engineering']],
 [3.4,5.3,'transfer',2025,['',''],['转入微电子专业','Microelectronics'],['同济大学电子与信息工程学院 · 微电子科学与工程','Transferred to Microelectronics Science and Engineering at Tongji.']],
 [6.5,10.35,'navigation',2026,['春季','Spring'],['机器人路径规划','Robot navigation'],['中德学院实习 · 用扩散模型生成轨迹，用强化学习训练导航策略。','Internship at the Sino-German College. Diffusion for trajectory generation and reinforcement learning for navigation.']],
 [11,14.7,'cpu117',2026,['夏季','Summer'],['六级流水线 CPU117','Six-stage CPU117'],['带队设计 RISC-V 处理器，获集创赛 SoC 赛道省级二等奖。','Led the RISC-V team to a provincial second prize in the SoC track.']],
 [15.5,19.36,'modeling',2026,['9 月','September'],['无线电干扰源定位','Radio localization'],['五次测向将覆盖半径缩至 10.69 米。全国大学生数学建模竞赛省级二等奖。','Five bearings narrowed the radius to 10.69 m. Provincial second prize in mathematical modeling.']],
 [20,23.52,'distillation',2026,['秋季','Fall'],['皮肤镜图像分类','Dermoscopic images'],['负责轻量学生网络设计。团队以单个卷积网络参赛，获 AI + 医学赛道优胜奖。','I designed the student network. Our single-CNN entry earned a merit award in AI in Medicine.']],
 [24,27.95,'stream72',2026,['11 月','November'],['KWT-1 加速器','KWT-1 accelerator'],['蜂鸟 E203 上的 12 项仿真全部通过，152,064 个写回字逐位一致。','All 12 Hummingbird E203 simulations passed. 152,064 output words matched bit for bit.']],
 [28.5,32.3,'antenna',2026,['',''],['天线设计','Antenna design'],['在童美松教授指导下参与 AI 辅助天线设计与论文撰写。图为半波振子方向图。','AI-assisted antenna design and writing with Prof. Mei Song Tong. A half-wave dipole pattern is shown.']],
 [33,37.28,'optics',2026,dec,['超表面逆设计','Metasurface design'],['用条件扩散模型生成候选图案，再用 RCWA 仿真计算衍射响应。','I generate candidate patterns with conditional diffusion and simulate their diffraction response with RCWA.']],
 [38,41.95,'metal',2026,dec,['Stream72 版图','Stream72 layout'],['重构 KWT-1 加速器，保留 72 块 SRAM 宏，完成整芯片布局布线。','Routed the redesigned KWT-1 accelerator with all 72 SRAM macros in place.']],
 [42.5,45.94,'placement',2026,dec,['CPU117 从六级到七级','From six stages to seven'],['将取指拆成两级，IF1 发出请求，IF2 接收指令。','CPU117 now fetches in two stages. IF1 sends the request and IF2 receives the instruction.']],
 [47,49.15,'layout',2026,dec,['七级 CPU117 版图','The CPU117 layout'],['23 组程序全部通过，版图通过 DRC 和 LVS 检查。图为版图渲染。','All 23 test programs passed. The layout shown here cleared both DRC and LVS.']],
 [52.5,56.37,'wiring',2026,dec,['五层金属互连','Five layers of metal'],['从顶层 M5 深入到标准单元的 M1 布线。层间距已放大。','From the top layer, M5, to M1 in a standard cell. Layer spacing is exaggerated.']],
 [58.9,63.5,'gate',2026,dec,['一个 CMOS 反相器','A CMOS inverter'],['CPU117 标准单元 _6091_。高亮处是 NMOS 栅极，版图栅长 150 nm。','Cell _6091_ in CPU117. The highlighted NMOS gate has a drawn length of 150 nm.']]
];
const aliases={compute:'cpu117',inverter:'transfer',transistor:'gate',waves:'optics',award:'cpu117'};
const byKey=k=>script.findIndex(c=>c[2]===(aliases[k]??k));
const clamp=x=>Math.min(1,Math.max(0,x));
const chapter=t=>script.reduce((i,c,j)=>t>=c[0]?j:i,0);
function date(c){
 const month=pair(c[4]);
 if(!month)return String(c[3]);
 return en?month+' '+c[3]:c[3]+' 年 '+month
}
function crop(t){
 const fade=(a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)};
 return 100+23*(fade(28.25,29.4)-fade(32,33))
  +35*(fade(33,34.2)-fade(41.4,42.5))
  +45*fade(46.65,48)+76*fade(49.6,52.35)
}

let origin=0,height=0,travel=1,ratio=1,cue=-1,raf=0,last=0,position=0,instant=true;
let video=null,failed=false,shown=false,wanted=0;
function request(){if(!raf)raf=requestAnimationFrame(draw)}
function measure(){
 height=stage.clientHeight;
 ratio=stage.clientWidth/Math.max(1,height);
 origin=section.getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=Math.max(1,section.offsetHeight-height);
 request()
}
function label(t){
 const i=chapter(t),c=script[i];
 if(i!==cue){
  voice.innerHTML='<h2>'+pair(c[5])+'</h2><p>'+pair(c[6])+'</p>';
  period.textContent=date(c);cue=i
 }
 // At a cut, keep the text readable even if the scroll stops on that frame.
 const from=t-c[0],to=(script[i+1]?.[0]??end+1)-t;
 const edge=motion.matches?1:clamp(Math.min(i?from:1,to)/.42);
 voice.style.opacity=.68+.32*edge;
 voice.style.transform='translateY('+(i&&from<.42?6*(1-edge):0)+'px)';
 if(ratio<1.05)frame.style.setProperty('--crop',crop(t).toFixed(2)+'%')
}
// Keep a small overview underneath the current high-resolution sheet.
// Each sheet covers 32 positions and is only fetched on a cache miss.
function preview(t){
 if(t<.06){
  video?.classList.remove('loaded');
  sheet.classList.remove('show');return
 }
 const i=Math.min(191,Math.floor(t*3));
 const fine=(i%8*100/7)+'% '+(Math.floor(i/8)%4*100/3)+'%';
 const overview=(i%14*100/13)+'% '+(Math.floor(i/14)*100/13)+'%';
 sheet.style.backgroundImage='url("journey/scroll-'+Math.floor(i/32)+'.webp"),url("journey/signal-seek.webp")';
 sheet.style.backgroundPosition=fine+', '+overview;
 sheet.classList.add('show')
}
function cached(t){
 const ranges=video.buffered;
 if(!ranges)return true;
 for(let i=0;i<ranges.length;i++){
  if(t>=ranges.start(i)-.005&&t<ranges.end(i))return true
 }
 return false
}
// Keep one seek in flight. If the reader has scrolled back into a loaded
// range, cancel an old seek that is still waiting on the network.
function resolveFrame(){
 if(!video||failed||video.readyState<1)return;
 const delta=Math.abs(video.currentTime-wanted),available=cached(wanted);
 if(video.seeking){
  if(!available||delta>2.5||sheet.classList.contains('show'))preview(wanted);
  if(available&&delta>.05&&!cached(video.currentTime))video.currentTime=wanted;
  return
 }
 if(available&&video.readyState>=2&&delta<.6){
  video.classList.add('loaded');shown=true;sheet.classList.remove('show')
 }else if(!available||delta>2.5||sheet.classList.contains('show'))preview(wanted);
 if(delta>.007)video.currentTime=wanted
}
function prepare(){
 if(video||failed)return;
 const v=video=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.controls=false;v.preload='auto';
 v.disablePictureInPicture=true;v.className='journey-film';v.setAttribute('aria-hidden','true');
 v.onloadedmetadata=v.onloadeddata=v.onseeked=v.oncanplay=resolveFrame;
 frame.append(v);
 const fallback=()=>{failed=true;v.classList.remove('loaded');preview(wanted)};
 if(!window.attachJourney)return fallback();
 window.attachJourney(v,()=>wanted,resolveFrame,fallback)
}
function draw(ms){
 raf=0;
 const y=scrollY-origin;
 if(document.hidden||$('#viewer').open||y>travel+height+20||y< -innerHeight-20){
  last=0;instant=true;return
 }
 const target=clamp(y/travel)*end;
 const dt=last?Math.min(90,ms-last):16;last=ms;
 const delta=target-position;
 if(instant||motion.matches||Math.abs(delta)>4||Math.abs(delta)<.008)position=target;
 else{position+=delta*(1-Math.exp(-dt/53));request()}
 instant=false;
 label(position);
 wanted=motion.matches?script[cue][1]:Math.min(position,end-1/60);
 if(failed){preview(wanted);return}
 if(!shown)preview(wanted);
 // A still cover needs only the first image. Load the sequence just before
 // it enters view, or immediately for a direct link into a chapter.
 if(y> -innerHeight*.83||motion.matches)prepare();
 resolveFrame()
}
function moveTo(t){
 instant=true;position=t;
 scrollTo({top:origin+travel*t/end,behavior:'instant'});request()
}
function go(i,first=false){
 if(!script[i])return;
 measure();moveTo(first?script[i][0]:script[i][1])
}
// The two project cards link to their corresponding close-ups.
window.gotoStop=(i,first=false)=>go(i===5?byKey('metal'):i===6?byKey('layout'):i,first);
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 if(key==='journey')return go(0,true);
 const i=byKey(key);
 if(i>=0)return go(i);
 if(key&&key!=='en')document.getElementById(key)?.scrollIntoView()
}
function activePosition(){
 const y=scrollY-origin;
 return y>=-1&&y<=travel+1?end*clamp(y/travel):null
}
$('#lang').onclick=()=>{
 const at=activePosition();
 const anchor=[...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop();
 const dy=anchor?.getBoundingClientRect().top;
 en=!en;
 try{
  localStorage.setItem('academicLang',en?'en':'zh');
  const u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');
  if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)
 }catch{}
 fillPage();cue=-1;measure();label(at??position);
 if(at!==null)moveTo(at);
 else if(anchor){
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy)
 }
};
function reflow(){
 const at=activePosition();
 measure();
 if(at!==null)moveTo(at)
}
addEventListener('scroll',request,{passive:true});
addEventListener('resize',reflow);
addEventListener('hashchange',jump);
document.addEventListener('visibilitychange',()=>{instant=true;request()});
$('#viewer').addEventListener('close',request);
motion.addEventListener?.('change',reflow);
// Project details change the journey’s position without a window resize.
if(window.ResizeObserver){
 const layout=new ResizeObserver(measure);
 document.querySelectorAll('#about,.chapter').forEach(el=>layout.observe(el))
}
measure();label(0);
document.fonts.ready.then(reflow);
if(location.hash)requestAnimationFrame(jump);
})();
