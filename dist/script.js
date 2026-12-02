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
function openGameShelf() { if (location.hash === '#games') document.querySelector('.game-archive').open = true; }
openGameShelf(); window.addEventListener('hashchange', openGameShelf);
const clock = document.getElementById('singapore-time');
function updateClock() { if (clock) { clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Singapore', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date()); clock.dateTime = new Date().toISOString(); } }
updateClock(); setInterval(updateClock, 60000);
const copyButton = document.querySelector('.copy-email');
copyButton?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copyButton.dataset.email); copyButton.textContent = 'Copied!'; document.getElementById('copy-status').textContent = 'Email address copied'; setTimeout(() => { copyButton.textContent = 'Copy email'; }, 1800); }
  catch { document.getElementById('copy-status').textContent = 'Please copy the email address shown below.'; copyButton.textContent = 'Email shown below'; }
});
fetch('/featured-game.json').then(r => { if (!r.ok) throw new Error('Feature configuration unavailable'); return r.json(); }).then(feature => {
  if (feature.description) document.getElementById('feature-description').textContent = feature.description;
  if (feature.status) document.getElementById('feature-status').textContent = feature.status;
  if (feature.title && feature.title !== document.getElementById('feature-title').innerText.replace(/\s+/g, ' ').trim()) document.getElementById('feature-title').textContent = feature.title;
  if (feature.artwork) { const artUrl = new URL(feature.artwork, location.origin); if (artUrl.origin === location.origin || artUrl.protocol === 'https:') { const img = document.getElementById('feature-art').querySelector('img') || document.createElement('img'); img.alt = feature.artworkAlt || feature.title || ''; img.src = artUrl.href; img.addEventListener('load', () => { document.getElementById('feature-art').classList.add('has-artwork'); }, {once:true}); document.getElementById('feature-art').append(img); } }
  if (feature.playUrl) { const url = new URL(feature.playUrl, location.origin); if (url.protocol === 'https:' || url.origin === location.origin) { const button = document.getElementById('feature-play'); const link = document.createElement('a'); link.id = 'feature-play'; link.className = button.className; link.href = url.href; link.append(...Array.from(button.childNodes, node => node.cloneNode(true))); if (url.origin !== location.origin) { link.target = '_blank'; link.rel = 'noopener noreferrer'; } button.replaceWith(link); } }
}).catch(() => {});
