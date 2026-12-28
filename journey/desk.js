/* Still life at the beginning of the journey. One unit is 40 mm on
   the model. The paper and steel rule are drawn once into the atlas. */
window.makeWorkbench = function({box,rod,line,mat,plane,texture,tri}){

 const tau=2*Math.PI, cos=Math.cos, sin=Math.sin;
 const steel=mat('#b8c3cb',.84,.31),face=mat('#c5cdd1',.84,.26),
       edge=mat('#e2e6e5',.92,.18),cut=mat('#77808a',.78,.39),
       brass=mat('#d19a52',.83,.26),gold=mat('#ffcf88',.88,.20),
       bronze=mat('#85603a',.79,.31),ink=mat('#243039',.4,.39),
       stock=mat('#e8ddc4',0,.9),nickel=mat('#938e83',.9,.21);
 let seed=19431;
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 function paper(g,w,h){
   g.save();g.scale(w/1000,h/700);
   const blue='#22394a',sienna='#9a5037';
   g.fillStyle='#f6f0dd';g.fillRect(0,0,1000,700);
   // Paper fibres and a light, non-repro grid.
   g.fillStyle='rgba(120,94,50,.083)';
   for(let i=0;i<17000;i++)g.fillRect(1000*random(),700*random(),.5+random()*3,.55);
   const path=(points,color=blue,weight=1.3,fill=false)=>{
     g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
     if(fill){g.fillStyle=color;g.fill()}
     else{g.strokeStyle=color;g.lineWidth=weight;g.stroke()}
   };
   const rule=(x,y,X,Y,c,s)=>path([[x,y],[X,Y]],c,s);
   const rect=(x,y,W,H,s=1,c=blue)=>{g.lineWidth=s;g.strokeStyle=c;g.strokeRect(x,y,W,H)};
   const circle=(x,y,r,s=1,c=blue)=>{g.beginPath();g.arc(x,y,r,0,tau);g.lineWidth=s;g.strokeStyle=c;g.stroke()};
   const note=(s,x,y,size=10,c=blue,align='center')=>{
     g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';
     g.font='500 '+size+'px "Cascadia Mono",Consolas,monospace';g.fillText(s,x,y)
   };
   function axis(x,y,X,Y){g.setLineDash([16,3,2,3]);rule(x,y,X,Y,sienna,.94);g.setLineDash([])}
   function dimension(x,y,len,k,label,vertical=false){
     g.save();g.translate(x,y);if(vertical)g.rotate(Math.PI/2);
     rule(0,k,len,k,blue,.86);
     for(const p of [0,len]){
       const d=p?-1:1;
       rule(p,Math.sign(k)*2,p,k+Math.sign(k)*6,blue,.74);
       path([[p,k],[p+d*8,k-1.6],[p+d*8,k+1.6]],blue,0,true)
     }
     note(label,len/2,k-7,11);g.restore()
   }
   function hatch(x,y,W,H){
     g.save();g.beginPath();g.rect(x,y,W,H);g.clip();
     for(let i=-H;i<W;i+=6.5)rule(x+i,y+H,x+i+H,y,blue,.74);
     g.restore()
   }
   for(let i=0;i<=95;i++){
     const color=i%5?'#5a93a326':'#5a8b9b4d';
     rule(30+i*10,20,30+i*10,680,color,.58);
     if(i<=66)rule(30,20+i*10,980,20+i*10,color,.58)
   }
   rect(30,20,950,660,1.6);rect(35,25,940,650,.6);
   for(let i=0;i<8;i++){
     const x=30+i*118.75;
     if(i)for(const y of [15,675])rule(x,y,x,y+10);
     note(String(i+1),x+59.375,690,9)
   }
   for(let i=0;i<6;i++)note('ABCDEF'[i],19,75+110*i,10);
   // Front section A–A and its right view. All projected sizes
   // share the same 2.75 drawing units per millimetre.
   const l=118,r=382,top=203,bottom=368;
   for(const x of [118,178.5,321.5,382])rule(x,68,x,bottom+8,'#465a6944',.72);
   for(const y of [73,133.5,155.5])rule(116,y,623,y,'#465a6944',.72);
   hatch(l,133.5,264,22);
   for(const x of [148.25,351.75]){
     hatch(x-30.25,73,19.25,60.5);hatch(x+11,73,19.25,60.5);
     g.fillStyle='#f6f0dd';g.fillRect(x-11,73,22,82.5);
     for(const dx of [-11,11])rule(x+dx,73,x+dx,155.5,blue,1.8);
     axis(x,62,x,165)
   }
   path([[118,155.5],[118,73],[137.25,73]],blue,2.5);
   path([[159.25,73],[178.5,73],[178.5,133.5],[321.5,133.5],[321.5,73],[340.75,73]],blue,2.5);
   path([[362.75,73],[382,73],[382,155.5]],blue,2.5);
   rule(118,155.5,137.25,155.5,blue,2.5);rule(159.25,155.5,340.75,155.5,blue,2.5);rule(362.75,155.5,382,155.5,blue,2.5);
   dimension(l,73,60.5,-20,'22');dimension(178.5,73,143,-20,'52');
   dimension(l,73,82.5,25,'30',true);dimension(r,133.5,22,-27,'8',true);
   note('A – A',250,100,15,sienna);
   rect(458,73,165,82.5,2.3);
   g.setLineDash([8,4]);rule(458,133.5,623,133.5);
   for(const x of [491,590])for(const d of [-11,11])rule(x+d,73,x+d,155.5);
   g.setLineDash([]);axis(491,63,491,164);axis(590,63,590,164);
   dimension(458,73,165,-20,'60');dimension(491,155.5,99,22,'36');
   // Plan, bore centre marks, cutting plane, and leader.
   rect(l,top,264,165,2.6);
   for(const x of [178.5,321.5])rule(x,top,x,bottom,blue,2.1);
   for(const x of [148.25,351.75]){
     for(const y of [236,335]){circle(x,y,11,2.25);circle(x,y,13.2,.96)}
     axis(x,192,x,380)
   }
   axis(96,236,404,236);axis(104,335,396,335);
   dimension(l,top,165,25,'60',true);dimension(148.25,top,203.5,-22,'74');
   dimension(l,bottom,264,23,'96');dimension(r,236,99,-24,'36',true);
   for(const x of [104,396]){
     note('A',x,208,12,sienna);rule(x,216,x,236,sienna,1.5);
     path([[x,236],[x-2.5,226],[x+2.5,226]],sienna,0,true)
   }
   path([[343,326],[303,288],[222,288]],blue,1.15);note('4 × Ø8 H7',259,278,13);
   // Detail of the bore chamfer and a keyed section ring.
   g.save();g.translate(846,230);circle(0,0,72,1.3);
   g.beginPath();g.arc(0,0,72,0,tau);g.clip();
   for(const s of [-1,1]){
     g.save();g.scale(s,1);path([[23,80],[23,-16],[37,-30],[78,-30]],blue,2.5);
     hatch(23,-16,52,94);hatch(37,-30,42,14);g.restore()
   }
   axis(0,-75,0,75);g.restore();
   path([[815,207],[774,166],[712,166]]);note('0.8 × 45°',744,156,11);
   note('B   5 : 1',846,320,13,sienna);
   circle(351.75,236,22,1.1,sienna);path([[367,220],[391,192],[421,192]],sienna,1);note('B',413,183,12,sienna);
   // The gap between the drawing and the title block carries the pencil stroke.
   g.save();g.translate(0,68);g.scale(1,.9);rect(588,546,387,129,1.8);
   for(const y of [574,598,646])rule(588,y,975,y);
   for(const x of [654,748])rule(x,546,x,675);
   for(const x of [820,902])rule(x,646,x,675);
   note('DRAWN',621,560);note('H. ZENG',701,560,11);note('TONGJI UNIVERSITY',861,560,13);
   note('MATERIAL',621,586);note('6061-T6',701,586,11);note('ENGINEERING DRAWING',861,586,11);
   note('PART',621,622);note('01',701,622,18);note('GUIDE BLOCK',861,622,21);
   note('SCALE',621,660);note('1 : 1',701,660,12);
   note('mm',784,660);note('A3',861,660,14);note('01 / 01',939,660);g.restore();
   g.restore()
 }
 box([-.135,.002,.092],[10,.004,7],stock,0,-.045);
 box([0,.010,0],[10,.006,7],stock);
 plane([0,.015,0],10,7,mat('#fffefb',0,.92,0,texture(1024,1024,paper)));
 // Sweep the channel section, including the thin bright edge breaks.
 // Caps are inset two ways. The four apertures remain open through the stock.
 const yaw=.10;
 function part(x,y,z){return [1+x*cos(yaw)+z*sin(yaw),y+.016,-.75-x*sin(yaw)+z*cos(yaw)]}
 const profile=[[0,0],[1.175,0],[1.2,.025],[1.2,.73],[1.18,.75],[.67,.75],[.65,.73],[.65,.214],[.636,.2],[0,.2]];
 const cap=[[0,.015],[1.169,.015],[1.185,.031],[1.185,.724],[1.174,.735],[.676,.735],[.665,.724],[.665,.208],[.642,.185],[0,.185]];
 for(const side of [-1,1]){
   const P=(x,y,z)=>part(x*side,y,z);
   const triangle=(a,b,c,m,flip=false)=>{
     if((side===-1)!==flip)tri(a,c,b,m);else tri(a,b,c,m)
   };
   const quad=(a,b,c,d,m,flip=false)=>{triangle(a,b,c,m,flip);triangle(a,c,d,m,flip)};
   const front=profile.map(([x,y])=>P(x,y,.735)),back=profile.map(([x,y])=>P(x,y,-.735));
   for(let i=1;i<9;i++){
     if(i===4)continue;
     quad(back[i],back[i+1],front[i+1],front[i],[2,6].includes(i)?steel:i===8?face:edge)
   }
   for(const s of [-1,1]){
     const outer=s===1?front:back,inner=cap.map(([x,y])=>P(x,y,s*.75));
     for(let i=0;i<9;i++)quad(outer[i],outer[i+1],inner[i+1],inner[i],edge,s<0);
     quad(inner[0],inner[1],inner[8],inner[9],steel,s<0);
     for(let i=2;i<8;i++)triangle(inner[1],inner[i],inner[i+1],steel,s<0);
     // Cast rays from the bore to a rectangular half-rail. Explicit
     // corner rays keep both the outer rim and the centre seam straight.
     const z0=s*.45;
     const angles=Array.from({length:40},(_,i)=>i*tau/40);
     for(const dx of [-.255,.255])for(const z of [0,s*.735])
       angles.push((Math.atan2(z-z0,dx)+tau)%tau);
     const spokes=angles.sort((a,b)=>a-b).map(t=>{
       const dx=cos(t),dz=sin(t),r=Math.min(.255/Math.abs(dx),(dz*s>0?.285:.45)/Math.abs(dz));
       const point=(size,y)=>P(.925+dx*size,y,z0+dz*size);
       return [point(r,.75),point(.12,.75),point(.10,.73),point(.10,0)]
     });
     spokes.forEach((a,i)=>{
       const b=spokes[(i+1)%spokes.length];
       for(let j=0;j<3;j++)quad(a[j],a[j+1],b[j+1],b[j],[face,edge,cut][j])
     })
   }
 }
 // A 300 mm satin steel rule. The graduations stay locked to the blade
 // as the camera grazes the surface.
 function markings(g,w,h){
   g.save();g.scale(w/3000,h/270);
   g.fillStyle='#d1d1c7';g.fillRect(0,0,3000,270);
   for(let i=0;i<550;i++){
     g.fillStyle=i%2?'#817b711a':'#fffff040';g.fillRect(random()*3000,random()*270,1200*random(),.75)
   }
   g.fillStyle='#242833';g.font='bold 43px Consolas,monospace';g.textAlign='center';
   for(let i=0;i<=300;i++){
     const x=45+9.7*i;
     g.fillRect(x,270-(i%10?i%5?37:58:77),i%5?3.25:4.25,79);
     if(i%10===0)g.fillText(String(i/10),x,178);
     if(i%2===0)g.fillRect(x,0,3.2,i%10?24:46)
   }
   g.font='bold 32px Consolas,monospace';g.fillText('STAINLESS STEEL      300 mm',450,94);g.restore()
 }
 const blade=mat('#e4ecf6',.74,.37,0,texture(1024,1024,markings));
 box([-.44,.043,-3.45],[7.72,.056,.695],steel,.014,.048);
 plane([-.44,.073,-3.45],7.69,.665,blade,.048);
 // Two turned brass thumb screws, two washers and a third loose screw.
 function screw(x,z,r,h){
   const y=.015;
   const turn=(a,b,R,m,T=R,n=32)=>rod([x,y+a,z],[x,y+b,z],R,m,T,n);
   turn(0,.03,r*1.08,bronze);turn(.03,.049,r*1.08,gold,r);
   turn(.049,h-.032,r,brass);turn(h-.032,h,r,gold,r*.86);
   turn(h,h+.005,r*.83,brass);turn(h+.005,h+.012,r*.46,bronze,r*.38,6);
   turn(h+.012,h+.014,r*.38,ink,r*.38,6);
   for(let j=0;j<38;j++){
     const a=tau*j/38;
     const flute=(v,b)=>[x+cos(a+b)*r,y+v,z+sin(a+b)*r];
     rod(flute(.059,0),flute(h-.039,.08),.007,bronze,.007,4)
   }
 }
 screw(3.11,-2.38,.19,.34);screw(3.62,-2.17,.16,.265);
 screw(3.69,2.28,.175,.29);
 function washer(x,z){
   const p=(t,w,y)=>[x+w*cos(t),y,z+w*sin(t)];
   for(let i=0;i<32;i++){
     const a=tau*i/32,b=tau*(i+1)/32;
     const ring=(r1,y1,r2,y2,m)=>{
       const A=p(a,r1,y1),B=p(a,r2,y2),C=p(b,r2,y2),D=p(b,r1,y1);
       tri(A,B,C,m);tri(A,C,D,m)
     };
     ring(.198,.016,.198,.048,ink);ring(.198,.048,.19,.056,edge);
     ring(.19,.056,.1,.056,steel);ring(.1,.056,.1,.016,cut)
   }
 }
 washer(3.18,2.51);washer(4.16,2.05);
 // Lacquer, sharpened cedar, exposed graphite and an enameled end cap.
 const pencil=(start,angle,paint)=>{
   const pos=t=>[start[0]+t*cos(angle),.104,start[1]-t*sin(angle)];
   const span=(a,b,r,m,t=r,sides=6)=>rod(pos(a),pos(b),r,m,t,sides);
   span(0,.30,.091,ink);span(.30,.35,.093,brass);span(.35,.4,.091,paint);
   span(.4,.425,.092,gold);span(.425,3.52,.091,paint);
   span(3.52,3.86,.091,mat('#e2b97d',0,.78),.022,12);
   span(3.86,3.956,.022,ink,.004,12)
 };
 pencil([-4.45,3.08],.206,mat('#813428',.04,.29));
 // Black spring clip on the left margin with polished bent wire handles.
 box([-4.87,.075,-1.86],[.37,.125,.64],ink,.025);
 for(const t of [-1,1])rod([-4.69,.142,-1.86+t*.31],[-4.93,.142,-1.86+t*.31],.038,ink,.038,14);
 const wire=[[-4.81,.15,-2.18],[-4.61,.185,-2.14],[-4.50,.188,-2.03],[-4.21,.154,-1.98]];
 for(let i=1;i<=14;i++){
   const a=Math.PI*i/14;
   wire.push([-4.21+.117*sin(a),.154,-1.86-.12*cos(a)])
 }
 wire.push([-4.5,.188,-1.69],[-4.61,.185,-1.58],[-4.81,.15,-1.54]);
 line(wire,.022,nickel,10)
};
