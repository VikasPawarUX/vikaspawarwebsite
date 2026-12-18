// Level 15: a 1980s silver boombox. It tips onto its face so the back can come off: the torn right speaker is
// swapped, its two leads plugged into the board and a cracked joint soldered. Stood up again it gets its missing
// PLAY key back, a tape goes into the deck, and a press of PLAY sets the speakers thumping, the reels turning and the
// little equaliser dancing to an original tune.
import { THREE, G } from '../kit.js';
import { V, ease } from '../engine.js';
import { decalMesh } from '../materials.js';
import { sfx } from '../sfx.js';
import { L, Q, FONT, hop } from './parts.js';
import { solder, solderingIron, solderPoints, circuit, circuitIndicator } from './circuits.js';
import { assembly, part, socket, screws, repairTools, panelSteps, discard, fit } from './workbench-parts.js';

const silver = 0xb9bdc2, silverDeep = 0x8f949b, charcoal = 0x3a3c42, black = 0x232428, orange = 0xe0703a;
const chrome = 0xd6dade, cone = 0x2e3034, cream = 0xeee3cc;
const memory = { name: 'Retro Boombox', note: 'Before wireless speakers, we carried our favourite songs wherever we went.' };
// the box is modelled with its front face on z = 0 and its back at z = -0.6, so it can tip forward onto its face
// about the bottom front edge; standing, the group sits forward by STAND_Z to centre it on the mat
const STAND_Z = 0.3, LIE_Z = -0.675, SPK_Y = 0.665;
const speakerAt = V(0.865, SPK_Y, -0.16);
const coverAt = V(0, 0.675, -0.6);
const tapeAt = V(0, 0.45, -0.09);
const keyX = [-0.34, -0.17, 0, 0.17, 0.34];
const playAt = V(keyX[1], 1.35, -0.13);
const leadSockets = [V(0.18, 0.3, -0.505), V(0.32, 0.3, -0.505)];
const leadLoose = [V(0.56, 0.36, -0.44), V(0.6, 0.2, -0.44)];
const terminals = [V(-0.07, 0.1, -0.13), V(0.07, 0.1, -0.13)];
const wireColors = [0xc8453c, 0x2b2b2e];
const faceUp = Q(-L, 0, 0);                     // a part on the board, facing out of the back
const panel = panelSteps(['screw0', 'screw1', 'screw2', 'screw3'],
  { rx: L, ry: L, y: 0.04, x: -2.65, z: 0, portraitX: 0, portraitZ: 1.85 });

const FRAME = {
  land: [[-3.3, 0, -1.4], [3.3, 0, -1.4], [-3.3, 0, 2.05], [3.3, 0, 2.05], [-1.4, 1.65, 0], [1.4, 1.65, 0]],
  tall: [[-1.8, 0, -0.8], [1.8, 0, -0.8], [-1.8, 0, 5.0], [1.8, 0, 5.0], [-1.4, 1.65, 0], [1.4, 1.65, 0]],
};
const frame = (ctx, E) => FRAME[E.portrait ? 'tall' : 'land'].map(p => ctx.root.localToWorld(V(...p)));
const repairView = { persp: true, margin: 1.08 };

function speaker(E, torn) {
  const g = new THREE.Group();
  g.add(E.mesh(k => {
    // basket, magnet and the two solder tags at the back
    for (let i = 0; i < 4; i++) {
      const a = i * L + Math.PI / 4;
      k.beam([Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.1], [Math.cos(a) * 0.12, Math.sin(a) * 0.12, -0.03], 0.03, silverDeep);
    }
    k.ring(0.345, 0.02, 0, 0, 0.1, silverDeep, { seg: 32 });
    k.rcyl(0.15, 0.12, 0, 0, -0.16, torn ? 0x5e5248 : 0x4b4f55, { rx: L, seg: 24 });
    k.rcyl(0.07, 0.02, 0, 0, -0.165, torn ? 0x8a6a4a : chrome, { rx: L, seg: 16 });
    for (const t of terminals) k.box(0.04, 0.05, 0.012, t.x, t.y - 0.025, t.z, 0xcfa34f);
  }, 0x2a2c30, false, 'metal'));
  const paper = E.mesh(k => {
    // the paper cone, seen from the front (its hollow) and from behind
    const profile = [[0.06, 0], [0.18, 0.05], [0.3, 0.1], [0.33, 0.115]];
    k.lathe([...profile].reverse(), 0, 0, 0, torn ? 0x3a3734 : cone, { rx: L, seg: 32 });
    k.lathe(profile.map(([r, y]) => [r, y - 0.006]), 0, 0, 0, 0x55514c, { rx: L, seg: 32 });
    k.torus(0.335, 0.022, 0, 0, 0.115, torn ? 0x55504a : 0x1f2023, { arc: Math.PI * 2, seg: 32 });
    k.sph(0.075, 0, 0, 0.03, torn ? 0x4a4642 : 0x3d4046, { s: [1, 1, torn ? 0.25 : 0.55] });
    if (torn) {
      k.beam([-0.2, 0.12, 0.085], [0.06, -0.16, 0.06], 0.02, 0x8d6a52);
      k.prism([[0, 0], [0.12, 0.02], [0.04, 0.1]], 0.01, -0.12, -0.05, 0.11, 0x2a2826, { rx: 0.5 });
    }
  }, 0x18191b, false, 'rubber');
  paper.name = 'cone';
  g.add(paper);
  return g;
}

