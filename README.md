# Haoxuan Zeng · 曾浩轩

I study Microelectronics Science and Engineering at Tongji University in Shanghai. My interests are efficient AI inference and digital IC design.

[Academic homepage](https://zhx-997.github.io/) · [English CV](https://zhx-997.github.io/Haoxuan-Zeng-CV-EN.pdf?v=p7lbist) · [中文简历](https://zhx-997.github.io/Haoxuan-Zeng-CV.pdf?v=p7lbist)

## Selected projects

### [RISC-V processor with logic built-in self-test](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU)
Our seven-stage redesign splits instruction fetch into two stages and reuses the execution unit for self-test. With a 4-bit signature register and a fixed 48-cycle budget, reordering four seeds improved detection from 125 to 128 of 128 injected partial-product stuck-at faults in an 8-bit multiplier.

[Seven-stage RTL](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/tree/codex/rv32i-seven-stage-lbist) · [RTL regression](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/actions/runs/51568675272) · [Six-stage competition design](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/blob/main/docs/design_report.pdf)

### [KWT-1 accelerator for Hummingbird E203](https://github.com/zhx-997/server5-10user)
An 8 × 16 MAC array accelerates the first linear layer of the KWT-1 feed-forward network. The P7 loader skips padding in the compressed inputs and weights. On the 12-layer `worst` test set, it reduced 32-bit loader writes from 248,904 to 76,361.

[Architecture](https://github.com/zhx-997/server5-10user/blob/main/v4.3/ARCHITECTURE.md) · [P7 integration](https://github.com/zhx-997/server5-10user/tree/codex/kwt-soc-eda/soc/p7) · [RTL regression](https://github.com/zhx-997/server5-10user/actions/runs/51489162084)
