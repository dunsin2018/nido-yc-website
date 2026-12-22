// public/js/contact.js — contact form submission
const form = document.getElementById('contact-form');
const alertEl = document.getElementById('contact-alert');
const btn = document.getElementById('contact-btn');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  btn.disabled = true; btn.textContent = 'Sending…';
  try {
    mailtoSubmit('NIDO-YC website message', Object.fromEntries(new FormData(form).entries()));
    showAlert(alertEl, 'ok', 'Your email app should open with your message addressed to the Secretariat. Press send there to deliver it.');
    form.reset();
  } catch (err) {
    showAlert(alertEl, 'err', err.message);
  } finally {
    btn.disabled = false; btn.textContent = 'Send message';
  }
});
