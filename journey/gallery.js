/* Small, silent loops. Keep the page still outside the viewport and when
   reduced motion is requested. Native video decodes the two dense chip shots. */
window.portfolioLoops=(()=>{
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const shots={cpu:'cpu117',kwt:'stream72'};
 const prefs=new Map();
 let stop=()=>{};
 const glyph=path=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="'+path+'"/></svg>';
 const play=glyph('M7 4 20 12 7 20Z'),pause=glyph('M8 4V20M16 4V20');
 const zoom=glyph('M9 4H4V9M15 4H20V9M9 20H4V15M15 20H20V15'),close=glyph('M5 5L19 19M19 5L5 19');
 function markup(id,title,repo){
  const file=shots[id],src='journey/'+file;
  const image=file?'<video width="900" height="720" loop muted playsinline preload="none" poster="'+src+'.webp" data-src="'+src+'.mp4" disablepictureinpicture aria-hidden="true"></video>':
   '<canvas width="1000" height="800" aria-hidden="true"></canvas>';
  const media=repo?'<a href="'+repo+'" aria-label="'+title+' · GitHub">'+image+'</a>':'<div role="img" aria-label="'+title+'">'+image+'</div>';
  return '<figure class="exhibit" data-loop="'+id+'" aria-label="'+title+'">'+media+
   '<div class="switches"><button type="button" data-toggle></button><button type="button" data-zoom></button></div></figure>'
 }
 function label(button,svg,name){
  if(button.title===name)return;
  button.innerHTML=svg;button.title=name;button.setAttribute('aria-label',name)
 }
 function mount(){
  stop();
  const controller=new AbortController(),opts={signal:controller.signal};
  let raf=0,large=null;
  const items=[...document.querySelectorAll('[data-loop]')].map(wrap=>{
   const id=wrap.dataset.loop,video=wrap.querySelector('video'),canvas=wrap.querySelector('canvas');
   if(!prefs.has(id))prefs.set(id,{playing:!reduced.matches,t:0});
   return {wrap,id,video,canvas,ctx:canvas?.getContext('2d',{alpha:false}),s:prefs.get(id),
    btn:wrap.querySelector('[data-toggle]'),zoom:wrap.querySelector('[data-zoom]'),visible:false,ready:false,last:0}
  });
  const visible=p=>(large?large===p:p.visible)&&!document.hidden&&!document.getElementById('viewer').open;
  function paint(ms){
   raf=0;
   for(const p of items){
    if(!visible(p)||!p.canvas||!p.s.playing){p.last=0;continue}
    if(!p.last||ms-p.last>=30){
     if(p.last)p.s.t=(p.s.t+Math.min(ms-p.last,110))%8000;
     p.last=ms;
     window.paintSpecimen(p.id,p.ctx,p.canvas.width,p.canvas.height,p.s.t/8000)
    }
    if(!raf)raf=requestAnimationFrame(paint)
   }
  }
  function refresh(){
   for(const p of items){
    const {s,wrap,video,canvas}=p;
    const running=visible(p)&&s.playing;
    wrap.classList.toggle('frozen',!s.playing);
    label(p.btn,s.playing?pause:play,s.playing?tr('暂停动图','Pause animation'):tr('播放动图','Play animation'));
    label(p.zoom,large===p?close:zoom,large===p?tr('退出放大','Close enlarged view'):tr('放大','Enlarge'));
    if(video){
     if(!running){video.pause();continue}
     if(!video.hasAttribute('src')){video.muted=true;video.src=video.dataset.src}
     if(video.paused&&!p.busy){
      p.busy=true;
      video.play().catch(e=>{
       if(e.name!=='AbortError'&&wrap.isConnected){s.playing=false;refresh()}
      }).finally(()=>{p.busy=false;if(s.playing&&visible(p)&&video.paused&&wrap.isConnected)refresh()})
     }
    }else if(visible(p)){
     if(!p.ready||!s.playing){
      window.paintSpecimen(p.id,p.ctx,canvas.width,canvas.height,s.t/8000);p.ready=true
     }
     if(running&&!raf)raf=requestAnimationFrame(paint)
    }
   }
  }
  function expand(p){
   if(large){
    const old=large;large=null;old.wrap.classList.remove('expanded');
    document.body.classList.remove('watching');old.zoom.focus({preventScroll:true})
   }else{
    large=p;p.wrap.classList.add('expanded');document.body.classList.add('watching')
   }
   refresh()
  }
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>{const p=items.find(it=>it.wrap===e.target);if(p){p.visible=e.isIntersecting;p.last=0}});
   refresh()
  },{rootMargin:'64px 0px'});
  for(const p of items){
   observer.observe(p.wrap);
   p.btn.onclick=()=>{p.s.playing=!p.s.playing;p.last=0;refresh()};
   p.zoom.onclick=()=>expand(p);
   p.wrap.onclick=e=>{if(e.target===p.wrap&&large===p)expand(p)};
   if(p.video)p.video.addEventListener('error',()=>{p.s.playing=false;p.btn.hidden=true;refresh()},opts)
  }
  document.addEventListener('keydown',e=>{
   if(!large)return;
   if(e.key==='Escape')expand(large);
   else if(e.key==='Tab'){
    const list=[...large.wrap.querySelectorAll('button:not([hidden]),a')];
    const first=list[0],last=list.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   }
  },opts);
  document.addEventListener('visibilitychange',refresh,opts);
  document.getElementById('viewer').addEventListener('close',refresh,opts);
  reduced.addEventListener('change',()=>{for(const p of items)p.s.playing=!reduced.matches;refresh()},opts);
  refresh();
  stop=()=>{controller.abort();observer.disconnect();cancelAnimationFrame(raf);
   for(const p of items)p.video?.pause();
   if(large)document.body.classList.remove('watching')
  }
 }
 return {markup,mount}
})();