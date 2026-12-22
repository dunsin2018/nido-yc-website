// public/js/donate.js — donation form + Paystack redirect checkout
const alertEl = document.getElementById('donate-alert');
const formWrap = document.getElementById('donate-form-wrap');
const amountInput = document.getElementById('d-amount');

document.querySelectorAll('#amount-chips [data-amount]').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('#amount-chips [data-amount]').forEach((c) => c.classList.remove('selected'));
    chip.classList.add('selected');
    amountInput.value = chip.dataset.amount;
  });
});
amountInput.addEventListener('input', () => {
  document.querySelectorAll('#amount-chips [data-amount]').forEach((c) => c.classList.remove('selected'));
});

document.getElementById('donate-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  if (!form.reportValidity()) return;
  const btn = document.getElementById('donate-btn');
  btn.disabled = true;
  btn.textContent = 'Preparing your pledge…';
  try {
    mailtoSubmit('NIDO-YC donation pledge', {
      name: document.getElementById('d-name').value,
      email: document.getElementById('d-email').value,
      amount: amountInput.value,
    });
    showAlert(alertEl, 'ok', 'Online giving opens soon. Your email app should open with your pledge addressed to the Secretariat.');
  } catch (err) {
    showAlert(alertEl, 'err', err.message);
    btn.disabled = false;
    btn.textContent = 'Donate';
  }
});

