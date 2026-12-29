'use strict';
(()=>{
 const root=document.documentElement;
 const url=new URL(location.href);
 let lang=url.searchParams.get('lang');
 if(!lang)try{lang=localStorage.getItem('academicLang')}catch{}
 let english=lang==='en';
 root.lang=english?'en':'zh-CN';
 document.addEventListener('DOMContentLoaded',()=>{
  const title=document.querySelector('title'),zh=title.textContent;
  const button=document.querySelector('#switch');
  function translate(){
   root.lang=english?'en':'zh-CN';
   document.title=english?title.dataset.en:zh;
   button.lang=english?'zh-CN':'en';
   for(const a of document.querySelectorAll('a')){
    if(a.origin!==location.origin||!a.pathname.endsWith('/')||a.getAttribute('href').startsWith('#'))continue;
    const u=new URL(a.href);u.searchParams.set('lang',english?'en':'zh');a.href=u.href
   }
   const a=document.querySelector('.evidence a'),img=a.querySelector('img');
   img.dataset.zh??=img.alt;
   img.alt=english?img.dataset.en:img.dataset.zh;
   if(a.dataset.english){
    a.dataset.chinese??=a.getAttribute('href');
    const file=english?a.dataset.english:a.dataset.chinese;
    if(a.getAttribute('href')!==file){a.href=file;img.src=file}
   }
  }
  translate();
  button.onclick=()=>{
   english=!english;
   const key=english?'en':'zh';
   const u=new URL(location.href);u.searchParams.set('lang',key);history.replaceState(null,'',u);
   try{localStorage.setItem('academicLang',key)}catch{}
   translate()
  };
  for(const cue of document.querySelectorAll('[data-time]')){
   cue.onclick=()=>{
    const player=document.querySelector('#film video');
    player.currentTime=Number(cue.dataset.time);
    player.play().catch(()=>{});
   }
  }
 })
})();
