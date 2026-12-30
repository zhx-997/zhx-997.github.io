// CPU117 · 50 µm GDS window. XY is measured, Z is schematic.
// Each entry encodes successive [x0,y0,x1,y1] rectangles in nm (little-endian uint16).
// M1, via, M2, via2, M3, via3, M4, via4, M5. The vertical position of each
// endpoint depends on its own layer so that vias stretch as the stack opens.
(()=>{
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const palette=['#263342','#dee3eb','#586779','#bbc6dc','#364d7d','#889dcc','#24499a','#244789','#0b3fc3'];
const rgb=color=>[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
const points=[[-25,-25],[25,-25],[25,25],[-25,25]];
const speak=(zh,en)=>document.documentElement.lang==='en'?en:zh;
const shape=(src)=>{
 const t=[.18,.17,.24,.27,.48],z=[0,.55,1.13,1.82,2.65];
 const layers=[{b:-1.36,t:-.16,i:0,j:0,color:'#d2dae2',rects:[[-25,-25,25,25]]}];
 src.boxes.forEach((encoded,n)=>{
  const raw=Uint8Array.from(atob(encoded),s=>s.charCodeAt(0));
  const view=new DataView(raw.buffer),rects=[];
  for(let k=0;k<raw.length;k+=8)rects.push([0,2,4,6].map(d=>view.getUint16(k+d,true)/1000-25));
  const i=n>>1,j=i+(n%2);
  layers.push({b:z[i]+(i===j?0:t[i]),t:z[j]+(i===j?t[j]:0),i,j,color:palette[n],rects});
 });
 return layers;
};
// Draw the boxes once into a vertex buffer. A changing view costs just one draw.
function gpu(canvas,layers){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true});
 if(!gl)return;
 const program=gl.createProgram();
 function add(kind,shaderSource){
  const shader=gl.createShader(kind);gl.shaderSource(shader,shaderSource);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 add(gl.VERTEX_SHADER,`attribute vec4 pos;
 attribute vec3 ink;
 uniform float gap;
 uniform vec3 right,up,depth;
 uniform vec2 offset,scale;
 varying lowp vec3 color;
 void main(){
   vec3 p=vec3(pos.xy,pos.z-0.88+(pos.w-2.)*gap);
   gl_Position=vec4(offset+scale*vec2(dot(p,right),dot(p,up)),dot(p,depth)*.018,1.);
   color=ink;
 }`);
 add(gl.FRAGMENT_SHADER,'precision mediump float; varying lowp vec3 color;void main(){gl_FragColor=vec4(color,1.);}');
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const data=new Float32Array(layers.reduce((a,l)=>a+l.rects.length,0)*36*7);
 let q=0;
 for(const {b,t,i,j,rects,color} of layers){
  const [r,g,blue]=rgb(color).map(v=>v/255);
  for(const [x,y,X,Y] of rects){
   const face=(a,B,c,d,f)=>{
    for(const v of [a,B,c,a,c,d]){
     data[q++]=v&1?X:x;data[q++]=v&2?Y:y;data[q++]=v&4?t:b;
     data[q++]=v&4?j:i;data[q++]=r*f;data[q++]=g*f;data[q++]=blue*f;
    }
   };
   face(0,1,3,2,.63);face(0,1,5,4,.58);face(2,3,7,6,.81);
   face(0,2,6,4,.73);face(1,3,7,5,.52);face(4,5,7,6,1.08);
  }
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
 for(const [name,size,offset] of [['pos',4,0],['ink',3,16]]){
  const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,28,offset);
 }
 gl.enable(gl.DEPTH_TEST);gl.clearColor(1,1,1,1);
 const loc=k=>gl.getUniformLocation(program,k);
 return ({c,s,h,v,gap,cx,cy,scale,w,H})=>{
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(loc('gap'),gap);gl.uniform3f(loc('right'),c,-s,0);gl.uniform3f(loc('up'),s*v,c*v,h);
  gl.uniform3f(loc('depth'),s*h,c*h,-v);
  gl.uniform2f(loc('scale'),2*scale/w,2*scale/H);gl.uniform2f(loc('offset'),2*cx/w-1,1-2*cy/H);
  gl.drawArrays(gl.TRIANGLES,0,q/7);
 };
}
// Orthographic canvas renderer for browsers without WebGL. Batch coplanar faces.
function software(canvas,layers){
 const ctx=canvas.getContext('2d',{alpha:false});
 return ({gap,c,s,v,project,w,H,dpr})=>{
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='white';ctx.fillRect(0,0,w,H);
  for(const {b,t,i,j,rects,color} of (v>=0?layers:layers.slice().reverse())){
   const low=b+i*gap,high=t+j*gap;
   const shade=rgb(color);
   for(let face=0;face<3;face++){
    const f=[.63,.78,v>=0?1.08:.65][face];
    ctx.fillStyle='rgb('+shade.map(n=>Math.round(n*f)).join(',')+')';ctx.beginPath();
    for(const [x,y,X,Y] of rects){
     const u=s>0?x:X,r=c>0?y:Y,z=v>=0?high:low;
     const corners=face===0?[[x,r,low],[X,r,low],[X,r,high],[x,r,high]]:
      face===1?[[u,y,low],[u,Y,low],[u,Y,high],[u,y,high]]:
       [[x,y,z],[X,y,z],[X,Y,z],[x,Y,z]];
     for(let k=0;k<4;k++){
      const pt=project(...corners[k]);if(!k)ctx.moveTo(...pt);else ctx.lineTo(...pt);
     }
     ctx.closePath();
    }
    ctx.fill();
   }
  }
 };
}
class CpuStack extends HTMLElement{
 async connectedCallback(){
  if(this.started)return;this.started=true;
  try{
   const res=await fetch('/figures/cpu117-layers.json');
   if(!res.ok)throw Error(res.status);
   const layers=shape(await res.json());
   this.setup(layers);
  }catch(err){console.warn('CPU117 viewer',err)}
 }
 setup(layers){
  let canvas=document.createElement('canvas'),render;
  try{render=gpu(canvas,layers)}catch{canvas=document.createElement('canvas')}
  if(!render)render=software(canvas,layers);
  const host=document.createElement('div');
  host.className='stack-ui';
  host.innerHTML=`<div class="orbit" tabindex="0" role="group">
    <canvas class="keylines" aria-hidden="true"></canvas>
    <button class="enlarge-stack" type="button" aria-haspopup="dialog">
     <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>
    </button>
   </div>
   <div class="stack-tools">
    <button class="spread" type="button"></button>
    <input type="range" min="0" max="100" value="78" step="1">
    <button class="smaller" type="button">−</button>
    <button class="larger" type="button">+</button>
    <button type="button" class="reset"></button>
   </div>
   <span class="stack-note"></span>`;
  const find=s=>host.querySelector(s),box=find('.orbit'),overlay=find('.keylines'),ctx=overlay.getContext('2d');
  const slider=find('input'),expand=find('.enlarge-stack'),spread=find('.spread');
  canvas.setAttribute('aria-hidden','true');box.prepend(canvas);
  let angle=.66,elevation=.47,zoom=1,gap=5.07,dx=0,dy=0,frame=0,step=0;
  const panel=document.createElement('dialog');panel.className='wide-stack';document.body.append(panel);
  const home=this;
  function names(){
   const wide=panel.open;
   const label=(el,t)=>{el.setAttribute('aria-label',t);el.title=t};
   label(expand,wide?speak('关闭大图','Close viewer'):speak('放大查看三维布线','Open larger 3D view'));
   label(find('.smaller'),speak('缩小','Zoom out'));label(find('.larger'),speak('放大','Zoom in'));
   label(box,speak('CPU117 三维布线。方向键旋转，加减键缩放，Home 复位。','CPU117 in 3D. Arrow keys rotate, plus and minus zoom, Home resets.'));
   panel.setAttribute('aria-label',speak('CPU117 三维布线','CPU117 in 3D'));
   label(slider,speak('爆炸图层间距','Exploded view spacing'));
   spread.textContent=gap>.03?speak('合拢','Collapse'):speak('展开','Explode');
   find('.reset').textContent=speak('复位','Reset');
   find('.stack-note').textContent=speak('50 × 50 µm · 拖动旋转，滚轮或双指缩放 · 层距示意','50 × 50 µm · Drag to rotate, scroll or pinch to zoom · Schematic spacing');
  }
  function draw(){
   frame=0;
   const w=box.clientWidth,H=box.clientHeight;
   if(!w||!H)return;
   const dpr=Math.min(3,Math.max(1,Math.min(2000/w,Math.max(devicePixelRatio,w>650?1.45:2.4))));
   for(const cv of [canvas,overlay]){
    const W=Math.round(w*dpr),h=Math.round(H*dpr);
    if(cv.width!==W||cv.height!==h){cv.width=W;cv.height=h}
   }
   const c=Math.cos(angle),s=Math.sin(angle),v=Math.sin(elevation),h=Math.cos(elevation);
   const scale=zoom*Math.min((w-45)/71,(H-13)/Math.max(55,71*Math.abs(v)+(4*gap+4.5)*h));
   const cx=w*.476+dx,cy=H*.506+dy;
   const project=(x,y,z)=>[cx+(x*c-y*s)*scale,cy-((x*s+y*c)*v+(z-.88-2*gap)*h)*scale];
   render({c,s,v,h,cx,cy,scale,project,gap,w,H,dpr});
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,H);
   if(gap<.25)return;
   const mark=points.map(([x,y])=>project(x,y,0)[0]);
   const right=mark.indexOf(Math.max(...mark));
   const levels=layers.filter((l,i)=>i%2).map(l=>l.t+l.j*gap);
   const labelSize=w<400?10.5:12;
   for(let i=0;i<5;i++){
    const pts=points.map(([x,y])=>project(x,y,levels[i]));
    ctx.lineWidth=.72;ctx.strokeStyle=i>2?'#31539b99':'#79859a90';ctx.beginPath();
    for(const p of pts)ctx.lineTo(...p);
    ctx.closePath();ctx.stroke();
    const [x,y]=pts[right];
    if(x>w-29||x<0||y<8||y>H-8||(levels[1]-levels[0])*h*scale<labelSize+1)continue;
    ctx.strokeStyle='#8b98aa';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8,y);ctx.stroke();
    ctx.fillStyle=palette[2*i];ctx.font='500 '+labelSize+'px Arial,sans-serif';ctx.fillText('M'+(i+1),x+10,y+3.6);
   }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
  function reset(){cancelAnimationFrame(step);angle=.66;elevation=.47;zoom=1;dx=dy=0;setGap(5.07)}
  function fit(){dx=clamp(dx,-box.clientWidth*.46,box.clientWidth*.46);dy=clamp(dy,-box.clientHeight*.46,box.clientHeight*.46);schedule()}
  function turn(x,y){angle+=x*.01;elevation=clamp(elevation+y*.009,-1.56,1.56);schedule()}
  function magnify(f,x=0,y=0){
   const next=clamp(zoom*f,.52,7);
   dx=x-(x-dx)*next/zoom;dy=y-(y-dy)*next/zoom;zoom=next;fit();
  }
  function setGap(g){const changed=(gap>.03)!==(g>.03);gap=g;slider.value=Math.round(g/6.5*100);if(changed)names();schedule()}
  slider.oninput=()=>{cancelAnimationFrame(step);setGap(slider.value*.065)};
  spread.onclick=()=>{
   cancelAnimationFrame(step);
   const from=gap,to=gap>.03?0:5.07,t=performance.now();
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)return setGap(to);
   function animate(now){
    const u=clamp((now-t)/450,0,1);
    setGap(from+(to-from)*u*u*(3-2*u));
    if(u<1)step=requestAnimationFrame(animate);
   }
   step=requestAnimationFrame(animate);
  };
  find('.larger').onclick=()=>magnify(1.27);find('.smaller').onclick=()=>magnify(1/1.27);
  find('.reset').onclick=reset;
  const pointers=new Map();
  const dist=()=>{const [a,b]=pointers.values();return Math.hypot(a[0]-b[0],a[1]-b[1])||1};
  box.onpointerdown=e=>{
   if(e.target.closest('button')||e.button!==0)return;
   box.focus({preventScroll:true});box.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY]);
  };
  box.onpointermove=e=>{
   if(!pointers.has(e.pointerId))return;
   const [x,y]=pointers.get(e.pointerId),r=pointers.size===2?dist():0;
   pointers.set(e.pointerId,[e.clientX,e.clientY]);
   const u=e.clientX-x,v=e.clientY-y;
   if(r){magnify(dist()/r);dx+=u/2;dy+=v/2;fit()}
   else if(e.shiftKey){dx+=u;dy+=v;fit()}
   else turn(u,v);
  };
  box.onlostpointercapture=box.onpointercancel=box.onpointerup=e=>pointers.delete(e.pointerId);
  box.addEventListener('wheel',e=>{
   if(!panel.open&&!e.ctrlKey&&((zoom<=.52&&e.deltaY>0)||(zoom>=7&&e.deltaY<0)))return;
   e.preventDefault();
   const r=box.getBoundingClientRect();
   magnify(Math.exp(clamp(-e.deltaY*(e.deltaMode ? .034 : .0018),-.45,.45)),e.clientX-r.left-r.width*.476,e.clientY-r.top-r.height*.506);
  },{passive:false});
  box.ondblclick=e=>{if(!e.target.closest('button'))reset()};
  box.onkeydown=e=>{
   if(e.target!==box)return;
   const keys={ArrowLeft:()=>turn(-12,0),ArrowRight:()=>turn(12,0),ArrowUp:()=>turn(0,10),ArrowDown:()=>turn(0,-10),'+':()=>magnify(1.25),'=':()=>magnify(1.25),'-':()=>magnify(.8),Home:reset,Escape:()=>panel.open?panel.close():box.blur()};
   if(Object.hasOwn(keys,e.key)){keys[e.key]();e.preventDefault()}
  };
  function switched(){dx=dy=0;names();schedule();document.dispatchEvent(new Event('stackmode'))}
  expand.onclick=()=>{
   if(panel.open)return panel.close();
   home.style.minHeight=home.offsetHeight+'px';
   panel.append(host);panel.showModal();switched();box.focus({preventScroll:true});
  };
  panel.onclick=e=>{if(e.target===panel)panel.close()};
  panel.onclose=()=>{home.append(host);home.style.minHeight='';switched();expand.focus({preventScroll:true})};
  new MutationObserver(names).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  new ResizeObserver(schedule).observe(box);
  canvas.addEventListener('webglcontextlost',e=>{
   e.preventDefault();const next=document.createElement('canvas');canvas.replaceWith(next);canvas=next;render=software(canvas,layers);schedule()
  });
  home.append(host);names();draw();home.classList.add('ready');
 }
}
customElements.define('cpu-stack',CpuStack);
})();
