/* ── LOADER ── */
(function () {
  const fill = document.getElementById('ldFill');
  const pct = document.getElementById('ldPct');
  const loader = document.getElementById('loader');
  let n = 0;
  function tick() {
    n += Math.random() * 18 + 5;
    if (n > 100) n = 100;
    fill.style.width = n + '%';
    pct.textContent = Math.floor(n) + '%';
    if (n < 100) setTimeout(tick, 55 + Math.random() * 55);
    else setTimeout(() => loader.classList.add('hidden'), 350);
  }
  setTimeout(tick, 80);
  window.addEventListener('load', () => setTimeout(() => loader.classList.add('hidden'), 600));
})();

/* ── PARTICLES ── */
(function () {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.5 + .4,
      a: Math.random() * .55 + .1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(225,29,72,${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── CUSTOM CURSOR ── */
(function () {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  (function loop() {
    rx += (mx - rx) * .12;
    ry += (my - ry) * .12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();

  const hovers = 'a, button, .skill-pill, .project-card, .stat-card, .contact-card, .tab';
  document.querySelectorAll(hovers).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();

/* ── NAV SCROLL ── */
(function () {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });
})();

/* ── HAMBURGER ── */
(function () {
  const nav = document.getElementById('nav');
  const btn = document.getElementById('hamburger');
  if (!btn) return;
  btn.addEventListener('click', () => nav.classList.toggle('open'));
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('open'));
  });
})();

/* ── TYPEWRITER ── */
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['AI Engineer', 'LLM Developer', 'Computer Vision Engineer', 'RAG Systems Builder', 'Full-Stack AI Developer'];
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const w = words[wi];
    if (!deleting) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { deleting = true; return setTimeout(tick, 1800); }
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(tick, deleting ? 48 : 88);
  }
  setTimeout(tick, 1200);
})();

/* ── SKILLS TABS ── */
(function () {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.skills-panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-panel="${tab.dataset.tab}"]`).classList.add('active');
    });
  });
})();

/* ── SCROLL REVEAL ── */
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ── ACTIVE NAV LINK ── */
(function () {
  const secs = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a:not(.nav-cta)');
  window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach(s => { if (window.scrollY >= s.offsetTop - 160) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }, { passive: true });
})();

/* ── STAT COUNTERS ── */
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-val[data-count]').forEach(el => {
        const end = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        let start = null, dur = 1200;
        function step(ts) {
          if (!start) start = ts;
          const prog = Math.min((ts - start) / dur, 1);
          el.textContent = Math.floor(prog * end) + suffix;
          if (prog < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.stat-card').forEach(c => obs.observe(c));
})();

/* ── SCROLL PROGRESS ── */
(function () {
  const bar = document.getElementById('progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((window.scrollY / total) * 100) + '%';
  }, { passive: true });
})();

/* ── BACK TO TOP ── */
(function () {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
