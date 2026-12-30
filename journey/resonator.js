/* Geometry of the two patterned faces in the HFSS model. The separate
   three-layer view follows Zeng et al., AP-S 2026, Fig. 2 and Section III-B. */
(() => {
  'use strict';
  const resonances = [5.2263,5.1300,5.0613,4.9650,4.8550,4.7862,4.7450,4.6212];
  const ink='#20313b', mute='#566874', copper='#a45122', sea='#126979', port='#b63d52';
  const gold=['#823d1b','#f1b672','#c77431','#ffe1a4','#b6632d'];
  const teal=['#13415c','#67bfc4','#227d8a','#8fd2d1','#155568'];
  const steel=['#384759','#92a7bb','#61738a','#b8cada','#46596f'];
  // Single closed outlines preserve the open ends of both strip pairs.
  const split = (side=30, tail=23.5, gap=.37) => {
    const a=side/2,b=a-1,g=gap/2;
    return [[g,b-tail],[g,a],[a,a],[a,-a],[-a,-a],[-a,a],[-g,a],[-g,b-tail],
      [-g-1,b-tail],[-g-1,b],[-b,b],[-b,-b],[b,-b],[b,b],[g+1,b],[g+1,b-tail]];
  };
  const loop = [[.75,-15.8],[1.75,-15.8],[1.75,-5.3],[6.3,-5.3],[6.3,7.3],
    [-6.3,7.3],[-6.3,-5.3],[-1.75,-5.3],[-1.75,-15.8],[-.75,-15.8],
    [-.75,-4.3],[-5.3,-4.3],[-5.3,6.3],[5.3,6.3],[5.3,-4.3],[.75,-4.3]];
  const feed=[[-.75,-15.8],[.75,-15.8],[.75,-15.2],[-.75,-15.2]];
  const rect = a => [[-a,a],[a,a],[a,-a],[-a,-a]];
  function view(canvas){
    const c=canvas.getContext('2d');
    const path=(points,fill,edge,width=1)=>{
      c.beginPath();
      points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      if(fill){c.closePath();c.fillStyle=fill;c.fill()}
      if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
    };
    const line=(a,b,clr,w=2)=>path([a,b],null,clr,w);
    const dot=([x,y],r,clr)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=clr;c.fill()};
    const text=(s,x,y,size,color=ink,weight=500,align='left')=>{
      c.font=weight+' '+size+'px InterTight,Arial,"Microsoft YaHei",sans-serif';
      c.fillStyle=color;c.textBaseline='middle';c.textAlign=align;c.fillText(s,x,y)
    };
    const gradient=(x,y,X,Y,stops)=>{
      const g=c.createLinearGradient(x,y,X,Y);
      stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
    };
    function camera(cx,cy,scale,angle,tilt){
      const ca=Math.cos(angle),sa=Math.sin(angle),k=Math.sqrt(1-tilt*tilt);
      const p=(x,y,z)=>[cx+scale*(x*ca+y*sa),cy+scale*((x*sa-y*ca)*tilt-z*k)];
      const plane=(outline,z)=>outline.map(([x,y])=>p(x,y,z));
      function trace(shape,z,palette){
        const points=plane(shape,z);
        const metal=gradient(cx-19*scale,cy+9*scale,cx+18*scale,cy-11*scale,palette);
        c.save();c.shadowBlur=7;c.shadowColor='#1b345335';c.shadowOffsetY=5;
        path(plane(shape,z-.21),palette[0],palette[0],2.5);c.restore();
        path(points,metal,palette[0],1.6);
        for(let i=0;i<points.length;i++){
          const a=points[i],b=points[(i+1)%points.length];
          if(a[0]<b[0])line(a,b,'#ffffff9a',1.7);
        }
      }
      function substrate(z,t,opacity=1){
        const a=plane(rect(20),z),b=plane(rect(20),z-t);
        c.save();c.globalAlpha=opacity;
        c.save();c.shadowColor='#1b344323';c.shadowBlur=28;c.shadowOffsetY=16;
        path(b,'#d5eaed55');c.restore();
        for(const i of [1,2])path([a[i],b[i],b[i+1],a[i+1]],i===1?'#6d929eab':'#97b4b8ab','#668e967d',1.5);
        path(a,gradient(...a[0],...a[2],['#d2eaee99','#fcffff78','#c9e2e688','#e8f5f8a8']),'#7d9da9',2);
        for(let j=-15;j<20;j+=5){
          line(p(j,20,z),p(j,-20,z),'#48758924',1.2);
          line(p(-20,j,z),p(20,j,z),'#48758924',1.2);
        }
        c.restore();
      }
      const guides=(points,z0,z1)=>{
        c.setLineDash([6,8]);
        points.forEach(([x,y])=>line(p(x,y,z0),p(x,y,z1),'#70889483',1.8));
        c.setLineDash([]);
      };
      return {p,trace,substrate,guides,plane};
    }
    function reset(){
      c.fillStyle='#fff';c.fillRect(0,0,1200,800);c.lineJoin='round';c.lineCap='round';
    }
    function board(t,en){
      reset();
      const {p,trace,substrate,guides,plane}=camera(390,385,13.4,.43+.32*t,.69-.16*t);
      const z=.5+13.5*t;
      guides(rect(15),.5,z);
      trace(loop,-z,teal);
      path(plane(feed,-z+.1),'#ee5061',port,2.3);
      substrate(.5,1);
      trace(split(),z,gold);
      const callout=(target,y,title,spec,tone)=>{
        const [x0,y0]=target;
        path([target,[x0+20,y0],[790,y],[823,y]],null,'#fff',6);
        path([target,[x0+20,y0],[790,y],[823,y]],null,tone,2.1);
        dot(target,9,'#fff');dot(target,6,tone);
        text(title,843,y-6,38,tone,620);text(spec,843,y+42,33,mute);
      };
      callout(p(15,9,z),119,en?'Split ring':'开口谐振环',en?'0.37 mm gap':'间隙 0.37 mm',copper);
      callout(p(20,12,.5),319,en?'Substrate':'介质基板','F4BM220 · 1 mm',ink);
      callout(p(6.3,-3.6,-z),517,en?'Feed loop':'馈电环',en?'Back face':'位于基板背面',sea);
      callout(p(0,-15.5,-z),694,en?'Lumped port':'集总端口','50 Ω',port);
    }
    function displacement(t,en){
      reset();
      const ix=Math.round(t*7),d=ix-1;
      const {p,trace,substrate,guides}=camera(321,417,11.2,.67,.52);
      // Spatial separation is expanded for visibility. Only the upper SRR slides.
      const upper=split(19,14,.5).map(([x,y])=>[-x,-y+t*7-1]);
      guides(rect(9.5),-13,0);
      substrate(-13.2,.6,.68);trace(split(),-13,steel);
      substrate(-.2,.6,.65);trace(loop,0,teal);
      trace(upper,13,gold);
      const a=p(13,-11,13),b=p(13,18,13),marker=p(13,t*7-1,13);
      line(a,b,copper,3);
      path([b,[b[0]-24,b[1]+2],[b[0]-12,b[1]+21]],copper);
      dot(marker,13,'white');dot(marker,9,copper);text('y',b[0]+15,b[1]-17,35,copper,600);
      text(en?'Sliding ring':'滑动开口环',30,65,37,copper,630);
      text(en?'Fixed ring':'固定开口环',30,746,36,'#435367',600);
      text(en?'Displacement':'沿 y 轴位移',691,79,35,mute);
      text((d<0?'−1':d)+' mm',1151,76,52,copper,600,'right');
      line([691,131],[1151,131],'#d0dbdf');
      text(en?'Resonance':'谐振频率',691,188,35,mute);
      text(resonances[ix].toFixed(4)+' GHz',1151,250,65,ink,580,'right');
      const X=i=>762+i*54, Y=f=>350+(5.3-f)*415;
      for(const val of [5.3,5.1,4.9,4.7]){
        const y=Y(val);text(val.toFixed(1),739,y,31,mute,450,'right');
        line([762,y],[1140,y],'#dce4e4',2);
      }
      const pts=resonances.map((v,i)=>[X(i),Y(v)]);
      line([762,658],[1140,658],mute);
      const [x,y]=pts[ix];c.setLineDash([6,6]);line([x,658],[x,y],copper,2);c.setLineDash([]);
      path(pts,null,'#567180',3);
      pts.forEach((pt,i)=>{dot(pt,8,sea);text(i===0?'−1':i-1,pt[0],695,30,mute,500,'center')});
      dot([x,y],24,'#c9712930');dot([x,y],15,'#fff');dot([x,y],11,copper);
      text(en?'Displacement (mm)':'位移 (mm)',955,758,32,mute,450,'center');
    }
    return {board,displacement};
  }
  window.makeResonator=(canvas,mode)=>view(canvas)[mode];
})();
