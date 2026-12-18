import { THREE } from '../kit.js';
import { V, ease } from '../engine.js';
import { decalMesh } from '../materials.js';
import { sfx } from '../sfx.js';
import { L, Q } from './parts.js';
import { assembly, part, socket, screws, repairTools, panelSteps, discard, fit } from './workbench-parts.js';

const mustard = 0xd0a03f, rim = 0x734729, red = 0xb7353c, cream = 0xf3dbb1;
const dark = 0x343134, brass = 0xbd8945, gold = 0xd7aa4c, steel = 0x9aada7;
const coverAt = V(0, 1.02, -0.38);
const springAt = V(-0.075, 0.755, -0.257);
const armAt = V(0.62, 1.37, 0);
const keyAt = V(0, 1.02, -0.52);
const memory = { name: 'Retro Robot', note: 'Before robots needed batteries, a little twist of a key brought them to life.' };
const screwNames = ['screw0', 'screw1'];
const panel = panelSteps(screwNames, { x: -1.55, z: -0.53, y: 0.085, rx: L, portraitX: 0, portraitZ: 1.17 });
const driveAt = V(-0.220, 1.18, -0.274);
const pinionAt = V(0.186, 1.134, -0.274);
const linkageAt = V(0.26, 1.002, -0.370);
const linkageParked = 0.60, linkageSeated = -0.31;
const linkageEye = V(0, -0.335, 0);
const linkagePin = linkageEye.clone().applyQuaternion(Q(0, 0, linkageSeated)).add(linkageAt);
const flat = [L, 0, 0];
const walkDistance = 1.12;

// Frame whole work areas, including both screwdriver positions and the full walking path.
function workFrame(origin, width, front, top = 2.56) {
  const points = [];
  for (const x of [-width, width]) {
    points.push(origin.clone().add(V(x, 0, front)));
    points.push(origin.clone().add(V(x, top, -0.49)));
  }
  return points;
}
const workspaceFrame = (origin, E) => workFrame(origin, E.portrait ? 1.17 : E.mobile ? 2.20 : 2.90, E.portrait ? 3.52 : E.mobile ? 2.05 : 1.40);
const benchFrame = (ctx, E) => workspaceFrame(ctx.root.getWorldPosition(V()), E);
// Hold one shot from the first screw until the back is secured. Use the parked
// parts and the farthest screwdriver reach, so dragging or seating it cannot reframe.
function mechanismFrame(ctx, E) {
  const origin = ctx.root.getWorldPosition(V());
  const extents = E.portrait
    ? [[0.73, 2.48, -0.32], [1.12, 0, 3.19], [1.13, 0.18, 2.46], [0.56, 1.53, 1.65]]
    : E.mobile ? [[0.73, 2.48, -0.32], [2.14, 0.13, 1.29], [1.85, 0, 1.96], [0.56, 1.53, 1.65]]
    : [[0.73, 2.48, -0.32], [2.14, 0.13, 1.29], [2.90, 0, 0.35], [0.56, 1.53, 1.40]];
  return extents.flatMap(([x, y, z]) => [-x, x].map(side => origin.clone().add(V(side, y, z))));
}
function linkageFrame(ctx, E) {
  const pivot = ctx.nodes.main.localToWorld(linkageAt.clone());
  // desktop keeps the parts on the mat in shot (its frame is shallower and wider), tightening only round the robot
  const keepFront = !E.portrait && !E.mobile;
  return mechanismFrame(ctx, E).map(point => {
    return keepFront && point.y < 0.2 ? point : point.lerp(pivot, 0.12);
  });
}
const finishFrame = ctx => workFrame(ctx.root.getWorldPosition(V()), 1.16, walkDistance + 0.78, 2.68);
const repairView = { zoom: { persp: true, margin: 1.14, speed: 2.8 }, dim: false };
const mechanismView = { ...repairView, focus: mechanismFrame, zoom: { ...repairView.zoom, margin: 1.08 } };
// Desktop/Poki looks down a little more steeply than the level's own angle, so the shelf behind stays out of the
// shot and the robot fills more of the screen. Phones keep their framing.
const desk = E => !E.portrait && !E.mobile;
const deskView = E => (desk(E) ? { pol: DESK_POL } : {});
const DESK_POL = 0.88;

