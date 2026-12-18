// Level 12: a pastel-blue mechanical sewing machine, handed down through the family. The access panel on its pillar
// comes off for a new drive belt and a wipe of the mechanism; then a straight needle, a fresh spool and a simple
// threading (a little brass threader carried through the guide, the tension discs and the needle's eye). A scrap of
// fabric goes under the foot, a turn of the handwheel makes the first stitches, and the motor sews the rest.
import { THREE } from '../kit.js';
import { V, ease } from '../engine.js';
import { decalMesh } from '../materials.js';
import { sfx } from '../sfx.js';
import { L, Q, hop } from './parts.js';
import { assembly, part, socket, screws, repairTools, panelSteps, dusty, wipe, discard, fit } from './workbench-parts.js';

const blue = 0x8fb8cf, blueDeep = 0x6d97b0, ivory = 0xf2e8d0, gold = 0xc9a24f, steel = 0xb7bec2;
const dark = 0x3d4248, threadRed = 0xc9504c, wood = 0xb88552, leather = 0xc08a56;
const memory = { name: 'Sewing Machine', note: 'Every little stitch held a memory, from mended clothes to handmade treasures.' };
const coverAt = V(0.8, 0.8, 0.28);
const beltAt = V(0.8, 0.82, 0.2);
const barAt = V(-0.95, 0.46, 0.14);
const spoolAt = V(0.45, 1.46, 0);
const fabricAt = V(-0.72, 0.262, 0.08);
const wheelAt = V(1.08, 1.2, 0);
const GUIDES = { spool: V(0.45, 1.69, 0.04), guide: V(-0.35, 1.52, 0.14), tension: V(-0.98, 1.2, 0.3), eye: V(0, -0.13, 0) };
const STITCHES = 15, HAND_STITCHES = 3, FEED = 0.032;
const panel = panelSteps(['screw0', 'screw1'], { rx: -L, y: 0.03, x: 1.6, z: 1.35, portraitX: 0.05, portraitZ: 2.45 });

const FRAME = {
  land: [[-3.2, 0, -1.3], [3.2, 0, -1.3], [-3.2, 0, 1.95], [3.2, 0, 1.95], [-1.3, 1.8, 0], [1.3, 1.8, 0]],
  tall: [[-1.75, 0, -0.6], [1.75, 0, -0.6], [-1.75, 0, 3.6], [1.75, 0, 3.6], [-1.3, 1.8, 0], [1.3, 1.8, 0]],
};
const frame = (ctx, E) => FRAME[E.portrait ? 'tall' : 'land'].map(p => ctx.root.localToWorld(V(...p)));
const repairView = { persp: true, margin: 1.08 };

function belt(E, old) {
  return E.mesh(k => {
    const top = [0, 0.38], bottom = [0, -0.37], rt = 0.125, rb = 0.075, pts = [];
    for (let i = 0; i <= 12; i++) { const a = -L + i / 12 * Math.PI; pts.push([top[0] + Math.cos(a) * rt, top[1] + Math.sin(a) * rt]); }
    for (let i = 0; i <= 12; i++) { const a = L + i / 12 * Math.PI; pts.push([bottom[0] + Math.cos(a) * rb, bottom[1] + Math.sin(a) * rb]); }
    if (old) {
      // dried out, stretched slack and split: it sags off the pulleys
      const sag = pts.map(([x, y], i) => [x - (i > 12 ? 0.11 * Math.sin((i - 12) / 13 * Math.PI) : 0), y - (i > 12 ? 0.05 : 0), 0]);
      k.tube(sag.slice(0, 23), 0.02, 0x5a3b2a, { seg: 60, radial: 6 });
      k.tube([[0.06, -0.33, 0], [0.11, -0.4, 0.02], [0.13, -0.47, 0.05]], 0.02, 0x5a3b2a, { seg: 10, radial: 6 });
      for (const y of [0.1, -0.12]) k.box(0.05, 0.006, 0.03, 0.125, y, 0.012, 0x2f2018);
    } else k.tube(pts.map(([x, y]) => [x, y, 0]), 0.022, leather, { seg: 72, radial: 6, closed: true });
  }, 0x3a2418, false, 'rubber');
}

function needle(E, bent) {
  return E.mesh(k => {
    k.rcyl(0.022, 0.06, 0, -0.06, 0, steel, { seg: 10 });
    if (bent) k.tube([[0, -0.06, 0], [0, -0.1, 0], [0.012, -0.13, 0.02], [0.045, -0.16, 0.04]], 0.01, 0x9aa0a2, { seg: 12, radial: 6 });
    else { k.cyl(0.011, 0.011, 0.12, 0, -0.18, 0, steel, { seg: 8 }); k.cone(0.011, 0.03, 0, -0.18, 0, steel, { seg: 8, rx: Math.PI }); }
  }, 0x5a6064, false, 'metal');
}

