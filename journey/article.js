'use strict';
(()=>{
 const root=document.documentElement;
 const url=new URL(location.href);
 let lang=url.searchParams.get('lang');
 if(!lang)try{lang=localStorage.getItem('academicLang')}catch{}
 let english=lang==='en';
 root.lang=english?'en':'zh-CN';
 document.addEventListener('DOMContentLoaded',()=>{
  const title=document.querySelector('title'),zh=title.textContent;
  const button=document.querySelector('#switch');
  function translate(){
   root.lang=english?'en':'zh-CN';
   document.title=english?title.dataset.en:zh;
   button.lang=english?'zh-CN':'en';
   for(const a of document.querySelectorAll('a')){
    if(a.origin!==location.origin||!a.pathname.endsWith('/')||a.getAttribute('href').startsWith('#'))continue;
    const u=new URL(a.href);u.searchParams.set('lang',english?'en':'zh');a.href=u.href
   }
   for(const img of document.querySelectorAll('.evidence img')){
    img.dataset.zh??=img.alt;
    img.alt=english?img.dataset.en:img.dataset.zh;
    if(img.dataset.english){
     img.dataset.chinese??=img.getAttribute('src');
     const file=english?img.dataset.english:img.dataset.chinese;
     if(img.getAttribute('src')!==file)img.src=file;
    }
   }
   labelMotion();
  }

  const motion=document.querySelector('#pause-gestures');
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function labelMotion(){
   if(motion)motion.textContent=paused?(english?'Play previews':'播放动图'):(english?'Pause previews':'暂停动图');
  }
  if(motion){
   const previews=document.querySelectorAll('.gestures img');
   function update(img){
    if(!img.naturalWidth)return;
    let canvas=img.nextElementSibling;
    if(paused&&canvas.tagName!=='CANVAS'){
     canvas=document.createElement('canvas');
     canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
     canvas.getContext('2d').drawImage(img,0,0);
     img.after(canvas);
    }
    if(!paused&&canvas.tagName==='CANVAS')canvas.remove();
    img.hidden=paused;
   }
   motion.hidden=false;
   motion.onclick=()=>{paused=!paused;labelMotion();previews.forEach(update)};
   for(const img of previews){
    if(img.complete)update(img);
    else img.onload=()=>update(img);
   }
  }
  translate();
  const viewer=document.querySelector('#figure-view');
  const detail=viewer.querySelector('img');
  const frame=viewer.querySelector('.figure-scroll');
  const scale=viewer.querySelector('#figure-scale');
  function zoom(active,x=.5,y=.5){
   frame.classList.toggle('magnified',active);
   scale.setAttribute('aria-pressed',String(active));
   scale.textContent=active?(english?'Fit to window':'适应窗口'):(english?'Zoom in':'放大');
   frame.scrollLeft=active?detail.width*x-frame.clientWidth/2:0;
   frame.scrollTop=active?detail.height*y-frame.clientHeight/2:0;
  }
  for(const button of document.querySelectorAll('.enlarge')){
   button.onclick=()=>{
    const img=button.querySelector('img');
    detail.src=img.currentSrc||img.src;
    detail.alt=img.alt;
    viewer.querySelector('#figure-caption').textContent=button.nextElementSibling.innerText;
    viewer.showModal();
    zoom(false);
   };
  }
  scale.onclick=()=>zoom(!frame.classList.contains('magnified'));
  detail.onclick=e=>{
   const rect=detail.getBoundingClientRect();
   zoom(!frame.classList.contains('magnified'),(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
  };
  viewer.querySelector('#figure-close').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer||e.target===frame)viewer.close()};
  viewer.onclose=()=>detail.removeAttribute('src');
  button.onclick=()=>{
   english=!english;
   const key=english?'en':'zh';
   const u=new URL(location.href);u.searchParams.set('lang',key);history.replaceState(null,'',u);
   try{localStorage.setItem('academicLang',key)}catch{}
   translate()
  };
  for(const cue of document.querySelectorAll('[data-time]')){
   cue.onclick=()=>{
    const player=document.querySelector('#film video');
    player.currentTime=Number(cue.dataset.time);
    player.play().catch(()=>{});
   }
  }
 })
})();
