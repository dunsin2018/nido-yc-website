// public/js/home.js — homepage latest news & upcoming events widgets
(async () => {
  try {
    const [news, events] = await Promise.all([
      fetch('data/news.json').then(r => r.json()),
      fetch('data/events.json').then(r => r.json()),
    ]);
    document.getElementById('home-news').innerHTML = news.slice(0, 3).map(n => `
      <article class="news-item">
        <span class="tag">${n.category}</span>
        <h3><a href="news#${n.slug}">${n.title}</a></h3>
        <span class="date">${fmtDate(n.published_at)}</span>
      </article>`).join('') || '<p class="intro">No announcements yet.</p>';

    document.getElementById('home-events').innerHTML = events.slice(0, 3).map(e => {
      const d = new Date(e.starts_at.replace(' ', 'T'));
      return `
      <div class="event-row">
        <div class="event-flyer-wrap">${e.flyer_url ? `<img class="event-flyer" src="${e.flyer_url}" alt="" />` : ''}</div>
        <div class="event-date">
          <span class="d">${d.getDate()}</span>
          <span class="m">${d.toLocaleString('en-GB', { month: 'short' })}</span>
        </div>
        <div>
          <h3>${e.title}</h3>
          <p>${e.location || ''}</p>
        </div>
      </div>`;
    }).join('') || '<p class="intro">No upcoming events.</p>';
  } catch { /* leave placeholders */ }

  try {
    const partners = await fetch('data/partners.json').then(r => r.json());
    document.getElementById('partners-strip').innerHTML = partners.length
      ? partners.map(p => `
        <a class="partner-logo" href="${p.website_url || '#'}" target="_blank" rel="noopener">
          ${p.logo_url ? `<img src="${p.logo_url}" alt="${p.name}" />` : ''}
          <span>${p.name}</span>
        </a>`).join('')
      : '<p class="intro">We\'re building our partner network — get in touch to be the first.</p>';
  } catch {
    document.getElementById('partners-strip').innerHTML = '';
  }
})();

// Animated hero background: a slow diaspora network — nodes for chapters
// worldwide, gold arcs for the connections between them. Decorative only:
// pauses offscreen, honours prefers-reduced-motion, capped density.
(() => {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, nodes = [], raf = null, running = false;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(24, Math.min(64, Math.round(w / 22)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      r: 1 + Math.random() * 1.8,
      gold: Math.random() < 0.22,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const link = Math.min(170, w / 6);
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < link) {
          ctx.strokeStyle = `rgba(233, 200, 122, ${0.24 * (1 - dist / link)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - dist * 0.12, b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      ctx.fillStyle = n.gold ? 'rgba(233, 200, 122, 0.85)' : 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step() {
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < -10) n.x = w + 10; if (n.x > w + 10) n.x = -10;
      if (n.y < -10) n.y = h + 10; if (n.y > h + 10) n.y = -10;
    }
    draw();
    if (running) raf = requestAnimationFrame(step);
  }

  function start() {
    if (running || reduced) return;
    running = true;
    raf = requestAnimationFrame(step);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
  }

  resize();
  draw(); // one static frame even when motion is reduced
  if (!reduced) {
    new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? start() : stop()));
    }).observe(canvas);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else start();
    });
  }
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { resize(); draw(); }, 150);
  });
})();
