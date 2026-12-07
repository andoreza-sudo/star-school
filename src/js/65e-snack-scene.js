/* ---------- SNART: the day's scene of Snack Stand (HERO-SNACK; part snackart, after 65d-snack-places.js) ----------
   The game (65-game-snack.js) keeps its own screen: the order bubbles with their ticks, the buttons, the plate. This file draws the
   world behind it on two canvases in .sn-scene: the back one holds the place at the day's hour (painted when the hour moves on, never
   per frame), the front one what moves (the place's clouds, boats and flags, then the customers), stamped each frame from sprites.
   A customer is an actor: it walks in from the right to the place of its button (.sn-an, which stays the thing to tap), waits
   (breathes, blinks, looks at the plate as it fills, taps a foot when its heart runs low), bounces when served, takes its snack,
   eats or drinks, and walks off to the left while the next one comes. Calm mode (JFX.calm()): no walking, bouncing or drifting; the
   customers stand in their places and the picture is drawn only when something changes.
     SNART.scene(host, o)   o: {place, mode}; -> {sync(st), hour(t), serve(c, kind), huh(c), look(), resize(), stop()}
     SNART.drop(id, from, old)  a food on its way from its bin to the plate (flies in an arc, lands with a squash; drinks pour)
     SNART.snd(id)          the kitchen's sound for a food; SNART.pics()  the menu's pictures (canvas[data-snp])
     SNART.food(id)         a food's picture as a canvas (made once; drawn when ready) */
