// A common drawing plane carries the machined guide, the map and the routing.
// The room and traces illustrate the transition; CPU117 takes over at the cut.
(() => {
'use strict';
const clamp=t=>Math.max(0,Math.min(1,t)), lerp=(a,b,t)=>a+(b-a)*t;
function ease(a,b,v){const t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
const PI=Math.PI, TAU=PI*2, ink='#24384a', oxide='#b25231', mint='#6ddbc8', amber='#ffb574';
const holes=[[-148,-72],[148,-72],[-148,72],[148,72]];
function group(g,a,draw){
  if(a<=0)return;
  g.save();g.globalAlpha*=a;draw();g.restore()
}
function fill(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function ring(g,x,y,r,c,s,l=1,k=1){
  g.beginPath();g.ellipse(x,y,r,r*k,0,0,TAU);
  if(c){g.fillStyle=c;g.fill()}
  if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}
}
function pen(g,points,c,width=1,face=null){
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  if(face){g.closePath();g.fillStyle=face;g.fill()}
  if(c){g.strokeStyle=c;g.lineWidth=width;g.stroke()}
}
function stroke(g,x,y,X,Y,c=ink,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function outline(g,x,y,w,h,c=ink,l=2){g.strokeStyle=c;g.lineWidth=l;g.strokeRect(x,y,w,h)}
function grad(g,x,y,xx,yy,cs){const a=g.createLinearGradient(x,y,xx,yy);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));return a}
function label(g,x,y,s,size=14,color=ink) {
  g.font='500 '+size+'px "Consolas",monospace';g.fillStyle=color;
  g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)
}
function dim(g,x,y,len,offset,text,vertical=false){
  group(g,1,()=>{
    g.translate(x,y);if(vertical)g.rotate(PI/2);
    for(const u of [0,len]){
      const dir=u?-1:1;
      stroke(g,u,Math.sign(offset)*4,u,offset+Math.sign(offset)*7,ink,.86);
      pen(g,[[u,offset],[u+dir*10,offset-2],[u+dir*10,offset+2]],null,0,ink)
    }
    stroke(g,0,offset,len,offset,ink,.95);
    label(g,len/2,offset-10,text,15)
  })
}
function axis(g,x,y,X,Y){
  g.setLineDash([15,4,2,4]);stroke(g,x,y,X,Y,oxide,1);g.setLineDash([])
}
function hatch(g,x,y,w,h){
  group(g,1,()=>{
    g.beginPath();g.rect(x,y,w,h);g.clip();
    for(let t=x-h;t<x+w;t+=8)stroke(g,t,y+h,t+h,y,'#31465c7a',.85)
  })
}
// Orthographic projections of a 96 × 60 × 30 mm channel with four bores.
function drawing(g,p){
  const fading=1-ease(.16,.6,p);
  group(g,fading,()=>{
    // Fine projection lines are shared by the front, left and plan views.
    for(const x of [-192,-148,-104,104,148,192])stroke(g,x,-380,x,136,'#57718142',.83);
    for(const y of [-370,-282,-250])stroke(g,-210,y,578,y,'#5771814b',.88);
    const contour=[[-192,-250],[-192,-370],[-104,-370],[-104,-282],[104,-282],[104,-370],[192,-370],[192,-250],[-192,-250]];
    pen(g,contour,ink,2.6,'#eef0eb');
    for(const x of [-148,148]){
      fill(g,x-16,-370,32,120,'#faf9f5');
      for(const s of [-1,1]){
        hatch(g,x+30*s-14,-369,28,118);
        stroke(g,x+s*16,-370,x+s*16,-250,ink,1.65)
      }
      axis(g,x,-389,x,-237)
    }
    hatch(g,-104,-282,208,32);
    dim(g,-192,-370,88,-36,'22');dim(g,-104,-370,208,-36,'52');
    dim(g,-192,-370,120,36,'30',true);
    dim(g,104,-282,32,-118,'8',true);
    label(g,0,-327,'A — A',17,oxide);
    outline(g,302,-370,240,120,ink,2.5);
    g.setLineDash([9,5]);
    stroke(g,302,-282,542,-282,ink,1.3);
    for(const x of [350,494])for(const dx of [-16,16])stroke(g,x+dx,-370,x+dx,-250,ink,1.45);
    g.setLineDash([]);
    for(const x of [350,494])axis(g,x,-379,x,-238);
    dim(g,302,-370,240,-36,'60');
    dim(g,350,-250,144,34,'36');
    solid(g,p)
  });
  group(g,1-ease(.27,.82,p),()=>{
    fill(g,-192,-120,384,240,'#e5e9e766');
    for(const s of [-1,1])fill(g,s*148-44,-120,88,240,'#bed0d24a');
    for(const [x,y] of holes){
      ring(g,x,y,16,'#faf9f5',ink,2.1);ring(g,x,y,18,null,ink,.9);
      axis(g,x-25,y,x+25,y);axis(g,x,y-25,x,y+25)
    }
    axis(g,-213,-72,213,-72);axis(g,-213,72,213,72);
    dim(g,-192,120,384,42,'96');dim(g,-192,-120,240,36,'60',true);
    dim(g,-148,-120,296,-31,'74');
    pen(g,[[161,83],[201,115],[258,115]],ink,1.1);label(g,232,104,'4×⌀8',15);
    for(const x of [-216,216]){
      stroke(g,x,-71,x,-100,oxide,1.35);label(g,x,-112,'A',15,oxide);
      pen(g,[[x,-71],[x-3,-83],[x+3,-83]],null,0,oxide)
    }
  });
  group(g,1-ease(.46,.9,p),()=>{
    outline(g,-192,-120,384,240,ink,2.3);
    for(const x of [-104,104])stroke(g,x,-120,x,120,ink,2.3)
  })
}
function solid(g,p){
  const a=.59+.17*ease(0,.6,p),k=.55+.07*ease(0,.48,p),z=Math.sqrt(1-k*k);
  const co=Math.cos(a),si=Math.sin(a);
  const pt=(x,y,h)=>[464+.84*(x*co-y*si),-9+.84*((x*si+y*co)*k-(h-56)*z)];
  const plane=(pts,palette)=>{
    const poly=pts.map(t=>pt(...t)),v=poly[0],q=poly[2];
    pen(g,poly,'#293e49',1.16,grad(g,...v,...q,palette));
    stroke(g,...poly[0],...poly[1],'#fefefdeb',1.15)
  };
  const cap=['#ffffff','#c3d0d3','#f1f3ed','#d1dbdb'], side=['#738896','#334a5b','#718693'],end=['#b9c6c8','#8095a0','#a5b5bd'];
  const plate=(x,u,b,h)=>{
    plane([[u,-120,h],[u,120,h],[u,120,b],[u,-120,b]],side);
    plane([[x,120,h],[u,120,h],[u,120,b],[x,120,b]],end);
    plane([[x,-120,h],[u,-120,h],[u,120,h],[x,120,h]],cap);
  };
  for(let i=12;i>=0;i--){
    const corners=[[-192,-120],[192,-120],[192,120],[-192,120]].map(([x,y])=>pt(x+i*.4,y+i*.27,-i*1.3));
    pen(g,corners,null,0,'#41556609')
  }
  plate(-192,192,0,32);
  plate(-192,-104,32,120);
  plane([[-104,-120,32],[-46,-120,32],[-46,120,32],[-104,120,32]],['#1d2d3f50','#1d2d3f00']);
  plate(104,192,32,120);
  for(const [x,y] of holes){
    const [X,Y]=pt(x,y,120);
    ring(g,X,Y,15,'#85969c','#fcfefd',1.3,k);
    ring(g,X,Y,13.3,grad(g,X-13,Y,X+13,Y,['#627783','#2d424e','#172a37','#69808c']),ink,.75,k)
  }
}

// A navigation mesh with two doors and two staggered workbenches.
const walls=[[-192,-120,384,6],[-192,114,384,6],[-192,-114,6,228],[186,-114,6,228]];
for(const x of [-107,101])walls.push([x,-114,6,90],[x,24,6,90]);
const tables=[[-68,-43,47,121],[17,-78,47,111]];
const blocks=[...walls,...tables,...holes.map(([x,y])=>[x-13,y-13,26,26])];
const way=[[-148,0],[-86,0],[-86,-75],[-2,-75],[-2,68],[84,68],[84,0],[148,0]];
const variations=[
  [[-148,0],[-86,0],[-86,98],[84,98],[84,0],[148,0]],
  [[-148,0],[-86,0],[-86,-75],[-2,-75],[-2,-96],[84,-96],[84,0],[148,0]],
  [[-148,0],[-86,0],[-86,-54],[5,-54],[5,47],[74,47],[74,0],[148,0]]
];
// Unit-speed sampling along rounded corners makes wheel motion reversible.
function route(pts,r){
  const V=[],D=[];let length=0;
  function add([x,y]){
    const v=V[V.length-1];if(v)length+=Math.hypot(x-v[0],y-v[1]);
    V.push([x,y]);D.push(length)
  }
  const inset=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.min(.46,r/d);return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)]};
  add(pts[0]);
  for(let j=1;j<pts.length-1;j++){
    const m=pts[j],a=inset(m,pts[j-1]),b=inset(m,pts[j+1]);add(a);
    for(let i=1;i<=12;i++){
      const t=i/12,k=1-t;add([0,1].map(d=>k*k*a[d]+2*t*k*m[d]+t*t*b[d]))
    }
  }
  add(pts[pts.length-1]);
  return (f,trail=false)=>{
    const d=clamp(f)*length;let i=1;
    while(i<D.length-1&&D[i]<d)i++;
    const v=V[i-1],u=V[i],t=(d-D[i-1])/(D[i]-D[i-1]||1);
    const q=[lerp(v[0],u[0],t),lerp(v[1],u[1],t)];
    return trail?[...V.slice(0,i),q]:q
  }
}
const paths=variations.map(a=>route(a,13)),best=route(way,17);
function range(x,y,angle){
  const dx=Math.cos(angle)||1e-8,dy=Math.sin(angle)||1e-8;
  let reach=70;
  for(const [X,Y,w,h] of blocks){
    const a=(X-x)/dx,b=(X+w-x)/dx,c=(Y-y)/dy,d=(Y+h-y)/dy;
    const near=Math.max(Math.min(a,b),Math.min(c,d)),far=Math.min(Math.max(a,b),Math.max(c,d));
    if(near>=0&&near<=far)reach=Math.min(reach,near)
  }
  return [x+dx*reach,y+dy*reach]
}
function vehicle(g,x,y,heading,p){
  const rays=[];
  for(let i=0;i<96;i++)rays.push(range(x,y,p*3.5+TAU*i/96));
  pen(g,rays,'#148a795e',.46,'#16a58914');
  for(let j=0;j<96;j+=2){
    const q=rays[j];
    if(j%8===0)stroke(g,x,y,...q,'#1cab922a',.45);
    ring(g,...q,.55,'#19988195')
  }
  pen(g,[[x,y],...rays.slice(0,9)],null,0,'#28b9a720');
  stroke(g,x,y,...rays[0],'#338c7d',.55);
  group(g,1,()=>{
    g.translate(x,y);g.rotate(heading);
    ring(g,1,1.7,10,'#0f29324f');
    for(const y of [-9,6.5]){
      fill(g,-5,y,10,2.5,'#172631');
      for(let i=-4;i<=4;i++)fill(g,i,y,.38,2.4,'#76848d')
    }
    ring(g,0,0,8.5,'#fcfcf5','#203f4a',1.15);
    ring(g,-1,0,5,'#194b50','#9fafac',.65);
    ring(g,-1,0,3.3,'#2d9588','#acd5c7',.55);
    ring(g,-1.8,-.9,1.3,'#edf9f4');
    pen(g,[[5,-3],[11,0],[5,3]],'#fff',.4,oxide)
  })
}
function room(g,p,travel){
  const f=ease(.47,.93,p),rise=ease(.6,1.14,p);
  group(g,f*(1-ease(2.16,2.58,p)),()=>{
    fill(g,-192,-120,384,240,'#f1f0e9');
    for(let x=-176;x<192;x+=16)stroke(g,x,-120,x,120,'#bcc6c575',.32);
    for(let y=-104;y<120;y+=16)stroke(g,-192,y,192,y,'#bcc6c575',.32);
    const prism=(x,y,w,h,H,top,edge)=>{
      const d=H*rise;
      fill(g,x+d*.45,y+d*.66,w,h,'#2538441e');
      fill(g,x+d*.19,y+d*.35,w,h,'#25384424');
      fill(g,x,y,w,h,edge);fill(g,x,y-d*.36,w,h,top);
      outline(g,x,y-d*.36,w,h,edge,.5);
      stroke(g,x+.4,y-d*.36+.5,x+w-.4,y-d*.36+.5,'#ffffffa3',.5)
    };
    for(const [x,y,w,h] of walls)prism(x,y,w,h,8,'#49616e','#243646');
    for(const [x,y] of holes){
      ring(g,x+2,y+3,16,'#2a404d29');ring(g,x,y,16,'#465d68');
      ring(g,x,y-rise*2.2,15.5,'#cbd4d4',ink,.6);ring(g,x,y-rise*2.2,11,'#f9f8f2','#8a9da9',.5);
      for(let i=-1;i<2;i++)stroke(g,x-6,y+i*3-2,x+6,y+i*3-2,'#95aaa8',.7)
    }
    group(g,rise,()=>{
      for(const [x,y,w,h] of tables){
        prism(x,y,w,h,7,'#bac9cd','#556875');
        for(let j=0;j<3;j++){
          const Y=y+3+j*h/3;
          fill(g,x+4,Y,w-8,h/3-9,'#e6e8df');outline(g,x+4,Y,w-8,h/3-9,'#687c84',.45);
          for(let k=0;k<4;k++)stroke(g,x+9+k*3,Y+4,x+9+k*3,Y+10,'#95a8ac',.8);
          fill(g,x+w-14,Y+19,6,7,'#708b91')
        }
      }
      for(const x of [-104,104]){
        g.setLineDash([2,2]);stroke(g,x,-24,x,24,'#587288',.55);g.setLineDash([]);
        stroke(g,x-3,-23,x+3,-23,oxide,1.6);stroke(g,x-3,23,x+3,23,oxide,1.6)
      }
    });
    for(let i=0;i<paths.length;i++){
      const progress=ease(.82+i*.09,1.3+i*.07,p);
      if(progress>0)group(g,1-ease(1.47,1.92,p),()=>{
        g.setLineDash([2,2]);pen(g,paths[i](progress,true),i===0?'#977050b0':'#51769596',1.12)
      })
    }
    const q=best(travel),a=best(travel-.01),b=best(travel+.01);
    group(g,ease(1.03,1.25,p),()=>{
      pen(g,best(ease(1,1.41,p),true),'#0b998861',2.45);
      for(let i=0;i<22;i++)if(i/21<=ease(1,1.41,p))ring(g,...best(i/21),.85,'#0d746d');
      pen(g,best(travel,true),'#04766e',2.48)
    });
    for(const x of [-148,148]){
      const c=x<0?'#087869':oxide;
      ring(g,x,0,12,null,c,.65);ring(g,x,0,7.5,null,c,1.05);ring(g,x,0,2.5,c);
      label(g,x,-20,x<0?'A':'B',7,c)
    }
    vehicle(g,...q,Math.atan2(b[1]-a[1],b[0]-a[0]),p)
  })
}

