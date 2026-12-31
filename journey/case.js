'use strict';
(()=>{
 document.querySelector('#case-print').onclick=()=>window.print();
 const row=document.querySelector('.contents nav');
 const labels=[...row.querySelectorAll('a')];

 let active=null,busy=false;
 function mark(){
   busy=false;
   const pairs=labels.map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(p=>p[1]?.isConnected);
   const last=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
   const next=row.getBoundingClientRect().top>80?null:last?pairs.at(-1)?.[0]:pairs.filter(([,node])=>node.getBoundingClientRect().top<=95).at(-1)?.[0];
   if(active===next)return;
   active?.removeAttribute('aria-current');active=next;
   if(!active)return;
   active.setAttribute('aria-current','location');
   if(active.offsetLeft<row.scrollLeft+row.offsetLeft||active.offsetLeft+active.offsetWidth>row.scrollLeft+row.clientWidth+row.offsetLeft)row.scrollLeft=active.offsetLeft-row.offsetLeft-row.clientWidth/3;
 }
 addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(mark)}},{passive:true});
 new MutationObserver(()=>requestAnimationFrame(mark)).observe(document.documentElement,{attributeFilter:['lang']});
 addEventListener('hashchange',mark);
 addEventListener('resize',mark);
 addEventListener('load',mark);
})();

/* Enhance the existing sweep if present. The original HFSS exports remain
   usable if dynamic imports or interactive graphics are unavailable. */
if (document.querySelector('[data-pressure-sweep]')) {
  import('/journey/unit-panel.js').catch(error=>console.warn('3D view unavailable',error));
}
