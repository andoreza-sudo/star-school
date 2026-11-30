/* ---------- Game juice kit v2 (GFX-JUICE): more of what every Game Room game shares ----------
   Lives in games2.<VER>.js (tools/build.py PARTS; games, which holds kit v1 in 59b-fx.js, was near its 400 KB warning). The Game Room
   loads its four parts together before anything in it runs, so every game (Art Studio in games, Star Rally in rally, Hill Climb's and
   Block Builder's WebGL screens) can call these. It adds to JFX (59b-fx.js) and keeps that file's rules: pictures made once and stamped,
   no blur or filters in a loop, at most 30 bits alive, nothing that moves or shakes in calm mode or with reduced motion, token colours.
     JFX.spring(k, d)       a squash spring: kick(v), step(dt) -> x (0 at rest, > 0 squashed, < 0 stretched); JFX.sq(x) -> [sx, sy], area kept
     JFX.hit(ms), held()    a short hit-pause on a big moment (games step their world 0 s while held()); half as long in calm mode
     JFX.shape(k, c, px)    a shaped bit made once (two tones, lit from the top left): star, spark, puff, conf, heart, coin, dot; c a colour
                            role of the object art (y, p, w ...), px its size
     JFX.draw(x, P, f)      stamps a pool's bits as their shapes, turning and fading; f(q) -> [x, y, px] on the caller's canvas (null: skip it)
     JFX.pop(x, y, kind, n) shaped bits at a page point on one fixed 2D canvas over every screen (its loop runs only while bits are alive):
                            stars, confetti, sparkle, puff, hearts, coins. WebGL games call it too. None in calm mode
     JFX.shake(el, px), JFX.pulse(el, s)  a short shake, a squash-and-stretch pop of an element (Web Animations; none in calm mode)
     JFX.count(el, text, o) a number that counts up to its text (from o.from, else 0) with ticks rising in pitch (at once in calm mode)
     JFX.sfx(name, ...)     a sound of the set with its pitch varied a few per cent each time; JFX.note(i, o) a soft note i steps up a scale
     JFX.buzz(ms)           a short buzz where the Game Room allows it (Grown-ups "Buzz", never in calm mode: buzz() in 10-sfx.js)
     JFX.end(el, o)         the shared end card: stars stamp in one by one with a note and sparkles, numbers count up, confetti on a win
     JFX.stop()             (kit v1's, called by view() on every new screen) now also clears the screen's bits */
