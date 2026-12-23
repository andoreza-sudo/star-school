/* Whistlestop hillart v235. BUILT by tools/build.py from 61b-hill-gauges.css, 62c-hill-art.js, 62d-hill-play.js, 62e-hill-long.js: never edit by hand.
   index.html v235 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v235.js. */
(function(){var s=document.createElement('style');s.id='css-hillart';s.textContent="/* HERO-HILL-GAUGES (owner decision 2026-12-02: \"2 gauges one for gas and one for health\"): the truck gauge beside the fuel gauge\n   (the same pill: the truck's picture and 5 segments that go green, yellow, red and pulse when low, like the fuel's), its flash and\n   shake when a knock lands, the picture of the knock's cause over the truck (with its words only behind HC_W2), and the fail\n   cards' empty gauge. In the hillart part (tools/build.py), loaded with the Game Room. Calm mode and reduced motion: 20-base.css\n   ends every animation at once; the pop-up then just shows and goes (a timer, 62d-hill-play.js) */\n.hc-hp{display:flex;align-items:center;gap:var(--s-1);flex:none;padding:var(--s-1) var(--s-2) var(--s-1) var(--s-1);border-radius:var(--r-pill);\n  background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.hc-hpi{display:block;width:36px;height:36px;flex:none}\n.hc-segs{display:flex;gap:3px}\n.hc-segs i{display:block;width:14px;height:20px;border-radius:6px;background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line);overflow:hidden}\n.hc-segs b{display:block;height:100%;transform-origin:left;background:var(--ill-green);transition:transform var(--t) ease-out}\n.hc-hp.mid .hc-segs b{background:var(--ill-yellow)}\n.hc-hp.low .hc-segs b{background:var(--ill-red)}.hc-hp.low{animation:hc-low 1s infinite}\n.hc-hp.hit{animation:hc-hit .6s ease-out}.hc-hp.hit .hc-segs i{box-shadow:inset 0 0 0 2px var(--ill-red)}\n@keyframes hc-hit{0%,100%{transform:none}12%{transform:translateX(-6px) scale(1.12)}28%{transform:translateX(6px) scale(1.08)}44%{transform:translateX(-4px)}62%{transform:translateX(3px)}}\n/* narrow screens: the fuel and the distance on the first row as before; the truck gauge starts the second, before the hidden stars\n   and the clock */\n@media (max-width:640px){.hc-g3 .hc-fuel{flex:0 1 40%}.hc-g3 .hc-prog{flex:1 1 55%;max-width:none}.hc-g3 .hc-hp{order:3}.hc-g3 .hc-goal3{order:4;flex-basis:auto}}\n@media (max-width:480px){.hc-hp{padding:var(--s-1)}.hc-hpi{width:30px;height:30px}.hc-segs{gap:2px}.hc-segs i{width:11px}}\n/* the cause of a knock, over the truck (its place set when the knock lands) */\n.hc-ouch{position:absolute;z-index:3;left:38%;top:48%;display:flex;flex-direction:column;align-items:center;gap:var(--s-1);pointer-events:none;\n  opacity:0;transform:translate(-50%,-100%)}\n.hc-ouch.on{opacity:1;animation:hc-ouch 1.2s ease-out}\n.hc-oui{display:block;width:72px;height:72px;border-radius:50%;box-shadow:0 0 0 3px var(--ill-ink),0 5px 0 3px var(--ledge-soft)}\n.hc-ouch b{background:var(--surface);color:var(--ink);padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);font-size:var(--fs-3);font-weight:700;\n  max-width:60vw;text-align:center;box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n@keyframes hc-ouch{0%{opacity:0;transform:translate(-50%,calc(-100% + 30px)) scale(.4)}14%{opacity:1;transform:translate(-50%,-100%) scale(1.15)}\n  28%{transform:translate(-50%,-100%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,calc(-100% - 26px))}}\n@media (max-width:480px){.hc-oui{width:60px;height:60px}.hc-ouch b{font-size:var(--fs-2)}}\n/* the fail cards: the gauge that ran out, empty */\n.hc-why{display:flex;align-items:center;justify-content:center;gap:var(--s-2);margin:0 auto var(--s-3)}\n.hc-whyi{display:block;width:60px;height:60px}\n.hc-why .hc-segs{gap:4px}.hc-why .hc-segs i{width:22px;height:28px;box-shadow:inset 0 0 0 2px var(--ill-red)}\n.hc-why .ic{color:var(--ill-red-2)}.hc-why .hc-gauge{flex:none;width:150px;height:26px;box-shadow:inset 0 0 0 2px var(--ill-red)}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- HART: the art of 4x4 Hill Climb (HERO-HILL) ----------
   Its own Game Room part (hillart.<VER>.js, tools/build.py PARTS; GAME_PARTS loads it with the games). Only pictures: the drive
   (62-hill.js), its WebGL look (62b-hill-gl.js), the menu and the garage ask HART for canvases and stamp them. Everything is drawn
   by this code (no image files), once per drive and screen size, never per frame; colours are the --ill-* and --sc-* tokens (hcC)
   and mixes of them; nothing here moves by itself, so calm mode needs no rule of its own (the callers stop their motion).
     HART.scene(wi, wx)            a world in a weather: sky stops, haze, tint, sun or moon, four ranges, clouds (colours as [r, g, b])
     HART.back(R, H)               the drive's backdrop strips (R.lay): [sky + the two far ranges, the hills, the near hills]; each
                                   is one period long plus a screen (HART.strip gives its place), so a frame copies it once
     HART.strip(R, H, q, camX)     where strip q is drawn for the camera (its left edge; q.top moves a little with the height)
     HART.clouds(R)                five clouds in one canvas (R.cl: {c, at: [[x, y, w, h] ...]})
     HART.fore(R, H, camX)         the foreground strip (plants and stones nearer than the road)
     HART.tex(wi)                  the earth's texture of a world (128 x 128, repeats)
     HART.chunk(R, H, k)           a piece of the road, drawn once: earth with its layers, the road's top and lip, water, bridges,
                                   rocks, soft patches, roadside things
     HART.props(wi, A)             the roadside things of a world as one canvas of 8 cells (the WebGL look's texture)
     HART.prop(x, kind, px, py, s, i, T)   one roadside thing standing at (px, py), s pixels a unit, i its seed
     HART.veh(x, type, paint, dec) a vehicle's body in body units (origin = body centre); HART.wheel(x, r, paint, rim)
     HART.bit(R, kind, col)        a shaped, lit bit (clod, puff, drop, spark, flake, blade, ring, dot, glow), made once
     HART.nut / can / star / flag / gate / sign / dial   the pick-ups and road signs as sprites
     HART.thumb(c, wi, o)          a world's picture on a small canvas (the menu); HART.shop(c, o) the garage's scene */
const HART = (() => {
  const TAU = Math.PI * 2;
  const hs = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  // ---- colours: a role ('g2'), a token colour ('#rrggbb') or [r, g, b]; mixes are made here, strings only at the end ----
  const CC = {};
  const tri = c => {
    if (typeof c != 'string') return c;
    if (CC[c]) return CC[c];
    const h = c[0] == '#' ? c : hcC(c), ok = /^#[0-9a-f]{6}$/i.test(h), n = ok ? parseInt(h.slice(1), 16) : 8421504, v = [n >> 16, n >> 8 & 255, n & 255];
    if (ok) CC[c] = v;
    return v;
  };
  const mx = (a, b, t) => { a = tri(a); b = tri(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const css = (c, al) => { c = tri(c); const r = Math.round(c[0]), g = Math.round(c[1]), b = Math.round(c[2]); return al == null ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${al})`; };
  const can = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const ell = (x, cx, cy, rx, ry, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); x.fill(); };
  const poly = (x, p) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill(); };
  const rrect = (x, a, b, w, h, r) => { r = Math.min(r, w / 2, h / 2); x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); };
  const lg = (x, x0, y0, x1, y1, st) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  const rg = (x, cx, cy, r0, r1, st) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };

  /* ---- the worlds: sky (top to horizon), haze (the horizon's air), sun [x, y, r, core, glow], four ranges far to near
     {k kind of ridge, c colour, y base (share of the screen), a height (units), h haze 0-1, cap snow, pr roadside things
     [kind, spacing, chance, size, sink]}, cl clouds [colour, alpha], gr the road: {k surface, lip, bl blades, fl flecks} ---- */
  const W_ART = {
    meadow: { sky: [0, ['b', 'b1', .25], .5, 'b1', .82, 'sc-sky', 1, 'sc-sky-1'], hz: ['sc-sky-1', 'b1', .25], sun: [.83, .17, 30, 'y1', 'y'], cl: ['w', .95],
      L: [{ k: 'peaks', c: ['b2', 'v2', .3], y: .44, a: 118, h: .58, cap: .6 }, { k: 'hills', c: ['g3', 'b2', .4], y: .5, a: 80, h: .42, pr: [['wood', 30, .8, .2, 14]] },
        { k: 'hills', c: ['g2', 'g3', .3], y: .56, a: 74, h: .2, pr: [['tree', 70, .6, .42, 2], ['barn', 900, 1, .5, 3], ['mill', 1300, 1, .55, 3]] },
        { k: 'hills', c: ['g', 'g1', .35], y: .64, a: 60, h: .04, pr: [['tree', 190, .62, .95, 4], ['bush', 120, .5, .8, 3], ['fence', 430, .7, .8, 2], ['bale', 520, .6, .8, 2], ['flower', 60, .5, .8, 2]] }],
      gr: { k: 'grass', bl: ['g1', 'g'], fl: ['w', 'y', 'p'] } },
    desert: { sky: [0, ['b', 'c', .5], .45, ['c1', 'b1', .4], .8, ['sc-sun', 'o1', .25], 1, 'y1'], hz: ['y1', 'o1', .3], sun: [.8, .18, 34, 'y1', 'y'], cl: ['m1', .8],
      L: [{ k: 'mesa', c: ['o2', 'p2', .45], y: .46, a: 112, h: .55 }, { k: 'mesa', c: ['o2', 'r2', .2], y: .51, a: 92, h: .34, band: 1 },
        { k: 'mesa', c: ['o', 'n1', .45], y: .57, a: 70, h: .14, band: 1, pr: [['hoodoo', 420, .7, .7, 3], ['cactus', 150, .5, .4, 2]] },
        { k: 'dunes', c: ['y', 't', .45], y: .64, a: 56, h: .03, pr: [['cactus', 260, .6, .9, 3], ['pear', 310, .5, .8, 2], ['dbush', 170, .5, .8, 2], ['rock', 230, .5, .7, 3]] }],
      gr: { k: 'sand', fl: ['t3', 'n1', 'm'] } },
    jungle: { sky: [0, ['c2', 'g2', .25], .5, ['c1', 'g1', .4], 1, ['sc-mint', 'y1', .3]], hz: ['sc-mint', 'y1', .2], sun: [.2, .15, 34, 'm1', 'y1'], cl: ['m1', .75],
      L: [{ k: 'karst', c: ['c3', 'g3', .45], y: .47, a: 140, h: .62, fall: 1 }, { k: 'karst', c: ['g3', 'c3', .25], y: .52, a: 104, h: .42, mist: .5, fall: 1 },
        { k: 'canopy', c: ['g3', 'k', .18], y: .57, a: 80, h: .2, mist: .3, pr: [['jtree', 130, .7, .55, 4], ['palm', 170, .5, .45, 3]] },
        { k: 'canopy', c: ['g2', 'g3', .35], y: .64, a: 56, h: .03, pr: [['palm', 250, .6, .95, 5], ['banana', 210, .55, .85, 3], ['fern', 90, .6, .8, 2], ['jflower', 140, .4, .8, 2], ['jtree', 520, .7, 1.1, 5]] }],
      gr: { k: 'grass', bl: ['g', 'g1'], fl: ['r', 'o', 'p'] } },
    snow: { sky: [0, ['b', 'b2', .25], .5, 'b1', 1, 'sc-sky-1'], hz: ['sc-sky-1', 'sc-blue', .5], sun: [.8, .16, 28, 'w', 'y1'], cl: ['w', .9],
      L: [{ k: 'peaks', c: ['b2', 'e2', .35], y: .46, a: 150, h: .5, cap: .42 }, { k: 'peaks', c: ['b3', 'e3', .45], y: .52, a: 110, h: .3, cap: .5 },
        { k: 'hills', c: ['w2', 'b1', .3], y: .57, a: 70, h: .12, pr: [['pine', 44, .8, .42, 2], ['cabin', 1100, 1, .5, 3]] },
        { k: 'hills', c: ['w', 'sc-blue', .2], y: .64, a: 56, h: .02, pr: [['pine', 170, .65, 1, 4], ['snowman', 900, .9, .8, 2], ['sbush', 140, .5, .8, 2], ['icerock', 260, .5, .8, 3]] }],
      gr: { k: 'snow', fl: ['w', 'b1', 'c1'] } },
    volcano: { sky: [0, ['k', 'r3', .4], .45, ['r3', 'r2', .5], .8, ['r', 'o', .6], 1, 'o1'], hz: ['o', 'r2', .35], sun: [.2, .3, 26, 'y1', 'o'], cl: ['e3', .55], embers: 1,
      L: [{ k: 'cone', c: ['k2', 'r3', .5], y: .47, a: 150, h: .42, lava: 1 }, { k: 'spires', c: ['k2', 'r3', .25], y: .52, a: 120, h: .26 },
        { k: 'spires', c: ['k', 'n3', .35], y: .57, a: 80, h: .1, glow: 1, pr: [['basalt', 210, .6, .6, 3], ['vent', 520, .8, .6, 2]] },
        { k: 'hills', c: ['k2', 'e3', .3], y: .64, a: 50, h: .02, glow: 1, pr: [['dtree', 210, .6, .95, 3], ['lavarock', 180, .6, .8, 3], ['basalt', 330, .6, .9, 3]] }],
      gr: { k: 'rock', fl: ['o', 'y', 'k'] } },
    moon: { sky: [0, 'k', .6, ['k', 'sc-night', .5], 1, ['sc-night', 'v3', .5]], hz: ['sc-night', 'v3', .6], sun: [.8, .2, 40, 'b', 'b1'], space: 1, cl: null,
      L: [{ k: 'crater', c: ['e3', 'sc-night', .55], y: .48, a: 120, h: .3 }, { k: 'crater', c: ['e3', 'v3', .25], y: .53, a: 90, h: .16 },
        { k: 'hills', c: ['e2', 'e3', .4], y: .58, a: 60, h: .06, pit: 1, pr: [['dome', 620, .9, .6, 3], ['dish', 480, .7, .55, 2]] },
        { k: 'hills', c: ['e', 'e2', .4], y: .64, a: 44, h: 0, pit: 1, pr: [['boulder', 170, .6, .8, 3], ['panel', 420, .6, .85, 2], ['lander', 900, .9, .9, 2], ['dish', 660, .6, .9, 2]] }],
      gr: { k: 'moon', fl: ['e3', 'w', 'e2'] } },
    city: { sky: [0, ['v2', 'b2', .4], .4, ['v', 'p', .5], .75, ['p', 'o1', .5], 1, 'y1'], hz: ['p1', 'o1', .4], sun: [.78, .36, 44, 'y1', 'o1'], cl: ['p1', .8],
      L: [{ k: 'skyline', c: ['v2', 'p2', .35], y: .47, a: 150, h: .5, lit: .25 }, { k: 'skyline', c: ['v3', 'v2', .3], y: .52, a: 112, h: .3, lit: .4 },
        { k: 'skyline', c: ['v3', 'k', .45], y: .58, a: 84, h: .12, lit: .55, pr: [['crane', 700, .9, .8, 2], ['wtower', 520, .7, .6, 2]] },
        { k: 'hills', c: ['e3', 'v3', .4], y: .64, a: 40, h: .02, pr: [['tyres', 190, .6, .8, 2], ['cars', 330, .7, .9, 2], ['lamp', 280, .7, 1, 2], ['cont', 560, .7, .9, 2], ['tcone', 150, .4, .7, 1]] }],
      gr: { k: 'road', fl: ['e3', 'y', 'w'] } } };
  // the weather: a sky of its own, the air's colour, a tint over everything [colour, share], the sun (0: none; else its height and colours)
  const WX = {
    dusk: { sky: [0, ['v2', 'b3', .3], .45, ['p2', 'v', .3], .8, 'o1', 1, 'y1'], hz: ['o1', 'p', .4], tint: ['v3', .28], sun: [.74, .4, 46, 'y1', 'o'], cl: ['p1', .85] },
    night: { sky: [0, ['k', 'sc-night', .3], .7, 'sc-night', 1, ['sc-night', 'v2', .45]], hz: ['sc-night', 'v2', .35], tint: ['sc-night', .55], moon: 1, cl: ['sc-night-1', .3], dark: 1 },
    rain: { sky: [0, ['e3', 'b3', .3], 1, ['e1', 'b1', .3]], hz: ['e1', 'b1', .2], tint: ['e3', .3], sun: 0, cl: ['e2', .9] },
    snow: { sky: [0, ['e', 'b1', .4], 1, 'w2'], hz: 'w2', tint: ['w3', .2], sun: 0, cl: ['w2', .9] },
    ash: { sky: [0, ['k2', 'r3', .35], .6, ['e3', 'r2', .3], 1, ['e2', 'o', .3]], hz: ['e2', 'o', .25], tint: ['k2', .22], sun: 0, cl: ['e3', .7] },
    dust: { sky: [0, ['t2', 'c1', .3], 1, 'y1'], hz: ['t1', 'y1', .5], tint: ['t2', .22], cl: ['t1', .6] } };
  const SC = {};
  const col = c => Array.isArray(c) && typeof c[2] == 'number' && c.length == 3 && typeof c[0] != 'number' ? mx(col(c[0]), col(c[1]), c[2]) : tri(c);
  function scene(wi, wx) {
    const k = wi + '/' + (wx || 'day');
    if (SC[k]) return SC[k];
    const Wd = HCW[wi], a = W_ART[Wd.id] || W_ART.meadow, m = WX[wx] || {}, tint = m.tint ? [col(m.tint[0]), m.tint[1]] : null;
    const tone = c => { c = col(c); return tint ? mx(c, tint[0], tint[1]) : c; };
    const sk = (a.space ? a.sky : m.sky || a.sky), sky = [];
    for (let i = 0; i < sk.length; i += 2) sky.push(sk[i], col(sk[i + 1]));
    const hz = col(a.space ? a.hz : m.hz || a.hz), sun = a.space ? a.sun : m.sun === 0 || m.moon ? null : m.sun || a.sun, cl = a.space ? null : m.cl || a.cl;
    const A = { id: Wd.id, wi, wx: wx || 'day', sky, hz, tint, tone, sun, moon: !!m.moon && !a.space, space: !!a.space, dark: !!(m.dark || a.space), embers: a.embers, cl: cl && [col(cl[0]), cl[1]],
      L: a.L.map(l => Object.assign({}, l, { c: tone(l.c) })), gr: a.gr, left: sun ? sun[0] < .5 : false, lightc: mx(hz, sun ? col(sun[3]) : 'w', .5) };
    if (hcC('k')) SC[k] = A;
    return A;
  }

  /* ---- ridges: f(t) in 0..1, t in units along the range, the same again after Pu units (so a strip can repeat) ---- */
  function ridge(k, sd, Pu) {
    const n = l => Math.max(1, Math.round(Pu / l)), w = TAU / Pu, ph = i => hs(sd, i) * TAU;
    const n1 = n(640), n2 = n(250), n3 = n(110), p1 = ph(1), p2 = ph(2), p3 = ph(3);
    const sm = t => .5 + .3 * Math.sin(t * w * n1 + p1) + .14 * Math.sin(t * w * n2 + p2) + .06 * Math.sin(t * w * n3 + p3);
    const rd = (l, i) => { const m = n(l) * w / 2, p = ph(i); return t => 1 - Math.abs(Math.sin(t * m + p)); };
    const near = (t, c) => { let d = (t - c) % Pu; if (d > Pu / 2) d -= Pu; if (d < -Pu / 2) d += Pu; return d; };
    if (k == 'peaks') { const a = rd(430, 4), b = rd(170, 5), c = rd(64, 6); return t => .6 * Math.pow(a(t), 1.3) + .3 * Math.pow(b(t), 1.15) + .1 * c(t); }
    if (k == 'spires') { const a = rd(300, 4), b = rd(120, 5), c = rd(46, 6); return t => .45 * Math.pow(a(t), 2.2) + .4 * Math.pow(b(t), 1.7) + .15 * c(t); }
    if (k == 'dunes') { const a = rd(560, 4), b = rd(240, 5); return t => .55 * Math.pow(a(t), .75) + .3 * Math.pow(b(t), .85) + .15 * sm(t); }
    if (k == 'canopy') { const m = n(52) * w / 2, m2 = n(31) * w / 2; return t => .68 * sm(t) + .2 * Math.abs(Math.sin(t * m + p2)) + .12 * Math.abs(Math.sin(t * m2 + p3)); }
    if (k == 'crater') { const a = rd(330, 4), b = rd(140, 5); return t => .5 * sm(t) + .32 * Math.pow(a(t), 3) + .18 * Math.pow(b(t), 2.4); }
    if (k == 'mesa' || k == 'karst') {
      const nb = n(k == 'mesa' ? 400 : 250), B = [];
      for (let j = 0; j < nb; j++) B.push([(j + .2 + .6 * hs(sd + j, 5)) * Pu / nb, (k == 'mesa' ? .24 + .26 * hs(sd + j, 6) : .34 + .3 * hs(sd + j, 6)) * Pu / nb, .45 + .55 * hs(sd + j, 7)]);
      const prof = k == 'mesa' ? u => u <= .6 ? 1 : u < .66 ? 1 - (u - .6) / .06 * .26 : u < .86 ? .74 - (u - .66) * .3 : u < .93 ? .68 - (u - .86) / .07 * .36 : u < 1.5 ? .32 * (1 - (u - .93) / .57) : 0
        : u => u < 1 ? Math.pow(Math.cos(u * Math.PI / 2), .55) : 0;
      return t => { let v = (k == 'mesa' ? .14 : .2) * sm(t); for (const b of B) { const p = prof(Math.abs(near(t, b[0])) / b[1]) * b[2]; if (p > v) v = p; } return v + (k == 'mesa' ? .012 * Math.sin(t * .31) : .02 * Math.abs(Math.sin(t * .13))); };
    }
    if (k == 'cone') {
      const a = rd(300, 4), b = rd(96, 5), c0 = Pu * (.3 + .4 * hs(sd, 8)), c1 = c0 + Pu * .46;
      const cone = (t, c, hw, h) => { const u = Math.abs(near(t, c)) / hw; return u >= 1 ? 0 : h * Math.min(Math.pow(1 - u, 1.45), .78 + u * 1.6); };
      return t => Math.max(.12 + .14 * Math.pow(a(t), 1.6) + .08 * b(t), cone(t, c0, Pu * .3, 1), cone(t, c1, Pu * .16, .52));
    }
    if (k == 'skyline') return t => .06;
    return sm;
  }
  // a range painted across the whole canvas x (its top row is screen row `top`): the silhouette with a lit rim, haze at its foot,
  // what its kind adds (snow, strata, lava, windows ...) and the things standing on it. P: the strip's period in pixels
  function range(x, A, L, Hh, sc, P, top, sd) {
    const cw = x.canvas.width, ch = x.canvas.height, Pu = P / sc, f = ridge(L.k, sd, Pu), base = Hh * L.y - top, amp = L.a * sc, Y = px => base - f(px / sc) * amp;
    const N = Math.ceil((cw + 16) / 4), ys = new Float32Array(N + 1), path = new Path2D();
    path.moveTo(-8, ch + 2);
    for (let i = 0; i <= N; i++) { ys[i] = Y(i * 4 - 8); path.lineTo(i * 4 - 8, ys[i]); }
    path.lineTo(N * 4 - 8, ch + 2); path.closePath();
    const yAt = px => { const u = (px + 8) / 4, i = Math.max(0, Math.min(N - 1, Math.floor(u))); return ys[i] + (ys[i + 1] - ys[i]) * (u - i); };
    const c1 = mx(L.c, A.hz, L.h), T = (c, al) => css(mx(A.tone(c), A.hz, L.h * .85), al), dir = A.left ? 1 : -1, sky = L.k == 'skyline';
    if (!sky) {
      x.fillStyle = css(mx(c1, A.lightc, .38)); x.fill(path);
      x.save(); x.clip(path); x.translate(dir * 2 * sc * (1 - L.h * .5), 2.4 * sc * (1 - L.h * .4));
      x.fillStyle = lg(x, 0, base - amp, 0, base + 40 * sc, [0, css(mx(c1, 'w', .05)), .55, css(c1), 1, css(mx(c1, A.hz, .3 + L.h * .3))]); x.fill(path);
      x.restore();
    }
    x.save(); x.clip(path);
    if (L.k == 'peaks' || L.k == 'spires' || L.k == 'cone') {
      // the shaded side of each peak: from the top down a broken line, away from the sun
      x.fillStyle = css(mx(c1, 'k', .5), .2);
      for (let i = 2; i < N - 1; i++) if (ys[i] < ys[i - 1] && ys[i] <= ys[i + 1] && base - ys[i] > amp * .3) {
        const px = i * 4 - 8, py = ys[i]; let j = i; const lim = dir < 0 ? 0 : N;
        while (j != lim && ys[j + dir] >= ys[j] - .01) j += dir;
        const ex = j * 4 - 8, hgt = base - py + 30 * sc; x.beginPath(); x.moveTo(px, py);
        for (let q = 1; q <= 5; q++) x.lineTo(px - dir * ((q % 2 ? 9 : -3) + q * 3) * sc * (hgt / (200 * sc)), py + hgt * q / 5);
        x.lineTo(ex, ch); for (let q = j; q != i; q -= dir) x.lineTo(q * 4 - 8, ys[q]); x.closePath(); x.fill();
      }
    }
    if (L.cap) {
      // snow above a jagged line, bluish on the shaded side
      const line = base - amp * L.cap, zig = px => line + (Math.abs(((px / sc / 26) % 2) - 1) - .5) * 30 * sc + Math.sin(px / sc * .021) * 16 * sc;
      x.fillStyle = css(mx(A.tone('w'), A.hz, L.h * .5)); x.beginPath(); x.moveTo(-8, -4); for (let px = -8; px <= cw + 8; px += 6) x.lineTo(px, zig(px)); x.lineTo(cw + 8, -4); x.closePath(); x.fill();
      x.fillStyle = css(mx(A.tone('b1'), A.hz, L.h * .4), .5);
      for (let i = 2; i < N - 1; i++) if (ys[i] < ys[i - 1] && ys[i] <= ys[i + 1] && ys[i] < line) { const px = i * 4 - 8; poly(x, [px, ys[i], px - dir * 4 * sc, ys[i] + 26 * sc, px + dir * 3 * sc, line + 20 * sc, px + dir * 60 * sc, line + 20 * sc, px + dir * 44 * sc, ys[i] + 50 * sc]); }
    }
    if (L.band) {
      // strata: bands of lighter and darker rock across the cliffs
      for (let b = 0; b < 7; b++) { const yy = base - amp * (.12 + b * .13); x.fillStyle = b % 2 ? css(mx(c1, 'w', .5), .16) : css(mx(c1, 'r3', .6), .2); x.beginPath(); x.moveTo(-8, yy);
        for (let px = -8; px <= cw + 8; px += 24) x.lineTo(px, yy + Math.sin(px / sc * .02 + b) * 3 * sc); for (let px = cw + 8; px >= -8; px -= 24) x.lineTo(px, yy + (5 + b % 3 * 3) * sc + Math.sin(px / sc * .017 + b * 2) * 3 * sc); x.closePath(); x.fill(); }
    }
    if (L.lava) {
      // the crater's glow and streams of lava down the big cone
      let top = 0; for (let i = 1; i <= N; i++) if (ys[i] < ys[top]) top = i;
      for (let rep = 0; rep * P < cw + P; rep++) { const px = (top * 4 - 8) % P + rep * P, py = yAt(px);
        x.fillStyle = rg(x, px, py, 0, 90 * sc, [0, css('y', .7), .35, css('o', .4), 1, css('o', 0)]); x.fillRect(px - 90 * sc, py - 20 * sc, 180 * sc, 110 * sc);
        for (let s = 0; s < 4; s++) { const d = (s - 1.5) * 16 * sc, lw = (3.4 - s * .4) * sc; for (const [c, k] of [[css('o', .35), 2.6], [css('y1'), 1]]) { x.strokeStyle = c; x.lineWidth = lw * k; x.lineCap = 'round'; x.beginPath(); x.moveTo(px + d * .3, py + 4 * sc);
          for (let q = 1; q <= 6; q++) x.lineTo(px + d * (.3 + q * .42) + Math.sin(q * 2.1 + s * 3) * 7 * sc, py + (4 + q * (20 + s * 5)) * sc); x.stroke(); } } }
    }
    if (L.glow) { x.fillStyle = lg(x, 0, base - amp * .2, 0, base + 30 * sc, [0, css('o', 0), 1, css('o', .32)]); x.fillRect(0, base - amp * .2, cw, ch); }
    if (L.pit) for (let j = -1; j < cw / sc / 90 + 1; j++) {
      const jm = ((j % Math.round(Pu / 90)) + Math.round(Pu / 90)) % Math.round(Pu / 90), r = hs(sd + jm, 11); if (r < .35) continue;
      const px = (j + r) * (Pu / Math.round(Pu / 90)) * sc, py = yAt(px) + (12 + r * 30) * sc, rw = (10 + r * 22) * sc;
      x.fillStyle = css(mx(c1, 'k', .3)); ell(x, px, py, rw, rw * .3); x.fillStyle = css(mx(c1, 'w', .25)); ell(x, px, py + rw * .1, rw * .88, rw * .22);
    }
    x.restore();
    if (sky) skyline(x, A, L, c1, base, amp, sc, Pu, cw, ch, sd);
    if (L.fall) for (let j = 0; j < 3; j++) { const px0 = hs(sd, 20 + j) * P; for (let rep = -1; rep * P < cw; rep++) { const px = px0 + rep * P, py = yAt(px), hh = base - py; if (hh < amp * .5 || px < -20 || px > cw + 20) continue;
      x.fillStyle = lg(x, 0, py + hh * .25, 0, base, [0, css(mx('w', A.hz, .3), .85), 1, css(mx('w', A.hz, .5), .25)]); x.fillRect(px - 2.2 * sc, py + hh * .25, 4.4 * sc, hh * .75);
      x.fillStyle = css(mx('w', A.hz, .4), .5); ell(x, px, base - 2 * sc, 16 * sc, 5 * sc); } }
    // the things standing on the range
    if (L.pr) L.pr.forEach(([kind, gap, ch0, size, sink], pi) => {
      const n = Math.max(1, Math.round(Pu / gap)), slot = Pu / n;
      for (let j = -1; j < cw / sc / slot + 1; j++) { const jm = ((j % n) + n) % n, sdj = sd * 13 + pi * 101 + jm; if (hs(sdj, 1) > ch0) continue;
        const px = (j + .15 + .7 * hs(sdj, 2)) * slot * sc, s = size * sc * (.82 + .36 * hs(sdj, 3));
        prop(x, kind, px, yAt(px) + sink * sc * size, s, sdj, T); }
    });
    if (L.mist) { x.save(); x.globalCompositeOperation = 'source-atop'; x.fillStyle = lg(x, 0, base - amp * .45, 0, base + 10 * sc, [0, css(A.hz, 0), 1, css(mx(A.hz, 'w', .4), L.mist)]); x.fillRect(0, base - amp * .45, cw, ch); x.restore(); }
  }
  // a row of buildings: lit windows, roofs with tanks and masts
  function skyline(x, A, L, c1, base, amp, sc, Pu, cw, ch, sd) {
    const n = Math.max(2, Math.round(Pu / (58 + L.a * .25))), slot = Pu / n * sc, lit = css(mx('y1', A.hz, L.h * .6)), dk = css(mx(c1, 'k', .22)), side = css(mx(c1, A.lightc, .4));
    x.fillStyle = css(c1); x.fillRect(0, base - amp * .08, cw, ch);
    for (let j = -1; j < cw / slot + 1; j++) { const jm = ((j % n) + n) % n, r = hs(sd + jm, 4), r2 = hs(sd + jm, 5), bw = slot * (.62 + r2 * .34), bh = amp * (.22 + .78 * Math.pow(r, 1.4)), bx = j * slot + (slot - bw) / 2, by = base - bh;
      x.fillStyle = lg(x, 0, by, 0, base, [0, css(mx(c1, 'w', .05)), 1, css(mx(c1, A.hz, .35))]); x.fillRect(bx, by, bw, bh + 4);
      x.fillStyle = side; x.fillRect(A.left ? bx : bx + bw - 3 * sc, by, 3 * sc, bh); x.fillRect(bx, by, bw, 2.4 * sc);
      if (r2 > .6) { x.fillStyle = dk; x.fillRect(bx + bw * .2, by - 9 * sc, bw * .3, 9 * sc); x.fillRect(bx + bw * .7, by - 22 * sc, 1.6 * sc, 22 * sc); } else if (r2 < .25) poly(x, [bx, by, bx + bw / 2, by - bw * .3, bx + bw, by]);
      const ww = 4.6 * sc, wh = 6 * sc, gx = 9 * sc, gy = 11 * sc, cols = Math.floor((bw - 6 * sc) / gx), rows = Math.floor((bh - 8 * sc) / gy);
      for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) { const on = hs(sd + jm * 31 + a * 7 + b * 13, 6) < L.lit; x.fillStyle = on ? lit : dk; x.fillRect(bx + (bw - cols * gx) / 2 + a * gx + (gx - ww) / 2, by + 6 * sc + b * gy, ww, wh); } }
  }

  /* ---- the sky: its gradient, stars, the sun with its glow (or the moon, or the Earth from the Moon) ---- */
  function sky(x, A, W, Hh, sc, h) {
    const st = []; for (let i = 0; i < A.sky.length; i += 2) st.push(A.sky[i], css(A.sky[i + 1]));
    x.fillStyle = lg(x, 0, 0, 0, Hh * .62, st); x.fillRect(0, 0, x.canvas.width, h);
    if (A.dark) for (let i = 0; i < 110; i++) { const r = hs(i, 1), px = hs(i, 2) * x.canvas.width, py = hs(i, 3) * Hh * .58, z = (.7 + r * 1.5) * sc; x.fillStyle = css(r > .85 ? 'y1' : 'w', .35 + r * .65); ell(x, px, py, z, z);
      if (r > .93) { x.fillRect(px - z * 3, py - z * .3, z * 6, z * .6); x.fillRect(px - z * .3, py - z * 3, z * .6, z * 6); } }
    if (A.id == 'snow' && A.wx == 'night') for (let b = 0; b < 3; b++) { x.fillStyle = lg(x, 0, Hh * (.06 + b * .07), 0, Hh * (.3 + b * .07), [0, css(b == 1 ? 'v1' : 'g1', 0), .5, css(b == 1 ? 'v1' : 'g1', .34), 1, css('c1', 0)]); x.beginPath(); x.moveTo(0, Hh * .5);
      for (let px = 0; px <= W; px += 16) x.lineTo(px, Hh * (.08 + b * .07) + Math.sin(px / W * 7 + b * 2) * Hh * .05); x.lineTo(W, Hh * .5); x.closePath(); x.fill(); }
  }
  // the sun (its glow reaches wide), the moon, or the Earth: a sprite, so both looks can put it over their sky
  function sunSpr(A, sc) {
    const S0 = A.space ? [0, 0, 40] : A.moon ? [0, 0, 26] : A.sun; if (!S0) return null;
    const r = S0[2] * sc, R0 = r * (A.space || A.moon ? 2.2 : 4.2), c = can(R0 * 2, R0 * 2), x = c.getContext('2d'), m = R0;
    if (A.space) {
      x.fillStyle = rg(x, m, m, r * .9, R0, [0, css('b1', .5), 1, css('b1', 0)]); x.fillRect(0, 0, c.width, c.height);
      x.save(); x.beginPath(); x.arc(m, m, r, 0, TAU); x.clip(); x.fillStyle = lg(x, m - r, m - r, m + r, m + r, [0, css('b1'), .6, css('b'), 1, css('b3')]); x.fillRect(m - r, m - r, r * 2, r * 2);
      x.fillStyle = css('g'); ell(x, m - r * .32, m - r * .2, r * .34, r * .5, .4); ell(x, m + r * .42, m + r * .34, r * .32, r * .24, -.3); ell(x, m + r * .1, m - r * .66, r * .3, r * .16, .2); x.fillStyle = css('g2'); ell(x, m - r * .2, m - r * .05, r * .2, r * .3, .4);
      x.fillStyle = css('w', .85); ell(x, m - r * .1, m + r * .5, r * .5, r * .09, -.2); ell(x, m + r * .3, m - r * .28, r * .36, r * .07, .15); ell(x, m - r * .5, m - r * .55, r * .3, r * .06, .3);
      x.fillStyle = rg(x, m + r * .5, m + r * .55, r * .5, r * 1.7, [0, css('k', .6), 1, css('k', 0)]); x.fillRect(m - r, m - r, r * 2, r * 2); x.restore();
    } else if (A.moon) {
      x.fillStyle = rg(x, m, m, r * .8, R0, [0, css('m1', .32), 1, css('m1', 0)]); x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = lg(x, m - r, m - r, m + r, m + r, [0, css('m1'), 1, css('m2')]); ell(x, m, m, r, r); x.fillStyle = css('m3', .5); ell(x, m - r * .3, m - r * .2, r * .22, r * .22); ell(x, m + r * .34, m + r * .3, r * .15, r * .15); ell(x, m + r * .2, m - r * .5, r * .1, r * .1);
    } else {
      x.fillStyle = rg(x, m, m, r * .6, R0, [0, css(S0[4], .55), .3, css(S0[4], .22), 1, css(S0[4], 0)]); x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = rg(x, m, m, 0, r * 1.5, [0, css('w', .9), .6, css(S0[3], .7), 1, css(S0[3], 0)]); x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = rg(x, m - r * .2, m - r * .2, 0, r, [0, css('w'), 1, css(S0[3])]); ell(x, m, m, r, r);
    }
    return { c, x: A.space ? .8 : A.moon ? .82 : S0[0], y: A.space ? .19 : A.moon ? .16 : S0[1] };
  }
  // five clouds of two sizes in one canvas: lit tops, shaded flat feet
  function clouds(R) {
    if (R.cl !== undefined) return R.cl;
    const A = R.A, sc = R.sc; if (!A.cl) return R.cl = null;
    const at = [], sizes = [.84, .5, .68, .4, .58], cw = 250 * sc, ch = 92 * sc, c = can(cw * .84 * 2 + 4, ch * .84 * 3 + 4), x = c.getContext('2d'), base = A.cl[0], sh = mx(base, A.hz, .45), dk = mx(mx(base, 'b2', .16), A.hz, .3);
    let px = 0, py = 0, rowh = 0;
    sizes.forEach((z, i) => { const w = cw * z, h = ch * z, s = sc * z; if (px + w > c.width) { px = 0; py += rowh; rowh = 0; }
      const L = [[58, 50, 26], [96, 36, 36], [142, 42, 32], [184, 54, 22], [120, 52, 28], [76 + hs(i, 1) * 80, 30 + hs(i, 2) * 8, 22]];
      x.save(); x.translate(px, py);
      x.fillStyle = lg(x, 0, 6 * s, 0, 76 * s, [0, css(base), .5, css(base), 1, css(dk)]); x.beginPath(); x.ellipse(120 * s, 60 * s, 104 * s, 14 * s, 0, 0, TAU); for (const [a, b, r] of L) { x.moveTo((a + r) * s, b * s); x.arc(a * s, b * s, r * s, 0, TAU); } x.fill();
      x.fillStyle = css(mx(base, 'w', .7), .8); for (const [a, b, r] of L.slice(1, 3)) ell(x, (a + r * .2) * s, (b - r * .3) * s, r * .55 * s, r * .4 * s, .3);
      x.restore(); at.push([px, py, Math.ceil(w), Math.ceil(78 * s)]); px += Math.ceil(w) + 2; rowh = Math.max(rowh, Math.ceil(h) + 2); });
    return R.cl = { c, at, al: A.cl[1] };
  }

  /* ---- the backdrop strips of a drive ---- */
  // R.lay: [0] the sky with the two far ranges (opaque, from the top of the screen), [1] the hills, [2] the near hills (down to the
  // foot of the screen). Each canvas is its period P plus one screen wide, so any camera place is one copy (HART.strip).
  function back(R, H) {
    const A = R.A = scene(H.wi, H.wx), W = R.W, Hh = R.Hh;
    R.dark = A.dark; R.vs = Math.ceil(Hh * .05);
    for (const q of R.lay) q.P = Math.ceil(W * (q.i == 2 ? 1.6 : 1.2));
    return R.lay;
  }
  // a slow tablet steps its pixels down during a drive (hcStart): the pictures already made (strips, foreground, road chunks) are
  // scaled to the new size, not drawn again (drawing them again was a long frame, and the drive runs in slow motion over it)
  function rescale(old, R) {
    const k = R.W / old.W; if (!(k > .4 && k < 1.6) || Math.abs(k - R.Hh / old.Hh) > .02 || !old.A) return;
    const sca = c => { const n = can(c.width * k, c.height * k); n.getContext('2d').drawImage(c, 0, 0, c.width * k, c.height * k); return n; };
    R.lay.forEach((q, i) => { const o = old.lay[i]; if (o && o.c) { q.P = o.P * k; q.c = sca(o.c); q.top0 = q.top = Math.round(o.top0 * k); } });
    if (old.fore && old.fore.c) { R.fore.P = old.fore.P * k; R.fore.c = sca(old.fore.c); }
    for (const [key, ch] of old.chunks) R.chunks.set(key, { c: sca(ch.c), top: ch.top, bot: ch.bot });
    // sprites too (the car's body with its outline is the costly one); bits keep their fixed sizes ('.' keys), the dial is made again
    for (const key in old.spr) { const c = old.spr[key]; if (key[0] == '.') { R.spr[key] = c; continue; } if (!c || !c.width || key.startsWith('dial')) continue;
      const n = sca(c); if (c.ox != null) { n.ox = c.ox * k; n.oy = c.oy * k; } if (c.seat) n.seat = c.seat; if (c.front) { n.front = sca(c.front); n.front.ox = c.front.ox * k; n.front.oy = c.front.oy * k; } R.spr[key] = n; }
    if (old.y0 != null) R.y0 = old.y0;
  }
  function build(R, H, q) {
    const A = R.A, W = R.W, Hh = R.Hh, sc = R.sc, L = A.L, sd = 17 + H.wi * 5;
    if (q.i == 0) { const h = Math.ceil(Hh * L[2].y + R.vs + 4); q.c = can(q.P + W + 2, h); q.top0 = 0; const x = q.c.getContext('2d'); sky(x, A, W, Hh, sc, h); range(x, A, L[0], Hh, sc, q.P, 0, sd); range(x, A, L[1], Hh, sc, q.P, 0, sd + 1); }
    else { const l = L[q.i + 1], top = Math.max(0, Math.floor(Hh * l.y - l.a * sc - (q.i == 2 ? 120 : 70) * sc)), bot = q.i == 2 ? Hh + R.vs : Math.ceil(Hh * L[3].y + R.vs + 4);
      q.c = can(q.P + W + 2, bot - top); q.top0 = top; range(q.c.getContext('2d'), A, l, Hh, sc, q.P, top, sd + 1 + q.i); }
    q.top = q.top0;
  }
  function strip(R, H, q, camX) {
    if (!q.c) build(R, H, q);
    // a little up and down with the camera's height (nearer strips more); the sky's strip stays (it starts at the top)
    if (q.i) { if (R.y0 == null) R.y0 = H.camY; const v = Math.max(-R.vs, Math.min(R.vs, (H.camY - R.y0) * R.sc * .1)); q.top = q.top0 + Math.round(v * q.par / R.lay[2].par); }
    const o = (camX * q.par * R.sc) % q.P;
    return -(o < 0 ? o + q.P : o);
  }
  // a world's picture for the menu: sky, sun, ranges, a road in front (o.road false: none)
  function thumb(c, wi, o = {}) {
    const x = c.getContext && c.getContext('2d'); if (!x) return;
    const W = c.width, Hh = c.height, sc = Hh / (o.zoom || 330), A = scene(wi, o.wx), sd = 17 + wi * 5, P = Math.max(W, 900 * sc), up = o.up == null ? .14 : o.up;
    x.save(); x.translate(0, Hh * up); sky(x, A, W, Hh, sc, Hh); x.restore(); x.fillStyle = css(A.sky[1]); x.fillRect(0, 0, W, Hh * up + 1);
    const sn = sunSpr(A, sc); if (sn) x.drawImage(sn.c, W * sn.x - sn.c.width / 2, Hh * (sn.y + up) - sn.c.height / 2);
    x.save(); x.translate(-(o.dx || 0) * sc, Hh * up); for (let i = 0; i < 4; i++) range(x, A, A.L[i], Hh, sc, P, 0, sd + i); x.restore();
    if (o.road === false) return;
    const Wd = HCW[wi], yr = t => Hh * (o.ry || .86) - Math.sin(t / W * 5 + wi) * Hh * .035, top = css(A.tone(Wd.top)), lip = css(mx(A.tone(Wd.top2), 'k', .1));
    x.beginPath(); x.moveTo(0, Hh); for (let t = 0; t <= W; t += 6) x.lineTo(t, yr(t)); x.lineTo(W, Hh); x.closePath(); x.fillStyle = css(A.tone(Wd.dirt)); x.fill();
    x.lineJoin = 'round'; for (const [w, cc, dy] of [[9 * sc, lip, 9 * sc], [14 * sc, top, 0], [2 * sc, css(mx(A.tone(Wd.top), 'w', .4)), -6 * sc]]) { x.lineWidth = w; x.strokeStyle = cc; x.beginPath(); for (let t = -10; t <= W + 10; t += 6) x.lineTo(t, yr(t) + dy); x.stroke(); }
  }

  /* ---- roadside things: each stands at (px, py), s pixels a unit, lit from the right; T(role, alpha) gives its colours
     (the range's tint and haze already mixed in), i is its seed (size, lean and kind of the same thing differ) ---- */
  const PR = {
    tree(x, px, py, s, i, T) {
      const r = hs(i, 5), r2 = hs(i, 6), h = (78 + r * 40) * s, tall = r2 > .74, pink = r2 < .1, w = h * (tall ? .34 : .56), cy = py - h * (tall ? .6 : .66);
      x.fillStyle = T('n2'); poly(x, [px - h * .075, py, px - h * .035, py - h * .5, px + h * .035, py - h * .5, px + h * .075, py]);
      x.fillStyle = T('n3'); poly(x, [px - h * .075, py, px - h * .035, py - h * .5, px - h * .005, py - h * .5, px - h * .02, py]);
      (pink ? ['p3', 'p2', 'p', 'p1'] : ['g3', 'g2', 'g', 'g1']).forEach((c, k) => { x.fillStyle = T(c); const z = 1 - k * .21, ox = k * w * .075, oy = -k * h * .05;
        ell(x, px + ox, cy + oy, w * .5 * z, h * (tall ? .4 : .3) * z);
        if (!tall) for (let a = 0; a < 5; a++) { const an = a * 1.257 + r * 6; ell(x, px + ox + Math.cos(an) * w * .34 * z, cy + oy + Math.sin(an) * h * .17 * z, w * .3 * z, w * .27 * z); } });
    },
    wood(x, px, py, s, i, T) { for (const [c, o, z] of [['g3', 0, 1], ['g2', 6, .55]]) { x.fillStyle = T(c); for (let k = 0; k < 4; k++) { const r = hs(i, k + 3); ell(x, px + ((k - 1.5) * 26 + o) * s, py - (18 + r * 14 + o) * s, (20 + r * 8) * z * s, (24 + r * 16) * z * s); } } },
    bush(x, px, py, s, i, T) { const r = hs(i, 5), w = (26 + r * 16) * s; ['g3', 'g2', 'g1'].forEach((c, k) => { x.fillStyle = T(c); const z = 1 - k * .28; for (let a = -1; a <= 1; a++) ell(x, px + a * w * .5 * z + k * 3 * s, py - w * (.3 + (a ? 0 : .22)) * z - k * 3 * s, w * .42 * z, w * .4 * z); });
      if (r > .6) { x.fillStyle = T('r'); for (let k = 0; k < 4; k++) ell(x, px + (hs(i, k + 9) - .5) * w * 1.3, py - w * (.2 + hs(i, k + 14) * .5), 2.4 * s, 2.4 * s); } },
    flower(x, px, py, s, i, T) { for (let k = 0; k < 3; k++) { const fx = px + (k - 1) * 9 * s, h = (12 + hs(i, k + 2) * 12) * s, c = ['w', 'y', 'p', 'r1'][Math.floor(hs(i, k + 5) * 4)]; x.strokeStyle = T('g2'); x.lineWidth = 1.6 * s; x.beginPath(); x.moveTo(fx, py); x.lineTo(fx + (k - 1) * 2 * s, py - h); x.stroke();
      x.fillStyle = T(c); for (let a = 0; a < 5; a++) ell(x, fx + (k - 1) * 2 * s + Math.cos(a * 1.257) * 3 * s, py - h + Math.sin(a * 1.257) * 3 * s, 2.4 * s, 2.4 * s); x.fillStyle = T('y2'); ell(x, fx + (k - 1) * 2 * s, py - h, 1.8 * s, 1.8 * s); } },
    fence(x, px, py, s, i, T) { x.fillStyle = T('m2'); x.fillRect(px - 44 * s, py - 20 * s, 88 * s, 3.4 * s); x.fillRect(px - 44 * s, py - 11 * s, 88 * s, 3.4 * s); for (let k = 0; k < 4; k++) { const fx = px - 40 * s + k * 26 * s; x.fillStyle = T('m'); rrect(x, fx - 3 * s, py - 27 * s, 6 * s, 28 * s, 2 * s); x.fillStyle = T('m3'); x.fillRect(fx - 3 * s, py - 25 * s, 2 * s, 25 * s); } },
    bale(x, px, py, s, i, T) { const r = 15 * s; x.fillStyle = T('y3'); ell(x, px, py - r, r * 1.12, r); x.fillStyle = T('y2'); ell(x, px + 2 * s, py - r - s, r, r * .9); x.strokeStyle = T('y3'); x.lineWidth = 1.4 * s; for (const q of [.3, .6]) { x.beginPath(); x.arc(px + 2 * s, py - r - s, r * q, .4, 5.2); x.stroke(); } x.fillStyle = T('y1'); ell(x, px + 6 * s, py - r * 1.5, r * .3, r * .14, -.4); },
    barn(x, px, py, s, i, T) { const w = 58 * s, h = 40 * s; x.fillStyle = T('r3'); poly(x, [px - w / 2 - 4 * s, py - h, px - w * .32, py - h - 20 * s, px, py - h - 30 * s, px + w * .32, py - h - 20 * s, px + w / 2 + 4 * s, py - h]); x.fillStyle = T('r2'); x.fillRect(px - w / 2, py - h, w, h); x.fillStyle = T('r'); x.fillRect(px, py - h, w / 2, h);
      x.fillStyle = T('m1'); x.fillRect(px - 9 * s, py - 24 * s, 18 * s, 24 * s); x.fillStyle = T('r2'); x.fillRect(px - 7 * s, py - 22 * s, 14 * s, 22 * s); x.strokeStyle = T('m1'); x.lineWidth = 1.6 * s; x.beginPath(); x.moveTo(px - 7 * s, py - 22 * s); x.lineTo(px + 7 * s, py); x.moveTo(px + 7 * s, py - 22 * s); x.lineTo(px - 7 * s, py); x.stroke(); x.fillStyle = T('m1'); ell(x, px, py - h - 12 * s, 5 * s, 5 * s);
      x.fillStyle = T('e1'); rrect(x, px + w / 2 + 6 * s, py - 58 * s, 16 * s, 58 * s, 7 * s); x.fillStyle = T('e'); x.fillRect(px + w / 2 + 6 * s, py - 50 * s, 5 * s, 50 * s); },
    mill(x, px, py, s, i, T) { const h = 74 * s; x.fillStyle = T('m'); poly(x, [px - 15 * s, py, px - 9 * s, py - h, px + 9 * s, py - h, px + 15 * s, py]); x.fillStyle = T('m2'); poly(x, [px - 15 * s, py, px - 9 * s, py - h, px - 3 * s, py - h, px - 5 * s, py]); x.fillStyle = T('r2'); poly(x, [px - 12 * s, py - h, px, py - h - 15 * s, px + 12 * s, py - h]); x.fillStyle = T('n3'); x.fillRect(px - 4 * s, py - 16 * s, 8 * s, 16 * s);
      const a0 = hs(i, 4) * 1.5; x.strokeStyle = T('n2'); x.lineWidth = 2.4 * s; for (let k = 0; k < 4; k++) { const a = a0 + k * Math.PI / 2, ex = px + Math.cos(a) * 44 * s, ey = py - h + 2 * s + Math.sin(a) * 44 * s; x.beginPath(); x.moveTo(px, py - h + 2 * s); x.lineTo(ex, ey); x.stroke();
        x.fillStyle = T('m1'); const nx = -Math.sin(a) * 9 * s, ny = Math.cos(a) * 9 * s, bx = px + Math.cos(a) * 14 * s, by = py - h + 2 * s + Math.sin(a) * 14 * s; poly(x, [bx, by, ex, ey, ex + nx, ey + ny, bx + nx, by + ny]); } x.fillStyle = T('n3'); ell(x, px, py - h + 2 * s, 3.4 * s, 3.4 * s); },
    rock(x, px, py, s, i, T, c = 'e') { const r = hs(i, 5), w = (16 + r * 18) * s, h = w * (.55 + hs(i, 6) * .3); x.fillStyle = T(c + '3'); poly(x, [px - w, py + 2 * s, px - w * .8, py - h * .6, px - w * .2, py - h, px + w * .5, py - h * .85, px + w, py - h * .2, px + w * .9, py + 2 * s]);
      x.fillStyle = T(c + '2'); poly(x, [px - w * .2, py - h, px + w * .5, py - h * .85, px + w, py - h * .2, px + w * .9, py + 2 * s, px + w * .1, py + 2 * s, px - w * .05, py - h * .4]); x.fillStyle = T(c + '1'); poly(x, [px - w * .2, py - h, px + w * .5, py - h * .85, px + w * .3, py - h * .55, px - w * .05, py - h * .6]); },
    cactus(x, px, py, s, i, T) { const r = hs(i, 5), h = (64 + r * 44) * s, w = 12 * s, cl = (a, b, ww, hh) => { x.fillStyle = T('g3'); rrect(x, a - ww / 2, b - hh, ww, hh + ww * .2, ww / 2); x.fillStyle = T('g2'); rrect(x, a - ww * .12, b - hh + ww * .14, ww * .5, hh - ww * .1, ww * .25); x.fillStyle = T('g1'); rrect(x, a + ww * .2, b - hh + ww * .34, ww * .1, hh - ww * .8, ww * .05); };
      const arm = (d, ay, ah) => { x.fillStyle = T('g3'); rrect(x, d > 0 ? px : px - 20 * s, py - ay - w * .8, 20 * s, w * .8, w * .4); cl(px + d * 19 * s, py - ay - w * .1, w * .8, ah); };
      if (r > .2) arm(-1, h * .4, h * .3); if (hs(i, 7) > .3) arm(1, h * .54, h * .26); cl(px, py, w * 1.25, h); if (hs(i, 8) > .45) { x.fillStyle = T('p'); ell(x, px, py - h - s, 4.4 * s, 3.4 * s); x.fillStyle = T('y'); ell(x, px, py - h - s, 1.8 * s, 1.6 * s); } },
    pear(x, px, py, s, i, T) { const P = [[0, 12, 13, 0], [-13, 30, 10, -.5], [11, 33, 11, .4], [-3, 50, 9, 0]]; for (const [a, b, r, t] of P) { x.fillStyle = T('g3'); ell(x, px + a * s, py - b * s, r * .8 * s, r * 1.15 * s, t); x.fillStyle = T('g2'); ell(x, px + (a + 2) * s, py - (b + 1) * s, r * .56 * s, r * .9 * s, t); }
      x.fillStyle = T('p2'); ell(x, px - 16 * s, py - 43 * s, 3.4 * s, 4 * s); ell(x, px + 16 * s, py - 46 * s, 3.4 * s, 4 * s); ell(x, px - 2 * s, py - 62 * s, 3.4 * s, 4 * s); },
    hoodoo(x, px, py, s, i, T) { const r = hs(i, 5), n = 3 + Math.floor(r * 2.9); let y = py + 3 * s; for (let k = 0; k < n; k++) { const w = (26 - k * 4 + hs(i, k + 7) * 10) * s, h = (22 + hs(i, k + 11) * 16) * s, ox = (hs(i, k + 15) - .5) * 9 * s, last = k == n - 1, ww = last ? w * 1.5 : w;
      x.fillStyle = T(k % 2 ? 'o3' : 'o2'); rrect(x, px + ox - ww, y - h, ww * 2, h, 7 * s); x.fillStyle = T(k % 2 ? 'o2' : 'o'); rrect(x, px + ox, y - h, ww, h, 7 * s); x.fillStyle = T('o1'); rrect(x, px + ox + ww * .4, y - h + 3 * s, ww * .34, 3 * s, 1.5 * s); y -= h - 3 * s; } },
    dbush(x, px, py, s, i, T) { x.lineCap = 'round'; x.strokeStyle = T('n1'); x.lineWidth = 1.5 * s; for (let k = 0; k < 9; k++) { const a = -2.9 + k * .34 + (hs(i, k) - .5) * .2, L = (16 + hs(i, k + 9) * 12) * s, mx0 = px + Math.cos(a) * L * .5, my0 = py + Math.sin(a) * L * .6; x.beginPath(); x.moveTo(px, py); x.lineTo(mx0, my0); x.lineTo(px + Math.cos(a - .3) * L, py + Math.sin(a - .3) * L); x.moveTo(mx0, my0); x.lineTo(px + Math.cos(a + .4) * L * .9, py + Math.sin(a + .4) * L * .9); x.stroke(); } },
    palm(x, px, py, s, i, T) {
      const r = hs(i, 5), h = (104 + r * 50) * s, b = (hs(i, 6) - .5) * 64 * s, tx = px + b, ty = py - h; x.lineCap = 'round';
      for (const [c, w, o] of [['n3', 9, 0], ['n2', 6, 1.3], ['n1', 2, 2.6]]) { x.strokeStyle = T(c); x.lineWidth = w * s; x.beginPath(); x.moveTo(px + o * s, py); x.quadraticCurveTo(px + b * .1 + o * s, py - h * .6, tx + o * s * .5, ty); x.stroke(); }
      for (let k = 0; k < 8; k++) { const a = -2.95 + k * .4 + (hs(i, k + 9) - .5) * .2, L = h * (.42 + hs(i, k + 20) * .14), ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * .5 + L * .4, mx0 = tx + Math.cos(a) * L * .55, my0 = ty + Math.sin(a) * L * .7 - L * .1;
        x.fillStyle = T(k % 2 ? 'g2' : 'g3'); x.beginPath(); x.moveTo(tx, ty - 3 * s); x.quadraticCurveTo(mx0, my0 - L * .16, ex, ey); x.quadraticCurveTo(mx0, my0 + L * .12, tx, ty + 5 * s); x.fill();
        x.strokeStyle = T('g1'); x.lineWidth = 1.3 * s; x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(mx0, my0 - L * .05, ex, ey); x.stroke(); }
      x.fillStyle = T('n3'); ell(x, tx - 4 * s, ty + 6 * s, 4.6 * s, 4.6 * s); ell(x, tx + 4 * s, ty + 7 * s, 4.6 * s, 4.6 * s);
    },
    banana(x, px, py, s, i, T) { for (let k = 0; k < 6; k++) { const a = -2.7 + k * .46 + (hs(i, k + 3) - .5) * .2, L = (50 + hs(i, k + 9) * 26) * s, ex = px + Math.cos(a) * L * .8, ey = py + Math.sin(a) * L, nx = -Math.sin(a) * L * .2, ny = Math.cos(a) * L * .16;
      x.fillStyle = T(k % 2 ? 'g' : 'g2'); x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + (ex - px) * .5 + nx, py + (ey - py) * .5 + ny, ex, ey); x.quadraticCurveTo(px + (ex - px) * .5 - nx, py + (ey - py) * .5 - ny, px, py); x.fill();
      x.strokeStyle = T('g1'); x.lineWidth = 1.5 * s; x.beginPath(); x.moveTo(px, py); x.lineTo(ex, ey); x.stroke(); } },
    fern(x, px, py, s, i, T) { x.lineCap = 'round'; for (let k = 0; k < 7; k++) { const a = -2.8 + k * .41, L = (20 + hs(i, k + 3) * 14) * s; x.strokeStyle = T(k % 2 ? 'g2' : 'g'); x.lineWidth = 3.4 * s; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * L * .7, py + Math.sin(a) * L, px + Math.cos(a) * L * 1.2, py + Math.sin(a) * L * .6); x.stroke(); } },
    jflower(x, px, py, s, i, T) { const h = (22 + hs(i, 3) * 14) * s, c = ['r', 'o', 'p2', 'v'][Math.floor(hs(i, 4) * 4)]; x.strokeStyle = T('g3'); x.lineWidth = 2.4 * s; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 5 * s, py - h * .5, px, py - h); x.stroke(); x.fillStyle = T('g2'); ell(x, px + 7 * s, py - h * .35, 8 * s, 3.4 * s, -.5);
      x.fillStyle = T(c); for (let a = 0; a < 6; a++) ell(x, px + Math.cos(a * 1.047) * 6 * s, py - h + Math.sin(a * 1.047) * 6 * s, 5 * s, 3.2 * s, a * 1.047); x.fillStyle = T('y'); ell(x, px, py - h, 3 * s, 3 * s); },
    jtree(x, px, py, s, i, T) { const r = hs(i, 5), h = (120 + r * 50) * s, w = h * .5; x.fillStyle = T('n3'); poly(x, [px - 9 * s, py, px - 4 * s, py - h * .8, px + 4 * s, py - h * .8, px + 10 * s, py]); x.fillStyle = T('n2'); poly(x, [px + 1 * s, py, px + 1 * s, py - h * .8, px + 4 * s, py - h * .8, px + 10 * s, py]);
      x.strokeStyle = T('g3'); x.lineWidth = 1.4 * s; for (let k = 0; k < 5; k++) { const vx = px + (k - 2) * w * .36; x.beginPath(); x.moveTo(vx, py - h * .78); x.quadraticCurveTo(vx + 4 * s, py - h * .6, vx - 2 * s, py - h * (.42 + hs(i, k + 8) * .16)); x.stroke(); }
      ['g3', 'g2', 'g', 'g1'].forEach((c, k) => { x.fillStyle = T(c); const z = 1 - k * .2; for (let a = -2; a <= 2; a++) ell(x, px + a * w * .34 * z + k * 6 * s, py - h * (.84 + (2 - Math.abs(a)) * .05) - k * 6 * s, w * .32 * z, w * .22 * z); }); },
    pine(x, px, py, s, i, T) {
      const r = hs(i, 5), h = (84 + r * 46) * s, w = h * .2 + 15 * s; x.fillStyle = T('n3'); x.fillRect(px - 3.5 * s, py - h * .14, 7 * s, h * .16);
      for (let k = 0; k < 4; k++) { const yb = py - h * (.1 + k * .2), ww = w * (1 - k * .2), yt = yb - h * .34, d = yb - yt;
        x.fillStyle = T('g3'); poly(x, [px - ww, yb, px, yt, px + ww, yb, px, yb + ww * .14]); x.fillStyle = T('g2'); poly(x, [px, yt, px + ww, yb, px, yb + ww * .14]);
        x.fillStyle = T('w'); poly(x, [px, yt, px + ww * .62, yt + d * .62, px + ww * .3, yt + d * .5, px + ww * .1, yt + d * .72, px - ww * .2, yt + d * .48, px - ww * .5, yt + d * .5]);
        x.fillStyle = T('b1'); poly(x, [px, yt, px - ww * .5, yt + d * .5, px - ww * .2, yt + d * .48, px - ww * .05, yt + d * .3]); }
    },
    snowman(x, px, py, s, i, T) { for (const [b, r] of [[14, 16], [38, 12], [56, 9]]) { x.fillStyle = T('b1'); ell(x, px, py - b * s, r * s, r * s); x.fillStyle = T('w'); ell(x, px + 1.6 * s, py - (b + 1.4) * s, r * .86 * s, r * .86 * s); }
      x.fillStyle = T('r'); rrect(x, px - 10 * s, py - 49 * s, 20 * s, 5 * s, 2 * s); x.fillRect(px + 4 * s, py - 48 * s, 5 * s, 13 * s); x.fillStyle = T('k'); ell(x, px + 1 * s, py - 59 * s, 1.5 * s, 1.5 * s); ell(x, px + 7 * s, py - 59 * s, 1.5 * s, 1.5 * s); ell(x, px + 2 * s, py - 40 * s, 1.5 * s, 1.5 * s); ell(x, px + 2 * s, py - 32 * s, 1.5 * s, 1.5 * s);
      x.fillStyle = T('o'); poly(x, [px + 4 * s, py - 57 * s, px + 16 * s, py - 55 * s, px + 4 * s, py - 53 * s]); x.fillStyle = T('k2'); x.fillRect(px - 8 * s, py - 66 * s, 16 * s, 3 * s); x.fillRect(px - 5 * s, py - 78 * s, 10 * s, 13 * s); },
    cabin(x, px, py, s, i, T) { const w = 54 * s, h = 30 * s; x.fillStyle = T('n2'); x.fillRect(px - w / 2, py - h, w, h); x.fillStyle = T('n3'); for (let k = 0; k < 4; k++) x.fillRect(px - w / 2, py - h + k * 8 * s + 6 * s, w, 1.6 * s); x.fillStyle = T('n3'); poly(x, [px - w / 2 - 3 * s, py - h, px, py - h - 26 * s, px + w / 2 + 3 * s, py - h]);
      x.fillStyle = T('w'); poly(x, [px - w / 2 - 7 * s, py - h + 2 * s, px, py - h - 31 * s, px + w / 2 + 7 * s, py - h + 2 * s, px + w / 2 + 2 * s, py - h - 3 * s, px, py - h - 23 * s, px - w / 2 - 2 * s, py - h - 3 * s]); x.fillStyle = T('y1'); rrect(x, px + 6 * s, py - 21 * s, 12 * s, 11 * s, 2 * s); x.fillStyle = T('n3'); x.fillRect(px - 14 * s, py - 19 * s, 11 * s, 19 * s);
      x.fillStyle = T('e3'); x.fillRect(px + 12 * s, py - h - 30 * s, 8 * s, 18 * s); x.fillStyle = T('w', .7); ell(x, px + 19 * s, py - h - 38 * s, 6 * s, 5 * s); ell(x, px + 26 * s, py - h - 49 * s, 8 * s, 6 * s); },
    sbush(x, px, py, s, i, T) { const w = (22 + hs(i, 5) * 14) * s; x.strokeStyle = T('n3'); x.lineWidth = 1.8 * s; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k < 5; k++) { x.moveTo(px + (k - 2) * w * .16, py); x.lineTo(px + (k - 2) * w * .42, py - w * (.78 - Math.abs(k - 2) * .12)); } x.stroke(); for (const [c, z, o] of [['b1', 1, 0], ['w', .82, 2]]) { x.fillStyle = T(c); for (let a = -1; a <= 1; a++) ell(x, px + a * w * .5 * z + o * s, py - w * (.26 + (a ? 0 : .2)) * z - o * s, w * .42 * z, w * .38 * z); } },
    icerock(x, px, py, s, i, T) { const w = (16 + hs(i, 5) * 14) * s, h = w * 1.2; x.fillStyle = T('b1'); poly(x, [px - w, py + 2 * s, px - w * .5, py - h * .7, px, py - h, px + w * .7, py - h * .5, px + w, py + 2 * s]); x.fillStyle = T('c1'); poly(x, [px, py - h, px + w * .7, py - h * .5, px + w, py + 2 * s, px + w * .1, py + 2 * s]); x.fillStyle = T('w'); poly(x, [px, py - h, px + w * .7, py - h * .5, px + w * .3, py - h * .4]); },
    dtree(x, px, py, s, i, T) { const h = (70 + hs(i, 5) * 36) * s; x.fillStyle = T('k'); poly(x, [px - 6 * s, py, px - 2.4 * s, py - h, px + 1.6 * s, py - h, px + 7 * s, py]); x.strokeStyle = T('k'); x.lineCap = 'round';
      for (let k = 0; k < 5; k++) { const d = k % 2 ? 1 : -1, y0 = py - h * (.36 + k * .13), L = h * (.34 - k * .04); x.lineWidth = (4 - k * .5) * s; x.beginPath(); x.moveTo(px, y0); x.quadraticCurveTo(px + d * L * .5, y0 - L * .1, px + d * L * .8, y0 - L * .6); x.stroke(); x.lineWidth = 1.6 * s; x.beginPath(); x.moveTo(px + d * L * .5, y0 - L * .2); x.lineTo(px + d * L * .56, y0 - L * .7); x.stroke(); }
      x.fillStyle = T('n2'); poly(x, [px + 1 * s, py, px + .4 * s, py - h * .8, px + 1.6 * s, py - h, px + 7 * s, py]); x.fillStyle = T('o', .9); for (let k = 0; k < 3; k++) ell(x, px + (hs(i, k + 30) - .5) * 40 * s, py - h * (.3 + hs(i, k + 40) * .6), 1.6 * s, 1.6 * s); },
    basalt(x, px, py, s, i, T) { for (let k = 0; k < 5; k++) { const w = 13 * s, h = (24 + hs(i, k + 3) * 50) * s, bx = px + (k - 2.5) * w * .92; x.fillStyle = T('k'); x.fillRect(bx, py - h, w, h + 3 * s); x.fillStyle = T('k2'); x.fillRect(bx + w * .5, py - h, w * .5, h + 3 * s); x.fillStyle = T('e3'); poly(x, [bx, py - h, bx + w * .3, py - h - 4 * s, bx + w * .8, py - h - 4 * s, bx + w, py - h]); } },
    lavarock(x, px, py, s, i, T) { const w = (16 + hs(i, 5) * 18) * s, h = w * (.55 + hs(i, 6) * .3); x.fillStyle = T('o', .3); ell(x, px, py, w * 1.5, w * .34); PR.rock(x, px, py, s, i, T); x.fillStyle = T('k', .5); poly(x, [px - w, py + 2 * s, px - w * .8, py - h * .6, px - w * .2, py - h, px + w * .5, py - h * .85, px + w, py - h * .2, px + w * .9, py + 2 * s]);
      x.lineCap = 'round'; for (const [c, lw] of [[T('o', .5), 4], [T('y1'), 1.4]]) { x.strokeStyle = c; x.lineWidth = lw * s; x.beginPath(); x.moveTo(px - w * .5, py - h * .7); x.lineTo(px - w * .1, py - h * .4); x.lineTo(px - w * .3, py); x.moveTo(px - w * .1, py - h * .4); x.lineTo(px + w * .5, py - h * .3); x.lineTo(px + w * .6, py); x.stroke(); } },
    vent(x, px, py, s, i, T) { x.fillStyle = T('o', .35); ell(x, px, py - 30 * s, 22 * s, 16 * s); x.fillStyle = T('k'); poly(x, [px - 30 * s, py + 2 * s, px - 9 * s, py - 28 * s, px + 9 * s, py - 28 * s, px + 30 * s, py + 2 * s]); x.fillStyle = T('k2'); poly(x, [px + 2 * s, py + 2 * s, px + 1 * s, py - 28 * s, px + 9 * s, py - 28 * s, px + 30 * s, py + 2 * s]); x.fillStyle = T('y'); ell(x, px, py - 28 * s, 9 * s, 2.6 * s);
      for (let k = 0; k < 4; k++) { x.fillStyle = T('e3', .5 - k * .1); ell(x, px + (k * 7 + hs(i, k) * 6) * s, py - (44 + k * 17) * s, (9 + k * 4) * s, (8 + k * 3) * s); } },
    dome(x, px, py, s, i, T) { const r = 40 * s; x.fillStyle = T('e3'); x.fillRect(px - r * 1.1, py - 5 * s, r * 2.2, 7 * s); x.fillStyle = T('w3'); x.beginPath(); x.arc(px, py - 5 * s, r, Math.PI, 0); x.fill(); x.fillStyle = T('w'); x.beginPath(); x.arc(px + 4 * s, py - 5 * s, r * .86, Math.PI, 0); x.fill();
      x.strokeStyle = T('w3'); x.lineWidth = 1.4 * s; for (const q of [.35, .7]) { x.beginPath(); x.ellipse(px, py - 5 * s, r * q, r, 0, Math.PI, 0); x.stroke(); } x.fillStyle = T('c1'); for (let k = -1; k <= 1; k++) rrect(x, px + k * 20 * s - 5 * s, py - 24 * s, 10 * s, 8 * s, 3 * s); x.fillStyle = T('y1'); rrect(x, px - 5 * s, py - 24 * s, 10 * s, 8 * s, 3 * s);
      x.fillStyle = T('e2'); rrect(x, px + r * .9, py - 22 * s, 24 * s, 22 * s, 5 * s); x.fillStyle = T('o'); rrect(x, px + r * .9 + 7 * s, py - 16 * s, 10 * s, 16 * s, 2 * s); },
    dish(x, px, py, s, i, T) { x.strokeStyle = T('e2'); x.lineWidth = 2.4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px - 10 * s, py); x.lineTo(px, py - 34 * s); x.lineTo(px + 10 * s, py); x.moveTo(px, py - 34 * s); x.lineTo(px, py - 46 * s); x.stroke();
      x.save(); x.translate(px, py - 50 * s); x.rotate(-.6); x.fillStyle = T('e2'); ell(x, 0, 0, 20 * s, 9 * s); x.fillStyle = T('w'); ell(x, 0, -2 * s, 18 * s, 6.4 * s); x.strokeStyle = T('e3'); x.lineWidth = 1.6 * s; x.beginPath(); x.moveTo(0, -2 * s); x.lineTo(0, -17 * s); x.stroke(); x.fillStyle = T('r'); ell(x, 0, -18 * s, 2.6 * s, 2.6 * s); x.restore(); },
    panel(x, px, py, s, i, T) { x.strokeStyle = T('e2'); x.lineWidth = 3 * s; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 22 * s); x.stroke(); x.save(); x.translate(px, py - 26 * s); x.rotate(-.3); x.fillStyle = T('e1'); x.fillRect(-27 * s, -11 * s, 54 * s, 22 * s); x.fillStyle = T('b3'); x.fillRect(-25 * s, -9 * s, 50 * s, 18 * s);
      x.fillStyle = T('b'); for (let k = 0; k < 5; k++) x.fillRect((-24 + k * 10) * s, -8 * s, 8.4 * s, 7.4 * s); x.fillStyle = T('b1', .7); poly(x, [-25 * s, -9 * s, -5 * s, -9 * s, -17 * s, 9 * s, -25 * s, 9 * s]); x.restore(); },
    lander(x, px, py, s, i, T) { x.strokeStyle = T('e2'); x.lineWidth = 2.6 * s; x.lineCap = 'round'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(px + d * 12 * s, py - 18 * s); x.lineTo(px + d * 26 * s, py - 2 * s); x.stroke(); x.fillStyle = T('e1'); ell(x, px + d * 26 * s, py - 1.4 * s, 6 * s, 2 * s); }
      x.fillStyle = T('y3'); rrect(x, px - 17 * s, py - 30 * s, 34 * s, 16 * s, 3 * s); x.fillStyle = T('y2'); rrect(x, px - 2 * s, py - 30 * s, 19 * s, 16 * s, 3 * s); x.fillStyle = T('w3'); poly(x, [px - 13 * s, py - 30 * s, px - 8 * s, py - 48 * s, px + 8 * s, py - 48 * s, px + 13 * s, py - 30 * s]); x.fillStyle = T('w'); poly(x, [px, py - 30 * s, px, py - 48 * s, px + 8 * s, py - 48 * s, px + 13 * s, py - 30 * s]);
      x.fillStyle = T('c1'); ell(x, px + 3 * s, py - 39 * s, 4.4 * s, 4.4 * s); x.fillStyle = T('e3'); poly(x, [px - 6 * s, py - 14 * s, px + 6 * s, py - 14 * s, px + 9 * s, py - 7 * s, px - 9 * s, py - 7 * s]); },
    boulder(x, px, py, s, i, T) { const w = (16 + hs(i, 5) * 18) * s; x.fillStyle = T('k', .3); ell(x, px - w * .5, py + 1.4 * s, w * 1.5, w * .22); PR.rock(x, px, py, s, i, T); },
    lamp(x, px, py, s, i, T) { x.fillStyle = T('y1', .2); poly(x, [px + 14 * s, py - 72 * s, px + 44 * s, py, px - 12 * s, py]); x.strokeStyle = T('k2'); x.lineWidth = 3.4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - 70 * s); x.quadraticCurveTo(px, py - 80 * s, px + 12 * s, py - 79 * s); x.stroke();
      x.fillStyle = T('k2'); rrect(x, px + 8 * s, py - 82 * s, 14 * s, 6 * s, 3 * s); x.fillStyle = T('y1'); ell(x, px + 15 * s, py - 75 * s, 5 * s, 3 * s); x.fillStyle = T('e3'); x.fillRect(px - 3.4 * s, py - 8 * s, 6.8 * s, 8 * s); },
    tyres(x, px, py, s, i, T) { const n = 2 + Math.floor(hs(i, 5) * 3); for (let k = 0; k < n; k++) { const ox = (hs(i, k + 7) - .5) * 6 * s, y = py - k * 11 * s; x.fillStyle = T('k'); rrect(x, px + ox - 17 * s, y - 12 * s, 34 * s, 12 * s, 5 * s); x.fillStyle = T('k2'); rrect(x, px + ox - 15 * s, y - 11 * s, 30 * s, 4.4 * s, 2 * s); x.fillStyle = T('e3'); for (let q = 0; q < 6; q++) x.fillRect(px + ox - 13 * s + q * 5 * s, y - 10.4 * s, 2 * s, 3 * s); } },
    cars(x, px, py, s, i, T) { const n = 2 + (hs(i, 5) > .5 ? 1 : 0); for (let k = 0; k < n; k++) { const c = ['r', 'b', 'y', 'g', 'o'][Math.floor(hs(i, k + 7) * 5)], y = py - k * 20 * s, ox = (hs(i, k + 11) - .5) * 10 * s; x.fillStyle = T(c + '3'); rrect(x, px + ox - 32 * s, y - 13 * s, 64 * s, 13 * s, 4 * s); x.fillStyle = T(c + '2'); rrect(x, px + ox - 30 * s, y - 21 * s, 44 * s, 12 * s, 5 * s); x.fillStyle = T(c); rrect(x, px + ox - 32 * s, y - 13 * s, 64 * s, 6 * s, 3 * s);
      x.fillStyle = T('c1'); rrect(x, px + ox - 25 * s, y - 19 * s, 15 * s, 6 * s, 2 * s); rrect(x, px + ox - 6 * s, y - 19 * s, 15 * s, 6 * s, 2 * s); x.fillStyle = T('k'); ell(x, px + ox - 18 * s, y - 1.4 * s, 6 * s, 3 * s); ell(x, px + ox + 18 * s, y - 1.4 * s, 6 * s, 3 * s); } },
    cont(x, px, py, s, i, T) { for (let k = 0; k < 2; k++) { const c = ['o', 'b', 'g', 'r'][Math.floor(hs(i, k + 5) * 4)], y = py - k * 27 * s, ox = k * (hs(i, 9) - .5) * 20 * s; x.fillStyle = T(c + '2'); x.fillRect(px + ox - 38 * s, y - 27 * s, 76 * s, 27 * s); x.fillStyle = T(c + '3'); for (let q = 0; q < 11; q++) x.fillRect(px + ox - 36 * s + q * 6.8 * s, y - 25 * s, 2.4 * s, 23 * s); x.fillStyle = T(c + '1', .6); x.fillRect(px + ox - 38 * s, y - 27 * s, 76 * s, 2.4 * s); } },
    tcone(x, px, py, s, i, T) { x.fillStyle = T('o2'); poly(x, [px - 8 * s, py, px - 2.4 * s, py - 22 * s, px + 2.4 * s, py - 22 * s, px + 8 * s, py]); x.fillStyle = T('o'); poly(x, [px, py, px, py - 22 * s, px + 2.4 * s, py - 22 * s, px + 8 * s, py]); x.fillStyle = T('w'); poly(x, [px - 5.4 * s, py - 10 * s, px - 3.8 * s, py - 16 * s, px + 3.8 * s, py - 16 * s, px + 5.4 * s, py - 10 * s]); x.fillStyle = T('o3'); rrect(x, px - 11 * s, py - 2 * s, 22 * s, 4 * s, 2 * s); },
    crane(x, px, py, s, i, T) { const h = 170 * s; x.strokeStyle = T('y2'); x.lineWidth = 2 * s; x.beginPath(); for (const d of [-5, 5]) { x.moveTo(px + d * s, py); x.lineTo(px + d * s, py - h); } for (let k = 0; k < 12; k++) { x.moveTo(px - 5 * s, py - k * 14 * s); x.lineTo(px + 5 * s, py - (k + 1) * 14 * s); } x.moveTo(px - 40 * s, py - h); x.lineTo(px + 110 * s, py - h); x.moveTo(px - 40 * s, py - h + 7 * s); x.lineTo(px + 110 * s, py - h + 7 * s);
      for (let k = 0; k < 11; k++) { x.moveTo(px - 40 * s + k * 14 * s, py - h); x.lineTo(px - 33 * s + k * 14 * s, py - h + 7 * s); } x.moveTo(px, py - h - 22 * s); x.lineTo(px + 110 * s, py - h); x.moveTo(px, py - h - 22 * s); x.lineTo(px - 40 * s, py - h); x.moveTo(px, py - h); x.lineTo(px, py - h - 22 * s); x.stroke();
      x.fillStyle = T('e3'); x.fillRect(px - 40 * s, py - h + 7 * s, 16 * s, 14 * s); x.strokeStyle = T('k2'); x.lineWidth = 1.2 * s; x.beginPath(); x.moveTo(px + 80 * s, py - h + 7 * s); x.lineTo(px + 80 * s, py - h + 60 * s); x.stroke(); x.fillStyle = T('y2'); x.fillRect(px - 9 * s, py - h + 8 * s, 18 * s, 14 * s); },
    wtower(x, px, py, s, i, T) { x.strokeStyle = T('k2'); x.lineWidth = 2.4 * s; x.beginPath(); for (const d of [-14, 0, 14]) { x.moveTo(px + d * s, py); x.lineTo(px + d * .8 * s, py - 44 * s); } x.moveTo(px - 14 * s, py - 6 * s); x.lineTo(px + 12 * s, py - 38 * s); x.stroke(); x.fillStyle = T('n2'); rrect(x, px - 20 * s, py - 76 * s, 40 * s, 34 * s, 4 * s); x.fillStyle = T('n1'); rrect(x, px, py - 76 * s, 20 * s, 34 * s, 4 * s);
      x.fillStyle = T('n3'); x.fillRect(px - 20 * s, py - 66 * s, 40 * s, 2 * s); x.fillRect(px - 20 * s, py - 54 * s, 40 * s, 2 * s); poly(x, [px - 22 * s, py - 76 * s, px, py - 92 * s, px + 22 * s, py - 76 * s]); },
  };
  const prop = (x, kind, px, py, s, i, T) => { const f = PR[kind]; if (f) { x.lineCap = 'butt'; f(x, px, py, s, i, T); } };
  // what stands by the road in each world: four big things (cells 0-3), four small (4-7): [kind, seed, size]
  const RS = { meadow: [['tree', 3, 1], ['tree', 7, 1.1], ['tree', 12, 1], ['tree', 4, .9], ['bush', 2, 1], ['flower', 5, 1.2], ['rock', 3, .8], ['bale', 1, 1]],
    desert: [['cactus', 2, 1.1], ['cactus', 8, 1], ['hoodoo', 4, .9], ['pear', 1, 1.1], ['dbush', 3, 1.1], ['rock', 5, .9], ['pear', 2, .7], ['cactus', 11, .5]],
    jungle: [['palm', 2, 1], ['palm', 9, 1.1], ['jtree', 3, .9], ['banana', 4, 1.3], ['fern', 2, 1.3], ['jflower', 6, 1.2], ['banana', 1, .8], ['jflower', 2, 1.2]],
    snow: [['pine', 2, 1], ['pine', 7, 1.2], ['pine', 4, .9], ['snowman', 1, 1], ['sbush', 3, 1.1], ['icerock', 2, 1], ['sbush', 6, .9], ['pine', 9, .45]],
    volcano: [['dtree', 2, 1.1], ['dtree', 6, 1], ['basalt', 3, 1.1], ['vent', 1, 1], ['lavarock', 2, 1], ['lavarock', 7, .8], ['basalt', 5, .6], ['rock', 4, .8]],
    moon: [['dish', 1, 1.2], ['lander', 1, 1.1], ['panel', 1, 1.2], ['dome', 1, .8], ['boulder', 3, 1], ['boulder', 8, .8], ['panel', 2, .8], ['boulder', 5, .6]],
    city: [['lamp', 1, 1.2], ['cars', 3, 1.1], ['cont', 2, 1], ['lamp', 2, 1.2], ['tyres', 2, 1], ['tcone', 1, 1.2], ['tyres', 7, .9], ['tcone', 2, 1.1]] };
  // the roadside things as one canvas of 8 cells (cw x chh units each, A pixels a unit): the WebGL look's texture
  const PT = {};
  function props(wi, wx, A = 1.6) {
    const k = wi + '/' + (wx || 'day'); if (PT[k]) return PT[k];
    const S0 = scene(wi, wx), cw = 190, chh = 230, c = can(cw * A * 8, chh * A), x = c.getContext('2d'), T = (r, al) => css(S0.tone(r), al);
    (RS[S0.id] || RS.meadow).forEach(([kind, sd, z], v) => prop(x, kind, (v + .5) * cw * A, chh * A - 4 * A, z * A, sd, T));
    return PT[k] = { c, cw, chh, n: 8 };
  }

  /* ---- the ground ---- */
  // the earth's texture (128 x 128, repeats): each world's own stuff in it
  const TX = {};
  function tex(wi, wx) {
    const key = wi + '/' + (wx || 'day'); if (TX[key]) return TX[key];
    const A = scene(wi, wx), Wd = HCW[wi], c = can(128, 128), x = c.getContext('2d'), base = A.tone(Wd.dirt), k = A.gr.k, dk = mx(base, 'k', .55), lt = mx(base, 'w', .6);
    x.fillStyle = css(base); x.fillRect(0, 0, 128, 128);
    const wrap = f => { for (const ox of [0, -128]) for (const oy of [0, -128]) { x.save(); x.translate(ox, oy); f(); x.restore(); } };
    if (k == 'sand') for (let i = 0; i < 9; i++) wrap(() => { x.strokeStyle = css(i % 2 ? lt : dk, .16); x.lineWidth = 3 + hs(i, 1) * 5; x.beginPath(); for (let px = 0; px <= 256; px += 16) x.lineTo(px, 8 + i * 14.2 + Math.sin(px / 128 * TAU + i) * 3); x.stroke(); });
    if (k == 'road') for (let r = 0; r < 8; r++) for (let q = 0; q < 4; q++) { x.fillStyle = css(hs(r * 4 + q, 3) > .5 ? lt : dk, .1 + hs(r * 4 + q, 4) * .1); x.fillRect(q * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14); if (r % 2 && q == 3) x.fillRect(1 - 16, r * 16 + 1, 30, 14); }
    for (let i = 0; i < 60; i++) wrap(() => { x.fillStyle = css(dk, .07 + hs(i, 1) * .13); ell(x, hs(i, 2) * 128 + 64, hs(i, 3) * 128 + 64, 2 + hs(i, 4) * 7, 1.5 + hs(i, 5) * 4, hs(i, 6) * 3); });
    for (let i = 0; i < 30; i++) wrap(() => { x.fillStyle = css(lt, .08 + hs(i, 7) * .12); ell(x, hs(i, 8) * 128 + 64, hs(i, 9) * 128 + 64, 1 + hs(i, 10) * 2.6, 1 + hs(i, 10) * 2); });
    if (k == 'rock') for (let i = 0; i < 5; i++) wrap(() => { const px = hs(i, 11) * 128 + 64, py = hs(i, 12) * 128 + 64; for (const [cc, lw] of [[css('o', .3), 4], [css('y', .8), 1.2]]) { x.strokeStyle = cc; x.lineWidth = lw; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 9, py + 12); x.lineTo(px + 4, py + 24); x.moveTo(px + 9, py + 12); x.lineTo(px + 20, py + 15); x.stroke(); } });
    if (k == 'moon') for (let i = 0; i < 7; i++) wrap(() => { const px = hs(i, 11) * 128 + 64, py = hs(i, 12) * 128 + 64, r = 4 + hs(i, 13) * 7; x.fillStyle = css(dk, .3); ell(x, px, py, r, r * .6); x.fillStyle = css(lt, .3); ell(x, px, py + r * .2, r * .8, r * .4); });
    if (k == 'snow') for (let i = 0; i < 12; i++) wrap(() => { x.fillStyle = css('c1', .3); const px = hs(i, 11) * 128 + 64, py = hs(i, 12) * 128 + 64; poly(x, [px, py - 5, px + 4, py, px, py + 5, px - 4, py]); });
    return TX[key] = c;
  }
  // a ground chunk (HC_CW world px from k HC_CW): everything on the road that never moves, drawn once. The road is drawn as the
  // WebGL look shows it: its top seen a little from above (the wheels run along its middle), a thick lip under its front edge
  const HEAD = { meadow: 150, desert: 150, jungle: 215, snow: 170, volcano: 140, moon: 110, city: 130 }; // room above the road for the tallest roadside thing
  function chunk(R, H, k) {
    let ch = R.chunks.get(k); if (ch) return ch;
    const C = H.C, Wd = HCW[H.wi], A = R.A, G = A.gr, sc = R.sc, CW = HC_CW, x0 = k * CW, x1 = x0 + CW, T = (r, al) => css(A.tone(r), al);
    const gH = w0 => { const i = hcIx(C, w0); if (C.fl[i] & 4) { const b = C.bridges.find(q => w0 >= q.x0 && w0 <= q.x1); if (b) { const u = Math.min(1, (w0 - b.x0) / 40, (b.x1 - w0) / 40); return b.y - 90 * Math.max(0, u); } } return hcH(C, w0); };
    let lo = 1e9, hi = -1e9; for (let w0 = x0 - 40; w0 <= x1 + 40; w0 += 10) { const v = hcH(C, w0); lo = Math.min(lo, gH(w0), v); hi = Math.max(hi, v); }
    const top = hi + (HEAD[A.id] || 200), bot = lo - 170, c = can(CW * sc + 2, (top - bot) * sc), x = c.getContext('2d'), X = w0 => (w0 - x0) * sc, Y = y => (top - y) * sc, DY = 34 * sc, hd = DY / 2;
    const pts = []; for (let w0 = x0 - 30; w0 <= x1 + 30; w0 += 5) pts.push([X(w0), Y(gH(w0)), w0]);
    const earth = new Path2D(); earth.moveTo(pts[0][0], c.height + 2); for (const [px, py] of pts) earth.lineTo(px, py + hd); earth.lineTo(pts[pts.length - 1][0], c.height + 2); earth.closePath();
    const pat = x.createPattern(tex(H.wi, H.wx), 'repeat'); try { pat.setTransform(new DOMMatrix().translateSelf(-x0 * sc, top * sc).scaleSelf(sc * 1.2, sc * 1.2)); } catch (e) {} x.fillStyle = pat; x.fill(earth);
    const dirt = A.tone(Wd.dirt), top1 = A.tone(Wd.top), top2 = A.tone(Wd.top2);
    x.save(); x.clip(earth); x.lineJoin = 'round';
    // darker with depth, and two bands of other earth that follow the road's shape
    x.fillStyle = lg(x, 0, Y(hi), 0, Y(lo - 170), [0, css(mx(dirt, 'k', .7), 0), .5, css(mx(dirt, 'k', .7), .3), 1, css(mx(dirt, 'k', .8), .55)]); x.fillRect(0, 0, c.width, c.height);
    for (const [d, w, cc] of [[54, 20, css(mx(dirt, 'w', .5), .16)], [88, 30, css(mx(dirt, 'k', .6), .2)], [150, 44, css(mx(dirt, 'k', .7), .22)]]) { x.strokeStyle = cc; x.lineWidth = w * sc; x.beginPath(); for (const [px, py, w0] of pts) x.lineTo(px, py + (d + Math.sin(w0 * .013 + d) * 9) * sc); x.stroke(); }
    // stones in the earth, lit from the top right
    { const st = T(Wd.space ? 'e1' : 'e2'), li = css('w', .4), sh = css('k', .2); for (let w0 = Math.ceil((x0 - 40) / 37) * 37; w0 < x1 + 40; w0 += 37) { const h1 = Math.abs(Math.sin(w0 * .0731) * 43758.5453) % 1; if (h1 < .35) continue;
      const gy = hcH(C, w0), d = 42 + h1 * h1 * 170, r = (4 + h1 * 9) * sc, px = X(w0 + h1 * 20), py = Y(gy - d); if (py > c.height + r) continue;
      x.fillStyle = sh; ell(x, px - r * .2, py + r * .3, r * 1.15, r * .8); x.fillStyle = st; ell(x, px, py, r * 1.1, r * .75); x.fillStyle = li; ell(x, px + r * .3, py - r * .3, r * .42, r * .22, .3); } }
    x.restore();
    // water, lava
    const lava = Wd.pit == 'lava', wcol = A.tone(Wd.water), wtop = A.tone(lava ? 'y' : Wd.pit == 'crater' ? 'e3' : 'c1');
    const pool = (a, b, t, u) => { if (b < x0 - 40 || a > x1 + 40) return; x.fillStyle = lg(x, 0, Y(t), 0, Y(u), [0, css(mx(wcol, wtop, lava ? .5 : .25)), 1, css(mx(wcol, lava ? 'r3' : 'b3', .5))]); x.fillRect(X(a), Y(t), (b - a) * sc, (t - u) * sc);
      x.fillStyle = css(wtop); x.fillRect(X(a), Y(t), (b - a) * sc, 3.4 * sc); x.fillStyle = css(lava ? 'y1' : 'w', .5); for (let w0 = a + 10; w0 < b - 16; w0 += 40) rrect(x, X(w0 + (hs(w0, 1) * 14)), Y(t) + (7 + hs(w0, 2) * 9) * sc, (10 + hs(w0, 3) * 16) * sc, 2.2 * sc, sc);
      if (lava) { x.fillStyle = lg(x, 0, Y(t) - 46 * sc, 0, Y(t), [0, css('o', 0), 1, css('o', .4)]); x.fillRect(X(a), Y(t) - 46 * sc, (b - a) * sc, 46 * sc); } };
    for (const p of C.pits) if (Wd.pit != 'crater') pool(p.x0 + 4, p.x1 - 4, p.y - p.d * .5, p.y - p.d);
    for (const b of C.bridges) pool(b.x0 + 20, b.x1 - 20, b.y - 60, b.y - 95);
    const road = (w, col0, dy, dash) => { x.lineWidth = w; x.strokeStyle = col0; x.setLineDash(dash || []); x.beginPath(); let pen = false; for (const [px, py, w0] of pts) { if (C.fl[hcIx(C, w0)] & 5) { pen = false; continue; } pen ? x.lineTo(px, py + dy) : x.moveTo(px, py + dy); pen = true; } x.stroke(); x.setLineDash([]); };
    const lipc = mx(top2, 'k', .12), kind = G.k;
    x.lineJoin = x.lineCap = 'round';
    road(13 * sc, css('k', .22), hd + 15 * sc);
    road(15 * sc, css(lipc), hd + 5 * sc);
    // the lip's lower edge: drips of grass, snow or sand; kerb stones in the city
    if (kind == 'road') road(9 * sc, T('w'), hd + 5 * sc, [14 * sc, 22 * sc]);
    else { x.fillStyle = css(lipc); for (let w0 = Math.ceil((x0 - 20) / 13) * 13; w0 < x1 + 20; w0 += 13) { if (C.fl[hcIx(C, w0)] & 5) continue; const r = (4.4 + hs(w0, 3) * 4.6) * sc; ell(x, X(w0), Y(gH(w0)) + hd + 10 * sc, r, r * (kind == 'rock' || kind == 'moon' ? .7 : 1.25)); } }
    road(DY, css(top1), 0); road(3.4 * sc, css(mx(top1, 'w', .5)), -hd + 2.2 * sc); road(3 * sc, css(mx(top1, 'w', .28)), hd - 2 * sc); road(DY * .42, css(mx(top1, top2, .3), .35), hd * .2);
    if (kind == 'road') { road(3 * sc, T('y'), 0, [22 * sc, 26 * sc]); }
    if (kind == 'sand') { road(1.6 * sc, css(mx(top1, 'w', .5), .7), -4 * sc, [26 * sc, 40 * sc]); road(1.6 * sc, css(top2, .7), 6 * sc, [18 * sc, 52 * sc]); }
    if (kind == 'rock') for (let w0 = Math.ceil((x0 - 20) / 83) * 83; w0 < x1 + 20; w0 += 83) { if (C.fl[hcIx(C, w0)] || hs(w0, 5) < .3) continue; const px = X(w0), py = Y(gH(w0)); for (const [cc, lw] of [[css('o', .4), 5], [css('y1'), 1.6]]) { x.strokeStyle = cc; x.lineWidth = lw * sc; x.beginPath(); x.moveTo(px - 8 * sc, py - 5 * sc); x.lineTo(px, py + 4 * sc); x.lineTo(px - 3 * sc, py + hd + 6 * sc); x.moveTo(px, py + 4 * sc); x.lineTo(px + 12 * sc, py + 9 * sc); x.stroke(); } }
    if (kind == 'moon') for (let w0 = Math.ceil((x0 - 20) / 61) * 61; w0 < x1 + 20; w0 += 61) { if (C.fl[hcIx(C, w0)] || hs(w0, 5) < .4) continue; const px = X(w0), py = Y(gH(w0)) + (hs(w0, 6) - .5) * hd, r = (5 + hs(w0, 7) * 8) * sc; x.fillStyle = css(mx(top1, 'k', .3)); ell(x, px, py, r, r * .34); x.fillStyle = css(mx(top1, 'w', .5)); ell(x, px, py + r * .12, r * .82, r * .22); }
    if (kind == 'snow') { x.fillStyle = T('c1'); for (let w0 = Math.ceil((x0 - 20) / 29) * 29; w0 < x1 + 20; w0 += 29) { if (C.fl[hcIx(C, w0)] || hs(w0, 5) < .5) continue; const px = X(w0), py = Y(gH(w0)) + (hs(w0, 6) - .5) * hd * 1.4, r = 2.6 * sc; poly(x, [px, py - r, px + r * .7, py, px, py + r, px - r * .7, py]); } }
    // soft ground: mud, sand, ice, ash, oil (a glossy patch with its name)
    for (const s of C.soft) { if (s.x1 < x0 - 30 || s.x0 > x1 + 30) continue; const so = SOFT[s.k]; for (const [cc, lw, dy] of [[T(so.c), DY * .9, 0], [css(mx(A.tone(so.c), 'w', .35)), 3 * sc, -hd * .55]]) { x.strokeStyle = cc; x.lineWidth = lw; x.beginPath(); let pen = false; for (let w0 = Math.max(s.x0, x0 - 30); w0 <= Math.min(s.x1, x1 + 30); w0 += 6) { if (C.fl[hcIx(C, w0)] & 1) { pen = false; continue; } const py = Y(hcH(C, w0)) + dy; pen ? x.lineTo(X(w0), py) : x.moveTo(X(w0), py); pen = true; } x.stroke(); }
      for (let w0 = s.x0 + 20; w0 < s.x1; w0 += 45) if (w0 > x0 - 20 && w0 < x1 + 20) { x.fillStyle = T(so.c2); ell(x, X(w0), Y(hcH(C, w0)) + 3 * sc, 6 * sc, 2.6 * sc); x.fillStyle = css('w', .35); ell(x, X(w0) + 2 * sc, Y(hcH(C, w0)) + 2 * sc, 2.4 * sc, sc); }
      const mx0 = (s.x0 + s.x1) / 2; if (mx0 >= x0 && mx0 < x1) { x.fillStyle = T(s.k == 'ice' ? 'b3' : 'w'); x.font = `bold ${13 * sc}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(so.label, X(mx0), Y(hcH(C, mx0) + 46)); } }
    for (const f of C.fords) pool(f.x0, f.x1, f.y, f.y - 30);
    // bridges: planks on beams, posts and a rope
    for (const b of C.bridges) { if (b.x1 < x0 - 30 || b.x0 > x1 + 30) continue; x.fillStyle = T('n3'); x.fillRect(X(b.x0), Y(b.y) + hd * .1, (b.x1 - b.x0) * sc, hd * .7);
      for (let w0 = b.x0; w0 < b.x1; w0 += 24) { x.fillStyle = T((w0 / 24) % 2 ? 'n' : 'n1'); rrect(x, X(w0) + sc, Y(b.y) - hd * .5, 22 * sc, hd * .8, 2 * sc); x.fillStyle = css('w', .25); x.fillRect(X(w0) + 3 * sc, Y(b.y) - hd * .5 + sc, 18 * sc, 1.6 * sc); x.fillStyle = T('n3'); ell(x, X(w0) + 5 * sc, Y(b.y) - hd * .1, 1.2 * sc, 1.2 * sc); ell(x, X(w0) + 19 * sc, Y(b.y) - hd * .1, 1.2 * sc, 1.2 * sc); }
      const n = Math.max(1, Math.round((b.x1 - b.x0) / 120)); for (let j = 0; j <= n; j++) { const w0 = b.x0 + (b.x1 - b.x0) * j / n; x.fillStyle = T('n3'); rrect(x, X(w0) - 3.4 * sc, Y(b.y) - 50 * sc, 6.8 * sc, 50 * sc + hd, 2 * sc); x.fillStyle = T('n1'); x.fillRect(X(w0) + .6 * sc, Y(b.y) - 48 * sc, 2 * sc, 46 * sc); }
      x.strokeStyle = T('m3'); x.lineWidth = 2.4 * sc; x.beginPath(); for (let j = 0; j < n; j++) { const a = b.x0 + (b.x1 - b.x0) * j / n, e = b.x0 + (b.x1 - b.x0) * (j + 1) / n; x.moveTo(X(a), Y(b.y) - 44 * sc); x.quadraticCurveTo(X((a + e) / 2), Y(b.y) - 28 * sc, X(e), Y(b.y) - 44 * sc); } x.stroke(); }
    // rocks on the road: boulders with a lit face
    for (const r of C.rocks) { if (r.x1 < x0 - 40 || r.x0 > x1 + 40) continue; const bx = X((r.x0 + r.x1) / 2), by = Y(r.y) + hd * .3, rw = (r.x1 - r.x0) / 2 * sc * 1.05, rh = r.h * sc + hd * .3, e = Wd.space ? 'e' : A.id == 'volcano' ? 'k' : 'e';
      x.fillStyle = css('k', .2); ell(x, bx - rw * .2, by + 2 * sc, rw * 1.2, 5 * sc); x.fillStyle = T(e == 'k' ? 'k' : 'e3'); poly(x, [bx - rw, by, bx - rw * .85, by - rh * .55, bx - rw * .3, by - rh, bx + rw * .45, by - rh * .92, bx + rw * .95, by - rh * .4, bx + rw, by]);
      x.fillStyle = T(e == 'k' ? 'k2' : 'e2'); poly(x, [bx - rw * .3, by - rh, bx + rw * .45, by - rh * .92, bx + rw * .95, by - rh * .4, bx + rw, by, bx + rw * .1, by, bx - rw * .1, by - rh * .45]); x.fillStyle = T(e == 'k' ? 'e3' : 'e1'); poly(x, [bx - rw * .3, by - rh, bx + rw * .45, by - rh * .92, bx + rw * .25, by - rh * .6, bx - rw * .1, by - rh * .62]);
      if (A.id == 'snow') { x.fillStyle = T('w'); x.beginPath(); x.ellipse(bx + rw * .05, by - rh * .9, rw * .5, rh * .2, 0, Math.PI, 0); x.fill(); } }
    // grass along the back edge, flowers here and there
    if (kind == 'grass') { for (let w0 = Math.ceil((x0 - 10) / 11) * 11; w0 < x1 + 10; w0 += 11) { if (C.fl[hcIx(C, w0)] || C.sk[hcIx(C, w0)]) continue; const r = hs(w0, 1), px = X(w0), py = Y(hcH(C, w0)) - hd + 3 * sc, t = (7 + r * 11) * sc, d = (hs(w0, 2) - .5) * 7 * sc;
      x.fillStyle = css(A.tone(G.bl[r > .5 ? 0 : 1])); x.beginPath(); x.moveTo(px - 3.4 * sc, py); x.quadraticCurveTo(px - sc, py - t * .6, px + d, py - t); x.quadraticCurveTo(px + 2 * sc, py - t * .5, px + 3.4 * sc, py); x.fill();
      if (r > .86) { const fc = G.fl[Math.floor(hs(w0, 3) * 3)]; x.fillStyle = T(fc); for (let a = 0; a < 5; a++) ell(x, px + d + Math.cos(a * 1.257) * 2.8 * sc, py - t - sc + Math.sin(a * 1.257) * 2.8 * sc, 2.2 * sc, 2.2 * sc); x.fillStyle = T('y2'); ell(x, px + d, py - t - sc, 1.6 * sc, 1.6 * sc); } } }
    // the things by the road: big ones spaced out (never by a gap), small ones between
    const rs = RS[A.id] || RS.meadow, back = w0 => Y(hcH(C, w0)) - hd + 3 * sc;
    for (let i = Math.floor((x0 - 140) / 97); i < (x1 + 140) / 97; i++) { const w0 = i * 97 + hs(i, 21) * 60; if (hs(i, 22) < .45 || w0 < 120 || C.fl[hcIx(C, w0)] || C.sk[hcIx(C, w0)]) continue; const q = rs[4 + Math.floor(hs(i, 23) * 4)]; prop(x, q[0], X(w0), back(w0), sc * q[2] * (.8 + hs(i, 24) * .3), i * 7 + q[1], T); }
    for (let i = Math.floor((x0 - 160) / 230); i < (x1 + 160) / 230; i++) { if ((i * 13) % 5 < 2) continue; const w0 = i * 230 + ((i * 57) % 90); if (w0 < 200 || C.fl[hcIx(C, w0)] || C.fl[hcIx(C, w0 + 60)] || C.fl[hcIx(C, w0 - 60)]) continue; const q = rs[(((i + 3) % 4) + 4) % 4]; prop(x, q[0], X(w0), back(w0), sc * 1.12 * q[2], i * 3 + q[1], T); }
    ch = { c, top, bot }; R.chunks.set(k, ch);
    for (const kk of R.chunks.keys()) if (kk < k - 5 || kk > k + 5) R.chunks.delete(kk);
    return ch;
  }
  // the foreground strip (nearer than the road, at the foot of the screen): the world's plants and stones, darker; one period
  // plus a screen wide like the backdrop strips. Returns its left edge for the camera
  function fore(R, H, camX) {
    let q = R.fore; const sc = R.sc, W = R.W, Hh = R.Hh, par = 1.25;
    if (!q.c) { const A = R.A, P = q.P = Math.ceil(W * 1.5), bh = Math.ceil(Math.min(Hh * .15, 90 * sc)), c = q.c = can(P + W + 2, bh), x = c.getContext('2d'), rs = RS[A.id] || RS.meadow, T = (r, al) => css(mx(A.tone(r), mx('k', A.hz, .25), .5), al);
      const n = Math.max(3, Math.round(P / sc / 210)), slot = P / n;
      for (let j = -1; j < c.width / slot + 1; j++) { const jm = ((j % n) + n) % n, r = hs(jm, 31); if (r < .25) continue; const px = (j + .2 + .6 * hs(jm, 32)) * slot, big = r > .8, it = rs[big ? Math.floor(hs(jm, 33) * 4) : 4 + Math.floor(hs(jm, 33) * 4)], z = sc * (big ? .5 : 1.25) * it[2];
        x.fillStyle = css(mx('k', A.hz, .2), .3); ell(x, px, bh + 6 * sc, (40 + r * 40) * sc, (14 + r * 14) * sc); prop(x, it[0], px, bh + (big ? 30 : 4) * sc, z, jm * 5 + it[1], T); } }
    const o = (camX * par * sc) % q.P; return -(o < 0 ? o + q.P : o);
  }

  /* ---- the Trail Truck (body units: origin the body's centre, wheels at (+-37, 26), y down): an open safari truck, so the
     driver's head and shoulders stand out above the doors. What is drawn before hcHead is the back layer, the rest the front
     layer (62-hill.js hcBody cuts them apart and seats the animated pet between) ---- */
  function jeep(x, paint) {
    const hi = css(mx(paint, 'w', .42)), lo = css(mx(paint, 'k', .4)), edge = css(mx(paint, 'k', .62)), gb = lg(x, 0, -32, 0, 6, [0, hi, .3, css(paint), 1, lo]), k2 = hcC('k2');
    x.lineCap = x.lineJoin = 'round';
    // the far roll bar, the frame, the shock absorbers, the spare wheel
    x.strokeStyle = css(mx('k2', 'e3', .4)); x.lineWidth = 4.4; x.beginPath(); x.moveTo(-17, -30); x.lineTo(-12, -62); x.lineTo(10, -63); x.stroke();
    for (const wx of [-37, 37]) { x.strokeStyle = hcC('e3'); x.lineWidth = 5; x.beginPath(); x.moveTo(wx * .78, 0); x.lineTo(wx * .96, 17); x.stroke(); x.strokeStyle = hcC('y2'); x.lineWidth = 1.8; x.beginPath(); for (let i = 0; i <= 5; i++) x.lineTo(wx * (.78 + i * .036) + (i % 2 ? 3.4 : -3.4), i * 3.4); x.stroke(); }
    x.fillStyle = k2; rrect(x, -54, -1, 110, 10, 4);
    x.fillStyle = hcC('k'); ell(x, -65, -15, 14, 14); x.fillStyle = k2; ell(x, -65, -15, 10.4, 10.4); x.fillStyle = css(mx(paint, 'k', .2)); ell(x, -65, -15, 4.6, 4.6);
    // the tub
    x.beginPath(); x.moveTo(-60, 3); x.lineTo(-60, -21); x.quadraticCurveTo(-60, -28, -53, -28); x.lineTo(30, -28); x.lineTo(57, -24); x.quadraticCurveTo(65, -22, 65, -13); x.lineTo(65, 3); x.closePath(); x.fillStyle = gb; x.fill(); x.strokeStyle = edge; x.lineWidth = 2; x.stroke();
    // the seat behind the driver
    x.fillStyle = hcC('n3'); rrect(x, -18, -52, 13, 30, 5); x.fillStyle = hcC('n2'); rrect(x, -16, -50, 6, 24, 3);
    hcHead(x, 5, -38, 13, paint);
    // the door over the driver's lap, its rail, seam and handle
    x.beginPath(); x.moveTo(-23, -30); x.lineTo(31, -30); x.lineTo(31, 3); x.lineTo(-23, 3); x.closePath(); x.fillStyle = gb; x.fill();
    x.fillStyle = hi; rrect(x, -25, -32.5, 58, 4.4, 2.2); x.strokeStyle = edge; x.lineWidth = 1.3; x.beginPath(); x.moveTo(-21.5, -27); x.lineTo(-21.5, 0); x.moveTo(29.5, -27); x.lineTo(29.5, 0); x.stroke(); x.fillStyle = hcC('e1'); rrect(x, 17, -22, 8, 3, 1.5);
    // a star on the door, stripes on the tub
    x.fillStyle = css('w', .92); ell(x, 3, -13, 9.4, 9.4); x.fillStyle = css(mx(paint, 'k', .15)); x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 3 : 7; x.lineTo(3 + Math.cos(a) * q, -13 + Math.sin(a) * q); } x.fill();
    x.fillStyle = css('w', .5); rrect(x, -55, -24, 28, 2.6, 1.3); rrect(x, 36, -22, 20, 2.6, 1.3); x.fillStyle = css(mx(paint, 'k', .5), .5); rrect(x, -58, -4, 121, 6, 3);
    // the windscreen and the near roll bar with its brace
    x.strokeStyle = hcA('c1', .75); x.lineWidth = 3.4; x.beginPath(); x.moveTo(33.5, -31); x.lineTo(27.5, -57); x.stroke(); x.strokeStyle = k2; x.lineWidth = 3; x.beginPath(); x.moveTo(36, -30); x.lineTo(29.6, -59); x.lineTo(26, -59); x.stroke();
    x.lineWidth = 5; x.beginPath(); x.moveTo(-27, -30); x.lineTo(-21, -65); x.lineTo(-14, -66); x.moveTo(-22, -58); x.lineTo(-45, -29); x.stroke(); x.strokeStyle = hcC('e3'); x.lineWidth = 1.4; x.beginPath(); x.moveTo(-25.6, -34); x.lineTo(-20.4, -63); x.stroke();
    // wheel arches, bumpers, lights, the exhaust
    x.strokeStyle = k2; x.lineWidth = 5.4; for (const wx of [-37, 37]) { x.beginPath(); x.arc(wx, 26, 26.4, Math.PI * 1.13, Math.PI * 1.87); x.stroke(); }
    x.fillStyle = hcC('e1'); rrect(x, 62, -9, 9, 11, 3.4); rrect(x, -68, -7, 9, 9, 3); x.fillStyle = hcC('e3'); rrect(x, 62, -2, 9, 4, 2); rrect(x, -68, -1, 9, 3, 1.5); x.fillStyle = hcC('e2'); rrect(x, -73, 3, 11, 4, 2);
    x.fillStyle = rg(x, 64, -18, 0, 13, [0, hcA('y1', .7), 1, hcA('y1', 0)]); x.fillRect(51, -31, 26, 26); x.fillStyle = hcC('y1'); rrect(x, 60, -22, 6.4, 8.4, 3); x.fillStyle = hcC('w'); ell(x, 63.6, -19.4, 1.6, 2); x.fillStyle = hcC('r'); rrect(x, -62, -23, 3.6, 8, 1.6);
    x.lineCap = x.lineJoin = 'butt';
  }
  /* ---- bits: shaped and lit, made once per kind, colour and screen (R.spr), 48 px, stamped by the frame ---- */
  function bit(R, kind, c0) {
    const k = '.b' + kind + c0; if (R.spr[k]) return R.spr[k];
    const c = can(48, 48), x = c.getContext('2d'), col0 = R.A ? R.A.tone(c0) : tri(c0), m = 24, li = css(mx(col0, 'w', .55)), dk = css(mx(col0, 'k', .35));
    if (kind == 'puff') { x.fillStyle = rg(x, m, m, 2, 23, [0, css(mx(col0, 'w', .25), .95), .55, css(col0, .7), 1, css(col0, 0)]); x.fillRect(0, 0, 48, 48); x.fillStyle = rg(x, m + 6, m - 7, 0, 12, [0, css('w', .5), 1, css('w', 0)]); x.fillRect(0, 0, 48, 48); }
    else if (kind == 'glow') { x.fillStyle = rg(x, m, m, 0, 24, [0, css(mx(col0, 'w', .5), .9), .4, css(col0, .45), 1, css(col0, 0)]); x.fillRect(0, 0, 48, 48); }
    else if (kind == 'clod') { x.fillStyle = dk; poly(x, [8, 26, 12, 12, 24, 6, 37, 11, 42, 25, 34, 40, 16, 40]); x.fillStyle = css(col0); poly(x, [14, 24, 17, 13, 25, 9, 36, 13, 39, 24, 32, 35, 20, 34]); x.fillStyle = li; poly(x, [25, 10, 35, 14, 37, 21, 29, 17]); }
    else if (kind == 'drop') { x.fillStyle = dk; x.beginPath(); x.moveTo(24, 4); x.quadraticCurveTo(40, 26, 24, 44); x.quadraticCurveTo(8, 26, 24, 4); x.fill(); x.fillStyle = css(col0); x.beginPath(); x.moveTo(24, 8); x.quadraticCurveTo(37, 26, 24, 41); x.quadraticCurveTo(12, 27, 24, 8); x.fill(); x.fillStyle = css('w', .8); ell(x, 28, 24, 3, 6, -.3); }
    else if (kind == 'spark') { x.fillStyle = rg(x, m, m, 0, 22, [0, css(col0, .8), 1, css(col0, 0)]); x.fillRect(0, 0, 48, 48); x.fillStyle = css(mx(col0, 'w', .7)); poly(x, [24, 5, 27.6, 20.4, 43, 24, 27.6, 27.6, 24, 43, 20.4, 27.6, 5, 24, 20.4, 20.4]); }
    else if (kind == 'flake') { x.strokeStyle = css('w'); x.lineWidth = 3.4; x.lineCap = 'round'; x.beginPath(); for (let a = 0; a < 3; a++) { const an = a * 1.047; x.moveTo(m - Math.cos(an) * 16, m - Math.sin(an) * 16); x.lineTo(m + Math.cos(an) * 16, m + Math.sin(an) * 16); } x.stroke(); x.fillStyle = css('c1'); ell(x, m, m, 4, 4); }
    else if (kind == 'blade') { x.fillStyle = dk; x.beginPath(); x.moveTo(8, 40); x.quadraticCurveTo(14, 12, 40, 6); x.quadraticCurveTo(30, 28, 8, 40); x.fill(); x.fillStyle = css(col0); x.beginPath(); x.moveTo(11, 37); x.quadraticCurveTo(17, 16, 37, 9); x.quadraticCurveTo(25, 24, 11, 37); x.fill(); }
    else if (kind == 'ring') { x.strokeStyle = css(col0, .9); x.lineWidth = 3; x.beginPath(); x.arc(m, m, 18, 0, TAU); x.stroke(); x.fillStyle = css(col0, .25); ell(x, m, m, 18, 18); x.fillStyle = css('w', .85); ell(x, 31, 16, 3.6, 5.4, .6); }
    else { x.fillStyle = dk; ell(x, m, m, 20, 20); x.fillStyle = css(col0); ell(x, m + 1.4, m - 1.4, 17, 17); x.fillStyle = li; ell(x, m + 6, m - 7, 6, 4, .6); }
    return R.spr[k] = c;
  }
  // a bit at about px pixels across, copied 1:1: a scaled copy costs a software canvas far more, so each kind and colour is kept
  // at a few sizes (made when first asked for)
  const BSZ = [6, 9, 12, 16, 22, 30, 40, 54, 72, 96, 128];
  function bitAt(R, kind, c0, px) {
    let n = 0; while (n < BSZ.length - 1 && BSZ[n] < px) n++;
    const k = '.B' + kind + c0 + n; if (R.spr[k]) return R.spr[k];
    const z = BSZ[n], c = can(z, z), x = c.getContext('2d'); x.drawImage(bit(R, kind, c0), 0, 0, z, z);
    return R.spr[k] = c;
  }
  // a sprite squeezed sideways in 6 steps (a turning bolt), each step its own picture
  function turn(R, kind, w, h, i) {
    const k = 'T' + kind + i; if (R.spr[k]) return R.spr[k];
    const b = spr(R, kind, w, h), u = [1, .86, .62, .36, .62, .86][i], c = can(Math.max(2, b.width * u), b.height); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
    return R.spr[k] = c;
  }
  // a five-pointed star path
  const starPath = (x, px, py, r, r2 = r * .46) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r2 : r; x.lineTo(px + Math.cos(a) * q, py + Math.sin(a) * q); } x.closePath(); };
  /* ---- pick-ups and road signs (sprites, s pixels a unit) ---- */
  const SPR = {
    // a bolt: a gold nut with a bevel, a glint and a soft glow behind it (40 x 40 units)
    nut(x, w, h, s) { const m = w / 2; x.fillStyle = rg(x, m, m, 4 * s, 20 * s, [0, css('y1', .6), 1, css('y1', 0)]); x.fillRect(0, 0, w, h); const hex = r => { x.beginPath(); for (let q = 0; q < 6; q++) { const a = q * 1.0472 + .5236; x.lineTo(m + Math.cos(a) * r, m + Math.sin(a) * r); } x.closePath(); x.fill(); };
      x.fillStyle = css('y3'); hex(13 * s); x.fillStyle = lg(x, 0, m - 12 * s, 0, m + 12 * s, [0, css('y1'), .5, css('y'), 1, css('y2')]); hex(11 * s); x.fillStyle = css('y3'); ell(x, m, m, 5.4 * s, 5.4 * s); x.fillStyle = css(mx('y3', 'k', .4)); ell(x, m + .6 * s, m + .8 * s, 3.8 * s, 3.8 * s); x.fillStyle = css('w', .9); ell(x, m - 5.4 * s, m - 6 * s, 3 * s, 1.6 * s, -.6); },
    // a fuel can (60 x 60 units)
    can(x, w, h, s) { const m = w / 2; x.fillStyle = rg(x, m, m, 6 * s, 30 * s, [0, css('y1', .55), 1, css('y1', 0)]); x.fillRect(0, 0, w, h); x.strokeStyle = css('r3'); x.lineWidth = 3.6 * s; x.lineJoin = 'round'; x.beginPath(); x.moveTo(m - 8 * s, m - 14 * s); x.lineTo(m - 8 * s, m - 21 * s); x.lineTo(m + 4 * s, m - 21 * s); x.lineTo(m + 4 * s, m - 14 * s); x.stroke();
      x.fillStyle = css('e2'); rrect(x, m + 7 * s, m - 20 * s, 7 * s, 8 * s, 2 * s); x.fillStyle = css('r3'); rrect(x, m - 15 * s, m - 15 * s, 30 * s, 34 * s, 5 * s); x.fillStyle = lg(x, m - 13 * s, 0, m + 13 * s, 0, [0, css('r2'), .55, css('r'), 1, css('r1')]); rrect(x, m - 13 * s, m - 13 * s, 26 * s, 30 * s, 4 * s);
      x.fillStyle = css('y'); x.beginPath(); x.moveTo(m, m - 8 * s); x.quadraticCurveTo(m + 9 * s, m + 4 * s, m, m + 11 * s); x.quadraticCurveTo(m - 9 * s, m + 4 * s, m, m - 8 * s); x.fill(); x.fillStyle = css('w', .7); rrect(x, m + 6 * s, m - 10 * s, 3 * s, 12 * s, 1.5 * s); },
    // the hidden star (60 x 60 units)
    star(x, w, h, s) { const m = w / 2; x.fillStyle = rg(x, m, m, 5 * s, 30 * s, [0, css('y1', .8), 1, css('y1', 0)]); x.fillRect(0, 0, w, h); x.fillStyle = css('y3'); starPath(x, m, m + s, 21 * s); x.fill(); x.fillStyle = lg(x, 0, m - 18 * s, 0, m + 16 * s, [0, css('y1'), .6, css('y'), 1, css('y2')]); starPath(x, m, m, 18 * s); x.fill(); x.fillStyle = css('w', .75); ell(x, m - 5 * s, m - 6 * s, 4 * s, 2.2 * s, -.6); },
    // the finish: two striped posts and a chequered banner with its board (150 x 220 units)
    gate(x, w, h, s) { const px = w / 2, ht = 160 * s; for (const d of [-56, 48]) { x.fillStyle = css('e1'); rrect(x, px + d * s, h - ht, 9 * s, ht, 3 * s); x.fillStyle = css('r'); for (let q = 0; q < 6; q++) x.fillRect(px + d * s, h - ht + (8 + q * 26) * s, 9 * s, 12 * s); x.fillStyle = css('k', .2); x.fillRect(px + d * s, h - ht, 3 * s, ht); x.fillStyle = css('y'); ell(x, px + (d + 4.5) * s, h - ht - 3 * s, 6 * s, 6 * s); }
      for (let r = 0; r < 3; r++) for (let q = 0; q < 12; q++) { x.fillStyle = css((r + q) % 2 ? 'k' : 'w'); x.fillRect(px - 56 * s + q * 9.4 * s, h - ht + (4 + r * 9) * s, 9.5 * s, 9.2 * s); }
      x.fillStyle = css('r3'); rrect(x, px - 50 * s, h - ht - 46 * s, 100 * s, 34 * s, 8 * s); x.fillStyle = css('r'); rrect(x, px - 48 * s, h - ht - 45 * s, 96 * s, 29 * s, 7 * s); x.fillStyle = css('w'); x.font = `bold ${19 * s}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FINISH', px, h - ht - 30 * s); },
    // the lookout's sign on its post (130 x 130 units); on: reached
    sign(x, w, h, s, on) { const px = w / 2; x.fillStyle = css('n3'); rrect(x, px - 5 * s, h - 78 * s, 10 * s, 78 * s, 2 * s); x.fillStyle = css('n1'); x.fillRect(px + s, h - 76 * s, 2.4 * s, 74 * s); x.fillStyle = css(on ? 'g3' : 'b3'); rrect(x, px - 56 * s, h - 121 * s, 112 * s, 50 * s, 10 * s); x.fillStyle = css(on ? 'g2' : 'b2'); rrect(x, px - 54 * s, h - 120 * s, 108 * s, 44 * s, 9 * s);
      x.strokeStyle = css('w', .7); x.lineWidth = 1.6 * s; x.strokeRect(px - 49 * s, h - 115 * s, 98 * s, 34 * s); x.fillStyle = css('w'); x.font = `bold ${17 * s}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LOOKOUT', px, h - 97 * s); },
    // HERO2: the "let go of the gas" sign before a jump (110 x 150 units): a yellow diamond on its post; in it the round green gas
    // pedal with its arrow, in a red ring with a bar across it (not here). A picture, no words
    ease(x, w, h, s) { const px = w / 2, cy = h - 98 * s, r = 46 * s; x.fillStyle = css('k', .2); ell(x, px + 3 * s, h - 2 * s, 14 * s, 3 * s); x.fillStyle = css('n3'); rrect(x, px - 5 * s, h - 70 * s, 10 * s, 70 * s, 2 * s); x.fillStyle = css('n1'); x.fillRect(px + s, h - 68 * s, 2.4 * s, 66 * s);
      const dia = (q, c0) => { x.fillStyle = css(c0); x.beginPath(); x.moveTo(px, cy - q); x.lineTo(px + q, cy); x.lineTo(px, cy + q); x.lineTo(px - q, cy); x.closePath(); x.fill(); };
      x.lineJoin = 'round'; dia(r + 3 * s, 'k'); dia(r, 'y'); dia(r - 5 * s, 'y1');
      x.fillStyle = css('g3'); ell(x, px, cy + 1.5 * s, 21 * s, 21 * s); x.fillStyle = css('g'); ell(x, px, cy, 19 * s, 19 * s);
      x.strokeStyle = css('w'); x.lineWidth = 5.4 * s; x.lineCap = 'round'; x.beginPath(); x.moveTo(px - 5 * s, cy - 9 * s); x.lineTo(px + 5 * s, cy); x.lineTo(px - 5 * s, cy + 9 * s); x.stroke();
      x.strokeStyle = css('r'); x.lineWidth = 6.5 * s; x.beginPath(); x.arc(px, cy, 27 * s, 0, 7); x.stroke(); x.beginPath(); x.moveTo(px - 19 * s, cy + 19 * s); x.lineTo(px + 19 * s, cy - 19 * s); x.stroke(); },
    // HERO-HILL-PLAY: the "full speed" sign before a jump (110 x 150 units): a green disc on its post; in it the round gas pedal
    // with its arrow, and a hidden star flying up over it. A picture, no words
    gosign(x, w, h, s) { const px = w / 2, cy = h - 98 * s; x.fillStyle = css('k', .2); ell(x, px + 3 * s, h - 2 * s, 14 * s, 3 * s); x.fillStyle = css('n3'); rrect(x, px - 5 * s, h - 70 * s, 10 * s, 70 * s, 2 * s); x.fillStyle = css('n1'); x.fillRect(px + s, h - 68 * s, 2.4 * s, 66 * s);
      x.fillStyle = css('k'); ell(x, px, cy, 47 * s, 47 * s); x.fillStyle = css('w'); ell(x, px, cy, 44 * s, 44 * s); x.fillStyle = css('g2'); ell(x, px, cy, 39 * s, 39 * s);
      x.fillStyle = css('g3'); ell(x, px - 6 * s, cy + 11.5 * s, 21 * s, 21 * s); x.fillStyle = css('g'); ell(x, px - 6 * s, cy + 10 * s, 19 * s, 19 * s);
      x.strokeStyle = css('w'); x.lineWidth = 5.4 * s; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(px - 11 * s, cy + 1 * s); x.lineTo(px - 1 * s, cy + 10 * s); x.lineTo(px - 11 * s, cy + 19 * s); x.stroke();
      x.strokeStyle = css('w', .85); x.lineWidth = 3.4 * s; x.beginPath(); x.moveTo(px + 2 * s, cy - 8 * s); x.quadraticCurveTo(px + 10 * s, cy - 20 * s, px + 20 * s, cy - 22 * s); x.stroke();
      x.fillStyle = css('y'); x.strokeStyle = css('y3'); x.lineWidth = 1.6 * s; x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 5.4 : 12) * s; x.lineTo(px + 22 * s + Math.cos(a) * q, cy - 22 * s + Math.sin(a) * q); } x.closePath(); x.fill(); x.stroke(); },
  };
  const spr = (R, kind, w, h, o) => { const k = 's' + kind + (o ? 1 : 0); if (R.spr[k]) return R.spr[k]; const c = can(w * R.sc, h * R.sc); SPR[kind](c.getContext('2d'), c.width, c.height, R.sc, o); return R.spr[k] = c; };
  // a flag on its pole at (px, py): the cloth waves (t: seconds; 0 keeps it still), a label above it
  function flag(x, px, py, sc, c0, lab, t) {
    x.fillStyle = css('k', .2); ell(x, px + 3 * sc, py, 12 * sc, 3 * sc); x.fillStyle = css('e1'); rrect(x, px - 2.4 * sc, py - 94 * sc, 4.8 * sc, 94 * sc, 2 * sc); x.fillStyle = css('e3'); x.fillRect(px - 2.4 * sc, py - 92 * sc, 1.6 * sc, 92 * sc); x.fillStyle = css('y'); ell(x, px, py - 96 * sc, 4 * sc, 4 * sc);
    const wv = u => Math.sin(u * 5 - t * 6) * 3.4 * sc * u, top = [], botm = []; for (let i = 0; i <= 6; i++) { const u = i / 6; top.push(px + 2 * sc + u * 44 * sc, py - 92 * sc + u * 7 * sc + wv(u)); botm.push(px + 2 * sc + u * 44 * sc, py - 62 * sc - u * 7 * sc + wv(u)); }
    x.fillStyle = css(c0); x.beginPath(); for (let i = 0; i < 14; i += 2) x.lineTo(top[i], top[i + 1]); for (let i = 12; i >= 0; i -= 2) x.lineTo(botm[i], botm[i + 1]); x.fill();
    x.fillStyle = css(mx(c0, 'k', .25), .6); x.beginPath(); for (let i = 0; i < 14; i += 2) x.lineTo(top[i], (top[i + 1] + botm[i + 1]) / 2 + 3 * sc); for (let i = 12; i >= 0; i -= 2) x.lineTo(botm[i], botm[i + 1]); x.fill();
    if (lab) { x.fillStyle = css('w'); x.strokeStyle = css('k'); x.lineWidth = 3.4 * sc; x.lineJoin = 'round'; x.font = `bold ${15 * sc}px sans-serif`; x.strokeText(lab, px + 22 * sc, py - 108 * sc); x.fillText(lab, px + 22 * sc, py - 108 * sc); }
  }
  // the speedometer's dial (a half disc, r pixels): glass, ticks, a green-to-red band
  function dial(R, r) {
    const k = 'dial' + Math.round(r); if (R.spr[k]) return R.spr[k];
    const c = can(r * 2 + 8, r + 8), x = c.getContext('2d'), m = r + 4, y = r + 4;
    x.fillStyle = css('k', .78); x.beginPath(); x.arc(m, y, r, Math.PI, 0); x.fill(); x.fillStyle = lg(x, 0, y - r, 0, y, [0, css('w', .16), 1, css('w', 0)]); x.beginPath(); x.arc(m, y, r * .94, Math.PI, 0); x.fill();
    x.lineWidth = r * .1; for (let i = 0; i < 24; i++) { const a0 = Math.PI + i / 24 * Math.PI, u = i / 23; x.strokeStyle = css(mx(mx('g', 'y', Math.min(1, u * 2)), 'r', Math.max(0, u * 2 - 1)), .5); x.beginPath(); x.arc(m, y, r * .84, a0 + .01, a0 + Math.PI / 24 - .01); x.stroke(); }
    return R.spr[k] = c;
  }

  /* ---- the menu's and the garage's pictures ---- */
  // a stage's picture: its world in its weather, the stage's own hills as the road, water in its gaps, the flag at the end
  function stage(c, wi, st) {
    const x = c.getContext && c.getContext('2d'); if (!x) return;
    const W = c.width, Hh = c.height, C = hcCourse(st, wi), Wd = HCW[wi], A = scene(wi, st[4]), N = 80, ys = [];
    thumb(c, wi, { wx: st[4], road: false, zoom: 420, up: .2, dx: wi * 60 });
    for (let i = 0; i <= N; i++) ys.push(hcH(C, C.fin * i / N)); const lo = Math.min(...ys), hi = Math.max(...ys, lo + 80), Y = v => Hh * (.84 - (v - lo) / (hi - lo) * .4), X = i => W * (.04 + .92 * i / N), u = Hh / 150;
    x.beginPath(); x.moveTo(0, Hh); x.lineTo(0, Y(ys[0])); for (let i = 0; i <= N; i++) x.lineTo(X(i), Y(ys[i])); x.lineTo(W, Y(ys[N])); x.lineTo(W, Hh); x.closePath(); x.fillStyle = lg(x, 0, Hh * .4, 0, Hh, [0, css(A.tone(Wd.dirt)), 1, css(mx(A.tone(Wd.dirt), 'k', .45))]); x.fill();
    for (const p of C.pits) { const a = W * (.04 + .92 * p.x0 / C.fin), b = W * (.04 + .92 * p.x1 / C.fin); x.fillStyle = css(A.tone(Wd.pit == 'lava' ? 'o' : Wd.pit == 'crater' ? 'k2' : 'c')); x.fillRect(a, Y(p.y) + 5 * u, Math.max(3 * u, b - a), Hh); }
    x.lineJoin = x.lineCap = 'round'; for (const [w, cc, dy] of [[9 * u, css(mx(A.tone(Wd.top2), 'k', .15)), 4 * u], [7 * u, css(A.tone(Wd.top)), 0], [1.6 * u, css(mx(A.tone(Wd.top), 'w', .5)), -2.6 * u]]) { x.lineWidth = w; x.strokeStyle = cc; x.beginPath(); x.moveTo(-9, Y(ys[0]) + dy);
      for (let i = 0; i <= N; i++) { const pit = C.fl[hcIx(C, C.fin * i / N)] & 1; pit ? x.moveTo(X(i + 1), Y(ys[Math.min(N, i + 1)]) + dy) : x.lineTo(X(i), Y(ys[i]) + dy); } x.lineTo(W + 9, Y(ys[N]) + dy); x.stroke(); }
    const fx = X(N) - 5 * u, fy = Y(ys[N]) - 3 * u; x.fillStyle = css('e1'); x.fillRect(fx - u, fy - 34 * u, 2.6 * u, 34 * u); for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { x.fillStyle = css((r + q) % 2 ? 'k' : 'w'); x.fillRect(fx - u - (q + 1) * 5 * u, fy - 34 * u + r * 5 * u, 5 * u, 5 * u); }
    if (A.tint && A.dark) { x.fillStyle = css(A.tint[0], .2); x.fillRect(0, 0, W, Hh); }
  }
  // the garage: a workshop with a window, lamps, a pegboard of tools, tyres, a tool chest and a lift. Returns where the vehicle
  // stands: {x, y (the wheels' ground line), s (pixels a unit)}
  function shop(c) {
    const x = c.getContext('2d'), W = c.width, Hh = c.height, u = Hh / 300, fy = Hh * .74, wall = mx('b3', 'k', .42), cx = W / 2;
    x.fillStyle = lg(x, 0, 0, 0, fy, [0, css(mx(wall, 'k', .35)), 1, css(mx(wall, 'v2', .2))]); x.fillRect(0, 0, W, fy);
    x.fillStyle = css('k', .12); for (let px = 0; px < W; px += 26 * u) x.fillRect(px, 0, 2 * u, fy); x.fillStyle = css(mx(wall, 'w', .2)); x.fillRect(0, fy - 34 * u, W, 5 * u); x.fillStyle = css(mx(wall, 'k', .3)); x.fillRect(0, fy - 29 * u, W, 29 * u);
    // the window: the meadow outside
    { const wx0 = W * .06, wy0 = 44 * u, ww = Math.min(W * .26, 190 * u), wh = 104 * u; x.fillStyle = css('e3'); rrect(x, wx0 - 6 * u, wy0 - 6 * u, ww + 12 * u, wh + 12 * u, 10 * u); x.save(); x.beginPath(); x.rect(wx0, wy0, ww, wh); x.clip();
      x.fillStyle = lg(x, 0, wy0, 0, wy0 + wh, [0, css('b1'), 1, css('sc-sky-1')]); x.fillRect(wx0, wy0, ww, wh); x.fillStyle = rg(x, wx0 + ww * .74, wy0 + wh * .3, 0, 40 * u, [0, css('w'), .3, css('y1'), 1, css('y1', 0)]); x.fillRect(wx0, wy0, ww, wh);
      for (const [cc, yy, a, f] of [[mx('b2', 'sc-sky', .5), .62, 22, .05], ['g2', .76, 16, .034], ['g', .88, 10, .05]]) { x.fillStyle = css(cc); x.beginPath(); x.moveTo(wx0, wy0 + wh); for (let px = 0; px <= ww; px += 4) x.lineTo(wx0 + px, wy0 + wh * yy - Math.abs(Math.sin(px / u * f + yy * 9)) * a * u); x.lineTo(wx0 + ww, wy0 + wh); x.fill(); } x.restore();
      x.fillStyle = css('e3'); x.fillRect(wx0 + ww / 2 - 2 * u, wy0, 4 * u, wh); x.fillRect(wx0, wy0 + wh / 2 - 2 * u, ww, 4 * u); x.fillStyle = css('w', .1); poly(x, [wx0, wy0 + wh, wx0 + ww, wy0 + wh, wx0 + ww + 120 * u, fy + 60 * u, wx0 + 60 * u, fy + 60 * u]); }
    // the pegboard with tools, a shelf of cans
    { const bx = W * .7, by = 40 * u, bw = Math.min(W * .25, 190 * u), bh = 96 * u, T = r => css(r); x.fillStyle = css('n3'); rrect(x, bx - 4 * u, by - 4 * u, bw + 8 * u, bh + 8 * u, 6 * u); x.fillStyle = css('n1'); rrect(x, bx, by, bw, bh, 4 * u); x.fillStyle = css('n2'); for (let a = 0; a < bw / (12 * u) - 1; a++) for (let b = 0; b < 7; b++) ell(x, bx + (a + .8) * 12 * u, by + (b + .7) * 12.6 * u, 1.3 * u, 1.3 * u);
      x.lineCap = 'round'; x.strokeStyle = T('e2'); x.lineWidth = 6 * u; x.beginPath(); x.moveTo(bx + bw * .16, by + 22 * u); x.lineTo(bx + bw * .16, by + 70 * u); x.stroke(); x.fillStyle = T('e1'); ell(x, bx + bw * .16, by + 18 * u, 9 * u, 9 * u); x.fillStyle = css('n1'); ell(x, bx + bw * .16, by + 14 * u, 4 * u, 5 * u);
      x.strokeStyle = T('n3'); x.lineWidth = 5 * u; x.beginPath(); x.moveTo(bx + bw * .42, by + 34 * u); x.lineTo(bx + bw * .42, by + 78 * u); x.stroke(); x.fillStyle = T('e3'); rrect(x, bx + bw * .42 - 15 * u, by + 16 * u, 30 * u, 16 * u, 3 * u); x.fillStyle = T('e1'); rrect(x, bx + bw * .42 - 15 * u, by + 16 * u, 30 * u, 5 * u, 2 * u);
      x.strokeStyle = T('r'); x.lineWidth = 7 * u; x.beginPath(); x.moveTo(bx + bw * .66, by + 46 * u); x.lineTo(bx + bw * .66, by + 78 * u); x.stroke(); x.strokeStyle = T('e1'); x.lineWidth = 3.4 * u; x.beginPath(); x.moveTo(bx + bw * .66, by + 14 * u); x.lineTo(bx + bw * .66, by + 46 * u); x.stroke();
      x.strokeStyle = T('y2'); x.lineWidth = 4 * u; x.beginPath(); x.arc(bx + bw * .86, by + 40 * u, 16 * u, 0, TAU); x.stroke();
      const sy = by + bh + 34 * u; x.fillStyle = css('n3'); rrect(x, bx - 8 * u, sy, bw + 16 * u, 6 * u, 2 * u); ['r', 'b', 'y', 'g'].forEach((cc, i) => { const px = bx + (i + .3) * bw / 4.2; x.fillStyle = css(cc + '2'); rrect(x, px, sy - 24 * u, 18 * u, 24 * u, 3 * u); x.fillStyle = css(cc); rrect(x, px + 9 * u, sy - 24 * u, 9 * u, 24 * u, 3 * u); x.fillStyle = css('w', .8); x.fillRect(px + 3 * u, sy - 15 * u, 12 * u, 6 * u); }); }
    // the floor: polished concrete, the lamps' pools of light
    x.fillStyle = lg(x, 0, fy, 0, Hh, [0, css(mx('e3', 'k', .25)), 1, css(mx('e2', 'b3', .3))]); x.fillRect(0, fy, W, Hh - fy); x.strokeStyle = css('k', .14); x.lineWidth = 1.6 * u; x.beginPath(); for (let i = -8; i <= 8; i++) { x.moveTo(cx + i * 46 * u, fy); x.lineTo(cx + i * 120 * u, Hh); } x.moveTo(0, fy + (Hh - fy) * .42); x.lineTo(W, fy + (Hh - fy) * .42); x.stroke();
    for (const lx of [.34, .66]) { const px = W * lx; x.fillStyle = lg(x, 0, 30 * u, 0, fy + 30 * u, [0, css('y1', .3), 1, css('y1', 0)]); poly(x, [px - 14 * u, 30 * u, px + 14 * u, 30 * u, px + 120 * u, fy + 30 * u, px - 120 * u, fy + 30 * u]); x.fillStyle = css('y1', .13); ell(x, px, fy + 22 * u, 130 * u, 18 * u);
      x.strokeStyle = css('k'); x.lineWidth = 2 * u; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 16 * u); x.stroke(); x.fillStyle = css('e3'); poly(x, [px - 18 * u, 32 * u, px - 8 * u, 15 * u, px + 8 * u, 15 * u, px + 18 * u, 32 * u]); x.fillStyle = css('y1'); ell(x, px, 32 * u, 13 * u, 4 * u); }
    // the bunting
    x.strokeStyle = css('k', .5); x.lineWidth = 1.4 * u; x.beginPath(); x.moveTo(0, 6 * u); x.quadraticCurveTo(cx, 34 * u, W, 6 * u); x.stroke(); for (let i = 1; i < 16; i++) { const t = i / 16, px = t * W, py = 6 * u + 28 * u * (1 - (2 * t - 1) * (2 * t - 1)) * .98; x.fillStyle = css(['r', 'y', 'b', 'g', 'o'][i % 5]); poly(x, [px - 8 * u, py, px + 8 * u, py, px, py + 15 * u]); }
    // the lift: a striped deck on scissor legs
    const lw = Math.min(W * .5, 330 * u), ly = fy + 18 * u; x.fillStyle = css('k', .32); ell(x, cx, ly + 24 * u, lw * .6, 13 * u);
    x.strokeStyle = css('e3'); x.lineWidth = 7 * u; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - lw * .34, ly + 20 * u); x.lineTo(cx + lw * .34, ly - 2 * u); x.moveTo(cx + lw * .34, ly + 20 * u); x.lineTo(cx - lw * .34, ly - 2 * u); x.stroke(); x.fillStyle = css('e1'); ell(x, cx, ly + 9 * u, 5 * u, 5 * u);
    x.fillStyle = css('k2'); rrect(x, cx - lw / 2, ly - 12 * u, lw, 13 * u, 4 * u); x.save(); x.beginPath(); x.rect(cx - lw / 2 + 2 * u, ly - 10 * u, lw - 4 * u, 5 * u); x.clip(); for (let px = -lw / 2; px < lw / 2 + 20 * u; px += 20 * u) { x.fillStyle = css('y'); poly(x, [cx + px, ly - 10 * u, cx + px + 10 * u, ly - 10 * u, cx + px + 4 * u, ly - 5 * u, cx + px - 6 * u, ly - 5 * u]); } x.restore();
    x.fillStyle = css('w', .2); x.fillRect(cx - lw / 2 + 6 * u, ly - 12 * u, lw - 12 * u, 1.6 * u);
    // tyres, a tool chest, a cone
    const T = (r, al) => css(r, al); PR.tyres(x, W * .1, Hh - 14 * u, u * 1.5, 3, T); PR.tyres(x, W * .17, Hh - 6 * u, u * 1.5, 9, T); PR.tcone(x, W * .27, Hh - 20 * u, u * 1.4, 1, T);
    { const tx = W * .86, ty = Hh - 12 * u, tw = 74 * u, th = 76 * u; x.fillStyle = css('k', .3); ell(x, tx, ty + 2 * u, tw * .62, 8 * u); x.fillStyle = css('r3'); rrect(x, tx - tw / 2, ty - th, tw, th, 5 * u); x.fillStyle = css('r2'); rrect(x, tx - tw / 2 + 3 * u, ty - th + 3 * u, tw - 6 * u, th - 10 * u, 4 * u);
      for (let i = 0; i < 4; i++) { x.fillStyle = css('r'); rrect(x, tx - tw / 2 + 6 * u, ty - th + (7 + i * 16) * u, tw - 12 * u, 12 * u, 2 * u); x.fillStyle = css('e1'); rrect(x, tx - 12 * u, ty - th + (11 + i * 16) * u, 24 * u, 3.4 * u, 1.6 * u); } x.fillStyle = css('k'); ell(x, tx - tw * .32, ty, 5 * u, 5 * u); ell(x, tx + tw * .32, ty, 5 * u, 5 * u); }
    return { x: cx, y: ly - 12 * u, s: u };
  }
  // a small stand for a vehicle's picture (the vehicle cards): a soft floor and a shadow
  function stand(x, w, h) { x.fillStyle = lg(x, 0, h * .55, 0, h, [0, css('sc-stone', 0), 1, css('sc-stone-2')]); x.fillRect(0, h * .55, w, h * .45); x.fillStyle = css('k', .18); ell(x, w / 2, h - 11 * h / 96, w * .36, 5 * h / 96); }
  return { scene, back, strip, build, rescale, clouds, sun: sunSpr, fore, tex, chunk, props, prop, jeep, bit, bitAt, turn, spr, flag, dial, thumb, stage, shop, stand, starPath, mx, css, tri, lg, rg, ell, rrect, poly, RS };
})();

