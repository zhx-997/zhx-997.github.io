/* DUV scanner cutaway. All elements drawn in the same orthographic view.
   Lens prescription, visible colour of the DUV path and separations are schematic. */
(()=>{
'use strict';
const PI=Math.PI, tau=2*PI;
const steel=['#141d29','#57636f','#c0c8cd','#fafcfb','#909cab','#687483','#e0e3df','#98a2ab','#485569','#233041','#43515d','#8b9699','#182130'];
const black=['#12171f','#34404c','#465364','#151c26','#202731','#141824','#080d14','#262e37','#18212c','#080b12'];
const Ti=['#685845','#d5b88c','#fff6d8','#d2bb90','#957345','#fff4c2','#635135'];
const sky=['#101a32','#325e84','#9fc1df','#d4e9ff','#5362ac','#161940','#7394af','#16375f'];
let body,stage,g;
function make(w,h,ratio,x,y){
 const el=document.createElement('canvas');
 el.width=w*ratio;el.height=h*ratio;
 g=el.getContext('2d');g.scale(ratio,ratio);g.translate(x,y);return el;
}
function ramp(x,y,u,v,stops){
 let c=g.createLinearGradient(x,y,u,v);
 stops.forEach((q,i)=>c.addColorStop(i/(stops.length-1),q));return c
}
const across=(x,w,colors)=>ramp(x,0,x+w,0,colors);
const down=(y,h,colors)=>ramp(0,y,0,y+h,colors);
function fill(col){g.fillStyle=col;g.fill()}
function stroke(col,w=.8){g.lineWidth=w;g.strokeStyle=col;g.stroke()}
function box(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function shape(points,col){
 g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(col)
}
function oval(x,y,w,h,color){
 g.beginPath();g.ellipse(x,y,w,h,0,0,tau);fill(color)
}
function bolt(x,y,r=5,ratio=1){
 g.save();g.translate(x,y);g.scale(r,r*ratio);
 oval(0,0,1.15,1.15,down(-1,2,['#101728','#fbfcff']));
 oval(0,0,1,1,'#121119');oval(0,.04,.84,.84,down(-1,2,['#fafcfb','#858d9a','#2a3239']));
 g.beginPath();for(let n=0;n<6;n++)g.lineTo(Math.cos(n*PI/3+.2)*.47,Math.sin(n*PI/3+.2)*.47);
 g.closePath();fill('#131a24');g.restore()
}
// Anodized retainer seen in section. The open central part exposes the optical surfaces.
function collar(y,top,bot,h,cut,material,holes=false){
 const r=Math.max(top,bot),face=across(-r,r*2,material);
 const rise=r*.11;
 for(const s of [-1,1]){
  g.save();g.scale(s,1);
  const x=cut*top,z=cut*bot,v=rise*(1-cut*cut);
  g.beginPath();g.moveTo(top,y);g.lineTo(bot,y+h);g.quadraticCurveTo(bot*.96,y+h+v*.65,z,y+h+v);
  g.lineTo(x,y+v);g.quadraticCurveTo(top*.96,y+v*.65,top,y);g.closePath();fill(face);
  g.save();g.clip();
  box(0,y,r+1,h+rise,down(y,h+rise,['#0009','#fff1','#0000','#03091b66']));
  for(let i=0;i<h;i+=1.9){
   g.beginPath();g.moveTo(r+1,y+i);g.quadraticCurveTo(r*.92,y+i+v*.68,cut*r,y+i+v);
   stroke(i%4<2?'#ffffff28':'#0c151e44',.48)
  }
  if(holes)for(let j=0;j<3;j++){
   let a=.17+.33*j;
   bolt(z+(bot-z)*a,y+h*.52+v*(1-a*.55),4.9,1.1);
  }
  g.restore();
  g.beginPath();g.moveTo(top,y+.6);g.quadraticCurveTo(top*.96,y+v*.65,x,y+v);stroke('#ebf6ffbc',1);
  g.beginPath();g.moveTo(bot,y+h);g.quadraticCurveTo(bot*.96,y+h+v*.65,z,y+h+v);stroke('#050d19cc',1.6);
  shape([[x,y+v],[z,y+h+v],[z-9,y+h+v-3],[x-9,y+v-3]],down(y,h+v,['#4c5b70','#dae2e9','#738195']));
  g.restore()
 }
}
function glass(y,r,d,bend,shade){
 // Meniscus profiles with reflected soft boxes and turquoise coating at the edges.
 const c=across(-r,2*r,shade?['#182045','#8596e7','#445c9f','#a7ceeb','#dbfaff','#89bde5','#4b539b','#c689cc','#4c5887']:['#043451','#70d9f8','#ddfbff','#4cabc7','#3170a3','#4c77b5','#9edffa','#a2cbff','#273c6e']);
 g.beginPath();g.moveTo(-r,y);g.quadraticCurveTo(0,y-2*bend,r,y);
 g.lineTo(r,y+d);g.quadraticCurveTo(0,y+d+bend*1.1,-r,y+d);g.closePath();fill(c);
 g.save();g.clip();
 box(-r,y-40,2*r,100,down(y-Math.abs(bend),d+Math.abs(bend)*1.65,['#eeffffdf','#0508365c','#091742ad','#5caee6a4','#d9fcff']));
 oval(-.23*r,y+1,.48*r,2.2,'#e9ffffca');
 shape([[-r*.76,y-23],[-r*.59,y-23],[-r*.15,y+30],[-r*.28,y+30]],'#e5ffff5e');
 g.restore();
 g.beginPath();g.moveTo(-r,y);g.quadraticCurveTo(0,y-2*bend,r,y);stroke('#c3f4ff',1.1);
 g.beginPath();g.moveTo(-r,y+d);g.quadraticCurveTo(0,y+d+bend*1.1,r,y+d);stroke('#74c4ff',1.3);
}
function plate(x,y,w,h,paint,bolts=3){
 const q=down(y,h,['#c8d3dc','#84949e','#3c4858','#1d2935']);
 box(x,y,w,h,q);box(x,y+1,w,h-3,across(x,w,paint));
 box(x,y+1,w,1.5,'#f7fafb84');box(x,y+h-2,w,2,'#07111fe1');
 for(let j=0;j<bolts;j++)bolt(x+12+(w-24)*j/Math.max(1,bolts-1),y+h*.5,Math.min(4.5,h*.29))
}
function objective(){
 body=make(1230,865,1.6,615,831);
 // Visible bridge, reticle sled, uprights and fine adjustment assemblies.
 for(const flip of [-1,1]){
  g.save();g.scale(flip,1);
  for(let j=0;j<3;j++){
   const x=177+j*28;
   g.beginPath();g.moveTo(x,-412);g.bezierCurveTo(x+184,-343,x+163,-557,332,-622);
   stroke('#111c2a',12);stroke(j===0?'#677382':'#414856',8);stroke('#c4ced47b',2)
  }
  plate(279,-832,70,648,black,0);plate(296,-821,30,635,steel,0);
  for(let j=0;j<7;j++)bolt(313,-310-j*61,4);
  plate(256,-547,126,70,steel,4);plate(263,-488,121,16,black,0);
  plate(266,-332,108,122,steel,0);plate(273,-240,94,24,black);
  plate(230,-230,155,26,steel);plate(256,-204,94,26,black);
  plate(272,-177,62,32,steel);plate(284,-145,38,5,Ti,0);
  for(let i=0;i<9;i++)box(274,-319+8*i,92,2,'#19202ad4');
  plate(174,-478,101,29,black);plate(195,-449,23,73,steel,0);
  plate(188,-377,33,14,Ti,1);
  plate(174,-342,91,35,steel);plate(184,-307,91,9,black,0);
  for(let j=0;j<3;j++)plate(226+15*j,-297,12,42,steel,0);
  plate(209,-255,61,13,black);
  g.restore()
 }
 plate(-374,-707,748,48,black,13);
 plate(-373,-664,65,39,black,2);plate(308,-664,65,39,black,2);
 box(-158,-612,316,386,across(-158,316,['#071017','#374362','#0c1224','#172439','#101522','#263648','#09091b']));
 // Illumination, chrome mask, and the attenuated transmitted beam.
 plate(-222,-817,444,102,steel,0);
 plate(-251,-725,502,18,steel,11);
 plate(-152,-661,304,16,steel,0);
 box(-115,-645,230,92,across(-115,230,['#5065ef17','#5165ed98','#e6faffb3','#7c81ed7a','#6161ff08']));
 plate(-375,-629,258,31,steel,6);plate(117,-629,258,31,steel,6);
 box(-135,-617,270,14,down(-617,14,['#131945','#edfeff','#568ee8','#8ce7fb']));
 for(const t of [[-584,228,220,44,steel],[-538,200,197,14,Ti],[-524,199,184,62,black],[-462,186,178,46,steel],[-415,178,171,28,black],[-387,183,183,27,steel],[-360,169,157,60,black],[-300,167,155,28,steel],[-271,150,124,46,steel],[-225,128,127,19,black],[-206,126,99,38,steel],[-167,99,94,12,Ti],[-155,98,81,38,black],[-117,86,73,21,steel],[-96,63,49,15,black]]){
  const [y,r,b,h,mat]=t;
  box(-b*.71,y+8,b*1.42,h+5,across(-b*.71,b*1.42,['#182035','#060d21','#0f1932','#252f4c','#0b172a']));
  collar(y,r,b,h,.62,mat,h>25)
 }
 for(const [y,r,d,n,s] of [[-557,139,12,13,0],[-522,126,11,-4,1],[-488,122,11,17,0],[-456,116,15,-6,0],[-418,115,12,15,1],[-372,110,7,19,0],[-340,103,10,-3,1],[-306,97,8,17,1],[-271,88,12,6,0],[-236,79,5,16,0],[-205,73,10,4,1],[-176,64,8,10,0],[-144,54,10,-4,1],[-119,50,11,9,0],[-93,39,8,7,1]])glass(y,r,d,n,s);
 const z=[-644,-608,-557,-487,-440,-373,-307,-266,-204,-168,-120,-84,-27];
 const r=[92,92,101,74,53,84,65,32,53,41,19,31,20];
 g.save();g.globalCompositeOperation='lighter';
 for(let i=1;i<z.length;i++){
  let y=z[i-1],b=z[i],s=r[i-1],w=r[i];
  shape([[-s,y],[s,y],[w,b],[-w,b]],across(-s,s*2,['#424df622','#727eff37','#c3d7ff4c','#667df837','#8072e626']));
  for(let n=-5;n<=5;n++){
   g.beginPath();g.moveTo(s*n*.2,y);g.lineTo(w*n*.2,b);stroke(Math.abs(n)===5?'#839bffb0':'#547eff65',1.2)
  }
 }
 g.restore();
}
function slide(){
 stage=make(1600,640,1.4,800,281);
 // Linear guides parallel to the scan axis, ceramic stage carriage and vacuum chuck.
 const beam=(a,b,d,w,col)=>{shape([[-a,-d],[a,-d],[b,w],[-b,w]],col);};
 g.save();g.shadowColor='#06183144';g.shadowBlur=29;g.shadowOffsetY=21;
 beam(550,709,121,259,'#0a121d');g.restore();
 plate(-705,215,1410,50,black,23);plate(-705,226,1410,18,steel,21);
 beam(554,709,204,216,across(-660,1320,steel));
 beam(534,686,200,208,across(-672,1344,black));
 for(let s of [-1,1]){
  g.save();g.scale(s,1);
  for(let i=0;i<4;i++){
   const x=406+i*39;
   shape([[x,-201],[x+34,-201],[(x+34)*1.27,204],[x*1.27,204]],across(x,153,i%2?steel:black));
   for(let n=0;n<9;n++)bolt(x+14+(x*.27)*n/8,-186+46*n,5,.43)
  }
  g.restore();
 }
 plate(-539,152,1078,60,steel,15);plate(-520,164,1040,12,black,0);
 beam(428,540,186,154,across(-520,1040,['#454f56','#c2c9ca','#f4f6f6','#bec7cb','#f7fffe','#858f9a','#565e6f']));
 oval(0,38,491,166,'#0712235e');
 for(let j=0;j<4;j++)oval(0,31-j*7,486-j*6,165-j*2,across(-496,992,j%2?steel:black));
 oval(0,0,469,159,'#1a2732');
 for(let n=0;n<80;n++)bolt(451*Math.cos(n*tau/80),151*Math.sin(n*tau/80),3.6,.46);
 oval(0,0,435,145,across(-435,870,steel));oval(0,1,428,143,'#151923');
}
function prepare(){
 if(!body)objective();if(!stage)slide();g=null
}
function draw(ctx,which,x,y,size,opacity,offset=0){
 if(opacity<=0)return;
 prepare();ctx.save();ctx.globalAlpha*=Math.min(1,opacity);
 ctx.translate(x,y);ctx.scale(size,size);
 if(which==='stage')ctx.drawImage(stage,-800,-281,1600,640);
 else {
  ctx.drawImage(body,-615,-831,1230,865);
  // The reticle moves oppositely to the wafer across the fixed illuminated slit.
  ctx.beginPath();ctx.rect(-110,-614,220,12);ctx.clip();
  ctx.translate((-offset*4)%85,-612);ctx.fillStyle='#101e34';
  for(let i=-42;i<44;i++)ctx.fillRect(i*5,0,(Math.abs((i+51)%17)*7%4)+1,9);
 }
 ctx.restore()
}
function field(c,x,y,size,alpha){
 if(alpha<=0)return;
 c.save();c.translate(x,y);c.scale(size,size);c.globalAlpha*=alpha;
 let strip=c.createLinearGradient(0,-95,0,0);
 strip.addColorStop(0,'#6477ff00');strip.addColorStop(1,'#c2dfffac');
 c.fillStyle=strip;c.beginPath();c.moveTo(-29,-92);c.lineTo(29,-92);c.lineTo(24,0);c.lineTo(-24,0);c.closePath();c.fill();
 c.scale(1,.36);
 let glow=c.createRadialGradient(0,0,4,0,0,93);
 ['#fbfeff','#829effc6','#7558e441','#4775ff00'].forEach((col,i)=>glow.addColorStop([0,.2,.55,1][i],col));
 c.fillStyle=glow;c.fillRect(-94,-94,188,188);c.fillStyle='#fff';c.fillRect(-25,-3,50,6);c.restore()
}
window.scanner={prepare,draw,field};
})();