(() => {
  const { col, mx, css, can, hs, E, P, L, R, B, lg, rg, TAU } = SNART;
  const calm = () => (typeof JFX != 'undefined' ? JFX.calm() : !!(typeof S != 'undefined' && S.calm));
  const now = () => performance.now();

  // ---- a food's picture as a canvas: the game's own drawing (SN_ART) with its roles written in ----
  const FOOD = {};
  SNART.food = (id, px = 96) => {
    if (FOOD[id]) return FOOD[id];
    const c = can(px, px);
    FOOD[id] = c;
    try {
      const inner = (SN_ART[id] ? SN_ART[id]() : '').replace(/var\(--a-([a-z]\d?)\)/g, (m, r) => css(r));
      const img = new Image();
      img.onload = () => { c.getContext('2d').drawImage(img, 0, 0, px, px); c.ok = 1; };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${px}" height="${px}">${inner}</svg>`);
    } catch (e) {}
    return c;
  };

  // ---- the kitchen's sounds, made with tone() and noise() (10-sfx.js: silent with Sound effects off) ----
  const T = (...a) => { if (typeof tone == 'function') tone(...a); }, N = (...a) => { if (typeof noise == 'function') noise(...a); };
  const v = () => 1 + (Math.random() - .5) * .08;
  const SND = {
    thud: () => { T(150 * v(), .09, 0, 'sine', .14, 80); N(.05, 0, .05, 900, 300); },
    slap: () => { N(.05, 0, .09, 1800, 700); T(320 * v(), .05, 0, 'triangle', .05, 200); },
    crisp: () => { N(.07, 0, .08, 5000, 2600); N(.05, .06, .05, 6000, 3000); },
    squish: () => { T(260 * v(), .12, 0, 'sine', .1, 120); N(.08, .01, .04, 700, 300); },
    boing: () => T(300 * v(), .16, 0, 'sine', .1, 520),
    plop: () => { T(520 * v(), .1, 0, 'sine', .12, 180); T(260, .08, .07, 'sine', .06, 150); },
    crunch: () => { for (let i = 0; i < 3; i++) N(.03, i * .035, .08, 2400 + i * 900, 1500); T(900 * v(), .03, 0, 'triangle', .03); },
    soft: () => { T(220 * v(), .12, 0, 'sine', .1, 150); T(1320, .12, .05, 'sine', .025); },
    clink: () => { T(2100 * v(), .16, 0, 'sine', .06); T(3150, .1, .01, 'sine', .03); },
    pour: () => { N(.5, 0, .05, 500, 1500); for (let i = 0; i < 6; i++) T((300 + i * 70) * v(), .07, i * .075, 'sine', .035, 380 + i * 80); },
    sizzle: () => { N(.7, 0, .05, 3000, 6500); N(.4, .1, .03, 5000, 8000); },
    flip: () => { N(.14, 0, .05, 600, 2400); T(480 * v(), .08, .12, 'sine', .07, 260); },
    whirr: () => { for (let i = 0; i < 8; i++) T(180 + (i % 2) * 40, .08, i * .07, 'sawtooth', .025, 240); N(.55, 0, .03, 1500, 2500); },
    spread: () => N(.22, 0, .05, 900, 2200),
    step: () => T(110 * v(), .05, 0, 'sine', .035, 70),
    munch: () => { for (let i = 0; i < 3; i++) { N(.05, i * .16, .06, 700, 500); T(200 * v(), .04, i * .16, 'triangle', .03); } },
    sip: () => { for (let i = 0; i < 3; i++) T(600 + i * 60, .07, i * .12, 'sine', .04, 700 + i * 60); },
    slide: () => N(.2, 0, .05, 1200, 3200),
  };
  const SND_OF = { bread: 'thud', cheese: 'slap', tomato: 'squish', lettuce: 'crisp', egg: 'boing', van: 'plop', straw: 'plop', choc: 'plop', mint: 'plop',
    apple: 'pour', grape: 'pour', berry: 'pour', orange: 'pour', cocoa: 'pour', milk: 'pour', cookie: 'crunch', starc: 'crunch', cake: 'soft', pizza: 'slap', icecube: 'clink',
    toast: 'crunch', jam: 'spread', honey: 'spread', cream: 'spread', mallow: 'boing', banana: 'squish', berries: 'plop', yogurt: 'plop', blend: 'whirr', corn: 'crunch',
    pie: 'soft', jelly: 'boing', pancake: 'flip' };
  SNART.snd = id => { const k = SND[id] ? id : SND_OF[id] || 'thud'; try { SND[k](); } catch (e) {} };
  SNART.pours = id => SND_OF[id] == 'pour';

  // ---- a food on its way to the plate ----
  let DROP = null;
  const dropEnd = () => { const d = DROP; DROP = null; if (!d) return; clearTimeout(d.t); for (const e of d.els) e.remove(); const p = document.querySelector('#snplate'); if (p) p.classList.remove('sn-fly'); };
  // from: the bin's button (or null: dropped by hand, it lands where it is); old: the plate's picture before this food
  SNART.drop = (id, from, old, land) => {
    dropEnd();
    const plate = document.querySelector('#snplate');
    if (!plate || calm() || !plate.animate || !from) { SNART.snd(id); if (land) land(); return; }
    const pb = plate.getBoundingClientRect(), fb = from.getBoundingClientRect(), pour = SNART.pours(id);
    const sz = Math.max(56, Math.min(84, pb.height * .8)), x0 = fb.left + fb.width / 2, y0 = fb.top + fb.height * .4, x1 = pb.left + pb.width / 2, y1 = pb.top + pb.height * .5;
    const els = [], mk = (cls, html) => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; e.setAttribute('aria-hidden', 'true'); document.body.appendChild(e); els.push(e); return e; };
    // the plate keeps its old picture until the food lands
    plate.classList.add('sn-fly');
    const keep = mk('sn-old', old);
    keep.style.cssText = `left:${pb.left}px;top:${pb.top}px;width:${pb.width}px;height:${pb.height}px`;
    const g = mk('sn-ghost sn-gfly', snPic(id));
    g.style.width = g.style.height = sz + 'px';
    const tr = (x, y, s = 1, r = 0) => `translate(${(x - sz / 2).toFixed(1)}px,${(y - sz / 2).toFixed(1)}px) scale(${s}) rotate(${r}deg)`;
    const up = Math.min(y0, y1) - 46 - Math.abs(x1 - x0) * .12, dur = pour ? 760 : 300 + Math.min(120, Math.abs(x1 - x0) * .25);
    if (pour) {
      // a glass comes up over the plate, the jug tips and pours, then the full glass sets down
      const hy = y1 - sz * .55, liquid = { apple: 'y', grape: 'v', berry: 'p', orange: 'o', cocoa: 'n', milk: 'w' }[id] || 'y';
      g.animate([{ transform: tr(x0, y0, .7), opacity: .4 }, { transform: tr(x1, hy), opacity: 1, offset: .22 }, { transform: tr(x1, hy), offset: .86 }, { transform: tr(x1, y1 - sz * .1) }], { duration: dur, easing: 'ease-out', fill: 'forwards' });
      const pic = g.firstElementChild;
      if (pic && pic.animate) pic.animate([{ clipPath: 'inset(86% 0 0 0)' }, { clipPath: 'inset(86% 0 0 0)', offset: .24 }, { clipPath: 'inset(0 0 0 0)', offset: .84 }, { clipPath: 'inset(0 0 0 0)' }], { duration: dur, easing: 'linear' });
      const jug = mk('sn-ghost sn-jug', `<svg class="art" viewBox="0 0 64 64">${ghP('M18 14H44L41 54Q40.6 58 36 58H26Q21.4 58 21 54Z', 'e1')}${ghP('M20 16H42L39.6 53Q39 56 36 56H26Q23 56 22.6 53Z', 'w')}${ghP('M21.6 28H40.6L39 53Q38.6 55 36 55H26Q23.4 55 23 53Z', liquid == 'w' ? 'w2' : liquid)}${ghL('M44 22Q56 24 54 36Q52 44 42 44', 'e1', 4)}${ghP('M18 14L12 18L19 20Z', 'e1')}${ghR(24, 20, 3, 28, 1.5, 'w', .7)}</svg>`);
      jug.style.width = jug.style.height = sz + 'px';
      const jx = x1 + sz * .62, jy = hy - sz * .62;
      jug.animate([{ transform: tr(jx + 30, jy - 10, .8), opacity: 0 }, { transform: tr(jx, jy, 1, 0), opacity: 1, offset: .2 }, { transform: tr(jx, jy, 1, -62), offset: .34 }, { transform: tr(jx, jy, 1, -62), offset: .8 }, { transform: tr(jx + 20, jy - 8, .9, 0), opacity: 0 }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' });
      const st = mk('sn-stream', '');
      st.style.cssText = `left:${(x1 + sz * .14).toFixed(1)}px;top:${(jy + sz * .16).toFixed(1)}px;height:${(sz * .78).toFixed(1)}px;background:var(--ill-${{ y: 'yellow', v: 'purple', p: 'pink', o: 'orange', n: 'brown', w: 'white' }[liquid]})`;
      st.animate([{ transform: 'scaleY(0)', opacity: 1 }, { transform: 'scaleY(0)', offset: .3 }, { transform: 'scaleY(1)', offset: .42 }, { transform: 'scaleY(1)', offset: .76 }, { transform: 'scaleY(1) translateY(100%)', opacity: 0, offset: .84 }, { transform: 'scaleY(1) translateY(100%)', opacity: 0 }], { duration: dur, easing: 'linear', fill: 'forwards' });
      setTimeout(() => { if (DROP && DROP.id === tok) SNART.snd(id); }, dur * .28);
    } else {
      const spin = SND_OF[id] == 'flip' ? 360 : (x1 < x0 ? -1 : 1) * 14;
      g.animate([{ transform: tr(x0, y0, .8, 0), opacity: .7 }, { transform: tr((x0 + x1) / 2, up, 1.12, spin * .5), opacity: 1, offset: .5, easing: 'ease-in' }, { transform: tr(x1, y1, 1, spin) }], { duration: dur, easing: 'ease-out', fill: 'forwards' });
    }
    const tok = {};
    DROP = { id: tok, els, t: setTimeout(() => { if (!DROP || DROP.id !== tok) return; dropEnd(); if (!pour) SNART.snd(id); else SND.clink(); if (land) land(); }, dur) };
  };
  SNART.dropEnd = dropEnd;
  // the plate slides up to the customer who gets it (a copy of its picture; the plate itself is already empty)
  SNART.give = (html, to) => {
    const plate = document.querySelector('#snplate');
    if (!plate || calm() || !plate.animate || !to) return;
    const pb = plate.getBoundingClientRect(), e = document.createElement('div');
    e.className = 'sn-old sn-give';
    e.innerHTML = html;
    e.setAttribute('aria-hidden', 'true');
    e.style.cssText = `left:${pb.left}px;top:${pb.top}px;width:${pb.width}px;height:${pb.height}px`;
    document.body.appendChild(e);
    SND.slide();
    const a = e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${(to[0] - pb.left - pb.width / 2).toFixed(1)}px,${(to[1] - pb.top - pb.height * .6).toFixed(1)}px) scale(.42)`, opacity: 1, offset: .8 }, { transform: `translate(${(to[0] - pb.left - pb.width / 2).toFixed(1)}px,${(to[1] - pb.top - pb.height * .6).toFixed(1)}px) scale(.3)`, opacity: 0 }], { duration: 340, easing: 'ease-in' });
    a.onfinish = a.oncancel = () => e.remove();
    setTimeout(() => e.remove(), 600);
  };

  /* ---- the scene ---- */
  SNART.scene = (host, o = {}) => {
    if (!host || !document.createElement('canvas').getContext) return null;
    const back = document.createElement('canvas'), front = document.createElement('canvas');
    back.className = 'sn-cv sn-cvb'; front.className = 'sn-cv sn-cvf';
    back.setAttribute('aria-hidden', 'true'); front.setAttribute('aria-hidden', 'true');
    host.insertBefore(front, host.firstChild); host.insertBefore(back, front);
    const bx = back.getContext('2d'), fx = front.getContext('2d');
    const A = { place: o.place || 'park', actors: [], W: 0, H: 0, s: 1, b: null, t: 0, T: 0, amb: [], raf: 0, last: now(), dirty: true, dead: false, slow: 0, steps: 0 };
    function resize() {
      const r = host.getBoundingClientRect(), W = Math.round(r.width), H = Math.round(r.height);
      if (!W || !H || (W == A.W && H == A.H)) return;
      const s = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      A.W = W; A.H = H; A.s = s; A.rect = r;
      for (const c of [back, front]) { c.width = W * s; c.height = H * s; }
      A.b = SNART.backdrop(A.place, W, H, s);
      A.amb = A.b.amb.map(([k, q]) => ({ k, o: q, spr: SNART.ambSprite(k, q, A.b.u * s), cab: k == 'wheel' ? SNART.ambSprite('cab', q, A.b.u * s) : null }));
      A.b.paint(bx, A.t);
      // the shade under the awning, one strip made once
      A.shade = can(8, 60 * s); const sx = A.shade.getContext('2d'); sx.fillStyle = lg(sx, 0, 0, 0, 60 * s, [0, css('k', .26), .5, css('k', .1), 1, css('k', 0)]); sx.fillRect(0, 0, 8, 60 * s);
      A.dirty = true;
    }
    // where a customer stands: its button's place in the scene (measured when the line changes, not per frame)
    function spots() {
      const r = (A.rect = host.getBoundingClientRect()), out = {};
      for (const b of host.querySelectorAll('.sn-an')) { const q = b.getBoundingClientRect(); out[b.dataset.id] = { x: q.left + q.width / 2 - r.left, y: q.bottom - r.top, h: q.height }; }
      return out;
    }
    const cuOf = id => { const b = host.querySelector('.sn-an[data-id="' + id + '"]'); return b && b.closest('.sn-cu'); };
    const kOf = (c, st) => ((c.i | 0) + (st.seed | 0)) >>> 0;
    // how tall a customer may stand: beside its bubble on a short wide screen, else under it; then, measured, never so tall that
    // a customer or its bubble reaches the day's message under the sign
    function fit(st) {
      const hb = host.getBoundingClientRect(), H = hb.height, beside = typeof matchMedia == 'function' && matchMedia('(min-aspect-ratio:4/3) and (max-height:700px)').matches;
      const busy = st.mode == 'busy', key = H + '|' + beside + '|' + (busy ? '' : st.next), el = host.parentNode;
      if (A.fitK !== key) {
        A.fitK = key;
        let rows = 1;
        for (const c of (busy ? st.list : st.at) || []) { const n = typeof snCells == 'function' ? snCells(c).length : c.order.length; rows = Math.max(rows, n == 4 ? 2 : Math.ceil(n / 3)); }
        const cell = busy ? (H > 620 ? 64 : 52) : H > 620 ? 88 : H > 430 ? 68 : 62;
        A.ah = Math.round(beside ? Math.min(H * .6, 240) : Math.max(92, Math.min(busy ? 190 : 240, H * .92 - 104 - Math.min(rows, 3) * cell - (busy ? 34 : 24))));
        A.ahNow = 0;
      }
      const set = v => { if (A.ahNow !== v) { A.ahNow = v; el.style.setProperty('--sn-ah', v + 'px'); } };
      let top = 1e9;
      const tops = () => { top = 1e9; for (const e of host.querySelectorAll('.sn-cu')) top = Math.min(top, e.getBoundingClientRect().top - hb.top); return top; };
      const m = host.querySelector('.sn-msg.on'), lim = Math.max(beside ? 114 : 130, m ? m.offsetTop + m.offsetHeight + 8 : 0);
      if (tops() < lim || A.ahNow < A.ah) { set(A.ah); if (tops() < lim) set(Math.max(60, Math.round(A.ah - (lim - top)))); }
    }
    function sync(st) {
      if (A.dead) return;
      fit(st);
      resize();
      const sp = spots(), seen = new Set();
      st.at.forEach((c, i) => {
        const p = sp[c.i];
        if (!p) return;
        seen.add(c.i);
        let a = A.actors.find(q => q.id === c.i && !q.out);
        if (!a) {
          a = { id: c.i, c, rig: SNART.rig(c.who, kOf(c, st), p.h * A.s), x: A.W + p.h * .5, y: p.y, h: p.h, tx: p.x, state: 'in', t: 0, fr: [], step: 0 };
          if (c.group && c.friends) a.fr = c.friends.slice(0, 2).map((f, k) => ({ rig: SNART.rig(f, kOf(c, st) + 7 + k * 5, p.h * A.s * .8), dx: (k ? 1 : -1) * p.h * .44, lag: .12 + k * .1 }));
          if (calm()) { a.x = p.x; a.state = 'wait'; }
          A.actors.push(a);
        }
        a.c = c; a.tx = p.x; a.y = p.y; a.h = p.h; a.sel = i === st.sel;
        // its bubble and heart wait until it has walked up (the line is drawn again whenever it changes: mark it each time)
        const cu = cuOf(c.i);
        if (cu) cu.classList.toggle('in', a.state == 'in');
        a.low = st.mode == 'busy' && c.state == 'wait' && c.pat / c.patMax < .35;
      });
      for (const a of A.actors) if (!seen.has(a.id) && !a.out) { a.out = true; a.state = 'out'; a.t = 0; if (calm()) a.gone = true; }
      const t = st.n ? st.served / st.n : 0;
      if (Math.abs(t - A.t) > .001) { A.t = t; A.repaint = true; }
      A.dirty = true;
      go();
    }
    const actorOf = c => A.actors.find(q => q.c === c && !q.out) || A.actors.find(q => q.id === c.i);
    function ambDraw(t, dt, mv) {
      const b = A.b, w = b.w, st = (p, x, y, sc = 1, rot = 0, al = 1, fl = 1) => { if (!p) return; fx.save(); fx.translate(x, y); if (rot) fx.rotate(rot); fx.scale(sc * fl, sc); if (al != 1) fx.globalAlpha = al; fx.drawImage(p.c, -p.ox, -p.oy, p.w, p.h); fx.restore(); };
      for (const m of A.amb) {
        const q = m.o, k = m.k, p = m.spr;
        if (k == 'cloud') { const sc = q.s || 1; st(p, ((q.x || 0) * w + t * q.v + 40) % (w + 140) - 70, q.y, sc); }
        else if (k == 'kite') st(p, q.x * w + 12 * Math.sin(t * .7), q.y + 7 * Math.sin(t * 1.1), 1, .25 * Math.sin(t * .9));
        else if (k == 'fly') for (let i = 0; i < q.n; i++) { const cx = (hs(i, 3) * .8 + .1) * w, cy = 200 + hs(i, 4) * 36; st(p[i % p.length], cx + 26 * Math.sin(t * .5 + i * 2), cy + 12 * Math.sin(t * .9 + i), 1, .3 * Math.sin(t + i), 1, mv ? .3 + .7 * Math.abs(Math.sin(t * 9 + i)) : 1); }
        else if (k == 'boat') st(p, w + 40 - ((t * q.v + w * .3) % (w + 100)), q.y + 1.4 * Math.sin(t * 1.6), .8 * (q.s || 1), .03 * Math.sin(t * 1.6));
        else if (k == 'gull') st(p[mv ? (t * 3 + (q.x || 0) * 9 | 0) % 2 : 0], ((q.x || 0) * w + t * q.v) % (w + 80) - 40, q.y + 5 * Math.sin(t * .8 + q.y), q.s || 1);
        else if (k == 'palm') st(p, q.x, q.y, 1, .05 * Math.sin(t * 1.1));
        else if (k == 'wave') for (let i = -1; i < w / 120 + 1; i++) st(p, i * 120 + 10 * Math.sin(t * .8), q.y + 1.6 * Math.sin(t * 1.3), 1, 0, .8);
        else if (k == 'snow') for (let i = 0; i < q.n; i++) st(p, (hs(i, 1) * w + 12 * Math.sin(t * .6 + i)) % w, (hs(i, 2) * 262 + t * (16 + hs(i, 3) * 16)) % 262, .5 + hs(i, 4) * .7, 0, .9);
        else if (k == 'dust') for (let i = 0; i < q.n; i++) st(p, (hs(i, 1) * w + t * 3) % w, 190 + hs(i, 2) * 60 + 6 * Math.sin(t * .4 + i), .5, 0, .5);
        else if (k == 'smoke') for (let i = 0; i < 3; i++) { const u = (t * .25 + i / 3) % 1; st(p, q.x + 10 * u + 3 * Math.sin(t + i), q.y - 50 * u, (.5 + u) * (q.s || 1), 0, .8 * (1 - u)); }
        else if (k == 'wheel') { const a = t * .22; st(p, q.x, q.y, 1, a); for (let i = 0; i < 8; i++) { const an = a + i / 8 * TAU; st(m.cab[i], q.x + Math.cos(an) * q.r, q.y + Math.sin(an) * q.r, 1.3); } }
        else if (k == 'bulbs') for (let i = 0; i < w / 26; i++) { const u = (i + .5) / (w / 26), yy = q.y + 12 * Math.sin(u * Math.PI * 2) * (u < .5 ? 1 : -.4) + (u < .5 ? 8 : 0); st(p[i % 4], u * w, q.y + 22 * Math.sin(u * Math.PI) * .6 + 2, 1, 0, mv ? .55 + .45 * Math.sin(t * 3 + i * 1.7) : 1); }
        else if (k == 'balloon') for (let i = 0; i < q.n; i++) { const u = (t * .03 + hs(i, 7)) % 1; st(p[i % 4], (hs(i, 8) * .8 + .1) * w + 14 * Math.sin(t * .5 + i), 250 - u * 290, .8, .1 * Math.sin(t + i)); }
        else if (k == 'flag') st(p[mv ? (t * 5 | 0) % 3 : 1], q.x, q.y, q.s || 1, 0, 1, q.d || 1);
        else if (k == 'banner') st(p, q.x, q.y, 1, .04 * Math.sin(t * 1.4 + q.x));
        else if (k == 'stars' || k == 'spark') for (let i = 0; i < q.n; i++) { const a = .5 + .5 * Math.sin(t * (1.2 + hs(i, 5)) + i * 2); st(p, hs(i, 1) * w, k == 'spark' ? 96 + hs(i, 2) * 90 : 14 + hs(i, 2) * 120, .5 + a * .7, 0, mv ? a : .8); }
        else if (k == 'earth') st(p, (q.x - A.t * .4) * w, q.y + A.t * 14, 1.2);
        else if (k == 'comet') { const u = (t % 11) / 1.6; if (u < 1 && mv) st(p, w * (.1 + u * .7), q.y + u * 60, 1, .42, Math.sin(u * Math.PI)); }
        else if (k == 'mill') st(p, q.x, q.y, 1, t * .7);
        else if (k == 'weed') st(p, q.x, q.y, q.s || 1, .14 * Math.sin(t * 1.2 + q.x));
        else if (k == 'bubble') for (let i = 0; i < q.n; i++) { const u = (t * (.05 + hs(i, 3) * .04) + hs(i, 7)) % 1; st(p, (hs(i, 8) * .9 + .05) * w + 6 * Math.sin(t * 1.4 + i), 262 - u * 270, .6 + hs(i, 4), 0, .8); }
        else if (k == 'shoal') { const d = q.v > 0 ? 1 : -1, xx = ((t * Math.abs(q.v) + 60) % (w + 160)) - 80; st(p, d > 0 ? xx : w - xx, q.y + 6 * Math.sin(t * .7), q.s || 1, 0, .9, d); }
      }
    }
    function frame() {
      A.raf = 0;
      if (A.dead || !front.isConnected) return;
      const n = now(), cm = calm(), hid = document.hidden || (typeof GH != 'undefined' && GH.held) || (typeof SN != 'undefined' && SN && SN.paused);
      let dt = Math.min(.1, (n - A.last) / 1000);
      A.last = n;
      if (hid) dt = 0;
      if (A.repaint) { A.repaint = false; A.b.paint(bx, A.t); }
      A.T += cm ? 0 : dt;
      const s = A.s, u = A.b.u;
      fx.setTransform(1, 0, 0, 1, 0, 0);
      fx.clearRect(0, 0, front.width, front.height);
      fx.setTransform(u * s, 0, 0, u * s, 0, 0);
      ambDraw(A.T + 20, dt, !cm);
      fx.setTransform(s, 0, 0, s, 0, 0);
      // the customers, the far ones first
      let busy = false;
      const sp = Math.max(240, A.W * .5);
      for (const a of A.actors) {
        a.t += dt;
        const r = a.rig, c = a.c;
        if (a.state == 'in') {
          a.x = Math.max(a.tx, a.x - sp * dt); r.set('walk', -1); busy = true;
          if (a.x <= a.tx) { a.state = 'wait'; a.t = 0; r.land(.5); const cu = cuOf(a.id); if (cu) { cu.classList.remove('in'); cu.classList.add('here'); } }
        } else if (a.state == 'out') {
          busy = true;
          if (a.t < .25 && !a.waved) r.set('wave'); else { a.x -= sp * 1.05 * dt; r.set('walk', -1); }
          if (a.x < -a.h * .6) a.gone = true;
        } else {
          if (Math.abs(a.x - a.tx) > 1) { const d = Math.sign(a.tx - a.x); a.x += d * Math.min(Math.abs(a.tx - a.x), sp * .7 * dt); r.set('walk', d); busy = true; }
          else if (c.state == 'happy' || c.state == 'pay') { r.set(a.t < .75 || c.state == 'pay' ? 'happy' : a.sip ? 'drink' : 'eat'); if (a.t >= .75 && !a.ate && c.state == 'happy') { a.ate = 1; (a.sip ? SND.sip : SND.munch)(); } }
          else if (a.huh > 0 || c.state == 'sad') { a.huh -= dt; r.set('huh'); } // HERO-SNACK-PLAY: a customer who waited too long
          else if (a.t < .9 && a.fresh !== false) r.set('think');
          else r.set(a.low ? 'tap' : 'idle');
        }
        if ((a.state == 'in' || a.state == 'out') && !cm && r.pose == 'walk') { a.step += dt; if (a.step > .28) { a.step = 0; if (a.x > 0 && a.x < A.W) SND.step(); } }
        for (const f of a.fr) { f.rig.set(r.pose == 'eat' || r.pose == 'drink' || r.pose == 'think' || r.pose == 'huh' ? 'idle' : r.pose, -1); f.rig.update(dt, cm); f.rig.draw(fx, a.x + f.dx + (a.state == 'in' ? a.h * f.lag * 2 : 0), a.y - a.h * .05, a.h * .8); }
        r.update(dt, cm);
        r.draw(fx, a.x, a.y, a.h);
      }
      if (A.actors.some(a => a.gone)) A.actors = A.actors.filter(a => !a.gone);
      // the awning's shade
      if (A.shade) fx.drawImage(A.shade, 0, 0, 8, A.shade.height, 0, 40, A.W, 60);
      A.dirty = false;
      // calm mode: a frame only when something changed (and a slow one for the blinks); otherwise every frame
      if (!cm) go(); else if (busy) go(); else A.slowT = setTimeout(go, 400);
    }
    function go() { if (!A.raf && !A.dead) { clearTimeout(A.slowT); A.raf = requestAnimationFrame(frame); } }
    Object.assign(A, {
      sync, resize, go,
      // the customer got its snack: it takes the first thing of the order in its paw
      serve(c, html) {
        const a = actorOf(c);
        if (!a) return;
        a.t = 0; a.huh = 0; a.fresh = false;
        const id = c.order[0], stn = (SN_ING[id] || [])[1];
        a.sip = stn == 'juice' || id == 'milk' || c.order.includes('blend');
        a.rig.hold(SNART.food(c.order.find(x => x != 'blend' && x != 'icecube') || id), 1);
        a.rig.land(.8);
        SNART.give(html, [A.rect.left + a.x, A.rect.top + a.y - a.h * .45]);
        go();
      },
      huh(c) { const a = actorOf(c); if (a) { a.huh = 1.3; a.fresh = false; go(); } },
      // the customers look at the plate (a food was put on it)
      look() { for (const a of A.actors) if (a.sel && a.state == 'wait') { a.fresh = false; a.rig.look(0, 1, 1.1); } go(); },
      at(c) { const a = actorOf(c); return a ? [A.rect.left + a.x, A.rect.top + a.y - a.h * .7] : null; },
      stop() { A.dead = true; cancelAnimationFrame(A.raf); clearTimeout(A.slowT); dropEnd(); },
    });
    resize();
    go();
    return A;
  };

  // ---- the menu's pictures: canvas[data-snp="p:beach"] a place, "h:beach" the hero's backdrop, "c:cat:3" a customer ----
  SNART.pics = () => {
    for (const c of document.querySelectorAll('canvas[data-snp]')) {
      const [k, a, b, d] = c.dataset.snp.split(':');
      try {
        if (k == 'p') SNART.thumb(c, a, +b || .5, { wide: 1.9, ax: .62 });
        else if (k == 'h') SNART.thumb(c, a, .5, { wide: 3 });
        else if (k == 'c') SNART.portrait(c, a, +b || 0, { pose: d || 'idle', full: d == 'wave' });
      } catch (e) {}
    }
  };
})();
