'use strict';
module.exports=function({text,overview,play}){
 const t=(zh,en)=>text(en,zh);
 return `<section id="publication">
  <h2>${t('科研成果','Publication')}</h2>
  <h3 lang="en" class="paper-title">A Passive Dual-Mode Differential Pressure Sensor Based on a Micro-Pyramid PDMS Spacer</h3>
  <p class="byline-sensor"><strong>Hao Xuan Zeng</strong>, Mei Song Tong　·　PIERS 2027　·　${t('韩国大田','Daejeon, South Korea')}　·　<b>${t('摘要已接收','Abstract accepted')}</b></p>
 </section>
 ${overview}
 ${play}
 <section id="readout">
   <h2>${t('用两个反射谷读出压力','Reading pressure from two reflection dips')}</h2>
   <div class="readout">
    <figure>
     <svg viewBox="0 0 606 338" role="img" aria-label="反射谱趋势示意 / Qualitative reflection response">
      <defs><marker id="tip" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L8 4 0 8Z" fill="#343b3a"/></marker></defs>
      <path d="M49 53V278H568" fill="none" stroke="#7b878e" stroke-width="1.5"/>
      <g font-family="InterTight, sans-serif" font-size="18" fill="#425052">
       <text x="48" y="35" data-lang="zh">反射幅度</text><text x="48" y="35" data-lang="en">Reflection amplitude</text>
       <text x="565" y="315" data-lang="zh" text-anchor="end">频率 →</text><text x="565" y="315" data-lang="en" text-anchor="end">Frequency →</text>
       <text id="low" x="162" y="251" text-anchor="middle" fill="#166a70">f<tspan baseline-shift="sub" font-size="13">L</tspan></text>
       <text id="high" x="454" y="251" text-anchor="middle" fill="#98472d">f<tspan baseline-shift="sub" font-size="13">H</tspan></text>
       <text id="delta" x="308" y="152" text-anchor="middle" fill="#303736">Δf</text>
      </g>
      <path id="original" stroke="#acb4b5" fill="none" stroke-width="2.5" stroke-dasharray="5 7"/>
      <path id="dips" stroke="#223d48" fill="none" stroke-width="3.6"/>
      <path id="span-f" d="M179 164H437" stroke="#343b3a" stroke-width="1.5" marker-start="url(#tip)" marker-end="url(#tip)"/>
      <circle cx="162" cy="216" r="6.6" fill="#166a70"/>
      <circle id="marker-f" cx="454" cy="216" r="6.6" fill="#aa532e"/>
     </svg>
     <figcaption>${t('定性示意。虚线为初始位置，实线随受压程度变化。','Qualitative illustration. The dashed curve marks the initial state. The solid curve follows compression.')}</figcaption>
    </figure>
    <div>
     <div class="notation">Δf = f<sub>H</sub> − f<sub>L</sub></div>
     <p>${t('拖动滑杆，观察两个谷底之间的距离。随着间隔层压缩，右侧谷底向左移，频差减小。左侧的低频模式受镜像电流补偿，频率变化较小。','Move the slider and watch the distance between the dips. As the spacer compresses, the right dip moves left and the gap narrows. Image-current compensation keeps the lower mode relatively stable.')}</p>
     <label for="load-f">${t('间隔层压缩程度','Spacer compression')}</label>
     <input id="load-f" type="range" min="0" max="100" step="1" value="0">
     <div class="axis"><span>${t('初始状态','At rest')}</span><span>${t('受压','Compressed')}</span></div>
     <div class="sweep"><button id="compare-f" type="button" aria-pressed="false">${t('让两个谷同时平移','Shift both dips equally')}</button><button id="reset-f" type="button">${t('复位','Reset')}</button></div>
     <p id="common-note" hidden>${t('两个频率同时增加相同的量，做差后这部分位移抵消。','Adding the same shift to both frequencies leaves their difference unchanged.')}</p>
    </div>
   </div>
 </section>
 <section id="design" class="technical">
   <h2>${t('从开口环到间隔层','From split rings to the spacer')}</h2>
   <dl class="spec">
    <div><dt>${t('嵌套铜环','Nested copper rings')}</dt><dd>${t('外环的开口较宽。内环开口较窄，两端向内延伸形成电容翼。两环相互错开并旋转，使两个谐振模式可以在同一线极化下激发。','The outer ring has a wide split. Inward capacitive wings flank the narrower split in the inner ring. The offset and rotation allow the same linear polarization to excite both modes.')}</dd></div>
    <div><dt>${t('弹性间隔层','Elastic spacer')}</dt><dd>${t('两片低损耗介质基板夹住上下对称的微金字塔阵列。相比平整的实心 PDMS，微结构给弹性体留出了受压变形的空间。','Two low-loss substrates sandwich a vertically symmetric array of PDMS micro-pyramids. The relief leaves space for the elastomer to deform under compression.')}</dd></div>
    <div><dt>${t('金属接地层','Metal ground plane')}</dt><dd>${t('底部金属层产生镜像电流。间隔变化时，两个模式对这部分耦合的响应不同，使低频模式可以充当参考。','The metal ground plane supports image currents. The two modes respond differently to changes in coupling as the spacing varies, allowing the lower mode to serve as a reference.')}</dd></div>
   </dl>
 </section>`
};