function cassette(E) {
  const g = new THREE.Group();
  g.add(E.mesh(k => {
    k.rbox(0.66, 0.065, 0.42, 0, 0, 0, 0x4a4746, { r: 0.02 });
    k.rbox(0.34, 0.01, 0.12, 0, 0.065, -0.03, 0x2d2b2b, { r: 0.004 });
    for (const x of [-0.27, 0.27]) k.cyl(0.012, 0.012, 0.07, x, 0, 0.19, 0x2d2b2b, { seg: 8 });
  }, 0x222122, false, 'gloss'));
  const label = decalMesh(0.6, 0.15, 520, (x, w, h) => {
    x.fillStyle = '#f2e3c4'; x.fillRect(0, 0, w, h);
    ['#e0703a', '#e8b04a', '#5aa3a5'].forEach((c, i) => { x.fillStyle = c; x.fillRect(0, h * (0.08 + i * 0.1), w, h * 0.07); });
    x.fillStyle = '#4a3a33'; x.font = `bold ${Math.round(h * 0.34)}px Kalam, cursive`; x.textBaseline = 'middle';
    x.fillText('Road Trip ’87', w * 0.05, h * 0.68, w * 0.9);
  }, 0.066);
  label.position.z = 0.115;
  g.add(label);
  for (const [i, x] of [-0.17, 0.17].entries()) {
    const hub = E.mesh(k => {
      k.rcyl(0.05, 0.012, 0, 0, 0, cream, { seg: 18 });
      for (let j = 0; j < 6; j++) k.box(0.014, 0.012, 0.03, Math.cos(j * Math.PI / 3) * 0.04, 0.004, Math.sin(j * Math.PI / 3) * 0.04, 0x8a7d6a, { ry: -j * Math.PI / 3 });
    }, 0x8a7d6a);
    hub.position.set(x, 0.062, -0.03);
    hub.name = i ? 'hubR' : 'hubL';
    hub.userData.spinner = true;
    g.add(hub);
  }
  return g;
}

function key(E, color, symbol) {
  return E.mesh(k => {
    k.rbox(0.14, 0.07, 0.17, 0, 0, 0, color, { r: 0.02 });
    if (symbol === 'play') k.prism([[-0.025, -0.03], [0.035, 0], [-0.025, 0.03]], 0.006, 0, 0.073, 0, cream, { rx: -L });
    if (symbol === 'stop') k.box(0.04, 0.006, 0.04, 0, 0.07, 0, cream);
    if (symbol === 'rec') k.rcyl(0.022, 0.006, 0, 0.07, 0, 0xffd7c8, { seg: 12 });
    if (symbol === 'rew' || symbol === 'ff') {
      const s = symbol === 'ff' ? 1 : -1;
      for (const dx of [-0.02, 0.02]) k.prism([[-0.02 * s, -0.025], [0.02 * s, 0], [-0.02 * s, 0.025]], 0.006, dx, 0.073, 0, cream, { rx: -L });
    }
  }, 0x1c1d20);
}

function connector(E, i) {
  return E.mesh(k => {
    k.rbox(0.09, 0.05, 0.07, 0, 0, 0, wireColors[i], { r: 0.012 });
    k.rbox(0.05, 0.02, 0.05, 0, -0.018, 0, 0xcfa34f, { r: 0.006 });
  }, 0x1d1d1f);
}

