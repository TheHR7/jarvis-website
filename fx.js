/* Inner pages: progress bar, word-by-word heading, 3D scroll reveal, card tilt, soft cursor glow. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover)').matches;
  const bar = document.createElement('div'); bar.className = 'fx-bar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const prog = () => { bar.style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%'; };
  addEventListener('scroll', prog, { passive: true }); prog();
  if (calm) return;
  /* heading: words slide up one by one (plain text headings only, so links and code keep working) */
  const h1 = $('main h1, h1');
  if (h1 && !h1.querySelector('a,code,svg,img')) {
    let n = 0; const frag = document.createDocumentFragment();
    h1.textContent.trim().split(/\s+/).forEach((t, i, a) => {
      const w = document.createElement('span'), s = document.createElement('span'); w.className = 'wd'; s.textContent = t; s.style.setProperty('--i', n++); w.appendChild(s); frag.appendChild(w); if (i < a.length - 1) frag.appendChild(document.createTextNode(' '));
    });
    const label = h1.textContent.trim(); h1.setAttribute('aria-label', label); h1.textContent = ''; h1.appendChild(frag); h1.classList.add('fx-h');
    requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add('go')));
  }
  /* blocks rise in with a small 3D tilt as they scroll into view */
  const blocks = $$('main.doc > *, .doc > *').filter((e) => e !== h1 && !e.classList.contains('rv') && !/^(SCRIPT|STYLE)$/.test(e.tagName));
  const seen = new Set(); const uniq = blocks.filter((e) => !seen.has(e) && seen.add(e));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('fx-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    uniq.forEach((e, i) => { e.classList.add('fx-r'); e.style.setProperty('--d', (i % 4) * 60 + 'ms'); io.observe(e); });
    /* anything already on screen (or jumped to with a #link) must never stay hidden */
    const showVisible = () => uniq.forEach((e) => { const r = e.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) e.classList.add('fx-in'); });
    setTimeout(showVisible, 50); setTimeout(showVisible, 600); addEventListener('hashchange', () => setTimeout(showVisible, 50));
    setTimeout(() => uniq.forEach((e) => e.classList.add('fx-in')), 4000); // last safety net
  }
  if (!fine) return;
  /* tilt on cards (also cards added later by other scripts) */
  document.addEventListener('pointermove', (e) => {
    const c = e.target.closest && e.target.closest('.card, .stcard'); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transition = 'transform .1s'; c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-3px)`;
  });
  document.addEventListener('pointerout', (e) => { const c = e.target.closest && e.target.closest('.card, .stcard'); if (c && !c.contains(e.relatedTarget)) { c.style.transition = ''; c.style.transform = ''; } });
  const g = document.createElement('div'); g.className = 'fx-glow'; g.setAttribute('aria-hidden', 'true'); document.body.appendChild(g);
  addEventListener('pointermove', (e) => { g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; g.classList.add('on'); }, { passive: true });
})();
