'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const repo='https://github.com/zhx-997/', notes='https://zhx-997.github.io/research/';
const cpu=repo+'a-6-stage-pipeline-65nm-process-implementation-CPU', kwt=repo+'server5-10user';
const paths=[
 {name:['电磁波','Waves'],color:'#2355b1',pct:30,q:['压力怎样改变一个谐振峰？','Can we read pressure from a shift in frequency?'],
  story:['一块微金字塔形的 PDMS 垫片受压后，两个谐振模式的响应不同。我用它们的频差读压力。做光学超表面时，我把问题倒过来，从希望得到的分光结果出发寻找结构。','A micro-pyramid spacer responds to pressure. The two resonances respond differently, so I can read the change in their separation. In optical inverse design, I work backwards from a desired power distribution to a structure.'],
  first:['电磁场与电磁波、信号与系统','Electromagnetic Fields and Waves, Signals and Systems'],now:['微波工程与天线设计、高频电子线路','Microwave Engineering and Antenna Design, High-Frequency Electronic Circuits'],next:['射频集成电路设计、光电子学','RF IC Design, Optoelectronics'],link:'#pressure',call:['双模压力传感与超表面','Sensing and metasurfaces']},
 {name:['数字电路','Digital'],color:'#007464',pct:30,q:['一条指令，到底需要几拍？','How many cycles does an instruction take?'],
  story:['做 CPU117 时，我第一次需要同时看懂 Verilog、波形和时序报告。后来做 KWT-1 加速器，我开始数另一种周期，乘加阵列有多少拍在等数据。','CPU117 made me read Verilog, waveforms and timing reports together. On the KWT-1 accelerator I started counting something else — the cycles the array spent waiting for data.'],
  first:['数字电子技术、数据结构','Digital Electronics, Data Structures'],now:['数字电子系统的设计自动化、集成电路测试与验证方法学、人工智能理论与实践','Digital Design Automation, IC Testing and Verification, AI Theory and Practice'],next:['数字集成电路分析与设计、集成系统芯片设计原理、嵌入式系统、嵌入式系统课程设计','Digital IC Design, System-on-Chip Design, Embedded Systems and Design Lab'],link:'#cpu',call:['CPU117 与 Stream72','CPU117 and Stream72']},
 {name:['半导体器件','Devices'],color:'#ad501c',pct:30,q:['一个晶体管为什么能当开关？','What makes a transistor switch?'],
  story:['写 RTL 时，0 和 1 是最自然的起点。半导体物理让我往下再看一层，栅极电压怎样改变沟道里的载流子？回头再看芯片时序，开关需要时间这件事就具体了。','Writing RTL, I take zeros and ones for granted. Semiconductor physics made me look at the carriers under a gate. It gives physical meaning to the delay that shows up in timing reports.'],
  first:['大学物理、电路理论','University Physics, Circuit Theory'],now:['半导体物理、集成电路工艺技术与版图设计实践','Semiconductor Physics, IC Process and Layout Lab'],next:['半导体器件原理','Semiconductor Devices'],link:'#kwt',call:['从电路看整机布线','Inspect the routed design']},
 {name:['模拟电路','Analog'],color:'#815293',pct:10,q:['同一只管子，怎样用来放大信号？','How does the same device amplify a signal?'],
  story:['做数字电路时，我关心高、低电平。分析放大器时，我先找到静态工作点，再看输入变化一点，输出会变化多少。把两种问题放在一起，才看清了同一只晶体管的不同用法。','Digital logic asks whether a voltage is high or low. An amplifier asks how much the output changes around a bias point. Both questions start with the same transistor.'],
  first:['电路理论、模拟电子技术','Circuit Theory, Analog Electronics'],now:['模拟集成电路分析与设计、网络综合原理','Analog IC Analysis and Design, Network Synthesis'],next:['集成电路信号完整性分析','Signal Integrity in ICs'],link:'#courses',call:['查看培养方案','Curriculum overview']}
];
function subjectText(p,modal=false){
 return '<div class="subject">'+(modal?'<h3>'+pair(p.q)+'</h3>':'')+'<p>'+pair(p.story)+'</p>'+['first','now','next'].map((k,n)=>'<div class="courseLine"><span class="meta">'+tr(['相关基础','大三上','大三下计划'][n],['Foundations','Fall 2026','Planned · 2027'][n])+'</span><span>'+pair(p[k])+'</span></div>').join('')+'<div class="refs"><a href="'+p.link+'">'+pair(p.call)+'</a>'+(modal?'<button data-return>'+tr('回到时间轴','Back to the timeline')+'</button>':'')+'</div></div>';
}
function modal(title,html){
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#viewer').open)$('#viewer').showModal();$('#viewer').scrollTop=0;
}
$('#viewer').addEventListener('click',e=>{if(e.target.closest('#close,[data-return],a')||e.target===$('#viewer'))$('#viewer').close()});
$('#viewer').addEventListener('close',()=>document.documentElement.style.overflow='');
function openCourse(i){let p=paths[i];modal(pair(p.name)+' · '+p.pct+'%',subjectText(p,true))}
const pictures={
'gear.svg':['机械大类 · 齿轮示意图','Mechanical engineering · Gear study'],
'bne.png':['六级竞赛版 · 分支误预测的纠正波形','Six-stage contest core · Branch misprediction recovery'],
'routing.png':['E203 与 Stream72 · 赛后 Nangate45 整机布线图，KLayout 导出','E203 and Stream72 · Post-contest Nangate45 routing, exported from KLayout'],
'interconnect.png':['加速器西侧 g_rdata[0] 引脚，M2 至 M5 金属层与过孔 · 14 × 8 µm','West-side g_rdata[0] pin · M2–M5 metal and vias · 14 × 8 µm']
};
function viewPic(pic){modal(pair(pictures[pic]),'<img src="figures/'+pic+'" alt="'+pair(pictures[pic])+'"><p class="meta">'+pair(pictures[pic])+'</p>'+(pic==='routing.png'||pic==='interconnect.png'?'<div class="refs"><button data-pic="routing.png">'+tr('整机布线','System layout')+'</button><button data-pic="interconnect.png">'+tr('引脚局部','Pin detail')+'</button><a href="'+kwt+'/blob/main/physical/stream72/README.md">'+tr('物理设计记录','Design notes')+'</a></div>':''))}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('EN','中文');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 const history=[
  ['2024.09',tr('同济大学','Tongji University'),tr('从机械大类出发','Starting in mechanical engineering'),tr('本科入学 · 后转入电子与信息工程学院','Undergraduate studies · Transfer to Electronic and Information Engineering'),tr('我最初学的是机械。转入微电子后，我开始把同一个问题放到不同尺度上看。比如一块材料受了压力，形状怎样改变？再往下问，这个变化会怎样出现在电磁波的响应里？','I began in mechanical engineering and later moved to microelectronics. A pressure sensor brings both together. How does a material deform under pressure, and how does that deformation show up in its electromagnetic response?')],
  [tr('2026 年春','Spring 2026'),tr('中德学院','CDHK, Tongji'),tr('机器人路径规划实习','Robot motion planning'),tr('同济大学中德学院 · 靳文瑞老师指导','Sino-German College · Supervised by Wenrui Jin'),tr('一学期里，我读了机器人导航的论文，跟着课题组学习扩散模型怎样生成候选轨迹，以及强化学习怎样让机器人在环境里做决策。','For one semester I studied diffusion models for trajectory generation and reinforcement learning for navigation with the research group.')],
  [tr('2026 年夏','Summer 2026'),tr('集创赛','IC Innovation Competition'),tr('CPU117 开启了我的数字设计之路','CPU117 got me into digital design'),tr('叩持电子 SoC 赛道 · 队长 · 省级二等奖','SoC track · Team lead · Provincial second prize'),tr('我和队友把一颗 RISC-V 处理器从 Verilog 做到后端布局布线。波形里有一次跳转预测错了，我能沿着流水线找到它发生的那一拍。数字电路对我来说从此有了很具体的样子。','Our team took a RISC-V processor from Verilog to place and route. I could trace a wrong branch prediction to the precise cycle in the waveform. That experience drew me into digital design.')],
  [tr('2026 年秋至今','Fall 2026 – present'),tr('嵌入式大赛','Embedded Chip Contest'),tr('从执行指令到运行模型','From running instructions to running models'),tr('ASIC 赛道 · 队长 · 赛后继续改进','ASIC track · Team lead · Post-contest work in progress'),tr('这次要加速的是语音关键词识别网络里的一层。我参与设计乘加单元，负责逻辑综合和跨工艺角时序分析。比赛结束后，我还在试着让权重更早到达阵列。','For keyword spotting, I helped design the MAC array and ran synthesis and multi-corner timing analysis. Since the contest I have been testing how to get the next weights to the array sooner.')]
 ];
 $('#history').innerHTML=history.map(a=>'<article class="entry"><div class="dates">'+a[0]+'<br><span>'+a[1]+'</span></div><div><h3>'+a[2]+'</h3><p class="meta">'+a[3]+'</p><p>'+a[4]+'</p></div></article>').join('');
 const figs=[
  ['cpu',tr('CPU117，从六级到七级','CPU117, from six stages to seven'),'RISC-V · RTL · Design Compiler · Innovus',tr('六级竞赛版把访存拆成请求和返回。赛后我把取指也拆成两级，给指令存储器留出完整一拍。代价是预测错一次，执行级的空拍从两拍变为三拍。七级版通过了 23 组 RTL 测试，核对了 5,057 次指令提交。','Our contest design split a memory access into request and response. Splitting fetch after the contest gave instruction memory a full cycle, at the cost of a third empty execute cycle after a misprediction. The seven-stage core passed 23 RTL programs with 5,057 instruction commits checked.'),'<img src="figures/bne.png" alt="'+pair(pictures['bne.png'])+'">','bne.png',cpu,cpu+'/blob/main/seven/results/rtl.txt',tr('验证日志','Verification log')],
  ['kwt',tr('蜂鸟 E203 上的 KWT-1 加速器','A KWT-1 accelerator for E203'),'Stream72 · Hardware / software co-design',tr('竞赛版有 90.97% 的整机周期花在数据装载上。赛后我保留 72 块 SRAM 宏，尝试按组预取。用同一个 4 × 16 阵列跑相同的 24 项任务，按组预取比整层装完再读的仿真吞吐量高 48.19%。','Data loading took 90.97% of system cycles in the contest entry. After the contest, I kept the 72 SRAM macros and tested grouped prefetch. On the same 24 tasks and 4 × 16 array, simulated throughput rose 48.19% over waiting for all weights.'),'<img src="figures/routing.png" loading="lazy" alt="'+pair(pictures['routing.png'])+'">','routing.png',kwt,kwt+'/blob/main/analysis/stream72/README.md',tr('对照实验','Controlled tests')]
 ];
 $('#work').innerHTML=figs.map(a=>'<article id="'+a[0]+'" class="feature"><button class="photo '+a[0]+' " data-pic="'+a[5]+'">'+a[4]+'<small>'+tr('放大查看','Enlarge')+'</small></button><div><h3>'+a[1]+'</h3><div class="kicker">'+a[2]+'</div><p>'+a[3]+'</p><div class="refs"><button data-stop="'+(a[0]==='cpu'?4:5)+'">'+tr('查看动画','See animation')+'</button><a href="'+notes+(a[0]==='cpu'?'riscv':'kwt')+'/">'+tr('项目详情','Design notes')+'</a><a href="'+a[6]+'">GitHub</a><a href="'+a[7]+'">'+a[8]+'</a></div></div></article>').join('');
 const others=[
 ['distill',tr('医学图像分类中的多教师蒸馏','Multi-teacher distillation for medical images'),'DermTriage · MobileNetV3',tr('我和提出 OrthKD 的学长合作，负责轻量级学生网络设计。赛后做的三教师原型用六张参照图对齐特征。导出后只保留学生网络和分类头，独立评估集上的效果还在验证。','I worked with a coauthor of OrthKD on the student network. My post-contest prototype uses six reference images to align three teachers. Only the student and classifier remain after export. Held-out evaluation is pending.'),repo+'DermTriage','distillation'],
 ['pressure',tr('用两个谐振峰读出压力','Reading pressure from two resonances'),'PIERS 2027',tr('当微金字塔形的 PDMS 垫片受压，约 30.2 GHz 的谐振峰向低频移动，约 21.1 GHz 的峰相对稳定。两个峰之间的距离让我把机械形变和电磁响应联系了起来。','With pressure on the micro-pyramid PDMS spacer, the resonance near 30.2 GHz shifts lower while the one near 21.1 GHz stays relatively stable. Their separation connects mechanical deformation to an electromagnetic response.'),'','pressure'],
 ['meta',tr('光学超表面逆设计','Inverse design of optical metasurfaces'),tr('MetaGen B2 · 探索中','MetaGen B2 · In progress'),tr('给定波长和分光目标，我尝试从已有图案出发，用扩散模型调整周期单元的形状与高度，再用 RCWA 仿真检查不同方向的透射功率。','Given a wavelength and a target distribution, I use diffusion to adjust a starting pattern and height. I check the power sent to each diffraction order with RCWA.'),'','metasurface'],
 ['model',tr('无线电干扰源定位与机器狗路径规划','Radio source localization with a quadruped'),'CUMCM 2026 · B',tr('在数学建模竞赛中，我们研究机器狗应该走到哪里搜索干扰源，以及接收站的布置会留下哪些盲区。','We studied where a quadruped should search for an interference source and which areas a receiver network might miss.'),repo+'CUMCM-2026-B','modeling']
 ];
 $('#work').innerHTML+=others.map(a=>'<details class="minor" id="'+a[0]+'"><summary><strong>'+a[1]+'</strong><span class="hint">'+a[2]+'</span></summary><div><p>'+a[3]+'</p><div class="refs">'+(a[4]?'<a href="'+a[4]+'">GitHub</a>':'')+'<a href="'+notes+a[5]+'/">'+tr('项目详情','Project notes')+'</a></div></div></details>').join('');
 $('#subjects').innerHTML=paths.map((p,i)=>'<details id="field'+i+'"><summary><em style="color:'+p.color+'">'+p.pct+'%</em><strong>'+pair(p.name)+'</strong><span class="hint">'+pair(p.q)+'</span></summary>'+subjectText(p)+'</details>').join('');
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('show'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu')){$('#menu').setAttribute('aria-expanded','false');$('#nav').classList.remove('show')}
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.href.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
 if(b.dataset.pic)viewPic(b.dataset.pic);
 if(b.dataset.field)openCourse(+b.dataset.field);
 if(b.dataset.stop){e.preventDefault();gotoStop(+b.dataset.stop)}
 const h=b.getAttribute('href');if(h?.startsWith('#')&&h.length>1){
 const anchor=$(h);if(anchor?.tagName==='DETAILS')anchor.open=true;
 if(h==='#courses'&&b.closest('.subject'))$('.plan').open=true;
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show'))$('#menu').click()});
