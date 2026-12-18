// The workshop journal: a blueprint sketch of the object in view, with its name and one nostalgic line, written on
// the cutting mat beside the game's name. Nothing here is drawn by hand: the sketch is traced from the object's own
// 3D model (its outline edges, with the hidden ones removed), then inked in warm ivory with a slightly unsteady pen.
// Each level supplies its words as `memory: { name, note }`; anything new on the bench gets a page for free.
import { THREE } from './kit.js';
import { t, lang, hand, handLine, wrapLines } from './i18n.js';

const INK = '#f1e7cf';
const FONT = (w, px) => hand(px, w);           // the language's own handwriting (Kalam for the Latin ones)

// ---------- tracing a model ----------
// Trace silhouettes and folds from normals and depth. This decorative image
// uses half the former width and height; the journal lettering stays full size.
const TW = 360, TH = 270;
let target = null;
const nextFrame = () => new Promise(r => requestAnimationFrame(() => r()));
// a budget for each slice of pixel work: give the frame back once it is used up
const slicer = (canWork, ms = 4) => {
  let t = performance.now();
  return async () => {
    if (canWork() && performance.now() - t <= ms) return;
    do { await nextFrame(); } while (!canWork());
    t = performance.now();
  };
};
export async function trace(E, root, canWork = () => true) {
  root.updateWorldMatrix(true, true);
  const inv = root.matrixWorld.clone().invert();
  const parts = [], box = new THREE.Box3(), tmp = new THREE.Box3();
  root.traverse(c => {
    if (!c.isMesh || c.userData.fx || c.userData.tick || !c.userData.solid) return;
    for (let p = c; p; p = p.parent) if (p.visible === false) return;
    const m = inv.clone().multiply(c.matrixWorld);
    c.geometry.boundingBox || c.geometry.computeBoundingBox();
    tmp.copy(c.geometry.boundingBox).applyMatrix4(m);
    box.union(tmp);
    parts.push({ c, m });
  });
  if (box.isEmpty()) return null;
  const diag = box.getSize(new THREE.Vector3()).length();
  const scene = new THREE.Scene();
  const add = (o, m, order) => { o.matrixAutoUpdate = false; o.matrix.copy(m); o.renderOrder = order; scene.add(o); return o; };
  const solids = parts.map(({ c, m }) => add(new THREE.Mesh(c.geometry), m, 0));
  // a draughtsman's three-quarter view, from the front left and a little above
  const az = -0.62, el = 0.5, dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const ctr = box.getCenter(new THREE.Vector3());
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, diag * 1.4, diag * 2.6);    // a tight depth range: fine depth steps
  cam.position.copy(ctr).addScaledVector(dir, diag * 2); cam.up.set(0, 1, 0); cam.lookAt(ctr); cam.updateMatrixWorld();
  const r = new THREE.Vector3(), u = new THREE.Vector3();
  cam.matrixWorld.extractBasis(r, u, new THREE.Vector3());
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (let i = 0; i < 8; i++) {
    const p = new THREE.Vector3(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(ctr);
    const x = p.dot(r), y = p.dot(u); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  let hw = (x1 - x0) / 2 * 1.04, hh = (y1 - y0) / 2 * 1.04;
  if (hw / hh > TW / TH) hh = hw * TH / TW; else hw = hh * TW / TH;
  Object.assign(cam, { left: cx - hw, right: cx + hw, top: cy + hh, bottom: cy - hh });
  cam.updateProjectionMatrix();

  target ??= new THREE.WebGLRenderTarget(TW, TH);
  const R = E.r;
  const pass = solidMat => {
    for (const o of solids) o.material = solidMat;
    const prev = R.getRenderTarget(), col = R.getClearColor(new THREE.Color()), alpha = R.getClearAlpha();
    const shadow = R.shadowMap.needsUpdate;
    try {
      R.shadowMap.needsUpdate = false;
      R.setRenderTarget(target); R.setClearColor(0x000000, 0); R.clear(); R.render(scene, cam);
      const px = new Uint8Array(TW * TH * 4);
      if (R.readRenderTargetPixelsAsync) return R.readRenderTargetPixelsAsync(target, 0, 0, TW, TH, px).then(() => px);
      R.readRenderTargetPixels(target, 0, 0, TW, TH, px);
      return Promise.resolve(px);
    } finally {
      R.setRenderTarget(prev); R.setClearColor(col, alpha); R.shadowMap.needsUpdate = shadow;
    }
  };
  const normalMat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
  const depthMat = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  const slice = slicer(canWork);
  let N, D;
  try {
    N = await pass(normalMat);
    do { await nextFrame(); } while (!canWork());
    // A repair may have replaced the station while the trace was paused.
    for (let ancestor = root; ancestor !== E.scene; ancestor = ancestor.parent) if (!ancestor) return undefined;
    D = await pass(depthMat);
  } finally {
    normalMat.dispose();
    depthMat.dispose();
  }

  // find the outline: compare each pixel with its right and lower neighbours
  const out = new Uint8ClampedArray(TW * TH * 4);
  const ink = (i, a) => { const k = i * 4; out[k] = out[k + 1] = out[k + 2] = 255; out[k + 3] = Math.max(out[k + 3], a); };
  const edgeAt = (i, j) => {
    const a = N[i * 4 + 3] > 0, b = N[j * 4 + 3] > 0;
    if (a !== b) return 255;                                         // the silhouette
    if (!a) return 0;
    if (Math.abs(D[i * 4] - D[j * 4]) > 6) return 230;              // one part in front of another
    const nd = Math.abs(N[i * 4] - N[j * 4]) + Math.abs(N[i * 4 + 1] - N[j * 4 + 1]) + Math.abs(N[i * 4 + 2] - N[j * 4 + 2]);
    return nd > 150 ? 210 : 0;                                       // a sharp fold
  };
  for (let y = 0; y < TH - 1; y++) {
    if (y % 16 === 0) await slice();
    for (let x = 0; x < TW - 1; x++) {
      const i = y * TW + x;
      const e = Math.max(edgeAt(i, i + 1), edgeAt(i, i + TW));
      if (e) { ink(i, e); ink(i + 1, e * 0.6); ink(i + TW, e * 0.6); }
    }
  }
  // the drawing's own extent (in canvas rows, top down), so the page can crop to it
  let bx0 = TW, bx1 = 0, by0 = TH, by1 = 0;
  for (let y = 0; y < TH; y++) {
    if (y % 32 === 0) await slice();
    for (let x = 0; x < TW; x++) if (out[(y * TW + x) * 4 + 3]) { if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; const yy = TH - 1 - y; if (yy < by0) by0 = yy; if (yy > by1) by1 = yy; }
  }
  await slice();

  const cv = document.createElement('canvas'); cv.width = TW; cv.height = TH;
  const x = cv.getContext('2d'), img = x.createImageData(TW, TH);
  for (let y = 0; y < TH; y++) img.data.set(out.subarray((TH - 1 - y) * TW * 4, (TH - y) * TW * 4), y * TW * 4);   // GL rows run bottom-up
  x.putImageData(img, 0, 0);
  cv.crop = bx1 > bx0 ? { x: Math.max(0, bx0 - 2), y: Math.max(0, by0 - 2), w: Math.min(TW, bx1 + 3) - Math.max(0, bx0 - 2), h: Math.min(TH, by1 + 3) - Math.max(0, by0 - 2) } : { x: 0, y: 0, w: TW, h: TH };
  return cv;
}

// ---------- inking the sketch ----------
// The traced lines, inked twice with a tiny offset (a hand going over its own lines), plus a few drafting marks:
// a dimension line under the object, a height mark beside it and a centre cross.
// (`left`: hold the sketch to the box's left edge rather than centring it)
function sketch(x, lines, bx, by, bw, bh, rnd, firm = false, left = false) {
  const c = lines.crop, s = Math.min(bw / c.w, bh / c.h), w = c.w * s, h = c.h * s, ox = left ? bx : bx + (bw - w) / 2, oy = by + (bh - h) / 2;
  const ink = document.createElement('canvas'); ink.width = x.canvas.width; ink.height = x.canvas.height;
  const k = ink.getContext('2d');
  k.save(); k.translate(ox + w / 2, oy + h / 2); k.rotate(-0.025); k.translate(-w / 2, -h / 2);
  const draw = (dx, dy, a) => { k.globalAlpha = a; k.drawImage(lines, c.x, c.y, c.w, c.h, dx, dy, w, h); };
  draw(0, 0, 1); draw(1.3, 0, 0.8); draw(0, 1.3, 0.8);           // a firm pen
  if (firm) { draw(0.7, 0.7, 1); draw(-0.7, 0.6, 0.7); }           // (a broader nib for a small page)
  draw(2.6, 1.8, 0.35); draw(-1.6, 2.2, 0.25);                     // and a hand going over its own lines
  k.restore();
  // drafting marks, in a finer pen
  k.globalAlpha = firm ? 0.8 : 0.7; k.strokeStyle = '#fff'; k.lineWidth = firm ? 3 : 2; k.lineCap = 'round';
  const wob = (x0, y0, x1, y1) => { k.beginPath(); k.moveTo(x0, y0); k.quadraticCurveTo((x0 + x1) / 2 + (rnd() - 0.5) * 3, (y0 + y1) / 2 + (rnd() - 0.5) * 3, x1, y1); k.stroke(); };
  const dy = oy + h + 22, l = ox + w * 0.1, r = ox + w * 0.9;
  wob(l, dy, r, dy); wob(l, dy - 9, l, dy + 9); wob(r, dy - 9, r, dy + 9);
  for (const [a, b] of [[l, 1], [r, -1]]) { wob(a, dy, a + b * 14, dy - 6); wob(a, dy, a + b * 14, dy + 6); }
  const hx = ox + w + 22, t = oy + h * 0.15, bt = oy + h * 0.85;
  wob(hx, t, hx, bt); wob(hx - 8, t, hx + 8, t); wob(hx - 8, bt, hx + 8, bt);
  const cx = ox - 18, cy = oy + 10;
  wob(cx - 12, cy, cx + 12, cy); wob(cx, cy - 12, cx, cy + 12);
  k.beginPath(); k.arc(cx, cy, 6, 0, Math.PI * 2); k.stroke();
  // tint it all ivory
  k.globalAlpha = 1; k.globalCompositeOperation = 'source-in'; k.fillStyle = INK; k.fillRect(0, 0, ink.width, ink.height);
  x.drawImage(ink, 0, 0);
}

// the name in dark ink on a brushed amber highlight (the amber of the title's underline), with three little spark
// ticks off its corner; then the note in ivory, wrapped to the width, with a loose hand-drawn swoosh under it
const AMBER = '#e9b13a', NAVY = '#163a4e';
const NOTE = 1.125;      // the note's size against the page's base size (the name is 1.45 times it)
// the note's lines: a line that a closing mark kept on it (Japanese, Chinese) pushes past the width is wrapped again
// that much narrower, so nothing hangs off the page
function noteLines(x, text, width) {
  let lines = wrapLines(x, text, width);
  for (let w = width, k = 0; k < 4; k++) {
    const over = Math.max(...lines.map(l => x.measureText(l).width)) - width;
    if (over <= 0) break;
    lines = wrapLines(x, text, w -= over);
  }
  return lines;
}
// (hug: how far the highlight reaches past the name, against the name's size)
function words(x, memory, at, y, width, align, size, rnd, hug = 0.38) {
  x.textAlign = 'left'; x.textBaseline = 'alphabetic';
  let ns = size * 1.45;
  x.font = FONT(700, ns);
  // a title too wide with its number in front ("7/10 · ") is written a little smaller, its note left as it was
  const over = (x.measureText(memory.name).width + ns * hug * 2.1 + size * 0.9) / width;
  if (over > 1) { ns /= over; x.font = FONT(700, ns); }
  const nw = x.measureText(memory.name).width, padX = ns * hug;
  const left = align === 'center' ? at - nw / 2 : at + padX;
  // the highlight: a slightly tilted brush stroke, ragged at both ends
  const hx0 = left - padX, hx1 = left + nw + padX * 1.1, hy0 = y - ns * 0.86, hy1 = y + ns * 0.26;
  x.save();
  x.fillStyle = AMBER;
  x.beginPath();
  x.moveTo(hx0 + 6, hy0 + 8);
  for (let i = 1; i <= 8; i++) x.lineTo(hx0 + (hx1 - hx0) * i / 8, hy0 + 4 - i * 1.6 + (rnd() - 0.5) * 5);
  for (let i = 0; i <= 5; i++) x.lineTo(hx1 + (rnd() - 0.3) * 14, hy0 + (hy1 - hy0) * i / 5);
  for (let i = 8; i >= 0; i--) x.lineTo(hx0 + (hx1 - hx0) * i / 8, hy1 + 2 - i * 1.6 + (rnd() - 0.5) * 5);
  for (let i = 5; i >= 0; i--) x.lineTo(hx0 + (rnd() - 0.7) * 14, hy0 + (hy1 - hy0) * i / 5);
  x.closePath(); x.fill();
  x.globalAlpha = 0.14; x.fillStyle = '#fff';                                     // dry-brush streaks
  for (let i = 0; i < 7; i++) x.fillRect(hx0 + rnd() * (hx1 - hx0) * 0.8, hy0 + 6 + rnd() * (hy1 - hy0 - 12), 40 + rnd() * 110, 2 + rnd() * 2);
  x.restore();
  x.fillStyle = NAVY; x.font = FONT(700, ns);
  x.fillText(memory.name, left, y);
  // three spark ticks off the top right corner
  x.save(); x.strokeStyle = AMBER; x.lineWidth = size * 0.13; x.lineCap = 'round';
  const sx = hx1 + size * 0.1, sy = hy0 + size * 0.05;
  for (const [a, l] of [[-1.15, 0.55], [-0.6, 0.62], [-0.08, 0.5]]) { x.beginPath(); x.moveTo(sx + Math.cos(a) * size * 0.2, sy + Math.sin(a) * size * 0.2); x.lineTo(sx + Math.cos(a) * size * (0.2 + l), sy + Math.sin(a) * size * (0.2 + l)); x.stroke(); }
  x.restore();
  // the note
  const fs = size * NOTE;
  x.fillStyle = INK; x.font = FONT(700, fs);
  x.textAlign = align;
  const lines = noteLines(x, memory.note, width), gap = fs * 1.2 * handLine();
  const ty = y + ns * 0.4 + fs * 1.15, tx = align === 'center' ? at : at;
  lines.forEach((t, i) => x.fillText(t, tx, ty + i * gap));
  // a loose swoosh under the last line
  const lw = x.measureText(lines.at(-1)).width, ly = ty + (lines.length - 1) * gap + fs * 0.32;
  const lx0 = align === 'center' ? at - lw / 2 : at, lx1 = Math.min(lx0 + Math.max(lw * 1.15, fs * 3), x.canvas.width - 14);   // never off the page
  x.save(); x.strokeStyle = INK; x.lineWidth = fs * 0.06; x.lineCap = 'round'; x.globalAlpha = 0.85;
  x.beginPath(); x.moveTo(lx0 + fs * 0.6, ly + fs * 0.1); x.quadraticCurveTo((lx0 + lx1) / 2, ly - fs * 0.02, lx1, ly - fs * 0.18); x.stroke();
  x.restore();
}

// how tall the name and its note stand at base size s (from the top of the highlight to the swoosh), or null if
// the name is too wide even written a fifth smaller (words writes a long name that much smaller to fit)
function block(x, memory, width, s, hug = 0.38) {
  const ns = s * 1.45, fs = s * NOTE;
  x.font = FONT(700, ns);
  if (x.measureText(memory.seed ?? memory.name).width + ns * hug * 2.1 + s * 0.9 > width * 1.25) return null;
  x.font = FONT(700, fs);
  const n = noteLines(x, memory.note, width).length;
  return ns * 1.26 + fs * 1.6 + (n - 1) * fs * 1.2 * handLine();
}
// the largest size (up to the one asked for) at which the name fits the width and the note the room below it:
// some languages say the same thing in a good many more letters
function fit(x, memory, width, size, room, hug) {
  let s = size;
  for (; s > size * 0.55; s *= 0.94) { const h = block(x, memory, width, s, hug); if (h !== null && h <= room) return { s, h }; }
  return { s, h: block(x, memory, width, s, hug) ?? room };
}

// one page of the journal. 'wide', for the right half of a wide screen's mat: the sketch left of the words, which
// take the page's height centred, the sketch level with them; `sk` is the sketch's box (left, width, room above,
// room below for the drafting marks), `tx` where the words start, `end` the margin after them.
// 'tall', for a phone: the whole width of the mat under the bench, the sketch held to the top left, the visiting
// card (which main.js lays at the screen's right margin, `card` of the page's width, a real card's 3.5 : 2), the name and its
// note across the page below them, `side` in from either edge.
// Both: `size` the words' base size, `hug` the highlight's reach past the name, `firm` a broader pen for the sketch.
// (main.js sizes the page on the mat from the screen: w is only its size at scale 1)
export const PAGE = {
  wide: { W: 1600, H: 580, w: 4.6, sk: [50, 600, 34, 66], tx: 720, end: 30, size: 58, pad: 24, hug: 0.38, firm: false },
  tall: { W: 1200, H: 720, w: 3.45, card: 0.5, cardAspect: 1.75, gap: 92, side: 26, size: 48, pad: 14, hug: 0.3, firm: true, stack: true },
};
// the height of the tall page's top row: the card's height
export const topRow = P => Math.round(P.W * P.card / P.cardAspect);
function page(lines, memory, form) {
  const P = PAGE[form], { W, H, sk, tx, end, size, pad, hug, firm } = P;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d');
  let k = 7; for (const ch of memory.seed ?? memory.name) k = (k * 31 + ch.charCodeAt(0)) % 2147483647;
  const rnd = () => ((k = (k * 16807) % 2147483647) / 2147483647);
  if (P.stack) {
    // the sketch beside the card (its drafting marks stay clear of it), the words from the edge below them, the
    // gap under the card leaving room for the name's spark ticks
    const top = topRow(P), width = W - P.side * 2, room = H - top - P.gap - pad, f = fit(x, memory, width, size, room, hug);
    if (lines) sketch(x, lines, P.side + 24, 26, W * (1 - P.card) - P.side * 2 - 100, top - 26 - 40, rnd, firm, true);
    words(x, memory, P.side, top + P.gap + f.s * 1.45 * 0.86, width, 'left', f.s, rnd, hug);
  } else {
    const width = W - tx - end, f = fit(x, memory, width, size, H - pad * 2, hug);
    // the sketch's box leaves room round it for the drafting marks (the dimension line under it is the longest)
    if (lines) sketch(x, lines, sk[0], sk[2], sk[1], H - sk[2] - sk[3], rnd, firm);
    words(x, memory, tx, (H - f.h) / 2 + f.s * 1.45 * 0.86, width, 'left', f.s, rnd, hug);
  }
  const texture = new THREE.CanvasTexture(cv);
  texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8;
  return texture;
}

// ---------- the journal on the mat ----------
const INKED = 1.35;
export function makeJournal(E, mat, canPrepare, wakeQueue) {
  const traces = new Map(), pages = new Map();
  const geo = f => new THREE.PlaneGeometry(PAGE[f].w, PAGE[f].w * PAGE[f].H / PAGE[f].W).rotateX(-Math.PI / 2);
  const geos = { wide: geo('wide'), tall: geo('tall') };
  const m = new THREE.Mesh(geos.wide, new THREE.MeshStandardMaterial({
    transparent: true, opacity: 0, roughness: 0.85, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }));
  // A page is written in rather than faded in: its ink appears from left to right behind a soft edge (`ink` runs
  // from 0, nothing, to INKED, all of it), a step in the shader the material compiles anyway, so it costs nothing.
  const ink = { value: INKED };
  m.material.onBeforeCompile = sh => {
    sh.uniforms.uInk = ink;
    sh.fragmentShader = sh.fragmentShader.replace('uniform float opacity;', 'uniform float opacity;\nuniform float uInk;')
      .replace('#include <map_fragment>', `#include <map_fragment>
#ifdef USE_MAP
  diffuseColor.a *= 1.0 - smoothstep(uInk - 0.22, uInk, vMapUv.x + (1.0 - vMapUv.y) * 0.08);
#endif`);
  };
  m.material.customProgramCacheKey = () => 'journal-ink';
  m.rotation.y = -0.02;
  m.receiveShadow = true; m.visible = false;
  m.userData.decor = true; m.userData.fx = true; m.userData.noBounds = true; m.raycast = () => {};
  mat.add(m);
  let current = null, requested = null, form = 'wide', fade = 0, turn = 0, preparing = null;   // the id of the page being made
  const keyFor = st => st.level.id + ':' + form + ':' + lang();
  const setMap = map => {
    if (m.material.map === map) return;
    if (!!m.material.map !== !!map) m.material.needsUpdate = true;
    m.material.map = map;
  };
  const apply = st => setMap(st ? pages.get(keyFor(st)) ?? null : null);
  const tween = (to, dur, ticket, ez) => {
    const from = fade;
    return E.tween(dur, k => { if (turn === ticket) fade = from + (to - from) * k; }, ez);
  };
  // a page is written in quickly, whether it was ready or was drawn after the journal was asked to show it
  const easeOut = k => 1 - (1 - k) ** 3;
  const writeIn = ticket => {
    fade = 0; ink.value = 0; tween(1, 0.2, ticket);
    return E.tween(0.5, k => { if (turn === ticket) ink.value = k * INKED; }, easeOut);
  };
  const reveal = () => writeIn(++turn);

  return {
    mesh: m,
    get id() { return current?.level.id ?? null; },
    get preparing() { return preparing; },
    prime(st) {
      if (preparing || !st?.level.memory || pages.has(keyFor(st))) return false;
      const { level } = st, key = keyFor(st), shape = form;
      preparing = level.id;
      (async () => {
        if (!traces.has(level.id)) {
          const lines = await trace(E, st.ctx.root, canPrepare).catch(() => null);
          if (lines === undefined) return;
          traces.set(level.id, lines);
        }
        do { await nextFrame(); } while (!canPrepare());
        if (key !== keyFor(st)) return;
        const k = `objects.${level.id}.`, name = t(k + 'name', level.memory.name);
        const texture = page(traces.get(level.id), { name, seed: name, note: t(k + 'note', level.memory.note) }, shape);
        // Keep the completed texture resident so selecting the object only binds it.
        do { await nextFrame(); } while (!canPrepare());
        if (key !== keyFor(st)) { texture.dispose(); return; }
        E.r.initTexture(texture);
        pages.set(key, texture);
        if (current?.level.id === level.id) { const late = !m.material.map; apply(current); if (late) reveal(); }
      })().finally(() => { preparing = null; wakeQueue(); });
      return true;
    },
    async show(st, snap = false) {
      const next = st?.level.memory ? st : null;
      if (next?.level.id === requested?.level.id && !snap) return;
      requested = next;
      const ticket = ++turn;
      if (current && !snap && fade > 0) await tween(0, 0.14, ticket);
      if (turn !== ticket) return;
      current = next;
      apply(current);
      wakeQueue();
      if (snap) { fade = next ? 1 : 0; ink.value = INKED; }
      else if (next && m.material.map) await writeIn(ticket);     // (one not drawn yet is written in when it is)
    },
    relang() {
      setMap(null);
      for (const texture of pages.values()) texture.dispose();
      pages.clear();
      wakeQueue();
    },
    setForm(f) {
      if (f === form) return;
      form = f; m.geometry = geos[f]; apply(current); wakeQueue();
    },
    // opacity follows the title (so it leaves with it for a repair) times its own fade
    sync(titleOpacity, titleVisible) {
      m.material.opacity = titleOpacity * fade * 0.92; m.visible = titleVisible && m.material.opacity > 0.003 && !!m.material.map; },
  };
}
