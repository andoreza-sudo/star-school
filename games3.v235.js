/* Whistlestop games3 v235. BUILT by tools/build.py from 60-game-blocks.css, 60-blocks.js, 61-bb-gl.js, 61b-bb-hero.js, 61c-bb-animals.js, 61d-bb-play.js: never edit by hand.
   index.html v235 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v235.js. */
(function(){var s=document.createElement('style');s.id='css-games3';s.textContent="/* Block Builder (G-01; src/js/60-blocks.js). Goes into games3.<VER>.js with the game (G-BB2). Tokens only.\n   Play screen: the scene, then the tool bar and the palette under it (portrait) or beside it (landscape).\n   HERO-BB: every button 64 px and up, the picture first; the camera's buttons are round ones on the scene; the sky (a gradient, a\n   soft sun, drifting clouds, the night) is markup behind the canvases, moved by the browser (transform and opacity only). */\n.bb-wrap{flex:1;display:flex;flex-direction:column;min-height:0;gap:var(--s-2);padding:0 var(--s-2) var(--s-2)}\n.bb-cv{flex:1;position:relative;min-height:160px;border-radius:var(--r-card);overflow:hidden;background:var(--sc-sky);box-shadow:inset 0 0 0 2px var(--line)}\n.bb-cv canvas{display:block;width:100%;height:100%;touch-action:none;-webkit-user-select:none;user-select:none}\n/* G-BB2: the 3D scene under the 2D canvas (which takes the touches and draws outlines and effects over it) */\n.bb-cv #bbgl{position:absolute;inset:0;pointer-events:none}\n.bb-cv #bbgl[hidden]{display:none}\n.bb-cv [id=\"bbc\"]{position:relative}\n.bb-side{flex:none;display:flex;flex-direction:column;gap:var(--s-2);min-height:0;min-width:0}\n.bb-bar{display:flex;flex-direction:column;gap:var(--s-1)}\n.bb-row{display:flex;gap:var(--s-1);align-items:stretch}\n.bb-tb{flex:1 1 0;min-width:64px;min-height:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;\n  padding:4px 2px;border:0;border-radius:var(--r-btn);background:var(--surface);color:var(--ink);box-shadow:0 3px 0 var(--line),inset 0 0 0 2px var(--line);\n  font:inherit;font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;line-height:1.1;cursor:pointer;transition:transform var(--t-fast) var(--ease)}\n.bb-tb span{white-space:nowrap}\n.bb-tb .ic{width:32px;height:32px;flex:none}\n.bb-tb:active{transform:translateY(2px)}\n.bb-tb[aria-pressed=\"true\"]{background:var(--brand-tint);color:var(--brand-shade);box-shadow:inset 0 0 0 3px var(--brand),0 3px 0 var(--brand-shade)}\n.bb-tb[aria-disabled=\"true\"]{color:var(--ink-3)}\n.bb-flip .ic{transform:scaleX(-1)}\n#bbboom[aria-pressed=\"true\"]{background:var(--try-tint);color:var(--try-ink);box-shadow:inset 0 0 0 3px var(--try),0 3px 0 var(--try-ink)}\n.bb-seg{flex:1 1 0;display:flex;gap:2px;padding:3px;border-radius:var(--r-btn);background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.bb-seg .bb-tb{min-height:64px;background:transparent;box-shadow:none}\n.bb-seg .bb-tb[aria-pressed=\"true\"]{background:var(--surface);color:var(--brand-shade);box-shadow:inset 0 0 0 3px var(--brand),0 2px 0 var(--brand-shade)}\n/* the palette: groups with a heading, scrolls; soft fades show there is more on a side */\n.bb-pal{position:relative;flex:none;min-height:0;min-width:0}\n.bb-pal[hidden]{display:none}\n.bb-ps{display:flex;gap:var(--s-3);overflow-x:auto;overflow-y:hidden;padding:6px var(--s-1) 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}\n.bb-ps::-webkit-scrollbar{display:none}\n.bb-grp{flex:none;display:flex;flex-direction:column;gap:2px}\n.bb-gh{font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;color:var(--ink-2);padding-left:4px;white-space:nowrap}\n.bb-gb{display:flex;gap:var(--s-1)}\n.bb-k{flex:none;position:relative;width:84px;min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:0;padding:4px 2px 6px;\n  border:0;border-radius:var(--r-btn);background:var(--surface);color:var(--ink);box-shadow:0 3px 0 var(--line),inset 0 0 0 2px var(--line);\n  font:inherit;font-size:var(--fs-2);font-weight:700;line-height:1.05;cursor:pointer;transition:transform var(--t-fast) var(--ease)}\n.bb-k canvas{width:60px;height:60px;flex:none}\n.bb-kn{display:flex;align-items:center;justify-content:center;gap:2px;text-align:center;min-height:26px}\n.bb-kl{color:var(--ink-2)}\n.bb-kl .ic{width:16px;height:16px;flex:none}\n.bb-k[aria-pressed=\"true\"]{background:var(--brand-tint);color:var(--brand-shade);box-shadow:inset 0 0 0 3px var(--brand),0 3px 0 var(--brand-shade);transform:translateY(-2px)}\n.bb-k.lock canvas{opacity:.35}\n.bb-k.hint{box-shadow:inset 0 0 0 4px var(--try),0 3px 0 var(--try-ink);animation:bb-hint .6s var(--ease) 3}\n@keyframes bb-hint{50%{transform:translateY(-6px) scale(1.06)}}\n.bb-pal::before,.bb-pal::after{content:\"\";position:absolute;z-index:1;pointer-events:none;opacity:0;transition:opacity var(--t)}\n.bb-pal::before{left:0;top:0;bottom:0;width:28px;background:linear-gradient(90deg,var(--paper),transparent)}\n.bb-pal::after{right:0;top:0;bottom:0;width:28px;background:linear-gradient(270deg,var(--paper),transparent)}\n.bb-pal.vert::before{right:0;bottom:auto;width:auto;height:28px;background:linear-gradient(180deg,var(--paper),transparent)}\n.bb-pal.vert::after{left:0;top:auto;width:auto;height:28px;background:linear-gradient(0deg,var(--paper),transparent)}\n.bb-pal.can-a::before,.bb-pal.can-b::after{opacity:1}\n/* messages inside the scene, under the top bar (never over Pause or the progress chip) */\n.bb-msg{position:absolute;left:50%;top:var(--s-2);z-index:2;display:flex;align-items:center;gap:var(--s-2);max-width:calc(100% - 16px);\n  padding:6px 14px 6px 6px;border-radius:var(--r-pill);background:var(--surface);color:var(--ink);box-shadow:var(--shadow),inset 0 0 0 2px var(--line);\n  font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;line-height:1.25;pointer-events:none;opacity:0;transform:translate(-50%,-8px);\n  transition:opacity var(--t) var(--ease),transform var(--t) var(--ease)}\n.bb-msg.on{opacity:1;transform:translate(-50%,0)}\n.bb-mi{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--brand);color:var(--surface)}\n.bb-msg.try{color:var(--try-ink)}.bb-msg.try .bb-mi{background:var(--try);color:var(--try-ink)}\n.bb-msg.good{color:var(--good-ink)}.bb-msg.good .bb-mi{background:var(--good)}\n.bb-tip{position:absolute;left:50%;bottom:var(--s-2);z-index:2;max-width:calc(100% - 16px);padding:6px 14px;border-radius:var(--r-pill);\n  background:var(--ink);color:var(--surface);font-size:var(--fs-2);line-height:1.3;text-align:center;pointer-events:none;opacity:0;\n  transform:translate(-50%,8px);transition:opacity var(--t) var(--ease),transform var(--t) var(--ease)}\n.bb-tip.on{opacity:.92;transform:translate(-50%,0)}\n.gh-top .bb-prog b{white-space:nowrap}\n/* landscape (tablets, phones on their side): the tools and the palette in a column beside the scene */\n@media (min-aspect-ratio:5/4) and (min-width:640px){\n  .bb-wrap{flex-direction:row}\n  .bb-side{width:322px}\n  .bb-pal{flex:1}\n  .bb-ps{flex-direction:column;height:100%;overflow-x:hidden;overflow-y:auto;padding:2px 2px 6px}\n  .bb-gb{display:grid;grid-template-columns:repeat(3,1fr)}\n  .bb-k{width:auto}\n}\n/* sheets: Clear area, More, delete a world, pick a world */\n.bb-sheet h2{margin:var(--s-2) 0;font-size:var(--fs-5)}\n.bb-sheet h3{margin:var(--s-4) 0 var(--s-2);font-size:var(--fs-4)}\n.bb-sheet p{margin:0 0 var(--s-3);color:var(--ink-2)}\n.bb-sheet .acts{display:flex;flex-direction:column;gap:var(--s-2);margin-top:var(--s-4)}\n.bb-mts{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--s-2);margin-bottom:var(--s-3)}\n.bb-mt{min-height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:0;border-radius:var(--r-btn);\n  background:var(--surface);color:var(--ink);box-shadow:0 3px 0 var(--line),inset 0 0 0 2px var(--line);font:inherit;font-size:var(--fs-2);font-weight:700;cursor:pointer}\n.bb-mt[aria-pressed=\"true\"]{background:var(--brand-tint);color:var(--brand-shade);box-shadow:inset 0 0 0 3px var(--brand),0 3px 0 var(--brand-shade)}\n.bb-goals{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:var(--s-1)}\n.bb-goals li{display:flex;align-items:center;gap:var(--s-2);min-height:40px;font-size:var(--fs-2);color:var(--ink-2);text-align:left}\n.bb-goals li .ic{flex:none;color:var(--ink-3)}\n.bb-goals li.on{color:var(--good-ink)}.bb-goals li.on .ic{color:var(--good)}\n/* the menu */\n.bb-menu{padding-top:var(--s-1)}\n.bb-sec{margin:0 0 var(--s-5)}\n.bb-sec h2{display:flex;align-items:center;gap:var(--s-2);margin:var(--s-2) 0 var(--s-1);font-size:var(--fs-5)}\n.bb-sec h2 .ic{flex:none;color:var(--es)}\n.bb-sc{margin-left:auto;display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-3);color:var(--ink-2)}\n.bb-lead{margin:0 0 var(--s-3);font-size:var(--fs-2);color:var(--ink-2)}\n.bb-bpg{display:flex;gap:var(--s-2);overflow-x:auto;margin:0 -14px;padding:6px 14px 8px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}\n.bb-bpg .bb-bp{flex:none;width:118px}\n.bb-bp{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:148px;padding:var(--s-2) var(--s-1);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);box-shadow:0 4px 0 var(--line),inset 0 0 0 2px var(--line);font:inherit;cursor:pointer;text-align:center}\n.bb-bp.done{background:var(--es-tint)}\n.bb-bp.lock{background:var(--surface-2);color:var(--ink-3)}\n.bb-bpic{position:relative;display:grid;place-items:center;width:100%;height:66px}\n.bb-bp.lock canvas{opacity:.35}\n.bb-lk{position:absolute;inset:0;display:grid;place-items:center;color:var(--ink-2)}\n.bb-bpic canvas{width:88px;height:66px}\n.bb-bpn{font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;line-height:1.2}\n.bb-bps{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:var(--fs-2);color:var(--ink-2)}\n.bb-bpl{font-size:var(--fs-2);line-height:1.2}\n.bb-wl{display:flex;flex-direction:column;gap:var(--s-2)}\n.bb-wrow{display:flex;gap:var(--s-2);align-items:center}\n.bb-w{flex:1;min-width:0;display:flex;align-items:center;gap:var(--s-3);min-height:88px;padding:var(--s-2);border:0;border-radius:var(--r-card);background:var(--surface);\n  color:var(--ink);box-shadow:0 4px 0 var(--line),inset 0 0 0 2px var(--line);font:inherit;text-align:left;cursor:pointer}\n.bb-wpic{flex:none;display:grid;place-items:center;width:110px;height:75px;border-radius:var(--r-btn);background:linear-gradient(var(--sc-sky-1),var(--sc-sky))}\n.bb-wpic canvas{width:110px;height:75px}\n.bb-plus{color:var(--es)}\n.bb-wi{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;font-size:var(--fs-2);color:var(--ink-2)}\n.bb-wi b{font-family:var(--font-display);font-size:var(--fs-4);color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.bb-wg{display:inline-flex;align-items:center;gap:4px}\n.bb-go{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--es);color:var(--surface)}\n.bb-how ul{list-style:none;margin:0;padding:0;display:grid;gap:var(--s-2)}\n.bb-how li{display:flex;align-items:center;gap:var(--s-3);font-size:var(--fs-2);color:var(--ink-2)}\n.bb-how li .ic{flex:none;color:var(--es)}\n@media (min-width:860px){.bb-how ul{grid-template-columns:1fr 1fr}}\n\n/* P6-01: the palette scrolls and clips, so a block's focus ring sits inside its button */\n.bb-k:focus-visible{outline-offset:-4px}\n\n/* G-01b: the task of a build in the scene (bottom left): its kind, what to do, and for a picture or a fix the picture (tap: bigger) */\n.bb-task{position:absolute;left:var(--s-2);bottom:var(--s-2);z-index:2;display:flex;align-items:flex-end;gap:var(--s-2);max-width:calc(100% - 16px);pointer-events:none}\n.bb-tt{margin:0;display:flex;flex-direction:column;gap:2px;max-width:260px;padding:6px 12px 8px;border-radius:var(--r-card);background:var(--surface);color:var(--ink);\n  box-shadow:var(--shadow),inset 0 0 0 2px var(--line);font-size:var(--fs-2);line-height:1.25}\n.bb-tm{display:inline-flex;align-items:center;gap:4px;font-family:var(--font-display);font-weight:700;color:var(--es-shade)}\n.bb-tm .ic{flex:none;color:var(--es)}\n.bb-tpic{pointer-events:auto;flex:none;display:grid;place-items:center;width:96px;height:76px;padding:2px;border:0;border-radius:var(--r-card);\n  background:var(--surface);box-shadow:var(--shadow),inset 0 0 0 3px var(--es);cursor:pointer;transform-origin:0 100%;transition:transform var(--t) var(--ease)}\n.bb-tpic canvas{width:100%;height:100%}\n.bb-tpic[aria-pressed=\"true\"]{transform:scale(1.9)}\n@media (max-width:420px){.bb-tt{max-width:200px}}\n/* the menu: the next goal line, chapters, the day's build, the gallery */\n.bb-goal{display:flex;align-items:center;gap:var(--s-3);margin:var(--s-2) 0 var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font-size:var(--fs-3);line-height:1.3;box-shadow:inset 0 0 0 2px var(--es-tint),0 4px 0 var(--ledge-soft)}\n.bb-gi{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--es-tint);color:var(--es-shade)}\n.bb-sep{display:inline-block;width:var(--s-2)}\n.bb-chap{margin:0 0 var(--s-3);padding:var(--s-2) 0 0;border-radius:var(--r-card)}\n.bb-chh{display:flex;align-items:center;gap:var(--s-2);margin:0 0 2px;padding:var(--s-1) var(--s-2);border-radius:var(--r-btn);background:var(--sc-green);color:var(--ink);font-size:var(--fs-3)}\n.s-beach .bb-chh{background:var(--sc-sand)}.s-snow .bb-chh{background:var(--sc-sea)}.s-sky .bb-chh{background:var(--sc-peach)}\n.bb-chap.lock .bb-chh{background:var(--surface-2)}\n.bb-chi{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--surface);color:var(--es-shade)}\n.bb-cht{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.2}\n.bb-cht b{font-family:var(--font-display);font-size:var(--fs-4)}\n.bb-cht span{font-size:var(--fs-2);font-weight:400;color:var(--ink-2)}\n.bb-chn{flex:none;display:inline-flex;align-items:center;gap:4px;font-family:var(--font-display);font-size:var(--fs-3)}\n.bb-bm{display:inline-flex;align-items:center;gap:3px;font-size:var(--fs-2);color:var(--es-shade);font-weight:700}\n.bb-bm .ic{flex:none}\n.bb-bp.lock .bb-bm{color:var(--ink-3)}\n.bb-bpg .bb-bp{min-height:170px}\n.bb-w.lock{background:var(--surface-2);color:var(--ink-3)}\n.bb-w.lock canvas{opacity:.35}\n.bb-wpic{position:relative}\n.bb-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--s-2)}\n.bb-gc{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:120px;padding:var(--s-2);border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);\n  box-shadow:0 4px 0 var(--line),inset 0 0 0 2px var(--line);font:inherit;cursor:pointer}\n.bb-gpic{display:grid;place-items:center;width:100%;aspect-ratio:22/15;border-radius:var(--r-btn);background:linear-gradient(var(--sc-sky-1),var(--sc-sky))}\n.bb-gpic canvas{width:100%;height:100%}\n.bb-gcn{font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;line-height:1.2;text-align:center}\n.bb-gbig canvas{display:block;width:100%;max-width:600px;aspect-ratio:3/2;margin:0 auto;border-radius:var(--r-card);background:linear-gradient(var(--sc-sky-1),var(--sc-sky))}\n.bb-gn{font-family:var(--font-body);font-size:var(--fs-2);font-weight:400;color:var(--ink-2);margin-left:var(--s-2)}\n.bb-alldone{display:flex;align-items:center;gap:var(--s-2);color:var(--good-ink)}\n.bb-sheet .btn.wide{margin-top:var(--s-2)}\n/* the end card: the child's build (or the trophy) as its picture */\n.gh-epic>.bb-epic{display:block;width:100%;height:100%;object-fit:contain}\n.gh-epic>.bb-etro{display:block;height:100%;margin:0 auto}\n/* G-BB3: a goal in More reads itself aloud; the big projects with a dot a step; the project in the scene (bottom left, a tap reads it) */\n.bb-gl{flex:1;display:flex;align-items:center;gap:var(--s-2);min-height:48px;padding:4px var(--s-2);border:0;border-radius:var(--r-btn);background:var(--surface-2);\n  color:var(--ink-2);font:inherit;font-size:var(--fs-2);line-height:1.25;text-align:left;cursor:pointer}\n.bb-gl>span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}\n.bb-gl .ic{flex:none;color:var(--ink-3)}\n.bb-gl.on{color:var(--good-ink)}.bb-gl.on .ic{color:var(--good)}\n.bb-pjr b{font-family:var(--font-display);color:var(--ink)}\n.bb-pjd{display:flex;gap:4px}\n.bb-pjd i{width:12px;height:12px;border-radius:50%;background:var(--line)}\n.bb-pjd i.on{background:var(--good)}\n.bb-pjd i.now{background:var(--surface);box-shadow:inset 0 0 0 3px var(--es)}\n.bb-pj{position:absolute;left:var(--s-2);bottom:var(--s-2);z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-height:48px;max-width:min(300px,calc(100% - 16px));\n  padding:6px 12px 8px;border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);box-shadow:var(--shadow),inset 0 0 0 2px var(--es-tint);\n  font:inherit;font-size:var(--fs-2);line-height:1.25;text-align:left;cursor:pointer}\n.bb-pj[hidden]{display:none}\n.bb-pjh{display:flex;align-items:center;gap:4px;font-family:var(--font-display);font-weight:700}\n.bb-pjh .ic{flex:none;color:var(--es)}\n.bb-pjn{margin-left:4px;color:var(--es-shade)}\n.bb-pjt{color:var(--ink-2)}\n@media (max-width:420px){.bb-pj{max-width:210px}.bb-pjh b{font-size:var(--fs-2)}}\n/* G-MOVES (v188): Bea's mirror build card under each chapter; her face on the end card */\n.bb-boss{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-3);width:100%;min-height:72px;margin-top:var(--s-1);\n  padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.bb-boss:active{transform:translateY(3px)}\n.bb-boss.lock{opacity:.75}\n.bb-bface{display:block;width:60px;height:60px}\n.bb-bt{display:flex;flex-direction:column;min-width:0}\n.bb-bt small{font-size:var(--fs-2);font-weight:700;color:var(--ink-2)}\n.bb-epic2{display:grid;place-items:center;width:100%;height:100%}\n.bb-epic2 .gh-face{height:90%;width:auto}\n\n/* HERO-BB-PLAY: a challenge (61d-bb-play.js). The task card bottom left with the two skill stars to aim for (the gem, the block\n   count); the big Go! button bottom right; the why of a failed test as a picture card at the top; the blocks-left chip turns\n   red when it is empty and wobbles (the shared .sad) when a tap finds none. The challenge menu's cards carry the same two marks, lit when won. */\n.bb-cst{display:flex;gap:6px;margin-top:2px}\n.bb-cst i,.bb-cxg,.bb-csr span{position:relative;display:inline-flex;align-items:center;gap:2px;font-style:normal;opacity:.45}\n.bb-cst i.on,.bb-cxg.on,.bb-csr span.on{opacity:1}\n.bb-csti{width:28px;height:28px}\n.bb-cst b,.bb-csr b{font-family:var(--font-display);font-size:var(--fs-2);color:var(--ink)}\n.bb-cxi{width:18px;height:18px}\n.bb-cxg{opacity:.4}\n.bb-cv .btn.bb-cgo{position:absolute;right:var(--s-2);bottom:var(--s-2);z-index:3;display:inline-flex;align-items:center;justify-content:center;gap:6px;\n  min-width:132px;min-height:72px;padding:0 var(--s-4);border:0;border-radius:var(--r-btn);font-family:var(--font-display);font-size:var(--fs-4);font-weight:700}\n.bb-cv .bb-cgo .ic{width:30px;height:30px}\n.bb-cgo[aria-disabled=\"true\"]{opacity:.6}\n.bb-why{position:absolute;left:50%;top:var(--s-2);z-index:3;display:flex;align-items:center;gap:var(--s-2);max-width:calc(100% - 176px);padding:6px 12px;\n  border-radius:var(--r-card);background:var(--surface);color:var(--ink);box-shadow:var(--shadow),inset 0 0 0 3px var(--danger);transform:translateX(-50%);\n  font-size:var(--fs-2);line-height:1.25;pointer-events:none}\n.bb-why[hidden]{display:none}\n.bb-whyi{flex:none;width:140px;height:105px}\n.bb-cleft.none{background:var(--try-tint);color:var(--try-ink);box-shadow:inset 0 0 0 3px var(--danger)}\n.bb-csr{display:flex;justify-content:center;gap:var(--s-3);margin:var(--s-1) 0}\n.bb-csr span{width:48px;height:48px;justify-content:center;border-radius:50%;background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.bb-csr span.on{background:var(--good-tint);box-shadow:inset 0 0 0 3px var(--good)}\n.bb-csr .ic{color:var(--good-ink)}\n.bb-csri{width:32px;height:32px}\n.bb-csr b{position:absolute;right:-6px;bottom:-6px;min-width:22px;padding:0 4px;border-radius:var(--r-pill);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line);text-align:center}\n.bb-isch .bb-msg{top:auto;bottom:96px}\n.bb-isch .bb-task{max-width:calc(100% - 156px)}\n/* HERO-BB: the sky behind the scene. Day: the chapter's two scene tokens with a deeper tone at the top, a soft sun with a slow\n   glow, five clouds. Night: a layer that fades in (stars and a moon). Nothing here moves by itself (no keyframes: DS 8.1): the\n   game's frame loop drifts the clouds and breathes the glow and the stars (BBH.skyTick, transform and opacity only), and leaves\n   them where they are in calm mode and with reduced motion. */\n.bb-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none}\n.bb-sky i,.bb-sky b{position:absolute;display:block}\n.bb-sk1{inset:0 0 30% 0;background:linear-gradient(var(--ill-blue-1),transparent);opacity:.85}\n.bb-s-lilac .bb-sk1{background:linear-gradient(var(--ill-purple-1),transparent);opacity:.6}\n.bb-s-peach .bb-sk1{background:linear-gradient(var(--ill-pink),transparent);opacity:.55}\n.bb-sun{right:5%;top:3%;width:min(30%,200px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,var(--ill-cream-1) 0 14%,var(--ill-yellow-1) 22%,transparent 66%)}\n.bb-sun b{inset:-40%;border-radius:50%;background:radial-gradient(circle,var(--ill-yellow-1),transparent 60%);opacity:.45}\n.bb-ng{inset:0;opacity:0;background:linear-gradient(var(--sc-night),var(--ill-purple-3) 60%,var(--sc-night-1))}\n.bb-st{inset:0;opacity:.85;background-image:radial-gradient(circle,var(--ill-white) 0 1.2px,transparent 1.9px),radial-gradient(circle,var(--ill-yellow-1) 0 1px,transparent 1.7px);\n  background-size:97px 83px,61px 71px;background-position:13px 9px,40px 31px}\n.bb-st2{background-size:131px 113px,89px 97px;background-position:70px 50px,20px 60px}\n.bb-moon{right:10%;top:7%;width:min(13%,80px);aspect-ratio:1;border-radius:50%;box-shadow:inset -12px 7px 0 0 var(--ill-yellow-1)}\n.bb-dk{inset:30% 0 0 0;opacity:0;background:linear-gradient(transparent,var(--ill-orange-1))}\n.bb-cl{left:-30%;top:7%;width:26%;aspect-ratio:3/1;opacity:.95;transform:translateX(330%)}\n.bb-cl b{inset:40% 0 0 0;border-radius:999px;background:linear-gradient(var(--ill-white),var(--sc-sky-1))}\n.bb-cl::before,.bb-cl::after{content:\"\";position:absolute;border-radius:50%;background:var(--ill-white)}\n.bb-cl::before{left:13%;top:16%;width:36%;height:78%}\n.bb-cl::after{left:40%;top:0;width:42%;height:100%}\n.bb-c2{top:24%;width:17%;opacity:.8;transform:translateX(160%)}\n.bb-c3{top:3%;width:20%;opacity:.85;transform:translateX(120%)}\n.bb-c4{top:38%;width:14%;opacity:.7;transform:translateX(560%)}\n.bb-c5{top:15%;width:22%;opacity:.9;transform:translateX(420%)}\n.bb-night .bb-cl{opacity:.22}\n/* HERO-BB: the camera's round buttons on the scene: turn at the left and the right edge, zoom in the bottom right corner */\n.bb-cam{position:absolute;inset:0;z-index:2;pointer-events:none}\n.bb-tb.bb-fab{position:absolute;pointer-events:auto;flex:none;width:64px;height:64px;min-width:64px;min-height:64px;padding:0;border-radius:50%;opacity:.95;\n  box-shadow:0 3px 0 var(--line),inset 0 0 0 2px var(--line)}\n.bb-fab .ic{width:30px;height:30px}\n[id=\"bbrl\"]{left:8px;top:50%;margin-top:-32px}\n[id=\"bbrr\"]{right:8px;top:50%;margin-top:-32px}\n[id=\"bbzi\"]{right:8px;bottom:80px}\n[id=\"bbzo\"]{right:8px;bottom:8px}\n.bb-isbp [id=\"bbzi\"]{top:8px;bottom:auto}\n.bb-isbp [id=\"bbzo\"]{top:80px;bottom:auto}\n/* a build's task card sits along the bottom, so its zoom buttons are in the top corner and its messages keep clear of them */\n.bb-isbp .bb-msg{left:8px;max-width:calc(100% - 96px);transform:translateY(-8px)}\n.bb-isbp .bb-msg.on{transform:none}\n\n/* HERO2: the menu, picture first (like Hill Climb's): the child's world as a big scene under its sky, one large Play button on\n   it; the next goal and the worlds as picture tiles beside it (wide screens) or under it (phones). */\n.bb-hero{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--s-2);margin:0 0 var(--s-2)}\n.bb-hpic{position:relative;height:150px;border-radius:var(--r-hero);overflow:hidden;background:var(--sc-sky);box-shadow:0 4px 0 var(--ledge-soft)}\n.bb-hpic .bb-cl{transform:none}\n.bb-hpic .bb-c1{left:4%;top:10%}.bb-hpic .bb-c2{left:30%;top:4%}.bb-hpic .bb-c3{left:62%;top:30%}.bb-hpic .bb-c4{left:-6%;top:46%}.bb-hpic .bb-c5{left:82%;top:44%}\n.bb-hsea{position:absolute;left:0;right:0;bottom:0;height:36%;background:linear-gradient(var(--ill-blue-1),var(--ill-blue));box-shadow:inset 0 3px 0 var(--sc-sea-1)}\n.bb-hpic canvas{position:absolute;left:0;top:0;width:56%;height:100%;object-fit:contain}\n.bb-hpic::after{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 2px var(--line);pointer-events:none}\n.bb-hero .bb-hpic .btn.lg{position:absolute;right:var(--s-3);top:50%;transform:translateY(-50%);flex-direction:column;gap:2px;width:calc(46% - 20px);min-width:0;min-height:96px;max-height:calc(100% - 20px);\n  padding:var(--s-2);font-size:var(--fs-4);line-height:1.1;text-align:center}\n.bb-hero .bb-hpic .btn.lg .ic{width:44px;height:44px}\n.bb-hero .bb-hpic .btn.lg:active{transform:translateY(calc(-50% + 3px))}\n.bb-hero .bb-hpic .btn.lg span{max-width:100%;overflow-wrap:break-word}\n.bb-hside{display:flex;flex-direction:column-reverse;gap:var(--s-2);min-width:0}\n.bb-hside .bb-goal{margin:0;padding:var(--s-1) var(--s-3);font-size:var(--fs-2);line-height:1.25}\n.bb-hero .bb-wl{flex-direction:row;gap:var(--s-2);overflow-x:auto;margin:0 -14px;padding:2px 14px 6px;scrollbar-width:thin;-webkit-overflow-scrolling:touch}\n.bb-hero .bb-wrow{position:relative;flex:none}\n.bb-hero .bb-w{flex-direction:column;align-items:stretch;gap:0;width:140px;min-height:0;padding:5px 5px 3px;text-align:center}\n.bb-hero .bb-w.cur{box-shadow:0 4px 0 var(--es-shade),inset 0 0 0 3px var(--es)}\n.bb-hero .bb-wpic,.bb-hero .bb-wpic canvas{width:130px;height:58px}\n.bb-hero .bb-wi{align-items:center;gap:0;line-height:1.2}\n.bb-hero .bb-wi b{max-width:100%;font-size:var(--fs-2)}\n.bb-hero .bb-wg{white-space:nowrap;line-height:1.15}\n.bb-hero .bb-w:focus-visible{outline-offset:-4px}\n.bb-hero .bb-wg .ic{width:14px;height:14px}\n.bb-hero .bb-new .bb-wi span{display:none}\n.bb-hero .bb-del{position:absolute;right:-6px;top:-8px;background:none;box-shadow:none}\n.bb-hero .btn.bb-del .ic{box-sizing:border-box;width:38px;height:38px;padding:8px;border-radius:50%;background:var(--surface);box-shadow:0 2px 0 var(--line),inset 0 0 0 2px var(--line)}\n.bb-hero+.bb-sec h2{margin-top:0}\n@media (min-width:700px){\n  .bb-hero{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:stretch}\n  .bb-hpic{height:auto;min-height:176px}\n  .bb-hero .bb-hpic .btn.lg{font-size:var(--fs-5);min-height:128px}\n  .bb-hside{flex-direction:column;justify-content:space-between}\n  .bb-hero .bb-wl{margin:0;padding:2px 2px 6px}\n}\n/* HERO2: on a phone the camera's four buttons stood down the scene's right edge. There they are one row along its bottom: turn\n   in the two corners, zoom between them; the cards that sat in that corner (a build's task, a world's project, the tip) sit above */\n@media (max-width:520px){\n  [id=\"bbrl\"],[id=\"bbrr\"],[id=\"bbzi\"],[id=\"bbzo\"],.bb-isbp [id=\"bbzi\"],.bb-isbp [id=\"bbzo\"]{top:auto;bottom:8px;margin-top:0}\n  [id=\"bbzo\"],.bb-isbp [id=\"bbzo\"]{left:calc(50% - 68px);right:auto}\n  [id=\"bbzi\"],.bb-isbp [id=\"bbzi\"]{left:calc(50% + 4px);right:auto}\n  .bb-task,.bb-pj,.bb-tip{bottom:80px}\n  .bb-isbp .bb-msg{max-width:calc(100% - 16px)}\n  /* HERO-BB-PLAY: a challenge's Go! sits above the camera row, beside the task card */\n  .bb-isch .btn.bb-cgo{bottom:80px;min-width:112px;min-height:64px}\n  .bb-isch .bb-msg{bottom:160px}\n  .bb-whyi{width:104px;height:78px}\n}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- Block Builder (isometric) ----------
   G-01 (R-02 section 3): rebuilt so a 5-year-old can build by touch and a 10-year-old has depth. The world data, the saved
   worlds and the blocks' ids are unchanged; the play screen, the camera, the tools, the blueprints, the menu and the look are new.

   Touch: a short tap builds (or breaks / stamps / lights, by the tool); one finger dragged moves the view; two fingers pinch to
   zoom; press and hold, then slide: the magnifier bubble and the place-here outline follow the finger, lifting places it (and,
   with Line / Wall / Floor / Clear area, the slide draws the shape). A Build tap on a column puts the block on top of that column
   (the "Build on the sides" switch in More puts it beside the face you touched). A Build tap never lights TNT: lighting is the Boom tool.
   Camera: Closer / Farther keep the middle of the view, Left / Right turn the island a quarter with an animation, every edge can be
   brought to the middle by dragging. It opens close up: a block's top is at least 52 CSS px wide.
   Blueprints: only the next layer is drawn as see-through blocks (the layers above are faint and cannot be tapped); a tap is matched
   to a see-through block of that layer first (under the finger, then the column the finger is on, then the nearest one), so a child
   is never told off for the app's own aim; a wrong block counts one mistake per spot and shows the right block in the palette.
   Undo and Redo restore the blocks, the progress and the mistake count together.

   Save (ROADMAP save-field table): S.bb = {worlds: [{name, d, e?, goals?, n?, kinds?}], cur, ch?, bp?}. New and optional:
   bp {blueprintId: stars} (from the old index array ch on first read, ch kept and still written for the old blueprints),
   and per world goals {goalId: 1}, half (R9: builds left half built, bbHalfSave), n (blocks built) and kinds (block ids used) for the free-build goals.
   Colours: every colour on the canvas comes from an --ill-* or --sc-* token (bbCol); nothing here is a raw colour.
   Logic that needs no screen (bbMake: camera, drawing order, hit test, targets, blueprint layers, undo) is tested in Node
   (tools/test.js "block builder G-01"); the play screen around it is blockBuilder().
   G-BB2 (R-03 B1-B3): the play screen draws in 3D with 61-bb-gl.js (bbGL, bbCam3) where WebGL works and S.bb.gl is not 0: the GL
   canvas #bbgl under #bbc, which then only takes the touches and draws the overlay (outlines, effects, the magnifier); one finger
   turns the view. This 2D drawing stays the fallback. Animals are small models (BBA, 61c-bb-animals.js: the same model in both looks); music (bbMusic); a change
   is saved after the frame that shows it (bbSaveSoon). Both files (and the CSS) go into games3.<VER>.js. */

const BW = 16, BD = 16, BH = 14;
const bbI = (x, y, z) => (z * BD + y) * BW + x;
// block ids are saved in worlds: never renumber. deco: drawn as a small picture standing on the cell, not a cube.
const BLOCKS = [null,
  { k: 'grass', n: 'Grass' }, { k: 'dirt', n: 'Dirt' }, { k: 'stone', n: 'Stone' }, { k: 'planks', n: 'Planks' }, { k: 'log', n: 'Log' },
  { k: 'leaves', n: 'Leaves', see: 1 }, { k: 'glass', n: 'Glass', see: 1 }, { k: 'brick', n: 'Brick' }, { k: 'sand', n: 'Sand' },
  { k: 'water', n: 'Water', see: 1 }, { k: 'snow', n: 'Snow' }, { k: 'wool', n: 'Pink Wool' }, { k: 'blue', n: 'Blue Wool' },
  { k: 'gold', n: 'Gold', need: 100 }, { k: 'diamond', n: 'Diamond', need: 200 }, { k: 'rainbow', n: 'Rainbow', need: 300 },
  { k: 'flower', n: 'Flower', deco: 1 }, { k: 'mush', n: 'Mushroom', deco: 1 }, { k: 'pet', n: 'My Pet', deco: 1 },
  { k: 'tnt', n: 'TNT' }, { k: 'lava', n: 'Lava', glow: 'orange' }, { k: 'lamp', n: 'Lamp', glow: 'yellow' }, { k: 'pumpkin', n: 'Pumpkin' },
  { k: 'cactus', n: 'Cactus' }, { k: 'obsidian', n: 'Obsidian' }, { k: 'ice', n: 'Ice', see: 1 },
  // G-01b: the journey's block sets (a chapter opens them) and prizes (a chapter's trophy gives them); BB_CHS says which
  { k: 'coral', n: 'Coral' }, { k: 'stripe', n: 'Beach Stripe' }, { k: 'shell', n: 'Shell', deco: 1 }, { k: 'icebrick', n: 'Ice Brick' },
  { k: 'roof', n: 'Roof Tiles' }, { k: 'pine', n: 'Pine Tree', deco: 1 }, { k: 'cloud', n: 'Cloud' }, { k: 'crystal', n: 'Crystal', glow: 'purple' },
  { k: 'starb', n: 'Star Block', glow: 'yellow' }, { k: 'flag', n: 'Flag', deco: 1 }];
const BB_TNT = 20, BB_PET = 19;
// the palette, grouped; TNT is last (R-02 M3)
const BB_GROUPS = [
  ['Nature', [1, 2, 3, 9, 10, 11, 26, 5, 6, 24, 23, 17, 18, 27, 29, 32]],
  ['Building', [4, 8, 7, 12, 13, 22, 25, 14, 15, 16, 28, 30, 31, 33, 34, 35, 36]],
  ['Special', [19, 21, 20]],
];
const BBPAL = BB_GROUPS.flatMap(g => g[1]);
const bbSolid = v => !!v && !BLOCKS[v].deco;
const bbOpaque = v => !!v && !BLOCKS[v].see && !BLOCKS[v].deco;

/* ---- colours: tokens only ---- */
const BBCOL = {};
// t: an --ill-* name ('green', 'green-1', 'ink') or 'sc:<name>' for an --sc-* scene token; '' when there is no page (tests)
function bbCol(t) {
  if (BBCOL[t] != null) return BBCOL[t];
  let v = '';
  try {
    const name = t.slice(0, 3) == 'sc:' ? '--sc-' + t.slice(3) : '--ill-' + t;
    v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  } catch (e) { v = ''; }
  return (BBCOL[t] = v);
}
function bbRgb(t) {
  const h = bbCol(t).replace('#', '');
  return h.length >= 6 ? [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)) : [128, 128, 128];
}
const bbA = (t, a) => 'rgba(' + bbRgb(t).join(',') + ',' + a + ')';

/* ---- block faces, drawn in the app's object-art style: soft volume, light from the top left (R-02 C2) ---- */
const BBT = 32, BBTP = 96, BBTEX = {}; // a face: 32 drawing units on BBTP canvas pixels (HERO-BB)
function bbCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h || w;
  return c;
}
function bbRR(x, X, Y, W, H, r) {
  x.beginPath();
  x.moveTo(X + r, Y);
  x.arcTo(X + W, Y, X + W, Y + H, r);
  x.arcTo(X + W, Y + H, X, Y + H, r);
  x.arcTo(X, Y + H, X, Y, r);
  x.arcTo(X, Y, X + W, Y, r);
  x.closePath();
}
function bbTex(k) {
  if (BBTEX[k]) return BBTEX[k];
  let x, r, TOP = 0;
  // HERO-BB: a face is drawn in 32 units on a canvas of BBTP pixels (smooth when a block is big on the screen)
  const mk = (f, isTop) => {
    const c = bbCanvas(BBTP);
    x = c.getContext('2d');
    x.scale(BBTP / BBT, BBTP / BBT);
    r = rng(k.length * 131 + k.charCodeAt(0) * 7 + 3);
    TOP = isTop ? 1 : 0;
    f();
    x.globalAlpha = 1;
    return c;
  };
  const mkTop = f => mk(f, 1);
  // a face used for the top and the sides: the same drawing, the side with its soft shade toward the ground
  const both = f => { side = mk(f, 0); top = mkTop(f, 1); };
  const fill = (t, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.fillRect(0, 0, BBT, BBT); };
  const rect = (t, X, Y, W, H, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.fillRect(X, Y, W, H); };
  const rr = (t, X, Y, W, H, rad, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); bbRR(x, X, Y, W, H, rad); x.fill(); };
  const dot = (t, X, Y, R, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); };
  const ell = (t, X, Y, rx, ry, a = 1, rot = 0) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.beginPath(); x.ellipse(X, Y, rx, ry, rot, 0, 7); x.fill(); };
  const line = (t, w, pts, a = 1) => {
    x.globalAlpha = a; x.strokeStyle = bbCol(t); x.lineWidth = w; x.lineCap = x.lineJoin = 'round';
    x.beginPath(); pts.forEach(([X, Y], i) => i ? x.lineTo(X, Y) : x.moveTo(X, Y)); x.stroke();
  };
  const poly = (t, pts, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.beginPath(); pts.forEach(([X, Y], i) => i ? x.lineTo(X, Y) : x.moveTo(X, Y)); x.closePath(); x.fill(); };
  // a soft fade of one colour down the face (from alpha a0 at y0 to a1 at y1)
  const fade = (t, y0, y1, a0, a1) => {
    const g = x.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, bbA(t, a0)); g.addColorStop(1, bbA(t, a1));
    x.globalAlpha = 1; x.fillStyle = g; x.fillRect(0, Math.min(y0, y1), BBT, Math.abs(y1 - y0));
  };
  const R = (a, b) => a + r() * (b - a);
  // the soft edge every opaque face gets (HERO-BB: clean, no grain): a light rim along the top edge and a fine line round the face;
  // a side also fades to a soft shade toward the ground, a top keeps its colour even
  const bevel = (s = 1) => {
    if (TOP) {
      x.globalAlpha = .1 * s; x.strokeStyle = bbCol('ink'); x.lineWidth = .9; x.strokeRect(.2, .2, BBT - .4, BBT - .4);
      rect('white', .7, .7, BBT - 1.4, 1, .22 * s); rect('white', .7, .7, 1, BBT - 1.4, .14 * s);
      return;
    }
    fade('ink', 12, BBT, 0, .17 * s);
    rect('white', 0, 0, BBT, 1.4, .36 * s); rect('white', 0, 1.4, BBT, 1.2, .14 * s); rect('white', 0, 0, 1.1, BBT, .12 * s);
    rect('ink', BBT - 1, 0, 1, BBT, .07 * s); rect('ink', 0, BBT - 1.1, BBT, 1.1, .1 * s);
  };
  const dirt = () => {
    fill('brown'); fade('brown-1', 0, BBT, .28, 0);
    for (const [X, Y, W, H] of [[5, 15, 5, 3], [20, 12, 6, 3.4], [11, 23, 6.5, 3.4], [24, 24, 4, 2.6], [3, 26, 3.4, 2.2]]) { rr('brown-2', X + .5, Y + .7, W, H, 1.4, .45); rr('brown-1', X, Y, W, H, 1.4, .6); }
  };
  // the top layer hanging over a side face (grass, snow): a soft wavy edge with a shade under it and a light rim
  const cap = (t, sh, hi) => {
    const sc = (dy, c, a) => {
      x.globalAlpha = a; x.fillStyle = bbCol(c); x.beginPath(); x.moveTo(0, 0); x.lineTo(32, 0); x.lineTo(32, 8 + dy);
      x.bezierCurveTo(28, 12 + dy, 24, 11.5 + dy, 21.5, 8.5 + dy); x.bezierCurveTo(19, 6 + dy, 15.5, 7 + dy, 13.5, 10 + dy);
      x.bezierCurveTo(11.5, 13 + dy, 7.5, 12 + dy, 6, 9 + dy); x.bezierCurveTo(4.5, 6.5 + dy, 1.5, 7 + dy, 0, 8.5 + dy);
      x.closePath(); x.fill();
    };
    sc(1.8, 'ink', .18); sc(.9, sh, .8); sc(0, t, 1); rect(hi, 0, 0, BBT, 2.2, .75);
  };
  const knit = (b, d, h) => {
    fill(b);
    for (let y = 2; y < 32; y += 6) for (let X = 2; X < 32; X += 6) line(d, 1.4, [[X, y], [X + 3, y + 3.5], [X + 6, y]], .55);
    for (let i = 0; i < 5; i++) dot(h, R(4, 28), R(4, 28), 1.3, .6);
  };
  let top, side;
  switch (k) {
    case 'grass':
      top = mkTop(() => {
        fill('green'); fade('green-1', 0, BBT, .16, 0);
        for (const [X, Y] of [[9, 11], [23, 20]]) { line('green-2', 1.3, [[X - 1.6, Y - 2.4], [X, Y], [X + 1.8, Y - 2.2]], .42); line('green-1', 1.1, [[X - .2, Y - 3], [X, Y]], .7); }
        bevel(.8);
      });
      side = mk(() => { dirt(); cap('green', 'green-2', 'green-1'); bevel(); });
      break;
    case 'dirt': both(() => { dirt(); bevel(); }); break;
    case 'stone':
      both(() => {
        fill('grey');
        poly('grey-1', [[0, 0], [19, 0], [14, 11], [0, 14]], .55); poly('grey-2', [[32, 13], [32, 32], [13, 32], [18, 21]], .3);
        poly('grey-1', [[19, 0], [32, 0], [32, 13], [14, 11]], .22);
        line('grey-2', 1.1, [[14, 11], [18, 21], [13, 32]], .5); line('grey-2', 1.1, [[0, 14], [14, 11], [19, 0]], .4); line('grey-2', 1, [[18, 21], [32, 13]], .35);
        bevel(.7);
      });
      break;
    case 'planks':
      both(() => {
        fill('tan'); fade('tan-1', 0, BBT, .35, 0);
        for (const [y, j] of [[0, 20], [10.67, 9], [21.33, 24]]) {
          rect('tan-1', 0, y + .9, BBT, 1.1, .7); rect('tan-3', 0, y + 9.7, BBT, 1.1, .7); rect('tan-3', j, y + 1, 1, 8.7, .5);
          line('tan-2', .9, [[j > 16 ? 3 : 18, y + 5.4], [j > 16 ? 13 : 28, y + 5.8]], .45);
          dot('tan-3', j - 2.2, y + 3, .8, .7); dot('tan-3', j + 3.2, y + 3, .8, .7);
        }
        bevel(.8);
      });
      break;
    case 'log':
      side = mk(() => {
        fill('brown'); fade('brown-1', 0, BBT, .22, 0);
        for (const [X, y0, y1] of [[5, 0, 32], [11.5, 4, 22], [17, 12, 32], [23, 0, 18], [28, 8, 32]]) { line('brown-2', 2.2, [[X, y0], [X + .6, (y0 + y1) / 2], [X, y1]], .55); line('brown-1', .8, [[X + 1.7, y0 + 1], [X + 2, y1 - 1]], .35); }
        bevel();
      });
      top = mkTop(() => {
        fill('brown-2'); dot('tan', 16, 16, 13.4);
        x.globalAlpha = .75; x.strokeStyle = bbCol('tan-2'); x.lineWidth = 1.3;
        for (const q of [4.5, 8.5, 11.6]) { x.beginPath(); x.arc(16, 16, q, 0, 7); x.stroke(); }
        dot('tan-3', 16, 16, 1.6); ell('tan-1', 11, 10.5, 4, 2.4, .5, -.6); bevel(.5);
      });
      break;
    case 'leaves':
      both(() => {
        fill('green');
        for (const [X, Y, q] of [[7, 8, 8], [24, 6, 7], [16, 18, 9], [28, 24, 7], [5, 26, 7]]) { dot('green-2', X + 1.2, Y + 1.6, q, .5); dot('green', X, Y, q, 1); ell('green-1', X - q * .25, Y - q * .3, q * .55, q * .4, .5, -.5); }
        for (const [X, Y] of [[13, 5], [22, 15], [9, 17], [20, 28], [29, 12]]) ell('green-2', X, Y, 1.6, .9, .6, .7);
        if (!TOP) fade('ink', 14, BBT, 0, .14);
      });
      break;
    case 'glass':
      both(() => {
        fill('aqua-1', .35);
        x.globalAlpha = .95; x.strokeStyle = bbCol('white'); x.lineWidth = 3; x.strokeRect(1.5, 1.5, 29, 29);
        line('white', 2, [[7, 21], [15, 13]], .8); line('white', 2, [[11, 25], [21, 15]], .55);
      });
      break;
    case 'brick':
      both(() => {
        fill('cream-2');
        for (let row = 0; row < 4; row++) for (let c = -1; c < 3; c++) {
          const X = c * 16 + (row % 2) * 8 + 1, Y = row * 8 + 1;
          rr('red-2', X, Y, 14.5, 6.6, 2); rr('red', X, Y, 13.6, 5.8, 2); rect('red-1', X + 2, Y + 1, 8, 1.2, .55);
        }
        bevel(.6);
      });
      break;
    case 'sand':
      both(() => {
        fill('tan-1'); fade('cream', 0, BBT, .4, 0);
        line('tan', 1.2, [[4, 11], [8, 9.4], [12, 11], [16, 9.4]], .6); line('tan', 1.2, [[15, 23], [19, 21.4], [23, 23], [27, 21.4]], .6);
        for (const [X, Y] of [[24, 8], [8, 20], [27, 28], [5, 28], [19, 15]]) dot('tan', X, Y, .9, .7);
        bevel(.7);
      });
      break;
    case 'water':
      both(() => {
        fill('blue', .7); fade('blue-1', 0, BBT, .35, 0);
        for (const [X, Y] of [[5, 9], [19, 6], [11, 20], [23, 24]]) line('blue-1', 1.5, [[X, Y], [X + 2.5, Y - 1.6], [X + 5, Y]], .8);
        dot('white', 9, 7, 1.1, .5);
      });
      break;
    case 'snow':
      top = mkTop(() => { fill('white'); fade('white-2', 0, BBT, 0, .35); dot('blue-1', 24, 9, .8, .45); dot('blue-1', 9, 23, .7, .4); bevel(.5); });
      side = mk(() => { dirt(); cap('white', 'white-3', 'white'); bevel(); });
      break;
    case 'wool': both(() => { knit('pink', 'pink-2', 'pink-1'); bevel(); }); break;
    case 'blue': both(() => { knit('blue', 'blue-2', 'blue-1'); bevel(); }); break;
    case 'gold':
      both(() => {
        fill('yellow');
        x.globalAlpha = .7; x.fillStyle = bbCol('yellow-1'); x.beginPath(); x.moveTo(4, 0); x.lineTo(14, 0); x.lineTo(0, 14); x.lineTo(0, 4); x.fill();
        x.beginPath(); x.moveTo(20, 0); x.lineTo(24, 0); x.lineTo(0, 24); x.lineTo(0, 20); x.fill();
        x.globalAlpha = 1; x.strokeStyle = bbCol('yellow-2'); x.lineWidth = 2.5; x.strokeRect(1.25, 1.25, 29.5, 29.5);
        dot('white', 23, 9, 1.6, .9);
      });
      break;
    case 'diamond':
      both(() => {
        fill('aqua');
        for (const [a, b, c, t, al] of [[[0, 0], [16, 0], [0, 16], 'aqua-1', .7], [[32, 32], [16, 32], [32, 16], 'aqua-2', .6], [[16, 0], [32, 0], [16, 16], 'aqua-1', .35]]) {
          x.globalAlpha = al; x.fillStyle = bbCol(t); x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...c); x.fill();
        }
        dot('white', 9, 9, 1.8, .9); dot('white', 22, 20, 1.3, .8);
        bevel(.6);
      });
      break;
    case 'rainbow':
      both(() => {
        ['red', 'orange', 'yellow', 'green', 'blue', 'purple'].forEach((t, i) => rect(t, 0, i * 32 / 6, BBT, 32 / 6 + .5));
        rect('white', 0, 0, BBT, 12, .18); bevel(.6);
      });
      break;
    case 'tnt': // an original "boom box": a red crate with a lightning mark and a fuse (not the famous striped block)
      side = mk(() => {
        fill('red-2'); rr('red', 3, 3, 26, 26, 5); rr('red-1', 5, 5, 22, 3, 1.5, .5);
        const bolt = [[18, 5], [9, 17], [15, 17], [12, 27], [23, 13], [17, 13], [20, 5]];
        for (const [t, d] of [['yellow-2', 1], ['yellow', 0]]) {
          x.globalAlpha = 1; x.fillStyle = bbCol(t); x.beginPath(); bolt.forEach(([X, Y], i) => i ? x.lineTo(X + d, Y + d) : x.moveTo(X + d, Y + d)); x.fill();
        }
      });
      top = mkTop(() => {
        fill('red-2'); rr('red', 3, 3, 26, 26, 5); dot('cream', 16, 16, 6.5);
        line('ink-2', 2.6, [[16, 16], [19, 12], [16, 9], [20, 6]]); dot('yellow', 21, 5.5, 2.8); dot('orange', 21, 5.5, 1.3);
      });
      break;
    case 'lava':
      both(() => {
        fill('orange-2');
        for (let i = 0; i < 8; i++) dot('orange', R(3, 29), R(3, 29), R(3.5, 6));
        for (let i = 0; i < 7; i++) dot('yellow', R(3, 29), R(3, 29), R(1.4, 2.6), .9);
        for (let i = 0; i < 4; i++) dot('red-2', R(3, 29), R(3, 29), 1.4, .5);
      });
      break;
    case 'lamp':
      both(() => {
        fill('yellow-2');
        const g = x.createRadialGradient(16, 16, 2, 16, 16, 15);
        g.addColorStop(0, bbCol('yellow-1')); g.addColorStop(1, bbCol('yellow'));
        x.globalAlpha = 1; x.fillStyle = g; x.fillRect(3, 3, 26, 26);
        x.strokeStyle = bbCol('brown-2'); x.lineWidth = 3; x.strokeRect(1.5, 1.5, 29, 29);
        rect('brown-2', 15, 3, 2, 26, .45); rect('brown-2', 3, 15, 26, 2, .45);
      });
      break;
    case 'pumpkin':
      side = mk(() => {
        fill('orange');
        for (const X of [7, 15, 23]) rr('orange-2', X, 0, 2.6, BBT, 1.3, .7);
        for (const X of [3, 11, 19, 27]) rect('orange-1', X, 2, 1.6, 26, .5);
        bevel();
      });
      top = mkTop(() => { fill('orange'); dot('orange-2', 16, 16, 9, .35); rr('green-2', 13.5, 11, 5, 9, 2); ell('green', 22, 15, 4.5, 2.6); bevel(); });
      break;
    case 'cactus':
      side = mk(() => {
        fill('green');
        for (const X of [4, 12, 20, 28]) rr('green-2', X - 1.2, 0, 2.4, BBT, 1.2, .8);
        for (const X of [8, 16, 24]) rect('green-1', X - .8, 0, 1.6, BBT, .6);
        for (let i = 0; i < 8; i++) dot('cream-1', R(3, 29), R(3, 29), .9);
      });
      top = mkTop(() => { fill('green-2'); dot('green', 16, 16, 12); dot('green-1', 14, 14, 5, .8); dot('pink', 16, 16, 2.6); bevel(.6); });
      break;
    case 'obsidian':
      both(() => {
        fill('purple-3');
        for (let i = 0; i < 7; i++) dot('ink-2', R(3, 29), R(3, 29), R(2.5, 5), .7);
        for (let i = 0; i < 5; i++) dot('purple-1', R(3, 29), R(3, 29), R(.8, 1.4), .9);
        bevel(.8);
      });
      break;
    case 'ice':
      both(() => {
        fill('aqua-1', .8);
        line('white', 1.2, [[4, 6], [10, 12], [9, 18], [15, 24]], .8); line('white', 1.2, [[22, 4], [20, 12], [27, 17]], .7);
        rect('white', 5, 4, 7, 1.6, .6); x.globalAlpha = .9; x.strokeStyle = bbCol('white'); x.lineWidth = 2; x.strokeRect(1, 1, 30, 30);
      });
      break;
    case 'coral':
      both(() => {
        fill('pink');
        for (let i = 0; i < 7; i++) dot('orange-1', R(4, 28), R(4, 28), R(2.5, 4.5), .8);
        for (let i = 0; i < 9; i++) dot('pink-2', R(3, 29), R(3, 29), R(.9, 1.6), .7);
        bevel();
      });
      break;
    case 'stripe':
      both(() => { for (let i = 0; i < 4; i++) rect(i % 2 ? 'white' : 'blue', i * 8, 0, 8, BBT); rect('blue-2', 0, 0, BBT, 2, .4); bevel(); });
      break;
    case 'icebrick':
      both(() => {
        fill('white');
        for (let row = 0; row < 4; row++) for (let c = -1; c < 3; c++) {
          const X = c * 16 + (row % 2) * 8 + 1, Y = row * 8 + 1;
          rr('aqua', X, Y, 14.5, 6.6, 2); rr('aqua-1', X, Y, 13.6, 5.8, 2); rect('white', X + 2, Y + 1, 8, 1.2, .7);
        }
        bevel(.6);
      });
      break;
    case 'roof':
      both(() => {
        fill('red-2');
        for (const y of [0, 8, 16, 24]) for (let c = -1; c < 4; c++) { const X = c * 8 + (y % 16 ? 4 : 0); rr('red', X + .5, y, 7, 7.2, 3.4); rect('red-1', X + 2, y + 1, 3, 1.1, .6); }
        bevel();
      });
      break;
    case 'cloud':
      both(() => {
        fill('white');
        for (let i = 0; i < 6; i++) dot('white-2', R(4, 28), R(8, 28), R(4, 6), .55);
        for (let i = 0; i < 5; i++) dot('white', R(4, 28), R(4, 24), R(3, 5));
        bevel(.4);
      });
      break;
    case 'crystal':
      both(() => {
        fill('purple');
        for (const [a, b, c, t, al] of [[[0, 0], [16, 0], [0, 16], 'purple-1', .8], [[32, 32], [16, 32], [32, 16], 'purple-2', .7], [[16, 32], [0, 32], [0, 16], 'purple-1', .35]]) {
          x.globalAlpha = al; x.fillStyle = bbCol(t); x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.lineTo(...c); x.fill();
        }
        dot('white', 10, 9, 1.8, .9); dot('pink-1', 22, 21, 1.4, .8);
        bevel(.6);
      });
      break;
    case 'starb':
      both(() => {
        fill('yellow');
        x.globalAlpha = 1; x.beginPath();
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? 5 : 12; x.lineTo(16 + Math.cos(a) * q, 17 + Math.sin(a) * q); }
        x.closePath(); x.fillStyle = bbCol('orange'); x.fill();
        x.save(); x.translate(16, 17); x.scale(.7, .7); x.translate(-16, -17); x.fillStyle = bbCol('yellow-1'); x.fill(); x.restore();
        bevel(.7);
      });
      break;
    default: both(() => { fill('grey'); bevel(); });
  }
  return (BBTEX[k] = { top, side });
}
// pre-shaded copies of a block's faces: t top, l left-facing side (light), r right-facing side (shade); n = night
const BBFACE = {};
function bbFaceImgs(v) {
  if (BBFACE[v]) return BBFACE[v];
  const T = bbTex(BLOCKS[v].k), o = {};
  const shade = (src, a, night) => {
    const c = bbCanvas(BBTP), x = c.getContext('2d');
    x.drawImage(src, 0, 0);
    x.globalCompositeOperation = 'source-atop';
    if (a) { x.fillStyle = bbA('ink', a); x.fillRect(0, 0, BBTP, BBTP); }
    if (night) { x.fillStyle = bbA('purple-3', .38); x.fillRect(0, 0, BBTP, BBTP); }
    return c;
  };
  o.t = shade(T.top, 0); o.l = shade(T.side, .1); o.r = shade(T.side, .26);
  o.tn = shade(T.top, .2, 1); o.ln = shade(T.side, .32, 1); o.rn = shade(T.side, .45, 1);
  return (BBFACE[v] = o);
}
// a block's flat colours (for the quick drawing while the view turns, particles, previews): top, left, right
const BBFLAT = {};
function bbFlat3(v) {
  if (BBFLAT[v]) return BBFLAT[v];
  const avg = img => {
    let c = [128, 128, 128];
    try {
      const d = img.getContext('2d').getImageData(0, 0, BBTP, BBTP).data, s = [0, 0, 0];
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40) { s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; }
      if (n) c = s.map(q => Math.round(q / n));
    } catch (e) {}
    return c;
  };
  let t = [128, 128, 128], sd = t;
  try { const T = bbTex(BLOCKS[v].k); t = avg(T.top); sd = avg(T.side); } catch (e) {}
  const al = ['glass', 'water', 'ice'].includes(BLOCKS[v].k) ? .6 : 1;
  const f = (c, m) => 'rgba(' + c.map(q => Math.round(q * m)).join(',') + ',' + al + ')';
  return (BBFLAT[v] = [f(t, 1), f(sd, .9), f(sd, .74), t]);
}

/* ---- small pictures standing on a cell: flower, mushroom and the child's drawn pet (R-02 #28: not the emoji) ---- */
const BBSPR = {};
let BBPETIMG = null;
function bbPetImg(redraw) {
  if (BBPETIMG && BBPETIMG.st == stage(S.stars) && BBPETIMG.kind == S.pet) {
    if (!BBPETIMG.img && redraw) BBPETIMG.wait.push(redraw); // still loading: draw again when it is ready
    return BBPETIMG.img;
  }
  try {
    // the pet rig colours are CSS roles (var(--pc-*)): resolve them on a hidden copy, then make an image of the result
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:200px;pointer-events:none';
    host.innerHTML = petSVG(S.pet, stage(S.stars), 'happy');
    document.body.appendChild(host);
    const svg = host.querySelector('svg');
    for (const el of svg.querySelectorAll('*')) {
      const cs = getComputedStyle(el);
      if (el.getAttribute('fill') && el.getAttribute('fill') != 'none') el.setAttribute('fill', cs.fill);
      if (el.getAttribute('stroke') && el.getAttribute('stroke') != 'none') el.setAttribute('stroke', cs.stroke);
    }
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    svg.setAttribute('width', '200');
    svg.setAttribute('height', '200');
    const src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.outerHTML);
    host.remove();
    const img = new Image();
    const me = BBPETIMG = { img: null, st: stage(S.stars), kind: S.pet, wait: redraw ? [redraw] : [] };
    img.onload = () => { me.img = img; for (const f of me.wait.splice(0)) try { f(); } catch (e) {} };
    img.src = src;
  } catch (e) { BBPETIMG = { img: null, st: stage(S.stars), kind: S.pet, wait: [] }; }
  return null;
}
function bbSprite(k) {
  if (BBSPR[k]) return BBSPR[k];
  const c = bbCanvas(64), x = c.getContext('2d');
  const dot = (t, X, Y, R, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.beginPath(); x.arc(X, Y, R, 0, 7); x.fill(); };
  const ell = (t, X, Y, rx, ry, a = 1, rot = 0) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.beginPath(); x.ellipse(X, Y, rx, ry, rot, 0, 7); x.fill(); };
  ell('ink', 32, 60, 14, 3.5, .14);
  if (k == 'flower') {
    x.globalAlpha = 1; x.strokeStyle = bbCol('green-2'); x.lineWidth = 4; x.lineCap = 'round';
    x.beginPath(); x.moveTo(32, 60); x.quadraticCurveTo(30, 44, 32, 30); x.stroke();
    ell('green', 24, 48, 7, 3.5, 1, -.5); ell('green', 40, 44, 7, 3.5, 1, .5);
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 - Math.PI / 2; dot('pink-2', 33 + Math.cos(a) * 9, 23 + Math.sin(a) * 9, 7.5); dot('pink', 32 + Math.cos(a) * 9, 22 + Math.sin(a) * 9, 7); }
    dot('yellow-2', 33, 23, 5.5); dot('yellow', 32, 22, 4.6); dot('white', 30, 20, 1.6, .7);
  } else if (k == 'mush') {
    x.globalAlpha = 1; x.fillStyle = bbCol('cream-2'); bbRR(x, 24, 34, 17, 25, 7); x.fill();
    x.fillStyle = bbCol('cream'); bbRR(x, 23, 34, 14, 24, 6); x.fill();
    for (const [t, d] of [['red-2', 1.5], ['red', 0]]) { x.fillStyle = bbCol(t); x.beginPath(); x.ellipse(32 + d, 34 + d, 24, 20, 0, Math.PI, 0); x.closePath(); x.fill(); }
    dot('white', 22, 26, 4); dot('white', 36, 20, 3.6); dot('white', 45, 29, 3); ell('white', 25, 18, 5, 2.5, .45, -.5);
  } else if (k == 'shell') { // a scallop shell: a fan of ribs
    for (let i = 0; i < 7; i++) { const a = -Math.PI + (i + .5) * Math.PI / 7; ell(i % 2 ? 'pink-1' : 'pink', 32 + Math.cos(a) * 11, 52 + Math.sin(a) * 11, 6, 13, 1, a + Math.PI / 2); }
    ell('pink-2', 32, 54, 7, 4); dot('white', 26, 38, 2.2, .7);
  } else if (k == 'pine') { // a pine tree: a trunk and three tiers
    x.globalAlpha = 1; x.fillStyle = bbCol('brown-2'); x.fillRect(29, 46, 7, 14);
    for (const [y, w, t] of [[48, 22, 'green-2'], [38, 18, 'green-2'], [28, 13, 'green-2'], [46, 19, 'green'], [36, 15, 'green'], [26, 11, 'green']]) {
      x.fillStyle = bbCol(t); x.beginPath(); x.moveTo(32, y - 22); x.lineTo(32 + w, y); x.lineTo(32 - w, y); x.closePath(); x.fill();
    }
    dot('white', 27, 22, 2, .6);
  } else if (k == 'flag') { // a flag on a pole
    x.globalAlpha = 1; x.fillStyle = bbCol('grey-2'); x.fillRect(22, 8, 4, 52); dot('yellow', 24, 8, 4);
    x.fillStyle = bbCol('red-2'); x.beginPath(); x.moveTo(26, 13); x.lineTo(54, 21); x.lineTo(26, 31); x.closePath(); x.fill();
    x.fillStyle = bbCol('red'); x.beginPath(); x.moveTo(26, 12); x.lineTo(52, 19); x.lineTo(26, 28); x.closePath(); x.fill();
    dot('yellow-1', 34, 20, 2.6);
  }
  x.globalAlpha = 1;
  return (BBSPR[k] = c);
}

/* ---- worlds ---- */
// S.bb, with defaults filled in place (the same object every time, so a screen may keep it)
function bbS() {
  if (!S.bb || typeof S.bb != 'object' || Array.isArray(S.bb)) S.bb = { worlds: [], cur: 0 };
  const b = S.bb;
  if (!Array.isArray(b.worlds)) b.worlds = [];
  if (b.worlds.some(w => !w || typeof w.d != 'string')) b.worlds = b.worlds.filter(w => w && typeof w.d == 'string');
  if (!b.worlds.length) b.worlds.push({ name: 'My Island', d: bbEncode(bbGen('island', 7)) });
  if (!(b.cur >= 0 && b.cur < b.worlds.length)) b.cur = 0;
  // G-MOVES: mv (1 once the Paint card was seen), bs (Bea's mirror builds: {chapterId: {n: tries not won, w: wins}})
  if (b.mv !== 1) delete b.mv;
  b.bs = GH.bossRec(b.bs, k => BB_CHS.some((c, i) => i < BB_BOSS.length && c.id === k));
  return b;
}
function bbGen(type, seed) {
  const r = rng(seed * 31 + 5), w = new Uint8Array(BW * BD * BH), p = [r() * 6, r() * 6, r() * 6, r() * 6];
  const set = (x, y, z, v) => { if (x >= 0 && y >= 0 && x < BW && y < BD && z >= 0 && z < BH) w[bbI(x, y, z)] = v; };
  if (type == 'flat') { for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) w[bbI(x, y, 0)] = 1; return w; }
  if (type == 'sky') { // G-01b: floating islands over the clouds
    for (const [cx, cy, z0, rr] of [[5, 6, 3, 3.4], [11.5, 10.5, 5, 2.8], [11, 3.5, 1, 2.2], [3.5, 12, 0, 1.8]]) {
      for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) {
        const d = Math.hypot(x - cx, y - cy) / rr;
        if (d > 1) continue;
        const deep = Math.round((1 - d) * 2.4);
        for (let z = z0 - deep; z <= z0; z++) set(x, y, z, z == z0 ? 1 : z == z0 - deep && deep > 1 ? 3 : 2);
        if (d < .5 && r() < .12) set(x, y, z0 + 1, r() < .5 ? 17 : 18);
      }
    }
    for (let n = 0; n < 14; n++) { const x = Math.floor(r() * BW), y = Math.floor(r() * BD); if (!w[bbI(x, y, 0)] && !w[bbI(x, y, 1)]) { set(x, y, 0, 33); if (r() < .5) set(x + 1, y, 0, 33); } }
    return w;
  }
  const H = (x, y) => Math.sin(x * .45 + p[0]) * 1.2 + Math.sin(y * .38 + p[1]) * 1.2 + Math.sin((x + y) * .25 + p[2]) * 1.5 + Math.sin((x - y) * .6 + p[3]) * .6;
  for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) {
    const dc = Math.hypot(x - 7.5, y - 7.5) / 8;
    let h;
    if (type == 'island') h = Math.round(2.6 + H(x, y) * .8 - dc * dc * 4.2);
    else if (type == 'beach') h = Math.round(1.9 + H(x, y) * .5 - dc * dc * 3.4 + (x - 7.5) * -.12);
    else if (type == 'mountain' || type == 'snow') h = Math.round(3 + H(x, y) * 1.4 + (1 - dc) * 5.5 - (type == 'snow' ? 1 : 0));
    else h = Math.round(1.6 + H(x, y) * .6);
    if ((type == 'island' || type == 'beach') && h < 1) { set(x, y, 0, 10); continue; }
    h = Math.max(1, Math.min(BH - 3, h));
    for (let z = 0; z < h; z++) {
      const top = z == h - 1;
      let v;
      if (type == 'desert' || type == 'beach') v = z < h - 2 ? 3 : 9;
      else if (type == 'snow') v = top ? 11 : z < h - 3 ? 3 : 2;
      else if (type == 'mountain') v = top ? (z >= 7 ? 11 : z >= 5 ? 3 : 1) : (z < h - 3 ? 3 : 2);
      else v = top ? (h <= 2 && dc > .55 ? 9 : 1) : (z < h - 2 ? 3 : 2);
      set(x, y, z, v);
    }
    const T = h;
    if (type == 'island' && w[bbI(x, y, T - 1)] == 1 && r() < .07 && x > 1 && y > 1 && x < BW - 2 && y < BD - 2) {
      for (let z = T; z < T + 3; z++) set(x, y, z, 5);
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let z = T + 2; z < T + 4; z++) {
        if (!(a == 0 && b == 0 && z == T + 2) && !(Math.abs(a) + Math.abs(b) == 2 && z == T + 3)) set(x + a, y + b, z, 6);
      }
    } else if (type == 'island' && w[bbI(x, y, T - 1)] == 1 && r() < .06) set(x, y, T, r() < .6 ? 17 : 18);
    else if (type == 'desert' && r() < .045) { const n = 2 + Math.floor(r() * 2); for (let z = T; z < T + n; z++) set(x, y, z, 24); }
    else if (type == 'mountain' && w[bbI(x, y, T - 1)] == 1 && r() < .08) { set(x, y, T, 5); set(x, y, T + 1, 6); set(x, y, T + 2, 6); }
    else if (type == 'snow' && r() < .07) set(x, y, T, 32);
    else if (type == 'beach' && r() < .035 && x > 1 && y > 1 && x < BW - 2 && y < BD - 2) { // a palm: a trunk and a leafy top
      for (let z = T; z < T + 3; z++) set(x, y, z, 5);
      for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) set(x + a, y + b, T + 3, 6);
    } else if (type == 'beach' && h <= 2 && r() < .05) set(x, y, T, 29);
  }
  if (type == 'desert') { for (let x = 1; x < 5; x++) for (let y = 10; y < 14; y++) if (Math.max(Math.abs(x - 2.5), Math.abs(y - 11.5)) < 2) set(x, y, 1, 10); }
  return w;
}
// G-01b: the ground of a chapter's blueprints: meadow grass, a beach with the sea in front, snow, or a small sky island
function bbBase(g) {
  const w = new Uint8Array(BW * BD * BH);
  for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) {
    const i = bbI(x, y, 0);
    if (g == 'beach') w[i] = x >= 13 || y >= 13 ? 10 : 9;
    else if (g == 'snow') w[i] = 11;
    else if (g == 'sky') { if (Math.hypot(x - 7.5, y - 7.5) < 6.6) w[i] = 1; }
    else w[i] = 1;
  }
  return w;
}
function bbFlat() {
  const w = new Uint8Array(BW * BD * BH);
  for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) w[bbI(x, y, 0)] = 1;
  return w;
}
const bbEncode = w => { let s = ''; for (let i = 0; i < w.length; i += 4096) s += String.fromCharCode(...w.subarray(i, i + 4096)); return btoa(s); };
// a saved world: 16 x 16 x 14 bytes, or the oldest 12 x 12 x 10 worlds (put in the middle of a sea)
const bbDecode = s => {
  try {
    const b = atob(s), w = new Uint8Array(BW * BD * BH);
    if (b.length == 1440) {
      for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) w[bbI(x, y, 0)] = 10;
      for (let z = 0; z < 10; z++) for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
        const v = b.charCodeAt((z * 12 + y) * 12 + x);
        if (v || z == 0) w[bbI(x + 2, y + 2, z)] = v;
      }
      return w;
    }
    for (let i = 0; i < Math.min(b.length, w.length); i++) { const v = b.charCodeAt(i); w[i] = v < BLOCKS.length ? v : 0; }
    return w;
  } catch (e) { return bbGen('island', 1); }
};

let BB = null;
// sample fix (Fable): leaving the play screen gives its WebGL context back (view() calls this, as the other games' 60-gl.js end() does):
// a tablet keeps only a few contexts alive. The build's data stays in BB (the end card and the save read it); the next play screen makes a new one.
function bbStop() {
  const R = BB && BB.gl;
  if (!R) return;
  try { const x = R.gl && R.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {}
  R.gl = null; BB.gl = null; if (BB.api) BB.api.gl = null;
}
// stamps: offsets from the tapped cell (the view's turn is applied so a stamp faces the child)
const BBSTAMPS = (() => {
  const L = [];
  // ch: the journey chapter that opens the stamp (G-01b); none = open from the start
  const add = (n, f, ch) => { const c = []; f((x, y, z, v) => c.push([x, y, z, v])); L.push({ n, c, ch }); };
  add('Tree', p => { for (let z = 0; z < 4; z++) p(0, 0, z, 5); for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) for (let z = 3; z <= 4; z++) if (!(Math.abs(x) == 2 && Math.abs(y) == 2) && !(x == 0 && y == 0 && z == 3)) p(x, y, z, 6); for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) if (!(x && y)) p(x, y, 5, 6); });
  add('House', p => { for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) { const edge = Math.abs(x) == 2 || Math.abs(y) == 2; if (edge) for (let z = 0; z < 3; z++) { if (x == 0 && y == 2 && z < 2) continue; p(x, y, z, z == 1 && ((Math.abs(x) == 2 && y == 0) || (x == 0 && y == -2) || (Math.abs(x) == 1 && y == 2)) ? 7 : 4); } p(x, y, 3, 8); } for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) p(x, y, 4, 8); p(0, 0, 5, 8); p(0, 0, 0, 22); });
  add('Tower', p => { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) { if (!x && !y) continue; for (let z = 0; z < 6; z++) p(x, y, z, z == 3 && (!x || !y) ? 7 : 3); if (x && y) p(x, y, 6, 3); } p(0, 0, 5, 14); });
  add('Pool', p => { for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) p(x, y, 0, Math.abs(x) == 2 || Math.abs(y) == 2 ? 3 : 10); });
  add('Car', p => { for (let x = -2; x <= 1; x++) for (let y = 0; y <= 1; y++) { p(x, y, 1, 12); if (x == -2 || x == 1) p(x, y, 0, 25); } p(-1, 0, 2, 7); p(0, 0, 2, 7); p(-1, 1, 2, 7); p(0, 1, 2, 7); p(2, 0, 1, 22); p(2, 1, 1, 22); });
  add('Rocket', p => { for (let z = 0; z < 6; z++) p(0, 0, z, z == 4 ? 7 : 11); p(0, 0, 6, 12); p(0, 0, 7, 12); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let z = 0; z < 2; z++) p(x, y, z, 13); });
  add('Snowman', p => { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) p(x, y, 0, 11); for (const [x, y] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) p(x, y, 1, 11); p(0, 0, 2, 11); p(0, 0, 3, 23); p(0, 0, 4, 13); });
  add('Pyramid', p => { for (let k = 0; k < 3; k++) for (let x = -3 + k; x <= 3 - k; x++) for (let y = -3 + k; y <= 3 - k; y++) p(x, y, k, 9); p(0, 0, 3, 14); });
  add('Lamp Post', p => { for (let z = 0; z < 4; z++) p(0, 0, z, 25); p(0, 0, 4, 22); });
  add('Volcano', p => { for (let k = 0; k < 3; k++) for (let x = -3 + k; x <= 3 - k; x++) for (let y = -3 + k; y <= 3 - k; y++) p(x, y, k, k == 2 && !x && !y ? 21 : k < 1 ? 3 : 25); p(0, 0, 3, 21); });
  add('Bridge', p => { for (let x = -3; x <= 3; x++) { const z = 3 - Math.min(3, Math.abs(x)); p(x, 0, z, 4); p(x, 1, z, 4); p(x, -1, z + 1, 5); p(x, 2, z + 1, 5); } });
  add('Flowers', p => { for (const [x, y] of [[0, 0], [1, 1], [-1, 1], [2, -1], [-2, 0], [1, -2], [-1, -1]]) p(x, y, 0, (x + y) % 2 ? 17 : 18); });
  add('Palm Tree', p => { for (let z = 0; z < 4; z++) p(0, 0, z, 5); for (const [x, y] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) p(x, y, 4, 6); p(0, 0, 5, 6); }, 1);
  add('Beach Hut', p => { for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) { if (x || y) for (let z = 0; z < 2; z++) { if (x == 0 && y == 1) continue; p(x, y, z, 28); } p(x, y, 2, 31); } p(0, 0, 3, 31); }, 1);
  add('Igloo', p => { for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) { const d = Math.max(Math.abs(x), Math.abs(y)); if (d == 2 && Math.abs(x) + Math.abs(y) < 4 && !(x == 0 && y == 2)) { p(x, y, 0, 30); p(x, y, 1, 30); } if (d == 1) p(x, y, 2, 30); } p(0, 0, 3, 30); p(0, 2, 1, 30); }, 2);
  add('Snow Pine', p => { p(0, 0, 0, 11); p(0, 0, 1, 32); p(1, 1, 0, 11); p(1, 1, 1, 32); p(-1, 1, 0, 11); p(-1, 1, 1, 32); }, 2);
  add('Cloud', p => { for (let x = -2; x <= 2; x++) for (let y = -1; y <= 1; y++) if (Math.abs(x) + Math.abs(y) < 3) p(x, y, 0, 33); for (let x = -1; x <= 1; x++) p(x, 0, 1, 33); }, 3);
  add('Crystal Spire', p => { for (let z = 0; z < 5; z++) p(0, 0, z, 34); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { p(x, y, 0, 34); p(x, y, 1, 34); } p(0, 0, 5, 35); }, 3);
  return L;
})();

/* ---- blueprints (G-01, G-01b): saved by id (S.bb.bp); old: the index in the oldest list (S.bb.ch) ----
   m, the kind of challenge: copy (the see-through build, one layer at a time; the default), count ("4 wide and 2 tall": nothing
   is shown, any spot, any way round), pat (the next layer is see-through but white: continue the colour pattern; pre = how many
   blocks of it are there already), pic (build it from a picture: no see-through blocks), fix (the build is there with blocks
   missing: find the holes; fx = the missing cells). New builds are short strings (bbStr): layers by |, rows by /, a letter a block. */
const BB_LM = { s: 3, p: 4, l: 5, v: 6, g: 7, b: 8, a: 9, w: 10, n: 11, k: 12, u: 13, o: 14, d: 15, r: 16, m: 22, c: 27, t: 28, i: 30, f: 31, q: 33, x: 34, y: 35, z: 2 };
const bbStr = (s, ox = 0, oy = 0) => {
  const o = [];
  s.split('|').forEach((L, z) => L.split('/').forEach((row, y) => [...row].forEach((ch, x) => { if (BB_LM[ch]) o.push([ox + x, oy + y, z + 1, BB_LM[ch]]); })));
  return o;
};
const bbS2 = (s, ox, oy) => () => bbStr(s, ox, oy);
const BBP = [
  // chapter 1, Meadow Village
  { id: 'tower', n: 'Stone Tower', old: 0, c: () => [1, 2, 3].map(z => [6, 6, z, 3]) },
  { id: 'stairs', n: 'Stairs', c: () => { const o = []; for (let x = 5; x <= 7; x++) for (let z = 1; z <= 8 - x; z++) o.push([x, 6, z, 4]); return o; } },
  { id: 'wall', n: 'Brick Wall', old: 1, m: 'count', c: () => { const o = []; for (let x = 4; x <= 7; x++) for (let z = 1; z <= 2; z++) o.push([x, 6, z, 8]); return o; } },
  { id: 'gate', n: 'Garden Gate', c: () => { const o = []; for (const x of [5, 8]) for (let z = 1; z <= 3; z++) o.push([x, 6, z, 3]); for (let x = 5; x <= 8; x++) o.push([x, 6, 4, 4]); return o; } },
  { id: 'tree', n: 'Tree', old: 2, c: () => { const o = [[6, 6, 1, 5], [6, 6, 2, 5], [6, 6, 3, 5], [6, 6, 5, 6]]; for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) o.push([x, y, 4, 6]); return o; } },
  { id: 'bridge', n: 'Rainbow Bridge', old: 5, c: () => [[3, 6, 1, 12], [4, 6, 2, 12], [5, 6, 3, 12], [6, 6, 3, 12], [7, 6, 3, 12], [8, 6, 2, 12], [9, 6, 1, 12], [4, 6, 1, 13], [5, 6, 2, 13], [7, 6, 2, 13], [8, 6, 1, 13], [6, 6, 1, 10], [5, 6, 1, 10], [7, 6, 1, 10]] },
  // chapter 2, Sunny Beach
  { id: 'pond', n: 'Pond', old: 3, c: () => { const o = []; for (let x = 4; x <= 7; x++) for (let y = 4; y <= 7; y++) o.push([x, y, 1, x > 4 && x < 7 && y > 4 && y < 7 ? 10 : 9]); return o; } },
  { id: 'snowman', n: 'Sand Snowman', old: 4, c: () => { const o = []; for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) o.push([x, y, 1, 9]); for (const [x, y] of [[6, 6], [5, 6], [7, 6], [6, 5], [6, 7]]) o.push([x, y, 2, 9]); o.push([6, 6, 3, 9], [6, 6, 4, 13]); return o; } },
  { id: 'boat', n: 'Sail Boat', c: () => { const o = []; for (let x = 4; x <= 8; x++) o.push([x, 6, 1, 4]); for (let x = 5; x <= 7; x++) o.push([x, 5, 1, 4], [x, 7, 1, 4]); o.push([4, 6, 2, 4], [8, 6, 2, 4]); for (let z = 2; z <= 4; z++) o.push([6, 6, z, 5]); o.push([7, 6, 3, 12], [7, 6, 4, 12], [6, 6, 5, 13]); return o; } },
  { id: 'stripes', n: 'Stripy Beach Wall', m: 'pat', pre: 3, c: bbS2('ctctctc|ctctctc|ctctctc', 3, 6) },
  { id: 'castle', n: 'Castle Tower', old: 7, m: 'fix', fx: '7,6,1;6,7,2;7,7,3;5,7,2;7,5,4', c: () => { const o = []; for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) { if (x == 6 && y == 6) continue; for (let z = 1; z <= 3; z++) o.push([x, y, z, 3]); if ((x + y) % 2 == 0) o.push([x, y, 4, 3]); } o.push([6, 6, 1, 14]); return o; } },
  { id: 'house', n: 'Little House', old: 6, c: () => { const o = []; for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) { if (x == 6 && y == 6) continue; for (let z = 1; z <= 2; z++) { if (x == 6 && y == 7 && z == 1) continue; o.push([x, y, z, x == 5 && y == 6 && z == 2 || x == 7 && y == 6 && z == 2 ? 7 : 4]); } } for (let x = 4; x <= 8; x++) for (let y = 5; y <= 7; y++) o.push([x, y, 3, 8]); return o; } },
  // chapter 3, Snowy Peaks
  { id: 'snowwall', n: 'Ice Wall', m: 'count', c: bbS2('iiiii|iiiii|iiiii|iiiii', 4, 6) },
  { id: 'lodge', n: 'Log Cabin Layers', m: 'pat', pre: 16, c: bbS2('lll/l.l/lll|ppp/p.p/ppp|lll/l.l/lll|ppp/p.p/ppp', 5, 5) },
  { id: 'igloo', n: 'Igloo', c: bbS2('.iii./i...i/i...i/i...i/.i.i.|.iii./i...i/i...i/i...i/.iii.|...../.iii./.i.i./.iii./.....|...../...../..i../...../.....', 4, 4) },
  { id: 'cabin', n: 'Snowy Cabin', m: 'fix', fx: '7,6,1;5,7,2;7,5,2;6,6,3;4,6,4', c: bbS2('pppp/p..p/pp.p|pppp/p..g/pg.p|ffff/ffff/ffff|..../ffff/....', 4, 5) },
  { id: 'pyramid', n: 'Ice Pyramid', old: 8, m: 'pic', c: () => { const o = []; for (let x = 4; x <= 8; x++) for (let y = 4; y <= 8; y++) o.push([x, y, 1, 30]); for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) o.push([x, y, 2, 30]); o.push([6, 6, 3, 14]); return o; } },
  { id: 'palace', n: 'Diamond Palace', old: 9, c: () => { const o = []; for (let x = 3; x <= 8; x++) for (let y = 3; y <= 8; y++) { const edge = x == 3 || x == 8 || y == 3 || y == 8; if (!edge) continue; const corner = (x == 3 || x == 8) && (y == 3 || y == 8); for (let z = 1; z <= (corner ? 4 : 2); z++) o.push([x, y, z, corner ? 3 : (z == 2 && (x == 5 || x == 6 || y == 5 || y == 6) ? 7 : 8)]); } for (let z = 1; z <= 3; z++) o.push([5, 5, z, 15]); o.push([5, 5, 4, 16]); return o; } },
  // chapter 4, Sky Islands
  { id: 'cloudfloor', n: 'Cloud Floor', m: 'count', c: bbS2('qqqq/qqqq/qqqq', 4, 5) },
  { id: 'starstairs', n: 'Star Stairs', m: 'pic', c: () => { const o = []; for (let k = 0; k < 8; k++) { const [x, y] = [[1, 0], [2, 1], [1, 2], [0, 1]][k % 4]; o.push([5 + x, 5 + y, k + 1, 4], [6, 6, k + 1, 34]); } o.push([6, 6, 9, 35]); return o; } },
  { id: 'arch', n: 'Cloud Arch', c: bbS2('q...q/q...q|q...q/q...q|qq.qq/qq.qq|xxxxx/xxxxx', 4, 6) },
  { id: 'rtower', n: 'Rainbow Tower', m: 'pat', pre: 12, c: bbS2('kk/kk|uu/uu|cc/cc|kk/kk|uu/uu|cc/cc|kk/kk', 5, 5) },
  { id: 'skyship', n: 'Sky Ship', m: 'fix', fx: '3,5,2;9,6,2;6,6,3;4,6,4;6,7,1', c: bbS2('.ppppp./ppppppp/.ppppp.|ppppppp/p..l..p/ppppppp|......./...l.../.......|......./.qqlqq./.......|......./..qlq../.......|......./...x.../.......', 3, 5) },
  { id: 'skycastle', n: 'Sky Castle', c: bbS2('sssss/s...s/s...s/s...s/ss.ss|sgsgs/s...s/g...g/s...s/sg.gs|sssss/s...s/s...s/s...s/sssss|x.x.x/...../x...x/...../x.x.x|y...y/...../...../...../y...y', 4, 4) },
];
const BB_OLD = BBP.filter(b => b.old != null).sort((a, b) => a.old - b.old).map(b => b.id); // the old list's order (S.bb.ch)
const bbGoal = bp => new Map(bp.c().map(([a, b, z, v]) => [bbI(a + 2, b + 2, z), v]));
// the chapters of the journey (6 builds each, in BBP order): ground, sky, the block set a chapter opens, the prize its trophy gives,
// the free-build world it opens. A chapter opens with 4 builds done in the one before (or any build of its own done: old saves).
const BB_CHS = [
  { id: 'meadow', n: 'Meadow Village', g: 'grass', sky: ['sky', 'sky-1'], set: [], prize: 36, world: 'island', ico: 'home' },
  { id: 'beach', n: 'Sunny Beach', g: 'beach', sky: ['sun', 'sky-1'], set: [27, 28], prize: 29, world: 'beach', ico: 'wave' },
  { id: 'snow', n: 'Snowy Peaks', g: 'snow', sky: ['lilac', 'sky-1'], set: [30, 31], prize: 32, world: 'snow', ico: 'sparkle' },
  { id: 'sky', n: 'Sky Islands', g: 'sky', sky: ['peach', 'candy'], set: [33, 34], prize: 35, world: 'sky', ico: 'rocket' },
];
const BB_PER = 6, BB_OPEN_AT = 4;
/* ---- G-MOVES (v188): a new tool, Paint, and a boss per chapter, Bea's mirror build ----
   Paint (opens with BB_PAINT_NEED blueprints built): a tool beside Build, Break and Stamp in a free-build world. A tap turns the
   block under the finger into the chosen block (no breaking; Undo puts it back); it counts as the child's own block for the goals.
   It does not paint with TNT or onto a little picture (flowers, the pet). The move card shows once on the menu (S.bb.mv = 1 once seen).
   Bea's mirror build (opens with the chapter's trophy): Bea the beaver builds one side of a build that is the same on both sides;
   the child builds the other side. The first time there are no see-through blocks (like a Fix-it build: the picture of the
   whole build helps); after a try not won the other side is see-through. Win: the build done with at most bbBossMiss(n) mistakes
   (BB_BOSS_MISS, 2 more for each try not won). Coins as for a blueprint (more the first time) and a crown on the chapter.
   S.bb.bs {chapterId: {n: tries not won, w: wins}}. */
const BB_PAINT_NEED = 3;
const bbPaintOpen = () => BBP.filter((b, i) => bbStars(i) > 0).length >= BB_PAINT_NEED;
const BB_BOSS_MISS = 3, BB_BOSS_PAY = [10, 2];
// one design a chapter (bbStr: layers |, rows /, letters BB_LM): the same on the left and the right of its middle column
const BB_BOSS = [
  { n: "Bea's Tower Gate", s: 'ss...ss|ss...ss|sbbbbbs|s.....s', ox: 3, oy: 6 },
  { n: "Bea's Beach Hut", s: 'ccccc/c...c/ccccc|t...t/...../t...t|.fff./.fff./.fff.', ox: 4, oy: 5 },
  { n: "Bea's Ice Castle", s: 'iiiiiii|i.iii.i|i..i..i|n..x..n', ox: 3, oy: 6 },
  { n: "Bea's Cloud Bridge", s: 'qq.....qq|.qq...qq.|..qyyyq..', ox: 2, oy: 6 },
];
const bbBossMiss = n => BB_BOSS_MISS + 2 * Math.min(4, Math.max(0, n | 0));
const bbBossOpen = k => k >= 0 && k < BB_BOSS.length && bbTrophy(k);
const bbBossRec = k => { const b = bbS().bs; return (b && b[BB_CHS[k].id]) || { n: 0, w: 0 }; };
// the build as a blueprint: Bea's side (the left and the middle) is built at the start; the child's side is missing
function bbBossBP(k, n = bbBossRec(k).n) {
  const D = BB_BOSS[k], cells = bbStr(D.s, D.ox, D.oy), xs = cells.map(c => c[0]), mid = (Math.min(...xs) + Math.max(...xs)) / 2;
  const fx = cells.filter(c => c[0] > mid).map(c => c.slice(0, 3).join(',')).join(';');
  return { id: 'boss' + k, boss: k, n: D.n, g: BB_CHS[k].g, m: n > 0 ? 'copy' : 'fix', fx, tries: n, c: () => cells.map(q => q.slice()) };
}
BB_CHS.forEach((c, k) => { c.bps = BBP.slice(k * BB_PER, k * BB_PER + BB_PER).map(b => b.id); });
const bbChOf = i => Math.floor(i / BB_PER);
const BB_MODES = { copy: ['Copy', 'blocks'], count: ['Count', 'skill-count'], pat: ['Pattern', 'skill-pattern'], pic: ['Picture', 'image'], fix: ['Fix it', 'hint'] };
const bbMode = bp => bp.m || 'copy';
// the cells of a fix build that are missing at the start (as goal indices)
const bbFixMiss = bp => new Set((bp.fx || '').split(';').filter(Boolean).map(t => { const [a, b, z] = t.split(',').map(Number); return bbI(a + 2, b + 2, z); }));
// a count build: its size, any way round (w along x, d along y, h up), and how to say it
function bbDims(goal) {
  let b = null;
  for (const i of goal.keys()) {
    const x = i % BW, y = Math.floor(i / BW) % BD, z = Math.floor(i / (BW * BD));
    b = b ? [Math.min(b[0], x), Math.min(b[1], y), Math.min(b[2], z), Math.max(b[3], x), Math.max(b[4], y), Math.max(b[5], z)] : [x, y, z, x, y, z];
  }
  return { w: b[3] - b[0] + 1, d: b[4] - b[1] + 1, h: b[5] - b[2] + 1 };
}
// the size of what the child built so far (x, y, z), said the same way as the size asked
const bbBoxSay = (a, b, c, D) => D.h == 1 ? `${Math.max(a, b)} wide and ${Math.min(a, b)} deep` : D.d == 1 && Math.min(a, b) == 1 ? `${Math.max(a, b)} wide and ${c} tall` : `${a} wide, ${b} deep and ${c} tall`;
const bbDimsSay = ({ w, d, h }) => h == 1 ? `${w} wide and ${d} deep` : d == 1 ? `${w} wide and ${h} tall` : `${w} wide, ${d} deep and ${h} tall`;
// what the child is asked to do in a build
function bbTask(bp) {
  const m = bbMode(bp), g = bbGoal(bp), kinds = [...new Set(g.values())].map(v => BLOCKS[v].n);
  if (m == 'count') return `Build it ${bbDimsSay(bbDims(g))}. Count as you go!`;
  if (m == 'pat') return 'Look at the colours. Which block comes next?';
  if (m == 'pic') return 'Build what the picture shows. There are no see-through blocks!';
  if (bp.boss != null) return m == 'fix' ? 'Bea built one side. Build the other side the same!' : 'Build the other side the same. The see-through blocks help!';
  if (m == 'fix') return `${bbFixMiss(bp).size} blocks are missing. Find the holes and fix it.`;
  return kinds.length == 1 ? `Copy the see-through blocks with ${kinds[0]}.` : 'Copy the see-through blocks, one layer at a time.';
}
// a blueprint's chapter (the build of the day: the chapter of its ground), and the world it starts from: the chapter's ground, with
// the first blocks of a pattern, or the whole build but its holes for a fix
const bbChapOf = bp => bp.boss != null ? BB_CHS[bp.boss] : bp.id == 'day' ? BB_CHS.find(c => c.g == bp.g) : BB_CHS[bbChOf(BBP.indexOf(bp))];
function bbStart(bp) {
  const w = bbBase(bbChapOf(bp).g), m = bbMode(bp);
  if (m == 'pat') for (const [a, b, z, v] of bp.c().slice(0, bp.pre)) w[bbI(a + 2, b + 2, z)] = v;
  if (m == 'fix' || bp.boss != null) { const miss = bbFixMiss(bp); for (const [i, v] of bbGoal(bp)) if (!miss.has(i)) w[i] = v; } // G-MOVES: Bea's side
  return w;
}
// blueprint stars by id; made once from the old index array (S.bb.ch), which is kept
function bbBP() {
  const b = bbS();
  if (!b.bp || typeof b.bp != 'object' || Array.isArray(b.bp)) {
    b.bp = {};
    (Array.isArray(b.ch) ? b.ch : []).forEach((s, i) => { const id = BB_OLD[i]; if (id && s > 0) b.bp[id] = Math.min(3, Math.max(b.bp[id] || 0, s | 0)); });
  }
  return b.bp;
}
const bbStars = i => { const s = bbBP()[BBP[i].id]; return s > 0 ? Math.min(3, s | 0) : 0; };
const bbChDone = k => BB_CHS[k].bps.filter(id => bbBP()[id] > 0).length;
// a chapter is open when it is the first, when 4 builds of the one before are done, or when one of its own builds is done (old saves)
const bbChOpen = k => k <= 0 || bbChDone(k - 1) >= BB_OPEN_AT || bbChDone(k) > 0;
const bbTrophy = k => bbChDone(k) >= BB_PER; // every build of the chapter done: its trophy and its prize
// a blueprint is open when its chapter is open and it is the chapter's first, or one before it (or itself, or a later one in the
// chapter) has stars: nothing done ever locks again
function bbOpen(i) {
  const k = bbChOf(i), f = k * BB_PER;
  if (!bbChOpen(k)) return false;
  if (i <= f) return true;
  for (let j = i - 1; j < f + BB_PER; j++) if (bbStars(j) > 0) return true;
  return false;
}
// a block of a chapter's set or a prize that is not open yet: {k, why, short}; null = open (or locked by learning stars only)
function bbBlockLock(v) {
  for (let k = 0; k < BB_CHS.length; k++) {
    const c = BB_CHS[k];
    if (c.set.includes(v) && !bbChOpen(k)) return { k, why: `Open ${c.n} in the blueprints to unlock it.`, short: c.n.split(' ').pop() };
    if (c.prize == v && !bbTrophy(k)) return { k, why: `Build all of ${c.n} to win it.`, short: 'Prize' };
  }
  return null;
}
const bbStampOk = st => st.ch == null || bbChOpen(st.ch);
function bbHubLine() {
  const n = BBP.filter((b, i) => bbStars(i) > 0).length;
  return `<span>Build your own 3D world</span><span>${ico('blocks', 18)}<b>${n} of ${BBP.length}</b> blueprints</span>`;
}

/* ---- the build of the day (G-01b): made from the date, the same all day, another one tomorrow ---- */
function bbHash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; }
function bbDaily(key) {
  const r = rng(bbHash('bb' + key)), ri = (a, b) => a + Math.floor(r() * (b - a + 1)), pk = a => a[Math.floor(r() * a.length)];
  const mats = [[3, 'Stone'], [8, 'Brick'], [4, 'Wood'], [12, 'Pink'], [13, 'Blue'], [30, 'Ice'], [33, 'Cloud'], [9, 'Sand']];
  const kind = ri(0, 5), [v, vn] = pk(mats), g = pk(['grass', 'beach', 'snow', 'sky']);
  const o = [];
  let bp;
  if (kind == 0) { // a tower to copy, with a lamp on top
    const h = ri(3, 5);
    for (let z = 1; z <= h; z++) for (let x = 5; x <= 6; x++) for (let y = 5; y <= 6; y++) o.push([x, y, z, z == h && x == 5 && y == 5 ? 22 : v]);
    bp = { n: vn + ' Tower', m: 'copy' };
  } else if (kind == 1 || kind == 2) { // count: a wall or a floor
    const w = ri(3, 6), d = kind == 2 ? ri(2, 4) : 1, h = kind == 1 ? ri(2, 3) : 1;
    for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) for (let z = 1; z <= h; z++) o.push([4 + x, 5 + y, z, v]);
    bp = { n: vn + (kind == 1 ? ' Wall' : ' Floor'), m: 'count' };
  } else if (kind == 3) { // a pattern: stripes along a wall, or layers
    const cols = [[12, 13], [27, 28], [4, 5], [8, 30], [33, 34], [9, 3]][ri(0, 5)], byRow = r() < .5, w = ri(4, 6), h = byRow ? ri(3, 4) : ri(2, 3);
    for (let z = 1; z <= h; z++) for (let x = 0; x < w; x++) o.push([4 + x, 6, z, cols[(byRow ? z - 1 : x) % 2]]);
    bp = { n: byRow ? 'Layer Pattern' : 'Stripe Pattern', m: 'pat', pre: byRow ? 2 * w : 3 };
  } else if (kind == 4) { // a pyramid from a picture
    const b = r() < .5 ? 1 : 2;
    for (let k = 0; k <= b; k++) for (let x = 6 - b + k; x <= 6 + b - k; x++) for (let y = 6 - b + k; y <= 6 + b - k; y++) o.push([x, y, k + 1, k == b ? 14 : v]);
    bp = { n: vn + ' Pyramid', m: 'pic' };
  } else { // fix a little house
    for (let x = 5; x <= 7; x++) for (let y = 5; y <= 7; y++) {
      if (x != 6 || y != 6) for (let z = 1; z <= 2; z++) if (!(x == 6 && y == 7)) o.push([x, y, z, z == 2 && (x == 7 || y == 7) && (x + y) % 2 ? 7 : v]);
      o.push([x, y, 3, 31]);
    }
    const holes = [[7, 6, 1], [5, 7, 2], [7, 5, 2], [7, 7, 1], [5, 7, 1], [7, 6, 3], [6, 5, 3]], fx = [];
    while (fx.length < 3) { const h = holes[ri(0, holes.length - 1)].join(); if (!fx.includes(h)) fx.push(h); }
    bp = { n: 'Fix the House', m: 'fix', fx: fx.join(';') };
  }
  return Object.assign(bp, { id: 'day', day: key, g, c: () => o.map(q => q.slice()) });
}

/* ---- free-build goals (saved per world as goals {id: 1}). G-01b: each kind of world has its own list; three are shown at a time and
   the next one comes when one is done, so the goals change as the child builds. bk {block: n} counts blocks built (themed goals).
   G-BB3 (R-03 B4): four themed goals and two big projects per kind of world (42 new goals, 60 in all, 18-19 in a world). A themed
   goal is [id, text, icon, check]; a big project is [id, text, icon, null, steps [[text, check]...], name] whose steps are done in
   order and stay done (saved per world as pj {id: steps done}; the last step marks the goal done in goals, like any goal). A check
   gets bbGC(...) and returns the cells it found (they sparkle) or null. It looks only at blocks the child built (the mask mk, a bit
   a cell, saved per world; set by Build, Line, Wall and Floor in free build, not by stamps), so a world as it was made never counts;
   what is around them (the sea under a bridge, lava near a hut) may be anything. The three goals shown turn with the date
   (bbGoalNext): a child sees other goals on another day; a project started comes first. Goals give no stars, as before. ---- */
const bbXYZ = n => [n % BW, Math.floor(n / BW) % BD, Math.floor(n / (BW * BD))];
const bbV = (...ids) => v => ids.includes(v);
const bbB = f => (C, i, j, k) => f(C.b(i, j, k)); // a block the child built
const bbE = f => (C, i, j, k) => f(C.get(i, j, k)); // anything there: the ground, the sea
const BB_WOOL = bbV(12, 13);
// what a check reads: w the world, mk the built mask (1 a cell), an animals now, night
function bbGC(w, mk, o = {}) {
  const inb = (i, j, k) => i >= 0 && j >= 0 && k >= 0 && i < BW && j < BD && k < BH;
  const C = { w, mk, an: o.an | 0, night: !!o.night, cells: [], top: 0 };
  C.get = (i, j, k) => (inb(i, j, k) ? w[bbI(i, j, k)] : 0);
  C.b = (i, j, k) => (inb(i, j, k) && mk[bbI(i, j, k)] ? w[bbI(i, j, k)] : 0);
  for (let n = 0; n < w.length; n++) if (w[n]) { if (mk[n]) C.cells.push(n); C.top = Math.floor(n / (BW * BD)); }
  return C;
}
const BB_AX = [[1, 0], [0, 1]], BB_D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
// a straight row of n or more built blocks that pass f, at one height (ok: a test of the whole row)
function bbRow(C, f, n, ok) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    if (!f(C.b(i, j, k))) continue;
    for (const [dx, dy] of BB_AX) {
      if (f(C.b(i - dx, j - dy, k))) continue;
      const o = [];
      for (let s = 0; f(C.b(i + s * dx, j + s * dy, k)); s++) o.push(bbI(i + s * dx, j + s * dy, k));
      if (o.length >= n && (!ok || ok(o))) return o;
    }
  }
  return null;
}
// a wall: n or more columns in a row, each h built blocks that pass f
function bbWall(C, f, n, h) {
  const col = (i, j, k) => { for (let z = k; z < k + h; z++) if (!f(C.b(i, j, z))) return false; return true; };
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    if (!col(i, j, k)) continue;
    for (const [dx, dy] of BB_AX) {
      if (col(i - dx, j - dy, k)) continue;
      let s = 0;
      while (col(i + s * dx, j + s * dy, k)) s++;
      if (s >= n) { const o = []; for (let q = 0; q < s; q++) for (let z = k; z < k + h; z++) o.push(bbI(i + q * dx, j + q * dy, z)); return o; }
    }
  }
  return null;
}
// every place a stack stands (seq bottom up, bbB / bbE tests; at least one built); one a column (two towers = two columns)
function bbSeqs(C, seq) {
  const out = new Map();
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    if (out.has(i + ',' + j)) continue;
    for (let o = 0; o < seq.length; o++) {
      const z0 = k - o;
      let ok = z0 >= 0;
      for (let q = 0; q < seq.length && ok; q++) ok = seq[q](C, i, j, z0 + q);
      if (ok) { out.set(i + ',' + j, seq.map((s, q) => bbI(i, j, z0 + q))); break; }
    }
  }
  return [...out.values()];
}
const bbSeq = (C, seq) => bbSeqs(C, seq)[0] || null;
const bbSeqN = (C, seq, n) => { const s = bbSeqs(C, seq); return s.length >= n ? s.flat() : null; };
const bbTall = (f, n) => Array(n).fill(bbB(f));
// a floor a x b (either way round) of built blocks that pass f at one height (ok(cells, i, j, k): a test of the whole floor)
function bbFloor(C, f, a, b, ok) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    for (const [W, D] of a == b ? [[a, b]] : [[a, b], [b, a]]) {
      const o = [];
      for (let x = 0; x < W && o.length == x * D; x++) for (let y = 0; y < D; y++) { if (!f(C.b(i + x, j + y, k))) break; o.push(bbI(i + x, j + y, k)); }
      if (o.length == W * D && (!ok || ok(o, i, j, k))) return o;
    }
  }
  return null;
}
// a ring of 8 built blocks around one spot that is open (a pen, an igloo)
function bbRing(C, f) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c), o = [];
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) if ((x != 1 || y != 1) && f(C.b(i + x, j + y, k))) o.push(bbI(i + x, j + y, k));
    if (o.length == 8 && !bbOpaque(C.get(i + 1, j + 1, k))) return o;
  }
  return null;
}
// a built block that passes cf with built blocks that pass sf on all 4 sides (a well, a pool, a hut)
function bbPlus(C, cf, sf) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    if (cf(C.b(i, j, k)) && BB_D4.every(([dx, dy]) => sf(C.b(i + dx, j + dy, k)))) return [c].concat(BB_D4.map(([dx, dy]) => bbI(i + dx, j + dy, k)));
  }
  return null;
}
// n steps going up one way: each built block one over and one up from the last
function bbStairs(C, f, n) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    for (const [dx, dy] of BB_D4) {
      const o = [];
      for (let s = 0; s < n && f(C.b(i + s * dx, j + s * dy, k + s)); s++) o.push(bbI(i + s * dx, j + s * dy, k + s));
      if (o.length == n) return o;
    }
  }
  return null;
}
// a built block that passes f with a built block that passes g beside it (both: on both sides, in a line)
function bbNext(C, f, g, both) {
  for (const c of C.cells) {
    const [i, j, k] = bbXYZ(c);
    if (!f(C.b(i, j, k))) continue;
    if (both) { for (const [dx, dy] of BB_AX) if (g(C.b(i + dx, j + dy, k)) && g(C.b(i - dx, j - dy, k))) return [c, bbI(i + dx, j + dy, k), bbI(i - dx, j - dy, k)]; }
    else for (const [dx, dy] of BB_D4) if (g(C.b(i + dx, j + dy, k))) return [c, bbI(i + dx, j + dy, k)];
  }
  return null;
}
const bbWet = (C, all) => o => o[all ? 'every' : 'some'](n => { const [i, j, k] = bbXYZ(n); return C.get(i, j, k - 1) == 10; });
const BB_LOG = bbB(bbV(5)), BB_LAMP = bbB(bbV(22)), BB_PLK = bbB(bbV(4));
const BB_PALM = [BB_LOG, BB_LOG, BB_LOG, bbB(bbV(6))], BB_POST = [BB_LOG, BB_LOG, BB_LAMP], BB_SNOWMAN = [bbB(bbV(11)), bbB(bbV(11)), bbB(bbV(23))];
const BB_GOALS = [
  ['ten', 'Build 10 blocks', 'plus'],
  ['tower', 'Build a tower 6 blocks tall', 'arrow-up'],
  ['kinds', 'Use 5 kinds of blocks', 'palette'],
  ['pethouse', 'Make a house for your pet: a roof over My Pet', 'home'],
  ['night', 'Light a lamp at night', 'moon'],
  ['boom', 'Set off a TNT block with Boom', 'sparkle'],
  ['fifty', 'Build 50 blocks', 'plus'],
  ['stamp3', 'Use 3 different stamps', 'stamp'],
  ['zoo', 'Have 5 animals at once', 'paw'],
  ['tall10', 'Build a tower 10 blocks tall', 'arrow-up'],
  ['kinds10', 'Use 10 kinds of blocks', 'palette'],
  ['gal', 'Save a picture of this world to your gallery', 'image'],
  ['flowers', 'Plant 5 flowers', 'heart'],
  ['snow5', 'Build 5 Snow blocks', 'sparkle'],
  ['cactus', 'Grow 3 Cactus blocks', 'sparkle'],
  ['coral', 'Build 5 Coral blocks', 'wave'],
  ['ice', 'Build 6 Ice Brick blocks', 'sparkle'],
  ['cloud', 'Build 8 Cloud blocks', 'sparkle'],
  // G-BB3: island
  ['bridge', 'Build a bridge: 3 blocks in a row over the water', 'drop', C => bbRow(C, bbOpaque, 3, bbWet(C))],
  ['raft', 'Float a raft: put Planks on the water', 'drop', C => bbSeq(C, [bbE(bbV(10)), BB_PLK])],
  ['garden', 'Plant a garden: 4 Flowers in a row', 'heart', C => bbRow(C, bbV(17), 4)],
  ['pen', 'Make an animal pen: a ring of 8 blocks', 'paw', C => bbRing(C, bbOpaque)],
  ['farm', 'Big project: a farm', 'home', null, [
    ['A fence: 5 Planks in a row', C => bbRow(C, bbV(4), 5)],
    ['A pumpkin patch: 3 Pumpkins in a row', C => bbRow(C, bbV(23), 3)],
    ['A barn: 4 Brick in a row, 2 high', C => bbWall(C, bbV(8), 4, 2)],
    ['Your pet on the farm: My Pet next to a Pumpkin', C => bbNext(C, bbV(19), bbV(23))]], 'farm'],
  ['harbour', 'Big project: a harbour', 'drop', null, [
    ['A dock: 4 Planks in a row over the water', C => bbRow(C, bbV(4), 4, bbWet(C))],
    ['A lamp post: a Lamp on top of 2 Logs', C => bbSeq(C, BB_POST)],
    ['A boat: Planks on the water with a Wool sail on top', C => bbSeq(C, [bbE(bbV(10)), BB_PLK, bbB(BB_WOOL)])]], 'harbour'],
  // mountain
  ['stairs', 'Build stairs: 4 Planks steps going up', 'arrow-up', C => bbStairs(C, bbV(4), 4)],
  ['peak', 'Light the top: a Lamp as high as the highest block', 'sparkle', C => { const n = C.cells.find(q => C.w[q] == 22 && bbXYZ(q)[2] >= C.top); return n == null ? null : [n]; }],
  ['cabin', 'Build a log cabin: 4 Logs in a row, 2 high', 'home', C => bbWall(C, bbV(5), 4, 2)],
  ['lavahut', 'Build a lava-safe hut: Obsidian on all 4 sides of My Pet, near Lava', 'flame', C => {
    const p = bbPlus(C, bbV(19), bbV(25));
    if (!p) return null;
    const [i, j, k] = bbXYZ(p[0]);
    for (let z = k - 3; z <= k + 3; z++) for (let x = i - 4; x <= i + 4; x++) for (let y = j - 4; y <= j + 4; y++) if (C.get(x, y, z) == 21) return p;
    return null;
  }],
  ['mine', 'Big project: a mine', 'blocks', null, [
    ['A track: 6 Planks in a row', C => bbRow(C, bbV(4), 6)],
    ['A cart on the track: a Brick on top of the Planks', C => bbSeq(C, [BB_PLK, bbB(bbV(8))])],
    ['A mine light: a Lamp on top of 2 Stone', C => bbSeq(C, [bbB(bbV(3)), bbB(bbV(3)), BB_LAMP])]], 'mine'],
  ['castle', 'Big project: a mountain castle', 'crown', null, [
    ['A castle wall: 5 Brick in a row, 2 high', C => bbWall(C, bbV(8), 5, 2)],
    ['A tower: 5 Brick tall', C => bbSeq(C, bbTall(bbV(8), 5))],
    ['A window: Glass between 2 Brick', C => bbNext(C, bbV(7), bbV(8), 1)],
    ['A light on top: a Lamp on a Brick', C => bbSeq(C, [bbB(bbV(8)), BB_LAMP])]], 'castle'],
  // desert
  ['pyramid', 'Build a pyramid: a 3 by 3 square with 1 block on top', 'arrow-up', C => bbFloor(C, bbOpaque, 3, 3, (o, i, j, k) => bbOpaque(C.b(i + 1, j + 1, k + 1)))],
  ['well', 'Build a well: Stone on all 4 sides of Water', 'drop', C => bbPlus(C, bbV(10), bbV(3))],
  ['palm', 'Plant a palm tree: 3 Logs with Leaves on top', 'sparkle', C => bbSeq(C, BB_PALM)],
  ['cactusrow', 'Grow a cactus fence: 4 Cactus in a row', 'sparkle', C => bbRow(C, bbV(24), 4)],
  ['oasis', 'Big project: an oasis', 'drop', null, [
    ['A pond: 4 Water in a row', C => bbRow(C, bbV(10), 4)],
    ['Two palm trees: 3 Logs with Leaves on top, twice', C => bbSeqN(C, BB_PALM, 2)],
    ['A tent: 3 Wool in a row, 2 high', C => bbWall(C, BB_WOOL, 3, 2)],
    ['A campfire: a Lamp next to the tent', C => bbNext(C, bbV(22), BB_WOOL)]], 'oasis'],
  ['town', 'Big project: a desert town', 'home', null, [
    ['A road: 6 Stone in a row', C => bbRow(C, bbV(3), 6)],
    ['A house: 4 Brick in a row, 2 high', C => bbWall(C, bbV(8), 4, 2)],
    ['A street lamp: a Lamp on top of 2 Logs', C => bbSeq(C, BB_POST)]], 'town'],
  // flat
  ['pool', 'Build a pool: Water with blocks on all 4 sides', 'drop', C => bbPlus(C, bbV(10), bbOpaque)],
  ['longwall', 'Build a long wall: 8 blocks in a row, 2 high', 'blocks', C => bbWall(C, bbOpaque, 8, 2)],
  ['rainbow', 'Make a rainbow path: 6 different blocks in a row', 'palette', C => bbRow(C, bbOpaque, 6, o => {
    for (let s = 0; s + 6 <= o.length; s++) if (new Set(o.slice(s, s + 6).map(n => C.w[n])).size == 6) return true;
    return false;
  })],
  ['checker', 'Make a checkerboard: 3 by 3, two colours taking turns', 'skill-pattern', C => bbFloor(C, bbOpaque, 3, 3, (o, i, j, k) => {
    const a = C.b(i, j, k), b = C.b(i + 1, j, k);
    if (a == b) return false;
    for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) if (C.b(i + x, j + y, k) != ((x + y) % 2 ? b : a)) return false;
    return true;
  })],
  ['playground', 'Big project: a playground', 'ball', null, [
    ['A slide: 3 Blue Wool steps going up', C => bbStairs(C, bbV(13), 3)],
    ['A sandbox: Sand 2 by 2', C => bbFloor(C, bbV(9), 2, 2)],
    ['A swing: 2 Log posts 3 tall, with a gap between', C => {
      const s = bbSeqs(C, bbTall(bbV(5), 3));
      for (const a of s) for (const b of s) {
        const [i, j, k] = bbXYZ(a[0]), [x, y, z] = bbXYZ(b[0]), d = Math.abs(i - x) + Math.abs(j - y);
        if (k == z && (i == x || j == y) && d >= 2 && d <= 3) return a.concat(b);
      }
      return null;
    }],
    ['Friends to play with: 3 animals (More, Add animal)', C => (C.an >= 3 ? [] : null)]], 'playground'],
  ['bigcastle', 'Big project: a big castle', 'crown', null, [
    ['A wall: 6 Stone in a row, 2 high', C => bbWall(C, bbV(3), 6, 2)],
    ['A tower: 5 Stone tall', C => bbSeq(C, bbTall(bbV(3), 5))],
    ['A moat: 4 Water in a row', C => bbRow(C, bbV(10), 4)],
    ['A light: a Lamp on top of the Stone', C => bbSeq(C, [bbB(bbV(3)), BB_LAMP])]], 'castle'],
  // beach
  ['lighthouse', 'Build a lighthouse: 3 Beach Stripe with a Lamp on top', 'sparkle', C => bbSeq(C, bbTall(bbV(28), 3).concat([BB_LAMP]))],
  ['sandcastle', 'Build a sandcastle: Sand 2 by 2, 2 high', 'crown', C => bbFloor(C, bbV(9), 2, 2, (o, i, j, k) => [0, 1].every(x => [0, 1].every(y => C.b(i + x, j + y, k + 1) == 9)))],
  ['umbrella', 'Put up a beach umbrella: 2 Logs with Beach Stripe on top', 'sparkle', C => bbSeq(C, [BB_LOG, BB_LOG, bbB(bbV(28))])],
  ['pier', 'Build a pier: 5 Planks in a row over the sea', 'drop', C => bbRow(C, bbV(4), 5, bbWet(C))],
  ['beachhouse', 'Big project: a beach house', 'home', null, [
    ['A deck: Planks 3 by 3', C => bbFloor(C, bbV(4), 3, 3)],
    ['Walls: 3 Wool in a row, 2 high', C => bbWall(C, BB_WOOL, 3, 2)],
    ['A window: Glass between 2 Wool', C => bbNext(C, bbV(7), BB_WOOL, 1)],
    ['A porch light: a Lamp next to the Wool', C => bbNext(C, bbV(22), BB_WOOL)]], 'beach house'],
  ['ship', 'Big project: a pirate ship', 'drop', null, [
    ['The ship: 5 Planks in a row, all on the sea', C => bbRow(C, bbV(4), 5, bbWet(C, 1))],
    ['The mast: 3 Logs on top of the Planks', C => bbSeq(C, [BB_PLK, BB_LOG, BB_LOG, BB_LOG])],
    ['The sail: Wool next to the mast', C => bbNext(C, BB_WOOL, bbV(5))],
    ['A lookout light: a Lamp on top of the mast', C => bbSeq(C, [BB_LOG, BB_LAMP])]], 'pirate ship'],
  // snow
  ['snowman', 'Build a snowman: 2 Snow blocks with a Pumpkin head', 'sparkle', C => bbSeq(C, BB_SNOWMAN)],
  ['snowfamily', 'Build a snowman family: 3 snowmen', 'users', C => bbSeqN(C, BB_SNOWMAN, 3)],
  ['igloo', 'Build an igloo: a ring of 8 Ice Brick', 'home', C => bbRing(C, bbV(30))],
  ['skijump', 'Build a ski jump: 4 Snow steps going up', 'arrow-up', C => bbStairs(C, bbV(11), 4)],
  ['village', 'Big project: a snowy village', 'home', null, [
    ['A cabin: 4 Logs in a row, 2 high', C => bbWall(C, bbV(5), 4, 2)],
    ['A roof: 4 Roof Tiles in a row on top of the Logs', C => bbRow(C, bbV(31), 4, o => o.every(n => { const [i, j, k] = bbXYZ(n); return C.b(i, j, k - 1) == 5; }))],
    ['A warm light: a Lamp next to a Log', C => bbNext(C, bbV(22), bbV(5))]], 'village'],
  ['palace', 'Big project: an ice palace', 'crown', null, [
    ['Walls: 5 Ice Brick in a row, 2 high', C => bbWall(C, bbV(30), 5, 2)],
    ['A tower: 5 Ice Brick tall', C => bbSeq(C, bbTall(bbV(30), 5))],
    ['A window: Glass between 2 Ice Brick', C => bbNext(C, bbV(7), bbV(30), 1)],
    ['Ice lights: a Lamp on top of an Ice Brick', C => bbSeq(C, [bbB(bbV(30)), BB_LAMP])]], 'ice palace'],
  // sky
  ['cloudbridge', 'Build a cloud bridge: 5 Cloud in a row', 'balloon', C => bbRow(C, bbV(33), 5)],
  ['crystal', 'Build a crystal tower: 5 Crystal tall', 'sparkle', C => bbSeq(C, bbTall(bbV(34), 5))],
  ['balloon', 'Make a hot air balloon: 2 Wool on top of Planks', 'balloon', C => bbSeq(C, [BB_PLK, bbB(BB_WOOL), bbB(BB_WOOL)])],
  ['stars', 'Light up the night: 3 Lamps at night (More, Night)', 'moon', C => { const o = C.cells.filter(n => C.w[n] == 22); return C.night && o.length >= 3 ? o : null; }],
  ['skycastle', 'Big project: a castle in the clouds', 'crown', null, [
    ['Cloud walls: 5 Cloud in a row, 2 high', C => bbWall(C, bbV(33), 5, 2)],
    ['Crystal towers: 2 Crystal towers, 3 tall', C => bbSeqN(C, bbTall(bbV(34), 3), 2)],
    ['A gate: Glass between 2 Cloud', C => bbNext(C, bbV(7), bbV(33), 1)],
    ['Lights: a Lamp on top of a Crystal tower', C => bbSeq(C, [bbB(bbV(34)), BB_LAMP])]], 'cloud castle'],
  ['rocket', 'Big project: a rocket', 'rocket', null, [
    ['A launch pad: Stone 3 by 3', C => bbFloor(C, bbV(3), 3, 3)],
    ['The rocket: 4 Blue Wool tall on the Stone', C => bbSeq(C, [bbB(bbV(3))].concat(bbTall(bbV(13), 4)))],
    ['A nose: Pink Wool on top of the Blue Wool', C => bbSeq(C, [bbB(bbV(13)), bbB(bbV(12))])],
    ['A window: Glass between 2 Blue Wool, one on top of the other', C => bbSeq(C, [bbB(bbV(13)), bbB(bbV(7)), bbB(bbV(13))])]], 'rocket'],
];
const BB_GBLK = { flowers: [17, 5], snow5: [11, 5], cactus: [24, 3], coral: [27, 5], ice: [30, 6], cloud: [33, 8] }; // themed: block, how many
const BB_GREST = 'stamp3 pethouse night boom fifty zoo tall10 kinds10 gal';
const BB_WG = { island: 'ten flowers kinds tower', mountain: 'ten snow5 tower kinds', desert: 'ten cactus kinds tower', flat: 'ten kinds tower',
  beach: 'ten coral kinds tower', snow: 'ten ice tower kinds', sky: 'ten cloud tower kinds' };
// G-BB3: the themed goals and the two big projects of each kind of world
const BB_TH = { island: 'bridge raft garden pen', mountain: 'stairs peak cabin lavahut', desert: 'pyramid well palm cactusrow', flat: 'pool longwall rainbow checker',
  beach: 'lighthouse sandcastle umbrella pier', snow: 'snowman snowfamily igloo skijump', sky: 'cloudbridge crystal balloon stars' };
const BB_PJ = { island: 'farm harbour', mountain: 'mine castle', desert: 'oasis town', flat: 'playground bigcastle', beach: 'beachhouse ship', snow: 'village palace', sky: 'skycastle rocket' };
// a world's kind: saved as t (G-01b); an older world's from its name ("Mountains 2"), else an island
const bbWType = w => (w && BB_WG[w.t] ? w.t : ((BBWT.find(q => w && typeof w.name == 'string' && w.name.startsWith(q[1])) || ['island'])[0]));
const bbGoalId = id => BB_GOALS.find(g => g[0] == id);
const bbWGoals = w => { const t = bbWType(w); return (BB_WG[t] + ' ' + BB_TH[t] + ' ' + BB_PJ[t] + ' ' + BB_GREST).split(' ').map(bbGoalId); };
const bbGoalsOf = w => (w && w.goals && typeof w.goals == 'object' ? w.goals : {});
const bbGoalN = w => bbWGoals(w).filter(g => bbGoalsOf(w)[g[0]]).length;
// G-BB3: a big project's steps done (saved per world as pj {id: n}; a done goal is all its steps)
const bbPjOf = w => (w && w.pj && typeof w.pj == 'object' && !Array.isArray(w.pj) ? w.pj : {});
const bbPjN = (w, G) => (bbGoalsOf(w)[G[0]] ? G[4].length : Math.max(0, Math.min(G[4].length - 1, bbPjOf(w)[G[0]] | 0)));
// the line a goal shows and says: a big project names its next step
const bbGoalLine = (w, G) => { if (!G[4]) return G[1]; const s = bbPjN(w, G); return s >= G[4].length ? G[1] : `${G[1]}, step ${s + 1} of ${G[4].length}: ${G[4][s][0]}`; };
/* the goals still to do, in the order they are shown: Build 10 blocks first; then a big project already started; then the world's
   own goals and the others taking turns, each list turned two places a day by the date (the same all day; in a few days every goal
   has been first) */
function bbGoalNext(w, n = 3, key = today()) {
  const t = bbWType(w), g = bbGoalsOf(w), all = bbWGoals(w), [y, m, d] = String(key).split('-').map(Number);
  const h = (Math.round((Date.UTC(y || 2026, (m || 1) - 1, d || 1) / 864e5)) * 2 + bbHash('goals' + t)) >>> 0;
  const own = new Set((BB_WG[t] + ' ' + BB_TH[t] + ' ' + BB_PJ[t]).split(' ').filter(id => !['ten', 'kinds', 'tower'].includes(id)));
  const turn = a => (a.length ? a.slice(h % a.length).concat(a.slice(0, h % a.length)) : a).filter(G => !g[G[0]]);
  const A = turn(all.filter(G => own.has(G[0]))), B = turn(all.filter(G => !own.has(G[0]) && G[0] != 'ten'));
  const o = all.filter(G => G[0] == 'ten' && !g.ten).concat(A.filter(G => G[4] && bbPjN(w, G) > 0));
  for (const G of o) if (A.includes(G)) A.splice(A.indexOf(G), 1);
  while (A.length || B.length) { if (A.length) o.push(A.shift()); if (B.length) o.push(B.shift()); }
  return o.slice(0, n);
}
// the big project shown in the scene: the one started furthest, else one of the goals shown now
function bbPjCur(w, key = today()) {
  let best = null;
  for (const G of bbWGoals(w)) if (G[4] && !bbGoalsOf(w)[G[0]] && bbPjN(w, G) > 0 && (!best || bbPjN(w, G) > bbPjN(w, best))) best = G;
  return best || bbGoalNext(w, 3, key).find(G => G[4]) || null;
}
// the built mask (G-BB3): a bit a cell, saved as base64 (448 bytes); '' when nothing is marked; anything damaged reads as nothing
const bbMaskEnc = m => {
  const b = new Uint8Array(m.length >> 3);
  let any = 0;
  for (let n = 0; n < m.length; n++) if (m[n]) { b[n >> 3] |= 1 << (n & 7); any = 1; }
  return any ? btoa(String.fromCharCode(...b)) : '';
};
const bbMaskDec = s => {
  const m = new Uint8Array(BW * BD * BH);
  try {
    if (typeof s == 'string' && s) { const b = atob(s); if (b.length * 8 >= m.length) for (let n = 0; n < m.length; n++) m[n] = (b.charCodeAt(n >> 3) >> (n & 7)) & 1; }
  } catch (e) {}
  return m;
};
// the goals a world's blocks meet now: [[G, cells, steps]]; themed goals, and for a big project how many steps in a row from its next one
function bbGoalsMet(world, w, mk, o) {
  const C = bbGC(w, mk, o), done = bbGoalsOf(world), out = [];
  for (const G of bbWGoals(world)) {
    if (done[G[0]] || !(G[3] || G[4])) continue;
    if (G[3]) { const r = G[3](C); if (r) out.push([G, r, 0]); continue; }
    const s0 = bbPjN(world, G), cells = [];
    let s = s0;
    while (s < G[4].length) { const r = G[4][s][1](C); if (!r) break; cells.push(...r); s++; }
    if (s > s0) out.push([G, cells, s]);
  }
  return out;
}

/* ---- the builder's logic, with no screen: camera, drawing, hit test, targets, blueprint layers, undo ----
   bbMake(w, goal, mode): w the world (Uint8Array), goal a Map index -> block for a blueprint (or null), mode the blueprint's kind
   (copy, count, pat, pic, fix; G-01b: only copy and pat show see-through blocks). The play screen sizes it (size),
   draws it (render) and sends it taps (tap). Coordinates passed in are canvas pixels (CSS px x dpr). */
function bbMake(w, goal, mode) {
  const E = {
    w, goal: goal || null, mode: goal ? mode || 'copy' : null, base: w.slice(), tries: new Map(), sel: 4, tool: 'build', side: false, miss: 0, missAt: new Set(), undo: [], redo: [], placed: new Set(),
    zoom: 1, F: [8, 8, 2], ang: 0, rot: 0, night: false, faces: [], W: 320, H: 320, dpr: 1, a0: 10, drop: null,
  };
  const get = E.get = (i, j, k) => (i < 0 || j < 0 || k < 0 || i >= BW || j >= BD || k >= BH ? 0 : E.w[bbI(i, j, k)]);
  E.a = () => E.a0 * E.zoom;
  E.size = (W, H, dpr) => {
    E.W = W; E.H = H; E.dpr = dpr || 1;
    E.a0 = Math.min(W / (BW + BD + 2), H / ((BW + BD) / 2 + 7));
  };
  E.zMin = () => .9;
  E.zMax = () => Math.max(3.6, 64 * E.dpr / E.a0);
  // world (x, y, z) -> canvas point; the focus F sits in the middle of the canvas
  E.proj = (X, Y, Z) => {
    const c = Math.cos(E.ang), s = Math.sin(E.ang), A = E.a(), dx = X - E.F[0], dy = Y - E.F[1];
    const rx = dx * c - dy * s, ry = dx * s + dy * c;
    return [E.W / 2 + (rx - ry) * A, E.H / 2 + (rx + ry) * A / 2 - (Z - E.F[2]) * A];
  };
  // canvas point -> world (x, y) on the flat plane at height z
  E.unproj = (px, py, z) => {
    const c = Math.cos(E.ang), s = Math.sin(E.ang), A = E.a();
    const u = (px - E.W / 2) / A, v = 2 * (py - E.H / 2 + (z - E.F[2]) * A) / A, rx = (u + v) / 2, ry = (v - u) / 2;
    return [rx * c + ry * s + E.F[0], -rx * s + ry * c + E.F[1]];
  };
  E.clamp = () => {
    E.zoom = Math.max(E.zMin(), Math.min(E.zMax(), E.zoom));
    E.F[0] = Math.max(0, Math.min(BW, E.F[0]));
    E.F[1] = Math.max(0, Math.min(BD, E.F[1]));
  };
  // move the view so the world follows the finger (dx, dy canvas px)
  E.pan = (dx, dy) => {
    const A = E.a(), c = Math.cos(E.ang), s = Math.sin(E.ang);
    const drx = (-dx / A - 2 * dy / A) / 2, dry = (-2 * dy / A + dx / A) / 2;
    E.F[0] += drx * c + dry * s;
    E.F[1] += -drx * s + dry * c;
    E.clamp();
  };
  // zoom by factor k around canvas point (px, py) (the middle by default: Closer / Farther keep the centre)
  E.zoomAt = (k, px = E.W / 2, py = E.H / 2) => {
    const before = E.unproj(px, py, E.F[2]);
    E.zoom *= k;
    E.clamp();
    const after = E.unproj(px, py, E.F[2]);
    E.F[0] += before[0] - after[0];
    E.F[1] += before[1] - after[1];
    E.clamp();
  };
  // where the view opens: close up (block tops >= 52 CSS px), centred on the island or on the blueprint
  E.home = () => {
    const tops = [];
    let box = null;
    if (E.goal) {
      for (const i of E.goal.keys()) {
        const x = i % BW, y = Math.floor(i / BW) % BD, z = Math.floor(i / (BW * BD));
        box = box ? [Math.min(box[0], x), Math.min(box[1], y), Math.min(box[2], z), Math.max(box[3], x), Math.max(box[4], y), Math.max(box[5], z)] : [x, y, z, x, y, z];
      }
      const wx = box[3] - box[0] + 1, wy = box[4] - box[1] + 1, hz = box[5] + 1;
      const fit = Math.min(.82 * E.W / (wx + wy), .72 * E.H / ((wx + wy) / 2 + hz));
      E.F = [(box[0] + box[3] + 1) / 2, (box[1] + box[4] + 1) / 2, (box[5] + 1) / 2 + .5];
      E.zoom = Math.max(26 * E.dpr, Math.min(fit, 46 * E.dpr)) / E.a0;
    } else {
      for (let i = 0; i < BW; i++) for (let j = 0; j < BD; j++) { const t = E.topZ(i, j); if (t > 0) tops.push(t); }
      const mean = tops.length ? tops.reduce((a, b) => a + b, 0) / tops.length : 1;
      E.F = [BW / 2, BD / 2, Math.max(1, mean)];
      E.zoom = Math.max(1, Math.min(3.4, 26 * E.dpr / E.a0));
    }
    E.clamp();
  };
  // the first cell above the solid blocks of a column (deco counts as empty), from height k
  E.topZ = (i, j, k = 0) => {
    let z = BH - 1;
    while (z >= k && !bbSolid(get(i, j, z))) z--;
    return z + 1;
  };
  E.above = (i, j, k) => { while (k < BH && bbSolid(get(i, j, k))) k++; return k; };

  /* blueprint layers: the lowest height with a see-through block still to build. Only that layer can be built (and tapped). */
  E.ghosts = () => E.mode == 'copy' || E.mode == 'pat';
  E.layer = () => {
    if (!E.goal) return null;
    let L = null;
    for (const [i, v] of E.goal) if (E.w[i] != v) { const z = Math.floor(i / (BW * BD)); if (L == null || z < L) L = z; }
    return L;
  };
  E.todo = () => {
    if (E.goal && !E.ghosts()) return E.mode == 'count' ? [] : [...E.goal].filter(([i, v]) => E.w[i] != v && E.ready(i)).map(([i]) => i);
    const L = E.layer();
    return L == null ? [] : [...E.goal].filter(([i, v]) => E.w[i] != v && Math.floor(i / (BW * BD)) == L).map(([i]) => i);
  };
  E.prog = () => (!E.goal ? 0 : E.mode == 'count' ? E.mine().length : [...E.goal].filter(([i, v]) => E.w[i] == v).length);
  E.done = () => !!E.goal && (E.mode == 'count' ? E.fits(E.mine()) == 'done' : E.prog() == E.goal.size);
  /* G-01b, the builds with no see-through blocks (pic, fix): a cell can be built when something holds it (a block under it or beside it) */
  E.ready = i => {
    const a = i % BW, b = Math.floor(i / BW) % BD, z = Math.floor(i / (BW * BD));
    return z == 0 || bbSolid(get(a, b, z - 1)) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => bbSolid(get(a + dx, b + dy, z)));
  };
  /* count builds: the blocks the child built (not the ground), and whether they fit the size asked, any way round:
     'done' (exactly that block), 'ok' (it can still become it), or what is too big: 'w', 'h' */
  E.dims = E.goal && E.mode == 'count' ? bbDims(E.goal) : null;
  E.mine = () => { const o = []; for (let n = 0; n < E.w.length; n++) if (E.w[n] && E.w[n] != E.base[n]) o.push(n); return o; };
  E.box = cells => {
    if (!cells.length) return [0, 0, 0];
    let b = null;
    for (const n of cells) { const x = n % BW, y = Math.floor(n / BW) % BD, z = Math.floor(n / (BW * BD)); b = b ? [Math.min(b[0], x), Math.min(b[1], y), Math.min(b[2], z), Math.max(b[3], x), Math.max(b[4], y), Math.max(b[5], z)] : [x, y, z, x, y, z]; }
    return [b[3] - b[0] + 1, b[4] - b[1] + 1, b[5] - b[2] + 1];
  };
  E.fits = cells => {
    const D = E.dims, [x, y, z] = E.box(cells);
    if (z > D.h) return 'h';
    if (!(x <= D.w && y <= D.d) && !(x <= D.d && y <= D.w)) return 'w';
    return cells.length == D.w * D.d * D.h ? 'done' : 'ok';
  };

  /* history: whole states (blocks + mistakes), so Undo / Redo bring back the progress and the mistake count with the blocks */
  const state = () => ({ w: E.w.slice(), miss: E.miss, at: [...E.missAt] });
  const restore = s => { E.w.set(s.w); E.miss = s.miss; E.missAt = new Set(s.at); };
  E.push = () => { E.undo.push(state()); if (E.undo.length > 40) E.undo.shift(); E.redo.length = 0; };
  E.doUndo = () => { if (!E.undo.length) return false; E.redo.push(state()); restore(E.undo.pop()); return true; };
  E.doRedo = () => { if (!E.redo.length) return false; E.undo.push(state()); restore(E.redo.pop()); return true; };

  /* drawing: painter's order (far to near, low to high) at any turn angle; o.fast = flat colours (while the view turns);
     o.x = the 2D context (null: only the faces for hit testing). Records E.faces: {i, j, k, f, nx, ny, poly, ghost, deco}. */
  E.render = (o = {}) => {
    const x = o.x, fast = !!o.fast || !x, A = E.a(), c = Math.cos(E.ang), s = Math.sin(E.ang), F = E.F, cx = E.W / 2, cy = E.H / 2;
    const P = (X, Y, Z) => { const dx = X - F[0], dy = Y - F[1], rx = dx * c - dy * s, ry = dx * s + dy * c; return [cx + (rx - ry) * A, cy + (rx + ry) * A / 2 - (Z - F[2]) * A]; };
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([nx, ny]) => {
      const rx = nx * c - ny * s, ry = nx * s + ny * c;
      return { nx, ny, vis: rx + ry > 1e-6, left: rx - ry < 0 };
    }).filter(q => q.vis);
    const showG = !!E.goal && E.ghosts(), L = showG ? E.layer() : null, faces = [], items = [], pat = E.mode == 'pat';
    const drop = E.drop;
    for (let k = 0; k < BH; k++) for (let j = 0; j < BD; j++) for (let i = 0; i < BW; i++) {
      const idx = bbI(i, j, k), v = E.w[idx];
      let g = 0;
      if (!v) { if (showG && E.goal.has(idx)) g = E.goal.get(idx); else continue; }
      else if (!BLOCKS[v]) continue;
      if (v) {
        // skip blocks with no face open to the view
        const B = BLOCKS[v], open = (dv) => !bbOpaque(dv) && !(B.see && dv == v);
        if (!B.deco && !open(get(i, j, k + 1)) && !sides.some(q => open(get(i + q.nx, j + q.ny, k)))) continue;
      }
      const dx = i + .5 - F[0], dy = j + .5 - F[1];
      items.push({ i, j, k, v, g, key: (dx * c - dy * s + dx * s + dy * c) * 64 + k });
    }
    items.sort((p, q) => p.key - q.key);
    const tf = (img, O, U, V, grow) => {
      let o0 = O[0], o1 = O[1], u0 = U[0], u1 = U[1], v0 = V[0], v1 = V[1];
      if (grow) { // overlap neighbours by about half a pixel, so no hairline seams show
        const eu = .7 / (Math.hypot(u0, u1) || 1), ev = .7 / (Math.hypot(v0, v1) || 1);
        o0 -= (u0 * eu + v0 * ev) / 2; o1 -= (u1 * eu + v1 * ev) / 2; u0 *= 1 + eu; u1 *= 1 + eu; v0 *= 1 + ev; v1 *= 1 + ev;
      }
      x.setTransform(u0 / BBTP, u1 / BBTP, v0 / BBTP, v1 / BBTP, o0, o1);
      x.drawImage(img, 0, 0);
    };
    const poly4 = (O, U, V) => [O, [O[0] + U[0], O[1] + U[1]], [O[0] + U[0] + V[0], O[1] + U[1] + V[1]], [O[0] + V[0], O[1] + V[1]]];
    const fillPoly = (pts, style) => {
      x.fillStyle = style; x.beginPath(); x.moveTo(...pts[0]); for (let n = 1; n < pts.length; n++) x.lineTo(...pts[n]); x.closePath(); x.fill();
    };
    // the faces of one cube at (i, j, k + dz): top and the visible sides that are open
    const cube = (it, cb) => {
      const { i, j, k } = it, dz = it.dz || 0, z1 = k + 1 + dz, z0 = k + dz;
      const O = P(i, j, z1), Ux = P(i + 1, j, z1), Vy = P(i, j + 1, z1);
      cb('top', 0, 0, O, [Ux[0] - O[0], Ux[1] - O[1]], [Vy[0] - O[0], Vy[1] - O[1]]);
      for (const q of sides) {
        let e0, e1;
        if (q.nx == 1) { e0 = [i + 1, j]; e1 = [i + 1, j + 1]; } else if (q.nx == -1) { e0 = [i, j + 1]; e1 = [i, j]; }
        else if (q.ny == 1) { e0 = [i + 1, j + 1]; e1 = [i, j + 1]; } else { e0 = [i, j]; e1 = [i + 1, j]; }
        const So = P(e0[0], e0[1], z1), S1 = P(e1[0], e1[1], z1), Sb = P(e0[0], e0[1], z0);
        cb(q.left ? 'l' : 'r', q.nx, q.ny, So, [S1[0] - So[0], S1[1] - So[1]], [Sb[0] - So[0], Sb[1] - So[1]]);
      }
    };
    for (const it of items) {
      const { i, j, k, v, g } = it;
      if (g) { // a see-through blueprint block
        const cur = k === L, al = cur ? .62 : .1;
        if (x) {
          x.globalAlpha = al;
          const fl = bbFlat3(g), im = fast || pat ? null : bbFaceImgs(g);
          // a pattern build's next blocks are white: the colour is the question
          if (pat) x.globalAlpha = cur ? .5 : .12;
          cube(it, (f, nx, ny, O, U, V) => { if (im) tf(im[(f == 'top' ? 't' : f) + (E.night ? 'n' : '')], O, U, V, false); else fillPoly(poly4(O, U, V), pat ? bbCol(f == 'top' ? 'white' : f == 'l' ? 'white-2' : 'white-3') : fl[f == 'top' ? 0 : f == 'l' ? 1 : 2]); });
          x.setTransform(1, 0, 0, 1, 0, 0);
          x.globalAlpha = 1;
          if (cur) { // a high-contrast outline: dark under a white dashed line
            const outline = () => { x.beginPath(); cube(it, (f, nx, ny, O, U, V) => { const p = poly4(O, U, V); x.moveTo(...p[0]); for (let n = 1; n < 4; n++) x.lineTo(...p[n]); x.closePath(); }); };
            x.lineJoin = 'round'; x.strokeStyle = bbA('ink', .78); x.lineWidth = Math.max(2, A * .09); x.setLineDash([]); outline(); x.stroke();
            x.strokeStyle = bbCol('white'); x.lineWidth = Math.max(1.2, A * .045); x.setLineDash([A * .18, A * .1]); outline(); x.stroke(); x.setLineDash([]);
          }
        }
        if (cur) cube(it, (f, nx, ny, O, U, V) => faces.push({ i, j, k, f: f == 'top' ? 'top' : 'side', nx, ny, poly: poly4(O, U, V), ghost: 1 }));
        continue;
      }
      const B = BLOCKS[v];
      if (drop && drop.i == bbI(i, j, k)) it.dz = drop.dz || 0;
      if (B.deco) {
        const p = P(i + .5, j + .5, k + (it.dz || 0)), sz = A * (B.k == 'pet' ? 2.4 : 1.5); // the pet drawing has room around it
        if (x) {
          x.setTransform(1, 0, 0, 1, 0, 0);
          const img = B.k == 'pet' ? (o.pet || null) : (fast ? null : bbSprite(B.k));
          if (img) x.drawImage(img, p[0] - sz / 2, p[1] - sz * .94, sz, sz);
          else { x.fillStyle = bbCol(B.k == 'pet' ? 'green' : B.k == 'mush' ? 'red' : 'pink'); x.beginPath(); x.arc(p[0], p[1] - A * .5, A * .35, 0, 7); x.fill(); }
        }
        faces.push({ i, j, k, f: 'top', deco: 1, poly: [[p[0] - A * .55, p[1] - A * 1.3], [p[0] + A * .55, p[1] - A * 1.3], [p[0] + A * .55, p[1] + A * .2], [p[0] - A * .55, p[1] + A * .2]] });
        continue;
      }
      const im = fast ? null : bbFaceImgs(v), fl = x ? bbFlat3(v) : null;
      const open = dv => !bbOpaque(dv) && !(B.see && dv == v);
      cube(it, (f, nx, ny, O, U, V) => {
        if (f == 'top' ? !open(get(i, j, k + 1)) : !open(get(i + nx, j + ny, k))) return;
        if (x) {
          if (im) tf(im[(f == 'top' ? 't' : f) + (E.night ? 'n' : '')], O, U, V, !B.see);
          else fillPoly(poly4(O, U, V), fl[f == 'top' ? 0 : f == 'l' ? 1 : 2]);
          if (im && f == 'top') { // soft shade where taller blocks stand next to this top
            let n = 0;
            for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (bbOpaque(get(i + a, j + b, k + 1))) n++;
            if (n) { x.setTransform(1, 0, 0, 1, 0, 0); fillPoly(poly4(O, U, V), bbA('ink', Math.min(.24, n * .07))); }
          }
        }
        faces.push({ i, j, k, f: f == 'top' ? 'top' : 'side', nx, ny, poly: poly4(O, U, V) });
      });
    }
    if (x) x.setTransform(1, 0, 0, 1, 0, 0);
    E.faces = faces;
    return faces;
  };
  const inPoly = (px, py, P) => {
    let r = false;
    for (let a = 0, b = P.length - 1; a < P.length; b = a++) {
      const [xa, ya] = P[a], [xb, yb] = P[b];
      if ((ya > py) != (yb > py) && px < (xb - xa) * (py - ya) / (yb - ya) + xa) r = !r;
    }
    return r;
  };
  // the front-most face under a canvas point (f: optional filter); null = none
  E.hit = (px, py, f) => {
    for (let n = E.faces.length - 1; n >= 0; n--) { const q = E.faces[n]; if ((!f || f(q)) && inPoly(px, py, q.poly)) return q; }
    return null;
  };
  // the ground cell under a canvas point (the plane z = 0), or null outside the island
  E.ground = (px, py) => {
    const [gx, gy] = E.unproj(px, py, 0), i = Math.floor(gx), j = Math.floor(gy);
    return i >= 0 && j >= 0 && i < BW && j < BD ? { i, j, k: -1, f: 'top', ground: 1 } : null;
  };
  // the cell a Build tap fills: on top of the tapped column (or beside the face with E.side); {high} when the column is full
  E.target = (px, py) => {
    const h = E.hit(px, py, q => !q.ghost) || E.ground(px, py);
    if (!h) return null;
    if (h.deco) return { i: h.i, j: h.j, k: h.k };
    let { i, j } = h, k;
    if (E.side && h.f == 'side') {
      i += h.nx; j += h.ny; k = h.k;
      if (i < 0 || j < 0 || i >= BW || j >= BD || bbSolid(get(i, j, k))) return null;
    } else k = E.above(i, j, h.ground ? 0 : h.k + 1);
    return k >= BH ? { high: 1 } : { i, j, k };
  };
  // the cells a tool fills from t0 to t1 (a drag); one cell for a tap
  E.cells = (t0, t1, tool = E.tool) => {
    t1 = t1 || t0;
    const o = [];
    const line = (a0, b0, a1, b1) => {
      const r = [], dx = Math.abs(a1 - a0), dy = Math.abs(b1 - b0), sx = a0 < a1 ? 1 : -1, sy = b0 < b1 ? 1 : -1;
      let e = dx - dy;
      for (let n = 0; n < 64; n++) { r.push([a0, b0]); if (a0 == a1 && b0 == b1) break; const e2 = 2 * e; if (e2 > -dy) { e -= dy; a0 += sx; } if (e2 < dx) { e += dx; b0 += sy; } }
      return r;
    };
    if (tool == 'build') o.push([t0.i, t0.j, t0.k, E.sel]);
    else if (tool == 'line' || tool == 'wall') for (const [a, b] of line(t0.i, t0.j, t1.i, t1.j)) for (let n = 0; n < (tool == 'wall' ? 3 : 1); n++) o.push([a, b, t0.k + n, E.sel]);
    else if (tool == 'floor' || tool == 'clear') {
      for (let a = Math.min(t0.i, t1.i); a <= Math.max(t0.i, t1.i); a++) for (let b = Math.min(t0.j, t1.j); b <= Math.max(t0.j, t1.j); b++) o.push([a, b, t0.k, tool == 'clear' ? 0 : E.sel]);
    } else if (tool == 'stamp') {
      const st = BBSTAMPS[E.stamp || 0], q = ((E.rot % 4) + 4) % 4;
      for (const [dx, dy, dz, v] of st.c) {
        const [rx, ry] = q == 0 ? [dx, dy] : q == 1 ? [dy, -dx] : q == 2 ? [-dx, -dy] : [-dy, dx];
        o.push([t0.i + rx, t0.j + ry, t0.k + dz, v]);
      }
    }
    const inB = c => c[0] >= 0 && c[1] >= 0 && c[2] >= 0 && c[0] < BW && c[1] < BD && c[2] < BH;
    return o.filter(c => inB(c) && (tool == 'clear' ? !!get(c[0], c[1], c[2]) : !bbSolid(get(c[0], c[1], c[2]))));
  };
  // put cells in (one history step); returns the indices placed
  E.put = cells => {
    if (!cells.length) return [];
    E.push();
    const out = [];
    if (cells.some(q => q[3] == BB_PET)) for (let n = 0; n < E.w.length; n++) if (E.w[n] == BB_PET) E.w[n] = 0;
    for (const [a, b, z, v] of cells) { const n = bbI(a, b, z); E.w[n] = v; if (v) { out.push(n); E.placed.add(n); } }
    return out;
  };
  // a deco block (flower, mushroom, pet) needs a block or water under it
  E.decoOk = (i, j, k, v) => !BLOCKS[v].deco || k == 0 || bbOpaque(get(i, j, k - 1)) || get(i, j, k - 1) == 10;

  /* a short tap at a canvas point. Returns what happened: {kind: 'place'|'break'|'light'|'wrong'|'miss'|'none'|'high'|'deco'|'notnt', ...};
     the screen adds sound, messages, effects and saving. A Build tap on TNT builds on top of it: lighting is only the Boom tool. */
  E.tap = (px, py) => {
    if (E.goal) return E.mode == 'count' ? E.cntTap(px, py) : E.ghosts() ? E.bpTap(px, py) : E.aimTap(px, py);
    const T = E.tool;
    if (T == 'break') {
      const h = E.hit(px, py, q => !q.ghost);
      if (!h) return { kind: 'none' };
      const n = bbI(h.i, h.j, h.k), v = E.w[n];
      if (!v) return { kind: 'none' };
      E.push(); E.w[n] = 0;
      return { kind: 'break', cells: [n], v, at: [h.i, h.j, h.k] };
    }
    if (T == 'boom') {
      const h = E.hit(px, py, q => !q.ghost);
      if (h && get(h.i, h.j, h.k) == BB_TNT) return { kind: 'light', at: [h.i, h.j, h.k] };
      return { kind: 'notnt' };
    }
    if (T == 'clear') return { kind: 'none', clear: 1 };
    if (T == 'paint') { // G-MOVES: the block under the finger becomes the chosen block
      const h = E.hit(px, py, q => !q.ghost);
      if (!h || h.deco) return { kind: 'none' };
      const n = bbI(h.i, h.j, h.k), v = E.w[n];
      if (!bbSolid(v) || v == E.sel || !bbSolid(E.sel) || E.sel == BB_TNT) return { kind: 'none', why: v == E.sel ? 'same' : 'paint' };
      E.push();
      E.w[n] = E.sel;
      E.placed.add(n);
      return { kind: 'paint', cells: [n], v, at: [h.i, h.j, h.k] };
    }
    const t = E.target(px, py);
    if (!t) return { kind: 'none', why: 'sky' };
    if (t.high) return { kind: 'high' };
    const cells = E.cells(t, t, T);
    if (!cells.length) return { kind: 'none', why: 'full' };
    if (T != 'stamp' && cells.some(([a, b, z, v]) => !E.decoOk(a, b, z, v))) return { kind: 'deco' };
    return { kind: 'place', cells: E.put(cells), tool: T };
  };
  // a blueprint tap: match it to a see-through block of the current layer, kindly
  E.bpTap = (px, py) => {
    const L = E.layer();
    if (L == null) return { kind: 'none' };
    let idx = null, sure = true;
    const g = E.hit(px, py, q => q.ghost); // 1. a see-through block under the finger
    if (g) idx = bbI(g.i, g.j, g.k);
    if (idx == null) { // 2. the column under the finger: the cell on top of it
      const h = E.hit(px, py, q => !q.ghost) || E.ground(px, py);
      if (h) { const k = E.above(h.i, h.j, h.ground ? 0 : h.k + 1), n = bbI(h.i, h.j, Math.min(k, BH - 1)); if (k == L && E.goal.get(n) && E.w[n] != E.goal.get(n)) idx = n; }
    }
    if (idx == null) { // 3. the nearest see-through block of this layer, within about a block
      let best = null, bd = E.a() * 1.15;
      for (const n of E.todo()) {
        const i = n % BW, j = Math.floor(n / BW) % BD, p = E.proj(i + .5, j + .5, L + .5), d = Math.hypot(p[0] - px, p[1] - py);
        if (d < bd) { bd = d; best = n; }
      }
      idx = best; sure = false;
    }
    if (idx == null) return { kind: 'miss' }; // nowhere near: a tip, never a mistake
    return E.place(idx, sure);
  };
  // build the goal block at idx if the chosen block is right; a wrong block counts one mistake per spot (only when sure);
  // tries: how many wrong blocks this spot had (a pattern build shows the right block from the second)
  E.place = (idx, sure) => {
    const want = E.goal.get(idx);
    if (E.sel != want) {
      const counted = sure && !E.missAt.has(idx);
      if (counted) { E.miss++; E.missAt.add(idx); }
      E.tries.set(idx, (E.tries.get(idx) || 0) + 1);
      return { kind: 'wrong', want, idx, counted, tries: E.tries.get(idx) };
    }
    E.push();
    E.w[idx] = want;
    return { kind: 'place', cells: [idx], layer: E.layer(), win: E.done() };
  };
  /* G-01b: a tap in a build with no see-through blocks (pic, fix): the column under the finger, its lowest block still to build
     (a hole under a roof too); if nothing in that column is wanted, the nearest buildable spot within about a block (a guess, never
     a mistake); a spot that nothing holds yet: wait. */
  E.aimTap = (px, py) => {
    let idx = null, sure = true, wait = false;
    const h = E.hit(px, py, q => !q.ghost) || E.ground(px, py);
    if (h) {
      let { i, j } = h;
      if (E.side && h.f == 'side' && !h.deco) { i += h.nx; j += h.ny; }
      const col = [];
      for (let z = 0; z < BH; z++) { const n = bbI(i, j, z); if (E.goal.has(n) && E.w[n] != E.goal.get(n)) col.push(n); }
      if (col.length) { if (E.ready(col[0])) idx = col[0]; else wait = true; }
    }
    if (idx == null && !wait) {
      let bd = E.a() * 1.15;
      for (const n of E.todo()) {
        const p = E.proj(n % BW + .5, Math.floor(n / BW) % BD + .5, Math.floor(n / (BW * BD)) + 1), d = Math.hypot(p[0] - px, p[1] - py);
        if (d < bd) { bd = d; idx = n; sure = false; }
      }
    }
    if (idx == null) return { kind: wait ? 'wait' : 'miss' };
    return E.place(idx, sure);
  };
  /* G-01b: a tap in a count build: the block goes on top of the column under the finger, anywhere on the ground; a block that would
     make it too wide or too tall is not built and counts one mistake per spot (the message says what the size should be) */
  E.cntTap = (px, py) => {
    const t = E.target(px, py);
    if (!t) return { kind: 'miss' };
    if (t.high) return { kind: 'high' };
    if (t.k < 1) return { kind: 'miss' };
    const n = bbI(t.i, t.j, t.k), mine = E.mine(), f = E.fits(mine.concat(n));
    if (f == 'w' || f == 'h') {
      const counted = !E.missAt.has(n);
      if (counted) { E.miss++; E.missAt.add(n); }
      return { kind: 'big', why: f, idx: n, counted, box: E.box(mine.concat(n)) };
    }
    E.push();
    E.w[n] = E.sel;
    return { kind: 'place', cells: [n], win: E.done(), box: E.box(mine.concat(n)) };
  };
  return E;
}

/* ---- drawn tool icons (24 grid, currentColor; the soft tone at opacity .4, DESIGN_SYSTEM 5.2a); the rest are ICONS ---- */
const BBI = {
  build: '<path opacity=".4" d="M12 2.6l8.6 4.7L12 12 3.4 7.3z"/><path d="M3.4 9.2L11 13.4v8.3l-7.6-4.2zM13 13.4l7.6-4.2v8.3L13 21.7z"/>',
  break: '<path d="M3.4 8.2L10.6 4.6l1.4 3.6-2 3 1.6 3.5-1.4 6-6.8-3.7z"/><path opacity=".4" d="M13.6 4.6l7 3.6v9L13.4 21l1-5.6-1.6-3.6 2-3z"/>',
  stamp: '<circle cx="12" cy="5.2" r="3"/><path d="M10.4 7.6h3.2v4.4h-3.2z"/><rect x="4.6" y="11.6" width="14.8" height="5.4" rx="1.6"/><rect opacity=".4" x="3.4" y="18.6" width="17.2" height="2.6" rx="1.3"/>',
  boom: '<path d="M12 1.8l2.2 5.6 5.6-2.4-2.4 5.6 5.4 2.2-5.4 2.2 2.4 5.6-5.6-2.4L12 23.8l-2.2-5.6-5.6 2.4 2.4-5.6L1.2 12.8l5.4-2.2-2.4-5.6 5.6 2.4z"/><circle opacity=".4" cx="12" cy="12.8" r="4"/>',
  closer: '<circle opacity=".4" cx="10.4" cy="10.4" r="7.4"/><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M15.6 15.6l5.4 5.4M7 10.4h6.8M10.4 7v6.8"/>',
  farther: '<circle opacity=".4" cx="10.4" cy="10.4" r="7.4"/><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M15.6 15.6l5.4 5.4M7 10.4h6.8"/>',
  line: '<rect x="1.8" y="9" width="6" height="6" rx="1.6"/><rect x="9" y="9" width="6" height="6" rx="1.6"/><rect opacity=".4" x="16.2" y="9" width="6" height="6" rx="1.6"/>',
  wall: '<rect x="2" y="3" width="9" height="5.4" rx="1.4"/><rect x="13" y="3" width="9" height="5.4" rx="1.4"/><rect opacity=".4" x="2" y="9.4" width="4" height="5.4" rx="1.4"/><rect x="7.6" y="9.4" width="9" height="5.4" rx="1.4"/><rect opacity=".4" x="18" y="9.4" width="4" height="5.4" rx="1.4"/><rect x="2" y="15.8" width="9" height="5.4" rx="1.4"/><rect x="13" y="15.8" width="9" height="5.4" rx="1.4"/>',
  floor: '<path opacity=".4" d="M12 4l10 5.4L12 14.8 2 9.4z"/><path d="M2 12.2l10 5.4 10-5.4v2.6l-10 5.4-10-5.4z"/>',
  paint: '<path d="M14.6 2.4l7 7-7.6 7.6-7-7z"/><path opacity=".4" d="M6.2 11.2l6.6 6.6-2 2c-1.4 1.4-3.4 1.4-4.8 0l-1.8-1.8c-1.4-1.4-1.4-3.4 0-4.8z"/><path d="M4 18.6l1.4 1.4-2.4 2.4H1.6v-1.4z"/>',
};
const bbIco = (n, sz = 24, cls = '') => BBI[n]
  ? `<svg class="ic${cls ? ' ' + cls : ''}" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">${BBI[n]}</svg>`
  : ico(n, sz, cls);
// a tool button (HERO-BB: 64 px and up, the picture first): a big icon over a short label; o.fab: a round button in the scene with
// the icon only (its name stays as the spoken label)
const bbTB = (id, icon, label, o = {}) => `<button class="bb-tb${o.cls ? ' ' + o.cls : ''}${o.fab ? ' bb-fab' : ''}" id="${id}"${o.v ? ` data-tool="${o.v}"` : ''}` +
  ` aria-label="${esc(o.aria || label)}"${o.on != null ? ` aria-pressed="${o.on ? 'true' : 'false'}"` : ''}>${bbIco(icon, o.fab ? 30 : 32)}${o.fab ? '' : `<span>${esc(label)}</span>`}</button>`;

/* ---- a small picture of blocks (blueprint cards, stamps, worlds, palette): the same drawing at a fixed view ---- */
function bbMini(cv, cells, o = {}) {
  const w = new Uint8Array(BW * BD * BH);
  let box = [99, 99, 99, -1, -1, -1];
  for (const [a, b, z, v] of cells) {
    if (a < 0 || b < 0 || z < 0 || a >= BW || b >= BD || z >= BH) continue;
    w[bbI(a, b, z)] = v;
    box = [Math.min(box[0], a), Math.min(box[1], b), Math.min(box[2], z), Math.max(box[3], a), Math.max(box[4], b), Math.max(box[5], z)];
  }
  if (box[3] < 0) return;
  const E = bbMake(w, null), W = cv.width, H = cv.height, wx = box[3] - box[0] + 1, wy = box[4] - box[1] + 1, hz = box[5] - box[2] + 1;
  E.size(W, H, 1);
  const A = Math.min(.92 * W / (wx + wy), .9 * H / ((wx + wy) / 2 + hz));
  E.zoom = A / E.a0;
  E.F = [(box[0] + box[3] + 1) / 2, (box[1] + box[4] + 1) / 2, box[2] + hz / 2];
  const x = cv.getContext('2d');
  x.clearRect(0, 0, W, H);
  E.render({ x, pet: o.pet });
  if (o.after) o.after(E, x); // HERO-BB-PLAY: the challenge cards mark the star and the gem
}

/* ---- the play screen ---- */
// ci: a blueprint's index in BBP, 'day' (the build of the day, G-01b) or nothing (free build in the current world)
function blockBuilder(ci) {
  bbStop(); // sample fix: the play screen it replaces (the 3D look switch opens it again) gives its WebGL context back first
  const boss = typeof ci == 'string' && /^boss\d$/.test(ci) ? +ci[4] : null; // G-MOVES: Bea's mirror build of a chapter
  // HERO-BB-PLAY: 'c:<id>' a challenge (61d-bb-play.js): a build that has to work, tested with Go!
  const CK = typeof ci == 'string' && ci.slice(0, 2) == 'c:' && typeof bbcLevel == 'function' ? bbcLevel(ci.slice(2)) : null;
  const bs = bbS(), bp = ci == null || CK ? null : ci == 'day' ? bbDaily(today()) : boss != null ? bbBossBP(boss) : BBP[ci], world = bp || CK ? null : bs.worlds[bs.cur];
  const mode = bp ? bbMode(bp) : null, goalMap = bp ? bbGoal(bp) : null;
  const chap = bp ? bbChapOf(bp) : CK ? BB_CHS[CK.L.g] : null;
  const E = BB = bbMake(bp ? bbStart(bp) : CK ? CK.L.w.slice() : bbDecode(world.d), goalMap, mode);
  E.ch = bp ? ci : null;
  E.bp = bp;
  E.chal = CK;
  const half = bbHalfLoad(E); // R9 fix 9: a build left half built goes on where it stopped
  E.world = world;
  E.mk = world ? bbMaskDec(world.mk) : null; // G-BB3: the blocks the child built (themed goals)
  E.stamp = 0;
  // the sky: the chapter's, or the world's kind's (G-01b)
  const wt = world ? bbWType(world) : null;
  E.sky = chap ? chap.sky : (BB_CHS.find(c => c.world == wt) || BB_CHS[0]).sky;
  const need = bp ? [...new Set(E.goal.values())] : CK ? [CK.L.blk] : null;
  if (need) E.sel = need[0];
  const lockLeft = b => (b.need && S.stars < b.need ? b.need - S.stars : 0);
  const blockBtn = i => {
    const b = BLOCKS[i], left = need ? 0 : lockLeft(b), jl = need ? null : bbBlockLock(i);
    const lab = left ? ': ' + left + ' more stars to unlock' : jl ? ': ' + jl.why : '';
    return `<button class="bb-k${left || jl ? ' lock' : ''}" data-b="${i}" aria-pressed="false" aria-label="${esc(b.n + lab)}">` +
      `<canvas width="128" height="128" data-bc="${i}" aria-hidden="true"></canvas>` +
      (left ? `<span class="bb-kn bb-kl">${ico('lock', 16)}${left} more</span>` : jl ? `<span class="bb-kn bb-kl">${ico('lock', 16)}${esc(jl.short)}</span>` : `<span class="bb-kn">${esc(b.n)}</span>`) + '</button>';
  };
  const groups = need ? [['Blocks for this build', need]] : BB_GROUPS;
  const pal = groups.map(([g, ids]) => `<div class="bb-grp"><span class="bb-gh">${esc(g)}</span><div class="bb-gb">${ids.map(blockBtn).join('')}</div></div>`).join('');
  const stamps = BBSTAMPS.map((t, i) => { const ok = bbStampOk(t); return `<button class="bb-k bb-sk${ok ? '' : ' lock'}" data-stamp="${i}" aria-pressed="${i == 0}" aria-label="${esc(t.n + (ok ? '' : ': open ' + BB_CHS[t.ch].n + ' to unlock'))}">` +
    `<canvas width="128" height="128" data-sc="${i}" aria-hidden="true"></canvas>` + (ok ? `<span class="bb-kn">${esc(t.n)}</span>` : `<span class="bb-kn bb-kl">${ico('lock', 16)}${esc(BB_CHS[t.ch].n.split(' ').pop())}</span>`) + '</button>'; }).join('');
  // G-01b: the task of a build, in the scene: what to do, and for a picture or a fix the picture of the finished build (tap: bigger)
  const task = CK ? bbcTaskHtml(CK) : bp ? `<div class="bb-task" id="bbtask">${mode == 'pic' || mode == 'fix' ? `<button class="bb-tpic" id="bbtpic" aria-label="The picture of the build. Tap to make it bigger" aria-pressed="false"><canvas width="240" height="180" id="bbtpc" aria-hidden="true"></canvas></button>` : ''}` +
    `<p class="bb-tt"><span class="bb-tm">${ico(BB_MODES[mode][1], 22)}${esc(BB_MODES[mode][0])}</span><span id="bbtaskt">${esc(bbTask(bp))}</span></p></div>` : '';
  const seg = `<div class="bb-seg" role="group" aria-label="Tool">${bbTB('bbm-build', 'build', 'Build', { v: 'build', on: true })}` +
    `${bbTB('bbm-break', 'break', 'Break', { v: 'break', on: false })}${bbTB('bbm-stamp', 'stamp', 'Stamp', { v: 'stamp', on: false })}` +
    `${bbPaintOpen() ? bbTB('bbm-paint', 'paint', 'Paint', { v: 'paint', on: false, aria: 'Paint: change a block' }) : ''}</div>`;
  const hist = bbTB('bbundo', 'undo', 'Undo') + bbTB('bbredo', 'redo', 'Redo');
  // HERO-BB: the camera's four buttons are round picture buttons on the scene itself (turn at the left and right edge, zoom in the
  // corner), so the bar keeps a few big buttons: the tool switch, then Undo, Redo, Boom and More
  const cam = bbTB('bbrl', 'rotate', 'Left', { aria: 'Turn left', cls: 'bb-flip', fab: 1 }) + bbTB('bbrr', 'rotate', 'Right', { aria: 'Turn right', fab: 1 }) +
    bbTB('bbzi', 'closer', 'Closer', { aria: 'Zoom in', fab: 1 }) + bbTB('bbzo', 'farther', 'Farther', { aria: 'Zoom out', fab: 1 });
  const bar = CK ? `<div class="bb-row"><div class="bb-seg" role="group" aria-label="Tool">${bbTB('bbm-build', 'build', 'Build', { v: 'build', on: true })}` +
      `${bbTB('bbm-break', 'break', 'Break', { v: 'break', on: false })}</div>${hist}</div>` : bp ? `<div class="bb-row">${hist}</div>`
    : `<div class="bb-row">${seg}</div><div class="bb-row">${hist}${bbTB('bbboom', 'boom', 'Boom', { v: 'boom', on: false, aria: 'Boom: light a TNT block' })}` +
      `${bbTB('bbmore', 'more', 'More', { aria: 'More tools' })}</div>`;
  const chips = CK ? `<span class="stat gh-st bb-prog bb-cleft" id="bbcl" aria-label="${CK.budget} blocks">${ico('blocks', 28)}<b id="bbcln">${CK.budget}</b></span>`
    : bp ? `<span class="stat gh-st bb-prog" aria-label="Blocks built">${ico('blocks', 28)}<b id="bbprog"></b></span>`
    : `<span class="stat gh-st bb-prog" aria-label="Goals done">${ico('target', 28)}<b id="bbgoal"></b></span>`;
  // HERO-BB: where WebGL is drawn by the CPU the sky stands still (moving clouds cost that path a tenth of its frames)
  const skyStill = bbS().gl !== 0 && !BB_NOGL && typeof bbGlSoft == 'function' && bbGlSoft();
  view(`${GH.top('blocks', { play: true, sub: bp ? bp.n : CK ? bbcName(CK.id) : world.name, chips })}
   <div class="bb-wrap${bp || CK ? ' bb-isbp' : ''}${CK ? ' bb-isch' : ''}"><div class="bb-cv" id="bbcv">${BBH.sky(E)}<canvas id="bbgl" aria-hidden="true" hidden></canvas><canvas id="bbc" role="img" aria-label="Your build"></canvas><div class="bb-msg" id="bbmsg" aria-live="polite"></div><div class="bb-tip" id="bbtip"></div>${task}${bp || CK ? '' : '<button class="bb-pj" id="bbpj" hidden></button>'}<div class="bb-cam">${cam}</div>${CK ? bbcGoHtml() : ''}</div>
    <div class="bb-side"><div class="bb-bar">${bar}</div>
     <div class="bb-pal" id="bbpal"><div class="bb-ps">${pal}</div></div>${bp || CK ? '' : `<div class="bb-pal" id="bbst" hidden><div class="bb-ps"><div class="bb-grp"><span class="bb-gh">Stamps</span><div class="bb-gb">${stamps}</div></div></div></div>`}</div></div>`);
  const cv = $('#bbc'), x = cv.getContext('2d'), wrap = $('#bbcv'), glcv = $('#bbgl');
  const bg = bbCanvas(1), bgx = bg.getContext('2d');
  let dpr = Math.min(2, devicePixelRatio || 1);
  const FX = { parts: [], fuses: [], lit: new Set(), shake: 0, dirty: 1, last: 0, flash: [], anim: null, hold: null, t0: performance.now(), key: '', ft: [], scale: 1, nk: 0 };
  E.animals = [];
  const HFX = BBH.fx(E, FX); // HERO-BB: dust and chips
  const pet = () => bbPetImg(() => { E.dirty = 1; });
  const redraw = () => { E.dirty = 1; };
  /* G-BB2: the 3D look (61-bb-gl.js) when WebGL works and it is not turned off (S.bb.gl = 0); else the 2D drawing as before */
  let G3 = null;
  if (bbS().gl !== 0 && !BB_NOGL) {
    try { G3 = bbGL(glcv); } catch (e) { G3 = null; try { logErr('Block Builder 3D: ' + e.message); } catch (er) {} }
    if (G3) { glcv.hidden = false; bbCam3(E); E.gl = G3; } else BB_NOGL = 1;
  }
  E.look = G3 ? '3d' : '2d';
  // HERO-BB: what stands round the world (the shore, the sea, far rocks), and the child's pet living in it
  const wkind = world ? wt : chap ? chap.world : 'island';
  if (G3) { try { const ar = BBH.around(E.w, bp || CK ? (chap && chap.g == 'sky' ? 'sky' : chap && chap.g == 'snow' ? 'snow' : 'flat') : wkind); G3.setExtra(ar.m, ar.sea); } catch (e) { try { logErr('Block Builder: ' + e.message); } catch (er) {} } }
  const PAL = E.pal = CK ? null : BBH.pal(E, { goal: E.goal, gl: !!G3 }); // (a challenge's own animals are the ones tested)
  // HERO-BB-PLAY: a challenge's rules on this screen (61d-bb-play.js): the budget, the marked spots, Go!, the why, the help
  const CHP = CK ? E.chp = bbcPlay(E, CK, { x: () => x, outline: (...a) => outline(...a), say: (...a) => say1(...a), hint: sel => { const q = $(sel); if (q) { q.classList.remove('hint'); void q.offsetWidth; q.classList.add('hint'); setTimeout(() => q.classList.remove('hint'), 2400); } },
    burst: (c, k) => { const p = E.proj(c[0] + .5, c[1] + .5, c[2] + .5), A = E.a(); SFX.chime(); for (let n = 0; n < 14; n++) FX.parts.push({ x: p[0], y: p[1], vx: (Math.random() - .5) * A * .5, vy: -A * (.15 + Math.random() * .3), l: .8 + Math.random() * .5, c: bbCol(n % 2 ? 'aqua' : k == 'gem' ? 'white' : 'yellow'), s: A * (.1 + Math.random() * .12) }); },
    win: r => { HFX.hearts && E.animals.forEach(an => an.sx && HFX.hearts(an.sx, an.sy - E.a() * .4)); setTimeout(() => { if (BB === E && $('#bbc') === cv) bbcWin(CK, r); }, bbCalm() ? 300 : 900); } }) : null;
  if (CHP && half) { CHP.tests = half.t; CHP.fails = half.f; CHP.hints = half.h; }
  // the sky behind the scene (BBH.sky: drawn and moved by the browser), day or night
  function sky3() { BBH.skySet(wrap, FX.nk); }
  sky3();

  // the whole scene into the back buffer (only when something changed); fast = flat colours while the view turns
  function scene(fast) {
    if (G3) { FX.dirty = 1; return; }
    const W = cv.width, H = cv.height, A = E.a();
    bgx.setTransform(1, 0, 0, 1, 0, 0);
    bgx.clearRect(0, 0, W, H); // HERO-BB: the sky is behind the canvas (BBH.sky)
    // the sea the world stands in (a sea of clouds for the sky worlds): a soft round patch that melts into the sky
    {
      const c0 = E.proj(BW / 2, BD / 2, .9), rx = A * (BW + BD) * .8, sea = E.sky[0] == 'peach' ? 'white' : E.night ? 'blue-3' : 'blue-1';
      bgx.save(); bgx.translate(c0[0], c0[1]); bgx.scale(1, .5);
      const g = bgx.createRadialGradient(0, 0, rx * .2, 0, 0, rx);
      g.addColorStop(0, bbA(sea, .95)); g.addColorStop(.62, bbA(sea, .8)); g.addColorStop(1, bbA(sea, 0));
      bgx.fillStyle = g; bgx.beginPath(); bgx.arc(0, 0, rx, 0, 7); bgx.fill(); bgx.restore();
    }
    E.render({ x: bgx, fast, pet: pet() });
    // glow of lava and lamps
    const glows = [];
    for (let n = 0; n < E.w.length; n++) { const v = E.w[n]; if (v && BLOCKS[v].glow) glows.push([n, BLOCKS[v].glow]); }
    if (glows.length && !fast) {
      bgx.globalCompositeOperation = 'lighter';
      for (const [n, t] of glows.slice(0, 60)) {
        const i = n % BW, j = Math.floor(n / BW) % BD, k = Math.floor(n / (BW * BD)), p = E.proj(i + .5, j + .5, k + .5), rr = A * (E.night ? 3.2 : 1.3);
        const g2 = bgx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr);
        g2.addColorStop(0, bbA(t, E.night ? .65 : .25)); g2.addColorStop(1, bbA(t, 0));
        bgx.fillStyle = g2; bgx.fillRect(p[0] - rr, p[1] - rr, rr * 2, rr * 2);
      }
      bgx.globalCompositeOperation = 'source-over';
    }
    FX.dirty = 1;
  }
  function size() {
    const r = wrap.getBoundingClientRect();
    if (!r.width || !r.height) return;
    dpr = G3 ? Math.min(BB3.soft ? 1 : BB_DPR3, devicePixelRatio || 1) * FX.scale : Math.min(BB_DPR2, devicePixelRatio || 1);
    const W = Math.round(r.width * dpr), H = Math.round(r.height * dpr);
    if (E.sized && W == cv.width && H == cv.height) return;
    cv.width = W;
    cv.height = H;
    if (G3) G3.resize(W, H); else { bg.width = W; bg.height = H; }
    const first = !E.sized;
    E.size(cv.width, cv.height, dpr);
    if (first) { E.home(); E.sized = 1; } else E.clamp();
    E.dirty = 1;
  }

  /* ---- messages: inside the scene, under the top bar, so they never cover Pause or the progress chip (R-02 #11, C7) ---- */
  const say1 = (t, kind = 'info', ms = 1900) => {
    const m = $('#bbmsg');
    if (!m) return;
    m.className = 'bb-msg on ' + kind;
    m.innerHTML = `<span class="bb-mi">${ico(kind == 'good' ? 'check' : kind == 'try' ? 'hint' : 'info', 22)}</span><span>${esc(t)}</span>`;
    clearTimeout(m._t);
    m._t = setTimeout(() => m.classList.remove('on'), ms);
  };
  const tip = t => {
    const el = $('#bbtip');
    if (!el) return;
    el.textContent = t;
    el.classList.add('on');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('on'), 2600);
  };

  /* ---- effects ---- */
  const cellXYZ = n => [n % BW, Math.floor(n / BW) % BD, Math.floor(n / (BW * BD))];
  function puff(i, j, k, v) { if (BLOCKS[v]) HFX.burst(i, j, k, v); } // HERO-BB: chips in the block's colours and a little dust
  function flash(cells) { FX.flash = cells.slice(0, 200).map(n => ({ n, t: performance.now() })); }
  function light(i, j, k, t) {
    const n = bbI(i, j, k);
    if (FX.lit.has(n)) return;
    FX.lit.add(n);
    FX.fuses.push({ i, j, k, n, t });
    tone(880, .05, 0, 'square', .08);
  }
  function boom(f) {
    FX.lit.delete(f.n);
    if (E.w[f.n] != BB_TNT) return;
    if (!FX.snap) { E.push(); FX.snap = 1; setTimeout(() => { FX.snap = 0; }, 600); }
    const R0 = 2.6, A = E.a(), c = E.proj(f.i + .5, f.j + .5, f.k + .5);
    E.w[f.n] = 0;
    for (let dz = -3; dz <= 3; dz++) for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const d = Math.hypot(dx, dy, dz * 1.2);
      if (d > R0) continue;
      const a = f.i + dx, b = f.j + dy, z = f.k + dz;
      if (a < 0 || b < 0 || z < 0 || a >= BW || b >= BD || z >= BH) continue;
      const n = bbI(a, b, z), v = E.w[n];
      if (!v) continue;
      if (v == BB_TNT) { light(a, b, z, .15 + d * .06); continue; }
      const p = E.proj(a + .5, b + .5, z + .5);
      if (FX.parts.length < 220) FX.parts.push({ x: p[0], y: p[1], vx: (p[0] - c[0]) * .08 + (Math.random() - .5) * A * .3, vy: -A * (.2 + Math.random() * .35) + (p[1] - c[1]) * .05, l: 1 + Math.random() * .6, c: BLOCKS[v].deco ? bbCol('green') : bbFlat3(v)[0], s: A * (.18 + Math.random() * .22) });
      E.w[n] = 0;
    }
    E.animals = E.animals.filter(an => Math.hypot(an.x - f.i, an.y - f.j, (an.z - f.k) * 1.2) > R0 + .6);
    FX.parts.push({ x: c[0], y: c[1], l: .25, flash: 1, s: A * 4 });
    for (let n = 0; n < 10; n++) FX.parts.push({ x: c[0] + (Math.random() - .5) * A * 2, y: c[1] + (Math.random() - .5) * A, vx: (Math.random() - .5) * A * .1, vy: -A * .05, l: 1.2 + Math.random(), smoke: 1, s: A * (.5 + Math.random() * .6) });
    FX.shake = .5;
    noise(.8, 0, .5, 900, 80); tone(70, .6, 0, 'sawtooth', .28, 28); tone(46, .8, .05, 'sine', .3, 20);
    goal('boom');
    E.dirty = 1; after();
  }
  function spawn() {
    if (E.animals.length >= 10) { say1('That is a lot of animals!', 'info'); return; }
    for (let n = 0; n < 60; n++) {
      const a = Math.floor(Math.random() * BW), b = Math.floor(Math.random() * BD), z = E.topZ(a, b);
      const under = z > 0 ? E.get(a, b, z - 1) : 0;
      if (z > 0 && z < BH && under != 10 && under != 21) {
        const k = pick(BB_AN);
        E.animals.push({ k, x: a, y: b, z, fx: a, fy: b, fz: z, tx: a, ty: b, tz: z, hop: 1, t: .5, dir: 1, ph: Math.random() * 6 });
        if (FX.last) { tone(660, .08, 0, 'sine', .12); tone(990, .08, .08, 'sine', .12); }
        if (E.animals.length >= 5) goal('zoo');
        themed();
        return;
      }
    }
  }

  /* ---- the free-build goals ---- */
  function goal(id) {
    if (!world) return;
    const g = world.goals = bbGoalsOf(world);
    if (g[id]) return;
    g[id] = 1;
    save();
    const G = BB_GOALS.find(q => q[0] == id);
    // a goal of this world's list: say it (G-BB3: read aloud too), and the next one that comes in its place
    if (bbWGoals(world).includes(G)) setTimeout(() => {
      SFX.chime();
      if (typeof JFX != 'undefined') JFX.fly(innerWidth * .35, innerHeight * .5, '#bbgoal', 'star'); // GFX-1: a star flies to the goal chip
      const nx = bbGoalNext(world, 3)[2], line = (G[4] ? `You finished the ${G[5]}!` : 'Goal done: ' + G[1] + '!') + (nx ? ' New goal: ' + bbGoalLine(world, nx) + '.' : '');
      say1(line, 'good', 3600);
      if (S.voice) say(line);
    }, 250);
    goalChip();
  }
  function goalChip() { const c = $('#bbgoal'); if (c) c.textContent = bbGoalN(world) + '/' + bbWGoals(world).length; pjChip(); }
  /* G-BB3: the themed goals and the big projects' steps the world meets now (after a block is built, an animal comes, night falls) */
  function themed() {
    if (!world || !E.mk) return;
    for (const [G, cells, s] of bbGoalsMet(world, E.w, E.mk, { an: E.animals.length, night: E.night })) {
      if (cells.length) flash(cells);
      if (!G[4]) { goal(G[0]); continue; }
      const pj = world.pj = bbPjOf(world);
      pj[G[0]] = s;
      if (s >= G[4].length) { goal(G[0]); continue; }
      save();
      const line = `${G[5][0].toUpperCase() + G[5].slice(1)}: step ${s} of ${G[4].length} done! Next: ${G[4][s][0]}.`;
      setTimeout(() => { SFX.chime(); say1(line, 'good', 3600); if (S.voice) say(line); }, 250);
      pjChip();
    }
  }
  // the big project in the scene (bottom left): its name, a dot a step, the next step; a tap reads the step aloud
  function pjChip() {
    const b = $('#bbpj');
    if (!b) return;
    const G = world && bbPjCur(world);
    b.hidden = !G;
    if (!G) return;
    const s = bbPjN(world, G), n = G[4].length;
    b.dataset.pj = G[0];
    b.setAttribute('aria-label', bbGoalLine(world, G) + '. Tap to hear it.');
    b.innerHTML = `<span class="bb-pjh">${bbIco(G[2], 22)}<b>${esc(G[1])}</b><span class="bb-pjn">${s}/${n}</span></span>` +
      `<span class="bb-pjd" aria-hidden="true">${G[4].map((q, k) => `<i class="${k < s ? 'on' : k == s ? 'now' : ''}"></i>`).join('')}</span>` +
      `<span class="bb-pjt">${esc(G[4][Math.min(s, n - 1)][0])}</span>`;
  }
  function checkGoals(placed, tool) {
    if (!world) return;
    // G-BB3: the child's own blocks (not a stamp's) count for the themed goals
    if (E.mk) for (const n of placed) E.mk[n] = tool == 'stamp' ? 0 : 1;
    world.n = (world.n | 0) + placed.length;
    const kinds = new Set(Array.isArray(world.kinds) ? world.kinds : []);
    const bk = world.bk = world.bk && typeof world.bk == 'object' && !Array.isArray(world.bk) ? world.bk : {};
    for (const n of placed) { const v = E.w[n]; kinds.add(v); if (v > 0 && v < BLOCKS.length) bk[v] = (bk[v] | 0) + 1; }
    world.kinds = [...kinds].filter(v => v > 0 && v < BLOCKS.length);
    if (tool == 'stamp') {
      const st = new Set(Array.isArray(world.st) ? world.st : []);
      st.add(E.stamp | 0);
      world.st = [...st].filter(q => q >= 0 && q < BBSTAMPS.length);
      if (world.st.length >= 3) goal('stamp3');
    }
    if (world.n >= 10) goal('ten');
    if (world.n >= 50) goal('fifty');
    if (world.kinds.length >= 5) goal('kinds');
    if (world.kinds.length >= 10) goal('kinds10');
    for (const id in BB_GBLK) if ((bk[BB_GBLK[id][0]] | 0) >= BB_GBLK[id][1]) goal(id);
    for (const n of placed) {
      const [i, j, k] = cellXYZ(n);
      // a stack of 6 blocks built here (this visit), ending at or through this cell
      let lo = k, hi = k;
      while (lo > 0 && E.placed.has(bbI(i, j, lo - 1)) && E.w[bbI(i, j, lo - 1)]) lo--;
      while (hi < BH - 1 && E.placed.has(bbI(i, j, hi + 1)) && E.w[bbI(i, j, hi + 1)]) hi++;
      if (hi - lo + 1 >= 6) goal('tower');
      if (hi - lo + 1 >= 10) goal('tall10');
      if (E.w[n] == 22 && E.night) goal('night');
    }
    for (let n = 0; n < E.w.length; n++) if (E.w[n] == BB_PET) {
      const [i, j, k] = cellXYZ(n);
      for (let z = k + 1; z <= k + 3; z++) if (bbOpaque(E.get(i, j, z))) { goal('pethouse'); break; }
      break;
    }
    // the themed goals after the frame that shows the block is painted (a tap shows at once, R-03 B1)
    if (!FX.th) { FX.th = 1; requestAnimationFrame(() => setTimeout(() => { FX.th = 0; if (BB === E) themed(); }, 0)); }
  }

  /* ---- after a change: save, progress, buttons ---- */
  function bbProg() {
    const p = $('#bbprog');
    if (p) p.textContent = E.prog() + '/' + E.goal.size + (E.miss ? ' · ' + E.miss + (E.miss == 1 ? ' mistake' : ' mistakes') : '');
    if (mode == 'count') { const [a, b, c] = E.box(E.mine()), t = $('#bbtaskt'); if (t) t.textContent = `Build it ${bbDimsSay(E.dims)}.` + (E.prog() ? ` Now: ${bbBoxSay(a, b, c, E.dims)}.` : ' Count as you go!'); }
  }
  function after() {
    if (bp) bbProg();
    bbSaveSoon();
    if (CHP) CHP.changed();
    for (const [id, ok] of [['#bbundo', E.undo.length], ['#bbredo', E.redo.length]]) { const b = $(id); if (b) b.setAttribute('aria-disabled', ok ? 'false' : 'true'); }
    E.dirty = 1;
  }
  let lastLayer = E.layer();
  function layerNote() {
    const L = E.layer();
    if (!bp || !E.ghosts() || L == null || L === lastLayer) { lastLayer = L; return; }
    lastLayer = L;
    if (mode == 'pat') { say1('Next layer! Keep the pattern going.', 'info', 2200); return; }
    const want = [...new Set(E.todo().map(n => E.goal.get(n)))];
    say1('Next layer! ' + (want.length == 1 ? 'It needs ' + BLOCKS[want[0]].n + '.' : 'Copy the see-through blocks.'), 'info', 2200);
    if (!want.includes(E.sel)) hintBlock(want[0], false);
  }
  function hintBlock(v, scroll = true) {
    const q = $(`[data-b="${v}"]`);
    if (!q) return;
    q.classList.remove('hint');
    void q.offsetWidth;
    q.classList.add('hint');
    setTimeout(() => q.classList.remove('hint'), 2400);
    if (scroll && q.scrollIntoView) try { q.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); } catch (e) {}
  }
  // what a tap (or a lifted aim) did: sound, effects, messages
  function result(r) {
    if (CHP && CHP.result(r)) return; // HERO-BB-PLAY: a refused spot, no blocks left
    if (r.kind == 'place') {
      const top = Math.max(...r.cells.map(n => cellXYZ(n)[2]));
      // HERO-BB: the block drops in and lands with a squash, dust and chips; a soft knock and a note that climbs block by block;
      // the pet looks and cheers, an animal standing next to it hops
      const c0 = cellXYZ(r.cells[0]);
      if (r.cells.length == 1) { E.drop = { i: r.cells[0], t: performance.now(), dz: bbCalm() ? 0 : 1.1, b: [c0[0] + .5, c0[1] + .5, c0[2]], q: [1, 1, 1], v: E.w[r.cells[0]], at: c0 }; if (bbCalm()) E.drop.hit = 1; }
      else r.cells.slice(0, 12).forEach((n, q) => { const c = cellXYZ(n); if (q % 2 == 0) HFX.land(c[0], c[1], c[2], E.w[n], 1); });
      BBH.thock(top, r.cells.length);
      if (typeof buzz == 'function') buzz(15); // R-03 A4: a short buzz on a block placed (Grown-ups "Buzz", never in Calm mode)
      if (PAL) PAL.built(...c0);
      for (const an of E.animals) if (an.hop >= 1 && Math.hypot(an.x - c0[0], an.y - c0[1]) < 1.6 && !bbCalm()) Object.assign(an, { fx: an.x, fy: an.y, fz: an.z, tx: an.x, ty: an.y, tz: an.z, hop: 0 });
      flash(r.cells);
      after();
      if (bp) { if (r.win) setTimeout(bbWin, 450); else layerNote(); } else checkGoals(r.cells, r.tool);
    } else if (r.kind == 'paint') { // G-MOVES
      tone(520, .07, 0, 'sine', .08); tone(780, .08, .05, 'sine', .08);
      flash(r.cells);
      after();
      checkGoals(r.cells, 'paint');
    } else if (r.kind == 'break') {
      if (E.mk) for (const n of r.cells) E.mk[n] = 0;
      BBH.crack(); puff(...r.at, r.v); after();
    } else if (r.kind == 'light') {
      light(...r.at, 1.6); say1('Stand back! 3, 2, 1...', 'info', 1500);
    } else if (r.kind == 'notnt') {
      say1('Boom lights TNT. Tap a red TNT block!', 'info');
    } else if (r.kind == 'wrong') {
      SFX.wrong();
      // a pattern build: the first wrong colour at a spot asks the child to look again; the second shows the right block
      if (mode == 'pat' && r.tries < 2) say1('Look at the pattern again. Which colour comes next?', 'try', 2600);
      else { say1('This one needs ' + BLOCKS[r.want].n + '. It is shining below.', 'try', 2400); hintBlock(r.want); }
      bbProg();
      FX.pulse = { n: r.idx, t: performance.now() };
    } else if (r.kind == 'big') { // G-01b count: that block would make it too wide or too tall; it is not built
      SFX.wrong();
      const D = E.dims;
      say1(r.why == 'h' ? `That makes it ${r.box[2]} tall. It should be ${D.h} tall.` : `That makes it too big. It should be ${bbDimsSay(D)}.`, 'try', 2800);
      bbProg();
      FX.pulse = { n: r.idx, t: performance.now() };
    } else if (r.kind == 'wait') {
      say1('Build the blocks that hold it up first.', 'info', 2200);
      FX.pulse = { all: 1, t: performance.now() };
    } else if (r.kind == 'miss') {
      say1(!bp || E.ghosts() ? 'Tap a see-through block to build it.' : mode == 'count' ? 'Tap on the ground to build.' : mode == 'fix' ? 'Tap where a block is missing.' : 'Build it on the ground, like the picture.', 'info');
      FX.pulse = E.ghosts() || mode == 'fix' ? { all: 1, t: performance.now() } : null;
    } else if (r.kind == 'high') say1('That is as high as it goes!', 'info');
    else if (r.kind == 'deco') { SFX.wrong(); say1('Put it on top of a block.', 'try'); }
    else if (r.clear) tip('Clear area: hold, then slide over the blocks to clear.');
    else if (r.why == 'sky') say1('Tap on the island to build.', 'info', 1500);
    else if (r.why == 'full') say1('No room there. Try another spot.', 'info', 1500);
  }

  /* ---- the frame loop: camera moves, the turn, TNT, particles, animals, the preview and the magnifier ---- */
  function frame() {
    if (!document.body.contains(cv)) return;
    requestAnimationFrame(frame);
    const now = performance.now(), dt = Math.min(.05, FX.last ? (now - FX.last) / 1000 : 0);
    FX.last = now;
    let fast = false;
    if (FX.anim) { // a smooth turn or zoom
      const a = FX.anim, p = Math.min(1, (now - a.t0) / a.ms), e = 1 - Math.pow(1 - p, 3);
      if (a.ang != null) { E.ang = a.ang0 + (a.ang - a.ang0) * e; fast = p < 1; }
      if (a.zoom != null) { E.zoom = a.zoom0 * Math.pow(a.zoom / a.zoom0, e); E.clamp(); }
      if (p >= 1) { if (a.ang != null) E.ang = a.ang; FX.anim = null; }
      E.dirty = 1;
    }
    if (E.drop) { // HERO-BB: the block falls (130 ms), then squashes and springs back (the 2D look and calm mode: it only lands)
      const d = E.drop, p = (now - d.t) / 130;
      if (E.w[d.i] != d.v) E.drop = null; // undone while it fell
      else if (p < 1 && !d.hit) d.dz = 1.1 * (1 - p * p);
      else {
        d.dz = 0;
        if (!d.hit) { d.hit = 1; HFX.land(d.at[0], d.at[1], d.at[2], d.v); }
        const u = (now - d.t - 130) / 300, sq = u >= 1 || bbCalm() || !G3 ? 0 : Math.sin(u * 7.2 + .5) * Math.exp(-u * 4.2) * .26;
        d.q = [1 + sq * .55, 1 + sq * .55, 1 - sq];
        if (u >= 1 || bbCalm() || !G3) E.drop = null;
      }
      E.dirty = 1;
    }
    { // day turns to night (and back) over about a second: the light, the water and the sky fade together
      const to = E.night ? 1 : 0;
      if (FX.nk != to) { FX.nk = bbCalm() ? to : to > FX.nk ? Math.min(to, FX.nk + dt / 1.1) : Math.max(to, FX.nk - dt / 1.1); sky3(); E.dirty = 1; }
    }
    E.petAt = null;
    if (PAL) { if (FX.pn == null || E.dirty) { FX.pn = E.w.indexOf(BB_PET); } E.petAt = FX.pn >= 0 ? FX.pn : null; PAL.step(dt, now); }
    for (const f of FX.fuses) { f.t -= dt; if (f.t <= 0) { f.done = 1; boom(f); } }
    FX.fuses = FX.fuses.filter(f => !f.done);
    const still = bbCalm();
    if (!still && !skyStill && (FX.sk = (FX.sk | 0) + 1) % 3 == 0) BBH.skyTick(wrap, (now - FX.t0) / 1000); // the sky drifts (20 steps a second)
    for (const an of E.animals) {
      an.tilt = an.hop < 1 ? Math.sin(an.hop * Math.PI * 2) * .1 : 0;
      if (an.hop < 1) {
        an.hop = Math.min(1, an.hop + dt / .32);
        const k = an.hop;
        an.x = an.fx + (an.tx - an.fx) * k; an.y = an.fy + (an.ty - an.fy) * k; an.z = an.fz + (an.tz - an.fz) * k; // the hop's height: bbHopShape
        an.gz = Math.max(an.fz, an.tz);
      } else {
        if (an.scr) { an.gz = an.z; continue; } // HERO-BB-PLAY: a challenge's animal moves only in the test (bbcPlay: P.step)
        const cz = E.topZ(Math.round(an.x), Math.round(an.y));
        if (cz > 0 && cz != an.z) an.z = cz;
        an.gz = an.z;
        an.t -= dt;
        if (an.t <= 0 && !still) { // calm mode: the animals stay where they are
          an.t = .5 + Math.random() * 1.4;
          const [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), nx = Math.round(an.x) + dx, ny = Math.round(an.y) + dy, nz = E.topZ(nx, ny);
          if (nx >= 0 && ny >= 0 && nx < BW && ny < BD && nz > 0 && nz < BH && Math.abs(nz - Math.round(an.z)) <= 1 && E.get(nx, ny, nz - 1) != 10) {
            const p0 = E.proj(an.x + .5, an.y + .5, an.z), p1 = E.proj(nx + .5, ny + .5, nz); // face the way it hops on the screen
            Object.assign(an, { fx: an.x, fy: an.y, fz: Math.round(an.z), tx: nx, ty: ny, tz: nz, hop: 0, dir: Math.abs(p1[0] - p0[0]) > 1 ? Math.sign(p1[0] - p0[0]) : an.dir });
          }
        }
      }
    }
    if (CHP) CHP.step(dt, now);
    for (const p of FX.parts) { p.l -= dt; if (p.vx !== undefined) { p.x += p.vx * dt * 20; p.y += p.vy * dt * 20; if (!p.smoke && !p.dust) p.vy += E.a() * dt * 1.6; if (p.vr) p.rot += p.vr * dt; } }
    FX.parts = FX.parts.filter(p => p.l > 0);
    FX.flash = FX.flash.filter(f => now - f.t < 900);
    if (FX.pulse && now - FX.pulse.t > 1200) FX.pulse = null;
    if (G1.spin) { // G-BB2: a flicked turn slows down by itself
      E.orbit(G1.spin * dt * 60, 0);
      G1.spin *= Math.pow(.04, dt);
      if (Math.abs(G1.spin) < .3) { G1.spin = 0; E.rot = Math.round(E.ang / (Math.PI / 2)); }
      E.dirty = 1;
    }
    bbMusic(FX, world ? bbWType(world) : chap ? chap.world : 'island');
    if (E.dirty) { scene(fast); E.dirty = 0; }
    const A = E.a();
    if (G3) { // G-BB2: the 3D frame (every frame: water moves, animals hop), then the overlay only when something on it changed
      let sh = [0, 0];
      if (FX.shake > 0) { FX.shake -= dt; if (!bbCalm()) sh = [(Math.random() - .5) * .5 * FX.shake, (Math.random() - .5) * .5 * FX.shake]; }
      E.F[0] += sh[0]; E.F[1] += sh[1];
      const lk = BBH.look(E, FX.nk);
      const ok = G3.draw(E, { t: still ? 0 : (now - FX.t0) / 1000, k: still ? 0 : 1, n: FX.nk, fog: lk.fog, tint: lk.tint, water: lk.water, animals: E.animals,
        pet: PAL ? null : pet(), rigs: PAL && PAL.ok ? [PAL.g] : [] });
      for (const an of E.animals) { const p = E.proj(an.x + .5, an.y + .5, an.z + .45); an.sx = p[0]; an.sy = p[1]; }
      E.F[0] -= sh[0]; E.F[1] -= sh[1];
      if (!ok) { bbLost(); return; }
      bbAdapt(now);
      const busy3 = FX.parts.length || FX.fuses.length || FX.flash.length || FX.pulse || G1.aim || G1.hold || CHP;
      const gl = bp && E.ghosts() && E.layer() != null, key = gl ? [E.ang, E.tilt, E.zoom, E.F.join(), cv.width, cv.height, E.prog()].join() : '';
      if (!busy3 && !FX.dirty && key === FX.key) return;
      FX.key = key;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, cv.width, cv.height);
      if (gl) ghostLines();
      if (!busy3) { FX.dirty = 0; return; }
      FX.dirty = 1;
    } else {
      const busy = FX.parts.length || FX.fuses.length || E.animals.length || FX.shake > 0 || FX.flash.length || FX.pulse || G1.aim || G1.hold || (PAL && PAL.ok) || CHP;
      if (!busy) { if (FX.dirty) { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); FX.dirty = 0; } return; }
      FX.dirty = 1;
      let sh = 0;
      if (FX.shake > 0) { FX.shake -= dt; sh = (Math.random() - .5) * A * .6 * FX.shake; }
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.drawImage(bg, sh, sh * .7);
    }
    // a lit fuse blinks
    for (const f of FX.fuses) { x.globalAlpha = Math.sin(now / (f.t < .6 ? 40 : 90)) * .35 + .4; outline(f.i, f.j, f.k, bbCol('white'), null, true); x.globalAlpha = 1; }
    // just built: a bright outline that fades (stamps no longer vanish into the scene)
    for (const f of FX.flash) { const [i, j, k] = cellXYZ(f.n); x.globalAlpha = 1 - (now - f.t) / 900; outline(i, j, k, null, bbCol('yellow-1')); }
    x.globalAlpha = 1;
    if (FX.pulse) { // a wrong tap or a tap away: the see-through blocks of this layer bounce a little
      const p = (now - FX.pulse.t) / 1200, al = Math.sin(p * Math.PI * 4) * .5 + .5;
      x.globalAlpha = al * (1 - p);
      for (const n of FX.pulse.all ? E.todo() : [FX.pulse.n]) { const [i, j, k] = cellXYZ(n); outline(i, j, k, null, bbCol('yellow-2')); }
      x.globalAlpha = 1;
    }
    // the place-here preview while aiming: block colour, a thick dark edge and a white inner edge
    if (G1.aim && G1.prev && G1.prev.length) {
      const del = E.tool == 'break' || E.tool == 'clear', pul = Math.sin(now / 160) * .12 + .62;
      for (const [i, j, k, v] of G1.prev.slice(0, 300)) {
        x.globalAlpha = pul;
        outline(i, j, k, del ? bbA('orange', .55) : v && BLOCKS[v] && !BLOCKS[v].deco ? bbFlat3(v)[0] : bbA('white', .6), null, true);
        x.globalAlpha = 1;
        outline(i, j, k, null, bbCol('ink'), false, Math.max(2.5, A * .1));
        outline(i, j, k, null, bbCol(del ? 'yellow' : 'white'), false, Math.max(1.2, A * .045));
      }
      if (G1.prev.length > 1) {
        const l = G1.prev[G1.prev.length - 1], p = E.proj(l[0] + .5, l[1] + .5, l[2] + 1.6);
        x.font = `bold ${Math.round(A * .8)}px sans-serif`; x.textAlign = 'center'; x.lineWidth = A * .15;
        x.strokeStyle = bbA('ink', .6); x.fillStyle = bbCol('white');
        x.strokeText('x' + G1.prev.length, p[0], p[1]); x.fillText('x' + G1.prev.length, p[0], p[1]);
      }
    }
    // the hold ring: a circle that closes while the finger rests (then aiming starts)
    if (G1.hold) {
      const p = Math.min(1, (now - G1.hold.t) / BB_HOLD), r = 26 * dpr;
      x.lineWidth = 5 * dpr; x.strokeStyle = bbA('white', .9);
      x.beginPath(); x.arc(G1.hold.x, G1.hold.y, r, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); x.stroke();
    }
    // animals (2D look; the 3D look draws them in the scene): drawn pictures with a hop (B2), a soft shadow under each
    if (!G3) {
      const order = E.animals.map(an => { const c = Math.cos(E.ang), s = Math.sin(E.ang), dx = an.x - E.F[0], dy = an.y - E.F[1]; return [dx * c - dy * s + dx * s + dy * c, an]; }).sort((p, q) => p[0] - q[0]);
      for (const [, an] of order) {
        const [up, sw, shh] = bbHopShape(an.hop, (now - FX.t0) / 1000 + (an.ph || 0));
        const p = E.proj(an.x + .5, an.y + .5, an.z + up), gd = E.proj(an.x + .5, an.y + .5, an.gz != null ? an.gz : Math.floor(an.z + .01));
        an.sx = p[0]; an.sy = p[1] - A * .4;
        x.fillStyle = bbA('ink', .18 * (1 - up)); x.beginPath(); x.ellipse(gd[0], gd[1], A * .4 * (1 - up * .5), A * .17 * (1 - up * .5), 0, 0, 7); x.fill();
        BBA.draw2(x, E, an, bbCalm() ? 0 : (now - FX.t0) / 1000, p, A); // HERO2: the same small model as the 3D look, as a picture
      }
      if (PAL) PAL.draw2(x);
    }
    if (CHP) CHP.draw(now); // HERO-BB-PLAY: the star, the gem, the column at fault, the help's see-through blocks
    for (const p of FX.parts) {
      x.globalAlpha = Math.min(1, p.l * 1.5);
      if (HFX.draw(x, p)) continue;
      if (p.flash) {
        const g2 = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.s);
        g2.addColorStop(0, bbCol('white')); g2.addColorStop(.4, bbA('yellow', .8)); g2.addColorStop(1, bbA('orange', 0));
        x.fillStyle = g2; x.globalAlpha = Math.min(1, p.l * 4); x.beginPath(); x.arc(p.x, p.y, p.s, 0, 7); x.fill();
      } else if (p.smoke) { x.fillStyle = bbCol('grey-3'); x.globalAlpha = Math.min(.5, p.l * .4); x.beginPath(); x.arc(p.x, p.y, p.s * (2 - p.l * .5), 0, 7); x.fill(); }
      else if (p.heart) { x.fillStyle = bbCol('pink-2'); heart(p.x, p.y, p.s); }
      else { x.fillStyle = p.c; x.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); x.fillStyle = bbA('ink', .2); x.fillRect(p.x - p.s / 2, p.y, p.s, p.s / 2); }
    }
    x.globalAlpha = 1;
    // the magnifier bubble while aiming (R-02 #6: kept), with a cross over the target
    if (G1.aim && G1.fp) {
      const [fx, fy] = G1.fp, Rr = Math.min(cv.width, cv.height) * .16, src = Rr * .9;
      const ly = fy - Rr * 1.9 < Rr + 4 ? fy + Rr * 1.9 : fy - Rr * 1.9, lx = Math.max(Rr + 4, Math.min(cv.width - Rr - 4, fx));
      x.save(); x.beginPath(); x.arc(lx, ly, Rr, 0, 7); x.closePath(); x.fillStyle = bbCol('sc:sky'); x.fill(); x.clip();
      x.imageSmoothingEnabled = false;
      if (G3) x.drawImage(glcv, fx - src / 2, fy - src / 2, src, src, lx - Rr, ly - Rr, Rr * 2, Rr * 2); // the 3D scene, then what is drawn over it
      x.drawImage(cv, fx - src / 2, fy - src / 2, src, src, lx - Rr, ly - Rr, Rr * 2, Rr * 2); x.restore();
      x.strokeStyle = bbCol('white'); x.lineWidth = 5 * dpr; x.beginPath(); x.arc(lx, ly, Rr, 0, 7); x.stroke();
      x.strokeStyle = bbA('ink', .45); x.lineWidth = 1.5 * dpr; x.beginPath(); x.arc(lx, ly, Rr + 3 * dpr, 0, 7); x.stroke();
      x.strokeStyle = bbCol('ink'); x.lineWidth = 2.5 * dpr; x.beginPath();
      x.moveTo(lx - 10 * dpr, ly); x.lineTo(lx + 10 * dpr, ly); x.moveTo(lx, ly - 10 * dpr); x.lineTo(lx, ly + 10 * dpr); x.stroke();
    }
  }
  // G-BB2: the outline of each see-through block of the layer to build (the 3D look draws them over the scene)
  function ghostLines() {
    const A = E.a();
    for (const n of E.todo()) {
      const [i, j, k] = cellXYZ(n);
      outline(i, j, k, null, bbA('ink', .78), false, Math.max(2, A * .08));
      x.setLineDash([A * .18, A * .1]);
      outline(i, j, k, null, bbCol('white'), false, Math.max(1.2, A * .04));
      x.setLineDash([]);
    }
  }
  // the 3D canvas stopped (its context was lost): keep the world and open it again in the 2D look for this visit
  function bbLost() {
    BB_NOGL = 1;
    try { logErr('Block Builder 3D: the WebGL context was lost; the 2D look is used'); } catch (e) {}
    if (!bp) bbSave();
    setTimeout(() => { if ($('#bbc') === cv) blockBuilder(ci); }, 0);
  }
  /* adaptive size (like Star Rally): when frames keep coming slowly, draw fewer pixels (85, 70, 60 %); back up when there is room */
  function bbAdapt(now) {
    const ft = FX.ft;
    if (BB3.hq) return; // pictures of the game keep the full size
    ft.push(now);
    if (ft.length < 40) return;
    const per = (ft[ft.length - 1] - ft[0]) / (ft.length - 1);
    ft.length = 0;
    const steps = [1, .85, .7, .6], i = steps.indexOf(FX.scale);
    let n = i;
    if (per > 45 && i < steps.length - 1) n = i + 1;
    else if (per < 22 && i > 0) n = i - 1;
    // FLAKY (2026-12-09, a real bug found by smoke G-BB3 on a busy CPU): never while a finger is down. A touch keeps its points in
    // canvas pixels (cpos: CSS px x dpr), so a resize between the finger going down and lifting built the tapped block cells away
    // from where it was tapped (a plank 3 cells off at 85 %). The slow frames are measured again in the next 40
    if (n != i && !(E.gest && E.gest.ptrs.size)) { FX.scale = steps[n]; E.scale = FX.scale; size(); }
  }
  function heart(px, py, s) {
    x.beginPath(); x.moveTo(px, py + s * .3);
    x.bezierCurveTo(px - s * .6, py - s * .1, px - s * .3, py - s * .6, px, py - s * .25);
    x.bezierCurveTo(px + s * .3, py - s * .6, px + s * .6, py - s * .1, px, py + s * .3); x.fill();
  }
  // a cube's outline (stroke) or fill at the current view
  function outline(i, j, k, fill, stroke, solid, lw) {
    const P = E.proj, z1 = k + 1;
    const T = [P(i, j, z1), P(i + 1, j, z1), P(i + 1, j + 1, z1), P(i, j + 1, z1)], Bt = [P(i, j, k), P(i + 1, j, k), P(i + 1, j + 1, k), P(i, j + 1, k)];
    // the silhouette: the top's corners and the bottom corners that show (the lowest three on screen)
    const all = T.concat(Bt), cx = all.reduce((s, p) => s + p[0], 0) / 8, cy = all.reduce((s, p) => s + p[1], 0) / 8;
    const hull = bbHull(all);
    x.beginPath(); hull.forEach((p, n) => n ? x.lineTo(...p) : x.moveTo(...p)); x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) {
      x.strokeStyle = stroke; x.lineWidth = lw || Math.max(2, E.a() * .08); x.lineJoin = 'round'; x.stroke();
      if (!solid) { // the top edges too, so it reads as a cube
        x.beginPath(); T.forEach((p, n) => n ? x.lineTo(...p) : x.moveTo(...p)); x.closePath(); x.stroke();
      }
    }
    return [cx, cy];
  }

  /* ---- touch: tap builds, one finger moves the view, hold then slide aims (or draws a shape), two fingers pinch ---- */
  const G1 = { ptrs: new Map(), g: null, pinch: null, aim: false, prev: null, fp: null, hold: null, spin: 0 };
  BB.gest = G1;
  const cpos = (cx, cy) => { const r = cv.getBoundingClientRect(); return [(cx - r.left) * dpr, (cy - r.top) * dpr]; };
  // the cells the aim shows: from where the hold started (t0) to under the finger now
  function aimAt(p) {
    G1.fp = p;
    const T = E.tool;
    if (bp) {
      G1.prev = null;
      const r = E.hit(p[0], p[1], q => q.ghost);
      if (r) G1.prev = [[r.i, r.j, r.k, E.goal.get(bbI(r.i, r.j, r.k))]];
      return;
    }
    if (T == 'break' || T == 'boom' || T == 'clear') {
      const h = E.hit(p[0], p[1], q => !q.ghost);
      if (T == 'clear' && G1.t0) {
        const [gx, gy] = E.unproj(p[0], p[1], G1.t0.k + 1), t1 = { i: Math.max(0, Math.min(BW - 1, Math.floor(gx))), j: Math.max(0, Math.min(BD - 1, Math.floor(gy))), k: G1.t0.k };
        G1.prev = E.cells(G1.t0, t1, 'clear');
        return;
      }
      G1.prev = h ? [[h.i, h.j, h.k, 0]] : null;
      if (T == 'clear' && h) G1.t0 = { i: h.i, j: h.j, k: h.k };
      return;
    }
    if ((T == 'line' || T == 'wall' || T == 'floor') && G1.t0) {
      const [gx, gy] = E.unproj(p[0], p[1], G1.t0.k), t1 = { i: Math.max(0, Math.min(BW - 1, Math.floor(gx))), j: Math.max(0, Math.min(BD - 1, Math.floor(gy))), k: G1.t0.k };
      G1.prev = E.cells(G1.t0, t1);
      return;
    }
    const t = E.target(p[0], p[1]);
    if (T == 'build' || T == 'stamp' || !G1.t0) G1.t0 = t && !t.high ? t : null;
    G1.prev = G1.t0 ? E.cells(G1.t0, G1.t0) : null;
  }
  function startAim() {
    const g = G1.g;
    if (!g || g.mode != 'wait') return;
    g.mode = 'aim';
    G1.hold = null;
    G1.aim = true;
    G1.t0 = null;
    aimAt(g.p);
    tone(520, .04, 0, 'sine', .06);
  }
  function endAim(commit) {
    const T = E.tool, prev = G1.prev;
    G1.aim = false; G1.prev = null; G1.fp = null;
    if (!commit || !prev || !prev.length) { FX.dirty = 1; return; }
    if (bp) { const [i, j, k] = prev[0], p = E.proj(i + .5, j + .5, k + .5); result(E.bpTap(...hitPoint(i, j, k, p))); return; }
    if (CHP) { const no = T == 'break' ? (E.get(...prev[0]) && E.get(...prev[0]) == CK.L.w[bbI(...prev[0])] ? { kind: 'cno', at: prev[0].slice(0, 3) } : CHP.can([])) : CHP.can(prev); if (no) { result(no); return; } }
    if (T == 'break') { const [i, j, k] = prev[0], v = E.get(i, j, k); if (v) { E.push(); E.w[bbI(i, j, k)] = 0; result({ kind: 'break', at: [i, j, k], v }); } return; }
    if (T == 'boom') { const [i, j, k] = prev[0]; result(E.get(i, j, k) == BB_TNT ? { kind: 'light', at: [i, j, k] } : { kind: 'notnt' }); return; }
    if (T == 'clear') { askClear(prev); return; }
    if (prev.some(([a, b, z, v]) => T != 'stamp' && !E.decoOk(a, b, z, v))) { result({ kind: 'deco' }); return; }
    result({ kind: 'place', cells: E.put(prev), tool: T });
  }
  // the canvas point of a see-through block's middle (so a lifted aim is the same as a tap on it)
  const hitPoint = (i, j, k) => { const f = E.faces.find(q => q.ghost && q.i == i && q.j == j && q.k == k && q.f == 'top'); if (!f) return E.proj(i + .5, j + .5, k + 1); const p = f.poly; return [(p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2]; };
  function askClear(cells) {
    const n = cells.length;
    const s = UI.sheet(`<div class="bb-sheet"><h2>Clear ${n} ${n == 1 ? 'block' : 'blocks'}?</h2><p>Undo can bring them back.</p>` +
      `<div class="acts">${UI.btn('Clear them', { kind: 'primary', size: 'lg', icon: 'trash', id: 'bbclr', wide: true })}${UI.btn('Keep them', { icon: 'close', id: 'bbkeep', wide: true })}</div></div>`);
    s.el.querySelector('#bbclr').onclick = () => {
      s.close();
      E.push();
      let shown = 0;
      for (const [a, b, z] of cells) { const v = E.get(a, b, z); if (!v) continue; E.w[bbI(a, b, z)] = 0; if (shown++ < 14) puff(a, b, z, v); }
      SFX.hit(); after();
    };
    s.el.querySelector('#bbkeep').onclick = () => s.close();
  }
  cv.addEventListener('pointerdown', e => {
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (er) {}
    G1.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (G1.ptrs.size == 2) { // two fingers: pinch (whatever the first finger was doing stops)
      if (G1.g && G1.g.timer) clearTimeout(G1.g.timer);
      G1.g = null; G1.aim = false; G1.prev = null; G1.hold = null; G1.fp = null;
      const [p1, p2] = [...G1.ptrs.values()];
      G1.pinch = { d: Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), mx: (p1[0] + p2[0]) / 2, my: (p1[1] + p2[1]) / 2 };
      return;
    }
    if (G1.ptrs.size > 2 || G1.pinch) return;
    G1.spin = 0; // a finger stops a flicked turn
    const p = cpos(e.clientX, e.clientY);
    // an animal under the finger turns round with a heart; the tap still builds (R-02 #4: animals never get in the way)
    const an = E.animals.find(a => a.sx && Math.hypot(a.sx - p[0], a.sy - p[1]) < E.a() * .6);
    if (an) { // HERO-BB: it turns round, hops where it stands and chirps
      an.dir *= -1;
      FX.parts.push({ x: an.sx, y: an.sy - E.a() * .4, vx: 0, vy: -E.a() * .05, l: 1, heart: 1, smoke: 1, s: E.a() * .8 });
      if (an.hop >= 1 && !bbCalm()) Object.assign(an, { fx: an.x, fy: an.y, fz: an.z, tx: an.x, ty: an.y, tz: an.z, hop: 0 });
      BBH.chirp();
    } else if (PAL && PAL.ok && Math.hypot(PAL.sx - p[0], PAL.sy - p[1]) < E.a() * .7) { // the child's pet: a jump and hearts
      PAL.tap(); HFX.hearts(PAL.sx, PAL.sy - E.a() * .5); BBH.chirp();
    }
    G1.g = { id: e.pointerId, p0: p, p, last: p, t0: performance.now(), mode: 'wait' };
    G1.hold = { x: p[0], y: p[1], t: performance.now() };
    G1.g.timer = setTimeout(startAim, BB_HOLD);
  });
  cv.addEventListener('pointermove', e => {
    if (!G1.ptrs.has(e.pointerId)) return;
    G1.ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (G1.pinch && G1.ptrs.size >= 2) {
      const [p1, p2] = [...G1.ptrs.values()], d = Math.hypot(p1[0] - p2[0], p1[1] - p2[1]), mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      const m = cpos(mx, my);
      if (G1.pinch.d > 0) E.zoomAt(d / G1.pinch.d, m[0], m[1]);
      E.pan((mx - G1.pinch.mx) * dpr, (my - G1.pinch.my) * dpr);
      Object.assign(G1.pinch, { d, mx, my });
      E.dirty = 1;
      return;
    }
    const g = G1.g;
    if (!g || g.id != e.pointerId) return;
    const p = cpos(e.clientX, e.clientY);
    g.p = p;
    if (g.mode == 'wait' && Math.hypot(p[0] - g.p0[0], p[1] - g.p0[1]) > BB_SLOP * dpr) { // a drag: move the view
      clearTimeout(g.timer);
      g.mode = 'pan';
      G1.hold = null;
    }
    if (g.mode == 'pan') { // 2D: the world follows the finger; 3D (G-BB2): one finger turns and tilts the view
      const dx = p[0] - g.last[0], dy = p[1] - g.last[1];
      if (G3) { E.orbit(dx, dy); g.vx = dx * .6 + (g.vx || 0) * .4; } else E.pan(dx, dy);
      g.last = p; g.tm = performance.now(); E.dirty = 1;
    }
    else if (g.mode == 'aim') aimAt(p);
  });
  const up = e => {
    G1.ptrs.delete(e.pointerId);
    if (G1.pinch) { if (G1.ptrs.size < 2) { G1.pinch = null; G1.g = null; } return; }
    const g = G1.g;
    if (!g || g.id != e.pointerId) return;
    clearTimeout(g.timer);
    G1.g = null; G1.hold = null;
    if (g.mode == 'wait') result(E.tap(...g.p0));
    else if (g.mode == 'aim') endAim(true);
    else if (g.mode == 'pan' && G3) { // a flick keeps turning a little (not in calm mode); the stamp's turn follows the view
      if (!bbCalm() && performance.now() - (g.tm || 0) < 90 && Math.abs(g.vx || 0) > 2) G1.spin = Math.max(-40, Math.min(40, g.vx));
      else E.rot = Math.round(E.ang / (Math.PI / 2));
    }
    FX.dirty = 1;
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', e => {
    G1.ptrs.delete(e.pointerId);
    if (G1.g) clearTimeout(G1.g.timer);
    G1.g = null; G1.pinch = null; G1.hold = null;
    endAim(false);
  });
  cv.addEventListener('wheel', e => { e.preventDefault(); const p = cpos(e.clientX, e.clientY); E.zoomAt(e.deltaY < 0 ? 1.12 : 1 / 1.12, p[0], p[1]); E.dirty = 1; }, { passive: false });

  /* ---- the tool bar and the palette ---- */
  const TIPS = {
    build: G3 ? 'Tap to build. Drag to turn. Two fingers move and zoom.' : 'Tap to build. Drag to look around.',
    break: 'Tap a block to break it, one at a time.',
    stamp: 'Pick a stamp below, then tap where it goes.',
    boom: 'Tap a TNT block to light it. Undo puts everything back.',
    line: 'Line: hold, then slide to draw a line of blocks.',
    wall: 'Wall: hold, then slide to build a wall 3 blocks tall.',
    floor: 'Floor: hold, then slide to fill a floor.',
    clear: 'Clear area: hold, then slide over the blocks to clear.',
    paint: 'Paint: tap a block to make it the block you chose.',
  };
  const EXTRA = { line: ['line', 'Line'], wall: ['wall', 'Wall'], floor: ['floor', 'Floor'], clear: ['trash', 'Clear'] };
  function setTool(t, quiet) {
    E.tool = t;
    for (const q of $$('[data-tool]')) q.setAttribute('aria-pressed', String(q.dataset.tool == t));
    const more = $('#bbmore');
    if (more) { // More shows the extra tool that is on (Line, Wall, Floor, Clear), pressed
      const ex = EXTRA[t] || ['more', 'More'];
      more.innerHTML = bbIco(ex[0]) + `<span>${ex[1]}</span>`;
      more.setAttribute('aria-pressed', String(!!EXTRA[t]));
    }
    const st = $('#bbst');
    if (st) { st.hidden = t != 'stamp'; $('#bbpal').hidden = t == 'stamp'; edges(); }
    if (!quiet && !bp) tip(TIPS[t] || '');
  }
  for (const b of $$('.bb-seg [data-tool], #bbboom')) b.onclick = () => { const t = b.dataset.tool; setTool(E.tool == t && t == 'boom' ? 'build' : t); SFX.pop(1); };
  for (const b of $$('[data-b]')) b.onclick = () => {
    const i = +b.dataset.b, B = BLOCKS[i], left = need ? 0 : lockLeft(B), jl = need ? null : bbBlockLock(i);
    if (left) { SFX.wrong(); anim(b, 'sad'); say1(`Earn ${left} more ${left == 1 ? 'star' : 'stars'} in learning to unlock ${B.n}.`, 'info', 2800); return; }
    if (jl) { SFX.wrong(); anim(b, 'sad'); say1(B.n + ': ' + jl.why, 'info', 2800); return; }
    E.sel = i;
    for (const q of $$('[data-b]')) q.setAttribute('aria-pressed', String(q == b));
    SFX.pop(2);
    // choosing a block never switches the tool without saying so (R-02 #16)
    if (!bp && (E.tool == 'break' || E.tool == 'boom' || E.tool == 'clear')) { setTool('build', true); say1('Build: ' + B.n, 'info', 1400); anim($('#bbm-build'), 'jump'); }
  };
  for (const b of $$('[data-stamp]')) b.onclick = () => {
    const st = BBSTAMPS[+b.dataset.stamp];
    if (!bbStampOk(st)) { SFX.wrong(); anim(b, 'sad'); say1(`${st.n}: open ${BB_CHS[st.ch].n} in the blueprints to unlock it.`, 'info', 2800); return; }
    E.stamp = +b.dataset.stamp;
    for (const q of $$('[data-stamp]')) q.setAttribute('aria-pressed', String(q == b));
    SFX.pop(2);
  };
  // the palette's scroll edges: a soft fade shows there is more on that side
  function edges() {
    for (const p of $$('.bb-pal')) {
      const s = p.firstElementChild;
      if (!s) continue;
      const v = getComputedStyle(s).flexDirection == 'column';
      const a = v ? s.scrollTop : s.scrollLeft, m = v ? s.scrollHeight - s.clientHeight : s.scrollWidth - s.clientWidth;
      p.classList.toggle('can-a', a > 2);
      p.classList.toggle('can-b', a < m - 2);
      p.classList.toggle('vert', v);
    }
  }
  for (const s of $$('.bb-ps')) s.addEventListener('scroll', edges, { passive: true });
  $('#bbundo').onclick = () => { if (E.doUndo()) { SFX.del(); after(); if (bp) lastLayer = E.layer(); } else say1('Nothing to undo yet.', 'info', 1200); };
  $('#bbredo').onclick = () => { if (E.doRedo()) { SFX.pop(2); after(); if (bp) lastLayer = E.layer(); } else say1('Nothing to redo.', 'info', 1200); };
  const turn = d => {
    G1.spin = 0;
    E.rot = Math.round(E.ang / (Math.PI / 2)) + d; // from where the view is now (3D: it may have been turned by a finger)
    FX.anim = { t0: performance.now(), ms: 360, ang0: E.ang, ang: E.rot * Math.PI / 2 };
    SFX.whoosh();
  };
  $('#bbrl').onclick = () => turn(-1);
  $('#bbrr').onclick = () => turn(1);
  const zoomBy = k => { FX.anim = { t0: performance.now(), ms: 240, zoom0: E.zoom, zoom: Math.max(E.zMin(), Math.min(E.zMax(), E.zoom * k)) }; SFX.pop(1); };
  $('#bbzi').onclick = () => zoomBy(1.4);
  $('#bbzo').onclick = () => zoomBy(1 / 1.4);
  if ($('#bbmore')) $('#bbmore').onclick = () => more();
  if ($('#bbpj')) $('#bbpj').onclick = () => { const G = bbGoalId($('#bbpj').dataset.pj); if (G) { SFX.pop(1); say1(bbGoalLine(world, G), 'info', 3200); say(bbGoalLine(world, G)); } };
  // More: the shape tools, Clear area, night, animals, building on the sides, save to the gallery, this world's next goals
  function more() {
    const t = (id, icon, label, on) => `<button class="bb-mt" data-mt="${id}" aria-pressed="${on ? 'true' : 'false'}">${bbIco(icon, 28)}<span>${esc(label)}</span></button>`;
    const nx = bbGoalNext(world, 3), gn = bbGoalN(world), gt = bbWGoals(world).length, pjs = bbWGoals(world).filter(G => G[4]);
    // G-BB3: each goal reads itself aloud when tapped; the two big projects with a dot a step
    const gl = G => `<li><button class="bb-gl" data-gsay="${esc(G[0])}">${bbIco(G[2], 24)}<span>${esc(bbGoalLine(world, G))}</span>${ico('speak', 20)}</button></li>`;
    const pjRow = G => {
      const s0 = bbPjN(world, G), n = G[4].length, dn = s0 >= n;
      return `<li><button class="bb-gl bb-pjr${dn ? ' on' : ''}" data-gsay="${esc(G[0])}">${bbIco(dn ? 'check-circle' : G[2], 24)}<span><b>${esc(G[1])}</b>` +
        `<span class="bb-pjd" aria-hidden="true">${G[4].map((q, k) => `<i class="${k < s0 ? 'on' : k == s0 ? 'now' : ''}"></i>`).join('')}</span>` +
        `<span class="bb-pjs">${dn ? 'Done!' : esc(`Step ${s0 + 1} of ${n}: ${G[4][s0][0]}`)}</span></span>${ico('speak', 20)}</button></li>`;
    };
    const s = UI.sheet(`<div class="bb-sheet bb-more"><h2>More tools</h2>
      <div class="bb-mts">${t('line', 'line', 'Line', E.tool == 'line')}${t('wall', 'wall', 'Wall', E.tool == 'wall')}${t('floor', 'floor', 'Floor', E.tool == 'floor')}` +
      `${t('clear', 'trash', 'Clear area', E.tool == 'clear')}${t('night', E.night ? 'sparkle' : 'moon', E.night ? 'Day' : 'Night', false)}${t('pet', 'paw', 'Add animal', false)}</div>
      ${UI.sw('Build on the sides of blocks', E.side, 'bbside')}${bbGlOk() ? UI.sw('3D look', !!G3, 'bb3d') : ''}
      ${UI.btn('Save a picture to my gallery', { size: 'lg', icon: 'image', id: 'bbgal', wide: true })}
      <h3>Goals in this world <span class="bb-gn">${gn} of ${gt} done</span></h3>` +
      (nx.length ? `<ul class="bb-goals">${nx.map(gl).join('')}</ul>` : `<p class="bb-alldone">${ico('check-circle', 24)}<span>Every goal in this world is done!</span></p>`) +
      `<h3>Big projects</h3><ul class="bb-goals">${pjs.map(pjRow).join('')}</ul>` + `
      <div class="acts">${UI.btn('Done', { kind: 'primary', size: 'lg', icon: 'check', id: 'bbmdone', wide: true })}</div></div>`);
    s.el.querySelector('#bbmdone').onclick = () => s.close();
    for (const b of s.el.querySelectorAll('[data-gsay]')) b.onclick = () => { const G = bbGoalId(b.dataset.gsay); SFX.pop(1); say(bbGoalLine(world, G)); };
    s.el.querySelector('#bbgal').onclick = () => { s.close(); galSave(); };
    const s3 = s.el.querySelector('#bb3d');
    if (s3) s3.onchange = () => { // G-BB2: the 3D look or the 2D drawing (saved: S.bb.gl = 0 is the 2D look); the world opens again
      s.close();
      const b = bbS();
      if (s3.checked) delete b.gl; else b.gl = 0;
      bbSave(); save();
      blockBuilder(ci);
      if (BB) BB.api.say(s3.checked ? '3D look: drag to turn the island.' : '2D look: drag to move the island.', 'info', 2200);
    };
    const sw = s.el.querySelector('#bbside');
    if (sw) sw.onchange = () => { E.side = !!sw.checked; say1(E.side ? 'Tap the side of a block to build next to it.' : 'Taps build on top again.', 'info'); };
    for (const b of s.el.querySelectorAll('[data-mt]')) b.onclick = () => {
      const k = b.dataset.mt;
      s.close();
      if (k == 'night') { E.night = !E.night; E.dirty = 1; SFX.whoosh(); if (E.night && E.w.includes(22)) goal('night'); themed(); return; }
      if (k == 'pet') { spawn(); return; }
      setTool(E.tool == k ? 'build' : k);
      SFX.pop(1);
    };
  }
  E.setNight = on => { E.night = !!on; E.dirty = 1; };
  // G-01b: a picture of this world into the gallery (12 at most: a full gallery asks to delete one on the menu first)
  function galSave() {
    const gal = bbGal();
    if (gal.length >= BB_GAL_MAX) { SFX.wrong(); say1(`Your gallery is full (${BB_GAL_MAX}). Delete one on the Block Builder menu first.`, 'info', 3200); return; }
    bbSave();
    gal.push({ n: world.name, d: bbPack(E.w), t: today() });
    save();
    SFX.chime();
    say1('Saved to your gallery! It is on the Block Builder menu.', 'good', 2800);
    goal('gal');
  }
  E.galSave = galSave;

  GH.wire({quit: () => { if (CHP) CHP.quit(); bbSave(); if (E.bp && E.bp.boss != null && !E.won) bbBossTry(E.bp.boss, E.done() && E.miss <= bbBossMiss(E.bp.tries)); gtStop(); bbMenu(); }}); // G-MOVES: a try not won
  bbSaveHook();
  // the palette pictures, the stamp pictures
  for (const c of $$('[data-bc]')) bbIcon(c.getContext('2d'), +c.dataset.bc, c.width);
  for (const c of $$('[data-sc]')) bbMini(c, BBSTAMPS[+c.dataset.sc].c.map(([a, b, z, v]) => [a + 8, b + 8, z, v]));
  // the task's picture (a picture or a fix build): the finished build; a tap makes it bigger or smaller
  if ($('#bbtpc')) {
    bbMini($('#bbtpc'), bp.c().map(([a, b, z, v]) => [a + 2, b + 2, z, v]));
    $('#bbtpic').onclick = () => { const t = $('#bbtpic'), on = t.getAttribute('aria-pressed') != 'true'; t.setAttribute('aria-pressed', String(on)); SFX.pop(1); };
  }
  const selBtn = $(`[data-b="${E.sel}"]`);
  if (selBtn) selBtn.setAttribute('aria-pressed', 'true');
  BB.api = { tap: E.tap, hit: E.hit, get faces() { return E.faces; }, proj: E.proj, size, scene: () => scene(false), say: say1, frame: () => G3 && G3.frames, gl: G3 };
  BB.resize = size;
  size();
  // the scene follows its box (the palette, the fonts and turning the tablet change it)
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => { if (!document.body.contains(cv)) { ro.disconnect(); return; } size(); });
    ro.observe(wrap);
  }
  scene(false);
  E.dirty = 0;
  if (bp) bbProg(); else if (!CK) goalChip();
  after();
  if (bp && E.done()) setTimeout(() => { if (BB === E) bbWin(); }, 450); // (left between its last block and the end card)
  edges();
  requestAnimationFrame(frame);
  if (!bp && !CK) { spawn(); spawn(); }
  if (CHP) $('#bbcgo').onclick = () => CHP.go();
  if (!window._bbrs) {
    window._bbrs = 1;
    let rs;
    addEventListener('resize', () => { clearTimeout(rs); rs = setTimeout(() => { if ($('#bbc') && BB && BB.resize) BB.resize(); }, 120); });
  }
  gtStart('#gtm', () => { bbSave(); timeUpOverlay(); });
  if (!bp && !CK && !bbS().seen) { bbS().seen = 1; save(); setTimeout(() => tip(TIPS.build), 500); }
  if (S.voice) setTimeout(() => say(CK ? (BB_W2 ? bbcName(CK.id) + '! ' + BB_W2T[CK.L.k] : bbcName(CK.id) + '!') : bp ? `${bp.n}! ${bbTask(bp)}` : G3 ? 'Tap to build! Drag to turn around.' : 'Tap to build! Drag to look around.'), 300);
}
const BB_HOLD = 300, BB_SLOP = 10; // ms a finger rests before aiming starts; CSS px a finger moves before it drags the view
/* G-BB2 (R-03 B1): the world is saved once the frame that shows the tap is painted, not before it (a save writes the whole S);
   a hidden page or Quit saves at once */
let BB_SAVE_T = 0, BB_NOGL = 0;
// the 2D look draws at most 1.25 canvas pixels a CSS pixel (it was 2): a software canvas paints every pixel of the scene again after a tap
// HERO-BB: the 3D look draws up to 1.5 (it was 1: soft on every tablet); bbAdapt still lowers it when frames come slowly
const BB_DPR2 = 1.25, BB_DPR3 = 1.5;
function bbSaveSoon() {
  if (BB_SAVE_T) return;
  BB_SAVE_T = 1;
  requestAnimationFrame(() => setTimeout(() => { BB_SAVE_T = 0; bbSave(); }, 0));
}
function bbSaveHook() {
  if (window._bbsh) return;
  window._bbsh = 1;
  const now = () => { if (BB && $('#bbc')) bbSave(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) now(); });
  addEventListener('pagehide', now);
}
// WebGL can be made here (checked once; a tablet whose graphics chip Chrome blocks has none, R-03 4.2)
let BB_GLOK = null;
function bbGlOk() {
  if (BB_GLOK == null) { try { const c = bbCanvas(2), g = c.getContext('webgl'); BB_GLOK = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { BB_GLOK = false; } } // sample fix: the test context is given back at once
  return BB_GLOK && !BB_NOGL;
}
const bbCalm = () => !!S.calm || (typeof matchMedia == 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
/* music (R-03 A1): a calm loop per kind of world, soft notes made with tone(); only with Sound effects and Music on, never in calm
   mode; it waits while a sheet (Pause, More) is open or the page is hidden, and goes quiet under the voice (the shared duck) */
const BB_TUNE = { island: [67, 0, 0, .3], mountain: [65, 1, 0, .32], desert: [64, 2, 1, .3], flat: [67, 1, 0, .3], snow: [69, 3, 0, .34], beach: [65, 0, 0, .3],
  sky: [72, 3, 0, .32], meadow: [67, 0, 0, .3] };
const BB_MEL = [[0, 2, 4, -1, 4, 2, 5, -1, 4, 2, 0, -1, 1, 2, 0, -1], [4, -1, 2, 0, 2, -1, 4, 5, 4, -1, 2, -1, 0, 2, 1, -1],
  [0, 1, 2, -1, 4, 2, 1, -1, 2, 4, 5, 4, 2, -1, 0, -1], [5, 4, 2, -1, 4, 2, 0, -1, 2, 4, 5, 7, 5, -1, 4, -1]];
const BB_SC = [[0, 2, 4, 7, 9, 12, 14, 16], [0, 3, 5, 7, 10, 12, 15, 17]];
function bbMusic(M, kind) {
  const a = typeof AC != 'undefined' && AC;
  if (!S.sound || !S.music || bbCalm() || !a || a.state != 'running' || (typeof document != 'undefined' && (document.hidden || document.querySelector('.sheet-bg.on')))) { M.mb = 0; return; }
  const [root, mi, minor, step] = BB_TUNE[kind] || BB_TUNE.island, sc = BB_SC[minor], mel = BB_MEL[mi];
  if (!M.mb || M.mb < a.currentTime) M.mb = a.currentTime + .05;
  while (M.mb < a.currentTime + .15) {
    const i = M.mi = ((M.mi || 0) + 1) % 64, n = mel[i % 16], t = M.mb - a.currentTime;
    if (n >= 0) tone(NOTE(root + sc[n]), step * 2, t, 'sine', .022);
    if (i % 8 == 0) tone(NOTE(root - 24 + [0, 5, 3, 4][(i >> 3) % 4]), step * 7, t, 'sine', .03);
    M.mb += step;
  }
}
// convex hull of points (the outline of a cube on screen)
function bbHull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let n = p.length - 1; n >= 0; n--) { const q = p[n]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], q) <= 0) hi.pop(); hi.push(q); }
  return lo.slice(0, -1).concat(hi.slice(0, -1));
}
// a blueprint (or the build of the day) is built: stars by id, coins, and what it opened (the next build, a new chapter with its
// blocks and world, a chapter's trophy and prize); the end card shows the child's build
// G-MOVES: Bea's mirror build: a try's record (won: a crown and coins, more the first time; not won: the next try is easier)
function bbBossTry(k, won) {
  const bs = bbS(), id = BB_CHS[k].id, rec = (bs.bs[id] = bs.bs[id] || { n: 0, w: 0 }), first = won && !rec.w;
  if (won) rec.w++;
  else rec.n = Math.min(999, rec.n + 1);
  const coins = won ? BB_BOSS_PAY[first ? 0 : 1] : 0;
  S.coins += coins;
  save();
  return { first, coins };
}
function bbBossWin() {
  const P0 = BB.bp, k = P0.boss, lim = bbBossMiss(P0.tries), won = BB.miss <= lim;
  BB.won = 1;
  bbHalfSave(BB);
  const res = bbBossTry(k, won);
  won ? SFX.fanfare() : SFX.chime();
  if (S.voice) say(won ? 'Bea says: Just the same! You did it!' : 'Bea says: Nice building! Try again, the see-through blocks will help.');
  const lines = won ? [['crown', res.first ? `A crown for ${esc(BB_CHS[k].n)}! Plus ${res.coins} coins.` : `You did it again! Plus ${res.coins} coins.`]] :
    [['heart', `${BB.miss} mistakes this time. Nothing is lost!`], ['go', 'Next time the other side is see-through.']];
  const o = GH.end('blocks', { win: won, title: won ? 'Just the same! You did it!' : 'Nice building!', pic: `<div class="bb-epic2">${GH.faceSVG('beaver', 'hard')}</div>`,
    stats: [[String(BB.miss), BB.miss == 1 ? 'mistake' : 'mistakes', 'blocks'], [String(lim), 'mistakes allowed', 'target'], ['+' + res.coins, 'coins', 'coin']], lines,
    btns: NAV.end3({ again: 'bbre', home: 'bbls' }) });
  const go = f => { o.remove(); f(); };
  o.querySelector('#bbre').onclick = () => go(() => blockBuilder('boss' + k));
  o.querySelector('#bbls').onclick = () => go(() => { gtStop(); home(); });
}
function bbBossMenu(k) {
  const rec = bbBossRec(k), D = BB_BOSS[k];
  GH.boss({ id: 'blocks', key: `${BB_CHS[k].n}: mirror build`, name: 'Bea the Beaver', kind: 'beaver', hat: 'hard', line: `I built one side of ${D.n.replace("Bea's ", 'my ')}. Can you build the other side?`,
    goal: `Make both sides the same with at most ${bbBossMiss(rec.n)} mistakes.`, prize: `Win: plus ${BB_BOSS_PAY[0]} coins the first time and a crown.`,
    won: !!rec.w, tries: rec.n, easier: 'The other side is see-through now, and more mistakes are fine.', go: 'Start building',
    start: () => blockBuilder('boss' + k), back: () => bbMenu() });
}
function bbWin() {
  if (!BB || BB.ch == null || !$('#bbc')) return;
  if (BB.bp && BB.bp.boss != null) return bbBossWin(); // G-MOVES
  BB.won = 1;
  bbHalfSave(BB);
  const ci = BB.ch, day = ci == 'day', P0 = BB.bp, st = BB.miss <= 1 ? 3 : BB.miss <= 4 ? 2 : 1, bs = bbS();
  const before = BB_CHS.map((c, k) => [bbChOpen(k), bbTrophy(k)]);
  let old;
  if (day) {
    const d = bs.day && typeof bs.day == 'object' && bs.day.k == P0.day ? bs.day : { k: P0.day, s: 0 };
    old = d.s | 0;
    if (!old) bs.days = (bs.days | 0) + 1;
    d.s = Math.max(old, st);
    bs.day = d;
  } else {
    const bp = bbBP();
    old = bp[P0.id] || 0;
    bp[P0.id] = Math.max(old, st);
    if (P0.old != null) { const ch = bs.ch = Array.isArray(bs.ch) ? bs.ch : []; ch[P0.old] = Math.max(ch[P0.old] || 0, st); }
  }
  const coins = Math.max(0, st - old) * 3 + 1 + (day && !old ? 4 : 0);
  S.coins += coins;
  save();
  SFX.fanfare();
  // what opened
  const lines = BB.miss ? [] : [['check-circle', 'No mistakes!']];
  let won = null;
  BB_CHS.forEach((c, k) => {
    if (!before[k][1] && bbTrophy(k)) { won = k; lines.push(['trophy', `The ${esc(c.n)} trophy! Prize: ${esc(BLOCKS[c.prize].n)}.`]); }
    if (!before[k][0] && bbChOpen(k)) lines.push(['map', `${esc(c.n)} is open: ${c.set.map(v => esc(BLOCKS[v].n)).join(' and ')} blocks and a new world.`]);
  });
  const nx = day ? -1 : BBP.findIndex((b, i) => i > ci && bbOpen(i) && !bbStars(i));
  if (nx > 0 && !lines.some(l => l[0] == 'map')) lines.push(['go', `Next: ${esc(BBP[nx].n)}` + (bbChOf(nx) == bbChOf(ci) ? ` (${bbChDone(bbChOf(ci))} of ${BB_PER} in ${esc(BB_CHS[bbChOf(ci)].n)})` : '')]);
  if (S.voice) say(won != null ? `You won the ${BB_CHS[won].n} trophy!` : st == 3 ? 'Perfect build! Three stars!' : 'You built it!');
  // the child's build as the picture (or the trophy)
  let pic = '';
  try {
    const c = bbCanvas(360, 240);
    bbMini(c, P0.c().map(([a, b, z, v]) => [a + 2, b + 2, z, v]));
    pic = `<img class="bb-epic" src="${c.toDataURL()}" alt="Your ${esc(P0.n)}">`;
  } catch (e) { pic = ''; }
  if (won != null && typeof rlCupArt == 'function') pic = `<svg viewBox="0 0 100 100" class="art bb-etro" role="img" aria-label="Trophy">${rlCupArt('y')}</svg>`;
  // P4-16: the shared end card
  const o = GH.end('blocks', {
    win: true, title: `${P0.n} built!`, stars: st, pic: pic || undefined,
    stats: [[String(BB.miss), BB.miss == 1 ? 'mistake' : 'mistakes', 'blocks'], ['+' + coins, 'coins', 'coin']],
    lines,
    btns: NAV.end3({ again: 'bbre', next: nx > 0 ? 'bbnx' : '', home: 'bbls' }), // NAV-01
  });
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#bbnx')) o.querySelector('#bbnx').onclick = () => go(() => blockBuilder(nx));
  o.querySelector('#bbre').onclick = () => go(() => blockBuilder(ci));
  o.querySelector('#bbls').onclick = () => go(() => { gtStop(); home(); });
}
/* ---- the gallery (G-01b): S.bb.gal [{n, d, t}], a picture of a world saved by the child (d: the world packed in runs, bbPack) ---- */
const BB_GAL_MAX = 12, BB_PK = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
function bbGal() {
  const b = bbS();
  if (!Array.isArray(b.gal)) b.gal = [];
  if (b.gal.some(g => !g || typeof g.d != 'string')) b.gal = b.gal.filter(g => g && typeof g.d == 'string');
  return b.gal;
}
// a world as runs: a letter for the block, then how many of it (when more than one)
function bbPack(w) {
  let s = '';
  for (let n = 0; n < w.length;) {
    let k = 1;
    while (n + k < w.length && w[n + k] == w[n]) k++;
    s += BB_PK[w[n]] + (k > 1 ? k : '');
    n += k;
  }
  return s;
}
function bbUnpack(s) {
  const w = new Uint8Array(BW * BD * BH);
  let n = 0;
  for (const m of String(s).matchAll(/([a-zA-Z])(\d*)/g)) {
    const v = BB_PK.indexOf(m[1]), k = m[2] ? +m[2] : 1;
    for (let q = 0; q < k && n < w.length; q++) w[n++] = v < BLOCKS.length ? v : 0;
  }
  return w;
}
/* ---- R9 fix 9 (owner decision 2026-12-23): half-built blueprints, builds of the day, mirror builds and challenges are kept ----
   S.bb.half [{k, c, m?, a?, d?, t?, f?, h?}], the last built last, one a build, at most BB_HALF_MAX (the oldest goes):
     k  'tower' (a blueprint's id), 'day', 'boss0' or 'c:<challenge id>'; d: the day key of a build of the day
     c  the child's blocks, packed as runs (bbPack: a letter, how many) of what differs from the build's start
     m, a  the mistakes and the spots they were made at; t, f, h  a challenge's tests, failed tests and help blocks shown
   Written after each block (bbSaveSoon), on Quit, at the end of game time and when the page goes away. A finished build, or one undone
   to its start, is taken out. A state that does not fit its build (another day, a challenge of another grade) is left alone and written over by the next one. */
const BB_HALF_MAX = 8;
const bbHalfKey = E => (E.chal ? 'c:' + E.chal.id : E.bp ? E.bp.id : null);
function bbHalves() {
  const b = bbS(), ok = h => h && typeof h == 'object' && typeof h.k == 'string' && typeof h.c == 'string' && h.c.length <= 4000;
  return Array.isArray(b.half) ? b.half.filter(ok).slice(-BB_HALF_MAX) : [];
}
function bbHalfSave(E) {
  const k = bbHalfKey(E), P = E.chp, old = bbHalves(), was = old.find(h => h.k == k), h = { k };
  h.c = E.won || (P && P.won) ? '' : bbPack(E.w.map((v, n) => (v == E.base[n] ? 0 : v))).replace(/a\d*$/, '');
  if (E.miss) { h.m = E.miss; h.a = [...E.missAt]; }
  if (k == 'day') h.d = E.bp.day;
  if (P) for (const [q, v] of [['t', P.tests], ['f', P.fails], ['h', P.hints]]) if (v) h[q] = v;
  if (h.c ? was && JSON.stringify(was) == JSON.stringify(h) : !was) return; // nothing new
  const l = old.filter(q => q.k != k).concat(h.c ? h : []).slice(-BB_HALF_MAX);
  if (l.length) bbS().half = l; else delete bbS().half;
  save();
}
// put a kept build into E (just made, so E.w is its start): its blocks, mistakes, and an Undo step a block; its record, or null
function bbHalfLoad(E) {
  const k = bbHalfKey(E), h = k && bbHalves().find(q => q.k == k), K = E.chal, int = (v, z) => Math.max(0, Math.min(z, Math.floor(+v) || 0));
  if (!h || (k == 'day' && h.d !== E.bp.day)) return null;
  const add = [], w = E.w.slice(), u = bbUnpack(h.c);
  for (let n = 0; n < u.length; n++) {
    const v = u[n], z = Math.floor(n / (BW * BD));
    if (!v || v == w[n]) continue;
    if (K ? v != K.L.blk || !bbcFree(K.L, w, n % BW, Math.floor(n / BW) % BD, z) : E.mode == 'count' ? z < 1 || w[n] || !bbSolid(v) : E.goal.get(n) != v) return null;
    w[n] = v;
    add.push(n);
  }
  if (!add.length || (K && add.length > K.budget) || (E.mode == 'count' && /w|h/.test(E.fits(add)))) return null;
  E.miss = int(h.m, 999);
  E.missAt = new Set((Array.isArray(h.a) ? h.a : []).filter(n => Number.isInteger(n) && n >= 0 && n < w.length));
  for (const n of add) { E.push(); E.w[n] = u[n]; }
  return { t: int(h.t, 999), f: int(h.f, 999), h: int(h.h, 99) };
}
function bbSave() {
  if (BB && bbHalfKey(BB)) return bbHalfSave(BB);
  if (!BB || BB.ch != null || !BB.world) return;
  BB.world.d = bbEncode(BB.w);
  if (BB.mk) { const m = bbMaskEnc(BB.mk); if (m) BB.world.mk = m; else delete BB.world.mk; } // G-BB3
  save();
}
// a block's picture in the palette: the cube (or the picture) on a canvas of sz x sz
function bbIcon(x, i, sz) {
  const B = BLOCKS[i];
  x.clearRect(0, 0, sz, sz);
  if (B.deco) {
    const img = B.k == 'pet' ? bbPetImg(() => { const c = document.querySelector(`[data-bc="${i}"]`); if (c) bbIcon(c.getContext('2d'), i, c.width); }) : bbSprite(B.k);
    if (img) { if (B.k == 'pet') x.drawImage(img, -sz * .2, -sz * .32, sz * 1.4, sz * 1.4); else x.drawImage(img, sz * .06, sz * .02, sz * .88, sz * .88); }
    return;
  }
  const im = bbFaceImgs(i), a = sz * .42, cx = sz / 2, top = sz * .08;
  const f = (img, O, U, V) => { x.setTransform(U[0] / BBTP, U[1] / BBTP, V[0] / BBTP, V[1] / BBTP, O[0], O[1]); x.drawImage(img, 0, 0); };
  f(im.t, [cx, top], [a, a / 2], [-a, a / 2]);
  f(im.l, [cx - a, top + a / 2], [a, a / 2], [0, a]);
  f(im.r, [cx, top + a], [a, -a / 2], [0, a]);
  x.setTransform(1, 0, 0, 1, 0, 0);
}

/* ---- the menu (G-01b): the next goal, the build of the day, the journey (four chapters of six builds), my worlds, my gallery,
   how to build. The first chapter's first builds are visible without scrolling. ---- */
// world kinds: id, name, line, the chapter that opens it (none: open from the start)
const BBWT = [['island', 'Island', 'Hills, beach, trees and sea'], ['mountain', 'Mountains', 'Tall peaks with snow on top'], ['desert', 'Desert', 'Sand, cactus and an oasis'],
  ['flat', 'Flat', 'Empty grass for big builds'], ['beach', 'Beach', 'Sand, sea, palms and shells', 1], ['snow', 'Snowy', 'Snow, ice and pine trees', 2],
  ['sky', 'Sky', 'Islands floating over the clouds', 3]];
const BB_WMAX = 8;
const bbCells = w => { const o = []; for (let n = 0; n < w.length; n++) if (w[n]) o.push([n % BW, Math.floor(n / BW) % BD, Math.floor(n / (BW * BD)), w[n]]); return o; };
const bbDayStars = () => { const d = bbS().day; return d && typeof d == 'object' && d.k == today() ? Math.min(3, d.s | 0) : 0; };
// the one line that says what to do next (like Star Rally's): the journey first, then today's build, more stars, a world's goal
function bbNextGoal() {
  for (let k = 0; k < BB_CHS.length; k++) {
    const c = BB_CHS[k], done = bbChDone(k);
    if (done >= BB_PER) continue;
    const i = BBP.findIndex((b, j) => bbChOf(j) == k && bbOpen(j) && !bbStars(j));
    if (i < 0) break;
    const then = k + 1 < BB_CHS.length && !bbChOpen(k + 1) ? ` ${BB_OPEN_AT - done} more ${BB_OPEN_AT - done == 1 ? 'opens' : 'open'} ${BB_CHS[k + 1].n}.` : ` Build all ${BB_PER} for the ${c.n} trophy.`;
    return `Build the ${BBP[i].n} in ${c.n}.` + then;
  }
  if (!bbDayStars()) return `Try today's build of the day: ${bbDaily(today()).n}.`;
  const lo = BBP.findIndex((b, i) => bbStars(i) && bbStars(i) < 3);
  if (lo >= 0) return `Get 3 stars on the ${BBP[lo].n}.`;
  for (const w of bbS().worlds) { const g = bbGoalNext(w, 1)[0]; if (g) return `In ${w.name}: ${bbGoalLine(w, g)}.`; }
  return 'Build something new and save it to your gallery.';
}
// G-MOVES: Bea's mirror build of a chapter on the menu (her face; a crown once won; a lock until the chapter's trophy)
function bbBossCard(k) {
  if (k >= BB_BOSS.length) return '';
  const ok = bbBossOpen(k), rec = bbBossRec(k);
  return `<button class="bb-boss${ok ? '' : ' lock'}" data-boss="${k}" aria-label="${esc(ok ? `Bea's mirror build: ${BB_BOSS[k].n}${rec.w ? ', done' : ''}` : "Bea's mirror build: locked")}">` +
    `<span class="bb-bface">${GH.faceSVG('beaver', 'hard')}</span><span class="bb-bt"><b>${esc(BB_BOSS[k].n)}</b><small>${ok ? (rec.w ? 'Done! Build it again any time.' :
      'Bea builds one side, you build the other!') : `Build all ${BB_PER} for the trophy first.`}</small></span>${ico(!ok ? 'lock' : rec.w ? 'crown' : 'play', 32)}</button>`;
}
function bbMenu() {
  const bs = bbS(), stars = BBP.reduce((s, b, i) => s + bbStars(i), 0), tro = BB_CHS.filter((c, k) => bbTrophy(k)).length;
  const day = bbDaily(today()), dst = bbDayStars(), gal = bbGal();
  if (!bs.worlds[bs.cur]) bs.cur = 0;
  const cur = bs.cur, cw = bs.worlds[cur];
  const bpCard = (b, i) => {
    const ok = bbOpen(i), sv = bbStars(i), n = b.c().length, m = BB_MODES[bbMode(b)], k = bbChOf(i);
    const lockWhy = ok ? '' : !bbChOpen(k) ? `Opens with ${BB_CHS[k].n}` : `Finish ${BBP[i - 1].n} first`;
    return `<button class="bb-bp${ok ? '' : ' lock'}${sv ? ' done' : ''}" data-ch="${i}" aria-label="${esc((i % BB_PER + 1) + '. ' + b.n + ', ' + m[0] + (ok ? '' : ', locked'))}">` +
      `<span class="bb-bpic"><canvas width="200" height="150" data-bpc="${i}" aria-hidden="true"></canvas>${ok ? '' : `<span class="bb-lk">${ico('lock', 26)}</span>`}</span>` +
      `<span class="bb-bpn">${i % BB_PER + 1}. ${esc(b.n)}</span><span class="bb-bm">${ico(m[1], 18)}${esc(m[0])}</span>` +
      (ok ? `<span class="bb-bps">${UI.stars(sv, 3, 20)}<span>${n} blocks</span></span>` : `<span class="bb-bpl">${esc(lockWhy)}</span>`) + '</button>';
  };
  const chap = (c, k) => {
    const open = bbChOpen(k), n = bbChDone(k), tr = bbTrophy(k);
    const sub = !open ? `Build ${BB_OPEN_AT} in ${BB_CHS[k - 1].n} to open it.` : tr ? `Trophy won! Prize: ${BLOCKS[c.prize].n}.` : `Build all ${BB_PER} for the trophy and the ${BLOCKS[c.prize].n}.`;
    return `<div class="bb-chap s-${c.id}${open ? '' : ' lock'}" data-chap="${k}"><h3 class="bb-chh"><span class="bb-chi">${ico(open ? c.ico : 'lock', 24)}</span>` +
      `<span class="bb-cht"><b>${esc(c.n)}</b><span>${esc(sub)}</span></span><span class="bb-chn">${tr ? ico('trophy', 22, 'ic-star') : ''}${n}/${BB_PER}</span></h3>` +
      `<div class="bb-bpg">${BBP.slice(k * BB_PER, k * BB_PER + BB_PER).map((b, j) => bpCard(b, k * BB_PER + j)).join('')}</div>${bbBossCard(k)}</div>`;
  };
  // HERO2: a world is a picture tile: its picture, its name, its goals
  const wCard = (w, i) => {
    const gn = bbGoalN(w);
    return `<div class="bb-wrow"><button class="bb-w${i == cur ? ' cur' : ''}" data-w="${i}" aria-label="${esc('Play ' + w.name)}"><span class="bb-wpic"><canvas width="264" height="180" data-wc="${i}" aria-hidden="true"></canvas></span>` +
      `<span class="bb-wi"><b>${esc(w.name)}</b><span class="bb-wg">${ico('target', 18)}${gn} of ${bbWGoals(w).length} goals</span></span></button>` +
      (bs.worlds.length > 1 ? UI.ibtn('trash', 'Delete ' + w.name, { size: 'sm', cls: 'bb-del', attrs: `data-del="${i}"` }) : '') + '</div>';
  };
  const gCard = (g, i) => `<button class="bb-gc" data-gal="${i}" aria-label="${esc('Picture ' + (i + 1) + ': ' + (g.n || 'My build'))}"><span class="bb-gpic"><canvas width="220" height="150" data-gc="${i}" aria-hidden="true"></canvas></span>` +
    `<span class="bb-gcn">${esc(g.n || 'My build')}</span></button>`;
  const how = [['build', 'Tap a spot to build on top of it.'], ['arrow-right', 'Drag one finger to look around. Pinch with two to zoom.'],
    ['closer', 'Closer and Farther zoom. Left and Right turn the island.'], ['stamp', 'Build, Break and Stamp are at the bottom.'],
    ['undo', 'Undo takes a step back. Redo puts it back.'], ['boom', 'Boom lights a TNT block. Building on TNT is safe.'],
    ['hint', 'Hold your finger still, then slide: the bubble shows where it goes.'],
    ['skill-count', 'Count builds: build it the size asked, any way round.'], ['image', 'Picture builds: no see-through blocks. Look at the picture.'],
    ['skill-pattern', 'Pattern builds: the new blocks are white. Which colour comes next?']].concat(bbPaintOpen() ? [['paint', 'Paint: tap a block to make it the block you chose.']] : []);
  /* HERO2: picture first, like Hill Climb's menu: the child's world as a big scene under its own sky (the pet stands in it) with
     one large Play button, the worlds as picture tiles beside it (under it on a phone), then the next goal and the blueprints */
  view(`${GH.top('blocks')}
  <div class="scroll bb-menu"><div class="bb-hero"><div class="bb-hpic">${BBH.sky({ sky: (BB_CHS.find(c => c.world == bbWType(cw)) || BB_CHS[0]).sky })}<i class="bb-hsea" aria-hidden="true"></i>` +
    `<canvas width="1040" height="460" id="bbhc" aria-hidden="true"></canvas>${UI.btn('Play ' + cw.name, { kind: 'primary', size: 'lg', icon: 'play', id: 'bbgo' })}</div>
   <div class="bb-hside"><p class="bb-goal" id="bbnext"><span class="bb-gi">${ico('target', 24)}</span><span><b>Next goal:</b> ${esc(bbNextGoal())}</span></p>
   <div class="bb-wl" role="group" aria-label="My worlds">${bs.worlds.map(wCard).join('')}
   ${bs.worlds.length < BB_WMAX ? `<div class="bb-wrow"><button class="bb-w bb-new" id="bbnew"><span class="bb-wpic bb-plus">${ico('plus', 40)}</span><span class="bb-wi"><b>New world</b><span>${BBWT.filter(t => t[3] == null || bbChOpen(t[3])).length} kinds to choose from</span></span></button></div>` : ''}</div></div></div>
   ${typeof bbcMenuHtml == 'function' ? bbcMenuHtml() : ''}
   <section class="bb-sec"><h2>${ico('map', 28)}<span>Blueprints</span><span class="bb-sc" aria-label="${tro} trophies, ${stars} of ${BBP.length * 3} stars">${ico('trophy', 20, 'ic-star')}${tro}<span class="bb-sep"></span>${ico('star', 20, 'ic-star')}${stars}/${BBP.length * 3}</span></h2>
    ${BB_CHS.map(chap).join('')}</section>
   <section class="bb-sec"><h2>${ico('calendar', 28)}<span>Build of the day</span></h2>
    <button class="bb-w bb-day" id="bbday" aria-label="${esc('Build of the day: ' + day.n + ', ' + BB_MODES[bbMode(day)][0])}"><span class="bb-wpic"><canvas width="220" height="150" id="bbdc" aria-hidden="true"></canvas></span>` +
    `<span class="bb-wi"><b>${esc(day.n)}</b><span class="bb-wg">${ico(BB_MODES[bbMode(day)][1], 18)}${esc(BB_MODES[bbMode(day)][0])}</span>` +
    `<span>${dst ? UI.stars(dst, 3, 18) : 'A new build every day'}</span></span><span class="bb-go" aria-hidden="true">${ico('play')}</span></button></section>
  <section class="bb-sec"><h2>${ico('image', 28)}<span>My gallery</span><span class="bb-sc">${gal.length} of ${BB_GAL_MAX}</span></h2>` +
    (gal.length ? `<div class="bb-gal">${gal.map(gCard).join('')}</div>` : `<p class="bb-lead">Save a picture of a world: in a world, tap More, then Save a picture to my gallery.</p>`) + `</section>
  <section class="bb-sec bb-how"><h2>${ico('info', 28)}<span>How to build</span></h2><ul>${how.map(([i, t]) => `<li>${bbIco(i, 26)}<span>${esc(t)}</span></li>`).join('')}</ul></section></div>`);
  GH.wire({ back: gameRoom });
  for (const b of $$('[data-ch]')) b.onclick = () => {
    const i = +b.dataset.ch, k = bbChOf(i);
    if (!bbOpen(i)) { SFX.wrong(); anim(b, 'sad'); fb(!bbChOpen(k) ? `Build ${BB_OPEN_AT} in ${BB_CHS[k - 1].n} to open ${BB_CHS[k].n}!` : 'Finish ' + BBP[i - 1].n + ' first!', 'warn'); return; }
    if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; }
    SFX.whoosh();
    blockBuilder(i);
  };
  $('#bbday').onclick = () => {
    if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; }
    SFX.whoosh();
    blockBuilder('day');
  };
  for (const b of $$('[data-boss]')) b.onclick = () => {
    const k = +b.dataset.boss;
    if (!bbBossOpen(k)) { SFX.wrong(); anim(b, 'sad'); fb(`Build all ${BB_PER} in ${BB_CHS[k].n} to meet Bea!`, 'warn'); return; }
    SFX.pop(2);
    bbBossMenu(k);
  };
  // G-MOVES: the Paint card, once
  if (bbPaintOpen() && !bs.mv) GH.moveNew({ name: 'Paint', icon: 'palette', line: 'Paint: tap a block to make it the block you chose!', done: () => { bs.mv = 1; save(); } });
  const playW = i => {
    if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; }
    bs.cur = i;
    save();
    SFX.whoosh();
    blockBuilder();
  };
  for (const b of $$('[data-w]')) b.onclick = () => playW(+b.dataset.w);
  $('#bbgo').onclick = () => playW(cur);
  { const t = $('.bb-w.cur'), l = t && t.closest('.bb-wl'); if (l) l.scrollLeft = Math.max(0, t.parentNode.offsetLeft - l.offsetLeft - (l.clientWidth - t.offsetWidth) / 2); }
  for (const b of $$('[data-del]')) b.onclick = () => {
    const i = +b.dataset.del;
    const s = UI.sheet(`<div class="bb-sheet"><h2>Delete ${esc(bs.worlds[i].name)}?</h2><p>This world and everything built in it will be gone.</p>` +
      `<div class="acts">${UI.btn('Keep it', { kind: 'primary', size: 'lg', icon: 'check', id: 'bbkeepw', wide: true })}${UI.btn('Delete', { icon: 'trash', id: 'bbdelw', wide: true })}</div></div>`);
    s.el.querySelector('#bbkeepw').onclick = () => s.close();
    s.el.querySelector('#bbdelw').onclick = () => { s.close(); bs.worlds.splice(i, 1); bs.cur = 0; save(); SFX.del(); bbMenu(); };
  };
  // a gallery picture: big, with Close and Delete (Delete asks first)
  for (const b of $$('[data-gal]')) b.onclick = () => {
    const i = +b.dataset.gal, g = gal[i];
    SFX.pop(2);
    const s = UI.sheet(`<div class="bb-sheet bb-gbig"><h2>${esc(g.n || 'My build')}</h2><canvas width="600" height="400" id="bbgbc" role="img" aria-label="${esc('Your build: ' + (g.n || 'My build'))}"></canvas>` +
      `<div class="acts">${UI.btn('Close', { kind: 'primary', size: 'lg', icon: 'check', id: 'bbgx', wide: true })}${UI.btn('Delete this picture', { icon: 'trash', id: 'bbgdel', wide: true })}</div></div>`);
    bbMini(s.el.querySelector('#bbgbc'), bbCells(bbUnpack(g.d)), { pet: BBPETIMG && BBPETIMG.img });
    s.el.querySelector('#bbgx').onclick = () => s.close();
    const del = s.el.querySelector('#bbgdel');
    del.onclick = () => {
      if (!del.dataset.sure) { del.dataset.sure = '1'; del.querySelector('span:last-child').textContent = 'Tap again to delete it'; SFX.pop(1); return; }
      s.close(); gal.splice(i, 1); save(); SFX.del(); bbMenu();
    };
  };
  if ($('#bbnew')) $('#bbnew').onclick = () => {
    const s = UI.sheet(`<div class="bb-sheet"><h2>Pick a world</h2><div class="bb-wl">${BBWT.map(([k, n, d, ch]) => {
      const ok = ch == null || bbChOpen(ch);
      return `<button class="bb-w${ok ? '' : ' lock'}" data-t="${k}"${ok ? '' : ' aria-disabled="true"'}><span class="bb-wpic"><canvas width="220" height="150" data-tc="${k}" aria-hidden="true"></canvas>${ok ? '' : `<span class="bb-lk">${ico('lock', 26)}</span>`}</span>` +
        `<span class="bb-wi"><b>${esc(n)}</b><span>${esc(ok ? d : `Open ${BB_CHS[ch].n} in the blueprints`)}</span></span></button>`;
    }).join('')}</div><div class="acts">${UI.btn('Cancel', { icon: 'close', id: 'bbwx', wide: true })}</div></div>`);
    s.el.querySelector('#bbwx').onclick = () => s.close();
    for (const c of s.el.querySelectorAll('[data-tc]')) bbMini(c, bbCells(bbGen(c.dataset.tc, 7)));
    for (const b of s.el.querySelectorAll('[data-t]')) b.onclick = () => {
      const t = BBWT.find(q => q[0] == b.dataset.t);
      if (t[3] != null && !bbChOpen(t[3])) { SFX.wrong(); anim(b, 'sad'); fb(`Open ${BB_CHS[t[3]].n} in the blueprints first!`, 'warn'); return; }
      bs.worlds.push({ name: `${t[1]} ${bs.worlds.length + 1}`, d: bbEncode(bbGen(t[0], R(1, 9999))), t: t[0] });
      bs.cur = bs.worlds.length - 1;
      save();
      s.close();
      SFX.chime();
      if (ptLeft() > 0) blockBuilder(); else bbMenu();
    };
  };
  // the pictures: each blueprint as it will look, today's build, each world as it is now, the gallery (one a frame, so the menu opens at once)
  const jobs = [];
  if (typeof bbcMenuWire == 'function') bbcMenuWire(jobs); // HERO-BB-PLAY: the challenges' cards first (they are first on the menu)
  for (const c of $$('[data-bpc]')) jobs.push(() => bbMini(c, BBP[+c.dataset.bpc].c().map(([a, b, z, v]) => [a + 2, b + 2, z, v])));
  jobs.push(() => bbMini($('#bbdc'), day.c().map(([a, b, z, v]) => [a + 2, b + 2, z, v])));
  const hero = img => { const c = $('#bbhc'); if (c) bbMini(c, bbCells(bbDecode(cw.d)), { pet: img }); };
  const petImg = bbPetImg(() => { hero(BBPETIMG && BBPETIMG.img); for (const c of $$('[data-wc]')) bbMini(c, bbCells(bbDecode(bs.worlds[+c.dataset.wc].d)), { pet: BBPETIMG && BBPETIMG.img }); });
  hero(petImg);
  for (const c of $$('[data-wc]')) jobs.push(() => bbMini(c, bbCells(bbDecode(bs.worlds[+c.dataset.wc].d)), { pet: petImg }));
  for (const c of $$('[data-gc]')) jobs.push(() => bbMini(c, bbCells(bbUnpack(gal[+c.dataset.gc].d)), { pet: BBPETIMG && BBPETIMG.img }));
  const view0 = $('.bb-menu');
  for (let n = 0; n < 8 && jobs.length; n++) jobs.shift()(); // the first chapter at once
  const step = () => { if (!view0 || !document.body.contains(view0) || !jobs.length) return; jobs.shift()(); requestAnimationFrame(step); };
  requestAnimationFrame(step);
  // each chapter's row starts at its next build to make
  for (let k = 0; k < BB_CHS.length; k++) {
    const nx = BBP.findIndex((b, i) => bbChOf(i) == k && bbOpen(i) && !bbStars(i)), card = nx > k * BB_PER && $(`[data-ch="${nx}"]`);
    if (card && card.parentNode) card.parentNode.scrollLeft = Math.max(0, card.offsetLeft - card.parentNode.offsetLeft - 24);
  }
}
/* ---------- Block Builder in 3D (G-BB2: R-03 B1, B2, B3 and section 4) ----------
   A small hand-written WebGL 1 renderer for the 16 x 16 x 14 block world (no library: three.js alone is ~690 KB). It goes into
   games3.<VER>.js with 60-blocks.js (tools/build.py PARTS).
   - Meshes: the world is cut into 16 chunks of 4 x 4 columns. Each chunk is one buffer of the faces that can be seen (a face
     between two solid blocks is left out), with an opaque part and a see-through part (water, glass, ice). When blocks change,
     only the chunks those cells reach are built again (the cell itself, its neighbours for the corner shade, and the cells its
     shadow falls on): bbGlDirty() says which.
   - Light, baked into the vertices: one sun (from the top left, as the object art draws it), a sky light, ambient occlusion
     (inside corners are darker) and a soft sun shadow (each vertex looks towards the sun through the blocks). Lava, lamps, crystal
     and stars glow. Water moves in the shader. Far away fades into the sky colour (fog).
   - Pictures standing on cells (flowers, mushrooms, shells, pine trees, flags, the child's pet) are camera-facing sprites with a
     soft round shadow under them; the animals are small models (HERO2: 61c-bb-animals.js) that hop with a little squash.
   - The camera (bbCam3) circles the focus: one finger turns it (left and right) and tilts it (up and down), two fingers move and
     pinch. Its projection is the one the shader uses, so E.proj places the 2D overlay (outlines, effects, the magnifier) exactly.
   - Picking is exact: E.hit walks the tapped pixel's ray through the cells (a 3D DDA) and returns the first block face it enters,
     in the same shape the 2D renderer's hit test returns, so every tap rule in bbMake (build on top, blueprints, aims) is unchanged.
   - The 2D renderer in 60-blocks.js stays: it is used when WebGL is missing, when the context is lost or a shader fails, and when
     a grown-up turns the 3D look off (More: "3D look", saved as S.bb.gl = 0).
   Colours come from the --ill-* and --sc-* tokens (bbCol / bbRgb); nothing here is a raw colour.
   HERO-BB: the faces atlas is smooth (96 px faces in 128 px cells with a gutter, mipmaps), the light is tinted (warm sun, cool
   shade; the tints, the water colours and the night come in as uniforms, so day turns to night smoothly), water is drawn by the
   shader (ripples and glints, the same for water blocks and the sea around the world), leaves and plants sway, a block lands with a
   squash, the canvas is antialiased. The sea, the shore and the child's pet (a live picture) are made in 61b-bb-hero.js. */

const BB3 = { fov: .62, tilt: .62, tMin: .3, tMax: 1.2, near: .2, CH: 4, dMin: 3.2 };
BB3.sun = (() => { const v = [-.36, .58, .73], l = Math.hypot(...v); return v.map(q => q / l); })();
const BB3_N = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
// the four corners of each face (unit cube), counter-clockwise seen from outside, and each corner's texture u, v
const BB3_Q = [
  [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], [[0, 1, 0], [1, 1, 0], [1, 0, 0], [0, 0, 0]],
  [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]], [[0, 1, 1], [0, 1, 0], [0, 0, 0], [0, 0, 1]],
  [[1, 1, 1], [1, 1, 0], [0, 1, 0], [0, 1, 1]], [[0, 0, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1]],
];
const BB3_UV = [[[0, 0], [1, 0], [1, 1], [0, 1]], [[0, 0], [1, 0], [1, 1], [0, 1]]].concat(Array(4).fill([[0, 0], [0, 1], [1, 1], [1, 0]]));

/* ---- the camera: installs the 3D projection, unprojection, hit test and moves on a bbMake world (E) ---- */
function bbCam3(E) {
  E.three = true;
  if (!(E.tilt > 0)) E.tilt = BB3.tilt;
  const C = { k: [] };
  const fpx = () => E.H / 2 / Math.tan(BB3.fov / 2);
  // the camera for the view now (cached until the angle, tilt, zoom, focus or size change)
  const cam = E.cam3 = () => {
    const k = [E.ang, E.tilt, E.zoom, E.F[0], E.F[1], E.F[2], E.W, E.H];
    if (k.every((v, n) => v === C.k[n])) return C;
    C.k = k;
    const c = Math.cos(E.ang), s = Math.sin(E.ang), ct = Math.cos(E.tilt), st = Math.sin(E.tilt);
    const hx = (c + s) / Math.SQRT2, hy = (c - s) / Math.SQRT2;
    C.fpx = fpx();
    C.dist = Math.max(BB3.dMin * .9, C.fpx / (E.a() * Math.SQRT2));
    C.eye = [E.F[0] + hx * ct * C.dist, E.F[1] + hy * ct * C.dist, E.F[2] + st * C.dist];
    C.f = [-hx * ct, -hy * ct, -st];
    // right = up x forward (the 2D view's handedness, so a world looks the same in both), up = forward x right
    const rl = Math.hypot(C.f[0], C.f[1]) || 1;
    C.r = [-C.f[1] / rl, C.f[0] / rl, 0];
    C.u = [C.f[1] * C.r[2] - C.f[2] * C.r[1], C.f[2] * C.r[0] - C.f[0] * C.r[2], C.f[0] * C.r[1] - C.f[1] * C.r[0]];
    C.far = C.dist + 40;
    return C;
  };
  E.dist3 = () => cam().dist;
  E.zMax = () => Math.max(1.2, fpx() / (BB3.dMin * Math.SQRT2 * E.a0));
  E.zMin = () => .7;
  // world (x, y, z) -> canvas point [x, y, depth]; behind the camera: far off the canvas
  E.proj = (X, Y, Z) => {
    const q = cam(), dx = X - q.eye[0], dy = Y - q.eye[1], dz = Z - q.eye[2];
    const z = dx * q.f[0] + dy * q.f[1] + dz * q.f[2];
    if (z < BB3.near) return [-1e5, -1e5, z];
    return [E.W / 2 + (dx * q.r[0] + dy * q.r[1] + dz * q.r[2]) * q.fpx / z, E.H / 2 - (dx * q.u[0] + dy * q.u[1] + dz * q.u[2]) * q.fpx / z, z];
  };
  // the ray under a canvas point
  E.ray = (px, py) => {
    const q = cam(), a = (px - E.W / 2) / q.fpx, b = -(py - E.H / 2) / q.fpx;
    const d = [0, 1, 2].map(n => q.f[n] + q.r[n] * a + q.u[n] * b), l = Math.hypot(...d);
    return [q.eye.slice(), d.map(v => v / l)];
  };
  // canvas point -> world (x, y) on the flat plane at height z (towards the horizon: a point far along the ray)
  E.unproj = (px, py, z) => {
    const [o, d] = E.ray(px, py);
    let t = d[2] < -1e-4 ? (z - o[2]) / d[2] : -1;
    if (!(t > 0)) t = 60;
    t = Math.min(t, 200);
    return [o[0] + d[0] * t, o[1] + d[1] * t];
  };
  // one finger: turn (dx) and tilt (dy), canvas px
  E.orbit = (dx, dy) => {
    E.ang -= dx * Math.PI / Math.max(320, E.W) * 1.1;
    E.tilt = Math.max(BB3.tMin, Math.min(BB3.tMax, E.tilt + dy * 1.6 / Math.max(320, E.H)));
  };
  // two fingers: the world follows the fingers on the plane through the focus
  E.pan = (dx, dy) => {
    const a = E.unproj(E.W / 2, E.H / 2, E.F[2]), b = E.unproj(E.W / 2 - dx, E.H / 2 - dy, E.F[2]);
    let mx = b[0] - a[0], my = b[1] - a[1];
    const m = Math.hypot(mx, my);
    if (m > 3) { mx *= 3 / m; my *= 3 / m; }
    E.F[0] += mx; E.F[1] += my;
    E.clamp();
  };
  const clamp0 = E.clamp;
  E.clamp = () => { clamp0(); E.tilt = Math.max(BB3.tMin, Math.min(BB3.tMax, E.tilt)); };
  E.render = () => (E.faces = []);
  // the corners of a cell's face on the canvas (the shape the 2D hit test returns)
  E.facePoly = (i, j, k, f, nx, ny) => {
    const n = f == 'top' ? 0 : f == 'bot' ? 1 : nx == 1 ? 2 : nx == -1 ? 3 : ny == 1 ? 4 : 5;
    return BB3_Q[n].map(([a, b, c]) => E.proj(i + a, j + b, k + c).slice(0, 2));
  };
  /* exact picking: walk the ray through the cells (Amanatides and Woo); the first cell holding a block (or, for blueprints, a
     see-through block of the layer being built) whose face passes the filter f. Faces: 'top', 'bot' or 'side' with nx, ny. */
  E.hit = (px, py, flt) => {
    const [o, d] = E.ray(px, py), hi = [BW, BD, BH];
    let t0 = 0, t1 = 1e9, ax = -1;
    for (let a = 0; a < 3; a++) {
      if (Math.abs(d[a]) < 1e-9) { if (o[a] < 0 || o[a] > hi[a]) return null; continue; }
      let ta = -o[a] / d[a], tb = (hi[a] - o[a]) / d[a];
      if (ta > tb) [ta, tb] = [tb, ta];
      if (ta > t0) { t0 = ta; ax = a; }
      t1 = Math.min(t1, tb);
    }
    if (t0 > t1) return null;
    const c = [0, 1, 2].map(a => Math.max(0, Math.min(hi[a] - 1, Math.floor(o[a] + d[a] * (t0 + 1e-7))))),
      st = d.map(v => (v > 0 ? 1 : -1)), tM = [0, 1, 2].map(a => (Math.abs(d[a]) < 1e-9 ? 1e9 : (c[a] + (st[a] > 0 ? 1 : 0) - o[a]) / d[a])),
      tD = d.map(v => (Math.abs(v) < 1e-9 ? 1e9 : Math.abs(1 / v)));
    const showG = !!E.goal && E.ghosts(), L = showG ? E.layer() : null;
    for (let n = 0; n < 64; n++) {
      const [i, j, k] = c, idx = bbI(i, j, k), v = E.w[idx];
      let q = null;
      const face = () => (ax == 2 ? (st[2] < 0 ? { f: 'top', nx: 0, ny: 0 } : { f: 'bot', nx: 0, ny: 0 }) : ax == 0 ? { f: 'side', nx: -st[0], ny: 0 } : ax == 1 ? { f: 'side', nx: 0, ny: -st[1] } : { f: 'top', nx: 0, ny: 0 });
      if (v && BLOCKS[v]) q = Object.assign({ i, j, k }, face(), BLOCKS[v].deco ? { deco: 1 } : {});
      else if (showG && !v && k === L && E.goal.has(idx)) q = Object.assign({ i, j, k, ghost: 1 }, face());
      if (q && (!flt || flt(q))) { q.poly = E.facePoly(i, j, k, q.f, q.nx, q.ny); return q; }
      ax = tM[0] < tM[1] ? (tM[0] < tM[2] ? 0 : 2) : (tM[1] < tM[2] ? 1 : 2);
      c[ax] += st[ax];
      if (c[ax] < 0 || c[ax] >= hi[ax] || tM[ax] > t1 + 1e-6) return null;
      tM[ax] += tD[ax];
    }
    return null;
  };
  E.clamp();
  return E;
}
// which cells' faces a change at cell (i, j, k) can alter: the cell and its neighbours (faces, corner shade), and the cells whose
// sun shadow passes through it (down and away from the sun, up to BB3_SH cells along the light)
const BB3_SH = 4;
function bbGlReach(i, j, k) {
  const s = BB3.sun, t = BB3_SH + 1, ex = -s[0] * t, ey = -s[1] * t;
  return [Math.floor(Math.min(i - 1, i - 1 + ex)), Math.floor(Math.min(j - 1, j - 1 + ey)), Math.ceil(Math.max(i + 1, i + 1 + ex)), Math.ceil(Math.max(j + 1, j + 1 + ey))];
}
// the chunks (index cy * 4 + cx) to build again after the cells in `cells` (indices) changed
function bbGlDirty(cells) {
  const out = new Set(), N = BW / BB3.CH;
  for (const n of cells) {
    const i = n % BW, j = Math.floor(n / BW) % BD, k = Math.floor(n / (BW * BD)), [a0, b0, a1, b1] = bbGlReach(i, j, k);
    for (let cx = Math.max(0, Math.floor(a0 / BB3.CH)); cx <= Math.min(N - 1, Math.floor(a1 / BB3.CH)); cx++)
      for (let cy = Math.max(0, Math.floor(b0 / BB3.CH)); cy <= Math.min(N - 1, Math.floor(b1 / BB3.CH)); cy++) out.add(cy * N + cx);
  }
  return out;
}

/* ---- meshing (no GL: tested in Node) ----
   bbGlMesh(w, cx, cy, skip): the visible faces of chunk (cx, cy) as {o: opaque, t: see-through}, each {v: [x, y, z, u, v, light,
   alpha, kind, ...], i: [indices]}. skip: a cell index meshed as empty (the block dropping in). kind: 0 block, 1 water top edge
   (moves), 2 glow. Light = sun and sky x corner shade x shadow, in 0.35 .. 1.05. */
const BB3_AO = [.5, .68, .84, 1];
// a face's corner in the atlas: tile n (16 a row), cells of 128 px with the 96 px face in the middle (2048 x 1024)
const bbGlUV = (n, u, v) => [((n % 16) * 128 + 16.5 + u * 95) / 2048, (Math.floor(n / 16) * 128 + 16.5 + v * 95) / 1024];
// sea: the world stands in a sea (61b-bb-hero.js), so water at the world's edge shows no side
function bbGlMesh(w, cx, cy, skip = -1, sea = 0) {
  const CH = BB3.CH, s = BB3.sun, o = { v: [], i: [] }, t = { v: [], i: [] };
  const at = (i, j, k) => (i < 0 || j < 0 || k < 0 || i >= BW || j >= BD || k >= BH ? 0 : w[bbI(i, j, k)]);
  const get = (i, j, k) => { const n = bbI(i, j, k); return n == skip && i >= 0 && j >= 0 && k >= 0 && i < BW && j < BD && k < BH ? 0 : at(i, j, k); };
  const opq = (i, j, k) => bbOpaque(get(i, j, k));
  // a soft sun shadow at a point: anything opaque on the way to the sun (a few cells)
  const shadow = (x, y, z) => {
    for (let n = 1; n <= BB3_SH; n++) {
      const X = Math.floor(x + s[0] * n * .9), Y = Math.floor(y + s[1] * n * .9), Z = Math.floor(z + s[2] * n * .9);
      if (Z >= BH) return 1;
      if (opq(X, Y, Z)) return .72;
    }
    return 1;
  };
  for (let j = cy * CH; j < cy * CH + CH; j++) for (let i = cx * CH; i < cx * CH + CH; i++) for (let k = 0; k < BH; k++) {
    const v = get(i, j, k), B = v && BLOCKS[v];
    if (!B || B.deco) continue;
    const see = !!B.see, open = dv => !bbOpaque(dv) && !(see && dv == v);
    const water = B.k == 'water', glow = !!B.glow, tr = water || B.k == 'glass' || B.k == 'ice', out = tr ? t : o, leaf = B.k == 'leaves';
    const al = water ? .8 : B.k == 'glass' ? .62 : B.k == 'ice' ? .84 : 1;
    for (let f = 0; f < 6; f++) {
      const [nx, ny, nz] = BB3_N[f];
      if (f == 1 && k == 0) continue; // the island's underside is never seen
      if (!open(get(i + nx, j + ny, k + nz))) continue;
      if (sea && water && !k && (i + nx < 0 || j + ny < 0 || i + nx >= BW || j + ny >= BD)) continue;
      const base = out.v.length / 8, ao = [], tile = water ? 1 : 2 * v + (f < 2 ? 0 : 1); // water: the glints tile
      const lit = .58 + .5 * Math.max(0, nx * s[0] + ny * s[1] + nz * s[2]) + (nz > 0 ? .02 : 0);
      BB3_Q[f].forEach(([a, b, c], q) => {
        // the corner's shade: the two cells beside it and the one across, in the layer the face looks into
        const X = i + a, Y = j + b, Z = k + c;
        const t1 = nx ? [0, b ? 1 : -1, 0] : [a ? 1 : -1, 0, 0], t2 = nz ? [0, b ? 1 : -1, 0] : [0, 0, c ? 1 : -1];
        const L = [i + nx, j + ny, k + nz];
        const s1 = opq(L[0] + t1[0], L[1] + t1[1], L[2] + t1[2]) ? 1 : 0, s2 = opq(L[0] + t2[0], L[1] + t2[1], L[2] + t2[2]) ? 1 : 0;
        const cr = opq(L[0] + t1[0] + t2[0], L[1] + t1[1] + t2[1], L[2] + t1[2] + t2[2]) ? 1 : 0;
        const a3 = s1 && s2 ? 0 : 3 - s1 - s2 - cr;
        ao.push(a3);
        const sh = lit > .7 ? shadow(X + nx * .05 + (a ? -.02 : .02), Y + ny * .05 + (b ? -.02 : .02), Z + nz * .05 + (c ? -.02 : .02)) : 1;
        const uv = bbGlUV(tile, BB3_UV[f][q][0], BB3_UV[f][q][1]);
        // kind: 1 a water corner that moves (the top edge), 1.25 the rest of the water, 2 glow, 4 leaves (they sway)
        const kind = glow ? 2 : water ? (c == 1 && get(i, j, k + 1) != v ? 1 : 1.25) : leaf ? 4 : 0;
        // water carries no light: its first number says a corner of its top touches land (the shallows there are paler)
        const shore = water && f == 0 && (opq(X, Y, k) || opq(X - 1, Y, k) || opq(X, Y - 1, k) || opq(X - 1, Y - 1, k)) ? 1 : 0;
        out.v.push(X, Y, Z, uv[0], uv[1], water ? shore : glow ? 1 : lit * BB3_AO[a3] * sh, al, kind);
      });
      // split the quad along the brighter diagonal, so the shade does not show a crease
      if (ao[0] + ao[2] > ao[1] + ao[3]) out.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
      else out.i.push(base + 1, base + 2, base + 3, base + 1, base + 3, base);
    }
  }
  return { o, t };
}
// the blueprint's see-through blocks: the layer being built strong, the ones above faint; a pattern build's are white
function bbGlGhost(E) {
  const m = { v: [], i: [] };
  if (!E.goal || !E.ghosts()) return m;
  const L = E.layer(), pat = E.mode == 'pat';
  for (const [n, g] of E.goal) {
    if (E.w[n] == g) continue;
    const i = n % BW, j = Math.floor(n / BW) % BD, k = Math.floor(n / (BW * BD)), cur = k === L;
    const al = pat ? (cur ? .5 : .12) : cur ? .62 : .1;
    for (let f = 0; f < 6; f++) {
      if (f == 1 && k == 0) continue;
      const base = m.v.length / 8, tile = pat ? 0 : 2 * g + (f < 2 ? 0 : 1);
      const [nx, ny, nz] = BB3_N[f], lit = .62 + .45 * Math.max(0, nx * BB3.sun[0] + ny * BB3.sun[1] + nz * BB3.sun[2]);
      BB3_Q[f].forEach(([a, b, c], q) => { const uv = bbGlUV(tile, BB3_UV[f][q][0], BB3_UV[f][q][1]); m.v.push(i + a, j + b, k + c, uv[0], uv[1], lit, al, 3); });
      m.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
  }
  return m;
}

/* ---- the animals (B2; HERO2: small models, 61c-bb-animals.js) ---- */
const BB_AN = ['pig', 'hen', 'sheep', 'cow', 'rabbit', 'cat', 'dog', 'chick', 'mouse', 'turtle'];
// an animal's hop: height above its cell and the squash (width, height) at hop progress h (0..1; 1 = standing)
function bbHopShape(h, t) {
  if (h >= 1) { const b = Math.sin(t * 3.1) * .025; return [0, 1 - b, 1 + b]; } // standing: a slow breath
  const up = Math.sin(h * Math.PI) * .45, sq = h < .15 ? (.15 - h) / .15 : h > .85 ? (h - .85) / .15 : 0;
  return [up, 1 + sq * .16 - (sq ? 0 : .06), 1 - sq * .18 + (sq ? 0 : .1)];
}

/* ---- the renderer ---- */
/* blocks. l = (light, alpha, kind). The light, the water's colour and its fade are worked out for each corner (the vertex stage),
   so a pixel costs one texture read and a mix: the sea fills the screen, and a cheap tablet (or WebGL on the CPU) must keep up.
   Uniforms: O offset, B and Q the pivot and the scale of a block that lands (squash), T time, K 1 when things may move (0 in calm
   mode), U0 / U1 the tints of shade and sun, Wc / Wd the water near and far from the world, H / F the haze colour, R where the
   haze starts and ends, G the glints' colour. Kinds: 1 water (its texture is the glints tile), 2 glow, 3 blueprint, 4 leaves, 5 the
   sea (fades out away from the world; for water l.x is 1 at a corner that touches land: pale shallows), 6 a sea of clouds, 7 the sea bed (plain water colour). vm = (alpha, haze, glints, water). */
const BB3_VS = 'attribute vec3 p;attribute vec2 t;attribute vec3 l;uniform mat4 M;uniform vec3 O,Y,B,Q,U0,U1,Wc,Wd,H;uniform float T,K;uniform vec2 R;' +
  'varying vec2 vt;varying vec3 vc;varying vec4 vm;' +
  'void main(){vec3 q=(p-B)*Q+B+O;float z=l.z,a=l.y,g=0.,w=0.;if(z>.5&&z<1.1)q.z+=sin(T*1.7+q.x*1.3+q.y*.9)*.04-.12;' +
  'if(z>3.5&&z<4.5)q.xy+=vec2(sin(T*1.3+q.z*1.7+q.y*.8),cos(T*1.1+q.x*.9+q.z*1.3))*.03*K;' +
  'float f=clamp((distance(q,Y)-R.x)/(R.y-R.x),0.,1.);' +
  'if((z>.5&&z<1.5)||z>4.5){float d=length(max(abs(q.xy-8.)-8.,0.)),e=clamp((d-5.)/19.,0.,1.);w=1.;f=0.;e=1.-e*e*(3.-2.*e);' +
  'if(z>6.5)vc=Wc;else if(z>5.5){vc=mix(vec3(1.),H,.25+.25*sin(q.x*.4+T*.12)*sin(q.y*.46-T*.09))*mix(U0,U1,.8);a*=e;}' +
  'else{vc=mix(Wc,Wd,clamp(d*.085,0.,1.))*(1.+.04*(sin(q.x*.9+T*1.1)+sin(q.y*1.1-T*.9)+sin((q.x+q.y)*.6+T*.6)));' +
  'vc=mix(vc,vec3(1.),l.x*(.34+.08*sin(T*1.9+q.x*2.3+q.y*1.7)));g=K*smoothstep(.3,1.,sin(T*1.1+q.x*.7+q.y*1.3));if(z>4.5)a*=e;}}' +
  'else if(z>1.5&&z<2.5)vc=vec3(1.03+.07*sin(T*3.+q.x+q.y));else vc=l.x*mix(U0,U1,smoothstep(.5,1.,l.x));' +
  'vt=t;vm=vec4(a,f,g,w);gl_Position=M*vec4(q,1.);}';
const BB3_FS = 'precision mediump float;uniform sampler2D S;uniform float C,A;uniform vec3 F,G;varying vec2 vt;varying vec3 vc;varying vec4 vm;' +
  'void main(){vec4 c=texture2D(S,vt);float a=vm.x*A;vec3 k;if(vm.w>.5)k=vc+G*(c.a*vm.z);else{a*=c.a;if(a<C)discard;k=c.rgb*vc;}' +
  'k=mix(k,F,vm.y*.5);gl_FragColor=vec4(k*a,a);}';
// sprites: b the foot (world), o the corner offset (x along the camera's right, y up; or on the ground when m.x = 1; m.x = 2:
// a plant, its top sways), m.y alpha; N the night tint
const BB3_SVS = 'attribute vec3 b;attribute vec2 o;attribute vec2 t;attribute vec2 m;uniform mat4 M;uniform vec3 R,U;uniform float T;' +
  'varying vec2 vt;varying float va;void main(){vec3 q=m.x>.5&&m.x<1.5?b+vec3(o,.03):b+R*(o.x+(m.x>1.5?sin(T*1.6+b.x*1.7+b.y*1.3)*.07*o.y:0.))+U*o.y;' +
  'vt=t;va=m.y;gl_Position=M*vec4(q,1.);}';
const BB3_SFS = 'precision mediump float;uniform sampler2D S;uniform vec3 N;uniform float C;varying vec2 vt;varying float va;' +
  'void main(){vec4 c=texture2D(S,vt);float a=c.a*va;if(a<C)discard;gl_FragColor=vec4(c.rgb*N*a,a);}';
// the sprite sheet (1024 x 512): row 0 cells of 64 px: flower, mush, shell, pine, flag, a soft round shadow; the child's pet at
// x 0, y 384 (128 px)
const BB3_SPK = ['flower', 'mush', 'shell', 'pine', 'flag'];
// WebGL drawn by the CPU (SwiftShader, llvmpipe: no graphics chip, or one the browser does not trust), asked once: the 3D look
// then draws fewer pixels and without antialiasing (BB3.soft; BB3.hq = 1 keeps the full look, for pictures of the game)
function bbGlSoft() {
  if (BB3.soft != null) return BB3.soft;
  let n = '';
  try { const g = bbCanvas(2).getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'); n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || ''); const e = g.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); } catch (e) {}
  return (BB3.soft = !BB3.hq && /swiftshader|llvmpipe|softpipe|software/i.test(n));
}
function bbGL(cv) {
  bbGlSoft();
  let gl = null;
  try { gl = cv.getContext('webgl', { alpha: true, antialias: !BB3.soft, premultipliedAlpha: true, depth: true, powerPreference: 'low-power' }); } catch (e) { gl = null; }
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader: ' + gl.getShaderInfoLog(s)); return s; };
  const prog = (vs, fs, at) => {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    at.forEach((a, n) => gl.bindAttribLocation(p, n, a));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p));
    const u = {}, nu = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let n = 0; n < nu; n++) { const a = gl.getActiveUniform(p, n); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  };
  const R = { gl, ch: [], N: BW / BB3.CH, prev: null, drop: -1, ghost: null, gkey: '', deco: [], frames: 0, built: 0, lost: false };
  try {
    R.P = prog(BB3_VS, BB3_FS, ['p', 't', 'l']);
    R.Q = prog(BB3_SVS, BB3_SFS, ['b', 'o', 't', 'm']);
  } catch (e) { try { logErr('Block Builder 3D: ' + e.message); } catch (er) {} return null; }
  // the block faces atlas (2048 x 1024; half that on a small screen): tile 2v the top of block v, 2v + 1 its side, each a 96 px
  // face in a 128 px cell over a stretched copy of itself (the gutter: far-away faces never pick up their neighbours' colours);
  // tile 0 plain white (a pattern build's blocks)
  const ak = (typeof devicePixelRatio == 'number' && devicePixelRatio > 1.2) && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 2048 ? 1 : .5;
  const atlas = bbCanvas(2048 * ak, 1024 * ak), ax = atlas.getContext('2d');
  ax.scale(ak, ak);
  ax.fillStyle = bbCol('white'); ax.fillRect(0, 0, 128, 128);
  // tile 1: the glints on water (small bright dashes on nothing; the shader lets them come and go)
  for (const [X, Y, w, h] of [[30, 26, 7, 1.8], [92, 50, 5, 1.6], [50, 88, 8, 1.9], [100, 104, 2, 2]]) {
    ax.globalAlpha = .9; ax.beginPath(); ax.ellipse(128 + X, Y, w, h, -.12, 0, 7); ax.fill();
  }
  ax.globalAlpha = 1;
  for (let v = 1; v < BLOCKS.length; v++) {
    if (BLOCKS[v].deco) continue;
    try {
      const T = bbTex(BLOCKS[v].k);
      for (const [n, img] of [[2 * v, T.top], [2 * v + 1, T.side]]) {
        const X = (n % 16) * 128, Y = Math.floor(n / 16) * 128;
        ax.drawImage(img, X, Y, 128, 128); ax.clearRect(X + 16, Y + 16, 96, 96); ax.drawImage(img, X + 16, Y + 16, 96, 96);
      }
    } catch (e) {}
  }
  const tex = (src, mip) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    mip = mip && !BB3.soft; // WebGL on the CPU: mipmaps cost it a third of its frames
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_NEAREST : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  R.tA = tex(atlas, true);
  R.tex = tex;
  // the sprite sheet: drawn now, the pet added when its picture is ready
  const sp = R.sheet = bbCanvas(1024, 512), sx = sp.getContext('2d');
  BB3_SPK.forEach((k, n) => { try { sx.drawImage(bbSprite(k), n * 64, 0); } catch (e) {} });
  const g = sx.createRadialGradient(5 * 64 + 32, 32, 0, 5 * 64 + 32, 32, 31);
  g.addColorStop(0, bbA('ink', .5)); g.addColorStop(.55, bbA('ink', .3)); g.addColorStop(1, bbA('ink', 0));
  sx.fillStyle = g; sx.fillRect(5 * 64, 0, 64, 64);
  // a soft white dot: the glow round a lamp, lava, crystal or star block (added to the scene, tinted with the block's colour)
  const g2 = sx.createRadialGradient(6 * 64 + 32, 32, 0, 6 * 64 + 32, 32, 31);
  g2.addColorStop(0, bbA('white', .55)); g2.addColorStop(.4, bbA('white', .2)); g2.addColorStop(1, bbA('white', 0));
  sx.fillStyle = g2; sx.fillRect(6 * 64, 0, 64, 64);
  R.tS = tex(sp, false);
  R.sheetDirty = false;
  R.anOk = {};
  R.petOk = null;
  R.setPet = img => {
    if (!img || R.petOk === img) return;
    sx.clearRect(0, 384, 128, 128);
    try { sx.drawImage(img, 0, 384, 128, 128); } catch (e) { return; }
    R.petOk = img; R.sheetDirty = true;
  };
  const buf = () => ({ vb: gl.createBuffer(), ib: gl.createBuffer(), no: 0, nt: 0 });
  for (let n = 0; n < R.N * R.N; n++) R.ch.push(buf());
  R.gb = buf(); R.db = buf(); R.xb = buf(); R.sb = gl.createBuffer();
  const upload = (b, m) => {
    const v = new Float32Array(m.o.v.concat(m.t.v)), off = m.o.v.length / 8, idx = new Uint16Array(m.o.i.concat(m.t.i.map(q => q + off)));
    gl.bindBuffer(gl.ARRAY_BUFFER, b.vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    b.no = m.o.i.length; b.nt = m.t.i.length;
  };
  R.build = (w, n, skip) => { const m = bbGlMesh(w, n % R.N, Math.floor(n / R.N), skip, R.sea); upload(R.ch[n], m); R.built++; };
  // HERO-BB: what stands round the world (the sea, the shore, far rocks: 61b-bb-hero.js), made once: {o, t} like a chunk
  R.setExtra = (m, sea) => { upload(R.xb, m); R.sea = sea ? 1 : 0; };
  R.live = new Map(); // live pictures (the child's pet): canvas -> its texture
  /* what changed since the last frame. HERO-BB (a tap must show at once, R-03 B1): the chunks that hold a changed cell or touch
     it are built again now; the chunks only its shade and shadow reach wait in R.todo, one a frame. A block that is dropping in is
     not in the world's mesh yet (it is drawn by itself, R.db) and joins it when it has landed. */
  R.todo = new Set();
  R.sync = E => {
    const w = E.w, d = E.drop ? E.drop.i : -1, changed = [], N = R.N, CH = BB3.CH;
    let first = false, any = d != R.drop;
    if (!R.prev) { R.prev = new Uint8Array(w.length); R.prev.set(w); first = any = true; }
    else for (let n = 0; n < w.length; n++) if (w[n] != R.prev[n]) { any = true; if (n != d) { changed.push(n); R.prev[n] = w[n]; } }
    if (d != R.drop) {
      R.drop = d;
      if (d >= 0) { const one = new Uint8Array(w.length); one[d] = w[d]; upload(R.db, bbGlMesh(one, Math.floor(d % BW / CH), Math.floor(Math.floor(d / BW) % BD / CH))); }
    }
    const now = new Set();
    if (first) for (let n = 0; n < N * N; n++) now.add(n);
    else if (changed.length) {
      for (const n of bbGlDirty(changed)) R.todo.add(n);
      for (const n of changed) {
        const i = n % BW, j = Math.floor(n / BW) % BD;
        for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x >= 0 && y >= 0 && x < BW && y < BD) now.add(Math.floor(y / CH) * N + Math.floor(x / CH)); }
      }
    }
    if (!now.size && R.todo.size) now.add(R.todo.values().next().value);
    for (const n of now) { R.todo.delete(n); R.build(w, n, -1); }
    if (any) {
      R.deco = []; R.glow = [];
      for (let n = 0; n < w.length; n++) { const B = w[n] && BLOCKS[w[n]]; if (B && B.deco) R.deco.push(n); else if (B && B.glow && n != d && R.glow.length < 24) R.glow.push(n); }
    }
    R.lastDirty = now.size;
    return now.size;
  };
  // the see-through blueprint blocks, built again when the world or the layer changes
  R.syncGhost = E => {
    const key = E.goal ? E.layer() + ':' + E.prog() + ':' + E.mode : '';
    if (key === R.gkey) return;
    R.gkey = key;
    upload(R.gb, { o: bbGlGhost(E), t: { v: [], i: [] } });
  };
  R.resize = (W, H) => { cv.width = W; cv.height = H; };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); R.lost = true; });
  const mat = (E, q) => { // projection x view, column-major
    const f = 1 / Math.tan(BB3.fov / 2), asp = E.W / E.H, n = BB3.near, fa = q.far, a = (fa + n) / (n - fa), b = 2 * fa * n / (n - fa);
    const r = q.r, u = q.u, F = q.f, e = q.eye;
    const V = [r[0], u[0], -F[0], 0, r[1], u[1], -F[1], 0, r[2], u[2], -F[2], 0,
      -(r[0] * e[0] + r[1] * e[1] + r[2] * e[2]), -(u[0] * e[0] + u[1] * e[1] + u[2] * e[2]), F[0] * e[0] + F[1] * e[1] + F[2] * e[2], 1];
    const P = [f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, a, -1, 0, 0, b, 0], M = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let rr = 0; rr < 4; rr++) { let s = 0; for (let k = 0; k < 4; k++) s += P[k * 4 + rr] * V[c * 4 + k]; M[c * 4 + rr] = s; }
    return M;
  };
  const attribs = (list, stride) => { list.forEach(([n, size, off]) => { gl.enableVertexAttribArray(n); gl.vertexAttribPointer(n, size, gl.FLOAT, false, stride, off); }); };
  /* one frame: o = {t: seconds, k: 1 when things may move, n: night 0..1, fog, tint: [shade, sun], water: [near, far] (each
     [r, g, b] 0..1; tint also holds the sprites' tint and the glow's colour), animals: [{k, x, y, z, hop, dir, t, tilt}], pet: image or null, rigs: [{c: canvas, x, y, z, w, h, flip,
     fresh}] live pictures drawn as sprites} */
  R.draw = (E, o) => {
    if (R.lost || gl.isContextLost()) { R.lost = true; return false; }
    R.sync(E); R.syncGhost(E);
    if (o.pet) R.setPet(o.pet);
    if (R.sheetDirty) { gl.bindTexture(gl.TEXTURE_2D, R.tS); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sp); } catch (e) {} R.sheetDirty = false; }
    const q = E.cam3(), M = mat(E, q);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    // the blocks
    const P = R.P;
    gl.useProgram(P.p);
    gl.uniformMatrix4fv(P.u.M, false, M);
    gl.uniform3fv(P.u.Y, q.eye); gl.uniform1f(P.u.T, o.t % 3600); gl.uniform1f(P.u.K, o.k);
    gl.uniform3fv(P.u.F, o.fog); gl.uniform3fv(P.u.H, o.fog); gl.uniform2f(P.u.R, q.dist + 6, q.dist + 30);
    gl.uniform3fv(P.u.U0, o.tint[0]); gl.uniform3fv(P.u.U1, o.tint[1]); gl.uniform3fv(P.u.Wc, o.water[0]); gl.uniform3fv(P.u.Wd, o.water[1]);
    gl.uniform3fv(P.u.G, o.tint[1].map(v => v * .42));
    gl.uniform1i(P.u.S, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.tA);
    gl.disableVertexAttribArray(3);
    const Z3 = [0, 0, 0], I3 = [1, 1, 1];
    const drawBuf = (b, from, count, off, sq) => {
      if (!count) return;
      gl.uniform3fv(P.u.O, off || Z3); gl.uniform3fv(P.u.B, sq && sq.q ? sq.b : Z3); gl.uniform3fv(P.u.Q, sq && sq.q ? sq.q : I3);
      gl.bindBuffer(gl.ARRAY_BUFFER, b.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib);
      attribs([[0, 3, 0], [1, 2, 12], [2, 3, 20]], 32);
      gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, from * 2);
    };
    gl.disable(gl.BLEND); gl.depthMask(true);
    gl.uniform1f(P.u.C, .5); gl.uniform1f(P.u.A, 1);
    for (const b of R.ch) drawBuf(b, 0, b.no);
    drawBuf(R.xb, 0, R.xb.no);
    if (R.drop >= 0 && E.drop) drawBuf(R.db, 0, R.db.no, [0, 0, E.drop.dz || 0], E.drop);
    // HERO2: the animals are small models: one mesh a frame (BBA.mesh), its colours from a palette picture
    const am = o.animals && o.animals.length ? BBA.mesh(o.animals, o.t, R.anOk) : null;
    if (am) {
      const b = R.ab || (R.ab = buf());
      gl.bindBuffer(gl.ARRAY_BUFFER, b.vb); gl.bufferData(gl.ARRAY_BUFFER, am.v, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, am.i, gl.DYNAMIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, R.tP || (R.tP = tex(BBA.pal(), false))); drawBuf(b, 0, am.n); gl.bindTexture(gl.TEXTURE_2D, R.tA);
    }
    // sprites and the soft round shadows under them
    // flat: 1 on the ground, 2 a plant that sways; tilt: the picture leans (an animal's waddle)
    const sv = [], put = (bx, by, bz, w, h, u, v, us, vs, flat, a, flip, tilt) => {
      const c = [[-w / 2, 0, 0, 1], [w / 2, 0, 1, 1], [w / 2, h, 1, 0], [-w / 2, h, 0, 0]];
      for (const [ox, oy, tu, tv] of [c[0], c[1], c[2], c[0], c[2], c[3]]) {
        const uu = flip ? 1 - tu : tu;
        sv.push(bx, by, bz, ox + (tilt ? oy * tilt : 0), flat == 1 ? oy - h / 2 : oy, (u + uu * us) / 1024, (v + tv * vs) / 512, flat || 0, a);
      }
    };
    const shadows = [];
    for (const n of R.deco) {
      const v = E.w[n], k = BLOCKS[v].k, i = n % BW, j = Math.floor(n / BW) % BD, z = Math.floor(n / (BW * BD));
      const dz = E.drop && E.drop.i == n ? E.drop.dz || 0 : 0;
      if (k == 'pet') { if (R.petOk) { put(i + .5, j + .5, z + dz - .08, 1.55, 1.55, 0, 384, 128, 128, 0, 1); shadows.push([i + .5, j + .5, z, .5]); } continue; }
      const c = BB3_SPK.indexOf(k);
      if (c < 0) continue;
      put(i + .5, j + .5, z + dz - .04, 1.02, 1.02, c * 64, 0, 64, 64, o.k ? 2 : 0, 1);
      shadows.push([i + .5, j + .5, z, .34]);
    }
    for (const an of o.animals || []) {
      const up = bbHopShape(an.hop, 0)[0];
      shadows.push([an.x + .5, an.y + .5, an.gz != null ? an.gz : Math.floor(an.z + .01), .36 * (1 - up * .6)]);
    }
    const rigs = (o.rigs || []).filter(g => g.c);
    for (const g of rigs) shadows.push([g.x + .5, g.y + .5, g.gz, .4 * (1 - Math.min(.6, (g.z - g.gz) * .5))]);
    const nSpr = sv.length / 9;
    for (const [x, y, z, r] of shadows) put(x, y, z, r * 2, r * 2, 5 * 64, 0, 64, 64, 1, .9);
    const nSh = sv.length / 9;
    // the glow round the blocks that shine: small by day, wide at night
    const gr = .9 + 1.5 * o.n;
    for (const n of R.glow || []) put(n % BW + .5 - q.f[0] * 1.4, Math.floor(n / BW) % BD + .5 - q.f[1] * 1.4, Math.floor(n / (BW * BD)) + .5 - gr - q.f[2] * 1.4, gr * 2, gr * 2, 6 * 64, 0, 64, 64, 0, .35 + .65 * o.n);
    const nAll = sv.length / 9;
    for (const g of rigs) put(g.x + .5, g.y + .5, g.z, g.w, g.h, 0, 0, 1024, 512, 0, 1, g.flip);
    if (sv.length) {
      const Q = R.Q;
      gl.useProgram(Q.p);
      gl.uniformMatrix4fv(Q.u.M, false, M);
      const hl = Math.hypot(q.r[0], q.r[1]) || 1;
      gl.uniform3f(Q.u.R, q.r[0] / hl, q.r[1] / hl, 0); gl.uniform3fv(Q.u.U, q.u);
      gl.uniform3fv(Q.u.N, o.tint[2]); gl.uniform1f(Q.u.T, o.k ? o.t : 0);
      gl.uniform1i(Q.u.S, 0); gl.bindTexture(gl.TEXTURE_2D, R.tS);
      gl.bindBuffer(gl.ARRAY_BUFFER, R.sb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sv), gl.DYNAMIC_DRAW);
      attribs([[0, 3, 0], [1, 2, 12], [2, 2, 20], [3, 2, 28]], 36);
      // the pictures blend at their edges (smooth, not cut out) and still hide what is behind them
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniform1f(Q.u.C, .12);
      gl.drawArrays(gl.TRIANGLES, 0, nSpr);
      gl.depthMask(false);
      gl.uniform1f(Q.u.C, .01);
      gl.drawArrays(gl.TRIANGLES, nSpr, nSh - nSpr);
      if (nAll > nSh) { gl.blendFunc(gl.ONE, gl.ONE); gl.uniform3fv(Q.u.N, o.tint[3]); gl.drawArrays(gl.TRIANGLES, nSh, nAll - nSh); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform3fv(Q.u.N, o.tint[2]); }
      // the live pictures: each its own small texture, sent again only when its picture changed
      gl.depthMask(true); gl.uniform1f(Q.u.C, .12);
      rigs.forEach((g, n) => {
        let t = R.live.get(g.c);
        if (!t) { R.live.set(g.c, t = tex(g.c, false)); g.fresh = 0; }
        gl.bindTexture(gl.TEXTURE_2D, t);
        if (g.fresh) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, g.c); } catch (e) {} g.fresh = 0; }
        gl.drawArrays(gl.TRIANGLES, nAll + n * 6, 6);
      });
      gl.disableVertexAttribArray(3);
      gl.useProgram(P.p);
      gl.bindTexture(gl.TEXTURE_2D, R.tA);
    }
    // the see-through blocks (far chunks first), then the blueprint's
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.uniform1f(P.u.C, .01);
    drawBuf(R.xb, R.xb.no, R.xb.nt);
    const far = R.ch.map((b, n) => { const cx = (n % R.N + .5) * BB3.CH, cy = (Math.floor(n / R.N) + .5) * BB3.CH; return [Math.hypot(cx - q.eye[0], cy - q.eye[1]), b]; }).sort((a, b) => b[0] - a[0]);
    for (const [, b] of far) drawBuf(b, b.no, b.nt);
    if (R.drop >= 0 && E.drop) drawBuf(R.db, R.db.no, R.db.nt, [0, 0, E.drop.dz || 0], E.drop);
    if (R.gb.no) drawBuf(R.gb, 0, R.gb.no);
    gl.depthMask(true); gl.disable(gl.BLEND);
    R.frames++;
    return true;
  };
  return R;
}
/* ---------- Block Builder: the living world (HERO-BB) ----------
   What makes the block world feel alive, kept apart from the renderer (61-bb-gl.js, which has a size limit) and from the game's
   rules (60-blocks.js). It goes into games3.<VER>.js with them (tools/build.py PARTS). Everything here is drawn by code: no
   picture files, no copied art. Colours come from the --ill-* and --sc-* tokens (bbCol / bbRgb); the only numbers that look like
   colours are light tints (how much of red, green and blue a light keeps), not colours of things.
     BBH.sky(E)            the sky behind the scene, as markup: a gradient, a soft sun with a glow, drifting clouds, and the night
                           (stars, a moon) as a layer that fades in. The browser draws and moves it (CSS transforms and opacity
                           only). BBH.skySet(wrap, n) fades day (0) to night (1); BBH.skyTick(wrap, t) drifts the clouds
                           and breathes the glow (the game's loop calls it every third frame, never in calm mode).
     BBH.look(E, n)        the light for the time of day: the tints of shade and sun, the water colours, the haze
     BBH.around(w, type)   what stands round the 16 x 16 world, so it no longer ends in a hard edge: a shore that steps down into
                           the sea, the sea out to where it melts into the sky, a few far rocks (a sea of clouds for sky worlds)
     BBH.fx(E, FX)         puffs of dust and chips in the block's colour when a block lands or breaks (none in calm mode)
     BBH.thock(top, n)     the sound of a block landing: a soft knock and a note that climbs with each block built in a row
     BBH.pal(E, o)         the child's own pet (PETRIG, 59c-petrig.js) living in the world: it walks about, watches where the
                           child builds, cheers, hops out of the way, and jumps with hearts when it is tapped. With the My Pet
                           block placed it stays on that block. In calm mode it stands and breathes. */
const BBH = (() => {
  const rgb = t => bbRgb(t).map(v => v / 255);
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const calm = () => (typeof bbCalm == 'function' ? bbCalm() : false);

  /* ---- the sky ---- */
  const TOPS = { sky: 'sky', sun: 'sky', lilac: 'lilac', peach: 'peach' };
  function sky(E) {
    const k = TOPS[E.sky[0]] || 'sky';
    const cl = [1, 2, 3, 4, 5].map(n => `<i class="bb-cl bb-c${n}"><b></b></i>`).join('');
    return `<div class="bb-sky bb-s-${k}" aria-hidden="true" style="background:linear-gradient(var(--sc-${E.sky[0]}),var(--sc-${E.sky[1]}))">` +
      `<i class="bb-sk1"></i><i class="bb-sun"><b></b></i><i class="bb-ng"><i class="bb-st"></i><i class="bb-st bb-st2"></i><i class="bb-moon"></i></i>` +
      `<i class="bb-dk"></i>${cl}</div>`;
  }
  function skySet(wrap, n) {
    const s = wrap && wrap.querySelector('.bb-sky');
    if (!s) return;
    const q = c => s.querySelector(c);
    q('.bb-ng').style.opacity = n.toFixed(3);
    q('.bb-dk').style.opacity = (Math.sin(Math.PI * n) * .9).toFixed(3);
    q('.bb-sun').style.opacity = (1 - n).toFixed(3);
    s.classList.toggle('bb-night', n > .5);
  }

  // the clouds drift, the sun's glow and half the stars breathe: called from the game's frame loop (t seconds), never in calm mode
  const DRIFT = [[110, .53], [150, .26], [130, .19], [170, .9], [120, .68]]; // a cloud: seconds to cross, where it starts (0..1)
  function skyTick(wrap, t) {
    let k = wrap._sky;
    if (!k) { const s = wrap.querySelector('.bb-sky'); if (!s) return; k = wrap._sky = { cl: [...s.querySelectorAll('.bb-cl')], glow: s.querySelector('.bb-sun b'), st: s.querySelector('.bb-st2') }; }
    k.cl.forEach((e, n) => { const d = DRIFT[n % DRIFT.length]; e.style.transform = 'translateX(' + (((t / d[0] + d[1]) % 1) * 620).toFixed(1) + '%)'; });
    if (k.glow) { const g = .5 + .5 * Math.sin(t * .9); k.glow.style.transform = 'scale(' + (1 + .14 * g).toFixed(3) + ')'; k.glow.style.opacity = (.45 - .15 * g).toFixed(3); }
    if (k.st) k.st.style.opacity = (.55 + .3 * Math.sin(t * 2)).toFixed(3);
  }

  /* ---- the light of the time of day (n: 0 day .. 1 night; in between the sun goes down warm) ---- */
  const DAY = [[.8, .87, 1.06], [1.05, 1.02, .97]], NIGHT = [[.36, .4, .76], [.54, .56, .88]];
  function look(E, n) {
    const d = Math.sin(Math.PI * n), sh = mix(DAY[0], NIGHT[0], n), su = mix(DAY[1], NIGHT[1], n);
    su[0] += .2 * d; su[2] -= .1 * d; sh[0] += .06 * d;
    const icy = E.sky[0] == 'lilac', dim = mix([1, 1, 1], [.42, .46, .82], n);
    const near = mix(rgb('aqua'), rgb(icy ? 'aqua-1' : 'blue-1'), icy ? .55 : .3).map((v, i) => v * dim[i]);
    const far = mix(rgb('blue'), rgb(icy ? 'blue-1' : 'blue-2'), icy ? .5 : .12).map((v, i) => v * dim[i]);
    return { tint: [sh, su, mix([1, 1, 1], [.56, .56, .84], n), mix(rgb('yellow'), rgb('orange-1'), .5)], water: [near, far], fog: mix(rgb('sc:' + E.sky[1]), rgb('sc:night-1'), n) };
  }

  /* ---- round the world: a shore, the sea, far rocks (one mesh, made once; the format of a chunk: 8 numbers a corner) ---- */
  const NAT = { 1: 1, 2: 1, 3: 1, 9: 1, 11: 1 }; // grass, dirt, stone, sand, snow: the ground a shore grows from
  function around(w, type) {
    const o = { v: [], i: [] }, t = { v: [], i: [] }, s = BB3.sun;
    const quad = (m, P, tile, lit, al, kind) => {
      const b = m.v.length / 8;
      P.forEach(([X, Y, Z], q) => { const uv = bbGlUV(tile, [0, 1, 1, 0][q], [0, 0, 1, 1][q]); m.v.push(X, Y, Z, uv[0], uv[1], lit, al, kind); });
      m.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    const flat = (m, x0, y0, x1, y1, z, al, kind, tile) => quad(m, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], tile || 0, 1, al, kind);
    // the sea is a grid of cells (the shader works its colour, ripples and fade out for each corner), out to where it has faded
    const L = 28, grid = (z, kind, st, tile, hole) => { for (let y = -L; y < BD + L; y += st) for (let x = -L; x < BW + L; x += st) if (!hole || x < 0 || y < 0 || x >= BW || y >= BD) flat(t, x, y, x + st, y + st, z, 1, kind, tile); };
    if (type == 'sky') { // a sea of clouds far under the islands
      grid(-2.4, 6, 4, 0, 0);
      return { m: { o, t }, sea: 0 };
    }
    // the sea bed under the world (seen through its water), then the sea round it (a hole where the world is)
    flat(o, -4, -4, BW + 4, BD + 4, .02, 1, 7);
    // the ground of an edge column: how many natural blocks from the bottom, and what its top is made of
    const nat = (i, j) => { let k = 0; while (k < BH && NAT[w[bbI(i, j, k)]]) k++; return [k, k ? w[bbI(i, j, k - 1)] : 0]; };
    const r = rng(BW * 7 + (type ? type.length : 0)), p0 = r() * 6, cols = new Map(), key = (x, y) => (y + 8) * 64 + x + 8;
    for (let y = -4; y < BD + 4; y++) for (let x = -4; x < BW + 4; x++) {
      if (x >= 0 && y >= 0 && x < BW && y < BD) continue;
      const ex = Math.max(0, Math.min(BW - 1, x)), ey = Math.max(0, Math.min(BD - 1, y)), d = Math.hypot(x - ex, y - ey), [h0, v0] = nat(ex, ey);
      // a slow wave along the edge, so the shore comes and goes in long stretches (not a block here and there)
      const n1 = .5 + .5 * Math.sin(x * .55 + y * .8 + p0), n2 = .5 + .5 * Math.sin(x * .9 - y * .6 + p0 * 2);
      const h = Math.min(BH - 2, Math.floor(h0 + .9 - (d - 1) * (1.05 + n2 * .5) - n1 * 1.15));
      if (h >= 1) cols.set(key(x, y), [h, h == 1 && type != 'snow' && type != 'mountain' ? 9 : v0]);
    }
    // a few rocks far out in the sea, each with a green top
    for (let n = 0; n < 5; n++) {
      const a = n * 1.31 + r() * .6, q = 15 + r() * 7, x = Math.round(8 + Math.cos(a) * q), y = Math.round(8 + Math.sin(a) * q), h = 2 + Math.floor(r() * 2);
      for (const [dx, dy, dh] of [[0, 0, h], [1, 0, h - 1], [0, 1, Math.max(1, h - 1)], [-1, 0, h - 2]]) if (dh >= 1) cols.set(key(x + dx, y + dy), [dh, dh > 1 ? (type == 'snow' ? 11 : type == 'desert' || type == 'beach' ? 9 : 1) : 3]);
    }
    const hAt = (x, y) => {
      if (x >= 0 && y >= 0 && x < BW && y < BD) { let k = BH; while (k > 0 && !bbOpaque(w[bbI(x, y, k - 1)])) k--; return k; }
      const c = cols.get(key(x, y));
      return c ? c[0] : 0;
    };
    for (const [kk, [h, v]] of cols) {
      const x = kk % 64 - 8, y = Math.floor(kk / 64) - 8;
      quad(o, [[x, y, h], [x + 1, y, h], [x + 1, y + 1, h], [x, y + 1, h]], 2 * v, .6 + .5 * s[2], 1, 0);
      for (const [nx, ny] of BB_D4) {
        const hn = hAt(x + nx, y + ny), lit = .58 + .5 * Math.max(0, nx * s[0] + ny * s[1]);
        for (let z = Math.max(0, hn); z < h; z++) {
          const vv = z == h - 1 ? v : v == 9 || v == 3 ? v : z < h - 3 ? 3 : 2;
          const [a, b] = nx == 1 ? [[x + 1, y], [x + 1, y + 1]] : nx == -1 ? [[x, y + 1], [x, y]] : ny == 1 ? [[x + 1, y + 1], [x, y + 1]] : [[x, y], [x + 1, y]];
          quad(o, [[a[0], a[1], z + 1], [b[0], b[1], z + 1], [b[0], b[1], z], [a[0], a[1], z]], 2 * vv + 1, lit, 1, 0);
        }
      }
    }
    // the sea: cells of 1 near the world (a corner that touches the shore or the world's land is pale: shallows), of 4 far out
    const land = (x, y) => hAt(x, y) >= 1, pale = (x, y) => (land(x, y) || land(x - 1, y) || land(x, y - 1) || land(x - 1, y - 1) ? 1 : 0);
    const cell = (x, y, st, near) => {
      const b = t.v.length / 8;
      [[x, y], [x + st, y], [x + st, y + st], [x, y + st]].forEach(([X, Y], q) => { const uv = bbGlUV(1, [0, 1, 1, 0][q], [0, 0, 1, 1][q]); t.v.push(X, Y, .88, uv[0], uv[1], near ? pale(X, Y) : 0, 1, 5); });
      t.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    };
    for (let y = -L; y < BD + L; y += 4) for (let x = -L; x < BW + L; x += 4) {
      if (x >= -4 && y >= -4 && x < BW + 4 && y < BD + 4) { for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) if (x + a < 0 || y + b < 0 || x + a >= BW || y + b >= BD) cell(x + a, y + b, 1, 1); }
      else cell(x, y, 4, 0);
    }
    return { m: { o, t }, sea: 1 };
  }

  /* ---- dust and chips (drawn on the 2D canvas over the scene; canvas px) ---- */
  function fx(E, FX) {
    const add = p => { if (FX.parts.length < 90) FX.parts.push(p); };
    const cols = v => { const B = BLOCKS[v]; if (!B || B.deco) return [bbCol('green'), bbCol('green-2')]; const f = bbFlat3(v); return [f[0], f[1], f[2]]; };
    return {
      // a block landed on cell (i, j, k): a ring of dust along the ground and a few chips
      land(i, j, k, v, few) {
        if (calm()) return;
        const A = E.a(), c = E.proj(i + .5, j + .5, k), cs = cols(v);
        for (let n = 0; n < (few ? 3 : 7); n++) {
          const a = n / (few ? 3 : 7) * 6.283 + Math.random() * .6, p = E.proj(i + .5 + Math.cos(a) * .55, j + .5 + Math.sin(a) * .55, k);
          add({ x: p[0], y: p[1], vx: (p[0] - c[0]) * .2, vy: (p[1] - c[1]) * .2 - A * .012, l: .34 + Math.random() * .16, l0: .5, dust: 1, s: A * (.2 + Math.random() * .12) });
        }
        for (let n = 0; n < (few ? 1 : 6); n++) add({ x: c[0] + (Math.random() - .5) * A * .7, y: c[1] - A * .3, vx: (Math.random() - .5) * A * .22, vy: -A * (.16 + Math.random() * .16), l: .45 + Math.random() * .2, c: cs[n % cs.length], s: A * (.1 + Math.random() * .07), rot: Math.random() * 6, vr: (Math.random() - .5) * 14 });
      },
      // a block broke: chips fly out in its colours, a little dust
      burst(i, j, k, v) {
        if (calm()) return;
        const A = E.a(), c = E.proj(i + .5, j + .5, k + .5), cs = cols(v);
        for (let n = 0; n < 11; n++) {
          const a = n / 11 * 6.283 + Math.random() * .5, sp = A * (.14 + Math.random() * .2);
          add({ x: c[0] + Math.cos(a) * A * .25, y: c[1] + Math.sin(a) * A * .25, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .7 - A * .16, l: .5 + Math.random() * .3, c: cs[n % cs.length], s: A * (.11 + Math.random() * .1), rot: a, vr: (Math.random() - .5) * 16 });
        }
        for (let n = 0; n < 3; n++) add({ x: c[0] + (Math.random() - .5) * A * .5, y: c[1], vx: (Math.random() - .5) * A * .06, vy: -A * .03, l: .4, l0: .4, dust: 1, s: A * .3 });
      },
      hearts(x, y, n = 3) {
        if (calm()) n = 1;
        const A = E.a();
        for (let q = 0; q < n; q++) add({ x: x + (q - (n - 1) / 2) * A * .4, y: y - A * .2, vx: (q - (n - 1) / 2) * A * .02, vy: -A * (.05 + q * .012), l: .9 + q * .12, heart: 1, smoke: 1, s: A * (.6 + (q % 2) * .2) });
      },
      // draw a chip or a puff of dust (the screen draws its own older kinds); true when it was one of these
      draw(x, p) {
        if (p.dust) {
          const u = 1 - p.l / p.l0;
          x.globalAlpha = Math.max(0, .8 * (1 - u)); x.fillStyle = bbCol('white');
          x.beginPath(); x.arc(p.x, p.y, p.s * (.7 + u * 1.1), 0, 7); x.fill();
          return true;
        }
        if (p.rot == null) return false;
        const c = Math.cos(p.rot), s = Math.sin(p.rot), h = p.s / 2;
        x.globalAlpha = Math.min(1, p.l * 3);
        x.setTransform(c, s, -s, c, p.x, p.y);
        x.fillStyle = p.c; bbRR(x, -h, -h, p.s, p.s, p.s * .28); x.fill();
        x.fillStyle = bbA('white', .28); x.fillRect(-h * .6, -h * .7, p.s * .6, p.s * .22);
        x.setTransform(1, 0, 0, 1, 0, 0);
        return true;
      },
    };
  }

  /* ---- sounds (tone() and noise() are silent with Sound effects off) ---- */
  const COMBO = { n: 0, t: 0 };
  function thock(top, cells) {
    const now = performance.now();
    COMBO.n = now - COMBO.t < 1700 ? Math.min(14, COMBO.n + 1) : 0;
    COMBO.t = now;
    noise(.05, 0, .09, 1100, 320);
    tone(196 + top * 9, .1, 0, 'sine', .13, 118);
    if (typeof JFX != 'undefined' && JFX.note) JFX.note(COMBO.n, { vol: .05, d: .16, root: 67, t: .03, type: 'sine' });
    else tone(520 + COMBO.n * 40, .12, .03, 'sine', .06);
    if (cells > 3) { tone(784, .1, .1, 'sine', .07); tone(1047, .14, .17, 'sine', .07); }
    return COMBO.n;
  }
  function crack() { noise(.09, 0, .11, 2600, 500); tone(240, .08, 0, 'triangle', .08, 110); }
  function chirp() { tone(880, .07, 0, 'sine', .07, 1320); tone(1320, .09, .08, 'sine', .06, 1760); }

  /* ---- the child's pet in the world ----
     o: {goal: cells a blueprint needs (the pet keeps off those columns), redraw()}. P.step(dt, now) moves it; P.rig() gives the
     live picture for the 3D look ({c, x, y, z, gz, w, h, flip, fresh}); P.draw2(x) draws it on the 2D canvas. */
  const PX = 192, PH = 128, PS = 1.45; // the pet's canvas, its 200-unit box drawn that tall on it, and that box in blocks
  function pal(E, o = {}) {
    if (typeof PETRIG == 'undefined' || typeof document == 'undefined') return null;
    let rg = null;
    try { rg = PETRIG.make({ px: PH }); } catch (e) { rg = null; }
    if (!rg) return null;
    const cv = bbCanvas(PX), cx = cv.getContext('2d');
    const P = { x: 0, y: 0, z: 0, fx: 0, fy: 0, fz: 0, tx: 0, ty: 0, tz: 0, mv: 1, t: 1.2, dir: 1, hop: 0, home: -1, mood: 0, eye: null, tick: 0, sx: 0, sy: 0,
      g: { c: null, x: 0, y: 0, z: 0, gz: 0, w: PX / PH * PS, h: PX / PH * PS, flip: false, fresh: 0 } };
    const keep = new Set();
    if (o.goal) for (const n of o.goal.keys()) keep.add(n % (BW * BD));
    const free = (i, j) => i >= 0 && j >= 0 && i < BW && j < BD && !keep.has(j * BW + i);
    const stand = (i, j) => { // the height a pet can stand at on column (i, j), or -1 (water, lava, the top of the world, nothing there)
      if (!free(i, j)) return -1;
      const z = E.topZ(i, j), u = z > 0 ? E.get(i, j, z - 1) : 0;
      return z > 0 && z < BH - 1 && u != 10 && u != 21 ? z : -1;
    };
    const put = (i, j, z) => { P.x = P.fx = P.tx = i; P.y = P.fy = P.ty = j; P.z = P.fz = P.tz = z; P.mv = 1; };
    // a place to start: near the middle (or beside the build), on the ground
    P.spawn = () => {
      const c = o.goal ? [E.F[0] + 2.5, E.F[1] + 2.5] : [BW / 2 + 3, BD / 2 + 3]; // in front, where the child sees it
      let best = null, bd = 1e9;
      for (let j = 0; j < BD; j++) for (let i = 0; i < BW; i++) {
        const z = stand(i, j);
        if (z < 0) continue;
        let d = Math.hypot(i + .5 - c[0], j + .5 - c[1]) + Math.abs(z - E.F[2]) * .6;
        if (d >= bd) continue;
        // not behind a tree or a wall: the block the eye meets on the way to the pet should be the one it stands on
        try { const p = E.proj(i + .5, j + .5, z + .4), h = E.hit(p[0], p[1]); if (h && (h.i != i || h.j != j)) d += 6; } catch (e) {}
        if (d < bd) { bd = d; best = [i, j, z]; }
      }
      if (best) put(...best);
      P.ok = !!best;
    };
    const go = (i, j, z, jump) => {
      const p0 = E.proj(P.x + .5, P.y + .5, P.z), p1 = E.proj(i + .5, j + .5, z);
      if (Math.abs(p1[0] - p0[0]) > 1) P.dir = Math.sign(p1[0] - p0[0]);
      Object.assign(P, { fx: P.x, fy: P.y, fz: P.z, tx: i, ty: j, tz: z, mv: 0, hop: jump || z != Math.round(P.z) ? 1 : 0 });
      if (P.hop) rg.jump();
    };
    // the child built at (i, j): look there and cheer; standing in the way, hop off first
    P.built = (i, j, k) => {
      if (!P.ok) return;
      P.eye = [i, j, k]; P.mood = 1.1;
      rg.set('cheer'); rg.face('cheer', 1.1);
      if (Math.round(P.x) == i && Math.round(P.y) == j && P.home < 0) P.away();
    };
    P.away = () => {
      let best = null, bd = 4; // the neighbour nearest its own height (at most 3 up or down)
      for (const [dx, dy] of shuffle(BB_D4.concat([[1, 1], [-1, 1], [1, -1], [-1, -1]]))) {
        const i = Math.round(P.x) + dx, j = Math.round(P.y) + dy, z = stand(i, j);
        if (z >= 0 && Math.abs(z - P.z) < bd) { bd = Math.abs(z - P.z); best = [i, j, z]; }
      }
      if (best) go(best[0], best[1], best[2], 1); else P.z = E.topZ(Math.round(P.x), Math.round(P.y));
    };
    P.tap = () => { P.mood = 1.3; P.jump = .5; rg.jump(); rg.face('happy', 1.3); rg.set('cheer'); };
    P.step = (dt, now) => {
      if (!P.ok) { P.spawn(); if (!P.ok) return; }
      const still = calm();
      // the My Pet block: the pet lives on it
      let home = -1;
      if (E.petAt != null) home = E.petAt;
      if (home != P.home) { P.home = home; if (home >= 0) put(home % BW, Math.floor(home / BW) % BD, Math.floor(home / (BW * BD))); else P.spawn(); }
      if (P.jump > 0) P.jump = Math.max(0, P.jump - dt);
      if (P.mv < 1) {
        P.mv = Math.min(1, P.mv + dt / (P.hop ? .4 : .5));
        const k = P.mv, e = k * k * (3 - 2 * k);
        P.x = P.fx + (P.tx - P.fx) * e; P.y = P.fy + (P.ty - P.fy) * e; P.z = P.fz + (P.tz - P.fz) * e;
        if (P.mv >= 1) { if (P.hop) rg.land(.5); P.t = .5 + Math.random() * 1.6; }
        else if (!P.hop) rg.set('run', .55);
      } else if (home < 0) {
        const cz = stand(Math.round(P.x), Math.round(P.y));
        if (cz < 0 || cz > P.z + 1) P.away(); else if (cz != P.z) { if (cz > P.z) { P.z = cz; rg.land(.4); } else P.z = cz; } // built over: it hops out
        P.t -= dt;
        if (P.mood > 0) { P.mood -= dt; if (P.mood <= 0) rg.set('idle'); }
        else if (P.t <= 0 && !still) {
          P.t = .7 + Math.random() * 2;
          // a step: mostly toward where the child last built (it keeps the child company), never onto water
          const want = P.eye && Math.hypot(P.eye[0] - P.x, P.eye[1] - P.y) > 2.5 && Math.random() < .7 ? P.eye : null;
          let pickd = null, bd = 1e9;
          for (const [dx, dy] of shuffle(BB_D4.slice())) {
            const i = Math.round(P.x) + dx, j = Math.round(P.y) + dy, z = stand(i, j);
            if (z < 0 || Math.abs(z - P.z) > 1) continue;
            const d = want ? Math.hypot(want[0] - i, want[1] - j) : Math.random();
            if (d < bd) { bd = d; pickd = [i, j, z]; }
          }
          if (pickd && Math.random() < .8) go(...pickd); else rg.set('idle');
        } else if (P.mv >= 1 && P.mood <= 0) rg.set('idle');
      } else if (P.mood > 0) { P.mood -= dt; if (P.mood <= 0) rg.set('idle'); }
      if (P.eye) { const a = E.proj(P.x + .5, P.y + .5, P.z + .5), b = E.proj(P.eye[0] + .5, P.eye[1] + .5, P.eye[2] + .5), dx = (b[0] - a[0]) * P.dir; rg.look(Math.max(-1, Math.min(1, dx / (E.a() * 3))), Math.max(-1, Math.min(1, (b[1] - a[1]) / (E.a() * 3)))); }
      rg.update(dt);
      const up = (P.mv < 1 && P.hop ? Math.sin(P.mv * Math.PI) * .55 : 0) + (P.jump > 0 && !still ? Math.sin((1 - P.jump / .5) * Math.PI) * .5 : 0);
      P.up = up;
      const g = P.g;
      g.x = P.x; g.y = P.y; g.gz = P.mv < 1 ? Math.max(P.fz, P.tz) : P.z; g.z = P.z + up - (PX - 170) / PH * PS; g.flip = P.dir < 0;
      const p = E.proj(P.x + .5, P.y + .5, P.z + up + .5);
      P.sx = p[0]; P.sy = p[1];
      // the live picture for the 3D look: drawn again every other frame
      if (o.gl && rg.ready && (P.tick++ & 1) == 0) {
        cx.clearRect(0, 0, PX, PX);
        rg.draw(cx, PX / 2, 170, PH);
        g.c = cv; g.fresh = 1;
      }
    };
    // the 2D look: straight onto the canvas over the scene
    P.draw2 = x => {
      if (!P.ok || !rg.ready) return;
      const A = E.a(), p = E.proj(P.x + .5, P.y + .5, P.z + (P.up || 0)), gd = E.proj(P.x + .5, P.y + .5, P.g.gz);
      x.fillStyle = bbA('ink', .18); x.beginPath(); x.ellipse(gd[0], gd[1], A * .42, A * .18, 0, 0, 7); x.fill();
      rg.draw(x, p[0], p[1] + A * .1, A * 1.8, { flip: P.dir < 0 });
    };
    return P;
  }
  return { sky, skySet, skyTick, look, around, fx, thock, crack, chirp, pal, mix, rgb };
})();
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
/* ---------- Block Builder, HERO-BB-PLAY (owner decision 2026-12-03, Block Builder gameplay: "all I got to do is hold down the gas…
   hop… copy in blocks. Where's the gameplay? Why do I want to come back and play this again?") ----------
   Challenges: a build that has to WORK, played out in a short "Go!" moment, with a way to fail, the why in pictures, stars by skill.
   In the games3 part with the rest of Block Builder (tools/build.py PARTS); 60-blocks.js calls these from its menu and play screen.
   Three kinds, one rule for every animal: it steps onto the next column when that column is at most ONE block higher or lower
   than where it stands (water and the sea of clouds can not be stood on; nothing can be built into a marked spot):
   - cross ("Bridge"): two cliffs with water between. The animals walk from their cliff to the flag on the other one. A bridge
     that dips down one block at a time needs fewer blocks than a flat one; stepping stones help.
   - climb ("Star Stairs"): a star floats high over the meadow; the rabbit must stand where the star is. Stairs built against the
     hills that are there need fewer blocks than stairs from the ground.
   - pen ("Farm"): sheep in a rocky field; the test lets them wander, and a sheep that reaches the edge of the field got out. A wall
     must be two blocks high (one block high, they hop over it). A smaller pen inside the rocks needs fewer blocks than closing
     every gap.
   The test (bbcCheck) is pure, fair and predictable (a search over the columns); the solver (bbcSolve: Dijkstra over the
   columns' heights for the walks, a minimum cut for the pens) proves every challenge can be done and sets the limits.
   - A block budget (the chip: blocks left): never less than the plain build (bbcPlain: the build a child thinks of first) plus
     the help's room, the cheapest working build plus room, or the cheapest build that also takes the gem (BBC_AS by help level).
     Out of blocks, Break takes one back. Undo, Redo and Break never cost.
   - Stars (kept for good, bits in S.bb.cx): 1 it works, 2 the gem (a gem floats off the cheapest way, or a flower patch lies
     outside the smallest pen), 4 few blocks (at most the cheapest build plus BBC_AS p). The fewest blocks of each challenge and
     length are kept (S.bb.cb), and shown on the card.
   - The why, in pictures: the animals walk the way the test found and stop where it ends; the column at fault pulses in the
     scene, and a picture card shows the cause (a gap, a step too tall, a sheep out, a wall too low). Nothing is lost: the child
     fixes the build and taps Go! again.
   - Harder through the list (4 groups of 6, the journey's grounds: wider gaps, taller stars, more gaps in the rocks, tighter
     room) and by grade (gv: 3rd grade and 4th to 6th get wider gaps, taller stars, wider gaps in the pens; Pre-K to 2nd get the
     last two groups a step smaller: ez in bbcGen). Help (Auto, from
     the grade as Hill Climb's and Sky Hop's: Most help Pre-K to 2nd, Little help 3rd, none from 4th; S.bb.casu steps it up
     after three failed tests in a row on a challenge, down after a pass on the first test) gives more room in the budget, a
     wider few-blocks star, and after failed tests a see-through block of a working build (at most BBC_AS hint of them).
   tools/bb-bots.js plays them all with bots (random, fill-it-up, ghost copier, a young child, the solver). */

/* ---- words: the new sentences wait for the owner (BB_W2 off: only existing words show; pictures carry the why) ----
   Preview: ?bbwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (bbW2Preview, as hopW2Preview in 67d-hop-play.js). */
var BB_W2 = true; // owner approved 2026-12-04 (all 12 Block Builder sentences)
const BB_W2T = {
  cross: 'Build a bridge so the animals can cross.',
  climb: 'Build stairs so the rabbit can reach the star.',
  pen: 'Build a pen so the sheep can not get out.',
  rule: 'Animals can step up or down one block.',
  gap: 'They can not get across here.',
  high: 'Too high! They step up only one block.',
  out: 'A sheep got out here.',
  low: 'Too low! A wall needs two blocks.',
  none: 'No blocks left! Break one to take it back.',
  gem: 'Get the gem for a star.',
  lean: 'Use this many blocks or fewer for a star.',
  best: 'Fewest blocks yet!',
};
function bbW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]bbwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && bbW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) BB_W2 = true; } catch (e) {}

/* ---- the challenges: 4 groups (the journey's chapters' grounds) of 6, in this order: cross, climb, pen, cross, climb, pen ----
   cross {W gap, hl / hr the cliffs' standing heights, st stepping stones [gap column, lane, height], gem [gap column, lane, height]}
   climb {H the star's height, s star [x, y], r rabbit [x, y], hl hills [x, y, w, d, height], gem [x, y, height]}
   pen {sh sheep [[x, y]], rg the rocks' ring [x0, y0, x1, y1], gp its gaps [side 0 top 1 right 2 bottom 3 left, from, length],
        rk more rocks [x, y, w, d], pd a pond [x, y, w, d], fl the flower patch [x, y]}
   Heights are where an animal stands (the ground is 1). */
const BBC_SPEC = {
  m1: ['cross', { W: 2, hl: 2, hr: 2, gem: [1, 1, 3] }],
  m2: ['climb', { H: 3, s: [9, 7], r: [6, 8], gem: [8, 10, 2] }],
  m3: ['pen', { sh: [[7, 7]], rg: [5, 5, 10, 10], gp: [[1, 2, 1]], fl: [12, 8], rk: [[12, 6, 2, 1], [13, 7, 1, 3], [12, 10, 2, 1]] }],
  m4: ['cross', { W: 3, hl: 3, hr: 3, gem: [1, 0, 3] }],
  m5: ['climb', { H: 4, s: [9, 6], r: [5, 9], hl: [[10, 7, 2, 2, 2]], gem: [11, 9, 3] }],
  m6: ['pen', { sh: [[6, 6], [7, 7]], rg: [4, 4, 10, 10], gp: [[0, 2, 1], [1, 3, 2]], fl: [9, 9], rk: [[8, 5, 1, 3]] }],
  b1: ['cross', { W: 4, hl: 3, hr: 4, st: [[1, 0, 2]], gem: [2, -1, 4] }],
  b2: ['climb', { H: 5, s: [10, 7], r: [4, 8], hl: [[11, 8, 2, 2, 3], [6, 5, 2, 2, 2]], gem: [6, 10, 3] }],
  b3: ['pen', { sh: [[6, 6], [6, 8]], rg: [4, 4, 11, 11], gp: [[0, 2, 2], [1, 2, 2], [2, 4, 2]], rk: [[8, 5, 1, 3], [5, 8, 3, 1]], fl: [10, 10] }],
  b4: ['cross', { W: 5, hl: 4, hr: 4, st: [[2, 1, 3]], gem: [2, 0, 4] }],
  b5: ['climb', { H: 6, s: [10, 6], r: [3, 10], hl: [[11, 7, 2, 2, 4], [7, 9, 2, 2, 2]], gem: [4, 6, 3] }],
  b6: ['pen', { sh: [[6, 6], [7, 8]], rg: [3, 3, 12, 12], gp: [[0, 3, 3], [1, 2, 2], [2, 5, 3], [3, 6, 2]], rk: [[9, 4, 1, 4], [4, 9, 4, 1]], fl: [11, 11] }],
  s1: ['cross', { W: 5, hl: 4, hr: 3, st: [[1, 1, 3], [3, -1, 2]], gem: [4, 0, 4] }],
  s2: ['climb', { H: 7, s: [11, 6], r: [3, 10], hl: [[12, 7, 2, 3, 4], [8, 9, 2, 2, 3], [5, 5, 2, 2, 2]], gem: [5, 10, 4] }],
  s3: ['pen', { sh: [[5, 6], [6, 9], [8, 6]], rg: [3, 3, 12, 12], gp: [[0, 2, 3], [1, 3, 3], [2, 3, 3], [3, 5, 2]], rk: [[10, 4, 1, 3], [4, 10, 3, 1], [10, 9, 2, 1]], pd: [9, 10, 2, 2], fl: [11, 4] }],
  s4: ['cross', { W: 6, hl: 5, hr: 5, st: [[2, 1, 3], [4, -1, 4]], gem: [3, 0, 5] }],
  s5: ['climb', { H: 8, s: [11, 5], r: [3, 11], hl: [[12, 6, 2, 2, 5], [9, 8, 2, 2, 3], [5, 8, 2, 2, 2], [13, 9, 2, 2, 3]], gem: [4, 4, 4] }],
  s6: ['pen', { sh: [[5, 5], [7, 7], [5, 9]], rg: [2, 2, 13, 13], gp: [[0, 3, 4], [1, 2, 3], [2, 4, 4], [3, 4, 3]], rk: [[9, 3, 1, 5], [3, 11, 5, 1], [10, 9, 3, 1]], pd: [10, 5, 2, 2], fl: [12, 12] }],
  k1: ['cross', { W: 6, hl: 5, hr: 4, st: [[1, 0, 4], [4, 1, 2]], gem: [3, -1, 5] }],
  k2: ['climb', { H: 8, s: [12, 5], r: [3, 11], hl: [[12, 7, 2, 2, 4], [9, 9, 2, 2, 3], [6, 6, 2, 2, 3], [13, 10, 1, 2, 2]], gem: [7, 11, 4] }],
  k3: ['pen', { sh: [[5, 5], [8, 6], [6, 9]], rg: [2, 2, 13, 13], gp: [[0, 2, 4], [1, 3, 4], [2, 2, 4], [3, 3, 4]], rk: [[10, 3, 1, 6], [3, 10, 6, 1], [11, 10, 2, 1]], pd: [9, 11, 2, 2], fl: [12, 3] }],
  k4: ['cross', { W: 7, hl: 6, hr: 5, st: [[2, 0, 4], [5, -1, 3]], gem: [3, 1, 6] }],
  k5: ['climb', { H: 9, s: [12, 4], r: [2, 11], hl: [[12, 6, 2, 2, 5], [9, 8, 2, 2, 4], [6, 10, 2, 2, 3], [9, 4, 2, 1, 2], [4, 6, 2, 2, 2]], gem: [5, 4, 5] }],
  k6: ['pen', { sh: [[5, 5], [8, 8], [5, 10], [9, 5]], rg: [2, 2, 13, 13], gp: [[0, 2, 5], [1, 2, 5], [2, 3, 5], [3, 2, 5]], rk: [[11, 3, 1, 6], [3, 11, 7, 1], [7, 3, 1, 3]], pd: [10, 10, 2, 2], fl: [12, 12] }],
};
const BBC_IDS = Object.keys(BBC_SPEC), BBC_PER = 6, BBC_NG = 4;
const BBC_KIND = { cross: ['Bridge', 'arrow-right'], climb: ['Star Stairs', 'arrow-up'], pen: ['Farm', 'paw'] }; // names already used in the app
const bbcG = id => Math.floor(BBC_IDS.indexOf(id) / BBC_PER);
const bbcName = id => BBC_KIND[BBC_SPEC[id][0]][0];
/* ---- help levels (0 No help ... 3 Most help): b room in the budget over the cheapest build, g over the cheapest with the gem,
   pl + pf (a share) over the plain build (bbcPlain: the build a child thinks of first, so it always fits), p the few-blocks star
   over the cheapest, hint see-through blocks of a working build after failed tests (from the hn-th) ---- */
const BBC_AS = [
  { b: 1, g: 0, p: 0, hint: 0, hn: 9, pl: 0, pf: 0 },
  { b: 2, g: 1, p: 1, hint: 1, hn: 2, pl: 1, pf: 0 },
  { b: 4, g: 2, p: 2, hint: 2, hn: 1, pl: 2, pf: .05 },
  { b: 6, g: 3, p: 3, hint: 3, hn: 1, pl: 3, pf: .1 },
];
const bbcAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const bbcGv = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const bbcAs = () => Math.max(0, Math.min(3, bbcAsBase() + (bbcS().casu | 0)));

/* ---- making a challenge's ground (deterministic: the same every time for a challenge and length) ---- */
const BBC_TOP = [1, 9, 11, 1], BBC_BLK = { cross: [4, 28, 30, 33], climb: [8, 27, 31, 34], pen: [4, 8, 30, 33] };
const BBC_WHO = { cross: ['pig', 'sheep', 'hen'], climb: ['rabbit'], pen: ['sheep', 'sheep', 'sheep', 'sheep'] };
const bbcCol = (x, y) => y * BW + x;
function bbcGen(id, gv) {
  const [k, P] = BBC_SPEC[id], g = bbcG(id), w = new Uint8Array(BW * BD * BH), soft = new Set(), res = new Set(), top = BBC_TOP[g];
  gv = Math.max(0, Math.min(2, gv | 0));
  const ez = gv ? 0 : [0, 0, k == 'cross' ? 0 : 1, k == 'climb' ? 0 : 1][g]; // the youngest (Pre-K to 2nd) get the later groups a step smaller: a gap one shorter, a star one lower, each gap in the rocks one narrower
  const L = { id, k, g, gv, w, soft, res, who: [], goal: null, gem: null, zone: null, blk: BBC_BLK[k][g], fl: null, sheep: null };
  const stack = (x, y, h, t = top) => { for (let z = 0; z < BH; z++) w[bbI(x, y, z)] = z < h ? (z == h - 1 ? t : 3) : 0; };
  const keep = (x, y, z) => res.add(bbI(x, y, z));
  if (k == 'cross') {
    const W = P.W + gv - ez, up = gv >= 2 ? 1 : 0, hl = P.hl + up, hr = P.hr + up, D = 3, x0 = Math.floor((BW - 6 - W) / 2), y0 = Math.floor((BD - D) / 2), yc = y0 + 1;
    const fl = g == 3 ? 33 : 10, sc = i => Math.round(i * (W - 1) / Math.max(1, P.W - 1));
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) { w[bbI(x, y, 0)] = fl; soft.add(bbI(x, y, 0)); }
    for (let x = 0; x < 3; x++) for (let y = y0; y < y0 + D; y++) {
      stack(x0 + x, y, hl); stack(x0 + 3 + W + x, y, hr);
      for (let z = 0; z < hl; z++) soft.delete(bbI(x0 + x, y, z));
      for (let z = 0; z < hr; z++) soft.delete(bbI(x0 + 3 + W + x, y, z));
    }
    for (const [i, dy, h] of P.st || []) { const x = x0 + 3 + sc(i), y = yc + dy; stack(x, y, h, 3); for (let z = 0; z < h; z++) soft.delete(bbI(x, y, z)); }
    const n = g ? 3 : 2;
    for (let q = 0; q < n; q++) { const y = [yc, y0, y0 + 2][q]; L.who.push([x0, y, hl, BBC_WHO.cross[q]]); keep(x0, y, hl); }
    L.goal = [x0 + 5 + W, yc, hr];
    w[bbI(x0 + 5 + W, yc, hr)] = 36; // the flag, a little picture on the far cliff
    keep(...L.goal);
    L.gem = [x0 + 3 + sc(P.gem[0]), yc + P.gem[1], P.gem[2] + up];
    L.zone = [x0, y0 - 1, x0 + 5 + W, y0 + D];
  } else if (k == 'climb') {
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) stack(x, y, 1);
    for (const [x, y, a, b, h] of P.hl || []) for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) stack(i, j, h, h > 3 ? 3 : top);
    L.who.push([P.r[0], P.r[1], 1, 'rabbit']);
    keep(P.r[0], P.r[1], 1);
    L.goal = [P.s[0], P.s[1], P.H + Math.min(1, gv) - ez]; // (taller still would only be more tapping)
    keep(...L.goal);
    L.gem = P.gem.slice();
    keep(...L.gem);
    let b = [P.r[0], P.r[1], P.s[0], P.s[1]];
    const add = (x, y) => { b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)]; };
    add(P.gem[0], P.gem[1]);
    for (const [x, y, a, c] of P.hl || []) { add(x, y); add(x + a - 1, y + c - 1); }
    L.zone = [Math.max(0, b[0] - 1), Math.max(0, b[1] - 1), Math.min(BW - 1, b[2] + 1), Math.min(BD - 1, b[3] + 1)];
  } else {
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) stack(x, y, 1);
    const rock = (x, y) => { if (x >= 0 && y >= 0 && x < BW && y < BD) stack(x, y, 3, 3); };
    const [x0, y0, x1, y1] = P.rg, ring = [];
    for (let x = x0; x < x1; x++) ring.push([0, x - x0, x, y0]);
    for (let y = y0; y < y1; y++) ring.push([1, y - y0, x1, y]);
    for (let x = x1; x > x0; x--) ring.push([2, x1 - x, x, y1]);
    for (let y = y1; y > y0; y--) ring.push([3, y1 - y, x0, y]);
    const gaps = (P.gp || []).map(([s, o, n], q) => [s, o, Math.max(1, n + (q < 2 ? gv : 0) - ez)]);
    for (const [s, o, x, y] of ring) if (!gaps.some(([gs, go, gn]) => gs == s && o >= go && o < go + gn)) rock(x, y);
    for (const [x, y, a, b] of P.rk || []) for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) rock(i, j);
    if (P.pd) for (let i = P.pd[0]; i < P.pd[0] + P.pd[2]; i++) for (let j = P.pd[1]; j < P.pd[1] + P.pd[3]; j++) { w[bbI(i, j, 0)] = 10; soft.add(bbI(i, j, 0)); }
    L.sheep = P.sh.map(([x, y], q) => [x, y, 1, BBC_WHO.pen[q]]);
    L.who = L.sheep;
    for (const [x, y] of P.sh) { stack(x, y, 1); keep(x, y, 1); }
    L.fl = [P.fl[0], P.fl[1], 1];
    stack(P.fl[0], P.fl[1], 1);
    w[bbI(P.fl[0], P.fl[1], 1)] = 17;
    keep(...L.fl);
    L.gem = L.fl;
    L.zone = [1, 1, BW - 2, BD - 2];
  }
  return L;
}
// can a block go in this cell of the challenge (inside its area, not a marked spot, empty)?
const bbcInZone = (L, x, y) => x >= L.zone[0] && x <= L.zone[2] && y >= L.zone[1] && y <= L.zone[3];
const bbcFree = (L, w, x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < BW && y < BD && z < BH && bbcInZone(L, x, y) && !L.res.has(bbI(x, y, z)) && !bbSolid(w[bbI(x, y, z)]);

/* ---- the rule: where an animal stands on each column (-1: it can not), and the test ---- */
function bbcStands(w, L) {
  const Z = new Int8Array(BW * BD);
  for (let y = 0; y < BD; y++) for (let x = 0; x < BW; x++) {
    let z = BH - 1;
    while (z >= 0 && !bbSolid(w[bbI(x, y, z)])) z--;
    Z[bbcCol(x, y)] = z < 0 || z >= BH - 1 || L.soft.has(bbI(x, y, z)) ? -1 : z + 1;
  }
  return Z;
}
const BBC_D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
// every column the walk can reach from column c0 (one block up or down a step): {d: distance, p: the column before}
function bbcWalk(Z, c0) {
  const d = new Int16Array(BW * BD).fill(-1), p = new Int16Array(BW * BD).fill(-1), q = [c0];
  d[c0] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], x = c % BW, y = (c - x) / BW;
    for (const [dx, dy] of BBC_D4) {
      const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= BW || b >= BD) continue;
      const n = bbcCol(a, b);
      if (d[n] >= 0 || Z[n] < 0 || Math.abs(Z[n] - Z[c]) > 1) continue;
      d[n] = d[c] + 1; p[n] = c; q.push(n);
    }
  }
  return { d, p };
}
const bbcPathTo = (R, Z, c) => { const o = []; for (let n = c; n >= 0; n = R.p[n]) o.unshift([n % BW, Math.floor(n / BW), Z[n]]); return o; };
const bbcUsed = (w, L) => { let n = 0; for (let i = 0; i < w.length; i++) if (w[i] && w[i] != L.w[i]) n++; return n; };
/* the test of a build: {ok, gem, n blocks used, paths [[x, y, z] ...] one a walker (the way it goes), fail {at: [x, y, z], why}}
   why: 'gap' (nothing to step on, or too far down), 'high' (more than one block up), 'out' (a sheep reached the field's edge),
   'low' (a sheep got over a wall the child built only one block high) */
function bbcCheck(w, L) {
  const Z = bbcStands(w, L), n = bbcUsed(w, L), C = (x, y) => bbcCol(x, y);
  if (L.k == 'pen') {
    const fc = C(L.fl[0], L.fl[1]), paths = [];
    let fail = null, gem = false;
    for (const [x, y] of L.sheep) {
      const R = bbcWalk(Z, C(x, y));
      if (R.d[fc] >= 0) gem = true;
      let out = -1;
      for (let c = 0; c < BW * BD; c++) { const a = c % BW, b = (c - a) / BW; if (R.d[c] >= 0 && (a == 0 || b == 0 || a == BW - 1 || b == BD - 1) && (out < 0 || R.d[c] < R.d[out])) out = c; }
      if (out < 0) { paths.push(null); continue; }
      const P = bbcPathTo(R, Z, out);
      paths.push(P);
      if (fail) continue;
      // where it got through: a step onto a column the child built (a wall too low), else the open gap in the rocks' ring it
      // walked through, else the narrowest place on its way
      let at = null, why = 'out', best = -1, gap = null;
      const [r0, s0, r1, s1] = BBC_SPEC[L.id][1].rg;
      for (let i = 1; i < P.length - 1; i++) {
        const [a, b] = P[i];
        if (Z[C(a, b)] > 1 && w[bbI(a, b, Z[C(a, b)] - 1)] != L.w[bbI(a, b, Z[C(a, b)] - 1)]) { at = P[i]; why = 'low'; break; }
        if (!gap && (a == r0 || a == r1 || b == s0 || b == s1) && a >= r0 && a <= r1 && b >= s0 && b <= s1) gap = P[i];
        let k = 0;
        for (const [dx, dy] of BBC_D4) { const u = a + dx, v = b + dy; if (u < 0 || v < 0 || u >= BW || v >= BD || Z[C(u, v)] < 0 || Math.abs(Z[C(u, v)] - P[i][2]) > 1) k++; }
        if (k > best) { best = k; at = P[i]; }
      }
      fail = { at: (why == 'out' && gap) || at || P[P.length - 1], why };
    }
    const ok = !fail;
    return { ok, gem: ok && gem, n, paths, fail };
  }
  const [sx, sy] = L.who[0], s0 = C(sx, sy), [gx, gy, gz] = L.goal, gc = C(gx, gy), R = bbcWalk(Z, s0), [mx, my, mz] = L.gem, mc = C(mx, my);
  const ok = R.d[gc] >= 0 && Z[gc] == gz, gem = ok && R.d[mc] >= 0 && Z[mc] == mz;
  let path, fail = null;
  if (ok) {
    if (gem) { const R2 = bbcWalk(Z, mc); path = bbcPathTo(R, Z, mc).concat(bbcPathTo(R2, Z, gc).slice(1)); } else path = bbcPathTo(R, Z, gc);
  } else {
    // the furthest it got: the reached column nearest the goal; the fault: its neighbour toward the goal
    let near = s0, nd = 1e9;
    for (let c = 0; c < BW * BD; c++) {
      if (R.d[c] < 0) continue;
      const a = c % BW, b = (c - a) / BW, d = Math.abs(a - gx) + Math.abs(b - gy) + Math.abs(Z[c] - gz) * .01 + R.d[c] * .001;
      if (d < nd) { nd = d; near = c; }
    }
    path = bbcPathTo(R, Z, near);
    const a = near % BW, b = (near - a) / BW;
    if (near == gc) fail = { at: [gx, gy, gz], why: 'high' }; // under the star, not as high as it
    else {
      let nb = null, bd = 1e9;
      for (const [dx, dy] of BBC_D4) { const u = a + dx, v = b + dy, d = Math.abs(u - gx) + Math.abs(v - gy) + (dx ? 0 : .1); if (u >= 0 && v >= 0 && u < BW && v < BD && d < bd) { bd = d; nb = [u, v]; } }
      const zn = Z[C(nb[0], nb[1])], zh = Z[near];
      fail = zn > zh + 1 ? { at: [nb[0], nb[1], zh + 1], why: 'high' } : { at: [nb[0], nb[1], Math.max(1, zn < 0 ? zh - 1 : zn)], why: 'gap' };
    }
  }
  return { ok, gem, n, paths: L.who.map((q, i) => (i ? [[q[0], q[1], q[2]]].concat(path) : path)), fail };
}
// the stars of a test (bits: 1 it works, 2 the gem, 4 few blocks)
const bbcRate = (r, par) => (r.ok ? 1 | (r.gem ? 2 : 0) | (r.n <= par ? 4 : 0) : 0);
const bbcBitsN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);

/* ---- the solver: the cheapest working build (gem: the cheapest that also takes the gem); null when there is none ----
   Walks: Dijkstra over (column, standing height[, gem taken]); entering a column at a height costs the blocks to raise it there.
   Pens: a minimum cut between the sheep (and the flowers) and the field's edge; a cut column gets a wall two blocks high. */
function bbcSolve(L, gem) {
  const plan = cells => { const o = cells.map(q => q.slice(0, 3).concat([L.blk])); return { cells: o, n: o.length }; };
  if (L.k == 'pen') return bbcCut(L, gem, plan);
  // the walk: the cheapest way in one search (the gem as a second layer of states); when that way crosses itself at two heights,
  // the way to the gem first and then from the gem with those blocks built; the cheaper of those that pass the test
  const ok = cells => { const w = bbcApply(L.w.slice(), cells.map(q => q.slice(0, 3).concat([L.blk]))), r = bbcCheck(w, L); return r.ok && (!gem || r.gem); };
  const tries = [], [sx, sy, sz] = L.who[0], [gx, gy, gz] = L.goal, [mx, my, mz] = L.gem;
  const one = bbcRoute(L, L.w, [bbcCol(sx, sy), sz], [bbcCol(gx, gy), gz], gem ? [bbcCol(mx, my), mz] : null);
  if (one) tries.push(one);
  if (gem) {
    const a = bbcRoute(L, L.w, [bbcCol(sx, sy), sz], [bbcCol(mx, my), mz], null);
    if (a) { const b = bbcRoute(L, bbcApply(L.w.slice(), a.map(q => q.concat([L.blk]))), [bbcCol(mx, my), mz], [bbcCol(gx, gy), gz], null); if (b) tries.push(a.concat(b)); }
  }
  const good = tries.filter(ok).sort((p, q) => p.length - q.length)[0];
  return good ? plan(good) : null;
}
// the cheapest walk whose columns each keep one height: when the cheapest way uses a column at two heights (stairs that wind round
// a column twice), each of those heights is tried as the column's only one (a few levels deep), and the cheapest of those is kept
function bbcRoute(L, w, from, to, via, fix = new Map(), deep = 5) {
  const r = bbcWay(L, w, from, to, via, fix);
  if (!r || !r.clash) return r && r.cells;
  if (!deep) return null;
  let best = null;
  for (const z of r.clash[1]) { const f = new Map(fix); f.set(r.clash[0], z); const q = bbcRoute(L, w, from, to, via, f, deep - 1); if (q && (!best || q.length < best.length)) best = q; }
  return best;
}
// the cells to build for the cheapest walk from [column, height] to [column, height] on world w (through via first, when given;
// fix: columns that may only be stood on at one height); clash: a column the way uses at two heights, and those heights
function bbcWay(L, w, from, to, via, fix) {
  const Z = bbcStands(w, L), T = new Int8Array(BW * BD);
  for (let c = 0; c < BW * BD; c++) { const x = c % BW, y = (c - x) / BW; let z = BH - 1; while (z >= 0 && !bbSolid(w[bbI(x, y, z)])) z--; T[c] = z + 1; }
  const cost = (c, z) => { // blocks to make column c stand at height z (Infinity: it can not)
    if (fix.has(c) && fix.get(c) != z) return Infinity;
    if (z <= T[c]) return z == Z[c] ? 0 : Infinity;
    if (z >= BH - 1) return Infinity;
    const x = c % BW, y = (c - x) / BW;
    for (let k = T[c]; k < z; k++) if (!bbcFree(L, w, x, y, k)) return Infinity;
    return z - T[c];
  };
  const S = (c, z, g) => (c * BH + z) * 2 + g, n = BW * BD * BH * 2, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1);
  const s0 = S(from[0], from[1], via ? 0 : 1), heap = [[0, s0]];
  dist[s0] = 0;
  const push = (d, s) => { heap.push([d, s]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m == i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
  let end = -1;
  while (heap.length) {
    const [d, s] = pop();
    if (d > dist[s]) continue;
    const g = s & 1, z = (s >> 1) % BH, c = ((s >> 1) - z) / BH;
    if (c == to[0] && z == to[1] && g) { end = s; break; }
    const x = c % BW, y = (c - x) / BW;
    for (const [dx, dy] of BBC_D4) {
      const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= BW || b >= BD) continue;
      const nc = bbcCol(a, b);
      for (let nz = z - 1; nz <= z + 1; nz++) {
        const k = cost(nc, nz);
        if (k == Infinity) continue;
        const ng = g || (via && nc == via[0] && nz == via[1]) ? 1 : 0, t = S(nc, nz, ng), nd = d + k + .001; // (+.001: the shorter of two as cheap)
        if (nd < dist[t]) { dist[t] = nd; prev[t] = s; push(nd, t); }
      }
    }
  }
  if (end < 0) return null;
  const hs = new Map(), order = [];
  for (let s = end; s >= 0; s = prev[s]) { const z = (s >> 1) % BH, c = ((s >> 1) - z) / BH; if (!hs.has(c)) { order.unshift(c); hs.set(c, new Set()); } hs.get(c).add(z); }
  const cells = [];
  let clash = null;
  for (const c of order) {
    const zs = [...hs.get(c)], hi = Math.max(...zs), x = c % BW, y = (c - x) / BW;
    if (zs.length > 1 && !clash) clash = [c, zs];
    for (let k = T[c]; k < hi; k++) cells.push([x, y, k]);
  }
  return { cells, clash };
}
// the pen: a minimum cut between the sheep (and the flowers) and the field's edge; each cut column gets a wall two blocks high
function bbcCut(L, gem, plan) {
  const w = L.w, Z = bbcStands(w, L), N = BW * BD, S0 = 2 * N, T0 = 2 * N + 1, INF = 1e6, head = new Int32Array(2 * N + 2).fill(-1), to = [], cap = [], nx = [];
  const wall = c => { const x = c % BW, y = (c - x) / BW; return bbcFree(L, w, x, y, Z[c]) && bbcFree(L, w, x, y, Z[c] + 1) ? 2 : INF; };
  const edge = (a, b, c) => { to.push(b); cap.push(c); nx.push(head[a]); head[a] = to.length - 1; to.push(a); cap.push(0); nx.push(head[b]); head[b] = to.length - 1; };
  for (let c = 0; c < N; c++) {
    if (Z[c] < 0) continue;
    const x = c % BW, y = (c - x) / BW;
    edge(2 * c, 2 * c + 1, wall(c));
    for (const [dx, dy] of BBC_D4) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < BW && b < BD && Z[bbcCol(a, b)] >= 0 && Math.abs(Z[bbcCol(a, b)] - Z[c]) <= 1) edge(2 * c + 1, 2 * bbcCol(a, b), INF); }
    if (x == 0 || y == 0 || x == BW - 1 || y == BD - 1) edge(2 * c + 1, T0, INF);
  }
  // inside: the sheep (with the gem, the flowers and a way from the sheep to them, so they are in the same pen); never a wall
  const inside = L.sheep.map(([x, y]) => bbcCol(x, y));
  if (gem) { const R = bbcWalk(Z, inside[0]), f = bbcCol(L.fl[0], L.fl[1]); if (R.d[f] < 0) return null; for (let c = f; c >= 0; c = R.p[c]) inside.push(c); }
  for (const c of inside) { edge(S0, 2 * c, INF); edge(S0, 2 * c + 1, INF); }
  let flow = 0;
  for (;;) {
    const pe = new Int32Array(2 * N + 2).fill(-1), q = [S0], seen = new Uint8Array(2 * N + 2);
    seen[S0] = 1;
    for (let h = 0; h < q.length && !seen[T0]; h++) for (let e = head[q[h]]; e >= 0; e = nx[e]) if (cap[e] > 0 && !seen[to[e]]) { seen[to[e]] = 1; pe[to[e]] = e; q.push(to[e]); }
    if (!seen[T0]) {
      const cells = [];
      for (let c = 0; c < N; c++) if (seen[2 * c] && !seen[2 * c + 1]) { const x = c % BW, y = (c - x) / BW; cells.push([x, y, Z[c]], [x, y, Z[c] + 1]); }
      return plan(cells);
    }
    let f = INF;
    for (let v = T0; v != S0; v = to[pe[v] ^ 1]) f = Math.min(f, cap[pe[v]]);
    for (let v = T0; v != S0; v = to[pe[v] ^ 1]) { cap[pe[v]] -= f; cap[pe[v] ^ 1] += f; }
    flow += f;
    if (flow >= INF) return null;
  }
}
// a challenge for a length and help level: the ground, the cheapest builds, the budget and the few-blocks star (made once)
const BBC_CACHE = {};
function bbcLevel(id, gv = bbcGv(), as = bbcAs()) {
  const key = id + '~' + gv + '~' + as;
  if (BBC_CACHE[key]) return BBC_CACHE[key];
  const L = bbcGen(id, gv), A = BBC_AS[as], lean = bbcSolve(L, false), gem = bbcSolve(L, true) || lean, plain = bbcPlain(L).length;
  return (BBC_CACHE[key] = { id, gv, as, L, lean, gem, plain, par: lean.n + A.p, budget: Math.max(lean.n + A.b, gem.n + A.g, plain + A.pl + Math.round(plain * A.pf)) });
}
/* the plain build: what a child thinks of first, with no trick (a flat bridge at the near cliff's height along the middle, a step a
   column where it must; stairs straight from the rabbit to the star; every gap in the rocks closed two high). It works; it is
   longer than the cheapest. The budget always has room for it (BBC_AS pl): the challenge is to make it work, the few-blocks star
   is the trick. Cells [x, y, z, block] */
function bbcPlain(L) {
  const o = [], T = (x, y) => { let z = BH - 1; while (z >= 0 && !bbSolid(L.w[bbI(x, y, z)])) z--; return z + 1; };
  const up = (x, y, h) => { for (let z = T(x, y); z < h; z++) o.push([x, y, z, L.blk]); };
  if (L.k == 'cross') {
    const [sx, sy, hl] = L.who[0], [gx, , hr] = L.goal;
    for (let x = sx + 3, i = 0, W = gx - sx - 5; x < gx - 2; x++, i++) up(x, sy, Math.max(hr - (W - i), Math.min(hr + (W - i), hl)));
  } else if (L.k == 'climb') {
    // (a hill on the way is stood on, and the stairs go on down from its top)
    const [rx, ry] = L.who[0], [sx, sy, H] = L.goal;
    let x = sx, y = sy, h = H;
    while (h > 1 && !(x == rx && y == ry)) {
      h = Math.max(h, T(x, y));
      up(x, y, h);
      if (Math.abs(rx - x) >= Math.abs(ry - y)) x += Math.sign(rx - x); else y += Math.sign(ry - y);
      h--;
    }
  } else {
    const Z = bbcStands(L.w, L), [x0, y0, x1, y1] = BBC_SPEC[L.id][1].rg;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if ((x == x0 || x == x1 || y == y0 || y == y1) && Z[bbcCol(x, y)] == 1) up(x, y, 3);
  }
  return o;
}
const bbcApply = (w, cells) => { for (const [x, y, z, v] of cells) w[bbI(x, y, z)] = v; return w; };

/* ---- the save (all new and optional; an older save has none of them): S.bb.cx {id: star bits}, cb {id[~gv]: fewest blocks},
   casu (Auto's step up, 0-3), casf {c, n} failed tests in a row on a challenge ---- */
function bbcS() {
  const b = bbS(), ok = id => Object.prototype.hasOwnProperty.call(BBC_SPEC, id), num = (v, a, z) => (Number.isFinite(+v) ? Math.max(a, Math.min(z, Math.floor(+v))) : 0);
  const ob = o => (o && typeof o == 'object' && !Array.isArray(o) ? o : {});
  if (b.cx != null) { const o = ob(b.cx); b.cx = {}; for (const k in o) if (ok(k) && num(o[k], 0, 7)) b.cx[k] = num(o[k], 0, 7); if (!Object.keys(b.cx).length) delete b.cx; }
  if (b.cb != null) { const o = ob(b.cb); b.cb = {}; for (const k in o) { const [id, g] = k.split('~'); if (ok(id) && (g == null || g == '1' || g == '2') && num(o[k], 1, 999)) b.cb[k] = num(o[k], 1, 999); } if (!Object.keys(b.cb).length) delete b.cb; }
  if (b.casu != null) { const u = num(b.casu, 0, 3); if (u) b.casu = u; else delete b.casu; }
  if (b.casf != null) { const f = ob(b.casf); if (ok(f.c) && num(f.n, 1, 99)) b.casf = { c: f.c, n: num(f.n, 1, 99) }; else delete b.casf; }
  return b;
}
const bbcBits = id => { const b = bbS().cx; return b && b[id] > 0 ? b[id] & 7 : 0; };
const bbcStars = id => bbcBitsN(bbcBits(id));
const bbcBest = (id, gv = bbcGv()) => { const b = bbS().cb; return (b && b[gv ? id + '~' + gv : id]) || 0; };
const bbcDone = g => BBC_IDS.slice(g * BBC_PER, g * BBC_PER + BBC_PER).filter(id => bbcBits(id)).length;
const bbcGOpen = g => g <= 0 || bbcDone(g - 1) >= BB_OPEN_AT || bbcDone(g) > 0;
// a challenge is open when its group is open and it is the group's first, or one before it (or itself, or a later one) is done
function bbcOpen(id) {
  const i = BBC_IDS.indexOf(id), g = Math.floor(i / BBC_PER), f = g * BBC_PER;
  if (i < 0 || !bbcGOpen(g)) return false;
  if (i <= f) return true;
  for (let j = i - 1; j < f + BBC_PER; j++) if (bbcBits(BBC_IDS[j])) return true;
  return false;
}
// Auto after a test: three failed tests in a row on a challenge step the help up (from the next visit); a pass on the first test steps it down
function bbcAsNote(id, ok, first) {
  const b = bbcS();
  let u = b.casu | 0;
  if (!ok) {
    const n = b.casf && b.casf.c == id ? b.casf.n + 1 : 1;
    if (n >= 3) { u++; delete b.casf; } else b.casf = { c: id, n };
  } else { delete b.casf; if (first) u--; }
  u = Math.max(0, Math.min(3, u));
  if (u) b.casu = u; else delete b.casu;
}

/* ---- pictures (SVG in the --a-* roles; no words) ---- */
const BBC_PIC = {
  // a gem (40 x 40)
  gem: () => ghShad(20, 37, 10, 2) + ghP('M8 15L14 6H26L32 15L20 34Z', 'c2') + ghP('M9 15L14.5 7H25.5L31 15L20 32Z', 'c') + ghP('M9 15H31L20 32Z', 'c2', .5) +
    ghP('M14.5 7L17 15H23L25.5 7Z', 'c1') + ghE(15, 10, 2.6, 1.3, 'w', .8, -30),
  // the star the rabbit climbs to (40 x 40)
  star: () => ghP('M20 3L25 14L37 15L28 23L31 35L20 29L9 35L12 23L3 15L15 14Z', 'y2') + ghP('M20 6L24.2 15.4L34 16.4L26.6 23L29 32.6L20 27.6L11 32.6L13.4 23L6 16.4L15.8 15.4Z', 'y') + ghE(16, 14, 3, 1.6, 'w', .7, -30),
  // a block (the budget, the few-blocks star; 40 x 40)
  blk: () => ghP('M20 5L35 13L20 21L5 13Z', 'n1') + ghP('M5 13L20 21V36L5 28Z', 'n2') + ghP('M35 13L20 21V36L35 28Z', 'n3') + ghL('M20 5L35 13L20 21L5 13ZM20 21V36', 'k2', 1, .35),
  // the fail cards (120 x 90): two cliffs and a gap, the animal at the edge
  gap: () => ghR(0, 50, 44, 40, 4, 'g2') + ghR(0, 46, 44, 8, 3, 'g') + ghR(80, 50, 40, 40, 4, 'g2') + ghR(80, 46, 40, 8, 3, 'g') + ghR(44, 80, 36, 10, 0, 'b1', .8) +
    ghL('M48 74Q54 70 60 74T72 74', 'b', 2.4, .8) + ghC(34, 34, 10, 'p2') + ghC(33, 33, 9, 'p') + ghC(36, 31, 1.6, 'k') + ghL('M62 30V58M55 51L62 58L69 51', 'r', 4) +
    ghL('M50 20L74 44M74 20L50 44', 'r', 5, .9),
  // a step too tall: the animal, a tall wall, an arrow up crossed out
  high: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(0, 66, 120, 8, 3, 'g') + ghR(60, 20, 30, 50, 3, 'n2') + ghR(60, 20, 30, 7, 3, 'n1') + ghL('M60 45H90', 'n3', 1.4) +
    ghC(32, 54, 10, 'p2') + ghC(31, 53, 9, 'p') + ghC(35, 51, 1.6, 'k') + ghL('M44 40V12M37 19L44 12L51 19', 'y2', 4) + ghL('M34 14L54 34M54 14L34 34', 'r', 5, .9),
  // a sheep out through a gap in the rocks
  out: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(8, 44, 26, 28, 5, 'e2') + ghR(76, 44, 36, 28, 5, 'e2') + ghR(8, 44, 26, 7, 4, 'e1') + ghR(76, 44, 36, 7, 4, 'e1') +
    ghL('M28 76H88M80 69L88 76L80 83', 'r', 4) + ghC(56, 58, 11, 'w2') + ghC(55, 57, 10, 'w') + ghC(63, 55, 5, 'e2') + ghC(64, 54, 1.4, 'k'),
  // a wall one block high: the sheep hops over it
  low: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(48, 56, 24, 16, 3, 'n2') + ghR(48, 56, 24, 5, 3, 'n1') + ghL('M24 66Q60 0 96 66', 'r', 3, .9) + ghL('M90 56L96 66L86 64', 'r', 3, .9) +
    ghC(60, 28, 11, 'w2') + ghC(59, 27, 10, 'w') + ghC(67, 25, 5, 'e2') + ghC(68, 24, 1.4, 'k'),
};
const bbcPic = (k, cls, vb) => `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${BBC_PIC[k]()}</svg>`;
const BBC_WHYVB = '0 0 120 90';

/* ---- the play screen's cards: the task (its kind, the two skill stars to aim for: the gem and the block count), Go! and the why ---- */
function bbcTaskHtml(K) {
  const k = K.L.k, Kd = BBC_KIND[k], b = bbcBits(K.id), on = m => (b & m ? ' on' : '');
  return `<div class="bb-task bb-ctask" id="bbtask"><p class="bb-tt"><span class="bb-tm">${ico(Kd[1], 22)}${esc(Kd[0])}</span>` +
    (BB_W2 ? `<span>${esc(BB_W2T[k])} ${esc(BB_W2T.rule)}</span>` : '') +
    `<span class="bb-cst" aria-hidden="true"><i class="bb-cs2${on(2)}">${bbcPic('gem', 'bb-csti', '0 0 40 40')}</i>` +
    `<i class="bb-cs3${on(4)}">${bbcPic('blk', 'bb-csti', '0 0 40 40')}<b>${K.par}</b></i></span></p></div>`;
}
const bbcGoHtml = () => `<button class="btn primary bb-cgo" id="bbcgo" aria-disabled="false">${ico('play', 30)}<span>Go!</span></button><div class="bb-why" id="bbwhy" hidden></div>`;

/* ---- the menu's section: the four groups of challenges as picture cards (60-blocks.js bbMenu puts it under the hero) ---- */
function bbcMenuHtml() {
  bbcS();
  const all = BBC_IDS.reduce((a, id) => a + bbcStars(id), 0);
  const card = (id, i) => {
    const ok = bbcOpen(id), sv = bbcStars(id), b = bbcBits(id), K = BBC_KIND[BBC_SPEC[id][0]], best = bbcBest(id);
    return `<button class="bb-bp bb-cx${ok ? '' : ' lock'}${sv ? ' done' : ''}" data-cx="${id}" aria-label="${esc((i % BBC_PER + 1) + '. ' + K[0] + (ok ? ', ' + sv + ' of 3 stars' : ', locked'))}">` +
      `<span class="bb-bpic"><canvas width="200" height="150" data-cxc="${id}" aria-hidden="true"></canvas>${ok ? '' : `<span class="bb-lk">${ico('lock', 26)}</span>`}</span>` +
      `<span class="bb-bpn">${i % BBC_PER + 1}. ${esc(K[0])}</span><span class="bb-bm" aria-hidden="true">${ico(K[1], 18)}` +
      `<i class="bb-cxg${b & 2 ? ' on' : ''}">${bbcPic('gem', 'bb-cxi', '0 0 40 40')}</i><i class="bb-cxg${b & 4 ? ' on' : ''}">${bbcPic('blk', 'bb-cxi', '0 0 40 40')}</i></span>` +
      (ok ? `<span class="bb-bps">${UI.stars(sv, 3, 20)}${best ? `<span>${best} blocks</span>` : ''}</span>` : '') + '</button>';
  };
  const grp = (c, g) => {
    const open = bbcGOpen(g), n = bbcDone(g), ids = BBC_IDS.slice(g * BBC_PER, g * BBC_PER + BBC_PER);
    return `<div class="bb-chap bb-cchap s-${c.id}${open ? '' : ' lock'}" data-cxg="${g}"><h3 class="bb-chh"><span class="bb-chi">${ico(open ? c.ico : 'lock', 24)}</span>` +
      `<span class="bb-cht"><b>${esc(c.n)}</b></span><span class="bb-chn">${n}/${BBC_PER}</span></h3>` +
      `<div class="bb-bpg">${ids.map((id, j) => card(id, g * BBC_PER + j)).join('')}</div></div>`;
  };
  return `<section class="bb-sec bb-csec"><h2>${ico('target', 28)}<span>Challenge</span><span class="bb-sc" aria-label="${all} of ${BBC_IDS.length * 3} stars">${ico('star', 20, 'ic-star')}${all}/${BBC_IDS.length * 3}</span></h2>` +
    BB_CHS.slice(0, BBC_NG).map(grp).join('') + '</section>';
}
// the cards' taps and pictures (jobs: the menu draws one picture a frame)
function bbcMenuWire(jobs) {
  for (const b of $$('[data-cx]')) b.onclick = () => {
    const id = b.dataset.cx;
    if (!bbcOpen(id)) { SFX.wrong(); anim(b, 'sad'); return; }
    if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; }
    SFX.whoosh();
    blockBuilder('c:' + id);
  };
  for (const c of $$('[data-cxc]')) jobs.push(() => bbcMini(c, c.dataset.cxc));
  for (let g = 0; g < BBC_NG; g++) { // each group's row starts at its next challenge
    const nx = BBC_IDS.find((id, i) => Math.floor(i / BBC_PER) == g && bbcOpen(id) && !bbcBits(id)), card = nx && nx != BBC_IDS[g * BBC_PER] && $(`[data-cx="${nx}"]`);
    if (card && card.parentNode) card.parentNode.scrollLeft = Math.max(0, card.offsetLeft - card.parentNode.offsetLeft - 24);
  }
}
// a challenge's picture: its ground, the animals' spot, the goal and the gem marked
function bbcMini(cv, id) {
  const L = bbcGen(id, bbcGv()), cells = [], [x0, y0, x1, y1] = L.zone;
  for (let n = 0; n < L.w.length; n++) { const v = L.w[n], x = n % BW, y = Math.floor(n / BW) % BD; if (v && x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1) cells.push([x, y, Math.floor(n / (BW * BD)), v]); }
  bbMini(cv, cells, { after: (E, x) => { for (const [k, q] of [[L.k == 'climb' ? 'star' : '', L.goal], ['gem', L.k == 'pen' ? null : L.gem]]) if (k && q) bbcStamp(x, k, E.proj(q[0] + .5, q[1] + .5, q[2] + .5), E.a() * 1.1); } });
}

/* ---- the canvas pictures of the scene (made once per kind and size, then stamped) ---- */
const BBC_SPR = {};
function bbcSprite(k, px) {
  const key = k + px;
  if (BBC_SPR[key]) return BBC_SPR[key];
  const c = bbCanvas(px), x = c.getContext('2d'), s = px / 40;
  x.scale(s, s);
  const P = (d, t, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.fill(new Path2D(d)); };
  if (k == 'star') {
    P('M20 2L25.4 13.6L38 15L28.6 23.6L31.4 36L20 29.6L8.6 36L11.4 23.6L2 15L14.6 13.6Z', 'orange');
    P('M20 5.4L24.4 15L34.6 16.2L27 23.2L29.2 33.2L20 28L10.8 33.2L13 23.2L5.4 16.2L15.6 15Z', 'yellow');
    P('M12 15.6L15.6 15L20 5.4L18.4 15.8Z', 'white', .55);
  } else {
    P('M7 15L13.6 5H26.4L33 15L20 35Z', 'blue-2');
    P('M8.6 15L14.4 6.6H25.6L31.4 15L20 32.6Z', 'aqua');
    P('M8.6 15H31.4L20 32.6Z', 'blue-1', .7);
    P('M14.4 6.6L17 15H23L25.6 6.6Z', 'white', .55);
  }
  x.globalAlpha = 1;
  return (BBC_SPR[key] = c);
}
const bbcStamp = (x, k, p, sz) => { x.drawImage(bbcSprite(k, Math.max(32, Math.min(160, Math.round(sz / 16) * 16))), p[0] - sz / 2, p[1] - sz / 2, sz, sz); };

/* ---- the play screen's part (blockBuilder in 60-blocks.js makes it with the scene's own helpers) ----
   K: {L, lean, gem, par, budget}; api: {x (the overlay canvas), outline(i, j, k, fill, stroke, solid, lw), say(t, kind, ms), hint(sel), after(), dpr()} */
function bbcPlay(E, K, api) {
  const L = K.L, A = BBC_AS[K.as], id = L.id, P = { fails: 0, tests: 0, hints: 0, test: null, fail: null, no: null, got: 0, won: 0 };
  E.chal = K;
  E.side = false;
  E.tool = 'build';
  E.sel = L.blk;
  // the view opens on the challenge's area, close enough to tap
  E.home = () => {
    const [x0, y0, x1, y1] = L.zone, wx = x1 - x0 + 1, wy = y1 - y0 + 1, hz = Math.max(L.goal ? L.goal[2] : 3, L.gem ? L.gem[2] : 3) + 1;
    const fit = Math.min(.9 * E.W / (wx + wy), .78 * E.H / ((wx + wy) / 2 + hz));
    E.F = [(x0 + x1 + 1) / 2, (y0 + y1 + 1) / 2, hz / 2];
    E.zoom = Math.max(24 * E.dpr, Math.min(fit, 46 * E.dpr)) / E.a0;
    E.clamp();
  };
  // the walkers: small models that stand still until Go!
  const put = () => { E.animals = L.who.map(([x, y, z, k], i) => ({ k, x, y, z, fx: x, fy: y, fz: z, tx: x, ty: y, tz: z, hop: 1, t: 1, dir: 1, ph: i * 1.7, scr: 1 })); };
  put();
  const left = () => K.budget - bbcUsed(E.w, L);
  P.left = left;
  // can these cells be built (inside the area, not on a marked spot, and blocks left)?
  P.can = cells => {
    if (P.test) return { kind: 'none' };
    const bad = cells.find(([a, b, z]) => !bbcFree(L, E.w, a, b, z));
    if (bad) return { kind: 'cno', at: bad.slice(0, 3) };
    if (cells.length > left()) return { kind: 'cnone' };
    return null;
  };
  const tap0 = E.tap;
  P.tap = (px, py) => {
    if (P.test) return { kind: 'none' };
    if (E.tool == 'break') { // only the child's own blocks can be taken back
      const h = E.hit(px, py, q => !q.ghost);
      if (!h) return { kind: 'none' };
      const n = bbI(h.i, h.j, h.k);
      if (!E.w[n] || E.w[n] == L.w[n]) return { kind: 'cno', at: [h.i, h.j, h.k], lock: 1 };
      return tap0(px, py);
    }
    const t = E.target(px, py);
    if (!t || t.high) return tap0(px, py);
    const no = P.can([[t.i, t.j, t.k]]);
    return no || tap0(px, py);
  };
  E.tap = P.tap;
  // the chip: blocks left (red when there are none)
  P.chip = () => {
    const n = left(), c = $('#bbcl'), b = $('#bbcln');
    if (b) b.textContent = String(n);
    if (c) { c.setAttribute('aria-label', n + ' blocks'); c.classList.toggle('none', n <= 0); }
    const g = $('#bbcgo');
    if (g) g.setAttribute('aria-disabled', P.test ? 'true' : 'false');
  };
  P.changed = () => { P.fail = null; const y = $('#bbwhy'); if (y) y.hidden = true; P.chip(); };
  // a refused tap: the spot pulses red; out of blocks the chip shakes and Break shines
  P.result = r => {
    if (r.kind == 'cno') { SFX.wrong(); P.no = { at: r.at, t: performance.now() }; return true; }
    if (r.kind == 'cnone') {
      SFX.wrong();
      const c = $('#bbcl');
      anim(c, 'sad');
      api.hint('#bbm-break');
      if (BB_W2) api.say(BB_W2T.none, 'try', 2400);
      return true;
    }
    return false;
  };
  /* Go!: the test, played out. The walkers follow the way the test found (one behind the other), the gem sparkles when taken;
     then a pass ends the challenge, a fail shows where and why and the walkers go back */
  P.go = () => {
    if (P.test || P.won) return;
    const r = bbcCheck(E.w, L), now = performance.now(), calm = bbCalm();
    P.tests++;
    P.fail = null;
    const y = $('#bbwhy');
    if (y) y.hidden = true;
    const q = r.paths.map((p, i) => { const s = p ? p.slice(1) : wander(i); return { p: s, all: [L.who[i].slice(0, 3)].concat(s), d: L.k == 'cross' ? i * .75 : 0 }; });
    P.test = { r, t0: now, q, back: 0 };
    SFX.whoosh();
    if (calm) for (const [i, an] of E.animals.entries()) { const p = q[i].p; if (p.length) { const e = p[p.length - 1]; Object.assign(an, { x: e[0], y: e[1], z: e[2], fx: e[0], fy: e[1], fz: e[2], tx: e[0], ty: e[1], tz: e[2], hop: 1 }); q[i].p = []; } }
    P.chip();
  };
  // a sheep that stays in walks a few steps about the pen (cosmetic: the way back and forth to a column next to it)
  const wander = i => {
    if (L.k != 'pen') return [];
    const Z = bbcStands(E.w, L), [x, y] = L.who[i], o = [];
    let c = [x, y];
    for (let s = 0; s < 4; s++) {
      const nb = BBC_D4.map(([dx, dy]) => [c[0] + dx, c[1] + dy]).filter(([a, b]) => a > 0 && b > 0 && a < BW - 1 && b < BD - 1 && Z[bbcCol(a, b)] == 1);
      if (!nb.length) break;
      c = nb[(i * 3 + s * 7) % nb.length];
      o.push([c[0], c[1], 1]);
    }
    return o;
  };
  // one frame of the test: each walker takes its next step when it has landed
  P.step = (dt, now) => {
    const T = P.test;
    if (!T) return;
    const t = (now - T.t0) / 1000;
    let busy = false;
    E.animals.forEach((an, i) => {
      const q = T.q[i];
      if (!q) return;
      if (an.hop < 1) { busy = true; return; }
      if (!q.p.length || t < q.d) { if (q.p.length) busy = true; return; }
      const [x, y, z] = q.p.shift(), p0 = E.proj(an.x + .5, an.y + .5, an.z), p1 = E.proj(x + .5, y + .5, z);
      Object.assign(an, { fx: an.x, fy: an.y, fz: an.z, tx: x, ty: y, tz: z, hop: 0, dir: Math.abs(p1[0] - p0[0]) > 1 ? Math.sign(p1[0] - p0[0]) : an.dir });
      if (!T.back && L.gem && L.k != 'pen' && x == L.gem[0] && y == L.gem[1] && z == L.gem[2] && !P.got) { P.got = 1; api.burst(L.gem, 'gem'); }
      busy = true;
    });
    if (busy) return;
    if (T.back) { P.test = null; P.got = 0; P.chip(); return; }
    if (T.done) return;
    T.done = 1;
    if (T.r.ok) { P.won = 1; api.win(T.r); return; }
    // the fail: where and why, in the scene and on the card; the walkers then go back to where they started
    P.fails++;
    bbcAsNote(id, false, false);
    save();
    P.fail = { at: T.r.fail.at, why: T.r.fail.why, t: now };
    [7, 4, 0].forEach((d, k) => tone(NOTE(72 + d), .16, k * .12, 'triangle', .05));
    const y = $('#bbwhy');
    if (y) {
      y.innerHTML = bbcPic(P.fail.why, 'bb-whyi', BBC_WHYVB) + (BB_W2 ? `<b>${esc(BB_W2T[P.fail.why])}</b>` : '');
      y.className = 'bb-why k-' + P.fail.why;
      y.hidden = false;
    }
    if (A.hint && P.fails >= A.hn && P.hints < A.hint) P.hints++;
    setTimeout(() => {
      if (BB !== E || P.test !== T) return;
      T.back = 1;
      E.animals.forEach((an, i) => {
        const home = L.who[i], q = T.q[i];
        if (bbCalm() || !q) { Object.assign(an, { x: home[0], y: home[1], z: home[2], fx: home[0], fy: home[1], fz: home[2], tx: home[0], ty: home[1], tz: home[2], hop: 1 }); if (q) q.p = []; }
        else { q.p = q.all.slice(0, -1).reverse(); q.d = 0; }
      });
      T.t0 = performance.now();
    }, bbCalm() ? 0 : 1500);
  };
  // the see-through blocks of help: the first blocks of the cheapest build that are not built yet
  const hints = () => {
    if (!P.hints) return [];
    return K.lean.cells.slice(0, P.hints).filter(c => !bbSolid(E.get(c[0], c[1], c[2]))); // (the same few: help never shows the whole build)
  };
  // the overlay: the star and the gem, the column at fault, a refused spot, the help's see-through blocks
  P.draw = now => {
    const x = api.x(), a = E.a(), calm = bbCalm(), bob = calm ? 0 : Math.sin(now / 420) * .08;
    for (const [k, q] of [['star', L.k == 'climb' ? L.goal : null], ['gem', L.k == 'pen' ? null : L.gem]]) {
      if (!q || (k == 'gem' && P.got) || (k == 'star' && P.won)) continue;
      bbcStamp(x, k, E.proj(q[0] + .5, q[1] + .5, q[2] + .45 + bob), a * (k == 'star' ? 1.15 : .9));
    }
    if (L.k == 'pen' && P.test && P.test.r.gem && !P.test.back) { const q = L.fl; bbcStamp(x, 'gem', E.proj(q[0] + .5, q[1] + .5, q[2] + 1.2 + bob), a * .7); }
    for (const c of hints()) {
      api.outline(c[0], c[1], c[2], bbA('white', .32), null, true);
      x.setLineDash([a * .18, a * .1]);
      api.outline(c[0], c[1], c[2], null, bbCol('white'), false, Math.max(1.5, a * .05));
      x.setLineDash([]);
    }
    if (P.fail) {
      const u = calm ? 1 : .55 + .45 * Math.sin((now - P.fail.t) / 160), [i, j, k] = P.fail.at;
      x.globalAlpha = .4 + .4 * u;
      api.outline(i, j, k, bbA('red', .35), bbCol('red'), false, Math.max(3, a * .1));
      x.globalAlpha = 1;
    }
    if (P.no && now - P.no.t < 700) {
      const [i, j, k] = P.no.at;
      x.globalAlpha = 1 - (now - P.no.t) / 700;
      api.outline(i, j, k, bbA('red', .25), bbCol('red'), false, Math.max(2, a * .07));
      x.globalAlpha = 1;
    }
  };
  P.quit = () => { if (!P.won && P.tests) save(); };
  return P;
}

/* ---- a passed challenge: stars by skill kept for good, the fewest blocks kept, coins for new stars, what opened ---- */
function bbcWin(K, r) {
  const L = K.L, id = L.id, b = bbcS(), bits = bbcRate(r, K.par), old = bbcBits(id), before = [0, 1, 2, 3].map(bbcGOpen), first = (BB && BB.chp && BB.chp.tests) == 1;
  const nb = old | bits, cx = b.cx = b.cx || {}, cb = b.cb = b.cb || {}, bk = L.gv ? id + '~' + L.gv : id, best0 = cb[bk] || 0;
  cx[id] = nb;
  if (BB && BB.chp) { BB.chp.won = 1; bbHalfSave(BB); }
  if (typeof xgRun == 'function') xgRun('blocks', bits); // HERO-XGAME: daily challenges
  if (!best0 || r.n < best0) cb[bk] = r.n;
  bbcAsNote(id, true, first);
  const coins = Math.max(0, bbcBitsN(nb) - bbcBitsN(old)) * 3 + 1;
  S.coins += coins;
  save();
  SFX.fanfare();
  if (S.voice) say(bbcBitsN(bits) == 3 ? 'Perfect build! Three stars!' : 'You built it!');
  const lines = [];
  BB_CHS.slice(0, BBC_NG).forEach((c, g) => { if (!before[g] && bbcGOpen(g)) lines.push(['map', `${esc(c.n)} is open!`]); });
  const i = BBC_IDS.indexOf(id), nx = BBC_IDS.find((q, j) => j > i && bbcOpen(q) && !bbcBits(q));
  if (nx && !lines.length) lines.push(['go', `Next: ${esc(bbcName(nx))}`]);
  if (BB_W2 && best0 && r.n < best0) lines.unshift(['trophy', esc(BB_W2T.best)]);
  let pic = '';
  try {
    const c = bbCanvas(360, 240), [x0, y0, x1, y1] = L.zone, cells = [];
    for (let n = 0; n < BB.w.length; n++) { const v = BB.w[n], x = n % BW, y = Math.floor(n / BW) % BD; if (v && x >= x0 && x <= x1 && y >= y0 && y <= y1) cells.push([x, y, Math.floor(n / (BW * BD)), v]); }
    bbMini(c, cells);
    pic = `<img class="bb-epic" src="${c.toDataURL()}" alt="${esc(bbcName(id))}">`;
  } catch (e) { pic = ''; }
  const on = k => (bits & k ? ' on' : ''), row = `<div class="bb-csr" aria-hidden="true"><span class="bb-csr1${on(1)}">${ico('check', 26)}</span>` +
    `<span class="bb-csr2${on(2)}">${bbcPic('gem', 'bb-csri', '0 0 40 40')}</span><span class="bb-csr3${on(4)}">${bbcPic('blk', 'bb-csri', '0 0 40 40')}<b>${K.par}</b></span></div>`;
  const o = GH.end('blocks', { win: true, title: 'Nice building!', stars: bbcBitsN(bits), pic: pic || undefined, extra: row,
    stats: [[String(r.n), 'blocks', 'blocks'], ['+' + coins, 'coins', 'coin']], lines,
    btns: NAV.end3({ again: 'bbre', next: nx ? 'bbnx' : '', home: 'bbls' }) });
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#bbnx')) o.querySelector('#bbnx').onclick = () => go(() => blockBuilder('c:' + nx));
  o.querySelector('#bbre').onclick = () => go(() => blockBuilder('c:' + id));
  o.querySelector('#bbls').onclick = () => go(() => { gtStop(); home(); });
  return o;
}

var GAMES3_VER='v235'; // last line: the whole file ran (checked by dataReady() before the app starts)