if (typeof JFX != 'undefined') (() => {
  const { calm, css, can, pool } = JFX, stop1 = JFX.stop;
  const now = () => performance.now();
  function spring(k = 300, d = 14) {
    const s = { x: 0, v: 0 };
    s.kick = v => { s.v += v; };
    s.step = dt => {
      if (!(dt > 0) || (!s.x && !s.v)) return s.x;
      const n = Math.min(20, Math.ceil(dt / .008)), h = dt / n;
      for (let i = 0; i < n; i++) { s.v += (-k * s.x - d * s.v) * h; s.x += s.v * h; }
      if (Math.abs(s.x) < 1e-3 && Math.abs(s.v) < 1e-2) s.x = s.v = 0;
      return s.x;
    };
    return s;
  }
  const sq = x => { const y = Math.max(.55, Math.min(1.5, 1 - x)); return [1 / Math.sqrt(y), y]; };
  let HIT = 0;
  const hit = (ms = 60) => { HIT = Math.max(HIT, now() + (calm() ? ms / 2 : ms)); };
  const held = () => now() < HIT;
  // a colour role of the object art (21-art.css): its token (y -> --ill-yellow, y2 -> --ill-yellow-2)
  const HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan', m: 'cream', e: 'grey', w: 'white' };
  const col = r => css('--ill-' + (HUE[r[0]] || 'white') + (r[1] && !(r[0] == 'w' && r[1] == '1') ? '-' + r[1] : ''));
  const SH = {};
  const star = (x, n, r0, r1) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r1 : r0; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); };
  const heart = (x, r) => { x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.3, 0, -r * .7, -r, 0, -r * .4); x.bezierCurveTo(r * .7, -r, r * 1.3, 0, 0, r * .9); x.closePath(); };
  function shape(k, c = 'y', px = 24) {
    px = Math.max(8, Math.min(96, Math.round(px / 4) * 4));
    const key = k + c + px;
    if (SH[key]) return SH[key];
    const cv = can(px, px), x = cv.getContext('2d'), r = px * .42, lit = c[0] == 'w' ? col('w') : col(c[0] + '1'), base = col(c[0]), shd = col(c[0] + (c[0] == 'w' ? '3' : '2'));
    x.translate(px / 2, px / 2);
    const path = (s, dx = 0, dy = 0) => {
      x.save(); x.translate(dx, dy); x.scale(s, s);
      if (k == 'star') star(x, 5, r, r * .45);
      else if (k == 'spark') star(x, 4, r, r * .28);
      else if (k == 'heart') heart(x, r * .95);
      else if (k == 'conf') { x.beginPath(); x.rect(-r, -r * .45, r * 2, r * .9); }
      else if (k == 'puff') { x.beginPath(); for (const [a, b, q] of [[-.38, .12, .55], [.36, .14, .55], [0, -.16, .68]]) { x.moveTo(a * r + q * r, b * r); x.arc(a * r, b * r, q * r, 0, 7); } }
      else { x.beginPath(); x.arc(0, 0, r, 0, 7); }
      x.restore();
    };
    if (k == 'puff') x.globalAlpha = .9;
    x.fillStyle = shd; path(1, r * .08, r * .1); x.fill();
    x.fillStyle = base; path(.92, -r * .03, -r * .03); x.fill();
    x.globalAlpha = .75; x.fillStyle = lit; path(.42, -r * .28, -r * .3); x.fill();
    if (k == 'coin') { x.globalAlpha = 1; x.fillStyle = shd; star(x, 5, r * .42, r * .2); x.fill(); }
    return (SH[key] = cv);
  }
  function draw(x, P, f) {
    for (const q of P.list) {
      const v = f(q);
      if (!v) continue;
      const u = q.life / q.max, [px, py, s] = v, sz = s * (q.grow ? 1 + (1 - u) * .8 : u < .3 ? .4 + u * 2 : 1);
      if (!(sz > .5)) continue;
      x.globalAlpha = Math.min(1, u * 3);
      const c = shape(q.k == 'dot' ? 'dot' : q.k, q.c, s > 40 ? 64 : s > 20 ? 32 : 16);
      if (q.rot || q.k == 'conf') {
        x.save(); x.translate(px, py); x.rotate(q.rot);
        if (q.k == 'conf') x.scale(1, Math.abs(Math.cos(q.rot * 2.3)) * .8 + .2);
        x.drawImage(c, -sz / 2, -sz / 2, sz, sz); x.restore();
      } else x.drawImage(c, px - sz / 2, py - sz / 2, sz, sz);
    }
    x.globalAlpha = 1;
  }
  // the screen's own canvas for JFX.pop (one canvas pixel a css pixel: small soft bits need no more)
  let OV = null;
  const PRE = {
    stars: [8, 'star', ['y'], 260, { g: 520, up: -160, life: .8, vr: 6, r: 26 }],
    confetti: [26, 'conf', ['y', 'p', 'c', 'g', 'v', 'o'], 380, { g: 620, up: -330, drag: 1.4, life: 1.5, vr: 9, r: 16 }],
    sparkle: [6, 'spark', ['w', 'y'], 120, { life: .5, r: 20, vr: 3 }],
    puff: [6, 'puff', ['w'], 70, { g: -40, life: .5, grow: 1, r: 26, drag: 2 }],
    hearts: [6, 'heart', ['p', 'r'], 150, { g: -120, up: -90, life: .9, drag: 1.5, r: 22, vr: 1 }],
    coins: [6, 'coin', ['y'], 200, { g: 600, up: -220, life: .8, r: 20, vr: 4 }],
  };
  function pop(x, y, kind = 'stars', n) {
    if (calm() || typeof document == 'undefined' || !document.body || !document.body.appendChild || !(x >= 0 && y >= 0)) return;
    try { pop1(x, y, kind, n); } catch (e) {} // (a page without a real canvas, as in tools/test.js, shows nothing)
  }
  function pop1(x, y, kind, n) {
    const pr = PRE[kind] || PRE.stars, o = pr[4];
    if (!OV || !OV.c.isConnected) {
      const c = OV ? OV.c : can(1, 1);
      c.className = 'jfx-ov';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
      OV = OV || { c, x: c.getContext('2d'), P: pool(30), raf: 0, t: 0, w: 0, h: 0 };
    }
    const k = Math.min(1, devicePixelRatio || 1), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k);
    if (OV.w != w || OV.h != h) { OV.c.width = OV.w = w; OV.c.height = OV.h = h; OV.k = k; OV.d = null; }
    const m = n || pr[0], a0 = Math.random() * 6.28;
    for (let i = 0; i < m; i++) {
      const a = a0 + i / m * 6.28, sp = pr[3] * (.55 + ((i * 7) % 5) * .12);
      OV.P.emit({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .75 + (o.up || 0), g: o.g, drag: o.drag, life: o.life * (.8 + (i % 3) * .12),
        k: pr[1], c: pr[2][i % pr[2].length], grow: o.grow, rot: o.vr > 2 ? a : 0, vr: (o.vr || 0) * (i % 2 ? 1 : -1), r: o.r * (.75 + (i % 4) * .12) });
    }
    if (!OV.raf) { OV.t = 0; OV.raf = requestAnimationFrame(ovf); }
  }
  // each frame clears only the box the bits were drawn in last time (a full-screen clear costs a cheap tablet more than the bits)
  function ovf(t) {
    const O = OV, dt = O.t ? Math.min(.05, (t - O.t) / 1000) : 1 / 60, d = O.d;
    O.t = t;
    if (d) O.x.clearRect(d[0], d[1], d[2] - d[0], d[3] - d[1]);
    O.P.step(dt);
    if (!O.P.list.length) { O.raf = 0; O.d = null; return; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    draw(O.x, O.P, q => {
      const x = q.x * O.k, y = q.y * O.k, r = q.r * O.k;
      x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r);
      return [x, y, r];
    });
    O.d = [Math.floor(x0 - 2), Math.floor(y0 - 2), Math.ceil(x1 + 2), Math.ceil(y1 + 2)];
    O.raf = requestAnimationFrame(ovf);
  }
  const anim = (el, kf, ms, ease = 'ease-out') => (!calm() && el && el.animate ? el.animate(kf, { duration: ms, easing: ease, composite: 'add' }) : null);
  const shake = (el, px = 6) => anim(el, [{ transform: 'none' }, { transform: `translate(${px}px,${-px / 2}px)` }, { transform: `translate(${-px * .8}px,${px / 3}px)` },
    { transform: `translate(${px / 2}px,0)` }, { transform: 'none' }], 260, 'linear');
  const pulse = (el, s = .16) => anim(el, [{ transform: 'none' }, { transform: `scale(${1 + s},${1 - s})`, offset: .3 }, { transform: `scale(${1 - s / 2},${1 + s / 2})`, offset: .62 }, { transform: 'none' }], 380);
  // sounds: tone() and SFX are silent with Sound effects off; a pitch a few per cent off each time keeps repeats from sounding canned
  const PENT = [0, 2, 4, 7, 9];
  const note = (i = 0, o = {}) => {
    if (typeof tone != 'function' || typeof NOTE != 'function') return;
    const m = (o.root || 72) + PENT[i % 5] + 12 * Math.floor(i / 5);
    tone(NOTE(Math.min(103, m)) * (1 + (Math.random() - .5) * .02), o.d || .09, o.t || 0, o.type || 'triangle', (o.vol || .06) * (calm() ? .6 : 1));
  };
  function sfx(k, ...a) {
    if (typeof SFX == 'undefined' || !SFX[k]) return;
    const o = typeof synth == 'function' ? synth : null, m = 1 + (Math.random() - .5) * .08;
    if (!o) return SFX[k](...a);
    synth = (f, d, t, ty, v, sl) => o(f * m, d, t, ty, v, sl && sl * m);
    try { SFX[k](...a); } finally { synth = o; }
  }
  const bz = ms => { try { return typeof buzz == 'function' && buzz(ms); } catch (e) { return false; } };
  // "+44", "9", "3 / 48": the first whole number counts up; a time ("31.2 s", "1:05") is shown as it is
  // (the element keeps its real text, which a screen reader and the tests read; the counting number is drawn over it, CSS .jfx-cnt)
  function count(el, txt = el && el.textContent, o = {}) {
    const m = /^(\+?)(\d{1,6})(?![\d.:,])(.*)$/.exec(txt || ''), n = m ? +m[2] : 0, v0 = Math.max(0, Math.min(n, o.from | 0));
    if (!el || n - v0 < 2 || calm() || !el.classList) return 0;
    const ms = Math.min(900, 320 + (n - v0) * 30), steps = Math.min(12, n - v0), k0 = (el._jc = (el._jc || 0) + 1);
    el.classList.add('jfx-cnt');
    el.dataset.n = m[1] + v0 + m[3];
    let t0 = 0, last = -1;
    const f = t => {
      if (el._jc !== k0) return;
      if (!el.isConnected) { el.classList.remove('jfx-cnt'); return; }
      if (!t0) t0 = t;
      const u = Math.min(1, (t - t0) / ms), k = 1 - Math.pow(1 - u, 3), s = Math.floor(k * steps);
      el.dataset.n = m[1] + Math.round(v0 + (n - v0) * k) + m[3];
      if (s != last) { last = s; note(s, { vol: .035, d: .05, root: 79 }); }
      if (u < 1) return requestAnimationFrame(f);
      el.classList.remove('jfx-cnt');
      pulse(el, .22);
    };
    setTimeout(() => requestAnimationFrame(f), o.delay || 0);
    return ms + (o.delay || 0);
  }
  // the end card (GH.end): the card is drawn whole first (so a screen reader and a quick tap see it all), then it comes alive
  function endFx(el, o = {}) {
    const card = el && el.firstChild;
    if (!card || !card.querySelectorAll || calm()) return;
    const st = [...card.querySelectorAll('.gh-estars .rs')];
    let t = 420;
    st.forEach((s, i) => {
      const on = s.classList.contains('on');
      s.style.opacity = '0';
      setTimeout(() => {
        s.style.opacity = '';
        if (!s.isConnected) return;
        anim(s, [{ transform: 'scale(2.6) rotate(-30deg)' }, { transform: 'scale(.82)', offset: .55 }, { transform: 'none' }], 400);
        if (s.animate) s.animate([{ opacity: 0 }, { opacity: 1, offset: .45 }], 400);
        if (!on) return;
        note(3 + i * 2, { vol: .07, d: .22, type: 'sine' });
        const r = s.getBoundingClientRect();
        setTimeout(() => pop(r.left + r.width / 2, r.top + r.height / 2, 'sparkle', 5), 200);
        bz(12);
      }, t + i * 320);
    });
    t += st.length * 320;
    card.querySelectorAll('.gh-stat b').forEach((b, i) => count(b, b.textContent, { delay: t + i * 140 }));
    if (o.win) setTimeout(() => { if (!card.isConnected) return; const r = card.getBoundingClientRect(); pop(r.left + r.width / 2, r.top + Math.min(160, r.height * .3), 'confetti'); }, 260);
  }
  Object.assign(JFX, { spring, sq, hit, held, shape, draw, pop, shake, pulse, note, sfx, buzz: bz, count, end: endFx, col,
    stop: () => { stop1(); if (OV) OV.P.clear(); } });
})();
