/* Whistlestop snackart v232. BUILT by tools/build.py from 49c-snack-art.css, 65c-snack-art.js, 65d-snack-places.js, 65e-snack-scene.js, 65f-snack-play.js: never edit by hand.
   index.html v232 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v232.js. */
(function(){var s=document.createElement('style');s.id='css-snackart';s.textContent="/* Snack Stand's art (HERO-SNACK; src/js/65c-snack-art.js, 65d-snack-places.js, 65e-snack-scene.js). Ships in snackart.<VER>.js, after\n   games2 (49-game-snack.css): these rules add to that file's when the art is in (.sn-art on the day, .sn-m2 on the menu).\n   Tokens only; motion is transform/opacity (the flying food is a Web Animation made by SNART.drop, none in calm mode). */\n\n/* ---- the menu: the place as a picture with the child's stand, one big button, picture cards ---- */\n.sn-m2 .sn-hero{position:relative;display:block;padding:0;min-height:clamp(230px,46vh,340px);overflow:hidden;\n  box-shadow:inset 0 0 0 2px var(--wash),0 5px 0 var(--ledge-soft);background:linear-gradient(var(--gh-a),var(--gh-b))}\n.sn-hbg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;object-fit:cover;object-position:50% 100%}\n.sn-m2 .sn-hpic{position:absolute;left:3%;bottom:4%;width:min(46%,440px);max-width:none;margin:0}\n.sn-hcu{position:absolute;left:calc(3% + min(46%,440px) - 3%);bottom:4%;height:min(64%,210px);width:auto;display:block}\n.sn-m2 .sn-hinfo{position:absolute;right:var(--s-4);top:50%;width:min(36%,350px);transform:translateY(-50%);gap:var(--s-2)}\n.sn-hls{display:flex;flex-wrap:wrap;gap:var(--s-2)}\n.sn-m2 .sn-hl{padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);background:var(--surface);font-size:var(--fs-2);box-shadow:0 3px 0 var(--ledge-soft)}\n.sn-m2 #snopen{min-height:84px;font-size:var(--fs-5)}\n.sn-m2 .sn-goalline{margin-top:var(--s-3)}\n.sn-m2 .sn-h{margin-top:var(--s-4);margin-bottom:var(--s-2);font-size:var(--fs-3)}\n@media (max-width:620px){\n  .sn-m2 .sn-hero{display:flex;flex-direction:column;min-height:0;padding-top:200px}\n  .sn-hbg{height:200px}\n  .sn-m2 .sn-hpic{left:2%;top:64px;bottom:auto;width:66%}\n  .sn-hcu{left:auto;right:2%;top:70px;bottom:auto;height:126px}\n  .sn-m2 .sn-hinfo{position:static;width:auto;transform:none;padding:var(--s-3);background:var(--surface)}\n  .sn-m2 #snopen{min-height:72px;font-size:var(--fs-4)}\n}\n.sn-cvp{display:block}\n.sn-ppic .sn-cvp{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}\n.sn-m2 .sn-ppic{aspect-ratio:8/5}\n.sn-place.lock .sn-ppic .sn-cvp{opacity:.4}\n.sn-m2 .sn-pname{font-size:var(--fs-2)}\n.sn-m2 .sn-kind{flex-direction:column;align-items:center;text-align:center;gap:var(--s-1)}\n.sn-m2 .sn-kpic{width:60px;height:60px}\n.sn-m2 .sn-ktxt{align-items:center}\n.sn-m2 .sn-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:var(--s-3);align-items:stretch;margin-top:var(--s-4)}\n.sn-m2 .sn-mode{flex-direction:column;align-items:stretch;gap:var(--s-2);margin:0;padding:var(--s-3);border-radius:var(--r-card);background:var(--surface);\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}\n.sn-m2 .sn-mode .sn-h{margin:0}\n.sn-mpics{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-2)}\n.sn-mpic{display:flex;justify-content:center;align-items:flex-end;height:60px;border-radius:var(--r-btn);background:var(--surface-2);overflow:hidden}\n.sn-mpic.on{background:var(--bt-tint)}\n.sn-mpic .sn-cvp{width:52px;height:52px;margin:0 -7px}\n.sn-m2 .sn-guest{margin:0;gap:var(--s-2);justify-content:center;font-size:var(--fs-3)}\n.sn-m2 .sn-gpic{width:84px;height:84px}.sn-gpic .sn-cvp{width:100%;height:100%;border-radius:50%;background:var(--surface)}\n.sn-gfood{flex:none;width:56px;height:56px}.sn-gfood svg{display:block}\n.sn-gpay{display:flex;align-items:center;gap:var(--s-1);padding:var(--s-1) var(--s-2);border-radius:var(--r-pill);background:var(--surface)}\n.sn-guest .ic{flex:none;color:var(--ill-pink-2)}.sn-guest.done .ic{color:var(--good)}\n.sn-m2 .sn-chef{margin:0}\n\n/* ---- the day: the scene's canvases, the customers' places, the worktop, the shelf of food ---- */\n.sn-cv{position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none}\n.sn-art .sn-scene{min-height:170px;background:var(--gh-b)}\n.sn-art .sn-scene::before,.sn-art .sn-scene::after{z-index:2}\n.sn-art .sn-line{bottom:8%;padding:0 34px}\n.sn-art .sn-cu{animation:none}\n.sn-art .sn-cu .sn-bub{animation:none}\n.sn-art .sn-cu.in .sn-bub,.sn-art .sn-cu.in .sn-heart,.sn-art .sn-cu.in .sn-think{visibility:hidden}\n.sn-art .sn-cu.here .sn-bub,.sn-art .sn-cu.here .sn-heart{animation:sn-bin var(--t-slow) var(--ease) both}\n@keyframes sn-bin{from{opacity:0}}\n.sn-art .sn-an,.sn-art .sn-line.big .sn-an{width:calc(var(--sn-ah,150px)*.62);height:var(--sn-ah,150px);margin-bottom:0;border-radius:var(--r-card);animation:none}\n.sn-art .sn-cu.happy .sn-an,.sn.sn-art .sn-an[data-idle]{animation:none}\n.sn-art .sn-hat{top:-18px}\n.sn-art .sn-think{right:-14px;top:-6px}\n.sn-art .sn-eat{display:none}\n.sn-art .sn-deco,.sn-art .sn-bird{z-index:2}\n.sn-art .sn-seats{top:auto;bottom:10%}\n@media (min-aspect-ratio:4/3) and (max-height:700px){\n  .sn-art .sn-bub{margin-bottom:calc(var(--sn-ah,150px)*.42)}\n  .sn-art .sn-bub::after{bottom:26px}\n  .sn-art .sn-cu .sn-heart{left:auto;right:0;top:auto;bottom:calc(var(--sn-ah,150px)*.42 - 24px)}\n}\n/* the worktop: wood with a lit edge, a board under the plate */\n.sn-art .sn-counter{background:linear-gradient(var(--ill-brown-2) 0 3px,var(--ill-brown-1) 3px 9px,var(--ill-tan) 9px 12px,var(--ill-tan-1) 12px);\n  box-shadow:inset 0 -5px 0 var(--ill-tan-2)}\n.sn-art .sn-plate::before{content:'';position:absolute;left:50%;bottom:0;width:min(96%,280px);height:30px;margin-left:calc(min(96%,280px)/-2);border-radius:14px;\n  background:var(--ill-brown-1);box-shadow:inset 0 3px 0 var(--ill-tan),inset 0 -6px 0 var(--ill-brown),0 3px 0 var(--shadow-ink)}\n/* the food stands tall: its picture reaches up over the worktop's edge, in front of the customers' feet */\n.sn-art .sn-plate,.sn-old{--sn-up:22px}\n.sn-art .sn-plsvg,.sn-old svg{position:absolute;left:0;bottom:0;width:100%;height:calc(100% + var(--sn-up))}\n@media (min-width:700px){.sn-art .sn-plate,.sn-old{--sn-up:40px}}\n.sn-art .sn-ph{top:16%}\n.sn-plate.sn-fly .sn-plsvg,.sn-plate.sn-fly .sn-steam{visibility:hidden}\n.sn-old{position:fixed;z-index:49;display:grid;place-items:end center;pointer-events:none}\n.sn-old svg{display:block}\n.sn-old .sn-ph,.sn-old .sn-steam{display:none}\n.sn-gfly,.sn-jug{will-change:transform}\n.sn-stream{position:fixed;z-index:50;width:8px;margin-left:-4px;border-radius:4px;transform-origin:50% 0;pointer-events:none}\n/* the shelf: every food in its tray; the stations' tabs beside it on a wide screen */\n.sn-art .sn-ctl{background:linear-gradient(var(--ill-brown-3) 0 4px,var(--ill-brown-2) 4px 10px,var(--ill-brown) 10px)}\n.sn-art.sn-c-mint .sn-ctl{background:linear-gradient(var(--ill-aqua-3) 0 4px,var(--ill-aqua-2) 4px 10px,var(--ill-aqua) 10px)}\n.sn-art.sn-c-candy .sn-ctl{background:linear-gradient(var(--ill-pink-3) 0 4px,var(--ill-pink-2) 4px 10px,var(--ill-pink) 10px)}\n.sn-art .sn-ctl{padding-top:var(--s-3)}\n.sn-art .sn-tab{background:var(--ill-tan-1);box-shadow:inset 0 -4px 0 var(--ill-tan),0 3px 0 var(--shadow-ink)}\n.sn-art .sn-tab[aria-selected=\"true\"]{background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt),0 3px 0 var(--bt-shade)}\n.sn-art .sn-ings{gap:6px;min-width:0}\n.sn-art .sn-ing{position:relative;background:var(--ill-cream-1);box-shadow:inset 0 0 0 3px var(--ill-tan),inset 0 -9px 0 var(--ill-tan-1),0 4px 0 var(--shadow-ink)}\n.sn-art .sn-ings.all .sn-ing{flex:1 1 76px;max-width:104px}\n.sn-art .sn-ings.all .sn-ing.gs{margin-left:8px}\n.sn-art .sn-ings.all .sn-ing.cur{box-shadow:inset 0 0 0 3px var(--bt),inset 0 -9px 0 var(--bt-tint),0 4px 0 var(--bt-shade)}\n.sn-art .sn-ings.all .sn-pan{flex:1 1 96px;max-width:120px}\n.sn-art .sn-pan{background:var(--ill-grey-1);box-shadow:inset 0 0 0 3px var(--ill-grey),inset 0 -9px 0 var(--ill-white-2),0 4px 0 var(--shadow-ink)}\n.sn-art .sn-pan[data-q=\"gold\"]{box-shadow:inset 0 0 0 3px var(--good),inset 0 -9px 0 var(--good-tint),0 4px 0 var(--good-ink)}\n/* a pan on the grill: wisps of steam while a pancake cooks, again when it turns golden (a few times, never for ever; none in calm mode) */\n.sn-art .sn-pan{position:relative}\n.sn-art .sn-pan[data-q]:not([data-q=\"\"])::before,.sn-art .sn-pan[data-q]:not([data-q=\"\"])::after{content:'';position:absolute;left:38%;top:14px;width:7px;height:18px;border-radius:4px;\n  background:var(--surface);opacity:0;pointer-events:none;animation:sn-steam var(--t-cele) var(--ease) 8 both}\n.sn-art .sn-pan[data-q]:not([data-q=\"\"])::after{left:56%;animation-delay:.7s}\n.sn-art .sn-pan[data-q=\"gold\"]::before,.sn-art .sn-pan[data-q=\"gold\"]::after{animation-name:sn-sizz}\n@keyframes sn-sizz{0%{opacity:0;transform:translateY(8px) scaleY(.6)}40%{opacity:.8}100%{opacity:0;transform:translateY(-22px) scaleY(1.2)}}\nhtml.calm .sn-art .sn-pan::before,html.calm .sn-art .sn-pan::after{animation:none}\n@media (prefers-reduced-motion:reduce){.sn-art .sn-pan::before,.sn-art .sn-pan::after{animation:none}}\n.sn-art .sn-ipc{width:54px;height:54px;transition:transform var(--t-fast) var(--spring)}\n.sn-art .sn-ing:active .sn-ipc{transform:translateY(-6px) scale(1.12)}\n@media (min-width:900px){\n  .sn-art .sn-ctl{flex-direction:row;align-items:stretch;gap:var(--s-3)}\n  .sn-art .sn-tabs{flex:none;width:auto;max-width:none;margin:0;grid-template-columns:repeat(var(--n),92px)}\n  .sn-art .sn-ings{flex:1 1 0}\n}\n@media (max-height:620px){.sn-art .sn-ipc{width:46px;height:46px}}\nhtml.calm .sn-art .sn-cu.here .sn-bub,html.calm .sn-art .sn-cu.here .sn-heart{animation:none}\n@media (prefers-reduced-motion:reduce){.sn-art .sn-cu.here .sn-bub,.sn-art .sn-cu.here .sn-heart{animation:none}}\n.sn-m2 .sn-plock svg{position:static;width:34px;height:34px}\n.sn-m2 .sn-plock{inset:auto;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:var(--surface);box-shadow:0 3px 0 var(--ledge-soft)}\n/* a narrow screen: the plate stands on the worktop's front edge, in the middle, as wide as it likes; the buttons keep the row */\n@media (max-width:620px){\n  .sn-art .sn-counter,.sn-art .sn-counter.has-star{display:flex;align-items:center}\n  .sn-art .sn-counter .sn-undo{margin-right:auto}\n  .sn-art .sn-plate{position:absolute;left:50%;bottom:calc(100% - 9px);width:200px;height:70px;margin-left:-100px;--sn-up:34px}\n  .sn-art .sn-line{bottom:13%}\n  .sn-art .sn-ph{top:auto;bottom:34px}\n}\n/* the landing is the food's own squash and a small bump of the picture from the plate up (not the shared .bump's 1.2) */\n.sn-art .sn-plate.bump{animation:none}\n.sn-art .sn-plsvg{transform-origin:50% 100%}\n/* HERO-SNACK-PLAY (65f-snack-play.js): the smiles, a hidden order, a sad customer, the end card's stars and mistakes in pictures */\n.sn-smiles{display:flex;align-items:center;gap:2px;padding:4px 8px;border-radius:var(--r-pill);background:var(--surface);box-shadow:0 3px 0 var(--shadow-ink)}\n.sn-smiles i{display:block;width:28px;height:28px}.sn-smiles svg{display:block;width:100%;height:100%}\n.sn-smiles i.lost{animation:sn-lost var(--t-slow) var(--ease)}\n@keyframes sn-lost{0%{transform:scale(1.5) rotate(0)}40%{transform:scale(1.3) rotate(-14deg)}70%{transform:scale(1.1) rotate(10deg)}100%{transform:none}}\n.sn-bub.hid .sn-oi{display:grid;place-items:center;background:var(--bt-tint);color:var(--bt)}\n.sn-bub.hid .sn-oi>.sn-n{position:static;min-width:0;height:auto;padding:0;background:none;color:var(--bt-shade);font-size:var(--fs-5);line-height:1}\n.sn-bub.hid .sn-oi>.ic{position:absolute;left:4px;top:4px;width:22px;height:22px}\n.sn-oi>.sn-n.sn-mx{left:auto;right:-6px;top:-8px;min-width:30px;height:28px;border-radius:14px;line-height:28px;font-size:var(--fs-3)}\n.sn-bub.sad .sn-hx,.sn-wp .sn-hx{color:var(--ink-3)}\n.sn-play{margin:var(--s-2) 0 0}\n.sn-pbs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-2);margin:0;padding:0;list-style:none}\n.sn-pb{display:grid;justify-items:center;align-content:center;min-height:44px;padding:4px;border-radius:var(--r-chip);background:var(--surface-2);color:var(--ink-3);line-height:1.15}\n.sn-pi{display:flex;align-items:center;gap:2px}.sn-pi .ic:first-child{color:var(--line)}.sn-pb.on .sn-pi .ic:first-child{color:var(--star-ink)}\n.sn-pb b,.sn-pb span{font-size:var(--fs-2);color:var(--ink-2)}\n.sn-pb.on{background:var(--star-tint);color:var(--ink-2);box-shadow:inset 0 0 0 2px var(--star)}.sn-pb.on b{color:var(--ink)}\n.sn-why{display:grid;gap:var(--s-1);margin:var(--s-2) 0 0;padding:0;list-style:none}\n.sn-wr{display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:4px var(--s-2);border-radius:var(--r-chip);background:var(--surface-2)}\n.sn-wa{display:block;flex:none;width:40px;height:40px}.sn-wa svg{display:block;width:100%;height:100%}\n.sn-wo,.sn-wp{display:flex;align-items:center;flex-wrap:wrap;gap:2px}\n.sn-war{color:var(--ink-3)}.sn-wp b{font-size:var(--fs-3);color:var(--ink-2)}\n.sn-mi{position:relative;display:block;width:30px;height:30px;border-radius:8px;background:var(--surface)}.sn-mi svg{display:block;width:100%;height:100%}\n.sn-mi em{position:absolute;right:-4px;top:-6px;min-width:20px;height:20px;padding:0 3px;border-radius:10px;background:var(--bt);color:var(--surface);font-style:normal;\n  font-size:var(--fs-2);font-weight:700;line-height:20px;text-align:center}\n.sn-mi.x{box-shadow:inset 0 0 0 3px var(--ill-red)}\n.sn-mi.m{background:none;outline:3px dashed var(--ink-3);outline-offset:-3px}.sn-mi.m svg{opacity:.45}\n.sn-mc{position:relative;display:block;width:34px;height:34px}.sn-mc svg{display:block;width:100%;height:100%}\n.sn-mc b{position:absolute;inset:0;display:grid;place-items:center;font-size:var(--fs-2);color:var(--ink)}\n.sn-mc.ok{border-radius:50%;box-shadow:0 0 0 3px var(--good)}.sn-mc.x{margin-left:var(--s-2);border-radius:50%;box-shadow:0 0 0 3px var(--ill-red)}\n.sn-wt{flex:1 1 auto;font-size:var(--fs-2);color:var(--ink-2);text-align:right}\n@media (max-width:620px){.sn-pf>.gh-epic{display:none}.sn-pe>.gh-epic{height:clamp(88px,14vh,110px)}}\nhtml.calm .sn-smiles i.lost{animation:none}\n@media (prefers-reduced-motion:reduce){.sn-smiles i.lost{animation:none}}\n.sn-pe .gh-stat{flex-direction:row;justify-content:center;gap:6px;padding:6px var(--s-2)}.sn-pe .gh-stat b{font-size:var(--fs-3)}\n@media (max-width:620px){.sn-art .sn-info{padding:0 8px;flex-wrap:nowrap}.sn-smiles{padding:2px 6px;gap:0}.sn-smiles i{width:24px;height:24px}}\n.sn-pi{flex-wrap:wrap;justify-content:center}\n@media (max-width:420px){.sn-pe .gh-stat{flex-direction:column;gap:0;padding:4px}}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- SNART: the art of Snack Stand (HERO-SNACK) ----------
   Its own Game Room part (snackart.<VER>.js, tools/build.py PARTS; GAME_PARTS loads it with the games): this file (colours, the
   animal customers as rigs), 65d-snack-places.js (the eight places' backdrops and what lives in them), 65e-snack-scene.js (the day's
   scene: the walking, waiting, eating customers, the food that flies, pours and sizzles, the kitchen's sounds, the menu's pictures)
   and src/css/49c-snack-art.css (the screen's rules). The game itself (orders, recipes, the day's rules, the save) is 65-game-snack.js.
   Everything is drawn by this code (no image files), each picture once into a canvas and stamped after; colours are the --ill-* and
   --sc-* tokens (roles like 'g2', 'sc-sky') and mixes of them. The customers follow the pet rig's approach (59c-petrig.js): a body
   cut into parts, each part a sprite made once, a frame stamps about ten of them with 2D transforms; only eyes and mouth are drawn
   as shapes each frame (a blink, a smile, a bite).
     SNART.rig(who, k, px)   a customer: who an animal of SN_WHO, k its outfit (any whole number), px its height on screen
       rig.set(pose, v)      'idle', 'walk' (v: -1 left, 1 right), 'think', 'tap' (waiting long), 'happy', 'eat', 'drink', 'wave', 'huh'
       rig.hold(canvas)      a picture in its paw (null: nothing); rig.look(x, y); rig.update(dt, calm); rig.draw(ctx, x, y, h, o)
     SNART.portrait(c, who, k, o)  a customer's picture on a small canvas (the menu, the tables)
     SNART.col / mx / css    a role's colour as [r, g, b], a mix of two, a CSS colour string */
const SNART = {};
(() => {
  const TAU = Math.PI * 2;
  const HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan', s: 'skin', m: 'cream', e: 'grey', w: 'white', k: 'ink' };
  const CC = {};
  const tok = r => (r.startsWith('sc-') ? '--' + r : '--ill-' + (HUE[r[0]] || 'white') + (r[1] && !(r[0] == 'w' && r[1] == '1') ? '-' + r[1] : ''));
  // a role ('g2', 'sc-sky') or [r, g, b] -> [r, g, b]
  const col = c => {
    if (typeof c != 'string') return c;
    if (CC[c]) return CC[c];
    const h = typeof JFX != 'undefined' ? JFX.css(tok(c)) : '', ok = /^#[0-9a-f]{6}$/i.test(h), n = ok ? parseInt(h.slice(1), 16) : 8421504;
    const v = [n >> 16, n >> 8 & 255, n & 255];
    if (ok) CC[c] = v;
    return v;
  };
  const mx = (a, b, t) => { a = col(a); b = col(b); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const css = (c, al) => { c = col(c); const r = Math.round(c[0]), g = Math.round(c[1]), b = Math.round(c[2]); return al == null ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${al})`; };
  const can = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const hs = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  // drawing: f sets the fill, E an ellipse, P a path (SVG path words), B a shaded blob (shade below right, base, light above left)
  const f = (x, c, a) => { x.fillStyle = css(c, a); };
  const E = (x, cx, cy, rx, ry, c, a, rot = 0) => { f(x, c, a); x.beginPath(); x.ellipse(cx, cy, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); x.fill(); };
  const P = (x, d, c, a) => { f(x, c, a); x.fill(new Path2D(d)); };
  const L = (x, d, c, w, a) => { x.strokeStyle = css(c, a); x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.stroke(new Path2D(d)); };
  const R = (x, a, b, w, h, r, c, al) => { f(x, c, al); x.beginPath(); r = Math.min(r, w / 2, h / 2); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); x.fill(); };
  const lg = (x, x0, y0, x1, y1, st) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  const rg = (x, cx, cy, r0, r1, st) => { const g = x.createRadialGradient(cx, cy, r0, cx, cy, r1); for (let i = 0; i < st.length; i += 2) g.addColorStop(st[i], st[i + 1]); return g; };
  // a role two steps: its shade and its light ('g' -> 'g2', 'g1'; a mixed colour: darker, lighter)
  const dk = (c, t = .22) => (typeof c == 'string' && c.length == 1 ? c + '2' : mx(c, 'k', t));
  const lt = (c, t = .35) => (typeof c == 'string' && c.length == 1 && c != 'w' ? c + '1' : mx(c, 'w', t));
  function B(x, d, c, o = {}) {
    const p = typeof d == 'string' ? new Path2D(d) : d, k = o.k == null ? 3 : o.k, h = o.hi === 0 ? 0 : k * .5, sh = o.sh || dk(c);
    x.save();
    f(x, h ? mx(c, o.li || lt(c), .7) : sh); x.fill(p);
    x.clip(p);
    if (h) { x.translate(h, h * 1.3); x.clip(p); x.translate(-h, -h * 1.3); f(x, sh); x.fill(p); }
    x.translate(-k * .8, -k);
    f(x, c); x.fill(p);
    x.restore();
  }
  const ellP = (cx, cy, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(cx, cy, rx, ry, rot, 0, TAU); return p; };
  Object.assign(SNART, { col, mx, css, can, hs, f, E, P, L, R, B, lg, rg, dk, lt, ellP, TAU });

  /* ---- the animals: f fur, f2 muzzle and belly, e ears, ei inner ear, n nose, t tail; hw, hh the head's half size ---- */
  const SP = {
    cat: { f: 'e', f2: 'w', e: 'cat', ei: 'p', n: 'p', t: 'cat', mk: 'tabby' },
    dog: { f: 'n1', f2: 'm', e: 'flop', ei: 'n2', n: 'k', t: 'dog', mk: 'patch' },
    rabbit: { f: 'w', f2: 'w', e: 'long', ei: 'p1', n: 'p', t: 'puff', sh: 'w3', teeth: 1 },
    duck: { f: 'y', f2: 'y1', e: '', n: 'o', t: 'duck', bird: 1, beak: 'duck' },
    mouse: { f: 'e', f2: 'e1', e: 'round', ei: 'p1', n: 'p', t: 'thin', big: 1.25, teeth: 1 },
    fox: { f: 'o', f2: 'w', e: 'fox', ei: 'k2', n: 'k', t: 'fox', mk: 'fox' },
    crab: { f: 'r', f2: 'r1', e: '', n: '', t: '', crab: 1 },
    turtle: { f: 'g', f2: 'g1', e: '', n: '', t: 'stub', shell: 1, hw: 34, hh: 32 },
    frog: { f: 'g', f2: 'g1', e: 'frog', n: '', t: '', hw: 42, hh: 30, wide: 1 },
    pig: { f: 'p', f2: 'p1', e: 'pig', ei: 'p2', n: 'p2', t: 'curl', snout: 1 },
    chick: { f: 'y', f2: 'y1', e: 'tuft', n: 'o', t: '', bird: 1, beak: 'chick', sc: .86 },
    sheep: { f: 'm', f2: 'm', e: 'side', ei: 'p1', n: 'p2', t: 'puff', wool: 1, sh: 'm2' },
    owl: { f: 'n', f2: 't1', e: 'tufts', n: 'y2', t: '', bird: 1, beak: 'owl', discs: 1 },
    bear: { f: 'n', f2: 't', e: 'round', ei: 't', n: 'k', t: 'puff' },
    hen: { f: 'w', f2: 'w', e: 'comb', n: 'y2', t: 'duck', bird: 1, beak: 'hen', sh: 'w3' },
    lion: { f: 't', f2: 'm', e: 'round', ei: 't2', n: 'n3', t: 'tuft', mane: 1 },
    elephant: { f: 'e', f2: 'e1', e: 'big', ei: 'p1', n: '', t: 'thin', trunk: 1, hw: 38 },
    giraffe: { f: 'y', f2: 'm', e: 'horn', ei: 'p1', n: 'n3', t: 'tuft', mk: 'spots', hw: 33, hh: 38, long: 1 },
    horse: { f: 'n', f2: 't1', e: 'up', ei: 'p1', n: 'n3', t: 'hair', hair: 'n3', hw: 33, hh: 38, long: 1 },
    cow: { f: 'w', f2: 'p1', e: 'cow', ei: 'p1', n: 'p2', t: 'tuft', mk: 'cow', sh: 'w3', snout: 2 },
    fish: { f: 'c', f2: 'c1', e: '', n: '', t: '', fish: 1 },
    bee: { f: 'y', f2: 'y1', e: 'ant', n: '', t: '', fly: 1, mk: 'bee' },
    butterfly: { f: 'v', f2: 'v1', e: 'ant', n: '', t: '', fly: 2 },
  };
  const TOPS = ['b', 'r', 'g', 'v', 'o', 'c', 'p', 'y'];
  const spec = who => SP[who] || SP.cat;
  const shd = (sp, c) => (c == sp.f && sp.sh ? sp.sh : dk(c));

  // each part is drawn in the customer's own units (200 tall, feet at 0, 0; y up is negative) through a canvas of s pixels a unit
  function sprite(s, x0, y0, x1, y1, draw) {
    const c = can((x1 - x0) * s, (y1 - y0) * s), x = c.getContext('2d');
    x.scale(s, s);
    x.translate(-x0, -y0);
    draw(x);
    return { c, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  }
  // ears, horns, manes and wool behind the head (drawn first), in head units (the head's middle at 0, 0)
  function headBack(x, sp, hw, hh) {
    const F = sp.f, e = sp.e;
    if (sp.mane) { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = hw + 9; B(x, ellP(Math.cos(a) * r * .98, Math.sin(a) * r * .9 + 2, 15, 15), i % 2 ? 'o2' : 'n', { k: 2, hi: 0 }); } }
    if (sp.wool) for (let i = 0; i < 11; i++) { const a = Math.PI + (i - 5) / 10 * Math.PI * 1.5; B(x, ellP(Math.cos(a) * (hw + 2), Math.sin(a) * (hh + 2) + 4, 14, 13), 'w', { sh: 'w2', k: 2, hi: 0 }); }
    if (e == 'cat' || e == 'fox') {
      const w = e == 'fox' ? 19 : 17, h = e == 'fox' ? 34 : 26;
      for (const d of [-1, 1]) {
        x.save(); x.translate(d * (hw - 15), -hh + 9); x.rotate(d * .32);
        B(x, `M${-w} 6Q${-w * .7} ${-h * .6} 0 ${-h}Q${w * .7} ${-h * .6} ${w} 6Z`, F, { k: 2 });
        P(x, `M${-w * .5} 4Q${-w * .3} ${-h * .45} 0 ${-h * .68}Q${w * .3} ${-h * .45} ${w * .5} 4Z`, e == 'fox' ? 'n3' : sp.ei);
        x.restore();
      }
    }
    if (e == 'round') for (const d of [-1, 1]) { const r = 15 * (sp.big || 1); B(x, ellP(d * (hw - 7), -hh + 5, r, r), F, { k: 2 }); E(x, d * (hw - 7), -hh + 6, r * .58, r * .58, sp.ei); }
    if (e == 'long') for (const d of [-1, 1]) { x.save(); x.translate(d * 15, -hh + 6); x.rotate(d * .16); B(x, ellP(0, -30, 11.5, 34), F, { sh: 'w3', k: 2 }); E(x, 0, -28, 5.6, 24, sp.ei); x.restore(); }
    if (e == 'flop') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 4), -hh + 16); x.rotate(d * -.2); B(x, ellP(d * 3, 16, 13, 26), 'n2', { sh: 'n3', k: 2 }); x.restore(); }
    if (e == 'pig') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 14), -hh + 6); x.rotate(d * .5); B(x, 'M-14 6Q-12 -14 4 -20Q16 -8 13 6Z', F, { k: 2 }); P(x, 'M-7 4Q-6 -8 3 -12Q9 -4 7 4Z', sp.ei, .7); x.restore(); }
    if (e == 'side' || e == 'cow' || e == 'horn') for (const d of [-1, 1]) { x.save(); x.translate(d * (hw - 2), -hh * .42); x.rotate(d * .35); B(x, ellP(d * 9, 0, 16, 8.5), e == 'cow' ? 'n3' : sp.wool ? 'm2' : F, { k: 1.6 }); E(x, d * 9, .6, 9.5, 4.2, sp.ei); x.restore(); }
    if (e == 'cow') for (const d of [-1, 1]) B(x, `M${d * 17} ${-hh + 5}Q${d * 21} ${-hh - 13} ${d * 31} ${-hh - 15}Q${d * 30} ${-hh - 2} ${d * 26} ${-hh + 8}Z`, 'm', { sh: 'm3', k: 1.6 });
    if (e == 'horn') for (const d of [-1, 1]) { R(x, d * 13 - 3.4, -hh - 16, 6.8, 22, 3, 'y2'); B(x, ellP(d * 13, -hh - 17, 6.4, 6.4), 'n', { k: 1.4 }); }
    if (e == 'up') for (const d of [-1, 1]) { x.save(); x.translate(d * 17, -hh + 4); x.rotate(d * .2); B(x, 'M-9 6Q-9 -16 0 -25Q9 -16 9 6Z', F, { k: 2 }); P(x, 'M-4.4 4Q-4.4 -11 0 -17Q4.4 -11 4.4 4Z', sp.ei, .8); x.restore(); }
    if (e == 'big') for (const d of [-1, 1]) { B(x, ellP(d * (hw + 13), 0, 28, 34, d * .16), F, { k: 3 }); E(x, d * (hw + 14), 2, 18, 24, sp.ei, .75, d * .16); }
    if (e == 'tufts') for (const d of [-1, 1]) B(x, `M${d * (hw - 22)} ${-hh + 10}Q${d * (hw - 8)} ${-hh - 6} ${d * (hw + 2)} ${-hh - 16}Q${d * (hw + 3)} ${-hh + 6} ${d * (hw - 4)} ${-hh + 18}Z`, 'n2', { sh: 'n3', k: 1.6 });
    if (e == 'comb') { for (const [a, r] of [[-9, 9], [1, 11], [11, 8.4]]) B(x, ellP(a, -hh - 3, r, r + 1), 'r', { k: 1.6 }); }
    if (e == 'tuft') L(x, `M0 ${-hh + 3}Q-3 ${-hh - 9} -9 ${-hh - 11}M0 ${-hh + 3}Q2 ${-hh - 12} 6 ${-hh - 13}`, 'y2', 3.6);
    if (e == 'ant') for (const d of [-1, 1]) { L(x, `M${d * 9} ${-hh + 5}Q${d * 12} ${-hh - 12} ${d * 20} ${-hh - 16}`, 'k2', 2.6); E(x, d * 21, -hh - 17, 3.6, 3.6, 'k2'); }
    if (e == 'frog') for (const d of [-1, 1]) B(x, ellP(d * 20, -hh + 3, 15, 15), F, { k: 2 });
    if (sp.hair) B(x, `M-8 ${-hh - 6}Q10 ${-hh - 12} 16 ${-hh + 8}Q30 ${-hh + 30} 22 ${hh - 4}Q14 ${-hh + 30} 6 ${-hh + 14}Z`, sp.hair, { sh: 'k2', k: 2, hi: 0 });
  }
  // the head itself with its markings (no eyes, no muzzle)
  function headFront(x, sp, hw, hh) {
    const F = sp.f, hp = ellP(0, 0, hw, hh);
    B(x, hp, F, { sh: shd(sp, F), k: 4, hi: 0 });
    x.save(); x.clip(hp);
    E(x, -hw * .34, -hh * .5, hw * .5, hh * .3, 'w', sp.f == 'w' || sp.f == 'm' ? .6 : .2, -.5);
    const m = sp.mk;
    if (m == 'tabby') { L(x, `M-8 ${-hh + 3}v11M0 ${-hh + 2}v14M8 ${-hh + 3}v11`, 'e2', 4.2); L(x, `M${-hw + 3} -2h10M${-hw + 4} 8h8M${hw - 3} -2h-10M${hw - 4} 8h-8`, 'e2', 3.6); }
    if (m == 'patch') E(x, 17, -6, 15, 17, 'n2', 1, .2);
    if (m == 'fox') { P(x, `M${-hw - 4} 2Q${-hw * .5} 6 0 20Q${hw * .5} 6 ${hw + 4} 2V${hh + 4}H${-hw - 4}Z`, 'w'); P(x, `M${-hw - 4} 2Q${-hw * .5} 6 0 20Q${hw * .5} 6 ${hw + 4} 2V8Q${hw * .5} 11 0 25Q${-hw * .5} 11 ${-hw - 4} 8Z`, 'w2', .5); }
    if (m == 'spots') for (const [a, b, r] of [[-20, -24, 7], [16, -28, 6], [26, -6, 5.4], [-28, -2, 5], [2, -34, 4.6]]) E(x, a, b, r, r * .9, 'n', .9);
    if (m == 'cow') { E(x, -22, -22, 18, 15, 'n3', 1, -.3); E(x, 28, 2, 10, 14, 'n3'); }
    if (m == 'bee') { R(x, -hw, -hh, hw * 2, 11, 0, 'k2'); }
    if (sp.discs) for (const d of [-1, 1]) { E(x, d * 16, -3, 19, 20, sp.f2); E(x, d * 16, -3, 19, 20, 'w', .25); }
    if (sp.wool) for (const [a, b, r] of [[-22, -26, 14], [-4, -31, 15], [16, -28, 14], [30, -16, 10], [-33, -14, 10]]) B(x, ellP(a, b, r, r - 1), 'w', { sh: 'w2', k: 2, hi: 0 });
    if (sp.e == 'comb') { /* the hen's head is plain */ }
    x.restore();
    // cheeks
    if (!sp.crab && !sp.fish) for (const d of [-1, 1]) E(x, d * (hw * .68), hh * .3, 7.4, 4.8, sp.f == 'p' || sp.f == 'r' ? 'r' : 'p', sp.f == 'p' ? .35 : .55);
  }
  // the muzzle: its own sprite, so it slides a little when the head turns
  function muzzle(x, sp, hw, hh) {
    const F2 = sp.f2;
    if (sp.beak) {
      const b = sp.beak;
      if (b == 'duck') { B(x, 'M-17 8Q-17 0 0 -1Q17 0 17 8Q17 16 0 17Q-17 16 -17 8Z', 'o', { k: 1.6 }); E(x, -5, 3, 1.4, 1, 'o3'); E(x, 5, 3, 1.4, 1, 'o3'); }
      else if (b == 'owl') B(x, 'M-6 2Q0 -3 6 2Q5 12 0 17Q-5 12 -6 2Z', 'y2', { sh: 'y3', k: 1.2 });
      else { B(x, 'M-9 4Q0 -3 9 4Q5 13 0 16Q-5 13 -9 4Z', b == 'hen' ? 'y2' : 'o', { k: 1.4 }); if (b == 'hen') B(x, ellP(0, 21, 5.4, 7), 'r', { k: 1.2 }); }
      return;
    }
    if (sp.trunk) { B(x, 'M-11 -2Q-13 22 -7 36Q-3 46 7 44Q13 42 10 36Q5 38 3 32Q0 20 11 -2Z', sp.f, { k: 2.4 }); L(x, 'M-8 14h10M-7 23h9', 'e2', 1.6, .7); return; }
    if (sp.snout) { const w = sp.snout == 2 ? 23 : 15, h = sp.snout == 2 ? 14 : 11; B(x, ellP(0, 10, w, h), sp.snout == 2 ? F2 : 'p1', { sh: sp.n, k: 1.6 }); for (const d of [-1, 1]) E(x, d * w * .36, 10, 2.6, 3.6, sp.snout == 2 ? 'p3' : 'p3'); return; }
    if (sp.wide || sp.crab || sp.fish || sp.fly || sp.shell) return;
    const long = sp.long;
    if (long) B(x, ellP(0, 16, 21, 19), F2, { sh: dk(F2), k: 2 });
    else if (sp.mk != 'fox') E(x, 0, 12, 17, 12.5, F2);
    // the nose
    const ny = long ? 9 : 5;
    if (long) { for (const d of [-1, 1]) E(x, d * 8, 14, 2.4, 3.4, sp.n); }
    else { B(x, `M-6.4 ${ny}Q0 ${ny - 3.4} 6.4 ${ny}Q5 ${ny + 7} 0 ${ny + 8}Q-5 ${ny + 7} -6.4 ${ny}Z`, sp.n, { k: 1, hi: 0, sh: sp.n == 'k' ? 'k' : dk(sp.n) }); E(x, -1.8, ny + 1.6, 2, 1.1, 'w', .5); }
    if (sp.teeth) R(x, -4.4, 16.4, 8.8, 7.4, 2, 'w');
  }
  // the outfit's torso (hips at 0, -40; shoulders near -88)
  function torso(x, sp, k) {
    const t = TOPS[k % TOPS.length], u0 = TOPS[(k * 3 + 2) % TOPS.length], u = u0 == t ? 'n' : u0, style = Math.floor(k / TOPS.length + k) % 6;
    const body = 'M-27 -40Q-31 -74 -22 -88Q-12 -96 0 -96Q12 -96 22 -88Q31 -74 27 -40Q14 -34 0 -34Q-14 -34 -27 -40Z', bp = new Path2D(body);
    if (sp.shell) B(x, ellP(0, -64, 39, 36), 'n', { k: 4 });
    if (sp.bird || sp.shell || sp.wide) {
      B(x, bp, sp.f, { sh: shd(sp, sp.f), k: 4 });
      x.save(); x.clip(bp); E(x, 0, -58, 18, 24, sp.f2, .9); x.restore();
      if (sp.shell) { x.save(); x.clip(bp); E(x, 0, -60, 20, 26, 'y1'); L(x, 'M-20 -68h40M-20 -52h40M0 -86v52', 'y2', 1.6, .6); x.restore(); }
      // a little something to wear: a scarf, a bow tie or a collar
      if (style % 3 == 0) { B(x, 'M-20 -93Q0 -84 20 -93L21 -86Q0 -76 -21 -86Z', t, { k: 1.6 }); B(x, 'M8 -86h9v22q-4.5 4 -9 0Z', t, { k: 1.6 }); }
      else if (style % 3 == 1) { B(x, 'M0 -86L-13 -93V-78Z', t, { k: 1.2 }); B(x, 'M0 -86L13 -93V-78Z', t, { k: 1.2 }); E(x, 0, -86, 3.6, 3.6, dk(t)); }
      else { L(x, 'M-17 -92Q0 -82 17 -92', t, 5); E(x, 0, -84, 4.4, 4.4, 'y'); }
      return;
    }
    B(x, bp, t, { k: 4 });
    x.save(); x.clip(bp);
    if (style == 1) { R(x, -17, -76, 34, 46, 5, dk(u)); R(x, -17, -77, 32, 45, 5, u); L(x, 'M-14 -76L-19 -96M14 -76L19 -96', dk(u), 5.6); E(x, -11, -70, 2.6, 2.6, 'y'); E(x, 11, -70, 2.6, 2.6, 'y'); R(x, -8, -60, 16, 12, 3, dk(u), .5); }
    else if (style == 2) { for (const y of [-84, -70, -56]) R(x, -34, y, 68, 7, 0, 'w', .6); }
    else if (style == 3) { P(x, 'M-17 -90H17V-34H-17Z', 'w2'); P(x, 'M-16 -90H15V-34H-16Z', 'w'); R(x, -9, -62, 18, 13, 3, 'w2'); L(x, 'M-15 -90L-9 -100M15 -90L9 -100', 'w2', 3.6); }
    else if (style == 4) { P(x, 'M0 -88L-14 -95V-79Z', dk(u)); P(x, 'M0 -88L14 -95V-79Z', dk(u)); P(x, 'M0 -88L-12 -93.6V-81Z', u); P(x, 'M0 -88L12 -93.6V-81Z', u); E(x, 0, -88, 4, 4, dk(u)); for (const y of [-72, -60, -48]) E(x, 0, y, 2.2, 2.2, 'w', .8); }
    else if (style == 5) { B(x, 'M-24 -96Q0 -82 24 -96L25 -87Q0 -72 -25 -87Z', u, { k: 1.6 }); B(x, 'M9 -84h11v25q-5.5 5 -11 0Z', u, { k: 1.6 }); }
    else { L(x, 'M-10 -96L0 -84L10 -96', dk(t), 4); E(x, 12, -70, 5, 5, 'w', .5); }
    x.restore();
  }
  // an arm hanging from the shoulder at 0, 0 (the paw near 0, 38); d: -1 left, 1 right
  function arm(x, sp, k, d) {
    const t = TOPS[k % TOPS.length], F = sp.f;
    if (sp.bird) { B(x, `M${-9 * d} -4Q${15 * d} -8 ${12 * d} 20Q${9 * d} 36 ${-3 * d} 43Q${-11 * d} 26 ${-9 * d} -4Z`, F, { sh: shd(sp, F), k: 2 }); L(x, `M${3 * d} 22Q${1 * d} 32 ${-2 * d} 38`, shd(sp, F), 1.8, .7); return; }
    if (sp.shell || sp.wide) { R(x, -8, -6, 16, 36, 8, shd(sp, F)); R(x, -8.6, -6.6, 15, 35, 7.5, F); B(x, ellP(0, 33, 9.6, 9.6), F, { k: 2 }); return; }
    R(x, -9.6, -7, 19.2, 32, 9.6, dk(t)); R(x, -10, -7.6, 18, 31, 9, t);
    E(x, -3, 0, 3, 8, 'w', .22);
    B(x, ellP(0, 33, 10, 10), F, { sh: shd(sp, F), k: 2.2 });
  }
  // a leg from the hip at 0, 0 to the foot at 0, 40
  function leg(x, sp, k, d) {
    const F = sp.f, u0 = TOPS[(k * 3 + 2) % TOPS.length], u = u0 == TOPS[k % TOPS.length] ? 'n' : u0;
    if (sp.bird) { L(x, 'M0 -2V33', 'o2', 6); B(x, `M-11 40Q-12 31 0 30Q12 31 ${11} 40Z`, 'o', { k: 1.4 }); return; }
    R(x, -9.4, -4, 18.8, 36, 8, shd(sp, F)); R(x, -10, -4.6, 17.6, 35, 8, F);
    if (!sp.shell && !sp.wide) { R(x, -11.4, -6, 22.8, 21, 7, dk(u)); R(x, -11.4, -6.6, 21.4, 20, 7, u); }
    B(x, `M${-13 + d * 2} 40Q${-14 + d * 2} 27 ${d * 2} 26Q${14 + d * 2} 27 ${13 + d * 2} 40Z`, sp.shell || sp.wide ? F : 'n2', { sh: sp.shell || sp.wide ? shd(sp, F) : 'n3', k: 1.6 });
  }
  // a tail from its root at 0, 0, reaching to the right (the rig turns it)
  function tail(x, sp) {
    const F = sp.f, t = sp.t;
    if (t == 'cat') { L(x, 'M0 0Q22 4 26 -16Q28 -30 20 -36', shd(sp, F), 11); L(x, 'M0 -1Q21 3 25 -16Q27 -29 20 -36', F, 8.4); }
    if (t == 'thin') L(x, 'M0 0Q20 6 28 -8Q34 -20 28 -28', sp.f == 'e' && sp.big ? 'p' : shd(sp, F), 4.4);
    if (t == 'dog') { L(x, 'M0 0Q14 -4 18 -22', shd(sp, F), 11); L(x, 'M0 -1Q13 -5 17 -22', F, 8.4); }
    if (t == 'fox') { B(x, 'M0 4Q26 12 38 -8Q44 -26 34 -40Q16 -30 6 -12Q0 -6 0 4Z', F, { k: 2.6 }); B(x, 'M34 -40Q44 -28 39 -12Q30 -18 27 -30Z', 'w', { sh: 'w2', k: 1.6 }); }
    if (t == 'puff') B(x, ellP(8, -2, 11, 11), sp.f == 'n' ? 'n1' : 'w', { sh: sp.f == 'n' ? 'n' : 'w3', k: 2 });
    if (t == 'curl') L(x, 'M0 0Q12 2 12 -8Q12 -16 4 -14Q-2 -10 6 -6', 'p2', 4.4);
    if (t == 'tuft' || t == 'hair') { if (t == 'tuft') { L(x, 'M0 0Q20 2 26 -20', shd(sp, F), 5.6); B(x, ellP(27, -25, 8, 10, .3), sp.mane ? 'n' : 'n3', { k: 1.6 }); } else B(x, 'M0 -4Q18 -8 22 10Q24 30 14 44Q8 24 4 12Q0 6 0 -4Z', sp.hair, { sh: 'k2', k: 2 }); }
    if (t == 'duck') B(x, 'M0 4Q14 4 22 -12Q10 -12 0 -6Z', F, { sh: shd(sp, F), k: 1.6 });
    if (t == 'stub') B(x, 'M0 4Q12 4 18 -4Q8 -6 0 -4Z', F, { k: 1.4 });
  }
  // the customers with a body of their own: a crab, a fish, a bee, a butterfly (one sprite for the body, arms as claws, fins or wings)
  function oddBody(x, sp) {
    if (sp.crab) { for (const d of [-1, 1]) for (let i = 0; i < 3; i++) L(x, `M${d * (20 + i * 5)} -40Q${d * (40 + i * 6)} ${-36 + i * 6} ${d * (38 + i * 8)} ${-6 + i * 2}`, 'r2', 6); B(x, ellP(0, -62, 46, 34), 'r', { k: 4 }); E(x, -16, -76, 16, 9, 'w', .22, -.4); for (const [a, b] of [[-22, -50], [0, -44], [22, -50]]) E(x, a, b, 3, 2, 'r2', .6); }
    if (sp.fish) { B(x, 'M-34 -74Q-58 -100 -62 -70Q-64 -44 -36 -62Z', 'c2', { sh: 'c3', k: 2 }); B(x, ellP(0, -70, 42, 34), 'c', { k: 4 }); x.save(); x.clip(ellP(0, -70, 42, 34)); E(x, 4, -52, 34, 14, 'c1', .8); for (const [a, b] of [[-18, -76], [-4, -84], [-6, -66]]) L(x, `M${a} ${b}q5 5 0 10`, 'c2', 2, .6); x.restore(); B(x, 'M-8 -102Q6 -120 20 -100Z', 'c2', { k: 1.6 }); }
    if (sp.fly) { const b = sp.fly == 1; B(x, ellP(0, -66, b ? 30 : 15, b ? 32 : 34), sp.f, { k: 3 }); if (b) { x.save(); x.clip(ellP(0, -66, 30, 32)); for (const y of [-80, -60, -42]) R(x, -32, y, 64, 9, 0, 'k2'); x.restore(); } }
  }
  function oddArm(x, sp, d) {
    if (sp.crab) { L(x, `M0 0Q${d * 8} -14 ${d * 6} -26`, 'r2', 9); B(x, `M${d * -6} -26Q${d * -8} -50 ${d * 10} -52Q${d * 22} -44 ${d * 18} -30Q${d * 10} -20 ${d * -6} -26Z`, 'r', { k: 2.4 }); P(x, `M${d * 6} -52L${d * 9} -36L${d * 14} -50Z`, 'r3'); }
    if (sp.fish) B(x, `M0 -4Q${d * 26} -8 ${d * 30} 16Q${d * 12} 14 0 8Z`, 'c2', { sh: 'c3', k: 2 });
    if (sp.fly == 1) { B(x, ellP(d * 16, -22, 22, 30, d * .5), 'w', { sh: 'c1', k: 2 }); }
    if (sp.fly == 2) { B(x, ellP(d * 26, -26, 28, 30, d * .3), 'v', { k: 3 }); B(x, ellP(d * 20, 12, 20, 20, d * -.3), 'p', { k: 2.4 }); E(x, d * 28, -28, 10, 11, 'y1', .9); E(x, d * 20, 12, 7, 7, 'w', .7); }
  }

  /* ---- a look: the sprites of one animal in one outfit at one size, made once and shared ---- */
  const LOOKS = new Map();
  function look(who, k, px) {
    const sp = spec(who), s = Math.max(.3, Math.round(px / 200 * 8) / 8), key = who + '|' + (k % 48) + '|' + s;
    if (LOOKS.has(key)) return LOOKS.get(key);
    const hw = sp.hw || 38, hh = sp.hh || 34, odd = sp.crab || sp.fish || sp.fly, o = { sp, s, hw, hh, odd };
    const hcy = odd ? (sp.fly ? -112 : -70) : -126; // the head's middle
    o.hcy = hcy;
    if (odd) {
      o.body = sprite(s, -70, -124, 70, 2, x => oddBody(x, sp));
      o.arm = [-1, 1].map(d => sprite(s, -62, -62, 62, 46, x => oddArm(x, sp, d)));
      if (sp.fly) { o.head = sprite(s, -60, -70, 60, 60, x => { headBack(x, sp, 24, 22); headFront(x, sp, 24, 22); }); o.hw = 24; o.hh = 22; }
    } else {
      o.body = sprite(s, -46, -106, 46, -28, x => torso(x, sp, k));
      o.arm = [-1, 1].map(d => sprite(s, -16, -12, 16, 48, x => arm(x, sp, k, d)));
      o.leg = [-1, 1].map(d => sprite(s, -18, -8, 18, 42, x => leg(x, sp, k, d)));
      if (sp.t) o.tail = sprite(s, -8, -48, 50, 50, x => tail(x, sp));
      o.back = sprite(s, -84, -84, 84, 70, x => headBack(x, sp, hw, hh));
      o.head = sprite(s, -60, -56, 60, 56, x => headFront(x, sp, hw, hh));
      o.muz = sprite(s, -30, -8, 30, 50, x => muzzle(x, sp, hw, hh));
    }
    o.shadow = sprite(s, -50, -12, 50, 12, x => { x.fillStyle = rg(x, 0, 0, 2, 46, [0, css('k', .3), 1, css('k', 0)]); x.save(); x.scale(1, .22); x.beginPath(); x.arc(0, 0, 46, 0, TAU); x.fill(); x.restore(); });
    if (LOOKS.size > 40) LOOKS.clear();
    LOOKS.set(key, o);
    return o;
  }

  /* ---- the rig ---- */
  const CH = ['by', 'rot', 'sx', 'sy', 'hr', 'hy', 'al', 'ar', 'l0', 'l1', 'tl', 'eo', 'mo', 'lx', 'ly'];
  // the pose's targets at its time t into T. q: the size of the swings (smaller when calm), bq: the bounces (none when calm)
  function pose(T, p, t, v, ph, q, bq) {
    const br = Math.sin(t * 2.3);
    T.by = 0; T.rot = 0; T.sx = 1 - .012 * br * q; T.sy = 1 + .02 * br * q; T.hr = .02 * Math.sin(t * .9) * q; T.hy = .8 * br * q;
    T.al = T.ar = .1 + .04 * Math.sin(t * 2.3 + 1) * q; T.l0 = T.l1 = 0; T.tl = .16 * Math.sin(t * 1.7) * q; T.eo = 1; T.mo = 0; T.lx = T.ly = 0;
    if (p == 'walk') {
      const sw = Math.sin(ph), a = Math.abs(Math.cos(ph));
      T.by = -4.5 * a * bq; T.rot = .05 * v; T.l0 = .5 * sw * q; T.l1 = -.5 * sw * q; T.al = .14 - .55 * sw * q; T.ar = .14 + .55 * sw * q;
      T.hr = .04 * v + .03 * Math.sin(ph * 2) * q; T.lx = v * .9; T.tl = .3 * Math.sin(ph + .6) * q; T.hy = 1.4 * a * bq;
    } else if (p == 'think') { T.ar = -2.3; T.hr = -.1; T.lx = -.5; T.ly = -.7; T.mo = .15; }
    else if (p == 'tap') { T.l1 = -.3 * Math.max(0, Math.sin(t * 9)) * (q > .5 ? 1 : 0); T.al = .62; T.ar = .62; T.hr = .09; T.ly = .5; T.mo = -.6; T.sy *= .985; }
    else if (p == 'happy') { T.by = -11 * Math.abs(Math.sin(t * 6.5)) * bq; T.al = 2.5 + .3 * Math.sin(t * 13) * q; T.ar = 2.5 + .3 * Math.sin(t * 13 + 1.4) * q; T.eo = -1; T.mo = 1; T.hr = .06 * Math.sin(t * 6.5) * q; T.tl = .5 * Math.sin(t * 11) * q; T.hy = -1.5; }
    else if (p == 'eat') { const c = Math.sin(t * 11); T.ar = -2.36 - .1 * c * q; T.mo = .55 + .45 * c; T.eo = -1; T.hr = .04 * c * q; T.al = .2; T.tl = .3 * Math.sin(t * 6) * q; }
    else if (p == 'drink') { T.ar = -2.5; T.hr = -.2; T.eo = -1; T.mo = .3; T.al = .2; T.hy = -1; }
    else if (p == 'wave') { T.ar = 2.6 + .42 * Math.sin(t * 11) * (q > .5 ? 1 : .4); T.mo = 1; T.eo = -1; T.hr = .08; T.al = .18; }
    else if (p == 'huh') { T.hr = .2; T.ly = .8; T.mo = -.3; T.al = .3; T.ar = -2.5; T.sy *= .98; }
    else if (p == 'idle') { T.ly = .25; }
  }
  const calmNow = () => (typeof JFX != 'undefined' ? JFX.calm() : false);
  function rig(who, k = 0, px = 200) {
    const Lk = look(who, k >>> 0, px), sp = Lk.sp;
    const s = { pose: 'idle', v: 0, t: hs(k, 3) * 6, pt: 0, ph: 0, bt: 1 + hs(k, 5) * 3, bk: 0, bn: 0, sq: 0, sqv: 0, calm: false, held: null, hs: 1, lx: 0, ly: 0, look: 0 };
    const T = {}, C = {};
    for (const c of CH) T[c] = C[c] = 0;
    C.sx = C.sy = C.eo = 1;
    const r = {
      who, k, sp, Lk,
      get pose() { return s.pose; },
      set(p, v = 0) { if (p != s.pose) { s.pose = p; s.pt = 0; } s.v = v; return r; },
      hold(c, sc = 1) { s.held = c || null; s.hs = sc; return r; },
      look(x = 0, y = 0, sec = 1.2) { s.lx = x; s.ly = y; s.look = sec; return r; },
      land(k2 = .6) { s.sqv += (s.calm ? 4 : 9) * k2; return r; },
      update(dt, calm) {
        dt = Math.max(0, Math.min(.1, dt || 0));
        const cm = s.calm = calm == null ? calmNow() : !!calm, q = cm ? .35 : 1, bq = cm ? 0 : 1;
        s.t += dt; s.pt += dt; s.look -= dt;
        if (s.pose == 'walk') s.ph += dt * 9.5 * (cm ? .8 : 1);
        const K = 260, D = cm ? 32 : 12;
        for (let u = dt; u > 1e-6; u -= 1 / 60) { const h = Math.min(u, 1 / 60); s.sqv += (-K * s.sq - D * s.sqv) * h; s.sq = Math.max(-.5, Math.min(.8, s.sq + s.sqv * h)); }
        if (s.bk > 0) s.bk = Math.max(0, s.bk - dt);
        else if ((s.bt -= dt) <= 0) { s.bk = .15; s.bn++; s.bt = hs(s.bn, k) < .2 ? .25 : 1.8 + hs(s.bn + 50, k) * 3.2; }
        pose(T, s.pose, s.t, s.v, s.ph, q, bq);
        if (s.look > 0) { T.lx = s.lx; T.ly = s.ly; }
        const e = cm ? 1 : 1 - Math.exp(-dt * 13);
        for (const c of CH) C[c] += (T[c] - C[c]) * e;
        return r;
      },
      // the customer with its feet at (x, y), h pixels tall; o: alpha, flip, sc (a squash [sx, sy] about the feet)
      draw(ctx, x, y, h, o = {}) {
        const u = h / 200, S2 = Lk.s, sq = s.sq, sx = C.sx * (1 + .14 * sq), sy = C.sy * (1 - .2 * sq), a0 = ctx.globalAlpha, sc = (sp.sc || 1);
        const st = (p, px2 = 0, py = 0) => ctx.drawImage(p.c, p.x + px2, p.y + py, p.w, p.h);
        if (o.alpha != null) ctx.globalAlpha = a0 * o.alpha;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(u * sc * (o.flip ? -1 : 1), u * sc);
        if (!o.noShadow) { const k2 = sp.fly || sp.fish ? .6 : 1 - Math.min(.5, -C.by / 30); ctx.save(); ctx.scale(k2, k2); st(Lk.shadow); ctx.restore(); }
        const fl = sp.fly || sp.fish ? -16 + 5 * Math.sin(s.t * 2.2) * (s.calm ? 0 : 1) : 0; // the flyers and the fish hover
        ctx.translate(0, C.by + fl);
        ctx.rotate(C.rot);
        ctx.scale(sx, sy);
        const limb = (p, px2, py, a) => { ctx.save(); ctx.translate(px2, py); ctx.rotate(a); st(p); ctx.restore(); };
        const hx = 0, hy = Lk.hcy + C.hy;
        let paw = null;
        if (Lk.odd) {
          const fa = sp.fly ? Math.sin(s.t * (s.calm ? 3 : 22)) * .5 : 0, ay = sp.crab ? -70 : sp.fish ? -60 : -70, ax = sp.crab ? 40 : sp.fish ? 30 : 10;
          if (sp.fly) { limb(Lk.arm[0], -ax, ay, fa); limb(Lk.arm[1], ax, ay, -fa); }
          st(Lk.body);
          if (!sp.fly) { const wl = sp.crab ? Math.min(1.2, C.al * .5) : C.al * .4, wr = sp.crab ? Math.min(1.2, C.ar * .5) : C.ar * .4; limb(Lk.arm[0], -ax, ay, wl); limb(Lk.arm[1], ax, ay, -wr); if (sp.crab) paw = [ax + Math.sin(wr) * 40 + 8, ay - Math.cos(wr) * 40]; else paw = [ax + 22, ay + 4]; }
          else { ctx.save(); ctx.translate(0, hy); ctx.rotate(C.hr); st(Lk.head); ctx.restore(); paw = [26, -70]; }
        } else {
          if (Lk.tail) limb(Lk.tail, 16, -46, -.5 + C.tl);
          limb(Lk.leg[0], -12, -40, C.l0); limb(Lk.leg[1], 12, -40, C.l1);
          st(Lk.body);
          const sh = sp.bird ? 25 : 24;
          limb(Lk.arm[0], -sh, -84, C.al);
          // the head: ears behind, the head, the muzzle a little ahead of the turn
          ctx.save(); ctx.translate(hx, -94); ctx.rotate(C.hr); ctx.translate(0, hy + 94);
          st(Lk.back, C.lx * -1.2, 0); st(Lk.head); st(Lk.muz, C.lx * 3.2, C.ly * 1.6 + (sp.beak && C.mo > .3 ? -1 : 0));
          ctx.restore();
          limb(Lk.arm[1], sh, -84, -C.ar);
          paw = [sh + Math.sin(C.ar) * 36, -84 + Math.cos(C.ar) * 36];
        }
        // the face, drawn as shapes
        {
          ctx.save();
          if (Lk.odd && !sp.fly) ctx.translate(0, Lk.hcy); else { ctx.translate(0, -94); ctx.rotate(C.hr); ctx.translate(0, hy + 94); }
          face(ctx, Lk, C, s);
          ctx.restore();
        }
        if (s.held && paw) { const hsz = 58 * s.hs; ctx.drawImage(s.held, paw[0] - hsz / 2, paw[1] - hsz * .8, hsz, hsz); }
        ctx.restore();
        ctx.globalAlpha = a0;
      },
    };
    return r;
  }
  // eyes and mouth in head units (the head's middle at 0, 0)
  function face(x, Lk, C, s) {
    const sp = Lk.sp, hw = Lk.odd && !sp.fly ? 38 : Lk.hw, top = sp.e == 'frog';
    const ex = sp.discs ? 16 : sp.crab ? 15 : top ? 20 : sp.long ? 15 : hw * .4, ey = sp.crab ? -40 : top ? -Lk.hh + 2 : sp.fish ? -8 : sp.long ? -10 : -4;
    const er = sp.discs ? 6.6 : top ? 5.6 : 5.2, dx = C.lx * 2.6, dy = C.ly * 1.8;
    const blink = s.bk > 0 ? 1 - .92 * Math.sin(Math.PI * (1 - s.bk / .15)) : 1, open = C.eo;
    if (sp.crab) { x.strokeStyle = css('r2'); x.lineWidth = 5; x.lineCap = 'round'; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * 13, -24); x.lineTo(d * ex, ey + 4); x.stroke(); E(x, d * ex, ey, 8.4, 8.4, 'w'); } }
    if (top || sp.fish) for (const d of [-1, 1]) E(x, d * ex, ey, er + 3.6, er + 3.6, 'w');
    x.fillStyle = css('k'); x.strokeStyle = css('k'); x.lineWidth = 3; x.lineCap = 'round';
    for (const d of [-1, 1]) {
      const cx = d * ex + dx, cy = ey + dy;
      if (open < 0) { x.beginPath(); x.arc(cx, cy + 2.4, er * .92, Math.PI * 1.12, Math.PI * 1.88); x.stroke(); }
      else { x.beginPath(); x.ellipse(cx, cy, er, Math.max(.5, er * 1.12 * blink * Math.min(1, open)), 0, 0, TAU); x.fill(); if (blink > .5) { x.fillStyle = css('w'); x.beginPath(); x.arc(cx - er * .32, cy - er * .4, er * .34, 0, TAU); x.fill(); x.fillStyle = css('k'); } }
    }
    if (C.mo < -.2 && !sp.fly && !sp.fish && !sp.crab) { x.lineWidth = 2.4; for (const d of [-1, 1]) { x.beginPath(); x.moveTo(d * (ex - 5) + dx, ey - er - 6.4 + dy); x.lineTo(d * (ex + 5) + dx, ey - er - 4.6 + dy); x.stroke(); } }
    // the mouth: mo -1 a little frown, 0 a smile, 1 open wide
    const mo = C.mo, mx2 = dx * 1.2, my = (sp.beak ? (sp.beak == 'duck' ? 19 : 18) : sp.snout ? 24 : sp.trunk ? 6 : sp.long ? 27 : sp.wide ? 12 : sp.crab ? -12 : sp.fish ? 12 : sp.fly ? 9 : sp.shell ? 14 : 17) + dy * .6;
    const mw = sp.wide ? 20 : sp.crab ? 9 : sp.beak ? 5 : sp.trunk ? 0 : 7.5;
    if (sp.trunk) { if (mo > .3) { x.fillStyle = css('r3'); x.beginPath(); x.ellipse(mx2 + 14, 22, 5 * mo, 6 * mo, 0, 0, TAU); x.fill(); } return; }
    x.lineWidth = 2.6;
    if (mo > .3) {
      const h = (sp.beak ? 6 : 9) * mo;
      x.fillStyle = css(sp.beak ? 'o3' : 'r3'); x.beginPath(); x.moveTo(mx2 - mw, my); x.quadraticCurveTo(mx2, my + h * 2.1, mx2 + mw, my); x.quadraticCurveTo(mx2, my + 1.6, mx2 - mw, my); x.fill();
      if (!sp.beak && h > 5) { x.fillStyle = css('p2'); x.beginPath(); x.ellipse(mx2, my + h * .78, mw * .5, h * .34, 0, 0, TAU); x.fill(); }
    } else if (!sp.beak) { x.beginPath(); const c = mo < 0 ? -3.4 * -mo : 5.4; x.moveTo(mx2 - mw, my + (mo < 0 ? 2 : 0)); x.quadraticCurveTo(mx2, my + c + (mo < 0 ? 2 : 0), mx2 + mw, my + (mo < 0 ? 2 : 0)); x.stroke(); }
  }
  SNART.rig = rig;
  SNART.SP = SP;
  // a customer's picture: the animal from the middle up, waving or smiling. o: pose, t (seconds into it), bg (a role: a round patch)
  SNART.portrait = (c, who, k = 0, o = {}) => {
    const x = c.getContext && c.getContext('2d');
    if (!x) return;
    const w = c.width, h = c.height, r = rig(who, k, h * 1.5);
    x.clearRect(0, 0, w, h);
    if (o.bg) { x.fillStyle = css(o.bg); x.beginPath(); x.arc(w / 2, h / 2, Math.min(w, h) / 2, 0, TAU); x.fill(); x.save(); x.beginPath(); x.arc(w / 2, h / 2, Math.min(w, h) / 2, 0, TAU); x.clip(); }
    r.set(o.pose || 'idle');
    for (let i = 0; i < 20; i++) r.update(.05, false);
    if (o.pose == 'wave' || o.pose == 'happy') r.update(o.t || .12, false);
    const odd = r.Lk.odd, H = h * (o.full ? .92 : odd ? 1.25 : 1.55);
    r.draw(x, w / 2, o.full ? h * .97 : odd ? h * 1.1 : h * 1.62, H, { noShadow: !o.full });
    if (o.bg) x.restore();
  };
})();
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
/* ---------- Snack Stand, HERO-SNACK-PLAY (owner decision 2026-12-05, Snack Stand gameplay; the full design: docs/PROGRESS.md) ----------
   In the snackart part (tools/build.py PARTS: 65[c-f]-snack-*.js), loaded with the Game Room. snNew (65-game-snack.js) calls snPlayNew
   when given a help level (o.as): a day opened from the menu always gives one; without one (the chef's taste test, older engine checks)
   a day keeps the old rules.
   - Every customer has a patience heart, in Calm too (one customer at a time) and in Busy (two or three at once). An empty heart: the
     customer leaves sad. A wrong plate, a customer who left and a wrong change (the first try of a payment) each cost a smile; with no
     smiles left the stand closes early and the day is not passed. The fail card shows each mistake in pictures: who, what they asked
     for, what they got (the wrong food ringed, the missing food dashed), an empty heart, or the coins given against the change.
   - Skills: reading an order and counting it (Pre-K to K: the pictures, one by one); counting and adding (1st and 2nd: a numeral, then
     sums like 2+3 on one picture); money (2nd from the fifth place, 3rd to 6th always: give the change, and from
     the fourth place they pay with bigger coins); times (3rd from the fifth place, 4th-6th: 2x3); remembering (from some places the
     order hides part way through the customer's patience: tap the customer to see it again, which costs a little patience); choosing
     who to serve first (Busy); counting to five with pictures only for Pre-K and K.
   - The places are the levels, in the menu's order (SN_PLACES). Patience (snPF: SN_PF by mode, grade band, help level and place) is set
     with tools/snack-bots.js --calib (the young-child bot: about 95% of first-place days passed with Most help down to about 55% on the
     last in Calm, never rising place to place, for every grade band and help level; Busy is the harder way to the same stars).
   - Stars (S.snack.sk bits): 1 the stand open to the end, 2 few mistakes (SN_AS clean), 4 fast service (4 of 5 served with their
     heart at least half full). S.snack.stars keeps the best count of old and new rules, so no save loses a star. Best coins in a day
     per place (S.snack.bd).
   - Help levels No / Little / Some / Most (SN_AS: smiles, the patience factor, ticks on counted food, when an order hides, what a
     look costs) default from the grade (Most help Pre-K to 2nd, Little 3rd, No help 4th-6th) and move a step after 2 failed days in
     a row at a place (S.snack.asu, asf), back after a three-star day. */

/* ---- words: the new sentences wait for the owner (SNACK_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?snackwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (snW2Preview, as rlW2Preview in 63d-rally-play.js). */
var SNACK_W2 = true; // owner approved 2026-12-07 (all 15 Snack Stand words)
const SNACK_W2T = {
  failTitle: 'The stand closed early',
  wrong: 'Wrong snack', slow: 'Waited too long', change: 'Wrong change',
  whyWrong: 'Look at every picture before you tap Serve.',
  whySlow: 'Be quick! Watch the hearts.',
  whyChange: 'Count up from the price to what they paid.',
  starOpen: 'Open to the end', starClean: 'Few mistakes', starFast: 'Fast service',
  peek: 'Tap me to see my order again!',
  sad: 'Oh no! I waited too long.',
  smiles: 'Smiles left',
  best: 'Best day here!',
  whyList: 'What went wrong',
};
function snW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]snackwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && snW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) SNACK_W2 = true; } catch (e) {}
const snW = k => (SNACK_W2 ? SNACK_W2T[k] : '');

/* ---- grade bands and help levels (0 No help ... 3 Most help) ----
   lives: smiles (mistakes that close the stand); pat: patience (share); clean: mistakes allowed for the star; tick: ticks on a counted
   food (a numeral, a sum or a product) as it goes on the plate; hide: the share of the patience added before an order hides (null:
   never); peek: the share of the patience a look costs */
const snGrade = () => (typeof S == 'undefined' || S.grade == null ? 0 : +S.grade || 0);
const snGv = (g = snGrade()) => (g <= 2 ? 0 : g == 3 ? 1 : 2);
const snAsBase = () => { const g = snGrade(); return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const snAsLevel = (r = snPeek()) => Math.max(0, Math.min(3, snAsBase() + snNum(r.asu, 0, 3)));
const SN_AS = [
  { lives: 3, pat: .8, clean: 0, tick: 0, hide: 0, peek: .25 },
  { lives: 4, pat: .87, clean: 0, tick: 0, hide: .1, peek: .2 },
  { lives: 4, pat: .94, clean: 1, tick: 1, hide: .2, peek: .15 },
  { lives: 5, pat: 1, clean: 1, tick: 1, hide: null, peek: .1 },
];
/* SN_HIDE[gv][L]: when an order hides (0: never), as a share of the customer's patience, before the help's own; it shows at least
   1.5 s and 0.5 s for each picture, and an order that would hide in the last second of the heart never hides */
const SN_HIDE = [[0, 0, 0, 0, .7, .65, .6, .55], [0, 0, .7, .65, .6, .55, .55, .5], [0, .7, .65, .6, .55, .5, .5, .45]];
/* patience: SN_PF[mode][band][as][L], a share of SN_PT for each mode (0 Calm, 1 Busy with three at the counter as on a tablet, 2 Busy
   with two as on a phone), grade band (snBand: Pre-K, K, 1st, 2nd, 3rd,
   4th-6th), help level and place; set with the young-child bot of tools/snack-bots.js (--calib, 500 days a cell): at each band's own help
   level Calm falls from about 95% of first-place days passed to about 55% on the last (Pre-K to 2nd, Most help), 88% to 45% (3rd,
   Little help), 85% to 40% (4th-6th, No help); Busy is the harder way to the same stars (85% to 40%, 80% to 35%, 78% to 32%). Every
   other help level starts from its band's row and is lowered only where a place would be easier than the one before (never rising) */
const SN_PF = [
  [ // calm
    [[2.01, 1.118, 0.962, 1.02, 0.975, 0.899, 0.697, 0.689], [2.01, 1.118, 0.962, 1.002, 0.975, 0.975, 0.892, 0.93], [2.01, 1.118, 0.962, 1.02, 0.975, 0.979, 0.892, 0.93], [2.01, 1.118, 0.962, 1.02, 0.975, 0.979, 0.892, 0.93]],
    [[1.473, 1.015, 0.848, 0.911, 0.852, 0.784, 0.613, 0.612], [1.473, 1.015, 0.848, 0.893, 0.852, 0.838, 0.774, 0.799], [1.473, 1.015, 0.848, 0.917, 0.852, 0.848, 0.774, 0.806], [1.473, 1.015, 0.848, 0.93, 0.852, 0.848, 0.774, 0.806]],
    [[0.823, 0.587, 0.528, 0.561, 0.527, 0.492, 0.44, 0.44], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.507], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.51], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.511]],
    [[0.766, 0.601, 0.557, 0.561, 0.598, 0.594, 0.56, 0.594], [0.766, 0.601, 0.584, 0.561, 0.558, 0.582, 0.584, 0.594], [0.766, 0.601, 0.584, 0.561, 0.598, 0.594, 0.584, 0.594], [0.766, 0.601, 0.584, 0.561, 0.598, 0.594, 0.584, 0.594]],
    [[0.803, 0.665, 0.65, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.665, 0.65, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.665, 0.632, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.601, 0.576, 0.629, 0.615, 0.639, 0.572, 0.567]],
    [[1, 0.793, 0.733, 0.752, 0.711, 0.73, 0.641, 0.638], [1, 0.793, 0.709, 0.752, 0.711, 0.709, 0.641, 0.638], [1, 0.762, 0.656, 0.752, 0.711, 0.73, 0.637, 0.638], [0.823, 0.607, 0.495, 0.574, 0.497, 0.523, 0.519, 0.52]],
  ],
  [ // busy
    [[1.887, 1.885, 1.744, 1.877, 1.67, 1.502, 1.169, 1.28], [1.887, 1.945, 1.936, 1.877, 1.67, 1.502, 1.246, 1.345], [1.887, 1.912, 1.936, 1.877, 1.67, 1.502, 1.246, 1.344], [1.887, 1.945, 1.936, 1.877, 1.67, 1.502, 1.246, 1.345]],
    [[1.644, 1.561, 1.451, 1.644, 1.488, 1.299, 1.017, 1.083], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.15, 1.177], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.152, 1.177], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.152, 1.177]],
    [[1.051, 0.734, 0.711, 0.782, 0.797, 0.699, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652]],
    [[0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937]],
    [[0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 1.026, 1.028], [0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 1.026, 1.028], [0.984, 0.893, 0.873, 1.025, 1.013, 1.11, 1.026, 1.028], [0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 0.993, 1.028]],
    [[1.003, 1.036, 1.1, 1.314, 1.284, 1.241, 1.193, 1.25], [1.003, 1.036, 1.1, 1.314, 1.284, 1.241, 1.193, 1.25], [1.003, 0.969, 1.087, 1.305, 1.284, 1.241, 1.193, 1.25], [1.003, 0.878, 0.967, 1.022, 1.015, 1.023, 0.989, 1.039]],
  ],
  [ // busy2
    [[1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.251, 1.164], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253]],
    [[1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.1], [1.569, 1.617, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102], [1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102], [1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102]],
    [[0.984, 0.783, 0.72, 0.777, 0.783, 0.736, 0.692, 0.671], [0.984, 0.783, 0.745, 0.777, 0.796, 0.76, 0.692, 0.696], [0.984, 0.783, 0.745, 0.777, 0.796, 0.778, 0.692, 0.696], [0.984, 0.783, 0.745, 0.777, 0.796, 0.778, 0.692, 0.696]],
    [[0.922, 0.795, 0.794, 0.845, 0.883, 0.961, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.941, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.961, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.961, 0.931, 0.894]],
    [[0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.998, 0.941, 1.02, 1.029, 1.124, 0.946, 0.988]],
    [[1.109, 1.179, 1.123, 1.263, 1.244, 1.223, 1.211, 1.208], [1.109, 1.179, 1.123, 1.263, 1.244, 1.223, 1.211, 1.208], [1.109, 1.063, 1.123, 1.263, 1.215, 1.223, 1.211, 1.208], [1.109, 0.976, 1.081, 1.079, 1.041, 0.977, 0.986, 1.049]],
  ],
];
const snBand = (g = snGrade()) => Math.max(0, Math.min(5, g + 1));
const snPF = (b, as, L, m) => SN_PF[m][b][as][L] * SN_AS[as].pat;
const SN_PT = [5, 2.4]; // a customer's patience before snPF (s): 5 and 2.4 for each thing to put on the plate (more to count, cook or think)
// owner decision 2026-12-15: play-test round 1 (Pre-K to 1st: customers left 10-15 s after a 5 s spoken order): patience x this by band
const SN_YNG = [2, 2, 1.6, 1.3, 1, 1];
const SN_BUSY = .55; // Busy: patience x (1 + this for each other place at the counter): two or three customers wait at once
const SN_FAST = [.5, .8]; // the fast-service star: 80% of the customers served with their heart at least half full

/* ---- the math in the orders, by grade (-1 Pre-K ... 6) and place (L) ----
   fm: how a count shows ('pic' the pictures one by one, 'num' a numeral, 'sum' a+b, 'mul' a x b); max: the most of one food;
   cap: the most pictures in such an order (Pre-K and K: 5, counting to five); p: the share of orders that ask for several of one food; ch: the share of customers who pay with a bigger coin (give the change; the
   others pay just right); big: they pay with a bigger coin still, sometimes */
function snMathOf(g, L) {
  const fm = g <= 0 ? ['pic'] : g == 1 ? (L >= 4 ? ['num', 'sum'] : L >= 1 ? ['num'] : ['pic']) : g == 2 ? (L >= 2 ? ['num', 'sum', 'sum'] : ['num']) :
    g == 3 ? (L >= 4 ? ['sum', 'mul'] : ['sum']) : ['sum', 'mul', 'mul'];
  const max = g <= 0 ? Math.min(4, 2 + (L >> 1)) : g == 1 ? Math.min(6, 3 + (L >> 1)) : Math.min(8, 4 + (L >> 1));
  const ch = g == 2 ? (L >= 4 ? .3 + (L - 4) * .1 : 0) : g == 3 ? .35 + L * .06 : g >= 4 ? .5 + L * .06 : 0;
  return { fm, max, cap: g <= 0 ? 5 : 8, p: Math.min(.7, .2 + L * .07), ch, big: g >= 4 && L >= 3 };
}
const SN_MXST = ['ice', 'juice', 'treat'];
// one customer's order, made to count: several of one food (shown as the grade's math), the price and what they pay with
function snPlayMath(c, rnd, N) {
  const M = N.M;
  const plain = !(c.chef || c.any || c.steps || c.req || c.guest);
  if (plain && !c.group && rnd() < M.p) {
    const ids = [...new Set(c.order)].filter(id => SN_MXST.includes(SN_ING[id][1]) && id != 'icecube');
    if (ids.length) {
      const id = snPick(rnd, ids), rest = c.order.filter(x => x !== id), room = Math.min(M.max, M.cap - rest.length);
      let k = 2 + Math.floor(rnd() * Math.max(1, room - 1));
      if (M.fm.includes('mul') && rnd() < .5) k = [4, 6, 8].filter(v => v <= room).pop() || k;
      if (k >= 2 && k <= room) c.order = rest.concat(Array(k).fill(id));
    }
  }
  // the counts: every food asked for more than once (not the bread of a sandwich, not its fillings)
  const n = {};
  for (const id of c.order) n[id] = (n[id] || 0) + 1;
  const mx = {};
  for (const id in n) {
    if (!plain || n[id] < 2 || SN_ING[id][1] == 'sand') continue;
    let f = snPick(rnd, M.fm);
    if (f == 'mul' && ![4, 6, 8].includes(n[id])) f = M.fm.includes('sum') ? 'sum' : 'num';
    if (f == 'pic') continue;
    if (f == 'num') mx[id] = String(n[id]);
    else if (f == 'sum') { const a = 1 + Math.floor(rnd() * (n[id] - 1)); mx[id] = a + '+' + (n[id] - a); }
    else { const a = n[id] == 4 ? 2 : n[id] == 6 ? snPick(rnd, [2, 3]) : snPick(rnd, [2, 4]); mx[id] = a + '×' + n[id] / a; }
  }
  if (Object.keys(mx).length) { c.mx = mx; if (!N.A.tick) c.nt = 1; }
  c.price = snPrice(c.order);
  c.paid = snPaid(c.price);
  if (M.big && rnd() < .5) c.paid = [10, 20, 50].find(v => v > c.paid) || c.paid;
  if (M.ch && rnd() >= M.ch) c.noch = 1; // pays just right: no change to give
}
// how long a customer waits (s): their order's work at this place, grade band and help level (Busy: more at the counter at once)
function snPlayPat(st, c) {
  const N = st.np;
  let w = c.order.length + c.order.filter(x => x == 'pancake').length * 1.5 + (c.steps ? 1 : 0) + (c.req ? 1 : 0);
  for (const k in c.mx || {}) w += /×/.test(c.mx[k]) ? 2 : /\+/.test(c.mx[k]) ? 1.5 : .5;
  const busy = st.mode == 'busy', f = snPF(N.band, N.as, N.L, busy ? (st.slots >= 3 ? 1 : 2) : 0) * (busy ? 1 + SN_BUSY * (st.slots - 1) : 1);
  return Math.round((SN_PT[0] + SN_PT[1] * w) * f * SN_YNG[N.band] * 10) / 10;
}
function snPlayHideAt(N, c) {
  const h = SN_HIDE[N.gv][N.L];
  if (!h || N.A.hide == null || c.chef) return 0;
  const t = Math.max(1.5 + .5 * snCells(c).length, (h + N.A.hide) * c.pat);
  return t < c.pat - 1 ? Math.round(t * 10) / 10 : 0;
}
// the day by these rules (snNew calls it with o.as): o.grade (else S.grade)
function snPlayNew(st, o) {
  const g = o.grade != null ? +o.grade : snGrade(), as = snNum(o.as, 0, 3), A = SN_AS[as];
  const L = Math.max(0, SN_PLACES.findIndex(p => p.id === st.place)), M = snMathOf(g, L);
  const N = (st.np = { as, gv: snGv(g), band: snBand(g), g, L, A, M, lives: A.lives, miss: 0, mk: [], fast: 0, fail: 0, peeks: 0 });
  const rnd = snRng((st.seed * 13 + 5) >>> 0);
  if (M.ch) st.till = true;
  for (const c of st.list) {
    snPlayMath(c, rnd, N);
    c.pat = snPlayPat(st, c);
    c.hideAt = snPlayHideAt(N, c);
  }
  return st;
}
// is this customer's order hidden now (remember it, or tap the customer to look again)?
const snPlayHid = (st, c) => !!(st.np && c.hideAt && c.state == 'wait' && !c.hold && st.clock - c.came - (c.hq || 0) > c.hideAt && !(c.pk > st.clock));
// each step (snStep): hearts empty while nobody is paying; an empty heart sends the customer away sad; orders hide
function snPlayStep(st, dt) {
  if (st.pay) return;
  for (const c of st.at) {
    if (c.state != 'wait') continue;
    if (c.hold) { c.hq = (c.hq || 0) + dt; continue; } // the order is still being said (snHoldEnd, 65-game-snack.js)
    c.pat = Math.max(0, c.pat - dt);
    const h = snPlayHid(st, c);
    if (h !== !!c.hid) { c.hid = h; st.ev.push(['hide', c]); }
    if (!c.pat) {
      c.state = 'sad';
      c.leave = st.clock + 1.6;
      st.ev.push(['sad', c]);
      snPlayMiss(st, 'slow', c);
      if (st.done) return;
    }
  }
}
// a mistake costs a smile; with none left the stand closes early (the day is not passed)
function snPlayMiss(st, k, c, x = {}) {
  const N = st.np;
  N.miss++;
  N.mk.push(Object.assign({ k, who: c.who, i: c.i, order: c.order.slice(), mx: c.mx || null, any: c.any ? 1 : 0, steps: c.steps ? 1 : 0 }, x));
  st.combo = 0;
  st.ev.push(['miss', k]);
  if (N.miss >= N.lives) {
    N.fail = 1;
    st.done = true;
    st.pay = null;
    st.ev.push(['closed']);
  }
}
// a wrong plate: a smile, and the customer's heart drops; the order shows again for a moment. Play-test round 2 ("Almost!" then
// "I waited too long" half a second later): after a wrong plate at least SN_RETRY s are left (never more than the whole heart):
// the 2.6 s the try-again note shows, then time to put a thing on the plate and serve again
const SN_RETRY = 5;
function snPlayWrong(st, c, d) {
  snPlayMiss(st, 'wrong', c, { plate: st.plate.slice(), missing: d.missing.slice(), extra: d.extra.slice() });
  c.pat = Math.max(Math.min(c.patMax, SN_RETRY), c.pat - c.patMax * .25);
  c.pk = st.clock + 2.5;
}
// a right plate: fast service when the heart is at least half full
function snPlayOk(st, c) {
  if (c.pat >= c.patMax * SN_FAST[0]) st.np.fast++;
}
// tap a customer whose order is hidden: it shows again for a moment and costs a little patience; true when it did
function snPlayPeek(st, i) {
  const c = st.at[i];
  if (!c || !snPlayHid(st, c)) return false;
  c.pk = st.clock + 2.5;
  c.pat = Math.max(.5, c.pat - c.patMax * st.np.A.peek);
  c.hid = false;
  st.np.peeks++;
  return true;
}
// the bubble's cells for an order that counts (c.mx): a counted food is one cell with its numeral, sum or product; the rest as before
function snPlayCells(c) {
  const out = [], mx = c.mx || {};
  for (const id of c.order) {
    if (mx[id]) {
      const e = out.find(x => x.id == id);
      if (e) e.n++;
      else out.push({ id, n: 1, mx: mx[id], nt: c.nt ? 1 : 0 });
    } else if (c.group) {
      const e = out.find(x => x.id == id && x.cnt);
      if (e) e.n++;
      else out.push({ id, n: 1, cnt: 1 });
    } else out.push({ id, n: 1 });
  }
  return out;
}
// the stars a day earns by these rules (bits: 1 open to the end, 2 few mistakes, 4 fast service)
function snRate(st) {
  const N = st.np;
  if (!N || !st.done || N.fail) return 0;
  return 1 | (N.miss <= N.A.clean ? 2 : 0) | (N.fast >= Math.ceil(st.n * SN_FAST[1]) ? 4 : 0);
}
const snBits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);

/* ---- the save (snS calls it): sk {place: bits}, bd {place: best coins in a day}, asu (Auto's step up, 0-3), asf {c: place, n} ---- */
function snPlayS(r) {
  const ok = k => SN_PLACES.some(p => p.id === k);
  for (const f of ['sk', 'bd']) {
    const o = snObj(r[f]);
    r[f] = {};
    for (const k in o) { const v = snNum(o[k], 0, f == 'sk' ? 7 : 1e6); if (ok(k) && v) r[f][k] = v; }
  }
  if (snNum(r.asu, 0, 3)) r.asu = snNum(r.asu, 0, 3); else delete r.asu;
  const f = snObj(r.asf);
  if (ok(f.c) && snNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: snNum(f.n, 1, 9) }; else delete r.asf;
}
// Auto after a day: two failed days in a row at a place step the help up; a three-star day steps it back down (never below the
// grade's own level)
function snAsNote(r, st) {
  let u = snNum(r.asu, 0, 3);
  if (st.np.fail) {
    const f = snObj(r.asf), n = f.c == st.place ? snNum(f.n, 0, 9) + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.place, n };
  } else {
    delete r.asf;
    if (snBits(snRate(st)) == 3) u--;
  }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}
// the end of a day by these rules: the stars (kept as bits and as the best count), the best day, Auto. -> {bits, stars, best}
function snPlayDone(r, st) {
  const bits = snRate(st), pid = st.place, stars = snBits(bits);
  r.sk[pid] = (r.sk[pid] || 0) | bits;
  if (!st.np.fail && typeof xgRun == 'function') xgRun('snack', bits); // HERO-XGAME: daily challenges
  r.stars[pid] = Math.max(snNum(r.stars[pid], 0, 3), snBits(r.sk[pid]));
  const best = !st.np.fail && st.coins > (r.bd[pid] || 0) && !!r.bd[pid];
  if (!st.np.fail) r.bd[pid] = Math.max(r.bd[pid] || 0, st.coins);
  snAsNote(r, st);
  return { bits, stars, best };
}

/* ---- the screen (65-game-snack.js calls these only for a day by these rules, st.np) ----
   The smiles in the scene's info row (one lost for each mistake, with a little shake), the patience heart under every customer,
   an order that hides (a bubble of question cards: tap the customer to see it again), a customer who leaves sad (an empty heart),
   and the end card: the three stars' reasons on a day passed; on a day not passed (or a day with mistakes) the mistakes in pictures. */
// a smile face (64 x 64): yellow and smiling, or grey and flat once it is lost
const snSmileArt = on => ghC(33, 34, 26, on ? 'y2' : 'e2') + ghC(31, 32, 25, on ? 'y' : 'e1') + ghE(22, 22, 8, 5, 'w', on ? .5 : .3, -30) +
  ghC(23, 30, 3.6, 'k') + ghC(39, 30, 3.6, 'k') + (on ? ghL('M20 41Q31 52 42 41', 'k', 4) + ghC(17, 39, 4, 'p', .45) + ghC(45, 39, 4, 'p', .45) : ghL('M22 45H40', 'k2', 4));
const snSmileSVG = on => `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${snSmileArt(on)}</svg>`;
function snPlayHud() {
  const st = SN && SN.st, N = st && st.np, box = document.querySelector('#sn .sn-info');
  if (!N || !box) return;
  let e = document.getElementById('snsmiles');
  if (!e) {
    e = document.createElement('span');
    e.id = 'snsmiles';
    e.className = 'sn-smiles';
    box.insertBefore(e, box.firstChild);
  }
  const left = Math.max(0, N.lives - N.miss);
  if (SNACK_W2) { e.setAttribute('role', 'img'); e.setAttribute('aria-label', `${snW('smiles')}: ${left}`); } else e.setAttribute('aria-hidden', 'true');
  e.innerHTML = Array.from({ length: N.lives }, (_, i) => `<i class="${i < left ? 'on' : 'off'}">${snSmileSVG(i < left)}</i>`).join('');
}
// a mistake, a sad customer or an order that hid (snTick): the smiles again, a shake for the one just lost; the first hidden order
// of a day says how to see it again (with the words)
function snPlayEv(k, c) {
  const st = SN && SN.st;
  if (!st || !st.np) return;
  if (k == 'miss') {
    snPlayHud();
    const e = document.querySelectorAll('#snsmiles i.off');
    const last = e[0];
    if (last) { last.classList.remove('lost'); void last.offsetWidth; last.classList.add('lost'); }
    if (typeof JFX != 'undefined') JFX.buzz(40);
  } else if (k == 'sad') {
    SFX.wrong();
    if (SNACK_W2) snMsg(snW('sad'), 1800, 'try');
  } else if (k == 'hide' && c && c.hid && !st.np.toldPeek) {
    st.np.toldPeek = 1;
    if (SNACK_W2) snMsg(snW('peek'), 2600);
  }
}
// a tap on a customer whose order is hidden: it shows again for a moment (and costs a little patience); true when it did
function snPlayTap(i) {
  const st = SN.st;
  if (!snPlayPeek(st, i)) return false;
  SFX.pop(1);
  st.sel = i;
  snLine();
  snPlate();
  if (S.voice) say(snSayC(st.at[i]));
  return true;
}
// the bubble of a hidden order: one question card for each picture, an eye on the first
const snPlayHidHTML = c => `<div class="sn-bub hid n${snCells(c).length}">${snCells(c).map((x, j) => `<span class="sn-oi ask">${j ? '' : ico('eye', 28)}<em class="sn-n">?</em></span>`).join('')}</div>`;
// the bubble of a customer who waited too long: an empty heart
const snPlaySadHTML = () => `<div class="sn-bub yum sad"><span class="sn-hx">${ico('heart', 26)}</span></div>`; // (the words, if on: the message line)

// ---- the end card's pictures ----
const snMini = (id, cls = '') => `<span class="sn-mi${cls ? ' ' + cls : ''}">${snPic(id)}</span>`;
// an order as small pictures: up to four of a food one by one (Pre-K and K count them), more (or a count the order showed as a
// number, a sum or a product) as one picture with that number, sum or product
function snMiniOrder(order, mx) {
  const n = {};
  for (const id of order) n[id] = (n[id] || 0) + 1;
  return Object.keys(n).map(id => (n[id] <= 4 && !(mx && mx[id]) ? snMini(id).repeat(n[id]) : `<span class="sn-mi">${snPic(id)}<em>${esc(mx && mx[id] || String(n[id]))}</em></span>`)).join('');
}
const snCoinArt = (v, cls = '') => `<span class="sn-mc${cls ? ' ' + cls : ''}"><svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ghC(33, 33, 25, 'y3')}` +
  `${ghC(31, 31, 24, 'y2')}${ghC(30, 30, 20, 'y')}${ghE(22, 21, 7, 4, 'y1', .9, -35)}</svg><b>${v}</b></span>`;
// one mistake: who, what they asked for, then what went wrong (the plate with the wrong food ringed and the missing food dashed; the
// empty heart and the clock; the change given against the change that was right)
function snMissRow(m) {
  const W = SNACK_W2, k = m.k;
  let what = '';
  if (k == 'wrong') {
    const extra = m.extra.slice(), plate = m.plate.map(id => { const j = extra.indexOf(id); if (j < 0) return snMini(id, 'ok'); extra.splice(j, 1); return snMini(id, 'x'); });
    what = `<span class="sn-wp">${plate.join('')}${m.missing.map(id => snMini(id, 'm')).join('')}</span>`;
  } else if (k == 'slow') what = `<span class="sn-wp"><span class="sn-hx">${ico('heart', 28)}</span>${ico('clock', 28)}</span>`;
  else what = `<span class="sn-wp">${snCoinArt(m.paid)}<b>&minus;</b>${snCoinArt(m.price)}<b>=</b>${snCoinArt(m.change, 'ok')}${snCoinArt(m.sum, 'x')}</span>`;
  return `<li class="sn-wr sn-w-${k}"><span class="sn-wa">${picArt(m.who, '100%')}</span><span class="sn-wo">${m.any ? snMini(m.order[0]) : snMiniOrder(m.order, m.mx)}</span>` +
    `<span class="sn-war" aria-hidden="true">${ico('arrow-right', 22)}</span>${what}${W ? `<span class="sn-wt">${esc(snW(k))}</span>` : ''}</li>`;
}
// the end card's own part (snFinish: extra): on a day passed, the three stars' reasons; with mistakes, the last three in pictures
function snPlayCard(st) {
  const N = st.np, bits = snRate(st), W = SNACK_W2, fail = !!N.fail;
  const badge = (on, ic, num, k) => `<li class="sn-pb${on ? ' on' : ''}"><span class="sn-pi">${ico(on ? 'star' : ic, 28)}${ico(ic, 28)}${num ? `<b>${num}</b>` : ''}</span>${W ? `<span>${esc(snW(k))}</span>` : ''}</li>`;
  let h = `<div class="sn-play${fail ? ' fail' : ''}">`;
  if (!fail) h += `<ul class="sn-pbs"${W ? '' : ' aria-hidden="true"'}>${badge(bits & 1, 'home', '', 'starOpen')}${badge(bits & 2, 'check-circle', String(N.miss), 'starClean')}` +
    `${badge(bits & 4, 'timer', `${N.fast}/${st.served}`, 'starFast')}</ul>`;
  if (N.mk.length && (fail || !(bits & 2))) {
    const show = N.mk.slice(-3);
    h += `<ul class="sn-why" ${W ? `role="img" aria-label="${esc(snW('whyList'))}"` : 'aria-hidden="true"'}>${show.map(snMissRow).join('')}</ul>`;
  }
  return h + '</div>';
}
// the end of a day by these rules (snFinish): the stars, best and Auto saved; the card's title, stars, tag and lines
function snPlayEnd(r, st) {
  const res = snPlayDone(r, st), N = st.np, W = SNACK_W2, fail = !!N.fail;
  const k = ['wrong', 'slow', 'change'].map(x => [x, N.mk.filter(m => m.k == x).length]).sort((a, b) => b[1] - a[1])[0];
  const why = k[1] ? (W ? snW('why' + k[0][0].toUpperCase() + k[0].slice(1)) : k[0] == 'wrong' ? 'Tip: look at every picture in the bubble before you tap Serve.' : '') : '';
  return Object.assign(res, { fail, why, title: fail ? (W ? snW('failTitle') : 'So close!') : 'Closed for today!', tag: res.best ? (W ? snW('best') : '') : '' });
}

var SNACKART_VER='v232'; // last line: the whole file ran (checked by dataReady() before the app starts)
