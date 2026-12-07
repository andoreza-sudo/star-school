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
  const hasPlay = () => typeof ACH != 'undefined';
  // HERO-ART-PLAY: the Challenge mode before My gallery when 73c-art-play.js is in (its word only with ART_W2; else its picture)
  const tabs = () => (hasPlay() ? A.TABS.slice(0, 3).concat([['play', achW('mode')]], A.TABS.slice(3)) : A.TABS);
  A.tab = t => (t == 'pixel' || t == 'paint' ? 'pixel' : t == 'neon' || t == 'gallery' ? t : t == 'play' && hasPlay() ? 'play' : 'packs');
  // the big picture on a mode's button
  const modeArt = k => {
    const P = (d, f, o) => `<path d="${d}" fill="${f}" stroke="${A.INK}" stroke-width="${o || 2.2}" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (k == 'packs') return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false">` + P('M6 8h36v32H6Z', '#fffdf8') + P('M6 31c8-5 14-5 20 0s11 4 16 0v9H6Z', '#22c55e') +
      P('M24 13c6 0 10 5 10 10s-4 9-10 9-10-4-10-9 4-10 10-10Z', '#facc15') + P('M20 22v.5M28 22v.5', 'none', 2.6) + P('M20 26q4 4 8 0', 'none', 2) + '</svg>';
    if (k == 'pixel') { const c = ['#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#f9a8d4', '#ef4444', '#7dd3fc', '#facc15']; return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false">` + c.map((f, i) => `<rect x="${6 + (i % 3) * 12.5}" y="${6 + (i / 3 | 0) * 12.5}" width="11" height="11" rx="3" fill="${f}" stroke="${A.INK}" stroke-width="1.6"/>`).join('') + '</svg>'; }
    if (k == 'neon') return `<svg class="aa-mi" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect x="4" y="4" width="40" height="40" rx="10" fill="#05010f"/>` +
      ['#f0abfc', '#67e8f9', '#fde047'].map((c, i) => `<path d="M10 ${30 - i * 7}c6-12 10 8 14-2s8-10 14-2" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join('') + '</svg>';
    if (k == 'play') return typeof achKindPic == 'function' ? achKindPic('play', 'ach-mi') : '';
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
    } else if (m == 'play') body = ACH.pathHTML();
    else body = inner(m);
    return `<div class="tabs sttabs aa-modes" role="tablist">${tabs().map(([k, l]) => `<button class="btn tab aa-mode aa-m-${k} ${k == m ? 'on' : ''}" data-t="${k}" role="tab" aria-selected="${k == m}"${k == 'play' ? ' aria-label="Challenge"' : ''}>${modeArt(k)}${l ? `<span>${l}</span>` : ''}</button>`).join('')}</div><div class="scroll art-menu aa-menu">${body}</div>`;
  };

  return A;
})();
