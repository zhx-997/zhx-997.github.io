# [Haoxuan Zeng · 曾浩轩](https://zhx-997.github.io/)

Undergraduate in Microelectronics Science and Engineering at Tongji University. I’m interested in digital IC design and artificial intelligence.

[Home](https://zhx-997.github.io/) · [中文主页](https://zhx-997.github.io/?lang=zh) · [Research](https://zhx-997.github.io/research/) · [Publications](https://zhx-997.github.io/publications/) · [Awards](https://zhx-997.github.io/awards/) · [Likes](https://zhx-997.github.io/likes/)

## Projects

| Project | Focus | Materials |
| --- | --- | --- |
| [Six-stage RISC-V processor](https://zhx-997.github.io/research/riscv/) | Load dependencies and dynamic branch prediction · SoC team lead · Provincial Second Prize | [Competition design](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/blob/main/docs/competition.md) |
| [KWT-1 accelerator on E203](https://zhx-997.github.io/research/kwt/) | FC1 data movement and grouped prefetch · ASIC team lead | [Competition design](https://github.com/zhx-997/server5-10user/blob/main/CONTEST.md) · [Stream72](https://github.com/zhx-997/server5-10user/tree/main/soc/stream72) |
| [Grouped multi-teacher distillation](https://zhx-997.github.io/research/distillation/) | Lightweight student network for melanoma image classification | [DermTriage](https://github.com/zhx-997/DermTriage) |
| [Radio source localization](https://zhx-997.github.io/research/modeling/) | Sensor coverage and robot path planning · Provincial Second Prize | [Model and code](https://github.com/zhx-997/CUMCM-2026-B) |
| [Passive differential pressure sensing](https://zhx-997.github.io/research/pressure/) | Dual resonance readout · PIERS 2027 · First author | [Accepted abstract entry](https://zhx-997.github.io/publications/) |

## Updating the site

GitHub Pages serves the checked-in HTML. To update project text or page layouts, edit the bilingual JSON files or template in [`_src/`](_src/), run `node _src/build.cjs` and commit the regenerated pages. The page builder uses only built-in Node.js modules. Preview from the repository root with `python -m http.server 8000 --bind 127.0.0.1`.

- Language links support `?lang=en` and `?lang=zh`. The language button and color theme are stored in the visitor’s browser.
- To publish a personal post, edit [`likes/posts.json`](likes/posts.json) directly. Put the newest entry first. Each entry accepts `date` (YYYY-MM-DD), `zh`, `en`, `image`, `alt`, `link` and `label`. Supplying just one language works. An image may use a path such as `/likes/photos/photo.webp`. Entries render as plain text. An empty array leaves the feed empty. All committed entries and photos are public.
- Run `python _src/plots.py` with Matplotlib to regenerate the four overview graphics. The detailed figures come from the linked project repositories. English versions of the modeling and distillation diagrams use the adapted TikZ sources in `_src/`. The sensor drawing is schematic.
