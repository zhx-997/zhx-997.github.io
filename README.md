# [Haoxuan Zeng · 曾浩轩](https://zhx-997.github.io/)

Undergraduate in Microelectronics Science and Engineering at Tongji University. I’m interested in digital IC design and artificial intelligence.

[English](https://zhx-997.github.io/?lang=en) · [中文主页](https://zhx-997.github.io/?lang=zh) · [Projects](https://zhx-997.github.io/research/) · [Awards](https://zhx-997.github.io/awards/) · [Likes](https://zhx-997.github.io/likes/)

## Projects

- [CPU117 · Seven-stage RISC-V, 40 RV32I instructions](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU)
- [Stream72 · KWT-1 accelerator on E203](https://github.com/zhx-997/server5-10user)
- [DermTriage · Grouped multi-teacher distillation](https://github.com/zhx-997/DermTriage)
- [MetaGen B2 · Optical metasurface inverse design](https://github.com/zhx-997/metasurface-anchor-diffusion)
- [BA pet 1.2.0 · 3D desktop companion and MomoTalk](https://github.com/zhx-997/dsh-himari-pet)
- [CUMCM 2026 · Radio interference localization](https://github.com/zhx-997/CUMCM-2026-B)

## Updating the site

GitHub Pages serves the checked-in HTML. The personal homepage lives in `index.html` and `journey/`. The homepage keeps the biography and research history static. The project previews in `figures/` pause when they leave the viewport and respect the visitor’s reduced-motion preference. The Stream72 floorplan follows the macro placement scripts, and the CPU117 image shows standard-cell placement from `seven/figures/data/cells.csv`. The DermTriage figure uses `results/grouped_profile_means.json`. The optical unit cell is candidate 38 for target 0 in the M2 results from `results/b2.npz`. Figure descriptions are embedded in the SVGs.

The [CPU117 instruction viewer](https://zhx-997.github.io/research/riscv/#rv32i) reads `_src/rv32i.json` at build time. The 40 traces and `figures/seven-placement.svg` are unchanged copies of `docs/animation/geometry/rv32i.json` and `seven/figures/placement.svg` from [CPU117 at 231fdaa](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/tree/231fdaa37e813decea93dc86d2bc5d0a19b14bf9). The 51-test totals and timing are from `seven/results/rv32i/`. Compare the eight `random0`–`random7` rows with `seven/results/rtl.txt` for the cycle reduction. The opening zoom, layer controls and inverter close-up retain the original seven-stage GDS referenced in `figures/cpu117-layers.json`.

The illustration in `figures/cpu117-wiring.svg` shows a 50 × 50 µm detail around inverter `_6091_` from the seven-stage CPU117 SKY130 HD layout. It projects five metal layers and their vias from `6_final.gds` into an oblique view. Layer spacing and thickness are illustrative. The SVG includes the source file’s SHA-256 digest.

The project pages use motion sequences under `figures/motion/`, with the chapter order defined in `journey/motion.js`. The sources are Stream72 (`docs/stream72/animation/media/keyword.mp4`), CPU117 (`docs/animation/media/story.mp4`), DermTriage (`docs/application/workstation.mp4`) and MetaGen B2 (`docs/replay/design.mp4`). The homepage uses locally hosted Inter Tight and Newsreader with their SIL OFL licenses in `journey/`.

The pages in `research/<slug>/` pair concise project notes with figures, demos and links to the source repositories. Edit `_src/articles.cjs` to update the notes. The comparison plot in `figures/b2-comparison.svg` comes from [the optical simulation repository](https://github.com/zhx-997/metasurface-anchor-diffusion/blob/main/docs/optics/comparison.svg).

The homepage and project index share [`journey/projects.js`](journey/projects.js). Keep entries in display order and use `null` for projects without a public repository. After editing the catalog or [`_src/build.cjs`](_src/build.cjs), run `node _src/build.cjs` (or `node _src/build.cjs --research-only` for project pages) and commit the regenerated pages and redirects. The custom HFSS page at `research/pressure/index.html` is maintained directly and preserved during the build. The page builder uses only built-in Node.js modules. Preview from the repository root with `python -m http.server 8000 --bind 127.0.0.1`.

- Language links support `?lang=en` and `?lang=zh`. The language preference is stored in the visitor’s browser.
- To publish a personal post, edit [`likes/posts.json`](likes/posts.json) directly. Put the newest entry first. Each entry accepts `date` (YYYY-MM-DD), `zh`, `en`, `image`, `alt`, `link` and `label`. Supplying just one language works. An image may use a path such as `/likes/photos/photo.webp`. Entries render as plain text. An empty array leaves the feed empty. All committed entries and photos are public.
- The KLayout exports [routing.png](figures/routing.png) and [interconnect.png](figures/interconnect.png) come from the [post-contest Stream72 design](https://github.com/zhx-997/server5-10user/tree/0f30ab1e1cac41e7765cc5eeb82748f72ca32f68/docs/stream72). The six-stage CPU waveforms [bne.png](figures/bne.png) and [stall.png](figures/stall.png) come from the [competition simulations](https://github.com/zhx-997/a-6-stage-pipeline-65nm-process-implementation-CPU/tree/1d25cc94bc11001163710133457cc4a2b69604d7/assets/six). The site serves these four PNGs unchanged. The modeling and distillation figures use the repositories’ diagrams, with English TikZ sources in `_src/`.
