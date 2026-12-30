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
    }
    for (const link of document.querySelectorAll('a.expand,button.expand')) {
      const href = link.getAttribute('data-src-'+lang);
      if (!href) continue;
      if (link.tagName==='A') link.href=href;
      const img=link.querySelector('img');
      if (img && img.getAttribute('src')!==href) img.src=href;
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
    if (viewer?.showModal) {
      const img = viewer.querySelector('img');
      const frame = document.querySelector('.view-frame');
      const scale = document.querySelector('#view-scale');
      const setZoom = active => {
        frame.classList.toggle('native',active);
        scale.setAttribute('aria-pressed',String(active));
        scale.textContent = root.lang==='zh'?(active?'适应窗口':'原始尺寸'):(active?'Fit to window':'Actual size');
      };
      function zoom(event) {
        const previous = img.getBoundingClientRect();
        const x = event.target === img ? (event.clientX-previous.left)/previous.width : .5;
        const y = event.target === img ? (event.clientY-previous.top)/previous.height : .5;
        setZoom(!frame.classList.contains('native'));
        frame.scrollLeft = x*img.width-frame.clientWidth/2;
        frame.scrollTop = y*img.height-frame.clientHeight/2;
      }
      for (const link of document.querySelectorAll('a.expand,button.expand')) {
        link.onclick = event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          const src=link.getAttribute('data-src-'+root.lang)||link.href;
          viewer.classList.toggle('drawing',src.endsWith('.svg')||src.endsWith('/pipeline6.png'));
          img.src=src;
          img.alt=link.getAttribute('data-caption-'+root.lang);
          document.querySelector('#view-caption').textContent=img.alt;
          document.querySelector('#view-file').href=src;
          setZoom(false);
          viewer.showModal();
          frame.scrollTo(0,0);
        };
      }
      scale.onclick=img.onclick=zoom;
      document.querySelector('#view-close').onclick=()=>viewer.close();
      viewer.onclick=event=>{ if (event.target===viewer || event.target===frame) viewer.close(); };
      viewer.onclose=()=>img.removeAttribute('src');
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
