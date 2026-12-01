/* ---------- Star Rally in 2.5D (GL-02): the WebGL look, on the GLX layer (60-gl.js, games part, loaded before rally) ----------
   Only the drawing changes: rlNew / rlStep, the controls, tracks, rivals, stars and saves are the same code as the 2D look, and the
   3D view uses the 2D look's own projection (the camera RL_PZ behind the car, RL_CAMH up, the same bends and hills), so every
   car, hazard, pad and pick-up is exactly where the 2D look puts it. rlRace puts a WebGL canvas (#rlgl) under the 2D canvas
   (#rlcv); each frame rlDraw calls rlGlFrame and the 2D canvas carries only the small things on top (the shield, dizzy stars and
   drift sparks of the child's car, rain and snow; GFX-RALLY: it is cleared and drawn only while there is any of that, so while
   driving it stays empty and costs nothing to show). The 2D look stays and is used when WebGL is missing or fails or is drawn by
   the CPU (no GPU: RGL.soft turns 3D on there anyway, for tools/smoke.js and the screenshots), when the context is lost, when it is
   turned off (the Star Rally menu, "3D look": S.rlGl = false), and for the rest of the visit when frames stay slow even at the
   lowest pixel scale (rlGlPace, rlGlDrop).
   The scene (camera space: x right, y up, z ahead; world units as the simulation's; heights scaled like the 2D look's, AK):
   - The ground is one mesh, rebuilt each frame into one buffer (the road bends round the camera, as in the 2D look). GFX-RALLY: it
     has its own small program (RGL_VS / RGL_FS: position, texture, a lit colour, the haze and a gloss; one texture read a pixel)
     and two textures per place, made once (rgGroundPic): the road's (a soft asphalt grain, worn patches, darker tyre lines, painted
     edge lines and lane dashes, all one continuous surface: no light and dark bands), with the kerbs (blocks with a rounded face) and
     a white corner for things of one colour (walls, water, pads); and the land's (grass, sand, snow, pavement or leaves with their own
     colour variation), laid flat on the land in track space so it never turns into streaks or stripes. The buffer has two parts:
     the land, drawn first, nearest first, with the depth test (a nearer hill hides a farther one), then the road, kerbs, walls,
     rails, tunnels and water against its depth (a hill top hides the road behind it; what is painted on the road lies RGL_UP over
     it); the depth buffer then hides the sprites behind them. The road's sheen is worked out per vertex: the sky's colour on the far
     road at a low angle and the sun's glint toward the sun, stronger on a wet road, on water, puddles and ice. Each row: water by
     bridges, the land on both sides (flat by the road, then rising into hills that are fixed in track space, lit by their slope and
     hazy far away; textured where it is near enough to see it), the raised kerbs (two lit faces), the road, puddles, sand, ice, pads
     and the start line, rails and walls as lit boxes, the split's divider, bridge decks on pillars, tunnels with walls, a roof,
     lamps and a face round their mouth in a hill. At night the street lamps light pools on the road (added, like the headlights).
   - Behind: the sky, the sun and clouds (GFX-RALLY: flat shapes in the sky's colours), the place's two painted layers (the 2D
     look's, in upright slices from where each picture starts), a haze band. Ahead of the ground's own haze (distance fog toward the
     sky colour, much more in Fog).
   - Sprites: the roadside things, sparkles, pick-ups, hazards, the rivals and the ghost are the 2D look's art in one texture atlas
     (mipmapped, so far things do not shimmer; GFX-RALLY: each cut to the part of its picture with anything in it), drawn far to
     near in one batch with the depth test on; soft contact shadows under the cars and the big roadside things. GFX-RALLY: skid
     marks lie on the road under everything; the puffs (drift smoke, dust, sand, splashes, snow) stand among the sprites by their
     distance; a rival rolls into its turns and bounces (rlFx). The child's car is drawn where the 2D look draws it, with the depth
     test off (so a hill or a wall never hides it, the FIX3 lesson of Hill Climb's bridge rail): its wheels, the driver
     (rlDriverPic, the hook for a later rig), the body on its springs, the exhaust puffs and the boost flames, then only the sprites
     nearer than it, as in the 2D look; the wind and the speed lines over everything. While a zoom lasts the view widens (the camera
     pulls back, rlFx's zf).
   - Each race has its own light (rlMood, from the race's seed; drawing only): the sun's side and height, a warm or cool tint, where
     the painted layers start, the clouds, and the shape of the hills, so no two races look quite the same. The 2D look uses the
     sun's place and the layers' start too.
   About 12-18 draw calls a frame; the buffers, matrices, textures and draw options are made once per race. GFX-RALLY: what the
   textured ground costs a cheap tablet is won back elsewhere: the sky only above the horizon, flat clouds, the painted layers and
   the sprites without their empty parts, the far land without its texture, an empty 2D canvas left alone. Colours are the --ill-*
   and --sc-* tokens (rlCol). */
const RGL = { soft: false, near: 100, far: 40000, AT: 1024, MAXF: 300000, FLAT: 110000, LAND: 190000, ST: 10, DL: [0, .5, 1.3, 2.6, 4.5, 8, 15, 30, 150] };
let RL_GLOFF = false; // set for the rest of the visit when the 3D look was too slow (rlGlDrop)
// the 3D look is wanted: not turned off (Star Rally menu), not dropped for speed this visit
const rlGlWant = () => S.rlGl !== false && !RL_GLOFF;
// the race's own light and scenery (drawing only, never the race): from the race's seed, with its own random numbers
function rlMood(seed) {
  const r = rlRng(((seed >>> 0) ^ 0x5bd1e995) >>> 0 || 7), side = r() < .5 ? -1 : 1, hi = .5 + r() * .35, warm = r() * 2 - 1, sx = side < 0 ? .06 + r() * .2 : .5 + r() * .24;
  const L = [side * (.35 + r() * .45), hi, .3], l = Math.hypot(L[0], L[1], L[2]);
  return { sx, bg: r() * 2, side, warm, ph: r() * 60, hill: .75 + r() * .5, cl: r(), L: L.map(v => v / l),
    tint: warm > 0 ? [1, 1 - .03 * warm, 1 - .09 * warm] : [1 + .02 * warm, 1, 1 - .05 * warm] };
}
// GFX-RALLY: the ground's program. Per vertex: aP position, aU texture, aC the lit colour (already faded by the haze), aF the haze
// (0-1) and the gloss; the sheen (the sky's colour at a low angle, the sun's glint) is worked out here per vertex, so a cheap GPU does
// one texture read and an add per pixel (the land is drawn with its own texture bound, the rest with the road's)
const RGL_VS = 'attribute vec3 aP;attribute vec2 aU;attribute vec3 aC;attribute vec2 aF;uniform mat4 uMVP;uniform vec3 uL;' +
  'varying vec2 vU;varying vec3 vC;varying vec2 vF;void main(){vec3 v=normalize(-aP);float fr=pow(1.-max(v.y,0.),5.);' +
  'float sn=pow(max(dot(vec3(-uL.x,uL.y,-uL.z),v),0.),10.);vU=aU;vC=aC;vF=vec2(aF.x,aF.y*(fr*.7+sn*.5)*(1.-aF.x));' +
  'gl_Position=uMVP*vec4(aP,1.);}';
const RGL_FS = 'precision mediump float;uniform sampler2D uS;uniform vec3 uF;uniform vec3 uK;varying vec2 vU;varying vec3 vC;varying vec2 vF;' +
  'void main(){gl_FragColor=vec4(texture2D(uS,vU).rgb*vC+uF*vF.x+uK*vF.y,1.);}';
// the same for the ground's one-colour parts (walls, rails, water, pads, the far land): no texture to read
const RGL_FSF = 'precision mediump float;uniform vec3 uF;uniform vec3 uK;varying vec2 vU;varying vec3 vC;varying vec2 vF;' +
  'void main(){gl_FragColor=vec4(vC+uF*vF.x+uK*vF.y,1.);}';
