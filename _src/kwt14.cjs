'use strict';
// Each entry is backed by one gate simulation. No extrapolation across configurations.
module.exports = text => {
 const group=(name,title,options)=>`<fieldset><legend>${title}</legend><div class="kx-buttons">${options.map(([value,label,active])=>`<button type="button" data-kx="${name}" value="${value}" aria-pressed="${!!active}">${label}</button>`).join('')}</div></fieldset>`;
 const src='https://github.com/zhx-997/server5-10user/blob/5114bc2779bb0f7578fba0c3d560a3605b65b98f/analysis/stream72/';
 const t=(cn,en)=>text(en,cn);
 return `<section id="explorer">
  <h2>${t('设计空间探索','Design space explorer')}</h2>
  <p>${t('乘加单元翻倍，吞吐量也会翻倍吗？我在相同的 24 项 FC1 任务上比较了 5 种设计，分别改变阵列行数、数据装载顺序和写回应答时刻。','Does doubling the number of MACs double throughput? I compared five designs on the same 24 FC1 tasks, varying the array height, loading schedule and write acknowledgement.')}</p>
  <div class="kx-panel">
    <div class="kx-controls">
     <div class="kx-label">STREAM72 &nbsp; / &nbsp; 150 MHz</div>
     ${group('rows',t('乘加阵列','MAC array'),[2,4,8].map(n=>[n,n+' × 16',n===4]))}
     ${group('mode',t('数据装载','Loading schedule'),[[2,t('全部装载后取数','Load first')],[3,t('分组预取','Prefetch'),true]])}
     ${group('ack',t('写回应答','Write acknowledgement'),[['commit',t('同一周期','Same cycle'),true],['registered',t('下一周期','Next cycle')]])}
     <div class="kx-note">${t('全部装载后取数、下一周期应答各有一组 4 × 16 的对照实验。选中任一项，其余设置会随实验记录切换。','Load-first and next-cycle writes were tested separately on 4 × 16. Each selection recalls a recorded configuration.')}</div>
    </div>
    <div class="kx-results" aria-live="polite" aria-atomic="true">
     <div class="kx-context"><span></span><span></span></div>
     <div class="kx-grid">${[
      [t('吞吐量','Throughput'),t('项/秒','tasks/s')],
      [t('单任务估算能耗','Est. energy / task'),'µJ'],
      [t('新增电路面积','Added area'),'mm²'],
      [t('总周期数','Total cycles'),t('拍','cycles')]
     ].map(([title,unit])=>`<div><span>${title}</span><div class="kx-num"><b></b> <small>${unit}</small></div><div class="kx-bar"><i></i><u></u></div><div class="kx-delta"><span></span><small></small></div></div>`).join('')}</div>
     <div class="kx-insight"></div>
    </div>
    <div class="kx-flow">
     <div class="kx-head"><h3>${t('单任务数据流','Data flow for one task')}</h3>
      <label>${t('测试向量','Test vector')} <select>${Array.from({length:24},(_,i)=>`<option value="${i}">${i<12?'worst':'base'} · FC1 [${i%12}]</option>`).join('')}</select></label>
     </div>
     <div class="kx-pipe" aria-hidden="true">
       <div><b>GPIO</b><small>32 bit</small></div><i></i>
       <div><b>SRAM</b><small>${t('共享存储','Shared')}</small></div><i></i>
       <div><b id="kx-array">4 × 16</b><small>MAC</small></div><i></i>
       <div><b>${t('写回','Writeback')}</b><small id="kx-ack"></small></div>
     </div>
     <div class="kx-time">
       <span>${t('数据装载','Loading')}</span><div><i></i></div>
       <span>${t('首读至写回','Read to write')}</span><div><i></i></div>
     </div>
     <div class="kx-transport"><button type="button"></button><input type="range" min="0" max="1" value="0" step="1"><output></output></div>
     <div class="kx-events"></div>
     <div class="kx-note">${t('时间轴取自所选任务的门级仿真。绿色标出装载过程，橙色标出从首次读取到末笔写回应答的整个区间，计算与写回共用这段时间标记。上方四项指标汇总全部 24 项任务。','Gate simulation records loading in green and the full interval from first read to final acknowledgement in orange. Computation and writeback share this interval. The four metrics above cover all 24 tasks.')}</div>
    </div>
  </div>
  <div class="kx-sources"><span>${t('Nangate45 典型角 · 能耗按综合后门级活动估算','Nangate45 TT · Energy estimated from gate activity after synthesis')}</span>
   <a href="${src}README.md#固定任务的阵列对照">${t('阵列对照表 ↗','Comparison ↗')}</a>
   <a href="${src}arrays.json">${t('汇总数据 ↗','Metrics ↗')}</a><a id="kx-log" href="${src}gate.csv">${t('逐项记录 ↗','Trace ↗')}</a>
  </div>
 </section>`;
};
