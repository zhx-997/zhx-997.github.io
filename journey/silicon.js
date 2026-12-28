/* Geometry is drawn from CPU117 placement, Stream72 route exports and
   SKY130 HD GDS. The out-of-plane dimensions and lighting are illustrative. */
(()=>{
'use strict';
const pi=Math.PI,T=pi*2,cl=x=>Math.min(1,Math.max(0,x)),mix=(a,b,v)=>a+(b-a)*v,
ease=(a,b,v)=>{let t=cl((v-a)/(b-a));return t*t*(3-2*t)},
tex=(w,h=w)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')},
grad=(g,x,y,u,v,arr)=>{const c=g.createLinearGradient(x,y,u,v);arr.forEach((p,i)=>c.addColorStop(Array.isArray(p)?p[0]:i/(arr.length-1),Array.isArray(p)?p[1]:p));return c},
rect=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},
oval=(g,x,y,w,h,c)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,T);g.fillStyle=c;g.fill()},
poly=(g,P,c,s,l=1)=>{g.beginPath();for(let p of P)g.lineTo(...p);g.closePath();g.fillStyle=c;g.fill();if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}},
steel=['#273548','#c1ced0','#53546a','#e6ddbf','#374050'],
spectrum=['#edcab7','#ffc4b3','#fce29d','#baf1dc','#acd9f2','#ceb6ea','#ffb0be','#f7e6ad','#ccedbd','#91d4df','#c298ba','#f9b8a6'];
let cell,route,die,system,blend;
const raw=new Image();raw.decoding='async';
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
function prepareCell(){if(!cell)cell=placement()}
function coat(asset,n,strength){
 const g=tex(n);g.drawImage(asset,0,0,n,n);
 glass(g,0,0,n,n,2.49,strength);
 g.globalCompositeOperation='overlay';g.globalAlpha=.72;
 rect(g,0,0,n,n,grad(g,0,n*.98,n,0,spectrum));
 return g.canvas
}
function prepareDies(){
 prepareCell();
 if(!die)die=coat(cell,window.innerWidth<700?1344:1792,.21);
 if(route&&!system)system=coat(route,route.naturalWidth,.17);
}
function drawDie(g,img,cx,cy,s,k,a,loose){
 const d=s*.5,depth=s*.032*loose;
 g.save();g.translate(cx,cy);g.scale(1,k);
 if(depth>0){
  const co=Math.cos(a)*d,si=Math.sin(a)*d,dh=depth/k;
  const l=[-co-si,co-si],b=[co-si,co+si],r=[co+si,-co+si];
  g.save();g.translate(0,dh*1.56);g.rotate(a);rect(g,-d,-d,s,s,'#15172b16');g.restore();
  for(const [p,q] of [[l,b],[b,r]]){
   const m=grad(g,p[0],0,q[0],0,edge);
   poly(g,[p,q,[q[0],q[1]+dh],[p[0],p[1]+dh]],m);
   poly(g,[p,q,[q[0],q[1]+dh*.22],[p[0],p[1]+dh*.22]],'#151623')
  }
 }
 g.rotate(a);
 rect(g,-d,-d,s,s,'#282233');rect(g,-s*.496,-s*.496,s*.992,s*.992,grad(g,-d,0,d,0,['#797385','#afa8a0','#464558','#b5a49a','#4a4a5a']));
 rect(g,-s*.48,-s*.48,s*.96,s*.96,'#101220');
 g.drawImage(img,-s*.475,-s*.475,s*.95,s*.95);
 g.restore()
}
const edge=['#434049','#cec6ac','#615745','#fef9dc','#d9bc93','#6f5d46','#1b202f'];
raw.onload=()=>{
 route=raw;window.redrawScene?.();
 if(die&&!system)(window.requestIdleCallback||window.requestAnimationFrame).call(window,prepareDies)
};
raw.src='figures/routing.png';
if(raw.complete&&raw.naturalWidth)route=raw;
/* Orthographic camera. Narrow metal traces and GDS solids share one projection.
   XY comes from the source rectangles. Relief and lighting illustrate the stack. */
