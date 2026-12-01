/* ---------- 4x4 Hill Climb in 2.5D (GL-01): the WebGL look, on the GLX layer (60-gl.js) ----------
   Only the drawing changes: hcNew / hcStep, the controls, stages, stars and saves are the same code as the 2D look. hcStart puts a
   WebGL canvas (#hcgl) under the 2D canvas (#hcv); each frame hcDraw moves the camera as before, then hcGlFrame draws the world
   in 3D and the 2D canvas, cleared, carries only the small things on top (flags, bolts, fuel, stars, dust, rain, the night, the
   speedometer, the patch names). The 2D look (62-hill.js) stays and is used when WebGL is missing or fails or is drawn by the CPU
   (no GPU: HGL.soft), when the context is lost, when a grown-up turns the 3D look off (Grown-ups, Tablet speed: S.hcGl = false), and for the rest of the visit when the
   frame rate stays low even at the lowest pixel scale (hcGlDrop).
   The scene (world units = the simulation's pixels; x along the road, y up, z toward the viewer):
   - The camera (GLX.side) sits HGL.E above and HGL.EX ahead of the 2D camera, HGL.D back. The plane z = 0, where the car and every
     pick-up live, lands on the screen exactly where the 2D look draws it, so the 2D layer on top lines up.
   - The ground in chunks of HGL.CW: the road's top from z = ZF (front) to -ZB (back), lit by its slope; a grass edge and the earth
     on the front face (z = ZF, the world's dirt texture, darker further down); a verge behind the road to -ZV with the world's
     roadside things (trees, cacti, pines ...) standing on it in two rows; water or lava in gaps, fords and under bridges; bridges
     as plank boxes on posts; rocks as lit slabs. One mesh per chunk and kind, made once.
   - Behind (HERO-HILL): the 2D look's own backdrop, HART's strips (62c-hill-art.js), as three textures on screen quads at the far
     end of the depth range: the sky with the two far ranges, the sun and the clouds over it, the hills, the near hills, each
     moving at its own parallax; the depth test skips what the ground hides. In front: the foreground strip, another texture.
   - The car: its 2D body art (the paint, toppers and the child's pet) as a stack of slices through the body's depth, darker
     inside, so it has sides; four wheels as lit cylinders with the rim art on their caps; crates as lit boxes; a soft shadow.
   Draw calls stay low (about 25), nothing is allocated per frame (one sprite batch refilled; matrices reused). Colours are the
   --ill-* and --sc-* tokens (hcC). */
