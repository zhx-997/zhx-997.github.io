/* Geometry is drawn from CPU117 placement, Stream72 route exports and
   SKY130 HD GDS. The optics, out-of-plane dimensions and lighting are illustrative. */
(()=>{
'use strict';
const pi=Math.PI,T=pi*2,cl=x=>Math.min(1,Math.max(0,x)),mix=(a,b,v)=>a+(b-a)*v,
ease=(a,b,v)=>{let t=cl((v-a)/(b-a));return t*t*(3-2*t)},
tex=(w,h=w)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')},
grad=(g,x,y,u,v,arr)=>{const c=g.createLinearGradient(x,y,u,v);arr.forEach((p,i)=>c.addColorStop(Array.isArray(p)?p[0]:i/(arr.length-1),Array.isArray(p)?p[1]:p));return c},
rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},
oval=(g,x,y,w,h,c)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,T);g.fillStyle=c;g.fill()},
poly=(g,P,c,s,l=1)=>{g.beginPath();for(let p of P)g.lineTo(...p);g.closePath();g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}},
steel=['#2c2a29','#b6b2aa','#f3eede','#fff','#a29f99','#747574','#cdced1','#f9fdff','#a9b0b8','#474c53','#7e8082','#e6dfd5','#7d7875','#292b2c'],
dark=['#090a0d','#403e3a','#17181a','#424245','#24262a','#141518','#090a0d','#35363a','#4b4944','#171718','#060708'],
spectrum=['#edcab7','#ffc4b3','#fce29d','#baf1dc','#acd9f2','#ceb6ea','#ffb0be','#f7e6ad','#ccedbd','#91d4df','#c298ba','#f9b8a6'];
let cell,wafer,lens,route,routeReady=false;
const raw=new Image();raw.src='figures/routing.png';
const glass=(g,x,y,w,h,t,amount)=>{
 g.save();g.globalCompositeOperation='screen';g.globalAlpha*=amount;
 const sx= Math.sin(t)*w*.62,sy=Math.cos(t)*h*.18;
 rect(g,x,y,w,h,grad(g,x+sx-w*.28,y+sy,x+sx+w*1.2,y+h*.87,spectrum));
 g.globalAlpha*=.55;
 rect(g,x,y,w,h,grad(g,x+w*.2+sx,y,x+w*.82+sx,y+h*.42,['#101214','#6e675d','#fff','#20132e','#0c2439','#fbf9db','#101114']));
 g.restore()
};
function placement(){
 const n=2048,g=tex(n);
 rect(g,0,0,n,n,'#152331');const d=n/506.695;
 let a=window.CPU_CELLS;
 for(let i=0;i<a.length;i+=5){
   const k=a[i],x=a[i+1]*d,y=n-a[i+4]*d,b=(a[i+3]-a[i+1])*d,h=(a[i+4]-a[i+2])*d;
   const tone=[['#98b2be','#7899a0','#a0c1bc','#759496','#6695b6'],['#cb9363','#dac586','#dfbc86','#e6aa77','#ba8b62'],['#735886','#6f7692','#48677b','#4e6188','#4a7283']][k][(Math.floor(a[i+1]*9.19)+i*13)%5];
   rect(g,x+.2,y+.2,b-.4,h-.4,tone);
   rect(g,x+.4,y+.4,b-.8,.9,'#fff8df99');rect(g,x,y+h-1.6,b,1.6,'#09081172');
   rect(g,x+b-1,y,1,h,'#09081065')
 }
 return g.canvas
}
function crystal(){
 if(cell)return;cell=placement();
 const n=1728,g=tex(n),s=96;
 g.fillStyle='#3d403a';g.fillRect(0,0,n,n);
 const tile=tex(s);tile.drawImage(cell,0,0,s,s);glass(tile,0,0,s,s,1.8,.29);
 for(let x=-.5;x<=18;x++)for(let y=-.5;y<=18;y++){
   g.drawImage(tile.canvas,x*s+1,y*s+1,s-2,s-2);
   rect(g,x*s+1,y*s,s,.98,'#bbc2b4');
   rect(g,x*s,y*s,1,s,'#f7efc3');
 }
 g.globalCompositeOperation='overlay';rect(g,0,0,n,n,grad(g,0,0,n*.96,n*.41,spectrum));g.globalCompositeOperation='multiply';
 rect(g,0,0,n,n,grad(g,0,n,n,n*.16,['#766779','#aca495','#ffead1','#968886','#fefdf2','#988b80','#676479']));
 wafer=g.canvas;
}
function cylinder(g,y,r,h,colors,ratio=.22){
 const paint=grad(g,-r,0,r,0,colors);
 oval(g,0,y+h,r,r*ratio,paint);rect(g,-r,y,2*r,h,paint);
 oval(g,0,y,r,r*ratio,grad(g,-r,0,r,0,['#5c616a','#f5f6f4','#a9aaab','#76777c','#34363b']));
 g.beginPath();g.ellipse(0,y+h,r,r*ratio,0,0,pi);g.lineWidth=.86;g.strokeStyle='#17191dd4';g.stroke()
}
function optics(){
 if(lens)return;
 const g=tex(1320,1640);g.scale(2,2);g.translate(330,730);
 // A projection objective with a coated front element, machined barrels and retaining rings.
 cylinder(g,-67,99,38,dark);
 oval(g,0,-22,76,17,'#151622');
 oval(g,0,-22,71,14,grad(g,-73,0,73,0,['#4b2b94','#a6beff','#d4ddff','#b883ef','#432773']));
 const stack=[[-88,122,42,steel],[-110,129,29,dark],[-112,131,4,steel],[-154,149,47,steel],[-164,158,16,dark],[-225,161,64,dark],[-232,165,7,steel],[-239,165,7,dark],[-279,174,44,steel],[-294,191,19,steel],[-304,183,13,dark],[-370,181,70,dark],[-387,191,25,steel],[-415,203,36,dark],[-445,215,34,steel],[-573,211,134,dark],[-590,223,18,steel],[-625,235,37,dark],[-664,246,43,steel],[-750,239,98,dark]];
 for(const [y,r,h,m] of stack){
  cylinder(g,y,r,h,m);
  if(h>30){
   g.save();g.lineWidth=.29;
   for(let j=3;j<h-1;j+=1.45){
    g.beginPath();g.ellipse(0,y+j,r,.22*r,0,0,pi);g.strokeStyle=j%4<2?'#ffffff18':'#00000027';g.stroke()
   }
   for(let j=1;j<=94;j++){
    const a=j*pi/95,x=r*Math.cos(a),b=y+.22*r*Math.sin(a);
    if(y===-225||y===-370){
     rect(g,x,b,Math.sin(a)*2.65,h-4,'#010309ba');rect(g,x+2.3,b,.63,h-4,'#fff4')
    }
    if(y===-573){rect(g,x,b+h-23,.82,j%5===0?20:9,'#f1f0edb0')}
   }
   g.restore()
  }
  if(y===-294||y===-445||y===-88)for(let i=0;i<14;i++){
   const a=(i+.5)*pi/14,x=r*Math.cos(a),yy=y+.22*r*Math.sin(a)+h*.48;
   oval(g,x,yy,6*Math.sin(a),6.5,'#eae9e9');oval(g,x,yy-.75,6*Math.sin(a),6.2,'#4a4946');
   oval(g,x,yy,4.3*Math.sin(a),4.35,'#191817')
  }
 }
 lens=g.canvas
}
function expose(g,r,t,width){
 // projection cone in the air gap
 const h=width*.40;g.save();g.translate(0,-h);
 const a=width*.112,b=r*.045;
 let c=grad(g,-a,0,a,0,['#3225fb12','#847cfa4d','#5264e3ad','#f9ffffc4','#8583f4a0','#8760ed44','#2702cc08']);
 poly(g,[[-a,-width*.034],[a,-width*.034],[b,h],[-b,h]],c);
 for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*a*.24,-width*.034);g.lineTo(i*b*.21,h);g.strokeStyle='#d5d4ffae';g.lineWidth=1;g.stroke()}
 g.drawImage(lens,-width*.5,-width*730/660,width,width*820/660);
 g.translate(0,h);g.scale(1,.45);
 const d=g.createRadialGradient(0,0,1,0,0,b*4);['#fff','#d9e6ff','#8587ff99','#5431f300'].forEach((q,i)=>d.addColorStop([0,.16,.38,1][i],q));oval(g,0,0,b*4,b*4,d);g.restore()
}
function platter(g,r,k,rot,t,holder){
 g.save();g.scale(1,k);
 if(holder>0){g.save();g.globalAlpha*=holder;
  g.shadowColor='#1d171544';g.shadowBlur=35;g.shadowOffsetY=14;
  for(let i=0;i<5;i++){oval(g,0,r*(.34-.055*i),r*(1.17-i*.021),r*(1.17-i*.021),grad(g,-r,0,r,0,i%2?dark:steel));g.shadowColor='transparent'}
  oval(g,0,r*.068,r*1.083,r*1.083,'#242427');g.restore()}
 oval(g,0,6/k,r,r,grad(g,-r,0,r,0,steel));
 oval(g,0,2/k,r,r,'#121314');
 oval(g,0,0,r,r,'#f4efe2');g.clip();
 g.rotate(rot);
 g.drawImage(wafer,-r,-r,2*r,2*r);
 glass(g,-r,-r,2*r,2*r,t,.4);
 g.globalCompositeOperation='overlay';
 const c=grad(g,-r,-r*.23,r,r*.48,['#221e30','#8c7c76','#fff8e3','#7db2ce','#e59593','#a7a9f0','#242338']);
 rect(g,-r,-r,2*r,2*r,c);
 g.restore()
}
const edge=['#434049','#cec6ac','#615745','#fef9dc','#d9bc93','#6f5d46','#1b202f'];
function chip(g,asset,x,y,s,k,rot,t,glare=true,loose=1){
 g.save();g.translate(x,y);g.scale(1,k);
 let thick=s*.035*loose/k;
 const side=grad(g,-.6*s,0,.6*s,0,edge);
 if(thick>0){
  g.save();g.translate(0,thick);g.rotate(rot);g.shadowBlur=Math.min(50,s*.06)*loose;g.shadowOffsetY=s*.025*loose;g.shadowColor='#110e1d80';rect(g,-s*.5,-s*.5,s,s,'#272639');g.restore();
  for(let i=11;i>=0;i--){g.save();g.translate(0,thick*(i/12));g.rotate(rot);rect(g,-.5*s,-.5*s,s,s,i===11||i===1?'#242434':side);g.restore()}
 }
 g.rotate(rot);
 rect(g,-.5*s,-.5*s,s,s,'#191926');rect(g,-.497*s,-.497*s,.994*s,.994*s,grad(g,-s/2,0,s/2,0,['#746d65','#a19078','#586572','#9a8d80','#454453']));
 rect(g,-.48*s,-.48*s,.96*s,.96*s,'#0e1020');
 g.drawImage(asset,-.475*s,-.475*s,.95*s,.95*s);
 if(glare){glass(g,-s*.496,-s*.496,s*.992,s*.992,t,.245);g.save();g.globalCompositeOperation='overlay';g.globalAlpha*=.84;rect(g,-.48*s,-.48*s,.96*s,.96*s,grad(g,-s*.4,s*.56,s*.55,-s*.4,spectrum));g.restore()}
 g.restore()
}
function projectImages(){
 crystal();
 for(let k of ['cpu','kwt']){
 const c=document.getElementById(k+'Image');if(!c)continue;
 const src=k==='cpu'?cell:route;if(!src)continue;
 c.width=1240;c.height=930;
 const g=c.getContext('2d');rect(g,0,0,c.width,c.height,grad(g,0,0,0,930,['#0b0c10','#12161f','#090a0e']));
 // Orthographic placement on an inclined plane. Original cell positions and routing window.
 g.translate(620,461);g.scale(1,.756);
 g.shadowColor='#020507';g.shadowBlur=37;
 const side=972;
 rect(g,-486,-486,972,972,'#090b13');g.shadowColor='transparent';
 if(k==='kwt')g.drawImage(src,-486,-486,side,side);
 else g.drawImage(src,-486,-486,side,side)
 }
}
raw.onload=()=>{route=raw;routeReady=true;projectImages();window.redrawScene?.()};
if(raw.complete&&raw.naturalWidth)route=raw;

