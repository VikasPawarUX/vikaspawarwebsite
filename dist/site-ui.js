'use strict';
const toggle = document.querySelector('.theme-toggle');
function syncThemeButton() { if (!toggle) return; const dark = document.documentElement.dataset.theme === 'dark'; toggle.setAttribute('aria-checked', String(dark)); }
syncThemeButton();
toggle?.addEventListener('click', () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('vp-theme', dark ? 'dark' : 'light'); } catch {} syncThemeButton(); });
const yearNode = document.getElementById('year'); if (yearNode) yearNode.textContent = new Date().getFullYear();
