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
    abstract: ["KWT-1 在识别语音关键词时，需要反复计算前馈网络中的矩阵乘法。我带队为蜂鸟 E203 设计了加速器，让处理器通过一条自定义指令启动前馈网络的第一层计算。我参与了乘加单元设计，用 Design Compiler 完成综合，并分析不同工艺角下的关键路径。赛后重构的 Stream72 在第一组数据到齐后就开始计算，同时预取下一组。在相同的 4 × 16 乘加阵列上，24 项任务的仿真吞吐量比全部装载后再计算提高了 48.19%。","KWT-1 repeatedly multiplies matrices in its feed-forward network to recognize spoken keywords. I led a team that built an accelerator for the first linear layer, triggered by a custom Hummingbird E203 instruction. I helped design the multiply–accumulate unit, synthesized the design and analyzed timing across process corners. After the competition, I reworked the data path so Stream72 could compute on one group of inputs while fetching the next. Across 24 simulated tasks on the same 4 × 16 array, this raised throughput by 48.19% over loading all inputs before computation."],
    description: ["我参与设计蜂鸟 E203 加速器的乘加单元，用 Design Compiler 完成综合，分析不同工艺角下的时序。","I helped design the multiply–accumulate unit for KWT-1 on the Hummingbird E203, ran synthesis in Design Compiler and analyzed critical paths across process corners."],
    result: ["赛后在同一 4 × 16 阵列上仿真 24 项任务，分组预取比一次性装载的吞吐量高 48.19%。","After the contest, grouped prefetching increased simulated throughput by 48.19% over loading all data first, using the same 4 × 16 array and 24 tasks."],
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
    abstract: ["CPU117 是我带队设计的 RISC-V 处理器，支持 RV32I 指令子集。参赛版采用六级流水线，通过动态分支预测选择下一条指令的地址。我参与了 RTL 设计、综合和布局布线。赛后，我把取指拆成请求和返回两级，并把访存结果直接送到分支比较器，让依赖加载结果的分支提前一拍完成判断。七级版在 RTL、综合后和布线后仿真中均通过 23 组测试，RTL 仿真共核对了 5,057 次指令提交。","I led the design of CPU117, a RISC-V processor that implements a subset of RV32I. Our six-stage competition design used dynamic branch prediction to select the next fetch address. I worked on RTL, synthesis and physical design. After the competition, I split fetch into request and response stages and forwarded load results directly to the branch comparator. A dependent branch could then resolve one cycle earlier. The seven-stage core passed all 23 tests in RTL, post-synthesis and post-route simulations. We checked 5,057 instruction commits at RTL."],
    description: ["我带队设计了支持动态分支预测的六级 RISC-V 处理器，参与 RTL 设计、综合和布局布线。","I led the design of a six-stage RISC-V processor with dynamic branch prediction and worked on RTL, synthesis, and place and route."],
    result: ["赛后将取指拆为请求和返回两级。七级版本在 RTL、综合后和布线后仿真中均通过 23 组测试。","I then split instruction fetch into request and response stages. The seven-stage design passed all 23 tests in RTL, post-synthesis and post-route simulations."],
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
    meta: ["2026 年秋 · 全球校园人工智能算法精英大赛 · AI + 医学 · 优胜奖","Fall 2026 · Global Campus AI Algorithm Competition · AI in Medicine · Merit award"],
    abstract: ["在皮肤镜图像分类中，多个模型联合推理会增加计算开销。为把多个模型学到的特征迁移到一个小模型中，我负责设计轻量学生网络，和学长一起复现了 OrthKD 双教师蒸馏方法。团队用单个卷积网络参赛。赛后，我用三个教师网络分别计算输入图像和六张参照图的相似度，训练学生网络拟合平均值和组间差异。三教师原型用 12 张图像验证了训练、导出和独立推理流程。推理时只需运行约 420 万参数的 MobileNetV3-Large。","To classify dermoscopic images with a single compact model, I designed the student network and worked with a senior student to reproduce OrthKD with two teachers. Our competition entry used one convolutional network. After the contest, I built a prototype in which three teachers compare each image with six reference images. The student learns their mean similarity scores and the differences between teacher groups. I tested training, export and standalone inference on 12 images. Only the 4.2-million-parameter MobileNetV3-Large student runs at inference."],
    description: ["我负责轻量学生网络设计，和学长复现了 OrthKD 双教师蒸馏方法。参赛版本采用单个卷积网络。","I designed the student network and reproduced OrthKD with a senior student. Our competition entry used a single convolutional network."],
    result: ["赛后实现的三教师蒸馏原型在推理时只运行约 420 万参数的 MobileNetV3-Large。","After the contest, I tested training and export for a three-teacher prototype. Only the 4.2-million-parameter MobileNetV3-Large student runs at inference."],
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
    meta: ["2026 年 12 月至今 · 进行中","Since December 2026 · In progress"],
    abstract: ["超表面逆设计的目标是根据入射波长和 49 个衍射级次的目标透射功率，反推单元的 64 × 64 二值图案和高度。我将已有图案按几何形状聚成 64 类，以各类的代表结构为起点，用条件扩散模型经两步去噪生成 64 个候选。正向网络从中选出 13 个，再用严格耦合波分析（RCWA）仿真。在 10 个开发目标上，筛选均保留了全部 64 个候选中误差最低的结构。平均相对 L1 误差为 53.84%，10 个目标均未达到 10% 的误差要求。","Given a wavelength and a target power distribution across 49 diffraction orders, the task is to find a 64 × 64 binary pattern and height that reproduce it. I clustered layouts by geometry and used two steps of conditional diffusion to generate one candidate from each of 64 anchors. A forward model shortlisted 13 for rigorous coupled-wave analysis (RCWA). When checked against simulations of all 64 candidates, the shortlist retained the best design for each of 10 development targets. Mean relative L1 error remained 53.84%, and no design met the 10% threshold."],
    description: ["给定波长和 49 个衍射级次的目标透射功率，我用条件扩散模型生成 64 × 64 二值图案和单元高度。正向网络从 64 个候选中选出 13 个，再用严格耦合波分析（RCWA）逐一仿真。","Given a wavelength and target power in 49 diffraction orders, my diffusion model generates a 64 × 64 binary pattern and a unit-cell height. A forward model selects 13 of 64 candidates for RCWA simulation."],
    selected: true,
    report: "/blob/main/docs/architecture.md",
    proof: ["评估结果","Evaluation","/blob/main/docs/evaluation.md"],
    movie: ["800 nm 分光仿真","800 nm diffraction simulation"]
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
    abstract: ["我在开源项目 BApet 的基础上开发了 Windows 桌宠和配套的直播工作台。敲键盘或移动鼠标时，程序先确定角色手腕的目标位置，再根据上臂和前臂的长度，用双骨骼逆向运动学算出手肘位置，让整条手臂随输入动作自然弯曲。工作台还可以用摄像头捕捉的 478 个面部关键点驱动角色表情，向 OBS 输出透明画面。双击桌宠即可打开桃信，千问和 Codex 各自保留对话记录和草稿。","I extended the open-source BApet project with a Windows desktop companion and a streaming workspace. Keyboard and mouse input set a target position for each wrist. A two-bone inverse kinematics solver uses the lengths of the upper arm and forearm to position the elbow as the hand moves to a key or the mouse. The workspace also maps 478 facial landmarks from a webcam to the character’s expressions and outputs a transparent feed to OBS. Double-clicking the companion opens MomoTalk, which keeps separate conversations and drafts for Qwen and Codex."],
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
    meta: ["2026 年 9 月 · 全国大学生数学建模竞赛 · B 题 · 省级二等奖","September 2026 · China Undergraduate Mathematical Contest in Modeling · Problem B · Provincial second prize"],
    abstract: ["四足机器人需要先找到无线电干扰源，再靠近到 20 米以内用光学传感器确认位置。针对全向信号，我们在半径 1,800 米的圆形区域内布设七个测站，覆盖整个搜索区。考虑到测向误差为 ±1°，我们取多次测向扇区的交集，用最小覆盖圆的圆心作为探测点。在算例 C 中，前三次观测得到的候选区域是一个三角形。与停在最长边中点相比，采用圆心后，探测点到最远顶点的距离从 21.52 米降至 17.12 米，三个顶点都进入了探测范围。","A quadruped robot measures radio bearings with an uncertainty of ±1° and must approach within 20 m for optical detection. For an omnidirectional source, we arranged seven stations to cover a circular search area with a radius of 1,800 m. We represented each bearing as a sector and intersected the sectors to bound the possible source locations. To minimize the farthest distance the sensor must cover, we placed the robot at the center of the smallest circle enclosing this region. With the first three observations in case C, this reduced the distance to the farthest vertex from 21.52 m at the midpoint of the longest side to 17.12 m, bringing the entire region within range."],
    description: ["我们为四足机器人规划测向位置和搜索路径。在测向误差为 ±1° 的条件下，用多次测量的交集缩小干扰源的搜索范围。","We planned where a quadruped robot should take bearings and how it should search for a radio source. Intersecting bearing regions narrowed the search area under ±1° of angular uncertainty."]
  }
];

if (typeof module !== 'undefined') module.exports = projectCatalog;
