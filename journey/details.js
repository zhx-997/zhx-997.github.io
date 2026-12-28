'use strict';
(()=>{
 const ink='#101b28',white='#eff6ff',cyan='#6ddbc8',blue='#8fb8ff',amber='#ffb574',dim='#a9bace',panel='#192a3b';
 const sat=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=sat(x);return x*x*(3-2*x)};
 function area(g,x,y,w,h,r,color,stroke){
  g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=color;g.fill();
  if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}
 }
 function write(g,x,y,label,size,color=white,bold=500,align='left',max=800){
  g.textAlign=align;g.textBaseline='middle';
  g.font=bold+' '+size+'px InterTight, "Segoe UI", "Microsoft YaHei", sans-serif';
  g.fillStyle=color;g.fillText(label,x,y,max)
 }
 function wire(g,x,y,X,Y,t,color,on){
  const mid=(x+X)/2;
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(mid,y,mid,Y,X,Y);
  g.strokeStyle=on?color:'#354b60';g.lineWidth=on?2.3:1.6;g.stroke();
  if(!on)return;
  const u=t%1,v=1-u,pos=x*v**3+3*mid*u*v+X*u**3;
  g.fillStyle='#fbffff';g.beginPath();g.arc(pos,y+(Y-y)*smooth(u),4.7,0,Math.PI*2);g.fill()
 }
 const vectors=[[.92,.35,.71,.19,.56,.31],[.85,.49,.61,.14,.53,.27],[.41,.73,.15,.84,.45,.91]].map(v=>{
  const r=v.map(x=>x-v.reduce((a,b)=>a+b)/v.length),norm=Math.hypot(...r);return r.map(x=>x/norm)
 });
 const avg=q=>vectors[0].map((_,i)=>q.reduce((a,b,j)=>a+b*vectors[j][i],0)/q.reduce((a,b)=>a+b));
 const common=avg([1,1,1]),branch=q=>avg(q).map((x,i)=>Math.max(0,x-common[i]));
 const heads=[common,branch([.9,.8,.1]),branch([.1,.2,.9])];
 function bars(g,x,y,values,f,col){
  values.forEach((v,i)=>{
   const n=v*40*smooth(f*1.45-.09*i);
   area(g,x+25*i,y-25,18,50,3,'#0b1724');
   area(g,x+25*i,y-Math.max(n,0),18,Math.max(.5,Math.abs(n)),2,n>0?col:'#748caf')
  })
 }
 window.projectFilms.distill={duration:17,draw(g,t,english){
  const tr=(zh,en)=>english?en:zh,step=t<4?0:t<8?1:t<12?2:3;
  const heading=tr(['同一张图，三位教师','对齐六张参照图','共同特征和组间差异','推理时，只保留学生'],['One input, three teachers','Six shared references','Shared and group-specific features','Student-only inference']);
  const explanation=tr(['三种网络分别提取输入图像的特征。','每位教师给出六个相似度，经中心化和归一化后对齐。','共享分支拟合均值，另外两个分支学习各组的正偏差。','部署 MobileNetV3-Large 和二分类头，移除教师与投影分支。'],['Each network extracts features from the same input.','Center and normalize each vector of six cosine similarities.','One head learns the mean. Two learn positive group deviations.','Deploy MobileNetV3-Large and the binary classification head.']);
  const f=smooth((t-12)/.83)*(1-smooth((t-16.4)/.6));
  area(g,0,0,800,600,0,ink);write(g,34,41,'DERMTRIAGE     /     '+tr('流程示意','DEMO'),20,cyan,600);
  write(g,765,41,'0'+(step+1)+'   /   04',20,dim,500,'right');write(g,33,95,heading[step],34,white,600,'left',740);
  g.save();g.globalAlpha=1-f;g.translate(0,-f*18);
  const rows=[197,320,443],names=['ConvNeXt-S','ConvNeXt-T','PanDerm'],colors=[cyan,blue,amber];
  const labels=tr(['共享均值','分组 1','分组 2'],['Mean','Group 1','Group 2']);
  rows.forEach((y,i)=>{
   wire(g,102,320,151,y,t*.66+.11*i,colors[i],step===0);
   rows.forEach((Y,j)=>wire(g,346,y,446,Y,t*.57+i*.11+j*.33,colors[j],step===2&&j===Math.min(2,Math.floor((t-8)*.75))));
   wire(g,642,y,695,320,t*.9+.31*i,colors[i],step===2&&t>9.4);
  });
  area(g,24,270,79,100,9,panel,'#486079');write(g,63,319,tr('输入','Input'),21,white,500,'center');
  rows.forEach((y,i)=>{
   area(g,151,y-53,195,106,9,panel,step<2?colors[i]:'#354a5c');
   write(g,174,y-28,names[i],21,white,550);bars(g,175,y+12,vectors[i],(t-2.25-i*.52)/1.9,colors[i]);
   area(g,446,y-53,196,106,9,panel,step===2?colors[i]:'#354a5c');
   write(g,469,y-28,labels[i],21,colors[i],550);bars(g,470,y+12,heads[i],(t-8-i*1.1)/1.13,colors[i]);
  });
  area(g,695,270,87,100,10,'#25473f',cyan);write(g,738,320,tr('学生','Student'),20,white,600,'center',80);
  g.restore();
  if(f){
   g.save();g.globalAlpha=f;
   const nodes=[[32,130,tr('输入','Input')],[228,333,'MobileNetV3-Large'],[628,140,tr('二分类','2 classes')]];
   wire(g,162,314,228,314,t*.78,cyan,true);wire(g,561,314,628,314,t*.78+.43,amber,true);
   nodes.forEach(([x,w,label],i)=>{area(g,x,261,w,106,10,panel,[blue,cyan,amber][i]);write(g,x+w/2,314,label,25,white,550,'center',w-18)});
   write(g,395,415,tr('4,204,594 个参数','4,204,594 parameters'),23,cyan,500,'center');g.restore()
  }
  area(g,32,529,736,1,0,'#3a4a5d');write(g,33,564,explanation[step],22,white,450,'left',734)
 }};
 // Demonstrate the desktop notification and conversation UI with scripted sample messages only.
 const preview=new Image();preview.onload=()=>window.filmPlayer.refresh();preview.src='figures/pet.webp';
 window.projectFilms.pet={duration:17,draw(g,t,english){
  const tr=(zh,en)=>english?en:zh, wine='#793d5e',fg='#382e3b';
  const topic=tr('老师，记得把刚才的波形存下来。','Remember to save the waveform.');
  const ask=tr('要留哪一段？','Which part should I keep?');
  const reply=tr('分支跳转前后各留几拍，','Keep a few cycles around the branch.');
  const extra=tr('这样能看到取指地址怎么变。','That shows the change in fetch address.');
  const f=smooth((t-5.05)/.75)*(1-smooth((t-16.3)/.7));
  const grad=g.createLinearGradient(0,0,800,600);grad.addColorStop(0,'#dceaf6');grad.addColorStop(1,'#f4e5ef');area(g,0,0,800,600,0,grad);
  g.save();g.globalAlpha=1-f;
  write(g,35,44,tr('桌面  /  主动提醒','DESKTOP  /  NOTIFICATION'),22,'#474361',650);write(g,763,44,tr('演示','DEMO'),20,'#62576e',500,'right');
  area(g,35,97,505,359,13,'#203045');
  write(g,63,132,'CPU117    /    '+tr('仿真波形示例','WAVEFORM DEMO'),20,'#d9e9ff');
  for(let j=0;j<4;j++){
   const y=203+j*60;
   write(g,59,y,['clk','branch','flush','valid'][j],19,dim,500);
   g.beginPath();
   for(let i=0;i<19;i++){
    const x=152+i*19, v=[i%2,+(i===6||i===7),+(i===8||i===9),+(i<8||i>11)][j];
    g.lineTo(x,y+14-28*v);g.lineTo(x+19,y+14-28*v)
   }
   g.strokeStyle=[blue,cyan,amber,cyan][j];g.lineWidth=2;g.stroke()
  }
  if(preview.naturalWidth){
   const k=Math.min(290/preview.naturalWidth,322/preview.naturalHeight);
   g.drawImage(preview,633-preview.naturalWidth*k/2,559-preview.naturalHeight*k,preview.naturalWidth*k,preview.naturalHeight*k)
  }
  const opacity=smooth((t-.28)/.45);
  g.globalAlpha*=opacity;g.translate(0,12*(1-opacity));g.shadowColor='#42204324';g.shadowBlur=22;
  area(g,259,88,506,127,19,'#fffbfe');g.shadowBlur=0;
  write(g,284,122,tr('桃信  ·  工作提醒','MomoTalk  ·  Work'),21,wine,650);
  write(g,284,172,topic,25,fg,500,'left',459);
  if(t>3.6){const u=smooth((t-3.6)/1.49);g.translate(625+82*(1-u),179+122*(1-u));g.beginPath();g.moveTo(0,0);g.lineTo(4,29);g.lineTo(12,21);g.lineTo(21,33);g.lineTo(27,29);g.lineTo(18,16);g.lineTo(28,14);g.closePath();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.fillStyle=ink;g.fill()}
  g.restore();
  if(f){
   g.save();g.globalAlpha=f;g.translate(0,32*(1-f));area(g,24,21,752,558,16,'#fff9fc','#d4a9bf');
   write(g,53,66,tr('桃信 · Codex','MomoTalk · Codex'),30,wine,680);write(g,741,67,tr('对话示例','SAMPLE CHAT'),20,'#875772',550,'right');
   function bubble(y,lines,outbound,show){
    if(!show)return;g.save();g.globalAlpha*=show;g.translate(0,10*(1-show));
    g.font='500 25px "Segoe UI","Microsoft YaHei",sans-serif';
    const width=Math.min(647,Math.max(...lines.map(s=>g.measureText(s).width))+49),x=outbound?745-width:51;
    area(g,x,y,width,lines.length*36+34,16,outbound?'#e3eefb':'#f4e6ef');
    lines.forEach((s,i)=>write(g,x+23,y+35+36*i,s,25,fg,500,'left',width-45));g.restore()
   }
   bubble(119,[topic],false,1);bubble(213,[ask],true,smooth((t-8.2)/.27));
   if(t>8.48&&t<10.26){area(g,51,305,107,55,15,'#f4e6ef');for(let i=0;i<3;i++){g.beginPath();g.arc(81+i*23,333-6*Math.sin(t*8-i*1.1),5,0,Math.PI*2);g.fillStyle=wine;g.fill()}}
   if(t>10.26){
    const n=sat((t-10.26)/3.1)*(reply.length+extra.length);
    bubble(305,[reply.slice(0,Math.ceil(n)),extra.slice(0,Math.max(0,Math.floor(n-reply.length)))],false,smooth((t-10.26)/.14))
   }
   area(g,51,479,548,71,12,'#fff','#d5acbf');area(g,615,480,130,70,12,'#844665');
   write(g,680,515,tr('发送','Send'),25,'#fff',550,'center');
   const typing=t>6.4&&t<8.2;
   write(g,75,515,typing?ask.slice(0,Math.ceil(sat((t-6.4)/1.34)*ask.length))+'▏':tr('输入消息','Message'),24,typing?fg:'#948b94');
   g.restore()
  }
 }};
})();
