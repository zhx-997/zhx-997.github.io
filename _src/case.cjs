'use strict';
// Specs in the opening spread refer to a single implementation per project.
const cases={
 cpu:{
  label:'CPU117   /   RV32I   ·   SKY130 HD',
  name:['CPU117<br>七级流水线 RISC-V 处理器','CPU117, a seven-stage RISC-V processor'],
  summary:['我把取指拆成请求和返回两级。发出地址后，处理器用一张小表预测分支方向，提前选择下一条指令的地址。','I split instruction fetch into a request and a return stage. While waiting for the instruction, the CPU uses a small table to predict which address to fetch next.'],
  scope:['这里展示赛后完成的七级版。参赛六级版采用台积电 65 nm LP 工艺。','This is my seven-stage redesign. The six-stage competition entry used TSMC 65 nm LP.'],
  metrics:[['20','支持的 RV32I 指令种类','RV32I instructions supported'],['8','动态分支预测表项','Dynamic branch predictor entries'],['23 / 23','三个仿真阶段各自通过的测试','Tests passed in each of three simulation stages'],['5,057','RTL 仿真核对的指令提交次数','Instruction commits checked in RTL simulation']],
  image:'cpu117/die-shot-0.webp',caption:['CPU117 七级版的布线渲染。点击查看金属层。','A rendering of the routed seven-stage core. Select the image to explore its metal layers.'],
  lab:'cpu',primary:['预测下一次跳转','Play with it'],
  items:[['play','分支预测','Branch prediction'],['layers','三维版图','3D layout'],['instruction','加载指令','A load instruction'],['workings','七级流水线','Pipeline'],['eda','参赛版流程','Design flow']]
 },
 kwt:{
  label:'KWT-1   /   E203   ·   STREAM72',
  name:['蜂鸟 E203 · KWT‑1<br>关键词识别加速器','A KWT-1 accelerator for the Hummingbird E203'],
  summary:['我带队设计了蜂鸟 E203 的定点矩阵加速电路。赛后重构时，我把数据按组装入 SRAM，让阵列在下一组数据传输时计算当前这一组。','I led the design of a fixed-point matrix accelerator for the E203. In Stream72, I grouped the transfers so the array can work on one group while the next moves into SRAM.'],
  scope:['数据来自 Stream72 整机仿真，按 150 MHz 折算。误差衡量单层定点输出与浮点参考的差异。','Stream72 system simulation at an assumed 150 MHz. The error compares layer outputs against a floating-point reference.'],
  metrics:[['4 × 16','行列并行的乘加阵列','Rows and columns of the MAC array'],['7,200','600 条输入，每条计算 12 层','Layer tasks across 600 inputs and 12 layers'],['3,368.48','每秒完成的单层任务，含传输与写回','Layer tasks/s including transfer and writeback'],['0.112%','各层归一化均方根误差的最大值','Highest normalized RMSE across layers']],
  caption:['Stream72 整机布线。按 Nangate45 版图的金属密度重绘。','Stream72 system routing rendered from metal density in the Nangate45 layout.'],
  lab:'kwt',primary:['试算一个点积','Play with it'],
  items:[['play','乘加阵列','MAC array'],['layers','三维版图','3D layout'],['workings','分组预取','Prefetching'],['routing','模块分布','Floorplan']]
 },
 distill:{
  label:'DERMTRIAGE   /   ORTHKD   ·   MOBILENETV3',
  name:['DermTriage<br>皮肤镜图像中的黑色素瘤识别','DermTriage, a compact model for melanoma recognition'],
  summary:['我与 OrthKD 的一位作者将双教师蒸馏引入皮肤镜图像分类。我负责轻量学生网络，训练时让它从两种视觉模型学习，部署时只保留一条推理路径。','I worked with an author of OrthKD to adapt dual-teacher distillation to dermoscopy. I designed the student to learn from two vision models in training and run on its own at inference.'],
  scope:['团队以单个卷积网络参赛并获优胜奖。下面的交互演示取自赛后扩展的三教师原型。','Our single CNN received a Merit Award. The interactive replay below uses my subsequent three-teacher prototype.'],
  metrics:[['2','OrthKD 方案中的教师网络','Teachers in the OrthKD design'],['960 → 768','每个投影分支的输入与输出维度','Input and output widths of each projection'],['4,204,594','独立推理的学生网络参数量','Parameters in the exported student'],['1','推理时运行的网络','Network needed at inference']],
  image:'motion/distill-thumb.webp',caption:['皮肤镜采集过程示意。交互示例使用硅胶仿体图像。','Illustration of image acquisition. The replay uses an image of a silicone phantom.'],
  lab:'derm',primary:['对照教师输出','Play with it'],
  items:[['architecture','双教师设计','Two teachers'],['workings','三教师原型','Three teachers'],['play','六张参照图','Six references'],['derm-groups','分组蒸馏','Grouped targets'],['derm-training','训练回放','Training replay'],['derm-inference','学生推理','Inference']]
 },
 meta:{
  label:'METAGEN B2   /   SONGUNET   ·   RCWA',
  name:['MetaGen B2<br>光学超表面逆设计','MetaGen B2, inverse design of optical metasurfaces'],
  summary:['给定一种分光方式，怎样找到能实现它的微结构？我用已有图案的聚类中心作为几何锚点，让扩散模型从带噪声的锚点出发，同时生成单元图案和高度。','What surface could split light into a given pattern? I start from noisy geometric anchors learned by clustering existing designs. My model generates a binary mask and its height together.'],
  scope:['加速比取 10 组开发目标的中位数，对照为我自行训练的百步 MetaGen 基线。','Median speedups across ten development targets, relative to a 100-step MetaGen baseline I trained.'],
  metrics:[['64','每次生成的候选单元数','Candidate unit cells per run'],['2','每个锚点的去噪步数','Denoising steps per anchor'],['46.03×','生成 64 个候选的中位加速比','Median speedup for candidate generation'],['5.06×','计入筛选与 RCWA 后的中位加速比','Median speedup including screening and RCWA']],
  image:'meta-relief.webp',caption:['800 nm 样本。由第 38 号候选的二值图案和高度重建周期阵列。','An 800 nm example. The mask and height of candidate 38 define the repeating structure.'],
  lab:'meta',primary:['编辑一个单元','Play with it'],
  items:[['play','编辑单元','Unit cell'],['meta-anchors','几何锚点','Anchors'],['meta-screen','候选筛选','Screening'],['meta-timing','推理耗时','Timing'],['structure','两步去噪','Denoising'],['relief','周期阵列','Array'],['architecture','网络架构','Architecture'],['workings','仿真对照','Simulation']]
 },
 sensor:{
  label:'MICROWAVE SENSING   /   PDMS   ·   PIERS 2027',
  name:['无源双模差分压力传感器','A passive dual-mode differential pressure sensor'],
  summary:['我用两枚嵌套的铜开口环，把压力引起的形变转换成两个谐振频率之间的距离。用同一束线极化微波照射传感器，就能在反射谱中同时读出两个谐振。','I designed two nested copper split rings to turn deformation into a change in the spacing of two resonances. A single linearly polarized microwave field excites both modes, so both dips appear in the same reflection spectrum.'],
  scope:['微金字塔 PDMS 间隔层受压后，高频谐振向低频移动，低频谐振相对稳定。两者的频率差随压力增大而减小。','Compressing the micro-pyramid PDMS spacer shifts the upper resonance down while the lower one remains relatively stable. The frequency gap narrows with increasing pressure.'],
  caption:['嵌套开口环与微金字塔间隔层。结构示意，层间距放大。','Nested split rings and micro-pyramid spacer. Schematic with expanded layer spacing.'],
  lab:'sensor',primary:['操作三维模型','3D model'],
  items:[['publication','科研成果','Publication'],['how','工作原理','How it works'],['play','交互模型','Interactive model'],['readout','差分读出','Differential readout'],['design','结构设计','Design']]
 },
 pet:{
  label:'WINDOWS   /   MODERNGL   ·   PYSIDE6',summary:['我把 Windows 桌宠、桃信聊天窗口和直播工作台连在了一起。桌宠停下来说话时，点开气泡就能接着聊。','I connected a desktop companion, MomoTalk and a streaming workspace on Windows. When the character stops to say something, a click on the bubble continues the conversation.'],
  scope:['千问与 Codex 各自保留会话和草稿。直播工作台把键鼠输入和面部关键点转换成角色动作。','Qwen and Codex retain independent chats and drafts. The streaming workspace turns keyboard, mouse and facial input into character motion.'],
  image:'himari-roam.webp',caption:['桌面漫游与气泡提醒','Desktop roaming and bubble notifications'],
  items:[['momotalk','桃信','MomoTalk'],['desktop','桌面漫游','Roaming'],['live','直播工作台','Streaming'],['workings','动作控制','Motion control']]
 },
 model:{
  label:'CUMCM 2026   /   PROBLEM B',
  summary:['四足机器人要靠近干扰源 20 米以内，才能用光学传感器确认位置。我们把每次测向的误差保留在地图上，再决定下一步走到哪里。','A robot must get within 20 m of a radio source to confirm it optically. We kept the bearing uncertainty on the map and used it to choose the next observation point.'],
  scope:['算例 C 中，用最小覆盖圆的圆心作为探测点，最远顶点的距离从 21.52 米降到 17.12 米。','In case C the smallest enclosing circle reduced the worst distance from 21.52 m to 17.12 m.'],
  image:'coverage-motion.svg',caption:['七个测站在半径 1,800 米的区域内巡测。','Seven stations cover a search area of radius 1,800 m.'],
  items:[['workings','探测点','Observation point'],['coverage','七站覆盖','Seven stations']]
 }
};
module.exports=function prepare(p,text,resources){
 const {id,title,meta,abstract,repo,movie}=p,info=cases[id],{lab,metrics,image,caption}=info;
 const both=([zh,en])=>text(en,zh);
 const link=(href,zh,en)=>'<a href="'+href+'">'+text(en,zh)+'</a>';
 const local=([target,zh,en])=>link('#'+target,zh,en);
 const chip=id==='cpu'||id==='kwt',sensor=id==='sensor';
 const next={kwt:'riscv',cpu:'distillation',distill:'metasurface',meta:'pressure',sensor:'pet',pet:'modeling',model:'kwt'}[id];
 const scripts=[lab&&(sensor?'sensor':lab+'-lab'),chip&&'chip-stack',sensor&&'readout','case'].filter(Boolean).map(name=>'<script defer src="/journey/'+name+'.js?v=silicon9"></script>').join('\n');
 const mast=`<header class="site-bar"><div class="case-wrap">
    <a class="brand" href="/">Haoxuan Zeng<span>${text('Microelectronics · Tongji University','微电子 · 同济大学')}</span></a>
    <nav>${link('/#projects','项目','Projects')}${link('/#experience','科研经历','Experience')}${link('/#publications','科研成果','Research')}${link('/#honors','荣誉','Honors')}</nav>
    <button type="button" id="switch">${text('中文','English')}</button>
    <button type="button" id="case-print">${text('Print','打印')}</button>
 </div></header>`;
 const stat=metrics?'<dl class="metrics">'+metrics.map(([value,z,e])=>'<div><dt>'+value+'</dt><dd>'+text(e,z)+'</dd></div>').join('')+'</dl>':'';
 const jump=chip?'layers':lab?'play':info.items[0][0];
 const graphic=id==='kwt'?'<div data-chip-cover="kwt"></div>':sensor?'<div data-sensor-cover></div>':image==='coverage-motion.svg'?'<img data-lang="zh" src="/figures/coverage-motion.svg" alt=""><img data-lang="en" src="/figures/coverage-motion-en.svg" alt="">':'<img src="/figures/'+image+'" alt="" fetchpriority="high">';
 const primary=lab?local(['play',...info.primary]):id==='model'?link(p.demo,'交互演示','Open demo'):link(repo,'查看源码','Source on GitHub');
 const cta=[primary,chip?local(['layers','三维版图','3D layout']):sensor?local(['readout','差分读出','Readout']):id==='pet'?local(['momotalk','打开桃信示例','See MomoTalk']):local([id==='distill'||id==='meta'?'architecture':'how','工作原理','How it works']),sensor?local(['publication','科研成果','Research']):local(['facts','参数与验证','Facts and checks'])];
 const hero=`<div class="case-wrap">
   <a class="all" href="/#${id}">← ${text('All projects','全部项目')}</a>
   <div class="spread">
    <div class="spread-title"><div class="eyebrow">${info.label}</div>
     <h1>${both(info.name||title)}</h1><p class="credit">${both(meta)}</p>
    </div>
    <figure class="cover"><a href="#${jump}" aria-label="${info.label}">${graphic}</a><figcaption>${both(caption)}</figcaption></figure>
    <div class="prologue">${stat}<p class="summary">${both(info.summary)}</p>
     <p class="scope">${both(info.scope)}</p>
     <div class="actions">${cta.join('')}</div>
    </div>
   </div></div>`;
 const table=[...info.items];
 if(!sensor)table.unshift(['how','项目概述','Overview']);
 if(movie)table.push(['film','动图','Animation']);
 if(!sensor)table.push(['facts','参数与验证','Facts and checks']);
 const toc='<div class="contents"><nav class="case-wrap" aria-label="Contents / 目录">'+table.map(local).join('')+'</nav></div>';
 const overview=`<section id="how" class="case-block">
    <h2>${sensor?text('How it works','工作原理'):text('Project overview','项目概述')}</h2>
    <p>${both(abstract)}</p>
    ${resources.length?'<div class="refs">'+resources.join('')+'</div>':''}
   </section>`;
 const play=lab?'<section id="play" data-lab="'+lab+'"></section>':'';
 const layers=chip?'<section id="layers" data-chip="'+id+'"></section>':'';
 const footer=`<footer class="case-wrap"><a href="/#${id}">← ${text('Back to projects','返回项目列表')}</a>${repo?'<a href="'+repo+'">GitHub ↗</a>':''}<a href="/research/${next}/">${text('Next project','下一个项目')} →</a></footer>`;
 return {scripts,mast,hero,toc,overview,play,layers,footer}
};