function scuff(k, x, y, z, color) {
  k.beam([x, y, z], [x + 0.10, y + 0.031, z], 0.009, color);
  k.beam([x + 0.023, y - 0.026, z], [x + 0.081, y - 0.009, z], 0.006, color);
}

function gear(E, large, worn = false) {
  const radius = large ? 0.20 : 0.145;
  const teeth = large ? 12 : 9;
  const color = worn ? 0x885137 : large ? gold : steel;
  return E.mesh(k => {
    k.rcyl(radius, 0.072, 0, 0, -0.036, color, { rx: L, seg: 24 });
    for (let i = 0; i < teeth; i++) {
      if (worn && (i === 2 || i === 3 || (large && i === 4))) continue;
      const a = i * Math.PI * 2 / teeth;
      const chipped = worn && (i === 1 || i === 6);
      k.box(chipped ? 0.032 : 0.072, 0.065, 0.066, radius * Math.cos(a) + 0.0325 * Math.sin(a), radius * Math.sin(a) - 0.0325 * Math.cos(a), 0, color, { rz: a });
    }
    k.ring(radius * 0.64, 0.012, 0, 0, -0.041, worn ? 0x654639 : cream, { seg: 20 });
    k.rcyl(0.048, 0.095, 0, 0, -0.055, worn ? 0x806353 : steel, { rx: L, seg: 12 });
    if (worn) {
      k.tube([[0.031, 0.033, -0.044], [-0.015, 0.083, -0.044], [0.043, 0.102, -0.044], [0.063, radius * 0.95, -0.044]], 0.012, 0x3a2b24, { seg: 8, radial: 5 });
      for (const [x, y, dx, dy] of [[-0.092, -0.061, 0.056, 0.018], [-0.088, -0.040, 0.035, 0.011], [0.056, -0.069, 0.034, -0.024], [-0.084, 0.064, 0.03, 0.027]]) {
        k.beam([x, y, -0.037], [x + dx, y + dy, -0.037], 0.009, 0xc3a287);
      }
      for (const [x, y, r] of [[-0.067, -0.086, 0.018], [0.083, -0.025, 0.013], [-0.098, 0.035, 0.01]]) {
        k.cyl(r, r, 0.002, x, y, -0.038, 0x614032, { rx: L, seg: 8 });
      }
    }
  }, color, false, worn ? 'plastic' : 'metal');
}

function legLink(E) {
  return E.mesh(k => {
    k.ring(0.041, 0.020, 0, 0, 0, gold);
    k.ring(0.042, 0.017, 0, -0.335, 0, gold);
    k.beam([0, -0.05, 0], [0, -0.285, 0], 0.048, brass);
    k.rbox(0.067, 0.115, 0.046, 0, -0.225, 0, red, { r: 0.013 });
  }, gold, false, 'metal');
}

function spring(E, worn) {
  const color = worn ? 0x915b42 : 0xd1dbd3;
  return E.mesh(k => {
    const points = Array.from({ length: 55 }, (_, i) => {
      const t = i / 54;
      const a = (worn ? t + 0.090 * Math.sin(t * Math.PI * 2) : t) * Math.PI * 12;
      const kink = worn ? Math.sin(Math.PI * t) ** 4 : 0;
      return [(t - 0.5) * 0.65 + kink * 0.065, Math.cos(a) * (0.062 + 0.027 * kink) + kink * 0.157, Math.sin(a) * 0.062];
    });
    k.tube([[-0.39, 0, 0], ...points, [0.39, 0, 0]], 0.020, color, { seg: 104, radial: 6 });
    for (const x of [-0.38, 0.38]) k.ring(0.041, 0.014, x, 0, 0, color, { seg: 12 });
  }, color, false, 'metal');
}

