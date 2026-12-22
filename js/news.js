// public/js/news.js — news/events lists and newsletter signup
(async () => {
  try {
    const news = await fetch('data/news.json').then(r => r.json());
    const listEl = document.getElementById('news-list');
    if (!news.length) { listEl.innerHTML = '<p class="intro">No announcements yet.</p>'; }
    else {
      // Fetch full bodies so anchored stories can expand in place
      const full = await Promise.all(news.map(n => fetch('data/news-' + n.slug + '.json').then(r => r.json())));
      listEl.innerHTML = full.map((n, i) => {
        const paras = n.body.split('\n\n');
        return `
        <article class="news-card" id="${n.slug}">
          <div class="news-meta">
            <span class="tag">${n.category}</span>
            <span class="date">${fmtDate(n.published_at)}</span>
          </div>
          <h3>${n.title}</h3>
          <p class="news-excerpt">${paras[0]}</p>
          ${paras.length > 1 ? `
          <div class="news-more" id="more-${n.slug}" hidden>
            ${paras.slice(1).map(p => `<p>${p}</p>`).join('')}
          </div>
          <button class="news-toggle" type="button" aria-expanded="false" aria-controls="more-${n.slug}">Read more</button>` : ''}
        </article>`;
      }).join('');
      listEl.querySelectorAll('.news-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const panel = document.getElementById(btn.getAttribute('aria-controls'));
          const open = panel.hidden;
          panel.hidden = !open;
          btn.setAttribute('aria-expanded', String(open));
          btn.textContent = open ? 'Show less' : 'Read more';
        });
      });
      if (location.hash) {
        const target = document.querySelector(location.hash);
        target?.querySelector('.news-toggle')?.click();
        target?.scrollIntoView();
      }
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
