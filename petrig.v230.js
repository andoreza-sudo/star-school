/* Whistlestop petrig v230. BUILT by tools/build.py from 59c-petrig.js: never edit by hand.
   index.html v230 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v230.js. */
/* ---------- PETRIG: the child's own pet as an animated rig in the games (GFX-PET) ----------
   One rig for every Game Room game (Sky Hop's hopper and Hill Climb's driver now; Star Rally's driver next). The pet is the same
   drawing as on Home (petSVG in 17-pets-svg.js, the older pets of 17b-pet-age.js, the hat and toy of 17-wear.js), cut into its named
   parts: each part is drawn once into its own small canvas when the rig is made (no SVG work per frame), and a frame stamps the
   parts with 2D transforms (about 12 drawImage calls). Only the pet's own parts move: no new art, no new words.

   const rig = PETRIG.make(o)   a rig of the child's pet; o (all optional): kind, st (stage), age, hat, toy (markup or emoji; by
       default the child's S.wear, null for none), px (sprite pixels for the pet's 200-unit box: draw it at about this size;
       default 160), ink ([px, tone, mix]: a JFX.ink outline round each part but the face). Rigs of the same pet and size share
       their sprites, so a second rig (a ghost, a rival) costs nothing to make.
     rig.ready, rig.p     true / a promise once the sprites are made (draw() draws nothing before)
     rig.set(pose, v)     the pose, kept until the next set: 'idle' (breathing), 'run' (v: speed 0-1), 'jump' (rising; v: stretch
                          0-1), 'fall' (v: stretch 0-1), 'steer' (v: lean -1 left to 1 right), 'cheer' (a win), 'oops' (gentle,
                          then a smile). A new pose blends in over 0.14 s.
     rig.jump()           the take-off, once as the pet leaves the ground: a crouch springing into a stretch
     rig.land(k)          a landing squash, k 0-1 (how hard)
     rig.face(e, s)       the face for s seconds (default 1): 'idle', 'happy', 'determined', 'surprised', 'cheer', 'oops'.
                          Without one each pose has its own face. The eyes blink every 2-5 s (not while they are closed).
     rig.look(x, y)       where the eyes look (and the head turns a little), -1..1 each: x 1 = ahead (the way the pet faces), y 1 = down
     rig.update(dt, calm) moves the rig on dt seconds. calm (default JFX.calm(): calm mode or reduced motion): no bounce, wobble or
                          overshoot, and smaller swings; the blinks and the faces stay.
     rig.draw(ctx, x, y, h, o)  the pet with its feet at (x, y) in ctx's current space, its 200-unit box h tall. o: flip (faces
                          left), rot (radians about the feet: a vehicle's tilt), alpha, under (a 200 x 200 picture behind the pet that
                          moves with its body: a costume), flash (0-1: a white hit flash over it)
     rig.parts(fn)        for WebGL: fn(name, m, sprite) for each part in draw order, as of the last update; m = [a, b, c, d, e, f] the
                          part's 2D matrix in pet units (feet at (100, 184), y down), sprite = {x, y, w, h} its box in pet units.
                          With rig.atlas() each one is a GLX.bq quad (its corners are m applied to the box corners).
     rig.atlas()          {c, at: {name: [x, y, w, h]}}: every part and face sprite packed once into one canvas (a texture)
     rig.frames(list, px) a pre-rendered frame set: one canvas, a row of px-square cells; cell i is list[i] = [pose, seconds, v, face]
   The pose names, the faces and the calm rule are the whole contract: a game maps its own state onto them each frame. */
