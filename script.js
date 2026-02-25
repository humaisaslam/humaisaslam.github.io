/* ── LOADER ── */
(function () {
  let pct = 0;
  const bar = document.querySelector('.loader-fill');
  const pctEl = document.getElementById('loaderPct');
  const loader = document.getElementById('loader');

  function tick() {
    pct += Math.random() * 15 + 5;
    if (pct > 100) pct = 100;
    bar.style.width = pct + '%';
    pctEl.textContent = Math.floor(pct) + '%';
    if (pct < 100) {
      setTimeout(tick, 60 + Math.random() * 60);
    } else {
      setTimeout(() => loader.classList.add('hidden'), 400);
    }
  }

  // Start ticker immediately, don't wait for window.load
  setTimeout(tick, 100);

  // Also hide on load just in case
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 800);
  });
})();

/* ── CUSTOM CURSOR ── */
(function () {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, .skill-tag, .project-card, .stat, .exp-item, .contact-link, .cv-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '52px';
      ring.style.height = '52px';
      ring.style.borderColor = 'rgba(230,57,70,0.8)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '32px';
      ring.style.height = '32px';
      ring.style.borderColor = 'rgba(230,57,70,0.5)';
    });
  });
})();

/* ── SCROLL REVEAL ── */
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 90);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ── STAT COUNTER ── */
(function () {
  const statsGrid = document.querySelector('.about-stats');
  if (!statsGrid) return;

  const sObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stat-num').forEach(el => {
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '';
        let cur = 0;
        const step = target / 45;
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          el.textContent = Math.floor(cur) + suffix;
          if (cur >= target) clearInterval(t);
        }, 28);
      });
      sObs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  sObs.observe(statsGrid);
})();

/* ── ACTIVE NAV ── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav ul a:not(.nav-cv)');

  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 130) cur = s.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  }, { passive: true });
})();
