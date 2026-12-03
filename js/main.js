/* Elena D — Portfolio 2026 · vanilla JS, без зависимостей */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => innerWidth > 900;
  const root = document.documentElement;

  /* ---------- Soft hero entrance, no loading counter ---------- */
  const pl = $('#preloader');
  let entered = false;
  function enter() {
    if (entered) return;
    entered = true;
    root.classList.add('loaded');
    document.body.classList.add('loaded');
    if (pl) { pl.classList.add('is-done'); setTimeout(() => pl.remove(), 900); }
  }
  if (reduce) enter();
  else {
    const ready = Promise.all([document.fonts ? document.fonts.ready : Promise.resolve(), ...$$('.hero .emo img').map(img => img.decode ? img.decode().catch(() => {}) : Promise.resolve())]);
    ready.then(() => requestAnimationFrame(() => requestAnimationFrame(enter)));
    setTimeout(enter, 1400);
  }

  /* ---------- Split title into letters ---------- */
  $$('.split').forEach((el, li) => {
    const t = el.textContent.trim();
    el.textContent = '';
    el.style.setProperty('--d', li * 140 + 200 + 'ms');
    [...t].forEach((c, i) => {
      const s = document.createElement('span');
      s.className = 'ch'; s.style.setProperty('--i', i); s.textContent = c;
      el.appendChild(s);
    });
  });

  /* ---------- Reveal on scroll (со ступенчатой задержкой) ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach(el => {
    const sibs = $$(':scope > .reveal', el.parentElement);
    const i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i, 8) * 70 + 'ms');
    io.observe(el);
  });

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
    const step = t => {
      const p = clamp((t - t0) / dur, 0, 1), eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(end * eased) + (p === 1 ? suf : '');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- Nav: hide on scroll down, active link, progress ---------- */
  const nav = $('#nav'), progress = $('#progress');
  const links = $$('.nav__links a');
  const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  let lastY = scrollY;
  function onScrollNav() {
    const y = scrollY, dh = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${dh > 0 ? y / dh : 0})`;
    nav.classList.toggle('is-solid', y > 60);
    nav.classList.toggle('is-hidden', y > lastY && y > 500 && !menu.classList.contains('is-open'));
    lastY = y;
    let cur = null;
    secs.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < innerHeight * .4) cur = s; });
    links.forEach(a => a.classList.toggle('is-active', cur && a.getAttribute('href') === '#' + cur.id));
  }

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const toggleMenu = open => {
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- Marquee (плавное постоянное движение справа налево) ---------- */
  const marquees = $$('.marquee').map(m => {
    const track = $('.marquee__track', m);
    // Keep the original nodes: i18n holds references to them.
    const originals = [...track.children];
    const copies = originals.map(node => {
      const copy = node.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.removeAttribute('data-i18n');
      copy.removeAttribute('data-i18n-html');
      track.appendChild(copy);
      return copy;
    });
    return { m, track, originals, copies, x: 0, w: 0, speed: +m.dataset.speed || .6 };
  });
  const measureMarquee = () => marquees.forEach(o => {
    o.originals.forEach((node, i) => {
      if (node.matches('[data-i18n],[data-i18n-html]')) o.copies[i].textContent = node.textContent;
    });
    const width = o.copies[0].offsetLeft - o.originals[0].offsetLeft;
    if (width > 0) {
      o.x = -(((-o.x % width) + width) % width);
      o.w = width;
    }
  });


  /* ---------- Parallax / scroll-linked bits ---------- */
  const par = $$('[data-parallax]').map(el => ({ el, k: +el.dataset.parallax, y: 0 }));
  const shots = $$('[data-scrollimg]').map(el => ({ el, img: $('img', el), y: 0 }));
  const pin = $('.pres__pin'), track = $('#presTrack'), presBar = $('#presBar'), presNum = $('#presNum');
  const cards = $$('.scard');
  cards.forEach((c, i) => c.style.setProperty('--k', i));
  let pinH = 0, trackX = 0, pinX = 0;

  function measure() {
    measureMarquee();
    if (pin && isDesktop()) {
      const dist = Math.max(0, track.scrollWidth - innerWidth);
      pinH = dist; pin.style.height = innerHeight + dist * 1.0 + 'px';
    } else if (pin) { pin.style.height = ''; track.style.transform = ''; }
  }

  function frame() {
    // marquee
    marquees.forEach(o => {
      o.x -= o.speed;
      if (o.w) { if (o.x <= -o.w) o.x += o.w; if (o.x > 0) o.x -= o.w; }
      o.track.style.transform = `translate3d(${o.x.toFixed(2)}px,0,0)`;
    });

    if (!reduce) {
      // parallax через свойство translate (не ломает rotate в transform)
      par.forEach(p => {
        const r = p.el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const c = (r.top + r.height / 2 - innerHeight / 2);
        p.y = lerp(p.y, c * p.k * -1, .12);
        p.el.style.translate = `0 ${p.y.toFixed(1)}px`;
      });

      // «скроллящийся» сайт внутри браузерного окна
      shots.forEach(s => {
        const r = s.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const prog = clamp((innerHeight - r.top) / (innerHeight + r.height), 0, 1);
        const max = Math.max(0, s.img.offsetHeight - s.el.clientHeight);
        s.y = lerp(s.y, -prog * max, .1);
        s.img.style.transform = `translate3d(0,${s.y.toFixed(1)}px,0)`;
      });

      // горизонтальный pinned-скролл презентаций
      if (pin && isDesktop()) {
        const r = pin.getBoundingClientRect();
        const prog = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
        pinX = lerp(pinX, prog, .12);
        track.style.transform = `translate3d(${(-pinX * pinH).toFixed(1)}px,0,0)`;
        presBar.style.transform = `scaleX(${pinX})`;
        const n = track.children.length;
        presNum.textContent = String(Math.min(n, Math.round(pinX * (n - 1)) + 1)).padStart(2, '0') + ' / ' + n;
      }

      // стек карточек услуг
      cards.forEach((c, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const stick = 96 + i * 22;
        const d = next.getBoundingClientRect().top - stick;
        const p = clamp(1 - d / (innerHeight * .75), 0, 1);
        c.style.transform = `scale(${(1 - p * .06).toFixed(4)})`;
        c.style.filter = `brightness(${(1 - p * .45).toFixed(3)})`;
      });
    }
    requestAnimationFrame(frame);
  }

  addEventListener('scroll', onScrollNav, { passive: true });
  addEventListener('resize', () => { measure(); onScrollNav(); });
  addEventListener('load', measure);
  $$('img').forEach(i => i.addEventListener('load', measure, { once: true }));
  measure(); onScrollNav(); requestAnimationFrame(frame);

  /* ---------- Cursor ---------- */
  const cur = $('#cursor'), curLabel = $('#cursorLabel');
  if (matchMedia('(hover:hover)').matches) {
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
    addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cur.style.opacity = 1; });
    document.addEventListener('mouseleave', () => cur.style.opacity = 0);
    (function loop() {
      cx = lerp(cx, tx, .22); cy = lerp(cy, ty, .22);
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e => {
      const z = e.target.closest('.zoom'), l = e.target.closest('a,button');
      cur.classList.toggle('is-view', !!z);
      cur.classList.toggle('is-link', !z && !!l);
      if (z) curLabel.textContent = window.__cursorLabel || 'View';
    });
  }

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox'), lbImg = $('#lbImg');
  const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = menu.classList.contains('is-open') ? 'hidden' : ''; };
  document.addEventListener('click', e => {
    const z = e.target.closest('.zoom');
    if (z) {
      const img = $('img', z); if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      return;
    }
    if (e.target.closest('.lightbox__x') || e.target === lb) closeLb();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeLb(); toggleMenu(false); } });

  /* ---------- Smooth in-page anchors with offset ---------- */
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const t = $(id); if (!t) return;
    e.preventDefault();
    const y = id === '#contact' ? document.documentElement.scrollHeight - innerHeight : id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY - 70;
    scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }));
})();
