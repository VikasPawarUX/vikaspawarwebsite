'use strict';
const toggle = document.querySelector('.theme-toggle');
function syncThemeButton() { if (!toggle) return; const dark = document.documentElement.dataset.theme === 'dark'; toggle.setAttribute('aria-checked', String(dark)); }
syncThemeButton();
toggle?.addEventListener('click', () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('vp-theme', dark ? 'dark' : 'light'); } catch {} syncThemeButton(); });
const yearNode = document.getElementById('year'); if (yearNode) yearNode.textContent = new Date().getFullYear();
(() => {
  const marks = document.querySelectorAll('.pen');
  if (!marks.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('pen-draw'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  marks.forEach(m => { m.classList.add('pen-wait'); seen.observe(m); });
})();
