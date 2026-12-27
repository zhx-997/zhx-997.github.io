
const fs = require('node:fs');
const path = require('node:path');
const out = path.resolve(__dirname, '..');
const owner = 'https://github.com/zhx-997';
const domain = 'https://zhx-997.github.io';
const data = name => JSON.parse(fs.readFileSync(path.join(__dirname,name + '.json'),'utf8').replace(/^\uFEFF/,''));
const pair = a => Array.isArray(a) ? `<span data-lang="en" lang="en">${a[0]}</span><span data-lang="zh" lang="zh">${a[1]}</span>` : a;
const text = (en,zh) => pair([en,zh]);
const esc = str => str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const graphic = {
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  school:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7q6 5 12 0v-7m4-2v8"/>',
  github:'<path d="M9 22v-4c0-1 .3-1.6.7-2-3.4-.4-6.7-1.7-6.7-7a5 5 0 0 1 1.4-3.6A5.2 5.2 0 0 1 4.6 2S6 1.6 9 3.4a12 12 0 0 1 6 0C18 1.6 19.4 2 19.4 2s.8 1.6.2 3.4A5 5 0 0 1 21 9c0 5.3-3.3 6.6-6.7 7 .5.4.7 1.2.7 2v4M9 19c-5 1-4-2-7-3"/>',
  moon:'<path d="M21 13a9 9 0 0 1-10-10 9.2 9.2 0 1 0 10 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  language:'<path d="M2 5h12M8 2v3M4 9c1 3 4 6 7 7M12 5c-1 6-4 10-9 13m9 3 5-12 5 12m-8.5-4h7"/>',
  right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',left:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  up:'<path d="M12 21V4m-7 7 7-7 7 7"/>',external:'<path d="M5 19 19 5M6 5h13v13"/>',
  zoom:'<path d="M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  link:'<path d="m10 14 4-4m-5 1-4 4a3 3 0 0 0 4 4l4-4m-2-6 4-4a3 3 0 0 1 4 4l-4 4"/>'
};
const icon = name => `<svg class="icon ${name}" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${graphic[name]}</svg>`;
const profile = `<aside>
  <a href="/" class="portrait"><img src="/haoxuan-zeng.webp" width="175" height="217" alt="Haoxuan Zeng 曾浩轩"></a>
  <div class="person"><h2>${text('Haoxuan Zeng','曾浩轩')}</h2>
    <p>${text('Undergraduate student<br>Microelectronics Science<br>and Engineering','微电子科学与工程专业<br>2024 级本科生')}</p>
    <ul>
      <li>${icon('pin')}${text('Shanghai, China','中国，上海')}</li>
      <li><a href="https://www.tongji.edu.cn/">${icon('school')}${text('Tongji University','同济大学')}</a></li>
      <li><a href="${owner}">${icon('github')}GitHub${icon('external')}</a></li>
    </ul>
  </div>
</aside>`;
const nav = [['/','Home','首页'],['/research/','Projects','项目记录'],['/publications/','Publications','学术成果'],['/awards/','Awards','荣誉奖项'],['/likes/','Likes','Likes']];
const page = (url,titles,html,desc,detail=false) => {
  const folder = path.join(out,url);
  fs.mkdirSync(folder,{recursive:true});
  const name = ['Haoxuan Zeng','曾浩轩'];
  const names = url==='/' ? ['Haoxuan Zeng (曾浩轩) | Tongji University','曾浩轩 | 同济大学'] : titles.map((s,i)=>s+' · '+name[i]);
  const active = detail?'/research/':url;
  const head = nav.map(([href,en,zh])=>`<a href="${href}"${href===active?` aria-current="${detail?'location':'page'}"`:''}>${text(en,zh)}</a>`).join('\n      ');
  const body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title data-zh="${esc(names[1])}">${esc(names[0])}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${domain}${url}">
  <meta property="og:title" content="${esc(names[0])}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${domain}${url}">
  <meta property="og:type" content="${detail?'article':'website'}">
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <script src="/site.js?v=28e3"></script>
  <link rel="stylesheet" href="/site.css?v=28e3">
</head>
<body id="top">
  <a class="skip" href="#main">${text('Skip to content','跳到正文')}</a>
  <header class="mast"><div class="wrap bar">
    <a class="brand" href="/">${text(...name)}</a>
    <nav aria-label="Main / 主导航">
      ${head}
    </nav>
    <div class="tools" hidden>
      <button id="theme" type="button" aria-label="Dark mode / 深色模式">${icon('moon')}${icon('sun')}</button>
      <button id="language" type="button">${icon('language')}<span data-lang="en" lang="zh">中文</span><span data-lang="zh" lang="en">English</span></button>
    </div>
  </div></header>
  <div class="${detail?'article-shell':'wrap layout'}">
    ${detail?'':profile}
    <main id="main">
${html}
    </main>
  </div>
  <footer><div class="wrap bottom"><span>© 2026 ${text(...name)}</span><a href="#top">${text('Back to top','返回顶部')}${icon('up')}</a></div></footer>
  ${html.includes('class="expand')?`<dialog id="viewer" aria-labelledby="view-caption">
    <div class="view-top">
      <button type="button" id="view-scale" aria-pressed="false">${text('Actual size','原始尺寸')}</button>
      <a id="view-file" target="_blank" rel="noopener">${text('Open original','打开原图')}${icon('external')}</a>
      <button type="button" id="view-close" aria-label="Close / 关闭">${icon('close')}</button>
    </div>
    <div class="view-frame"><img alt=""></div>
    <p id="view-caption"></p>
  </dialog>`:''}
</body>
</html>
`;
  fs.writeFileSync(path.join(folder,'index.html'),body);
};
const paper='A Passive Dual-Mode Differential Pressure Sensor Based on a Micro-Pyramid PDMS Spacer';
const authors='<strong>Hao Xuan Zeng</strong> '+text('and','与')+' Mei Song Tong';
const piers = text('PIERS 2027 · Daejeon, South Korea · First author · Abstract accepted','PIERS 2027 · 韩国大田 · 第一作者 · 摘要已接收');
const circuit={
  routed:['routing.png',1568,1568,'E203 and Stream72 after routing. The 16 clusters on the right are the accelerator’s multiply–accumulate columns. Post-contest design, Nangate45.','蜂鸟 E203 与 Stream72 的整机布线。右侧排成方阵的 16 个密集区域对应加速器的 16 个乘加列。赛后版本，Nangate45。'],
  pin:['interconnect.png',1568,896,'A 14 × 8 µm view of metal layers M2–M5 and vias at the g_rdata[0] pin on the west side of the accelerator.','加速器西侧 g_rdata[0] 引脚附近的 M2 至 M5 金属层与过孔，视野为 14 µm × 8 µm。'],
  branch:['bne.png',1219,352,'At loop exit the predictor points to 0x2058. The execute stage detects equal operands and redirects fetch to 0x2064.','退出循环时，预测器仍指向 0x2058。执行级发现两个操作数相等，将取指地址修正为 0x2064。'],
  load:['stall.png',1419,183,'A load-use dependency stalls the pipeline for one cycle. The PC and instruction register hold their values and a bubble enters ID/EX.','加载相关触发一拍停顿，PC 与指令寄存器保持原值，ID/EX 插入一个气泡。']
};
const galleryLink = ([name,w,h,en,zh],label,priority=false) => {
  const cn='/figures/'+name;
  const intl=['distillation.svg','geometry.svg','coverage.svg'].includes(name)?cn.replace('.svg','-en.svg'):cn;
  const img=`<img width="${w}" height="${h}" ${priority?'fetchpriority="high"':'loading="lazy"'} src="${intl}" alt="${esc(en)}" data-zh="${esc(zh)}">`;
  const classes=label?'plate-link':name.endsWith('.png')&&name!=='pipeline6.png'?'plate original':'plate paper';
  return `<a class="expand ${classes}" href="${intl}" data-src-zh="${cn}" data-src-en="${intl}" data-caption-en="${esc(en)}" data-caption-zh="${esc(zh)}" ${label?'':'aria-label="Enlarge figure / 放大图示"'}>${label?pair(label):img}${icon('zoom')}</a>`;
};
const figure = f=>`<figure>${galleryLink(f)}<figcaption>${text(f[3],f[4])}</figcaption></figure>`;
const projects = [
  {
    id:'kwt',src:'kwt',repo:'server5-10user',
    title:['KWT-1 accelerator for the Hummingbird E203','基于蜂鸟 E203 的 KWT-1 神经网络加速器'],
    short:['KWT-1 accelerator on E203','蜂鸟 E203 上的 KWT-1 加速器'],
    meta:['National Undergraduate Embedded Chip and System Design Contest · ASIC track · Team lead','全国大学生嵌入式芯片与系统设计竞赛 · ASIC 赛道 · 队长'],
    when:['Fall 2026 – ongoing','2026 年秋至今'],
    display:["KWT-1 accelerator on the Hummingbird E203","蜂鸟 E203 上的 KWT-1 加速器"],
    summary:["Loading data took up 91% of the cycles in our contest design. I’m now testing grouped prefetch. As soon as the first group of weights arrives, the array starts computing while the next group loads.","竞赛版里，装载数据占了约九成的运行时间。赛后我在尝试按组预取权重。第一组到齐后，乘加阵列就能开始计算，下一组权重也可以同时装载。"],
    fig:{3:[circuit.routed,circuit.pin],1:['schedule.svg',820,242,'Layer 0 of the worst suite. Grouped reads advance the first read from cycle 30,392 to 6,241 and cut the total from 60,281 to 38,826 cycles.','worst 测试集第 0 层。按组取数将首读从第 30,392 拍提前到第 6,241 拍，整层耗时从 60,281 拍降至 38,826 拍。']}
  },
  {
    id:'riscv',alias:'cpu',src:'riscv',repo:'a-6-stage-pipeline-65nm-process-implementation-CPU',
    title:['Six-stage RISC-V processor with dynamic branch prediction','支持动态分支预测的六级流水线 RISC-V 处理器'],
    short:['Six-stage RISC-V processor','六级流水线 RISC-V 处理器'],
    meta:['China College IC Innovation Competition (集创赛) · SoC track · Team lead · Provincial Second Prize','全国大学生集成电路创新创业大赛（集创赛） · 叩持电子 SoC 赛道 · 队长 · 省级二等奖'],
    when:['Summer 2026','2026 年夏'],
    display:["Six-stage RISC-V processor with branch prediction","带动态分支预测的六级流水线 RISC-V 处理器"],
    summary:["The contest program runs the same branch 180 times. A single history bit lets the processor learn the direction after the first jump. It misses just twice in that loop, on entry and on exit.","赛题程序里，同一条分支指令执行了 180 次。我们用一个比特记录上一次是否跳转。整个循环里，预测器只在第一次跳转和最后一次退出时误判。"],
    fig:{1:circuit.load,2:circuit.branch,0:['pipeline6.png',662,135,'The six-stage data path. M1 issues a memory request and M2 receives the result. The dashed line traces register writeback.','六级数据通路。M1 发出访存请求，M2 接收返回值。红色虚线是寄存器写回路径。']}
  },
  {
    id:'metasurface',src:'metasurface',
    title:['Inverse design of optical metasurfaces','光学超表面逆设计'],
    short:['Optical metasurfaces','光学超表面逆设计'],
    meta:['MetaGen B2 · In progress','MetaGen B2 · 探索中'],
    when:['December 2026 – ongoing','2026 年 12 月至今'],
    summary:['Can a few changes to an existing pattern steer light in the desired directions? I’m using electromagnetic simulations to check how the generated structure responds when I change the target power distribution.','从已有的超表面图案出发，经过几步去噪，能让光按指定比例分到不同方向吗？我在比较不同的初始图案，用电磁仿真检查分光效果。'],
    fig:{}
  },
  {
    id:'pressure',alias:'sensor',src:'pressure',
    title:['Passive dual-mode differential pressure sensing','无源双模微波差分压力传感'],
    short:['Passive pressure sensing','无源差分压力传感'],
    meta:['PIERS 2027 · First author · Abstract accepted','PIERS 2027 · 第一作者 · 摘要已接收'],
    when:['December 2026','2026 年 12 月'],
    summary:['Pressure shifts the resonance near 30.2 GHz while the one near 21.1 GHz stays relatively stable. We use the frequency gap to read pressure.','受压时，约 30.2 GHz 的谐振峰向低频移动，约 21.1 GHz 的谐振峰相对稳定。我们用两者的频率差读出压力。'],
    fig:{}
  },
  {
    id:'distillation',alias:'distill',src:'derm',repo:'DermTriage',
    title:['Melanoma classification with grouped multi-teacher distillation','基于多教师分组蒸馏的黑色素瘤图像分类'],
    short:['Grouped multi-teacher distillation','多教师分组蒸馏'],
    meta:['Global Campus AI Algorithm Competition · AI in Medicine · Student network design · Merit Award for the competition entry','全球校园人工智能算法精英大赛 · AI + 医学赛道 · 学生网络设计 · 参赛作品获优胜奖'],
    when:['Fall 2026','2026 年秋'],
    display:["Multi-teacher distillation for melanoma classification","黑色素瘤图像分类中的多教师蒸馏"],
    summary:["I worked on the small student network. In a follow-up experiment, three teachers compare each image with the same six reference images. The student learns from their scores and can run on its own at inference.","我在项目里负责轻量级学生网络。赛后的分组蒸馏实验中，三个教师模型分别比较输入图像与同一组六张参照图的相似度。学生模型学习这些分数，推理时可以独立完成分类。"],
    fig:{1:['distillation.svg',1000,522,'Three teachers use the same six reference images. The exported classifier keeps only the student backbone and its classification head.','三位教师使用同一组 6 张参照图。导出的分类器仅保留学生骨干网络和分类头。']}
  },
  {
    id:'modeling',src:'modeling',repo:'CUMCM-2026-B',
    title:['Locating radio interference sources with a quadruped robot','无线电干扰源定位与机器狗路径规划'],
    short:['Radio source localization','机器狗与无线电干扰源定位'],
    meta:['China Undergraduate Mathematical Contest in Modeling · Problem B · Provincial Second Prize','全国大学生数学建模竞赛 · B 题 · 省级二等奖'],
    when:['Fall 2026','2026 年秋'],
    display:["Locating radio interference with a quadruped robot","无线电干扰源定位与机器狗路径规划"],
    summary:["Where should the robot stop after three bearings? In case C, choosing the center of the smallest enclosing circle brought the most distant possible source from 21.52 m to 17.12 m away, within the 20 m optical range.","测完三次方向，机器狗该停在哪儿？在案例 C 中，我们把目标点移到最小覆盖圆的圆心，最远候选点的距离从 21.52 米缩到 17.12 米，落入 20 米的光学探测范围。"],
    fig:{0:['geometry.svg',1120,555,'The feasible region in case C and the two candidate destinations.','案例 C 的候选区域与两种目标点。'],1:['coverage.svg',1120,580,'Seven detection sites and the maximum distance to the nearest receiver.','七站布局与目标到最近测站的距离上界。']}
  }
];
const index = Object.fromEntries(projects.map(p=>[p.id,p]));
for (const p of projects) p.url='/research/'+p.id+'/';
const more=(url,en='Read more',zh='查看详情')=>`<a class="more" href="${url}">${text(en,zh)}${icon('right')}</a>`;
const evidence = {
  riscv:[circuit.branch,['Branch waveform','分支波形']],
  kwt:[circuit.routed,['Chip layout','整机布线图']],
  distillation:[index.distillation.fig[1],['Training diagram','训练流程图']],
  modeling:[index.modeling.fig[0],['Search geometry','定位几何图']]
};
const chapters={
  kwt:[['Competition design','竞赛版设计'],['Grouped prefetch','按组预取'],['Array size and throughput','阵列规模与吞吐量'],['Physical layout','整机与局部布线'],['Speech tests','语音验证']],
  riscv:[['Six stages','六级流水线'],['Load stalls','加载停顿'],['Branch recovery','分支纠错'],['Writeback checks','写回验证']],
  metasurface:[['Initial patterns','初始图案'],['Optical simulation','电磁仿真'],['Changing the target','分光目标对照']],
  pressure:[['Resonant modes','两种谐振模式'],['Differential readout','频率差读出']],
  distillation:[['Grouping teachers','教师分组'],['Reference images','参照图对齐'],['Student inference','学生网络推理'],['Two-teacher study','双教师实验']],
  modeling:[['Search point','光学搜索点'],['Seven receivers','七站覆盖'],['Blind spots','定向源盲区']]
};
const topics=p=>`<div class="topics">${chapters[p.id].map((label,i)=>`<a href="${p.url}#part-${i+1}">${pair(label)}</a>`).join('')}</div>`;
const projectLinks=(p,showFigure=false)=>`<div class="project-links">
  <a class="more" href="${p.url}">${text('Read more','项目详情')}</a>
  ${showFigure&&evidence[p.id]?galleryLink(...evidence[p.id]):''}
  ${p.repo?`<a href="${owner}/${p.repo}">GitHub${icon('external')}</a>`:''}
</div>`;
const record=(p,home=false)=>`<article id="${p.id}" class="project${home?' feature':''}">
  ${p.alias?`<span id="${p.alias}" class="alias"></span>`:''}
  <div class="note">
    <h3><a href="${p.url}">${pair(p.display||p.title)}</a>${home?'':`<span class="when">${pair(p.when)}</span>`}</h3>
    <div class="role">${pair(roles[p.id])}</div>
    ${home?`<p>${pair(p.summary)}</p>`:topics(p)}
    ${projectLinks(p,!home||!['kwt','riscv'].includes(p.id))}
  </div>
  ${!home?'':p.id==='kwt'?`<figure>${galleryLink(circuit.routed,null,true)}
    <figcaption>${text('Stream72 · Post-contest layout','Stream72 · 赛后整机布线')}${galleryLink(circuit.pin,['Pin detail','引脚局部'])}</figcaption>
  </figure>`:p.id==='riscv'?`<figure>${galleryLink(circuit.branch)}
    <figcaption>${text('Loop exit · Fetch redirects from 0x2058 to 0x2064.','循环退出时，取指地址从预测的 0x2058 修正为 0x2064。')}${galleryLink(circuit.load,['Load stall','加载停顿波形'])}</figcaption>
  </figure>`:''}
</article>`;
const awards = [
  ['riscv','China College IC Innovation Competition (集创赛), SoC track','全国大学生集成电路创新创业大赛（集创赛）叩持电子 SoC 赛道','Provincial Second Prize','省级二等奖'],
  ['modeling','China Undergraduate Mathematical Contest in Modeling','全国大学生数学建模竞赛','Provincial Second Prize','省级二等奖'],
  ['distillation','Global Campus AI Algorithm Competition, AI in Medicine','全球校园人工智能算法精英大赛 AI + 医学赛道','Merit Award','优胜奖']
];
const scholarships = `<ul class="bullets"><li>${text('CRRC Zhuzhou Locomotive Scholarship','中国中车株机奖学金')}</li><li>${text('Second-Class Undergraduate Scholarship, Tongji University','同济大学本科生二等奖学金')}</li></ul>`;
const prizes=`<ul class="awards">${awards.map(([id,en,zh,a,b])=>`<li><time>2026</time><div><a href="/research/${id}/">${text(en,zh)}</a><br><strong>${text(a,b)}</strong></div></li>`).join('')}</ul>`;
const citation = `<div class="citation">
    <h3><a href="/research/pressure/">${paper}</a></h3>
    <p>${authors}</p><p class="venue">${piers}</p>
</div>`;
const roles = {
  kwt: ['Embedded Chip Contest · ASIC team lead · <span class="status">Ongoing</span>','嵌入式大赛 · ASIC 赛道队长 · <span class="status">持续改进中</span>'],
  riscv: ['IC Innovation Competition · SoC team lead · Provincial Second Prize','集创赛 · 叩持电子 SoC 赛道队长 · 省级二等奖'],
  metasurface: ['MetaGen B2 · In progress','MetaGen B2 · 探索中'],
  distillation: ['DermTriage · Student network design','DermTriage · 学生网络设计'],
  pressure:index.pressure.meta,
  modeling:['Mathematical Contest in Modeling · Problem B · Provincial Second Prize','全国大学生数学建模竞赛 · B 题 · 省级二等奖']
};
const home = `<h1>${text('Haoxuan Zeng <span class="other" lang="zh">曾浩轩</span>','曾浩轩 <span class="other" lang="en">Haoxuan Zeng</span>')}</h1>
<p class="intro">${text('I’m an undergraduate in Microelectronics Science and Engineering at <a href="https://www.tongji.edu.cn/">Tongji University</a>’s School of Electronic and Information Engineering. I’m interested in digital IC design and artificial intelligence.','我是<a href="https://www.tongji.edu.cn/">同济大学</a>电子与信息工程学院微电子科学与工程专业的 2024 级本科生。<br>我对数字集成电路设计和人工智能感兴趣。')}</p>
<section id="projects">
  <div class="section-head"><h2>${text('Project notes','项目记录')}</h2>${more('/research/','All projects','全部项目')}</div>
  <div class="selected">${projects.filter(p=>p.id!=='pressure').map(p=>record(p,true)).join('\n')}</div>
</section>
<section id="publications">
  <div class="section-head"><h2>${text('Publications','学术成果')}</h2>${more('/publications/','Conference abstract','会议摘要')}</div>
  ${citation}
</section>
<section id="experience">
  <h2>${text('Research Experience','科研与实践经历')}</h2>
  <h3>${text('AI-assisted antenna design','AI 辅助天线设计')}</h3>
  <p>${text('I worked with Prof. Meisong Tong and Dr. Lu Yi Liu on applying AI to antenna design and contributed to the manuscript.','我与童美松教授、刘路易博士合作，将 AI 用于天线设计，并参与相关论文的撰写。')}</p>
  <h3>${text('Robot path planning · Spring 2026','机器人路径规划实习 · 2026 年春')}</h3>
  <p>${text('During an internship with Wenrui Jin at Tongji’s Sino-German College, I studied ICRA and CVPR papers on diffusion models for trajectory generation and reinforcement learning for robot navigation.','我在同济大学中德学院靳文瑞老师指导下实习，研读 ICRA 和 CVPR 论文，学习如何用扩散模型生成轨迹，以及如何用强化学习实现机器人导航。')}</p>
</section>
<section id="awards">
  <div class="section-head"><h2>${text('Honors and Awards','荣誉与奖项')}</h2>${more('/awards/','Award details','获奖详情')}</div>
  ${scholarships}
  ${prizes}
</section>`;
page('/',['Tongji University','同济大学'],home,'Haoxuan Zeng (曾浩轩), Tongji University. Digital IC design and artificial intelligence. 同济大学微电子科学与工程。');
const group = (en,zh,ids)=>`<section class="group"><h2>${text(en,zh)}</h2>${ids.map(id=>record(index[id])).join('\n')}</section>`;
page('/research/',['Projects','项目记录'],`<h1>${text('Projects','项目记录')}</h1>
<p class="intro">${text('These notes cover my competition entries, follow-up experiments and work in progress. Select a topic to go straight to that section.','这里记录了我的竞赛设计、赛后改动和正在做的实验。点击各个小标题，可以直接读到对应的设计和验证过程。')}</p>
${group('Digital IC design','数字集成电路设计',['kwt','riscv'])}
${group('Optics and microwave sensing','光学与微波传感',['metasurface','pressure'])}
${group('Machine learning and mathematical modeling','机器学习与数学建模',['distillation','modeling'])}`,'Project notes by Haoxuan Zeng, Tongji University. Digital IC design, optical metasurfaces, microwave sensing, machine learning and mathematical modeling.');
page('/publications/',['Publications','学术成果'],`<h1>${text('Publications','学术成果')}</h1>
<section id="abstracts"><h2>${text('Conference Abstracts','会议摘要')}</h2>
${citation}
<p>${pair(index.pressure.summary)}</p>
${more('/research/pressure/','Project overview','项目介绍')}</section>`,'Hao Xuan Zeng and Mei Song Tong. '+paper+'. PIERS 2027, abstract accepted.');
page('/awards/',['Honors and Awards','荣誉与奖项'],`<h1>${text('Honors and Awards','荣誉与奖项')}</h1>
<section><h2>${text('Competition Awards','竞赛获奖')}</h2>${prizes}</section>
<section><h2>${text('Scholarships','奖学金')}</h2>${scholarships}</section>`,'Scholarships and competition awards · Haoxuan Zeng, Tongji University.');
page('/likes/',['Likes','Likes'],`<h1>Likes</h1>
<div id="feed"><p class="empty">${text('No posts yet.','暂无动态。')}</p></div>`,'Likes · Haoxuan Zeng · 曾浩轩');

const table = (t,cap) => `<div class="table-wrap"><table>
  ${cap?`<caption>${pair(cap)}</caption>`:''}
  <thead><tr>${t.headers.map(h=>`<th scope="col">${pair(h)}</th>`).join('')}</tr></thead>
  <tbody>${t.rows.map(r=>`<tr>${r.map((v,i)=>i?`<td>${pair(v)}</td>`:`<th scope="row">${pair(v)}</th>`).join('')}</tr>`).join('')}</tbody>
</table></div>`;

for (const [i,p] of projects.entries()) {
  const doc = data(p.src);
  if (doc.sections.length !== chapters[p.id].length) throw Error('Check project index for '+p.id);
  const next=projects[(i+1)%projects.length];
  const repo = owner+'/'+p.repo;
  const link = ({path,label}) => `<a href="${repo}/blob/main/${path}">${pair(label)}${icon('external')}</a>`;
  const copy = `<div class="back"><a href="/research/#${p.id}">${icon('left')}${text('Back to projects','返回项目记录')}</a>
  ${p.repo?`<a href="${repo}">${icon('github')}${text('Project repository','项目仓库')}${icon('external')}</a>`:p.id==='pressure'?`<a href="/publications/">${text('Publications','学术成果')}${icon('right')}</a>`:''}</div>
<article class="story">
  <h1>${pair(p.title)}</h1>
  <div class="meta">${pair(p.meta)}<span>${pair(p.when)}</span></div>
  <p class="lead">${pair(doc.lead)}</p>
  ${doc.sections.map((s,j)=>`<section id="part-${j+1}">
    <h2>${pair(s.title)}</h2>
    ${s.body.map(b=>`<p>${pair(b)}</p>`).join('\n    ')}
    ${p.fig[j]?(Array.isArray(p.fig[j][0])?`<div class="views">${p.fig[j].map(figure).join('')}</div>`:figure(p.fig[j])):''}
    ${s.table?table(s.table,s.caption):''}
    ${s.links?`<div class="resources">${s.links.map(link).join('')}</div>`:''}
  </section>`).join('\n')}
  ${p.id!=='pressure'?'':`<section><h2>${text('Conference abstract','会议摘要')}</h2>${citation.replace('href="/research/pressure/"','href="/publications/"')}</section>`}
</article>
<div class="next">${i===projects.length-1?more('/research/','All projects','查看全部项目'):more(next.url,'Next project · '+next.short[0],'下一个项目 · '+next.short[1])}</div>`;
  page(p.url,p.title,copy,p.summary.join(' '),true);
}
