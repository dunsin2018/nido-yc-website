// public/js/news.js — news/events lists and newsletter signup
(async () => {
  try {
    const news = await fetch('data/news.json').then(r => r.json());
    const listEl = document.getElementById('news-list');
    if (!news.length) { listEl.innerHTML = '<p class="intro">No announcements yet.</p>'; }
    else {
      // Fetch full bodies so anchored stories can expand in place
      const full = await Promise.all(news.map(n => fetch('data/news-' + n.slug + '.json').then(r => r.json())));
      listEl.innerHTML = full.map(n => `
        <article class="news-item" id="${n.slug}">
          <span class="tag">${n.category}</span>
          <h3>${n.title}</h3>
          <span class="date">${fmtDate(n.published_at)}</span>
          <div class="article-body" style="margin-top:10px;">
            ${n.body.split('\n\n').map(p => `<p>${p}</p>`).join('')}
          </div>
        </article>`).join('');
      if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
    }
  } catch {
    document.getElementById('news-list').innerHTML = '<p class="intro">Could not load news. Refresh to try again.</p>';
  }

  try {
    const events = await fetch('data/events.json').then(r => r.json());
    document.getElementById('events-list').innerHTML = events.map(e => {
      const d = new Date(e.starts_at.replace(' ', 'T'));
      return `
      <div class="event-row">
        <div class="event-flyer-wrap">${e.flyer_url ? `<img class="event-flyer" src="${e.flyer_url}" alt="" />` : ''}</div>
        <div class="event-date">
          <span class="d">${d.getDate()}</span>
          <span class="m">${d.toLocaleString('en-GB', { month: 'short' })}</span>
        </div>
        <div>
          <span class="tag gold">${e.event_type}</span>
          <h3>${e.title}</h3>
          <p>${e.description || ''}</p>
          <p style="margin-top:4px;"><strong>${e.location || ''}</strong></p>
        </div>
      </div>`;
    }).join('') || '<p class="intro">No upcoming events.</p>';
  } catch {
    document.getElementById('events-list').innerHTML = '<p class="intro">Could not load events.</p>';
  }
})();

document.getElementById('nl-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertEl = document.getElementById('nl-alert');
  try {
    mailtoSubmit('NIDO-YC newsletter signup', { email: document.getElementById('nl-email').value });
    showAlert(alertEl, 'ok', 'Your email app should open addressed to the Secretariat. Press send there to subscribe.');
    e.target.reset();
  } catch (err) {
    showAlert(alertEl, 'err', err.message);
  }
});
