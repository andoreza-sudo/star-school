/* ---------- Star Rally: the child's pet at the wheel, and the kart's sounds (HERO-RALLY) ----------
   In the rally part, after 63-game-race.js and 63b-rally-gl.js. Only drawing and sound: the race (rlNew / rlStep) is not touched.
   - The driver: rlDriverPic (the hook GFX-RALLY left) now gives the child's own pet, the shared rig (PETRIG, 59c-petrig.js), drawn
     into one small canvas about 30 times a second; both looks draw that picture between the wheels and the body. The little pets
     (grades K-2: they face the child on Home) are seen from behind: the rig's parts without the face, wings and tail on top, the
     tail wagging faster with speed, the head leaning and turning into the corner (the near eye shows at the edge of the head);
     arms up during a zoom. On a pass and at the finish the pet turns round and cheers; on a spin it turns round with its oops face,
     then smiles. The older pets (grades 3-6) stand side on, so they look left or right, the way the kart steers. Without a pet or
     the rig, the helmet of before. Calm mode: the rig's own calm rule, no turn-round flip, about 10 pictures a second.
   - Sound (all synthesised, all under Sound effects, silent while the race waits): the engine is a soft putter whose pitch, beat
     and brightness follow the speed; one loop of noise feeds four filters: the road and wind at speed, the tyres' screech in a
     drift, the rumble of a kerb or the grass, the whoosh of a zoom. Short stingers (a pass, a lap, the last lap, a drift caught,
     a kerb touched, a landing after a bump), each with its pitch a few per cent off every time and a soft attack. */
