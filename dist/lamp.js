// The dark mode lamp: hangs at the top of the screen and sways a little as you scroll. Only the small lamp moves: its light stays still, because tilting a screen-sized layer makes scrolling feel jerky.
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const dark = document.createElement('div');
  dark.className = 'lamp-dark';
  dark.setAttribute('aria-hidden', 'true');
  const lamp = document.createElement('div');
  lamp.className = 'lamp';
  lamp.innerHTML = '<button type="button" aria-label="Turn the lights on" title="Turn the lights on"><svg viewBox="0 0 96 92" aria-hidden="true" focusable="false"><defs><radialGradient id="lamp-halo"><stop offset="0" stop-color="#f5deb3" stop-opacity=".5"/><stop offset=".45" stop-color="#f5deb3" stop-opacity=".16"/><stop offset="1" stop-color="#f5deb3" stop-opacity="0"/></radialGradient></defs><circle cx="48" cy="76" r="22" fill="url(#lamp-halo)"/><path class="lamp-cord" d="M48.3 0C47.4 9 48.9 17 48.1 25 47.7 30 48.2 35 48 40"/><path class="lamp-bulb" d="M38.5 70.5C38.8 77 42.6 80.8 48.2 80.7 53.8 80.6 57.3 76.8 57.6 70.3"/><path class="lamp-shade" d="M42.6 40.6C46 39.7 50.4 39.8 53.6 40.5 54.5 42.8 54.8 45.3 54.7 47.9 68.5 50.2 78.4 57.6 82.6 70.2 60 71.9 36 72 13.3 70.6 17.2 58 27.4 50.3 41.4 48 41.3 45.4 41.7 42.9 42.6 40.600Z"/><path class="lamp-line" d="M41.6 48.2C46 49.1 50.4 49 54.6 47.9M25.5 63.2C28.2 59.5 31.8 56.9 36 55.3"/><path class="lamp-line" d="M31 78.5L27.6 83.400M48.2 85.800L48.1 91M65 78.300L68.7 83"/></svg></button>';
  // fireflies: start point (% of the screen), how far they drift (vw, vh), seconds for one wander and one glow; it is all plain CSS
  const flies = document.createElement('div');
  flies.className = 'flies';
  flies.setAttribute('aria-hidden', 'true');
  [[3, 30, 5, 22, 34, 4.6], [96, 22, -5, 26, 38, 5.7], [4, 82, 9, -16, 41, 6.3], [94, 74, -9, 14, 36, 5.1], [34, 97, 26, -5, 46, 7.2]].forEach(([x, y, dx, dy, wander, blink], i) => {
    const fly = document.createElement('i');
    fly.style.cssText = `left:${x}%;top:${y}%;--dx:${dx}vw;--dy:${dy}vh;animation-duration:${wander}s,${blink}s;animation-delay:${-i * 7.3}s,${-i * 1.7}s`;
    flies.append(fly);
  });
  document.body.append(dark, flies, lamp);
  lamp.firstChild.addEventListener('click', () => document.querySelector('.theme-toggle')?.click());

  let angle = 0, speed = 0, frame = 0, last = 0, lastY = scrollY;
  const isDark = () => root.dataset.theme === 'dark';
  const shade = lamp.firstChild;
  const set = () => { shade.style.transform = `rotate(${angle.toFixed(2)}deg)`; };
  let end = 0, low = 0, up = false;
  const measure = () => { end = root.scrollHeight - innerHeight; reach(); };
  function reach() {
    // the last screen can't scroll up into the light, so the light goes down to it
    const near = 1 - Math.min(1, Math.max(0, (end - scrollY) / (innerHeight * .5)));
    const nextLow = Math.round(near * innerHeight * .1), nextUp = scrollY > 60;
    if (nextUp !== up) { up = nextUp; lamp.classList.toggle('lamp-up', up); }
    if (nextLow !== low) { low = nextLow; dark.style.transform = `translateY(${low}px)`; }
  }
  function step(now) {
    const dt = Math.min(.032, (now - last) / 1000 || .016);
    last = now;
    speed += (-42 * angle - 2.6 * speed) * dt;
    angle = Math.max(-4, Math.min(4, angle + speed * dt));
    if (Math.abs(angle) < .04 && Math.abs(speed) < .15) { angle = speed = 0; frame = 0; set(); return; }
    set();
    frame = requestAnimationFrame(step);
  }
  function push(amount) {
    if (still.matches) return;
    speed = Math.max(-14, Math.min(14, speed + amount));
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  }
  addEventListener('scroll', () => {
    const moved = scrollY - lastY; lastY = scrollY;
    if (!isDark()) return;
    reach();
    push(Math.max(-3, Math.min(3, moved * .04)));
  }, { passive: true });
  addEventListener('resize', measure, { passive: true });
  new ResizeObserver(measure).observe(document.body);
  new MutationObserver(() => { if (isDark()) { measure(); push(14); } }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  measure();
})();
