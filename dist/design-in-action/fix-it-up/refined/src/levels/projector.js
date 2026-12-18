// Level 18: a Super 8 home-movie projector from the attic. The side panel comes off for a new lamp, a wipe of the
// shutter and condenser lens and a fresh drive belt; then the reels go on their arms and the film's leader is led
// through the gate and round the guides onto the empty reel. Switched on, the reels turn, the gate chatters and an old
// summer afternoon flickers onto a little screen.
import { THREE } from '../kit.js';
import { V, ease } from '../engine.js';
import { decalMesh } from '../materials.js';
import { sfx } from '../sfx.js';
import { L, Q, FONT, hop, loosen } from './parts.js';
import { assembly, part, socket, screws, repairTools, panelSteps, dusty, wipe, discard, fit } from './workbench-parts.js';

const beige = 0xd9c7a3, beigeDeep = 0xbfa982, brown = 0x5a4030, brownDark = 0x3a2a20, orange = 0xd9824a;
const chrome = 0xc9ccce, inner = 0x2e2824, filmColor = 0x4d3326;
const memory = { name: 'Film Projector', note: 'Before home videos went digital, our favourite memories flickered through a projector.' };
const TURN = 0.3, SHIFT = -0.6;                // the projector stands a little turned, so its screen faces the player
const coverAt = V(-0.225, 0.68, 0.34);
const bulbAt = V(0.14, 0.48, 0.16);
const beltAt = V(-0.6, 0.4, 0.12);
const reelAt = V(0.75, 1.38, 0.4), takeupAt = V(-0.75, 1.38, 0.4);
const lensTip = V(1.0, 0.48, 0), screenAt = V(2.5, 0, 0);
const PATH = {
  reel: V(0.47, 1.38, 0.4), upper: V(0.47, 0.74, 0.38), gate: V(0.47, 0.45, 0.365),
  lower: V(0.47, 0.12, 0.38), corner: V(-0.86, 0.12, 0.38), takeup: V(-0.86, 1.38, 0.4),
};
const THREADS = { gate: ['upper', 'gate'], corner: ['lower', 'corner'], takeup: ['takeup'] };
const panel = panelSteps(['screw0', 'screw1'], { rx: -L, y: 0.03, x: -0.3, z: 1.62, portraitX: 0, portraitZ: 4.45 });

const FRAME = {
  land: [[-3.2, 0, -1.4], [3.2, 0, -1.4], [-3.2, 0, 2.0], [3.2, 0, 2.0], [-1.4, 1.85, 0], [1.4, 1.85, 0]],
  tall: [[-2.05, 0, -1.3], [2.05, 0, -1.3], [-2.05, 0, 4.85], [2.05, 0, 4.85], [-1.4, 1.85, 0], [1.4, 1.85, 0]],
};
const frame = (ctx, E) => FRAME[E.portrait ? 'tall' : 'land'].map(p => ctx.root.localToWorld(V(...p)));
const repairView = { persp: true, margin: 1.08 };

const quiet = o => o.traverse(m => { m.userData.fx = m.userData.noBounds = true; m.userData.solid = false; m.castShadow = false; m.raycast = () => {}; });

function bulb(E, burnt) {
  // a little reflector lamp, built along +y (its mirror opens upward)
  return E.mesh(k => {
    k.rcyl(0.028, 0.05, 0, -0.05, 0, 0xd8d2c4, { seg: 12 });
    for (const x of [-0.012, 0.012]) k.cyl(0.004, 0.004, 0.04, x, -0.075, 0, chrome, { seg: 6 });
    k.lathe([[0.03, 0], [0.065, 0.05], [0.1, 0.12], [0.105, 0.13]], 0, 0, 0, burnt ? 0x5a4c40 : 0xd8b866, { seg: 26 });
    k.lathe([[0.1, 0.122], [0.03, 0.006]], 0, 0, 0, burnt ? 0x2d2520 : 0xf6e7b8, { seg: 26 });
    k.sph(0.022, 0, 0.05, 0, burnt ? 0x3b3029 : 0xfff2c8, { seg: 10 });
    k.ring(0.105, 0.006, 0, 0.13, 0, burnt ? 0x463a31 : chrome, { rx: L, seg: 26 });
  }, 0x3a3026, false, 'metal');
}

