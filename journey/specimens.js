/* Three wordless, seekable loops. Optical paths, networks and relief are
   illustrative. Rasterize the stationary geometry just once per display size. */
(() => {
  'use strict';
  const tau = Math.PI * 2, {cos,sin,sqrt,abs,pow} = Math;
  const clamp = x => Math.max(0,Math.min(1,x)), mix = (a,b,t) => a+(b-a)*t;
  const smooth = x => x*x*(3-2*x);
  const alpha = (color,a) => color+Math.round(clamp(a)*255).toString(16).padStart(2,'0');
  function random(seed) {
    return () => ((seed = (Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
  }
  function stops(gradient,c) {
    c.forEach((s,i)=>gradient.addColorStop(i/(c.length-1),s));
    return gradient;
  }
  function wash(g,x,y,u,v,...colors) {
    return stops(g.createLinearGradient(x,y,u,v),colors);
  }
  function dot(g,x,y,r,c,h=r) {
    g.beginPath();g.ellipse(x,y,r,h,0,0,tau);
    g.fillStyle=c;g.fill();
  }
  function glow(g,x,y,r,c,a=1,ratio=1) {
    g.save();g.translate(x,y);g.scale(1,ratio);
    dot(g,0,0,r,stops(g.createRadialGradient(0,0,0,0,0,r),
      [alpha(c,a),alpha(c,a*.52),alpha(c,a*.18),alpha(c,a*.04),alpha(c,0)]));
    g.restore();
  }
  function shape(g,p,c,width=0) {
    g.beginPath();g.moveTo(...p[0]);
    for(let i=1;i<p.length;i++) g.lineTo(...p[i]);
    if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke()}
    else {g.closePath();g.fillStyle=c;g.fill()}
  }
  function ring(g,x,y,r,h,c,w=1) {
    g.beginPath();g.ellipse(x,y,r,h,0,0,tau);
    g.lineWidth=w;g.strokeStyle=c;g.stroke();
  }
  function dust(g,count,c) {
    const rand=random(172);
    for(let i=0;i<count;i++) dot(g,rand()*1000,rand()*800,.3+rand()*1.1,alpha(c,.04+rand()*.27));
  }
  function base(g,...c) {
    g.fillStyle=wash(g,0,0,750,800,...c);g.fillRect(0,0,1000,800);
  }

  // A shallow transparent envelope reveals a denser interior network.
  const teachers=[[226,177,140,'#ff9e79'],[165,456,123,'#71ead5'],[412,625,136,'#ae9cff']];
  const student=[786,351,93,'#ffdfa0'];
  function cluster(g,[x,y,r,col],seed,small) {
    const rnd=random(seed);
    glow(g,x,y,r*1.86,col,.23);
    dot(g,x,y,r,stops(g.createRadialGradient(x-.35*r,y-.41*r,r*.02,x,y,r),
      [alpha(col,.3),'#231a3960','#0b1124ce',alpha(col,.15),alpha(col,.38)]));
    const pts=[],n=small?51:182;
    for(let i=0;i<n;i++){
      const a=i*2.399963, v=2*(i+.5)/n-1, d=sqrt(1-v*v);
      const k=i%3===0?.94:.16+.76*sqrt(rnd());
      pts.push([x+r*k*d*cos(a),y+r*k*v,d*k*sin(a),rnd()]);
    }
    pts.sort((a,b)=>a[2]-b[2]);
    for(let i=0;i<n;i++){
      const a=pts[i];
      for(let j=i+1;j<n;j++){
        const b=pts[j],dx=(a[0]-b[0])/r,dy=(a[1]-b[1])/r,dz=a[2]-b[2];
        if(dz>.74) break;
        const dist=dx*dx+dy*dy+dz*dz,span=small?.44:.207;
        if(dist>span)continue;
        const strength=(1-dist/span)*(.28+.54*(.5+a[2]*.5));
        shape(g,[a.slice(0,2),b.slice(0,2)],alpha(col,strength),.65+a[3]*1.7);
      }
    }
    for(const [u,v,z,t] of pts){
      const radius=(small?2.6:1.9)*(1+t*t)*(1+.32*z);
      if(t>.74)glow(g,u,v,radius*5,col,.72);
      dot(g,u,v,radius,alpha(col,.64+.34*z));
      dot(g,u-radius*.22,v-radius*.3,radius*.5,alpha('#fff7e7',.87+.13*z));
    }
    // Fine uneven highlights on the glass perimeter.
    ring(g,x,y,r,r,alpha(col,.6),1.1);
    for(const [start,end,w,a] of [[3.4,4.65,3,.67],[3.73,4.32,6,.19],[.3,.95,2,.43]]){
      g.beginPath();g.arc(x,y,r-w,start,end);g.lineWidth=w;
      g.strokeStyle=alpha('#fff8f0',a);g.stroke();
    }
    glow(g,x-r*.53,y-r*.75,r*.37,'#fffdf2',.62,.45);
  }
  function strand(i,j,t) {
    const [sx,sy,r]=teachers[i], [ex,ey]=student;
    const bend=sin(Math.PI*t), a=j*2.394+t*5.1+i;
    const amp=pow((j+1)/28,.63);
    const spread=(1-t)*r*.76+t*47;
    return [mix(sx,ex,t)+bend*(i===1?0:40)+amp*sin(a)*spread*.32,
      mix(sy,ey,smooth(t))+[-48,48,-30][i]*bend+amp*cos(a)*spread];
  }
  function neural(g){
    base(g,'#341d27','#1e1828','#13182b','#090e1c');
    glow(g,731,252,470,'#c77960',.16);
    glow(g,125,548,470,'#278087',.21);glow(g,531,794,470,'#6343a0',.31);
    glow(g,815,367,252,'#d99056',.21);
    const rand=random(295);
    for(let i=0;i<46;i++){
      const x=rand()*1000,y=rand()*800,r=2+pow(rand(),3)*69;
      glow(g,x,y,2*r,'#fbdcbd',.08);
      ring(g,x,y,r,r,'#fff9dd0a',2);
    }
    dust(g,840,'#ffeeda');
    for(let i=0;i<3;i++){
      for(let j=0;j<28;j++){
        const col=teachers[i][3],p=Array.from({length:87},(_,k)=>strand(i,j,k/86));
        if(j%3===0)shape(g,p,alpha(col,.058),8);
        shape(g,p,alpha(col,.23+.41*rand()),.51+rand()*1.37);
      }
      cluster(g,teachers[i],40+i,false);
    }
    cluster(g,student,27,true);
    // Six reference points on a tilted orbit.
    g.save();g.translate(student[0],student[1]);g.rotate(-.72);
    ring(g,0,0,185,121,'#fdddbc54',1);
    for(let i=0;i<6;i++){
      const x=185*cos(i*tau/6), y=121*sin(i*tau/6);
      glow(g,x,y,26,'#ffc38a',.55);
      dot(g,x,y,8,stops(g.createRadialGradient(x-3,y-3,0,x,y,8),
        ['#fffef1','#ecb579','#794b36']));
    }
    g.restore();
  }
  function transfer(g,p){
    g.globalCompositeOperation='lighter';
    for(let i=0;i<3;i++){
      const [x,y,r,c]=teachers[i];
      glow(g,x,y,r*.93,c,.16+.09*cos(tau*(p*2-i/3)));
      for(let j=0;j<20;j++){
        const u=(p*(2+j%2)+j*.618+i*.27)%1;
        const t=mix(.08,.94,u), k=sin(Math.PI*u);
        const [xx,yy]=strand(i,j,t), tail=strand(i,j,t-.052);
        const path=Array.from({length:6},(_,n)=>strand(i,j,t-.052+n*.0104));
        shape(g,path,wash(g,...tail,xx,yy,alpha(c,0),alpha(c,k*.85)),1.9);
        glow(g,xx,yy,11,c,k*.61);dot(g,xx,yy,1.7,alpha('#ffeeda',k));
      }
    }
    glow(g,student[0],student[1],131,'#ffc883',.19+.1*sin(tau*p*3));
  }

  // Oblique shaded relief. Sample a continuous height field, then project the
  // slope normals, isolines, shadow and seven station footings in one space.
  const seed=random(2311),noise=new Float32Array(65536).map(()=>seed());
  function field(x,y) {
    const u=Math.floor(x),v=Math.floor(y),a=smooth(x-u),b=smooth(y-v);
    const i=u&255,j=(u+1)&255,k=(v&255)<<8,l=((v+1)&255)<<8;
    return mix(mix(noise[k+i],noise[k+j],a),mix(noise[l+i],noise[l+j],a),b);
  }
  function altitude(x,y) {
    let a=x/173+11,b=y/195+5;
    const bend=field(a*.75,b*.71);
    a+=bend; b+=bend*.64;
    let z=0,w=1;
    for(let i=0;i<7;i++){
      const q=1-abs(field(a,b)*2-1);z+=q*q*w;
      const h=a;
      a=1.73*h+1.14*b;b=1.73*b-1.14*h;w*=.49;
    }
    const dist=abs(x-524-96*sin(y*.007)-52*cos(y*.014)-164*(bend-.5));
    const valley=smooth(clamp((dist-7)/325));
    return Math.max(0,(.34+valley*1.12)*z*71+valley*14-24+Math.min(dist*.37,18));
  }
  const relays=[[488,425],...Array.from({length:6},(_,i)=>{
    const a=i*tau/6-.32; return [488+376*cos(a),425+296*sin(a)];
  })], emitter=[640,316];
  const project=([x,y])=>[x,y+59-.61*altitude(x,y)];
  function terrain(g){
    const n=Math.min(900,Math.max(550,g.canvas.width)),s=n/1000,m=Math.round(n*.8);
    const im=g.createImageData(n,m),pix=im.data;
    const z=new Float32Array(n*(m+Math.ceil(s*170)));
    const offset=Math.floor(s*72),rows=z.length/n;
    // Keep the fractal survey grid independent of the display's pixel ratio.
    // Reconstruct normals and contour lines at full resolution.
    const step=3,cols=Math.ceil(n/step)+1;
    let lo=new Float32Array(cols),hi=new Float32Array(cols);
    for(let y=0,k=0;y<rows;y++){
      if(y%step===0){
        const next=lo;lo=hi;hi=next;
        for(let i=0;i<cols;i++){
          if(y===0)lo[i]=altitude(i*step/s,-offset/s);
          hi[i]=altitude(i*step/s,(y+step-offset)/s);
        }
      }
      const v=(y%step)/step;
      for(let x=0;x<n;x++,k++){
        const j=(x/step)|0,u=(x%step)/step;
        z[k]=mix(mix(lo[j],lo[j+1],u),mix(hi[j],hi[j+1],u),v);
      }
    }
    const palette=[[43,103,112],[69,111,96],[114,141,104],[168,158,110],
      [196,168,123],[214,189,151],[228,211,184],[242,235,216]];
    const rnd=random(676);
    for(let x=0;x<n;x++){
      let prev=-1,shadow=0;
      for(let y=1;y<rows-1;y++){
        const k=y*n+x,h=z[k];
        const row=Math.min(m-1,Math.round(y-offset+(59-.61*h)*s));
        const dx=(z[x===n-1?k:k+1]-z[x?k-1:k])*s*.5,dy=(z[k+n]-z[k-n])*s*.5;
        shadow=Math.max(h,shadow-1.41/s);
        const l=(.95+dx*.85+dy*.37)/sqrt(1+dx*dx+dy*dy);
        const light=.59+.57*l-clamp((shadow-h)*.087)*.24;
        const index=h===0?0:1+Math.min(5.99,h/22),j=Math.floor(index),t=index-j;
        const level=abs(h/13-Math.round(h/13)), line=h>0?clamp(1-level*21)*.36:0;
        const haze=clamp(.29-row/(3*m));
        let r=0,b=0,d=0;
        for(let ch=0;ch<3;ch++){
          const shaded=mix(palette[j][ch],palette[j+1][ch],t)*(h===0?.94:light);
          const v=mix(mix(shaded,238,line),217,haze);
          if(!ch)r=v;else if(ch===1)d=v;else b=v;
        }
        for(let q=Math.max(0,Math.min(prev+1,row));q<=row;q++){
          const i=(q*n+x)*4,grain=rnd()*10-5;
          pix[i]=r+grain;pix[i+1]=d+grain;pix[i+2]=b+grain;pix[i+3]=255;
        }
        prev=row;
      }
    }
    const tile=document.createElement('canvas');tile.width=n;tile.height=m;
    tile.getContext('2d').putImageData(im,0,0);
    g.drawImage(tile,0,0,1000,800);
    g.fillStyle=wash(g,0,0,0,800,'#0b2c3a1a','#16313236','#12273269');
    g.fillRect(0,0,1000,800);
    for(const pt of relays){
      const [x,y]=project(pt);
      glow(g,x+10,y+5,44,'#112225',.69,.35);
      shape(g,[[x-10,y+4],[x+7,y-2],[x+49,y+19]],'#17282272');
      dot(g,x,y,15,'#293337',6);dot(g,x,y-3,15,'#f3e5bd',6);
      for(const sign of [-1,1]){
        const a=[x+sign*10,y-2],b=[x,y-54];
        shape(g,[a,b],sign>0?'#25303b':'#fff1c8',4.2);
        for(let j=0;j<3;j++){
          shape(g,[[x+sign*(10-2*j),y-3-j*11],[x-sign*(7-2*j),y-14-j*11]],'#e3ca9d',1.6);
        }
      }
      shape(g,[[x,y-32],[x,y-62]],'#353d44',5);
      for(let k=0;k<3;k++)shape(g,[[x,y-34-10*k],[x,y-39-10*k]],'#ffe3a1',4);
      dot(g,x,y-51,10,'#282d31',4);dot(g,x,y-54,10,'#e5d8ba',3.5);
      dot(g,x,y-61,5,'#fff7ce');
    }
  }
  function bearings(g,p){
    const [tx,ty]=project(emitter),amber='#ffb552';
    relays.forEach((pt,i)=>{
      const [x,y]=project(pt),v=(2*p+.34*i)%1;
      ring(g,x,y,15+v*66,9+v*32,alpha('#d9f9f7',.61*(1-v)),1.9);
      glow(g,x,y-61,22,'#adefff',.85-.24*cos(tau*v));
      dot(g,x,y-61,3.6,'#f2ffff');
    });
    for(const [j,id] of [1,5,3].entries()){
      const [a,b]=project(relays[id]),y=b-61,dx=tx-a,dy=ty-y;
      const t=(p*2+j*.33)%1,r=.034;
      shape(g,[[a,y],[tx+dx*.18+dy*r,ty+dy*.18-dx*r],[tx+dx*.18-dy*r,ty+dy*.18+dx*r]],
        wash(g,a,y,tx,ty,'#ffe9b811',alpha(amber,.25+.2*sin(tau*t))));
      shape(g,[[a,y],[tx,ty]],'#fff5beaa',1.7);
      const u=mix(.05,1,t),x=a+dx*u,yy=y+dy*u;
      shape(g,[[a,y],[x,yy]],wash(g,a,y,x,yy,'#fff1c200','#fff1c200','#fff8d5f0'),2.7);
      glow(g,x,yy,12,'#ffcb76',sin(Math.PI*t));
    }
    for(let i=0;i<3;i++){
      const u=(p*2+i/3)%1;
      ring(g,tx,ty,10+u*81,5+u*40,alpha('#ffdb89',.95*(1-u)),3);
    }
    glow(g,tx,ty,61,'#ff7428',.94);dot(g,tx,ty,10,'#ec5116');dot(g,tx,ty,5,'#fffbd8');
  }

  // Oblique diffraction grating, viewed through a clear supporting plate.
  const origin=[496,460], cyan='#70efff';
  function prism(g){
    base(g,'#0c1226','#152347','#031120','#111629');
    glow(g,340,113,560,'#364f9b',.63);glow(g,940,619,560,'#864886',.51);
    dust(g,445,'#99cffb');
    const map=(x,y,z=0)=>[496+46*x-31*y,491+13*x+19*y-z];
    const corners=[[-8,-7], [8,-7],[8,7],[-8,7]];
    const face=z=>corners.map(([x,y])=>map(x,y,z));
    for(const [j,k] of [[1,2],[2,3]]){
      const a=face(0)[j], b=face(0)[k];
      shape(g,[a,b,face(-42)[k],face(-42)[j]],
        wash(g,...a,...b,'#7d8ed9','#213875','#355694','#2d3964','#99e7ff'));
      for(const t of [2,9,36,41])shape(g,[face(-t)[j],face(-t)[k]],'#a3e6ff9c',1.2);
    }
    shape(g,face(0),wash(g,0,346,750,710,'#7699c8','#28417f','#90cce3','#364790','#997cab'));
    shape(g,[...face(0),face(0)[0]],'#cff6ff',2.8);
    // Grounded contact shadows, angled metallic faces and small top chamfers.
    const cells=[];
    for(let x=-7.5;x<8;x++)for(let y=-6.5;y<7;y++){
      const [a,b]=map(x,y);cells.push([a,b,x,y]);
      shape(g,[[a-19,b-1],[a+7,b-13],[a+40,b-3],[a+11,b+13]],'#0a194869');
    }
    cells.sort((a,b)=>a[1]-b[1]);
    for(const [a,b,x,y] of cells){
      const pt=(u,v,h)=>map(x+u,y+v,h),q=.349;
      const cap=h=>[pt(-q,-q,h),pt(q,-q,h),pt(q,q,h),pt(-q,q,h)];
      const hi=cap(32),lo=cap(0),sheen=.5+.5*cos(a*.014+b*.02);
      shape(g,[hi[1],hi[2],lo[2],lo[1]],wash(g,a,b-32,a+4,b,'#4090af','#193d74','#071736'));
      shape(g,[hi[2],hi[3],lo[3],lo[2]],wash(g,a-19,b,a,b-33,'#111736','#292758','#60588a'));
      shape(g,[hi[2],lo[2]],'#86bed28a',1.6);
      shape(g,hi,wash(g,a-20,b-39,a+19,b-23,'#94dcf5',sheen>.53?'#70b6cf':'#8a91c6','#29427a'));
      shape(g,[hi[3],hi[0],hi[1]],alpha('#eafaff',.3+.68*sheen),1.85);
      shape(g,[hi[1],hi[2],hi[3]],'#4e70b8',1.45);
      shape(g,[pt(-.16,-.16,32),pt(.16,-.16,32),pt(.16,.16,32),pt(-.16,.16,32)],'#192f5e');
      shape(g,[pt(-.16,.16,32),pt(.16,.16,32),pt(.16,-.16,32)],'#bbf9ffb5',1.2);
    }
    glow(g,497,450,330,cyan,.39,.58);
    glow(g,670,790,410,'#1645aa',.32,.73);
  }
  // A synthetic mask on a single repeating optical cell. Start with defects,
  // anneal them, and increase the intensity of the outgoing orders.
  const patternSeeds=random(153);
  const perturbations=Array.from({length:12*12},()=>patternSeeds());
  const waferTiles=[];
  function printMask(g,p){
    const sigma=smooth(clamp((.5-.5*cos(tau*p)-.25)/.71));
    const level=Math.round(19*sigma);
    if(!level)return sigma;
    if(!waferTiles[level]){
      const tile=document.createElement('canvas');tile.width=tile.height=36;
      const c=tile.getContext('2d');
      c.fillStyle='#192f5e';c.fillRect(0,0,36,36);
      for(let y=0;y<12;y++)for(let x=0;x<12;x++){
        const r=Math.max(abs(x-5.5),abs(y-5.5));
        if((r>2.5)!==(perturbations[12*y+x]<.48*level/19)){
          c.fillStyle=(x+y)%3?'#83bada':'#9ed0e6';c.fillRect(3*x,3*y,3,3);
        }
      }
      waferTiles[level]=tile;
    }
    g.save();
    g.translate(496,459);g.transform(46,13,-31,19,0,0);
    g.globalAlpha=.9*smooth(clamp(level/4));
    for(let y=-6.5;y<7;y++)for(let x=-7.5;x<8;x++){
      g.drawImage(waferTiles[level],x-.34,y-.34,.68,.68)
    }
    g.restore();
    return sigma;
  }
  function diffraction(g,p){
    const noisePower=printMask(g,p);
    g.globalAlpha=1-.88*noisePower;
    g.globalCompositeOperation='lighter';
    for(const [dx,dy,strength,sign] of [[117,488,.76,-1],[-552,-476,.57,1],[-117,-488,.32,1],[335,-500,.68,1]]){
      const len=Math.hypot(dx,dy);
      g.save();g.translate(...origin);g.rotate(Math.atan2(dy,dx));
      const flow=(3*p)%1;
      for(const [radius,opacity] of [[82,.14],[42,.24],[17,.41],[6,.74]]){
        g.fillStyle=wash(g,0,-radius,0,radius,'#2aa9ff00',alpha('#36ccff',strength*opacity*.32),
          alpha('#a6faff',strength*opacity),alpha('#36ccff',strength*opacity*.32),'#2aa9ff00');
        g.fillRect(0,-radius,len,2*radius);
      }
      for(let i=0;i<14;i++){
        const s=(i+(sign===1?flow:1-flow))/14, x=len*s;
        const w=13+4*sin(s*tau);
        shape(g,[[x,-w],[x+2,0],[x,w]],wash(g,0,-w,0,w,'#76f3ff00',
          alpha('#b5faff',sin(Math.PI*s)*.48*strength),'#76f3ff00'),2.3);
      }
      const rng=random(584+dx);
      for(let i=0;i<48;i++){
        const s=(rng()+sign*p+1)%1, y=(rng()-.5)*98;
        dot(g,s*len,y,rng()*1.74+.28,alpha('#d5f8ff',strength*sin(Math.PI*s)));
      }
      g.restore();
    }
    for(let j=0;j<3;j++){
      const s=(p*2+j/3)%1;
      ring(g,...origin,30+146*s,14+58*s,alpha(cyan,.44*(1-s)),1.4);
    }
    glow(g,...origin,179,cyan,.65+.09*sin(tau*2*p),.58);
    glow(g,...origin,76,'#e2ffff',.97,.44);
    glow(g,...origin,243,'#d0faff',.73,.032);
  }

  const painters={distill:[neural,transfer],model:[terrain,bearings],meta:[prism,diffraction]};
  const cache=new Map();
  window.paintSpecimen=function(id,g,w,h,phase=0){
    const pair=painters[id];
    if(!pair||!(w>0&&h>0))return;
    const width=Math.min(1250,Math.max(600,Math.ceil(w/50)*50));
    let layer=cache.get(id);
    if(!layer||layer.width!==width){
      layer=document.createElement('canvas');layer.width=width;layer.height=width*.8;
      const brush=layer.getContext('2d',{alpha:false});
      brush.scale(width/1000,width/1000);brush.lineJoin=brush.lineCap='round';
      pair[0](brush);cache.set(id,layer);
    }
    g.save();g.drawImage(layer,0,0,w,h);g.scale(w/1000,h/800);
    g.lineJoin=g.lineCap='round';pair[1](g,phase);g.restore();
  };
})();
