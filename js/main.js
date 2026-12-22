// public/js/main.js — shared layout partials + helpers for the public site
(function () {
  const page = document.body.dataset.page || '';

  const header = `
  <div class="utility-bar">
    <div class="container">
      <div><a href="mailto:nidoyouthcouncil@gmail.com">nidoyouthcouncil@gmail.com</a></div>
      <div class="utility-links">
        <a href="news.html">News &amp; Events</a>
        <a href="donate.html">Donate</a>
        <a href="contact.html">Contact the Secretariat</a>
        <a href="admin">Email the Secretariat</a>
      </div>
    </div>
  </div>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="index.html">
        <img class="brand-logo" src="images/nido-yc-emblem.png" alt="" width="512" height="512" />
        <span class="brand-text">
          <strong>NIDO Youth Council</strong>
          <span>Nigerians in Diaspora Organization</span>
        </span>
      </a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
      <nav class="main-nav" aria-label="Main">
        <ul>
          <li><a href="index.html" ${page === 'home' ? 'aria-current="page"' : ''}>Home</a></li>
          <li><a href="about.html" ${page === 'about' ? 'aria-current="page"' : ''}>About</a></li>
          <li><a href="structure.html" ${page === 'structure' ? 'aria-current="page"' : ''}>Structure</a></li>
          <li><a href="news.html" ${page === 'news' ? 'aria-current="page"' : ''}>News</a></li>
          <li><a href="contact.html" ${page === 'contact' ? 'aria-current="page"' : ''}>Contact</a></li>
          <li><a class="nav-cta" href="membership.html">Become a Member</a></li>
        </ul>
      </nav>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>NIDO Youth Council</h4>
          <p style="margin:0 0 6px">A democratic, non-partisan platform uniting Nigerian youth in the diaspora for leadership, collaboration, and national development.</p>
          <p class="footer-motto">Unity | Leadership | Service</p>
          <p style="margin:6px 0 0">Raising leaders, beyond borders.</p>
        </div>
        <div>
          <h4>The Council</h4>
          <ul>
            <li><a href="about.html">Mission &amp; Objectives</a></li>
            <li><a href="structure.html">Organs &amp; Executive Council</a></li>
            <li><a href="about#constitution">The Constitution</a></li>
          </ul>
        </div>
        <div>
          <h4>Get Involved</h4>
          <ul>
            <li><a href="membership.html">Membership</a></li>
            <li><a href="membership#chapters">Start a Country Branch</a></li>
            <li><a href="news.html">Upcoming Events</a></li>
          </ul>
        </div>
        <div>
          <h4>Secretariat</h4>
          <ul>
            <li><a href="mailto:nidoyouthcouncil@gmail.com">nidoyouthcouncil@gmail.com</a></li>
            <li><a href="contact.html">Contact form</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Nigerians in Diaspora Organization Youth Council (NIDO-YC). All rights reserved.</span>
        <span>Constitution adopted 16 April 2026 · Registered under Incorporated Trustees (CAC) framework</span>
      </div>
      <div class="footer-credits">Photography: Pavel Danilyuk, Henri Mathieu-Saint-Laurent, Monstera Production, PICHA Stock, Tima Miroshnichenko, and Fawaz Onakoya via <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>, used as stand-ins until chapter photography is published. Full sources in IMAGE_SOURCES.md in the project repository.</div>
    </div>
  </footer>`;

  document.getElementById('site-header').innerHTML = header;
  const footerMount = document.getElementById('site-footer');
  if (footerMount) footerMount.innerHTML = footer;

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
})();

// ---- Small API helper used by page scripts --------------------------------
async function apiPost(url, data) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
  return json;
}

function showAlert(el, kind, text) {
  el.className = `alert show ${kind}`;
  el.textContent = text;
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function fmtDate(s) {
  const d = new Date(s.replace(' ', 'T'));
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Static-site form fallback: compose an email to the Secretariat.
function mailtoSubmit(subject, fields) {
  const body = Object.entries(fields).map(([k, v]) => k + ': ' + v).join('\n');
  location.href = 'mailto:nidoyouthcouncil@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
}
