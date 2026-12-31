// Home page. Pressure sweeps and unloaded HFSS modes are separate simulations.
(() => {
 'use strict';
 let stop, spectra;
 const folder='/figures/';
 function start(){
   stop?.();
   const block=document.querySelector('.pd-preview');
   if(!block)return;
   const t=(zh,en)=>document.documentElement.lang==='en'?en:zh;
   const $=s=>block.querySelector(s),all=s=>Array.from(block.querySelectorAll(s));
   const control=new AbortController(),listen=(node,type,fn)=>node.addEventListener(type,fn,{signal:control.signal});
   const view=$('[data-sensor-model]'),capture=$('.pd-hfss'),plot=$('.pd-plot'),field=$('.pd-current');
   const load=$('.pd-scan'),phase=$('.pd-phase'),read=$('.pd-phase-label'),press=$('.pd-pressure-label');
   const live=$('.pd-cycle'),cycle=$('.pd-phase-play');
   let mode=0,angle=0,step=0,last=-1,frame=0,previous=0,pixels,local=true;
   let active=!document.hidden,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
   try{auto=auto&&sessionStorage.getItem('previewsPaused')!=='yes'}catch{}
   let visible=!('IntersectionObserver' in window);
   const watch=visible?null:new IntersectionObserver(rows=>{visible=rows[0].isIntersecting;schedule()});
   watch?.observe(block);
   stop=()=>{control.abort();watch?.disconnect();cancelAnimationFrame(frame)};
   function choose(items,index){items.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)))}
   const views=all('.pd-views button'),modes=all('.pd-modes button');
   views.forEach((btn,i)=>listen(btn,'click',()=>{
     choose(views,i);capture.hidden=!i;
     // Keep the pressure controls active when the engineering view overlays the canvas.
     const c=view.querySelector('canvas');
     if(c){c.style.visibility=i?'hidden':''; c.tabIndex=i?-1:0}
     if(i){
       capture.href=folder+'hfss-'+(i===1?'cell':'array')+'.webp';
       capture.firstElementChild.src=capture.href;
       capture.firstElementChild.alt=btn.textContent;
     }
     block.dataset.view=i;
   }));
   modes.forEach((btn,i)=>listen(btn,'click',()=>{
     choose(modes,i);mode=i;paint();
   }));
   // 21 pressure steps. Each trace has the same frequency bounds and dB range.
   // The two extrema are estimated from the three nearest samples of each dip.
   const X=x=>58+.527*x,Y=y=>87+.279*y;
   function path(data){return 'M'+data.map((v,i)=>(i%2?Y(v):X(v)).toFixed(2)).join(' ')}
   function show(v){
     step=Math.max(0,Math.min(20,Math.round(v*20)));
     if(!spectra||last===step)return;
     last=step;
     const {trace,minima}=spectra[step];
     load.value=step;press.textContent=step*5+'%';
     load.setAttribute('aria-valuetext',press.textContent);
     plot.querySelector('.pd-trace').setAttribute('d',path(trace));
     plot.querySelector('.pd-base').setAttribute('d',path(spectra[0].trace));
     const [[a,b],[c,d]]=minima;
     const [lo,hi]=[X(a),X(c)];
     plot.querySelector('.pd-width').setAttribute('d','M'+lo+' 77V56H'+hi+'V77');
     plot.querySelector('.pd-delta').setAttribute('x',(lo+hi)/2);
     for(const [i,[x,y]] of minima.entries()){
       const dot=plot.querySelectorAll('circle')[i];
       dot.setAttribute('cx',X(x));dot.setAttribute('cy',Y(y));
       plot.querySelectorAll('.pd-dip')[i].setAttribute('x',X(x));
     }
     plot.removeAttribute('hidden');$('.pd-chart-still').hidden=true;
   }
   if(!spectra)fetch(folder+'pressure-scan.json',{signal:control.signal}).then(r=>r.json()).then(data=>{
     if(data.length!==21||control.signal.aborted)return;
     spectra=data;show(step/20)
   }).catch(()=>{});
   listen(document,'pdms-load',e=>show(e.detail));
   show(0);
   listen(load,'input',()=>{
     const value=+load.value/20;show(value);
     document.dispatchEvent(new CustomEvent('pdms-set',{detail:value}));
   });
   const pressureToggle=()=>view.querySelector('.pd-toolbar button');
   listen(live,'click',()=>{pressureToggle()?.click();syncPlay()});
   function playLabel(b,playing){
     const label=playing?t('暂停','Pause'):t('播放','Play');
     b.textContent=label;b.setAttribute('aria-label',(b===live?t('压力扫描','Pressure sweep'):t('电流相位','Current phase'))+' · '+label)
   }
   function syncPlay(){
     const b=pressureToggle();
     playLabel(live,!!b&&/Pause|暂停/.test(b.title));
     playLabel(cycle,auto&&local);
   }
   const status=new MutationObserver(syncPlay);
   status.observe(view,{attributeFilter:['title'],childList:true,subtree:true});
   control.signal.addEventListener('abort',()=>status.disconnect());
   // HFSS exports the complex surface current at zero load. The lookup image
   // stores a normalized magnitude and two harmonic coefficients per pixel,
   // rasterized from the triangular elements for each mode independently.
   const src=new Image(),g=field.getContext('2d'),buf=g?.createImageData(256,256);
   const ramp=[[22,44,104],[22,102,175],[49,183,190],[146,215,170],[254,209,89],[244,120,51],[177,27,40]];
   const rgb=Array.from({length:256},(_,i)=>{
     const x=i/255*(ramp.length-1),k=Math.min(ramp.length-2,Math.floor(x));
     return ramp[k].map((v,j)=>Math.round(v+(ramp[k+1][j]-v)*(x-k)))
   });
   function paint(){
     if(!pixels)return;
     field.setAttribute('aria-label',modes[mode].textContent+' · '+t('零载荷表面电流','Surface current at zero load'));
     const co=Math.cos(angle*Math.PI/90),si=Math.sin(angle*Math.PI/90),dst=buf.data;
     for(const [j,r,b,c] of pixels[mode]){
       const amp=r*Math.sqrt(Math.max(0,.5*(1+b*co+c*si)));
       const color=rgb[Math.min(255,Math.round(255*Math.sqrt(amp)))];
       dst[j]=color[0];dst[j+1]=color[1];dst[j+2]=color[2];dst[j+3]=255
     }
     g.putImageData(buf,0,0);phase.value=Math.round(angle);
     read.textContent=phase.value+'°';
   }
   function schedule(){
     if(frame||!pixels||!auto||!local||!active||!visible)return;
     frame=requestAnimationFrame(tick);
   }
   function tick(time){
     frame=0;
     if(!active||!visible||!auto||!local)return;
     if(time-previous>=40){
       angle=(angle+Math.min(80,time-previous)*.075)%360;
       paint();previous=time
     }
     schedule()
   }
   if(g){
     src.onload=()=>{
       if(control.signal.aborted)return;
       const tmp=document.createElement('canvas');tmp.width=512;tmp.height=256;
       const ctx=tmp.getContext('2d');ctx.drawImage(src,0,0);
       pixels=[0,1].map(n=>{
         const data=ctx.getImageData(n*256,0,256,256).data,pts=[];
         for(let j=0;j<data.length;j+=4)if(data[j+3])pts.push([j,data[j]/255,(data[j+1]-128)/127,(data[j+2]-128)/127]);
         return pts
       });
       paint();field.hidden=false;$('.pd-field-still').hidden=true;schedule();
     };
     src.src=folder+'hfss-field.png'
   }
   listen(phase,'input',()=>{auto=local=false;angle=+phase.value;paint();syncPlay()});
   listen(cycle,'click',()=>{local=auto=!(auto&&local);syncPlay();schedule()});
   let globalMotion=auto;
   listen(document,'research-motion',e=>{
     active=e.detail.visible;
     if(globalMotion!==e.detail.motion){globalMotion=e.detail.motion;local=auto=globalMotion}
     syncPlay();schedule()
   });
   syncPlay()
 }
 document.addEventListener('sensor-refresh',start);
 start()
})();

