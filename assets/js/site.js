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