// Static lane geometry, kept stable when the user scrubs back and forth.
let state=71;
function rnd(){state=state*16807%2147483647;return state/2147483647}
const traces=Array.from({length:160},(_,i)=>{
  const h=i%2===0,v=(Math.floor(i/2)-40)*5;
  const x=-280+rnd()*211,b=rnd()*165-80,y=v+(rnd()>.5?1:-1)*5*(1+Math.floor(rnd()*7));
  const coords=[[x,v],[b,v],[b,y],[b+75+rnd()*160,y]];
  return [h?coords:coords.map(([x,y])=>[y,x]),rnd(),rnd()]
});
function circuit(g,p){
  const start=ease(2.13,2.52,p);
  group(g,start,()=>{
    const t=ease(2.24,2.74,p);
    const dx=24,dy=12;
    for(let j=-13;j<14;j++)for(let i=-10;i<11;i++){
      const x=i*dx-12*(j%2),y=j*dy,d=Math.cos(.51*i+.87*j);
      fill(g,x+.5,y+.5,23,11,d>0?'#1c3142':'#23394b');
      fill(g,x+.8,y+1,8+6*d,2.7,'#385662');
      fill(g,x+15,y+5,5,4,'#345161');
    }
    for(const [coords,w,delay] of traces){
      const a=clamp(start*2-delay);
      if(a<=0)continue;
      group(g,a*(.45+.43*t),()=>{
        pen(g,coords,'#0b1621',2.2);
        pen(g,coords,w>.6?'#cb9463':w>.25?'#588f99':'#677f98',.45+.8*w);
        for(const [x,y] of coords.slice(1,3)){
          fill(g,x-1.1,y-1.1,2.2,2.2,'#172430');fill(g,x-.76,y-.76,1.52,1.52,w>.6?'#ffe3aa':'#a5c9cd')
        }
      })
    }
  });
  group(g,ease(2.15,2.35,p),()=>{
    const bend=17*(1-ease(2.24,2.56,p)),spine=route(way,bend)(1,true);
    pen(g,spine,'#071c2bbd',6);
    pen(g,spine,'#0a897c',3.2);pen(g,spine,mint,1.55);
    const q=route(way,bend)(ease(2.16,2.72,p));
    ring(g,...q,3.5,amber,'#172737',.75);
    group(g,ease(2.38,2.56,p),()=>{
      for(const [x,y] of way){
        fill(g,x-2.85,y-2.85,5.7,5.7,'#09182c');fill(g,x-2,y-2,4,4,amber);
        fill(g,x-1,y-1,2,2,'#f6e0c7')
      }
    })
  })
}
window.drawOpening=function(g,w,h,p,english){
  if(!(w>0&&h>0))return;
  g.save();
  const portrait=ease(1.16,.78,w/h),inkIn=ease(2.09,2.42,p);
  const approach=ease(.085,.93,p),inside=ease(.86,1.46,p),zoom=ease(2.2,2.89,p);
  const travel=ease(1.25,2.22,p),r=best(travel);
  const follow=.49*inside*(1-ease(1.91,2.36,p));
  const scA=Math.min(w*.90/970,h*.75/625);
  const scB=Math.min(w*.88/384,h*.71/240);
  const magnify=lerp(1,1.38+.36*portrait,inside)*(1+1.45*zoom);
  const sc=scA*Math.pow(scB/scA,approach)*magnify;
  const cx=lerp(214,0,approach)+r[0]*follow+zoom*68;
  const cy=lerp(-132,0,approach)+r[1]*follow;
  const px=lerp(w*(.53-.03*portrait),w*(.552-.052*portrait),approach);
  const py=lerp(h*(.427-.029*portrait),h*(.448-.044*portrait),approach);
  fill(g,0,0,w,h,'#faf9f5');
  group(g,inkIn,()=>fill(g,0,0,w,h,'#101b28'));
  g.translate(px,py);
  g.rotate((-.033+.008*portrait)*(1-approach)+.105*zoom);
  g.scale(sc,sc);g.translate(-cx,-cy);g.lineJoin='round';g.lineCap='round';
  group(g,1-inkIn,()=>{
    const size=lerp(24,16,approach);
    const rx=Math.min(1750,w/sc*.75),ry=Math.min(1750,h/sc*.75);
    for(let i=Math.floor((cx-rx)/size);i<=(cx+rx)/size;i++)
      stroke(g,i*size,cy-ry,i*size,cy+ry,i%5?'#768c9614':'#768c9626',.75/sc);
    for(let i=Math.floor((cy-ry)/size);i<=(cy+ry)/size;i++)
      stroke(g,cx-rx,i*size,cx+rx,i*size,i%5?'#768c9614':'#768c9626',.75/sc)
  });
  if(p<.91)drawing(g,p);
  if(p>.47&&p<2.58)room(g,p,travel);
  if(p>2.13)circuit(g,p);
  g.restore()
};
})();
