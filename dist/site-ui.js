'use strict';
const toggle = document.querySelector('.theme-toggle');
function syncThemeButton() { if (!toggle) return; const dark = document.documentElement.dataset.theme === 'dark'; toggle.title = dark ? 'Light mode' : 'Dark mode'; toggle.setAttribute('aria-label', toggle.title); }
syncThemeButton();
// The dark mode button clicks like a light switch: a tiny tick, then the lever landing. Made here instead of loading a file; "off" is a little lower than "on".
let audio;
function switchClick(ctx, on) {
  const start = ctx.currentTime + .005;
  [[0, .1, on ? 3400 : 2600], [.034, .2, on ? 2300 : 1500]].forEach(([delay, level, pitch], i) => {
    const at = start + delay, length = Math.ceil(ctx.sampleRate * .03);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate), data = buffer.getChannelData(0);
    for (let n = 0; n < length; n++) data[n] = (Math.random() * 2 - 1) * Math.exp(-n / (ctx.sampleRate * .004));
    const tick = ctx.createBufferSource(), band = ctx.createBiquadFilter(), volume = ctx.createGain();
    tick.buffer = buffer; band.type = 'bandpass'; band.frequency.value = pitch; band.Q.value = 1.1; volume.gain.value = level * 1.6;
    tick.connect(band).connect(volume).connect(ctx.destination); tick.start(at);
    if (!i) return;
    const body = ctx.createOscillator(), thud = ctx.createGain();
    body.frequency.setValueAtTime(on ? 260 : 190, at); body.frequency.exponentialRampToValueAtTime(on ? 150 : 105, at + .04);
    thud.gain.setValueAtTime(.13, at); thud.gain.exponentialRampToValueAtTime(.001, at + .05);
    body.connect(thud).connect(ctx.destination); body.start(at); body.stop(at + .06);
  });
}
function playSwitch(on) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'running') switchClick(audio, on);
    else audio.resume().then(() => switchClick(audio, on)).catch(() => {});
  } catch {}
}
toggle?.addEventListener('click', () => { const dark = document.documentElement.dataset.theme !== 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('vp-theme', dark ? 'dark' : 'light'); } catch {} syncThemeButton(); playSwitch(!dark); });
const yearNode = document.getElementById('year'); if (yearNode) yearNode.textContent = new Date().getFullYear();
(() => {
  const marks = document.querySelectorAll('.pen');
  if (!marks.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('pen-draw'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  marks.forEach(m => { m.classList.add('pen-wait'); seen.observe(m); });
})();
