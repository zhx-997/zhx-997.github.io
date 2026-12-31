/* A qualitative rendering. Geometry is in arbitrary drawing units.
   The separated views exaggerate the spacer and layer spacing. */
(()=>{
 'use strict';
 const root=document.querySelector('#play[data-lab="sensor"]');
 const {PI,sin,cos,abs,min,max}=Math;
 const clamp=(v,l=0,h=1)=>max(l,min(h,v));
 const EN=()=>document.documentElement.lang.startsWith('en');
 const t=(zh,en)=>EN()?en:zh;
 const tr=(zh,en)=>'<span data-lang="zh">'+zh+'</span><span data-lang="en">'+en+'</span>';
 const style=document.createElement('style');
 style.textContent=`
 [data-sensor-cover]{width:100%;background:#fff;aspect-ratio:656/556}
 [data-sensor-cover] canvas,#play[data-lab=sensor] canvas{display:block;width:100%;height:auto;background:#fff}
 [data-sensor-model]{container:pdmini/inline-size;min-width:0;width:100%;color:#334344;background:#fff}
 [data-sensor-model] canvas{display:block;width:100%;height:auto;aspect-ratio:4/3;cursor:grab;touch-action:none;user-select:none;-webkit-touch-callout:none}
 [data-sensor-model] canvas:active{cursor:grabbing}
 [data-sensor-model] :is(canvas,input,button):focus-visible{outline:2px solid #226c70;outline-offset:-2px}
 [data-sensor-model] .pd-toolbar,[data-sensor-model] .pd-sliders{display:flex;align-items:center;gap:4px;font:500 13px/1.35 var(--sans,sans-serif)}
 [data-sensor-model] .pd-toolbar{border-top:1px solid #e0e5e3;padding-top:3px}
 [data-sensor-model] .pd-toolbar span{flex:1;color:#5f6563;font-weight:400}
 [data-sensor-model] .pd-toolbar button{display:grid;place-items:center;border:0;background:transparent;color:#263d3d;padding:0 5px;min-height:34px;min-width:32px;cursor:pointer;border-radius:4px;touch-action:manipulation;font:inherit}
 [data-sensor-model] .pd-toolbar button:first-child{color:#146963}
 [data-sensor-model] .pd-toolbar button:is(:hover,:focus-visible){background:#eff4f2;text-decoration:none}
 [data-sensor-model] .pd-toolbar button:disabled{color:#bac4c2;background:transparent;cursor:default}
 [data-sensor-model] .pd-sliders{gap:5%;padding:0 6px 2px}
 [data-sensor-model] .pd-sliders label{display:flex;min-width:0;align-items:center;gap:8px;flex:1;white-space:nowrap}
 [data-sensor-model] .pd-sliders input{flex:1;min-width:0;width:100%;height:32px;padding:0;margin:0;cursor:ew-resize;accent-color:#206e6c}
 [data-sensor-model] .pd-sliders label+label input{accent-color:#687b81}
 @container pdmini (max-width:300px){
  [data-sensor-model] .pd-toolbar,[data-sensor-model] .pd-sliders{font-size:12px;gap:1px}
  [data-sensor-model] .pd-sliders label{gap:4px}
  [data-sensor-model] .pd-sliders label+label{margin-left:9px}
 }
 #play[data-lab=sensor]{color:#1b1b19;container-type:inline-size}
 #play[data-lab=sensor] h2{font:410 clamp(2rem,3.4vw,3rem)/1.14 var(--serif);letter-spacing:-.025em;margin:0 0 15px}
 html[lang=zh-CN] #play[data-lab=sensor] h2{font:500 clamp(1.55rem,2.5vw,2.2rem)/1.36 var(--serif);letter-spacing:0}
 #play .pd-board{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(280px,1fr);background:white;border:1px solid #dad9d3;align-items:stretch}
 #play .pd-scene{min-width:0;display:flex;flex-direction:column;justify-content:center;align-items:center;padding-block:12px;gap:5px}
 #play .pd-scene canvas{cursor:grab;touch-action:none;user-select:none;outline-offset:-3px}
 #play .pd-scene canvas:active{cursor:grabbing}
 #play .pd-bar{border-left:1px solid #dad9d3;display:flex;flex-direction:column;justify-content:center;gap:21px;padding:clamp(18px,3cqw,38px);min-width:0}
 #play .pd-section{display:grid;grid-template-columns:1fr;gap:10px}
 #play .pd-bar strong{font-size:1rem;font-weight:570}
 #play .pd-range{display:block;cursor:pointer;line-height:1.45}
 #play .pd-range input{width:100%;display:block;accent-color:#1c695e;min-height:24px;margin:6px 0 1px;padding:0;cursor:ew-resize}
 #play .pd-limits,#play .pd-hint{font-size:.88rem;line-height:1.55;color:#595a57}
 #play .pd-limits{display:flex;justify-content:space-between;gap:10px}
 #play .pd-hint{margin-top:10px}
 #play .pd-actions{display:flex;gap:6px;flex-wrap:wrap}
 #play .pd-actions button{flex:1 0 auto;background:white;border:1px solid #373731;min-height:39px;border-radius:3px;color:#1b1b19;font:inherit;font-size:.88rem;padding:7px 9px;line-height:1.3;cursor:pointer}
 #play .pd-actions button:hover{background:#f3f2ee}
 #play .pd-actions button:last-child{background:#1b1b19;color:white}
 #play[data-lab=sensor] :is(button,input,canvas):focus-visible{outline:2px solid #88451b}
 @container(max-width:720px){
 #play .pd-board{grid-template-columns:100%}
 #play .pd-scene canvas{max-width:430px}
 #play .pd-bar{border:0;border-top:1px solid #dad9d3;display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center;padding:16px}
 #play .pd-actions{grid-column:1/-1}
 #play .pd-section{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center}
 #play .pd-section canvas{width:54%}
 #play .pd-range strong,#play .pd-section strong{font-size:.9rem}
 #play .pd-limits{font-size:.78rem}
 }`;
 document.head.appendChild(style);
 const coverView={az:-.535,el:.441,spread:1,load:0};
 const initial={az:-.52,el:.385,spread:.52,load:0};
 const state={...initial};
 function prepare(canvas,w,h,density=2){
   if(canvas.width!==w*density||canvas.height!==h*density){canvas.width=density*w;canvas.height=density*h}
   const g=canvas.getContext('2d');
   g.setTransform(density,0,0,density,0,0);g.fillStyle='#fff';g.fillRect(0,0,w,h);
   return g;
 }
 // Normalized spacer heights at the 21 loads used in the frequency sweep.
 const heights=[1,0.9701,0.9424,0.9166,0.8928,0.8705,0.853,0.8366,0.8209,0.806,0.7916,0.7777,0.7641,0.752,0.7415,0.7315,0.722,0.7133,0.705,0.6969,0.6897];
 function render(canvas,view,isCover=false){
   const W=isCover?656:740,H=isCover?556:view.zoom?555:576;
   const g=prepare(canvas,W,H,view.density);
   const {az,el,spread,load}=view;
   const ca=cos(az),sa=sin(az),se=sin(el),ce=cos(el),width=abs(ca)+abs(sa);
   const k=load*(heights.length-1),lo=Math.floor(k),hi=Math.ceil(k);
   const ratio=heights[lo]+(k-lo)*(heights[hi]-heights[lo]);
   const thick=.048,base=.022,skin=.031,pyr=(.203*ratio-skin)/2,gap=.212*spread,cu=.015;
   const zLower=base+gap,zBot=zLower+thick+gap+pyr,zTop=zBot+skin,zUpper=zTop+pyr+gap,zRing=zUpper+thick+1.14*gap;
   const total=zRing+cu;
   const half=width*.5*se;
   const top=max(total*ce+.426*se,(zUpper+thick)*ce+half);
   // Hold magnification fixed as the spacer compresses.
   const q=isCover?309:min(468,(H-74)/(top+half+.086*load*ce))*(view.zoom||1);
   const cx=isCover?417:W/2+(view.x||0),cy=H/2+(top-half)*q/2-5+(view.y||0);
   const depth=(x,y)=>sa*x+ca*y;
   const P=(x,y,z)=>[cx+q*(ca*x-sa*y),cy+q*(depth(x,y)*se-z*ce)];
   const poly=(pts,fill,stroke,sw=.65,closed=true)=>{
     g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)g.lineTo(...pts[i]);
     if(closed)g.closePath();
     if(fill){g.fillStyle=fill;g.fill()}
     if(stroke){g.strokeStyle=stroke;g.lineWidth=sw;g.stroke()}
   };
   const grad=(x,y,u,v,colors)=>{
     const f=g.createLinearGradient(x,y,u,v);
     colors.forEach((c,i)=>f.addColorStop(i/(colors.length-1),c));return f
   };
   const sheen=colors=>grad(cx-q*.61,cy-q*.15,cx+q*.55,cy+q*.16,colors);
   const square=(x,y,z,r)=>[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r]].map(([a,b])=>P(a,b,z));
   const front=([x,y],[a,b],[u,v])=>(a-x)*(v-y)-(b-y)*(u-x)>.00001;
   const walls=(low,high,shade,border)=>{
     for(let i=0,j;i<low.length;i++){
       j=(i+1)%low.length;
       const side=[low[i],low[j],high[j],high[i]];
       if(front(...side))poly(side,shade(i),border,.42)
     }
   };
   // Orthographic projection with the horizontal and vertical faces lit separately.
   const plate=(z,h,topColor,left,right,rim,edge)=>{
     const lo=square(0,0,z,.5),hi=square(0,0,z+h,.5);
     walls(lo,hi,i=>grad(0,hi[i][1],0,lo[i][1],(i%2 ? left:right)),edge);
     poly(hi,topColor,rim,.88);
     for(let i=0;i<4;i++){
       const j=(i+1)%4;
       if(front(lo[i],lo[j],hi[j]))poly([hi[i],hi[j]],null,'#ffffffb0',.84,false)
     }
   };
   const substrate=z=>plate(z,thick,sheen(['#becace','#dce4e8','#ebeff0','#cdd6dc','#d3dce2']),
    ['#9aaab4','#738391'],['#758791','#4c5f70'],'#8c9ba7','#455562');
   g.lineJoin='round';
   // Soft contact shadow under the ground plane.
   g.save();
   g.translate(cx,cy+q*.044);g.scale(q*.79,q*max(.115,se*.77));
   const shadow=g.createRadialGradient(0,0,0,0,0,1);
   shadow.addColorStop(0,'#23303944');shadow.addColorStop(.65,'#2330391f');shadow.addColorStop(1,'#23303900');
   g.fillStyle=shadow;g.fillRect(-1,-1,2,2);g.restore();
   if(spread>.09){
     g.setLineDash([3,5]);
     const corners=square(0,0,base,.5),ends=square(0,0,zUpper+thick,.5);
     corners.forEach((p,i)=>poly([p,ends[i]],null,'#697d885b',.9,false));g.setLineDash([])
   }
   plate(0,base,sheen(['#505763','#717d85','#ced5d9','#737f89','#333e4b','#606a76','#9babb8','#495967']),
    ['#575b68','#252b31'],['#373e49','#141c25'],'#606b79','#131922');
   substrate(zLower);
   // The two faces of a shared PDMS sheet carry mirrored micro-pyramids.
   if(gap<.15){
     const alpha=(1-gap/.15);
     g.save();g.globalAlpha=alpha;
     poly(square(0,0,zLower+thick,.49),'#3858591f');
     g.restore()
   }
   const cells=[];
   for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)cells.push([a*.107,b*.107]);
   cells.sort(([a,b],[c,d])=>depth(a,b)-depth(c,d));
   const pyramids=up=>{
     const r=.046+load*.005,t=.001+load*.023;
     const light=['#438592','#65a6a9','#9ed6d4','#cbede8'];
     const shades=[0,1,2,3].map(i=>{
       const d=sin(i*PI/2+az-.82);
       const f=clamp((d+1)*.5);
       return up?light[Math.round(3*f)]:['#36747c','#438a92','#70b2b6','#85c5c4'][Math.round(3*f)]
     });
     for(const [x,y] of cells){
       const foot=square(x,y,up?zTop:zBot,r),peak=square(x,y,up?zTop+pyr:zBot-pyr,t);
       const hi=up?peak:foot,lo=up?foot:peak;
       walls(lo,hi,i=>shades[i],'#22585e5e');
       if(up)poly(peak,'#d9f5f3','#e2fffd',.35)
     }
   };
   pyramids(false);
   plate(zBot,skin,sheen(['#7ebdbd','#d6f1f1','#76b9b8']),['#8bcaca','#4c929c'],['#62a4ae','#39717c'],'#76aeb1','#326872');
   pyramids(true);
   substrate(zUpper);
   const foil=sheen(['#8d4726','#c1713f','#f5c895','#c4713c','#efaa66','#bf6031','#8a3f22']);
   function ring(x,y,r,b,angle,cut,wings){
     const coords=[];
     const add=(radius,a)=>coords.push([x+radius*cos(a+angle),y+radius*sin(a+angle)]);
     const a=cut,beta=2*PI-cut;
     for(let i=0;i<=160;i++)add(r,a+(beta-a)*i/160);
     if(wings){
       add(b-.106,beta);add(b-.106,beta-.39);add(b,beta-.24);
     }
     const e=wings ? .24 : 0;
     for(let i=0;i<=160;i++)add(b,beta-e-(beta-a-e*2)*i/160);
     if(wings){add(b-.106,a+.39);add(b-.106,a)}
     return coords
   }
   const resonators=[ring(0,0,.423,.344,.42,.32,false),ring(-.037,.023,.268,.207,2.46,.11,true)];
   // A faint, projected contact shadow anchors the traces when the layers close.
   if(spread<.14){
     g.save();g.globalAlpha=1-spread/.14;
     for(const path of resonators)poly(path.map(([x,y])=>P(x+.003,y+.007,zUpper+thick)),'#5e342a65','#8d492c3b',4);
     g.restore()
   }
   for(const path of resonators){
     const lo=path.map(([x,y])=>P(x,y,zRing)),hi=path.map(([x,y])=>P(x,y,zRing+cu));
     const edge=sheen(['#7e3214','#c27541','#6d351b','#a8521c','#d98842','#91451f']);
     walls(lo,hi,()=>edge,'#8a401969');
   }
   for(const path of resonators){
     const face=path.map(([x,y])=>P(x,y,zRing+cu));
     poly(face,foil,'#8c492daa',.9)
   }
   if(!isCover)return;
   // The callouts stay anchored to the rendered corner of each layer.
   const left=z=>P(-.5,-.5,z);
   const labels=[
    [t('嵌套铜开口环','Copper split rings'),P(-.399*ca,.399*sa,zRing+cu)],
    [t('上介质基板','Upper substrate'),left(zUpper+thick*.52)],
    [t('微棱锥 PDMS','PDMS spacer'),left(zBot+skin*.5)],
    [t('下介质基板','Lower substrate'),left(zLower+thick*.5)],
    [t('金属接地层','Ground plane'),left(base*.5)]
   ];
   g.font='550 23px InterTight, Arial, "Microsoft YaHei", sans-serif';
   labels.forEach(([label,[x,y]],i)=>{
     const accent=i===0?'#9a4921':i===2?'#216b71':'#253039';
     g.fillStyle=accent;
     g.fillText(label,22,y-11,174);
     poly([[22,y],[x,y]],null,accent+'9e',1.2,false);
     g.beginPath();g.arc(x,y,3,0,PI*2);g.fillStyle=accent;g.fill()
   });
   g.font='400 20px InterTight, Arial, "Microsoft YaHei", sans-serif';g.fillStyle='#646965';
   g.fillText(t('结构示意','Schematic'),22,525);
 }
 const covers=()=>document.querySelectorAll('[data-sensor-cover]').forEach(el=>{
   let fig=el.querySelector('canvas');
   if(!fig){fig=document.createElement('canvas');el.replaceChildren(fig)}
   fig.setAttribute('role','img');
   fig.setAttribute('aria-label',t('传感器结构示意。嵌套铜开口环、上介质基板、微棱锥 PDMS、下介质基板和金属接地层。','Exploded view of the sensor with nested copper split rings, two dielectric substrates, a micro-pyramid PDMS spacer and a ground plane.'));
   render(fig,coverView,true);
 });
 document.addEventListener('sensor-refresh',covers);
 covers();
 // The homepage shares the geometry and pressure events with the detailed view.
 // Layer separation is a viewing control, independent of the applied load.
 function mountPreview(el){
   const line=(path)=>'<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="'+path+'"/></svg>';
   const btn=(label,content)=>'<button type="button" aria-label="'+label+'" title="'+label+'">'+content+'</button>';
   const slider=(name,label)=>'<label>'+name+'<input aria-label="'+label+'" type="range" min="0" max="100" step="1"></label>';
   const reset=t('复位','Reset');
   el.innerHTML='<canvas tabindex="0" aria-label="'+t('微棱锥 PDMS 压力传感器。拖动或按方向键旋转，双指缩放，长按加压。','PDMS pressure sensor. Drag or use arrow keys to rotate, pinch to zoom, hold to press.')+'"></canvas>'+
    '<div class="pd-toolbar">'+btn('','')+'<span>'+t('拖动旋转 · 长按加压','Drag to rotate · Hold to press')+'</span>'+
    btn(t('缩小','Zoom out'),line('M3 10H17'))+btn(t('放大','Zoom in'),line('M3 10H17M10 3V17'))+btn(reset,reset)+'</div>'+
    '<div class="pd-sliders">'+slider(t('压力','Pressure'),t('相对压力','Relative pressure'))+slider(t('分层','Layers'),t('图层间距','Layer spacing'))+'</div>';
   const canvas=el.querySelector('canvas');
   const [play,outward,inward,restore]=el.querySelectorAll('button');
   const [pressure,layers]=el.querySelectorAll('input');
   const start={az:-.55,el:.40,spread:.64,load:0,x:0,y:0,zoom:1};
   const view={...start};
   const controller=new AbortController(),options={signal:controller.signal};
   const points=new Map();
   let frame=0,last=0,phase=0,hold=0,pressing=false;
   let visible=!document.hidden,onscreen=!('IntersectionObserver' in window);
   let enabled=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
   try{if(sessionStorage.getItem('previewsPaused')==='yes')enabled=false}catch{}
   let auto=enabled;
   const observer=onscreen?null:new IntersectionObserver(([entry])=>{
     onscreen=entry.isIntersecting;updateClock()
   });
   observer?.observe(el.closest('.pd-preview')||el);
   function paint(){
     view.density=canvas.clientWidth*min(devicePixelRatio,2)>740?2:1;
     render(canvas,view);
     outward.disabled=view.zoom<=.65;
     inward.disabled=view.zoom>=2.4;
   }
   function setLoad(value,force=false){
     const next=clamp(value);
     if(view.load===next&&!force)return;
     view.load=next;
     pressure.value=Math.round(next*100);
     paint();
     document.dispatchEvent(new CustomEvent('pdms-load',{detail:next}));
   }
   function updateClock(){
     if(onscreen && visible && (pressing||auto)){
       if(!frame)frame=requestAnimationFrame(tick);
     }else{
       cancelAnimationFrame(frame);frame=last=0;
     }
   }
   function tick(now){
     frame=0;
     if(!last||now-last>=32){
       const dt=last?min(now-last,80):0;
       last=now;
       if(pressing)setLoad(view.load+dt/880);
       else{
         phase=(phase+2*PI*dt/6200)%(2*PI);
         setLoad((1-cos(phase))/2);
       }
     }
     if(!pressing||view.load<1)updateClock();
   }
   function autoplay(value){
     if(value&&!auto)phase=Math.acos(1-2*view.load);
     auto=value;
     play.title=auto?t('暂停自动加压','Pause pressure cycle'):t('自动加压','Play pressure cycle');
     play.setAttribute('aria-label',play.title);
     play.innerHTML=auto?line('M7 3V17M13 3V17'):'<svg width="15" height="15" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M4 2L18 10L4 18Z"/></svg>';
     updateClock();
   }
   function manual(value){
     if(!Number.isFinite(value))return;
     autoplay(false);setLoad(value)
   }
   function resetView(){
     autoplay(false);
     Object.assign(view,start);
     layers.value=Math.round(view.spread*100);
     setLoad(0,true);
   }
   function zoom(value,dx=0,dy=0){
     const ratio=clamp(value,.65,2.4)/view.zoom;
     view.zoom=clamp(value,.65,2.4);
     view.x=clamp(view.x*ratio+dx,-280,280);
     view.y=clamp(view.y*ratio+dy,-202,202);
     paint();
   }
   function rotate(dx,dy){
     view.az+=dx;view.el=clamp(view.el+dy,0,PI/2);paint();
   }
   play.onclick=()=>autoplay(!auto);
   outward.onclick=()=>zoom(view.zoom/1.21);
   inward.onclick=()=>zoom(view.zoom*1.21);
   restore.onclick=resetView;
   pressure.oninput=()=>manual(pressure.valueAsNumber/100);
   layers.oninput=()=>{view.spread=layers.valueAsNumber/100;paint()};
   canvas.onkeydown=e=>{
     const keys={ArrowLeft:()=>rotate(-.12,0),ArrowRight:()=>rotate(.12,0),
       ArrowUp:()=>rotate(0,.10),ArrowDown:()=>rotate(0,-.10),
       '+':inward.onclick,'=':inward.onclick,'-':outward.onclick,'0':resetView};
     if(!Object.hasOwn(keys,e.key))return;
     e.preventDefault();keys[e.key]();
   };
   canvas.addEventListener('wheel',e=>{
     if(e.ctrlKey||e.metaKey)return;
     const next=clamp(view.zoom*Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-200,200)*.0018),.65,2.4);
     if(next===view.zoom)return;
     e.preventDefault();zoom(next)
   },{passive:false});
   function release(){
     clearTimeout(hold);
     if(pressing){pressing=false;setLoad(0);updateClock()}
   }
   canvas.onpointerdown=e=>{
     if(e.button!==0||points.size>=2)return;
     canvas.setPointerCapture(e.pointerId);
     const {clientX:x,clientY:y}=e;
     points.set(e.pointerId,{x,y,sx:x,sy:y});
     if(points.size>1){release();return}
     hold=setTimeout(()=>{autoplay(false);pressing=true;updateClock()},230);
   };
   canvas.onpointermove=e=>{
     const p=points.get(e.pointerId);
     if(!p)return;
     const x=e.clientX,y=e.clientY,dx=x-p.x,dy=y-p.y,k=740/canvas.clientWidth;
     if(points.size===2){
       const other=[...points.values()].find(v=>v!==p);
       const a=Math.hypot(p.x-other.x,p.y-other.y),b=Math.hypot(x-other.x,y-other.y);
       if(a>3)zoom(view.zoom*b/a,dx*k*.5,dy*k*.5);
     }else if(!pressing){
       if(Math.hypot(x-p.sx,y-p.sy)<4)return;
       clearTimeout(hold);
       if(e.shiftKey)zoom(view.zoom,dx*k,dy*k);
       else rotate(dx*k*.006,-dy*k*.004);
     }
     p.x=x;p.y=y;
   };
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
     if(points.delete(e.pointerId))release()
   };
   document.addEventListener('pdms-set',e=>manual(e.detail),options);
   document.addEventListener('research-motion',({detail})=>{
     visible=detail.visible&&!document.hidden;
     if(enabled!==detail.motion){enabled=detail.motion;autoplay(enabled)}
     else updateClock()
   },options);
   const resize='ResizeObserver' in window?new ResizeObserver(paint):null;
   resize?.observe(el);
   layers.value=Math.round(view.spread*100);
   setLoad(0,true);autoplay(enabled);
   return ()=>{
     clearTimeout(hold);cancelAnimationFrame(frame);
     observer?.disconnect();resize?.disconnect();controller.abort();
   };
 }
 let unmount;
 function mount(){
   unmount?.();
   const preview=document.querySelector('[data-sensor-model]');
   unmount=preview?mountPreview(preview):null;
 }
 document.addEventListener('sensor-refresh',mount);
 mount();
 if(!root){
   new MutationObserver(covers).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});return
 }
 const range=(id,label,left,right)=>'<label class="pd-range"><strong>'+label+'</strong><input type="range" min="0" max="1" step=".01" id="pd-'+id+'"><span class="pd-limits"><span>'+left+'</span><span>'+right+'</span></span></label>';
 root.innerHTML='<h2>'+tr('按压传感器','Press the sensor')+'</h2>'+
 '<div class="pd-board"><div class="pd-scene"><canvas tabindex="0"></canvas><div class="pd-limits">'+tr('拖动或按方向键旋转','Drag or use arrow keys to rotate')+'</div></div>'+
 '<div class="pd-bar"><div class="pd-section"><strong>'+tr('微棱锥剖面','Pyramid cross section')+'</strong><canvas aria-hidden="true"></canvas></div>'+
 range('pressure',tr('相对压力','Pressure'),tr('无压力','Unloaded'),tr('加压','Press'))+
 range('layers',tr('图层间距','Layer spacing'),tr('合拢','Assembled'),tr('拆开','Exploded'))+
 '<div class="pd-actions"><button type="button">'+tr('俯视','Top')+'</button><button type="button">'+tr('侧视','Side')+'</button><button type="button">'+tr('复位','Reset')+'</button></div></div></div>'+
 '<div class="pd-hint">'+tr('简化示意。加压时，上下两面的微棱锥一起变形，PDMS 间隔层变薄。','Simplified model. As pressure rises, the pyramids on both faces deform and the PDMS spacer becomes thinner.')+'</div>';
 const scene=root.querySelector('.pd-scene canvas'),cut=root.querySelector('.pd-section canvas');
 const pressure=root.querySelector('#pd-pressure'),layers=root.querySelector('#pd-layers');
 const [top,side,reset]=root.querySelectorAll('button');
 function section(){
   const g=prepare(cut,280,98),load=state.load,h=26*(1-.50*load),tip=load*12;
   g.save();g.translate(0,49);
   for(let dir=0;dir<2;dir++){
     g.scale(1,-1);
     if(load>.01){
       g.setLineDash([3,3]);g.strokeStyle='#ad8a6f';g.beginPath();g.moveTo(4,32);g.lineTo(276,32);g.stroke();g.setLineDash([])
     }
     const z=6+h;
     g.fillStyle='#e0e6e8';g.fillRect(4,z,272,8);
     g.fillStyle='#88949c';g.fillRect(4,z,272,1.25);
     g.beginPath();g.moveTo(4,-.5);g.lineTo(4,6);
     for(let x=38;x<280;x+=68){
       g.lineTo(x-30-load*3,6);g.lineTo(x-tip,z);g.lineTo(x+tip,z);g.lineTo(x+30+load*3,6)
     }
     g.lineTo(276,6);g.lineTo(276,-.5);
     g.fillStyle='#a6d7d4';g.fill();g.strokeStyle='#39777a';g.lineWidth=1.2;g.stroke();
   }
   g.restore();
 }
 let queued=false;
 function redraw(){
   if(queued)return;
   queued=true;
   requestAnimationFrame(()=>{queued=false;render(scene,state);section()})
 }
 function translate(){
   covers();
   scene.setAttribute('aria-label',t('拖动或按方向键旋转传感器','Drag or use arrow keys to rotate the sensor'));
   pressure.setAttribute('aria-label',t('相对压力','Relative pressure'));
   layers.setAttribute('aria-label',t('图层间距','Layer spacing'));
   updateText()
 }
 function updateText(){
   const p=state.load,s=state.spread;
   pressure.setAttribute('aria-valuetext',p===0?t('无压力','Unloaded'):p<.34?t('轻压','Light pressure'):p<.67?t('中等压力','Moderate pressure'):t('较大压力','Higher pressure'));
   layers.setAttribute('aria-valuetext',s===0?t('合拢','Assembled'):s===1?t('完全拆开','Fully separated'):t('部分拆开','Partly separated'))
 }
 new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 function refresh(notify){
   pressure.value=state.load;layers.value=state.spread;
   updateText();redraw();
   if(notify)document.dispatchEvent(new CustomEvent('pdms-load',{detail:state.load}))
 }
 function setPressure(v){
   if(!Number.isFinite(v))return;
   const value=clamp(v);
   if(state.load===value)return;
   state.load=value;refresh(true)
 }
 document.addEventListener('pdms-set',e=>setPressure(e.detail));
 pressure.oninput=()=>setPressure(pressure.valueAsNumber);
 layers.oninput=()=>{state.spread=layers.valueAsNumber;refresh(false)};
 reset.onclick=()=>{Object.assign(state,initial);refresh(true)};
 top.onclick=()=>{state.az=0;state.el=PI/2;redraw()};
 side.onclick=()=>{state.az=0;state.el=0;redraw()};
 const rotate=(dx,dy)=>{state.az+=dx;state.el=clamp(state.el+dy,0,PI/2);redraw()};
 scene.onkeydown=e=>{
   const arrows={ArrowLeft:[-.10,0],ArrowRight:[.10,0],ArrowDown:[0,-.08],ArrowUp:[0,.08]};
   if(!arrows[e.key])return;
   e.preventDefault();rotate(...arrows[e.key])
 };
 let drag;
 scene.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   scene.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]
 };
 scene.onpointermove=e=>{
   if(!drag||!scene.hasPointerCapture(e.pointerId))return;
   const scale=4/scene.clientWidth;rotate((e.clientX-drag[0])*scale,(drag[1]-e.clientY)*scale);
   drag=[e.clientX,e.clientY]
 };
 scene.onlostpointercapture=()=>{drag=null};
 translate();refresh(true);
})();

