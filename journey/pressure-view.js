(function(){
 'use strict';
 const root='/figures/';
 let stop,block,lang;
 // 21 reduced traces from the same HFSS sweep as /figures/pressure-scan.json.
 const spectra=[{"trace":[0,1,56,1,88,4,101,9,106,14,114,31,122,114,128,582,131,189,134,93,142,28,150,13,158,7,174,3,203,1,389,0,643,2,730,8,754,13,778,23,794,37,810,63,818,86,826,121,837,203,851,366,853,366,856,344,867,212,875,151,886,100,894,77,910,50,918,41,934,30,963,19,1000,13],"minima":[[128,587],[852,367]]},{"trace":[0,0,77,2,101,7,109,13,114,21,120,46,125,106,128,227,131,794,133,329,136,138,142,44,150,17,158,9,171,4,206,1,376,0,643,2,730,8,762,16,778,24,794,39,802,51,810,68,821,108,834,197,846,361,850,379,862,233,870,163,878,118,891,76,902,55,910,45,931,29,965,17,1000,12],"minima":[[131,794],[849,379]]},{"trace":[0,1,58,1,91,5,98,8,106,15,114,36,117,58,122,151,126,708,128,314,131,132,134,69,139,33,142,23,150,11,158,6,166,4,198,1,590,1,698,5,738,11,762,20,778,31,789,45,802,74,810,105,821,181,835,380,838,393,854,189,862,132,870,96,878,73,894,46,918,27,950,16,1000,10],"minima":[[126,709],[838,394]]},{"trace":[0,0,66,1,99,5,106,8,114,15,122,37,125,62,130,168,133,493,139,115,142,62,150,21,155,13,163,7,179,3,205,1,590,1,706,6,742,13,757,19,768,26,786,47,794,64,805,105,818,203,830,400,832,407,834,398,843,246,851,164,859,115,870,75,886,46,907,28,926,20,950,14,1000,9],"minima":[[134,520],[832,407]]},{"trace":[0,0,59,1,93,5,106,13,114,31,117,48,122,118,125,268,126,493,128,463,131,166,134,83,142,25,147,15,155,8,166,4,200,1,405,0,635,2,691,5,722,9,741,14,762,25,778,42,786,57,794,80,802,116,813,212,826,430,829,411,838,238,846,157,854,110,867,68,883,42,894,32,910,23,947,13,1000,8],"minima":[[127,512],[826,433]]},{"trace":[0,0,66,1,96,4,106,8,114,14,122,35,125,57,130,147,134,612,139,132,142,69,147,33,150,23,158,11,166,6,174,4,206,1,586,1,699,6,728,11,746,17,754,22,770,36,781,54,789,76,797,111,802,142,810,224,822,435,838,184,846,125,859,74,870,51,878,41,886,33,901,24,920,17,944,12,1000,7],"minima":[[134,613],[822,436]]},{"trace":[0,0,61,1,90,4,106,13,114,29,122,110,128,477,131,170,134,84,142,25,147,15,155,8,171,3,198,1,410,0,630,2,709,8,733,14,752,24,765,37,778,62,786,89,794,134,805,264,814,472,818,422,822,305,830,187,838,125,846,88,854,65,862,50,875,35,886,27,901,20,941,11,1000,7],"minima":[[127,490],[815,472]]},{"trace":[0,0,62,1,98,6,109,14,117,34,122,74,125,146,130,523,131,296,136,89,142,32,147,18,158,7,174,3,200,1,293,0,629,2,706,8,730,14,746,22,762,38,773,59,781,85,789,129,794,169,802,283,810,475,819,282,827,174,838,101,846,73,854,55,862,43,872,33,888,23,907,16,926,12,1000,6],"minima":[[129,525],[810,477]]},{"trace":[0,0,67,1,96,4,107,8,114,14,120,29,125,59,130,161,134,440,139,111,142,59,147,29,150,20,158,10,171,4,203,1,582,1,690,6,717,11,738,19,755,34,770,61,778,89,786,137,794,225,805,488,814,277,822,169,830,113,838,79,843,66,859,39,870,29,890,19,931,10,1000,6],"minima":[[134,462],[805,490]]},{"trace":[0,0,69,1,101,5,114,14,120,28,125,59,130,161,133,433,139,109,144,45,147,29,155,12,171,4,203,1,581,1,688,6,714,11,738,21,754,37,765,58,773,85,781,130,786,174,794,303,798,449,802,515,806,370,814,209,822,133,830,91,838,66,854,39,862,31,886,18,933,9,1000,5],"minima":[[134,452],[801,516]]},{"trace":[0,0,66,1,94,4,106,9,114,18,117,26,122,53,125,96,131,467,134,189,139,66,142,39,147,21,155,10,174,3,200,1,578,1,685,6,714,12,733,20,749,35,762,59,770,87,778,134,786,222,789,281,797,535,806,279,811,202,819,129,830,77,838,57,848,41,859,30,877,20,901,13,928,9,1000,5],"minima":[[131,467],[797,539]]},{"trace":[0,0,62,1,91,4,106,11,114,26,122,92,128,450,134,92,142,26,152,10,166,4,197,1,411,0,621,2,694,8,717,14,733,23,746,36,754,50,762,71,770,108,778,174,786,312,792,559,794,568,798,370,806,204,814,129,822,88,830,63,846,37,854,30,874,19,894,13,922,9,1000,5],"minima":[[128,450],[793,573]]},{"trace":[0,0,64,1,93,4,109,13,117,32,122,69,125,136,130,434,134,123,139,49,144,25,152,11,163,5,198,1,410,0,618,2,690,8,712,14,730,24,746,44,754,63,762,94,770,150,778,262,787,595,790,448,798,230,806,140,814,93,822,66,830,49,838,38,846,30,866,19,886,13,912,9,1000,4],"minima":[[129,435],[787,596]]},{"trace":[0,0,70,1,98,4,109,8,114,12,122,30,125,48,130,121,134,432,139,136,142,69,147,32,150,22,158,10,168,5,203,1,573,1,675,6,698,10,725,22,741,40,749,57,757,86,765,136,773,235,778,351,782,583,784,603,790,320,795,221,806,113,819,63,835,36,843,29,862,18,904,9,1000,4],"minima":[[135,433],[783,608]]},{"trace":[0,0,64,1,93,4,106,10,114,21,122,64,125,122,130,397,134,143,139,55,142,34,147,19,150,14,158,8,168,4,200,1,402,0,614,2,686,8,709,14,725,23,741,42,754,76,762,118,770,197,778,380,782,663,787,412,792,269,798,174,806,111,814,76,822,55,830,42,846,26,862,18,904,9,1000,4],"minima":[[130,399],[783,665]]},{"trace":[0,0,88,3,106,10,114,21,122,65,125,127,130,400,136,90,142,31,150,13,158,7,173,3,198,1,283,0,611,2,682,8,704,14,722,25,733,38,746,68,754,105,762,175,770,329,776,702,782,341,787,231,795,138,806,78,814,56,822,42,838,26,851,19,870,13,894,9,947,5,1000,4],"minima":[[130,400],[776,702]]},{"trace":[0,0,91,3,109,10,117,21,122,39,125,67,128,131,133,400,134,277,139,85,142,48,147,24,150,17,158,9,174,3,200,1,410,0,610,2,680,8,701,14,714,21,722,28,730,39,738,56,746,84,757,167,765,313,770,546,771,708,776,417,782,235,790,138,798,90,803,72,814,46,822,35,830,28,848,18,874,11,906,7,1000,4],"minima":[[133,400],[772,715]]},{"trace":[0,0,88,3,106,10,114,21,122,69,130,376,131,259,136,83,142,29,149,14,158,7,171,3,197,1,282,0,606,2,656,5,682,9,698,14,717,26,730,44,738,64,746,99,754,165,762,310,768,723,770,688,774,356,779,236,787,138,798,77,806,55,814,41,830,25,846,17,870,11,902,7,1000,4],"minima":[[129,378],[769,736]]},{"trace":[0,0,93,3,106,7,117,19,122,34,125,57,128,108,133,362,139,99,142,54,150,18,163,6,200,1,285,0,605,2,674,8,701,17,717,30,730,52,738,78,746,126,754,223,762,499,765,805,766,570,774,243,782,140,790,90,795,72,803,51,811,38,822,27,838,18,864,11,894,7,1000,3],"minima":[[133,369],[765,808]]},{"trace":[0,0,91,3,106,7,114,14,117,20,122,37,125,62,128,120,133,376,136,190,142,50,150,17,155,11,163,6,174,3,200,1,283,0,560,1,626,3,666,7,690,13,706,22,714,30,722,41,730,60,738,93,746,155,749,196,754,292,757,408,762,833,763,565,768,315,774,189,782,115,790,76,798,54,806,40,822,24,837,17,859,11,890,7,1000,3],"minima":[[133,376],[761,838]]},{"trace":[0,0,91,3,106,7,114,14,117,20,122,37,125,62,128,119,133,367,136,189,142,50,150,17,155,11,163,6,174,3,200,1,285,0,560,1,624,3,658,6,682,11,698,18,714,32,722,46,730,68,738,107,746,185,749,238,754,375,757,592,758,992,760,654,766,289,774,158,782,99,787,77,795,54,806,36,814,28,834,17,856,11,886,7,1000,3],"minima":[[133,368],[758,993]]}];
 // f2 - f1 from the interpolated minima, before rounding the plotted samples.
 const gaps=[9.055,8.979,8.891,8.729,8.742,8.596,8.588,8.510,8.397,8.346,8.329,8.312,8.219,8.112,8.160,8.081,7.986,7.990,7.891,7.856,7.820];
 function start(){
  const element=document.querySelector('[data-pressure-sweep]');
  if(!element||element===block&&lang===document.documentElement.lang)return;
  stop?.();block=element;lang=document.documentElement.lang;
  const en=lang.startsWith('en'),t=(zh,eng)=>en?eng:zh;
  const $=s=>element.querySelector(s);
  const ctl=new AbortController(),{signal}=ctl;
  const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal});
  const curr=t('HFSS 表面电流','HFSS surface current'),spec=t('HFSS 反射谱','HFSS spectrum');
  const modes=[t('参考模式','Reference'),t('感压模式','Sensing')];
  const X=x=>80+.52*x, Y=y=>97+.285*y;
  const path=trace=>'M'+trace.map((v,i)=>(i%2?Y(v):X(v)).toFixed(2)).join(' ');
  element.className='hf-sweep';
  element.innerHTML=`
   <figure class="hf-reference">
    <div class="hf-name"><strong>HFSS ${t("单元模型","unit cell")}</strong><span>P = 0 kPa</span></div>
    <a class="hf-window" style="display:block" href="/figures/hfss-cell.webp" target="_blank" rel="noopener">
     <img src="/figures/hfss-cell.webp" width="1200" height="900" alt="${t("HFSS 单元原图","HFSS cell export")}">
    </a>
    <figcaption><a href="/figures/hfss-cell.webp" target="_blank" rel="noopener">${t("单元原图","Unit cell")} ↗</a><a href="/figures/hfss-array.webp" target="_blank" rel="noopener">${t("阵列原图","Array")} ↗</a></figcaption>
   </figure>
   <figure>
    <div class="hf-name"><strong>${curr}</strong><span class="hf-mode">${modes[0]}</span></div>
    <div class="hf-window">
     <img class="hf-field-back" src="${root}hfss-cell.webp" alt="${t('HFSS 单元原图','HFSS cell export')}">
     <canvas class="hf-current" width="256" height="256" hidden role="img" aria-label="${curr}"></canvas>
     <div class="hf-colors" hidden>${t('强','High')}<i></i>${t('弱','Low')}</div>
    </div>
    <figcaption><span>${t('零载荷','Zero load')} · <span data-mode>21.10 GHz</span></span></figcaption>
   </figure>
   <figure>
    <div class="hf-name"><strong>${spec}</strong><span data-p>P = 0 kPa</span></div>
    <div class="hf-window">
     <svg class="hf-chart" hidden viewBox="0 0 640 480" role="img" aria-label="${spec}">
      <g text-anchor="end">${[0,10,20,30,40].map(n=>`<path stroke="#d4dcdb" d="M80 ${Y(n*25)}H600" stroke-width="1.5"/><text x="66" y="${Y(n*25)+9}">${n?'−'+n:0}</text>`).join('')}</g>
      <path stroke="#879699" stroke-width="1.8" fill="none" d="M80 85V382H607"/>
      <g text-anchor="middle">${[20,22,24,26,28,30,32].map(n=>`<path stroke="#879699" stroke-width="2" d="M${X((n-19.5)*80)} 382v8"/><text x="${X((n-19.5)*80)}" y="419">${n}</text>`).join('')}
       <text x="340" y="466">${t('频率','Frequency')} (GHz)</text><text x="46" y="61">dB</text>
       <text class="hf-gap" y="39" fill="#9c4b23"></text>
      </g>
      <path class="hf-span" fill="none" stroke="#ac5829" stroke-width="2.8"/>
      <g fill="none" stroke-width="4.6" stroke-linejoin="round"><path class="hf-base" stroke="#a5adae" stroke-dasharray="9 7"/><path class="hf-trace" stroke="#11595b"/></g>
      <circle r="7" fill="#0c5558"/><circle r="7" fill="#b55c2e"/>
     </svg>
    </div>
    <figcaption><span class="hf-dash">${t('零载荷','Unloaded')}</span><span class="hf-solid">${t('当前压力','Applied pressure')}</span></figcaption>
   </figure>`;
  const field=$('.hf-current'),plot=$('.hf-chart');
  let step=-1,angle=0,mode=0,previousMode=-1,pixels,elapsed=0;
  function show(n){
    if(step===n||signal.aborted)return;
    step=n;

    for(const el of element.querySelectorAll('[data-p]'))el.textContent=`P = ${n*2.75} kPa`;
    const {trace,minima}=spectra[n];
    $('.hf-trace').setAttribute('d',path(trace));
    const lo=X(minima[0][0]),hi=X(minima[1][0]);
    $('.hf-span').setAttribute('d',`M${lo} 81V61H${hi}V81`);
    $('.hf-gap').setAttribute('x',(lo+hi)/2);
    $('.hf-gap').textContent=`Δf = ${gaps[n].toFixed(3)} GHz`;
    plot.querySelectorAll('circle').forEach((dot,i)=>{
      dot.setAttribute('cx',X(minima[i][0]));dot.setAttribute('cy',Y(minima[i][1]))
    });
  }
  $('.hf-base').setAttribute('d',path(spectra[0].trace));
  show(0);
  plot.removeAttribute('hidden');
  // Only the unloaded design has complex current data. Reconstruct the
  // instantaneous magnitude for each of the two modes on its own phase clock.
  const src=new Image(),g=field.getContext('2d'),buf=g?.createImageData(256,256);
  const ramp=[[22,44,104],[22,102,175],[49,183,190],[146,215,170],[254,209,89],[244,120,51],[177,27,40]];
  const rgb=Array.from({length:256},(_,i)=>{
    const x=i/255*(ramp.length-1),k=Math.min(ramp.length-2,Math.floor(x));
    return ramp[k].map((v,j)=>Math.round(v+(ramp[k+1][j]-v)*(x-k)))
  });
  function paint(){
    if(!pixels)return;
    if(mode!==previousMode){
      previousMode=mode;$('.hf-mode').textContent=modes[mode];
      $('[data-mode]').textContent=mode?'30.16 GHz':'21.10 GHz';
      field.setAttribute('aria-label',curr+' · '+modes[mode]);
      buf.data.fill(0)
    }
    const co=Math.cos(angle*2),si=Math.sin(angle*2),dst=buf.data;
    for(const [j,r,b,c] of pixels[mode]){
      const amp=r*Math.sqrt(Math.max(0,.5*(1+b*co+c*si)));
      const color=rgb[Math.min(255,Math.round(255*Math.sqrt(amp)))];
      dst[j]=color[0];dst[j+1]=color[1];dst[j+2]=color[2];dst[j+3]=255
    }
    g.putImageData(buf,0,0)
  }
  if(g){
    src.onload=()=>{
      if(signal.aborted)return;
      const tmp=document.createElement('canvas');tmp.width=512;tmp.height=256;
      const ctx=tmp.getContext('2d');ctx.drawImage(src,0,0);
      pixels=[0,1].map(n=>{
        const data=ctx.getImageData(n*256,0,256,256).data,pts=[];
        for(let j=0;j<data.length;j+=4)if(data[j+3])pts.push([j,data[j]/255,(data[j+1]-128)/127,(data[j+2]-128)/127]);
        return pts
      });
      paint();field.hidden=false;$('.hf-colors').hidden=false;$('.hf-field-back').hidden=true
    };
    src.src=root+'hfss-field.png';
  }
  let raf=0,previous=0,visible=!document.hidden,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData;
  try{auto=auto&&sessionStorage.getItem('previewsPaused')!=='yes'}catch{}
  let inView=!window.IntersectionObserver;
  const watch=inView?null:new IntersectionObserver(rows=>{inView=rows[0].isIntersecting;schedule()});
  watch?.observe(element);
  function playing(){return auto&&!document.hidden&&visible&&inView}
  function schedule(){
    if(playing()&&!raf)raf=requestAnimationFrame(tick);
  }
  function tick(time){
    raf=0;if(!playing())return;
    if(time-previous>=42){
      elapsed+=previous?Math.min(time-previous,100):0;previous=time;
      const u=elapsed%11200;
      const level=Math.min(1,Math.max(0,(Math.min(u,11200-u)-600)/4400));
      show(Math.round(20*level));
      mode=Math.floor(elapsed/4000)%2;angle=elapsed*Math.PI/2000;paint()
    }
    schedule()
  }
  listen(document,'research-motion',e=>{visible=e.detail.visible;auto=e.detail.motion;schedule()});
  listen(document,'visibilitychange',()=>{visible=!document.hidden;schedule()});
  stop=()=>{ctl.abort();watch?.disconnect();cancelAnimationFrame(raf);};
  schedule()
 }
 document.addEventListener('sensor-refresh',start);
 new MutationObserver(start).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 start()
})();
