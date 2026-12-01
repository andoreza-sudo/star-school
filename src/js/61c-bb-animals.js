/* ---------- Block Builder: the animals as small models (HERO2) ----------
   The ten animals of the block world (BB_AN) were flat pictures that always faced the screen. Here each one is a small model made
   by code from a handful of boxes with softened edges (a body, a head, ears, legs, a tail; wings for the birds), in the colours
   of the --ill-* tokens (bbRgb): original shapes, no picture files. One model, two drawings:
     BBA.mesh(animals, t, ok)   the 3D look: every animal's boxes as one mesh in the block program's format (8 numbers a corner:
                                place, a point of the palette picture, light); 61-bb-gl.js sends it once a frame. A box's edges
                                and corners are cut (26 faces) and the light runs smoothly over them, so it reads as rounded
     BBA.pal()                  the palette picture (one small square a colour) the mesh's corners point into
     BBA.draw2(x, E, an, t)     the 2D look: the same boxes drawn as flat faces, far to near, at the view's own angle; a
                                picture is made once for each animal, turn and step of a hop, and stamped after that
     BBA.pic(c, k)              one animal into a canvas (a still picture, for tests and menus)
   An animal turns the way it hops (an.yw: its heading in the world, eased toward an.yt) and turns round when it is tapped (the
   game flips an.dir). In a hop (an.hop 0..1, 1 = standing) the legs stretch out, the head lifts, long ears swing back and wings
   flap; standing, tails wag and ears twitch a little. With t = 0 (calm mode, reduced motion) nothing moves by itself. */