function arm(E, side) {
  return E.mesh(k => {
    k.rcyl(0.137, 0.15, 0.075, 0, 0, cream, { rz: L, seg: 16 });
    k.rbox(0.19, 0.33, 0.23, side * 0.056, -0.335, 0, mustard, { r: 0.046 });
    k.rcyl(0.102, 0.23, side * 0.066, -0.33, -0.115, brass, { rx: L, seg: 16 });
    k.rbox(0.21, 0.22, 0.24, side * 0.073, -0.56, 0.017, mustard, { r: 0.038 });
    for (const x of [-0.073, 0.073]) k.rbox(0.068, 0.13, 0.13, side * 0.073 + x, -0.649, 0.035, red, { r: 0.025 });
  }, mustard);
}

function windingKey(E) {
  return E.mesh(k => {
    k.rcyl(0.053, 0.23, 0, 0, -0.062, brass, { rx: L, seg: 14 });
    k.rcyl(0.089, 0.07, 0, 0, -0.09, gold, { rx: L, seg: 16 });
    k.rbox(0.47, 0.08, 0.052, 0, -0.04, -0.15, brass, { r: 0.023 });
    for (const x of [-0.157, 0.157]) k.ring(0.101, 0.033, x, 0, -0.15, gold, { seg: 18 });
  }, gold, false, 'metal');
}

// Use the level's existing opaque materials with a small neutral fill on the recessed parts.
function cavityFinish(mesh, fill = 0.032) {
  const material = mesh.material.clone();
  material.emissive.setHex(0xe7edf1);
  material.emissiveIntensity = fill;
  mesh.material = material;
  mesh.userData.noXray = true;   // the standard outline, like every other part, without the covered ghost
}

function rotate() {
  return { t: 'orient', item: 'main', angle: Math.PI, lift: 0.18 };
}

async function wake(ctx, E) {
  const { main, head, leftArm, arm: rightArm } = ctx.nodes;
  const origin = main.position.clone();
  const yaw = main.rotation.y;
  ctx.eyes.material.emissiveIntensity = 0.7;
  sfx.robotVoice();
  await E.tween(0.42, t => {
    main.rotation.y = yaw + Math.PI * t;
    head.rotation.y = 0.22 * Math.sin(Math.PI * t);
  }, ease.inOut);

  const stride = async (from, to) => {
    let lastStep = 0;
    await E.tween(0.93, t => {
      const phase = t * Math.PI * 3;
      const pace = Math.sin(phase);
      const step = Math.floor(t * 3 + 0.5);
      if (step !== lastStep) { lastStep = step; sfx.robotStep(); }
      main.position.z = origin.z + THREE.MathUtils.lerp(from, to, t);
      main.position.y = origin.y + 0.032 * Math.abs(pace);
      ctx.feet[0].rotation.x = pace * 0.30;
      ctx.feet[1].rotation.x = -pace * 0.30;
      ctx.feet[0].position.y = 0.385 + Math.max(0, pace) * 0.064;
      ctx.feet[1].position.y = 0.385 + Math.max(0, -pace) * 0.064;
      leftArm.rotation.x = -pace * 0.25;
      rightArm.rotation.x = pace * 0.25;
    });
    main.position.y = origin.y;
    for (const foot of ctx.feet) { foot.rotation.x = 0; foot.position.y = 0.385; }
    leftArm.rotation.x = rightArm.rotation.x = 0;
  };
  const face = yaw + Math.PI;
  main.rotation.y = face;
  await stride(0, walkDistance);
  await E.tween(0.42, t => {
    main.rotation.y = face + Math.PI * t;
    main.position.y = origin.y + Math.sin(Math.PI * t) * 0.045;
  }, ease.inOut);
  await stride(walkDistance, 0);
  await E.tween(0.38, t => { main.rotation.y = face + Math.PI * (1 + t); }, ease.inOut);
  main.position.copy(origin);
  sfx.robotVoice(true);
  await E.tween(1.05, t => {
    const reach = Math.sin(Math.PI * t) ** 0.85;
    rightArm.rotation.z = reach * (1.79 + Math.sin(t * Math.PI * 8) * 0.27);
    head.rotation.z = -0.13 * reach;
  }, ease.lin);
}