function belt(E, old) {
  return E.mesh(k => {
    const half = 0.16, rt = 0.05, rb = 0.065, pts = [];
    for (let i = 0; i <= 10; i++) { const a = -L + i / 10 * Math.PI; pts.push([Math.cos(a) * rt, half + Math.sin(a) * rt]); }
    for (let i = 0; i <= 10; i++) { const a = L + i / 10 * Math.PI; pts.push([Math.cos(a) * rb, -half + Math.sin(a) * rb]); }
    if (old) {
      // stretched and snapped: it hangs off the lower pulley
      const sag = pts.map(([x, y], i) => [x - (i > 10 ? 0.06 * Math.sin((i - 10) / 11 * Math.PI) : 0), y - (i > 10 ? 0.05 : 0), 0]);
      k.tube(sag.slice(0, 19), 0.013, 0x4a3226, { seg: 48, radial: 6 });
      k.tube([[0.04, -0.2, 0], [0.07, -0.26, 0.02], [0.08, -0.31, 0.04]], 0.013, 0x4a3226, { seg: 8, radial: 6 });
    } else k.tube(pts.map(([x, y]) => [x, y, 0]), 0.014, 0x1f1c1a, { seg: 56, radial: 6, closed: true });
  }, 0x1a1512, false, 'rubber');
}

function reel(E, full) {
  // a reel in the xy plane, turning about z; the spindle hole is at the origin
  return E.mesh(k => {
    for (const z of [-0.045, 0.045]) {
      k.ring(0.41, 0.016, 0, 0, z, orange, { seg: 40 });
      for (let i = 0; i < 3; i++) {
        const a = i * Math.PI * 2 / 3 + 0.3;
        k.beam([Math.cos(a) * 0.06, Math.sin(a) * 0.06, z], [Math.cos(a) * 0.4, Math.sin(a) * 0.4, z], 0.022, orange);
      }
      k.rcyl(0.07, 0.012, 0, 0, z - 0.006, orange, { rx: L, seg: 18 });
    }
    k.rcyl(0.05, 0.09, 0, 0, -0.045, 0xb06030, { rx: L, seg: 16 });
    k.rcyl(full ? 0.28 : 0.11, 0.07, 0, 0, -0.035, filmColor, { rx: L, seg: 36 });
  }, 0x8a4a24, false, 'plastic');
}

function leader(E) {
  return E.mesh(k => {
    k.box(0.05, 0.16, 0.006, 0, -0.06, 0, 0x7a5a44);
    k.rbox(0.08, 0.04, 0.03, 0, 0.01, 0, orange, { r: 0.008 });
  }, 0x3a2418, false, 'plastic');
}

// the film: flat runs between the points it passes, drawn inside the projector's own group
function filmLine(main) {
  const geometry = new THREE.BoxGeometry(0.055, 1, 0.004).translate(0, 0.5, 0);
  const material = new THREE.MeshStandardMaterial({ color: 0x7a4c32, roughness: 0.35, metalness: 0.1 });
  const runs = [], up = V(0, 1, 0), d = V();
  return {
    set(points) {
      while (runs.length < points.length - 1) {
        const m = new THREE.Mesh(geometry, material);
        m.userData.fx = m.userData.noBounds = true;
        m.raycast = () => {};
        main.add(m);
        runs.push(m);
      }
      runs.forEach((m, i) => {
        const a = points[i], b = points[i + 1];
        m.visible = !!(a && b);
        if (!m.visible) return;
        d.copy(b).sub(a);
        m.position.copy(a);
        m.scale.set(1, Math.max(d.length(), 1e-4), 1);
        m.quaternion.setFromUnitVectors(up, d.normalize());
      });
    },
    dispose() { geometry.dispose(); material.dispose(); },
  };
}

function filmPoints(ctx) {
  const points = ctx.threaded.map(k => PATH[k].clone());
  if (ctx.threading && ctx.nodes.leader) points.push(ctx.nodes.main.worldToLocal(ctx.nodes.leader.localToWorld(V(0, 0.02, 0))));
  return points;
}

