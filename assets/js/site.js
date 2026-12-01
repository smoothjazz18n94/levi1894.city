/* Levi S. — site behaviour. No dependencies. Progressive: every page works without this file. */
(() => {
  const doc = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Index overlay ---------------------------------------------------------- */
  const index = doc.getElementById('index');
  const openBtn = doc.querySelector('[data-index-open]');
  const closeBtn = doc.querySelector('[data-index-close]');
  const inertTargets = [...doc.querySelectorAll('main, footer, .rail, .bar, .skip, .progress')];
  let lastFocus = null;

  const setIndex = (open) => {
    if (!index) return;
    index.classList.toggle('is-open', open);
    index.setAttribute('aria-hidden', String(!open));
    openBtn?.setAttribute('aria-expanded', String(open));
    inertTargets.forEach((el) => (open ? el.setAttribute('inert', '') : el.removeAttribute('inert')));
    doc.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = doc.activeElement;
      index.hidden = false;
      requestAnimationFrame(() => index.querySelector('a')?.focus());
    } else {
      lastFocus?.focus?.();
    }
  };
  openBtn?.addEventListener('click', () => setIndex(true));
  closeBtn?.addEventListener('click', () => setIndex(false));
  index?.addEventListener('click', (e) => { if (e.target.closest('a')) setIndex(false); });
  doc.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && index?.classList.contains('is-open')) setIndex(false);
    if (e.key === 'Tab' && index?.classList.contains('is-open')) {
      const f = [...index.querySelectorAll('a,button')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Header adapts to the surface beneath it ---------------------------------- */
  const bar = doc.querySelector('.bar');
  const zones = [...doc.querySelectorAll('main > section, main > header, main > a, footer')];
  let ticking = false;
  const tone = () => {
    ticking = false;
    const y = bar.offsetHeight / 2;
    let t = '';
    for (const z of zones) {
      const r = z.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { t = z.classList.contains('on-signal') ? 'signal' : z.classList.contains('on-ink') ? 'ink' : ''; break; }
    }
    if (bar.dataset.tone !== t) bar.dataset.tone = t;
  };
  const queueTone = () => { if (!ticking) { ticking = true; requestAnimationFrame(tone); } };
  addEventListener('scroll', queueTone, { passive: true });
  addEventListener('resize', queueTone);
  tone();

  /* Reveal on scroll --------------------------------------------------------- */
  const reveals = doc.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* Section rail --------------------------------------------------------------- */
  const rail = [...doc.querySelectorAll('.rail a')];
  if (rail.length && 'IntersectionObserver' in window) {
    const map = new Map(rail.map((a) => [a.getAttribute('href').slice(1), a]));
    const so = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        rail.forEach((a) => a.classList.remove('is-active'));
        map.get(en.target.id)?.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = doc.getElementById(id); if (s) so.observe(s); });
  }

  /* Cursor-following project preview (fine pointers only) ------------------------ */
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const preview = doc.querySelector('[data-preview]');
  const rows = doc.querySelectorAll('.row[data-img]');
  if (preview && fine && rows.length && !reduce) {
    const img = preview.querySelector('img');
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.14; y += (ty - y) * 0.14;
      preview.style.transform = `translate3d(${x}px,${y}px,0) scale(${preview.classList.contains('is-on') ? 1 : 0.92})`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    rows.forEach((row) => {
      row.addEventListener('pointerenter', () => { img.src = row.dataset.img; img.alt = ''; preview.classList.add('is-on'); });
      row.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
      row.addEventListener('pointermove', (e) => {
        tx = Math.min(e.clientX + 28, innerWidth - preview.offsetWidth - 16);
        ty = e.clientY - preview.offsetHeight / 2;
        if (!raf) raf = requestAnimationFrame(tick);
      });
    });
  }

  /* Accra clock ------------------------------------------------------------------ */
  const clock = doc.querySelector('[data-clock]');
  if (clock) {
    const tz = clock.dataset.tz || 'Africa/Accra';
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz });
    const paint = () => { clock.textContent = `Accra ${fmt.format(new Date())} GMT`; };
    paint(); setInterval(paint, 30000);
  }

  /* Optional contact form (only rendered when a form endpoint is configured) ------- */
  const form = doc.querySelector('[data-form]');
  if (form) {
    const status = form.querySelector('[role=status]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; status.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset(); status.textContent = 'Message sent. I’ll reply by email.';
      } catch {
        status.textContent = 'Could not send. Please email me directly instead.';
      } finally { btn.disabled = false; }
    });
  }
})();