// make the ground's program on the GLX context (null when it does not compile: the 2D look takes over)
function rgProg(X, fs) {
  const gl = X.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('shader'); return x; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, RGL_VS));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs || RGL_FS));
  ['aP', 'aU', 'aC', 'aF'].forEach((a, n) => gl.bindAttribLocation(p, n, a));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  const u = {};
  for (const k of ['uMVP', 'uL', 'uS', 'uF', 'uK']) u[k] = gl.getUniformLocation(p, k);
  return { p, u };
}
// make the renderer on canvas cv for race R; null when WebGL is missing or fails (the race then draws in 2D)
function rlGlStart(R, cv) {
  if (!rlGlWant()) return null;
  const X = GLX.init(cv);
  if (!X) return null;
  if (X.soft && !RGL.soft) { GLX.end(X); R.glWhy = 'software'; return null; }
  let pg = null, pf = null;
  try { pg = rgProg(X); pf = rgProg(X, RGL_FSF); } catch (e) { GLX.end(X); R.glWhy = 'shader'; return null; }
  const f = new Float32Array(RGL.MAXF), D = 154;
  const G = { R: X, cv, off: false, q: 1, fq: 0, slow: 0, frames: 0, f, k: 0, gm: GLX.mesh(X, 'grad', f, 0, true), B: GLX.batch(X, 1200), pg, pf, st: RGL.ST,
    VP: new Float32Array(16), SCR: new Float32Array(16), ex: new Float64Array(D), ez: new Float64Array(D), ey: new Float64Array(D), ew: new Float64Array(D),
    ys: new Float64Array(D), bx: new Float64Array(8), by: new Float64Array(4), ei: new Int32Array(D), ok: new Uint8Array(D), cr: new Int8Array(8), cd: new Float64Array(8), L: [0, 1, 0], amb: .6, l0: 1,
    T: [1, 1, 1], F: [1, 1, 1], f0: 0, fk: 0, fm: 0, col: {}, tid: '', at: null, W: 0, H: 0, V: null, tex: null, gq: null, gate: null, O: {}, KX: 1, KY: 1,
    gt: null, gpl: '', vb: 0, lp: new Float64Array(96), nl: 0, ph0: new Int16Array(D), pnx: new Int16Array(RL_NP), pp: new Float64Array(4) };
  G.cf = new Float32Array(4 * RGL_CLOUD.length * 15 * 21); G.cm = GLX.mesh(X, 'grad', G.cf, 0, true); G.cn = 0;
  G.O = { gnd: { n: 0 }, lt: { n: 0, first: 0 }, cl: { n: 0 }, spr: { tex: null }, me: { tex: null }, far: { tex: null }, near: { tex: null }, gate: { tex: null } };
  G.put = (k, x, y, sz, a) => rgTrailPut(G, k, x, y, sz, a);
  // GFX-RALLY: the exhaust puffs and the speed lines are drawn in this picture too (so the 2D canvas over it stays empty while driving)
  G.pput = (x, y, r, a) => rgSQ(G, x, y, 2 * r, 2 * r, 0, G.cell.puff, a);
  G.line = (x0, y0, x1, y1, lw, a) => rgSQ(G, (x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) + lw, lw * 2.4, Math.atan2(y1 - y0, x1 - x0), G.cell.streak, a);
  return G;
}
// the 3D look stops for this race (and for the rest of the visit when it was too slow); the 2D look takes over at once
function rlGlDrop(R, why) {
  const G = R.gl;
  if (!G) return;
  G.off = true;
  if (why == 'slow') RL_GLOFF = true;
  try { G.cv.style.display = 'none'; } catch (e) {}
  try { R.ctx.clearRect(0, 0, R.cv.width, R.cv.height); } catch (e) {}
  R.glWhy = why;
}
// every 90 frames with the median frame time (ms): slow frames first draw fewer WebGL pixels (.8, .64, then .5 of them a side,
// stretched to the screen), then, still slow 3 times running, the 2D look (rlGlDrop). True while the 3D look is drawing.
function rlGlPace(R, med) {
  const G = R.gl;
  if (!G || G.off) return false;
  if (med > 26) {
    if (G.q > .51) { G.q = G.q > .9 ? .8 : G.q > .7 ? .64 : .5; G.slow = 0; }
    else if (++G.slow >= 3) { rlGlDrop(R, 'slow'); return false; }
  } else G.slow = 0;
  return true;
}
// one frame of the 3D look; false when it cannot draw (the 2D look draws this frame instead). A failure drops to the 2D look for
// the race and is kept in the app log (Grown-ups), never shown to the child.
function rlGlFrame(R) {
  try { return rgFrame(R); } catch (e) { rlGlDrop(R, 'error'); logErr('Star Rally 3D look: ' + (e && e.message)); return false; }
}
const rgC = (G, role) => G.col[role] || (G.col[role] = GLX.rgb(rlCol(role)));
const rgRamp = (v, a, b) => (v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a));
// the track's tunnels and bridges spread over the segments round them (the hills over a tunnel, the dip down to a bridge's water)
function rgTrackOf(G, T, mood) {
  if (G.tid === T.id) return;
  const n = T.n, tm = new Float32Array(n), bd = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let a = 0, b = 0;
    for (let j = -12; j <= 12; j++) {
      const fl = T.fl[rlMod(i + j, n)], d = Math.abs(j);
      if (fl & 1) a = Math.max(a, 1 - rgRamp(d, 0, 12));
      if (fl & 2 && d <= 5) b = Math.max(b, 1 - rgRamp(d, 0, 5));
    }
    tm[i] = a * a * (3 - 2 * a);
    bd[i] = b;
  }
  // the hills' waves on each side of each segment (rgTh): [left near, left far, right near, right far]
  const hw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) {
    const p = (mood || rlMood(1)).ph + (q ? 1 : -1) * 3.1;
    hw[i * 4 + q * 2] = 650 + 450 * Math.sin(i * .061 + p);
    hw[i * 4 + q * 2 + 1] = 2400 + 1500 * Math.sin(i * .017 + p * 1.7) + 700 * Math.sin(i * .043 + p * .6);
  }
  G.hw = hw;
  G.tm = tm; G.bd = bd; G.tid = T.id;
}
// the land's height d road half-widths beyond the kerb on side s of segment i (fixed in track space: it does not swim)
function rgTh(G, i, s, d) {
  let h = 0;
  const A = G.amp;
  if (A) {
    // HERO-RALLY: the hills' two waves are fixed for a track and a race (G.hw, rgTrackOf): no sines here, this runs thousands of times a frame
    const r1 = rgRamp(d, .8, 4), r2 = rgRamp(d, 4, 18), o = i * 4 + (s > 0 ? 2 : 0), hw = G.hw;
    if (r1 > 0) h = A * (r1 * r1 * (3 - 2 * r1) * hw[o] + r2 * hw[o + 1]);
  }
  const tm = G.tm[i];
  if (tm > 0) h = Math.max(h, tm * G.Hm * rgRamp(d, 0, 2.6) * (1 - .4 * rgRamp(d, 6, 16)));
  const bd = G.bd[i];
  if (bd > 0) h += (G.WD - h) * (bd >= .99 ? 1 : bd * rgRamp(d, 0, .8));
  return h;
}
// ---- GFX-RALLY: the ground's textures, made once a visit for each place (512 x 512, repeating, with smaller copies so far things do
// not shimmer). One holds columns side by side, each repeating along the track (v: 8 segments a texture): the road, the kerbs, and a
// white corner for things of one colour (they take it from their vertices). The land has a texture of its own that repeats both ways,
// laid flat on the land in track space (1600 world units a texture each way, RGL_LU), so its texels are square everywhere: nothing
// turns into streaks or stripes ----
const RGL_RU0 = 2 / 512, RGL_RU1 = 254 / 512, RGL_KU0 = 258 / 512, RGL_KU1 = 318 / 512, RGL_WU = 509 / 512, RGL_LU = 1 / 1600;
const RGL_GC = {}; // the pictures, by place (kept for the visit)
// a soft round patch on a texture, drawn again a texture away on each side it crosses, so it repeats without a seam (wx: across too)
const RGL_DOT = {}; // soft round patches by colour (64 px, made once)
function rgBlob(x, px, py, r, col, a, wx) {
  const d = RGL_DOT[col] || (RGL_DOT[col] = rlSoft(64, 64, col, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, col); gr.addColorStop(1, 'transparent'); return gr; }));
  x.globalAlpha = a;
  for (let ox = wx ? -512 : 0; ox <= (wx ? 512 : 0); ox += 512) for (let oy = -512; oy <= 512; oy += 512) {
    const qx = px + ox, qy = py + oy;
    if (qx + r < 0 || qx - r > 512 || qy + r < 0 || qy - r > 512) continue;
    x.drawImage(d, qx - r, qy - r, 2 * r, 2 * r);
  }
}
function rgGroundPic(pl) {
  if (RGL_GC[pl.id]) return RGL_GC[pl.id];
  const c = document.createElement('canvas'), r = rlRng(rlHash('ground-' + pl.id)), GD = RL_GROUND[pl.id] || RL_GROUND.meadow, K = rlCol;
  let x = c.getContext('2d');
  c.width = c.height = 512;
  // the road: its colour, big soft patches (worn and newer asphalt), a fine grain, two darker tyre lines, a lighter crown
  x.fillStyle = K(pl.road[0]);
  x.fillRect(0, 0, 256, 512);
  for (let j = 0; j < 34; j++) rgBlob(x, 8 + r() * 240, r() * 512, 16 + r() * 46, K(j % 3 ? pl.road[1] : 'k2'), .08 + r() * .1);
  for (const u of [.27, .73]) for (const [hw, a] of [[18, .05], [10, .06], [5, .05]]) { x.globalAlpha = a; x.fillStyle = K('k2'); x.fillRect(u * 256 - hw, 0, 2 * hw, 512); }
  x.globalAlpha = .05;
  x.fillStyle = K('w');
  x.fillRect(110, 0, 36, 512);
  for (let j = 0; j < 5200; j++) {
    x.globalAlpha = .08 + r() * .16;
    x.fillStyle = K(j % 3 ? 'k2' : j % 2 ? 'w' : pl.road[1]);
    x.fillRect(r() * 256, r() * 512, .8 + r() * 1.6, .8 + r() * 1.6);
  }
  // the painted lines: along each edge, and the lane dashes (4 segments on, 4 off, as the 2D look's), a little worn
  x.globalAlpha = .93;
  x.fillStyle = K(GD.edge);
  x.fillRect(128 * (1 - .965), 0, 128 * .04, 512);
  x.fillRect(128 * (1 + .925), 0, 128 * .04, 512);
  x.fillStyle = K(pl.lane);
  x.fillRect(128 * (1 - .36), 0, 128 * .03, 256);
  x.fillRect(128 * (1 + .33), 0, 128 * .03, 256);
  for (let j = 0; j < 500; j++) {
    x.globalAlpha = .15 + r() * .2;
    x.fillStyle = K(pl.road[0]);
    const u = [128 * (1 - .945), 128 * (1 + .945), 128 * (1 - .345), 128 * (1 + .345)][j & 3];
    x.fillRect(u - 3 + r() * 6, r() * 512, 1 + r() * 2, 1 + r() * 3);
  }
  // the kerbs: blocks two segments long in the place's two colours, a rounded face (light by the road, darker at the outer edge)
  // and a thin gap between blocks
  x.globalAlpha = 1;
  for (let b = 0; b < 4; b++) { x.fillStyle = K(pl.rumble[b & 1]); x.fillRect(256, b * 128, 64, 128); }
  x.fillStyle = K('w');
  for (const [u, w, a] of [[262, 18, .1], [266, 10, .12], [269, 4, .1]]) { x.globalAlpha = a; x.fillRect(u, 0, w, 512); }
  x.fillStyle = K('k');
  for (const [u, a] of [[294, .06], [302, .08], [310, .1], [315, .12]]) { x.globalAlpha = a; x.fillRect(u, 0, 320 - u, 512); }
  x.globalAlpha = .35;
  x.fillStyle = K('k');
  for (let b = 0; b < 4; b++) x.fillRect(256, b * 128, 64, 2);
  // the rest: the land's colour (only ever seen in the smallest copies), then the white corner, written as numbers so it is exactly
  // white
  x.globalAlpha = 1;
  x.fillStyle = K(pl.grass[0]);
  x.fillRect(320, 0, 184, 512);
  const wd = x.getImageData(504, 0, 8, 512);
  wd.data.fill(255);
  x.putImageData(wd, 504, 0);
  // the land: the place's ground with its colour varied at a few sizes, small round things (blades seen from above, grains, snow
  // crystals, slab joints, leaves) and a few flowers or shells; every patch drawn wrapped both ways
  const l = document.createElement('canvas'), g = pl.grass;
  l.width = l.height = 512;
  x = l.getContext('2d');
  x.fillStyle = K(g[0]);
  x.fillRect(0, 0, 512, 512);
  const blobs = (n, cols, r0, r1, a0, a1) => { for (let j = 0; j < n; j++) rgBlob(x, r() * 512, r() * 512, r0 + r() * (r1 - r0), K(cols[j % cols.length]), a0 + r() * (a1 - a0), true); };
  const dots = (n, cols, r0, r1, a0, a1) => {
    for (let j = 0; j < n; j++) {
      x.globalAlpha = a0 + r() * (a1 - a0);
      x.fillStyle = K(cols[j % cols.length]);
      const rr = r0 + r() * (r1 - r0);
      x.beginPath();
      x.ellipse(4 + r() * 504, 4 + r() * 504, rr, rr * (.7 + r() * .3), r() * 3, 0, 6.3);
      x.fill();
    }
  };
  if (GD.kind == 'tuft') {
    blobs(40, [g[1], GD.v[0], 'g3', g[1]], 30, 90, .14, .28);
    blobs(90, [g[1], GD.v[0]], 8, 24, .12, .24);
    dots(5200, [GD.v[0], g[1], 'g3', g[1]], .7, 1.6, .25, .5);
    dots(120, ['y', 'w', 'p1', 'y1'], 1.4, 2.2, .85, 1);
  } else if (GD.kind == 'pebble') {
    blobs(40, [g[1], 't', 'm'], 30, 90, .14, .28);
    for (let j = 0; j < 40; j++) {
      x.globalAlpha = .1 + r() * .08;
      x.fillStyle = K('t2');
      const y0 = r() * 512, ph = r() * 6;
      for (let u = 0; u < 512; u += 2) x.fillRect(u, rlMod(y0 + 5 * Math.sin(u * Math.PI * 2 / 128 + ph), 512), 2, 1.6);
    }
    dots(3000, ['t2', 'm', 't'], .6, 1.4, .2, .45);
    dots(60, ['w', 'p1', 'n1'], 1.4, 2.4, .8, 1);
  } else if (GD.kind == 'drift') {
    blobs(50, ['c1', 'w2', 'c1'], 30, 100, .08, .18);
    dots(2000, ['w2', 'w3'], .6, 1.4, .15, .3);
    dots(300, ['w', 'c1'], .8, 1.4, .7, 1);
  } else if (GD.kind == 'slab') {
    blobs(40, ['v3', 'e3', 'k'], 20, 70, .1, .22);
    x.globalAlpha = .4;
    x.fillStyle = K('v3');
    for (let u = 0; u < 512; u += 64) x.fillRect(u, 0, 2, 512);
    for (let v = 0; v < 512; v += 64) x.fillRect(0, v, 512, 2);
    dots(1800, ['v3', 'k', 'e3'], .6, 1.4, .15, .35);
  } else {
    blobs(50, ['t', 'o2', g[1]], 20, 80, .12, .26);
    for (let j = 0; j < 1400; j++) {
      x.globalAlpha = .6 + r() * .4;
      x.fillStyle = K(['o', 'r', 'y', 'o2', 'n1'][j % 5]);
      x.beginPath();
      x.ellipse(5 + r() * 502, 5 + r() * 502, 2.4 + r() * 3, 1.2 + r() * 1.6, r() * 3, 0, 6.3);
      x.fill();
    }
  }
  x.globalAlpha = 1;
  // the land texture's average colour (what it is far away, where the land is drawn without it)
  const ld = x.getImageData(0, 0, 512, 512).data, av = [0, 0, 0];
  for (let j = 0; j < ld.length; j += 4 * 7) { av[0] += ld[j]; av[1] += ld[j + 1]; av[2] += ld[j + 2]; }
  const nn = ld.length / 28;
  return (RGL_GC[pl.id] = [c, l, av.map(v => v / nn / 255)]);
}
// the two textures on the GPU (the land's on texture unit 1)
function rgGroundTex(G, pl) {
  if (G.gpl === pl.id && G.gt) return G.gt;
  const gl = G.R.gl, pics = rgGroundPic(pl);
  G.gt = G.gt || gl.createTexture();
  G.lt = G.lt || gl.createTexture();
  for (let j = 0; j < 2; j++) {
    gl.bindTexture(gl.TEXTURE_2D, j ? G.lt : G.gt);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pics[j]);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  G.gpl = pl.id;
  G.lav = pics[2];
  return G.gt;
}
// ---- the ground buffer: x, y, z, u, v, the lit colour faded by the haze, the haze, the gloss (RGL.ST floats a vertex) ----
function rgV(G, x, y, z, u, v, c, l, gs) {
  const f = G.f, T = G.T, t = Math.min(G.fm, Math.max(0, (z - G.f0) * G.fk)), k1 = l * (1 - t);
  let k = G.k;
  f[k++] = x; f[k++] = y; f[k++] = z; f[k++] = u; f[k++] = v; f[k++] = c[0] * T[0] * k1; f[k++] = c[1] * T[1] * k1; f[k++] = c[2] * T[2] * k1; f[k++] = t; f[k++] = gs;
  G.k = k;
}
// a quad a b c d (a to b across, a to d along), colour c lit by its slope (lit false: as it is); gs its gloss; the texture at each
// corner (none: the white corner, so the colour is c)
function rgQ(G, ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, c, lit, gs, ua, va, ub, vb, uc, vc, ud, vd) {
  if (G.k + 60 > G.ke) return;
  let l = 1;
  if (lit !== false) {
    const ux = dx - ax, uy = dy - ay, uz = dz - az, vx = bx - ax, vy = by - ay, vz = bz - az, L = G.L;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * (ax + cx) + ny * (ay + cy) + nz * (az + cz) > 0) { nx = -nx; ny = -ny; nz = -nz; } // the side the camera sees
    const nl = Math.hypot(nx, ny, nz) || 1;
    l = Math.min(1.25, (G.amb + (1 - G.amb) * Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / nl)) / G.l0);
  }
  if (gs == null) gs = 0;
  // (a quad of one colour goes in the buffer's one-colour part: drawn without reading the texture)
  const k = G.k, flat = ua == null;
  if (flat) { if (G.kf + 60 > RGL.LAND) return; G.k = G.kf; ua = ub = uc = ud = RGL_WU; va = vb = vc = vd = .5; }
  rgV(G, ax, ay, az, ua, va, c, l, gs); rgV(G, bx, by, bz, ub, vb, c, l, gs); rgV(G, cx, cy, cz, uc, vc, c, l, gs);
  rgV(G, ax, ay, az, ua, va, c, l, gs); rgV(G, cx, cy, cz, uc, vc, c, l, gs); rgV(G, dx, dy, dz, ud, vd, c, l, gs);
  if (flat) { G.kf = G.k; G.k = k; }
}
// a strip along the row from edge e0 to e1 between u0 and u1 (world units from the road's middle) at height h over the road
function rgS(G, e0, e1, u0, u1, h, c, lit, gs) {
  const ex = G.ex, ey = G.ey, ez = G.ez;
  rgQ(G, ex[e0] + u0, ey[e0] + h, ez[e0], ex[e0] + u1, ey[e0] + h, ez[e0], ex[e1] + u1, ey[e1] + h, ez[e1], ex[e1] + u0, ey[e1] + h, ez[e1], c, lit, gs);
}
// the same, but u in road half-widths of each edge (the road's own width changes along the track)
function rgSW(G, e0, e1, u0, u1, h, c, lit) {
  const ex = G.ex, ey = G.ey, ez = G.ez, w0 = G.ew[e0], w1 = G.ew[e1];
  rgQ(G, ex[e0] + u0 * w0, ey[e0] + h, ez[e0], ex[e0] + u1 * w0, ey[e0] + h, ez[e0], ex[e1] + u1 * w1, ey[e1] + h, ez[e1], ex[e1] + u0 * w1, ey[e1] + h, ez[e1], c, lit);
}
// an upright face along the row at x = u from the road (or uw road half-widths more), from height h0 to h1
function rgWall(G, e0, e1, s, uw, ux, h0, h1, c) {
  const ex = G.ex, ey = G.ey, ez = G.ez, xa = ex[e0] + s * (G.ew[e0] * uw + ux), xb = ex[e1] + s * (G.ew[e1] * uw + ux);
  rgQ(G, xa, ey[e0] + h0, ez[e0], xb, ey[e1] + h0, ez[e1], xb, ey[e1] + h1, ez[e1], xa, ey[e0] + h1, ez[e0], c);
}
const RGL_MIX = [0, 0, 0], RGL_MIX2 = [0, 0, 0], RGL_ONE = [1, 1, 1];
const rgMix = (a, b, t, o = RGL_MIX) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; };
// one row of the ground, from edge n to edge n + s (s > 1 far away, where one segment is a pixel or two)
function rgRow(G, R, n, s) {
  const st = R.st, T = st.T, N = T.n, RW = RL_ROADW, AK = G.AK, e0 = n, e1 = n + s, i = G.ei[n], i1 = G.ei[e1], fl = T.fl[i];
  let ok = 0;
  for (let q = 0; q < s; q++) ok |= G.ok[n + q];
  const fine = s == 1 && G.ys[e0] - G.ys[e1] >= 2 * R.v.k, C = G.cc, z0 = G.ez[e0], z1 = G.ez[e1], ex = G.ex, ey = G.ey, ew = G.ew;
  const DL = RGL.DL, J = z0 > 20000 ? RGL_JF : z0 > 8000 ? RGL_JM : RGL_JN, kw = .14 * RW, tun = fl & 1, va = (e0 - G.vb) / 8, vz = (e1 - G.vb) / 8;
  // water by bridges (the land dips to it), with the sky's sheen on it
  if (G.bd[i] > .01 || G.bd[i1] > .01) rgS(G, e0, e1, -150 * RW, 150 * RW, G.WL, C.wat, false, 1.3);
  // the land on both sides, from far out in to the kerb, textured where it is near enough to see it (far out, and far ahead, it is the
  // texture's own average colour: the same look for a cheap tablet's fewer texture reads)
  for (let sd = -1; sd <= 1; sd += 2) {
    for (let q = J.length - 1; q > 0; q--) {
      const j0 = J[q - 1], j1 = J[q], d0 = DL[j0], d1 = DL[j1];
      const xa0 = ex[e0] + sd * (ew[e0] + kw + d0 * RW), xa1 = ex[e0] + sd * (ew[e0] + kw + d1 * RW);
      const xb0 = ex[e1] + sd * (ew[e1] + kw + d0 * RW), xb1 = ex[e1] + sd * (ew[e1] + kw + d1 * RW);
      const c = d0 < 1.2 ? RGL_ONE : rgMix(RGL_ONE, C.gr, rgRamp(d0, 1.2, 12) * .8), a0 = ew[e0] + kw, a1 = ew[e1] + kw;
      if (d0 >= 2.6 || z0 > 9000) {
        const la = G.lav, cf = RGL_MIX2;
        cf[0] = c[0] * la[0]; cf[1] = c[1] * la[1]; cf[2] = c[2] * la[2];
        rgQ(G, xa0, ey[e0] + rgTh(G, i, sd, d0), z0, xa1, ey[e0] + rgTh(G, i, sd, d1), z0, xb1, ey[e1] + rgTh(G, i1, sd, d1), z1,
          xb0, ey[e1] + rgTh(G, i1, sd, d0), z1, cf, true, G.lg);
        continue;
      }
      if (G.kl - 60 < RGL.LAND) continue;
      // the land goes in its own part of the buffer, filled from its end backwards: drawn first, nearest first, so the land a hill hides
      // is turned away by the depth test before it is painted (its own texture)
      const k = G.k, ke = G.ke;
      G.k = G.kl - 60; G.ke = G.kl;
      rgQ(G, xa0, ey[e0] + rgTh(G, i, sd, d0), z0, xa1, ey[e0] + rgTh(G, i, sd, d1), z0, xb1, ey[e1] + rgTh(G, i1, sd, d1), z1,
        xb0, ey[e1] + rgTh(G, i1, sd, d0), z1, c, true, G.lg, sd * (a0 + d0 * RW) * RGL_LU, va, sd * (a0 + d1 * RW) * RGL_LU, va,
        sd * (a1 + d1 * RW) * RGL_LU, vz, sd * (a1 + d0 * RW) * RGL_LU, vz);
      G.kl -= 60; G.k = k; G.ke = ke;
    }
  }
  // bridge pillars down to the water (every 5th segment)
  if (fl & 2 && i % 5 == 0) for (let sd = -1; sd <= 1; sd += 2) {
    const x = ex[e0] + sd * ew[e0] * .7, y = ey[e0];
    rgQ(G, x - .07 * RW, y + G.WL, z0 + 1, x + .07 * RW, y + G.WL, z0 + 1, x + .07 * RW, y - 120 * AK, z0 + 1, x - .07 * RW, y - 120 * AK, z0 + 1, C.wa);
  }
  // the road's sides: a deck edge on bridges, a bank down to low land, a wall up to high land (a cutting before a tunnel)
  for (let sd = -1; sd <= 1; sd += 2) {
    const h0 = rgTh(G, i, sd, 0), h1 = rgTh(G, i1, sd, 0);
    if (fl & 2) rgWall(G, e0, e1, sd, 1, kw, -140 * AK, 0, C.lb);
    else if (h0 < -5 || h1 < -5) rgQ(G, ex[e0] + sd * (ew[e0] + kw), ey[e0] + Math.min(0, h0), z0, ex[e1] + sd * (ew[e1] + kw), ey[e1] + Math.min(0, h1), z1,
      ex[e1] + sd * (ew[e1] + kw), ey[e1], z1, ex[e0] + sd * (ew[e0] + kw), ey[e0], z0, C.e);
    else if (h0 > 5 || h1 > 5) rgQ(G, ex[e0] + sd * (ew[e0] + kw), ey[e0], z0, ex[e1] + sd * (ew[e1] + kw), ey[e1], z1,
      ex[e1] + sd * (ew[e1] + kw), ey[e1] + Math.max(0, h1), z1, ex[e0] + sd * (ew[e0] + kw), ey[e0] + Math.max(0, h0), z0, C.wa);
  }
  // over a tunnel: the hill's top across the road (under the tunnel's roof, seen only from outside)
  if (tun) {
    const h0 = rgTh(G, i, 1, 2.6), h1 = rgTh(G, i1, 1, 2.6);
    rgQ(G, ex[e0] - ew[e0] - kw, ey[e0] + h0, z0, ex[e0] + ew[e0] + kw, ey[e0] + h0, z0, ex[e1] + ew[e1] + kw, ey[e1] + h1, z1,
      ex[e1] - ew[e1] - kw, ey[e1] + h1, z1, C.gf);
  }
  if (ok) {
    // the kerbs: a raised edge with a rounded top (a face up from the road, a top falling to the land, a little face down to it), in
    // blocks from the texture; then the road: one textured surface with its painted lines and its sheen
    const hk = .03 * RW * AK, kr = .45 * kw, ku = RGL_KU0 + (RGL_KU1 - RGL_KU0) * .45, ka = va, kz = vz;
    for (let sd = -1; sd <= 1; sd += 2) {
      const a0 = ex[e0] + sd * ew[e0], a1 = ex[e1] + sd * ew[e1];
      rgQ(G, a0, ey[e0], z0, a0 + sd * kr, ey[e0] + hk, z0, a1 + sd * kr, ey[e1] + hk, z1, a1, ey[e1], z1, RGL_ONE, true, .25, RGL_KU0, ka, ku, ka, ku, kz, RGL_KU0, kz);
      rgQ(G, a0 + sd * kr, ey[e0] + hk, z0, a0 + sd * kw, ey[e0] + hk * .35, z0, a1 + sd * kw, ey[e1] + hk * .35, z1, a1 + sd * kr, ey[e1] + hk, z1, RGL_ONE, true, .25,
        ku, ka, RGL_KU1, ka, RGL_KU1, kz, ku, kz);
      rgWall(G, e0, e1, sd, 1, kw, 0, hk * .35, C.kd);
    }
    rgQ(G, ex[e0] - ew[e0], ey[e0], z0, ex[e0] + ew[e0], ey[e0], z0, ex[e1] + ew[e1], ey[e1], z1, ex[e1] - ew[e1], ey[e1], z1, RGL_ONE, true, G.rg,
      RGL_RU0, va, RGL_RU1, va, RGL_RU1, vz, RGL_RU0, vz);
    if (fine) {
      const sf = T.sfAt[i], rr = T.rw[i];
      if (sf) for (const [a, b, k] of sf) rgS(G, e0, e1, Math.max(a, -rr - .1) * RW, Math.min(b, rr + .1) * RW, RGL_UP, rgMix(C.da, C['s' + k], k == 's' ? .9 : k == 'p' ? .7 : .85), false, k == 'p' ? 1.6 : k == 'i' ? 1.2 : 0);
      if (i == RL_START || i == RL_START + 1) for (let q = 0; q < 8; q++) rgSW(G, e0, e1, -1 + q / 4, -.75 + q / 4, RGL_UP, (q + i) & 1 ? C.w : C.k, false);
      const px = T.padAt[i];
      if (px != null) { rgS(G, e0, e1, (px - .22) * RW, (px + .22) * RW, RGL_UP, i & 1 ? C.pa : C.pb, false, .4); rgS(G, e0, e1, (px - .1) * RW, (px + .1) * RW, RGL_UP * 2, i & 1 ? C.pb : C.pa, false, .4); }
    }
  }
  // street lamps at night light the road under them (a pool each, added after the ground)
  if (G.night && T.pr[i] && G.nl < 12 && z0 < 12000) {
    const pr = T.pr[i];
    for (let j = 0; j < pr.length; j += 2) if (pr[j] == 'lamp' && G.nl < 12) { const o = G.nl++ * 4; G.lp[o] = ex[e0] + RW * pr[j + 1] * .62; G.lp[o + 1] = ey[e0] + RGL_UP; G.lp[o + 2] = z0; G.lp[o + 3] = .8 * RW; }
  }
  // rails or walls on both sides: lit boxes, the post colour with a light top (no stripes)
  if (fl & 4 && !tun) {
    const h = .16 * RW * AK;
    for (let sd = -1; sd <= 1; sd += 2) {
      rgWall(G, e0, e1, sd, 1, .14 * RW, 0, h, C.lbd);
      rgWall(G, e0, e1, sd, 1, .1 * RW, 0, h * .55, C.lb);
      rgWall(G, e0, e1, sd, 1, .1 * RW, h * .55, h, C.la);
      rgQ(G, ex[e0] + sd * (ew[e0] + .1 * RW), ey[e0] + h, z0, ex[e0] + sd * (ew[e0] + .14 * RW), ey[e0] + h, z0,
        ex[e1] + sd * (ew[e1] + .14 * RW), ey[e1] + h, z1, ex[e1] + sd * (ew[e1] + .1 * RW), ey[e1] + h, z1, C.lat);
    }
  }
  // the split's divider: a low wall with a top (the face nearer the camera drawn last)
  if (T.dv[i]) {
    const h = .14 * RW * AK, sd = ex[e0] > 0 ? -1 : 1;
    rgWall(G, e0, e1, sd, 0, .14 * RW, 0, h, C.lb);
    rgWall(G, e0, e1, -sd, 0, .14 * RW, 0, h, C.lb);
    rgS(G, e0, e1, -.14 * RW, .14 * RW, h, C.la);
    if (!T.dv[rlMod(i - 1, N)]) rgQ(G, ex[e0] - .14 * RW, ey[e0], z0, ex[e0] + .14 * RW, ey[e0], z0, ex[e0] + .14 * RW, ey[e0] + h, z0, ex[e0] - .14 * RW, ey[e0] + h, z0, C.lb);
  }
  // a tunnel: walls, the roof, a lamp on each wall every 4th segment
  if (tun) {
    const h = 1.25 * RW * AK, wc = C.wa;
    for (let sd = -1; sd <= 1; sd += 2) rgWall(G, e0, e1, sd, 1, .1 * RW, 0, h, wc);
    rgQ(G, ex[e0] - ew[e0] - .1 * RW, ey[e0] + h, z0, ex[e0] + ew[e0] + .1 * RW, ey[e0] + h, z0, ex[e1] + ew[e1] + .1 * RW, ey[e1] + h, z1,
      ex[e1] - ew[e1] - .1 * RW, ey[e1] + h, z1, rgMix(C.wb, C.k, .35), false);
    if (fine && i % 4 == 0) for (let sd = -1; sd <= 1; sd += 2) {
      const x0 = ex[e0] + sd * (ew[e0] + .09 * RW), x1 = ex[e1] + sd * (ew[e1] + .09 * RW), y0 = ey[e0] + h * .72, y1 = ey[e1] + h * .72;
      rgQ(G, x0, y0, z0, x0 + (x1 - x0) * .5, y0 + (y1 - y0) * .5, z0 + (z1 - z0) * .5, x0 + (x1 - x0) * .5, y0 + (y1 - y0) * .5 + .05 * RW * AK, z0 + (z1 - z0) * .5,
        x0, y0 + .05 * RW * AK, z0, C.lamp, false);
    }
  }
  // a tunnel's mouth: a stone face in the hill round the opening (left, right and over it), a dark rim
  for (let q = 0; q < s; q++) {
    const iq = G.ei[n + q];
    if (!(T.fl[iq] & 1) || T.fl[rlMod(iq - 1, N)] & 1) continue;
    const e = n + q, x = ex[e], y = ey[e], z = G.ez[e] - 2, a = ew[e] + .1 * RW, b = a + 2.2 * RW, h = 1.25 * RW * AK, top = Math.max(h + .9 * RW * AK, rgTh(G, iq, 1, 2.6));
    rgQ(G, x - b, y, z, x - a, y, z, x - a, y + top, z, x - b, y + top, z, C.wa);
    rgQ(G, x + a, y, z, x + b, y, z, x + b, y + top, z, x + a, y + top, z, C.wa);
    rgQ(G, x - a, y + h, z, x + a, y + h, z, x + a, y + top, z, x - a, y + top, z, C.wa);
    const r = .12 * RW;
    rgQ(G, x - b, y + top - .05 * RW * AK, z - 1, x + b, y + top - .05 * RW * AK, z - 1, x + b, y + top, z - 1, x - b, y + top, z - 1, C.gf, false);
    rgQ(G, x - a - r, y, z - 1, x - a, y, z - 1, x - a, y + h + r * AK, z - 1, x - a - r, y + h + r * AK, z - 1, C.wb);
    rgQ(G, x + a, y, z - 1, x + a + r, y, z - 1, x + a + r, y + h + r * AK, z - 1, x + a, y + h + r * AK, z - 1, C.wb);
    rgQ(G, x - a - r, y + h, z - 1, x + a + r, y + h, z - 1, x + a + r, y + h + r * AK, z - 1, x - a - r, y + h + r * AK, z - 1, C.wb);
  }
}
const RGL_JN = [0, 1, 2, 3, 5, 7, 8], RGL_JM = [0, 2, 4, 6, 8], RGL_JF = [0, 4, 8];
// GFX-RALLY: how far the things painted on the road (puddles, sand, ice, pads, the start line) lie over it: enough that the depth test
// keeps them in front of the road even with a 16-bit depth buffer, far too little to see
const RGL_UP = 6;
// draw part of the ground buffer with the ground's program (first and n in vertices; fog and sheen colours as set)
function rgGnd(G, VP, first, n, F, K, tex, P) {
  const X = G.R, gl = X.gl, u = P.u, S = RGL.ST * 4;
  gl.useProgram(P.p);
  X.cur = null; // GLX sets its own program again on its next draw
  gl.bindBuffer(gl.ARRAY_BUFFER, G.gm.b);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, S, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, S, 12);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, S, 20);
  gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, S, 32);
  gl.uniformMatrix4fv(u.uMVP, false, VP);
  gl.uniform3f(u.uL, G.L[0], G.L[1], G.L[2]);
  gl.uniform3f(u.uF, F[0], F[1], F[2]);
  gl.uniform3f(u.uK, K[0], K[1], K[2]);
  if (tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.uS, 0); }
  gl.drawArrays(gl.TRIANGLES, first, n);
  gl.disableVertexAttribArray(3);
  X.draws++;
}
// GFX-RALLY: a cloud's round puffs (x, y, r in a 224 x 96 box) and its flat base (x, y, w, h); drawn as triangle fans in screen pixels
// (rgCloud), white mixed with the sky behind it (the old pictures were drawn at 80 % over the sky), a little more of the sky at the rim
const RGL_CLOUD = [[60, 62, 30], [104, 48, 40], [150, 60, 32], [180, 70, 22], [36, 74, 18]], RGL_CBASE = [36, 62, 150, 30], RGL_CSEG = 14;
function rgCloud(G, x0, y0, cw, ch, hz) {
  const f = G.cf, k1 = cw / 224, s0 = G.s0, s1 = G.s1, wt = G.cc.w;
  const col = (y, m, o) => { const a = Math.max(0, Math.min(1, y / hz)); for (let q = 0; q < 3; q++) o[q] = (s0[q] + (s1[q] - s0[q]) * a) * (1 - m) + wt[q] * m; return o; };
  const ci = col(y0, .8, G.ca), cr = col(y0 + ch * .3, .66, G.cb);
  const put = (x, y, c) => { let k = G.cn; f[k++] = x; f[k++] = y; f[k++] = 0; f[k++] = c[0]; f[k++] = c[1]; f[k++] = c[2]; f[k++] = 1; G.cn = k; };
  const bx = x0 - cw / 2 + RGL_CBASE[0] * k1, by = y0 - ch / 2 + RGL_CBASE[1] * k1, bw = RGL_CBASE[2] * k1, bh = RGL_CBASE[3] * k1;
  put(bx, by, ci); put(bx + bw, by, ci); put(bx + bw, by + bh, cr); put(bx, by, ci); put(bx + bw, by + bh, cr); put(bx, by + bh, cr);
  for (const [a, b, r] of RGL_CLOUD) {
    const cx = x0 - cw / 2 + a * k1, cy = y0 - ch / 2 + b * k1, rr = r * k1;
    for (let s = 0; s < RGL_CSEG; s++) {
      const a0 = s / RGL_CSEG * Math.PI * 2, a1 = (s + 1) / RGL_CSEG * Math.PI * 2;
      put(cx, cy - rr * .15, ci); put(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr, cr); put(cx + Math.cos(a1) * rr, cy + Math.sin(a1) * rr, cr);
    }
  }
}
// ---- sprites: one atlas of the place's things, the rivals (their bodies and their wheels), the sun, a shadow, a cloud, a glow, a
// puff, a skid mark, a flame and the trail's pieces ----
function rgAtlas(G, R) {
  if (G.at) return true;
  const st = R.st, pl = st.T.pl, r = rlPeek();
  if (!G.want) {
    G.want = [];
    for (const k of new Set(pl.props.map(p => p[0]).concat(['arch', 'sparkle', 'lamp', 'cone', 'pstar', 'bubble', pl.roll, pl.crit || 'duck']))) {
      const P = RL_PROPS[k];
      G.want.push(['pr-' + k, rlSprite('pr-' + k, P.vb[0], P.vb[1], P.art(), Math.min(256, Math.max(64, P.wr * 190))), P.wr]);
    }
    for (const rv of RL_RIVALS) G.want.push(['rv-' + rv.id, rlSprite('rv-' + rv.id, 120, 84, rlCarArt('kart', rv.car, '', rv.id), 224)]);
    G.want.push(['flame', rlSprite('flame', 40, 60, RL_FLAME_ART(), 64)]);
    G.want.push(['sky', rlSprite('sky-' + pl.id, 100, 100, RL_SKY[pl.id](), 160)]);
    if (r.trail && RL_TRAIL_ART[r.trail]) RL_TRAIL_ART[r.trail]().forEach((a, i) => G.want.push(['tr' + i, rlSprite('tr-' + r.trail + i, 40, 40, a, 64)]));
    const P = RL_PROPS.gate;
    G.gs = rlSprite('pr-gate', P.vb[0], P.vb[1], P.art(), 512);
  }
  if (G.want.some(w => !w[1].c) || !G.gs.c) return false;
  // shelves of cells (6 pixels apart, so a mipmap does not mix two), smaller when they do not fit
  const A = RGL.AT, c = document.createElement('canvas');
  c.width = c.height = A;
  const x = c.getContext('2d'), cells = G.want.map(([k, s]) => [k, s.c, /^(pr|rv)-/.test(k) ? rlBox(s) : null]);
  const mk = (w, h, f) => { const q = document.createElement('canvas'); q.width = w; q.height = h; f(q.getContext('2d'), w, h); return q; };
  // GFX-RALLY: the soft cells fade by their see-through-ness only (rlSoft), so they have no grey rim
  const soft = (w, h, col, f) => rlSoft(w, h, rlCol(col), f);
  cells.push(['shadow', soft(96, 48, 'k', g => { const r = g.createRadialGradient(48, 24, 1, 48, 24, 24); r.addColorStop(0, rlCol('k')); r.addColorStop(1, 'transparent'); g.setTransform(2, 0, 0, 1, -48, 0); return r; })]);
  cells.push(['glow', soft(64, 64, 'y1', g => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, rlCol('y1')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['cloud', mk(224, 96, (y) => { y.fillStyle = rlCol('w'); for (const [a, b, rr] of [[60, 62, 30], [104, 48, 40], [150, 60, 32], [180, 70, 22], [36, 74, 18]]) { y.beginPath(); y.arc(a, b, rr, 0, 7); y.fill(); }
    y.fillRect(36, 62, 150, 30); })]);
  // GFX-RALLY: a soft white puff (tinted per kind as it is drawn) and a skid mark (dark across its middle, soft at its sides)
  cells.push(['puff', soft(64, 64, 'w', g => { const r = g.createRadialGradient(30, 29, 1, 32, 32, 31); r.addColorStop(0, rlCol('w')); r.addColorStop(.5, rlCol('w')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['streak', soft(64, 8, 'w', g => { const r = g.createLinearGradient(0, 0, 64, 0); r.addColorStop(0, 'transparent'); r.addColorStop(.25, rlCol('w')); r.addColorStop(.75, rlCol('w')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['skid', soft(16, 32, 'k', g => { const r = g.createLinearGradient(0, 0, 16, 0); r.addColorStop(0, 'transparent'); r.addColorStop(.3, rlCol('k')); r.addColorStop(.7, rlCol('k')); r.addColorStop(1, 'transparent'); return r; })]);
  let k = 1;
  for (; k > .4; k *= .85) {
    let px = 6, py = 6, rh = 0, fit = true;
    const pos = [];
    for (const [, cv, bb] of cells.slice().sort((a, b) => b[1].height * (b[2] ? b[2][3] - b[2][1] : 1) - a[1].height * (a[2] ? a[2][3] - a[2][1] : 1))) {
      const w = Math.ceil(cv.width * k * (bb ? bb[2] - bb[0] : 1)), h = Math.ceil(cv.height * k * (bb ? bb[3] - bb[1] : 1));
      if (px + w + 6 > A) { px = 6; py += rh + 8; rh = 0; }
      if (py + h + 6 > A) { fit = false; break; }
      pos.push([cv, px, py, w, h, bb]);
      px += w + 8; rh = Math.max(rh, h);
    }
    if (!fit) continue;
    G.cell = {};
    for (const [cv, px2, py2, w, h, bb] of pos) {
      const key = cells.find(q => q[1] === cv)[0];
      if (bb) {
        // GFX-RALLY: a sprite stands in the atlas cut to the part with anything in it; its cell keeps where that part is in the whole
        // picture (u[5] to u[8]), so rgBB draws only those pixels
        x.drawImage(cv, bb[0] * cv.width, bb[1] * cv.height, (bb[2] - bb[0]) * cv.width, (bb[3] - bb[1]) * cv.height, px2, py2, w, h);
        G.cell[key] = [px2 / A, py2 / A, (px2 + w) / A, (py2 + h) / A, cv.height / cv.width, bb[0], bb[1], bb[2], bb[3]];
      } else {
        x.drawImage(cv, px2, py2, w, h);
        G.cell[key] = [px2 / A, py2 / A, (px2 + w) / A, (py2 + h) / A, cv.height / cv.width];
      }
    }
    break;
  }
  if (!G.cell) return false;
  const gl = G.R.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  G.at = t;
  G.wr = {};
  for (const [k2, , wr] of G.want) if (wr) G.wr[k2] = wr;
  G.trc = G.want.filter(w => /^tr\d/.test(w[0])).map(w => G.cell[w[0]]);
  G.gc = document.createElement('canvas');
  G.gc.width = G.gs.c.width; G.gc.height = G.gs.c.height;
  return true;
}
// the boost gate's picture with the three answers written on its boards (made again when the question changes)
function rgGate(G, R) {
  const q = R.st.q || null;
  if (G.gq === q && G.gate) return G.gate;
  const c = G.gc, x = c.getContext('2d'), w = c.width, h = c.height;
  x.clearRect(0, 0, w, h);
  x.drawImage(G.gs.c, 0, 0, w, h);
  if (q) {
    x.fillStyle = rlCol('k');
    x.font = `700 ${Math.round(h * .3)}px Andika, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    q.opts.forEach((o, i) => x.fillText(String(o), w * [77, 150, 223][i] / 300, h * 47 / 112));
  }
  c._dirty = true;
  G.gq = q;
  return (G.gate = GLX.tex(G.R, 'gate', c));
}
// a sprite standing at (x, y, z) (camera space, its bottom middle), ww world units wide, ar its height / width as drawn, turned by
// a (screen radians, as the 2D look turns it) round its middle; cell its atlas rectangle; tint r g b, alpha al. The corners are
// placed in screen pixels first (the 2D look's turn), then taken back to camera space at the sprite's depth.
function rgBB(G, x, y, z, ww, ar, a, u, r, g, b, al) {
  const B = G.B;
  if (B.n >= B.max || z < RGL.near) return;
  const zx = z / G.KX, zy = z / G.KY, w = ww / zx, h = w * ar, f = B.f, c = Math.cos(a), sn = Math.sin(a), my = y + h / 2 * zy;
  // (a cell cut to its picture's filled part: only that part, in its place)
  let hw = w / 2, hh = h / 2, ox = 0, oy = 0;
  if (u.length > 5) { ox = ((u[5] + u[7]) / 2 - .5) * w; oy = ((u[6] + u[8]) / 2 - .5) * h; hw = (u[7] - u[5]) * w / 2; hh = (u[8] - u[6]) * h / 2; }
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], px = ox + (cn & 1 ? hw : -hw), py = oy + (cn & 2 ? hh : -hh);
    f[k++] = x + (px * c - py * sn) * zx; f[k++] = my - (px * sn + py * c) * zy; f[k++] = z;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = r; f[k++] = g; f[k++] = b; f[k++] = al;
  }
  B.n++;
}
const RGL_TRI = [0, 1, 3, 0, 3, 2]; // corners: bit 1 right, bit 2 bottom (screen)
// a flat quad on the ground at (x, y, z): sw wide, sd deep (a soft shadow)
function rgFlat(G, x, y, z, sw, sd, u, al) {
  const B = G.B;
  if (B.n >= B.max || z - sd / 2 < RGL.near) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v];
    f[k++] = x + (cn & 1 ? sw : -sw) / 2; f[k++] = y; f[k++] = z + (cn & 2 ? -sd : sd) / 2;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
// GFX-RALLY: a ribbon on the ground from (ax, ay, az) to (bx, by, bz), hw half wide across x (a skid mark), tinted c, alpha al
function rgFQ(G, ax, ay, az, bx, by, bz, hw, u, c, al) {
  const B = G.B;
  if (B.n >= B.max || az < RGL.near || bz < RGL.near) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], far = cn & 2 ? 0 : 1;
    f[k++] = (far ? bx : ax) + (cn & 1 ? hw : -hw); f[k++] = far ? by : ay; f[k++] = far ? bz : az;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = c[0]; f[k++] = c[1]; f[k++] = c[2]; f[k++] = al;
  }
  B.n++;
}
// a quad in screen pixels (the 2D look's coordinates): middle (x, y), w x h, turned by a
function rgSQ(G, x, y, w, h, a, u, al) {
  const B = G.B;
  if (B.n >= B.max) return;
  const f = B.f, c = Math.cos(a), sn = Math.sin(a), hw = w / 2, hh = h / 2;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], px = cn & 1 ? hw : -hw, py = cn & 2 ? hh : -hh;
    f[k++] = x + px * c - py * sn; f[k++] = y + px * sn + py * c; f[k++] = 0;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
function rgFlush(G, mvp, tex) { if (G.B.n) { G.O.spr.tex = tex; GLX.bflush(G.R, G.B, mvp, tex, G.O.spr); } }
// the trail's pieces (rlTrail moves them; here they are drawn under the car, in screen pixels)
function rgTrailPut(G, k, x, y, sz, a) { const u = G.trc && G.trc[k]; if (u) rgSQ(G, x, y, sz, sz, 0, u, a); }
const RGL_FULL = [0, 0, 1, 1];
// the row of the 2D look's car list a car at distance d is drawn in (just in front of the camera: the first)
function rgRowOf(d, camD, frac) { const u = (d - camD) / RL_SEG + frac; return u < 1 && u > .4 ? 1 : Math.floor(u); }
// the haze of a sprite at depth z (it fades into the hazy distance, more in Fog)
const rgHaze = (G, z) => 1 - Math.min(G.fm, Math.max(0, (z - G.f0) * G.fk)) * .95;
// GFX-RALLY: a point in track space (d along the track, x in road half-widths from the middle line, h up) in camera space, into
// G.pp (x, y, z); false when it is not on the rows drawn
function rgAt(G, d, x, h, camD, frac, D) {
  const u = (d - camD) / RL_SEG + frac, n = Math.floor(u), f = u - n, ex = G.ex, ey = G.ey, ez = G.ez;
  if (n < 0 || n >= D) return false;
  G.pp[0] = ex[n] + (ex[n + 1] - ex[n]) * f + RL_ROADW * x;
  G.pp[1] = ey[n] + (ey[n + 1] - ey[n]) * f + h * G.AK;
  G.pp[2] = ez[n] + (ez[n + 1] - ez[n]) * f;
  return true;
}
// the projection (camera space to clip space, column-major): the 2D look's own, x at W / 2 + KX x / z and y at hz - KY y / z (game
// pixels), shifted by a crash's shake sh as rlDraw shifts its canvas (sy: its own up-down shift, sh * .3 when not given); w = z,
// depth -1 at RGL.near and 1 at RGL.far
function rgVP(o, W, H, hz, KX, KY, sh, sy) {
  const n = RGL.near, f = RGL.far;
  o.fill(0);
  o[0] = 2 * KX / W; o[5] = 2 * KY / H; o[8] = 2 * sh / W; o[9] = 1 - 2 * (hz + (sy == null ? sh * .3 : sy)) / H; o[10] = (f + n) / (f - n); o[11] = 1; o[14] = -2 * f * n / (f - n);
  return o;
}
// sizes, colours and the screen meshes for this screen (rlSize makes a new R.v on a resize)
function rgScreen(G, R) {
  const X = G.R, V = R.v, st = R.st, pl = st.T.pl, wx = st.W, W = V.W, H = V.H, hz = V.hz, mood = R.mood || rlMood(1);
  G.W = W; G.H = H; G.V = V; G.KX = V.KX; G.KY = V.KY; G.AK = V.KX / V.KY;
  const sky = !pl.night && wx.sky ? wx.sky : pl.sky, s0 = rgC(G, 'sc-' + sky[0]), s1 = rgC(G, 'sc-' + sky[1]);
  const cc = {};
  for (const [k, v] of [['g0', pl.grass[0]], ['da', pl.road[0]], ['w', 'w'], ['k', 'k2'], ['pa', 'o'], ['pb', 'y'], ['la', pl.rail[0]], ['lb', pl.rail[1]], ['wa', pl.wall[0]],
    ['wb', pl.wall[1]], ['wat', pl.water], ['sp', 'c'], ['ss', 't'], ['si', 'c1'], ['e', 'e3'], ['lamp', 'y1']]) cc[k] = rgC(G, v);
  cc.gf = { meadow: rgC(G, 'g2'), beach: rgC(G, 't'), snow: rgC(G, 'w2'), city: rgC(G, 'v3'), woods: rgC(G, 'o2') }[pl.id] || cc.g0;
  // GFX-RALLY: the land's texture is in the place's own colours; far away it turns toward gf (gr: gf as a share of g0)
  cc.gr = [0, 1, 2].map(j => Math.min(1.6, cc.gf[j] / Math.max(.05, cc.g0[j])));
  cc.kd = GLX.mix(rgC(G, pl.rumble[0]), cc.k, .45);
  cc.lbd = GLX.mix(cc.lb, cc.k, .25);
  cc.lat = GLX.mix(cc.la, cc.w, .3);
  G.cc = cc;
  G.s0 = s0; G.s1 = s1; G.ca = [0, 0, 0]; G.cb = [0, 0, 0];
  // the light: the race's sun, a lower light at night; the ground's own haze toward the sky's horizon colour
  G.L = mood.L; G.T = mood.tint; G.amb = pl.night ? .72 : .58; G.l0 = G.amb + (1 - G.amb) * Math.max(0, G.L[1]);
  G.F = s1; G.f0 = wx.fog ? 1200 : 5000; G.fm = wx.fog ? .94 : pl.night ? .55 : .62; G.fk = 1 / (wx.fog ? 6500 : 26000);
  G.amp = ({ meadow: 1, beach: .35, snow: 1.35, city: 0, woods: 1.1 }[pl.id] || 0) * mood.hill; G.ph = mood.ph;
  G.Hm = 2.15 * RL_ROADW * G.AK; G.WL = -420; G.WD = -600;
  // the sheen: the sky's horizon colour (warmer toward the sun), stronger on a wet road; the road's, the land's gloss
  const wet = wx.fall == 'rain';
  G.K = GLX.mulc(GLX.mix(s1, rgC(G, 'y1'), pl.night ? .05 : .2), pl.night ? .5 : .62);
  G.Z0 = [0, 0, 0];
  G.rg = wet ? 1.15 : pl.night ? .55 : .42;
  G.lg = pl.id == 'snow' || wx.fall == 'snow' ? .35 : wet ? .12 : 0;
  G.night = !!pl.night;
  G.pc = RL_FX_COL(pl).map(k => rgC(G, k));
  G.ink = rgC(G, 'k');
  // the sky (screen pixels): the gradient down to the horizon (the ground covers everything under it); a haze band over the painted
  // layers
  const o = [], A = (c, a) => [c[0], c[1], c[2], a], hb = [];
  GLX.quad(o, 'grad', [-40, -40, 0], [W + 40, -40, 0], [W + 40, hz + 2, 0], [-40, hz + 2, 0], A(s0, 1), A(s0, 1), A(s1, 1), A(s1, 1));
  const fog = !!wx.fog, y0 = hz - H * (fog ? .1 : .02), y1 = hz + H * (fog ? .06 : .03), al = fog ? .85 : .7;
  GLX.quad(hb, 'grad', [-40, y0, 0], [W + 40, y0, 0], [W + 40, hz, 0], [-40, hz, 0], A(s1, 0), A(s1, 0), A(s1, al), A(s1, al));
  GLX.quad(hb, 'grad', [-40, hz, 0], [W + 40, hz, 0], [W + 40, y1, 0], [-40, y1, 0], A(s1, al), A(s1, al), A(s1, 0), A(s1, 0));
  for (const m of [G.sky, G.haze]) GLX.free(X, m);
  G.sky = GLX.arr(X, 'grad', o); G.haze = GLX.arr(X, 'grad', hb);
  G.SCR.set(GLX.screen(W, H, 0));
  G.fq = 0; // the WebGL canvas is sized again
}
function rgFrame(R) {
  const G = R.gl;
  if (!G || G.off) return false;
  const X = G.R, gl = X.gl;
  if (X.lost || gl.isContextLost()) { rlGlDrop(R, 'lost'); return false; }
  const V = R.v, st = R.st, T = st.T, N = T.n, P = st.P, wx = st.W, calm = R.calm, t = R.t || 0, F = R.fx;
  if (!V || !V.me.c || !V.meW.c || !V.far.c || !V.near.c || !V.sun.c) return false;
  if (!rgAtlas(G, R)) return false;
  rgTrackOf(G, T, R.mood);
  rgGroundTex(G, T.pl);
  if (G.V !== V) rgScreen(G, R);
  if (G.fq !== G.q) { GLX.fit(G.cv, { dpr: 1.5, px: 1.2e6, q: G.q }); G.fq = G.q; }
  const W = V.W, H = V.H, hz = V.hz, D = Math.min(wx.fog ? 80 : RL_DRAW, G.ex.length - 3), RW = RL_ROADW, AK = G.AK, mood = R.mood, cell = G.cell, O = G.O;
  // the camera: a crash's shake and the bumps' (rlFx); a wider view while a zoom lasts
  const sh = !calm && R.shake > 0 ? Math.sin(t * 70) * R.shake * 20 * V.k : 0, shx = sh + F.shx, shy = sh * .3 + F.shy;
  G.KX = V.KX * F.zf; G.KY = V.KY * F.zf;
  gl.viewport(0, 0, G.cv.width, G.cv.height);
  X.draws = 0;
  const VP = rgVP(G.VP, W, H, hz, G.KX, G.KY, shx, shy), f0 = RGL.far;
  // the edges of the segments ahead, exactly as the 2D look finds them (rlDraw), in camera space
  const ex = G.ex, ey = G.ey, ez = G.ez, ew = G.ew, ei = G.ei, ys = G.ys, okr = G.ok;
  const camD = P.d - RL_PZ, base = Math.floor(camD / RL_SEG), frac = camD / RL_SEG - base;
  let x = 0, dx = -T.cv[rlMod(base, N)] * frac;
  for (let e = 0; e <= D + 1; e++) { ex[e] = x; x += dx; dx += T.cv[rlMod(base + e, N)]; }
  const ep = RL_PZ / RL_SEG + frac, eq = Math.floor(ep);
  const camX = ex[eq] + (ex[eq + 1] - ex[eq]) * (ep - eq) + P.x * RW;
  const pi = rlMod(Math.floor(P.d / RL_SEG), N), pf = P.d / RL_SEG - Math.floor(P.d / RL_SEG);
  const camY = RL_CAMH + T.hy[pi] + (T.hy[(pi + 1) % N] - T.hy[pi]) * pf;
  for (let e = 0; e <= D + 1; e++) {
    const i = rlMod(base + e, N);
    ex[e] -= camX; ez[e] = (e - frac) * RL_SEG; ey[e] = T.hy[i] - camY; ew[e] = RW * T.rw[i]; ei[e] = i;
    ys[e] = ez[e] > 1 ? hz - ey[e] * G.KY / ez[e] : 1e9;
  }
  // GFX-RALLY: the textures run along the track from a segment that is a multiple of 8 (vb, so the lane dashes keep their place)
  G.vb = -rlMod(base, 8);
  // a row behind a hill top is not drawn (the 2D look's clip line): its road is hidden by a nearer one
  let maxy = H;
  for (let n = 1; n < D; n++) { okr[n] = 0; const y1 = ys[n], y2 = ys[n + 1]; if (y2 >= maxy || y2 >= y1) continue; okr[n] = 1; maxy = y2; }
  // ---- behind: the sky, the sun and clouds, the painted layers, the haze ----
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
  gl.clearColor(G.F[0], G.F[1], G.F[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  GLX.draw(X, G.sky, G.SCR);
  // GFX-RALLY: the clouds are flat shapes in the sky's own colours (round puffs on a flat base; one plain colour a pixel, no picture to
  // read and nothing to blend: far cheaper for a tablet than the cloud pictures they replace)
  if (!wx.fall && !wx.fog && !T.pl.night) {
    G.cn = 0;
    for (let j = 0; j < 4; j++) {
      const cw = W * (.22 + .1 * ((j + mood.cl * 7) % 3)), ch = cw * 96 / 224, span = W + cw * 2;
      rgCloud(G, rlMod(W * ((mood.cl * 3.7 + j * .29) % 1) - R.bgx * W * .06 + t * W * .004 * (1 + j % 2), span) - cw, hz * (.16 + .17 * ((j * 7 + Math.floor(mood.cl * 9)) % 4) / 3), cw, ch, hz);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, G.cm.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, G.cf.subarray(0, G.cn));
    O.cl.n = G.cn / 7; GLX.draw(X, G.cm, G.SCR, O.cl);
  }
  gl.enable(gl.BLEND);
  // HERO-RALLY: the sun and the two painted layers stand in one texture (rgBackTex), so they are one draw, not three
  const BT = rgBackTex(G, V), su = G.su || (G.su = [0, 0, 1, 1]), K = RL_SLICES;
  if (!wx.fall && !wx.fog) rgSQ(G, W * mood.sx + V.sun.w * V.sc / 2, hz * .12 + V.sun.h * V.sc / 2, V.sun.w * V.sc, V.sun.h * V.sc, 0, BT.sun, 1);
  // the painted layers, each tile in upright slices from where its picture starts (GFX-RALLY: the empty sky over the hills is not drawn)
  for (let q = 0; q < 2; q++) {
    const s = q ? V.near : V.far, off = R.bgx * s.w * V.sc * (q ? 1 : .5), bu = q ? BT.near : BT.far;
    const w = s.w * V.sc, h = s.h * V.sc, tp = rlTops(s), sw = w / K, uw = bu[2] - bu[0], vh = bu[3] - bu[1];
    for (let xx = -rlMod(off, w); xx < W; xx += w) for (let j = 0; j < K; j++) {
      const xa = Math.round(xx) + j * sw;
      if (xa > W || xa + sw < 0 || tp[j] >= 1) continue;
      su[0] = bu[0] + uw * j / K; su[1] = bu[1] + vh * tp[j]; su[2] = bu[0] + uw * (j + 1) / K; su[3] = bu[3];
      rgSQ(G, xa + sw / 2, hz + 2 - h * (1 - tp[j]) / 2, sw + .5, h * (1 - tp[j]), 0, su, 1);
    }
  }
  rgFlush(G, G.SCR, BT.t);
  GLX.draw(X, G.haze, G.SCR);
  gl.disable(gl.BLEND);
  // ---- the ground: one mesh, far to near, depth written but not tested ----
  // GFX-RALLY: the buffer in two parts: from 0 the road, kerbs, walls, rails, tunnels, water and what is painted on the road (then the
  // light), and from the end back to RGL.LAND the land (it has its own texture)
  G.k = 0; G.ke = RGL.FLAT; G.kf = RGL.FLAT; G.kl = RGL.MAXF;
  G.nl = 0;
  // a far ground plane up to the horizon (under the farthest row)
  const zf = ez[D] * 1.02, C = G.cc;
  rgQ(G, -400 * RW, ey[D] - 1, zf, 400 * RW, ey[D] - 1, zf, 400 * RW, ey[D] - 1, f0 * .98, -400 * RW, ey[D] - 1, f0 * .98, C.gf, false);
  for (let n = D - 1; n >= 1;) {
    const s = n > 80 ? 3 : n > 50 ? 2 : 1, a = Math.max(1, n - s + 1);
    rgRow(G, R, a, n - a + 1);
    n = a - 1;
  }
  const kg = G.k;
  // headlights (at night and in or near tunnels, never by day): two warm beams lying on the road from the car's lamps, widening
  // ahead in the road's perspective and fading out, added to the light of the road (the sprites, rivals too, are drawn over them);
  // GFX-RALLY: and the pools of light under the street lamps at night
  const dark = T.pl.night || wx.fog || T.fl[pi] & 1 || T.fl[rlMod(pi + 6, N)] & 1, lamps = T.pl.night || T.fl[pi] & 1 || T.fl[rlMod(pi + 6, N)] & 1;
  if (lamps || G.nl) {
    const ly = rgC(G, 'y'), lh = .03 * RW * AK, fm = G.fm, NS = 9, B = G.bx, Y = G.by;
    G.fm = 0; // light is not hazed
    if (lamps) for (let q = -1; q <= 1; q += 2) for (let j = 0; j < NS; j++) {
      const k0 = j / NS, k1 = (j + 1) / NS;
      for (let h = 0; h < 2; h++) {
        const kk = h ? k1 : k0, z = RL_PZ + 90 + kk * 1500, f = z / RL_SEG + frac, e = Math.min(D - 1, Math.floor(f)), t2 = f - e;
        const cx = ex[e] + (ex[e + 1] - ex[e]) * t2 + P.x * RW + q * (.1 + .32 * kk) * RW, cy = ey[e] + (ey[e + 1] - ey[e]) * t2 + lh, w = (.06 + .62 * kk) * RW, al = .36 * (1 - kk) * (1 - kk);
        B[h * 4] = cx - w; B[h * 4 + 1] = cx; B[h * 4 + 2] = cx + w; B[h * 4 + 3] = al; Y[h * 2] = cy; Y[h * 2 + 1] = z;
      }
      for (let c = 0; c < 2; c++) { // the bright middle to each soft edge
        const o = c * 2;
        rgV(G, B[o], Y[0], Y[1], RGL_WU, .5, ly, c ? B[3] : 0, 0); rgV(G, B[o + 1], Y[0], Y[1], RGL_WU, .5, ly, c ? 0 : B[3], 0); rgV(G, B[4 + o + 1], Y[2], Y[3], RGL_WU, .5, ly, c ? 0 : B[7], 0);
        rgV(G, B[o], Y[0], Y[1], RGL_WU, .5, ly, c ? B[3] : 0, 0); rgV(G, B[4 + o + 1], Y[2], Y[3], RGL_WU, .5, ly, c ? 0 : B[7], 0); rgV(G, B[4 + o], Y[2], Y[3], RGL_WU, .5, ly, c ? B[7] : 0, 0);
      }
    }
    // a lamp's pool: a soft diamond of light, bright in the middle (its far half is drawn first: far to near is how the ground goes)
    const lc = C.lamp, lp = G.lp;
    for (let j = 0; j < G.nl; j++) {
      const o = j * 4, px = lp[o], py = lp[o + 1], pz = lp[o + 2], r = lp[o + 3], a = .42;
      if (pz - r < RGL.near || G.k + 120 > G.f.length) continue;
      for (let s = 0; s < 4; s++) {
        const ax = s == 0 ? -r : s == 2 ? r : 0, az = s == 1 ? r : s == 3 ? -r : 0, bx = s == 0 ? 0 : s == 1 ? r : s == 2 ? 0 : -r, bz = s == 0 ? r : s == 1 ? 0 : s == 2 ? -r : 0;
        rgV(G, px, py, pz, RGL_WU, .5, lc, a, 0); rgV(G, px + ax, py, pz + az * .8, RGL_WU, .5, lc, 0, 0); rgV(G, px + bx, py, pz + bz * .8, RGL_WU, .5, lc, 0, 0);
      }
    }
    G.fm = fm;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, G.gm.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, G.f.subarray(0, G.k));
  gl.bufferSubData(gl.ARRAY_BUFFER, RGL.FLAT * 4, G.f.subarray(RGL.FLAT, G.kf));
  gl.bufferSubData(gl.ARRAY_BUFFER, G.kl * 4, G.f.subarray(G.kl, RGL.MAXF));
  const st0 = RGL.ST;
  // the land first, near to far (a nearer hill hides a farther one, depth written), then the rest against its depth: a hill hides the
  // road behind it, the road in front covers the land behind (real depth: both parts are the same 3D ground)
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
  rgGnd(G, VP, G.kl / st0, (RGL.MAXF - G.kl) / st0, G.F, G.K, G.lt, G.pg);
  rgGnd(G, VP, RGL.FLAT / st0, (G.kf - RGL.FLAT) / st0, G.F, G.K, null, G.pf);
  O.gnd.n = kg / st0; rgGnd(G, VP, 0, kg / st0, G.F, G.K, G.gt, G.pg);
  if (G.k > kg) { gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); O.lt.first = kg / st0; O.lt.n = (G.k - kg) / st0; rgGnd(G, VP, O.lt.first, O.lt.n, G.Z0, G.Z0, null, G.pf); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
  // ---- sprites, far to near, against the ground's depth (a hill top or a wall hides what is behind it) ----
  gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.enable(gl.BLEND);
  // RL-BLINK: many phones give WebGL a 16-bit depth buffer, where a rival standing 4 units in front of the road behind it (and
  // its shadow 3 units over the road) round to the road's own depth and flicker frame to frame; a few steps of offset toward the
  // camera keep them in front (still far less than a hill top, which hides what is behind it as before)
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -8);
  const tn = G.T, sp = T.spAt, prA = T.pr, pp = G.pp;
  // GFX-RALLY: the skid marks first (they lie on the road, under everything), then the puffs sorted into the rows they are in
  const now = R.t || 0, sk = cell.skid;
  for (let j = 0; j < RL_NS; j++) {
    const age = now - F.st[j];
    if (age > 7 || F.s1[j] < camD + 150) continue;
    if (!rgAt(G, F.s0[j], F.sx0[j], 0, camD, frac, D)) continue;
    const ax = pp[0], ay = pp[1] + 2, az = pp[2];
    if (!rgAt(G, F.s1[j], F.sx1[j], 0, camD, frac, D)) continue;
    rgFQ(G, ax, ay, az, pp[0], pp[1] + 2, pp[2], .035 * RW, sk, G.ink, .34 * (1 - age / 7) * rgHaze(G, az));
  }
  const ph = G.ph0, pn = G.pnx;
  ph.fill(0);
  for (let j = 0; j < RL_NP; j++) {
    if (F.life[j] <= 0) continue;
    const n = rgRowOf(F.d[j], camD, frac);
    if (n < 1 || n >= D) continue;
    pn[j] = ph[n]; ph[n] = j + 1;
  }
  // the cars by row, as the 2D look sorts them (the ghost too): cr row, cd distance; the player is index 7
  const cars = st.cars, nc = cars.length, cr = G.cr, cdv = G.cd;
  for (let j = 0; j < 8; j++) cr[j] = -1;
  for (let j = 0; j < nc; j++) { cr[j] = rgRowOf(cars[j].d, camD, frac); cdv[j] = cars[j].d; }
  let gh = null;
  if (st.gh && P.lap <= st.laps) {
    const g = rlGhostAt(st.gh, st.rt - P.lap0);
    if (g) { gh = R.ghost || (R.ghost = { ghost: 1 }); gh.d = RL_START * RL_SEG + (P.lap - 1) * T.L + g.d; gh.x = g.x; cr[6] = rgRowOf(gh.d, camD, frac); cdv[6] = gh.d; }
  }
  cr[7] = rgRowOf(P.d, camD, frac); cdv[7] = P.d;
  let meOK = false, tex = G.at;
  for (let n = D - 1; n >= 1; n--) {
    if (ys[n] < 0 && ys[n + 1] < 0) continue;
    const i = ei[n], X0 = ex[n], Y0 = ey[n], Z = ez[n] - 2;
    if (Z < RGL.near) continue;
    const hzA = rgHaze(G, Z), dim = T.fl[i] & 1 ? .62 : 1, tr = tn[0] * dim, tg = tn[1] * dim, tb = tn[2] * dim;
    const pr = prA[i];
    if (pr) for (let j = 0; j < pr.length; j += 2) {
      const k = 'pr-' + pr[j], u = cell[k];
      if (!u) continue;
      const xr = pr[j + 1], wr = G.wr[k], sd = xr < 0 ? -1 : 1, d = Math.abs(xr) - T.rw[i] - .14, hy = d > 0 ? rgTh(G, i, sd, d) : 0, px = X0 + RW * xr;
      // GFX-RALLY: every roadside thing nearby stands on a soft contact shadow, thrown a little away from the sun
      if (wr >= .75 && Z < 10000) rgFlat(G, px + mood.L[0] * -.35 * RW * wr, Y0 + hy + 3, Z + 60, wr * RW * 1.3, wr * RW * .62, cell.shadow, (wr >= .75 ? .34 : .26) * hzA);
      rgBB(G, px, Y0 + hy, Z, wr * RW, u[4], 0, u, tr, tg, tb, hzA);
    }
    if (st.quiz && i == T.gate) {
      rgFlush(G, VP, tex);
      const P2 = RL_PROPS.gate, gt = rgGate(G, R);
      rgBB(G, X0, Y0, Z, P2.wr * RW, P2.vb[1] / P2.vb[0], 0, RGL_FULL, tr, tg, tb, hzA);
      rgFlush(G, VP, gt);
    }
    const zl = Math.floor(((base + n) * RL_SEG + RL_SEG / 2) / T.L) + 1, spi = sp[i];
    if (spi) for (const k of spi) {
      if (st.taken[k] == zl) continue;
      const b = 1 + .12 * Math.sin(t * 6 + k), u = cell['pr-sparkle'];
      rgBB(G, X0 + RW * T.sp[k][1], Y0 + .06 * RW * AK, Z, G.wr['pr-sparkle'] * RW * b, u[4], 0, u, tr, tg, tb, hzA);
    }
    const pk = T.pkAt[i];
    if (pk) for (const k of pk) {
      if (st.pkT[k] == zl) continue;
      const p = T.pk[k], key = p.k == 'star' ? 'pr-pstar' : 'pr-bubble', u = cell[key];
      rgFlat(G, X0 + RW * p.x, Y0 + 2, Z + 40, G.wr[key] * RW, G.wr[key] * RW * .5, cell.shadow, .25 * hzA);
      rgBB(G, X0 + RW * p.x, Y0 + (.1 + .03 * Math.sin(t * 4 + k)) * RW * AK, Z, G.wr[key] * RW, u[4], p.k == 'star' && !calm ? Math.sin(t * 3) * .3 : 0, u, tr, tg, tb, hzA);
    }
    const ob = T.obAt[i];
    if (ob) for (const k of ob) {
      const o = T.ob[k], key = 'pr-' + o.k, u = cell[key];
      if (!u) continue;
      if (st.knL[k] == zl) {
        const a = st.rt - st.kn[k];
        if (a < .8) rgBB(G, X0 + RW * (o.x + st.knS[k] * a * 1.8), Y0 + Math.sin(a * 4) * .25 * RW * AK, Z, G.wr[key] * RW, u[4], st.knS[k] * a * 9, u, tr, tg, tb, hzA);
      } else { rgFlat(G, X0 + RW * o.x, Y0 + 2, Z + 40, G.wr[key] * RW * 1.1, G.wr[key] * RW * .45, cell.shadow, .26 * hzA); rgBB(G, X0 + RW * o.x, Y0, Z, G.wr[key] * RW, u[4], 0, u, tr, tg, tb, hzA); }
    }
    const mv = T.mvAt[i];
    if (mv) for (const k of mv) {
      const m = T.mv[k], key = 'pr-' + m.k, u = cell[key], mx = rlMvX(m, st.rt), crit = !!RL_CRIT[m.k];
      if (!u) continue;
      const hop = crit && !calm ? Math.abs(Math.sin(t * 9 + k)) * .05 * RW * AK : 0;
      rgFlat(G, X0 + RW * mx, Y0 + 2, Z + 40, G.wr[key] * RW, G.wr[key] * RW * .45, cell.shadow, .3 * hzA);
      rgBB(G, X0 + RW * mx, Y0 + hop, Z, G.wr[key] * RW, u[4], crit ? 0 : mx * 3.2, u, tr, tg, tb, hzA);
    }
    // the cars in this row, farthest first
    for (;;) {
      let j = -1;
      for (let q = 0; q < 8; q++) if (cr[q] == n && (j < 0 || cdv[q] > cdv[j])) j = q;
      if (j < 0) break;
      cr[j] = -1;
      const f2 = (cdv[j] - camD) / RL_SEG + frac - n, px = ex[n] + (ex[n + 1] - ex[n]) * f2, py = ey[n] + (ey[n + 1] - ey[n]) * f2, z = ez[n] + (ez[n + 1] - ez[n]) * f2 - 4, hz3 = rgHaze(G, z);
      if (j == 7) {
        // the child's car: its shadow, then (depth test off) the trail and the car where the 2D look draws them, then the rest
        rgFlat(G, px + P.x * RW - mood.L[0] * .04 * RW, py + 3, z + 40, RL_CARW * RW * 1.12, 160, cell.shadow, .32);
        rgFlush(G, VP, tex);
        rgMe(G, R, sh);
        meOK = true;
        continue;
      }
      if (j == 6) {
        if (!gh) continue;
        rgFlush(G, VP, tex);
        rgBB(G, px + RW * gh.x, py, z, RL_CARW * RW, V.me.ar, 0, RGL_FULL, 1, 1, 1, .45 * hz3);
        O.me.tex = GLX.tex(X, 'me', V.me.c); rgFlush(G, VP, O.me.tex);
        continue;
      }
      // a rival: its shadow, then the kart rolling into its turns and bouncing (rlFx), lamps in the dark
      const car = cars[j], key = 'rv-' + car.rv.id, u = cell[key], w = RL_CARW * RW, cx = px + RW * car.x, ang = rlSpinA(car, t, calm);
      rgFlat(G, cx - mood.L[0] * .04 * RW, py + 3, z + 40, RL_CARW * RW * 1.12, 160, cell.shadow, .34 * hz3);
      rgBB(G, cx, py + w * F.rb[j] * AK, z, w, u[4], ang + F.rr[j], u, tr, tg, tb, hz3);
      if (dark && !ang) for (let q = -1; q <= 1; q += 2) rgBB(G, cx + q * w * .25, py + w * u[4] * AK * .35, z - 6, w * .24, 1, 0, cell.glow, 1, 1, 1, .7 * hz3);
      if (car.spin > 0 || car.dizzy > 0) for (let q = 0; q < 3; q++) {
        const a = t * 6 + q * 2.1, us = cell['pr-pstar'];
        rgBB(G, cx + Math.cos(a) * w * .32, py + w * u[4] * AK * 1.05 - Math.sin(a) * w * .06 * AK, z - 8, w * .2, us[4], 0, us, 1, 1, 1, hz3);
      }
    }
    // the puffs in this row: they grow and fade as they drift up and out
    for (let q = ph[n]; q; q = pn[q - 1]) {
      const j = q - 1, L = F.life[j] / F.max[j], sz = F.sz[j] * (1 + (1 - L) * 1.6), c = G.pc[F.k[j]];
      if (!rgAt(G, F.d[j], F.x[j], F.h[j], camD, frac, D) || pp[2] < 450) continue; // (gone before it fills the view)
      rgBB(G, pp[0], pp[1] - sz * AK * .5, pp[2], sz, 1, 0, cell.puff, c[0] * tn[0], c[1] * tn[1], c[2] * tn[2], Math.min(1, L * 1.6) * (F.k[j] ? .55 : .45) * rgHaze(G, pp[2]) * rgRamp(pp[2], 450, 750));
    }
  }
  if (!meOK) { rgFlush(G, VP, tex); rgMe(G, R, sh); }
  rgFlush(G, VP, tex);
  // GFX-RALLY: the wind and the speed lines over everything (screen pixels)
  gl.disable(gl.DEPTH_TEST);
  rlSpeedFx(R, G.line);
  rgFlush(G, G.SCR, G.at);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.disable(gl.BLEND); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
  G.frames++;
  return true;
}
// the child's car where the 2D look draws it (screen pixels, rlMePose: its place, lean, springs and spin), over the world; the trail
// under it; GFX-RALLY: its wheels, the driver (rlDriverPic, the hook for a later rig), the body, then the boost flames
function rgMe(G, R, sh) {
  const X = G.R, gl = X.gl, V = R.v, s = V.me, t = R.t || 0, calm = R.calm, F = R.fx, m = rlMePose(R), w = m.w, h = m.h;
  const x = m.x + sh + F.shx, y0 = m.y + sh * .3 + F.shy, y = y0 + m.by, ang = m.ab;
  gl.disable(gl.DEPTH_TEST);
  if (V.trail && G.trc && G.trc.length) { rlTrail(R, x, y0, w, h, G.put); rgFlush(G, G.SCR, G.at); }
  // (the wheels and the driver are drawn as only the part of their box they fill: fewer pixels for a cheap tablet)
  // HERO-RALLY: the three layers stand in one small texture (rgMeTex: wheels, helmet, body), so they are one draw, not three
  const dp = rlDriverPic(R, RL_POSE), pet = dp && dp.it ? dp : null;
  // (with the pet, the wheels and the body stand in the pet's texture too: the whole car is one draw)
  const A = pet ? rgPetTex(G, pet) : null, aw = A && rgPetUV(G, A, pet, V.meW.c), ab = aw && rgPetUV(G, A, pet, s.c), one = !!ab;
  const M = one ? G.mt1 || (G.mt1 = { u: [0, 0, 0, 0], bd: [0, 0, 0, 0] }) : rgMeTex(G, R, pet ? null : dp), U = M.u, mt = one ? A.t : M.t;
  if (one) { M.kx = aw[2] - aw[0]; M.ky = aw[3] - aw[1]; M.ub = ab; }
  const bw = rlBox(V.meW), c0 = Math.cos(m.a0), s0 = Math.sin(m.a0), wx = ((bw[0] + bw[2]) / 2 - .5) * w, wy = ((bw[1] + bw[3]) / 2 - .5) * h;
  U[0] = bw[0] * M.kx; U[1] = bw[1] * M.ky; U[2] = bw[2] * M.kx; U[3] = bw[3] * M.ky;
  if (one) { U[0] += aw[0]; U[2] += aw[0]; U[1] += aw[1]; U[3] += aw[1]; }
  rgSQ(G, x + wx * c0 - wy * s0, y0 - h / 2 + wx * s0 + wy * c0, (bw[2] - bw[0]) * w, (bw[3] - bw[1]) * h, m.a0, U, 1);
  if (dp && (dp.c || pet)) {
    // round the neck: the neck turns with the body, the driver turns a little more round it
    const nk = h * RL_NECK, cb = y - h / 2, nx = x - nk * Math.sin(ang), ny = cb + nk * Math.cos(ang), a2 = ang + RL_POSE.lean;
    const bx = dp.box, bd = bx ? M.bd : rlBox(dp), c2 = Math.cos(a2), s2 = Math.sin(a2), U2 = M.u2;
    if (bx) { bd[0] = bx[0] + .5; bd[1] = bx[1] + .5; bd[2] = bx[2] + .5; bd[3] = bx[3] + .5; }
    const dx2 = ((bd[0] + bd[2]) / 2 - .5) * w, dy2 = ((bd[1] + bd[3]) / 2 - .5) * h, dcx = nx + nk * s2, dcy = ny - nk * c2;
    if (pet) {} else if (bx) { U2[0] = 0; U2[1] = M.dy; U2[2] = M.dw / M.W; U2[3] = M.dy + M.dh / M.H; }
    else { U2[0] = bd[0] * M.dw / M.W; U2[1] = M.dy + bd[1] * M.dh / M.H; U2[2] = bd[2] * M.dw / M.W; U2[3] = M.dy + bd[3] * M.dh / M.H; }
    const qx = dcx + dx2 * c2 - dy2 * s2, qy = dcy + dx2 * s2 + dy2 * c2, qw = (bd[2] - bd[0]) * w, qh = (bd[3] - bd[1]) * h;
    if (pet) {
      // HERO-RALLY: the pet's parts straight from their own texture (rgPetTex), between the wheels and the body
      if (!one) rgFlush(G, G.SCR, mt);
      const kx = qw / pet.w, ky = qh / pet.h, Q = G.pq || (G.pq = [0, 0, 0, 0, 0, 0, 0, 0]);
      for (let i = 0; i < pet.n; i++) {
        const e = pet.it[i], uv = rgPetUV(G, A, pet, e.c), mm = e.m;
        if (!uv) continue;
        for (let k = 0; k < 4; k++) {
          const px = e.x + (k & 1 ? e.w : 0), py = e.y + (k & 2 ? e.h : 0);
          const lx = (mm[0] * px + mm[2] * py + mm[4]) * kx - qw / 2, ly = (mm[1] * px + mm[3] * py + mm[5]) * ky - qh / 2;
          Q[k * 2] = qx + lx * c2 - ly * s2; Q[k * 2 + 1] = qy + lx * s2 + ly * c2;
        }
        rgCQ(G, Q, uv, 1);
      }
      if (!one) rgFlush(G, G.SCR, A.t);
    } else rgSQ(G, qx, qy, qw, qh, a2, U2, 1);
  }
  rgSQ(G, x, y - h / 2, w, h, ang, M.ub, 1);
  G.O.me.tex = mt;
  rgFlush(G, G.SCR, mt);
  if (!calm) rlPuffs(R, x, y0, w, h, G.pput);
  if (m.fl > 0 && G.cell.flame) {
    const pp = m.pipes, c = Math.cos(ang), sn = Math.sin(ang), cy = y - h / 2;
    for (let j = 0; j < pp.length; j += 2) {
      const fk = calm ? .9 : .8 + .35 * Math.abs(Math.sin(t * 37 + j * 2)), fw = w * .17 * fk * (.6 + .4 * m.fl), fh = fw * 1.5, ox = w * pp[j], oy = h * pp[j + 1] + fh * .38;
      rgSQ(G, x + ox * c - oy * sn, cy + ox * sn + oy * c, fw, fh, ang, G.cell.flame, .65 + .35 * m.fl);
    }
  }
  rgFlush(G, G.SCR, G.at);
  gl.enable(gl.DEPTH_TEST);
}
// a sprite by its four corners (q: left top, right top, left bottom, right bottom, in screen pixels)
function rgCQ(G, q, u, al) {
  const B = G.B;
  if (B.n >= B.max) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], j = (cn & 3) * 2;
    f[k++] = q[j]; f[k++] = q[j + 1]; f[k++] = 0;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
// HERO-RALLY: the pet's part sprites in one texture. Each sprite is loaded once, the first time it is drawn (a new face later, a
// few small ones); only the turned head (the pet's own little canvas, hc) is loaded again when it changes
function rgPetTex(G, D) {
  const gl = G.R.gl;
  let A = G.pa;
  if (!A) A = G.pa = { t: gl.createTexture(), D: null, m: new Map(), x: 0, y: 0, rh: 0, W: 1024, H: 1024 };
  if (A.D !== D) {
    A.D = D; A.m.clear(); A.x = A.y = A.rh = 0;
    A.H = D.rig.L && D.q * 200 > 230 ? 2048 : 1024;
    gl.bindTexture(gl.TEXTURE_2D, A.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, A.W, A.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  return A;
}
function rgPetUV(G, A, D, c) {
  let u = A.m.get(c);
  if (u && (c !== D.hc || u.n == D.hcN)) return u;
  const gl = G.R.gl, cw = c.width, ch = c.height;
  if (!u) {
    if (!cw || !ch || cw + 4 > A.W) return null;
    if (A.x + cw + 2 > A.W) { A.x = 0; A.y += A.rh + 2; A.rh = 0; }
    if (A.y + ch + 2 > A.H) return null;
    u = [(A.x + 1) / A.W, (A.y + 1) / A.H, (A.x + 1 + cw) / A.W, (A.y + 1 + ch) / A.H];
    u.x = A.x + 1; u.y = A.y + 1;
    A.x += cw + 2; A.rh = Math.max(A.rh, ch);
    A.m.set(c, u);
  }
  u.n = D.hcN;
  gl.bindTexture(gl.TEXTURE_2D, A.t);
  try { gl.texSubImage2D(gl.TEXTURE_2D, 0, u.x, u.y, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
  return u;
}
// HERO-RALLY: the far and the near painted layer and the sun, one under the other in one texture (made once a screen size); each
// keeps a clear row round it, and its sides repeat its own edge (the layers tile across the screen)
function rgBackTex(G, V) {
  let B = G.bt;
  if (B && B.f === V.far.c && B.n === V.near.c && B.s === V.sun.c) return B;
  const gl = G.R.gl, f = V.far.c, n = V.near.c, sn = V.sun.c, c = document.createElement('canvas'), P = 2;
  c.width = Math.max(f.width, n.width, sn.width) + P * 2;
  c.height = f.height + n.height + sn.height + P * 4;
  const g = c.getContext('2d'), W = c.width, H = c.height, put = (im, y) => {
    g.drawImage(im, P, y);
    g.drawImage(im, 0, 0, 1, im.height, P - 1, y, 1, im.height); g.drawImage(im, im.width - 1, 0, 1, im.height, P + im.width, y, 1, im.height);
    return [P / W, y / H, (P + im.width) / W, (y + im.height) / H];
  };
  if (!B) {
    B = G.bt = { t: gl.createTexture() };
    gl.bindTexture(gl.TEXTURE_2D, B.t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  B.far = put(f, P); B.near = put(n, f.height + P * 2); B.sun = put(sn, f.height + n.height + P * 3);
  gl.bindTexture(gl.TEXTURE_2D, B.t);
  try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
  B.f = f; B.n = n; B.s = sn;
  return B;
}
// HERO-RALLY: the child's car in one texture: the wheels and the body side by side, the driver's picture (the helmet, or the pet's
// canvas, which changes about 30 times a second) under them. Made again when a picture or its size changes; else only the driver's
// part is loaded when it is dirty
function rgMeTex(G, R, dp) {
  const gl = G.R.gl, V = R.v, a = V.meW.c, b = V.me.c, d = dp && dp.c ? dp.c : null;
  let M = G.mt;
  if (!M) {
    M = G.mt = { c: document.createElement('canvas'), t: gl.createTexture(), a: null, b: null, d: null, u: [0, 0, 0, 0], u2: [0, 0, 0, 0], ub: [0, 0, 0, 0], bd: [0, 0, 0, 0] };
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  const dw = d ? d.width : 0, dh = d ? d.height : 0;
  if (M.a !== a || M.b !== b || M.d !== d || M.dw != dw || M.dh != dh) {
    const c = M.c, cw = b.width, ch = b.height;
    c.width = Math.max(cw * 2 + 4, dw);
    c.height = ch + 4 + dh;
    const g = c.getContext('2d');
    g.drawImage(a, 0, 0);
    g.drawImage(b, cw + 4, 0);
    if (d) g.drawImage(d, 0, ch + 4);
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
    M.a = a; M.b = b; M.d = d; M.dw = dw; M.dh = dh; M.W = c.width; M.H = c.height; M.oy = ch + 4;
    M.kx = cw / M.W; M.ky = ch / M.H; M.dy = M.oy / M.H;
    M.ub[0] = (cw + 4) / M.W; M.ub[1] = 0; M.ub[2] = (cw * 2 + 4) / M.W; M.ub[3] = ch / M.H;
    if (dp) dp.dirty = false;
  } else if (d && dp.dirty) {
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    try { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, M.oy, gl.RGBA, gl.UNSIGNED_BYTE, d); } catch (e) {}
    dp.dirty = false;
  }
  return M;
}
// in the 3D look the 2D canvas carries only what is drawn over the car: its shield, dizzy stars, drift sparks, and the rain or snow.
// GFX-RALLY: only while there is any of that; an empty canvas left alone costs nothing to show (cleared once when it empties)
function rlGlTop(R) {
  const c = R.ctx, V = R.v, t = R.t || 0, F = R.fx, P = R.st.P;
  const need = P.shield > 0 || P.spin > 0 || P.dizzy > 0 || P.drifting || !!R.st.W.fall;
  if (!need && !R.ovl) return;
  c.clearRect(0, 0, V.W, V.H);
  R.ovl = need;
  if (!need) return;
  const sh = !R.calm && R.shake > 0 ? Math.sin(t * 70) * R.shake * 20 * V.k : 0;
  c.save();
  if (sh || F.shx || F.shy) c.translate(Math.round(sh + F.shx), Math.round(sh * .3 + F.shy));
  rlDrawMe(R, true);
  rlFall(R);
  c.restore();
}
