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

