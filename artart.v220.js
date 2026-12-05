/* Whistlestop artart v220. BUILT by tools/build.py from 73-artx.js, 73b-artx-pics.js: never edit by hand.
   index.html v220 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v220.js. */
/* ---------- AART: the Art Studio's art and feel (HERO-ART) ----------
   Its own Game Room part (artart.<VER>.js, tools/build.py PARTS; GAME_PARTS loads it with the games, after games). The Art Studio
   (66-colornum.js, 68-lowpoly.js, 70-art.js, 72-shapes.js) asks AART at run time and works as before without it (AART.on = false,
   or the part missing): every hook there is `typeof AART != 'undefined' && AART.on`. Its CSS is in 49-game-art.css (.aa-*).
     AART.on / AART.m3 / AART.pxFit   switches: everything here / the three-mode menu / start a pixel picture whole on a tablet
                               (pxFit is off: squares stay 40 px, the v195 rule; flipping it is the owner's call)
     AART.grain()              true when the crayon grain alone can be laid over a piece (fill="url(#aapk)")
     AART.pat(t, c, id)        the crayon ('k') or marker ('m') fill of colour c as an SVG pattern over one shared grain tile
     AART.paper()              sets --aa-paper (the paper's grain, one small tile that repeats) once
     AART.fill(svg, ids, olds, pt, cx, cy)   a fill floods out from the tap with a wobbly wet edge and a soft bell that rises
     AART.chime(soft)          the bell alone (pixel squares)
     AART.map(regs)            the picture as a map of pieces (which piece is where, how big, its neighbours, the best spot
                               for its number); null where there is no canvas
     AART.snap(M, x, y, rad, ok)   the piece at (x, y), or the nearest piece within rad that ok(i) allows (tap help); -1: none
     AART.thin(M, i, k)        true when piece i is a sliver no finger can hit at k pixels a unit
     AART.alive(el, then)      the finished picture lifts into a frame and comes alive for two seconds, then then()
     AART.pic(id) / AART.shSVG(d, fills, o)   a number picture redrawn as line art (73b-artx-pics.js) and its drawing
     AART.menuHTML(tab) / AART.tab(tab)       the three-mode menu (Pictures, Pixel Art, Neon) and My gallery
   Nothing here moves in calm mode or with reduced motion (the callers ask artCalm() first; AART.fill and AART.alive ask again). */
