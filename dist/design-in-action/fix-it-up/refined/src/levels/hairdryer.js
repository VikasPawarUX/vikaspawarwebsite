// Level 6: a 1970s hand-held hair dryer, lying on its side on the mat. The top half of its shell comes off (three
// screws), the scorched heating element and the cracked speed switch are swapped, the dust round the fan motor is
// wiped away, and once it is closed up a slide of the switch sends a warm rush of air at a ribbon tied to a comb.
import { THREE, G } from '../kit.js';
import { V, ease } from '../engine.js';
import { decalMesh } from '../materials.js';
import { sfx } from '../sfx.js';
import { L, Q, hop } from './parts.js';
import { assembly, part, socket, screws, repairTools, panelSteps, dusty, wipe, discard, fit } from './workbench-parts.js';

const coral = 0xd8604c, coralDeep = 0xb94b3b, cream = 0xf2dfbb, brown = 0x5b3a2b, brass = 0xc59a4e;
const steel = 0xa9b0b3, mica = 0xe6d6ae, inside = 0x8e4a3c, ribbonPink = 0xe7859a;
const R = 0.36;                                   // the barrel's radius; its axis runs along x at this height
const coverAt = V(0, R, 0);
const heaterAt = V(0.15, R, 0);
const switchAt = V(-0.22, 0.34, 0.8);
const motorTop = R + 0.13;
const memory = { name: 'Hair Dryer', note: 'Back when getting ready for a special occasion began with the hum of a hair dryer.' };
const fasteners = ['screw0', 'screw1', 'screw2'];
const panel = panelSteps(fasteners, { x: -2.05, z: -0.8, y: 0.012, portraitX: 0.25, portraitZ: 3.3 });

// One shot for the whole repair: the dryer and every tool at its resting spot, so the camera holds still.
const FRAME = {
  land: [[-3.1, 0, -1.35], [3.1, 0, -1.35], [-3.1, 0, 1.95], [3.1, 0, 1.95], [-1.2, 0.85, 0], [1.2, 0.85, 0]],
  tall: [[-1.95, 0, -0.7], [1.95, 0, -0.7], [-1.95, 0, 4.65], [1.95, 0, 4.65], [-1.2, 0.85, 0], [1.2, 0.85, 0]],
};
const frame = (ctx, E) => FRAME[E.portrait ? 'tall' : 'land'].map(p => ctx.root.localToWorld(V(...p)));
const repairView = { persp: true, margin: 1.08 };

// half of the barrel, split along its axis (upper: the lid half). `inner` turns the faces inward, for the trough.
function halfBarrel(k, r, len, x, y, color, upper, inner = false) {
  const g = new THREE.CylinderGeometry(r, r, len, 30, 1, true, upper ? 0 : Math.PI, Math.PI).rotateZ(L);
  if (inner) g.scale(1, 1, -1);
  k.add(g, color, G.mat(x, y, 0), inner ? { flat: true, edge: false } : {});
}

function scuff(k, x, y, z) {
  k.beam([x, y, z], [x + 0.09, y, z + 0.02], 0.008, 0xeea493);
  k.beam([x + 0.03, y, z + 0.035], [x + 0.08, y, z + 0.04], 0.006, 0xeea493);
}