/* ---------- 4x4 Hill Climb, HERO-HILL-PLAY (owner decision 2026-12-01: "Where's the gameplay?"): the driver who reads the road and the ghost ----------
   In the hillart part (tools/build.py), loaded with the Game Room beside 62-hill.js (games was over its 400 KB warning with these):
   hcBot      one step's pedals of a driver who reads the road; the tests drive every stage with it, the demo ghost is its drive
   hcGhost*   a stage's best drive kept as text (S.garage.gh), where it was at a time, the demo ghost, and its picture on the road
   Everything here is called only while a stage is driven or banked (hcStart, hcBank, hcDraw), never when 62-hill.js loads. */
/* ---- the rules (the numbers are in 62-hill.js: HC_TIP ... HC_GH_DT, and per help level in HC_AS) ----
   Air control: in the air Gas tips the nose down and Brake tips it up (HC_TIP). A flat landing after real air (both wheels down
   together, the car level with the ground: HC_FLAT) gives a short boost (HC_BOOST s); a landing more than HC_ROUGH rad off level
   wobbles (speed lost, up to HC_WOB of it); far off it flips, as before.
   Fuel: on a stage the tank holds HC_TANK s of gas (more with the tank upgrade), coasting burns none, cans refill it (a can may
   hang in the air on a line that needs speed, or sit low past a jump). An empty tank ends the drive at every help level.
   HERO-HILL-GAUGES: mistakes cost the truck, not fuel (the truck gauge, HC_HP below).
   Driving help softens, it does not drive: it levels the car only when it is more than its band off level (so a flat landing is
   always the child's own) and the pedals are let go, burns less fuel, and softens a rough landing.
   Stars: 1 the stage's goal, 2 its three hidden stars (low past a jump: ease off; high over one: full speed; at the lookout: stop),
   3 its target time. A ghost of the child's best drive on each stage (S.garage.gh) drives along. */
