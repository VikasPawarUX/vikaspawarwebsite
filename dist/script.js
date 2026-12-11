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
fetch('/games.json').then(response => { if (!response.ok) throw new Error('Unable to load games'); return response.json(); }).then(data => { games = data; render('All'); }).catch(() => { const message = document.createElement('p'); message.textContent = 'Visit the App Store or Google Play links below to explore my games.'; list.append(message); });
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); render(button.dataset.filter);
}));
const clock = document.getElementById('singapore-time');
function updateClock() { if (clock) { clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); clock.dateTime = new Date().toISOString(); } }
updateClock(); setInterval(updateClock, 60000);
// Swap complete game details together after the next artwork is ready.
fetch('/featured-game.json').then(response => {
  if (!response.ok) throw new Error('Featured games unavailable');
  return response.json();
}).then(config => {
  const games = config.games || [config];
  const art = document.querySelector('#feature-art img');
  const frame = document.getElementById('feature-art');
  const buttons = [...document.querySelectorAll('[data-game-direction]')];
  let request = 0;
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
  let requestedIndex = games.findIndex(game => game.id === initial.id);
  const player = document.querySelector('.poki-player');
  const pauseButton = document.querySelector('.game-autoplay');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  let timer;
  function shouldPause() {
    return paused || document.hidden || player.matches(':hover') || player.contains(document.activeElement);
  }
  function schedule() {
    clearTimeout(timer);
    if (games.length > 1 && !shouldPause()) timer = setTimeout(() => advance(1, false), 2000);
  }
  function syncPauseButton() {
    pauseButton.setAttribute('aria-label', paused ? 'Resume automatic game rotation' : 'Pause automatic game rotation');
    pauseButton.innerHTML = paused ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m8 5 11 7-11 7Z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';
  }
  async function advance(direction, manual) {
    requestedIndex = (requestedIndex + direction + games.length) % games.length;
    const game = games[requestedIndex];
    const current = ++request;
    if (game.id === selected) { schedule(); return; }
    const next = new Image();
    next.src = game.artwork;
    try { await next.decode(); } catch {
      if (current === request && manual) document.getElementById('featured-status').textContent = 'Unable to load this game artwork. Please try again.';
      schedule();
      return;
    }
    if (current !== request) return;
    if (!manual && shouldPause()) {
      requestedIndex = games.findIndex(item => item.id === selected);
      schedule();
      return;
    }
    apply(game);
    if (manual) document.getElementById('featured-status').textContent = game.title + ' selected';
    schedule();
  }
  buttons.forEach(button => button.addEventListener('click', () => advance(Number(button.dataset.gameDirection), true)));
  ['pointerenter', 'pointerleave', 'focusin', 'focusout'].forEach(event => player.addEventListener(event, schedule));
  document.addEventListener('visibilitychange', schedule);
  pauseButton.addEventListener('click', () => { paused = !paused; syncPauseButton(); schedule(); });
  reducedMotion.addEventListener('change', event => { paused = event.matches; syncPauseButton(); schedule(); });
  syncPauseButton();
  schedule();
}).catch(() => {});
