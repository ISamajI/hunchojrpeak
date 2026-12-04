// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Phone menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
});

// Contact form: no server yet, so just confirm on the page.
// Ask Claude to connect a real form service (like Formspree) when you're ready.
document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.getElementById('form-status').textContent = `Thanks, ${name}! I'll get back to you soon.`;
  event.target.reset();
});