/* ---- the save (garageS in 62-hill.js) ----
   HERO-HILL-PLAY (owner decision 2026-12-01): the stars are won by skill now (1 the goal, 2 the three hidden stars, 3 the target
   time), so the two mission stars of an older save start again at zero. Nothing that was open closes: a stage that had any star
   keeps its first star, and the number of stars the save had is kept as a key (os) that opens what stars open (hcKey).
   sv 2 marks a save with the new stars. bt {stageId: best seconds}, gh {stageId: the best drive's ghost, hcGhostPack} */
// HERO-HILL-PLAY: a driver who reads the road, one step's pedals (H.gas, H.brake). It levels the car in the air for the ground it
// will land on, eases off when the nose lifts, and coasts down steep slopes when the tank is low. mode 'stars': it also slows
// before a low hidden star and stops at the lookout; mode 'race': it goes for the time. The tests drive every stage with it, and
// the demo ghost of a stage not yet won is its 'stars' drive (hcGhostDemo).
function hcBot(H,mode){const C=H.C,air=!H.w1.g&&!H.w2.g,cx=(H.w1.x+H.w2.x)/2,vx=(H.w1.x-H.w1.px)*120,av=hcAV(H)*120;
  let cap=1e9;
  if(mode!='race'){ // slow in good time: no faster than 0.8 of top speed from 45 m before (on the ground, no boost), then down to a crawl
    const pit=C.pits.some(p=>p.x0>cx-20&&p.x0<cx+HC_BOT_PIT);C.stars.forEach((q,k)=>{const m=q.x-cx;if(!pit&&!H.took.has('s'+k)&&q.hm<1&&m>-50&&m<1200)cap=Math.min(cap,H.maxV*.8,Math.sqrt(16900+1300*Math.max(0,m-300)))});
    if(!H.stopped)for(const z of C.looks){const m=(z.x0+z.x1)/2-cx;if(m>-40&&m<1200)cap=Math.min(cap,H.maxV*.8,m<400?Math.max(0,m*.7):Math.sqrt(78400+1300*(m-400)))}}
  if(air){ // where it comes down: the flight ahead in steps of 0.05 s
    const vy=((H.w1.y-H.w1.py)+(H.w2.y-H.w2.py))*60,g=HCW[H.wi].g*(H.ballT>0?.45:1)*(H.gm||1);let x=cx,y=(H.w1.y+H.w2.y)/2-H.R,t=0;
    while(t<3&&y>hcHL(C,x)){t+=.05;x=cx+vx*t;y=(H.w1.y+H.w2.y)/2-H.R+vy*t-g*t*t/2}
    const e=hcWrap(hcAng(H)-hcSlopeL(C,x,30))+av*.14,up=HC_TIP<0?e>.07:e<-.07,dn=HC_TIP<0?e<-.07:e>.07;H.gas=up&&H.fuel>0&&t>HC_BOT_LET;H.brake=dn}
  else{const err=hcWrap(hcAng(H)-hcSlopeL(C,cx,20)),low=H.fuel<35&&hcSlope(C,cx+30)<-.22&&vx>H.maxV*.6,wh=H.w1.g&&!H.w2.g&&err>.45; // wh: a wheelie
    H.gas=!wh&&vx<cap&&!low;H.brake=(wh&&err>.8)||(vx>cap+(cap<60?4:40)&&vx>0)}}