// the home movie: a countdown leader, a title card and a red balloon drifting over a summer field, with grain,
// scratches and a little flicker, drawn into a small canvas only a dozen times a second
function drawFilm(ink, w, h, time, seed) {
  const rnd = n => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280 * n; };
  if (time < 1.5) {
    const n = 3 - Math.floor(time / 0.5), sweep = (time % 0.5) / 0.5;
    ink.fillStyle = '#d8cbb0'; ink.fillRect(0, 0, w, h);
    ink.fillStyle = '#a8977a'; ink.beginPath(); ink.moveTo(w / 2, h / 2);
    ink.arc(w / 2, h / 2, w, -L, -L + sweep * Math.PI * 2); ink.fill();
    ink.strokeStyle = '#3a2e24'; ink.lineWidth = 2;
    for (const r of [0.3, 0.36]) { ink.beginPath(); ink.arc(w / 2, h / 2, h * r, 0, Math.PI * 2); ink.stroke(); }
    ink.beginPath(); ink.moveTo(0, h / 2); ink.lineTo(w, h / 2); ink.moveTo(w / 2, 0); ink.lineTo(w / 2, h); ink.stroke();
    ink.fillStyle = '#2a2018'; ink.font = `bold ${Math.round(h * 0.42)}px Georgia, serif`; ink.textAlign = 'center'; ink.textBaseline = 'middle';
    ink.fillText(String(n), w / 2, h / 2 + 2);
  } else if (time < 2.5) {
    ink.fillStyle = '#2a1f18'; ink.fillRect(0, 0, w, h);
    ink.fillStyle = '#f1e2c2'; ink.font = `bold ${Math.round(h * 0.2)}px Kalam, cursive`; ink.textAlign = 'center'; ink.textBaseline = 'middle';
    ink.fillText('Summer ’79', w / 2, h * 0.48);
  } else {
    const s = time - 2.5;
    const sky = ink.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#8fb3b0'); sky.addColorStop(1, '#efd9a8');
    ink.fillStyle = sky; ink.fillRect(0, 0, w, h);
    ink.fillStyle = '#f7e3a0'; ink.beginPath(); ink.arc(w * 0.8, h * 0.24, h * 0.1, 0, Math.PI * 2); ink.fill();
    ink.fillStyle = '#7f9a5e'; ink.beginPath(); ink.moveTo(0, h * 0.72);
    ink.quadraticCurveTo(w * 0.3, h * 0.58, w * 0.6, h * 0.7); ink.quadraticCurveTo(w * 0.85, h * 0.78, w, h * 0.66); ink.lineTo(w, h); ink.lineTo(0, h); ink.fill();
    ink.fillStyle = '#62804a'; ink.beginPath(); ink.moveTo(0, h * 0.86); ink.quadraticCurveTo(w * 0.5, h * 0.74, w, h * 0.88); ink.lineTo(w, h); ink.lineTo(0, h); ink.fill();
    // a little house and its tree
    ink.fillStyle = '#c9a77c'; ink.fillRect(w * 0.14, h * 0.6, w * 0.12, h * 0.1);
    ink.fillStyle = '#9a5a40'; ink.beginPath(); ink.moveTo(w * 0.12, h * 0.61); ink.lineTo(w * 0.2, h * 0.52); ink.lineTo(w * 0.28, h * 0.61); ink.fill();
    ink.fillStyle = '#4f6a3c'; ink.beginPath(); ink.arc(w * 0.33, h * 0.6, h * 0.07, 0, Math.PI * 2); ink.fill();
    // birds
    ink.strokeStyle = '#4a3a30'; ink.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const bx = ((s * 22 + i * 40) % (w + 30)) - 15, by = h * (0.2 + i * 0.06) + Math.sin(s * 5 + i) * 2;
      ink.beginPath(); ink.moveTo(bx - 5, by - 2); ink.lineTo(bx, by + 1); ink.lineTo(bx + 5, by - 2); ink.stroke();
    }
    // the red balloon, drifting up and swaying on its string
    const bx = w * 0.52 + Math.sin(s * 1.6) * w * 0.06, by = h * 0.92 - s * h * 0.17;
    ink.strokeStyle = '#3a2e24'; ink.lineWidth = 1;
    ink.beginPath(); ink.moveTo(bx, by + h * 0.09); ink.quadraticCurveTo(bx - 6, by + h * 0.18, bx + 2, by + h * 0.26); ink.stroke();
    ink.fillStyle = '#c8473a'; ink.beginPath(); ink.ellipse(bx, by, h * 0.07, h * 0.09, 0, 0, Math.PI * 2); ink.fill();
    ink.fillStyle = 'rgba(255,240,220,0.55)'; ink.beginPath(); ink.ellipse(bx - h * 0.025, by - h * 0.03, h * 0.015, h * 0.025, -0.4, 0, Math.PI * 2); ink.fill();
  }
  // the old film's look: warm tint, grain, a scratch now and then, a soft vignette and a flicker of exposure
  ink.fillStyle = 'rgba(120,80,30,0.16)'; ink.fillRect(0, 0, w, h);
  ink.fillStyle = 'rgba(30,20,10,0.5)';
  for (let i = 0; i < 50; i++) ink.fillRect(rnd(w), rnd(h), 1.2, 1.2);
  ink.fillStyle = 'rgba(255,245,220,0.35)';
  for (let i = 0; i < 18; i++) ink.fillRect(rnd(w), rnd(h), 1, 1);
  if (rnd(1) < 0.35) { ink.fillStyle = 'rgba(250,240,220,0.4)'; ink.fillRect(rnd(w), 0, 1, h); }
  const vig = ink.createRadialGradient(w / 2, h / 2, h * 0.3, w / 2, h / 2, w * 0.62);
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, 'rgba(20,10,0,0.55)');
  ink.fillStyle = vig; ink.fillRect(0, 0, w, h);
  ink.fillStyle = `rgba(0,0,0,${rnd(0.12).toFixed(3)})`; ink.fillRect(0, 0, w, h);
}