function spool(E) {
  return E.mesh(k => {
    for (const y of [0, 0.22]) k.rcyl(0.125, 0.035, 0, y, 0, wood, { seg: 22 });
    k.rcyl(0.1, 0.19, 0, 0.03, 0, threadRed, { seg: 22 });
    for (let i = 0; i < 6; i++) k.ring(0.101, 0.004, 0, 0.055 + i * 0.03, 0, 0xa83d3a, { rx: L, seg: 20 });
  }, 0x6e4a2c);
}

function threader(E) {
  return E.mesh(k => {
    k.rcyl(0.06, 0.016, 0, 0, 0, gold, { seg: 18 });
    k.beam([0.05, 0.008, 0], [0.16, 0.008, -0.04], 0.008, steel);
    k.beam([0.05, 0.008, 0], [0.16, 0.008, 0.04], 0.008, steel);
    k.beam([0.16, 0.008, -0.04], [0.22, 0.008, 0], 0.008, steel);
    k.beam([0.16, 0.008, 0.04], [0.22, 0.008, 0], 0.008, steel);
  }, 0x7a5a24, false, 'metal');
}

function fabric(E) {
  const g = E.mesh(k => k.rbox(0.7, 0.012, 0.55, 0, 0, 0, 0xf3d6c8, { r: 0.006 }), 0xa77060, false, 'rubber');
  const print = decalMesh(0.68, 0.53, 260, (x, w, h) => {
    x.fillStyle = '#f5ddd0'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const cx = (i * 61 + 23) % w, cy = (i * 37 + 17) % h, r = 7 + (i % 3) * 2;
      x.fillStyle = ['#d98a8a', '#e9b26b', '#8fb8cf'][i % 3];
      for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; x.beginPath(); x.arc(cx + Math.cos(a) * r * 0.7, cy + Math.sin(a) * r * 0.7, r * 0.45, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(cx, cy, r * 0.32, 0, Math.PI * 2); x.fill();
    }
  }, 0.0125);
  g.add(print);
  // the line of stitches, revealed one by one as the fabric feeds through
  const stitches = E.mesh(k => { for (let i = 0; i < STITCHES; i++) k.box(0.021, 0.004, 0.009, -0.23 + i * FEED, 0.012, 0.06, threadRed); }, 0x7a2c2a);
  stitches.userData.fx = stitches.userData.noBounds = true;
  stitches.userData.solid = false;
  stitches.castShadow = false;
  stitches.raycast = () => {};
  stitches.userData.per = stitches.geometry.attributes.position.count / STITCHES;
  stitches.geometry.setDrawRange(0, 0);
  g.add(stitches);
  g.userData.stitches = stitches;
  return g;
}

// the thread: straight runs between the points it passes, drawn as thin rods inside the machine's own group
function threadLine(main) {
  const geometry = new THREE.CylinderGeometry(0.008, 0.008, 1, 6, 1, true).translate(0, 0.5, 0);
  const material = new THREE.MeshStandardMaterial({ color: threadRed, roughness: 0.85 });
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
  };
}

// the machine at `stitches` (a running count): the needle bar bobs once a stitch, the fabric feeds along and the
// stitches already made show
function sew(ctx, stitches) {
  const { needleBar, fabric: cloth, wheel } = ctx.nodes;
  needleBar.position.y = barAt.y - 0.08 * (0.5 - 0.5 * Math.cos(stitches * Math.PI * 2));
  if (wheel && ctx.spinWheel) wheel.rotation.x = -stitches * Math.PI * 2;
  if (!cloth) return;
  cloth.position.x = fabricAt.x - stitches * FEED;
  const line = cloth.userData.stitches, made = Math.min(STITCHES, Math.floor(stitches + 0.35));
  line.geometry.setDrawRange(0, made * line.userData.per);
}

function threadPoints(ctx, tip) {
  const main = ctx.nodes.main, eye = () => main.worldToLocal(ctx.nodes.needleBar.localToWorld(GUIDES.eye.clone()));
  const points = ctx.threaded.map(k => (k === 'eye' ? eye() : GUIDES[k].clone()));
  if (tip) points.push(tip);
  else if (ctx.threaded.includes('eye')) points.push(eye().add(V(0.02, -0.06, 0.05)));
  return points;
}