const PETRIG = (() => {
  const LOOKS = new Map(); // the sprites of a pet look (kind, stage, age, wearables, size), shared by its rigs
  // a face: [eyes from this mood, mouth from this mood, brows]; the happy eyes are closed arcs, so they never blink
  const FACES = { idle: ['idle', 'idle'], happy: ['happy', 'happy'], determined: ['idle', 'idle', 1], surprised: ['cheer', 'sleepy'], cheer: ['cheer', 'cheer'], oops: ['oops', 'oops'] };
  const SHUT = { happy: 1 };
  const POSE_FACE = { idle: 'idle', run: 'idle', jump: 'happy', fall: 'idle', steer: 'determined', cheer: 'cheer', oops: 'oops' };
  const TOP = { glow: 1, xl: 1, xr: 1, tail: 1, 'arm-l': 1, 'arm-r': 1, body: 1, head: 1 };
  const VB = [-40, -44, 280, 252]; // the box drawn round the 200-unit pet: wings, tails and hats may reach out of it
  const CH = ['by', 'rot', 'sx', 'sy', 'hr', 'hy', 'al', 'ar', 'wl', 'wr', 'tl', 'l0', 'l1'];
  const calmNow = () => (typeof JFX != 'undefined' ? JFX.calm() : !!(typeof S != 'undefined' && S.calm));
  const hash = i => Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;

  // the drawing for a mood, colours written in (they are CSS roles read from a hidden copy) and each named group marked data-p
  function resolved(kind, st, mood, o) {
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:200px;pointer-events:none';
    host.innerHTML = petSVG(kind, st, mood, o);
    document.body.appendChild(host);
    const svg = host.querySelector('svg'), els = [...svg.querySelectorAll('*')];
    const gone = els.filter(e => getComputedStyle(e).display == 'none' || e.classList.contains('pg-shadow'));
    for (const e of els) if (/^(path|circle|ellipse|rect|polygon|polyline|line|text)$/.test(e.tagName)) {
      const cs = getComputedStyle(e);
      if (e.getAttribute('fill') != 'none') e.setAttribute('fill', cs.fill);
      if (e.getAttribute('stroke') && e.getAttribute('stroke') != 'none') e.setAttribute('stroke', cs.stroke);
    }
    for (const e of els) { // only after every colour is read (the wearables' roles come from their class)
      const m = /\bp[gw]-([\w-]+)/.exec(e.getAttribute('class') || ''), o2 = /([-\d.]+)px ([-\d.]+)px/.exec(e.getAttribute('style') || '');
      if (m) e.setAttribute('data-p', m[1]);
      if (o2) e.setAttribute('data-o', o2[1] + ' ' + o2[2]);
      e.removeAttribute('class');
      e.removeAttribute('style');
    }
    gone.forEach(e => e.remove());
    host.remove();
    svg.removeAttribute('class');
    return svg;
  }
  const part = (svg, n) => svg.querySelector(`[data-p="${n}"]`);
  // one sprite: only the kept parts (minus the dropped ones inside them), drawn at s pixels a unit, cropped to what it covers
  function raster(svg, keep, drop, s, pad) {
    const c0 = svg.cloneNode(true), ks = keep.map(n => part(c0, n)).filter(Boolean);
    if (!ks.length) return Promise.resolve(null);
    for (const e of [...c0.querySelectorAll('*')]) {
      if (!c0.contains(e) || ks.some(k => e.contains(k))) continue; // a kept part, or holds one
      if (!ks.some(k => k.contains(e)) || drop.includes(e.getAttribute('data-p'))) e.remove(); // not in a kept part, or dropped from it
    }
    const W = Math.round(VB[2] * s), H = Math.round(VB[3] * s);
    c0.setAttribute('viewBox', VB.join(' '));
    c0.setAttribute('width', W);
    c0.setAttribute('height', H);
    return new Promise(ok => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = W;
        c.height = H;
        const x = c.getContext('2d');
        x.drawImage(img, 0, 0, W, H);
        ok(crop(c, s, pad));
      };
      img.onerror = () => ok(null);
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c0));
    });
  }
  // the smallest box round the drawn pixels (plus pad), as {c, x, y, w, h} with the box in pet units
  function crop(c, s, pad) {
    let d;
    try { d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; } catch (e) { return { c, x: VB[0], y: VB[1], w: VB[2], h: VB[3] }; }
    let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (let y = 0, i = 3; y < c.height; y++) for (let x = 0; x < c.width; x++, i += 4) if (d[i] > 6) {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    if (x1 < 0) return null;
    x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(c.width - 1, x1 + pad); y1 = Math.min(c.height - 1, y1 + pad);
    return cut(c, x0, y0, x1 - x0 + 1, y1 - y0 + 1, s, VB[0], VB[1]);
  }
  // a w x h piece of canvas c from (x0, y0); (bx, by): where c's corner is in pet units
  function cut(c, x0, y0, w, h, s, bx, by) {
    const o = document.createElement('canvas');
    o.width = w;
    o.height = h;
    o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, w, h);
    return { c: o, x: bx + x0 / s, y: by + y0 / s, w: w / s, h: h / s, s };
  }
  // an older pet that stands on legs (side view): the bottom of its body becomes two legs, split where the strip between them is
  // thinnest, each turning about its hip; the strip keeps a band above the cut, drawn behind the body, so a turned leg leaves no gap
  function legs(b) {
    const c = b.c, W = c.width, H = c.height, cy = Math.round(H * .74), ov = Math.round(H * .06), d = c.getContext('2d').getImageData(0, cy, W, H - cy).data;
    const col = new Array(W).fill(0);
    for (let i = 3, k = 0; i < d.length; i += 4, k++) if (d[i] > 100) col[k % W]++;
    let L = col.findIndex(v => v > 0), R = W - 1 - [...col].reverse().findIndex(v => v > 0);
    if (L < 0 || R - L < 8) return null;
    let sx = L + Math.round((R - L) * .3);
    for (let x = sx; x <= L + (R - L) * .7; x++) if (col[x] < col[sx]) sx = x;
    const leg = (x0, x1) => {
      let a = x1, z = x0;
      for (let x = x0; x < x1; x++) if (col[x]) { a = Math.min(a, x); z = Math.max(z, x); }
      const o = cut(c, x0, cy - ov, x1 - x0, H - cy + ov, b.s, b.x, b.y);
      o.hx = b.x + (a + z) / 2 / b.s;
      o.hy = b.y + cy / b.s;
      return o;
    };
    const out = [leg(0, sx), leg(sx, W)];
    const t = document.createElement('canvas');
    t.width = W;
    t.height = H;
    const x = t.getContext('2d');
    x.drawImage(c, 0, 0);
    x.clearRect(0, cy, W, H - cy);
    b.c = t;
    return out;
  }
  // the look: every sprite of a pet at one size, made once (async: the SVG pictures decode as images)
  function look(o) {
    const w = (typeof S != 'undefined' && S.wear) || {}, kind = o.kind || S.pet, st = o.st != null ? o.st : stage(S.stars);
    const hat = o.hat !== undefined ? o.hat || '' : wearOf(w.hat), toy = o.toy !== undefined ? o.toy || '' : wearOf(w.toy);
    const px = Math.max(24, Math.round(o.px || 160)), ink = o.ink || null;
    const key = [kind, st, o.age, px, ink, hat, toy].join('|');
    if (LOOKS.has(key)) return LOOKS.get(key);
    const L = { ok: false, spr: {}, piv: {}, order: [], faces: {}, front: true, s: px / 200 };
    LOOKS.set(key, L);
    const aged = typeof PET_AGED != 'undefined', want = typeof petAge == 'function' && (o.age != null ? o.age : petAge());
    L.p = (want && !aged && typeof partLoad == 'function' ? partLoad('petage') : Promise.resolve()).then(() => {
      const age = o.age != null ? o.age : petAge(), opt = { hat, toy, age }, s = L.s, pad = Math.ceil((ink ? ink[0] : 0) + 2);
      const moods = {};
      for (const m of ['idle', 'happy', 'cheer', 'oops', 'sleepy']) moods[m] = resolved(kind, st, m, opt);
      const base = moods.idle, fig = base.querySelector('[data-p="fig"]'), wrap = fig && fig.firstElementChild;
      // where a part turns: its transform-origin, through the older pets' scale about the feet when there is one
      let tx = 0, ty = 0, sc = 1;
      if (wrap && !wrap.getAttribute('data-p') && wrap.getAttribute('transform')) {
        const t = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)\s*scale\(([-\d.]+)/.exec(wrap.getAttribute('transform'));
        if (t) { tx = +t[1]; ty = +t[2]; sc = +t[3]; }
      }
      for (const e of base.querySelectorAll('[data-o]')) {
        const [x, y] = e.getAttribute('data-o').split(' ').map(Number);
        L.piv[e.getAttribute('data-p')] = [tx + sc * x, ty + sc * y];
      }
      for (const e of base.querySelectorAll('[data-p]')) { const n = e.getAttribute('data-p'); if (TOP[n] && !L.order.includes(n)) L.order.push(n); }
      const la = L.piv['arm-l'], ra = L.piv['arm-r'];
      L.front = !(la && ra) || Math.abs(la[0] + ra[0] - 200) < 14 && age == 0; // the little ones face the child; the older ones stand side on
      // determined: the open eyes a little narrower under two short brows (in the face frame of PET_FACE)
      const det = moods.idle.cloneNode(true), de = part(det, 'eyes');
      if (de) {
        const el = de.querySelector('ellipse'), ink0 = el ? el.getAttribute('fill') : JFX.css('--ill-ink');
        de.setAttribute('transform', 'translate(0 -.6) scale(1 .86)');
        de.insertAdjacentHTML('beforeend', `<path d="M-24-17.5L-10-15M24-17.5L10-15" fill="none" stroke="${ink0}" stroke-width="3.4" stroke-linecap="round"/>`);
      }
      const ik = ink && typeof JFX != 'undefined' ? c => JFX.ink(c, ink[0] * s * 200 / px, { tone: ink[1], mix: ink[2] }) : c => c;
      const jobs = [];
      const add = (name, svg, keep, drop, inked) => jobs.push(raster(svg, keep, drop, s, pad).then(r => {
        if (!r) return;
        if (name == 'body' && !L.front && kind != 'ocean' && age) L.legs = legs(r);
        if (inked) { r.c = ik(r.c); if (L.legs && name == 'body') for (const g of L.legs) g.c = ik(g.c); }
        L.spr[name] = r;
      }));
      for (const n of L.order) if (n != 'body' && n != 'head') add(n, base, [n], [], n != 'glow');
      add('body', base, ['body', 'belly'], [], 1);
      add('head', base, ['head'], ['eyes', 'mouth', 'hat'], 1);
      add('hat', base, ['hat'], [], 1);
      for (const f in FACES) {
        const [em, mm, br] = FACES[f];
        jobs.push(Promise.all([raster(br ? det : moods[em], ['eyes'], [], s, 2), raster(moods[mm], ['mouth'], [], s, 2)]).then(([e, m]) => { L.faces[f] = { e, m }; }));
      }
      return Promise.all(jobs);
    }).then(() => {
      const e = L.faces.idle && L.faces.idle.e;
      L.eye = e ? [e.x + e.w / 2, e.y + e.h / 2] : [100, 80];
      L.ok = !!L.spr.body;
    }, () => {});
    return L;
  }

  // ---- 2D matrices [a, b, c, d, e, f] (as ctx.transform), on arrays made once ----
  const mul = (o, A, B) => {
    const a = A[0] * B[0] + A[2] * B[1], b = A[1] * B[0] + A[3] * B[1], c = A[0] * B[2] + A[2] * B[3], d = A[1] * B[2] + A[3] * B[3];
    const e = A[0] * B[4] + A[2] * B[5] + A[4], f = A[1] * B[4] + A[3] * B[5] + A[5];
    o[0] = a; o[1] = b; o[2] = c; o[3] = d; o[4] = e; o[5] = f;
    return o;
  };
  const set6 = (o, a, b, c, d, e, f) => { o[0] = a; o[1] = b; o[2] = c; o[3] = d; o[4] = e; o[5] = f; return o; };
  const rotAt = (o, t, x, y) => { const c = Math.cos(t), s = Math.sin(t); return set6(o, c, s, -s, c, x - c * x + s * y, y - s * x - c * y); };
  const scAt = (o, a, b, x, y) => set6(o, a, 0, 0, b, x - a * x, y - b * y);

  // the targets of a pose at time t (its own clock) into T; q: the size of the swings (smaller when calm), bq: bounces (none when calm)
  function pose(T, P, t, v, ph, front, q, bq) {
    const br = Math.sin(t * 2.4);
    T.by = 0; T.rot = 0; T.sx = 1 - .012 * br * q; T.sy = 1 + .022 * br * q; T.hr = 0; T.hy = .9 * Math.sin(t * 2.4 - .7) * q;
    T.al = T.ar = .1 + .05 * Math.sin(t * 2.4 + 1) * q; T.wl = T.wr = .08 * Math.sin(t * 1.8) * q; T.tl = .1 * Math.sin(t * 1.9) * q; T.l0 = T.l1 = 0;
    if (P == 'run') {
      const k = .55 + .45 * Math.min(1, v), a = Math.abs(Math.sin(ph)), c = Math.pow(1 - a, 5), sw = Math.sin(ph) * k;
      T.by = -6.5 * a * k * bq; T.rot = .07 + .07 * k; T.sy = 1 - .09 * c * bq + .03 * a * q; T.sx = 1 + .07 * c * bq;
      T.al = .3 + .5 * sw * q; T.ar = .3 - .5 * sw * q; T.l0 = .55 * sw * q; T.l1 = -.55 * sw * q;
      T.tl = .22 * Math.sin(ph + .8) * q; T.wl = T.wr = .1 + .22 * Math.sin(ph * 2) * q; T.hy = 1.6 * a * bq; T.hr = -.035 * Math.sin(ph * 2) * q;
    } else if (P == 'jump') {
      T.sy = 1 + .1 * v * q; T.sx = 1 - .06 * v * q; T.rot = -.05; T.hy = -1;
      T.al = T.ar = front ? 1.55 : 1.05; T.wl = T.wr = .45 + .2 * Math.sin(t * 16) * q; T.l0 = .4; T.l1 = .2; T.tl = .3;
    } else if (P == 'fall') {
      T.sy = 1 + .05 * v * q; T.sx = 1 - .03 * v * q; T.rot = .05;
      T.al = 1.15 + .22 * Math.sin(t * 9) * q; T.ar = 1.15 + .22 * Math.sin(t * 9 + 1.6) * q; T.wl = T.wr = .3 + .3 * Math.sin(t * 12) * q;
      T.l0 = -.3; T.l1 = -.12; T.tl = .2 * Math.sin(t * 6) * q;
    } else if (P == 'steer') {
      T.rot = v * .22; T.hr = -v * .12; T.al = T.ar = .3 + .1 * Math.abs(v); T.wl = T.wr = .06 + .1 * Math.abs(v);
    } else if (P == 'cheer') {
      T.by = -7 * Math.abs(Math.sin(t * 5.5)) * bq; T.hy = -1.2; T.hr = .05 * Math.sin(t * 2.75) * q; T.rot = -.04;
      const up = front ? 2.05 : 1.2; T.al = up + .3 * Math.sin(t * 9) * q; T.ar = up + .3 * Math.sin(t * 9 + 1.6) * q; T.wl = T.wr = .5 + .35 * Math.sin(t * 12) * q; T.tl = .3 * Math.sin(t * 8) * q;
    } else if (P == 'oops') {
      T.hr = .16; T.al = T.ar = .55; T.rot = -.04 + .03 * Math.sin(t * 2) * q; T.sy *= .97; T.hy = 1;
    }
  }

  function make(o = {}) {
    const L = look(o);
    const s = { pose: 'idle', prev: 'idle', w: 1, t: 0, pt: 0, v: 0, pv: 0, ph: 0, sq: 0, sqv: 0, fc: null, fT: 0, bt: 1.5, bk: 0, bn: 0, lx: 0, ly: 0, ex: 0, ey: 0, calm: false };
    const A = {}, B = {}, C = {};
    for (const k of CH) A[k] = B[k] = C[k] = 0;
    C.sx = C.sy = 1;
    const M = {}, tmp = new Array(6), tmp2 = new Array(6), Bm = new Array(6), Hm = new Array(6);
    let list = []; // [name, matrix, sprite] in draw order, made by update
    const rig = {
      get ready() { return L.ok; },
      p: L.p.then(() => L.ok),
      L,
      set(p, v = 0) {
        if (p != s.pose) { s.prev = s.pose; s.pv = s.v; s.w = 0; s.pose = p; s.pt = 0; }
        s.v = v;
        return rig;
      },
      jump() { const c = s.calm; s.sq = Math.max(s.sq, c ? .25 : .45); s.sqv = c ? 0 : -13; return rig; },
      land(k = .6) { k = Math.max(0, Math.min(1, k)); s.sqv += (s.calm ? 5 : 9) * k; return rig; },
      face(e, sec = 1) { s.fc = FACES[e] ? e : null; s.fT = sec; return rig; },
      look(x = 0, y = 0) { s.lx = Math.max(-1, Math.min(1, x)); s.ly = Math.max(-1, Math.min(1, y)); return rig; },
      // the face shown now
      get expr() {
        if (s.fc && s.fT > 0) return s.fc;
        if (s.pose == 'oops' && s.pt > 1.1) return 'happy';
        if (s.pose == 'fall' && s.pt > .45) return 'surprised';
        return POSE_FACE[s.pose] || 'idle';
      },
      update(dt, calm) {
        dt = Math.max(0, Math.min(.1, dt || 0));
        const cm = s.calm = calm == null ? calmNow() : !!calm, q = cm ? .4 : 1, bq = cm ? .25 : 1;
        s.t += dt; s.pt += dt; s.fT -= dt;
        s.w = Math.min(1, s.w + dt / .14);
        if (s.pose == 'run') s.ph += dt * Math.PI * 2 * (1.5 + 1.1 * Math.min(1.4, s.v)) * (cm ? .8 : 1);
        // the squash spring (critically damped when calm: no wobble)
        const K = 260, D = cm ? 32 : 11;
        for (let r = dt; r > 1e-6; r -= 1 / 60) { const h = Math.min(r, 1 / 60); s.sqv += (-K * s.sq - D * s.sqv) * h; s.sq = Math.max(-.6, Math.min(1, s.sq + s.sqv * h)); }
        // blinks: every 2-5 s, now and then twice
        if (s.bk > 0) s.bk = Math.max(0, s.bk - dt);
        else if ((s.bt -= dt) <= 0) { s.bk = .16; s.bn++; s.bt = hash(s.bn) < .2 ? .22 : 2 + hash(s.bn + 50) * 3; }
        const e = 1 - Math.exp(-dt * 12);
        s.ex += (s.lx * 2.4 - s.ex) * e;
        s.ey += (s.ly * 1.8 - s.ey) * e;
        pose(B, s.pose, s.t, s.v, s.ph, L.front, q, bq);
        if (s.w < 1) { pose(A, s.prev, s.t, s.pv, s.ph, L.front, q, bq); const u = s.w * s.w * (3 - 2 * s.w); for (const k of CH) C[k] = A[k] + (B[k] - A[k]) * u; }
        else for (const k of CH) C[k] = B[k];
        if (L.ok) build();
        return rig;
      },
      draw(ctx, x, y, h, o = {}) {
        if (!L.ok) return;
        if (!list.length) build();
        const k = h / 200, a0 = ctx.globalAlpha;
        ctx.save();
        ctx.translate(x, y);
        if (o.rot) ctx.rotate(o.rot);
        ctx.scale(o.flip ? -k : k, k);
        ctx.translate(-100, -184);
        if (o.alpha != null) ctx.globalAlpha = a0 * o.alpha;
        if (o.under) { ctx.save(); ctx.transform(Bm[0], Bm[1], Bm[2], Bm[3], Bm[4], Bm[5]); ctx.drawImage(o.under, 0, 0, 200, 200); ctx.restore(); }
        const fl = o.flash > 0 && typeof JFX != 'undefined';
        for (let pass = 0; pass < (fl ? 2 : 1); pass++) {
          if (pass) ctx.globalAlpha = a0 * (o.alpha != null ? o.alpha : 1) * Math.min(1, o.flash);
          for (const [, m, p] of list) {
            ctx.save();
            ctx.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
            ctx.drawImage(pass ? JFX.tint(p.c) : p.c, p.x, p.y, p.w, p.h);
            ctx.restore();
          }
        }
        ctx.restore();
      },
      parts(fn) { if (L.ok) { if (!list.length) build(); for (const [n, m, p] of list) fn(n, m, p); } },
      atlas() { return atlas(L); },
      frames(fr, px) {
        const c = document.createElement('canvas'), x = c.getContext('2d');
        c.width = Math.round(px * fr.length);
        c.height = Math.round(px);
        fr.forEach(([p, t = 0, v = 0, f], i) => {
          const r = make(o).set(p, v);
          r.update(0, true);
          for (let u = 0; u < t; u += 1 / 30) r.update(1 / 30, s.calm);
          if (f) r.face(f, 9).update(0, s.calm);
          r.draw(x, (i + .5) * px, px * .94, px * .78);
        });
        return { c, n: fr.length, px };
      },
    };
    // the parts' matrices for this frame, in draw order
    function build() {
      const P = L.piv, side = !L.front, eyeS = s.bk > 0 && !SHUT[rig.expr] ? 1 - .9 * Math.sin(Math.PI * (1 - s.bk / .16)) : 1;
      const sq = s.sq, sx = C.sx * (1 + .16 * sq), sy = C.sy * (1 - .22 * sq);
      mul(Bm, rotAt(tmp, C.rot, 100, 184), scAt(tmp2, sx, sy, 100, 184));
      Bm[5] += C.by;
      list.length = 0;
      const put = (n, m, sp) => { if (sp) list.push([n, m, sp]); };
      const limb = (n, t, pv) => { const m = M[n] || (M[n] = new Array(6)); return pv ? mul(m, Bm, rotAt(tmp, t, pv[0], pv[1])) : mul(m, Bm, set6(tmp, 1, 0, 0, 1, 0, 0)); };
      const rotOf = { xl: side ? -C.wl : C.wl, xr: -C.wr, tail: C.tl, 'arm-l': side ? -C.al : C.al, 'arm-r': -C.ar, glow: 0 };
      for (const n of L.order) {
        if (n == 'body') {
          if (L.legs) L.legs.forEach((g, i) => put('leg' + i, limb('leg' + i, i ? C.l1 : C.l0, [g.hx, g.hy]), g));
          put('body', limb('body', 0), L.spr.body);
        } else if (n == 'head') {
          const hp = P.head || L.eye;
          mul(Hm, Bm, set6(tmp, 1, 0, 0, 1, 0, C.hy));
          mul(Hm, Hm, rotAt(tmp, C.hr + s.ex * .025, hp[0], hp[1]));
          put('head', Hm, L.spr.head);
          const f = L.faces[rig.expr] || L.faces.idle || {}, me = M.eyes || (M.eyes = new Array(6)), mm = M.mouth || (M.mouth = new Array(6));
          mul(me, Hm, set6(tmp, 1, 0, 0, 1, s.ex, s.ey));
          mul(me, me, scAt(tmp, 1, eyeS, L.eye[0], L.eye[1]));
          put('eyes', me, f.e);
          put('mouth', mul(mm, Hm, set6(tmp, 1, 0, 0, 1, s.ex * .35, s.ey * .3)), f.m);
          put('hat', Hm, L.spr.hat);
        } else put(n, limb(n, rotOf[n] || 0, P[n]), L.spr[n]);
      }
    }
    return rig;
  }
  // every sprite of a look packed in rows into one canvas (made once)
  function atlas(L) {
    if (L.atlas || !L.ok) return L.atlas || null;
    const all = Object.entries(L.spr).concat((L.legs || []).map((g, i) => ['leg' + i, g]));
    for (const f in L.faces) for (const k of ['e', 'm']) if (L.faces[f][k]) all.push([f + '-' + k, L.faces[f][k]]);
    const W = 512, at = {};
    let x = 0, y = 0, rh = 0;
    for (const [n, p] of all.sort((a, b) => b[1].c.height - a[1].c.height)) {
      if (x + p.c.width > W) { x = 0; y += rh + 2; rh = 0; }
      at[n] = [x, y, p.c.width, p.c.height];
      x += p.c.width + 2;
      rh = Math.max(rh, p.c.height);
    }
    const c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = W;
    c.height = y + rh;
    for (const [n, p] of all) g.drawImage(p.c, at[n][0], at[n][1]);
    return (L.atlas = { c, at });
  }
  return { make, FACES: Object.keys(FACES), POSES: Object.keys(POSE_FACE) };
})();

var PETRIG_VER='v230'; // last line: the whole file ran (checked by dataReady() before the app starts)
