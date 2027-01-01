'use strict';

// Illustrations and accompanying notes, [Chinese, English]. The catalog holds roles, dates and results.
const notes = {
  kwt: {
    image: 'schedule.svg',
    alt: ['Stream72 两种装载策略的周期对照','Stream72 load and compute schedule under two loading policies'],
    section:['分组预取与双缓冲','Prefetching and double buffering'],
    note:[
      '输入和第一组权重写入共享 SRAM 后，阵列即可开始取数。权重和结果各用两页局部存储器。阵列计算第 1 组时，DMA 通过同一条 32 位总线写回第 0 组结果，再预取第 2 组权重。计算和两次传输都完成后，控制器切换存储页。',
      'The first read can start as soon as the inputs and the first weight group reach shared SRAM. Weights and results each use two local buffers. While the array processes group 1, the DMA engine writes back group 0 and fetches the weights for group 2 over the same 32-bit bus. The controller swaps buffers once computation and both transfers finish.'
    ],
    caption:[
      '以 worst 测试集第 0 层为例，首次读取从第 30,392 拍提前到第 6,241 拍，整层节省了 21,455 个周期。',
      'Layer 0 of the worst test set. The first read moved from cycle 30,392 to cycle 6,241, saving 21,455 cycles for this layer.'
    ],
    demo:['语音输入、数据装载与关键词识别','From speech input to keyword prediction'],
    gallery:['布线与引脚','Routing and pins'],
    extras:[
      ['routing.png',1568,1568,'蜂鸟 E203 与 Stream72 布线图 · M2、M3、M5','E203 and Stream72 routing · M2, M3 and M5'],
      ['interconnect.png',1568,896,'加速器西侧 g_rdata[0] 引脚附近的 14 × 8 µm 区域。深蓝色方块是连接 M4 和 M5 的过孔。','A 14 × 8 µm area around g_rdata[0] on the west side of the accelerator. Dark blue squares mark vias between M4 and M5.']
    ]
  },
  cpu: {
    image:'seven-load-branch.svg',
    alt:['七级流水线的加载与分支仿真波形','Load and branch waveform from the seven-stage pipeline'],
    section:['加载指令后的分支判断','A branch that depends on a load'],
    note:[
      '分支指令紧跟在加载指令后面，需要用到刚从内存读出的数。流水线停顿一拍，随后把访存结果直接送到分支比较器，提前一拍完成比较。',
      'A branch immediately after a load needs the value being read from memory. The pipeline stalls for one cycle, then forwards the result to the branch comparator one cycle before writeback.'
    ],
    caption:[
      '第 579 拍插入气泡。第 580 拍，访存返回的 171 已出现在比较器输入端。第 581 拍，加载指令提交。',
      'A bubble enters at cycle 579. At cycle 580 the comparator sees the loaded value, 171. The load retires at cycle 581.'
    ],
    demo:['同一条加载指令在六级和七级流水线中的执行过程。片中七级版图取自初版。','A load through both pipelines. The film uses the original seven-stage layout.'],
    gallery:['七级版的布局与布线','Placement and routing of the seven-stage core'],
    extras:[
      ['seven-placement.svg?v=rv40a',1320,605,'40 条指令版的单元布局。版图边长 517.985 µm，核心区利用率 45.71%。','Cell placement for the 40-instruction core. The die measures 517.985 µm on each side, with 45.71% core utilization.'],
      ['cpu117-wiring.svg',1240,1040,'初版七级核中，反相器 _6091_ 周围 50 × 50 µm 区域的五层金属互连。图中拉开了层间距，便于查看各层走线。','Metal layers M1 through M5 around inverter _6091_ on the original seven-stage core. The window measures 50 × 50 µm. Vertical spacing is exaggerated to show the routing.']
    ]
  },
  distill: {
    image:'distillation.svg',english:'distillation-en.svg',
    alt:['三个教师网络的训练分支和学生网络推理路径','Three teachers, their training branches and the student inference path'],
    section:['赛后扩展 · 三教师分组蒸馏','After the contest · Three-teacher distillation'],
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
    section:['800 nm 下的分光结果','Diffraction at 800 nm'],
    note:[
      '正向网络从 64 个候选中选出 13 个，我再用严格耦合波分析（RCWA）逐一仿真。图中对比了目标光斑和第 38 号结构的仿真光斑。圆点越大，该方向分到的功率越多。',
      'A forward model selects 13 of 64 candidates for rigorous coupled-wave analysis (RCWA). The left panel shows the target and the middle panel shows the simulation for candidate 38. Larger dots indicate more power in that direction.'
    ],
    caption:[
      '两步模型的第 38 号候选与目标的最亮光斑都位于 (1, −1) 级。右图比较五个级次的功率，全部 49 个级次的相对 L1 误差为 47.386%，达标阈值为 10%。',
      'The brightest spot in both the target and two-step candidate 38 is in order (1, −1). The right panel compares five orders. Relative L1 error across all 49 orders is 47.386% against a 10% threshold.'
    ],
    demo:['候选筛选与光路仿真','Candidate selection and simulated optical path']
  },
  model:{
    image:'geometry.svg',english:'geometry-en.svg',
    alt:['最长边中点与最小覆盖圆圆心的定位误差比较','Longest-side midpoint and smallest enclosing circle'],
    section:['测向后的搜索位置','Choosing where to search'],
    note:['对任何给定的探测点，候选区域内距离它最远的位置一定出现在多边形顶点上。于是，选择探测点的问题可以转化为寻找一个半径最小、能盖住所有顶点的圆。下图对照了算例 C 的两种选择。','For a given observation point, the farthest point in the feasible polygon must be one of its vertices. We can therefore minimize the detection range needed by finding the smallest circle that contains all vertices. The figure compares two choices for case C.'],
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
  const {id,slug,title,meta,repo,report,proof,description,facts,movie}=p;
  const note=notes[id]||{};
  const both=a=>text(a[1],a[0]);
  const fig='/figures/'+note.image;
  const alt=note.alt;
  const url=domain+'/research/'+slug+'/';
  const intro=p.abstract||description;
  const link=(url,cn,en)=>'<a href="'+esc(url)+'">'+text(en,cn)+'</a>';
  const resources=!repo?[]:[link(id==='cpu'?repo+'/tree/main/seven':repo,id==='cpu'?'七级版源码':'源码',id==='cpu'?'Seven-stage code':'Code')];
  if(id==='cpu'){
    resources.push(link(repo+'/blob/main/seven/README.md#原有程序的周期对照','周期对照','Cycle comparison'));
    resources.push(link(repo+'/blob/main/seven/results/rv32i/metrics.json','版图数据','Layout metrics'));
  }
  if(id==='meta')resources.push(link(repo+'/blob/main/docs/mixing.md','40 个新目标的对照实验','Study on 40 new targets'));
  if(id==='distill')resources.push(link('https://www.ijcai.org/proceedings/2026/774','OrthKD 原论文','OrthKD paper'));
  if(id==='kwt')resources.push(link(repo+'/blob/main/CONTEST.md','参赛设计','Competition design'));
  if(proof)resources.push(link(repo+proof[2],proof[0],proof[1]));
  if(id==='cpu')resources.push(link(repo+report+'?raw=true','设计报告（Word，53 页）','Design report (Word, 53 pages)'));
  else if(id==='pet')resources.push(link(repo+report,'记忆与项目','Memory and projects'));
  else if(report&&report!==proof?.[2])resources.push(link(repo+report,id==='meta'?'架构':'技术文档',id==='meta'?'Architecture':'Documentation'));
  if(p.demo)resources.push(link(p.demo,'交互演示','Interactive demo'));
  if(movie)resources.push(link('#film','演示动图','Animation'));
  if(id==='pet')resources.push(link(repo+'#桃信','桃信说明','MomoTalk'));
  function illustration(src,alt,caption,english,size=''){
    if(src==='/figures/cpu117-wiring.svg')return `<figure class="interactive-stack"><cpu-stack><img class="backup" src="/figures/cpu117-wiring.svg" alt="CPU117 · M1–M5 · 50 × 50 µm" width="1240" height="1040"></cpu-stack><figcaption>${both(caption)}</figcaption></figure>`;
    return `<figure class="evidence">
        <button type="button" class="enlarge" aria-haspopup="dialog"><img src="${src}" alt="${esc(alt[0])}" data-en="${esc(alt[1])}"${english?' data-english="/figures/'+english+'"':''}${size}></button>
        <figcaption>${both(caption)}</figcaption>
      </figure>`;
  }
  const gallery=note.extras?`
    <section class="layout-figures ${id}"${id==='kwt'?' id="routing"':id==='cpu'?' id="placement"':''}>
      <h2>${both(note.gallery)}</h2>
      <div class="sheets">
      ${note.extras.map(([file,w,h,zh,en])=>illustration('/figures/'+file,[zh,en],[zh,en],null,` width="${w}" height="${h}" loading="lazy" decoding="async"`)).join('\n      ')}
      </div>
    </section>`:'';
  function animation(file,caption,options={}){
    const {loop=false,width=1120,height=630,english}=options;
    const src='/figures/'+file;
    return `<figure class="motion"${loop?' id="film" data-loop="'+id+'"':''}>
      <button type="button" class="enlarge" aria-haspopup="dialog">
        <img src="${src}"${english?' data-english="/figures/'+english+'"':''} loading="lazy" width="${width}" height="${height}" alt="${esc(caption[0])}" data-en="${esc(caption[1])}">
      </button>
      <figcaption><span class="motion-label">${both(caption)}</span><button type="button" class="toggle-motion" hidden></button></figcaption>
    </figure>`;
  }
  const examples={
    kwt:['部分和累加过程','Partial sums','kwt-array.gif',
      '4 行输入与 16 列权重并行相乘。曲线显示第一个点积的累加过程，最终结果为 2,637,310。',
      'Four inputs and sixteen weights produce 64 products in parallel. The curve traces the first dot product as it accumulates to 2,637,310.'],
    cpu:['同一条加载指令的两条路径','A load through two pipelines','cpu-system.gif',
      '从取指开始，对照同一条 LW 指令在六级和七级流水线中如何读取数据并写回寄存器。',
      'Follow the same LW instruction through the six- and seven-stage pipelines, from fetch to register writeback.'],
    model:['全向干扰源的七站巡测','Seven-station coverage','coverage-motion.svg',
      '机器人从圆心出发，依次经过外围六个测站。浅蓝色表示已覆盖区域，重叠部分只计一次。',
      'The robot starts at the center and visits six stations around it. The shaded area shows cumulative coverage, counting overlaps only once.']
  };
  const example=examples[id];
  const walkthrough=example?`
    <section${id==='cpu'?' id="instruction"':id==='model'?' id="coverage"':' id="array"'}>
      <h2>${text(example[1],example[0])}</h2>
      ${animation(example[2],example.slice(3),id==='model'?{height:548,english:'coverage-motion-en.svg'}:{})}
    </section>`:'';
  const gestures=id==='pet'?`
    <section id="desktop">
      <h2>${text('Desktop roaming and reminders','桌面漫游与主动提醒')}</h2>
      ${animation('himari-roam.webp',['小人移动到桌面另一侧，停下后弹出提醒。','The companion moves across the desktop and stops to show a reminder.'],{width:480,height:384})}
    </section>
    <section id="advice">
      <h2><span data-lang="en" lang="en">PIERS 2027 submission reminder</span><span data-lang="zh" lang="zh">PIERS 2027 投稿提醒</span></h2>
      <figure class="motion">
        <button type="button" class="enlarge" aria-haspopup="dialog">
          <img loading="lazy" src="/figures/himari-advice.svg?v=param18" width="640" height="512" alt="日鞠裹着小毯子，气泡里显示日历和提醒「老师，PIERS 全文投稿 1 月 30 日截止，别忘了哦！」" data-en="Wrapped in a blanket, Himari points out a calendar reminder in her speech bubble. “Sensei, don’t forget! PIERS full papers are due January 30, 2027.”">
        </button>
        <figcaption><span class="motion-label"><span data-lang="en" lang="en">Himari’s desktop reminder for the PIERS full paper deadline on January 30, 2027.</span><span data-lang="zh" lang="zh">日鞠裹着小毯子提醒老师，PIERS 全文投稿将于 2027 年 1 月 30 日截止。</span></span><button type="button" class="toggle-motion" hidden></button></figcaption>
      </figure>
    </section>
    <section id="live">
      <h2>${text('Keyboard, mouse and facial animation','直播工作台 · 键鼠联动与面捕')}</h2>
      <p>${text('The desktop app sends keyboard and mouse events to the avatar. The camera tracker converts 478 facial landmarks into head pose, gaze and expression parameters for an OBS overlay. The example below uses the built-in test sequence and a sample editor scene.','直播工作台根据键鼠输入驱动手部动作，从摄像头画面的 478 个面部关键点估计头部姿态、视线和表情，再把角色叠加到 OBS 画面里。下图用工作台的预设动作演示这两种联动，背景为代码编辑示例。')}</p>
      ${animation('himari-live.webp',['右下角的角色随输入敲键、移动鼠标、转头和眨眼。','The lower-right overlay shows typing, mouse use, head turns and blinking.'],{width:480,height:384})}
    </section>
    <section class="gestures">
      <h2>${text('Desktop interaction','桌面交互')}</h2>
      <div class="sheets">
        <figure><img loading="lazy" src="/figures/pet.webp" width="284" height="360" alt=""><figcaption>${text('Idle gestures','待机动作')}</figcaption></figure>
        <figure><img loading="lazy" src="/figures/hands.webp" width="360" height="360" alt=""><figcaption>${text('Keyboard and mouse input','键盘与鼠标联动')}</figcaption></figure>
      </div>
      <button type="button" id="pause-gestures" class="toggle-motion" hidden></button>
    </section>`:'';
  const process = id==='meta'?`
    <section id="structure">
      <h2>${text('How the unit-cell pattern changes','单元图案如何变化')}</h2>
      <p>${text('The animation follows anchor 38 at 800 nm. Each of the 4,096 pixels has a continuous value during denoising. At a threshold of 0.5, the first update changes 307 pixels and the second changes 1,251. The final mask assigns 2,006 pixels to silica and leaves the rest as air.','以 800 nm 入射光下的 38 号锚点为例。去噪时，64 × 64 个像素各有一个连续值。以 0.5 为阈值对比相邻两帧，第一次去噪改变了 307 格，第二次改变了 1,251 格。最终有 2,006 格达到阈值，对应二氧化硅，其余位置为空气。')}</p>
      ${animation('meta-pattern.svg',['深色表示材料区域，h 为网络预测的单元高度。','Dark pixels indicate silica in the final mask. The height channel gives h.'],{width:960,height:540,english:'meta-pattern-en.svg'})}
    </section>
    <section id="relief">
      <h2>${text('From a mask to a periodic array','从二值图案到周期阵列')}</h2>
      <p>${text('The pattern determines where silica is present. The height channel sets one thickness for all the material in a cell. For this design the thickness is 1.0105 μm and the period is 2.86 μm. The animation repeats the same cell in both directions to show a 3 × 3 section of the array.','二值图案决定哪里有二氧化硅，高度通道决定这一单元内所有材料区域的统一厚度。这个样本的结构高度为 1.0105 μm，周期为 2.86 μm。动图沿两个方向重复同一个单元，展示周期阵列中的 3 × 3 个单元。')}</p>
      ${animation('meta-relief.webp',['蓝色结构由 38 号候选的二值图案和高度重建，虚线标出一个周期。','The blue relief uses the mask and height of candidate 38. The dashed outline marks one period.'],{width:864,height:486})}
    </section>
    <section id="architecture">
      <h2>${text('Multi-anchor truncated diffusion','多锚点截断扩散')}</h2>
      <p>${text('I kept MetaGen’s SongUNet backbone and adapted the multi-anchor truncated diffusion method from DiffusionDrive. At inference, I add Gaussian noise with a standard deviation of 0.5 to each anchor to retain its overall shape. The network denoises once at each of two noise levels (σ = 0.5 and 0.25), conditioned on the incident wavelength and target transmitted power in 49 diffraction orders.','我沿用 MetaGen 的 SongUNet 主干，借鉴 DiffusionDrive 的多锚点截断扩散方法。推理时，我给每个几何锚点加入标准差为 0.5 的高斯噪声，保留原有的轮廓信息。模型以入射波长和 49 个衍射级次的目标透射功率为条件，在两个噪声等级（σ = 0.5、0.25）下各去噪一次。')}</p>
      <p>${text('During training, I matched each pattern to its nearest geometric anchor under periodic shifts and updated the generator using geometric supervision and feedback from RCWA simulations.','训练时，我通过周期平移为每个图案匹配最接近的几何锚点，再用几何监督和 RCWA 仿真反馈更新生成器。')}</p>
      ${illustration('/figures/b2-system.svg',['多锚点截断扩散架构，实线表示数据流，虚线表示参数更新。','Multi-anchor truncated diffusion. Solid arrows track data, dashed arrows track parameter updates.'],['推理时固定网络参数，64 个锚点共用同一个生成器。','At inference, all 64 anchors share one frozen generator.'],'b2-system-en.svg')}
      ${animation('meta-system.gif',['从几何监督到电磁反馈，再到候选筛选。','Training with geometry and electromagnetic feedback, followed by candidate screening.'],{width:1280,height:720})}
      ${animation('meta-denoising.gif',['38 号锚点经过两次去噪，得到单元图案和高度。','Two denoising steps turn anchor 38 into a unit-cell pattern and height.'],{width:1152,height:488})}
    </section>`:id==='cpu'?`
    <section id="eda">
      <h2>${text('Six-stage competition design · TSMC 65 nm LP','六级参赛版 · 台积电 65 nm LP')}</h2>
      ${animation('cpu-flow.svg',['从 Verilog 设计、仿真调试、逻辑综合到布局布线和时序检查。','The competition flow from Verilog to physical design and timing checks.'],{width:960,height:960,english:'cpu-flow-en.svg'})}
    </section>`:id==='pet'?`
    <section id="momotalk">
      <h2>${text('MomoTalk · Today’s fortune','桃信 · 今日运势')}</h2>
      <p>${text('The character moves on her own. Drag to move her, click to hear a line if a local voice pack is installed, or double-click to continue in MomoTalk. With proactive messages enabled, Codex can suggest a follow-up to a recent task. Unread suggestions shrink into an envelope after 45 seconds.','小人会在桌面上自动移动，也可以用鼠标拖到别处。单击会弹出台词，装上本地语音包后还会播放配音。开启 Codex 主动消息后，她会根据近期任务给出建议。气泡停留 45 秒后收成信封，点开就能继续聊。')}</p>
      ${animation('momotalk-chat.svg?v=param18',['发出「帮我算一下运势」，日鞠给出了今天的幸运物「Ctrl + S」。','“Tell me my fortune.” Himari picks Ctrl + S as today’s lucky charm.'],{width:480,height:384})}
    </section>`:'';
  const viewer=`<dialog id="figure-view" aria-labelledby="figure-caption">
    <div class="modalTop">
      <button type="button" id="figure-scale" aria-pressed="false">${text('Zoom in','放大')}</button>
      <button type="button" id="figure-motion" hidden></button>
      <button type="button" id="figure-close" autofocus>${text('Close','关闭')}</button>
    </div>
    <div class="figure-scroll"><img alt=""></div>
    <p id="figure-caption"></p>
  </dialog>`;
  const rows=facts.map(([key,value,cn,detail])=>'<div><dt>'+text(key,cn)+'</dt><dd>'+text(value,detail)+'</dd></div>').join('\n');
  const demo=movie?'\n    '+animation('motion/'+id+'-01.webp',note.demo,{loop:true}):'';
  const ui=require('./case.cjs')(p,text,resources);
  const {overview,play,layers}=ui;
  function chapters(){
   if(id==='sensor')return require('./sensor.cjs')({text,overview,play});
   const workings=`<section id="workings">
      <h2>${both(note.section)}</h2>
      <p>${both(note.note)}</p>
      ${id==='distill'?animation('derm-system.svg',['三个教师网络只在训练时参与，推理时保留学生网络及分类头。','Three teachers guide training. Inference keeps only the student and its classifier.'],{width:1120,height:528}):''}
      ${illustration(fig,alt,note.caption,note.english)}
      ${id==='distill'?animation('derm-classifier.svg',['赛后三教师原型导出的学生网络对硅胶仿体图像进行独立推理。图中显示五层特征响应和两类分数。','The student exported from the three-teacher prototype processes a silicone phantom image. The animation shows five feature maps and both class scores.'],{width:1120,height:528}):''}
    </section>`;
   const factsBlock=`<section id="facts" class="technical">
      <h2>${text('Technical details','技术细节')}</h2>
      <dl class="spec">${rows}</dl>
    </section>`;
   const story={
     kwt:[require('./kwt14.cjs')(text),play,layers,workings,walkthrough,gallery],
     cpu:[id==='cpu'&&require('./rv32i.cjs')(text,repo),play,layers,walkthrough,workings,process,gallery],
     meta:[require('./meta14.cjs')(text),play,process,workings,gallery],
     distill:[require('./derm14.cjs')(text),workings,play,gallery],
     pet:[process,gestures,workings,gallery],
     model:[workings,walkthrough,gallery]
   }[id];
   return [overview,...story,demo,factsBlock].join('\n')
  }
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title data-en="${esc(title[1])} · Haoxuan Zeng">${esc(title[0])} · 曾浩轩</title>
<meta name="description" content="${esc(intro[1])}">
<link rel="canonical" href="${url}">
<link rel="icon" href="/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="/journey/profile.css?v=figures4">
<link rel="stylesheet" href="/journey/article.css?v=motion5">
${movie?'<script src="/journey/motion.js?v=motion5" defer></script>\n':''}<script src="/journey/article.js?v=motion5"></script>${id==='cpu'?'\n<link rel="stylesheet" href="/journey/stack.css?v=stack1">\n<script src="/journey/stack.js?v=stack1" defer></script>':''}
<link rel="stylesheet" href="/journey/case.css?v=silicon9">
${ui.scripts}
</head>
<body class="paper case" data-project="${id}">
${ui.mast}
<main>
 <article>
  ${ui.hero}
  ${ui.toc}
  <div class="case-wrap chapters">${chapters()}</div>
 </article>
</main>
${viewer}
${ui.footer}
</body>
</html>
`;
};
