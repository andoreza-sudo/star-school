/* Whistlestop artart v228. BUILT by tools/build.py from 49d-art-play.css, 73-artx.js, 73b-artx-pics.js, 73c-art-play.js, d-teachx-artart.js: never edit by hand.
   index.html v228 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v228.js. */
(function(){var s=document.createElement('style');s.id='css-artart';s.textContent="/* HERO-ART-PLAY: the Art Challenge (src/js/73c-art-play.js), in artart after games2's 49-game-art.css. Tokens only; motion on\n   transform and opacity (the look's ring runs for --d, set by the game), none in calm mode or with reduced motion. */\n/* the modes: four picture buttons and My gallery (a phone: the three ways to colour on top, Challenge and My gallery below) */\n.aa-modes{grid-template-columns:repeat(4,minmax(0,1fr)) auto}\n.aa-modes .aa-m-play .ach-mi{width:44px;height:44px;flex:none;display:block}\n@media (max-width:560px){\n  .aa-modes{grid-template-columns:repeat(6,minmax(0,1fr))}\n  .aa-modes .btn.tab.aa-mode{grid-column:span 2}\n  .aa-modes .btn.tab.aa-m-play,.aa-modes .btn.tab.aa-m-gallery{grid-column:span 3;flex-direction:row;gap:var(--s-2);min-height:52px}\n  .aa-modes .aa-m-play .ach-mi{width:34px;height:34px}\n}\n/* the path */\n.ach-menu{padding:0 0 var(--s-6)}\n.ach-top{display:flex;align-items:center;justify-content:center;gap:var(--s-4);flex-wrap:wrap;margin:0 0 var(--s-4)}\n.ach-how{display:flex;align-items:center;justify-content:center;gap:var(--s-2);color:var(--ink-2)}\n.ach-how .ach-kp{width:40px;height:40px}.ach-hc{display:flex;gap:var(--s-1)}.ach-hs{width:28px;height:28px;display:block}\n.ach-tot{display:inline-flex;align-items:center;gap:var(--s-1);padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line);font-size:var(--fs-4);font-weight:800}\n.ach-tot span{font-size:var(--fs-3);color:var(--ink-2)}\n.ach-path{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:var(--s-3);max-width:820px;margin:0 auto}\n.btn.ach-lv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-1);min-height:120px;padding:var(--s-2);background:var(--surface)}\n.btn.ach-lv.nx{box-shadow:0 0 0 4px var(--read-tint),var(--ledge) var(--read-shade)}\n.btn.ach-lv.lock{background:var(--surface-2);color:var(--ink-3)}\n.ach-ln{position:absolute;left:var(--s-2);top:var(--s-1);font-size:var(--fs-3);font-weight:800;color:var(--ink-2)}\n.ach-lv .ach-kp{width:48px;height:48px}.ach-lb{font-size:var(--fs-2);color:var(--ink-2)}\n.g0 .btn.ach-lv{min-height:128px}\n/* the play screen: the task and the board side by side (a phone: one under the other) */\n.ach-wrap{--cs:64px;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;grid-template-areas:'board task' 'board side';gap:var(--s-3) var(--s-5);align-items:start;justify-content:center;padding:var(--s-3) var(--s-4);overflow:auto;flex:1;min-height:0}\n.ach-task{grid-area:task;display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2);max-width:440px}\n.ach-task>.ach-kp{width:44px;height:44px;flex:none}\n.ach-tt{margin:0;flex:1;min-width:160px;font-size:var(--fs-3);font-weight:700}\n.ach-ring{display:block;width:96px;height:14px;flex:none;border-radius:var(--r-pill);background:var(--line);overflow:hidden}\n.ach-ring .ach-rf{display:block;width:100%;height:100%;border-radius:inherit;background:var(--read-shade);transform-origin:left center;animation:ach-ring var(--d) linear forwards}\n.ach-wrap.hid .ach-ring{opacity:0}\n@keyframes ach-ring{to{transform:scaleX(0)}}\n.ach-bw{grid-area:board;position:relative;display:grid;grid-template-columns:auto auto;grid-template-areas:'. x' 'y b';align-self:center}\n.ach-board{grid-area:b;position:relative;display:grid;grid-template-columns:repeat(var(--w),var(--cs));grid-auto-rows:var(--cs);gap:3px;padding:6px;border-radius:var(--r-btn);background:var(--ill-cream-2);box-shadow:var(--ledge) var(--ledge-soft)}\n.ach-board.show{box-shadow:0 0 0 4px var(--read-shade)}\n.ach-board.locked{pointer-events:none}\n.ach-c{position:relative;display:grid;place-items:center;width:var(--cs);height:var(--cs);padding:0;border:0;border-radius:var(--r-chip);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;touch-action:manipulation;color:var(--ink)}\n.ach-c svg{width:84%;height:84%;display:block;grid-area:1/1}\n.ach-c.giv{background:var(--surface-2)}\n.ach-c.out{background:transparent;box-shadow:none}\n.k-frac .ach-c:not(.out),.k-count .ach-c:not(.out){box-shadow:inset 0 0 0 3px var(--ink)}\n.ach-c:disabled{cursor:default;opacity:1}\n.ach-cl{grid-area:1/1;z-index:1;font-size:var(--fs-2);font-weight:800;padding:0 4px;border-radius:var(--r-chip);background:var(--surface);box-shadow:0 0 0 2px var(--ink)}\n.ach-c.pop svg{animation:ach-pop var(--t-slow) var(--ease)}\n@keyframes ach-pop{from{transform:scale(.6)}to{transform:none}}\n.k-mirror .ach-board::after,.k-mirror2 .ach-board::after{content:'';position:absolute;top:0;bottom:0;left:50%;border-left:3px dashed var(--ink);pointer-events:none}\n.k-mirror.axh .ach-board::after{top:50%;bottom:auto;left:0;right:0;border-left:0;border-top:3px dashed var(--ink)}\n.k-mirror2 .ach-board::before{content:'';position:absolute;left:0;right:0;top:50%;border-top:3px dashed var(--ink);pointer-events:none}\n.ach-ax{display:grid;gap:3px;font-size:var(--fs-2);font-weight:800;color:var(--ink-2);text-align:center}\n.ach-ax i{font-style:normal;display:grid;place-items:center}\n.ach-axx{grid-area:x;grid-template-columns:repeat(var(--w),var(--cs));padding:0 6px;height:28px}\n.ach-axy{grid-area:y;grid-auto-rows:var(--cs);padding:6px 0;width:28px}\n.xy .ach-bw{grid-template-areas:'y b' '. x'}\n.ach-side{grid-area:side;display:flex;flex-direction:column;gap:var(--s-3)}\n.ach-pal{display:flex;flex-wrap:wrap;gap:var(--s-2)}\n.btn.ach-st{width:64px;height:64px;min-width:0;padding:6px;background:var(--surface)}\n.btn.ach-st svg{width:100%;height:100%}\n.btn.ach-st.on{box-shadow:0 0 0 4px var(--ink),var(--ledge) var(--ledge-soft);transform:translateY(-2px)}\n.ach-acts{display:flex;gap:var(--s-2);flex-wrap:wrap}\n.btn.ach-pk{position:relative;min-width:64px;height:64px;padding:0 var(--s-3);gap:var(--s-1)}\n.ach-pkn{display:flex;flex-direction:column;gap:3px}.ach-pkn i{width:9px;height:9px;border-radius:50%;background:var(--read-shade)}.ach-pkn i.used{background:var(--line)}\n.btn.ach-done{min-height:64px;flex:1;min-width:120px;font-size:var(--fs-4)}\n/* the list, the parts, the counts: hidden once the look ends (a list or counts to remember), back for a peek */\n.ach-chips{display:flex;flex-wrap:wrap;gap:var(--s-1);width:100%}\n.btn.ach-chip{min-height:48px;min-width:48px;flex:0 0 auto;padding:var(--s-1) var(--s-2);gap:var(--s-1);font-size:var(--fs-3);background:var(--surface)}\n.btn.ach-chip .ach-hs{width:24px;height:24px}\n.ach-fr{display:flex;flex-wrap:wrap;gap:var(--s-3);width:100%}\n.ach-frc{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-2);border-radius:var(--r-btn);background:var(--surface);box-shadow:var(--ledge) var(--ledge-soft)}\n.ach-frc .ach-hs{width:32px;height:32px}\n.ach-frn{display:flex;flex-direction:column;align-items:center;font-size:var(--fs-4);line-height:1.05}\n.ach-frn b+b{border-top:3px solid var(--ink);padding-top:2px}\n.ach-pie{width:44px;height:44px}\n.ach-dots{display:flex;flex-wrap:wrap;gap:2px;max-width:180px}\n.ach-ct .ach-hs{width:30px;height:30px}\n.ach-cn{font-size:var(--fs-5);min-width:28px;text-align:center}\n.mem.hid .ach-chips,.mem.hid .ach-fr{visibility:hidden}\n.mem.hid.peek .ach-chips,.mem.hid.peek .ach-fr{visibility:visible}\n/* Pre-K and K: every square and every button 96 px or more, taps only */\n.ach-wrap.g0{--cs:96px}\n.g0 .btn.ach-st,.g0 .btn.ach-pk{width:96px;height:96px}\n.g0 .btn.ach-done{min-height:96px}\n.g0 .ach-c svg{width:78%;height:78%}\n/* the end card */\n.ach-mine{display:grid;place-items:center;padding:6px;height:100%}\n.ach-mine .ach-bsv{width:auto;height:100%;max-width:100%}\n.ach-why{display:flex;align-items:center;justify-content:center;gap:var(--s-3);flex-wrap:wrap}\n.ach-tgt{display:flex;align-items:flex-start;gap:var(--s-1)}\n.ach-tgt .ach-bsv{width:88px;height:auto}\n.ach-legs{display:flex;flex-direction:column;gap:var(--s-1);align-items:flex-start}\n.ach-lg{display:flex;align-items:center;gap:var(--s-2);font-size:var(--fs-3)}\n.ach-lgt{font-size:var(--fs-2);color:var(--ink-2)}\n.ach-mki{width:28px;height:28px;flex:none}\n.ach-meter{display:flex;align-items:center;gap:var(--s-2);margin-top:var(--s-4);max-width:360px;margin-left:auto;margin-right:auto}\n.ach-mt{position:relative;flex:1;height:16px;border-radius:var(--r-pill);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}\n.ach-mt i{position:absolute;inset:0;border-radius:inherit;background:var(--read-shade);transform-origin:left}\n.ach-mt b{position:absolute;top:-6px;bottom:-6px;width:3px;margin-left:-1px;background:var(--ink)}\n.ach-mt b .ic{position:absolute;left:-8px;top:-20px}\n.ach-mp{font-size:var(--fs-3);font-weight:800;min-width:48px}\n.ach-wp{gap:var(--s-4)}\n.ach-fw{display:flex;align-items:center;gap:var(--s-1);font-size:var(--fs-4)}\n.ach-fw .ach-hs{width:32px;height:32px}.ach-fw b.no{color:var(--danger-shade)}.ach-fw b.ok{color:var(--good-ink)}\n.ach-srow{display:flex;justify-content:center;gap:var(--s-2);flex-wrap:wrap}\n.ach-sr{display:flex;align-items:center;gap:var(--s-1);padding:var(--s-1) var(--s-2);border-radius:var(--r-pill);background:var(--surface-2);color:var(--ink-3);font-size:var(--fs-2)}\n.ach-sr.on{background:var(--good-tint);color:var(--good-ink)}\n/* a phone held upright: the task, the board, then the stamps and Done */\n@media (max-aspect-ratio:1/1){\n  .ach-wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;grid-template-areas:'task' 'board' 'side';justify-items:center;padding:var(--s-2) var(--s-3);gap:var(--s-2)}\n  .ach-task,.ach-side{max-width:none;width:100%}\n  .ach-task{justify-content:center}\n  .ach-pal,.ach-acts{justify-content:center}\n  .ach-pal .btn.ach-st{width:56px;height:56px}\n  .g0 .ach-pal .btn.ach-st{width:96px;height:96px}\n}\nhtml.calm .ach-c.pop svg,html.calm .ach-ring .ach-rf{animation:none}\n@media (prefers-reduced-motion:reduce){.ach-c.pop svg{animation:none}}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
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
/* ---------- Art Challenge, HERO-ART-PLAY (owner decision 2026-12-07: Art gameplay: "Where's the gameplay? Why do I want to come
   back and play this again?") ----------
   artart part; CSS src/css/49d-art-play.css. Free colouring stays as it was. Challenge, the Art menu's fourth mode (AART.menuHTML),
   is a path of 12 levels per grade band: little mosaics painted with stamps (a colour; Pre-K to 2nd also a shape). Kinds: copy
   (shown, then hidden: paint it from memory); mirror (paint the mirror half; mirror2 the other three corners; with a look the given
   half hides too); count (paint this many of each in an outlined shape); frac (paint each fraction of a shape); coord (paint the
   squares on the list, B3 or (x, y); edge labels thin out; with a look the list hides). Score: copy, mirror, coord the share of
   right squares among those painted in the picture or by the child, passed at the help level's bar (no stamp covers more than
   ACH_MAX, so one stamp everywhere never passes); count and frac need every count exact. A fail shows in pictures what was wrong.
   Stars (S.artc.g[gv].s bits): 1 passed, 2 every square right, 4 no peek; best % per level (.b). Help (No help .. Most, from the
   grade; S.artc.asu up after 2 fails in a row on a level, down after 3 stars): the look (ACH_VT), the bar, peeks, labels.
   Grade bands gv: 0 Pre-K/K (pictures only, squares 96 px or more, taps only), 1 1st-2nd, 2 3rd, 3 4th-6th.
   tools/art-bots.js plays every level with five bots and sets ACH_VT (--calib). */

/* ---- words: the new sentences wait for the owner (ART_W2 off: only existing words; the pictures carry the why). ?artwords=1
   previews them on localhost, 127.0.0.1 or *.vercel.app only, never in the Play app (artW2Preview, as rlW2Preview). */
var ART_W2 = true; // owner approved 2026-12-07 (all 22 Art Challenge words)
const ART_W2T = {
  mode: 'Challenge',
  look: 'Look closely!', now: 'Now paint it!',
  doMirror: 'Paint the other half like a mirror.', doMirror2: 'Paint the other corners like a mirror.',
  doCoord: 'Paint each square on the list.', doCoordM: 'Remember the list, then paint the squares.',
  doCount: 'Paint this many of each.', doFrac: 'Paint each part of the shape.',
  peek: 'Peek',
  failTitle: 'Not quite this time.', // owner decision 2026-12-10: the period (REC43 records it with it)
  wrong: 'Wrong color or shape', miss: 'Missed', extra: 'Not in the picture',
  bar: 'Get to the flag to pass.',
  countWhy: 'Count the squares again.',
  starPass: 'Passed', starAll: 'Every square right', starPeek: 'No peeking',
  sRight: 'right', sBest: 'best', sStars: 'stars',
};
function artW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]artwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && artW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) ART_W2 = true; } catch (e) {}
const achW = k => (ART_W2 ? ART_W2T[k] : '');