/* ---- HERO-HILL-PLAY: the ghost, the child's best drive on a stage as a faint car to race. A drive is recorded every HC_GH_DT s
   (H.rec: x, y, tilt of the car's middle) and kept as text, 5 characters a sample (x in steps of 3 px, y of 2 px, 64 tilts):
   about 0.6 KB a stage. hcGhostAt gives the place at a time, null once the ghost is at the flag. A stage of the first world not
   won yet shows a demo ghost instead: the stars drive of the driver who reads the road (hcBot), made when the stage starts. */
const HC_GC='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',HC_GD={};
// HERO-HILL-LONG (owner decision 2026-12-02, longer roads): a road longer than 420 m keeps a sample every k*0.15 s (H.gdt) and its
// places in steps of 3k px (k from the road's length, so 4095 steps reach past its flag); Green Meadow's base roads keep k=1 and their
// saved ghosts read as before
function hcGhostPack(rec,k=1){let s='';for(let i=0;i+2<rec.length;i+=3){const x=Math.max(0,Math.min(4095,Math.round(rec[i]/(3*k)))),y=Math.max(0,Math.min(4095,Math.round(rec[i+1]/2)+2048)),a=Math.max(0,Math.min(63,Math.round((hcWrap(rec[i+2])+Math.PI)/(2*Math.PI)*63)));
  s+=HC_GC[x>>6]+HC_GC[x&63]+HC_GC[y>>6]+HC_GC[y&63]+HC_GC[a]}return s}
