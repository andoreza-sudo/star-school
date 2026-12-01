/* ---------- Block Builder: the living world (HERO-BB) ----------
   What makes the block world feel alive, kept apart from the renderer (61-bb-gl.js, which has a size limit) and from the game's
   rules (60-blocks.js). It goes into games3.<VER>.js with them (tools/build.py PARTS). Everything here is drawn by code: no
   picture files, no copied art. Colours come from the --ill-* and --sc-* tokens (bbCol / bbRgb); the only numbers that look like
   colours are light tints (how much of red, green and blue a light keeps), not colours of things.
     BBH.sky(E)            the sky behind the scene, as markup: a gradient, a soft sun with a glow, drifting clouds, and the night
                           (stars, a moon) as a layer that fades in. The browser draws and moves it (CSS transforms and opacity
                           only). BBH.skySet(wrap, n) fades day (0) to night (1); BBH.skyTick(wrap, t) drifts the clouds
                           and breathes the glow (the game's loop calls it every third frame, never in calm mode).
     BBH.look(E, n)        the light for the time of day: the tints of shade and sun, the water colours, the haze
     BBH.around(w, type)   what stands round the 16 x 16 world, so it no longer ends in a hard edge: a shore that steps down into
                           the sea, the sea out to where it melts into the sky, a few far rocks (a sea of clouds for sky worlds)
     BBH.fx(E, FX)         puffs of dust and chips in the block's colour when a block lands or breaks (none in calm mode)
     BBH.thock(top, n)     the sound of a block landing: a soft knock and a note that climbs with each block built in a row
     BBH.pal(E, o)         the child's own pet (PETRIG, 59c-petrig.js) living in the world: it walks about, watches where the
                           child builds, cheers, hops out of the way, and jumps with hearts when it is tapped. With the My Pet
                           block placed it stays on that block. In calm mode it stands and breathes. */
