/* Use native scroll for the timeline. Filter wheel steps in elapsed time
   and use the same camera coordinate for geometry, captions and scale. */
const board=$('#macro'),stage=$('#stage'),ctx=board.getContext('2d',{alpha:false}),voice=$('#voice'),ruler=$('#ruler');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const shots=[0,1.04,2.07,3.12,4,5.04,6.17,7.05,8.08],end=8.53;
const captions=[
 ['同济大学，2024 年秋','Tongji University, fall 2024','入学时我读的是机械，后来转到了微电子。','I started in mechanical engineering and later transferred to microelectronics.'],
 ['投影光刻','Projection lithography','镜组把掩模上的电路图形缩小，投到晶圆表面的光刻胶上。','The projection lens images the mask pattern onto the photoresist as the wafer stage moves.',0],
 ['一片硅晶圆','A silicon wafer','晶圆示意图中的每一格都取自 CPU117 的布局。','Each square in this wafer illustration shows the layout of CPU117.',2],
 ['CPU117','CPU117','我带队做了六级 RISC-V 处理器，赛后又把取指拆成两级。','I led the team that designed a six-stage RISC-V core. After the contest, I split instruction fetch into two stages.'],
 ['10,911 个单元','10,911 instances','图中是赛后七级版的布局，采用 SKY130 HD 单元库。','Placement of the seven-stage redesign using SKY130 HD cells.',1],
 ['Stream72','Stream72','图中是蜂鸟 E203 语音加速器的赛后版本，采用 Nangate45。','This Nangate45 layout shows the post-contest redesign of our E203 keyword-spotting accelerator.'],
 ['四层金属互连','Four metal layers','Stream72 的数据引脚，按布线图重建。','A data pin on Stream72, reconstructed from the routed layout.'],
 ['一个反相器','A CMOS inverter','SKY130 HD 标准单元，层厚为示意。','An inverter from the SKY130 HD library. Layer heights are illustrative.'],
 ['一只晶体管','A single transistor','橙色的栅极横跨沟道。','The orange gate crosses the channel.',3]
];
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
let W,H,density,topPos,travel,frame=0,now=-1,pos=0,clock=0,prev=0,speed=0,off=true;
function gotoStop(i){
 if(!Number.isInteger(i)||i<0||i>=shots.length)return;
 window.scrollTo({top:topPos+travel*shots[i]/end,behavior:motion.matches?'instant':'smooth'});
 invalidate();
}
function cards(i){
 const [zh,english,cn,eng,field]=captions[i];
 const course=field==null?'':' <button data-field="'+field+'">'+tr('相关课程','Courses')+'</button>';
 const more=i===8?' <a href="#projects">'+tr('项目 →','Projects →')+'</a>':'';
 voice.innerHTML='<h2>'+tr(zh,english)+'</h2><p>'+tr(cn,eng)+course+more+'</p>';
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
 const y=scrollY-topPos;
 if(document.hidden||y+innerHeight< -40||y>travel+H+40){
  prev=0;speed=0;off=true;return;
 }
 const dt=prev?Math.min(.06,Math.max(.001,(ms-prev)/1000)):1/60;
 prev=ms;
 const goal=clamp(y/travel)*end;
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
 const p=motion.matches?shots[i]:pos;
 if(!motion.matches&&p<1.36)clock+=dt;
 if(i!==now){cards(i);now=i}
 const gap=Math.abs(p-shots[i]),alpha=(i===8&&p>=shots[8])?1:1-smooth((gap-.17)/.24);
 voice.style.opacity=alpha;voice.inert=alpha<.32;
 voice.style.transform='translate3d(0,'+((1-alpha)*7)+'px,0)';
 ctx.setTransform(density,0,0,density,0,0);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 scaleBar(window.silicon.scene(ctx,W,H,p,clock));
 if(!motion.matches&&!$('#viewer').open&&(p!==goal||(p<1.36&&y+innerHeight>90)))invalidate();
}
$('#lang').onclick=()=>{
 const at=pos,inScene=scrollY>=topPos-4&&scrollY<topPos+travel+5;
 const anchor=[$('.hero'),...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop(),dy=anchor?.getBoundingClientRect().top;
 en=!en;try{localStorage.setItem('academicLang',en?'en':'zh');let u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)}catch{}
 fillPage();window.silicon.projectImages();now=-1;measure();
 if(inScene)scrollTo(0,topPos+travel*at/end);else if(anchor){
  // fillPage replaces project cards, so resolve the new node before measuring it.
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy);
 }
};
$('#viewer').addEventListener('close',invalidate);
addEventListener('scroll',invalidate,{passive:true});addEventListener('resize',measure);document.addEventListener('visibilitychange',invalidate);
motion.addEventListener?.('change',invalidate);
measure();document.fonts.ready.then(measure);
const warm=[window.prepareMechanism,window.silicon.projectImages,window.scanner.prepare,window.silicon.prepareWafer,window.silicon.prepareDies].filter(Boolean);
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
 const idx=['mechanical','lithography','wafer','cpu117','placement','stream72','metal','inverter','transistor'].indexOf(key);
 if(idx>=0){off=true;scrollTo(0,topPos+travel*shots[idx]/end);invalidate()}
 else if(key&&key!=='en')document.getElementById(key)?.scrollIntoView()
}
if(location.hash)requestAnimationFrame(jump);
addEventListener('hashchange',jump);