function heater(E, old) {
  return E.mesh(k => {
    const len = 0.74, board = old ? 0xc6a77a : mica, wireColor = old ? 0x6e4a35 : 0xd9a86a;
    k.box(len, 0.012, 0.29, 0, -0.006, 0, board);
    k.box(len, 0.29, 0.012, 0, -0.145, 0, board);
    for (const x of [-len / 2, len / 2]) k.ring(0.13, 0.014, x, 0, 0, brass, { ry: L, seg: 20 });
    const coil = [], gap = [0.52, 0.6], turns = 13;
    let run = [];
    for (let i = 0; i <= 156; i++) {
      const t = i / 156, a = t * turns * Math.PI * 2;
      const droop = old ? Math.max(0, 1 - Math.abs(t - 0.56) / 0.12) * 0.03 : 0;
      if (old && t > gap[0] && t < gap[1]) { if (run.length) coil.push(run); run = []; continue; }
      run.push([-len / 2 + 0.03 + t * (len - 0.06), Math.cos(a) * 0.122 - droop, Math.sin(a) * 0.122]);
    }
    coil.push(run);
    for (const pts of coil) if (pts.length > 1) k.tube(pts, 0.011, wireColor, { seg: pts.length * 2, radial: 5 });
    if (old) {
      // scorch marks on the mica and a curl of the snapped wire
      for (const [x, z, s] of [[0.06, 0.05, 1], [-0.12, -0.07, 0.7], [0.18, -0.02, 0.8]]) {
        k.cyl(0.06 * s, 0.06 * s, 0.003, x, 0.001, z, 0x3c2a20, { s: [1.5, 1, 1], seg: 14 });
      }
      k.tube([[0.035, 0.02, 0.12], [0.06, 0.07, 0.15], [0.09, 0.05, 0.19]], 0.01, wireColor, { seg: 10, radial: 5 });
    }
  }, 0x6a4a32, false, 'metal');
}

function speedSwitch(E, broken) {
  const g = new THREE.Group();
  g.add(E.mesh(k => {
    k.rbox(0.17, 0.1, 0.36, 0, 0, 0, brown, { r: 0.03 });
    k.rbox(0.11, 0.012, 0.28, 0, 0.1, 0, 0x2c201a, { r: 0.004 });
    for (const z of [-0.12, 0.12]) k.rcyl(0.024, 0.04, 0.06, 0.03, z, brass, { rz: -L, seg: 12 });
    if (broken) {
      k.cyl(0.05, 0.05, 0.003, -0.02, 0.112, 0.07, 0x1f1612, { s: [1.3, 1, 1.7], seg: 12 });
      k.beam([0.04, 0.105, -0.05], [-0.03, 0.105, 0.04], 0.012, 0x1f1612);
    }
  }, 0x2e1f17));
  const knob = E.mesh(k => {
    if (broken) {
      k.rbox(0.09, 0.07, 0.09, 0, 0, 0, cream, { r: 0.02 });
      k.prism([[-0.045, 0], [0.045, 0], [0.03, 0.05], [0.005, 0.03], [-0.02, 0.06]], 0.09, 0, 0.065, 0, 0xd9c49d);
    } else {
      k.rbox(0.09, 0.2, 0.09, 0, 0, 0, cream, { r: 0.03 });
      for (const y of [0.13, 0.16]) k.box(0.094, 0.012, 0.094, 0, y, 0, coral);
    }
  }, 0x8b7656);
  knob.name = 'knob';
  knob.position.set(0, 0.08, broken ? 0.03 : 0.09);
  g.add(knob);
  return g;
}

function rotor(E) {
  return E.mesh(k => {
    k.rcyl(0.07, 0.07, -0.035, 0, 0, cream, { rz: -L, seg: 16 });
    for (let i = 0; i < 7; i++) k.rbox(0.028, 0.2, 0.1, 0, 0, 0, 0xe9d3a7, { rx: i * Math.PI * 2 / 7, r: 0.012 });
  }, 0x8b7656);
}

function comb(E) {
  const g = new THREE.Group();
  g.add(E.mesh(k => {
    k.rbox(0.52, 0.03, 0.1, 0, 0, -0.03, 0x6b4b3a, { r: 0.012 });
    for (let i = 0; i < 17; i++) k.box(0.014, 0.024, 0.11, -0.23 + i * 0.0285, 0.002, 0.08, 0x6b4b3a);
  }, 0x3a281f, false, 'gloss'));
  // a hair ribbon tied round the comb's end: a chain of short pieces that can ripple in the air
  let link = g;
  const pieces = [];
  for (let i = 0; i < 8; i++) {
    const piece = new THREE.Group();
    piece.position.set(i ? 0.095 : 0.27, i ? 0 : 0.03, 0);
    piece.add(E.mesh(k => k.box(0.1, 0.006, 0.07, 0.048, -0.003, 0, ribbonPink), 0xa04a5e, false, 'rubber'));
    link.add(piece);
    pieces.push(piece);
    link = piece;
  }
  g.userData.ribbon = pieces;
  return g;
}

