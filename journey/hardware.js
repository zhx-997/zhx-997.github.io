// Deterministic, seekable diagrams. All coordinates use an 800 × 600 viewBox.
(() => {
  'use strict';
  const bg='#101b28', white='#f3f8ff', faint='#a9bed1', teal='#6ddbc8', gold='#ffb574',
        sky='#92bbff', wire='#40566a', panel='#172839', grid='#25394b';
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ease=x=>x*x*(3-2*x);
  const frac=x=>x-Math.floor(x);

  function board(g,en) {
    const tr=(zh,eng)=>en?eng:zh;
    const box=(x,y,w,h,fill,edge,r=8)=>{
      g.beginPath(); g.roundRect(x,y,w,h,r);
      if(fill){g.fillStyle=fill;g.fill()}
      if(edge){g.lineWidth=1.5;g.strokeStyle=edge;g.stroke()}
    };
    const label=(s,x,y,c=white,size=21,align='left',width=740,bold=500)=>{
      g.font=bold+' '+size+'px "Cascadia Mono",Consolas,"Microsoft YaHei",monospace';
      g.fillStyle=c;g.textAlign=align;g.textBaseline='middle';
      g.fillText(String(s),x,y,width);
    };
    const center=(s,x,y,c,w,sz=21)=>label(s,x,y,c,sz,'center',w,600);
    const path=(points,c=wire,w=2)=>{
      g.lineWidth=w;g.strokeStyle=c;g.beginPath();
      points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
    };
    // Trace a routed connection at constant speed including its corners.
    function route(points,c,progress,head=true){
      path(points,c,c===wire?2:2.5);
      const [x,y]=points.at(-1),[u,v]=points.at(-2);
      if(head){
        const a=Math.atan2(y-v,x-u);
        g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;
        g.beginPath();g.moveTo(0,0);g.lineTo(-9,-5);g.lineTo(-9,5);g.fill();g.restore();
      }
      if(progress===undefined)return;
      const d=points.slice(1).map(([px,py],i)=>Math.hypot(px-points[i][0],py-points[i][1]));
      let pos=frac(progress)*d.reduce((p,q)=>p+q,0);
      for(let i=0;i<d.length;i++){
        if(pos>d[i]){pos-=d[i];continue}
        const f=pos/d[i],[a,b]=points[i],[j,k]=points[i+1];
        const xx=a+(j-a)*f,yy=b+(k-b)*f;
        box(xx-10,yy-10,20,20,c+'28',null,10);box(xx-4,yy-4,8,8,white,null,4);break;
      }
    }
    function header(name,phase,tint){
      g.fillStyle=bg;g.fillRect(0,0,800,600);
      g.lineJoin='round';g.lineCap='round';
      for(let y=92;y<509;y+=20)for(let x=20;x<800;x+=20){
        g.fillStyle='#213345';g.fillRect(x,y,1.6,1.6);
      }
      box(30,28,7,27,tint,null,3);
      label(name,51,43,white,27,'left',432,600);
      label(phase,770,43,tint,22,'right',273,600);
      path([[30,79],[770,79]],wire,1);
    }
    function footer(main,detail,color){
      box(30,505,740,78,'#0b1520',grid);
      box(30,517,4,54,color,null,2);
      label(main,50,530,color,23,'left',701,600);
      label(detail,50,562,white,21,'left',701);
    }
    return {box,label,center,path,route,header,footer,tr};
  }

  // CPU117 sim/test_program.hex, words 2–6. The example uses local cycle
  // numbers and shows the EX-to-EX data bypass from MEM2 when needed.
  const instructions=[
    ['ORI', 'x1,x0,8',  'x1', 8, '0 | 8 = 8'],
    ['ORI', 'x2,x0,12', 'x2',12, '0 | 12 = 12'],
    ['ORI', 'x3,x0,0',  'x3', 0, '0 | 0 = 0'],
    ['ADD', 'x11,x2,x1','x11',20,'12 + 8 = 20'],
    ['SUB', 'x12,x2,x1','x12',4, '12 − 8 = 4']
  ];
  const ink=[teal,sky,'#ceb7f9',gold,'#e8d97b'];
  const stages=['IF1','IF2','ID','EX','MEM1','MEM2','WB'];
  const cpu={
    duration:19,
    draw(g,t,en){
      g.save();
      const {box,label,center,path,route,header,footer,tr}=board(g,en);
      const view=t<3, time=Math.max(0,(t-3)/1.3),cycle=Math.min(11,Math.floor(time)+1);
      const done=t>=17.3;
      const p=frac(time),fade=ease(clamp(p*5));
      const sx=i=>282+75*i;
      const focus=cycle<=4?0:Math.min(4,cycle-4);
      const names=en?['Fetch','Latch','Decode','ALU','Req','Data','Write']:['取指','返回','译码','执行','访存','返回','写回'];
      header('CPU117  /  RV32I',view?tr('七级流水线','7-stage pipeline'):done?tr('写回完成','Complete'):tr('示例时钟 ','Cycle ')+String(cycle).padStart(2,'0')+' / 11',teal);
      box(30,108,181,80,panel,wire);
      center(tr('指令存储器','Instr. memory'),120,131,faint,165);
      center('0x'+(0x2008+4*Math.min(4,cycle-1)).toString(16).toUpperCase(),120,165,white,165,24);
      route([[211,148],[247,148]],view||cycle<=5?teal:wire,view||cycle<=5?t:undefined);
      for(let j=0;j<7;j++){
        const i=cycle-1-j;
        const active=!view&&!done&&i>=0&&i<5;
        const color=active?ink[i]:view&&j===Math.floor(t*3)%7?teal:wire;
        const x=sx(j);
        box(x-33,108,66,80,active?color+'23':panel,color);
        center(stages[j],x,132,active?color:white,59,22);
        center(names[j],x,166,faint,59,20);
        if(j<6)path([[x+33,148],[x+42,148]],color,2);
      }
      const writing=cycle>=7&&!done;
      route([[732,189],[732,215],[432,215],[432,189]],writing||view?teal:wire,writing||view?t*.85:undefined);
      label(tr('寄存器堆  ·  写回通路','Register file  /  writeback'),30,215,faint,20,'left',371);
      path([[30,241],[770,241]],wire,1);
      label(tr('指令序列','Instructions'),32,265,faint,20);
      for(let j=0;j<7;j++)center(stages[j],sx(j),265,j===3?gold:faint,68,20);
      for(let i=0;i<5;i++){
        const y=304+i*42,stage=cycle-1-i,finished=done||stage>6;
        const [op,args,rd,value]=instructions[i],color=ink[i];
        box(29,y-18,4,34,color,null,2);
        label(op,42,y,color,21,'left',47,600);
        label(args,94,y,finished?faint:white,20,'left',145);
        for(let j=0;j<7;j++){
          const passed=!view&&(finished||j<stage);
          box(sx(j)-33,y-17,66,34,passed?color+'21':'#172737',null,5);
          if(passed)box(sx(j)-11,y-1,22,2,color+'85',null,1);
        }
        if(view||stage<0)continue;
        const col=Math.min(6,stage),x=sx(col)-(finished||col===0?0:75*(1-fade));
        box(x-33,y-17,66,34,color,null,5);
        center(finished||stage>=3?value:op,x,y,bg,56,21);
      }
      if(view){
        footer(tr('同步取指与访存','Synchronous instruction and data memory'),
          tr('五条连续指令依次进入流水线，每个时钟周期推进一级。','Five instructions enter the pipeline one cycle apart.'),teal);
      }else if(done){
        footer(tr('寄存器写回完成','Register writes complete'),'x1 = 8    x2 = 12    x3 = 0    x11 = 20    x12 = 4',teal);
      }else if(cycle<4){
        const [op,args]=instructions[cycle-1];
        footer('IF1   '+op+' '+args,[tr('请求读取地址 0x2008 的指令。','Request the instruction at 0x2008.'),
          tr('第一条指令返回，同时请求下一条指令。','The first instruction returns as the next fetch begins.'),
          tr('译码器读取 x0，立即数为 8。','Decode the first ORI. Its operands are x0 and 8.')][cycle-1],teal);
      }else if(cycle<=8){
        const [op,args,rd,value,expr]=instructions[focus];
        footer('EX   '+op+' '+args+'     '+expr,
          focus===3?tr('MEM2 前递 x2 的值 12，ALU 计算 12 + 8。','MEM2 forwards x2 = 12 to the ALU for the addition.'):
          focus===4?tr('减法结果送往 x12，此时 x2 写回 12。','The subtraction targets x12 as x2 writes back 12.'):
          tr('执行按位或，结果沿流水线传往写回级。','The ALU passes the bitwise OR result toward writeback.'),ink[focus]);
      }else{
        const [op,args,rd,value,expr]=instructions[cycle-7];
        footer('WB   '+rd+' ← '+value,op+' '+args+'     '+expr,ink[cycle-7]);
      }
      g.restore();
    }
  };

  // Stream72, soc/stream72/README.md. The arithmetic panel uses a sparse
  // example in real units. Its last 61 products are zero.
  const kwt={
    duration:21,
    draw(g,t,en){
      g.save();
      const {box,label,center,path,route,header,footer,tr}=board(g,en);
      const step=t<3?0:t<6?1:t<9?2:t<15?3:t<18?4:5;
      const accent=step===3||step===4?gold:teal;
      const phase=[tr('系统架构','System overview'),tr('配置任务','Configure'),tr('分组装载','Load groups'),
        tr('并行乘加','Multiply–accumulate'),tr('双缓冲','Double buffering'),tr('结果写回','Writeback')][step];
      header('Stream72  /  KWT-1 FC1',phase,accent);
      const a=step===1,b=step===2,c=step===3,d=step===4,e=step===5;
      function unit(x,y,w,h,title,hint,on,color=teal){
        box(x,y,w,h,on?color+'14':panel,on?color:wire,9);
        center(title,x+w/2,y+h/2-15,on?color:white,w-14,23);
        center(hint,x+w/2,y+h/2+16,faint,w-14,20);
      }
      function bus(coords,on,color=teal,speed=1.2){
        route(coords,on?color:wire,on?t*speed:undefined);
      }
      unit(30,105,149,79,'E203',tr('任务配置','Driver'),a);
      unit(238,105,140,79,'DMA',tr('搬运数据','Transfer'),a||b||d||e);
      unit(433,105,162,79,'SRAM','512 KiB',b||d||e);
      unit(646,105,124,79,'GPIO',tr('输入','Input'),b);
      bus([[179,145],[237,145]],a);
      bus([[378,133],[432,133]],b||e||d&&t<16.5);
      bus([[433,158],[379,158]],b||d&&t>=16.5,sky);
      bus([[708,184],[708,208],[345,208],[345,185]],b,teal,.85);
      label('MMIO',31,209,a?teal:faint,20);
      label(tr('32 位系统总线','32-bit system bus'),479,236,b||d||e?teal:faint,20,'center',278);
      bus([[270,184],[270,229],[119,229],[119,267]],b||d&&t>=16.5,sky,.8);
      // Local storage and the four-by-sixteen array.
      unit(30,268,177,81,'X   99 × 64',tr('输入缓存','Input buffer'),b||c,sky);
      unit(30,382,177,81,'W   64 × 256',tr('权重双缓冲','Weight pages'),b||c||d,teal);
      path([[119,349],[119,382]],b?sky:wire);
      bus([[207,309],[257,309]],c||d,sky);
      bus([[207,421],[257,421]],c||d,teal);
      box(258,267,327,196,c||d?'#292b2c':panel,c||d?gold:wire);
      center('4 × 16   MAC',421,291,c||d?gold:white,289,24);
      const k=clamp((t-9)/6);
      for(let y=0;y<4;y++)for(let x=0;x<16;x++){
        const px=279+x*18,py=318+y*25;
        const wave=frac((c||d?t*1.4:t*.5)-x*.038-y*.056);
        const tone=c||d?gold:step===0?teal:wire;
        box(px,py,14,19,tone+(wave<.18?'cb':'44'),tone,3);
      }
      center(c?tr('点积示例  ·  ','Dot product  ')+(k<.75?Math.floor(k*4)+1:64)+' / 64':
        tr('40 位累加器','40-bit accumulators'),421,440,c?gold:faint,295,20);
      bus([[585,319],[630,319]],c||d||e,gold);
      unit(631,268,139,81,'INT16',tr('舍入与饱和','Quantize'),c&&t>13.5||d||e,gold);
      bus([[700,349],[700,381]],d||e);
      unit(631,382,139,81,'Y',tr('结果缓存','Output'),d||e);
      // Writeback goes through DMA to the shared SRAM.
      bus([[700,463],[700,485],[614,485],[614,251],[308,251],[308,185]],e||d&&t<16.5,teal,.75);
      if(!step)footer('Y = X × W + b',tr('每个任务计算 99 行、256 列，每个输出累加 64 个乘积。','Each of the 99 × 256 outputs accumulates 64 products.'),teal);
      if(a)footer(t<4.5?'E203    0xA0080000 ← 1':tr('E203    写入定点参数并启动','E203    Set quantization and start'),
        t<4.5?tr('驱动发出清零请求，DMA 清空任务区。','The driver requests a DMA clear of the task region.'):
        tr('处理器根据层号选择定点参数，写入控制寄存器。','The driver selects the layer parameters and writes the control word.'),teal);
      if(b)footer('GPIO  →  DMA  →  SRAM',t<7.5?tr('先接收输入矩阵 X，写入共享 SRAM。','Receive X first and store it in shared SRAM.'):
        tr('逐组读取并解码权重，每组覆盖 16 个输出通道。','Read and decode weights in groups of 16 output channels.'),teal);
      if(c){
        const n=Math.floor((t-9)/1.5);
        const expr=['0.5 + 2 × 0.25 = 1','1 + 4 × 0.25 = 2','2 + 2 × (−0.25) = 1.5','1.5 + 0 = 1.5'][n];
        footer(tr('示例  ','Example  ')+expr,n===3?tr('其余 61 项为零，结果 1.5 按 11 位小数量化为 3072。','61 zero terms remain. With 11 fraction bits, 1.5 encodes as 3072.'):
          tr('偏置为 0.5，跟踪一个输出的部分和。','Start at bias 0.5 and follow one running sum.'),gold);
      }
      if(d)footer(tr('第 1 组  ·  阵列计算中','Group 1  /  computing'),t<16.5?
        tr('阵列使用当前页权重，DMA 写回第 0 组结果。','The array reads the current page while DMA writes group 0.'):
        tr('DMA 再将第 2 组权重预取到另一页。','DMA then prefetches group 2 into the alternate page.'),gold);
      if(e)footer('99 × 256 × 16 bits  →  12,672 × 32 bits',
        tr('每两个结果合并为一个 32 位字，经 DMA 写回共享 SRAM。','DMA packs two results per 32-bit word and writes shared SRAM.'),teal);
      g.restore();
    }
  };
  Object.assign(window.projectFilms ||= {},{cpu,kwt});
})();
