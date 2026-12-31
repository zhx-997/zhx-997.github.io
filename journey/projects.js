'use strict';

// Shared by the homepage and the static project index. Only public sources go here.
const projectCatalog = [
  {
    slug: "kwt",
    id: "kwt",
    repo: "https://github.com/zhx-997/server5-10user",
    report: "/blob/main/soc/stream72/README.md",
    title: ["蜂鸟 E203 · KWT-1 关键词识别加速器","KWT-1 Accelerator for the Hummingbird E203","ASIC · Hardware / Software Co-design · Timing Analysis"],
    facts: [
      ["Competition","SMIC 40 nm HVT · VCS simulation and Design Compiler (DC) synthesis","参赛版","SMIC 40 nm HVT · VCS 整机仿真、Design Compiler（DC）综合"],
      ["Competition timing","8 × 16 MAC array · Met 150 MHz setup and hold constraints at synthesis","参赛版时序","8 × 16 乘加阵列，综合后在 150 MHz 约束下通过建立和保持时间检查。"],
      ["Competition verification","12 fixed tasks at 150 MHz · 72.30 tasks/s including GPIO loading · All 152,064 words matched the fixed-point reference.","参赛版验证","12 项固定任务，含 GPIO 装载，按 150 MHz 折算为 72.30 项/秒。152,064 个写回字与定点参考逐位一致。"],
      ["Redesign","Stream72 · Nangate45 · Yosys and OpenROAD","赛后重构","Stream72 · Nangate45 · Yosys 综合、OpenROAD 布局布线"],
      ["Stream72","32-bit system bus · 72 accelerator SRAM macros","存储系统","32 位系统总线 · 加速器使用 72 块 SRAM 宏"],
      ["Stream72 throughput","4 × 16 array · 3,368.48 FC1 tasks/s across 7,200 tasks at 150 MHz, including data transfer and writeback.","赛后版吞吐量","4 × 16 阵列，按 150 MHz 折算，7,200 项单层任务平均每秒完成 3,368.48 项，包含数据传输和结果写回。"],
      ["Numerical accuracy","600 inputs across 12 layers · Highest per-layer NRMSE vs. floating point was 0.111691%, at layer 4.","赛后版计算精度","600 条输入逐层与浮点参考比较，12 层中第 4 层的归一化均方根误差最大，为 0.111691%。"],
      ["Energy estimate","31.45% less energy per task with prefetching on the 4 × 16 array, estimated from gate-level switching activity across 24 fixed tasks","能耗估算","4 × 16 阵列上，按 24 项固定任务的门级开关活动估算，分组预取使单任务能耗降低 31.45%"],
      ["Stream72 RTL","7,200 tasks · 91,238,400 output words matched the reference","赛后版 RTL 验证","7,200 项任务，91,238,400 个输出字与参考值逐一相符"]
    ],
    selected: true,
    meta: ["2026 年秋 · 嵌入式大赛 ASIC 赛道 · 队长","Fall 2026 · Embedded Chip and System Design Contest · ASIC team lead"],
    abstract: ["蜂鸟 E203 通过定点矩阵加速器执行 KWT-1 前馈网络的第一层运算（FC1）。参赛版采用中芯国际 40 nm HVT 工艺和 8 × 16 乘加阵列，经 Synopsys VCS 整机仿真和 Design Compiler 综合，满足 150 MHz 时序约束。赛后版本 Stream72 采用 4 × 16 阵列，通过双缓冲让权重预取和结果写回与计算重叠。在相同阵列的 24 项固定任务上，分组预取使吞吐量提高 48.19%，单任务估算能耗降低 31.45%。另以 600 条语音完成 7,200 项整机仿真任务，按 150 MHz 折算，吞吐量为每秒 3,368.48 项，各层归一化均方根误差最高为 0.112%。","A fixed-point matrix accelerator on the Hummingbird E203 computes the first linear layer (FC1) in each KWT-1 feed-forward block. The competition design used an 8 × 16 MAC array in SMIC 40 nm HVT. System simulation ran in Synopsys VCS, and the synthesized design met 150 MHz timing in Design Compiler. The Stream72 redesign pairs a 4 × 16 array with double buffers to overlap computation with weight prefetch and writeback. Across 24 fixed tasks on the same array, prefetching raised throughput by 48.19% and cut estimated energy per task by 31.45%. A separate system simulation of 7,200 speech tasks at 150 MHz yielded 3,368.48 tasks/s and a maximum per-layer normalized RMSE of 0.112%."],
    description: ["蜂鸟 E203 的定点矩阵加速器执行 KWT-1 的 FC1 运算。参赛版采用中芯国际 40 nm HVT 工艺，使用 VCS 仿真、Design Compiler 综合。","A fixed-point accelerator for the E203 computes KWT-1’s FC1 layers. The competition design used SMIC 40 nm HVT, VCS and Design Compiler."],
    result: ["相同 4 × 16 阵列上，分组预取使 24 项固定任务的吞吐量提高 48.19%，单任务估算能耗降低 31.45%。","On 24 fixed tasks, prefetching raised throughput by 48.19% and cut estimated energy per task by 31.45% on the same 4 × 16 array."],
    proof: ["不同测试集的吞吐量","Throughput by test suite","/blob/main/analysis/stream72/README.md#测试集与计时范围"],
    movie: ["从语音输入到关键词识别","From speech input to keyword prediction"]
  },
  {
    slug: "riscv",
    id: "cpu",
    repo: "https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU",
    report: "/blob/main/docs/CPU117-seven-stage.tex",
    title: ["CPU117 · 七级流水线 RISC-V 处理器","CPU117 · Seven-Stage RISC-V Processor","RTL · Verification · Synthesis · Place and Route"],
    facts: [
      ["Competition","Six stages · 16 RV32I instructions · TSMC 65 nm LP","参赛版","六级流水线 · 16 条 RV32I 指令 · 台积电 65 nm LP"],
      ["EDA tools","VCS, Verdi, Design Compiler (DC) and Innovus","参赛工具","VCS 仿真、Verdi 调试、Design Compiler（DC）综合、Innovus 布局布线"],
      ["Redesign","Seven stages · 20 RV32I instructions · SKY130 HD · Yosys and OpenROAD","赛后重构","七级流水线 · 20 条 RV32I 指令 · SKY130 HD · Yosys 综合、OpenROAD 布局布线"],
      ["Seven-stage RTL","23 programs · 5,057 instruction commits checked","七级验证","23 组程序全部通过，核对 5,057 次指令提交"],
      ["Physical design","80 MHz constraint · DRC and LVS clean","七级版图","80 MHz 时钟约束 · DRC、LVS 通过"]
    ],
    selected: true,
    meta: ["2026 年夏 · 集创赛 SoC 赛道 · 队长 · 省级二等奖","Summer 2026 · China College IC Innovation Competition · SoC team lead · Provincial second prize"],
    abstract: ["我为 32 位 RISC-V 处理器 CPU117 设计了七级流水线，支持 20 条 RV32I 指令，并用 8 项预测表实现动态分支预测。集创赛期间，我带队完成了六级版从 RTL 设计到布局布线的全流程。我们采用台积电 65 nm LP 工艺，用 Synopsys VCS 和 Verdi 仿真调试、Design Compiler 做逻辑综合、Cadence Innovus 完成布局布线和时序优化。赛后，我把取指拆为请求和返回两级，在 SKY130 上实现了七级版。RTL、综合后和布线后仿真均通过 23 组测试。","I designed a seven-stage pipeline for CPU117, a 32-bit RISC-V processor that supports 20 RV32I instructions and uses an eight-entry table for dynamic branch prediction. I led the original six-stage competition design from RTL through physical implementation in TSMC 65 nm LP. We used Synopsys VCS and Verdi for simulation and debugging, Design Compiler for synthesis, and Cadence Innovus for placement, routing and timing optimization. After the contest, I split instruction fetch into request and response stages and implemented the seven-stage core in SKY130. It passed all 23 tests at RTL, after synthesis and after routing."],
    description: ["我带队完成了台积电 65 nm LP 六级处理器的 RTL 设计、仿真、综合和布局布线。","I led the six-stage TSMC 65 nm LP design from RTL through simulation, synthesis and routing."],
    result: ["赛后设计的七级版支持 20 条 RV32I 指令和动态分支预测，通过 23 组测试。","My seven-stage redesign supports 20 RV32I instructions and dynamic branch prediction. It passed all 23 tests."],
    proof: ["验证记录","Test results","/blob/main/seven/README.md#各阶段结果"],
    movie: ["一条加载指令从取指到写回","A load instruction from fetch to writeback"]
  },
  {
    slug: "distillation",
    id: "distill",
    repo: "https://github.com/zhx-997/DermTriage",
    report: "/blob/main/docs/grouped.md",
    title: ["DermTriage · 皮肤镜图像中的黑色素瘤识别","DermTriage · Melanoma Recognition in Dermoscopic Images","Computer Vision · Knowledge Distillation · PyTorch"],
    facts: [
      ["Two-teacher design","ConvNeXt-Small and PanDerm · Two orthogonal feature projections","双教师架构","ConvNeXt-Small 与 PanDerm · 两路特征投影间施加正交约束"],
      ["Competition entry","Single convolutional network · I designed the student network.","参赛版本","团队提交单个卷积网络，我负责学生网络设计。"],
      ["Backbone","MobileNetV3-Large","学生网络","MobileNetV3-Large"],
      ["Exported model","4,204,594 parameters","推理模型","4,204,594 个参数"],
      ["Post-contest prototype","Grouped distillation · Three teachers and three projection heads","赛后原型","三教师分组蒸馏 · 三个投影分支"],
      ["Alignment","Six reference images · Cosine similarity","特征对齐","六张参照图 · 余弦相似度"]
    ],
    selected: true,
    meta: ["2026 年秋 · 全球校园人工智能算法精英大赛 · AI + 医学 · 优胜奖","Fall 2026 · Global Campus AI Algorithm Competition · AI in Medicine · Merit award"],
    abstract: ["OrthKD 是一种双教师知识蒸馏方法，最初用于糖尿病视网膜病变筛查。我与论文作者之一将它用于皮肤镜图像中的黑色素瘤识别。我设计了轻量学生网络，在 MobileNetV3-Large 上引出两个分支，分别学习 ConvNeXt-Small 和 PanDerm 的特征。推理时移除教师和投影分支，只保留约 420 万参数的学生网络。在 ISIC 2020 的 3,091 张评估图像上，加入正交约束前后，两组模型检出相同的 47 张黑色素瘤图像，误报净减少 6 张。团队以单个卷积网络参赛并获优胜奖。赛后，我将双教师设计扩展为三教师分组蒸馏原型。","OrthKD is a two-teacher distillation method originally developed for diabetic retinopathy screening. I worked with one of its authors to adapt it to melanoma recognition in dermoscopic images. I added two projection heads to MobileNetV3-Large to learn from ConvNeXt-Small and PanDerm. Only the 4.2-million-parameter student runs at inference. On 3,091 ISIC 2020 evaluation images, adding orthogonality preserved the same 47 melanoma detections with six fewer false positives overall. Our competition entry was a single CNN and won a Merit Award. I later developed a separate three-teacher prototype using grouped distillation."],
    description: ["我与 OrthKD（IJCAI 2026）论文作者之一共同设计了黑色素瘤识别架构，负责轻量学生网络。","I co-designed a melanoma classifier with one of the authors of OrthKD (IJCAI 2026) and designed its student network."],
    result: ["推理时仅运行约 420 万参数的 MobileNetV3-Large。","Only the 4.2-million-parameter MobileNetV3-Large student runs at inference."],
    proof: ["双教师消融记录","Two-teacher ablations","/blob/main/docs/experiments.md"],
    movie: ["皮肤镜工作站模拟与模型推理","Simulated dermoscopy workstation and inference"]
  },
  {
    slug: "metasurface",
    id: "meta",
    repo: "https://github.com/zhx-997/metasurface-anchor-diffusion",
    title: ["MetaGen B2 · 光学超表面逆设计","MetaGen B2 · Optical Metasurface Inverse Design","MetaGen B2 · Diffraction · RCWA"],
    facts: [
      ["Task","Wavelength and 49 power targets → 64 × 64 binary pattern and unit-cell height","输入与输出","根据波长和 49 个衍射级次的目标透射功率，生成 64 × 64 二值图案和单元高度。"],
      ["Frozen weights","Eight vs. 100 steps · 58/60 targets met by each sampler · 5.39× median speedup including simulation","固定权重","八步与百步各达标 58/60，全流程中位加速比为 5.39 倍。"],
      ["Two-step model","Truncated diffusion · 64 geometric anchors · Two denoising steps","两步模型","多锚点截断扩散 · 64 个几何锚点 · 两步去噪"],
      ["Screening","On all 10 development targets, the shortlist retained the best of 64 candidates as ranked by RCWA.","候选筛选","在 10 个开发目标上，筛选结果均保留了 64 个候选中 RCWA 误差最低的结构。"],
      ["Generation time","48.328 s → 1.048 s for 64 candidates · Median time across 10 targets","两步模型 · 候选生成耗时","生成 64 个候选的耗时中位数从 48.328 秒降至 1.048 秒。"],
      ["End-to-end time","65.138 s → 14.162 s including screening and RCWA · Median time across 10 targets","两步模型 · 全流程耗时","含筛选与 RCWA 仿真，耗时中位数从 65.138 秒降至 14.162 秒。"],
      ["Timing protocol","100-step EDM trained from scratch vs. two-step M2. Speedups are medians of paired runtime ratios for 10 targets, excluding model loading and warm-up.","计时方法","对照自行训练的百步 EDM 与两步 M2。每组取基线耗时与 M2 耗时之比，再取 10 组的中位数。计时排除加载和预热。"]
    ],
    meta: ["2026 年 12 月至今 · 进行中","Since December 2026 · In progress"],
    abstract: ["我用几何锚点加快光学超表面逆设计。给定入射波长和目标分光比例，模型从相近的几何图案出发，生成单元的二值图案和高度。固定 MetaGen 官方预训练权重和电磁仿真预算后，我将采样从百步缩短到八步。在 60 个开发目标中，两种方案各有 58 个达标，八步方案的全流程中位加速比为 5.39 倍。我还设计了两步截断扩散架构，用 K-means 提取 64 个几何锚点。在 10 个开发目标的独立对照中，相比自行训练的百步基线，生成 64 个候选的中位加速比为 46.03 倍，计入筛选与电磁仿真后为 5.06 倍。","I used geometric anchors to accelerate optical metasurface inverse design. Given a wavelength and a target power distribution, the model generates a binary unit-cell pattern and its height. With MetaGen’s pretrained weights frozen and a fixed simulation budget, I shortened sampling from 100 steps to eight. Both samplers met 58 of 60 development targets, with a median end-to-end speedup of 5.39×. I also designed a two-step truncated diffusion model with 64 geometric anchors learned by K-means. In a separate experiment on ten targets, median speedups over a 100-step baseline I trained were 46.03× for generating 64 candidates and 5.06× including screening and electromagnetic simulation."],
    description: ["我用几何锚点加速光学超表面逆设计，分别评估固定权重的八步推理与自行训练的两步截断扩散。","I accelerated metasurface inverse design with geometric anchors, evaluating eight-step sampling with frozen weights separately from a two-step model I trained."],
    result: ["固定权重与仿真预算下，八步与百步各达标 58/60，八步全流程中位加速 5.39 倍。","With frozen weights and equal simulation budgets, both samplers met 58/60 targets. Eight steps gave a median 5.39× end-to-end speedup."],
    selected: true,
    report: "/blob/main/docs/architecture.md",
    proof: ["评估结果","Evaluation","/blob/main/docs/evaluation.md"],
    movie: ["800 nm 分光仿真","800 nm diffraction simulation"]
  },
  {
    "id": "sensor",
    "slug": "pressure",
    "selected": true,
    "title": [
      "无源双模差分压力传感器",
      "A Passive Dual-Mode Differential Pressure Sensor"
    ],
    "meta": [
      "PIERS 2027 · 韩国大田 · 摘要已接收",
      "PIERS 2027 · Daejeon, South Korea · Abstract accepted"
    ],
    "description": [
      "用两个谐振频率的间距读取压力。",
      "Pressure readout from the spacing of two resonances."
    ],
    "abstract": [
      "单个谐振峰会随压力、温度和介质老化一起漂移。为了分辨压力引起的变化，我设计了一种带微金字塔 PDMS 间隔层的无源微波传感器。顶层两枚错位的铜开口环在同一线极化波照射下产生两个谐振。受压时，间隔层变薄，有效介电常数升高，高频谐振向低频移动，低频谐振相对稳定。取两个反射谷的频率差作为读数，可以抵消两者共同的频移。",
      "Temperature drift and material aging can shift a single resonance much like pressure does. I designed a passive microwave sensor with a micro-pyramid PDMS spacer and two nested split rings. One linearly polarized wave excites both modes. Compression reduces the spacer thickness and increases its effective permittivity. The higher resonance shifts down while the lower one stays relatively stable. The separation between the two reflection dips rejects a shift shared by both modes."
    ],
    "facts": []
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
      ["Interaction","Desktop roaming · 12 idle gestures · Click for dialogue, double-click for MomoTalk","桌面交互","自动移动 · 12 个待机动作 · 单击说话，双击打开桃信"],
      ["MomoTalk","Qwen and Codex keep separate histories and drafts. Codex can suggest actions based on recent work.","桃信","千问与 Codex 独立保存对话和草稿。Codex 可根据近期任务主动给出建议。"]
    ],
    meta: ["个人项目 · Windows","Personal project · Windows"],
    abstract: ["我基于 BApet 开发了 Windows 3D 桌宠和聊天应用「桃信」。小人会在桌面上四处走动，偶尔停下来，用气泡聊两句。接入 Codex 后，她还能根据最近的工作和对话主动提醒我，给出建议。点击气泡或双击桌宠就能打开桃信，接着刚才的话题聊。切换千问和 Codex 时，两边各自保留会话和草稿。配套的直播工作台支持键鼠联动、摄像头面捕和 OBS 透明输出。","I extended BApet into a Windows desktop companion with a chat app called MomoTalk. The character roams the desktop and occasionally stops to talk. With Codex enabled, she can draw on recent tasks and conversations to offer a reminder or suggestion. Clicking a bubble or double-clicking the character opens MomoTalk so the conversation can continue. Qwen and Codex keep separate histories and drafts. The companion also shares its 3D model with a streaming workspace that tracks keyboard, mouse and facial movements for transparent OBS output."],
    description: ["我开发了能在桌面上移动的 3D 桌宠。她会根据近期任务主动给出建议，点击气泡即可在桃信中继续对话。","I built a roaming 3D desktop companion that suggests next steps based on recent tasks. Clicking a message opens the conversation in MomoTalk."]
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
