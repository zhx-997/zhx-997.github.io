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
      ["Numerical accuracy","550 recordings and 50 silent inputs across 12 layers · Peak NRMSE vs. floating point was 0.111691% at layer 4.","赛后版计算精度","550 条录音和 50 条静音输入逐层与浮点参考比较，12 层中第 4 层的归一化均方根误差最大，为 0.111691%。"],
      ["Energy estimate","31.45% less energy per task with prefetching on the 4 × 16 array, estimated from gate-level switching activity across 24 fixed tasks","能耗估算","4 × 16 阵列上，按 24 项固定任务的门级开关活动估算，分组预取使单任务能耗降低 31.45%"],
      ["Stream72 RTL","7,200 tasks · 91,238,400 output words matched the reference","赛后版 RTL 验证","7,200 项任务，91,238,400 个输出字与参考值逐一相符"]
    ],
    selected: true,
    meta: ["2026 年秋 · 嵌入式大赛 ASIC 赛道 · 队长","Fall 2026 · Embedded Chip and System Design Contest · ASIC team lead"],
    abstract: ["蜂鸟 E203 通过定点矩阵加速器执行 KWT-1 前馈网络的第一层运算（FC1）。参赛版采用中芯国际 40 nm HVT 工艺和 8 × 16 乘加阵列，经 Synopsys VCS 整机仿真和 Design Compiler 综合，满足 150 MHz 时序约束。赛后版本 Stream72 采用 4 × 16 阵列，通过双缓冲让权重预取和结果写回与计算重叠。在相同阵列的 24 项固定任务上，分组预取使吞吐量提高 48.19%，单任务估算能耗降低 31.45%。我又用 550 条录音和 50 条静音输入，分别仿真 12 层的 FC1 运算。按 150 MHz 折算，7,200 项任务的平均吞吐量为每秒 3,368.48 项，各层归一化均方根误差最高为 0.112%。","A fixed-point matrix accelerator on the Hummingbird E203 computes the first linear layer (FC1) in each KWT-1 feed-forward block. The competition design used an 8 × 16 MAC array in SMIC 40 nm HVT. System simulation ran in Synopsys VCS, and the synthesized design met 150 MHz timing in Design Compiler. The Stream72 redesign pairs a 4 × 16 array with double buffers to overlap computation with weight prefetch and writeback. Across 24 fixed tasks on the same array, prefetching raised throughput by 48.19% and cut estimated energy per task by 31.45%. I also simulated 12 layers for each of 550 recordings and 50 silent inputs. Across these 7,200 FC1 tasks, throughput was 3,368.48 tasks/s at 150 MHz and the highest per-layer normalized RMSE was 0.112%."],
    description: ["蜂鸟 E203 的定点矩阵加速器执行 KWT-1 的 FC1 运算。参赛版采用中芯国际 40 nm HVT 工艺，使用 VCS 仿真、Design Compiler 综合。","A fixed-point accelerator for the E203 computes KWT-1’s FC1 layers. The competition design used SMIC 40 nm HVT, VCS and Design Compiler."],
    result: ["相同 4 × 16 阵列上，分组预取使 24 项固定任务的吞吐量提高 48.19%，单任务估算能耗降低 31.45%。","On 24 fixed tasks, prefetching raised throughput by 48.19% and cut estimated energy per task by 31.45% on the same 4 × 16 array."],
    proof: ["不同测试集的吞吐量","Throughput by test suite","/blob/main/analysis/stream72/README.md#测试集与计时范围"],
    movie: ["从语音输入到关键词识别","From speech input to keyword prediction"]
  },
  {
    slug: "riscv",
    id: "cpu",
    repo: "https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU",
    report: "/blob/main/docs/CPU117-seven-stage.docx",
    title: ["CPU117 · 七级流水线 RISC-V 处理器","CPU117 · Seven-Stage RISC-V Processor","RTL · Verification · Synthesis · Place and Route"],
    facts: [
      ["Competition","Six stages · 16 RV32I instructions · TSMC 65 nm LP","参赛版","六级流水线 · 16 条 RV32I 指令 · 台积电 65 nm LP"],
      ["EDA tools","VCS, Verdi, Design Compiler (DC) and Innovus","参赛工具","VCS 仿真、Verdi 调试、Design Compiler（DC）综合、Innovus 布局布线"],
      ["Seven-stage core","40 RV32I instructions · Eight-entry dynamic branch predictor · Synchronous instruction and data memories","七级架构","40 条 RV32I 指令 · 8 项动态分支预测表 · 同步指令与数据存储器"],
      ["Instruction behavior","38 instructions retire normally. ECALL and EBREAK report precise exceptions.","指令行为","38 条指令正常提交，ECALL 和 EBREAK 分别触发环境调用和断点异常。"],
      ["Cycle comparison","Same 4,285 instructions in eight mixed programs · 4,905 cycles on the original seven-stage core and 4,529 on the new one (−7.67%).","七级版本对照","相同的 8 组混合程序共提交 4,285 条指令。初版七级核用 4,905 拍，新版用 4,529 拍，减少 7.67%。"],
      ["Verification","All 51 tests passed at RTL, after synthesis and after routing. Each stage checked 9,631 instruction commits and 2,373 data accesses.","功能验证","RTL、综合后网表和布线后网表均通过 51 组测试，每个阶段核对 9,631 次指令提交和 2,373 次数据访存。"],
      ["Contest program","All 382 register writes matched the six-stage design. The last instruction retired in cycle 583 on both seven-stage versions.","赛题程序","382 次寄存器写回与六级参赛版逐条一致。两版七级核均在第 583 拍提交最后一条指令。"],
      ["Physical design","SKY130 HD · Yosys and OpenROAD · 517.985 µm × 517.985 µm · 45.71% core utilization · External SRAM excluded","七级物理实现","SKY130 HD · Yosys 综合、OpenROAD 布局布线 · 版图尺寸 517.985 µm × 517.985 µm，核心区利用率 45.71%，不含核外 SRAM。"],
      ["Post-route timing","80 MHz at TT, 1.80 V, 25 °C · Minimum setup slack +0.281 ns and hold slack +0.145 ns","布线后时序","典型工艺角，1.80 V、25 °C，满足 80 MHz 约束。最小建立裕量 +0.281 ns，最小保持裕量 +0.145 ns。"],
      ["Layout checks","KLayout DRC found zero violations. LVS matched all 116 circuit pairs.","版图检查","KLayout DRC 违规 0 项，LVS 的 116 对电路全部匹配。"]
    ],
    selected: true,
    meta: ["2026 年夏 · 集创赛 SoC 赛道 · 队长 · 省级二等奖","Summer 2026 · China College IC Innovation Competition · SoC team lead · Provincial second prize"],
    abstract: ["我带队完成了 CPU117 六级流水线处理器的设计。参赛版采用台积电 65 nm LP 工艺，用 VCS 和 Verdi 仿真调试、Design Compiler 综合、Innovus 布局布线。赛后，我把取指拆成两级，在 SKY130 HD 上实现了支持 40 条 RV32I 指令的七级内核。分支预测出错时，处理器可以复用已取回的目标指令。加载结果也可直接前递给下一条存储指令。运行相同的 8 组混合程序时，七级核优化前后的总周期从 4,905 降至 4,529，减少 7.67%。RTL、综合后和布线后仿真均通过 51 组测试，布线后满足 80 MHz 时序约束。","I led the six-stage CPU117 design in TSMC 65 nm LP, using VCS and Verdi for simulation and debugging, Design Compiler for synthesis and Innovus for physical design. After the contest, I split instruction fetch into two stages and implemented a seven-stage core supporting 40 RV32I instructions in SKY130 HD. It reuses an already fetched target after a misprediction and forwards load data directly to a following store. On the same eight mixed programs, the new seven-stage core took 4,529 cycles versus 4,905 for its predecessor, a 7.67% reduction. All 51 tests passed at RTL, after synthesis and after routing. The routed core met timing at 80 MHz."],
    description: ["我带队完成台积电 65 nm LP 六级参赛版，赛后设计的七级核支持 40 条 RV32I 指令。","I led the six-stage TSMC 65 nm LP design and built a seven-stage core supporting 40 RV32I instructions."],
    result: ["相比初版七级核，8 组混合程序总周期减少 7.67%。三个仿真阶段均通过 51 组测试。","The new seven-stage core cut cycles by 7.67% on eight programs and passed 51 tests at each of three simulation stages."],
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
      ["Second-step training","Five input mixtures across two training schedules. Of 40 new targets, 20 were used for selection and 20 for confirmation. Neither selected mixture consistently reduced second-step error.","第二步训练实验","对比两种训练安排、五种输入混合比例。40 个新目标中，20 个用于预选，20 个用于独立确认。预选方案均未稳定降低第二步误差，默认保留 λ = 0。"],
      ["Timing protocol","100-step EDM trained from scratch vs. two-step M2. Speedups are medians of paired runtime ratios for 10 targets, excluding model loading and warm-up.","计时方法","对照自行训练的百步 EDM 与两步 M2。每组取基线耗时与 M2 耗时之比，再取 10 组的中位数。计时排除加载和预热。"]
    ],
    meta: ["2026 年 12 月至今 · 条件扩散与 RCWA","Since December 2026 · Conditional diffusion and RCWA"],
    abstract: ["我用几何锚点加快光学超表面逆设计。给定入射波长和目标分光比例，模型从相近的几何图案出发，生成单元的二值图案和高度。固定 MetaGen 官方预训练权重和电磁仿真预算后，我将采样从百步缩短到八步。在 60 个开发目标中，两种方案各有 58 个达标，八步方案的全流程中位加速比为 5.39 倍。我还设计了两步截断扩散架构，用 K-means 提取 64 个几何锚点。在 10 个开发目标的独立对照中，相比自行训练的百步基线，生成 64 个候选的中位加速比为 46.03 倍，计入筛选与电磁仿真后为 5.06 倍。这组实验中，两步模型的平均相对功率误差为 53.84%。我还用 40 个新目标比较了五种训练输入混合比例。","I used geometric anchors to accelerate optical metasurface inverse design. Given a wavelength and a target power distribution, the model generates a binary unit-cell pattern and its height. With MetaGen’s pretrained weights frozen and a fixed simulation budget, I shortened sampling from 100 steps to eight. Both samplers met 58 of 60 development targets, with a median end-to-end speedup of 5.39×. I also designed a two-step truncated diffusion model with 64 geometric anchors learned by K-means. In a separate experiment on ten targets, median speedups over a 100-step baseline I trained were 46.03× for generating 64 candidates and 5.06× including screening and electromagnetic simulation. The two-step model’s mean relative power error on this set was 53.84%. I also compared five training input mixtures on 40 new targets."],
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
    report: "/blob/main/README.md#记忆与项目",
    title: ["BA pet · 3D 桌宠与桃信","BA pet, a 3D Desktop Companion with MomoTalk","Python · ModernGL · Three.js · PySide6"],
    facts: [
      ["Desktop","Windows · PySide6, ModernGL","桌面端","Windows · PySide6、ModernGL"],
      ["Animation","Skeletal retargeting · Two-bone IK","角色动画","骨骼动作重定向 · 双骨骼逆向运动学"],
      ["Interaction","Desktop roaming · 12 idle gestures · Click for dialogue, double-click for MomoTalk","桌面交互","自动移动 · 12 个待机动作 · 单击说话，双击打开桃信"],
      ["Version 1.2.0","Local memory search, project tracking, file-change reminders and Do Not Disturb","1.2.0 版","本地记忆检索、项目跟踪、结果文件更新提醒与免打扰设置"],
      ["MomoTalk","Qwen and Codex keep separate histories and drafts. Codex can suggest actions based on recent work.","桃信","千问与 Codex 独立保存对话和草稿。Codex 可根据近期任务主动给出建议。"]
    ],
    meta: ["个人项目 · Windows · v1.2.0","Personal project · Windows · v1.2.0"],
    abstract: ["我基于 BApet 开发了 Windows 3D 桌宠和聊天应用「桃信」。在 1.2.0 版中，我加入了本地记忆检索和项目跟踪。给项目指定结果文件后，桌宠会在文件更新时弹出气泡。点开就能接着聊，也可以设置免打扰。千问与 Codex 各自保留会话和草稿。直播工作台与桌宠共用一套模型，支持键鼠联动、摄像头面捕和 OBS 透明输出。","I built a Windows 3D desktop companion and a chat app called MomoTalk on top of BApet. In version 1.2.0, I added local memory search and project tracking. The companion can notify me when a project’s output file changes. Clicking the bubble opens the conversation, and Do Not Disturb pauses reminders. Qwen and Codex keep separate conversations and drafts. A streaming workspace uses the same model for keyboard, mouse and facial tracking with transparent OBS output."],
    description: ["我开发了 3D 桌宠和桃信，支持本地记忆检索、项目跟踪与结果文件更新提醒。","I built a 3D desktop companion with local memory search, project tracking and file-change reminders."]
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
