/* ---------- SNART: the eight places of Snack Stand (HERO-SNACK; part snackart, after 65c-snack-art.js) ----------
   Each place is its own picture with depth: a sky that follows the day (morning, noon, late afternoon; the Moon and the sea have
   their own), far things in haze, the middle ground, the ground the customers walk on, and big things at the sides. A place is
   drawn in units (the scene is 300 units tall, as wide as the screen makes it; the customers' feet stand near y = 276) once per
   screen size into a canvas without its sky; SNART.backdrop puts the sky of the hour behind it and the hour's light on it, only when
   the hour moves on (a customer served), never per frame. What moves in a place (clouds, a boat, the big wheel, snow, bubbles,
   flags) is a short list of small sprites the scene stamps each frame (none of it in calm mode).
     SNART.backdrop(id, W, H, s)  {W, H, u, paint(ctx, t), amb: [...], gy}; t the day's hour 0 (morning) to 1 (closing time)
     SNART.thumb(c, id, t)        a place's picture on a small canvas (the menu's cards and hero) */
(() => {
  const { col, mx, css, can, hs, f, E, P, L, R, B, lg, rg, dk, lt, ellP, TAU } = SNART;
  const GY = 276, ZY = 234, ZK = 1.45;
  // ---- skies: [top, bottom] at morning, noon and late afternoon; the light the hour puts on the land ----
  const SKY = {
    day: [[mx('b1', 'w', .35), mx('sc-dusk', 'w', .3)], [mx('b', 'b1', .55), 'sc-sky-1'], [mx('v1', 'b1', .35), mx('o1', 'y1', .5)]],
    snow: [[mx('b1', 'w', .5), 'sc-pink'], [mx('b1', 'w', .2), 'sc-sky-1'], [mx('v1', 'w', .3), mx('p1', 'y1', .4)]],
    fair: [[mx('b1', 'w', .1), 'sc-sun'], [mx('o1', 'p1', .4), mx('y1', 'o1', .3)], [mx('v2', 'b3', .3), mx('p', 'o', .5)]],
    castle: [[mx('v1', 'w', .4), 'sc-rose'], [mx('b1', 'v1', .3), 'sc-lilac'], [mx('v', 'v1', .3), mx('p1', 'o1', .5)]],
    moon: [[mx('sc-night', 'k', .35), 'sc-night'], [mx('sc-night', 'k', .35), mx('sc-night', 'v2', .3)], [mx('sc-night', 'k', .45), mx('sc-night', 'b3', .4)]],
    sea: [[mx('c1', 'w', .3), 'c'], ['c1', mx('c', 'c2', .5)], [mx('c', 'b1', .4), mx('c2', 'b3', .5)]],
  };
  const sky3 = (S3, t, i) => (t < .5 ? mx(S3[0][i], S3[1][i], t * 2) : mx(S3[1][i], S3[2][i], t * 2 - 2 * .5));
  const hazeOf = (S3, t) => sky3(S3, t, 1);

  // ---- things many places share (all in units) ----
  // a row of soft hills from y up by amp: n bumps across w
  function hills(x, w, y, amp, n, c, seed, bot = 300) {
    x.beginPath(); x.moveTo(-20, bot); x.lineTo(-20, y);
    const st = (w + 40) / n;
    for (let i = 0; i < n; i++) { const x0 = -20 + i * st, h = amp * (.45 + .55 * hs(i, seed)); x.bezierCurveTo(x0 + st * .3, y - h, x0 + st * .7, y - h, x0 + st, y - amp * .1 * hs(i, seed + 3)); }
    x.lineTo(w + 20, bot); x.closePath(); f(x, c); x.fill();
  }
  function peaks(x, w, y, amp, n, c, seed, cap) {
    const st = (w + 60) / n;
    for (let i = 0; i < n; i++) {
      const cx = -30 + (i + .5) * st + (hs(i, seed) - .5) * st * .4, h = amp * (.55 + .45 * hs(i, seed + 1)), hw = st * (.6 + .3 * hs(i, seed + 2));
      P(x, `M${cx - hw} ${y}L${cx} ${y - h}L${cx + hw} ${y}Z`, c); P(x, `M${cx} ${y - h}L${cx + hw} ${y}H${cx + hw * .25}Z`, mx(c, 'k', .1));
      if (cap) P(x, `M${cx - hw * .3} ${y - h * .7}L${cx} ${y - h}L${cx + hw * .3} ${y - h * .7}L${cx + hw * .14} ${y - h * .62}L${cx} ${y - h * .72}L${cx - hw * .14} ${y - h * .6}Z`, cap);
    }
  }
  function tree(x, cx, y, s, c = 'g', trunk = 'n') {
    E(x, cx, y, 22 * s, 4 * s, 'k', .12);
    R(x, cx - 4 * s, y - 34 * s, 8 * s, 36 * s, 3 * s, dk(trunk)); R(x, cx - 4 * s, y - 34 * s, 5.4 * s, 36 * s, 2.6 * s, trunk);
    for (const [a, b, r] of [[-15, -42, 17], [14, -44, 18], [0, -60, 21], [-2, -40, 16]]) B(x, ellP(cx + a * s, y + b * s, r * s, r * s * .94), c, { k: 3 * s });
    for (const [a, b] of [[-8, -64], [10, -52], [-16, -46]]) E(x, cx + a * s, y + b * s, 5 * s, 3 * s, lt(c), .5, -.5);
  }
  function pine(x, cx, y, s, c = 'g2', snow) {
    E(x, cx, y, 16 * s, 3 * s, 'k', .1);
    R(x, cx - 3 * s, y - 12 * s, 6 * s, 13 * s, 2 * s, 'n2');
    for (let i = 0; i < 3; i++) { const w = (22 - i * 5) * s, yy = y - (10 + i * 17) * s, h = 26 * s; P(x, `M${cx - w} ${yy}Q${cx} ${yy + 5 * s} ${cx + w} ${yy}L${cx} ${yy - h}Z`, c); P(x, `M${cx} ${yy - h}L${cx + w} ${yy}Q${cx + w * .5} ${yy + 3 * s} ${cx + w * .2} ${yy + 3 * s}Z`, mx(c, 'k', .14)); if (snow) P(x, `M${cx - w * .46} ${yy - h * .5}L${cx} ${yy - h}L${cx + w * .46} ${yy - h * .5}Q${cx + w * .2} ${yy - h * .38} ${cx} ${yy - h * .5}Q${cx - w * .2} ${yy - h * .36} ${cx - w * .46} ${yy - h * .5}Z`, 'w'); }
  }
  function palmTrunk(x, cx, y, s) { L(x, `M${cx} ${y}Q${cx + 10 * s} ${y - 50 * s} ${cx - 4 * s} ${y - 96 * s}`, 'n2', 9 * s); L(x, `M${cx - 1.6 * s} ${y}Q${cx + 8 * s} ${y - 50 * s} ${cx - 5.6 * s} ${y - 96 * s}`, 'n', 5 * s); for (let i = 1; i < 7; i++) L(x, `M${cx - 3 * s + i * .9 * s} ${y - i * 13 * s}h${7 * s}`, 'n3', 1.4 * s, .5); }
  function palmTop(x, s) { for (const [a, c] of [[-2.6, 'g2'], [-.5, 'g2'], [-2, 'g'], [-1.1, 'g'], [-1.55, 'g1'], [-3.3, 'g'], [.2, 'g']]) { x.save(); x.rotate(a + Math.PI / 2); P(x, `M0 0Q${-12 * s} ${-26 * s} ${-3 * s} ${-56 * s}Q${10 * s} ${-28 * s} 0 0Z`, c); x.restore(); } E(x, -3 * s, 4 * s, 5 * s, 5 * s, 'n3'); E(x, 5 * s, 5 * s, 5 * s, 5 * s, 'n2'); }
  function cloud(x, cx, cy, s, c = 'w', a = 1) { for (const [dx, dy, r] of [[-22, 4, 13], [-6, -5, 17], [14, -1, 14], [28, 6, 10], [2, 7, 15]]) E(x, cx + dx * s, cy + dy * s, r * s, r * s * .8, c, a); }
  function house(x, cx, y, w, h, wall, roof, o = {}) {
    E(x, cx, y, w * .62, 4, 'k', .12);
    R(x, cx - w / 2, y - h, w, h, 2, dk(wall)); R(x, cx - w / 2, y - h, w * .78, h, 2, wall);
    P(x, `M${cx - w * .62} ${y - h}L${cx} ${y - h - w * .46}L${cx + w * .62} ${y - h}Z`, dk(roof)); P(x, `M${cx - w * .62} ${y - h}L${cx} ${y - h - w * .46}L${cx + w * .12} ${y - h}Z`, roof);
    R(x, cx - w * .1, y - h * .56, w * .2, h * .56, 2, o.door || 'n2');
    R(x, cx - w * .38, y - h * .72, w * .2, h * .3, 2, o.win || 'y1'); R(x, cx + w * .2, y - h * .72, w * .2, h * .3, 2, o.win || 'y1');
  }
  function flowers(x, w, y0, y1, n, seed, cols = ['p', 'y', 'w', 'v1', 'r1']) {
    for (let i = 0; i < n; i++) { const fx = hs(i, seed) * w, fy = y0 + hs(i, seed + 1) * (y1 - y0), s = .7 + (fy - y0) / (y1 - y0) * .6, c = cols[i % cols.length]; L(x, `M${fx} ${fy}v${5 * s}`, 'g2', 1.4 * s); E(x, fx, fy, 3 * s, 3 * s, c); E(x, fx, fy, 1.1 * s, 1.1 * s, 'y2'); }
  }
  function tufts(x, w, y0, y1, n, seed, c) { for (let i = 0; i < n; i++) { const tx = hs(i, seed) * w, ty = y0 + hs(i, seed + 2) * (y1 - y0), s = .7 + (ty - y0) / (y1 - y0) * .7; L(x, `M${tx - 4 * s} ${ty}l${2 * s} ${-6 * s}M${tx} ${ty}v${-8 * s}M${tx + 4 * s} ${ty}l${-2 * s} ${-6 * s}`, c, 1.6 * s, .8); } }
  // the lane the customers walk on, across the whole width just above the counter
  function lane(x, w, c, edge, y = 258) { f(x, edge); x.fillRect(-20, y - 3, w + 40, 4); f(x, c); x.fillRect(-20, y, w + 40, 300 - y); x.fillStyle = lg(x, 0, y, 0, y + 14, [0, css('k', .12), 1, css('k', 0)]); x.fillRect(-20, y, w + 40, 14); }
  function planks(x, w, y, c) { for (let i = -1; i < w / 46 + 1; i++) L(x, `M${i * 46 + 8} ${y + 2}l${-10} ${300 - y}`, c, 1.6, .5); }
  function fence(x, w, y, c = 'w', gap = 15) { R(x, -20, y - 12, w + 40, 3, 1, mx(c, 'e', .3)); R(x, -20, y - 6, w + 40, 3, 1, mx(c, 'e', .3)); for (let i = 0; i < w / gap + 2; i++) { const fx = i * gap - 6; P(x, `M${fx - 2.6} ${y}V${y - 16}L${fx} ${y - 20}L${fx + 2.6} ${y - 16}V${y}Z`, c); P(x, `M${fx + 1} ${y}V${y - 18}L${fx + 2.6} ${y - 16}V${y}Z`, mx(c, 'e', .35)); } }

  /* ---- the places. draw(x, w, H): the land (no sky), w units wide; amb(w): what moves, as [kind, o] ---- */
  const PL = {
    park: {
      sky: 'day', sun: 1,
      draw(x, w, hz, nr) {
        hills(x, w, 158, 26, 5, mx('g1', hz, .55), 1); hills(x, w, 170, 22, 4, mx('g', hz, .35), 2);
        for (let i = 0; i < w / 60; i++) tree(x, i * 64 + 20 + hs(i, 4) * 20, 176 + hs(i, 5) * 4, .5 + hs(i, 6) * .16, mx(i % 2 ? 'g' : 'g2', hz, .22), mx('n', hz, .2));
        // a bandstand and a pond far off
        const bx = w * .72; R(x, bx - 24, 150, 48, 28, 2, mx('m', hz, .2)); for (const d of [-20, -7, 6, 19]) R(x, bx + d - 1.6, 152, 3.2, 26, 1, mx('w', hz, .15)); P(x, `M${bx - 32} 152Q${bx} 120 ${bx + 32} 152Z`, mx('r', hz, .25)); E(x, bx, 127, 3, 3, 'y');
        hills(x, w, 192, 16, 3, 'g1', 7); hills(x, w, 206, 10, 2, mx('g', 'g1', .5), 8);
        E(x, w * .2, 214, 60, 11, 'c2', .8); E(x, w * .2, 212.6, 57, 9.4, 'c'); E(x, w * .2 - 14, 210, 22, 3, 'c1', .8);
        nr(); fence(x, w, 232);
        f(x, mx('g', 'g1', .25)); x.fillRect(-20, 232, w + 40, 80);
        P(x, `M${w * .5 - 20} 232Q${w * .5 + 10} 246 ${w * .5 - 46} 262H${w * .5 + 70}Q${w * .5 + 40} 246 ${w * .5 + 12} 232Z`, 't1');
        tufts(x, w, 236, 254, w / 14, 9, 'g2'); flowers(x, w, 236, 254, w / 16, 11);
        lane(x, w, 't1', 't2'); for (let i = 0; i < w / 30; i++) E(x, hs(i, 13) * w, 264 + hs(i, 14) * 30, 5, 1.6, 't2', .35);
        tree(x, 26, 262, 1.5, 'g', 'n'); tree(x, w - 4, 250, 1.2, 'g2', 'n');
        // a bench and a lamp
        const lx = w - 70; R(x, lx - 1.6, 196, 3.2, 62, 1.4, 'e3'); E(x, lx, 194, 7, 7, 'y1'); E(x, lx, 194, 4.4, 4.4, 'w', .8); R(x, lx - 6, 186, 12, 3, 1.4, 'e3');
      },
      amb: w => [['cloud', { y: 34, v: 5, s: 1 }], ['cloud', { y: 62, v: 3, s: .7, x: .6 }], ['kite', { x: .3, y: 70 }], ['fly', { n: 3, c: ['p', 'y', 'v1'] }]],
    },
    beach: {
      sky: 'day', sun: 1,
      draw(x, w, hz, nr) {
        // the sea to the horizon, an island, the shore
        x.fillStyle = lg(x, 0, 150, 0, 214, [0, css(mx('c2', hz, .3)), .5, css('c'), 1, css('c1')]); x.fillRect(-20, 150, w + 40, 70);
        for (let i = 0; i < 9; i++) R(x, hs(i, 2) * w - 30, 156 + i * 6.4, 40 + hs(i, 3) * 50, 1.8, 1, 'w', .35);
        const ix = w * .24; P(x, `M${ix - 50} 152Q${ix - 10} 126 ${ix + 44} 152Z`, mx('g', hz, .35)); P(x, `M${ix - 56} 153Q${ix} 147 ${ix + 50} 153Z`, mx('t1', hz, .2));
        x.save(); x.translate(ix + 4, 140); x.scale(.34, .34); palmTrunk(x, 0, 0, 1); x.translate(-4, -96); palmTop(x, 1); x.restore();
        P(x, `M-20 212Q${w * .25} 200 ${w * .5} 210T${w + 20} 206V300H-20Z`, 'w', .9); P(x, `M-20 216Q${w * .25} 204 ${w * .5} 214T${w + 20} 210V300H-20Z`, 't1');
        P(x, `M-20 226Q${w * .3} 216 ${w * .6} 228T${w + 20} 222V300H-20Z`, mx('t1', 't', .5));
        // an umbrella with a towel, a sand castle, shells
        nr(); const ux = w * .16; E(x, ux + 6, 248, 40, 6, 'k', .12); R(x, ux - 1.6, 196, 3.2, 54, 1, 'e3'); for (let i = 0; i < 5; i++) P(x, `M${ux} 190L${ux - 40 + i * 16} 206Q${ux - 32 + i * 16} 200 ${ux - 24 + i * 16} 206Z`, i % 2 ? 'w' : 'r'); P(x, `M${ux - 40} 206Q${ux} 168 ${ux + 40} 206Q${ux} 196 ${ux - 40} 206Z`, 'r', .0); R(x, ux + 12, 244, 44, 7, 3, 'b'); R(x, ux + 12, 244, 44, 2.4, 1, 'b1');
        const sx = w * .8; E(x, sx, 250, 32, 5, 'k', .1); R(x, sx - 22, 232, 44, 18, 2, 't2'); R(x, sx - 22, 232, 34, 18, 2, 't'); for (const d of [-18, 12]) { R(x, sx + d - 1, 220, 10, 14, 1, 't'); P(x, `M${sx + d - 3} 220L${sx + d + 4} 210L${sx + d + 11} 220Z`, 't2'); } R(x, sx - 5, 240, 10, 10, 5, 't3'); L(x, `M${sx + 4} 210v-10`, 'n2', 1.2); P(x, `M${sx + 4} 200l9 3l-9 3Z`, 'r');
        for (let i = 0; i < w / 40; i++) { const px = hs(i, 6) * w, py = 236 + hs(i, 7) * 14; E(x, px, py, 3.4, 2.4, i % 2 ? 'p1' : 'w'); }
        // the boardwalk
        lane(x, w, 'n1', 'n2', 256); planks(x, w, 256, 'n2'); R(x, -20, 256, w + 40, 2, 0, 't1', .5);
        // a palm at the right side (its top sways: amb)
        palmTrunk(x, w - 28, 262, 1.25);
      },
      amb: w => [['cloud', { y: 30, v: 4, s: 1 }], ['boat', { y: 158, v: 3, z: 1 }], ['gull', { y: 60, v: 16 }], ['gull', { y: 86, v: 11, x: .5, s: .7 }], ['palm', { x: w - 33, y: 142, s: 1.25 }], ['wave', { y: 211, z: 1 }]],
    },
    snow: {
      sky: 'snow', sun: 1,
      draw(x, w, hz, nr) {
        peaks(x, w, 176, 76, Math.max(3, w / 130), mx('b1', hz, .5), 1, 'w'); peaks(x, w, 180, 46, Math.max(4, w / 90), mx('b', hz, .55), 4, 'w');
        hills(x, w, 184, 14, 4, mx('w', 'b1', .25), 2);
        for (let i = 0; i < w / 34; i++) pine(x, i * 36 + hs(i, 3) * 20, 192 + hs(i, 5) * 6, .6 + hs(i, 6) * .2, mx('g2', hz, .3), 1);
        hills(x, w, 204, 12, 3, 'w', 6); hills(x, w, 222, 10, 2, mx('w', 'sc-sky', .5), 9);
        // a cabin with a warm window (its smoke: amb), a snowman
        const cx = w * .26; house(x, cx, 226, 62, 30, 'n', 'w', { door: 'n3', win: 'y' }); R(x, cx + 14, 168, 9, 18, 1, 'n2'); R(x, cx + 12, 166, 13, 4, 1, 'w');
        const mx2 = w * .78; E(x, mx2, 236, 20, 4, 'b1', .5); B(x, ellP(mx2, 222, 14, 13), 'w', { sh: 'sc-blue-2', k: 3 }); B(x, ellP(mx2, 201, 10, 10), 'w', { sh: 'sc-blue-2', k: 2 }); E(x, mx2 - 3, 199, 1.3, 1.3, 'k'); E(x, mx2 + 3, 199, 1.3, 1.3, 'k'); P(x, `M${mx2} 202l9 2l-9 2Z`, 'o'); R(x, mx2 - 8, 208, 16, 3.4, 1.6, 'r'); R(x, mx2 + 3, 208, 3.6, 10, 1.6, 'r'); R(x, mx2 - 7, 186, 14, 6, 1, 'k2'); R(x, mx2 - 10, 191, 20, 2.6, 1, 'k2');
        nr(); f(x, 'w'); x.fillRect(-20, 236, w + 40, 80);
        for (let i = 0; i < w / 50; i++) E(x, hs(i, 11) * w, 240 + hs(i, 12) * 14, 26, 3, 'sc-blue-2', .5);
        lane(x, w, mx('w', 'sc-sky', .6), 'sc-blue-2'); for (let i = 0; i < w / 22; i++) E(x, hs(i, 13) * w, 264 + hs(i, 14) * 30, 4.4, 1.6, 'sc-blue-2', .7);
        pine(x, 22, 264, 1.9, 'g2', 1); pine(x, w - 14, 256, 1.5, 'g3', 1);
      },
      amb: w => [['cloud', { y: 40, v: 3, s: 1, a: .8 }], ['snow', { n: 26 }], ['smoke', { x: w * .26 + 18, y: 164, z: 1 }]],
    },
    fair: {
      sky: 'fair', sun: 0,
      draw(x, w, hz, nr) {
        hills(x, w, 176, 12, 3, mx('v1', hz, .6), 1);
        // a roller coaster far off, tents, the big wheel's stand (the wheel turns: amb)
        L(x, `M-10 176Q${w * .1} 110 ${w * .2} 160T${w * .4} 150T${w * .56} 176`, mx('p2', hz, .5), 3); for (let i = 0; i < 8; i++) L(x, `M${w * .07 * i + 6} 176v${-14 - 22 * Math.abs(Math.sin(i * 1.3))}`, mx('p2', hz, .6), 1.4);
        const fx = w * .74; L(x, `M${fx - 30} 226L${fx} 150L${fx + 30} 226`, 'e3', 5);
        const tent = (tx, s, a, b) => { E(x, tx, 226, 46 * s, 5 * s, 'k', .12); for (let i = 0; i < 6; i++) R(x, tx - 36 * s + i * 12 * s, 226 - 34 * s, 12 * s, 34 * s, 0, i % 2 ? a : b); P(x, `M${tx - 44 * s} ${226 - 34 * s}L${tx} ${226 - 78 * s}L${tx + 44 * s} ${226 - 34 * s}Z`, a); for (let i = 0; i < 3; i++) P(x, `M${tx} ${226 - 78 * s}L${tx - 30 * s + i * 22 * s} ${226 - 34 * s}h${12 * s}Z`, b); P(x, `M${tx} ${226 - 78 * s}L${tx + 44 * s} ${226 - 34 * s}h${-18 * s}Z`, 'k', .1); R(x, tx - 7 * s, 226 - 20 * s, 14 * s, 20 * s, 5 * s, 'k2', .7); L(x, `M${tx} ${226 - 78 * s}v${-12 * s}`, 'n2', 1.6); P(x, `M${tx} ${226 - 90 * s}l${12 * s} ${4 * s}l${-12 * s} ${4 * s}Z`, 'y'); };
        tent(w * .2, 1, 'r', 'w'); tent(w * .46, .7, 'b', 'y1');
        nr(); f(x, mx('t1', 'o1', .3)); x.fillRect(-20, 224, w + 40, 80);
        // a ticket booth, a balloon cart, lights on a string
        const bx = w * .9; R(x, bx - 18, 196, 36, 40, 3, 'v2'); R(x, bx - 18, 196, 28, 40, 3, 'v'); R(x, bx - 12, 206, 20, 12, 2, 'y1'); P(x, `M${bx - 24} 198Q${bx} 178 ${bx + 24} 198Z`, 'y'); for (let i = 0; i < 4; i++) E(x, bx - 15 + i * 10, 198, 2.6, 2.6, i % 2 ? 'r' : 'w');

        for (let i = 0; i < w / 40; i++) E(x, hs(i, 5) * w, 232 + hs(i, 6) * 18, 5, 1.6, 't2', .4);
        lane(x, w, mx('t', 'o1', .3), 't2'); for (let i = -1; i < w / 40 + 1; i++) { R(x, i * 40, 262, 20, 40, 0, 'w', .16); }
        // a striped pole with a flag at each side
        for (const px of [18, w - 18]) { R(x, px - 3, 150, 6, 112, 2, 'w'); for (let i = 0; i < 9; i++) R(x, px - 3, 152 + i * 12, 6, 6, 0, 'r'); E(x, px, 148, 5, 5, 'y'); }
      },
      amb: w => [['wheel', { x: w * .74, y: 150, r: 62, z: 1 }], ['bulbs', { w, y: 132, z: 1 }], ['balloon', { n: 4 }], ['flag', { x: 18, y: 152, c: 'y' }], ['flag', { x: w - 18, y: 152, c: 'c', d: -1 }]],
    },
    moon: {
      sky: 'moon', stars: 1,
      draw(x, w, hz, nr) {
        // far ridges, craters, a dome town, a rocket
        hills(x, w, 172, 22, 5, mx('e3', 'sc-night', .45), 1); hills(x, w, 186, 16, 4, mx('e2', 'sc-night', .2), 2);
        const dx = w * .24; for (const [a, r, c] of [[0, 26, 'c1'], [34, 16, 'v1'], [-30, 14, 'p1']]) { E(x, dx + a, 196, r, r, c, .5); E(x, dx + a, 196, r, r, 'w', .22); L(x, `M${dx + a - r} 196A${r} ${r} 0 0 1 ${dx + a + r} 196`, 'w', 1.4, .8); E(x, dx + a - r * .3, 196 - r * .5, r * .3, r * .16, 'w', .5, -.5); }
        hills(x, w, 200, 10, 3, 'e', 3); f(x, mx('e', 'e1', .4)); x.fillRect(-20, 214, w + 40, 90);
        for (let i = 0; i < w / 44; i++) { const cx = hs(i, 4) * w, cy = 218 + hs(i, 5) * 30, r = 8 + hs(i, 6) * 14; E(x, cx, cy, r, r * .3, 'e2', .7); E(x, cx, cy + r * .06, r * .84, r * .22, 'e3', .5); E(x, cx, cy - r * .08, r, r * .3, 'e1', .0); }
        const rx = w * .76; E(x, rx, 232, 30, 5, 'k', .2); for (const d of [-1, 1]) P(x, `M${rx + d * 9} 212L${rx + d * 22} 232L${rx + d * 8} 226Z`, 'r2'); B(x, `M${rx - 12} 228Q${rx - 16} 190 ${rx} 164Q${rx + 16} 190 ${rx + 12} 228Z`, 'w', { sh: 'e', k: 3 }); P(x, `M${rx - 8.6} 184Q${rx} 164 ${rx} 164Q${rx} 164 ${rx + 8.6} 184Q${rx} 180 ${rx - 8.6} 184Z`, 'r'); E(x, rx, 200, 6, 6, 'b2'); E(x, rx - 1, 199, 4.4, 4.4, 'c1');
        // a flag, the lane
        const fx = w * .52; R(x, fx - 1, 204, 2, 30, 1, 'e3'); R(x, fx + 1, 204, 18, 11, 1, 'y'); E(x, fx + 10, 209.5, 3, 3, 'o');
        nr(); lane(x, w, mx('e1', 'e', .4), 'e2'); for (let i = 0; i < w / 26; i++) E(x, hs(i, 13) * w, 264 + hs(i, 14) * 30, 7, 1.8, 'e2', .5);
        // big rocks at the sides
        for (const [px, s] of [[14, 1.3], [w - 10, 1]]) { B(x, `M${px - 30 * s} 262Q${px - 34 * s} ${262 - 30 * s} ${px - 8 * s} ${262 - 44 * s}Q${px + 24 * s} ${262 - 40 * s} ${px + 30 * s} 262Z`, 'e2', { sh: 'e3', k: 4 }); }
      },
      amb: w => [['stars', { n: 16 }], ['earth', { x: .7, y: 60 }], ['comet', { y: 40, v: 46 }], ['dust', { n: 6 }]],
    },
    farm: {
      sky: 'day', sun: 1,
      draw(x, w, hz, nr) {
        hills(x, w, 162, 20, 3, mx('g1', hz, .5), 1);
        // fields in stripes, a barn with a silo, a windmill's tower (its sails turn: amb)
        P(x, `M-20 176Q${w * .5} 156 ${w + 20} 178V300H-20Z`, mx('y', hz, .25)); for (let i = 0; i < 14; i++) L(x, `M${i * w / 12 - 30} 300Q${w * .5} 190 ${w * .5 + (i - 6) * 20} 170`, mx('y2', hz, .3), 1.4, .5);
        P(x, `M-20 198Q${w * .3} 184 ${w * .62} 200T${w + 20} 196V300H-20Z`, mx('g', 'g1', .4));
        const bx = w * .26; E(x, bx, 224, 54, 6, 'k', .12); R(x, bx - 36, 180, 72, 44, 2, 'r2'); R(x, bx - 36, 180, 58, 44, 2, 'r'); P(x, `M${bx - 42} 182L${bx - 22} 158H${bx + 22}L${bx + 42} 182Z`, 'e3'); P(x, `M${bx - 42} 182L${bx - 22} 158H${bx + 8}L${bx - 4} 182Z`, 'e2'); R(x, bx - 12, 196, 24, 28, 2, 'n3'); L(x, `M${bx - 12} 196l24 28M${bx + 12} 196l-24 28`, 'w', 2); R(x, bx - 12, 196, 24, 28, 2, 'w', .0); R(x, bx - 7, 166, 14, 10, 2, 'w');
        R(x, bx + 44, 168, 20, 56, 3, 'e'); R(x, bx + 44, 168, 14, 56, 3, 'e1'); P(x, `M${bx + 43} 170Q${bx + 54} 152 ${bx + 65} 170Z`, 'r2');
        const wx = w * .72; P(x, `M${wx - 12} 226L${wx - 5} 160H${wx + 5}L${wx + 12} 226Z`, 'm2'); P(x, `M${wx + 2} 226V160H${wx + 5}L${wx + 12} 226Z`, 'm3'); R(x, wx - 4, 204, 8, 14, 3, 'n2');
        nr(); fence(x, w, 238, 'n1', 22);
        f(x, mx('g', 'g1', .3)); x.fillRect(-20, 238, w + 40, 70);
        // hay, sunflowers, the dirt lane
        for (const [hx, s] of [[w * .52, 1], [w * .6, .8]]) { E(x, hx, 252, 20 * s, 4, 'k', .12); B(x, ellP(hx, 240, 17 * s, 13 * s), 'y', { sh: 'y3', k: 3 }); for (let i = -1; i < 2; i++) L(x, `M${hx + i * 8 * s} ${240 - 12 * s}q${4 * s} ${12 * s} 0 ${24 * s}`, 'y3', 1.4, .5); }
        tufts(x, w, 242, 254, w / 16, 9, 'g2');
        lane(x, w, 'n1', 'n'); for (let i = 0; i < w / 24; i++) E(x, hs(i, 13) * w, 264 + hs(i, 14) * 30, 6, 1.6, 'n', .4);
        for (const [sx, s] of [[16, 1.2], [44, .9], [w - 20, 1.1], [w - 50, .86]]) { L(x, `M${sx} 264v${-70 * s}`, 'g2', 4 * s); P(x, `M${sx} ${264 - 30 * s}q${-16 * s} ${-10 * s} ${-18 * s} ${4 * s}q${10 * s} ${4 * s} ${18 * s} ${-4 * s}Z`, 'g'); for (let i = 0; i < 12; i++) E(x, sx + Math.cos(i / 12 * TAU) * 13 * s, 264 - 74 * s + Math.sin(i / 12 * TAU) * 13 * s, 6 * s, 3.4 * s, 'y', 1, i / 12 * TAU); E(x, sx, 264 - 74 * s, 8.4 * s, 8.4 * s, 'n2'); E(x, sx - 2 * s, 264 - 76 * s, 4 * s, 3 * s, 'n', .8); }
      },
      amb: w => [['cloud', { y: 36, v: 5, s: 1.1 }], ['cloud', { y: 66, v: 3, s: .7, x: .5 }], ['mill', { x: w * .72, y: 160, r: 34, z: 1 }], ['gull', { y: 80, v: 12, c: 'k2', s: .6 }], ['fly', { n: 2, c: ['w', 'y'] }]],
    },
    castle: {
      sky: 'castle', sun: 1,
      draw(x, w, hz, nr) {
        peaks(x, w, 178, 60, Math.max(3, w / 150), mx('v1', hz, .6), 2, mx('w', hz, .3)); hills(x, w, 180, 18, 4, mx('g1', hz, .5), 1);
        // the castle on its hill (its flags wave: amb)
        const cx = w * .68; P(x, `M${cx - 110} 214Q${cx} 150 ${cx + 110} 214Z`, mx('g', hz, .25));
        const tw = (tx, ty, tw2, th, roof) => { R(x, tx - tw2 / 2, ty - th, tw2, th, 1, mx('e1', hz, .15)); R(x, tx + tw2 * .1, ty - th, tw2 * .4, th, 1, mx('e', hz, .15)); for (let i = 0; i < 3; i++) R(x, tx - tw2 / 2 + i * tw2 * .37, ty - th - 4, tw2 * .26, 5, 0, mx('e1', hz, .15)); if (roof) { P(x, `M${tx - tw2 * .7} ${ty - th - 3}L${tx} ${ty - th - tw2 * 1.5}L${tx + tw2 * .7} ${ty - th - 3}Z`, roof); P(x, `M${tx} ${ty - th - tw2 * 1.5}L${tx + tw2 * .7} ${ty - th - 3}H${tx + tw2 * .1}Z`, dk(roof)); } R(x, tx - 2.4, ty - th * .7, 4.8, 8, 2.4, 'v3', .7); };
        tw(cx, 184, 60, 30); tw(cx - 34, 184, 18, 52, 'v'); tw(cx + 34, 184, 18, 52, 'v'); tw(cx, 158, 24, 34, 'p2'); R(x, cx - 8, 164, 16, 20, 8, 'n3');
        L(x, `M${cx - 4} 184Q${cx - 30} 210 ${w * .5} 236`, 'm2', 9, .9);
        hills(x, w, 214, 10, 3, mx('g', 'g1', .4), 5); f(x, mx('g', 'g1', .3)); x.fillRect(-20, 228, w + 40, 80);
        // hedges cut round, roses, a fountain
        nr(); for (let i = 0; i < w / 70; i++) { const hx = i * 74 + 30; E(x, hx, 246, 16, 3, 'k', .12); R(x, hx - 2, 234, 4, 12, 1, 'n2'); B(x, ellP(hx, 226, 12, 12), 'g2', { sh: 'g3', k: 2.4 }); for (const [a, b] of [[-5, -3], [4, 2], [2, -7]]) E(x, hx + a, 226 + b, 2, 2, i % 2 ? 'p' : 'r1'); }
        const fx = w * .22; E(x, fx, 250, 34, 6, 'k', .12); B(x, ellP(fx, 244, 30, 8), 'e1', { sh: 'e2', k: 2 }); E(x, fx, 242, 24, 5, 'c'); R(x, fx - 3, 222, 6, 20, 2, 'e1'); B(x, ellP(fx, 222, 12, 4), 'e1', { sh: 'e2', k: 1.4 });
        lane(x, w, 'm2', 'm3'); for (let r = 0; r < 3; r++) for (let i = -1; i < w / 30 + 1; i++) R(x, i * 30 + (r % 2) * 15, 262 + r * 13, 27, 10, 3, r % 2 ? 'm' : 'e1', .5);
        // banners on tall poles at the sides
        for (const [px, c] of [[16, 'v'], [w - 16, 'p2']]) { R(x, px - 2.4, 120, 4.8, 142, 2, 'n2'); E(x, px, 118, 4.4, 4.4, 'y'); }
      },
      amb: w => [['cloud', { y: 40, v: 4, s: 1, c: 'sc-pink' }], ['flag', { x: w * .68 - 34, y: 104, c: 'r', s: .6, z: 1 }], ['flag', { x: w * .68 + 34, y: 104, c: 'r', s: .6, z: 1 }], ['flag', { x: w * .68, y: 88, c: 'y', s: .7, z: 1 }], ['banner', { x: 16, y: 126, c: 'v' }], ['banner', { x: w - 16, y: 126, c: 'p2' }], ['gull', { y: 70, v: 10, c: 'v3', s: .6 }], ['spark', { n: 5 }]],
    },
    sea: {
      sky: 'sea', rays: 1,
      draw(x, w, hz, nr) {
        // far reefs, a sunken arch, corals, the sand
        hills(x, w, 186, 40, 5, mx('c2', hz, .55), 1); hills(x, w, 204, 26, 4, mx('b2', hz, .6), 2);
        const ax = w * .7; B(x, `M${ax - 44} 236V176Q${ax} 132 ${ax + 44} 176V236H${ax + 24}V184Q${ax} 162 ${ax - 24} 184V236Z`, mx('e', 'c', .3), { sh: mx('e3', 'c2', .3), k: 4 }); for (const [a, b] of [[-34, 190], [30, 206], [-6, 158]]) E(x, ax + a, b, 5, 3, 'g1', .5);
        P(x, `M-20 232Q${w * .3} 218 ${w * .6} 232T${w + 20} 228V300H-20Z`, 'sc-sand-2'); P(x, `M-20 240Q${w * .3} 226 ${w * .6} 240T${w + 20} 236V300H-20Z`, 't1');
        nr(); const coral = (cx, cy, s, c) => { for (const a of [-.7, -.25, .2, .65]) { x.save(); x.translate(cx, cy); x.rotate(a); R(x, -4 * s, -38 * s, 8 * s, 40 * s, 4 * s, dk(c)); R(x, -4 * s, -38 * s, 5.4 * s, 40 * s, 2.7 * s, c); E(x, 0, -38 * s, 5.6 * s, 5.6 * s, c); x.restore(); } };
        coral(w * .18, 246, 1, 'p'); coral(w * .3, 250, .7, 'o'); coral(w * .88, 248, .9, 'v1'); coral(w * .52, 244, .6, 'r1');
        for (let i = 0; i < w / 40; i++) { const sx = hs(i, 6) * w, sy = 244 + hs(i, 7) * 10; E(x, sx, sy, 4, 3, i % 3 ? 'p1' : 'w'); if (i % 3 == 0) P(x, `M${sx + 12} ${sy}l3 -7l3 7l-7 -4.4h8Z`, 'o1'); }
        // a chest
        const tx = w * .4; E(x, tx, 252, 22, 4, 'k', .14); R(x, tx - 16, 234, 32, 18, 3, 'n2'); R(x, tx - 16, 234, 25, 18, 3, 'n'); P(x, `M${tx - 17} 236Q${tx} 216 ${tx + 17} 236Z`, 'n2'); R(x, tx - 3, 232, 6, 8, 1, 'y'); E(x, tx - 6, 232, 9, 2.6, 'y1', .9);
        lane(x, w, mx('t1', 'sc-sand', .5), 'sc-sand-2'); for (let i = 0; i < w / 20; i++) E(x, hs(i, 13) * w, 264 + hs(i, 14) * 30, 8, 1.6, 'sc-sand-2', .6);
        // rocks at the sides (the weed on them sways: amb)
        for (const px of [10, w - 8]) B(x, `M${px - 34} 264Q${px - 30} 226 ${px} 222Q${px + 32} 228 ${px + 34} 264Z`, mx('e2', 'c2', .3), { sh: mx('e3', 'b3', .3), k: 4 });
      },
      amb: w => [['weed', { x: 12, y: 226, c: 'g' }], ['weed', { x: 28, y: 240, c: 'g2', s: .8 }], ['weed', { x: w - 14, y: 228, c: 'g2' }], ['weed', { x: w - 32, y: 244, c: 'g', s: .7 }], ['bubble', { n: 9 }], ['shoal', { y: 96, v: 14 }], ['shoal', { y: 150, v: -9, c: 'o', s: .8 }]],
    },
  };
  SNART.PL = PL;

  // ---- a place for a scene of W x H pixels (s: the canvas' pixels per CSS pixel) ----
  const sunAt = (t, w) => [w * (.16 + .68 * t), 44 + 70 * Math.pow(Math.abs(t - .45) * 1.8, 2)];
  function paintSky(x, P1, w, t) {
    const S3 = SKY[P1.sky] || SKY.day, top = sky3(S3, t, 0), bot = sky3(S3, t, 1);
    x.fillStyle = lg(x, 0, 0, 0, 215, [0, css(top), 1, css(bot)]); x.fillRect(0, 0, w, 300);
    if (P1.sun) { const [sx, sy] = sunAt(t, w), c = mx('y1', 'o1', Math.max(0, t - .6) * 2); x.fillStyle = rg(x, sx, sy, 6, 74, [0, css('w', .55), 1, css('w', 0)]); x.fillRect(sx - 80, sy - 80, 160, 160); E(x, sx, sy, 19, 19, c); E(x, sx - 3, sy - 3, 13, 13, 'w', .35); }
    if (P1.sky == 'fair') { const [sx] = sunAt(t, w); x.fillStyle = rg(x, sx, 200, 10, 190, [0, css('y1', .6 * t), 1, css('y1', 0)]); x.fillRect(0, 0, w, 300); }
    if (P1.stars) for (let i = 0; i < w / 5; i++) E(x, hs(i, 1) * w, hs(i, 2) * 170, .7 + hs(i, 3) * 1.1, .7 + hs(i, 3) * 1.1, i % 5 ? 'w' : 'y1', .4 + hs(i, 4) * .6);
    if (P1.rays) { x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const rx = w * (.1 + i * .17) + t * 40; x.fillStyle = lg(x, 0, 0, 0, 240, [0, css('w', .2), 1, css('w', 0)]); x.beginPath(); x.moveTo(rx, -4); x.lineTo(rx + 26, -4); x.lineTo(rx - 40 + i * 9, 250); x.lineTo(rx - 90 + i * 9, 250); x.fill(); } x.restore(); }
    return bot;
  }
  const BACK = new Map();
  SNART.backdrop = (id, W, H, s = 1) => {
    const key = id + '|' + W + '|' + H + '|' + s;
    if (BACK.has(key)) return BACK.get(key);
    const P1 = PL[id] || PL.park, u = H / 300, w = W / u, S3 = SKY[P1.sky] || SKY.day;
    // the land once, with the noon haze; the hour's light is laid over it by paint()
    const land = can(W * s, H * s), lx = land.getContext('2d');
    lx.scale(u * s, u * s);
    // the far and the middle ground are drawn bigger about the ground's edge (ZY), so the place's own things read at a glance; a
    // place calls nr() where its near ground begins
    lx.save(); lx.translate(w / 2, ZY); lx.scale(ZK, ZK); lx.translate(-w / 2, -ZY);
    let near = false;
    P1.draw(lx, w, hazeOf(S3, .5), () => { if (!near) { near = true; lx.restore(); } });
    if (!near) lx.restore();
    const o = {
      id, W, H, u, w, gy: GY * u, P: P1, t: -1,
      // the whole backdrop for the hour t into ctx (the size of the land canvas)
      paint(ctx, t) {
        o.t = t;
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.save(); ctx.scale(u * s, u * s); paintSky(ctx, P1, w, t); ctx.restore();
        ctx.drawImage(land, 0, 0);
        // the light of the hour: cool and soft in the morning, warm and low late in the day (laid on the whole picture, once)
        const warm = P1.sky == 'moon' || P1.sky == 'sea' ? 0 : Math.max(0, t - .55) / .45, cool = P1.sky == 'moon' ? 0 : Math.max(0, .3 - t) / .3;
        if (warm > 0) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = css(mx('o', 'p2', .3), .5 * warm); ctx.fillRect(0, 0, land.width, land.height); ctx.globalCompositeOperation = 'source-over'; }
        if (cool > 0) { ctx.fillStyle = css('sc-sky-1', .16 * cool); ctx.fillRect(0, 0, land.width, land.height); }
        if (P1.sky == 'sea') { ctx.fillStyle = css('b3', .1 + .14 * t); ctx.fillRect(0, 0, land.width, land.height); }
        ctx.restore();
      },
      amb: (P1.amb ? P1.amb(w) : []).map(([k, q]) => [k, q.z ? Object.assign({}, q, { x: q.x == null ? q.x : w / 2 + (q.x - w / 2) * ZK, y: ZY + (q.y - ZY) * ZK, s: (q.s || 1) * ZK, r: q.r && q.r * ZK }) : q]),
    };
    if (BACK.size > 6) BACK.clear();
    BACK.set(key, o);
    return o;
  };
  // the sprites of what moves, in units at s pixels a unit (made when a scene first asks)
  SNART.ambSprite = (kind, o, s) => {
    const mk = (w, h, ox, oy, draw) => { const c = can(w * s, h * s), x = c.getContext('2d'); x.scale(s, s); x.translate(ox, oy); draw(x); return { c, w, h, ox, oy }; };
    if (kind == 'cloud') return mk(90, 44, 40, 20, x => cloud(x, 0, 0, 1, o.c || 'w', o.a || .92));
    if (kind == 'kite') return mk(40, 60, 20, 20, x => { P(x, 'M0 -18L12 0L0 22L-12 0Z', 'r'); P(x, 'M0 -18L12 0H0Z', 'r1'); P(x, 'M0 22L-12 0H0Z', 'r2'); L(x, 'M0 22q-6 6 0 12q6 4 0 8', 'k2', 1); });
    if (kind == 'fly') return o.c.map(c => mk(14, 12, 7, 6, x => { E(x, -3, 0, 3.6, 4.6, c, 1, -.4); E(x, 3, 0, 3.6, 4.6, c, 1, .4); R(x, -.7, -3, 1.4, 6, .7, 'k2'); }));
    if (kind == 'boat') return mk(50, 46, 25, 40, x => { P(x, 'M-20 -6H20L14 2H-14Z', 'r2'); P(x, 'M-20 -6H20L18 -3H-18Z', 'r'); R(x, -1, -38, 2, 32, 1, 'n2'); P(x, 'M1 -38L18 -10H1Z', 'w'); P(x, 'M-1 -34L-14 -10H-1Z', 'w2'); });
    if (kind == 'gull') return [0, 1].map(k => mk(26, 14, 13, 8, x => L(x, k ? 'M-11 2Q-5 -2 0 2Q5 -2 11 2' : 'M-10 -4Q-4 -5 0 2Q4 -5 10 -4', o.c || 'w', 2.4)));
    if (kind == 'palm') return mk(130, 130, 65, 65, x => palmTop(x, o.s || 1));
    if (kind == 'wave') return mk(120, 8, 0, 4, x => { for (let i = 0; i < 4; i++) L(x, `M${i * 30} 0q7.5 -5 15 0t15 0`, 'w', 2, .8); });
    if (kind == 'snow' || kind == 'dust' || kind == 'bubble' || kind == 'spark' || kind == 'stars') return mk(12, 12, 6, 6, x => { if (kind == 'bubble') { x.strokeStyle = css('w', .8); x.lineWidth = 1.2; x.beginPath(); x.arc(0, 0, 4.4, 0, TAU); x.stroke(); E(x, -1.4, -1.6, 1.2, 1.2, 'w', .9); } else if (kind == 'spark' || kind == 'stars') P(x, 'M0 -5.4L1.3 -1.3L5.4 0L1.3 1.3L0 5.4L-1.3 1.3L-5.4 0L-1.3 -1.3Z', kind == 'spark' ? 'y1' : 'w'); else E(x, 0, 0, 3, 3, kind == 'dust' ? 'e1' : 'w', .9); });
    if (kind == 'smoke') return mk(24, 24, 12, 12, x => { E(x, 0, 0, 9, 8, 'w', .6); E(x, -2, -2, 6, 5, 'w', .5); });
    if (kind == 'wheel') return mk(o.r * 2 + 24, o.r * 2 + 24, o.r + 12, o.r + 12, x => { const r = o.r; x.strokeStyle = css('e3'); x.lineWidth = 3; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); x.lineWidth = 1.6; x.beginPath(); x.arc(0, 0, r * .72, 0, TAU); x.stroke(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; L(x, `M0 0L${Math.cos(a) * r} ${Math.sin(a) * r}`, 'e3', 1.8); E(x, Math.cos(a) * r, Math.sin(a) * r, 3, 3, i % 2 ? 'y1' : 'w'); } E(x, 0, 0, 7, 7, 'r'); E(x, -1, -1, 4, 4, 'r1'); });
    if (kind == 'cab') return ['r', 'b', 'y', 'g', 'v', 'o', 'p', 'c'].map(c => mk(20, 22, 10, 2, x => { L(x, 'M0 -1V5', 'e3', 1.4); R(x, -8, 5, 16, 13, 4, dk(c)); R(x, -8, 5, 13, 13, 4, c); R(x, -5, 8, 10, 4, 1.4, 'w', .7); }));
    if (kind == 'balloon') return ['r', 'y', 'b', 'p'].map(c => mk(22, 46, 11, 14, x => { L(x, 'M0 12q-3 8 0 16q3 6 0 14', 'k2', .9, .6); B(x, ellP(0, 0, 9.4, 12), c, { k: 2 }); P(x, 'M-2.4 11.4h4.8l-2.4 3.4Z', dk(c)); E(x, -3, -4, 2.4, 3.6, 'w', .5, -.5); }));
    if (kind == 'bulbs') return ['y1', 'p1', 'c1', 'w'].map(c => mk(10, 10, 5, 5, x => { E(x, 0, 0, 4.6, 4.6, c, .35); E(x, 0, 0, 2.6, 2.6, c); }));
    if (kind == 'flag') return [0, 1, 2].map(k => mk(34, 22, 2, 11, x => { const a = [-2, 0, 2][k]; P(x, `M0 -7Q8 ${-9 + a} 15 ${-7 - a}T29 ${-6 + a}V${6 + a}Q22 ${8 - a} 15 ${6 - a}T0 7Z`, o.c || 'r'); P(x, `M15 ${-7 - a}Q22 ${-9 + a} 29 ${-6 + a}V${6 + a}Q22 ${8 - a} 15 ${6 - a}Z`, 'k', .1); }));
    if (kind == 'banner') return mk(40, 80, 20, 2, x => { R(x, -14, 0, 28, 4, 2, 'n2'); P(x, 'M-12 4H12V62L0 50L-12 62Z', o.c || 'v'); P(x, 'M2 4H12V62L2 52Z', 'k', .12); E(x, 0, 24, 6, 6, 'y'); });
    if (kind == 'earth') return mk(60, 60, 30, 30, x => { B(x, ellP(0, 0, 24, 24), 'b', { sh: 'b3', k: 5 }); x.save(); x.clip(ellP(0, 0, 24, 24)); E(x, -8, -6, 11, 8, 'g', .9, .4); E(x, 9, 8, 9, 6, 'g', .9, -.5); E(x, 4, -14, 7, 3, 'w', .7); E(x, -10, 12, 8, 2.6, 'w', .6); x.restore(); });
    if (kind == 'comet') return mk(60, 30, 50, 15, x => { x.fillStyle = lg(x, -46, 0, 0, 0, [0, css('w', 0), 1, css('y1', .8)]); x.beginPath(); x.moveTo(-46, 0); x.lineTo(0, -4); x.lineTo(0, 4); x.fill(); P(x, 'M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z', 'w'); });
    if (kind == 'mill') return mk(o.r * 2 + 8, o.r * 2 + 8, o.r + 4, o.r + 4, x => { for (let i = 0; i < 4; i++) { x.save(); x.rotate(i * TAU / 4); R(x, -1.6, -o.r, 3.2, o.r, 1, 'n2'); R(x, 1.6, -o.r, 10, o.r * .68, 1, 'w'); for (let k = 1; k < 4; k++) L(x, `M1.6 ${-o.r + k * o.r * .17}h10`, 'e', 1, .8); x.restore(); } E(x, 0, 0, 4.4, 4.4, 'n3'); });
    if (kind == 'weed') return mk(30, 70, 15, 68, x => { for (const [a, h, c] of [[-6, 50, dk(o.c || 'g')], [0, 64, o.c || 'g'], [6, 44, lt(o.c || 'g')]]) L(x, `M${a} 0Q${a - 7} ${-h * .3} ${a} ${-h * .55}T${a} ${-h}`, c, 5); });
    if (kind == 'shoal') return mk(70, 34, 35, 17, x => { for (const [a, b] of [[-18, -6], [0, 2], [16, -8], [-6, 10], [20, 8]]) { P(x, `M${a - 9} ${b - 4}l-6 4l6 4Z`, dk(o.c || 'y')); E(x, a, b, 9, 5, o.c || 'y'); E(x, a + 5, b - 1, 1.1, 1.1, 'k'); } });
    return null;
  };
  // a place's picture on a small canvas: the hour t (default noon), cut to the canvas from the middle
  SNART.thumb = (c, id, t = .5, o = {}) => {
    const x = c.getContext && c.getContext('2d');
    if (!x) return;
    const H = c.height, W = Math.max(c.width, Math.round(H * (o.wide || 1.5))), b = SNART.backdrop(id, W, H, 1), t0 = can(W, H);
    b.paint(t0.getContext('2d'), t);
    x.drawImage(t0, Math.round((c.width - W) * (o.ax == null ? .5 : o.ax)), 0);
  };
})();
