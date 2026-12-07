/* Whistlestop games2 v221. BUILT by tools/build.py from 49-game-art.css, 49-game-skyhop.css, 49-game-snack.css, 59c-fx2.js, 65-game-snack.js, 67-game-skyhop.js: never edit by hand.
   index.html v221 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v221.js. */
(function(){var s=document.createElement('style');s.id='css-games2';s.textContent="/* G-ART2 Art Studio: drawn tool icons, picture packs, the gallery, Done, pixel art you can move and zoom (src/js/70-art.js,\n   66-colornum.js, 72-shapes.js). Tokens only; motion on transform and opacity, a few times at most, nothing in calm mode or with\n   reduced motion. Lives in games2.<VER>.js (its name matches the games2 part), loaded with the Game Room. */\n.art-ic{display:inline-block;vertical-align:middle;flex:none}\n.sttabs .tab{display:inline-flex;align-items:center;gap:6px;padding:6px 12px}\n.art-menu{padding-bottom:var(--s-6)}\n.stmodes.art-tools{gap:4px}\n.stmodes .art-tool,.stpals .stp{padding:0;min-width:var(--tap);width:var(--tap);display:inline-grid;place-items:center}\n.btn.art-done{min-height:var(--tap-pk);min-width:160px;align-self:center;font-size:var(--fs-4);gap:8px;display:inline-flex;align-items:center;justify-content:center}\n.stbar .art-done{width:100%;max-width:320px}\n.cbpal .art-done{min-width:120px}\n/* menu: next goal, today's picture, packs */\n.art-goal{display:flex;align-items:center;gap:var(--s-3);background:var(--surface);border-radius:var(--r-card);padding:var(--s-3) var(--s-4);margin:var(--s-2) 0;box-shadow:0 3px 0 var(--ledge-soft);color:var(--ink)}\n.art-goal>.ic{color:var(--read)}\n.art-goal p{flex:1;margin:0;display:flex;flex-direction:column;font-size:var(--fs-3);line-height:var(--lh-3)}\n.art-goal p b{font-size:var(--fs-2);color:var(--ink-2)}\n.art-stars{display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-3);white-space:nowrap;color:var(--ink)}\n.art-stars .ic,.art-badge .ic,.art-lv .ic{color:var(--star)}\n.art-day{display:flex;align-items:center;gap:var(--s-3);width:100%;text-align:left;padding:var(--s-2) var(--s-3);margin:var(--s-2) 0 var(--s-3);background:var(--read-tint);border-radius:var(--r-card);min-height:var(--tap-primary)}\n.art-day .art-th{width:72px;height:72px;flex:none;border-radius:var(--r-btn);overflow:hidden;background:var(--surface)}\n.art-day .gi{flex:1;display:flex;flex-direction:column}\n.art-day .gt{font-size:var(--fs-4);font-weight:700}\n.art-th{display:block;width:100%;height:100%}\n.art-th svg,.art-th img{display:block;width:100%;height:100%;border-radius:12px}\n.art-th.px{width:96px;height:96px}\n.art-pack h2{display:flex;align-items:center;gap:var(--s-2)}\n.art-pack h2 small{margin-left:auto;font-size:var(--fs-2);color:var(--ink-2);display:inline-flex;align-items:center;gap:4px}\n.art-pk{grid-template-columns:repeat(auto-fill,minmax(100px,1fr))}\n.sttile{position:relative}\n.sttile.lock .art-th{opacity:.35}\n.sttile.done{box-shadow:0 0 0 3px var(--star) inset}\n.art-badge{position:absolute;right:6px;top:6px;width:32px;height:32px;border-radius:50%;background:var(--surface);display:grid;place-items:center;box-shadow:0 2px 0 var(--ledge-soft)}\n.art-badge.lk .ic{color:var(--ink-2)}\n.art-badge.hrt .ic{color:var(--danger)}\n.art-empty{display:flex;flex-direction:column;align-items:center;gap:var(--s-2);text-align:center;color:var(--ink-2);font-size:var(--fs-3);margin:var(--s-6) 0}\n.art-more{display:flex;align-items:center;gap:6px;justify-content:center}\n.btn.art-new{width:100%;background:var(--read-tint);margin:var(--s-2) 0}\n.btn.art-new .gi{flex:1;display:flex;flex-direction:column}\n.btn.art-new.neon{background:var(--ill-ink);color:var(--ill-white)}\n.btn.art-new.neon .small{color:var(--ill-pink-1)}\n.art-lv{display:inline-flex;vertical-align:middle}\n.art-dot{display:inline-block;border-radius:50%;background:var(--ink);vertical-align:middle}\n/* the mode chooser */\n.art-chooser{background:var(--surface);color:var(--ink);border-radius:var(--r-hero);padding:var(--s-5);max-width:520px;width:92vw;text-align:center;max-height:92vh;overflow-y:auto}\n.art-chooser h2{margin:0 0 10px}\n.art-mode{width:100%}\n.art-mrow{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2);padding:var(--s-3);border-radius:var(--r-card);background:var(--surface-2);margin-top:var(--s-2)}\n.art-mrow>div{display:flex;flex-wrap:wrap;gap:6px;width:100%;justify-content:center}\n.art-mrow .btn{display:inline-flex;align-items:center;gap:4px}\n.art-cx{margin-top:10px}\n/* the pixel picture: a window you can move and zoom */\n.pxv{position:relative;overflow:hidden;border-radius:var(--r-btn);background:var(--surface-2);box-shadow:0 4px 0 var(--ledge-soft)}\n.pxv canvas{position:absolute;left:0;top:0;border-radius:0;box-shadow:none;background:var(--surface)}\n/* sparkles over a finished picture (drawn; never in calm mode or with reduced motion) */\n.art-spk{position:fixed;pointer-events:none;z-index:80}\n.art-spk svg{position:absolute;transform:translate(-50%,-50%) scale(0);animation:art-pop var(--t-cele) var(--ease) both}\n@keyframes art-pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(0)}45%{opacity:1;transform:translate(-50%,-50%) scale(1.25) rotate(45deg)}100%{opacity:0;transform:translate(-50%,-50%) scale(.6) rotate(90deg)}}\nhtml.calm .art-spk{display:none}\n@media (prefers-reduced-motion:reduce){.art-spk{display:none}}\n/* the finished picture in a frame, with one shine */\n.gh-epic.made>.art-frame{position:relative;box-sizing:border-box;padding:8px;background:var(--ill-brown);border-radius:var(--r-btn);box-shadow:inset 0 0 0 3px var(--ill-brown-2),0 4px 0 var(--ledge-soft);overflow:hidden}\n.art-frame>svg,.art-frame>img{display:block;width:100%;height:100%;border-radius:4px;background:var(--surface)}\n.art-frame img.px{image-rendering:pixelated}\n.art-shine{position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,var(--hi) 50%,transparent 65%);transform:translateX(-120%);animation:art-shine var(--t-xl) var(--ease) .5s 2 both;pointer-events:none}\n@keyframes art-shine{to{transform:translateX(120%)}}\nhtml.calm .art-shine{display:none}\n@media (prefers-reduced-motion:reduce){.art-shine{display:none}}\n/* glitter twinkles a few times */\n#stsvg .tw{animation:art-tw var(--t-loop) ease-in-out 3}\n#stsvg .tw2{animation-delay:.6s}\n@keyframes art-tw{50%{opacity:.15}}\n/* the gallery's big view */\n.art-big{text-align:center}\n.art-big canvas,.art-bp{display:block;margin:0 auto var(--s-2);width:min(78vw,46vh,360px);height:min(78vw,46vh,360px);border-radius:var(--r-btn);overflow:hidden;background:var(--surface-2)}\n.art-bp svg,.art-bp img{display:block;width:100%;height:100%}\n.art-big h2{margin:var(--s-2) 0 0}\n.art-acts{flex-wrap:wrap;justify-content:center}\n.art-acts #ghrt.on .ic{color:var(--danger)}\n.art-mode.s-read{background:var(--read-tint)}.art-mode.s-es{background:var(--math-tint)}\n.art-mrow.s-math{background:var(--star-tint)}.art-mrow.s-es{background:var(--es-tint)}\n/* ---- HERO-ART (AART, src/js/73-artx.js): paper grain over the page, the three-mode menu, the pixel window's edges, a finished\n   picture coming alive in a frame. Tokens only; motion is transform and opacity, two seconds at most, none in calm mode. ---- */\n.aa-paper{position:relative}\n.aa-paper::after{content:'';position:absolute;inset:0;border-radius:inherit;background-image:var(--aa-paper);background-size:128px 128px;pointer-events:none;z-index:2}\n.shwrap.aa-paper svg{background:var(--ill-cream-1)}\n.aa-pic .shl{paint-order:stroke;stroke:var(--ill-cream-1);stroke-width:3px;stroke-linejoin:round}\n/* the modes: three big picture buttons and My gallery */\n.aa-modes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:var(--s-2);max-width:960px;margin:var(--s-2) auto;flex-wrap:nowrap;width:100%}\n.aa-modes .btn.tab.aa-mode{display:flex;align-items:center;justify-content:center;gap:var(--s-2);min-height:var(--tap-pk);padding:var(--s-1) var(--s-3);border-radius:var(--r-card);\n  font-family:var(--font-display);font-size:var(--fs-4);font-weight:700;background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}\n.aa-modes .btn.tab.aa-mode.on{background:var(--read-tint);color:var(--ink);box-shadow:inset 0 0 0 3px var(--read),0 4px 0 var(--read)}\n.aa-mi{width:44px;height:44px;flex:none;display:block}\n.aa-modes .aa-m-gallery{font-size:var(--fs-3);padding:var(--s-1) var(--s-4)}\n.aa-sec{margin-top:var(--s-4)}\n.aa-h{display:flex;align-items:center;gap:var(--s-2)}\n.aa-menu .art-pk{grid-template-columns:repeat(auto-fill,minmax(108px,1fr))}\n@media (max-width:560px){\n  .aa-modes{grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\n  .aa-modes .btn.tab.aa-mode{flex-direction:column;gap:2px;font-size:var(--fs-2);padding:6px 2px;line-height:1.15}\n  .aa-modes .aa-m-gallery{font-size:var(--fs-2);padding:6px 2px}\n  .aa-mi{width:38px;height:38px}\n}\n/* the pixel window shows whole squares; a soft edge and an arrow say where the picture goes on */\n.pxv .aa-more{position:absolute;display:grid;place-items:center;pointer-events:none;opacity:0;transition:opacity var(--t) var(--ease);z-index:1;color:var(--ink)}\n.pxv .aa-more.on{opacity:1}\n.pxv .aa-more i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--surface);box-shadow:0 2px 0 var(--ledge-soft),0 4px 10px var(--drop)}\n.pxv .aa-more.b{left:0;right:0;bottom:0;height:40px;background:linear-gradient(var(--hi-0) 40%,var(--wash))}\n.pxv .aa-more.t{left:0;right:0;top:0;height:40px;background:linear-gradient(var(--wash),var(--hi-0) 60%)}\n.pxv .aa-more.r{top:0;bottom:0;right:0;width:44px;background:linear-gradient(90deg,var(--hi-0),var(--wash))}\n.pxv .aa-more.l{top:0;bottom:0;left:0;width:44px;background:linear-gradient(90deg,var(--wash),var(--hi-0))}\n.pxv .aa-more.t svg{transform:rotate(180deg)}.pxv .aa-more.r svg{transform:rotate(-90deg)}.pxv .aa-more.l svg{transform:rotate(90deg)}\n.pxv canvas.aa-glide{transition:transform var(--t-slow) var(--ease)}\nhtml.calm .pxv canvas.aa-glide{transition:none}\n@media (prefers-reduced-motion:reduce){.pxv canvas.aa-glide{transition:none}}\n/* a finished picture comes alive: it lifts into a frame in the middle of the screen, its parts move, sparkles; then the end card */\n.aa-live{position:fixed;inset:0;z-index:80;pointer-events:none;transition:opacity var(--t-slow) var(--ease)}\n.aa-live::before{content:'';position:absolute;inset:0;background:var(--wash);animation:aa-in var(--t-slow) var(--ease) both}\n.aa-live.out{opacity:0}\n.aa-lf{position:absolute;animation:aa-lift 2s var(--ease) both}\n.aa-fr{position:absolute;inset:0}\n.aa-fr::before{content:'';position:absolute;inset:-13px;border-radius:var(--r-btn);background:var(--ill-brown);box-shadow:inset 0 0 0 4px var(--ill-brown-2),inset 0 0 0 7px var(--ill-brown-1),0 12px 26px var(--drop);animation:aa-in var(--t-slow) var(--ease) .2s both}\n.aa-pp{position:absolute;inset:0;border-radius:6px;overflow:hidden;background:var(--ill-cream-1)}\n.aa-pp>svg,.aa-pp>canvas{display:block;width:100%;height:100%}\n.aa-pp::after{content:'';position:absolute;inset:0;background:linear-gradient(105deg,var(--hi-0) 35%,var(--hi) 50%,var(--hi-0) 65%);transform:translateX(-120%);animation:art-shine var(--t-xl) var(--ease) .9s both}\n.aa-kn .aa-pp{background:var(--ill-ink)}\n.aa-sp{position:absolute;transform:translate(-50%,-50%) scale(0);animation:art-pop var(--t-cele) var(--ease) both}\n@keyframes aa-in{from{opacity:0}to{opacity:1}}\n@keyframes aa-lift{0%{transform:none}20%{transform:translate(var(--dx),var(--dy)) scale(calc(var(--sc)*1.06)) rotate(-3deg)}30%,100%{transform:translate(var(--dx),var(--dy)) scale(var(--sc)) rotate(-1.5deg)}}\n.aa-live .aa-eye{transform-box:fill-box;transform-origin:center;animation:aa-blink 2s linear both}\n@keyframes aa-blink{0%,36%,44%,68%,76%,100%{transform:none}40%,72%{transform:scaleY(.08)}}\n.aa-live :is(.aa-wave,.aa-flap,.aa-flapl,.aa-flapr,.aa-nod,.aa-sway){animation:aa-wave 1.5s ease-in-out .45s both;--a:9deg}\n.aa-live .aa-flapr{--a:-10deg}.aa-live .aa-flapl{--a:10deg}.aa-live .aa-flap{--a:-7deg}.aa-live .aa-nod{--a:5deg}.aa-live .aa-sway{--a:4deg}\n.aa-live .aa-eye.aa-nod{animation:aa-wave 1.5s ease-in-out .45s both;transform-box:view-box}\n@keyframes aa-wave{0%,100%{transform:none}17%,50%,83%{transform:rotate(var(--a))}33%,67%{transform:rotate(calc(var(--a)*-.7))}}\n.aa-live :is(.aa-bob,.aa-drift){animation:aa-bob 1.5s ease-in-out .45s both}\n.aa-live .aa-drift{--bx:7px;--by:0px}\n@keyframes aa-bob{0%,100%{transform:none}25%,75%{transform:translate(var(--bx,0px),var(--by,-5px))}50%{transform:translate(calc(var(--bx,0px)*-.6),calc(var(--by,-5px)*-.4))}}\n.aa-live .aa-tw{animation:aa-tw 1.5s ease-in-out .3s both}\n@keyframes aa-tw{0%,100%{transform:none;opacity:1}25%,75%{transform:scale(1.25) rotate(18deg);opacity:.75}50%{transform:scale(.9)}}\n.aa-live .aa-flame{animation:aa-flame 1.6s ease-in-out .3s both}\n@keyframes aa-flame{0%,100%{transform:none}20%,60%{transform:scaleY(1.22)}40%,80%{transform:scaleY(.88)}}\n.aa-kt .aa-pp>svg,.aa-kb .aa-pp>canvas,.aa-kn .aa-pp>canvas{animation:aa-breathe 1.5s ease-in-out .45s both}\n@keyframes aa-breathe{0%,100%{transform:none}30%{transform:scale(1.05) rotate(2deg)}65%{transform:scale(1.03) rotate(-2deg)}}\nhtml.calm .aa-live{display:none}\n@media (prefers-reduced-motion:reduce){.aa-live{display:none}}\n/* HERO-ART-PLAY: the Challenge (src/js/73c-art-play.js): the card, the path of levels, the board of squares, the stamps, the why\n   of a fail (tokens only; the look's ring runs for the level's own time, --d, set by the game) */\n.ach-card .ach-kp{width:44px;height:44px;flex:none}\n.ach-cs{display:flex;align-items:center;gap:var(--s-1);flex-wrap:wrap;font-size:var(--fs-2)}\n.ach-menu{padding:var(--s-3) var(--s-4) var(--s-6)}\n.ach-how{display:flex;align-items:center;justify-content:center;gap:var(--s-2);margin:0 0 var(--s-4);color:var(--ink-2)}\n.ach-how .ach-kp{width:40px;height:40px}.ach-hc{display:flex;gap:var(--s-1)}.ach-hs{width:28px;height:28px;display:block}\n.ach-path{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:var(--s-3);max-width:820px;margin:0 auto}\n.btn.ach-lv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-1);min-height:120px;padding:var(--s-2);background:var(--surface)}\n.btn.ach-lv.nx{box-shadow:0 0 0 4px var(--read-tint),var(--ledge) var(--read-shade)}\n.btn.ach-lv.lock{background:var(--surface-2);color:var(--ink-3)}\n.ach-ln{position:absolute;left:var(--s-2);top:var(--s-1);font-size:var(--fs-3);font-weight:800;color:var(--ink-2)}\n.ach-lv .ach-kp{width:48px;height:48px}.ach-lb{font-size:var(--fs-2);color:var(--ink-2)}\n.ach-wrap{--cs:64px;display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;grid-template-areas:'board task' 'board side';gap:var(--s-3) var(--s-5);align-items:start;justify-content:center;padding:var(--s-3) var(--s-4);overflow:auto;flex:1;min-height:0}\n.ach-task{grid-area:task;display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2);max-width:420px}\n.ach-task>.ach-kp{width:44px;height:44px;flex:none}\n.ach-tt{margin:0;flex:1;min-width:160px;font-size:var(--fs-3);font-weight:700}\n.ach-ring{width:44px;height:44px;flex:none;transform:rotate(-90deg)}\n.ach-ring circle{fill:none;stroke:var(--line);stroke-width:6}\n.ach-ring .ach-rf{stroke:var(--read-shade);stroke-dasharray:100.6;stroke-dashoffset:0;animation:ach-ring var(--d) linear forwards}\n.ach-wrap:has(.ach-board:not(.show)) .ach-rf{animation:none;stroke-dashoffset:100.6}\n@keyframes ach-ring{to{stroke-dashoffset:100.6}}\n.ach-bw{grid-area:board;position:relative;display:grid;grid-template-columns:auto auto;grid-template-areas:'. x' 'y b';align-self:center}\n.ach-board{grid-area:b;position:relative;display:grid;grid-template-columns:repeat(var(--w),var(--cs));grid-auto-rows:var(--cs);gap:3px;padding:6px;border-radius:var(--r-btn);background:var(--ill-cream-2);box-shadow:var(--ledge-soft)}\n.ach-board.show{box-shadow:0 0 0 4px var(--read-shade)}\n.ach-board.locked{pointer-events:none}\n.ach-c{display:grid;place-items:center;width:var(--cs);height:var(--cs);padding:0;border:0;border-radius:var(--r-chip);background:var(--surface);box-shadow:inset 0 0 0 1px var(--line);cursor:pointer;touch-action:manipulation}\n.ach-c svg{width:84%;height:84%;display:block}\n.ach-c.giv{background:var(--surface-2)}\n.ach-c.out{background:transparent;box-shadow:none}\n.k-frac .ach-c:not(.out){box-shadow:inset 0 0 0 3px var(--ink)}\n.ach-c:disabled{cursor:default;opacity:1}\n.ach-c.pop svg{animation:ach-pop var(--t-slow) var(--ease)}\n@keyframes ach-pop{from{transform:scale(.6)}to{transform:none}}\n.k-mirror .ach-board::after,.k-mirror2 .ach-board::after{content:'';position:absolute;top:0;bottom:0;left:50%;border-left:3px dashed var(--ink);pointer-events:none}\n.k-mirror2 .ach-board::before{content:'';position:absolute;left:0;right:0;top:50%;border-top:3px dashed var(--ink);pointer-events:none}\n.ach-ax{display:grid;gap:3px;font-size:var(--fs-2);font-weight:800;color:var(--ink-2);text-align:center}\n.ach-ax i{font-style:normal;display:grid;place-items:center}\n.ach-axx{grid-area:x;grid-template-columns:repeat(var(--w),var(--cs));padding:0 6px;height:28px}\n.ach-axy{grid-area:y;grid-auto-rows:var(--cs);padding:6px 0;width:28px}\n.xy .ach-bw{grid-template-areas:'y b' '. x'}\n.ach-side{grid-area:side;display:flex;flex-direction:column;gap:var(--s-3)}\n.ach-pal{display:flex;flex-wrap:wrap;gap:var(--s-2)}\n.btn.ach-st{width:64px;height:64px;min-width:0;padding:6px;background:var(--surface)}\n.btn.ach-st svg{width:100%;height:100%}\n.btn.ach-st.on{box-shadow:0 0 0 4px var(--ink),var(--ledge-soft);transform:translateY(-2px)}\n.ach-acts{display:flex;gap:var(--s-2);flex-wrap:wrap}\n.btn.ach-pk{position:relative;min-width:64px;height:64px;padding:0 var(--s-3);gap:var(--s-1)}\n.ach-pkn{display:flex;flex-direction:column;gap:3px}.ach-pkn i{width:9px;height:9px;border-radius:50%;background:var(--read-shade)}.ach-pkn i.used{background:var(--line)}\n.btn.ach-done{min-height:64px;flex:1;min-width:120px;font-size:var(--fs-4)}\n.ach-chips{display:flex;flex-wrap:wrap;gap:var(--s-1);width:100%}\n.btn.ach-chip{min-height:48px;padding:var(--s-1) var(--s-2);gap:var(--s-1);font-size:var(--fs-3);background:var(--surface)}\n.btn.ach-chip .ach-hs{width:24px;height:24px}\n.ach-fr{display:flex;flex-wrap:wrap;gap:var(--s-3);width:100%}\n.ach-frc{display:flex;align-items:center;gap:var(--s-2);padding:var(--s-2);border-radius:var(--r-btn);background:var(--surface);box-shadow:var(--ledge-soft)}\n.ach-frc .ach-hs{width:32px;height:32px}\n.ach-frn{display:flex;flex-direction:column;align-items:center;font-size:var(--fs-4);line-height:1.05}\n.ach-frn b+b{border-top:3px solid var(--ink);padding-top:2px}\n.ach-pie{width:44px;height:44px}\n/* Pre-K and K: every square and every button 96 px or more, taps only */\n.ach-wrap.g0{--cs:96px}\n.g0 .btn.ach-st,.g0 .btn.ach-pk{width:96px;height:96px}\n.g0 .btn.ach-done{min-height:96px}\n.g0 .ach-c svg{width:78%;height:78%}\n/* the end card */\n.ach-mine{display:grid;place-items:center;padding:6px}\n.ach-mine .ach-bsv{width:100%;height:100%}\n.ach-why{display:flex;align-items:center;justify-content:center;gap:var(--s-3);flex-wrap:wrap}\n.ach-tgt{display:flex;align-items:flex-start;gap:var(--s-1)}\n.ach-tgt .ach-bsv{width:88px;height:auto}\n.ach-legs{display:flex;flex-direction:column;gap:var(--s-1);align-items:flex-start}\n.ach-lg{display:flex;align-items:center;gap:var(--s-2);font-size:var(--fs-3)}\n.ach-lgt{font-size:var(--fs-2);color:var(--ink-2)}\n.ach-mki{width:28px;height:28px;flex:none}\n.ach-meter{display:flex;align-items:center;gap:var(--s-2);margin-top:var(--s-3)}\n.ach-mt{position:relative;flex:1;height:16px;border-radius:var(--r-pill);background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--line)}\n.ach-mt i{position:absolute;inset:0;border-radius:inherit;background:var(--read-shade);transform-origin:left}\n.ach-mt b{position:absolute;top:-6px;bottom:-6px;width:3px;margin-left:-1px;background:var(--ink)}\n.ach-mt b .ic{position:absolute;left:-8px;top:-20px}\n.ach-mp{font-size:var(--fs-3);font-weight:800;min-width:48px}\n.ach-fw{display:flex;align-items:center;gap:var(--s-1);font-size:var(--fs-4)}\n.ach-fw .ach-hs{width:32px;height:32px}.ach-fw b.no{color:var(--danger-shade)}.ach-fw b.ok{color:var(--good-ink)}\n.ach-srow{display:flex;justify-content:center;gap:var(--s-2);flex-wrap:wrap}\n.ach-sr{display:flex;align-items:center;gap:var(--s-1);padding:var(--s-1) var(--s-2);border-radius:var(--r-pill);background:var(--surface-2);color:var(--ink-3);font-size:var(--fs-2)}\n.ach-sr.on{background:var(--good-tint);color:var(--good-ink)}\n/* a phone held upright: the task, the board, then the stamps and Done */\n@media (max-aspect-ratio:1/1){\n  .ach-wrap{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto;grid-template-areas:'task' 'board' 'side';justify-items:center;padding:var(--s-2) var(--s-3);gap:var(--s-2)}\n  .ach-task,.ach-side{max-width:none;width:100%}\n  .ach-pal,.ach-acts{justify-content:center}\n}\nhtml.calm .ach-c.pop svg{animation:none}\n@media (prefers-reduced-motion:reduce){.ach-c.pop svg{animation:none}}\n/* Sky Hop (G-04b; src/js/67-game-skyhop.js). Ships in games2.<VER>.js. Tokens only; motion is transform/opacity on --t-* tokens.\n   The menu (the child's pet on a cloud, One-touch / Free move, the worlds, the courses, sparkle trails) and the course: a full-screen\n   canvas under the shared top bar (.gh-hud), big hop and walk buttons, a message bubble and the helper balloon's question. */\n\n/* ---- menu ---- */\n.hp-menu{padding:var(--s-2) var(--s-4) var(--s-7)}\n.hp-menu>*{max-width:1000px;margin-left:auto;margin-right:auto}\n.hp-h{margin:var(--s-5) auto var(--s-3);font-size:var(--fs-4);color:var(--ink)}\n.hp-hero{display:flex;align-items:center;gap:var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-hero);\n  background:linear-gradient(var(--gh-a),var(--gh-b));box-shadow:inset 0 0 0 2px var(--wash),0 5px 0 var(--disc-shade)}\n.hp-hpet{position:relative;flex:1 1 45%;max-width:280px;margin:0 auto;padding-bottom:var(--s-2)}\n.hp-pet{position:relative;z-index:1;display:block;width:62%;margin:0 auto -12%}\n.hp-pet svg{display:block;width:100%;height:auto}\n.hp-hcl{display:block;width:100%;height:auto}\n.hp-hinfo{flex:1 1 55%;display:flex;flex-direction:column;gap:var(--s-3);align-items:stretch;min-width:0}\n.hp-hl{display:flex;align-items:center;gap:var(--s-2);margin:0;font-size:var(--fs-3);color:var(--ink)}\n.hp-hl .ic,.hp-wsub .ic,.hp-tr small .ic{color:var(--star-shade)}\n@media (max-width:560px){.hp-hero{flex-direction:column;align-items:stretch}.hp-hpet{width:60%}}\n.hp-mode{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-4)}\n.hp-mode p{margin:0;flex:1 1 220px;font-size:var(--fs-2);color:var(--ink-2)}\n.hp-worlds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3)}\n@media (min-width:760px){.hp-worlds{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.hp-world{display:flex;flex-direction:column;gap:var(--s-1);min-height:var(--tap);padding:var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.hp-world:active,.hp-crs:active,.hp-tr:active{transform:translateY(3px)}\n.hp-world.on{box-shadow:inset 0 0 0 3px var(--disc),0 4px 0 var(--disc-shade)}\n.hp-wpic{position:relative;display:block;aspect-ratio:12/5;border-radius:var(--r-btn);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.hp-wpic svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.hp-world.lock .hp-wpic svg{opacity:.45}\n.hp-wlock{position:absolute;inset:0;display:grid;place-items:center;color:var(--ink-2)}\n.hp-wname{font-size:var(--fs-3);font-weight:700;line-height:1.2}\n.hp-wsub{display:flex;align-items:center;gap:var(--s-1);min-height:22px;font-size:var(--fs-2);color:var(--ink-2)}\n.hp-crss{display:grid;gap:var(--s-3)}\n@media (min-width:700px){.hp-crss{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media (min-width:980px){.hp-crss{grid-template-columns:repeat(3,minmax(0,1fr))}}\n.hp-crs{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:var(--s-2) var(--s-3);min-height:72px;padding:var(--s-3);\n  border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.hp-crs.on{box-shadow:inset 0 0 0 3px var(--disc),0 5px 0 var(--disc-shade)}\n.hp-cn{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--disc-tint);color:var(--disc-shade);\n  font-family:var(--font-display);font-size:var(--fs-4);font-weight:700}\n.hp-ci{display:flex;flex-direction:column;min-width:0;line-height:1.25}\n.hp-ci b{font-size:var(--fs-3)}.hp-ci span{font-size:var(--fs-2);color:var(--ink-2)}\n.hp-cr{display:flex;flex-direction:column;align-items:flex-end;gap:2px}\n.hp-md{display:grid;place-items:center;color:var(--ill-brown-1)}\n.hp-md.m2{color:var(--ill-grey-1)}.hp-md.m3{color:var(--star-shade)}\n.hp-go{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--disc);color:var(--surface);box-shadow:0 3px 0 var(--disc-shade)}\n.hp-crs.lock{background:var(--surface-2)}.hp-crs.lock .hp-go{background:var(--surface);color:var(--ink-3);box-shadow:inset 0 0 0 2px var(--line)}\n.hp-crs.lock .hp-cn{background:var(--surface);color:var(--ink-3)}\n.hp-trs{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:var(--s-2)}\n.hp-tr{display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap);padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-pill);\n  background:var(--surface);color:var(--ink);font:inherit;font-size:var(--fs-2);font-weight:700;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.hp-tr.on{box-shadow:inset 0 0 0 3px var(--good),0 3px 0 var(--good-ink)}\n.hp-tr.lock{background:var(--surface-2);color:var(--ink-3)}\n.hp-tr small{display:flex;align-items:center;margin-left:auto;font-size:var(--fs-1)}\n.hp-dot{flex:none;width:22px;height:22px;border-radius:50%;background:var(--ill-yellow);box-shadow:inset -3px -3px 0 var(--ill-yellow-2)}\n.hp-t-none{background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.hp-t-pink{background:var(--ill-pink);box-shadow:inset -3px -3px 0 var(--ill-pink-2)}\n.hp-t-sky{background:var(--ill-aqua);box-shadow:inset -3px -3px 0 var(--ill-aqua-2)}\n.hp-t-leaf{background:var(--ill-green);box-shadow:inset -3px -3px 0 var(--ill-green-2)}\n.hp-t-grape{background:var(--ill-purple);box-shadow:inset -3px -3px 0 var(--ill-purple-2)}\n.hp-t-rainbow{background:conic-gradient(var(--ill-red),var(--ill-orange),var(--ill-yellow),var(--ill-green),var(--ill-blue),var(--ill-purple),var(--ill-red))}\n.hp-how{display:grid;gap:var(--s-2);margin:var(--s-4) 0;padding:0;list-style:none}\n@media (min-width:760px){.hp-how{grid-template-columns:1fr 1fr}}\n.hp-how li{display:flex;align-items:center;gap:var(--s-3);font-size:var(--fs-3);line-height:1.3;color:var(--ink)}\n.hp-hi{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--disc-tint);color:var(--disc-shade)}\n/* G-04b2: the costume behind the pet, the next goal, today's twist, stars to spend and the costume shop */\n.hp-pet .pet-svg{position:relative}\n.hp-cos{position:absolute;inset:0;width:100%;height:100%;display:block}\n.hp-goal{display:flex;align-items:center;gap:var(--s-3);margin-top:var(--s-4);margin-bottom:0;padding:var(--s-3) var(--s-4);border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font-size:var(--fs-3);line-height:1.3;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}\n.hp-goal .hp-hi{width:44px;height:44px}\n.hp-day{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-3) var(--s-4);margin-top:var(--s-4);padding:var(--s-3) var(--s-4) var(--s-4);\n  border-radius:var(--r-card);background:var(--disc-tint);box-shadow:inset 0 0 0 2px var(--wash),0 4px 0 var(--ledge-soft)}\n.hp-dtx{flex:1 1 280px;min-width:0}\n.hp-day .hp-h{margin:var(--s-2) 0}\n.hp-dtx p{margin:0 0 var(--s-2);font-size:var(--fs-3);line-height:1.35;color:var(--ink)}\n.hp-dst{display:flex;align-items:center;gap:var(--s-2);font-weight:700}\n.hp-dst .ic{color:var(--disc-shade)}\n.hp-day .btn{flex:1 1 200px;min-height:64px}\n.hp-cash{display:flex;align-items:center;gap:var(--s-2);margin:0 auto var(--s-3);font-size:var(--fs-3);line-height:1.3;color:var(--ink)}\n.hp-cash .ic{flex:none;color:var(--star-shade)}\n.hp-wears{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--s-3)}\n.hp-wear{display:flex;flex-direction:column;align-items:center;gap:var(--s-1);min-height:var(--tap);padding:var(--s-2) var(--s-2) var(--s-3);border:0;\n  border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.hp-wear:active{transform:translateY(3px)}\n.hp-wear.on{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.hp-wear.lock{background:var(--surface-2)}\n.hp-wear.lock .hp-wart{opacity:.55}\n.hp-wpet{display:block;width:84px;height:84px;border-radius:50%;background:var(--sc-sky)}\n.hp-wart{display:block;width:100%;height:100%}\n.hp-wn{font-size:var(--fs-2);font-weight:700;text-align:center;line-height:1.2}\n.hp-wp{display:flex;align-items:center;gap:2px;font-size:var(--fs-2);color:var(--ink-2)}\n.hp-wp .ic{color:var(--star-shade)}\n\n/* ---- the course ---- */\n.hpg{position:fixed;inset:0;z-index:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--sc-sky)}\n.hpg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n.hp-msg{position:absolute;left:50%;top:22%;width:max-content;max-width:calc(100% - 32px);padding:var(--s-2) var(--s-5);border-radius:var(--r-card);background:var(--surface);\n  color:var(--ink);font-family:var(--font-display);font-size:var(--fs-4);font-weight:700;text-align:center;pointer-events:none;box-shadow:0 4px 0 var(--ledge-soft);\n  opacity:0;transform:translate(-50%,-12px) scale(.9);transition:opacity var(--t) var(--ease),transform var(--t) var(--spring)}\n.hp-msg.on{opacity:1;transform:translate(-50%,0) scale(1)}\n.hp-msg.big{font-size:var(--fs-6);padding:var(--s-2) var(--s-6)}\n.hp-ctl{position:absolute;left:0;right:0;bottom:0;pointer-events:none}\n.hp-btn{position:absolute;bottom:calc(8px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;justify-content:center;\n  width:96px;height:96px;padding:0;border:0;border-radius:50%;background:none;color:var(--disc-shade);\n  font:inherit;font-family:var(--font-display);font-size:var(--fs-3);font-weight:700;pointer-events:auto;touch-action:none;\n  transition:transform var(--t-fast) var(--ease)}\n/* GFX-1 lighter controls: the touch area stays 96 px, the drawn disc is smaller and see-through, symbol only (the name is its label) */\n.hp-btn::before{content:'';position:absolute;inset:12px;border-radius:50%;background:var(--disc-tint);opacity:.6;box-shadow:inset 0 0 0 3px var(--surface),0 4px 0 var(--disc-shade)}\n.hp-btn .ic{position:relative;width:38px;height:38px}\n.hp-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.hp-btn.on{transform:translateY(4px) scale(.96)}.hp-btn.on::before{opacity:.85}\n#hpj{right:8px;color:var(--surface)}#hpj::before{background:var(--disc)}\n#hpl{left:8px}#hpr{left:100px}\n.hp-offer{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:var(--s-4);background:var(--dim)}\n.hp-offer[hidden]{display:none}\n.hp-ocard{display:flex;flex-direction:column;align-items:center;gap:var(--s-3);width:min(420px,100%);padding:var(--s-4) var(--s-5) var(--s-5);\n  border-radius:var(--r-hero);background:var(--surface);box-shadow:0 8px 0 var(--ledge-soft);text-align:center}\n.hp-obal{width:84px;height:auto}\n.hp-ocard p{margin:0;font-size:var(--fs-4);font-weight:700;line-height:1.3;color:var(--ink)}\n.hp-oacts{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-3);width:100%}\n.hp-oacts .btn{flex:1 1 150px;min-height:64px}\n/* G-MOVES (v188): the Dash button above Hop / Jump; the sky race card on the menu; the bird on the race's end card */\n#hpd{right:8px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:80px;height:80px;color:var(--surface);font-size:var(--fs-2)}\n#hpd::before{inset:8px;background:var(--play-shade);box-shadow:inset 0 0 0 3px var(--wash),0 4px 0 var(--play-deep)}\n#hpd .ic{width:32px;height:32px}\n.hp-boss{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-3);width:100%;min-height:72px;margin-top:var(--s-3);\n  padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.hp-boss:active{transform:translateY(3px)}\n.hp-boss.lock{opacity:.75}\n.hp-bface{display:block;width:60px;height:60px}\n.hp-bt{display:flex;flex-direction:column;min-width:0}\n.hp-bt small{font-size:var(--fs-2);font-weight:700;color:var(--ink-2)}\n.hp-epic{display:grid;place-items:center;width:100%;height:100%}\n.hp-epic .gh-face{height:90%;width:auto}\n/* Snack Stand (G-04a; src/js/65-game-snack.js). Ships in games2.<VER>.js. Tokens only; motion is transform/opacity on --t-* tokens.\n   The menu (hero with the child's stand, places, Calm / Busy, give change), the stand shop, and the day: the place behind the stand,\n   the awning and sign, the customers with their order bubbles, the counter (Undo, the plate, Serve), the stations and the food. */\n\n/* ---- menu ---- */\n.sn-menu,.sn-shop{padding:var(--s-2) var(--s-4) var(--s-7)}\n.sn-menu>*,.sn-shop>*{max-width:1000px;margin-left:auto;margin-right:auto}\n.sn-h{display:flex;align-items:baseline;gap:var(--s-2);margin:var(--s-5) auto var(--s-3);font-size:var(--fs-4);color:var(--ink)}\n.sn-got{font-size:var(--fs-2);font-weight:400;color:var(--ink-2)}\n.sn-hero{display:flex;align-items:center;gap:var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-hero);\n  background:linear-gradient(var(--gh-a),var(--gh-b) 72%,var(--sc-green) 73%);box-shadow:inset 0 0 0 2px var(--wash),0 5px 0 var(--sc-green-2)}\n.sn-hpic{flex:1 1 58%;min-width:0}.sn-hpic svg{display:block;width:100%;height:auto}\n.sn-hinfo{flex:1 1 42%;display:flex;flex-direction:column;gap:var(--s-3);align-items:stretch;min-width:0}\n.sn-hl{display:flex;align-items:center;gap:var(--s-2);margin:0;font-size:var(--fs-3);color:var(--ink)}\n.sn-hl .ic:not(.ic-coin),.sn-psub .ic{color:var(--star-shade)}\n@media (max-width:560px){.sn-hero{flex-direction:column;align-items:stretch}.sn-hpic{max-width:420px;margin:0 auto;width:100%}}\n.sn-places{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3)}\n@media (min-width:760px){.sn-places{grid-template-columns:repeat(5,minmax(0,1fr))}}\n.sn-place{display:flex;flex-direction:column;gap:var(--s-1);min-height:var(--tap);padding:var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.sn-place:active{transform:translateY(3px)}\n.sn-place.on{box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.sn-ppic{position:relative;display:block;aspect-ratio:2/1;border-radius:var(--r-btn);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.sn-ppic svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.sn-place.lock .sn-ppic svg{opacity:.45}\n.sn-plock{position:absolute;inset:0;display:grid;place-items:center;color:var(--ink-2)}\n.sn-pname{font-size:var(--fs-3);font-weight:700;line-height:1.2}\n.sn-psub{display:flex;align-items:center;gap:var(--s-1);min-height:22px;font-size:var(--fs-2);color:var(--ink-2)}\n.sn-opts{margin-top:var(--s-2)}\n.sn-mode{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-4);margin-bottom:var(--s-3)}\n.sn-mode p{margin:0;flex:1 1 220px;font-size:var(--fs-2);color:var(--ink-2)}\n.sn-how{display:grid;gap:var(--s-2);margin:var(--s-4) 0;padding:0;list-style:none}\n@media (min-width:760px){.sn-how{grid-template-columns:1fr 1fr}}\n.sn-how li{display:flex;align-items:center;gap:var(--s-3);font-size:var(--fs-3);line-height:1.3;color:var(--ink)}\n.sn-hi{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--bt-tint);color:var(--bt-shade)}\n\n/* ---- shop ---- */\n.sn-shero{position:relative;padding:var(--s-3);border-radius:var(--r-hero);background:linear-gradient(var(--gh-a),var(--gh-b) 72%,var(--sc-green) 73%);\n  box-shadow:inset 0 0 0 2px var(--wash),0 5px 0 var(--sc-green-2)}\n.sn-shero>svg{display:block;width:100%;max-width:560px;height:auto;margin:0 auto}\n.sn-buy{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:var(--s-2) var(--s-3);margin-top:var(--s-3);padding:var(--s-3);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--bt),0 4px 0 var(--bt-shade)}\n.sn-bpic{width:72px;height:72px;display:grid;place-items:center}.sn-bpic svg{width:100%;height:100%}\n.sn-btxt p{margin:0;font-size:var(--fs-3);line-height:1.35;color:var(--ink)}.sn-btxt p+p{font-size:var(--fs-2);color:var(--ink-2)}\n.sn-btxt .ic{vertical-align:-4px}\n.sn-bacts{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:var(--s-2)}.sn-bacts .btn{flex:1 1 140px}\n.sn-note{margin:var(--s-3) auto 0;font-size:var(--fs-2);color:var(--ink-2)}\n.sn-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:var(--s-3)}\n.sn-item{display:flex;flex-direction:column;align-items:center;gap:var(--s-1);min-height:var(--tap);padding:var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);\n  transition:transform var(--t-fast) var(--ease)}\n.sn-item:active{transform:translateY(3px)}\n.sn-item.on{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.sn-item.sel{box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.sn-ipic{display:grid;place-items:center;width:100%;height:64px}.sn-ipic svg{max-width:100%;height:64px}\n.sn-iname{font-size:var(--fs-2);font-weight:700;line-height:1.2;text-align:center}\n.sn-iprice{display:flex;align-items:center;gap:2px;font-size:var(--fs-2);color:var(--ink-2)}\n.sn-item.on .sn-iprice{color:var(--good-ink)}\n\n/* ---- the day: the scene, the counter, the controls ---- */\n.sn{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;overflow:hidden;user-select:none;-webkit-user-select:none;background:var(--ill-brown-2)}\n.sn-scene{position:relative;flex:1 1 0;min-height:150px;overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.sn-back{position:absolute;inset:0;width:100%;height:100%;display:block}\n.sn-scene::before,.sn-scene::after{content:'';position:absolute;bottom:0;top:40px;width:14px;z-index:1;\n  background:linear-gradient(90deg,var(--ill-brown-1),var(--ill-brown) 40%,var(--ill-brown-2))}\n.sn-scene::before{left:6px}.sn-scene::after{right:6px}\n.sn-awnw{position:absolute;left:0;right:0;top:0;height:52px;z-index:2}\n.sn-awn{display:block;width:100%;height:52px}\n.sn-bunt{position:absolute;left:0;right:0;top:48px;height:24px;z-index:2}.sn-bunt svg{display:block;width:100%;height:100%}\n.sn-sign{position:absolute;top:14px;left:50%;z-index:3;display:grid;min-width:150px;padding:5px 16px;border-radius:10px;transform:translateX(-50%);\n  background:var(--ill-brown-2);color:var(--ill-white);font-family:var(--font-display);font-size:var(--fs-3);font-weight:700;text-align:center;line-height:1.2;\n  box-shadow:inset 0 2px 0 var(--ill-brown),inset 0 -3px 0 var(--ill-brown-3),0 3px 0 var(--shadow-ink);transition:transform var(--t-slow) var(--ease)}\n.sn-sign>span{grid-area:1/1;transition:opacity var(--t) var(--ease)}\n.sn-sign .sn-sb{opacity:0}\n.sn-sign.shut{animation:sn-flip var(--t-slow) var(--ease)}\n.sn-sign.shut .sn-sf{opacity:0}.sn-sign.shut .sn-sb{opacity:1}\n.sn-s-star{background:var(--ill-yellow);color:var(--ill-brown-3);box-shadow:inset 0 2px 0 var(--ill-yellow-1),inset 0 -3px 0 var(--ill-yellow-3),0 3px 0 var(--shadow-ink)}\n.sn-s-heart{background:var(--ill-pink);color:var(--ill-white);box-shadow:inset 0 2px 0 var(--ill-pink-1),inset 0 -3px 0 var(--ill-pink-3),0 3px 0 var(--shadow-ink)}\n.sn-s-lights{background:var(--ill-purple-2);color:var(--ill-yellow-1);\n  box-shadow:inset 0 0 0 3px var(--ill-yellow-1),inset 0 -3px 0 var(--ill-purple-3),0 3px 0 var(--shadow-ink)}\n@keyframes sn-flip{0%{transform:translateX(-50%) rotateX(0)}50%{transform:translateX(-50%) rotateX(90deg)}100%{transform:translateX(-50%) rotateX(0)}}\n.sn-deco,.sn-bird{position:absolute;z-index:1;pointer-events:none}.sn-deco svg,.sn-bird svg{display:block;width:100%;height:auto}\n.sn-d-flowers{left:22px;bottom:0;width:58px}\n.sn-d-board{left:78px;bottom:0;width:58px}\n.sn-d-balloons{left:20px;top:78px;width:62px}\n.sn-d-plant{right:22px;bottom:0;width:66px}\n.sn-d-jar{right:88px;bottom:0;width:40px}\n.sn-d-bell{right:130px;bottom:0;width:38px}\n.sn-d-lantern{right:30px;top:52px;width:40px}\n.sn-bird{right:16%;top:-14px;width:46px;z-index:3}\n/* GFX-1: the message sits just under the sign (over the goal chip for a moment), never over the sign's served count or a customer */\n.sn-msg{position:absolute;left:50%;top:68px;z-index:6;width:max-content;max-width:calc(100% - 32px);padding:var(--s-2) var(--s-4);border-radius:var(--r-pill);\n  background:var(--surface);color:var(--ink);font-size:var(--fs-3);font-weight:700;text-align:center;line-height:1.25;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);opacity:0;transform:translate(-50%,-8px);pointer-events:none;\n  transition:opacity var(--t) var(--ease),transform var(--t) var(--ease)}\n.sn-msg.on{opacity:1;transform:translate(-50%,0)}\n.sn-msg.good{background:var(--good-tint);color:var(--good-ink);box-shadow:inset 0 0 0 2px var(--good),0 4px 0 var(--good)}\n.sn-msg.try{background:var(--try-tint);color:var(--try-ink);box-shadow:inset 0 0 0 2px var(--try),0 4px 0 var(--try)}\n\n/* customers: the order bubble over (or beside) the animal; the animal stands behind the counter */\n.sn-line{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;justify-content:center;align-items:flex-end;gap:var(--s-2);padding:0 26px}\n.sn-cu{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0;animation:sn-in var(--t-slow) var(--spring)}\n@keyframes sn-in{from{opacity:0;transform:translateX(40px)}}\n.sn-bub{position:relative;display:grid;grid-template-columns:repeat(3,48px);gap:4px;padding:6px;border-radius:18px;background:var(--surface);\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--shadow-ink)}\n.sn-bub::after{content:'';position:absolute;left:50%;bottom:-9px;width:16px;height:16px;margin-left:-8px;background:var(--surface);\n  transform:rotate(45deg);box-shadow:2px 2px 0 var(--line);z-index:-1}\n.sn-bub.n1{grid-template-columns:48px}.sn-bub.n2,.sn-bub.n4{grid-template-columns:repeat(2,48px)}\n.sn-oi{position:relative;display:block;width:48px;height:48px;border-radius:10px;background:var(--surface-2)}\n.sn-oi>svg{display:block;width:100%;height:100%}\n.sn-oi.ok{background:var(--good-tint)}\n.sn-oi>i{position:absolute;right:-4px;top:-4px;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--good);color:var(--surface);\n  animation:sn-pop var(--t) var(--spring)}\n.sn-oi.look{animation:sn-look var(--t-shake) var(--ease) 2}\n@keyframes sn-pop{from{transform:scale(0)}}\n@keyframes sn-look{50%{transform:translateY(-6px) scale(1.08)}}\n.sn-bub.yum{display:flex;align-items:center;gap:6px;padding:8px 12px;color:var(--ill-pink-2);font-weight:700;font-size:var(--fs-2);white-space:nowrap}\n.sn-bub.yum span{color:var(--ink)}\n.sn-heart{display:flex;align-items:center;gap:4px;color:var(--ill-pink-2)}\n.sn-hbar{display:block;width:64px;height:10px;border-radius:5px;background:var(--surface);box-shadow:inset 0 0 0 2px var(--ill-pink-1);overflow:hidden}\n.sn-hbar i{display:block;height:100%;background:var(--ill-pink);transform-origin:left center;transition:transform var(--t) linear}\n.sn-heart.out{color:var(--ink-3)}.sn-heart.out .sn-hbar{box-shadow:inset 0 0 0 2px var(--line)}\n.sn-an{display:block;width:96px;height:96px;margin-bottom:-14px;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation;border-radius:50%}\n.sn-an svg{display:block;width:100%;height:100%}\n.sn-cu.sel .sn-bub{box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.sn-cu.happy .sn-an{animation:sn-hop var(--t-slow) var(--ease) 2}\n@keyframes sn-hop{50%{transform:translateY(-14px)}}\n.sn-line.big .sn-an{width:124px;height:124px}\n.sn-line.big .sn-bub{grid-template-columns:repeat(3,58px)}\n.sn-line.big .sn-bub.n1{grid-template-columns:58px}.sn-line.big .sn-bub.n2{grid-template-columns:repeat(2,58px)}\n.sn-line.big .sn-oi{width:58px;height:58px}\n@media (min-height:720px){\n  .sn-line.big .sn-an{width:140px;height:140px;margin-bottom:-18px}\n  .sn-line.big .sn-bub{grid-template-columns:repeat(3,64px);gap:6px;padding:8px}\n  .sn-line.big .sn-bub.n1{grid-template-columns:64px}.sn-line.big .sn-bub.n2{grid-template-columns:repeat(2,64px)}\n  .sn-line.big .sn-oi{width:64px;height:64px}\n  .sn-plate{height:128px}\n}\n\n@media (min-height:880px) and (min-width:560px){\n  .sn-line.big .sn-an{width:190px;height:190px;margin-bottom:-24px}\n  .sn-line.big .sn-bub{grid-template-columns:repeat(3,84px)}\n  .sn-line.big .sn-bub.n1{grid-template-columns:84px}.sn-line.big .sn-bub.n2{grid-template-columns:repeat(2,84px)}\n  .sn-line.big .sn-oi{width:84px;height:84px}\n  .sn-an{width:124px;height:124px}\n  .sn-bub{grid-template-columns:repeat(3,60px)}.sn-bub.n1{grid-template-columns:60px}.sn-bub.n2,.sn-bub.n4{grid-template-columns:repeat(2,60px)}\n  .sn-oi{width:60px;height:60px}\n  .sn-plate{height:150px}\n}\n/* short landscape screens: the bubble beside the animal */\n@media (min-aspect-ratio:4/3) and (max-height:700px){\n  .sn-cu{flex-direction:row-reverse;align-items:flex-end;gap:10px}\n  .sn-cu .sn-heart{position:absolute;margin:0 0 -2px}\n  .sn-cu{position:relative}\n  .sn-bub{margin-bottom:22px}\n  .sn-bub::after{left:-6px;bottom:22px;margin:0;box-shadow:-2px 2px 0 var(--line)}\n  .sn-cu .sn-heart{left:6px;top:-18px}\n  .sn-line{gap:var(--s-5)}\n  .sn-line.big .sn-an{width:110px;height:110px}\n}\n\n/* the counter: Undo, the plate, Serve */\n.sn-counter{position:relative;z-index:5;flex:none;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-2);\n  padding:10px var(--s-3) 8px;background:linear-gradient(var(--ill-brown-1) 0 8px,var(--ill-tan-1) 8px);box-shadow:0 -2px 0 var(--ill-brown-2)}\n.sn-undo,.sn-serve{min-width:80px;min-height:64px;flex-direction:column;gap:2px;padding:6px 10px}\n.sn-serve{min-width:92px}\n.sn-plate{position:relative;height:96px;display:grid;place-items:end center;pointer-events:none}\n.sn-plsvg{display:block;width:100%;height:100%}\n.sn-plate.bump .sn-plsvg{animation:sn-bump var(--t) var(--spring)}\n@keyframes sn-bump{50%{transform:scale(1.05)}}\n.sn-ph{position:absolute;left:0;right:0;top:30%;text-align:center;font-size:var(--fs-2);color:var(--ink-2)}\n.sn-ctl,.sn-till{position:relative;z-index:5;flex:none;display:flex;flex-direction:column;gap:var(--s-2);padding:var(--s-2) var(--s-3) var(--s-3);\n  background:repeating-linear-gradient(90deg,var(--ill-brown) 0 58px,var(--ill-brown-2) 58px 60px)}\n.sn-c-mint .sn-ctl,.sn-c-mint .sn-till{background:var(--ill-aqua);background-image:linear-gradient(var(--ill-aqua-2) 2px,transparent 2px),\n  linear-gradient(90deg,var(--ill-aqua-2) 2px,transparent 2px);background-size:40px 40px}\n.sn-c-candy .sn-ctl,.sn-c-candy .sn-till{background:repeating-linear-gradient(110deg,var(--ill-pink) 0 22px,var(--ill-white-2) 22px 44px)}\n.sn-ctl[hidden],.sn-till[hidden]{display:none}\n.sn-tabs{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:6px;max-width:640px;width:100%;margin:0 auto}\n.sn-tab{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:64px;padding:4px 2px;border:0;\n  border-radius:var(--r-btn);background:var(--wash);color:var(--ink);font:inherit;font-size:var(--fs-2);font-weight:700;line-height:1.1;cursor:pointer;\n  touch-action:manipulation;box-shadow:0 3px 0 var(--shadow-ink);transition:transform var(--t-fast) var(--ease)}\n.sn-tab:active{transform:translateY(3px)}\n.sn-tpic{width:34px;height:34px}.sn-tpic svg{display:block}\n.sn-tab[aria-selected=\"true\"]{background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt),0 3px 0 var(--bt-shade)}\n.sn-dot{position:absolute;right:6px;top:6px;width:12px;height:12px;border-radius:50%;background:var(--good);opacity:0;transform:scale(.4);\n  transition:opacity var(--t) var(--ease),transform var(--t) var(--spring)}\n.sn-tab.ready .sn-dot{opacity:1;transform:none}\n.sn-ings{display:flex;justify-content:center;gap:6px}\n.sn-ing{flex:0 1 96px;min-width:64px}.sn-pan{flex:0 1 128px;min-width:96px}\n.sn-ing,.sn-pan{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;min-height:80px;padding:4px 2px;border:0;\n  border-radius:var(--r-btn);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;touch-action:none;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--shadow-ink);transition:transform var(--t-fast) var(--ease)}\n.sn-ing:active,.sn-pan:active{transform:translateY(3px)}\n.sn-ipc{width:52px;height:52px}.sn-ipc svg{display:block}\n.sn-pan svg{width:60px;height:56px}\n.sn-pan[data-q=\"gold\"]{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.sn-in{font-size:var(--fs-2);font-weight:700;line-height:1.1;text-align:center}\n.sn-ghost{position:fixed;left:0;top:0;z-index:50;width:72px;height:72px;pointer-events:none}\n.sn-ghost svg{display:block}\n@media (max-height:620px){\n  .sn-plate{height:84px}\n  .sn-counter{padding-top:8px;padding-bottom:4px}\n  .sn-tab{min-height:64px}\n  .sn-ing,.sn-pan{min-height:72px}\n  .sn-ipc{width:44px;height:44px}\n  .sn-ctl{gap:6px;padding-top:6px;padding-bottom:var(--s-2)}\n}\n@media (min-width:900px){.sn-ing{flex-basis:112px}}\n\n/* give change: the till */\n.sn-till{align-items:center}\n.sn-tq{margin:0;padding:var(--s-2) var(--s-3);border-radius:var(--r-btn);background:var(--surface);font-size:var(--fs-3);line-height:1.3;text-align:center;color:var(--ink)}\n.sn-tray{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;min-height:48px;padding:4px var(--s-3);border-radius:var(--r-pill);background:var(--wash)}\n.sn-tc{position:relative;width:40px;height:40px}.sn-tc svg{display:block;width:100%;height:100%}\n.sn-tc b,.sn-coin b{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--font-display);color:var(--ill-brown-3)}\n.sn-tc b{font-size:var(--fs-2)}\n.sn-tph{font-size:var(--fs-2);color:var(--ink)}\n.sn-tsum{margin-left:var(--s-2);font-size:var(--fs-3);color:var(--ink)}\n.sn-tbtns{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}\n.sn-coin{position:relative;width:64px;height:64px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;touch-action:manipulation;\n  transition:transform var(--t-fast) var(--ease)}\n.sn-coin:active{transform:translateY(3px)}\n.sn-coin svg{display:block;width:100%;height:100%}.sn-coin b{font-size:var(--fs-4);padding-bottom:4px}\n.sn-tundo,.sn-give{min-height:64px;flex-direction:column;gap:2px;padding:6px 12px}\n\n/* top-bar chips */\n.sn-cust{grid-area:2/1;display:block;font-family:var(--font-body);font-size:var(--fs-2);font-weight:400;opacity:.92}\n\n/* P6-01: a customer at the edge of the scene keeps its whole focus ring (the scene clips) */\n.sn-an:focus-visible{outline-offset:-4px}\n\n/* ---- G-04a2: the next goal, today's guest, the kinds of days, the recipe book, the café journey ---- */\n.sn-goalline{display:flex;align-items:center;gap:var(--s-3);margin:var(--s-2) auto var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font-size:var(--fs-3);line-height:1.3;box-shadow:inset 0 0 0 2px var(--bt-tint),0 4px 0 var(--ledge-soft)}\n.sn-gi{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--bt-tint);color:var(--bt-shade)}\n.sn-hbtns{display:grid;grid-template-columns:1fr 1fr;gap:var(--s-2)}.sn-hbtns .btn{min-width:0;padding-left:var(--s-2);padding-right:var(--s-2)}\n.sn-guest{display:flex;align-items:center;gap:var(--s-3);margin-top:var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-card);\n  background:var(--star-tint);color:var(--ink);box-shadow:inset 0 0 0 2px var(--star),0 4px 0 var(--ledge-soft)}\n.sn-guest p{margin:0;font-size:var(--fs-3);line-height:1.3}\n.sn-gpic{position:relative;flex:none;width:64px;height:64px}.sn-gpic>svg{display:block;width:100%;height:100%}\n.sn-gpic i{position:absolute;left:50%;top:-10px;display:grid;place-items:center;width:28px;height:28px;margin-left:-14px;border-radius:50%;\n  background:var(--star);color:var(--ink)}\n.sn-kline{margin:0 auto var(--s-3);font-size:var(--fs-3);line-height:1.3;color:var(--ink-2)}\n.sn-kinds{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-2)}\n@media (min-width:640px){.sn-kinds{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media (min-width:900px){.sn-kinds{grid-template-columns:repeat(5,minmax(0,1fr))}}\n.sn-kind{display:flex;align-items:center;gap:var(--s-2);min-height:64px;padding:var(--s-2);border:0;border-radius:var(--r-card);background:var(--surface);\n  color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);\n  transition:transform var(--t-fast) var(--ease)}\n.sn-kind:active{transform:translateY(3px)}\n.sn-kind.on{box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.sn-kind.lock{background:var(--surface-2)}.sn-kind.lock .sn-kpic{opacity:.5}\n.sn-kpic{flex:none;display:grid;place-items:center;width:44px;height:44px;color:var(--bt-shade)}.sn-kpic svg{display:block;width:100%;height:100%}\n.sn-kind.mix .sn-kpic{border-radius:50%;background:var(--bt-tint)}.sn-kind.mix .sn-kpic svg{width:28px;height:28px}\n.sn-ktxt{display:flex;flex-direction:column;gap:2px;min-width:0}\n.sn-kname{font-size:var(--fs-2);font-weight:700;line-height:1.2}\n.sn-ksub{display:flex;align-items:center;gap:4px;font-size:var(--fs-2);color:var(--ink-2);line-height:1.2}\n.sn-ksub .ic{color:var(--ink-3)}\n.sn-places{grid-template-columns:repeat(2,minmax(0,1fr))}\n@media (min-width:760px){.sn-places{grid-template-columns:repeat(4,minmax(0,1fr))}}\n.sn-lockline{display:flex;align-items:center;gap:var(--s-2)}\n.sn-item.lock{background:var(--surface-2)}.sn-item.lock .sn-ipic{opacity:.5}\n.sn-book{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:var(--s-3);margin:0;padding:0;list-style:none}\n.sn-dish{display:flex;flex-direction:column;gap:var(--s-1);padding:var(--s-2);border-radius:var(--r-card);background:var(--surface);color:var(--ink);\n  box-shadow:inset 0 0 0 2px var(--good),0 4px 0 var(--ledge-soft)}\n.sn-dish.lock{background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}.sn-dish.lock .sn-dpic{opacity:.4}\n.sn-dpic{display:flex;justify-content:center;gap:2px;height:48px}.sn-dpic>span{width:44px;height:44px}.sn-dpic svg{display:block}\n.sn-dname{font-size:var(--fs-2);font-weight:700;line-height:1.2}\n.sn-dsub{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:var(--fs-2);line-height:1.3;color:var(--ink-2)}\n\n/* the day: the goal chip and the special under the sign; the message under the sign, over them for a moment (N4, GFX-1) */\n.sn-info{position:absolute;left:0;right:0;top:70px;z-index:3;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:0 28px;pointer-events:none}\n.sn-goal,.sn-spc{display:flex;align-items:center;gap:6px;min-height:32px;padding:2px 10px;border-radius:var(--r-pill);background:var(--surface);color:var(--ink);\n  font-size:var(--fs-2);font-weight:700;box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--shadow-ink)}\n.sn-goal .ic{color:var(--bt)}.sn-goal b{color:var(--bt-shade)}\n.sn-goal.done{background:var(--good-tint);color:var(--good-ink)}.sn-goal.done .ic,.sn-goal.done b{color:var(--good-ink)}\n.sn-spc{background:var(--star-tint);box-shadow:inset 0 0 0 2px var(--star),0 3px 0 var(--shadow-ink)}.sn-spc .ic{color:var(--star-ink)}\n.sn-spi{display:flex;gap:2px}.sn-spi svg{display:block;width:28px;height:28px}\n.sn-bub.sp{box-shadow:inset 0 0 0 3px var(--star),0 4px 0 var(--star-shade)}\n.sn-bst{position:absolute;left:-10px;top:-10px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--star);color:var(--ink)}\n.sn-oi>.sn-n{position:absolute;left:-4px;top:-6px;min-width:24px;height:24px;padding:0 4px;border-radius:12px;background:var(--bt);color:var(--surface);\n  font-style:normal;font-size:var(--fs-2);font-weight:700;line-height:24px;text-align:center}\n.sn-oi>.sn-n:empty{display:none}\n.sn-oi.ask{background:var(--bt-tint)}\n.sn-oi.no>svg{opacity:.45}\n.sn-oi.no::before,.sn-oi.no::after{content:'';position:absolute;left:8%;top:46%;width:84%;height:6px;border-radius:3px;background:var(--ill-red);z-index:1}\n.sn-oi.no::before{transform:rotate(45deg)}.sn-oi.no::after{transform:rotate(-45deg)}\n.sn-bub.req .sn-oi:last-child:not(.no)>.sn-n{background:var(--good)}\n\n/* customers: friends at a group order, a crown or party hat, the thinking bubble, idle moves, eating */\n.sn-who{position:relative;display:flex;justify-content:center}\n.sn-fr{position:absolute;bottom:-10px;width:56%;height:56%;pointer-events:none}.sn-fr svg{display:block;width:100%;height:100%}\n.sn-fr.f0{left:-34%}.sn-fr.f1{right:-34%}\n.sn-hat{position:absolute;left:50%;top:-6px;z-index:1;display:grid;place-items:center;width:30px;height:30px;margin-left:-15px;border-radius:50%;\n  background:var(--star);color:var(--ink);pointer-events:none}\n.sn-hat.party{background:var(--ill-pink);color:var(--ink)}\n.sn-think{position:absolute;right:-6px;top:4px;z-index:1;display:flex;gap:3px;padding:5px 7px;border-radius:12px;background:var(--surface);\n  box-shadow:0 2px 0 var(--shadow-ink);opacity:0;animation:sn-think var(--t-cele) var(--ease);pointer-events:none}\n.sn-think i{display:block;width:6px;height:6px;border-radius:50%;background:var(--ink-3)}\n@keyframes sn-think{0%,80%{opacity:1}}\n.sn-an[data-idle=\"bob\"]{animation:sn-bob var(--t-loop) ease-in-out}\n.sn-an[data-idle=\"look\"]{animation:sn-lk var(--t-loop) ease-in-out}\n.sn-an[data-idle=\"tilt\"]{animation:sn-tilt var(--t-loop) ease-in-out}\n.sn-an[data-idle=\"blink\"]{animation:sn-blink var(--t-xl) ease-in-out}\n@keyframes sn-bob{25%,75%{transform:translateY(-5px)}50%{transform:translateY(0)}}\n@keyframes sn-lk{30%,70%{transform:translate(6px,4px) rotate(4deg)}}\n@keyframes sn-tilt{30%,70%{transform:rotate(-6deg)}}\n@keyframes sn-blink{50%{transform:scale(1.04,.94)}}\n.sn-eat{display:block;width:30px;height:30px;transform-origin:50% 100%;animation:sn-eat var(--t-xl) var(--ease) 2 forwards}\n.sn-eat svg{display:block}\n@keyframes sn-eat{100%{transform:scale(.4);opacity:0}}\n\n/* steam over a hot snack (three puffs, then still) */\n.sn-steam{position:absolute;left:50%;top:6px;width:48px;height:40px;margin-left:-24px;pointer-events:none}\n.sn-steam i{position:absolute;bottom:0;width:8px;height:22px;border-radius:4px;background:var(--surface);opacity:0;animation:sn-steam var(--t-cele) var(--ease) 3 both}\n.sn-steam i:nth-child(1){left:6px}.sn-steam i:nth-child(2){left:20px;animation-delay:.3s}.sn-steam i:nth-child(3){left:34px;animation-delay:.6s}\n@keyframes sn-steam{0%{opacity:0;transform:translateY(8px) scaleY(.6)}40%{opacity:.7}100%{opacity:0;transform:translateY(-18px) scaleY(1.1)}}\n\n/* the café journey in the play scene: the posts become a cart, a café wall or the diner's chrome; upgrades around the counter */\n.sn-j1 .sn-scene::before,.sn-j1 .sn-scene::after{background:repeating-linear-gradient(180deg,var(--ill-red) 0 16px,var(--ill-white) 16px 32px)}\n.sn-j2 .sn-scene::before,.sn-j2 .sn-scene::after{width:22px;background:linear-gradient(90deg,var(--ill-tan-1),var(--ill-tan) 40%,var(--ill-tan-2))}\n.sn-j2 .sn-scene{box-shadow:inset 0 0 0 6px var(--ill-tan-2)}\n.sn-j3 .sn-scene::before,.sn-j3 .sn-scene::after{width:22px;background:linear-gradient(90deg,var(--ill-aqua-1),var(--ill-aqua) 40%,var(--ill-aqua-2))}\n.sn-j3 .sn-counter{background:linear-gradient(var(--ill-grey-1) 0 8px,var(--ill-red-1) 8px 12px,var(--ill-tan-1) 12px)}\n.sn-neon{box-shadow:inset 0 0 0 3px var(--ill-yellow-1),0 0 0 4px var(--ill-purple-2),0 3px 0 var(--shadow-ink)}\n.sn-lights{top:44px}\n.sn-d-chalk{left:140px;bottom:0;width:52px}\n.sn-d-cooler{right:176px;bottom:0;width:48px}\n.sn-d-clock{right:84px;top:58px;width:38px}\n.sn-d-plants{left:-6px;bottom:0;width:64px;z-index:0}\n.sn-chick{right:auto;left:16%;width:40px}\n.sn-seats{position:absolute;left:0;right:0;top:118px;z-index:1;pointer-events:none}\n.sn-seat{position:absolute;width:72px;height:64px}.sn-seat.s0{left:26px}.sn-seat.s1{right:26px}\n.sn-seat>svg{position:absolute;left:0;bottom:0;width:100%;height:auto}\n.sn-sani{position:absolute;left:18px;bottom:22px;width:40px;height:40px;animation:sn-bob var(--t-loop) ease-in-out 2}.sn-sani svg{display:block;width:100%;height:100%}\n.sn-sfood{position:absolute;left:44px;bottom:28px;width:22px;height:22px}.sn-sfood svg{display:block}\n@media (max-width:560px){.sn-d-chalk,.sn-d-cooler{display:none}}\n/* GFX-1: customers with bodies (snFig): the head over a body in an outfit, the paws resting on the counter; the arms wave a few\n   times when served; a customer who has waited long in Busy slumps a little. All transform only; calm mode ends the waves */\n.sn-cu.body .sn-an{margin-bottom:-8px;height:108px}\n.sn-line.big .sn-cu.body .sn-an{height:139px}\n@media (min-height:720px){.sn-line.big .sn-cu.body .sn-an{height:157px;margin-bottom:-4px}}\n@media (min-height:880px) and (min-width:560px){.sn-line.big .sn-cu.body .sn-an{height:213px;margin-bottom:-14px}.sn-cu.body .sn-an{height:139px}}\n@media (min-aspect-ratio:4/3) and (max-height:700px){.sn-line.big .sn-cu.body .sn-an{width:116px;height:146px}}\n.sn-fig{position:relative;display:block;width:100%;height:100%}\n.sn-fig .sn-bod{position:absolute;left:8%;bottom:0;width:84%;height:auto}\n.sn-fig .sn-hd{position:absolute;left:7%;top:0;width:86%;height:auto;transform-origin:50% 90%;transition:transform var(--t-slow) var(--ease)}\n.sn-arm{transform-box:fill-box;transform-origin:50% 15%}\n.sn-cu.happy .sn-arm.l{animation:sn-wave-l 300ms var(--ease) 4 alternate}\n.sn-cu.happy .sn-arm.r{animation:sn-wave-r 300ms var(--ease) 4 alternate}\n@keyframes sn-wave-l{to{transform:rotate(38deg) translateY(-4px)}}\n@keyframes sn-wave-r{to{transform:rotate(-38deg) translateY(-4px)}}\n.sn-cu.low .sn-fig .sn-hd{transform:translateY(3px) rotate(-5deg)}\n.sn-cu.low .sn-bod{transform:translateY(2px)}\n/* GFX-JUICE: light and depth. Clouds drift behind the place (65-game-snack.js moves them; still in calm mode), the light comes from the top\n   left with a pale haze along the horizon, the counter casts a soft shade up onto the customers and has a lit lip; the food on the plate\n   squashes from its foot when something lands on it */\n.sn-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none}\n.sn-cl{position:absolute;left:0;top:20px;display:block;width:200%;height:auto;will-change:transform}\n.sn-cl.f{top:6px;opacity:.7}\n.sn-lite{position:absolute;inset:0;pointer-events:none;\n  background:linear-gradient(118deg,var(--hi) 0%,var(--hi-0) 40%),linear-gradient(var(--hi-0) 38%,var(--hi) 58%,var(--hi-0) 76%)}\n.sn-counter::before{content:'';position:absolute;left:0;right:0;bottom:100%;height:28px;pointer-events:none;background:linear-gradient(var(--hi-0),var(--drop))}\n.sn-counter{box-shadow:inset 0 3px 0 var(--hi),0 -2px 0 var(--ill-brown-2)}\n.sn-food{transform-box:fill-box;transform-origin:50% 100%}\n/* G-MOVES (v188): the Star serve button in the counter (a pip per star, lit when full, pressed when armed); the chef's card on the menu */\n.sn-counter.has-star{grid-template-columns:auto minmax(0,1fr) auto auto}\n.sn-star{min-width:64px;min-height:64px;flex-direction:column;gap:2px;padding:6px}\n.sn-counter.has-star .sn-undo{min-width:64px;padding:6px}\n.sn-counter.has-star .sn-serve{min-width:72px;padding:6px 8px}\n.sn-pips{display:flex;gap:3px}\n.sn-pips i{width:8px;height:8px;border-radius:50%;background:var(--line)}\n.sn-pips i.on{background:var(--star-shade)}\n.sn-star.full{background:var(--star-tint);color:var(--ink)}\n.sn-star.on{background:var(--play-shade);color:var(--surface)}\n.sn-star.on .sn-pips i{background:var(--surface)}\n.sn-hat.chef{color:var(--ink)}\n.sn-chef{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-3);width:100%;min-height:72px;margin-top:var(--s-3);\n  padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.sn-chef:active{transform:translateY(3px)}\n.sn-chef.lock{opacity:.75}\n.sn-cface{display:block;width:60px;height:60px}\n.sn-ctxt{display:flex;flex-direction:column;min-width:0}\n.sn-ctxt small{font-size:var(--fs-2);font-weight:700;color:var(--ink-2)}\n.sn-epic{display:grid;place-items:center;width:100%;height:100%}\n.sn-epic .gh-face{height:90%;width:auto}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- Game juice kit v2 (GFX-JUICE): more of what every Game Room game shares ----------
   Lives in games2.<VER>.js (tools/build.py PARTS; games, which holds kit v1 in 59b-fx.js, was near its 400 KB warning). The Game Room
   loads its four parts together before anything in it runs, so every game (Art Studio in games, Star Rally in rally, Hill Climb's and
   Block Builder's WebGL screens) can call these. It adds to JFX (59b-fx.js) and keeps that file's rules: pictures made once and stamped,
   no blur or filters in a loop, at most 30 bits alive, nothing that moves or shakes in calm mode or with reduced motion, token colours.
     JFX.spring(k, d)       a squash spring: kick(v), step(dt) -> x (0 at rest, > 0 squashed, < 0 stretched); JFX.sq(x) -> [sx, sy], area kept
     JFX.hit(ms), held()    a short hit-pause on a big moment (games step their world 0 s while held()); half as long in calm mode
     JFX.shape(k, c, px)    a shaped bit made once (two tones, lit from the top left): star, spark, puff, conf, heart, coin, dot; c a colour
                            role of the object art (y, p, w ...), px its size
     JFX.draw(x, P, f)      stamps a pool's bits as their shapes, turning and fading; f(q) -> [x, y, px] on the caller's canvas (null: skip it)
     JFX.pop(x, y, kind, n) shaped bits at a page point on one fixed 2D canvas over every screen (its loop runs only while bits are alive):
                            stars, confetti, sparkle, puff, hearts, coins. WebGL games call it too. None in calm mode
     JFX.shake(el, px), JFX.pulse(el, s)  a short shake, a squash-and-stretch pop of an element (Web Animations; none in calm mode)
     JFX.count(el, text, o) a number that counts up to its text (from o.from, else 0) with ticks rising in pitch (at once in calm mode)
     JFX.sfx(name, ...)     a sound of the set with its pitch varied a few per cent each time; JFX.note(i, o) a soft note i steps up a scale
     JFX.buzz(ms)           a short buzz where the Game Room allows it (Grown-ups "Buzz", never in calm mode: buzz() in 10-sfx.js)
     JFX.end(el, o)         the shared end card: stars stamp in one by one with a note and sparkles, numbers count up, confetti on a win
     JFX.stop()             (kit v1's, called by view() on every new screen) now also clears the screen's bits */
if (typeof JFX != 'undefined') (() => {
  const { calm, css, can, pool } = JFX, stop1 = JFX.stop;
  const now = () => performance.now();
  function spring(k = 300, d = 14) {
    const s = { x: 0, v: 0 };
    s.kick = v => { s.v += v; };
    s.step = dt => {
      if (!(dt > 0) || (!s.x && !s.v)) return s.x;
      const n = Math.min(20, Math.ceil(dt / .008)), h = dt / n;
      for (let i = 0; i < n; i++) { s.v += (-k * s.x - d * s.v) * h; s.x += s.v * h; }
      if (Math.abs(s.x) < 1e-3 && Math.abs(s.v) < 1e-2) s.x = s.v = 0;
      return s.x;
    };
    return s;
  }
  const sq = x => { const y = Math.max(.55, Math.min(1.5, 1 - x)); return [1 / Math.sqrt(y), y]; };
  let HIT = 0;
  const hit = (ms = 60) => { HIT = Math.max(HIT, now() + (calm() ? ms / 2 : ms)); };
  const held = () => now() < HIT;
  // a colour role of the object art (21-art.css): its token (y -> --ill-yellow, y2 -> --ill-yellow-2)
  const HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan', m: 'cream', e: 'grey', w: 'white' };
  const col = r => css('--ill-' + (HUE[r[0]] || 'white') + (r[1] && !(r[0] == 'w' && r[1] == '1') ? '-' + r[1] : ''));
  const SH = {};
  const star = (x, n, r0, r1) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r1 : r0; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); };
  const heart = (x, r) => { x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.3, 0, -r * .7, -r, 0, -r * .4); x.bezierCurveTo(r * .7, -r, r * 1.3, 0, 0, r * .9); x.closePath(); };
  function shape(k, c = 'y', px = 24) {
    px = Math.max(8, Math.min(96, Math.round(px / 4) * 4));
    const key = k + c + px;
    if (SH[key]) return SH[key];
    const cv = can(px, px), x = cv.getContext('2d'), r = px * .42, lit = c[0] == 'w' ? col('w') : col(c[0] + '1'), base = col(c[0]), shd = col(c[0] + (c[0] == 'w' ? '3' : '2'));
    x.translate(px / 2, px / 2);
    const path = (s, dx = 0, dy = 0) => {
      x.save(); x.translate(dx, dy); x.scale(s, s);
      if (k == 'star') star(x, 5, r, r * .45);
      else if (k == 'spark') star(x, 4, r, r * .28);
      else if (k == 'heart') heart(x, r * .95);
      else if (k == 'conf') { x.beginPath(); x.rect(-r, -r * .45, r * 2, r * .9); }
      else if (k == 'puff') { x.beginPath(); for (const [a, b, q] of [[-.38, .12, .55], [.36, .14, .55], [0, -.16, .68]]) { x.moveTo(a * r + q * r, b * r); x.arc(a * r, b * r, q * r, 0, 7); } }
      else { x.beginPath(); x.arc(0, 0, r, 0, 7); }
      x.restore();
    };
    if (k == 'puff') x.globalAlpha = .9;
    x.fillStyle = shd; path(1, r * .08, r * .1); x.fill();
    x.fillStyle = base; path(.92, -r * .03, -r * .03); x.fill();
    x.globalAlpha = .75; x.fillStyle = lit; path(.42, -r * .28, -r * .3); x.fill();
    if (k == 'coin') { x.globalAlpha = 1; x.fillStyle = shd; star(x, 5, r * .42, r * .2); x.fill(); }
    return (SH[key] = cv);
  }
  function draw(x, P, f) {
    for (const q of P.list) {
      const v = f(q);
      if (!v) continue;
      const u = q.life / q.max, [px, py, s] = v, sz = s * (q.grow ? 1 + (1 - u) * .8 : u < .3 ? .4 + u * 2 : 1);
      if (!(sz > .5)) continue;
      x.globalAlpha = Math.min(1, u * 3);
      const c = shape(q.k == 'dot' ? 'dot' : q.k, q.c, s > 40 ? 64 : s > 20 ? 32 : 16);
      if (q.rot || q.k == 'conf') {
        x.save(); x.translate(px, py); x.rotate(q.rot);
        if (q.k == 'conf') x.scale(1, Math.abs(Math.cos(q.rot * 2.3)) * .8 + .2);
        x.drawImage(c, -sz / 2, -sz / 2, sz, sz); x.restore();
      } else x.drawImage(c, px - sz / 2, py - sz / 2, sz, sz);
    }
    x.globalAlpha = 1;
  }
  // the screen's own canvas for JFX.pop (one canvas pixel a css pixel: small soft bits need no more)
  let OV = null;
  const PRE = {
    stars: [8, 'star', ['y'], 260, { g: 520, up: -160, life: .8, vr: 6, r: 26 }],
    confetti: [26, 'conf', ['y', 'p', 'c', 'g', 'v', 'o'], 380, { g: 620, up: -330, drag: 1.4, life: 1.5, vr: 9, r: 16 }],
    sparkle: [6, 'spark', ['w', 'y'], 120, { life: .5, r: 20, vr: 3 }],
    puff: [6, 'puff', ['w'], 70, { g: -40, life: .5, grow: 1, r: 26, drag: 2 }],
    hearts: [6, 'heart', ['p', 'r'], 150, { g: -120, up: -90, life: .9, drag: 1.5, r: 22, vr: 1 }],
    coins: [6, 'coin', ['y'], 200, { g: 600, up: -220, life: .8, r: 20, vr: 4 }],
  };
  function pop(x, y, kind = 'stars', n) {
    if (calm() || typeof document == 'undefined' || !document.body || !document.body.appendChild || !(x >= 0 && y >= 0)) return;
    try { pop1(x, y, kind, n); } catch (e) {} // (a page without a real canvas, as in tools/test.js, shows nothing)
  }
  function pop1(x, y, kind, n) {
    const pr = PRE[kind] || PRE.stars, o = pr[4];
    if (!OV || !OV.c.isConnected) {
      const c = OV ? OV.c : can(1, 1);
      c.className = 'jfx-ov';
      c.setAttribute('aria-hidden', 'true');
      document.body.appendChild(c);
      OV = OV || { c, x: c.getContext('2d'), P: pool(30), raf: 0, t: 0, w: 0, h: 0 };
    }
    const k = Math.min(1, devicePixelRatio || 1), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k);
    if (OV.w != w || OV.h != h) { OV.c.width = OV.w = w; OV.c.height = OV.h = h; OV.k = k; OV.d = null; }
    const m = n || pr[0], a0 = Math.random() * 6.28;
    for (let i = 0; i < m; i++) {
      const a = a0 + i / m * 6.28, sp = pr[3] * (.55 + ((i * 7) % 5) * .12);
      OV.P.emit({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .75 + (o.up || 0), g: o.g, drag: o.drag, life: o.life * (.8 + (i % 3) * .12),
        k: pr[1], c: pr[2][i % pr[2].length], grow: o.grow, rot: o.vr > 2 ? a : 0, vr: (o.vr || 0) * (i % 2 ? 1 : -1), r: o.r * (.75 + (i % 4) * .12) });
    }
    if (!OV.raf) { OV.t = 0; OV.raf = requestAnimationFrame(ovf); }
  }
  // each frame clears only the box the bits were drawn in last time (a full-screen clear costs a cheap tablet more than the bits)
  function ovf(t) {
    const O = OV, dt = O.t ? Math.min(.05, (t - O.t) / 1000) : 1 / 60, d = O.d;
    O.t = t;
    if (d) O.x.clearRect(d[0], d[1], d[2] - d[0], d[3] - d[1]);
    O.P.step(dt);
    if (!O.P.list.length) { O.raf = 0; O.d = null; return; }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    draw(O.x, O.P, q => {
      const x = q.x * O.k, y = q.y * O.k, r = q.r * O.k;
      x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r);
      return [x, y, r];
    });
    O.d = [Math.floor(x0 - 2), Math.floor(y0 - 2), Math.ceil(x1 + 2), Math.ceil(y1 + 2)];
    O.raf = requestAnimationFrame(ovf);
  }
  const anim = (el, kf, ms, ease = 'ease-out') => (!calm() && el && el.animate ? el.animate(kf, { duration: ms, easing: ease, composite: 'add' }) : null);
  const shake = (el, px = 6) => anim(el, [{ transform: 'none' }, { transform: `translate(${px}px,${-px / 2}px)` }, { transform: `translate(${-px * .8}px,${px / 3}px)` },
    { transform: `translate(${px / 2}px,0)` }, { transform: 'none' }], 260, 'linear');
  const pulse = (el, s = .16) => anim(el, [{ transform: 'none' }, { transform: `scale(${1 + s},${1 - s})`, offset: .3 }, { transform: `scale(${1 - s / 2},${1 + s / 2})`, offset: .62 }, { transform: 'none' }], 380);
  // sounds: tone() and SFX are silent with Sound effects off; a pitch a few per cent off each time keeps repeats from sounding canned
  const PENT = [0, 2, 4, 7, 9];
  const note = (i = 0, o = {}) => {
    if (typeof tone != 'function' || typeof NOTE != 'function') return;
    const m = (o.root || 72) + PENT[i % 5] + 12 * Math.floor(i / 5);
    tone(NOTE(Math.min(103, m)) * (1 + (Math.random() - .5) * .02), o.d || .09, o.t || 0, o.type || 'triangle', (o.vol || .06) * (calm() ? .6 : 1));
  };
  function sfx(k, ...a) {
    if (typeof SFX == 'undefined' || !SFX[k]) return;
    const o = typeof synth == 'function' ? synth : null, m = 1 + (Math.random() - .5) * .08;
    if (!o) return SFX[k](...a);
    synth = (f, d, t, ty, v, sl) => o(f * m, d, t, ty, v, sl && sl * m);
    try { SFX[k](...a); } finally { synth = o; }
  }
  const bz = ms => { try { return typeof buzz == 'function' && buzz(ms); } catch (e) { return false; } };
  // "+44", "9", "3 / 48": the first whole number counts up; a time ("31.2 s", "1:05") is shown as it is
  // (the element keeps its real text, which a screen reader and the tests read; the counting number is drawn over it, CSS .jfx-cnt)
  function count(el, txt = el && el.textContent, o = {}) {
    const m = /^(\+?)(\d{1,6})(?![\d.:,])(.*)$/.exec(txt || ''), n = m ? +m[2] : 0, v0 = Math.max(0, Math.min(n, o.from | 0));
    if (!el || n - v0 < 2 || calm() || !el.classList) return 0;
    const ms = Math.min(900, 320 + (n - v0) * 30), steps = Math.min(12, n - v0), k0 = (el._jc = (el._jc || 0) + 1);
    el.classList.add('jfx-cnt');
    el.dataset.n = m[1] + v0 + m[3];
    let t0 = 0, last = -1;
    const f = t => {
      if (el._jc !== k0) return;
      if (!el.isConnected) { el.classList.remove('jfx-cnt'); return; }
      if (!t0) t0 = t;
      const u = Math.min(1, (t - t0) / ms), k = 1 - Math.pow(1 - u, 3), s = Math.floor(k * steps);
      el.dataset.n = m[1] + Math.round(v0 + (n - v0) * k) + m[3];
      if (s != last) { last = s; note(s, { vol: .035, d: .05, root: 79 }); }
      if (u < 1) return requestAnimationFrame(f);
      el.classList.remove('jfx-cnt');
      pulse(el, .22);
    };
    setTimeout(() => requestAnimationFrame(f), o.delay || 0);
    return ms + (o.delay || 0);
  }
  // the end card (GH.end): the card is drawn whole first (so a screen reader and a quick tap see it all), then it comes alive
  function endFx(el, o = {}) {
    const card = el && el.firstChild;
    if (!card || !card.querySelectorAll || calm()) return;
    const st = [...card.querySelectorAll('.gh-estars .rs')];
    let t = 420;
    st.forEach((s, i) => {
      const on = s.classList.contains('on');
      s.style.opacity = '0';
      setTimeout(() => {
        s.style.opacity = '';
        if (!s.isConnected) return;
        anim(s, [{ transform: 'scale(2.6) rotate(-30deg)' }, { transform: 'scale(.82)', offset: .55 }, { transform: 'none' }], 400);
        if (s.animate) s.animate([{ opacity: 0 }, { opacity: 1, offset: .45 }], 400);
        if (!on) return;
        note(3 + i * 2, { vol: .07, d: .22, type: 'sine' });
        const r = s.getBoundingClientRect();
        setTimeout(() => pop(r.left + r.width / 2, r.top + r.height / 2, 'sparkle', 5), 200);
        bz(12);
      }, t + i * 320);
    });
    t += st.length * 320;
    card.querySelectorAll('.gh-stat b').forEach((b, i) => count(b, b.textContent, { delay: t + i * 140 }));
    if (o.win) setTimeout(() => { if (!card.isConnected) return; const r = card.getBoundingClientRect(); pop(r.left + r.width / 2, r.top + Math.min(160, r.height * .3), 'confetti'); }, 260);
  }
  Object.assign(JFX, { spring, sq, hit, held, shape, draw, pop, shake, pulse, note, sfx, buzz: bz, count, end: endFx, col,
    stop: () => { stop1(); if (OV) OV.P.clear(); } });
})();
/* ---------- Snack Stand: run a little snack stand for one busy day (G-04a; CSS src/css/49-game-snack.css) ----------
   An original Whistlestop game (docs/GAMES_RESEARCH.md, "Game A"). Both files go into games2.<VER>.js (tools/build.py PARTS: the
   newer Game Room games load after games.<VER>.js, which holds the hub, GH.reg and the gh* drawing helpers this file uses).

   How it plays
   - Friendly animal customers come to the counter. A speech bubble shows the order as pictures (the same pictures as the food
     buttons). The child taps the food (or drags it onto the plate); the snack builds up on the plate; Undo takes the last thing
     off; Serve hands it over. The customer cheers, pays coins and walks off happily. A day is 8 to 12 customers, then the sign
     turns to "Closed" and the shared end card shows stars (orders right the first time), customers, coins and the best combo.
   - Calm (the default): one customer at a time, 1 to 3 things, no clock at all. Busy (chosen by the child): two or three
     customers at once, longer orders, pancakes to cook on the grill, and a patience heart over each customer. When a heart runs
     out the customer still waits, gets the snack and smiles: only the tip is missed. Nobody ever leaves unserved.
   - Coins are this game's own money (not Pet Shop coins, R-02 4.3). They buy a fixed list of 30 things for the stand: new food,
     awning colours, signs, counters, decorations and a helper bird. Every price is shown, nothing is random, nothing changes
     while the app is closed, there are no streaks. Five places (park, beach, snowy hill, fair, moon) open with stars; each brings
     its own animals and one special food.
   - Give change (optional, off by default, from 2nd grade): the customer pays with 5, 10 or 20 and the child taps the change
     from the till. A wrong count only asks to count again, then shows the answer.

   Code: data, drawings (object-art style, DESIGN_SYSTEM 6.5: light from the top left, shade, base, highlight, soft ink shadow;
   --a-* roles only, no raw colours, no emoji; existing ART drawings reused through snArt), the day simulation (snNew, snStep,
   snAdd, snUndo, snPan, snServe, snChange: no DOM, seeded, the tests play whole days), and the screens (menu, shop, the day).
   Game time: exactly like the other games (ptLeft() before a day, gtStart while it runs, held by the pause sheet, the shared
   time-up card). view() stops the day through snStop().
   Save: S.snack (created when the game is first opened; old saves load unchanged), read field by field by snS():
   {coins, days, served, stars: {place: 0-3}, combo, own: {id: 1}, awn, sign, ctr, place, mode, till}
   G-04a2 adds, by id with defaults: kind ('mix' or a kind of day), book {dish: times made}, cafe {id: 1} (the café journey and its
   upgrades), kd {kind: best stars}, tw (the date today's guest was served).

   G-04a2 (R-03 N1-N4, A1, A3, A5): kinds of days that open one after another with days played (SN_KINDS: open day, taste test,
   special of the day, the place's own day, picky customers, birthday party, recipe day with steps, rush hour in Busy); three more
   places (farm, castle, under the sea); a café journey (stand -> food cart -> little café -> diner) with fixed upgrades bought with
   coins (SN_CAFE); a recipe book that fills in (SN_DISHES); a "Next goal" line; today's guest from the date (snTwist: a small bonus
   the first time a day, nothing lost on a missed day, no streak); customers that idle, think, hop and sit at tables; steam and
   sparkles; a gentle tune per place through tone() (Sound effects on, Music on, not in Calm mode). */

const SN_DEV = { fast: 1 }; // test hook (smoke): the day's clock runs this many times faster

/* ---- the food: id -> [name, station, price, plural] ---- */
const SN_ING = {
  bread: ['Bread', 'sand', 1, 'bread'], cheese: ['Cheese', 'sand', 1, 'cheese'], tomato: ['Tomato', 'sand', 1, 'tomatoes'],
  lettuce: ['Lettuce', 'sand', 1, 'lettuce'], egg: ['Egg', 'sand', 2, 'eggs'],
  van: ['Vanilla', 'ice', 2, 'vanilla scoops'], straw: ['Strawberry', 'ice', 2, 'strawberry scoops'],
  choc: ['Chocolate', 'ice', 2, 'chocolate scoops'], mint: ['Mint', 'ice', 2, 'mint scoops'],
  apple: ['Apple juice', 'juice', 2, 'apple juices'], grape: ['Grape juice', 'juice', 2, 'grape juices'],
  berry: ['Berry juice', 'juice', 3, 'berry juices'], orange: ['Orange juice', 'juice', 2, 'orange juices'],
  cocoa: ['Hot cocoa', 'juice', 3, 'hot cocoas'],
  cookie: ['Cookie', 'treat', 1, 'cookies'], cake: ['Cake', 'treat', 3, 'cakes'], milk: ['Milk', 'treat', 2, 'milks'],
  pizza: ['Pizza', 'treat', 3, 'pizzas'], starc: ['Star cookie', 'treat', 2, 'star cookies'],
  pancake: ['Pancake', 'grill', 3, 'pancakes'],
  // G-04a2: ice for a picky drink; the recipe kitchen (Toast and Blender tabs, only on days that need them); the new places' specials
  icecube: ['Ice cubes', 'juice', 1, 'ice cubes'],
  toast: ['Toast', 'kit', 1, 'toasts'], jam: ['Jam', 'kit', 1, 'jam'], honey: ['Honey', 'kit', 1, 'honey'], cream: ['Cream', 'kit', 1, 'cream'],
  mallow: ['Marshmallow', 'kit', 1, 'marshmallows'],
  banana: ['Banana', 'mix', 1, 'bananas'], berries: ['Berries', 'mix', 1, 'berries'], yogurt: ['Yogurt', 'mix', 1, 'yogurts'], blend: ['Blend', 'mix', 0, 'blends'],
  corn: ['Corn', 'treat', 2, 'corn cobs'], pie: ['Pie', 'treat', 3, 'pies'], jelly: ['Jelly', 'treat', 2, 'jellies'],
};
const SN_STATIONS = [['sand', 'Sandwich', 'bread'], ['ice', 'Ice cream', 'van'], ['juice', 'Drinks', 'apple'], ['treat', 'Treats', 'cookie'],
  ['grill', 'Grill', 'pancake'], ['kit', 'Toast', 'toast'], ['mix', 'Blender', 'blend']];
const SN_EXTRA = ['icecube', 'toast', 'jam', 'honey', 'cream', 'mallow', 'banana', 'berries', 'yogurt', 'blend']; // only on days that need them
const SN_HOT = ['cocoa', 'pancake', 'toast', 'pie', 'corn']; // steam rises from these on the plate
const SN_FILL = ['cheese', 'tomato', 'lettuce', 'egg']; // sandwich fillings (bread goes on both sides)
const SN_FREE = ['bread', 'cheese', 'van', 'apple', 'cookie']; // on the menu from the first day
// places: id, name, stars needed, sky tokens, customers, special food, and (G-04a2) the place's own kind of day:
// day {id, name, line, how (the order maker), st (the stations that day uses)}
const SN_PLACES = [
  { id: 'park', name: 'Sunny Park', need: 0, sky: ['sky-1', 'sky'], who: ['cat', 'dog', 'rabbit', 'duck', 'mouse', 'fox'], sp: '',
    day: { id: 'picnic', name: 'Picnic day', line: 'Every order is a picnic: a sandwich and a drink.', how: 'picnic', st: ['sand', 'juice', 'treat'] } },
  { id: 'beach', name: 'Sandy Beach', need: 2, sky: ['sea-1', 'sea'], who: ['crab', 'turtle', 'duck', 'frog', 'pig', 'chick'], sp: 'orange',
    day: { id: 'hot', name: 'Hot day', line: 'Everyone wants something cold. Some want extra ice!', how: 'cold', st: ['ice', 'juice'] } },
  { id: 'snow', name: 'Snowy Hill', need: 5, sky: ['blue', 'sky-1'], who: ['sheep', 'owl', 'bear', 'rabbit', 'fox', 'hen'], sp: 'cocoa',
    day: { id: 'cocoa', name: 'Cocoa day', line: 'Hot cocoa, step by step: cocoa, then cream, then a marshmallow.', how: 'cocoa', st: ['juice', 'kit', 'treat'] } },
  { id: 'fair', name: 'The Fair', need: 8, sky: ['dusk', 'dusk-1'], who: ['lion', 'elephant', 'giraffe', 'horse', 'pig', 'cow'], sp: 'pizza',
    day: { id: 'parade', name: 'Parade day', line: 'The band comes in threes: three of the same, please!', how: 'parade', st: ['sand', 'ice', 'juice', 'treat', 'grill'] } },
  { id: 'moon', name: 'The Moon', need: 11, sky: ['night', 'night-1'], who: ['owl', 'mouse', 'cat', 'bear', 'dog', 'frog'], sp: 'starc',
    day: { id: 'stars', name: 'Star party', line: 'Two big star parties on the Moon!', how: 'party', st: ['sand', 'ice', 'juice', 'treat', 'grill'] } },
  { id: 'farm', name: 'The Farm', need: 13, sky: ['sky', 'sun'], who: ['cow', 'sheep', 'pig', 'hen', 'horse', 'chick'], sp: 'corn',
    day: { id: 'harvest', name: 'Harvest day', line: 'Fresh corn from the field with every order.', how: 'harvest', st: ['sand', 'juice', 'treat'] } },
  { id: 'castle', name: 'The Castle', need: 16, sky: ['lilac', 'rose'], who: ['lion', 'owl', 'bear', 'horse', 'fox', 'elephant'], sp: 'pie',
    day: { id: 'feast', name: 'Royal feast', line: 'The king and queen have a feast. The biggest order ever!', how: 'feast', st: ['sand', 'ice', 'juice', 'treat', 'grill'] } },
  { id: 'sea', name: 'Under the Sea', need: 20, sky: ['sea', 'sea-2'], who: ['fish', 'crab', 'turtle', 'frog', 'duck'], sp: 'jelly',
    day: { id: 'jelly', name: 'Jelly day', line: 'Wobbly jelly and cold drinks for everyone.', how: 'jelly', st: ['ice', 'juice', 'treat'] } },
];
const SN_WHO = {
  cat: 'Mimi', dog: 'Rufus', rabbit: 'Bo', duck: 'Dot', mouse: 'Nibbles', fox: 'Fern', crab: 'Clack', turtle: 'Shelly', frog: 'Fizz',
  pig: 'Rosie', chick: 'Peep', sheep: 'Woolly', owl: 'Hoot', bear: 'Bruno', hen: 'Henny', lion: 'Leo', elephant: 'Ellie',
  giraffe: 'Gigi', horse: 'Hazel', cow: 'Daisy', fish: 'Finn', bee: 'Buzz', butterfly: 'Flutter',
};
const SN_MAXSTARS = 3 * 8; // three stars a place

/* ---- G-04a2: the kinds of days. They open one after another with days played (never by luck); Mix plays the open ones in turn.
   id, name, line, days (days played to open it), busy (Busy only), pic (an ART or food drawing for its card) ---- */
const SN_KINDS = [
  { id: 'plain', name: 'Open day', line: 'Customers order anything on your menu.', days: 0, pic: 'van' },
  { id: 'taste', name: 'Taste test', line: 'A quiet day. Each customer tastes one thing, and you choose which!', days: 0, pic: 'spoon' },
  { id: 'special', name: 'Special of the day', line: 'Today has a special snack on a card. Many customers want it!', days: 2, pic: 'star' },
  { id: 'place', name: "The place's own day", line: '', days: 3, pic: '' },
  { id: 'picky', name: 'Picky customers', line: 'Some customers ask for "no tomato" or "extra ice". Look closely!', days: 4, pic: 'cheese' },
  { id: 'party', name: 'Birthday party', line: 'A birthday party orders for the whole table. Count it all!', days: 6, pic: 'gift' },
  { id: 'recipe', name: 'Recipe day', line: 'Toast and smoothies, step by step: 1, 2, 3!', days: 8, pic: 'toast' },
  { id: 'rush', name: 'Rush hour', line: 'Lots of hungry customers, one after another. Busy only.', days: 10, busy: true, pic: 'clock' },
];
// the recipe book: named snacks. steps: made in this order (the bubble numbers them). where: only at that place. busy: Busy only.
const SN_DISHES = [
  { id: 'cheesy', name: 'Cheese sandwich', items: ['bread', 'cheese', 'bread'] },
  { id: 'tomsand', name: 'Tomato sandwich', items: ['bread', 'cheese', 'tomato', 'bread'], busy: true },
  { id: 'garden', name: 'Garden sandwich', items: ['bread', 'lettuce', 'tomato', 'bread'], busy: true },
  { id: 'eggsand', name: 'Egg sandwich', items: ['bread', 'egg', 'bread'] },
  { id: 'cone', name: 'Vanilla cone', items: ['van'] },
  { id: 'double', name: 'Double scoop', items: ['van', 'straw'] },
  { id: 'chocmint', name: 'Choc-mint cone', items: ['choc', 'mint'] },
  { id: 'rainbow', name: 'Rainbow cone', items: ['straw', 'van', 'mint'] },
  { id: 'cookmilk', name: 'Cookies and milk', items: ['cookie', 'cookie', 'milk'] },
  { id: 'cakejuice', name: 'Cake and juice', items: ['cake', 'apple'] },
  { id: 'grapecake', name: 'Cake and grape juice', items: ['cake', 'grape'] },
  { id: 'stack', name: 'Pancake stack', items: ['pancake', 'pancake'], busy: true },
  { id: 'sunny', name: 'Orange and ice cream', items: ['orange', 'van'], where: 'beach' },
  { id: 'cocoacookie', name: 'Cocoa and a cookie', items: ['cocoa', 'cookie'], where: 'snow' },
  { id: 'pizzajuice', name: 'Pizza and juice', items: ['pizza', 'apple'], where: 'fair' },
  { id: 'starmilk', name: 'Star cookies and milk', items: ['starc', 'starc', 'milk'], where: 'moon' },
  { id: 'cornjuice', name: 'Corn and apple juice', items: ['corn', 'apple'], where: 'farm' },
  { id: 'piemilk', name: 'Pie and milk', items: ['pie', 'milk'], where: 'castle' },
  { id: 'jellyjuice', name: 'Jelly and berry juice', items: ['jelly', 'berry'], where: 'sea' },
  { id: 'jamtoast', name: 'Jam toast', items: ['toast', 'jam', 'banana'], steps: true },
  { id: 'honeytoast', name: 'Honey toast', items: ['toast', 'honey', 'berries'], steps: true },
  { id: 'creamtoast', name: 'Berry cream toast', items: ['toast', 'cream', 'berries'], steps: true },
  { id: 'berrysmoo', name: 'Berry smoothie', items: ['berries', 'yogurt', 'blend'], steps: true },
  { id: 'banasmoo', name: 'Banana smoothie', items: ['banana', 'yogurt', 'blend'], steps: true },
  { id: 'bigsmoo', name: 'Big fruit smoothie', items: ['banana', 'berries', 'yogurt', 'blend'], steps: true, busy: true },
  { id: 'pantreat', name: 'Pancake with honey', items: ['pancake', 'honey', 'banana'], steps: true, busy: true },
  { id: 'cocoacream', name: 'Cocoa with cream', items: ['cocoa', 'cream', 'mallow'], steps: true, where: 'snow' },
];
// the café journey and its upgrades (the second catalogue, R-03 N2): [id, group, name, price]. Opens after 12 things from the
// Stand shop or 8 days; each stage needs the one before; a stage's upgrades need that stage. Fixed prices, nothing random.
const SN_CAFE = [
  ['cart', 'stage', 'Food cart', 150], ['cafe', 'stage', 'Little café', 300], ['diner', 'stage', 'The Diner', 600],
  ['umbrella', 'cart', 'Big umbrella', 40], ['chalk', 'cart', 'Chalk board', 45], ['cooler', 'cart', 'Cool box', 50], ['lights', 'cart', 'String lights', 60],
  ['clock', 'cafe', 'Café clock', 60], ['window', 'cafe', 'Window flowers', 70], ['plants', 'cafe', 'Big plants', 80], ['tables', 'cafe', 'Tables and chairs', 90],
  ['pies', 'diner', 'Pie case', 100], ['mixer', 'diner', 'Shake mixer', 110], ['booth', 'diner', 'Comfy booth', 120], ['neon', 'diner', 'Glowing sign', 140],
  ['helper2', 'diner', 'Chick helper', 160],
];
const SN_STAGES = ['Snack Stand', 'Snack Cart', 'Little Café', 'The Diner'];
const SN_CAFE_OPEN = 12; // Stand shop things (or 8 days) that open the café journey
// the stand shop: [id, group, name, price]. Menu ids are food ids. Free styles (red awning, wood sign, wood counter) are not listed.
const SN_SHOP = [
  ['tomato', 'menu', 'Tomato', 12], ['milk', 'menu', 'Milk', 12], ['straw', 'menu', 'Strawberry ice cream', 15],
  ['lettuce', 'menu', 'Lettuce', 18], ['grape', 'menu', 'Grape juice', 18], ['choc', 'menu', 'Chocolate ice cream', 22],
  ['cake', 'menu', 'Cake', 25], ['egg', 'menu', 'Egg', 25], ['berry', 'menu', 'Berry juice', 28], ['mint', 'menu', 'Mint ice cream', 32],
  ['pancake', 'menu', 'Pancake grill', 50],
  ['awn-b', 'awn', 'Blue awning', 20], ['awn-g', 'awn', 'Green awning', 20], ['awn-y', 'awn', 'Yellow awning', 30],
  ['awn-v', 'awn', 'Purple awning', 30], ['awn-p', 'awn', 'Pink awning', 40],
  ['sign-star', 'sign', 'Star sign', 35], ['sign-heart', 'sign', 'Heart sign', 45], ['sign-lights', 'sign', 'Light-up sign', 60],
  ['ctr-mint', 'ctr', 'Mint tile counter', 45], ['ctr-candy', 'ctr', 'Candy stripe counter', 55],
  ['flowers', 'deco', 'Flower pot', 15], ['bell', 'deco', 'Counter bell', 18], ['jar', 'deco', 'Tip jar', 18], ['plant', 'deco', 'Little tree', 22],
  ['balloons', 'deco', 'Balloons', 28], ['board', 'deco', 'Menu board', 30], ['bunting', 'deco', 'Bunting', 35], ['lantern', 'deco', 'Lantern', 40],
  ['bird', 'help', 'Helper bird', 80],
];
const SN_GROUPS = [['menu', 'New food'], ['awn', 'Awning'], ['sign', 'Sign'], ['ctr', 'Counter'], ['deco', 'Decorations'], ['help', 'Helper']];
const SN_AWN = { r: 'Red', b: 'Blue', g: 'Green', y: 'Yellow', v: 'Purple', p: 'Pink' };

/* ---- the save (S.snack): read with defaults, every value checked; coins can never go below 0 ---- */
const snNum = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
const snObj = v => (v && typeof v == 'object' && !Array.isArray(v) ? v : {});
function snS() {
  const r = (S.snack = snObj(S.snack));
  r.coins = snNum(r.coins, 0, 1e7);
  r.days = snNum(r.days, 0, 1e7);
  r.served = snNum(r.served, 0, 1e8);
  r.combo = snNum(r.combo, 0, 99);
  r.stars = snObj(r.stars);
  for (const k in r.stars) {
    if (!SN_PLACES.some(p => p.id === k)) delete r.stars[k];
    else r.stars[k] = snNum(r.stars[k], 0, 3);
  }
  r.own = snObj(r.own);
  for (const k in r.own) if (!SN_SHOP.some(x => x[0] === k)) delete r.own[k];
  if (!SN_AWN[r.awn] || (r.awn != 'r' && !r.own['awn-' + r.awn])) r.awn = 'r';
  if (!['wood', 'star', 'heart', 'lights'].includes(r.sign) || (r.sign != 'wood' && !r.own['sign-' + r.sign])) r.sign = 'wood';
  if (!['wood', 'mint', 'candy'].includes(r.ctr) || (r.ctr != 'wood' && !r.own['ctr-' + r.ctr])) r.ctr = 'wood';
  if (r.mode !== 'calm' && r.mode !== 'busy') r.mode = 'calm';
  r.till = !!r.till;
  if (!SN_PLACES.some(p => p.id === r.place) || !snPlaceOpen(SN_PLACES.find(p => p.id === r.place), r)) r.place = 'park';
  // G-04a2 fields, by id with defaults
  r.book = snObj(r.book);
  for (const k in r.book) {
    if (!SN_DISHES.some(d => d.id === k)) delete r.book[k];
    else r.book[k] = snNum(r.book[k], 0, 1e6);
  }
  r.cafe = snObj(r.cafe);
  for (const k in r.cafe) if (!SN_CAFE.some(x => x[0] === k)) delete r.cafe[k];
  r.kd = snObj(r.kd);
  for (const k in r.kd) {
    if (!SN_KINDS.some(x => x.id === k)) delete r.kd[k];
    else r.kd[k] = snNum(r.kd[k], 0, 3);
  }
  if (r.kind !== 'mix' && !(SN_KINDS.some(x => x.id === r.kind) && snKindOpen(r.kind, r))) r.kind = 'mix';
  r.tw = typeof r.tw == 'string' && r.tw.length < 12 ? r.tw : '';
  // G-MOVES fields, by id with defaults: mv (1 once the Star serve card was seen), bs (the chef's taste tests: {placeId: {n, w}})
  if (r.mv !== 1) delete r.mv;
  r.bs = GH.bossRec(r.bs, k => SN_PLACES.some(p => p.id === k));
  return r;
}
// the hub and the tests read without creating S.snack
const snPeek = () => (S.snack && typeof S.snack == 'object' && !Array.isArray(S.snack) ? S.snack : {});
const snStarsAll = (r = snPeek()) => SN_PLACES.reduce((a, p) => a + snNum((r.stars || {})[p.id], 0, 3), 0);
const snPlaceOpen = (pl, r = snPeek()) => snStarsAll(r) >= pl.need;
const snTillOK = () => (S.grade == null ? 0 : +S.grade) >= 2; // give change: 2nd grade and up
const snOwns = (r, id) => SN_FREE.includes(id) || !!snObj(r.own)[id];
// buy a shop item: true when bought; never takes more coins than there are
function snBuy(id) {
  const r = snS(), it = SN_SHOP.find(x => x[0] === id);
  if (!it || r.own[id] || r.coins < it[3]) return false;
  r.coins -= it[3];
  r.own[id] = 1;
  if (it[1] == 'awn') r.awn = id.slice(4);
  if (it[1] == 'sign') r.sign = id.slice(5);
  if (it[1] == 'ctr') r.ctr = id.slice(4);
  return true;
}
// the food a day at this place and in this mode can ask for: owned menu items, the place's special, pancakes only when Busy;
// G-04a2: the kind of day adds what it needs (ice cubes, the recipe kitchen) and may keep to fewer stations (at most 5 tabs)
const SN_KIND_ADD = { picky: ['icecube'], cold: ['icecube'], jelly: ['icecube'], recipe: ['toast', 'jam', 'honey', 'cream', 'banana', 'berries', 'yogurt', 'blend'],
  cocoa: ['cream', 'mallow'] };
const SN_KIND_ST = { recipe: ['kit', 'mix', 'juice', 'grill'], taste: ['ice', 'juice', 'treat'] };
function snHow(kind, place) {
  if (kind != 'place') return kind || 'plain';
  return ((SN_PLACES.find(p => p.id === place) || SN_PLACES[0]).day || {}).how || 'plain';
}
function snAvail(own, place, mode, kind) {
  const pl = SN_PLACES.find(p => p.id === place) || SN_PLACES[0], r = { own: own || {} };
  const how = snHow(kind, place), add = SN_KIND_ADD[how] || [], st = kind == 'place' ? pl.day.st : SN_KIND_ST[how];
  return Object.keys(SN_ING).filter(id => {
    if (st && !st.includes(SN_ING[id][1])) return false;
    if (SN_EXTRA.includes(id)) return add.includes(id);
    if (SN_PLACES.some(p => p.sp === id)) return id === pl.sp;
    if (id == 'pancake' && mode != 'busy') return false;
    return snOwns(r, id);
  });
}
// G-04a2: what is open and what comes next
const snStage = (r = snPeek()) => { const c = snObj(r.cafe); return c.diner ? 3 : c.cafe ? 2 : c.cart ? 1 : 0; };
const snCafeOpen = (r = snPeek()) => Object.keys(snObj(r.own)).filter(k => SN_SHOP.some(x => x[0] === k)).length >= SN_CAFE_OPEN || snNum(r.days, 0, 1e7) >= 8;
function snKindOpen(id, r = snPeek(), mode) {
  const k = SN_KINDS.find(x => x.id === id);
  if (!k || snNum(r.days, 0, 1e7) < k.days) return false;
  return !(k.busy && (mode || r.mode) != 'busy');
}
// the kind of the next day: the chosen one, or with Mix the open kinds in turn (taste tests in the mix only up to 1st grade)
function snKindFor(r = snPeek()) {
  if (r.kind && r.kind !== 'mix' && snKindOpen(r.kind, r)) return r.kind;
  const young = (S.grade == null ? 0 : +S.grade) <= 1;
  const open = SN_KINDS.filter(k => snKindOpen(k.id, r) && (k.id != 'taste' || young || snNum(r.days, 0, 1e7) < 2)).map(k => k.id);
  return open[snNum(r.days, 0, 1e7) % open.length] || 'plain';
}
const snKindName = (kind, place) => (kind == 'place' ? (SN_PLACES.find(p => p.id === place) || SN_PLACES[0]).day.name : (SN_KINDS.find(k => k.id === kind) || SN_KINDS[0]).name);
const snKindLine = (kind, place) => (kind == 'place' ? (SN_PLACES.find(p => p.id === place) || SN_PLACES[0]).day.line : (SN_KINDS.find(k => k.id === kind) || SN_KINDS[0]).line);
// a stable number from a text (today's guest, the special)
function snHash(s) {
  let h = 2166136261;
  for (const c of String(s)) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
// today's twist from the date: a guest who visits every place today and loves one food (the same all day, another tomorrow).
// Serving the guest pays +5 the first time that day; a missed day loses nothing.
const SN_FAV = ['van', 'straw', 'choc', 'mint', 'apple', 'grape', 'berry', 'cookie', 'cake', 'milk'];
const SN_FAV_FREE = { ice: 'van', juice: 'apple', treat: 'cookie' };
function snTwist(key) {
  const h = snHash('snack' + key), who = Object.keys(SN_WHO);
  return { key, who: who[h % who.length], fav: SN_FAV[(h >>> 8) % SN_FAV.length] };
}
// the dishes one place and mode can make (the special of the day and picky orders use them)
function snDishesFor(avail, place, mode, steps) {
  return SN_DISHES.filter(d => !!d.steps === !!steps && (!d.where || d.where === place) && (!d.busy || mode == 'busy') && d.items.every(i => avail.includes(i)));
}
// buy a café journey stage or upgrade: true when bought
function snCafeReady(id, r) {
  const it = SN_CAFE.find(x => x[0] === id);
  if (!it || !snCafeOpen(r)) return false;
  if (it[1] == 'stage') return id == 'cart' || (id == 'cafe' ? !!r.cafe.cart : !!r.cafe.cafe);
  return !!r.cafe[it[1]];
}
function snBuyCafe(id) {
  const r = snS(), it = SN_CAFE.find(x => x[0] === id);
  if (!it || r.cafe[id] || r.coins < it[3] || !snCafeReady(id, r)) return false;
  r.coins -= it[3];
  r.cafe[id] = 1;
  return true;
}
// the menu's next goal: the nearest thing to aim for, in a fixed order
function snNextGoal(r = snPeek()) {
  const days = snNum(r.days, 0, 1e7), stars = snStarsAll(r), coins = snNum(r.coins, 0, 1e7);
  const kn = SN_KINDS.find(k => days < k.days);
  if (kn && kn.days - days <= 2) return `Play ${kn.days - days} more day${kn.days - days > 1 ? 's' : ''} to open ${kn.id == 'place' ? 'each place\'s own day' : kn.name + ' days'}.`;
  const pn = SN_PLACES.find(p => !snPlaceOpen(p, r));
  if (pn && pn.need - stars <= 3) return `Win ${pn.need - stars} more star${pn.need - stars > 1 ? 's' : ''} to open ${pn.name}.`;
  const own = snObj(r.own), cafe = snObj(r.cafe);
  if (snCafeOpen(r)) {
    const st = SN_CAFE.find(x => x[1] == 'stage' && !cafe[x[0]]);
    if (st && snCafeReady(st[0], { cafe, own, days })) return coins >= st[3] ? `You can build the ${st[2]} in the shop!` : `Save ${st[3] - coins} more coins for the ${st[2]}.`;
  } else {
    const n = Object.keys(own).filter(k => SN_SHOP.some(x => x[0] === k)).length;
    if (kn) return `Play ${kn.days - days} more days to open ${kn.id == 'place' ? 'each place\'s own day' : kn.name + ' days'}.`;
    return `Buy ${SN_CAFE_OPEN - n} more things in the Stand shop to start the café journey.`;
  }
  if (kn) return `Play ${kn.days - days} more days to open ${kn.id == 'place' ? 'each place\'s own day' : kn.name + ' days'}.`;
  if (pn) return `Win ${pn.need - stars} more stars to open ${pn.name}.`;
  const up = SN_CAFE.find(x => !cafe[x[0]] && snCafeReady(x[0], { cafe, own, days }));
  if (up) return coins >= up[3] ? `You can buy the ${up[2]} for your ${SN_STAGES[snStage(r)]}!` : `Save ${up[3] - coins} more coins for the ${up[2]}.`;
  const book = snObj(r.book), miss = SN_DISHES.filter(d => !book[d.id]);
  if (miss.length) return `Fill your recipe book: ${SN_DISHES.length - miss.length} of ${SN_DISHES.length}. Next: ${miss[0].name}.`;
  const pl = SN_PLACES.find(p => snNum((r.stars || {})[p.id], 0, 3) < 3);
  if (pl) return `Win 3 stars at ${pl.name}.`;
  return 'Everything is done! Visit today\'s guest and keep your diner busy.';
}

/* ---- seeded randomness ---- */
function snRng(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const snPick = (rnd, a) => a[Math.floor(rnd() * a.length)];

/* ---- orders: only food on today's menu; Calm 1-3 things, Busy 2-6 with a side ---- */
function snOrder(rnd, avail, mode, place) {
  const has = id => avail.includes(id);
  const L = SN_FILL.filter(has), SC = avail.filter(i => SN_ING[i][1] == 'ice'), J = avail.filter(i => SN_ING[i][1] == 'juice');
  const T = avail.filter(i => SN_ING[i][1] == 'treat');
  const sp = (SN_PLACES.find(p => p.id === place) || {}).sp;
  const kinds = [];
  if (has('bread') && L.length) kinds.push('sand', 'sand');
  if (SC.length) kinds.push('ice', 'ice');
  if (J.length) kinds.push('juice');
  if (T.length) kinds.push('treat');
  if (mode == 'busy' && has('pancake')) kinds.push('pan', 'pan');
  const busy = mode == 'busy';
  const some = (list, lo, hi) => {
    const n = lo + Math.floor(rnd() * (hi - lo + 1)), out = [], one = snPick(rnd, list);
    for (let i = 0; i < n; i++) out.push(rnd() < .55 ? one : snPick(rnd, list)); // repeats are counting practice
    return out;
  };
  const main = k => {
    if (k == 'sand') return ['bread', ...some(L, 1, busy ? 3 : 1), 'bread'];
    if (k == 'ice') return some(SC, busy ? 2 : 1, 3);
    if (k == 'pan') return some(['pancake'], 1, 2);
    if (k == 'juice') return some(J, 1, busy ? 1 : 2);
    return some(T, 1, busy ? 2 : 3);
  };
  // the place's special turns up often (it is what the place is for)
  let o;
  const spK = sp && has(sp) ? SN_ING[sp][1] : '';
  const ks = kinds.filter(k => k != spK);
  if (spK && rnd() < .4) o = busy ? (ks.length ? main(snPick(rnd, ks)) : [sp]).concat([sp]) : [sp].concat(rnd() < .4 ? [sp] : []);
  else {
    const k = snPick(rnd, kinds);
    o = main(k);
    if (busy && o.length < 5 && rnd() < .65) {
      const side = [J.length ? 'juice' : '', T.length ? 'treat' : ''].filter(x => x && x != k);
      if (side.length) o = o.concat(snPick(rnd, side) == 'juice' ? [snPick(rnd, J)] : some(T, 1, 1));
    }
    if (busy && o.length < 2) o = o.concat(J.length ? [snPick(rnd, J)] : some(T, 1, 1));
  }
  return o.slice(0, busy ? 6 : 3);
}
const snPrice = order => order.reduce((a, id) => a + SN_ING[id][2], 0);
// what the customer pays with in Give change: the next of 5, 10, 20 above the price
const snPaid = price => [5, 10, 20, 50].find(v => v > price);
// G-04a2: a picky order from a named snack: "no tomato" (never the last filling, never the bread) or "extra cheese"; a drink with
// extra ice. base: the usual snack (the bubble shows it with the change); order: what goes on the plate.
function snPicky(rnd, dishes, avail, mode) {
  const J = avail.filter(i => SN_ING[i][1] == 'juice' && i != 'icecube'), max = mode == 'busy' ? 6 : 4;
  if (avail.includes('icecube') && J.length && rnd() < .35) {
    const d = snPick(rnd, J);
    return { order: [d, 'icecube'], base: [d], extra: 'icecube', what: SN_ING[d][0].toLowerCase() };
  }
  const cand = dishes.filter(d => d.items.some(i => i != 'bread'));
  if (!cand.length) return null;
  const d = snPick(rnd, cand), fill = d.items.filter(i => i != 'bread'), kinds = [...new Set(fill)];
  const canNo = kinds.filter(i => fill.some(x => x != i));
  if (canNo.length && (rnd() < .55 || d.items.length + 1 > max)) {
    const no = snPick(rnd, canNo);
    return { order: d.items.filter(i => i != no), base: d.items, no, what: d.name.toLowerCase() };
  }
  if (d.items.length + 1 > max) return null;
  const extra = snPick(rnd, kinds), order = d.items.slice();
  order.splice(order[order.length - 1] == 'bread' ? order.length - 1 : order.length, 0, extra);
  return { order, base: d.items, extra, what: d.name.toLowerCase() };
}
// a group order (party, parade, feast): one drink and one treat for every guest at the table (a band: three of the same),
// grouped on the bubble with a count
function snGroup(rnd, avail, size, how) {
  const J = avail.filter(i => SN_ING[i][1] == 'juice' && i != 'icecube'), T = avail.filter(i => SN_ING[i][1] == 'treat');
  const SC = avail.filter(i => SN_ING[i][1] == 'ice');
  const sp = avail.find(i => SN_PLACES.some(p => p.sp === i) && SN_ING[i][1] == 'treat');
  if (how == 'parade') {
    const all = T.concat(J, SC).filter(i => i != 'cake'), one = snPick(rnd, all.length ? all : avail), out = [one, one, one];
    if (size > 3) {
      const two = snPick(rnd, J.length ? J : all);
      out.push(two, two, two);
    }
    return out;
  }
  const drinks = J.length ? J : SC, treats = T.length ? T : SC, out = [];
  const d1 = snPick(rnd, drinks), d2 = rnd() < .5 ? snPick(rnd, drinks) : d1;
  const t1 = how == 'stars' && avail.includes('starc') ? 'starc' : sp && rnd() < .5 ? sp : snPick(rnd, treats), t2 = rnd() < .5 ? snPick(rnd, treats) : t1;
  for (let k = 0; k < size; k++) out.push(k < size - 1 ? d1 : d2);
  for (let k = 0; k < size; k++) out.push(k < size - 1 ? t1 : t2);
  if (avail.includes('cake') && size > 3) out[out.length - 1] = 'cake';
  return out;
}
// a day: 8-10 customers when Calm, 10-12 when Busy; the animals of the place, never the same one twice in a row.
// G-04a2: o.kind (an SN_KINDS id) shapes the orders; o.special picks the special of the day (else the seed does)
/* ---- G-MOVES (v188): a new move, Star serve, and a boss per place, the chef's taste test ----
   Star serve (opens after SN_STAR_DAYS days): every plate right the first time puts a star in the meter (up to SN_STAR_NEED; a
   wrong plate takes nothing away). With the meter full, the Star serve button lights; tap it and the next right plate pays its
   coins twice plus SN_STAR_PAY. The move card shows once on the menu (S.snack.mv = 1 once seen).
   Chef's taste test (opens with SN_CHEF_STARS stars at that place): a friendly chef in a hat visits five times in a row (Calm, one
   at a time, no clock) with orders of SN_CHEF_SIZE things. A wrong plate is only "try again", as always. Win: SN_CHEF_WIN of the
   five right the first time. Each test not won makes the orders shorter (one thing less for every two tries, at least 1 or 2):
   snChefSizes. The orders come from the place and the try (seeded), so a test is the same each time it is played the same way.
   A win pays coins (more the first time) and a crown on the place. S.snack.bs {placeId: {n: tests not won, w: wins}}. */
const SN_STAR_DAYS = 2, SN_STAR_NEED = 3, SN_STAR_PAY = 3;
const snStarOpen = (r = snPeek()) => snNum(r.days, 0, 1e7) >= SN_STAR_DAYS;
// the chef of each place: [who (a customer animal: its drawing and name), face (GH.face)]
const SN_CHEF = { park: ['fox', 'fox'], beach: ['frog', 'frog'], snow: ['owl', 'owl'], fair: ['rabbit', 'rabbit'], moon: ['cat', 'cat'],
  farm: ['bear', 'bear'], castle: ['owl', 'owl'], sea: ['frog', 'frog'] };
const SN_CHEF_STARS = 2, SN_CHEF_SIZE = [2, 3, 3, 4, 4], SN_CHEF_WIN = 3, SN_CHEF_PAY = [20, 5];
const snChefName = pid => 'Chef ' + SN_WHO[(SN_CHEF[pid] || SN_CHEF.park)[0]];
const snChefOpen = (pid, r = snPeek()) => snNum(snObj(r.stars)[pid], 0, 3) >= SN_CHEF_STARS;
const snChefRec = (pid, r = snPeek()) => snObj(snObj(r.bs)[pid]);
const snChefSizes = n => SN_CHEF_SIZE.map((k, i) => Math.max(i < 2 ? 1 : 2, k - Math.floor(Math.max(0, n | 0) / 2)));
const snChefSeed = (pid, n) => (snHash('chef/' + pid + '/' + (n | 0)) % 2147483646) + 1;
// k things for the chef from the ice cream, drinks and treats (no sandwich parts: a filling needs its bread), from as many of those
// stations as there are
function snChefOrder(rnd, plain, k) {
  const by = {};
  for (const id of plain) if (['ice', 'juice', 'treat'].includes(SN_ING[id][1])) (by[SN_ING[id][1]] = by[SN_ING[id][1]] || []).push(id);
  const st = Object.keys(by), o = [];
  for (let i = 0; i < k; i++) o.push(snPick(rnd, by[st[(i + Math.floor(rnd() * st.length)) % st.length]]));
  return o;
}
function snDayList(o) {
  const rnd = snRng(o.seed), pl = SN_PLACES.find(p => p.id === o.place) || SN_PLACES[0], kind = o.kind || 'plain', how = snHow(kind, pl.id);
  const busy = o.mode == 'busy', avail = snAvail(o.own, pl.id, o.mode, kind);
  let n = (busy ? 10 : 8) + Math.floor(rnd() * 3);
  if (how == 'taste') n = 6;
  if (how == 'rush') n = 14;
  if (how == 'party' || how == 'stars' || how == 'feast') n = busy ? 8 : 6;
  if (how == 'chef') {
    const ch = SN_CHEF[pl.id] || SN_CHEF.park, plain0 = avail.filter(x => x != 'icecube');
    return snChefSizes(o.tries).map((k, i) => {
      const order = snChefOrder(rnd, plain0, k), price = snPrice(order);
      return { i, who: ch[0], name: snChefName(pl.id), chef: 1, order, price, paid: snPaid(price), pat: 60 };
    });
  }
  const dishes = snDishesFor(avail, pl.id, o.mode, false), recipes = snDishesFor(avail, pl.id, o.mode, true);
  let special = null;
  if (how == 'special') {
    const big = dishes.filter(d => d.items.length >= 2);
    special = dishes.find(d => d.id === o.special) || (big.length ? snPick(rnd, big) : dishes.length ? snPick(rnd, dishes) : null);
  }
  const list = [], J = avail.filter(i => SN_ING[i][1] == 'juice' && i != 'icecube'), plain = avail.filter(x => x != 'icecube');
  let last = '';
  for (let i = 0; i < n; i++) {
    let who = snPick(rnd, pl.who);
    if (who == last) who = pl.who[(pl.who.indexOf(who) + 1) % pl.who.length];
    last = who;
    const c = { i, who, name: SN_WHO[who] };
    let order = null;
    if (how == 'taste') {
      // "Can I taste an ice cream? You choose!": any one food of that station
      const sts = ['ice', 'juice', 'treat'].filter(k => plain.some(x => SN_ING[x][1] == k));
      const k = sts[i % sts.length];
      c.any = plain.filter(x => SN_ING[x][1] == k);
      c.ast = k;
      order = [c.any[0]];
    } else if (how == 'special' && special && i % 2 == 0) {
      order = special.items.slice();
      c.special = 1;
      c.dish = special.id;
    } else if (how == 'picky' && i % 2 == 1) {
      const pk = snPicky(rnd, dishes, avail, o.mode);
      if (pk) {
        order = pk.order;
        c.req = { base: pk.base, no: pk.no || '', extra: pk.extra || '', what: pk.what };
      }
    } else if ((how == 'party' || how == 'stars') && (i == 2 || i == n - 1) || how == 'feast' && i == n - 1 || how == 'parade' && i % 3 == 1) {
      order = snGroup(rnd, avail, how == 'parade' ? (busy ? 6 : 3) : busy ? 4 : 3, how);
      c.group = how == 'parade' ? 'band' : how == 'feast' ? 'feast' : 'party';
      if (how == 'feast' && pl.who.includes('lion')) {
        c.who = 'lion';
        c.name = 'King Leo';
      }
      const others = pl.who.filter(x => x != c.who);
      c.friends = [others[i % others.length], others[(i + 2) % others.length]];
    } else if ((how == 'recipe' || how == 'cocoa') && recipes.length && (how == 'cocoa' ? i % 2 == 0 : i % 4 != 3)) {
      const d = snPick(rnd, recipes);
      order = d.items.slice();
      c.steps = 1;
      c.dish = d.id;
    } else if (how == 'picnic') {
      const L = SN_FILL.filter(x => avail.includes(x)), T = avail.filter(x => SN_ING[x][1] == 'treat');
      order = ['bread', snPick(rnd, L.length ? L : ['cheese']), 'bread', snPick(rnd, J.length ? J : ['apple'])];
      if (busy && T.length) order.push(snPick(rnd, T));
    } else if (how == 'cold') {
      if (rnd() < .4 && J.length) {
        const d = snPick(rnd, J);
        order = [d, 'icecube'];
        c.req = { base: [d], no: '', extra: 'icecube', what: SN_ING[d][0].toLowerCase() };
      }
    } else if (how == 'harvest' || how == 'jelly') {
      const sp = how == 'harvest' ? 'corn' : 'jelly';
      if (avail.includes(sp)) {
        const side = plain.filter(x => x != sp && SN_ING[x][1] != 'sand' && SN_ING[x][1] != 'grill');
        order = [sp].concat(rnd() < .6 && side.length ? [snPick(rnd, side)] : rnd() < .5 ? [sp] : []);
        if (busy) order = order.concat(snOrder(rnd, plain, 'calm', pl.id)).slice(0, 6);
      }
    }
    if (!order) order = snOrder(rnd, plain, o.mode, pl.id);
    const price = snPrice(order);
    list.push(Object.assign(c, { order, price, paid: snPaid(price), pat: 26 + 7 * Math.min(order.length, 6) }));
  }
  return list;
}
// a small goal for the day (a skill to try; worth 5 coins). G-04a2: a kind of day has its own goal.
const SN_KGOAL = {
  special: ['special', 'Serve the special of the day 3 times', 3], picky: ['picky', 'Get 3 special requests right the first time', 3],
  party: ['party', 'Get a party order right the first time', 1], stars: ['party', 'Get a party order right the first time', 1],
  feast: ['party', 'Get the royal feast right the first time', 1], parade: ['party', 'Get 2 band orders right the first time', 2],
  recipe: ['steps', 'Make 3 recipes, every step in order', 3], cocoa: ['steps', 'Make 3 cocoas with cream, step by step', 3],
  taste: ['taste', 'Let the customers taste 4 different things', 4], rush: ['hearts', 'Serve 8 customers while their heart is still full of love', 8],
  chef: ['first', 'Get 3 plates right the first time', SN_CHEF_WIN],
};
function snGoal(rnd, mode, till, own, how, list) {
  const k = SN_KGOAL[how];
  if (k && (how != 'rush' || mode == 'busy') && (how != 'special' || (list || []).some(c => c.special))) {
    if (how == 'taste') {
      const all = new Set();
      for (const c of list || []) for (const x of c.any || []) all.add(x);
      const n = Math.max(1, Math.min(4, all.size));
      return [k[0], n == 4 ? k[1] : `Let the customers taste ${n} different thing${n > 1 ? 's' : ''}`, n];
    }
    return k;
  }
  const g = [['first', 'Get 5 orders right the first time', 5], ['combo', 'Make 3 perfect orders in a row', 3]];
  if (mode == 'busy') g.push(['hearts', 'Serve 6 customers while their heart is still full of love', 6]);
  if (mode == 'busy' && snOwns({ own }, 'pancake')) g.push(['gold', 'Cook 2 golden pancakes', 2]);
  if (till) g.push(['change', 'Give the right change 3 times', 3]);
  return snPick(rnd, g);
}
// stars for a day: orders right the first time
const snStarsFor = (right, n) => (n && right / n >= .9 ? 3 : n && right / n >= .6 ? 2 : 1);

/* ---- the day simulation (no DOM). o: {seed, mode, place, own, grade, till, slots, kind, special, guest: {who, fav}} ---- */
const SN_COOK = [3, 7]; // a pancake is golden from 3 s to 7 s on the grill; later it is toasty (never burnt)
function snNew(o) {
  const mode = o.mode == 'busy' ? 'busy' : 'calm', seed = (o.seed >>> 0) || 1, place = o.place || 'park', kind = o.kind || 'plain';
  const how = snHow(kind, place), list = snDayList({ seed, mode, place, own: o.own || {}, kind, special: o.special, tries: o.tries });
  // today's guest takes the place of the third customer, with a plain order of the food they love
  if (o.guest && SN_WHO[o.guest.who] && list.length > 3) {
    const avail = snAvail(o.own || {}, place, mode, kind).filter(x => !SN_EXTRA.includes(x));
    const alt = SN_FAV_FREE[(SN_ING[o.guest.fav] || [])[1]];
    const f = avail.includes(o.guest.fav) ? o.guest.fav : avail.includes(alt) ? alt : SN_FAV.find(x => avail.includes(x));
    if (f) {
      const order = mode == 'busy' ? [f, f] : [f], price = snPrice(order);
      list[2] = { i: 2, who: o.guest.who, name: SN_WHO[o.guest.who], order, price, paid: snPaid(price), pat: 40, guest: 1 };
    }
  }
  const g = snGoal(snRng(seed * 7 + 3), mode, !!o.till, o.own || {}, how, list);
  const sp = list.find(c => c.special);
  return {
    seed, mode, place, kind, how, till: !!o.till, list, n: list.length, next: 0, at: [], sel: 0,
    slots: mode == 'busy' ? Math.max(2, Math.min(3, o.slots || 2)) : 1, clock: 0, nextAt: .6,
    plate: [], pq: [], pans: [null, null], served: 0, right: 0, combo: 0, best: 0, coins: 0, hearts: 0, golds: 0, changes: 0,
    goal: { id: g[0], text: g[1], need: g[2], got: 0, done: false }, pay: null, done: false, ev: [],
    special: sp ? sp.dish : '', made: {}, tasted: {}, guest: 0,
    star: o.star ? 0 : null, armed: false, starServes: 0, // G-MOVES: Star serve (null: not open yet)
  };
}
const snKey = a => a.slice().sort().join(',');
function snGoalAdd(st, id, n = 1) {
  const g = st.goal;
  if (g.id === id && !g.done) {
    g.got += n;
    if (g.got >= g.need) {
      g.done = true;
      st.ev.push(['goal']);
    }
  }
}
function snStep(st, dt) {
  if (st.done) return;
  st.clock += dt;
  // patience (Busy) drains only while nobody is paying at the till
  if (st.mode == 'busy' && !st.pay) for (const c of st.at) if (c.state == 'wait' && c.pat > 0) {
    c.pat = Math.max(0, c.pat - dt);
    if (!c.pat) st.ev.push(['tired', c]);
  }
  for (let k = 0; k < st.pans.length; k++) {
    const p = st.pans[k];
    if (!p) continue;
    const t0 = p.t;
    p.t += dt;
    if (t0 < SN_COOK[0] && p.t >= SN_COOK[0]) st.ev.push(['gold', k]);
  }
  // happy customers walk off
  for (const c of st.at.slice()) if (c.state == 'happy' && st.clock >= c.leave) {
    st.at.splice(st.at.indexOf(c), 1);
    st.ev.push(['leave', c]);
    if (st.sel >= st.at.length) st.sel = 0;
    if (st.mode == 'calm') st.nextAt = st.clock + .7;
    else st.nextAt = st.at.length ? Math.max(st.nextAt, st.clock + 1.2) : st.clock + 1;
  }
  // the next customer comes when there is room
  if (st.next < st.n && st.at.length < st.slots && st.clock >= st.nextAt) {
    const c = Object.assign({}, st.list[st.next++], { state: 'wait', tries: 0, patMax: 0, came: st.clock });
    c.patMax = c.pat;
    st.at.push(c);
    st.ev.push(['arrive', c]);
    st.nextAt = st.mode == 'calm' ? 1e9 : st.how == 'rush' ? st.clock + (st.at.length < 2 ? 1.5 : 3.5 + snRng(st.seed + st.next)() * 2) :
      st.clock + (st.at.length < 2 ? 2.5 : 7 + snRng(st.seed + st.next)() * 4);
  }
  if (st.next >= st.n && !st.at.length && !st.pay) {
    st.done = true;
    st.ev.push(['closed']);
  }
}
// put a food on the plate (pancakes go on the grill first); false when it cannot go anywhere
function snAdd(st, id) {
  if (!SN_ING[id] || st.pay) return false;
  if (id == 'pancake') {
    const k = st.pans.indexOf(null);
    if (k < 0) return false;
    st.pans[k] = { t: 0 };
    return 'grill';
  }
  if (st.plate.length >= 8) return false;
  // G-04a2: a recipe is made step by step: while the plate follows the chosen customer's steps, only the next step goes on
  if (snStepNext(st) && id !== snStepNext(st)) return 'step';
  st.plate.push(id);
  return true;
}
// the next step of the chosen customer's recipe while the plate follows it ('' when there is no recipe to follow)
function snStepNext(st) {
  const c = st.at[st.sel];
  if (!c || c.state != 'wait' || !c.steps || st.plate.length >= c.order.length) return '';
  return st.plate.every((x, j) => x === c.order[j]) ? c.order[st.plate.length] : '';
}
const snDone = t => (t < SN_COOK[0] ? 'pale' : t < SN_COOK[1] ? 'gold' : 'toast');
function snPan(st, k) {
  const p = st.pans[k];
  if (!p || st.plate.length >= 8) return false;
  st.pans[k] = null;
  st.plate.push('pancake');
  st.pq.push(snDone(p.t));
  return snDone(p.t);
}
function snUndo(st) {
  if (!st.plate.length || st.pay) return false;
  const id = st.plate.pop();
  if (id == 'pancake') st.pq.pop();
  return id;
}
// what is still missing for a customer and what is extra on the plate
function snDiff(order, plate) {
  const need = {}, missing = [], extra = [];
  for (const id of order) need[id] = (need[id] || 0) + 1;
  for (const id of plate) {
    if (need[id]) need[id]--;
    else extra.push(id);
  }
  for (const id in need) for (let i = 0; i < need[id]; i++) missing.push(id);
  return { missing, extra };
}
// does this plate fit this customer? A taste test takes any one food of its station; a recipe needs its steps in order
function snFits(c, plate) {
  if (c.any) return plate.length == 1 && c.any.includes(plate[0]);
  if (c.steps) return plate.join() === c.order.join();
  return snKey(c.order) === snKey(plate);
}
// the named snack a plate makes (the recipe book): a recipe by its customer, else a dish with exactly these things
const snDishOf = (c, plate) => (c.dish && !c.req ? c.dish : ((SN_DISHES.find(d => !d.steps && snKey(d.items) === snKey(plate)) || {}).id || ''));
// serve the plate: to the customer whose order it is (the chosen one first), else it is a try for the chosen one
function snServe(st) {
  if (!st.plate.length || st.pay) return { empty: true };
  const wait = st.at.filter(c => c.state == 'wait');
  if (!wait.length) return { empty: true };
  const chosen = st.at[st.sel] && st.at[st.sel].state == 'wait' ? st.at[st.sel] : null;
  const c = chosen && snFits(chosen, st.plate) ? chosen : wait.find(x => snFits(x, st.plate));
  if (!c) {
    const t = chosen || wait[0];
    t.tries++;
    st.combo = 0;
    return Object.assign({ ok: false, c: t }, t.any ? { missing: [], extra: st.plate.slice() } : snDiff(t.order, st.plate));
  }
  if (c.any) {
    c.order = st.plate.slice();
    c.price = snPrice(c.order);
    c.paid = snPaid(c.price);
  }
  const first = !c.tries, heart = st.mode == 'calm' || c.pat > 0;
  const gold = st.pq.every(q => q == 'gold');
  const perfect = first && heart && gold;
  const tip = !first ? 0 : st.mode == 'busy' ? (heart ? 2 : 0) + (st.pq.length && gold ? 1 : 0) : 1;
  if (first) st.right++;
  st.combo = perfect ? st.combo + 1 : 0;
  st.best = Math.max(st.best, st.combo);
  const bonus = perfect && st.combo % 3 == 0 ? 3 : 0;
  // G-04a2: the kinds of days pay a little extra for the harder orders, and today's guest +5 (the first time a day: snDay passes
  // the guest only then)
  const extra = (c.special ? 2 : 0) + (c.req && first ? 2 : 0) + (c.group && first ? 5 : 0) + (c.steps && first ? 2 : 0) + (c.guest ? 5 : 0);
  // G-MOVES: Star serve. Armed, a right plate pays its coins twice plus SN_STAR_PAY and empties the meter; otherwise a plate right the
  // first time adds a star to the meter. Nothing is taken away for a wrong plate.
  let star = 0;
  if (st.star != null) {
    if (st.armed) {
      star = c.price + SN_STAR_PAY;
      st.armed = false;
      st.star = 0;
      st.starServes++;
    } else if (first) st.star = Math.min(SN_STAR_NEED, st.star + 1);
  }
  const pay = c.price + tip + bonus + extra + star;
  st.coins += pay;
  st.golds += st.pq.filter(q => q == 'gold').length;
  if (first) snGoalAdd(st, 'first');
  if (st.combo >= 3) snGoalAdd(st, 'combo', 3);
  if (st.mode == 'busy' && c.pat > 0) {
    st.hearts++;
    snGoalAdd(st, 'hearts');
  }
  snGoalAdd(st, 'gold', st.pq.filter(q => q == 'gold').length);
  if (c.special) snGoalAdd(st, 'special');
  if (c.req && first) snGoalAdd(st, 'picky');
  if (c.group && first) snGoalAdd(st, 'party');
  if (c.steps) snGoalAdd(st, 'steps');
  if (c.any && !st.tasted[c.order[0]]) {
    st.tasted[c.order[0]] = 1;
    snGoalAdd(st, 'taste');
  }
  if (c.guest) st.guest = 1;
  const dish = snDishOf(c, st.plate);
  if (dish) st.made[dish] = (st.made[dish] || 0) + 1;
  const pq = st.pq.slice();
  st.plate = [];
  st.pq = [];
  st.served++;
  c.state = 'happy';
  c.leave = st.clock + (c.group ? 2 : 1.4);
  if (st.till) {
    c.state = 'pay';
    st.pay = { c, price: c.price, paid: c.paid, change: c.paid - c.price, tries: 0 };
  }
  return { ok: true, c, first, perfect, tip, bonus, extra, pay, pq, dish, star };
}
// G-MOVES: the Star serve button: arms the next right plate when the meter is full; true when it did
function snStarArm(st) {
  if (st.star == null || st.armed || st.star < SN_STAR_NEED) return false;
  st.armed = true;
  return true;
}
// give change: coins is the list of coins the child put in the tray
function snChange(st, coins) {
  const p = st.pay;
  if (!p) return null;
  const sum = coins.reduce((a, b) => a + b, 0), ok = sum === p.change;
  if (!ok) {
    p.tries++;
    return { ok: false, sum, tries: p.tries, change: p.change };
  }
  const bonus = p.tries ? 0 : 1;
  st.coins += bonus;
  st.changes++;
  if (!p.tries) snGoalAdd(st, 'change');
  p.c.state = 'happy';
  p.c.leave = st.clock + 1.2;
  st.pay = null;
  return { ok: true, bonus };
}

/* ---- drawings: food and stand pieces on a 64 x 64 grid (ART rules), the plate, the stand, the places, the hub card ---- */
// one drawing scaled into a box (a nested svg keeps the 64 grid; no transforms needed)
const snIn = (x, y, s, inner, vb = 64) => `<svg x="${gh1(x)}" y="${gh1(y)}" width="${gh1(s)}" height="${gh1(s)}" viewBox="0 0 ${vb} ${vb}">${inner}</svg>`;
// a wobbly closed shape (leaves, puffs) smoothed through the midpoints
function snBlob(cx, cy, rx, ry, k, amp, ph = 0) {
  const pts = [];
  for (let i = 0; i < 36; i++) {
    const a = i / 36 * Math.PI * 2, m = 1 + amp * Math.sin(a * k + ph);
    pts.push([cx + Math.cos(a) * rx * m, cy + Math.sin(a) * ry * m]);
  }
  let d = '';
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], q = pts[(i + 1) % pts.length], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
    d += (i ? 'Q' : `M${gh1((pts[35][0] + p[0]) / 2)} ${gh1((pts[35][1] + p[1]) / 2)}Q`) + `${gh1(p[0])} ${gh1(p[1])} ${gh1(mx)} ${gh1(my)}`;
  }
  return d + 'Z';
}
// a scoop of ice cream (h: flavour hue) centred at x, y, radius r
const snScoop = (x, y, r, h) => ghC(x + r * .08, y + r * .1, r, h + '2') + ghC(x - r * .06, y - r * .06, r * .9, h) +
  ghP(`M${gh1(x - r)} ${gh1(y + r * .25)}Q${gh1(x - r * .7)} ${gh1(y + r * .75)} ${gh1(x - r * .35)} ${gh1(y + r * .45)}Q${gh1(x - r * .1)} ${gh1(y + r * .95)} ` +
    `${gh1(x + r * .2)} ${gh1(y + r * .5)}Q${gh1(x + r * .55)} ${gh1(y + r * .85)} ${gh1(x + r * .75)} ${gh1(y + r * .45)}Q${gh1(x + r)} ${gh1(y + r * .55)} ` +
    `${gh1(x + r * 1.02)} ${gh1(y + r * .2)}Z`, h + '2') +
  ghE(x - r * .4, y - r * .42, r * .34, r * .22, h + '1', .9, -35) + ghC(x - r * .55, y - r * .55, r * .1, 'w', .8) +
  (h == 'g' ? ghC(x + r * .3, y - r * .1, r * .1, 'n2') + ghC(x - r * .1, y + r * .25, r * .09, 'n2') + ghC(x + r * .05, y - r * .5, r * .08, 'n2') : '');
// a waffle cone: tip at (x, y + h), top centre (x, y), top width w
const snCone = (x, y, w, h) => ghP(`M${gh1(x - w / 2)} ${gh1(y)}L${gh1(x + w / 2)} ${gh1(y)}L${gh1(x + 1)} ${gh1(y + h)}Q${gh1(x)} ${gh1(y + h + 2)} ${gh1(x - 1)} ${gh1(y + h)}Z`, 't2') +
  ghP(`M${gh1(x - w / 2 + .5)} ${gh1(y)}L${gh1(x + w / 2 - 3)} ${gh1(y)}L${gh1(x - .5)} ${gh1(y + h - 3)}Z`, 't') +
  ghL(`M${gh1(x - w * .3)} ${gh1(y + h * .12)}L${gh1(x + w * .2)} ${gh1(y + h * .6)}M${gh1(x - w * .02)} ${gh1(y + h * .05)}L${gh1(x + w * .32)} ${gh1(y + h * .3)}` +
    `M${gh1(x + w * .3)} ${gh1(y + h * .1)}L${gh1(x - w * .18)} ${gh1(y + h * .62)}M${gh1(x + w * .02)} ${gh1(y + h * .05)}L${gh1(x - w * .34)} ${gh1(y + h * .32)}`, 't3', gh1(w * .045), .55) +
  ghR(x - w / 2 - .5, y - 1.5, w + 1, 3.6, 1.8, 't2');
// a glass of juice (h: the juice colour) with a straw; x, y top left of a 64 box at scale s
function snGlass(h, x = 0, y = 0, s = 1) {
  const P = (a, b) => `${gh1(x + a * s)} ${gh1(y + b * s)}`;
  return ghE(x + 32 * s, y + 60 * s, 16 * s, 2.6 * s, 'k', .13) +
    ghP(`M${P(13, 14)}L${P(49, 14)}L${P(45, 57)}Q${P(44.6, 61)} ${P(41, 61)}L${P(22, 61)}Q${P(18.4, 61)} ${P(18, 57)}Z`, 'e1') +
    ghP(`M${P(15, 16)}L${P(47, 16)}L${P(43.4, 56)}Q${P(43, 59)} ${P(40, 59)}L${P(23, 59)}Q${P(20, 59)} ${P(19.6, 56)}Z`, 'w') +
    ghP(`M${P(16.4, 27)}L${P(45.6, 27)}L${P(43, 55.5)}Q${P(42.7, 58)} ${P(40, 58)}L${P(23, 58)}Q${P(20.3, 58)} ${P(20, 55.5)}Z`, h + '2') +
    ghP(`M${P(16.6, 27)}L${P(43, 27)}L${P(40.6, 54)}Q${P(40.3, 56)} ${P(38, 56)}L${P(23.4, 56)}Q${P(21.3, 56)} ${P(21, 54)}Z`, h) +
    ghE(x + 31 * s, y + 27 * s, 14.6 * s, 2.6 * s, h + '1') +
    ghL(`M${P(35, 27)}L${P(42, 5)}L${P(50, 5)}`, 'r', gh1(3.2 * s)) + ghL(`M${P(35, 27)}L${P(42, 5)}`, 'r1', gh1(1.1 * s), .8) +
    ghR(x + 21 * s, y + 20 * s, 3.2 * s, 32 * s, 1.6 * s, 'w', .75);
}
const snOrangeArt = () => ghShad(32, 58, 19, 3) + ghC(33, 35, 22, 'o2') + ghC(31, 33, 20, 'o') + ghE(24, 25, 7, 4.5, 'o1', .9, -35) +
  ghC(22, 23, 2, 'w', .7) + ghC(31, 14, 2.4, 'n3') + ghP('M32 14C35 6 43 5 49 8C45 15 38 16 32 14Z', 'g') + ghP('M32 14C38 12 44 10 49 8C45 15 38 16 32 14Z', 'g2') +
  ghC(38, 40, 1, 'o2', .8) + ghC(28, 44, 1, 'o2', .8) + ghC(41, 30, .9, 'o2', .8);
const snBerryArt = () => ghShad(32, 59, 15, 3) +
  ghP('M32 58C20 52 11 40 12 28C13 19 22 15 32 18C42 15 51 19 52 28C53 40 44 52 32 58Z', 'r2') +
  ghP('M31 55C20 49 12.5 39 13.5 28C14.5 20 22 17 31 19.5C40 17 48 20 49 28C50 38 42 49 31 55Z', 'r') +
  ghE(21, 27, 4, 6, 'r1', .8, 20) +
  [[22, 34], [30, 30], [38, 32], [26, 42], [35, 41], [31, 49], [43, 38], [18, 40]].map(([x, y]) => ghE(x, y, 1.2, 1.7, 'y1')).join('') +
  ghP('M32 19L22 13L28 13L26 6L32 12L38 6L36 13L42 13Z', 'g2') + ghP('M31.5 18L23 13.6L28 13L26.6 7.4L31.6 12L36.8 7L35 13L40 13.4Z', 'g');
// the food buttons' and order bubbles' pictures (64 grid); ART drawings where the app has them
const SN_ART = {
  bread: () => ART.bread, cheese: () => ART.cheese, egg: () => ART.egg, cookie: () => ART.cookie, cake: () => ART.cake, milk: () => ART.milk,
  pizza: () => ART.pizza,
  tomato: () => ghShad(32, 58, 20, 3.4) + ghC(33, 36, 21.5, 'r2') + ghC(31, 34, 19.4, 'r') + ghE(22.5, 26, 6, 4, 'r1', .9, -35) + ghC(20, 23, 2.2, 'w', .8) +
    ghP('M32 17L27 9L33.5 13L38 8L36.6 15L44 15L37 19L39 25L32 20.5L25.4 24.6L27 18.6L20 17L27.6 15Z', 'g2') +
    ghP('M31.4 16.4L27 9.4L33 13L37.4 8.6L36 15L42.6 15.2L36.4 18.6L38 24L31.6 20L26 23.6L27.4 18L21.4 16.8L28 15Z', 'g') + ghR(30.6, 6, 3, 8, 1.5, 'g3'),
  lettuce: () => ghShad(32, 59, 22, 3) + ghP(snBlob(33, 34, 25, 22, 9, .08, .4), 'g2') + ghP(snBlob(31, 32, 23, 20, 9, .08, .4), 'g') +
    ghP(snBlob(27, 27, 13, 10, 7, .1, 1), 'g1', .75) + ghL('M33 54Q31 38 22 22M32 42L44 30M31 47L20 38M33 35L40 24', 'g3', 2, .55) +
    ghL('M32 52Q30 38 22 23', 'g1', 1.2, .8),
  van: () => ghShad(32, 61, 10, 2) + snCone(32, 33, 24, 27) + snScoop(32, 23, 15, 'm'),
  straw: () => ghShad(32, 61, 10, 2) + snCone(32, 33, 24, 27) + snScoop(32, 23, 15, 'p'),
  choc: () => ghShad(32, 61, 10, 2) + snCone(32, 33, 24, 27) + snScoop(32, 23, 15, 'n'),
  mint: () => ghShad(32, 61, 10, 2) + snCone(32, 33, 24, 27) + snScoop(32, 23, 15, 'g'),
  apple: () => snGlass('y') + snIn(32, 30, 32, ART.apple),
  grape: () => snGlass('v') + snIn(32, 30, 32, ART.grapes),
  berry: () => snGlass('p') + snIn(33, 31, 31, snBerryArt()),
  orange: () => snGlass('o') + snIn(33, 31, 31, snOrangeArt()),
  cocoa: () => ghShad(30, 59, 20, 3) + ghL('M46 28Q58 27 56 40Q54 50 44 49', 'r2', 6) + ghL('M45.5 28.5Q55 28 53.5 39.5Q52 47.6 44 47', 'r', 3) +
    ghR(10, 20, 38, 39, 9, 'r2') + ghR(10, 19, 35.4, 37, 8.6, 'r') + ghR(14, 24, 4.6, 26, 2.3, 'r1', .7) +
    ghE(28.5, 21, 17.6, 5, 'r3') + ghE(28.5, 21.8, 15.4, 3.8, 'n2') + ghE(27.6, 21.2, 13, 2.8, 'n') +
    ghR(18, 14, 9, 7, 2.4, 'w3') + ghR(17.4, 13.4, 8, 6, 2.4, 'w') + ghR(29, 13, 9, 7, 2.4, 'w3') + ghR(28.4, 12.4, 8, 6, 2.4, 'w') +
    ghL('M22 9Q19 5 22 1.6M34 8Q31 4.4 34 1', 'e1', 2, .9),
  starc: () => ghShad(32, 58, 20, 3) + `<path ${ghF('t2')} d="${rwStarD(33.4, 35, 26, 13)}"/>` + `<path ${ghF('t')} d="${rwStarD(31.6, 33.2, 23.4, 11.8)}"/>` +
    `<path ${ghF('y1')} opacity=".85" d="${rwStarD(31.6, 33.2, 15, 7.6)}"/>` + ghC(31.6, 33, 2.4, 'p') + ghC(24, 29.6, 1.6, 'b') + ghC(38.6, 29.4, 1.6, 'g') +
    ghC(27, 40, 1.6, 'r') + ghC(36.6, 40, 1.6, 'v') + ghC(26, 22, 1.7, 'w', .7),
  pancake: () => ghShad(32, 58, 26, 3.4) + ghE(32, 54, 27, 6.4, 'w3') + ghE(32, 52.8, 25.6, 5.6, 'w') +
    [0, 1, 2].map(i => {
      const y = 46 - i * 8;
      return ghE(32, y + 1.4, 21.4, 6.2, 't3') + ghE(32, y, 21.4, 5.8, 'y2') + ghE(31, y - 1.4, 19.6, 4.4, 'y') + ghE(26, y - 2.4, 7, 1.4, 'y1', .8);
    }).join('') + ghR(27, 22.4, 11, 6.4, 2, 'y2') + ghR(26.4, 21.8, 10, 5.4, 2, 'y1') +
    ghP('M42 28Q45 32 44 38Q44 41 42.4 41Q41 41 41.2 38Q41 33 38 30Z', 'n2', .85),
  // G-04a2 foods
  icecube: () => ghShad(32, 58, 22, 3) + snCube(10, 34, 20) + snCube(34, 36, 18) + snCube(21, 14, 19),
  toast: () => ghShad(32, 59, 22, 3) + ghP(SN_SLICE, 'n2') + ghP('M17 52V31Q11.6 27 13 20Q16 11 32 11Q48 11 51 20Q52.4 27 47 31V52Q47 55 44 55H20Q17 55 17 52Z', 't') +
    ghP('M20 50V32Q15.6 28.4 16.6 22Q19 14 32 14Q45 14 47.4 22', 't1', .7) + ghL('M22 26L40 44M22 36L32 46M30 20L44 34', 'n', 2.4, .55) + ghE(24, 20, 5, 2, 'w', .45, -20),
  jam: () => ghShad(32, 60, 17, 3) + ghR(15, 22, 34, 37, 9, 'r3') + ghR(16, 22, 31, 35, 8, 'r') + ghR(19, 25, 4, 26, 2, 'r1', .7) +
    ghR(21, 34, 22, 14, 4, 'w') + ghC(32, 41, 3.6, 'r2') + ghC(31, 40, 2.6, 'r') + ghR(13, 12, 38, 11, 4, 'w3') + ghR(13, 11, 36, 9, 4, 'w') +
    [17, 25, 33, 41].map(x => ghR(x, 12, 4, 7, 1, 'r', .8)).join(''),
  honey: () => ghShad(32, 60, 19, 3) + ghE(32, 41, 19, 18, 'o2') + ghE(31, 40, 17.6, 16.6, 'y2') + ghE(25, 33, 6, 4, 'y1', .8, -30) +
    ghR(18, 19, 28, 7, 3, 'o2') + ghR(18, 18, 26, 6, 3, 'y') + ghP('M22 26Q22 36 25 36Q28 36 27 26Z', 'y2') + ghL('M40 22L54 6', 'n2', 3.4) + ghE(53, 7, 4, 3, 'n', 1, -40),
  cream: () => ghShad(32, 60, 20, 3) + ghP('M10 40H54Q52 58 32 58Q12 58 10 40Z', 'b2') + ghP('M12 40H52Q50 55 32 55Q14 55 12 40Z', 'b') +
    ghE(32, 40, 22, 4, 'b1') + ghP('M14 40Q12 30 22 28Q20 18 32 16Q42 14 42 26Q52 26 50 40Z', 'w3') + ghP('M16 39Q14 31 23 29.4Q21.6 20 32 18Q40 17 40.4 27.4Q48.6 28 47.6 39Z', 'w') +
    ghP('M24 30Q30 24 36 28', 'w2', .9) + ghE(26, 24, 4, 2.4, 'w', .9, -20) + ghL('M30 15Q33 9 36 12', 'w3', 3),
  mallow: () => ghShad(32, 59, 22, 3) + ghR(9, 26, 24, 30, 9, 'p2') + ghR(10, 26, 21, 28, 8, 'p') + ghE(20.5, 28, 10.5, 5, 'p1') +
    ghR(31, 30, 24, 26, 9, 'w3') + ghR(32, 30, 21, 24, 8, 'w') + ghE(42.5, 32, 10.5, 5, 'w2') + ghE(40, 31.4, 6, 2.4, 'w', .9),
  banana: () => ART.banana,
  berries: () => ghShad(32, 58, 22, 3) + [[22, 40, 11], [40, 42, 10], [31, 27, 10], [30, 48, 9]].map(([x, y, r]) =>
    ghC(x + 1, y + 1, r, 'b3') + ghC(x, y, r * .92, 'b2') + ghC(x - r * .1, y - r * .1, r * .75, 'b') + ghC(x - r * .35, y - r * .4, r * .2, 'b1') +
    ghP(`M${x - 2.4} ${y - r * .1}l2.4 -2.4l2.4 2.4l-2.4 1.6Z`, 'v3', .8)).join('') + ghP('M30 18Q32 8 40 8Q38 16 31 18Z', 'g'),
  yogurt: () => ghShad(32, 60, 17, 3) + ghP('M14 20H50L45 58Q44.6 60 42 60H22Q19.4 60 19 58Z', 'w3') + ghP('M15 20H48L43.6 56Q43.2 58 41 58H23Q20.8 58 20.4 56Z', 'w') +
    ghP('M17 32H46.6L45.4 44H18.6Z', 'p') + ghC(32, 38, 4, 'p2') + ghC(31, 37, 3, 'r') + ghR(12, 15, 40, 7, 3, 'e2') + ghR(12, 14, 38, 6, 3, 'e1') +
    ghR(18, 24, 3, 28, 1.5, 'w2', .8),
  blend: () => ghShad(32, 60, 19, 3) + ghR(16, 46, 32, 14, 4, 'e3') + ghR(16, 45, 30, 13, 4, 'e2') + ghC(31, 52, 3, 'r') + ghC(30.4, 51.4, 1.4, 'r1') +
    ghP('M18 10H46L42 45H22Z', 'e1', .9) + ghP('M19 12H44L40.6 44H23.4Z', 'w') + ghP('M20.6 26H42.8L40.6 44H23.4Z', 'p2') + ghP('M20.6 26H40L38.6 42H23.6Z', 'p') +
    ghE(31, 26, 11, 2.4, 'p1') + ghR(16, 6, 32, 6, 3, 'e3') + ghR(16, 5, 30, 5, 2.5, 'e2') + ghR(22, 14, 3, 26, 1.5, 'w2', .8) +
    ghL('M44 18Q52 18 52 28Q52 36 44 38', 'e2', 3),
  corn: () => ghShad(32, 59, 22, 3) + ghP('M18 52Q8 40 14 20Q22 34 30 50Z', 'g2') + ghP('M46 52Q56 40 50 20Q42 34 34 50Z', 'g2') +
    ghE(32, 33, 11, 24, 'y3') + ghE(31, 32, 10, 23, 'y2') + ghE(30, 30, 8.6, 20.6, 'y') +
    [-5, 0, 5].map(dx => [14, 20, 26, 32, 38, 44].map(y => ghE(30 + dx * (1 - Math.abs(y - 30) / 40), y, 2.1, 2.5, 'y1', .85)).join('')).join('') +
    ghP('M20 56Q14 46 18 28Q24 42 32 56Z', 'g') + ghP('M44 56Q50 46 46 28Q40 42 32 56Z', 'g') + ghL('M22 50Q20 40 21 34', 'g1', 1.4, .8),
  pie: () => ghShad(32, 58, 24, 3) + ghP('M8 46L32 14L56 46Z', 'r3') + ghP('M8 46L56 46L56 54Q32 60 8 54Z', 't2') + ghP('M8 46L56 46L55 51Q32 56 9 51Z', 't') +
    ghP('M10 45L32 16L54 45Z', 'r') + ghP('M14 42L32 18L36 22L20 42Z', 'r1', .5) +
    ghL('M18 34L44 40M24 26L48 34M22 42L36 22M34 44L44 30', 't1', 3.2) + ghL('M8 46Q32 40 56 46', 't3', 1.4, .6),
  jelly: () => ghShad(32, 59, 24, 3) + ghE(32, 54, 26, 6, 'w3') + ghE(32, 52.6, 24.6, 5, 'w') +
    ghP('M12 52Q10 30 20 22Q32 14 44 22Q54 30 52 52Z', 'p3') + ghP('M13 51Q12 31 21 24Q32 17 43 24Q51 31 50 51Z', 'p') +
    ghL('M20 50V30M32 51V22M44 50V30', 'p2', 3, .7) + ghP('M18 30Q20 24 27 22Q22 28 21 40Z', 'p1', .8) + ghC(32, 15, 5, 'r2') + ghC(31, 14, 4.2, 'r') +
    ghC(29.6, 12.6, 1.2, 'r1') + ghL('M32 10Q34 4 39 4', 'g2', 1.6),
};
// a bread slice outline (toast) and a little ice cube (G-04a2)
const SN_SLICE = 'M14 54V30Q8 26 10 18Q14 8 32 8Q50 8 54 18Q56 26 50 30V54Q50 58 46 58H18Q14 58 14 54Z';
const snCube = (x, y, s) => ghR(x + 1, y + 1, s, s, gh1(s * .25), 'c3') + ghR(x, y, s, s, gh1(s * .25), 'c1') + ghR(x + s * .1, y + s * .1, s * .8, s * .8, gh1(s * .2), 'w', .55) +
  ghR(x + s * .18, y + s * .16, s * .3, s * .16, gh1(s * .08), 'w', .9);
const snPic = (id, size = '100%', cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 64 64" width="${size}" height="${size}" ` +
  `aria-hidden="true" focusable="false">${SN_ART[id] ? SN_ART[id]() : ''}</svg>`;

/* the plate on the counter: the snack builds up as it is made (sandwich stack, pancakes, a cone, glasses, treats) */
function snLayer(id, gx, y, top) {
  if (id == 'bread' && top) return { h: 15, d: ghP(`M${gx - 34} ${y}Q${gx - 35} ${y - 16} ${gx} ${y - 17}Q${gx + 35} ${y - 16} ${gx + 34} ${y}Z`, 'n2') +
    ghP(`M${gx - 33} ${y - 1}Q${gx - 33} ${y - 15} ${gx - 1} ${y - 16}Q${gx + 31} ${y - 15} ${gx + 31} ${y - 1}Z`, 'n') +
    ghP(`M${gx - 28} ${y - 4}Q${gx - 27} ${y - 13} ${gx - 2} ${y - 13.6}Q${gx + 10} ${y - 13.4} ${gx + 18} ${y - 11}`, 'n1', .6) + ghE(gx - 14, y - 10, 6, 1.8, 'w', .5, -8) };
  if (id == 'bread') return { h: 10, d: ghR(gx - 34, y - 10, 68, 10, 4.5, 'n2') + ghR(gx - 34, y - 10.6, 66, 9, 4.2, 'n') + ghR(gx - 31, y - 9, 61, 5.4, 2.7, 't1') };
  if (id == 'cheese') return { h: 5, d: ghP(`M${gx - 35} ${y - 5}H${gx + 35}V${y}L${gx + 30} ${y + 5}L${gx + 27} ${y}H${gx - 8}L${gx - 11} ${y + 4}L${gx - 14} ${y}H${gx - 28}L${gx - 35} ${y + 6}Z`, 'y2') +
    ghR(gx - 35, y - 5.4, 69, 3.6, 1.6, 'y') + ghC(gx + 12, y - 3, 1.2, 'y3') + ghC(gx - 20, y - 2.6, 1, 'y3') };
  if (id == 'tomato') return { h: 6, d: [-21, 0, 21].map(k => ghE(gx + k, y - 3, 11, 4, 'r2') + ghE(gx + k - .6, y - 3.6, 9.8, 3, 'r') + ghE(gx + k - 4, y - 4.6, 3, .9, 'r1', .8)).join('') };
  if (id == 'lettuce') {
    let d = `M${gx - 37} ${y}`;
    for (let i = 0; i < 8; i++) d += `q4.6 -9 9.2 -1.2`;
    return { h: 6, d: ghP(d + `V${y + 1}H${gx - 37}Z`, 'g2') + ghP(d.replace(`M${gx - 37} ${y}`, `M${gx - 36} ${y - 1}`) + `V${y}H${gx - 36}Z`, 'g') + ghL(`M${gx - 30} ${y - 3}h24`, 'g1', 1.2, .7) };
  }
  if (id == 'egg') return { h: 6, d: ghR(gx - 30, y - 6, 60, 6.4, 3.2, 'w3') + ghR(gx - 30, y - 6.6, 58.6, 5.6, 2.8, 'w') + ghE(gx - 2, y - 4, 10, 3, 'y2') + ghE(gx - 3, y - 4.6, 8, 2, 'y') };
  return { h: 0, d: '' };
}
function snPlateArt(plate, pq) {
  const by = k => plate.filter(id => SN_ING[id][1] == k);
  const groups = [], gap = 10;
  const sand = by('sand'), ice = by('ice'), jui = by('juice').filter(i => i != 'icecube'), pan = plate.filter(id => id == 'pancake');
  const cubes = plate.filter(i => i == 'icecube');
  // G-04a2: toast with what is spread and put on it; a smoothie glass with its layers (stirred once blended); the rest as pictures
  const hasToast = plate.includes('toast'), glass = plate.includes('yogurt') || plate.includes('blend');
  const kit = plate.filter(i => SN_ING[i][1] == 'kit' || SN_ING[i][1] == 'mix');
  const onToast = hasToast ? kit.filter(i => i != 'toast' && i != 'yogurt' && i != 'blend' && !(glass && (i == 'banana' || i == 'berries'))) : [];
  const inGlass = glass ? kit.filter(i => i == 'banana' || i == 'berries' || i == 'yogurt') : [];
  const tr = by('treat').concat(kit.filter(i => i != 'toast' && i != 'blend' && !onToast.includes(i) && !inGlass.includes(i)));
  if (sand.length) groups.push(['sand', 74]);
  if (hasToast) groups.push(['toast', 70]);
  if (pan.length) groups.push(['pan', 62]);
  if (ice.length) groups.push(['ice', 40]);
  if (glass) groups.push(['glass', 44]);
  for (const id of jui) groups.push(['juice', 44, id]);
  if (cubes.length) groups.push(['cube', 30]);
  if (tr.length) groups.push(['treat', 22 + 22 * tr.length]);
  const W = Math.max(124, groups.reduce((a, g) => a + g[1], 0) + gap * (groups.length + 1)), Y = 92;
  let x = (W - (groups.reduce((a, g) => a + g[1], 0) + gap * (groups.length - 1))) / 2, d = '', top = 120;
  for (const [k, w, id] of groups) {
    const gx = x + w / 2;
    if (k == 'sand') {
      let y = Y - 2;
      sand.forEach((s, i) => {
        const L = snLayer(s, gx, y, s == 'bread' && i == sand.length - 1 && i > 0);
        d += L.d;
        y -= L.h;
      });
      top = Math.min(top, y - 4);
    }
    if (k == 'pan') {
      pan.forEach((p, i) => {
        const y = Y - 5 - i * 7, q = pq[i] || 'gold', hue = q == 'pale' ? 'm' : q == 'gold' ? 'y' : 'n';
        d += ghE(gx, y + 1.4, 29, 6, hue == 'm' ? 'm3' : hue + '3') + ghE(gx, y, 29, 5.6, hue + '2') + ghE(gx - 1, y - 1.2, 27, 4.2, hue) + ghE(gx - 7, y - 2.2, 9, 1.3, hue + '1', .8);
      });
      top = Math.min(top, Y - 12 - pan.length * 7);
    }
    if (k == 'ice') {
      d += snCone(gx, Y - 30, 26, 28);
      ice.forEach((s, i) => { d += snScoop(gx, Y - 37 - i * 16, 14, SN_ING[s] && { van: 'm', straw: 'p', choc: 'n', mint: 'g' }[s]); });
      top = Math.min(top, Y - 52 - (ice.length - 1) * 16);
    }
    if (k == 'juice') {
      d += snIn(x - 4, Y - 50, 52, SN_ART[id]());
      top = Math.min(top, Y - 50);
    }
    if (k == 'treat') {
      tr.forEach((s, i) => { d += snIn(x + i * 22, Y - 44, 42, SN_ART[s]()); });
      top = Math.min(top, Y - 44);
    }
    if (k == 'cube') {
      cubes.forEach((s, i) => { d += snCube(x + 4 + (i % 2) * 10, Y - 14 - i * 9, 13); });
      top = Math.min(top, Y - 18 - cubes.length * 9);
    }
    if (k == 'toast') {
      let y = Y - 2;
      d += ghR(gx - 32, y - 12, 64, 12, 5, 'n2') + ghR(gx - 32, y - 12.6, 62, 10.6, 5, 't') + ghR(gx - 28, y - 11, 52, 4, 2, 't1', .8) +
        ghL(`M${gx - 20} ${y - 4}l8 -5M${gx} ${y - 4}l8 -5M${gx + 16} ${y - 4}l6 -4`, 'n', 1.6, .5);
      y -= 12;
      for (const t of onToast) {
        if (t == 'jam') d += ghR(gx - 30, y - 4, 60, 4.6, 2.3, 'r2') + ghR(gx - 30, y - 4.4, 58, 3.4, 1.7, 'r') + ghE(gx - 14, y - 3.4, 6, 1, 'r1', .8);
        if (t == 'honey') d += ghP(`M${gx - 30} ${y}h60q-2 -4 -8 -4h-44q-6 0 -8 4Z`, 'y2') + ghP(`M${gx - 20} ${y}q2 6 4 0M${gx + 8} ${y}q2 8 4 0`, 'y2') + ghE(gx - 6, y - 2.4, 14, 1.2, 'y1', .9);
        if (t == 'cream') d += ghP(`M${gx - 26} ${y}Q${gx - 26} ${y - 8} ${gx - 12} ${y - 8}Q${gx - 4} ${y - 14} ${gx + 6} ${y - 9}Q${gx + 24} ${y - 9} ${gx + 26} ${y}Z`, 'w3') +
          ghP(`M${gx - 24} ${y - 1}Q${gx - 24} ${y - 7} ${gx - 11} ${y - 7}Q${gx - 4} ${y - 12.6} ${gx + 5} ${y - 8}Q${gx + 22} ${y - 8} ${gx + 23} ${y - 1}Z`, 'w');
        if (t == 'mallow') d += [-14, 0, 14].map(k2 => ghR(gx + k2 - 6, y - 10, 12, 10, 4, k2 ? 'w3' : 'p2') + ghR(gx + k2 - 5.4, y - 10, 10.6, 8.6, 3.6, k2 ? 'w' : 'p')).join('');
        if (t == 'banana') d += [-20, -6, 8, 22].map(k2 => ghE(gx + k2, y - 3, 6.4, 3.2, 'y2') + ghE(gx + k2 - .4, y - 3.6, 5.4, 2.4, 'm1') + ghC(gx + k2, y - 3.6, .9, 'n2', .6)).join('');
        if (t == 'berries') d += [-18, -8, 2, 12, 22].map((k2, j) => ghC(gx + k2, y - 3 - (j % 2) * 2, 4.2, 'b2') + ghC(gx + k2 - .6, y - 3.6 - (j % 2) * 2, 3.4, 'b') + ghC(gx + k2 - 1.6, y - 4.8 - (j % 2) * 2, .9, 'b1')).join('');
        y -= t == 'cream' ? 10 : t == 'mallow' ? 10 : 5;
      }
      top = Math.min(top, y - 4);
    }
    if (k == 'glass') {
      const P = (a, b) => `${gh1(x + a * .7 - 1)} ${gh1(Y - 62 + b * .9)}`;
      const mixed = plate.includes('blend'), hue = inGlass.includes('berries') ? 'p' : inGlass.includes('banana') ? 'y' : 'w';
      d += ghE(gx, Y - 4, 15, 2.4, 'k', .13) + ghP(`M${P(13, 14)}L${P(49, 14)}L${P(45, 66)}L${P(19, 66)}Z`, 'e1') + ghP(`M${P(15, 16)}L${P(47, 16)}L${P(43.4, 64)}L${P(20.6, 64)}Z`, 'w');
      if (mixed && inGlass.length) d += ghP(`M${P(16.4, 30)}L${P(45.6, 30)}L${P(43.2, 63)}L${P(20.8, 63)}Z`, hue == 'w' ? 'w3' : hue + '1') + ghE(gx, Y - 62 + 27, 10.4, 1.8, 'w', .8) +
        ghL(`M${P(36, 30)}L${P(42, 4)}L${P(50, 4)}`, 'r', 2.4);
      else inGlass.forEach((t, j) => {
        const b0 = 63 - j * 11, h2 = t == 'berries' ? 'v' : t == 'banana' ? 'y1' : 'w2';
        d += ghP(`M${P(20.8 - (j * .5), b0)}L${P(43.2 + j * .5, b0)}L${P(44 + j * .5, b0 - 11)}L${P(20 - j * .5, b0 - 11)}Z`, h2);
      });
      d += ghR(x + 9, Y - 50, 2.4, 40, 1.2, 'w', .7);
      top = Math.min(top, Y - 62);
    }
    x += w + gap;
  }
  const y0 = Math.min(44, Math.floor(top) - 4), H = 104 - y0;
  const plateW = plate.length ? Math.min(W - 10, Math.max(110, W - 30)) : 120;
  return `<svg class="art sn-plsvg" viewBox="0 ${y0} ${gh1(W)} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">` +
    ghShad(W / 2, 99, plateW / 2 + 4, 4, .12) + ghE(W / 2, 95, plateW / 2, 7.6, 'w3') + ghE(W / 2, 93.6, plateW / 2 - 1.5, 6.6, 'w') +
    ghE(W / 2, 93.2, plateW / 2 - 12, 3.6, 'w2', .8) + (d ? `<g class="sn-food">${d}</g>` : '') + '</svg>';
}

/* the stand's pieces in the play scene */
// the awning: n stripes of 48 units, scalloped edge, white and the awning colour, shade under it
function snAwning(n, h) {
  const W = n * 48;
  let stripes = '', scal = `M0 30`, scal2 = `M0 31`;
  for (let i = 0; i < n * 2; i++) {
    if (i % 2 == 0) stripes += `M${i * 24} 4h24v27h-24Z`;
    scal += `a12 9 0 0 0 24 0`;
    scal2 += `a12 10 0 0 0 24 0`;
  }
  let lobes = '';
  for (let i = 0; i < n * 2; i++) if (i % 2 == 0) lobes += `M${i * 24} 30a12 9 0 0 0 24 0Z`;
  return `<svg class="art sn-awn" viewBox="0 0 ${W} 46" preserveAspectRatio="none" aria-hidden="true" focusable="false">` +
    ghP(scal2 + `V${4}H0Z`, 'k', .14) + ghR(0, 0, W, 32, 0, 'w') + ghP(stripes, h) + ghP(scal + 'V30H0Z', 'w') + ghP(lobes, h) +
    ghR(0, 0, W, 6, 0, h + '2') + ghR(0, 27, W, 3.6, 0, 'k', .08) + ghL(`M0 8H${W}`, 'w', 1.6, .45) + '</svg>';
}
// the scene behind the stand, per place (400 x 200, sliced to fit; the sky is the CSS gradient)
// GFX-1 scenery pieces: a little striped stall far off (x, y: the middle of its foot), a white picket fence across the scene at y,
// and small flowers [[x, y, colour]]
const snStall = (x, y, c) => ghShad(x, y + 1, 15, 2) + ghR(x - 12, y - 12, 24, 12, 1, 'm2') + ghR(x - 12, y - 12, 22, 11, 1, 'm') +
  ghR(x - 8, y - 9, 16, 4, 1, 'n1', .8) + ghP(`M${x - 15} ${y - 12}L${x - 11} ${y - 20}H${x + 11}L${x + 15} ${y - 12}Z`, c + '2') +
  [0, 1, 2, 3, 4, 5].map(i => ghP(`M${x - 15 + i * 5} ${y - 12}L${x - 10.6 + i * 3.6} ${y - 20}H${x - 8.8 + i * 3.6}L${x - 12.5 + i * 5} ${y - 12}Z`, i % 2 ? 'w' : c)).join('') +
  ghR(x - 1, y - 25, 2, 6, 1, 'n2') + ghP(`M${x + 1} ${y - 25}l6 2l-6 2Z`, 'y');
const snFence = y => {
  let s = ghR(0, y - 9, 400, 2.6, 1, 'w2') + ghR(0, y - 3, 400, 2.6, 1, 'w2');
  for (let x = 4; x < 400; x += 11) s += ghP(`M${x} ${y + 4}V${y - 11}l2.5 -3l2.5 3V${y + 4}Z`, 'w2') + ghP(`M${x} ${y + 3}V${y - 11}l2 -2.6l2 2.6V${y + 3}Z`, 'w');
  return s;
};
const snFlowers = list => list.map(([x, y, c]) => ghL(`M${x} ${y + 5}V${y}`, 'g2', 1.4) + ghC(x, y, 2.6, c + '2') + ghC(x - .3, y - .3, 2, c) + ghC(x, y, .9, 'y1')).join('');
const SN_BACK = {
  // GFX-1: the park is a place, not a flat field: a hazy far hill, two little stalls across the green, a white fence, the path,
  // bushes and flowers (far things pale, near things stronger; all of it drawn once as one picture)
  park: () => ghSun(52, 40, 15) + ghCloud(170, 36, 1.2) + ghCloud(320, 50, .9) +
    ghP('M0 122Q90 92 170 108T330 98T400 104V200H0Z', 'c1', .55) +
    ghP('M0 132Q60 96 130 118T260 108T400 116V200H0Z', 'g1') + snStall(132, 126, 'r') + snStall(262, 122, 'b') +
    ghTree(40, 136, 1.3) + ghTree(352, 128, 1.5) + ghTree(300, 134, .9) + ghTree(96, 130, .7) +
    snFence(140) + ghP('M0 150Q100 132 200 146T400 140V200H0Z', 'g') + ghP('M180 200Q196 160 214 148L232 148Q226 166 240 200Z', 't1', .8) +
    ghE(110, 156, 14, 6, 'g2') + ghE(106, 153, 11, 5, 'g') + ghE(290, 160, 16, 6.4, 'g2') + ghE(286, 157, 12, 5, 'g') +
    snFlowers([[102, 151, 'p'], [116, 153, 'y'], [282, 155, 'v'], [296, 156, 'p'], [160, 176, 'y'], [262, 180, 'r'], [60, 172, 'v'], [342, 170, 'y']]),
  beach: () => ghSun(340, 38, 16) + ghCloud(110, 44, 1) + ghP('M0 112H400V160H0Z', 'b') + ghP('M0 112H400V118H0Z', 'b1') +
    ghL('M30 128q10 -5 20 0t20 0M220 136q10 -5 20 0t20 0M300 124q8 -4 16 0t16 0', 'w', 2, .7) +
    ghP('M0 150Q100 138 200 146T400 144V200H0Z', 't1') + ghP('M0 164Q120 154 240 162T400 160V200H0Z', 't') +
    ghL('M58 160Q54 120 66 92', 'n2', 7) + ghL('M57 158Q53 120 64.6 93', 'n', 4) +
    ghP('M66 92Q40 84 24 100Q44 92 66 96Z', 'g2') + ghP('M66 92Q92 80 108 96Q88 90 66 96Z', 'g2') + ghP('M66 92Q56 70 70 60Q66 76 68 92Z', 'g') +
    ghP('M66 92Q86 72 102 76Q84 80 68 94Z', 'g') + ghC(64, 96, 3.6, 'n2') + ghC(70, 97, 3.4, 'n2') +
    ghP('M330 170L340 120', 'k') + ghL('M340 168L344 124', 'e3', 2) + ghP('M314 128Q344 98 374 128Z', 'r') + ghP('M344 112Q360 116 374 128H344Z', 'w') +
    ghE(150, 172, 9, 4, 'p2') + ghE(148, 170, 7, 3, 'p'),
  snow: () => ghCloud(80, 40, 1.1) + ghCloud(300, 32, .9) + ghP('M0 120L70 64L140 112L210 52L300 118L360 80L400 104V200H0Z', 'w2') +
    ghP('M70 64L86 78L74 76L66 84L60 72Z', 'w') + ghP('M210 52L228 70L214 66L204 76L196 64Z', 'w') +
    ghP('M0 146Q100 124 200 140T400 134V200H0Z', 'w') + ghP('M0 160Q120 146 240 156T400 152V200H0Z', 'w3', .5) +
    [[40, 140, 1], [352, 132, 1.2], [300, 140, .8]].map(([x, y, s]) => ghShad(x, y, 12 * s, 2.4 * s) + ghP(`M${x} ${y - 42 * s}L${x + 16 * s} ${y - 8 * s}H${x - 16 * s}Z`, 'g2') +
      ghP(`M${x - 1} ${y - 40 * s}L${x + 12 * s} ${y - 12 * s}H${x - 14 * s}Z`, 'g') + ghP(`M${x} ${y - 42 * s}L${x + 7 * s} ${y - 27 * s}Q${x} ${y - 30 * s} ${x - 7 * s} ${y - 27 * s}Z`, 'w') +
      ghR(x - 2 * s, y - 8 * s, 4 * s, 8 * s, 1, 'n2')).join('') +
    [[24, 30], [130, 76], [180, 26], [250, 90], [380, 60], [330, 16], [96, 96]].map(([x, y]) => ghC(x, y, 2.4, 'w')).join(''),
  fair: () => [[30, 20], [120, 34], [240, 18], [360, 28], [300, 60], [70, 66]].map(([x, y]) => ghC(x, y, 1.6, 'y1', .8)).join('') +
    `<circle cx="300" cy="96" r="52" ${ghSt('v2', 4)}/>` + `<circle cx="300" cy="96" r="40" ${ghSt('v1', 1.6, .7)}/>` +
    ghL('M300 96L300 44M300 96L352 96M300 96L248 96M300 96L337 59M300 96L263 59M300 96L337 133M300 96L263 133', 'w2', 1.4, .7) +
    [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + .3; return ghR(300 + Math.cos(a) * 52 - 6, 96 + Math.sin(a) * 52, 12, 9, 3, ['r', 'y', 'b', 'g'][i % 4]); }).join('') +
    ghL('M280 160L300 96L320 160', 'e3', 5) +
    ghP('M60 160V110L100 74L140 110V160Z', 'r2') + ghP('M62 160V112L100 78L138 112V160Z', 'w') + ghP('M100 78L74 110H86ZM100 78L114 110H126Z', 'r') +
    ghP('M62 112H138V122H62Z', 'r') + ghL('M100 78V62', 'e3', 2) + ghP('M100 62L112 66L100 70Z', 'y') +
    ghP('M0 150Q100 140 200 148T400 146V200H0Z', 'g2') + ghP('M0 160Q120 152 240 158T400 156V200H0Z', 'g') +
    ghL('M0 14Q100 40 200 14T400 14', 'e3', 1.2, .8) + [20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x, i) => ghC(x, 14 + 14 * Math.sin((x / 200) * Math.PI) ** 2, 4, ['y', 'p', 'c', 'o'][i % 4])).join(''),
  moon: () => [[20, 20], [60, 70], [110, 30], [170, 60], [220, 20], [260, 74], [330, 40], [380, 80], [140, 96], [30, 110]].map(([x, y], i) =>
    ghC(x, y, i % 3 ? 1.6 : 2.6, 'y1', i % 2 ? .7 : 1)).join('') +
    ghBall(330, 64, 22, 'b') + ghP('M318 52Q326 46 334 54Q332 62 322 62Z', 'g') + ghP('M336 70Q344 66 348 72Q342 80 336 78Z', 'g') +
    ghP('M0 136Q80 118 170 132T400 124V200H0Z', 'e2') + ghP('M0 150Q100 138 220 148T400 142V200H0Z', 'e') +
    [[60, 160, 18], [200, 172, 12], [330, 162, 22], [140, 150, 8]].map(([x, y, r]) => ghE(x, y, r, r * .32, 'e2') + ghE(x + r * .1, y + r * .06, r * .8, r * .22, 'e3', .6)).join(''),
  // G-04a2: the farm (a red barn, a fence, a corn field), the castle (towers and flags on a hill), under the sea (sand, weed, coral, bubbles)
  farm: () => ghSun(350, 36, 15) + ghCloud(130, 40, 1) + ghP('M0 124Q90 100 190 118T400 110V200H0Z', 'g1') +
    ghShad(84, 136, 46, 4) + ghP('M42 136V96L84 70L126 96V136Z', 'r2') + ghP('M44 136V97L84 73L122 97V136Z', 'r') + ghP('M36 98L84 66L132 98L126 100L84 74L42 100Z', 'n2') +
    ghR(70, 106, 28, 30, 2, 'w3') + ghR(72, 108, 24, 28, 1, 'r2') + ghL('M72 108L96 136M96 108L72 136', 'w', 2.4) + ghR(78, 84, 12, 10, 2, 'w') + ghR(80, 86, 8, 6, 1, 'n2') +
    [230, 250, 270, 290, 310, 330].map((x, i) => ghL(`M${x} 140V${120 - (i % 2) * 4}`, 'g2', 3) + ghE(x + 3, 122 - (i % 2) * 4, 3, 6, 'y2') + ghE(x + 2.4, 121 - (i % 2) * 4, 2.2, 5, 'y') +
      ghP(`M${x} 128q-8 -2 -10 -10q6 2 10 8Z`, 'g')).join('') +
    ghP('M0 148Q100 136 200 146T400 142V200H0Z', 'g') + ghL('M150 150H220M150 140H220', 'n2', 2.4) + [154, 172, 190, 208].map(x => ghR(x, 132, 5, 22, 1.5, 'n1')).join('') +
    ghE(300, 162, 18, 5, 'g2') + ghE(296, 159, 14, 4, 'g'),
  castle: () => ghCloud(80, 40, 1) + ghCloud(320, 30, .8) + ghP('M0 136Q100 104 210 124T400 116V200H0Z', 'g1') +
    ghShad(260, 134, 80, 4) + ghR(196, 70, 128, 64, 0, 'e2') + ghR(198, 72, 122, 62, 0, 'e1') +
    [[188, 46, 26], [298, 46, 26], [244, 30, 32]].map(([x, y, w]) => ghR(x, y, w, 134 - y, 0, 'e2') + ghR(x + 2, y + 2, w - 5, 132 - y, 0, 'e1') +
      ghP(`M${x - 4} ${y}L${x + w / 2} ${y - 26}L${x + w + 4} ${y}Z`, 'v2') + ghP(`M${x - 2} ${y}L${x + w / 2} ${y - 24}L${x + w / 2} ${y}Z`, 'v1', .6) +
      ghL(`M${x + w / 2} ${y - 26}V${y - 40}`, 'e3', 1.6) + ghP(`M${x + w / 2} ${y - 40}l12 4l-12 4Z`, 'y') + ghR(x + w / 2 - 4, y + 14, 8, 12, 4, 'n2')).join('') +
    ghP('M246 134V112Q260 98 274 112V134Z', 'n2') + ghP('M248 134V113Q260 101 272 113V134Z', 'n') + [206, 222, 290, 306].map(x => ghR(x, 64, 8, 8, 0, 'e1')).join('') +
    ghP('M0 152Q100 142 200 150T400 148V200H0Z', 'g') + ghTree(60, 150, 1.3) + ghTree(372, 146, 1.1) + ghE(140, 164, 14, 5, 'g2') + ghE(136, 161, 10, 4, 'g'),
  sea: () => [[40, 30, 70], [150, 10, 60], [280, 20, 80]].map(([x, y, w]) => ghP(`M${x} 0H${x + w}L${x + w + 40} 140H${x + 20}Z`, 'w', .12)).join('') +
    ghP('M0 150Q100 132 200 146T400 138V200H0Z', 't1') + ghP('M0 164Q120 152 240 160T400 156V200H0Z', 't') +
    [[30, 150, 'g'], [60, 156, 'g2'], [330, 146, 'g'], [356, 150, 'g2']].map(([x, y, c]) => ghL(`M${x} ${y}Q${x - 10} ${y - 20} ${x} ${y - 40}T${x} ${y - 80}`, c, 6)).join('') +
    ghP('M250 152Q248 124 262 110Q266 126 272 116Q280 100 288 112Q284 132 292 152Z', 'p2') + ghP('M253 152Q251 126 263 114Q266 128 272 120Q279 106 285 115Q282 134 289 152Z', 'p') +
    ghP('M110 156Q104 136 116 128Q124 140 132 130Q140 142 136 156Z', 'o2') + ghP('M113 156Q108 138 117 132Q124 143 131 135Q137 145 133 156Z', 'o') +
    [[180, 100, 5], [190, 80, 3.6], [184, 64, 2.6], [300, 70, 4], [306, 52, 2.6], [70, 90, 3.4], [76, 72, 2.4]].map(([x, y, r]) => ghC(x, y, r, 'w', .5) + ghC(x - r * .3, y - r * .3, r * .3, 'w', .9)).join('') +
    ghE(200, 170, 12, 4, 't2') + ghE(198, 168, 9, 3, 't1') + ghP('M380 172l6 -10l6 10l10 2l-8 6l2 10l-10 -5l-10 5l2 -10l-8 -6Z', 'o', .9),
};
// decorations: small drawings on a 64 grid, placed around the stand
const SN_DECO = {
  flowers: () => ghShad(32, 62, 16, 2.4) + ghP('M18 40H46L42 61H22Z', 'o2') + ghP('M19 40H44L40.4 59H23Z', 'o') + ghR(16, 37, 32, 6, 2, 'o2') +
    ghR(16, 36, 30, 5, 2, 'o1') + ghL('M26 37Q24 26 20 20M32 37V16M38 37Q40 26 45 22', 'g2', 2.4) +
    [[20, 18, 'p'], [32, 13, 'y'], [45, 20, 'v']].map(([x, y, h]) => [0, 1, 2, 3, 4].map(i => ghC(x + 5 * Math.cos(i * 1.257), y + 5 * Math.sin(i * 1.257), 3.6, h)).join('') + ghC(x, y, 2.6, 'y2')).join(''),
  plant: () => ghShad(32, 62, 15, 2.4) + ghP('M20 46H44L41 62H23Z', 'n2') + ghP('M21 46H42L39.4 60.4H24Z', 'n') + ghR(18, 43, 28, 5, 2, 'n3') +
    ghR(30, 26, 4, 18, 1.5, 'n2') + ghC(33, 22, 16, 'g2') + ghC(31, 20, 14, 'g') + ghC(25, 14, 6, 'g1', .7) + ghC(38, 26, 2.4, 'r') + ghC(26, 26, 2.4, 'r'),
  balloons: () => ghL('M32 62Q30 50 20 30M32 62Q32 46 34 22M32 62Q36 50 46 34', 'e3', 1.2, .8) +
    [[20, 22, 'r'], [34, 14, 'y'], [47, 26, 'b']].map(([x, y, h]) => ghE(x + 1, y + 1, 9, 11, h + '2') + ghE(x - .4, y - .4, 8, 10, h) + ghE(x - 3, y - 4.6, 2.2, 3.6, 'w', .6, 25) +
      ghP(`M${x - 1.6} ${y + 10}h3.2l-1.6 3Z`, h + '2')).join(''),
  board: () => ghShad(32, 62, 18, 2.4) + ghL('M18 62L24 20M46 62L40 20', 'n2', 3.4) + ghR(14, 10, 36, 34, 3, 'n2') + ghR(14, 9, 35, 33, 3, 'n') +
    ghR(17, 12, 29, 27, 2, 'k2') + ghL('M21 19H40M21 25H36M21 31H42', 'w', 1.8, .75) + ghC(41, 34, 2, 'y', .9),
  lantern: () => ghL('M32 0V12', 'e3', 1.6) + ghR(25, 10, 14, 4, 1.5, 'k2') + ghE(32, 30, 15, 17, 'r2') + ghE(31, 29, 13.4, 15.6, 'r') +
    ghL('M24 18Q20 30 24 42M32 14V46M40 18Q44 30 40 42', 'r2', 1.2, .8) + ghE(26, 23, 3, 5, 'y1', .6) + ghR(25, 45, 14, 4, 1.5, 'k2') + ghL('M32 49V58', 'y2', 2),
  bell: () => ghShad(32, 58, 16, 2.4) + ghR(16, 52, 32, 6, 2, 'e2') + ghR(16, 51, 31, 5, 2, 'e1') +
    ghP('M18 52Q18 30 32 28Q46 30 46 52Z', 'y2') + ghP('M19 51Q19.6 31 31.4 29.4Q43 31 44 51Z', 'y') + ghE(25, 38, 2.6, 6, 'y1', .8, 15) + ghC(32, 26, 3, 'y2'),
  jar: () => ghShad(32, 62, 14, 2.4) + ghR(18, 22, 28, 39, 7, 'e1') + ghR(19, 23, 26, 37, 6.4, 'w') + ghR(18, 18, 28, 6, 2, 'n2') +
    [[26, 52], [36, 52], [31, 46], [24, 44], [38, 44]].map(([x, y]) => ghC(x + .5, y + .5, 4.6, 'y3') + ghC(x, y, 4.2, 'y') + ghC(x - 1.4, y - 1.4, 1.2, 'y1')).join('') +
    ghR(22, 26, 3, 28, 1.5, 'w2', .9),
  bunting: () => ghL('M2 14Q32 34 62 14', 'e3', 1.6) + [[8, 'y'], [20, 'b'], [32, 'g'], [44, 'p'], [56, 'o']].map(([x, h]) => {
    const y = 14 + 20 * (1 - ((x - 32) / 30) ** 2) * .5;
    return ghP(`M${x - 6} ${gh1(y)}h12l-6 16Z`, h + '2') + ghP(`M${x - 6} ${gh1(y)}h10l-6 13Z`, h) + ghC(x - 2, y + 4, 1.4, 'w', .6);
  }).join(''),
  bird: () => ghShad(32, 60, 12, 2) + ghE(33, 40, 16, 14, 'b2') + ghE(31, 38, 14.6, 12.6, 'b') + ghE(36, 44, 9, 6, 'b1', .8) +
    ghP('M18 38Q8 30 12 24Q20 30 22 36Z', 'b2') + ghC(22, 30, 10, 'b2') + ghC(21, 29, 9, 'b') + ghC(18, 27, 2.4, 'k') + ghC(17.4, 26.2, .8, 'w') +
    ghP('M12 30L5 32L12 33Z', 'o') + ghE(21, 33, 2.2, 1.3, 'p', .6) + ghL('M30 54V60M36 54V60', 'o2', 2),
};
const SN_DECO_SPOT = { flowers: 'l', board: 'l', balloons: 'l', plant: 'r', jar: 'r', bell: 'r', lantern: 'h' }; // left, right, hanging
// G-04a2: the café journey's upgrades (64 grid), shown on the stand picture; some also in the play scene (SN_CDECO_SCENE)
const SN_CDECO = {
  umbrella: () => ghShad(32, 62, 14, 2.4) + ghL('M32 20V62', 'e3', 2.6) + ghP('M4 26Q8 6 32 4Q56 6 60 26Z', 'r2') + ghP('M6 25Q10 8 32 6Q54 8 58 25Z', 'r') +
    ghP('M18 25Q20 10 32 6Q26 12 26 25Z', 'w') + ghP('M38 25Q38 12 32 6Q44 10 46 25Z', 'w') + ghE(20, 14, 5, 2, 'r1', .7, -25) + ghC(32, 4, 2.4, 'y2'),
  chalk: () => ghShad(32, 62, 17, 2.4) + ghL('M16 62L22 14M48 62L42 14', 'n2', 3) + ghR(10, 8, 44, 36, 3, 'n2') + ghR(10, 7, 43, 35, 3, 'n') + ghR(13, 10, 37, 29, 2, 'k2') +
    ghL('M18 18H30M18 25H40M18 32H34', 'w', 1.6, .8) + ghC(42, 18, 3, 'p', .9) + ghC(41, 30, 2.4, 'y', .9),
  cooler: () => ghShad(32, 62, 24, 2.6) + ghR(6, 24, 52, 36, 5, 'b2') + ghR(6, 24, 50, 34, 5, 'b') + ghR(9, 27, 6, 26, 3, 'b1', .7) +
    ghR(4, 16, 56, 12, 4, 'w3') + ghR(4, 15, 54, 10, 4, 'w') + ghR(24, 10, 16, 6, 3, 'e2') + ghR(26, 36, 12, 8, 2, 'w', .85),
  lights: () => ghL('M2 14Q32 34 62 14', 'e3', 1.4) + [[10, 'y'], [22, 'p'], [34, 'b'], [46, 'g'], [56, 'o']].map(([x, h]) => {
    const y = 14 + 20 * (1 - ((x - 32) / 30) ** 2) * .5;
    return ghR(x - 1.6, y - 1, 3.2, 3, 1, 'e3') + ghE(x, y + 6, 4, 5.6, h + '2') + ghE(x - .5, y + 5.4, 3.2, 4.6, h) + ghE(x - 1.4, y + 4, 1, 1.6, 'w', .8);
  }).join(''),
  clock: () => ghShad(32, 60, 14, 2) + ghC(33, 33, 24, 'n2') + ghC(32, 32, 23, 'n') + ghC(32, 32, 18, 'w3') + ghC(31.4, 31.4, 17, 'w') +
    [0, 1, 2, 3].map(i => ghC(32 + 13 * Math.cos(i * Math.PI / 2), 32 + 13 * Math.sin(i * Math.PI / 2), 1.6, 'n2')).join('') +
    ghL('M32 32V21M32 32L40 36', 'k', 2.4) + ghC(32, 32, 2, 'r') + ghE(24, 22, 5, 2.4, 'w', .8, -30),
  window: () => ghR(8, 4, 48, 40, 3, 'n2') + ghR(8, 3, 47, 39, 3, 'n') + ghR(12, 7, 40, 33, 2, 'b1') + ghP('M14 9L30 9L16 30Z', 'w', .5) + ghL('M32 7V40M12 23H52', 'n', 2.4) +
    ghR(6, 44, 52, 12, 3, 'n3') + ghR(6, 43, 51, 10, 3, 'n2') + [[14, 'p'], [24, 'y'], [34, 'r'], [44, 'v'], [52, 'p']].map(([x, h]) =>
      ghL(`M${x} 44V36`, 'g2', 1.6) + ghC(x, 35, 3.6, h) + ghC(x - 1, 34, 1.2, 'w', .7)).join(''),
  plants: () => ghShad(32, 62, 14, 2.4) + ghP('M20 48H44L41 62H23Z', 'o2') + ghP('M21 48H42L39.4 60.6H24Z', 'o') + ghR(18, 45, 28, 5, 2, 'o3') +
    ghP('M32 46Q22 30 8 26Q20 40 30 46Z', 'g2') + ghP('M32 46Q42 28 58 22Q46 38 34 46Z', 'g2') + ghP('M32 46Q26 20 32 2Q38 20 33 46Z', 'g') +
    ghP('M32 46Q16 36 14 14Q26 28 32 46Z', 'g') + ghP('M32 46Q48 36 50 12Q38 28 32 46Z', 'g1', .9),
  tables: () => ghShad(32, 62, 26, 2.6) + ghR(4, 36, 12, 24, 3, 'r2') + ghR(4, 46, 14, 5, 2, 'r') + ghR(48, 36, 12, 24, 3, 'r2') + ghR(46, 46, 14, 5, 2, 'r') +
    ghE(32, 34, 20, 5, 'w3') + ghE(32, 33, 19, 4.4, 'w') + ghR(30, 36, 4, 24, 1.5, 'e3') + ghE(32, 60, 9, 2, 'e3') + ghC(38, 30, 3, 'p') + ghL('M38 30V24', 'g2', 1.4),
  pies: () => ghShad(32, 62, 22, 2.4) + ghR(8, 52, 48, 8, 3, 'n2') + ghR(8, 51, 47, 7, 3, 'n') + ghP('M12 51Q12 16 32 14Q52 16 52 51Z', 'c1', .45) +
    ghP('M16 51Q16 22 30 18', 'w', .6) + snIn(14, 22, 34, SN_ART.pie()) + ghC(32, 13, 3, 'n2'),
  mixer: () => ghShad(32, 62, 16, 2.4) + ghR(16, 54, 32, 7, 3, 'e3') + ghR(16, 53, 31, 6, 3, 'e2') + ghR(40, 10, 10, 46, 4, 'e3') + ghR(40, 10, 8.6, 44, 4, 'e1') +
    ghR(14, 8, 36, 10, 4, 'e3') + ghR(14, 7, 34.6, 9, 4, 'e1') + ghL('M26 16V30', 'e3', 2) + ghP('M16 30H36L34 52H18Z', 'e1') + ghP('M17 34H35L33.4 51H18.6Z', 'p') +
    ghE(26, 34, 9, 2, 'p1') + ghR(19, 34, 2.4, 14, 1.2, 'w', .7),
  booth: () => ghShad(32, 62, 28, 2.6) + ghR(4, 8, 56, 32, 10, 'r3') + ghR(5, 8, 53, 30, 10, 'r') + ghL('M14 12V34M32 12V34M50 12V34', 'r2', 1.6, .8) +
    ghR(2, 36, 60, 14, 6, 'r2') + ghR(3, 35, 57, 12, 6, 'r1') + ghR(8, 50, 6, 12, 2, 'e3') + ghR(50, 50, 6, 12, 2, 'e3') + ghE(16, 14, 8, 2.6, 'w', .4, -10),
  neon: () => ghR(4, 14, 56, 36, 8, 'v3') + ghR(5, 14, 53, 34, 8, 'v2') + ghR(9, 18, 46, 26, 6, 'y1', .35) + `<rect x="10" y="19" width="44" height="24" rx="6" ${ghSt('y1', 2.6)}/>` +
    ghL('M18 36L24 26L30 36L36 26L42 36L48 26', 'p1', 2.4) + ghC(14, 14, 3, 'y1') + ghC(50, 14, 3, 'y1'),
  helper2: () => ART.chick || '',
};
const SN_CDECO_SCENE = { chalk: 1, cooler: 1, clock: 1, plants: 1 }; // the café upgrades placed in the play scene (CSS .sn-d-<id>)

/* the stand as one picture (240 x 100): the hub card, the menu hero and the end card. o: {r: the save (look), closed, deco, cust} */
function snStandArt(o = {}) {
  const r = o.r || {}, h = SN_AWN[r.awn] ? r.awn : 'r', own = snObj(r.own);
  let n = '', sc = 'M50 38', lob = '';
  for (let i = 0; i < 7; i++) {
    if (i % 2 == 0) n += `M${50 + i * 20} 20h20v18h-20Z`;
    sc += 'a10 7 0 0 0 20 0';
    if (i % 2 == 0) lob += `M${50 + i * 20} 38a10 7 0 0 0 20 0Z`;
  }
  const ctr = r.ctr == 'mint' ? ['c', 'c1', 'c2'] : r.ctr == 'candy' ? ['p', 'w', 'p2'] : ['n', 'n1', 'n2'];
  const sign = r.sign == 'star' ? 'y' : r.sign == 'heart' ? 'p' : r.sign == 'lights' ? 'v' : 'n';
  // G-04a2: the café journey. 2 the little café (a building with windows behind the stand), 3 the diner (a long building with a
  // round-topped sign band and a red stripe); 1 the food cart gets wheels and a handle (below, after the counter)
  const stg = o.stage != null ? o.stage : snStage(r), cafe = snObj(r.cafe), up = id => o.deco && cafe[id];
  let back = '';
  if (stg == 2) back = ghR(16, 8, 208, 90, 4, 't2') + ghR(18, 8, 202, 88, 4, 't1') + ghR(12, 2, 216, 10, 4, 'n2') + ghR(12, 1, 214, 8, 4, 'n1') +
    [22, 196].map(x => ghR(x, 22, 26, 30, 3, 'n2') + ghR(x + 2, 24, 22, 26, 2, 'b1') + ghP(`M${x + 4} 26h8l-6 12Z`, 'w', .5) + ghL(`M${x + 13} 24V50M${x + 2} 37H${x + 24}`, 'n', 1.6)).join('') +
    (up('window') ? [22, 196].map(x => ghR(x - 2, 52, 30, 6, 2, 'n2') + [4, 10, 16, 22].map((k, i) => ghC(x + k + 1, 51, 2.6, ['p', 'y', 'r', 'v'][i])).join('')).join('') : '') +
    (up('clock') ? snIn(28, 58, 14, SN_CDECO.clock()) : '');
  if (stg == 3) back = ghR(4, 10, 232, 88, 6, 'c2') + ghR(6, 10, 228, 86, 6, 'c1') + ghR(4, 58, 232, 8, 0, 'r') + ghR(4, 57, 232, 3, 0, 'r1', .7) +
    ghP('M60 12Q60 0 76 0H164Q180 0 180 12Z', 'r2') + ghP('M62 12Q62 2 76 2H164Q178 2 178 12Z', 'r') +
    [12, 204].map(x => ghR(x, 22, 26, 30, 4, 'e2') + ghR(x + 2, 24, 22, 26, 3, 'b1') + ghP(`M${x + 4} 26h8l-6 12Z`, 'w', .5)).join('') +
    (up('neon') ? `<rect x="60" y="1" width="120" height="12" rx="6" ${ghSt('y1', 1.6, .9)}/>` : '') +
    (up('booth') ? snIn(4, 60, 34, SN_CDECO.booth()) : '') + (up('clock') ? snIn(16, 6, 14, SN_CDECO.clock()) : '');
  let pic = back + ghShad(120, 97, 84, 3.4, .14) +
    // posts, the roof and the striped awning
    ghR(54, 38, 6, 58, 2, 'n2') + ghR(180, 38, 6, 58, 2, 'n2') + ghR(55, 38, 3, 58, 1.5, 'n1', .6) +
    ghP(sc.replace('M50 38', 'M50 40') + 'V22H50Z', 'k', .12) +
    ghR(48, 20, 144, 18, 0, 'w') + ghP(n, h) + ghP(sc + 'V38H50Z', 'w') + ghP(lob, h) + ghR(46, 14, 148, 8, 3, h + '2') + ghR(46, 13, 148, 5, 2.5, h + '1', .7) +
    // the sign on the roof (drawn snacks: no text in drawings)
    ghR(96, 1, 48, 15, 4, sign + '2') + ghR(96, .4, 47, 14, 4, sign) + ghR(98, 2, 43, 3, 1.5, sign + '1', .6) +
    (o.lite ? snIn(113, 0, 14, SN_ART.van()) : snIn(101, 0, 14, SN_ART.van()) + snIn(113.5, 1, 13, SN_ART.bread()) + snIn(126, 1, 13, SN_ART.apple()));
  if (r.sign == 'lights') pic += [100, 108, 116, 124, 132, 140].map(x => ghC(x, 15, 1.3, 'y1')).join('');
  if (o.deco && own.lantern) pic += snIn(158, 36, 22, SN_DECO.lantern());
  if (o.deco && own.bunting) pic += ghL('M48 40Q120 52 192 40', 'e3', .8) + [60, 80, 100, 120, 140, 160, 180].map((x, i) =>
    ghP(`M${x - 5} ${gh1(42 + 3 * Math.sin((x - 48) / 144 * Math.PI))}h10l-5 8Z`, ['y', 'b', 'g', 'p'][i % 4])).join('');
  // a customer behind the counter, with a bubble
  if (o.cust !== false && !o.closed) pic += snIn(68, 30, 44, ART.cat || '') + ghR(112, 34, 30, 22, 7, 'w3') + ghR(112, 33, 29, 21, 7, 'w') +
    ghP('M118 54L114 61L124 54Z', 'w') + snIn(117, 33, 20, SN_ART.van());
  if (o.closed) pic += ghL('M100 38L108 43M140 38L132 43', 'e3', 1.4) + ghR(88, 43, 64, 15, 4, 'n2') + ghR(88, 42, 63, 14, 4, 'n') +
    ghL('M99 49H141', 'w', 3.4, .85) + ghC(97, 49, 2.6, 'r');
  // the counter
  pic += ghR(46, 66, 148, 32, 3, ctr[2]) + ghR(46, 66, 147, 31, 3, ctr[0]) + ghR(42, 60, 156, 8, 3, 'n2') + ghR(42, 59, 155, 7, 3, 'n1') +
    (r.ctr == 'candy' ? ghP('M58 68h12l-10 29h-12ZM90 68h12l-10 29h-12ZM122 68h12l-10 29h-12ZM154 68h12l-10 29h-12Z', 'w', .8)
      : r.ctr == 'mint' ? ghL('M46 77H193M46 87H193M70 68V97M100 68V97M130 68V97M160 68V97', 'c2', 1.2, .7) : ghL('M46 77H193M46 87H193', 'n2', 1.2, .6)) +
    snIn(132, 38, 26, SN_ART.apple()) + (o.lite ? '' : snIn(152, 41, 22, SN_ART.cookie()));
  // what the child bought shows on the stand
  if (o.deco) {
    if (own.flowers) pic += snIn(22, 64, 32, SN_DECO.flowers());
    if (own.board) pic += snIn(2, 60, 34, SN_DECO.board());
    if (own.plant) pic += snIn(194, 56, 40, SN_DECO.plant());
    if (own.balloons) pic += snIn(14, 18, 40, SN_DECO.balloons());
    if (own.bird) pic += snIn(176, 0, 20, SN_DECO.bird());
    if (own.bell) pic += snIn(52, 48, 14, SN_DECO.bell());
    if (own.jar) pic += snIn(172, 44, 16, SN_DECO.jar());
    if (stg >= 1) {
      if (up('umbrella')) pic += snIn(196, 30, 40, SN_CDECO.umbrella());
      if (up('chalk')) pic += snIn(0, 54, 30, SN_CDECO.chalk());
      if (up('cooler')) pic += snIn(198, 72, 26, SN_CDECO.cooler());
      if (up('lights')) pic += snIn(46, 12, 74, SN_CDECO.lights()) + snIn(120, 12, 74, SN_CDECO.lights());
      if (up('plants')) pic += snIn(-6, 40, 40, SN_CDECO.plants()) + snIn(208, 40, 40, SN_CDECO.plants());
      if (up('tables')) pic += snIn(206, 66, 34, SN_CDECO.tables());
      if (up('pies')) pic += snIn(64, 40, 24, SN_CDECO.pies());
      if (up('mixer')) pic += snIn(88, 42, 22, SN_CDECO.mixer());
      if (up('helper2')) pic += snIn(156, 0, 20, SN_CDECO.helper2());
    }
  }
  if (stg == 1) pic += ghL('M194 70L214 58', 'e3', 3) + ghC(215, 57, 3, 'e3') +
    [76, 164].map(x => ghC(x, 92, 9, 'k2') + ghC(x, 92, 6.4, 'e1') + ghC(x, 92, 2.4, 'e3') + ghE(x - 3, 89, 2.4, 1.2, 'w', .7, -30)).join('');
  return pic;
}
// the hub card: the stand with a cat ordering an ice cream, in the park
const snHubArt = () => ghSun(24, 20, 10) + ghCloud(212, 18, .7) + ghP('M0 82Q60 70 120 78T240 74V100H0Z', 'g1') + ghTree(222, 84, .8) +
  `<g transform="translate(0 9)">${snStandArt({ r: { awn: 'r' }, lite: true })}</g>`;

/* ---- the screens ---- */
let SN = null; // the day on screen
const snCoinChip = (n, id = 'sncoin') => `<span class="stat sn-coins" id="${id}" aria-label="Coins">${ico('coin', 32, 'ic-coin')}<b>${n}</b></span>`;
const snPlacePic = id => `<svg class="art" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${SN_BACK[id]()}</svg>`;
const snStandSVG = (o, cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 240 100" aria-hidden="true" focusable="false">${snStandArt(o)}</svg>`;
const snTone = (...a) => tone(...a); // silent with Sound effects off (10-sfx.js)

// a small picture for a kind of day's card: an ART drawing or a food
const snKindPic = (k, place) => {
  const id = k.id == 'place' ? ((SN_PLACES.find(p => p.id === place) || SN_PLACES[0]).sp || 'bread') : k.pic;
  const inner = SN_ART[id] ? SN_ART[id]() : ART[id] || SN_ART.van();
  return `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${inner}</svg>`;
};
const snToday = () => today();
function snMenu(place) {
  const r = snS();
  if (place && SN_PLACES.some(p => p.id === place && snPlaceOpen(p, r))) r.place = place;
  const pl = SN_PLACES.find(p => p.id === r.place), stars = snStarsAll(r), owned = SN_SHOP.filter(x => r.own[x[0]]).length;
  const pcard = p => {
    const open = snPlaceOpen(p, r), got = r.stars[p.id] || 0;
    return `<button class="sn-place${p.id === pl.id ? ' on' : ''}${open ? '' : ' lock'}" data-pl="${p.id}" aria-pressed="${p.id === pl.id}">` +
      `<span class="sn-ppic" style="--gh-a:var(--sc-${p.sky[0]});--gh-b:var(--sc-${p.sky[1]})">${typeof SNART != 'undefined' ? `<canvas class="sn-cvp" data-snp="p:${p.id}" width="320" height="200" aria-hidden="true"></canvas>` : snPlacePic(p.id)}` +
      `${open ? '' : `<span class="sn-plock">${ico('lock', 22)}</span>`}</span><span class="sn-pname">${esc(p.name)}</span>` +
      `<span class="sn-psub">${open ? UI.stars(got, 3, 18) : ico('star', 18) + `<b>${p.need - stars}</b> more to open`}</span></button>`;
  };
  // G-04a2: the kinds of days (Mix plays the open ones in turn); a locked one says when it opens
  const next = snKindFor(Object.assign({}, r, { kind: 'mix' }));
  const kcard = k => {
    const open = snKindOpen(k.id, r), on = r.kind === k.id, left = k.days - r.days;
    const sub = open ? (r.kd[k.id] ? UI.stars(r.kd[k.id], 3, 16) : '<span>New!</span>') :
      ico('lock', 16) + (left > 0 ? `<span>After ${left} more day${left > 1 ? 's' : ''}</span>` : '<span>Busy only</span>');
    return `<button class="sn-kind${on ? ' on' : ''}${open ? '' : ' lock'}" data-k="${k.id}" aria-pressed="${on}" title="${esc(snKindLine(k.id, pl.id))}">` +
      `<span class="sn-kpic">${snKindPic(k, pl.id)}</span><span class="sn-ktxt"><span class="sn-kname">${esc(snKindName(k.id, pl.id))}</span>` +
      `<span class="sn-ksub">${sub}</span></span></button>`;
  };
  const mix = `<button class="sn-kind mix${r.kind === 'mix' ? ' on' : ''}" data-k="mix" aria-pressed="${r.kind === 'mix'}"><span class="sn-kpic">${ico('replay', 30)}</span>` +
    `<span class="sn-ktxt"><span class="sn-kname">Mix</span><span class="sn-ksub"><span>Next: ${esc(snKindName(next, pl.id))}</span></span></span></button>`;
  const kind = snKindFor(r), opened = SN_KINDS.filter(k => snKindOpen(k.id, r)).length;
  // today's guest (from the date). HERO-SNACK: a picture card (the guest, a heart, the food they love, the coins); its sentence is the card's label
  const art = typeof SNART != 'undefined', cv = (k, w, h, cls = '') => (art ? `<canvas class="sn-cvp${cls ? ' ' + cls : ''}" data-snp="${k}" width="${w}" height="${h}" aria-hidden="true"></canvas>` : '');
  const tw = snTwist(snToday()), gName = SN_WHO[tw.who], fav = SN_ING[tw.fav][0].toLowerCase(), gDone = r.tw === tw.key;
  const gText = gDone ? `${gName} had a lovely snack today. Thank you!` : `Today's guest: ${gName} the ${tw.who} loves ${fav}. Serve ${gName} for +5 coins!`;
  const guest = `<section class="sn-guest${gDone ? ' done' : ''}" role="img" aria-label="${esc(gText)}"><span class="sn-gpic">${art ? cv(`c:${tw.who}:3`, 144, 144) : picArt(tw.who, '100%')}<i>${ico('crown', 18)}</i></span>` +
    `<b>${esc(gName)}</b>${ico(gDone ? 'check' : 'heart', 22)}<span class="sn-gfood">${snPic(tw.fav)}</span>${gDone ? '' : `<span class="sn-gpay">${ico('coin', 22, 'ic-coin')}<b>+5</b></span>`}</section>`;
  const busy = r.mode == 'busy', stage = snStage(r), book = SN_DISHES.filter(d => r.book[d.id]).length;
  // HERO-SNACK: a picture-first menu. The place fills the hero with the child's own stand and a customer waving; one big button opens
  // the day; places, kinds of days and Calm / Busy are picture cards (their sentences are the cards' spoken labels, not text to read)
  const modePic = n => (art ? `<span class="sn-mpic${(n > 1) == busy ? ' on' : ''}" aria-hidden="true">${pl.who.slice(0, n).map((w, i) => cv(`c:${w}:${i + 2}`, 96, 96)).join('')}</span>` : '');
  view(`${GH.top('snack')}<div class="scroll sn-menu${art ? ' sn-m2' : ''}">
  <section class="sn-hero" style="--gh-a:var(--sc-${pl.sky[0]});--gh-b:var(--sc-${pl.sky[1]})">${cv('h:' + pl.id, 1400, 460, 'sn-hbg')}
   <div class="sn-hpic">${snStandSVG({ r, deco: true, cust: !art })}</div>${cv(`c:${pl.who[0]}:1:wave`, 260, 330, 'sn-hcu')}
   <div class="sn-hinfo"><div class="sn-hls"><p class="sn-hl">${ico('coin', 26, 'ic-coin')}<b>${r.coins}</b> coins</p><p class="sn-hl">${ico('star', 26)}<b>${stars}</b> of ${SN_MAXSTARS} stars</p></div>
   ${UI.btn(`Open the ${['stand', 'cart', 'café', 'diner'][stage]}`, { kind: 'primary', size: 'lg', icon: 'play', id: 'snopen', wide: true })}
   <div class="sn-hbtns">${UI.btn('Shop', { icon: 'bag', id: 'snshop', wide: true })}${UI.btn(`Recipes ${book}/${SN_DISHES.length}`, { icon: 'sticker-book', id: 'snbook', wide: true })}</div></div></section>
  <p class="sn-goalline" id="snnext"><span class="sn-gi">${ico('target', 24)}</span><span><b>Next goal:</b> ${esc(snNextGoal(r))}</span></p>
  <h2 class="sn-h">Where to open today</h2><div class="sn-places">${SN_PLACES.map(pcard).join('')}</div>
  <h2 class="sn-h">What kind of day? <span class="sn-got">${opened} of ${SN_KINDS.length} open</span></h2>
  <div class="sn-kinds" role="group" aria-label="${esc(snKindName(kind, pl.id))}: ${esc(snKindLine(kind, pl.id))}">${mix}${SN_KINDS.map(kcard).join('')}</div>
  <section class="sn-opts"><div class="sn-mode"><h2 class="sn-h">How busy?</h2><div class="sn-mpics">${modePic(1)}${modePic(3)}</div>
   ${UI.seg([['calm', 'Calm'], ['busy', 'Busy']], r.mode, { id: 'snmode', label: 'How busy' })}</div>
   ${guest}${snChefCard(pl, r)}
   ${snTillOK() ? UI.sw('Give change: count the coins back to the customer', r.till, 'sntill') : ''}</section></div>`);
  if (art) SNART.pics();
  GH.wire({ back: () => gameRoom() });
  $('#snopen').onclick = () => {
    if (ptLeft() <= 0) {
      SFX.wrong();
      fbSay(ptWhyNot(), 'warn long', 3000);
      return;
    }
    SFX.whoosh();
    snDay();
  };
  $('#snshop').onclick = () => { SFX.whoosh(); snShop(); };
  $('#snbook').onclick = () => { SFX.whoosh(); snBook(); };
  $('#snchef').onclick = () => {
    if (!snChefOpen(pl.id, r)) {
      SFX.wrong();
      fb(`Win ${SN_CHEF_STARS} stars at ${pl.name} to meet ${snChefName(pl.id)}!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    snChefMenu();
  };
  // G-MOVES: the Star serve card, once
  if (snStarOpen(r) && !r.mv) GH.moveNew({ name: 'Star serve', icon: 'star', line: 'Get 3 plates right to fill the star. Then tap Star for double coins!', done: () => { r.mv = 1; save(); } });
  const again = () => {
    const y = $('.scroll').scrollTop;
    snMenu();
    $('.scroll').scrollTop = y;
  };
  $$('[data-pl]').forEach(b => b.onclick = () => {
    const p = SN_PLACES.find(x => x.id === b.dataset.pl);
    if (!snPlaceOpen(p, r)) {
      SFX.wrong();
      fb(`Get ${p.need - snStarsAll(r)} more stars to open ${p.name}!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    r.place = p.id;
    save();
    again();
  });
  $$('[data-k]').forEach(b => b.onclick = () => {
    const k = b.dataset.k, kk = SN_KINDS.find(x => x.id === k);
    if (kk && !snKindOpen(k, r)) {
      SFX.wrong();
      fb(kk.days > r.days ? `${kk.name} days open after ${kk.days - r.days} more day${kk.days - r.days > 1 ? 's' : ''}.` : `${kk.name} is for Busy days.`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    r.kind = k;
    save();
    again();
  });
  UI.segOn($('#snmode'), v => {
    r.mode = v;
    if (r.kind !== 'mix' && !snKindOpen(r.kind, r)) r.kind = 'mix';
    save();
    again();
  });
  if ($('#sntill')) $('#sntill').onchange = e => { r.till = e.target.checked; save(); };
}

// G-MOVES: the chef of the place on the menu: the chef's face, a crown once passed, a lock until the place has SN_CHEF_STARS stars
function snChefCard(pl, r) {
  const ok = snChefOpen(pl.id, r), rec = snChefRec(pl.id, r), ch = SN_CHEF[pl.id] || SN_CHEF.park, name = snChefName(pl.id);
  return `<button class="sn-chef${ok ? '' : ' lock'}" id="snchef" aria-label="${esc(ok ? `${name}'s taste test${rec.w ? ', passed' : ''}` : `${name}'s taste test: locked`)}">` +
    `<span class="sn-cface">${GH.faceSVG(ch[1], 'chef', 'r')}</span><span class="sn-ctxt"><b>${esc(name)}'s taste test</b><small>${ok ? (rec.w ? 'Passed! Play again any time.' :
      'Make five snacks for the chef!') : `Win ${SN_CHEF_STARS} stars at ${esc(pl.name)} first.`}</small></span>${ico(!ok ? 'lock' : rec.w ? 'crown' : 'play', 32)}</button>`;
}
/* ---- G-04a2: the recipe book. Every named snack, drawn from its own food; one not made yet is a faded card with a lock.
   A recipe shows its steps in order. ---- */
const snDishPic = d => `<span class="sn-dpic">${d.items.filter(i => i != 'blend').slice(0, 4).map(i => `<span>${snPic(i)}</span>`).join('')}</span>`;
function snBook() {
  const r = snS(), got = SN_DISHES.filter(d => r.book[d.id]).length;
  const card = d => {
    const n = r.book[d.id] || 0, where = d.where ? SN_PLACES.find(p => p.id === d.where).name : '';
    return `<li class="sn-dish${n ? '' : ' lock'}">${snDishPic(d)}<span class="sn-dname">${esc(d.name)}</span>` +
      `<span class="sn-dsub">${d.steps ? d.items.map((i, j) => `${j + 1}. ${esc(SN_ING[i][0])}`).join(' ') : esc(d.items.map(i => SN_ING[i][0]).join(', '))}</span>` +
      `<span class="sn-dsub">${n ? `${ico('check', 16)} Made ${n} time${n > 1 ? 's' : ''}` : ico('lock', 16) + esc(d.steps ? 'Recipe day' : where ? 'At ' + where : d.busy ? 'Busy days' : 'Not made yet')}</span></li>`;
  };
  view(`${GH.top('snack', { sub: 'Recipe book' })}<div class="scroll sn-shop sn-bookp">
  <p class="sn-note">${got} of ${SN_DISHES.length} snacks in your book. A snack goes in when a customer gets it from you.</p>
  <h2 class="sn-h">Snacks <span class="sn-got">${SN_DISHES.filter(d => !d.steps && r.book[d.id]).length} of ${SN_DISHES.filter(d => !d.steps).length}</span></h2>
  <ul class="sn-book">${SN_DISHES.filter(d => !d.steps).map(card).join('')}</ul>
  <h2 class="sn-h">Recipes with steps <span class="sn-got">${SN_DISHES.filter(d => d.steps && r.book[d.id]).length} of ${SN_DISHES.filter(d => d.steps).length}</span></h2>
  <ul class="sn-book">${SN_DISHES.filter(d => d.steps).map(card).join('')}</ul></div>`);
  GH.wire({ back: () => snMenu() });
}

/* ---- the stand shop: tap a thing to see its price and what is left; Buy / Not now ---- */
function snItemPic(id) {
  const it = SN_SHOP.find(x => x[0] === id) || ['', id.split('-')[0]];
  if (it[1] == 'menu') return snPic(id);
  if (it[1] == 'awn') return `<svg class="art" viewBox="0 0 96 46" aria-hidden="true" focusable="false">${snAwning(2, id.slice(4)).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
  if (it[1] == 'sign' || it[1] == 'ctr') return snStandSVG({ r: { awn: 'r', sign: it[1] == 'sign' ? id.slice(5) : 'wood', ctr: it[1] == 'ctr' ? id.slice(4) : 'wood' }, cust: false });
  return `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${SN_DECO[id]()}</svg>`;
}
// G-04a2: a café journey tile's picture: the stage on the stand picture, or the upgrade's own drawing
function snCafePic(id, r) {
  const it = SN_CAFE.find(x => x[0] === id);
  if (it[1] == 'stage') return snStandSVG({ r: Object.assign({}, r, { cafe: {} }), stage: SN_CAFE.indexOf(it) + 1, cust: false });
  return `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${SN_CDECO[id]()}</svg>`;
}
function snShop(sel) {
  const r = snS(), cafeSel = sel && sel.startsWith('c:') ? sel.slice(2) : '';
  let bar = '';
  if (sel) {
    const it = cafeSel ? SN_CAFE.find(x => x[0] === cafeSel) : SN_SHOP.find(x => x[0] === sel), left = r.coins - it[3];
    bar = `<div class="sn-buy" role="group" aria-label="Buy"><span class="sn-bpic">${cafeSel ? snCafePic(cafeSel, r) : snItemPic(sel)}</span><div class="sn-btxt"><p><b>${esc(it[2])}</b> for ` +
      `${ico('coin', 22, 'ic-coin')}<b>${it[3]}</b></p><p>${left >= 0 ? `You will have ${left} coins left.` : `You need ${-left} more coins. Serve more customers!`}</p></div>` +
      `<div class="sn-bacts">${UI.btn('Buy', { kind: 'primary', size: 'lg', icon: 'check', id: 'snbuy', off: left < 0 })}${UI.btn('Not now', { icon: 'close', id: 'snno' })}</div></div>`;
  }
  const on = it => (it[1] == 'awn' && r.awn === it[0].slice(4)) || (it[1] == 'sign' && r.sign === it[0].slice(5)) || (it[1] == 'ctr' && r.ctr === it[0].slice(4));
  const free = { awn: ['awn-r', 'Red awning'], sign: ['sign-wood', 'Wood sign'], ctr: ['ctr-wood', 'Wood counter'] };
  const tile = (id, name, price, own, isOn, pic) => `<button class="sn-item${isOn ? ' on' : ''}${own ? '' : ' new'}${sel === id ? ' sel' : ''}" data-it="${id}" ` +
    `aria-pressed="${isOn}"><span class="sn-ipic">${pic}</span><span class="sn-iname">${esc(name)}</span><span class="sn-iprice">` +
    (isOn ? ico('check', 18) + 'On' : own ? 'Yours' : ico('coin', 18, 'ic-coin') + price) + '</span></button>';
  const group = ([g, title]) => {
    const list = SN_SHOP.filter(x => x[1] == g);
    let tiles = '';
    if (free[g]) {
      const [fid, fname] = free[g], v = fid.split('-')[1];
      const fpic = g == 'awn' ? snItemPic('awn-r') : snStandSVG({ r: { awn: 'r', sign: g == 'sign' ? v : 'wood', ctr: g == 'ctr' ? v : 'wood' }, cust: false });
      tiles += tile(fid, fname, 0, true, (g == 'awn' ? r.awn : g == 'sign' ? r.sign : r.ctr) === v, fpic);
    }
    tiles += list.map(it => tile(it[0], it[2], it[3], !!r.own[it[0]], on(it), snItemPic(it[0]))).join('');
    const got = list.filter(x => r.own[x[0]]).length;
    return `<h2 class="sn-h">${esc(title)} <span class="sn-got">${got} of ${list.length}</span></h2><div class="sn-items">${tiles}</div>`;
  };
  // the café journey: the stages in a row, then each stage's upgrades; a locked tile names what opens it
  const cOpen = snCafeOpen(r), stg = snStage(r);
  const needOf = it => (it[1] == 'stage' ? SN_CAFE[SN_CAFE.indexOf(it) - 1] : SN_CAFE.find(x => x[0] === it[1]));
  const ctile = it => {
    const id = it[0], own = !!r.cafe[id], ready = snCafeReady(id, r), need = needOf(it);
    return `<button class="sn-item${own ? ' on' : ' new'}${ready || own ? '' : ' lock'}${cafeSel === id ? ' sel' : ''}" data-cf="${id}" aria-pressed="${own}">` +
      `<span class="sn-ipic">${snCafePic(id, r)}</span><span class="sn-iname">${esc(it[2])}</span><span class="sn-iprice">` +
      (own ? ico('check', 18) + 'Yours' : ready ? ico('coin', 18, 'ic-coin') + it[3] : ico('lock', 18) + esc(need ? need[2] + ' first' : 'Locked')) + '</span></button>';
  };
  const cgroups = [['stage', 'Café journey'], ['cart', 'Food cart things'], ['cafe', 'Café things'], ['diner', 'Diner things']];
  const cafeHtml = cOpen ? cgroups.map(([g, title]) => {
    const list = SN_CAFE.filter(x => x[1] == g);
    return `<h2 class="sn-h">${esc(title)} <span class="sn-got">${list.filter(x => r.cafe[x[0]]).length} of ${list.length}</span></h2>` +
      `<div class="sn-items">${list.map(ctile).join('')}</div>`;
  }).join('') : `<h2 class="sn-h">Café journey</h2><p class="sn-note sn-lockline">${ico('lock', 20)} Buy ${SN_CAFE_OPEN} things for your stand ` +
    `(you have ${SN_SHOP.filter(x => r.own[x[0]]).length}) or play 8 days to start the journey: a food cart, a little café and a diner.</p>`;
  const all = SN_SHOP.filter(x => r.own[x[0]]).length;
  view(`${GH.top('snack', { sub: 'Shop', chips: snCoinChip(r.coins) })}<div class="scroll sn-shop">
  <section class="sn-shero" style="--gh-a:var(--sc-sky-1);--gh-b:var(--sc-sky)">${snStandSVG({ r, deco: true })}${bar}</section>
  <p class="sn-note">${all == SN_SHOP.length ? `Your stand shop is complete! Your ${SN_STAGES[stg]} can grow in the café journey.` :
    `${all} of ${SN_SHOP.length} things bought. Everything is earned by serving customers. Decorations show on your stand.`}</p>
  ${cOpen ? cafeHtml : ''}${SN_GROUPS.map(group).join('')}${cOpen ? '' : cafeHtml}</div>`);
  GH.wire({ back: () => snMenu() });
  const show = id => {
    SFX.pop(1);
    snShop(id);
    const s = $('.sn-shop');
    if (s) s.scrollTop = 0;
  };
  $$('.sn-item[data-it]').forEach(b => b.onclick = () => {
    const id = b.dataset.it, [g, v] = id.split('-');
    if (free[g] && v) {
      if (id == free[g][0] || r.own[id]) {
        r[g] = v;
        SFX.pop(2);
        save();
        return snShop();
      }
    } else if (r.own[id]) {
      SFX.pop(1);
      fb(SN_SHOP.find(x => x[0] === id)[1] == 'menu' ? 'Already on your menu!' : 'Already on your stand!', 'good', 1400);
      return;
    }
    show(id);
  });
  $$('.sn-item[data-cf]').forEach(b => b.onclick = () => {
    const id = b.dataset.cf, it = SN_CAFE.find(x => x[0] === id);
    if (r.cafe[id]) {
      SFX.pop(1);
      fb(it[1] == 'stage' ? `You built the ${it[2]}!` : 'Already in your café!', 'good', 1400);
      return;
    }
    if (!snCafeReady(id, r)) {
      SFX.wrong();
      fb(`Build the ${needOf(it)[2]} first!`, 'warn long', 2200);
      return;
    }
    show('c:' + id);
  });
  if (sel) {
    $('#snno').onclick = () => snShop();
    $('#snbuy').onclick = () => {
      if (!(cafeSel ? snBuyCafe(cafeSel) : snBuy(sel))) {
        SFX.wrong();
        return;
      }
      save();
      SFX.fanfare();
      if (cafeSel) {
        const it = SN_CAFE.find(x => x[0] === cafeSel);
        fb(it[1] == 'stage' ? `${it[2]}: built! Your customers will love it.` : 'It is in your café!', 'good', 2200);
        if (it[1] == 'stage') confetti(30);
      } else {
        const it = SN_SHOP.find(x => x[0] === sel);
        fb(it[1] == 'menu' ? `${it[2]} is on the menu now!` : 'It is on your stand!', 'good', 1800);
      }
      snShop();
    };
  }
}

/* ---- the day ---- */
const snNow = () => performance.now();
function snStop() {
  if (!SN) return;
  clearInterval(SN.iv);
  clearTimeout(SN.endT);
  cancelAnimationFrame(SN.amb);
  removeEventListener('resize', SN.rs);
  if (SN.unwire) SN.unwire();
  if (SN.art) SN.art.stop();
  if (SN.ghost) SN.ghost.remove();
  snMusic(false);
  SN = null;
}
function snMsg(t, ms = 1600, cls = '') {
  const m = $('#snmsg');
  if (!m) return;
  m.textContent = t;
  m.className = 'sn-msg on' + (cls ? ' ' + cls : '');
  if (SN && SN.art && m.offsetHeight > 62) SN.art.sync(SN.st); // HERO-SNACK: a long message: the customers make room for it
  clearTimeout(m._t);
  const big = !!(SN && SN.art) && m.offsetHeight > 62;
  m._t = setTimeout(() => {
    m.classList.remove('on');
    if (big && SN && SN.art) SN.art.sync(SN.st); // the customers stand tall again
  }, ms);
}
// speak an order: "A sandwich with cheese, and two cookies, please!"
const SN_SAY1 = { milk: 'a glass of milk', pizza: 'a slice of pizza', cake: 'a piece of cake', bread: 'some bread', cheese: 'some cheese' };
const snList = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || '');
const snNum2 = n => ['', 'one', 'two', 'three', 'four', 'five', 'six'][n] || String(n);
function snSay(order) {
  const parts = [], low = id => SN_ING[id][0].toLowerCase();
  let rest = order.slice();
  const j = rest[0] == 'bread' ? rest.indexOf('bread', 1) : -1;
  if (j > 1) {
    parts.push('a sandwich with ' + snList(rest.slice(1, j).map(low)));
    rest = rest.slice(j + 1);
  }
  const count = list => {
    const c = {};
    for (const id of list) c[id] = (c[id] || 0) + 1;
    return Object.entries(c);
  };
  const sc = rest.filter(id => SN_ING[id][1] == 'ice');
  if (sc.length) parts.push('an ice cream with ' + snList(count(sc).map(([id, n]) => (n > 1 ? snNum2(n) + ' scoops of ' : '') + low(id))));
  for (const [id, n] of count(rest.filter(id => SN_ING[id][1] != 'ice'))) {
    parts.push(n > 1 ? snNum2(n) + ' ' + SN_ING[id][3] : SN_SAY1[id] || (/^[aeiou]/.test(low(id)) ? 'an ' : 'a ') + low(id));
  }
  const t = snList(parts);
  return t.charAt(0).toUpperCase() + t.slice(1) + ', please!';
}
const SN_HI = ['Hello!', 'Hi there!', 'Good day!', 'Hello, friend!'];
const SN_YUM = ['Yum! Thank you!', 'Just right!', 'Delicious!', 'Thank you so much!', 'My favourite!'];
const snChirp = who => {
  const f = 500 + (Object.keys(SN_WHO).indexOf(who) % 7) * 70;
  snTone(f, .09, 0, 'sine', .07, f * 1.4);
  snTone(f * 1.25, .1, .1, 'sine', .06, f * 1.6);
};
// G-04a2: what a customer says for the kinds of days
const SN_ASK = { ice: 'an ice cream', juice: 'a drink', treat: 'a treat' };
function snSayC(c) {
  const low = id => SN_ING[id][0].toLowerCase();
  if (c.any) return `Can I taste ${SN_ASK[c.ast] || 'something'}? You choose!`;
  if (c.group) return (c.group == 'band' ? 'For the band: ' : c.group == 'feast' ? 'For the royal feast: ' : 'For the birthday party: ') + snSay(c.order).replace(/^./, x => x.toLowerCase());
  if (c.req) return `A ${c.req.what}, ${c.req.no ? 'no ' + SN_ING[c.req.no][3] : 'with extra ' + SN_ING[c.req.extra][3]}, please!`;
  if (c.steps) {
    const d = SN_DISHES.find(x => x.id === c.dish);
    return `${d ? d.name : 'A recipe'}, please! ` + c.order.map((id, j) => (j ? 'then ' : 'First ') + (id == 'blend' ? 'blend it' : low(id))).join(', ') + '.';
  }
  if (c.special) return `The special, please! ${(SN_DISHES.find(x => x.id === c.dish) || { name: '' }).name}.`;
  if (c.guest) return "Hello! I am today's guest. " + snSay(c.order);
  return snSay(c.order);
}
// a gentle tune for each place, made with tone() (silent with Sound effects off), only with Music on and never in Calm mode;
// it waits while the day is paused or hidden. Notes are MIDI numbers, 0 a rest; one bass note every 8 steps.
const SN_TUNE = {
  park: [[72, 76, 79, 76, 74, 0, 72, 67], [48, 53]], beach: [[74, 0, 79, 81, 79, 76, 74, 0], [50, 55]], snow: [[76, 79, 84, 0, 83, 79, 76, 0], [52, 47]],
  fair: [[72, 74, 76, 79, 76, 74, 72, 0], [48, 55]], moon: [[69, 0, 76, 0, 72, 0, 74, 71], [45, 52]], farm: [[67, 72, 72, 76, 74, 72, 0, 67], [48, 43]],
  castle: [[74, 78, 81, 0, 79, 78, 74, 0], [50, 45]], sea: [[71, 0, 74, 78, 76, 0, 74, 71], [47, 52]],
};
let SN_MUS = 0;
function snMusic(on) {
  clearInterval(SN_MUS);
  SN_MUS = 0;
  if (!on || !S.music || !S.sound || S.calm || !SN) return;
  const [tune, bass] = SN_TUNE[SN.pl.id] || SN_TUNE.park;
  let i = 0;
  SN_MUS = setInterval(() => {
    if (!SN || SN.paused || GH.held || document.hidden || S.calm) return;
    if (tune[i % 8]) snTone(NOTE(tune[i % 8]), .3, 0, 'triangle', .022);
    if (i % 8 == 0) snTone(NOTE(bass[(i / 8 | 0) % 2]), 1.2, 0, 'sine', .03);
    i++;
  }, 340);
}
// the day's goal as a short chip under the sign (the whole sentence is its label and comes with the first message)
const SN_GSHORT = { first: 'Right first time', combo: 'Perfect in a row', hearts: 'Full hearts', gold: 'Golden pancakes', change: 'Right change',
  special: 'Specials', picky: 'Special requests', party: 'Group orders', steps: 'Recipes in order', taste: 'New tastes' };
function snGoalChip() {
  const e = $('#sngoal'), g = SN && SN.st.goal;
  if (!e || !g) return;
  e.classList.toggle('done', g.done);
  e.innerHTML = `${ico(g.done ? 'check' : 'target', 18)}<span>${esc(SN_GSHORT[g.id] || 'Goal')}</span><b>${Math.min(g.got, g.need)}/${g.need}</b>`;
}

function snDay(o = {}) {
  const r = snS(), pl = SN_PLACES.find(p => p.id === r.place), chef = !!o.chef && snChefOpen(pl.id, r), mode = chef ? 'calm' : r.mode;
  const till = !chef && r.till && snTillOK(), tries = chef ? snNum(snChefRec(pl.id, r).n, 0, 999) : 0; // G-MOVES: the chef's taste test is Calm
  // G-04a2: the kind of day; the special of the day comes from the date (the same all day at a place); today's guest until served
  const kind = chef ? 'chef' : snKindFor(r), day = snToday(), tw = snTwist(day);
  const cands = snDishesFor(snAvail(r.own, pl.id, mode, kind), pl.id, mode, false).filter(d => d.items.length >= 2);
  const st = snNew({ seed: chef ? snChefSeed(pl.id, tries) : ((Date.now() & 0xffffff) ^ (r.days * 7919)) >>> 0 || 1, mode, place: pl.id, own: r.own, till,
    slots: innerWidth >= 560 ? 3 : 2, kind, special: !chef && cands.length ? cands[snHash(day + pl.id) % cands.length].id : '',
    guest: chef || r.tw === tw.key ? null : tw, tries, star: snStarOpen(r) });
  const stations = SN_STATIONS.filter(([k]) => snAvail(r.own, pl.id, mode, kind).some(id => SN_ING[id][1] == k));
  const deco = Object.keys(SN_DECO_SPOT).filter(k => r.own[k]), stage = snStage(r);
  const cdeco = stage ? Object.keys(SN_CDECO_SCENE).filter(k => r.cafe[k]) : [];
  const spd = st.special && SN_DISHES.find(d => d.id === st.special);
  const art = typeof SNART != 'undefined' && !!SNART.scene; // HERO-SNACK: the living scene and the kitchen shelf (65e-snack-scene.js)
  view(`${GH.top('snack', { play: true, sub: chef ? `${snChefName(pl.id)}'s taste test` : pl.name, chips: snCoinChip(r.coins) })}
  <div class="sn sn-${mode} sn-c-${r.ctr} sn-j${stage}${art ? ' sn-art' : ''}" id="sn" data-kind="${st.how}">
   <div class="sn-scene" style="--gh-a:var(--sc-${pl.sky[0]});--gh-b:var(--sc-${pl.sky[1]})">
    ${art ? '' : `${snSky()}<svg class="art sn-back" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${SN_BACK[pl.id]()}</svg>
    <i class="sn-lite" aria-hidden="true"></i>`}
    <div class="sn-awnw" id="snawn"></div>
    ${r.own.bunting ? '<div class="sn-bunt" id="snbunt"></div>' : ''}
    ${r.cafe.lights ? '<div class="sn-bunt sn-lights" id="snlights"></div>' : ''}
    <div class="sn-sign sn-s-${r.sign}${r.cafe.neon && stage == 3 ? ' sn-neon' : ''}" id="snsign"><span class="sn-sf">${SN_STAGES[stage]}</span><span class="sn-sb">Closed</span>` +
    `<small class="sn-cust" id="sncust" aria-label="Customers served"><b>0</b> of ${st.n} served</small></div>
    ${r.own.bird ? `<span class="sn-bird">${snPicSVG(SN_DECO.bird())}</span>` : ''}
    ${deco.map(k => `<span class="sn-deco sn-d-${k} sn-${SN_DECO_SPOT[k]}">${snPicSVG(SN_DECO[k]())}</span>`).join('')}
    ${cdeco.map(k => `<span class="sn-deco sn-d-${k}">${snPicSVG(SN_CDECO[k]())}</span>`).join('')}
    ${r.cafe.helper2 && stage == 3 ? `<span class="sn-bird sn-chick">${snPicSVG(SN_CDECO.helper2())}</span>` : ''}
    ${r.cafe.tables && stage >= 2 ? '<div class="sn-seats" id="snseats" aria-hidden="true"></div>' : ''}
    <div class="sn-info"><span class="sn-goal" id="sngoal" role="status" aria-label="Today's goal: ${esc(st.goal.text)}"></span>` +
    (spd ? `<span class="sn-spc" aria-label="Today's special: ${esc(spd.name)}">${ico('star', 18)}<span class="sn-spi">${spd.items.map(i => snPic(i)).join('')}</span></span>` : '') + `</div>
    <div class="sn-line" id="snline"></div>
    <div class="sn-msg" id="snmsg" aria-live="polite"></div>
   </div>
   <div class="sn-counter${st.star != null ? ' has-star' : ''}">
    <button class="btn soft sn-undo" id="snundo" aria-label="Undo: take the last one off">${ico('undo')}<span>Undo</span></button>
    <div class="sn-plate" id="snplate"></div>
    ${st.star != null ? `<button class="btn soft sn-star" id="snstar" aria-label="Star serve" aria-pressed="false">${ico('star')}<span>Star</span><span class="sn-pips" aria-hidden="true">${'<i></i>'.repeat(SN_STAR_NEED)}</span></button>` : ''}
    <button class="btn primary sn-serve" id="snserve">${ico('check')}<span>Serve</span></button>
   </div>
   <div class="sn-ctl" id="snctl">
    <div class="sn-tabs" role="tablist" style="--n:${stations.length}">${stations.map(([k, name, pic]) => `<button class="sn-tab" role="tab" data-st="${k}" ` +
      `aria-selected="false"><span class="sn-tpic">${snPic(pic)}</span><span>${esc(name)}</span><i class="sn-dot" aria-hidden="true"></i></button>`).join('')}</div>
    <div class="sn-ings" id="snings"></div>
   </div>
   <div class="sn-till" id="sntill" hidden></div>
  </div>`);
  SN = { st, r, pl, stations, tab: stations[0][0], last: snNow(), iv: 0, paused: false, tray: [], drag: null, ghost: null, said: 0, seats: [], newBook: [] };
  SN.art = art ? SNART.scene($('.sn-scene'), { place: pl.id }) : null;
  snAmb();
  snAwnFit();
  SN.rs = () => {
    if (!SN) return;
    snAwnFit();
    SN.st.slots = SN.st.mode == 'busy' ? (innerWidth >= 560 ? 3 : 2) : 1;
    snLine();
  };
  addEventListener('resize', SN.rs);
  snTabs();
  snLine();
  snPlate();
  snGoalChip();
  // the day's first message sits just under the sign (GFX-1: never over its served count), never over the customers (R-03 N4)
  snMsg(chef ? `${snChefName(pl.id)}: Make me ${st.n} snacks. Get ${SN_CHEF_WIN} right the first time!` :
    st.how == 'plain' ? (r.days ? `Today's goal: ${st.goal.text}.` : 'Look at the order, then tap the food!') :
    `${snKindName(kind, pl.id)}! ${snKindLine(kind, pl.id)}`, 3200);
  if (chef && S.voice) say(`${snChefName(pl.id)}: Make me ${st.n} snacks!`);
  snStarBtn();
  if ($('#snstar')) $('#snstar').onclick = () => {
    const S1 = SN.st;
    if (snStarArm(S1)) {
      SFX.chime();
      snMsg('Star serve! Serve the next plate right for double coins.', 2400, 'good');
    } else snMsg(S1.armed ? 'Star serve is ready. Serve the next plate!' : `Get ${SN_STAR_NEED - S1.star} more plates right the first time to fill the star.`, 2400);
    snStarBtn();
  };
  snMusic(true);
  $('#snundo').onclick = () => {
    if (SN.art) SNART.dropEnd();
    const id = snUndo(SN.st);
    if (!id) return;
    SFX.del();
    snPlate();
  };
  $('#snserve').onclick = () => snDoServe();
  snDragWire();
  GH.wire({quit: () => snQuit(), hold: on => {
    if (SN) SN.paused = on;
    if (SN && !on) SN.last = snNow();
  }});
  gtStart('#gtm', () => snTimeUp());
  SN.iv = setInterval(snTick, 200);
  snTick();
}
const snPicSVG = inner => `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${inner}</svg>`;
// GFX-JUICE: the sky behind the place: two rows of clouds (far: small and pale, near: bigger) that drift by, each drawing twice as wide
// as the scene and holding the same clouds in both halves, so sliding it half its width starts it again unseen
function snSky() {
  const row = (n, y, s, k) => { let d = ''; for (let h = 0; h < 2; h++) for (let i = 0; i < n; i++) d += ghCloud(h * 400 + (i + .3 + ((i * k) % 3) * .22) * 400 / n, y + ((i * 7) % 3) * 6, s); return d; };
  return `<div class="sn-sky" aria-hidden="true"><svg class="art sn-cl f" viewBox="0 0 800 90" focusable="false">${row(4, 26, .7, 5)}</svg>` +
    `<svg class="art sn-cl n" viewBox="0 0 800 90" focusable="false">${row(3, 40, 1.1, 2)}</svg></div>`;
}
// and its motion: a light loop (about 20 steps a second, transforms only) while the day is on; still in calm mode and with reduced motion
function snAmb() {
  if (!SN || (typeof JFX != 'undefined' ? JFX.calm() : S.calm)) return;
  const f = $('.sn-cl.f'), n = $('.sn-cl.n'), t0 = snNow();
  let k = 0;
  const go = () => {
    if (!SN || !f.isConnected) return;
    if (++k % 3 == 0 && !SN.paused && !document.hidden) {
      const t = (snNow() - t0) / 1000;
      f.style.transform = `translateX(${(-(t * .45) % 50).toFixed(2)}%)`;
      n.style.transform = `translateX(${(-(t * 1.1) % 50).toFixed(2)}%)`;
    }
    SN.amb = requestAnimationFrame(go);
  };
  if (f && n) SN.amb = requestAnimationFrame(go);
}
// the awning is drawn with as many stripes as the width needs, so the scallops keep their shape
function snAwnFit() {
  const w = $('#snawn');
  if (!w) return;
  const W = w.clientWidth || innerWidth, n = Math.max(4, Math.round(W / 64));
  if (w.dataset.n == n) return;
  w.dataset.n = n;
  w.innerHTML = snAwning(n, SN.r.awn);
  const b = $('#snbunt');
  if (b) {
    let f = '';
    for (let i = 0; i < n * 2; i++) {
      const x = i * 32 + 16, y = 6 + 8 * Math.sin((i + .5) / (n * 2) * Math.PI);
      f += ghP(`M${x - 10} ${gh1(y)}h20l-10 15Z`, ['y', 'b', 'g', 'p'][i % 4]) + ghP(`M${x} ${gh1(y)}h10l-10 15Z`, ['y2', 'b2', 'g2', 'p2'][i % 4], .6);
    }
    b.innerHTML = `<svg class="art" viewBox="0 0 ${n * 64} 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">` +
      ghL(`M0 6Q${n * 32} 22 ${n * 64} 6`, 'e3', 1.2) + f + '</svg>';
  }
  const l = $('#snlights');
  if (l) {
    let f = '';
    for (let i = 0; i < n * 2; i++) {
      const x = i * 32 + 16, y = 4 + 6 * Math.sin((i + .5) / (n * 2) * Math.PI), h = ['y', 'p', 'b', 'g', 'o'][i % 5];
      f += ghR(x - 2, y - 1, 4, 4, 1, 'e3') + ghE(x, gh1(y + 9), 5, 7, h + '2') + ghE(x - .6, gh1(y + 8.4), 4, 6, h) + ghE(x - 1.6, gh1(y + 6.4), 1.2, 2, 'w', .8);
    }
    l.innerHTML = `<svg class="art" viewBox="0 0 ${n * 64} 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">` +
      ghL(`M0 4Q${n * 32} 16 ${n * 64} 4`, 'e3', 1.2) + f + '</svg>';
  }
}
function snTabs() {
  // HERO-SNACK: with the art, the shelf holds every station's food at once (in the stations' order) while it all fits in one row
  // (nothing is ever off the screen); a tab then marks its station. With more food than fits, a tab shows its station as before.
  const box = $('#snings'), av = snAvail(SN.r.own, SN.pl.id, SN.st.mode, SN.st.kind), every = SN.stations.flatMap(([k]) => av.filter(id => SN_ING[id][1] == k));
  const all = !!SN.art && (every.length + (every.includes('pancake') ? 3 : 0)) * 70 + SN.stations.length * 8 <= (box.clientWidth || 0);
  const ings = all ? every : av.filter(id => SN_ING[id][1] == SN.tab);
  for (const b of $$('.sn-tab')) b.setAttribute('aria-selected', String(b.dataset.st === SN.tab));
  const pans = () => SN.st.pans.map((p, k) => `<button class="sn-pan" data-pan="${k}" data-g="grill" aria-label="Grill pan ${k + 1}">${snPanSVG(p)}<span class="sn-in" id="snpl${k}">${snPanLabel(p)}</span></button>`).join('');
  let h = ings.map((id, j) => `<button class="sn-ing${all && SN_ING[id][1] == SN.tab ? ' cur' : ''}${j && SN_ING[ings[j - 1]][1] != SN_ING[id][1] ? ' gs' : ''}" data-ing="${id}" data-g="${SN_ING[id][1]}" aria-label="${esc(SN_ING[id][0])}"><span class="sn-ipc">${snPic(id)}</span>` +
    `<span class="sn-in">${esc(SN_ING[id][0])}</span></button>` + (all && id == 'pancake' ? pans() : '')).join('');
  if (!all && SN.tab == 'grill') h += pans();
  box.innerHTML = h;
  box.className = 'sn-ings' + (SN.tab == 'grill' ? ' grill' : '') + (all ? ' all' : '');
  for (const b of $$('.sn-tab')) b.onclick = () => {
    if (SN.tab === b.dataset.st) return;
    SFX.pop(0);
    SN.tab = b.dataset.st;
    snTabs();
  };
  for (const b of $$('.sn-pan')) b.onclick = () => snTakePan(+b.dataset.pan);
}
const snPanLabel = p => (!p ? 'Empty' : p.t < SN_COOK[0] ? 'Cooking' : p.t < SN_COOK[1] ? 'Ready!' : 'Toasty');
function snPanSVG(p) {
  const q = p ? snDone(p.t) : '', hue = q == 'pale' ? 'm' : q == 'gold' ? 'y' : 'n';
  return `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">` + ghShad(30, 54, 24, 3) + ghL('M50 40L62 36', 'k2', 5) +
    ghE(30, 42, 25, 11, 'k2') + ghE(29, 40, 23, 9, 'e3') + ghE(28, 39, 20, 7, 'k2') +
    (p ? ghE(28, 38, 16, 5.4, hue + '2') + ghE(27.4, 37, 14.6, 4.4, hue) + ghE(23, 35.6, 5, 1.2, hue + '1', .8) +
      (q == 'gold' ? ghL('M20 24L22 18M30 22V15M40 24L38 18', 'y2', 2.4, .9) : ghL('M22 26Q19 21 22 17M32 25Q29 20 32 15', 'e1', 2, .8)) : '') + '</svg>';
}
function snTakePan(k) {
  const q = snPan(SN.st, k);
  if (!q) {
    if (!SN.st.pans[k]) snMsg('Tap Pancake to put one on the grill.', 1800);
    return;
  }
  const old = SN.art ? $('#snplate').innerHTML : '', from = SN.art && $(`.sn-pan[data-pan="${k}"]`), fb = from && from.getBoundingClientRect();
  SFX.pop(2);
  if (q == 'pale') snMsg('A little pale, but yummy!', 1600);
  else if (q == 'toast') snMsg('Nice and toasty!', 1600);
  else snMsg('Golden! Perfect!', 1400, 'good');
  snTabs();
  snPlate();
  if (SN.art) SNART.drop('pancake', fb && { getBoundingClientRect: () => fb }, old, snLand);
}
// G-04a2: the cells of an order bubble. A taste test is one "you choose" card; a group order shows each food once with a count;
// a picky order shows the usual snack with the change (crossed out or plus); a recipe numbers its steps.
// cell: {id, n (how many), no (crossed out: not counted), plus, step (1, 2, 3 ...), ask (the station's picture)}
function snCells(c) {
  if (c.any) return [{ id: (SN_STATIONS.find(s => s[0] == c.ast) || [])[2] || c.any[0], n: 1, ask: 1 }];
  if (c.group) {
    const out = [];
    for (const id of c.order) {
      const e = out.find(x => x.id == id);
      if (e) e.n++;
      else out.push({ id, n: 1, cnt: 1 });
    }
    return out;
  }
  if (c.req) {
    const out = c.req.base.map(id => ({ id, n: 1, no: id === c.req.no ? 1 : 0 }));
    if (c.req.extra) out.push({ id: c.req.extra, n: 1, plus: 1 });
    return out;
  }
  return c.order.map((id, j) => ({ id, n: 1, step: c.steps ? j + 1 : 0 }));
}
// how many of each cell are on the plate: a recipe counts its steps in order, a taste test any one food of its station
function snCellTicks(c, cells, plate) {
  if (c.any) return [plate.length == 1 && c.any.includes(plate[0]) ? 1 : 0];
  if (c.steps) {
    let k = 0;
    while (k < plate.length && plate[k] === c.order[k]) k++;
    return cells.map((x, j) => (j < k ? 1 : 0));
  }
  const left = {};
  for (const id of plate) left[id] = (left[id] || 0) + 1;
  return cells.map(x => {
    if (x.no) return 0;
    const t = Math.min(x.n, left[x.id] || 0);
    left[x.id] = (left[x.id] || 0) - t;
    return t;
  });
}
const snCellHTML = (x, t) => `<span class="sn-oi${t >= x.n && !x.no ? ' ok' : ''}${x.no ? ' no' : ''}${x.ask ? ' ask' : ''}" data-oi="${x.id}">${snPic(x.id)}` +
  (x.cnt ? `<em class="sn-n">${x.n > 1 ? `${t}/${x.n}` : ''}</em>` : x.step ? `<em class="sn-n">${x.step}</em>` : x.plus ? '<em class="sn-n">+1</em>' : x.ask ? '<em class="sn-n">?</em>' : '') +
  (t >= x.n && !x.no ? `<i>${ico('check', 18)}</i>` : '') + '</span>';
// GFX-1: customers with bodies. Each animal's fur colour is read from its own head drawing (the role of its biggest round shape),
// and each customer wears one of six outfits in a colour picked from the day's seed and their place in the line, so the same
// animal comes back as a different character. The body is drawn behind the head (object-art style: shade, base, highlight),
// its paws rest on the counter; the arms are their own groups so they can wave when served (CSS, a few times, never forever)
const SN_FUR = {};
function snFur(who) {
  if (SN_FUR[who]) return SN_FUR[who];
  let best = 0, role = 'e';
  for (const m of String(ART[who] || '').matchAll(/<(ellipse|circle)\b([^>]*)>/g)) {
    const a = k => +((new RegExp('\\s' + k + '="([\\d.]+)"').exec(m[2]) || [])[1] || 0);
    const f = /fill="var\(--a-([a-z])\d?\)"/.exec(m[2]), area = m[1] == 'circle' ? a('r') * a('r') : a('rx') * a('ry');
    if (f && f[1] != 'k' && area > best) { best = area; role = f[1]; }
  }
  return (SN_FUR[who] = role);
}
const SN_NOBODY = { fish: 1, bee: 1, butterfly: 1, crab: 1 }; // these stay as they are (no shirt on a fish)
const SN_TOPS = ['b', 'r', 'g', 'v', 'o', 'c', 'p', 'y'];
function snBody(who, k) {
  const f = snFur(who), t = SN_TOPS[k % SN_TOPS.length], u = SN_TOPS[(k * 3 + 2) % SN_TOPS.length] == t ? 'n' : SN_TOPS[(k * 3 + 2) % SN_TOPS.length];
  const style = Math.floor(k / SN_TOPS.length + k) % 6;
  const arm = (x, a, cls) => `<g class="sn-arm ${cls}">${ghE(x, 27, 6.5, 11, t + '2', 1, a)}${ghE(x - 0.6, 26.2, 5.4, 10, t, 1, a)}` +
    `${ghC(x + (a > 0 ? -3 : 3), 35.5, 5, f + '2')}${ghC(x + (a > 0 ? -3.4 : 2.6), 35, 4.2, f)}${ghE(x + (a > 0 ? -4.4 : 1.6), 33.4, 1.6, 1, 'w', .5)}</g>`;
  let s = ghP('M9 42V26Q9 13 22 11H42Q55 13 55 26V42Z', t + '2') + ghP('M10 42V26.5Q10 14.5 22.5 12.4H41Q53 14.5 53 27V42Z', t) +
    ghE(20, 20, 7, 3.4, 'w', .3, -20);
  if (style == 1) s += ghR(20, 22, 24, 20, 3, u + '2') + ghR(21, 22, 21, 20, 3, u) + ghL('M22 22L18 13M42 22L46 13', u + '2', 3) + ghC(24, 26, 1.6, 'y') + ghC(39, 26, 1.6, 'y');
  else if (style == 2) s += ghR(10, 24, 43, 4, 0, 'w', .55) + ghR(10, 33, 43, 4, 0, 'w', .55);
  else if (style == 3) s += ghP('M21 18H43V42H21Z', 'w2') + ghP('M22 18H42V42H22Z', 'w') + ghR(27, 30, 10, 7, 2, 'w2') + ghL('M22 18L26 11M42 18L38 11', 'w2', 2);
  else if (style == 4) s += ghP('M32 14L24 10V19Z', u + '2') + ghP('M32 14L40 10V19Z', u + '2') + ghP('M32 14L25 11V17.6Z', u) + ghP('M32 14L39 11V17.6Z', u) + ghC(32, 14, 2.4, u + '2');
  else if (style == 5) s += ghP('M17 13Q32 21 47 13L48 18Q32 26 16 18Z', u + '2') + ghP('M17 12.4Q32 20 47 12.4L47.4 16Q32 23.6 16.6 16Z', u) + ghR(38, 17, 6, 14, 3, u + '2') + ghR(38, 17, 5, 13, 2.5, u);
  else s += ghL('M26 13L32 19L38 13', t + '2', 2.4);
  return arm(11, 12, 'l') + s + arm(53, -12, 'r');
}
const snFig = (c, k) => SN && SN.art ? '' : SN_NOBODY[c.who] ? picArt(c.who, '100%') : `<span class="sn-fig" aria-hidden="true">` +
  `<svg class="art sn-bod" viewBox="0 0 64 42" aria-hidden="true" focusable="false">${snBody(c.who, k)}</svg>${picArt(c.who, '100%', 'sn-hd')}</span>`;
// the customers at the counter: the animal (a button: choose who you make it for), the order bubble, the patience heart;
// G-04a2: friends at a group order, a crown for today's guest and the king, a party hat, a thinking bubble when they arrive or look again
function snLine() {
  const st = SN.st, line = $('#snline');
  if (!line) return;
  const big = st.mode == 'calm';
  line.className = 'sn-line n' + Math.max(1, st.slots) + (big ? ' big' : '');
  line.innerHTML = st.at.map((c, i) => {
    const cells = snCells(c), ticks = snCellTicks(c, cells, i === st.sel ? st.plate : []);
    const icons = cells.map((x, j) => snCellHTML(x, ticks[j])).join('');
    const heart = st.mode == 'busy' ? `<span class="sn-heart${c.pat > 0 ? '' : ' out'}" aria-hidden="true">${ico('heart', 20)}` +
      `<span class="sn-hbar"><i style="transform:scaleX(${(c.pat / c.patMax).toFixed(3)})"></i></span></span>` : '';
    const think = c.state == 'wait' && (st.clock - c.came < 1 || c.think > st.clock) ? '<span class="sn-think" aria-hidden="true"><i></i><i></i><i></i></span>' : '';
    const hat = c.chef ? `<span class="sn-hat chef" aria-hidden="true">${ico('hat', 20)}</span>` : c.guest || c.group == 'feast' ? `<span class="sn-hat" aria-hidden="true">${ico('crown', 20)}</span>` : c.group == 'party' ? `<span class="sn-hat party" aria-hidden="true">${ico('party', 20)}</span>` : '';
    const friends = c.group && c.friends ? c.friends.map((f, k) => `<span class="sn-fr f${k}" aria-hidden="true">${picArt(f, '100%')}</span>`).join('') : '';
    const kindCls = c.special ? ' sp' : c.steps ? ' steps' : c.group ? ' grp' : c.req ? ' req' : c.any ? ' ask' : '';
    const yum = c.any && c.state != 'wait' ? `Mmm, ${SN_ING[c.order[0]][0].toLowerCase()}!` : c.group ? 'Hooray! Thank you!' : SN_YUM[(c.i + st.seed) % SN_YUM.length];
    const low = st.mode == 'busy' && c.state == 'wait' && c.pat / c.patMax < .35 ? ' low' : ''; // GFX-1: a little slump while waiting long
    return `<div class="sn-cu${c.state != 'wait' ? ' happy' : ''}${i === st.sel && st.at.length > 1 ? ' sel' : ''}${c.group ? ' grp' : ''}${low}${SN_NOBODY[c.who] || SN.art ? '' : ' body'}" data-ci="${i}" data-who="${c.who}">` +
      (c.state == 'wait' ? `<div class="sn-bub n${cells.length}${kindCls}">${c.special ? `<span class="sn-bst" aria-hidden="true">${ico('star', 16)}</span>` : ''}${icons}</div>${heart}` :
        `<div class="sn-bub yum">${ico('heart', 26)}<span>${c.state == 'pay' ? 'Here you are!' : yum}</span><span class="sn-eat" aria-hidden="true">${snPic(c.order[0])}</span></div>`) +
      `<div class="sn-who">${SN.art ? '' : friends}${think}${hat}<button class="sn-an" data-ci="${i}" data-id="${c.i}" aria-label="${esc(c.name + ' the ' + c.who)}${c.state == 'wait' ? ': make my order' : ''}">` +
      `${snFig(c, ((c.i | 0) + (st.seed | 0)) >>> 0)}</button></div></div>`;
  }).join('');
  for (const b of $$('.sn-an')) b.onclick = () => {
    const i = +b.dataset.ci;
    if (SN.st.at[i] && SN.st.at[i].state == 'wait' && SN.st.sel !== i) {
      SN.st.sel = i;
      SFX.pop(1);
      snLine();
      snPlate();
    } else if (SN.st.at[i] && S.voice && SN.st.at[i].state == 'wait') say(snSayC(SN.st.at[i]));
  };
  if (SN.art) SN.art.sync(st);
}
// which order pictures already have their food on the plate
function snTicks(order, plate) {
  const left = {};
  for (const id of plate) left[id] = (left[id] || 0) + 1;
  return order.map(id => (left[id] > 0 ? (left[id]--, true) : false));
}
function snPlate() {
  const p = $('#snplate');
  if (!p) return;
  const hot = SN.st.plate.some(id => SN_HOT.includes(id));
  p.innerHTML = snPlateArt(SN.st.plate, SN.st.pq) + (SN.st.plate.length ? '' : `<span class="sn-ph">${SN.r.days ? 'Your plate' : 'Tap the food below'}</span>`) +
    (hot ? '<span class="sn-steam" aria-hidden="true"><i></i><i></i><i></i></span>' : '');
  $('#snundo').disabled = !SN.st.plate.length;
  $('#snserve').disabled = !SN.st.plate.length || !SN.st.at.some(c => c.state == 'wait');
  // ticks on the chosen customer's order
  const c = SN.st.at[SN.st.sel], cu = c && $(`.sn-cu[data-ci="${SN.st.sel}"]`);
  if (cu && c.state == 'wait') {
    const cells = snCells(c), t = snCellTicks(c, cells, SN.st.plate);
    cu.querySelectorAll('.sn-oi').forEach((e, j) => {
      const x = cells[j];
      if (!x) return;
      const ok = !x.no && t[j] >= x.n;
      e.classList.toggle('ok', ok);
      const has = e.querySelector('i'), n = e.querySelector('.sn-n');
      if (ok && !has) e.insertAdjacentHTML('beforeend', `<i>${ico('check', 18)}</i>`);
      if (!ok && has) has.remove();
      if (n && x.cnt && x.n > 1) n.textContent = `${t[j]}/${x.n}`;
    });
  }
  snGoalChip();
}
function snAddFood(id) {
  if (!SN || SN.st.pay) return;
  const ok = snAdd(SN.st, id);
  if (ok == 'step') {
    // a recipe goes step by step: say which step comes next and make its picture bounce
    const nx = snStepNext(SN.st), k = SN.st.plate.length;
    SFX.wrong();
    snMsg(`Step ${k + 1} first: ${nx == 'blend' ? 'Blend it' : SN_ING[nx][0]}!`, 2200, 'try');
    const e = $$(`.sn-cu[data-ci="${SN.st.sel}"] .sn-oi`)[k];
    if (e) {
      e.classList.remove('look');
      void e.offsetWidth;
      e.classList.add('look');
    }
    return;
  }
  if (!ok) {
    if (id == 'pancake') snMsg('Both pans are busy. Take a pancake off first!', 2000);
    else snMsg('The plate is full! Serve it or tap Undo.', 2000);
    SFX.wrong();
    return;
  }
  if (ok == 'grill') {
    if (SN.art) SNART.snd('sizzle'); else noise(.5, 0, .05, 3000, 6000); // a soft sizzle
    snMsg('On the grill! Take it off when it is golden.', 2200);
    snTabs();
    return;
  }
  // GFX-JUICE: each thing lands on the plate with a squash, a puff of crumbs, a note a step higher than the last and a tick of buzz.
  // HERO-SNACK: with the art it first flies from its bin to the plate (a drink is poured) and lands with its own sound (SNART.drop)
  const old = SN.art ? $('#snplate').innerHTML : '';
  snPlate();
  if (SN.art) {
    const g = SN.gest && SN.gest.cur, bin = g && g.on ? null : $(`.sn-ing[data-ing="${id}"]`);
    SN.art.look();
    SNART.drop(id, bin, old, snLand);
  } else {
    if (typeof JFX != 'undefined') { JFX.note(SN.st.plate.length + 1, { root: 67, vol: .09, d: .12 }); JFX.buzz(8); } else SFX.pop(Math.min(4, SN.st.plate.length));
    snLand();
  }
  // Calm: the next step's station opens by itself
  const nx = SN.st.mode == 'calm' && snStepNext(SN.st), tab = nx && SN_ING[nx][1];
  if (tab && tab != SN.tab && SN.stations.some(x => x[0] == tab)) {
    SN.tab = tab;
    snTabs();
  }
}
// the food has landed: a squash, a puff of crumbs, a soft note, the plate's bump
function snLand() {
  const pl = $('#snplate'), fd = $('#snplate .sn-food');
  if (!SN || !pl) return;
  if (SN.art && typeof JFX != 'undefined') { JFX.note(SN.st.plate.length, { root: 67, vol: .05, d: .1 }); JFX.buzz(8); }
  if (fd && typeof JFX != 'undefined' && !JFX.calm()) {
    if (fd.animate) fd.animate([{ transform: 'translateY(-14px) scale(.96,1.06)' }, { transform: 'scale(1.1,.86)', offset: .45 }, { transform: 'scale(.97,1.04)', offset: .72 }, { transform: 'none' }], { duration: 340, easing: 'ease-out' });
    const b = JFX.rect(pl);
    JFX.pop(b.left + b.width / 2, b.top + b.height * .6, 'puff', 4);
  }
  pl.classList.remove('bump');
  void pl.offsetWidth;
  pl.classList.add('bump');
}
// tap a food, or drag it onto the plate. G-04a2: every press is one gesture and a gesture adds at most one food, so a press can
// never add a food twice, whatever the browser reports for it (a drop and its click, a click reported twice, a mouse-compatibility
// press after a touch). snGest is the whole rule, with no DOM (tools/test.js plays event sequences through it):
//   down   {id, x, y, pid, pt, t}  a press on a food button starts a gesture (a second press while the first is still down, or a
//          press of another pointer type at the same spot within 0.8 s, is the same gesture reported again)
//   move   {x, y, pid}             12 px away from the press makes it a drag (the ghost follows the finger)
//   up     {pid, t, plate}         the end of the press; a drag dropped on the counter (plate: true) adds its food
//   cancel {pid}                   the press is over and adds nothing
//   click  {id, t, kbd}            adds the food only for a gesture that has not added or dragged; a click with no press before
//          it is the keyboard (kbd: event.detail 0) and adds its food; any other click is ignored
// It returns the food to add or ''.
function snGest(g, ev) {
  const cur = g.cur;
  if (ev.type == 'down') {
    if (cur && (!cur.up || (cur.pt !== ev.pt && ev.t - cur.t < 800)) && Math.hypot(ev.x - cur.x, ev.y - cur.y) < 24) return '';
    g.cur = { n: (g.n = (g.n || 0) + 1), id: ev.id, x: ev.x, y: ev.y, pid: ev.pid, pt: ev.pt || '', t: ev.t, on: false, up: false, used: false };
    return '';
  }
  if (ev.type == 'move') {
    if (cur && !cur.up && ev.pid === cur.pid && !cur.on && Math.hypot(ev.x - cur.x, ev.y - cur.y) > 12) cur.on = true;
    return '';
  }
  if (ev.type == 'up' || ev.type == 'cancel') {
    if (!cur || cur.up || ev.pid !== cur.pid) return '';
    cur.up = true;
    if (ev.type == 'cancel') cur.used = true; // a cancelled press adds nothing, not even through a later click
    if (ev.type == 'cancel' || !cur.on) return '';
    cur.used = true; // a drag never adds again through a click
    return ev.plate ? cur.id : '';
  }
  if (ev.type == 'click') {
    if (ev.kbd) return ev.id || '';
    if (!cur || cur.used || cur.on || !ev.id || ev.id !== cur.id) return '';
    cur.used = true;
    return ev.id;
  }
  return '';
}
function snDragWire() {
  const box = $('#snings');
  SN.gest = {};
  box.addEventListener('click', e => {
    const b = e.target.closest('.sn-ing');
    if (!b || !SN) return;
    const id = snGest(SN.gest, { type: 'click', id: b.dataset.ing, t: e.timeStamp, kbd: e.detail === 0 });
    if (id) snAddFood(id);
  });
  box.addEventListener('pointerdown', e => {
    const b = e.target.closest('.sn-ing');
    if (!b || !SN) return;
    snGest(SN.gest, { type: 'down', id: b.dataset.ing, x: e.clientX, y: e.clientY, pid: e.pointerId, pt: e.pointerType, t: e.timeStamp });
  });
  addEventListener('pointermove', snDragMove);
  addEventListener('pointerup', snDragEnd);
  addEventListener('pointercancel', snDragEnd);
  SN.unwire = () => {
    removeEventListener('pointermove', snDragMove);
    removeEventListener('pointerup', snDragEnd);
    removeEventListener('pointercancel', snDragEnd);
  };
}
function snDragMove(e) {
  const d = SN && SN.gest && SN.gest.cur;
  if (!d || d.up || e.pointerId !== d.pid) return;
  snGest(SN.gest, { type: 'move', x: e.clientX, y: e.clientY, pid: e.pointerId });
  if (d.on && !SN.ghost) {
    SN.ghost = document.createElement('div');
    SN.ghost.className = 'sn-ghost';
    SN.ghost.innerHTML = snPic(d.id);
    document.body.appendChild(SN.ghost);
  }
  if (d.on && SN.ghost) SN.ghost.style.transform = `translate(${e.clientX - 36}px,${e.clientY - 36}px)`;
}
function snDragEnd(e) {
  const d = SN && SN.gest && SN.gest.cur;
  if (!d || d.up || e.pointerId !== d.pid) return;
  if (SN.ghost) SN.ghost.remove();
  SN.ghost = null;
  // dropped on the counter (the plate's row) or above it: on the plate
  const c = $('.sn-counter'), r = c && c.getBoundingClientRect();
  const id = snGest(SN.gest, { type: e.type == 'pointercancel' ? 'cancel' : 'up', pid: e.pointerId, t: e.timeStamp, plate: !!(r && e.clientY <= r.bottom + 8) });
  if (id) snAddFood(id);
}
// G-MOVES: the Star serve button: a pip per star in the meter; full: it lights; armed: pressed
function snStarBtn() {
  const b = $('#snstar'), st = SN && SN.st;
  if (!b || !st || st.star == null) return;
  b.classList.toggle('full', st.star >= SN_STAR_NEED);
  b.classList.toggle('on', st.armed);
  b.setAttribute('aria-pressed', st.armed ? 'true' : 'false');
  b.setAttribute('aria-label', st.armed ? 'Star serve: ready' : st.star >= SN_STAR_NEED ? 'Star serve: tap to use' : `Star serve: ${st.star} of ${SN_STAR_NEED} stars`);
  b.querySelectorAll('.sn-pips i').forEach((e, i) => e.classList.toggle('on', i < st.star || st.armed));
}
// GFX-1: coins fly from the customer to the coins chip (JFX.fly in 59b-fx.js; only the chip's bump in calm mode)
function snCoinFly(i, n) {
  const an = $(`.sn-cu[data-ci="${i}"] .sn-an`) || $('#snplate');
  if (!an || typeof JFX == 'undefined') return;
  const b = an.getBoundingClientRect();
  for (let k = 0; k < n; k++) setTimeout(() => { if (SN) JFX.fly(b.left + b.width * (.3 + k * .15), b.top + b.height * .4, '#sncoin', 'coin'); }, 120 + k * 110);
}
function snDoServe() {
  const st = SN.st, res = snServe(st), was = SN.art && $('#snplate') ? $('#snplate').innerHTML : '';
  if (res.empty) return;
  if (SN.art) SNART.dropEnd();
  snStarBtn();
  if (!res.ok) {
    SFX.wrong();
    const i = st.at.indexOf(res.c);
    st.sel = Math.max(0, i);
    snLine();
    snPlate();
    res.c.think = st.clock + 1.2;
    snLine();
    if (SN.art) SN.art.huh(res.c);
    snMsg(res.c.any ? `Hmm, I asked for ${SN_ASK[res.c.ast] || 'something else'}. Just one, please!` :
      res.extra.length && !res.missing.length ? 'Oops, a little too much! Tap Undo to take some off.' :
      res.missing.length && !res.extra.length ? 'Almost! Something is still missing.' : 'Hmm, not quite! Look at the order again.', 2600, 'try');
    const cu = $(`.sn-cu[data-ci="${i}"]`);
    if (cu) for (const e of cu.querySelectorAll('.sn-oi:not(.ok)')) {
      e.classList.remove('look');
      void e.offsetWidth;
      e.classList.add('look');
    }
    return;
  }
  // GFX-JUICE: the sounds a little different each time, a buzz, hearts and coins in shaped bits, the coins chip counts up; a Star serve
  // or a combo also shakes the stand a little (none of the motion in calm mode)
  const jx = typeof JFX != 'undefined';
  if (jx) { JFX.sfx('right', st.combo); setTimeout(() => JFX.sfx('coin', 1), 260); JFX.buzz(res.star ? 30 : 14); }
  else { SFX.right(st.combo); setTimeout(() => SFX.coin(1), 260); }
  if (jx && (res.star || res.bonus)) JFX.shake($('.sn-scene'), res.star ? 7 : 4);
  snCoinFly(st.at.indexOf(res.c), Math.min(4, Math.max(1, Math.round(res.pay / 3))));
  if (SN.r.own.bell) snTone(1568, .5, .05, 'sine', .05);
  snChirp(res.c.who);
  SN.r.coins += res.pay;
  SN.r.served++;
  // G-04a2: the recipe book, today's guest, the tables
  let news = '';
  if (res.dish) {
    if (!SN.r.book[res.dish]) {
      SN.newBook.push(res.dish);
      news = 'New in your recipe book: ' + SN_DISHES.find(d => d.id === res.dish).name + '!';
    }
    SN.r.book[res.dish] = (SN.r.book[res.dish] || 0) + 1;
  }
  if (res.c.guest) {
    SN.r.tw = snToday();
    news = `${res.c.name} is so happy! +5 coins`;
  }
  if (SN.r.cafe.tables) {
    SN.seats = SN.seats.concat([{ who: res.c.who, food: res.c.order[0] }]).slice(-2);
    snSeats();
  }
  save();
  const chip = $('#sncoin');
  if (chip) UI.setChip(chip, SN.r.coins);
  if (chip && typeof JFX != 'undefined' && chip.querySelector('b')) JFX.count(chip.querySelector('b'), String(SN.r.coins), { from: SN.r.coins - res.pay, delay: 380 });
  const cs = $('#sncust b');
  if (cs) cs.textContent = st.served;
  let m = `+${res.pay} coins`;
  if (res.star) m = `Star serve! +${res.pay} coins`;
  else if (res.bonus) m = `Combo ${st.combo}! +${res.pay} coins`;
  else if (res.tip) m += ` (tip +${res.tip})`;
  snMsg(news || m, news ? 2400 : 1600, 'good');
  if (st.sel >= st.at.length || st.at[st.sel].state != 'wait') st.sel = Math.max(0, st.at.findIndex(c => c.state == 'wait'));
  snLine();
  snPlate();
  if (SN.art) SN.art.serve(res.c, was);
  const an = $(`.sn-cu[data-ci="${st.at.indexOf(res.c)}"] .sn-an`);
  if (an) {
    const b = an.getBoundingClientRect();
    if (typeof JFX != 'undefined' && !JFX.calm()) { JFX.pop(b.left + b.width / 2, b.top + b.height * .3, 'hearts'); JFX.pulse(an, .12); }
    else burst(b.left + b.width / 2, b.top + b.height * .3, 'heart');
  }
  // a sparkle over the plate for a perfect plate, a special, a group order or a new recipe
  const pp = $('#snplate');
  if (pp && (res.perfect || res.c.special || res.c.group || res.star || news)) {
    const b = pp.getBoundingClientRect();
    if (typeof JFX != 'undefined' && !JFX.calm()) JFX.pop(b.left + b.width / 2, b.top + b.height * .4, res.star ? 'confetti' : 'stars');
    else burst(b.left + b.width / 2, b.top + b.height * .4, 'star');
  }
  if (st.pay) snTill();
}
// the tables (café upgrade): the last two customers sit and eat at the side of the scene
function snSeats() {
  const e = $('#snseats');
  if (!e) return;
  e.innerHTML = SN.seats.map((x, k) => `<span class="sn-seat s${k}">${snPicSVG(SN_CDECO.tables())}<span class="sn-sani">${picArt(x.who, '100%')}</span>` +
    `<span class="sn-sfood">${snPic(x.food)}</span></span>`).join('');
}
// Give change: the till takes the place of the food buttons until the change is right
function snTill() {
  const p = SN.st.pay, t = $('#sntill');
  if (!p || !t) return;
  SN.tray = [];
  const coin = v => `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ghShad(32, 58, 20, 3)}${ghC(33, 33, 25, 'y3')}${ghC(31, 31, 24, 'y2')}` +
    `${ghC(30, 30, 20, 'y')}${ghE(22, 21, 7, 4, 'y1', .9, -35)}</svg><b>${v}</b>`;
  const draw = () => {
    const sum = SN.tray.reduce((a, b) => a + b, 0);
    t.innerHTML = `<p class="sn-tq">The snack is <b>${p.price}</b> coins. ${esc(p.c.name)} pays <b>${p.paid}</b>. How much change?</p>` +
      `<div class="sn-tray" aria-label="Change: ${sum}">${SN.tray.map(v => `<span class="sn-tc">${coin(v)}</span>`).join('') || '<span class="sn-tph">Tap the coins</span>'}` +
      `<span class="sn-tsum">= <b>${sum}</b></span></div>` +
      `<div class="sn-tbtns">${[1, 2, 5, 10].map(v => `<button class="sn-coin" data-c="${v}" aria-label="${v} coin${v > 1 ? 's' : ''}">${coin(v)}</button>`).join('')}` +
      `<button class="btn soft sn-tundo" id="sntundo" aria-label="Take a coin back"${SN.tray.length ? '' : ' disabled'}>${ico('undo')}<span>Undo</span></button>` +
      `<button class="btn primary sn-give" id="sngive"${SN.tray.length ? '' : ' disabled'}>${ico('check')}<span>Give</span></button></div>`;
    for (const b of t.querySelectorAll('.sn-coin')) b.onclick = () => {
      if (SN.tray.length >= 12) return;
      SN.tray.push(+b.dataset.c);
      SFX.coin(0);
      draw();
    };
    t.querySelector('#sntundo').onclick = () => { SN.tray.pop(); SFX.del(); draw(); };
    t.querySelector('#sngive').onclick = () => {
      const r = snChange(SN.st, SN.tray);
      if (!r) return;
      if (!r.ok) {
        SFX.wrong();
        snMsg(r.tries >= 2 ? `The change is ${r.change}. ${p.paid} take away ${p.price} is ${r.change}.` : `You gave ${r.sum}. Count again: ${p.paid} take away ${p.price}.`, 3200, 'try');
        SN.tray = [];
        draw();
        return;
      }
      SFX.coin(2);
      if (r.bonus) {
        SN.r.coins += r.bonus;
        save();
        const chip = $('#sncoin');
        if (chip) UI.setChip(chip, SN.r.coins);
      }
      snMsg(r.bonus ? 'Right change! +1 coin' : 'Right change!', 1600, 'good');
      t.hidden = true;
      $('#snctl').hidden = false;
      snLine();
      snPlate();
    };
  };
  $('#snctl').hidden = true;
  t.hidden = false;
  draw();
  if (S.voice) say(`The snack is ${p.price} coins. I pay ${p.paid}. How much change?`);
}
function snTick() {
  if (!SN) return;
  const now = snNow();
  let dt = Math.min(.5, (now - SN.last) / 1000) * SN_DEV.fast;
  SN.last = now;
  if (SN.paused || GH.held || document.hidden || !$('#sn')) return;
  const st = SN.st;
  snStep(st, dt);
  let line = false;
  for (const [k, c] of st.ev) {
    if (k == 'arrive') {
      line = true;
      snChirp(c.who);
      if (st.mode == 'calm') {
        const tab = SN_ING[c.order[0]][1];
        if (SN.stations.some(s => s[0] == tab) && tab != SN.tab) {
          SN.tab = tab;
          snTabs();
        }
      }
      if (S.voice) say(SN_HI[c.i % SN_HI.length] + ' ' + snSayC(c));
    }
    if (k == 'leave') line = true;
    if (k == 'tired') line = true;
    if (k == 'gold') {
      snTone(1320, .12, 0, 'sine', .06);
      if (SN.tab == 'grill' && !SN.art) snTabs();
    }
    if (k == 'goal') {
      SFX.star();
      snMsg('Goal done: ' + st.goal.text + '!', 2600, 'good');
      snGoalChip();
    }
    if (k == 'closed') return snClose();
  }
  st.ev.length = 0;
  // G-04a2: waiting customers are never still: every few seconds a little bob, a look at the food, a tilt or a blink
  // (one short CSS animation each time; none in Calm mode or with reduced motion, where html.calm / the media rule end them)
  if (!S.calm) st.at.forEach((c, i) => {
    if (c.state != 'wait') return;
    const k = Math.floor((st.clock - c.came) / 3.2 + c.i * .37);
    if (k === c.idk) return;
    c.idk = k;
    const an = $(`.sn-cu[data-ci="${i}"] .sn-an`);
    if (an) an.dataset.idle = ['bob', 'look', 'tilt', 'blink'][k % 4];
  });
  if (line) {
    if (st.sel >= st.at.length || (st.at[st.sel] && st.at[st.sel].state != 'wait')) st.sel = Math.max(0, st.at.findIndex(c => c.state == 'wait'));
    snLine();
    snPlate();
  } else if (st.mode == 'busy') {
    // the hearts drain smoothly without drawing the line again
    st.at.forEach((c, i) => {
      const bar = $(`.sn-cu[data-ci="${i}"] .sn-hbar i`);
      if (bar) bar.style.transform = `scaleX(${(c.pat / c.patMax).toFixed(3)})`;
    });
  }
  // the grill: pans change colour while they cook; the tab shows a dot when one is ready
  if (st.mode == 'busy') {
    const ready = st.pans.some(p => p && p.t >= SN_COOK[0]);
    const tab = $('.sn-tab[data-st="grill"]');
    if (tab) tab.classList.toggle('ready', ready);
    if (SN.tab == 'grill' || SN.art) st.pans.forEach((p, k) => {
      const b = $(`.sn-pan[data-pan="${k}"]`), l = $('#snpl' + k), q = p ? snDone(p.t) : '';
      if (b && b.dataset.q !== q) {
        b.dataset.q = q;
        b.innerHTML = snPanSVG(p) + `<span class="sn-in" id="snpl${k}">${snPanLabel(p)}</span>`;
      } else if (l) l.textContent = snPanLabel(p);
    });
  }
}
function snQuit() {
  if (SN && SN.st.how == 'chef' && !SN.st.chefRec) snChefDone(SN.st, SN.st.done && SN.st.right >= SN_CHEF_WIN); // G-MOVES: a test left counts once
  save();
  snStop();
  gtStop();
  snMenu();
}
function snTimeUp() {
  if (SN && SN.st.how == 'chef' && !SN.st.chefRec) snChefDone(SN.st, SN.st.done && SN.st.right >= SN_CHEF_WIN); // G-MOVES
  save();
  snStop();
  timeUpOverlay();
}
// the last customer has gone: the sign turns to Closed, then the end card
function snClose() {
  clearInterval(SN.iv);
  gtStop();
  const s = $('#snsign');
  if (s) s.classList.add('shut');
  SFX.fanfare();
  SN.endT = setTimeout(() => snFinish(), S.calm ? 300 : 1400);
}
function snFinish() {
  if (!SN) return;
  if (SN.st.how == 'chef') return snChefEnd(); // G-MOVES
  const st = SN.st, r = snS(), pl = SN.pl, newBook = SN.newBook;
  const before = SN_PLACES.filter(p => snPlaceOpen(p, r)).map(p => p.id), kBefore = SN_KINDS.filter(k => snKindOpen(k.id, r, 'busy')).map(k => k.id);
  const cafeBefore = snCafeOpen(r);
  const stars = snStarsFor(st.right, st.n), had = r.stars[pl.id] || 0;
  r.stars[pl.id] = Math.max(had, stars);
  r.kd[st.kind] = Math.max(r.kd[st.kind] || 0, stars);
  let goal = 0;
  if (st.goal.done) {
    goal = 5;
    r.coins += goal;
  }
  const rec = st.best > r.combo && st.best >= 2;
  r.combo = Math.max(r.combo, st.best);
  r.days++;
  save();
  snStop();
  const lines = [];
  lines.push([st.goal.done ? 'target' : 'hint', st.goal.done ? `Goal done: ${esc(st.goal.text)}! +5 coins` : `Today's goal: ${esc(st.goal.text)} (${st.goal.got} of ${st.goal.need})`]);
  // G-04a2: what is new (places, kinds of days, the café journey, the recipe book), then the next goal
  for (const p of SN_PLACES) if (snPlaceOpen(p, r) && !before.includes(p.id)) lines.push(['sparkle', `New place: ${esc(p.name)}!`]);
  for (const k of SN_KINDS) if (snKindOpen(k.id, r, 'busy') && !kBefore.includes(k.id)) lines.push(['sparkle', `New kind of day: ${esc(k.id == 'place' ? "each place's own day" : k.name)}!`]);
  if (snCafeOpen(r) && !cafeBefore) lines.push(['sparkle', 'The café journey is open in the shop!']);
  if (newBook.length) lines.push(['sticker-book', `New in your recipe book: ${esc(newBook.map(d => SN_DISHES.find(x => x.id === d).name).join(', '))}`]);
  if (st.guest) lines.push(['crown', "Today's guest had a snack! +5 coins"]);
  if (stars < 2) lines.push(['hint', 'Tip: look at every picture in the bubble before you tap Serve.']);
  lines.splice(4);
  lines.push(['target', 'Next goal: ' + esc(snNextGoal(r))]);
  const time = ptLeft() > 0;
  const o = GH.end('snack', { win: true, title: 'Closed for today!', stars,
    pic: `<svg class="art gh-art" viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
      `${snStandArt({ r, closed: true, deco: true })}</svg>`,
    tag: rec ? 'Best combo ever!' : '',
    stats: [[String(st.served), 'customers', 'users'], ['+' + (st.coins + goal), 'coins', 'coin'], [String(st.best), 'best combo', 'flame']],
    lines,
    // NAV-01: Play again (another day), Home; the shop is the smaller choice above; with no game time left, Next goes to Learn
    btns: NAV.end3({ again: time ? 'snagain' : '', next: time ? '' : 'snlearn', home: 'snmenu', extra: UI.btn('Shop', { icon: 'bag', id: 'snendshop' }) }) });
  if (S.voice) say(`The ${['stand', 'cart', 'café', 'diner'][snStage(r)]} is closed! You served ${st.served} customers. Well done, ${S.name || 'friend'}!`);
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#snagain')) o.querySelector('#snagain').onclick = () => go(() => {
    if (ptLeft() <= 0) return snMenu();
    snDay();
  });
  if (o.querySelector('#snlearn')) o.querySelector('#snlearn').onclick = () => go(() => learnHub());
  o.querySelector('#snendshop').onclick = () => go(() => snShop());
  o.querySelector('#snmenu').onclick = () => go(() => home());
}

// G-MOVES: the chef's taste test. Its record (done once per test): a win adds a crown and pays SN_CHEF_PAY; not won makes the next test easier.
function snChefDone(st, won) {
  const r = snS(), rec = (r.bs[st.place] = r.bs[st.place] || { n: 0, w: 0 }), first = won && !rec.w;
  if (won) rec.w++;
  else rec.n = Math.min(999, rec.n + 1);
  st.chefRec = 1;
  const pay = won ? SN_CHEF_PAY[first ? 0 : 1] : 0;
  r.coins += pay;
  save();
  return { first, pay };
}
function snChefMenu() {
  const r = snS(), pl = SN_PLACES.find(p => p.id === r.place), ch = SN_CHEF[pl.id] || SN_CHEF.park, rec = snChefRec(pl.id, r);
  GH.boss({ id: 'snack', key: `${pl.name}: taste test`, name: snChefName(pl.id), kind: ch[1], hat: 'chef', line: 'Can you make my five snacks?',
    goal: `Get ${SN_CHEF_WIN} of ${SN_CHEF_SIZE.length} snacks right the first time.`, prize: `Win: plus ${SN_CHEF_PAY[0]} coins the first time and a crown.`,
    won: !!rec.w, tries: snNum(rec.n, 0, 999), easier: 'The snacks get a little smaller each time you try.', go: 'Start the taste test',
    start: () => snDay({ chef: true }), back: () => snMenu() });
}
function snChefEnd() {
  const st = SN.st, pl = SN.pl, ch = SN_CHEF[pl.id] || SN_CHEF.park, name = snChefName(pl.id), won = st.right >= SN_CHEF_WIN;
  const res = snChefDone(st, won), r = snS();
  snStop();
  const lines = won ? [['crown', res.first ? `A crown for ${esc(pl.name)}! Plus ${res.pay} coins.` : `You passed again! Plus ${res.pay} coins.`]] :
    [['heart', `${st.right} of ${st.n} right the first time. Nothing is lost!`], ['go', `Next time ${esc(name)} asks for smaller snacks.`]];
  if (st.starServes) lines.push(['star', `${st.starServes} star ${st.starServes == 1 ? 'serve' : 'serves'}!`]);
  const time = ptLeft() > 0;
  const o = GH.end('snack', { win: won, title: won ? `You passed the taste test!` : `So close!`, stars: won ? snStarsFor(st.right, st.n) : null,
    pic: `<div class="sn-epic">${GH.faceSVG(ch[1], 'chef', 'r')}</div>`,
    stats: [[`${st.right}/${st.n}`, 'right first time', 'check'], ['+' + (st.coins + res.pay), 'coins', 'coin']], lines,
    btns: NAV.end3({ again: time ? 'snagain' : '', next: time ? '' : 'snlearn', home: 'snmenu' }) });
  if (S.voice) say(won ? `${name} says: Delicious! You passed!` : `${name} says: So close! Try again!`);
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#snagain')) o.querySelector('#snagain').onclick = () => go(() => (ptLeft() > 0 ? snDay({ chef: true }) : snMenu()));
  if (o.querySelector('#snlearn')) o.querySelector('#snlearn').onclick = () => go(() => learnHub());
  o.querySelector('#snmenu').onclick = () => go(() => home());
  return r;
}

// The Game Room card (59-game-hub.js shows it after the games file's games)
GH.reg({
  id: 'snack', btn: 'gsnack', name: 'Snack Stand', icon: 'food', p: 'bt', sky: ['sky-1', 'sky'], art: () => snHubArt(),
  sub: () => {
    const r = snPeek(), n = snStarsAll(r);
    return r.days ? `<span>${ico('star', 18)}<b>${n}</b> of ${SN_MAXSTARS} stars</span><span>${ico('coin', 18, 'ic-coin')}<b>${snNum(r.coins, 0, 1e7)}</b> coins</span>`
      : '<span>Make snacks for animal customers</span>';
  },
  open: () => snMenu(), tapToPlay: '#snopen', saved: 'Your coins are saved.',
});
/* ---------- Sky Hop: bounce your pet through short obstacle courses in the clouds (G-04b, G-04b2; CSS src/css/49-game-skyhop.css) ----------
   An original Whistlestop game (docs/GAMES_RESEARCH.md, "Game B"). Both files go into games2.<VER>.js (tools/build.py PARTS) and
   load after games.<VER>.js, so GH.reg, the gh* drawing helpers and Star Rally's colour helpers (rlCol, rlRes, rlRidge) are there.

   How it plays
   - The hero is the child's own drawn pet (the pet rig, 17-pets-svg.js, wearing its hat and toy and a Sky Hop costume), drawn once
     into a picture. It bounces along puffy cloud paths to a checkered flag and looks for 3 stars hidden off the main path.
   - One-touch (the default up to 2nd grade): the pet runs by itself; tap anywhere to hop; hold to float down slowly; from
     Windy Peaks on, a tap in the air is a second hop. Free move (the default from 3rd grade; a switch on the menu): left and
     right buttons and a jump button; a short press is a small hop, a long press a big one; go back for a missed star.
   - Kind timing: a hop still works a moment after running off an edge, and a tap just before landing counts.
   - Season 1: 24 courses in four worlds (Cloud Meadow, Windy Peaks, Starry Night, Rainbow Bridge), each adding one thing:
     flower springs, wind (gusts and updrafts), moving kite clouds, switches that open gates. Season 2 (G-04b2, R-03 K1): 24 remix
     courses in four more worlds (Sunset Isles: clouds that crumble; Whirly Heights: clouds that go round; Aurora Night: keys and
     doors; Star Castle: all of it together). All 48 courses open in order, one after the other.
   - Goals: 3 stars a course, time medals (fixed targets), a ghost of your own best run to race, a "Next goal" line on the menu,
     "Today's twist" (a course and one special rule picked from the date: the same all day, another tomorrow; 2 bonus stars the
     first time a day; nothing lost on a missed day, no streaks), and costumes for the pet bought with stars (a fixed list).
   - No lives, no game over: a fall puts the pet back on the last cloud checkpoint in a second; after 3 falls from the same
     checkpoint a friendly helper balloon offers a lift to the next one (the child can say no). Friendly puffs only bounce the
     pet back a little. Nobody else's times.
   - Nothing changes while the app is closed, nothing is random, no streaks, no ads.

   Code: worlds and courses (a short text format, hopBuild), the simulation (hopNew, hopStep, hopHelp, hopClone: no DOM, fixed
   1/60 s step, deterministic; the tests play every course with bots), the ghost (hopRec, hopGhostIn, hopGhostAt), today's twist
   (hopDaily), the drawings (SVG in the --a-* roles, object-art style DESIGN_SYSTEM 6.5, made once into canvases with the colours
   read from the tokens), the 2.5D canvas renderer (R-03 4.3: the far layers composed into one backdrop picture, each nearer layer
   cached at its own band height and faded toward the sky, sprites for every particle, adaptive render scale), the music and
   the screens.
   Game time: exactly like the other games (ptLeft() before a course, gtStart while it runs, held by the pause sheet, the shared
   time-up card). view() stops the course through hopStop().
   Save: S.hop (created when the game is first opened; old saves load unchanged), read field by field by hopS():
   {runs, best: {course: ms}, stars: {course: 0-7 bits}, medal: {course: 0-3}, mode, world, trail, cur,
    G-04b2: ghost: {course: text}, own: {costume: 1}, wear, spent, bonus, day: {k, c, tw, done}}. */

const HOP_DEV = { fast: 1 }; // test hook (smoke): the course runs this many times faster

/* ---- physics (units: tiles; y goes up; seconds) ---- */
const HOP_DT = 1 / 60;
const HOP_P = {
  G: 38, // gravity
  RUN: 5, // one-touch: the speed the pet runs by itself
  FREE: 6.2, // free move: top speed
  // HERO-HOP-PLAY (owner decision 2026-12-01, "hold to hop higher"): a press starts a hop at J0 (a tap: about 0.8 tiles high, 2 long);
  // while it is held, for up to HOLD s on the way up, gravity is GH of itself (held all the way: about 2.5 high, 4.2 long; longer
  // adds nothing). The second hop (from Windy Peaks) starts at J2 the same way. Holding no longer floats the pet down.
  J0: 8, J2: 7, HOLD: .36, GH: .25,
  BNC: [9, 19.5], // HERO-HOP-PLAY: a bouncy cloud throws the pet up this fast: a small bounce, or a big one with a press as it lands
  SQ: .14, // (it squashes this long first: a press then, or just before, or holding, makes the big bounce)
  SPRING: 20, // a flower spring (about 5 tiles high)
  FALL: -20,
  COY: 0.12, // a hop still works this long after running off an edge
  BUF: 0.16, // a tap this long before landing still counts
  PW: 0.8, // the pet's box
  PH: 1.2,
  LIFT: 60, // an updraft pushes up this hard
  KILL: -5, // below this the pet has fallen
};

/* ---- worlds and courses ----
   A course is a list of tokens read left to right with a cursor x and a ground height h:
     F<n> a cloud floor n tiles wide      B<n> a bridge (wood; a rainbow in Rainbow Bridge)   G<n> a gap of n tiles
     U<n> / D<n> the next floor is n higher / lower   S a 1-tile floor with a flower spring
     H<w>,<a> a kite cloud w wide that glides a tiles to and fro (fills w+a)   V<w>,<a> one that rises a tiles and back (fills w)
     W<n>,<s> wind over the next n tiles (s tiles a second; minus blows against you)   L<n>,<t> an updraft over the next n tiles, t high
     P<dx>,<dy> a friendly puff   K a 2-tile floor with a switch   X a 1-tile floor with a gate (opened by the last switch)
     R the place a closed gate bounces you back to   *<dx>,<dy> a hidden star   f<w>,<dx>,<dy> a side cloud
     o<n> a row of n sparkles   C a checkpoint (more are added every ~36 tiles)   E the end: a floor with the flag
     G-04b2: Q<n> a cloud floor that crumbles a moment after the pet lands on it and comes back later
     O<w>,<r> a cloud w wide that goes round a circle of radius r (fills w+2r)   Y<dx>,<dy> a key (opens the next door)
     Z a 1-tile floor with a door (opened by the key before it; a closed door bounces you back like a gate)
     HERO-HOP-PLAY: J<n> a bouncy cloud (it bounces the pet up; a press as it lands bounces it high)
     N<n>,<s>,<ph> a blinking cloud: there for HOP_BLINK of every s seconds (from ph of the way into its beat), then gone
   Phrases (HOP_PH) are named bits of course; a course's plan is phrase names and plain tokens. */
// sky: the menu's two --sc-* colours; grad: the course sky from the top to the horizon (roles or sc- tokens); cloud: [base, shade, deep]
const HOP_WORLDS = [
  { id: 'meadow', name: 'Cloud Meadow', sky: ['sky-1', 'sky'], grad: ['b1', 'sc-sky', 'sc-sky-1'], cloud: ['w', 'w2', 'w3'], dj: false, adds: 'Flower springs' },
  { id: 'peaks', name: 'Windy Peaks', sky: ['blue', 'sky-1'], grad: ['b1', 'sc-blue-2', 'sc-sea-1'], cloud: ['w', 'c1', 'c'], dj: true, adds: 'Wind and a second hop' },
  { id: 'night', name: 'Starry Night', sky: ['night', 'night-1'], grad: ['sc-night', 'v2', 'sc-night-1'], cloud: ['v1', 'v', 'v2'], dj: true, adds: 'Kite clouds that move' },
  { id: 'rainbow', name: 'Rainbow Bridge', sky: ['candy-1', 'candy'], grad: ['p1', 'sc-candy', 'sc-candy-1'], cloud: ['w', 'p1', 'p'], dj: true, adds: 'Switches and gates' },
  // season 2 (G-04b2): remixes of the first four, each with one new thing
  { id: 'sunset', name: 'Sunset Isles', sky: ['dusk', 'peach'], grad: ['o1', 'sc-dusk', 'sc-sun'], cloud: ['m1', 'p1', 'p'], dj: true, adds: 'Clouds that crumble', s2: 1 },
  { id: 'whirl', name: 'Whirly Heights', sky: ['sea', 'blue'], grad: ['c', 'c1', 'sc-sea-1'], cloud: ['w', 'w2', 'c1'], dj: true, adds: 'Clouds that go round', s2: 1 },
  { id: 'aurora', name: 'Aurora Night', sky: ['night', 'mint-2'], grad: ['sc-night', 'b3', 'c3'], cloud: ['c1', 'c', 'c2'], dj: true, adds: 'Keys and doors', s2: 1 },
  { id: 'castle', name: 'Star Castle', sky: ['lilac', 'candy'], grad: ['v1', 'sc-lilac-2', 'sc-candy'], cloud: ['w', 'v1', 'v'], dj: true, adds: 'All the tricks together', s2: 1 },
];
const HOP_SEASONS = [[0, 'Season 1: Sky Trip'], [4, 'Season 2: Sky Remix']]; // [first world, title]
// HERO-HOP-PLAY (owner decision 2026-12-01): the phrases ask for a choice of hop now: a 2-tile gap or stones a tap, a step up or a
// 3-tile gap a longer press, a 4-tile gap, a ledge or a puff a big hop, a 6-tile gap (dbl) a big hop and a big second hop; the hidden
// things (gems) sit on the riskier hops: high over a wide gap, low on a ledge in a gap, up a second hop
const HOP_PH = {
  // Cloud Meadow
  gap: 'F6 G2 F5', gap3: 'F5 G3 F4', up: 'F4 U1 F5', down: 'F4 D1 F5', step: 'F4 U1 F4 U1 F5 D2 F5',
  stones: 'F3 G2 F2 G2 F2 G2 F4', hole: 'F5 G2 F3 G4 F5', puff: 'F3 P3,.5 F7', puffs: 'F3 P2,.5 F6 P4,.5 F6',
  spring: 'F4 S G2 U3 F5 D3 F4', springg: 'F4 S G4 F5', ledge: 'F4 U2 F5 D2 F4',
  row: 'o5 F7', bridge: 'F3 B6 F4', ups: 'F3 U1 F3 U1 F3 D1 F3 D1 F4', gapB: 'F5 G4 F5', mix: 'F4 G2 F2 G4 F3 G2 F4',
  starHigh: 'F5 G4 *-2,3.4 F5', starLow: 'F5 f3,.8,-2 *2.3,-1.2 G4 F6', starNook: 'F4 f3,1.5,2 *2.8,3 F6',
  starArc: 'F5 G3 *-1.5,3.2 F5', starSpring: 'F3 S f3,2,5 *3.5,6 F7',
  // Windy Peaks (HERO-HOP-PLAY: and bouncy clouds; bnc0 is the gentle first one)
  wind: 'W12,-2 F12', gust: 'W8,2.5 F4 G4 F5', lift: 'F4 L7,6 G7 F5', liftHi: 'F4 L6,7 G6 U3 F5 D3', dbl: 'F4 G5 F5',
  dblUp: 'F4 U3 F5 D3', windGap: 'W10,-1.5 F4 G3 F5', starLift: 'F4 L6,8 *3,7 G6 F5', starDbl: 'F5 *2.5,4.2 F4',
  bnc0: 'F4 J4 F5', bnc: 'F3 J3 U3 F5 D3 F4', bncGap: 'F3 J2 G3 F4', starBnc: 'F3 J3 *1.6,4.2 F5',
  // Starry Night (HERO-HOP-PLAY: kite0, the gentle first kite cloud)
  kite: 'F4 H3,4 F5', kite0: 'F4 H3,1.5 F5', kiteV: 'F4 V3,3 G1 U3 F5 D3', kites: 'F4 H3,3 F2 H3,3 F5', kiteHi: 'F4 V3,4 G1 U4 F6 D4',
  starKite: 'F4 V3,5 *1.5,7.2 G1 F5', starKiteH: 'F4 H3,5 *4,4 F5',
  // Rainbow Bridge
  // (HERO-HOP-PLAY: the switch's cloud is a tile wider, for the new hop)
  gate: 'F3 R F3 U1 F1 K D1 F2 X F5', gateHi: 'F3 R F2 U2 F1 K D2 F2 X F5', gateLow: 'F3 R F2 G2 U1 F1 K D1 F2 X F5',
  rbow: 'F3 B7 F4', starGate: 'F3 R F2 U2 F1 K *1,2.5 D2 F2 X F5',
  // HERO-HOP-PLAY: blinking clouds (blink0 the gentle first one: a slow beat over small gaps)
  blink0: 'F4 G1 N4,5,0 G1 F5', blink: 'F4 G2 N3,3.4,.3 G2 F4', blinks: 'F3 G2 N2,3,0 G2 N2,3,.5 G2 F4', starBlink: 'F4 G2 N3,3.4,.6 *1.5,3 G2 F4',
  // Sunset Isles: clouds that crumble a moment after you land on them (and come back)
  crumble: 'F4 G1 Q3 G2 F5', crumbles: 'F4 G1 Q2 G2 Q2 G2 F5', crumbleUp: 'F4 G1 U1 Q3 G2 D1 F5', crumbleRow: 'F3 G2 Q3 G2 Q3 G2 Q3 G2 F5',
  crumbleSpr: 'F4 S G2 U3 Q4 D3 G1 F4', starCrumble: 'F4 G1 Q2 *1,3.6 G2 F5', starCrumbleLow: 'F4 G1 Q2 f2,1.5,-2.6 *2.6,-1.6 G3 F5',
  // Whirly Heights: clouds that go round in a circle
  circ: 'F4 O3,2 F5', circHi: 'F4 O3,2 U2 F4 D2 F4', circs: 'F4 O3,1.5 F3 O3,1.5 F5', circWind: 'W10,2 F4 O3,1.5 F5',
  starCirc: 'F4 *4.5,4.8 O3,2.5 F5',
  // Aurora Night: a key opens the next door (R marks where a closed door bounces you back to)
  door: 'F3 R F3 Y-1.5,1 F2 Z F5', doorHi: 'F3 R F2 U2 F3 Y-1.5,1.2 D2 F2 Z F5', doorJump: 'F3 R F3 Y-1,3 F2 Z F5',
  doorGap: 'F3 R F2 G2 F3 Y-1.5,1 G2 F2 Z F5', starDoor: 'F3 R F3 Y-1.5,1 F2 *1,3.6 Z F5',
};
// [id, name, world, gold target in seconds (the one-touch bot of tools/test.js with no falls, plus 3 s), plan]
const HOP_COURSES = [
  ['m1', 'First Hops', 0, 48, 'F8 starHigh gap row stones up down gap starNook gap3 puff gap row bridge starArc up down hole E'],
  ['m2', 'Puffy Path', 0, 48, 'F8 starArc gap puff hole row stones up down gapB puffs gap bridge step starLow gap starHigh E'],
  ['m3', 'Spring Garden', 0, 46, 'F8 spring gap puff springg row starSpring mix step stones spring puffs starArc hole starHigh E'],
  ['m4', 'Sunny Steps', 0, 45, 'F8 springg ups gap3 starNook step puff gapB stones row ledge starLow hole mix starSpring E'],
  ['m5', 'Daisy Drops', 0, 53, 'F8 springg stones puffs ledge starHigh gap3 hole mix row ups starLow step gapB springg puff starSpring E'],
  ['m6', 'Meadow Run', 0, 56, 'F8 spring hole puffs stones ups starSpring gap3 mix ledge row starLow step gapB spring hole gap3 starNook E'],
  ['p1', 'Breezy Start', 1, 50, 'F8 wind bnc0 dbl gap3 row lift starDbl up gust down stones starLift bnc dbl starHigh lift gust dbl E'],
  ['p2', 'Updraft Hill', 1, 51, 'F8 lift dblUp windGap starLift bnc liftHi row gust dbl starDbl bncGap lift spring starHigh lift gust dbl E'],
  ['p3', 'Gusty Gaps', 1, 53, 'F8 gust windGap dbl lift starDbl puffs liftHi bnc hole springg starLift dblUp gust starBnc lift gust dbl E'],
  ['p4', 'Kite Valley', 1, 57, 'F8 windGap liftHi dbl starDbl gust bncGap lift bnc dblUp starLift wind spring hole liftHi starHigh lift gust dbl E'],
  ['p5', 'Peak Path', 1, 57, 'F8 dblUp gust lift starLift ledge windGap dbl bnc liftHi starDbl bncGap wind gap3 lift dblUp starBnc lift gust dbl E'],
  ['p6', 'Top of the Wind', 1, 57, 'F8 liftHi gust dbl windGap starDbl lift bnc bncGap starLift dblUp wind springg liftHi gust dbl starHigh lift gust dbl E'],
  ['n1', 'Moonlight Kites', 2, 55, 'F8 kite0 gap3 row kiteV starKite dbl puff kites lift starKiteH stones kiteHi starDbl kite lift kiteV dbl E'],
  ['n2', 'Lantern Lane', 2, 58, 'F8 kiteV kite starKiteH dbl lift puffs kites spring starKite gust kiteHi stones starDbl kite lift kiteV dbl E'],
  ['n3', 'Owl Hollow', 2, 56, 'F8 kites dblUp kiteV starKite windGap kite puff liftHi starKiteH kiteHi dbl springg starLift kite lift kiteV dbl E'],
  ['n4', 'Star Steps', 2, 59, 'F8 kiteHi kite starDbl gust kiteV lift kites starKite puffs dbl kiteV starKiteH springg kite kite lift kiteV dbl E'],
  ['n5', 'Comet Climb', 2, 63, 'F8 kiteV liftHi kites starKiteH dblUp kite gust starKite kiteHi puff lift kites starLift dbl kiteV kite lift kiteV dbl E'],
  ['n6', 'Night Sky High', 2, 61, 'F8 kites kiteHi starKite windGap kiteV dbl starKiteH liftHi kite puffs kiteHi gust kites starDbl kite lift kiteV dbl E'],
  ['r1', 'Rainbow Start', 3, 59, 'F8 gate blink0 rbow gap3 row starGate dbl kite lift gate starHigh blink rbow gateHi starDbl kite liftHi rbow E'],
  ['r2', 'Candy Gates', 3, 62, 'F8 gate kite rbow starGate lift gateLow blink dblUp starKite gateHi wind kites starDbl gate kite liftHi gateLow rbow E'],
  ['r3', 'Bridge of Colours', 3, 66, 'F8 gateHi rbow kiteV starGate liftHi gate dbl blinks starLift rbow kites gateLow kiteHi starKiteH gate kite liftHi gateLow rbow E'],
  ['r4', 'Twisty Rainbow', 3, 64, 'F8 gateLow kites starGate windGap gate liftHi rbow starKite kiteV gateHi dbl blinks springg starBlink gate kite liftHi gateLow rbow E'],
  ['r5', 'Sky Castle Road', 3, 64, 'F8 gateHi liftHi kites starGate gust gate kiteV dblUp starKiteH rbow gateLow kiteHi blink starLift gate kite liftHi gateLow rbow E'],
  ['r6', 'Over the Rainbow', 3, 66, 'F8 gate kiteHi starGate liftHi gateLow kites dblUp starKite rbow gateHi kiteV gust blinks lift starBlink gate kite liftHi gateLow rbow E'],
  // season 2: remixes of the season 1 bits with one new thing per world
  ['q1', 'Golden Hour', 4, 48, 'F8 crumble gap3 row starHigh crumbles spring dbl starCrumble puff crumbleUp bridge starArc crumble hole dbl E'],
  ['q2', 'Crumbly Clouds', 4, 46, 'F8 crumbles stones starCrumble springg crumbleUp dbl puffs starLow crumbleRow gap3 spring starSpring crumble E'],
  ['q3', 'Peach Puffs', 4, 46, 'F8 puffs crumble starDbl crumbleSpr hole crumbles starCrumbleLow puff crumbleUp step dbl starHigh crumbleRow E'],
  ['q4', 'Sunset Springs', 4, 45, 'F8 crumbleSpr springg starSpring crumbles lift dbl crumbleUp starCrumble gust crumbleRow spring starNook crumble E'],
  ['q5', 'Amber Arches', 4, 50, 'F8 crumbleRow wind starCrumbleLow kite crumbles liftHi dbl starCrumble crumbleSpr kiteV puffs starDbl crumbleUp crumble E'],
  ['q6', 'Last Light', 4, 53, 'F8 crumbleUp kites starCrumble crumbleRow gate dbl starCrumbleLow crumbleSpr liftHi crumbles starKite crumble windGap crumbleRow E'],
  ['t1', 'Round and Round', 5, 46, 'F8 circ gap3 row starCirc crumble dbl circWind lift starDbl circ spring puff starHigh circs E'],
  ['t2', 'Whirlwind Way', 5, 47, 'F8 circWind circ starCirc gust dbl crumbles circHi starLift lift circs windGap starDbl circ E'],
  ['t3', 'Twirl Top', 5, 46, 'F8 circHi liftHi starCirc circs crumbleUp dbl gust starDbl circWind kite puffs starLift circ E'],
  ['t4', 'Breezy Loop', 5, 44, 'F8 circs windGap starDbl circ crumbles liftHi starCirc circWind kiteV dbl starCrumble circHi E'],
  ['t5', 'Merry-Go-Cloud', 5, 48, 'F8 circ circHi starCirc crumbleRow circs dblUp starLift circWind kites gust starDbl circ crumble E'],
  ['t6', 'High Twirl', 5, 46, 'F8 circHi circWind starCirc liftHi circs crumbleSpr starKite gate circ dbl starDbl circs E'],
  ['a1', 'Key Keeper', 6, 45, 'F8 door gap3 row starDoor kite dbl doorHi lift starHigh crumble door circ starDbl doorGap E'],
  ['a2', 'Northern Lights', 6, 43, 'F8 doorHi kite starDoor crumbles door circ starKite doorJump lift dbl starDbl doorGap E'],
  ['a3', 'Lantern Lock', 6, 48, 'F8 doorJump kiteV starDoor circs doorGap crumbleUp starCirc door liftHi starDbl kites doorHi E'],
  ['a4', 'Shimmer Door', 6, 45, 'F8 doorGap circ starDoor kites doorHi crumbleRow starKite doorJump gust dbl starCrumble door E'],
  ['a5', 'Dream Door', 6, 43, 'F8 door crumbles starDoor kiteHi doorJump circWind starCirc doorGap liftHi starDbl kite doorHi E'],
  ['a6', 'Aurora Peak', 6, 47, 'F8 doorHi circHi starDoor kites doorGap crumbleSpr starKite doorJump circs starCrumble liftHi door E'],
  ['c1', 'Castle Gate', 7, 47, 'F8 gate crumble starGate circ door kite starDoor lift dbl gateLow starCirc crumbles doorHi E'],
  ['c2', 'Tower Hop', 7, 44, 'F8 doorHi gateHi starCrumble circs kiteV starGate crumbleUp door liftHi starDoor circ gate E'],
  ['c3', 'Moat Jump', 7, 48, 'F8 crumbleRow gate starCirc doorGap kites starDoor circHi gateLow crumbleSpr starKite door circ E'],
  ['c4', 'Royal Road', 7, 45, 'F8 circWind doorJump starGate crumbles kiteHi starCrumble gate circs doorHi starDoor liftHi gateLow E'],
  ['c5', 'Throne in the Clouds', 7, 48, 'F8 gateHi circHi starDoor crumbleSpr door kites starCirc doorGap gate crumbleUp starKite circs E'],
  ['c6', 'Star Castle Top', 7, 52, 'F8 doorGap gateLow starCirc crumbleRow circHi starDoor kiteHi gate doorJump starCrumble circWind gateHi crumbles door E'],
].map(([id, name, w, gold, plan], i) => ({ id, name, w, gold, plan, i }));
const HOP_BY = {};
for (const c of HOP_COURSES) HOP_BY[c.id] = c;

/* ---- building a course from its plan ---- */
const HOP_BUILT = {};
// HERO-HOP-PLAY: gv, the length variant (0 the base course, 1 3rd grade, 2 4th to 6th: hopPlanOf in 67d-hop-play.js adds the world's
// phrases; without that part every variant is the course's own plan)
const HOP_BLINK = .7; // a blinking cloud is there for this share of its beat (.6 before: owner decision 2026-12-03, smoother worlds)
function hopBuild(id, gv = 0) {
  const key = gv ? id + '~' + gv : id;
  if (HOP_BUILT[key]) return HOP_BUILT[key];
  const c = HOP_BY[id], W = HOP_WORLDS[c.w];
  const C = { id, c, W, gv, floors: [], movers: [], springs: [], puffs: [], winds: [], lifts: [], stars: [], spk: [], cps: [], pads: [], gates: [],
    keys: [], side: [], goal: null, L: 0, dj: W.dj };
  const plan = typeof hopPlanOf == 'function' ? hopPlanOf(c, gv) : c.plan;
  const toks = plan.split(/\s+/).flatMap(t => (HOP_PH[t] ? HOP_PH[t].split(' ') : [t]));
  let x = 0, h = 2, lastCp = 0, retry = null, pad = null, prevEnd = null;
  const floor = (n, kind) => {
    const f = { x0: x, x1: x + n, y: h, k: kind };
    C.floors.push(f);
    // a checkpoint at the start of a floor every ~36 tiles (none on the first, none on a cloud that crumbles, bounces or blinks)
    if (n >= 2 && kind == 'c' && x - lastCp >= 36 && C.cps.length) {
      C.cps.push({ x: x + 1.2, y: h });
      lastCp = x;
    }
    // sparkles arc over the jump from the floor before (a hint where to hop)
    if (prevEnd && x - prevEnd.x >= 2) {
      const a = prevEnd.x, b = x, top = Math.max(prevEnd.y, h) + 1.6 + (b - a) * .12;
      for (let k = 1; k <= 3; k++) {
        const t = k / 4, px = a + (b - a) * t;
        C.spk.push({ x: px, y: prevEnd.y + (h - prevEnd.y) * t + (top - Math.max(prevEnd.y, h)) * 4 * t * (1 - t) + 1 });
      }
    }
    x += n;
    prevEnd = { x, y: h };
    return f;
  };
  C.cps.push({ x: 2, y: h });
  for (const t of toks) {
    const k = t[0], a = t.slice(1).split(',').map(Number), n = a[0] || 0;
    if (k == 'F') floor(n, 'c');
    else if (k == 'B') floor(n, 'b');
    else if (k == 'Q') floor(n, 'q');
    else if (k == 'J') floor(n, 'j');
    else if (k == 'N') Object.assign(floor(n, 'k'), { bp: a[1] || 3, ph: a[2] || 0 });
    else if (k == 'G') x += n;
    else if (k == 'U') h += n;
    else if (k == 'D') h -= n;
    else if (k == 'S') {
      floor(1, 'c');
      C.springs.push({ x: x - .5, y: h });
    } else if (k == 'H') {
      C.movers.push({ x: x, y: h, w: n, ax: a[1], ay: 0, T: 1.6 + a[1] * .45 });
      x += n + a[1];
      prevEnd = null;
    } else if (k == 'V') {
      C.movers.push({ x: x, y: h, w: n, ax: 0, ay: a[1], T: 1.6 + a[1] * .45 });
      x += n;
      prevEnd = null;
    } else if (k == 'O') {
      C.movers.push({ x: x, y: h, w: n, ax: 0, ay: 0, r: a[1], T: 3 + a[1] * .8 });
      x += n + 2 * a[1];
      prevEnd = null;
    } else if (k == 'W') C.winds.push({ x0: x, x1: x + n, s: a[1] });
    else if (k == 'L') C.lifts.push({ x0: x, x1: x + n, y0: h - 7, y1: h + a[1] });
    else if (k == 'P') C.puffs.push({ x: x + n, y: h + a[1] });
    else if (k == 'K') {
      floor(2, 'c');
      pad = { x0: x - 1.6, x1: x - .4, y: h, g: C.gates.length };
      C.pads.push(pad);
    } else if (k == 'Y') C.keys.push({ x: x + n, y: h + a[1], g: C.gates.length });
    else if (k == 'X' || k == 'Z') {
      floor(1, 'c');
      C.gates.push({ x0: x - .8, x1: x - .2, y0: h, y1: h + 3.2, back: retry || C.cps[C.cps.length - 1], door: k == 'Z' });
      retry = null;
    } else if (k == 'R') retry = { x: x - .6, y: h };
    else if (k == '*') C.stars.push({ x: x + n, y: h + a[1] });
    else if (k == 'f') C.side.push(C.floors[C.floors.push({ x0: x + a[1], x1: x + a[1] + n, y: h + a[2], k: 's' }) - 1]);
    else if (k == 'o') for (let i = 0; i < n; i++) C.spk.push({ x: x + .5 + i, y: h + 1 });
    else if (k == 'C') {
      C.cps.push({ x: x - 1, y: h });
      lastCp = x;
    } else if (k == 'E') {
      floor(9, 'c');
      C.goal = { x: x - 4, y: h };
    }
  }
  C.L = x;
  // HERO-HOP-PLAY: no little flag just before a puff (coming back there, the pet would have no run-up to hop over it)
  const nearPuff = q => C.puffs.some(f => f.x > q.x - 1 && f.x < q.x + 7);
  C.cps = C.cps.filter((q, i) => !i || !nearPuff(q));
  // and never more than 44 tiles between little flags (a balloon brings the pet back to one): fill a long stretch on a plain cloud
  for (let i = 1; i <= C.cps.length; i++) {
    const a = C.cps[i - 1].x, b = i < C.cps.length ? C.cps[i].x : C.goal ? C.goal.x : a;
    if (b - a <= 44) continue;
    let best = null;
    for (const f of C.floors) {
      const q = { x: f.x0 + 1.2, y: f.y };
      if (f.k == 'c' && f.x1 - f.x0 >= 2 && q.x > a + 16 && q.x < b - 8 && !nearPuff(q) && (!best || Math.abs(q.x - a - 34) < Math.abs(best.x - a - 34))) best = q;
    }
    if (best) C.cps.splice(i, 0, best);
  }
  // a floor next to a lower one reaches down to it (a step is a wall, not a ledge to walk under)
  for (const f of C.floors) {
    f.dep = 1.2;
    if (f.k != 's' && f.k != 'q' && f.k != 'k') for (const g of C.floors) if (g.k != 's' && g.k != 'q' && g.k != 'k' && (g.x1 == f.x0 || g.x0 == f.x1)) f.dep = Math.max(f.dep, f.y - g.y + 1.2);
  }
  // a floor a kite cloud starts next to: one-touch waits there for it; HERO-HOP-PLAY: and at the edge before a blinking cloud (f.nb)
  for (const f of C.floors) {
    f.open = f.k != 's' && !C.floors.some(g => g !== f && g.k != 's' && Math.abs(g.x0 - f.x1) < .01 && g.y <= f.y);
    f.mv = C.movers.findIndex(m => Math.abs(m.x - f.x1) < .01 && Math.abs(m.y - f.y) < .01);
    f.nb = C.floors.findIndex(g => g.k == 'k' && g !== f && g.x0 > f.x1 - .01 && g.x0 < f.x1 + 3 && Math.abs(g.y - f.y) < .01);
  }
  // a column index of the solid floors (collision looks only at the columns under the pet)
  C.col = [];
  for (let i = 0; i <= Math.ceil(x) + 2; i++) C.col.push([]);
  C.floors.forEach((f, j) => {
    for (let i = Math.max(0, Math.floor(f.x0) - 1); i <= Math.min(C.col.length - 1, Math.ceil(f.x1)); i++) C.col[i].push(j);
  });
  // and of the things near each column: kite clouds, springs, puffs, sparkles (the step looks only at these)
  C.near = C.col.map(() => ({ mv: [], sp: [], pf: [], sk: [] }));
  const put = (a, b, k, v) => {
    for (let i = Math.max(0, Math.floor(a) - 2); i <= Math.min(C.near.length - 1, Math.ceil(b) + 2); i++) C.near[i][k].push(v);
  };
  C.movers.forEach((m, j) => put(m.x, m.x + m.w + m.ax + 2 * (m.r || 0), 'mv', j));
  C.springs.forEach(q => put(q.x, q.x, 'sp', q));
  C.puffs.forEach(q => put(q.x, q.x, 'pf', q));
  C.spk.forEach((q, j) => put(q.x, q.x, 'sk', j));
  // HERO-HOP-PLAY: what to draw, by chunks of 8 tiles (a frame looks only at the chunks on the screen, so a longer course costs
  // nothing more a frame): per chunk the indices of the floors, kite clouds, springs, sparkles, gems, puffs, flags, winds and lifts
  C.vis = [];
  for (let i = 0; i <= Math.ceil(x / 8) + 1; i++) C.vis.push({ fl: [], mv: [], sp: [], sk: [], st: [], pf: [], cp: [], wd: [], lf: [], gt: [], pd: [], ky: [] });
  const vput = (a, b, k, v) => { for (let i = Math.max(0, Math.floor(a / 8)); i <= Math.min(C.vis.length - 1, Math.floor(b / 8)); i++) C.vis[i][k].push(v); };
  C.floors.forEach((f, j) => vput(f.x0, f.x1, 'fl', j));
  C.movers.forEach((m, j) => vput(m.x - 1, m.x + m.w + m.ax + 2 * (m.r || 0) + 2, 'mv', j));
  C.springs.forEach((q, j) => vput(q.x - 1, q.x + 1, 'sp', j));
  C.spk.forEach((q, j) => vput(q.x - 1, q.x + 1, 'sk', j));
  C.stars.forEach((q, j) => vput(q.x - 1, q.x + 1, 'st', j));
  C.puffs.forEach((q, j) => vput(q.x - 1, q.x + 1, 'pf', j));
  C.cps.forEach((q, j) => vput(q.x - 1, q.x + 1, 'cp', j));
  C.winds.forEach((q, j) => vput(q.x0, q.x1, 'wd', j));
  C.lifts.forEach((q, j) => vput(q.x0, q.x1, 'lf', j));
  C.gates.forEach((q, j) => vput(q.x0 - 1, q.x1 + 1, 'gt', j));
  C.pads.forEach((q, j) => vput(q.x0, q.x1, 'pd', j));
  C.keys.forEach((q, j) => vput(q.x - 1, q.x + 1, 'ky', j));
  return (HOP_BUILT[key] = C);
}

/* ---- the simulation (no DOM; the tests play whole courses) ---- */
// a kite cloud's place at time t (it glides with an easy-in-out to and fro)
function hopMover(m, t) {
  if (m.r) { // round and round: from its start over the top to the far side, then back underneath
    const a = 2 * Math.PI * t / m.T;
    return { x: m.x + m.r * (1 - Math.cos(a)), y: m.y + m.r * Math.sin(a) };
  }
  const u = .5 - Math.cos(2 * Math.PI * t / m.T) / 2;
  return { x: m.x + m.ax * u, y: m.y + m.ay * u };
}
const hopPuffY = (p, t) => p.y + Math.sin(t * 2.2 + p.x) * .3;
// a crumbling cloud shakes for CR_FALL s after the pet lands on it, is gone from CR_FALL to CR_BACK s, then it is back
const HOP_CR = { FALL: .7, BACK: 3.2 };
// today's twists (hopDaily): [id, name, what it does, physics: gravity x, hop speed x, run speed x]
const HOP_TW = [
  ['moon', 'Moon hops', 'Floaty hops today: your pet floats like on the moon!', .78, .883, 1],
  ['zoom', 'Zoomy shoes', 'Zoomy shoes today: your pet runs extra fast!', 1, 1, 1.2],
  ['spark', 'Sparkle hunt', 'Sparkle hunt today: catch lots of sparkles!', 1, 1, 1],
  ['lamp', 'Lantern night', 'Lantern night today: hop through the dark with a lantern!', 1, 1, 1],
];
const HOP_TWB = {};
for (const t of HOP_TW) HOP_TWB[t[0]] = t;
// o: {mode, tw, dash, boss; HERO-HOP-PLAY: as the help level 0-3, gv the length variant (a twist or a race plays the base course)}
function hopNew(id, o = {}) {
  const gv = o.tw || o.boss ? 0 : Math.max(0, Math.min(2, o.gv | 0));
  const C = hopBuild(id, gv), c0 = C.cps[0], tw = HOP_TWB[o.tw] || HOP_TW[2];
  const st = {
    C, id, gv, mode: o.mode == 'free' ? 'free' : 'one', t: 0, dj: C.dj, tw: HOP_TWB[o.tw] ? o.tw : '', gm: tw[3], jm: tw[4], sm: tw[5], crum: {},
    p: { x: c0.x, y: c0.y, vx: 0, vy: 0, gr: true, on: -1, jl: 0, coy: 0, buf: 0, ht: 0, sq: 0, big: 0, held: false, face: 1, kb: 0, hit: 0, dl: 0, dsh: 0 },
    lw: 0, cy: 0, aw: 1, ed: 1, fail: '', bal: null, fog: null,
    dash: !!o.dash, dashes: 0, boss: o.boss ? { w: o.boss.w, n: o.boss.n | 0, T: hopBossT(o.boss.w, o.boss.n), lost: false } : null, // G-MOVES
    cp: 0, cpF: C.cps.map(() => 0), falls: 0, bumps: 0, got: new Uint8Array(C.spk.length), spk: 0, stars: 0, gates: 0,
    wait: 'start', wt: .8, anim: null, offer: -1, helped: 0, done: false, ev: [],
  };
  if (typeof hopRules == 'function') hopRules(st, o);
  return st;
}
function hopClone(st) {
  const s = Object.assign({}, st);
  s.p = Object.assign({}, st.p);
  s.cpF = st.cpF.slice();
  s.got = st.got.slice();
  s.anim = st.anim && Object.assign({}, st.anim);
  s.crum = Object.assign({}, st.crum);
  s.boss = st.boss && Object.assign({}, st.boss);
  s.fog = st.fog && Object.assign({}, st.fog);
  s.ev = [];
  return s;
}
// a floor is there unless it is a crumbling cloud that has fallen (or, HERO-HOP-PLAY, a blinking cloud in its gone part of the beat)
const hopBlinkU = (f, t) => (t / f.bp + f.ph) % 1;
const hopThere = (st, j) => {
  const f = st.C.floors[j];
  if (f.k == 'k') return hopBlinkU(f, st.t) < HOP_BLINK;
  const t0 = st.crum[j];
  return t0 == null || st.t - t0 < HOP_CR.FALL || st.t - t0 >= HOP_CR.BACK;
};
// the surfaces under the pet: floors (solid) and kite clouds (land on top only)
function hopSupport(st, x, y, eps) {
  const C = st.C, P = HOP_P, l = x - P.PW / 2 + .06 - st.lw, r = x + P.PW / 2 - .06 + st.lw;
  for (const j of C.col[Math.max(0, Math.min(C.col.length - 1, Math.floor(x)))] || []) {
    const f = C.floors[j];
    if (hopThere(st, j) && r > f.x0 && l < f.x1 && Math.abs(y - f.y) <= eps) return j;
  }
  for (const j of hopNear(C, x).mv) {
    const m = C.movers[j], q = hopMover(m, st.t);
    if (r > q.x && l < q.x + m.w && Math.abs(y - q.y) <= eps) return 1000 + j;
  }
  return -1;
}
// HERO-HOP-PLAY: is the pet just over a bouncy cloud (falling onto it)?
function hopOverJ(st) {
  const C = st.C, p = st.p;
  for (const j of C.col[Math.max(0, Math.min(C.col.length - 1, Math.floor(p.x)))] || []) {
    const f = C.floors[j];
    if (f.k == 'j' && p.x + .34 > f.x0 && p.x - .34 < f.x1 && p.y >= f.y && p.y - f.y < 1.6) return true;
  }
  return false;
}
const hopNear = (C, x) => C.near[Math.max(0, Math.min(C.near.length - 1, Math.floor(x)))];
const hopIn = (z, x) => x >= z.x0 && x < z.x1;
// one fixed step. inp: {jump: held (one-touch: the screen or the Hop button), dir: -1 | 0 | 1 (free move)}
function hopStep(st, inp = {}) {
  if (st.done || st.fail || st.wait == 'offer') return;
  const C = st.C, P = HOP_P, p = st.p, dt = HOP_DT;
  const press = !!inp.jump && !p.held;
  p.held = !!inp.jump;
  if (!p.held) p.ht = 0; // HERO-HOP-PLAY: letting go ends the hold of a hop
  st.t += dt;
  if (st.fog && hopFogStep(st)) return; // HERO-HOP-PLAY: the sleepy fog rolls on (and ends the run when it reaches the pet)
  if (st.boss) st.boss.x = hopRivalX(st); // G-MOVES: the bird's place, once a step (the drawing reads it)
  if (st.boss && !st.boss.lost && st.boss.x >= C.goal.x) { // G-MOVES: the bird is at the flag (the race goes on)
    st.boss.lost = true;
    st.ev.push(['rival']);
  }
  // waits: falling (back on the checkpoint in a moment), bounced back by a gate, carried by the helper balloon, ready
  if (st.wait == 'fall') {
    if ((st.wt -= dt) > 0) return;
    const cp = C.cps[st.cp];
    Object.assign(p, { x: cp.x, y: cp.y, vx: 0, vy: 0, gr: true, on: -1, kb: 0, buf: 0, coy: 0, spr: false, dsh: 0 });
    if (st.fog) hopFogBack(st, cp.x);
    st.ev.push(['back']);
    if (st.bal == null && st.cpF[st.cp] >= 3 && st.cp < C.cps.length - 1) { // (a course run has its balloons instead)
      st.wait = 'offer';
      st.offer = st.cp;
      st.ev.push(['offer']);
    } else {
      st.wait = 'start';
      st.wt = .5;
    }
    return;
  }
  if (st.wait == 'back' || st.wait == 'lift') {
    const A = st.anim;
    A.t += dt;
    const u = Math.min(1, A.t / A.d), e = .5 - Math.cos(Math.PI * u) / 2;
    p.x = A.x0 + (A.x1 - A.x0) * e;
    p.y = A.y0 + (A.y1 - A.y0) * e + A.arc * Math.sin(Math.PI * u);
    p.vx = 0;
    p.vy = 0;
    if (u >= 1) {
      Object.assign(p, { x: A.x1, y: A.y1, gr: true, on: -1, kb: 0, buf: 0, spr: false });
      if (st.wait == 'lift') {
        st.cp = A.cp;
        st.ev.push(['cp', A.cp]);
      }
      st.anim = null;
      st.wait = 'start';
      st.wt = .4;
    }
    return;
  }
  if (st.wait == 'start' && (st.wt -= dt) <= 0) st.wait = null;
  // the kite cloud under the pet carries it
  if (p.gr && p.on >= 1000) {
    const m = C.movers[p.on - 1000], a = hopMover(m, st.t - dt), b = hopMover(m, st.t);
    p.x += b.x - a.x;
    p.y = b.y;
  }
  // horizontal: run by itself (one-touch) or follow the buttons (free move); wind adds to it
  let wind = 0;
  for (const z of C.winds) if (hopIn(z, p.x)) wind = z.s;
  // one-touch: the pet waits at the edge for a kite cloud to come, and stands on it while it carries it (it walks off by itself
  // onto a cloud that lines up, or the child hops off)
  const one = st.mode == 'one', ready = st.wait != 'start';
  let stay = false;
  if (one && p.gr && p.on >= 1000) stay = hopSupport(st, p.x + .7, p.y, .06) < 0 || hopSupport(st, p.x + .7, p.y, .06) >= 1000;
  else if (one && p.gr && p.on >= 0) {
    // HERO-HOP-PLAY: it always waits at the edge before a blinking cloud (hop on while it is there), and before a kite cloud with
    // less help (hop on as it comes); with Some or Most help (st.aw) it walks onto a kite cloud that lines up, as before
    const f = C.floors[p.on];
    if ((f.mv >= 0 || f.nb >= 0) && p.x + P.PW / 2 >= f.x1 - .05) {
      if (f.mv >= 0 && st.aw) {
        const m = C.movers[f.mv], q = hopMover(m, st.t);
        stay = q.x > f.x1 + .2 || Math.abs(q.y - f.y) > .12;
      } else stay = true;
    }
  }
  // HERO-HOP-PLAY: with help (st.ed) the pet slows down on the last tile before a gap: a little more time to hop
  let run = P.RUN * st.sm;
  if (one && st.ed < 1 && p.gr && p.on >= 0 && p.on < 1000) {
    const f = C.floors[p.on];
    if (f.open && f.x1 - p.x < 1.4) run *= st.ed;
  }
  const want = (one ? (ready && !stay ? run : 0) : (ready ? (inp.dir || 0) * P.FREE * st.sm : 0)) + (ready ? wind : 0);
  // G-MOVES: the Dash, in the air, once until the pet lands
  if (p.gr) p.dl = 1;
  if (inp.dash && st.dash && !p.gr && p.dl > 0 && ready && p.kb <= 0) {
    p.dl = 0;
    p.dsh = HOP_DASH_T;
    st.dashes++;
    st.ev.push(['dash']);
  }
  if (p.dsh > 0) {
    p.dsh -= dt;
    p.vx = HOP_DASH_V * (one ? 1 : p.face);
    p.vy = Math.max(p.vy, 0);
  } else if (p.kb > 0) p.kb -= dt;
  else {
    const acc = (one ? (p.gr ? 30 : 14) : (p.gr ? 45 : 26)) * dt;
    p.vx += Math.max(-acc, Math.min(acc, want - p.vx));
  }
  if (!one && inp.dir) p.face = inp.dir;
  // hops: on the ground, just after an edge (coyote time), or a second hop in the air; a press is remembered a moment
  if (press) p.buf = P.BUF;
  if (p.gr) p.jl = st.dj ? 1 : 0;
  // HERO-HOP-PLAY: on a bouncy cloud the pet squashes a moment, then it is thrown up (high with a press, or held)
  if (p.sq > 0) {
    if (p.buf > 0) p.big = 1;
    p.buf = 0;
    if (!(p.gr && p.on >= 0 && p.on < 1000 && C.floors[p.on].k == 'j')) p.sq = 0;
    else if ((p.sq -= dt) <= 0) {
      const big = p.big || p.held;
      p.sq = 0;
      p.vy = P.BNC[big ? 1 : 0] * st.jm;
      p.gr = false;
      p.on = -1;
      p.ht = 0;
      p.spr = true;
      st.ev.push(['bounce', big ? 1 : 0]);
    }
  }
  // HERO-HOP-PLAY: every hop starts small; holding it on the way up (p.ht) makes it higher and longer
  if (p.buf > 0 && ready) {
    if (p.gr || p.coy > 0) {
      p.vy = P.J0 * st.jm;
      p.gr = false;
      p.on = -1;
      p.coy = 0;
      p.buf = 0;
      p.ht = p.held ? P.HOLD : 0;
      p.spr = false;
      st.ev.push(['jump']);
    } else if (press && st.dj && p.jl > 0 && !(p.vy < 0 && hopOverJ(st))) { // (just over a bouncy cloud the press waits for it)
      p.vy = P.J2 * st.jm;
      p.jl--;
      p.buf = 0;
      p.ht = P.HOLD;
      p.spr = false;
      st.ev.push(['jump2']);
    }
  }
  p.buf = Math.max(0, p.buf - dt);
  p.coy = Math.max(0, p.coy - dt);
  // gravity (lighter while a hop is held on the way up), updrafts
  if (!p.gr && !(p.dsh > 0)) {
    const hold = p.held && p.ht > 0 && p.vy > 0;
    if (hold) p.ht -= dt;
    else p.ht = 0;
    p.vy -= P.G * st.gm * (hold ? P.GH : 1) * dt;
    for (const z of C.lifts) if (hopIn(z, p.x) && p.y > z.y0 && p.y < z.y1) p.vy = Math.min(7, p.vy + P.LIFT * dt);
    p.vy = Math.max(P.FALL, p.vy);
  }
  // move across, then stop at the side of a floor or a closed gate
  const ox = p.x;
  p.x += p.vx * dt;
  const solidHit = (x0, x1, y0, y1) => {
    if (p.y >= y1 - .05 || p.y + P.PH <= y0) return false;
    const l = p.x - P.PW / 2, r = p.x + P.PW / 2;
    if (r <= x0 || l >= x1) return false;
    if (ox <= x0 + .01 + P.PW / 2 && p.vx >= 0) p.x = x0 - P.PW / 2 - .001;
    else if (ox >= x1 - .01 - P.PW / 2) p.x = x1 + P.PW / 2 + .001;
    p.vx = 0;
    return true;
  };
  for (let i = Math.max(0, Math.floor(p.x) - 1); i <= Math.min(C.col.length - 1, Math.floor(p.x) + 1); i++) {
    for (const j of C.col[i]) {
      const f = C.floors[j];
      if (f.k != 's' && f.k != 'q' && f.k != 'k') solidHit(f.x0, f.x1, f.y - f.dep, f.y);
    }
  }
  C.gates.forEach((g, i) => {
    if (st.gates & (1 << i)) return;
    if (solidHit(g.x0, g.x1, g.y0, g.y1)) {
      // a closed gate: boing, back to before the switch
      st.bumps++;
      st.ev.push(['gate', i]);
      st.wait = 'back';
      st.anim = { t: 0, d: .8, x0: p.x, y0: p.y, x1: g.back.x, y1: g.back.y, arc: 2.5 };
    }
  });
  if (st.wait == 'back') return;
  // move up or down: land on a floor top or a kite cloud when falling onto it (from below you pass through)
  const oy = p.y;
  if (!p.gr) p.y += p.vy * dt;
  if (!p.gr && p.vy <= 0) {
    const l = p.x - P.PW / 2 + .06 - st.lw, r = p.x + P.PW / 2 - .06 + st.lw; // (help: the feet reach a little past an edge)
    let best = -1, by = -1e9;
    for (let i = Math.max(0, Math.floor(p.x) - 1); i <= Math.min(C.col.length - 1, Math.floor(p.x) + 1); i++) {
      for (const j of C.col[i]) {
        const f = C.floors[j];
        if (r > f.x0 && l < f.x1 && oy >= f.y - .001 && p.y <= f.y && f.y > by && hopThere(st, j)) {
          best = j;
          by = f.y;
        }
      }
    }
    for (const j of hopNear(C, p.x).mv) {
      const m = C.movers[j], q0 = hopMover(m, st.t - dt), q = hopMover(m, st.t);
      if (r > q.x && l < q.x + m.w && oy >= q0.y - .05 && p.y <= q.y + .02 && q.y > by) {
        best = 1000 + j;
        by = q.y;
      }
    }
    if (best >= 0) {
      p.y = by;
      p.vy = 0;
      p.gr = true;
      p.on = best;
      p.jl = st.dj ? 1 : 0;
      st.ev.push(['land']);
      // a flower spring: boing, way up
      for (const s of hopNear(C, p.x).sp) {
        if (best < 1000 && Math.abs(p.x - s.x) < .5 + P.PW / 2 - .1 && Math.abs(by - s.y) < .01) {
          p.vy = P.SPRING;
          p.gr = false;
          p.on = -1;
          p.spr = true;
          st.ev.push(['spring']);
          break;
        }
      }
    }
  } else if (p.gr) {
    // still standing on something? if not, start falling (with a moment of coyote time)
    const j = hopSupport(st, p.x, p.y, .04);
    if (j < 0) {
      p.gr = false;
      p.on = -1;
      p.coy = P.COY + st.cy;
      p.vy = Math.min(p.vy, 0);
    } else p.on = j;
  }
  // HERO-HOP-PLAY: landing or walking on a bouncy cloud starts its squash (a press just before counts)
  if (p.gr && p.on >= 0 && p.on < 1000 && C.floors[p.on].k == 'j' && !(p.sq > 0)) {
    p.sq = P.SQ;
    p.big = p.buf > 0 ? 1 : 0;
    p.buf = 0;
    st.ev.push(['squash']);
  }
  // a crumbling cloud starts to shake when the pet stands on it; a fallen one comes back after a while
  for (const j in st.crum) if (st.t - st.crum[j] >= HOP_CR.BACK) delete st.crum[j];
  if (p.gr && p.on >= 0 && p.on < 1000 && C.floors[p.on].k == 'q' && st.crum[p.on] == null) {
    st.crum[p.on] = st.t;
    st.ev.push(['crumble', p.on]);
  }
  // a spring under the pet when it walks onto it
  if (p.gr && p.on < 1000) {
    for (const s of hopNear(C, p.x).sp) {
      if (Math.abs(p.x - s.x) < .45 && Math.abs(p.y - s.y) < .01) {
        p.vy = P.SPRING;
        p.gr = false;
        p.on = -1;
        p.spr = true;
        st.ev.push(['spring']);
        break;
      }
    }
  }
  // friendly puffs bounce the pet back a little
  if (p.hit > 0) p.hit -= dt;
  else {
    for (const f of hopNear(C, p.x).pf) {
      const fy = hopPuffY(f, st.t), dx = Math.max(Math.abs(p.x - f.x) - P.PW / 2, 0), dy = Math.max(fy - (p.y + P.PH), p.y - fy, 0);
      if (dx * dx + dy * dy < .45 * .45) { // (HERO-HOP-PLAY: a little smaller, for the new hop)
        p.vx = -6 * (p.vx >= 0 ? 1 : -1); // (HERO-HOP-PLAY: a low bounce, back far enough for a run-up to hop over it)
        p.vy = 4;
        p.gr = false;
        p.on = -1;
        p.kb = .5;
        p.hit = .6;
        st.bumps++;
        st.ev.push(['puff']);
        break;
      }
    }
  }
  // sparkles, stars, switches, checkpoints, the flag
  const cx = p.x, cy = p.y + P.PH / 2, near = (q, r) => Math.abs(q.x - cx) < P.PW / 2 + r && Math.abs(q.y - cy) < P.PH / 2 + r;
  for (const i of hopNear(C, p.x).sk) {
    if (!st.got[i] && near(C.spk[i], .3)) {
      st.got[i] = 1;
      st.spk++;
      st.ev.push(['spk', st.spk]);
    }
  }
  C.stars.forEach((s, i) => {
    if (!(st.stars & (1 << i)) && near(s, .4)) {
      st.stars |= 1 << i;
      st.ev.push(['star', i]);
    }
  });
  for (const q of C.keys) {
    if (!(st.gates & (1 << q.g)) && near(q, .4)) {
      st.gates |= 1 << q.g;
      st.ev.push(['key', q.g]);
    }
  }
  if (p.gr) {
    for (const d of C.pads) {
      if (!(st.gates & (1 << d.g)) && p.x > d.x0 - .3 && p.x < d.x1 + .3 && Math.abs(p.y - d.y) < .01) {
        st.gates |= 1 << d.g;
        st.ev.push(['switch', d.g]);
      }
    }
  }
  if (st.cp < C.cps.length - 1 && p.x >= C.cps[st.cp + 1].x - .2 && p.gr) {
    st.cp++;
    st.ev.push(['cp', st.cp]);
    if (st.bal != null && st.bal < st.bal0) { // HERO-HOP-PLAY: a little flag gives back one balloon
      st.bal++;
      st.ev.push(['balup', st.bal]);
    }
  }
  if (C.goal && p.x >= C.goal.x && p.gr) {
    st.done = true;
    st.ev.push(['goal']);
    return;
  }
  // fell below the clouds: poof, back on the checkpoint
  if (p.y < P.KILL) {
    st.falls++;
    st.cpF[st.cp]++;
    // HERO-HOP-PLAY: a course run pays a balloon for the way back; with none left the run ends
    if (st.bal != null) {
      if (st.bal <= 0) {
        st.fail = 'fall';
        st.ev.push(['fall'], ['fail', 'fall']);
        return;
      }
      st.bal--;
      st.ev.push(['bal', st.bal]);
    }
    st.wait = 'fall';
    st.wt = .7;
    st.ev.push(['fall']);
  }
}
/* ---- G-MOVES (v188): a new move, the Dash, and a boss per world, the sky race ----
   Dash (opens when HOP_DASH_NEED courses are finished, the first world): a button (D or Shift on a keyboard). In the air, once
   until the pet lands again, the pet shoots ahead at HOP_DASH_V tiles a second for HOP_DASH_T s without falling, over a wide gap
   or ahead of a rival. No course needs it. The move card shows once on the menu (S.hop.mv = 1 once seen).
   Sky race (opens when the world's last course is finished): a friendly bird flies the world's last course at a steady pace and
   reaches the flag hopBossT(w, n) seconds after the start: a little quicker than a perfect one-touch run (gold - 3 s, the bot's
   time) on the first race, HOP_BOSS_EASE of that more for each race not won, up to HOP_BOSS_MAX. Reach the flag first to win;
   the bird first costs nothing. A win: stars to spend (more the first time) and a crown on the world. Twists, ghosts, medals and
   course records are not touched by a race. S.hop.bs {worldIndex: {n: races not won, w: wins}}. */
const HOP_DASH_NEED = 6, HOP_DASH_V = 11, HOP_DASH_T = .22;
const hopDashOpen = (r = hopPeek()) => hopDone(r) >= HOP_DASH_NEED;
// the rival of each world: [name, face, goggles colour, line]
const HOP_BOSS = [['Breezy', 'bird', 'y', 'Race me to the flag!'], ['Gusty', 'owl', 'c', 'Whoosh! Catch me!'], ['Twinkle', 'bird', 'v', 'Race me under the stars!'],
  ['Rainbow', 'bird', 'p', 'Can you beat me over the bridge?'], ['Sunny', 'bird', 'o', 'Race me to the islands!'], ['Whirl', 'owl', 'g', 'Round and round, then race!'],
  ['Glow', 'bird', 'c', 'Race me in the lights!'], ['Captain Cloud', 'owl', 'r', 'The last race! Ready?']];
const HOP_BOSS_PACE = .96, HOP_BOSS_EASE = .1, HOP_BOSS_MAX = 8, HOP_BOSS_PAY = [3, 1];
const hopBossCourse = w => HOP_COURSES[w * 6 + 5];
const hopBossOpen = (w, r = hopPeek()) => w < HOP_BOSS.length && hopNum(hopObj(r.best)[hopBossCourse(w).id], 0, 36e5) > 0;
const hopBossRec = (w, r = hopPeek()) => hopObj(hopObj(r.bs)[String(w)]);
const hopBossT = (w, n) => (hopGold(hopBossCourse(w), 0) - 3) * (HOP_BOSS_PACE + HOP_BOSS_EASE * Math.min(HOP_BOSS_MAX, Math.max(0, n | 0)));
// where the bird is at time t: from the start to the flag in T seconds (after the 0.8 s start). Review fix (v186): once the races
// not won reach HOP_BOSS_MAX the bird may not pass the child: it stays HOP_BOSS_GAP tiles behind the furthest the pet has got
// (st.boss.px, which a fall never takes back), so it flies on at its pace until it catches up, then keeps just behind
const HOP_BOSS_GAP = 1.5;
const hopRivalX = (st, t = st.t) => {
  const C = st.C, B = st.boss, x0 = C.cps[0].x, x = x0 + (C.goal.x - x0) * Math.min(1, Math.max(0, t - .8) / B.T);
  if (B.n < HOP_BOSS_MAX) return x;
  B.px = Math.max(B.px || x0, st.p.x);
  return Math.min(x, Math.max(x0, Math.min(B.px - HOP_BOSS_GAP, C.goal.x - .5))); // (the pet can be past the flag's x before it lands there)
};
function hopBossMenu(w) {
  const B = HOP_BOSS[w], c = hopBossCourse(w), rec = hopBossRec(w, hopS());
  GH.boss({ id: 'hop', key: `${HOP_WORLDS[w].name}: sky race`, name: B[0], kind: B[1], hat: 'goggles', line: B[3], goal: `Reach the flag on ${c.name} before ${B[0]}.`,
    prize: `Win: ${HOP_BOSS_PAY[0]} stars to spend the first time and a crown.`, won: !!rec.w, tries: hopNum(rec.n, 0, 999),
    easier: `${B[0]} flies a little slower each time you try.`, go: `Race ${B[0]}!`, start: () => hopPlay(c.id, null, true), back: () => hopMenu(w) });
}
// the end of a sky race (won: first at the flag); quitting or game time running out counts as a race not won
function hopBossDone(st, won) {
  const r = hopS(), k = String(st.boss.w), rec = (r.bs[k] = r.bs[k] || { n: 0, w: 0 }), first = won && !rec.w;
  if (won) rec.w++;
  else rec.n = Math.min(999, rec.n + 1);
  const pay = won ? HOP_BOSS_PAY[first ? 0 : 1] : 0;
  r.bonus += pay;
  st.boss.done = 1;
  return { first, pay };
}
function hopBossEnd() {
  const st = HP.st, w = st.boss.w, B = HOP_BOSS[w], won = !st.boss.lost, res = hopBossDone(st, won), r = hopS();
  r.runs++;
  r.stars[HP.c.id] = (r.stars[HP.c.id] || 0) | st.stars;
  save();
  hopStop();
  const lines = won ? [['crown', res.first ? `A crown for ${esc(HOP_WORLDS[w].name)}! Plus ${res.pay} stars to spend.` : `You won again! Plus ${res.pay} star to spend.`]] :
    [['heart', `${esc(B[0])} got there first. Nothing is lost!`], ['go', `${esc(B[0])} will fly a little slower next time.`]];
  if (st.dashes) lines.push(['arrow-right', `${st.dashes} ${st.dashes == 1 ? 'dash' : 'dashes'}!`]);
  const time = ptLeft() > 0;
  const o = GH.end('hop', { win: won, title: won ? `You beat ${B[0]}!` : `${B[0]} won this time`, pic: `<div class="hp-epic">${GH.faceSVG(B[1], 'goggles', B[2])}</div>`,
    stats: [[hopTime(Math.round(st.t * 1000)), 'your time', 'timer'], won && st.t > st.boss.T + .8 ? ['2nd', `${B[0]}'s place`, 'go'] : [hopTime(Math.round((st.boss.T + .8) * 1000)), `${B[0]}'s time`, 'go'], [String(hopWallet(r)), 'stars to spend', 'star']], lines,
    btns: time ? NAV.end3({ again: 'hpagain', home: 'hpmenu' }) : NAV.end3({ next: 'hplearn', home: 'hpmenu' }) });
  if (S.voice) say(won ? `You beat ${B[0]}!` : `${B[0]} won this time. Try again!`);
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#hpagain')) o.querySelector('#hpagain').onclick = () => go(() => (ptLeft() > 0 ? hopPlay(HP_BOSSC, null, true) : hopMenu()));
  if (o.querySelector('#hplearn')) o.querySelector('#hplearn').onclick = () => go(() => learnHub());
  o.querySelector('#hpmenu').onclick = () => go(() => home());
}
let HP_BOSSC = ''; // the course of the last sky race (Play again)
// G-MOVES: the world's sky race on the menu (the bird's face, a crown once beaten, a lock until the world's last course is finished)
function hopBossCard(w, r) {
  const B = HOP_BOSS[w], ok = hopBossOpen(w, r), rec = hopBossRec(w, r);
  return `<button class="hp-boss${ok ? '' : ' lock'}" id="hpboss" aria-label="${esc(ok ? `Sky race: race ${B[0]}${rec.w ? ', you won' : ''}` : `Sky race with ${B[0]}: locked`)}">` +
    `<span class="hp-bface">${GH.faceSVG(B[1], 'goggles', B[2])}</span><span class="hp-bt"><b>Sky race: ${esc(B[0])}</b><small>${ok ? (rec.w ? 'You won! Race again any time.' :
      esc(B[3])) : `Finish ${esc(hopBossCourse(w).name)} first.`}</small></span>${ico(!ok ? 'lock' : rec.w ? 'crown' : 'play', 32)}</button>`;
}
// the helper balloon: yes carries the pet to the next checkpoint; no plays on (it asks again after 3 more falls)
function hopHelp(st, yes) {
  if (st.wait != 'offer') return;
  const C = st.C, p = st.p;
  st.cpF[st.cp] = 0;
  st.offer = -1;
  if (!yes) {
    st.wait = 'start';
    st.wt = .5;
    return;
  }
  const to = C.cps[st.cp + 1];
  st.helped++;
  st.wait = 'lift';
  st.anim = { t: 0, d: Math.max(2, Math.hypot(to.x - p.x, to.y - p.y) / 7), x0: p.x, y0: p.y, x1: to.x, y1: to.y, arc: 3.5, cp: st.cp + 1 };
  st.ev.push(['lift']);
}
// medals: 3 gold, 2 silver, 1 bronze (any finish); targets per course
// HERO-HOP-PLAY: the gold time follows the course's length for the grade's variant (hopGoldOf, 67d-hop-play.js)
const hopGV = () => (typeof hopGvOf == 'function' ? hopGvOf() : 0);
const hopGold = (c, gv = hopGV()) => (typeof hopGoldOf == 'function' ? hopGoldOf(c, gv) : c.gold || 90);
const hopMedal = (c, sec, gv) => (sec <= hopGold(c, gv) ? 3 : sec <= Math.ceil(hopGold(c, gv) * 1.3) ? 2 : 1);

/* ---- the ghost: the pet's place every 0.2 s of the best run, two letters a sample (G-04b2) ----
   A sample is the move since the last one: across in 1/16 tile (-31..32), up in 1/8 tile; a bigger jump (a fall back to a flag,
   a balloon ride) is '.' and the place itself (x in 1/8 tile, 3 letters; y + 20 in 1/8 tile, 2 letters). The place is carried
   exactly (the next move makes up for rounding), so the ghost never drifts. At most HOP_GMAX letters (about 160 s). */
const HOP_G64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', HOP_GMAX = 1600;
const hopG = (v, n) => { let s = ''; for (let i = 0; i < n; i++, v = Math.floor(v / 64)) s += HOP_G64[v % 64]; return s; };
const hopGv = (s, i, n) => { let v = 0; for (let k = n - 1; k >= 0; k--) { const d = HOP_G64.indexOf(s[i + k]); if (d < 0) return NaN; v = v * 64 + d; } return v; };
function hopRec(R, st) {
  if (R.k++ % 12) return;
  const p = st.p, qx = Math.round((p.x - R.x) * 16), qy = Math.round((p.y - R.y) * 8);
  if (R.s.length >= HOP_GMAX - 5) return;
  if (!R.s.length || Math.abs(qx - .5) > 31.5 || Math.abs(qy - .5) > 31.5) {
    const ax = Math.max(0, Math.min(262143, Math.round(p.x * 8))), ay = Math.max(0, Math.min(4095, Math.round((p.y + 20) * 8)));
    R.s += '.' + hopG(ax, 3) + hopG(ay, 2);
    R.x = ax / 8;
    R.y = ay / 8 - 20;
  } else {
    R.s += HOP_G64[qx + 31] + HOP_G64[qy + 31];
    R.x += qx / 16;
    R.y += qy / 8;
  }
}
const hopRecNew = () => ({ k: 0, x: 0, y: 0, s: '' });
// a saved ghost as its places ({x: [], y: []}, one every 0.2 s), or null when the text is damaged
function hopGhostIn(s) {
  if (typeof s != 'string' || !s.length || s.length > HOP_GMAX || s[0] != '.') return null;
  const x = [], y = [];
  let cx = 0, cy = 0;
  for (let i = 0; i < s.length;) {
    if (s[i] == '.') {
      cx = hopGv(s, i + 1, 3) / 8;
      cy = hopGv(s, i + 4, 2) / 8 - 20;
      i += 6;
    } else {
      const a = HOP_G64.indexOf(s[i]), b = HOP_G64.indexOf(s[i + 1]);
      if (a < 0 || b < 0) return null;
      cx += (a - 31) / 16;
      cy += (b - 31) / 8;
      i += 2;
    }
    if (!isFinite(cx) || !isFinite(cy)) return null;
    x.push(cx);
    y.push(cy);
  }
  return { x, y };
}
// where the ghost is t seconds into the course (between two samples), or null after its run
function hopGhostAt(g, t) {
  if (!g || t < 0) return null;
  const f = t * 5, i = Math.floor(f);
  if (i + 1 >= g.x.length) return null;
  const u = f - i, x = g.x[i] + (g.x[i + 1] - g.x[i]) * u, y = g.y[i] + (g.y[i + 1] - g.y[i]) * u;
  return { x, y, jump: Math.abs(g.x[i + 1] - g.x[i]) > 3 || Math.abs(g.y[i + 1] - g.y[i]) > 5 };
}

/* ---- today's twist: a course the child has finished and one special rule, from the date (G-04b2, R-03 A5) ----
   The same all day, another one tomorrow; the first finish a day that keeps the rule earns 2 stars to spend. Nothing is lost on a
   missed day and nothing counts days in a row. */
const hopHash = s => { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
// day: a day key (today()); done: how many courses are finished in order (0-48) -> {c: course id, tw: twist id}
function hopDaily(day, done) {
  const h = hopHash('hop' + day), n = Math.max(1, Math.min(HOP_COURSES.length, done));
  return { c: HOP_COURSES[(h >>> 3) % n].id, tw: HOP_TW[h % HOP_TW.length][0] };
}
// what the twist asks for its bonus: Sparkle hunt wants about half the sparkles; the others want the flag
const hopTwNeed = (tw, id) => (tw == 'spark' ? Math.max(10, Math.floor(hopBuild(id).spk.length * .5)) : 0);
const hopTwOk = (st) => !st.tw || st.tw != 'spark' || st.spk >= hopTwNeed('spark', st.id);

/* ---- costumes for the pet, bought with stars (G-04b2, R-03 K3): a fixed list, each with its price; never random ----
   Stars to spend = stars found + 1 for each gold medal + today's-twist bonus stars - stars spent. Buying never takes a found star
   off a course. [id, name, price] */
const HOP_WEAR = [['leaf', 'Leaf Cape', 4], ['cape', 'Hero Cape', 8], ['bal', 'Balloon Bunch', 12], ['bfly', 'Butterfly Wings', 16],
  ['kite', 'Kite Tail', 20], ['brolly', 'Cloud Umbrella', 25], ['jet', 'Bubble Jetpack', 30], ['halo', 'Star Ring', 36],
  ['dragon', 'Dragon Wings', 42], ['rbow', 'Rainbow Cape', 50]];
const HOP_WEARB = {};
for (const w of HOP_WEAR) HOP_WEARB[w[0]] = w;

/* ---- drawings (SVG in the --a-* roles; a tile is 40 units; made once into canvases) ---- */
// round puffs as one path: [x, y, r] each
const hopPuffs = (list, c, o) => ghP(list.map(([x, y, r]) => `M${gh1(x - r)} ${gh1(y)}a${gh1(r)} ${gh1(r)} 0 1 0 ${gh1(2 * r)} 0` +
  `a${gh1(r)} ${gh1(r)} 0 1 0 ${gh1(-2 * r)} 0`).join(''), c, o);
// swap colour roles in a drawing ({w: 'v1'}: white becomes light purple)
const hopTint = (svg, map) => svg.replace(/var\(--a-([a-z]\d?)\)/g, (m, r) => `var(--a-${map[r] || r})`);
// a cloud floor w tiles wide and dep tiles deep, as a thick 2.5D block lit from the top left (G-04b2): a flat top face seen a
// little from above with a puffy back rim and a light front edge, a shaded side face with puffs underneath, a soft dark band
// under the top's lip; crack: a crumbling cloud (dashed cracks on the side). pal = [base, shade, deep]; the walking surface is y 10
function hopCloudArt(w, dep, pal, crack) {
  const W = w * 40, D = Math.max(34, dep * 40 - 4), top = [], bot = [];
  const nt = Math.max(1, Math.round(W / 26)), nb = Math.max(1, Math.round(W / 26));
  for (let i = 0; i < nt; i++) top.push([8 + (i + .5) * W / nt, 7, Math.min(8, W / nt * .5)]);
  for (let i = 0; i < nb; i++) bot.push([8 + (i + .5) * W / nb, 4 + D, Math.min(13, W / nb * .62)]);
  const sh = (l, dx, dy) => l.map(([x, y, r]) => [x + dx, y + dy, r]);
  let s = hopPuffs(sh(bot, 2, 4), pal[2]) + ghR(10, 16, W - 2, D - 10, 14, pal[2]) + hopPuffs(bot, pal[1]) + ghR(8, 14, W, D - 12, 14, pal[1]);
  // a tall cloud: puffy sides and a side face that darkens toward the bottom
  if (D > 60) {
    const side = [];
    for (let y = 34; y < D - 6; y += 24) side.push([10, y, 8], [6 + W, y + 12, 8]);
    s += hopPuffs(side, pal[1]);
    for (let k = 0; k < 3; k++) s += ghR(8, 14 + (D - 12) * (.35 + k * .2), W, (D - 12) * (.65 - k * .2), 14, pal[2], .2);
  }
  s += ghR(12, 19, W - 8, 6, 3, pal[2], .45) + hopPuffs(sh(top, 1, 1), pal[1]) + hopPuffs(top, pal[0]) + ghR(8, 5, W, 14, 7, pal[0]) +
    ghR(10, 15.5, W - 4, 2.4, 1.2, 'w', .7) + ghE(8 + Math.min(W * .22, 20), 5, Math.min(W * .16, 12), 2.2, 'w', .5);
  if (crack) {
    let d = '';
    for (let x = 22; x < W - 6; x += 30) d += `M${x} 22l5 7l-4 6l6 8`;
    s += ghL(d, 'k2', 1.6, .35) + ghR(8, 5, W, 3, 1.5, 'o1', .7);
  }
  return s;
}
// a bridge: wood planks on rope rails, or a rainbow bridge in the last world (the walking surface is y 10)
function hopBridgeArt(w, rainbow) {
  const W = w * 40, H = ['r', 'o', 'y', 'g', 'b', 'v'];
  let s = ghR(10, 15, W, 12, 4, 'n3') + ghR(8, 12, W, 12, 4, rainbow ? 'v2' : 'n2');
  if (rainbow) for (let i = 0; i < 6; i++) s += ghR(8, 10 + i * 2.2, W, 2.6, 0, H[i]);
  else for (let x = 8; x < 4 + W; x += 14) s += ghR(x + 1, 10, 12, 11, 2, 'n') + ghR(x + 2, 11, 6, 2.6, 1, 'n1', .9);
  if (rainbow) s += ghR(8, 10, W, 3, 1, 'w', .5);
  return s;
}
const HOP_ART = {
  // a flower spring: a coiled green stem and a big pink flower to bounce on (48 x 48, the floor at the bottom)
  spring: () => ghShad(25, 46, 14, 2.2) + ghL('M24 46C14 42 34 38 24 34C14 30 34 26 24 22', 'g2', 4.4) +
    ghL('M23 45C13 41 33 37 23 33C13 29 33 25 23 21', 'g', 3) + ghE(14, 38, 6, 3, 'g', 1, -30) + ghE(34, 30, 6, 3, 'g2', 1, 30) +
    hopPuffs([[12, 16, 7], [36, 16, 7], [18, 9, 7], [30, 9, 7], [24, 19, 7]], 'p2') + hopPuffs([[11, 14, 6], [35, 14, 6], [17, 7, 6], [29, 7, 6]], 'p') +
    ghBall(24, 14, 6.5, 'y') + ghE(15, 11, 3, 1.6, 'w', .6, -30),
  // a friendly puff: a round little cloud with a face (48 x 48)
  puff: () => hopPuffs([[26, 28, 16], [14, 30, 10], [38, 30, 10]], 'w3') + hopPuffs([[24, 25, 16], [12, 28, 10], [36, 28, 10], [24, 14, 9]], 'w') +
    hopPuffs([[17, 26, 2.6], [31, 26, 2.6]], 'k2') + ghC(16.2, 25, 1, 'w') + ghC(30.2, 25, 1, 'w') + ghE(12, 32, 3.4, 2, 'p1', .9) +
    ghE(36, 32, 3.4, 2, 'p1', .9) + ghL('M20 32Q24 36 28 32', 'k2', 1.8) + ghE(17, 14, 5, 2.4, 'w2', .6, -20),
  star: () => rwStud(20, 21, 15) + rwSpark(33, 7, 4, 'w', .9),
  spark: () => rwSpark(13, 13, 11, 'y2') + rwSpark(12, 12, 10, 'y') + rwSpark(12, 12, 4.5, 'w', .9),
  // a checkpoint flag on a short pole, pale before you reach it, green after (40 x 80)
  flag: on => ghShad(12, 78, 9, 2) + ghR(10, 12, 5, 66, 2, 'e2') + ghR(10, 12, 3, 66, 1.5, 'e') + ghBall(12.5, 10, 4.5, 'y') +
    ghP('M15 16Q28 20 38 18Q30 26 38 34Q28 32 15 36Z', on ? 'g2' : 'e1') + ghP('M15 15Q27 18 35 17Q28 24 35 31Q26 30 15 33Z', on ? 'g' : 'w2') +
    ghE(21, 20, 4, 1.6, 'w', .55, 10),
  // the goal: a big checkered flag (80 x 140)
  goal: () => {
    const sq = [];
    for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) if ((r + k) % 2) sq.push(`M${20 + k * 11} ${14 + r * 10}h11v10h-11Z`);
    return ghShad(18, 136, 14, 3) + ghR(14, 8, 7, 128, 3, 'e2') + ghR(14, 8, 4.5, 128, 2, 'e') + ghBall(17.5, 7, 6.5, 'y') +
      ghR(22, 16, 55, 40, 3, 'k') + ghR(20, 14, 55, 40, 3, 'w') + ghP(sq.join(''), 'k2') + ghE(30, 17, 8, 2, 'w', .5);
  },
  // a switch: a round button on a little base (48 x 24): red until pressed, then green and pressed down
  pad: on => ghShad(24, 22, 20, 2.2) + ghR(4, 14, 40, 9, 4, 'e2') + ghR(4, 13, 38, 7, 4, 'e') +
    (on ? ghE(24, 13, 13, 3.6, 'g2') + ghE(23, 12, 12, 3, 'g') : ghE(24, 11, 13, 6, 'r2') + ghE(23, 9, 12, 5, 'r') + ghE(19, 7, 5, 1.6, 'w', .6)),
  // a gate: candy-striped posts; closed, three bars between them (40 x 140, the floor at the bottom)
  gate: open => {
    let s = ghShad(20, 138, 18, 2.4);
    for (const x of [4, 28]) {
      s += ghR(x + 1.5, 6, 9, 132, 4, 'p2') + ghR(x, 4, 8, 132, 4, 'w');
      let d = '';
      for (let y = 10; y < 130; y += 18) d += `M${x} ${y}h8v6l-8 4Z`;
      s += ghP(d, 'p') + ghBall(x + 4, 4, 5.5, 'p');
    }
    if (!open) for (const y of [26, 62, 98]) s += ghR(8, y + 2, 26, 9, 4, 'y2') + ghR(7, y, 26, 8, 4, 'y') + ghR(10, y + 1, 12, 2, 1, 'w', .6);
    return s;
  },
  // a kite flying from a kite cloud (40 x 80; the string ends at the bottom left)
  kite: () => ghL('M4 78Q14 56 24 30', 'k2', 1.4, .6) + ghP('M25 2L38 18L25 36L13 18Z', 'r2') + ghP('M24 1L36 17L24 33L12 17Z', 'r') +
    ghP('M24 1L24 33L12 17Z', 'o') + ghL('M24 1V33M12 17H36', 'y1', 1.6, .8) + ghL('M24 33Q20 44 26 50Q32 56 26 64', 'b', 2) + ghE(19, 11, 3, 1.4, 'w', .6, -40),
  // the helper balloon: a big smiling balloon with a string to hold (80 x 120)
  balloon: () => ghL('M40 72Q34 92 40 118', 'k2', 1.6, .7) + ghP('M36 70L44 70L40 76Z', 'b3') + ghC(42, 38, 32, 'b2') + ghC(39, 35, 30, 'b') +
    ghE(28, 22, 9, 5, 'w', .6, -35) + ghC(31, 38, 3, 'k2') + ghC(47, 38, 3, 'k2') + ghC(30, 37, 1.1, 'w') + ghC(46, 37, 1.1, 'w') +
    ghE(25, 46, 4, 2.4, 'p1', .9) + ghE(53, 46, 4, 2.4, 'p1', .9) + ghL('M32 48Q39 55 46 48', 'k2', 2.4),
};
/* ---- the worlds' scenery (G-04b2, R-03 K2): 4-5 depth layers a world, each 960 wide and periodic (it wraps) ----
   bd: the backdrop, 960 x 260 (sky things, far islands or mountains; composed once with the sky into one picture, it hardly moves);
   far: 960 x 150 hills; near: 960 x 130 hills with trees, houses or towers; bank: 960 x 120 a bank of clouds. The renderer fades
   each layer toward the sky colour by its distance (atmospheric perspective) and draws each at its own band height. */
// the crest line of a ridge (a light rim along the top of a hill)
const hopCrest = (base, waves) => {
  let d = '';
  for (let x = 0; x <= 960; x += 16) d += `${x ? 'L' : 'M'}${x} ${gh1(rlWave(base, waves, x))}`;
  return d;
};
// a lit hill: a darker copy shifted right for the shade side, the hill, a light rim just inside its crest
const hopHill = (base, waves, bot, c, c2, rimO = .45) => ghP(rlRidge(base, waves, bot, 10, 5), c2) + ghP(rlRidge(base, waves, bot), c) +
  ghL(hopCrest(base + 3, waves), 'w', 3, rimO);
// things in a row along a ridge (kept inside 30..930 so nothing is cut where the layer wraps)
const hopRow = (base, waves, n, f) => {
  let s = '';
  for (let i = 0; i < n; i++) { const x = 30 + (i + .5) * 900 / n + ((i * 37) % 23) - 11; s += f(x, rlWave(base, waves, x) + 3, i); }
  return s;
};
const hopPine = (x, y, s, c) => ghP(`M${gh1(x + 2 * s)} ${gh1(y - 30 * s)}L${gh1(x + 13 * s)} ${gh1(y)}L${gh1(x - 9 * s)} ${gh1(y)}Z`, c + '2') +
  ghP(`M${gh1(x)} ${gh1(y - 30 * s)}L${gh1(x + 10 * s)} ${gh1(y - 1)}L${gh1(x - 10 * s)} ${gh1(y - 1)}Z`, c) + ghR(x - 1.5 * s, y - 2, 3 * s, 4, 0, 'n2');
const hopPalm = (x, y, s) => ghL(`M${x} ${y}Q${gh1(x + 6 * s)} ${gh1(y - 14 * s)} ${gh1(x + 2 * s)} ${gh1(y - 28 * s)}`, 'n', 3 * s) +
  hopPuffs([[x - 6 * s, y - 28 * s, 6 * s], [x + 10 * s, y - 28 * s, 6 * s], [x + 2 * s, y - 32 * s, 6 * s]], 'g2') +
  hopPuffs([[x - 5 * s, y - 30 * s, 5 * s], [x + 9 * s, y - 30 * s, 5 * s], [x + 2 * s, y - 34 * s, 5 * s]], 'g');
const hopHouse = (x, y, s, c) => ghR(x - 9 * s, y - 14 * s, 18 * s, 14 * s, 1, c) + ghP(`M${gh1(x - 11 * s)} ${gh1(y - 13 * s)}L${x} ${gh1(y - 24 * s)}` +
  `L${gh1(x + 11 * s)} ${gh1(y - 13 * s)}Z`, c + '2') + ghR(x - 4 * s, y - 10 * s, 4 * s, 4 * s, .5, 'y1') + ghR(x + 2 * s, y - 10 * s, 4 * s, 4 * s, .5, 'y', .8);
const hopTower = (x, y, s, c, roof) => ghR(x - 7 * s, y - 34 * s, 14 * s, 34 * s, 1, c) + ghR(x + 2 * s, y - 34 * s, 5 * s, 34 * s, 0, c + '2', .5) +
  ghP(`M${gh1(x - 10 * s)} ${gh1(y - 33 * s)}L${x} ${gh1(y - 52 * s)}L${gh1(x + 10 * s)} ${gh1(y - 33 * s)}Z`, roof) +
  ghR(x - 2 * s, y - 26 * s, 4 * s, 7 * s, 2, 'y1') + ghL(`M${x} ${gh1(y - 52 * s)}V${gh1(y - 60 * s)}`, 'e2', 1.4) + ghR(x, y - 60 * s, 7 * s, 4 * s, 0, 'p');
const hopMill = (x, y, s) => ghP(`M${gh1(x - 5 * s)} ${y}L${gh1(x - 3 * s)} ${gh1(y - 26 * s)}H${gh1(x + 3 * s)}L${gh1(x + 5 * s)} ${y}Z`, 'w2') +
  ghL(`M${gh1(x - 14 * s)} ${gh1(y - 40 * s)}L${gh1(x + 14 * s)} ${gh1(y - 12 * s)}M${gh1(x - 14 * s)} ${gh1(y - 12 * s)}L${gh1(x + 14 * s)} ${gh1(y - 40 * s)}`, 'w', 3 * s) +
  ghC(x, y - 26 * s, 2.4 * s, 'r');
const hopLolly = (x, y, s) => ghL(`M${x} ${y}V${gh1(y - 20 * s)}`, 'w', 2 * s) + ghBall(x, y - 26 * s, 8 * s, ['p', 'y', 'c', 'v'][Math.round(x) % 4]) +
  ghL(`M${gh1(x - 4 * s)} ${gh1(y - 26 * s)}a${gh1(4 * s)} ${gh1(4 * s)} 0 1 1 ${gh1(4 * s)} ${gh1(4 * s)}`, 'w', 1.6 * s, .8);
// a floating island: a grassy top on a rock that tapers down, with something on top
const hopIsle = (x, y, s, top, rock, on = '') => ghP(`M${gh1(x - 34 * s)} ${y}Q${gh1(x - 22 * s)} ${gh1(y + 30 * s)} ${gh1(x + 2 * s)} ${gh1(y + 50 * s)}` +
  `Q${gh1(x + 22 * s)} ${gh1(y + 28 * s)} ${gh1(x + 34 * s)} ${y}Z`, rock + '2') +
  ghP(`M${gh1(x - 34 * s)} ${y}Q${gh1(x - 22 * s)} ${gh1(y + 26 * s)} ${gh1(x - 4 * s)} ${gh1(y + 44 * s)}Q${gh1(x + 4 * s)} ${gh1(y + 20 * s)} ${gh1(x + 10 * s)} ${y}Z`, rock) +
  ghE(x, y, 35 * s, 7 * s, top + '2') + ghE(x - 1, y - 1.5 * s, 34 * s, 6 * s, top) + ghE(x - 14 * s, y - 3 * s, 10 * s, 2 * s, top + '1', .8) + on;
const hopRbow = (x, y, r, w, o) => ['r', 'o', 'y', 'g', 'b', 'v'].map((c, i) => ghL(`M${x - r + i * w} ${y}A${r - i * w} ${r - i * w} 0 0 1 ${x + r - i * w} ${y}`, c, w, o)).join('');
const hopAurora = () => ghP('M0 70C120 30 220 110 360 60S600 20 720 80S900 40 960 70V100C860 80 760 120 640 100S400 70 300 110S80 80 0 100Z', 'g1', .35) +
  ghP('M0 110C160 80 260 140 420 100S700 70 820 120S940 100 960 110V128C860 120 720 150 560 130S280 120 160 140S40 120 0 128Z', 'c1', .3);
const HOP_SCENE = {
  meadow: {
    sky: () => ghSun(50, 50, 24),
    bd: () => ghCloud(140, 40, 1.4) + ghCloud(520, 70, 1.8) + ghCloud(820, 30, 1.2) + hopIsle(300, 110, .6, 'g', 'n') +
      hopIsle(720, 70, .45, 'g', 'n', ghTree(720, 66, .6)) + hopHill(236, [[14, 3, .5], [8, 7, 1.2]], 260, 'b1', 'b2', .3),
    far: () => hopHill(70, [[16, 2, .4], [9, 5, 1.1]], 150, 'g1', 'g', .5) + hopRow(70, [[16, 2, .4], [9, 5, 1.1]], 9, (x, y) => ghTree(x, y, .8)),
    near: () => hopHill(64, [[12, 3, 1.4], [6, 8, .3]], 130, 'g', 'g2') + hopRow(64, [[12, 3, 1.4], [6, 8, .3]], 7, (x, y) => ghTree(x, y, 1.4)),
    bank: () => hopBank(70, 'w', 'w2'),
  },
  peaks: {
    sky: () => ghSun(50, 50, 20),
    bd: () => {
      const m = [[46, 3, .2], [24, 6, 1.4], [10, 11, .5]];
      return ghCloud(240, 40, 1.3) + ghCloud(760, 60, 1.1) + ghP(rlRidge(170, m, 260, 8, 5), 'b2') + ghP(rlRidge(170, m, 260), 'b1') + ghP(rlCap(170, m, 12), 'w', .85);
    },
    far: () => {
      const m = [[30, 2, 1], [14, 5, .2], [6, 9, 2]];
      return hopHill(70, m, 150, 'c1', 'c') + ghP(rlCap(70, m, 8), 'w');
    },
    near: () => hopHill(70, [[10, 3, .6], [6, 7, 2]], 130, 'g2', 'g3') + hopRow(70, [[10, 3, .6], [6, 7, 2]], 14, (x, y) => hopPine(x, y, 1, 'g')),
    bank: () => hopBank(66, 'w', 'w2'),
  },
  night: {
    sky: () => ghC(50, 50, 30, 'y1', .22) + `<path ${ghF('m')} d="M46 26a24 24 0 1 0 22 34a19 19 0 0 1 -22 -34Z"/>`,
    bd: () => rlStars(60) + hopTint(ghCloud(420, 150, 1.3) + ghCloud(820, 120, 1), { w: 'v1', w2: 'v' }) + hopIsle(220, 130, .6, 'v', 'v') +
      hopIsle(640, 160, .5, 'v', 'v', hopHouse(640, 157, .7, 'v')),
    far: () => hopHill(76, [[10, 3, .7], [6, 8, 2]], 150, 'v2', 'v3', .25),
    near: () => hopHill(72, [[12, 2, 1.2], [5, 6, .4]], 130, 'v3', 'k2', .2) + hopRow(72, [[12, 2, 1.2], [5, 6, .4]], 6, (x, y) => hopHouse(x, y, 1.3, 'v')),
    bank: () => hopBank(72, 'v1', 'v'),
  },
  rainbow: {
    sky: () => ghSun(50, 50, 22),
    bd: () => hopRbow(480, 260, 300, 10, .55) + ghCloud(180, 220, 1.8) + ghCloud(790, 220, 1.8) + ghCloud(500, 90, 1.1) +
      hopIsle(120, 120, .7, 'p', 'v', hopLolly(120, 116, .9)),
    far: () => hopHill(74, [[14, 2, 1], [7, 6, .2]], 150, 'p1', 'p'),
    near: () => hopHill(70, [[12, 3, .2], [5, 7, 1.6]], 130, 'g1', 'g') + hopRow(70, [[12, 3, .2], [5, 7, 1.6]], 9, (x, y) => hopLolly(x, y, 1.3)),
    bank: () => hopBank(70, 'w', 'w2'),
  },
  sunset: {
    sky: () => ghC(50, 50, 46, 'o1', .3) + ghBall(50, 50, 30, 'o'),
    bd: () => hopTint(ghCloud(160, 60, 1.6) + ghCloud(600, 40, 1.2) + ghCloud(860, 90, 1.4), { w: 'p1', w2: 'o1' }) +
      hopIsle(360, 130, .7, 't', 'o', hopPalm(366, 127, .8)) + hopIsle(760, 160, .5, 't', 'o') + hopHill(240, [[10, 3, .3], [6, 6, 1]], 260, 'o1', 'o'),
    far: () => hopHill(74, [[12, 2, 2], [8, 5, .7]], 150, 'p1', 'p', .4),
    near: () => hopHill(76, [[9, 3, .9], [6, 6, .1]], 130, 't', 't2') + hopRow(76, [[9, 3, .9], [6, 6, .1]], 6, (x, y) => hopPalm(x, y, 1.4)),
    bank: () => hopBank(70, 'm1', 'm'),
  },
  whirl: {
    sky: () => ghSun(50, 50, 20),
    bd: () => {
      const m = [[36, 2, 1.7], [18, 5, .3], [8, 12, 1]];
      return ghCloud(120, 50, 1.2) + ghCloud(470, 30, 1.6) + ghCloud(800, 70, 1.3) + ghP(rlRidge(180, m, 260, 8, 5), 'b2') + ghP(rlRidge(180, m, 260), 'b1') +
        ghP(rlCap(180, m, 10), 'w', .85);
    },
    far: () => hopHill(72, [[12, 2, .2], [8, 6, 1.4]], 150, 'g1', 'g') + hopRow(72, [[12, 2, .2], [8, 6, 1.4]], 4, (x, y) => hopMill(x, y, 1.1)),
    near: () => hopHill(66, [[12, 3, 1.1], [5, 8, .6]], 130, 'g', 'g2') + hopRow(66, [[12, 3, 1.1], [5, 8, .6]], 8, (x, y, i) => (i % 2 ? ghTree(x, y, 1.3) : hopPine(x, y, 1, 'g'))),
    bank: () => hopBank(68, 'w', 'w2'),
  },
  aurora: {
    sky: () => ghC(50, 50, 22, 'w', .25) + ghC(50, 50, 16, 'm'),
    bd: () => {
      const m = [[40, 3, .9], [20, 6, .1], [9, 13, 1.3]];
      return rlStars(70) + hopAurora() + ghP(rlRidge(196, m, 260, 8, 5), 'b3') + ghP(rlRidge(196, m, 260), 'b2') + ghP(rlCap(196, m, 22), 'c1', .8);
    },
    far: () => {
      const m = [[24, 2, .4], [12, 5, 1.6]];
      return hopHill(72, m, 150, 'c2', 'c3', .3) + ghP(rlCap(72, m, 12), 'c1');
    },
    near: () => hopHill(74, [[10, 3, 2], [5, 7, .5]], 130, 'b3', 'k2', .2) + hopRow(74, [[10, 3, 2], [5, 7, .5]], 15, (x, y) => hopPine(x, y, 1.1, 'b')),
    bank: () => hopBank(72, 'c1', 'c'),
  },
  castle: {
    sky: () => ghSun(50, 50, 20),
    bd: () => ghCloud(160, 50, 1.4) + ghCloud(820, 40, 1.2) + hopRbow(700, 230, 160, 7, .4) +
      hopIsle(420, 160, 1, 'v', 'e', hopTower(400, 156, 1.1, 'w', 'v') + hopTower(440, 156, .8, 'w', 'p')),
    far: () => hopHill(74, [[12, 2, .8], [7, 6, 2]], 150, 'v1', 'v'),
    near: () => hopHill(70, [[12, 3, 1.5], [5, 7, .3]], 130, 'p1', 'p') + hopRow(70, [[12, 3, 1.5], [5, 7, .3]], 5, (x, y, i) => hopTower(x, y, 1.1, 'w', ['v', 'p', 'b'][i % 3])),
    bank: () => hopBank(70, 'w', 'w2'),
  },
};
// what goes in the sky now and then: a drifting cloud, a bird (two wing pictures), a firefly
const HOP_DECO = {
  drift: () => ghCloud(60, 30, 1.6),
  bird0: () => ghL('M3 12Q10 3 18 10Q26 3 33 12', 'k2', 2.6, .75),
  bird1: () => ghL('M3 7Q10 15 18 10Q26 15 33 7', 'k2', 2.6, .75),
  shadow: () => ghE(40, 12, 38, 11, 'k', .07) + ghE(40, 12, 28, 8, 'k', .08) + ghE(40, 12, 18, 5, 'k', .1),
  glint: () => rwSpark(20, 20, 18, 'w', .95),
  key: () => ghL('M12 22a7 7 0 1 0 0.1 0', 'y2', 6) + ghL('M12 21a7 7 0 1 0 0.1 0', 'y', 4.4) + ghR(18, 18, 18, 5, 2, 'y2') + ghR(18, 17, 17, 4.4, 2, 'y') +
    ghR(30, 20, 3.4, 7, 1, 'y') + ghR(24, 20, 3.4, 5, 1, 'y') + ghE(8, 16, 2.6, 1.4, 'w', .7, -40),
  // a door in a cloud-stone arch: closed (a wooden door with a keyhole) or open (swung back) (40 x 140, the floor at the bottom)
  door: open => ghShad(20, 138, 18, 2.4) + ghP('M0 140V30A20 22 0 0 1 40 30V140Z', 'e2') + ghP('M2 140V32A18 20 0 0 1 38 32V140Z', 'e1') +
    (open ? ghP('M7 140V36A13 15 0 0 1 33 36V140Z', 'v3') + ghR(26, 34, 7, 104, 2, 'n2') + ghR(27, 34, 4, 104, 2, 'n') :
      ghP('M6 140V36A14 16 0 0 1 34 36V140Z', 'n2') + ghP('M6 140V36A13 15 0 0 1 32 36V140Z', 'n') + ghL('M14 34V140M24 32V140', 'n2', 1.6, .7) +
      ghC(20, 86, 4, 'k2') + ghR(18.5, 87, 3, 8, 1, 'k2') + ghBall(28, 96, 3, 'y') + ghE(12, 44, 3, 6, 'n1', .5)),
};
// pet costumes (200 x 200, drawn behind the pet with its picture; the pet's feet at y 184, its middle about x 100)
const hopCape = (cs, o = 1) => cs.map((c, i) => ghP(`M${70 + i * 3} ${104 + i * 3}Q100 ${96 + i * 3} ${130 - i * 3} ${104 + i * 3}L${150 - i * 4} ${178 - i * 3}` +
  `Q100 ${190 - i * 4} ${50 + i * 4} ${178 - i * 3}Z`, c, o)).join('');
const hopWing = (x, y, rx, ry, a, c) => ghE(x, y, rx, ry, c + '2', .9, a) + ghE(x - 1, y - 1, rx * .9, ry * .86, c, .9, a) + ghE(x - rx * .3, y - ry * .3, rx * .3, ry * .2, 'w', .7, a);
const HOP_COSTUME = {
  leaf: () => hopCape(['g2', 'g']) + ghL('M100 104V180M100 130L78 150M100 130L122 150M100 158L84 172M100 158L116 172', 'g3', 2, .6),
  cape: () => hopCape(['r2', 'r']) + ghE(84, 112, 10, 4, 'r1', .6, -10),
  bal: () => ghL('M118 112Q130 70 150 46M118 112Q150 80 176 64M118 112Q128 86 132 70', 'k2', 1.4, .7) + ghBall(150, 34, 14, 'r') + ghBall(176, 52, 13, 'b') +
    ghBall(132, 58, 12, 'y'),
  bfly: () => hopWing(64, 96, 30, 16, -35, 'c') + hopWing(136, 96, 30, 16, 35, 'c') + hopWing(70, 132, 20, 11, 30, 'p') + hopWing(130, 132, 20, 11, -30, 'p'),
  kite: () => ghL('M80 150C60 130 50 160 30 140S10 150 0 132', 'k2', 2, .7) + ['r', 'y', 'b'].map((c, i) => ghP(`M${54 - i * 22} 140l10-10l3 13Z`, c + '2') + ghP(`M${54 - i * 22} 140l9-9l1 8Z`, c)).join(''),
  brolly: () => ghL('M128 150V44', 'n2', 4) + hopPuffs([[86, 40, 18], [114, 32, 22], [142, 32, 22], [170, 40, 18]], 'w2') +
    hopPuffs([[86, 36, 18], [114, 28, 22], [142, 28, 22], [170, 36, 18]], 'w') + ghE(104, 22, 10, 4, 'w', .9, -10),
  jet: () => ghR(44, 102, 40, 58, 14, 'c2') + ghR(42, 100, 38, 56, 13, 'c') + ghR(50, 106, 10, 30, 5, 'c1', .8) + ghC(52, 172, 6, 'w', .9) + ghC(70, 176, 5, 'w', .8) +
    ghC(60, 188, 4, 'w', .7),
  halo: () => [0, 1, 2, 3, 4].map(i => { const a = i * 1.257, x = 100 + Math.cos(a) * 34, y = 22 + Math.sin(a) * 9; return `<path ${ghF('y2')} d="${rwStarD(x + 1, y + 1, 8, 4)}"/><path ${ghF('y')} d="${rwStarD(x, y, 8, 4)}"/>`; }).join(''),
  dragon: () => ['M78 112L20 64L36 100L8 102L40 124L22 140L74 136Z', 'M122 112L180 64L164 100L192 102L160 124L178 140L126 136Z'].map(d => ghP(d, 'v2')).join('') +
    ghP('M78 110L26 70L40 102L16 106L44 124L30 136L74 132Z', 'v') + ghP('M122 110L174 70L160 102L184 106L156 124L170 136L126 132Z', 'v'),
  rbow: () => hopCape(['v2', 'v', 'b', 'g', 'y', 'o', 'r']),
};
// a bank of clouds along the bottom of a layer
function hopBank(y, c1, c2) {
  const a = [], b = [];
  for (let x = 0; x <= 960; x += 60) {
    const r = 26 + ((x * 7) % 5) * 6;
    a.push([x + 3, y + 4, r]);
    b.push([x, y, r]);
  }
  return hopPuffs(a, c2) + ghR(0, y + 4, 960, 120, 0, c2) + hopPuffs(b, c1) + ghR(0, y + 10, 960, 120, 0, c1);
}
// the Game Room card (240 x 100): a little green critter mid-hop between clouds, a flower spring, a star and the checkered flag
function hopHubArt() {
  const cl = (x, y, w) => hopPuffs([[x + 8, y + 9, 8], [x + w - 8, y + 9, 8]], 'w3') + ghR(x, y, w, 12, 6, 'w2') + ghR(x, y - 2, w - 2, 9, 5, 'w') +
    hopPuffs([[x + w * .3, y - 1, 6], [x + w * .65, y - 2, 5]], 'w');
  const sq = 'M206 14h5.5v4.7h-5.5ZM217 14h5.5v4.7h-5.5ZM211.5 18.7h5.5v4.6h-5.5ZM222.5 18.7h5.5v4.6h-5.5ZM206 23.3h5.5v4.7h-5.5ZM217 23.3h5.5v4.7h-5.5Z';
  return ghCloud(46, 24, .6) + cl(14, 80, 74) + cl(148, 60, 80) + `<g transform="translate(58 34)">${HOP_ART.spring()}</g>` +
    ghL('M84 58Q96 10 122 30', 'w', 2.6, .9) + ghShad(176, 61, 9, 1.6) +
    ghE(110, 34, 6, 4, 'g2', 1, -30) + ghC(126, 38, 13, 'g2') + ghC(124, 36, 12, 'g') + ghE(126, 42, 7, 6, 'y') + ghE(119, 28, 4, 2.4, 'w', .55, -30) +
    ghC(120, 33, 2.2, 'k2') + ghC(129, 33, 2.2, 'k2') + ghC(119.4, 32.2, .8, 'w') + ghC(128.4, 32.2, .8, 'w') + ghL('M121 39Q124.5 42 128 39', 'k2', 1.4) +
    ghE(117, 38, 2.2, 1.3, 'p1', .9) + ghE(132, 38, 2.2, 1.3, 'p1', .9) +
    `<path ${ghF('y2')} d="${rwStarD(158, 20, 9, 4.5)}"/><path ${ghF('y')} d="${rwStarD(157, 19, 8, 4)}"/>` + ghShad(206, 59, 7, 1.4) +
    ghR(202, 12, 3, 46, 1.5, 'e2') + ghBall(203.5, 11, 3, 'y') + ghR(207, 15, 22, 14, 1, 'k') + ghR(206, 14, 22, 14, 1, 'w') + ghP(sq, 'k2');
}
// a world's picture for the menu (its layers over the sky colours)
const hopWorldPic = w => {
  const L = HOP_SCENE[w.id];
  return `<svg class="art" viewBox="0 0 960 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">` +
    `<g transform="translate(0 -96)">${L.bd()}</g><g transform="translate(0 70)">${L.far()}</g><g transform="translate(0 104)">${L.near()}</g>` +
    `<g transform="translate(0 150)">${L.bank()}</g></svg>`;
};

/* ---- the save (S.hop): read with defaults, every value checked ---- */
const hopNum = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
const hopObj = v => (v && typeof v == 'object' && !Array.isArray(v) ? v : {});
const HOP_TRAILS = [['none', 'No trail', 0, ''], ['sun', 'Sunshine', 3, 'y'], ['pink', 'Bubblegum', 9, 'p'], ['sky', 'Sky blue', 18, 'c'],
  ['leaf', 'Leafy', 30, 'g'], ['grape', 'Grape', 45, 'v'], ['rainbow', 'Rainbow', 60, 'r']]; // [id, name, stars needed, hue]
function hopS() {
  const r = (S.hop = hopObj(S.hop)), keep = (o, lo, hi) => {
    const out = {};
    for (const c of HOP_COURSES) if (o[c.id] != null && hopNum(o[c.id], lo, hi) > 0) out[c.id] = hopNum(o[c.id], lo, hi);
    return out;
  };
  r.runs = hopNum(r.runs, 0, 1e7);
  r.best = keep(hopObj(r.best), 0, 36e5);
  r.stars = keep(hopObj(r.stars), 0, 7);
  r.medal = keep(hopObj(r.medal), 0, 3);
  if (r.mode !== 'one' && r.mode !== 'free') r.mode = (S.grade == null ? 0 : +S.grade) <= 2 ? 'one' : 'free';
  if (typeof hopS2 == 'function') hopS2(r); // HERO-HOP-PLAY: stars by skill, bests per length (before the trail's check)
  const tr = HOP_TRAILS.find(t => t[0] === r.trail);
  if (!tr || hopStarsAll(r) < tr[2]) r.trail = 'none';
  if (!HOP_BY[r.cur] || !hopOpen(HOP_BY[r.cur], r)) r.cur = (HOP_COURSES.find(c => hopOpen(c, r) && !r.best[c.id]) || HOP_COURSES[0]).id;
  const nw = HOP_WORLDS.length - 1;
  r.world = hopOpen(HOP_COURSES[hopNum(r.world, 0, nw) * 6], r) ? hopNum(r.world, 0, nw) : HOP_BY[r.cur].w;
  // G-04b2: ghosts of the best runs (only for finished courses), costumes, stars spent and earned, today's twist
  const gh = hopObj(r.ghost);
  r.ghost = {};
  for (const id in gh) { const i0 = id.split('~')[0]; if (r.best[i0] && HOP_BY[i0] && hopGhostIn(gh[id])) r.ghost[id] = gh[id]; } // (HERO-HOP-PLAY: one a length)
  const own = hopObj(r.own);
  if (own['fai' + 'ry']) { own.bfly = 1; if (r.wear === 'fai' + 'ry') r.wear = 'bfly'; } // the wings' old id (saves before v167)
  r.own = {};
  for (const w of HOP_WEAR) if (own[w[0]]) r.own[w[0]] = 1;
  r.bonus = hopNum(r.bonus, 0, 1e6);
  r.spent = hopNum(r.spent, 0, 1e6);
  if (!r.own[r.wear]) r.wear = 'none';
  const d = hopObj(r.day);
  r.day = typeof d.k == 'string' && HOP_BY[d.c] && HOP_TWB[d.tw] ? { k: d.k, c: d.c, tw: d.tw, done: d.done ? 1 : 0 } : {};
  // G-MOVES: mv (1 once the Dash card was seen), bs (the sky races: {worldIndex: {n: races not won, w: wins}})
  if (r.mv !== 1) delete r.mv;
  r.bs = GH.bossRec(r.bs, k => /^[0-9]$/.test(k) && +k < HOP_BOSS.length);
  return r;
}
// today's twist (made once a day from the date and kept, so finishing a course today does not change it)
function hopToday(r) {
  const k = today();
  if (r.day.k !== k) {
    const n = HOP_COURSES.findIndex(c => !r.best[c.id]);
    r.day = Object.assign({ k, done: 0 }, hopDaily(k, n < 0 ? HOP_COURSES.length : n));
  }
  return r.day;
}
const hopGolds = (r = hopPeek()) => HOP_COURSES.filter(c => hopNum(hopObj(r.medal)[c.id], 0, 3) == 3).length;
// stars to spend: found + gold medals + twist bonus - spent (never below 0)
const hopWallet = r => Math.max(0, hopStarsAll(r) + hopGolds(r) + hopNum(r.bonus, 0, 1e6) - hopNum(r.spent, 0, 1e6));
function hopBuy(r, id) {
  const w = HOP_WEARB[id];
  if (!w || r.own[id] || hopWallet(r) < w[2]) return false;
  r.spent += w[2];
  r.own[id] = 1;
  r.wear = id;
  return true;
}
const hopPeek = () => (S.hop && typeof S.hop == 'object' && !Array.isArray(S.hop) ? S.hop : {});
const hopBits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
// HERO-HOP-PLAY: a course's stars are won by skill (r.sk); os keeps what an older save had (hopS2), so no total ever drops
const hopSkN = (r, c) => hopBits(hopNum(hopObj(r.rv === 2 ? r.sk : r.stars)[c.id], 0, 7));
const hopStarsAll = (r = hopPeek()) => Math.min(HOP_COURSES.length * 3, HOP_COURSES.reduce((a, c) => a + hopSkN(r, c), 0) + (r.rv === 2 ? hopNum(r.os, 0, 144) : 0));
// a course's best time on a length variant
const hopBv = (r, c, gv = hopGV()) => hopNum(hopObj(r.bv)[gv ? c.id + '~' + gv : c.id], 0, 36e5) || (r.rv === 2 ? 0 : hopNum(hopObj(r.best)[c.id], 0, 36e5));
const hopDone = (r = hopPeek()) => HOP_COURSES.filter(c => hopNum(hopObj(r.best)[c.id], 0, 36e5) > 0).length;
// a course opens when the one before it is finished
const hopOpen = (c, r = hopPeek()) => !c.i || hopNum(hopObj(r.best)[HOP_COURSES[c.i - 1].id], 0, 36e5) > 0;
const hopTime = ms => (ms / 1000).toFixed(1) + ' s';
// the menu's "Next goal" line: the next course, then missing stars, then gold medals, then a costume to save for, then ghosts
function hopGoal(r) {
  const nx = HOP_COURSES.find(c => !r.best[c.id]);
  if (nx) {
    const after = HOP_COURSES[nx.i + 1];
    if (!nx.i) return `Hop to the flag on ${nx.name}.`;
    if (!after) return `Finish ${nx.name}, the very last course!`;
    if (HOP_WORLDS[after.w].s2 && !HOP_WORLDS[nx.w].s2) return `Finish ${nx.name} to start Season 2!`;
    return after.w != nx.w ? `Finish ${nx.name} to open ${HOP_WORLDS[after.w].name}.` : `Finish ${nx.name} to open ${after.name}.`;
  }
  const st = HOP_COURSES.find(c => hopSkN(r, c) < 3);
  if (st) return `Find the ${3 - hopSkN(r, st) == 1 ? 'last star' : 'missing stars'} on ${st.name}.`;
  const md = HOP_COURSES.find(c => (r.medal[c.id] || 0) < 3);
  const w = HOP_WEAR.find(x => !r.own[x[0]]), cash = hopWallet(r);
  if (w && cash >= w[2]) return `You have ${cash} stars: get the ${w[1]} for your pet!`;
  if (md) return `Win gold on ${md.name}: be quicker than ${hopGold(md)} s.`;
  if (w) return `Save ${w[2] - cash} more stars for the ${w[1]}. Play today's twist for bonus stars!`;
  const c = HOP_COURSES[r.runs % HOP_COURSES.length];
  return `Race your ghost on ${c.name}: your best is ${hopTime(hopBv(r, c) || r.best[c.id])}.`;
}

/* ---- the renderer: sprites, colours and the canvas ----
   R-03 4.3 (G-04b2): the sky gradient, the sun and the far scenery are composed once into one opaque backdrop picture that slides
   very slowly; the nearer layers are cached each at its own band height (so only that band's pixels are copied each frame) and
   faded toward the horizon colour by distance; platforms, the pet, its costume, its shadow and every particle are cached
   sprites; the canvas has at most 1.2 M pixels and drops to 85 / 70 / 60 % when frames run long (adaptive render scale). */
const HOP_SPR = {};
// an SVG drawing as a canvas pxw pixels wide (cached; .c is set once it has loaded, .p resolves then); fade: [colour, 0-1] mixes
// the picture toward a colour (the far layers toward the sky); ink (GFX-1): a thin outline in a dark shade of its own colours,
// [width in sprite pixels, tone token, mix], baked in once (JFX.ink, 59b-fx.js) so a frame still only stamps it
function hopSprite(key, vw, vh, inner, pxw, fade, ink) {
  const k = key + '@' + Math.round(pxw) + (fade ? fade.join() : '') + (ink ? '~' + ink.join() : '');
  if (HOP_SPR[k]) return HOP_SPR[k];
  const w = Math.max(2, Math.round(pxw)), h = Math.max(2, Math.round(pxw * vh / vw)), s = (HOP_SPR[k] = { c: null, w, h, vw, vh });
  s.p = new Promise(ok => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const x = c.getContext('2d');
      x.drawImage(img, 0, 0, w, h);
      if (fade && fade[1] > 0) {
        x.globalCompositeOperation = 'source-atop';
        x.globalAlpha = fade[1];
        x.fillStyle = fade[0];
        x.fillRect(0, 0, w, h);
      }
      s.c = ink && typeof JFX != 'undefined' ? JFX.ink(c, ink[0], { tone: ink[1], mix: ink[2] }) : c;
      ok();
    };
    img.onerror = () => ok();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" ` +
      `width="${w}" height="${h}">${rlRes(inner)}</svg>`);
  });
  return s;
}
// the child's pet with its hat and toy: the rig's colours are CSS roles, so they are read from a hidden copy first. Its own
// ground shadow is left out: the course draws a soft shadow on the cloud under the pet that shrinks as it hops (G-04b2)
function hopPetSprite(mood, px) {
  const w = S.wear || {}, key = ['pet', S.pet, stage(S.stars), mood, w.hat || '', w.toy || ''].join('-');
  const ink = HOP_INK.hero(px), memo = key + '@' + px + '~' + ink.join(); // the same key hopSprite keeps it under
  if (HOP_SPR[memo]) return HOP_SPR[memo];
  let inner = '';
  try {
    const host = document.createElement('div');
    host.style.cssText = 'position:absolute;left:-9999px;top:0;width:200px;height:200px;pointer-events:none';
    host.innerHTML = petSVG(S.pet, stage(S.stars), mood, { hat: wearOf(w.hat), toy: wearOf(w.toy) });
    document.body.appendChild(host);
    const svg = host.querySelector('svg');
    const els = [...svg.querySelectorAll('*')], gone = els.filter(el => getComputedStyle(el).display == 'none' || el.classList.contains('pg-shadow'));
    for (const el of els) {
      if (!/^(path|circle|ellipse|rect|polygon|text)$/.test(el.tagName)) continue;
      const cs = getComputedStyle(el);
      if (el.getAttribute('fill') != 'none') el.setAttribute('fill', cs.fill);
      if (el.getAttribute('stroke') && el.getAttribute('stroke') != 'none') el.setAttribute('stroke', cs.stroke);
    }
    for (const el of els) el.removeAttribute('class'); // only after every colour is read (the wearables' roles come from their class)
    for (const el of gone) el.remove();
    inner = svg.innerHTML;
    host.remove();
  } catch (e) {}
  return hopSprite(key, 200, 200, inner, px, null, ink);
}
// GFX-1 outlines: the hero strongest (about 2.5 px on a tablet), what the child lands on or picks up thinner and cooler
const HOP_INK = {
  hero: px => [Math.max(1.5, Math.round(px / 64 * 10) / 10), '--ill-ink', .72],
  thing: px => [Math.max(1, Math.round(px / 90 * 10) / 10), '--ill-ink', .6],
  cloud: () => [1.6, '--ill-blue-3', .55],
};
// GFX-1: the pet drawn this many tiles wide (about 30 % bigger than before; its feet and the rules are unchanged)
const HOP_PETW = 2.7;
let HP = null; // the course on screen
const hopNow = () => (window.__realNow || (() => performance.now()))();
const hopCalm = () => !!S.calm || (typeof matchMedia == 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
// sounds: through tone() and SFX (silent with Sound effects off); softer in calm mode
const hopTone = (f, d, t, type, vol, slide) => tone(f, d, t, type, vol * (hopCalm() ? .6 : 1), slide);
const HOP_DOTS = ['w', 'w2', 'y', 'y1', 'p', 'c', 'g', 'v', 'r', 'o', 'b', 'c1'];
const HOP_DARK = { night: 1, aurora: 1 };
// GFX-1: the things the child lands on or picks up get a thin outline (the hero a stronger one)
const HOP_TOUCH = { spring: 1, puff: 1, star: 1, key: 1, kite: 1, balloon: 1, goal: 1, flag0: 1, flag1: 1 };
// sizes and the pictures at this screen size
function hopSize(R) {
  const cv = R.cv, cw = Math.max(1, cv.clientWidth), ch = Math.max(1, cv.clientHeight);
  const k0 = Math.min(Math.min(1.5, devicePixelRatio || 1), Math.sqrt(1.2e6 / (cw * ch))), k = k0 * (R.q || 1);
  cv.width = Math.round(cw * k);
  cv.height = Math.round(ch * k);
  const C = R.st.C, W = C.W, T0 = Math.min(ch / 9.5, cw / 9), T = T0 * k, sp = T0 * k0; // T: canvas pixels a tile; sp: sprite pixels a tile
  const V = { cw, ch, k, T, sc: (R.q || 1), W: cv.width, H: cv.height, base: Math.round(cv.height * .64), ps: cw < 600 && ch > cw ? 1.4 : 1 };
  V.sky = R.ctx.createLinearGradient(0, 0, 0, V.H * .8);
  W.grad.forEach((g, i) => V.sky.addColorStop(i / (W.grad.length - 1), rlCol(g)));
  const hz = rlCol(W.grad[W.grad.length - 1]), L = HOP_SCENE[W.id], H0 = ch * k0;
  V.hz = hz;
  // the backdrop (composed below once it has loaded), then three bands, each faded toward the horizon by its distance
  const A = typeof HOPART != 'undefined' ? HOPART : null, pal = W.cloud;
  if (A) hopArt(R, V, A, cw * k0, ch * k0, sp);
  else {
  V.bdh = H0 * .62;
  V.bd = hopSprite('bd-' + W.id, 960, 260, L.bd(), 960 * V.bdh / 260, [hz, .45]);
  V.far = hopSprite('far-' + W.id, 960, 150, L.far(), 960 * Math.max(H0 * .3, 110 * k0) / 150, [hz, .3]);
  // the near hills and the cloud bank in front of them share one band (one copy a frame instead of two)
  V.near = hopSprite('near-' + W.id, 960, 190, L.near() + `<g transform="translate(0 70)">${L.bank()}</g>`, 960 * Math.max(H0 * .34, 120 * k0) / 190, [hz, .06]);
  V.sun = hopSprite('sky-' + W.id, 100, 100, L.sky(), T0 * k0 * 2.2);
  V.fl = C.floors.map(f => {
    if (f.k == 'b') return hopSprite(`br-${W.id}-${f.x1 - f.x0}`, (f.x1 - f.x0) * 40 + 16, 40, hopBridgeArt(f.x1 - f.x0, W.id == 'rainbow'), ((f.x1 - f.x0) + .4) * sp);
    const dep = Math.round((f.dep || 1.2) * 4) / 4, w = f.x1 - f.x0;
    return hopSprite(`cl-${W.id}-${w}-${dep}${f.k == 'q' ? 'q' : ''}`, w * 40 + 16, dep * 40 + 24, hopCloudArt(w, dep, pal, f.k == 'q'), (w + .4) * sp, null,
      HOP_INK.cloud());
  });
  V.mv = C.movers.map(m => hopSprite(`cl-${W.id}-${m.w}-1`, m.w * 40 + 16, 64, hopCloudArt(m.w, 1, pal), (m.w + .4) * sp, null, HOP_INK.cloud()));
  }
  for (const [n, vw, vh, art, wt] of [['spring', 48, 48, HOP_ART.spring(), 1.2], ['puff', 48, 48, HOP_ART.puff(), 1.3], ['star', 40, 40, HOP_ART.star(), 1],
    ['spark', 24, 24, HOP_ART.spark(), .55], ['flag0', 40, 80, HOP_ART.flag(0), 1], ['flag1', 40, 80, HOP_ART.flag(1), 1], ['goal', 80, 140, HOP_ART.goal(), 2],
    ['pad0', 48, 24, HOP_ART.pad(0), 1.2], ['pad1', 48, 24, HOP_ART.pad(1), 1.2], ['gate0', 40, 140, HOP_ART.gate(0), 1],
    ['gate1', 40, 140, HOP_ART.gate(1), 1], ['kite', 40, 80, HOP_ART.kite(), 1], ['balloon', 80, 120, HOP_ART.balloon(), 2],
    ['door0', 40, 140, HOP_DECO.door(0), 1], ['door1', 40, 140, HOP_DECO.door(1), 1], ['key', 40, 40, HOP_DECO.key(), 1], ['glint', 40, 40, HOP_DECO.glint(), 1],
    ['shadow', 80, 24, HOP_DECO.shadow(), 2], ['drift', 120, 60, HOP_DECO.drift(), 3], ['fore', 120, 60, hopTint(HOP_DECO.drift(), { w: pal[0], w2: pal[1] }), 3], ['bird0', 36, 18, HOP_DECO.bird0(), .7], ['bird1', 36, 18, HOP_DECO.bird1(), .7]]) {
    V[n] = hopSprite('h-' + n, vw, vh, art, wt * sp, null, HOP_TOUCH[n] ? HOP_INK.thing(wt * sp) : null);
  }
  // HERO-HOP-PLAY: the gems (the course's three hidden things) and the sleepy fog's face and Z (67d-hop-play.js; none without it)
  if (typeof HOP_PIC != 'undefined') {
    V.gem = hopSprite('h-gem', 40, 40, HOP_PIC.gem(), sp, null, HOP_INK.thing(sp));
    V.fogF = hopSprite('h-fogf', 40, 32, HOP_PIC.fog(), 1.8 * sp);
    V.fogZ = hopSprite('h-fogz', 20, 20, HOP_PIC.fogZ(), .5 * sp);
  }
  V.dot = {};
  for (const c of HOP_DOTS) V.dot[c] = hopSprite('dot-' + c, 24, 24, ghC(12, 12, 12, c, .22) + ghC(12, 12, 8.5, c, .5) + ghC(12, 12, 5.5, c), .5 * sp);
  const ps = Math.round(sp * HOP_PETW * V.ps);
  // GFX-PET: the pet is the shared rig (PETRIG, 59c-petrig.js: its parts move, blink and squash); the one picture stays for the
  // see-through ghost and for a frame drawn before the rig's parts are made
  V.pet = { happy: hopPetSprite('happy', ps) };
  if (typeof PETRIG != 'undefined' && (!R.rig || R.rig.px != ps)) { R.rig = PETRIG.make({ px: ps, ink: HOP_INK.hero(ps) }); R.rig.px = ps; }
  V.cos = HOP_COSTUME[R.r.wear] ? hopSprite('cos-' + R.r.wear, 200, 200, HOP_COSTUME[R.r.wear](), ps, null, HOP_INK.hero(ps)) : null;
  V.col = { w: rlCol('w') };
  V.dark = HOP_DARK[W.id] || R.st.tw == 'lamp';
  R.v = V;
  const all = Object.values(V).flatMap(x => (x && x.p ? [x] : Array.isArray(x) ? x : x && typeof x == 'object' && !(x instanceof CanvasGradient) ? Object.values(x).filter(y => y && y.p) : []));
  const done = () => {
    if (V.A) V.bg = V.A.bg;
    else {
      hopBackdrop(V);
      V.farB = hopBand(V.far, V.sc, V.hz, V.dark ? .2 : .3); // GFX-JUICE: each layer hazier toward its foot, the far one most
      V.nearB = hopBand(V.near, V.sc, V.hz, V.dark ? .08 : .12);
    }
    if (R.st.tw == 'lamp') hopLamp(V);
    R.ready = true;
  };
  // a new render scale: every picture is already there, so the new backdrop is made at once (no frame without it)
  if (all.every(s => s.c) && (!R.rig || R.rig.ready)) return done();
  R.ready = false;
  Promise.all(all.map(s => s.p).concat(R.rig ? [R.rig.p] : [])).then(() => { if (R.v === V) done(); });
}
// the backdrop: the sky, the sun or moon and the far scenery in one opaque picture one layer-period wide
function hopBackdrop(V) {
  const s = V.bd, w = Math.max(V.W, Math.round(s.w * V.sc)), c = document.createElement('canvas');
  c.width = w;
  c.height = V.H;
  const b = c.getContext('2d', { alpha: false });
  b.fillStyle = V.sky;
  b.fillRect(0, 0, w, V.H);
  // GFX-JUICE: light. A soft glow round the sun or moon and, by day, a few pale rays falling from it to the lower left (made once
  // into this picture, so they cost nothing a frame)
  {
    const sw = V.sun.w * V.sc, sx = V.W * .8 - sw / 2, sy = V.T * 1.3 + sw / 2, gr = Math.max(V.W, V.H) * .5;
    const g = b.createRadialGradient(sx, sy, sw * .2, sx, sy, gr);
    g.addColorStop(0, rlCol(V.dark ? 'w' : 'y1'));
    g.addColorStop(1, 'transparent');
    b.globalAlpha = V.dark ? .16 : .3;
    b.fillStyle = g;
    b.fillRect(Math.max(0, sx - gr), 0, gr * 2, V.H);
    if (!V.dark) {
      b.fillStyle = rlCol('w');
      for (let i = 0; i < 4; i++) {
        const a = 2.05 + i * .2, a2 = a + .05 + (i % 2) * .04, L = gr * 2.2;
        b.globalAlpha = .07 + (i % 2) * .03;
        b.beginPath();
        b.moveTo(sx, sy);
        b.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L);
        b.lineTo(sx + Math.cos(a2) * L, sy + Math.sin(a2) * L);
        b.fill();
      }
    }
    b.globalAlpha = 1;
  }
  hopImg(b, V.sun, V.W * .8 - V.sun.w * V.sc, V.T * 1.3, V.sun.w * V.sc);
  // GFX-1: the far sky is not empty: rows of pale clouds, smaller and fainter higher up (they move with the backdrop, so they cost
  // nothing a frame); on a tall phone screen more rows fill the extra sky
  const d = V.drift;
  if (d && d.c) {
    const rows = V.H > V.W ? 4 : 2, dim = V.dark ? .2 : 1, hs = i => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    for (let r = 0; r < rows; r++) {
      const gap = d.w * V.sc * (2.4 - r * .3);
      for (let i = 0, x = -gap * hs(r + 7) * .5; x < w; i++, x += gap) {
        const h = hs(i * 3.1 + r * 17), k = (.42 + r * .14 + h * .2) * V.sc;
        if (h < .22) continue;
        b.globalAlpha = dim * (.3 + r * .1 + h * .1);
        b.drawImage(d.c, Math.round(x + h * gap * .5), Math.round(V.H * (.12 + (r + h * .6) * (.4 / rows))), Math.round(d.w * k), Math.round(d.h * k));
      }
    }
    b.globalAlpha = 1;
  }
  if (s.c) for (let x = 0; x < w; x += s.w * V.sc) b.drawImage(s.c, Math.round(x), Math.round(V.H * .74 - s.h * V.sc), Math.ceil(s.w * V.sc) + 1, Math.ceil(s.h * V.sc));
  // GFX-JUICE: distance haze: the far scenery melts into the horizon colour toward its foot
  hopHaze(b, 0, V.H * .52, w, V.H * .24, V.hz, V.dark ? .25 : .32);
  V.bg = c;
}
// GFX-JUICE: a band that fades from clear at its top to the colour col (alpha a) at its foot
function hopHaze(b, x, y, w, h, col, a) {
  if (!col || !(h > 0)) return;
  const g = b.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'transparent');
  g.addColorStop(1, col);
  b.globalAlpha = a;
  b.fillStyle = g;
  b.fillRect(x, y, w, h);
  b.globalAlpha = 1;
}
// Lantern night (today's twist): a dark sky-coloured cover with a soft round hole, at half size, drawn round the pet
function hopLamp(V) {
  const c = document.createElement('canvas'), w = Math.ceil(V.W / 2) * 2, h = Math.ceil(V.H / 2) * 2;
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = rlCol('sc-night');
  x.globalAlpha = .78;
  x.fillRect(0, 0, w, h);
  x.globalAlpha = 1;
  x.globalCompositeOperation = 'destination-out';
  const r = Math.min(w, h) * .2, g = x.createRadialGradient(w / 2, h / 2, r * .35, w / 2, h / 2, r);
  g.addColorStop(0, rlCol('k'));
  g.addColorStop(1, 'transparent');
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  V.lamp = c;
}
// draw a picture (a cached canvas) with its top left at x, y and w canvas pixels wide
function hopImg(c, s, x, y, w, h) {
  if (s && s.c) c.drawImage(s.c, Math.round(x), Math.round(y), Math.round(w), Math.round(h || w * s.h / s.w));
}
// a layer across the screen, repeated; y is its bottom
// (a band: a copy made at the canvas's own scale without the layer's empty top rows, so each frame copies it pixel for pixel,
// with no scaling, and only where it has something to show)
function hopTile(c, b, off, y, W) {
  if (!b) return;
  const w = b.w, top = Math.round(y - b.h);
  for (let x = -Math.round(((off % w) + w) % w); x < W; x += w) c.drawImage(b.c, x, top);
}
function hopBand(s, sc, hz, ha) {
  if (!s.c) return null;
  if (s.y0 == null) {
    s.y0 = 0;
    try {
      const d = s.c.getContext('2d').getImageData(0, 0, s.w, s.h).data;
      let y = 0;
      for (; y < s.h; y++) {
        let any = false;
        for (let i = y * s.w * 4 + 3, e = (y + 1) * s.w * 4; i < e; i += 8) if (d[i]) { any = true; break; }
        if (any) break;
      }
      s.y0 = Math.max(0, y - 2);
    } catch (e) {}
  }
  const w = Math.max(1, Math.round(s.w * sc)), h = Math.max(1, Math.round((s.h - s.y0) * sc)), c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.drawImage(s.c, 0, s.y0, s.w, s.h - s.y0, 0, 0, w, h);
  if (hz) { x.globalCompositeOperation = 'source-atop'; hopHaze(x, 0, h * .25, w, h * .75, hz, ha); x.globalCompositeOperation = 'source-over'; }
  return { c, w, h, full: Math.round(s.h * sc) };
}
// the top of the floor or kite cloud under x at or below y (for the pet's shadow), or null
function hopGround(st, x, y) {
  const C = st.C;
  let g = null;
  for (const j of C.col[Math.max(0, Math.min(C.col.length - 1, Math.floor(x)))] || []) {
    const f = C.floors[j];
    if (x > f.x0 - .2 && x < f.x1 + .2 && f.y <= y + .01 && (g == null || f.y > g) && hopThere(st, j)) g = f.y;
  }
  for (const j of hopNear(C, x).mv) {
    const m = C.movers[j], q = hopMover(m, st.t);
    if (x > q.x - .2 && x < q.x + m.w + .2 && q.y <= y + .05 && (g == null || q.y > g)) g = q.y;
  }
  return g;
}
// GFX-JUICE: a soft shadow on the cloud under something floating (a star, a key): smaller and fainter the higher it is
function hopShade(c, V, st, x, y, X, Y, T, w) {
  const gy = hopGround(st, x, y);
  if (gy == null || y - gy > 5 || !V.shadow.c) return;
  const u = 1 - (y - gy) / 5, ww = w * T * (.6 + .4 * u);
  c.globalAlpha = .45 * u;
  hopImg(c, V.shadow, X(x) - ww / 2, Y(gy) - ww * .15 - T * .06, ww);
  c.globalAlpha = 1;
}
function hopDraw(R, dt) {
  const c = R.ctx, V = R.v, st = R.st, C = st.C, p = st.p, T = V.T, calm = hopCalm();
  R.tt = (R.tt || 0) + dt;
  const tt = R.tt;
  // the camera: the pet a third in from the left (looking ahead), its feet a little below the middle; it eases along
  const lead = st.mode == 'one' ? .3 : .4, tx = p.x - V.W * lead / T, ty = p.y;
  if (R.cx == null) { R.cx = tx; R.cy = ty; }
  const e = Math.min(1, dt * 6);
  R.cx += (tx - R.cx) * Math.min(1, dt * 10);
  R.cy += (ty - R.cy) * (p.y < R.cy - 3 ? Math.min(1, dt * 12) : e);
  let sx = 0, sy = 0;
  if (R.shake > 0 && !calm) {
    R.shake = Math.max(0, R.shake - dt * 2);
    sx = Math.sin(st.t * 70) * R.shake * T * .25;
    sy = Math.cos(st.t * 55) * R.shake * T * .2;
  }
  const X = x => (x - R.cx) * T + sx, Y = y => V.base - (y - R.cy) * T + sy;
  // 1. the backdrop (sky, sun, far scenery): one opaque picture that slides very slowly
  let bo = 0;
  if (V.bg) {
    const bw = V.bg.width, o = ((R.cx * T * .03) % bw + bw) % bw;
    bo = Math.round(o);
    c.drawImage(V.bg, -Math.round(o), 0);
    if (bw - o < V.W) c.drawImage(V.bg, Math.round(bw - o), 0);
  } else {
    c.fillStyle = V.sky;
    c.fillRect(0, 0, V.W, V.H);
  }
  // 2. what moves in the sky by itself: drifting clouds, birds by day, fireflies by night (not in calm mode)
  if (V.A) hopScenery(R, c, V, tt, calm, bo);
  else if (!calm) {
    const s = V.drift, w = s.w * V.sc;
    hopImg(c, s, V.W - ((tt * T * .3) % (V.W + w)), V.H * .12, w);
    if (V.dark) {
      for (let i = 0; i < 7; i++) {
        c.globalAlpha = .45 + .45 * Math.sin(tt * 2.3 + i * 1.7);
        hopImg(c, V.dot.y1, ((i * .23 + tt * .015 * (1 + i % 3)) % 1) * V.W, V.H * (.3 + ((i * .37) % 1) * .4) + Math.sin(tt + i) * T * .4, T * .35);
      }
      c.globalAlpha = 1;
    } else {
      for (let i = 0; i < 2; i++) {
        const s = V[(Math.floor(tt * 5 + i * 2) % 2) ? 'bird1' : 'bird0'], u = ((tt * .045 + i * .5) % 1.4) - .2;
        hopImg(c, s, u * V.W, V.H * (.16 + i * .08) + Math.sin(tt * 1.5 + i) * T * .25, s.w * V.sc * (1 - i * .2));
      }
    }
  }
  // 3. the hills and the cloud bank, moving slower than the course (they sink a little as the pet climbs)
  const dv = Math.max(-V.H * .04, Math.min(V.H * .1, (R.cy - 2) * T * .06));
  if (!V.A) hopTile(c, V.farB, R.cx * T * .12, V.H * .86 + dv, V.W);
  if (!V.A && V.nearB) hopTile(c, V.nearB, R.cx * T * .3, V.H + dv * 1.5 + V.nearB.full * .08, V.W);
  const x0 = R.cx - 2, x1 = R.cx + V.W / T + 2, vis = (a, b) => b > x0 && a < x1;
  // HERO-HOP-PLAY: only the 8-tile chunks on the screen are looked at (C.vis), so a longer course costs nothing more a frame; vl(k)
  // lists the things of a kind in them once each (R.vm: the frame each was last listed in)
  const vf = (R.vf = (R.vf || 0) + 1), v0 = Math.max(0, Math.floor(x0 / 8)), v1 = Math.min(C.vis.length - 1, Math.floor(x1 / 8));
  const VM = R.vm || (R.vm = {}), VL = R.vl || (R.vl = {});
  const vl = (k, n) => {
    const out = VL[k] || (VL[k] = []), m = VM[k] && VM[k].length >= n ? VM[k] : (VM[k] = new Int32Array(n));
    out.length = 0;
    for (let i = v0; i <= v1; i++) for (const j of C.vis[i][k]) if (m[j] !== vf) { m[j] = vf; out.push(j); }
    return out;
  };
  // wind (moving lines) and updrafts (rising dots)
  c.globalAlpha = .5;
  c.fillStyle = V.col.w;
  for (const wi of vl('wd', C.winds.length)) {
    const z = C.winds[wi];
    if (!vis(z.x0, z.x1)) continue;
    for (let i = 0; i < (z.x1 - z.x0) * 1.5; i++) {
      const L = z.x1 - z.x0, u = ((i * .37 + st.t * z.s * .35) % 1 + 1) % 1, wx = z.x0 + u * L, wy = 2 + ((i * 1.7) % 5) + (C.floors[0].y - 2);
      c.fillRect(X(wx), Y(wy + Math.sin(i) * .4), T * .9, Math.max(1, T * .06));
    }
  }
  for (const li of vl('lf', C.lifts.length)) {
    const z = C.lifts[li];
    if (!vis(z.x0, z.x1)) continue;
    for (let i = 0; i < (z.x1 - z.x0) * 2; i++) {
      const u = ((i * .29 + st.t * .5) % 1), wx = z.x0 + ((i * .61) % 1) * (z.x1 - z.x0), wy = z.y0 + 4 + u * (z.y1 - z.y0 - 4);
      hopImg(c, V.dot.w, X(wx + Math.sin(st.t * 3 + i) * .2) - T * .1, Y(wy) - T * .1, T * .2);
    }
  }
  c.globalAlpha = 1;
  // floors (a crumbling cloud shakes, drops and fades, and fades back in), springs, switches, gates and doors, keys, flags
  // (GFX-JUICE: the cloud the pet just landed on dips and springs back; the pet rides it)
  // (HERO-HOP: a floor of the world's own shape also squashes a touch as it dips, and a moving one dips too)
  const dipY = R.dip ? R.dip.s.step(dt) * T * .22 : 0, dipJ = dipY ? R.dip.j : -1;
  const plat = (s, x, y, w, dx, dy, d) => {
    if (s.ox == null) return hopImg(c, s, X(x - .2) + dx, Y(y) - T * .25 + dy, (w + .4) * T);
    if (!s.c) return;
    const ww = s.wt * T, hh = ww * s.h / s.w, q = d ? Math.max(-.5, Math.min(1, d / (T * .22))) : 0;
    c.drawImage(s.c, Math.round(X(x - s.ox) + dx - ww * q * .012), Math.round(Y(y) - s.oy * T + dy + hh * q * .05), Math.round(ww * (1 + q * .024)), Math.round(hh * (1 - q * .05)));
  };
  for (const i of vl('fl', C.floors.length)) {
    const f = C.floors[i];
    if (!vis(f.x0, f.x1)) continue;
    let dx = 0, dy = i === dipJ ? dipY : 0, a = 1;
    const t0 = st.crum[i];
    if (t0 != null) {
      const u = st.t - t0, F = HOP_CR.FALL;
      if (u < F) dx = calm ? 0 : Math.sin(u * 55) * T * .05 * (u / F);
      else if (u < F + .45) { dy = (u - F) * (u - F) * 30 * T; a = 1 - (u - F) / .45; }
      else if (u < HOP_CR.BACK - .45) continue;
      else a = 1 - (HOP_CR.BACK - u) / .45;
    }
    // HERO-HOP-PLAY: a blinking cloud flickers (calm: fades) in the last part of its time and is a faint ghost while it is gone,
    // coming back in; a bouncy cloud squashes under the pet
    if (f.k == 'k') {
      const u = hopBlinkU(f, st.t), on = HOP_BLINK;
      if (u < on) { if (u > on - .22) a = calm ? 1 - (u - on + .22) * 2.5 : (Math.floor(st.t * 12) % 2 ? .35 : 1); }
      else a = u > .9 ? .15 + (u - .9) * 8.5 : .15;
    } else if (f.k == 'j' && p.sq > 0 && p.on === i) dy += (1 - p.sq / HOP_P.SQ) * T * .18;
    c.globalAlpha = Math.max(0, Math.min(1, a));
    plat(V.fl[i], f.x0, f.y, f.x1 - f.x0, dx, dy, i === dipJ ? dipY : 0);
  }
  c.globalAlpha = 1;
  for (const si of vl('sp', C.springs.length)) {
    const s = C.springs[si];
    if (!vis(s.x - 1, s.x + 1)) continue;
    const sq = R.boing && R.boing.x == s.x ? 1 - Math.max(0, R.boing.t) * 1.5 : 1;
    const h = 1.2 * T * Math.max(.55, sq);
    hopImg(c, V.spring, X(s.x - .6), Y(s.y) - h + T * .05, 1.2 * T, h);
  }
  for (const di of vl('pd', C.pads.length)) { const d = C.pads[di]; if (vis(d.x0, d.x1)) hopImg(c, V[(st.gates >> d.g) & 1 ? 'pad1' : 'pad0'], X(d.x0 - .1), Y(d.y) - .55 * T, 1.4 * T); }
  for (const i of vl('gt', C.gates.length)) {
    const g = C.gates[i];
    if (vis(g.x0 - 1, g.x1 + 1)) hopImg(c, V[(g.door ? 'door' : 'gate') + ((st.gates >> i) & 1)], X(g.x0 - .2), Y(g.y1) - T * .2, T, 3.5 * T);
  }
  const bob = Math.sin(st.t * 3) * .12;
  for (const ki of vl('ky', C.keys.length)) {
    const q = C.keys[ki];
    if ((st.gates >> q.g) & 1 || !vis(q.x - 1, q.x + 1)) continue;
    hopShade(c, V, st, q.x, q.y, X, Y, T, .9);
    hopImg(c, V.key, X(q.x - .5), Y(q.y + .5 + bob), T);
    const g = (st.t * .7 + q.x * .13) % 1;
    if (g < .3) { c.globalAlpha = Math.sin(g / .3 * Math.PI); hopImg(c, V.glint, X(q.x - .1), Y(q.y + .6 + bob), T * .5); c.globalAlpha = 1; }
  }
  for (const i of vl('cp', C.cps.length)) { const q = C.cps[i]; if (i && vis(q.x - 1, q.x + 1)) hopImg(c, V[i <= st.cp ? 'flag1' : 'flag0'], X(q.x - .3), Y(q.y) - 2 * T, T, 2 * T); }
  if (C.goal && vis(C.goal.x - 2, C.goal.x + 3)) hopImg(c, V.goal, X(C.goal.x - .45), Y(C.goal.y) - 3.5 * T, 2 * T, 3.5 * T);
  // kite clouds with their kites; a cloud that goes round shows its path as faint dots
  for (const i of vl('mv', C.movers.length)) {
    const m = C.movers[i], q = hopMover(m, st.t);
    if (!vis(m.x - 1, m.x + m.w + m.ax + 2 * (m.r || 0) + 2)) continue;
    if (m.r) {
      c.globalAlpha = .35;
      for (let k = 0; k < 12; k++) {
        const a = k * Math.PI / 6;
        hopImg(c, V.dot.w, X(m.x + m.w / 2 + m.r * (1 - Math.cos(a))) - T * .12, Y(m.y + m.r * Math.sin(a) - .3) - T * .12, T * .24);
      }
      c.globalAlpha = 1;
    } else hopImg(c, V.kite, X(q.x + m.w - .4), Y(q.y + 2.6), T, 2 * T);
    plat(V.mv[i], q.x, q.y, m.w, 0, 1000 + i === dipJ ? dipY : 0, 1000 + i === dipJ ? dipY : 0);
  }
  // HERO-HOP: the little birds on the floors: they sit and bob, and fly up and away as the pet comes near (none in calm mode)
  if (V.A && !calm) {
    const pb = R.pb || (R.pb = hopPerch(C)), bs = V.A.bird[0].width * V.sc;
    for (let i = 0; i < pb.length; i++) {
      const b = pb[i];
      if (!b.t && p.x > b.x - 2.6 - i % 3 * .25 && p.x < b.x + 1 && Math.abs(p.y - b.y) < 4) {
        b.t = .001;
        if (!R.pbS || tt - R.pbS > .5) { R.pbS = tt; hopTone(2100 * hopVary(), .05, 0, 'sine', .03, 2700); hopTone(2500 * hopVary(), .06, .07, 'sine', .03, 3000); }
      } else if (b.t && p.x < b.x - 9) b.t = 0;
      if (b.t) b.t += dt;
      if (b.t > 1.6 || !vis(b.x - 1, b.x + 8)) continue;
      const u = b.t, fx = b.x + u * (2.6 + (i % 3) * .5) + u * u * 1.2, fy = b.y + u * (3 + (i % 2)) + u * u * 1.5;
      if (u) {
        c.globalAlpha = Math.max(0, Math.min(1, (1.6 - u) * 2));
        hopImg(c, { c: V.A.bird[1 + (Math.floor(u * 16 + i) % 2)], w: 1, h: 1 }, X(fx) - bs / 2, Y(fy) - bs * .78, bs);
        c.globalAlpha = 1;
      } else hopImg(c, { c: V.A.bird[0], w: 1, h: 1 }, X(b.x) - bs / 2, Y(b.y) - bs * .86 - Math.max(0, Math.sin(tt * 5 + i * 2.1)) * T * (Math.sin(tt * .9 + i) > .6 ? .09 : 0), bs);
    }
  }
  // sparkles, stars (with a glint now and then), puffs
  // (GFX-JUICE: sparkles twinkle, stars rock a little and cast a soft shadow on the cloud under them)
  for (const i of vl('sk', C.spk.length)) {
    const s = C.spk[i];
    if (st.got[i] || !vis(s.x - 1, s.x + 1)) continue;
    const z = calm ? .55 : .55 * (1 + .12 * Math.sin(tt * 5 + i * 1.3));
    hopImg(c, V.spark, X(s.x) - z * T / 2, Y(s.y + bob) - z * T / 2, z * T);
  }
  // (HERO-HOP-PLAY: the hidden things are gems now, with the gem picture of 67d-hop-play.js)
  const gem = V.gem && V.gem.c ? V.gem : V.star;
  for (const i of vl('st', C.stars.length)) {
    const s = C.stars[i];
    if ((st.stars >> i & 1) || !vis(s.x - 1, s.x + 1)) continue;
    hopShade(c, V, st, s.x, s.y, X, Y, T, .9);
    if (calm || !gem.c) hopImg(c, gem, X(s.x - .5), Y(s.y + .5 - bob), T);
    else {
      c.save();
      c.translate(X(s.x), Y(s.y - bob));
      c.rotate(Math.sin(tt * 2.2 + i) * .14);
      c.drawImage(gem.c, -T / 2, -T / 2, T, T);
      c.restore();
    }
    const g = (st.t * .5 + i * .31) % 1;
    if (g < .25 && !calm) { c.globalAlpha = Math.sin(g / .25 * Math.PI); hopImg(c, V.glint, X(s.x + .05), Y(s.y + .65 - bob), T * .55); c.globalAlpha = 1; }
  }
  for (const fi of vl('pf', C.puffs.length)) { const f = C.puffs[fi]; if (vis(f.x - 1, f.x + 1)) hopImg(c, V.puff, X(f.x - .65), Y(hopPuffY(f, st.t) + .65), 1.3 * T); }
  // the pet's soft shadow on the cloud under it: smaller and lighter the higher it is
  const hidden = st.wait == 'fall';
  if (!hidden) {
    const gy = hopGround(st, p.x, p.y);
    if (gy != null && p.y - gy < 7) {
      const u = Math.max(.25, 1 - (p.y - gy) / 6), w = 2.2 * T * V.ps * u;
      c.globalAlpha = u;
      hopImg(c, V.shadow, X(p.x) - w / 2, Y(gy) - w * .15 - T * .06 + (p.gr && p.on === dipJ ? dipY : 0), w);
      c.globalAlpha = 1;
    }
  }
  // the ghost of the best run: the pet's picture, see-through
  const g = R.gh && hopGhostAt(R.gh, st.t);
  if (g && !g.jump && V.pet.happy.c) {
    const wid = HOP_PETW * T * V.ps;
    c.globalAlpha = .38;
    c.drawImage(V.pet.happy.c, X(g.x) - wid / 2, Y(g.y) + T * .08 - wid * .92, wid, wid);
    c.globalAlpha = 1;
  }
  // G-MOVES: the rival bird of a sky race, flying a little over the clouds at its place (its face, drawn once into a picture)
  if (st.boss) {
    const B = HOP_BOSS[st.boss.w], bx = st.boss.x != null ? st.boss.x : hopRivalX(st), gy = hopGround(st, bx, 60);
    const s = hopSprite('rival' + st.boss.w, 100, 100, R.rvf || (R.rvf = GH.face(B[1], 'goggles', B[2])), 1.6 * T); // the face's SVG made once
    R.rvy = gy != null ? gy : R.rvy != null ? R.rvy : p.y;
    const by = R.rvy + 1.6 + (calm ? 0 : Math.sin(tt * 4) * .15);
    hopImg(c, s, X(bx) - .8 * T, Y(by) - .8 * T, 1.6 * T);
  }
  // little bits: dust when landing, sparkles when collecting, the trail, the poof of a fall (sprites)
  R.fx.frame(dt);
  R.fx.step(dt);
  // GFX-JUICE: shaped bits (puffs, stars, sparkles, confetti) from the kit; plain dots for the trail
  if (typeof JFX != 'undefined' && JFX.draw) JFX.draw(c, R.fx, q => (q.k == 'dot' || q.k[1] == ':' ? null : [X(q.x), Y(q.y), q.r * T * 4.4]));
  for (const q of R.fx.list) { // fix v194: a plain loop (no closure made each frame)
    if (q.k[1] == ':') { // HERO-HOP: the world's own landing bits (leaves, petals, flakes, grains, chips, shards): they turn as they fall
      const s = q.r * T * 4.4, b = HOPART.bit(q.k.slice(2), q.c, s);
      c.globalAlpha = Math.min(1, q.life * 3);
      c.save();
      c.translate(X(q.x), Y(q.y));
      c.rotate(q.rot);
      c.drawImage(b, -s / 2, -s / 2, s, s);
      c.restore();
      continue;
    }
    if (q.k != 'dot' && typeof JFX != 'undefined' && JFX.draw) continue;
    c.globalAlpha = Math.min(1, q.life * 2.5);
    const r = q.r * T * (q.grow ? 1 + (1 - q.life) : 1) * 2.2;
    if (q.k == 'star') hopImg(c, V.glint, X(q.x) - r * 1.6, Y(q.y) - r * 1.6, 3.2 * r);
    else hopImg(c, V.dot[q.c] || V.dot.w, X(q.x) - r, Y(q.y) - r, 2 * r);
  }
  c.globalAlpha = 1;
  // GFX-PET: the pet rig (59c-petrig.js) with its costume behind it, moving with its body: runs, hops (a crouch, then a stretch),
  // rises, falls, lands with a squash, says oops when a puff bumps it and cheers at the flag; calm mode keeps the bounces small
  const rg = R.rig;
  if (!hidden && rg && rg.ready) {
    if (!p.gr) R.lvy = p.vy;
    if (st.done) rg.set('cheer');
    else if (st.wait == 'back' || p.kb > 0) rg.set('oops');
    else if (st.wait == 'lift') rg.set('jump');
    else if (p.dsh > 0) rg.set('run', 1.4).face('determined', .3);
    else if (!p.gr) rg.set(p.vy > 0 ? 'jump' : 'fall', Math.min(1, Math.abs(p.vy) / 14));
    else if (Math.abs(p.vx) > .4) rg.set('run', Math.abs(p.vx) / HOP_P.RUN);
    else rg.set('idle');
    rg.look(st.done ? 0 : 1, p.gr ? 0 : p.vy > 0 ? -.7 : .8);
    rg.update(dt, calm);
    rg.draw(c, X(p.x), Y(p.y) + T * .08 + (p.gr && p.on === dipJ ? dipY : 0), HOP_PETW * T * V.ps, { flip: p.face < 0, under: V.cos && V.cos.c, flash: p.kb > 0 && !calm ? Math.min(.55, p.kb * 2) : 0 });
  } else if (!hidden) {
    const s = V.pet.happy;
    R.sq = Math.max(0, (R.sq || 0) - dt * 4);
    R.ant = Math.max(0, (R.ant || 0) - dt);
    // GFX-1: squash on landing (about 15 % flatter, springing back a touch past round), a quick crouch as it leaves the ground
    // GFX-JUICE: the squash is a spring (JFX.spring): harder landings squash more and it wobbles back through round
    const sx = R.sqs ? R.sqs.step(dt) : 0;
    let str = R.sqs ? (p.gr ? 1 - sx * .2 : 1 + Math.min(.12, Math.abs(p.vy) * .008) - sx * .12) :
      p.gr ? 1 - R.sq * .18 + (R.sq > 0 && R.sq < .4 ? Math.sin(R.sq / .4 * Math.PI) * .05 : 0) : 1 + Math.min(.12, Math.abs(p.vy) * .008);
    if (R.ant > 0 && !calm) str = 1 - .16 * Math.sin(R.ant / .09 * Math.PI);
    str = Math.max(.72, Math.min(1.25, str));
    const wid = HOP_PETW * T * V.ps / Math.sqrt(str);
    c.save();
    c.translate(X(p.x), Y(p.y) + T * .08 + (p.gr && p.on === dipJ ? dipY : 0));
    c.rotate(p.gr ? Math.max(-.12, Math.min(.12, p.vx * .012)) : Math.max(-.2, Math.min(.2, p.vx * .02 - p.vy * .004)));
    if (p.face < 0) c.scale(-1, 1);
    if (V.cos && V.cos.c) c.drawImage(V.cos.c, -wid / 2, -wid * str * .92, wid, wid * str);
    if (s.c) c.drawImage(s.c, -wid / 2, -wid * str * .92, wid, wid * str);
    // GFX-1: a short white hit flash when a puff bumps the pet (the tint is made once per picture, JFX.tint)
    if (s.c && p.kb > 0 && !calm && typeof JFX != 'undefined') {
      c.globalAlpha = Math.min(.55, p.kb * 2);
      c.drawImage(JFX.tint(s.c), -wid / 2, -wid * str * .92, wid, wid * str);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  // the helper balloon: offered next to the pet, or carrying it; HERO-HOP-PLAY: a course run's balloon that brought the pet back
  // floats up from it and away (R.balT, set by the event)
  if (st.wait == 'lift' || st.wait == 'offer') {
    const lift = st.wait == 'lift', bx = lift ? p.x - .1 : p.x + 1.4, by = (lift ? p.y + 1.2 : p.y + 1.6) + Math.sin(st.t * 2) * .15;
    hopImg(c, V.balloon, X(bx - 1), Y(by + 3), 2 * T, 3 * T);
  } else if (R.balT > 0) {
    R.balT -= dt;
    const u = 1 - R.balT / 1.4;
    c.globalAlpha = Math.max(0, Math.min(1, R.balT * 2));
    hopImg(c, V.balloon, X(p.x - .9 + (calm ? 0 : u * .6)), Y(p.y + 4.2 + u * (calm ? 1 : 3)), 1.8 * T, 2.7 * T);
    c.globalAlpha = 1;
  }
  // HERO-HOP-PLAY: the sleepy fog rolling in from behind (67d-hop-play.js), and the run bar's places
  if (st.fog && typeof hopFogDraw == 'function') {
    hopFogDraw(R, c, V, X, Y, T, calm, tt);
    hopHudSet(R);
  }
  // foreground clouds that pass in front, low on the screen (faster than the course: they are nearer)
  if (V.A) { // HERO-HOP: the world's own near clouds; they also drift a little by themselves
    const s = V.A.cl[2], w = s.width * V.sc, gap = 26 * T * 1.6, o = R.cx * T * 1.6 + (calm ? 0 : tt * T * .35);
    for (let x = -((o % gap) + gap) % gap - w; x < V.W; x += gap) if (Math.floor((x + o) / gap) % 3 != 1) c.drawImage(s, Math.round(x), Math.round(V.H - w * .2), Math.round(w), Math.round(w * s.height / s.width));
  } else {
    const s = V.fore, w = s.w * V.sc * 1.9, gap = 26 * T * 1.6, o = R.cx * T * 1.6;
    for (let x = -((o % gap) + gap) % gap - w; x < V.W; x += gap) if (Math.floor((x + o) / gap) % 3 != 1) hopImg(c, s, x, V.H - w * .24, w);
  }
  // Lantern night: the dark around the pet
  if (V.lamp) c.drawImage(V.lamp, Math.round(X(p.x) - V.W), Math.round(Y(p.y + .6) - V.H), V.W * 2, V.H * 2);
}
// the bits: [x, y, vx, vy, life, radius, colour, grows]
// (GFX-1: kept in the shared pool, JFX.pool in 59b-fx.js: at most 30 alive, half that while frames are slow; k 'star': a glint)
function hopFx(x, y, n, c, sp, r = .08, grow, k) {
  if (!HP) return;
  if (hopCalm() && n > 3) n = 3;
  HP.fx.burst(x, y, n, c, sp, { r, grow, k, up: sp * .3 });
}
// a pool without the kit (a game file loaded on its own, as in some tests): the old plain list, at most 30
const hopPool = () => (typeof JFX != 'undefined' ? JFX.pool(30) : { list: [], frame() {}, step(dt) { this.list = this.list.filter(q => (q.life -= dt) > 0); },
  each(fn) { this.list.forEach(q => fn(q, 1)); }, burst() {} });
// music (R-03 A1): a gentle loop for each world, made of soft notes; only with Sound effects and Music on and not in calm mode;
// it waits while the course waits (paused, hidden, the balloon's question) and goes quiet under the voice (the shared duck)
const HOP_SCALE5 = [[0, 2, 4, 7, 9, 12, 14, 16, 19], [0, 3, 5, 7, 10, 12, 15, 17, 19]];
const HOP_MEL = [[4, 2, 4, 5, 4, 2, 0, -1, 2, 4, 5, 7, 5, 4, 2, -1], [0, 2, 4, 2, 5, 4, 2, -1, 4, 5, 7, 5, 4, 2, 0, -1],
  [7, 5, 4, 5, 4, 2, 4, -1, 2, 0, 2, 4, 5, 4, 2, -1], [2, 4, 5, 7, 5, 4, 2, 4, 5, 7, 8, 7, 5, -1, 4, -1]];
// per world: [root note, melody, minor (0/1), step in seconds]
const HOP_TUNE = { meadow: [67, 0, 0, .26], peaks: [69, 1, 0, .24], night: [64, 2, 1, .3], rainbow: [72, 3, 0, .24],
  sunset: [65, 1, 0, .28], whirl: [70, 3, 0, .22], aurora: [62, 0, 1, .3], castle: [67, 2, 0, .25] };
function hopMusic(R, run) {
  const a = typeof AC != 'undefined' && AC;
  if (!run || !S.sound || !S.music || hopCalm() || !a || a.state != 'running') { R.mb = 0; return; }
  const [root, mi, minor, step] = HOP_TUNE[R.st.C.W.id], sc = HOP_SCALE5[minor], mel = HOP_MEL[mi];
  if (!R.mb || R.mb < a.currentTime) R.mb = a.currentTime + .05;
  while (R.mb < a.currentTime + .15) {
    const i = R.mi = ((R.mi || 0) + 1) % 64, n = mel[i % 16], t = R.mb - a.currentTime;
    if (n >= 0) tone(NOTE(root + sc[n] + (i >= 32 && i % 2 ? 12 : 0)), step * 1.6, t, 'triangle', .028);
    if (i % 4 == 0) tone(NOTE(root - 24 + [0, 5, 7, 5][(i >> 4) % 4]), step * 3.6, t, 'sine', .04);
    R.mb += step;
  }
}
/* ---- the screens ---- */
const hopStarChip = (n, of = 3, id = 'hpst') => `<span class="stat star" id="${id}" aria-label="Stars found">${ico('star', 32)}<b>${n}/${of}</b></span>`;
const hopPetPic = () => {
  const w = S.wear || {};
  return petSVG(S.pet, stage(S.stars), 'happy', { hat: wearOf(w.hat), toy: wearOf(w.toy) });
};
const hopCosPic = (id, cls = 'hp-cos') => (HOP_COSTUME[id] ? `<svg class="art ${cls}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${HOP_COSTUME[id]()}</svg>` : '');
// a shop card's picture: the costume on a soft pet-shaped stand
const hopShopPic = id => `<svg class="art hp-wart" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${HOP_COSTUME[id] ? HOP_COSTUME[id]() : ''}` +
  `${ghShad(100, 184, 44, 6)}${ghE(100, 146, 40, 38, 'w3')}${ghE(98, 144, 37, 35, 'w2')}${ghC(100, 86, 36, 'w3')}${ghC(98, 84, 33, 'w2')}${ghE(86, 70, 10, 6, 'w', .8, -30)}</svg>`;
function hopMenu(world) {
  const r = hopS(), nw = HOP_WORLDS.length;
  if (world != null && world >= 0 && world < nw && hopOpen(HOP_COURSES[world * 6], r)) r.world = world;
  const W = HOP_WORLDS[r.world], cur = HOP_BY[r.cur], all = hopStarsAll(r), done = hopDone(r), one = r.mode == 'one', cash = hopWallet(r);
  const day = hopToday(r), dc = HOP_BY[day.c], tw = HOP_TWB[day.tw], need = hopTwNeed(day.tw, day.c);
  save();
  /* HERO-HOP: a picture-first menu. The world's own scene with its level path: every course a platform of the world with its
     number, its stars and its medal, hop arcs from one to the next, the pet standing on the course Play starts; one big Play
     button; every world a little scene of its own. The pictures are HOPART's, painted once the screen is up (hopMenuPaint). The
     words are the ones the menu had; a course's time line and a locked world's line are still read out (visually hidden). */
  const art = typeof HOPART != 'undefined', pet = `<span class="hp-pet" aria-hidden="true">${hopCosPic(r.wear)}${hopPetPic()}</span>`;
  const cline = c => (hopOpen(c, r) ? (hopBv(r, c) ? 'Best ' + hopTime(hopBv(r, c)) : 'Gold in ' + hopGold(c) + ' s') : 'Finish the course before');
  const wcard = (w, i) => {
    const open = hopOpen(HOP_COURSES[i * 6], r), got = HOP_COURSES.filter(c => c.w == i).reduce((a, c) => a + hopSkN(r, c), 0);
    return `<button class="hp-world${i == r.world ? ' on' : ''}${open ? '' : ' lock'}" data-w="${i}" aria-pressed="${i == r.world}">` +
      `<span class="hp-wpic" style="--gh-a:var(--sc-${w.sky[0]});--gh-b:var(--sc-${w.sky[1]})">${art ? `<canvas class="hp-wcv" data-wi="${i}" aria-hidden="true"></canvas>` : hopWorldPic(w)}` +
      `${open ? '' : `<span class="hp-wlock">${ico('lock', 22)}</span>`}</span><span class="hp-wname">${esc(w.name)}</span>` +
      `<span class="hp-wsub${open ? '' : ' hp-sr'}">${open ? `${ico('star', 18)}<b>${got}</b> of 18` : 'Finish the world before'}</span></button>`;
  };
  const ccard = c => {
    const open = hopOpen(c, r), md = r.medal[c.id] || 0, on = c.id == r.cur;
    return `<button class="hp-crs${open ? '' : ' lock'}${on ? ' on' : ''}${r.best[c.id] ? ' done' : ''}" data-c="${c.id}" data-ok="${open ? 1 : 0}">` +
      `<span class="hp-npic"><canvas class="hp-ncv" aria-hidden="true"></canvas>${on ? pet : ''}<span class="hp-cn">${open ? c.i % 6 + 1 : ico('lock', 22)}</span>` +
      `${md ? `<span class="hp-md m${md}">${ico('medal', 24)}</span>` : ''}</span>` +
      `<span class="hp-ci"><b>${esc(c.name)}</b><span class="hp-sr">${cline(c)}</span></span>` +
      `<span class="hp-cr">${open ? UI.stars(hopSkN(r, c), 3, 20) : ''}</span></button>`;
  };
  const trail = t => {
    const ok = all >= t[2];
    return `<button class="hp-tr${t[0] === r.trail ? ' on' : ''}${ok ? '' : ' lock'}" data-tr="${t[0]}" aria-pressed="${t[0] === r.trail}">` +
      `<span class="hp-dot hp-t-${t[0]}" aria-hidden="true"></span><span>${esc(t[1])}</span>` +
      `${ok ? '' : `<small>${ico('star', 16)}${t[2]}</small>`}</button>`;
  };
  const wear = w => {
    const own = !!r.own[w[0]], on = r.wear === w[0];
    return `<button class="hp-wear${on ? ' on' : ''}${own || cash >= w[2] ? '' : ' lock'}" data-wear="${w[0]}" aria-pressed="${on}">` +
      `<span class="hp-wpet">${hopShopPic(w[0])}</span><span class="hp-wn">${esc(w[1])}</span>` +
      `<span class="hp-wp">${own ? (on ? 'Wearing' : 'Wear it') : `${ico('star', 18)}<b>${w[2]}</b>`}</span></button>`;
  };
  const seasons = HOP_SEASONS.map(([w0, t], k) => `<h2 class="hp-h">${esc(t)}</h2><div class="hp-worlds">` +
    HOP_WORLDS.slice(w0, (HOP_SEASONS[k + 1] || [nw])[0]).map((w, j) => wcard(w, w0 + j)).join('') + '</div>').join('');
  view(`${GH.top('hop')}<div class="scroll hp-menu">
  <section class="hp-hero hp-stage${HOP_DARK[W.id] ? ' dark' : ''}" style="--gh-a:var(--sc-${W.sky[0]});--gh-b:var(--sc-${W.sky[1]})"><canvas class="hp-scn" id="hpscn" aria-hidden="true"></canvas>
   <div class="hp-shead"><h2 class="hp-h">${esc(W.name)}: ${esc(W.adds.toLowerCase())}</h2><p class="hp-hl">${ico('star', 22)}<b>${all}</b> of ${HOP_COURSES.length * 3} stars found</p><p class="hp-hl">${ico('trophy', 22)}<b>${done}</b> of ${HOP_COURSES.length} courses</p></div>
   <div class="hp-crss">${HOP_COURSES.filter(c => c.w == r.world).map(ccard).join('')}</div>
   <div class="hp-playrow">${cur.w == r.world ? '' : pet}${UI.btn('Play ' + cur.name, { kind: 'primary', size: 'lg', icon: 'play', id: 'hopgo', wide: true })}<span class="hp-best">${ico(hopBv(r, cur) ? 'timer' : 'medal', 24)}<b>${cline(cur)}</b></span></div></section>
  ${seasons}
  <p class="hp-goal" id="hpgoal"><span class="hp-hi">${ico('target', 22)}</span><span><b>Next goal:</b> ${esc(hopGoal(r))}</span></p>
  <section class="hp-day" aria-label="Today's twist"><div class="hp-dtx"><h2 class="hp-h">Today's twist: ${esc(tw[1])}</h2>
   <p>${esc(tw[2])} The course: <b>${esc(dc.name)}</b>.${need ? ` Catch ${need} sparkles.` : ''}</p>
   <p class="hp-dst">${day.done ? `${ico('check', 20)} Done today! A new twist comes tomorrow.` : `${ico('star', 20)} Finish it for 2 bonus stars.`}</p></div>
   ${UI.btn('Play the twist', { kind: day.done ? 'soft' : 'primary', size: 'lg', icon: 'play', id: 'hptw' })}</section>
  <section class="hp-opts"><h2 class="hp-h">How do you hop?</h2>
   <div class="hp-mode">${UI.seg([['one', 'One-touch'], ['free', 'Free move']], r.mode, { id: 'hpmode', label: 'How to hop' })}
   <p>${one ? (typeof HOP_W2 != 'undefined' ? (HOP_W2 ? HOP_W2T.one : 'One-touch: your pet runs by itself. Tap anywhere to hop.') : 'One-touch: your pet runs by itself. Tap anywhere to hop. Hold to float down slowly.') :
    'Free move: the arrows walk left and right. Jump hops; hold it longer to hop higher. Go back for a star you missed!'}</p></div></section>
  ${hopBossCard(r.world, r)}
  <h2 class="hp-h">Costumes for your pet</h2><p class="hp-cash" id="hpcash">${ico('star', 26)}<span><b>${cash}</b> stars to spend. Stars come from the stars you find, gold medals and today's twist.</span></p>
  <div class="hp-wears"><button class="hp-wear${r.wear === 'none' ? ' on' : ''}" data-wear="none" aria-pressed="${r.wear === 'none'}"><span class="hp-wpet">${hopShopPic('none')}</span>` +
    `<span class="hp-wn">No costume</span><span class="hp-wp">${r.wear === 'none' ? 'Wearing' : 'Wear it'}</span></button>${HOP_WEAR.map(wear).join('')}</div>
  <h2 class="hp-h">Sparkle trail</h2><div class="hp-trs">${HOP_TRAILS.map(trail).join('')}</div>
  <ul class="hp-how">${[['flag', 'Hop to the checkered flag.'], ['star', 'Three stars hide on every course. Look up high and down low!'],
    ['replay', 'Fall off? No problem: you start again at the last little flag.'], ['medal', 'Be quick for a gold medal. Race the ghost of your best run!']]
    .concat(hopDashOpen(r) ? [['arrow-right', 'In the air, tap Dash to shoot ahead.']] : []).map(([i, t]) => `<li><span class="hp-hi">${ico(i == 'flag' ? 'target' : i, 22)}</span><span>${esc(t)}</span></li>`).join('')}</ul></div>`);
  GH.wire({ back: () => gameRoom() });
  if (art) hopMenuPaint(r);
  $('#hopgo').onclick = () => hopTry(r.cur);
  $('#hptw').onclick = () => hopTry(day.c, day.tw);
  $('#hpboss').onclick = () => {
    const w = r.world;
    if (!hopBossOpen(w, r)) {
      SFX.wrong();
      fb(`Finish ${hopBossCourse(w).name} to meet ${HOP_BOSS[w][0]}!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    hopBossMenu(w);
  };
  // G-MOVES: the Dash card, once
  if (hopDashOpen(r) && !r.mv) GH.moveNew({ name: 'Dash', icon: 'arrow-right', line: 'In the air, tap Dash to shoot ahead!', done: () => { r.mv = 1; save(); } });
  $$('[data-c]').forEach(b => b.onclick = () => {
    const c = HOP_BY[b.dataset.c];
    if (!hopOpen(c, r)) {
      SFX.wrong();
      fb(`Finish ${HOP_COURSES[c.i - 1].name} to open ${c.name}!`, 'warn long', 2600);
      return;
    }
    r.cur = c.id;
    save();
    hopTry(c.id);
  });
  $$('[data-w]').forEach(b => b.onclick = () => {
    const i = +b.dataset.w;
    if (!hopOpen(HOP_COURSES[i * 6], r)) {
      SFX.wrong();
      fb(`Finish ${HOP_WORLDS[i - 1].name} to open ${HOP_WORLDS[i].name}!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    r.world = i;
    // HERO-HOP: the pet goes to the world picked: Play starts its next course (the first one not finished yet, else its first)
    if (HOP_BY[r.cur].w != i) r.cur = (HOP_COURSES.find(c => c.w == i && hopOpen(c, r) && !r.best[c.id]) || HOP_COURSES[i * 6]).id;
    save();
    hopKeep(() => hopMenu());
  });
  $$('[data-tr]').forEach(b => b.onclick = () => {
    const t = HOP_TRAILS.find(x => x[0] === b.dataset.tr);
    if (all < t[2]) {
      SFX.wrong();
      fb(`Find ${t[2] - all} more stars for the ${t[1]} trail!`, 'warn long', 2600);
      return;
    }
    SFX.pop(3);
    r.trail = t[0];
    save();
    hopKeep(() => hopMenu());
  });
  $$('[data-wear]').forEach(b => b.onclick = () => {
    const id = b.dataset.wear, w = HOP_WEARB[id];
    if (id == 'none' || r.own[id]) {
      SFX.pop(3);
      r.wear = id;
    } else if (hopBuy(r, id)) {
      SFX.coin();
      SFX.chime();
      fb(`You got the ${w[1]}! Your pet wears it now.`, 'good', 2400);
    } else {
      SFX.wrong();
      fb(`You need ${w[2] - cash} more stars for the ${w[1]}. Find stars, win gold medals and play today's twist!`, 'warn long', 3000);
      return;
    }
    save();
    hopKeep(() => hopMenu());
  });
  UI.segOn($('#hpmode'), v => {
    r.mode = v;
    save();
    hopKeep(() => hopMenu());
  });
}
// redraw the menu and keep the scroll place
function hopKeep(f) {
  const y = $('.scroll') ? $('.scroll').scrollTop : 0;
  f();
  if ($('.scroll')) $('.scroll').scrollTop = y;
}
function hopTry(id, tw) {
  if (ptLeft() <= 0) {
    SFX.wrong();
    fbSay(ptWhyNot(), 'warn long', 3000);
    return;
  }
  SFX.whoosh();
  hopPlay(id, tw);
}

/* ---- a course ---- */
function hopStop() {
  if (!HP) return;
  cancelAnimationFrame(HP.raf);
  clearTimeout(HP.endT);
  removeEventListener('resize', HP.rs);
  removeEventListener('keydown', HP.kd);
  removeEventListener('keyup', HP.ku);
  HP = null;
}
function hopMsg(t, ms = 1300, cls = '') {
  const m = $('#hpmsg');
  if (!m) return;
  m.textContent = t;
  m.className = 'hp-msg on' + (cls ? ' ' + cls : '');
  clearTimeout(m._t);
  m._t = setTimeout(() => m.classList.remove('on'), ms);
}
function hopPlay(id, tw, race) {
  const r = hopS(), c = HOP_BY[id], mode = r.mode, W = HOP_WORLDS[c.w];
  const boss = !!race && hopBossCourse(c.w) === c && hopBossOpen(c.w, r), twist = boss ? null : HOP_TWB[tw], dash = hopDashOpen(r); // G-MOVES
  if (boss) HP_BOSSC = id;
  if (!twist) {
    r.cur = id;
    r.world = c.w;
  }
  save();
  // HERO-HOP-PLAY: the run's rules first (the help level and the grade's length; the run bar needs them)
  const st = hopNew(id, { mode, tw: twist && twist[0], dash, boss: boss ? { w: c.w, n: hopNum(hopBossRec(c.w, r).n, 0, 999) } : null,
    as: typeof hopAsLevel == 'function' ? hopAsLevel(r) : 3, gv: hopGV() }), vk = st.gv ? id + '~' + st.gv : id;
  const btn = (bid, icon, aria, txt) => `<button class="hp-btn" id="${bid}" data-k="${bid.slice(2)}" aria-label="${aria}">${ico(icon, 44)}` +
    `${txt ? `<span>${txt}</span>` : ''}</button>`;
  view(`${GH.top('hop', { play: true, hud: true, sub: boss ? `Race ${HOP_BOSS[c.w][0]}: ${c.name}` : twist ? twist[1] + ': ' + c.name : c.name, chips: hopStarChip(0) + UI.chip('timer', '0:00', { id: 'hpclk', aria: 'Course time' }) })}
  <div class="hpg hp-${mode} hp-w-${W.id}" id="hp"><canvas id="hpcv"></canvas><div class="hp-msg" id="hpmsg" aria-live="polite"></div>${typeof hopHud == 'function' ? hopHud(st) : ''}
  <div class="hp-ctl">${mode == 'free' ? btn('hpl', 'arrow-left', 'Walk left') + btn('hpr', 'arrow-right', 'Walk right') : ''}${btn('hpj', 'arrow-up', 'Hop', mode == 'free' ? 'Jump' : 'Hop')}${dash ? btn('hpd', 'arrow-right', 'Dash', 'Dash') : ''}</div>
  <div class="hp-offer" id="hpoffer" hidden><div class="hp-ocard" role="dialog" aria-label="The helper balloon">
   <svg class="art hp-obal" viewBox="0 0 80 120" aria-hidden="true" focusable="false">${HOP_ART.balloon()}</svg>
   <p>Need a lift? The balloon can carry you to the next flag.</p>
   <div class="hp-oacts">${UI.btn('Yes, please', { kind: 'primary', size: 'lg', icon: 'balloon', id: 'hpyes' })}${UI.btn('No, thanks', { size: 'lg', icon: 'replay', id: 'hpno' })}</div></div></div></div>`);
  const cv = $('#hpcv');
  cv.setAttribute('role', 'img'); // G-MOVES: the course canvas has a name (P6-01, like Hill Climb's)
  cv.setAttribute('aria-label', 'The clouds and your pet');
  HP = { st, c, r, cv, ctx: cv.getContext('2d', { alpha: false }), ptr: {}, key: {}, pend: false, acc: 0, last: 0, raf: 0, paused: false,
    ft: [], fi: [], q: 1, fc: 0, qAt: 0, fx: hopPool(), shake: 0, sec: -1, said: {},
    rec: hopRecNew(), gh: twist || boss ? null : hopGhostIn(r.ghost[vk]), ghMs: hopBv(r, c, st.gv), dpend: false,
    // GFX-JUICE: the pet's squash spring, and the cloud that dips under a landing
    sqs: typeof JFX != 'undefined' ? JFX.spring(300, 13) : null, dip: typeof JFX != 'undefined' ? { j: -1, s: JFX.spring(170, 9) } : null };
  hopRec(HP.rec, st);
  hopSize(HP);
  HP.rs = () => { if (HP) hopSize(HP); };
  addEventListener('resize', HP.rs);
  // input: one-touch takes a touch anywhere (several fingers at once are fine); free move uses the buttons; keys work too
  const box = $('#hp'), keyOf = e => {
    const b = e.target.closest && e.target.closest('.hp-btn');
    if (b) return b.dataset.k;
    return mode == 'one' ? 'j' : '';
  };
  const show = () => {
    const on = new Set(Object.values(HP.ptr).concat(Object.keys(HP.key).filter(k => HP.key[k])));
    for (const k of ['l', 'r', 'j', 'd']) if ($('#hp' + k)) $('#hp' + k).classList.toggle('on', on.has(k));
    HP.on = on;
  };
  box.addEventListener('pointerdown', e => {
    if (!HP || e.target.closest('.gh-top, .hp-offer')) return;
    e.preventDefault();
    const k = keyOf(e);
    if (!k) return;
    HP.ptr[e.pointerId] = k;
    if (k == 'j') HP.pend = true;
    if (k == 'd') HP.dpend = true;
    try { box.setPointerCapture(e.pointerId); } catch (x) {}
    show();
  });
  const up = e => {
    if (!HP) return;
    delete HP.ptr[e.pointerId];
    show();
  };
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  box.addEventListener('contextmenu', e => e.preventDefault());
  const KEYS = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'j', ' ': 'j', d: 'd', D: 'd', Shift: 'd' };
  HP.kd = e => {
    if (!HP || !KEYS[e.key] || (mode == 'one' && KEYS[e.key] != 'j' && KEYS[e.key] != 'd') || (KEYS[e.key] == 'd' && !dash)) return;
    if (KEYS[e.key] == 'j' && !HP.key.j) HP.pend = true;
    if (KEYS[e.key] == 'd' && !HP.key.d) HP.dpend = true;
    HP.key[KEYS[e.key]] = 1;
    show();
  };
  HP.ku = e => { if (HP && KEYS[e.key]) { HP.key[KEYS[e.key]] = 0; show(); } };
  addEventListener('keydown', HP.kd);
  addEventListener('keyup', HP.ku);
  show();
  $('#hpyes').onclick = () => hopAnswer(true);
  $('#hpno').onclick = () => hopAnswer(false);
  GH.wire({quit: () => hopQuit(), hold: on => {
    if (!HP) return;
    HP.paused = on;
    HP.ptr = {};
    show();
  } });
  gtStart('#gtm', () => hopTimeUp());
  const first = !r.runs && !c.i;
  setTimeout(() => {
    if (!HP || HP.st !== st) return;
    const tip = boss ? `${HOP_BOSS[c.w][0]}: ${HOP_BOSS[c.w][3]}` : twist ? twist[1] + '!' : c.w && !HOP_COURSES.slice(0, c.i).some(x => x.w == c.w && r.best[x.id]) ? ['', 'Tap again in the air to hop higher!',
      'Hop onto a kite cloud for a ride!', 'Step on the red switch to open the gate!', 'Clouds with cracks crumble: keep hopping!',
      'Ride a cloud that goes round and round!', 'Grab the key to open the door!', 'All the tricks together. You can do it!'][c.w] : HP.gh ? 'Race your ghost!' : '';
    hopMsg(first || !tip ? (mode == 'one' ? 'Tap to hop!' : 'Arrows to walk, Jump to hop!') : tip, 2400);
    if (st.fog && !r.best[id] && typeof hopTipShow == 'function') hopTipShow(); // HERO-HOP-PLAY: tap for a small hop, hold for a big one
    if (S.voice) say(first ? 'Tap to hop! Find the three stars and reach the flag!' : twist ? twist[2] : tip || c.name);
  }, 250);
  const loop = ts => {
    if (!HP || HP.st !== st) return;
    if (!document.getElementById('hpcv')) return hopStop();
    const t0 = hopNow(), dt = HP.last ? Math.min(.1, (ts - HP.last) / 1000) : 0;
    if (HP.last) {
      HP.fi.push(ts - HP.last);
      if (HP.fi.length > 240) HP.fi.shift();
    }
    HP.last = ts;
    const run = HP.ready && !document.hidden && !HP.paused && !GH.held && !st.done && !st.fail && st.wait != 'offer';
    hopMusic(HP, run);
    // GFX-JUICE: a hit-pause (a star, the flag) holds the world for a few frames; the bits and the pet hold too
    const hold = typeof JFX != 'undefined' && JFX.held();
    if (run && !hold) {
      HP.acc += dt * HOP_DEV.fast;
      let n = 0;
      while (HP.acc >= HOP_DT && n < 8 * HOP_DEV.fast && !st.done && !st.fail && st.wait != 'offer') {
        const on = HP.on || new Set();
        HP.lv = st.p.vy; // GFX-JUICE: the speed just before a landing (how hard the pet squashes and the cloud dips)
        hopStep(st, { jump: HP.pend || on.has('j'), dir: (on.has('r') ? 1 : 0) - (on.has('l') ? 1 : 0), dash: HP.dpend });
        hopRec(HP.rec, st);
        HP.pend = false;
        HP.dpend = false;
        hopEvents();
        HP.acc -= HOP_DT;
        n++;
      }
      HP.acc = Math.min(HP.acc, HOP_DT);
    }
    if (HP.boing) HP.boing.t -= dt;
    hopDraw(HP, HP.ready && !hold ? dt : 0);
    HP.ft.push(hopNow() - t0);
    if (HP.ft.length > 240) HP.ft.shift();
    // a slow tablet: fewer pixels (down to 60 %) when frames take long; back up when there is time to spare
    if (++HP.fc % 30 == 0 && HP.fi.length >= 30 && HP.fc - HP.qAt >= 30) {
      const med = HP.fi.slice(-30).sort((a, b) => a - b)[15], q = HP.q;
      if (med > 26 && HP.q > .6) HP.q = Math.max(.6, HP.q - .15);
      else if (med < 18 && HP.q < 1 && HP.fc - HP.qAt > 300) HP.q = Math.min(1, HP.q + .1);
      if (HP.q != q) {
        HP.qAt = HP.fc;
        hopSize(HP);
      }
    }
    HP.raf = requestAnimationFrame(loop);
  };
  HP.raf = requestAnimationFrame(loop);
}
// what happened in the course: sounds, bits, messages, the chips
const HOP_SCALE = [72, 74, 76, 79, 81, 84, 86, 88];
function hopEvents() {
  const st = HP.st, p = st.p, tr = HOP_TRAILS.find(t => t[0] === HP.r.trail);
  for (const [k, a] of st.ev) {
    if (k == 'jump' || k == 'jump2') {
      const v = hopVary(); // GFX-JUICE: never quite the same hop twice
      hopTone((k == 'jump' ? 330 : 520) * v, .12, 0, 'sine', .07, (k == 'jump' ? 640 : 980) * v);
      HP.ant = .09;
      if (HP.rig) HP.rig.jump();
      // HERO-HOP: the floor gives a little as the pet pushes off, and throws up a bit or two of the world
      if (k == 'jump' && HP.dip && !hopCalm() && HP.lastOn >= 0) { HP.dip.j = HP.lastOn; HP.dip.s.kick(2.2); }
      if (k == 'jump' && typeof HOPART != 'undefined' && !hopCalm()) { const b = HOPART.land(st.C.W.id)[1]; if (b) HP.fx.burst(p.x, p.y + .05, 2, b[1], 1.2, { r: .1, k: b[0], up: .8, g: -7, vr: 7, life: .45 }); }
      if (tr && tr[3]) hopFx(p.x, p.y + .2, 4, tr[0] == 'rainbow' ? ['r', 'o', 'y', 'g', 'b', 'v'][Math.floor(st.t * 7) % 6] : tr[3], 1.2, .1);
    } else if (k == 'spring') {
      hopTone(220 * hopVary(), .3, 0, 'triangle', .08, 900);
      hopBuzz(12);
      HP.boing = { x: hopSpringAt(st), t: .3 };
      if (HP.rig) HP.rig.face('surprised', .5);
      HP.shake = .5;
      hopMsg('Boing!', 700);
    } else if (k == 'land') {
      // GFX-JUICE: a puff of the cloud's own colour, a squash with a spring in it, the cloud dips under the pet, a soft thud
      const hard = Math.max(0, -(HP.lv || 0)), pal = HP.st.C.W.cloud[0];
      // (HERO-HOP: every world throws up its own bits: petals and leaves, snow, star dust, sprinkles, sand, wood chips, ice, stone)
      if (!hopCalm() && typeof HOPART != 'undefined') {
        for (const [bk, bc, bn] of HOPART.land(st.C.W.id)) {
          if (bk == 'puff') HP.fx.burst(p.x, p.y + .05, bn + (hard > 6 ? 1 : 0), bc, 1.5, { r: .15, grow: 1, k: 'puff', up: .3, drag: 3 });
          else HP.fx.burst(p.x, p.y + .1, bn + (hard > 6 ? 2 : 0), bc, 2 + Math.min(1.5, hard * .12), { r: bk[1] == ':' ? .1 : .085, k: bk, up: 2.2, g: -9, drag: 1.2, vr: 8, life: .55 });
        }
      } else if (!hopCalm()) HP.fx.burst(p.x, p.y + .05, hard > 6 ? 6 : 4, pal, 1.4, { r: .16, grow: 1, k: 'puff', up: .3, drag: 3 });
      HP.sq = 1;
      if (HP.rig) HP.rig.land(Math.min(1, Math.abs(HP.lvy || 0) / 16));
      if (HP.sqs) HP.sqs.kick((hopCalm() ? .5 : 1) * Math.min(13, 3 + hard * .55));
      if (HP.dip && !hopCalm() && p.on >= 0) { HP.dip.j = p.on; HP.dip.s.kick(Math.min(9, 2 + hard * .45)); }
      if (hard > 5) hopTone(150 * hopVary(), .08, 0, 'sine', .05, 90);
    } else if (k == 'spk') {
      // HERO-HOP: sparkles caught one after another ring up the scale from its first note (a pause starts it again), and the big
      // stars of a night sky light up one after another with them
      HP.chN = st.t - (HP.chT == null ? -9 : HP.chT) < 1.1 ? HP.chN + 1 : 0;
      HP.chT = st.t;
      if (HP.chime) HP.chime[HP.chN % 5] = 1;
      hopTone(NOTE(HOP_SCALE[HP.chN % 8] + 12) * hopVary(.01), .09, 0, 'sine', .06);
      if (HP.chN % 8 > 3) hopTone(NOTE(HOP_SCALE[HP.chN % 8] + 24), .12, .02, 'triangle', .025);
      hopFx(p.x, p.y + .8, 3, 'y', 2, .09, false, 'spark');
    } else if (k == 'star') {
      if (HP.rig) HP.rig.face('happy', .9);
      if (typeof JFX != 'undefined') { JFX.sfx('star'); JFX.hit(70); } else SFX.star(); // GFX-JUICE: a hit-pause, shaped stars, a buzz
      if (HP.fx.burst) HP.fx.burst(p.x, p.y + .8, hopCalm() ? 3 : 8, 'y', 3, { r: .14, k: 'star', vr: 7, up: 1, g: -4 });
      hopFx(p.x, p.y + .8, 4, 'w', 1.8, .12, false, 'spark');
      hopBuzz(15);
      hopFly('#hpst');
      const n = hopBits(st.stars);
      // HERO-HOP-PLAY: the hidden things are gems: a gem pops up (its words wait for the owner)
      if (typeof hopPop == 'function') hopPop('gem', n == 3 ? HOP_W2T.gems : HOP_W2T.gem); else hopMsg(n == 3 ? 'All three stars!' : `A star! ${n} of 3`, 1400, 'big');
      UI.setChip($('#hpst'), n + '/3');
    } else if (k == 'puff') {
      SFX.giggle();
      HP.shake = .6;
      hopBuzz(20);
      hopMsg('Boing! A friendly puff.', 1000);
    } else if (k == 'gate') {
      hopTone(300, .3, 0, 'triangle', .08, 120);
      hopMsg(st.C.gates[a].door ? 'Grab the key to open the door!' : 'Step on the switch to open the gate!', 1800);
    } else if (k == 'key') {
      [0, 4, 7, 12].forEach((d, i) => hopTone(NOTE(76 + d), .14, i * .06, 'triangle', .06));
      if (HP.rig) HP.rig.face('happy', .9);
      hopFx(p.x, p.y + .8, 6, 'y', 2.4, .11, false, 'spark');
      hopBuzz(12);
      hopMsg('The key! The door is open.', 1300);
    } else if (k == 'crumble') {
      noise(.18, 0, .03, 900, 400);
      if (!hopCalm()) hopFx(p.x, p.y - .1, 3, 'w2', 1, .1);
    } else if (k == 'switch') {
      hopTone(660, .08, 0, 'square', .04);
      hopTone(990, .14, .08, 'triangle', .06);
      hopMsg('The gate is open!', 1200);
    } else if (k == 'cp') {
      [0, 4, 7].forEach((d, i) => hopTone(NOTE(79 + d), .12, i * .07, 'triangle', .06));
      if (st.wait != 'lift') hopMsg('Checkpoint!', 900);
      if (!hopCalm() && HP.fx.burst) HP.fx.burst(st.C.cps[a].x, st.C.cps[a].y + 1.6, 10, ['y', 'p', 'c', 'g'], 2.2, { r: .1, k: 'conf', vr: 9, up: 1.5, g: -5, drag: 1, life: .9 });
    } else if (k == 'fall') {
      noise(.25, 0, .06, 300, 1400);
      hopTone(500, .25, 0, 'sine', .05, 200);
      hopFx(p.x, Math.max(p.y, st.C.cps[st.cp].y - 2), 6, 'w', 2, .25, true, 'puff');
    } else if (k == 'back') hopMsg(st.cpF[st.cp] >= 3 ? '' : 'Whoops! Try again from the flag.', 1100);
    else if (k == 'offer') {
      SFX.pop(3);
      const o = $('#hpoffer');
      if (o) o.hidden = false;
      if (S.voice) say('Need a lift? The balloon can carry you to the next flag.');
    } else if (k == 'lift') SFX.chime();
    else if (k == 'goal') {
      hopMsg('You made it!', 1500, 'big');
      SFX.fanfare();
      // GFX-JUICE: the flag: a longer hit-pause, confetti over the whole screen, a buzz
      if (typeof JFX != 'undefined') { JFX.hit(120); const q = hopScr(); if (q) JFX.pop(q[0], q[1], 'confetti'); }
      hopBuzz(30);
      gtStop();
      HP.endT = setTimeout(() => { if (HP && HP.st === st) (st.boss ? hopBossEnd() : hopFinish()); }, hopCalm() ? 400 : 1300);
    } else if (k == 'dash') { // G-MOVES
      hopTone(440 * hopVary(), .14, 0, 'triangle', .07, 1200);
      if (!hopCalm()) hopFx(p.x - .4, p.y + .5, 5, 'w', 2, .12, true, 'puff');
    } else if (k == 'rival') hopMsg(`${HOP_BOSS[st.boss.w][0]} is at the flag! Keep going!`, 2200);
    else if (typeof hopEv2 == 'function') hopEv2(k, a, st); // HERO-HOP-PLAY: balloons, the fog, a failed run, bouncy clouds
  }
  st.ev.length = 0;
  if (p.gr) HP.lastOn = p.on;
  const s = Math.floor(st.t);
  if (s != HP.sec) {
    HP.sec = s;
    const el = $('#hpclk b');
    if (el) el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
}
// GFX-JUICE: a pitch a few per cent off each time (repeats never sound canned), a short buzz where the Game Room allows it, and the
// pet's place on the page (for the bits drawn over the whole screen)
let HOP_VN = 7; // (a fixed little sequence of numbers: nothing in Sky Hop is left to chance)
const hopVary = (a = .04) => 1 + ((HOP_VN = (HOP_VN * 16807) % 2147483647) / 2147483647 - .5) * 2 * a;
const hopBuzz = ms => { if (typeof JFX != 'undefined') JFX.buzz(ms); };
function hopScr() {
  const R = HP, V = R && R.v;
  if (!V || typeof JFX == 'undefined' || !R.cv || R.cx == null) return null;
  const b = JFX.rect(R.cv), k = b.width / V.W, p = R.st.p;
  return [b.left + (p.x - R.cx) * V.T * k, b.top + (V.base - (p.y + 1 - R.cy) * V.T) * k];
}
// GFX-1: a star flies from the pet to its chip in the top bar (JFX.fly: off in calm mode)
function hopFly(to) {
  const R = HP, V = R && R.v;
  if (!V || typeof JFX == 'undefined' || !R.cv) return;
  const b = JFX.rect(R.cv), T = V.T, p = R.st.p, k = b.width / V.W; // fix v194: measured once per screen size
  JFX.fly(b.left + ((p.x - R.cx) * T) * k, b.top + (V.base - (p.y + 1 - R.cy) * T) * k, to, 'star');
}
const hopSpringAt = st => {
  let best = null;
  for (const s of st.C.springs) if (!best || Math.abs(s.x - st.p.x) < Math.abs(best.x - st.p.x)) best = s;
  return best ? best.x : 0;
};
function hopAnswer(yes) {
  if (!HP) return;
  const o = $('#hpoffer');
  if (o) o.hidden = true;
  hopHelp(HP.st, yes);
  SFX.pop(yes ? 3 : 1);
  if (!yes) hopMsg('Okay! You can do it!', 1300);
}
// keep the stars found so far (quit, time up, the flag)
function hopKeepStars() {
  if (!HP) return;
  const r = hopS();
  if (HP.st.stars && HP.st.bal == null) r.stars[HP.c.id] = (r.stars[HP.c.id] || 0) | HP.st.stars; // (HERO-HOP-PLAY: a course run's gems count at the flag)
}
function hopQuit() {
  if (HP && HP.st.boss && !HP.st.boss.done) hopBossDone(HP.st, HP.st.done && !HP.st.boss.lost); // G-MOVES: a race left counts once
  hopKeepStars();
  save();
  hopStop();
  gtStop();
  hopMenu();
}
function hopTimeUp() {
  if (HP && HP.st.boss && !HP.st.boss.done) hopBossDone(HP.st, HP.st.done && !HP.st.boss.lost); // G-MOVES
  hopKeepStars();
  save();
  hopStop();
  timeUpOverlay();
}
// the flag: the time and the medal, the stars, what opened; the shared end card
// what a finished course changes in the save: the best time (lowest) and its ghost, the stars found (added), the medal (highest), the
// next course; today's twist instead keeps its stars and gives its bonus once a day (its time is not a course record)
// HERO-HOP-PLAY (owner decision 2026-12-01): the best time and the ghost are kept per length variant (r.bv, r.ghost[id~gv]); r.best
// keeps the quickest of any (a finished course opens the next); the stars by skill are added to r.sk (1 the flag, 2 the three gems
// found over the runs that reached the flag, 4 the target time) and kept for good
function hopRecord(r, c, st, rec) {
  const gv = st.gv | 0, vk = gv ? c.id + '~' + gv : c.id, before = hopStarsAll(r), cash0 = hopWallet(r), ms = Math.max(1, Math.round(st.t * 1000)), md = hopMedal(c, st.t, gv);
  r.bv = hopObj(r.bv);
  const had = hopBv(r, c, gv), tw = st.tw, next = HOP_COURSES[c.i + 1], opening = !tw && !!next && !hopOpen(next, r), isRec = !tw && (!had || ms < had);
  if (isRec) r.bv[vk] = ms;
  if (!tw && !(r.best[c.id] < ms)) r.best[c.id] = ms;
  if (!tw && rec && rec.s.length >= 8 && (isRec || !r.ghost[vk]) && hopGhostIn(rec.s)) r.ghost[vk] = rec.s;
  r.stars[c.id] = (r.stars[c.id] || 0) | st.stars;
  const bits = tw ? 0 : 1 | (r.stars[c.id] == 7 ? 2 : 0) | (typeof hopTarget == 'function' && st.t <= hopTarget(c.id, gv) ? 4 : 0);
  if (!tw) { r.sk = hopObj(r.sk); r.sk[c.id] = (r.sk[c.id] | 0) | bits; if (st.fog) hopAsNote(r, st, true); }
  if (!tw) r.medal[c.id] = Math.max(r.medal[c.id] || 0, md);
  r.runs++;
  if (!tw && next) r.cur = next.id;
  let bonus = 0;
  if (tw) {
    const d = hopToday(r);
    if (d.c == c.id && d.tw == tw && !d.done && hopTwOk(st)) {
      d.done = 1;
      r.bonus += 2;
      bonus = 2;
    }
  }
  const trails = HOP_TRAILS.filter(t => t[2] && before < t[2] && hopStarsAll(r) >= t[2]);
  const wear = HOP_WEAR.find(w => !r.own[w[0]] && cash0 < w[2] && hopWallet(r) >= w[2]);
  return { ms, md, had, rec: isRec, next, opening, trails, gotNow: tw ? hopBits(st.stars) : hopBits(bits), gotAll: hopBits(r.stars[c.id]), bonus, wear, tw, bits };
}
function hopFinish() {
  const st = HP.st, c = HP.c, r = hopS(), id = c.id, gh = HP.gh;
  const { ms, md, had, rec, next, opening, trails, gotNow, gotAll, bonus, wear, tw, bits } = hopRecord(r, c, st, HP.rec);
  save();
  hopStop();
  const lines = [], MED = ['', 'Bronze', 'Silver', 'Gold'], twist = HOP_TWB[tw];
  if (twist) {
    const need = hopTwNeed(tw, id);
    lines.push(['star', bonus ? `Today's twist done: 2 bonus stars to spend!` : r.day.done && r.day.c == id && r.day.tw == tw ? 'You did today\'s twist already. A new one comes tomorrow!' :
      need ? `Catch ${need} sparkles for the bonus: you caught ${st.spk}. Try again!` : 'Well done!']);
  } else {
    lines.push(['medal', `${MED[md]} medal! Gold: ${hopGold(c, st.gv)} s.` + (had && !rec ? ` Your best: ${hopTime(had)}.` : '')]);
    if (gh) {
      const gms = (gh.x.length - 1) * 200, d = Math.abs(ms - gms) / 1000;
      lines.push(['replay', ms < gms ? `You beat your ghost by ${d.toFixed(1)} s!` : `Your ghost was ${d.toFixed(1)} s quicker. Race it again!`]);
    }
  }
  lines.push(['star', gotAll == 3 ? 'You found all three stars on this course!' : `Stars found on this course: ${gotAll} of 3. Look up high and down low!`]);
  if (opening) lines.push(['sparkle', next.w != c.w ? (HOP_WORLDS[next.w].s2 && !HOP_WORLDS[c.w].s2 ? `Season 2 is open: ${esc(HOP_WORLDS[next.w].name)}!` :
    `New world: ${esc(HOP_WORLDS[next.w].name)}!`) : `New course: ${esc(next.name)}!`]);
  for (const t of trails) lines.push(['sparkle', `New sparkle trail: ${esc(t[1])}!`]);
  if (wear) lines.push(['gift', `You have enough stars for the ${esc(wear[1])}! Get it on the menu.`]);
  if (st.helped) lines.push(['balloon', 'The helper balloon gave you a lift. Try it on your own next time!']);
  const time = ptLeft() > 0, nx = !twist && next;
  const o = GH.end('hop', { win: true, title: 'You reached the flag!', stars: gotNow, tag: rec && had ? 'New best time!' : '',
    extra: !twist && typeof hopStarRow == 'function' ? hopStarRow(st, c, st.gv, bits) : '',
    stats: [[hopTime(ms), 'time', 'timer'], [String(st.spk), 'sparkles', 'sparkle'], twist ? [String(hopWallet(r)), 'stars to spend', 'star'] : [MED[md], 'medal', 'medal']], lines,
    // NAV-01: Play again, Next (the next course), Home; with no game time left, Next goes to Learn
    btns: time ? NAV.end3({ again: 'hpagain', next: nx ? 'hpnext' : '', home: 'hpmenu' }) : NAV.end3({ next: 'hplearn', home: 'hpmenu' }) });
  if (S.voice) say(`You reached the flag! ${gotNow ? `You found ${gotNow} ${gotNow == 1 ? 'star' : 'stars'}. ` : ''}Well done, ${S.name || 'friend'}!`);
  const go = f => { o.remove(); f(); };
  const again = (cid, t) => go(() => (ptLeft() > 0 ? hopPlay(cid, t) : hopMenu()));
  if (o.querySelector('#hpnext')) o.querySelector('#hpnext').onclick = () => again(next.id);
  if (o.querySelector('#hpagain')) o.querySelector('#hpagain').onclick = () => again(id, tw);
  if (o.querySelector('#hplearn')) o.querySelector('#hplearn').onclick = () => go(() => learnHub());
  o.querySelector('#hpmenu').onclick = () => go(() => home());
}

// The Game Room card (59-game-hub.js shows it after the games file's games)
GH.reg({
  id: 'hop', btn: 'ghop', name: 'Sky Hop', icon: 'balloon', p: 'disc', sky: ['sky-1', 'sky'], art: () => hopHubArt(),
  sub: () => {
    const r = hopPeek();
    return hopNum(r.runs, 0, 1e7) ? `<span>${ico('star', 18)}<b>${hopStarsAll(r)}</b> of ${HOP_COURSES.length * 3} stars</span><span>${ico('trophy', 18)}<b>${hopDone(r)}</b> of ${HOP_COURSES.length}</span>`
      : '<span>Hop through the clouds with your pet</span>';
  },
  open: () => hopMenu(), tapToPlay: '#hopgo', saved: 'Your stars are saved.',
});

var GAMES2_VER='v221'; // last line: the whole file ran (checked by dataReady() before the app starts)