const BBA = (() => {
  const U = 1 / 16; // a model is written in sixteenths of a block; it looks along +x, y is its left, z is up, its feet stand on z = 0
  // colours: --ill-* names by letter
  const COL = { W: 'white', w: 'white-2', C: 'cream', c: 'cream-2', P: 'pink', p: 'pink-2', q: 'pink-1', K: 'ink', R: 'red', O: 'orange', o: 'orange-2', Y: 'yellow', y: 'yellow-2',
    N: 'brown-1', n: 'brown-2', B: 'brown', G: 'grey', g: 'grey-1', D: 'grey-3', T: 'green-2', t: 'green', L: 'yellow-1', E: 'green-3' };
  const CK = Object.keys(COL);
  /* a box: part colour x0 x1 y0 y1 z0 z1, then m when it has a twin on the other side (y mirrored). Parts: b body, h head (turns
     about its neck), e ear (on the head; turns about its own root too), f front legs, r rear legs, t tail, w wing */
  const M = {
    pig: 'b P -5 3.5 -3.5 3.5 2.2 8.6|h P 2.5 7.5 -3.2 3.2 3.6 9.8|h p 7.5 8.7 -1.7 1.7 4.8 7.2|h K 8.7 8.9 .5 1.1 5.6 6.4 m|h K 7.5 7.75 1.5 2.4 7.5 8.5 m|' +
      'e p 3.4 5 1.6 3.2 9.4 11 m|f p .8 2.8 1.3 3.3 0 2.6 m|r p -4.6 -2.6 1.3 3.3 0 2.6 m|t p -6.1 -5 -.6 .6 6 7.4',
    hen: 'b W -4 3 -3 3 2.6 8|t W -5.6 -3.6 -1.8 1.8 6 10.2|h W 1.4 5.4 -2.2 2.2 7 11.4|h R 2.4 4.6 -.6 .6 11.4 12.8|h O 5.4 6.9 -.8 .8 8.5 9.6|h R 5.2 5.9 -.5 .5 7.2 8.4|' +
      'h K 5.4 5.65 1 1.8 9.6 10.5 m|w w -3 2 3 3.8 3.6 7.2 m|f O -.3 .7 .9 1.7 0 2.8 m|f O -.3 1.8 .6 2 0 .5 m',
    sheep: 'b C -5 3.6 -4 4 2.8 9.6|h D 3 7.2 -2.4 2.4 4.6 9|h C 2.6 5.6 -2.8 2.8 8.4 10.4|e D 4 5.2 2.4 4.1 7.2 8.3 m|h W 7.2 7.4 1 1.9 7 7.9 m|' +
      'f D 1 2.8 1.4 3.2 0 3 m|r D -4.4 -2.6 1.4 3.2 0 3 m|t C -6.2 -5 -1 1 6 8.2',
    cow: 'b W -5.5 3.5 -3.5 3.5 3 9.2|b n -4.2 -1 -3.65 3.65 5.6 9.35|b n 1 3 -3.65 -1 3 6|h W 3 7.5 -3 3 4.6 10|h q 7.5 8.6 -2.2 2.2 4.9 7.2|h K 8.6 8.8 .7 1.4 5.8 6.6 m|' +
      'h K 7.5 7.75 1.5 2.4 7.9 8.9 m|h n 2.95 5.6 .9 3.05 7.6 10.05|e C 4 5 1.8 2.8 10 11.6 m|e n 3.6 4.8 3 4.7 8 9 m|' +
      'f W 1.2 3.2 1.3 3.3 .8 3.2 m|f D 1.1 3.3 1.2 3.4 0 1 m|r W -5 -3 1.3 3.3 .8 3.2 m|r D -5.1 -2.9 1.2 3.4 0 1 m|t W -6.2 -5.5 -.4 .4 4.4 8.6|t n -6.4 -5.3 -.6 .6 3.4 4.6',
    rabbit: 'b W -4 2.5 -2.8 2.8 1.6 7|h W 1 6 -2.8 2.8 5 10.4|e W 2 3.4 .5 2.3 10.2 15 m|e P 3.4 3.55 .9 1.9 10.8 14.4 m|h P 6 6.4 -.5 .5 7.2 7.9|h K 6 6.25 1.3 2.1 7.9 8.9 m|' +
      'f W 1 2.6 1 2.6 0 2 m|r W -4.4 -1.4 1.6 3.4 0 2.6 m|t W -5.3 -4 -1.1 1.1 3.6 5.8',
    cat: 'b O -5 2.5 -2.6 2.6 2.6 7.4|b o -3.2 -2.2 -2.72 2.72 5 7.52|b o -.8 .2 -2.72 2.72 5 7.52|h O 1.5 6.5 -3 3 5 10.4|e O 2.6 4.2 1.4 3 10.2 12 m|e P 4.2 4.35 1.8 2.6 10.5 11.5 m|' +
      'h W 6.5 7.1 -1.5 1.5 5.8 7.4|h P 7.1 7.3 -.4 .4 6.8 7.3|h K 6.5 6.75 1.3 2.1 7.9 8.9 m|f O 1 2.6 1 2.6 0 2.8 m|r O -4.6 -3 1 2.6 0 2.8 m|t O -6.6 -5 -.7 .7 5.6 7|t O -7.2 -5.9 -.7 .7 6.6 10.4|t W -7.2 -5.9 -.7 .7 10.4 11.4',
    dog: 'b N -5 3 -3 3 2.8 8|b C -2 3.05 -2 2 2.7 4|h N 2 7 -3 3 5 10.6|h C 7 8.6 -1.8 1.8 5.2 7.6|h K 8.6 8.95 -.7 .7 6.8 7.7|h K 7 7.25 1.4 2.3 8.1 9.1 m|' +
      'e n 2.8 5 3 3.9 6.4 10.2 m|f N 1 2.8 1.2 3 0 3 m|f C .9 2.9 1.1 3.1 0 1 m|r N -4.8 -3 1.2 3 0 3 m|r C -4.9 -2.9 1.1 3.1 0 1 m|t N -5.9 -5 -.6 .6 6.4 10.2',
    chick: 'b Y -3 2.5 -2.8 2.8 1.6 6.6|h Y 0 4.6 -2.5 2.5 5.6 10|h Y 1.8 2.8 -.4 .4 10 11|h O 4.6 5.9 -.8 .8 7.1 8.2|h K 4.6 4.85 1.1 1.9 8.2 9.1 m|w y -2 1.2 2.8 3.4 2.8 5.4 m|' +
      'f O -.2 .6 .8 1.5 0 1.8 m|f O -.2 1.6 .5 1.8 0 .45 m',
    mouse: 'b G -4 2 -2.4 2.4 1 5.4|h G 1.5 5.5 -2.3 2.3 2 6.4|h P 5.5 6.1 -.5 .5 3.6 4.3|e G 2 2.9 1.2 3.8 5.8 8.6 m|e P 2.9 3.05 1.6 3.4 6.2 8.2 m|h K 5.5 5.75 1 1.8 4.6 5.5 m|' +
      'f P 1 2 1 2.2 0 1.2 m|r P -3.4 -2.2 1 2.4 0 1.2 m|t P -7.6 -4 -.3 .3 1.4 2',
    turtle: 'b L -4 3 -3.4 3.4 1.4 2.6|b T -4.5 3.5 -4 4 2.4 6.4|b t -3 2 -2.6 2.6 6.4 7.3|h t 3 7 -1.8 1.8 2.4 6|h K 7 7.25 .7 1.4 4.2 5 m|' +
      'f t 1.4 3.6 3 5 0 1.8 m|r t -4.2 -2 3 5 0 1.8 m|t t -5.6 -4.5 -.5 .5 2 3',
  };
  // where a part turns: [x, z] of its root, the axis it turns about (1 the side-to-side axis: a nod, a leg's swing; 2 up: a wag;
  // 0 its length: a flap, a sway), and for a flap how far out from the middle the root is (a twin turns the other way)
  const PIV = { h: [2.2, 5.4, 1], e: [3.6, 9.4, 1], f: [1.8, 2.8, 1], r: [-3.6, 2.8, 1], t: [-5, 6, 2], w: [0, 6.6, 0, 3] };
  const PIVK = { rabbit: { e: [2.7, 10.2, 1], h: [1.4, 5.6, 1] }, dog: { e: [3.9, 10, 0, 3] }, hen: { h: [1.8, 7.4, 1], t: [-4, 6.4, 1] }, chick: { h: [.6, 6, 1] }, mouse: { h: [1.6, 3.6, 1], t: [-4, 1.7, 2] },
    turtle: { h: [3, 4, 1], t: [-4.5, 2.5, 2] }, cat: { t: [-5.4, 6.3, 0, 0] }, cow: { t: [-5.8, 8.4, 0, 0] } };
  // a softened box: 24 corners (4 a side, drawn in from the edges), 6 sides, 12 edge strips, 8 corner triangles
  const AX = [[1, 2], [2, 0], [0, 1]], vid = (a, s) => (a * 2 + (s[a] > 0 ? 1 : 0)) * 4 + (s[AX[a][0]] > 0 ? 2 : 0) + (s[AX[a][1]] > 0 ? 1 : 0);
  const TPL = (() => {
    const t = [], S = [-1, 1];
    for (let a = 0; a < 3; a++) for (const sa of S) { const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => { const s = [0, 0, 0]; s[a] = sa; s[AX[a][0]] = u; s[AX[a][1]] = v; return vid(a, s); }); t.push(q[0], q[1], q[2], q[0], q[2], q[3]); }
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) for (const sa of S) for (const sb of S) { const c = 3 - a - b, s = [0, 0, 0]; s[a] = sa; s[b] = sb; s[c] = -1; const p = vid(a, s), q = vid(b, s); s[c] = 1; const p2 = vid(a, s), q2 = vid(b, s); t.push(p, q, q2, p, q2, p2); }
    for (const x of S) for (const y of S) for (const z of S) { const s = [x, y, z]; t.push(vid(0, s), vid(1, s), vid(2, s)); }
    return t;
  })();
  // a kind's boxes, made once: {box: [{p part, c colour index, lo, hi}], n}
  const MOD = {};
  function model(k) {
    if (MOD[k]) return MOD[k];
    const box = [];
    for (const row of (M[k] || M.pig).split('|')) {
      const [p, c, x0, x1, y0, y1, z0, z1, m] = row.split(' '), ci = CK.indexOf(c);
      box.push({ p, c: ci, lo: [+x0, +y0, +z0], hi: [+x1, +y1, +z1] });
      if (m) box.push({ p, c: ci, lo: [+x0, -y1, +z0], hi: [+x1, -y0, +z1], mir: 1 });
    }
    return (MOD[k] = { box, piv: Object.assign({}, PIV, PIVK[k] || {}) });
  }
  // the turns of the parts now (radians), by part letter. air: 0 standing .. 1 the top of a hop; t: seconds (0: nothing moves by itself)
  function pose(k, hop, t, ph) {
    const air = hop < 1 ? Math.sin(hop * Math.PI) : 0, live = t ? 1 : 0, T = t + (ph || 0), bird = k == 'hen' || k == 'chick';
    const tw = live * Math.max(0, Math.sin(T * 1.7) - .8) * 5 * Math.sin(T * 23); // now and then a twitch
    return { h: air * .2 + live * Math.sin(T * 1.3) * .04, e: k == 'rabbit' ? air * .8 + tw * .12 : k == 'dog' ? air * .9 : air * .25 + tw * .1, f: air * (k == 'turtle' ? .5 : .85), r: -air * (k == 'turtle' ? .5 : .85),
      t: bird ? air * .3 : k == 'dog' ? live * Math.sin(T * 9) * .5 : k == 'cat' ? live * Math.sin(T * 2.1) * .28 : k == 'cow' ? live * Math.sin(T * 1.6) * .2 : live * Math.sin(T * 5) * .18 * (air ? 2 : 1),
      w: bird ? air * (1 + .35 * Math.sin(hop * 30)) : 0 };
  }
  // one turn of a point v about a part's root P (d: v is a direction, so the root does not shift it); v[3]: -1 for a twin
  const turn = (v, P, a, d) => {
    const c = Math.cos(a), s = Math.sin(a), px = d ? 0 : P[0], pz = d ? 0 : P[1];
    if (P[2] == 1) { const x = v[0] - px, z = v[2] - pz; v[0] = px + x * c - z * s; v[2] = pz + x * s + z * c; }
    else if (P[2] == 2) { const x = v[0] - px, y = v[1]; v[0] = px + x * c - y * s; v[1] = x * s + y * c; }
    else { const py = d ? 0 : v[3] * (P[3] || 0), y = v[1] - py, z = v[2] - pz, ss = s * v[3]; v[1] = py + y * c - z * ss; v[2] = pz + y * ss + z * c; }
  };
  // every box of an animal in its pose, in model units: f(box, place, dir); place(v) and dir(v) move a point / a direction of the box
  function posed(k, hop, t, ph, f) {
    const m = model(k), A = pose(k, hop, t, ph), pv = m.piv;
    for (const b of m.box) {
      const p = b.p, sg = b.mir ? -1 : 1, own = p == 'b' ? 0 : A[p], P = pv[p], H = pv.h;
      const mv = (v, d) => { v[3] = sg; if (own) turn(v, P, own, d); if (p == 'e' && A.h) turn(v, H, A.h, d); return v; };
      f(b, v => mv(v, 0), v => mv(v, 1));
    }
  }
  const SUN = () => (typeof BB3 != 'undefined' ? BB3.sun : [-.42, .67, .61]);

  /* ---- the 3D look ---- */
  let VB = new Float32Array(8 * 24 * 40), IB = new Uint16Array(TPL.length * 40);
  const wrap = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  // the heading: toward where it hops; a tap (the game flips an.dir) turns it round; eased, at once when nothing may move
  function head(an, t) {
    if (an.yw == null) { an.yw = an.yt = .785 + (an.ph || 0) % 1.6 - .8; an._d = an.dir; }
    const mx = an.tx - an.fx, my = an.ty - an.fy;
    if (an.hop < 1 && (Math.abs(mx) > .01 || Math.abs(my) > .01)) { an.yt = Math.atan2(my, mx); an._d = an.dir; }
    else if (an._d !== an.dir) { an._d = an.dir; an.yt = wrap(an.yt + Math.PI); }
    const dt = an._t != null && t ? Math.min(.1, Math.max(0, t - an._t)) : 1;
    an._t = t;
    an.yw = wrap(an.yw + wrap(an.yt - an.yw) * Math.min(1, dt * 14));
    return an.yw;
  }
  function mesh(animals, t, ok) {
    let nb = 0;
    for (const an of animals) nb += model(an.k).box.length;
    if (!nb) return null;
    if (VB.length < nb * 192) { VB = new Float32Array(nb * 192); IB = new Uint16Array(nb * TPL.length); }
    const s = SUN(), v = [0, 0, 0, 1], n = [0, 0, 0, 1];
    let bi = 0;
    for (const an of animals) {
      if (ok) ok[an.k] = 1;
      const yw = head(an, t), cy = Math.cos(yw), sy = Math.sin(yw), [up, sw, shh] = bbHopShape(an.hop, t + (an.ph || 0));
      const ox = an.x + .5, oy = an.y + .5, oz = an.z + up, S0 = U * .98;
      posed(an.k, an.hop, t, an.ph, (b, place, dir) => {
        const lo = b.lo, hi = b.hi, hx = (hi[0] - lo[0]) / 2, hy = (hi[1] - lo[1]) / 2, hz = (hi[2] - lo[2]) / 2, c = [lo[0] + hx, lo[1] + hy, lo[2] + hz], h = [hx, hy, hz];
        const r = Math.min(1.3, Math.min(hx, hy, hz) * .55), u = (b.c * 4 + 2) / 128;
        let o = bi * 192;
        for (let a = 0; a < 3; a++) for (let sa = -1; sa < 2; sa += 2) for (let sb = -1; sb < 2; sb += 2) for (let sc = -1; sc < 2; sc += 2) {
          v[0] = c[0]; v[1] = c[1]; v[2] = c[2];
          v[a] += sa * h[a]; v[AX[a][0]] += sb * (h[AX[a][0]] - r); v[AX[a][1]] += sc * (h[AX[a][1]] - r);
          const low = v[2] < 3 ? .86 + v[2] * .047 : 1;
          place(v);
          n[0] = n[1] = n[2] = 0; n[a] = sa; dir(n);
          const X = v[0] * S0 * sw, Y = v[1] * S0 * sw, nx = n[0] * cy - n[1] * sy, ny = n[0] * sy + n[1] * cy;
          VB[o++] = ox + X * cy - Y * sy; VB[o++] = oy + X * sy + Y * cy; VB[o++] = oz + v[2] * S0 * shh;
          VB[o++] = u; VB[o++] = .5;
          VB[o++] = (.6 + .46 * Math.max(0, nx * s[0] + ny * s[1] + n[2] * s[2]) + (n[2] > .5 ? .02 : 0)) * low; VB[o++] = 1; VB[o++] = 0;
        }
        for (let q = 0, i0 = bi * TPL.length, v0 = bi * 24; q < TPL.length; q++) IB[i0 + q] = v0 + TPL[q];
        bi++;
      });
    }
    return { v: VB.subarray(0, bi * 192), i: IB.subarray(0, bi * TPL.length), n: bi * TPL.length };
  }
  let PALC = null;
  function pal() {
    if (PALC) return PALC;
    const c = PALC = bbCanvas(128, 4), x = c.getContext('2d');
    CK.forEach((k, i) => { x.fillStyle = bbCol(COL[k]); x.fillRect(i * 4, 0, 4, 4); });
    return c;
  }

  /* ---- the 2D look: flat faces, far to near (plain boxes: three faces of each are seen) ---- */
  const FACES = [[0, 1, [1, 3, 7, 5]], [0, -1, [0, 4, 6, 2]], [1, 1, [2, 6, 7, 3]], [1, -1, [0, 1, 5, 4]], [2, 1, [4, 5, 7, 6]], [2, -1, [0, 2, 3, 1]]]; // axis, side, the corners (bit 0 x, 1 y, 2 z)
  // the animal into x with its feet at (px, py), a block edge A pixels long, seen at the view's angle (yaw: its heading less the view's turn)
  function paint(x, k, px, py, A, yaw, hop, t, ph) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), list = [], v = [0, 0, 0, 1], n = [0, 0, 0, 1], S0 = U * .98 * A;
    posed(k, hop, t, ph, (b, place, dir) => {
      const P = [];
      for (let q = 0; q < 8; q++) {
        v[0] = q & 1 ? b.hi[0] : b.lo[0]; v[1] = q & 2 ? b.hi[1] : b.lo[1]; v[2] = q & 4 ? b.hi[2] : b.lo[2];
        place(v);
        const X = v[0] * cy - v[1] * sy, Y = v[0] * sy + v[1] * cy;
        P.push([px + (X - Y) * S0, py + (X + Y) * S0 / 2 - v[2] * S0, X + Y + v[2] * 1.2]);
      }
      for (const [a, sa, cs] of FACES) {
        n[0] = n[1] = n[2] = 0; n[a] = sa; dir(n);
        const nx = n[0] * cy - n[1] * sy, ny = n[0] * sy + n[1] * cy;
        if (nx + ny + n[2] <= .02) continue; // turned away from the eye
        const q = cs.map(i => P[i]);
        list.push([(q[0][2] + q[1][2] + q[2][2] + q[3][2]) / 4 + (b.p == 'b' ? -.4 : 0), q, b.c, Math.min(1, .8 + .2 * n[2] - .09 * (nx - ny))]);
      }
    });
    list.sort((p, q) => p[0] - q[0]);
    x.lineJoin = 'round'; x.lineWidth = Math.max(1, A * .05);
    for (const [, q, c, l] of list) {
      const col = 'rgb(' + bbRgb(COL[CK[c]]).map(w => Math.round(w * l)).join(',') + ')';
      x.fillStyle = x.strokeStyle = col;
      x.beginPath(); x.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) x.lineTo(q[i][0], q[i][1]); x.closePath(); x.fill(); x.stroke();
    }
  }
  const SPR = new Map();
  let SPX = 0; // the ready pictures' pixels: over 6 million (24 MB) they are all dropped and made again as needed
  // the 2D look's frame: a ready picture for this animal, turn (24 steps round) and step of the hop, stamped at its place
  function draw2(x, E, an, t, p, A) {
    const yaw = head(an, t) + E.ang, ys = ((Math.round(yaw / (Math.PI / 12)) % 24) + 24) % 24, air = an.hop < 1 ? Math.round(Math.sin(an.hop * Math.PI) * 4) : 0, sz = Math.max(16, Math.round(A * 1.9));
    const key = an.k + '/' + ys + '/' + air + '/' + sz;
    let c = SPR.get(key);
    if (!c) {
      if (SPX + sz * sz > 6e6) { SPR.clear(); SPX = 0; }
      SPX += sz * sz;
      c = bbCanvas(sz, sz);
      paint(c.getContext('2d'), an.k, sz / 2, sz * .72, A, ys * Math.PI / 12, air ? Math.asin(air / 4) / Math.PI : 1, 0, 0);
      SPR.set(key, c);
    }
    const [, sw, shh] = bbHopShape(an.hop, t + (an.ph || 0)), w = sz * sw, h = sz * shh;
    x.drawImage(c, Math.round(p[0] - w / 2), Math.round(p[1] - h * .72), w, h);
  }
  // a still picture of one animal, three quarters on, filling the canvas
  function pic(c, k, yaw) {
    const x = c.getContext && c.getContext('2d');
    if (!x) return;
    x.clearRect(0, 0, c.width, c.height);
    paint(x, k, c.width / 2, c.height * .78, Math.min(c.width, c.height) * .62, yaw == null ? .35 : yaw, 1, 0, 0);
  }
  return { mesh, pal, draw2, pic, model, pose, head, TPL, M };
})();
