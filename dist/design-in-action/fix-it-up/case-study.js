'use strict';
// The two playable Pocket Console prototypes. Each one loads only when its Play button is pressed. Only the one
// being played runs: the other is paused (no frames drawn, sound muted) until it is resumed, and a prototype
// scrolled out of view pauses too. Restart throws the old one away, WebGL context included, and starts afresh.
(() => {
  const BASE = '/design-in-action/fix-it-up/';
  const protos = [...document.querySelectorAll('.proto')];
  const S = new Map(protos.map(el => [el, { frame: null, paused: false, why: '', seen: true }]));
  let active = null;

  const $ = (el, sel) => el.querySelector(sel);
  const status = (el, text) => { $(el, '.proto-status').textContent = text; };
  const send = (el, msg) => { try { S.get(el).frame?.contentWindow?.postMessage({ fixItUpCtl: msg }, location.origin); } catch (e) {} };
  const veil = (el, on) => { $(el, '.proto-veil').hidden = !on; };

  function pause(el, why) {
    const s = S.get(el);
    if (!s.frame) return;
    if (s.paused) { if (why === 'other' && s.why !== 'other') { s.why = 'other'; veil(el, true); } return; }
    s.paused = true; s.why = why;
    send(el, 'pause');
    if (why === 'other') veil(el, true);
  }
  function resume(el) {
    const s = S.get(el);
    if (!s.frame) return;
    if (s.paused) { s.paused = false; s.why = ''; send(el, 'resume'); }
    veil(el, false);
    focusOn(el);
  }
  // the one being played: every other running prototype pauses
  function focusOn(el) {
    active = el;
    for (const other of protos) if (other !== el) pause(other, 'other');
  }

  // ---------- the refined prototype's notes: each design principle named at the moment it is at work ----------
  // Read-only: the page looks at the running game (its own ?debug switch exposes the state) and changes nothing in it.
  // `when` is the moment itself, and the note stays at least long enough to read or for as long as the moment lasts.
  // Each shows once per play, one at a time.
  const NOTES = [
    // the helping hand comes out to demonstrate the gesture
    { name: 'Discoverability', text: 'Refined helping-hand guidance to show users how to interact.',
      when: g => g.run.hintShown && !g.doc.getElementById('hand').classList.contains('off') },
    // one screw done: the screwdriver goes on to the next by itself (the initial version had it picked up again for each)
    { name: 'Time to value', text: 'Reduced unnecessary interactions and shortened animations to help users reach their desired outcome faster.',
      when: g => g.run.step?.t === 'tool' && [1, g.run.total - 2].includes(g.run.done) },
    // a part is in hand: rings light up where it goes
    { name: 'Cognitive load', text: 'Added visual cues to help users understand what to do next.',
      when: g => !!g.run.spotRings && [...g.doc.querySelectorAll('.slotring')].some(r => r.style.opacity === '1') },
    // the camera moves in on the detail to work on
    { name: 'Visual hierarchy', text: 'Improved camera movement and zoom to help users focus on what matters.',
      when: g => !!g.run.step?.zoom && g.E.goal.ppu > g.E.view.ppu * 1.05 },
  ];
  const READ = 5, HOLD = 2.5;   // seconds a note stays up, and the least it gets before another moment may take its place
  function watch(el, f) {
    const s = S.get(el), box = document.createElement('div');
    box.className = 'proto-note';
    box.setAttribute('role', 'status');
    $(el, '.proto-stage').append(box);
    const left = new Set(NOTES);
    let now = null, up = 0, last = 0, raf = 0, swap = 0;
    const show = n => {
      now = n; up = 0;
      clearTimeout(swap);
      const put = () => {
        box.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7.8 12.4 2.8 2.8 5.6-5.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><p><strong></strong><span></span></p>';
        $(box, 'strong').textContent = n.name; $(box, 'span').textContent = n.text;
        box.offsetWidth;   // the new words start faded out
        box.classList.add('on');
      };
      if (box.classList.contains('on')) { box.classList.remove('on'); swap = setTimeout(put, 220); } else put();
    };
    const hide = () => { now = null; clearTimeout(swap); box.classList.remove('on'); };
    const look = t => {
      if (s.frame !== f) return;
      raf = requestAnimationFrame(look);
      const dt = Math.min(0.1, (t - last) / 1000); last = t;
      if (s.paused || !s.ready || el.classList.contains('done')) { if (now && !s.paused) hide(); return; }
      try {
        const w = f.contentWindow, run = w.dbg?.runner;
        if (!run) return;
        const g = { run, E: w.E, doc: f.contentDocument };
        if (now) up += dt;
        // a moment that comes too soon after the last waits: it shows if it is still going on, or the next time it comes
        if (!now || up > HOLD) for (const n of left) if (n.when(g)) { left.delete(n); show(n); break; }
        if (now && up > READ && !now.when(g)) hide();
      } catch (e) { cancelAnimationFrame(raf); hide(); }   // the notes are an extra: never in the way of the game
    };
    raf = requestAnimationFrame(look);
    s.unwatch = () => { cancelAnimationFrame(raf); clearTimeout(swap); box.remove(); s.unwatch = null; };
  }

  function start(el) {
    const s = S.get(el), v = el.dataset.version;
    const f = document.createElement('iframe');
    f.src = BASE + v + '/' + (v === 'refined' ? '?debug' : '');
    f.title = (v === 'original' ? 'Initial' : 'Refined') + ' experience, interactive prototype';
    f.setAttribute('allow', 'autoplay');
    s.frame = f; s.paused = false; s.why = '';
    $(el, '.proto-stage').append(f);
    el.classList.add('playing'); el.classList.remove('done');
    const r = $(el, '.proto-restart');
    r.hidden = false; r.lastChild.textContent = 'Restart';
    status(el, 'Loading…');
    clearTimeout(s.slow);
    s.slow = setTimeout(() => { if (s.frame === f && !s.ready) status(el, 'Still loading… try Restart'); }, 20000);
    s.ready = false;
    veil(el, false);
    focusOn(el);
    if (v === 'refined') watch(el, f);
    f.focus({ preventScroll: true });
  }
  function stop(el) {
    const s = S.get(el);
    if (!s.frame) return;
    s.unwatch?.();
    send(el, 'dispose');
    const f = s.frame;
    s.frame = null; s.paused = false;
    setTimeout(() => f.remove(), 60);   // after the context has been given back
  }

  for (const el of protos) {
    $(el, '.proto-play').addEventListener('click', () => start(el));
    $(el, '.proto-restart').addEventListener('click', () => { stop(el); setTimeout(() => start(el), 80); });
    $(el, '.proto-veil').addEventListener('click', () => resume(el));
  }

  // what the prototypes tell the page
  addEventListener('message', e => {
    if (e.origin !== location.origin || !e.data || typeof e.data.fixItUp !== 'string') return;
    const el = protos.find(p => S.get(p).frame?.contentWindow === e.source);
    if (!el) return;
    if (e.data.fixItUp === 'ready') { S.get(el).ready = true; status(el, 'In progress'); }
    else if (e.data.fixItUp === 'done') {
      el.classList.add('done');
      $(el, '.proto-status').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8.2 12.3 2.6 2.6 5-5.2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Complete';
      $(el, '.proto-restart').lastChild.textContent = 'Try again';
    } else if (e.data.fixItUp === 'active') {
      if (S.get(el).paused) resume(el); else if (active !== el) focusOn(el);
    }
  });

  // off screen: paused; back in view: the one being played carries on by itself
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const en of entries) {
        const el = en.target.closest('.proto'), s = S.get(el);
        s.seen = en.intersectionRatio >= 0.25;
        if (!s.seen) pause(el, 'scroll');
        else if (s.paused && s.why === 'scroll' && active === el) resume(el);
      }
    }, { threshold: [0, 0.25, 0.5] });
    for (const el of protos) io.observe($(el, '.proto-stage'));
  }

  // phones and small tablets: Original | Improved
  const tabs = [...document.querySelectorAll('.cs-segment [role="tab"]')];
  function select(tab) {
    for (const t of tabs) {
      const on = t === tab, el = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      el.classList.toggle('selected', on);
      if (!on && matchMedia('(max-width: 820px)').matches) pause(el, 'other');
    }
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      select(n); n.focus();
    });
  });
  select(tabs[0]);

  // leaving the page gives every WebGL context back
  addEventListener('pagehide', () => { for (const el of protos) stop(el); });
  // and coming back to it (the back button) shows the posters again
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    for (const el of protos) {
      el.classList.remove('playing', 'done'); veil(el, false);
      $(el, '.proto-restart').hidden = true; status(el, '');
    }
  });
})();
