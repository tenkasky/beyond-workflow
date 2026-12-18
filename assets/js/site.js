{
  const chips = document.querySelectorAll('#notes .chip');
  const rows = document.querySelectorAll('#notes .post');
  const empty = document.querySelector('#notes .empty');
  chips.forEach(c => c.addEventListener('click', () => {
    const t = c.dataset.topic;
    chips.forEach(x => x.classList.toggle('on', x === c));
    let n = 0;
    rows.forEach(r => { const hide = !!t && r.dataset.topic !== t; r.hidden = hide; if (!hide) n++; });
    if (empty) empty.hidden = n > 0;
  }));
}

{
  document.addEventListener('click', e => {
    const btn = e.target.closest('.yt-lite-btn');
    if (!btn) return;
    const box = btn.closest('.yt-lite');
    if (!box) return;
    const id = box.dataset.ytId;
    if (!id) return;
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = box.dataset.ytTitle || 'YouTube 影片';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    box.replaceChildren(iframe);
  });
}

{
  // 深淺模式：預設跟隨系統，按下按鈕後記住選擇（存在這個瀏覽器）
  const root = document.documentElement;
  const btn = document.querySelector('.theme-toggle');
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const current = () => root.dataset.theme || (mq.matches ? 'dark' : 'light');
  const sync = () => {
    const dark = current() === 'dark';
    if (btn) {
      btn.setAttribute('aria-pressed', String(dark));
      btn.title = dark ? '切換成淺色模式' : '切換成深色模式';
    }
    if (root.dataset.theme) {
      document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = dark ? '#10273F' : '#F3F9F6'; });
    }
  };
  if (btn) btn.addEventListener('click', () => {
    const next = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('bw-theme', next); } catch (e) {}
    sync();
  });
  mq.addEventListener('change', sync);
  sync();
}
