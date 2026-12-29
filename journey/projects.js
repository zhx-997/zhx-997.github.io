'use strict';

// Shared by the homepage and the static project index. Only public sources go here.
const projectCatalog = [
  {
    slug: "kwt",
    id: "kwt",
    repo: "https://github.com/zhx-997/server5-10user",
    report: "/blob/main/soc/stream72/README.md",
    title: ["KWT-1 关键词识别加速器","KWT-1 Accelerator for Keyword Spotting","ASIC · Hardware / Software Co-design · Timing Analysis"],
    facts: [
      ["Competition","SMIC 40 nm HVT · VCS simulation and Design Compiler (DC) synthesis","参赛版","SMIC 40 nm HVT · VCS 整机仿真、Design Compiler（DC）综合"],
      ["Redesign","Stream72 · Nangate45 · Yosys and OpenROAD","赛后重构","Stream72 · Nangate45 · Yosys 综合、OpenROAD 布局布线"],
      ["Stream72","32-bit system bus · 72 accelerator SRAM macros","存储系统","32 位系统总线 · 加速器使用 72 块 SRAM 宏"],
      ["Energy estimate","31.45% less energy per task with prefetching on the 4 × 16 array, estimated from gate-level switching activity across 24 fixed tasks","能耗估算","4 × 16 阵列上，按 24 项固定任务的门级开关活动估算，分组预取使单任务能耗降低 31.45%"],
      ["Stream72 RTL","7,200 tasks · 91,238,400 output words matched the reference","整机 RTL 验证","7,200 项任务，91,238,400 个输出字与参考值逐一相符"]
    ],
    selected: true,
    meta: ["2026 年秋 · 嵌入式大赛 ASIC 赛道 · 队长","Fall 2026 · Embedded Chip and System Design Contest · ASIC team lead"],
    description: ["我们为蜂鸟 E203 设计了一款加速器，用于 KWT-1 前馈网络的第一个线性层。我参与乘加单元设计，使用 Design Compiler 完成逻辑综合，并分析不同工艺角下的时序。","Our team accelerated the first linear layer of KWT-1’s feed-forward network on the Hummingbird E203. I helped design the MAC unit, ran synthesis in Design Compiler and analyzed timing across process corners."],
    result: ["赛后重构的 Stream72 采用分组预取，计算可以在数据全部装载前开始。在同一 4 × 16 阵列上仿真 24 项固定任务，吞吐量比全部装载后再取数提高了 48.19%。","In our post-contest Stream72 design, grouped prefetching improved simulated throughput by 48.19% over loading all data up front. Both runs used the same 4 × 16 array and 24 fixed tasks."],
    proof: ["吞吐量对照","Throughput comparison","/blob/main/analysis/stream72/README.md#固定任务的阵列对照"],
    movie: ["从语音输入到关键词识别","From speech input to keyword prediction"]
  },
  {
    slug: "riscv",
    id: "cpu",
    repo: "https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU",
    report: "/blob/main/docs/CPU117-seven-stage.tex",
    title: ["CPU117 · RISC-V 流水线处理器","CPU117 · Pipelined RISC-V Processor","RTL · Verification · Synthesis · Place and Route"],
    facts: [
      ["Competition","Six stages · RV32I subset · TSMC 65 nm LP","参赛版","六级流水线 · RV32I 子集 · TSMC 65 nm LP"],
      ["EDA tools","VCS, Verdi, Design Compiler (DC) and Innovus","参赛工具","VCS 仿真、Verdi 调试、Design Compiler（DC）综合、Innovus 布局布线"],
      ["Redesign","Seven stages · SKY130 HD · Yosys and OpenROAD","赛后重构","七级流水线 · SKY130 HD · Yosys 综合、OpenROAD 布局布线"],
      ["Seven-stage RTL","23 programs · 5,057 instruction commits checked","七级验证","23 组程序全部通过，核对 5,057 次指令提交"],
      ["Physical design","80 MHz constraint · DRC and LVS clean","七级版图","80 MHz 时钟约束 · DRC、LVS 通过"]
    ],
    selected: true,
    meta: ["2026 年夏 · 集创赛 SoC 赛道 · 队长 · 省级二等奖","Summer 2026 · China College IC Innovation Competition · SoC team lead · Provincial second prize"],
    description: ["我带队设计了支持动态分支预测的六级 RISC-V 处理器，参与 RTL 设计、逻辑综合和布局布线。","I led the design of a six-stage RISC-V processor with dynamic branch prediction. I worked on the RTL, logic synthesis, and place and route."],
    result: ["赛后，我把取指请求和指令返回拆成两级。七级版本在 RTL、综合后和布线后仿真中均通过全部 23 组测试。","After the contest, I split instruction fetch into request and response stages. The seven-stage design passed all 23 test programs in RTL, post-synthesis and post-route simulations."],
    proof: ["验证记录","Test results","/blob/main/seven/README.md#各阶段结果"],
    movie: ["一条加载指令从取指到写回","A load instruction from fetch to writeback"]
  },
  {
    slug: "distillation",
    id: "distill",
    repo: "https://github.com/zhx-997/DermTriage",
    report: "/blob/main/docs/grouped.md",
    title: ["DermTriage · 皮肤镜图像分类","DermTriage · Dermoscopic Image Classification","Computer Vision · Knowledge Distillation · PyTorch"],
    facts: [
      ["Backbone","MobileNetV3-Large","学生网络","MobileNetV3-Large"],
      ["Exported model","4,204,594 parameters","推理模型","4,204,594 个参数"],
      ["Training","Grouped distillation · 3 projection heads","训练方法","分组蒸馏 · 三个投影分支"],
      ["Alignment","Six reference images · Cosine similarity","特征对齐","六张参照图 · 余弦相似度"]
    ],
    selected: true,
    meta: ["2026 年秋 · AI + 医学赛道 · 学生网络设计","Fall 2026 · AI in Medicine · Student network design"],
    description: ["我负责设计轻量学生网络，和学长一起复现了 OrthKD 的双教师蒸馏方法。团队参赛时使用了单个卷积神经网络。","I designed the lightweight student network and worked with a senior student to reproduce OrthKD’s two-teacher distillation method. Our competition entry used a single convolutional network."],
    result: ["赛后，我实现了三教师分组蒸馏原型，完成了训练和模型导出的功能验证。推理时只运行约 420 万参数的 MobileNetV3-Large。","After the competition, I built a three-teacher prototype and tested training and model export. Only the 4.2-million-parameter MobileNetV3-Large student runs at inference time."],
    proof: ["分组蒸馏实验","Distillation experiments","/blob/main/docs/grouped.md"],
    movie: ["皮肤镜工作站模拟与模型推理","Simulated dermoscopy workstation and inference"]
  },
  {
    slug: "metasurface",
    id: "meta",
    repo: "https://github.com/zhx-997/metasurface-anchor-diffusion",
    title: ["MetaGen B2 · 光学超表面逆设计","MetaGen B2 · Optical Metasurface Inverse Design","MetaGen B2 · Diffraction · RCWA"],
    facts: [
      ["Task","Optical diffraction · MetaGen B2","任务","光学衍射 · MetaGen B2"],
      ["Generation","64 geometric anchors · Two denoising steps","生成过程","64 个几何锚点 · 两步去噪"],
      ["Screening","On all 10 development targets, the shortlist retained the best of 64 candidates as ranked by RCWA.","候选筛选","在 10 个开发目标上，筛选结果均保留了 64 个候选中 RCWA 误差最低的结构。"],
      ["Design error","The mean relative L1 error was 53.843% across the 10 development targets. None met the 10% threshold.","设计误差","10 个开发目标的平均相对 L1 误差为 53.843%，达到 10% 误差阈值的目标为 0 个。"]
    ],
    meta: ["2026 年 12 月起 · 进行中","Since December 2026 · In progress"],
    description: ["给定波长和 49 个衍射级次的目标透射功率，我用多锚点条件扩散模型生成 64 × 64 的二值图案和单元高度。正向网络从 64 个候选中筛出 13 个，再用严格耦合波分析（RCWA）逐一仿真。","Given a wavelength and target power in 49 diffraction orders, my diffusion model generates a 64 × 64 binary pattern and a unit-cell height. A forward model selects 13 of 64 candidates for RCWA simulation."],
    selected: true,
    report: "/blob/main/docs/architecture.md",
    proof: ["评估结果","Evaluation","/blob/main/docs/evaluation.md"],
    movie: ["800 nm 分光仿真","800 nm diffraction simulation"],
    chapters: [[0,"目标光斑","Target"],[33.5,"生成与筛选","Generation"],[46,"周期单元","Unit cell"],[53,"模拟光路","Optical path"],[68,"结果对照","Comparison"]]
  },
  {
    slug: "pet",
    id: "pet",
    repo: "https://github.com/zhx-997/dsh-himari-pet",
    report: "/blob/main/HimariLive/assets/motion.js",
    title: ["BA pet · 3D 桌宠与桃信","BA pet, a 3D Desktop Companion with MomoTalk","Python · ModernGL · Three.js · PySide6"],
    facts: [
      ["Desktop","Windows · PySide6, ModernGL","桌面端","Windows · PySide6、ModernGL"],
      ["Animation","Skeletal retargeting · Two-bone IK","角色动画","骨骼动作重定向 · 双骨骼逆向运动学"],
      ["Interaction","12 idle gestures · Keyboard and mouse input","交互","12 个待机动作 · 键盘与鼠标联动"],
      ["MomoTalk","Proactive notifications and chat · Qwen / Codex","桃信","主动消息与连续对话 · 千问 / Codex"]
    ],
    meta: ["个人项目 · Windows","Personal project · Windows"],
    description: ["我用 Python 和 ModernGL 开发了一个 3D 桌宠，让角色的手部动作跟随键盘和鼠标输入。","I built a 3D desktop companion with Python and ModernGL. The character’s hands follow keyboard and mouse input."]
  },
  {
    slug: "modeling",
    id: "model",
    repo: "https://github.com/zhx-997/CUMCM-2026-B",
    demo: "https://zhx-997.github.io/CUMCM-2026-B/",
    report: "/blob/main/tex/report.tex",
    title: ["无线电干扰源的快速自动定位与清除","Radio Interference Localization and Search Planning for a Quadruped Robot","Geometric Optimization · Motion Planning · CUMCM 2026"],
    facts: [
      ["Contest","CUMCM 2026 · Problem B","赛题","2026 年全国大学生数学建模竞赛 B 题"],
      ["Bearing uncertainty","±1°","测向误差","±1°"],
      ["Omnidirectional search","7 stations · 968.902 m covering radius","全向源搜索","七站布局 · 覆盖半径 968.902 米"],
      ["Localization","Worst-case distance, 21.52 m to 17.12 m","定位结果","算例 C 最远距离由 21.52 米降至 17.12 米"]
    ],
    meta: ["2026 年 9 月 · 全国大学生数学建模竞赛 · 省级二等奖","September 2026 · China Undergraduate Mathematical Contest in Modeling · Provincial second prize"],
    description: ["我们为四足机器人规划测向位置和搜索路径。在测向误差为 ±1° 的条件下，用多次测量的交集缩小干扰源的搜索范围。","We planned where a quadruped robot should take bearings and how it should search for a radio source. Intersecting bearing regions narrowed the search area under ±1° of angular uncertainty."]
  }
];

if (typeof module !== 'undefined') module.exports = projectCatalog;
