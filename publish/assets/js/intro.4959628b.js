
(() => {
  const box = document.getElementById('introtxt'), skip = document.getElementById('introskip'), ps = [...box.querySelectorAll('p')];
  // place the sentences where the webs will be: between the year list and the buttons at the bottom
  const place = () => { const r = q => document.querySelector(q)?.getBoundingClientRect();
    const top = Math.max(...['#ytitle', '#period', '#tl'].map(q => (r(q) || {bottom: 0}).bottom)), bot = (r('#brblock') || {top: innerHeight}).top;
    box.style.left = skip.style.left = innerWidth / 2 + 'px'; box.style.top = (top + bot) / 2 + 'px'; skip.style.top = (bot - 40) + 'px'; };
  place(); addEventListener('resize', place);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;   // kein Intro, wenn weniger Bewegung gewünscht ist
  let done = false; const T = [];
  const end = () => { if (done) return; done = true; T.forEach(clearTimeout); ps.forEach(p => p.classList.remove('on'));
    skip.remove(); document.body.classList.remove('intro'); setTimeout(() => box.remove(), 800); };
  // one sentence comes, stays, goes; then the next; then the webs appear
  ps.forEach((p, i) => { T.push(setTimeout(() => p.classList.add('on'), 400 + i * 3000)); T.push(setTimeout(() => p.classList.remove('on'), 400 + i * 3000 + 2300)); });
  T.push(setTimeout(end, 400 + ps.length * 3000));
  if (reduce) end();
  skip.onclick = end; addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') end(); });
  addEventListener('pointerdown', e => { if (!e.target.closest('#introskip')) end(); }, {once: true});
})();
