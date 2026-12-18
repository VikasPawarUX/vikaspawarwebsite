// Loading timings. The boot leaves marks as it goes (fx:*), the engine notes any frame that took long to draw
// (a shader compiling, a texture uploading), and once the home screen is up and drawn a summary is kept on
// window.__fxPerf: when each stage finished (ms since the page was asked for), what was downloaded (and what came
// from the browser's cache) and the slow frames. With ?perf in the page's address it is printed to the console too
// (also in a Poki build, where the game's other test switches are off).
const show = /[?&]perf\b/.test(location.search);
const slow = [], spans = [];

export const perf = {
  mark(name) { try { performance.mark('fx:' + name); } catch (e) {} },
  // how long a piece of work took (building an object's model, getting a repair onto the mat)
  span(label, ms) { if (spans.length < 60) spans.push({ label, ms: Math.round(ms), at: Math.round(performance.now()) }); },
  // a frame that took long to draw (engine.js): the last 40 are kept
  frame(ms, at = performance.now()) { if (ms > 34) { slow.push({ at: Math.round(at), ms: Math.round(ms) }); if (slow.length > 40) slow.shift(); } },

  report(stage = 'interactive') {
    const r = (x) => Math.round(x);
    const marks = {};
    for (const m of performance.getEntriesByType('mark')) if (m.name.startsWith('fx:')) marks[m.name.slice(3)] = r(m.startTime);
    const nav = performance.getEntriesByType('navigation')[0];
    const kinds = {};
    for (const e of performance.getEntriesByType('resource')) {
      const k = /\.woff2?($|\?)/.test(e.name) ? 'font' : /\.json($|\?)/.test(e.name) ? 'locale' : /poki-sdk|poki\.com/.test(e.name) ? 'sdk' : /\.m?js($|\?)/.test(e.name) ? 'script' : 'other';
      const g = (kinds[k] ??= { files: 0, kB: 0, fromCache: 0, doneBy: 0, slowest: 0, names: [] });
      g.files++;
      g.kB += (e.transferSize || e.encodedBodySize || 0) / 1024;
      if (e.transferSize === 0 && e.decodedBodySize > 0) g.fromCache++;
      g.doneBy = Math.max(g.doneBy, r(e.responseEnd));
      g.slowest = Math.max(g.slowest, r(e.duration));
      if (k === 'font' || k === 'locale') g.names.push(e.name.split('/').pop());
    }
    for (const g of Object.values(kinds)) g.kB = r(g.kB);
    const out = {
      stage,
      page: nav ? { firstByte: r(nav.responseStart), htmlDone: r(nav.responseEnd), domReady: r(nav.domContentLoadedEventEnd) } : null,
      marks, downloads: kinds, work: spans.slice(), slowFrames: slow.slice(),
    };
    window.__fxPerf = out;
    if (show) {
      console.log(`[perf] ${stage} at ${marks[stage] ?? '?'} ms`);
      console.table(marks);
      console.table(kinds);
      if (spans.length) console.table(spans);
      if (slow.length) console.table(slow);
    }
    return out;
  },
};

// A live capture is enabled only by ?perf, including inside the Poki frame.
const phases = new Map();
const spikes = [];
const windowTimes = [];
const resourceChanges = [];
let resources;
let windowMs = 0, hud, readPhase, firstStable, homeDrawn, firstHomeInput, firstRepairInput;
let frameCount = 0, totalMs = 0, lastPaint = -Infinity;
const round = n => Math.round(n * 10) / 10;
const stats = () => Object.fromEntries([...phases].map(([label, s]) => [label, {
  frames: s.n, fps: round(1000 * s.n / s.ms), worstFrameMs: round(s.max),
  over33Ms: s.slow, meanRenderCpuMs: round(s.cpu / s.n), meanDrawCalls: round(s.draws / s.n),
  meanTriangles: Math.round(s.tris / s.n), tiers: [...s.tiers],
}]));

