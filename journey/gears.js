/* Two involute wheels. Coordinates are in drive-wheel radii in the gear plane.
   The caller supplies the camera's orthographic foreshortening. */
(() => {
  'use strict';
  const {PI, sin, cos, tan, acos, atan2, hypot, max, min, abs, sqrt} = Math, TAU = 2 * PI;
  const x = -1.39, y = -.78, line = atan2(y,x), distance = hypot(x,y);
  const count = 35, pinion = 24, module = 2*distance/(count+pinion);
  let metal;
  function buffer(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return c.getContext('2d');
  }
  function stops(g, values) {
    for(let i=0;i<values.length;i+=2) g.addColorStop(values[i], values[i+1]);
    return g;
  }
  function disk(c, r, paint, x=0, y=0) {
    c.beginPath(); c.arc(x,y,r,0,TAU);
    if(paint) { c.fillStyle = paint; c.fill(); }
  }
  function rim(c, r, width, paint, y=0) {
    disk(c,r,null,0,y); c.lineWidth=width; c.strokeStyle=paint; c.stroke();
  }
  // The light tent and two dark cards are fixed in world space. Machining grooves
  // scatter their reflections about the turning axis of the part.
  function lathe() {
    const size=window.innerWidth<720?1080:1584, mid=size/2, c=buffer(size), img=c.createImageData(size,size), p=img.data;
    let seed=52923;
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
    const rings=Float32Array.from({length:size*2},()=>rnd()*19);
    const env=Float32Array.from({length:4097},(_,j)=>{
      const a=j*TAU/4096-PI, u=cos(a+.76), v=sin(a+.76), s=cos(4*a-.49);
      return 176+32*u*u+46*Math.pow(u,16)-47*Math.pow(v,8)
        -30*Math.pow(max(0,s),7)+24*Math.pow(max(0,cos(6*a+1.4)),5)-14*sin(a);
    });
    for(let j=0,k=0;j<size;j++) {
      const Y=j-mid+.5;
      for(let i=0;i<size;i++,k+=4) {
        const X=i-mid+.5, r=sqrt(X*X+Y*Y);
        if(r>mid+2) continue;
        const a=((atan2(Y,X)+PI)*4096/TAU)|0;
        const grain=rings[r*1.7|0]+.43*rings[r*.69|0]+rnd()*12+1.6*sin(.394*r);
        const l=env[a]+grain-6*r/mid, cool=max(0,(250-l)/13);
        p[k]=l-cool*.68; p[k+1]=l; p[k+2]=l+cool; p[k+3]=255;
      }
    }
    c.putImageData(img,0,0);
    return c.canvas;
  }
  function polish(c, radius, opacity=1, angle=0) {
    c.save(); c.clip(); c.rotate(angle); c.globalAlpha*=opacity;
    c.drawImage(metal,-radius,-radius,2*radius,2*radius);
    c.restore();
  }
  function bevel(c,a=0) {
    return stops(c.createConicGradient(a,0,0),[
      0,'#c5c9cc',.06,'#535c66',.112,'#161e27',.16,'#929ba4',
      .18,'#f0f3f6',.225,'#788593',.29,'#36404b',.33,'#818b97',
      .41,'#fbfdfd',.45,'#70767b',.475,'#d6dde1',.52,'#fafcfe',
      .57,'#e6eaee',.624,'#848f99',.66,'#ffffff',.775,'#f9fcfd',
      .838,'#9da8b1',.88,'#303b49',.923,'#768491',.982,'#ffffff',1,'#c5c9cc'
    ]);
  }
  function wall(c,r) {
    return stops(c.createLinearGradient(-r,0,r,0),[
      0,'#42474d',.024,'#aab8c4',.09,'#464b53',.174,'#78828c',
      .25,'#c9ccd0',.35,'#606c76',.386,'#49525c',.53,'#818c94',
      .61,'#313841',.74,'#131b24',.834,'#969fa9',.898,'#d4d6d9',.96,'#59616b',1,'#242a32'
    ]);
  }
  function makeHole(depth) {
    const c=buffer(248);
    c.translate(124,124); c.scale(108,108);
    disk(c,1.094,bevel(c,PI));
    rim(c,1.084,.014,'rgba(255,255,255,.58)');
    disk(c,1,wall(c,1)); c.clip();
    disk(c,1,stops(c.createRadialGradient(0,.34,.16,0,0,1),[
      0,'#131b2440',.72,'#0d141d87',1,'#0e1723dc'
    ]));
    disk(c,1,stops(c.createRadialGradient(.04,depth+.23,.02,0,depth,1),[
      0,'#fdfdfd',.42,'#f2f3f5',.72,'#c2c7ce',.9,'#9ca3ab',1,'#646a71'
    ]),0,depth);
    rim(c,1,.017,'#151a21',depth);
    return c.canvas;
  }
  function wheel(z,R,shaft,web,hub,holes,hr) {
    const pitch=z*module/2, root=pitch-1.25*module, pressure=PI/9, base=pitch*cos(pressure);
    const half=.482*PI/z+tan(pressure)-pressure, width=TAU/z, h=.152;
    const points=[], shape=new Path2D();
    const add=(r,a,type)=>{
      const X=r*cos(a),Y=r*sin(a);
      if(!points.length)shape.moveTo(X,Y); else shape.lineTo(X,Y);
      points.push([X,Y,type]);
    };
    // Leave a small amount of backlash on both sides of the pitch point.
    const low=max(root+.010,base+.0001);
    const flank=r=>{const a=acos(base/r);return half-tan(a)+a};
    const q=flank(low), tip=flank(R);
    for(let j=0;j<z;j++){
      const a=j*width;
      add(root,a-q-.011/root,0);
      add(root+.0026,a-q-.004/root,1);
      for(let i=0;i<=5;i++){
        const r=low+(R-.003-low)*i/5;
        add(r,a-flank(r),2);
      }
      add(R,a-tip+.002/R,3);
      add(R,a+tip-.002/R,4);
      for(let i=5;i>=0;i--){
        const r=low+(R-.003-low)*i/5;
        add(r,a+flank(r),i===5?3:2);
      }
      add(root+.0026,a+q+.004/root,1);
      add(root,a+q+.011/root,1);
      add(root,a+width/2,0);
    }
    shape.closePath();
    return {shape,points,h,R,z,root,pitch,web,hub,holes,hr,shaft};
  }
  const drive=wheel(count,1,0,.813,.505,8,.112);
  const follower=wheel(pinion,(pinion+2)*module/2,.139,.51,.229,6,.092);
  function prepare(g) {
    const c=buffer(640), unit=320/(g.R+.235);
    c.translate(320,320); c.scale(unit,unit);
    for(const [blur,alpha] of [[.095,.28],[.028,.42],[.008,.28]]){
      c.filter='blur('+(unit*blur)+'px)';
      c.fillStyle='rgba(19,27,39,'+alpha+')';
      c.fill(g.shape);
    }
    g.shadow=c.canvas;
    g.hole=makeHole((g.h-.065)/g.hr);
    if(g.shaft)g.bore=makeHole(g.h/g.shaft);
  }
  function shadow(c,g,turn) {
    const d=g.R+.235;
    c.save(); c.translate(.024,g.h+.029); c.rotate(turn);
    c.drawImage(g.shadow,-d,-d,2*d,2*d); c.restore();
  }
  function sides(c,g,turn) {
    const co=cos(turn),si=sin(turn),h=g.h;
    const p=g.points.map(([x,y,t])=>[x*co-y*si,x*si+y*co,t]);
    c.save();c.translate(0,h);c.rotate(turn);c.fillStyle='#343a43';c.fill(g.shape);c.restore();
    const surfaces=[], local=[];
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length],dx=a[0]-b[0],dy=b[1]-a[1];
      if(dx<.00001)continue;
      const dir=atan2(dy,dx),edge=b[2];
      let brightness=79+24*sin(dir*2)+26*cos(dir*5-.5)
         +112*Math.pow(max(0,cos(dir*4+1.4)),14)
         +69*Math.pow(max(0,cos(dir*6-2.3)),10);
      if(edge===0)brightness*=.45;
      if(edge===1)brightness*=.58;
      if(edge===4)brightness=brightness*1.02+24;
      const radial=(hypot(a[0],a[1])+hypot(b[0],b[1]))*.5;
      brightness*=.62+.38*(radial-g.root)/(g.R-g.root);
      local[i]=brightness;
      surfaces.push([a,b,brightness,a[1]+b[1],i]);
    }
    surfaces.sort((a,b)=>a[3]-b[3]);
    c.lineWidth=.0019;
    for(const [[x1,y1],[x2,y2],l,_,i] of surfaces){
      const mid=(y1+y2)*.5;
      const color=k=>{const v=min(245,max(15,l*k))|0;return 'rgb('+(v-5)+','+v+','+(v+8)+')'};
      const curved=p[(i+1)%p.length][2]===2 && x1-x2>.001;
      // On the curved tooth flank, interpolate adjacent normals' reflections.
      // The addendum lands and root remain quite distinct from the flank.
      let paint;
      if(curved){
        const near=(k)=>p[(k+1)%p.length][2]===2 && local[k]!==undefined
          ? color(.46+.46*local[k]/l):color(.91);
        paint=stops(c.createLinearGradient(x1,0,x2,0),[
          0,near((i+p.length-1)%p.length),.5,color(.94),1,near((i+1)%p.length)
        ]);
      }else paint=stops(c.createLinearGradient(0,mid,0,mid+h),[
        0,color(.74),.17,color(.88),.68,color(1.04),.935,color(.91),.974,color(1.25),1,color(.51)
      ]);
      c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);
      c.lineTo(x2,y2+h);c.lineTo(x1,y1+h);c.closePath();
      c.fillStyle=paint;c.fill();c.strokeStyle=paint;c.stroke();
      if(curved){
        c.fillStyle=stops(c.createLinearGradient(0,mid,0,mid+h),[
          0,'#09101a56',.32,'#09101a1a',.76,'#dbe9f416',1,'#0c142044'
        ]);c.fill();
      }
    }
  }
  function insert(c,x,y,r,a,shine) {
    c.save();c.translate(x,y);
    disk(c,r*1.17,shine);
    disk(c,r*1.07,'#272c32');
    disk(c,r*.94,wall(c,r));
    c.translate(0,-r*.12);
    disk(c,r*.91,bevel(c,.16));
    disk(c,r*.75,stops(c.createLinearGradient(-r,-r,r*.43,r),[
      0,'#5d636a',.43,'#eef0f0',.67,'#abb3bd',1,'#5c636a'
    ]));
    c.rotate(a);
    const hex=new Path2D();
    for(let i=0;i<6;i++)hex.lineTo(.435*r*cos(i*PI/3),.435*r*sin(i*PI/3));
    hex.closePath();
    c.fillStyle='#15191d'; c.fill(hex); c.clip(hex);
    c.translate(0,r*.23); c.fillStyle='#3b4148'; c.fill(hex);
    c.restore();
  }
  function plate(c,g,turn) {
    const {R,shape,hub,web,hr,holes}=g, d=.037;
    const shine=bevel(c), inverse=bevel(c,PI);
    c.save();c.rotate(turn);c.clip(shape);c.rotate(-turn);
    c.drawImage(metal,-R*1.003,-R*1.003,R*2.006,R*2.006);
    // Glints along the top and bottom edges of the ground tooth chamfers.
    c.save();c.rotate(turn);c.lineJoin='round';
    c.lineWidth=.014;c.strokeStyle=bevel(c,-turn);c.stroke(shape);
    c.lineWidth=.0036;c.strokeStyle=bevel(c,2.6-turn);c.stroke(shape);
    c.restore();
    // A pocket turned into the face leaves a full-height hub in the middle.
    rim(c,web+.029,.0026,'rgba(69,75,86,.47)');
    rim(c,web+.0265,.002,'rgba(255,255,255,.55)');
    disk(c,web+.012,inverse);
    rim(c,web+.012,.0025,shine);
    disk(c,web,wall(c,web));
    c.save();c.clip();
    disk(c,web,'rgba(15,19,24,.32)');
    c.translate(0,d);
    disk(c,web,'#363d45');
    polish(c,web*1.01,.83,.107);
    disk(c,web,stops(c.createRadialGradient(0,0,hub-.015,0,0,web),[
      0,'rgba(24,31,38,.85)',.12,'rgba(28,36,45,.27)',.27,'rgba(20,27,37,.04)',
      .77,'rgba(14,20,30,.03)',.94,'rgba(13,20,30,.22)',1,'rgba(16,21,29,.7)'
    ]));
    const pitch=(hub+web)*.5, delta=TAU/holes;
    for(let j=0;j<holes;j++){
      const a=turn+j*delta+.065,xx=pitch*cos(a),yy=pitch*sin(a);
      const r=hr*124/108;
      c.drawImage(g.hole,xx-r,yy-r,2*r,2*r);
      if(!g.shaft) {
        const t=a+delta/2;
        insert(c,pitch*cos(t),pitch*sin(t),.031,turn+j*2.815,inverse);
      }
    }
    c.restore();
    // Bright turned shoulder and contact occlusion around its lower fillet.
    c.save();
    disk(c,hub+.048,stops(c.createRadialGradient(.008,d,hub-.003,.008,d,hub+.048),[
      0,'rgba(10,16,21,.85)',.29,'rgba(10,18,30,.31)',1,'rgba(10,20,27,0)'
    ]),.008,d);
    disk(c,hub+.003,wall(c,hub),0,d);
    c.fillStyle=wall(c,hub);c.fillRect(-hub-.003,0,2*hub+.006,d);
    disk(c,hub+.004,shine);
    rim(c,hub+.003,.0022,inverse);
    disk(c,hub-.009,'#babfc4');
    polish(c,hub,.995,-.079);
    rim(c,hub-.023,.0032,inverse);
    rim(c,hub-.0205,.0019,shine);
    if(g.shaft){
      const r=g.shaft*124/108;
      c.drawImage(g.bore,-r,-r,2*r,2*r);
    }
    c.restore();c.restore();
  }
  window.drawMechanism=function drawMechanism(ctx,turn=0) {
    if(!metal) {
      metal=lathe();
      prepare(drive);prepare(follower);
    }
    const a=line+turn, b=line+PI+PI/pinion-turn*count/pinion;
    ctx.save();
    ctx.translate(x,y);
    shadow(ctx,follower,b);
    ctx.translate(-x,-y);
    shadow(ctx,drive,a);
    ctx.translate(x,y);
    sides(ctx,follower,b);
    ctx.translate(-x,-y);
    sides(ctx,drive,a);
    ctx.translate(x,y);
    plate(ctx,follower,b);
    ctx.translate(-x,-y);
    plate(ctx,drive,a);
    ctx.restore();
  };
})();

