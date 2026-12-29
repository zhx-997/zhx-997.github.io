'use strict';

// Illustrations and accompanying notes, [Chinese, English]. The catalog holds roles, dates and results.
const notes = {
  kwt: {
    image: 'schedule.svg',
    alt: ['Stream72 两种装载策略的周期对照','Stream72 load and compute schedule under two loading policies'],
    intro: [
      '蜂鸟 E203 通过自定义指令启动加速器，计算 KWT-1 前馈网络的第一层。我参与设计乘加单元，用 Design Compiler 完成逻辑综合，并检查不同工艺角下的关键路径。',
      'A custom instruction on the Hummingbird E203 starts the first linear layer of the KWT-1 feed-forward network. I worked on the multiply–accumulate unit, ran logic synthesis and analyzed timing across process corners.'
    ],
    section:['分组预取','Overlapping data transfer and computation'],
    note:[
      '赛后重构的 Stream72 可以在第一组数据到齐后开始计算，同时装载下一组。在相同的 4 × 16 阵列上，24 项任务的仿真吞吐量比全部装载后再计算提高了 48.19%。',
      'In my post-contest redesign, Stream72 starts computing as soon as the first group of data is ready. It fetches the next group in parallel. On the same 4 × 16 array, simulated throughput across 24 tasks rose by 48.19% over loading all data up front.'
    ],
    caption:[
      '以 worst 测试集第 0 层为例，首次读取从第 30,392 拍提前到第 6,241 拍，整层节省了 21,455 个周期。',
      'Layer 0 of the worst test set. The first read moved from cycle 30,392 to cycle 6,241, saving 21,455 cycles for this layer.'
    ],
    demo:['语音输入、数据装载与关键词识别','From speech input to keyword prediction'],
    extras:[['/figures/routing.png','整机布线图','System layout'],['/figures/interconnect.png','引脚局部','Pin detail']]
  },
  cpu: {
    image:'seven-load-branch.svg',
    alt:['七级流水线的加载与分支仿真波形','Load and branch waveform from the seven-stage pipeline'],
    intro:[
      '我带队完成了六级 RISC-V 处理器的设计，参与 RTL 编写、综合和布局布线。赛后，我把取指拆成请求和返回两级。七级版本在 RTL、综合后和布线后仿真中均通过了 23 组测试。',
      'I led the six-stage RISC-V processor project and worked on RTL, synthesis and physical design. After the contest I split instruction fetch into request and response stages. The seven-stage processor passed the same 23 programs in RTL, post-synthesis and post-route simulations.'
    ],
    section:['加载指令后的分支判断','A branch that depends on a load'],
    note:[
      '分支指令紧跟在加载指令后面，需要用到刚从内存读出的数。流水线停顿一拍，随后把访存结果直接送到分支比较器，提前一拍完成比较。',
      'A branch immediately after a load needs the value being read from memory. The pipeline stalls for one cycle, then forwards the result to the branch comparator one cycle before writeback.'
    ],
    caption:[
      '第 579 拍插入气泡。第 580 拍，访存返回的 171 已出现在比较器输入端。第 581 拍，加载指令提交。',
      'A bubble enters at cycle 579. At cycle 580 the comparator sees the loaded value, 171. The load retires at cycle 581.'
    ],
    demo:['一条加载指令在六级和七级流水线中的执行过程','Following a load through the six- and seven-stage pipelines'],
    extras:[['/figures/cpu117-wiring.svg','五层金属互连','Metal layers'],['/figures/seven-placement.svg','单元布局','Cell placement']]
  },
  distill: {
    image:'distillation.svg',english:'distillation-en.svg',
    alt:['三个教师网络的训练分支和学生网络推理路径','Three teachers, their training branches and the student inference path'],
    intro:[
      '我负责皮肤镜图像分类的轻量学生网络，和学长一起复现了 OrthKD 双教师蒸馏方法。团队用单个卷积网络参赛。赛后，我用三个教师网络做了分组蒸馏实验。',
      'I designed the student network for dermoscopic image classification and reproduced OrthKD with a senior student. Our competition entry used a single convolutional network. After the contest I tested a grouped distillation prototype with three teachers.'
    ],
    section:['训练时的三个分支','Three branches during training'],
    note:[
      '对每张输入图像，三个教师网络分别计算它和六张参照图的相似度。学生网络用一个分支学习三个教师的平均结果，另外两个分支学习各组与平均结果的差异。',
      'Each teacher compares the input with six reference images. One student branch learns the average similarity across the three teachers. Two other branches learn how each group differs from that average.'
    ],
    caption:[
      '训练时，投影层把 960 维特征映射成三组 6 维向量。导出时移除投影层，推理只运行约 420 万参数的 MobileNetV3-Large。',
      'The projection layer maps 960 features to three six-dimensional vectors. Export removes this layer, leaving a 4.2-million-parameter MobileNetV3-Large for inference.'
    ],
    demo:['皮肤镜取像与分类演示，画面使用模拟工作站和硅胶仿体。','Simulated dermoscopy workstation and classification using a silicone phantom.']
  },
  meta: {
    image:'b2-comparison.svg',english:'b2-comparison-en.svg',
    alt:['目标透射功率、38 号结构仿真功率和偏差最大的五个级次','Target and simulated power for candidate 38, with the five largest deviations'],
    intro:[
      '给定波长和 49 个衍射级次的目标透射功率，我用条件扩散模型生成超表面的单元结构。每个候选方案由一张 64 × 64 的二值图案和一个高度值组成。',
      'Given a wavelength and target power in 49 diffraction orders, I use a conditional diffusion model to generate optical metasurface unit cells. Each candidate consists of a 64 × 64 binary pattern and a height.'
    ],
    section:['800 nm 下的分光结果','Diffraction at 800 nm'],
    note:[
      '正向网络从 64 个候选中选出 13 个，我再用严格耦合波分析（RCWA）逐一仿真。图中对比了目标光斑和第 38 号结构的仿真光斑。圆点越大，该方向分到的功率越多。',
      'A forward model selects 13 of 64 candidates for rigorous coupled-wave analysis (RCWA). The left panel shows the target and the middle panel shows the simulation for candidate 38. Larger dots indicate more power in that direction.'
    ],
    caption:[
      '方框标出了偏差最大的 (2, −2) 级。目标功率占比为 10.31%，仿真值为 1.04%，相差 9.27 个百分点。',
      'The largest gap occurs in the boxed (2, −2) order. Its simulated power share was 1.04%, or 9.27 percentage points below the 10.31% target.'
    ],
    demo:['候选筛选与光路仿真','Candidate selection and simulated optical path']
  },
  model:{
    image:'geometry.svg',english:'geometry-en.svg',
    alt:['最长边中点与最小覆盖圆圆心的定位误差比较','Longest-side midpoint and smallest enclosing circle'],
    section:['测向后的搜索位置','Choosing where to search'],
    note:['在算例 C 中，三条测向边界围成了一个三角形。机器人停在最长边中点时，最远的顶点超出了 20 米探测范围。移到最小覆盖圆圆心后，三个顶点都进入了探测范围。','In case C, three bearing constraints enclose a triangle. A robot at the midpoint of its longest side misses one vertex with its 20 m detection radius. Moving to the center of the smallest enclosing circle puts all three vertices within reach.'],
    caption:['最远顶点与机器人的距离从 21.52 米降到 17.12 米。','The distance to the farthest vertex drops from 21.52 m to 17.12 m.']
  },
  pet:{
    image:'momotalk.svg',english:'momotalk-en.svg',
    alt:['桃信聊天窗口的两种本地通信路径','Two local communication paths for the MomoTalk chat window'],
    section:['桃信聊天窗口','The MomoTalk chat window'],
    note:['聊天窗口可以沿两条路径发送消息。一条通过本机 HTTP 接口连接插件，另一条通过标准输入和输出与 Codex CLI 通信。','The chat window can send a message to a local plugin over HTTP or talk to the Codex CLI through standard input and output.'],
    caption:['红色虚线标出回复返回聊天窗口的路径。','Dashed red arrows trace each reply back to the chat window.']
  }
};