function hcGhostAt(g,t,dt=HC_GH_DT){const n=g.length/5|0,f=t/dt,i=Math.floor(f),xu=3*Math.max(1,Math.round(dt/HC_GH_DT));if(!(i>=0)||i>=n-1)return null;
  const at=k=>{const o=k*5,c=j=>HC_GC.indexOf(g[o+j]);return[(c(0)*64+c(1))*xu,(c(2)*64+c(3)-2048)*2,c(4)/63*2*Math.PI-Math.PI]},a=at(i),b=at(i+1),u=f-i;
  return{x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,a:a[2]+hcWrap(b[2]-a[2])*u}}
function hcGhostDemo(wi,si,gv){const id=HC_ST[wi][si][0]+'~'+(gv|0);if(HC_GD[id])return HC_GD[id];const H=hcNew(wi,si,{rec:true,gv});let n=0;while(!H.over&&n++<24000){hcBot(H,'stars');hcStep(H,1/120)}return HC_GD[id]=hcGhostPack(H.rec,H.gdt/HC_GH_DT)}
// HERO-HILL-PLAY: the ghost: the car's own picture, faint, where the best drive was at this time (a small star over the demo ghost)
function hcGhostDraw(x,R,H,SX,SY,sc,left,right){const p=hcGhostAt(H.gho,H.t-(H.ghoDemo?H.t0:0),H.gdt);if(!p||p.x<left||p.x>right)return;
  // the car drawn once, washed pale (the same in both looks), then copied at its place and tilt
  const V=VEH[H.veh]||VEH.jeep,g=hcSpr(R,'ghost'+H.veh+H.paint,(V.L+130)*sc,190*sc,(y,w,h)=>{drawVehicle(y,H.veh,w/2,h/2,0,sc,H.paint,0,0,0,{});y.globalCompositeOperation='source-atop';y.fillStyle=hcA('w',.55);y.fillRect(0,0,w,h)});
  const lift=H.R+6,bx=SX(p.x)-Math.sin(p.a)*lift*sc,by=SY(p.y)-Math.cos(p.a)*lift*sc;
  x.save();x.globalAlpha=.5;x.translate(bx,by);x.rotate(-p.a);x.drawImage(g,-g.width/2,-g.height/2);x.restore();
  if(H.ghoDemo){x.globalAlpha=.85;hcStarD(x,bx,by-78*sc,9*sc);x.globalAlpha=1}}
