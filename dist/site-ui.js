'use strict';
const toggle = document.querySelector('.theme-toggle');
function syncThemeButton() { if (!toggle) return; const dark = document.documentElement.dataset.theme === 'dark'; toggle.setAttribute('aria-checked', String(dark)); }
syncThemeButton();
toggle?.addEventListener('click', () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('vp-theme', dark ? 'dark' : 'light'); } catch {} syncThemeButton(); });
const yearNode = document.getElementById('year'); if (yearNode) yearNode.textContent = new Date().getFullYear();
(() => {
  const logo = document.querySelector('.site-logo'), back = logo?.querySelector('.logo-back');
  if (!back || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const MAX = 360, ACC = 720;
  let on = false, angle = 0, v = 0, last = 0, raf = 0;
  function step(t) {
    const dt = Math.min((t - last) / 1000, .05); last = t;
    if (on) v = Math.min(MAX, v + ACC * dt);
    else { const left = 360 - (angle % 360 || 360); v = Math.max(20, Math.min(v, Math.sqrt(2 * ACC * left))); if (left <= v * dt) { angle = 0; v = 0; back.style.transform = ''; raf = 0; return; } }
    angle += v * dt; back.style.transform = `rotate(${angle}deg)`;
    raf = requestAnimationFrame(step);
  }
  function set(state) { on = state; if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } }
  logo.addEventListener('mouseenter', () => set(true));
  logo.addEventListener('mouseleave', () => set(false));
  logo.addEventListener('focus', () => set(true));
  logo.addEventListener('blur', () => set(false));
})();
(() => {
  const marks = document.querySelectorAll('.pen');
  if (!marks.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('pen-draw'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  marks.forEach(m => { m.classList.add('pen-wait'); seen.observe(m); });
})();