const RLH = { k: .56, fy: 52, hz: 30, hzCalm: 10 };
// the pet driver of a race (made when its car's pictures are; a new one when the car's size changes). Its picture is a short list
// of the rig's own part sprites, each with its place (D.it: [canvas, matrix, box], D.n of them, in the units of a w x h picture that
// lies in the car's box at D.box): both looks stamp the parts straight from it, so nothing is painted or loaded again per frame
function rlPetNew(R) {
  const V = R.v;
  if (typeof PETRIG == 'undefined' || typeof S == 'undefined' || !S.pet || !V || !V.me) return null;
  const cw = V.me.w, q = RLH.k * cw / 120, px = Math.round(200 * q);
  let rig = null;
  try { rig = PETRIG.make({ px, ink: [Math.max(1, px / 80), '--ill-ink', .7] }); } catch (e) { rig = null; }
  if (!rig) return null;
  const hc = document.createElement('canvas');
  // box: where the picture lies in the car's 120 x 84 box, as shares of it from its middle (x0, y0, x1, y1)
  const k = RLH.k, x0 = 60 - 140 * k, y0 = RLH.fy - 228 * k;
  return { rig, hc, hg: hc.getContext('2d'), hcN: 0, q, cw, w: 280 * q, h: 252 * q,
    box: [x0 / 120 - .5, y0 / 84 - .5, (x0 + 280 * k) / 120 - .5, (y0 + 252 * k) / 84 - .5],
    last: 0, acc: 1, tacc: 0, front: 0, tr: 1, cheerT: 0, turn: 0, dir: 1, wag: 0, drawn: false, P: {}, it: [], n: 0, B: [1, 0, 0, 1, 0, 0], T: [1, 0, 0, 1, 0, 0], T2: [1, 0, 0, 1, 0, 0] };
}
// a moment of the race the pet shows (rlEvents): a pass is a cheer, a bump a little squash
function rlPetEv(R, k) {
  const D = R && R.pd;
  if (!D) return;
  if (k == 'pass' || k == 'get' || k == 'best') D.cheerT = 1.25;
  else if (k == 'bump' || k == 'wall' || k == 'land') D.rig.land(k == 'land' ? .5 : .8);
  else if (k == 'zoom' || k == 'pad') D.rig.face('happy', 1.2);
}
const RLH_BACK = ['glow', 'arm-l', 'arm-r', 'leg0', 'leg1', 'body', 'xl', 'xr', 'tail', 'head', 'hat'];
// o = a . b (2D matrices [a, b, c, d, e, f] as a canvas has them: b is done first)
function rlMx(o, a, b) {
  const o0 = a[0] * b[0] + a[2] * b[1], o1 = a[1] * b[0] + a[3] * b[1], o2 = a[0] * b[2] + a[2] * b[3], o3 = a[1] * b[2] + a[3] * b[3];
  const o4 = a[0] * b[4] + a[2] * b[5] + a[4], o5 = a[1] * b[4] + a[3] * b[5] + a[5];
  o[0] = o0; o[1] = o1; o[2] = o2; o[3] = o3; o[4] = o4; o[5] = o5;
  return o;
}
// a turn by th round (px, py), then dx to the side
function rlMxRot(o, th, px, py, dx) {
  const c = Math.cos(th), s = Math.sin(th);
  o[0] = c; o[1] = s; o[2] = -s; o[3] = c; o[4] = px - c * px + s * py + dx; o[5] = py - s * px - c * py;
  return o;
}
function rlPetPut(D, c, m, p) {
  const e = D.it[D.n] || (D.it[D.n] = { c: null, m: [1, 0, 0, 1, 0, 0], x: 0, y: 0, w: 0, h: 0 });
  D.n++;
  e.c = c; e.x = p.x; e.y = p.y; e.w = p.w; e.h = p.h;
  for (let i = 0; i < 6; i++) e.m[i] = m[i];
}
function rlPetPic(R, pose) {
  const V = R.v;
  let D = R.pd;
  if (D === undefined || (D && D.cw != V.me.w && V.me.c)) D = R.pd = rlPetNew(R);
  if (!D || !D.rig.ready) return null;
  const rig = D.rig, L = rig.L, st = R.st, P = st.P, calm = R.calm, now = rlNow() / 1000;
  let dt = D.last ? Math.min(.05, Math.max(0, now - D.last)) : 0;
  D.last = now;
  if (R.paused || (typeof GH != 'undefined' && GH.held) || document.hidden) dt = 0;
  // what the pet does now
  D.cheerT -= dt;
  const sp = P.v / RL_VMAX, oops = P.spin > 0 || P.dizzy > 0, cheer = !oops && (st.done || D.cheerT > 0), boost = P.boost > 0 && !oops && !cheer;
  const steer = oops ? 0 : Math.max(-1, Math.min(1, P.s * 1.15 + (P.drifting ? Math.sign(P.s) * .3 : 0)));
  D.turn += (steer - D.turn) * Math.min(1, dt * 9);
  if (Math.abs(D.turn) > .12) D.dir = D.turn < 0 ? -1 : 1;
  const want = L.front ? (oops || cheer ? 1 : 0) : D.dir;
  if (want != D.front) {
    if (calm || !D.drawn) { D.front = want; D.tr = 1; } else if (D.tr >= 1) D.tr = 0;
  }
  if (D.tr < 1) {
    const t0 = D.tr;
    D.tr = Math.min(1, D.tr + dt / .2);
    if (t0 < .5 && D.tr >= .5) D.front = want;
  }
  if (oops) rig.set('oops');
  else if (cheer) rig.set('cheer');
  else if (boost) rig.set('jump', 1);
  else rig.set('steer', L.front ? -D.turn * .5 : 0);
  if (!L.front) rig.look(1, 0);
  D.wag += dt * (5 + 16 * sp);
  // the rig moves on about 30 times a second (10 in calm mode); the list is stamped every frame
  D.tacc += dt;
  D.acc += dt * (calm ? RLH.hzCalm : RLH.hz);
  if (D.acc < 1 && D.drawn) return D;
  rig.update(Math.min(.1, D.tacc), calm);
  D.acc = D.tacc = 0;
  D.drawn = true;
  // the list. Turning round, the picture is squeezed toward its middle line (it flips at the narrowest)
  const q = D.q, fx = D.tr < 1 ? Math.max(.06, Math.abs(1 - 2 * D.tr)) : 1, sx = !L.front && D.front < 0 ? -1 : 1, B = D.B, T = D.T, T2 = D.T2;
  B[0] = fx * sx * q; B[1] = 0; B[2] = 0; B[3] = q; B[4] = D.w / 2 + fx * (140 * q - sx * 100 * q - D.w / 2); B[5] = 44 * q;
  D.n = 0;
  if (!L.front || D.front) { rig.parts((n, m, p) => rlPetPut(D, p.c, rlMx(T, B, m), p)); return D; }
  // from behind: no face; the tail and the wings in front of the body; the head turns into the corner
  const M = D.P, a = Math.abs(D.turn), wob = calm ? 0 : Math.sin(D.wag * .9) * .015 * Math.min(1, sp * 2);
  for (const n of RLH_BACK) M[n] = null;
  M.eyes = M.mouth = null;
  rig.parts((n, m, p) => { M[n] = [m, p]; });
  for (const n of RLH_BACK) {
    const e = M[n];
    if (!e) continue;
    const p = e[1];
    let c = p.c;
    rlMx(T, B, e[0]);
    if (n == 'tail' || n == 'xl' || n == 'xr') {
      const pv = L.piv[n], th = n == 'tail' ? Math.sin(D.wag) * (calm ? .06 : .16 + .12 * sp) : (n == 'xl' ? 1 : -1) * (calm ? 0 : Math.sin(D.wag * 1.7) * .07 * sp);
      if (pv && th) rlMx(T, T, rlMxRot(T2, th, pv[0], pv[1], 0));
    } else if (n == 'head' || n == 'hat') {
      const pv = L.piv.head || L.eye;
      rlMx(T, T, rlMxRot(T2, D.turn * .13 + wob, pv[0] + D.turn * 7, pv[1] + 30, D.turn * 7));
      if (n == 'head') {
        const bh = D.bh || (D.bh = rlPetBack(L, p));
        c = a > .3 && M.eyes ? rlPetHead(D, p, bh, M.eyes[1], M.mouth && M.mouth[1], a) : bh;
      }
    } else if (n == 'body') c = D.bb || (D.bb = rlPetBack(L, p, p.x + p.w / 2, p.y + p.h * .5, Math.min(p.w, p.h) * .5, 1));
    rlPetPut(D, c, T, p);
  }
  return D;
}
// the 2D look: the list stamped into the car's box (c stands at the middle of the car's box, w x h)
function rlPetDraw(c, D, w, h, oy) {
  const bx = D.box, kx = (bx[2] - bx[0]) * w / D.w, ky = (bx[3] - bx[1]) * h / D.h;
  c.save();
  c.translate(bx[0] * w, bx[1] * h + oy);
  c.scale(kx, ky);
  // (each part's place is worked out here and set once: no save and restore round every part)
  const t = c.getTransform(), a = t.a, b = t.b, cc = t.c, d = t.d, e0 = t.e, f0 = t.f;
  for (let i = 0; i < D.n; i++) {
    const e = D.it[i], m = e.m;
    c.setTransform(a * m[0] + cc * m[1], b * m[0] + d * m[1], a * m[2] + cc * m[3], b * m[2] + d * m[3], a * m[4] + cc * m[5] + e0, b * m[4] + d * m[5] + f0);
    c.drawImage(e.c, e.x, e.y, e.w, e.h);
  }
  c.restore();
}
// the head from behind, turned: the face slides in from the side it turns to, cut to the head's own shape (the near eye and cheek)
function rlPetHead(D, p, bh, e, mo, a) {
  const hc = D.hc, hg = D.hg, s = p.c.width / p.w, dir = D.turn < 0 ? -1 : 1, L = D.rig.L;
  if (hc.width != p.c.width || hc.height != p.c.height) { hc.width = p.c.width; hc.height = p.c.height; }
  hg.setTransform(1, 0, 0, 1, 0, 0);
  hg.globalCompositeOperation = 'source-over';
  hg.clearRect(0, 0, hc.width, hc.height);
  hg.drawImage(bh, 0, 0);
  // the side of the face it turns to keeps its cheek and muzzle (the head's own picture, through a soft window)
  const s2 = p.c.width / p.w, ex = (L.eye[0] + dir * 52 - p.x) * s2, ey = (L.eye[1] + 8 - p.y) * s2, k2 = Math.min(1, (a - .3) / .5);
  hg.save();
  hg.beginPath();
  hg.ellipse(ex, ey, 30 * s2 * k2 + 1, 40 * s2, 0, 0, Math.PI * 2);
  hg.clip();
  hg.drawImage(p.c, 0, 0);
  hg.restore();
  hg.globalCompositeOperation = 'source-atop';
  // the face's middle moves from outside the head to near its edge as the head turns further; it is seen narrower, from the side
  const cx = L.eye[0], off = dir * (88 - 46 * Math.min(1, (a - .3) / .6)), sx = .62;
  hg.setTransform(s * sx, 0, 0, s, (cx + off - p.x - cx * sx) * s, -p.y * s);
  for (const f of [e, mo]) if (f && f.c) hg.drawImage(f.c, f.x, f.y, f.w, f.h);
  hg.setTransform(1, 0, 0, 1, 0, 0);
  hg.globalCompositeOperation = 'source-over';
  D.hcN++; // (the 3D look loads it again)
  return hc;
}
// the back of the head, made once: the head's own picture with the face's place (cheeks, muzzle) painted over in the head's main
// colour, soft at the edge and only where the head is; the body's back the same way (its belly painted over: bx, by, br)
function rlPetBack(L, p, bx, by, br, body) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), s = p.c.width / p.w;
  c.width = p.c.width;
  c.height = p.c.height;
  g.drawImage(p.c, 0, 0);
  let col = null;
  try {
    // (the body: its colour is the one most seen along its sides, where the belly is not)
    const x0 = body ? 0 : Math.max(0, Math.round((L.eye[0] - 40 - p.x) * s)), y0 = body ? 0 : Math.max(0, Math.round((L.eye[1] - 30 - p.y) * s));
    const w = body ? Math.max(1, Math.round(c.width * .22)) : Math.min(c.width - x0, Math.round(80 * s)), h = body ? c.height : Math.min(c.height - y0, Math.round(70 * s));
    const d = g.getImageData(x0, y0, w, h).data, n = new Map();
    let best = 0;
    for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 250) {
      const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3, v = (n.get(k) || 0) + 1;
      n.set(k, v);
      if (v > best) { best = v; col = [d[i], d[i + 1], d[i + 2]]; }
    }
  } catch (e) {}
  if (!col) return p.c;
  const cx = ((body ? bx : L.eye[0]) - p.x) * s, cy = ((body ? by : L.eye[1] + 10) - p.y) * s, r = (body ? br : 62) * s, gr = g.createRadialGradient(cx, cy, r * .55, cx, cy, r);
  gr.addColorStop(0, `rgb(${col})`);
  gr.addColorStop(1, `rgba(${col},0)`);
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = gr;
  g.setTransform(1, 0, 0, .82, 0, cy * .18);
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  return c;
}
rlDriverPic = (R, pose) => rlPetPic(R, pose) || R.v.drv;

