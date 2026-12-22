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
