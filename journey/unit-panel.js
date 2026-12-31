import './unit18.js?v=paired21';

let release;
function mount(){
  const element=document.querySelector('[data-pressure-sweep]');
  const original=element?.querySelector('.hf-reference');
  const reading=element?.querySelector('[data-p]');
  if(!original || !reading)return;
  release?.();
  const root='/figures/',en=document.documentElement.lang.startsWith('en');
  const t=(zh,eng)=>en?eng:zh;
  const move=t('拖动旋转 · 滚轮或双指缩放','Drag to rotate · Scroll or pinch to zoom');
  const reset=t('复位','Reset'),expand=t('放大','Enlarge'),close=t('收起','Close');
  const title=t('双环与微金字塔','Split rings & micro-pyramids');
  const ctl=new AbortController(),{signal}=ctl;
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal});
  const box=document.createElement('template');
  box.innerHTML=`<figure class="hf-object">
    <div class="hf-name"><strong>${title}</strong><span data-p></span></div>
    <div class="hf-window">
     <img src="${root}hfss-cell.webp" width="1200" height="900" alt="${t('HFSS 单元原图','HFSS cell export')}">
     <canvas class="hf-unit" width="1200" height="900" tabindex="0" role="img" aria-label="${title} · ${move}" hidden></canvas>
     <svg class="hf-axis" aria-hidden="true" viewBox="-48 -48 96 96">${['#b55737','#218255','#2b61ae'].map((color,i)=>`<g fill="${color}"><line stroke="${color}" stroke-width="2.4"/><text text-anchor="middle">${'xyz'[i]}</text></g>`).join('')}</svg>
     <button type="button" class="hf-large" title="${expand}" aria-label="${expand}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15"/></svg></button>
    </div>
    <figcaption class="hf-views">
     <button type="button" data-view="cell" aria-pressed="true">${t('完整单元','Full cell')}</button>
     <button type="button" data-view="split" aria-pressed="false">${t('分层','Explode')}</button>
     <button type="button" data-view="pair" aria-pressed="false">${t('微塔特写','One pair')}</button>
     <button type="button" class="hf-reset">${reset}</button>
    </figcaption>
   </figure>`;
  const fig=box.content.firstElementChild;
  const $=s=>fig.querySelector(s);
  const canvas=$('.hf-unit'),big=$('.hf-large');
  const model=window.makePressureUnit(canvas,signal);
  canvas.title=move;
  const views=fig.querySelectorAll('[data-view]');
  for(const option of views)listen(option,'click',()=>{
    for(const v of views)v.setAttribute('aria-pressed',String(v===option));
    model.select(option.dataset.view);
    canvas.setAttribute('aria-label',title+' · '+option.textContent+' · '+move)
  });
  const label=$('[data-p]');
  // Follow the existing pressure readout. No second clock or separate data series.
  function update(){
    const value=reading.textContent;
    const n=Math.round(Number.parseFloat(value.split('=')[1])/2.75);
    if(!(n>=0&&n<=20))return;
    label.textContent=value;
    model.load(n);

  }
  update();
  const observe=new MutationObserver(update);
  observe.observe(reading,{childList:true,characterData:true,subtree:true});
  $('img').hidden=true;
  canvas.hidden=false;
  listen($('.hf-reset'),'click',model.reset);
  original.replaceWith(fig);
  const dialog=document.createElement('dialog');
  dialog.className='hf-popup';dialog.setAttribute('aria-label',title);element.append(dialog);
  const slot=document.createElement('div');slot.className='hf-space';slot.setAttribute('aria-hidden','true');
  function zoomView(open){
    if(open){slot.style.height=fig.offsetHeight+'px';fig.replaceWith(slot);dialog.append(fig);dialog.showModal()}else{slot.replaceWith(fig);dialog.close()}
    big.title=open?close:expand;big.setAttribute('aria-label',big.title);
    big.querySelector('path').setAttribute('d',open?'M5 5L19 19M5 19L19 5':'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15');
    if(open)canvas.focus({preventScroll:true});else big.focus({preventScroll:true});
  }
  listen(big,'click',()=>zoomView(!dialog.open));
  listen(dialog,'cancel',e=>{e.preventDefault();zoomView(false)});
  listen(dialog,'click',e=>{if(e.target===dialog)zoomView(false)});
  const more=document.querySelector('#sensor a[href*="/pressure/"][href$="#play"]');
  if(more)more.textContent=t('三维模型','3D model');
  release=()=>{ctl.abort();observe.disconnect();dialog.close();dialog.remove()};
}
function refresh(){queueMicrotask(mount)}
document.addEventListener('sensor-refresh',refresh);
new MutationObserver(refresh).observe(document.documentElement,{attributeFilter:['lang']});
mount();
