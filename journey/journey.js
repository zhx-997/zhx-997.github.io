/* Scroll is the camera. The browser keeps its own native scroll and back navigation. */
const board=$('#macro'),stage=$('#stage'),ctx=board.getContext('2d',{alpha:false}),voice=$('#voice'),ruler=$('#ruler'),overlay=$('#gloss');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const shots=[0,1.04,2.07,3.12,4,5.04,6.17,7.05,8.08],end=8.53;
const titles=()=>[
 ['2024.09 · 同济大学','September 2024 · Tongji University','机械工程','Mechanical engineering'],
 ['光刻机的投影物镜','The projection lens','电磁场与电磁波','Electromagnetic Fields and Waves',0],
 ['一片晶圆','A silicon wafer','半导体物理','Semiconductor Physics',2],
 ['CPU117','CPU117','这颗 RISC-V 处理器是我做数字设计的起点。','My first digital design was this RISC-V processor.'],
 ['10,911 个单元','10,911 instances','七级流水线 · SKY130 HD 单元布局','CPU117 · SKY130 HD placement',1],
 ['Stream72','Stream72','语音关键词识别 · E203 与 AI 加速器','Keyword spotting · E203 and an AI accelerator'],
 ['四层金属互连','Four metal layers','Stream72 数据引脚 · 据布线图重建','Stream72 data pin · Reconstructed from routing'],
 ['一个反相器','One inverter','SKY130 HD 标准单元 · 层厚示意','SKY130 HD library cell · Illustrative thickness'],
 ['一只晶体管','One transistor','模拟集成电路分析与设计','Analog IC Analysis and Design',3]
];
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x));
let W,H,density,topPos,travel,frame=0,now=-1,pos=0,clock=0,prev=0,mapMode=false,need=true,dirty=true;
function gotoStop(i,map=false){
 if(!map)mapMode=false;
 if(i<0||i>=shots.length)return;
 const y=topPos+travel*shots[i]/end;
 window.scrollTo({top:y,behavior:motion.matches?'instant':'smooth'});
 if(map){mapMode=true;pendingMap=true}invalidate()
}
let pendingMap=false;
function showMap(){gotoStop(2,true)}
const mapPlaces=[1,4,2,8];
function cards(i){
 let row=titles()[i],label=tr(row[2],row[3]),j=row[4],head=tr(row[0],row[1]);
 if(j!==undefined){
   label='<button data-field="'+j+'">'+(i===4?tr('数字电路','Digital circuits'):label)+'</button> · '+paths[j].pct+'%';
   if(i===4)label+=' · SKY130 HD'
 }
 if(i===2)label+=' &nbsp; <button id="openMap">'+tr('四个方向','My fields')+'</button>';
 if(i===8)label+=' &nbsp; <a href="#projects">'+tr('查看项目 →','Projects →')+'</a>';
 if(mapMode&&i===2){
   head=tr('我眼中的微电子','My view of microelectronics');
   label='<button data-plan>'+tr('同济大学 · 培养方案','Tongji · Degree structure')+'</button>';
 }
 voice.innerHTML='<h2>'+head+'</h2><p>'+label+'</p>';
 if($('#openMap'))$('#openMap').onclick=()=>{mapMode=true;now=-1;invalidate()};
}
function updateMap(v){
 const yes=Math.abs(v-shots[2])<(mapMode ? .4 : .29);
 if(mapMode&&pendingMap&&Math.abs(v-shots[2])<.05)pendingMap=false;
 if(mapMode&&!pendingMap&&!yes){mapMode=false;now=-1}
 if(!yes){if(overlay.childElementCount)overlay.innerHTML='';return}
 if(!overlay.childElementCount){
  const positions=[[29,29],[71,29],[29,60],[71,60]];
  overlay.innerHTML=paths.map((a,i)=>'<button data-focus="'+i+'" style="left:'+positions[i][0]+'%;top:'+positions[i][1]+'%"><em>'+a.pct+'%</em>'+pair(a.name)+'</button>').join('');
 }
 const alpha=1-smooth((Math.abs(v-shots[2])-.10)/.195);
 overlay.style.opacity=mapMode?1:alpha;
 overlay.inert=!mapMode&&alpha<.6
}
overlay.onclick=e=>{
 let b=e.target.closest('button');if(!b)return;
 let j=+b.dataset.focus;mapMode=false;now=-1;
 if(j===2){openCourse(2);invalidate()}else gotoStop(mapPlaces[j])
};
function scaleBar(bar){
 if(!bar||!Number.isFinite(bar[0])){ruler.hidden=true;return}
 const [s,u]=bar,target=Math.min(101,W*.19)/s,order=Math.pow(10,Math.floor(Math.log10(target)));
 const units=[1,2,5,10].map(x=>x*order).reduce((b,c)=>Math.abs(c-target)<Math.abs(b-target)?c:b);
 const label=units>=1000?(units/1000)+(u==='µm'?' mm':' µm'):units+' '+u;
 ruler.hidden=false;
 if(ruler.dataset.caption!==label){ruler.innerHTML=label+'<i></i>';ruler.dataset.caption=label}
 ruler.lastElementChild.style.width=Math.max(1,units*s)+'px'
}
function invalidate(){dirty=true;if(!frame)frame=requestAnimationFrame(paint)}
window.redrawScene=invalidate;
function measure(){
 W=stage.clientWidth;H=stage.clientHeight;density=Math.min(devicePixelRatio||1,2,2380/Math.max(W,H));
 topPos=$('#journey').getBoundingClientRect().top+scrollY-$('header').offsetHeight;
 travel=$('#journey').offsetHeight-H;
 if(board.width!==Math.round(W*density)||board.height!==Math.round(H*density)){
  board.width=Math.round(W*density);board.height=Math.round(H*density)
 }
 invalidate()
}
function paint(ms){
 frame=0;
 if(document.hidden||scrollY+innerHeight<topPos-80||scrollY>topPos+travel+H+80){prev=0;return}
 pos=clamp((scrollY-topPos)/travel)*end;
 let current=shots.reduce((j,x,i)=>Math.abs(pos-x)<Math.abs(pos-shots[j])?i:j,0);
 if(!dirty&&ms-prev<32){frame=requestAnimationFrame(paint);return}
 dirty=false;
 if(prev&&!motion.matches)clock+=Math.min(48,ms-prev)/1000;
 prev=ms;
 let p=motion.matches?shots[current]:pos;
 updateMap(p);
 if(current!==now){now=current;cards(now)}
 const dist=Math.abs(p-shots[current]),fade=(now===8&&p>=shots[8]||mapMode&&now===2)?1:1-smooth((dist-.155)/.275);
 voice.style.opacity=fade;voice.inert=fade<.3;
 voice.style.transform='translateY('+(1-fade)*9+'px)';
 ctx.setTransform(density,0,0,density,0,0);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
 const bar=window.silicon.scene(ctx,W,H,p,clock);
 scaleBar(bar);
 if(pos<.77&&!motion.matches&&!$('#viewer').open)frame=requestAnimationFrame(paint);
}
$('#lang').onclick=()=>{
 const at=pos,inScene=scrollY>=topPos-4&&scrollY<topPos+travel+5;
 const anchor=[$('.hero'),...document.querySelectorAll('.chapter,.feature')].filter(n=>n.getBoundingClientRect().top<92).pop(),dy=anchor?.getBoundingClientRect().top;
 en=!en;try{localStorage.setItem('academicLang',en?'en':'zh');let u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)}catch{}
 fillPage();window.silicon.projectImages();overlay.innerHTML='';now=-1;measure();
 if(inScene)scrollTo(0,topPos+travel*at/end);else if(anchor){
  // fillPage replaces project cards, so resolve the new node before measuring it.
  const current=anchor.isConnected?anchor:document.getElementById(anchor.id);
  if(current)scrollBy(0,current.getBoundingClientRect().top-dy);
 }
};
$('#viewer').addEventListener('close',invalidate);
addEventListener('scroll',invalidate,{passive:true});addEventListener('resize',measure);document.addEventListener('visibilitychange',invalidate);
motion.addEventListener?.('change',invalidate);
window.silicon.projectImages();measure();document.fonts.ready.then(measure);
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return showMap();
 const idx=['mechanical','lithography','wafer','cpu117','placement','stream72','metal','inverter','transistor'].indexOf(key);
 if(idx>=0){scrollTo(0,topPos+travel*shots[idx]/end);invalidate()}
 else if(key&&key!=='en')document.getElementById(key)?.scrollIntoView()
}
if(location.hash)requestAnimationFrame(jump);
addEventListener('hashchange',jump);
