/* Two involute wheels. Coordinates are in drive-wheel radii in the gear plane.
   The caller supplies the camera's orthographic foreshortening. */
(() => {
  'use strict';
  const {PI, sin, cos, tan, acos, atan2, hypot, max, min, abs, sqrt} = Math, TAU = 2 * PI;
  const x = -1.39, y = -.78, line = atan2(y,x), distance = hypot(x,y);
  const count = 35, pinion = 24, module = 2*distance/(count+pinion);
  let metal, flanks, bolt;
  const profile=new Uint8ClampedArray(4096);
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
    const size=window.innerWidth<720?912:1280, mid=size/2, c=buffer(size);
    const img=c.createImageData(size,size), pixels=new Uint32Array(img.data.buffer);
    let seed=52923;
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)-.5;
    const rings=Float32Array.from({length:size*2},()=>rnd()*19);
    const grain=Float32Array.from({length:size*2},(_,i)=>{
      const r=i/2;
      return rings[r*1.7|0]+.43*rings[r*.69|0]+1.6*sin(.394*r)-6*r/mid;
    });
    const env=Float32Array.from({length:4097},(_,j)=>{
      const a=j*TAU/4096, u=cos(a+.76), v=sin(a+.76), s=cos(4*a-.49);
      return 176+32*u*u+46*Math.pow(u,16)-47*Math.pow(v,8)
        -30*Math.pow(max(0,s),7)+24*Math.pow(max(0,cos(6*a+1.4)),5)-14*sin(a);
    });
    const tones=Uint32Array.from({length:352},(_,l)=>{
      const cool=max(0,(250-l)/13);
      return 0xff000000 | min(255,l+cool)<<16 | min(255,l)<<8 | min(255,max(0,l-cool*.68));
    });
    // Reflect the radius and angle across the two axes. Only the environment
    // changes from quadrant to quadrant; no trigonometry inside this raster loop.
    const angles=Uint16Array.from({length:1025},(_,i)=>Math.round(Math.atan(i/1024)*4096/TAU));
    for(let j=0;j<mid;j++) {
      const Y=j+.5, row=(mid+j)*size+mid, mirror=(mid-1-j)*size+mid;
      const last=min(mid,Math.ceil(sqrt((mid+2)**2-Y*Y)));
      for(let i=0;i<last;i++) {
        const X=i+.5, r=sqrt(X*X+Y*Y);
        const a=i>j?angles[Y*1024/X|0]:1024-angles[X*1024/Y|0];
        const l=grain[r*2|0]+rnd()*12;
        pixels[row+i]=tones[env[a]+l|0];
        pixels[row-1-i]=tones[env[2048-a]+l|0];
        pixels[mirror+i]=tones[env[4096-a]+l|0];
        pixels[mirror-1-i]=tones[env[2048+a]+l|0];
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
      for(let i=0;i<=3;i++){
        const r=low+(R-.003-low)*i/3;
        add(r,a-flank(r),2);
      }
      add(R,a-tip+.002/R,3);
      add(R,a+tip-.002/R,4);
      for(let i=3;i>=0;i--){
        const r=low+(R-.003-low)*i/3;
        add(r,a+flank(r),i===3?3:2);
      }
      add(root+.0026,a+q+.004/root,1);
      add(root,a+q+.011/root,1);
      add(root,a+width/2,0);
    }
    shape.closePath();
    // Precompute local normals, radial falloff, and topology once. Only the
    // projected positions and view-dependent lighting change when turning.
    const edges=points.map(([u,v],i)=>{
      const [U,V,type]=points[(i+1)%points.length];
      const radial=((hypot(u,v)+hypot(U,V))*.5-root)/(R-root);
      return {u,v,type,base:atan2(V-v,u-U)*4096/TAU,shade:.62+.38*radial,
        X:0,Y:0,luma:0,depth:0,prev:null,next:null};
    });
    edges.forEach((e,i)=>{
      e.next=edges[(i+1)%edges.length];
      e.prev=edges[(i+edges.length-1)%edges.length];
    });
    return {shape,edges,visible:[],h,R,z,root,pitch,web,hub,holes,hr,shaft};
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
  // A two-dimensional lookup: x is the light reflected by a given normal,
  // y is depth down the milled wall. Each visible facet draws a single strip.
  function flankAtlas(){
    for(let i=0;i<4096;i++){
      const dir=i*TAU/4096;
      profile[i]=79+24*sin(dir*2)+26*cos(dir*5-.5)
        +112*Math.pow(max(0,cos(dir*4+1.4)),14)
        +69*Math.pow(max(0,cos(dir*6-2.3)),10);
    }
    const c=buffer(256);
    for(let i=0;i<=255;i++){
      const color=k=>{const v=min(245,max(15,i*k))|0;return 'rgb('+(v-5)+','+v+','+(v+8)+')'};
      c.fillStyle=stops(c.createLinearGradient(0,0,0,96),[
        0,color(.74),.17,color(.88),.68,color(1.04),.935,color(.91),.974,color(1.25),1,color(.51)
      ]);
      c.fillRect(i,0,1,96);
    }
    return c.canvas;
  }
  function sides(c,g,turn) {
    const co=cos(turn),si=sin(turn),h=g.h,phase=turn*4096/TAU;
    c.save();c.translate(0,h);c.rotate(turn);c.fillStyle='#343a43';c.fill(g.shape);c.restore();
    const visible=g.visible;
    visible.length=0;
    for(const a of g.edges){
      a.X=a.u*co-a.v*si; a.Y=a.u*si+a.v*co;
      a.luma=0;
    }
    for(const a of g.edges){
      const b=a.next;
      if(a.X-b.X<.00001)continue;
      const i=(Math.round(a.base-phase)&4095);
      let l=profile[i];
      if(a.type===0)l*=.45;
      if(a.type===1)l*=.58;
      if(a.type===4)l=l*1.02+24;
      a.luma=min(254,max(15,l*a.shade));
      a.depth=a.Y+b.Y;
      visible.push(a);
    }
    visible.sort((a,b)=>a.depth-b.depth);
    c.save();
    const {a:A,b:B,c:C,d:D,e:E,f:F}=c.getTransform();
    const seam=.53/max(1,hypot(A,B));
    for(const a of visible){
      const b=a.next;
      let l=a.luma,r=l;
      if(a.type===2){
        if(a.prev.type===2&&a.prev.luma)l=(l+a.prev.luma)*.5;
        if(b.type===2&&b.luma)r=(r+b.luma)*.5;
      }
      const p=l<=r?a:b,q=l<=r?b:a;
      const dx=q.X-p.X,dy=q.Y-p.Y;
      // Map a strip of the cached atlas into the projected parallelogram.
      // Slight overlap prevents hairline cracks between antialiased edges.
      const pad=min(.5,seam/max(abs(dx),abs(dy)*.5));
      c.setTransform(A*dx+C*dy,B*dx+D*dy,C*h,D*h,A*p.X+C*p.Y+E,B*p.X+D*p.Y+F);
      c.drawImage(flanks,min(l,r),0,max(1,abs(l-r)),96,-pad,0,1+2*pad,1);
    }
    c.restore();
  }
  function makeBolt() {
    const c=buffer(112),r=1,shine=bevel(c,PI);
    c.translate(56,56);c.scale(44,44);
    disk(c,r*1.17,shine);
    disk(c,r*1.07,'#272c32');
    disk(c,r*.94,wall(c,r));
    c.translate(0,-r*.12);
    disk(c,r*.91,bevel(c,.16));
    disk(c,r*.75,stops(c.createLinearGradient(-r,-r,r*.43,r),[
      0,'#5d636a',.43,'#eef0f0',.67,'#abb3bd',1,'#5c636a'
    ]));
    return c.canvas;
  }
  function insert(c,x,y,r,a) {
    const s=56*r/44;
    c.drawImage(bolt,x-s,y-s,2*s,2*s);
    c.save();c.translate(x,y-.12*r);c.rotate(a);
    const hex=new Path2D();
    for(let i=0;i<6;i++)hex.lineTo(.435*r*cos(i*PI/3),.435*r*sin(i*PI/3));
    hex.closePath();
    c.fillStyle='#15191d'; c.fill(hex); c.clip(hex);
    c.translate(0,r*.23); c.fillStyle='#3b4148'; c.fill(hex);
    c.restore();
  }
  // The brushed top, turned recess, and center hub are axially symmetric.
  // Bake the stationary lighting once, then move only the cutouts and bolts.
  function makeFace(g){
    const n=Math.round(metal.width*g.R),c=buffer(n), scale=n/(g.R*2.006);
    c.translate(n/2,n/2);c.scale(scale,scale);
    const {R,web,hub}=g,d=.037,shine=bevel(c), inverse=bevel(c,PI);
    c.drawImage(metal,-R*1.003,-R*1.003,R*2.006,R*2.006);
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
    c.restore();
    hubFace(c,g);
    return c.canvas;
  }
  function hubFace(c,g){
    const {hub}=g,d=.037,shine=bevel(c),inverse=bevel(c,PI);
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
    c.restore();
  }
  function plate(c,g,turn) {
    const {R,shape,hub,web,hr,holes}=g, d=.037;
    c.save();c.rotate(turn);c.clip(shape);c.rotate(-turn);
    c.drawImage(g.face,-R*1.003,-R*1.003,R*2.006,R*2.006);
    // Glints along the top and bottom edges of the ground tooth chamfers.
    c.save();c.rotate(turn);c.lineJoin='round';
    c.lineWidth=.014;c.strokeStyle=bevel(c,-turn);c.stroke(shape);
    c.lineWidth=.0036;c.strokeStyle=bevel(c,2.6-turn);c.stroke(shape);
    c.restore();
    c.restore();
    c.save();c.translate(0,d);
    const pitch=(hub+web)*.5, delta=TAU/holes;
    for(let j=0;j<holes;j++){
      const a=turn+j*delta+.065,xx=pitch*cos(a),yy=pitch*sin(a);
      const r=hr*124/108;
      c.drawImage(g.hole,xx-r,yy-r,2*r,2*r);
      if(!g.shaft) {
        const t=a+delta/2;
        insert(c,pitch*cos(t),pitch*sin(t),.031,turn+j*2.815);
      }
    }
    c.restore();
  }
  function prepareMechanism(){
    if(metal)return;
    metal=lathe();flanks=flankAtlas();bolt=makeBolt();
    for(const gear of [drive,follower]){
      prepare(gear);
      gear.face=makeFace(gear);
    }
  }
  window.prepareMechanism=prepareMechanism;
  window.drawHub=function drawHub(c){
    prepareMechanism();
    hubFace(c,drive);
  };
  window.drawMechanism=function drawMechanism(ctx,turn=0) {
    prepareMechanism();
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
