const root=document.documentElement;
const links=[...document.querySelectorAll('nav a')];
function updateNav(){
  let active=links[0];
  for(const a of links) if(document.querySelector(a.hash).getBoundingClientRect().top<=150)active=a;
  if(scrollY>0 && innerHeight+scrollY>=document.documentElement.scrollHeight-2) active=links.at(-1);
  links.forEach(a=>{
    a.classList.toggle('active',active===a);
    if(a===active)a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current')
  });
}
function language(lang){
  root.lang=lang==='en'?'en':'zh';
  document.title=root.lang==='en'?'Haoxuan Zeng | Tongji University':'曾浩轩 · Haoxuan Zeng | 同济大学';
  updateNav()
}
try{language(localStorage.getItem('hz-lang'))}catch{updateNav()}
document.querySelector('.switch').addEventListener('click',()=>{
  let section=[...document.querySelectorAll('section')].find(s=>s.getBoundingClientRect().bottom>120);
  const offset=section?.getBoundingClientRect().top;
  language(root.lang==='zh'?'en':'zh');
  if(section && scrollY>100)scrollBy({top:section.getBoundingClientRect().top-offset,behavior:'instant'});
  try{localStorage.setItem('hz-lang',root.lang)}catch{}
});
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
window.addEventListener('load',updateNav);
document.querySelectorAll('a[href="#about"]').forEach(link=>link.addEventListener('click',event=>{
  event.preventDefault();
  history.replaceState(null,'', '#about');
  window.scrollTo({top:0});
}));
