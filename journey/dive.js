// Drive the camera directly from page position. No autoplay or wheel interception.
(()=>{
 'use strict';
 const region=document.querySelector('#silicon');
 const get=sel=>region.querySelector(sel);
 const stage=get('.stage'),field=get('.field'),canvas=get('canvas'),still=get('.die-still');
 const legends=[...stage.querySelectorAll('.legend')],ruler=get('.ruler');
 const navigation=get('.scene-nav'),previous=get('.scene-prev'),nextScene=get('.scene-next'),status=get('.scene-current');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const ends=[1.25,2.94,5.39,12.7,Infinity],stops=[0,1.95,4.46,9.32,16.9];
 const positions=[0,3.8,8,12.4,16.9];
 const path=[[0,0],[2.5,1.24],[4.8,2.64],[7.5,4.1],[8.5,4.99],[10.2,6.4],[12.9,10],[14.8,13],[17,17]];
 function lensAt(x) {
   const n=path.findIndex(([k])=>x<=k);
   if(n<1)return 0;
   const [a,b]=path[n-1],[c,d]=path[n];
   return b+(d-b)*(x-a)/(c-a);
 }
 const clamp=n=>Math.min(Math.max(0,n),17);
 let camera=null,index=-1,at=0,raf=0,settle=0,drag=null,last=-1,loaded=false,sharp=true,err=false;
 function updateNavigation(){
   if(!navigation||index<0)return;
   previous.setAttribute('aria-disabled',String(index===0));
   nextScene.setAttribute('aria-disabled',String(index===legends.length-1));
   status.textContent=legends[index].firstElementChild.textContent;
 }
 function settings(){
   region.classList.toggle('manual',reduce.matches);
   updateNavigation();
   request(true);
 }
 function size(){
   const travel=Math.max(0,region.offsetHeight-stage.offsetHeight);
   const start=region.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(stage).top);
   return {travel,start};
 }
 function go(n){
   at=clamp(n);
   if(!reduce.matches){
     const {start,travel}=size();
     scrollTo({top:start+travel*at/17,behavior:'instant'});
   }
   request();
 }
 function request(full=false){
   if(full===true){sharp=true;last=-1}
   if(!raf)raf=requestAnimationFrame(paint);
 }
 function measure(pixels){
   const base=stage.clientWidth<760?51:88;
   const step=Math.pow(10,Math.floor(Math.log10(base/pixels)));
   const length=step*[1,2,5,10].sort((a,b)=>Math.abs(a*step*pixels-base)-Math.abs(b*step*pixels-base))[0];
   get('.ruler span').textContent=length<1?Math.round(length*1e3)+' nm':Math.round(length)+' µm';
   get('.ruler i').style.width=Math.round(length*pixels)+'px';
   ruler.hidden=false;
 }
 function paint(){
   raf=0;
   const {travel,start}=size(),y=scrollY-start;
   if(!reduce.matches&&travel)at=clamp(y*17/travel);
   const cursor=lensAt(at),next=ends.findIndex(v=>cursor<v);
   if(next!==index){
     index=next;stage.dataset.scene=index;
     legends.forEach((node,i)=>{node.hidden=i!==index});
     updateNavigation();
     if(!camera)still.src='/figures/cpu117/die-shot-'+index+'.webp?v=ic17';
   }
   if(!camera||y < -stage.clientHeight-50||y>travel+stage.clientHeight+45)return;
   const t=reduce.matches?stops[index]:cursor;
   if(Math.abs(last-t)<.001)return;
   last=t;
   try{
     const w=field.clientWidth,h=field.clientHeight;
     if(!w||!h)return;
     const ratio=Math.min(devicePixelRatio||1,(sharp?1600:1080)/Math.max(w,h),Math.sqrt((sharp?1650000:760000)/(w*h)));
     const width=Math.round(w*ratio),height=Math.round(h*ratio);
     if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
     measure(camera(t)*h/height);
     field.classList.add('ready');
     if(sharp)sharp=false;
     else{clearTimeout(settle);settle=setTimeout(()=>request(true),170)}
   }catch(e){fallback()}
 }
 function fallback(){
   camera=null;err=true;index=-1;field.classList.remove('ready');ruler.hidden=true;request(true);
 }
 async function loadModel(){
   if(loaded||err)return;
   loaded=true;
   if(!window.makeLens||!window.workshop||!window.WebGL2RenderingContext||navigator.connection?.saveData)return;
   try{
     const folder='/figures/cpu117/';
     window.loopImages={};
     await Promise.all([
       fetch(folder+'cell.json').then(response=>response.json()).then(c=>{window.cpuSection=c}),
       ...[['wide','die'],['mid','field'],['detail','detail']].map(async ([id,name])=>{
         const img=new Image();img.src=folder+name+'.png';await img.decode();window.loopImages[id]=img;
       })
     ]);
     canvas.width=Math.min(1600,field.clientWidth);
     camera=window.makeLens(canvas);request(true);
   }catch(e){fallback()}
 }
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();fallback()});
 canvas.addEventListener('webglcontextrestored',()=>{loaded=false;err=false;loadModel()});
 field.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,at,axis:null};
   field.setPointerCapture(e.pointerId);
 });
 field.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const x=e.clientX-drag.x,y=drag.y-e.clientY;
   if(!drag.axis){
     if(Math.abs(x)+Math.abs(y)<5)return;
     drag.axis=Math.abs(x)>=Math.abs(y)||e.pointerType==='touch'?'x':'y';
   }
   go(drag.at+17*(drag.axis==='x'?x/(field.clientWidth*.82):y/(field.clientHeight*.82)));
 });
 field.addEventListener('lostpointercapture',()=>{drag=null});
 function selectScene(i){
   if(i>=0&&i<positions.length&&i!==index)go(positions[i]);
 }
 previous?.addEventListener('click',()=>selectScene(index-1));
 nextScene?.addEventListener('click',()=>selectScene(index+1));
 navigation?.addEventListener('keydown',event=>{
   const target={ArrowLeft:index-1,ArrowDown:index-1,ArrowRight:index+1,ArrowUp:index+1,Home:0,End:positions.length-1}[event.key];
   if(target===undefined)return;
   event.preventDefault();
   selectScene(target);
 });
 window.addEventListener('scroll',()=>{if(!reduce.matches)request()},{passive:true});
 window.addEventListener('resize',()=>request(true));
 window.addEventListener('pageshow',()=>request(true));
 document.addEventListener('dive-language',settings);
 reduce.addEventListener?.('change',settings);
 settings();
 if('IntersectionObserver' in window){
   const io=new IntersectionObserver(entries=>{
     if(entries.some(entry=>entry.isIntersecting)){io.disconnect();loadModel()}
   },{rootMargin:'120px'});io.observe(stage)
 }else loadModel();
})();
