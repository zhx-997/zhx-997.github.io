/* Default motion follows the page preference. Each illustration also supports
   tap to pause and frame selection from the keyboard. */
(() => {
  'use strict';
  const figures=document.querySelectorAll('#history [data-lab]');
  // Each view of the resonator advances on one clock. The robot views
  // retain independent playback and reduced-motion positions.
  const clock=(period,steps,phase,still)=>({period,steps,phase,still,paused:true,views:[]});
  const sweep=clock(15120,7,2/7,4/7);
  const clocks={board:sweep,displacement:sweep,compare:clock(11200,50,.45,1),replay:clock(8400,22,.53,14/22)};
  const timelines=[...new Set(Object.values(clocks))];
  const labs=[];
  let frame=0,last=0,english=false,enabled=false,visible=true;
  const watch='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries){
      const lab=labs.find(l=>l.el===entry.target);
      if(lab)lab.inView=entry.isIntersecting;
    }
    schedule();
  }):null;
  const moving=state=>!state.paused&&visible&&!document.hidden&&state.views.some(l=>!l.failed&&l.inView);
  function schedule(){
    if(!frame&&timelines.some(moving))frame=requestAnimationFrame(tick);
  }
  function valueAt(state){
    const t=state.phase;
    if(state===sweep){
      const swept=(1-Math.abs(1-2*t))*7;
      const u=Math.max(0,Math.min(1,(swept%1-.25)*2));
      return (Math.floor(swept)+u*u*(3-2*u))/7;
    }
    return Math.min(t/.84,1);
  }
  function tick(now){
    frame=0;
    if(now-last>=1000/30-1){
      const elapsed=last?Math.min(80,now-last):0;last=now;
      for(const state of timelines)if(moving(state)){
        state.phase=(state.phase+elapsed/state.period)%1;
        const u=valueAt(state);
        for(const l of state.views)if(Math.abs(l.value-u)>.00001)paint(l,u);
      }
    }
    schedule();
  }
  function labels(l){
    const name=(l.el.querySelector('figcaption strong')||l.el.querySelector('figcaption')).textContent.trim();
    const verb=english?(l.state.paused?'Play':'Pause'):(l.state.paused?'播放':'暂停');
    l.canvas.setAttribute('aria-label',verb+' · '+name);
    l.canvas.setAttribute('aria-description',english?'Use the arrow keys to inspect individual frames.':'方向键逐帧查看。');
  }
  function paint(l,t){
    if(l.failed){l.value=t;return}
    try{l.draw(t,english)}
    catch(error){
      l.failed=true;
      l.el.removeAttribute('data-drawn');
      console.warn('Research figure unavailable',l.mode,error);
      return;
    }
    l.value=t;
    if(!l.el.hasAttribute('data-drawn'))l.el.setAttribute('data-drawn','');
  }
  function sync({detail}){
    const changed=enabled!==detail.motion;
    enabled=detail.motion;
    visible=detail.visible;
    english=detail.en;
    for(const l of labs){
      if(changed||!l.ready)l.state.paused=!enabled;
      if(!l.ready||l.en!==english||changed){
        labels(l);
        if(!l.ready&&!enabled)l.state.phase=l.state===sweep?l.value/2:.84*l.value;
        paint(l,l.ready?l.value:valueAt(l.state));
      }
      l.ready=true;l.en=english;
    }
    schedule();
  }
  function bind(l){
    const {canvas,state,mode}=l;
    const {steps,views}=state;
    const seek=value=>{
      const t=Math.max(0,Math.min(1,value));
      state.phase=state===sweep?t/2:t*.84;
      for(const view of views)paint(view,t);
    };
    function toggle(){
      state.paused=!state.paused;views.forEach(labels);schedule();
    }
    canvas.tabIndex=0;
    canvas.setAttribute('role','button');
    canvas.setAttribute('aria-keyshortcuts','Space Enter ArrowLeft ArrowRight Home End');
    canvas.addEventListener('keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.key===' '||e.key==='Enter'){
        e.preventDefault();
        if(!e.repeat)toggle();
        return;
      }
      const target={Home:0,End:steps,ArrowRight:Math.round(l.value*steps)+1,ArrowLeft:Math.round(l.value*steps)-1}[e.key];
      if(typeof target!=='number')return;
      e.preventDefault();state.paused=true;views.forEach(labels);seek(target/steps);
    });
    canvas.addEventListener('click',toggle);
    canvas.addEventListener('contextlost',()=>{l.failed=true;l.el.removeAttribute('data-drawn')});
    canvas.addEventListener('contextrestored',()=>{l.failed=false;paint(l,l.value);schedule()});
  }
  for(const el of figures){
    const canvas=el.querySelector('canvas'),mode=el.dataset.lab;
    const make=mode==='board'||mode==='displacement'?window.makeResonator:window.makeRobot;
    if(!make||!canvas)continue;
    let draw;
    try{
      if(!canvas.getContext('2d'))continue;
      draw=make(canvas,mode);
      if(typeof draw!=='function')continue;
    }catch(error){
      console.warn('Research figure unavailable',mode,error);
      continue;
    }
    const state=clocks[mode];
    if(!state)continue;
    const l={el,mode,canvas,draw,failed:false,inView:!watch,state,value:state.still};
    state.views.push(l);
    labs.push(l);
    watch?.observe(el);
    bind(l);
  }
  document.addEventListener('research-motion',sync);
})();