// the little graphic equaliser: ten columns of lit segments, drawn into a small canvas
function equaliser(main, fixed) {
  const display = decalMesh(0.72, 0.26, 230, () => {});
  const canvas = display.material.map.image, ink = canvas.getContext('2d');
  display.rotation.x = L;
  display.position.set(0, 0.95, 0.012);
  display.material.emissive.setHex(0xffffff);
  display.material.emissiveMap = display.material.map;
  display.material.emissiveIntensity = 0.55;
  main.add(display);
  const draw = levels => {
    const w = canvas.width, h = canvas.height;
    ink.fillStyle = '#121417'; ink.fillRect(0, 0, w, h);
    const cols = 10, cw = w / cols;
    for (let c = 0; c < cols; c++) for (let r = 0; r < 7; r++) {
      const lit = levels ? r < Math.round(levels[c] * 7) : false;
      ink.fillStyle = !lit ? '#262a2f' : r > 5 ? '#ff5b3c' : r > 3 ? '#ffc247' : '#7be08a';
      ink.fillRect(c * cw + cw * 0.18, h - (r + 1) * (h / 7.6), cw * 0.64, h / 10);
    }
    display.material.map.needsUpdate = true;
  };
  draw(fixed ? [0.2, 0.3, 0.45, 0.3, 0.2, 0.35, 0.25, 0.2, 0.3, 0.15] : null);
  return { draw };
}

async function tip(ctx, E, down) {
  const main = ctx.nodes.main, from = main.rotation.x, to = down ? L : 0, z0 = main.position.z, z1 = down ? LIE_Z : STAND_Z;
  sfx.whoosh();
  await E.tween(0.7, t => {
    const k = ease.inOut(t);
    main.rotation.x = from + (to - from) * k;
    main.position.z = z0 + (z1 - z0) * k;
    main.position.y = Math.sin(Math.PI * t) * 0.18;
  });
  main.position.y = 0;
  sfx.drop();
  E.squash(main, 0.05);
}

function play(ctx, E, secs, loud = true) {
  const track = sfx.boombox(loud ? 4 : 1), beat = track.beat ?? 0.24;
  const cones = ['spkL', 'speaker'].map(k => ctx.nodes[k]?.getObjectByName('cone')).filter(Boolean);
  const hubs = ['hubL', 'hubR'].map(k => ctx.nodes.tape?.getObjectByName(k)).filter(Boolean);
  const seed = Array.from({ length: 10 }, (_, i) => 0.7 + (i * 37 % 10) / 14);
  let shown = -1;
  return E.tween(secs, t => {
    const time = t * secs, phase = (time / beat) % 1, kick = Math.exp(-phase * 7) * Math.min(1, (secs - time) * 2);
    for (const c of cones) { c.scale.z = 1 + kick * 0.45; c.position.z = kick * 0.012; }
    for (const h of hubs) h.rotation.y -= 0.16;
    const frame = Math.floor(time * 14);
    if (frame !== shown) {
      shown = frame;
      ctx.eq.draw(seed.map((s, i) => Math.min(1, 0.15 + kick * 0.55 * s + 0.35 * Math.abs(Math.sin(time * (3 + i * 0.7) + i)))));
    }
  }).then(() => {
    for (const c of cones) { c.scale.z = 1; c.position.z = 0; }
    ctx.eq.draw([0.2, 0.3, 0.45, 0.3, 0.2, 0.35, 0.25, 0.2, 0.3, 0.15]);
    track.fade?.(0.8);
  });
}

