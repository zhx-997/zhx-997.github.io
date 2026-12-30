'use strict';
// E56, ISIC 2020 development set. Keep full precision for paired differences.
// See results/ablation.json (development) and results/paired_flags.json.
const arms = [
 // AUROC, AP, threshold, true positives, flags
 [0.7046840647397121,0.10632828738648029,0.0029868432320654392,47,2284],
 [0.718949904977207,0.12915604980626805,0.00008682211046107113,49,2418],
 [0.7039667358117927,0.1328607705600252,0.00014883847325108945,47,2246],
 [0.7074788527705667,0.12826853939028132,0.00016603847325313836,47,2240]
];
const contrasts = [
 // 95% interval, new detections, new misses, new false positives, cleared false positives
 [-0.01460919217946513,0.043006629406501344,3,1,226,94],
 [-0.03123251234014219,0.0012315288096181587,0,2,19,189],
 [-0.017270651153896806,0.024330006948849164,0,0,64,70]
];
const signed = (v, decimals=0)=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(decimals);
const repo = 'https://github.com/zhx-997/DermTriage/blob/981d298502f74685a33e71fa968f9fd5d07dd3ab/';

function schematic(mobile) {
 const lang=(zh,en)=>`<tspan data-lang="zh">${zh}</tspan><tspan data-lang="en">${en}</tspan>`;
 const id=mobile?'d14m':'d14w';
 const node=(x,y,w,title,note,kind='')=>`<g transform="translate(${x} ${y})" class="d14-node ${kind}">
 <rect width="${w}" height="62" rx="4"/><text x="${w/2}" y="25">${title}</text><text x="${w/2}" y="47">${note}</text></g>`;
 const wire=(d,tone='')=>`<path class="d14-wire ${tone}" d="${d}" marker-end="url(#${id}${tone})"/>`;
 const student='MobileNetV3-Large', x=lang('皮肤镜图像','Input image'), head=lang('二分类头','Classifier');
 const a=lang('投影 A','Projection A'), b=lang('投影 B','Projection B');
 const frozen=lang('冻结','Frozen'), pooled=lang('池化','Pooled');
 const top='ConvNeXt-Small', bottom='PanDerm';
 const supervision='d14-supervise';
 // Two geometries keep diagram labels readable without horizontal scrolling.
 const train=mobile?`
   ${wire('M106 54H81V102')}${wire('M246 54H271V102')}
   ${node(7,104,148,top,frozen)}${node(197,104,148,bottom,frozen)}
   ${wire('M81 166V208',supervision)}${wire('M271 166V208',supervision)}
   <text x="49" y="191" class="d14-term">MSE</text><text x="309" y="191" class="d14-term">1 − cos</text>
   ${node(7,210,127,a,'960 → 768')}${node(218,210,127,b,'960 → 768')}
   <path class="d14-brace" d="M134 235H156M196 235H218"/><text class="d14-term" x="176" y="240">cos²</text>
   ${wire('M176 389H70V274')}${wire('M176 389H282V274')}`:`
   ${wire('M159 173V59H213')}${wire('M159 173V287H213')}
   ${node(215,28,216,top,frozen+' · 768')}${node(215,256,216,bottom,frozen+' · 768')}
   ${wire('M431 59H554',supervision)}${wire('M431 287H554',supervision)}
   <text class="d14-term" x="493" y="48">MSE</text><text class="d14-term" x="493" y="276">1 − cos</text>
   ${node(556,28,162,a,'960 → 768')}${node(556,256,162,b,'960 → 768')}
   ${wire('M490 173V110H637V92')}${wire('M490 173V236H637V254')}
   <path class="d14-brace" d="M718 59H984V287H718"/>
   <text class="d14-term" x="851" y="48">cos²(A, B)</text><text class="d14-term" x="851" y="276">${lang('正交约束','Orthogonality')}</text>`;
 const line=mobile?'M176,85V298 M176,362V409 M176,473V513':'M125,173H213 M431,173H554 M718,173H801';
 const primary=mobile?`
   <g class="d14-input">${node(106,23,140,x,'224 × 224')}</g>
   ${node(76,300,200,student,pooled+' · 960','d14-student')}
   ${node(103,411,146,head,'960 → 2')}
   <text class="d14-score" x="176" y="537">MEL · softmax</text>`:`
   ${node(6,142,119,x,'224 × 224')}
   ${node(215,142,216,student,pooled+' · 960','d14-student')}
   ${node(556,142,162,head,'960 → 2')}
   ${node(803,142,148,'MEL','softmax','d14-student')}`;
 return `<svg class="${mobile?'d14-mobile':'d14-wide'}" viewBox="${mobile?'0 0 352 556':'0 0 996 346'}" aria-hidden="true">
 <defs>${['',supervision,'d14-main'].map((tone,i)=>`<marker id="${id}${tone}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="${['#777b76','#a54e2b','#236460'][i]}" d="M0 0L6 3 0 6Z"/></marker>`).join('')}</defs>
 <g class="d14-series">${line.split(' ').map(d=>wire(d,'d14-main')).join('')}<path class="d14-pulse" d="${line}" pathLength="100"/>${primary}</g>
 <g class="d14-training">${train}</g>
 </svg>`;
}

module.exports = function derm(text) {
 const ref=(file,en,zh)=>`<a href="${repo}${file}">${text(en,zh)} ↗</a>`;
 const changes=[text('Cross-entropy','标签交叉熵'),text('Class distillation','分类蒸馏'),text('Both feature losses','双路特征监督'),text('Orthogonality','正交约束')];
 const discussion=[
  text('Class distillation detected two more MEL images and added 132 false positives.','分类蒸馏多检出 2 张 MEL，误报增加 132 张。'),
  text('Both feature losses entered together. This comparison measures their joint effect.','两路特征监督同时加入，差值衡量两者的共同作用。'),
  text('Both models found the same 47 MEL images. The orthogonality term changed 134 non-MEL decisions.','两组检出的 47 张 MEL 完全相同。加入正交约束后，134 张非 MEL 图像的判断发生了变化。')
 ];
 const headings=['AUROC','AP',text('Threshold','阈值'),text('Detected','检出'),text('False positives','误报'),text('Flags / 100','每百张提示数')];
 const rows=arms.map(([auc,ap,cut,tp,flags],i)=>{
  const cells=[auc.toFixed(4),ap.toFixed(4),cut.toFixed(7),tp,(flags-tp).toLocaleString('en-US'),(flags/3091*100).toFixed(2)];
  return `<tr><th scope="row">M${i}</th><td>${i?'+ ':''}${changes[i]}</td>
   ${cells.map((v,j)=>`<td><span class="d14-small" aria-hidden="true">${headings[j]}</span>${v}</td>`).join('')}</tr>`;
 }).join('');
 const forest=contrasts.map(([lo,hi],i)=>{
  const diff=arms[i+1][0]-arms[i][0];
  const pos=n=>50+1000*n;
  return `<button type="button" class="d14-contrast" data-pair="${i}" aria-pressed="${i===2}">
   <span>M${i+1} − M${i}</span><span>${signed(diff,4)}</span>
   <span class="d14-plot" aria-hidden="true"><i style="left:${pos(lo)}%;width:${pos(hi)-pos(lo)}%"></i><b style="left:${pos(diff)}%"></b></span>
   <span>[${signed(lo,4)}, ${signed(hi,4)}]</span></button>`;
 }).join('');
 const pairs=contrasts.map(([, ,gain,miss,add,clear],i)=>`<div data-detail="${i}"${i===2?'':' hidden'}>
  <div class="d14-change">M${i} → M${i+1}　${changes[i+1]}</div>
  <dl class="d14-delta">
   <div><dt>${text('MEL detected','检出 MEL')}</dt><dd>${signed(gain-miss)}</dd><dd>${text(`${gain} gained · ${miss} missed`, `新检出 ${gain} · 新漏检 ${miss}`)}</dd></div>
   <div><dt>${text('False positives','误报')}</dt><dd>${signed(add-clear)}</dd><dd>${text(`${add} added · ${clear} cleared`, `新增 ${add} · 消除 ${clear}`)}</dd></div>
  </dl><div>${discussion[i]}</div></div>`).join('');
 return `
 <section id="architecture" class="d14">
  <h2>${text('Two teachers, one student','两个教师，一个学生')}</h2>
  <p>${text('For the dual-teacher experiment, I attached two projections to the pooled features of MobileNetV3-Large. One learns from ConvNeXt-Small and the other from a fine-tuned PanDerm. ConvNeXt also supplies soft class labels.','在双教师实验中，我从 MobileNetV3-Large 的池化特征引出两个投影分支，分别拟合 ConvNeXt-Small 和经过任务微调的 PanDerm 的特征。ConvNeXt-Small 还提供类别分布，指导学生分类。')}</p>
  <figure class="d14-arch" data-mode="train">
   <div class="d14-top"><span>${text('M3 · Dual-teacher distillation','M3 · 双教师蒸馏')}</span>
    <div>${['train','infer'].map((v,i)=>`<button type="button" data-stage="${v}" aria-pressed="${!i}">${i?text('Inference','独立推理'):text('Training','训练')}</button>`).join('')}</div>
   </div>
   <div class="d14-drawing">${schematic(false)}${schematic(true)}</div>
   <figcaption aria-live="polite">
    <div data-desc="train">${text('Dashed arrows show feature supervision. For A I used mean squared error, for B cosine distance. I penalized the squared cosine between A and B to discourage redundant projections.','虚线表示特征监督。A 路用均方误差，B 路用余弦距离。我把两路投影之间的余弦相似度平方加入损失，减少两路学习到的重复信息。')}</div>
    <div data-desc="infer" hidden>${text('Both projections run in parallel with the classifier. Export removes the projections and both teachers. The student alone maps a 224 × 224 image to two logits. The second softmax output is the uncalibrated MEL score.','两个投影层与分类头并联。导出时移除两个教师和两路投影。学生网络独立读取 224 × 224 图像，输出两个分类分数。取 softmax 的第二项作为未经临床校准的 MEL 分数。')}</div>
   </figcaption>
  </figure>
 </section>
 <section id="derm-ablation" class="d14">
  <h2>${text('What changed with each training objective?','四组消融实验')}</h2>
  <p>${text('All four runs started from the same student weights. Each took 960 updates in the same lesion order, drawing from 16,751 images of 8,162 lesions in HAM10000 and BCN20000. Each row adds one stage of supervision.','四组学生从同一份权重开始训练，按相同的病灶顺序各更新 960 次。训练集来自 HAM10000 和 BCN20000，共 8,162 个病灶、16,751 张图像。表中每组都在上一组的基础上增加训练目标。')}</p>
  <div class="d14-protocol">
   <div><strong>${text('ISIC 2020 · Patient split','ISIC 2020 · 按患者划分')}</strong>${text('All images of each patient stay in one partition.','同一患者的所有图像都归入同一集合。')}</div>
   <div><strong>${text('Calibration · 3,550 images','校准集 · 3,550 张')}</strong>${text('For each model, select the highest threshold detecting at least 63 of 69 MEL images.','每组分别选取在 69 张 MEL 中至少检出 63 张的最高阈值。')}</div>
   <div><strong>${text('Evaluation · 3,091 images','评估集 · 3,091 张')}</strong>${text('Keep each threshold fixed. Of 206 patients, 43 contributed the 53 MEL images.','固定各组阈值，比较 206 名患者的图像。其中 53 张 MEL 来自 43 名患者。')}</div>
  </div>
  <figure>
   <table class="d14-results">
    <thead><tr><th>${text('Run','组别')}</th><th>${text('Added objective','新增目标')}</th>${headings.map(h=>'<th>'+h+'</th>').join('')}</tr></thead>
    <tbody>${rows}</tbody>
   </table>
   <figcaption>${text('AUROC and average precision (AP) measure ranking. Counts are per image, with 53 MEL and 3,038 non-MEL images. A flag means the score reached the model’s threshold.','AUROC 和平均精度（AP）衡量图像排序表现。检出和误报按图像计数，分母分别为 53 张 MEL 和 3,038 张非 MEL。分数达到阈值就触发提示。')}</figcaption>
  </figure>
  <figure class="d14-panel">
   <div class="d14-forest">
    <div class="d14-change">${text('Select a comparison · Δ AUROC and 95% CI','点选相邻组 · AUROC 差值与 95% 置信区间')}</div>
    ${forest}
    <div class="d14-axis" aria-hidden="true"><span>−0.05</span><span>0</span><span>+0.05</span></div>
   </div>
   <div class="d14-readout" aria-live="polite" aria-atomic="true">${pairs}</div>
  </figure>
  <p>${text('All three 95% intervals include zero. M1 detected the most MEL images, 49 of 53, and flagged 78.23 images per 100. M3 flagged the fewest, 72.47 per 100.','三组 AUROC 差值的置信区间均包含零。M1 检出的 MEL 图像最多（49/53），每百张图像提示 78.23 张。M3 的提示数最少，每百张提示 72.47 张。')}</p>
  <details open>
   <summary>${text('Loss weights and paired bootstrap','损失权重与配对重采样')}</summary>
   <p>${text('M0 uses 0.2 × cross-entropy. M1 adds 0.4 × T² × KL at T = 3. M2 adds 0.2 × MSE and 0.1 × cosine distance. M3 adds 0.1 × cos²(A, B).','M0 使用 0.2 × 交叉熵。M1 增加 0.4 × T² × KL 散度，温度 T = 3。M2 增加 0.2 × 均方误差和 0.1 × 余弦距离。M3 增加 0.1 × cos²(A, B)。')}</p>
   <p>${text('The prespecified targets were at least 90% sensitivity and at most 50 flags per 100 images. Each of 2,000 bootstrap samples draws 206 patients with replacement. All four models use the same sampled images. The endpoints are the 2.5th and 97.5th percentiles of paired image-level AUROC differences. These reflect variation across patients for a single training run per model. Differences use unrounded scores.','评估预设的两个目标是检出率至少 90%、每百张提示数至多 50 张。每次有放回地抽取 206 名患者，保留每位患者的全部图像。四个模型使用同一批抽样结果，按图像计算 AUROC，再取相邻组之差。重复 2,000 次后，用第 2.5 和第 97.5 百分位数作为区间两端。每组仅训练一次，区间反映患者抽样的波动。差值按未舍入的 AUROC 计算。')}</p>
  </details>
  <div class="d14-sources">${ref('results/ablation.json','Run data','实验数据')}${ref('results/paired_flags.json','Paired counts','逐图配对')}${ref('derm/evaluate.py','Evaluation code','评估代码')}${ref('docs/experiments.md','Protocol','实验设计')}</div>
 </section>`;
};
