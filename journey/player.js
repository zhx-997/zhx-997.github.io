'use strict';
// A single frame clock for the six seekable demos. Keep the playhead across language changes.
window.projectFilms=Object.create(null);
window.filmPlayer=(()=>{
 const state=new Map(), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let players=[],observer,frame=0,focused=null;
 const icons={
  play:'<path d="M7 4 20 12 7 20Z" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
  replay:'<path d="M4 11a8 8 0 1 1 2 7M4 5v6h6"/>',
  zoom:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
 };
 const glyph=key=>'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 const label=(button,name)=>{button.title=name;button.setAttribute('aria-label',name)};
 function markup(id,title,repo){
  const def=window.projectFilms[id];
  const canvas='<canvas role="img" width="1200" height="900" aria-label="'+title+'"></canvas>';
  const linked=repo?'<a class="screen" href="'+repo+'" aria-label="'+title+' · GitHub">'+canvas+'</a>':'<div class="screen">'+canvas+'</div>';
  const btn=(action,icon,zh,eng)=>'<button type="button" data-do="'+action+'" aria-label="'+tr(zh,eng)+'" title="'+tr(zh,eng)+'">'+glyph(icon)+'</button>';
  return '<div class="film" data-film="'+id+'" role="group" aria-label="'+title+'">'+linked+
   '<div class="controls">'+btn('play','play','播放','Play')+btn('replay','replay','从头播放','Replay')+
   '<input type="range" aria-label="'+tr('演示进度','Demo position')+'" step="0.01" min="0" max="'+def.duration+'" value="0">'+
   '<output aria-live="off">0:00 / '+clock(def.duration)+'</output>'+btn('zoom','zoom','放大','Enlarge')+'</div></div>'
 }
 function needs(p){return !document.hidden&&p.visible&&!p.wrap.hidden&&(!focused||p===focused)&&!document.getElementById('viewer').open}
 function draw(p){
  const {ctx,def,s,range,out}=p;
  ctx.save();ctx.setTransform(p.canvas.width/800,0,0,p.canvas.height/600,0,0);
  ctx.fillStyle='#101b28';ctx.fillRect(0,0,800,600);
  try{def.draw(ctx,s.t,en)}finally{ctx.restore()}
  range.value=String(s.t);
  const stamp=clock(s.t)+' / '+clock(def.duration);
  if(out.textContent!==stamp){out.textContent=stamp;range.setAttribute('aria-valuetext',stamp)}
  p.dirty=false;
 }
 function pump(ms){
  frame=0;let active=false;
  for(const p of players){
   if(!needs(p)){p.last=0;continue}
   const {s,def}=p;
   if(s.playing&&!p.seeking){
    if(!p.last||ms-p.last>=31){
     if(p.last)s.t=(s.t+Math.min(0.10,(ms-p.last)/1000))%def.duration;
     p.last=ms;p.dirty=true
    }
    active=true
   }else p.last=0;
   if(p.dirty)draw(p)
  }
  if(active)wake()
 }
 function wake(){if(!frame)frame=requestAnimationFrame(pump)}
 function toggle(p,playing){
  p.s.playing=playing;p.last=0;
  p.play.innerHTML=glyph(playing?'pause':'play');
  label(p.play,playing?tr('暂停','Pause'):tr('播放','Play'));wake()
 }
 function maximize(p){
  if(focused){
   const before=focused;focused=null;
   before.wrap.classList.remove('large');document.body.classList.remove('watching');
   before.zoom.innerHTML=glyph('zoom');label(before.zoom,tr('放大','Enlarge'));
   before.canvas.width=1200;before.canvas.height=900;before.dirty=true;
   before.zoom.focus({preventScroll:true});wake();return
  }
  focused=p;p.wrap.classList.add('large');document.body.classList.add('watching');
  p.canvas.width=1600;p.canvas.height=1200;p.visible=p.dirty=true;
  p.zoom.innerHTML=glyph('close');label(p.zoom,tr('退出放大','Exit enlarged view'));wake();
 }
 function mount(){
  observer?.disconnect();players=[];
  observer=new IntersectionObserver(items=>{for(const entry of items){
   const p=players.find(p=>p.wrap===entry.target);if(!p)continue;
   p.visible=entry.isIntersecting;p.last=0;if(p.visible)p.dirty=true
  }wake()},{threshold:0});
  for(const wrap of document.querySelectorAll('[data-film]')){
   const id=wrap.dataset.film,def=window.projectFilms[id],canvas=wrap.querySelector('canvas');
   const get=k=>wrap.querySelector('[data-do="'+k+'"]');
   if(!state.has(id))state.set(id,{t:0,playing:!reduce.matches});
   const p={wrap,canvas,def,ctx:canvas.getContext('2d',{alpha:false}),s:state.get(id),
    range:wrap.querySelector('input'),out:wrap.querySelector('output'),play:get('play'),zoom:get('zoom'),dirty:true,visible:false};
   players.push(p);observer.observe(wrap);
   p.play.onclick=()=>toggle(p,!p.s.playing);
   get('replay').onclick=()=>{p.s.t=0;p.dirty=true;toggle(p,true)};
   p.range.onpointerdown=()=>{p.seeking=true};
   p.range.oninput=()=>{p.s.t=+p.range.value;p.dirty=true;p.last=0;wake()};
   p.range.onchange=p.range.onpointerup=p.range.onpointercancel=p.range.onblur=()=>{p.seeking=false;p.last=0;wake()};
   p.range.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();p.range.value=String(p.s.t+(e.key==='ArrowLeft'?-1:1));p.range.oninput()
   }};
   p.zoom.onclick=()=>maximize(p);
   wrap.onclick=e=>{if(e.target===wrap&&p===focused)maximize(p)};
   toggle(p,p.s.playing)
  }
  wake()
 }
 document.addEventListener('keydown',e=>{
  if(!focused)return;
  if(e.key==='Escape')maximize(focused);
  else if(e.key==='Tab'){
   const tabs=[...focused.wrap.querySelectorAll('a,button,input')];
   if(e.shiftKey&&document.activeElement===tabs[0]){e.preventDefault();tabs.at(-1).focus()}
   else if(!e.shiftKey&&document.activeElement===tabs.at(-1)){e.preventDefault();tabs[0].focus()}
  }
 });
 const refresh=()=>{for(const p of players){p.last=0;p.dirty=true}wake()};
 addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',refresh);
 document.getElementById('viewer').addEventListener('close',refresh);
 reduce.addEventListener?.('change',()=>players.forEach(p=>toggle(p,!reduce.matches)));
 return {markup,mount,refresh}
})();
