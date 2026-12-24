// The dark mode lamp: hangs at the top of the screen, sways as you scroll, and its light reaches lower near the end of the page.
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = document.createElement('div');
  dark.className = 'lamp-dark';
  dark.setAttribute('aria-hidden', 'true');
  const lamp = document.createElement('div');
  lamp.className = 'lamp';
  lamp.innerHTML = '<button type="button" aria-label="Turn the lights on" title="Turn the lights on"><svg viewBox="0 0 96 92" aria-hidden="true" focusable="false"><path class="lamp-cord" d="M48.3 0C47.4 9 48.9 17 48.1 25 47.7 30 48.2 35 48 40"/><path class="lamp-bulb" d="M38.5 70.5C38.8 77 42.6 80.8 48.2 80.7 53.8 80.6 57.3 76.8 57.6 70.3"/><path class="lamp-shade" d="M42.6 40.6C46 39.7 50.4 39.8 53.6 40.5 54.5 42.8 54.8 45.3 54.7 47.9 68.5 50.2 78.4 57.6 82.6 70.2 60 71.9 36 72 13.3 70.6 17.2 58 27.4 50.3 41.4 48 41.3 45.4 41.7 42.9 42.6 40.600Z"/><path class="lamp-line" d="M41.6 48.2C46 49.1 50.4 49 54.6 47.9M25.5 63.2C28.2 59.5 31.8 56.9 36 55.3"/><path class="lamp-line" d="M31 78.5L27.6 83.400M48.2 85.800L48.1 91M65 78.300L68.7 83"/></svg></button>';
  document.body.append(dark, lamp);
  lamp.firstChild.addEventListener('click', () => document.querySelector('.theme-toggle')?.click());

  let angle = 0, speed = 0, frame = 0, last = 0, lastY = scrollY;
  const isDark = () => root.dataset.theme === 'dark';
  const set = () => { dark.style.setProperty('--lamp-swing', angle.toFixed(2) + 'deg'); lamp.style.setProperty('--lamp-swing', angle.toFixed(2) + 'deg'); };
  function reach() {
    // the last screen can't scroll up into the light, so the light goes down to it
    const left = root.scrollHeight - innerHeight - scrollY;
    const near = 1 - Math.min(1, Math.max(0, left / (innerHeight * .5)));
    lamp.classList.toggle('lamp-up', scrollY > 60);
    dark.style.setProperty('--lamp-low', Math.round(near * innerHeight * .1) + 'px');
  }
  function step(now) {
    const dt = Math.min(.032, (now - last) / 1000 || .016);
    last = now;
    speed += (-42 * angle - 2.6 * speed) * dt;
    angle = Math.max(-7, Math.min(7, angle + speed * dt));
    if (Math.abs(angle) < .04 && Math.abs(speed) < .15) { angle = speed = 0; frame = 0; set(); return; }
    set();
    frame = requestAnimationFrame(step);
  }
  function push(amount) {
    if (still.matches) return;
    speed = Math.max(-34, Math.min(34, speed + amount));
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  }
  addEventListener('scroll', () => {
    const moved = scrollY - lastY; lastY = scrollY;
    if (!isDark()) return;
    reach();
    push(Math.max(-9, Math.min(9, moved * .12)));
  }, { passive: true });
  addEventListener('resize', reach, { passive: true });
  new MutationObserver(() => { if (isDark()) { reach(); push(26); } }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  reach();
})();