const BBH = (() => {
  const rgb = t => bbRgb(t).map(v => v / 255);
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const calm = () => (typeof bbCalm == 'function' ? bbCalm() : false);

  /* ---- the sky ---- */
  const TOPS = { sky: 'sky', sun: 'sky', lilac: 'lilac', peach: 'peach' };
  function sky(E) {
    const k = TOPS[E.sky[0]] || 'sky';
    const cl = [1, 2, 3, 4, 5].map(n => `<i class="bb-cl bb-c${n}"><b></b></i>`).join('');
    return `<div class="bb-sky bb-s-${k}" aria-hidden="true" style="background:linear-gradient(var(--sc-${E.sky[0]}),var(--sc-${E.sky[1]}))">` +
      `<i class="bb-sk1"></i><i class="bb-sun"><b></b></i><i class="bb-ng"><i class="bb-st"></i><i class="bb-st bb-st2"></i><i class="bb-moon"></i></i>` +
      `<i class="bb-dk"></i>${cl}</div>`;
  }
  function skySet(wrap, n) {
    const s = wrap && wrap.querySelector('.bb-sky');
    if (!s) return;
    const q = c => s.querySelector(c);
    q('.bb-ng').style.opacity = n.toFixed(3);
    q('.bb-dk').style.opacity = (Math.sin(Math.PI * n) * .9).toFixed(3);
    q('.bb-sun').style.opacity = (1 - n).toFixed(3);
    s.classList.toggle('bb-night', n > .5);
  }

  // the clouds drift, the sun's glow and half the stars breathe: called from the game's frame loop (t seconds), never in calm mode
  const DRIFT = [[110, .53], [150, .26], [130, .19], [170, .9], [120, .68]]; // a cloud: seconds to cross, where it starts (0..1)
  function skyTick(wrap, t) {
    let k = wrap._sky;
    if (!k) { const s = wrap.querySelector('.bb-sky'); if (!s) return; k = wrap._sky = { cl: [...s.querySelectorAll('.bb-cl')], glow: s.querySelector('.bb-sun b'), st: s.querySelector('.bb-st2') }; }
    k.cl.forEach((e, n) => { const d = DRIFT[n % DRIFT.length]; e.style.transform = 'translateX(' + (((t / d[0] + d[1]) % 1) * 620).toFixed(1) + '%)'; });
    if (k.glow) { const g = .5 + .5 * Math.sin(t * .9); k.glow.style.transform = 'scale(' + (1 + .14 * g).toFixed(3) + ')'; k.glow.style.opacity = (.45 - .15 * g).toFixed(3); }
    if (k.st) k.st.style.opacity = (.55 + .3 * Math.sin(t * 2)).toFixed(3);
  }

  /* ---- the light of the time of day (n: 0 day .. 1 night; in between the sun goes down warm) ---- */
  const DAY = [[.8, .87, 1.06], [1.05, 1.02, .97]], NIGHT = [[.36, .4, .76], [.54, .56, .88]];
  function look(E, n) {
    const d = Math.sin(Math.PI * n), sh = mix(DAY[0], NIGHT[0], n), su = mix(DAY[1], NIGHT[1], n);
    su[0] += .2 * d; su[2] -= .1 * d; sh[0] += .06 * d;
    const icy = E.sky[0] == 'lilac', dim = mix([1, 1, 1], [.42, .46, .82], n);
    const near = mix(rgb('aqua'), rgb(icy ? 'aqua-1' : 'blue-1'), icy ? .55 : .3).map((v, i) => v * dim[i]);
    const far = mix(rgb('blue'), rgb(icy ? 'blue-1' : 'blue-2'), icy ? .5 : .12).map((v, i) => v * dim[i]);
    return { tint: [sh, su, mix([1, 1, 1], [.56, .56, .84], n), mix(rgb('yellow'), rgb('orange-1'), .5)], water: [near, far], fog: mix(rgb('sc:' + E.sky[1]), rgb('sc:night-1'), n) };
  }

  /* ---- round the world: a shore, the sea, far rocks (one mesh, made once; the format of a chunk: 8 numbers a corner) ---- */
  const NAT = { 1: 1, 2: 1, 3: 1, 9: 1, 11: 1 }; // grass, dirt, stone, sand, snow: the ground a shore grows from
  function around(w, type) {
    const o = { v: [], i: [] }, t = { v: [], i: [] }, s = BB3.sun;
    const quad = (m, P, tile, lit, al, kind) => {
      const b = m.v.length / 8;
      P.forEach(([X, Y, Z], q) => { const uv = bbGlUV(tile, [0, 1, 1, 0][q], [0, 0, 1, 1][q]); m.v.push(X, Y, Z, uv[0], uv[1], lit, al, kind); });
      m.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    const flat = (m, x0, y0, x1, y1, z, al, kind, tile) => quad(m, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], tile || 0, 1, al, kind);
    // the sea is a grid of cells (the shader works its colour, ripples and fade out for each corner), out to where it has faded
    const L = 28, grid = (z, kind, st, tile, hole) => { for (let y = -L; y < BD + L; y += st) for (let x = -L; x < BW + L; x += st) if (!hole || x < 0 || y < 0 || x >= BW || y >= BD) flat(t, x, y, x + st, y + st, z, 1, kind, tile); };
    if (type == 'sky') { // a sea of clouds far under the islands
      grid(-2.4, 6, 4, 0, 0);
      return { m: { o, t }, sea: 0 };
    }
    // the sea bed under the world (seen through its water), then the sea round it (a hole where the world is)
    flat(o, -4, -4, BW + 4, BD + 4, .02, 1, 7);
    // the ground of an edge column: how many natural blocks from the bottom, and what its top is made of
    const nat = (i, j) => { let k = 0; while (k < BH && NAT[w[bbI(i, j, k)]]) k++; return [k, k ? w[bbI(i, j, k - 1)] : 0]; };
    const r = rng(BW * 7 + (type ? type.length : 0)), p0 = r() * 6, cols = new Map(), key = (x, y) => (y + 8) * 64 + x + 8;
    for (let y = -4; y < BD + 4; y++) for (let x = -4; x < BW + 4; x++) {
      if (x >= 0 && y >= 0 && x < BW && y < BD) continue;
      const ex = Math.max(0, Math.min(BW - 1, x)), ey = Math.max(0, Math.min(BD - 1, y)), d = Math.hypot(x - ex, y - ey), [h0, v0] = nat(ex, ey);
      // a slow wave along the edge, so the shore comes and goes in long stretches (not a block here and there)
      const n1 = .5 + .5 * Math.sin(x * .55 + y * .8 + p0), n2 = .5 + .5 * Math.sin(x * .9 - y * .6 + p0 * 2);
      const h = Math.min(BH - 2, Math.floor(h0 + .9 - (d - 1) * (1.05 + n2 * .5) - n1 * 1.15));
      if (h >= 1) cols.set(key(x, y), [h, h == 1 && type != 'snow' && type != 'mountain' ? 9 : v0]);
    }
    // a few rocks far out in the sea, each with a green top
    for (let n = 0; n < 5; n++) {
      const a = n * 1.31 + r() * .6, q = 15 + r() * 7, x = Math.round(8 + Math.cos(a) * q), y = Math.round(8 + Math.sin(a) * q), h = 2 + Math.floor(r() * 2);
      for (const [dx, dy, dh] of [[0, 0, h], [1, 0, h - 1], [0, 1, Math.max(1, h - 1)], [-1, 0, h - 2]]) if (dh >= 1) cols.set(key(x + dx, y + dy), [dh, dh > 1 ? (type == 'snow' ? 11 : type == 'desert' || type == 'beach' ? 9 : 1) : 3]);
    }
    const hAt = (x, y) => {
      if (x >= 0 && y >= 0 && x < BW && y < BD) { let k = BH; while (k > 0 && !bbOpaque(w[bbI(x, y, k - 1)])) k--; return k; }
      const c = cols.get(key(x, y));
      return c ? c[0] : 0;
    };
    for (const [kk, [h, v]] of cols) {
      const x = kk % 64 - 8, y = Math.floor(kk / 64) - 8;
      quad(o, [[x, y, h], [x + 1, y, h], [x + 1, y + 1, h], [x, y + 1, h]], 2 * v, .6 + .5 * s[2], 1, 0);
      for (const [nx, ny] of BB_D4) {
        const hn = hAt(x + nx, y + ny), lit = .58 + .5 * Math.max(0, nx * s[0] + ny * s[1]);
        for (let z = Math.max(0, hn); z < h; z++) {
          const vv = z == h - 1 ? v : v == 9 || v == 3 ? v : z < h - 3 ? 3 : 2;
          const [a, b] = nx == 1 ? [[x + 1, y], [x + 1, y + 1]] : nx == -1 ? [[x, y + 1], [x, y]] : ny == 1 ? [[x + 1, y + 1], [x, y + 1]] : [[x, y], [x + 1, y]];
          quad(o, [[a[0], a[1], z + 1], [b[0], b[1], z + 1], [b[0], b[1], z], [a[0], a[1], z]], 2 * vv + 1, lit, 1, 0);
        }
      }
    }
    // the sea: cells of 1 near the world (a corner that touches the shore or the world's land is pale: shallows), of 4 far out
    const land = (x, y) => hAt(x, y) >= 1, pale = (x, y) => (land(x, y) || land(x - 1, y) || land(x, y - 1) || land(x - 1, y - 1) ? 1 : 0);
    const cell = (x, y, st, near) => {
      const b = t.v.length / 8;
      [[x, y], [x + st, y], [x + st, y + st], [x, y + st]].forEach(([X, Y], q) => { const uv = bbGlUV(1, [0, 1, 1, 0][q], [0, 0, 1, 1][q]); t.v.push(X, Y, .88, uv[0], uv[1], near ? pale(X, Y) : 0, 1, 5); });
      t.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    for (let y = -L; y < BD + L; y += 4) for (let x = -L; x < BW + L; x += 4) {
      if (x >= -4 && y >= -4 && x < BW + 4 && y < BD + 4) { for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) if (x + a < 0 || y + b < 0 || x + a >= BW || y + b >= BD) cell(x + a, y + b, 1, 1); }
      else cell(x, y, 4, 0);
    }
    return { m: { o, t }, sea: 1 };
  }

  /* ---- dust and chips (drawn on the 2D canvas over the scene; canvas px) ---- */
  function fx(E, FX) {
    const add = p => { if (FX.parts.length < 90) FX.parts.push(p); };
    const cols = v => { const B = BLOCKS[v]; if (!B || B.deco) return [bbCol('green'), bbCol('green-2')]; const f = bbFlat3(v); return [f[0], f[1], f[2]]; };
    return {
      // a block landed on cell (i, j, k): a ring of dust along the ground and a few chips
      land(i, j, k, v, few) {
        if (calm()) return;
        const A = E.a(), c = E.proj(i + .5, j + .5, k), cs = cols(v);
        for (let n = 0; n < (few ? 3 : 7); n++) {
          const a = n / (few ? 3 : 7) * 6.283 + Math.random() * .6, p = E.proj(i + .5 + Math.cos(a) * .55, j + .5 + Math.sin(a) * .55, k);
          add({ x: p[0], y: p[1], vx: (p[0] - c[0]) * .2, vy: (p[1] - c[1]) * .2 - A * .012, l: .34 + Math.random() * .16, l0: .5, dust: 1, s: A * (.2 + Math.random() * .12) });
        }
        for (let n = 0; n < (few ? 1 : 6); n++) add({ x: c[0] + (Math.random() - .5) * A * .7, y: c[1] - A * .3, vx: (Math.random() - .5) * A * .22, vy: -A * (.16 + Math.random() * .16), l: .45 + Math.random() * .2, c: cs[n % cs.length], s: A * (.1 + Math.random() * .07), rot: Math.random() * 6, vr: (Math.random() - .5) * 14 });
      },
      // a block broke: chips fly out in its colours, a little dust
      burst(i, j, k, v) {
        if (calm()) return;
        const A = E.a(), c = E.proj(i + .5, j + .5, k + .5), cs = cols(v);
        for (let n = 0; n < 11; n++) {
          const a = n / 11 * 6.283 + Math.random() * .5, sp = A * (.14 + Math.random() * .2);
          add({ x: c[0] + Math.cos(a) * A * .25, y: c[1] + Math.sin(a) * A * .25, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .7 - A * .16, l: .5 + Math.random() * .3, c: cs[n % cs.length], s: A * (.11 + Math.random() * .1), rot: a, vr: (Math.random() - .5) * 16 });
        }
        for (let n = 0; n < 3; n++) add({ x: c[0] + (Math.random() - .5) * A * .5, y: c[1], vx: (Math.random() - .5) * A * .06, vy: -A * .03, l: .4, l0: .4, dust: 1, s: A * .3 });
      },
      hearts(x, y, n = 3) {
        if (calm()) n = 1;
        const A = E.a();
        for (let q = 0; q < n; q++) add({ x: x + (q - (n - 1) / 2) * A * .4, y: y - A * .2, vx: (q - (n - 1) / 2) * A * .02, vy: -A * (.05 + q * .012), l: .9 + q * .12, heart: 1, smoke: 1, s: A * (.6 + (q % 2) * .2) });
      },
      // draw a chip or a puff of dust (the screen draws its own older kinds); true when it was one of these
      draw(x, p) {
        if (p.dust) {
          const u = 1 - p.l / p.l0;
          x.globalAlpha = Math.max(0, .8 * (1 - u)); x.fillStyle = bbCol('white');
          x.beginPath(); x.arc(p.x, p.y, p.s * (.7 + u * 1.1), 0, 7); x.fill();
          return true;
        }
        if (p.rot == null) return false;
        const c = Math.cos(p.rot), s = Math.sin(p.rot), h = p.s / 2;
        x.globalAlpha = Math.min(1, p.l * 3);
        x.setTransform(c, s, -s, c, p.x, p.y);
        x.fillStyle = p.c; bbRR(x, -h, -h, p.s, p.s, p.s * .28); x.fill();
        x.fillStyle = bbA('white', .28); x.fillRect(-h * .6, -h * .7, p.s * .6, p.s * .22);
        x.setTransform(1, 0, 0, 1, 0, 0);
        return true;
      },
    };
  }

  /* ---- sounds (tone() and noise() are silent with Sound effects off) ---- */
  const COMBO = { n: 0, t: 0 };
  function thock(top, cells) {
    const now = performance.now();
    COMBO.n = now - COMBO.t < 1700 ? Math.min(14, COMBO.n + 1) : 0;
    COMBO.t = now;
    noise(.05, 0, .09, 1100, 320);
    tone(196 + top * 9, .1, 0, 'sine', .13, 118);
    if (typeof JFX != 'undefined' && JFX.note) JFX.note(COMBO.n, { vol: .05, d: .16, root: 67, t: .03, type: 'sine' });
    else tone(520 + COMBO.n * 40, .12, .03, 'sine', .06);
    if (cells > 3) { tone(784, .1, .1, 'sine', .07); tone(1047, .14, .17, 'sine', .07); }
    return COMBO.n;
  }
  function crack() { noise(.09, 0, .11, 2600, 500); tone(240, .08, 0, 'triangle', .08, 110); }
  function chirp() { tone(880, .07, 0, 'sine', .07, 1320); tone(1320, .09, .08, 'sine', .06, 1760); }

  /* ---- the child's pet in the world ----
     o: {goal: cells a blueprint needs (the pet keeps off those columns), redraw()}. P.step(dt, now) moves it; P.rig() gives the
     live picture for the 3D look ({c, x, y, z, gz, w, h, flip, fresh}); P.draw2(x) draws it on the 2D canvas. */
  const PX = 192, PH = 128, PS = 1.45; // the pet's canvas, its 200-unit box drawn that tall on it, and that box in blocks
  function pal(E, o = {}) {
    if (typeof PETRIG == 'undefined' || typeof document == 'undefined') return null;
    let rg = null;
    try { rg = PETRIG.make({ px: PH }); } catch (e) { rg = null; }
    if (!rg) return null;
    const cv = bbCanvas(PX), cx = cv.getContext('2d');
    const P = { x: 0, y: 0, z: 0, fx: 0, fy: 0, fz: 0, tx: 0, ty: 0, tz: 0, mv: 1, t: 1.2, dir: 1, hop: 0, home: -1, mood: 0, eye: null, tick: 0, sx: 0, sy: 0,
      g: { c: null, x: 0, y: 0, z: 0, gz: 0, w: PX / PH * PS, h: PX / PH * PS, flip: false, fresh: 0 } };
    const keep = new Set();
    if (o.goal) for (const n of o.goal.keys()) keep.add(n % (BW * BD));
    const free = (i, j) => i >= 0 && j >= 0 && i < BW && j < BD && !keep.has(j * BW + i);
    const stand = (i, j) => { // the height a pet can stand at on column (i, j), or -1 (water, lava, the top of the world, nothing there)
      if (!free(i, j)) return -1;
      const z = E.topZ(i, j), u = z > 0 ? E.get(i, j, z - 1) : 0;
      return z > 0 && z < BH - 1 && u != 10 && u != 21 ? z : -1;
    };
    const put = (i, j, z) => { P.x = P.fx = P.tx = i; P.y = P.fy = P.ty = j; P.z = P.fz = P.tz = z; P.mv = 1; };
    // a place to start: near the middle (or beside the build), on the ground
    P.spawn = () => {
      const c = o.goal ? [E.F[0] + 2.5, E.F[1] + 2.5] : [BW / 2 + 3, BD / 2 + 3]; // in front, where the child sees it
      let best = null, bd = 1e9;
      for (let j = 0; j < BD; j++) for (let i = 0; i < BW; i++) {
        const z = stand(i, j);
        if (z < 0) continue;
        let d = Math.hypot(i + .5 - c[0], j + .5 - c[1]) + Math.abs(z - E.F[2]) * .6;
        if (d >= bd) continue;
        // not behind a tree or a wall: the block the eye meets on the way to the pet should be the one it stands on
        try { const p = E.proj(i + .5, j + .5, z + .4), h = E.hit(p[0], p[1]); if (h && (h.i != i || h.j != j)) d += 6; } catch (e) {}
        if (d < bd) { bd = d; best = [i, j, z]; }
      }
      if (best) put(...best);
      P.ok = !!best;
    };
    const go = (i, j, z, jump) => {
      const p0 = E.proj(P.x + .5, P.y + .5, P.z), p1 = E.proj(i + .5, j + .5, z);
      if (Math.abs(p1[0] - p0[0]) > 1) P.dir = Math.sign(p1[0] - p0[0]);
      Object.assign(P, { fx: P.x, fy: P.y, fz: P.z, tx: i, ty: j, tz: z, mv: 0, hop: jump || z != Math.round(P.z) ? 1 : 0 });
      if (P.hop) rg.jump();
    };
    // the child built at (i, j): look there and cheer; standing in the way, hop off first
    P.built = (i, j, k) => {
      if (!P.ok) return;
      P.eye = [i, j, k]; P.mood = 1.1;
      rg.set('cheer'); rg.face('cheer', 1.1);
      if (Math.round(P.x) == i && Math.round(P.y) == j && P.home < 0) P.away();
    };
    P.away = () => {
      let best = null, bd = 4; // the neighbour nearest its own height (at most 3 up or down)
      for (const [dx, dy] of shuffle(BB_D4.concat([[1, 1], [-1, 1], [1, -1], [-1, -1]]))) {
        const i = Math.round(P.x) + dx, j = Math.round(P.y) + dy, z = stand(i, j);
        if (z >= 0 && Math.abs(z - P.z) < bd) { bd = Math.abs(z - P.z); best = [i, j, z]; }
      }
      if (best) go(best[0], best[1], best[2], 1); else P.z = E.topZ(Math.round(P.x), Math.round(P.y));
    };
    P.tap = () => { P.mood = 1.3; P.jump = .5; rg.jump(); rg.face('happy', 1.3); rg.set('cheer'); };
    P.step = (dt, now) => {
      if (!P.ok) { P.spawn(); if (!P.ok) return; }
      const still = calm();
      // the My Pet block: the pet lives on it
      let home = -1;
      if (E.petAt != null) home = E.petAt;
      if (home != P.home) { P.home = home; if (home >= 0) put(home % BW, Math.floor(home / BW) % BD, Math.floor(home / (BW * BD))); else P.spawn(); }
      if (P.jump > 0) P.jump = Math.max(0, P.jump - dt);
      if (P.mv < 1) {
        P.mv = Math.min(1, P.mv + dt / (P.hop ? .4 : .5));
        const k = P.mv, e = k * k * (3 - 2 * k);
        P.x = P.fx + (P.tx - P.fx) * e; P.y = P.fy + (P.ty - P.fy) * e; P.z = P.fz + (P.tz - P.fz) * e;
        if (P.mv >= 1) { if (P.hop) rg.land(.5); P.t = .5 + Math.random() * 1.6; }
        else if (!P.hop) rg.set('run', .55);
      } else if (home < 0) {
        const cz = stand(Math.round(P.x), Math.round(P.y));
        if (cz < 0 || cz > P.z + 1) P.away(); else if (cz != P.z) { if (cz > P.z) { P.z = cz; rg.land(.4); } else P.z = cz; } // built over: it hops out
        P.t -= dt;
        if (P.mood > 0) { P.mood -= dt; if (P.mood <= 0) rg.set('idle'); }
        else if (P.t <= 0 && !still) {
          P.t = .7 + Math.random() * 2;
          // a step: mostly toward where the child last built (it keeps the child company), never onto water
          const want = P.eye && Math.hypot(P.eye[0] - P.x, P.eye[1] - P.y) > 2.5 && Math.random() < .7 ? P.eye : null;
          let pickd = null, bd = 1e9;
          for (const [dx, dy] of shuffle(BB_D4.slice())) {
            const i = Math.round(P.x) + dx, j = Math.round(P.y) + dy, z = stand(i, j);
            if (z < 0 || Math.abs(z - P.z) > 1) continue;
            const d = want ? Math.hypot(want[0] - i, want[1] - j) : Math.random();
            if (d < bd) { bd = d; pickd = [i, j, z]; }
          }
          if (pickd && Math.random() < .8) go(...pickd); else rg.set('idle');
        } else if (P.mv >= 1 && P.mood <= 0) rg.set('idle');
      } else if (P.mood > 0) { P.mood -= dt; if (P.mood <= 0) rg.set('idle'); }
      if (P.eye) { const a = E.proj(P.x + .5, P.y + .5, P.z + .5), b = E.proj(P.eye[0] + .5, P.eye[1] + .5, P.eye[2] + .5), dx = (b[0] - a[0]) * P.dir; rg.look(Math.max(-1, Math.min(1, dx / (E.a() * 3))), Math.max(-1, Math.min(1, (b[1] - a[1]) / (E.a() * 3)))); }
      rg.update(dt);
      const up = (P.mv < 1 && P.hop ? Math.sin(P.mv * Math.PI) * .55 : 0) + (P.jump > 0 && !still ? Math.sin((1 - P.jump / .5) * Math.PI) * .5 : 0);
      P.up = up;
      const g = P.g;
      g.x = P.x; g.y = P.y; g.gz = P.mv < 1 ? Math.max(P.fz, P.tz) : P.z; g.z = P.z + up - (PX - 170) / PH * PS; g.flip = P.dir < 0;
      const p = E.proj(P.x + .5, P.y + .5, P.z + up + .5);
      P.sx = p[0]; P.sy = p[1];
      // the live picture for the 3D look: drawn again every other frame
      if (o.gl && rg.ready && (P.tick++ & 1) == 0) {
        cx.clearRect(0, 0, PX, PX);
        rg.draw(cx, PX / 2, 170, PH);
        g.c = cv; g.fresh = 1;
      }
    };
    // the 2D look: straight onto the canvas over the scene
    P.draw2 = x => {
      if (!P.ok || !rg.ready) return;
      const A = E.a(), p = E.proj(P.x + .5, P.y + .5, P.z + (P.up || 0)), gd = E.proj(P.x + .5, P.y + .5, P.g.gz);
      x.fillStyle = bbA('ink', .18); x.beginPath(); x.ellipse(gd[0], gd[1], A * .42, A * .18, 0, 0, 7); x.fill();
      rg.draw(x, p[0], p[1] + A * .1, A * 1.8, { flip: P.dir < 0 });
    };
    return P;
  }
  return { sky, skySet, skyTick, look, around, fx, thock, crack, chirp, pal, mix, rgb };
})();
