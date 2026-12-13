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
