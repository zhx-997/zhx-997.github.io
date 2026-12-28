/* Use native scroll for the timeline. Filter wheel steps in elapsed time
   and use the same camera coordinate for geometry, captions and scale. */
const board=$('#macro'),stage=$('#stage'),ctx=board.getContext('2d',{alpha:false}),voice=$('#voice'),ruler=$('#ruler');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const shots=[0,1.02,1.87,3.10,4,5.04,6.13,7.03,8.02,9.43],end=9.75;
const captions=[
 ['大一，我在机械学院画三视图','My first year began with mechanical drawings'],
 ['转到微电子后，我想试试 AI','I transferred to microelectronics and wanted to explore AI'],
 ['在中德学院，我让机器人学着绕开障碍','At the Sino-German College, I studied how robots navigate obstacles'],
 ['我带队做了六级处理器 CPU117','I led the team that designed the six-stage CPU117'],
 ['拆开取指，赛后重构为七级 · SKY130 HD','Splitting fetch into two stages · SKY130 HD redesign'],
 ['语音加速器 Stream72 · 赛后重构于 Nangate45','Stream72 · E203 accelerator redesigned on Nangate45'],
 ['放大布线，跟着数据线走','Tracing a signal through the metal layers'],
 ['一个反相器的版图','Inside an inverter'],
 ['再看一只晶体管的栅极','Down to the gate of a transistor'],
 ['从电磁波课到光学超表面','From electromagnetic waves to optical metasurfaces']
];
const ids=['mechanical','transfer','navigation','cpu117','placement','stream72','metal','inverter','transistor','optics'];
const watch=$('#watch'),cuts=$('#cuts');
let auto=false,position=0;
function controls(){
 watch.textContent=auto?tr('暂停','Pause'):tr('播放历程','Play journey');
 watch.setAttribute('aria-pressed',String(auto));
 cuts.innerHTML=captions.map((c,i)=>'<button type="button" data-stop="'+i+'" title="'+pair(c)+'" aria-label="'+pair(c)+'" aria-current="'+(i===now?'step':'false')+'"><span></span></button>').join('')
}
function stopJourney(){
 if(!auto)return;
 auto=false;watch.textContent=tr('播放历程','Play journey');watch.setAttribute('aria-pressed','false');prev=0;
}
watch.onclick=()=>{
 if(auto)return stopJourney();
 position=(pos>end-.26||scrollY<topPos-40)?0:pos;
 auto=true;controls();prev=0;invalidate()
};
for(const name of ['wheel','touchstart','pointerdown','keydown'])addEventListener(name,e=>{
 if(e.target===watch||name==='keydown'&&['Tab','Shift'].includes(e.key))return;stopJourney()
},{passive:true});
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
let W,H,density,topPos,travel,frame=0,now=-1,pos=0,clock=0,prev=0,speed=0,off=true;
function gotoStop(i){
 stopJourney();
 if(!Number.isInteger(i)||i<0||i>=shots.length)return;
 window.scrollTo({top:topPos+travel*shots[i]/end,behavior:motion.matches?'instant':'smooth'});
 invalidate();
}
function cards(i){
 voice.innerHTML='<h2>'+pair(captions[i])+'</h2>';
 [...cuts.children].forEach((b,k)=>b.setAttribute('aria-current',i===k?'step':'false'));
}
function scaleBar(bar){
 if(!bar||!Number.isFinite(bar[0])){ruler.hidden=true;return}
 const [s,u]=bar,target=Math.min(101,W*.19)/s,order=Math.pow(10,Math.floor(Math.log10(target)));
 const units=[1,2,5,10].map(x=>x*order).reduce((b,c)=>Math.abs(c-target)<Math.abs(b-target)?c:b);
 const label=units>=1000?(units/1000)+(u==='µm'?' mm':' µm'):units+' '+u;
 ruler.hidden=false;
 if(ruler.dataset.caption!==label){ruler.innerHTML=label+'<i></i>';ruler.dataset.caption=label}
 ruler.lastElementChild.style.width=Math.max(1,units*s)+'px'
}
function invalidate(){if(!frame)frame=requestAnimationFrame(paint)}
window.redrawScene=invalidate;
function measure(){
 W=stage.clientWidth;H=stage.clientHeight;density=Math.min(devicePixelRatio||1,2,Math.sqrt(2200000/Math.max(1,W*H)));
 topPos=$('#journey').getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=Math.max(1,$('#journey').offsetHeight-H);
 if(board.width!==Math.round(W*density)||board.height!==Math.round(H*density)){
  board.width=Math.round(W*density);board.height=Math.round(H*density)
 }
 invalidate()
}

