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

  /* ---- raid simulator (hero button + live feed): raiders fly in, the shield blocks them, the counter goes up ---- */
  const fine = matchMedia('(hover:hover)').matches;
  const who = ['nuker#0001', 'raid_bot', 'spam_acc', 'x_grief', 'joiner42', 'scam_dm'];
  const what = ['Mass ban attempt', 'Channel delete', 'Webhook spam', 'Unknown bot added', 'Invite spam', 'Scam link posted'];
  const pick = (a) => a[Math.random() * a.length | 0];
  const chip = $('#blk'); let total = 0;
  const label = () => { if (chip) { chip.textContent = '🛡️ ' + (total ? total + ' raiders blocked' : 'Raid blocked in 0.4 s'); chip.classList.remove('pulse'); void chip.offsetWidth; chip.classList.add('pulse'); } };
  const feed = $('#feed');
  const addRow = () => {
    if (!feed) return; const row = document.createElement('div'); row.className = 'row new';
    row.innerHTML = '<b class="ok">BLOCKED</b><span></span>';
    row.lastChild.innerHTML = `${pick(what)} by <u>${pick(who)}</u>. Punished in ${(0.2 + Math.random() * 0.5).toFixed(1)} s.`;
    const first = $('.row', feed); feed.insertBefore(row, first);
    const rows = $$('.row', feed); while (rows.length > 7) feed.removeChild(rows.pop());
  };
  const flyIn = (n) => {
    const box = $('#tilt'); if (!box || reduce) { setTimeout(() => { total += n; label(); }, 600); return; }
    const r = box.getBoundingClientRect(); const cx = chip ? chip.offsetLeft + chip.offsetWidth / 2 : r.width / 2; const cy = chip ? chip.offsetTop + chip.offsetHeight / 2 : r.height / 2;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.max(r.width, 360) * 0.55;
      const sx = cx + Math.cos(a) * d, sy = cy + Math.sin(a) * d * 0.7; const dl = i * 0.14;
      const e = document.createElement('span'); e.className = 'raider'; e.textContent = '⚠ ' + pick(who);
      e.style.cssText = `left:0;top:0;--sx:${sx}px;--sy:${sy}px;--tx:${cx - 40}px;--ty:${cy - 12}px;--dl:${dl}s`;
      const z = document.createElement('span'); z.className = 'zap'; z.style.cssText = `left:${cx}px;top:${cy}px;--dl:${dl + 0.75}s`;
      box.append(e, z); setTimeout(() => { e.remove(); z.remove(); total++; label(); }, (dl + 1.1) * 1000);
    }
  };
  const run = (btn, idle, doneText) => {
    if (btn.disabled) return; btn.disabled = true; btn.dataset.t = btn.textContent; btn.textContent = 'Raid in progress…';
    const n = 6; flyIn(n); let k = 0;
    const id = setInterval(() => { addRow(); if (++k >= n) { clearInterval(id); setTimeout(() => { btn.disabled = false; btn.textContent = doneText; }, 700); } }, 360);
  };
  $('#raid')?.addEventListener('click', (e) => { run(e.currentTarget, '', '🛡️ Run it again'); });
  $('#raid2')?.addEventListener('click', (e) => { run(e.currentTarget, '', 'Run it again'); });

  /* ---- 3D tilt on bento cards and perks, scroll tilt on the big dashboard picture ---- */
  if (fine && !reduce) $$('.bx, .perks>div').forEach((c) => {
    c.addEventListener('pointermove', (e) => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transition = 'transform .1s'; c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`; });
    c.addEventListener('pointerleave', () => { c.style.transition = ''; c.style.transform = ''; });
  });
  const big = $('.shot.frame.big');
  if (big && !reduce) {
    let q = false; big.style.transition = 'opacity .8s';
    const upd = () => { q = false; const r = big.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .75))); big.style.transform = `perspective(1400px) rotateX(${((1 - p) * 14).toFixed(2)}deg) scale(${(0.94 + p * 0.06).toFixed(3)})`; };
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
  }

  /* ---- soft cursor glow + magnetic main buttons (mouse only) ---- */
  if (fine && !reduce) {
    const g = document.createElement('div'); g.className = 'cursor-glow'; g.setAttribute('aria-hidden', 'true'); document.body.appendChild(g);
    addEventListener('pointermove', (e) => { g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; g.classList.add('on'); }, { passive: true });
    document.addEventListener('pointerleave', () => g.classList.remove('on'));
    $$('.btn-primary.big, .cta .btn-primary').forEach((b) => {
      b.classList.add('mag');
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 8}px,${((e.clientY - r.top) / r.height - .5) * 6}px)`; });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }
})();