export default {
  id: 'robot',
  name: memory.name,
  memory,
  liveRepairHints: true,
  benchScale: 0.79,
  accentAt: [0.65, 2.28, 0],
  view: { az: 0, pol: 0.99, polPortrait: 0.96, persp: true },
  entryFrame(E, x) {
    return workspaceFrame(V(x, 0, 0), E);
  },
  entryView: deskView,
  build(E, fixed) {
    const ctx = assembly(), { main } = ctx.nodes;
    ctx.deskLayout = !E.mobile;
    main.add(E.mesh(k => {
      k.rbox(1.06, 1.12, 0.33, 0, 0.48, 0.095, mustard, { r: 0.10 });
      for (const x of [-0.49, 0.49]) k.rbox(0.17, 0.98, 0.58, x, 0.55, -0.067, mustard, { r: 0.05 });
      for (const y of [0.58, 1.51]) k.rbox(1.02, 0.16, 0.59, 0, y - 0.08, -0.067, mustard, { r: 0.05 });
      k.rbox(0.83, 0.64, 0.13, 0, 0.77, 0.248, cream, { r: 0.08 });
      k.rbox(0.56, 0.20, 0.032, 0, 1.13, 0.324, rim, { r: 0.035 });
      for (const [i, color] of [red, gold, mustard].entries()) {
        k.rcyl(0.057, 0.047, (i - 1) * 0.18, 0.98, 0.33, color, { rx: L, seg: 14 });
      }
      for (let i = -2; i <= 2; i++) k.rbox(0.064, 0.018, 0.012, i * 0.092, 0.842, 0.316, brass, { r: 0.005 });
      k.rcyl(0.18, 0.18, 0, 1.56, 0, red, { seg: 18 });
      k.rcyl(0.106, 0.075, armAt.x - 0.027, armAt.y, armAt.z, rim, { rz: L, seg: 16 });
      k.rcyl(0.048, 0.08, armAt.x - 0.025, armAt.y, armAt.z, dark, { rz: L, seg: 12 });
      scuff(k, -0.49, 0.70, 0.258, 0xe7be6d);
      scuff(k, 0.39, 1.42, 0.256, 0xddb369);
    }, mustard));
    const badge = decalMesh(0.52, 0.149, 245, (ink, w, h) => {
      ink.fillStyle = '#efd097';
      ink.font = 'bold ' + h * 0.69 + 'px monospace';
      ink.textAlign = 'center';
      ink.textBaseline = 'middle';
      ink.fillText('ROBO-87', w / 2, h * 0.52);
    });
    badge.rotation.x = L;
    badge.position.set(0, 1.23, 0.343);
    main.add(badge);
    const head = part(ctx, 'head', E.mesh(k => {
      k.rbox(0.93, 0.65, 0.62, 0, -0.005, 0, mustard, { r: 0.112 });
      k.rbox(0.77, 0.45, 0.093, 0, 0.115, 0.295, cream, { r: 0.092 });
      for (const x of [-0.445, 0.445]) k.rcyl(0.114, 0.12, x, 0.34, 0, red, { rz: x < 0 ? L : -L, seg: 16 });
      for (const x of [-0.17, 0.17]) {
        k.rcyl(0.109, 0.032, x, 0.401, 0.349, dark, { rx: L, seg: 20 });
        k.rbox(0.16, 0.026, 0.021, x, 0.539, 0.334, rim, { rz: x > 0 ? -0.13 : 0.13, r: 0.009 });
      }
      k.tube([[-0.13, 0.265, 0.348], [-0.07, 0.228, 0.348], [0.07, 0.228, 0.348], [0.13, 0.265, 0.348]], 0.017, rim, { seg: 10, radial: 6 });
      k.beam([-0.18, 0.60, -0.02], [-0.24, 0.765, -0.02], 0.043, brass);
      k.sph(0.052, -0.24, 0.765, -0.02, red);
    }, mustard), V(0, 1.65, 0));
    const inspectionSticker = decalMesh(0.52, 0.265, 410, (ink, w, h) => {
      ink.fillStyle = '#eddbaf'; ink.fillRect(0, 0, w, h);
      ink.strokeStyle = '#854a32'; ink.lineWidth = 2;
      ink.strokeRect(3, 3, w - 6, h - 6);
      ink.fillStyle = '#74362f'; ink.textAlign = 'center'; ink.textBaseline = 'middle';
      ink.font = 'bold ' + h * 0.29 + 'px monospace';
      ink.fillText('ROBO-87', w / 2, h * 0.29);
      ink.fillRect(w * 0.15, h * 0.49, w * 0.7, 1.5);
      ink.font = h * 0.135 + 'px monospace';
      ink.fillText('WIND-UP TOY', w / 2, h * 0.65);
      ink.fillText('INSPECTED No. 07', w / 2, h * 0.82);
    });
    inspectionSticker.quaternion.copy(Q(0, Math.PI)).multiply(Q(L));
    inspectionSticker.position.set(0, 0.32, -0.313);
    head.add(inspectionSticker);
    ctx.eyes = E.mesh(k => {
      for (const x of [-0.17, 0.17]) {
        k.rcyl(0.071, 0.027, x + 0.013, 0.402, 0.373, 0x7fd68e, { rx: L, seg: 16 });
        k.sph(0.02, x - 0.009, 0.426, 0.389, 0xe4ffe6);
      }
    }, gold);
    ctx.eyes.material = ctx.eyes.material.clone();
    ctx.eyes.material.emissive.setHex(0x46e07a);
    ctx.eyes.material.emissiveIntensity = fixed ? 0.22 : 0;
    head.add(ctx.eyes);
    ctx.feet = [-0.29, 0.29].map(x => {
      const foot = E.mesh(k => {
        k.rcyl(0.106, 0.31, 0, -0.19, 0, brass, { seg: 14 });
        k.rbox(0.41, 0.217, 0.59, 0, -0.3585, 0.112, red, { r: 0.066 });
        k.rbox(0.43, 0.057, 0.60, 0, -0.3785, 0.112, rim, { r: 0.022 });
        k.rbox(0.26, 0.022, 0.069, 0, -0.141, 0.29, cream, { r: 0.011 });
      }, red, false, 'metal');
      foot.position.set(x, 0.385, 0);
      main.add(foot);
      return foot;
    });
    part(ctx, 'leftArm', arm(E, -1), V(-armAt.x, armAt.y, armAt.z));
    if (fixed) part(ctx, 'arm', arm(E, 1), armAt);
    socket(ctx, 'armSlot', armAt, 'arm');

    const cavityParts = [
      part(ctx, fixed ? 'driveGear' : 'oldDrive', gear(E, true, !fixed), driveAt),
      part(ctx, fixed ? 'pinion' : 'oldPinion', gear(E, false, !fixed), pinionAt),
      part(ctx, fixed ? 'spring' : 'oldSpring', spring(E, !fixed), springAt),
    ];
    socket(ctx, 'driveGearSlot', driveAt, 'driveGear');
    socket(ctx, 'pinionSlot', pinionAt, 'pinion');
    const seatedLink = Q(0, 0, linkageSeated);
    cavityParts.push(part(ctx, 'linkage', legLink(E), linkageAt, main, fixed ? seatedLink : Q(0, 0, linkageParked)));
    const mounts = E.mesh(k => {
      k.rbox(0.84, 0.82, 0.055, 0, 0.626, -0.095, 0x9da3a0, { r: 0.082 });
      for (const x of [springAt.x - 0.37, springAt.x + 0.37]) {
        k.rcyl(0.057, 0.056, x, springAt.y, -0.297, cream, { rx: L, seg: 14 });
        k.rcyl(0.024, 0.026, x, springAt.y, -0.309, steel, { rx: L, seg: 12 });
      }
      for (const center of [driveAt, pinionAt]) {
        k.ring(center === driveAt ? 0.148 : 0.099, 0.009, center.x, center.y, -0.126, cream);
        k.rcyl(0.085, 0.072, center.x, center.y, -0.278, brass, { rx: L, seg: 16 });
        k.rcyl(0.026, 0.071, center.x, center.y, -0.334, steel, { rx: L, seg: 12 });
      }
      const bottom = linkagePin;
      k.rcyl(0.055, 0.021, bottom.x, bottom.y, bottom.z + 0.015, 0x3e524c, { rx: L, seg: 16 });
      k.ring(0.052, 0.010, bottom.x, bottom.y, bottom.z + 0.011, 0x91c5ae, { seg: 20 });
      k.rcyl(0.022, 0.038, bottom.x, bottom.y, bottom.z - 0.021, 0xe1e9dd, { rx: L, seg: 16 });
      k.beam([bottom.x, bottom.y, bottom.z + 0.033], [bottom.x, 0.525, -0.24], 0.056, steel);
      k.beam([-0.28, 0.53, -0.237], [0.28, 0.53, -0.237], 0.055, brass);
    }, brass);
    main.add(mounts);
    cavityParts.forEach(mesh => cavityFinish(mesh));
    for (const gear of [ctx.nodes.oldDrive, ctx.nodes.oldPinion]) {
      if (!gear) continue;
      gear.material.roughness = 0.72;
      gear.material.metalness = 0.38;
    }
    cavityFinish(mounts, 0.048);
    socket(ctx, 'springSlot', springAt, 'spring');

    const cover = part(ctx, 'cover', E.mesh(k => {
      k.rbox(1.11, 1.09, 0.16, 0, -0.545, 0, mustard, { r: 0.076 });
      k.rbox(0.69, 0.49, 0.042, 0, -0.266, -0.081, rim, { r: 0.072 });
      for (let i = -2; i <= 2; i++) k.rbox(0.039, 0.111, 0.014, i * 0.091, 0.2425, -0.079, rim, { r: 0.009 });
      k.rcyl(0.115, 0.039, 0, 0, -0.132, brass, { rx: L, seg: 20 });
      k.rcyl(0.054, 0.011, 0, 0, -0.141, dark, { rx: L, seg: 14 });
      scuff(k, 0.22, -0.36, -0.081, 0xe4b960);
    }, mustard), coverAt);
    ctx.windingLamps = Array.from({ length: 6 }, (_, i) => {
      const a = Math.PI * (0.12 + 0.76 * i / 5);
      const lamp = E.mesh(k => k.sph(0.027, 0.287 * Math.cos(a), -0.065 + 0.23 * Math.sin(a), -0.109, gold), gold);
      lamp.visible = false;
      cover.add(lamp);
      return lamp;
    });
    screws(E, ctx, [[-0.425, 1.405, -0.468], [0.425, 1.405, -0.468]], { upright: -1, seatColor: rim });
    socket(ctx, 'coverSlot', coverAt, 'cover');
    if (fixed) part(ctx, 'key', windingKey(E), keyAt);
    socket(ctx, 'keySlot', keyAt, 'key');
    return ctx;
  },
  tools(E, ctx) {
    repairTools(ctx, E, {
      spring: spring(E, false), driveGear: gear(E, true), pinion: gear(E, false), arm: arm(E, 1), key: windingKey(E),
    }, { cleaning: false, traySize: [1.18, 0.97] });
    // Park every part at the start. Only the current part can be picked up.
    for (const name of ['spring', 'driveGear', 'pinion', 'arm', 'key']) ctx.loose.delete(name);
    return ['driver', 'dish'];
  },
  layout(portrait, ctx) {
    return portrait ? {
      driver: [-0.98, 0.085, 1.89, 0, 0, -L], dish: [0.72, 0, 2.04],
      tray: [-0.57, 0, 2.83], spring: [0.62, 0.09, 3.02, 0, L],
      driveGear: [0.37, 0.082, 2.56, 0, L], pinion: [0.91, 0.072, 2.56, 0, L],
      arm: [0.91, 0.13, 0.97, 0, -L], key: [-0.91, 0.16, 1.25, 0, L],
    } : {
      // desktop parks the screw dish beside the screwdriver (the shared bench spot), not in front of the parts,
      // so the shot is shallower and the robot fills more of the screen; phones keep it in front
      driver: [1.06, 0.085, -0.01, 0, 0, -L], dish: ctx?.deskLayout ? [2.55, 0, 0] : [1.53, 0, 1.68],
      tray: [-1.59, 0, 0.83], spring: [1.44, 0.09, 1.12, 0, L],
      driveGear: [1.13, 0.082, 0.60, 0, L], pinion: [1.76, 0.072, 0.60, 0, L],
      arm: [0.97, 0.13, -0.85, 0, -L], key: [1.68, 0.16, -0.53, 0, L],
    };
  },
  steps: [
    { ...rotate(), duringToolEntrance: true, before(ctx, E) { E.outline.assistOn = false; } },
    ...[
      { ...panel.open[0], hintNow: true, after(ctx) { ctx.loose.delete('driver'); } },
      panel.open[1],
      discard('oldSpring', [0, 0.14, -0.22], flat),
      discard('oldDrive', [-0.25, 0.11, 0.19], flat),
      discard('oldPinion', [0.26, 0.10, 0.19], flat),
      ...['driveGear', 'pinion', 'spring'].map(name => fit(name, name + 'Slot', {
        hintNow: name === 'driveGear', before(ctx) { ctx.loose.add(name); },
      })),
      // Swing the rod around its upper crank until its lower eye meets the axle pin.
      { t: 'turn', item: 'linkage', axis: 'z', at: [0, 0, 0], dir: -1, sign: -1,
        turns: (linkageParked - linkageSeated) / (Math.PI * 2), snapAt: 0.70, snapSecs: 0.19,
        hintNow: true, hintArc: { from: linkageEye.toArray(), degrees: 52, radius: 53 }, turnReach: 70,
        onSnap() { sfx.plug(); },
        after(ctx, E) {
          E.ripple(ctx.nodes.main.localToWorld(linkagePin.clone()), 0.13, 2);
        } },
      { ...panel.close[0], after(ctx) { ctx.loose.add('driver'); } },
      { ...panel.close[1], hintNow: true, after(ctx) { ctx.loose.delete('driver'); } },
    ].map(step => ({ ...step, ...mechanismView })),
    rotate(),
    fit('arm', 'armSlot', { before(ctx) { ctx.loose.add('arm'); }, async after(ctx, E) {
      const main = ctx.nodes.main;
      const yaw = main.rotation.y;
      await E.tween(0.48, t => { main.rotation.y = yaw + Math.PI * t; }, ease.inOut);
    } }),
    fit('key', 'keySlot', { before(ctx) { ctx.loose.add('key'); } }),
    { t: 'turn', item: 'key', axis: 'z', dir: 1, sign: 1, turns: 1.15, sound: 'robotWind',
      tickEvery: 0.48, onProgress(t, ctx) {
        ctx.windingLamps.forEach((lamp, i) => { lamp.visible = t >= (i + 1) / ctx.windingLamps.length; });
      } },
    { t: 'auto', run: wake },
  ].map(step => ({
    hintDelay: 3, ...repairView, ...step,
    zoom: (z => E => ({ ...(typeof z === 'function' ? z(E) : z), ...deskView(E) }))(step.zoom ?? repairView.zoom),
    focus: step.focus === mechanismFrame ? mechanismFrame : step.t === 'auto' ? finishFrame : benchFrame,
    ...(step.item === 'linkage' && { focus: linkageFrame }),
  })),
};
