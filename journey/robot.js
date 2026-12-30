/* Digitised from trajectory_comparison.png and the 23 frames of the
   adaptive run. Only the adaptive run has recorded frame positions. */
window.makeRobot=(canvas,mode)=>{
  'use strict';
  const c=canvas.getContext('2d'),blue='#1557af',red='#bf442d',ink='#243341';
  const ref=[[5,5],[13,13],[21,13],[34,26],[34,42],[42,50],[43,50],[74,81],[81,81],[92,92]];
  const adaptive=[[5,5],[8.15,9.55],[13.58,12.26],[19.28,14],[26.07,18.64],[31.25,23.16],[34.37,27.32],[34.4,27.63],[34.17,29.59],[34.12,30.68],[33.68,32.85],[33.63,33.59],[33.74,36.25],[33.74,40.58],[33.82,41.02],[33.95,41.24],[39.92,47.39],[44.49,51.48],[53.15,60.31],[65.16,71.85],[69.98,77.41],[75.52,80.19],[83.59,85.1],[86.44,87.62],[88.08,88.76],[89.18,89.22],[89.96,89.99]];
  const fixed=[[5,5],[9.16,9.06],[10,9.78],[15.18,12.57],[22.16,14.59],[27.7,19.61],[32.24,24.77],[32.46,25.24],[33.6,29.47],[34.19,34.94],[35.59,41.85],[39.36,47.44],[39.9,48.11],[47.77,55.13],[52.64,59.95],[59.51,66.94],[70.23,77.17],[75.34,80.2],[82.52,84.1],[86.02,86.48],[88.41,88.43],[90.07,90.06]];
  const frames=[[5,5],[8.1,9.56],[13.46,12.16],[19.14,13.95],[26.12,18.66],[31.32,23.2],[34.4,27.26],[33.75,33.27],[33.75,41.06],[39.76,47.23],[44.63,51.61],[51.61,58.75],[57.94,64.92],[65.08,71.9],[69.95,77.42],[75.31,80.02],[83.59,85.05],[86.35,87.65],[87.97,88.79],[89.11,89.11],[89.27,89.27],[89.6,89.6],[89.92,89.92]];
  const walls=[[0,0,100,2],[0,98,100,2],[0,0,2,100],[98,0,2,100],[40,2,2,43],[40,55,2,43],[65,55,10,10],[20,25,10,10]];
  const split=pts=>{
    const len=[0];
    for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
    return t=>{
      let d=t*len[len.length-1],i=1;
      while(i<len.length-1&&len[i]<d)i++;
      const f=(d-len[i-1])/(len[i]-len[i-1]);
      return [...pts.slice(0,i),pts[i-1].map((x,j)=>x+f*(pts[i][j]-x))];
    }
  };
  const moveA=split(adaptive),moveB=split(fixed);
  function txt(s,x,y,size,weight=500,color=ink){
    c.font=weight+' '+size+'px InterTight,Arial,"Microsoft YaHei",sans-serif';c.fillStyle=color;c.fillText(s,x,y)
  }
  function line(pts,color,w,dash=[]){
    c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.strokeStyle=color;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([])
  }
  function fill(pts,color){
    c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill()
  }
  function dot([x,y],color,r){
    c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.stroke()
  }
  function star([x,y]){
    fill(Array.from({length:10},(_,i)=>{
      const ang=i*Math.PI/5-Math.PI/2,r=i%2?9:21;
      return [x+r*Math.cos(ang),y+r*Math.sin(ang)]
    }),ink)
  }
  function compare(t,en){
    const a=moveA(t),b=moveB(t);
    function map(X,Y,W,H,x0,y0,k,zoom){
      c.save();c.beginPath();c.rect(X,Y,W,H);c.clip();
      const xy=([x,y])=>[X+(x-x0)*k,Y+H-(y-y0)*k];
      for(let i=0;i<100;i+=zoom?5:20){
        line([[i,0],[i,100]].map(xy),'#e4e6e5',2);line([[0,i],[100,i]].map(xy),'#e4e6e5',2)
      }
      c.fillStyle=ink;for(const [x,y,w,h] of walls)c.fillRect(...xy([x-.5,y+h-.5]),w*k,h*k);
      line(ref.map(xy),'#555d60',zoom?4:3.5,[12,10]);
      c.globalAlpha=.28;line(adaptive.map(xy),blue,9);line(fixed.map(xy),red,5);c.globalAlpha=1;
      line(a.map(xy),blue,zoom?10:9);line(b.map(xy),red,zoom?7:5.5);
      if(t>0&&t<1){dot(xy(a[a.length-1]),blue,12);dot(xy(b[b.length-1]),red,8)}
      if(!zoom){
        dot(xy([5,5]),'#328565',14);star(xy([92,92]));
        c.strokeStyle='#687274';c.lineWidth=2.5;c.setLineDash([7,6]);c.strokeRect(...xy([23,48]),23*k,21*k);
      }
      c.restore()
    }
    map(20,20,760,760,-.5,-.5,7.6,false);
    txt(en?'Trajectories':'轨迹对比',824,70,43,600);
    for(const [i,name] of (en?['A* global path','Adaptive TEB','Fixed TEB']:['A* 全局路径','自适应权重 TEB','固定权重 TEB']).entries()){
      const y=131+i*58;line([[824,y],[887,y]],[ink,blue,red][i],[4,10,7][i],i?[]:[12,9]);txt(name,909,y+12,34)
    }
    line([[824,303],[1170,303]],'#cbcecb',2);
    txt(en?'Narrow passage':'窄通道入口',824,377,37,600);
    map(824,409,345,315,23,27,15,true);c.strokeStyle='#a1a7a6';c.lineWidth=2;c.strokeRect(824,409,345,315);
    txt(en?'Path progress':'路径进度',824,774,32,400,'#505c60');txt(Math.round(100*t)+'%',1070,774,32,550,blue);
  }
  function replay(t,en){
    // Linear tween between recorded positions, no extra motion at the goal.
    const f=t*22,i=Math.min(21,Math.floor(f)),j=f-i;
    const loc=frames[i].map((v,k)=>v+(frames[i+1][k]-v)*j);
    const obs=80-.6*Math.min(f+1,22);
    const at=([x,y],z=0)=>[600+6.9*(x-49.5)+4.2*(y-49.5),420+2.36*(x-49.5)-3.88*(y-49.5)-z];
    function block(x,y,w,h,H,color){
      const base=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
      const a=base.map(q=>at(q)),b=base.map(q=>at(q,H));
      fill([a[0],a[1],b[1],b[0]],'#738691');fill([a[1],a[2],b[2],b[1]],'#536875');
      fill(b,color);line([...b,b[0]],'#718896',1.5);
    }
    block(-.5,-.5,100,100,0,'#f2f7f9');
    for(let k=10;k<100;k+=10){
      line([at([k,0]),at([k,99])],'#d1dfe5',1.5);
      line([at([0,k]),at([99,k])],'#d1dfe5',1.5)
    }
    walls.forEach(([x,y,w,h],n)=>block(x-.5,y-.5,w,h,n<4?9:28,n<4?'#bbccd5':'#8ca5b3'));
    line(adaptive.map(q=>at(q)),'#a4c4e3',5,[10,10]);
    line([...frames.slice(0,i+1),loc].map(q=>at(q)),blue,8);
    dot(at([5,5]),'#328565',10);star(at([92,92]));
    line([at([79.4,79.4]),at([66.8,66.8])],red,3.5,[9,8]);
    function marker(q,col,offset){
      const [x,y]=at(q);
      c.save();c.shadowColor='#24334144';c.shadowBlur=14;c.shadowOffsetY=4;
      dot([x,y],col,8);c.restore();
      const pin=[x+offset,y+Math.sign(offset)*61];
      line([[x,y],pin],col,3);
      dot(pin,col,20);dot(pin,'#fff',6)
    }
    marker([obs,obs],red,21);marker(loc,blue,-21);
    dot([49,57],blue,13);txt(en?'Robot':'机器人',76,69,36,570);
    dot([300,57],red,13);txt(en?'Moving obstacle':'移动障碍物',327,69,36,570);
    star([741,57]);txt(en?'Goal':'目标',777,69,36);
    txt(String(Math.round(f)+1).padStart(2,'0')+' / 23',1008,69,41,550,ink);
    for(let n=0;n<23;n++)line([[53+48*n,767],[89+48*n,767]],n<=Math.round(f)?blue:'#d3dfe3',6)
  }
  return (progress,en)=>{
    c.save();c.fillStyle='white';c.fillRect(0,0,1200,800);c.lineJoin='round';c.lineCap='round';c.textAlign='left';
    (mode==='compare'?compare:replay)(progress,en);c.restore();
  };
};
