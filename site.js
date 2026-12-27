(() => {
  const root = document.documentElement;
  const title = document.querySelector('title');
  const titles = {en:title.textContent, zh:title.dataset.zh};
  const params = new URLSearchParams(location.search);
  const forced = params.get('lang');
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
  function language(lang) {
    root.lang = lang;
    document.title = titles[lang];
    for (const img of document.querySelectorAll('img[data-zh]')) {
      img.dataset.en ??= img.alt;
      img.alt = img.dataset[lang];
      const desired = lang === 'zh' ? img.dataset.srcZh : img.dataset.srcEn;
      if (desired && img.getAttribute('src') !== desired) {
        img.src = desired;
        img.closest('a').href = desired;
      }
    }
    for (const a of document.querySelectorAll('a[href^="/"]')) {
      const u = new URL(a.href);
      if (u.origin !== location.origin || !u.pathname.endsWith('/')) continue;
      if (lang === 'zh' || params.has('lang')) u.searchParams.set('lang',lang);
      else u.searchParams.delete('lang');
      a.href = u.pathname + u.search + u.hash;
    }
  }
  const first = ['en','zh'].includes(forced) ? forced : read('academicLang');
  language(first === 'zh' ? 'zh' : 'en');
  root.classList.toggle('dark', read('academicTheme') === 'dark');
  document.addEventListener('DOMContentLoaded', () => {
    language(root.lang);
    document.querySelector('.tools').hidden = false;
    const theme = document.querySelector('#theme');
    theme.setAttribute('aria-pressed', root.classList.contains('dark'));
    theme.onclick = () => {
      const dark = root.classList.toggle('dark');
      save('academicTheme', dark ? 'dark' : 'light');
      theme.setAttribute('aria-pressed',dark);
    };
    document.querySelector('#language').onclick = () => {
      const lang = root.lang === 'en' ? 'zh' : 'en';
      save('academicLang',lang);
      params.set('lang',lang);
      const url = new URL(location.href);
      url.search = params.toString();
      history.replaceState(null, '', url);
      language(lang);
    };
    const viewer = document.querySelector('#viewer');
    if (viewer && viewer.showModal) {
      for (const link of document.querySelectorAll('a.expand')) {
        link.onclick = event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const img = viewer.querySelector('img');
          img.src = link.href;
          img.alt = link.querySelector('img').alt;
          viewer.showModal();
        };
      }
      viewer.addEventListener('click', () => viewer.close());
    }
    const feed = document.querySelector('#feed');
    if (feed) loadPosts(feed);
  });

  // Optional personal posts. Insert text as text and accept only ordinary web links.
  async function loadPosts(feed) {
    const safeURL = raw => {
      if (typeof raw !== 'string' || !raw.trim()) return null;
      try {
        const url = new URL(raw, location.href);
        return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
      } catch { return null; }
    };
    try {
      const response = await fetch('/likes/posts.json');
      if (!response.ok) throw Error('Posts unavailable');
      const posts = await response.json();
      const list = document.createDocumentFragment();
      for (const post of posts) {
        if (!post || !(post.zh || post.en || safeURL(post.image))) continue;
        const item = document.createElement('article');
        if (post.date) {
          const time = document.createElement('time');
          time.textContent = post.date;
          item.append(time);
        }
        for (const lang of ['en','zh']) {
          const p = document.createElement('p');
          p.lang = p.dataset.lang = lang;
          p.textContent = post[lang] || post.zh || post.en || '';
          item.append(p);
        }
        if (safeURL(post.image)) {
          const img = document.createElement('img');
          img.loading = 'lazy';
          img.src = safeURL(post.image);
          img.alt = post.alt || '';
          item.append(img);
        }
        if (safeURL(post.link)) {
          const link = document.createElement('a');
          link.href = safeURL(post.link);
          link.textContent = post.label || new URL(link.href).hostname;
          item.append(link);
        }
        list.append(item);
      }
      if (list.childElementCount) feed.replaceChildren(list);
    } catch (error) {
      feed.textContent = root.lang === 'zh' ? '动态加载失败，请刷新重试。' : 'Could not load posts. Please refresh.';
    }
  }
})();
