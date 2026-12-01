/* ---------- SNART: the art of Snack Stand (HERO-SNACK) ----------
   Its own Game Room part (snackart.<VER>.js, tools/build.py PARTS; GAME_PARTS loads it with the games): this file (colours, the
   animal customers as rigs), 65d-snack-places.js (the eight places' backdrops and what lives in them), 65e-snack-scene.js (the day's
   scene: the walking, waiting, eating customers, the food that flies, pours and sizzles, the kitchen's sounds, the menu's pictures)
   and src/css/49c-snack-art.css (the screen's rules). The game itself (orders, recipes, the day's rules, the save) is 65-game-snack.js.
   Everything is drawn by this code (no image files), each picture once into a canvas and stamped after; colours are the --ill-* and
   --sc-* tokens (roles like 'g2', 'sc-sky') and mixes of them. The customers follow the pet rig's approach (59c-petrig.js): a body
   cut into parts, each part a sprite made once, a frame stamps about ten of them with 2D transforms; only eyes and mouth are drawn
   as shapes each frame (a blink, a smile, a bite).
     SNART.rig(who, k, px)   a customer: who an animal of SN_WHO, k its outfit (any whole number), px its height on screen
       rig.set(pose, v)      'idle', 'walk' (v: -1 left, 1 right), 'think', 'tap' (waiting long), 'happy', 'eat', 'drink', 'wave', 'huh'
       rig.hold(canvas)      a picture in its paw (null: nothing); rig.look(x, y); rig.update(dt, calm); rig.draw(ctx, x, y, h, o)
     SNART.portrait(c, who, k, o)  a customer's picture on a small canvas (the menu, the tables)
     SNART.col / mx / css    a role's colour as [r, g, b], a mix of two, a CSS colour string */