/* ---- the sounds ---- */
// a pitch a few per cent off each time, so a sound heard often never sounds canned
const rlVar = (f, k = .06) => f * (1 + (Math.random() - .5) * k);
// a soft note: a slower attack than tone()'s click-free 12 ms (a sine or triangle swelling in), through the shared master gain
function rlSoftTone(f, d, t = 0, type = 'sine', vol = .06, slide = 0, att = .04) {
  if (!rlSnd()) return;
  try {
    const a = ac();
    if (!a) return;
    const n = a.currentTime + t, o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, n + d);
    g.gain.setValueAtTime(.0001, n);
    g.gain.linearRampToValueAtTime(vol, n + Math.min(att, d * .5));
    g.gain.exponentialRampToValueAtTime(.0001, n + d);
    o.connect(g).connect(MG);
    o.start(n);
    o.stop(n + d + .05);
  } catch (e) {}
}
const RL_STING = {
  // a pass: two quick rising notes and a little sparkle on top
  pass() { const f = rlVar(NOTE(79)); rlSoftTone(f, .12, 0, 'triangle', .07, f * 1.5, .02); rlSoftTone(f * 2, .18, .09, 'sine', .05, 0, .03); },
  // a lap: a rising four-note figure; the last lap goes one higher and ends on a long note
  lap(last) {
    const r = rlVar(NOTE(72), .03), up = [1, 1.26, 1.5, 2];
    up.forEach((m, i) => rlSoftTone(r * m, i == 3 ? (last ? .5 : .28) : .13, i * .09, 'triangle', .07, 0, .02));
    if (last) { rlSoftTone(r * 2.52, .5, .36, 'sine', .05, 0, .05); noise(.25, .3, .03, 3000, 7000); }
  },
  // a drift caught: a short chirp of the tyres
  drift() { noise(.16, 0, .05, rlVar(2400, .2), 1500); },
  // onto a kerb or the grass: a soft thud
  kerb() { rlSoftTone(rlVar(110, .15), .14, 0, 'triangle', .09, 70, .01); noise(.08, 0, .035, 300, 160); },
  // the springs after a bump or a crest
  land() { rlSoftTone(rlVar(150, .15), .16, 0, 'sine', .08, 80, .01); },
  // the start of a zoom: air rushing up, a rising hum under it
  zoom() { noise(.5, 0, .07, rlVar(500, .2), 3600); rlSoftTone(rlVar(180), .45, 0, 'sawtooth', .025, 420, .08); },
  // a boost star or a bubble picked up
  get() { [0, 4, 7, 12].forEach((d, i) => rlSoftTone(rlVar(NOTE(84 + d), .02), .12, i * .045, 'sine', .05, 0, .01)); },
  // the countdown's lights and the start
  tick() { rlSoftTone(rlVar(520, .01), .16, 0, 'triangle', .1, 0, .015); },
  go() { rlSoftTone(1040, .34, 0, 'triangle', .1, 0, .015); rlSoftTone(1560, .34, .07, 'sine', .07, 0, .02); noise(.3, 0, .04, 800, 3000); },
};
// the engine and the road: one small graph kept for the race (two oscillators with a putter, one noise loop into four filters)
function rlEngNew(a) {
  const o = a.createOscillator(), o2 = a.createOscillator(), f = a.createBiquadFilter(), am = a.createGain(), lfo = a.createOscillator(), ld = a.createGain(), g = a.createGain();
  o.type = 'sawtooth';
  o2.type = 'triangle';
  f.type = 'lowpass';
  f.frequency.value = 380;
  f.Q.value = 1.2;
  am.gain.value = .75;
  lfo.type = 'sine';
  lfo.frequency.value = 11;
  ld.gain.value = .25;
  g.gain.value = 0;
  lfo.connect(ld).connect(am.gain);
  o.connect(f);
  o2.connect(f);
  f.connect(am).connect(g).connect(MG);
  // two seconds of noise, looped (made once a race)
  const len = a.sampleRate * 2 | 0, buf = a.createBuffer(1, len, a.sampleRate), x = buf.getChannelData(0);
  let s = 22222;
  for (let i = 0; i < len; i++) { s = (s * 16807) % 2147483647; x[i] = s / 1073741823.5 - 1; }
  const ns = a.createBufferSource();
  ns.buffer = buf;
  ns.loop = true;
  const band = (type, fr, Q) => {
    const b = a.createBiquadFilter(), bg = a.createGain();
    b.type = type; b.frequency.value = fr; b.Q.value = Q; bg.gain.value = 0;
    ns.connect(b).connect(bg).connect(MG);
    return { b, g: bg };
  };
  const E = { o, o2, f, lfo, g, ns, road: band('bandpass', 700, .7), scr: band('bandpass', 2100, 7), rum: band('lowpass', 150, 1), zoom: band('bandpass', 900, 1.4),
    n: 0, drift: false, rough: 0, boost: false, air: 0, sv: rlVar(2100, .16) };
  o.start(); o2.start(); lfo.start(); ns.start();
  return E;
}
function rlEngStop(E) {
  try {
    const a = ac(), t = a.currentTime;
    for (const k of [E.g, E.road.g, E.scr.g, E.rum.g, E.zoom.g]) k.gain.setTargetAtTime(0, t, .04);
    for (const k of [E.o, E.o2, E.lfo, E.ns]) k.stop(t + .25);
  } catch (e) {}
}
// each frame: the sounds follow the kart (only with sound on; quiet while paused, hidden, before the lights and after the finish)
function rlEngine() {
  if (!RL) return;
  const st = RL.st, P = st.P, F = RL.fx, want = rlSnd() && !RL.paused && !GH.held && !st.done && !document.hidden && st.cd < 3;
  try {
    if (want && !RL.eng) RL.eng = rlEngNew(ac());
    const E = RL.eng;
    if (!E) return;
    // moments: a drift caught, the kerb, a landing (heard once each)
    const drift = want && P.drifting, rough = want && F ? F.kerb | 0 : 0, boost = want && P.boost > 0;
    if (drift && !E.drift) { E.sv = rlVar(2100, .16); RL_STING.drift(); }
    if (rough && !E.rough) RL_STING.kerb();
    if (F && want && st.cd <= 0) {
      if (F.sy < -.035) E.air = 1;
      else if (E.air && F.sy > .01) { E.air = 0; RL_STING.land(); rlPetEv(RL, 'land'); }
    }
    E.drift = drift; E.rough = rough; E.boost = boost;
    if (++E.n % 2 && want) return; // (the levels move every other frame: they glide between)
    const a = ac(), now = a.currentTime, sp = Math.max(0, Math.min(1.3, P.v / RL_VMAX)), on = want ? 1 : 0, tc = .07;
    const fr = 48 + 74 * sp + (boost ? 16 : 0) + (drift ? 6 * Math.sin(now * 23) : 0);
    E.o.frequency.setTargetAtTime(fr, now, tc);
    E.o2.frequency.setTargetAtTime(fr * 1.5, now, tc);
    E.lfo.frequency.setTargetAtTime(9 + 20 * sp, now, tc);
    E.f.frequency.setTargetAtTime(300 + 520 * sp + (boost ? 260 : 0), now, tc);
    E.g.gain.setTargetAtTime(on * (.02 + .012 * sp), now, .08);
    E.road.b.frequency.setTargetAtTime(500 + 1100 * sp, now, tc);
    E.road.g.gain.setTargetAtTime(on * (st.cd > 0 ? 0 : .02 * sp * sp + (st.W.fall == 'rain' ? .008 : 0)), now, .1);
    E.scr.b.frequency.setTargetAtTime(E.sv * (1 + .05 * Math.sin(now * 31)) * (.9 + .2 * Math.min(1, P.dsp || 0)), now, .03);
    E.scr.g.gain.setTargetAtTime(drift ? .05 * Math.min(1, sp * 1.4) : P.spin > 0 && on ? .035 : 0, now, drift ? .05 : .09);
    E.rum.b.frequency.setTargetAtTime(rough == 2 ? 210 : 140, now, tc);
    E.rum.g.gain.setTargetAtTime(rough ? (.1 + .05 * Math.sin(now * 150)) * Math.min(1, sp * 1.6) : 0, now, .03);
    E.zoom.b.frequency.setTargetAtTime(boost ? 1500 + 900 * Math.min(1, P.boost) : 700, now, .12);
    E.zoom.g.gain.setTargetAtTime(boost ? .035 * Math.min(1, P.boost / .3) : 0, now, boost ? .05 : .18);
  } catch (e) {}
}

