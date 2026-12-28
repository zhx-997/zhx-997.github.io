
const fs = require('node:fs');
const path = require('node:path');
const out = path.resolve(__dirname, '..');
const owner = 'https://github.com/zhx-997';
const domain = 'https://zhx-997.github.io';
const projects = require('../journey/projects.js');
const index = Object.fromEntries(projects.map(p=>[p.slug,p]));
const pair = a => Array.isArray(a) ? `<span data-lang="en" lang="en">${a[0]}</span><span data-lang="zh" lang="zh">${a[1]}</span>` : a;
const text = (en,zh) => pair([en,zh]);
const esc = str => str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const graphic = {
  pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  school:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7q6 5 12 0v-7m4-2v8"/>',
  github:'<path d="M9 22v-4c0-1 .3-1.6.7-2-3.4-.4-6.7-1.7-6.7-7a5 5 0 0 1 1.4-3.6A5.2 5.2 0 0 1 4.6 2S6 1.6 9 3.4a12 12 0 0 1 6 0C18 1.6 19.4 2 19.4 2s.8 1.6.2 3.4A5 5 0 0 1 21 9c0 5.3-3.3 6.6-6.7 7 .5.4.7 1.2.7 2v4M9 19c-5 1-4-2-7-3"/>',
  moon:'<path d="M21 13a9 9 0 0 1-10-10 9.2 9.2 0 1 0 10 10Z"/>',
  sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  language:'<path d="M2 5h12M8 2v3M4 9c1 3 4 6 7 7M12 5c-1 6-4 10-9 13m9 3 5-12 5 12m-8.5-4h7"/>',
  right:'<path d="M3 12h17m-7-7 7 7-7 7"/>',left:'<path d="M21 12H4m7-7-7 7 7 7"/>',
  up:'<path d="M12 21V4m-7 7 7-7 7 7"/>',external:'<path d="M5 19 19 5M6 5h13v13"/>',
  zoom:'<path d="M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  link:'<path d="m10 14 4-4m-5 1-4 4a3 3 0 0 0 4 4l4-4m-2-6 4-4a3 3 0 0 1 4 4l-4 4"/>'
};
const icon = name => `<svg class="icon ${name}" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${graphic[name]}</svg>`;
const profile = `<aside>
  <a href="/" class="portrait"><img src="/haoxuan-zeng.webp" width="175" height="217" alt="Haoxuan Zeng 曾浩轩"></a>
  <div class="person"><h2>${text('Haoxuan Zeng','曾浩轩')}</h2>
    <p>${text('Undergraduate student<br>Microelectronics Science<br>and Engineering','微电子科学与工程专业<br>2024 级本科生')}</p>
    <ul>
      <li>${icon('pin')}${text('Shanghai, China','中国，上海')}</li>
      <li><a href="https://www.tongji.edu.cn/">${icon('school')}${text('Tongji University','同济大学')}</a></li>
      <li><a href="${owner}">${icon('github')}GitHub${icon('external')}</a></li>
    </ul>
  </div>
</aside>`;
const nav = [['/','Home','首页'],['/research/','Projects','项目记录'],['/publications/','Publications','学术成果'],['/awards/','Awards','荣誉奖项'],['/likes/','Likes','Likes']];
const page = (url,titles,html,desc) => {
  if (process.argv.includes('--research-only') && !url.startsWith('/research/')) return;
  const folder = path.join(out,url);
  fs.mkdirSync(folder,{recursive:true});
  const name = ['Haoxuan Zeng','曾浩轩'];
  const names = url==='/' ? ['Haoxuan Zeng (曾浩轩) | Tongji University','曾浩轩 | 同济大学'] : titles.map((s,i)=>s+' · '+name[i]);
  const head = nav.map(([href,en,zh])=>`<a href="${href}"${href===url?' aria-current="page"':''}>${text(en,zh)}</a>`).join('\n      ');
  const body = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title data-zh="${esc(names[1])}">${esc(names[0])}</title>
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${domain}${url}">
  <meta property="og:title" content="${esc(names[0])}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${domain}${url}">
  <meta property="og:type" content="website">
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <script src="/site.js?v=28e3"></script>
  <link rel="stylesheet" href="/site.css?v=28e3">
</head>
<body id="top">
  <a class="skip" href="#main">${text('Skip to content','跳到正文')}</a>
  <header class="mast"><div class="wrap bar">
    <a class="brand" href="/">${text(...name)}</a>
    <nav aria-label="Main / 主导航">
      ${head}
    </nav>
    <div class="tools" hidden>
      <button id="theme" type="button" aria-label="Dark mode / 深色模式">${icon('moon')}${icon('sun')}</button>
      <button id="language" type="button">${icon('language')}<span data-lang="en" lang="zh">中文</span><span data-lang="zh" lang="en">English</span></button>
    </div>
  </div></header>
  <div class="wrap layout">
    ${profile}
    <main id="main">
${html}
    </main>
  </div>
  <footer><div class="wrap bottom"><span>© 2026 ${text(...name)}</span><a href="#top">${text('Back to top','返回顶部')}${icon('up')}</a></div></footer>
  ${html.includes('class="expand')?`<dialog id="viewer" aria-labelledby="view-caption">
    <div class="view-top">
      <button type="button" id="view-scale" aria-pressed="false">${text('Actual size','原始尺寸')}</button>
      <a id="view-file" target="_blank" rel="noopener">${text('Open original','打开原图')}${icon('external')}</a>
      <button type="button" id="view-close" aria-label="Close / 关闭">${icon('close')}</button>
    </div>
    <div class="view-frame"><img alt=""></div>
    <p id="view-caption"></p>
  </dialog>`:''}
</body>
</html>
`;
  fs.writeFileSync(path.join(folder,'index.html'),body);
};
const paper='A Passive Dual-Mode Differential Pressure Sensor Based on a Micro-Pyramid PDMS Spacer';
const authors='<strong>Hao Xuan Zeng</strong> '+text('and','与')+' Mei Song Tong';
const piers = text('PIERS 2027 · Daejeon, South Korea · First author · Abstract accepted','PIERS 2027 · 韩国大田 · 第一作者 · 摘要已接收');
const evidence = {
  riscv:['seven-exit.svg','Branch waveform','分支波形','CPU117 branch recovery','CPU117 分支纠错'],
  kwt:['routing.png','Chip layout','整机布线图','E203 and Stream72 after routing','蜂鸟 E203 与 Stream72 整机布线'],
  distillation:['distillation.svg','Training diagram','训练流程图','Grouped multi-teacher distillation','多教师分组蒸馏'],
  modeling:['geometry.svg','Search geometry','定位几何图','Radio source localization','无线电干扰源定位']
};
function preview(slug) {
  if (!evidence[slug]) return '';
  const [file,en,zh,altEn,altZh] = evidence[slug];
  const cn = '/figures/'+file;
  const intl = ['distillation','modeling'].includes(slug)?cn.replace('.svg','-en.svg'):cn;
  return `<a class="expand plate-link" href="${intl}" data-src-zh="${cn}" data-src-en="${intl}" data-caption-en="${esc(altEn)}" data-caption-zh="${esc(altZh)}">${text(en,zh)}${icon('zoom')}</a>`;
}
const dates = {
  kwt:['Fall 2026','2026 年秋'],
  riscv:['2026','2026'],
  distillation:['Fall 2026','2026 年秋'],
  modeling:['Fall 2026','2026 年秋'],
  metasurface:['December 2026','2026 年 12 月']
};
function record({slug,id,repo,title}) {
  const name = text(title[1],title[0]);
  const heading = repo ? `<a href="${repo}">${name}</a>` : name;
  const alias = slug === id ? '' : `<span id="${id}" class="alias"></span>`;
  const date = dates[slug] ? `<span class="when">${pair(dates[slug])}</span>` : '';
  const links = repo
    ? `<a href="${repo}">GitHub${icon('external')}</a>${preview(slug)}`
    : `<span class="when">${text('Code not public','代码未公开')}</span>`;
  return `<article id="${slug}" class="project">
  ${alias}
  <div class="note">
    <h3>${heading}${date}</h3>
    <div class="role">${pair(roles[slug] || title[2])}</div>
    <div class="project-links">${links}</div>
  </div>
</article>`;
}
const awards = [
  ['riscv','China College IC Innovation Competition (集创赛), SoC track','全国大学生集成电路创新创业大赛（集创赛）叩持电子 SoC 赛道','Provincial Second Prize','省级二等奖'],
  ['modeling','China Undergraduate Mathematical Contest in Modeling','全国大学生数学建模竞赛','Provincial Second Prize','省级二等奖'],
  ['distillation','Global Campus AI Algorithm Competition, AI in Medicine','全球校园人工智能算法精英大赛 AI + 医学赛道','Merit Award','优胜奖']
];
const scholarships = `<ul class="bullets"><li>${text('CRRC Zhuzhou Locomotive Scholarship','中国中车株机奖学金')}</li><li>${text('Second-Class Undergraduate Scholarship, Tongji University','同济大学本科生二等奖学金')}</li></ul>`;
const prizes=`<ul class="awards">${awards.map(([id,en,zh,a,b])=>`<li><time>2026</time><div><a href="${index[id].repo}">${text(en,zh)}</a><br><strong>${text(a,b)}</strong></div></li>`).join('')}</ul>`;
const citation = `<div class="citation">
    <h3>${paper}</h3>
    <p>${authors}</p><p class="venue">${piers}</p>
</div>`;
const roles = {
  kwt: ['ASIC team lead · Competition design on SMIC 40 nm HVT with VCS and DC · Stream72 redesign on Nangate45','ASIC 设计队长 · 参赛版采用 SMIC 40 nm HVT、VCS 和 DC · 赛后重构的 Stream72 采用 Nangate45'],
  riscv: ['SoC team lead · Six stages on TSMC 65 nm LP with VCS, Verdi, DC and Innovus · Seven-stage redesign on SKY130 HD','SoC 设计队长 · 六级参赛版采用 TSMC 65 nm LP、VCS、Verdi、DC 和 Innovus · 七级重构版采用 SKY130 HD'],
  metasurface: ['MetaGen B2 · Diffusion and RCWA','MetaGen B2 · 扩散模型与电磁仿真'],
  distillation: ['DermTriage · Student network design','DermTriage · 学生网络设计'],
  modeling:['Mathematical Contest in Modeling · Problem B · Provincial Second Prize','全国大学生数学建模竞赛 · B 题 · 省级二等奖']
};
// Keep the same project order and public links as the homepage.
page('/research/',['Projects','项目记录'],`<h1>${text('Projects','项目记录')}</h1>
<section class="group">${projects.map(record).join('\n')}</section>`,'Digital IC design, machine learning, software, mathematical modeling and optical metasurfaces by Haoxuan Zeng, Tongji University.');
page('/publications/',['Publications','学术成果'],`<h1>${text('Publications','学术成果')}</h1>
<section id="abstracts"><h2>${text('Conference Abstracts','会议摘要')}</h2>
${citation}</section>`,'Hao Xuan Zeng and Mei Song Tong. '+paper+'. PIERS 2027, abstract accepted.');
page('/awards/',['Honors and Awards','荣誉与奖项'],`<h1>${text('Honors and Awards','荣誉与奖项')}</h1>
<section><h2>${text('Competition Awards','竞赛获奖')}</h2>${prizes}</section>
<section><h2>${text('Scholarships','奖学金')}</h2>${scholarships}</section>`,'Scholarships and competition awards · Haoxuan Zeng, Tongji University.');
page('/likes/',['Likes','Likes'],`<h1>Likes</h1>
<div id="feed"><p class="empty">${text('No posts yet.','暂无动态。')}</p></div>`,'Likes · Haoxuan Zeng · 曾浩轩');

// Preserve old bookmarks without serving the former project articles.
function redirect(slug, target, label) {
  const folder = path.join(out,'research',slug);
  fs.mkdirSync(folder,{recursive:true});
  const external = target.startsWith('https://');
  const canonical = external ? target : domain+target;
  const language = external ? '' : `const lang = new URLSearchParams(location.search).get('lang');
    if (lang === 'en' || lang === 'zh') dest.searchParams.set('lang',lang);
    `;
  fs.writeFileSync(path.join(folder,'index.html'),`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(label)}</title>
  <link rel="canonical" href="${esc(canonical)}">
  <meta name="robots" content="noindex">
  <script>
    const dest = new URL(${JSON.stringify(target)},location.href);
    ${language}location.replace(dest.href);
  </script>
  <meta http-equiv="refresh" content="0;url=${esc(target)}">
</head>
<body><a href="${esc(target)}">${esc(label)}</a></body>
</html>
`);
}
for (const p of projects) {
  if (p.slug === 'pet') continue; // No legacy article.
  redirect(p.slug,p.repo || '/#'+p.id,p.title[1]);
}
redirect('pressure','/#pressure','PIERS 2027');