// the little screen on its stand, and the beam from the lens to it: made once, the first time the film runs
function screenFor(ctx, E) {
  if (ctx.screen) return ctx.screen;
  const main = ctx.nodes.main, group = new THREE.Group();
  group.position.copy(screenAt);
  group.rotation.y = -L + 0.9;        // angled toward the player rather than square to the beam
  const canvas = document.createElement('canvas');
  canvas.width = 192; canvas.height = 144;
  const ink = canvas.getContext('2d'), map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const picture = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.69), new THREE.MeshBasicMaterial({ map, toneMapped: false, color: 0x2a2a2a }));
  picture.position.set(0, 0.64, 0.016);
  group.add(picture);
  group.add(E.mesh(k => {
    k.rbox(1.02, 0.79, 0.03, 0, 0.245, 0, 0xf1ece0, { r: 0.012 });
    k.cyl(0.02, 0.02, 0.26, 0, 0, -0.03, 0x55504a, { seg: 8 });
    k.rbox(0.5, 0.03, 0.22, 0, 0, -0.03, 0x55504a, { r: 0.01 });
  }, 0x6a645a));
  const length = screenAt.x - lensTip.x;
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff1c8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.05, length, 20, 1, true).rotateZ(-L), beamMat);
  beam.position.set(lensTip.x + length / 2, 0.55, 0);
  beam.rotation.z = Math.atan2(0.64 - 0.48, length) * 0.6;
  main.add(group, beam);
  quiet(group); quiet(beam);
  group.scale.y = 0.001;
  group.visible = beam.visible = false;
  ctx.screen = {
    group, beam, picture, ink, map, w: canvas.width, h: canvas.height,
    dispose() {
      map.dispose(); picture.geometry.dispose(); picture.material.dispose(); beam.geometry.dispose(); beamMat.dispose();
      group.removeFromParent(); beam.removeFromParent();
    },
  };
  return ctx.screen;
}

async function showFilm(ctx, E, secs) {
  const sc = screenFor(ctx, E), { reel: supply, takeup } = ctx.nodes;
  sc.group.visible = true;
  sfx.slide();
  await E.tween(0.45, t => { sc.group.scale.y = Math.max(0.001, ease.out(t)); });
  sfx.click();
  sfx.projector(secs);
  sc.beam.visible = true;
  let shown = -1;
  await E.tween(secs, t => {
    const time = t * secs, fade = Math.min(1, time / 0.3, (secs - time) / 0.35);
    supply.rotation.z = -time * 3.2;
    takeup.rotation.z = -time * 5.5;
    const frame = Math.floor(time * 12);
    if (frame !== shown) {
      shown = frame;
      drawFilm(sc.ink, sc.w, sc.h, time, frame * 7919 + 13);
      sc.map.needsUpdate = true;
      const flick = 0.86 + ((frame * 37) % 10) / 70;
      sc.picture.material.color.setScalar(Math.max(0.17, fade * flick));
      sc.beam.material.opacity = fade * (0.1 + ((frame * 53) % 7) / 140);
    }
  }, ease.lin);
  sc.beam.visible = false;
  sc.picture.material.color.setScalar(0.17);
  await E.wait?.(0.3);
  await E.tween(0.4, t => { sc.group.scale.y = Math.max(0.001, 1 - ease.inOut(t)); });
  sc.group.visible = false;
}

