/* The repository films keep their full running order. Load media on demand. */
window.portfolioLoops=(()=>{
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const prefs=new Map();
 let stop=()=>{}, open=()=>{};
 const glyph=path=>'<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="'+path+'"/></svg>';
 const play=glyph('M7 4 20 12 7 20Z'),pause=glyph('M8 4V20M16 4V20');
 const zoom=glyph('M9 4H4V9M15 4H20V9M9 20H4V15M15 20H20V15'),close=glyph('M5 5L19 19M19 5L5 19');
 function markup(id,title,repo,movie,chapters=[]){
  const src='journey/demo/'+id;
  const caption=movie?pair(movie):tr('七站巡测与覆盖范围','Coverage from seven observation points');
  const media=movie?
   '<video width="1280" height="720" muted loop playsinline preload="none" poster="'+src+'.jpg" data-src="'+src+'.mp4" disablepictureinpicture aria-hidden="true"></video>':
   '<object type="image/svg+xml" data="journey/demo/coverage.svg" tabindex="-1" aria-hidden="true"></object>';
  const steps=chapters.map(([at,zh,eng])=>'<button type="button" data-seek="'+at+'">'+tr(zh,eng)+'</button>').join('');
  const range=movie?'<input type="range" min="0" max="1000" step="1" value="0" aria-label="'+tr('动画进度','Animation progress')+'">':'';
  return '<figure class="exhibit demo" data-loop="'+id+'" aria-label="'+title+'">'+
   '<div class="reel"><div class="surface">'+media+'</div>'+
   '<div class="switches"><button type="button" data-toggle></button><button type="button" data-zoom></button></div>'+
   '<figcaption><span>'+caption+'</span>'+range+(steps?'<div class="cuts">'+steps+'</div>':'')+'</figcaption></div></figure>'
 }
 function label(button,svg,name){
  if(button.title===name)return;
  button.innerHTML=svg;button.title=name;button.setAttribute('aria-label',name)
 }
 function mount(){
  stop();
  const controller=new AbortController(),opts={signal:controller.signal};
  let large=null,priorFocus=null;
  const items=[...document.querySelectorAll('[data-loop]')].map(wrap=>{
   const id=wrap.dataset.loop;
   if(!prefs.has(id))prefs.set(id,{playing:!reduced.matches&&!navigator.connection?.saveData,t:0});
   const find=s=>wrap.querySelector(s);
   return {id,wrap,video:find('video'),svg:find('object'),s:prefs.get(id),
    btn:find('[data-toggle]'),zoom:find('[data-zoom]'),bar:find('input'),visible:false}
  });
  const visible=p=>(large?large===p:p.visible)&&!document.hidden&&!document.getElementById('viewer').open;
  function refresh(){
   for(const p of items){
    const {s,wrap,video}=p, running=visible(p)&&s.playing;
    wrap.classList.toggle('frozen',!s.playing);
    label(p.btn,s.playing?pause:play,s.playing?tr('暂停动图','Pause animation'):tr('播放动图','Play animation'));
    label(p.zoom,large===p?close:zoom,large===p?tr('退出放大','Close enlarged view'):tr('放大','Enlarge'));
    if(p.svg){
     const root=p.svg.contentDocument?.documentElement;
     if(root?.pauseAnimations)running?root.unpauseAnimations():root.pauseAnimations();
     continue
    }
    if(!running){video.pause();continue}
    if(!video.hasAttribute('src')){
     video.muted=true;video.src=video.dataset.src;
     if(s.t)video.currentTime=s.t
    }
    if(video.paused&&!p.busy){
     p.busy=true;
     video.play().catch(e=>{
      if(e.name!=='AbortError'&&wrap.isConnected){s.playing=false;refresh()}
     }).finally(()=>{p.busy=false;if(s.playing&&visible(p)&&video.paused&&wrap.isConnected)refresh()})
    }
   }
  }
  function expand(p){
   if(large){
    const old=large;large=null;old.wrap.classList.remove('expanded');
    old.wrap.removeAttribute('role');old.wrap.removeAttribute('aria-modal');
    document.body.classList.remove('watching');priorFocus?.focus({preventScroll:true})
   }else{
    priorFocus=document.activeElement;large=p;
    p.wrap.classList.add('expanded');p.wrap.setAttribute('role','dialog');p.wrap.setAttribute('aria-modal','true');
    document.body.classList.add('watching');p.zoom.focus({preventScroll:true})
   }
   refresh()
  }
  function seek(p,t){
   p.s.t=t;p.s.playing=true;
   if(p.video.hasAttribute('src'))p.video.currentTime=t;
   refresh()
  }
  open=(id,at)=>{
   const p=items.find(item=>item.id===id);
   if(!p)return;
   if(!large)expand(p);
   if(at!=null&&p.video)seek(p,at)
  };
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>{const p=items.find(it=>it.wrap===e.target);if(p)p.visible=e.isIntersecting});
   refresh()
  },{threshold:0.04});
  for(const p of items){
   const {wrap,video,bar}=p;
   observer.observe(wrap);
   p.btn.onclick=()=>{p.s.playing=!p.s.playing;refresh()};
   p.zoom.onclick=()=>expand(p);
   wrap.onclick=e=>{
    const marker=e.target.closest('[data-seek]');
    if(marker){seek(p,+marker.dataset.seek);return}
    if(e.target.closest('.surface')){if(large)p.btn.click();else expand(p)}
    else if(e.target===wrap&&large===p)expand(p)
   };
   if(video){
    const update=()=>{
     if(!video.duration)return;
     const t=video.currentTime;p.s.t=t;bar.value=Math.round(1000*t/video.duration);
     const steps=Array.from(wrap.querySelectorAll('[data-seek]'));
     const now=steps.filter(x=>+x.dataset.seek<=t).pop();
     for(const step of steps)step.setAttribute('aria-pressed',String(step===now))
    };
    video.addEventListener('timeupdate',update,opts);
    video.addEventListener('loadedmetadata',update,opts);
    bar.oninput=()=>{if(video.duration)video.currentTime=(+bar.value/1000)*video.duration};
    video.addEventListener('error',()=>{p.s.playing=false;p.btn.disabled=true;refresh()},opts)
   }else p.svg.addEventListener('load',refresh,opts)
  }
  document.addEventListener('keydown',e=>{
   if(!large)return;
   if(e.key==='Escape')expand(large);
   else if(e.key==='Tab'){
    const list=[...large.wrap.querySelectorAll('button:not([hidden]),input')].filter(b=>b.getClientRects().length);
    const first=list[0],last=list.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
   }
  },opts);
  document.addEventListener('visibilitychange',refresh,opts);
  document.getElementById('viewer').addEventListener('close',refresh,opts);
  reduced.addEventListener('change',()=>{for(const p of items)p.s.playing=!reduced.matches;refresh()},opts);
  refresh();
  stop=()=>{controller.abort();observer.disconnect();
   for(const p of items)p.video?.pause();
   if(large)document.body.classList.remove('watching')
  }
 }
 return {markup,mount,open:(id,t)=>open(id,t)}
})();