// Render a linkable, bilingual page at each project's existing address.
module.exports = function article(p, {domain, text, esc}) {
  const {id,slug,title,meta,repo,report,proof,description,facts,movie,chapters}=p;
  const note=notes[id];
  const both=a=>text(a[1],a[0]);
  const fig='/figures/'+note.image;
  const alt=note.alt;
  const url=domain+'/research/'+slug+'/';
  const intro=note.intro||description;
  const link=(url,cn,en)=>'<a href="'+esc(url)+'">'+text(en,cn)+'</a>';
  const resources=[link(id==='cpu'?repo+'/tree/main/seven':repo,id==='cpu'?'七级版源码':'源码',id==='cpu'?'Seven-stage code':'Code')];
  if(proof)resources.push(link(repo+proof[2],proof[0],proof[1]));
  if(report&&report!==proof?.[2])resources.push(link(repo+report,id==='meta'?'架构':'技术文档',id==='meta'?'Architecture':'Documentation'));
  if(p.demo)resources.push(link(p.demo,'交互演示','Interactive demo'));
  if(movie)resources.push(link('#film','观看演示','Watch demo'));
  if(id==='pet')resources.push(link(repo+'/blob/main/HimariLive/Himari-Hands.mp4','键鼠联动','Keyboard demo'),link(repo+'#桃信','桃信说明','MomoTalk'),link(repo+'/blob/main/docs/media/Himari-Gestures.mp4','演示视频','Gestures'));
  const extra=(note.extras||[]).map(a=>link(...a));
  const rows=facts.map(([key,value,cn,detail])=>'<div><dt>'+text(key,cn)+'</dt><dd>'+text(value,detail)+'</dd></div>').join('\n');
  const times=(chapters||[]).map(([t,zh,en])=>'<button type="button" data-time="'+t+'">'+text(en,zh)+'</button>').join('');
  const demo=movie?`
    <figure id="film">
      <video controls playsinline muted preload="none" width="1280" height="720" poster="/journey/demo/${id}.jpg" src="/journey/demo/${id}.mp4" aria-describedby="film-caption"></video>
      <figcaption id="film-caption">${both(note.demo)}</figcaption>
      ${times?'<div class="refs">'+times+'</div>':''}
    </figure>`:'';
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title data-en="${esc(title[1])} · Haoxuan Zeng">${esc(title[0])} · 曾浩轩</title>
<meta name="description" content="${esc(intro[1])}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/journey/profile.css?v=projects2">
<link rel="stylesheet" href="/journey/article.css?v=projects2">
<script src="/journey/article.js?v=projects2"></script>
</head>
<body class="paper">
<header class="mast">
  <a href="/#${id}">← ${text('Haoxuan Zeng','曾浩轩')}<span class="return"> / ${p.selected?text('Selected Projects','代表项目'):text('Other Projects','其他项目')}</span></a>
  <button type="button" id="switch">${text('中文','English')}</button>
</header>
<main>
  <article>
    <h1>${both(title)}</h1>
    <p class="credit">${both(meta)}</p>
    <p class="lead">${both(intro)}</p>
    <div class="refs">${resources.join('\n      ')}</div>
    <section>
      <h2>${both(note.section)}</h2>
      <p>${both(note.note)}</p>
      <figure class="evidence">
        <a href="${fig}" target="_blank" rel="noopener"${note.english?' data-english="/figures/'+note.english+'"':''}><img src="${fig}" alt="${esc(alt[0])}" data-en="${esc(alt[1])}"></a>
        <figcaption>${both(note.caption)}</figcaption>
      </figure>
      ${extra.length?'<div class="refs">'+extra.join('')+'</div>':''}
    </section>${demo}
    <details>
      <summary>${text('Technical details','技术细节')}</summary>
      <dl class="spec">${rows}</dl>
    </details>
  </article>
</main>
<footer><a href="/#${id}">← ${text('Back to projects','返回项目列表')}</a><a href="${repo}">GitHub ↗</a></footer>
</body>
</html>
`;
};
