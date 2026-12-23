const root = document.documentElement;
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
try {
  if (localStorage.getItem('academicLang') === 'zh') root.lang = 'zh';
  const theme = localStorage.getItem('academicTheme');
  root.classList.toggle('dark', theme === 'dark' || (!theme && matchMedia('(prefers-color-scheme:dark)').matches));
} catch {}
document.addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');
  theme.setAttribute('aria-pressed', root.classList.contains('dark'));
  theme.onclick = () => {
    const dark = root.classList.toggle('dark');
    savePreference('academicTheme', dark ? 'dark' : 'light');
    theme.setAttribute('aria-pressed', dark);
  };
  document.querySelector('#language').onclick = () => {
    root.lang = root.lang === 'en' ? 'zh' : 'en';
    savePreference('academicLang', root.lang);
  };
  function showMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
  }
  menu.onclick = () => showMenu(!nav.classList.contains('open'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) showMenu(false);
  });
});
