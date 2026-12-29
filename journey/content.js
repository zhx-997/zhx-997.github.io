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
 $('#modalTitle').textContent=title;$('#modalBody').innerHTML=html;if(!$('#viewer').open)$('#viewer').showModal();$('#viewer').scrollTop=0;
}
$('#viewer').addEventListener('click',e=>{if(e.target.closest('#close,[data-return],a')||e.target===$('#viewer'))$('#viewer').close()});
$('#viewer').addEventListener('close',()=>document.documentElement.style.overflow='');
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
const petNames=['desktop','hands','momotalk'];
let petIndex=petNames.includes(query.get('view'))?petNames.indexOf(query.get('view')):0;
function showPet(){
 const media=$('.photo.pet'),img=media.querySelector('img');
 const chat=petIndex===2;
 media.hidden=chat;
 $('[data-film="pet"]').hidden=!chat;
 if(!chat){
   img.src='figures/'+(petIndex?'hands.webp':'pet.webp');
   img.alt=petIndex?tr('键盘与鼠标联动','Keyboard and mouse interaction'):tr('桌宠待机动作','Desktop pet idle animation')
 }
 $$('.views button').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.view===petIndex)));
 window.filmPlayer.refresh()
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('EN','中文');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 const expanded=new Set($$('.feature details[open]').map(el=>el.closest('article').id));
 function renderProject({id,repo,demo,report,title:titles,meta,description,result,proof,facts,movie,chapters}){
  const title=pair(titles);
  const heading=repo?'<a href="'+repo+'">'+title+'</a>':title;
  const specs=facts.map(f=>'<div><dt>'+tr(f[2],f[0])+'</dt><dd>'+tr(f[3],f[1])+'</dd></div>').join('');
  const film=id==='pet'?window.filmPlayer.markup(id,title,repo):window.portfolioLoops.markup(id,title,repo,movie,chapters);
  const petViews=[tr('桌宠动作','Gestures'),tr('键鼠联动','Keyboard'),tr('桌面与桃信','MomoTalk')];
  const visual='<div class="showcase">'+film+(id==='pet'?
   '<a class="photo pet" href="'+repo+'" hidden><img alt=""></a><div class="views">'+[0,1,2].map((n,i)=>'<button data-view="'+n+'" aria-pressed="'+(n===petIndex)+'">'+petViews[i]+'</button>').join('')+'</div>':'')+'</div>';
  const links=[];
  if(repo)links.push('<a class="source" href="'+repo+'">GitHub ↗</a>');
  if(movie)links.push('<button type="button" data-watch="'+id+'">'+tr('放大演示','View animation')+'</button>');
  if(id==='meta')links.push('<button type="button" data-watch="meta" data-at="53">'+tr('分光仿真','Optical simulation')+'</button>');
  if(demo){
   const url=new URL(demo,location.href);
   url.searchParams.set('lang',en?'en':'zh');
   links.push('<a href="'+url.href+'">'+tr('在线动画演示','Interactive demo')+' ↗</a>');
  }
  if(proof)links.push('<a href="'+repo+proof[2]+'">'+pair(proof)+'</a>');
  if(report&&report!==proof?.[2])links.push('<a href="'+repo+report+'">'+(id==='pet'?tr('动作实现','Motion code'):tr('技术文档','Documentation'))+'</a>');
  if(id==='cpu'||id==='kwt')links.push('<button data-stop="'+(id==='kwt'?5:6)+'">'+tr('版图特写','Layout close-up')+'</button>');
  if(id==='cpu')links.push('<a href="figures/seven-load-branch.svg">'+tr('仿真波形','Waveform')+'</a>');
  if(id==='kwt')links.push('<button data-pic="routing.png">'+tr('布线原图','Routing')+'</button>');
  if(id==='distill')links.push('<a href="figures/distillation'+tr('','-en')+'.svg">'+tr('训练流程图','Training diagram')+'</a>');
  if(id==='model')links.push('<a href="figures/geometry'+tr('','-en')+'.svg">'+tr('定位几何图','Search geometry')+'</a>');
  if(id==='pet')links.push(
   '<a href="'+repo+'/blob/main/HimariLive/Himari-Hands.mp4">'+tr('键鼠联动','Keyboard demo')+'</a>',
   '<a href="'+repo+'#桃信">'+tr('桃信说明','MomoTalk')+'</a>',
   '<a href="'+repo+'/blob/main/docs/media/Himari-Gestures.mp4">'+tr('演示视频','Watch demo')+'</a>'
  );
  const extra='<details'+(expanded.has(id)?' open':'')+'><summary>'+tr('技术细节','Technical details')+'</summary><dl class="spec">'+specs+'</dl></details>';
  const body='<div class="project-copy"><h3>'+heading+'</h3><div class="byline">'+pair(meta)+'</div><p>'+pair(description)+'</p>'+
   (result?'<p class="outcome">'+pair(result)+'</p>':'')+'<div class="refs">'+links.join('')+'</div>'+extra+'</div>';
  return '<article id="'+id+'" class="feature">'+visual+body+'</article>';
 }
 $('#work').innerHTML=projectCatalog.filter(p=>p.selected).map(renderProject).join('');
 $('#more-work').innerHTML=projectCatalog.filter(p=>!p.selected).map(renderProject).join('');
 window.filmPlayer.mount();showPet();window.portfolioLoops.mount();
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#print-cv').onclick=()=>window.print();
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('show'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu')){$('#menu').setAttribute('aria-expanded','false');$('#nav').classList.remove('show')}
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
 if(b.dataset.view!==undefined){
  petIndex=Number(b.dataset.view);
  showPet();
  if(location.hash==='#pet'||query.has('view')){
   const url=new URL(location.href);
   if(petIndex!==0)url.searchParams.set('view',petNames[petIndex]);else url.searchParams.delete('view');
   history.replaceState(history.state,'',url);
  }
 }
 if(b.dataset.watch)window.portfolioLoops.open(b.dataset.watch,b.hasAttribute('data-at')?Number(b.dataset.at):null);
 if(b.dataset.pic)viewPic(b.dataset.pic);
 if(b.hasAttribute('data-plan')){modal(tr('同济大学 · 2024 级微电子培养方案','Tongji · Microelectronics curriculum'),$('#degree').innerHTML);if(en)$$('#modalBody [data-en]').forEach(n=>n.textContent=n.dataset.en)}
 if(b.dataset.field)openCourse(+b.dataset.field);
 if(b.dataset.stop){e.preventDefault();window.gotoStop(+b.dataset.stop)}
 const h=b.getAttribute('href');if(h?.startsWith('#')&&h.length>1){
 const anchor=$(h);if(anchor?.tagName==='DETAILS')anchor.open=true;
 if(h==='#courses'){e.preventDefault();courseList()}if(h==='#journey'){e.preventDefault();window.gotoStop(0,true)}
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show'))$('#menu').click()});