/* ---- the menu's hero: the pet in the child's kart (the rig, facing the child, breathing and blinking; a tap makes it cheer and
   sounds the horn). Without the rig or a pet the helmet stays. Calm mode: one still picture. ---- */
function rlHeroPet(r) {
  const box = document.getElementById('rlhcar');
  if (!box) return;
  const seat = rlPetSeat(box, document.getElementById('rlhpet'), 'idle');
  box.onclick = () => { rlHorn(r.horn || 'beep'); if (seat) seat.cheer(); };
}
// the rig in a kart's box (120 x 84, the car's wheels under the canvas and its body over it): pose 'idle' or 'cheer'
function rlPetSeat(box, cv, pose) {
  if (!cv || !box || !cv.getContext || typeof PETRIG == 'undefined' || !S.pet) return null;
  const k = RLH.k, cw = Math.min(520, Math.round((box.clientWidth || 200) * Math.min(2, devicePixelRatio || 1))), q = k * cw / 120;
  const rig = PETRIG.make({ px: Math.round(200 * q) }), g = cv.getContext('2d'), x0 = 60 - 140 * k, y0 = RLH.fy - 228 * k;
  cv.width = Math.ceil(280 * q);
  cv.height = Math.ceil(252 * q);
  cv.style.cssText = `left:${x0 / 1.2}%;top:${y0 / .84}%;width:${280 * k / 1.2}%;height:${252 * k / .84}%`;
  let last = 0, n = 0, cheer = 0;
  const draw = () => { g.clearRect(0, 0, cv.width, cv.height); rig.draw(g, 140 * q, 228 * q, 200 * q); };
  rig.p.then(ok => {
    if (!ok || !cv.isConnected) return;
    rig.set(pose).update(.3, true);
    draw();
    box.classList.add('pet');
    if (rlCalm()) return;
    const f = t => {
      if (!cv.isConnected) return;
      const dt = last ? Math.min(.1, (t - last) / 1000) : 0;
      last = t;
      if (cheer > 0 && (cheer -= dt) <= 0) rig.set(pose);
      rig.update(dt);
      if (++n % 2 == 0) draw();
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });
  return { cheer() { if (!rlCalm()) { cheer = 1.3; rig.set('cheer'); } } };
}
// the end card's podium: the pet cheers in the child's kart on its step (the kart of the picture is under it: without the rig it stays)
function rlEndPet(o, r) {
  const you = o && o.querySelector('.rl-pody'), svg = you && you.closest('svg'), host = svg && svg.parentNode;
  if (!host || typeof PETRIG == 'undefined' || !S.pet) return;
  // (smaller than the picture's kart, and standing on the step, so that the pet's head and hat stay inside the picture)
  const [x0, y0, w0] = you.getAttribute('data-b').split(' ').map(Number), w = w0 * .74, x = x0 + (w0 - w) / 2, y = y0 + w0 * .7 + 2.5 - w * .7, W = host.clientWidth, H = host.clientHeight;
  if (!W || !H) return;
  const sc = Math.max(W / 240, H / 100), kx = rlMyKx(r);
  const car = part => `<svg class="art rl-hk-${part}" viewBox="0 0 120 84" aria-hidden="true" focusable="false">${rlCarArt(r.body || 'kart', r.paint, r.stk || '', 'you', false, kx, part)}</svg>`;
  const box = document.createElement('div');
  box.className = 'rl-hcar rl-epet';
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = `left:${(W - 240 * sc) / 2 + x * sc}px;top:${(H - 100 * sc) / 2 + y * sc}px;width:${w * sc}px`;
  box.innerHTML = `${car('w')}<canvas class="rl-hpet" width="2" height="2"></canvas>${car('b')}`;
  if (getComputedStyle(host).position == 'static') host.style.position = 'relative';
  host.appendChild(box);
  box.style.visibility = 'hidden';
  if (!rlPetSeat(box, box.querySelector('canvas'), 'cheer')) { box.remove(); return; }
  // shown, with the picture's own kart hidden, only once the rig has drawn
  const t0 = rlNow(), wait = () => {
    if (!box.isConnected) return;
    if (box.classList.contains('pet')) { box.style.visibility = ''; you.style.display = 'none'; } else if (rlNow() - t0 < 4000) requestAnimationFrame(wait); else box.remove();
  };
  wait();
}
