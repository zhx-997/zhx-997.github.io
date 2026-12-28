'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const byId=Object.fromEntries(projectCatalog.map(p=>[p.id,p]));
const kwt=byId.kwt.repo;
const paths=[
 {name:['电磁波','Waves'],first:['电磁场与电磁波、信号与系统','Electromagnetic Fields and Waves, Signals and Systems'],now:['微波工程与天线设计、高频电子线路','Microwave Engineering and Antenna Design, High-Frequency Electronic Circuits'],next:['射频集成电路设计、光电子学','RF IC Design, Optoelectronics'],link:'#pressure',call:['PIERS 2027 会议论文','PIERS 2027 paper']},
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
let petIndex=Math.max(0,petNames.indexOf(query.get('view')));
function showPet(){
 const media=$('.photo.pet'),img=media.querySelector('img'),buttons=document.querySelectorAll('.views button');
 const alt=[tr('轮椅桌宠待机动作','Desktop pet idle animation'),tr('键盘与鼠标联动','Keyboard and mouse interaction'),tr('桃信聊天窗口，示例对话','MomoTalk window with a sample conversation')][petIndex];
 const file='figures/'+['pet.webp','hands.webp','momotalk.png'][petIndex];
 if(img.getAttribute('src')!==file)img.src=file;
 img.alt=alt;
 media.setAttribute('aria-label',pair(byId.pet.title)+' · GitHub');
 buttons.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===petIndex)));
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('EN','中文');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 const history=[
 ['从机械转入微电子','From mechanical engineering to microelectronics'],
 ['在同济中德学院研究机器人路径规划','Robot motion planning at Tongji’s Sino-German College'],
 ['带队设计 RISC-V 处理器 CPU117','Leading the CPU117 RISC-V team'],
 ['为蜂鸟 E203 设计语音识别加速器','Accelerating keyword spotting on the Hummingbird E203'],
 ['用 AI 设计天线','Antenna design with AI']
 ];
 $('#history').innerHTML=history.map(a=>'<h3>'+pair(a)+'</h3>').join('');
 const media={
  cpu: '<canvas id="cpuImage" role="img" aria-label="'+tr('七级 CPU117 标准单元布局','CPU117 placement')+'"></canvas>',
  kwt: '<canvas id="kwtImage" role="img" aria-label="'+pair(pictures['routing.png'])+'"></canvas>',
  distill: '<img src="figures/distillation.svg" loading="lazy" alt="'+tr('三教师分组蒸馏架构','Grouped distillation architecture')+'">',
  meta: '<img src="figures/pattern.svg" loading="lazy" alt="'+tr('超表面单元结构','Metasurface unit cell')+'">',
  pet: '<img loading="lazy" alt="">',
  model: '<img src="figures/geometry.svg" loading="lazy" alt="'+tr('干扰源交会定位','Localization geometry')+'"><img src="figures/coverage.svg" loading="lazy" alt="'+tr('七站覆盖','Seven-station coverage')+'">'
 };
 $('#work').innerHTML=projectCatalog.map(({id,repo,report,title:titles,facts})=>{
  const title=pair(titles);
  const heading=repo?'<a href="'+repo+'">'+title+'</a>':title;
  const specs=facts.map(f=>'<div><dt>'+tr(f[2],f[0])+'</dt><dd>'+tr(f[3],f[1])+'</dd></div>').join('');
  const picture=repo
   ? '<a href="'+repo+'" aria-label="'+title+' · GitHub" class="photo '+id+'">'+media[id]+'</a>'
   : '<figure class="photo '+id+'">'+media[id]+'</figure>';
  const visual=id==='pet'?'<div class="showcase">'+picture+'<div class="views">'+[tr('轮椅桌宠','Desktop'),tr('键鼠联动','Keyboard'),tr('桃信','MomoTalk')].map((name,n)=>'<button data-view="'+n+'" aria-pressed="'+(n===petIndex)+'">'+name+'</button>').join('')+'</div></div>':picture;
  const links=[];
  if(repo)links.push('<a class="source" href="'+repo+'">GitHub ↗</a>');
  else links.push('<span class="meta">'+tr('代码未公开','Code not public')+'</span>');
  if(report)links.push('<a href="'+repo+report+'">'+(id==='pet'?tr('动作实现','Motion code'):tr('技术文档','Documentation'))+'</a>');
  if(id==='cpu'||id==='kwt')links.push('<button data-stop="'+(id==='kwt'?5:3)+'">'+tr('版图动画','Layout')+'</button>');
  if(id==='kwt')links.push('<button data-pic="routing.png">'+tr('布线原图','Routing')+'</button>');
  if(id==='pet')links.push(
   '<a href="'+repo+'/blob/main/HimariLive/Himari-Hands.mp4">'+tr('键鼠联动','Keyboard demo')+'</a>',
   '<a href="'+repo+'#桃信">'+tr('桃信说明','MomoTalk')+'</a>',
   '<a href="'+repo+'/blob/main/docs/media/Himari-Gestures.mp4">'+tr('演示视频','Watch demo')+'</a>'
  );
  return '<article id="'+id+'" class="feature">'+visual+'<div><h3>'+heading+'</h3><div class="kicker">'+titles[2]+'</div><dl class="spec">'+specs+'</dl><div class="refs">'+links.join('')+'</div></div></article>';
 }).join('');
 showPet();
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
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
   if(petIndex)url.searchParams.set('view',petNames[petIndex]);else url.searchParams.delete('view');
   history.replaceState(history.state,'',url);
  }
 }
 if(b.dataset.pic)viewPic(b.dataset.pic);
 if(b.hasAttribute('data-plan')){modal(tr('同济大学 · 2024 级微电子培养方案','Tongji · Microelectronics curriculum'),$('#degree').innerHTML);if(en)$$('#modalBody [data-en]').forEach(n=>n.textContent=n.dataset.en)}
 if(b.dataset.field)openCourse(+b.dataset.field);
 if(b.dataset.stop){e.preventDefault();gotoStop(+b.dataset.stop)}
 const h=b.getAttribute('href');if(h?.startsWith('#')&&h.length>1){
 const anchor=$(h);if(anchor?.tagName==='DETAILS')anchor.open=true;
 if(h==='#courses'){e.preventDefault();courseList()}if(h==='#journey'){e.preventDefault();gotoStop(0)}
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('show'))$('#menu').click()});
