'use strict';
(()=>{
 const $=id=>document.getElementById(id);
 const control=$('load-f'),common=$('compare-f');
 // Illustrated motion only. No pressure-to-frequency calibration or sampled spectra.
 function curve(low,high){
  const dip=x=>' H'+(x-67)+' C'+(x-12)+' 76 '+(x-22)+' 216 '+x+' 216 S'+(x+12)+' 76 '+(x+67)+' 76';
  return 'M56 76'+dip(low)+dip(high)+' H562';
 }
 $('original').setAttribute('d',curve(162,454));
 function update(v){
  const offset=common.getAttribute('aria-pressed')==='true'?27:0;
  const low=162+offset,high=454-88*v+offset;
  $('dips').setAttribute('d',curve(low,high));
  $('marker-f').setAttribute('cx',high);
  document.querySelector('#readout circle').setAttribute('cx',low);
  $('high').setAttribute('x',high);
  $('low').setAttribute('x',low);
  $('delta').setAttribute('x',(low+high)/2);
  $('span-f').setAttribute('d','M'+(low+19)+' 164H'+(high-19));
  $('common-note').hidden=!offset;
 }
 function apply(){
  const value=control.valueAsNumber/100;
  update(value);
  document.dispatchEvent(new CustomEvent('pdms-set',{detail:value}));
 }
 control.addEventListener('input',apply);
 document.addEventListener('pdms-load',e=>{control.value=e.detail*100;update(e.detail)});
 common.onclick=()=>{common.setAttribute('aria-pressed',String(common.getAttribute('aria-pressed')!=='true'));update(control.valueAsNumber/100)};
 $('reset-f').onclick=()=>{common.setAttribute('aria-pressed','false');control.value='0';apply()};
 update(0);
})();
