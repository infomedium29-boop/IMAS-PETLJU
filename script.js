const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

const revealItems = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach((item) => revealObserver.observe(item));

const progress = document.querySelector('.scroll-progress');
const parallaxItems = document.querySelectorAll('[data-parallax]');
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const current = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${current}%`;
  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0.08);
    const y = window.scrollY * speed;
    item.style.transform = `translate3d(0, ${y}px, 0)`;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.querySelectorAll('.faq-question').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
});

const form = document.querySelector('[data-contact-form]');
if (form) {
  form.addEventListener('submit', () => {
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.textContent = 'Otvaram email...';
  });
}
