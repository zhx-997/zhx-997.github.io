# [Haoxuan Zeng · 曾浩轩](https://zhx-997.github.io/)

Undergraduate in Microelectronics Science and Engineering at Tongji University. I’m interested in digital IC design and artificial intelligence.

[English](https://zhx-997.github.io/?lang=en) · [中文主页](https://zhx-997.github.io/?lang=zh) · [Projects](https://zhx-997.github.io/research/) · [Publications](https://zhx-997.github.io/publications/) · [Awards](https://zhx-997.github.io/awards/) · [Likes](https://zhx-997.github.io/likes/)

## Project notes

| Project | Focus | Materials |
| --- | --- | --- |
| [KWT-1 accelerator on E203](https://zhx-997.github.io/research/kwt/) | FC1 data movement and grouped prefetch · ASIC team lead ·  | [Stream72](https://github.com/zhx-997/server5-10user/tree/main/soc/stream72) |
| [CPU117 · seven-stage RISC-V](https://zhx-997.github.io/research/riscv/) | Synchronous fetch and memory interfaces · SoC team lead · Provincial Second Prize | [Competition design](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/blob/main/docs/competition.md) |
| [Optical metasurface inverse design](https://zhx-997.github.io/research/metasurface/) | MetaGen B2 · Work in progress | [Project notes](https://zhx-997.github.io/research/metasurface/) |
| [Passive differential pressure sensing](https://zhx-997.github.io/research/pressure/) | Dual resonance readout · PIERS 2027 · First author | [Accepted abstract entry](https://zhx-997.github.io/publications/) |
| [Grouped multi-teacher distillation](https://zhx-997.github.io/research/distillation/) | Lightweight student network for melanoma image classification | [DermTriage](https://github.com/zhx-997/DermTriage) |
| [Radio source localization](https://zhx-997.github.io/research/modeling/) | Sensor coverage and robot path planning · Provincial Second Prize | [Model and code](https://github.com/zhx-997/CUMCM-2026-B) |

## Updating the site

GitHub Pages serves the checked-in HTML. The personal homepage lives in `index.html` and `journey/`. The timeline connects mechanical engineering, microelectronics, CPU117 and AI. The four percentages are a personal view of the subject. The optics and layer heights illustrate the process. CPU117 is drawn from the placement coordinates, Stream72 from KLayout exports, and the transistor from an open SKY130 HD inverter layout. Sources are in the data files. The last two visualizations represent separate processes. The homepage gallery also includes [BA pet](https://github.com/zhx-997/dsh-himari-pet). The homepage uses locally hosted Inter Tight and Newsreader with their SIL OFL licenses in `journey/`.

To update the supporting archive, edit the bilingual JSON files or template in [`_src/`](_src/), run `node _src/build.cjs` and commit the regenerated pages. The page builder uses only built-in Node.js modules. Preview from the repository root with `python -m http.server 8000 --bind 127.0.0.1`.

- Language links support `?lang=en` and `?lang=zh`. The language button and color theme are stored in the visitor’s browser.
- To publish a personal post, edit [`likes/posts.json`](likes/posts.json) directly. Put the newest entry first. Each entry accepts `date` (YYYY-MM-DD), `zh`, `en`, `image`, `alt`, `link` and `label`. Supplying just one language works. An image may use a path such as `/likes/photos/photo.webp`. Entries render as plain text. An empty array leaves the feed empty. All committed entries and photos are public.
- The KLayout exports [routing.png](figures/routing.png) and [interconnect.png](figures/interconnect.png) come from the [post-contest Stream72 design](https://github.com/zhx-997/server5-10user/tree/0f30ab1e1cac41e7765cc5eeb82748f72ca32f68/docs/stream72). The six-stage CPU waveforms [bne.png](figures/bne.png) and [stall.png](figures/stall.png) come from the [competition simulations](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/tree/1d25cc94bc11001163710133457cc4a2b69604d7/assets/six). The site serves these four PNGs unchanged. The modeling and distillation figures use the repositories’ diagrams, with English TikZ sources in `_src/`.
