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
   for(const img of document.querySelectorAll('.evidence img,.motion img')){
    img.dataset.zh??=img.alt;
    img.alt=english?img.dataset.en:img.dataset.zh;
    if(img.dataset.english){
     img.dataset.chinese??=img.getAttribute('src');
     const file=english?img.dataset.english:img.dataset.chinese;
     if(img.getAttribute('src')!==file)img.src=file;
    }
   }
   motions.forEach(m=>m.label());
  }

  const viewer=document.querySelector('#figure-view');
  const detail=viewer.querySelector('img');
  const frame=viewer.querySelector('.figure-scroll');
  const scale=viewer.querySelector('#figure-scale');
  const modalToggle=viewer.querySelector('#figure-motion');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const motions=new Map();
  let enlarged=null;

  // Native animated images have no pause method. Use a still while paused,
  // and stop advancing the WebP sequence until it is visible again.
  function freeze(img,paused){
   let still=img.nextElementSibling;
   if(still?.tagName!=='CANVAS')still=null;
   if(!paused){
    still?.remove();
    img.hidden=false;
    return;
   }
   if(!img.naturalWidth||!img.complete)return;
   if(!still){
    still=document.createElement('canvas');
    still.setAttribute('role','img');
    img.after(still);
   }
   still.setAttribute('aria-label',img.alt);
   still.width=img.naturalWidth;
   still.height=img.naturalHeight;
   still.getContext('2d').drawImage(img,0,0);
   img.hidden=true;
  }
  function bindMotion(group){
   const images=Array.from(group.querySelectorAll('img'));
   const control=group.querySelector('.toggle-motion');
   const list=window.projectLoops?.[group.dataset.loop]||[];
   const image=images[0];
   let paused=reduced.matches,visible=false,index=0,started=0,timer=0;
   let remaining=list[0]?.duration,preload;
   function label(){
    control.textContent=paused?(english?'Play animation':'播放动图'):(english?'Pause animation':'暂停动图');
    if(enlarged===group)modalToggle.textContent=control.textContent;
   }
   function schedule(){
    if(list.length<2)return;
    if(paused||document.hidden||(!visible&&enlarged!==group)||(viewer.open&&enlarged!==group)){
     if(timer){
      clearTimeout(timer);
      remaining=Math.max(0,remaining-(performance.now()-started));
      timer=0;
     }
     return;
    }
    if(timer||!image.complete||!image.naturalWidth)return;
    const next=(index+1)%list.length;
    // Keep only the next compressed image warm, never the whole sequence.
    preload=new Image();
    preload.src=list[next].src;
    started=performance.now();
    timer=setTimeout(()=>{
     timer=0;
     index=next;
     remaining=list[index].duration;
     image.src=preload.src;
     if(enlarged===group)detail.src=image.src;
    },remaining);
   }
   function update(){
    images.forEach(img=>freeze(img,paused));
    if(enlarged===group)freeze(detail,paused);
    label();
    schedule();
   }
   function toggle(){paused=!paused;update()}
   control.hidden=false;
   control.onclick=toggle;
   images.forEach(img=>img.addEventListener('load',update));
   const motion={toggle,label,update,schedule,paused:()=>paused};
   motions.set(group,motion);
   if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{
     visible=entry.isIntersecting;
     schedule();
    });
    observer.observe(group);
   }else visible=true;
   reduced.addEventListener('change',()=>{paused=reduced.matches;update()});
   document.addEventListener('visibilitychange',schedule);
   update();
  }
  document.querySelectorAll('.motion,.gestures').forEach(bindMotion);
  translate();
  detail.onload=()=>freeze(detail,!!motions.get(enlarged)?.paused());
  modalToggle.onclick=()=>motions.get(enlarged)?.toggle();
  function zoom(active,x=.5,y=.5){
   frame.classList.toggle('magnified',active);
   scale.setAttribute('aria-pressed',String(active));
   scale.textContent=active?(english?'Fit to window':'适应窗口'):(english?'Zoom in':'放大');
   frame.scrollLeft=active?frame.scrollWidth*x-frame.clientWidth/2:0;
   frame.scrollTop=active?frame.scrollHeight*y-frame.clientHeight/2:0;
  }
  for(const button of document.querySelectorAll('.enlarge')){
   button.onclick=()=>{
    enlarged=button.closest('.motion');
    const img=button.querySelector('img');
    const caption=button.nextElementSibling;
    detail.src=img.currentSrc||img.src;
    detail.alt=img.alt;
    viewer.querySelector('#figure-caption').textContent=(caption.querySelector('.motion-label')||caption).innerText;
    modalToggle.hidden=!enlarged;
    viewer.showModal();
    motions.forEach(m=>m.update());
    zoom(false);
   };
  }
  scale.onclick=()=>zoom(!frame.classList.contains('magnified'));
  frame.onclick=e=>{
   if(e.target===frame)return;
   const rect=e.target.getBoundingClientRect();
   zoom(!frame.classList.contains('magnified'),(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
  };
  viewer.querySelector('#figure-close').onclick=()=>viewer.close();
  viewer.onclick=e=>{if(e.target===viewer||e.target===frame)viewer.close()};
  viewer.onclose=()=>{
   enlarged=null;
   freeze(detail,false);
   detail.removeAttribute('src');
   motions.forEach(m=>m.schedule());
  };
  button.onclick=()=>{
   english=!english;
   const key=english?'en':'zh';
   const u=new URL(location.href);u.searchParams.set('lang',key);history.replaceState(null,'',u);
   try{localStorage.setItem('academicLang',key)}catch{}
   translate()
  };
 })
})();
