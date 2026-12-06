(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* scroll progress */
  const sb = $('#sb');
  const onScroll = () => { if (sb) sb.style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%'; reveal(); };
  /* reveal: IntersectionObserver plus a scroll fallback, so nothing stays hidden */
  const reveal = () => { const h = innerHeight; $$('.rv:not(.in)').forEach((e) => { const r = e.getBoundingClientRect(); if (r.top < h * 0.92 && r.bottom > 0) e.classList.add('in'); }); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach((e) => io.observe(e));
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', reveal); reveal(); setTimeout(reveal, 400);
  /* counters */
  const run = (el) => { const to = +el.dataset.to; if (reduce) { el.textContent = to; return; } const t0 = performance.now(); (function f(t) { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); };
  const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } }));
  $$('[data-to]').forEach((e) => cio.observe(e));
  /* marquee */
  const names = ['Antinuke', 'Automod', 'Tickets', 'Music', 'AI chat', 'Levels', 'Giveaways', 'Role panels', 'Economy', 'Welcome cards', 'Backups', 'Ban appeals', 'Anti-scam', 'Invite tracker', 'Voice rooms', 'Starboard', 'Web dashboard', 'Hinglish'];
  const m = $('#marq'); if (m) { const h = names.map((n) => `<span>${n}</span>`).join(''); m.innerHTML = h + h; }
  /* hero tilt */
  const vis = $('#tilt'), fr = vis && $('.frame', vis);
  if (vis && fr && !reduce && matchMedia('(hover:hover)').matches) {
    vis.addEventListener('mousemove', (e) => { const r = vis.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; fr.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 7}deg)`; });
    vis.addEventListener('mouseleave', () => { fr.style.transform = ''; });
  }
  /* card spotlight */
  $$('.bx').forEach((c) => c.addEventListener('mousemove', (e) => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }));
  /* dashboard tabs: fade the picture */
  const d = $('#d-img'); if (d) $('#seg-d')?.addEventListener('click', () => { d.style.opacity = .2; setTimeout(() => { d.style.opacity = 1; }, 180); });
})();
