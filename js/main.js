// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});

// Close nav when a link is tapped on mobile
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// ─── Theme ─────────────────────────────────────────────────
// Flip to 'light' to switch themes
const THEME = 'light';

document.documentElement.dataset.theme = THEME;

// Slightly darken nav on scroll (theme-aware)
const nav = document.querySelector('.nav');

function navBg(scrolled) {
  return scrolled
    ? (THEME === 'light' ? 'rgba(238,242,248,0.98)' : 'rgba(10,10,10,0.98)')
    : (THEME === 'light' ? 'rgba(238,242,248,0.92)' : 'rgba(10,10,10,0.90)');
}

window.addEventListener('scroll', () => {
  nav.style.background = navBg(window.scrollY > 60);
}, { passive: true });