/* ---- help levels (0 No help ... 3 Most help): pk peeks, bar the pass line (share; count and frac need it exact), lab the steps of
   edge labels given back ---- */
const ACH_AS = [{ pk: 0, bar: .85, lab: 0 }, { pk: 1, bar: .85, lab: 0 }, { pk: 1, bar: .8, lab: 1 }, { pk: 2, bar: .75, lab: 2 }];
const ACH_MAX = .7; // in a scored picture no stamp covers more than this share, under every pass bar (so painting all one stamp never passes)
const ACH_PEEK = 1500; // a peek shows the help for this long (ms)
const achGvOf = g => { g = g == null ? 0 : +g; return g <= 0 ? 0 : g <= 2 ? 1 : g == 3 ? 2 : 3; };
const achAsBase = g => { g = g == null ? 0 : +g; return g <= 2 ? 3 : g == 3 ? 1 : 0; };

/* ---- the levels, 12 per grade band: k kind; w, h the board; n squares (the picture, the squares to paint, or the shape); ch blobs;
   nc stamps; tw twins (a colour again, another shape); ax 'h' a mirror top to bottom; m a look (ACH_VT); ct counts, fr fractions
   (the last part is the rest of the shape); lab edge labels (2 every other line, 3 the ends); xy (x, y) names. Levels without a
   look first (fixed difficulty); the looks after them are set harder still. ---- */