// faint warm streaks of air leaving the nozzle (made for the run, gone after it)
function airStreaks(ctx) {
  const material = new THREE.MeshBasicMaterial({ color: 0xfff1dc, transparent: true, opacity: 0, depthWrite: false });
  const geometry = new THREE.BoxGeometry(0.3, 0.012, 0.012);
  const streaks = Array.from({ length: 5 }, (_, i) => {
    const m = new THREE.Mesh(geometry, material.clone());
    m.userData.fx = m.userData.noBounds = true;
    m.raycast = () => {};
    m.userData.lane = [Math.sin(i * 2.1) * 0.11, Math.cos(i * 1.7) * 0.13, i / 5];
    ctx.root.add(m);
    return m;
  });
  return {
    set(time, power) {
      for (const m of streaks) {
        const [dy, dz, phase] = m.userData.lane, u = (time * 1.6 + phase) % 1;
        m.position.set(1.2 + u * 1.15, R + dy * (1 + u), dz * (1 + u * 0.8));
        m.scale.x = 0.6 + u;
        m.material.opacity = power * 0.38 * Math.sin(Math.PI * u);
      }
    },
    remove() { for (const m of streaks) { m.removeFromParent(); m.material.dispose(); } geometry.dispose(); material.dispose(); },
  };
}

async function runDryer(ctx, E, secs, flutter = true) {
  sfx.hairDryer(secs);
  const pieces = ctx.nodes.comb?.userData.ribbon;
  const air = flutter ? airStreaks(ctx) : null;
  await E.tween(secs, t => {
    const power = Math.min(1, t * secs / 0.4, (1 - t) * secs / 0.5);
    ctx.speed = 46 * power;
    ctx.glow.material.emissiveIntensity = 0.9 * power;
    air?.set(t * secs, power);
    if (!flutter || !pieces) return;
    pieces.forEach((piece, i) => {
      const wave = Math.sin(E.time * 17 - i * 0.95), side = Math.sin(E.time * 11 - i * 0.7);
      piece.rotation.z = power * ((i ? 0.05 : 0.42) + wave * 0.26);
      piece.rotation.y = power * side * 0.22;
      piece.rotation.x = power * wave * 0.3;
    });
  });
  air?.remove();
}

