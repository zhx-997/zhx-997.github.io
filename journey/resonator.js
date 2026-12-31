/* Y-displacement sweep after Zeng et al., AP-S 2026, Fig. 2 and Section III-B.
   The eight samples are reported simulations. The view uses drawing units
   and expanded layer spacing to show the motion of the upper ring. */
(() => {
  'use strict';
  const resonances = [5.2263,5.1300,5.0613,4.9650,4.8550,4.7862,4.7450,4.6212];
  const ink='#20313b', mute='#566874', copper='#a45122', sea='#126979';
  const gold=['#823d1b','#f1b672','#c77431','#ffe1a4','#b6632d'];
  const teal=['#13415c','#67bfc4','#227d8a','#8fd2d1','#155568'];
  const steel=['#384759','#92a7bb','#61738a','#b8cada','#46596f'];
  // Single closed outlines preserve the open ends of both strip pairs.
  const split = (side, tail, gap) => {
    const a=side/2,b=a-1,g=gap/2;
    return [[g,b-tail],[g,a],[a,a],[a,-a],[-a,-a],[-a,a],[-g,a],[-g,b-tail],
      [-g-1,b-tail],[-g-1,b],[-b,b],[-b,-b],[b,-b],[b,b],[g+1,b],[g+1,b-tail]];
  };
  const loop = [[.75,-15.8],[1.75,-15.8],[1.75,-5.3],[6.3,-5.3],[6.3,7.3],
    [-6.3,7.3],[-6.3,-5.3],[-1.75,-5.3],[-1.75,-15.8],[-.75,-15.8],
    [-.75,-4.3],[-5.3,-4.3],[-5.3,6.3],[5.3,6.3],[5.3,-4.3],[.75,-4.3]];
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
    const label=i=>i===0?'−1':String(i-1);
    function board(t,en){
      reset();
      const offset=7*t-1,ix=Math.round(7*t);
      const {p,trace,substrate,guides,plane}=camera(395,405,13.2,.77,.52);
      const top=split(19,14,.5).map(([x,y])=>[-x,-y]);
      const moving=top.map(([x,y])=>[x,y+offset]);
      const z=16;
      // The feed and lower resonator stay in place throughout the sweep.
      guides(rect(9.5),-z,0);
      substrate(-z-.2,.6,.74);trace(split(30,23.5,.5),-z,steel);
      substrate(-.2,.6,.65);trace(loop,0,teal);
      c.setLineDash([7,7]);path(plane([...top,top[0]],z),null,'#9c795481',2.7);c.setLineDash([]);
      trace(moving,z,gold);
      const a=p(13,-12,z),b=p(13,22,z),marker=p(13,offset,z);
      line(a,b,copper,3);
      path([b,[b[0]-26,b[1]+1],[b[0]-13,b[1]+21]],copper);
      dot(marker,14,'white');dot(marker,10,copper);text('y',b[0]+16,b[1]-13,40,copper,600);
      const callout=(target,y,title,tone)=>{
        const [x0,y0]=target;
        const leader=[target,[x0+28,y0],[788,y],[826,y]];
        path(leader,null,'#fff',7);path(leader,null,tone,2.5);
        dot(target,10,'#fff');dot(target,6.5,tone);
        text(title,849,y,42,tone,610);
      };
      callout(p(9,8+offset,z),96,en?'Sliding ring':'滑动开口环',copper);
      text('y = '+label(ix)+' mm',849,160,45,copper,540);
      callout(p(5.85,5.85,0),382,en?'Feed loop':'馈电环',sea);
      callout(p(14.5,13,-z),626,en?'Fixed ring':'固定开口环','#435367');
    }
    function displacement(t,en){
      reset();
      const ix=Math.round(7*t);
      text(en?'Displacement along y':'沿 y 轴位移',92,68,39,mute);
      text(label(ix)+' mm',92,152,70,copper,620);
      text(en?'Resonant frequency':'谐振频率',1110,68,39,mute,500,'right');
      text(resonances[ix].toFixed(4)+' GHz',1110,152,70,ink,610,'right');
      const X=i=>153+i*134,Y=f=>243+(5.3-f)*554,base=Y(4.6);
      for(let n=53;n>=46;n--){
        const y=Y(n/10);
        text((n/10).toFixed(1),130,y,33,mute,450,'right');
        line([153,y],[1091,y],n===46?mute:'#dce4e4',2);
      }
      const pts=resonances.map((v,i)=>[X(i),Y(v)]);
      const [x,y]=pts[ix];
      c.setLineDash([8,8]);path([[153,y],[x,y],[x,base]],null,copper,3);c.setLineDash([]);
      path(pts,null,'#47737e',4.5);
      pts.forEach((pt,i)=>{
        dot(pt,11,sea);
        text(label(i),pt[0],678,36,i===ix?copper:mute,i===ix?650:460,'center');
      });
      dot([x,y],29,'#c9712930');dot([x,y],18,'#fff');dot([x,y],14,copper);
      text(en?'Displacement (mm)':'位移 (mm)',622,753,36,mute,480,'center');
    }
    return {board,displacement};
  }
  window.makeResonator=(canvas,mode)=>view(canvas)[mode];
})();