const ACH_LV = [
  [ // gv 0: Pre-K and K (3 wide, every square 96 px or more, pictures only, taps only; mirrors top to bottom, like a pond)
    { k: 'count', w: 3, h: 3, n: 6, ct: [2] }, { k: 'mirror', ax: 'h', w: 3, h: 4, n: 4, ch: 3, nc: 3 },
    { k: 'copy', w: 3, h: 3, n: 3, ch: 2, nc: 2, m: 1 }, { k: 'count', w: 3, h: 3, n: 8, ct: [3, 2], m: 1 },
    { k: 'mirror', ax: 'h', w: 3, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'copy', w: 3, h: 3, n: 4, ch: 3, nc: 3, m: 1 },
    { k: 'copy', w: 3, h: 4, n: 5, ch: 3, nc: 3, tw: 1, m: 1 }, { k: 'count', w: 3, h: 4, n: 11, ct: [4, 3, 2], m: 1 },
    { k: 'mirror', ax: 'h', w: 3, h: 4, n: 6, ch: 4, nc: 3, m: 1 }, { k: 'copy', w: 3, h: 4, n: 6, ch: 4, nc: 4, tw: 1, m: 1 },
    { k: 'copy', w: 3, h: 4, n: 7, ch: 4, nc: 4, tw: 1, m: 1 }, { k: 'copy', w: 3, h: 4, n: 7, ch: 5, nc: 4, tw: 2, m: 1 },
  ],
  [ // gv 1: 1st and 2nd
    { k: 'count', w: 4, h: 4, n: 8, ct: [3, 2] }, { k: 'mirror', w: 4, h: 4, n: 4, ch: 2, nc: 2 },
    { k: 'copy', w: 4, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'count', w: 4, h: 4, n: 12, ct: [5, 4], m: 1 },
    { k: 'mirror', w: 4, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'copy', w: 4, h: 4, n: 6, ch: 4, nc: 3, tw: 1, m: 1 },
    { k: 'copy', w: 4, h: 5, n: 7, ch: 4, nc: 4, tw: 2, m: 1 }, { k: 'mirror', w: 6, h: 4, n: 6, ch: 4, nc: 4, tw: 2, m: 1 },
    { k: 'count', w: 4, h: 4, n: 15, ct: [6, 4, 3], m: 1 }, { k: 'copy', w: 5, h: 5, n: 8, ch: 4, nc: 4, tw: 2, m: 1 },
    { k: 'mirror', w: 6, h: 4, n: 8, ch: 5, nc: 4, tw: 2, m: 1 }, { k: 'copy', w: 6, h: 5, n: 11, ch: 5, nc: 4, tw: 2, m: 1 },
  ],
  [ // gv 2: 3rd (squares only; B3 names, labels thinning out; fractions of a shape)
    { k: 'frac', w: 5, h: 5, n: 8, fr: [[1, 2]] }, { k: 'frac', w: 5, h: 5, n: 12, fr: [[1, 4], [1, 2]] },
    { k: 'coord', w: 5, h: 5, n: 6, ch: 3, nc: 3, lab: 3 }, { k: 'coord', w: 5, h: 5, n: 4, ch: 3, nc: 3, lab: 2, m: 1 },
    { k: 'mirror', w: 6, h: 6, n: 8, ch: 4, nc: 4, m: 1 }, { k: 'copy', w: 6, h: 5, n: 9, ch: 5, nc: 4, m: 1 },
    { k: 'coord', w: 5, h: 5, n: 5, ch: 3, nc: 3, lab: 3, m: 1 }, { k: 'mirror', w: 6, h: 6, n: 9, ch: 5, nc: 5, m: 1 },
    { k: 'copy', w: 6, h: 6, n: 11, ch: 6, nc: 5, m: 1 }, { k: 'coord', w: 6, h: 6, n: 6, ch: 3, nc: 3, lab: 3, m: 1 },
    { k: 'mirror', w: 6, h: 6, n: 12, ch: 6, nc: 5, m: 1 }, { k: 'copy', w: 6, h: 6, n: 12, ch: 7, nc: 6, m: 1 },
  ],
  [ // gv 3: 4th to 6th ((x, y) names from the bottom left, labels thinning out; fractions in two parts and three; both mirrors)
    { k: 'frac', w: 6, h: 6, n: 12, fr: [[2, 3]] }, { k: 'frac', w: 6, h: 6, n: 12, fr: [[1, 3], [1, 2]] },
    { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 2 }, { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 3 },
    { k: 'mirror2', w: 6, h: 6, n: 7, ch: 5, nc: 4, m: 1 }, { k: 'copy', w: 6, h: 6, n: 12, ch: 6, nc: 5, m: 1 },
    { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 2, m: 1 }, { k: 'mirror2', w: 6, h: 6, n: 8, ch: 7, nc: 5, m: 1 },
    { k: 'coord', w: 6, h: 6, n: 6, ch: 3, nc: 3, xy: 1, lab: 3, m: 1 }, { k: 'mirror2', w: 6, h: 6, n: 9, ch: 8, nc: 6, m: 1 },
    { k: 'copy', w: 6, h: 6, n: 14, ch: 7, nc: 6, m: 1 }, { k: 'copy', w: 6, h: 6, n: 15, ch: 8, nc: 6, m: 1 },
  ],
];
const ACH_N = 12;
/* the look (s): [grade band][help level][level], 0 without one. tools/art-bots.js --calib (young-child bot, 2000 seeds a level):
   near a line from about 95% to 55% for Pre-K to 2nd at Most help (3rd Little 88 to 48, 4th-6th none 85 to 42), each level at
   least 2 points under the one before where a look allows. */
const ACH_VT = [[[0,0,2.2,2.8,4.3,3.8,6.2,5.8,4.4,8.7,7.6,11.8],[0,0,2.5,3.1,4.3,3.8,6.2,5.8,4.4,8.7,7.9,12.5],[0,0,2.5,3.2,4.3,4.3,6.2,7.1,4.4,8.7,9.7,15],[0,0,2.8,3.5,4.8,4.3,7.6,9,5.2,9.9,9.9,15.2]],[[0,0,3.4,3,2.9,7.4,8.6,7.5,4.7,7.7,7.8,10.6],[0,0,3.4,3,2.9,7.4,8.6,7.5,4.7,7.7,8,10.6],[0,0,3.4,3.5,2.9,7.4,10,7.5,6.1,8.2,8.6,10.6],[0,0,4,3.9,3.3,8.4,10,8.5,7.1,8.2,8.8,12.7]],[[0,0,0,3,2.6,3.6,4.3,3.4,5,5.7,4.6,6.3],[0,0,0,4.6,4,5.4,6.4,5.2,7.5,8.8,7.1,8.9],[0,0,0,5.6,4.6,5.5,6.1,5.4,7,8.1,6.6,8.2],[0,0,0,4.7,3.7,5.1,6.1,4.9,7,8.5,6.1,7.9]],[[0,0,0,0,2.1,4.8,3.5,3.2,5,4.1,4.8,6.1],[0,0,0,0,2.8,6.3,5.6,4.3,7.2,5.2,6.3,7.7],[0,0,0,0,3,5.8,5.7,4.5,7,5.5,6.7,7.8],[0,0,0,0,2.9,5.2,5.4,4,7.1,5,6.3,7.6]]];
const ACH_COL = ['r', 'b', 'y', 'g', 'v', 'o']; // art roles (--a-r ...)
const ACH_CN = ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'];
const ACH_SH = ['sq', 'ci', 'tr', 'st'];
const ACH_SN = { sq: 'square', ci: 'circle', tr: 'triangle', st: 'star' };

// the rules of a level for a help level: the row, the look, peeks and the bar
function achLevel(gv, lv, as) {
  const R = ACH_LV[gv][lv], A = ACH_AS[as];
  // peeks: one on a level with a look at every help level (it costs a star); the help level's on count, frac, coord without one
  // (the squares numbered or named); none on a mirror without one. A list to remember gets labels back with help.
  return Object.assign({}, R, { gv, lv, as, view: R.m ? ACH_VT[gv][as][lv] : 0, pk: R.m ? 1 : /^mirror/.test(R.k) ? 0 : A.pk, bar: R.k == 'frac' || R.k == 'count' ? 1 : A.bar,
    lab: R.lab ? Math.max(1, R.lab - (R.m ? A.lab : 0)) : 0 });
}

