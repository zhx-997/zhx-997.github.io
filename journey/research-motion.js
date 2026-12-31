/* The two frequency and navigation data sources remain independent.
   Manual scrubbing freezes just the selected player. */
(() => {
  'use strict';
  const figures = document.querySelectorAll('#history [data-lab]');
  const duration={board:10600,displacement:15120,compare:11200,replay:8400};
  const start={board:.39,displacement:1/14,compare:.45,replay:.53};
  const freeze={board:1,displacement:1/7,compare:1,replay:14/22};
  const labs=[];
  let frame=0,last=0,english=false,enabled=false,visible=true;
  const watch='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    for(const entry of entries){
      const lab=labs.find(l=>l.el===entry.target);
      if(lab)lab.inView=entry.isIntersecting;
    }
    schedule();
  }):null;
  const moving=l=>!l.failed&&!l.paused&&l.inView&&visible&&!document.hidden;
  function schedule(){
    if(!frame&&labs.some(moving))frame=requestAnimationFrame(tick);
  }
  function valueAt(l){
    const t=l.phase;
    if(l.mode==='board')return (1-Math.cos(t*Math.PI*2))/2;
    if(l.mode==='displacement'){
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
      for(const l of labs)if(moving(l)){
        l.phase=(l.phase+elapsed/duration[l.mode])%1;
        const u=valueAt(l);
        if(Math.abs(l.value-u)>.00001)paint(l,u);
      }
    }
    schedule();
  }
  function labels(l){
    const {el,slider,button,mode}=l;
    const name=el.querySelector('figcaption strong').textContent;
    const verb=english?(l.paused?'Play':'Pause'):(l.paused?'播放':'暂停');
    button.dataset.playing=String(!l.paused);
    button.title=verb+' · '+name;
    button.setAttribute('aria-label',button.title);
    slider.setAttribute('aria-label',name+' · '+({
      board:english?'Layer separation':'分层距离',
      displacement:english?'Displacement in millimetres':'位移（毫米）',
      compare:english?'Path progress':'路径进度',
      replay:english?'Frame':'帧序号'
    })[mode]);
    l.canvas.setAttribute('aria-label',el.querySelector('figcaption').textContent.trim());
  }
  function paint(l,t){
    // A failed renderer must never remove another figure or its controls.
    if(l.failed)return;
    try{l.draw(t,english)}
    catch(error){
      l.failed=true;
      l.el.removeAttribute('data-drawn');
      console.warn('Research figure unavailable',l.mode,error);
      return;
    }
    l.value=t;
    if(!l.el.hasAttribute('data-drawn'))l.el.setAttribute('data-drawn','');
    l.slider.value=Math.round(t*l.slider.max);
    const val=+l.slider.value;
    const unit=l.mode==='displacement'?(val-1)+' mm':l.mode==='replay'?(val+1)+' / 23':Math.round(t*100)+'%';
    l.slider.setAttribute('aria-valuetext',unit);
  }
  function sync({detail}){
    const changed=enabled!==detail.motion;
    enabled=detail.motion;
    visible=detail.visible;
    english=detail.en;
    for(const l of labs){
      if(changed||!l.ready)l.paused=!enabled;
      if(!l.ready||l.en!==english||changed){
        labels(l);
        if(!l.ready&&!enabled)l.phase=l.mode==='board' ? .5:l.mode==='displacement'?1/14:.84*l.value;
        paint(l,l.ready?l.value:valueAt(l));
      }
      l.ready=true;l.en=english;
    }
    schedule();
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
    const slider=el.querySelector('input'),button=el.querySelector('button');
    const l={el,mode,canvas,slider,button,draw,failed:false,inView:!watch,paused:true,phase:start[mode],value:freeze[mode]};
    labs.push(l);
    watch?.observe(el);
    button.addEventListener('click',()=>{
      l.paused=!l.paused;
      labels(l);schedule();
    });
    slider.addEventListener('input',()=>{
      const t=slider.value/slider.max;
      l.paused=true;
      l.phase=mode==='board'?Math.acos(1-2*t)/(2*Math.PI):mode==='displacement'?t/2:t*.84;
      labels(l);paint(l,t);
    });
    canvas.addEventListener('contextlost',()=>{l.failed=true;el.removeAttribute('data-drawn')});
    canvas.addEventListener('contextrestored',()=>{l.failed=false;paint(l,l.value);schedule()});
  }
  document.addEventListener('research-motion',sync);
})();