export const livePerf = show ? {
  mount(phase) {
    readPhase = phase;
    const box = document.createElement('aside');
    box.dataset.perf = '';
    box.style.cssText = 'position:fixed;bottom:calc(4px + env(safe-area-inset-bottom));left:4px;z-index:9999;background:#161c24ed;color:#fff;padding:6px;font:11px/1.4 monospace;border-radius:4px;pointer-events:none';
    hud = document.createElement('div');
    hud.style.whiteSpace = 'pre';
    const save = document.createElement('button');
    save.textContent = 'Export timings';
    save.style.pointerEvents = 'auto';
    save.onclick = () => {
      const report = livePerf.snapshot();
      const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.download = 'fix-it-up-performance.json'; a.href = url; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    box.append(hud, save);
    document.body.append(box);
    window.__fxLivePerf = livePerf.snapshot;
    document.addEventListener('visibilitychange', () => { windowTimes.length = 0; windowMs = 0; });
  },
  snapshot() {
    return { ...perf.report('capture'), viewport: [innerWidth, innerHeight], devicePixelRatio,
      coarsePointer: matchMedia('(pointer: coarse)').matches, firstHomeDrawMs: homeDrawn, stableFps: firstStable, phases: stats(), spikes: [...spikes], resourceChanges: [...resourceChanges] };
  },
  frame(now, ms, cpu, engine) {
    if (!hud || document.hidden || !ms) return;
    const { flow, moving, dragging } = readPhase();
    const { calls, triangles } = engine.r.info.render;
    const row = { at: Math.round(now), phase: flow, frameMs: round(ms), renderCpuMs: round(cpu), tier: engine.q,
      pixelRatio: engine.r.getPixelRatio(), draws: calls, triangles };
    const { geometries, textures } = engine.r.info.memory;
    const programs = engine.r.info.programs?.length ?? 0;
    if (resourceChanges.length < 100 && (geometries !== resources?.geometries || textures !== resources?.textures || programs !== resources?.programs)) {
      resources = { geometries, textures, programs };
      resourceChanges.push({ at: row.at, phase: flow, ...resources });
    }
    if (ms >= 34) {
      spikes.push(row);
      spikes.sort((a, b) => b.frameMs - a.frameMs);
      if (spikes.length > 40) spikes.pop();
    }
    firstHomeInput ??= performance.getEntriesByName('fx:home-input')[0]?.startTime;
    firstRepairInput ??= performance.getEntriesByName('fx:repair-input')[0]?.startTime;
    if (flow === 'home' && homeDrawn === undefined) homeDrawn = round(performance.now());
    const add = label => {
      const s = phases.get(label) ?? { n: 0, ms: 0, cpu: 0, max: 0, slow: 0, draws: 0, tris: 0, tiers: new Set() };
      if (!s.n) phases.set(label, s);
      s.n++; s.ms += ms; s.cpu += cpu; s.max = Math.max(s.max, ms); s.slow += ms >= 34;
      s.draws += calls; s.tris += triangles; s.tiers.add(engine.q);
    };
    add(flow);
    if (moving) add('camera transition');
    if (dragging) add('drag / rotate');
    if (now >= firstHomeInput && now - firstHomeInput < 30000) add('first 30s after home input enabled');
    if (now >= firstRepairInput && now - firstRepairInput < 30000) add('first 30s in repair');
    windowTimes.push(ms); windowMs += ms;
    while (windowMs - windowTimes[0] >= 2000) windowMs -= windowTimes.shift();
    const fps = 1000 * windowTimes.length / windowMs;
    if (now - firstHomeInput >= 2000 && !firstStable && windowMs >= 2000 && fps >= 45 &&
        windowTimes.filter(t => t >= 34).length <= windowTimes.length * 0.1) {
      firstStable = { at: Math.round(now), fps: round(fps), criterion: 'Trailing 2 seconds at ≥45 FPS with ≤10% frames taking 34 ms or longer' };
      perf.mark('stable-fps');
    }
    frameCount++; totalMs += ms;
    if (now - lastPaint < 250) return;
    lastPaint = now;
    hud.textContent = `${fps.toFixed(1)} FPS (2s)  avg ${(1000 * frameCount / totalMs).toFixed(1)}\n${row.frameMs} ms frame  ${row.renderCpuMs} ms render CPU\nTier ${row.tier}  DPR ${row.pixelRatio}  ${calls} draws\n${triangles.toLocaleString()} tris  ${flow}`;
  },
} : null;