/* The lab photograph and the two independent navigation simulations. */
(() => {
  const row=document.querySelector('#robot .research-media');
  if(!row||row.querySelector('.lab-photo'))return;
  row.insertAdjacentHTML('afterbegin',`<figure class="lab-photo">
          <a href="/figures/robot-lab.webp" aria-haspopup="dialog" aria-labelledby="robot-photo-label">
            <img src="/figures/robot-lab.webp" width="766" height="928" loading="lazy" decoding="async" alt="同济大学中德学院实习现场，移动机器人底盘、车轮和控制电路" data-alt-en="Wheeled robot chassis and control electronics at Tongji University’s Sino-German College">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15"/></svg>
          </a>
          <figcaption><strong id="robot-photo-label" data-en="Robot test platform">实验平台实拍</strong></figcaption>
        </figure>`);
  const link=row.querySelector('.lab-photo a'),img=link.querySelector('img'),zh=img.alt;
  const labels={
    compare:['窄通道仿真 · 固定权重与自适应权重','Simulation · Fixed vs. adaptive weights'],
    replay:['动态避障仿真 · 自适应 TEB','Simulation · Adaptive TEB with a moving obstacle']
  };
  for(const [key,[zh,en]] of Object.entries(labels)){
    const frame=row.querySelector('[data-lab="'+key+'"]');
    if(!frame)continue;
    const caption=frame.querySelector('figcaption strong');
    Object.assign(caption.dataset,{zh,en});
    caption.textContent=zh;
    for(const still of frame.querySelectorAll('img[lang]'))still.alt=still.lang==='en'?en:zh;
  }
  const english=()=>document.documentElement.lang.startsWith('en');
  function localize(){img.alt=english()?img.dataset.altEn:zh}
  document.addEventListener('dive-language',localize);
  localize();
  const popup=document.createElement('dialog'),close=document.createElement('button');
  if(!popup.showModal)return;
  popup.className='lab-lightbox';
  popup.setAttribute('aria-labelledby','robot-photo-label');
  const full=new Image();
  close.type='button';close.textContent='×';
  popup.append(full,close);document.body.append(popup);
  const sync=()=>{if(typeof window.syncPreviews==='function')window.syncPreviews()};
  link.addEventListener('click',e=>{
    if(e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return;
    e.preventDefault();
    full.src=img.src;full.alt=img.alt;
    close.setAttribute('aria-label',english()?'Close photo':'关闭照片');
    popup.showModal();sync()
  });
  popup.onclick=e=>{if(e.target===popup||e.target===close)popup.close()};
  popup.addEventListener('close',sync);
})();

document.addEventListener('DOMContentLoaded',()=>{
  /* Enhance the existing sweep if present. The original HFSS exports remain
     usable if dynamic imports or interactive graphics are unavailable. */
  if (document.querySelector('[data-pressure-sweep]')) {
    import('/journey/unit-panel.js').catch(error=>console.warn('3D view unavailable',error));
  }
},{once:true});
