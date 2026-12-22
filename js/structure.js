// public/js/structure.js — renders the Leadership section on the Structure page.
// The API returns leaders ordered by display_order, so the first entry (the
// top office — Global President once elected, Chairman during the interim
// period) is featured; the rest fill the 5-across grid.
(async () => {
  const container = document.getElementById('leaders-grid');
  try {
    const leaders = await fetch('data/leaders.json').then((r) => r.json());
    if (!leaders.length) {
      container.innerHTML = '<p class="intro">Leadership profiles are being updated — check back soon.</p>';
      return;
    }

    const initials = (name) => name.replace(/^(Dr\.|Engr\.|Rev\.|Comr\.|Mr\.|Mrs\.|Ms\.)\s+/i, '')
      .split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
    const card = (l, featured = false) => `
      <div class="leader-card${featured ? ' leader-card-featured' : ''}">
        ${l.photo_url ? `<img src="${l.photo_url}" alt="${l.name}" class="leader-photo" />` : `<div class="leader-photo leader-photo-placeholder" aria-hidden="true">${initials(l.name)}</div>`}
        <h3>${l.name}</h3>
        <p class="leader-title">${l.title}</p>
        ${l.location ? `<p class="leader-location">${l.location}</p>` : ''}
      </div>`;

    const [featured, ...rest] = leaders;
    container.innerHTML = `
      <div class="leader-featured-wrap">${card(featured, true)}</div>
      ${rest.length ? `<div class="leaders-grid">${rest.map((l) => card(l)).join('')}</div>` : ''}`;
  } catch {
    container.innerHTML = '<p class="intro">Could not load leadership profiles.</p>';
  }
})();
