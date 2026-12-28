'use strict';
(() => {
  const ink = '#101b28', white = '#f5f9ff', blue = '#6ddbc8', orange = '#ffb574';
  const dim = '#abbfd1', rule = '#33495e', tau = 2 * Math.PI;
  const clamp = u => Math.max(0, Math.min(1, u));
  function ease(u) { u = clamp(u); return u*u*(3-2*u); }
  const mix = (a,b,u) => a.map((v,i)=>v+(b[i]-v)*u);
  function poly(g, points, stroke, w=1, fill, close=false) {
    g.beginPath();
    for (const [i,[x,y]] of points.entries()) i ? g.lineTo(x,y) : g.moveTo(x,y);
    if (close) g.closePath();
    if (fill) { g.fillStyle=fill; g.fill(); }
    if (stroke) { g.strokeStyle=stroke; g.lineWidth=w; g.stroke(); }
  }
  function circle(g, [x,y], r, stroke, w=1, fill) {
    g.beginPath(); g.arc(x,y,r,0,tau);
    if(fill) { g.fillStyle=fill; g.fill(); }
    if(stroke) { g.strokeStyle=stroke; g.lineWidth=w; g.stroke(); }
  }
  function label(g,s,x,y,color=white,size=21,align='left',bold=500) {
    g.font=bold+' '+size+'px "Inter Tight", "Segoe UI", "Microsoft YaHei", sans-serif';
    g.fillStyle=color; g.textBaseline='middle'; g.textAlign=align; g.fillText(s,x,y);
  }
  function frame(g,title,mode,steps,k,progress) {
    g.save(); g.lineJoin=g.lineCap='round'; g.fillStyle=ink; g.fillRect(0,0,800,600);
    const light=g.createRadialGradient(257,295,30,257,295,315);
    light.addColorStop(0,'#1b3448'); light.addColorStop(1,ink);
    g.fillStyle=light; g.fillRect(0,76,512,438);
    for(let x=28;x<505;x+=20) for(let y=94;y<506;y+=20) {
      g.fillStyle='#7898ad39'; g.fillRect(x,y,1.4,1.4);
    }
    label(g,title,28,40,white,27,'left',650);
    label(g,mode,770,40,blue,20,'right');
    poly(g,[[28,76],[772,76]],rule); poly(g,[[516,100],[516,494]],rule);
    for(let i=0;i<3;i++) {
      const x=28+i*252, active=i===k;
      poly(g,[[x,522],[x+234,522]],rule,3);
      const part=i<k ? 1 : active ? progress : 0;
      if(part) poly(g,[[x,522],[x+234*part,522]],blue,3);
      label(g,'0'+(i+1),x,560,i<=k ? blue : dim,20);
      label(g,steps[i],x+36,560,active ? white : dim,21,'left',active ? 650 : 500);
    }
  }
  function stat(g,y,name,value,c=white) {
    label(g,name,542,y,dim,20); label(g,value,542,y+37,c,25,'left',600);
  }

  // Station coordinates, angular errors and clipped polygon from CUMCM-2026-B,
  // demo_q1.py, case C, first three bearings with --error 1.
  const points=[[1200,200],[578.115295,1055.950865],[-428.115295,729.006727]];
  const angles=[180.6,251.2,324.3];
  const corners=[[305.304989,206.246251],[272.918345,206.472356],[299.109632,186.949972]];
  const midpoint=[286.013988,196.711164], center=[289.072960,200.815090];
  function robot(g,p,heading,travel) {
    g.save(); g.translate(...p); g.rotate(heading);
    circle(g,[0,0],22,'#ffb57470',1,'#172333eb');
    for (const i of [-1,1]) for(const j of [-1,1]) {
      const stride= Math.sin(travel)*i*j;
      poly(g,[[i*7,j*5],[i*8+stride*3,j*11],[i*10+stride*4,j*14]],white,3);
    }
    g.fillStyle=orange; g.fillRect(-12,-6,23,12); g.fillRect(12,-5,5,10);
    g.fillStyle=ink; g.fillRect(-7,-3,12,6);
    g.restore();
  }
  function drawModel(g,t,english) {
    const tr=(zh,en)=>english?en:zh;
    const k=t<5.6 ? 0 : t<13.6 ? 1 : 2;
    const time=t-[0,5.6,13.6][k], u=time/[5.6,8,7.4][k];
    frame(g,[tr('全向搜索 · 七站覆盖','Seven-station coverage'),tr('算例 C · 三次测向','Case C · Three bearings'),tr('算例 C · 选择光学定位点','Case C · Optical search point')][k],
      tr('数模 B 题 · 几何演示','CUMCM B · Geometry'),
      [tr('布设检测点','Scan stations'),tr('交会定位','Triangulation'),tr('光学定位','Optical range')],k,u);
    const ox=258,oy=296;
    if(k===0) {
      const r=202, d=r*2/3, reach=r*1000/1800;
      const stations=[[ox,oy],...Array.from({length:6},(_,i)=>[ox+d*Math.cos(i*tau/6),oy-d*Math.sin(i*tau/6)])];
      g.save(); circle(g,stations[0],r); g.clip();
      for(let i=0;i<7;i++) {
        const p=stations[i], f=ease((time+0.42-i*.52)/.68);
        if(f) circle(g,p,reach*f,'#6ddbc895',1.5,'#62e7cf17');
      }
      g.restore();
      circle(g,stations[0],r,dim,1.5);
      g.setLineDash([4,7]); circle(g,stations[0],d,dim,1.3); g.setLineDash([]);
      for (let i=0;i<7;i++) {
        const p=stations[i];
        circle(g,p,6,ink,2,time+.42>i*.52 ? blue : dim);
        label(g,i+1,p[0]+12,p[1]-16,white,20);
      }
      if(time>3.75) {
        const edge=[ox+r*Math.cos(tau/12),oy-r*.5];
        const f=ease((time-3.75)/.66);
        for(const p of [stations[1],stations[2]]) poly(g,[p,mix(p,edge,f)],orange,2.5);
        circle(g,edge,5,ink,1.5,orange); label(g,'G',edge[0]+14,edge[1]-8,orange,22);
      }
      stat(g,118,tr('搜索半径','Search radius'),'1,800 m');
      stat(g,211,tr('最小接收半径','Minimum range'),'1,000 m',blue);
      stat(g,304,tr('七站覆盖半径','Covering radius'),'968.902 m',orange);
      poly(g,[[542,390],[770,390]],rule);
      label(g,tr('七站都未收到信号','No signal at all seven'),542,426,white);
      label(g,tr('可排除该全向频道','rules out this channel.'),542,462,white);
    } else if(k===1) {
      const project=([x,y])=>[ox+(x-355)*.214,oy-(y-535)*.214];
      const route=[[0,0],...points].map(project);
      const elapsed=time/2.48, i=Math.min(Math.floor(elapsed),2);
      const segment=elapsed-i, moving=ease(segment/.56);
      const p=mix(route[i],route[i+1],moving);
      const taken=i+(moving===1?1:0);
      const guide=project([300,200]);
      g.save(); g.beginPath(); g.rect(15,90,490,414); g.clip();
      g.setLineDash([5,7]); circle(g,guide,900*.214,'#98bbcb75',1.4); g.setLineDash([]);
      poly(g,route.slice(0,i+1).concat([p]),orange,2.8);
      for(let j=0;j<taken;j++) {
        const start=route[j+1], len=388*ease((elapsed-j-.56)*4);
        const end=a=>[start[0]+len*Math.cos(a*tau/360),start[1]-len*Math.sin(a*tau/360)];
        poly(g,[end(angles[j]-1),start,end(angles[j]+1)],blue,1.6,'#6ddbc858');
      }
      g.restore();
      route.forEach((pt,n)=>{
        circle(g,pt,6,ink,2,n<=taken?orange:dim);
        label(g,n?'S'+n:'O',pt[0]+(n===1?10:-14),pt[1]+(n===2?32:-27),white,20,'center');
      });
      if(taken===3) {
        circle(g,guide,14+6*Math.sin(t*5),white,1.8); circle(g,guide,4,null,0,white);
      }
      const next=route[i+1], prev=route[i];
      robot(g,p,Math.atan2(next[1]-prev[1],next[0]-prev[0]),moving*8*tau);
      label(g,tr('静止测向','Stationary readings'),542,126,white,23,'left',600);
      for(let j=0;j<3;j++) {
        label(g,'S'+(j+1),542,194+54*j,dim,21);
        label(g,j<taken?angles[j].toFixed(1)+'°':'—',765,194+54*j,j<taken?blue:dim,25,'right',600);
      }
      poly(g,[[542,351],[770,351]],rule);
      stat(g,389,tr('测向误差界','Bearing error'),'±1°',blue);
      label(g,tr('移动路线示意','Illustrative route'),542,477,orange,20);
    } else {
      const f=ease((time-2.55)/1.25), scale=8.3;
      const map=([x,y])=>[ox+(x-center[0])*scale,oy-(y-center[1])*scale];
      const pos=map(mix(midpoint,center,f)), shape=corners.map(map);
      const far=Math.max(...shape.map(p=>Math.hypot(p[0]-pos[0],p[1]-pos[1])));
      const valid=far<20*scale, c=valid ? blue : orange;
      circle(g,pos,20*scale,white,1.8,'#cedce40a');
      g.setLineDash([5,6]); circle(g,pos,far,c,2); g.setLineDash([]);
      poly(g,shape,blue,2.2,'#6ddbc82a',true);
      for (let j=0;j<3;j++) {
        poly(g,[pos,shape[j]],j===0?c:'#ffffff70',j===0?2.5:1.3);
        circle(g,shape[j],5,ink,1.5,j===0?c:white);
      }
      circle(g,pos,7,ink,2,c);
      if (f===1) circle(g,pos,20*scale*((time-3.8)%1.8)/1.8,'#6ddbc872',1.4);
      label(g,f===0?tr('最长边中点','Diameter midpoint'):f===1?tr('最小覆盖圆圆心','Min. circle center'):tr('移动圆心','Shifting center'),542,122,white,22,'left',600);
      stat(g,198,tr('光学定位半径','Optical radius'),'20 m');
      stat(g,300,tr('最远顶点距离','Farthest vertex'),(far/scale).toFixed(2)+' m',c);
      poly(g,[[542,388],[770,388]],rule);
      label(g,tr('三角形候选区域','Feasible triangle'),542,426,dim);
      label(g,valid?tr('全部落入光学范围','Fully within range'):tr('一个顶点超出范围','One vertex outside'),542,462,c,21,'left',600);
    }
    g.restore();
  }

  // Exact public figures/pattern.svg path, expressed in grid coordinates
  // (each original path coordinate divided by 3.5). No image fetch needed.
  const pattern = 'M4 64H3V62H1V61H0V58H1V57H0V55H1V54H0V53H2V54H6V53H8V52H9V51H8V43H9V42H10V41H11V39H12V40H14V39H15V38H16V36H18V37H19V36H20V34H21V32H22V30H21V29H20V24H21V22H23V21H24V20H26V19H27V18H28V17H29V16H31V15H34V17H36V18H40V19H42V20H44V19H47V18H49V17H50V18H51V14H52V13H53V11H52V10H57V9H58V8H59V5H61V4H63V0H64V5H63V6H64V9H63V10H64V22H62V24H61V23H59V24H60V25H56V24H55V26H54V28H53V29H52V28H51V30H49V31H48V34H47V36H45V37H43V38H42V39H41V40H40V41H39V43H38V44H37V45H36V46H35V47H34V48H33V50H32V51H33V52H32V53H33V54H32V56H33V57H34V58H35V57H36V58H37V57H39V56H43V57H44V59H45V61H44V62H43V64H41V63H40V64H36V63H35V64H34V63H33V64H25V63H22V64H12V63H11V64H8V63H7V64H6V62H5V63H4V64M63 21V20H62V21H63M45 64V63H47V64H45M60 64V63H64V64H60M1 63H0V62H1V63M64 62H63V59H64V62M47 59V58H48V59H47M50 56H49V53H50V52H52V53H53V52H54V54H52V55H53V56H51V55H50V56M52 51H53V52H52V51M0 44V43H1V44H0M1 40H0V38H1V40M13 39V38H14V39H13M18 35H19V36H18V35M0 33V32H1V33H0M0 28V19H1V18H0V0H7V1H8V0H9V1H10V0H13V1H14V0H16V1H17V0H23V1H24V2H25V3H23V6H21V8H18V9H17V10H10V11H9V12H8V15H7V17H8V20H9V23H8V24H7V25H6V27H3V28H0M64 27H63V25H64V27M63 24V23H64V24H63M22 21V20H23V21H22M35 16V15H36V16H35M52 13H51V11H52V13M36 1V0H37V1H36Z';
  let tilePath;
  function cell(g,size,color) {
    if(!tilePath) tilePath=new Path2D(pattern);
    g.save(); g.translate(-size/2,size/2); g.scale(size/64,-size/64);
    g.fillStyle=color; g.fill(tilePath,'evenodd'); g.restore();
  }
  function beam(g,start,end,width,c,t,amount) {
    if(amount<=0) return;
    const dx=end[0]-start[0], dy=end[1]-start[1], d=Math.hypot(dx,dy)*amount;
    g.save(); g.translate(...start); g.rotate(Math.atan2(dy,dx));
    const light=g.createLinearGradient(0,-width,0,width);
    light.addColorStop(0,c+'00'); light.addColorStop(.5,c+'60'); light.addColorStop(1,c+'00');
    g.fillStyle=light; g.fillRect(0,-width,d,width*2);
    poly(g,[[0,0],[d,0]],c,2.2);
    for(let x=(t*53)%23;x<d-6;x+=23)
      poly(g,[[x,-width*.74],[x,width*.74]],c+'bb',1.6);
    if(d>13) poly(g,[[d-12,-6],[d,0],[d-12,6]],c,2,c,true);
    g.restore();
  }
  function drawMeta(g,t,english) {
    const tr=(zh,en)=>english?en:zh;
    const steps=[tr('周期单元','Unit cell'),tr('平面波入射','Incident wave'),tr('衍射分光','Diffraction')];
    const k=t<4.5?0:t<8.5?1:2;
    const f=ease((t-1.35)/2.85), illuminate=ease((t-4.5)/1.65), split=ease((t-8.5)/2.05);
    frame(g,[tr('图案与高度 · 周期排布','Pattern and periodic array'),tr('入射光照亮超表面','Illuminating the surface'),tr('透射光沿不同方向传播','Transmitted diffraction orders')][k],
      tr('光路示意 · 非仿真结果','Schematic · Not to scale'),steps,k,(t-[0,4.5,8.5][k])/[4.5,4,6.5][k]);
    const cx=260, cy=285-18*f;
    const pitch=244-138*f, angle=f*Math.PI/4, skew=1-.64*f;
    const ax=Math.cos(angle), ay=Math.sin(angle), depth=14*f;
    const tileAt=(x,y)=>[cx+pitch*(ax*x-ay*y),cy+pitch*(ay*x+ax*y)*skew];
    if(k===2) {
      for(let j=-1;j<=1;j++) {
        const tip=[cx+179*j, j===0?461:428];
        beam(g,[cx,cy+depth],tip,22,orange,t-8.5,split);
        if(split>.88) label(g,'m = '+(j===1?'+1':j===0?'0':'−1'),tip[0],tip[1]+29,orange,21,'center',600);
      }
    }
    g.save(); g.beginPath(); g.rect(14,84,491,418); g.clip();
    if(f>.1) {
      const a=tileAt(-1.5,1.5), b=tileAt(1.5,1.5), c=tileAt(1.5,-1.5);
      const lower=p=>[p[0],p[1]+depth];
      g.save(); g.globalAlpha=ease((f-.57)/.43);
      poly(g,[a,b,lower(b),lower(a)],'#38788b',1,'#254254',true);
      poly(g,[b,c,lower(c),lower(b)],'#38788b',1,'#132e42',true);
      g.restore();
    }
    for(let x=-1;x<=1;x++) for(let y=-1;y<=1;y++) {
      const mid=!x&&!y, alpha=mid?1:ease((f-.65)/.35);
      if(alpha<=0) continue;
      g.save(); g.globalAlpha=alpha; g.translate(...tileAt(x,y)); g.scale(1,skew); g.rotate(angle);
      g.fillStyle=mid?'#153b4c':'#172e3e';
      g.fillRect(-pitch/2,-pitch/2,pitch,pitch);
      cell(g,pitch,mid?blue:'#479d99');
      g.lineWidth=mid?2.5:1.3; g.strokeStyle=mid?white:'#7399ab';
      g.strokeRect(-pitch/2,-pitch/2,pitch,pitch);
      g.restore();
    }
    g.restore();
    if(k===0 && f<.74) {
      g.save(); g.globalAlpha=1-ease((f-.42)/.32);
      label(g,tr('单元俯视图','Top view'),cx,468,blue,21,'center');
      g.restore();
    }
    if(k>0) {
      beam(g,[cx,98],[cx,cy-3],47,blue,t-4.5,illuminate);
      label(g,tr('入射波','Incident'),330,127,blue,21);
      if(illuminate===1) {
        g.save(); g.translate(cx,cy); g.scale(1,.36);
        for(let j=0;j<3;j++){
          const q=(Math.max(0,t-6.15)*.58+j/3)%1;
          g.globalAlpha=.7*(1-q); circle(g,[0,0],q*148,white,2.2);
        }
        g.restore();
      }
    }
    label(g,tr('单元图案','Cell pattern'),542,112,white,22,'left',600);
    g.save(); g.translate(632,213);
    g.fillStyle='#1c3b4e'; g.fillRect(-70,-70,140,140); cell(g,140,blue);
    g.lineWidth=1.5; g.strokeStyle=dim; g.strokeRect(-70,-70,140,140); g.restore();
    // Schematic cross-section. Heights and outgoing angles are illustrative.
    const h=30+12*Math.sin(Math.min(t,4.5)*tau/4.5);
    g.fillStyle='#42617a'; g.fillRect(545,359,170,12);
    for(let i=0;i<3;i++){g.fillStyle=blue; g.fillRect(550+57*i,359-h,34,h);}
    poly(g,[[721,359-h],[735,359-h],[735,359],[721,359]],orange,1.8);
    label(g,'h',747,359-h/2,orange,21);
    label(g,tr('高度 h · 剖面示意','Height h · Side view'),542,400,dim,20);
    poly(g,[[542,425],[770,425]],rule);
    label(g,[tr('重复排列单元','Repeat the pattern'),tr('波前平行于表面','Parallel wavefronts'),tr('示例仅画三个级次','Three orders shown')][k],542,465,k===2?orange:blue,21);
    g.restore();
  }
  window.opticsUnit=cell;
  window.projectFilms.model={duration:21,draw:drawModel};
  window.projectFilms.meta={duration:15,draw:drawMeta};
})();