// blobs of the given sizes grown on the allowed squares (4-neighbours); null when they do not fit
function achBlobs(w, h, ok, sizes, r) {
  const g = new Int8Array(w * h), nb = i => { const x = i % w, y = (i / w) | 0, o = []; if (x > 0) o.push(i - 1); if (x < w - 1) o.push(i + 1); if (y > 0) o.push(i - w); if (y < h - 1) o.push(i + w); return o; };
  for (let b = 0; b < sizes.length; b++) {
    const free = []; for (let i = 0; i < w * h; i++) if (ok(i) && !g[i]) free.push(i);
    const lone = free.filter(i => nb(i).every(j => !g[j]));
    const pool = lone.length ? lone : free;
    if (!pool.length) return null;
    const mine = [pool[Math.floor(r() * pool.length)]]; g[mine[0]] = b + 1;
    while (mine.length < sizes[b]) {
      const fr = []; for (const i of mine) for (const j of nb(i)) if (ok(j) && !g[j] && !fr.includes(j)) fr.push(j);
      if (!fr.length) return null;
      const j = fr[Math.floor(r() * fr.length)]; g[j] = b + 1; mine.push(j);
    }
  }
  return g;
}
// n split into k sizes (each at least 1, as even as the dice allow)
function achSizes(n, k, r) { const s = Array(k).fill(1); for (let i = k; i < n; i++) s[Math.floor(r() * k)]++; return s; }
const achGcd = (a, b) => (b ? achGcd(b, a % b) : a);