const SNART = {};
(() => {
  const TAU = Math.PI * 2;
  const HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan', s: 'skin', m: 'cream', e: 'grey', w: 'white', k: 'ink' };
  const CC = {};
  const tok = r => (r.startsWith('sc-') ? '--' + r : '--ill-' + (HUE[r[0]] || 'white') + (r[1] && !(r[0] == 'w' && r[1] == '1') ? '-' + r[1] : ''));
  // a role ('g2', 'sc-sky') or [r, g, b] -> [r, g, b]
  const col = c => {
    if (typeof c != 'string') return c;
    if (CC[c]) return CC[c];
    const h = typeof JFX != 'undefined' ? JFX.css(tok(c)) : '', ok = /^#[0-9a-f]{6}$/i.test(h), n = ok ? parseInt(h.slice(1), 16) : 8421504;
    const v = [n >> 16, n >> 8 & 255, n & 255];
    if (ok) CC[c] = v;
    return v;
  };
  const mx = (a, b, t) => { a = col(a); b = col(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const css = (c, al) => { c = col(c); const r = Math.round(c[0]), g = Math.round(c[1]), b = Math.round(c[2]); return al == null ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${al})`; };
  const can = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const hs = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  // drawing: f sets the fill, E an ellipse, P a path (SVG path words), B a shaded blob (shade below right, base, light above left)
  const f = (x, c, a) => { x.fillStyle = css(c, a); };
  const E = (x, cx, cy, rx, ry, c, a, rot = 0) => { f(x, c, a); x.beginPath(); x.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); x.fill(); };
  const P = (x, d, c, a) => { f(x, c, a); x.fill(new Path2D(d)); };
  const L = (x, d, c, w, a) => { x.strokeStyle = css(c, a); x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(d)); };
  const R = (x, a, b, w, h, r, c, al) => { f(x, c, al); x.beginPath(); r = Math.min(r, w / 2, h / 2); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); };
  const lg = (x, x0, y0, x1, y1, st) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  const rg = (x, cx, cy, r0, r1, st) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  // a role two steps: its shade and its light ('g' -> 'g2', 'g1'; a mixed colour: darker, lighter)
  const dk = (c, t = .22) => (typeof c == 'string' && c.length == 1 ? c + '2' : mx(c, 'k', t));
  const lt = (c, t = .35) => (typeof c == 'string' && c.length == 1 && c != 'w' ? c + '1' : mx(c, 'w', t));
  function B(x, d, c, o = {}) {
    const p = typeof d == 'string' ? new Path2D(d) : d, k = o.k == null ? 3 : o.k, h = o.hi === 0 ? 0 : k * .5, sh = o.sh || dk(c);
    x.save();
    f(x, h ? mx(c, o.li || lt(c), .7) : sh); x.fill(p);
    x.clip(p);
    if (h) { x.translate(h, h * 1.3); x.clip(p); x.translate(-h, -h * 1.3); f(x, sh); x.fill(p); }
    x.translate(-k * .8, -k);
    f(x, c); x.fill(p);
    x.restore();
  }
  const ellP = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, TAU); return p; };
  Object.assign(SNART, { col, mx, css, can, hs, f, E, P, L, R, B, lg, rg, dk, lt, ellP, TAU });

  /* ---- the animals: f fur, f2 muzzle and belly, e ears, ei inner ear, n nose, t tail; hw, hh the head's half size ---- */
  const SP = {
    cat: { f: 'e', f2: 'w', e: 'cat', ei: 'p', n: 'p', t: 'cat', mk: 'tabby' },
    dog: { f: 'n1', f2: 'm', e: 'flop', ei: 'n2', n: 'k', t: 'dog', mk: 'patch' },
    rabbit: { f: 'w', f2: 'w', e: 'long', ei: 'p1', n: 'p', t: 'puff', sh: 'w3', teeth: 1 },
    duck: { f: 'y', f2: 'y1', e: '', n: 'o', t: 'duck', bird: 1, beak: 'duck' },
    mouse: { f: 'e', f2: 'e1', e: 'round', ei: 'p1', n: 'p', t: 'thin', big: 1.25, teeth: 1 },
    fox: { f: 'o', f2: 'w', e: 'fox', ei: 'k2', n: 'k', t: 'fox', mk: 'fox' },
    crab: { f: 'r', f2: 'r1', e: '', n: '', t: '', crab: 1 },
    turtle: { f: 'g', f2: 'g1', e: '', n: '', t: 'stub', shell: 1, hw: 34, hh: 32 },
    frog: { f: 'g', f2: 'g1', e: 'frog', n: '', t: '', hw: 42, hh: 30, wide: 1 },
    pig: { f: 'p', f2: 'p1', e: 'pig', ei: 'p2', n: 'p2', t: 'curl', snout: 1 },
    chick: { f: 'y', f2: 'y1', e: 'tuft', n: 'o', t: '', bird: 1, beak: 'chick', sc: .86 },
    sheep: { f: 'm', f2: 'm', e: 'side', ei: 'p1', n: 'p2', t: 'puff', wool: 1, sh: 'm2' },
    owl: { f: 'n', f2: 't1', e: 'tufts', n: 'y2', t: '', bird: 1, beak: 'owl', discs: 1 },
    bear: { f: 'n', f2: 't', e: 'round', ei: 't', n: 'k', t: 'puff' },
    hen: { f: 'w', f2: 'w', e: 'comb', n: 'y2', t: 'duck', bird: 1, beak: 'hen', sh: 'w3' },
    lion: { f: 't', f2: 'm', e: 'round', ei: 't2', n: 'n3', t: 'tuft', mane: 1 },
    elephant: { f: 'e', f2: 'e1', e: 'big', ei: 'p1', n: '', t: 'thin', trunk: 1, hw: 38 },
    giraffe: { f: 'y', f2: 'm', e: 'horn', ei: 'p1', n: 'n3', t: 'tuft', mk: 'spots', hw: 33, hh: 38, long: 1 },
    horse: { f: 'n', f2: 't1', e: 'up', ei: 'p1', n: 'n3', t: 'hair', hair: 'n3', hw: 33, hh: 38, long: 1 },
    cow: { f: 'w', f2: 'p1', e: 'cow', ei: 'p1', n: 'p2', t: 'tuft', mk: 'cow', sh: 'w3', snout: 2 },
    fish: { f: 'c', f2: 'c1', e: '', n: '', t: '', fish: 1 },
    bee: { f: 'y', f2: 'y1', e: 'ant', n: '', t: '', fly: 1, mk: 'bee' },
    butterfly: { f: 'v', f2: 'v1', e: 'ant', n: '', t: '', fly: 2 },
  };
  const TOPS = ['b', 'r', 'g', 'v', 'o', 'c', 'p', 'y'];
  const spec = who => SP[who] || SP.cat;
  const shd = (sp, c) => (c == sp.f && sp.sh ? sp.sh : dk(c));

  // each part is drawn in the customer's own units (200 tall, feet at 0, 0; y up is negative) through a canvas of s pixels a unit
  function sprite(s, x0, y0, x1, y1, draw) {
    const c = can((x1 - x0) * s, (y1 - y0) * s), x = c.getContext('2d');
    x.scale(s, s);
    x.translate(-x0, -y0);
    draw(x);
    return { c, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  // ears, horns, manes and wool behind the head (drawn first), in head units (the head's middle at 0, 0)
  function headBack(x, sp, hw, hh) {
    const F = sp.f, e = sp.e;
    if (sp.mane) { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = hw + 9; B(x, ellP(Math.cos(a) * r * .98, Math.sin(a) * r * .9 + 2, 15, 15), i % 2 ? 'o2' : 'n', { k: 2, hi: 0 }); } }
    if (sp.wool) for (let i = 0; i < 11; i++) { const a = Math.PI + (i - 5) / 10 * Math.PI * 1.5; B(x, ellP(Math.cos(a) * (hw + 2), Math.sin(a) * (hh + 2) + 4, 14, 13), 'w', { sh: 'w2', k: 2, hi: 0 }); }
    if (e == 'cat' || e == 'fox') {
      const w = e == 'fox' ? 19 : 17, h = e == 'fox' ? 34 : 26;
      for (const d of [-1, 1]) {
        x.save(); x.translate(d * (hw - 15), -hh + 9); x.rotate(d * .32);
        B(x, `M${-w} 6Q${-w * .7} ${-h * .6} 0 ${-h}Q${w * .7} ${-h * .6} ${w} 6Z`, F, { k: 2 });
        P(x, `M${-w * .5} 4Q${-w * .3} ${-h * .45} 0 ${-h * .68}Q${w * .3} ${-h * .45} ${w * .5} 4Z`, e == 'fox' ? 'n3' : sp.ei);
        x.restore();
      }
    }
    if (e == 'round') for (const d of [-1, 1]) { const r = 15 * (sp.big || 1); B(x, ellP(d * (hw - 7), -hh + 5, r, r), F, { k: 2 }); E(x, d * (hw - 7), -hh + 6, r * .58, r * .58, sp.ei); }
    if (e == 'long') for (const d of [-1, 1]) { x.save(); x.translate(d * 15, -hh + 6); x.rotate(d * .16); B(x, ellP(0, -30, 11.5, 34), F, { sh: 'w3', k: 2 }); E(x, 0, -28, 5.6, 24, sp.ei); x.restore(); }
    if (e == 'flop') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 4), -hh + 16); x.rotate(d * -.2); B(x, ellP(d * 3, 16, 13, 26), 'n2', { sh: 'n3', k: 2 }); x.restore(); }
    if (e == 'pig') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 14), -hh + 6); x.rotate(d * .5); B(x, 'M-14 6Q-12 -14 4 -20Q16 -8 13 6Z', F, { k: 2 }); P(x, 'M-7 4Q-6 -8 3 -12Q9 -4 7 4Z', sp.ei, .7); x.restore(); }
    if (e == 'side' || e == 'cow' || e == 'horn') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 2), -hh * .42); x.rotate(d * .35); B(x, ellP(d * 9, 0, 16, 8.5), e == 'cow' ? 'n3' : sp.wool ? 'm2' : F, { k: 1.6 }); E(x, d * 9, .6, 9.5, 4.2, sp.ei); x.restore(); }
    if (e == 'cow') for (const d of [-1, 1]) B(x, `M${d * 17} ${-hh + 5}Q${d * 21} ${-hh - 13} ${d * 31} ${-hh - 15}Q${d * 30} ${-hh - 2} ${d * 26} ${-hh + 8}Z`, 'm', { sh: 'm3', k: 1.6 });
    if (e == 'horn') for (const d of [-1, 1]) { R(x, d * 13 - 3.4, -hh - 16, 6.8, 22, 3, 'y2'); B(x, ellP(d * 13, -hh - 17, 6.4, 6.4), 'n', { k: 1.4 }); }
    if (e == 'up') for (const d of [-1, 1]) { x.save(); x.translate(d * 17, -hh + 4); x.rotate(d * .2); B(x, 'M-9 6Q-9 -16 0 -25Q9 -16 9 6Z', F, { k: 2 }); P(x, 'M-4.4 4Q-4.4 -11 0 -17Q4.4 -11 4.4 4Z', sp.ei, .8); x.restore(); }
    if (e == 'big') for (const d of [-1, 1]) { B(x, ellP(d * (hw + 13), 0, 28, 34, d * .16), F, { k: 3 }); E(x, d * (hw + 14), 2, 18, 24, sp.ei, .75, d * .16); }
    if (e == 'tufts') for (const d of [-1, 1]) B(x, `M${d * (hw - 22)} ${-hh + 10}Q${d * (hw - 8)} ${-hh - 6} ${d * (hw + 2)} ${-hh - 16}Q${d * (hw + 3)} ${-hh + 6} ${d * (hw - 4)} ${-hh + 18}Z`, 'n2', { sh: 'n3', k: 1.6 });
    if (e == 'comb') { for (const [a, r] of [[-9, 9], [1, 11], [11, 8.4]]) B(x, ellP(a, -hh - 3, r, r + 1), 'r', { k: 1.6 }); }
    if (e == 'tuft') L(x, `M0 ${-hh + 3}Q-3 ${-hh - 9} -9 ${-hh - 11}M0 ${-hh + 3}Q2 ${-hh - 12} 6 ${-hh - 13}`, 'y2', 3.6);
    if (e == 'ant') for (const d of [-1, 1]) { L(x, `M${d * 9} ${-hh + 5}Q${d * 12} ${-hh - 12} ${d * 20} ${-hh - 16}`, 'k2', 2.6); E(x, d * 21, -hh - 17, 3.6, 3.6, 'k2'); }
    if (e == 'frog') for (const d of [-1, 1]) B(x, ellP(d * 20, -hh + 3, 15, 15), F, { k: 2 });
    if (sp.hair) B(x, `M-8 ${-hh - 6}Q10 ${-hh - 12} 16 ${-hh + 8}Q30 ${-hh + 30} 22 ${hh - 4}Q14 ${-hh + 30} 6 ${-hh + 14}Z`, sp.hair, { sh: 'k2', k: 2, hi: 0 });
  }
  // the head itself with its markings (no eyes, no muzzle)
  function headFront(x, sp, hw, hh) {
    const F = sp.f, hp = ellP(0, 0, hw, hh);
    B(x, hp, F, { sh: shd(sp, F), k: 4, hi: 0 });
    x.save(); x.clip(hp);
    E(x, -hw * .34, -hh * .5, hw * .5, hh * .3, 'w', sp.f == 'w' || sp.f == 'm' ? .6 : .2, -.5);
    const m = sp.mk;
    if (m == 'tabby') { L(x, `M-8 ${-hh + 3}v11M0 ${-hh + 2}v14M8 ${-hh + 3}v11`, 'e2', 4.2); L(x, `M${-hw + 3} -2h10M${-hw + 4} 8h8M${hw - 3} -2h-10M${hw - 4} 8h-8`, 'e2', 3.6); }
    if (m == 'patch') E(x, 17, -6, 15, 17, 'n2', 1, .2);
    if (m == 'fox') { P(x, `M${-hw - 4} 2Q${-hw * .5} 6 0 20Q${hw * .5} 6 ${hw + 4} 2V${hh + 4}H${-hw - 4}Z`, 'w'); P(x, `M${-hw - 4} 2Q${-hw * .5} 6 0 20Q${hw * .5} 6 ${hw + 4} 2V8Q${hw * .5} 11 0 25Q${-hw * .5} 11 ${-hw - 4} 8Z`, 'w2', .5); }
    if (m == 'spots') for (const [a, b, r] of [[-20, -24, 7], [16, -28, 6], [26, -6, 5.4], [-28, -2, 5], [2, -34, 4.6]]) E(x, a, b, r, r * .9, 'n', .9);
    if (m == 'cow') { E(x, -22, -22, 18, 15, 'n3', 1, -.3); E(x, 28, 2, 10, 14, 'n3'); }
    if (m == 'bee') { R(x, -hw, -hh, hw * 2, 11, 0, 'k2'); }
    if (sp.discs) for (const d of [-1, 1]) { E(x, d * 16, -3, 19, 20, sp.f2); E(x, d * 16, -3, 19, 20, 'w', .25); }
    if (sp.wool) for (const [a, b, r] of [[-22, -26, 14], [-4, -31, 15], [16, -28, 14], [30, -16, 10], [-33, -14, 10]]) B(x, ellP(a, b, r, r - 1), 'w', { sh: 'w2', k: 2, hi: 0 });
    if (sp.e == 'comb') { /* the hen's head is plain */ }
    x.restore();
    // cheeks
    if (!sp.crab && !sp.fish) for (const d of [-1, 1]) E(x, d * (hw * .68), hh * .3, 7.4, 4.8, sp.f == 'p' || sp.f == 'r' ? 'r' : 'p', sp.f == 'p' ? .35 : .55);
  }
  // the muzzle: its own sprite, so it slides a little when the head turns
  function muzzle(x, sp, hw, hh) {
    const F2 = sp.f2;
    if (sp.beak) {
      const b = sp.beak;
      if (b == 'duck') { B(x, 'M-17 8Q-17 0 0 -1Q17 0 17 8Q17 16 0 17Q-17 16 -17 8Z', 'o', { k: 1.6 }); E(x, -5, 3, 1.4, 1, 'o3'); E(x, 5, 3, 1.4, 1, 'o3'); }
      else if (b == 'owl') B(x, 'M-6 2Q0 -3 6 2Q5 12 0 17Q-5 12 -6 2Z', 'y2', { sh: 'y3', k: 1.2 });
      else { B(x, 'M-9 4Q0 -3 9 4Q5 13 0 16Q-5 13 -9 4Z', b == 'hen' ? 'y2' : 'o', { k: 1.4 }); if (b == 'hen') B(x, ellP(0, 21, 5.4, 7), 'r', { k: 1.2 }); }
      return;
    }
    if (sp.trunk) { B(x, 'M-11 -2Q-13 22 -7 36Q-3 46 7 44Q13 42 10 36Q5 38 3 32Q0 20 11 -2Z', sp.f, { k: 2.4 }); L(x, 'M-8 14h10M-7 23h9', 'e2', 1.6, .7); return; }
    if (sp.snout) { const w = sp.snout == 2 ? 23 : 15, h = sp.snout == 2 ? 14 : 11; B(x, ellP(0, 10, w, h), sp.snout == 2 ? F2 : 'p1', { sh: sp.n, k: 1.6 }); for (const d of [-1, 1]) E(x, d * w * .36, 10, 2.6, 3.6, sp.snout == 2 ? 'p3' : 'p3'); return; }
    if (sp.wide || sp.crab || sp.fish || sp.fly || sp.shell) return;
    const long = sp.long;
    if (long) B(x, ellP(0, 16, 21, 19), F2, { sh: dk(F2), k: 2 });
    else if (sp.mk != 'fox') E(x, 0, 12, 17, 12.5, F2);
    // the nose
    const ny = long ? 9 : 5;
    if (long) { for (const d of [-1, 1]) E(x, d * 8, 14, 2.4, 3.4, sp.n); }
    else { B(x, `M-6.4 ${ny}Q0 ${ny - 3.4} 6.4 ${ny}Q5 ${ny + 7} 0 ${ny + 8}Q-5 ${ny + 7} -6.4 ${ny}Z`, sp.n, { k: 1, hi: 0, sh: sp.n == 'k' ? 'k' : dk(sp.n) }); E(x, -1.8, ny + 1.6, 2, 1.1, 'w', .5); }
    if (sp.teeth) R(x, -4.4, 16.4, 8.8, 7.4, 2, 'w');
  }
  // the outfit's torso (hips at 0, -40; shoulders near -88)
  function torso(x, sp, k) {
    const t = TOPS[k % TOPS.length], u0 = TOPS[(k * 3 + 2) % TOPS.length], u = u0 == t ? 'n' : u0, style = Math.floor(k / TOPS.length + k) % 6;
    const body = 'M-27 -40Q-31 -74 -22 -88Q-12 -96 0 -96Q12 -96 22 -88Q31 -74 27 -40Q14 -34 0 -34Q-14 -34 -27 -40Z', bp = new Path2D(body);
    if (sp.shell) B(x, ellP(0, -64, 39, 36), 'n', { k: 4 });
    if (sp.bird || sp.shell || sp.wide) {
      B(x, bp, sp.f, { sh: shd(sp, sp.f), k: 4 });
      x.save(); x.clip(bp); E(x, 0, -58, 18, 24, sp.f2, .9); x.restore();
      if (sp.shell) { x.save(); x.clip(bp); E(x, 0, -60, 20, 26, 'y1'); L(x, 'M-20 -68h40M-20 -52h40M0 -86v52', 'y2', 1.6, .6); x.restore(); }
      // a little something to wear: a scarf, a bow tie or a collar
      if (style % 3 == 0) { B(x, 'M-20 -93Q0 -84 20 -93L21 -86Q0 -76 -21 -86Z', t, { k: 1.6 }); B(x, 'M8 -86h9v22q-4.5 4 -9 0Z', t, { k: 1.6 }); }
      else if (style % 3 == 1) { B(x, 'M0 -86L-13 -93V-78Z', t, { k: 1.2 }); B(x, 'M0 -86L13 -93V-78Z', t, { k: 1.2 }); E(x, 0, -86, 3.6, 3.6, dk(t)); }
      else { L(x, 'M-17 -92Q0 -82 17 -92', t, 5); E(x, 0, -84, 4.4, 4.4, 'y'); }
      return;
    }
    B(x, bp, t, { k: 4 });
    x.save(); x.clip(bp);
    if (style == 1) { R(x, -17, -76, 34, 46, 5, dk(u)); R(x, -17, -77, 32, 45, 5, u); L(x, 'M-14 -76L-19 -96M14 -76L19 -96', dk(u), 5.6); E(x, -11, -70, 2.6, 2.6, 'y'); E(x, 11, -70, 2.6, 2.6, 'y'); R(x, -8, -60, 16, 12, 3, dk(u), .5); }
    else if (style == 2) { for (const y of [-84, -70, -56]) R(x, -34, y, 68, 7, 0, 'w', .6); }
    else if (style == 3) { P(x, 'M-17 -90H17V-34H-17Z', 'w2'); P(x, 'M-16 -90H15V-34H-16Z', 'w'); R(x, -9, -62, 18, 13, 3, 'w2'); L(x, 'M-15 -90L-9 -100M15 -90L9 -100', 'w2', 3.6); }
    else if (style == 4) { P(x, 'M0 -88L-14 -95V-79Z', dk(u)); P(x, 'M0 -88L14 -95V-79Z', dk(u)); P(x, 'M0 -88L-12 -93.6V-81Z', u); P(x, 'M0 -88L12 -93.6V-81Z', u); E(x, 0, -88, 4, 4, dk(u)); for (const y of [-72, -60, -48]) E(x, 0, y, 2.2, 2.2, 'w', .8); }
    else if (style == 5) { B(x, 'M-24 -96Q0 -82 24 -96L25 -87Q0 -72 -25 -87Z', u, { k: 1.6 }); B(x, 'M9 -84h11v25q-5.5 5 -11 0Z', u, { k: 1.6 }); }
    else { L(x, 'M-10 -96L0 -84L10 -96', dk(t), 4); E(x, 12, -70, 5, 5, 'w', .5); }
    x.restore();
  }
  // an arm hanging from the shoulder at 0, 0 (the paw near 0, 38); d: -1 left, 1 right
  function arm(x, sp, k, d) {
    const t = TOPS[k % TOPS.length], F = sp.f;
    if (sp.bird) { B(x, `M${-9 * d} -4Q${15 * d} -8 ${12 * d} 20Q${9 * d} 36 ${-3 * d} 43Q${-11 * d} 26 ${-9 * d} -4Z`, F, { sh: shd(sp, F), k: 2 }); L(x, `M${3 * d} 22Q${1 * d} 32 ${-2 * d} 38`, shd(sp, F), 1.8, .7); return; }
    if (sp.shell || sp.wide) { R(x, -8, -6, 16, 36, 8, shd(sp, F)); R(x, -8.6, -6.6, 15, 35, 7.5, F); B(x, ellP(0, 33, 9.6, 9.6), F, { k: 2 }); return; }
    R(x, -9.6, -7, 19.2, 32, 9.6, dk(t)); R(x, -10, -7.6, 18, 31, 9, t);
    E(x, -3, 0, 3, 8, 'w', .22);
    B(x, ellP(0, 33, 10, 10), F, { sh: shd(sp, F), k: 2.2 });
  }
  // a leg from the hip at 0, 0 to the foot at 0, 40
  function leg(x, sp, k, d) {
    const F = sp.f, u0 = TOPS[(k * 3 + 2) % TOPS.length], u = u0 == TOPS[k % TOPS.length] ? 'n' : u0;
    if (sp.bird) { L(x, 'M0 -2V33', 'o2', 6); B(x, `M-11 40Q-12 31 0 30Q12 31 ${11} 40Z`, 'o', { k: 1.4 }); return; }
    R(x, -9.4, -4, 18.8, 36, 8, shd(sp, F)); R(x, -10, -4.6, 17.6, 35, 8, F);
    if (!sp.shell && !sp.wide) { R(x, -11.4, -6, 22.8, 21, 7, dk(u)); R(x, -11.4, -6.6, 21.4, 20, 7, u); }
    B(x, `M${-13 + d * 2} 40Q${-14 + d * 2} 27 ${d * 2} 26Q${14 + d * 2} 27 ${13 + d * 2} 40Z`, sp.shell || sp.wide ? F : 'n2', { sh: sp.shell || sp.wide ? shd(sp, F) : 'n3', k: 1.6 });
  }
  // a tail from its root at 0, 0, reaching to the right (the rig turns it)
  function tail(x, sp) {
    const F = sp.f, t = sp.t;
    if (t == 'cat') { L(x, 'M0 0Q22 4 26 -16Q28 -30 20 -36', shd(sp, F), 11); L(x, 'M0 -1Q21 3 25 -16Q27 -29 20 -36', F, 8.4); }
    if (t == 'thin') L(x, 'M0 0Q20 6 28 -8Q34 -20 28 -28', sp.f == 'e' && sp.big ? 'p' : shd(sp, F), 4.4);
    if (t == 'dog') { L(x, 'M0 0Q14 -4 18 -22', shd(sp, F), 11); L(x, 'M0 -1Q13 -5 17 -22', F, 8.4); }
    if (t == 'fox') { B(x, 'M0 4Q26 12 38 -8Q44 -26 34 -40Q16 -30 6 -12Q0 -6 0 4Z', F, { k: 2.6 }); B(x, 'M34 -40Q44 -28 39 -12Q30 -18 27 -30Z', 'w', { sh: 'w2', k: 1.6 }); }
    if (t == 'puff') B(x, ellP(8, -2, 11, 11), sp.f == 'n' ? 'n1' : 'w', { sh: sp.f == 'n' ? 'n' : 'w3', k: 2 });
    if (t == 'curl') L(x, 'M0 0Q12 2 12 -8Q12 -16 4 -14Q-2 -10 6 -6', 'p2', 4.4);
    if (t == 'tuft' || t == 'hair') { if (t == 'tuft') { L(x, 'M0 0Q20 2 26 -20', shd(sp, F), 5.6); B(x, ellP(27, -25, 8, 10, .3), sp.mane ? 'n' : 'n3', { k: 1.6 }); } else B(x, 'M0 -4Q18 -8 22 10Q24 30 14 44Q8 24 4 12Q0 6 0 -4Z', sp.hair, { sh: 'k2', k: 2 }); }
    if (t == 'duck') B(x, 'M0 4Q14 4 22 -12Q10 -12 0 -6Z', F, { sh: shd(sp, F), k: 1.6 });
    if (t == 'stub') B(x, 'M0 4Q12 4 18 -4Q8 -6 0 -4Z', F, { k: 1.4 });
  }
  // the customers with a body of their own: a crab, a fish, a bee, a butterfly (one sprite for the body, arms as claws, fins or wings)
  function oddBody(x, sp) {
    if (sp.crab) { for (const d of [-1, 1]) for (let i = 0; i < 3; i++) L(x, `M${d * (20 + i * 5)} -40Q${d * (40 + i * 6)} ${-36 + i * 6} ${d * (38 + i * 8)} ${-6 + i * 2}`, 'r2', 6); B(x, ellP(0, -62, 46, 34), 'r', { k: 4 }); E(x, -16, -76, 16, 9, 'w', .22, -.4); for (const [a, b] of [[-22, -50], [0, -44], [22, -50]]) E(x, a, b, 3, 2, 'r2', .6); }
    if (sp.fish) { B(x, 'M-34 -74Q-58 -100 -62 -70Q-64 -44 -36 -62Z', 'c2', { sh: 'c3', k: 2 }); B(x, ellP(0, -70, 42, 34), 'c', { k: 4 }); x.save(); x.clip(ellP(0, -70, 42, 34)); E(x, 4, -52, 34, 14, 'c1', .8); for (const [a, b] of [[-18, -76], [-4, -84], [-6, -66]]) L(x, `M${a} ${b}q5 5 0 10`, 'c2', 2, .6); x.restore(); B(x, 'M-8 -102Q6 -120 20 -100Z', 'c2', { k: 1.6 }); }
    if (sp.fly) { const b = sp.fly == 1; B(x, ellP(0, -66, b ? 30 : 15, b ? 32 : 34), sp.f, { k: 3 }); if (b) { x.save(); x.clip(ellP(0, -66, 30, 32)); for (const y of [-80, -60, -42]) R(x, -32, y, 64, 9, 0, 'k2'); x.restore(); } }
  }
  function oddArm(x, sp, d) {
    if (sp.crab) { L(x, `M0 0Q${d * 8} -14 ${d * 6} -26`, 'r2', 9); B(x, `M${d * -6} -26Q${d * -8} -50 ${d * 10} -52Q${d * 22} -44 ${d * 18} -30Q${d * 10} -20 ${d * -6} -26Z`, 'r', { k: 2.4 }); P(x, `M${d * 6} -52L${d * 9} -36L${d * 14} -50Z`, 'r3'); }
    if (sp.fish) B(x, `M0 -4Q${d * 26} -8 ${d * 30} 16Q${d * 12} 14 0 8Z`, 'c2', { sh: 'c3', k: 2 });
    if (sp.fly == 1) { B(x, ellP(d * 16, -22, 22, 30, d * .5), 'w', { sh: 'c1', k: 2 }); }
    if (sp.fly == 2) { B(x, ellP(d * 26, -26, 28, 30, d * .3), 'v', { k: 3 }); B(x, ellP(d * 20, 12, 20, 20, d * -.3), 'p', { k: 2.4 }); E(x, d * 28, -28, 10, 11, 'y1', .9); E(x, d * 20, 12, 7, 7, 'w', .7); }
  }

  /* ---- a look: the sprites of one animal in one outfit at one size, made once and shared ---- */
  const LOOKS = new Map();
  function look(who, k, px) {
    const sp = spec(who), s = Math.max(.3, Math.round(px / 200 * 8) / 8), key = who + '|' + (k % 48) + '|' + s;
    if (LOOKS.has(key)) return LOOKS.get(key);
    const hw = sp.hw || 38, hh = sp.hh || 34, odd = sp.crab || sp.fish || sp.fly, o = { sp, s, hw, hh, odd };
    const hcy = odd ? (sp.fly ? -112 : -70) : -126; // the head's middle
    o.hcy = hcy;
    if (odd) {
      o.body = sprite(s, -70, -124, 70, 2, x => oddBody(x, sp));
      o.arm = [-1, 1].map(d => sprite(s, -62, -62, 62, 46, x => oddArm(x, sp, d)));
      if (sp.fly) { o.head = sprite(s, -60, -70, 60, 60, x => { headBack(x, sp, 24, 22); headFront(x, sp, 24, 22); }); o.hw = 24; o.hh = 22; }
    } else {
      o.body = sprite(s, -46, -106, 46, -28, x => torso(x, sp, k));
      o.arm = [-1, 1].map(d => sprite(s, -16, -12, 16, 48, x => arm(x, sp, k, d)));
      o.leg = [-1, 1].map(d => sprite(s, -18, -8, 18, 42, x => leg(x, sp, k, d)));
      if (sp.t) o.tail = sprite(s, -8, -48, 50, 50, x => tail(x, sp));
      o.back = sprite(s, -84, -84, 84, 70, x => headBack(x, sp, hw, hh));
      o.head = sprite(s, -60, -56, 60, 56, x => headFront(x, sp, hw, hh));
      o.muz = sprite(s, -30, -8, 30, 50, x => muzzle(x, sp, hw, hh));
    }
    o.shadow = sprite(s, -50, -12, 50, 12, x => { x.fillStyle = rg(x, 0, 0, 2, 46, [0, css('k', .3), 1, css('k', 0)]); x.save(); x.scale(1, .22); x.beginPath(); x.arc(0, 0, 46, 0, TAU); x.fill(); x.restore(); });
    if (LOOKS.size > 40) LOOKS.clear();
    LOOKS.set(key, o);
    return o;
  }

  /* ---- the rig ---- */
  const CH = ['by', 'rot', 'sx', 'sy', 'hr', 'hy', 'al', 'ar', 'l0', 'l1', 'tl', 'eo', 'mo', 'lx', 'ly'];
  // the pose's targets at its time t into T. q: the size of the swings (smaller when calm), bq: the bounces (none when calm)
  function pose(T, p, t, v, ph, q, bq) {
    const br = Math.sin(t * 2.3);
    T.by = 0; T.rot = 0; T.sx = 1 - .012 * br * q; T.sy = 1 + .02 * br * q; T.hr = .02 * Math.sin(t * .9) * q; T.hy = .8 * br * q;
    T.al = T.ar = .1 + .04 * Math.sin(t * 2.3 + 1) * q; T.l0 = T.l1 = 0; T.tl = .16 * Math.sin(t * 1.7) * q; T.eo = 1; T.mo = 0; T.lx = T.ly = 0;
    if (p == 'walk') {
      const sw = Math.sin(ph), a = Math.abs(Math.cos(ph));
      T.by = -4.5 * a * bq; T.rot = .05 * v; T.l0 = .5 * sw * q; T.l1 = -.5 * sw * q; T.al = .14 - .55 * sw * q; T.ar = .14 + .55 * sw * q;
      T.hr = .04 * v + .03 * Math.sin(ph * 2) * q; T.lx = v * .9; T.tl = .3 * Math.sin(ph + .6) * q; T.hy = 1.4 * a * bq;
    } else if (p == 'think') { T.ar = -2.3; T.hr = -.1; T.lx = -.5; T.ly = -.7; T.mo = .15; }
    else if (p == 'tap') { T.l1 = -.3 * Math.max(0, Math.sin(t * 9)) * (q > .5 ? 1 : 0); T.al = .62; T.ar = .62; T.hr = .09; T.ly = .5; T.mo = -.6; T.sy *= .985; }
    else if (p == 'happy') { T.by = -11 * Math.abs(Math.sin(t * 6.5)) * bq; T.al = 2.5 + .3 * Math.sin(t * 13) * q; T.ar = 2.5 + .3 * Math.sin(t * 13 + 1.4) * q; T.eo = -1; T.mo = 1; T.hr = .06 * Math.sin(t * 6.5) * q; T.tl = .5 * Math.sin(t * 11) * q; T.hy = -1.5; }
    else if (p == 'eat') { const c = Math.sin(t * 11); T.ar = -2.36 - .1 * c * q; T.mo = .55 + .45 * c; T.eo = -1; T.hr = .04 * c * q; T.al = .2; T.tl = .3 * Math.sin(t * 6) * q; }
    else if (p == 'drink') { T.ar = -2.5; T.hr = -.2; T.eo = -1; T.mo = .3; T.al = .2; T.hy = -1; }
    else if (p == 'wave') { T.ar = 2.6 + .42 * Math.sin(t * 11) * (q > .5 ? 1 : .4); T.mo = 1; T.eo = -1; T.hr = .08; T.al = .18; }
    else if (p == 'huh') { T.hr = .2; T.ly = .8; T.mo = -.3; T.al = .3; T.ar = -2.5; T.sy *= .98; }
    else if (p == 'idle') { T.ly = .25; }
  }
  const calmNow = () => (typeof JFX != 'undefined' ? JFX.calm() : false);
  function rig(who, k = 0, px = 200) {
    const Lk = look(who, k >>> 0, px), sp = Lk.sp;
    const s = { pose: 'idle', v: 0, t: hs(k, 3) * 6, pt: 0, ph: 0, bt: 1 + hs(k, 5) * 3, bk: 0, bn: 0, sq: 0, sqv: 0, calm: false, held: null, hs: 1, lx: 0, ly: 0, look: 0 };
    const T = {}, C = {};
    for (const c of CH) T[c] = C[c] = 0;
    C.sx = C.sy = C.eo = 1;
    const r = {
      who, k, sp, Lk,
      get pose() { return s.pose; },
      set(p, v = 0) { if (p != s.pose) { s.pose = p; s.pt = 0; } s.v = v; return r; },
      hold(c, sc = 1) { s.held = c || null; s.hs = sc; return r; },
      look(x = 0, y = 0, sec = 1.2) { s.lx = x; s.ly = y; s.look = sec; return r; },
      land(k2 = .6) { s.sqv += (s.calm ? 4 : 9) * k2; return r; },
      update(dt, calm) {
        dt = Math.max(0, Math.min(.1, dt || 0));
        const cm = s.calm = calm == null ? calmNow() : !!calm, q = cm ? .35 : 1, bq = cm ? 0 : 1;
        s.t += dt; s.pt += dt; s.look -= dt;
        if (s.pose == 'walk') s.ph += dt * 9.5 * (cm ? .8 : 1);
        const K = 260, D = cm ? 32 : 12;
        for (let u = dt; u > 1e-6; u -= 1 / 60) { const h = Math.min(u, 1 / 60); s.sqv += (-K * s.sq - D * s.sqv) * h; s.sq = Math.max(-.5, Math.min(.8, s.sq + s.sqv * h)); }
        if (s.bk > 0) s.bk = Math.max(0, s.bk - dt);
        else if ((s.bt -= dt) <= 0) { s.bk = .15; s.bn++; s.bt = hs(s.bn, k) < .2 ? .25 : 1.8 + hs(s.bn + 50, k) * 3.2; }
        pose(T, s.pose, s.t, s.v, s.ph, q, bq);
        if (s.look > 0) { T.lx = s.lx; T.ly = s.ly; }
        const e = cm ? 1 : 1 - Math.exp(-dt * 13);
        for (const c of CH) C[c] += (T[c] - C[c]) * e;
        return r;
      },
      // the customer with its feet at (x, y), h pixels tall; o: alpha, flip, sc (a squash [sx, sy] about the feet)
      draw(ctx, x, y, h, o = {}) {
        const u = h / 200, S2 = Lk.s, sq = s.sq, sx = C.sx * (1 + .14 * sq), sy = C.sy * (1 - .2 * sq), a0 = ctx.globalAlpha, sc = (sp.sc || 1);
        const st = (p, px2 = 0, py = 0) => ctx.drawImage(p.c, p.x + px2, p.y + py, p.w, p.h);
        if (o.alpha != null) ctx.globalAlpha = a0 * o.alpha;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(u * sc * (o.flip ? -1 : 1), u * sc);
        if (!o.noShadow) { const k2 = sp.fly || sp.fish ? .6 : 1 - Math.min(.5, -C.by / 30); ctx.save(); ctx.scale(k2, k2); st(Lk.shadow); ctx.restore(); }
        const fl = sp.fly || sp.fish ? -16 + 5 * Math.sin(s.t * 2.2) * (s.calm ? 0 : 1) : 0; // the flyers and the fish hover
        ctx.translate(0, C.by + fl);
        ctx.rotate(C.rot);
        ctx.scale(sx, sy);
        const limb = (p, px2, py, a) => { ctx.save(); ctx.translate(px2, py); ctx.rotate(a); st(p); ctx.restore(); };
        const hx = 0, hy = Lk.hcy + C.hy;
        let paw = null;
        if (Lk.odd) {
          const fa = sp.fly ? Math.sin(s.t * (s.calm ? 3 : 22)) * .5 : 0, ay = sp.crab ? -70 : sp.fish ? -60 : -70, ax = sp.crab ? 40 : sp.fish ? 30 : 10;
          if (sp.fly) { limb(Lk.arm[0], -ax, ay, fa); limb(Lk.arm[1], ax, ay, -fa); }
          st(Lk.body);
          if (!sp.fly) { const wl = sp.crab ? Math.min(1.2, C.al * .5) : C.al * .4, wr = sp.crab ? Math.min(1.2, C.ar * .5) : C.ar * .4; limb(Lk.arm[0], -ax, ay, wl); limb(Lk.arm[1], ax, ay, -wr); if (sp.crab) paw = [ax + Math.sin(wr) * 40 + 8, ay - Math.cos(wr) * 40]; else paw = [ax + 22, ay + 4]; }
          else { ctx.save(); ctx.translate(0, hy); ctx.rotate(C.hr); st(Lk.head); ctx.restore(); paw = [26, -70]; }
        } else {
          if (Lk.tail) limb(Lk.tail, 16, -46, -.5 + C.tl);
          limb(Lk.leg[0], -12, -40, C.l0); limb(Lk.leg[1], 12, -40, C.l1);
          st(Lk.body);
          const sh = sp.bird ? 25 : 24;
          limb(Lk.arm[0], -sh, -84, C.al);
          // the head: ears behind, the head, the muzzle a little ahead of the turn
          ctx.save(); ctx.translate(hx, -94); ctx.rotate(C.hr); ctx.translate(0, hy + 94);
          st(Lk.back, C.lx * -1.2, 0); st(Lk.head); st(Lk.muz, C.lx * 3.2, C.ly * 1.6 + (sp.beak && C.mo > .3 ? -1 : 0));
          ctx.restore();
          limb(Lk.arm[1], sh, -84, -C.ar);
          paw = [sh + Math.sin(C.ar) * 36, -84 + Math.cos(C.ar) * 36];
        }
        // the face, drawn as shapes
        {
          ctx.save();
          if (Lk.odd && !sp.fly) ctx.translate(0, Lk.hcy); else { ctx.translate(0, -94); ctx.rotate(C.hr); ctx.translate(0, hy + 94); }
          face(ctx, Lk, C, s);
          ctx.restore();
        }
        if (s.held && paw) { const hsz = 58 * s.hs; ctx.drawImage(s.held, paw[0] - hsz / 2, paw[1] - hsz * .8, hsz, hsz); }
        ctx.restore();
        ctx.globalAlpha = a0;
      },
    };
    return r;
  }
  // eyes and mouth in head units (the head's middle at 0, 0)
  function face(x, Lk, C, s) {
    const sp = Lk.sp, hw = Lk.odd && !sp.fly ? 38 : Lk.hw, top = sp.e == 'frog';
    const ex = sp.discs ? 16 : sp.crab ? 15 : top ? 20 : sp.long ? 15 : hw * .4, ey = sp.crab ? -40 : top ? -Lk.hh + 2 : sp.fish ? -8 : sp.long ? -10 : -4;
    const er = sp.discs ? 6.6 : top ? 5.6 : 5.2, dx = C.lx * 2.6, dy = C.ly * 1.8;
    const blink = s.bk > 0 ? 1 - .92 * Math.sin(Math.PI * (1 - s.bk / .15)) : 1, open = C.eo;
    if (sp.crab) { x.strokeStyle = css('r2'); x.lineWidth = 5; x.lineCap = 'round'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * 13, -24); x.lineTo(d * ex, ey + 4); x.stroke(); E(x, d * ex, ey, 8.4, 8.4, 'w'); } }
    if (top || sp.fish) for (const d of [-1, 1]) E(x, d * ex, ey, er + 3.6, er + 3.6, 'w');
    x.fillStyle = css('k'); x.strokeStyle = css('k'); x.lineWidth = 3; x.lineCap = 'round';
    for (const d of [-1, 1]) {
      const cx = d * ex + dx, cy = ey + dy;
      if (open < 0) { x.beginPath(); x.arc(cx, cy + 2.4, er * .92, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
      else { x.beginPath(); x.ellipse(cx, cy, er, Math.max(.5, er * 1.12 * blink * Math.min(1, open)), 0, 0, TAU); x.fill(); if (blink > .5) { x.fillStyle = css('w'); x.beginPath(); x.arc(cx - er * .32, cy - er * .4, er * .34, 0, TAU); x.fill(); x.fillStyle = css('k'); } }
    }
    if (C.mo < -.2 && !sp.fly && !sp.fish && !sp.crab) { x.lineWidth = 2.4; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * (ex - 5) + dx, ey - er - 6.4 + dy); x.lineTo(d * (ex + 5) + dx, ey - er - 4.6 + dy); x.stroke(); } }
    // the mouth: mo -1 a little frown, 0 a smile, 1 open wide
    const mo = C.mo, mx2 = dx * 1.2, my = (sp.beak ? (sp.beak == 'duck' ? 19 : 18) : sp.snout ? 24 : sp.trunk ? 6 : sp.long ? 27 : sp.wide ? 12 : sp.crab ? -12 : sp.fish ? 12 : sp.fly ? 9 : sp.shell ? 14 : 17) + dy * .6;
    const mw = sp.wide ? 20 : sp.crab ? 9 : sp.beak ? 5 : sp.trunk ? 0 : 7.5;
    if (sp.trunk) { if (mo > .3) { x.fillStyle = css('r3'); x.beginPath(); x.ellipse(mx2 + 14, 22, 5 * mo, 6 * mo, 0, 0, TAU); x.fill(); } return; }
    x.lineWidth = 2.6;
    if (mo > .3) {
      const h = (sp.beak ? 6 : 9) * mo;
      x.fillStyle = css(sp.beak ? 'o3' : 'r3'); x.beginPath(); x.moveTo(mx2 - mw, my); x.quadraticCurveTo(mx2, my + h * 2.1, mx2 + mw, my); x.quadraticCurveTo(mx2, my + 1.6, mx2 - mw, my); x.fill();
      if (!sp.beak && h > 5) { x.fillStyle = css('p2'); x.beginPath(); x.ellipse(mx2, my + h * .78, mw * .5, h * .34, 0, 0, TAU); x.fill(); }
    } else if (!sp.beak) { x.beginPath(); const c = mo < 0 ? -3.4 * -mo : 5.4; x.moveTo(mx2 - mw, my + (mo < 0 ? 2 : 0)); x.quadraticCurveTo(mx2, my + c + (mo < 0 ? 2 : 0), mx2 + mw, my + (mo < 0 ? 2 : 0)); x.stroke(); }
  }
  SNART.rig = rig;
  SNART.SP = SP;
  // a customer's picture: the animal from the middle up, waving or smiling. o: pose, t (seconds into it), bg (a role: a round patch)
  SNART.portrait = (c, who, k = 0, o = {}) => {
    const x = c.getContext && c.getContext('2d');
    if (!x) return;
    const w = c.width, h = c.height, r = rig(who, k, h * 1.5);
    x.clearRect(0, 0, w, h);
    if (o.bg) { x.fillStyle = css(o.bg); x.beginPath(); x.arc(w / 2, h / 2, Math.min(w, h) / 2, 0, TAU); x.fill(); x.save(); x.beginPath(); x.arc(w / 2, h / 2, Math.min(w, h) / 2, 0, TAU); x.clip(); }
    r.set(o.pose || 'idle');
    for (let i = 0; i < 20; i++) r.update(.05, false);
    if (o.pose == 'wave' || o.pose == 'happy') r.update(o.t || .12, false);
    const odd = r.Lk.odd, H = h * (o.full ? .92 : odd ? 1.25 : 1.55);
    r.draw(x, w / 2, o.full ? h * .97 : odd ? h * 1.1 : h * 1.62, H, { noShadow: !o.full });
    if (o.bg) x.restore();
  };
})();
