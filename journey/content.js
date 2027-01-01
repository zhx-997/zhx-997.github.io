'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const query=new URLSearchParams(location.search);let stored='';try{stored=localStorage.getItem('academicLang')}catch{}
let en=location.hash==='#en'||(query.get('lang')||stored||'zh')==='en';
const tr=(a,b)=>en?b:a, pair=a=>a[en?1:0];
const byId=Object.fromEntries(projectCatalog.map(p=>[p.id,p]));

const href=(link,text)=>'<a href="'+link+'">'+text+'</a>';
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
 const run=motion&&!document.hidden&&!document.querySelector('dialog[open]');
 document.dispatchEvent(new CustomEvent('research-motion',{detail:{motion,en,visible:!document.hidden&&!document.querySelector('dialog[open]')}}));
 const toggle=$('#motion');
 toggle.hidden=!observer;
 toggle.textContent=motion?tr('暂停动图','Pause previews'):tr('播放动图','Play previews');
 for(const img of $$('.showcase img.animation')){
  const playing=run&&(!observer||inView.has(img.parentElement));
  if(!img.complete||!img.naturalWidth)continue;
  const still=img.nextElementSibling;
  if(!playing&&still.hidden){
   still.width=img.naturalWidth;still.height=img.naturalHeight;
   still.getContext('2d').drawImage(img,0,0);
  }
  img.hidden=!playing;still.hidden=playing;
 }

}
function bindPreviews(){
 observer?.disconnect();inView.clear();
 for(const img of $$('.showcase img.animation')){
  observer?.observe(img.parentElement);
  img.onload=syncPreviews;
 }

 syncPreviews()
}
$('#motion').onclick=()=>{motion=!motion;try{sessionStorage.setItem('previewsPaused',motion?'no':'yes')}catch{}syncPreviews()};
document.addEventListener('visibilitychange',syncPreviews);

