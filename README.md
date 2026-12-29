# [Haoxuan Zeng · 曾浩轩](https://zhx-997.github.io/)

Undergraduate in Microelectronics Science and Engineering at Tongji University. I’m interested in digital IC design and artificial intelligence.

[English](https://zhx-997.github.io/?lang=en) · [中文主页](https://zhx-997.github.io/?lang=zh) · [Projects](https://zhx-997.github.io/research/) · [Awards](https://zhx-997.github.io/awards/) · [Likes](https://zhx-997.github.io/likes/)

## Projects

- [CPU117 · Seven-stage RISC-V](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU)
- [Stream72 · KWT-1 accelerator on E203](https://github.com/zhx-997/server5-10user)
- [DermTriage · Grouped multi-teacher distillation](https://github.com/zhx-997/DermTriage)
- [MetaGen B2 · Optical metasurface inverse design](https://github.com/zhx-997/metasurface-anchor-diffusion)
- [BA pet · 3D desktop companion and MomoTalk](https://github.com/zhx-997/dsh-himari-pet)
- [CUMCM 2026 · Radio interference localization](https://github.com/zhx-997/CUMCM-2026-B)

## Updating the site

GitHub Pages serves the checked-in HTML. The personal homepage lives in `index.html` and `journey/`. The 44-second journey is a single tracking shot across an imagined workbench. The pencil, rover, chip packages and optics illustrate different parts of my studies. These are scale models, not a fabricated board or a measurement. The CPU texture uses CPU117 placement coordinates. Stream72 interconnect rectangles are repeated decoratively on the accelerator. The routing and open SKY130 HD inverter are separate samples. The optical layout and beam angles are illustrative.

The renderer is self-contained. `journey/forge.js` builds meshes, `desk.js` and `rover.js` supply objects, `bench.js` lays out the bench and camera path, and `lens.js` runs the WebGL2 shadow, material and lens passes. The timeline, bilingual dates and events, and reduced-motion stops live in `journey/journey.js`. The H.264 fallback (`journey/workbench.mp4`) and four WebP stills were rendered from the same scene. Regenerate these when changing camera keys or geometry. The captions remain HTML in every mode.

The four featured projects use full-length, silent 720p versions of the repository animations in `journey/demo/`. The sources are Stream72 (`docs/stream72/animation/media/keyword.mp4`), CPU117 (`docs/animation/media/story.mp4`), DermTriage (`docs/application/workstation.mp4`) and MetaGen B2 (`docs/replay/design.mp4`). The MetaGen B2 chapter buttons jump to the target, candidate selection, unit cell, optical simulation and comparison. The modeling project uses its original `docs/motion/coverage.svg`. Playback pauses offscreen and follows the reduced-motion setting. [BA pet](https://github.com/zhx-997/dsh-himari-pet) uses its gesture and keyboard clips, with a separate MomoTalk demo. The homepage uses locally hosted Inter Tight and Newsreader with their SIL OFL licenses in `journey/`.

The homepage and project index share [`journey/projects.js`](journey/projects.js). Keep entries in display order and use `null` for projects without a public repository. After editing the catalog or [`_src/build.cjs`](_src/build.cjs), run `node _src/build.cjs` and commit the regenerated pages and redirects. The page builder uses only built-in Node.js modules. Preview from the repository root with `python -m http.server 8000 --bind 127.0.0.1`.

- Language links support `?lang=en` and `?lang=zh`. The language button and color theme are stored in the visitor’s browser.
- To publish a personal post, edit [`likes/posts.json`](likes/posts.json) directly. Put the newest entry first. Each entry accepts `date` (YYYY-MM-DD), `zh`, `en`, `image`, `alt`, `link` and `label`. Supplying just one language works. An image may use a path such as `/likes/photos/photo.webp`. Entries render as plain text. An empty array leaves the feed empty. All committed entries and photos are public.
- The KLayout exports [routing.png](figures/routing.png) and [interconnect.png](figures/interconnect.png) come from the [post-contest Stream72 design](https://github.com/zhx-997/server5-10user/tree/0f30ab1e1cac41e7765cc5eeb82748f72ca32f68/docs/stream72). The six-stage CPU waveforms [bne.png](figures/bne.png) and [stall.png](figures/stall.png) come from the [competition simulations](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/tree/1d25cc94bc11001163710133457cc4a2b69604d7/assets/six). The site serves these four PNGs unchanged. The modeling and distillation figures use the repositories’ diagrams, with English TikZ sources in `_src/`.
