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
function renderProject(p){
 const {id,repo,demo,title,meta,description,result,movie}=p;
 const [date,...more]=pair(meta).split(' · ');
 const url=projectLink(p);
 const links=[href(url,tr('项目简介','Project page'))];
 if(movie)links.push(href(url+'#film',tr('演示动图','Animation')));
 if(demo)links.push(href(demo+'?lang='+tr('zh','en'),tr('演示','Demo')));
 links.push(href(repo,tr('源码','Code')));
 const head='<h3>'+href(url,pair(title))+'</h3>';
 const source={cpu:'cpu-system.gif',kwt:'kwt-array.gif',pet:'hands.webp',model:tr('coverage-motion.svg','coverage-motion-en.svg'),distill:'motion/distill-thumb.webp',meta:'motion/meta-thumb.webp'}[id];
 const icon='<a class="showcase" href="'+url+'" aria-label="'+pair(title)+tr(' · 项目简介',' · Project page')+'"><img class="animation" loading="lazy" alt="" src="/figures/'+source+'"><canvas hidden aria-hidden="true"></canvas></a>';
 const emphasis={kwt:'48.19%',cpu:tr('23 组测试','23 tests'),distill:tr('420 万参数','4.2-million-parameter'),meta:'53.84%',model:tr('17.12 米','17.12 m'),pet:tr('478 个面部关键点','478 facial landmarks')};
 const summary=pair(description)+(result?tr('',' ')+pair(result):'');
 const text=pair(p.abstract).replace(emphasis[id],value=>'<strong>'+value+'</strong>');
 return '<article class="feature" id="'+id+'">'+icon+'<div class="project-copy"><div class="title-row">'+head+'<span class="project-date">'+date+'</span></div><div class="byline" data-date="'+date+'">'+more.map(s=>/优胜奖|二等奖|Merit award|second prize/.test(s)?'<strong class="prize">'+s+'</strong>':'<span>'+s+'</span>').join(' · ')+'</div><p class="project-abstract">'+text+'</p><p class="for-print">'+summary+'</p><div class="refs">'+links.join('')+'</div></div></article>'
}
function fillPage(){
 document.documentElement.lang=en?'en':'zh-CN';
 document.title=tr('Haoxuan Zeng 曾浩轩 · 同济大学','Haoxuan Zeng · Tongji University');
 $$('[data-en]').forEach(n=>{n.dataset.zh??=n.textContent;n.textContent=en?n.dataset.en:n.dataset.zh});
 $('#lang').textContent=tr('English','中文');$('#lang').lang=tr('en','zh-CN');$('#lang').setAttribute('aria-label',tr('Switch to English','切换至中文'));
 $('#intro-cpu').href=projectLink(byId.cpu);
 document.dispatchEvent(new Event('dive-language'));
 $('#work').innerHTML=projectCatalog.filter(p=>p.selected).map(renderProject).join('');
 $('#more-work').innerHTML=projectCatalog.filter(p=>!p.selected).map(renderProject).join('');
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
const oldAnchors={journey:'experience',mechanical:'about',transfer:'about',navigation:'experience',cpu117:'cpu',modeling:'model',distillation:'distill',stream72:'kwt',antenna:'publications',optics:'meta',metal:'kwt',placement:'cpu',layout:'cpu',wiring:'cpu',gate:'cpu',waves:'meta',compute:'cpu',inverter:'about',transistor:'cpu',award:'honors'};
function jump(){
 const key=location.hash.slice(1);
 if(key)document.getElementById(Object.hasOwn(oldAnchors,key)?oldAnchors[key]:key)?.scrollIntoView();
}
addEventListener('hashchange',jump);
if(location.hash)requestAnimationFrame(jump);
const demoProject=byId[query.get('demo')];if(demoProject?.movie)location.replace(projectLink(demoProject)+'#film');
if(location.hash==='#pet'&&query.has('view'))location.replace(projectLink(byId.pet));