/* ---- HERO-HILL-FAIL (owner decision 2026-12-02: "There needs to be a way to fail a level and skill to pass it") and
   HERO-HILL-GAUGES (owner decision 2026-12-02, after v209: "needs to tell them why they are running out of gas ... it is more like
   they are running out of health from bad jumps sometimes than gas ... explained better or 2 gauges one for gas and one for
   health") ----
   Two gauges on a stage drive (not a rival run, not a distance or daily drive: those keep their own fuel rules and have no truck
   gauge), each with its own way to end the drive and its own card (hcFailCard):
     fuel   only driving burns it (Gas on the ground, more in the air: HC_AS burn, airb); fuel cans fill it. Mistakes cost no fuel.
            An empty tank ends the drive HC_DRY s after it runs dry (or at once when stuck, or at a crash): "Out of gas!"
     truck  H.hp (100 like new, 5 segments of 20 on the HUD; unset until the first knock, hcHp): every mistake knocks some off
            (HC_HP), at 0 the drive ends where the truck is: the broken-truck card. A knock is:
       tow   a crash (a flip, a pit, a nose-first landing): back to the checkpoint, 40 (two segments)
       save  a flip that driving help sets back on its wheels: 40 (the flip was the child's; help only spares the walk back)
       spin  landing with the gas held down (the wheels spin): 50 after real air (HC_HP.air s or more), 20 after a little hop
             (HC_HP.hop of it: rollers throw the car for a moment and nobody lets go for those); a crate falls off. A nose-first
             landing on the gas costs a whole spin's share (50) too
       bump  any other rough landing (more than HC_ROUGH off level): 10, and a crate falls off
       nose  landing nose-first (more than HC_HP.nose rad nose down) is a crash
     Help softens no knock and checkpoints repair nothing: either let the mash and random drivers through at Most help, and a
     repair of 17 a checkpoint carried a held gas to the flag (tools/hill-bots.js --bots; docs/PROGRESS.md HERO-HILL-GAUGES).
     Help softens the drive instead: the car levels itself, help sets a flip back on its wheels, less fuel burns.
   The why, at the moment, mostly without words (hcOuch): the truck gauge loses its segments, flashes and shakes; the truck puffs
   grey smoke, wobbles and clanks; a picture pops up over it for 1.2 s: the gas pedal crossed out (the road's "let go" sign) for a
   landing on the gas, a bumpy landing, a crash. The words beside the pictures and on the cards wait for the owner (HC_W2, off).
   Driving help levels the car in the air (gain A.lg, for the ground A.look s ahead), but only after the pedals are let go for
   A.wait s (so holding the gas never lands well).
   First Hills (m1) at Most help is the gentle first lesson (HC_TUT): landing on the gas, nose-first, roughly or set back on the
   wheels by help costs nothing there, so a child who only holds the gas still reaches the flag; a crash still costs and a broken
   truck or an empty tank still ends it. tools/hill-bots.js --bots checks the rules with drivers who hold the gas, mash it, press
   at random, a young child (0.5 s late, some wrong presses) and an expert. */
