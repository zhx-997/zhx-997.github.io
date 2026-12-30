'use strict';
(()=>{
 const figure=document.querySelector('.d14-arch');
 if(!figure)return;
 const panel=document.querySelector('.d14-panel');
 const activate=(group,attribute,value)=>group.querySelectorAll(`[data-${attribute}]`).forEach(b=>{
  b.setAttribute('aria-pressed',String(b.dataset[attribute]===value));
 });
 figure.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>{
  const mode=b.dataset.stage;
  if(figure.dataset.mode===mode)return;
  figure.dataset.mode=mode;
  activate(figure,'stage',mode);
  figure.querySelectorAll('[data-desc]').forEach(node=>node.hidden=node.dataset.desc!==mode);
 }));
 panel.querySelectorAll('[data-pair]').forEach(b=>b.addEventListener('click',()=>{
  const pair=b.dataset.pair;
  activate(panel,'pair',pair);
  panel.querySelectorAll('[data-detail]').forEach(node=>node.hidden=node.dataset.detail!==pair);
 }));
})();