const AART = (() => {
  const A = { on: true, m3: true, pxFit: false, INK: '#3b2a22' };
  const can = (w, h) => { try { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext && c.getContext('2d') ? c : null; } catch (e) { return null; } };
  const calm = () => (typeof artCalm == 'function' ? artCalm() : false);
  const f1 = n => +(+n).toFixed(1);

  /* ---- grain: one 128 px tile each (paper, crayon, marker), made once; they repeat without a seam ---- */
  const TX = {};
  function tex(kind) {
    if (kind in TX) return TX[kind];
    const N = 128, c = can(N, N);
    if (!c) return (TX[kind] = '');
    const x = c.getContext('2d'), r = rng(kind.charCodeAt(0) * 977 + 131);
    // a short stroke drawn nine times around the tile, so the tile repeats
    const st = (px, py, len, ang, w, col, al) => {
      x.strokeStyle = col; x.globalAlpha = al; x.lineWidth = w; x.lineCap = 'round';
      const dx = Math.cos(ang) * len / 2, dy = Math.sin(ang) * len / 2;
      for (let ox = -N; ox <= N; ox += N) for (let oy = -N; oy <= N; oy += N) {
        if (px + ox < -len || px + ox > N + len || py + oy < -len || py + oy > N + len) continue;
        x.beginPath(); x.moveTo(px + ox - dx, py + oy - dy); x.lineTo(px + ox + dx, py + oy + dy); x.stroke();
      }
    };
    if (kind == 'p') { // paper: short fibres, dark and light, and a fine tooth
      for (let i = 0; i < 520; i++) st(r() * N, r() * N, 1 + r() * 2, r() * 7, .8, '#6b5a48', .035 + r() * .05);
      for (let i = 0; i < 150; i++) st(r() * N, r() * N, 5 + r() * 12, r() * 7, .7, '#6b5a48', .03 + r() * .045);
      for (let i = 0; i < 170; i++) st(r() * N, r() * N, 4 + r() * 10, r() * 7, .9, '#ffffff', .1 + r() * .16);
    } else if (kind == 'k') { // crayon: wax skips the paper's tooth (light gaps along the stroke), heavier where it was pressed
      for (let i = 0; i < 46; i++) st(r() * N, r() * N, 40 + r() * 70, (r() - .5) * .16, 2.5 + r() * 5, '#000000', .025 + r() * .035);
      for (let i = 0; i < 900; i++) st(r() * N, r() * N, 2 + r() * 9, (r() - .5) * .5, .7 + r() * 1.1, '#ffffff', .12 + r() * .3);
      for (let i = 0; i < 420; i++) st(r() * N, r() * N, .6 + r() * 1.4, r() * 7, 1 + r() * .9, '#ffffff', .2 + r() * .3);
    } else { // marker: long even strokes that overlap in darker bands, a few dry streaks
      for (let i = 0; i < 9; i++) { const y = (i + r() * .6) * N / 9; st(N / 2, y, N * 1.2, 0, 2.5 + r() * 3.5, '#000000', .05 + r() * .05); }
      for (let i = 0; i < 26; i++) st(r() * N, r() * N, 30 + r() * 80, 0, .6 + r() * .8, '#ffffff', .07 + r() * .12);
      for (let i = 0; i < 16; i++) st(r() * N, r() * N, 20 + r() * 50, 0, .8, '#000000', .04 + r() * .04);
    }
    try { return (TX[kind] = c.toDataURL('image/png')); } catch (e) { return (TX[kind] = ''); }
  }
  // the shared grain pictures live once in the page; every pattern points at them
  function defs() {
    if (document.getElementById('aadefs')) return true;
    const k = tex('k'), m = tex('m');
    if (!k || !m || !document.body || !document.body.insertAdjacentHTML) return false;
    document.body.insertAdjacentHTML('beforeend', `<svg id="aadefs" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute"><defs>` +
      `<image id="aagk" href="${k}" width="64" height="64"/><image id="aagm" href="${m}" width="64" height="64"/>` +
      `<pattern id="aapk" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><use href="#aagk"/></pattern></defs></svg>`);
    return true;
  }
  // the crayon grain alone (url(#aapk)), laid over a coloured piece of a number picture; false where there is no screen
  A.grain = () => { try { return A.on && defs(); } catch (e) { return false; } };
  A.pat = (t, c, id) => {
    try {
      if (!A.on || (t != 'k' && t != 'm') || !defs()) return '';
      return `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(${t == 'k' ? 24 : -32})">` +
        `<rect width="64" height="64" fill="${c}"/><use href="#aag${t}"/></pattern>`;
    } catch (e) { return ''; }
  };
  A.paper = () => {
    try {
      if (!A.on || A.paper.done) return;
      const p = tex('p');
      if (p) { document.documentElement.style.setProperty('--aa-paper', `url(${p})`); A.paper.done = 1; }
    } catch (e) {}
  };

  /* ---- sound: a soft bell that climbs a scale while fills follow each other, and starts again after a rest ---- */
  const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28];
  let SN = 0, ST = 0;
  A.chime = soft => {
    if (typeof tone != 'function' || typeof NOTE != 'function') return;
    const t = typeof performance != 'undefined' ? performance.now() : Date.now();
    if (t - ST > 1800) SN = 0;
    if (soft && t - ST < 45) return;
    ST = t;
    const k = SN < SCALE.length ? SN : SCALE.length - 5 + (SN - SCALE.length) % 5, f = NOTE(62 + SCALE[k]), v = (soft ? .05 : .085) * (calm() ? .6 : 1);
    SN++;
    tone(f, soft ? .22 : .5, 0, 'sine', v);
    tone(f * 2, soft ? .12 : .3, .004, 'sine', v * .32);
    if (!soft) { tone(f * 3.01, .16, .004, 'sine', v * .1); tone(f / 2, .42, 0, 'sine', v * .45); } // a shimmer on top, a warm note under it
  };

  /* ---- the fill floods out from the finger: the old colours stay on copies of the pieces, clipped to outside a wobbly shape
     that grows from the tap as far as the pieces reach; a light wet edge runs with it. Only that small layer is redrawn. ---- */
  let FC = 0;
  // the growing wobbly shape at time u (0..1), as points round pt
  const blob = (pt, r, u, ph, K = 26) => {
    const wob = .1 * (1 - u * .6), out = [];
    for (let k = 0; k < K; k++) {
      const a = k / K * Math.PI * 2, rr = r * (1 + wob * Math.sin(a * 3 + ph[0] + u * 3) + wob * .7 * Math.sin(a * 5 + ph[1] - u * 4) + wob * .5 * Math.sin(a * 8 + ph[2]));
      out.push([pt[0] + Math.cos(a) * rr, pt[1] + Math.sin(a) * rr]);
    }
    return out;
  };
  /* A page with a map of its pieces (a mandala, a window, an animal: svg.__aaM, set by artPage) floods on one canvas over the page:
     the map says which pixels of the pieces are on show (ring over ring), so the old colour is painted there once, and each frame
     only cuts the grown shape out of that picture and strokes the wet edge on what is left. No SVG is redrawn while it runs
     (redrawing 180 patterned pieces a frame fell to 34 fps at a 6x CPU throttle; this holds the page's own rate).
     Only for plain old colours (white, a colour); a textured old fill takes the SVG way below. false: not done here. */
  function floodMap(svg, box, M, ids, olds, pt, cx, cy, sb, bb, X, Y, W) {
    const n = M.area.length, col = new Uint32Array(n + 1), le = new Uint8Array(new Uint32Array([0x01020304]).buffer)[0] == 4;
    let any = 0, R = 0;
    for (let k = 0; k < ids.length; k++) {
      const o = olds[k], i = ids[k];
      if (o == null || !(i >= 0 && i < n)) continue;
      const m = /^#([0-9a-f]{6})$/i.exec(o) || (/^#([0-9a-f]{3})$/i.test(o) ? [0, o.slice(1).replace(/./g, '$&$&')] : null);
      if (!m) return false;
      const v = parseInt(m[1], 16), r = v >> 16, g = v >> 8 & 255, b = v & 255;
      col[i + 1] = le ? (255 << 24 | b << 16 | g << 8 | r) >>> 0 : (r << 24 | g << 16 | b << 8 | 255) >>> 0; any = 1;
    }
    const H = M.W >> 1, c0 = can(H, H); // every second pixel of the map is enough: the picture of the old colours is smoothed up to the screen once
    if (!any || !c0) return !any;
    for (const i of ids) { const e = svg.querySelector(`path[data-i="${i}"]`); if (e) e.classList.remove('popfill'); } // the old blink would redraw the whole page every frame
    const x0 = c0.getContext('2d'), im = x0.createImageData(H, H), px = new Uint32Array(im.data.buffer), id = M.id, dist = M.dist, K = M.K / 2, P = [pt[0] * K, pt[1] * K];
    let ax = H, ay = H, bx = -1, by = -1;
    for (let p = 0, y = 0; y < H; y++) for (let x = 0, q = y * 2 * M.W; x < H; x++, p++, q += 2) {
      const c = col[id[q]];
      if (c && dist[q] > 4) { /* not the two pixels next to its line: the line is drawn over half of them */ px[p] = c; if (x < ax) ax = x; if (x > bx) bx = x; if (y < ay) ay = y; if (y > by) by = y; }
    }
    if (bx < 0) return true;
    x0.putImageData(im, 0, 0);
    for (const [a, b] of [[ax, ay], [bx, ay], [ax, by], [bx, by]]) R = Math.max(R, Math.hypot(a - P[0], b - P[1])); // as far as the pieces' corners
    R = R * 1.12 + 8;
    // the layer is only as big as the pieces and has one pixel a screen pixel (a bigger one, scaled every frame, cost three times the drawing)
    const k = sb.width / W, z = Math.min(2, k / K), w0 = bx - ax + 1, h0 = by - ay + 1, cw = Math.max(1, Math.round(w0 * z)), ch = Math.max(1, Math.round(h0 * z)), c1 = can(cw, ch), cv = can(cw, ch);
    if (!c1 || !cv) return false;
    c1.getContext('2d').drawImage(c0, ax, ay, w0, h0, 0, 0, cw, ch);
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:absolute;left:${f1(sb.left - bb.left + (ax / K - X) * k)}px;top:${f1(sb.top - bb.top + (ay / K - Y) * k)}px;width:${f1(w0 / K * k)}px;height:${f1(h0 / K * k)}px;pointer-events:none;background:none;box-shadow:none;border-radius:0;z-index:1;will-change:transform`;
    if (getComputedStyle(box).position == 'static') box.style.position = 'relative';
    box.appendChild(cv);
    if (typeof JFX != 'undefined') JFX.pop(cx, cy, 'sparkle', 4);
    const x = cv.getContext('2d'), D = Math.max(340, Math.min(760, 260 + R / K * 2.8)), ph = [Math.random() * 7, Math.random() * 7, Math.random() * 7], lw = Math.max(3, Math.min(12, R * z * .08)), Q = [(P[0] - ax) * z, (P[1] - ay) * z];
    let t0 = 0;
    const f = ts => {
      if (!t0) t0 = ts;
      const u = Math.min(1, (ts - t0) / D), r = Math.max(.4, R * z * (1 - Math.pow(1 - u, 2.4))), q = blob(Q, r, u, ph);
      x.globalCompositeOperation = 'copy'; x.drawImage(c1, 0, 0);
      x.beginPath(); q.forEach((a, i) => (i ? x.lineTo(a[0], a[1]) : x.moveTo(a[0], a[1]))); x.closePath();
      x.globalCompositeOperation = 'destination-out'; x.fill();
      x.globalCompositeOperation = 'source-atop'; x.lineJoin = 'round'; x.strokeStyle = '#fff';
      x.globalAlpha = .3 * (1 - u * u); x.lineWidth = lw * 2.6; x.stroke(); x.globalAlpha = .8 * (1 - u * u); x.lineWidth = lw; x.stroke(); x.globalAlpha = 1;
      if (u < 1 && cv.isConnected) requestAnimationFrame(f); else cv.remove();
    };
    f(performance.now());
    return true;
  }
  A.fill = (svg, ids, olds, pt, cx, cy) => {
    A.chime(false);
    if (typeof JFX != 'undefined') JFX.buzz(6);
    const box = svg && svg.parentNode;
    if (calm() || !box || !svg.isConnected) return true;
    const NS = 'http://www.w3.org/2000/svg', vb = svg.viewBox && svg.viewBox.baseVal, X = vb ? vb.x : 0, Y = vb ? vb.y : 0, W = vb && vb.width ? vb.width : 300, H = vb && vb.height ? vb.height : 300;
    const sb = svg.getBoundingClientRect(), bb = box.getBoundingClientRect(), ku = W / (sb.width || 1);
    if (!pt) pt = [X + (cx - sb.left) * ku, Y + (cy - sb.top) * ku];
    if (svg.__aaM && floodMap(svg, box, svg.__aaM, ids, olds, pt, cx, cy, sb, bb, X, Y, W)) return true;
    const id = 'aaf' + (++FC), ov = document.createElementNS(NS, 'svg'), cp = document.createElementNS(NS, 'clipPath'), cpp = document.createElementNS(NS, 'path'),
      cq = document.createElementNS(NS, 'clipPath');
    let rim = document.createElementNS(NS, 'path'), rim2 = document.createElementNS(NS, 'path');
    ov.setAttribute('viewBox', `${X} ${Y} ${W} ${H}`); ov.setAttribute('aria-hidden', 'true');
    ov.style.cssText = `position:absolute;left:${sb.left - bb.left}px;top:${sb.top - bb.top}px;width:${sb.width}px;height:${sb.height}px;pointer-events:none;will-change:transform;background:none;box-shadow:none;border-radius:0`;
    // pieces lie over each other in a number picture (the face over the mane) and in a mandala or a window (ring over ring), so there
    // the copies go into the picture itself, each right after its piece, with its own wet edge; an animal has 700 facets side by
    // side: there one small layer over the page is redrawn
    const inl = svg.classList.contains('aa-pic') || svg.childElementCount <= 420, host = inl ? svg : ov, mine = [cp, cq, rim, rim2], rims = [];
    cp.id = id; cpp.setAttribute('clip-rule', 'evenodd'); cp.appendChild(cpp); host.appendChild(cp); cq.id = id + 'q'; host.appendChild(cq);
    let R = 0, n = 0, last = null;
    ids.forEach((i, k) => {
      const p = svg.querySelector(`path[data-i="${i}"]`);
      if (!p || olds[k] == null) return;
      p.classList.remove('popfill');
      const c = p.cloneNode(false);
      c.removeAttribute('data-i'); c.removeAttribute('class'); c.removeAttribute('style'); c.setAttribute('fill', olds[k]); c.setAttribute('clip-path', `url(#${id})`); c.setAttribute('pointer-events', 'none');
      if (!inl) ov.appendChild(c);
      else {
        const g = p.nextElementSibling; (g && g.classList.contains('aa-g') ? g : p).after(c); mine.push(c); last = c; // over the piece and its grain
        if (ids.length > 1) { // one thin wet edge a piece, clipped to that piece
          const cl = document.createElementNS(NS, 'clipPath'), cq1 = p.cloneNode(false), r1 = document.createElementNS(NS, 'path');
          cl.id = id + 'q' + k; cq1.removeAttribute('data-i'); cq1.removeAttribute('class'); cq1.removeAttribute('style'); cl.appendChild(cq1); host.appendChild(cl);
          r1.setAttribute('fill', 'none'); r1.setAttribute('stroke', '#fff'); r1.setAttribute('stroke-width', '3'); r1.setAttribute('pointer-events', 'none'); r1.setAttribute('clip-path', `url(#${id}q${k})`);
          c.after(r1); mine.push(cl, r1); rims.push(r1);
        }
      }
      const q = p.cloneNode(false); q.removeAttribute('data-i'); q.removeAttribute('class'); q.removeAttribute('style'); cq.appendChild(q);
      if (n++ < 48) { // how far the colour has to run: the far corner of the pieces from the tap
        const b = p.getBoundingClientRect();
        for (const [a, e] of [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom]]) R = Math.max(R, Math.hypot(X + (a - sb.left) * ku - pt[0], Y + (e - sb.top) * ku - pt[1]));
      }
    });
    if (!n) return true;
    R = Math.min(R || 60, Math.hypot(W, H)) * 1.12 + 4;
    rim.setAttribute('fill', 'none'); rim.setAttribute('stroke', '#fff'); rim.setAttribute('stroke-width', f1(Math.max(1.6, Math.min(5, R * .05)))); rim.setAttribute('clip-path', `url(#${id}q)`);
    rim2.setAttribute('fill', 'none'); rim2.setAttribute('stroke', '#fff'); rim2.setAttribute('stroke-width', f1(Math.max(5, Math.min(16, R * .16)))); rim2.setAttribute('clip-path', `url(#${id}q)`); rim.setAttribute('pointer-events', 'none'); rim2.setAttribute('pointer-events', 'none');
    if (inl) { if (ids.length == 1) { last.after(rim2); rim2.after(rim); } else rim = rim2 = rims[0]; } else { ov.appendChild(rim2); ov.appendChild(rim); if (getComputedStyle(box).position == 'static') box.style.position = 'relative'; box.appendChild(ov); }
    if (typeof JFX != 'undefined') JFX.pop(cx, cy, 'sparkle', 4);
    const D = Math.max(340, Math.min(760, 260 + R * 2.8)), ph = [Math.random() * 7, Math.random() * 7, Math.random() * 7], K = 26;
    let t0 = 0;
    const f = ts => {
      if (!t0) t0 = ts;
      const u = Math.min(1, (ts - t0) / D), r = Math.max(.2, R * (1 - Math.pow(1 - u, 2.4))), wob = .1 * (1 - u * .6);
      let d = '';
      for (let k = 0; k < K; k++) {
        const a = k / K * Math.PI * 2, rr = r * (1 + wob * Math.sin(a * 3 + ph[0] + u * 3) + wob * .7 * Math.sin(a * 5 + ph[1] - u * 4) + wob * .5 * Math.sin(a * 8 + ph[2]));
        d += (k ? 'L' : 'M') + f1(pt[0] + Math.cos(a) * rr) + ' ' + f1(pt[1] + Math.sin(a) * rr);
      }
      d += 'Z';
      cpp.setAttribute('d', `M${X - 9} ${Y - 9}H${X + W + 9}V${Y + H + 9}H${X - 9}Z` + d);
      if (rims.length) { const o = (.75 * (1 - u * u)).toFixed(2); for (const r1 of rims) { r1.setAttribute('d', d); r1.setAttribute('stroke-opacity', o); } }
      else { rim.setAttribute('d', d); rim.setAttribute('stroke-opacity', (.8 * (1 - u * u)).toFixed(2)); rim2.setAttribute('d', d); rim2.setAttribute('stroke-opacity', (.3 * (1 - u * u)).toFixed(2)); }
      if (u < 1 && (inl ? rim.isConnected : ov.isConnected)) requestAnimationFrame(f); else if (inl) mine.forEach(e => e.remove()); else ov.remove();
    };
    f(performance.now());
    return true;
  };

  /* ---- the picture as a map of pieces: drawn once into a 600 px canvas, one colour code a piece (blended edge pixels match no
     code and count as lines). From it: the piece at a point, each piece's size on show, its neighbours with the length of the
     shared edge, and the spot farthest from its edges (for its number; that distance tells a sliver from a piece a finger can hit). ---- */
  A.map = regs => {
    const K = 2, W = 300 * K, c = can(W, W);
    if (!A.on || !c || typeof Path2D == 'undefined') return null;
    let px, id;
    try {
      const x = c.getContext('2d', { willReadFrequently: true }), code = i => (Math.imul(i + 1, 0x9E3779B1) >>> 0) & 0xFFFFFF, back = new Map();
      regs.forEach((r, i) => {
        if (r.ov) return;
        const n = code(i); back.set(n, i + 1);
        x.save(); x.scale(K, K);
        const m = r.t && /rotate\(([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)\)/.exec(r.t);
        if (m) { x.translate(+m[2], +m[3]); x.rotate(m[1] * Math.PI / 180); x.translate(-m[2], -m[3]); }
        x.fillStyle = '#' + n.toString(16).padStart(6, '0'); x.fill(new Path2D(r.d)); x.restore();
      });
      px = x.getImageData(0, 0, W, W).data;
      id = new Int16Array(W * W);
      for (let p = 0, q = 0; p < id.length; p++, q += 4) id[p] = px[q + 3] == 255 ? back.get(px[q] << 16 | px[q + 1] << 8 | px[q + 2]) || 0 : 0;
    } catch (e) { return null; }
    const n = regs.length, area = new Float32Array(n), nb = Array.from({ length: n }, () => new Map()), dist = new Uint16Array(W * W), BIG = 60000;
    for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) {
      const p = y * W + x, a = id[p];
      if (!a) { dist[p] = 0; continue; }
      area[a - 1]++;
      const edge = x == 0 || y == 0 || x == W - 1 || y == W - 1 || id[p - 1] != a || id[p + 1] != a || id[p - W] != a || id[p + W] != a;
      dist[p] = edge ? 0 : BIG;
      for (const q of [x < W - 3 ? p + 3 : -1, y < W - 3 ? p + 3 * W : -1]) { // a neighbour: the piece three pixels on, past the line
        const b = q < 0 ? 0 : id[q];
        if (b && b != a) { nb[a - 1].set(b - 1, (nb[a - 1].get(b - 1) || 0) + 1); nb[b - 1].set(a - 1, (nb[b - 1].get(a - 1) || 0) + 1); }
      }
    }
    // distance to the nearest edge (3-4 chamfer, two passes)
    for (let y = 1; y < W - 1; y++) for (let x = 1; x < W - 1; x++) {
      const p = y * W + x; let d = dist[p];
      if (!d) continue;
      d = Math.min(d, dist[p - 1] + 3, dist[p - W] + 3, dist[p - W - 1] + 4, dist[p - W + 1] + 4); dist[p] = d;
    }
    const lab = Array.from({ length: n }, () => null), best = new Uint16Array(n);
    for (let y = W - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) {
      const p = y * W + x; let d = dist[p];
      if (!d) continue;
      d = Math.min(d, dist[p + 1] + 3, dist[p + W] + 3, dist[p + W + 1] + 4, dist[p + W - 1] + 4); dist[p] = d;
      const a = id[p] - 1;
      if (d > best[a]) { best[a] = d; lab[a] = [x / K, y / K]; }
    }
    const rin = new Float32Array(n);
    for (let i = 0; i < n; i++) { area[i] /= K * K; rin[i] = best[i] / 3 / K + .5; }
    return { K, W, id, area, nb, lab, rin, dist };
  };
  A.at = (M, x, y) => { const X = Math.round(x * M.K), Y = Math.round(y * M.K); return X < 0 || Y < 0 || X >= M.W || Y >= M.W ? -1 : M.id[Y * M.W + X] - 1; };
  A.snap = (M, x, y, rad, ok) => {
    const X = Math.round(x * M.K), Y = Math.round(y * M.K), R = Math.max(1, Math.round(rad * M.K)), i0 = A.at(M, x, y);
    if (i0 >= 0 && ok(i0)) return i0;
    let bd = R * R + 1, bi = -1;
    for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
      const d = dx * dx + dy * dy, xx = X + dx, yy = Y + dy;
      if (d >= bd || xx < 0 || yy < 0 || xx >= M.W || yy >= M.W) continue;
      const i = M.id[yy * M.W + xx] - 1;
      if (i >= 0 && i != i0 && ok(i)) { bd = d; bi = i; }
    }
    return bi;
  };
  // a sliver: on show, but the widest spot inside it is under about 5 px across on this screen (k pixels a unit): no finger hits it.
  // (At 380 px a quarter of the fox's 740 facets are that thin; a wider rule would colour whole patches at one tap.)
  A.thin = (M, i, k) => M.area[i] > 0 && M.rin[i] * k < 2.5;
  // the slivers that touch the pieces just filled and that ok(i) allows: they take the same colour (five at the most a tap)
  A.slivers = (M, ids, k, ok) => {
    const out = [], seen = new Set(ids);
    for (const i of ids) for (const j of M.nb[i].keys()) if (out.length < 5 && !seen.has(j) && A.thin(M, j, k) && ok(j)) { seen.add(j); out.push(j); }
    return out;
  };

  /* ---- a finished picture comes alive: it lifts off the page into a frame in the middle of the screen, its parts move
     (a blink, a wave: the .aa-* classes of 49-game-art.css under .aa-live), sparkles and a little tune, then then() ---- */
  A.alive = (el, then) => {
    try {
      if (!A.on || calm() || !el || !el.isConnected || !el.getBoundingClientRect) return false;
      const r = el.getBoundingClientRect();
      if (!(r.width > 40)) return false;
      let pic = null, kind = 'b';
      const sv = el.querySelector && (el.querySelector('svg[id]') || el.querySelector('svg')), cv = el.tagName == 'CANVAS' ? el : el.querySelector && el.querySelector('canvas');
      if (sv) {
        pic = sv.cloneNode(true); kind = sv.id == 'stsvg' ? 't' : 's';
        pic.removeAttribute('id'); pic.setAttribute('viewBox', '0 0 300 300'); pic.setAttribute('aria-hidden', 'true');
        pic.querySelectorAll('text').forEach(t => t.remove());
      } else if (cv) {
        pic = can(cv.width, cv.height);
        if (pic) pic.getContext('2d').drawImage(cv, 0, 0);
        if (el.classList && el.classList.contains('neon') || cv.id == 'ncv') kind = 'n';
      }
      if (!pic) return false;
      const o = document.createElement('div'), side = Math.min(r.width, r.height), big = Math.min(innerWidth * .8, innerHeight * .68), sc = Math.max(.6, Math.min(1.5, big / side));
      o.className = 'aa-live aa-k' + kind; o.setAttribute('aria-hidden', 'true');
      const C = ['y', 'y1', 'p1', 'c1', 'w'];
      o.innerHTML = `<div class="aa-lf" style="left:${f1(r.left + (r.width - side) / 2)}px;top:${f1(r.top + (r.height - side) / 2)}px;width:${f1(side)}px;height:${f1(side)}px;` +
        `--dx:${f1(innerWidth / 2 - (r.left + r.width / 2))}px;--dy:${f1(innerHeight / 2 - (r.top + r.height / 2))}px;--sc:${sc.toFixed(3)}"><div class="aa-fr"><div class="aa-pp"></div></div>` +
        Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2 + .3, d = 56 + (i % 3) * 7, z = 14 + (i % 4) * 7; return `<svg class="art aa-sp" viewBox="-10 -10 20 20" style="left:${f1(50 + Math.cos(a) * d)}%;top:${f1(50 + Math.sin(a) * d)}%;width:${z}px;height:${z}px;animation-delay:${350 + (i * 5 % 12) * 90}ms">${aSp(0, 0, 9, C[i % 5])}</svg>`; }).join('') + '</div>';
      o.querySelector('.aa-pp').appendChild(pic);
      document.body.appendChild(o);
      if (typeof SFX != 'undefined') SFX.chime();
      if (typeof JFX != 'undefined') {
        JFX.buzz(20);
        setTimeout(() => { if (o.isConnected) JFX.pop(innerWidth / 2, innerHeight * .42, 'confetti'); }, 380);
        [0, 2, 4, 7].forEach((s, i) => JFX.note(s, { type: 'sine', vol: .07, d: .3, root: 72, t: .45 + i * .16 }));
      }
      setTimeout(() => { try { then(); } finally { o.classList.add('out'); setTimeout(() => o.remove(), 320); } }, 2000);
      return true;
    } catch (e) { return false; }
  };

  /* ---- the three-mode menu (three modes where there were seven tabs and More): Pictures (today's picture, the open packs, the
     number pictures, mandalas, windows, animals, then the packs still shut: one page of shelves), Pixel Art (pixel pictures and
     Block Paint), Neon; My gallery beside them. Every word is one the old tabs and headings already had (artMenuHTML and
     classicHTML in 70-art.js, which stay as they were: AART.m3 = false brings the old menu back). ---- */
  A.TABS = [['packs', 'Pictures'], ['pixel', 'Pixel Art'], ['neon', 'Neon'], ['gallery', 'My gallery']];
  A.tab = t => (t == 'pixel' || t == 'paint' ? 'pixel' : t == 'neon' || t == 'gallery' ? t : 'packs');
  // the big picture on a mode's button
  const modeArt = k => {
    const P = (d, f, o) => `<path d="${d}" fill="${f}" stroke="${A.INK}" stroke-width="${o || 2.2}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (k == 'packs') return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false">` + P('M6 8h36v32H6Z', '#fffdf8') + P('M6 31c8-5 14-5 20 0s11 4 16 0v9H6Z', '#22c55e') +
      P('M24 13c6 0 10 5 10 10s-4 9-10 9-10-4-10-9 4-10 10-10Z', '#facc15') + P('M20 22v.5M28 22v.5', 'none', 2.6) + P('M20 26q4 4 8 0', 'none', 2) + '</svg>';
    if (k == 'pixel') { const c = ['#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#f9a8d4', '#ef4444', '#7dd3fc', '#facc15']; return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false">` + c.map((f, i) => `<rect x="${6 + (i % 3) * 12.5}" y="${6 + (i / 3 | 0) * 12.5}" width="11" height="11" rx="3" fill="${f}" stroke="${A.INK}" stroke-width="1.6"/>`).join('') + '</svg>'; }
    if (k == 'neon') return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="4" y="4" width="40" height="40" rx="10" fill="#05010f"/>` +
      ['#f0abfc', '#67e8f9', '#fde047'].map((c, i) => `<path d="M10 ${30 - i * 7}c6-12 10 8 14-2s8-10 14-2" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('') + '</svg>';
    return typeof artIco == 'function' ? artIco('frame', 34) : '';
  };
  A.menuHTML = tab => {
    const st = stS(), cs = cbS(), ss = shS(), mine = t => st.order.filter(k => k[0] == t), m = A.tab(tab);
    const sec = (id, ic, title, body) => `<section class="aa-sec" id="aa-${id}"><h2 class="cbdh aa-h">${ic}<span>${title}</span></h2>${body}</section>`;
    const neu = (ic, t, s2, id) => `<button class="btn game art-new aa-new" id="${id}">${artIco(ic, 44)}<span class="gi"><span class="gt">${t}</span><span class="small">${s2}</span></span>${ico('play', 28)}</button>`;
    const inner = t => { const old = artMenuHTML(t), k = '<div class="scroll art-menu">'; return old.slice(old.indexOf(k) + k.length, old.lastIndexOf('</div>')); };
    let body;
    if (m == 'packs') {
      const parts = inner('packs').split('<section class="art-pack'), packs = parts.slice(1).map(x => '<section class="art-pack' + x), ms = [3, 17, 42, 77, 123, 256, 512, 999], gs = [5, 21, 64, 88, 130, 301];
      body = parts[0] + packs.filter(x => !/^<section class="art-pack shut/.test(x)).join('') +
        sec('shape', ico('paw', 28), `Pictures (${Object.keys(ss.done).length}/${SHAPES.length} done)`,
          `<div class="tipcard">Tap a picture. Color it <b>your way</b>, or <b>by number</b>, with <b>math facts</b>, or with <b>Spanish</b> colors!</div><div class="stgrid art-pk aa-sh">${SHAPES.map(([id, n]) => { const done = ss.done[id]; return `<button class="btn sttile${done ? ' done' : ''}" data-sh="${id}" aria-label="${esc(n)}${done ? ', finished' : ''}"><span class="art-th" data-th="sh:${id}"></span>${done ? `<span class="art-badge">${ico('star', 22)}</span>` : ''}</button>`; }).join('')}</div>`) +
        sec('mandala', artIco('flower', 30), 'Mandalas', neu('flower', 'New Mandala', 'A brand-new design every time', 'newm') +
          `<div class="stgrid art-pk">${mine('m').concat(ms.filter(x => !st.items['m:' + x]).map(x => 'm:' + x)).map(k => artTile(k)).join('')}</div>`) +
        sec('glass', artIco('window', 30), 'Windows', neu('window', 'New Rose Window', 'Stained glass with hundreds of pieces', 'newg') +
          `<div class="stgrid art-pk">${mine('g').concat(gs.filter(x => !st.items['g:' + x]).map(x => 'g:' + x)).map(k => artTile(k)).join('')}</div>`) +
        sec('animal', ico('paw', 28), 'Animals', `<div class="tipcard">Geometric animals made of hundreds of facets. <b>Swipe</b> to paint lots of pieces at once. Use light and dark shades for a 3D look. Pinch with two fingers to zoom.</div><div class="stgrid art-pk">${Object.keys(POLYART).map(id => artTile('p:' + id)).join('')}</div>`) +
        packs.filter(x => /^<section class="art-pack shut/.test(x)).join('');
    } else if (m == 'pixel') {
      const open = CB_PICS.filter(([id]) => cbOpen(id)), shut = CB_PICS.length - open.length;
      body = sec('pixel', artIco('grid', 30), `Pixel Art (${Object.keys(cs.done).length}/${CB_PICS.length} done)`,
        `<div class="tipcard">Pixel pictures: match the numbers to the colors. Drag your finger to color fast! Two fingers move and zoom.</div><div class="cbgrid">${open.map(([id, n]) => { const done = cs.done[id], pr = cs.prog[id], pc = pr ? Math.round(pr.split('').filter(c => c == '1').length / pr.length * 100) : 0; return `<button class="btn cbitem" data-id="${id}"><span class="art-th px" data-th="px:${id}"></span><b>${n}</b><span class="small">${done ? ico('check', 18) + ' Done' : pc ? pc + '%' : 'New'}</span></button>`; }).join('')}</div>` +
        (shut ? `<p class="small art-more">${ico('lock', 18)} ${shut} more pixel pictures open with the picture packs.</p>` : '')) +
        sec('paint', artIco('paint', 30), 'Block Paint', neu('paint', 'New Drawing', 'Paint anything you want, block by block', 'free') +
          (cs.art.length ? `<h3 class="cbdh">My Drawings</h3><div class="cbgrid">${cs.art.map((a, i) => `<button class="btn cbitem" data-art="${i}"><img src="${cbThumb(a.split(',').map(k => k || 'blanco'), true)}" alt=""><b>Drawing ${i + 1}</b></button>`).join('')}</div>` : '<p class="small" style="text-align:center">Your saved drawings show up here.</p>'));
    } else body = inner(m);
    return `<div class="tabs sttabs aa-modes" role="tablist">${A.TABS.map(([k, l]) => `<button class="btn tab aa-mode aa-m-${k} ${k == m ? 'on' : ''}" data-t="${k}" role="tab" aria-selected="${k == m}">${modeArt(k)}<span>${l}</span></button>`).join('')}</div><div class="scroll art-menu aa-menu">${body}</div>`;
  };

  return A;
})();
/* ---------- AART pictures: the fourteen number pictures redrawn as line art (HERO-ART) ----------
   Part artart (after 73-artx.js). The same fourteen ids and names as SHAPES (72-shapes.js), the same colour words (CB_COL), drawn
   as a storybook page: soft round shapes in one warm ink line, a face on every animal, a little world behind it.
   A picture is a list, back to front, of [path, colour word, opts]:
     opts.fix   drawn in its colour from the start (eyes, cheeks, stars): never a piece to colour
     opts.ov    a line only (a smile, whiskers, grass): no fill, never a piece
     opts.cls   what it does when the finished picture comes alive (49-game-art.css, under .aa-live):
                aa-eye blinks, aa-wave waves, aa-bob bobs, aa-tw twinkles; opts.org is the point it turns about ("x y")
   Most pieces are 14 units or more across (a finger at 380 px); the few smaller ones (a ring of an eye, a flower) are reached
   by tap help (AART.snap: the nearest piece that fits within 12 px). */
(() => {
  const n1 = v => +(+v).toFixed(1);
  // a smooth closed shape through points ([x, y] or [x, y, 1] for a corner)
  const B = pts => {
    const n = pts.length, P = i => pts[(i + n) % n];
    let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2), k1 = p1[2] ? 0 : 1 / 6, k2 = p2[2] ? 0 : 1 / 6;
      d += `C${n1(p1[0] + (p2[0] - p0[0]) * k1)} ${n1(p1[1] + (p2[1] - p0[1]) * k1)} ${n1(p2[0] - (p3[0] - p1[0]) * k2)} ${n1(p2[1] - (p3[1] - p1[1]) * k2)} ${n1(p2[0])} ${n1(p2[1])}`;
    }
    return d + 'Z';
  };
  // a smooth open line through points
  const L = pts => {
    const n = pts.length, P = i => pts[Math.max(0, Math.min(n - 1, i))];
    let d = `M${n1(pts[0][0])} ${n1(pts[0][1])}`;
    for (let i = 0; i < n - 1; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      d += `C${n1(p1[0] + (p2[0] - p0[0]) / 6)} ${n1(p1[1] + (p2[1] - p0[1]) / 6)} ${n1(p2[0] - (p3[0] - p1[0]) / 6)} ${n1(p2[1] - (p3[1] - p1[1]) / 6)} ${n1(p2[0])} ${n1(p2[1])}`;
    }
    return d;
  };
  // an oval, turned by a degrees
  const E = (cx, cy, rx, ry = rx, a = 0) => {
    const k = .5523, c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), p = (x, y) => `${n1(cx + x * c - y * s)} ${n1(cy + x * s + y * c)}`;
    return `M${p(-rx, 0)}C${p(-rx, -ry * k)} ${p(-rx * k, -ry)} ${p(0, -ry)}C${p(rx * k, -ry)} ${p(rx, -ry * k)} ${p(rx, 0)}C${p(rx, ry * k)} ${p(rx * k, ry)} ${p(0, ry)}C${p(-rx * k, ry)} ${p(-rx, ry * k)} ${p(-rx, 0)}Z`;
  };
  const BOX = 'M0 0H300V300H0Z';
  // the mirror image about the middle of the page (paths of M, C, L and Z only)
  const MX = d => d.replace(/([MCL])([^MCLZ]*)/g, (m, c, a) => c + a.trim().split(/[\s,]+/).map((v, i) => (i % 2 ? v : n1(300 - v))).join(' '));
  const ov = (d, o) => [d, null, Object.assign({ ov: 1 }, o || {})];
  const fx = (d, c, o) => [d, c, Object.assign({ fix: 1 }, o || {})];
  // a face: an eye with its shine, a cheek, a smile
  const eye = (x, y, r0 = 6, r = r0 * 1.12) => [fx(E(x, y, r, r * 1.15), 'negro', { cls: 'aa-eye' }), fx(E(x + r * .3, y - r * .4, r * .36), 'blanco', { cls: 'aa-eye' })];
  const cheek = (x, y, r = 7) => fx(E(x, y, r, r * .62), 'rosa', { op: .85, thin: 1 });
  const smile = (x, y, w = 9, h = 5) => ov(`M${n1(x - w)} ${n1(y)}Q${n1(x)} ${n1(y + h * 2)} ${n1(x + w)} ${n1(y)}`);
  // the world behind: a ground line that rolls, a sun with rays, a cloud, grass, a flower, a star
  const ground = (y, c, dy = 8) => [`M0 ${y}C50 ${y - dy} 100 ${y - dy} 150 ${y - dy / 2}C200 ${y} 250 ${y + dy / 2} 300 ${y - dy}V300H0Z`, c];
  const sun = (x, y, r = 22, c = 'amarillo') => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .3, k = Math.cos(a), s = Math.sin(a); d += `M${n1(x + k * (r + 6))} ${n1(y + s * (r + 6))}L${n1(x + k * (r + 13))} ${n1(y + s * (r + 13))}`; }
    return [ov(d, { cls: 'aa-tw', org: x + ' ' + y }), [E(x, y, r), c]];
  };
  const cloud = (x, y, s = 1) => [B([[x - 30 * s, y + 8 * s], [x - 26 * s, y - 6 * s], [x - 10 * s, y - 16 * s], [x + 6 * s, y - 13 * s], [x + 22 * s, y - 9 * s], [x + 31 * s, y + 6 * s], [x + 16 * s, y + 13 * s], [x - 14 * s, y + 13 * s]]), 'blanco', { cls: 'aa-drift' }];
  const grass = (...xs) => ov(xs.map(([x, y]) => `M${x - 5} ${y}l2 -8M${x} ${y}v-10M${x + 5} ${y}l-2 -8`).join(''), { w: 2 });
  const flower = (x, y, c, r = 11) => {
    const pts = [];
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2, q = (b, k, c) => pts.push([x + Math.cos(a + b) * r * k, y + Math.sin(a + b) * r * k, c]); q(-.63, .6, 1); q(-.34, 1.2); q(0, 1.36); q(.34, 1.2); }
    return [ov(`M${x} ${y + r}C${x - 2} ${y + r + 10} ${x + 2} ${y + r + 16} ${x} ${y + r + 24}`, { w: 2.4 }), [B(pts), c, { cls: 'aa-bob', org: x + ' ' + (y + r + 24) }], fx(E(x, y, r * .4), 'amarillo', { thin: 1 })];
  };
  const star = (x, y, r = 5) => fx(`M${x} ${y - r}Q${n1(x + r * .2)} ${n1(y - r * .2)} ${x + r} ${y}Q${n1(x + r * .2)} ${n1(y + r * .2)} ${x} ${y + r}Q${n1(x - r * .2)} ${n1(y + r * .2)} ${x - r} ${y}Q${n1(x - r * .2)} ${n1(y - r * .2)} ${x} ${y - r}Z`, 'blanco', { cls: 'aa-tw', thin: 1, org: x + ' ' + y });
  const bubble = (x, y, r) => [[E(x, y, r), 'celeste', { cls: 'aa-bob' }], ov(`M${n1(x - r * .5)} ${n1(y - r * .1)}Q${n1(x - r * .45)} ${n1(y - r * .5)} ${n1(x - r * .05)} ${n1(y - r * .55)}`, { w: 1.6, c: '#fff' })];

  const PICS = {
    elephant: () => [[BOX, 'celeste'], ...sun(248, 52, 22), cloud(70, 50, 1), cloud(176, 34, .55), ground(236, 'verde'),
      grass([24, 258], [262, 268], [206, 276]), ...flower(266, 226, 'rosa', 10), ...flower(30, 216, 'rojo', 9),
      ov(L([[236, 150], [256, 158], [260, 180], [252, 194]]), { cls: 'aa-wave', org: '236 150' }), fx(E(251, 198, 5, 8, 20), 'gris oscuro'),
      [B([[196, 196], [226, 192], [230, 240], [224, 254], [200, 254], [194, 240]]), 'gris oscuro'], [B([[126, 196], [154, 194], [158, 240], [152, 254], [130, 254], [124, 240]]), 'gris oscuro'],
      [B([[104, 150], [128, 112], [176, 100], [222, 112], [246, 150], [242, 196], [212, 218], [150, 220], [112, 204]]), 'gris'],
      [B([[160, 204], [192, 202], [196, 246], [190, 260], [164, 260], [158, 246]]), 'gris'], [B([[92, 200], [124, 204], [126, 246], [120, 260], [94, 260], [90, 246]]), 'gris'],
      ov('M98 252q6 -5 12 0M110 252q5 -5 10 0M166 252q6 -5 12 0M178 252q5 -5 10 0', { w: 2 }),
      [B([[58, 136], [38, 166], [30, 204], [44, 228], [66, 232], [78, 218], [70, 206], [58, 208], [58, 190], [74, 170], [98, 158]]), 'gris', { cls: 'aa-wave', org: '80 150' }],
      ov('M40 184q8 2 14 -2M36 200q9 3 16 0', { w: 2 }),
      [B([[92, 74], [128, 84], [144, 118], [132, 156], [98, 172], [62, 160], [46, 128], [58, 92]]), 'gris'],
      fx(B([[72, 156], [80, 166], [74, 182], [64, 186], [68, 172]]), 'blanco'),
      [B([[128, 78], [160, 70], [182, 96], [180, 138], [158, 164], [134, 160], [124, 124]]), 'gris oscuro', { cls: 'aa-flap', org: '128 118' }],
      [B([[136, 94], [156, 90], [168, 106], [166, 132], [152, 148], [140, 144], [134, 120]]), 'rosa', { cls: 'aa-flap', org: '128 118' }],
      ...eye(84, 120, 6.5), cheek(70, 142), ov('M82 150q8 8 18 2'), ov('M76 104q8 -6 16 -2', { w: 2.2 })],

    eagle: () => {
      const wing = B([[150, 168, 1], [122, 128], [84, 104], [40, 100], [12, 108], [14, 120], [30, 126, 1], [24, 138], [34, 148], [48, 144, 1], [46, 158], [58, 166], [70, 160, 1], [72, 174], [86, 180], [96, 172, 1], [102, 186], [120, 186], [128, 176, 1]]);
      const inner = B([[146, 164, 1], [120, 134], [88, 118], [56, 116], [70, 132], [92, 146], [118, 162]]);
      return [[BOX, 'celeste'], cloud(58, 46, 1), cloud(246, 62, .9), ...sun(150, 40, 16),
        [B([[0, 300, 1], [0, 252, 1], [38, 222], [70, 194, 1], [104, 226], [140, 262, 1], [176, 228], [214, 186, 1], [254, 222], [300, 250, 1], [300, 300, 1]]), 'gris'],
        [B([[70, 194, 1], [50, 212], [58, 216], [68, 208], [78, 218], [90, 212]]), 'blanco'], [B([[214, 186, 1], [194, 206], [204, 210], [214, 200], [226, 212], [236, 206]]), 'blanco'],
        [B([[130, 206], [150, 200], [170, 206], [182, 250], [164, 244], [150, 256], [136, 244], [118, 250]]), 'café oscuro'],
        [wing, 'café oscuro', { cls: 'aa-flapl', org: '150 168' }], [MX(wing), 'café oscuro', { cls: 'aa-flapr', org: '150 168' }],
        [inner, 'café', { cls: 'aa-flapl', org: '150 168' }], [MX(inner), 'café', { cls: 'aa-flapr', org: '150 168' }],
        [B([[150, 132], [178, 150], [184, 186], [170, 218], [150, 226], [130, 218], [116, 186], [122, 150]]), 'café'],
        [B([[150, 164], [166, 178], [166, 202], [150, 214], [134, 202], [134, 178]]), 'beige'], ov('M142 186q4 4 8 0M150 196q4 4 8 0M144 204q3 3 6 0', { w: 2 }),
        [B([[134, 218], [146, 220], [146, 232], [132, 234], [126, 228]]), 'amarillo'], [B([[166, 218], [154, 220], [154, 232], [168, 234], [174, 228]]), 'amarillo'],
        [B([[150, 86], [178, 96], [188, 124], [176, 150], [150, 158], [124, 150], [112, 124], [122, 96]]), 'blanco'],
        ov('M146 88q2 -10 -4 -14M152 88q2 -12 8 -14', { w: 2.2 }),
        [B([[136, 130], [150, 126], [164, 130], [160, 144], [150, 156, 1], [146, 144]]), 'amarillo'],
        ...eye(134, 118, 6), ...eye(166, 118, 6), ov('M124 108l14 4M176 108l-14 4', { w: 2.4 }), cheek(124, 134, 6), cheek(176, 134, 6)];
    },

    butterfly: () => {
      const up = B([[150, 150, 1], [140, 104], [112, 62], [70, 46], [38, 66], [34, 108], [62, 140], [108, 152]]);
      const lo = B([[150, 158, 1], [112, 160], [78, 176], [70, 208], [88, 234], [118, 232], [140, 204]]);
      return [[BOX, 'celeste'], ...sun(150, 32, 13), cloud(20, 176, .6), cloud(282, 150, .55), ground(254, 'verde', 6),
        ...flower(44, 222, 'rojo', 12), ...flower(256, 218, 'rosa', 12), ...flower(96, 244, 'morado', 9), ...flower(206, 246, 'naranja', 9), grass([150, 280], [20, 284], [280, 280]),
        [up, 'naranja', { cls: 'aa-flapl', org: '150 150' }], [MX(up), 'naranja', { cls: 'aa-flapr', org: '150 150' }], [lo, 'morado', { cls: 'aa-flapl', org: '150 158' }], [MX(lo), 'morado', { cls: 'aa-flapr', org: '150 158' }],
        [E(84, 98, 20, 22, -20), 'amarillo', { cls: 'aa-flapl', org: '150 150' }], [E(216, 98, 20, 22, 20), 'amarillo', { cls: 'aa-flapr', org: '150 150' }],
        [E(104, 198, 14, 16, 10), 'rosa', { cls: 'aa-flapl', org: '150 158' }], [E(196, 198, 14, 16, -10), 'rosa', { cls: 'aa-flapr', org: '150 158' }],
        [E(54, 74, 9), 'blanco', { cls: 'aa-flapl', org: '150 150' }], [E(246, 74, 9), 'blanco', { cls: 'aa-flapr', org: '150 150' }],
        [B([[150, 132], [161, 150], [160, 196], [150, 222], [140, 196], [139, 150]]), 'café'], ov('M141 164q9 4 18 0M141 182q9 4 18 0', { w: 2 }),
        ov('M144 100C140 84 132 74 122 70M156 100C160 84 168 74 178 70', { w: 2.4 }), fx(E(121, 69, 4.5), 'café'), fx(E(179, 69, 4.5), 'café'),
        [E(150, 118, 20, 19), 'beige'], ...eye(143, 116, 4.6), ...eye(157, 116, 4.6), cheek(136, 124, 4.5), cheek(164, 124, 4.5), ov('M145 125q5 5 10 0', { w: 2 })];
    },

    turtle: () => [[BOX, 'azul'],
      [B([[0, 0, 1], [300, 0, 1], [300, 40, 1], [262, 48], [224, 38], [186, 48], [148, 38], [110, 48], [72, 38], [34, 48], [0, 40, 1]]), 'celeste'],
      ['M0 246C40 234 80 240 120 246C170 252 220 236 300 244V300H0Z', 'amarillo'],
      [B([[22, 250, 1], [14, 214], [26, 184], [18, 156], [32, 150], [40, 182], [30, 214], [42, 250, 1]]), 'verde oscuro', { cls: 'aa-sway', org: '32 250' }],
      [B([[262, 248, 1], [270, 214], [258, 190], [268, 164], [280, 170], [274, 192], [286, 216], [282, 248, 1]]), 'verde', { cls: 'aa-sway', org: '272 248' }],
      ...bubble(250, 96, 11), ...bubble(270, 66, 8), ...bubble(48, 100, 9),
      [B([[226, 262], [240, 252], [256, 262], [248, 270, 1], [252, 284], [240, 276], [228, 284], [232, 270, 1]]), 'naranja'],
      [B([[66, 178], [44, 190], [34, 208], [48, 212], [70, 200]]), 'verde', { cls: 'aa-wave', org: '70 186' }],
      [B([[118, 196], [104, 226], [112, 246], [128, 240], [140, 206]]), 'verde', { cls: 'aa-wave', org: '128 200' }], [B([[190, 198], [206, 232], [224, 240], [226, 222], [212, 196]]), 'verde', { cls: 'aa-wave', org: '200 200' }],
      [B([[70, 176], [110, 196], [160, 202], [210, 194], [236, 176], [200, 186], [150, 190], [100, 186]]), 'beige'],
      [B([[224, 150], [246, 132], [274, 136], [284, 160], [270, 182], [244, 184], [226, 172]]), 'verde', { cls: 'aa-bob' }],
      [B([[64, 176, 1], [74, 130], [108, 100], [152, 92], [196, 104], [226, 136], [238, 176, 1], [196, 188], [150, 192], [104, 188]]), 'verde oscuro'],
      [B([[150, 112], [172, 124], [172, 148], [150, 160], [128, 148], [128, 124]]), 'verde'], [B([[104, 128], [122, 120], [124, 150], [106, 168], [86, 160], [88, 142]]), 'verde'],
      [B([[196, 128], [178, 120], [176, 150], [194, 168], [214, 160], [212, 142]]), 'verde'], [B([[150, 166], [170, 156], [188, 174], [150, 184], [112, 174], [130, 156]]), 'verde'],
      ...eye(262, 154, 5.5), cheek(250, 168, 5.5), ov('M264 170q7 3 12 -3', { w: 2.2 })],

    owl: () => [[BOX, 'azul oscuro'], [E(244, 58, 28), 'amarillo'], ov('M232 50a8 8 0 0 1 10 -6M250 68a6 6 0 0 0 8 -2', { w: 1.8 }),
      star(40, 40, 7), star(62, 112, 5), star(190, 30, 6), star(272, 132, 6), star(28, 132, 5), star(140, 22, 4),
      [B([[10, 240], [60, 234], [150, 240], [240, 232], [292, 238], [288, 256], [230, 252], [150, 260], [70, 254], [12, 258]]), 'café oscuro'],
      [B([[40, 236, 1], [22, 220], [28, 200], [50, 206], [58, 228]]), 'verde', { cls: 'aa-sway', org: '44 238' }], [B([[258, 234, 1], [278, 220], [274, 198], [252, 204], [242, 226]]), 'verde', { cls: 'aa-sway', org: '256 236' }],
      [B([[100, 96, 1], [92, 62, 1], [124, 82]]), 'café'], [B([[200, 96, 1], [208, 62, 1], [176, 82]]), 'café'],
      [B([[150, 78], [196, 96], [214, 150], [206, 204], [176, 236], [150, 242], [124, 236], [94, 204], [86, 150], [104, 96]]), 'café'],
      [B([[150, 150], [180, 164], [188, 198], [172, 228], [150, 234], [128, 228], [112, 198], [120, 164]]), 'beige'],
      ov('M136 186q5 6 10 0M154 186q5 6 10 0M145 202q5 6 10 0M134 216q5 6 10 0M156 216q5 6 10 0', { w: 2 }),
      [B([[92, 140], [76, 168], [78, 204], [96, 222], [108, 196], [106, 160]]), 'café oscuro', { cls: 'aa-flapl', org: '96 144' }], [B([[208, 140], [224, 168], [222, 204], [204, 222], [192, 196], [194, 160]]), 'café oscuro', { cls: 'aa-flapr', org: '204 144' }],
      [E(124, 128, 27), 'blanco'], [E(176, 128, 27), 'blanco'], [E(124, 128, 15), 'naranja', { cls: 'aa-eye' }], [E(176, 128, 15), 'naranja', { cls: 'aa-eye' }],
      fx(E(124, 128, 8), 'negro', { cls: 'aa-eye' }), fx(E(176, 128, 8), 'negro', { cls: 'aa-eye' }), fx(E(127, 124, 3), 'blanco', { cls: 'aa-eye' }), fx(E(179, 124, 3), 'blanco', { cls: 'aa-eye' }),
      [B([[138, 148, 1], [150, 144], [162, 148, 1], [150, 170, 1]]), 'amarillo'],
      [B([[126, 236], [140, 234], [142, 248], [134, 252], [124, 248]]), 'amarillo'], [B([[174, 236], [160, 234], [158, 248], [166, 252], [176, 248]]), 'amarillo']],

    lion: () => {
      const mane = []; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, q = (b, k, c) => mane.push([150 + Math.cos(a + b) * k, 130 + Math.sin(a + b) * k * .97, c]); q(-.26, 68, 1); q(-.13, 84); q(0, 88); q(.13, 84); }
      return [[BOX, 'amarillo'], ...sun(250, 46, 20, 'naranja'), ground(232, 'verde', 6), grass([28, 262], [270, 266], [226, 284], [70, 286]),
        ov(L([[196, 232], [228, 236], [246, 216], [238, 196]]), { cls: 'aa-wave', org: '196 232', w: 5 }), [B([[238, 200], [226, 186], [234, 170], [250, 172], [256, 190], [248, 202]]), 'naranja', { cls: 'aa-wave', org: '196 232' }],
        [B([[110, 196], [150, 186], [190, 196], [204, 244], [194, 268], [150, 272], [106, 268], [96, 244]]), 'beige'],
        [B([[112, 244], [130, 240], [138, 262], [128, 276], [110, 276], [104, 262]]), 'beige'], [B([[188, 244], [170, 240], [162, 262], [172, 276], [190, 276], [196, 262]]), 'beige'],
        ov('M114 270v-6M122 271v-6M178 271v-6M186 270v-6', { w: 2 }),
        [B(mane), 'naranja', { cls: 'aa-bob' }],
        [E(102, 84, 17), 'beige'], [E(198, 84, 17), 'beige'], [E(102, 85, 9), 'rosa'], [E(198, 85, 9), 'rosa'],
        [B([[150, 74], [192, 90], [208, 132], [192, 172], [150, 186], [108, 172], [92, 132], [108, 90]]), 'beige'],
        [B([[150, 142], [170, 148], [180, 164], [168, 178], [150, 180], [132, 178], [120, 164], [130, 148]]), 'blanco'],
        [B([[138, 142, 1], [150, 139], [162, 142, 1], [150, 156]]), 'café'], ov('M150 156v8M150 164q-8 8 -16 2M150 164q8 8 16 2', { w: 2.4 }),
        ov('M116 160l-18 -4M116 166l-18 4M184 160l18 -4M184 166l18 4', { w: 1.8 }),
        ...eye(128, 124, 7), ...eye(172, 124, 7), cheek(114, 144, 7), cheek(186, 144, 7), ov('M118 108q10 -6 18 -2M182 108q-10 -6 -18 -2', { w: 2.2 })];
    },

    whale: () => [[BOX, 'celeste'], ...sun(42, 42, 17), cloud(204, 38, .9),
      ['M0 172C30 160 60 160 90 172C120 184 150 184 180 172C210 160 240 160 300 174V300H0Z', 'azul'],
      [B([[128, 86, 1], [116, 62], [128, 38], [140, 62]]), 'celeste', { cls: 'aa-bob' }], [B([[112, 90, 1], [94, 82], [82, 58], [102, 64]]), 'celeste', { cls: 'aa-bob' }], [B([[144, 90, 1], [162, 82], [174, 58], [154, 64]]), 'celeste', { cls: 'aa-bob' }],
      [B([[214, 150], [236, 128], [248, 98], [234, 76], [256, 84], [270, 70], [276, 96], [262, 132], [246, 168]]), 'azul oscuro', { cls: 'aa-wave', org: '230 150' }],
      [B([[36, 176], [44, 130], [86, 100], [146, 94], [200, 112], [236, 150], [232, 196], [196, 228], [130, 240], [70, 228], [42, 204]]), 'azul oscuro'],
      [B([[44, 196], [84, 212], [140, 216], [196, 206], [230, 186], [220, 212], [190, 230], [130, 240], [70, 228], [46, 208]]), 'blanco'],
      ov('M70 222q4 6 2 12M92 228q4 6 2 10M114 232q3 5 1 8', { w: 1.8 }),
      [B([[150, 190], [176, 198], [186, 220], [170, 228], [152, 214]]), 'azul', { cls: 'aa-wave', org: '152 194' }],
      ...eye(78, 160, 7), cheek(64, 180, 7), ov('M44 186q14 12 34 6', { w: 2.4 }),
      ['M0 246C30 236 60 236 90 246C120 256 150 256 180 246C210 236 240 236 300 248V300H0Z', 'turquesa'],
      [B([[254, 214], [270, 204], [284, 212], [296, 204], [294, 226], [282, 220], [268, 228]]), 'naranja', { cls: 'aa-bob' }], fx(E(264, 214, 2.2), 'negro', { thin: 1 })],

    dino: () => [[BOX, 'celeste'], ...sun(122, 40, 16), cloud(266, 128, .6),
      [B([[104, 240, 1], [74, 150], [60, 122, 1], [38, 122, 1], [24, 150], [0, 214, 1], [0, 240, 1]]), 'café'],
      [B([[60, 122, 1], [54, 136], [46, 130], [38, 142], [38, 122, 1], [42, 108], [56, 108]]), 'rojo'],
      [B([[62, 96], [70, 80], [58, 66], [42, 70], [30, 62], [24, 78], [34, 94], [48, 100]]), 'gris', { cls: 'aa-bob' }],
      ground(236, 'verde', 6), grass([20, 262], [276, 270], [236, 286]), ...flower(266, 222, 'amarillo', 9),
      [B([[70, 184], [40, 192], [14, 212], [30, 224], [62, 218], [86, 208]]), 'verde', { cls: 'aa-wave', org: '84 196' }],
      [B([[164, 206], [190, 204], [194, 250], [188, 262], [166, 262], [160, 250]]), 'verde oscuro'], [B([[86, 206], [110, 208], [114, 250], [108, 262], [88, 262], [82, 250]]), 'verde oscuro'],
      [B([[156, 150], [176, 112], [182, 70], [196, 42], [224, 36], [238, 54], [230, 74], [208, 78], [206, 110], [200, 150], [192, 176]]), 'verde', { cls: 'aa-nod', org: '176 160' }],
      [B([[66, 180], [92, 146], [140, 134], [184, 148], [204, 184], [192, 216], [150, 226], [96, 222], [70, 206]]), 'verde'],
      [B([[136, 210], [162, 208], [166, 254], [160, 266], [138, 266], [132, 254]]), 'verde'], [B([[104, 212], [128, 214], [130, 256], [124, 268], [104, 268], [100, 256]]), 'verde'],
      ov('M108 262q5 -4 9 0M118 262q4 -4 8 0M142 260q5 -4 9 0M152 260q4 -4 8 0', { w: 2 }),
      [E(112, 168, 12), 'amarillo'], [E(150, 184, 10), 'amarillo'], [E(150, 154, 9), 'amarillo'], [E(182, 180, 8), 'amarillo'],
      [B([[100, 146, 1], [108, 128], [120, 140, 1]]), 'naranja'], [B([[128, 138, 1], [138, 120], [150, 136, 1]]), 'naranja'], [B([[158, 140, 1], [170, 124], [180, 146, 1]]), 'naranja'],
      fx(E(214, 52, 7.5), 'blanco', { cls: 'aa-nod', org: '176 160' }), fx(E(215, 53, 4.2), 'negro', { cls: 'aa-nod', org: '176 160' }),
      ov('M218 66q8 4 14 -2', { cls: 'aa-nod', org: '176 160', w: 2.2 }), fx(E(204, 66, 5, 3.4), 'rosa', { op: .85, thin: 1, cls: 'aa-nod', org: '176 160' })],

    parrot: () => [[BOX, 'celeste'], cloud(56, 48, 1), cloud(236, 36, .8), ...sun(258, 104, 14),
      [B([[0, 300, 1], [4, 244], [30, 222], [66, 226], [88, 250], [56, 270]]), 'verde oscuro', { cls: 'aa-sway', org: '0 300' }], [B([[300, 300, 1], [296, 244], [270, 222], [234, 226], [212, 250], [244, 270]]), 'verde oscuro', { cls: 'aa-sway', org: '300 300' }],
      [B([[0, 206], [28, 188], [62, 190], [80, 206], [52, 216], [22, 214]]), 'verde', { cls: 'aa-sway', org: '0 206' }],
      [B([[134, 210], [150, 214], [142, 262], [128, 292], [114, 288], [120, 250]]), 'azul'], [B([[150, 214], [164, 212], [172, 260], [168, 296], [152, 298], [148, 258]]), 'rojo'], [B([[164, 210], [178, 204], [194, 250], [200, 286], [186, 290], [174, 250]]), 'amarillo'],
      [B([[18, 214], [80, 210], [150, 216], [222, 208], [284, 214], [282, 232], [222, 228], [150, 236], [80, 230], [20, 234]]), 'café'],
      [B([[150, 96], [182, 116], [194, 164], [184, 206], [156, 222], [128, 214], [110, 176], [116, 124]]), 'rojo'],
      [B([[172, 126], [202, 148], [210, 192], [198, 226], [182, 204], [172, 168]]), 'verde', { cls: 'aa-flapr', org: '176 130' }],
      [B([[178, 132], [198, 148], [202, 170], [186, 160]]), 'amarillo', { cls: 'aa-flapr', org: '176 130' }], [B([[188, 176], [204, 186], [200, 220], [188, 202]]), 'azul', { cls: 'aa-flapr', org: '176 130' }],
      [B([[130, 212], [144, 210], [146, 224], [138, 230], [128, 224]]), 'gris oscuro'], [B([[160, 212], [174, 210], [176, 224], [168, 230], [158, 224]]), 'gris oscuro'],
      [B([[142, 54], [176, 62], [190, 92], [178, 122], [146, 130], [116, 118], [108, 88], [118, 64]]), 'rojo', { cls: 'aa-nod', org: '150 124' }],
      [B([[150, 58, 1], [154, 40], [164, 52], [174, 38], [176, 60, 1]]), 'amarillo', { cls: 'aa-nod', org: '150 124' }],
      [B([[136, 72], [156, 70], [166, 86], [158, 104], [138, 106], [126, 92]]), 'blanco', { cls: 'aa-nod', org: '150 124' }],
      [B([[124, 84, 1], [108, 86], [94, 100], [96, 122], [108, 132, 1], [116, 112], [126, 104, 1]]), 'gris', { cls: 'aa-nod', org: '150 124' }],
      fx(E(146, 86, 6, 6.8), 'negro', { cls: 'aa-nod', org: '150 124' }), fx(E(148, 83.5, 2.2), 'blanco', { cls: 'aa-nod', org: '150 124' }), fx(E(160, 106, 5.5, 3.6), 'rosa', { op: .85, thin: 1, cls: 'aa-nod', org: '150 124' })],

    fox: () => [[BOX, 'celeste'], ...sun(250, 46, 20), cloud(120, 40, .9), ground(240, 'verde', 6),
      [B([[30, 246, 1], [32, 180], [28, 130], [46, 130], [46, 182], [50, 246, 1]]), 'café oscuro'], [B([[38, 60], [70, 84], [78, 118], [60, 144], [30, 146], [6, 128], [2, 96], [14, 70]]), 'naranja', { cls: 'aa-sway', org: '38 146' }],
      [B([[262, 244, 1], [264, 190], [262, 150], [276, 150], [278, 192], [280, 244, 1]]), 'café oscuro'], [B([[270, 86], [294, 106], [298, 140], [282, 162], [258, 162], [240, 142], [240, 110]]), 'rojo', { cls: 'aa-sway', org: '270 162' }],
      grass([92, 276], [226, 282]),
      [E(72, 244, 15, 11), 'rojo'], fx(E(66, 240, 3), 'blanco', { thin: 1 }), fx(E(77, 243, 2.4), 'blanco', { thin: 1 }), [B([[66, 250], [78, 250], [80, 268], [64, 268]]), 'blanco'],
      [B([[186, 232], [222, 232], [252, 204], [258, 164], [244, 150], [232, 184], [208, 204], [184, 210]]), 'naranja', { cls: 'aa-wave', org: '190 224' }],
      [B([[244, 150], [262, 142], [268, 164], [256, 182], [240, 178], [236, 162]]), 'blanco', { cls: 'aa-wave', org: '190 224' }],
      [B([[118, 176], [150, 164], [186, 176], [204, 216], [198, 250], [150, 258], [106, 250], [100, 216]]), 'naranja'],
      [B([[150, 178], [170, 190], [174, 222], [164, 248], [150, 254], [136, 248], [126, 222], [130, 190]]), 'blanco'],
      [B([[112, 238], [130, 236], [136, 256], [128, 268], [112, 268], [106, 256]]), 'café oscuro'], [B([[188, 238], [170, 236], [164, 256], [172, 268], [188, 268], [194, 256]]), 'café oscuro'],
      [B([[94, 108, 1], [92, 62, 1], [130, 88]]), 'naranja'], [B([[206, 108, 1], [208, 62, 1], [170, 88]]), 'naranja'],
      fx(B([[101, 100, 1], [100, 76, 1], [120, 90]]), 'café oscuro'), fx(B([[199, 100, 1], [200, 76, 1], [180, 90]]), 'café oscuro'),
      [B([[150, 84], [190, 98], [214, 132, 1], [190, 164], [150, 180], [110, 164], [86, 132, 1], [110, 98]]), 'naranja'],
      [B([[88, 134, 1], [112, 140], [134, 156], [148, 178], [112, 166]]), 'blanco'], [B([[212, 134, 1], [188, 140], [166, 156], [152, 178], [188, 166]]), 'blanco'],
      fx(B([[141, 162], [150, 159], [159, 162], [150, 172]]), 'negro'), ov('M150 172q-6 6 -12 2M150 172q6 6 12 2', { w: 2.2 }),
      ...eye(130, 132, 6), ...eye(170, 132, 6), cheek(112, 150, 6), cheek(188, 150, 6)],

    rocket: () => [[BOX, 'azul oscuro'], star(30, 30, 6), star(118, 22, 5), star(280, 112, 6), star(206, 150, 5), star(22, 152, 5), star(96, 204, 6), star(270, 22, 5), star(40, 276, 5),
      [E(60, 72, 30), 'morado', { cls: 'aa-bob' }], [B([[18, 78], [38, 62], [84, 60], [104, 68], [84, 84], [38, 88]]), 'rosa', { cls: 'aa-bob' }],
      [E(252, 250, 54), 'gris'], [E(232, 226, 10), 'gris oscuro'], [E(268, 258, 12), 'gris oscuro'], [E(226, 268, 8), 'gris oscuro'],
      [E(52, 236, 18), 'verde', { cls: 'aa-bob' }], ov('M40 232q10 -8 22 -2M42 244q10 4 20 -2', { w: 1.8 }),
      [B([[236, 56], [246, 62], [244, 74], [232, 76], [226, 66]]), 'amarillo'], [B([[230, 58, 1], [184, 30, 1], [228, 72, 1]]), 'celeste'],
      [B([[130, 204, 1], [126, 234], [138, 250], [150, 276, 1], [162, 250], [174, 234], [170, 204, 1]]), 'naranja', { cls: 'aa-flame', org: '150 204' }],
      [B([[140, 204, 1], [138, 226], [150, 250, 1], [162, 226], [160, 204, 1]]), 'amarillo', { cls: 'aa-flame', org: '150 204' }],
      [B([[124, 146], [100, 176], [92, 206, 1], [124, 194]]), 'rojo'], [B([[176, 146], [200, 176], [208, 206, 1], [176, 194]]), 'rojo'],
      [B([[150, 34, 1], [174, 68], [184, 124], [180, 196, 1], [120, 196, 1], [116, 124], [126, 68]]), 'blanco'],
      [B([[150, 34, 1], [166, 54], [176, 84, 1], [150, 90], [124, 84, 1], [134, 54]]), 'rojo'],
      [B([[117, 160], [150, 164], [183, 160], [182, 178], [150, 182], [118, 178]]), 'azul'],
      [E(150, 124, 22), 'gris'], [E(150, 124, 14), 'celeste'], ov('M142 118a9 9 0 0 1 8 -5', { w: 1.8, c: '#fff' }),
      [B([[128, 196], [172, 196], [176, 208], [124, 208]]), 'gris oscuro']],

    clownfish: () => [[BOX, 'azul'], [B([[40, 0, 1], [72, 0, 1], [112, 214, 1], [92, 214, 1]]), 'celeste'], [B([[164, 0, 1], [190, 0, 1], [206, 194, 1], [190, 194, 1]]), 'celeste'],
      ['M0 250C50 238 110 246 170 242C220 238 262 246 300 240V300H0Z', 'beige'], [B([[214, 250], [226, 226], [256, 218], [286, 230], [296, 252], [256, 262]]), 'gris'], [B([[2, 262], [8, 242], [36, 234], [70, 244], [80, 264], [40, 272]]), 'gris oscuro'],
      [B([[28, 250, 1], [30, 204], [18, 182], [30, 176], [40, 194], [44, 168], [56, 172], [50, 204], [64, 190], [72, 198], [54, 224], [52, 250, 1]]), 'rosa', { cls: 'aa-sway', org: '40 250' }],
      [B([[248, 228, 1], [244, 182], [228, 166], [238, 158], [252, 172], [258, 148], [270, 152], [264, 184], [280, 170], [288, 180], [270, 200], [266, 228, 1]]), 'rojo', { cls: 'aa-sway', org: '256 228' }],
      [B([[98, 250, 1], [90, 220], [108, 198], [98, 168], [112, 160], [122, 192], [106, 216], [116, 250, 1]]), 'verde', { cls: 'aa-sway', org: '106 250' }], [B([[196, 246, 1], [206, 216], [188, 196], [198, 164], [212, 170], [206, 196], [222, 216], [214, 246, 1]]), 'verde oscuro', { cls: 'aa-sway', org: '204 246' }],
      [B(Array.from({ length: 18 }, (_, i) => { const a = i * Math.PI / 9, r = i % 2 ? 18 : 27; return [152 + Math.cos(a) * r, 264 + Math.sin(a) * r * .8]; })), 'morado', { cls: 'aa-bob' }],
      [B(Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 8 : 18; return [82 + Math.cos(a) * r, 278 + Math.sin(a) * r, i % 2 ? 0 : 0]; })), 'naranja'],
      ...bubble(68, 96, 9), ...bubble(58, 66, 7), ...bubble(76, 40, 10),
      [B([[250, 48], [264, 54], [262, 68], [248, 72], [236, 62]]), 'amarillo', { cls: 'aa-bob' }], [B([[262, 60, 1], [282, 48], [280, 72]]), 'amarillo', { cls: 'aa-bob' }], fx(E(246, 58, 2.4), 'negro', { thin: 1 }),
      [B([[204, 130, 1], [246, 96], [254, 128], [246, 162]]), 'naranja', { cls: 'aa-wave', org: '206 130' }],
      [B([[118, 100, 1], [132, 72], [164, 66], [186, 98, 1]]), 'amarillo'], [B([[134, 160, 1], [142, 182], [164, 184], [172, 162, 1]]), 'amarillo', { cls: 'aa-wave', org: '152 162' }],
      [B([[88, 130], [104, 102], [150, 90], [196, 104], [214, 130], [196, 156], [150, 168], [104, 158]]), 'naranja'],
      [B([[112, 100], [132, 94], [130, 128], [134, 162], [114, 158], [118, 128]]), 'blanco'], [B([[152, 91], [174, 94], [172, 130], [176, 164], [154, 167], [158, 130]]), 'blanco'],
      [B([[190, 102], [206, 116], [206, 144], [192, 156], [194, 130]]), 'blanco'],
      ...eye(102, 122, 6), cheek(100, 140, 5.5), ov('M90 138q6 6 12 2', { w: 2.2 })],

    castle: () => [[BOX, 'celeste'], ...sun(34, 36, 16), cloud(272, 104, .6), cloud(24, 130, .55),
      ['M0 234C60 204 120 214 150 224C200 204 250 204 300 224V300H0Z', 'verde'],
      [B([[2, 236], [12, 222], [34, 220], [52, 232], [50, 250], [10, 252]]), 'verde oscuro'], [B([[298, 238], [288, 222], [266, 220], [248, 232], [250, 250], [290, 252]]), 'verde oscuro'],
      ['M0 268C40 262 80 272 120 266C170 260 220 272 300 264V300H0Z', 'azul'], ov('M30 284q8 -5 16 0M210 282q8 -5 16 0M260 290q8 -5 16 0', { w: 1.8, c: '#fff' }),
      ['M80 254V142H84V126H100V140H112V126H128V140H140V126H160V140H172V126H188V140H200V126H216V142H220V254Z', 'gris'],
      ov('M92 170h12M196 200h12M96 214h10M186 156h10', { w: 1.8 }),
      ['M56 254V112H96V254Z', 'gris oscuro'], ['M204 254V112H244V254Z', 'gris oscuro'], ['M130 150V82H170V150Z', 'gris oscuro'],
      [B([[48, 114, 1], [76, 56, 1], [104, 114, 1]]), 'rojo'], [B([[196, 114, 1], [224, 56, 1], [252, 114, 1]]), 'rojo'], [B([[122, 84, 1], [150, 26, 1], [178, 84, 1]]), 'azul oscuro'],
      ov('M76 56V34M224 56V34M150 26V6', { w: 2.4 }),
      [B([[76, 34, 1], [100, 40], [76, 50, 1]]), 'amarillo', { cls: 'aa-wave', org: '76 42' }], [B([[224, 34, 1], [248, 40], [224, 50, 1]]), 'amarillo', { cls: 'aa-wave', org: '224 42' }], [B([[150, 6, 1], [174, 12], [150, 22, 1]]), 'rosa', { cls: 'aa-wave', org: '150 14' }],
      ['M67 168V146C67 134 85 134 85 146V168Z', 'amarillo'], ['M215 168V146C215 134 233 134 233 146V168Z', 'amarillo'], ['M141 126V106C141 94 159 94 159 106V126Z', 'amarillo'],
      ['M124 254V212C124 184 176 184 176 212V254Z', 'café'], ov('M150 192V254M132 224h36', { w: 2 }), fx(E(160, 228, 3), 'amarillo', { thin: 1 }),
      [B([[124, 254, 1], [176, 254, 1], [190, 276, 1], [110, 276, 1]]), 'café oscuro'],
      [B([[140, 152, 1], [160, 152, 1], [160, 180, 1], [150, 172], [140, 180, 1]]), 'morado']],

    peacock: () => {
      const eyes = [200, 228, 256, 284, 312, 340].map(a => { const r = a * Math.PI / 180; return [150 + Math.cos(r) * 104, 238 + Math.sin(r) * 104, a + 90]; });
      const fan = []; for (let i = 0; i <= 14; i++) { const a = (180 + i * 180 / 14) * Math.PI / 180, r = i % 2 ? 140 : 130; fan.push([150 + Math.cos(a) * r, 246 + Math.sin(a) * r]); }
      const nod = { cls: 'aa-nod', org: '150 200' }, N = e => (e[2] = Object.assign({}, e[2], { cls: (e[2].cls ? e[2].cls + ' ' : '') + 'aa-nod', org: '150 200' }), e);
      return [[BOX, 'beige'], ...sun(40, 40, 16, 'naranja'), ground(256, 'verde', 5), grass([30, 284], [270, 286]),
        [B([[150, 250, 1], ...fan.map((p, i) => (i == 0 || i == 14 ? [p[0], p[1], 1] : p))]), 'verde oscuro', { cls: 'aa-bob' }],
        ov(eyes.map(([x, y]) => `M150 240L${n1(x)} ${n1(y)}`).join(''), { w: 1.8 }),
        ...eyes.flatMap(([x, y, a]) => [[E(x, y, 18, 23, a), 'turquesa'], [E(x, y, 10.5, 14.5, a), 'azul'], fx(E(x, y, 4, 5.6, a), 'azul oscuro', { thin: 1 })]),
        ov('M142 258v16M158 258v16M136 274h12M152 274h12', { w: 2.6 }),
        [B([[150, 180], [170, 198], [177, 232], [167, 256], [150, 261], [133, 256], [123, 232], [130, 198]]), 'azul'],
        [B([[160, 204], [175, 220], [175, 240], [165, 251], [156, 230]]), 'café', { cls: 'aa-flapr', org: '160 206' }],
        ov('M144 144V127M150 143V122M156 144V127', Object.assign({ w: 2 }, nod)), N(fx(E(144, 124, 4), 'turquesa', { thin: 1 })), N(fx(E(150, 119, 4), 'turquesa', { thin: 1 })), N(fx(E(156, 124, 4), 'turquesa', { thin: 1 })),
        [E(150, 164, 24, 23), 'azul', nod], [B([[142, 171, 1], [158, 171, 1], [150, 186, 1]]), 'amarillo', nod],
        ...eye(139, 160, 5).map(N), ...eye(161, 160, 5).map(N), N(cheek(130, 172, 5)), N(cheek(170, 172, 5))];
    }
  };

  const INK = AART.INK, PAPER = '#fffdf8';
  AART.pic = id => (AART.on && PICS[id]) || null;
  AART.PIC_IDS = Object.keys(PICS);
  // the picture as shData gives it (72-shapes.js): pieces with their colour word and number; lines and fixed bits never count
  AART.data = (id, name) => {
    const R = PICS[id]().map(([d, c, o], i) => ({ d, c, o: Object.assign({}, o || {}, o && o.ov ? { fix: 1 } : {}), i })), keys = [];
    R.forEach(r => { if (!r.o.fix && !keys.includes(r.c)) keys.push(r.c); });
    R.forEach(r => { r.n = r.o.fix ? 0 : keys.indexOf(r.c) + 1; r.ov = !!r.o.ov; r.fix = r.o.fix; });
    return { id, name, R, keys, aa: 1, pk: 'a:' + id };
  };
  // its drawing: one warm ink line, paper where nothing is coloured yet. opts as shSVG's (id, cls, thin, faded, labels)
  AART.shSVG = (d, fills, opts = {}) => {
    const sw = opts.thin ? 2.6 : 3.2, grain = !opts.thin && AART.grain(); // crayon grain over every coloured piece (not on the small pictures of the menu)
    return `<svg viewBox="0 0 300 300" class="aa-pic ${opts.cls || ''}" ${opts.id ? `id="${opts.id}"` : ''}>` + d.R.map(r => {
      const o = r.o, cl = o.cls ? ` class="${o.cls}"` : '', st = o.org ? ` style="transform-origin:${o.org.replace(' ', 'px ')}px"` : '';
      if (o.ov) return `<path d="${r.d}"${cl}${st} fill="none" stroke="${o.c || INK}" stroke-width="${o.w || 2.6}" stroke-linecap="round" stroke-linejoin="round" pointer-events="none"/>`;
      const f = o.fix ? CB_COL[r.c][0] : fills[r.i] || (opts.faded ? shade(CB_COL[r.c][0], .78) : PAPER);
      return `<path d="${r.d}" data-i="${r.i}"${cl}${st} fill="${f}"${o.op ? ` fill-opacity="${o.op}"` : ''} stroke="${INK}" stroke-width="${o.thin ? 0 : sw}" stroke-linejoin="round"${o.fix ? ' pointer-events="none"' : ''}/>` +
        (grain && !o.fix ? `<path d="${r.d}" class="aa-g${o.cls ? ' ' + o.cls : ''}"${st} fill="url(#aapk)" opacity=".7" pointer-events="none"${fills[r.i] && fills[r.i] != '#fef9c3' && fills[r.i] != '#fecaca' ? '' : ' display="none"'}/>` +
          `<path d="${r.d}"${cl}${st} fill="none" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" pointer-events="none"/>` : ''); // the ink line again, over the grain
    }).join('') + (opts.labels || '') + '</svg>';
  };
})();

var ARTART_VER='v220'; // last line: the whole file ran (checked by dataReady() before the app starts)