const threadStep = (key, extra = {}) => ({
  t: 'move', item: 'leader', ...extra,
  to: ctx => ({ parent: ctx.nodes.main, pos: PATH[key].clone().add(V(0, key === 'takeup' ? -0.03 : 0, 0.03)), quat: Q() }),
  after(ctx, E) {
    ctx.threaded.push(...THREADS[key]);
    sfx.tick(ctx.threaded.length * 0.12);
    if (key !== 'takeup') return;
    // the leader's caught on the empty reel: a turn winds it on and the film runs the whole path
    ctx.threading = false;
    const lead = ctx.nodes.leader, takeup = ctx.nodes.takeup;
    E.tween(0.5, t => { lead.scale.setScalar(1 - t); takeup.rotation.z = -t * 2.4; }).then(() => { lead.visible = false; });
    ctx.film.set(filmPoints(ctx));
  },
});

export default {
  id: 'projector',
  name: memory.name,
  memory,
  benchScale: 0.8,
  accentAt: [0, 1.9, 0],
  view: { az: 0, pol: 0.95, polPortrait: 0.84, persp: true },
  entryFrame: (E, x) => FRAME[E.portrait ? 'tall' : 'land'].map(p => V(...p).add(V(x, 0, 0))),
  build(E, fixed) {
    const ctx = assembly(), { main } = ctx.nodes;
    main.position.x = SHIFT;
    main.rotation.y = TURN;
    main.add(E.mesh(k => {
      // the plinth, the back half of the body and the frame round the open side
      k.rbox(1.88, 0.08, 0.72, 0.06, 0, -0.02, brown, { r: 0.03 });
      k.rbox(1.62, 0.68, 0.4, -0.1, 0.08, -0.12, beige, { r: 0.05 });
      k.rbox(0.4, 0.68, 0.32, 0.47, 0.08, 0.16, beige, { r: 0.04 });
      k.rbox(0.13, 0.68, 0.32, -0.79, 0.08, 0.16, beige, { r: 0.03 });
      k.rbox(1.06, 0.08, 0.32, -0.225, 0.68, 0.16, beige, { r: 0.02 });
      k.rbox(1.06, 0.08, 0.32, -0.225, 0.08, 0.16, beige, { r: 0.02 });
      k.rbox(1.0, 0.52, 0.012, -0.225, 0.16, 0.08, inner, { r: 0.006 });
      k.rbox(1.64, 0.07, 0.7, -0.1, 0.76, -0.0, brown, { r: 0.035 });
      k.rbox(1.62, 0.035, 0.012, -0.1, 0.62, -0.321, orange);
      // the film channel on the lens block: guide rollers, the gate and its window
      k.rbox(0.18, 0.62, 0.012, 0.47, 0.1, 0.325, brownDark, { r: 0.006 });
      k.rbox(0.12, 0.16, 0.025, 0.47, 0.37, 0.335, chrome, { r: 0.008 });
      k.rbox(0.06, 0.05, 0.01, 0.47, 0.425, 0.35, 0x1a1512);
      for (const [x, y] of [[0.52, 0.74], [0.52, 0.12], [-0.81, 0.12]]) k.rcyl(0.035, 0.05, x, y, 0.33, chrome, { rx: L, seg: 14 });
      // the lens, its focus ring and front glass, pointing along +x
      k.rcyl(0.13, 0.08, 0.66, 0.48, 0, brownDark, { rz: -L, seg: 26 });
      k.rcyl(0.1, 0.26, 0.72, 0.48, 0, 0x2a2420, { rz: -L, seg: 24 });
      k.rcyl(0.112, 0.06, 0.8, 0.48, 0, orange, { rz: -L, seg: 24 });
      k.rcyl(0.105, 0.02, 0.97, 0.48, 0, chrome, { rz: -L, seg: 24 });
      k.rcyl(0.085, 0.01, 0.985, 0.48, 0, 0x34465a, { rz: -L, seg: 22 });
      // the reel arms and their spindles
      k.beam([0.55, 0.8, 0.26], [0.75, 1.38, 0.32], 0.035, beigeDeep);
      k.beam([-0.55, 0.8, 0.26], [-0.75, 1.38, 0.32], 0.035, beigeDeep);
      for (const at of [reelAt, takeupAt]) k.rcyl(0.026, 0.14, at.x, at.y, 0.3, chrome, { rx: L, seg: 10 });
      // inside: the motor and shutter pulleys, the three-bladed shutter and the condenser lens
      for (const [y, r] of [[0.24, 0.065], [0.56, 0.05]]) k.rcyl(r, 0.05, -0.6, y, 0.09, chrome, { rx: L, seg: 16 });
      k.rcyl(0.04, 0.05, -0.3, 0.42, 0.09, chrome, { rx: L, seg: 12 });
      for (let i = 0; i < 3; i++) {
        const a = i * Math.PI * 2 / 3;
        k.beam([-0.3, 0.42, 0.12], [-0.3 + Math.cos(a) * 0.12, 0.42 + Math.sin(a) * 0.12, 0.12], 0.035, 0x3d3a36);
      }
      k.ring(0.08, 0.014, -0.05, 0.48, 0.1, chrome, { seg: 20 });
      k.rcyl(0.07, 0.01, -0.05, 0.48, 0.09, 0x9fb5c0, { rx: L, seg: 20 });
      k.rbox(0.06, 0.2, 0.06, 0.03, 0.38, 0.1, 0x4a423a, { r: 0.01 });
      // feet
      for (const x of [-0.75, 0.85]) for (const z of [-0.3, 0.26]) k.rcyl(0.05, 0.03, x, -0.02, z, brownDark, { seg: 12 });
    }, 0x4a3828, false, 'gloss'));
    part(ctx, 'power', E.mesh(k => {
      k.rbox(0.14, 0.04, 0.09, 0, 0, 0, orange, { r: 0.015 });
    }, 0x7a4020), V(-0.5, 0.83, 0.12));
    const runLabel = decalMesh(0.2, 0.06, 300, (x, w, h) => {
      x.fillStyle = '#f2e6cc'; x.font = `bold ${Math.round(h * 0.6)}px monospace`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('RUN', w / 2, h / 2);
    }, 0.832);
    runLabel.position.set(-0.5, 0.832, -0.03);
    main.add(runLabel);

    part(ctx, fixed ? 'bulb' : 'oldBulb', bulb(E, !fixed), bulbAt, main, Q(0, 0, -L));
    socket(ctx, 'bulbSlot', bulbAt, 'bulb', Q(0, 0, -L));
    part(ctx, fixed ? 'belt' : 'oldBelt', belt(E, !fixed), beltAt);
    socket(ctx, 'beltSlot', beltAt, 'belt');
    if (fixed) { part(ctx, 'reel', reel(E, true), reelAt); part(ctx, 'takeup', reel(E, false), takeupAt); }
    socket(ctx, 'reelSlot', reelAt, 'reel');
    socket(ctx, 'takeupSlot', takeupAt, 'takeup');
    if (!fixed) {
      dusty(ctx, [[-0.3, 0.42, 0.165, 0.28], [-0.05, 0.48, 0.12, 0.2]], 0);
      const lead = part(ctx, 'leader', leader(E), PATH.reel.clone().add(V(0, -0.2, 0.03)));
      lead.visible = false;
    }

    part(ctx, 'cover', E.mesh(k => {
      k.rbox(1.02, 0.52, 0.04, 0, -0.52, 0, beige, { r: 0.02 });
      k.rbox(1.0, 0.03, 0.012, 0, -0.12, 0.024, orange);
      for (let i = 0; i < 6; i++) k.rbox(0.26, 0.016, 0.01, -0.28, -0.44 + i * 0.045, 0.024, beigeDeep, { r: 0.005 });
    }, 0x6a5840, false, 'gloss'), coverAt);
    const brand = decalMesh(0.5, 0.1, 360, (x, w, h) => {
      x.fillStyle = '#5a4030'; x.font = FONT(h * 0.7); x.textBaseline = 'middle';
      x.fillText('LUMIGRAF 8', 2, h * 0.55);
    });
    brand.rotation.x = L; brand.position.set(0.2, -0.23, 0.022);
    ctx.nodes.cover.add(brand);
    const super8 = decalMesh(0.3, 0.06, 360, (x, w, h) => {
      x.fillStyle = '#d9824a'; x.font = `bold ${Math.round(h * 0.7)}px monospace`; x.textBaseline = 'middle';
      x.fillText('SUPER 8', 2, h * 0.55);
    });
    super8.rotation.x = L; super8.position.set(0.25, -0.34, 0.022);
    ctx.nodes.cover.add(super8);
    screws(E, ctx, [[-0.66, 0.6, 0.375], [0.21, 0.24, 0.375]], { upright: 1, seatColor: beigeDeep });
    socket(ctx, 'coverSlot', coverAt, 'cover');

    ctx.film = filmLine(main);
    ctx.threaded = fixed ? Object.keys(PATH) : [];
    if (fixed) ctx.film.set(filmPoints(ctx));
    ctx.update = () => { if (ctx.threading) ctx.film.set(filmPoints(ctx)); };
    ctx.dispose = () => { ctx.screen?.dispose(); ctx.screen = null; ctx.film.dispose(); };
    return ctx;
  },
  tools(E, ctx) {
    return repairTools(ctx, E, { bulb: bulb(E, false), belt: belt(E, false), reel: reel(E, true), takeup: reel(E, false) },
      { traySize: [1.1, 0.9] });
  },
  layout(portrait) {
    return portrait ? {
      driver: [-1.35, 0.085, 1.55, 0, 0, L], dish: [-0.3, 0, 1.5], tray: [0.95, 0, 1.6], cloth: [1.15, 0, 2.65],
      bulb: [-1.35, 0.105, 2.6, 0, 0, -L], belt: [-0.3, 0.02, 2.6, 0, -L],
      reel: [-0.95, 0.06, 3.55, 0, -L], takeup: [0.95, 0.06, 3.55, 0, -L],
    } : {
      driver: [2.7, 0.085, -0.3, 0, 0, L], dish: [2.75, 0, 0.5], tray: [2.55, 0, 1.45], cloth: [1.3, 0, 1.55],
      bulb: [-2.65, 0.105, -0.85, 0, 0, -L], belt: [-2.6, 0.02, 0.2, 0, -L],
      reel: [-2.5, 0.06, 1.35, 0, -L], takeup: [-1.45, 0.06, 1.6, 0, -L],
    };
  },
  steps: [
    { ...panel.open[0], hintNow: true },
    panel.open[1],
    discard('oldBulb', [0, 0.12, 0], [0, 0, -L]),
    fit('bulb'),
    { ...wipe(2), surface(ctx) {
      const main = ctx.nodes.main, center = main.localToWorld(V(-0.2, 0.45, 0.14));
      const normal = V(0, 0, 1).transformDirection(main.matrixWorld);
      const quat = main.getWorldQuaternion(new THREE.Quaternion()).multiply(Q(L));
      return { center, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(normal, center), quat, highlight: ctx.nodes.main };
    } },
    discard('oldBelt', [0, 0.04, 0], [-L, 0, 0]),
    fit('belt'),
    ...panel.close,
    { t: 'place', items: ['reel', 'takeup'], slots: ['reelSlot', 'takeupSlot'], focus: ['main', 'reel', 'takeup'], hintNow: true,
      after(ctx) {
        ctx.threaded = ['reel'];
        ctx.threading = true;
        ctx.nodes.leader.visible = true;
        loosen(ctx, 'leader');
      } },
    threadStep('gate', { hintNow: true, teach: true }),
    threadStep('corner', { teach: true }),
    threadStep('takeup', { teach: true }),
    { t: 'tap', item: 'power', pressAxis: 'y', depth: 0.02, run: (ctx, E) => showFilm(ctx, E, 6.5) },
  ].map(step => ({ ...step, focus: frame, zoom: repairView, dim: false })),
  tapHome(ctx, E, fixed) {
    return hop(ctx, E, fixed, () => {
      if (!fixed) return;
      sfx.projector(1.4);
      const { reel: supply, takeup } = ctx.nodes;
      E.tween(1.4, t => { supply.rotation.z = -t * 4.5; takeup.rotation.z = -t * 7.7; });
    });
  },
};
