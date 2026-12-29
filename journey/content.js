'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const byId=Object.fromEntries(projectCatalog.map(p=>[p.id,p]));

const paths=[
 {name:['电磁波','Waves'],first:['电磁场与电磁波、信号与系统','Electromagnetic Fields and Waves, Signals and Systems'],now:['微波工程与天线设计、高频电子线路','Microwave Engineering and Antenna Design, High-Frequency Electronic Circuits'],next:['射频集成电路设计、光电子学','RF IC Design, Optoelectronics'],link:'#meta',call:['光学超表面','Optical metasurfaces']},
 {name:['数字电路','Digital'],first:['数字电子技术、数据结构','Digital Electronics, Data Structures'],now:['数字电子系统的设计自动化、集成电路测试与验证方法学、人工智能理论与实践','Digital Design Automation, IC Testing and Verification, AI Theory and Practice'],next:['数字集成电路分析与设计、集成系统芯片设计原理、嵌入式系统、嵌入式系统课程设计','Digital IC Design, System-on-Chip Design, Embedded Systems and Design Lab'],link:'#cpu',call:['CPU117 与 Stream72','CPU117 and Stream72']},
 {name:['半导体器件','Devices'],first:['大学物理、电路理论','University Physics, Circuit Theory'],now:['半导体物理、集成电路工艺技术与版图设计实践','Semiconductor Physics, IC Process and Layout Lab'],next:['半导体器件原理','Semiconductor Devices'],link:'#kwt',call:['从电路看整机布线','Inspect the routed design']},
 {name:['模拟电路','Analog'],first:['电路理论、模拟电子技术','Circuit Theory, Analog Electronics'],now:['模拟集成电路分析与设计、网络综合原理','Analog IC Analysis and Design, Network Synthesis'],next:['集成电路信号完整性分析','Signal Integrity in ICs'],link:'#courses',call:['查看培养方案','Curriculum overview']}
];
function subjects(p){
 return '<div class="subject">'+['first','now','next'].map((k,n)=>'<div class="courseLine"><span class="meta">'+tr(['基础','2026 年秋','2027 年春计划'][n],['Foundation','Fall 2026','Planned · Spring 2027'][n])+'</span><span>'+pair(p[k])+'</span></div>').join('')+'<div class="refs">'+(p.link==='#courses'?'':'<a href="'+p.link+'">'+pair(p.call)+'</a>')+'<button data-plan>'+tr('同济培养方案','Degree structure')+'</button></div></div>'
}
function modal(title,html){
 $('#modalBody video')?.pause();
 
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#viewer').open)$('#viewer').showModal();$('#viewer').scrollTop=0;syncPreviews();
}
$('#viewer').addEventListener('click',e=>{if(e.target.closest('#close,[data-return],a')||e.target===$('#viewer'))$('#viewer').close()});
$('#viewer').addEventListener('close',()=>{$('#modalBody').replaceChildren();syncPreviews()});
function courseList(){
 const plan='<div class="refs"><button data-plan>'+tr('同济大学 · 培养方案','Tongji curriculum')+'</button></div>';
 const rows=[1,0,2,3].map(i=>{
  const p=paths[i];
  return '<section class="course-group"><h3>'+pair(p.name)+'</h3>'+subjects(p).replace(/<button data-plan>[^<]+<\/button>/,'')+'</section>';
 });
 modal(tr('我的课程','Coursework'),rows.join('')+plan)
}
function openCourse(i){let p=paths[i];modal(tr('我的课程 · ','My courses · ')+pair(p.name),subjects(p))}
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
const projectLink=p=>'/research/'+p.slug+'/?lang='+tr('zh','en');
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const allowMotion=()=>{
 try{if(sessionStorage.getItem('previewsPaused')==='yes')return false}catch{}
 return !motionPreference.matches&&!navigator.connection?.saveData
};
let motion=allowMotion();
let inView=new Set();
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const entry of entries) {
  if(entry.isIntersecting&&entry.intersectionRatio>=.18&&entry.target.isConnected)inView.add(entry.target);
  else inView.delete(entry.target)
 }
 syncPreviews();
},{threshold:[0,.18]}):null;
function syncPreviews(){
 const run=motion&&!document.hidden&&!$('#viewer').open;
 const toggle=$('#motion');
 toggle.hidden=!observer;
 toggle.textContent=motion?tr('暂停动图','Pause previews'):tr('播放动图','Play previews');
 for(const v of $$('#work video')){
  if(!run||!inView.has(v)){v.pause();continue}
  if(!v.hasAttribute('src'))v.src=v.dataset.clip;
  if(v.paused){v.muted=true;v.play().catch(()=>{})}
 }
}
function bindPreviews(){
 observer?.disconnect();inView.clear();
 for(const v of $$('#work video')){
  observer?.observe(v);
  v.addEventListener('error',()=>{v.hidden=true;v.previousElementSibling.hidden=false},{once:true});
 }
 syncPreviews()
}
$('#motion').onclick=()=>{motion=!motion;try{sessionStorage.setItem('previewsPaused',motion?'no':'yes')}catch{}syncPreviews()};
document.addEventListener('visibilitychange',syncPreviews);
window.addEventListener('pageshow',syncPreviews);
motionPreference.addEventListener?.('change',()=>{motion=allowMotion();syncPreviews()});
function renderProject(p){
 const {id,repo,demo,title,meta,description,result,movie,selected}=p;
 const [date,...more]=pair(meta).split(' · ');
 const url=projectLink(p);
 const links=[href(url,tr('项目简介','Project page'))];
 if(movie)links.push(button('watch',id,tr('完整演示','Full demo')));
 if(demo)links.push(href(demo+'?lang='+tr('zh','en'),tr('演示','Demo')));
 links.push(href(repo,tr('源码','Code')));
 const head='<h3>'+href(url,pair(title))+'</h3>';
 if(!selected)return '<article class="minor" id="'+id+'">'+head+'<div class="refs">'+links.join('')+'</div></article>';
 const clip='journey/preview/'+id;
 const icon='<a class="showcase" href="'+url+'" aria-label="'+pair(title)+tr(' · 项目简介',' · Project page')+'">'+
  '<img hidden alt="" width="544" height="306" src="'+clip+'.jpg" loading="lazy">'+
  '<video aria-hidden="true" width="544" height="306" muted loop playsinline preload="none" poster="'+clip+'.jpg" data-clip="'+clip+'.mp4"></video></a>';
 const emphasis={kwt:'48.19%',cpu:tr('23 组测试','23 tests'),distill:tr('420 万参数','4.2-million-parameter'),meta:'64 × 64'};
 const summary=pair(description)+(result?tr('',' ')+pair(result):'');
 const text=summary.replace(emphasis[id],value=>'<strong>'+value+'</strong>');
 return '<article class="feature" id="'+id+'">'+icon+'<div class="project-copy"><div class="title-row">'+head+'<span class="project-date">'+date+'</span></div><div class="byline" data-date="'+date+'">'+more.map(s=>'<span>'+s+'</span>').join(' · ')+'</div><p>'+text+'</p><div class="refs">'+links.join('')+'</div></div></article>'
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('English','中文');$('#lang').lang=tr('en','zh-CN');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 $('#intro-cpu').href=projectLink(byId.cpu);
 $('#work').innerHTML=projectCatalog.filter(p=>p.selected).map(renderProject).join('');
 bindPreviews();
 $('#more-work').innerHTML=projectCatalog.filter(p=>!p.selected).map(renderProject).join('');
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#print-cv').onclick=()=>window.print();
$('#view-wiring').onclick=()=>{
 const note=tr('这张图取自 CPU117 七级处理器的布线版图，展示反相器 _6091_ 周围 50 × 50 µm 的区域。金属层从 M1 到 M5 依次展开，层间距已放大。','A 50 × 50 µm region around inverter _6091_ in the final layout of the seven-stage CPU117. The five metal layers are separated vertically for clarity.');
 modal(tr('CPU117 · 五层金属互连','CPU117 · Five metal layers'),'<figure class="plate-zoom"><a href="figures/cpu117-wiring.svg" target="_blank" rel="noopener"><img src="figures/cpu117-wiring.svg" alt="CPU117 · M1–M5"></a><figcaption>'+note+'</figcaption></figure><div class="refs">'+
  href(projectLink(byId.cpu),tr('项目介绍','Project'))+href(byId.cpu.repo+'/tree/main/seven',tr('七级版本源码','Seven-stage source'))+href('figures/cpu117-wiring.svg',tr('查看矢量图','Open vector drawing'))+'</div>')
};

document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
 if(b.dataset.watch)watch(b.dataset.watch);
 if(b.dataset.seek!==undefined){const v=$('#modalBody video');v.currentTime=+b.dataset.seek;v.play().catch(()=>{})}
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
const oldAnchors={journey:'experience',mechanical:'about',transfer:'about',navigation:'experience',cpu117:'cpu',modeling:'model',distillation:'distill',stream72:'kwt',antenna:'publications',optics:'meta',metal:'kwt',placement:'cpu',layout:'cpu',wiring:'cpu',gate:'cpu',waves:'meta',compute:'cpu',inverter:'about',transistor:'cpu',award:'honors'};
function jump(){
 const key=location.hash.slice(1);
 if(key==='courses')return courseList();
 if(key)document.getElementById(Object.hasOwn(oldAnchors,key)?oldAnchors[key]:key)?.scrollIntoView();
}
addEventListener('hashchange',jump);
if(location.hash)requestAnimationFrame(jump);
if(query.has('demo'))watch(query.get('demo'));
if(location.hash==='#pet'&&query.has('view'))location.replace(projectLink(byId.pet));
