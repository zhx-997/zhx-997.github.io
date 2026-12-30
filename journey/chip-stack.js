// Area maps from the routed GDS, 768 x 768 bins in die coordinates.
// SKY130 HD 72/20, 71+70/20, 69+68/20. Nangate45 27+25+23/0,
// 21+19+17/0, 15+13+11/0. RGB channels normalized separately.
(()=>{
 'use strict';
 const host=document.querySelector('#layers[data-chip]');
 if(!host)return;
 const chip=host.dataset.chip, kwt=chip==='kwt';
 const cover=document.querySelector('[data-chip-cover="'+chip+'"]');
 const tx=(zh,en)=>'<span data-lang="zh">'+zh+'</span><span data-lang="en">'+en+'</span>';
 const css=document.createElement('style');
 css.textContent=`
 [data-chip-cover]{width:100%;aspect-ratio:1.48;background:#06070a;display:grid;align-items:center}
 [data-chip-cover] canvas{display:block;width:100%;height:auto}
 #layers[data-chip]{container-type:inline-size}
 #layers .cs-board{background:#fff;position:relative;isolation:isolate;aspect-ratio:1.55;overflow:hidden;border:1px solid #e9e8e3;color:#21201f}
 #layers .cs-image{position:absolute;inset:3% 0 3% auto;width:62%;background:white;pointer-events:none}
 #layers .cs-image canvas{display:block;width:100%;height:100%}
 #layers .cs-legend{position:absolute;left:4%;width:35.2%;top:19.9%;height:57%;display:grid;grid-template-rows:repeat(4,1fr)}
 #layers .cs-select{position:relative;text-align:left;color:#21201f;background:transparent;border:0;border-top:1px solid #a8a8a8;padding:0 8% 0 0;line-height:1.35;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;justify-content:center;gap:.32em}
 #layers .cs-select::after{content:"";position:absolute;right:-2px;top:-2px;width:4px;height:4px;border-radius:50%;background:#909090}
 #layers .cs-select strong{font-size:clamp(.92rem,1.72cqw,1.24rem);font-weight:600}
 #layers .cs-select small{font-size:clamp(.79rem,1.34cqw,1rem);color:#494e55}
 #layers .cs-select[aria-pressed=true],#layers .cs-select:hover,#layers .cs-select:focus-visible{color:#8a4518;border-color:#a95520}
 #layers .cs-select[aria-pressed=true]::after{background:#a95520}
 #layers .cs-select:focus-visible{outline:2px solid #a95520;outline-offset:3px}
 #layers .cs-note{display:flex;justify-content:space-between;align-items:baseline;gap:1em;flex-wrap:wrap;margin-bottom:1em}
 #layers .cs-note h2{margin:0}
 #layers .cs-note small{font-size:.84rem;color:#54575a}
 #layers .cs-foot{font-size:.88rem;line-height:1.6;color:#555;margin:12px 0 0}
 @container(max-width:705px){
 #layers .cs-board{aspect-ratio:auto;padding:2% 4% 4%}
 #layers .cs-image{position:relative;inset:auto;width:88%;margin:auto;aspect-ratio:1.02}
 #layers .cs-legend{position:static;width:auto;height:auto;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:none;gap:0 6%}
 #layers .cs-select{padding:.7em 0;justify-content:flex-start;min-height:72px}
 #layers .cs-select:after{display:none}
 #layers .cs-note{gap:6px}
 #layers .cs-select small{font-size:.78rem}
 }`;
 document.head.appendChild(css);
 const rows=kwt?[
 ['Stream72','Stream72','蜂鸟 E203 与 16 个乘加列','E203 and 16 MAC columns'],
 ['M9 · M8 · M7','M9 · M8 · M7','跨越整片的电源与地线','Power and ground across the die'],
 ['M6 · M5 · M4','M6 · M5 · M4','存储器上方的供电线与模块间连线','Power over memory and block routing'],
 ['M3 · M2 · M1','M3 · M2 · M1','标准单元与相邻引脚间的布线','Cell and pin connections']
 ]:[
 ['CPU117','CPU117','七级流水线处理器','Seven-stage RISC-V processor'],
 ['M5','M5','横跨核心区的电源与地线','Horizontal power and ground rails'],
 ['M4 · M3','M4 · M3','纵向供电线与跨区信号线','Vertical power straps and longer nets'],
 ['M2 · M1','M2 · M1','连接相邻的逻辑单元','Short connections between cells']
 ];
 const note=kwt?tx('取自 Stream72 整机的 Nangate45 版图，按 M1 至 M9 分组。公开 SRAM 宏仅含抽象接口，图中未显示存储阵列内部结构。','Selected layers M1–M9 of the Stream72 SoC in Nangate45. The public SRAM macros omit the internals of the memory arrays.'):tx('取自七级版 CPU117 的 SKY130 HD 版图，按 M1 至 M5 分组。','Layers M1–M5 of the seven-stage CPU117 layout in SKY130 HD.');
 host.innerHTML='<div class="cs-note"><h2>'+tx('芯片内部','Inside the chip')+'</h2><small>'+tx('选择图层查看布线','Select a layer to inspect its routing')+'</small></div><div class="cs-board"><div class="cs-image"><canvas aria-hidden="true"></canvas></div><div class="cs-legend">'+rows.map(([a,b,c,d],i)=>'<button type="button" class="cs-select" aria-pressed="'+(i===0)+'"><strong>'+tx(a,b)+'</strong><small>'+tx(c,d)+'</small></button>').join('')+'</div></div><div class="cs-foot">'+note+' '+tx('颜色表示走线密度，层间距作了放大。','Colors show routing density. Vertical spacing is exaggerated.')+'</div>';
 const canvas=host.querySelector('canvas'), buttons=[...host.querySelectorAll('button')];
 const make=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const img=new Image();
 let maps,choice=0,hover=-1,current=[1,1,1,1],raf;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function extract(){
  const w=img.width,m=make(w),ctx=m.getContext('2d');
  ctx.drawImage(img,0,0);
  const raw=ctx.getImageData(0,0,w,w).data;
  return [0,1,2,3].map(k=>{
    const layer=make(w),g=layer.getContext('2d'),data=g.createImageData(w,w),p=data.data;
    for(let i=0;i<raw.length;i+=4){
     const a=raw[i]/255,b=raw[i+1]/255,c=raw[i+2]/255;
     if(k){
       const t=raw[i+k-1]/255;
       p[i]=12;p[i+1]=20;p[i+2]=30;p[i+3]=Math.min(255,360*t);
     }else if(kwt){
       p[i]=4+46*a+218*b+13*c;p[i+1]=9+55*a+30*b+193*c;p[i+2]=17+138*a+107*b+149*c;p[i+3]=255;
     }else{
       const x=(i/4%w)/w,y=Math.floor(i/4/w)/w;
       const phase=8.2*(x*.55+y),shine=1-.45*Math.abs(x+y-.9);
       for(let j=0;j<3;j++){
        const tint=1+.33*Math.sin(phase-j*2);
        p[i+j]=53+(a*38+b*74+c*91)*tint*shine;
       }
       p[i+3]=255;
     }
    }
    g.putImageData(data,0,0);return layer;
  })
 }
 const drawPlate=(g,k,x,y,w,h,v,focus,front=false)=>{
   const depth=(k?3:front?15:10)*w/1000;
   g.save();
   g.globalAlpha=v;
   const draw=(delta,face)=>{
    g.save();g.transform(w*.666,-h*.285,w*.334,h*.715,x,y+delta);
    if(!face){g.fillStyle=k?'#aab4be':'#24282f';g.fillRect(0,0,1,1)}
    else{
      if(k===0){g.fillStyle=kwt?'#202934':'#55585a';g.fillRect(0,0,1,1)}
      else {
       g.fillStyle=focus?'#fdfaf4':k===3?'#dee1e4':'rgba(237,241,246,.70)';
       g.fillRect(0,0,1,1)
      }
      const edge=k===0?.013:0;
      g.imageSmoothingQuality='high';g.drawImage(maps[k],edge,edge,1-2*edge,1-2*edge);
      g.strokeStyle=focus?'#a95520':k?'#48515a':'#757a80';g.lineWidth=(focus?1.7:.65)/Math.max(w/2,160);g.strokeRect(0,0,1,1);
      if(k===0){
       g.strokeStyle='#070a0e';g.lineWidth=.004;g.strokeRect(.011,.011,.978,.978);
       g.strokeStyle='#ffffff65';g.lineWidth=.001;g.strokeRect(.015,.015,.97,.97)
      }
    }
    g.restore()
   };
   if((k===0||k===3)&&v>.95){
    for(let n=depth;n>0;n--)draw(n,false)
   }
   draw(0,true);g.restore();
 };
 function render(){
  const W=canvas.width,H=canvas.height,g=canvas.getContext('2d');
  g.fillStyle='#fff';g.fillRect(0,0,W,H);
  const active=hover<0?choice:hover;
  const light=g.createRadialGradient(W*.51,H*.74,0,W*.51,H*.74,W*.47);
  light.addColorStop(0,'#3742534d');light.addColorStop(1,'#37425300');
  g.save();g.scale(1,.48);g.translate(0,H*.95);g.fillStyle=light;g.fillRect(0,0,W,H*2);g.restore();
  for(let k=3;k>=0;k--){
   const selected=active===k&&active>0;
   const base=H*(.18+k*.151);
   drawPlate(g,k,W*.018,base,W*.946,H*.50,current[k],selected)
  }
 }
 function animate(){
  if(!maps)return;
  const target=hover<0?choice:hover;
  const strength=[1,.84,.84,1];
  let more=false;
  current=current.map((v,i)=>{
   const end=target===0?strength[i]:target===i?1:.095;
   if(reduce.matches||Math.abs(end-v)<.015)return end;
   more=true;return v+(end-v)*.23;
  });
  render();raf=more?requestAnimationFrame(animate):0
 }
 function refresh(){if(!raf)animate()}
 buttons.forEach((button,i)=>{
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=i;refresh()}});
  button.addEventListener('pointerleave',()=>{hover=-1;refresh()});
  button.addEventListener('click',()=>{
   choice=i;hover=-1;
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(choice===j)));refresh()
  })
 });
 canvas.width=1260;canvas.height=1230;
 const fail=()=>{
  host.hidden=true;
  if(cover){const src=kwt?'/figures/routing.png':'/figures/cpu117/view0.webp';cover.innerHTML='<img style="width:100%;height:100%;object-fit:contain" alt="" src="'+src+'">'}
 };
 img.onload=()=>{
   try{
    maps=extract();refresh();
    if(cover){
     const plate=make(1480,1000),g=plate.getContext('2d');
     g.fillStyle='#06070a';g.fillRect(0,0,plate.width,plate.height);
     drawPlate(g,0,129,361,1222,702,1,false,true);
     plate.setAttribute('aria-hidden','true');cover.replaceChildren(plate)
    }
   }catch(e){console.warn('Layout display unavailable',e);fail()}
 };
 img.onerror=fail;
 img.src='/figures/'+chip+'-metal.png';
})();
