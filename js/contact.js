// ===== CONTACT FORM JS =====

function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

function clearErrors() {
  ['name', 'email', 'subject', 'message'].forEach(id => {
    const el = document.getElementById(id);
    const err = document.getElementById(id + '-err');
    if (el) el.classList.remove('error');
    if (err) err.textContent = '';
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  const err = document.getElementById(id + '-err');
  if (el) el.classList.add('error');
  if (err) err.textContent = msg;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function submitForm() {
  clearErrors();
  document.getElementById('form-success').style.display = 'none';
  document.getElementById('form-error').style.display = 'none';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value.trim();

  let valid = true;

  if (!name || name.length < 2) {
    showError('name', 'Please enter your full name (min 2 characters).');
    valid = false;
  }
  if (!email || !validateEmail(email)) {
    showError('email', 'Please enter a valid email address.');
    valid = false;
  }
  if (!subject) {
    showError('subject', 'Please select a subject.');
    valid = false;
  }
  if (!message || message.length < 10) {
    showError('message', 'Message must be at least 10 characters.');
    valid = false;
  }

  if (!valid) return;

  // Simulate sending (would normally POST to contact.php)
  const formData = { name, email, subject, message };
  console.log('Form submitted:', formData);

  // Show success
  document.getElementById('form-success').style.display = 'block';

  // Reset
  ['name', 'email', 'phone', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('subject').value = '';
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
