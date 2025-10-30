// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Email notify form logic
const form = document.getElementById('notify-form');
const emailInput = document.getElementById('email');
const note = document.getElementById('form-note');

function isValidEmail(value) {
  return /.+@.+\..+/.test(String(value).trim());
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!isValidEmail(email)) {
    note.textContent = 'Please enter a valid email address.';
    note.style.color = '#991b1b';
    return;
  }
  try {
    const key = 'defft.waitlist';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    if (!existing.includes(email)) existing.push(email);
    localStorage.setItem(key, JSON.stringify(existing));
  } catch (_) {
    // ignore storage errors (private mode or disabled)
  }
  note.textContent = 'Thanks! We\'ll notify you as soon as Defft launches.';
  note.style.color = '#065f46';
  form.reset();
});


