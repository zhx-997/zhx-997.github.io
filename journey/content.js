'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const repo='https://github.com/zhx-997/', notes='https://zhx-997.github.io/research/';
const cpu=repo+'a-6-stage-pipeline-65nm-process-implementation-CPU', kwt=repo+'server5-10user';
const paths=[
 {name:['电磁波','Waves'],first:['电磁场与电磁波、信号与系统','Electromagnetic Fields and Waves, Signals and Systems'],now:['微波工程与天线设计、高频电子线路','Microwave Engineering and Antenna Design, High-Frequency Electronic Circuits'],next:['射频集成电路设计、光电子学','RF IC Design, Optoelectronics'],link:'#pressure',call:['双模压力传感与超表面','Sensing and metasurfaces']},
 {name:['数字电路','Digital'],first:['数字电子技术、数据结构','Digital Electronics, Data Structures'],now:['数字电子系统的设计自动化、集成电路测试与验证方法学、人工智能理论与实践','Digital Design Automation, IC Testing and Verification, AI Theory and Practice'],next:['数字集成电路分析与设计、集成系统芯片设计原理、嵌入式系统、嵌入式系统课程设计','Digital IC Design, System-on-Chip Design, Embedded Systems and Design Lab'],link:'#cpu',call:['CPU117 与 Stream72','CPU117 and Stream72']},
 {name:['半导体器件','Devices'],first:['大学物理、电路理论','University Physics, Circuit Theory'],now:['半导体物理、集成电路工艺技术与版图设计实践','Semiconductor Physics, IC Process and Layout Lab'],next:['半导体器件原理','Semiconductor Devices'],link:'#kwt',call:['从电路看整机布线','Inspect the routed design']},
 {name:['模拟电路','Analog'],first:['电路理论、模拟电子技术','Circuit Theory, Analog Electronics'],now:['模拟集成电路分析与设计、网络综合原理','Analog IC Analysis and Design, Network Synthesis'],next:['集成电路信号完整性分析','Signal Integrity in ICs'],link:'#courses',call:['查看培养方案','Curriculum overview']}
];
function subjects(p){
 return '<div class="subject">'+['first','now','next'].map((k,n)=>'<div class="courseLine"><span class="meta">'+tr(['基础','大三上','大三下计划'][n],['Foundation','Fall 2026','Planned · 2027'][n])+'</span><span>'+pair(p[k])+'</span></div>').join('')+'<div class="refs">'+(p.link==='#courses'?'':'<a href="'+p.link+'">'+pair(p.call)+'</a>')+'<button data-plan>'+tr('同济培养方案','Degree structure')+'</button></div></div>'
}
function modal(title,html){
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#viewer').open)$('#viewer').showModal();$('#viewer').scrollTop=0;
}
$('#viewer').addEventListener('click',e=>{if(e.target.closest('#close,[data-return],a')||e.target===$('#viewer'))$('#viewer').close()});
$('#viewer').addEventListener('close',()=>document.documentElement.style.overflow='');
function courseList(){
 const plan='<div class="refs"><button data-plan>'+tr('同济大学 · 培养方案','Tongji curriculum')+'</button></div>';
 const rows=[1,0,2,3].map(i=>{
  const p=paths[i];
  return '<section class="course-group"><h3>'+pair(p.name)+'</h3>'+subjects(p).replace(/<button data-plan>[^<]+<\/button>/,'')+'</section>';
 });
 modal(tr('我的课程','Coursework'),rows.join('')+plan)
}
function openCourse(i){let p=paths[i];modal(tr('我的课程 · ','My courses · ')+pair(p.name),subjects(p))}
const pictures={
'routing.png':['E203 与 Stream72 · Nangate45 整机布线图，KLayout 导出','E203 and Stream72 · Nangate45 routing, exported from KLayout'],
'interconnect.png':['加速器西侧 g_rdata[0] 引脚，M2 至 M5 金属层与过孔 · 14 × 8 µm','West-side g_rdata[0] pin · M2–M5 metal and vias · 14 × 8 µm']
};
function viewPic(pic){modal(pair(pictures[pic]),'<a href="figures/'+pic+'" target="_blank" rel="noopener"><img src="figures/'+pic+'" alt="'+pair(pictures[pic])+'"></a><a class="textlink" href="figures/'+pic+'" target="_blank" rel="noopener">'+tr('打开原图 ↗','Full resolution ↗')+'</a>'+(pic==='routing.png'||pic==='interconnect.png'?'<div class="refs"><button data-pic="routing.png">'+tr('整机布线','System layout')+'</button><button data-pic="interconnect.png">'+tr('引脚局部','Pin detail')+'</button><a href="'+kwt+'/blob/main/physical/stream72/README.md">'+tr('物理设计记录','Design notes')+'</a></div>':''))}
const petNames=['desktop','hands','momotalk'];
let petIndex=Math.max(0,petNames.indexOf(query.get('view')));
function showPet(){
 const media=$('.photo.pet'),img=media.querySelector('img'),buttons=document.querySelectorAll('.views button');
 const alt=[tr('轮椅桌宠待机动作','Desktop pet idle animation'),tr('键盘与鼠标联动','Keyboard and mouse interaction'),tr('桃信聊天窗口，示例对话','MomoTalk window with a sample conversation')][petIndex];
 const file='figures/'+['pet.webp','hands.webp','momotalk.png'][petIndex];
 if(img.getAttribute('src')!==file)img.src=file;
 img.alt=alt;
 media.href=repo+'dsh-himari-pet'+['/blob/main/docs/media/Himari-Gestures.mp4','/blob/main/HimariLive/Himari-Hands.mp4','#桃信'][petIndex];
 media.setAttribute('aria-label',alt);
 buttons.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===petIndex)));
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('EN','中文');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 const history=[
 ['从机械转入微电子','From mechanical engineering to microelectronics'],
 ['在同济中德学院研究机器人路径规划','Robot motion planning at Tongji’s Sino-German College'],
 ['带队设计 RISC-V 处理器 CPU117','Leading the CPU117 RISC-V team'],
 ['为蜂鸟 E203 设计语音识别加速器','Accelerating keyword spotting on the Hummingbird E203'],
 ['用 AI 设计天线','Antenna design with AI']
 ];
 $('#history').innerHTML=history.map(a=>'<h3>'+pair(a)+'</h3>').join('');
 const projects=[
 {
  "en": "CPU117 is a seven-stage, single-issue RISC-V processor with dynamic branch prediction. Instruction fetch and data access each use separate request and response stages, giving both synchronous memories a full clock cycle to return data. An eight-entry branch target buffer stores recent destinations, and a one-bit history records the direction of each branch. The predictor missed three of 181 conditional branches in the test program. We verified the processor against a reference model and implemented the core using the SKY130 HD standard-cell library.",
  "zh": "CPU117 是一款采用动态分支预测的七级流水线 RISC-V 处理器。取指和访存各自分为请求、返回两级，指令存储器和数据存储器都有一个完整的时钟周期返回数据。取指级通过 8 项分支目标缓存记录跳转地址，并根据每条分支上一次的执行结果预测跳转方向。在测试程序的 181 次条件分支中，处理器仅误判 3 次。我们逐条核对了指令执行结果，并使用 SKY130 HD 标准单元库完成物理设计。",
  "facts": [
   [
    "Architecture",
    "32-bit, in-order, single-issue · RV32I subset",
    "架构",
    "32 位单发射、顺序执行 · RV32I 子集"
   ],
   [
    "Tools",
    "Yosys, OpenROAD, OpenSTA, KLayout",
    "工具",
    "Yosys、OpenROAD、OpenSTA、KLayout"
   ],
   [
    "RTL verification",
    "23 test programs · 5,057 instruction commits checked",
    "RTL 验证",
    "23 组程序全部通过，核对 5,057 次指令提交"
   ],
   [
    "Physical design",
    "SKY130 HD · 80 MHz constraint · DRC and LVS clean",
    "物理设计",
    "SKY130 HD · 80 MHz 时钟约束 · DRC、LVS 通过"
   ]
  ],
  "title": [
   "CPU117 · 七级流水线 RISC-V 处理器",
   "CPU117, a Seven-Stage RISC-V Processor",
   "RTL · Verification · Synthesis · Place and Route"
  ]
 },
 {
  "en": "Stream72 accelerates the first linear layer of the KWT-1 feed-forward network for keyword spotting. The Hummingbird E203 configures a DMA engine to stream compressed inputs and weights over a 32-bit system bus. The controller divides 256 output channels into 16 groups. As the 4 × 16 multiply–accumulate array processes one group, the DMA engine writes back the previous group and loads the next set of weights into a second buffer. Across 24 tasks, grouped prefetch increased simulated throughput by 48.19% over loading the full layer before computation.",
  "zh": "Stream72 面向语音关键词识别模型 KWT-1，加速其前馈网络中的第一个线性层。蜂鸟 E203 配置 DMA，通过 32 位系统总线传输压缩后的输入和权重。控制器将 256 个输出通道分为 16 组。4 × 16 乘加阵列计算当前组时，DMA 写回上一组的结果，并将下一组权重装入另一页缓冲区。在相同阵列上对 24 项任务进行仿真，分组预取较整层装载提高了 48.19% 的吞吐量。",
  "facts": [
   [
    "Role",
    "ASIC team lead · MAC design, synthesis and timing analysis",
    "职责",
    "ASIC 赛道队长 · 乘加单元设计、逻辑综合与时序分析"
   ],
   [
    "Memory system",
    "32-bit system bus · 72 SRAM macros",
    "存储系统",
    "32 位系统总线 · 72 块 SRAM 宏"
   ],
   [
    "Controlled comparison",
    "24 tasks · 31.45% less energy per task, estimated from switching activity",
    "24 项任务对照",
    "按门级开关活动估算，单任务能耗降低 31.45%"
   ],
   [
    "RTL verification",
    "7,200 tasks · 91,238,400 output words matched the reference",
    "整机 RTL 验证",
    "7,200 项任务，91,238,400 个输出字与参考值逐一相符"
   ]
  ],
  "title": [
   "Stream72 · 蜂鸟 E203 上的 KWT-1 加速器",
   "Stream72, a KWT-1 Accelerator for Hummingbird E203",
   "ASIC · Hardware / Software Co-design · Timing Analysis"
  ]
 },
 {
  "en": "I designed a lightweight classifier for melanoma screening from dermoscopic images. Working with a coauthor of OrthKD, I extended the method to three teachers by comparing each input against a fixed set of six reference images. The resulting similarity scores have the same meaning across networks with different feature spaces. One branch of the student learns the teachers’ mean response. Two additional branches capture the differences between the teacher groups. Inference requires only the MobileNetV3-Large backbone and a binary classification head.",
  "zh": "我与 OrthKD 的作者合作，研究如何将多个教师模型的特征迁移到轻量级皮肤镜图像分类网络。为对齐不同网络的特征空间，我设计了基于参照图像的分组蒸馏方法。三个教师模型分别计算输入图像与同一组六张参照图的余弦相似度。学生网络用一个共享分支拟合总体均值，用两个分组分支学习各组相对均值的正偏差。推理时仅保留 MobileNetV3-Large 和二分类头。",
  "facts": [
   [
    "Backbone",
    "MobileNetV3-Large",
    "学生网络",
    "MobileNetV3-Large"
   ],
   [
    "Exported model",
    "4,204,594 parameters",
    "推理模型",
    "4,204,594 个参数"
   ],
   [
    "Training",
    "Grouped distillation · 3 projection heads",
    "训练方法",
    "分组蒸馏 · 三个投影分支"
   ],
   [
    "Alignment",
    "Six reference images · Cosine similarity",
    "特征对齐",
    "六张参照图 · 余弦相似度"
   ]
  ],
  "title": [
   "基于多教师分组蒸馏的黑色素瘤图像分类",
   "Grouped Multi-Teacher Distillation for Melanoma Classification",
   "Computer Vision · Knowledge Distillation · PyTorch"
  ]
 },
 {
  "en": "In this work, a passive dual-mode differential pressure sensor based on nested split rings and a micro-pyramid polydimethylsiloxane (PDMS) spacer is proposed. Under linearly polarized illumination, the sensor excites a pressure-insensitive lower resonant mode and a highly sensitive upper resonant mode, using their frequency difference to determine the applied pressure while suppressing environmental common-mode drift. The PDMS spacer employs a vertically symmetric micro-pyramid structure that lowers compressive stiffness and significantly enhances the frequency-shift response. Simulation results show that over 0–55 kPa, the lower mode remains stable while the upper mode decreases linearly with increasing pressure, achieving an average differential sensitivity of 22.456 MHz/kPa. Requiring no active chip or power supply, the proposed sensor is well suited for passive wireless pressure sensing in industrial and structural health monitoring.",
  "zh": "本文提出一种基于嵌套开口环和微金字塔形聚二甲基硅氧烷（PDMS）间隔层的无源双模差分压力传感器。在线极化波照射下，传感器同时激发对压力不敏感的低频谐振模式和高灵敏度的高频谐振模式，通过两者的频率差测量外加压力，并抑制环境引起的共模漂移。PDMS 间隔层采用上下对称的微金字塔结构，降低压缩刚度，增强频移响应。仿真结果表明，在 0–55 kPa 范围内，低频模式保持稳定，高频模式随压力增加而线性下降，平均差分灵敏度为 22.456 MHz/kPa。该传感器无需有源芯片或电源，适用于工业监测和结构健康监测中的无源无线压力测量。",
  "facts": [
   [
    "Authors",
    "Hao Xuan Zeng, Mei Song Tong",
    "作者",
    "曾浩轩、童美松"
   ],
   [
    "Structure",
    "Nested copper split rings · PDMS spacer",
    "结构",
    "嵌套铜开口环 · PDMS 间隔层"
   ],
   [
    "Simulation",
    "Ansys HFSS · Dual-mode resonance",
    "电磁仿真",
    "Ansys HFSS · 双模谐振"
   ],
   [
    "PIERS 2027",
    "First author · Abstract accepted",
    "PIERS 2027",
    "第一作者 · 会议摘要已接收"
   ]
  ],
  "title": [
   "基于微金字塔 PDMS 间隔层的无源双模差分压力传感器",
   "A Passive Dual-Mode Differential Pressure Sensor Based on a Micro-Pyramid PDMS Spacer",
   "Microwave Sensing · Electromagnetics · PIERS 2027"
  ]
 },
 {
  "en": "Optical metasurfaces can direct an incident beam into several diffraction orders. In the inverse problem, the wavelength and desired power in each order are specified, while the shape and height of a repeating unit cell are unknown. I developed a conditional diffusion approach that refines multiple starting geometries in parallel. A forward model estimates the transmitted power of each candidate and ranks the designs. Rigorous coupled-wave analysis then evaluates the shortlisted structures against the target power distribution.",
  "zh": "光学超表面可以将入射光分配到多个衍射级次。给定入射波长和各级次的目标透射功率，逆设计需要确定周期单元的平面图案与高度。我从多组代表性几何结构出发，用条件扩散模型并行生成候选单元。正向模型先预测各候选结构的透射功率，根据与目标分布的偏差排序，再用严格耦合波分析逐一复核入围结构的分光效果。",
  "facts": [
   [
    "Benchmark",
    "MetaGen B2",
    "基准任务",
    "MetaGen B2"
   ],
   [
    "Design variables",
    "Unit-cell pattern and height",
    "设计变量",
    "周期单元的图案与高度"
   ],
   [
    "Generation",
    "Conditional diffusion",
    "生成方法",
    "条件扩散模型"
   ],
   [
    "Evaluation",
    "Rigorous coupled-wave analysis",
    "电磁仿真",
    "严格耦合波分析（RCWA）"
   ]
  ],
  "title": [
   "基于条件扩散模型的光学超表面逆设计",
   "Inverse Design of Optical Metasurfaces with Conditional Diffusion",
   "MetaGen B2 · Diffraction · RCWA"
  ]
 },
 {
  "title": [
   "BA pet · 3D 桌宠与桃信",
   "BA pet, a 3D Desktop Companion with MomoTalk",
   "Python · ModernGL · Three.js · PySide6"
  ],
  "zh": "我基于 BApet 开发了 Windows 桌宠和桃信聊天窗口。桌宠端从原始动画中提取手腕相对头部的轨迹，结合双骨骼逆向运动学，将挥手、托腮等动作迁移到坐姿模型上。直播端使用同一套模型，根据键盘和鼠标输入驱动手指与手腕。双击桌宠可打开桃信，接续角色刚说过的台词。千问和 Codex 分别保留会话和草稿，切换模型后可以接着上次的内容输入。",
  "en": "I extended BApet with a Windows desktop companion and a MomoTalk chat window. The desktop renderer transfers gestures to a seated model by tracking the wrists relative to the head and solving for each elbow with two-bone inverse kinematics. A Three.js view drives the same character from keyboard and mouse events. Double-clicking the character opens MomoTalk, where the conversation can pick up from a recent line of dialogue. Qwen and Codex each keep their own conversation and draft when the user switches between them.",
  "facts": [
   [
    "Desktop",
    "Windows · PySide6, ModernGL",
    "桌面端",
    "Windows · PySide6、ModernGL"
   ],
   [
    "Animation",
    "Skeletal retargeting · Two-bone IK",
    "角色动画",
    "骨骼动作重定向 · 双骨骼逆向运动学"
   ],
   [
    "Interaction",
    "12 idle gestures · Keyboard and mouse input",
    "交互",
    "12 个待机动作 · 键盘与鼠标联动"
   ],
   [
    "MomoTalk",
    "Qwen via DSH · Codex CLI",
    "桃信",
    "千问（DSH）· Codex CLI"
   ]
  ]
 },
 {
  "en": "We developed a search strategy for a quadruped robot equipped with a radio direction finder and a short-range camera. Each bearing measurement constrains the transmitter to an angular sector. Intersecting the sectors gives a feasible region. We use the center of its minimum enclosing circle to minimize the worst-case distance to the transmitter. In test case C, the same three measurements reduced that distance from 21.52 m to 17.12 m, placing the entire region within the camera’s 20 m range.",
  "zh": "在无线电干扰源搜索任务中，机器狗可以测量信号来向，但需要进入 20 米范围内才能完成光学定位。我们将各次测向的角度误差表示为扇形区域，取交集得到干扰源的可行域，再以最小覆盖圆的圆心作为观测点，使观测点到最远候选位置的距离最小。在算例 C 中，沿用前三次测量数据，最远距离由 21.52 米降至 17.12 米，整个可行域进入相机探测范围。",
  "facts": [
   [
    "Contest",
    "CUMCM 2026 · Problem B",
    "赛题",
    "2026 年全国大学生数学建模竞赛 B 题"
   ],
   [
    "Bearing uncertainty",
    "±1°",
    "测向误差",
    "±1°"
   ],
   [
    "Omnidirectional search",
    "7 stations · 968.902 m covering radius",
    "全向源搜索",
    "七站布局 · 覆盖半径 968.902 米"
   ],
   [
    "Localization",
    "Worst-case distance, 21.52 m to 17.12 m",
    "定位结果",
    "算例 C 最远距离由 21.52 米降至 17.12 米"
   ]
  ],
  "title": [
   "无线电干扰源的快速自动定位与清除",
   "Radio Interference Localization and Search Planning for a Quadruped Robot",
   "Geometric Optimization · Motion Planning · CUMCM 2026"
  ]
 }
];
 const media=[
 '<canvas id="cpuImage" role="img" aria-label="'+tr('七级 CPU117 标准单元布局','CPU117 placement')+'"></canvas>',
 '<canvas id="kwtImage" role="img" aria-label="'+pair(pictures['routing.png'])+'"></canvas>',
 '<img src="figures/distillation.svg" loading="lazy" alt="'+tr('三教师分组蒸馏架构','Grouped distillation architecture')+'">',
 '<img src="figures/pressure.png" loading="lazy" alt="'+tr('传感器 HFSS 仿真模型','HFSS sensor geometry')+'">',
 '<img src="figures/pattern.svg" loading="lazy" alt="'+tr('超表面单元结构','Metasurface unit cell')+'">',
 '<img loading="lazy" alt="">',
 '<img src="figures/geometry.svg" loading="lazy" alt="'+tr('干扰源交会定位','Localization geometry')+'"><img src="figures/coverage.svg" loading="lazy" alt="'+tr('七站覆盖','Seven-station coverage')+'">'
 ];
 const sources=[cpu,kwt,repo+'DermTriage','','',repo+'dsh-himari-pet',repo+'CUMCM-2026-B'];
 const archive=['riscv','kwt','distillation','pressure','metasurface','pet','modeling'];
 const reports=[cpu+'/blob/main/docs/CPU117-seven-stage.tex',kwt+'/blob/main/analysis/stream72/README.md',sources[2]+'#readme','','',sources[5]+'/blob/main/HimariLive/assets/motion.js',sources[6]+'/blob/main/tex/report.tex'];
 $('#work').innerHTML=projects.map((a,i)=>{
  const id=['cpu','kwt','distill','pressure','meta','pet','model'][i],title=pair(a.title),link=i===5?sources[i]+'/blob/main/HimariLive/Himari-Hands.mp4':notes+archive[i]+'/';
  const specs=a.facts.map(f=>'<div><dt>'+tr(f[2],f[0])+'</dt><dd>'+tr(f[3],f[1])+'</dd></div>').join('');
  const side=i===5?'<a href="'+sources[5]+'#桃信">'+tr('桃信说明','MomoTalk')+'</a>':i<2?'<button data-stop="'+(i?5:3)+'">'+tr('版图动画','Layout')+'</button>'+(i?'<button data-pic="routing.png">'+tr('布线原图','Routing')+'</button>':''):'';
  const href=i<2?link:['figures/distillation.svg','figures/pressure.png','figures/pattern.svg',sources[5]+'/blob/main/docs/media/Himari-Gestures.mp4','figures/coverage.svg'][i-2];
  const picture='<a href="'+href+'" aria-label="'+title+'" class="photo '+id+'">'+media[i]+'</a>';
  const visual=i===5?'<div class="showcase">'+picture+'<div class="views">'+[tr('轮椅桌宠','Desktop'),tr('键鼠联动','Keyboard'),tr('桃信','MomoTalk')].map((name,n)=>'<button data-view="'+n+'" aria-pressed="'+(n===0)+'">'+name+'</button>').join('')+'</div></div>':picture;
  return '<article id="'+id+'" class="feature">'+visual+'<div><h3><a href="'+(i===5?sources[i]:link)+'">'+title+'</a></h3><div class="kicker">'+a.title[2]+'</div><p>'+tr(a.zh,a.en)+'</p><dl class="spec">'+specs+'</dl><div class="refs"><a href="'+link+'">'+(i===5?tr('键鼠联动 →','Keyboard demo →'):tr('项目详情 →','Case study →'))+'</a>'+side+(reports[i]?'<a href="'+reports[i]+'">'+(i===5?tr('动作实现','Motion code'):tr('技术文档','Report'))+'</a>':'')+(i===5?'<a href="'+href+'">'+tr('演示视频','Watch demo')+'</a>':sources[i]?'<a href="'+sources[i]+'">GitHub</a>':'')+'</div></div></article>'
 }).join('');
 showPet();
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('show'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu')){$('#menu').setAttribute('aria-expanded','false');$('#nav').classList.remove('show')}
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
 if(b.dataset.view!==undefined){
  petIndex=Number(b.dataset.view);
  showPet();
  if(location.hash==='#pet'||query.has('view')){
   const url=new URL(location.href);
   if(petIndex)url.searchParams.set('view',petNames[petIndex]);else url.searchParams.delete('view');
   history.replaceState(history.state,'',url);
  }
 }
 if(b.dataset.pic)viewPic(b.dataset.pic);
 if(b.hasAttribute('data-plan')){modal(tr('同济大学 · 2024 级微电子培养方案','Tongji · Microelectronics curriculum'),$('#degree').innerHTML);if(en)$$('#modalBody [data-en]').forEach(n=>n.textContent=n.dataset.en)}
 if(b.dataset.field)openCourse(+b.dataset.field);
 if(b.dataset.stop){e.preventDefault();gotoStop(+b.dataset.stop)}
 const h=b.getAttribute('href');if(h?.startsWith('#')&&h.length>1){
 const anchor=$(h);if(anchor?.tagName==='DETAILS')anchor.open=true;
 if(h==='#courses'){e.preventDefault();courseList()}if(h==='#journey'){e.preventDefault();gotoStop(0)}
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show'))$('#menu').click()});