export default {
  id: 'hairdryer',
  name: memory.name,
  memory,
  benchScale: 0.86,
  accentAt: [0.55, 0.95, 0],
  view: { az: 0, pol: 0.86, polPortrait: 0.7, persp: true },
  entryFrame: (E, x) => FRAME[E.portrait ? 'tall' : 'land'].map(p => V(...p).add(V(x, 0, 0))),
  build(E, fixed) {
    const ctx = assembly(), { main } = ctx.nodes;
    main.add(E.mesh(k => {
      halfBarrel(k, R, 1.52, -0.14, R, coral, false);
      halfBarrel(k, R - 0.024, 1.5, -0.14, R, inside, false, true);
      for (const z of [-1, 1]) k.box(1.5, 0.006, 0.026, -0.14, R - 0.006, z * (R - 0.012), coralDeep);
      k.rbox(0.36, 0.3, 0.95, -0.22, 0.04, 0.78, coral, { r: 0.07 });
      k.rbox(0.24, 0.012, 0.7, -0.22, 0.335, 0.83, inside, { r: 0.004 });
      k.rcyl(R, 0.04, 0.6, R, 0, coralDeep, { rz: -L, seg: 30 });
      // the nozzle and the rear intake grille
      k.cyl(0.24, 0.33, 0.46, 0.62, R, 0, brown, { rz: -L, seg: 30 });
      k.ring(0.235, 0.018, 1.08, R, 0, 0x3f281e, { ry: L, seg: 26 });
      k.rcyl(R + 0.012, 0.05, -0.88, R, 0, cream, { rz: L, seg: 30 });
      for (let i = -3; i <= 3; i++) k.box(0.012, 0.024, 0.5 - Math.abs(i) * 0.05, -0.938, R + i * 0.07 - 0.012, 0, brown);
      // the handle's end, the cable and its plug
      k.rcyl(0.1, 0.1, -0.22, 0.19, 1.24, brown, { rx: L, seg: 16 });
      k.ring(0.07, 0.016, -0.22, 0.19, 1.38, brown, { seg: 14 });
      k.tube([[-0.22, 0.19, 1.34], [-0.17, 0.06, 1.58], [0.18, 0.035, 1.72], [0.62, 0.035, 1.6], [0.85, 0.035, 1.66]], 0.03, 0x3a2a22, { seg: 40, radial: 8 });
      k.rbox(0.2, 0.1, 0.13, 0.95, 0.0, 1.67, brown, { r: 0.03, ry: 0.2 });
      for (const z of [-0.03, 0.03]) k.box(0.1, 0.018, 0.018, 1.08, 0.04, 1.69 + z, brass, { ry: 0.2 });
      // the motor's wiring
      k.tube([[-0.2, 0.36, 0.66], [-0.26, 0.38, 0.38], [-0.38, 0.4, 0.16], [-0.45, 0.42, 0.1]], 0.016, 0xb64234, { seg: 16, radial: 5 });
      k.tube([[-0.25, 0.36, 0.66], [-0.15, 0.38, 0.4], [-0.08, 0.4, 0.18], [-0.15, 0.4, 0.1]], 0.016, 0x2a2626, { seg: 16, radial: 5 });
    }, 0x6e2d24, false, 'gloss'));
    // motor block behind the fan (its flat top gathers the dust)
    part(ctx, 'motor', E.mesh(k => {
      k.rbox(0.36, 0.26, 0.26, 0, -0.13, 0, 0x8c8f8d, { r: 0.05 });
      k.rcyl(0.025, 0.08, -0.21, 0, 0, steel, { rz: L, seg: 10 });
      for (const z of [-0.06, 0.06]) k.box(0.3, 0.01, 0.012, 0, 0.128, z, 0x6d706f);
    }, 0x3d3f3e, false, 'metal'), V(-0.48, R, 0));
    const fan = part(ctx, 'fan', rotor(E), V(-0.74, R, 0));
    fan.userData.spinner = true;
    part(ctx, fixed ? 'heater' : 'oldHeater', heater(E, !fixed), heaterAt);
    socket(ctx, 'heaterSlot', heaterAt, 'heater');
    const sw = part(ctx, fixed ? 'switch' : 'oldSwitch', speedSwitch(E, !fixed), switchAt);
    if (fixed) ctx.nodes.knob = sw.getObjectByName('knob');
    socket(ctx, 'switchSlot', switchAt, 'switch');
    // the glow deep in the nozzle once it runs
    ctx.glow = E.mesh(k => k.cyl(0.21, 0.21, 0.01, 0, 0, 0, 0xf6b26b, { rz: -L, seg: 24 }), 0xb05a2c);
    ctx.glow.material = ctx.glow.material.clone();
    ctx.glow.material.emissive.setHex(0xff8a3c);
    ctx.glow.material.emissiveIntensity = 0;
    ctx.glow.position.set(1.04, R, 0);
    main.add(ctx.glow);

    const cover = part(ctx, 'cover', E.mesh(k => {
      halfBarrel(k, R, 1.52, -0.14, 0, coral, true);
      k.rbox(0.36, 0.24, 0.95, -0.22, -0.02, 0.78, coral, { r: 0.07 });
      k.torus(R + 0.004, 0.02, 0.42, 0, 0, cream, { ry: L, seg: 30 });
      k.rbox(0.1, 0.01, 0.31, -0.22, 0.215, 0.8, 0x2c201a, { r: 0.004 });
      scuff(k, -0.7, R + 0.002, 0.05);
      scuff(k, 0.2, R + 0.002, -0.1);
    }, 0x6e2d24, false, 'gloss'), coverAt);
    const brand = decalMesh(0.6, 0.17, 300, (x, w, h) => {
      x.fillStyle = '#f6e6c6'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = `italic bold ${Math.round(h * 0.62)}px Georgia, serif`;
      x.fillText('Breezette', w / 2, h * 0.42);
      x.font = `bold ${Math.round(h * 0.2)}px monospace`;
      x.fillText('1200 W · DE LUXE', w / 2, h * 0.86);
    }, R + 0.004);
    brand.position.x = -0.14;
    cover.add(brand);
    const speeds = decalMesh(0.12, 0.36, 300, (x, w, h) => {
      x.fillStyle = '#f6e6c6'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = `bold ${Math.round(w * 0.45)}px monospace`;
      ['2', '1', '0'].forEach((label, i) => x.fillText(label, w / 2, h * (0.12 + i * 0.38)));
    }, 0.222);
    speeds.position.set(-0.08, 0, 0.8);
    cover.add(speeds);
    screws(E, ctx, [[-0.62, 2 * R, 0], [0.36, 2 * R, 0], [-0.22, 0.58, 1.13]], { seatColor: coralDeep });
    socket(ctx, 'coverSlot', coverAt, 'cover');
    if (!fixed) dusty(ctx, [[-0.56, motorTop + 0.002, 0.03, 0.24], [-0.4, motorTop + 0.002, -0.04, 0.2]]);
    ctx.speed = 0;
    ctx.update = dt => { if (ctx.speed) fan.rotation.x += dt * ctx.speed; };
    return ctx;
  },
  tools(E, ctx) {
    const replacement = speedSwitch(E, false);
    const names = repairTools(ctx, E, { heater: heater(E, false), switch: replacement }, { traySize: [1.2, 0.95] });
    ctx.nodes.knob = replacement.getObjectByName('knob');
    names.push('comb');
    ctx.nodes.comb = comb(E);
    ctx.nodes.comb.name = 'comb';
    ctx.root.add(ctx.nodes.comb);
    return names;
  },
  layout(portrait) {
    return portrait ? {
      driver: [-1.1, 0.085, 2.45, 0, 0, L], dish: [0.2, 0, 2.4], tray: [1.3, 0, 2.45],
      cloth: [-1.3, 0, 3.3], heater: [1.5, 0, 1.0, L], switch: [-1.5, 0, 0.95, 0.3],
      comb: [1.15, 0.02, -0.25, -0.25],
    } : {
      driver: [2.45, 0.085, -0.85, 0, 0, L], dish: [1.6, 0, -0.95], tray: [2.55, 0, 1.15],
      cloth: [1.55, 0, 1.45], heater: [-2.35, 0, 0.95], switch: [-1.5, 0, 1.3, 0.3],
      comb: [1.55, 0.02, 0.12, -0.12],
    };
  },
  steps: [
    { ...panel.open[0], hintNow: true },
    panel.open[1],
    discard('oldHeater', [0, 0.16, 0]),
    { ...wipe(2), surface(ctx) {
      const motor = ctx.nodes.main, center = motor.localToWorld(V(-0.48, motorTop + 0.01, 0));
      const normal = V(0, 1, 0).transformDirection(motor.matrixWorld);
      return { center, plane: new THREE.Plane().setFromNormalAndCoplanarPoint(normal, center), quat: motor.getWorldQuaternion(new THREE.Quaternion()), highlight: ctx.nodes.motor };
    } },
    fit('heater'),
    discard('oldSwitch', [0, 0.1, 0]),
    fit('switch'),
    ...panel.close,
    { t: 'pull', item: 'knob', dir: [0, 0, -1], dist: 0.18, nudge: 0.3, strict: true, squash: false, sound: 'click' },
    { t: 'auto', run: (ctx, E) => runDryer(ctx, E, 3.2) },
  ].map(step => ({ ...step, focus: frame, zoom: repairView, dim: false })),
  tapHome(ctx, E, fixed) {
    return hop(ctx, E, fixed, () => runDryer(ctx, E, 1.6, false));
  },
};