function paint(ms){
 frame=0;
 let y=scrollY-topPos;
 if(document.hidden||(!auto&&(y+innerHeight< -40||y>travel+H+40))){
  prev=0;speed=0;off=true;return;
 }
 const dt=prev?Math.min(.06,Math.max(.001,(ms-prev)/1000)):1/60;
 prev=ms;
 if(auto){
  position=Math.min(end,position+dt*.32);
  window.scrollTo({top:topPos+travel*position/end,behavior:'instant'});
  y=scrollY-topPos;pos=position;speed=0;
  if(position>=end)stopJourney()
 }
 const goal=auto?position:clamp(y/travel)*end;
 // Closed-form critically damped response. Large jumps (anchors / scrollbar)
 // settle directly, and reversing the wheel immediately changes direction.
 if(off||motion.matches||Math.abs(pos-goal)>1.28){
  pos=goal;speed=0;off=false;
 }else{
  const delta=pos-goal,beta=24,d= Math.exp(-beta*dt);
  if(speed*delta>0)speed=0;
  const slope=speed+beta*delta;
  speed=(speed-beta*slope*dt)*d;
  pos=goal+(delta+slope*dt)*d;
  if(Math.abs(pos-goal)<.00014){pos=goal;speed=0}
 }
 const i=shots.reduce((j,v,n)=>Math.abs(v-pos)<Math.abs(shots[j]-pos)?n:j,0);
 const p=motion.matches&&!auto?shots[i]:pos;
 if(i!==now){cards(i);now=i}
 const gap=Math.abs(p-shots[i]);
 const alpha=(i===shots.length-1&&p>=shots[i])?1:1-smooth((gap-.23)/.245);
 voice.style.opacity=alpha;
 stage.classList.toggle('night',p>2.27);
 voice.style.transform='translate3d(0,'+((1-alpha)*8)+'px,0)';
 ctx.setTransform(density,0,0,density,0,0);
 ctx.fillStyle='#101b28';ctx.fillRect(0,0,W,H);
 scaleBar(window.silicon.scene(ctx,W,H,p,en));
 if(!$('#viewer').open&&(auto||(!motion.matches&&p!==goal)))invalidate();
}
$('#lang').onclick=()=>{
 const at=pos,inScene=scrollY>=topPos-4&&scrollY<topPos+travel+5;
 const anchor=[$('.hero'),...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop(),dy=anchor?.getBoundingClientRect().top;
 en=!en;try{localStorage.setItem('academicLang',en?'en':'zh');let u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)}catch{}
 fillPage();now=-1;controls();measure();
 if(inScene)scrollTo(0,topPos+travel*at/end);else if(anchor){
  // fillPage replaces project cards, so resolve the new node before measuring it.
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy);
 }
};
$('#viewer').addEventListener('close',invalidate);
addEventListener('scroll',invalidate,{passive:true});addEventListener('resize',measure);document.addEventListener('visibilitychange',invalidate);
motion.addEventListener?.('change',invalidate);
controls();measure();document.fonts.ready.then(measure);
const warm=[window.silicon.prepareDies];
function prewarm(){
 if(!warm.length)return;
 const next=()=>{warm.shift()();prewarm()};
 if(window.requestIdleCallback)window.requestIdleCallback(next,{timeout:800});
 else requestAnimationFrame(next);
}
prewarm();
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 const idx=ids.indexOf(key);
 if(idx>=0){off=true;scrollTo(0,topPos+travel*shots[idx]/end);invalidate()}
 else if(key&&key!=='en')document.getElementById(key)?.scrollIntoView()
}
if(location.hash)requestAnimationFrame(jump);
addEventListener('hashchange',jump);