// a level's board for a seed: T the answer (stamps 1..), giv given squares, scope scored squares, pal [{c, s}], chips (coord [i, v]),
// parts (count, frac [{v, c, a, d}], the last the rest), reg (the shape)
function achGen(gv, lv, seed, as) {
  const L = achLevel(gv, lv, as == null ? 3 : as), { w, h } = L, N = w * h;
  const r = rng(((seed | 0) * 7919 + gv * 1009 + lv * 131 + 17) % 2147483646 + 1);
  const young = gv <= 1, tw = L.tw || 0, shape = L.k == 'frac' || L.k == 'count';
  for (let tries = 0; tries < 400; tries++) {
    // the stamps: distinct colours; the young get shapes, and twins share a colour with an earlier stamp
    const cols = ACH_COL.slice().sort(() => r() - .5), shs = ACH_SH.slice().sort(() => r() - .5), pal = [];
    const nc = shape ? (L.fr || L.ct).length + 1 : L.nc;
    for (let i = 0; i < nc - tw; i++) pal.push({ c: cols[i], s: young ? shs[i % shs.length] : 'sq' });
    for (let i = 0; i < tw; i++) { const b = pal[i]; pal.push({ c: b.c, s: ACH_SH.find(s => s != b.s && !pal.some(p => p.c == b.c && p.s == s)) }); }
    const T = new Int8Array(N), giv = new Int8Array(N);
    let scope = [], chips = null, parts = null, reg = null, axis = null;
    const colour = (g, ch) => { const out = new Int8Array(N), map = []; for (let b = 0; b < ch; b++) map.push(b < nc ? b + 1 : 1 + Math.floor(r() * nc)); map.sort(() => r() - .5); for (let i = 0; i < N; i++) if (g[i]) out[i] = map[g[i] - 1]; return out; };
    if (L.k == 'copy' || L.k == 'coord') {
      const g = achBlobs(w, h, () => true, achSizes(L.n, L.ch, r), r); if (!g) continue;
      T.set(colour(g, L.ch)); for (let i = 0; i < N; i++) scope.push(i);
      if (L.k == 'coord') { chips = []; for (let i = 0; i < N; i++) if (T[i]) chips.push([i, T[i]]); chips.sort((a, b) => a[1] - b[1] || a[0] - b[0]); }
    } else if (L.k == 'mirror' && L.ax == 'h') { // Pre-K and K: the top half given, the bottom half its mirror (like a pond)
      const hh = h / 2; axis = 'h';
      const g = achBlobs(w, h, i => i < hh * w, achSizes(L.n, L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { const x = i % w, y = (i / w) | 0; if (y < hh) { T[i] = c[i]; giv[i] = 1; } else { T[i] = c[(h - 1 - y) * w + x]; scope.push(i); } }
    } else if (L.k == 'mirror') {
      const hw = Math.floor(w / 2), odd = w % 2, inL = i => i % w < hw + odd; axis = 'v';
      const g = achBlobs(w, h, inL, achSizes(L.n + (odd ? Math.ceil(h / 3) : 0), L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { const x = i % w, y = (i / w) | 0; if (x < hw + odd) { T[i] = c[i]; giv[i] = 1; } else { T[i] = c[y * w + (w - 1 - x)]; scope.push(i); } }
      if (scope.filter(i => T[i]).length != L.n) continue;
    } else if (L.k == 'mirror2') {
      const hw = w / 2, hh = h / 2; axis = 'vh';
      const g = achBlobs(w, h, i => i % w < hw && i < hh * w, achSizes(L.n, L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { let x = i % w, y = (i / w) | 0; const q = x < hw && y < hh; if (x >= hw) x = w - 1 - x; if (y >= hh) y = h - 1 - y; T[i] = c[y * w + x]; if (q) giv[i] = 1; else scope.push(i); }
    } else { // count, frac: a shape of n squares in one piece; parts of it, the last the rest
      const g = achBlobs(w, h, () => true, [L.n], r); if (!g) continue;
      reg = []; for (let i = 0; i < N; i++) if (g[i]) reg.push(i);
      // a shape, not a line: at least 3 rows and 3 columns
      const xs = new Set(reg.map(i => i % w)), ys = new Set(reg.map(i => (i / w) | 0)); if (xs.size < 3 || ys.size < 3) continue;
      if (L.k == 'frac') {
        parts = L.fr.map(([a, d], j) => ({ v: j + 1, a, d, c: L.n * a / d }));
        // the rest as a fraction in its lowest terms
        let ra = 1, rd = 1; for (const p of parts) { ra = ra * p.d - p.a * rd; rd *= p.d; const q = achGcd(ra, rd); ra /= q; rd /= q; }
        parts.push({ v: parts.length + 1, a: ra, d: rd, c: L.n * ra / rd, rest: 1 });
      } else { parts = L.ct.map((c, j) => ({ v: j + 1, c })); parts.push({ v: parts.length + 1, c: L.n - L.ct.reduce((a, b) => a + b, 0), rest: 1 }); }
      if (parts.some(p => p.c % 1 || p.c < 1)) return null; // (a table error: the test catches it)
      let k = 0; for (const p of parts) for (let m = 0; m < p.c; m++) T[reg[k++]] = p.v;
      scope = reg.slice();
    }
    // nobody passes by painting every square one stamp
    if (!shape && pal.some((p, j) => scope.filter(i => T[i] == j + 1).length > scope.length * ACH_MAX)) continue;
    if (!shape && new Set(scope.map(i => T[i]).filter(Boolean)).size < Math.min(2, nc)) continue;
    return Object.assign(L, { seed, T, giv, scope, pal, chips, parts, reg, axis });
  }
  return null;
}

// a painting P scored: s the share right, pass, m {square: 'wrong' | 'miss' | 'extra'} and n their counts; cnt, e (count, frac)
function achScore(L, P) {
  if (L.parts) {
    const cnt = {}; for (const i of L.scope) if (P[i]) cnt[P[i]] = (cnt[P[i]] || 0) + 1;
    let e = 0; for (const p of L.parts) e += Math.abs((cnt[p.v] || 0) - p.c);
    return { s: Math.max(0, 1 - e / L.n), e, cnt, m: {}, n: {}, pass: e == 0 };
  }
  let u = 0, ok = 0; const m = {}, n = { wrong: 0, miss: 0, extra: 0 };
  for (const i of L.scope) { const t = L.T[i], p = P[i] || 0; if (!t && !p) continue; u++; if (t == p) ok++; else { const k = !p ? 'miss' : !t ? 'extra' : 'wrong'; m[i] = k; n[k]++; } }
  const s = u ? ok / u : 0;
  return { s, m, n, pass: s >= L.bar - 1e-9 };
}
// star bits of one play: 1 passed, 2 every square right, 4 passed without a peek
const achRate = (sc, peeks) => (sc.pass ? 1 | (sc.s >= 1 - 1e-9 ? 2 : 0) | (peeks ? 0 : 4) : 0);
const achBitsN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);

/* ---- the save: S.artc = {g: {gv: {s: [bits per level], b: [best % per level]}}, asu: Auto's step up, asf: {l, n} fails in a row} ---- */
function achS() {
  const r = S.artc && typeof S.artc == 'object' && !Array.isArray(S.artc) ? S.artc : (S.artc = {});
  if (!r.g || typeof r.g != 'object' || Array.isArray(r.g)) r.g = {};
  for (const gv of ['0', '1', '2', '3']) {
    const o = r.g[gv] && typeof r.g[gv] == 'object' ? r.g[gv] : {};
    const arr = (a, hi) => Array.from({ length: ACH_N }, (_, i) => { const v = Array.isArray(a) ? +a[i] : 0; return v >= 0 && v <= hi ? Math.round(v) : 0; });
    r.g[gv] = { s: arr(o.s, 7), b: arr(o.b, 100) };
  }
  const u = +r.asu; if (u >= 1 && u <= 3) r.asu = Math.round(u); else delete r.asu;
  if (!(r.asf && typeof r.asf == 'object' && r.asf.n >= 1 && r.asf.n <= 9 && typeof r.asf.l == 'string')) delete r.asf;
  return r;
}
const achAsLevel = (r = achS()) => Math.max(0, Math.min(3, achAsBase(S.grade) + (r.asu || 0)));
// Auto after a level: two fails in a row on a level step the help up; a three-star play steps it back down (never under the grade's)
function achAsNote(r, key, bits) {
  let u = r.asu || 0;
  if (!(bits & 1)) { const n = r.asf && r.asf.l == key ? r.asf.n + 1 : 1; if (n >= 2) { u++; delete r.asf; } else r.asf = { l: key, n }; }
  else { delete r.asf; if (achBitsN(bits) == 3) u--; }
  u = Math.max(0, Math.min(3 - achAsBase(S.grade), u));
  if (u) r.asu = u; else delete r.asu;
}
const achRec = gv => achS().g[gv];
const achOpen = (gv, lv) => lv == 0 || !!(achRec(gv).s[lv - 1] & 1);
const achStars = gv => achRec(gv).s.reduce((a, b) => a + achBitsN(b), 0);

/* ---- pictures (roles only, no words) ---- */
const achStar = (cx, cy, R, r) => { let d = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r : R; d += (k ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(2) + ' ' + (cy + Math.sin(a) * q).toFixed(2); } return d + 'Z'; };
// one stamp in a 10 x 10 box at (x, y)
function achStampSvg(p, x = 0, y = 0, o = {}) {
  if (!p) return '';
  const f = `fill="var(--a-${p.c})" stroke="var(--a-${p.c}2)" stroke-width=".55"` + (o.op ? ` opacity="${o.op}"` : '');
  const t = (x || y) ? ` transform="translate(${x} ${y})"` : '';
  const body = p.s == 'ci' ? `<circle cx="5" cy="5" r="3.9" ${f}/>` : p.s == 'tr' ? `<path d="M5 .9L9.3 8.7H.7Z" ${f}/>` :
    p.s == 'st' ? `<path d="${achStar(5, 5.4, 4.6, 2)}" ${f}/>` : `<rect x=".7" y=".7" width="8.6" height="8.6" rx="1.4" ${f}/>`;
  return `<g${t}>${body}<ellipse cx="3.6" cy="3.3" rx="1.3" ry=".8" fill="var(--a-w)" opacity=".45"/></g>`;
}
const achStampSvgBox = p => `<svg class="art ach-hs" viewBox="0 0 10 10" aria-hidden="true" focusable="false">${achStampSvg(p)}</svg>`;
// a board as one picture: P the stamps to draw, marks {i: kind}, giv drawn faded, reg outlined (count, frac)
function achBoardSvg(L, P, o = {}) {
  const { w, h } = L; let s = `<rect x="0" y="0" width="${w * 10}" height="${h * 10}" rx="1.5" fill="var(--a-m1)"/>`;
  for (let i = 0; i < w * h; i++) { const x = (i % w) * 10, y = ((i / w) | 0) * 10, inR = !L.reg || L.reg.includes(i);
    s += `<rect x="${x + .3}" y="${y + .3}" width="9.4" height="9.4" rx="1" fill="var(--a-${inR ? 'w' : 'e1'})" stroke="var(--a-e)" stroke-width=".3"/>`;
    if (P[i]) s += achStampSvg(L.pal[P[i] - 1], x, y, { op: o.giv && L.giv[i] ? .8 : 0 }); }
  if (L.axis) s += (L.axis.includes('v') ? `<path d="M${w * 5} -1V${h * 10 + 1}" stroke="var(--a-k)" stroke-width=".7" stroke-dasharray="2 1.4"/>` : '') +
    (L.axis.includes('h') ? `<path d="M-1 ${h * 5}H${w * 10 + 1}" stroke="var(--a-k)" stroke-width=".7" stroke-dasharray="2 1.4"/>` : '');
  if (L.reg) s += achRegPath(L);
  for (const i in (o.marks || {})) s += achMark(o.marks[i], (i % w) * 10, ((i / w) | 0) * 10, L.pal[L.T[i] - 1]);
  return `<svg class="art ach-bsv" viewBox="-1.5 -1.5 ${w * 10 + 3} ${h * 10 + 3}" aria-hidden="true" focusable="false">${s}</svg>`;
}
// the outline of a shape: the edges between a square in it and one outside
function achRegPath(L) {
  const { w, h } = L, inR = (x, y) => x >= 0 && y >= 0 && x < w && y < h && L.reg.includes(y * w + x); let d = '';
  for (const i of L.reg) { const x = i % w, y = (i / w) | 0, X = x * 10, Y = y * 10;
    if (!inR(x, y - 1)) d += `M${X} ${Y}h10`; if (!inR(x, y + 1)) d += `M${X} ${Y + 10}h10`; if (!inR(x - 1, y)) d += `M${X} ${Y}v10`; if (!inR(x + 1, y)) d += `M${X + 10} ${Y}v10`; }
  return `<path d="${d}" stroke="var(--a-k)" stroke-width="1.1" stroke-linecap="round" fill="none"/>`;
}
// the marks of a fail: wrong (a ring and a slash), miss (the missing stamp's ghost and a dashed ring), extra (a cross)
function achMark(k, x, y, p) {
  const t = `transform="translate(${x} ${y})"`;
  if (k == 'miss') return `<g ${t}>${achStampSvg(p, 0, 0, { op: .35 })}<rect x="1" y="1" width="8" height="8" rx="2" fill="none" stroke="var(--a-k)" stroke-width=".9" stroke-dasharray="1.6 1.1"/></g>`;
  if (k == 'extra') return `<g ${t}><path d="M2.2 2.2L7.8 7.8M7.8 2.2L2.2 7.8" stroke="var(--a-w)" stroke-width="2.6" stroke-linecap="round"/><path d="M2.2 2.2L7.8 7.8M7.8 2.2L2.2 7.8" stroke="var(--a-k)" stroke-width="1.3" stroke-linecap="round"/></g>`;
  return `<g ${t}><circle cx="5" cy="5" r="4.2" fill="none" stroke="var(--a-w)" stroke-width="2.2"/><circle cx="5" cy="5" r="4.2" fill="none" stroke="var(--a-k)" stroke-width="1"/><path d="M2 8L8 2" stroke="var(--a-k)" stroke-width="1"/></g>`;
}
const achMarkIco = k => `<svg class="art ach-mki" viewBox="-.5 -.5 11 11" aria-hidden="true" focusable="false"><rect x=".3" y=".3" width="9.4" height="9.4" rx="1" fill="var(--a-w)" stroke="var(--a-e)" stroke-width=".3"/>${k == 'wrong' ? achStampSvg({ c: 'e', s: 'sq' }) : ''}${achMark(k, 0, 0, { c: 'e', s: 'sq' })}</svg>`;
// a level's kind as a picture (the path's tiles, the task bar, the mode button)
function achKindPic(k, cls = 'ach-kp') {
  const a = `<svg class="art ${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">`, R = (x, y, c) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="var(--a-${c})" stroke="var(--a-${c}2)" stroke-width="1"/>`;
  if (k == 'copy') return a + '<path d="M3 20Q20 4 37 20Q20 36 3 20Z" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/><circle cx="20" cy="20" r="7" fill="var(--a-b)"/><circle cx="20" cy="20" r="3.2" fill="var(--a-k)"/><circle cx="17.6" cy="17.4" r="1.8" fill="var(--a-w)"/></svg>';
  if (k == 'mirror' || k == 'mirror2') return a + R(6, 8, 'r') + R(6, 21, 'y') + R(25, 8, 'r') + R(25, 21, 'y') + '<path d="M20 2V38" stroke="var(--a-k)" stroke-width="2" stroke-dasharray="4 3"/>' + (k == 'mirror2' ? '<path d="M2 20H38" stroke="var(--a-k)" stroke-width="2" stroke-dasharray="4 3"/>' : '') + '</svg>';
  if (k == 'coord') return a + '<path d="M6 4V34H36" fill="none" stroke="var(--a-k)" stroke-width="2.4" stroke-linecap="round"/><path d="M6 20H24V34M6 12H32" fill="none" stroke="var(--a-e)" stroke-width="1.4" stroke-dasharray="2 2"/>' + R(19.5, 15.5, 'g') + '</svg>';
  if (k == 'count') return a + R(4, 6, 'o') + R(15.5, 6, 'o') + R(27, 6, 'o') + R(4, 25, 'b') + R(15.5, 25, 'b') + '</svg>';
  if (k == 'play') return a + '<rect x="3" y="3" width="34" height="34" rx="5" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/>' + R(7, 7, 'r') + R(19, 7, 'b') + R(7, 19, 'y') + '<path d="M22 22h12v12H22Z" fill="none" stroke="var(--a-k)" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M26 28.5l2.3 2.3L33 25" fill="none" stroke="var(--a-g2)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return a + '<circle cx="20" cy="20" r="15" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/><path d="M20 20V5A15 15 0 1 1 5 20Z" fill="var(--a-v)" stroke="var(--a-k)" stroke-width="2" stroke-linejoin="round"/></svg>';
}
// a pie of a/d (the frac task and its why)
const achPie = (a, d, c, cls = 'ach-pie') => { let s = `<svg class="art ${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="17" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="1.6"/>`;
  for (let k = 0; k < d; k++) { const a0 = -Math.PI / 2 + k * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d, P = t => `${(20 + Math.cos(t) * 17).toFixed(2)} ${(20 + Math.sin(t) * 17).toFixed(2)}`;
    s += `<path d="M20 20L${P(a0)}A17 17 0 0 1 ${P(a1)}Z" fill="${k < a ? `var(--a-${c})` : 'none'}" stroke="var(--a-k)" stroke-width="1.2" stroke-linejoin="round"/>`; }
  return s + '</svg>'; };
// a square's name: B3 (3rd: rows from the top) or (x, y) (4th to 6th: from the bottom left); the board's edges show the same
const achName = (L, i) => { const x = i % L.w, y = (i / L.w) | 0; return L.xy ? `(${x + 1}, ${L.h - y})` : String.fromCharCode(65 + x) + (y + 1); };
// an edge label shown (lab 2: every other line, the first and last always; lab 3: the first and last only)
const achLabOn = (L, j, n) => !(L.lab > 1) || j == 0 || j == n - 1 || (L.lab == 2 && j % 2 == 0);
const achStampName = p => (ACH_CN[ACH_COL.indexOf(p.c)] || 'Paint') + (p.s != 'sq' || p.tw ? ' ' + ACH_SN[p.s] : '');

/* ---- the screens ---- */
const ACH = { st: null, tm: [] };
ACH.gv = () => achGvOf(S.grade);
ACH.clear = () => { for (const t of ACH.tm) clearTimeout(t); ACH.tm = []; };
ACH.later = (f, ms) => ACH.tm.push(setTimeout(f, ms));
ACH.say = k => { const t = achW(k); if (t && S.voice && typeof say == 'function') say(t); };
const achTaskK = L => (L.k == 'mirror2' ? 'doMirror2' : L.k == 'mirror' ? 'doMirror' : L.k == 'coord' ? (L.view > 0 ? 'doCoordM' : 'doCoord') : L.k == 'count' ? 'doCount' : L.k == 'frac' ? 'doFrac' : 'now');
// the Challenge mode's page in the Art menu (AART.menuHTML 'play'): how it goes in pictures, then the path of 12 levels
ACH.pathHTML = () => {
  const gv = ACH.gv(), rec = achRec(gv), n = achStars(gv);
  const tile = lv => { const R = ACH_LV[gv][lv], ok = achOpen(gv, lv), b = rec.s[lv], k = achBitsN(b), nx = ok && !b;
    return `<button class="btn ach-lv${ok ? '' : ' lock'}${nx ? ' nx' : ''}" data-lv="${lv}" aria-label="Level ${lv + 1}${ok ? ', ' + k + ' of 3 stars' : ', locked'}">` +
      `<span class="ach-ln">${lv + 1}</span>${ok ? achKindPic(R.k) : ico('lock', 30)}` +
      (ok ? `<span class="ach-ls">${UI.stars(k, 3, 18)}</span>` + (rec.b[lv] ? `<span class="ach-lb">${rec.b[lv]}%</span>` : '') : '') + '</button>'; };
  const how = `<div class="ach-how" aria-hidden="true">${achKindPic('copy')}${ico('arrow-right', 22)}<span class="ach-hc">${achStampSvgBox({ c: 'r', s: gv <= 1 ? 'ci' : 'sq' })}${achStampSvgBox({ c: 'b', s: 'sq' })}</span>${ico('arrow-right', 22)}${ico('check-circle', 30)}${ico('arrow-right', 22)}${ico('star', 30, 'ic-star')}</div>`;
  return `<section class="aa-sec ach-menu g${gv}" id="aa-play"><div class="ach-top">${how}<span class="ach-tot" role="img" aria-label="${n} of ${ACH_N * 3} stars">${ico('star', 26, 'ic-star')}<b>${n}</b><span>/${ACH_N * 3}</span></span></div>` +
    `<div class="ach-path">${Array.from({ length: ACH_N }, (_, i) => tile(i)).join('')}</div></section>`;
};
// after colorMenu draws the Challenge page (70-art.js): the level buttons
ACH.wire = () => {
  const gv = ACH.gv();
  for (const b of $$('.ach-lv')) b.onclick = () => { const lv = +b.dataset.lv; if (!achOpen(gv, lv)) { SFX.wrong(); anim(b, 'sad'); return; } if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; } SFX.whoosh(); ACH.start(lv); };
  const nx = $('.ach-lv.nx'); if (nx && nx.scrollIntoView && nx.dataset.lv > 5) nx.scrollIntoView({ block: 'center' });
};
ACH.menu = () => { ACH.clear(); gtStop(); ACH.st = null; colorMenu('play'); };
// a level: o.seed (tests and screenshots), o.as (a help level, else Auto's)
ACH.start = (lv, o = {}) => {
  ACH.clear(); document.querySelectorAll('.gh-ovl').forEach(e => e.remove());
  const gv = ACH.gv(), as = o.as == null ? achAsLevel() : o.as, seed = o.seed == null ? Math.floor(Math.random() * 1e6) + 1 : o.seed;
  const L = achGen(gv, lv, seed, as); if (!L) { ACH.menu(); return; }
  const st = ACH.st = { L, P: new Int8Array(L.w * L.h), cur: 1, peeks: 0, phase: L.view > 0 ? 'show' : 'paint', t0: Date.now() };
  if (!(L.view > 0)) for (let i = 0; i < st.P.length; i++) if (L.giv[i]) st.P[i] = L.T[i];
  const task = achW(L.view > 0 ? 'look' : achTaskK(L)), young = gv == 0;
  let side = '';
  if (L.k == 'coord') side = `<div class="ach-chips${L.view > 0 ? ' mem' : ''}">${L.chips.map(([i, v]) => `<button class="btn ach-chip" data-v="${v}" aria-label="${esc(achStampName(L.pal[v - 1]))} ${achName(L, i)}">${achStampSvgBox(L.pal[v - 1])}<b>${achName(L, i)}</b></button>`).join('')}</div>`;
  if (L.k == 'frac') side = `<div class="ach-fr">${L.parts.map(p => `<span class="ach-frc" role="img" aria-label="${p.a} / ${p.d}">${achStampSvgBox(L.pal[p.v - 1])}<span class="ach-frn" aria-hidden="true"><b>${p.a}</b><b>${p.d}</b></span>${achPie(p.a, p.d, L.pal[p.v - 1].c)}</span>`).join('')}</div>`;
  if (L.k == 'count') side = `<div class="ach-fr ach-ct">${L.parts.map(p => `<span class="ach-frc" role="img" aria-label="${p.c} ${esc(achStampName(L.pal[p.v - 1]))}"><span class="ach-dots">${achStampSvgBox(L.pal[p.v - 1]).repeat(p.c)}</span>${young ? '' : `<b class="ach-cn" aria-hidden="true">${p.c}</b>`}</span>`).join('')}</div>`;
  const cells = Array.from({ length: L.w * L.h }, (_, i) => { const out = L.reg && !L.reg.includes(i), off = L.giv[i] || out;
    return `<button class="ach-c${L.giv[i] ? ' giv' : ''}${out ? ' out' : ''}" data-i="${i}" aria-label="${achName(L, i)}"${off ? ' disabled' : ''}></button>`; }).join('');
  const axes = L.k == 'coord' ? `<div class="ach-ax ach-axx" aria-hidden="true">${Array.from({ length: L.w }, (_, x) => `<i>${achLabOn(L, x, L.w) ? (L.xy ? x + 1 : String.fromCharCode(65 + x)) : ''}</i>`).join('')}</div>` +
    `<div class="ach-ax ach-axy" aria-hidden="true">${Array.from({ length: L.h }, (_, y) => `<i>${achLabOn(L, L.xy ? L.h - 1 - y : y, L.h) ? (L.xy ? L.h - y : y + 1) : ''}</i>`).join('')}</div>` : '';
  const pal = L.pal.map((p, j) => `<button class="btn ach-st${j == 0 ? ' on' : ''}" data-s="${j + 1}" aria-pressed="${j == 0}" aria-label="${esc(achStampName(p))}">${achStampSvgBox(p)}</button>`).join('');
  const pk = L.pk ? `<button class="btn ach-pk" id="achpk" aria-label="${esc(achW('peek') || 'Hint')}">${ico('eye', 30)}<span class="ach-pkn" aria-hidden="true">${'<i></i>'.repeat(L.pk)}</span></button>` : '';
  view(`${GH.top('art', { play: true, sub: (achW('mode') || 'Level') + ' ' + (lv + 1) })}
    <div class="ach-wrap g${gv} k-${L.k}${L.xy ? ' xy' : ''}${L.view > 0 ? ' mem' : ''}" style="--w:${L.w};--h:${L.h}">
      <div class="ach-task">${achKindPic(L.k)}${task && gv ? `<p class="ach-tt" id="achtt">${esc(task)}</p>` : ''}${L.view > 0 ? `<span class="ach-ring" aria-hidden="true"><span class="ach-rf" style="--d:${L.view.toFixed(2)}s"></span></span>` : ''}${side}</div>
      <div class="ach-bw"><div class="ach-board${L.view > 0 ? ' show' : ''}" id="achb" role="group" aria-label="${esc(achW(achTaskK(L)) || 'Challenge')}">${cells}</div>${axes}</div>
      <div class="ach-side"><div class="ach-pal" role="group" aria-label="Colors">${pal}</div><div class="ach-acts">${pk}<button class="btn primary ach-done" id="achdone" aria-label="Done">${ico('check', 36)}<span>Done</span></button></div></div>
    </div>`);
  ACH.draw();
  ACH.size();
  for (const c of $$('.ach-c')) c.onclick = () => ACH.tap(+c.dataset.i);
  for (const b of $$('.ach-st')) b.onclick = () => ACH.pick(+b.dataset.s);
  for (const b of $$('.ach-chip')) b.onclick = () => ACH.pick(+b.dataset.v);
  if ($('#achpk')) $('#achpk').onclick = () => ACH.peek();
  $('#achdone').onclick = () => ACH.check();
  GH.wire({ quit: () => { ACH.clear(); gtStop(); ACH.st = null; } });
  gtStart('#gtm', () => { ACH.clear(); timeUpOverlay(); });
  if (!ACH.rs) { ACH.rs = 1; addEventListener('resize', () => { if (ACH.st && $('#achb')) ACH.size(); }); }
  if (L.view > 0) { ACH.lock(true); ACH.say('look'); ACH.later(() => ACH.hide(), L.view * 1000); }
  else ACH.say(achTaskK(L));
};
// the board's squares as big as the screen allows (Pre-K and K: 96 px or more)
ACH.size = () => {
  const st = ACH.st, b = $('#achb'), wr = $('.ach-wrap'); if (!st || !b || !wr) return;
  const L = st.L, land = innerWidth > innerHeight, r = wr.getBoundingClientRect(), side = $('.ach-side'), task = $('.ach-task');
  const ax = L.k == 'coord' ? 32 : 0, gap = 3;
  let aw, ah;
  if (land) { aw = r.width - Math.max(side.offsetWidth, task.offsetWidth) - 56 - ax; ah = innerHeight - r.top - 28 - ax; }
  else { aw = r.width - 24 - ax; ah = innerHeight - r.top - task.offsetHeight - side.offsetHeight - 48 - ax; }
  const c = Math.max(L.gv == 0 ? 96 : 44, Math.min(130, Math.floor(Math.min((aw - 12) / L.w - gap, (ah - 12) / L.h - gap))));
  wr.style.setProperty('--cs', c + 'px');
};
// the squares: the picture while it shows or in a peek, else the child's painting; numbers or names in a peek (count, frac, coord)
ACH.draw = () => {
  const st = ACH.st; if (!st) return; const L = st.L, show = st.phase == 'show', pic = st.peekOn && !L.parts && !(L.k == 'coord');
  const num = st.peekOn && L.parts && !(L.view > 0), nm = st.peekOn && L.k == 'coord' && !(L.view > 0);
  for (const c of $$('.ach-c')) { const i = +c.dataset.i, v = pic || (show && (L.k == 'copy' || L.giv[i])) ? L.T[i] : st.P[i];
    const lab = num && L.reg.includes(i) ? String(L.reg.indexOf(i) + 1) : nm ? achName(L, i) : '';
    const k = (v ? v + (show || pic ? 't' : '') : '') + (lab ? '#' + lab : ''); if (c.dataset.k === k) continue; c.dataset.k = k;
    c.innerHTML = (v ? `<svg class="art" viewBox="0 0 10 10" aria-hidden="true" focusable="false">${achStampSvg(L.pal[v - 1])}</svg>` : '') + (lab ? `<span class="ach-cl" aria-hidden="true">${lab}</span>` : ''); }
};
ACH.lock = on => { for (const b of $$('.ach-st, .ach-chip, #achdone, #achpk')) b.disabled = !!on; const bd = $('#achb'); if (bd) bd.classList.toggle('locked', !!on); };
ACH.hide = () => {
  const st = ACH.st; if (!st || st.phase != 'show') return;
  st.phase = 'paint'; const L = st.L, b = $('#achb'); if (b) b.classList.remove('show');
  const wr = $('.ach-wrap'); if (wr) wr.classList.add('hid');
  ACH.draw(); ACH.lock(false); SFX.whoosh();
  const k = L.k == 'copy' ? 'now' : achTaskK(L), t = $('#achtt'); if (t && achW(k)) t.textContent = achW(k); ACH.say(k);
};
ACH.pick = v => {
  const st = ACH.st; if (!st || st.phase != 'paint') return; st.cur = v;
  for (const b of $$('.ach-st')) { const on = +b.dataset.s == v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
  SFX.pop(2);
};
// a tap: the chosen stamp, or blank again when it is already there
ACH.tap = i => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn || st.L.giv[i] || (st.L.reg && !st.L.reg.includes(i))) return;
  st.P[i] = st.P[i] == st.cur ? 0 : st.cur; ACH.draw();
  const c = $(`.ach-c[data-i="${i}"]`); if (c) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  if (typeof tone == 'function') tone(st.P[i] ? 420 + st.cur * 60 : 300, .07, 0, 'sine', .1);
};
// a peek (it costs the no-peek star): the picture, list or counts again for a moment, or the squares named or numbered
ACH.peek = () => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn || st.peeks >= st.L.pk) return;
  st.peeks++; st.peekOn = 1; ACH.draw(); const b = $('#achb'), wr = $('.ach-wrap'); if (b) b.classList.add('show'); if (wr) wr.classList.add('peek'); SFX.whoosh();
  const dots = $$('.ach-pkn i'); if (dots[st.L.pk - st.peeks]) dots[st.L.pk - st.peeks].classList.add('used');
  ACH.lock(true);
  ACH.later(() => { st.peekOn = 0; if (b) b.classList.remove('show'); if (wr) wr.classList.remove('peek'); ACH.draw(); ACH.lock(false); if (st.peeks >= st.L.pk && $('#achpk')) $('#achpk').disabled = true; }, ACH_PEEK);
};
// Done: score, keep the best, Auto's help, then the card
ACH.check = () => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn) return;
  st.phase = 'end'; ACH.clear(); gtStop();
  const L = st.L, sc = achScore(L, st.P), bits = achRate(sc, st.peeks), r = achS(), rec = r.g[L.gv], pct = Math.round(sc.s * 100);
  const first = !(rec.s[L.lv] & 1) && !!(bits & 1), newBest = pct > rec.b[L.lv];
  rec.s[L.lv] |= bits; if (typeof xgRun == 'function') xgRun('art', bits); // HERO-XGAME: daily challenges
  rec.b[L.lv] = Math.max(rec.b[L.lv], pct);
  achAsNote(r, L.gv + ':' + L.lv, bits);
  save();
  st.sc = sc; st.bits = bits; for (let i = 0; i < st.P.length; i++) if (L.giv[i]) st.P[i] = L.T[i];
  if (sc.pass) { SFX.chime(); ACH.winCard(st, first, newBest, pct); } else { SFX.wrong(); ACH.failCard(st, pct); }
};
// the end card's buttons
ACH.endWire = (o, again, next) => {
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#achagain')) o.querySelector('#achagain').onclick = () => go(() => (ptLeft() > 0 ? ACH.start(again) : ACH.menu()));
  if (o.querySelector('#achnext')) o.querySelector('#achnext').onclick = () => go(() => (ptLeft() > 0 ? ACH.start(next) : ACH.menu()));
  if (o.querySelector('#achmenu')) o.querySelector('#achmenu').onclick = () => go(() => ACH.menu());
};
// the meter: the score, the pass line with its flag
const achMeter = (L, s) => `<div class="ach-meter" role="img" aria-label="${Math.round(s * 100)}%"><span class="ach-mt"><i style="transform:scaleX(${Math.max(0, Math.min(1, s)).toFixed(3)})"></i><b style="left:${(L.bar * 100).toFixed(1)}%">${ico('target', 18)}</b></span><span class="ach-mp">${Math.round(s * 100)}%</span></div>`;
// the why of a fail, in pictures (and the legend's words with ART_W2, from 1st grade)
function achWhy(st) {
  const L = st.L, sc = st.sc, W = ART_W2 && L.gv > 0;
  if (L.parts) {
    const row = p => { const n = sc.cnt[p.v] || 0; return `<span class="ach-fw" role="img" aria-label="${n} / ${p.c}">${achStampSvgBox(L.pal[p.v - 1])}<b class="${n == p.c ? 'ok' : 'no'}">${n}</b><span aria-hidden="true">/</span><b>${p.c}</b>${ico(n == p.c ? 'check' : n < p.c ? 'arrow-up' : 'arrow-down', 22)}</span>`; };
    return `<div class="ach-why ach-wp">${L.parts.map(row).join('')}</div>`;
  }
  const leg = ['wrong', 'miss', 'extra'].filter(k => sc.n[k]).map(k => `<span class="ach-lg" role="img" aria-label="${esc(achW(k) || k)} ${sc.n[k]}">${achMarkIco(k)}<b>${sc.n[k]}</b>${W ? `<span class="ach-lgt">${esc(achW(k))}</span>` : ''}</span>`).join('');
  return `<div class="ach-why"><span class="ach-tgt">${ico('eye', 22)}${achBoardSvg(L, L.T)}</span><span class="ach-legs">${leg}</span></div>${achMeter(L, sc.s)}`;
}
ACH.failCard = (st, pct) => {
  const L = st.L, lines = [], W = ART_W2 && L.gv > 0;
  if (W) lines.push(L.parts ? ['eye', esc(achW('countWhy'))] : ['target', esc(achW('bar'))]);
  lines.push(['star', 'Your stars are saved.']);
  const time = ptLeft() > 0;
  const o = GH.end('art', { win: false, made: true, title: ART_W2 ? achW('failTitle') : 'Oops! Try again!', pic: `<div class="ach-mine">${achBoardSvg(L, st.P, { marks: L.parts ? {} : st.sc.m, giv: 1 })}</div>`, extra: achWhy(st), lines,
    btns: NAV.end3({ again: time ? 'achagain' : '', home: 'achmenu' }) });
  o.querySelector('.gh-end').classList.add('ach-end', 'ach-fail');
  ACH.endWire(o, L.lv);
  if (S.voice && typeof say == 'function') say(ART_W2 ? achW('failTitle') : 'So close! Try again!');
};
ACH.winCard = (st, first, newBest, pct) => {
  const L = st.L, b = st.bits, rec = achRec(L.gv), next = L.lv + 1 < ACH_N ? L.lv + 1 : null;
  const sr = [[1, 'check', 'starPass'], [2, 'target', 'starAll'], [4, 'eye', 'starPeek']].map(([k, ic, w]) => `<span class="ach-sr${b & k ? ' on' : ''}">${ico(ic, 22)}${achW(w) ? `<span>${esc(achW(w))}</span>` : ''}</span>`).join('');
  const o = GH.end('art', { win: true, made: true, title: first ? 'Level ' + (L.lv + 1) + '!' : 'Well done!', stars: achBitsN(b), tag: newBest && !first ? 'New record!' : '',
    pic: `<div class="ach-mine">${achBoardSvg(L, st.P, { giv: 1 })}</div>`, stats: [[pct + '%', achW('sRight'), 'target'], [rec.b[L.lv] + '%', achW('sBest'), 'trophy'], [achStars(L.gv) + ' / ' + ACH_N * 3, achW('sStars'), 'star']],
    extra: `<div class="ach-srow"${ART_W2 ? '' : ' aria-hidden="true"'}>${sr}</div>`, lines: [],
    btns: NAV.end3({ again: 'achagain', next: next != null && ptLeft() > 0 ? 'achnext' : '', home: 'achmenu' }) });
  o.querySelector('.gh-end').classList.add('ach-end');
  ACH.endWire(o, L.lv, next);
  if (S.voice && typeof say == 'function') say('Beautiful!');
};
/* REC43, BUILT by node tools/en-audio.js --teach-start (never edit): the recorded lines of Art Challenge (ART_W2T, 73c-art-play.js), in the part artart, added to EN_TEACH0. 9 lines. */
(function(L){try{Object.assign(EN_TEACH0.lines,L)}catch(e){}})({
"Look closely!":"0efa0e481f37",
"Not quite this time.":"afa863c6ac44",
"Now paint it!":"81f8d54b8195",
"Paint each part of the shape.":"70cf653be6a9",
"Paint each square on the list.":"660f09d11958",
"Paint the other corners like a mirror.":"fbb03d40ea42",
"Paint the other half like a mirror.":"d80c08befd28",
"Paint this many of each.":"8fe44cb06639",
"Remember the list, then paint the squares.":"3cbc475b2b7a"});

var ARTART_VER='v228'; // last line: the whole file ran (checked by dataReady() before the app starts)
