'use strict';
// Specs in the opening spread refer to a single implementation per project.
const cases={
 cpu:{
  label:'CPU117   /   RV32I   ·   SKY130 HD',
  name:['CPU117<br>七级流水线 RISC-V 处理器','CPU117, a seven-stage RISC-V processor'],
  summary:['在相同的 8 组混合程序上，七级核执行 4,285 条指令所需的周期从 4,905 降到 4,529。短分支预测出错时，处理器可以保留取指级中已有的目标指令。','The new seven-stage core ran 4,285 instructions across eight mixed programs in 4,529 cycles, down from 4,905. On a short branch it can keep the target instruction already in the fetch stage.'],
  scope:['六级参赛版采用台积电 65 nm LP 工艺。赛后重构的七级核采用 SKY130 HD，布线后通过 80 MHz 时序检查。','The six-stage contest entry used TSMC 65 nm LP. I implemented the seven-stage core in SKY130 HD and verified timing at 80 MHz after routing.'],
  metrics:[['40','RV32I 基础指令','RV32I base instructions'],['7.67%','相较初版七级核的周期降幅','Fewer cycles vs. the original seven-stage core'],['51 / 51','各仿真阶段通过的测试','Tests passed at each of three stages'],['9,631','每个阶段核对的指令提交次数','Instruction commits checked per stage']],
  image:'cpu117/die-shot-0.webp',caption:['初版七级核的布线渲染。点击查看五层金属互连。','Routing on the first seven-stage core. Select the image to explore its five metal layers.'],
  lab:'cpu',primary:['预测下一次跳转','Predict a branch'],
  items:[['rv32i','指令跟踪','Instruction traces'],['play','分支预测','Branch prediction'],['layers','三维版图','3D layout'],['instruction','加载指令','A load instruction'],['workings','七级流水线','Pipeline'],['eda','参赛版流程','Design flow'],['placement','布局与布线','Physical design']]
 },
 kwt:{
  label:'KWT-1   /   E203   ·   STREAM72',
  name:['蜂鸟 E203 · KWT‑1<br>关键词识别加速器','A KWT-1 accelerator for the Hummingbird E203'],
  summary:['蜂鸟 E203 通过控制寄存器启动 Stream72，计算 KWT-1 前馈网络的第一个线性层（FC1）。乘加阵列计算当前组时，DMA 先写回上一组结果，再预取下一组权重。','Stream72 computes the first linear layer (FC1) of each KWT-1 feed-forward block. The E203 starts a matrix operation by writing to the control registers. While the array computes one group, the DMA engine writes back the previous results, then fetches the next weights.'],
  scope:['整机仿真按 150 MHz 折算，计时从任务参数传输开始，至末笔写回应答结束。','System simulation at 150 MHz. Timing starts with the task parameters and ends with the final write acknowledgement.'],
  metrics:[['4 × 16','乘加阵列规模','MAC array'],['7,200','单层任务数，600 条输入 × 12 层','Layer tasks across 600 inputs and 12 layers'],['3,368.48','吞吐量（项/秒），含传输与写回','Layer tasks/s including transfer and writeback'],['0.112%','各层相对浮点参考的最大 NRMSE','Maximum per-layer NRMSE vs. floating point']],
  caption:['加速器布线图','Accelerator routing'],
  how:['一次 FC1 运算将 99 × 64 的输入矩阵与 64 × 256 的权重矩阵相乘，再按输出通道加上偏置。输入矩阵只装载一次，256 个输出通道分为 16 组，每组共用一块 64 × 16 的权重矩阵。阵列每批处理 4 行，最后一批写回 3 行。','FC1 multiplies a 99 × 64 input matrix by a 64 × 256 weight matrix and adds a bias per output channel. The input matrix is loaded once. Each of the 16 groups of output channels uses a 64 × 16 weight tile. The array processes four rows per batch and writes three rows in the last batch.'],
  lab:'kwt',primary:['乘加阵列','MAC array'],
  items:[['explorer','设计空间探索','Design explorer'],['play','乘加阵列','MAC array'],['layers','三维版图','3D layout'],['workings','分组预取','Prefetching'],['routing','布线与引脚','Routing and pins']]
 },
 distill:{
  label:'DERMTRIAGE   /   ORTHKD   ·   MOBILENETV3',
  name:['DermTriage<br>皮肤镜图像中的黑色素瘤识别','DermTriage, a compact model for melanoma recognition'],
  summary:['我与 OrthKD 的一位作者将双教师蒸馏引入皮肤镜图像分类。我负责轻量学生网络，训练时让它从两种视觉模型学习，部署时只保留一条推理路径。','I worked with an author of OrthKD to adapt dual-teacher distillation to dermoscopy. I designed the student to learn from two vision models in training and run on its own at inference.'],
  scope:['参赛作品采用单个卷积网络，获 AI + 医学赛道优胜奖。双教师消融实验和赛后扩展的三教师原型分别展示。','Our single-CNN entry won a Merit Award. The two-teacher ablation study and my subsequent three-teacher prototype are shown separately.'],
  metrics:[['2','OrthKD 方案中的教师网络','Teachers in the OrthKD design'],['960 → 768','每个投影分支的输入与输出维度','Input and output widths of each projection'],['4,204,594','独立推理的学生网络参数量','Parameters in the exported student'],['1','推理时运行的网络','Network needed at inference']],
  image:'motion/distill-thumb.webp',caption:['皮肤镜采集过程示意。交互示例使用硅胶仿体图像。','Illustration of image acquisition. The replay uses an image of a silicone phantom.'],
  lab:'derm',primary:['对照教师输出','Play with it'],
  items:[['architecture','双教师设计','Two teachers'],['derm-ablation','消融实验','Ablations'],['workings','三教师原型','Three teachers'],['play','六张参照图','Six references'],['derm-groups','分组蒸馏','Grouped targets'],['derm-training','训练回放','Training replay'],['derm-inference','学生推理','Inference']]
 },
 meta:{
  label:'METAGEN B2   /   SONGUNET   ·   RCWA',
  name:['MetaGen B2<br>光学超表面逆设计','MetaGen B2, inverse design of optical metasurfaces'],
  summary:['我用图案的几何聚类中心作为采样起点，研究如何用更少的去噪步骤找到满足目标分光比例的超表面单元。固定官方预训练权重后，我把采样从百步缩短到八步。','I use the centers of geometric clusters as starting points to design unit cells for a target power distribution. Keeping the official pretrained weights fixed, I reduced sampling from 100 steps to eight.'],
  scope:['两种方法对每个目标使用相同的电磁仿真预算。相对功率误差在 10% 以内计为达标。另一个实验单独比较我训练的两步模型与百步基线。','Both samplers have the same simulation budget per target. A pass requires a relative power error of at most 10%. A separate experiment compares the two-step and 100-step models I trained.'],
  metrics:[['100 → 8','固定权重下的去噪步数','Denoising steps with frozen weights'],['58 / 60','八步与百步各自达标的开发目标数','Targets met by each sampler'],['5.39×','含筛选与仿真的全流程中位加速比','Median speedup including screening and simulation'],['2.878%','八步平均相对功率误差，百步为 2.688%','Mean relative power error at eight steps vs. 2.688% at 100']],
  image:'meta-relief.webp',caption:['两步模型在 800 nm 下生成的周期结构。点击编辑第 38 号候选的单元图案。','A periodic structure from the separate two-step model at 800 nm. Select to edit the mask of candidate 38.'],
  lab:'meta',primary:['编辑一个单元','Play with it'],
  items:[['meta-frozen','八步推理','Eight-step inference'],['meta-m2','两步截断扩散','Two-step diffusion'],['play','编辑单元','Unit cell'],['meta-anchors','几何锚点','Anchors'],['meta-screen','候选筛选','Screening'],['meta-timing','两步耗时','M2 timing'],['structure','两步去噪','Denoising'],['relief','周期阵列','Array'],['architecture','网络架构','Architecture'],['workings','仿真对照','Simulation']]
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
  items:[['momotalk','桃信','MomoTalk'],['desktop','桌面漫游','Roaming'],['advice','投稿提醒','PIERS reminder'],['live','直播工作台','Streaming'],['workings','动作控制','Motion control']]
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
 const revision=name=>id==='cpu'&&name==='chip-stack'?'rv40a':id==='kwt'&&['kwt-lab','chip-stack'].includes(name)?'kwt15':'silicon9';
 const scripts=[lab&&(sensor?'sensor':lab+'-lab'),chip&&'chip-stack',sensor&&'readout','case'].filter(Boolean).map(name=>'<script defer src="/journey/'+name+'.js?v='+revision(name)+'"></script>').join('\n');
 const mast=`<header class="site-bar"><div class="case-wrap">
    <a class="brand" href="/">Haoxuan Zeng<span>${text('Microelectronics · Tongji University','微电子 · 同济大学')}</span></a>
    <nav>${link('/#projects','项目','Projects')}${link('/#experience','科研经历','Experience')}${link('/#publications','科研成果','Research')}${link('/#honors','荣誉','Honors')}</nav>
    <button type="button" id="switch">${text('中文','English')}</button>
    <button type="button" id="case-print">${text('Print','打印')}</button>
 </div></header>`;
 const stat=metrics?'<dl class="metrics">'+metrics.map(([value,z,e])=>'<div><dt>'+value+'</dt><dd>'+text(e,z)+'</dd></div>').join('')+'</dl>':'';
 const jump=chip?'layers':lab?'play':info.items[0][0];
 const graphic=id==='kwt'?'<div data-chip-cover="kwt"></div>':sensor?'<div data-sensor-cover></div>':image==='coverage-motion.svg'?'<img data-lang="zh" src="/figures/coverage-motion.svg" alt=""><img data-lang="en" src="/figures/coverage-motion-en.svg" alt="">':'<img src="/figures/'+image+'" alt="" fetchpriority="high">';
 const feature={cpu:'rv32i',kwt:'explorer',meta:'meta-frozen',distill:'derm-ablation'}[id];
 const primary=feature?local(info.items.find(x=>x[0]===feature)):lab?local(['play',...info.primary]):id==='model'?link(p.demo,'交互演示','Open demo'):link(repo,'查看源码','Source on GitHub');
 const cta=[primary,...(feature?[local(['play',...info.primary])]:[]),chip?local(['layers','三维版图','3D layout']):sensor?local(['readout','差分读出','Readout']):id==='pet'?local(['momotalk','打开桃信示例','See MomoTalk']):local([id==='distill'||id==='meta'?'architecture':'how','工作原理','How it works']),sensor?local(['publication','科研成果','Research']):local(['facts','参数与验证','Facts and checks'])];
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
 if(!sensor)table.unshift(info.how?['how','工作原理','How it works']:['how','项目概述','Overview']);
 if(movie)table.push(['film','动图','Animation']);
 if(!sensor)table.push(['facts','参数与验证','Facts and checks']);
 const toc='<div class="contents"><nav class="case-wrap" aria-label="Contents / 目录">'+table.map(local).join('')+'</nav></div>';
 const overview=`<section id="how" class="case-block">
    <h2>${sensor||info.how?text('How it works','工作原理'):text('Project overview','项目概述')}</h2>
    <p>${both(info.how||abstract)}</p>
    ${resources.length?'<div class="refs">'+resources.join('')+'</div>':''}
   </section>`;
 const play=lab?'<section id="play" data-lab="'+lab+'"></section>':'';
 const layers=chip?'<section id="layers" data-chip="'+id+'"></section>':'';
 const footer=`<footer class="case-wrap"><a href="/#${id}">← ${text('Back to projects','返回项目列表')}</a>${repo?'<a href="'+repo+'">GitHub ↗</a>':''}<a href="/research/${next}/">${text('Next project','下一个项目')} →</a></footer>`;
 const extra={cpu:'rv32i',kwt:'kwt14',meta:'meta14',distill:'derm14'}[id];
 const assets=extra?'<link rel="stylesheet" href="/journey/'+extra+'.css?v='+(id==='cpu'?'rv40a':'lab14')+'">\n'+(id==='meta'?'':'<script defer src="/journey/'+extra+'.js?v='+(id==='cpu'?'rv40a':id==='kwt'?'kwt15':'lab14')+'"></script>\n'):'';
 return {scripts:assets+scripts,mast,hero,toc,overview,play,layers,footer}
};