const films={
 base:['#121e2e','#26374e','#425671','#21344a','#102236','#0b1522','#07121e','#68879d'],
 well:['#1c3450','#425e78','#64879b','#304c65','#203a54','#16293b','#142838','#a9c4d1'],
 active:['#176e78','#43b3ab','#acf3dd','#60ccc2','#197484','#196876','#12485b','#defff6'],
 gate:['#a74617','#df7637','#ffce83','#f29345','#c0511d','#963e1c','#712d18','#ffedc1'],
 plug:['#687989','#bcc9ce','#f7f8ee','#a2b4c0','#647587','#546475','#354153','#fffdf3'],
 silver:['#658493','#acc3cb','#e5f0ea','#9db3c2','#5f8296','#4a6b7e','#243d50','#f1ffff'],
 copper:['#b46241','#e29a6e','#ffdfaa','#e69969','#a65837','#914527','#703725','#ffedcb'],
 gold:['#ad7038','#eebe74','#fff2c2','#e8b16e','#a96335','#8a4a24','#60331d','#fff6d7']
};
function projector(g,w,h,s,angle,k,mx,my,px,py,detail=false){
 const a=Math.cos(angle)*s,b=Math.sin(angle)*s,c=b*k,d=a*k,e=Math.sqrt(1-k*k)*s;
 const tx=px-mx*a+my*b,ty=py-mx*c-my*d;
 const mats=Object.create(null);
 // One reflection ramp per material per frame, shared by all visible facets.
 function finish(name){
  if(mats[name])return mats[name];
  const t=films[name],shift=w*(.09*Math.sin(2*angle)-.07);
  const face=grad(g,shift,0,w+shift,h*.42,[t[0],[.28,t[1]],[.4,t[2]],[.55,t[3]],[.84,t[1]],t[4]]);
  const side=grad(g,shift,0,w+shift,h*.21,[t[6],t[5],t[3],t[5],t[6]]);
  return mats[name]=[face,side,t[6],t[7]];
 }
 function quad(x,y,ex,ey,fx,fy,color){
  g.beginPath();g.moveTo(x,y);g.lineTo(x+ex,y+ey);
  g.lineTo(x+ex+fx,y+ey+fy);g.lineTo(x+fx,y+fy);g.closePath();
  g.fillStyle=color;g.fill();
 }
 function edge(x,y,dx,dy,color,line){
  g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);
  g.lineWidth=line;g.strokeStyle=color;g.stroke();
 }
 function slab(x,y,r,t,z,depth,material,shadow=0){
  const X=tx+a*x-b*y,Y=ty+c*x+d*y-e*(z+depth);
  const u=(r-x)*a,v=(r-x)*c,U=-(t-y)*b,V=(t-y)*d,H=e*depth;
  // Cull only when the entire projected prism (including its shadow) is offscreen.
  if(X+u+Math.max(0,U)<-3||X+Math.min(0,U)>w+3||
     Y+V+Math.max(v,0)+H+shadow < -3||Y+Math.min(v,0)>h+3)return;
  const mat=finish(material);
  if(shadow>0){
   quad(X,Y+H+shadow*.66,u,v,U,V,'#020e2444');
   quad(X,Y+H+shadow*.24,u,v,U,V,'#070d1f62');
  }
  if(H>.12){
   const x0=b>=0?X+u:X,y0=b>=0?Y+v:Y;
   const broad=detail&&material!=='base'&&H>6;
   const side=broad?grad(g,x0+U*.5,y0+V*.5,x0+U*.5,y0+V*.5+H,
     [films[material][3],films[material][5],mat[2],'#152435']):mat[2];
   quad(x0,y0,U,V,0,H,side);
   quad(X+U,Y+V,u,v,0,H,mat[1]);
   if(broad)quad(X+U,Y+V+H*.79,u,v,0,H*.21,'#06102535');
  }
  quad(X,Y,u,v,U,V,mat[0]);
  const lip=Math.min(1.55,Math.min(t-y,r-x)*s*.035);
  if(lip>.12){
   edge(X+U,Y+V,u,v,mat[3],lip);
   if(lip>.67){
    edge(X,Y,U,V,mat[3],lip*.85);
    edge(X+u,Y+v,U,V,'#11182a50',lip*.75);
    edge(X,Y,u,v,'#10203350',lip*.72);
   }
  }
 }
 return slab
}
// Bucket each routing level once. Repeated crop margins provide context at wide angles.
let routingLevels;
function inter(g,w,h,p){
 if(!routingLevels){
  routingLevels=Array.from({length:7},()=>[]);
  for(const r of window.METAL)routingLevels[2*(r[0]-2)].push(r);
 }
 const a=.36-.16*(p-6),k=.64+.07*Math.sin(p*2.2);
 const size=Math.max(w/1200,h/552)*Math.exp((p-6)*.88);
 const dz=8+20*ease(5.47,6.37,p);
 const cx=mix(790,1049.5,ease(5.68,6.85,p));
 const slab=projector(g,w,h,size,a,k,cx,447,w*.53,h*.49+dz*size*1.3);
 const keys=['silver','gold','copper','plug','silver','gold','active'];
 const ex=(.54*w*Math.cos(a)+(.52*h+size*dz*2)*Math.sin(a)/k)/size+10;
 const ey=(.54*w*Math.sin(a)+(.52*h+size*dz*2)*Math.cos(a)/k)/size+10;
 g.save();
 for(let i=0;i<7;i++){
  const via=i%2, z=(i>>1)*dz+via*6,depth=via?dz-6:6;
  for(let dy=-896;dy<=896;dy+=896){
   if(dy>447+ey||dy+896<447-ey)continue;
   for(let dx=-1568;dx<=1568;dx+=1568){
    if(dx>cx+ex||dx+1568<cx-ex)continue;
    for(const r of routingLevels[i]){
     if(r[1]+dx>cx+ex||r[3]+dx<cx-ex||r[2]+dy>447+ey||r[4]+dy<447-ey)continue;
     slab(r[1]+dx,r[2]+dy,r[3]+dx,r[4]+dy,z,depth,keys[i],via?0:size*3);
    }
   }
  }
 }
 g.restore();return 112*size
}
function transistor(g,w,h,p){
 const f=ease(6.63,7.88,p),m=ease(7.08,8.13,p),wide=ease(.64,1.54,w/h);
 const zoom=Math.min(w/1730,h/2400)*Math.pow(mix(2.32,3.34,wide),f);
 const angle=mix(-.21,.06+.47*wide,m);
 const k=mix(.58-.10*wide,.83-.34*wide,m);
 const layers=window.INV.layers,n=window.INV.gates.nmos;
 const xc=(n[0]+n[2])/2,yc=mix(1360,(n[1]+n[3])/2,ease(7,7.93,p));
 // Move the optical axis along the same poly stripe as it passes from the
 // complete inverter to the n-channel region. The four contacts stay in place.
 const slab=projector(g,w,h,zoom,angle,k,xc,-yc,w*(.5+.027*wide),h*mix(.61,.49,m),true);
 const stack=[
  ['diff',0,10,'active'],['poly',12,75,'gate'],['licon1',12,111,'plug'],
  ['li1',124,54,'silver'],['mcon',180,85,'gold'],['met1',267,98,'copper']
 ];
 g.save();
 const opacity=g.globalAlpha;
 // Keep the cell boundaries fixed throughout the dolly. The surrounding
 // substrate is continuous; only the central standard cell is isolated.
 slab(0,-2720,1380,0,-160,159,'base');
 slab(0,-2720,1380,-1305,0,1,'well');
 for(let i=0;i<stack.length;i++){
  const [name,z,d,mat]=stack[i];
  const lift=i<3?0:ease(7.02-(i-3)*.11,7.66-(i-3)*.11,p);
  if(lift===1)continue;
  g.globalAlpha=opacity*(1-lift);
  for(const r of layers[name]){
   const offset=i===2&&r[1]===1075?75:0;
   const base=z+offset+lift*600;
   const shadow=i?Math.min(16,zoom*(d-offset)*.24)*(1-lift):0;
   slab(r[0],-r[3],r[2],-r[1],base,d-offset,mat,shadow);
  }
 }
 g.restore();return zoom
}

