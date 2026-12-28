'use strict';

// Shared by the homepage and the static project index. Only public sources go here.
const projectCatalog = [
  {
    slug: "riscv",
    id: "cpu",
    repo: "https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU",
    report: "/blob/main/docs/CPU117-seven-stage.tex",
    title: ["CPU117 · RISC-V 流水线处理器","CPU117, a Pipelined RISC-V Processor","RTL · Verification · Synthesis · Place and Route"],
    facts: [
      ["Competition","Six stages · RV32I subset · TSMC 65 nm LP","参赛版","六级流水线 · RV32I 子集 · TSMC 65 nm LP"],
      ["EDA tools","VCS, Verdi, Design Compiler (DC) and Innovus","参赛工具","VCS 仿真、Verdi 调试、Design Compiler（DC）综合、Innovus 布局布线"],
      ["Redesign","Seven stages · SKY130 HD · Yosys and OpenROAD","赛后重构","七级流水线 · SKY130 HD · Yosys 综合、OpenROAD 布局布线"],
      ["Seven-stage RTL","23 programs · 5,057 instruction commits checked","七级验证","23 组程序全部通过，核对 5,057 次指令提交"],
      ["Physical design","80 MHz constraint · DRC and LVS clean","七级版图","80 MHz 时钟约束 · DRC、LVS 通过"]
    ]
  },
  {
    slug: "kwt",
    id: "kwt",
    repo: "https://github.com/zhx-997/server5-10user",
    report: "/blob/main/analysis/stream72/README.md",
    title: ["蜂鸟 E203 上的 KWT-1 加速器","KWT-1 Accelerator for Hummingbird E203","ASIC · Hardware / Software Co-design · Timing Analysis"],
    facts: [
      ["Role","ASIC team lead · MAC design, synthesis and timing analysis","职责","ASIC 赛道队长 · 乘加单元设计、逻辑综合与时序分析"],
      ["Competition","SMIC 40 nm HVT · VCS simulation and Design Compiler (DC) synthesis","参赛版","SMIC 40 nm HVT · VCS 整机仿真、Design Compiler（DC）综合"],
      ["Redesign","Stream72 · Nangate45 · Yosys and OpenROAD","赛后重构","Stream72 · Nangate45 · Yosys 综合、OpenROAD 布局布线"],
      ["Stream72","32-bit system bus · 72 accelerator SRAM macros","存储系统","32 位系统总线 · 加速器使用 72 块 SRAM 宏"],
      ["Stream72 energy","24 tasks · 31.45% less energy per task, estimated from switching activity","24 项任务对照","按门级开关活动估算，单任务能耗降低 31.45%"],
      ["Stream72 RTL","7,200 tasks · 91,238,400 output words matched the reference","整机 RTL 验证","7,200 项任务，91,238,400 个输出字与参考值逐一相符"]
    ]
  },
  {
    slug: "distillation",
    id: "distill",
    repo: "https://github.com/zhx-997/DermTriage",
    report: "/blob/main/docs/grouped.md",
    title: ["基于多教师分组蒸馏的黑色素瘤图像分类","Grouped Multi-Teacher Distillation for Melanoma Classification","Computer Vision · Knowledge Distillation · PyTorch"],
    facts: [
      ["Backbone","MobileNetV3-Large","学生网络","MobileNetV3-Large"],
      ["Exported model","4,204,594 parameters","推理模型","4,204,594 个参数"],
      ["Training","Grouped distillation · 3 projection heads","训练方法","分组蒸馏 · 三个投影分支"],
      ["Alignment","Six reference images · Cosine similarity","特征对齐","六张参照图 · 余弦相似度"]
    ]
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
    ]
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
    ]
  },
  {
    slug: "metasurface",
    id: "meta",
    repo: null,
    title: ["基于条件扩散模型的光学超表面逆设计","Inverse Design of Optical Metasurfaces with Conditional Diffusion","MetaGen B2 · Diffraction · RCWA"],
    facts: [
      ["Benchmark","MetaGen B2","基准任务","MetaGen B2"],
      ["Design variables","Unit-cell pattern and height","设计变量","周期单元的图案与高度"],
      ["Generation","Conditional diffusion","生成方法","条件扩散模型"],
      ["Evaluation","Rigorous coupled-wave analysis","电磁仿真","严格耦合波分析（RCWA）"]
    ]
  }
];

if (typeof module !== 'undefined') module.exports = projectCatalog;
