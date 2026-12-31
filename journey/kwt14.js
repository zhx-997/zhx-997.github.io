/* From analysis/stream72/arrays.json and gate*.csv at 5114bc2.
 * trace = [first shared read, last load accepted, last write acknowledged].
 * The first 12 rows are worst, the next 12 are base. */
(() => {
 'use strict';
 const root=document.getElementById('explorer');
 if(!root)return;
 const records=[{"file":"gate_r2","rows":2,"mode":3,"ack":"commit","area":0.520622648,"cycles":1626909,"energy":216.9486331159948,"rate":2212.785103530683,"trace":[[6241,30393,62427],[6776,29686,63233],[6886,31590,63421],[7076,31875,63659],[6356,30131,62563],[6421,29152,62616],[7666,29756,64448],[9806,32103,67722],[9971,32206,67899],[8786,32798,66147],[7836,34803,64851],[10856,39854,69465],[12031,36184,71101],[12071,34984,71162],[12026,36725,71113],[12026,36820,71078],[11026,34806,69555],[11056,33786,69558],[12036,34127,70998],[11041,33338,69572],[11011,33247,69458],[13011,37030,72474],[12056,39028,71169],[12026,41021,71220]]},{"file":"gate","rows":4,"mode":3,"ack":"commit","area":0.650608336,"cycles":1057241,"energy":147.4170051113233,"rate":3405.0892842786084,"trace":[[6241,30393,38826],[6776,29693,39035],[6886,31588,40064],[7076,31873,40249],[6356,30133,38917],[6421,29155,38447],[7666,29759,40152],[9806,32103,43237],[9971,32209,43379],[8786,32801,42445],[7836,34807,42384],[10856,39856,47625],[12031,36184,47226],[12071,34986,46828],[12026,36732,47524],[12026,36825,47390],[11026,34808,45653],[11056,33788,45200],[12036,34132,46513],[11041,33341,45027],[11011,33249,44941],[13011,37033,48527],[12056,39033,48382],[12026,41026,49270]]},{"file":"gate_r8","rows":8,"mode":3,"ack":"commit","area":0.909787032,"cycles":1008716,"energy":148.90678926662108,"rate":3568.893524044429,"trace":[[6241,30395,36958],[6776,29686,37012],[6886,31594,38173],[7076,31874,38507],[6356,30133,36894],[6421,29152,36403],[7666,29757,37856],[9806,32105,40955],[9971,32213,41138],[8786,32803,40456],[7836,34807,40838],[10856,39854,46265],[12031,36181,45098],[12071,34988,44472],[12026,36729,45400],[12026,36827,45476],[11026,34804,43461],[11056,33789,42941],[12036,34129,44010],[11041,33343,42699],[11011,33252,42607],[13011,37033,46398],[12056,39029,46771],[12026,41027,47928]]},{"file":"gate_serial","rows":4,"mode":2,"ack":"commit","area":0.650608336,"cycles":1566710,"energy":215.05716916952827,"rate":2297.808784012357,"trace":[[30392,30383,60281],[29687,29678,59793],[31587,31578,61755],[31872,31863,62076],[30132,30123,60037],[29152,29143,59048],[29757,29748,60125],[32102,32093,63378],[32207,32198,63495],[32802,32793,63627],[34807,34798,65356],[39852,39843,71682],[36182,36173,68382],[34982,34973,67201],[36727,36718,68943],[36822,36813,69005],[34802,34793,66571],[33787,33778,65534],[34127,34118,66242],[33337,33328,65106],[33247,33238,64949],[37027,37018,69542],[39027,39018,71263],[41022,41013,73319]]},{"file":"registered_gate","rows":4,"mode":3,"ack":"registered","area":0.65060807,"cycles":1433364,"energy":198.11493789693475,"rate":2511.5741709712256,"trace":[[6241,30433,54649],[6776,29730,54472],[6886,31630,55971],[7076,31916,56333],[6356,30183,54524],[6421,29196,53828],[7666,29797,55120],[9806,32147,58311],[9971,32256,58483],[8786,32848,58121],[7836,34850,59035],[10856,39895,64876],[12031,36222,62835],[12071,35021,61937],[12026,36774,63215],[12026,36866,63322],[11026,34851,61103],[11056,33835,60370],[12036,34172,61295],[11041,33382,60038],[11011,33290,59947],[13011,37069,64096],[12056,39070,64995],[12026,41069,66488]]}];
 const $=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const t=(zh,en)=>document.documentElement.lang==='en'?en:zh;
 const fmt=(n,d=0)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
 const options=all('[data-kx]'),select=$('select'),play=$('.kx-transport button'),range=$('input'),output=$('output'),pipe=$('.kx-pipe');
 const log=$('#kx-log'),src=log.href.slice(0,log.href.lastIndexOf('/')+1);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let current=1,playing=!reduced.matches,onscreen=false,raf=0,last=0,position=.35;
 const getTrace=()=>records[current].trace[+select.value];
 function measure(){
   const a=records[current],ref=records[current===1?3:1];
   options.forEach(el=>el.setAttribute('aria-pressed',String(a[el.dataset.kx]===+el.value||a[el.dataset.kx]===el.value)));
   const label=r=>r.rows+' × 16 · '+(r.mode===2?t('全部装载后取数','Load first'):t('分组预取','Prefetch'))+' · '+(r.ack==='commit'?t('同拍','Same cycle'):t('次拍','Next cycle'));
   $('.kx-context span:first-child').textContent=t('当前','Selected')+'   '+label(a);
   $('.kx-context span:last-child').textContent=t('对照','Reference')+'   '+label(ref);
   all('.kx-grid>div').forEach((el,i)=>{
     const k=['rate','energy','area','cycles'][i],d=[2,2,6,0][i],top=Math.max(...records.map(r=>r[k]))*1.05;
     const diff=100*(a[k]/ref[k]-1);
     el.querySelector('b').textContent=fmt(a[k],d);
     el.querySelector('i').style.width=100*a[k]/top+'%';
     el.querySelector('u').style.left=100*ref[k]/top+'%';
     const tag=el.querySelector('.kx-delta');
     tag.querySelector('span').textContent=diff===0?t('持平','Unchanged'):Math.abs(diff)<.005?'≈ 0%':(diff>0?'+':'−')+fmt(Math.abs(diff),2)+'%';
     tag.querySelector('small').textContent=t('对照 ','Ref. ')+fmt(ref[k],d);
     tag.dataset.trend=Math.abs(diff)<.005?'flat':(i===0?diff>0:diff<0)?'up':'down';
   });
   $('.kx-insight').textContent=[
     t('2 × 16 阵列占用面积最小。每组 99 行输入分 50 批计算，4 × 16 阵列需要 25 批。','The 2 × 16 array has the smallest footprint. It processes 99 rows in 50 batches per group, compared with 25 on the 4 × 16 array.'),
     t('阵列规模不变。预取让取数与装载重叠，吞吐量提高 48.19%，单任务估算能耗降低 31.45%。','With the same array, prefetching overlaps reads with loading. Throughput rises 48.19% and estimated energy per task falls 31.45%.'),
     t('乘加单元从 64 个增至 128 个，吞吐量再提高 4.81%，新增电路面积增加 39.84%。','Doubling the MAC count from 64 to 128 adds 4.81% throughput at the cost of 39.84% more accelerator area.'),
     t('顺序装载时，阵列在全部输入和权重写入 SRAM 后才开始取数。','With load-first scheduling, the first read waits for all inputs and weights to reach SRAM.'),
     t('写回应答推迟一拍，24 项任务合计增加 376,123 个周期。','Delaying write acknowledgements by one cycle adds 376,123 cycles across 24 tasks.')
   ][current];
   log.href=src+a.file+'.csv';
   $('#kx-array').textContent=a.rows+' × 16';
   $('#kx-ack').textContent=a.ack==='commit'?t('同拍应答','Same cycle'):t('次拍应答','Next cycle');
   timeline();
 }
 function timeline(){
   const [first,end,total]=getTrace();
   const bars=all('.kx-time i');
   bars[0].style.width=(end/total*100)+'%';
   bars[1].style.left=(first/total*100)+'%';
   bars[1].style.width=((total-first)/total*100)+'%';
   range.max=total;
   range.setAttribute('aria-label',t('仿真周期','Simulation cycle'));
   $('.kx-events').textContent=[
     [first,t('首次取数','First read')],[end,t('接收末笔装载请求','Final load accepted')],[total,t('末笔应答','Last acknowledgement')]
   ].sort((a,b)=>a[0]-b[0]).map(([at,name])=>name+' T'+fmt(at)).join('   ·   ');
   paint();
 }
 function paint(){
   const [first,end,total]=getTrace(),cycle=Math.round(total*position);
   range.value=cycle;output.textContent='T '+fmt(cycle);
   pipe.classList.toggle('kx-loading',cycle<=end);
   pipe.classList.toggle('kx-reading',cycle>=first&&cycle<total);
   $('.kx-time').style.setProperty('--at',(100*position)+'%');
 }
 function request(){
   const run=onscreen&&playing&&!document.hidden&&!document.querySelector('dialog[open]');
   pipe.classList.toggle('kx-running',run);
   play.textContent=playing?t('暂停','Pause'):t('播放','Play');
   if(run&&!raf)raf=requestAnimationFrame(tick);
   if(!run&&raf){cancelAnimationFrame(raf);raf=last=0}
 }
 function tick(now){
   const dt=last?Math.min(now-last,100):0;
   last=now;position=(position+dt/8200)%1;paint();
   raf=requestAnimationFrame(tick);
 }
 options.forEach(b=>b.addEventListener('click',()=>{
   if(b.getAttribute('aria-pressed')==='true')return;
   const key=b.dataset.kx,v=b.value;
   current=key==='rows'?[2,4,8].indexOf(+v):key==='mode'?(v==='2'?3:1):(v==='registered'?4:1);
   measure();
 }));
 select.onchange=timeline;
 range.oninput=()=>{playing=false;position=Number(range.value)/Number(range.max);paint();request()};
 play.onclick=()=>{playing=!playing;request()};
 reduced.addEventListener('change',()=>{playing=!reduced.matches;request()});
 document.addEventListener('visibilitychange',request);
 new MutationObserver(()=>{measure();request()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 const modal=document.getElementById('figure-view');
 if(modal)new MutationObserver(request).observe(modal,{attributes:true,attributeFilter:['open']});
 measure();request();
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;request()}).observe($('.kx-flow'));
 else {onscreen=true;request()}
})();