// Fade finished objects, not the overlapping faces making up each solid.
function compose(g,alpha,paint){
 if(alpha<=0)return;
 if(alpha>=1)return paint(g);
 const {width:w,height:h}=g.canvas;
 if(!blend||blend.canvas.width!==w||blend.canvas.height!==h)blend=tex(w,h);
 blend.resetTransform();blend.clearRect(0,0,w,h);blend.setTransform(g.getTransform());
 const scale=paint(blend);
 g.save();g.resetTransform();g.globalAlpha*=alpha;g.drawImage(blend.canvas,0,0);g.restore();
 return scale;
}
// A separate optical experiment, based on the publicly displayed unit-cell outline.
function optics(g,w,h,p){
 const k=ease(8.12,9.32,p),angle=mix(.48,.21,k);
 const x=w*(.5+.08*k),y=h*(.50-.065*k),d=Math.min(w,h)*mix(1.42,.151,k);
 rect(g,0,0,w,h,grad(g,0,0,w,h,['#122539','#0a1624','#0d2835']));
 const progress=ease(8.6,9.42,p),light=ease(8.87,9.35,p);
 g.save();g.translate(x,y);g.scale(1,mix(.8,.42,k));g.rotate(angle);
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  const fade=(!i&&!j)?1:ease(8.31,8.84,p);
  if(!fade)continue;
  g.save();g.globalAlpha=fade;g.translate(i*d,j*d);
  rect(g,-d/2,-d/2,d,d,'#193849');
  window.opticsUnit(g,d,(!i&&!j)?'#d2f8ee':'#6ac1bd');
  g.lineWidth=1;g.strokeStyle='#558499';g.strokeRect(-d/2,-d/2,d,d);g.restore()
 }
 g.restore();
 const length=Math.min(w,h)*.52;
 function wave(x0,y0,x1,y1,frac,color){
  if(frac<=0)return;
  g.save();const a=Math.atan2(y1-y0,x1-x0),l=Math.hypot(x1-x0,y1-y0)*frac,b=d*.43;
  g.translate(x0,y0);g.rotate(a);g.globalCompositeOperation='screen';
  rect(g,0,-b,l,b*2,grad(g,0,-b,0,b,[color+'00',color+'aa',color+'00']));
  rect(g,0,-.85,l,1.7,color);
  for(let u=((p*9)%1)*d*.32;u<l;u+=d*.32)rect(g,u,-b*.68,1.4,b*1.36,color+'b5');
  g.restore()
 }
 wave(x,-8,x,y,progress,'#91d8ff');
 for(let i=-1;i<=1;i++)wave(x,y,x+length*.83*i,y+length,light,i?'#ffb574':'#8af5e4')
}
function scene(g,w,h,p,english){
 const portrait=w/h<.95;
 if(p<3)window.drawOpening(g,w,h,Math.min(p,2.89),english);
 if(p<=2.60)return null;
 if(p>=8.87){optics(g,w,h,p);return null}
 const goal=Math.min(w*(portrait?.89:.71),h*.95);
 const macro=ease(3.07,4.05,p),pan=ease(4.04,5.03,p),dive=ease(5.05,6.04,p);
 const wires=ease(5.55,6.02,p),gate=ease(6.42,6.97,p);
 const angle=.22-.12*macro,scaleK=.76-.09*macro;
 const dieX=mix(.60,.53,macro)*w,dieY=h*(portrait?.395:.45);
 const side=goal*mix(.64,1,ease(2.6,3.12,p));
 const reveal=ease(2.60,3,p);
 rect(g,0,0,w,h,'rgba(16,27,40,'+reveal+')');
 let bar=null;
 if(p<6.04){
  prepareDies();
  const dist=goal*1.18+.055*w+Math.max(.5*goal,.54*w-.51*goal)*Math.pow(2*pan-1,2);
  // CPU117 and Stream72 are separate designs. Pan between adjacent dies,
  // then zoom towards the accelerator's data pin.
  const pull=Math.sin(pi*pan);
  const k=scaleK+.036*pan;
  const s=side*mix(1,1.83,macro)*(1-.53*pan-.23*pull);
  const x=dieX-dist*pan,y=dieY-h*.075*pan;
  if(x+s*.66>0&&pan<1){
   compose(g,reveal,z=>drawDie(z,die,x,y,s,k,angle,ease(2.68,3.23,p)));
   if(p>2.98&&pan<.48)bar=[s*.95/506.695,'µm']
  }
  if(pan>0&&route&&wires<1){
   const theta=.12+.2*dive,foreshorten=.75-.096*dive;
   const size=goal*mix(.81,1,pan)*Math.pow(6.5,dive);
   const ox=(1868/3556-.5)*size*.95,oy=((3518-1641.27)/3556-.5)*size*.95;
   const xx=w*.5+(1-pan)*dist-dive*(ox*Math.cos(theta)-oy*Math.sin(theta));
   const yy=h*.465+(1-pan)*h*.075-dive*(ox*Math.sin(theta)+oy*Math.cos(theta))*foreshorten;
   if(xx-size*.67<w)drawDie(g,system,xx,yy,size,foreshorten,theta,1);
   if(pan>.56)bar=[size*.95/3556,'µm']
  }
 }
 if(wires>0){
  const sc=compose(g,wires,z=>{
   rect(z,0,0,w,h,grad(z,0,0,w*.84,h,['#233548','#081628','#17283a']));
   return gate<1?inter(z,w,h,p):null;
  });
  if(wires>.5)bar=[sc,'µm'];
  if(gate>0){
    const scale=compose(g,gate,z=>{
     rect(z,0,0,w,h,grad(z,0,0,w*.72,h,['#1d3343','#0b1a2a','#081625']));
     return transistor(z,w,h,p)
    });
    if(gate>.5)bar=[scale,'nm']
  }
 }
 if(p>8.12){
  compose(g,ease(8.12,8.87,p),z=>optics(z,w,h,p));
  if(p>8.32)bar=null
 }
 return bar
}
window.silicon={scene,prepareDies};
})();
