'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const byId=Object.fromEntries(projectCatalog.map(p=>[p.id,p]));
const kwt=byId.kwt.repo;
const paths=[
 {name:['电磁波','Waves'],first:['电磁场与电磁波、信号与系统','Electromagnetic Fields and Waves, Signals and Systems'],now:['微波工程与天线设计、高频电子线路','Microwave Engineering and Antenna Design, High-Frequency Electronic Circuits'],next:['射频集成电路设计、光电子学','RF IC Design, Optoelectronics'],link:'#meta',call:['光学超表面','Optical metasurfaces']},
 {name:['数字电路','Digital'],first:['数字电子技术、数据结构','Digital Electronics, Data Structures'],now:['数字电子系统的设计自动化、集成电路测试与验证方法学、人工智能理论与实践','Digital Design Automation, IC Testing and Verification, AI Theory and Practice'],next:['数字集成电路分析与设计、集成系统芯片设计原理、嵌入式系统、嵌入式系统课程设计','Digital IC Design, System-on-Chip Design, Embedded Systems and Design Lab'],link:'#cpu',call:['CPU117 与 Stream72','CPU117 and Stream72']},
 {name:['半导体器件','Devices'],first:['大学物理、电路理论','University Physics, Circuit Theory'],now:['半导体物理、集成电路工艺技术与版图设计实践','Semiconductor Physics, IC Process and Layout Lab'],next:['半导体器件原理','Semiconductor Devices'],link:'#kwt',call:['从电路看整机布线','Inspect the routed design']},
 {name:['模拟电路','Analog'],first:['电路理论、模拟电子技术','Circuit Theory, Analog Electronics'],now:['模拟集成电路分析与设计、网络综合原理','Analog IC Analysis and Design, Network Synthesis'],next:['集成电路信号完整性分析','Signal Integrity in ICs'],link:'#courses',call:['查看培养方案','Curriculum overview']}
];
function subjects(p){
 return '<div class="subject">'+['first','now','next'].map((k,n)=>'<div class="courseLine"><span class="meta">'+tr(['基础','大三上','大三下计划'][n],['Foundation','Fall 2026','Planned · 2027'][n])+'</span><span>'+pair(p[k])+'</span></div>').join('')+'<div class="refs">'+(p.link==='#courses'?'':'<a href="'+p.link+'">'+pair(p.call)+'</a>')+'<button data-plan>'+tr('同济培养方案','Degree structure')+'</button></div></div>'
}
function modal(title,html){
 $('#modalBody video')?.pause();
 
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#viewer').open)$('#viewer').showModal();$('#viewer').scrollTop=0;
}
$('#viewer').addEventListener('click',e=>{if(e.target.closest('#close,[data-return],a')||e.target===$('#viewer'))$('#viewer').close()});
$('#viewer').addEventListener('close',()=>$('#modalBody').replaceChildren());
function courseList(){
 const plan='<div class="refs"><button data-plan>'+tr('同济大学 · 培养方案','Tongji curriculum')+'</button></div>';
 const rows=[1,0,2,3].map(i=>{
  const p=paths[i];
  return '<section class="course-group"><h3>'+pair(p.name)+'</h3>'+subjects(p).replace(/<button data-plan>[^<]+<\/button>/,'')+'</section>';
 });
 modal(tr('我的课程','Coursework'),rows.join('')+plan)
}
function openCourse(i){let p=paths[i];modal(tr('我的课程 · ','My courses · ')+pair(p.name),subjects(p))}
const pictures={
'routing.png':['E203 与 Stream72 · Nangate45 整机布线图，KLayout 导出','E203 and Stream72 · Nangate45 routing, exported from KLayout'],
'interconnect.png':['加速器西侧 g_rdata[0] 引脚，M2 至 M5 金属层与过孔 · 14 × 8 µm','West-side g_rdata[0] pin · M2–M5 metal and vias · 14 × 8 µm']
};
function viewPic(pic){modal(pair(pictures[pic]),'<a href="figures/'+pic+'" target="_blank" rel="noopener"><img src="figures/'+pic+'" alt="'+pair(pictures[pic])+'"></a><a class="textlink" href="figures/'+pic+'" target="_blank" rel="noopener">'+tr('打开原图 ↗','Full resolution ↗')+'</a>'+(pic==='routing.png'||pic==='interconnect.png'?'<div class="refs"><button data-pic="routing.png">'+tr('整机布线','System layout')+'</button><button data-pic="interconnect.png">'+tr('引脚局部','Pin detail')+'</button><a href="'+kwt+'/blob/main/physical/stream72/README.md">'+tr('物理设计记录','Design notes')+'</a></div>':''))}
const caption={
 kwt:['Stream72 存储宏布局规划','Stream72 memory floorplan'],
 cpu:['CPU117 七级版本的标准单元放置','Standard-cell placement in the seven-stage CPU117'],
 distill:['R1 至 R6 为参照图。圆点为三个教师网络的平均归一化相似度，菱形为共享目标。每格 0.1。','For each reference image, circles show mean normalized similarity for each teacher over 12 images. Diamonds show their shared target. Grid spacing is 0.1.'],
 meta:['MetaGen B2 的二值单元图案','A binary unit cell from MetaGen B2']
};
const href=(link,text)=>'<a href="'+link+'">'+text+'</a>';
const button=(attr,id,text)=>'<button type="button" data-'+attr+'="'+id+'">'+text+'</button>';
function watch(id){
 const p=byId[id];
 if(!p?.movie)return;
 const cuts=(p.chapters||[]).map(([at,cn,eng])=>button('seek',at,tr(cn,eng))).join('');
 modal(pair(p.title),'<video playsinline controls muted preload="metadata" poster="journey/demo/'+id+'.jpg" src="journey/demo/'+id+'.mp4"></video>'+
  (cuts?'<div class="refs">'+cuts+'</div>':''));
 $('#modalBody video').play().catch(()=>{})
}
function info(id){
 const {title,repo,report,facts,proof,description}=byId[id];
 const rows=facts.map(f=>'<div><dt>'+tr(f[2],f[0])+'</dt><dd>'+tr(f[3],f[1])+'</dd></div>').join('');
 const links=[];
 if(proof)links.push(href(repo+proof[2],pair(proof)));
 if(report&&report!==proof?.[2])links.push(href(repo+report,tr('技术文档','Documentation')));
 if(id==='cpu')links.push(href('figures/seven-load-branch.svg',tr('仿真波形','Waveform')));
 if(id==='kwt')links.push(button('pic','routing.png',tr('整机布线图','Routing')),button('pic','interconnect.png',tr('引脚局部','Pin detail')));
 if(id==='distill')links.push(href('figures/distillation'+tr('','-en')+'.svg',tr('训练流程图','Training diagram')));
 if(id==='model')links.push(href('figures/geometry'+tr('','-en')+'.svg',tr('定位几何图','Search geometry')));
 if(id==='pet')links.push(href(repo+'/blob/main/HimariLive/Himari-Hands.mp4',tr('键鼠联动','Keyboard demo')),href(repo+'#桃信',tr('桃信说明','MomoTalk')),href(repo+'/blob/main/docs/media/Himari-Gestures.mp4',tr('演示视频','Gestures')));
 modal(pair(title),(caption[id]?'<figure class="document-figure"><img src="figures/'+id+'-print.svg" alt=""><figcaption>'+pair(caption[id])+'</figcaption></figure>':'<p>'+pair(description)+'</p>')+'<dl class="spec">'+rows+'</dl><div class="refs">'+links.join('')+'</div>');
}
function renderProject({id,repo,demo,report,title,meta,description,result,proof,movie,selected}){
 const [date,...more]=pair(meta).split(' · ');
 const links=[href(repo,tr('源码','Code'))];
 if(movie)links.push(button('watch',id,tr('演示','Demo')));
 if(demo)links.push(href(demo+'?lang='+tr('zh','en'),tr('演示','Demo')));
 if(id==='meta')links.push(href(repo+report,tr('架构','Architecture')),href(repo+proof[2],pair(proof)));
 links.push(button('info',id,tr('技术细节','Details')));
 const head='<h3>'+href(repo,pair(title))+'</h3>';
 if(!selected)return '<article class="minor" id="'+id+'">'+head+'<div class="refs">'+links.join('')+'</div></article>';
 const icon='<button class="showcase" type="button" data-info="'+id+'" aria-label="'+pair(caption[id])+'"><img src="figures/'+id+'-print.svg" alt="" width="160" height="160"></button>';
 const emphasis={kwt:'48.19%',cpu:tr('23 组测试','23 tests'),distill:tr('420 万参数','4.2-million-parameter'),meta:'64 × 64'};
 const summary=pair(description)+(result?tr('',' ')+pair(result):'');
 const text=summary.replace(emphasis[id],value=>'<strong>'+value+'</strong>');
 return '<article class="feature" id="'+id+'">'+icon+'<div class="project-copy"><div class="title-row">'+head+'<span class="project-date">'+date+'</span></div><div class="byline">'+more.map(s=>'<span>'+s+'</span>').join(' · ')+'</div><p>'+text+'</p><div class="refs">'+links.join('')+'</div></div></article>'
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('English','中文');$('#lang').lang=tr('en','zh-CN');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 $('#work').innerHTML=projectCatalog.filter(p=>p.selected).map(renderProject).join('');
 $('#more-work').innerHTML=projectCatalog.filter(p=>!p.selected).map(renderProject).join('');
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#print-cv').onclick=()=>window.print();
$('#view-wiring').onclick=()=>{
 const note=tr('这张图取自 CPU117 七级处理器的布线版图，展示反相器 _6091_ 周围 50 × 50 µm 的区域。金属层从 M1 到 M5 依次展开，层间距已放大。','A 50 × 50 µm region around inverter _6091_ in the final layout of the seven-stage CPU117. The five metal layers are separated vertically for clarity.');
 modal(tr('CPU117 · 五层金属互连','CPU117 · Five metal layers'),'<figure class="plate-zoom"><a href="figures/cpu117-wiring.svg" target="_blank" rel="noopener"><img src="figures/cpu117-wiring.svg" alt="CPU117 · M1–M5"></a><figcaption>'+note+'</figcaption></figure><div class="refs">'+
  href('#cpu',tr('项目介绍','Project'))+href(byId.cpu.repo+'/tree/main/seven',tr('七级版本源码','Seven-stage source'))+href('figures/cpu117-wiring.svg',tr('查看矢量图','Open vector drawing'))+'</div>')
};

document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
 if(b.dataset.info)info(b.dataset.info);
 if(b.dataset.watch)watch(b.dataset.watch);
 if(b.dataset.seek!==undefined){const v=$('#modalBody video');v.currentTime=+b.dataset.seek;v.play().catch(()=>{})}
 if(b.dataset.pic)viewPic(b.dataset.pic);
 if(b.hasAttribute('data-plan')){modal(tr('同济大学 · 2024 级微电子培养方案','Tongji · Microelectronics curriculum'),$('#degree').innerHTML);if(en)$$('#modalBody [data-en]').forEach(n=>n.textContent=n.dataset.en)}
 if(b.dataset.field)openCourse(+b.dataset.field);
 if(b.getAttribute('href')==='#courses'){e.preventDefault();courseList()}
});
$('#lang').onclick=()=>{
 const at=$$('.feature,.chapter,.minor').filter(n=>n.getBoundingClientRect().top<98).pop();
 const dy=at?.getBoundingClientRect().top;
 en=!en;
 try{
  localStorage.setItem('academicLang',en?'en':'zh');
  const u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');
  if(u.hash==='#en')u.hash='';history.replaceState(null,'',u)
 }catch{}
 fillPage();
 if(at){const next=document.getElementById(at.id);if(next)scrollBy(0,next.getBoundingClientRect().top-dy)}
};
const oldAnchors={journey:'experience',mechanical:'about',transfer:'about',navigation:'experience',cpu117:'cpu',modeling:'model',distillation:'distill',stream72:'kwt',antenna:'experience',optics:'meta',metal:'kwt',placement:'cpu',layout:'cpu',wiring:'cpu',gate:'cpu',waves:'meta',compute:'cpu',inverter:'about',transistor:'cpu',award:'honors'};
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 if(key)document.getElementById(Object.hasOwn(oldAnchors,key)?oldAnchors[key]:key)?.scrollIntoView();
}
addEventListener('hashchange',jump);
if(location.hash)requestAnimationFrame(jump);
if(query.has('demo'))watch(query.get('demo'));
if(location.hash==='#pet'&&query.has('view'))info('pet');