export default {
  id: 'boombox',
  name: memory.name,
  memory,
  benchScale: 0.82,
  accentAt: [0.9, 1.75, 0],
  view: { az: 0, pol: 0.9, polPortrait: 0.78, persp: true },
  entryFrame: (E, x) => FRAME[E.portrait ? 'tall' : 'land'].map(p => V(...p).add(V(x, 0, 0))),
  build(E, fixed) {
    const ctx = assembly(), { main } = ctx.nodes;
    main.position.z = STAND_Z;
    main.add(E.mesh(k => {
      // the case: bottom, top, end caps and the centre column round the tape deck
      k.rbox(2.8, 0.11, 0.6, 0, 0, -0.3, charcoal, { r: 0.04 });
      k.rbox(2.8, 0.13, 0.6, 0, 1.22, -0.3, silver, { r: 0.05 });
      for (const s of [-1, 1]) k.rbox(0.13, 1.35, 0.6, s * 1.335, 0, -0.3, charcoal, { r: 0.05 });
      k.rbox(0.9, 0.07, 0.1, 0, 0.1, -0.05, silver, { r: 0.015 });
      k.rbox(0.9, 0.5, 0.1, 0, 0.73, -0.05, silver, { r: 0.02 });
      for (const s of [-1, 1]) k.rbox(0.05, 0.56, 0.1, s * 0.425, 0.17, -0.05, silver, { r: 0.01 });
      k.rbox(0.8, 0.56, 0.03, 0, 0.17, -0.14, black, { r: 0.01 });
      k.rbox(0.78, 0.3, 0.012, 0, 0.8, 0.002, black, { r: 0.012 });
      k.rbox(2.6, 0.02, 0.04, 0, 1.08, -0.015, orange, { r: 0.008 });
      for (const s of [-1, 1]) {
        // the speaker baffles with their round openings, and orange trim rings
        const shape = new THREE.Shape([[-0.415, -0.565], [0.415, -0.565], [0.415, 0.565], [-0.415, 0.565]].map(([x, y]) => new THREE.Vector2(x, y)));
        const hole = new THREE.Path(); hole.absarc(0, 0, 0.36, 0, Math.PI * 2, true);
        shape.holes.push(hole);
        k.add(new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false, curveSegments: 28 }), silver, G.mat(s * 0.865, SPK_Y, -0.08), { flat: true });
        k.ring(0.37, 0.028, s * 0.865, SPK_Y, 0.004, orange, { seg: 36 });
        for (const y of [0.16, 1.17]) for (let i = 0; i < 9; i++) k.box(0.05, 0.012, 0.012, s * (0.53 + i * 0.085), y, 0.004, silverDeep);
      }
      // the keys that are still there, the slot of the missing PLAY key, the handle and the folded aerial
      k.rbox(0.8, 0.02, 0.22, 0, 1.345, -0.13, black, { r: 0.008 });
      for (const s of [-1, 1]) {
        k.rbox(0.14, 0.12, 0.16, s * 0.95, 1.33, -0.3, orange, { r: 0.04 });
        k.beam([s * 0.95, 1.42, -0.3], [s * 0.95, 1.6, -0.3], 0.06, chrome);
      }
      k.beam([-0.95, 1.62, -0.3], [0.95, 1.62, -0.3], 0.07, chrome);
      k.rcyl(0.05, 0.05, 1.1, 1.35, -0.52, chrome, { seg: 12 });
      k.beam([1.1, 1.42, -0.52], [-0.55, 1.42, -0.52], 0.025, chrome);
      // tuning knob and volume slider on the top
      k.rcyl(0.07, 0.06, 0.7, 1.35, -0.15, silverDeep, { seg: 18 });
      k.rbox(0.36, 0.012, 0.05, -0.75, 1.35, -0.15, black, { r: 0.005 });
      k.rbox(0.05, 0.05, 0.06, -0.68, 1.35, -0.15, orange, { r: 0.012 });
      for (const s of [-1, 1]) for (const z of [-0.08, -0.52]) k.rcyl(0.05, 0.03, s * 1.15, -0.03, z, black, { seg: 12 });
    }, 0x2b2d33, false, 'gloss'));
    const brand = decalMesh(1.2, 0.11, 400, (x, w, h) => {
      x.fillStyle = '#2c2e33'; x.font = FONT(h * 0.78); x.textBaseline = 'middle'; x.textAlign = 'left';
      x.fillText('STREETWAVE', 4, h * 0.55);
      x.fillStyle = '#e0703a'; x.textAlign = 'right'; x.font = `bold ${Math.round(h * 0.46)}px monospace`;
      x.fillText('STEREO · 2-BAND', w - 4, h * 0.55);
    });
    brand.rotation.x = L; brand.position.set(0, 1.29, 0.004);
    main.add(brand);
    const tuning = decalMesh(0.78, 0.07, 400, (x, w, h) => {
      x.fillStyle = '#d6dade'; x.font = `bold ${Math.round(h * 0.6)}px monospace`; x.textBaseline = 'middle';
      ['FM', '88', '92', '96', '100', '104', '108'].forEach((s, i) => x.fillText(s, 6 + i * (w - 20) / 6.6, h / 2));
      x.fillStyle = '#ff5b3c'; x.fillRect(w * 0.58, 0, 3, h);
    });
    tuning.rotation.x = L; tuning.position.set(0, 1.17, 0.008);
    main.add(tuning);
    ctx.eq = equaliser(main, fixed);
    // the keys: REC, (PLAY), REW, FF and STOP/EJECT
    keyX.forEach((x, i) => {
      if (i === 1) return;
      const [name, color, symbol] = [['rec', 0xb8382f, 'rec'], null, ['rew', black, 'rew'], ['ff', black, 'ff'], ['eject', black, 'stop']][i];
      part(ctx, name, key(E, color, symbol), V(x, 1.35, -0.13));
    });
    if (fixed) part(ctx, 'playKey', key(E, 0x2c7a5a, 'play'), playAt);
    socket(ctx, 'playKeySlot', playAt, 'playKey');
    // the deck door (hinged at the bottom, with a smoked window)
    const door = part(ctx, 'door', new THREE.Group(), V(0, 0.17, 0.0));
    door.add(E.mesh(k => {
      const shape = new THREE.Shape([[-0.4, 0], [0.4, 0], [0.4, 0.56], [-0.4, 0.56]].map(([x, y]) => new THREE.Vector2(x, y)));
      const hole = new THREE.Path([[-0.3, 0.13], [-0.3, 0.45], [0.3, 0.45], [0.3, 0.13]].map(([x, y]) => new THREE.Vector2(x, y)));
      shape.holes.push(hole);
      k.add(new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false }), charcoal, G.mat(0, 0, 0), { flat: true });
      k.rbox(0.3, 0.03, 0.02, 0, 0.04, 0.03, silverDeep, { r: 0.008 });
    }, 0x1d1e22, false, 'gloss'));
    door.add(E.mesh(k => k.box(0.62, 0.34, 0.01, 0, 0.12, 0.012, 0x6b5a4a), 0x2d2420, false, 'glass'));
    const label = decalMesh(0.4, 0.06, 400, (x, w, h) => {
      x.fillStyle = '#c9cdd2'; x.font = `bold ${Math.round(h * 0.6)}px monospace`; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('◀ AUTO-STOP DECK ▶', w / 2, h / 2);
    });
    label.rotation.x = L; label.position.set(0, 0.5, 0.037);
    door.add(label);
    if (fixed) part(ctx, 'tape', cassette(E), tapeAt, main, Q(L, 0, 0));
    socket(ctx, 'tapeSlot', tapeAt, 'tape', Q(L, 0, 0));
    ctx.slots.tapeSlot.entry = V(0, 0.45, 0.4);
    // speakers: the left one is fine, the right one is torn (or replaced)
    part(ctx, 'spkL', speaker(E, false), V(-speakerAt.x, SPK_Y, speakerAt.z));
    part(ctx, fixed ? 'speaker' : 'oldSpeaker', speaker(E, !fixed), speakerAt);
    socket(ctx, 'speakerSlot', speakerAt, 'speaker');
    // the circuit board behind the deck, with the speaker sockets and two cracked joints
    main.add(E.mesh(k => {
      k.rbox(0.82, 0.94, 0.03, 0, 0.18, -0.52, 0x2f5f4b, { r: 0.01 });
      for (let i = 0; i < 6; i++) k.rbox(0.1, 0.07, 0.05, -0.28 + (i % 3) * 0.2, 0.55 + Math.floor(i / 3) * 0.2, -0.54, i % 2 ? 0x8a8458 : 0x22313d, { r: 0.01 });
      k.rcyl(0.06, 0.1, 0.26, 0.85, -0.53, 0x3b5f8a, { rx: -L, seg: 14 });
      for (const s of leadSockets) k.rbox(0.11, 0.05, 0.09, s.x, s.y, s.z - 0.015, 0xe8e2d0, { r: 0.01 });
    }, 0x1d3a2e, false, 'pcb'));
    solderPoints(ctx, E, [[-0.2, 0.92, -0.505], [0.05, 0.74, -0.505]], fixed);
    for (const i of [0, 1]) ctx.nodes['joint' + i].quaternion.copy(faceUp);
    leadSockets.forEach((at, i) => {
      const name = 'lead' + i;
      part(ctx, name, connector(E, i), fixed ? at : leadLoose[i], main, faceUp);
      socket(ctx, name + 'Slot', at, name, faceUp);
      circuitIndicator(ctx, E, name, [at.x, at.y + 0.1, at.z], fixed, i === 0);
      ctx.nodes[name + 'Lamp'].quaternion.copy(faceUp);
    });
    // the back panel
    part(ctx, 'cover', E.mesh(k => {
      k.rbox(2.6, 1.13, 0.05, 0, -0.565, 0, charcoal, { r: 0.03 });
      k.rbox(0.9, 0.38, 0.02, -0.55, -0.4, -0.03, 0x2f3136, { r: 0.02 });
      for (let i = 0; i < 8; i++) k.rbox(0.5, 0.02, 0.012, 0.55, -0.25 + i * 0.065, -0.03, 0x2a2c31, { r: 0.006 });
    }, 0x1d1e22, false, 'gloss'), coverAt);
    const sticker = decalMesh(0.5, 0.22, 400, (x, w, h) => {
      x.fillStyle = '#e9e1cf'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#3a3c42'; x.font = `bold ${Math.round(h * 0.2)}px monospace`; x.textAlign = 'center';
      x.fillText('STREETWAVE ST-85', w / 2, h * 0.3);
      x.fillText('6 × D CELL · AC 220V', w / 2, h * 0.58);
      x.fillText('MADE 1985', w / 2, h * 0.84);
    });
    sticker.rotation.x = -L; sticker.position.set(-0.55, 0.2, -0.042);
    ctx.nodes.cover.add(sticker);
    screws(E, ctx, [[-1.15, 0.25, -0.6], [1.15, 0.25, -0.6], [-1.15, 1.1, -0.6], [1.15, 1.1, -0.6]], { upright: -1, seatColor: 0x2a2c31 });
    socket(ctx, 'coverSlot', coverAt, 'cover');
    ctx.dispose = () => { ctx.wires?.forEach(w => w.remove()); ctx.wires = null; };
    return ctx;
  },
  tools(E, ctx) {
    return repairTools(ctx, E, {
      speaker: speaker(E, false), playKey: key(E, 0x2c7a5a, 'play'), tape: cassette(E), iron: solderingIron(E),
    }, { cleaning: false, traySize: [1.2, 1.0] });
  },
  layout(portrait) {
    return portrait ? {
      driver: [-1.0, 0.085, 3.95, 0, 0, L], dish: [0.2, 0, 3.9], tray: [1.1, 0, 4.05], iron: [0.55, 0.021, 4.8, Math.PI],
      speaker: [-0.95, 0.34, 3.05, 0, -L], tape: [0.25, 0.035, 3.0], playKey: [1.15, 0.02, 2.95],
    } : {
      driver: [2.25, 0.085, -1.0, 0, 0, L], dish: [3.0, 0, -0.95], tray: [2.55, 0, 0.1], iron: [1.75, 0.021, 1.4, Math.PI],
      speaker: [-0.95, 0.34, 1.55, 0, -L], tape: [0.25, 0.035, 1.55], playKey: [1.05, 0.02, 1.5],
    };
  },
  steps: [
    { t: 'auto', duringToolEntrance: true, run: (ctx, E) => tip(ctx, E, true) },
    { ...panel.open[0], hintNow: true },
    panel.open[1],
    discard('oldSpeaker', [0, 0.36, 0], [-L, 0, 0]),
    fit('speaker'),
    { ...circuit(['lead0', 'lead1'], null, (ctx, E) => {
      const main = ctx.nodes.main, spk = ctx.nodes.speaker;
      ctx.wires ??= [0, 1].map(i => E.wire(wireColors[i],
        () => spk.localToWorld(terminals[i].clone()),
        () => ctx.nodes['lead' + i].localToWorld(V(0, 0.03, 0)), { r: 0.014, lift: 0.12 }));
      main.updateWorldMatrix(true, true);
    }) },
    { ...solder(2) },
    { ...panel.close[0], after(ctx) { ctx.wires?.forEach(w => w.remove()); ctx.wires = null; } },
    panel.close[1],
    { t: 'auto', run: (ctx, E) => tip(ctx, E, false) },
    fit('playKey', 'playKeySlot', { hintNow: true }),
    { t: 'tap', item: 'eject', async run(ctx, E) {
      sfx.open();
      await E.tween(0.4, t => { ctx.nodes.door.rotation.x = 0.55 * ease.out(t); });
    } },
    fit('tape', 'tapeSlot', { async onSnap(obj, slot, ctx, E) {
      sfx.cassetteLoad();
      await E.tween(0.3, t => { ctx.nodes.door.rotation.x = 0.55 * (1 - ease.inOut(t)); });
    } }),
    { t: 'tap', item: 'playKey', depth: 0.03, run: (ctx, E) => play(ctx, E, 4 * 4 * 0.24) },
  ].map(step => ({ ...step, focus: frame, zoom: repairView, dim: false })),
  tapHome(ctx, E, fixed) {
    return hop(ctx, E, fixed, () => play(ctx, E, 4 * 0.24, false));
  },
};
