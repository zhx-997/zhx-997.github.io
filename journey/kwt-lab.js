// Stream72, first 4 × 16 tile of FC1. The trace contains operands in integer units.
// Source: zhx-997/server5-10user/docs/stream72/animation/trace.npz
// Git blob 2cebe4322ffb8cb705fcf604a3643b977b55dbf1. Row-major X[:4], W[:,:16], b[:16].
(()=>{
 'use strict';
 const host=document.querySelector('[data-lab="kwt"]');
 if(!host)return;
 const X0=[-5652,-996,-1972,-1396,-2348,-2284,848,-404,744,612,1140,0,-4120,-1976,-328,-776,-1660,-1764,-2404,-1300,2072,756,-484,2396,2904,24,3380,268,1184,1500,824,1024,-260,-1924,-4664,3576,2232,-1292,-3528,5316,-1616,-2620,4196,1352,-1928,-148,444,-728,472,3456,2288,1960,272,-1700,804,-604,-148,-112,72,-452,3496,3492,-2900,1260,-2796,-4104,-128,-68,-1108,-1136,-840,-768,2064,2752,-444,5044,-1612,-2108,-232,-2224,2920,6284,-1932,-372,1124,2444,-1880,416,3756,1844,2808,308,532,356,2324,-168,-1040,-3760,-5988,2324,1596,968,-2152,716,1832,-2320,-980,-268,-312,-56,8,424,-116,2052,200,-1468,1536,-1496,-824,2220,-1668,-2588,-924,-404,1616,800,-3700,232,-3288,-4100,984,-880,-1080,-708,-996,-1420,2028,2948,-1576,5112,-1932,-2500,340,-2360,2852,6596,-1712,-276,1216,1772,-1716,436,3996,936,2184,-44,1160,808,2568,-736,-1096,-3332,-5636,2652,1756,972,-1492,336,1484,-2204,-1320,128,-548,-344,-16,220,-72,2168,680,-1252,1684,-1060,-676,2308,-1196,-2328,-768,128,924,412,-3796,100,-3080,-3952,944,-300,-1156,-864,-1284,-1548,2144,2980,-1544,4772,-1956,-2688,508,-2812,2472,6700,-1780,-256,1104,2152,-1356,148,3892,928,2224,192,1124,724,2292,-708,-1488,-3256,-5440,2628,2012,932,-1560,364,1712,-2164,-1308,248,-660,248,116,432,-52,2056,300,-1240,1628,-972,-632,2272,-1140,-2556,-848,-268,1116,600,-4032,372];
 const W=[-248,-432,8,-384,-2144,432,-208,2960,4544,-16,32,176,-5568,3608,-1720,-8,408,32,200,-176,-1944,264,528,10096,-5792,224,-272,224,-1200,376,2648,-184,688,488,-184,-128,7440,-64,400,-6416,8272,384,72,376,-3952,280,1480,-176,128,0,144,-296,-2688,0,368,-752,440,-344,-648,-72,1568,-672,1008,272,240,64,-72,-64,-13576,-312,72,4584,-3192,272,208,32,2248,-6936,5160,-112,-392,-424,-136,-160,-9808,224,-152,-768,-1520,-240,-472,-144,2728,1296,-6848,312,-488,-960,96,88,6648,-112,-840,2496,7880,96,392,24,736,6592,-3200,-24,-72,-448,-256,-448,5504,696,-208,-8880,-528,-696,-544,-112,5968,-2792,-152,112,-576,-624,-376,-104,6440,-24,-376,11408,3808,232,216,-168,1040,3120,-3288,56,240,-160,-72,-272,7416,648,-104,5816,-5616,-608,-424,120,6424,4504,-2144,64,16,576,-96,144,3832,-376,592,1928,3376,656,152,128,16392,1808,176,-120,-688,-272,648,408,3096,-48,488,-3408,-2416,600,-464,-648,-3392,-4480,-984,512,400,72,-328,-280,8296,-112,240,1136,-72,48,-32,440,-4960,7296,4352,-528,320,320,280,8,-4192,-328,816,8112,-12336,656,-160,112,-4136,-104,-2456,176,544,248,112,-184,9520,208,304,3224,5888,-376,-88,184,6968,-1176,-4112,-112,480,-56,264,280,-3048,-456,312,-1944,104,512,-152,64,648,-9744,-6616,-40,0,-272,16,80,-5624,376,-176,2008,6328,-48,224,120,-4904,656,10304,-248,-88,-392,-16,-56,-4848,-216,-72,648,-1656,-56,336,192,-2608,5936,7888,-232,-392,-208,-136,-472,2232,64,192,2016,1936,-168,-288,-200,-5432,2584,-2416,-64,-152,-280,-520,80,672,-568,-88,-2920,-1960,-160,32,-288,11816,6272,2448,-400,288,24,232,-184,-4384,-96,480,-9152,3544,248,-288,144,8520,-560,3792,16,80,0,72,144,-11256,352,-128,-4672,688,32,-168,-80,9816,-1144,-2216,24,200,-416,304,-56,12296,-248,344,-960,-2328,72,-160,184,-3080,-8928,392,-240,24,-464,344,40,-4464,176,-112,-4760,4488,-352,8,-104,-656,-7976,4056,-40,488,272,-160,-232,5072,320,528,1312,5680,88,-480,-32,480,376,-680,-48,496,-200,-264,-8,-1536,40,200,-440,2888,320,344,480,-3528,5536,9672,-560,176,-312,-8,-320,-9096,120,264,-6360,240,-120,16,344,3856,-1224,-3208,-72,472,-24,312,304,6248,-744,0,704,-2040,280,184,-208,1896,6448,6576,-152,160,-424,192,-144,1080,104,320,-1888,-5960,112,72,424,-4680,-2200,-7464,-288,-400,-1280,144,368,1544,-40,-1496,12488,-6936,224,816,-48,6920,-2480,-2224,256,-672,-832,-568,-680,-2016,472,-120,216,9936,-272,-640,16,1424,-7632,4080,200,16,416,-104,-136,-4648,48,680,1856,5816,136,-480,-176,-3936,1192,6592,200,456,-232,480,408,-736,-432,-96,-1976,704,-216,368,-360,7744,7624,2320,-152,320,-400,-248,-136,-272,312,-232,264,-1248,-272,352,192,3952,-2136,-4672,-400,-496,-128,16,192,-3528,176,-88,-3824,-3600,504,120,-120,-9176,1792,-8344,200,424,192,464,240,3568,-328,112,-7688,352,-112,464,88,-280,1808,-8752,-184,-248,-40,-152,-528,2624,704,384,-11728,-8208,224,-432,288,4048,5048,-6088,-8,-472,-24,-184,-264,-4424,632,-392,16128,-1680,-400,224,-80,-3976,1416,7192,224,-128,192,-8,72,40,-104,232,-5544,1840,104,-264,-296,-6344,3016,8992,240,-240,-320,440,56,1128,-72,0,11560,-3776,64,-328,-368,-1392,208,-4096,224,0,-456,384,368,-592,-208,-296,-2024,-888,392,40,-376,-2272,-1544,4952,56,256,56,-144,-192,4248,232,448,3832,-3832,-40,-336,-40,-2216,-1376,6848,32,-440,-616,-584,-376,-720,80,-112,5016,-3352,-496,-504,-192,-5952,-1568,-9832,-192,760,648,88,64,8008,-24,920,5352,-1056,96,-352,336,4688,5464,-4680,-224,-392,592,-376,176,-1976,-272,704,3824,-224,680,-312,-592,1112,-7296,5088,288,-224,-280,224,24,4712,104,256,2096,2912,424,-32,32,-432,-2600,4768,224,360,-376,736,792,4992,-160,-80,-9184,1560,80,288,-184,96,4520,4128,-56,96,376,216,184,1976,-88,528,8312,6688,736,-104,-16,-2032,3792,-1976,88,144,-672,1016,400,-888,-672,48,-616,8864,-144,248,-384,-10256,6344,-1288,424,360,80,784,256,-8304,-496,480,-80,-1392,72,120,40,-4016,-13088,344,-128,8,360,-232,-184,-5536,280,816,-9520,-6536,456,-416,-88,352,-6184,-9952,144,720,304,384,-24,-3312,-248,760,-5280,-5080,216,-376,40,5488,2920,2056,-232,392,-344,-368,-352,-4784,-64,-312,-1576,5920,-416,104,224,-6976,-3928,-5080,-280,40,-224,-336,-512,-4048,280,304,9680,512,184,-320,208,-5080,1328,-3600,0,-272,-384,-200,16,6240,360,-672,5136,-1320,-256,344,200,-5808,-4152,-5816,-136,448,-264,128,16,3832,-48,56,6232,-1656,-16,144,240,5208,-4848,-304,-320,352,608,136,392,-3664,-64,0,864,-1832,-152,48,8,-7832,-10344,3192,64,-824,-232,-584,-296,-984,264,-96,-6896,5392,920,-80,-40,9376,4816,312,72,-720,-576,16,-224,4936,488,-424,-9024,1848,-248,232,-168,-624,1496,-2024,416,-128,-168,160,-168,7584,832,48,-1568,-7504,104,-352,312,336,1984,8768,304,184,152,-96,-144,-624,248,8,4456,-5592,200,96,264,944,4576,1224,-176,696,544,-88,456,-2912,-136,528,-6632,-7712,304,40,-320,208,-3904,-12552,-224,424,-392,208,0,-464,-24,-384,3104,-528,-256,496,384,-3096,-2976,-8008,-424,328,600,120,592,6304,-240,576,-4656,2680,480,-32,-240,-2088,624,1008,-152];
 const B=[-3102018,-1190388,-4638639,-1390798,-15248904,1090277,-5525168,-18505730,-12751463,1428251,3696154,327317,-5431390,-17869782,-10211285,-1010617];
 const style=document.createElement('style');
 style.textContent=`
 [data-lab=kwt]{--mac-ink:#181916;--mac-accent:#a94225;--mac-rule:#ceccc4;--mac-tint:#f3e6d9;--mac-muted:#55574e;font-variant-numeric:tabular-nums;color:var(--mac-ink);container-type:inline-size}
 [data-lab=kwt] .mac-board{margin-top:24px;border-block:1px solid var(--mac-rule);display:grid;grid-template-columns:1.65fr 1fr;background:#fff}
 [data-lab=kwt] .mac-map{align-self:center;padding:22px 5.5% 22px 0;min-width:0}
 [data-lab=kwt] .mac-meta{font-size:.88rem;display:flex;align-items:baseline;justify-content:space-between;gap:7px;flex-wrap:wrap}
 [data-lab=kwt] small{font-size:.81rem;color:var(--mac-muted);line-height:1.52}
 [data-lab=kwt] .mac-matrix{display:grid;grid-template-columns:repeat(16,minmax(0,1fr));margin:18px 0 12px;border:solid var(--mac-rule);border-width:1px 0 0 1px}
 [data-lab=kwt] .mac-matrix button{display:grid;place-items:center;position:relative;border:solid var(--mac-rule);border-width:0 1px 1px 0;min-width:0;padding:0;aspect-ratio:1;border-radius:0;background:#fff;color:#252822;cursor:pointer;touch-action:manipulation}
 [data-lab=kwt] .mac-matrix .linked{background:#f6f1eb}
 [data-lab=kwt] .mac-matrix [aria-pressed=true]{background:var(--mac-accent);color:#fff}
 [data-lab=kwt] .mac-matrix button:hover{box-shadow:inset 0 0 0 2px var(--mac-accent)}
 [data-lab=kwt] .mac-matrix i{display:block;aspect-ratio:1;border-radius:50%;border:1.3px solid currentColor;pointer-events:none}
 [data-lab=kwt] .mac-matrix i.pos{background:currentColor}
 [data-lab=kwt] .mac-matrix i.zero{aspect-ratio:3/1;border-radius:0;border-width:1px 0 0}
 [data-lab=kwt] .mac-stats{border-left:1px solid var(--mac-rule);padding:22px 0 22px 9%;align-self:stretch;display:flex;flex-direction:column;justify-content:center;min-width:0}
 [data-lab=kwt] .mac-sum{font:450 clamp(1.8rem,4.6cqw,3.1rem)/1.2 var(--serif,Georgia);letter-spacing:-.025em;display:block;margin-top:10px}
 [data-lab=kwt] .mac-stats svg{display:block;width:100%;height:104px;overflow:visible;margin:6px 0 10px}
 [data-lab=kwt] .mac-tools{border-top:1px solid var(--mac-rule);grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:17px 0}
 [data-lab=kwt] .mac-tools button,[data-lab=kwt] .mac-edit button{color:var(--mac-ink);background:#fff;border:1px solid #aaa99f;font:500 .9rem/1 var(--sans,Arial);height:39px;min-width:39px;padding:0 11px;cursor:pointer;border-radius:3px}
 [data-lab=kwt] .mac-tools button:first-child{background:var(--mac-ink);color:#fff;border-color:var(--mac-ink);min-width:84px}
 [data-lab=kwt] .mac-tools button:disabled{opacity:.38;cursor:default}
 [data-lab=kwt] :is(button,input):focus-visible{outline:2px solid var(--mac-accent);outline-offset:2px;z-index:1}
 [data-lab=kwt] .mac-tools input{accent-color:var(--mac-ink);cursor:pointer;min-width:0;flex:1;margin:0;width:100%;height:28px}
 [data-lab=kwt] .mac-tools output{text-align:center;min-width:5em;font-size:.94rem}
 [data-lab=kwt] .mac-edit{display:flex;align-items:center;flex-wrap:wrap;gap:10px 16px;margin:19px 0 10px;font-size:.94rem}
 [data-lab=kwt] .mac-edit input{width:6em;border-radius:3px;border:1px solid var(--mac-ink);padding:5px 8px;height:39px;background:#fff;color:var(--mac-accent);font:500 1rem var(--sans,Arial)}
 [data-lab=kwt] .mac-equation{font:450 clamp(1.25rem,2.7cqw,1.75rem)/1.4 var(--serif,Georgia);padding:10px 0 6px;overflow-wrap:break-word}
 [data-lab=kwt] .mac-equation span{white-space:nowrap}
 [data-lab=kwt] .mac-equation strong{font-weight:500;color:var(--mac-accent)}
 [data-lab=kwt] .mac-note{margin-top:16px;display:block}
 [data-lab=kwt] .mac-note a{text-decoration:underline;text-underline-offset:3px;color:inherit}
 [data-lab=kwt] .mac-state{color:var(--mac-accent)}
 [data-lab=kwt] .mac-edit label{display:flex;align-items:center;gap:9px}
 @container(max-width:745px){
  [data-lab=kwt] .mac-board{grid-template-columns:1fr}
  [data-lab=kwt] .mac-map{padding:16px 0}
  [data-lab=kwt] .mac-matrix button{height:max(32px,6.25cqw);width:100%;aspect-ratio:auto}
  [data-lab=kwt] .mac-stats{border-left:0;border-top:1px solid var(--mac-rule);padding:16px 0}
  [data-lab=kwt] .mac-stats svg{height:80px}
  [data-lab=kwt] .mac-tools{gap:8px}
  [data-lab=kwt] .mac-tools button{height:36px;min-width:33px;padding:0 7px}
  [data-lab=kwt] .mac-tools button:first-child{min-width:63px}
  [data-lab=kwt] .mac-tools output{font-size:.82rem;min-width:4em}
  [data-lab=kwt] .mac-edit{gap:10px;font-size:.88rem}
 }
 @container(max-width:360px){[data-lab=kwt] .mac-tools{display:grid;grid-template-columns:1fr 1fr 1fr auto}[data-lab=kwt] .mac-tools input{grid-row:1;grid-column:1/-1}}
 @media print{[data-lab=kwt]{break-inside:avoid}[data-lab=kwt] .mac-tools,[data-lab=kwt] .mac-edit{display:none}}
 `;
 document.head.append(style);
 const f=(v)=>v.toLocaleString('en-US').replace('-','−');
 const value=v=>v<0?'('+f(v)+')':f(v);
 const tr=(zh,en)=>document.documentElement.lang==='en'?en:zh;
 let x=X0.slice(),row=0,col=0,k=0,timer=0;
 // The full 40-bit integer accumulator fits exactly in a JavaScript number.
 function series(r,c){
  const a=[B[c]];
  for(let i=0;i<64;i++)a.push(a[i]+x[64*r+i]*W[16*i+c]);
  return a;
 }
 function rounded(a){
  const q=Math.floor(a/65536),rem=a-q*65536;
  return Math.max(-32768,Math.min(32767,q+Number(rem>32768||rem===32768&&q%2!==0)));
 }
 const get=sel=>host.querySelector(sel);
 function pause(){
  clearInterval(timer);timer=0;
  get('.mac-run').textContent=tr('播放','Play');
 }
 function build(){
  if(timer)pause();
  host.innerHTML=`
    <h2>${tr('亲手算一次点积','Try a dot product')}</h2>
    <p>${tr('每一步，4 个输入沿行广播，16 个权重沿列广播，64 个乘加单元同时更新。点选一个格子，再拖动滑块，看看这 64 项乘积如何累加。','At each step, four inputs travel across rows and sixteen weights down columns. All 64 units update together. Pick a cell and drag the slider to see its 64 products accumulate.')}</p>
    <div class="mac-board">
     <div class="mac-map">
      <div class="mac-meta"><strong>Stream72 · 4 × 16</strong><small class="mac-state"></small></div>
      <div class="mac-matrix" role="group" aria-label="${tr('乘加阵列，用方向键选择单元','MAC array, use arrow keys to select a cell')}"></div>
      <small>${tr('● 正值　○ 负值　圆越大，部分和的绝对值越大。','● Positive　○ Negative　Larger dots show larger magnitudes.')}</small>
     </div>
     <div class="mac-stats">
      <div class="mac-meta"><strong class="mac-label"></strong><small>${tr('部分和','Running sum')}</small></div>
      <output class="mac-sum"></output>
      <svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">
       <path class="mac-axis" stroke="#cbc9bf" stroke-dasharray="3 4" vector-effect="non-scaling-stroke"/>
       <polyline class="mac-future" stroke="#c6c5be" fill="none" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
       <polyline class="mac-past" stroke="#181916" fill="none" stroke-width="2" vector-effect="non-scaling-stroke"/>
       <path class="mac-mark" stroke="#a94225" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
      </svg>
      <div class="mac-meta"><small>${tr('64 项累加后 · F11 输出','After 64 terms · F11 output')}</small><strong class="mac-out"></strong></div>
     </div>
     <div class="mac-tools">
      <button type="button" class="mac-run"></button>
      <button type="button" class="mac-prev" aria-label="${tr('上一项','Previous term')}">←</button>
      <input class="mac-slider" type="range" min="0" max="63" step="1" aria-label="${tr('点积的第几项','Dot product term')}">
      <button type="button" class="mac-next" aria-label="${tr('下一项','Next term')}">→</button>
      <output class="mac-progress"></output>
     </div>
    </div>
    <div class="mac-edit">
      <label><span class="mac-input-label"></span> <input class="mac-input" type="number" step="2" min="-32768" max="32766" required></label>
      <span class="mac-weight"></span>
      <button type="button" class="mac-reset">${tr('恢复原值','Reset inputs')}</button>
    </div>
    <small>${tr('修改输入会影响同一行的 16 个单元。输入采用 16 位有符号偶数。','Changing an input affects all 16 cells in that row. Enter an even signed 16-bit integer.')}</small>
    <div class="mac-equation"></div>
    <small class="mac-rule"></small>
    <small class="mac-note">${tr('原始数据取自语音 “yes”（验证样本 2、编码器第 2 层）的首个 FC1 分块。浏览器按乘加项重算定点结果，播放速度与硬件时钟无关。','Data from the first FC1 tile for “yes” (validation sample 2, encoder layer 2). The browser recomputes fixed-point sums by term. Playback speed is independent of the hardware clock.')} <a href="https://github.com/zhx-997/server5-10user/tree/main/docs/stream72/animation">${tr('仿真记录','Simulation trace')} ↗</a></small>`;
  const board=get('.mac-matrix');
  for(let n=0;n<64;n++){
   const cell=document.createElement('button');cell.type='button';
   cell.innerHTML='<i></i>';
   cell.onclick=()=>choose(n);
   board.appendChild(cell);
  }
  function choose(n){
   pause();row=n>>4;col=n%16;render();board.children[n].focus({preventScroll:true});
  }
  board.onkeydown=e=>{
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-16,ArrowDown:16}[e.key];
   if(!delta)return;
   e.preventDefault();choose(Math.max(0,Math.min(63,row*16+col+delta)));
  };
  const slider=get('.mac-slider');
  slider.oninput=()=>{pause();k=+slider.value;render()};
  get('.mac-prev').onclick=()=>{pause();k=Math.max(0,k-1);render()};
  get('.mac-next').onclick=()=>{pause();k=Math.min(63,k+1);render()};
  get('.mac-run').onclick=()=>{
   if(timer){pause();return}
   if(k===63)k=0;
   timer=setInterval(()=>{k++;if(k===63)pause();render()},180);
   get('.mac-run').textContent=tr('暂停','Pause');render();
  };
  const input=get('.mac-input');
  input.onfocus=pause;
  input.oninput=()=>{if(input.validity.valid){x[row*64+k]=input.valueAsNumber;render(true)}};
  input.onchange=()=>{
   const n=input.valueAsNumber,idx=row*64+k;
   if(Number.isFinite(n))x[idx]=Math.min(32766,Math.max(-32768,2*Math.round(n/2)));
   render();
  };
  get('.mac-reset').onclick=()=>{pause();x=X0.slice();render()};
  pause();render();
 }
 function render(editing=false){
  const active=row*16+col;
  const matrix=Array.from({length:64},(_,n)=>series(n>>4,n%16));
  const sums=matrix.map(v=>v[k+1]);
  const scale=Math.max(1,...sums.map(Math.abs));
  const cells=get('.mac-matrix').children;
  for(let n=0;n<64;n++){
   const v=sums[n],r=n>>4,c=n%16,cell=cells[n],dot=cell.firstChild;
   dot.className=v>0?'pos':v<0?'neg':'zero';
   dot.style.width=(12+57*Math.sqrt(Math.abs(v)/scale))+'%';
   cell.className=(r===row||c===col)?'linked':'';
   cell.tabIndex=n===active?0:-1;cell.setAttribute('aria-pressed',String(n===active));
   cell.setAttribute('aria-label','A['+r+', '+c+'] = '+f(v));
  }
  const a=matrix[active],n=k+1,idx=row*64+k,w=W[k*16+col];
  const lo=Math.min(0,...a),hi=Math.max(0,...a),y=v=>94-88*(v-lo)/(hi-lo||1);
  const points=a.map((v,j)=>(5*j)+','+y(v).toFixed(2));
  get('.mac-past').setAttribute('points',points.slice(0,n+1).join(' '));
  get('.mac-future').setAttribute('points',points.slice(n).join(' '));
  get('.mac-axis').setAttribute('d','M0 '+y(0)+'H320');
  get('.mac-mark').setAttribute('d','M'+5*n+' 0V100');
  get('.mac-state').textContent=x.some((v,i)=>v!==X0[i])?tr('已修改输入 · 本地重算','Edited inputs · Recomputed'):tr('原始输入 · yes','Original input · yes');
  get('.mac-label').textContent='A['+row+', '+col+']';
  get('.mac-sum').textContent=f(a[n]);
  get('.mac-out').textContent=f(rounded(a[64]));
  get('.mac-slider').value=k;
  get('.mac-slider').setAttribute('aria-valuetext',n+' / 64');
  get('.mac-progress').textContent=n+' / 64';
  get('.mac-prev').disabled=k===0;get('.mac-next').disabled=k===63;
  get('.mac-input-label').textContent='X['+row+', '+k+']';
  if(!editing)get('.mac-input').value=x[idx];
  get('.mac-weight').textContent='W['+k+', '+col+'] = '+f(w);
  get('.mac-equation').innerHTML='<span>'+f(a[k])+'</span> + <span>'+value(x[idx])+' × '+value(w)+'</span> <strong>= '+f(a[n])+'</strong>';
  get('.mac-rule').textContent=k===63?tr('最终累加值除以 65,536，舍入到最近整数，正好居中时取偶数，最后限制在 INT16 范围内。','Divide the final sum by 65,536, round to nearest with ties to even, then clamp to INT16.'):k===0?tr('从这一列的偏置开始，加上第一个乘积。','Start with the column bias and add the first product.'):tr('上一项的部分和，加上当前输入与权重的乘积。','Add the current input times its weight to the previous sum.');
 }
 build();
 new MutationObserver(build).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
})();