const hcRun=H=>!!(H.st&&!H.boss);
// a rival run keeps the help it had before (HERO-HILL-PLAY's HC_AS: it levels a car with the gas held), so the rival can still be
// beaten by a held gas with Most help by the third run and always at the cap (G-MOVES); it is a race, not a stage to pass
const HC_AS_RIVAL=[{air:1,lift:1,lvl:0,free:0,band:0,wh:0,tc:0,soft:0,ball:0,save:0,burn:1,airb:2.5,rough:1},
  {air:1,lift:1,lvl:0,free:.07,band:.3,wh:0,tc:0,soft:60,ball:0,save:1,burn:.9,airb:2.5,rough:1},
  {air:.7,lift:.85,lvl:.02,free:.05,band:.3,wh:.01,tc:.5,soft:130,ball:1,save:1,burn:.75,airb:1.6,rough:.9},
  {air:.35,lift:.6,lvl:.07,free:0,band:.3,wh:.02,tc:1,soft:200,ball:1,save:1,burn:.6,airb:1,rough:.8}];
/* ---- R9 fix 8 (owner decision 2026-12-23): quiet help (ez), on top of the driving help level, stage drives only ----
   Nothing on the screen names it. The level is in the drive's help numbers (H.A.ez; hcAsOf gives them):
     1  a tank lasts longer (HC_EZ_BURN of the fuel) and a knock costs the truck half
     2  the same tank, and only a crash knocks the truck (as in the first lesson), so holding the gas can reach the flag
   The first two stages are the lesson for Pre-K to 2nd grade, stage 1 for everyone: level 2, with Most help's car in Auto.
   Any other stage: two failed drives (no gas, or a broken truck) that ended within HC_EZ_NEAR m of each other give level 1, two
   more level 2, until the stage is won (S.garage.ez {s: stage id, x: metres, n: failures there}, one stage at a time).
   Driving help set to off stays off. The road, the car's speed and the stars' goals are the same, so times and ghosts are too. */
const HC_EZ_BURN=.55,HC_EZ_NEAR=40;
const hcEzGet=g=>{const e=g.ez;return e&&typeof e=='object'&&hcStage(e.s)&&e.n>=1&&e.n<=9&&Number.isInteger(e.n)&&e.x>=0&&e.x<1e5?e:null};
// what hcStart adds to a stage drive's options: {ez} and, in the lesson with Auto, {as: 3}
function hcEzOf(wi,si,boss){if(boss||si==null||hcAsPick()===0)return{};
  const e=hcEzGet(garageS()),n=e&&e.s==HC_ST[wi][si][0]?e.n:0;
  if(wi==0&&(si==0||si==1&&hcGv()==0))return hcAsPick()=='auto'?{ez:2,as:3}:{ez:2};
  return{ez:n>=4?2:n>=2?1:0}}
function hcEzNote(H,g){const id=H.st[0],e=hcEzGet(g);if(H.boss||!hcStage(id))return;
  if(H.result=='win'){if(e&&e.s==id)delete g.ez;return}
  if(H.result!='fuel'&&H.result!='broke')return;
  const x=Math.round((H.maxX-60)/HC_PX),same=e&&e.s==id,near=same&&Math.abs(e.x-x)<=HC_EZ_NEAR;
  g.ez={s:id,x,n:near?Math.min(9,e.n+1):same&&e.n>=2?e.n:1}}
const hcAsOf=(boss,as,ez)=>{const A=(boss?HC_AS_RIVAL:HC_AS)[as];return ez?Object.assign({},A,{ez,burn:A.burn*HC_EZ_BURN}):A};
const HC_HP={tow:40,save:40,spin:50,bump:10,nose:.9,air:.5,hop:.4},HC_DRY=2,HC_TUT=3;
var HC_BOT_LET=.25,HC_BOT_PIT=400; // the expert lets go of the gas this many s before it lands (HERO-HILL-GAUGES: .15 -> .25, a landing on the gas costs the truck now)
const hcTut=H=>H.A.ez>1||H.wi==0&&H.si==0&&H.as>=HC_TUT;
// landing on the gas: a rough landing (not in the first lesson). HERO-HILL-GAUGES: the pedal held counts, also with an empty tank
const hcSpin=(H,gas)=>(gas||H.gas)&&hcRun(H)&&!hcTut(H);
// the truck gauge: 100 like new (H.hp is set at the first knock)
const hcHp=H=>H.hp==null?100:H.hp;
// a mistake k ('tow', 'save', 'bump'; e: how far the nose was down, gas: the gas held); true when the landing is a crash (the
// crash or help's save then calls again). A knock that breaks the truck stops it where it is (H.why 'broke', the crash's pause),
// and hcDry ends the drive
function hcHit(H,k,e,gas){if(!hcRun(H))return false;const t=hcTut(H);if(t&&k!='tow')return false;gas=gas||H.gas;
  const cr=k=='bump';if(cr){if(e>HC_HP.nose){H.nnose=(H.nnose||0)+1;H.ouN=gas?2:1;return true}if(gas)k='spin'}
  const sp=HC_HP.spin*(H.air<HC_HP.air?HC_HP.hop:1),d=k=="spin"?sp:Math.max(HC_HP[k],H.ouN==2?HC_HP.spin:0);
  H.hp=Math.max(0,hcHp(H)-(H.A.ez?d/2:d));H['n'+k]=(H['n'+k]||0)+1;
  if(H.ui)hcOuch(H,H.ouN==2?'spin':k);H.ouN=0;
  if(H.hp<=0&&k!='tow'&&H.crashT<=0){H.crashT=1.2;H.why='broke';H.combo=0}
  else if(cr&&H.crates)hcCrate(H); // a crate falls off (not when the knock broke the truck: the drive ends, no load-up restart)
  return false}
// after a crash (or the pause of a broken truck): a broken truck or an empty tank ends the drive instead of the restart
function hcDry(H){if(!hcRun(H))return false;if(hcHp(H)<=0){H.over=true;H.result='broke';return true}if(H.fuel>0)return false;H.over=true;H.result='fuel';return true}
// the tank empty for HC_DRY s in a row (called each step while it is empty)
function hcDryT(H,dt){if(!hcRun(H))return false;const k=Math.round(H.t/dt);H.dryT=H.dryK==k-1?H.dryT+dt:dt;H.dryK=k;return H.dryT>HC_DRY}
/* ---- HERO-HILL-GAUGES: the truck gauge, the why at the moment, the two fail cards, the words that wait for the owner ----
   hcHpEl(H)   the truck gauge for the drive's second row (stage drives only): the child's own kind of vehicle as a small picture
               (HC_TRK, the same truck as in the pop-ups) and 5 segments; the segments are set only when a knock lands (hcHpSet), never per frame
   hcOuch(H,k) a knock on the screen: the gauge loses its segments, flashes and shakes; grey smoke from the truck, a wobble, a clank,
               a short buzz; a picture of the cause pops up over the truck for HC_OUCH_MS (and its words with HC_W2)
   hcFailCard  the card of a drive that ran out of gas or broke the truck (hcStageCard, 62-hill.js), with the empty gauge's picture
   Why a truck and segments, not hearts: the bar belongs to the truck the child drives, so it reads as "how is my truck", not as
   lives; a knock takes whole segments a child can count (a crash two, a landing on the gas two and a half, a bump half of one). */
