// public/js/membership.js — membership application form submission
const form = document.getElementById('apply-form');
const alertEl = document.getElementById('apply-alert');
const btn = document.getElementById('apply-btn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  btn.disabled = true;
  btn.textContent = 'Submitting…';
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    mailtoSubmit('NIDO-YC membership application', data);
    showAlert(alertEl, 'ok', 'Your email app should open with your application addressed to the Secretariat. Press send there to submit it.');
    form.reset();
  } catch (err) {
    showAlert(alertEl, 'err', err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Submit application';
  }
});