window.addEventListener('pageshow',syncPreviews);
motionPreference.addEventListener?.('change',()=>{motion=allowMotion();syncPreviews()});
// Each project pairs an artifact with a view of how it works.
function visuals(id,url){
 if(id==='sensor')return '<div data-pressure-sweep></div>';
 const choices={
   kwt:[[tr('kwt-map.svg','kwt-map-en.svg'),'加速器布线图','Accelerator routing',1,'#routing'],['kwt-array.gif','4 × 16 乘加阵列','4 × 16 MAC array',1,'#play']],
   cpu:[[tr('cpu-flow.svg','cpu-flow-en.svg'),'六级参赛版 · 从 RTL 到时序检查','Six-stage competition core · RTL to timing checks',1,'#eda'],['cpu-system.gif','同一条加载指令的两条路径','A load through both pipelines',1,'#instruction']],
   distill:[
     ['motion/distill-thumb.webp','皮肤镜取像仿真','Simulated dermoscopy',1,'#film'],
     [tr('derm-teachers.svg','derm-teachers-en.svg'),'三教师分组蒸馏','Three-teacher distillation',1,'#workings'],
     [tr('derm-student.svg','derm-student-en.svg'),'学生网络独立推理','Student-only inference',1,'#derm-inference']
   ],
   meta:[
     [tr('meta-pattern.svg','meta-pattern-en.svg'),'38 号锚点 · 两步去噪与二值化','Anchor 38 · Denoising and thresholding',1,'#structure'],
     ['meta-relief.webp','二氧化硅结构 · 高度与周期阵列','Silica relief · Height and periodic tiling',1,'#relief'],
     ['motion/meta-thumb.webp','800 nm 分光仿真','Diffraction at 800 nm',1,'#film'],
     ['meta-system.gif','多锚点截断扩散架构','Multi-anchor truncated diffusion',1,'#architecture']
   ],
   pet:[
     ['himari-roam.webp','桌面漫游与气泡提醒','Roaming and reminders',1,'#desktop'],
     ['himari-advice.svg?v=param18','日鞠 · PIERS 全文投稿提醒','Himari · PIERS paper deadline',1,'#advice'],
     ['momotalk-chat.svg?v=param18','桃信 · 帮我算一下运势','MomoTalk · Tell me my fortune',1,'#momotalk'],
     ['himari-live.webp','直播 · 键鼠联动与面捕（预设动作）','Stream · Input and face tracking (preset)',1,'#live']
   ],
   model:[[tr('geometry.svg','geometry-en.svg'),'探测点的选择','Choosing an observation point'],[tr('coverage-motion.svg','coverage-motion-en.svg'),'七站巡测路线','Seven-station coverage',1]]
 };
 return '<div class="project-visuals">'+choices[id].map(([src,zh,eng,motion,hash])=>{
  const label=tr(zh,eng);
  const underlay=src.startsWith('kwt-map')?'<img class="drawing" src="/figures/routing.png" loading="lazy" alt="">':'';
  return '<figure><a class="showcase" href="'+url+(hash||'')+'" aria-label="'+label+'">'+underlay+'<img class="'+(motion?'animation':'drawing')+'" src="/figures/'+src+'" loading="lazy" decoding="async" alt="'+label+'">'+(motion?'<canvas hidden aria-hidden="true"></canvas>':'')+'</a><figcaption>'+label+'</figcaption></figure>'
 }).join('')+'</div>'
}
function renderProject(p){
 const {id,repo,demo,title,meta,description,result,movie}=p;
 const [date,...more]=pair(meta).split(' · ');
 const url=projectLink(p),number=String(projectCatalog.indexOf(p)+1).padStart(2,'0');
 const links=[href(url,tr('看它如何工作 →','See how it works →'))];
 const lab={kwt:['explorer','设计空间探索','Design explorer','乘加阵列','MAC array'],distill:['derm-ablation','消融实验','Ablations','教师对照','Compare teachers'],meta:['meta-frozen','八步推理','Eight-step inference','编辑单元','Edit a unit cell']}[id];
 if(lab)links.push(href(url+'#'+lab[0],tr(lab[1],lab[2])),href(url+'#play',tr(lab[3],lab[4])));
 if(id==='cpu')links.push(href(url+'#rv32i',tr('逐拍跟踪 40 条指令','Explore all 40 instructions')),href(url+'#play',tr('分支预测','Branch prediction')));
 if(id==='sensor')links.push(href(url+'#play',tr('压力扫描','Pressure sweep')));
 if(movie)links.push(href(url+'#film',tr('演示动图','Animation')));
 if(demo)links.push(href(demo+'?lang='+tr('zh','en'),tr('交互演示','Demo')));
 if(repo)links.push(href(repo,tr('源码 ↗','Code ↗')));
 const emphasis={kwt:tr('48.19%','48.19%'),cpu:tr('40 条 RV32I 指令','40 RV32I instructions'),distill:tr('420 万参数','4.2-million-parameter'),meta:tr('5.39 倍','5.39×'),model:tr('17.12 米','17.12 m')};
 const summary=pair(description)+(result?tr('',' ')+pair(result):'');
 const copy=pair(p.abstract),text=emphasis[id]?copy.replace(emphasis[id],value=>'<strong>'+value+'</strong>'):copy;
 const credit=more.map(s=>/优胜奖|二等奖|Merit award|second prize/.test(s)?'<strong class="prize">'+s+'</strong>':'<span>'+s+'</span>').join(' · ');
 return '<article class="feature" id="'+id+'"><div class="project-header"><span class="serial" aria-hidden="true">'+number+'</span><div class="title-row"><h3>'+href(url,pair(title))+'</h3><span class="project-date">'+date+'</span></div><div class="byline" data-date="'+date+'">'+credit+'</div></div>'+
   visuals(id,url)+'<div class="project-copy"><p class="project-abstract">'+text+'</p><p class="for-print">'+summary+'</p><div class="refs">'+links.join('')+'</div></div></article>'
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('English','中文');$('#lang').lang=tr('en','zh-CN');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 $('#sensor-title').href=projectLink(byId.sensor);
 $('#intro-cpu').href=projectLink(byId.cpu);
 document.dispatchEvent(new Event('dive-language'));
 $('#work').innerHTML=projectCatalog.filter(p=>p.selected).map(renderProject).join('');
 $('#more-work').innerHTML=projectCatalog.filter(p=>!p.selected).map(renderProject).join('');
 document.dispatchEvent(new Event('sensor-refresh'));
 bindPreviews();
 const honors=[['2026',tr('全国大学生集成电路创新创业大赛 · 叩持电子 SoC 赛道','China College IC Innovation Competition · SoC'),tr('省级二等奖','Provincial second prize')],['2026',tr('全球校园人工智能算法精英大赛 · AI + 医学','Global Campus AI Algorithm Competition · AI in Medicine'),tr('优胜奖','Merit award')],['2026',tr('全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'),tr('省级二等奖','Provincial second prize')],[tr('奖学金','Scholarships'),tr('中国中车株机奖学金','CRRC Zhuzhou Locomotive Scholarship'),''],['',tr('同济大学本科生二等奖学金','Tongji University Second-Class Undergraduate Scholarship'),'']];
 $('#awards').innerHTML=honors.map(a=>'<div class="brief"><span class="dates">'+a[0]+'</span><strong>'+a[1]+'</strong><span>'+a[2]+'</span></div>').join('');
}
fillPage();
$('#print-cv').onclick=()=>window.print();
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.tagName==='A'&&b.getAttribute('href')?.startsWith('https://zhx-997.github.io/')){const link=new URL(b.href);link.searchParams.set('lang',en?'en':'zh');b.href=link.href}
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
const oldAnchors={journey:'experience',mechanical:'about',transfer:'about',navigation:'robot',cpu117:'cpu',modeling:'model',distillation:'distill',stream72:'kwt',optics:'meta',metal:'kwt',placement:'cpu',layout:'cpu',wiring:'cpu',gate:'cpu',waves:'meta',compute:'cpu',inverter:'about',transistor:'cpu',award:'honors'};
function jump(){
 const key=location.hash.slice(1);
 if(key)document.getElementById(Object.hasOwn(oldAnchors,key)?oldAnchors[key]:key)?.scrollIntoView();
}
addEventListener('hashchange',jump);
if(location.hash)requestAnimationFrame(jump);
const demoProject=byId[query.get('demo')];if(demoProject?.movie)location.replace(projectLink(demoProject)+'#film');
if(location.hash==='#pet'&&query.has('view'))location.replace(projectLink(byId.pet));
