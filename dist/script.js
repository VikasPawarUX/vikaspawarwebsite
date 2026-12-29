'use strict';
const list = document.getElementById('game-list');
let games = [];
function render(filter) {
  const filtered = games.filter(game => filter === 'All' || (filter === 'Word & trivia' ? ['Word', 'Trivia'].includes(game.category) : game.category === filter));
  list.replaceChildren(...filtered.map(game => {
    const link = document.createElement('a'); link.className = 'game-row'; link.href = game.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    const img = document.createElement('img'); img.src = '/' + game.image; img.alt = ''; img.width = 38; img.height = 38; img.loading = 'lazy';
    const text = document.createElement('div'); const title = document.createElement('h3'); title.textContent = game.name;
    const meta = document.createElement('p'); meta.textContent = `${game.category} / ${game.year}${game.status ? ` · ${game.status}` : ''}`;
    text.append(title, meta); link.append(img, text); return link;
  }));
  document.getElementById('filter-status').textContent = `${filtered.length} games shown`;
}
fetch('/games.json').then(response => { if (!response.ok) throw new Error('Unable to load games'); return response.json(); }).then(data => { games = data; const total = String(games.length); const all = document.getElementById('all-games-count'); if (all) all.textContent = total; const shelf = document.querySelector('.shelf-count'); if (shelf) shelf.textContent = `${total} games`; render('All'); }).catch(() => { const message = document.createElement('p'); message.textContent = 'Visit the App Store or Google Play links below to explore my games.'; list.append(message); });
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); render(button.dataset.filter);
}));
const clock = document.getElementById('singapore-time');
function updateClock() { if (clock) { clock.textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Singapore', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date()).replace(/\s/g, ' ').toLowerCase(); clock.dateTime = new Date().toISOString(); } }
updateClock(); setInterval(updateClock, 5000);
// Swap complete game details together after the next artwork is ready.
fetch('/featured-game.json').then(response => {
  if (!response.ok) throw new Error('Featured games unavailable');
  return response.json();
}).then(config => {
  const games = config.games || [config];
  const art = document.querySelector('#feature-art img');
  const frame = document.getElementById('feature-art');
  let selected = config.defaultGame || games[0].id;
  function apply(game) {
    const url = new URL(game.playUrl, location.origin);
    if (url.protocol !== 'https:' && url.origin !== location.origin) return;
    art.src = game.artwork;
    art.alt = game.artworkAlt || game.title;
    frame.style.setProperty('--art-zoom', String(game.artworkZoom || 1));
    document.querySelector('.player-thumbnail').src = game.icon;
    document.getElementById('feature-title').textContent = game.title;
    document.getElementById('feature-description').textContent = game.description;
    document.getElementById('feature-status').textContent = game.status || 'On';
    document.getElementById('feature-play').href = url.href;
    selected = game.id;
  }
  const initial = games.find(game => game.id === selected) || games[0];
  apply(initial);
}).catch(() => {});

/* photo: contact card, on hover with a mouse, on tap, or from the keyboard */
(() => {
  const photo = document.querySelector('.avatar-play');
  if (!photo) return;
  const button = photo.querySelector('.avatar-button');
  const phone = photo.querySelector('.tip-phone');
  // put together here rather than written in the page, so simple spam bots don't pick the number up
  const number = ['+65', '9244', '1058'];
  phone.href = 'tel:' + number.join('');
  phone.lastElementChild.textContent = number.join(' ');
  phone.hidden = false;
  let closing, pointer = '';
  const show = on => {
    clearTimeout(closing);
    photo.classList.toggle('is-on', on);
    button.setAttribute('aria-expanded', String(on));
  };
  photo.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(true); });
  photo.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { clearTimeout(closing); closing = setTimeout(show, 250, false); } });
  button.addEventListener('pointerdown', e => { pointer = e.pointerType; });
  button.addEventListener('click', () => { show(pointer === 'mouse' || !photo.classList.contains('is-on')); pointer = ''; });
  photo.addEventListener('focusout', e => { if (e.relatedTarget && !photo.contains(e.relatedTarget)) show(false); });
  document.addEventListener('pointerdown', e => { if (!photo.contains(e.target)) show(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !photo.classList.contains('is-on')) return;
    if (photo.contains(document.activeElement)) button.focus();
    show(false);
  });
})();

/* Looping game clips: fetched and played only while on screen, and left as a still picture for anyone who prefers less motion.
   The file is fetched whole, because Safari refuses to play a video from a server that cannot send it in parts, and this one cannot. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  document.querySelectorAll('video[data-loop]').forEach(clip => {
    let seen = false, ready;
    const load = () => ready ||= fetch(clip.dataset.loop).then(answer => { if (!answer.ok) throw new Error('Clip unavailable'); return answer.blob(); }).then(file => { clip.src = URL.createObjectURL(file); });
    const sync = () => {
      if (!seen || calm.matches) { clip.pause(); return; }
      load().then(() => { if (seen && !calm.matches) return clip.play(); }).catch(() => {});
    };
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); }, { threshold: .25 }).observe(clip);
    calm.addEventListener('change', sync);
  });
})();