/* Orthographic solid model: a, k describe the camera; z projects in screen space. */
function solid(g,x,y,w,h,z,d,C,a,k){
 const ca=Math.cos(a),sa=Math.sin(a),sz=Math.sqrt(1-k*k);
 const proj=(i,j,l)=>[i*ca-j*sa,(i*sa+j*ca)*k-sz*l];
 const face=l=>[proj(x,y,l),proj(x+w,y,l),proj(x+w,y+h,l),proj(x,y+h,l)];
 const A=face(z),B=face(z+d);
 const [top,side,end,rim]=C;
 if(sz*d>.2){
  const j=sa>0?1:3;
  poly(g,[A[j],A[(j+1)%4],B[(j+1)%4],B[j]],end);
  poly(g,[A[2],A[3],B[3],B[2]],side)
 }
 poly(g,B,top,rim,Math.min(.68,Math.min(w,h)*.088));
}
const alloy=[
 ['#c5d6da','#527589','#375369','#f4ffff'],['#f6cf9d','#a36e43','#82432f','#fff0c7'],['#dcdfe8','#738aab','#414f6b','#fff'],['#8ad2cf','#318b8c','#1f5863','#efffff'],['#f6c9ae','#a25842','#6a3836','#fff2df'],['#b4c5da','#404a64','#303c50','#fbf5e7']
];
function inter(g,w,h,p){
 const a=.36-.16*(p-6),k=.64+.07*Math.sin(p*2.2);
 const size=Math.max(w/1200,h/552)*Math.exp((p-6)*.88);
 const f=ease(5.47,6.37,p),dz=(8+20*f)*size;
 g.save();g.translate(w*.53,h*.49+dz*1.3);
 const cx=mix(790,1049.5,ease(5.68,6.85,p));
 // Neighbouring windows repeated beyond the crop for context.
 const lut=window.METAL;
 for(let level=2;level<=5;level+=.5){
   let blocks=lut.filter(a=>a[0]===level);let mat=alloy[(level-2)*2%6];
   if(level===5)mat=alloy[3];
   let bx=level%1===0?0:.5;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    if(Math.abs(dx)>0&&size>2.3)continue;
    for(let [l,x,y,r,b] of blocks){
     x=(x+dx*1568-cx)*size;y=(y+dy*896-447)*size;
     const wid=(r-blockFix(x,dx,1568,cx,size))*size,hei=(b-blockFix(y,dy,896,447,size))*size;
     if(x>w*.87||x+wid< -w*.93||y>h*1.6||y+hei< -h*1.5)continue;
     const dep=level%1?dz-6*size:6*size;
     solid(g,x,y,wid,hei,(l-bx-2)*dz+(bx?6*size:0),dep,mat,a,k)
    }
   }
 }
 g.restore();return 112*size
}
function blockFix(v,p,b,c,s){return v/s-p*b+c}
function transistor(g,w,h,p){
 const f=ease(6.63,7.88,p),m=ease(7.18,8.1,p),ang=-.42+.86*f,k=.77-.22*f;
 const zoom=Math.min(w/1730,h/2400)*Math.pow(3.34,f);
 g.save();g.translate(w*.51,h*(.52-.056*m));
 const layers=window.INV.layers,yd=mix(1340,555,f),Z=1+ease(6.75,7.54,p)*2.6;
 const box=(b,z,d,c)=>solid(g,(b[0]-675)*zoom,(yd-b[3])*zoom,(b[2]-b[0])*zoom,(b[3]-b[1])*zoom,z*zoom,d*zoom,c,ang,k);
 const dielectric=['#334257','#1a283a','#101b29','#a2b2c6'],film=['#607992','#334e66','#1f3d54','#b7deee'];
 // Actual planar GDS polygons with illustrative thickness and separation.
 const Stack=[['diff',0,10,alloy[3]],['poly',12,75,['#ec924e','#ae4f23','#743116','#ffe2b1']],['licon1',12,111,alloy[2]],['li1',124,54,alloy[0]],['mcon',180,85,alloy[1]],['met1',267,98,alloy[4]]];
 for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++){
  const x=1380*i,y=2720*j;box([x,y,x+1380,y+2720],-160,159,dielectric);
  box([x+4,y+1305,x+1376,y+2718],0,1,film)
 }
 for(const [l,z,d,mat] of Stack){
  const peeled=l==='poly'||l==='diff'?0:ease(7.02,7.8,p);
  if(peeled>.997)continue;
  g.save();g.globalAlpha*=1-peeled;
  for(let j=-1;j<=1;j++)for(let i=-2;i<=2;i++){
    if(m>.9&&(j!==0||Math.abs(i)>1))continue;
    const x=1380*i,y=2720*j;
    for(const b of layers[l]){
     let off=l==='licon1'&&b[1]===1075?75:0;
     const base=[b[0]+x,b[1]+y,b[2]+x,b[3]+y];
     const lift=z*(l==='poly'?1:Z)+off+peeled*690;
     if(l!=='diff')box([base[0]+5,base[1]-4,base[2]+15,base[3]-8],2,1,['#07142460','#112234','#123','#1110']);
     box(base,lift,d-off,mat)
    }
  }
  g.restore()
 }
 g.restore();return zoom
}
function scene(g,w,h,p,t){
 crystal();let bar=null;
 const small=w<780,unit=Math.min(w,h),target=Math.min(w*(small?1.08:.65),h*1.03);
 const layer=(a,fn)=>{if(a<=0)return;g.save();g.globalAlpha=cl(a);fn();g.restore()};
 const b=ease(.22,.91,p),e=ease(1.2,2.08,p),v=ease(2.22,3.12,p),f=ease(3,4.3,p),q=ease(4.23,4.85,p),traces=ease(5.45,5.98,p),fet=ease(6.43,6.93,p);
 if(p<1){
  layer(1-ease(.41,.76,p),()=>{
   const s=Math.min(w*.388,h*.53)*(1+.94*b),turn=.08*t+1.3*p;
   g.translate(w*(.66-.16*b),h*(.56-.08*b));g.scale(s,s*.765);window.drawMechanism(g,turn)
  })
 }
 if(p>.35&&p<3.13){
  layer(ease(.37,.78,p)*(1-ease(2.86,3.11,p)),()=>{
   const holder=1-ease(1.37,2.09,p),ry=mix(.36,.715,e)+.12*v;
   const radius=mix(Math.min(w*.35,h*.52),Math.min(w*.56,h*.58),e)*Math.pow(9.5,v);
   g.translate(w*.5+Math.sin(p*6.2)*radius*.075*(1-e),h*(.706-.256*e));
   platter(g,radius,ry,.06+.19*e+.12*v,p*.99,holder);
   if(p<1.87){
    optics();g.translate(0,-ease(1.2,1.84,p)*h*1.07);
    expose(g,radius,t,Math.min(w*.85,h*.95))
   }
  })
 }
 if(p>2.23&&p<4.9){
  const s=target*Math.pow(9,v-1)*Math.pow(1.89,f)*Math.pow(1.85,q);
  const k=.81-.095*f;layer(ease(2.24,2.61,p)*(1-q),()=>chip(g,cell,w*(.5+.05*f),h*.46,s,k,.25-.15*f+.12*q,p*.98,true,v));
  if(p>2.77)bar=[s*.95/506.695,'µm']
 }
 if(p>4.23&&p<6.08){
  const u=ease(4.88,5.88,p),t0=mix(2.1,1,q)*Math.pow(4.7,u),s=target*t0;
  const rot=.15+.21*u,k=.785-.22*u;
  const x=(1868/3556-.5)*s*.95,y=((3518-1641.27)/3556-.5)*s*.95;
  layer(q*(1-traces),()=>chip(g,route||cell,w*.5-u*(x*Math.cos(rot)-y*Math.sin(rot)),h*.465-u*(x*Math.sin(rot)+y*Math.cos(rot))*k,s,k,rot,p*.94,true,1));
  if(q>.5)bar=[s*.95/3556,'µm']
 }
 if(p>5.45){
  layer(traces,()=>rect(g,0,0,w,h,grad(g,0,0,w*.84,h,['#263748','#07172a','#182939'])));
  layer(traces*(1-fet),()=>{let sc=inter(g,w,h,p);if(traces>.5)bar=[sc,'µm']});
  layer(fet,()=>{const sc=transistor(g,w,h,p);if(fet>.5)bar=[sc,'nm']})
 }
 return bar
}
window.silicon={scene,projectImages};
})();
