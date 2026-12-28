/* A single scroll coordinate moves from gear to wafer to instructions.
   Diagrams describe concepts. Only the routed layout and waveforms are EDA exports. */
const stage=$('#stage'),cam=$('#camera'),rail=$('#rail'),voice=$('#voice'),choices=$('#choices');
cam.innerHTML=gearsSVG+'<canvas aria-hidden="true"></canvas>';
const gear=cam.querySelector('svg');gear.classList.add('gear');gear.setAttribute('aria-hidden','true');
const gearGroups=[...gear.children].slice(1,5).map((el,i)=>{
 let offset=i<2?el.firstElementChild:el;
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');
 while(offset.firstChild)g.appendChild(offset.firstChild);offset.appendChild(g);return g
});
const board=cam.querySelector('canvas'),g=board.getContext('2d'),tau=2*Math.PI,pi=Math.PI;
const img=new Image();img.src='figures/routing.png';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let W=0,H=0,mobile=false,pixel=1,view=0,now=-1,playing=!reduce.matches,active=false,frame=0,time=0,prev=0,version=6,grouped=false,press=false,manualCPU=false,manualLoad=false;
let topPos=0,travel=1,cx,cy,unit;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),ramp=(x,a,b)=>smooth((x-a)/(b-a)),lerp=(a,b,x)=>a+(b-a)*x;
const zoom=(value,a,b)=>Math.exp(lerp(Math.log(a),Math.log(b),value));
const story=()=>[
 ['2024.09',tr('机械','Start'),tr('机械大类 · 同济大学','Mechanical engineering · Tongji'),tr('我最初学的是机械','I started with mechanics'),tr('两只齿轮啮合，一边转动，另一边就会回应。后来我转到微电子，想弄清楚在一块小小的硅片上，一个变化又是怎样传到下一处的。','Turn one gear and the other responds. When I transferred to microelectronics, I wondered how one change sets off another on a much smaller scale.'),tr('向下滚动，跟着我的经历放大。','Scroll to follow my journey.')],
 [tr('转专业','Transfer'),tr('微电子','Wafer'),tr('电子与信息工程学院','Electronic and Information Engineering'),tr('从齿轮到晶圆','From gears to wafers'),tr('转专业之后，我发现同济的微电子课表里，既有半导体物理，也有电磁场和天线。它们怎么会出现在同一个专业里？','My new curriculum at Tongji put semiconductor physics alongside electromagnetic fields and antenna design. What brought all of them into the same degree?'),tr('硅晶圆 · 概念示意','Silicon wafer · Illustration')],
 [tr('同济大学 · 微电子科学与工程','Tongji · Microelectronics'),tr('四个方向','Fields'),tr('我的专业地图','A personal map'),tr('我眼中的微电子','My view of microelectronics'),tr('如果把这个专业想成十份，我会给电磁波、数字电路和器件各三份，留一份给模拟电路。这是我的直观感受。点开任意一条线，能看到我学的课和做过的事。','If I split the field into ten parts, waves, digital circuits and devices would each take three. Analog would take one. Select a path to see the courses and projects behind my personal split.'),''],
 [tr('2026 年春','Spring 2026'),tr('路径','Paths'),tr('同济中德学院 · 路径规划','CDHK · Robot motion planning'),tr('让机器选一条路','A path through the obstacles'),tr('那年春天，我跟着靳文瑞老师学习机器人导航。扩散模型可以先生成许多条可能的轨迹。到了真实的路口，机器人要怎样选出下一步？','I spent a semester with Wenrui Jin studying robot navigation. A diffusion model can propose many paths. How should a robot choose its next move?'),tr('轨迹生成示意','Illustrative paths')],
 [tr('2026 年夏','Summer 2026'),'CPU117',tr('集创赛 · SoC 赛道队长','IC Innovation Competition · Team lead'),tr('我的数字之路，从这颗 CPU 开始','The CPU that got me into digital design'),tr('做 CPU117 时，一条指令第一次在我眼前动了起来。每来一个时钟，它就向前走一级。参赛时我们拆开访存，赛后又把取指拆成两级。','Working on CPU117, I could follow an instruction through the machine one clock at a time. Our contest design split the memory stage. After the contest I split instruction fetch too.'),''],
 [tr('2026 年秋','Fall 2026'),'E203',tr('嵌入式大赛 · ASIC 赛道队长','Embedded Chip Contest · ASIC lead'),tr('算得快，也会等','Fast arithmetic, idle hardware'),tr('加速 KWT-1 时，竞赛版有 90.97% 的周期花在装载数据上。赛后我改了顺序，让阵列算这一组的同时，提前装载下一组。','Loading took 90.97% of the cycles in our contest design. Afterward I changed the schedule so the array could work on one group while the next group loaded.'),''],
 [tr('2026 年 12 月','December 2026'),tr('微波','Sensing'),tr('微波传感 · PIERS 2027 摘要已接收','Microwave sensing · PIERS 2027 abstract accepted'),tr('压力又把我带回了机械','Mechanics came back into view'),tr('柔性垫片被压下时，两个谐振峰里，一个相对稳定，另一个向低频移动。用这段变化的频差读压力，我把最初的机械和后来的电磁波连在了一起。','Pressure on a soft spacer leaves one resonance nearly fixed and shifts the other lower. Reading pressure from their separation brought mechanics and electromagnetics together.'),''],
 [tr('现在','Now'),tr('现在','Now'),tr('我接下来的方向','Where I’m headed'),tr('数字设计与 AI','Digital design and AI'),tr('做模型蒸馏时，我想让一个小网络学会几个大网络的本领。做加速器时，我又在想怎样让数据及时到达。现在，我想把这两个问题放到一起研究。','In distillation I ask how a small model can learn from several larger ones. In hardware I ask how data can reach the array in time. I want to study these two questions together.'),'']
];
const still=document.createElement('button');still.className='still';$('.storytop').insertBefore(still,$('.storytop a'));
function pauseText(){still.textContent=playing?tr('暂停动效','Pause motion'):tr('开启动效','Play motion')}
still.onclick=()=>{playing=!playing;pauseText();drawNext()};
function railInit(){
 rail.innerHTML=story().map((a,i)=>'<button data-stop="'+i+'" aria-label="'+a[0]+' '+a[3]+'">'+a[1]+'</button>').join('');
 pauseText()
}
function stageText(i){
 now=i;const a=story()[i];
 $('#stamp').textContent=a[0];
 [...rail.children].forEach((n,k)=>{if(k===i)n.setAttribute('aria-current','step');else n.removeAttribute('aria-current')});
 voice.innerHTML='<div class="kicker">'+a[2]+'</div><h2>'+a[3]+'</h2><p>'+a[4]+'</p><div id="act"></div><div id="note" class="eyebrow" style="margin-top:14px"></div>';
 let acts=[
 '<button data-stop="1">'+tr('进入微电子','Explore microelectronics')+'</button>',
 '<button data-stop="2">'+tr('展开四个方向','Explore the four fields')+'</button><a href="#courses">'+tr('课程概览','Curriculum')+'</a>',
 '<a href="#courses">'+tr('完整课程地图','Course map')+'</a>',
 '<a href="#experience">'+tr('实习经历','Internship notes')+'</a>',
 '<button id="v6">'+tr('参赛六级','Six stages')+'</button><button id="v7">'+tr('赛后七级','Seven stages')+'</button><button data-pic="bne.png">'+tr('真实波形','Waveform')+'</button>',
 '<button id="wait">'+tr('整层装载','Wait for all')+'</button><button id="group">'+tr('分组预取','Prefetch')+'</button><button data-pic="routing.png">'+tr('查看版图','Layout')+'</button>',
 '<button id="press"></button><a href="#research">'+tr('会议摘要','Abstract')+'</a>',
 '<a href="#projects">'+tr('项目记录','Projects')+'</a><button data-stop="0">'+tr('重新浏览','Replay')+'</button>'];
 $('#act').innerHTML=acts[i];$('#note').textContent=a[5];
 choices.innerHTML=i===2?paths.map((p,k)=>'<button data-field="'+k+'" style="--c:'+p.color+'"><b>'+p.pct+'%</b>'+pair(p.name)+'</button>').join(''):'';
 if(i===4){$('#v6').onclick=()=>setCPU(6,true);$('#v7').onclick=()=>setCPU(7,true);setCPU(version)}
 if(i===5){$('#wait').onclick=()=>setLoad(false,true);$('#group').onclick=()=>setLoad(true,true);setLoad(grouped)}
 if(i===6){$('#press').onclick=()=>{press=!press;pressText();drawNext()};pressText()}
}
function setCPU(n,user=false){
 version=n;if(user)manualCPU=true;
 $('#v6').setAttribute('aria-pressed',n===6);$('#v7').setAttribute('aria-pressed',n===7);
 $('#note').textContent=n===6?tr('访存分两拍 · 取指读出预算半拍','Split memory access · Half a cycle for fetch'):tr('取指请求与返回分开 · 读出预算一拍','Split instruction fetch · A full cycle to read');drawNext()
}
function setLoad(b,user=false){
 grouped=b;if(user)manualLoad=true;
 $('#wait').setAttribute('aria-pressed',!b);$('#group').setAttribute('aria-pressed',b);
 $('#note').textContent=tr('调度示意 · 同阵列 24 项门级仿真','Schedule illustration · 24 gate-level tests')+' · '+(b?'3,405.09':'2,297.81')+' FC1/s';drawNext()
}
function pressText(){$('#press').textContent=press?tr('松开垫片','Release'):tr('按压垫片','Apply pressure');$('#note').textContent=tr('响应趋势示意 · 峰位移动已放大','Illustration · Shift exaggerated')}
function measure(){
 W=cam.clientWidth;H=cam.clientHeight;mobile=innerWidth<=740;
 pixel=Math.min(2,window.devicePixelRatio||1.4);board.width=Math.round(W*pixel);board.height=Math.round(H*pixel);
 const journey=$('#journey');topPos=journey.offsetTop-$('header').offsetHeight;travel=journey.offsetHeight-stage.offsetHeight;
 cx=W*(mobile?.5:.688);cy=H*(mobile?.742:.51);unit=Math.min(W*(mobile?1.04:.625)/750,H*(mobile?.48:1.02)/530);
 update();
}
function gotoStop(i){
 const pos=topPos+travel*(i+.12)/7.35;
 window.scrollTo({top:pos,behavior:reduce.matches||Math.abs(scrollY-pos)>1.6*innerHeight?'instant':'smooth'});
}
function update(){
 let p=clamp((scrollY-topPos)/travel)*7.35;
 view=reduce.matches?Math.round(Math.min(7,p)):p;const i=clamp(Math.floor(view+.46),0,7);
 if(i!==now)stageText(i);
 if(i===4&&!manualCPU&&version!==(view>=4.26?7:6))setCPU(view>=4.26?7:6);
 if(i===5&&!manualLoad&&grouped!==(view>=5.23))setLoad(view>=5.23);
 const night=ramp(view,3.35,3.71)*(1-ramp(view,5.36,5.7))+ramp(view,6.39,6.7);
 stage.style.setProperty('--night',night);stage.classList.toggle('dark',night>.51);
 rail.style.setProperty('--fill',clamp(view/7)*100+'%');
 let d=Math.min(1,Math.abs(view-i));voice.style.opacity=reduce.matches?1:1-.86*ramp(d,.29,.53);
 voice.style.translate='0 '+(reduce.matches?0:clamp((i-view)*36,-19,19))+'px';
 active=scrollY>topPos-stage.offsetHeight-150&&scrollY<topPos+travel+stage.offsetHeight+90;
 if(active)drawNext()
}
function drawNext(){if(active&&!frame)frame=requestAnimationFrame(paint)}
function paint(ms){
 frame=0;if(!active)return;
 if(playing&&!$('#viewer').open)time+=Math.min(52,ms-prev)/1000;prev=ms;
 const t=time,p=view;
 g.setTransform(pixel,0,0,pixel,0,0);g.clearRect(0,0,W,H);
 const turn=t*.13+p*1.75;
 const v=ramp(p,.16,.86),sc=unit*(3.22+v*1.45),fade=1-ramp(p,.34,.8);
 gear.style.opacity=fade;gear.style.visibility=fade?'visible':'hidden';
 if(fade){
 gear.style.transform='translate('+(cx-(100-26*v)*sc)+'px,'+(cy-(90+15*v)*sc)+'px) scale('+sc+')';
 gearGroups.forEach((part,j)=>part.setAttribute('transform','rotate('+(turn*(j%2?1:-23/15)*180/pi)+')'));
 }
 g.save();g.translate(cx,cy);g.scale(unit,unit);
 if(p>.32&&p<2.65)waferScene(t,p);
 if(p>2.35&&p<3.76)robotRoute(t,p);
 if(p>3.35&&p<4.79)pipeline(t,p);
 if(p>4.25&&p<5.75)accelerator(t,p);
 if(p>5.37&&p<6.78)sensor(t,p);
 if(p>6.32)neural(t,p);
 g.restore();
 if(playing&&!$('#viewer').open&&!document.hidden)drawNext()
}
function path(points,color,width=1,fill=null,close=false){
 g.beginPath();points.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));if(close)g.closePath();
 if(fill){g.fillStyle=fill;g.fill()}if(color){g.lineWidth=width;g.strokeStyle=color;g.stroke()}
}
function circle(x,y,r,fill,stroke=null,weight=1){g.beginPath();g.arc(x,y,r,0,tau);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke()}}
function label(str,x,y,c,size=17,align='center'){g.textAlign=align;g.textBaseline='middle';g.fillStyle=c;g.font='480 '+size+'px InterTight, Arial, "Microsoft YaHei",sans-serif';g.fillText(str,x,y)}
function grad(x,y,w,h,colors){const a=g.createLinearGradient(x,y,w,h);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
function glow(x,y,r,c){g.save();g.shadowColor=c;g.shadowBlur=r*2;circle(x,y,r,c);g.restore()}
function square(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
const texture=document.createElement('canvas');texture.width=texture.height=1400;
function silicon(){
 const c=texture.getContext('2d');c.save();c.translate(700,700);
 const pal=['#574075','#666ec1','#8f91ac','#6486ac','#52aac2','#b2ccc8','#d0a6a4','#d6ac66','#e6cf8d','#aaaaa8','#868baa','#56487b','#304173','#6a587e','#9c71ac','#b5bccc','#a4e8db','#92b0dd','#687eb4','#584076','#576794','#816275','#cb967b','#638aa6','#574075'];
 const base=c.createConicGradient(1,-200,-255);pal.forEach((v,i)=>base.addColorStop(i/(pal.length-1),v));c.fillStyle=base;c.fillRect(-700,-700,1400,1400);
 for(let j=-14;j<14;j++)for(let i=-14;i<14;i++){
  c.save();c.translate(i*50,j*52);c.fillStyle='#101a3a55';c.fillRect(.5,.5,49,51);c.strokeStyle='#eefaffbd';c.lineWidth=.9;c.strokeRect(0,0,50,52);
  c.fillStyle=i%4===0?'#ffebea40':'#02092350';c.fillRect(3,3,31,17);c.fillRect(36,3,11,31);c.fillRect(2,36,44,13);
  for(let b=0;b<6;b++){c.fillStyle='#e0fcff75';c.fillRect(3+b*5,22,2.7,12);c.fillStyle='#27214e70';c.fillRect(4,37+b*2,40,1);c.fillRect(6,5+b*2,25,1)}
  c.restore()
 }c.restore()
}
silicon();
function waferScene(t,p){
 const entry=ramp(p,.32,.76),z=ramp(p,1.12,1.99),leave=ramp(p,2.22,2.76);
 g.save();g.globalAlpha=entry*(1-leave);
 const dx=(mobile?-153:-156)*z,R=zoom(entry,80,257)*(1-.33*z)*(1+leave*2.6);
 g.translate(dx,0);g.save();g.rotate(-.26+.26*z);g.scale(1,.69+.31*z);
 for(let i=11;i>0;i-=2)circle(0,i,R,i===7?'#b6b9c9':'#27314e');
 circle(0,0,R,'#0a1020','#758291',1.3);
 g.save();circle(0,0,R-4,null);g.clip();
 g.rotate(-.28+entry*.17+t*.023+p*.05);g.drawImage(texture,-R,-R,R*2,R*2);
 const highlight=Math.cos(t*.6+p)*R*.75;
 square(-R,-R,R*2,R*2,grad(highlight-R*.85,-R*.4,highlight+R*.85,R*.2,['#030d2d57','#8edcf838','#fff8e3a0','#96a1fc1a','#100f3948']));
 g.restore();circle(0,-R+1,4.7,'#fff');g.restore();
 if(z>.01){
  g.globalAlpha=z*(1-leave);const ends=[-186,-62,62,186];
  ends.forEach((y,i)=>{
   const col=paths[i].color,X=dx+Math.sqrt(Math.max(200,R*R-(y*.64)**2))*.83;
   path([[X,.64*y],[60,.64*y],[60+Math.abs(.36*y),y],[318,y]],col,1.6);
   circle(X,.64*y,6,'#fff',col,2);circle(X,.64*y,2.8,col);
   circle(65+Math.abs(.36*y)+((t*.27+i/4)%1)*90,y,3.1,col);
   const n=choices.children[i];if(n){n.style.left=(cx+unit*238)+'px';n.style.top=(cy+unit*y)+'px';n.style.opacity=z*(1-leave)}
  })
 }
 g.restore()
}
function robotRoute(t,p){
 const u=ramp(p,2.35,2.84),leave=ramp(p,3.14,3.74);
 g.save();g.globalAlpha=u*(1-leave);let f=zoom(u,0.46,1)*(1+leave*1.6);g.scale(f,f);
 const hills=[[-92,44,55,145],[103,-88,42,105],[240,65,63,80],[-260,-155,90,40]];
 function world(x,y){let h=0;for(const [a,b,r,k] of hills)h+=k*Math.exp(-((x-a)**2+(y-b)**2)/(r*r));return [x*.9-y*.44,x*.255+y*.59-h]}
 for(let i=-20;i<=20;i++){
  let first=[],second=[];for(let j=-35;j<=35;j++){first.push(world(9*j,i*10));second.push(world(i*15,5.7*j))}
  path(first,'#4677a18a',1,'rgba(237,245,255,.72)');path(second,'#32649450',.9)
 }
 const curve=(v,k)=>world(-295+590*v,-85+170*v+95*Math.sin(tau*v)+31*Math.sin(v*13+k)*Math.sin(pi*v));
 for(let i=0;i<10;i++)path(Array.from({length:100},(_,n)=>curve(n/99,i*.55)),'#c4815d60',1.3);
 path(Array.from({length:100},(_,n)=>curve(n/99,0)),'#a5431d',3);
 [0,1].forEach(v=>{const [x,y]=curve(v,0);circle(x,y,7,'#fff','#aa4a25',2.1);circle(x,y,3,'#aa4a25')});
 let [x,y]=curve((t*.115+.2)%1,0);circle(x,y,17,'#ce5d2528');glow(x,y,7,'#b6491b');label('x(t)',x,y-25,'#9a4318',18);
 g.restore()
}
function port(x,y,w,h,d,top,side,rim){
 const corners=[[x-w,y],[x,y-h],[x+w,y],[x,y+h]];
 path([[x-w,y],[x,y+h],[x,y+h+d],[x-w,y+d]],rim,.9,side,true);
 path([[x+w,y],[x,y+h],[x,y+h+d],[x+w,y+d]],rim,.9,'#213855',true);
 path(corners,rim,1,top,true)
}
function pipeline(t,p){
 const entry=ramp(p,3.36,3.88),leave=ramp(p,4.29,4.79),n=version,step=640/n;
 const labels=n===6?['IF','ID','EX','M1','M2','WB']:['IF1','IF2','ID','EX','M1','M2','WB'];
 const labelsZh=n===6?['取指','译码','执行','访存请求','访存返回','写回']:['取指请求','取指返回','译码','执行','访存请求','访存返回','写回'];
 const labelsEn=n===6?['Fetch','Decode','Execute','Request','Return','Writeback']:['Request','Fetch','Decode','Execute','Request','Return','Writeback'];
 const phase=(t*1.52+.35)%n,index=Math.floor(phase);
 g.save();g.globalAlpha=entry*(1-leave);let s=zoom(entry,.42,1)*zoom(leave,1,2.2);g.scale(s,s);
 for(let j=-9;j<=9;j++){
 const y=12*j;path([[-335,y+70],[-270,y+7],[266,y+7],[335,y-62]],'#5ba8dc22',1);
 }
 for(let i=0;i<n;i++){
 const x=(i-(n-1)/2)*step,hot=i===index;
 const yy=hot?-22:0;
 for(let j=0;j<5;j++)path([[x-21+j*10,28],[x-21+j*10,99],[x-34+j*10,112],[x-34+j*10,130]],hot?'#69f9e9af':'#44829f70',1.2);
 for(let j=2;j>=0;j--)port(x,yy+8*j,step*.49,step*.265,7,j?'#12283e':hot?'#adffed':'#25455f',hot?'#148b92':'#1c354c',hot?'#b1ffe9':'#5f8eae');
 label(labels[i],x,yy,hot?'#0e2a32':'#f5fbff',22);
 label((en?labelsEn:labelsZh)[i],x,83,hot?'#7dffe5':'#a5bbc8',mobile?20:16);
 if(hot){
 path([[x,yy-33],[x,-108]],'#9eebd8',1.6);
 glow(x,-108,4.5,'#93ffdc');
 label('LW',x,-130,'#bcffec',22);
 }
 }
 for(let i=0;i<n;i++){
 const x=-320+i*step;path([[x,177],[x,146],[x+step/2,146],[x+step/2,177],[x+step,177]],'#85b3d7',1.6)
 }
 const clock=-320+phase*step;path([[clock,129],[clock,196]],'#6bffd3',2.2);
 label('lw  x5, 0(x1)',-320,-191,'#a2c3dc',24,'left');label('CLK  '+(index+1)+' / '+n,320,-191,'#9cf9dd',23,'right');
 g.restore()
}
function die(x,y,scale,angle,tilt){
 g.save();g.translate(x,y);g.scale(scale,scale);g.scale(1,tilt);g.rotate(angle);
 for(let i=12;i>=0;i-=1.5){
 g.save();g.translate(i*Math.sin(angle),i*Math.cos(angle));
 square(-182,-182,364,364,i===0?'#030812':i===6?'#b4adc3':i>8?'#0e1830':'#395071');
 g.restore()
 }
 if(img.naturalWidth)g.drawImage(img,-175,-175,350,350);
 g.lineWidth=1;g.strokeStyle='#acd6ed';g.strokeRect(-180,-180,360,360);
 g.restore()
}
function accelerator(t,p){
 const entry=ramp(p,4.28,4.76),leave=ramp(p,5.32,5.74);
 g.save();g.globalAlpha=entry*(1-leave);
 let s=zoom(entry,.34,1)*zoom(leave,1,2.9);g.scale(s,s);
 const focus=ramp(p,4.7,5.33);
 const angle=.5*(1-focus)+.07*Math.cos(t*.3),tilt=.68+.32*focus;
 const cyc=(t*.205+.1)%1;
 g.save();g.translate(0,-50);
 g.beginPath();g.roundRect(-340,-207,680,391,2);g.clip();
 const factor=.95+1.4*focus;let X=-177*focus;
 die(X,0,factor,angle,tilt);
 g.translate(X,0);g.scale(factor,factor*tilt);g.rotate(angle);
 const lanes=grouped?8:4;
 for(let i=0;i<16;i++){
 const x=47+(i%4)*29.45, y=-49+Math.floor(i/4)*34.1;
 let on=grouped?cyc>.2:cyc>.62;
 path([[x-11,y-10],[x+11,y-10],[x+11,y+10],[x-11,y+10]],on?'#fff3bd':'#74c3f5',1/factor,on?'#fac34d77':'#00091a88',true);
 if(on){glow(x,y,1.9+Math.sin(i*1.5+t*9)*.7,'#fffbd4')}
 }
 for(let j=0;j<lanes;j++){
  let v=((t*1.2+j*.76)%1),yy=-54+(j%4)*33;path([[-139,yy],[37,yy]],'#5fdbfa66',1);if(cyc<(grouped?.8:.62))glow(-139+176*v,yy,1.7,'#a0f7ff')
 }
 g.restore();
 const side=-202,w=507;label(tr('数据装载','Load'),-319,173,'#abdef2',17,'left');label(tr('阵列计算','Compute'),-319,212,'#90ffc8',17,'left');
 for(let j=0;j<2;j++)square(side,164+j*39,w,16,'#a1c1dd23');
 for(let j=0;j<4;j++){
  const load=grouped?j*.20:j*.155,calc=grouped?(j+1)*.20:.62+j*.095;
  const width=grouped?.2:.155, cw=grouped?.20:.095;
  square(side+load*w,164,width*w-3,16,cyc>=load&&cyc<load+width?'#87e7ff':'#4a819c');
  square(side+calc*w,203,cw*w-3,16,cyc>=calc&&cyc<calc+cw?'#99ffda':'#347864')
 }
 path([[side+cyc*w,157],[side+cyc*w,228]],'#fff',1.5);g.restore()
}
let pressure=0;
function sensor(t,p){
 const u=ramp(p,5.35,5.83),leave=ramp(p,6.31,6.76);
 pressure=playing?lerp(pressure,press?1:0,.11):Number(press);
 g.save();g.globalAlpha=u*(1-leave);let f=zoom(u,.4,1)*zoom(leave,1,2.6);g.scale(f,f);
 const top=-159+pressure*42;
 port(0,-72,260,85,13,'#d7e2ee','#82a3c5','#3a5173');
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const x=(col-row)*29,y=-72+(row+col-7)*9,h=46-pressure*27;
  path([[x-26,y],[x,y+8],[x,y-h]],'#466eab',.8,'#bfdcf8',true);
  path([[x+26,y],[x,y+8],[x,y-h]],'#466eab',.8,'#86acd2',true)
 }
 g.save();g.globalAlpha*=.74;port(0,top,260,85,8,'#e6f4fa','#5f8bba','#234d85');g.restore();
 for(let k=0;k<3;k++){
  g.save();g.translate(0,top);g.scale(1,.3269);g.rotate(pi/4);g.strokeStyle='#916628';g.lineWidth=5;let a=62+24*k;g.strokeRect(-a,-a,a*2,a*2);g.restore()
 }
 const line=[];for(let i=-290;i<=290;i++){
 const a=125-pressure*75;let y=77+118*Math.exp(-((i+140)**2)/550)+130*Math.exp(-((i-a)**2)/620);
 line.push([i,y])
 }
 path([[-290,36],[-290,224],[290,224]],'#747d89');path(line,'#2355b1',3.4);label('S₁₁',-310,49,'#425379',23);
 g.setLineDash([5,4]);path([[-140,207],[-140,49],[125-pressure*75,49],[125-pressure*75,207]],'#ae552c',1.6);g.setLineDash([]);
 label('Δf',-10-pressure*38,31,'#ad501c',22);label('f',310,224,'#434e58',20);g.restore()
}
function neural(t,p){
 const u=ramp(p,6.32,6.91);
 g.save();g.globalAlpha=u;let s=zoom(u,.37,1);g.scale(s,s);
 const N=[5,9,12,7,4];
 const neuron=(i,j)=>[-310+i*82, (j-(N[i]-1)/2)*34+Math.cos(t*.55+i+j*.2)*7];
 for(let i=0;i<5;i++)for(let j=0;j<N[i];j++){
  const [x,y]=neuron(i,j);
  for(let k=0;k<(N[i+1]||1);k++){
   const b=i===4?[146,0]:neuron(i+1,k);
   path([[x,y],b],i===4?'#7affdace':'#79b4f74f',i===4?1.6:.8);
   if((j*11+k)%6===0){const r=(t*.75+.17*j+k*.72)%1;circle(lerp(x,b[0],r),lerp(y,b[1],r),2.1,'#aaffde')}
  }
  circle(x,y,4,'#bce1ff','#589dd2',1.2)
 }
 for(let k=-5;k<=5;k++)path([[50,k*4],[96,k*4],[138,k*8],[215,k*8]],'#7bffe4a0',1.2);
 die(184,0,.72,.70+Math.cos(t*.42)*.09,.75);
 label('MODEL',-146,236,'#add4f7',18);label('SILICON',184,236,'#9effdc',18);g.restore()
}
$('#lang').onclick=()=>{
 const old=now,inside=scrollY>=topPos-1&&scrollY<=topPos+travel+2;
 const locationOnRail=view;const sections=[$('.hero'),...$$('.chapter')];
 const el=sections.filter(x=>x.getBoundingClientRect().top<=90).pop(),y=el?.getBoundingClientRect().top||0;
 const opened=$$('details[open]').map(d=>d.id);en=!en;try{localStorage.setItem('academicLang',en?'en':'zh');const u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)}catch{}fillPage();opened.filter(Boolean).forEach(id=>$('#'+id).open=true);
 railInit();measure();if(inside){scrollTo(0,topPos+travel*locationOnRail/7.35);stageText(old)}else if(el)scrollBy(0,el.getBoundingClientRect().top-y);update()
};
$('#viewer').addEventListener('close',drawNext);
addEventListener('scroll',update,{passive:true});addEventListener('resize',measure);img.onload=drawNext;
document.addEventListener('visibilitychange',drawNext);
railInit();measure();document.fonts.ready.then(measure);
if(location.hash&&location.hash!=='#en'){const a=document.getElementById(location.hash.slice(1));if(a){if(a.tagName==='DETAILS')a.open=true;requestAnimationFrame(()=>a.scrollIntoView())}}

