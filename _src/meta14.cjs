'use strict';

// Snapshot of results/frozen-timing.json (full) and docs/evaluation.md.
// The two experiments have different targets, ranking methods and baselines.
const source = 'https://github.com/zhx-997/metasurface-anchor-diffusion/blob/8360a4e7e543908354dcf3b403560c3d6f727fe4/';
const frozen = [
  {steps:100, mean:2.688, p90:6.432, passed:58},
  {steps:8,   mean:2.878, p90:8.453, passed:58}
];
const trained = [
  {name:'EDM',      steps:100, gen:48.328, total:65.138, mean:60.306, passed:0},
  {name:'M1',       steps:2,   gen:1.101,  total:17.028, mean:53.856, passed:0},
  {name:'M2',       steps:2,   gen:1.048,  total:14.162, mean:53.843, passed:0},
  {name:'Official', steps:100, gen:48.935, total:51.411, mean:6.657,  passed:8}
];

module.exports = function experiments(text) {
  const t = (zh,en) => text(en,zh);
  const link = (path,zh,en) => `<a href="${source}${path}">${t(zh,en)} ↗</a>`;
  const step = n => t(n+' 步',n+' steps');
  // Native radio groups keep both charts usable without a script or a network request.
  function selector(key,title,labels) {
    return `<fieldset class="mx-select"><legend>${title}</legend>
      ${labels.map((label,i)=>`<label><input type="radio" name="${key}" value="${i}"${i===0?' checked':''}><span>${label}</span></label>`).join('')}
    </fieldset>`;
  }
  const pair = (a,b) => `<span class="mx-first">${a}</span><span class="mx-second">${b}</span>`;
  const bar = (value,limit,unit) => `<span class="mx-measure"><span class="mx-axis" aria-hidden="true"><i style="width:${(value*100/limit).toFixed(4)}%"></i></span><span>${value.toFixed(3)}${unit}</span></span>`;
  function predictions(label,steps) {
    return `<div class="mx-track"><span>${label}</span>${Array.from({length:8},(_,i)=>`<i${steps.includes(i+1)?' class="mx-on"':''}></i>`).join('')}</div>`;
  }

  return `<section id="meta-frozen" class="mx-study">
    <h2>${t('冻结官方权重的八步推理','Eight-step inference with frozen weights')}</h2>
    <p>${t('我固定 MetaGen 官方预训练权重，从几何聚类中心附近开始采样，在八步内把噪声水平 σ 从 6 降到 0.002。每步都根据分光目标预测结构，第 2 至 4 步额外做一次无条件预测，引导倍率为 2。','I froze the official MetaGen weights and started sampling near the cluster centers. Over eight steps, I reduced the noise level σ from 6 to 0.002. Every step used the target power distribution. Steps 2–4 added an unconditional prediction with a guidance scale of 2.')}</p>
    <p>${t('我用分步光学传播对候选排序，再联合调整边界像素和高度。八步和百步方案在同一批 60 个开发目标上比较，每个目标都做 13 次七阶 RCWA 求解，最后用一次十一阶求解确认结果。','I ranked candidates by split-step optical propagation, then refined the boundary pixels and height together. I compared both samplers on the same 60 development targets. Each had a fixed budget of 13 seventh-order RCWA solves per target and one final eleventh-order check.')}</p>
    <figure>
      <div class="mx-frozen mx-plate">
        <div class="mx-method">
          <h3>${t('每个候选的 11 次预测','11 predictions per candidate')}</h3>
          <div class="mx-schedule" aria-hidden="true">
            <div class="mx-track"><span>${t('去噪步序','Step')}</span>${Array.from({length:8},(_,i)=>`<b>${i+1}</b>`).join('')}</div>
            ${predictions(t('有条件','Conditional'),[1,2,3,4,5,6,7,8])}
            ${predictions(t('无条件','Unconditional'),[2,3,4])}
          </div>
          <dl class="mx-speed">
            <div><dt>${t('生成加速比','Generation speedup')}</dt><dd>9.15×</dd></div>
            <div><dt>${t('全流程加速比','End-to-end speedup')}</dt><dd>5.39×</dd></div>
          </dl>
        </div>
        <div class="mx-quality">
          ${selector('mx-error',t('相对功率误差','Relative power error'),[t('平均值','Mean'),t('第 90 百分位','90th percentile')])}
          ${frozen.map(row=>`<div class="mx-result${row.steps===8?' mx-focus':''}">
            <div class="mx-row"><strong>${step(row.steps)}</strong><span>${t('达标 '+row.passed+' / 60',row.passed+' / 60 passed')}</span></div>
            ${pair(bar(row.mean,10,'%'),bar(row.p90,10,'%'))}
          </div>`).join('')}
          <div class="mx-scale"><span>0%</span><span>5%</span><span>${t('10% 达标线','10% cutoff')}</span></div>
        </div>
      </div>
      <figcaption>${t('按目标分别计算百步耗时与八步耗时之比，再取中位数。两组达标数相同。八步方案的平均误差高 0.190 个百分点，第 90 百分位误差高 2.021 个百分点。','Speedups are the median of the 100-step to eight-step time ratios across targets. The pass counts matched. The eight-step error was 0.190 percentage points higher on average and 2.021 points higher at the 90th percentile.')}</figcaption>
    </figure>
    <div class="mx-links">${link('docs/evaluation.md#另一项实验和主架构的区别','八步实验方法','Eight-step protocol')}${link('results/frozen-timing.json','固定预算计时（full）','Fixed-budget timing (full)')}</div>
  </section>
  <section id="meta-m2" class="mx-study">
    <h2>${t('从头训练的两步截断扩散','Two-step truncated diffusion trained from scratch')}</h2>
    <p>${t('两步模型从轻度加噪的几何锚点出发，只在 σ 为 0.5 和 0.25 时各去噪一次。我从随机权重开始，分别对百步基线 EDM 和两步模型 M1 做 250 次监督更新，再用电磁仿真反馈将 M1 更新 5 次，得到 M2。','The two-step models start from lightly perturbed anchors and denoise once at σ = 0.5 and once at σ = 0.25. Starting from random weights, I trained the 100-step EDM baseline and the two-step M1 model for 250 supervised updates each. Five more updates with electromagnetic simulation feedback turned M1 into M2.')}</p>
    <p>${t('我另选 10 个开发目标，加入官方预训练模型作参考。四组模型为每个目标各生成 64 个候选，由同一个正向网络选出 13 个做七阶 RCWA 仿真。每个目标取入围候选中最低的相对 L1 功率误差，误差在 10% 以内算达标。','I tested all three models and the official pretrained model on a separate set of ten development targets. Each generated 64 candidates per target. The same forward model shortlisted 13 for seventh-order RCWA. I recorded the lowest relative L1 power error among those 13. A target passed at 10% error or less.')}</p>
    <figure>
      <div class="mx-trained mx-plate">
        ${selector('mx-clock',t('计时范围','Timing scope'),[t('全流程','End to end'),t('仅生成','Generation only')])}
        <div class="mx-readout"><strong>${pair('5.06×','46.03×')}</strong><span>${t('M2 相对自训 EDM 的中位加速比','Median M2 speedup over my EDM baseline')}</span></div>
        <table>
          <thead><tr><th scope="col">${t('模型','Model')}</th><th scope="col">${t('耗时中位数','Median time')}</th><th scope="col">${t('平均误差','Mean error')}</th><th scope="col">${t('达标数','Passed')}</th></tr></thead>
          <tbody>${trained.map(row=>`<tr${row.name==='M2'?' class="mx-focus"':''}>
            <th scope="row">${row.name} <small>${step(row.steps)}</small></th>
            <td>${pair(bar(row.total,70,' s'),bar(row.gen,70,' s'))}</td>
            <td>${bar(row.mean,70,'%')}</td><td>${row.passed} / 10</td>
          </tr>`).join('')}</tbody>
        </table>
      </div>
      <figcaption>${t('加速比先按目标配对计算，再取中位数。全流程包括候选生成、二值化、高度换算、初筛与 13 次仿真。补算其余 51 个候选后，M2 在 10 个目标上的最佳候选都已入围，但误差均超过 10%。','I computed speedup per target before taking the median. End-to-end timing includes generation, binarization, height conversion, screening and 13 simulations. Simulating the remaining 51 candidates later confirmed that M2’s best candidate made every shortlist, yet all ten missed the 10% cutoff.')}</figcaption>
    </figure>
    <div class="mx-links">${link('README.md#evaluation','开发集评估','Development results')}${link('results/b2.npz','候选存档','Candidate archive')}${link('verify.py','数据复算','Verification script')}</div>
  </section>`;
};