// HC_W2: the gauges' sentences, on (owner approval 2026-12-02: the owner approved all the Hill Climb words). The preview switch
// (?hcwords=1 on a *.vercel.app address or this computer, hcW2Preview) is kept but harmless now: it can only turn them on.
// The pop-up's words (spin, bump, tow) show the first HC_PW_N times each cause happens to a child (owner approval 2026-12-02: "the
// pop-ups for the first couple of times through them, that way they know how they're breaking their truck"; S.garage.pw
// {cause: times shown}, checked in garageS), then the picture alone
var HC_W2=true;const HC_PW_N=3;
const HC_W2T={spin:'Let go of the gas in the air!',bump:'Bumpy landing!',tow:'Crash!',
  brokeT:'Your truck needs a fix!',broke:'Too many bumpy landings. Let go of the gas in the air and land on both wheels.',
  fuel:'Grab the fuel cans on the way. The gas pedal uses fuel.',tip:'Two gauges: fuel to drive, and your truck. Bad landings hurt your truck.'};
function hcW2Preview(loc,play){try{const h=String(loc.hostname||'').toLowerCase();
  if(play||h=='app.whistlestoplearning.com'||!(/\.vercel\.app$/.test(h)||h=='localhost'||h=='127.0.0.1'))return false;
  return /[?&]hcwords=1(&|$)/.test(String(loc.search||''))}catch(e){return false}}
try{if(typeof location!='undefined'&&hcW2Preview(location,typeof PLAY!='undefined'&&PLAY.on))HC_W2=true}catch(e){}
const HC_OUCH_MS=1200,HC_SEG=5;
// the pictures (48 x 48, token colours, no words): the truck (also the gauge's), the gas pedal crossed out (the road's "let go"
// sign), a bumpy landing (the truck tipped, one wheel hitting the ground, the jolt), a crash (the truck on its roof, a star)
const hcV=t=>`var(--ill-${t})`;
const HC_TRK=(c='red')=>`<rect x="6" y="20" width="31" height="11" rx="3" fill="${hcV(c+'-2')}"/><rect x="6" y="19" width="31" height="9" rx="3" fill="${hcV(c)}"/><path d="M24 19v-8h8.5l5.5 8v9H24z" fill="${hcV(c)}"/><path d="M26.5 13.5h5l3.6 5.5h-8.6z" fill="${hcV('aqua-1')}"/><rect x="38" y="22" width="4" height="5" rx="1.5" fill="${hcV('yellow')}"/>`+
  [14,33].map(x=>`<circle cx="${x}" cy="32" r="6" fill="${hcV('ink')}"/><circle cx="${x}" cy="32" r="2.4" fill="${hcV('grey-1')}"/>`).join('');
const HC_PICS2={
  truck:()=>HC_TRK(),
  spin:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><circle cx="24" cy="25.5" r="12.5" fill="${hcV('green-3')}"/><circle cx="24" cy="24" r="12" fill="${hcV('green')}"/><path d="M20.5 17.5l7 6.5-7 6.5" fill="none" stroke="${hcV('white')}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="18" fill="none" stroke="${hcV('red')}" stroke-width="5"/><path d="M11.5 36.5l25-25" stroke="${hcV('red')}" stroke-width="5"/>`,
  bump:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><path d="M5 41h38" stroke="${hcV('brown-2')}" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-16 24 30) translate(1 3)">${HC_TRK()}</g><path d="M6 33l-3-3M9 31l-1-5M14 31l2-5" stroke="${hcV('orange')}" stroke-width="2.6" stroke-linecap="round"/>`,
  tow:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><g transform="rotate(180 24 26) translate(0 -4)">${HC_TRK()}</g><path d="M37 6l2 5 5 .5-4 3 1.4 5-4.4-2.8-4.4 2.8 1.4-5-4-3 5-.5z" fill="${hcV('yellow')}" stroke="${hcV('yellow-3')}" stroke-width="1"/>`};
HC_PICS2.save=HC_PICS2.tow;
// the broken truck (the fail card): grey smoke rising from it
HC_PICS2.broke=()=>HC_TRK()+`<circle cx="30" cy="9" r="5" fill="${hcV('grey-1')}"/><circle cx="35" cy="5" r="4" fill="${hcV('grey-2')}"/><circle cx="25" cy="5" r="3.4" fill="${hcV('grey-2')}"/>`;
const hcSvg=(k,cls,z)=>`<svg class="${cls}"${z?` width="${z}" height="${z}"`:''} viewBox="0 0 48 48" aria-hidden="true" focusable="false">${HC_PICS2[k]()}</svg>`;
// the gauge on the drive's second row (stage drives only); its segments start full
function hcHpEl(H){if(!hcRun(H))return'';const V=typeof VEH!='undefined'&&VEH[H.veh];
  return`<div class="hc-hp" id="hchp" role="img" aria-label="${esc(HC_W2?'Your truck':V?V.n:'Truck')}">${hcSvg('truck','hc-hpi')}<span class="hc-segs">${'<i><b></b></i>'.repeat(HC_SEG)}</span></div>`}
// the segments for the truck's health (each 100 / HC_SEG; a part-worn one shows its part); hit: flash and shake
const hcEl=id=>typeof document!='undefined'&&document.getElementById?document.getElementById(id):null;
function hcHpSet(H,hit){const e=hcEl('hchp');if(!e)return;const v=hcHp(H),n=100/HC_SEG;
  e.querySelectorAll('.hc-segs b').forEach((b,k)=>{const f=Math.max(0,Math.min(1,(v-k*n)/n));b.style.transform=`scaleX(${f.toFixed(2)})`});
  e.classList.toggle('mid',v<=60&&v>30);e.classList.toggle('low',v<=30);
  if(hit){e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('hit'),700)}}
// a knock on the screen (k: 'spin' landing on the gas, 'bump' a rough landing, 'tow' a crash, 'save' a flip help set right)
function hcOuch(H,k){hcHpSet(H,true);const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;
  if(!H.calm){for(let i=0;i<7;i++)H.parts.push({x:cx-24+Math.random()*48,y:cy+24+Math.random()*16,vx:(Math.random()-.5)*90,vy:40+Math.random()*70,l:.9+Math.random()*.4,c:i%3?'e3':'e2',k:'puff',s:5+Math.random()*3,g:-.12,smoke:1});
    H.wobT=Math.max(H.wobT||0,.5);H.shake=Math.max(H.shake||0,.22)}
  hcClank(k);if(k=='spin'||k=='bump')hcBuzz(k=='bump'?12:22); // a crash buzzes in hcCrash
  const hc=hcEl('hc'),cv=hcEl('hcv');if(!hc)return;
  let o=document.getElementById('hcou');if(!o){o=document.createElement('div');o.id='hcou';o.className='hc-ouch';o.setAttribute('aria-hidden','true');hc.appendChild(o)}
  // over the truck: its place from the last frame's camera (no layout read); the camera follows the truck, so it stays near it
  let l=38,t=40;if(cv&&H.sk!=null&&cv.width){l=((cx-H.camX)*H.sk+H.sx0)/cv.width*100;t=(H.sy0-(cy+H.R+96-H.camY)*H.sk)/cv.height*100}
  // (with words, nearer the middle: the words wrap within 60% of the screen, so they stay on it at 380 px)
  const c=k=='save'?'tow':k,w=HC_W2&&hcPwSay(c)?HC_W2T[c]:'',m=w?31:12;
  o.style.left=Math.max(m,Math.min(100-m,l)).toFixed(1)+'%';o.style.top=Math.max(30,Math.min(80,t)).toFixed(1)+'%';o.className='hc-ouch k-'+k;o.innerHTML=hcSvg(k,'hc-oui')+(w?`<b>${esc(w)}</b>`:'');
  void o.offsetWidth;o.classList.add('on');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('on'),HC_OUCH_MS)}
// the pop-up's words for cause c: true (and counted, saved with the drive) the first HC_PW_N times for this child
function hcPwSay(c){const g=garageS(),p=g.pw&&typeof g.pw=='object'?g.pw:(g.pw={}),n=p[c]|0;if(n>=HC_PW_N)return false;p[c]=n+1;return true}
// the clank of a knock (under the truck sounds switch, hs): a metal hit, lower and longer for a crash
function hcClank(k){if(typeof hs!='function'||!hs())return;const big=k!='bump';
  tone(big?520:760,.09,0,'square',.05,big?300:520);tone(big?1170:1530,.12,.015,'triangle',.045,big?900:1300);noise(.08,0,.05,1800,5000);
  if(big)tone(95,.22,.02,'sawtooth',.06,55)}
// the card of a stage drive that ended on an empty tank (why 'fuel') or a broken truck ('broke'): what is kept, how far, the why
function hcFailCard(H,why,m,L){if(S.voice)say('So close! Try again!');const br=why=='broke';
  const pic=`<div class="hc-why ${br?'brk':'dry'}" aria-hidden="true">${br?hcSvg('broke','hc-whyi')+'<span class="hc-segs">'+'<i></i>'.repeat(HC_SEG)+'</span>':ico('drop',36)+'<span class="hc-gauge"><i style="transform:scaleX(0)"></i></span>'}</div>`;
  const tip=br?(HC_W2?['rotate',HC_W2T.broke]:['rotate','Land on both wheels.']):['drop',HC_W2?HC_W2T.fuel:'Fuel cans are further apart the farther you go. Ease off the gas in the air to save fuel.'];
  return hcCard(H,{title:br?(HC_W2?HC_W2T.brokeT:'Oops! Try again!'):'Out of gas!',extra:pic+UI.meter(m/L,{lg:true,kind:'good',label:`${m} of ${L} m`}),
    lines:[['nut',`Your ${H.bolts} bolts are saved.`],['go',`Only <b>${Math.max(0,L-m)} m</b> to the flag next time!`],tip],
    btns:ptLeft()<=0?NAV.end3({next:'hcnext',home:'hchome'}):NAV.end3({again:'hcagain',home:'hchome'})})}
// the menu's "How to drive" line about the two gauges (only with the owner's yes: HC_W2)
const hcTipHp=()=>HC_W2?`<li>${hcSvg('truck','ic',24)}<span>${HC_W2T.tip}</span></li>`:'';
/* ---------- 4x4 Hill Climb, HERO-HILL-LONG (owner decision 2026-12-02, after v210: "As the kids get older, as the game
   progresses, the tracks need to get longer and maybe a little more difficult") ----------
   In the hillart part (tools/build.py; games is at its 400 KB warning): the stages' added road. Each stage of HC_ST keeps its own
   hand-shaped road (its name, goal, weather, three hidden stars and the lookout) as the start; hcLong adds sections of the same
   pieces after it, before the flag, so that:
   - the road grows world by world (HC_LG: Green Meadow as it was, about 300-400 m, up to about 1,100-1,200 m on the Moon; stage 5
     of a world longer than stage 1) and the added sections get harder (hcLv: bigger jumps, wider gaps, steeper hills, bumpier
     rollers, more rocks, set-pieces back to back, fuel cans further apart);
   - older children get longer roads (hcGv, by S.grade: 3rd grade about a fifth more, 4th to 6th about a third more, Pre-K to 2nd
     the base road), made from the same pieces after the base road's own added sections.
   The road is a function of the stage and the length variant only (a seeded line, hcHash of the stage id and the variant), so the
   ghosts, best times and target times of a variant stay valid: the bests and ghosts are kept per variant (hcBk in 62-hill.js:
   'd1' the base road, 'd1~1' and 'd1~2' the longer ones) and each variant has its own target time (the stage's time mission
   ['time', base, 3rd grade, 4th-6th], timed from the skilled driver's race drive, hcTg). Old saves keep their stars; their bests
   and ghosts of the roads that grew (every world after Green Meadow) go once (garageS, rv 1), Green Meadow's base roads are as they were.
   A delivery stage's added road is gentler (no jumps, gaps or steep climbs, low rollers: crates fall off on rough landings).
   Checkpoints: before every fuel can and between sections (about every 40-90 m). A restart at a checkpoint finds the fuel cans
   after it again (hcRespawn), so a restart never strands a truck with an empty tank. The truck gauge: a checkpoint on the added road
   HC_LONG_FIX m (by world) or more past the last repair mends the truck (hcCpFix, the gauge fills, a picture of the mended truck),
   so a long road's knocks count stretch by stretch: a knock late on a long road costs no more than one on a short road, but the
   later worlds' stretches are longer. Fuel cans stay the only fuel. Told with bots in docs/PROGRESS.md HERO-HILL-LONG and
   node tools/hill-bots.js --bots --gv 0,1,2. */
const HC_LONG_FIX=[150,150,170,200,240,300]; // by world: the Moon's truck must last longer between repairs
// the length variant of the child's grade: 0 Pre-K to 2nd grade (the base road), 1 3rd grade, 2 4th to 6th
const hcGv=()=>{const g=typeof S!='undefined'&&S&&S.grade!=null?+S.grade:0;return g>=4?2:g==3?1:0};
const HC_GVK=[1,1.2,1.35];
// a road's length in metres from its pieces (as hcCourse lays them: 10 px a sample, 20 px a metre)
const hcPLen=p=>hcParse(p).reduce((a,[k,x=0])=>a+(/[fudhvwbo]/.test(k)?Math.max(1,Math.round(x*2))*10:k=='k'?(Math.round((x*2.4+2)*2)+3)*10:k=='p'?(23+Math.max(2,Math.round(x*2)))*10:k=='r'?x*90:0),0)/HC_PX;
// the base road's length (m) for a stage: Green Meadow keeps its own; later worlds grow by HC_LG a world and a little a stage
const HC_LG=[330,150,22];
const hcGoalLen=(wi,si,base)=>wi?Math.max(base,HC_LG[0]+HC_LG[1]*wi+HC_LG[2]*si):base;
// how hard the added sections are (0 .. 1): by world, a little by stage, a little more on the longer variants
const HC_LV=[0,.2,.35,.7,.45,1];
const hcLv=(wi,si,gv)=>Math.min(1,HC_LV[wi]+si*.03+gv*.04);
const HC_LCPM=80,HC_LCC={},HC_LCARGO=.55; // a delivery's added road is gentler (its crates fall off on rough landings)
// the added road (a piece string, '' for none). st: the stage, wi: its world, gv: the length variant
function hcLong(st,wi,gv){gv=gv|0;if(!st||!/^[a-z]\d$/.test(st[0])||st[0][0]=='h')return'';const key=st[0]+'~'+gv;if(HC_LCC[key]!=null)return HC_LCC[key];
  const si=Math.max(0,HC_ST[wi].indexOf(st)),base=hcPLen(st[5]),goal=hcGoalLen(wi,si,base),W=HCW[wi];
  const out=[];
  // the sections of each variant: the base road's own (variant 0), then the variants' further sections, each with its own seed
  // (the longer variants count their sections' real length, hcPLen, so 3rd grade's road is about 1.2 and 4th-6th's about 1.35 the base)
  let L0=base;for(let v=0;v<=gv;v++){const from=v==0?base:base+hcPLen(out.join(' '));if(v==1)L0=from;const to=v==0?goal:L0*HC_GVK[v],need=to-from;if(need<20)continue;
    {const cg=st[2][0]=='cargo';out.push(hcSecs(st[0]+'/'+v,W,hcLv(wi,si,v)*(cg?HC_LCARGO*(W.g<400?.5:1):1),need,cg,v>0))}}
  return HC_LCC[key]=out.filter(Boolean).join(' ')}
// sections for about `need` metres at level lv, from the seed text sd: a checkpoint (and a can when due) before each section
function hcSecs(sd,W,lv,need,cg,ex){if(ex)need-=12; // ex: count real lengths (the last flat stretch included)
  const r=rng(hcHash(sd)%2147483646+1),R=(a,b)=>a+r()*(b-a),I=(a,b)=>Math.round(R(a,b)),F=v=>(+v.toFixed(1));
  const p=[],fuelGap=(95+lv*70)*(cg?.75:1);let d=0,lastF=0,lastC=0,lastK='';
  const water=W.pit=='water',soft=!!W.soft,moon=W.g<400,hs=moon?(cg?.45:.7):1; // hs: on the Moon a crest throws the car far, so its hills are lower
  // the sections: [kind, needs level, maker -> [pieces, metres]]
  const S=[
    ['hill',0,()=>{const L=I(34,54),H=F(hs*L*(cg?R(.05,.085):R(.07,.1+.15*lv)));return[`$5 h${L},${H}`,L]}],
    ['roll',0,()=>{const N=I(3,4+Math.round(lv*2)),L=I(34+N*4,48+N*6),H=F(hs*Math.min(L/N*.27,L/N*(cg?R(.03,.055):R(.05,.08+.13*lv))));return[`$6 w${L},${H},${N}`,L]}],
    ['kick',0,()=>{const k=F(R(2.6,3+1.8*lv));return[`f6 k${k} $4 f${I(14,20)}`,6+k*2.4+4+17]}],
    ['gap',.15,()=>{const g=I(4,4+3.5*lv);return[`f8 p${g} $4 f${I(12,18)}`,8+g+12+15]}],
    ['rock',0,()=>{const n=I(2,3+2*lv);return[`$4 r${n} f${I(8,12)}`,n*4.5+10]}],
    ['soft',0,()=>{const L=I(20,34);return[(soft?`m${L} `:W.id=='snow'?`i${L} `:'')+`$4 h${L},${F(hs*L*(cg?R(.05,.08):R(.06,.1+.1*lv)))}`,L]}],
    ['climb',.3,()=>{const L=I(26,36),H=F(hs*L*R(.18,.22+.2*lv));return[`$5 u${L},${H} f${I(6,10)} d${L},${H}`,L*2+8]}],
    ['dip',0,()=>{const L=I(30,44);return[`$5 v${L},${F(hs*L*(cg?R(.05,.08):R(.06,.1+.12*lv)))}`,L]}],
    ['water',0,()=>{const L=I(14,24);return water?[r()<.5?`$4 b${L}`:`$4 o${L}`,L]:[`$4 f${L}`,L]}],
    // set-pieces back to back (later worlds): rollers into a jump, a jump into a gap, rocks on a climb
    ['rjump',.45,()=>{const N=3,L=I(36,44),k=F(R(2.8,3.2+1.2*lv));return[`$6 w${L},${F(L/N*R(.06,.12))},${N} f4 k${k} f${I(16,22)}`,L+4+k*2.4+4+19]}],
    ['kgap',.55,()=>{const k=F(R(2.6,3.2)),g=I(4,5+2*lv);return[`f8 k${k} f${I(8,12)} p${g} $4 f${I(12,16)}`,8+k*2.4+4+10+g+12+14]}],
    ['rclimb',.6,()=>{const L=I(28,36),H=F(hs*L*R(.15,.2+.12*lv));return[`$4 u${L},${H} r${I(2,3)} f6 d${L},${H}`,L*2+20]}]];
  const pool=S.filter(s=>lv>=s[1]&&!(moon&&/water|kgap/.test(s[0]))&&!(cg&&/kick|gap|rjump|kgap|climb/.test(s[0]))),pickS=()=>{let s;for(let k=0;k<6;k++){s=pool[Math.floor(r()*pool.length)];if(s[0]!=lastK)break}lastK=s[0];return s};
  // a checkpoint and a full can open the added road
  p.push('f8 c F f6');d=14;
  while(d<need-10){let s=pickS(),[pc,m]=s[2]();
    // a longer variant ends close to its length: a section that would run well past it gives way to a shorter one, or to flat road
    if(ex){for(let k=0;k<6&&d+hcPLen(pc)>need+12;k++)[pc]=pickS()[2]();if(d+hcPLen(pc)>need+12){p.push('f'+Math.max(4,Math.round(need-d)));break}}
    p.push(pc);d+=ex?hcPLen(pc):m;
    if(d<need-30){const f=I(6,10);p.push('f'+f);d+=f;
      // a checkpoint before each can (a restart there finds the can again, hcRespawn), and between them now and then
      // and never more than HC_LCPM m without one (a flip goes back a short way); the draws as before, so the road is the same
      const fu=d-lastF>=fuelGap,rc=fu||r()<.6;if(rc||d-lastC>=HC_LCPM){p.push('c');lastC=d}if(fu){p.push('F');lastF=d}}}
  if(d-lastF>fuelGap*.45)p.push('c F'); // a last can when the flag is still far from the one before: a drive never runs dry in sight of the flag
  p.push('f10');
  return p.join(' ')}
// at a checkpoint (hcStep): on the added road, the truck is mended when the last repair (or the start) is HC_LONG_FIX m or more
// behind, so a long road's knocks count stretch by stretch. A mend shows: the gauge fills again, a spanner over the truck, a chime
function hcCpFix(H){if(!hcRun(H)||H.hp==null)return;const C=H.C,lx=C.lx!=null?C.lx:(C.lx=hcPLen(H.st[5])*HC_PX);
  if(H.cp<lx||H.cp-(H.fixX||0)<HC_LONG_FIX[H.wi]*HC_PX)return;H.fixX=H.cp;if(H.hp>=100)return;H.hp=100;H.fixes=(H.fixes||0)+1;
  if(H.ui){hcHpSet(H,false);if(typeof HSND!='undefined')HSND.fuel();hcFixPop()}}
// the mend, as a picture over the road (no words): the truck with a green plus, the same pop-up as a knock's (hcOuch)
HC_PICS2.fix=()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><g transform="translate(-2 4)">${HC_TRK()}</g><circle cx="36" cy="12" r="9" fill="${hcV('green')}"/><path d="M36 7v10M31 12h10" stroke="${hcV('white')}" stroke-width="3.4" stroke-linecap="round"/>`;
function hcFixPop(){const hc=hcEl('hc');if(!hc)return;let o=document.getElementById('hcou');if(!o){o=document.createElement('div');o.id='hcou';o.setAttribute('aria-hidden','true');hc.appendChild(o)}
  o.style.left='50%';o.style.top='42%';o.className='hc-ouch k-fix';o.innerHTML=hcSvg('fix','hc-oui');void o.offsetWidth;o.classList.add('on');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('on'),HC_OUCH_MS)}
/* ---- moved here from 62-hill.js by HERO-HILL-LONG (games is at its 400 KB warning; called only when a drive starts, hcNew) ---- */
// the distance drive: 4 km of seeded pieces per world, harder as it goes, fuel cans further apart, a checkpoint every 100 m
// seed: 0 the old fixed road, else the day's road (hcSeed); tw: today's twist (jumps: more ramps and gaps, bolts: twice the bolts,
// fuel: cans closer together); the same seed and twist always build the same road
function hcEndless(wi,seed=0,tw=''){const key='E'+wi+(seed||tw?'/'+seed+'/'+tw:'');if(HC_CC[key])return HC_CC[key];const W=HCW[wi],r=rng(seed?seed:4242+wi*977),p=['f16 $5'];let d=16,nf=110,nc=100;
  const R=(a,b)=>a+r()*(b-a),jumps=tw=='jumps',fuel=tw=='fuel',nb=tw=='bolts'?2:1;
  while(d<4000){const lv=Math.min(1,d/2500);let t=r(),s,L;
    if(jumps&&t>=.68&&r()<.5)t=.52+r()*.16;
    if(d>=nc){p.push('c');nc+=100}
    if(d>=nf){p.push('F');nf+=fuel?60+d*.03:120+d*.07}
    if(t<.28){L=Math.round(R(30,60));s=`h${L},${R(2,3.5+lv*3).toFixed(1)}`}
    else if(t<.42){L=Math.round(R(40,70));s=`w${L},${R(1,1.6+lv).toFixed(1)},${Math.round(R(2,4))}`}
    else if(t<.52){L=Math.round(R(26,40));s=`${r()<.5?'u':'d'}${L},${R(2,3+lv*3).toFixed(1)}`}
    else if(t<.6){s=`k${R(2.5,3+lv).toFixed(1)}`;L=12}
    else if(t<.68&&d>150){s=`p${Math.round(R(4,5+lv*2))}`;L=16}
    else if(t<.74){s=`r${Math.round(R(2,4))}`;L=24}
    else if(t<.84&&W.soft){L=Math.round(R(16,30));s=`m${L} f${L}`}
    else if(t<.9&&W.pit=='water'){L=Math.round(R(14,24));s=r()<.5?`b${L}`:`o${L}`}
    else{L=Math.round(R(8,18));s='f'+L}
    p.push(s,'$'+Math.round(R(3,6))*nb,'f'+Math.round(R(6,12)));d+=L+9}
  const C=hcCourse(null,wi,p.join(' '),key);C.endless=1;return C}

var HILLART_VER='v235'; // last line: the whole file ran (checked by dataReady() before the app starts)
