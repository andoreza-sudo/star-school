/* Whistlestop hopart v231. BUILT by tools/build.py from 49b-hop-art.css, 67c-hop-art.js, 67d-hop-play.js: never edit by hand.
   index.html v231 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v231.js. */
(function(){var s=document.createElement('style');s.id='css-hopart';s.textContent="/* Sky Hop's picture-first menu (HERO-HOP; src/js/67-game-skyhop.js hopMenu, pictures by src/js/67c-hop-art.js). Ships in\n   hopart.<VER>.js, after games2's 49-game-skyhop.css, whose rules it builds on. Tokens only; motion is transform on --t-* tokens.\n   The stage: the world's own scene (a canvas) behind a level path of six courses (each a platform of the world, its number, its\n   stars and medal, the pet on the course Play starts) and one big Play button. */\n.hp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.hp-stage{position:relative;display:block;padding:var(--s-3);overflow:hidden;isolation:isolate}\n.hp-scn{position:absolute;inset:0;z-index:-1;display:block;width:100%;height:100%}\n.hp-shead{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2)}\n.hp-shead .hp-h,.hp-shead .hp-hl,.hp-best{margin:0;padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);background:var(--surface);color:var(--ink);\n  box-shadow:0 3px 0 var(--shadow-ink-2)}\n.hp-shead .hp-h{margin-right:auto;font-size:var(--fs-3)}\n.hp-shead .hp-hl{gap:var(--s-1);font-size:var(--fs-2)}\n.hp-stage .hp-crss{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:0 var(--s-1);align-items:start;margin:var(--s-2) 0 var(--s-3)}\n.hp-stage .hp-crs{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:0;padding:0 0 var(--s-1);border-radius:var(--r-card);\n  background:none;box-shadow:none;text-align:center}\n.hp-stage .hp-crs:nth-child(odd){margin-top:var(--s-7)}\n.hp-stage .hp-crs.lock{background:none}\n.hp-npic{position:relative;display:block;width:100%;max-width:156px;aspect-ratio:10/9}\n.hp-ncv{position:absolute;inset:0;display:block;width:100%;height:100%}\n.hp-crs.lock .hp-ncv{opacity:.62}\n.hp-stage .hp-cn{position:absolute;left:50%;top:8%;width:44px;height:44px;margin-left:-22px;background:var(--surface);color:var(--disc-shade);\n  box-shadow:inset 0 0 0 3px var(--disc),0 3px 0 var(--shadow-ink-2)}\n.hp-stage .hp-crs.done .hp-cn{background:var(--disc);color:var(--surface);box-shadow:inset 0 0 0 3px var(--surface),0 3px 0 var(--shadow-ink-2)}\n.hp-stage .hp-crs.lock .hp-cn{background:var(--surface);color:var(--ink-3);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--shadow-ink-2)}\n.hp-stage .hp-crs.on .hp-cn{left:0;top:auto;bottom:8%;width:32px;height:32px;margin:0;font-size:var(--fs-3)}\n.hp-stage .hp-md{position:absolute;right:6%;top:2%;width:34px;height:34px;border-radius:50%;background:var(--surface);box-shadow:0 3px 0 var(--shadow-ink-2)}\n.hp-stage .hp-pet{position:absolute;left:12%;bottom:46%;width:76%;margin:0;pointer-events:none;animation:bob var(--t-loop) ease-in-out infinite}\n.hp-stage .hp-ci{display:block;max-width:100%}\n.hp-stage .hp-ci b{display:inline-block;padding:1px var(--s-2);border-radius:var(--r-chip);background:var(--surface);color:var(--ink);font-size:var(--fs-2);line-height:1.25;\n  box-shadow:0 2px 0 var(--shadow-ink-2)}\n.hp-stage .hp-crs.on .hp-ci b{background:var(--disc);color:var(--surface)}\n.hp-stage .hp-crs.lock .hp-ci b{color:var(--ink-2)}\n.hp-stage .hp-cr{flex-direction:row;align-items:center;min-height:24px;padding:0 var(--s-1);border-radius:var(--r-pill);background:var(--surface);box-shadow:0 2px 0 var(--shadow-ink-2)}\n.hp-stage .hp-cr:empty{visibility:hidden}\n.hp-playrow{display:flex;align-items:center;gap:var(--s-3)}\n.hp-playrow .btn{flex:1 1 auto;min-height:72px;font-size:var(--fs-5)}\n.hp-playrow .hp-pet{position:static;flex:none;width:72px;margin:0;animation:none}\n.hp-best{flex:none;display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap);font-size:var(--fs-3)}\n.hp-best .ic{color:var(--star-shade)}\n.hp-wcv{position:absolute;inset:0;display:block;width:100%;height:100%}\n.hp-world.lock .hp-wcv{opacity:.5}\n@media (max-width:700px){\n  .hp-stage{padding:var(--s-2)}\n  .hp-stage .hp-crss{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-2) var(--s-1)}\n  .hp-stage .hp-crs:nth-child(odd){margin-top:0}\n  .hp-stage .hp-crs:nth-child(3n+2){margin-top:var(--s-5)}\n  .hp-stage .hp-ci b{font-size:var(--fs-2)} /* (HERO-HOP-PLAY a11y: 16 px text at 380 px) */\n  .hp-playrow{flex-wrap:wrap}\n  .hp-playrow .btn{min-height:64px;font-size:var(--fs-4)}\n  .hp-best{margin:0 auto}\n}\n\n/* ---- HERO-HOP-PLAY (owner decision 2026-12-01): the run bar (balloons left, the course with the pet, the fog and the flag), the picture\n   pops, the start tip, the fail card's why and the end card's star row. Pictures only; calm mode keeps them still. ---- */\n.hp-run{position:absolute;left:50%;top:calc(var(--s-7) + 52px);z-index:1;display:flex;align-items:center;gap:var(--s-2);width:min(560px,calc(100% - 32px));\n  padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);background:var(--surface);box-shadow:0 3px 0 var(--shadow-ink-2);transform:translateX(-50%);pointer-events:none}\n.hp-bals{display:flex;flex:none;gap:2px}\n.hp-bals i{position:relative;display:block;width:18px;height:24px}\n.hp-bals svg{position:absolute;inset:0;width:100%;height:100%}\n.hp-bals .hp-bal{opacity:0;transform:translateY(-6px);transition:opacity var(--t-slow) var(--ease),transform var(--t-slow) var(--ease)}\n.hp-bals i.on .hp-bal{opacity:1;transform:none}\n.hp-bals i.on .hp-nob{opacity:0}\n.hp-trk{position:relative;flex:1 1 auto;height:12px;margin:0 var(--s-4) 0 var(--s-2);border-radius:var(--r-pill);background:var(--disc-tint)}\n.hp-tf{position:absolute;left:0;top:0;bottom:0;width:100%;border-radius:var(--r-pill);background:var(--ink-3);opacity:.35;transform-origin:left center;transform:scaleX(0);will-change:transform}\n.hp-tfog,.hp-tpet{position:absolute;left:0;top:50%;transform:translate(0,-50%);will-change:transform}\n.hp-tend{position:absolute;top:50%;transform:translate(-50%,-50%)}\n.hp-tfog{width:30px;height:24px}\n.hp-tfi{display:block;width:100%;height:100%}\n.hp-tpet{width:16px;height:16px;border-radius:50%;background:var(--star);box-shadow:inset 0 0 0 3px var(--star-shade)}\n.hp-tend{left:100%;width:16px;height:26px}\n.hp-tfl,.hp-pfl{display:block;width:100%;height:100%}\n.hp-run.near .hp-tfi{animation:hpnear var(--t-xl) var(--ease) 6 alternate} /* (a few pulses each time the fog comes near: nothing loops forever, P4-17) */\n@keyframes hpnear{to{transform:scale(1.25)}}\n.hp-pop{position:absolute;left:50%;top:34%;z-index:1;display:flex;flex-direction:column;align-items:center;gap:var(--s-1);padding:var(--s-2) var(--s-3);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:0 4px 0 var(--ledge-soft);font-family:var(--font-display);font-size:var(--fs-3);\n  color:var(--ink);pointer-events:none;opacity:0;transform:translate(-50%,8px) scale(.8);transition:opacity var(--t) var(--ease),transform var(--t) var(--spring)}\n.hp-pop.on{opacity:1;transform:translate(-50%,0) scale(1)}\n.hp-pop.k-bal.on{transform:translate(-50%,-24px) scale(1);transition-duration:var(--t-slow),var(--t-cele)}\n.hp-popi{display:block;width:48px;height:48px}\n.hp-tip{position:absolute;left:50%;top:calc(var(--s-7) + 100px);z-index:1;padding:var(--s-2) var(--s-3);border-radius:var(--r-card);background:var(--surface);\n  box-shadow:0 4px 0 var(--ledge-soft);transform:translateX(-50%);pointer-events:none;animation:hptip var(--t-slow) var(--spring)}\n@keyframes hptip{from{opacity:0;transform:translate(-50%,-8px)}}\n.hp-tipi{display:block;width:180px;height:90px}\n.hp-why{display:flex;justify-content:center;margin:0 auto var(--s-2)}\n.hp-whyi{display:block;width:132px;height:110px}\n.hp-prog{position:relative;display:flex;align-items:center;width:min(300px,100%);height:32px;margin:0 auto var(--s-2)}\n.hp-pbar{position:relative;flex:1 1 auto;height:12px;margin-right:var(--s-1);border-radius:var(--r-pill);background:var(--line);overflow:hidden}\n.hp-pbar b{position:absolute;inset:0;border-radius:var(--r-pill);background:var(--disc);transform-origin:left center}\n.hp-ppet{position:absolute;top:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:var(--star);box-shadow:inset 0 0 0 3px var(--star-shade);transform:translateY(-50%)}\n.hp-pfl{flex:none;width:20px;height:32px}\n.hp-pbal{display:flex;justify-content:center;gap:var(--s-1);margin:0 auto var(--s-2)}\n.hp-pbal .hp-bal{display:block;width:22px;height:30px}\n.hp-srow{display:flex;align-items:center;justify-content:center;gap:var(--s-3);margin:0 auto var(--s-2)}\n.hp-srow>span{display:flex;align-items:center;gap:2px;min-height:var(--tap);padding:0 var(--s-2);border-radius:var(--r-pill);background:var(--line);opacity:.55}\n.hp-srow>span.on{background:var(--star-tint);opacity:1;box-shadow:inset 0 0 0 2px var(--star)}\n.hp-srow .hp-sr1 .hp-sri{width:18px;height:28px}\n.hp-sr2 i{display:block;opacity:.35}.hp-sr2 i.on{opacity:1}\n.hp-sr2 .hp-sri{display:block;width:26px;height:26px}\n.hp-sri{display:block}\n.hp-srow .ic{color:var(--ink-2)}\n.hp-srow b{font-size:var(--fs-3)}\nhtml.calm .hp-run.near .hp-tfi,html.calm .hp-tip{animation:none}\n.hp-tr small{font-size:var(--fs-2)} /* (the trails' star price: 16 px text, HERO-HOP-PLAY a11y) */\n@media (max-width:700px){\n  .hp-run{top:calc(var(--s-7) + 64px);padding:2px var(--s-2)}\n  .hp-bals i{width:14px;height:20px}\n  .hp-tipi{width:150px;height:75px}\n  .hp-srow{gap:var(--s-1)}\n}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- HOPART: the art of Sky Hop (HERO-HOP) ----------
   Its own Game Room part (hopart.<VER>.js, tools/build.py PARTS; GAME_PARTS loads it with the games). Only pictures: the course
   (67-game-skyhop.js) and its menu ask HOPART for canvases and stamp them. Everything is drawn by this code (no image files), once
   per course and screen size, never per frame (gradients only here, while a picture is made); colours are the --ill-* and --sc-*
   tokens and mixes of them; nothing here moves by itself, so calm mode needs no rule of its own (the callers stop their motion).
   Every world has its own platforms (their shape, not just their colour), its own four depths of scenery with their own
   silhouettes and things, its own clouds, birds and landing bits:
     Cloud Meadow    turf on a puffy cloud, daisies       hills, round trees, a windmill, a barn, balloons
     Windy Peaks     snowy rock ledges with icicles       jagged ranges, pine woods, cabins, flag lines
     Starry Night    rooftops hung with lanterns          a sleeping village with lit windows, a lighthouse, a big moon
     Rainbow Bridge  cake slices with dripping icing      a rainbow, ice-cream hills, lollipop woods, a cupcake house
     Sunset Isles    sand islands on warm rock            a low sun on the sea, islands with palms, sail boats
     Whirly Heights  wooden air-boat decks                windmills and pinwheels (their sails turn), kites
     Aurora Night    ice crystals under snow              northern lights, glaciers, igloos, snowy pines
     Star Castle     castle walls with battlements        castles on floating rocks, towers with flags, hedges
   HOPART.back(id, W, H, u, grad)  a world's scenery for a screen W x H with tiles of u pixels: {bg: the sky with its sun or moon,
                                   its far clouds and the farthest range (opaque, one period wide), L: three nearer bands
                                   [{c, par, bot, dv}] (par: how fast it slides, bot: its bottom edge as tiles from the screen's
                                   foot), P: the period, spin: the sails that turn [{l, x, y, r}], sx, sy: the sun's place}
   HOPART.plat(id, w, dep, kind, u) a platform w tiles wide and dep deep: {c, w, h, ox, oy, wt} (drawn wt tiles wide with its left
                                   edge ox tiles left of the floor and its top oy tiles above the walking line); kind: '' a floor,
                                   'q' one that crumbles, 'b' a bridge, 'm' one that moves, 's' a side ledge
   HOPART.cloud(id, px, k)         a drifting cloud of the world (k 0 far, 1 middle, 2 near)
   HOPART.bird(id, f, px)          a little bird: f 0 sitting, 1 and 2 flying
   HOPART.bit(kind, role, px)      a shaped landing bit: leaf, petal, flake, grain, chip, shard
   HOPART.sail(id, px), HOPART.twinkle(px)  a windmill's sails (turned by the course), a big star of the night sky
   HOPART.land(id)                 what a landing throws up in this world: [[kind, colour roles, how many] ...]
   HOPART.scene(c, id, grad, o)    a world's picture painted on the canvas c (the menu); o.u: pixels a tile
   HOPART.trail(x, pts, u)         the hop arcs of the menu's level path between the points pts */
const HOPART = (() => {
  const TAU = Math.PI * 2;
  const hs = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  // ---- colours: a role of the object art ('g2'), a scene token ('sc-sky') or [r, g, b]; mixes are made here ----
  const HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan', m: 'cream', e: 'grey', w: 'white', k: 'ink', s: 'skin' };
  const CC = {};
  const tri = c => {
    if (typeof c != 'string') return c;
    if (CC[c]) return CC[c];
    const name = c.slice(0, 3) == 'sc-' ? '--' + c : '--ill-' + (HUE[c[0]] || 'white') + (c[1] && !(c[0] == 'w' && c[1] == '1') ? '-' + c[1] : '');
    let h = '';
    try { h = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); } catch (e) {}
    const ok = /^#[0-9a-f]{6}$/i.test(h), n = ok ? parseInt(h.slice(1), 16) : 8421504, v = [n >> 16, n >> 8 & 255, n & 255];
    if (ok) CC[c] = v;
    return v;
  };
  const mx = (a, b, t) => { a = tri(a); b = tri(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const css = (c, al) => { c = tri(c); const r = Math.round(c[0]), g = Math.round(c[1]), b = Math.round(c[2]); return al == null ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${al})`; };
  const can = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  // ---- shapes ----
  const ell = (x, cx, cy, rx, ry, rot = 0) => { x.beginPath(); x.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); x.fill(); };
  const poly = (x, p) => { x.beginPath(); x.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill(); };
  const rrp = (x, a, b, w, h, r) => { r = Math.max(0, Math.min(r, w / 2, h / 2)); x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); };
  const rr = (x, a, b, w, h, r) => { rrp(x, a, b, w, h, r); x.fill(); };
  const lg = (x, x0, y0, x1, y1, ...st) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  const rg = (x, cx, cy, r0, r1, ...st) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  const glow = (x, cx, cy, r, c, a) => { x.fillStyle = rg(x, cx, cy, 0, r, 0, css(c, a), 1, css(c, 0)); x.fillRect(cx - r, cy - r, r * 2, r * 2); };
  const star = (x, cx, cy, n, r0, r1, rot = 0) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + i * Math.PI / n - Math.PI / 2, r = i % 2 ? r1 : r0; x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } x.closePath(); x.fill(); };
  const line = (x, c, w, a = 1) => { x.strokeStyle = css(c, a); x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke(); };
  // puffs: circles as one path
  const puffs = (x, list) => { x.beginPath(); for (const [a, b, r] of list) { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU); } };

  /* ================= the worlds ================= */
  // hz: the horizon haze (a scene token); dark: a night sky; sun: its light; cl: cloud [lit, shade]; bank: the cloud sea at the
  // foot; bird: its body and belly; land: what a landing throws up; up: how far a platform's things rise over the walking line
  const WD = {
    meadow: { sun: 'sun', cl: ['w', 'sc-blue-2'], bank: ['w', 'sc-sky'], bird: ['b', 'y1'], land: [['puff', ['w'], 3], ['w:petal', ['p', 'w', 'y'], 3], ['w:leaf', ['g', 'g1'], 2]], up: .5 },
    peaks: { sun: 'sun', cl: ['w', 'sc-sea-2'], bank: ['w', 'sc-sea-2'], bird: ['r', 'w'], land: [['w:flake', ['w', 'c1'], 5], ['puff', ['w'], 2]], up: .35 },
    night: { sun: 'moon', dark: 1, cl: ['v1', 'v2'], bank: ['v', 'v3'], bird: ['v1', 'm'], land: [['spark', ['y1', 'y'], 4], ['puff', ['v1'], 2]], up: .45 },
    rainbow: { sun: 'sun', cl: ['w', 'p1'], bank: ['w', 'p1'], bird: ['p', 'w'], land: [['conf', ['r', 'y', 'c', 'g', 'v', 'p'], 5], ['puff', ['p1'], 2]], up: .5 },
    sunset: { sun: 'low', cl: ['m1', 'p'], bank: ['m1', 'o1'], bird: ['w', 'e1'], land: [['w:grain', ['t', 't1', 't2'], 5], ['puff', ['t1'], 2]], up: .55 },
    whirl: { sun: 'sun', cl: ['w', 'c1'], bank: ['w', 'c1'], bird: ['o', 'm'], land: [['w:chip', ['n1', 't', 'n'], 3], ['w:leaf', ['g1', 'y'], 3], ['puff', ['w'], 1]], up: .95 },
    aurora: { sun: 'moon', dark: 1, cl: ['c1', 'b2'], bank: ['c1', 'b'], bird: ['w', 'c1'], land: [['w:shard', ['c1', 'w'], 4], ['spark', ['w', 'c1'], 2]], up: .35 },
    castle: { sun: 'sun', cl: ['w', 'v1'], bank: ['w', 'sc-lilac-2'], bird: ['v', 'w'], land: [['star', ['y'], 2], ['puff', ['e1'], 3], ['w:chip', ['e1', 'e'], 2]], up: .5 },
  };
  const wd = id => WD[id] || WD.meadow;

  /* ================= platforms ================= */
  // g: {x, u (pixels a tile), L, R (the floor's left and right), T (the walking line), W, D (pixels deep), w, kind, s (seed)}
  const outline = (g, c, a = .55) => line(g.x, c, Math.max(1.4, g.u * .035), a);
  // a puffy cloud body under the walking line (its top a little below it, so something can lie on it)
  function cloudBody(g, top, lit, shade, deep, ink) {
    const { x, u, L, R, W, D } = g, y0 = g.T + top * u, y1 = g.T + D - .3 * u, n = Math.max(1, Math.round(W / (.62 * u))), r = Math.min(.36 * u, W / n * .62), list = [];
    for (let i = 0; i < n; i++) list.push([L + (i + .5) * W / n, y1 - r * .15 + (hs(i, g.s) - .5) * r * .3, r * (.9 + hs(i, g.s + 3) * .25)]);
    for (let y = y0 + .36 * u; y < y1 - .1 * u; y += .5 * u) list.push([L + .02 * u, y, .2 * u], [R - .02 * u, y + .2 * u, .2 * u]);
    // the shade underneath, then the body lit from above, one outline round both
    x.fillStyle = css(deep);
    puffs(x, list.map(([a, b, q]) => [a + .05 * u, b + .09 * u, q]));
    x.fill();
    x.beginPath();
    rrp(x, L - .08 * u, y0, W + .16 * u, Math.max(.3 * u, y1 - y0), .26 * u);
    for (const [a, b, q] of list) { x.moveTo(a + q, b); x.arc(a, b, q, 0, TAU); }
    outline(g, ink);
    x.fillStyle = lg(x, 0, y0, 0, y1 + r, 0, css(lit), .55, css(mx(lit, shade, .55)), 1, css(shade));
    x.fill();
    // soft round shadows between the puffs and a gloss on the upper left
    x.fillStyle = css(deep, .22);
    for (let i = 0; i < n; i++) { const [a, b, q] = list[i]; ell(x, a + q * .25, b + q * .35, q * .62, q * .5); }
    x.fillStyle = css('w', .55);
    ell(x, L + Math.min(W * .25, .7 * u), y0 + .2 * u, Math.min(W * .16, .42 * u), .07 * u);
  }
  // a rock that tapers to points underneath; pts: how jagged; returns nothing (leaves the path filled and outlined)
  function rockBody(g, top, c0, c1, ink, o = {}) {
    const { x, u, L, R, W, D } = g, y0 = g.T + top * u, yb = g.T + D - .1 * u, tp = Math.min(D * .7, (o.taper || .75) * u), n = Math.max(1, Math.round(W / (1.1 * u)));
    const p = [L - .06 * u, y0, R + .06 * u, y0, R + .02 * u, yb - tp];
    for (let i = n; i > 0; i--) {
      const xa = L + W * (i - .28 + (hs(i, g.s) - .5) * .2) / n, xb = L + W * (i - .5) / n;
      p.push(xa, yb - tp * (.25 + hs(i, g.s + 5) * .25), xb + (hs(i, g.s + 2) - .5) * .2 * u, yb + (o.flat ? -tp * .5 : (hs(i, g.s + 9) - .6) * .3 * u));
    }
    p.push(L + .04 * u, yb - tp * .45, L - .02 * u, yb - tp);
    x.beginPath();
    x.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
    x.closePath();
    outline(g, ink);
    x.fillStyle = lg(x, 0, y0, 0, yb, 0, css(c0), 1, css(c1));
    x.fill();
    // facets: the right side of every point in shade, a few light flecks on the left
    x.save();
    x.clip();
    x.fillStyle = css(c1, .45);
    for (let i = 1; i <= n; i++) { const xb = L + W * (i - .5) / n; poly(x, [xb, y0 + .3 * u, xb + W / n * .55, y0 + .3 * u, xb + W / n * .5, yb, xb, yb + u]); }
    x.fillStyle = css('w', .16);
    for (let i = 0; i < n * 2; i++) rr(x, L + W * (i + .2 + hs(i, g.s + 4) * .4) / (n * 2), y0 + (.35 + hs(i, g.s + 6) * .5) * (yb - tp - y0 + .3 * u), .22 * u, .07 * u, .03 * u);
    x.restore();
  }
  // a band lying on top with a scalloped lower edge (grass, snow, icing, sand): from y0 over the walking line down to about y1
  function capBand(g, y0, y1, c0, c1, ink, o = {}) {
    const { x, u, L, R, W } = g, n = Math.max(2, Math.round(W / ((o.step || .34) * u))), a = L - (o.over == null ? .1 : o.over) * u, b = R + (o.over == null ? .1 : o.over) * u, dw = (b - a) / n;
    const ya = g.T + y0 * u, yb = g.T + y1 * u, rad = Math.min(.14 * u, (yb - ya) / 2);
    x.beginPath();
    x.moveTo(a + rad, ya);
    x.lineTo(b - rad, ya);
    x.quadraticCurveTo(b, ya, b, ya + rad);
    x.lineTo(b, yb);
    for (let i = n - 1; i >= 0; i--) {
      const d = (o.drip || 0) * u * (hs(i, g.s + 11) < .4 ? .35 + hs(i, g.s + 12) * .65 : .1), xa = a + (i + 1) * dw, xb2 = a + i * dw;
      x.bezierCurveTo(xa - dw * .08, yb + dw * .5 + d * 1.3, xb2 + dw * .08, yb + dw * .5 + d * 1.3, xb2, yb);
    }
    x.lineTo(a, ya + rad);
    x.quadraticCurveTo(a, ya, a + rad, ya);
    x.closePath();
    if (ink) outline(g, ink);
    x.fillStyle = lg(x, 0, ya, 0, yb + dw * .4, 0, css(c0), 1, css(c1));
    x.fill();
    x.fillStyle = css('w', o.gloss == null ? .5 : o.gloss);
    rr(x, a + .14 * u, ya + .045 * u, b - a - .28 * u, .05 * u, .03 * u);
  }
  // the shadow the cap throws on the body under it
  const underShade = (g, y, c, a = .28) => { g.x.fillStyle = css(c, a); rr(g.x, g.L - .02 * g.u, g.T + y * g.u, g.W + .04 * g.u, .12 * g.u, .06 * g.u); };
  const PLAT = {
    // Cloud Meadow: a puffy cloud with turf on top, grass blades and daisies
    meadow(g) {
      const { x, u, L, W } = g;
      cloudBody(g, .12, 'w', 'sc-blue-2', mx('sc-blue-2', 'b1', .5), mx('b2', 'b1', .4));
      underShade(g, .3, 'b2', .18);
      // blades behind the turf's top edge, then the turf
      x.fillStyle = css('g2');
      for (let i = 0, n = Math.round(W / (.3 * u)); i < n; i++) if (hs(i, g.s + 1) < .6) { const bx = L + (i + .3 + hs(i, g.s) * .4) * W / n, h = (.12 + hs(i, g.s + 2) * .14) * u; poly(x, [bx - .05 * u, g.T + .04 * u, bx + (hs(i, 7) - .5) * .1 * u, g.T - h, bx + .05 * u, g.T + .04 * u]); }
      capBand(g, -.03, .22, 'g1', 'g', 'g3', { gloss: .35 });
      x.fillStyle = css('g2', .55);
      for (let i = 0, n = Math.round(W / (.5 * u)); i < n; i++) ell(x, L + (i + .5 + (hs(i, g.s + 8) - .5) * .5) * W / n, g.T + .19 * u, .1 * u, .035 * u);
      for (let i = 0, n = Math.max(1, Math.round(W / (1.3 * u))); i < n; i++) {
        const fx = L + (i + .25 + hs(i, g.s + 3) * .5) * W / n, fy = g.T - (.16 + hs(i, g.s + 4) * .12) * u, pc = ['w', 'p1', 'y1'][Math.floor(hs(i, g.s + 5) * 3)];
        x.beginPath(); x.moveTo(fx, g.T + .05 * u); x.lineTo(fx, fy); line(x, 'g2', .035 * u);
        x.fillStyle = css(pc);
        for (let k = 0; k < 5; k++) ell(x, fx + Math.cos(k * 1.257) * .065 * u, fy + Math.sin(k * 1.257) * .065 * u, .05 * u, .05 * u);
        x.fillStyle = css(pc == 'y1' ? 'o' : 'y'); ell(x, fx, fy, .04 * u, .04 * u);
      }
    },
    // Windy Peaks: a ledge of blue-grey rock under a cap of snow, icicles under its edge
    peaks(g) {
      const { x, u, L, W, D } = g;
      rockBody(g, .08, mx('e1', 'b1', .35), mx('e2', 'b3', .45), mx('b3', 'k', .3));
      x.fillStyle = css('c1', .9);
      for (let i = 0, n = Math.max(2, Math.round(W / (.55 * u))); i < n; i++) if (hs(i, g.s + 21) < .7) { const ix = L + (i + .2 + hs(i, g.s + 22) * .6) * W / n, h = (.22 + hs(i, g.s + 23) * .3) * Math.min(u, D * .6); poly(x, [ix - .05 * u, g.T + .26 * u, ix + .05 * u, g.T + .26 * u, ix, g.T + .26 * u + h]); }
      underShade(g, .3, 'b3', .3);
      capBand(g, -.07, .2, 'w', mx('w', 'c1', .6), mx('b2', 'c2', .5), { drip: .16, step: .42, gloss: 0 });
      x.fillStyle = css('w');
      for (let i = 0, n = Math.max(1, Math.round(W / (.9 * u))); i < n; i++) ell(x, L + (i + .5 + (hs(i, g.s + 24) - .5) * .5) * W / n, g.T - .05 * u, .3 * u, .07 * u);
    },
    // Starry Night: a rooftop: an eave with turned-up ends, a wall with lit windows that fades away below, lanterns on a string
    night(g) {
      const { x, u, L, R, W, D } = g, wy = g.T + .2 * u, wh = D - .25 * u, wl = L + .16 * u, ww = W - .32 * u;
      x.fillStyle = lg(x, 0, wy, 0, wy + wh, 0, css(mx('v3', 'k', .25)), .55, css(mx('v3', 'k', .35), .92), 1, css(mx('v3', 'k', .4), 0));
      x.fillRect(wl, wy, ww, wh);
      x.fillStyle = lg(x, 0, wy, 0, wy + wh, 0, css('v2', .5), 1, css('v2', 0));
      x.fillRect(wl, wy, .12 * u, wh);
      for (let row = 0, ny = Math.max(1, Math.floor((wh - .3 * u) / (.8 * u))); row < ny; row++) {
        for (let i = 0, n = Math.max(1, Math.floor(ww / (.8 * u))); i < n; i++) {
          if (hs(i + row * 7, g.s + 31) < .28 && n > 1) continue;
          const cx = wl + (i + .5) * ww / n, cy = wy + (.5 + row * .8) * u, a = Math.max(0, 1 - (cy - wy) / wh * 1.1);
          glow(x, cx, cy, .42 * u, 'y', .3 * a);
          x.fillStyle = css(mx('y1', 'o1', hs(i, row + g.s)), a);
          rrp(x, cx - .13 * u, cy - .18 * u, .26 * u, .34 * u, .12 * u); x.fill();
          x.fillStyle = css(mx('v3', 'k', .3), a);
          x.fillRect(cx - .012 * u, cy - .18 * u, .024 * u, .34 * u);
          x.fillRect(cx - .13 * u, cy - .02 * u, .26 * u, .024 * u);
        }
      }
      // the eave: planks seen a little from above, a moonlit edge, tips that turn up
      x.beginPath();
      x.moveTo(L - .3 * u, g.T - .14 * u);
      x.quadraticCurveTo(L - .1 * u, g.T - .02 * u, L + .1 * u, g.T - .01 * u);
      x.lineTo(R - .1 * u, g.T - .01 * u);
      x.quadraticCurveTo(R + .1 * u, g.T - .02 * u, R + .3 * u, g.T - .14 * u);
      x.quadraticCurveTo(R + .16 * u, g.T + .24 * u, R - .04 * u, g.T + .25 * u);
      x.lineTo(L + .04 * u, g.T + .25 * u);
      x.quadraticCurveTo(L - .16 * u, g.T + .24 * u, L - .3 * u, g.T - .14 * u);
      x.closePath();
      outline(g, mx('v3', 'k', .6), .8);
      x.fillStyle = lg(x, 0, g.T - .05 * u, 0, g.T + .25 * u, 0, css(mx('v', 'p', .25)), .4, css('v2'), 1, css('v3'));
      x.fill();
      x.fillStyle = css('v1', .85);
      rr(x, L + .02 * u, g.T - .005 * u, W - .04 * u, .045 * u, .02 * u);
      x.fillStyle = css('v3', .5);
      for (let i = 1, n = Math.round(W / (.42 * u)); i < n; i++) x.fillRect(L + i * W / n, g.T + .06 * u, .02 * u, .17 * u);
      // the lanterns: a string that sags between the eave's ends
      if (W > 1.4 * u && D > .7 * u) {
        const n = Math.max(2, Math.round(W / (1.05 * u))), sag = .3 * u, yy = t => g.T + .27 * u + sag * 4 * t * (1 - t);
        x.beginPath();
        for (let i = 0; i <= 16; i++) x.lineTo(L + .1 * u + (W - .2 * u) * i / 16, yy(i / 16));
        line(x, mx('v3', 'k', .5), .025 * u, .9);
        for (let i = 0; i < n; i++) {
          const t = (i + .5) / n, cx = L + .1 * u + (W - .2 * u) * t, cy = yy(t) + .15 * u, c = ['o', 'r1', 'y'][(i + Math.floor(g.s)) % 3];
          glow(x, cx, cy, .5 * u, 'y', .34);
          x.fillStyle = css(mx(c, 'r2', .25)); ell(x, cx, cy, .115 * u, .14 * u);
          x.fillStyle = css(mx(c, 'y1', .35)); ell(x, cx - .02 * u, cy - .02 * u, .075 * u, .1 * u);
          x.fillStyle = css('y1', .9); ell(x, cx - .03 * u, cy - .04 * u, .03 * u, .05 * u);
          x.fillStyle = css(mx('v3', 'k', .5)); x.fillRect(cx - .05 * u, cy - .16 * u, .1 * u, .035 * u); x.fillRect(cx - .04 * u, cy + .125 * u, .08 * u, .03 * u);
        }
      }
    },
    // Rainbow Bridge: a slice of cake: sponge in layers, pink icing that drips over the edge, sprinkles
    rainbow(g) {
      const { x, u, L, W, D } = g, y0 = g.T + .1 * u, h = D - .3 * u;
      rrp(x, L - .04 * u, y0, W + .08 * u, h, .2 * u);
      outline(g, mx('n2', 'p3', .5));
      x.fillStyle = lg(x, 0, y0, 0, y0 + h, 0, css('m'), .6, css('t1'), 1, css('t'));
      x.fill();
      x.save();
      x.clip();
      for (let y = y0 + .52 * u, k = 0; y < y0 + h - .12 * u; y += .5 * u, k++) {
        x.fillStyle = css(k % 2 ? 'y1' : 'p'); x.fillRect(L - u, y, W + 2 * u, .11 * u);
        x.fillStyle = css(k % 2 ? 'y' : 'p2', .5); x.fillRect(L - u, y + .08 * u, W + 2 * u, .03 * u);
      }
      x.fillStyle = css('n1', .28);
      for (let i = 0, n = Math.round(W * h / (u * u) * 7); i < n; i++) ell(x, L + hs(i, g.s + 41) * W, y0 + .3 * u + hs(i, g.s + 42) * (h - .3 * u), .022 * u, .022 * u);
      x.fillStyle = lg(x, L, 0, L + W, 0, 0, css('w', .2), .3, css('w', 0), .75, css('n2', 0), 1, css('n2', .22));
      x.fillRect(L - u, y0, W + 2 * u, h);
      x.restore();
      underShade(g, .3, 'n2', .22);
      capBand(g, -.06, .2, 'p1', 'p', 'p3', { drip: .3, step: .36, gloss: .7 });
      const SP = ['r', 'y', 'c', 'g', 'v', 'w', 'o'];
      for (let i = 0, n = Math.round(W / (.2 * u)); i < n; i++) {
        const sx = L + (i + hs(i, g.s + 43)) * W / n, sy = g.T + (.02 + hs(i, g.s + 44) * .17) * u;
        x.save(); x.translate(sx, sy); x.rotate(hs(i, g.s + 45) * 3);
        x.fillStyle = css(SP[Math.floor(hs(i, g.s + 46) * 7)]); rr(x, -.05 * u, -.016 * u, .1 * u, .034 * u, .017 * u);
        x.restore();
      }
    },
    // Sunset Isles: a small island: warm rock with layers, sand on top, tufts of beach grass, a shell
    sunset(g) {
      const { x, u, L, W } = g;
      rockBody(g, .1, mx('o1', 'n1', .45), mx('n2', 'r3', .35), mx('n3', 'r3', .4), { taper: .9 });
      x.save();
      x.globalCompositeOperation = 'source-atop';
      for (let k = 0; k < 4; k++) { x.fillStyle = css(k % 2 ? 'o1' : 'n3', .16); x.fillRect(L - u, g.T + (.42 + k * .26) * u, W + 2 * u, .08 * u); }
      x.restore();
      underShade(g, .3, 'n3', .3);
      x.fillStyle = css('g2');
      for (let i = 0, n = Math.max(1, Math.round(W / (1.1 * u))); i < n; i++) {
        const bx = L + (i + .2 + hs(i, g.s + 51) * .6) * W / n;
        for (let k = -2; k <= 2; k++) { x.fillStyle = css(k % 2 ? 'g' : 'g2'); poly(x, [bx - .03 * u, g.T + .04 * u, bx + k * .09 * u, g.T - (.3 - Math.abs(k) * .06) * u, bx + .04 * u, g.T + .04 * u]); }
      }
      capBand(g, -.04, .2, 't1', 't', mx('t3', 'n2', .4), { step: .5, gloss: .4 });
      x.fillStyle = css('t2', .5);
      for (let i = 0, n = Math.round(W / (.16 * u)); i < n; i++) ell(x, L + hs(i, g.s + 52) * W, g.T + (.03 + hs(i, g.s + 53) * .16) * u, .016 * u, .012 * u);
      if (W > 1.6 * u) { const sx = L + W * (.55 + hs(1, g.s + 54) * .3); x.fillStyle = css('p'); star(x, sx, g.T + .09 * u, 5, .09 * u, .04 * u, hs(2, g.s)); x.fillStyle = css('p1'); star(x, sx - .01 * u, g.T + .085 * u, 5, .05 * u, .025 * u, hs(2, g.s)); }
    },
    // Whirly Heights: the deck of a little air boat: planks on a round wooden hull, a red rail, a pinwheel at the stern
    whirl(g) {
      const { x, u, L, R, W, D } = g, y0 = g.T + .16 * u, yb = g.T + D - .12 * u, k = Math.min(.9 * u, W * .3);
      x.beginPath();
      x.moveTo(L - .1 * u, y0);
      x.lineTo(R + .1 * u, y0);
      x.lineTo(R + .06 * u, Math.max(y0, yb - k));
      x.quadraticCurveTo(R, yb, R - k, yb);
      x.lineTo(L + k, yb);
      x.quadraticCurveTo(L, yb, L - .06 * u, Math.max(y0, yb - k));
      x.closePath();
      outline(g, 'n3', .75);
      x.fillStyle = lg(x, 0, y0, 0, yb, 0, css('n1'), .5, css('n'), 1, css('n2'));
      x.fill();
      x.save();
      x.clip();
      for (let y = y0 + .3 * u, i = 0; y < yb; y += .26 * u, i++) {
        x.fillStyle = css('n3', .32); x.fillRect(L - u, y, W + 2 * u, .028 * u);
        x.fillStyle = css('t1', .22); x.fillRect(L - u, y + .028 * u, W + 2 * u, .022 * u);
        for (let j = 0, n = Math.round(W / (.9 * u)) + 1; j < n; j++) { x.fillStyle = css('n3', .3); x.fillRect(L + ((j + (i % 2) * .5) / n) * W, y - .26 * u, .022 * u, .26 * u); }
      }
      x.fillStyle = lg(x, L, 0, R, 0, 0, css('w', .16), .35, css('w', 0), .7, css('n3', 0), 1, css('n3', .35));
      x.fillRect(L - u, y0, W + 2 * u, D);
      x.restore();
      for (let i = 0, n = Math.floor(W / (1.4 * u)); i < n && D > .8 * u; i++) {
        const cx = L + (i + .5) * W / n + .2 * u, cy = y0 + .42 * u;
        x.fillStyle = css('y2'); ell(x, cx, cy, .15 * u, .15 * u);
        x.fillStyle = lg(x, 0, cy - .1 * u, 0, cy + .1 * u, 0, css('b3'), 1, css('c')); ell(x, cx, cy, .105 * u, .105 * u);
        x.fillStyle = css('w', .7); ell(x, cx - .035 * u, cy - .04 * u, .035 * u, .022 * u, -.6);
      }
      // the red trim under the deck, then the deck boards
      x.fillStyle = css('r2'); rr(x, L - .14 * u, g.T + .14 * u, W + .28 * u, .1 * u, .05 * u);
      x.fillStyle = css('r'); rr(x, L - .14 * u, g.T + .13 * u, W + .28 * u, .065 * u, .03 * u);
      rrp(x, L - .12 * u, g.T - .02 * u, W + .24 * u, .17 * u, .07 * u);
      outline(g, 'n3', .7);
      x.fillStyle = lg(x, 0, g.T, 0, g.T + .15 * u, 0, css('m'), 1, css('t')); x.fill();
      x.fillStyle = css('n2', .4);
      for (let i = 1, n = Math.round(W / (.4 * u)); i < n; i++) x.fillRect(L + i * W / n, g.T, .02 * u, .14 * u);
      x.fillStyle = css('w', .6); rr(x, L, g.T + .005 * u, W, .035 * u, .017 * u);
      // a pinwheel on a stick at the left end (behind the walking line: small and pale enough not to look like something to hit)
      if (W > 1.8 * u) {
        const px = L + .22 * u, py = g.T - .62 * u, r = .22 * u;
        x.beginPath(); x.moveTo(px, g.T + .02 * u); x.lineTo(px, py); line(x, 'n2', .04 * u);
        ['r', 'y', 'c', 'g'].forEach((c, i) => {
          x.save(); x.translate(px, py); x.rotate(i * TAU / 4 + .3);
          x.fillStyle = css(c); poly(x, [0, 0, r, -r * .15, r * .55, -r * .7]);
          x.fillStyle = css(c + '2'); poly(x, [0, 0, r * .55, -r * .7, r * .1, -r * .55]);
          x.restore();
        });
        x.fillStyle = css('w'); ell(x, px, py, .04 * u, .04 * u);
      }
    },
    // Aurora Night: a crystal of ice with facets, snow on top, a pale glow round it
    aurora(g) {
      const { x, u, L, R, W, D } = g, y0 = g.T + .08 * u, yb = g.T + D - .08 * u, n = Math.max(1, Math.round(W / (1.25 * u))), tp = Math.min(D * .62, .8 * u);
      const p = [L - .04 * u, y0, R + .04 * u, y0, R + .1 * u, y0 + (yb - tp - y0) * .5, R - .02 * u, yb - tp];
      const tips = [];
      for (let i = n; i > 0; i--) { const xb = L + W * (i - .5 + (hs(i, g.s + 61) - .5) * .3) / n; tips.push(xb); p.push(xb, yb - hs(i, g.s + 62) * .15 * u); if (i > 1) p.push(L + W * (i - 1) / n, yb - tp * (.55 + hs(i, g.s + 63) * .3)); }
      p.push(L + .02 * u, yb - tp, L - .1 * u, y0 + (yb - tp - y0) * .5);
      glow(x, L + W / 2, y0 + D * .45, Math.max(W * .62, u), 'c1', .16);
      x.beginPath();
      x.moveTo(p[0], p[1]);
      for (let i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
      x.closePath();
      outline(g, mx('b3', 'k', .2), .7);
      x.fillStyle = lg(x, 0, y0, 0, yb, 0, css('c1'), .45, css('c'), 1, css(mx('b', 'b2', .5)));
      x.fill();
      x.save();
      x.clip();
      tips.forEach((tx, i) => {
        x.fillStyle = css('b2', .28); poly(x, [tx, yb + u, tx + W / n * .6, y0, tx + W / n * .1, y0]);
        x.fillStyle = css('w', .32); poly(x, [tx, yb + u, tx - W / n * .5, y0, tx - W / n * .22, y0]);
        x.fillStyle = css('w', .18); poly(x, [tx - W / n * .05, yb, tx + W / n * .22, y0, tx + W / n * .3, y0]);
      });
      x.fillStyle = css('w', .5);
      for (let i = 0; i < n * 2; i++) star(x, L + hs(i, g.s + 64) * W, y0 + (.3 + hs(i, g.s + 65) * .5) * (yb - tp - y0 + .4 * u), 4, .06 * u, .015 * u);
      x.restore();
      underShade(g, .26, 'b3', .25);
      capBand(g, -.06, .17, 'w', mx('w', 'c1', .7), mx('b2', 'c2', .4), { step: .5, drip: .07, gloss: 0 });
      x.fillStyle = css('w');
      for (let i = 0, m = Math.max(1, Math.round(W / (.8 * u))); i < m; i++) ell(x, L + (i + .5 + (hs(i, g.s + 66) - .5) * .5) * W / m, g.T - .04 * u, .28 * u, .06 * u);
    },
    // Star Castle: a castle wall: stone blocks, battlements behind the walk, an arched window with a light, a pennant, a stepped foot
    castle(g) {
      const { x, u, L, R, W, D } = g, y0 = g.T + .08 * u, yb = g.T + D - .1 * u, st = Math.min(.42 * u, D * .3), c0 = mx('e1', 'v1', .35), c1 = mx('e', 'v', .4), ink = mx('v3', 'k', .25);
      // the battlements behind (paler: they are a step back)
      for (let i = 0, n = Math.max(2, Math.round(W / (.62 * u))); i < n; i++) {
        const bx = L + (i + .16) * W / n, bw = W / n * .6;
        x.fillStyle = css(mx(c1, 'w', .25)); rr(x, bx + .03 * u, g.T - .3 * u, bw, .34 * u, .04 * u);
        x.fillStyle = css(mx(c0, 'w', .45)); rr(x, bx, g.T - .32 * u, bw - .03 * u, .34 * u, .04 * u);
      }
      x.beginPath();
      x.moveTo(L - .05 * u, y0); x.lineTo(R + .05 * u, y0); x.lineTo(R + .05 * u, yb - st);
      x.lineTo(R - .14 * u, yb - st); x.lineTo(R - .14 * u, yb - st * .5); x.lineTo(R - .34 * u, yb - st * .5); x.lineTo(R - .34 * u, yb);
      x.lineTo(L + .34 * u, yb); x.lineTo(L + .34 * u, yb - st * .5); x.lineTo(L + .14 * u, yb - st * .5); x.lineTo(L + .14 * u, yb - st); x.lineTo(L - .05 * u, yb - st);
      x.closePath();
      outline(g, ink, .7);
      x.fillStyle = lg(x, 0, y0, 0, yb, 0, css(c0), 1, css(c1));
      x.fill();
      x.save();
      x.clip();
      for (let y = y0 + .34 * u, r = 0; y < yb; y += .3 * u, r++) {
        x.fillStyle = css(ink, .2); x.fillRect(L - u, y, W + 2 * u, .025 * u);
        x.fillStyle = css('w', .25); x.fillRect(L - u, y + .025 * u, W + 2 * u, .02 * u);
        for (let bx = L - (r % 2) * .3 * u; bx < R + u; bx += .6 * u) {
          x.fillStyle = css(ink, .2); x.fillRect(bx, y - .3 * u, .025 * u, .3 * u);
          if (hs(Math.round(bx / u * 5), r + g.s) < .16) { x.fillStyle = css('v', .14); x.fillRect(bx + .025 * u, y - .28 * u, .57 * u, .28 * u); }
        }
      }
      x.fillStyle = lg(x, L, 0, R, 0, 0, css('w', .2), .3, css('w', 0), .7, css(ink, 0), 1, css(ink, .28));
      x.fillRect(L - u, y0, W + 2 * u, D);
      x.restore();
      // arched windows with a warm light; a pennant between them on a wide wall
      for (let i = 0, n = Math.floor(W / (1.5 * u)); i < n && D > 1 * u; i++) {
        const cx = L + (i + .5) * W / n + (n > 1 ? 0 : .3 * u), cy = y0 + .62 * u;
        glow(x, cx, cy, .4 * u, 'y1', .3);
        x.fillStyle = css(ink); x.beginPath(); x.moveTo(cx - .13 * u, cy + .2 * u); x.lineTo(cx - .13 * u, cy - .04 * u); x.arc(cx, cy - .04 * u, .13 * u, Math.PI, 0); x.lineTo(cx + .13 * u, cy + .2 * u); x.closePath(); x.fill();
        x.fillStyle = lg(x, 0, cy - .15 * u, 0, cy + .2 * u, 0, css('y1'), 1, css('o1')); x.beginPath(); x.moveTo(cx - .09 * u, cy + .17 * u); x.lineTo(cx - .09 * u, cy - .04 * u); x.arc(cx, cy - .04 * u, .09 * u, Math.PI, 0); x.lineTo(cx + .09 * u, cy + .17 * u); x.closePath(); x.fill();
      }
      if (W > 2.6 * u && D > 1 * u) {
        const bx = L + W * .5 + .75 * u, by = y0 + .26 * u, c = ['p', 'v', 'c'][Math.floor(g.s) % 3];
        x.fillStyle = css(c + '2'); poly(x, [bx - .17 * u, by, bx + .19 * u, by, bx + .19 * u, by + .42 * u, bx + .01 * u, by + .32 * u, bx - .17 * u, by + .42 * u]);
        x.fillStyle = css(c); poly(x, [bx - .17 * u, by, bx + .13 * u, by, bx + .13 * u, by + .38 * u, bx - .01 * u, by + .3 * u, bx - .17 * u, by + .4 * u]);
        x.fillStyle = css('y'); star(x, bx - .02 * u, by + .15 * u, 5, .08 * u, .035 * u);
      }
      underShade(g, .24, ink, .25);
      rrp(x, L - .1 * u, g.T - .03 * u, W + .2 * u, .22 * u, .06 * u);
      outline(g, ink, .7);
      x.fillStyle = lg(x, 0, g.T, 0, g.T + .2 * u, 0, css('w'), 1, css(mx('e1', 'v1', .5))); x.fill();
      x.fillStyle = css(ink, .18);
      for (let i = 1, n = Math.round(W / (.6 * u)); i < n; i++) x.fillRect(L + i * W / n, g.T + .02 * u, .02 * u, .16 * u);
    },
  };
  // a bridge: planks between two posts with a rope that sags; rb: every plank a colour of the rainbow
  function bridge(g, rb) {
    const { x, u, L, R, W } = g, n = Math.max(3, Math.round(W / (.34 * u))), dw = W / n, H = ['r', 'o', 'y', 'g', 'c', 'b', 'v'];
    x.fillStyle = css('n3', .8); rr(x, L - .05 * u, g.T + .14 * u, W + .1 * u, .12 * u, .05 * u);
    for (let i = 0; i < n; i++) {
      const c = rb ? H[i % 7] : (i % 2 ? 'n' : 'n1'), a = L + i * dw;
      rrp(x, a + .02 * u, g.T - .02 * u, dw - .04 * u, .2 * u, .05 * u);
      line(x, rb ? mx(c, 'k', .45) : 'n3', Math.max(1.2, .03 * u), .7);
      x.fillStyle = lg(x, 0, g.T, 0, g.T + .18 * u, 0, css(rb ? mx(c, 'w', .3) : mx(c, 't1', .3)), 1, css(rb ? c : mx(c, 'n2', .4)));
      x.fill();
      x.fillStyle = css('w', rb ? .5 : .3); rr(x, a + .05 * u, g.T + .005 * u, dw - .1 * u, .04 * u, .02 * u);
    }
    for (const px of [L - .02 * u, R + .02 * u]) {
      x.fillStyle = css('n3'); rr(x, px - .06 * u, g.T - .5 * u, .13 * u, .74 * u, .05 * u);
      x.fillStyle = css(rb ? 'w' : 'n1'); rr(x, px - .06 * u, g.T - .5 * u, .09 * u, .72 * u, .04 * u);
      x.fillStyle = css(rb ? 'p' : 'y'); ell(x, px, g.T - .5 * u, .08 * u, .08 * u);
    }
    x.beginPath();
    for (let i = 0; i <= 20; i++) { const t = i / 20; x.lineTo(L + W * t, g.T - .42 * u + .3 * u * 4 * t * (1 - t)); }
    line(x, rb ? 'w' : 't1', .04 * u, .95);
  }
  // a floor that crumbles: cracks from the top, a warm edge on the walking line, chips missing from its top corners
  function cracks(g) {
    const { x, u, L, W, D } = g;
    x.save();
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = css('o1', .55);
    rr(x, L - .2 * u, g.T - .06 * u, W + .4 * u, .1 * u, .04 * u);
    for (let i = 0, n = Math.max(1, Math.round(W / (.8 * u))); i < n; i++) {
      let cx = L + (i + .3 + hs(i, g.s + 71) * .4) * W / n, cy = g.T + .04 * u;
      x.beginPath(); x.moveTo(cx, cy);
      for (let k = 0; k < 4 && cy < g.T + D - .4 * u; k++) { cx += (hs(i * 9 + k, g.s + 72) - .5) * .34 * u; cy += (.16 + hs(i * 9 + k, g.s + 73) * .14) * u; x.lineTo(cx, cy); if (k == 1) { x.lineTo(cx + .14 * u, cy + .08 * u); x.moveTo(cx, cy); } }
      line(x, 'k', Math.max(1.4, .04 * u), .5);
    }
    x.restore();
  }
  const PL = {};
  function plat(id, w, dep, kind, u) {
    u = Math.max(8, Math.round(u));
    const key = [id, w, dep, kind, u].join();
    if (PL[key]) return PL[key];
    const mxm = .4, up = kind == 'b' ? .65 : wd(id).up, dn = dep + .3, c = can((w + 2 * mxm) * u, (up + dn) * u), x = c.getContext('2d');
    const g = { x, u, w, L: mxm * u, R: (mxm + w) * u, T: up * u, W: w * u, D: dep * u, kind, s: w * 7.3 + dep * 3.1 };
    try {
      if (kind == 'b') bridge(g, id == 'rainbow');
      else (PLAT[id] || PLAT.meadow)(g);
      if (kind == 'q') cracks(g);
    } catch (e) {}
    return (PL[key] = { c, w: c.width, h: c.height, ox: mxm, oy: up, wt: w + 2 * mxm, p: Promise.resolve() });
  }

  /* ================= scenery ================= */
  // a ridge line: base and waves [[amplitude, whole waves a period, phase] ...] in pixels; jag: straight pieces between n points
  const wav = (P, base, ws) => X => { let y = base; for (const [a, f, ph] of ws) y += a * Math.sin(TAU * f * X / P + ph); return y; };
  const jag = (P, base, amp, n, seed, soft = 0) => X => {
    const t = ((X / P) % 1 + 1) % 1 * n, i = Math.floor(t), f = t - i, h = k => (k % 2 ? .15 : .75) * (.55 + hs(k % n, seed) * .9);
    const e = soft ? f * f * (3 - 2 * f) * soft + f * (1 - soft) : f;
    return base - amp * (h(i) + (h(i + 1) - h(i)) * e);
  };
  // a hill: the ridge f filled from colour c0 at its crest to c1 at the band's foot, a light rim just inside the crest
  function hill(x, P, bh, f, c0, c1, rim = .35, rc = 'w') {
    let top = bh;
    x.beginPath();
    x.moveTo(0, bh);
    for (let X = 0; X <= P + 4; X += 4) { const y = f(X); if (y < top) top = y; x.lineTo(X, y); }
    x.lineTo(P, bh);
    x.closePath();
    x.fillStyle = lg(x, 0, top, 0, bh, 0, css(c0), 1, css(c1));
    x.fill();
    if (rim) {
      x.beginPath();
      for (let X = 0; X <= P + 4; X += 4) x.lineTo(X, f(X) + 2.5);
      line(x, rc, 3, rim);
    }
  }
  // snow (or light) on the upper part of a jagged ridge
  function caps(x, P, f, depth, c, a = 1) {
    x.fillStyle = css(c, a);
    x.beginPath();
    for (let X = 0; X <= P + 4; X += 4) x.lineTo(X, f(X));
    for (let X = P + 4; X >= 0; X -= 4) { const y = f(X); x.lineTo(X, y + Math.max(0, depth - (y - f.top)) * (.5 + .5 * Math.sin(X * .07) * Math.sin(X * .023))); }
    x.closePath();
    x.fill();
  }
  // things along a ridge, each drawn again past the seam so the band repeats cleanly
  function row(x, P, f, n, seed, draw, m = 120) {
    for (let i = 0; i < n; i++) {
      const X = (i + .15 + hs(i, seed) * .7) * P / n, y = f(X);
      draw(X, y, i);
      if (X < m) { x.save(); x.translate(P, 0); draw(X, y, i); x.restore(); }
      if (X > P - m) { x.save(); x.translate(-P, 0); draw(X, y, i); x.restore(); }
    }
  }
  // ---- things (x: the context; at px, py: where it stands; s: pixels a unit; colours as roles or mixes) ----
  const TH = {
    tree(x, px, py, s, c = 'g', c2 = 'g2', tr = 'n2') {
      x.fillStyle = css(tr); rr(x, px - .07 * s, py - .5 * s, .14 * s, .56 * s, .04 * s);
      x.fillStyle = css(c2); puffs(x, [[px + .04 * s, py - .78 * s, .36 * s], [px - .26 * s, py - .58 * s, .24 * s], [px + .3 * s, py - .56 * s, .24 * s]]); x.fill();
      x.fillStyle = css(c); puffs(x, [[px - .03 * s, py - .84 * s, .31 * s], [px - .3 * s, py - .63 * s, .2 * s], [px + .22 * s, py - .64 * s, .2 * s]]); x.fill();
      x.fillStyle = css('w', .22); ell(x, px - .12 * s, py - .96 * s, .14 * s, .09 * s, -.5);
    },
    pine(x, px, py, s, c = 'g2', c2 = 'g3', snow) {
      x.fillStyle = css('n3'); x.fillRect(px - .05 * s, py - .2 * s, .1 * s, .24 * s);
      for (let k = 0; k < 3; k++) {
        const w = (.36 - k * .08) * s, y = py - (.12 + k * .34) * s;
        x.fillStyle = css(c2); poly(x, [px - w, y, px + w, y, px, y - .58 * s]);
        x.fillStyle = css(c); poly(x, [px - w, y, px + w * .15, y, px, y - .58 * s]);
        if (snow) { x.fillStyle = css(snow, .9); poly(x, [px - w * .45, y - .32 * s, px + w * .4, y - .34 * s, px, y - .58 * s]); }
      }
    },
    palm(x, px, py, s, c = 'g', c2 = 'g2', tr = 'n') {
      x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + .22 * s, py - .6 * s, px + .08 * s, py - 1.15 * s); line(x, tr, .1 * s);
      const tx = px + .08 * s, ty = py - 1.15 * s;
      for (let k = 0; k < 6; k++) {
        const a = -2.9 + k * .56, ex = tx + Math.cos(a) * .58 * s, ey = ty + Math.sin(a) * .3 * s + .2 * s;
        x.fillStyle = css(k % 2 ? c : c2);
        x.beginPath(); x.moveTo(tx, ty); x.quadraticCurveTo(tx + Math.cos(a) * .4 * s, ty - .3 * s, ex, ey); x.quadraticCurveTo(tx + Math.cos(a) * .3 * s, ty - .02 * s, tx, ty); x.fill();
      }
      x.fillStyle = css('n2'); ell(x, tx, ty + .04 * s, .07 * s, .06 * s);
    },
    house(x, px, py, s, wall = 'm', roof = 'r', lit) {
      x.fillStyle = css(mx(wall, 'k', .18)); x.fillRect(px - .32 * s, py - .42 * s, .68 * s, .46 * s);
      x.fillStyle = css(wall); x.fillRect(px - .32 * s, py - .42 * s, .46 * s, .46 * s);
      x.fillStyle = css(mx(roof, 'k', .22)); poly(x, [px - .42 * s, py - .4 * s, px + .44 * s, py - .4 * s, px + .04 * s, py - .8 * s]);
      x.fillStyle = css(roof); poly(x, [px - .42 * s, py - .4 * s, px + .16 * s, py - .4 * s, px + .04 * s, py - .8 * s]);
      if (lit) glow(x, px - .1 * s, py - .2 * s, .34 * s, 'y', .5);
      x.fillStyle = css(lit ? 'y1' : mx(wall, 'k', .45)); rr(x, px - .2 * s, py - .3 * s, .17 * s, .19 * s, .03 * s);
      x.fillStyle = css(lit ? 'y' : mx(wall, 'k', .5)); rr(x, px + .1 * s, py - .3 * s, .14 * s, .17 * s, .03 * s);
    },
    mill(x, px, py, s, wall = 'm', roof = 'r') {
      x.fillStyle = css(mx(wall, 'k', .16)); poly(x, [px - .26 * s, py, px - .15 * s, py - 1 * s, px + .17 * s, py - 1 * s, px + .28 * s, py]);
      x.fillStyle = css(wall); poly(x, [px - .26 * s, py, px - .15 * s, py - 1 * s, px + .04 * s, py - 1 * s, px + .08 * s, py]);
      x.fillStyle = css(roof); poly(x, [px - .22 * s, py - .98 * s, px + .24 * s, py - .98 * s, px + .01 * s, py - 1.3 * s]);
      x.fillStyle = css(mx(wall, 'k', .5)); rr(x, px - .07 * s, py - .3 * s, .14 * s, .3 * s, .07 * s);
    },
    tower(x, px, py, s, wall = 'w', roof = 'v', flag = 'p', h = 1.5) {
      x.fillStyle = css(mx(wall, 'v', .3)); x.fillRect(px - .2 * s, py - h * s, .42 * s, h * s + 2);
      x.fillStyle = css(wall); x.fillRect(px - .2 * s, py - h * s, .26 * s, h * s + 2);
      x.fillStyle = css(mx(wall, 'v', .3)); for (let k = -1; k <= 1; k++) x.fillRect(px + k * .17 * s - .07 * s, py - (h + .1) * s, .13 * s, .12 * s);
      x.fillStyle = css(mx(roof, 'k', .2)); poly(x, [px - .28 * s, py - (h + .06) * s, px + .3 * s, py - (h + .06) * s, px + .01 * s, py - (h + .72) * s]);
      x.fillStyle = css(roof); poly(x, [px - .28 * s, py - (h + .06) * s, px + .08 * s, py - (h + .06) * s, px + .01 * s, py - (h + .72) * s]);
      x.fillStyle = css('y1'); rr(x, px - .07 * s, py - (h - .3) * s, .13 * s, .24 * s, .065 * s);
      x.fillStyle = css(mx(wall, 'k', .4)); x.fillRect(px, py - (h + 1) * s, .025 * s, .3 * s);
      x.fillStyle = css(flag); poly(x, [px + .025 * s, py - (h + 1) * s, px + .3 * s, py - (h + .9) * s, px + .025 * s, py - (h + .8) * s]);
    },
    lolly(x, px, py, s, c = 'p', c2 = 'w') {
      x.fillStyle = css('w'); rr(x, px - .035 * s, py - .7 * s, .07 * s, .74 * s, .03 * s);
      x.fillStyle = css(mx(c, 'k', .16)); ell(x, px + .03 * s, py - .9 * s, .33 * s, .33 * s);
      x.fillStyle = css(c); ell(x, px, py - .93 * s, .31 * s, .31 * s);
      x.beginPath();
      for (let a = 0; a < 15; a += .25) x.lineTo(px + Math.cos(a) * a * .019 * s, py - .93 * s + Math.sin(a) * a * .019 * s);
      line(x, c2, .05 * s, .85);
      x.fillStyle = css('w', .5); ell(x, px - .12 * s, py - 1.06 * s, .09 * s, .05 * s, -.6);
    },
    cane(x, px, py, s) {
      x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - .7 * s); x.arc(px + .16 * s, py - .7 * s, .16 * s, Math.PI, 0); line(x, 'w', .12 * s);
      x.setLineDash([.1 * s, .14 * s]); line(x, 'r', .12 * s); x.setLineDash([]);
    },
    cupcake(x, px, py, s) {
      x.fillStyle = css('t2'); poly(x, [px - .34 * s, py - .42 * s, px + .36 * s, py - .42 * s, px + .26 * s, py, px - .24 * s, py]);
      x.fillStyle = css('t'); poly(x, [px - .34 * s, py - .42 * s, px + .1 * s, py - .42 * s, px + .06 * s, py, px - .24 * s, py]);
      x.fillStyle = css('p2'); puffs(x, [[px - .2 * s, py - .5 * s, .22 * s], [px + .22 * s, py - .5 * s, .22 * s], [px + .02 * s, py - .68 * s, .26 * s], [px + .03 * s, py - .92 * s, .16 * s]]); x.fill();
      x.fillStyle = css('p1'); puffs(x, [[px - .23 * s, py - .53 * s, .19 * s], [px + .17 * s, py - .53 * s, .19 * s], [px - .01 * s, py - .71 * s, .23 * s], [px, py - .94 * s, .13 * s]]); x.fill();
      x.fillStyle = css('r'); ell(x, px + .02 * s, py - 1.1 * s, .09 * s, .09 * s);
      x.fillStyle = css('n2'); rr(x, px - .07 * s, py - .26 * s, .14 * s, .26 * s, .07 * s);
    },
    igloo(x, px, py, s) {
      glow(x, px, py - .1 * s, .5 * s, 'y', .35);
      x.fillStyle = css('c1'); x.beginPath(); x.arc(px, py, .46 * s, Math.PI, 0); x.fill();
      x.fillStyle = css('w'); x.beginPath(); x.arc(px - .04 * s, py, .42 * s, Math.PI, 0); x.fill();
      x.beginPath(); x.arc(px - .04 * s, py, .28 * s, Math.PI, 0); x.moveTo(px - .46 * s, py - .14 * s); x.lineTo(px + .4 * s, py - .14 * s); line(x, 'c1', .02 * s, .8);
      x.fillStyle = css('y1'); x.beginPath(); x.arc(px, py, .15 * s, Math.PI, 0); x.fill();
    },
    boat(x, px, py, s, sail = 'w') {
      x.fillStyle = css('n2'); poly(x, [px - .34 * s, py - .12 * s, px + .36 * s, py - .12 * s, px + .22 * s, py + .04 * s, px - .22 * s, py + .04 * s]);
      x.fillStyle = css(sail); poly(x, [px - .02 * s, py - .16 * s, px - .02 * s, py - .86 * s, px + .32 * s, py - .16 * s]);
      x.fillStyle = css(mx(sail, 'o', .35)); poly(x, [px - .06 * s, py - .16 * s, px - .06 * s, py - .7 * s, px - .28 * s, py - .16 * s]);
    },
    balloon(x, px, py, s, c = 'r', c2 = 'y') {
      x.beginPath(); x.moveTo(px - .16 * s, py - .3 * s); x.lineTo(px - .07 * s, py - .02 * s); x.moveTo(px + .16 * s, py - .3 * s); x.lineTo(px + .07 * s, py - .02 * s); line(x, 'n2', .02 * s, .8);
      x.fillStyle = css('n'); rr(x, px - .09 * s, py - .04 * s, .18 * s, .13 * s, .03 * s);
      x.fillStyle = css(mx(c, 'k', .15)); ell(x, px + .02 * s, py - .58 * s, .36 * s, .4 * s);
      x.fillStyle = css(c); ell(x, px, py - .6 * s, .34 * s, .38 * s);
      x.fillStyle = css(c2); ell(x, px, py - .6 * s, .14 * s, .38 * s);
      x.fillStyle = css('w', .4); ell(x, px - .16 * s, py - .76 * s, .08 * s, .13 * s, .5);
    },
    isle(x, px, py, s, top = 'g', rock = 'n') {
      x.fillStyle = css(mx(rock, 'k', .2)); poly(x, [px - .9 * s, py, px + .9 * s, py, px + .5 * s, py + .5 * s, px + .12 * s, py + 1.1 * s, px - .3 * s, py + .6 * s]);
      x.fillStyle = css(rock); poly(x, [px - .9 * s, py, px + .1 * s, py, px - .06 * s, py + .9 * s, px - .3 * s, py + .6 * s]);
      x.fillStyle = css(mx(top, 'k', .15)); ell(x, px, py, .94 * s, .17 * s);
      x.fillStyle = css(top); ell(x, px - .02 * s, py - .035 * s, .92 * s, .14 * s);
    },
    lamp(x, px, py, s) {
      x.fillStyle = css(mx('v3', 'k', .5)); x.fillRect(px - .025 * s, py - .9 * s, .05 * s, .92 * s);
      glow(x, px, py - .95 * s, .5 * s, 'y', .5);
      x.fillStyle = css('y1'); ell(x, px, py - .95 * s, .09 * s, .11 * s);
    },
    light(x, px, py, s) { // a lighthouse with a beam
      x.fillStyle = css('y1', .16); poly(x, [px, py - 1.62 * s, px - 3.4 * s, py - 2.3 * s, px - 3.4 * s, py - 1.3 * s]);
      x.fillStyle = css(mx('v1', 'v2', .5)); poly(x, [px - .2 * s, py, px - .13 * s, py - 1.5 * s, px + .15 * s, py - 1.5 * s, px + .22 * s, py]);
      x.fillStyle = css('v1'); poly(x, [px - .2 * s, py, px - .13 * s, py - 1.5 * s, px, py - 1.5 * s, px + .02 * s, py]);
      x.fillStyle = css('p2'); x.fillRect(px - .17 * s, py - .6 * s, .36 * s, .2 * s); x.fillRect(px - .15 * s, py - 1.2 * s, .31 * s, .2 * s);
      glow(x, px, py - 1.62 * s, .6 * s, 'y', .7);
      x.fillStyle = css('y1'); rr(x, px - .1 * s, py - 1.74 * s, .2 * s, .24 * s, .03 * s);
      x.fillStyle = css('v3'); poly(x, [px - .16 * s, py - 1.72 * s, px + .16 * s, py - 1.72 * s, px, py - 1.95 * s]);
    },
    snowman(x, px, py, s) {
      x.fillStyle = css('c1'); ell(x, px + .02 * s, py - .16 * s, .2 * s, .19 * s); ell(x, px + .02 * s, py - .44 * s, .14 * s, .14 * s);
      x.fillStyle = css('w'); ell(x, px, py - .17 * s, .18 * s, .18 * s); ell(x, px, py - .45 * s, .13 * s, .13 * s);
      x.fillStyle = css('o'); poly(x, [px, py - .47 * s, px + .14 * s, py - .43 * s, px, py - .41 * s]);
      x.fillStyle = css('r'); rr(x, px - .13 * s, py - .36 * s, .26 * s, .06 * s, .03 * s);
    },
    hedge(x, px, py, s, c = 'g', c2 = 'g2') {
      x.fillStyle = css(c2); puffs(x, [[px + .03 * s, py - .2 * s, .3 * s], [px + .03 * s, py - .58 * s, .2 * s], [px + .03 * s, py - .84 * s, .12 * s]]); x.fill();
      x.fillStyle = css(c); puffs(x, [[px - .03 * s, py - .23 * s, .27 * s], [px - .02 * s, py - .61 * s, .17 * s], [px - .01 * s, py - .86 * s, .1 * s]]); x.fill();
    },
    flower(x, px, py, s, c = 'p') {
      x.beginPath(); x.moveTo(px, py); x.lineTo(px, py - .26 * s); line(x, 'g2', .03 * s);
      x.fillStyle = css(c); for (let k = 0; k < 5; k++) ell(x, px + Math.cos(k * 1.257) * .07 * s, py - .28 * s + Math.sin(k * 1.257) * .07 * s, .055 * s, .055 * s);
      x.fillStyle = css('y'); ell(x, px, py - .28 * s, .04 * s, .04 * s);
    },
    // a post for a windmill or a pinwheel (its sails are drawn by the course so they can turn)
    post(x, px, py, s, h, c = 'w') { x.fillStyle = css(mx(c, 'k', .22)); poly(x, [px - .09 * s, py, px - .03 * s, py - h * s, px + .04 * s, py - h * s, px + .1 * s, py]); x.fillStyle = css(c); poly(x, [px - .09 * s, py, px - .03 * s, py - h * s, px, py - h * s, px, py]); },
  };
  // a cloud: lit on top, shaded underneath, flat-footed; (cx, cy): the middle of its foot, w: its width
  function cloudAt(x, cx, cy, w, lit, shade, a = 1) {
    const r = w * .17, list = [[cx - w * .3, cy - r * .75, r * .9], [cx - w * .08, cy - r * 1.35, r * 1.3], [cx + w * .2, cy - r * 1.05, r * 1.08], [cx + w * .36, cy - r * .6, r * .7], [cx - w * .42, cy - r * .5, r * .55]];
    x.save();
    x.globalAlpha *= a;
    x.beginPath();
    for (const [a2, b, q] of list) { x.moveTo(a2 + q, b); x.arc(a2, b, q, 0, TAU); }
    x.rect(cx - w * .42, cy - r * .7, w * .78, r * .7);
    x.fillStyle = lg(x, 0, cy - r * 2.6, 0, cy, 0, css(lit), .5, css(mx(lit, shade, .35)), 1, css(shade));
    x.fill();
    x.fillStyle = css('w', .35);
    ell(x, cx - w * .12, cy - r * 2.05, r * .7, r * .3, -.2);
    x.restore();
  }
  // the cloud sea at the foot of the nearest band
  function bank(x, P, bh, y, u, lit, shade) {
    for (let k = 1; k >= 0; k--) {
      const yy = y - k * .32 * u, n = Math.max(3, Math.round(P / (1.5 * u))), list = [];
      for (let i = 0; i <= n; i++) list.push([i * P / n + (k ? P / n * .5 : 0), yy + (hs(i % n, k + 3) - .5) * .3 * u, (.62 + hs(i % n, k + 5) * .5) * u]);
      x.fillStyle = k ? css(mx(lit, shade, .7)) : lg(x, 0, yy - 1.1 * u, 0, bh, 0, css(lit), .45, css(mx(lit, shade, .4)), 1, css(mx(lit, shade, .75)));
      puffs(x, list);
      x.rect(0, yy, P, bh - yy);
      x.fill();
      if (!k) { x.fillStyle = css(mx(lit, 'w', .5), .4); for (const [a, b, q] of list) ell(x, a - q * .2, b - q * .62, q * .5, q * .16, -.15); }
    }
  }
  // the sun or the moon with its light, at (sx, sy)
  function sun(x, kind, sx, sy, u, W, H) {
    if (kind == 'moon') {
      glow(x, sx, sy, 5 * u, 'w', .2);
      glow(x, sx, sy, 2.2 * u, 'y1', .3);
      x.fillStyle = css('m1'); ell(x, sx, sy, .78 * u, .78 * u);
      x.fillStyle = css(mx('m', 'v1', .4), .6); ell(x, sx + .2 * u, sy - .18 * u, .18 * u, .18 * u); ell(x, sx - .28 * u, sy + .22 * u, .12 * u, .12 * u); ell(x, sx + .1 * u, sy + .36 * u, .08 * u, .08 * u);
      x.fillStyle = css('w', .5); ell(x, sx - .3 * u, sy - .34 * u, .3 * u, .16 * u, -.7);
      return;
    }
    const low = kind == 'low', r = (low ? 1.5 : .66) * u, c = low ? 'o' : 'y';
    glow(x, sx, sy, Math.max(W, H) * .62, low ? 'y' : 'y1', low ? .5 : .42);
    glow(x, sx, sy, r * 2.6, 'w', .5);
    if (!low) {
      // soft rays falling to the lower left
      for (let i = 0; i < 5; i++) {
        const a = 1.95 + i * .2, a2 = a + .06 + (i % 2) * .04, L = Math.max(W, H) * 1.3;
        x.fillStyle = lg(x, sx, sy, sx + Math.cos(a) * L * .7, sy + Math.sin(a) * L * .7, 0, css('w', .16 + (i % 2) * .05), 1, css('w', 0));
        poly(x, [sx, sy, sx + Math.cos(a) * L, sy + Math.sin(a) * L, sx + Math.cos(a2) * L, sy + Math.sin(a2) * L]);
      }
    }
    x.fillStyle = rg(x, sx - r * .3, sy - r * .3, 0, r * 1.2, 0, css(mx(c, 'w', .7)), .6, css(low ? mx('o', 'y', .4) : 'y'), 1, css(low ? 'o' : 'y2'));
    ell(x, sx, sy, r, r);
  }
  /* ---- the worlds' four depths. L[0] is painted into the sky picture (o.y: where its ground line is, from the top); L[1..3] are
     bands of their own (bh pixels high, the ground near their foot). hz(c, t): a colour hazed toward the horizon by t ---- */
  const SC = {
    meadow: {
      sky(o) { // far blue mountains, floating islands with trees, two balloons
        const { x, P, u, hz } = o, f = jag(P, o.y, 2.1 * u, 10, 3, .7);
        hill(x, P, o.H, f, hz('b1', .5), hz('b1', .85), .3);
        for (const [fx, fy, s, k] of [[.16, 2.6, 1, 0], [.44, 3.6, .7, 1], [.7, 2.1, .85, 2], [.9, 3.9, .6, 3]]) {
          const px = fx * P, py = o.y - fy * u;
          TH.isle(x, px, py, s * u, hz('g', .35), hz('n', .4));
          if (k != 1) TH.tree(x, px - .2 * s * u, py - .04 * u, s * u * .9, hz('g', .35), hz('g2', .35), hz('n2', .4));
          if (k == 2) TH.tree(x, px + .4 * s * u, py - .04 * u, s * u * .6, hz('g', .35), hz('g2', .35), hz('n2', .4));
        }
        TH.balloon(x, P * .3, o.y - 4.3 * u, u * .9, hz('r', .3), hz('y', .3));
        TH.balloon(x, P * .58, o.y - 3 * u, u * .55, hz('b', .4), hz('w', .3));
      },
      1(o) { // pale rolling hills with little trees and a windmill
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 2.2 * u, [[.34 * u, 2, .4], [.16 * u, 5, 1.1]]);
        hill(x, P, bh, f, hz('g1', .36), hz('g', .55), .5);
        row(x, P, f, 9, 5, (X, y, i) => (i % 4 == 2 ? null : TH.tree(x, X, y + .06 * u, u * (.46 + hs(i, 2) * .2), hz('g', .4), hz('g2', .4), hz('n2', .5))));
        o.spin.push({ l: 1, x: P * .62, y: f(P * .62) - 1.1 * u, r: .62 * u });
        TH.post(x, P * .62, f(P * .62) + .05 * u, u, 1.12, hz('m', .3));
        x.fillStyle = css(hz('r', .35)); poly(x, [P * .62 - .14 * u, f(P * .62) - 1.06 * u, P * .62 + .14 * u, f(P * .62) - 1.06 * u, P * .62, f(P * .62) - 1.3 * u]);
      },
      2(o) { // green hills: round trees, a red barn, a fence
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.75 * u, [[.3 * u, 3, 1.4], [.12 * u, 7, .3]]);
        hill(x, P, bh, f, hz('g', .12), hz('g2', .3), .45, 'g1');
        row(x, P, f, 8, 9, (X, y, i) => {
          if (i == 3) { TH.house(x, X, y + .05 * u, u * 1.05, hz('r', .12), hz('n2', .1)); for (let k = 0; k < 5; k++) { x.fillStyle = css(hz('m', .15)); x.fillRect(X + (.6 + k * .2) * u, y - .16 * u + k * .01 * u, .045 * u, .22 * u); } x.fillRect(X + .55 * u, y - .1 * u, .95 * u, .04 * u); } else TH.tree(x, X, y + .08 * u, u * (.8 + hs(i, 4) * .35), hz('g', .1), hz('g2', .1));
        });
      },
      3(o) { // the near bank: big trees, flowers, the cloud sea
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.95 * u, [[.2 * u, 2, 2.2], [.09 * u, 5, .6]]);
        hill(x, P, bh, f, 'g', 'g2', .5, 'g1');
        row(x, P, f, 5, 13, (X, y, i) => TH.tree(x, X, y + .1 * u, u * (1.25 + hs(i, 6) * .4), i % 2 ? 'g' : mx('g', 'g1', .4), 'g2'));
        row(x, P, f, 22, 17, (X, y, i) => TH.flower(x, X, y + .2 * u, u * .8, ['p', 'w', 'y1', 'r1'][i % 4]), 30);
      },
    },
    peaks: {
      sky(o) { // two huge snowy ranges
        const { x, P, u, hz } = o, f0 = jag(P, o.y - .4 * u, 4.4 * u, 6, 11), f1 = jag(P, o.y + .2 * u, 3 * u, 9, 17);
        f0.top = o.y - 4.6 * u; f1.top = o.y - 2.6 * u;
        hill(x, P, o.H, f0, hz('b1', .55), hz('b1', .9), 0);
        caps(x, P, f0, 1.5 * u, hz('w', .25), .9);
        hill(x, P, o.H, f1, hz('b', .5), hz('b1', .8), 0);
        caps(x, P, f1, 1.1 * u, hz('w', .15), .95);
      },
      1(o) { // sharp nearer peaks with snow, a line of little flags between two of them
        const { x, P, bh, u, hz } = o, f = jag(P, bh - 1.3 * u, 2.1 * u, 12, 23);
        f.top = bh - 3 * u;
        hill(x, P, bh, f, hz('b2', .4), hz('c2', .6), 0);
        caps(x, P, f, .8 * u, 'w', .95);
        const a = P * .29, b = P * .46, ya = f(a) - .1 * u, yb = f(b) - .1 * u;
        x.beginPath();
        for (let i = 0; i <= 12; i++) { const t = i / 12; x.lineTo(a + (b - a) * t, ya + (yb - ya) * t + .5 * u * 4 * t * (1 - t)); }
        line(x, hz('k', .5), 1.2, .6);
        for (let i = 1; i < 12; i++) { const t = i / 12, fx = a + (b - a) * t, fy = ya + (yb - ya) * t + .5 * u * 4 * t * (1 - t); x.fillStyle = css(hz(['r', 'y', 'c', 'g', 'w'][i % 5], .2)); poly(x, [fx - .07 * u, fy, fx + .07 * u, fy, fx, fy + .17 * u]); }
      },
      2(o) { // pine woods, a cabin with a light
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.7 * u, [[.3 * u, 3, .6], [.14 * u, 7, 2]]);
        row(x, P, f, 26, 31, (X, y, i) => TH.pine(x, X, y + .25 * u, u * (.7 + hs(i, 3) * .4), hz('g2', .3), hz('g3', .3), hz('w', .1)), 60);
        hill(x, P, bh, f, hz('w', .1), hz('c1', .3), 0);
        row(x, P, f, 3, 37, (X, y) => TH.house(x, X, y + .05 * u, u * .9, hz('n', .2), hz('w', .1), 1));
      },
      3(o) { // snow drifts and big pines, the cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.16 * u, 3, .6], [.1 * u, 7, 2]]);
        row(x, P, f, 9, 41, (X, y, i) => TH.pine(x, X, y + .3 * u, u * (1.3 + hs(i, 7) * .5), mx('g2', 'c2', .35), mx('g3', 'b3', .4), 'w'));
        hill(x, P, bh, f, 'w', 'c1', 0);
      },
    },
    night: {
      sky(o) { // far dark hills with a lighthouse, tiny lights
        const { x, P, u, hz } = o, f = wav(P, o.y - .2 * u, [[.6 * u, 2, 1], [.3 * u, 5, 2.2]]);
        TH.light(x, P * .2, f(P * .2) + .05 * u, u * 1.3);
        hill(x, P, o.H, f, hz('v3', .35), hz('v2', .6), .25, 'v1');
        for (let i = 0; i < 40; i++) { const X = hs(i, 51) * P; x.fillStyle = css('y1', .5 + hs(i, 52) * .4); x.fillRect(X, f(X) + (.25 + hs(i, 53) * 1.4) * u, 2, 2); }
      },
      1(o) { // a village on a hill: houses with lit windows, a steeple
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 2 * u, [[.3 * u, 2, .7], [.16 * u, 6, 2]]), w = hz(mx('v2', 'v3', .5), .2), r = hz(mx('v3', 'k', .3), .15);
        row(x, P, f, 14, 55, (X, y, i) => (i % 5 == 2 ? TH.tower(x, X, y + .1 * u, u * .62, w, r, hz('p', .3), 1.5) : TH.house(x, X, y + .08 * u, u * (.62 + hs(i, 2) * .3), w, r, hs(i, 9) < .8)));
        hill(x, P, bh, f, hz(mx('v2', 'v3', .6), .15), hz('v3', .3), .22, 'v1');
      },
      2(o) { // nearer houses, street lamps, round dark trees
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.6 * u, [[.24 * u, 3, 1.2], [.1 * u, 7, .4]]), w = mx('v3', 'k', .12), r = mx('v3', 'k', .45);
        row(x, P, f, 7, 61, (X, y, i) => { if (i % 3 == 1) TH.tree(x, X, y + .1 * u, u * 1.1, mx('v3', 'b3', .4), mx('v3', 'k', .4), r); else TH.house(x, X, y + .08 * u, u * (1.1 + hs(i, 2) * .3), w, r, 1); });
        hill(x, P, bh, f, mx('v3', 'k', .15), mx('v3', 'k', .4), .2, 'v1');
        row(x, P, f, 6, 67, (X, y) => TH.lamp(x, X, y + .25 * u, u * .9));
      },
      3(o) { // dark hedges and the violet cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.14 * u, 2, 1.2], [.07 * u, 6, .4]]);
        row(x, P, f, 7, 71, (X, y, i) => TH.tree(x, X, y + .1 * u, u * (1.2 + hs(i, 5) * .5), mx('v3', 'k', .25), mx('v3', 'k', .5), mx('v3', 'k', .6)));
        hill(x, P, bh, f, mx('v3', 'k', .3), mx('v3', 'k', .5), .2, 'v1');
      },
    },
    rainbow: {
      sky(o) { // a big rainbow, scoops of ice cream as far hills
        const { x, P, u, hz } = o, cx = P * .42, R = 5.6 * u;
        ['r', 'o', 'y', 'g', 'c', 'b', 'v'].forEach((c, i) => { x.beginPath(); x.arc(cx, o.y + .6 * u, R - i * .26 * u, Math.PI, 0); line(x, hz(c, .25), .27 * u, .62); });
        const f = X => o.y - .3 * u - Math.abs(Math.sin(X / P * TAU * 3.5 + .5)) * 1.9 * u * (.6 + hs(Math.floor(X / P * 7 + .16), 3) * .5);
        hill(x, P, o.H, f, hz('p1', .3), hz('p', .7), .5);
        x.fillStyle = css(hz('w', .2), .8);
        for (let i = 0; i < 7; i++) { const X = (i + .34) * P / 7; for (let k = -2; k <= 2; k++) ell(x, X + k * .26 * u, f(X) + (.24 + Math.abs(k) * .12 + hs(i * 5 + k, 1) * .2) * u, .17 * u, (.3 + hs(i * 5 + k, 2) * .25) * u); }
      },
      1(o) { // candy hills with lollipop trees
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 2.1 * u, [[.34 * u, 2, 1], [.14 * u, 6, .2]]);
        hill(x, P, bh, f, hz('m', .3), hz('p1', .5), .5);
        row(x, P, f, 12, 81, (X, y, i) => TH.lolly(x, X, y + .06 * u, u * (.5 + hs(i, 4) * .25), hz(['p', 'c', 'y', 'v'][i % 4], .35), hz('w', .2)));
      },
      2(o) { // gumdrop hills, a cupcake house, candy canes
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.6 * u, [[.3 * u, 3, .2], [.1 * u, 7, 1.6]]);
        row(x, P, f, 7, 85, (X, y, i) => { x.fillStyle = css(hz([mx('g1', 'w', .2), 'c1', 'y1', 'v1'][i % 4], .15)); x.beginPath(); x.arc(X, y + .3 * u, (.7 + hs(i, 3) * .4) * u, Math.PI, 0); x.fill(); x.fillStyle = css('w', .3); ell(x, X - .25 * u, y - .15 * u, .2 * u, .1 * u, -.5); });
        hill(x, P, bh, f, hz('g1', .1), hz('g', .25), .5);
        row(x, P, f, 8, 89, (X, y, i) => (i == 2 ? TH.cupcake(x, X, y + .06 * u, u * 1.2) : i % 2 ? TH.cane(x, X, y + .1 * u, u * .9) : TH.lolly(x, X, y + .08 * u, u * (.9 + hs(i, 4) * .3), ['p', 'y', 'c', 'v'][i % 4])));
      },
      3(o) { // big lollipops and a cotton-candy sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.16 * u, 2, 1.6], [.08 * u, 5, .3]]);
        hill(x, P, bh, f, mx('g1', 'w', .15), 'g', .5);
        row(x, P, f, 5, 93, (X, y, i) => TH.lolly(x, X, y + .1 * u, u * (1.35 + hs(i, 4) * .4), ['r1', 'v', 'o1', 'c'][i % 4]));
        row(x, P, f, 14, 97, (X, y, i) => TH.flower(x, X, y + .2 * u, u * .8, ['w', 'y1', 'p1'][i % 3]), 30);
      },
    },
    sunset: {
      sky(o) { // the sea to the horizon with the sun's road of light, far islands
        const { x, P, u, hz, H } = o, y = o.y - .9 * u;
        x.fillStyle = lg(x, 0, y, 0, H, 0, css(mx('o1', 'p', .4)), .5, css(mx('p', 'v', .35)), 1, css(mx('v', 'b', .4)));
        x.fillRect(0, y, P, H - y);
        for (let i = 0; i < 46; i++) { const t = hs(i, 101), yy = y + t * t * 3.6 * u + .05 * u, w = (.3 + t * 1.6) * u * (.5 + hs(i, 102)); x.fillStyle = css('y1', .55 - t * .3); rr(x, o.sx + (hs(i, 103) - .5) * (1.2 + t * 3) * u - w / 2, yy, w, Math.max(1.5, .05 * u), 2); }
        for (let i = 0; i < 30; i++) { const t = hs(i, 104); x.fillStyle = css('w', .16); rr(x, hs(i, 105) * P, y + (.1 + t * 3.4) * u, (.5 + t) * u, Math.max(1, .03 * u), 1); }
        for (const [fx, s] of [[.12, 1], [.46, .7], [.84, 1.2]]) {
          const px = fx * P, c = hz(mx('v', 'r3', .4), .35);
          x.fillStyle = css(c); x.beginPath(); x.ellipse(px, y + .04 * u, 1.5 * s * u, .5 * s * u, 0, Math.PI, 0); x.fill();
          TH.palm(x, px - .3 * s * u, y - .4 * s * u, s * u * .6, c, c, c);
          TH.palm(x, px + .5 * s * u, y - .3 * s * u, s * u * .45, c, c, c);
        }
      },
      1(o) { // islands with palms in the water, sail boats
        const { x, P, bh, u, hz } = o, y = bh - 1.75 * u;
        x.fillStyle = lg(x, 0, y, 0, bh, 0, css(mx('p', 'v', .3)), 1, css(mx('v', 'b', .45)));
        x.fillRect(0, y, P, bh - y);
        for (let i = 0; i < 24; i++) { x.fillStyle = css('y1', .22); rr(x, hs(i, 111) * P, y + (.1 + hs(i, 112) * 1.4) * u, (.5 + hs(i, 113)) * u, Math.max(1.5, .04 * u), 2); }
        row(x, P, () => y, 4, 115, (X, yy, i) => {
          const s = .8 + hs(i, 2) * .5, c = hz(mx('o2', 'r3', .5), .2);
          x.fillStyle = css(c); x.beginPath(); x.ellipse(X, yy + .05 * u, 1.3 * s * u, .42 * s * u, 0, Math.PI, 0); x.fill();
          x.fillStyle = css('y1', .3); x.beginPath(); x.ellipse(X - .2 * u, yy - .1 * u, 1 * s * u, .26 * s * u, 0, Math.PI, 0); x.fill();
          TH.palm(x, X - .4 * s * u, yy - .3 * s * u, s * u * .75, hz('g2', .3), hz('g3', .3), hz('n2', .3));
          TH.palm(x, X + .3 * s * u, yy - .36 * s * u, s * u * .55, hz('g2', .3), hz('g3', .3), hz('n2', .3));
        }, 200);
        row(x, P, () => y, 3, 119, (X, yy, i) => TH.boat(x, X + 1.9 * u, yy + (.5 + i * .25) * u, u * (.7 + i * .12), i % 2 ? 'w' : 'm1'));
      },
      2(o) { // a dune with a beach hut and palms
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.5 * u, [[.22 * u, 2, .9], [.1 * u, 5, .1]]);
        row(x, P, f, 7, 121, (X, y, i) => (i == 4 ? TH.house(x, X, y + .05 * u, u * 1.1, hz('m', .1), hz('r', .1), 1) : TH.palm(x, X, y + .1 * u, u * (1 + hs(i, 3) * .4), hz('g', .1), hz('g2', .1), hz('n', .1))));
        hill(x, P, bh, f, hz('t1', .1), hz('t', .15), .5);
      },
      3(o) { // tall palms leaning in, beach grass, the peach cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.14 * u, 2, 2.9], [.07 * u, 5, .1]]);
        row(x, P, f, 4, 125, (X, y, i) => TH.palm(x, X, y + .1 * u, u * (1.7 + hs(i, 3) * .4), 'g2', 'g3', 'n2'));
        hill(x, P, bh, f, 't', 't2', .5);
        row(x, P, f, 18, 127, (X, y) => { for (let k = -1; k <= 1; k++) { x.fillStyle = css(k ? 'g2' : 'g'); poly(x, [X - .03 * u, y + .15 * u, X + k * .1 * u, y - .16 * u, X + .04 * u, y + .15 * u]); } }, 30);
      },
    },
    whirl: {
      sky(o) { // round far hills with tall white wind wheels, kites
        const { x, P, u, hz } = o, f = wav(P, o.y - .3 * u, [[.8 * u, 2, 1.7], [.4 * u, 5, .3]]);
        for (const fx of [.14, .38, .63, .88]) { const X = fx * P, y = f(X); TH.post(x, X, y + .1 * u, u, 2.2, hz('w', .35)); o.spin.push({ l: 0, x: X, y: y - 2.1 * u, r: 1.05 * u, k: 3 }); }
        hill(x, P, o.H, f, hz('c', .45), hz('c1', .8), .4);
        for (const [fx, fy, c] of [[.25, 4.6, 'r'], [.52, 3.7, 'y'], [.76, 5, 'p']]) {
          const kx = fx * P, ky = o.y - fy * u;
          x.beginPath(); x.moveTo(kx, ky + .3 * u); x.quadraticCurveTo(kx - .2 * u, ky + 1.6 * u, kx + .9 * u, ky + 3 * u); line(x, hz('k', .5), 1, .4);
          x.fillStyle = css(hz(c, .25)); poly(x, [kx, ky - .36 * u, kx + .26 * u, ky, kx, ky + .4 * u, kx - .26 * u, ky]);
          x.fillStyle = css(hz('w', .2), .35); poly(x, [kx, ky - .36 * u, kx, ky + .4 * u, kx - .26 * u, ky]);
        }
      },
      1(o) { // hills with windmills
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 2 * u, [[.34 * u, 2, .2], [.16 * u, 6, 1.4]]);
        hill(x, P, bh, f, hz('g1', .35), hz('g', .55), .5);
        row(x, P, f, 4, 131, (X, y) => { TH.mill(x, X, y + .08 * u, u * .85, hz('m', .3), hz('r', .35)); o.spin.push({ l: 1, x: X, y: y - .8 * u, r: .8 * u }); }, 0);
        row(x, P, f, 9, 133, (X, y, i) => TH.tree(x, X, y + .06 * u, u * (.4 + hs(i, 2) * .2), hz('g', .4), hz('g2', .4), hz('n2', .5)));
      },
      2(o) { // a field of pinwheels, a big windmill
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.6 * u, [[.26 * u, 3, 1.1], [.1 * u, 8, .6]]);
        hill(x, P, bh, f, hz('g', .12), hz('g2', .3), .45, 'g1');
        row(x, P, f, 2, 135, (X, y) => { TH.mill(x, X, y + .1 * u, u * 1.3, hz('m', .1), hz('r', .1)); o.spin.push({ l: 2, x: X, y: y - 1.24 * u, r: 1.2 * u }); }, 0);
        row(x, P, f, 7, 137, (X, y, i) => TH.tree(x, X, y + .08 * u, u * (.8 + hs(i, 4) * .3), hz('g', .1), hz('g2', .1)));
      },
      3(o) { // pinwheels on sticks in the grass, the cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.16 * u, 2, 1.1], [.08 * u, 5, .6]]);
        hill(x, P, bh, f, 'g', 'g2', .5, 'g1');
        row(x, P, f, 5, 139, (X, y, i) => { const h = 1.1 + hs(i, 3) * .5; x.fillStyle = css('n1'); x.fillRect(X - .03 * u, y - h * u + .1 * u, .06 * u, h * u + .1 * u); o.spin.push({ l: 3, x: X, y: y - h * u + .1 * u, r: .46 * u, k: 4, ci: i }); }, 0);
        row(x, P, f, 16, 141, (X, y, i) => TH.flower(x, X, y + .2 * u, u * .8, ['w', 'y1', 'o1'][i % 3]), 30);
      },
    },
    aurora: {
      sky(o) { // the northern lights, far ice mountains
        const { x, P, u, hz, H } = o;
        for (let k = 0; k < 3; k++) {
          const c = ['g1', 'c', 'v1'][k], base = o.y - (6.2 - k * 1.3) * u * Math.min(1.6, H / (9.5 * u)) * .8, f = X => base + Math.sin(X / P * TAU * 2 + k * 2) * .7 * u + Math.sin(X / P * TAU * 5 + k) * .25 * u;
          for (let X = 0; X < P; X += 3) { const y = f(X), h = (2.2 + Math.sin(X / P * TAU * 9 + k * 3) * .7 + Math.sin(X / P * TAU * 23) * .3) * u; x.fillStyle = lg(x, 0, y - h, 0, y, 0, css(c, 0), .75, css(c, .2 - k * .03), 1, css('w', .3)); x.fillRect(X, y - h, 3, h); }
        }
        const f = jag(P, o.y, 3.4 * u, 8, 151);
        f.top = o.y - 3.6 * u;
        hill(x, P, H, f, hz('b2', .25), hz('c2', .5), 0);
        caps(x, P, f, 1.3 * u, 'c1', .75);
      },
      1(o) { // glaciers, snowy pines
        const { x, P, bh, u, hz } = o, f = jag(P, bh - 1.5 * u, 1.5 * u, 10, 157, .5);
        f.top = bh - 2.7 * u;
        hill(x, P, bh, f, hz('c', .2), hz('b2', .4), 0);
        caps(x, P, f, .7 * u, 'c1', .9);
      },
      2(o) { // snowfields: igloos with a light, a snowman, pines
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.6 * u, [[.24 * u, 2, 2], [.1 * u, 7, .5]]);
        row(x, P, f, 12, 161, (X, y, i) => TH.pine(x, X, y + .2 * u, u * (.8 + hs(i, 3) * .4), hz('b3', .2), hz(mx('b3', 'k', .4), .2), 'c1'));
        hill(x, P, bh, f, hz('c1', .1), hz('b1', .3), 0);
        row(x, P, f, 5, 163, (X, y, i) => (i % 2 ? TH.snowman(x, X, y + .08 * u, u * 1.1) : TH.igloo(x, X, y + .1 * u, u * 1.1)));
      },
      3(o) { // dark pines in snow drifts, the icy cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.14 * u, 3, 2], [.08 * u, 7, .5]]);
        row(x, P, f, 8, 167, (X, y, i) => TH.pine(x, X, y + .3 * u, u * (1.35 + hs(i, 7) * .5), 'b3', mx('b3', 'k', .45), 'c1'));
        hill(x, P, bh, f, 'w', 'c1', 0);
      },
    },
    castle: {
      sky(o) { // a pale rainbow, castles on floating rocks far away
        const { x, P, u, hz } = o, cx = P * .66, R = 4.4 * u;
        ['r', 'o', 'y', 'g', 'c', 'b', 'v'].forEach((c, i) => { x.beginPath(); x.arc(cx, o.y + .8 * u, R - i * .2 * u, Math.PI, 0); line(x, hz(c, .3), .21 * u, .5); });
        for (const [fx, fy, s] of [[.18, 2.5, 1.2], [.5, 3.6, .8], [.86, 2.8, 1]]) {
          const px = fx * P, py = o.y - fy * u, w = hz('w', .3), r = hz('v', .35);
          TH.isle(x, px, py, s * u * 1.2, hz('v1', .3), hz('e', .4));
          TH.tower(x, px - .5 * s * u, py - .03 * u, s * u * .7, w, r, hz('p', .3), 1.1);
          TH.tower(x, px + .5 * s * u, py - .03 * u, s * u * .6, w, hz('p', .35), hz('y', .3), .9);
          TH.tower(x, px, py - .03 * u, s * u * .9, w, r, hz('p', .3), 1.6);
        }
        const f = wav(P, o.y + .2 * u, [[.5 * u, 2, .8], [.24 * u, 5, 2]]);
        hill(x, P, o.H, f, hz('v1', .4), hz('p1', .8), .45);
      },
      1(o) { // a long castle wall with towers and flags
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.9 * u, [[.3 * u, 2, .8], [.14 * u, 6, 2]]), w = hz(mx('w', 'v1', .3), .25);
        row(x, P, f, 7, 171, (X, y, i) => TH.tower(x, X, y + .1 * u, u * (.7 + hs(i, 3) * .3), w, hz(['v', 'p', 'b'][i % 3], .35), hz(['p', 'y', 'c'][i % 3], .3), 1.1 + hs(i, 5) * .8));
        x.fillStyle = css(hz(mx('w', 'v1', .5), .25));
        for (let X = 0; X < P; X += .3 * u) x.fillRect(X, f(X) - (.5 + (Math.round(X / (.3 * u)) % 2) * .13) * u, .3 * u + 1, u);
        hill(x, P, bh, f, hz('v1', .3), hz('p1', .5), .4);
      },
      2(o) { // gardens: cone hedges, a gate tower
        const { x, P, bh, u, hz } = o, f = wav(P, bh - 1.6 * u, [[.24 * u, 3, 1.5], [.1 * u, 7, .3]]);
        row(x, P, f, 9, 175, (X, y, i) => (i % 4 == 1 ? TH.tower(x, X, y + .1 * u, u * 1.15, hz('w', .08), hz(['v', 'p'][i % 2], .1), 'y', 1.3) : TH.hedge(x, X, y + .1 * u, u * (1 + hs(i, 3) * .3), hz('g', .15), hz('g2', .15))));
        hill(x, P, bh, f, hz('p1', .1), hz('p', .25), .5);
      },
      3(o) { // rose bushes and the lilac cloud sea
        const { x, P, bh, u } = o, f = wav(P, bh - 1.95 * u, [[.14 * u, 2, 1.5], [.07 * u, 5, .3]]);
        row(x, P, f, 6, 179, (X, y, i) => { TH.hedge(x, X, y + .1 * u, u * (1.4 + hs(i, 3) * .4), 'g', 'g2'); x.fillStyle = css(['p', 'r1', 'w'][i % 3]); for (let k = 0; k < 5; k++) ell(x, X + (hs(i * 7 + k, 1) - .5) * .5 * u, y - (.05 + hs(i * 7 + k, 2) * .5) * u, .06 * u, .06 * u); });
        hill(x, P, bh, f, mx('v1', 'w', .3), 'v1', .5);
      },
    },
  };
  // how fast each depth slides and where its band ends (tiles above the screen's foot; under 0: it reaches past it)
  const BAND = [null, { par: .1, bot: 1.2, h: 3.4, dv: .5, cut: .4 }, { par: .2, bot: .25, h: 3.3, dv: 1, cut: .4 }, { par: .34, bot: -.7, h: 3.4, dv: 1.5, cut: 0 }];
  const BK = {};
  function back(id, W, H, u, grad, o = {}) {
    W = Math.round(W); H = Math.round(H);
    const key = [id, W, H, Math.round(u), o.P || 0].join();
    if (BK[key]) return BK[key];
    const D = wd(id), S = SC[id] || SC.meadow, P = Math.round(o.P || Math.max(W * 1.5, 22 * u)), hzc = tri(grad[grad.length - 1]);
    const hz = (c, t) => mx(c, hzc, t), bg = can(P, H), x = bg.getContext('2d', { alpha: false }), spin = [];
    const yh = H - 3.5 * u; // the far ground line
    const g = x.createLinearGradient(0, 0, 0, yh + u);
    grad.forEach((c, i) => g.addColorStop(i / (grad.length - 1), css(c)));
    x.fillStyle = g;
    x.fillRect(0, 0, P, H);
    const sx = W * .8, sy = D.sun == 'low' ? yh - 1.4 * u : Math.min(2.1 * u, H * .2);
    if (D.dark) {
      for (let i = 0, n = Math.round(P * H / (u * u) * .5); i < n; i++) { const r = hs(i, 201); x.fillStyle = css(r < .1 ? 'y1' : 'w', .25 + hs(i, 202) * .6); const s = Math.max(1, (r < .1 ? .05 : .028) * u); x.fillRect(hs(i, 203) * P, hs(i, 204) * yh, s, s); }
      for (let i = 0; i < 9; i++) { x.fillStyle = css('w', .7); star(x, hs(i, 205) * P, hs(i, 206) * yh * .8, 4, .11 * u, .03 * u); }
    }
    sun(x, D.sun, sx, sy, u, W, H);
    // rows of far clouds, smaller and paler toward the horizon (a tall screen has more of them)
    const rows = Math.max(2, Math.round((yh - 2 * u) / (2.3 * u)));
    for (let r = 0; r < rows; r++) {
      const yy = 1.6 * u + (yh - 3.2 * u) * (r + .5) / rows, sz = (2.6 - 1.3 * r / rows) * u, n = Math.max(2, Math.round(P / (sz * 3.2)));
      for (let i = 0; i < n; i++) {
        if (hs(i, r + 211) < .25) continue;
        const X = (i + hs(i, r + 212) * .7) * P / n, y = yy + (hs(i, r + 213) - .5) * 1.2 * u, s = sz * (.7 + hs(i, r + 214) * .6), a = (D.dark ? .28 : .8) * (1 - .45 * r / rows);
        if (Math.abs(X - sx) < s * .5 + 1.3 * u && Math.abs(y - s * .25 - sy) < s * .3 + 1.2 * u) continue;
        cloudAt(x, X, y, s, hz(D.cl[0], .15), hz(D.cl[1], .5), a);
        if (X + s > P) cloudAt(x, X - P, y, s, hz(D.cl[0], .15), hz(D.cl[1], .5), a);
      }
    }
    const env = l => ({ P, u, hz, spin, sx, sy, W, H, l });
    try { S.sky(Object.assign(env(0), { x, y: yh })); } catch (e) {}
    // the haze over the far ground: it melts into the horizon colour toward its foot
    x.fillStyle = lg(x, 0, yh - 2.5 * u, 0, H - .5 * u, 0, css(hzc, 0), 1, css(hzc, D.dark ? .5 : .62));
    x.fillRect(0, yh - 2.5 * u, P, H);
    const L = [];
    for (let l = 1; l <= 3; l++) {
      const B = BAND[l], bh = Math.round(B.h * u), ct = Math.round(B.cut * u), c = can(P, bh - ct), cx = c.getContext('2d'); // (its foot, hidden behind the next band, is left off)
      try { S[l](Object.assign(env(l), { x: cx, bh })); } catch (e) {}
      if (l == 3) bank(cx, P, bh, bh - .75 * u, u, D.bank[0], D.bank[1]);
      // each band a little hazier toward its foot (not the nearest: its cloud sea is its foot)
      if (l < 3) { cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = lg(cx, 0, bh * .3, 0, bh, 0, css(hzc, 0), 1, css(hzc, D.dark ? .22 : .34 - l * .08)); cx.fillRect(0, 0, P, bh); cx.globalCompositeOperation = 'source-over'; }
      L.push({ c, w: P, h: bh - ct, par: B.par, bot: B.bot + ct / u, dv: B.dv });
    }
    const r = { bg, L, P, spin, sx, sy, hz: css(hzc), dark: !!D.dark };
    if (!o.tmp) BK[key] = r;
    return r;
  }
  // a world's picture for the menu: its sky and bands on one canvas (o.u: pixels a tile; o.lift: the bands this much higher)
  function scene(c, id, grad, o = {}) {
    const W = c.width, H = c.height, u = o.u || H / 6, b = back(id, W, H, u, grad, { P: W, tmp: 1 }), x = c.getContext('2d');
    x.drawImage(b.bg, 0, 0);
    b.L.forEach((l, i) => {
      x.drawImage(l.c, 0, Math.round(H - l.bot * u - l.h));
      for (const s of b.spin) if (s.l == i + 1) { const sp = sail(id, s.r * 2, s.k, s.ci); x.save(); x.translate(s.x, H - l.bot * u - l.h + s.y); x.rotate(.5 + s.x); x.drawImage(sp, -s.r, -s.r, s.r * 2, s.r * 2); x.restore(); }
      if (!i) for (const s of b.spin) if (!s.l) { const sp = sail(id, s.r * 2, s.k, s.ci); x.save(); x.translate(s.x, s.y); x.rotate(.5 + s.x); x.drawImage(sp, -s.r, -s.r, s.r * 2, s.r * 2); x.restore(); }
    });
    return b;
  }
  /* ================= small things ================= */
  const SP = {};
  const memo = (key, f) => SP[key] || (SP[key] = f());
  const cloud = (id, px, k = 0) => memo(['cl', id, Math.round(px), k].join(), () => {
    const w = Math.round(px), c = can(w, w * .5), D = wd(id);
    cloudAt(c.getContext('2d'), w * .52, w * .47, w * .96, D.cl[0], k == 2 ? mx(D.cl[0], D.cl[1], .5) : D.cl[1]);
    return c;
  });
  // a little round bird (it looks right): f 0 sitting, 1 wings up, 2 wings down
  const bird = (id, f, px) => memo(['bd', id, f, Math.round(px)].join(), () => {
    const s = Math.round(px), c = can(s, s), x = c.getContext('2d'), [b, belly] = wd(id).bird, cx = s * .48, cy = s * (f ? .5 : .6), b2 = mx(b, 'k', .25);
    x.fillStyle = css(b2); poly(x, [cx - s * .2, cy, cx - s * .44, cy - s * .1, cx - s * .4, cy + s * .1]);
    if (f) { x.fillStyle = css(b2); const up = f == 1 ? -1 : 1; x.beginPath(); x.moveTo(cx - s * .12, cy - s * .04); x.quadraticCurveTo(cx - s * .1, cy + up * s * .46, cx + s * .2, cy + up * s * .34); x.quadraticCurveTo(cx + s * .12, cy + up * s * .1, cx + s * .12, cy); x.fill(); }
    x.fillStyle = css(b2); ell(x, cx + s * .01, cy + s * .015, s * .25, s * .225);
    x.fillStyle = css(b); ell(x, cx, cy, s * .24, s * .21);
    x.fillStyle = css(belly); ell(x, cx + s * .05, cy + s * .08, s * .15, s * .11);
    x.fillStyle = css('o'); poly(x, [cx + s * .21, cy - s * .06, cx + s * .36, cy - s * .01, cx + s * .21, cy + s * .04]);
    x.fillStyle = css('k'); ell(x, cx + s * .12, cy - s * .07, s * .035, s * .04);
    x.fillStyle = css('w'); ell(x, cx + s * .128, cy - s * .08, s * .013, s * .013);
    if (!f) { x.fillStyle = css(b2); ell(x, cx - s * .06, cy + s * .03, s * .12, s * .08, .5); x.fillStyle = css('o2'); x.fillRect(cx - s * .04, cy + s * .2, s * .025, s * .08); x.fillRect(cx + s * .06, cy + s * .2, s * .025, s * .08); }
    return c;
  });
  // a windmill's sails (k blades): white sails on spars; k 3: a wind wheel's thin blades; k 4 with c: a pinwheel in colours
  const sail = (id, px, k, ci) => memo(['sl', id, Math.round(px), k || 0, ci == null ? '' : ci % 3].join(), () => {
    const s = Math.max(8, Math.round(px)), c = can(s, s), x = c.getContext('2d'), r = s / 2;
    x.translate(r, r);
    const n = k == 3 ? 3 : 4, pin = ci != null, cols = [['r', 'y', 'c', 'g'], ['p', 'v', 'y', 'c'], ['o', 'b', 'p', 'g']][pin ? ci % 3 : 0];
    for (let i = 0; i < n; i++) {
      x.save(); x.rotate(i * TAU / n);
      if (pin) { x.fillStyle = css(cols[i]); poly(x, [0, 0, r * .96, -r * .12, r * .55, -r * .66]); x.fillStyle = css(cols[i] + '2'); poly(x, [0, 0, r * .55, -r * .66, r * .1, -r * .5]); }
      else if (k == 3) { x.fillStyle = css(mx('w', 'c1', .25)); poly(x, [0, -r * .04, r * .97, -r * .02, r * .97, r * .03, r * .2, r * .12, 0, r * .05]); }
      else { x.fillStyle = css('n2'); x.fillRect(0, -r * .03, r * .96, r * .06); x.fillStyle = css(mx('m', 'w', .5), .95); poly(x, [r * .22, r * .03, r * .95, r * .03, r * .95, r * .3, r * .22, r * .24]); x.fillStyle = css('t', .5); for (let j = 1; j < 4; j++) x.fillRect(r * (.22 + j * .18), r * .03, r * .02, r * .24); }
      x.restore();
    }
    x.fillStyle = css(pin ? 'w' : 'n2'); ell(x, 0, 0, r * .09, r * .09);
    return c;
  });
  const twinkle = px => memo('tw' + Math.round(px), () => {
    const s = Math.max(8, Math.round(px)), c = can(s, s), x = c.getContext('2d');
    glow(x, s / 2, s / 2, s / 2, 'y1', .55);
    x.fillStyle = css('w'); star(x, s / 2, s / 2, 4, s * .4, s * .07);
    x.fillStyle = css('y1'); star(x, s / 2, s / 2, 4, s * .2, s * .05, Math.PI / 4);
    return c;
  });
  // a landing bit, two tones, lit from the upper left
  const bit = (kind, role, px) => memo(['bt', kind, role, Math.round(px / 4)].join(), () => {
    const s = Math.max(8, Math.round(px / 4) * 4), c = can(s, s), x = c.getContext('2d'), r = s * .42, sh = role[0] == 'w' ? 'w2' : role[0] + '2';
    x.translate(s / 2, s / 2);
    const d = (col, k, dx, dy) => {
      x.fillStyle = css(col);
      x.save(); x.translate(dx, dy); x.scale(k, k);
      if (kind == 'leaf') { x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(0, -r * .9, r, 0); x.quadraticCurveTo(0, r * .9, -r, 0); x.fill(); }
      else if (kind == 'petal') { x.beginPath(); x.moveTo(-r * .8, r * .3); x.bezierCurveTo(-r * .8, -r, r * .8, -r, r * .8, r * .3); x.quadraticCurveTo(0, r, -r * .8, r * .3); x.fill(); }
      else if (kind == 'flake') { for (let i = 0; i < 3; i++) { x.save(); x.rotate(i * Math.PI / 3); rr(x, -r, -r * .13, r * 2, r * .26, r * .13); x.restore(); } }
      else if (kind == 'chip') poly(x, [-r, -r * .3, r * .5, -r * .6, r, r * .2, -r * .4, r * .6]);
      else if (kind == 'shard') poly(x, [0, -r, r * .5, 0, 0, r, -r * .5, 0]);
      else ell(x, 0, 0, r * .7, r * .6);
      x.restore();
    };
    d(tri(sh), 1, r * .06, r * .08);
    d(tri(role), .9, -r * .03, -r * .03);
    if (kind != 'flake') d(mx(role, 'w', .6), .4, -r * .25, -r * .25);
    return c;
  });
  // the menu's level path: dotted hop arcs from each point to the next (pts: [x, y] in canvas pixels; done: how many are travelled)
  function trail(x, pts, u, done = 99) {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1], d = Math.hypot(bx - ax, by - ay), n = Math.max(3, Math.round(d / (.3 * u))), up = Math.min(.9 * u, d * .32);
      for (let k = 1; k < n; k++) {
        const t = k / n, px = ax + (bx - ax) * t, py = ay + (by - ay) * t - up * 4 * t * (1 - t), r = (.055 + .03 * Math.sin(t * Math.PI)) * u;
        x.fillStyle = css('k', .12); ell(x, px + r * .3, py + r * .5, r, r);
        x.fillStyle = css(i < done ? 'y' : 'w', i < done ? 1 : .8); ell(x, px, py, r, r);
        if (i < done) { x.fillStyle = css('w', .7); ell(x, px - r * .3, py - r * .3, r * .35, r * .35); }
      }
    }
  }
  // the colours of the turning sails (the course draws them as plain shapes): a wind wheel's blades, a windmill's sails, pinwheels
  const sailCols = () => ({ wheel: css(mx('w', 'c1', .25)), sail: css(mx('m', 'w', .4)), pin: ['r', 'y', 'c', 'g', 'p', 'v', 'o'].map(c => css(c)) });
  return { back, scene, plat, cloud, bird, bit, sail, sailCols, twinkle, trail, land: id => wd(id).land, dark: id => !!wd(id).dark, WD, SC, TH };
})();

/* ---------- how Sky Hop (67-game-skyhop.js) draws with HOPART: kept in this part with the art (games2 is near its size warning);
   the course and the menu call these only when HOPART is there ---------- */
/* HERO-HOP: the world's own pictures (HOPART, 67c-hop-art.js, the hopart part): its sky with the farthest range, three nearer bands
   of scenery (each cropped to its band and one period wide, so a frame copies it once or twice), its platforms (their own shape in
   every world), its clouds, birds, turning sails and big stars. Made once per course and screen size; a smaller render scale gets
   scaled copies of the sky and the bands (so a frame still copies pixel for pixel). */
function hopArt(R, V, A, W0, H0, sp) {
  const C = R.st.C, W = C.W, B = A.back(W.id, W0, H0, sp, W.grad), sc = V.sc;
  if (!B.at || B.at.sc != sc) {
    const cp = (s, op) => {
      if (sc == 1) return s;
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(s.width * sc));
      c.height = Math.max(1, Math.round(s.height * sc));
      c.getContext('2d', op).drawImage(s, 0, 0, c.width, c.height);
      return c;
    };
    B.at = { sc, bg: cp(B.bg, { alpha: false }), L: B.L.map(l => { const c = cp(l.c); return { c, w: c.width, h: c.height, par: l.par, bot: l.bot, dv: l.dv }; }) };
  }
  V.A = { B, bg: B.at.bg, L: B.at.L, spin: B.spin.map(s => Object.assign({ w: (s.k == 3 ? .5 : s.k == 4 ? 2.4 : .8) * (s.l % 2 ? 1 : -1) }, s)), sc: A.sailCols(),
    cl: [A.cloud(W.id, 2.4 * sp, 0), A.cloud(W.id, 3.4 * sp, 1), A.cloud(W.id, 5.8 * sp, 2)], bird: [0, 1, 2].map(f => A.bird(W.id, f, .66 * sp)), tw: A.twinkle(1.1 * sp),
    stars: !!HOP_DARK[W.id] || W.id == 'castle' };
  // (HERO-HOP-PLAY: bouncy 'j' and blinking 'k' clouds are the world's platform with their own top, hopPlatX in 67d-hop-play.js)
  V.fl = C.floors.map(f => ((f.k == 'j' || f.k == 'k') && typeof hopPlatX == 'function' ? hopPlatX(A, W.id, f.x1 - f.x0, Math.round((f.dep || 1.2) * 4) / 4, f.k, sp) :
    A.plat(W.id, f.x1 - f.x0, f.k == 'b' ? 1 : Math.round((f.dep || 1.2) * 4) / 4, f.k == 'b' || f.k == 'q' || f.k == 's' ? f.k : '', sp)));
  V.mv = C.movers.map(m => A.plat(W.id, m.w, .85, 'm', sp));
}
// HERO-HOP: little birds sit on some of the wider floors and fly off as the pet comes near (fixed places: nothing is left to chance)
function hopPerch(C) {
  const out = [], near = (a, x) => a.some(q => Math.abs((q.x != null ? q.x : (q.x0 + q.x1) / 2) - x) < 1.3);
  C.floors.forEach((f, i) => {
    const w = f.x1 - f.x0, x = f.x0 + w * .68;
    if (f.k != 'c' || w < 4 || i < 2 || (i * 7 + C.L) % 3 || near(C.springs, x) || near(C.pads, x) || near(C.gates, x) || near(C.cps, x) || (C.goal && Math.abs(C.goal.x - x) < 5)) return;
    out.push({ x, y: f.y, t: 0, k: i % 2 }, { x: x + .62, y: f.y, t: 0, k: (i + 1) % 2 });
    if (i % 4 == 1) out.push({ x: x - .7, y: f.y, t: 0, k: 0 });
  });
  return out;
}
// HERO-HOP: the sky and the scenery of a frame: the sky picture's turning sails, far clouds that drift, big stars that twinkle one after
// another (and ring with the sparkles), a few birds flying by, then the three bands with their sails and the middle clouds
function hopScenery(R, c, V, tt, calm, bo) {
  const A = V.A, T = V.T, sc = V.sc, W = V.W, H = V.H, mt = calm ? 0 : tt;
  const dv = Math.max(-H * .04, Math.min(H * .1, (R.cy - 2) * T * .06));
  const sails = (l, off, top, per) => {
    for (const s of A.spin) {
      if (s.l != l) continue;
      const r = s.r * sc;
      let x = ((s.x * sc - off) % per + per) % per;
      if (x > W + r) x -= per;
      if (x < -r) continue;
      // (plain filled shapes, a few a sail: turning a picture each frame costs a slow tablet far more)
      const y = top + s.y * sc, a0 = mt * s.w + s.x, n = s.k == 3 ? 3 : 4, K = A.sc;
      // (one path a sail where its blades share a colour: one fill, not one a blade)
      if (s.k != 4) { c.fillStyle = s.k == 3 ? K.wheel : K.sail; c.beginPath(); }
      for (let i = 0; i < n; i++) {
        const a = a0 + i * 6.2832 / n, ca = Math.cos(a) * r, sa = Math.sin(a) * r, P = (u, v) => c.lineTo(x + ca * u - sa * v, y + sa * u + ca * v);
        if (s.k == 3) { c.moveTo(x, y); P(0, -.05); P(.97, -.02); P(.97, .03); P(.2, .12); P(0, .05); }
        else if (s.k == 4) { c.fillStyle = K.pin[(s.ci + i) % K.pin.length]; c.beginPath(); P(0, 0); P(.96, -.12); P(.55, -.66); P(.1, -.5); c.fill(); }
        else { c.moveTo(x, y); P(0, -.03); P(.96, -.03); P(.96, .3); P(.22, .24); P(.22, .03); P(0, .03); }
      }
      if (s.k != 4) c.fill();
    }
  };
  const drift = (s, n, y0, dy, sp, a) => {
    const w = s.width * sc, h = s.height * sc;
    c.globalAlpha = a;
    for (let i = 0; i < n; i++) c.drawImage(s, Math.round(W - ((mt * T * sp * (1 + i * .23) + i * (W + w) * .37 + w) % (W + w))), Math.round(H * (y0 + i * dy)), Math.round(w), Math.round(h));
    c.globalAlpha = 1;
  };
  sails(0, bo, 0, A.bg.width);
  drift(A.cl[0], 3, .08, .1, .1, V.dark ? .3 : .8);
  if (A.stars) {
    const s = A.tw, ch = R.chime || (R.chime = [0, 0, 0, 0, 0]);
    for (let i = 0; i < 5; i++) {
      if (ch[i] > 0) ch[i] = Math.max(0, ch[i] - (calm ? 1 : .03));
      const tw = calm ? .4 : Math.pow(Math.max(0, Math.sin(tt * 1.6 - i * 1.1)), 6), k = (.55 + tw * .35 + ch[i] * .9) * sc;
      c.globalAlpha = Math.min(1, .5 + tw * .5 + ch[i]);
      c.drawImage(s, Math.round(W * (.1 + i * .17 + (i % 2) * .03) - s.width * k / 2), Math.round(H * (.2 + ((i * 37) % 5) * .035) - s.height * k / 2), Math.round(s.width * k), Math.round(s.height * k));
    }
    c.globalAlpha = 1;
  }
  if (!calm) {
    if (V.dark) {
      for (let i = 0; i < 7; i++) {
        c.globalAlpha = .45 + .45 * Math.sin(tt * 2.3 + i * 1.7);
        hopImg(c, V.dot.y1, ((i * .23 + tt * .015 * (1 + i % 3)) % 1) * W, H * (.3 + ((i * .37) % 1) * .4) + Math.sin(tt + i) * T * .4, T * .35);
      }
      c.globalAlpha = 1;
    } else {
      const u = ((tt * .04) % 1.6) - .2;
      for (let i = 0; i < 3; i++) {
        const s = A.bird[1 + (Math.floor(tt * 7 + i * 1.3) % 2)], w = s.width * sc * .62;
        c.drawImage(s, Math.round(u * W - i * T * .7), Math.round(H * .17 + Math.abs(i - 1) * T * .32 + Math.sin(tt * 1.5 + i) * T * .2), Math.round(w), Math.round(w));
      }
    }
  }
  A.L.forEach((b, i) => {
    const off = R.cx * T * b.par, y = H - b.bot * T + dv * b.dv;
    hopTile(c, b, off, y, W);
    sails(i + 1, Math.round(off), Math.round(y - b.h), b.w);
    if (!i) drift(A.cl[1], 2, .3, .13, .2, V.dark ? .45 : .9);
  });
}
// HERO-HOP: the menu's pictures (HOPART): the world's scene behind its level path with the hop arcs between the courses, every
// course a platform of its world, then every world's own little scene, one a frame. Nothing is painted without the art part or
// without a real canvas (the menu still works: the stage keeps its sky colours)
function hopMenuPaint(r) {
  const st = $('.hp-stage'), cv = $('#hpscn');
  if (typeof HOPART == 'undefined' || !st || !cv || !cv.getContext || typeof requestAnimationFrame != 'function') return;
  const W = HOP_WORLDS[r.world], k = Math.min(2, window.devicePixelRatio || 1);
  const paint = () => {
    try {
      const b = st.getBoundingClientRect();
      if (!(b.width > 0)) return;
      cv.width = Math.round(b.width * k);
      cv.height = Math.round(b.height * k);
      HOPART.scene(cv, W.id, W.grad, { u: Math.min(cv.width / 9, Math.max(cv.height / 8.5, cv.width / 22)) });
      const pts = [];
      let u = 20;
      $$('.hp-stage .hp-npic').forEach(n => {
        const q = n.getBoundingClientRect(), nc = n.querySelector('canvas');
        pts.push([(q.left + q.width / 2 - b.left) * k, (q.top + q.height * .5 - b.top) * k]);
        nc.width = Math.round(q.width * k);
        nc.height = Math.round(q.height * k);
        u = nc.width / 2.8;
        const pl = HOPART.plat(W.id, 2, .8, '', u);
        nc.getContext('2d').drawImage(pl.c, Math.round((nc.width - pl.w) / 2), Math.round(nc.height * .5 - pl.oy * Math.round(u)));
      });
      HOPART.trail(cv.getContext('2d'), pts, u, HOP_COURSES.filter(c => c.w == r.world && r.best[c.id]).length);
    } catch (e) {}
  };
  paint();
  const list = $$('.hp-wcv');
  let i = 0;
  const next = () => {
    const c = list[i++];
    if (!c || !c.isConnected) return;
    try {
      const q = c.getBoundingClientRect(), w = HOP_WORLDS[+c.dataset.wi];
      c.width = Math.round(q.width * k);
      c.height = Math.round(q.height * k);
      HOPART.scene(c, w.id, w.grad, { u: c.height / 6.2 });
    } catch (e) {}
    requestAnimationFrame(next);
  };
  requestAnimationFrame(next);
  let pw = innerWidth;
  const rs = () => {
    if (!cv.isConnected) return removeEventListener('resize', rs);
    if (innerWidth != pw) { pw = innerWidth; paint(); i = 0; requestAnimationFrame(next); }
  };
  addEventListener('resize', rs);
}
/* ---------- Sky Hop, HERO-HOP-PLAY (owner decision 2026-12-01: "All you do is hop with the egg... Where's the gameplay? Why do I want
   to come back and play this again?"): the rules that need skill, a way to fail, the why in pictures, stars by skill, longer courses ----------
   In the hopart part (tools/build.py), loaded with the Game Room beside 67-game-skyhop.js (games2 is near its 400 KB warning). The
   simulation in 67-game-skyhop.js calls these behind typeof, so without the part the course plays by the old rules.
   The rules (owner's plan, 2026-12-01: timing platforms, hold to hop higher, gems, a gentle chaser):
   - Hold to hop higher (67-game-skyhop.js, HOP_P.J0, HOLD, GH): a tap is a small hop (about 0.8 tiles high, 2 tiles long), holding
     is a big one (up to about 2.5 high, 4.2 long; holding longer adds nothing). Reading the gap and choosing the hop is the skill.
   - Timing platforms, one new kind a world, each first met gently: bouncy clouds (Windy Peaks: a press as you land bounces you high),
     kite clouds that move (Starry Night; with Some or Most help the pet still waits at the edge for them), blinking clouds (Rainbow
     Bridge: there, then gone, on a beat; they flicker before they go), clouds that crumble (Sunset Isles). Later worlds mix them.
   - Gems: the course's three hidden things are gems now (the same three places in the save, S.hop.stars), on the riskier hops: high
     over a wide gap (a full hop from the right spot), down on a ledge in a gap (drop, then a big hop out), up a second hop.
   - Balloons and the fog: a fall costs a balloon (it carries the pet back to the last little flag); with none left a fall ends the
     run. A sleepy fog rolls in from behind at a little under the pet's pace, so a fall costs time and dawdling lets it catch up; it
     ends the run when it reaches the pet. How many balloons, how fast the fog and how far behind it may lag depend on the help level
     (HOP_AS) and the world. Today's twist and the sky race keep their own rules (no fog, no balloons, the old helper balloon).
   - The why, mostly in pictures: a balloon floats up from the pet and its slot on the run bar empties; the fog's marker on the run
     bar pulses when it is near; the fail card shows the cause (the pet falling past empty balloon strings, or the fog over the pet).
   - Stars by skill (S.hop.sk): 1 the flag, 2 all three gems (found over the runs that reached the flag), 3 the target time (the
     skilled bot's time plus a little, HOP_TG, per length). Kept for good. A failed run keeps nothing but the stars already won.
   - Longer and harder by world and grade (hopPlanOf): each course keeps its own plan and gets seeded phrases of its world's pool added
     before the flag, so the courses grow world by world (Cloud Meadow as before, up to about 500 tiles at Star Castle); 3rd grade
     +20%, 4th to 6th +35% (variant 1 and 2), the same course every time for a course and grade. Bests and ghosts per variant.
   - Help (Auto, from the grade as Hill Climb's: Most help Pre-K to 2nd, Little help 3rd, none from 4th; S.hop.asu steps it up after
     two failed runs in a row on a course and down after a clean win): more balloons, a slower fog that lags further, a little wider
     landing (the pet's feet reach HOP_AS lw tiles past a cloud's edge), a moment more to hop off an edge, and the wait at kite clouds.
     It never makes tapping all the time pass: the wide gaps need a big hop at every level (tools/hop-bots.js). */

/* ---- words: the new sentences (HOP_W2; off would show only the older words, the pictures carrying the why) ----
   Preview: ?hopwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (hopW2Preview); kept for a later set of words. */
var HOP_W2 = true; // owner approved 2026-12-03 (all 13 Sky Hop strings)
const HOP_W2T = {
  gem: 'A gem!', gems: 'All three gems!', gemsAria: 'Gems found',
  one: 'One-touch: your pet runs by itself. Tap for a small hop. Hold for a big hop.',
  fall: 'Fall off? A balloon carries you back to the last little flag. No balloons left, or the fog catches you, and the run ends. Nothing is lost.',
  hidden: 'Three gems hide on every course. Stars: reach the flag, find the 3 gems, beat the clock.',
  whyFall: 'No balloons left! Hold for a big hop over the wide gaps.',
  whyFog: 'The sleepy fog caught up. Keep hopping: every fall costs time.',
  failT: 'Oops! Try again!', bal: 'A balloon brings you back!', fog: 'The fog is coming!',
  starGems: 'Find all 3 gems for a star.', starTime: 'Beat the clock for a star.',
};
function hopW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]hopwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && hopW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) HOP_W2 = true; } catch (e) {}

/* ---- help levels (0 No help ... 3 Most help) ----
   bal: balloons (falls before a fall ends the run); fog: the fog's pace as a share of the run speed (plus HOP_WD's a world); lag: how
   far behind the pet (tiles) the fog may lag at most (it hurries to keep up); back: when a balloon brings the pet back to a flag,
   the fog is at least this far behind it (a fall costs time, not the run); lw: the landing reaches this far past a cloud's edge;
   cy: extra time to hop off an edge (s); aw: the pet waits at the edge for a kite cloud (one-touch); ed: its speed on the last tile
   before a gap (a moment more to see it and hop) */
const HOP_AS = [
  { bal: 2, fog: .84, lag: 26, back: 6, lw: 0, cy: 0, aw: 0, ed: 1 },
  { bal: 3, fog: .8, lag: 32, back: 8, lw: .15, cy: .03, aw: 0, ed: 1 },
  { bal: 4, fog: .75, lag: 40, back: 10, lw: .35, cy: .06, aw: 1, ed: 1 },
  { bal: 5, fog: .7, lag: 52, back: 12, lw: .55, cy: .1, aw: 1, ed: 1 },
];
const HOP_FOG0 = 9, HOP_FOGT = 1.6; // the fog starts this far behind the start, after this long
// per world (owner decision 2026-12-03: each world no easier than the one before, smoothed with the young-child bot of
// tools/hop-bots.js): f the fog's extra pace (a share of the run speed), b extra balloons, lw a wider landing (tiles; a narrower one
// below 0, never past the edge), g extra balloons again on the longer courses (3rd grade and up); at every help level
const HOP_WD = [
  { f: 0, b: 1, lw: 0, g: 1 }, { f: .012, b: 0, lw: 0, g: 1 }, { f: .024, b: 0, lw: 0, g: -1 }, { f: .012, b: 1, lw: 0 },
  { f: .07, b: 0, lw: -.04 }, { f: .02, b: 1, lw: 0 }, { f: .085, b: 0, lw: 0 }, { f: .058, b: 1, lw: 0 },
];
const hopAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const hopAsLevel = (r = hopPeek()) => Math.max(0, Math.min(3, hopAsBase() + hopNum(r.asu, 0, 3)));
// the length variant from the grade: 0 Pre-K to 2nd, 1 3rd (+20%), 2 4th to 6th (+35%)
const hopGvOf = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const HOP_GVX = [1, 1.2, 1.35];
// a run's rules (hopPlay gives the help level): a course run (not a twist, not a race) gets the fog, the balloons and the help's softening
function hopRules(st, o) {
  if (o.as == null) return; // (no help level given: the old rules, as the tests of the engine and the twists' callers expect)
  const as = Math.max(0, Math.min(3, o.as == null ? 3 : o.as | 0)), A = HOP_AS[as], D = HOP_WD[st.C.c.w] || HOP_WD[0];
  st.as = as;
  st.lw = Math.max(0, A.lw + D.lw);
  st.cy = A.cy;
  st.aw = A.aw;
  st.ed = A.ed;
  if (o.tw || o.boss || o.old) return;
  const C = st.C, x0 = C.cps[0].x;
  st.bal = A.bal + D.b + (C.gv > 0 ? 1 + (D.g || 0) : 0); // (a longer course for an older child: one balloon more, g more again)
  st.bal0 = st.bal;
  st.fog = { x: x0 - HOP_FOG0, v: HOP_P.RUN * (A.fog + D.f), lag: A.lag, back: A.back, far: x0 };
}
// a balloon brought the pet back to the flag at x: the fog stays back a little
function hopFogBack(st, x) {
  const F = st.fog;
  F.x = Math.min(F.x, x - F.back);
  F.far = x;
}
// one step of the fog (called by hopStep after the clock moves): it rolls on, hurries to stay within its lag of the furthest the pet
// has got, and ends the run when it reaches the pet (not while the pet is gone in a fall: it is checked again at the flag it comes
// back to). Returns true when it caught the pet.
function hopFogStep(st) {
  const F = st.fog, p = st.p;
  if (st.t > HOP_FOGT) F.x += F.v * HOP_DT;
  if (st.wait != 'fall' && st.wait != 'back') F.far = Math.max(F.far, p.x);
  F.x = Math.max(F.x, F.far - F.lag);
  if (st.wait != 'fall' && st.wait != 'back' && st.wait != 'lift' && p.x - F.x < .3) {
    st.fail = 'fog';
    st.ev.push(['fail', 'fog']);
    return true;
  }
  return false;
}

/* ---- longer courses: phrases of the world's pool added before the flag (seeded by the course and the length variant) ---- */
// [world's own and earlier phrases, its harder ones]; the target length of a world's base course (tiles to the flag)
const HOP_POOL = [
  ['gap gap3 up down stones hole puff ledge row ups step gapB', 'gap3 hole ledge gapB mix'],
  ['wind gust lift dbl dblUp windGap bnc bncGap gap3 stones ledge', 'dbl dblUp bncGap windGap gapB mix'],
  ['kite kiteV kites kiteHi dbl lift bnc gap3 stones gust', 'kites kiteHi dblUp bncGap gapB'],
  ['blink blinks rbow gateLow kite dbl bnc gap3 stones lift', 'blinks kiteHi dblUp gateHi bncGap'],
  ['crumble crumbles crumbleUp crumbleRow blink kite dbl gap3 bnc', 'crumbleRow crumbleUp blinks dblUp bncGap'],
  ['circ circHi circs circWind crumble blink bnc dbl kite', 'circs circHi crumbleRow blinks bncGap dblUp'],
  ['door doorHi doorGap circ crumble blink bnc kite dbl', 'doorGap circs crumbleRow blinks dblUp kiteHi'],
  ['gate door circ crumble blink bnc kite dbl crumbleUp circWind', 'doorGap circHi crumbleRow blinks bncGap kiteHi dblUp gateHi'],
].map(([a, b]) => [a.split(' '), b.split(' ')]);
const HOP_LEN = [0, 235, 255, 275, 295, 315, 335, 355];
// a token's width in tiles (the plan's cursor moves this far)
function hopTokW(t) {
  const k = t[0], a = t.slice(1).split(',').map(Number), n = a[0] || 0;
  return 'FBQJNG'.includes(k) ? n : k == 'S' || k == 'X' || k == 'Z' ? 1 : k == 'K' ? 2 : k == 'H' ? n + a[1] : k == 'V' ? n : k == 'O' ? n + 2 * a[1] : k == 'E' ? 9 : 0;
}
const hopPlanW = toks => toks.reduce((a, t) => a + hopTokW(t), 0);
const hopExp = list => list.flatMap(t => (HOP_PH[t] ? HOP_PH[t].split(' ') : [t]));
// the course's plan for a length variant (0 base, 1 3rd grade, 2 4th to 6th): its own plan, then the world's added phrases up to the
// world's length, then (variant 1 or 2) more of them, a little harder, up to 1.2 or 1.35 times that; then the flag
function hopPlanOf(c, gv) {
  const own = c.plan.split(/\s+/), end = own.pop(), base = hopExp(own), L0 = hopPlanW(base) + 9, P = HOP_POOL[c.w];
  const want = Math.max(L0, HOP_LEN[c.w] + (c.i % 6) * 4), add = [];
  let h = hopHash('hop+' + c.id), len = L0;
  const pick = (pool) => { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = (h + 0x9E3779B9) >>> 0; return pool[h % pool.length]; };
  while (len < want - 4) { const q = pick(c.i % 6 > 2 && (h & 3) == 0 ? P[1] : P[0]); add.push(q); len += hopPlanW(hopExp([q])); }
  gv = Math.max(0, Math.min(2, gv | 0));
  if (gv) {
    h = hopHash('hop+' + c.id + '~' + gv);
    const w2 = len * HOP_GVX[gv];
    while (len < w2 - 4) { const q = pick((h & 1) ? P[1] : P[0]); add.push(q); len += hopPlanW(hopExp([q])); }
  }
  return own.concat(add, [end]).join(' ');
}

/* ---- stars by skill, targets and the save ---- */
// the target time of a course (s) for each length variant [base, 3rd grade, 4th to 6th]: the skilled bot's time with all three gems
// (tools/hop-bots.js --targets, the slower of No help and Most help) plus 1 s and 3%; a course not in the table: its length at the
// run speed plus 4 s
const HOP_TG = {
  m1: [45, 53.5, 61.5], m2: [48, 57, 66], m3: [46.5, 55.5, 61.5], m4: [45, 55.5, 61], m5: [52, 61.5, 70.5], m6: [56, 68.5, 76.5],
  p1: [52.5, 62.5, 73.5], p2: [50.5, 62.5, 71.5], p3: [51.5, 63.5, 71], p4: [57, 70.5, 77], p5: [56.5, 70, 76.5], p6: [57.5, 71, 76.5],
  n1: [54, 65.5, 72], n2: [57.5, 69, 77], n3: [56, 66.5, 78], n4: [59, 70.5, 80], n5: [62.5, 75.5, 84.5], n6: [60.5, 73, 82],
  r1: [57.5, 71, 78], r2: [63, 74.5, 83.5], r3: [67, 81, 90], r4: [67.5, 80, 90.5], r5: [64.5, 78, 86.5], r6: [68, 84, 91.5],
  q1: [63, 75, 86.5], q2: [64, 77.5, 86.5], q3: [65.5, 78, 92.5], q4: [67.5, 83, 93.5], q5: [67.5, 81.5, 89.5], q6: [69.5, 85.5, 93],
  t1: [68, 82.5, 90.5], t2: [68.5, 83.5, 94], t3: [76, 90.5, 103], t4: [70.5, 84.5, 95], t5: [75.5, 92, 101], t6: [76, 89, 100],
  a1: [69.5, 83.5, 94.5], a2: [72.5, 87.5, 99], a3: [74, 90.5, 99.5], a4: [75.5, 92, 102.5], a5: [75.5, 95.5, 106], a6: [73.5, 90.5, 100.5],
  c1: [73, 87.5, 98.5], c2: [76.5, 91, 104.5], c3: [76.5, 93, 102], c4: [77, 91.5, 104.5], c5: [79.5, 95, 105.5], c6: [81.5, 104.5, 110.5],
};
function hopTarget(id, gv) {
  const t = HOP_TG[id];
  if (t && t[gv | 0]) return t[gv | 0];
  const C = hopBuild(id, gv | 0);
  return Math.ceil((C.goal.x - C.cps[0].x) / HOP_P.RUN + 4 + C.movers.length * 1.2);
}
// HERO-HOP-PLAY: the medals' gold time follows the course's length now (two seconds over the target)
const hopGoldOf = (c, gv) => Math.ceil(hopTarget(c.id, gv) + 2);
// the stars a run earned (bits: 1 the flag, 2 the three gems in this run, 4 the target time)
const hopRate = (st, id, gv) => (st.done && !st.fail ? 1 | (st.stars == 7 ? 2 : 0) | (st.t <= hopTarget(id, gv) ? 4 : 0) : 0);
const hopRateN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);
// the key of a course's best and ghost for a variant
const hopVk = (id, gv) => (gv ? id + '~' + gv : id);
// HERO-HOP-PLAY (owner decision 2026-12-01): the save's new fields, read once into shape (hopS calls this):
//   sk {course: stars won, bits 1 flag, 2 gems, 4 time}; os: the stars the save had before (a key: what stars opened stays open);
//   bv {course[~variant]: best ms}; asu: Auto's step up (0-3); asf {c, n}: failed runs in a row on a course; rv 2: converted
// An older save: every finished course keeps its flag star, the gems star where all three of its hidden stars were found, the time
// star where it had gold; its ghosts and best times were for the old courses, so they go (the courses changed), its finished
// courses stay finished (r.best) and stay open.
function hopS2(r) {
  if (r.rv !== 2) {
    let os = 0;
    const sk = {}, st0 = hopObj(r.stars), md = hopObj(r.medal);
    for (const c of HOP_COURSES) {
      const s = hopNum(st0[c.id], 0, 7);
      os += hopBits(s);
      const b = (r.best[c.id] ? 1 : 0) | (s == 7 ? 2 : 0) | (hopNum(md[c.id], 0, 3) == 3 ? 4 : 0);
      if (b) sk[c.id] = b;
    }
    r.sk = sk;
    r.os = Math.max(0, os - hopSkAll(r)); // the stars the old save had beyond what its courses now hold (totals never drop)
    r.ghost = {};
    r.bv = {};
    r.rv = 2;
  }
  const sk = hopObj(r.sk), bv = hopObj(r.bv);
  r.sk = {};
  for (const c of HOP_COURSES) { const v = hopNum(sk[c.id], 0, 7); if (v) r.sk[c.id] = v; }
  r.bv = {};
  for (const k in bv) { const id = k.split('~')[0], g = k.split('~')[1]; if (HOP_BY[id] && (g == null || g == '1' || g == '2') && hopNum(bv[k], 0, 36e5) > 0) r.bv[k] = hopNum(bv[k], 0, 36e5); }
  if (hopNum(r.os, 0, HOP_COURSES.length * 3)) r.os = hopNum(r.os, 0, HOP_COURSES.length * 3); else delete r.os;
  if (hopNum(r.asu, 0, 3)) r.asu = hopNum(r.asu, 0, 3); else delete r.asu;
  const f = hopObj(r.asf);
  if (HOP_BY[f.c] && hopNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: hopNum(f.n, 1, 9) }; else delete r.asf;
  return r;
}
const hopSkAll = r => HOP_COURSES.reduce((a, c) => a + hopBits(hopNum(hopObj(r.sk)[c.id], 0, 7)), 0);
// Auto after a course run: two failed runs in a row on a course step the help up; a clean win (no fall) steps it back down
function hopAsNote(r, st, won) {
  let u = hopNum(r.asu, 0, 3);
  if (!won) {
    const n = r.asf && r.asf.c == st.id ? r.asf.n + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.id, n };
  } else { delete r.asf; if (!st.falls) u--; }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}

/* ---- pictures (SVG in the --a-* roles, made once into canvases by hopSprite; no words) ---- */
const HOP_PIC = {
  // a gem: a cut stone with its facets, a shine (40 x 40)
  gem: (h = 'c') => ghShad(20, 37, 10, 2) + ghP('M8 15L14 6H26L32 15L20 34Z', h + '2') + ghP('M9 15L14.5 7H25.5L31 15L20 32Z', h) +
    ghP('M9 15H31L20 32Z', h + '2', .5) + ghP('M14.5 7L17 15H23L25.5 7Z', h + '1') + ghP('M17 15L20 31L23 15Z', 'w', .35) + ghE(15, 10, 2.6, 1.3, 'w', .8, -30),
  // the balloon of the run bar (24 x 32)
  bal: (h = 'r') => ghL('M12 22Q9 27 12 31', 'k2', 1.2, .6) + ghP('M10 21L14 21L12 24Z', h + '2') + ghE(12.6, 12, 9, 10.4, h + '2') + ghE(12, 11.4, 8.4, 9.8, h) + ghE(8.6, 7.4, 2.4, 3.4, 'w', .6, -25),
  // an empty balloon slot: just the string
  nobal: () => ghL('M12 6Q8 14 12 22Q15 27 12 31', 'e1', 1.6, .8),
  // the sleepy fog's little face (the run bar's marker, 40 x 32)
  fog: () => hopPuffs([[12, 20, 9], [24, 18, 11], [33, 22, 7]], 'v1') + hopPuffs([[12, 18, 8], [24, 16, 10], [32, 20, 6]], 'w2') +
    ghL('M16 17Q18.5 19.5 21 17M26 17Q28.5 19.5 31 17', 'v3', 1.6) + ghE(23.5, 22.5, 2, 1.2, 'v2', .8),
  // the flag of the run bar (20 x 32)
  flag: () => ghR(3, 3, 2.4, 27, 1, 'e2') + ghP('M5 4H18L15 9L18 14H5Z', 'k2') + ghP('M5 4H11V9H5ZM11 9H18L15 9ZM5 9V14H11V9Z', 'w') + ghBall(4.2, 3, 2.2, 'y'),
  // the fail card: the pet's cloud edge, the pet falling past it, the balloons' empty strings (120 x 100)
  failFall: () => ghR(0, 30, 52, 16, 6, 'w2') + ghR(0, 26, 50, 14, 6, 'w') + hopPuffs([[10, 42, 8], [26, 44, 9], [42, 42, 7]], 'w3') +
    ghL('M70 14Q66 30 70 46M84 10Q80 28 84 44M98 14Q94 30 98 46', 'e1', 1.8, .9) + ghC(76, 72, 13, 'y2') + ghC(75, 71, 12, 'y') +
    ghC(71, 68, 1.8, 'k') + ghC(80, 68, 1.8, 'k') + ghE(75.5, 75, 3, 2.4, 'k2') + ghL('M60 60L56 52M92 60L96 52', 'y2', 3) +
    ghL('M66 88V96M76 90V99M86 88V96', 'c1', 2.4, .7),
  // the fail card: the sleepy fog over the pet (120 x 100)
  failFog: () => ghR(0, 78, 120, 14, 6, 'w2') + ghC(60, 62, 14, 'y2') + ghC(59, 61, 13, 'y') + ghC(55, 58, 1.8, 'k') + ghC(64, 58, 1.8, 'k') +
    hopPuffs([[18, 50, 20], [40, 42, 22], [8, 72, 16], [52, 70, 14]], 'v1', .95) + hopPuffs([[16, 48, 18], [38, 40, 20], [6, 70, 14], [50, 68, 12]], 'w2', .95) +
    ghL('M24 42Q28 46 32 42M40 42Q44 46 48 42', 'v3', 2.4) + ghE(36, 52, 3, 2, 'v2') + ghL('M84 22h7l-7 8h7M98 10h5l-5 6h5', 'v2', 2),
  // the fog's Z (20 x 20)
  fogZ: () => ghL('M5 4H15L5 16H15', 'v3', 2.6),
  // tap = a small arc, hold = a big arc (the start tip, no words; 120 x 60)
  hopTip: () => ghR(6, 46, 24, 6, 3, 'w2') + ghR(36, 46, 22, 6, 3, 'w2') + ghL('M20 44Q30 30 40 44', 'y', 3) + ghC(18, 40, 5, 'p') +
    ghR(66, 46, 20, 6, 3, 'w2') + ghR(102, 46, 16, 6, 3, 'w2') + ghL('M78 44Q94 4 108 44', 'y', 3) + ghC(76, 40, 5, 'p') +
    ghC(30, 22, 6, 'w') + ghC(30, 22, 3, 'c') + ghR(86, 16, 16, 8, 4, 'w') + ghR(87, 17, 14, 6, 3, 'c'),
};
const hopPicSvg = (k, cls, vb, a) => `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${HOP_PIC[k](a)}</svg>`;

/* ---- the course screen: the run bar (balloons, the course from start to flag with the pet and the fog), pops, the fog, the fail card ---- */
// the run bar's markup (a course run only); it is a picture: the canvas already has the course's name
function hopHud(st) {
  if (st.bal == null) return '';
  return '<div class="hp-run" id="hprun" aria-hidden="true"><span class="hp-bals">' + Array.from({ length: st.bal0 }, () => `<i class="on">${hopPicSvg('bal', 'hp-bal', '0 0 24 32')}${hopPicSvg('nobal', 'hp-nob', '0 0 24 32')}</i>`).join('') +
    `</span><span class="hp-trk"><b class="hp-tf" id="hptf"></b><span class="hp-tfog" id="hptfog">${hopPicSvg('fog', 'hp-tfi', '0 0 40 32')}</span>` +
    `<span class="hp-tpet" id="hptpet"></span><span class="hp-tend">${hopPicSvg('flag', 'hp-tfl', '0 0 20 32')}</span></span></div>`;
}
// the run bar's places (called each frame; it writes only when a place moved by half a per cent)
function hopHudSet(R) {
  const st = R.st, F = st.fog;
  if (!F) return;
  const C = st.C, x0 = C.cps[0].x, L = C.goal.x - x0, u = q => Math.max(0, Math.min(1, (q - x0) / L));
  const a = Math.round(u(st.p.x) * 100) * 2, b = Math.round(u(F.x) * 100) * 2, near = st.p.x - F.x < 6;
  if (a === R.ha && b === R.hb && near === R.hn) return;
  R.ha = a; R.hb = b; R.hn = near;
  const pe = document.getElementById('hptpet'), fe = document.getElementById('hptfog'), te = document.getElementById('hptf'), bar = document.getElementById('hprun');
  // (moved by transforms only, from the track's width measured once a screen size: no layout while running)
  if (R.hwV !== R.v) { const tk = bar && bar.querySelector('.hp-trk'); R.hw = tk ? tk.clientWidth : 0; R.hwV = R.v; }
  if (pe) pe.style.transform = `translate(${Math.round(a / 200 * R.hw - 8)}px,-50%)`;
  if (fe) fe.style.transform = `translate(${Math.round(b / 200 * R.hw - 15)}px,-50%)`;
  if (te) te.style.transform = `scaleX(${(b / 200).toFixed(3)})`;
  if (bar) bar.classList.toggle('near', near && !hopCalm());
  if (near && st.t > HOP_FOGT + 2 && st.t - (R.fogT == null ? -99 : R.fogT) > 8) { R.fogT = st.t; hopPop('fog', HOP_W2T.fog); }
}
// the balloons on the run bar: the ones used are empty strings
function hopHudBal(st) {
  document.querySelectorAll('#hprun .hp-bals i').forEach((e, k) => e.classList.toggle('on', k < st.bal));
}
// a picture pops over the pet for a moment (k: 'bal' a balloon used, 'gem' a gem, 'fog' the fog is near), with its words only with HOP_W2
function hopPop(k, words) {
  const box = document.getElementById('hp');
  if (!box) return;
  let o = document.getElementById('hppop');
  if (!o) { o = document.createElement('div'); o.id = 'hppop'; o.className = 'hp-pop'; o.setAttribute('aria-hidden', 'true'); box.appendChild(o); }
  const pic = k == 'gem' ? hopPicSvg('gem', 'hp-popi', '0 0 40 40') : k == 'fog' ? hopPicSvg('fog', 'hp-popi', '0 0 40 32') : hopPicSvg('bal', 'hp-popi', '0 0 24 32');
  o.className = 'hp-pop k-' + k;
  o.innerHTML = pic + (HOP_W2 && words ? `<b>${esc(words)}</b>` : '');
  void o.offsetWidth;
  o.classList.add('on');
  clearTimeout(o._t);
  o._t = setTimeout(() => o.classList.remove('on'), 1200);
}
// the fog on the course: a flat wash behind its front, the front's puffs (one column picture, made once per screen size), its sleepy
// face and a drifting Z (cached sprites, V.fogF and V.fogZ): a frame only fills one rectangle and stamps three pictures
function hopFogDraw(R, c, V, X, Y, T, calm, tt) {
  const F = R.st.fog;
  if (!F) return;
  const fx = X(F.x);
  if (fx < -T * 3) return;
  if (!V.fog || V.fog.T !== T || V.fog.h !== Math.round(V.H)) {
    const w = Math.round(T * 4), h = Math.round(V.H), cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.width = w; cv.height = h;
    const a = rlCol('v1'), b = rlCol('w2');
    x.globalAlpha = .9;
    for (let y = -T, i = 0; y < h + T; y += T * .9, i++) {
      x.fillStyle = i % 2 ? a : b;
      x.beginPath(); x.arc(w * .45 + (i % 3) * T * .25, y, T * (1 + (i % 2) * .3), 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1;
    x.fillStyle = a; x.fillRect(0, 0, w * .45, h);
    V.fog = { c: cv, w, h, T, col: a };
  }
  const G = V.fog, sway = calm ? 0 : Math.round(Math.sin(tt * 1.3) * T * .12), l = Math.round(fx - G.w * .45) + sway;
  c.globalAlpha = .82;
  c.fillStyle = G.col;
  if (l > 0) c.fillRect(0, 0, l + 1, V.H);
  c.drawImage(G.c, l, 0);
  c.globalAlpha = 1;
  // its sleepy face at the pet's height, and (not in calm mode) a Z drifting up from it
  const ey = Y(R.st.p.y + 1.2);
  hopImg(c, V.fogF, fx - T * .8 + sway, ey - T * .7, T * 1.8);
  if (!calm && V.fogZ) {
    const z = (tt * .6) % 1;
    c.globalAlpha = 1 - z;
    hopImg(c, V.fogZ, fx - T * .3 + z * T * .8 + sway, ey - T * (1.3 + z * 1.2), T * .5);
    c.globalAlpha = 1;
  }
}
// the new kinds of cloud as the world's own platform with something of their own (made once per course and size):
// 'j' bouncy: a springy pink top with dots; 'k' blinking: a rainbow-lit edge (it fades and flickers in the course)
const HOP_PX = {};
function hopPlatX(A, id, w, dep, kind, sp) {
  const P = A.plat(id, w, dep, '', sp), key = [id, w, dep, kind, P.w].join();
  if (!P.c || HOP_PX[key]) return HOP_PX[key] || P;
  const c = document.createElement('canvas');
  c.width = P.c.width; c.height = P.c.height;
  const x = c.getContext('2d'), u = Math.max(8, Math.round(sp)), top = P.oy * u, l = P.ox * u, W = w * u;
  x.drawImage(P.c, 0, 0);
  if (kind == 'j') {
    x.fillStyle = rlCol('p2'); x.beginPath(); x.ellipse(l + W / 2, top + u * .08, W / 2 + u * .06, u * .26, 0, 0, 6.2832); x.fill();
    x.fillStyle = rlCol('p'); x.beginPath(); x.ellipse(l + W / 2, top, W / 2, u * .22, 0, 0, 6.2832); x.fill();
    x.fillStyle = rlCol('p1');
    for (let k = 0; k < w * 2; k++) { x.beginPath(); x.arc(l + (k + .5) * W / (w * 2), top - u * .02 + (k % 2) * u * .06, u * .05, 0, 6.2832); x.fill(); }
    x.strokeStyle = rlCol('w'); x.globalAlpha = .7; x.lineWidth = u * .05; x.beginPath(); x.ellipse(l + W * .3, top - u * .07, W * .14, u * .05, 0, 0, 6.2832); x.stroke(); x.globalAlpha = 1;
  } else if (kind == 'k') {
    const H = ['r', 'o', 'y', 'g', 'b', 'v'];
    for (let k = 0; k < H.length; k++) { x.fillStyle = rlCol(H[k]); x.fillRect(l + k * W / H.length, top - u * .1, W / H.length + 1, u * .09); }
    x.globalAlpha = .5; x.fillStyle = rlCol('w'); x.fillRect(l, top - u * .1, W, u * .03); x.globalAlpha = 1;
  }
  return (HOP_PX[key] = Object.assign({}, P, { c }));
}

/* ---- the end of a run that failed (fell with no balloon left, or the fog caught up) ---- */
function hopFailEnd() {
  const st = HP.st, c = HP.c, r = hopS(), why = st.fail;
  r.runs++;
  hopAsNote(r, st, false);
  save();
  hopStop();
  gtStop();
  if (S.voice) say('So close! Try again!');
  const C = st.C, x0 = C.cps[0].x, L = C.goal.x - x0, got = Math.max(0, Math.min(1, (Math.max(st.p.x, st.fog ? st.fog.far : 0) - x0) / L));
  const pic = `<div class="hp-why k-${why}" aria-hidden="true">${hopPicSvg(why == 'fog' ? 'failFog' : 'failFall', 'hp-whyi', '0 0 120 100')}</div>`;
  const prog = `<div class="hp-prog" aria-hidden="true"><span class="hp-pbar"><b style="transform:scaleX(${got.toFixed(3)})"></b></span>` +
    `<span class="hp-ppet" style="left:${(got * 100).toFixed(1)}%"></span>${hopPicSvg('flag', 'hp-pfl', '0 0 20 32')}</div>` +
    `<div class="hp-pbal" aria-hidden="true">${Array.from({ length: st.bal0 || 0 }, (_, k) => k < st.bal ? hopPicSvg('bal', 'hp-bal', '0 0 24 32') : hopPicSvg('nobal', 'hp-bal', '0 0 24 32')).join('')}</div>`;
  const lines = [['star', 'Your stars are saved.']];
  if (HOP_W2) lines.unshift([why == 'fog' ? 'replay' : 'balloon', esc(why == 'fog' ? HOP_W2T.whyFog : HOP_W2T.whyFall)]);
  const time = ptLeft() > 0;
  const o = GH.end('hop', { win: false, title: HOP_W2 ? HOP_W2T.failT : 'Oops! Try again!', pic, extra: prog, lines,
    btns: time ? NAV.end3({ again: 'hpagain', home: 'hpmenu' }) : NAV.end3({ next: 'hplearn', home: 'hpmenu' }) });
  o.querySelector('.gh-end').classList.add('hp-fail');
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#hpagain')) o.querySelector('#hpagain').onclick = () => go(() => (ptLeft() > 0 ? hopPlay(c.id) : hopMenu()));
  if (o.querySelector('#hplearn')) o.querySelector('#hplearn').onclick = () => go(() => learnHub());
  o.querySelector('#hpmenu').onclick = () => go(() => home());
}
// (tests and screenshots) end the run on the screen now with a cause
function hopFailNow(k) {
  if (!HP) return;
  const st = HP.st;
  if (k == 'fall' && st.bal != null) { st.bal = 0; hopHudBal(st); }
  st.fail = k;
  st.ev.push(['fail', k]);
  hopEvents();
}
// the stars row of the end card: the flag, the three gems, the clock with the target (pictures and a number)
function hopStarRow(st, c, gv, bits) {
  const ok = b => (bits & b ? ' on' : '');
  return `<div class="hp-srow" aria-hidden="true"><span class="hp-sr1${ok(1)}">${hopPicSvg('flag', 'hp-sri', '0 0 20 32')}${ico('check', 18)}</span>` +
    `<span class="hp-sr2${ok(2)}">${[0, 1, 2].map(k => `<i class="${st.stars >> k & 1 ? 'on' : ''}">${hopPicSvg('gem', 'hp-sri', '0 0 40 40')}</i>`).join('')}</span>` +
    `<span class="hp-sr3${ok(4)}">${ico('timer', 22)}<b>${hopTime(hopTarget(c.id, gv) * 1000)}</b></span></div>`;
}
// the picture tip at the start of a course not finished yet: a tap is a small hop, a hold a big one (no words)
function hopTipShow() {
  const box = document.getElementById('hp');
  if (!box) return;
  const o = document.createElement('div');
  o.className = 'hp-tip';
  o.setAttribute('aria-hidden', 'true');
  o.innerHTML = hopPicSvg('hopTip', 'hp-tipi', '0 0 120 60');
  box.appendChild(o);
  setTimeout(() => o.remove(), 3600);
}
// the course's events of these rules (hopEvents passes on the ones it does not know)
function hopEv2(k, a, st) {
  if (k == 'bal') {
    // a balloon carries the pet back: it pops up over the pet and its place on the run bar empties
    hopHudBal(st);
    hopPop('bal', HOP_W2T.bal);
    hopTone(620, .18, 0, 'sine', .05, 880);
  } else if (k == 'balup') {
    hopHudBal(st);
    hopTone(NOTE(84), .1, 0, 'triangle', .04);
  } else if (k == 'bounce') {
    hopTone((a ? 260 : 200) * hopVary(), a ? .32 : .2, 0, 'triangle', .08, a ? 1100 : 600);
    if (a) { hopBuzz(12); if (HP.rig) HP.rig.face('surprised', .4); }
  } else if (k == 'squash') hopTone(140 * hopVary(), .08, 0, 'sine', .05, 110);
  else if (k == 'fail') {
    // the run ends: a soft falling tune, a moment to see why, then the card
    if (HP.failing) return;
    HP.failing = 1;
    gtStop();
    [7, 4, 0].forEach((d, i) => hopTone(NOTE(72 + d), .16, i * .12, 'triangle', .05));
    if (HP.rig) HP.rig.face('surprised', 1);
    HP.endT = setTimeout(() => { if (HP && HP.st === st) hopFailEnd(); }, hopCalm() ? 500 : 1400);
  }
}

var HOPART_VER='v231'; // last line: the whole file ran (checked by dataReady() before the app starts)