// soft: also draw in 3D when WebGL is drawn by the CPU (GLX R.soft: no GPU). Off: there the 2D look is faster. tools/smoke.js and
// the screenshots turn it on, because headless Chrome draws WebGL with SwiftShader.
const HGL = { D: 700, E: 250, EX: 80, ZF: 60, ZB: 60, ZV: 360, CW: 640, near: 40, far: 40000, LAY: 60, soft: false };
let HC_GLOFF = false; // set for the rest of the visit when the 3D look was too slow (hcGlDrop)
// the 3D look is wanted: not turned off by a grown-up, not dropped for speed this visit
const hcGlWant = () => S.hcGl !== false && !HC_GLOFF;
// make the renderer on canvas cv for drive H; null when WebGL is missing or fails (the drive then draws in 2D)
function hcGlStart(H, cv) {
  if (!hcGlWant()) return null;
  const R = GLX.init(cv);
  if (!R) return null;
  if (R.soft && !HGL.soft) { GLX.end(R); H.glWhy = 'software'; return null; }
  const G = { R, cv, ch: new Map(), lays: null, W: 0, Hh: 0, col: {}, B: GLX.batch(R, 64), VP: null, mvp: new Float32Array(16), M: new Float32Array(16), mm: new Array(16).fill(0),
    tmp: new Array(16).fill(0), y0: null, slow: 0, off: false, frames: 0, q: 1, fq: 0, ps: 0, pf: 0,
    VP: new Array(16).fill(0), VP32: new Float32Array(16), SCR: new Float32Array(16), SCR2: new Float32Array(16) };
  // the draw options, made once and reused every frame (M is the model matrix hgMVP keeps)
  G.O = { dirt: { tex: null }, lit: { M: G.M }, cut: { tex: null, cut: .5 }, sil: { tex: null, cut: .5 }, tyre: { M: G.M, A: .5 }, crates: { M: G.M, n: 0 }, sh: { tex: null, T: [1, 1, 1, 1] },
    far: [.62, .62, .62, 1], tn: [1, 1, 1, 1], cloud: [1, 1, 1, .9] };
  return G;
}
// the 3D look stops for this drive (and for the rest of the visit when it was too slow); the 2D look takes over at once
function hcGlDrop(H, why) {
  const G = H.gl;
  if (!G) return;
  G.off = true;
  if (why == 'slow') HC_GLOFF = true;
  try { G.cv.style.display = 'none'; } catch (e) {}
  H.glWhy = why;
}
// frames running long: the 3D canvas first draws fewer pixels (.8, .64, then .5 of them a side, stretched to the screen), before
// the drive's own pixel steps (hcStart) and, last, the 2D look (hcGlDrop). True when it stepped (the drive's counters start again).
function hcGlPace(H, dt) {
  const G = H.gl;
  if (!G || G.off) return false;
  if (dt > .026) G.ps++; else if (dt > 0) G.pf++;
  if (G.ps + G.pf < 20) return false;
  const slow = G.ps > 10;
  G.ps = G.pf = 0;
  if (slow && G.q > .51) { G.q = G.q > .9 ? .8 : G.q > .7 ? .64 : .5; return true; }
  return false;
}
const hgC = (G, role) => G.col[role] || (G.col[role] = GLX.rgb(hcC(role)));
// a colour role in the drive's light (HART's scene: the weather tints everything), as [r, g, b] in 0..1
const hgT = (G, role) => G.col['t' + role] || (G.col['t' + role] = G.A.tone(role).map(v => v / 255));
// mvp = VP x (translate (x, y, z), turn a about z); M keeps the model matrix (for the lit program's normals)
function hgMVP(G, x, y, z, a) { GLX.model(G.mm, x, y, z, a || 0); for (let i = 0; i < 16; i++) G.M[i] = G.mm[i]; GLX.mul(G.tmp, G.VP, G.mm); G.mvp.set(G.tmp); return G.mvp; }
// the roadside things of the world as a texture: HART's 8 cells (4 big things, 4 small)
function hgPropTex(G, H) { return G.props !== undefined ? G.props : (G.props = HART.props(H.wi, H.wx)); }
// a ground chunk (HGL.CW units from x0 = k CW): road, front face, verge, water, bridges, rocks, roadside things
function hgChunk(G, H, k) {
  let ch = G.ch.get(k);
  if (ch) return ch;
  const R = G.R, C = H.C, Wd = HCW[H.wi], x0 = k * HGL.CW, x1 = x0 + HGL.CW, ZF = HGL.ZF, ZB = HGL.ZB, ZV = HGL.ZV, L = GLX.SUN;
  const gH = w0 => { const i = hcIx(C, w0); if (C.fl[i] & 4) { const b = C.bridges.find(q => w0 >= q.x0 && w0 <= q.x1); if (b) { const u = Math.min(1, (w0 - b.x0) / 40, (b.x1 - w0) / 40); return b.y - 90 * Math.max(0, u); } } return hcH(C, w0); };
  const top = hgT(G, Wd.top), top2 = hgT(G, Wd.top2), dirt = hgT(G, Wd.dirt), sky = G.hz, wh = hgC(G, 'w'), hsh = v => { const q = Math.sin(v * 127.1) * 43758.5453; return q - Math.floor(q); };
  const g = [], f = [], l = [], nr = [], sp = [], xs = [], ys = [], cs = [], lit = [];
  let lo = 1e9;
  for (let w0 = x0 - 10; w0 <= x1 + 10; w0 += 10) {
    const y = gH(w0), i = hcIx(C, w0), sl = (gH(w0 + 10) - gH(w0 - 10)) / 20, nl = Math.hypot(sl, 1), d = Math.max(0, (-sl * L[0] + L[1]) / nl);
    const so = C.sk[i] && !(C.fl[i] & 1) ? SOFT[HC_SK[C.sk[i]]] : null;
    xs.push(w0 - x0); ys.push(y); lit.push((.7 + .3 * d) / .92);
    cs.push(C.fl[i] & 5 ? GLX.mulc(dirt, 1.05) : so ? hgT(G, so.c) : top);
    lo = Math.min(lo, y);
  }
  const n = xs.length, A1 = c => [c[0], c[1], c[2], 1];
  const bot = lo - 1500;
  for (let i = 0; i < n - 1; i++) {
    const xa = xs[i], xb = xs[i + 1], ya = ys[i], yb = ys[i + 1], ca = GLX.mulc(cs[i], lit[i]), cb = GLX.mulc(cs[i + 1], lit[i + 1]);
    // the road's top, front to back: a light lip, the road, a darker back edge
    const rows = [[ZF, .28, 1], [ZF - 5, 0, 1], [-ZB + 8, 0, .94], [-ZB, 0, .86]];
    for (let r = 0; r < 3; r++) {
      const [z0, w0, k0] = rows[r], [z1, w1, k1] = rows[r + 1];
      GLX.quad(g, 'grad', [xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], A1(GLX.mulc(GLX.mix(ca, wh, w0), k0)), A1(GLX.mulc(GLX.mix(cb, wh, w0), k0)), A1(GLX.mulc(GLX.mix(cb, wh, w1), k1)), A1(GLX.mulc(GLX.mix(ca, wh, w1), k1)));
    }
    // the verge behind the road, fading toward the sky colour at the back
    const va = GLX.mulc(top2, lit[i] * .92), vb = GLX.mulc(top2, lit[i + 1] * .92), vr = [[-ZB, 0], [-ZB - 60, .08], [-ZV, .32]];
    for (let r = 0; r < 2; r++) {
      const [z0, h0] = vr[r], [z1, h1] = vr[r + 1];
      GLX.quad(g, 'grad', [xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], A1(GLX.mix(va, sky, h0)), A1(GLX.mix(vb, sky, h0)), A1(GLX.mix(vb, sky, h1)), A1(GLX.mix(va, sky, h1)));
    }
    // the front face: the road's lit edge, a thick darker lip with drips along its foot, then the earth (textured) in bands that
    // follow the road and darken further down
    const ea = GLX.mulc(cs[i], .9), eb = GLX.mulc(cs[i + 1], .9), ln = GLX.mulc(GLX.mix(top2, [0, 0, 0], .12), .86), gap = C.fl[hcIx(C, xa + x0)] & 5;
    GLX.quad(g, 'grad', [xa, ya - 9, ZF], [xb, yb - 9, ZF], [xb, yb, ZF], [xa, ya, ZF], A1(ea), A1(eb), A1(GLX.mix(eb, wh, .2)), A1(GLX.mix(ea, wh, .2)));
    if (!gap) { GLX.quad(g, 'grad', [xa, ya - 21, ZF], [xb, yb - 21, ZF], [xb, yb - 9, ZF], [xa, ya - 9, ZF], A1(ln));
      const r = 4 + hsh(xa + x0) * 7, l1 = A1(ln); g.push(xa, ya - 20, ZF + .3, ...l1, xb, yb - 20, ZF + .3, ...l1, (xa + xb) / 2, (ya + yb) / 2 - 20 - r, ZF + .3, ...l1); }
    const U = x => (x + x0) / 154, V = y => -y / 154, fr = [[gap ? 9 : 20, .98], [48, .9], [62, 1.06], [82, .84], [118, .7], [156, .78], [320, .56], [700, .46]];
    for (let r = 0; r < fr.length; r++) {
      const ta = ya - fr[r][0], tb = yb - fr[r][0], last = r == fr.length - 1, ba = last ? bot : ya - fr[r + 1][0], bb = last ? bot : yb - fr[r + 1][0], k0 = fr[r][1], k1 = last ? .4 : fr[r + 1][1];
      GLX.quad(f, 'spr', [xa, ba, ZF], [xb, bb, ZF], [xb, tb, ZF], [xa, ta, ZF], [k1, k1, k1, 1], [k1, k1, k1, 1], [k0, k0, k0, 1], [k0, k0, k0, 1], [[U(xa), V(ba)], [U(xb), V(bb)], [U(xb), V(tb)], [U(xa), V(ta)]]);
    }
    // grass blades along the front edge
    if ((Wd.id == 'meadow' || Wd.id == 'jungle') && !(C.fl[hcIx(C, xa + x0)]) && !C.sk[hcIx(C, xa + x0)] && i % 2 == 0) {
      const t2 = A1(top2), bx = xa + 5, by = ya + (yb - ya) * .5;
      g.push(bx - 3, by - 2, ZF + .6, ...t2, bx + 3, by - 2, ZF + .6, ...t2, bx + ((i / 2) % 2 ? 2 : -2), by + 9, ZF + .6, ...t2);
    }
  }
  // water (or lava) in the gaps, fords and under bridges: a top face and a front face down to the ground
  const wcol = hgT(G, Wd.water), wtop = hgT(G, Wd.pit == 'lava' ? 'y' : Wd.pit == 'crater' ? 'e3' : 'c1'), wt = GLX.mix(wcol, wtop, .3);
  const pool = (a, b, lvl) => {
    if (b < x0 - 20 || a > x1 + 20) return;
    const xa = Math.max(a, x0 - 10) - x0, xb = Math.min(b, x1 + 10) - x0;
    if (xb <= xa) return;
    GLX.quad(g, 'grad', [xa, lvl, ZF + .4], [xb, lvl, ZF + .4], [xb, lvl, -ZV], [xa, lvl, -ZV], A1(wt), A1(wt), A1(GLX.mix(wt, sky, .3)), A1(GLX.mix(wt, sky, .3)));
    for (let w0 = Math.ceil((xa + x0) / 10) * 10 - x0 - 10; w0 < xb; w0 += 10) {
      const p = Math.max(xa, w0), q = Math.min(xb, w0 + 10);
      if (q <= p) continue;
      const yp = Math.min(lvl, gH(p + x0)), yq = Math.min(lvl, gH(q + x0));
      if (yp >= lvl && yq >= lvl) continue;
      GLX.quad(g, 'grad', [p, yp, ZF + .5], [q, yq, ZF + .5], [q, lvl, ZF + .5], [p, lvl, ZF + .5], A1(GLX.mulc(wcol, .82)), A1(GLX.mulc(wcol, .82)), A1(wcol), A1(wcol));
      GLX.quad(g, 'grad', [p, lvl - 3, ZF + .6], [q, lvl - 3, ZF + .6], [q, lvl, ZF + .6], [p, lvl, ZF + .6], A1(wtop));
    }
  };
  if (Wd.pit != 'crater') for (const p of C.pits) pool(p.x0 + 4, p.x1 - 4, p.y - p.d * .5);
  for (const b of C.bridges) pool(b.x0 + 20, b.x1 - 20, b.y - 60);
  for (const fd of C.fords) pool(fd.x0, fd.x1, fd.y);
  // bridges: planks on a deck, posts and rails on both sides. The near side's posts and rail go in their own mesh (nr), drawn after
  // the car so the car stays in front of them (FIX3: the near rail at z = ZF - 10 is nearer than the car and drew over its lower body)
  const n2 = hgT(G, 'n2'), nn = hgT(G, 'n'), n3 = hgT(G, 'n3');
  for (const b of C.bridges) {
    if (b.x1 < x0 - 30 || b.x0 > x1 + 30) continue;
    const a = b.x0 - x0, e = b.x1 - x0;
    GLX.box(l, a, b.y - 10, -ZB + 6, e, b.y - 4, ZF - 6, n2);
    for (let w0 = a; w0 < e; w0 += 24) GLX.box(l, w0 + 1, b.y - 4, -ZB + 8, Math.min(e, w0 + 23), b.y, ZF - 8, nn, n2);
    const m = Math.max(1, Math.round((b.x1 - b.x0) / 120));
    for (const z of [ZF - 10, -ZB + 10]) {
      const o = z > 0 ? nr : l;
      for (let j = 0; j <= m; j++) { const w0 = a + (e - a) * j / m; GLX.box(o, w0 - 3, b.y - 40, z - 3, w0 + 3, b.y + 46, z + 3, n3); }
      GLX.box(o, a, b.y + 38, z - 1.5, e, b.y + 42, z + 1.5, n3);
    }
  }
  // rocks: the 2D look's half ellipse as a lit slab
  const rk = hgT(G, Wd.space ? 'e' : Wd.id == 'volcano' ? 'k2' : 'e2'), rk2 = hgT(G, Wd.space ? 'e1' : Wd.id == 'volcano' ? 'e3' : 'e');
  for (const r of C.rocks) {
    if (r.x1 < x0 - 40 || r.x0 > x1 + 40) continue;
    const bx = (r.x0 + r.x1) / 2 - x0, rw = (r.x1 - r.x0) / 2 * 1.05, rh = r.h + 3, pts = [];
    for (let s = 0; s <= 10; s++) { const a = Math.PI * s / 10; pts.push([bx + Math.cos(a) * rw, r.y - 12 + Math.sin(a) * (rh + 12)]); }
    GLX.extrude(l, pts, -ZB + 14, ZF - 14, rk, rk2, rk);
  }
  // roadside things: big ones on the verge in two rows, small ones (bushes, flowers, stones) just behind the road
  const PT = hgPropTex(G, H);
  if (PT) {
    const put = (w0, z, v, s) => {
      const y = gH(w0) - 3, w = PT.cw * s, h = PT.chh * s, x = w0 - x0, tint = GLX.mix([1, 1, 1], sky, Math.min(.4, -z / ZV * .3)), n = PT.n;
      GLX.quad(sp, 'spr', [x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], [tint[0], tint[1], tint[2], 1], 0, 0, 0, [[v / n, 1], [(v + 1) / n, 1], [(v + 1) / n, 0], [v / n, 0]]);
    };
    for (let i = Math.floor(x0 / 170); i < x1 / 170; i++) {
      if ((i * 7) % 3 == 0) continue;
      const w0 = i * 170 + ((i * 41) % 70);
      if (w0 < x0 || w0 >= x1 || (C.fl[hcIx(C, w0)] | C.fl[hcIx(C, w0 - 50)] | C.fl[hcIx(C, w0 + 50)]) & 1) continue;
      put(w0, -ZV + 70 + ((i * 29) % 90), ((i % 4) + 4) % 4, 1.1);
    }
    for (let i = Math.floor((x0 - 120) / 230); i < (x1 + 120) / 230; i++) {
      if ((i * 13) % 5 < 2) continue;
      const w0 = i * 230 + ((i * 57) % 90);
      if (w0 < x0 || w0 >= x1 || w0 < 200 || C.fl[hcIx(C, w0)] || C.fl[hcIx(C, w0 + 60)] || C.fl[hcIx(C, w0 - 60)]) continue;
      put(w0, -ZB - 45, (((i + 3) % 4) + 4) % 4, 1);
    }
    for (let i = Math.floor(x0 / 97); i < x1 / 97; i++) {
      const w0 = i * 97 + hsh(i + .21) * 60;
      if (hsh(i + .22) < .4 || w0 < x0 || w0 >= x1 || w0 < 120 || C.fl[hcIx(C, w0)] || C.sk[hcIx(C, w0)]) continue;
      put(w0, -ZB - 6 - hsh(i + .3) * 22, 4 + Math.floor(hsh(i + .23) * 4), .8 + hsh(i + .24) * .3);
    }
  }
  ch = { k, x0, g: GLX.arr(R, 'grad', g), f: GLX.arr(R, 'spr', f), l: GLX.arr(R, 'lit', l), nr: GLX.arr(R, 'lit', nr), sp: GLX.arr(R, 'spr', sp) };
  G.ch.set(k, ch);
  for (const [kk, c] of G.ch) if (kk < k - 4 || kk > k + 4) { for (const m of [c.g, c.f, c.l, c.nr, c.sp]) GLX.free(R, m); G.ch.delete(kk); }
  return ch;
}
// the car's parts that do not change during a drive: a wheel (a lit cylinder), the crate boxes, the shadow
function hgCar(G, H) {
  if (G.car && G.car.veh === H.veh) return G.car;
  const R = G.R, V = VEH[H.veh] || VEH.jeep, bike = H.veh == 'bike', w = [], c = [], s = [], tyre = hgC(G, 'k2'), tread = GLX.mulc(hgC(G, 'k2'), .8), half = bike ? 4 : 7;
  const pts = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; pts.push([Math.cos(a) * V.R, Math.sin(a) * V.R]); }
  GLX.extrude(w, pts, -half, half, tyre, tread, tyre);
  const cn = hgC(G, 'n'), cn3 = hgC(G, 'n3'), cp = { jeep: [-46, -27], buggy: [-30, -12], monster: [-50, -30], bike: [-26, -20], tractor: [14, -26], bus: [-30, -50] }[H.veh] || [-40, -18];
  for (let i = 0; i < 3; i++) { const ox = cp[0] + (i == 2 ? 9 : i * 18), oy = cp[1] - (i == 2 ? 17 : 0) - 17; GLX.box(c, ox, -(oy + 17), -9, ox + 17, -oy, 9, cn, GLX.mix(cn, cn3, .5)); }
  GLX.quad(s, 'spr', [-58, 0, -36], [58, 0, -36], [58, 0, 36], [-58, 0, 36], [1, 1, 1, 1], 0, 0, 0, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  if (G.car) for (const m of [G.car.w, G.car.c, G.car.s]) GLX.free(R, m);
  return G.car = { veh: H.veh, w: GLX.arr(R, 'lit', w), c: GLX.arr(R, 'lit', c), s: GLX.arr(R, 'spr', s), half, body: bike ? 5 : 15, wz: bike ? 0 : 26 };
}
// the box round the drawn pixels of a sprite canvas [x0, y0, x1, y1] (the slices of the car cover only its art: a cheap GPU
// pays for every pixel a quad touches, drawn or not)
function hgCrop(c) {
  if (c._crop) return c._crop;
  let b = [0, 0, c.width, c.height];
  try {
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, w = c.width, h = c.height;
    let x0 = w, y0 = h, x1 = 0, y1 = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 >= x0 && y1 >= y0) b = [Math.max(0, x0 - 1), Math.max(0, y0 - 1), Math.min(w, x1 + 2), Math.min(h, y1 + 2)];
  } catch (e) {}
  return c._crop = b;
}
// a soft round shadow (darkest in the middle)
function hgShadow(G) {
  if (G.shc) return G.shc;
  const c = hcCan(64, 64), x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 31);
  g.addColorStop(0, hcA('k', .9)); g.addColorStop(.6, hcA('k', .5)); g.addColorStop(1, hcA('k', 0));
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  return G.shc = c;
}
// one frame of the 3D look; false when it cannot draw (the 2D look draws this frame instead). A failure drops to the 2D look for
// the drive and is kept in the app log (Grown-ups), never shown to the child.
function hcGlFrame(H, W, Hh, dpr, sh) {
  try { return hgFrame(H, W, Hh, dpr, sh); } catch (e) { hcGlDrop(H, 'error'); logErr('Hill Climb 3D look: ' + (e && e.message)); return false; }
}
function hgFrame(H, W, Hh, dpr, sh) {
  const G = H.gl;
  if (!G || G.off) return false;
  const R = G.R, gl = R.gl;
  if (R.lost || gl.isContextLost()) { hcGlDrop(H, 'lost'); return false; }
  const Wd = HCW[H.wi], R2 = hcRC(H, W, Hh, dpr), sc = R2.sc, zs = sc * (H.zm || 1), D = HGL.D, T = H.calm ? 0 : H.t;
  if (G.W !== W || G.Hh !== Hh || !G.A) {
    // a new screen size: the strips and sprites are made again by the 2D cache (hcRC); the chunks are in world units and stay
    G.W = W; G.Hh = Hh; G.sc = sc; G.base = R2.base; G.A = R2.A; G.hz = R2.A.hz.map(v => v / 255); G.dpr = dpr;
    G.fq = 0; G.maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 2048;
    G.SCR.set(GLX.screen(W, Hh, .99995)); G.SCR2.set(GLX.screen(W, Hh, .9999));
  }
  if (G.fq !== G.q) { GLX.fit(G.cv, { dpr: 1.5, px: 1e6, q: G.q }); G.fq = G.q; }
  const cv = G.cv;
  gl.viewport(0, 0, cv.width, cv.height);
  const cx = (H.w1.x + H.w2.x) / 2, cy = (H.w1.y + H.w2.y) / 2, ang = hcAng(H), ex = H.camX + HGL.EX, ey = H.camY + HGL.E;
  // HERO-HILL: the camera's step back at speed (H.zm, hcDraw) is the side view's scale about the camera's point
  const px = W * .38 + HGL.EX * zs + sh, py = Hh * R2.base - HGL.E * zs + sh;
  GLX.side(W, Hh, zs, D, 0, 0, px, py, HGL.near, HGL.far, G.VP); G.VP32.set(G.VP);
  const B = G.B, O = G.O;
  R.draws = 0;
  const sk = G.hz;
  gl.clearColor(sk[0], sk[1], sk[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  // ---- the ground (depth on) ----
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
  const s0 = D / (D + HGL.ZV), xa = ex - px / (zs * s0) - 20, xb = ex + (W - px) / (zs * s0) + 20, dirt = GLX.tex(R, 'dirt' + H.wi, texFor(H.wi), true);
  const PT = hgPropTex(G, H), ptex = PT && GLX.tex(R, 'props', PT.c), ka = Math.floor(xa / HGL.CW), kb = Math.floor(xb / HGL.CW);
  let near = false; // a bridge's near rail in view (drawn after the car)
  for (let k = ka; k <= kb; k++) {
    const ch = hgChunk(G, H, k), mvp = hgMVP(G, ch.x0 - ex, -ey, 0);
    if (ch.nr) near = true;
    GLX.draw(R, ch.g, mvp);
    O.dirt.tex = dirt; GLX.draw(R, ch.f, mvp, O.dirt);
    if (ch.l) GLX.draw(R, ch.l, mvp, O.lit);
    if (ch.sp) { gl.enable(gl.BLEND); O.cut.tex = ptex; GLX.draw(R, ch.sp, mvp, O.cut); gl.disable(gl.BLEND); }
  }
  // ---- the car (it blinks while it starts again) ----
  if (H.crashT <= 0 || Math.floor(H.crashT * 8) % 2) {
    const K = hgCar(G, H), V = VEH[H.veh] || VEH.jeep, lift = H.R + 6, bx = cx - Math.sin(ang) * lift, by = cy + Math.cos(ang) * lift, gy = hcH(H.C, cx);
    // the body leans on its springs (H.pit: it squats on the gas, dips on the brake); the wheels hang lower in the air (H.sus)
    const ab = ang - (H.pit || 0), su = H.sus || [0, 0];
    // the shadow on the road
    gl.enable(gl.BLEND); gl.depthMask(false);
    const dist = Math.max(0, (cy - gy) * sc), al = Math.max(.1, .6 - dist / 400);
    O.sh.tex = GLX.tex(R, 'shadow', hgShadow(G)); O.sh.T[3] = al;
    GLX.draw(R, K.s, hgMVP(G, cx - ex, gy + 2 - ey, 0, hcSlope(H.C, cx)), O.sh);
    gl.depthMask(true); gl.disable(gl.BLEND);
    const wh = hcSpr(R2, 'wh' + H.veh + H.paint + (H.rim || ''), V.R * sc * 2 + 12 * sc, V.R * sc * 2 + 12 * sc, (y, w, h) => wheel(y, w / 2, h / 2, 0, sc, 0, 0, 0, H.paint, V.R, H.rim)), wtex = GLX.tex(R, 'wheel', wh), ws = wh.width / sc;
    const c0 = Math.cos(ang), s0b = Math.sin(ang), wy0 = V.R + 6;
    // the wheels on one side (z): lit cylinders, then the rim art on their caps (darker on the far side)
    const wheelsAt = z => {
      gl.disable(gl.BLEND);
      for (let j = 0; j < 2; j++) { const ox = j ? V.L / 2 : -V.L / 2, rot = j ? H.w2.rot : H.w1.rot, wyo = wy0 + su[j]; GLX.draw(R, K.w, hgMVP(G, bx + ox * c0 + wyo * s0b - ex, by + ox * s0b - wyo * c0 - ey, z, -rot), O.tyre); }
      gl.enable(gl.BLEND);
      const t = z < 0 ? O.far : GLX.ONE;
      for (let j = 0; j < 2; j++) { const ox = j ? V.L / 2 : -V.L / 2, rot = j ? H.w2.rot : H.w1.rot, wyo = wy0 + su[j]; GLX.bq(B, bx + ox * c0 + wyo * s0b - ex, by + ox * s0b - wyo * c0 - ey, z + K.half + .3, ws, ws, -rot, 0, 0, 1, 1, t); }
      GLX.bflush(R, B, G.VP32, wtex, O.cut);
    };
    if (K.wz) wheelsAt(-K.wz);
    // the body: slices of its art through its depth, back (darker) to front, in the car's frame
    const body = hcBody(R2, H), cr = hgCrop(body), btex = GLX.tex(R, 'body', body), W0 = body.width, H0 = body.height;
    // GFX-1: the landing squash (H.sq, 62-hill.js): a little wider and flatter for a moment, its foot kept on the axles
    const q = H.sq || 0, bw0 = (cr[2] - cr[0]) / sc, bh0 = (cr[3] - cr[1]) / sc, bw = bw0 * (1 + .08 * q), bh = bh0 * (1 - .15 * q);
    const bxc = ((cr[0] + cr[2]) / 2 - body.ox) / sc, byc = (body.oy - (cr[1] + cr[3]) / 2) / sc + H.bob - (bh0 - bh) / 2;
    gl.enable(gl.BLEND); gl.depthMask(false);
    const NS = H.veh == 'bike' ? 3 : 7, tn = O.tn;
    for (let i = 0; i < NS; i++) { const u = i / (NS - 1), z = -K.body + 2 * K.body * u; tn[0] = tn[1] = tn[2] = i == NS - 1 ? 1 : .5 + .25 * u; GLX.bq(B, bxc, byc, z, bw, bh, 0, cr[0] / W0, cr[1] / H0, cr[2] / W0, cr[3] / H0, tn); }
    GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), btex);
    // GFX-PET: the driver (the pet rig, drawn into a small canvas of its box each frame, as the 2D look draws it) in front of the
    // slices, then the body's front layer (doors, window frames, lights) over it
    if (body.front) {
      if (H.rig && H.rig.ready) {
        const sb = hcSeatBox(body.seat), dc = G.dc || (G.dc = hcCan(8, 8)), w = Math.ceil((sb[2] - sb[0]) * sc), h = Math.ceil((sb[3] - sb[1]) * sc);
        // drawn and uploaded every other frame (30 a second is plenty for a face this size; a texture upload is the costly part)
        const fresh = dc.width != w || dc.height != h;
        if (fresh || (G.dcN = (G.dcN || 0) + 1) % 2) {
          if (fresh) { dc.width = w; dc.height = h; } else dc.getContext('2d').clearRect(0, 0, w, h);
          const dx = dc.getContext('2d');
          dx.save(); dx.translate(-sb[0] * sc, -sb[1] * sc); hcDriverDraw(dx, body, H.rig, sc); dx.restore();
          dc._dirty = true;
        }
        GLX.bq(B, (sb[0] + sb[2]) / 2 * (1 + .08 * q), -(sb[1] + sb[3]) / 2 * (1 - .15 * q) + H.bob - (bh0 - bh) / 2, K.body + .4, w / sc, h / sc, 0, 0, 0, 1, 1, GLX.ONE);
        GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), GLX.tex(R, 'driver', dc));
      }
      const F = body.front;
      GLX.bq(B, (F.width / 2 - F.ox) / sc * (1 + .08 * q), (F.oy - F.height / 2) / sc * (1 - .15 * q) + H.bob - (bh0 - bh) / 2, K.body + .8, F.width / sc * (1 + .08 * q), F.height / sc * (1 - .15 * q), 0, 0, 0, 1, 1, GLX.ONE);
      GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), GLX.tex(R, 'bodyf', F));
    }
    gl.depthMask(true); gl.disable(gl.BLEND);
    if (H.crates) { O.crates.n = H.crates * 36; GLX.draw(R, K.c, hgMVP(G, bx - ex, by - ey, 0, ab), O.crates); }
    wheelsAt(K.wz);
    {
      // FIX3: the car's outline (body slices, wheels, crates) into the depth buffer at the nearest depth, no colour, so the near rail
      // drawn next stays behind the car whatever its z (the body slices are see-through and write no depth when they are drawn).
      // HERO-HILL: on every frame, with the body's front layer and the driver's box, so the backdrop's strips (drawn last, at the
      // far end of the depth range) never draw over the car
      gl.colorMask(false, false, false, false); gl.depthRange(0, 0);
      if (body.front) { const F = body.front; GLX.bq(B, (F.width / 2 - F.ox) / sc, (F.oy - F.height / 2) / sc + H.bob, K.body, F.width / sc, F.height / sc, 0, 0, 0, 1, 1, GLX.ONE); O.sil.tex = GLX.tex(R, 'bodyf', F); GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), O.sil.tex, O.sil);
        if (G.dc && H.rig && H.rig.ready) { const sb = hcSeatBox(body.seat); GLX.bq(B, (sb[0] + sb[2]) / 2, -(sb[1] + sb[3]) / 2 + H.bob, K.body, G.dc.width / sc, G.dc.height / sc, 0, 0, 0, 1, 1, GLX.ONE); O.sil.tex = GLX.tex(R, 'driver', G.dc); GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), O.sil.tex, O.sil); } }
      for (let i = 0; i < NS; i++) { const u = i / (NS - 1), z = -K.body + 2 * K.body * u; GLX.bq(B, bxc, byc, z, bw, bh, 0, cr[0] / W0, cr[1] / H0, cr[2] / W0, cr[3] / H0, GLX.ONE); }
      O.sil.tex = btex; GLX.bflush(R, B, hgMVP(G, bx - ex, by - ey, 0, ab), btex, O.sil);
      if (H.crates) GLX.draw(R, K.c, hgMVP(G, bx - ex, by - ey, 0, ab), O.crates);
      for (const z of K.wz ? [-K.wz, K.wz] : [0]) for (let j = 0; j < 2; j++) { const ox = j ? V.L / 2 : -V.L / 2, rot = j ? H.w2.rot : H.w1.rot, wyo = wy0 + su[j]; GLX.draw(R, K.w, hgMVP(G, bx + ox * c0 + wyo * s0b - ex, by + ox * s0b - wyo * c0 - ey, z, -rot), O.tyre); }
      gl.depthRange(0, 1); gl.colorMask(true, true, true, true);
    }
  }
  // the bridges' near posts and rails: in front of the deck and the water, behind the car
  if (near) for (let k = ka; k <= kb; k++) { const ch = hgChunk(G, H, k); if (ch.nr) GLX.draw(R, ch.nr, hgMVP(G, ch.x0 - ex, -ey, 0), O.lit); }
  // ---- behind, drawn after the ground and the car so the depth test skips what they hide (a cheap GPU pays per pixel): HART's
  //      strips back to front as screen quads at the far end of the depth range (each strip is one period plus a screen wide, so
  //      one quad shows it at any camera place), the sun and the clouds over the sky's strip ----
  gl.enable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.BLEND);
  const SCR = G.SCR;
  for (const L of R2.lay) {
    const l = hcStrip(R2, H, L, H.camX), c = L.c;
    if (c.width > G.maxT) { hcGlDrop(H, 'size'); return false; }
    GLX.bq(B, W / 2, L.top + c.height / 2, 0, W, c.height, 0, -l / c.width, 1, (W - l) / c.width, 0, GLX.ONE);
    if (L.sky) gl.disable(gl.BLEND); // the sky's strip is opaque: no blending for the biggest quad
    GLX.bflush(R, B, SCR, GLX.tex(R, 'lay' + L.i, c));
    gl.enable(gl.BLEND);
    if (!L.sky) continue;
    const sun = R2.sun === undefined ? (R2.sun = HART.sun(R2.A, sc)) : R2.sun;
    if (sun) { GLX.bq(B, W * sun.x, Hh * sun.y, 0, sun.c.width, sun.c.height, 0, 0, 1, 1, 0, GLX.ONE); GLX.bflush(R, B, SCR, GLX.tex(R, 'sun', sun.c)); }
    const cl = HART.clouds(R2);
    if (cl) {
      const ct = O.cloud, cw = cl.c.width, chh = cl.c.height; ct[3] = cl.al;
      for (let i = 0; i < 5; i++) { const a = cl.at[i], p = hcCloudAt(H, R2, a, i, T); GLX.bq(B, p[0] + a[2] / 2, p[1] + a[3] / 2, 0, a[2], a[3], 0, a[0] / cw, (a[1] + a[3]) / chh, (a[0] + a[2]) / cw, a[1] / chh, ct); }
      GLX.bflush(R, B, SCR, GLX.tex(R, 'cloud', cl.c));
    }
  }
  gl.depthMask(true);
  // ---- in front: the foreground strip (plants and stones nearer than the road) ----
  gl.disable(gl.DEPTH_TEST);
  { const l = hcFore(R2, H, H.camX), c = R2.fore.c; GLX.bq(B, W / 2, Hh - c.height / 2, 0, W, c.height, 0, -l / c.width, 1, (W - l) / c.width, 0, GLX.ONE); GLX.bflush(R, B, SCR, GLX.tex(R, 'fore', c)); }
  gl.disable(gl.BLEND);
  G.frames++;
  return true;
}
// in the 3D look the 2D layer names the soft patches (the 2D look paints the names into its ground chunks)
function hcGlLabels(x, H, SX, SY, left, right, sc) {
  const C = H.C;
  for (const s of C.soft) {
    const mx = (s.x0 + s.x1) / 2;
    if (mx < left || mx > right) continue;
    x.fillStyle = hcC(s.k == 'ice' ? 'b3' : 'w'); x.font = `bold ${13 * sc}px sans-serif`; x.fillText(SOFT[s.k].label, SX(mx), SY(hcH(C, mx) + 46));
  }
}
