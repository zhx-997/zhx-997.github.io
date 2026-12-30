/* DermTriage · grouped prototype. Data copied from results/stage_trace.json
 * and docs/application/phantom.json. Teacher order and mixing follow
 * results/grouped_training.json and derm/grouped.py. All data stay local. */
(() => {
  'use strict';
  const root = document.querySelector('#play[data-lab="derm"]');
  if (!root || root.querySelector('.dm-chapter')) return;
  const image = new URL('derm-phantom.png', document.currentScript.src).href;
  const $ = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const tr = (zh, en) => document.documentElement.lang === 'en' ? en : zh;
  const repo = 'https://github.com/zhx-997/DermTriage/blob/main/';
  const teachers = ['ConvNeXt-Small','ConvNeXt-Tiny','PanDerm Base'];
  const {cosines, updates, layers, logits} = {"cosines":[[0.5997353792190552,-0.34315335750579834,0.16723060607910156,0.6433380842208862,-0.11606533825397491,0.4429323077201843],
    [0.39080584049224854,-0.15848428010940552,0.08830489963293076,0.3443479537963867,0.012132834643125534,0.3927503824234009],
    [0.7956780195236206,0.8541139364242554,0.8474513292312622,0.8108803033828735,0.798623263835907,0.8072348237037659]],
  "updates":[[4.620948791503906,29.999290466308594,4.999999523162842,0.6084415912628174,3.715125560760498,0.2540949285030365,0.03131387010216713,0.011972665786743164],
    [2.253892183303833,28.133342742919922,4.999999523162842,0.2919531762599945,1.7072339057922363,0.21952350437641144,0.01670323871076107,0.018478436395525932],
    [2.912167549133301,22.481077194213867,4.999999523162842,0.48877841234207153,2.219373941421509,0.1644434779882431,0.025322312489151955,0.014249647967517376],
    [3.2843775749206543,46.565250396728516,5,0.48439350724220276,2.583312511444092,0.16521018743515015,0.02452149987220764,0.026939749717712402],
    [2.4748435020446777,16.5731143951416,4.999999523162842,0.47446903586387634,1.7867116928100586,0.17925724387168884,0.024302102625370026,0.010103599168360233],
    [0.960110068321228,12.419950485229492,5,0.08961173892021179,0.7145527601242065,0.12746284902095795,0.011375044472515583,0.01710759848356247]],
  "layers":[[1,112,16,[100,98,98,98,98,99,99,93,92,92,93,91,91,93,93,92,98,94,91,91,92,93,94,99,93,89,92,92,93,94,96,91,90,91,92,93,91,93,91,91,91,92,93,91,91,91,91,91,93]],
    [3,56,24,[80,81,83,78,80,80,80,72,78,75,88,78,75,76,78,79,83,90,89,84,73,78,76,95,89,100,87,75,76,81,92,91,90,78,81,82,71,84,78,79,75,76,78,78,78,80,79,73,79]],
    [6,28,40,[83,77,80,80,75,76,81,76,75,69,73,71,71,70,75,68,88,100,88,81,72,76,73,85,99,95,77,73,73,76,82,95,87,71,69,79,73,77,74,72,66,75,83,75,80,76,81,81,86]],
    [12,14,112,[64,47,53,51,58,54,57,53,49,53,63,52,48,52,55,55,77,80,65,59,57,52,61,74,100,80,63,52,51,58,85,82,74,55,56,58,49,73,68,54,52,48,61,52,45,47,55,53,54]],
    [16,7,960,[14,10,15,17,12,12,9,12,14,21,22,26,18,14,12,21,55,60,51,40,17,15,54,79,91,100,66,21,10,59,59,28,41,32,14,13,13,36,12,23,19,11,13,11,8,11,13,13,18]]],
  "logits":[1.6629421710968018,-1.5726814270019531]};
  const sum = a => a.reduce((n,v)=>n+v,0);
  const fmt = (v,n=3) => v.toFixed(n===4 && v!==0 && Math.abs(v)<.0001 ? 6 : n).replace('-', '−');
  const rowMeans = cosines.map(row => sum(row)/6);
  const centered = cosines.map((row,i) => row.map(v => v - rowMeans[i]));
  const norms = centered.map(row => Math.hypot(...row));
  const profiles = centered.map((row,i)=>row.map(v => v / Math.max(norms[i], 1e-6)));
  const score = 1/(1+Math.exp(logits[0]-logits[1]));
  const refs = [0,1,2,3,4,5];
  let ref = 1, aligned = true, weight = 10, batch = 0, layer = 4;
  const style = document.createElement('style');
  style.textContent = `
#play[data-lab=derm]{--dm-ink:#191917;--dm-rule:#d8d7d0;--dm-sub:#565752;--dm-p:#236460;--dm-n:#a54e2b;--dm-pad:clamp(18px,2.6vw,34px);color:var(--dm-ink);font-variant-numeric:tabular-nums}
#play .dm-chapter{scroll-margin-top:84px}
#play .dm-chapter+.dm-chapter{margin-top:clamp(40px,6vw,86px);padding-top:clamp(38px,5vw,62px);border-top:1px solid var(--dm-rule)}
#play[data-lab=derm] h2{font:410 clamp(2rem,3.4vw,3rem)/1.14 var(--serif);letter-spacing:-.025em;margin:0 0 16px}
html[lang=zh-CN] #play[data-lab=derm] h2{font:500 clamp(1.55rem,2.5vw,2.2rem)/1.36 var(--serif);letter-spacing:0}
#play .dm-chapter p{max-width:84ch;color:#32332f;line-height:1.8;text-wrap:pretty;margin:0}
#play .dm-chapter .dm-fine{font-size:.9rem;color:var(--dm-sub);line-height:1.65}
#play .dm-fine a{color:inherit;text-decoration:underline}
#play .dm-chapter button{color:inherit;border:1px solid var(--dm-ink);background:transparent;font:inherit;font-size:.92rem;cursor:pointer;padding:8px 13px;line-height:1.4;border-radius:3px;min-height:39px}
#play .dm-chapter button:hover{background:#f0efe9;text-decoration:none}
#play .dm-chapter button[aria-pressed=true]{color:white;background:var(--dm-ink)}
#play .dm-chapter :is(button,input):focus-visible{outline:2px solid var(--dm-n);outline-offset:3px}
#play .dm-line{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:9px}
#play .dm-controls{display:flex;align-items:center;flex-wrap:wrap;gap:7px}
#play .dm-frame{border:1px solid var(--dm-rule);background:#fff;margin:24px 0 13px}
#play .dm-split{display:grid;grid-template-columns:1fr 1.16fr}
#play .dm-panel{padding:var(--dm-pad);min-width:0}
#play .dm-panel+.dm-panel{border-left:1px solid var(--dm-rule)}
#play .dm-photo{display:grid;grid-template-columns:minmax(100px,16%) minmax(0,1fr);gap:var(--dm-pad);align-items:center}
#play .dm-photo img{display:block;width:100%;aspect-ratio:1;object-fit:contain;height:auto}
#play .dm-photo .dm-fine{text-align:center;margin-top:9px}
#play .dm-table{font-size:.93rem;line-height:1.45;border:0;border-collapse:collapse;width:100%;margin:16px 0;text-align:right}
#play .dm-table :is(th,td){font-weight:400;padding:10px 0;color:inherit;border:0;text-align:right;vertical-align:middle}
#play .dm-table :is(th,td):first-child{text-align:left;padding-right:5px}
#play .dm-table tr{border-bottom:1px solid var(--dm-rule)}
#play .dm-table thead th{font-size:.86rem;color:var(--dm-sub)}
#play .dm-matrix{table-layout:fixed}
#play .dm-matrix th:first-child{width:25%}
#play .dm-matrix :is(th,td):not(:first-child){text-align:center}
#play .dm-matrix button{width:82%;min-width:0;border-color:transparent;padding:4px}
#play .dm-matrix td{font-size:clamp(.77rem,1.2vw,.94rem)}
#play .dm-matrix td[data-active]{background:#f1f0eb}
#play .dm-strip{display:block;margin:5px auto 0;height:6px;position:relative;width:84%;background:linear-gradient(90deg,transparent calc(50% - .5px),#999 0,#999 calc(50% + .5px),transparent 0)}
#play .dm-strip i{display:block;position:absolute;height:100%}
#play .dm-em{font:450 clamp(1.9rem,3.4vw,2.85rem)/1.1 var(--serif);letter-spacing:-.02em;display:block;margin:8px 0}
#play .dm-chapter .dm-ref{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin:10px 0 22px}
#play .dm-ref button{padding:4px}
#play .dm-slider{width:100%;margin:12px 0;accent-color:var(--dm-ink);cursor:pointer}
#play .dm-status{padding-top:14px;margin-top:12px;border-top:1px solid var(--dm-rule)}
#play .dm-chart{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;align-items:end;margin-top:22px}
#play .dm-chart button{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:9px;min-width:0;padding:5px;border-color:transparent;border-radius:0;height:162px}
#play .dm-chart i{display:block;width:84%;height:var(--height);background:var(--dm-p)}
#play .dm-chart button[aria-pressed=true]{background:#f2f1eb;color:inherit;border-color:var(--dm-ink)}
#play .dm-chart button[aria-pressed=true] i{background:var(--dm-ink)}
#play .dm-bars td:nth-child(2){width:36%}
#play .dm-bars i{display:block;background:var(--dm-p);height:7px;min-width:1px}
#play .dm-maps{display:grid;grid-template-columns:repeat(5,1fr);gap:clamp(5px,1.25vw,18px);margin:16px 0 24px}
#play .dm-maps button{border-color:transparent;min-width:0;padding:clamp(3px,1vw,10px);border-radius:0}
#play .dm-map{display:grid;grid-template-columns:repeat(7,1fr);aspect-ratio:1;margin-bottom:10px}
#play .dm-map i{display:block}
#play .dm-legend{height:8px;width:6em;display:inline-block;background:linear-gradient(90deg,#f2ece3,#1a5757);margin:0 8px}
#play .dm-out{display:grid;grid-template-columns:1fr 1.15fr;gap:var(--dm-pad);align-items:center;border-top:1px solid var(--dm-rule);padding-top:20px}
#play .dm-chapter .dm-eq{font-family:var(--serif);font-size:clamp(1.12rem,2.2vw,1.48rem);line-height:1.5;color:var(--dm-ink);margin:7px 0}
#play .dm-chapter .dm-block{margin-top:16px}
@media(max-width:940px){
 #play .dm-photo{display:block}
 #play .dm-photo figure{display:flex;gap:16px;align-items:center;margin-bottom:18px}
 #play .dm-photo img{width:84px}
 #play .dm-photo .dm-fine{text-align:left;margin-top:0}
 #play .dm-split{grid-template-columns:1fr}
 #play .dm-panel+.dm-panel{border-left:0;border-top:1px solid var(--dm-rule)}
}
@media(max-width:620px){
 #play[data-lab=derm]{--dm-pad:14px}
 #play .dm-matrix th:first-child{width:13%}
 #play .dm-matrix :is(th,td){font-size:clamp(.61rem,2.6vw,.88rem);letter-spacing:-.02em}
 #play .dm-matrix button{width:98%;padding:0}
 #play .dm-wide{display:none}
 #play .dm-chapter .dm-small{display:block;font-size:.8rem}
 #play .dm-out{grid-template-columns:1fr}
 #play .dm-table:not(.dm-matrix) :is(th,td){font-size:.82rem}
 #play .dm-maps button{font-size:.75rem}
 #play .dm-maps{gap:1px;margin-left:-6px;margin-right:-6px}
 #play .dm-chapter .dm-controls button{padding:6px 10px;font-size:.82rem}
 #play .dm-chart{gap:2px}
}
@media(min-width:621px){#play .dm-small{display:none}}
@media print{#play .dm-frame{break-inside:avoid}#play .dm-chapter{break-before:auto}#play .dm-slider{display:none}}
`;
  document.head.append(style);
  function render() {
    const reference = tr('参照图','Reference');
    const button = i => `<button type="button" data-ref="${i}" aria-label="${reference} ${i+1}">${i+1}</button>`;
    const link = (file,zh,en) => `<a href="${repo}${file}">${tr(zh,en)} ↗</a>`;
    const lossLabels = tr(['真实标签','类别蒸馏','共享特征','分组特征','正交约束'],['Class labels','Soft labels','Shared features','Group features','Orthogonality']);
    root.innerHTML = `
    <div class="dm-chapter">
      <h2>${tr('让三个教师看同一张图','One image, three teachers')}</h2>
      <p>${tr('赛后，我在双教师架构中加入了 ConvNeXt-Tiny。三个教师各输出 768 个特征值，同一位置的数值在不同网络里可能指向不同的特征。我从六个不同病灶各选一张参照图，让每个网络都回答同一个问题——输入图像和这六张图分别有多像？','After the competition, I added ConvNeXt-Tiny as a third teacher. All three produce 768 features, but the same coordinate can mean different things to each network. I picked one reference image from each of six distinct lesions and asked all three teachers the same question. How similar is the input to each reference?')}</p>
      <div class="dm-frame dm-panel dm-photo">
        <figure><img src="${image}" loading="lazy" alt="${tr('工作站拍摄效果的硅胶仿体渲染图','Rendered view of the silicone phantom')}" width="224" height="224"><figcaption class="dm-fine">${tr('仿体输入图','Phantom input')}<br>224 × 224 RGB</figcaption></figure>
        <div>
          <div class="dm-line">
            <div class="dm-controls"><button type="button" data-profile="0">${tr('余弦相似度','Raw cosine')}</button><button type="button" data-profile="1">${tr('对齐后','Aligned')}</button></div>
            <span class="dm-fine">${tr('点列号选择参照图','Select a reference by column')}</span>
          </div>
          <table class="dm-table dm-matrix">
            <thead><tr><th scope="col">${tr('教师','Net')}</th>${refs.map(i=>`<th scope="col">${button(i)}</th>`).join('')}</tr></thead>
            <tbody>${teachers.map((name,i)=>`<tr><th scope="row"><span class="dm-wide">${name}</span><span class="dm-small">T${i+1}</span></th>${refs.map(j=>`<td data-r="${i}" data-c="${j}"></td>`).join('')}</tr>`).join('')}</tbody>
          </table>
          <div class="dm-fine dm-small">${teachers.map((n,i)=>'T'+(i+1)+' '+n).join(' · ')}</div>
          <div id="dm-read" aria-live="polite"></div>
        </div>
      </div>
      <p class="dm-fine">${tr('对齐时，先从每行的六个值中减去该行均值，再除以中心化向量的长度。条形向右表示正值，向左表示负值。','To align the rows, subtract each row’s mean, then divide by the length of the centered row. Bars extend to the right for positive values and to the left for negative values.')} ${link('results/stage_trace.json','原始记录','Source trace')}</p>
    </div>
    <div class="dm-chapter" id="derm-groups">
      <h2>${tr('学生要学哪些差异？','Which differences should the student learn?')}</h2>
      <p>${tr('我用三个教师的均值作为共享目标，再把教师分成两组。第一组更依赖两个 ConvNeXt，第二组更依赖 PanDerm。每组只保留高于共享目标的部分。选中任一参照图，试着调整 PanDerm 的分配比例。','The mean of the three aligned values is the shared target. Group A emphasizes the two ConvNeXt models, and group B emphasizes PanDerm. Each group keeps only the part of its weighted mean above the shared target. Pick a reference and change how PanDerm is split between the groups.')}</p>
      <div class="dm-frame dm-split">
        <div class="dm-panel">
          <div class="dm-line"><span>${tr('参照图','Reference')}</span><span id="dm-status" class="dm-fine"></span></div>
          <div class="dm-ref">${refs.map(button).join('')}</div>
          <table class="dm-table">
            <thead><tr><th>${tr('教师','Teacher')}</th><th>${tr('对齐值','Aligned')}</th><th>${tr('A 组','A')}</th><th>${tr('B 组','B')}</th></tr></thead>
            <tbody id="dm-coeff"></tbody>
          </table>
          <label for="dm-weight" class="dm-line">${tr('PanDerm 分给 A 组的比例','PanDerm share assigned to A')} <b id="dm-share"></b></label>
          <input type="range" id="dm-weight" min="0" max="100" step="1" value="${weight}" class="dm-slider">
          <div class="dm-line"><span class="dm-fine">${tr('原型采用 10% / 90%','Original split 10% / 90%')}</span><button type="button" id="dm-reset">${tr('恢复原值','Reset split')}</button></div>
        </div>
        <div class="dm-panel" aria-live="polite">
          <div class="dm-fine" id="dm-selection"></div>
          <div id="dm-shared" class="dm-em"></div>
          <div class="dm-fine" id="dm-average"></div>
          <table class="dm-table">
            <thead><tr><th>${tr('组别','Group')}</th><th>${tr('加权均值','Mean')}</th><th>${tr('偏差','Difference')}</th><th>${tr('学习目标','Target')}</th></tr></thead>
            <tbody id="dm-target"></tbody>
          </table>
          <p id="dm-difference"></p>
        </div>
      </div>
      <p class="dm-fine">${tr('每组先对分配比例按列归一化，再加权求和。修改比例只重算这张仿体图的训练目标，下面的训练回放沿用原始配置。','Each group divides its column of weights by the column sum. Adjusting the split recalculates targets for this phantom only. The training replay below uses the original run.')} ${link('derm/grouped.py','分组实现','Grouping code')}</p>
    </div>
    <div class="dm-chapter" id="derm-training">
      <h2>${tr('回放六次参数更新','Replay six training updates')}</h2>
      <p>${tr('训练时，我从学生网络的 960 维特征引出一个线性层，输出 18 个值。每六个值组成一组，分别拟合共享目标、A 组目标和 B 组目标。分类头同时学习数据集标签和 ConvNeXt-Small 给出的类别分布。','During training, a linear layer maps the student’s 960 features to 18 values. Three sets of six fit the shared target and the targets for A and B. In parallel, the classifier learns both the dataset labels and the class distribution produced by ConvNeXt-Small.')}</p>
      <div class="dm-frame dm-split">
        <div class="dm-panel">
          <div class="dm-line"><span>${tr('总损失','Total loss')}</span><span class="dm-fine" id="dm-step"></span></div>
          <output id="dm-loss" class="dm-em"></output>
          <div class="dm-chart">${updates.map(([loss],i)=>`<button type="button" data-step="${i}" aria-label="${tr('第 '+(i+1)+' 次更新','Update '+(i+1))} · ${fmt(loss,4)}"><i style="--height:${loss/5*80}%"></i>${i+1}</button>`).join('')}</div>
          <div class="dm-line dm-fine dm-status"><span>${tr('点击柱形查看当批损失','Select a bar to inspect a batch')}</span><span>${tr('每批 4 张','Batch size 4')}</span></div>
        </div>
        <div class="dm-panel">
          <span>${tr('五项损失的加权贡献','Weighted contributions to loss')}</span>
          <table class="dm-table dm-bars"><tbody>${lossLabels.map((name,i)=>`<tr><th scope="row">${name}</th><td><i></i></td><td></td></tr>`).join('')}</tbody></table>
          <p class="dm-fine" id="dm-grad"></p>
        </div>
      </div>
      <p class="dm-fine">${tr('原型从 HAM10000 训练集中选取 10 个病灶的 12 张图像，训练两轮。柱高表示当批的训练损失。正交项惩罚有效分支间的平方余弦相似度，鼓励各分支学习不同信息。','The prototype used 12 images of 10 lesions from the HAM10000 training split over two epochs. Bar heights show training loss for each batch. The orthogonality term penalizes squared cosine similarity between active branches to discourage redundancy.')} ${link('derm/losses.py','损失函数','Loss code')}</p>
    </div>
    <div class="dm-chapter" id="derm-inference">
      <h2>${tr('只留下学生网络','What runs after export?')}</h2>
      <p>${tr('导出模型时，我移除了三个教师、参照图特征和含 17,298 个参数的投影层。输入开头那张仿体图，独立运行 MobileNetV3-Large，下面五幅图展示同一次前向计算中不同层的响应。','Export drops the three teachers, the reference features and the 17,298-parameter projection. These five maps come from a single pass through MobileNetV3-Large on the same phantom image shown above.')}</p>
      <div class="dm-frame dm-panel">
        <div class="dm-line"><span>${tr('点击查看各层输出','Select a feature map')}</span><span class="dm-fine">0 <span class="dm-legend"></span> 100%</span></div>
        <div class="dm-maps">${layers.map(([index,width,channels,values],i)=>`<button type="button" data-layer="${i}" aria-label="${tr('特征层','Feature layer')} ${index}"><span class="dm-map" aria-hidden="true">${values.map(v=>`<i style="background:rgb(${Math.round(242-2.16*v)},${Math.round(236-1.49*v)},${Math.round(227-1.4*v)})"></i>`).join('')}</span>${width}²</button>`).join('')}</div>
        <div class="dm-out">
          <div aria-live="polite"><div id="dm-idx" class="dm-fine"></div><div id="dm-shape" class="dm-em"></div><span id="dm-bin" class="dm-fine"></span></div>
          <div>
            <div class="dm-fine">${tr('最终分类头 · 两个原始分数','Final classifier · two logits')}</div>
            <div class="dm-eq">softmax(${fmt(logits[0],4)}, ${fmt(logits[1],4)}) → MEL ${fmt(score,4)}</div>
            <span class="dm-fine">${tr('MEL 取第二类的输出。此处使用硅胶仿体，分数未经临床校准，仅用于展示计算过程。','MEL is the second softmax output. This uncalibrated score on a silicone phantom illustrates the computation only.')}</span>
          </div>
        </div>
      </div>
      <p class="dm-fine">${tr('每层分成 7 × 7 个区域，颜色表示区域内所有通道和像素的均方根值占本层最大值的比例。各层独立归一化。','Each map has 7 × 7 bins. Color shows the root mean square over channels and pixels in a bin as a fraction of the maximum in that layer. Each layer has its own scale.')} ${link('docs/application/phantom.json','逐层记录','Feature data')}</p>
    </div>`;
    all('[data-profile]').forEach(el=>el.onclick=()=>{aligned=el.dataset.profile==='1'; showReferences()});
    all('[data-ref]').forEach(el=>el.onclick=()=>{ref=+el.dataset.ref; showReferences(); showGroups()});
    $('#dm-weight').oninput=e=>{weight=+e.target.value; showGroups()};
    $('#dm-reset').onclick=()=>{weight=10; $('#dm-weight').value=weight; showGroups()};
    all('[data-step]').forEach(el=>el.onclick=()=>{batch=+el.dataset.step; showTraining()});
    all('[data-layer]').forEach(el=>el.onclick=()=>{layer=+el.dataset.layer; showLayer()});
    showReferences();
    showGroups();
    showTraining();
    showLayer();
  }
  function choose(key,value) {
    all('[data-'+key+']').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset[key]===value)));
  }
  function showReferences(){
    choose('ref',ref);
    choose('profile',+aligned);
    all('.dm-matrix td').forEach(el=>{
      const i=+el.dataset.r, j=+el.dataset.c, v=(aligned?profiles:cosines)[i][j];
      el.toggleAttribute('data-active',j===ref);
      el.innerHTML=fmt(v)+'<span class="dm-strip"><i style="width:'+Math.abs(v)*50+'%;'+(v<0?'right:50%;background:var(--dm-n)':'left:50%;background:var(--dm-p)')+'"></i></span>';
    });
    const eq='('+fmt(cosines[2][ref],4)+' − '+fmt(rowMeans[2],4)+') / '+fmt(norms[2],4)+' ≈ '+fmt(profiles[2][ref],4);
    $('#dm-read').innerHTML=`<div class="dm-fine dm-block">PanDerm · ${tr('参照图','Reference')} ${ref+1} · ${tr('中心化与归一化','Center and normalize')}</div><div class="dm-eq">${eq}</div>`;
  }
  function showGroups(){
    const a=[.9,.8,weight/100], b=a.map(x=>1-x);
    const z=profiles.map(row=>row[ref]), c=sum(z)/3;
    const means=[a,b].map(coef=>sum(coef.map((w,i)=>w*z[i]))/sum(coef));
    const delta=means.map(m=>m-c);
    const targets=delta.map(d=>Math.max(0,d));
    $('#dm-coeff').innerHTML=teachers.map((name,i)=>`<tr><th scope="row">${name}</th><td>${fmt(z[i])}</td><td>${Math.round(a[i]*100)}%</td><td>${Math.round(b[i]*100)}%</td></tr>`).join('');
    $('#dm-share').textContent=weight+'%';
    $('#dm-status').textContent=weight===10 ? tr('原型配置','Original run') : tr('自定义演算','Custom example');
    $('#dm-selection').textContent=tr('参照图 '+(ref+1)+' · 共享目标','Reference '+(ref+1)+' · Shared target');
    $('#dm-shared').textContent=fmt(c,4);
    $('#dm-average').textContent='('+z.map(v=>v<0?'('+fmt(v,4)+')':fmt(v,4)).join(' + ')+') / 3';
    $('#dm-target').innerHTML=['A','B'].map((name,i)=>`<tr><th scope="row">${name}</th><td>${fmt(means[i],4)}</td><td>${fmt(delta[i],4)}</td><td><b>${fmt(targets[i],4)}</b></td></tr>`).join('');
    const k=targets[0]>0?0:1, group='AB'[k], other='BA'[k];
    $('#dm-difference').textContent=tr(group+' 组比共享目标高出 '+fmt(targets[k],4)+'，学生学习这部分差异。'+other+' 组的偏差为负，目标取 0。','Group '+group+' exceeds the shared target by '+fmt(targets[k],4)+'. The student learns that difference. Group '+other+' falls below the shared target, so its target is zero.');
  }
  function showTraining(){
    choose('step',batch);
    const [loss,norm,clip,...values]=updates[batch], epoch=1+Math.floor(batch/3);
    $('#dm-step').textContent=tr('第 '+epoch+' 轮 · 第 '+(batch+1)+' 次更新','Epoch '+epoch+' · Update '+(batch+1)+' of 6');
    $('#dm-loss').textContent=fmt(loss,4);
    all('.dm-bars tr').forEach((row,i)=>{
      row.querySelector('i').style.width=values[i]/loss*100+'%';
      row.lastElementChild.textContent=fmt(values[i],4);
    });
    $('#dm-grad').textContent=tr('条长表示每项占本批总损失的比例。本批梯度范数从 '+fmt(norm,2)+' 裁剪至 '+fmt(clip,2)+'。','Bars show each term’s share of this batch’s total. The gradient norm was clipped from '+fmt(norm,2)+' to '+fmt(clip,2)+'.');
  }
  function showLayer(){
    choose('layer',layer);
    const [index,width,channels,values]=layers[layer], bin=width/7, peak=values.indexOf(100);
    const row=1+Math.floor(peak/7), col=1+peak%7;
    $('#dm-idx').textContent='features['+index+'] · '+tr('宽 × 高 × 通道数','Width × height × channels');
    $('#dm-shape').textContent=width+' × '+width+' × '+channels;
    $('#dm-bin').textContent=tr('每格覆盖 '+bin+' × '+bin+' 个位置。响应最强的格子在第 '+row+' 行、第 '+col+' 列。','Each bin covers '+bin+' × '+bin+' positions. Peak response is at row '+row+', column '+col+'.');
  }
  new MutationObserver(render).observe(document.documentElement,{attributeFilter:['lang']});
  render();
})();