const threadStep = (key, extra = {}) => ({
  t: 'move', item: 'threader', ...extra,
  to: (ctx, E) => {
    const at = key === 'eye' ? ctx.nodes.main.worldToLocal(ctx.nodes.needleBar.localToWorld(GUIDES.eye.clone())).add(V(0.06, 0, 0.05)) : GUIDES[key].clone().add(V(0.05, 0, 0.04));
    return { parent: ctx.nodes.main, pos: at, quat: Q(0, 0, key === 'eye' ? 0 : -0.3) };
  },
  after(ctx, E) {
    ctx.threaded.push(key);
    sfx.tick(ctx.threaded.length * 0.2);
    if (key !== 'eye') return;
    // pulled through the eye: the threader goes back to its spot and the thread's end hangs from the needle
    const t = ctx.nodes.threader;
    ctx.threading = false;
    ctx.root.attach(t);
    E.move(t, { pos: ctx.home.threader.pos, quat: ctx.home.threader.quat, dur: 0.4, arc: 0.3 });
    ctx.thread.set(threadPoints(ctx));
  },
});

export default {
  id: 'sewing',
  name: memory.name,
  memory,
  benchScale: 0.78,
  accentAt: [0.2, 1.9, 0],
  view: { az: 0, pol: 0.98, polPortrait: 0.86, persp: true },
  entryFrame: (E, x) => FRAME[E.portrait ? 'tall' : 'land'].map(p => V(...p).add(V(x, 0, 0))),
  build(E, fixed) {
    const ctx = assembly(), { main } = ctx.nodes;
    main.rotation.y = -0.35;           // a three-quarter turn, so the handwheel on the right shows its face
    main.add(E.mesh(k => {
      // the bed, its ivory plate and the needle plate
      k.rbox(2.5, 0.24, 1.0, 0, 0, 0, blue, { r: 0.07 });
      k.rbox(2.42, 0.03, 0.92, 0, 0.01, 0, blueDeep, { r: 0.02 });
      k.rbox(1.05, 0.02, 0.74, -0.72, 0.24, 0.04, ivory, { r: 0.01 });
      k.rbox(0.32, 0.014, 0.24, -0.95, 0.256, 0.12, steel, { r: 0.006 });
      for (let i = 0; i < 3; i++) k.box(0.13, 0.006, 0.018, -0.95, 0.268, 0.07 + i * 0.035, dark);
      // the pillar (its front open under the access panel), arm and head
      k.rbox(0.5, 1.2, 0.46, 0.8, 0.22, -0.07, blue, { r: 0.08 });
      for (const x of [0.565, 1.035]) k.rbox(0.03, 1.12, 0.14, x, 0.26, 0.23, blue, { r: 0.012 });
      k.rbox(0.47, 1.0, 0.012, 0.8, 0.3, 0.163, 0x55768a, { r: 0.004 });
      k.rbox(2.08, 0.42, 0.5, 0.02, 1.02, 0, blue, { r: 0.16 });
      k.rbox(0.46, 0.88, 0.52, -0.98, 0.6, 0, blue, { r: 0.12 });
      k.rbox(0.47, 0.035, 0.53, -0.98, 1.1, 0, gold, { r: 0.01 });
      // pulleys inside the pillar (the motor's below, the handwheel's above)
      k.rcyl(0.11, 0.05, 0.8, 1.2, 0.17, steel, { rx: L, seg: 20 });
      k.rcyl(0.07, 0.05, 0.8, 0.45, 0.17, steel, { rx: L, seg: 18 });
      k.rcyl(0.16, 0.12, 0.8, 0.29, -0.05, dark, { seg: 20 });
      // the presser foot, its bar, the tension discs, take-up lever and the thread guide
      k.cyl(0.02, 0.02, 0.32, -0.84, 0.29, 0.14, steel, { seg: 10 });
      k.rbox(0.18, 0.022, 0.13, -0.88, 0.266, 0.12, steel, { r: 0.008 });
      for (const z of [0.27, 0.3]) k.rcyl(0.06, 0.012, -0.98, 1.2, z, z > 0.28 ? gold : steel, { rx: L, seg: 18 });
      k.rcyl(0.02, 0.05, -0.98, 1.2, 0.31, steel, { rx: L, seg: 10 });
      k.beam([-0.92, 1.33, 0.27], [-0.8, 1.4, 0.29], 0.025, steel);
      k.ring(0.028, 0.007, -0.35, 1.5, 0.14, steel, { seg: 12 });
      k.beam([-0.35, 1.44, 0.14], [-0.35, 1.47, 0.14], 0.012, steel);
      // spool pin, stitch-length dial and the motor's power switch plate
      k.cyl(0.018, 0.018, 0.3, spoolAt.x, 1.44, spoolAt.z, steel, { seg: 10 });
      k.rcyl(0.11, 0.05, 0.42, 1.2, 0.25, ivory, { rx: L, seg: 22 });
      k.rbox(0.035, 0.012, 0.09, 0.42, 1.255, 0.3, gold, { rx: L, r: 0.004 });
      k.rbox(0.28, 0.13, 0.03, 1.0, 0.06, 0.5, ivory, { r: 0.012 });
      // the handwheel's hub on the side of the pillar
      k.rcyl(0.07, 0.05, 1.05, 1.2, 0, steel, { rz: -L, seg: 16 });
    }, 0x40586a, false, 'gloss'));
    const brand = decalMesh(0.9, 0.24, 260, (x, w, h) => {
      x.fillStyle = '#d8b25a'; x.strokeStyle = '#d8b25a'; x.lineWidth = 2;
      x.font = `italic bold ${Math.round(h * 0.62)}px Georgia, serif`;
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('Elsabelle', w / 2, h * 0.48);
      for (const s of [-1, 1]) {
        x.beginPath(); x.moveTo(w / 2 + s * w * 0.3, h * 0.5);
        x.bezierCurveTo(w / 2 + s * w * 0.38, h * 0.15, w / 2 + s * w * 0.45, h * 0.85, w / 2 + s * w * 0.49, h * 0.45); x.stroke();
      }
    });
    brand.rotation.x = L;
    brand.position.set(-0.25, 1.24, 0.252);
    main.add(brand);
    const label = decalMesh(0.24, 0.1, 300, (x, w, h) => {
      x.fillStyle = '#6a4a2a'; x.font = `bold ${Math.round(h * 0.5)}px monospace`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('MOTOR', w / 2, h / 2);
    });
    label.rotation.x = L; label.position.set(0.92, 0.1, 0.517);
    main.add(label);
    // the handwheel turns on its own axle, the needle bar rides up and down in the head
    part(ctx, 'wheel', E.mesh(k => {
      k.rcyl(0.3, 0.09, 0, 0, 0, ivory, { rz: -L, seg: 34 });
      k.ring(0.29, 0.02, 0.09, 0, 0, blueDeep, { ry: L, seg: 34 });
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 4, y = Math.cos(a) * 0.24, z = Math.sin(a) * 0.24;
        k.beam([0.095, y, z], [0.095, -y, -z], 0.026, gold);
      }
      k.rcyl(0.06, 0.03, 0.09, 0, 0, gold, { rz: -L, seg: 14 });
    }, 0x8a7a5a, false, 'gloss'), wheelAt);
    ctx.nodes.wheel.userData.spinner = true;
    const bar = part(ctx, 'needleBar', E.mesh(k => {
      k.cyl(0.022, 0.022, 0.2, 0, 0, 0, steel, { seg: 10 });
      k.rbox(0.07, 0.05, 0.06, 0, 0, 0, steel, { r: 0.01 });
    }, 0x5a6064, false, 'metal'), barAt);
    part(ctx, fixed ? 'needle' : 'oldNeedle', needle(E, !fixed), V(), bar);
    socket(ctx, 'needleSlot', V(), 'needle', Q(), bar);
    part(ctx, fixed ? 'belt' : 'oldBelt', belt(E, !fixed), beltAt);
    socket(ctx, 'beltSlot', beltAt, 'belt');
    if (fixed) part(ctx, 'spool', spool(E), spoolAt);
    socket(ctx, 'spoolSlot', spoolAt, 'spool');
    socket(ctx, 'fabricSlot', fabricAt, 'fabric');
    part(ctx, 'power', E.mesh(k => {
      k.rbox(0.07, 0.07, 0.06, 0, 0, 0, gold, { r: 0.015 });
    }, 0x7a5a24, false, 'metal'), V(1.07, 0.09, 0.53));

    part(ctx, 'cover', E.mesh(k => {
      k.rbox(0.46, 1.0, 0.05, 0, -0.5, -0.025, blue, { r: 0.02 });
      k.rbox(0.36, 0.86, 0.012, 0, -0.43, 0.02, blueDeep, { r: 0.01 });
      for (let i = 0; i < 5; i++) k.rbox(0.24, 0.018, 0.012, 0, -0.18 + i * 0.07, 0.03, 0x5f8aa3, { r: 0.006 });
      k.ring(0.06, 0.008, 0, 0.27, 0.03, gold, { seg: 16 });
    }, 0x40586a, false, 'gloss'), coverAt);
    screws(E, ctx, [[0.8, 1.22, 0.305], [0.8, 0.38, 0.305]], { upright: 1, seatColor: blueDeep });
    socket(ctx, 'coverSlot', coverAt, 'cover');
    if (!fixed) dusty(ctx, [[0.72, 1.0, 0.17, 0.26], [0.88, 0.62, 0.17, 0.24]], 0);

    ctx.thread = threadLine(main);
    ctx.threaded = fixed ? ['spool', 'guide', 'tension', 'eye'] : [];
    if (fixed) ctx.thread.set(threadPoints(ctx));
    ctx.update = () => {
      if (ctx.threading && ctx.nodes.threader) {
        const tip = main.worldToLocal(ctx.nodes.threader.localToWorld(V(0.22, 0.008, 0)));
        ctx.thread.set(threadPoints(ctx, tip));
      } else if (ctx.sewing) ctx.thread.set(threadPoints(ctx));
    };
    return ctx;
  },
  tools(E, ctx) {
    return repairTools(ctx, E, {
      belt: belt(E, false), needle: needle(E, false), spool: spool(E), threader: threader(E), fabric: fabric(E),
    }, { traySize: [1.15, 0.9] });
  },
  layout(portrait) {
    return portrait ? {
      driver: [-1.1, 0.085, 1.35, 0, 0, L], dish: [-0.1, 0, 1.3], tray: [1.0, 0, 1.4], cloth: [-1.3, 0, 2.25],
      needle: [-0.6, 0.025, 2.3, 0, 0, L], spool: [0.6, 0, 2.2], belt: [1.35, 0.025, 2.45, 0, -L],
      threader: [-1.1, 0.022, 3.05], fabric: [0.2, 0.02, 3.1],
    } : {
      driver: [2.55, 0.085, -0.8, 0, 0, L], dish: [1.75, 0, -0.65], tray: [2.55, 0, 0.55], cloth: [2.5, 0, 1.6],
      belt: [-2.2, 0.025, -0.75, 0, -L], spool: [-2.7, 0, 0.1], needle: [-1.75, 0.025, 0.45, 0, 0, L],
      threader: [-1.9, 0.022, 1.0], fabric: [-2.55, 0.02, 1.4],
    };
  },
  steps: [
    { ...panel.open[0], hintNow: true },
    panel.open[1],
    discard('oldBelt', [0, 0.06, 0], [-L, 0, 0]),
    fit('belt'),
    { ...wipe(2), surface(ctx) {
      const main = ctx.nodes.main, center = main.localToWorld(V(0.8, 0.82, 0.19));
      const normal = V(0, 0, 1).transformDirection(main.matrixWorld);
      const quat = main.getWorldQuaternion(new THREE.Quaternion()).multiply(Q(L));
      return { center, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(normal, center), quat, highlight: ctx.nodes.main };
    } },
    discard('oldNeedle', [0, 0.05, 0], [0, 0, L]),
    fit('needle'),
    fit('spool', 'spoolSlot', { after(ctx) {
      ctx.threaded = ['spool'];
      ctx.threading = true;
    } }),
    threadStep('guide', { hintNow: true, teach: true }),
    threadStep('tension', { teach: true }),
    threadStep('eye', { teach: true }),
    ...panel.close,
    fit('fabric'),
    { t: 'turn', item: 'wheel', axis: 'x', dir: 0, sign: -1, turns: 1.2, tickEvery: 0.8,
      sound: 'stitch', hintNow: true, at: [0, 0, 0],
      onProgress(t, ctx) { ctx.sewing = true; sew(ctx, t * HAND_STITCHES); } },
    { t: 'tap', item: 'power', pressAxis: 'z', depth: 0.02, async run(ctx, E) {
      const secs = 2.6, from = HAND_STITCHES;
      sfx.sewing(secs, (STITCHES - from) / secs);
      ctx.spinWheel = true;
      await E.tween(secs, t => sew(ctx, from + (STITCHES - from) * t), ease.lin);
      sew(ctx, STITCHES);
      ctx.sewing = false;
      ctx.spinWheel = false;
    } },
  ].map(step => ({ ...step, focus: frame, zoom: repairView, dim: false })),
  tapHome(ctx, E, fixed) {
    return hop(ctx, E, fixed, () => {
      sfx.sewing(1.2, 6);
      ctx.sewing = ctx.spinWheel = true;
      E.tween(1.2, t => sew(ctx, t * 7)).then(() => { sew(ctx, 0); ctx.sewing = ctx.spinWheel = false; });
    });
  },
};
