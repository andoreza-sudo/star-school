/* Whistlestop bt2 v231. BUILT by tools/build.py from 49-bt-copycat.css, 49-bt-cubes.css, 49-bt-memory.css, 49-bt-mirror.css, 49-bt-riddle.css, 49-bt-robot.css, 49-bt-rotate.css, 49-bt-scramble.css, 49-bt-shapefit.css, 49-bt-tangram.css, 49-bt-wsearch.css, 80-bt-tangram.js, 81-bt-riddle.js, 81-bt-robot.js, 82-bt-memory.js, 83-bt-copycat.js, 84-bt-cubes.js, 84-bt-shapefit.js, 85-bt-rotate.js, 86-bt-mirror.js, 87-bt-wsearch.js, 88-bt-scramble.js, d-memory.js, d-puz-robot.js, d-puz-tangram.js, d-riddles.js, d-words-bt.js: never edit by hand.
   index.html v231 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v231.js. */
(function(){var s=document.createElement('style');s.id='css-bt2';s.textContent="/* Brain Teasers: Copy Cat (P3-14, src/js/83-bt-copycat.js). Tokens only; motion is transform and opacity (a lit pad grows a little\n   and its light layer fades in; reduced motion and calm mode make that instant, the light itself still shows). --cols and --ps come\n   from the JS layout. */\n.cc{display:flex;flex-direction:column;gap:var(--s-2);width:100%;max-width:1040px;margin:0 auto}\n.cc-say{flex:none;display:flex;align-items:center;gap:var(--s-2);min-height:56px;padding:var(--s-1) var(--s-1) var(--s-1) var(--s-2);border-radius:var(--r-card);\n  background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.cc-cat{flex:none;display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:var(--bt-tint);color:var(--bt-shade)}\n.cc-msg{flex:1;min-width:0;margin:0;text-align:left;font-size:var(--fs-3);font-weight:700;line-height:1.3;color:var(--ink-2)}\n.cc-msg.turn{color:var(--bt-shade)}\n.cc-msg.good{color:var(--good-ink)}\n.cc-msg.try{color:var(--try-ink)}\n.cc-msg.hint{color:var(--bt-shade)}\n.cc-spk{flex:none}\n.cc-bar{flex:none;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--s-2) var(--s-3);padding:0 var(--s-2);min-height:28px}\n.cc-rounds,.cc-steps{display:flex;gap:6px}\n.cc-rounds i{width:14px;height:14px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint)}\n.cc-rounds i.now{box-shadow:inset 0 0 0 3px var(--bt)}\n.cc-rounds i.on{background:var(--bt);box-shadow:none}\n.cc-steps i{width:10px;height:10px;border-radius:3px;background:var(--line)}\n.cc-steps i.on{background:var(--good)}\n.cc-area{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}\n.cc-pads{display:grid;grid-template-columns:repeat(var(--cols),var(--ps));gap:16px;justify-content:center}\n/* a pad: a white tile on a ledge with its shape; lit, its colour's light tone fills the tile and it grows a little */\n.cc-pad{position:relative;display:flex;align-items:center;justify-content:center;width:var(--ps);height:var(--ps);padding:0;border:0;border-radius:var(--r-hero);\n  background:var(--surface);box-shadow:inset 0 0 0 3px var(--line),0 6px 0 var(--ledge-soft);cursor:pointer;transition:transform var(--t-fast) var(--ease)}\n.cc-pad:active{transform:translateY(4px)}\n.cc-lit{position:absolute;inset:0;border-radius:inherit;background:var(--p1);box-shadow:inset 0 0 0 5px var(--p);opacity:0;transition:opacity 90ms linear}\n.cc-sh{position:relative;width:72%;height:72%}\n.cc-pad.on{transform:scale(1.05)}\n.cc-pad.on .cc-lit{opacity:1}\n.cc-pads.wait .cc-pad{cursor:default}\n.cc-pads.wait .cc-pad:active{transform:none}\n.cc-pads.wait .cc-pad.on{transform:scale(1.05)}\n/* the next pad (hint 2 and 3): a star-yellow ring; a wrong pad: amber with a dashed ring */\n.cc-pad.tip{box-shadow:inset 0 0 0 6px var(--star),0 6px 0 var(--star-shade)}\n.cc-pad.no{background:var(--try-tint);box-shadow:inset 0 0 0 4px var(--try),0 6px 0 var(--try);outline:3px dashed var(--try-ink);outline-offset:-12px}\n.cc-pad:focus-visible{outline:3px solid var(--brand);outline-offset:3px}\n/* colours: highlight, base and shade tones of one hue (DESIGN_SYSTEM 6.5); the light comes from the top left */\n.cc-c0{--p1:var(--ill-red-1);--p:var(--ill-red);--p2:var(--ill-red-2)}\n.cc-c1{--p1:var(--ill-blue-1);--p:var(--ill-blue);--p2:var(--ill-blue-2)}\n.cc-c2{--p1:var(--ill-yellow-1);--p:var(--ill-yellow);--p2:var(--ill-yellow-2)}\n.cc-c3{--p1:var(--ill-green-1);--p:var(--ill-green);--p2:var(--ill-green-2)}\n.cc-c4{--p1:var(--ill-purple-1);--p:var(--ill-purple);--p2:var(--ill-purple-2)}\n.cc-c5{--p1:var(--ill-orange-1);--p:var(--ill-orange);--p2:var(--ill-orange-2)}\n.cc-sh path{stroke-linejoin:round;stroke-linecap:round}\n.cc-sw{fill:var(--ledge-soft);stroke:var(--ledge-soft);stroke-width:8}\n.cc-sd{fill:var(--p2);stroke:var(--p2);stroke-width:8}\n.cc-sb{fill:var(--p);stroke:var(--p);stroke-width:7}\n.cc-sg{fill:none;stroke:var(--ill-white);stroke-width:6;opacity:.75}\n@media (max-width:560px){ .cc-msg{font-size:var(--fs-2)} }\n/* Brain Teasers: Cube Count (P3-16, src/js/84-bt-cubes.js), and the talk line shared by the three spatial types. Tokens only; motion\n   is transform and opacity. The light comes from the top left: top faces light (-1), left faces the base tone, right faces the\n   shade (-2), edges the deep tone (-3). */\n.cb{display:flex;flex-direction:column;gap:var(--s-2);width:100%;max-width:1000px;height:100%;margin:0 auto}\n.cb-say,.ro-say,.mr-say{flex:none;display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap);padding:var(--s-1) var(--s-1) var(--s-1) var(--s-3);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.cb-msg,.ro-msg,.mr-msg{flex:1;min-width:0;margin:0;text-align:left;font-size:var(--fs-3);font-weight:700;line-height:1.3;color:var(--ink)}\n:is(.cb-msg,.ro-msg,.mr-msg).good{color:var(--good-ink)}\n:is(.cb-msg,.ro-msg,.mr-msg).try{color:var(--try-ink)}\n:is(.cb-msg,.ro-msg,.mr-msg).hint{color:var(--bt-shade)}\n:is(.cb-spk,.ro-spk,.mr-spk){flex:none}\n.cb-main{flex:1;min-height:0;display:flex;flex-direction:column;gap:var(--s-3)}\n/* the stack stands on a soft purple card */\n.cb-board{flex:1;min-height:150px;display:flex;align-items:center;justify-content:center;padding:var(--s-3);border-radius:var(--r-card);background:var(--bt-tint);\n  box-shadow:0 4px 0 var(--ledge-soft)}\n.cb-board.got{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.cb-svg{width:100%;height:100%;max-width:520px;overflow:visible}\n.cb-side{flex:none;display:flex;flex-direction:column;align-items:center;gap:var(--s-3)}\n/* hint 2: the layers side by side, bottom first; hint 3 adds each layer's count */\n.cb-layers{display:flex;justify-content:center;gap:var(--s-2);width:100%}\n.cb-ly{flex:0 1 104px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:2px;margin:0;padding:var(--s-1) var(--s-1) var(--s-2);border-radius:var(--r-btn);\n  background:var(--star-tint);box-shadow:0 3px 0 var(--star)}\n.cb-lsvg{width:100%;height:52px}\n.cb-ly figcaption{display:flex;align-items:center;gap:4px;font-size:var(--fs-2);font-weight:700;line-height:1.1;color:var(--ink-2);white-space:nowrap}\n.cb-ly b{display:inline-flex;align-items:center;justify-content:center;min-width:26px;height:26px;padding:0 4px;border-radius:13px;background:var(--surface);color:var(--ink);\n  font-size:var(--fs-2);box-shadow:inset 0 0 0 2px var(--star-shade)}\n/* the answer: dots for the three stacks, the typed number, the pad */\n.cb-ans{display:flex;align-items:center;justify-content:center;gap:var(--s-3)}\n.cb-dots,.ro-dots{flex:none;display:flex;gap:6px}\n.cb-dots i,.ro-dots i{width:12px;height:12px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint)}\n.cb-dots i.now,.ro-dots i.now{box-shadow:inset 0 0 0 3px var(--bt)}\n.cb-dots i.on,.ro-dots i.on{background:var(--bt);box-shadow:none}\n.cb-box{display:flex;align-items:center;justify-content:center;min-width:96px;height:58px;padding:0 var(--s-3);border-radius:var(--r-btn);background:var(--surface);\n  color:var(--ink-3);font-family:var(--font-display);font-size:var(--fs-6);font-weight:700;line-height:1;font-variant-numeric:tabular-nums;\n  box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.cb-box.on{color:var(--ink)}\n.cb-box.no{background:var(--try-tint);box-shadow:inset 0 0 0 3px var(--try),0 4px 0 var(--try);animation:k-shake 240ms linear}\n.cb-box.ok{background:var(--good-tint);color:var(--good-ink);box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink);animation:k-pop var(--t-slow) var(--spring)}\n.cb-unit{font-size:var(--fs-4);font-weight:700;color:var(--ink-2)}\n.cb .cb-pad{grid-template-columns:repeat(6,minmax(0,1fr));gap:var(--s-2);width:100%;max-width:460px}\n.cb .cb-pad .key{min-height:52px;font-size:var(--fs-5)}\n.cb .cb-pad .key .ic{width:30px;height:30px}\n/* faces and the tray */\n.cb-c0{--t:var(--ill-blue-1);--l:var(--ill-blue);--r:var(--ill-blue-2);--e:var(--ill-blue-3)}\n.cb-c1{--t:var(--ill-orange-1);--l:var(--ill-orange);--r:var(--ill-orange-2);--e:var(--ill-orange-3)}\n.cb-c2{--t:var(--ill-green-1);--l:var(--ill-green);--r:var(--ill-green-2);--e:var(--ill-green-3)}\n.cb-c3{--t:var(--ill-aqua-1);--l:var(--ill-aqua);--r:var(--ill-aqua-2);--e:var(--ill-aqua-3)}\n.cb-c4{--t:var(--ill-red-1);--l:var(--ill-red);--r:var(--ill-red-2);--e:var(--ill-red-3)}\n.cb-c5{--t:var(--ill-purple-1);--l:var(--ill-purple);--r:var(--ill-purple-2);--e:var(--ill-purple-3)}\n.cb-t{fill:var(--t)}\n.cb-l{fill:var(--l)}\n.cb-r{fill:var(--r)}\n.cb-t,.cb-l,.cb-r{stroke:var(--e);stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.cb-ft{fill:var(--ill-white)}\n.cb-fl{fill:var(--ill-grey)}\n.cb-fr{fill:var(--ill-grey-2)}\n.cb-ft,.cb-fl,.cb-fr{stroke:var(--ill-grey-3);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke}\n.cb-fg{fill:none;stroke:var(--ill-grey-1);stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke}\n.cb-lsvg :is(.cb-t,.cb-l,.cb-r){stroke-width:1.2}\n.cb-lsvg :is(.cb-ft,.cb-fl,.cb-fr,.cb-fg){stroke-width:1}\n@media (max-width:560px){\n  .cb-msg,.ro-msg,.mr-msg{font-size:var(--fs-2)}\n}\n/* landscape tablets: the stack on the left, the layers and the pad on the right */\n@media (orientation:landscape) and (min-width:700px){\n  .cb-main{flex-direction:row;gap:var(--s-5)}\n  .cb-board{flex:1 1 55%;min-width:0}\n  .cb-side{flex:0 1 420px;justify-content:center}\n}\n/* Brain Teasers: Memory Match (P3-14, src/js/82-bt-memory.js). Tokens only; motion is transform and opacity (the flip turns the card\n   on its Y axis; reduced motion and calm mode make it instant, 20-base.css). --cols, --cw and --gap come from the JS layout. */\n.mm{display:flex;flex-direction:column;gap:var(--s-2);width:100%;max-width:1040px;margin:0 auto}\n.mm-say{flex:none;display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap);padding:var(--s-1) var(--s-1) var(--s-1) var(--s-3);border-radius:var(--r-card);\n  background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.mm-msg{flex:1;min-width:0;margin:0;text-align:left;font-size:var(--fs-2);font-weight:700;line-height:1.3;color:var(--ink-2)}\n.mm-msg.good{color:var(--good-ink)}\n.mm-msg.try{color:var(--try-ink)}\n.mm-msg.hint{color:var(--bt-shade)}\n.mm-spk{flex:none}\n.mm-bar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:var(--s-3);padding:0 var(--s-2);min-height:24px}\n.mm-got{display:flex;flex-wrap:wrap;gap:5px}\n.mm-got i{width:14px;height:14px;border-radius:4px;background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint)}\n.mm-got i.on{background:var(--good);box-shadow:0 2px 0 var(--good-ink)}\n.mm-turns{font-size:var(--fs-2);font-weight:700;color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}\n.mm-area{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}\n.mm-grid{display:grid;grid-template-columns:repeat(var(--cols),var(--cw));gap:var(--gap);justify-content:center}\n/* a card: a button that holds two faces back to back */\n.mm-c{position:relative;width:var(--cw);height:var(--ch,calc(var(--cw) * 1.25));padding:0;border:0;background:none;cursor:pointer;perspective:600px;border-radius:var(--r-btn)}\n.mm-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform var(--t-slow) var(--ease)}\n.mm-c.up .mm-in{transform:rotateY(180deg)}\n.mm-back,.mm-face{position:absolute;inset:0 0 4px;display:flex;align-items:center;justify-content:center;border-radius:var(--r-btn);backface-visibility:hidden;\n  -webkit-backface-visibility:hidden}\n/* the back: brain-teaser purple, a lighter inset frame toward the light, a star, a ledge */\n.mm-back{background:var(--bt);color:var(--bt-tint);box-shadow:0 4px 0 var(--bt-shade)}\n.mm-back i{position:absolute;inset:6px;border-radius:calc(var(--r-btn) - 5px);box-shadow:inset 2px 2px 0 var(--bt-tint);opacity:.35}\n.mm-back .ic{width:calc(var(--cw) * .34);height:calc(var(--cw) * .34);color:var(--star)}\n.mm-c:active .mm-back{transform:translateY(3px);box-shadow:0 1px 0 var(--bt-shade)}\n.mm-face{transform:rotateY(180deg);flex-direction:column;padding:4px;background:var(--surface);color:var(--ink);box-shadow:inset 0 0 0 3px var(--bt-tint),0 4px 0 var(--ledge-soft)}\n.mm-c.got .mm-face{background:var(--good-tint);box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.mm-c.hint .mm-face{background:var(--star-tint);box-shadow:inset 0 0 0 3px var(--star),0 4px 0 var(--star-shade)}\n.mm-c.no .mm-face{background:var(--try-tint);box-shadow:inset 0 0 0 3px var(--try),0 4px 0 var(--try)}\n.mm-c.peek .mm-face{box-shadow:inset 0 0 0 4px var(--star),0 4px 0 var(--star-shade)}\n.mm-c.got .mm-face::after,.mm-c.hint .mm-face::after{content:'';position:absolute;top:5px;right:5px;width:18px;height:18px;border-radius:50%;background:var(--good)}\n.mm-c.hint .mm-face::after{background:var(--star-shade)}\n.mm-c.got .mm-face::before,.mm-c.hint .mm-face::before{content:'';position:absolute;z-index:1;top:8px;right:11px;width:4px;height:8px;border:solid var(--surface);\n  border-width:0 3px 3px 0;transform:rotate(45deg)}\n.mm-c.got,.mm-c.hint{cursor:default}\n.mm-c.got .mm-in{animation:k-pop var(--t-slow) var(--spring)}\n.mm-c.no .mm-in{animation:mm-no 420ms var(--ease)}\n@keyframes mm-no{0%,100%{transform:rotateY(180deg)}30%{transform:rotateY(180deg) translateX(-4px)}65%{transform:rotateY(180deg) translateX(4px)}}\n.mm-c:focus-visible{outline:3px solid var(--brand);outline-offset:2px}\n/* faces */\n.mm-pic{display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw) * .62);line-height:1}\n.mm-pic .art{width:1em;height:1em}\n.mm-let,.mm-num{font-family:var(--font-display);font-size:calc(var(--cw) * .5);line-height:1;color:var(--bt-shade);font-variant-numeric:tabular-nums}\n.mm-num{font-size:min(calc(var(--cw) * .36),40px)}\n.mm-let{font-family:inherit;font-size:calc(var(--cw) * .56)}\n.mm-txt{font-size:clamp(16px,calc(var(--cw) * .24),28px);font-weight:700;line-height:1.15;text-align:center;overflow-wrap:anywhere}\n.mm-txt.long{font-size:clamp(16px,calc(var(--cw) * .19),24px)}\n.mm-es{color:var(--es-shade)}\n.mm-root{color:var(--bt-shade)}\n.mm-root::after{content:'-';opacity:.6}\n.mm-viz{display:flex;align-items:center;justify-content:center;width:100%;height:100%}\n.mm-viz .viz{width:86%;height:auto;max-height:86%}\n.mm-fr{display:inline-flex;flex-direction:column;align-items:center;font-family:var(--font-display);font-size:min(calc(var(--cw) * .3),34px);line-height:1.05;\n  color:var(--ink);font-variant-numeric:tabular-nums}\n.mm-fr b+b{border-top:3px solid currentColor;padding:0 4px}\n/* Brain Teasers: Mirror (P3-16, src/js/86-bt-mirror.js). Tokens only; motion is transform and opacity. --cs (the square size) and\n   --n come from the JS layout. Filled squares are raised tiles: base tone, a light edge toward the top left, a shade edge below.\n   The talk line is shared with Cube Count (49-bt-cubes.css). On a phone the puzzle uses the stage's side padding too, so an 8 x 8\n   grid keeps 44 px squares at 380 px (BRAIN_TEASERS 8, dense grids). */\n.mr{display:flex;flex-direction:column;gap:var(--s-3);width:calc(100% + var(--s-4));min-height:100%;margin:0 calc(var(--s-2) * -1)}\n.mr-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-2)}\n.mr-board{position:relative;display:grid;grid-template-columns:repeat(var(--n),var(--cs,44px));grid-auto-rows:var(--cs,44px);padding:3px;border-radius:var(--r-btn);\n  background:var(--bt-tint);box-shadow:0 4px 0 var(--ledge-soft)}\n.mr-board.won{animation:k-pop var(--t-slow) var(--spring)}\n.mr-cell{position:relative;display:block;width:var(--cs,44px);height:var(--cs,44px);margin:0;padding:0;border:0;background:none;touch-action:manipulation}\n.mr-cell::before{content:'';position:absolute;inset:3px;border-radius:calc(var(--cs,44px) * .2);box-shadow:inset 0 0 0 2px var(--surface)}\n.mr-cell.l::before{background:var(--surface);opacity:.6}\n.mr-cell.t::before,.mr-cell.on::before{inset:2px;opacity:1}\n.mr-cell.t{cursor:pointer}\n.mr-cell.t::before{background:var(--surface);box-shadow:0 2px 0 var(--ledge-soft)}\n.mr-cell.t:active::before{transform:translateY(2px);box-shadow:none}\n.mr-cell.on::before{background:var(--p);box-shadow:inset 3px 3px 0 var(--p1),inset -3px -4px 0 var(--p2),0 2px 0 var(--ledge-soft)}\n.mr-cell.t.on{cursor:default}\n.mr-cell.t.on::before{animation:k-pop var(--t-slow) var(--spring)}\n.mr-cell.hn::after{content:'';position:absolute;inset:2px;border-radius:calc(var(--cs,44px) * .2);box-shadow:inset 0 0 0 3px var(--star)}\n.mr-cell.ring::after{content:'';position:absolute;inset:-2px;border-radius:calc(var(--cs,44px) * .26);box-shadow:inset 0 0 0 4px var(--star-shade)}\n.mr-cell.no{animation:k-shake 240ms linear}\n.mr-cell.no::after{content:'';position:absolute;inset:2px;border-radius:calc(var(--cs,44px) * .2);background:var(--try-tint);box-shadow:inset 0 0 0 3px var(--try);\n  animation:mr-no 1.2s var(--ease) forwards}\n@keyframes mr-no{0%,55%{opacity:1}100%{opacity:0}}\n/* the mirror line (or the centre dot of a half-turn), over the squares, never in the way of a tap */\n.mr-line{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px);overflow:visible;pointer-events:none}\n.mr-ln{fill:none;stroke:var(--bt);stroke-width:.1;stroke-linecap:round;stroke-dasharray:.28 .18}\n.mr-dot{fill:var(--bt);stroke:var(--surface);stroke-width:.06}\n.mr-dotc{fill:var(--bt-tint)}\n.mr-line.glow .mr-ln{stroke:var(--star-shade);stroke-width:.14}\n.mr-line.glow .mr-dot{fill:var(--star-shade)}\n.mr-count{margin:0;font-size:var(--fs-2);font-weight:700;color:var(--ink-2);text-align:center}\n.mr-c0{--p:var(--ill-blue);--p1:var(--ill-blue-1);--p2:var(--ill-blue-2)}\n.mr-c1{--p:var(--ill-orange);--p1:var(--ill-orange-1);--p2:var(--ill-orange-2)}\n.mr-c2{--p:var(--ill-green);--p1:var(--ill-green-1);--p2:var(--ill-green-2)}\n.mr-c3{--p:var(--ill-purple);--p1:var(--ill-purple-1);--p2:var(--ill-purple-2)}\n.mr-c4{--p:var(--ill-red);--p1:var(--ill-red-1);--p2:var(--ill-red-2)}\n.mr-c5{--p:var(--ill-aqua);--p1:var(--ill-aqua-1);--p2:var(--ill-aqua-2)}\n/* wide screens: the board on the left, the talk line on the right */\n.mr.wide{flex-direction:row-reverse;align-items:center;justify-content:center;gap:var(--s-6);width:100%;margin:0;min-height:100%}\n.mr.wide .mr-say{flex:0 1 280px}\n.mr.wide .mr-main{flex:0 1 auto}\n/* Brain Teasers: Riddles (P3-14, src/js/81-bt-riddle.js). Tokens only; motion is transform and opacity (the .choice component). */\n.rd{display:flex;flex-direction:column;gap:var(--s-3);width:100%;max-width:760px;min-height:100%;margin:0 auto}\n/* the riddle card: a question badge on a ledge, the dots, the riddle, a speak button */\n.rd-card{display:flex;align-items:flex-start;gap:var(--s-3);padding:var(--s-3) var(--s-3) var(--s-4);border-radius:var(--r-card);background:var(--surface);\n  box-shadow:inset 0 0 0 2px var(--bt-tint),0 4px 0 var(--ledge-soft)}\n.rd-badge{flex:none;display:flex;align-items:center;justify-content:center;width:52px;height:52px;border-radius:50%;background:var(--bt);color:var(--surface);\n  box-shadow:0 4px 0 var(--bt-shade)}\n.rd-body{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--s-2)}\n.rd-dots{display:flex;gap:6px;padding-top:2px}\n.rd-dots i{width:12px;height:12px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint)}\n.rd-dots i.now{box-shadow:inset 0 0 0 3px var(--bt)}\n.rd-dots i.on{background:var(--bt);box-shadow:none}\n.rd-q{margin:0;font-size:var(--fs-4);font-weight:700;line-height:1.35;color:var(--ink)}\n.rd-A .rd-q,.rd-B .rd-q{font-size:clamp(22px,4.4vw,28px)}\n.rd-say{flex:none}\n/* hint and answer lines */\n.rd-tip{display:flex;align-items:center;gap:var(--s-2);margin:0;padding:var(--s-2) var(--s-4);border-radius:var(--r-btn);background:var(--star-tint);\n  color:var(--ink);font-size:var(--fs-3);font-weight:700;line-height:1.35;box-shadow:0 3px 0 var(--star)}\n.rd-tip[hidden]{display:none}\n.rd-tip .ic{flex:none;color:var(--star-shade)}\n.rd-msg{min-height:26px;margin:0;font-size:var(--fs-3);font-weight:700;line-height:1.35;color:var(--ink-2);text-align:center}\n.rd-msg.good{color:var(--good-ink)}\n.rd-msg.try{color:var(--try-ink)}\n/* choices */\n.rd-chs{display:grid;gap:var(--s-3);width:100%;margin-top:auto;padding-bottom:var(--s-2)}\n.rd-chs.n3{grid-template-columns:repeat(3,minmax(0,1fr))}\n.rd-chs.n4{grid-template-columns:repeat(2,minmax(0,1fr))}\n.rd-ch.choice{min-height:var(--tap-pk);padding:var(--s-2) var(--s-3);font-size:var(--fs-4);font-weight:700;line-height:1.2}\n.rd-t{overflow-wrap:break-word;text-align:center}\n.rd-ch.pic{flex-direction:column;gap:var(--s-1);min-height:120px}\n.rd-pic{display:flex;align-items:center;justify-content:center;font-size:clamp(64px,18vw,104px);line-height:1}\n.rd-pic .art{width:1em;height:1em}\n.rd-w{font-size:var(--fs-4);line-height:1.1;color:var(--ink)}\n.rd-B .rd-ch.pic{min-height:136px}\n.rd-B .rd-pic{font-size:clamp(52px,12vw,72px)}\n.rd-A .rd-ch.pic{min-height:min(168px,24vh)}\n.rd-C .rd-ch.choice{min-height:76px}\n.rd-ch:is(.right,.wrong)::before,.rd-ch.wrong::after{transform:scale(.8);transform-origin:top right}\n.rd-ch.right::after{transform:rotate(45deg) scale(.8)}\n/* phones: band D's longer answers one under the other */\n@media (max-width:560px){\n  .rd-D .rd-chs.n4{grid-template-columns:1fr}\n  .rd-D .rd-ch.choice{min-height:56px;font-size:var(--fs-3)}\n  .rd-D .rd-q{font-size:var(--fs-3)}\n  .rd-A .rd-q,.rd-B .rd-q{font-size:var(--fs-4)}\n  .rd-badge{width:44px;height:44px}\n}\n/* landscape tablets: the riddle on the left, the choices on the right */\n@media (orientation:landscape) and (min-width:700px){\n  .rd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto auto 1fr;column-gap:var(--s-6);max-width:1000px}\n  .rd-card,.rd-tip,.rd-msg{grid-column:1}\n  .rd-chs{grid-column:2;grid-row:1 / span 3;align-self:center;margin:0}\n  .rd-chs.n3{grid-template-columns:repeat(3,minmax(0,1fr))}\n  .rd-A .rd-ch.pic{min-height:150px}\n}\n/* Brain Teasers: Robot Path (P3-13; 81-bt-robot.js). Tokens only; motion is transform and opacity. Light from the top left. */\n.rb{display:flex;flex-direction:column;align-items:center;gap:var(--s-3);max-width:1040px;min-height:100%;margin:0 auto}\n.rb.land{flex-direction:row;align-items:center;justify-content:center;gap:var(--s-5)}\n.rb-board{flex:none;display:flex;justify-content:center}\n.rb-svg{display:block;width:300px;height:300px;overflow:visible}\n.rb-side{display:flex;flex-direction:column;gap:var(--s-2);width:100%;max-width:560px}\n.rb.land .rb-side{flex:0 1 540px;min-width:340px}\n.rb-abs .rb-dir{display:none}\n/* the talk line */\n.rb-talk{display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap)}\n.rb.land .rb-talk{min-height:56px}\n.rb-msg{flex:1;min-width:0;margin:0;padding:var(--s-1) var(--s-3);border-radius:var(--r-btn);font-size:var(--fs-3);font-weight:700;line-height:1.3;color:var(--ink)}\n.rb-msg.try{background:var(--try-tint);color:var(--try-ink)}\n.rb-msg.good{background:var(--good-tint);color:var(--good-ink)}\n.rb-msg.hint{background:var(--star-tint);color:var(--ink)}\n.rb-say{flex:none}\n/* program strips */\n.rb-prog{display:flex;flex-direction:column;gap:var(--s-2)}\n.rb-sw{padding:var(--s-2);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.rb-fw.on{box-shadow:inset 0 0 0 3px var(--bt),0 3px 0 var(--bt-shade)}\n/* with a function there are two strips: each name sits on the top edge of its box, like a label on a folder */\n.rb-two .rb-sw{position:relative;margin-top:10px;padding-top:var(--s-3)}\n.rb-hd{position:absolute;top:-11px;left:12px;display:flex;align-items:center;gap:var(--s-2);padding:0 8px;border-radius:var(--r-pill);background:var(--surface);\n  font-size:var(--fs-2);font-weight:700;line-height:22px;color:var(--ink-2);box-shadow:inset 0 0 0 2px var(--line)}\n.rb-fw.on .rb-hd{color:var(--bt-shade);box-shadow:inset 0 0 0 2px var(--bt)}\n.rb-lab{display:flex;align-items:center;gap:6px}\n.rb-lab .ic,.rb-lab .rb-g{flex:none;width:22px;height:22px;color:var(--bt)}\n.rb-cnt{display:flex;flex-direction:column;align-items:center;min-width:64px;font-size:var(--fs-2);font-weight:700;line-height:1.1;color:var(--ink-2)}\n.rb-cnt b{font-family:var(--font-display);font-size:var(--fs-4);color:var(--ink);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rb-cnt.full b{color:var(--bt-shade)}\n.rb-strip{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:52px}\n/* block colours: base (k), light face (k1), ledge (k2), deep icon (k3) */\n.rb-k-mv{--k:var(--ill-blue);--k1:var(--ill-blue-1);--k2:var(--ill-blue-2);--k3:var(--ill-blue-3)}\n.rb-k-tn{--k:var(--ill-purple);--k1:var(--ill-purple-1);--k2:var(--ill-purple-2);--k3:var(--ill-purple-3)}\n.rb-k-rep{--k:var(--ill-pink);--k1:var(--ill-pink-1);--k2:var(--ill-pink-2);--k3:var(--ill-pink-3)}\n.rb-k-uw{--k:var(--ill-aqua);--k1:var(--ill-aqua-1);--k2:var(--ill-aqua-2);--k3:var(--ill-aqua-3)}\n.rb-k-fn{--k:var(--ill-green);--k1:var(--ill-green-1);--k2:var(--ill-green-2);--k3:var(--ill-green-3)}\n.rb-g{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}\n/* a placed block: a light face on a coloured ledge, a white gloss along the top */\n.rb-b{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:2px;min-width:var(--tap);height:var(--tap);padding:0 6px;border:0;\n  border-radius:12px;background:var(--k1);color:var(--k3);box-shadow:inset 0 3px 0 var(--hi),0 4px 0 var(--k2);cursor:pointer;touch-action:manipulation;\n  transition:transform var(--t-fast) var(--ease)}\n.rb-b .rb-g,.rb-b>.ic{width:30px;height:30px}\n.rb-b:active{transform:translateY(3px);box-shadow:0 1px 0 var(--k2)}\n.rb-b b,.rb-ghost b{font-family:var(--font-display);font-size:var(--fs-4);line-height:1;color:var(--k3);font-variant-numeric:tabular-nums}\n.rb-lh{min-width:60px;padding:0 4px}\n.rb-lh .rb-g{width:26px;height:26px}\n.rb-b.on{transform:translateY(-3px);box-shadow:0 0 0 3px var(--bt),0 7px 0 var(--k2)}\n.rb-b.bad{background:var(--try-tint);color:var(--try-ink);box-shadow:0 4px 0 var(--try);outline:3px dashed var(--try-ink);outline-offset:2px}\n.rb-b.bad b{color:var(--try-ink)}\n.rb-warn{position:absolute;top:-9px;right:-9px;width:22px;height:22px;padding:2px;border-radius:50%;background:var(--surface);color:var(--try-ink);\n  box-shadow:0 0 0 2px var(--try)}\n.rb-b.hint,.rb-end.hint{box-shadow:0 0 0 4px var(--star),0 4px 0 var(--star-shade)}\n/* a loop: its blocks sit inside a soft frame in the loop's colour, the end bracket closes it */\n.rb-loop{display:inline-flex;flex-wrap:wrap;align-items:center;gap:4px;max-width:100%;padding:4px;border-radius:16px;background:var(--surface-2);\n  box-shadow:inset 0 0 0 3px var(--k1),inset 6px 0 0 var(--k1)}\n.rb-loop.on{box-shadow:inset 0 0 0 3px var(--bt),inset 6px 0 0 var(--bt)}\n.rb-end{display:inline-flex;align-items:center;justify-content:center;width:var(--tap);height:var(--tap);padding:0;border:0;border-radius:12px;background:transparent;\n  color:var(--k3);cursor:pointer;touch-action:manipulation}\n.rb-end .rb-g{width:28px;height:28px}\n/* the cursor and the empty slots */\n.rb-slot,.rb-cur{display:inline-block;flex:none;width:var(--tap);height:var(--tap);padding:0;border:0;border-radius:12px;background:var(--surface-2);\n  box-shadow:inset 0 0 0 2px var(--line);cursor:pointer;touch-action:manipulation}\n.rb-slot.cur,.rb-cur{background:var(--bt-tint);box-shadow:inset 0 0 0 3px var(--bt);animation:rb-in var(--t-slow) var(--spring)}\n.rb-cur{width:14px;cursor:default}\n/* hint marks: the place glows star yellow (tier 1), the right block shows faintly there (tier 2) */\n.rb-ghost{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:2px;min-width:var(--tap);height:var(--tap);padding:0 6px;border-radius:12px;\n  background:var(--k1,var(--star-tint));color:var(--k3,var(--star-shade));opacity:.6;outline:3px dashed var(--star-shade);outline-offset:2px}\n.rb-ghost .rb-g,.rb-ghost>.ic{width:30px;height:30px}\n.rb-gslot{width:var(--tap);padding:0;background:var(--star-tint);opacity:1}\n/* the palette */\n.rb-pals{display:flex;gap:var(--s-2)}\n.rb-pals.rb-pad{display:grid;grid-template-columns:repeat(3,minmax(0,92px));justify-content:center}\n.rb-pad .rb-p[data-t=\"up\"]{grid-column:2}\n.rb-pad .rb-p[data-t=\"lf\"]{grid-column:1}\n.rb-p{flex:1 1 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:var(--tap);min-height:64px;padding:6px 2px 4px;border:0;\n  border-radius:var(--r-btn);background:var(--k1);color:var(--k3);box-shadow:inset 0 3px 0 var(--hi),0 5px 0 var(--k2);cursor:pointer;touch-action:manipulation;\n  transition:transform var(--t-fast) var(--ease)}\n.rb-p .rb-g,.rb-p>.ic{width:32px;height:32px}\n.rb-p span{font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;line-height:1.05;color:var(--ink);text-align:center}\n.rb-p:active{transform:translateY(4px);box-shadow:0 1px 0 var(--k2)}\n.rb-p:disabled{background:var(--surface-2);color:var(--ink-3);box-shadow:0 3px 0 var(--ledge-soft);cursor:default}\n.rb-p:disabled span{color:var(--ink-3)}\n.rb-p:disabled:active{transform:none}\n.rb-A .rb-p{min-height:var(--tap-pk)}\n.rb-A .rb-p>.ic{width:40px;height:40px}\n/* how many times? */\n.rb-pick{display:flex;flex-direction:column;align-items:center;gap:var(--s-2);padding:var(--s-2) var(--s-3) var(--s-3);border-radius:var(--r-card);background:var(--surface);\n  box-shadow:inset 0 0 0 3px var(--ill-pink-1),0 3px 0 var(--ledge-soft)}\n.rb-pick p{display:flex;align-items:center;gap:var(--s-2);margin:0;font-size:var(--fs-3);font-weight:700;color:var(--ink)}\n.rb-pick p .rb-g{width:26px;height:26px;color:var(--ill-pink-3)}\n.rb-nums{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;width:100%}\n.rb-nk{min-width:var(--tap);min-height:var(--tap);border:0;border-radius:12px;background:var(--ill-pink-1);color:var(--ink);font-family:var(--font-display);\n  font-size:var(--fs-4);font-weight:700;box-shadow:inset 0 3px 0 var(--hi),0 4px 0 var(--ill-pink-2);cursor:pointer;touch-action:manipulation}\n.rb-nk.on{background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt),0 4px 0 var(--bt-shade)}\n.rb-nk:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ill-pink-2)}\n/* Undo and Go */\n.rb-act{display:flex;align-items:center;gap:var(--s-3)}\n.rb-act .rb-go{flex:1;font-size:var(--fs-5)}\n/* the board */\n.rb-tray{fill:var(--bt-tint)}\n.rb-tray2{fill:var(--ledge-soft)}\n.rb-fl{fill:var(--ill-cream-1)}\n.rb-fl2{fill:var(--ill-cream-2)}\n.rb-ws{fill:var(--drop)}\n.rb-w2{fill:var(--ill-grey-2)}\n.rb-w{fill:var(--ill-grey)}\n.rb-w1{fill:var(--ill-grey-1)}\n.rb-wl{fill:none;stroke:var(--ill-grey-2);stroke-width:4;stroke-linecap:round}\n.rb-st2{fill:var(--ill-grey-1)}\n.rb-st{fill:var(--ill-white)}\n.rb-st1{fill:none;stroke:var(--ill-grey-1);stroke-width:5;stroke-dasharray:9 8}\n.rb-pad{fill:var(--ill-green)}\n.rb-pad2{fill:var(--ill-green-2)}\n.rb-pole{stroke:var(--ill-grey-3);stroke-width:5;stroke-linecap:round}\n.rb-fg{fill:var(--ill-red)}\n.rb-fg2{fill:var(--ill-red-2)}\n.rb-fg1{fill:var(--ill-red-1)}\n.rb-gm{fill:var(--ill-aqua)}\n.rb-gm1{fill:var(--ill-aqua-1)}\n.rb-gm2{fill:var(--ill-aqua-3)}\n.rb-gm3{fill:var(--ill-aqua-2)}\n.rb-gem{transition:transform var(--t-slow) var(--ease),opacity var(--t-slow) var(--ease)}\n.rb-gem.got{opacity:0;transform:scale(1.7)}\n.rb-dot{fill:var(--ill-orange-1)}\n.rb-bonk path{fill:var(--try);stroke:var(--try-ink);stroke-width:3;stroke-linejoin:round}\n/* the robot */\n.rb-sh{fill:var(--drop)}\n.rb-ptr{fill:var(--ill-orange);stroke:var(--ill-white);stroke-width:3;stroke-linejoin:round}\n.rb-ptr2{fill:var(--ill-orange-3)}\n.rb-whl{fill:var(--ill-ink-2)}\n.rb-bd{fill:var(--ill-blue)}\n.rb-bd2{fill:var(--ill-blue-2)}\n.rb-bd1{fill:var(--ill-blue-1)}\n.rb-led{fill:var(--ill-yellow)}\n.rb-ant{stroke:var(--ill-grey-3);stroke-width:4;stroke-linecap:round}\n.rb-ball{fill:var(--ill-red)}\n.rb-ball1{fill:var(--ill-red-1)}\n.rb-hd{fill:var(--ill-white-2)}\n.rb-hd2{fill:var(--ill-white-3)}\n.rb-gl{fill:var(--ill-white)}\n.rb-scr{fill:var(--ill-ink-2)}\n.rb-eye{fill:var(--ill-aqua-1)}\n.rb-smile{fill:none;stroke:var(--ill-aqua-1);stroke-width:3;stroke-linecap:round}\n.rb-bot.glide{transition:transform var(--rb-t,300ms) var(--ease)}\n.rb-dir{transition:transform var(--rb-t,300ms) var(--ease)}\n.rb-eyes{transition:transform var(--t) var(--ease)}\n.rb-body{transform-box:fill-box;transform-origin:50% 100%}\n.rb-body.wob{animation:rb-wob 460ms var(--ease)}\n.rb-body.hop{animation:rb-hop 640ms var(--spring)}\n@keyframes rb-wob{0%,100%{transform:none}20%{transform:translateX(-5px) rotate(-7deg)}45%{transform:translateX(5px) rotate(6deg)}70%{transform:translateX(-3px) rotate(-3deg)}}\n@keyframes rb-hop{0%,100%{transform:none}40%{transform:translateY(-16px) scale(1.06)}70%{transform:translateY(0) scale(1.08,.94)}}\n@keyframes rb-in{from{opacity:0}to{opacity:1}}\n/* landscape: a shorter panel so the board keeps the full height */\n.rb.land .rb-p{min-height:56px;padding:4px 4px 3px}\n.rb.land .rb-p span{white-space:nowrap}\n.rb.land .rb-p .rb-g,.rb.land .rb-p>.ic{width:26px;height:26px}\n.rb.land .rb-pad .rb-p{min-height:56px}\n/* tight: a long program, closer rows */\n.rb.tight{gap:var(--s-2)}\n.rb.tight .rb-side{gap:6px}\n.rb.tight .rb-talk{min-height:var(--tap)}\n.rb.tight .rb-msg{padding-top:2px;padding-bottom:2px}\n.rb.tight .rb-sw{padding:6px}\n.rb.tight .rb-two .rb-sw{padding-top:10px}\n.rb.tight .rb-p{min-height:52px}\n/* phones */\n@media (max-width:480px){\n  .rb-msg{font-size:var(--fs-2)}\n  .rb-pals{gap:4px;margin:0 -8px}\n  .rb-pals.rb-pad{margin:0}\n  .rb-p{min-height:58px;padding:4px 0 3px}\n  .rb-p .rb-g,.rb-p>.ic{width:28px;height:28px}\n  .rb-nums{grid-template-columns:repeat(4,minmax(0,1fr))}\n}\n/* Brain Teasers: Turn It (P3-16, src/js/85-bt-rotate.js). Tokens only; motion is transform and opacity (the .choice component).\n   Pieces are drawn like the pattern tiles: a soft ledge down-right, the shade tone, the base tone toward the top-left light, a gloss.\n   The talk line and the dots are shared with Cube Count (49-bt-cubes.css). */\n.ro{display:flex;flex-direction:column;gap:var(--s-3);width:100%;max-width:980px;min-height:100%;margin:0 auto}\n.ro-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-4);padding-bottom:var(--s-2)}\n.ro-top{display:flex;align-items:center;justify-content:center;gap:var(--s-3);width:100%}\n/* the shape on a soft purple card, with a turn badge */\n.ro-card{position:relative;flex:none;width:min(40vw,150px);aspect-ratio:1;padding:var(--s-2);border-radius:var(--r-card);background:var(--bt-tint);\n  box-shadow:0 4px 0 var(--ledge-soft)}\n.ro-card .ro-t{display:block;width:100%;height:100%}\n.ro-card.got{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.ro-tag{position:absolute;top:-8px;left:-8px;display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:var(--bt);\n  color:var(--surface);box-shadow:0 3px 0 var(--bt-shade)}\n/* hint 2: the four turns */\n.ro-turns{display:grid;grid-template-columns:repeat(2,minmax(0,62px));gap:var(--s-2);padding:var(--s-2);border-radius:var(--r-btn);background:var(--star-tint);\n  box-shadow:0 3px 0 var(--star)}\n.ro-tn{display:block;aspect-ratio:1;border-radius:var(--r-chip);background:var(--surface)}\n.ro-tn .ro-t{display:block;width:100%;height:100%}\n/* choices */\n.ro-chs{display:grid;gap:var(--s-3);width:100%;max-width:400px}\n.ro-chs.n4{grid-template-columns:repeat(2,minmax(0,1fr))}\n.ro-chs.n3{grid-template-columns:repeat(3,minmax(0,1fr));max-width:460px}\n.ro-A .ro-card{width:min(56vw,220px)}\n.ro-ch.choice{aspect-ratio:1;min-height:var(--tap-pk);padding:var(--s-2)}\n.ro-ch .ro-t{display:block;width:100%;height:100%}\n.ro-ch:is(.right,.wrong)::before,.ro-ch.wrong::after{transform:scale(.8);transform-origin:top right}\n.ro-ch.right::after{transform:rotate(45deg) scale(.8)}\n.ro-c0{--p:var(--ill-blue);--p2:var(--ill-blue-2)}\n.ro-c1{--p:var(--ill-orange);--p2:var(--ill-orange-2)}\n.ro-c2{--p:var(--ill-green);--p2:var(--ill-green-2)}\n.ro-c3{--p:var(--ill-purple);--p2:var(--ill-purple-2)}\n.ro-c4{--p:var(--ill-aqua);--p2:var(--ill-aqua-2)}\n.ro-lg{fill:var(--ledge-soft)}\n.ro-sd{fill:var(--p2)}\n.ro-bs{fill:var(--p)}\n.ro-gl{fill:none;stroke:var(--ill-white);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:.75}\n.ro-sh{fill:var(--ill-grey-3)}\n/* landscape tablets: the shape on the left, the choices on the right */\n@media (orientation:landscape) and (min-width:700px){\n  .ro-main{flex-direction:row;gap:var(--s-7)}\n  .ro-top{flex-direction:column;width:auto}\n  .ro-card{width:min(190px,30vh)}\n  .ro-turns{grid-template-columns:repeat(4,minmax(0,56px))}\n  .ro-chs.n4{max-width:min(400px,calc(100vh - 264px))}\n  .ro-chs.n3{max-width:560px}\n}\n/* Brain Teasers: Unscramble (P3-15, src/js/88-bt-scramble.js). Tokens only; motion is transform and opacity. Letter tiles are raised\n   cream tiles (light face, tan ledge); empty boxes are dashed dents; a tile that left the tray leaves a dent behind. --ts is the tile\n   size: at least 48 px on every screen (rows wrap on a phone). */\n.us{--ts:64px;display:flex;flex-direction:column;align-items:center;gap:var(--s-3);width:100%;max-width:760px;min-height:100%;margin:0 auto}\n.us-card{position:relative;display:flex;flex-direction:column;align-items:center;gap:var(--s-2);width:100%;padding:var(--s-3) var(--s-4) var(--s-4);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--bt-tint),0 4px 0 var(--ledge-soft)}\n.us-dots{display:flex;gap:6px;min-height:var(--tap);align-items:center}\n.us-dots i{width:12px;height:12px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint)}\n.us-dots i.now{box-shadow:inset 0 0 0 3px var(--bt)}\n.us-dots i.on{background:var(--bt);box-shadow:none}\n.us-pic{display:flex;align-items:center;justify-content:center;font-size:clamp(96px,20vh,160px);line-height:1}\n.us-pic .art{width:1em;height:1em}\n.us-clue{margin:0;font-size:var(--fs-4);font-weight:700;line-height:1.45;text-align:center;color:var(--ink)}\n.us-gap{display:inline-block;width:3em;height:1em;margin:0 .15em;border-bottom:4px solid var(--bt);vertical-align:-.2em}\n.us-msg{box-sizing:border-box;width:100%;min-height:26px;margin:0;font-size:var(--fs-3);font-weight:700;line-height:1.3;color:var(--ink-2);text-align:center}\n.us-msg.good{color:var(--good-ink)}\n.us-msg.try{color:var(--try-ink)}\n.us-msg.hint{color:var(--bt-shade)}\n.us-row{box-sizing:border-box;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 8px;width:100%;padding:10px;\n  max-width:calc(var(--ts) * var(--cols, 6) + 8px * (var(--cols, 6) - 1) + 20px)}\n/* the word's boxes sit on a soft strip; the letters wait below it */\n.us-boxes{margin-top:auto;border-radius:var(--r-card);background:var(--bt-tint);padding-bottom:14px}\n.us-tray{margin-bottom:auto}\n/* boxes and tiles share one size and one letter */\n.us-box,.us-tile{position:relative;display:flex;align-items:center;justify-content:center;width:var(--ts);height:calc(var(--ts) + 4px);margin:0;padding:0;\n  border:0;border-radius:var(--r-btn);font:inherit;font-size:calc(var(--ts) * .55);font-weight:700;line-height:1;color:var(--ink);touch-action:manipulation}\n.us-box{background:var(--surface-2);box-shadow:inset 0 0 0 3px var(--ill-grey-1);cursor:default}\n.us-box::after{content:'';position:absolute;inset:7px;border-radius:calc(var(--r-btn) - 6px);border:2px dashed var(--ill-grey);opacity:.9}\n.us-box.full::after{content:none}\n.us-tile,.us-box.full{background:var(--ill-cream-1);box-shadow:inset 0 0 0 2px var(--ill-cream-2),inset 0 -5px 0 var(--ill-cream),0 4px 0 var(--ill-tan-2);cursor:pointer}\n.us-tile:active,.us-box.full:active{transform:translateY(3px);box-shadow:inset 0 0 0 2px var(--ill-cream-2),0 1px 0 var(--ill-tan-2)}\n.us-box.full span{animation:k-pop var(--t) var(--spring)}\n.us-tile.gone{background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line);cursor:default}\n.us-box.lk{box-shadow:inset 0 0 0 3px var(--star),0 4px 0 var(--star-shade);cursor:default}\n.us-box.no{background:var(--try-tint);box-shadow:inset 0 0 0 3px var(--try),0 4px 0 var(--try-ink);color:var(--try-ink);animation:k-shake 240ms linear}\n.us-boxes.ok .us-box{background:var(--good-tint);box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink);color:var(--good-ink);\n  animation:k-pop var(--t-slow) var(--spring)}\n.us-C{--ts:58px}\n.us-D{--ts:54px}\n.us-C .us-clue,.us-D .us-clue{padding:0 var(--s-6)}\n@media (max-width:480px){\n  .us-B{--ts:60px}\n  .us-C{--ts:50px}\n  .us-D{--ts:48px}\n  .us-clue{font-size:var(--fs-3)}\n  .us-msg{font-size:var(--fs-2)}\n}\n/* a short wide screen: the picture or sentence on the left, the boxes and letters on the right */\n@media (orientation:landscape) and (min-width:700px) and (max-height:700px){\n  .us{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);grid-template-rows:1fr auto auto 1fr;column-gap:var(--s-6);max-width:1000px;\n    align-items:center}\n  .us-card{grid-column:1;grid-row:1 / span 4;align-self:center}\n  .us-msg{grid-column:2;grid-row:1;align-self:end}\n  .us-boxes{grid-column:2;grid-row:2;margin:0;justify-self:center}\n  .us-tray{grid-column:2;grid-row:3;margin:0;justify-self:center}\n  .us-pic{font-size:clamp(120px,30vh,180px)}\n}\n/* Brain Teasers Shape Fit (P3-12, src/js/84-bt-shapefit.js). The screen reuses the tangram's layout and piece look (.tg, .tg-say,\n   .tg-svg, .tg-pc ... in 49-bt-tangram.css, the same part file); this file adds the region and the eight piece colours.\n   The region is the tangram's dark slate with a light grid; outlines of the pieces (bands A and B) are dashed; gold rim when solved. */\n.sf-reg{fill:var(--ill-ink-2)}\n.sf-grid{fill:none;stroke:var(--ill-grey-3);stroke-width:1.5px;opacity:.5}\n.sf-edge{fill:none;stroke:var(--ill-ink);stroke-width:2px;stroke-linejoin:round}\n.sf.won .sf-edge{stroke:var(--star);stroke-width:5px}\n.sf-ol{fill:none;stroke:var(--surface);stroke-width:2.5px;stroke-dasharray:7 5;stroke-linejoin:round;opacity:.85}\n.sf-c0{--p1:var(--ill-red-1);--p:var(--ill-red);--p2:var(--ill-red-2);--p3:var(--ill-red-3)}\n.sf-c1{--p1:var(--ill-blue-1);--p:var(--ill-blue);--p2:var(--ill-blue-2);--p3:var(--ill-blue-3)}\n.sf-c2{--p1:var(--ill-yellow-1);--p:var(--ill-yellow);--p2:var(--ill-yellow-2);--p3:var(--ill-yellow-3)}\n.sf-c3{--p1:var(--ill-green-1);--p:var(--ill-green);--p2:var(--ill-green-2);--p3:var(--ill-green-3)}\n.sf-c4{--p1:var(--ill-pink-1);--p:var(--ill-pink);--p2:var(--ill-pink-2);--p3:var(--ill-pink-3)}\n.sf-c5{--p1:var(--ill-orange-1);--p:var(--ill-orange);--p2:var(--ill-orange-2);--p3:var(--ill-orange-3)}\n.sf-c6{--p1:var(--ill-aqua-1);--p:var(--ill-aqua);--p2:var(--ill-aqua-2);--p3:var(--ill-aqua-3)}\n.sf-c7{--p1:var(--ill-purple-1);--p:var(--ill-purple);--p2:var(--ill-purple-2);--p3:var(--ill-purple-3)}\n/* Brain Teasers Tangrams (P3-11, src/js/80-bt-tangram.js). Tokens only; light from the top left; motion is transform and opacity\n   (calm mode and reduced motion stop it in 20-base.css). One svg holds the board (the silhouette) and the tray; the JS sizes it.\n   Portrait: talk line, svg, buttons. Landscape (.land): svg left, a side column (.tg-side) with the talk line and the buttons.\n   Pieces: .tg-c0 .. .tg-c6 set the four tones of a piece (light, base, shade, deep); a ledge (.tg-ld) in the shade tone below,\n   the base (.tg-bs) with a deep outline, the light edges (.tg-hi) on the sides facing the top left, a ring (.tg-rg) for picked\n   (purple), the hint's piece (purple, dashed) and does-not-fit (amber, dashed: never red); the hint's slot glows star yellow. */\n.tg{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-2);width:100%;max-width:1100px;min-height:100%;margin:0 auto}\n.tg.land{flex-direction:row;align-items:center;gap:var(--s-4)}\n.tg-say{display:flex;align-items:center;gap:var(--s-2);width:100%;max-width:640px;min-height:var(--tap);padding:var(--s-1) var(--s-1) var(--s-1) var(--s-3);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.tg-msg{flex:1;min-width:0;margin:0;font-size:var(--fs-2);font-weight:700;line-height:1.3;color:var(--ink-2)}\n.tg-msg.good{color:var(--good-ink)}\n.tg-msg.try{color:var(--try-ink)}\n.tg-msg.hint{color:var(--bt-shade)}\n.tg-spk{flex:none;order:2}\n.tg-main{display:flex;justify-content:center;flex:none}\n.tg-side{display:none}\n.tg.land .tg-side{display:flex;flex:none;flex-direction:column;gap:var(--s-3);width:244px}\n.tg-ctl{display:flex;justify-content:center;flex-wrap:wrap;gap:var(--s-2);width:100%;max-width:640px}\n.tg.land .tg-ctl{flex-direction:column;align-items:stretch}\n.tg-ctl .btn{min-height:var(--tap);min-width:104px}\n.tg-ctl .btn[hidden]{display:none}\n.tg-svg{display:block;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overflow:visible}\n/* board and tray */\n.tg-board{fill:var(--surface);stroke:var(--line);stroke-width:2px}\n.tg-tray{fill:var(--bt-tint);stroke:var(--bt-tint);stroke-width:2px}\n/* the silhouette: dark slate, a shadow along its top-left inside edge, a thin deep rim */\n.tg-sb{fill:var(--ill-ink-2)}\n.tg-sl{fill:var(--ill-grey-3)}\n.tg-se{fill:none;stroke:var(--ill-ink);stroke-width:2px;stroke-linejoin:round}\n.tg.won .tg-se{stroke:var(--star);stroke-width:5px}\n/* outlines of the missing pieces (bands A and B) and the hint's slot */\n.tg-ol{fill:none;stroke:var(--surface);stroke-width:2.5px;stroke-dasharray:7 5;stroke-linejoin:round;opacity:.85}\n.tg-hl{fill:var(--star-tint);fill-opacity:.35;stroke:var(--star);stroke-width:4px;stroke-dasharray:9 6;stroke-linejoin:round;pointer-events:none}\n/* pieces */\n.tg-pc{cursor:grab}\n.tg-pc.fixed{pointer-events:none;cursor:default}\n.tg-pc polygon,.tg-pc path{stroke-linejoin:round;stroke-linecap:round}\n.tg-c0{--p1:var(--ill-red-1);--p:var(--ill-red);--p2:var(--ill-red-2);--p3:var(--ill-red-3)}\n.tg-c1{--p1:var(--ill-blue-1);--p:var(--ill-blue);--p2:var(--ill-blue-2);--p3:var(--ill-blue-3)}\n.tg-c2{--p1:var(--ill-yellow-1);--p:var(--ill-yellow);--p2:var(--ill-yellow-2);--p3:var(--ill-yellow-3)}\n.tg-c3{--p1:var(--ill-green-1);--p:var(--ill-green);--p2:var(--ill-green-2);--p3:var(--ill-green-3)}\n.tg-c4{--p1:var(--ill-pink-1);--p:var(--ill-pink);--p2:var(--ill-pink-2);--p3:var(--ill-pink-3)}\n.tg-c5{--p1:var(--ill-orange-1);--p:var(--ill-orange);--p2:var(--ill-orange-2);--p3:var(--ill-orange-3)}\n.tg-c6{--p1:var(--ill-aqua-1);--p:var(--ill-aqua);--p2:var(--ill-aqua-2);--p3:var(--ill-aqua-3)}\n.tg-sh{fill:var(--drop);display:none}\n.tg-pc.lift .tg-sh{display:inline}\n.tg-ld{fill:var(--p2);stroke:var(--p3);stroke-width:2px}\n.tg-bs{fill:var(--p);stroke:var(--p3);stroke-width:2px}\n.tg-hi{fill:none;stroke:var(--p1);stroke-width:3.5px}\n.tg-rg{fill:none;stroke:none;stroke-width:5px}\n.tg-pc.fixed .tg-ld{display:none} /* pieces placed for you lie flat in the picture; the child's stand on a ledge */\n.tg-pc.sel .tg-rg{stroke:var(--bt)}\n.tg-pc.tip .tg-rg{stroke:var(--bt);stroke-width:6px;stroke-dasharray:9 6}\n.tg-pc.bad .tg-rg{stroke:var(--try-ink);stroke-dasharray:6 5}\n.tg-pc.lift .tg-pa{transform:translate(-2px,-4px)}\n.tg-pa{transform-box:fill-box;transform-origin:center}\n.tg.won .tg-pa{animation:k-pop 520ms var(--ease) var(--d,0ms) both}\n/* Brain Teasers: Word Search (P3-15, src/js/87-bt-wsearch.js). Tokens only; motion is transform and opacity. --cs (the square size)\n   and --n come from the JS layout. A found word: a soft band with round ends under its letters (SVG, the word's colour) and, in the\n   list, the same tint, a strike-through and a tick (never colour alone). On a phone the puzzle uses the stage's side padding too,\n   so an 8 x 8 grid keeps 44 px squares at 380 px (BRAIN_TEASERS 8, dense grids). */\n.ws{display:flex;flex-direction:column;gap:var(--s-3);width:calc(100% + var(--s-4));min-height:100%;margin:0 calc(var(--s-2) * -1)}\n.ws-say{flex:none;display:flex;align-items:center;gap:var(--s-2);min-height:var(--tap);padding:var(--s-1) var(--s-1) var(--s-1) var(--s-3);\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 3px 0 var(--ledge-soft)}\n.ws-msg{flex:1;min-width:0;margin:0;font-size:var(--fs-3);font-weight:700;line-height:1.3;color:var(--ink)}\n.ws-msg.good{color:var(--good-ink)}\n.ws-msg.try{color:var(--try-ink)}\n.ws-msg.hint{color:var(--bt-shade)}\n.ws-spk{flex:none}\n.ws-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-3)}\n/* the grid: a white card, letters on top of the bands */\n.ws-board{position:relative;display:grid;grid-template-columns:repeat(var(--n),var(--cs,44px));grid-auto-rows:var(--cs,44px);padding:4px;\n  border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 3px var(--bt-tint),0 4px 0 var(--ledge-soft);\n  touch-action:none;-webkit-user-select:none;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.ws-board.won{animation:k-pop var(--t-slow) var(--spring)}\n.ws-c{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cs,44px) * .56);font-weight:700;\n  line-height:1;color:var(--ink);pointer-events:none}\n.ws-ov{position:absolute;inset:4px;width:calc(100% - 8px);height:calc(100% - 8px);overflow:visible;pointer-events:none}\n.ws-band{stroke:var(--wc);stroke-width:.78;stroke-linecap:round;animation:ws-in var(--t-slow) var(--ease)}\n@keyframes ws-in{from{opacity:0}to{opacity:1}}\n.ws-live{stroke:var(--bt);stroke-width:.8;stroke-linecap:round;opacity:.28}\n.ws-live.no{stroke:var(--try);opacity:.6;animation:ws-no .9s var(--ease) forwards}\n@keyframes ws-no{0%,50%{opacity:.6}100%{opacity:0}}\n.ws-hl{stroke:var(--bt-tint);stroke-width:.96;stroke-linecap:round}\n.ws-ring{fill:none;stroke:var(--star-shade);stroke-width:.1}\n.ws-pk{fill:var(--bt-tint);stroke:var(--bt);stroke-width:.08}\n/* the words to find */\n.ws-side{flex:none;display:flex;flex-direction:column;align-items:center;gap:var(--s-2);width:100%}\n.ws-count{margin:0;font-size:var(--fs-2);font-weight:700;color:var(--ink-2)}\n.ws-list{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 8px;margin:0;padding:0;list-style:none}\n.ws-w{display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:2px 14px;border-radius:var(--r-pill);background:var(--surface);\n  box-shadow:inset 0 0 0 2px var(--line);font-size:var(--fs-3);font-weight:700;letter-spacing:.04em;color:var(--ink)}\n.ws-w.got{padding-right:10px;background:var(--wc);box-shadow:none;color:var(--ink-2)}\n.ws-w.got .ws-t{text-decoration:line-through;text-decoration-thickness:3px}\n.ws-w .ic{flex:none;color:var(--good-ink)}\n.ws-D .ws-w{font-size:var(--fs-2)}\n.wk-yellow{--wc:var(--ill-yellow-1)}\n.wk-green{--wc:var(--ill-green-1)}\n.wk-aqua{--wc:var(--ill-aqua-1)}\n.wk-pink{--wc:var(--ill-pink-1)}\n.wk-purple{--wc:var(--ill-purple-1)}\n.wk-orange{--wc:var(--ill-orange-1)}\n.wk-blue{--wc:var(--ill-blue-1)}\n.wk-hint{--wc:var(--star-tint)}\n.ws-band.wk-hint{stroke:var(--star)}\n/* wide screens: the grid on the left, the talk line and the words on the right */\n.ws.wide{display:grid;grid-template-columns:auto minmax(0,320px);grid-template-rows:auto 1fr;align-content:center;justify-content:center;\n  gap:var(--s-4) var(--s-6);width:100%;margin:0}\n.ws.wide .ws-main{display:contents}\n.ws.wide .ws-board{grid-column:1;grid-row:1 / span 2;align-self:center}\n.ws.wide .ws-say{grid-column:2;grid-row:1;align-self:end}\n.ws.wide .ws-side{grid-column:2;grid-row:2;align-items:flex-start;align-self:start}\n.ws.wide .ws-list{justify-content:flex-start}\n@media (max-width:480px){\n  .ws-msg{font-size:var(--fs-2)}\n  .ws-w{min-height:32px;padding:2px 10px;font-size:var(--fs-2)}\n}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- Brain Teasers: Tangrams (P3-11; BRAIN_TEASERS.md 5.7, 7, 8) ----------
   The seven classic pieces (two big triangles L, a middle triangle M, two small triangles S, a square Q, a parallelogram P) fill a
   silhouette. Puzzles are authored in src/data/d-puz-tangram.js (PUZ.tangram, format documented there) as their SOLUTION, so every
   puzzle is solvable by construction; tools/test.js proves each one exactly (no overlap, one connected shape, exact cover).

   UNITS AND EXACT NUMBERS. The big square that the seven pieces make has side 4, so the pieces are (k = 0, before any move):
     L (0,0) (4,0) (2,2)    M (0,0) (2,0) (0,2)    S (0,0) (2,0) (1,1)    Q (1,0) (2,1) (1,2) (0,1)    P (0,0) (2,0) (3,1) (1,1)
   (y points down, as on screen). A placement is [k, f, x, y]: flip f (x -> -x, the parallelogram only), then turn k x 45 degrees
   clockwise about (0,0), then move by (x, y). Turning by 45 degrees brings in sqrt(2), so the data keeps x and y exact as a number
   or a pair [a, b] = a + b * sqrt(2)/2 (a and b whole or half numbers); every corner of every piece is then such a pair too.
   On the screen positions are plain numbers in units: two corners closer than 1e-4 unit are the same point, and areas within 0.02
   unit^2 (2% of a small triangle) are equal. Snapping lands pieces exactly on corners, so a right answer is exact up to rounding.

   BANDS AND LEVELS (section 7, "help: outlines -> one piece placed -> nothing"; TG.PLAN). Level L uses puzzle L-1 of the bank (the
   bank is in order of difficulty); past the end of the bank a level picks one of the harder half by the seeded rnd. The seeded rnd
   also mirrors the picture (left-right) and picks which pieces the child places and how they lie in the tray:
     A (PK-K)  2 pieces to place (levels 1-6), then 3; only big pieces (the big triangles, the middle triangle, the square); the
               rest of the picture is already built; the outline of every missing piece is drawn; levels 1-6 the tray pieces already
               lie the right way round and at most one big triangle is to place (so a piece fits the one outline of its kind that
               is left without turning; R-01b), then they need turning.
     B (1-2)   4 pieces (levels 1-6), then 5, any of the seven; outlines drawn; turning needed; the parallelogram comes the right way
               up until level 8, then it may need a flip.
     C (3-4)   all seven, outlines hidden, one piece placed for you (levels 1-6 a big triangle, then any other piece).
     D (5-6)   all seven, no help.
   Puzzle (JSON): {id, name, say, b band, n bank index, m mirrored 0/1, pcs: [[k, f, x, y] x 7 exact, pieces in the order
   L L M S S Q P], fix: [piece indexes placed for you], ol: 1 when outlines show, tray: [[k, f] x 7 how each piece starts]}.

   SOLVED (TG.solved): every piece is on the board, no two pieces overlap (intersection area <= 0.02), and every piece lies inside
   the silhouette (its overlap with the solution pieces adds up to its own area within 0.02). Since the pieces' areas add up to
   the silhouette's, that is an exact cover. Any arrangement counts, not only the stored one, so the two big and the two small
   triangles are interchangeable, the square can be turned 90 degrees, and so on.

   STATE (api.saveState after every move; TG.fit refuses one that does not belong to the puzzle): {pc: per piece null (placed for
   you), [k, f] (in the tray) or [k, f, x, y] (on the board, units), h: the slot (solution piece) a hint is showing, or -1}.

   INPUT (one svg, touch-action none, pointer events for touch, pen and mouse): drag a piece from the tray or the board; on drop it
   snaps (TG.snap): among the moves of up to 0.45 unit (at least 16 px, at most 30 px) that put one of its corners on a corner of the
   silhouette, of the hidden solution or of another piece, it takes the one that fits (inside, no overlap), then the one with the
   most corners landing on corners, then the shortest. A drop on the tray puts the piece back. Tap a piece to pick it (a purple
   ring); tap the picked piece again to turn it 45 degrees clockwise (about its middle, then it snaps again). With a piece picked, a
   tap on the board moves it there (tap-then-tap, section 8). Buttons: Turn, Flip (only for the parallelogram), Undo (40 steps,
   not saved). Keys: R turns, F flips, U undoes. A piece that sticks out or lies on another gets an amber dashed ring.
   HINTS (5.7): 1) the outline of one slot glows yellow and its piece is picked; 2) that piece turns (and flips) the right way;
   3) it goes in (a piece in the way goes back to the tray). Tiers 1 and 2 never move a piece. No mistakes are counted: a piece in
   the wrong place is part of trying.
   DRAWING: the silhouette is one path (TG.outline joins the solution pieces and drops the inner edges), dark slate with a shadow
   along its top-left inside edge (light from the top left). Pieces: a ledge in the shade tone below, the base colour, a light edge
   on the sides facing the light, a deep outline; colours are --ill-* tokens (.tg-c0 .. .tg-c6), and the shapes differ anyway. */
const TG = (() => {
  const H = Math.SQRT1_2;
  const KIND = 'LLMSSQP';
  const SHAPE = {
    L: [[0, 0], [4, 0], [2, 2]], M: [[0, 0], [2, 0], [0, 2]], S: [[0, 0], [2, 0], [1, 1]],
    Q: [[1, 0], [2, 1], [1, 2], [0, 1]], P: [[0, 0], [2, 0], [3, 1], [1, 1]],
  };
  const AREA = { L: 4, M: 2, S: 1, Q: 2, P: 2 };
  const COLOUR = ['red', 'blue', 'yellow', 'green', 'pink', 'orange', 'light blue'];
  const SAME = 1e-4, EPS_A = 0.02;
  // how each band is helped (section 7): pieces to place by level, outlines, pieces placed for you, tray turned right
  const PLAN = {
    A: lv => ({ move: lv <= 6 ? 2 : 3, ol: 1, big: 1, turned: lv <= 6, flip: 0 }), // R-01b: no turning on levels 1-6 (was 1-4)
    B: lv => ({ move: lv <= 6 ? 4 : 5, ol: 1, big: 0, turned: false, flip: lv >= 9 }),
    C: lv => ({ move: 6, ol: 0, big: 0, turned: false, flip: 1, given: lv <= 6 ? 'L' : 'other' }),
    D: () => ({ move: 7, ol: 0, big: 0, turned: false, flip: 1 }),
  };
  const nameOf = (t, b) => ({ L: 'big triangle', M: 'middle triangle', S: 'small triangle', Q: 'square',
    P: b == 'A' || b == 'B' ? 'slanted piece' : 'parallelogram' })[t];

  /* ---------- exact numbers: n or [a, b] = a + b * sqrt(2)/2; exact points [xa, xb, ya, yb] ---------- */
  const pair = v => Array.isArray(v) ? [+v[0], +v[1]] : [+v, 0];
  const num = v => { const p = pair(v); return p[0] + p[1] * H; };
  const dataOf = (a, b) => b === 0 ? a : [a, b];
  const xrot = p => [(p[1] - p[3]) / 2, p[0] - p[2], (p[1] + p[3]) / 2, p[0] + p[2]];
  const xflip = p => [-p[0], -p[1], p[2], p[3]];
  function xlocal(t, k, f) {
    return SHAPE[t].map(([x, y]) => {
      let p = [x, 0, y, 0];
      if (f) p = xflip(p);
      for (let i = 0; i < k; i++) p = xrot(p);
      return p;
    });
  }
  // the exact corners of a placement (x, y in the data form)
  function xverts(t, k, f, x, y) {
    const X = pair(x), Y = pair(y);
    return xlocal(t, k, f).map(p => [p[0] + X[0], p[1] + X[1], p[2] + Y[0], p[3] + Y[1]]);
  }
  const xeq = (a, b) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
  // the same piece without a flip, for the pieces whose mirror image is the piece itself turned (all but the parallelogram)
  function xnorm(t, k, f, x, y) {
    if (!f || t == 'P') return [k, f, x, y];
    const want = xverts(t, k, f, x, y);
    for (let k2 = 0; k2 < 8; k2++) {
      const loc = xlocal(t, k2, 0);
      for (const w of want) {
        const d = [w[0] - loc[0][0], w[1] - loc[0][1], w[2] - loc[0][2], w[3] - loc[0][3]];
        const got = loc.map(p => [p[0] + d[0], p[1] + d[1], p[2] + d[2], p[3] + d[3]]);
        if (got.every(g => want.some(v => xeq(g, v)))) return [k2, 0, dataOf(d[0], d[1]), dataOf(d[2], d[3])];
      }
    }
    throw new Error('tangram: no unflipped form of ' + t);
  }
  // the picture mirrored left-right: x -> -x for every corner
  function xmirror(t, pc) {
    const X = pair(pc[2]);
    return xnorm(t, (8 - pc[0]) % 8, 1 - pc[1], dataOf(-X[0], -X[1]), pc[3]);
  }

  /* ---------- plain-number geometry (units) ---------- */
  const LOC = {};
  for (const t in SHAPE) for (let f = 0; f < 2; f++) for (let k = 0; k < 8; k++) {
    LOC[t + k + f] = xlocal(t, k, f).map(p => [p[0] + p[1] * H, p[2] + p[3] * H]);
  }
  const local = (t, k, f) => LOC[t + k + (f ? 1 : 0)];
  const poly = (t, k, f, x, y) => local(t, k, f).map(([a, b]) => [a + x, b + y]);
  const mid = pl => [pl.reduce((s, q) => s + q[0], 0) / pl.length, pl.reduce((s, q) => s + q[1], 0) / pl.length];
  const area2 = pl => pl.reduce((s, q, i) => { const r = pl[(i + 1) % pl.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0);
  const area = pl => Math.abs(area2(pl)) / 2;
  const ccw = pl => area2(pl) < 0 ? pl.slice().reverse() : pl;
  // the area two convex polygons share (Sutherland-Hodgman)
  function shared(a, b) {
    let o = ccw(a);
    b = ccw(b);
    for (let i = 0; i < b.length && o.length; i++) {
      const [ax, ay] = b[i], [bx, by] = b[(i + 1) % b.length], ex = bx - ax, ey = by - ay;
      const side = q => ex * (q[1] - ay) - ey * (q[0] - ax);
      const inp = o;
      o = [];
      for (let j = 0; j < inp.length; j++) {
        const P = inp[j], Q = inp[(j + 1) % inp.length], sp = side(P), sq = side(Q);
        if (sp >= 0) o.push(P);
        if ((sp >= 0) != (sq >= 0)) { const t = sp / (sp - sq); o.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
      }
    }
    return o.length > 2 ? area(o) : 0;
  }
  const near = (a, b, e = SAME) => Math.abs(a[0] - b[0]) < e && Math.abs(a[1] - b[1]) < e;
  const samePoly = (a, b) => a.length == b.length && a.every(q => b.some(r => near(q, r)));
  // The outline of a set of pieces that do not overlap: every edge is cut at the corners lying on it; a piece of edge that two
  // pieces share runs both ways and is dropped; the rest are joined into loops (outer loops turn one way, holes the other).
  function outline(polys) {
    const V = [];
    const at = q => { let i = V.findIndex(r => near(q, r, 1e-6)); if (i < 0) { i = V.length; V.push(q); } return i; };
    polys.forEach(pl => ccw(pl).forEach(at));
    const E = new Map();
    for (const pl of polys.map(ccw)) {
      for (let i = 0; i < pl.length; i++) {
        const a = pl[i], b = pl[(i + 1) % pl.length], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy;
        const cut = V.map((q, j) => [j, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / L2, Math.abs((q[0] - a[0]) * dy - (q[1] - a[1]) * dx) / Math.sqrt(L2)])
          .filter(([, t, d]) => t > 1e-9 && t < 1 - 1e-9 && d < 1e-6).sort((p, q) => p[1] - q[1]).map(c => c[0]);
        const chain = [at(a), ...cut, at(b)];
        for (let j = 0; j + 1 < chain.length; j++) {
          const f = chain[j], g = chain[j + 1], back = g + '>' + f;
          if (E.has(back)) E.delete(back); else E.set(f + '>' + g, [f, g]);
        }
      }
    }
    const left = [...E.values()], loops = [];
    while (left.length) {
      const loop = [], first = left.shift();
      let cur = first;
      loop.push(cur[0]);
      for (let guard = 0; guard < 999; guard++) {
        const n = left.findIndex(e => e[0] == cur[1]);
        if (n < 0) break;
        cur = left.splice(n, 1)[0];
        loop.push(cur[0]);
      }
      // drop corners where the outline runs straight on
      const pts = loop.map(i => V[i]).filter((q, i, a) => {
        const p = a[(i + a.length - 1) % a.length], r = a[(i + 1) % a.length];
        return Math.abs((q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0])) > 1e-9;
      });
      if (pts.length > 2) loops.push(pts);
    }
    return loops;
  }

  /* ---------- puzzles ---------- */
  const bank = () => (typeof PUZ != 'undefined' && PUZ.tangram) || []; // the data file loads after the code: read it only in functions
  // the bank entry a level uses (the bank is ordered easy to hard)
  function pickIndex(level, rnd) {
    const n = bank().length;
    if (n >= 12) { const a = Math.floor((level - 1) * n / 12), b = Math.max(a + 1, Math.floor(level * n / 12)); return a + Math.floor(rnd() * (b - a)); }
    if (level <= n) return level - 1;
    const lo = Math.floor(n / 2);
    return lo + Math.floor(rnd() * (n - lo));
  }
  function make(band, level, rnd) {
    const n = pickIndex(level, rnd), e = bank()[n];
    if (!e) throw new Error('tangram: no puzzle ' + n);
    const m = rnd() < 0.5 ? 1 : 0, plan = PLAN[band](level);
    const pcs = e.pcs.map((pc, i) => m ? xmirror(KIND[i], pc) : xnorm(KIND[i], pc[0], pc[1], pc[2], pc[3]));
    // the pieces the child places
    let move;
    const all = [0, 1, 2, 3, 4, 5, 6], order = all.slice();
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (plan.move >= 7) move = all;
    else if (plan.move == 6) {
      const given = plan.given == 'L' ? (rnd() < 0.5 ? 0 : 1) : order.find(i => KIND[i] != 'L');
      move = all.filter(i => i != given);
    } else {
      // R-01b: while the tray pieces lie the right way (band A levels 1-6), never both big triangles: the one placed for you fills
      // the other big triangle's outline, so the piece in the tray fits the one outline left for it without turning
      const one = plan.turned && plan.big;
      move = order.filter((i, j) => (!plan.big || 'LMQ'.includes(KIND[i])) && !(one && KIND[i] == 'L' && order.slice(0, j).some(x => KIND[x] == 'L')));
      move = move.slice(0, plan.move).sort((a, b) => a - b);
    }
    const tray = pcs.map((pc, i) => {
      if (!move.includes(i)) return [pc[0], pc[1]];
      const f = KIND[i] == 'P' && plan.flip ? 0 : pc[1];
      if (plan.turned) return [pc[0], f];
      let k = Math.floor(rnd() * 8);
      if (k == pc[0] && f == pc[1]) k = (k + 3) % 8; // the tray never starts with the answer's turn when turning is part of the level
      return [k, f];
    });
    return { id: e.id, name: e.name, say: e.say, b: band, n, m, pcs, fix: all.filter(i => !move.includes(i)), ol: plan.ol, tray };
  }
  const solPoly = (p, i) => { const s = p.pcs[i]; return poly(KIND[i], s[0], s[1], num(s[2]), num(s[3])); };
  const solPolys = p => p.pcs.map((s, i) => solPoly(p, i));
  const movable = p => [0, 1, 2, 3, 4, 5, 6].filter(i => !p.fix.includes(i));
  const fresh = p => ({ pc: p.tray.map((t, i) => p.fix.includes(i) ? null : [t[0], t[1]]), h: -1 });
  // the polygon of piece i now (units), or null while it is in the tray
  function piecePoly(p, st, i) {
    if (p.fix.includes(i)) return solPoly(p, i);
    const e = st.pc[i];
    return e && e.length == 4 ? poly(KIND[i], e[0], e[1], e[2], e[3]) : null;
  }
  // a saved state that belongs to this puzzle
  function fit(p, st) {
    if (!st || typeof st != 'object' || Array.isArray(st) || !Array.isArray(st.pc) || st.pc.length != 7) return false;
    for (let i = 0; i < 7; i++) {
      const e = st.pc[i];
      if (p.fix.includes(i)) { if (e !== null) return false; continue; }
      if (!Array.isArray(e) || (e.length != 2 && e.length != 4)) return false;
      if (!Number.isInteger(e[0]) || e[0] < 0 || e[0] > 7 || (e[1] !== 0 && e[1] !== 1) || (e[1] && KIND[i] != 'P')) return false;
      if (e.length == 4 && !(typeof e[2] == 'number' && typeof e[3] == 'number' && Math.abs(e[2]) < 60 && Math.abs(e[3]) < 60)) return false;
    }
    if (!Number.isInteger(st.h) || st.h < -1 || st.h > 6 || (st.h >= 0 && p.fix.includes(st.h))) return false;
    return true;
  }
  // does polygon pl (piece i) lie inside the silhouette without covering another piece?
  function fits(p, st, i, pl) {
    const sol = solPolys(p);
    if (sol.reduce((s, q) => s + shared(pl, q), 0) < area(pl) - EPS_A) return false;
    for (let j = 0; j < 7; j++) {
      if (j == i) continue;
      const q = piecePoly(p, st, j);
      if (q && shared(pl, q) > EPS_A) return false;
    }
    return true;
  }
  function solved(p, st) {
    const sol = solPolys(p), pls = [];
    for (let i = 0; i < 7; i++) { const q = piecePoly(p, st, i); if (!q) return false; pls.push(q); }
    for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) if (shared(pls[i], pls[j]) > EPS_A) return false;
    return pls.every(pl => sol.reduce((s, q) => s + shared(pl, q), 0) >= area(pl) - EPS_A);
  }
  // corners a dropped piece may snap to: the silhouette's and the hidden solution's, and those of the other pieces on the board
  function corners(p, st, skip) {
    const out = [];
    const add = q => { if (!out.some(r => near(q, r))) out.push(q); };
    solPolys(p).forEach(pl => pl.forEach(add));
    for (let j = 0; j < 7; j++) if (j != skip) { const q = piecePoly(p, st, j); if (q) q.forEach(add); }
    return out;
  }
  // where piece i (turn k, flip f) lands when dropped at (x, y), tol in units: {x, y, snapped, ok}
  function snap(p, st, i, k, f, x, y, tol) {
    const t = KIND[i], pl = poly(t, k, f, x, y), C = corners(p, st, i), seen = [];
    let best = null;
    for (const v of pl) for (const c of C) {
      const dx = c[0] - v[0], dy = c[1] - v[1], d = Math.hypot(dx, dy);
      if (d > tol || seen.some(s => near(s, [dx, dy]))) continue;
      seen.push([dx, dy]);
      const q = pl.map(r => [r[0] + dx, r[1] + dy]);
      const hits = q.filter(r => C.some(c2 => near(r, c2))).length, ok = fits(p, st, i, q);
      const s = [ok ? 1 : 0, hits, -d];
      if (!best || s[0] > best.s[0] || (s[0] == best.s[0] && (s[1] > best.s[1] || (s[1] == best.s[1] && s[2] > best.s[2])))) best = { s, dx, dy, ok };
    }
    if (!best) return { x, y, snapped: false, ok: fits(p, st, i, pl) };
    return { x: x + best.dx, y: y + best.dy, snapped: true, ok: best.ok };
  }
  // a piece turned or flipped about its middle: the new x, y that keep the middle where it was
  function about(t, k, f, x, y, k2, f2) {
    const a = mid(poly(t, k, f, x, y)), b = mid(local(t, k2, f2));
    return [a[0] - b[0], a[1] - b[1]];
  }
  // which solution slots are filled by a piece of their own kind lying exactly there; and by which piece
  function filled(p, st) {
    const sol = solPolys(p), by = new Array(7).fill(-1), used = new Set();
    for (let s = 0; s < 7; s++) for (let j = 0; j < 7; j++) {
      if (used.has(j) || KIND[j] != KIND[s]) continue;
      const q = piecePoly(p, st, j);
      if (q && samePoly(q, sol[s])) { by[s] = j; used.add(j); break; }
    }
    return { by, used };
  }
  const HINT_ORDER = [0, 1, 2, 6, 5, 3, 4]; // big pieces first
  // the slot a hint is about and the piece that goes there: {s, i} or null when every slot is filled
  function hintTarget(p, st) {
    const { by, used } = filled(p, st);
    const inTray = j => st.pc[j] && st.pc[j].length == 2;
    const pieceFor = s => {
      const c = movable(p).filter(j => KIND[j] == KIND[s] && !used.has(j));
      return c.find(inTray) != null ? c.find(inTray) : c.length ? c[0] : -1;
    };
    if (st.h >= 0 && by[st.h] < 0 && pieceFor(st.h) >= 0) return { s: st.h, i: pieceFor(st.h) };
    const open = HINT_ORDER.filter(s => by[s] < 0 && pieceFor(s) >= 0);
    if (!open.length) return null;
    const s = open.find(x => inTray(pieceFor(x))) != null ? open.find(x => inTray(pieceFor(x))) : open[0];
    return { s, i: pieceFor(s) };
  }
  // a hint as a change of state (the screen shows it): {st, s, i, tier, back: pieces sent back to the tray} or null
  function hint(p, st, tier) {
    const tg = hintTarget(p, st);
    if (!tg) return null;
    const n = JSON.parse(JSON.stringify(st)), { s, i } = tg, sp = p.pcs[s], t = KIND[i], e = n.pc[i], back = [];
    n.h = s;
    if (tier == 2) {
      if (e.length == 2) n.pc[i] = [sp[0], sp[1]];
      else { const [x, y] = about(t, e[0], e[1], e[2], e[3], sp[0], sp[1]); n.pc[i] = [sp[0], sp[1], x, y]; }
    } else if (tier >= 3) {
      n.pc[i] = [sp[0], sp[1], num(sp[2]), num(sp[3])];
      n.h = -1;
      const slot = solPoly(p, s);
      for (const j of movable(p)) {
        if (j == i || n.pc[j].length != 4) continue;
        if (shared(slot, poly(KIND[j], n.pc[j][0], n.pc[j][1], n.pc[j][2], n.pc[j][3])) > EPS_A) { n.pc[j] = [n.pc[j][0], n.pc[j][1]]; back.push(j); }
      }
    }
    return { st: n, s, i, tier, back };
  }
  // the moves that win (tests and the smoke bot): every piece to its own slot, [i, k, f, x, y]
  const solve = p => movable(p).map(i => { const s = p.pcs[i]; return [i, s[0], s[1], num(s[2]), num(s[3])]; });

  return { H, KIND, SHAPE, AREA, COLOUR, PLAN, SAME, EPS_A, nameOf, pair, num, xrot, xflip, xlocal, xverts, xnorm, xmirror, local, poly, mid,
    area, shared, samePoly, outline, bank, pickIndex, make, solPoly, solPolys, movable, fresh, piecePoly, fit, fits, solved, corners, snap,
    about, filled, hintTarget, hint, solve, cur: null };
})();

/* ---------- the screen ---------- */
TG.mount = function (el, p, api) {
  const band = p.b || api.band, K = TG.KIND, mv = TG.movable(p), sol = TG.solPolys(p), timers = new Set();
  const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  let st = api.loadState();
  if (!TG.fit(p, st)) st = TG.fresh(p);
  let sel = -1, drag = null, done = false, msg = '', undo = [], z = mv.slice(), tip = -1;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const intro = `${p.say} ` + (band == 'A' || band == 'B' ? 'Drag each piece into its outline. Tap a piece, then tap it again to turn it.'
    : band == 'C' ? 'One piece is in already. Drag the others in. Tap a piece, then tap it again to turn it.'
      : 'Use all seven pieces. Drag them in. Tap a piece, then tap it again to turn it.');

  el.innerHTML = `<div class="tg tg-${band}"><div class="tg-say">${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'tg-spk' })}` +
    `<p class="tg-msg" aria-live="polite"></p></div><div class="tg-main"><svg class="tg-svg" role="img" aria-label="Tangram: ${esc(p.name)}"></svg></div>` +
    `<div class="tg-ctl">${UI.btn('Turn', { icon: 'rotate', cls: 'tg-turn' })}${UI.btn('Flip', { icon: 'flip', cls: 'tg-flip' })}` +
    `${UI.btn('Undo', { icon: 'undo', cls: 'tg-undo' })}</div></div>`;
  const root = el.querySelector('.tg'), svg = root.querySelector('.tg-svg'), main = root.querySelector('.tg-main');
  const say_ = root.querySelector('.tg-say'), ctl = root.querySelector('.tg-ctl'), msgEl = root.querySelector('.tg-msg');
  const bTurn = root.querySelector('.tg-turn'), bFlip = root.querySelector('.tg-flip'), bUndo = root.querySelector('.tg-undo');
  const side = document.createElement('div');
  side.className = 'tg-side';
  root.append(side);

  function tell(text, kind, speak) {
    msg = text;
    msgEl.textContent = text;
    msgEl.className = 'tg-msg' + (kind ? ' ' + kind : '');
    if (speak) api.say(text);
  }
  root.querySelector('.tg-spk').onclick = () => { try { say(msg); } catch (e) {} };

  /* ---------- svg layers ---------- */
  const mk = (tag, cls, parent) => { const e = document.createElementNS(SVGNS, tag); if (cls) e.setAttribute('class', cls); if (parent) parent.append(e); return e; };
  const clipId = 'tg-clip-' + Math.floor(Math.random() * 1e9);
  const defs = mk('defs', '', svg), clip = mk('clipPath', '', defs);
  clip.setAttribute('id', clipId);
  const clipPath = mk('path', '', clip);
  const gBoard = mk('rect', 'tg-board', svg), gTray = mk('rect', 'tg-tray', svg);
  const gSil = mk('g', 'tg-sil', svg);
  const silBase = mk('path', 'tg-sb', gSil), silLit = mk('path', 'tg-sl', gSil), silEdge = mk('path', 'tg-se', gSil);
  silLit.setAttribute('clip-path', `url(#${clipId})`);
  const gOl = mk('g', 'tg-ols', svg), hintEl = mk('polygon', 'tg-hl', svg);
  const gPcs = mk('g', 'tg-pcs', svg);
  const PE = [];
  for (let i = 0; i < 7; i++) {
    const g = mk('g', `tg-pc tg-c${i}${p.fix.includes(i) ? ' fixed' : ''}`, gPcs), a = mk('g', 'tg-pa', g);
    g.dataset.i = i;
    g.style.setProperty('--d', i * 60 + 'ms');
    PE.push({ g, sh: mk('polygon', 'tg-sh', a), ld: mk('polygon', 'tg-ld', a), bs: mk('polygon', 'tg-bs', a), hi: mk('path', 'tg-hi', a), rg: mk('polygon', 'tg-rg', a) });
  }

  /* ---------- layout: board (silhouette) and tray; portrait: talk line, svg, buttons; landscape: svg, then a side column ---------- */
  const sp = sol.flat(), minX = Math.min(...sp.map(q => q[0])), maxX = Math.max(...sp.map(q => q[0]));
  const minY = Math.min(...sp.map(q => q[1])), maxY = Math.max(...sp.map(q => q[1])), SW = maxX - minX, SH = maxY - minY;
  let W = 300, Hh = 300, u = 40, ox = 0, oy = 0, board = null, tray = null, ut = 20, cells = {}, lastW = 0, lastH = 0;
  function arrange(land) {
    if (land) { root.append(main, side); side.append(say_, ctl); } else root.append(say_, main, ctl);
    root.classList.toggle('land', land);
  }
  // the tray: the pieces in it, each in a cell the size of its box as it lies now (at least 56 px), packed in rows (shelf packing)
  // at the biggest tray scale that fits, never bigger than the board's, so the pieces grow as the tray empties
  const box = l => { const xs = l.map(q => q[0]), ys = l.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  function packTray(s) { // {fits, cells} at tray scale s
    const out = {}, rows = [];
    let row = { w: 0, h: 0, items: [] };
    // P3-12: tallest first, so the rows waste less height (a phone tray with seven pieces got about a fifth bigger)
    const hOf = i => { const b = box(TG.local(K[i], st.pc[i][0], st.pc[i][1])); return b[3] - b[1]; };
    for (const i of mv.filter(j => st.pc[j].length == 2).sort((a, b) => hOf(b) - hOf(a) || a - b)) {
      const b = box(TG.local(K[i], st.pc[i][0], st.pc[i][1])), cw = Math.max(56, Math.ceil((b[2] - b[0]) * s + 14)), ch = Math.max(56, Math.ceil((b[3] - b[1]) * s + 14));
      if (row.items.length && row.w + cw > tray.w - 12) { rows.push(row); row = { w: 0, h: 0, items: [] }; }
      row.items.push([i, cw]);
      row.w += cw;
      row.h = Math.max(row.h, ch);
    }
    rows.push(row);
    const th = rows.reduce((a, r) => a + r.h, 0);
    let y = tray.y + (tray.h - th) / 2;
    for (const r of rows) {
      let x = tray.x + (tray.w - r.w) / 2;
      for (const [i, c] of r.items) { out[i] = { x, y, w: c, h: r.h, cx: x + c / 2, cy: y + r.h / 2 }; x += c; }
      y += r.h;
    }
    return { fits: th <= tray.h - 8 && rows.every(r => r.w <= tray.w - 12 + 1e-6), cells: out };
  }
  function packAll() {
    let lo = 4, hi = Math.max(4, u);
    if (packTray(hi).fits) lo = hi;
    else for (let it = 0; it < 16; it++) { const m = (lo + hi) / 2; if (packTray(m).fits) lo = m; else hi = m; }
    ut = lo;
    cells = packTray(ut).cells;
  }
  function layout() {
    if (!el.isConnected) return;
    const ps = getComputedStyle(el);
    const aw = el.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    const ah = el.clientHeight - parseFloat(ps.paddingTop) - parseFloat(ps.paddingBottom);
    lastW = el.clientWidth; lastH = el.clientHeight;
    const land = aw > ah * 1.15 && aw >= 640, gap = 10, few = mv.length <= 3;
    arrange(land);
    if (land) { W = Math.floor(aw - side.offsetWidth - 16); Hh = Math.floor(ah); }
    else { W = Math.floor(aw); Hh = Math.floor(ah - say_.offsetHeight - ctl.offsetHeight - 2 * gap); }
    W = Math.max(240, W); Hh = Math.max(240, Hh);
    // the board takes the room the silhouette can use at the full width (or height); the tray gets the rest, but at least a share
    const pad = 14;
    if (land) {
      const need = Math.ceil(SW * (Hh - 2 * pad) / SH + 2 * pad), tw = Math.max(Math.round(W * (few ? 0.26 : 0.34)), W - gap - need);
      board = { x: 0, y: 0, w: W - tw - gap, h: Hh };
      tray = { x: W - tw, y: 0, w: tw, h: Hh };
    } else {
      const need = Math.ceil(SH * (W - 2 * pad) / SW + 2 * pad), th = Math.min(Math.round(Hh * 0.5), Math.max(Math.round(Hh * (few ? 0.26 : mv.length >= 6 ? 0.4 : 0.32)), Hh - gap - need));
      board = { x: 0, y: 0, w: W, h: Hh - th - gap };
      tray = { x: 0, y: Hh - th, w: W, h: th };
    }
    u = Math.min((board.w - 2 * pad) / SW, (board.h - 2 * pad) / SH, 96);
    ox = board.x + (board.w - SW * u) / 2 - minX * u;
    oy = board.y + (board.h - SH * u) / 2 - minY * u;
    svg.setAttribute('width', W);
    svg.setAttribute('height', Hh);
    svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
    const rr = (e, r) => { e.setAttribute('x', r.x + 2); e.setAttribute('y', r.y + 2); e.setAttribute('width', r.w - 4); e.setAttribute('height', r.h - 4); e.setAttribute('rx', 20); };
    rr(gBoard, board);
    rr(gTray, tray);
    // the silhouette: one outline path; a lighter copy moved toward the bottom right, clipped to the shape, leaves a shadow along
    // the top-left inside edge
    const d = TG.outline(sol).map(l => 'M' + l.map(q => px(q).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('');
    silBase.setAttribute('d', d);
    silEdge.setAttribute('d', d);
    clipPath.setAttribute('d', d);
    silLit.setAttribute('d', d);
    silLit.setAttribute('transform', `translate(${Math.max(2, u * 0.06).toFixed(1)} ${Math.max(2, u * 0.08).toFixed(1)})`);
    gOl.innerHTML = '';
    if (p.ol) for (const i of mv) { const e = mk('polygon', 'tg-ol', gOl); e.setAttribute('points', pts(sol[i].map(px))); }
    draw();
  }
  const px = q => [ox + q[0] * u, oy + q[1] * u];
  const unit = (x, y) => [(x - ox) / u, (y - oy) / u];
  const pts = a => a.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join(' ');

  /* ---------- drawing ---------- */
  // the piece's corners in px: on the board, in its tray cell, or lifted under the finger (scale u, middle at the point)
  function shapePx(i) {
    const e = p.fix.includes(i) ? null : st.pc[i];
    if (drag && drag.i == i && drag.moved) {
      const l = TG.local(K[i], e[0], e[1]), c = TG.mid(l);
      return l.map(q => [drag.x + drag.gx + (q[0] - c[0]) * u, drag.y + drag.gy + (q[1] - c[1]) * u]);
    }
    const pl = TG.piecePoly(p, st, i);
    if (pl) return pl.map(px);
    const l = TG.local(K[i], e[0], e[1]), b = box(l), cell = cells[i], c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
    return l.map(q => [cell.cx + (q[0] - c[0]) * ut, cell.cy + (q[1] - c[1]) * ut]);
  }
  // the light edges: the sides whose outside faces up and to the left, drawn a little inside the piece
  function litPath(a) {
    const c = TG.mid(a), cw = a.reduce((s, q, i) => { const r = a[(i + 1) % a.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0) > 0;
    let d = '';
    for (let i = 0; i < a.length; i++) {
      const q = a[i], r = a[(i + 1) % a.length], ex = r[0] - q[0], ey = r[1] - q[1], L = Math.hypot(ex, ey);
      let nx = ey / L, ny = -ex / L; // outward normal for a clockwise (on screen) polygon
      if (!cw) { nx = -nx; ny = -ny; }
      if (nx + ny > -0.2) continue;
      const ins = 3.2, sh = (t, s) => [t[0] - nx * ins + (c[0] - t[0]) * s, t[1] - ny * ins + (c[1] - t[1]) * s];
      const A = sh(q, 0.12), B = sh(r, 0.12);
      d += `M${A[0].toFixed(1)} ${A[1].toFixed(1)}L${B[0].toFixed(1)} ${B[1].toFixed(1)}`;
    }
    return d;
  }
  function drawPiece(i, bad) {
    const E = PE[i], a = shapePx(i), lifted = drag && drag.i == i && drag.moved, inTray = !p.fix.includes(i) && st.pc[i].length == 2 && !lifted;
    const lw = Math.max(2, Math.min(5, (inTray ? ut : u) * 0.07));
    const P = pts(a);
    E.bs.setAttribute('points', P);
    E.rg.setAttribute('points', P);
    E.ld.setAttribute('points', pts(a.map(q => [q[0], q[1] + lw])));
    E.sh.setAttribute('points', pts(a.map(q => [q[0] + 7, q[1] + 10])));
    E.hi.setAttribute('d', litPath(a));
    E.g.classList.toggle('lift', !!lifted);
    E.g.classList.toggle('sel', i == sel);
    E.g.classList.toggle('bad', !!bad);
    E.g.classList.toggle('tip', i == tip);
    E.g.classList.toggle('intray', inTray);
  }
  function draw() {
    if (!board) return;
    packAll();
    const busy = drag && drag.moved;
    for (let i = 0; i < 7; i++) {
      let bad = false;
      if (!busy && !done && !p.fix.includes(i)) { const pl = TG.piecePoly(p, st, i); bad = !!pl && !TG.fits(p, st, i, pl); }
      drawPiece(i, bad);
    }
    // stacking: pieces placed for you at the bottom, then the order the child moved them, the piece in the hand on top
    for (const i of p.fix) gPcs.append(PE[i].g);
    for (const i of z) gPcs.append(PE[i].g);
    if (sel >= 0 && !p.fix.includes(sel)) gPcs.append(PE[sel].g);
    if (drag && drag.moved) gPcs.append(PE[drag.i].g);
    if (st.h >= 0 && !done) { hintEl.setAttribute('points', pts(sol[st.h].map(px))); hintEl.style.display = ''; }
    else hintEl.style.display = 'none';
    const s = sel >= 0 ? sel : -1;
    bTurn.disabled = s < 0 || done;
    bFlip.hidden = !(s >= 0 && K[s] == 'P');
    bUndo.disabled = !undo.length || done;
  }

  /* ---------- moves ---------- */
  const store = () => api.saveState(st);
  const remember = () => { undo.push(JSON.stringify(st)); if (undo.length > 40) undo.shift(); };
  const toTop = i => { z = z.filter(j => j != i); z.push(i); };
  const tolU = () => Math.min(30, Math.max(16, 0.45 * u)) / u;
  function after(i, res) {
    tip = -1;
    if (TG.solved(p, st)) return finish();
    if (res && st.pc[i].length == 4) {
      if (!res.ok) tell(`The ${TG.COLOUR[i]} ${TG.nameOf(K[i], band)} sticks out or lies on another piece. Move it or turn it.`, 'try');
      else if (res.snapped) { api.sfx.pop(2); tell(msgAfter(), ''); }
      else tell('Drop it closer to a corner and it will click into place.', '');
    }
  }
  function msgAfter() {
    const left = mv.filter(j => st.pc[j].length == 2).length;
    return left ? `Good! ${left} more ${left == 1 ? 'piece' : 'pieces'} to go.` : 'All the pieces are out. Fix the ones that do not fit.';
  }
  function place(i, k, f, x, y) {
    const r = TG.snap(p, st, i, k, f, x, y, tolU());
    st.pc[i] = [k, f, r.x, r.y];
    if (st.h >= 0 && TG.filled(p, st).by[st.h] >= 0) st.h = -1;
    toTop(i);
    return r;
  }
  function turn(i, flip) {
    if (done || i < 0 || p.fix.includes(i)) return;
    if (flip && K[i] != 'P') return;
    remember();
    const e = st.pc[i], k2 = flip ? e[0] : (e[0] + 1) % 8, f2 = flip ? 1 - e[1] : e[1];
    api.sfx.click();
    let r = null;
    if (e.length == 2) st.pc[i] = [k2, f2];
    else { const [x, y] = TG.about(K[i], e[0], e[1], e[2], e[3], k2, f2); r = place(i, k2, f2, x, y); }
    sel = i;
    if (!r) tell(flip ? 'Flipped over.' : 'Turned. Tap again to keep turning.', '');
    after(i, r);
    store();
    draw();
  }
  function moveTo(i, cx, cy) { // the piece's middle to (cx, cy) in px
    if (done) return;
    remember();
    const e = st.pc[i], l = TG.local(K[i], e[0], e[1]), c = TG.mid(l);
    const qx = Math.max(board.x + 4, Math.min(board.x + board.w - 4, cx)), qy = Math.max(board.y + 4, Math.min(board.y + board.h - 4, cy));
    const [ux, uy] = unit(qx, qy);
    const r = place(i, e[0], e[1], ux - c[0], uy - c[1]);
    after(i, r);
    store();
  }
  function toTray(i) {
    remember();
    st.pc[i] = [st.pc[i][0], st.pc[i][1]];
    tell('Back in the tray.', '');
    store();
  }
  function finish() {
    done = true;
    sel = -1;
    st.h = -1;
    root.classList.add('won');
    api.sfx.chime();
    tell(`You made the ${p.name.toLowerCase()}!`, 'good', true);
    store();
    draw();
    api.win({ mistakes: 0 });
  }

  /* ---------- pointer input ---------- */
  function hit(x, y) {
    const order = z.slice().reverse();
    if (sel >= 0 && !p.fix.includes(sel)) order.unshift(sel);
    for (const i of order) { // board pieces first, the top one first; a margin around each makes small pieces easy to catch
      const pl = TG.piecePoly(p, st, i);
      if (!pl) continue;
      const a = pl.map(px);
      if (inside(a, x, y) || edgeDist(a, x, y) <= 12) return i;
    }
    for (const i of mv) { const c = cells[i]; if (c && st.pc[i].length == 2 && x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) return i; }
    return -1;
  }
  function inside(a, x, y) {
    let r = false;
    for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
      if ((a[i][1] > y) != (a[j][1] > y) && x < (a[j][0] - a[i][0]) * (y - a[i][1]) / (a[j][1] - a[i][1]) + a[i][0]) r = !r;
    }
    return r;
  }
  function edgeDist(a, x, y) {
    let m = 1e9;
    for (let i = 0; i < a.length; i++) {
      const q = a[i], r = a[(i + 1) % a.length], dx = r[0] - q[0], dy = r[1] - q[1];
      const t = Math.max(0, Math.min(1, ((x - q[0]) * dx + (y - q[1]) * dy) / (dx * dx + dy * dy)));
      m = Math.min(m, Math.hypot(x - q[0] - t * dx, y - q[1] - t * dy));
    }
    return m;
  }
  const pos = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const inRect = (r, x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  svg.addEventListener('pointerdown', e => {
    if (done || drag) return;
    e.preventDefault();
    try { svg.setPointerCapture(e.pointerId); } catch (er) {}
    const [x, y] = pos(e), i = hit(x, y);
    let gx = 0, gy = 0;
    if (i >= 0) {
      const pl = TG.piecePoly(p, st, i);
      if (pl) { const c = px(TG.mid(pl)); gx = c[0] - x; gy = c[1] - y; }
    }
    drag = { id: e.pointerId, i, sx: x, sy: y, x, y, gx, gy, moved: false };
  });
  svg.addEventListener('pointermove', e => {
    if (!drag || e.pointerId != drag.id) return;
    const [x, y] = pos(e);
    drag.x = x; drag.y = y;
    if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) > 7 && drag.i >= 0) {
      drag.moved = true;
      sel = drag.i;
      tip = -1;
      api.sfx.click();
    }
    if (drag.moved) { drawPiece(drag.i, false); gPcs.append(PE[drag.i].g); }
  });
  const up = e => {
    if (!drag || e.pointerId != drag.id) return;
    const d = drag, [x, y] = pos(e);
    drag = null;
    if (e.type == 'pointercancel') { draw(); return; }
    if (d.moved) {
      if (inRect(tray, x, y) && !inRect(board, x, y)) toTray(d.i);
      else moveTo(d.i, x + d.gx, y + d.gy);
    } else if (d.i >= 0) {
      if (sel == d.i) return turn(d.i, false);
      sel = d.i;
      api.sfx.click();
      tell(`The ${TG.COLOUR[d.i]} ${TG.nameOf(K[d.i], band)}. Drag it, tap it again to turn it, or tap where it should go.`, '');
    } else if (sel >= 0 && inRect(board, x, y)) moveTo(sel, x, y);
    else sel = -1;
    draw();
  };
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  bTurn.onclick = () => turn(sel, false);
  bFlip.onclick = () => turn(sel, true);
  bUndo.onclick = () => {
    if (!undo.length || done) return;
    st = JSON.parse(undo.pop());
    api.sfx.del();
    tell('Undone.', '');
    store();
    draw();
  };
  const keyd = e => {
    if (!svg.isConnected || $('.ovl') || done || /^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '')) return;
    const k = (e.key || '').toLowerCase();
    if (k == 'r') turn(sel, false);
    else if (k == 'f') turn(sel, true);
    else if (k == 'u') bUndo.onclick();
  };
  document.addEventListener('keydown', keyd);
  let rz = 0;
  const onResize = () => { clearTimeout(rz); rz = setTimeout(() => { if (el.clientWidth != lastW || el.clientHeight != lastH) layout(); }, 120); };
  window.addEventListener('resize', onResize);

  /* ---------- hints ---------- */
  function hintNow(tier) {
    if (done) return false;
    const h = TG.hint(p, st, tier);
    if (!h) return false;
    remember();
    st = h.st;
    const nm = `${TG.COLOUR[h.i]} ${TG.nameOf(K[h.i], band)}`;
    if (tier == 1) {
      sel = h.i; tip = h.i;
      tell(`See the yellow outline? The ${nm} goes there.`, 'hint', true);
    } else if (tier == 2) {
      sel = h.i; tip = h.i;
      tell(`The ${nm} is turned the right way now. Drag it into the yellow outline.`, 'hint', true);
    } else {
      sel = -1; tip = -1;
      toTop(h.i);
      tell(`Here is where the ${nm} goes.` + (h.back.length ? ' A piece in its way went back to the tray.' : ''), 'hint', true);
      if (TG.solved(p, st)) { store(); finish(); return true; }
    }
    store();
    draw();
    return true;
  }

  /* ---------- start ---------- */
  const fresh_ = mv.every(i => st.pc[i].length == 2);
  tell(fresh_ ? intro : 'Keep going! Drag the pieces into the shape.', '', fresh_ && (band == 'A' || band == 'B')); // R-01b: band B speaks its first instruction too
  layout();
  later(layout, 60); // the stage can still be settling (fonts, the frame's top bar): look again once
  const inst = {
    hint: hintNow,
    destroy() {
      timers.forEach(clearTimeout);
      timers.clear();
      clearTimeout(rz);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', keyd);
      if (TG.cur && TG.cur.inst === inst) TG.cur = null;
    },
  };
  // for the smoke bot and the screenshots: where things are on the page
  TG.cur = {
    inst, p, st: () => st, sel: () => sel, u: () => u, ut: () => ut,
    page(q) { const r = svg.getBoundingClientRect(), a = px(q); return { x: r.left + a[0], y: r.top + a[1] }; },
    // the middle of piece i on the page: its tray cell, or its middle on the board
    at(i) {
      const r = svg.getBoundingClientRect(), pl = TG.piecePoly(p, st, i);
      if (pl) { const a = px(TG.mid(pl)); return { x: r.left + a[0], y: r.top + a[1] }; }
      return { x: r.left + cells[i].cx, y: r.top + cells[i].cy };
    },
    cell: i => cells[i] && { w: cells[i].w, h: cells[i].h },
    box: i => { const a = shapePx(i), xs = a.map(q => q[0]), ys = a.map(q => q[1]); return { w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; },
  };
  return inst;
};

BT.reg({
  id: 'tangram', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: (band, level, rnd) => TG.make(band, level, rnd),
  mount: (el, p, api) => TG.mount(el, p, api),
  solve: p => TG.solve(p),
});
/* ---------- Brain Teasers: Riddles (P3-14; BRAIN_TEASERS.md 5.9, 7) ----------
   One registered type, `riddle`. The bank is RIDDLES in src/data/d-riddles.js (A11: read only inside functions), 36 riddles per band,
   easiest first. A puzzle is 3 riddles: level L plays bank riddles 3(L-1) to 3L-1, so the band's whole set is used before any riddle
   comes back (Endless replays levels 9-12, as the framework does). The seeded rnd shuffles the choices.
     A (PK-K)  "Who am I?" with 3 picture choices (picFor); the riddle is read aloud by itself, nothing needs reading
     B (1-2)   simple riddles, 4 choices, each a picture with its word
     C (3-4)   wordplay, 4 word choices          D (5-6)  lateral thinking and number riddles, 4 choices
   Every riddle has one clear answer; the wrong choices are not also fair answers (tools/test.js checks what it can: the answer is not
   in the riddle or its hints, choices are all different, reading length per band, BAD, pictures allow-listed).
   Play: tap a choice. A wrong choice turns amber, stays out and counts one mistake (allow 1: one slip still earns 3 stars); the line
   under the riddle says so gently. The right one turns green, the line says the answer, and the next riddle comes after a moment.
   Hints (per riddle; the frame counts the tiers): 1 a nudge, 2 a strong clue (both shown in the yellow hint line and spoken),
   3 takes away the wrong choices but one. After that the riddle has no more hints (hint() returns false).
   State (api.saveState): {i riddle, miss, h hint tier of this riddle, x wrong taps, g choices a hint took away}; RDL.fit rejects a
   state that does not belong to the puzzle (it then starts fresh). */
const RDL = (() => {
  const N = 3, NCH = { A: 3, B: 4, C: 4, D: 4 };
  const THE = ['sun', 'moon'], NONE = ['cheese', 'bread', 'milk'];
  const pic = w => picFor(w, (RIDDLES.pics || {})[w] || '');
  const nameOf = w => (RIDDLES.names || {})[w] || w;
  const art = w => THE.includes(w) ? 'the ' : NONE.includes(w) ? '' : /^[aeiou]/.test(nameOf(w)) ? 'an ' : 'a ';
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  // the answer said in words: "a cow", "an egg", "the sun", "a piano", "63"
  const said = (p, c) => p.pic ? (c == 'dice' ? 'a die' : art(c) + nameOf(c)) : c; // W41: one of them is "a die"
  const ASK = { A: 'Listen to the riddle. Tap the answer.', B: 'Read the riddle. Tap the answer.' };

  function shuffle(a, rnd) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // level L of a band: its three bank riddles, each with its choices shuffled
  function make(band, level, rnd) {
    const bank = RIDDLES[band], L = Math.max(1, Math.min(12, level | 0 || 1)), items = [];
    for (let j = 0; j < N; j++) {
      const k = (N * (L - 1) + j) % bank.length, r = bank[k];
      const ch = shuffle([r.a].concat(r.d.slice(0, NCH[band] - 1)), rnd);
      items.push({ k, q: r.q, ch, a: ch.indexOf(r.a), h: r.h.slice(0, 2) });
    }
    return { band, pic: band == 'A' || band == 'B', items };
  }
  const solve = p => p.items.map(it => it.a);

  const fresh = () => ({ i: 0, miss: 0, h: 0, x: [], g: [] });
  // does a saved state belong to this puzzle?
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const n = p.items.length, int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (!int(s.i, 0, n - 1) || !int(s.miss, 0, 999) || !int(s.h, 0, 3)) return false;
    if (!Array.isArray(s.x) || !Array.isArray(s.g)) return false;
    const it = p.items[s.i], all = s.x.concat(s.g);
    if (!all.every(c => int(c, 0, it.ch.length - 1) && c !== it.a) || new Set(all).size !== all.length) return false;
    if (s.g.length && s.h < 3) return false; // only hint 3 takes choices away
    return all.length <= it.ch.length - 1;
  }
  // hint tier t (1-3) of item it in state s: {text} for tiers 1 and 2, {take: [choice indexes]} for tier 3
  function hintFor(it, s, t) {
    if (t < 3) return { text: it.h[t - 1] };
    const left = it.ch.map((_, c) => c).filter(c => c !== it.a && !s.x.includes(c) && !s.g.includes(c));
    return { take: left.slice(0, Math.max(0, left.length - 1)) };
  }

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh();
    let busy = 0, alive = true;
    const band = api.band || p.band;
    const face = c => p.pic ? `<span class="rd-pic">${pic(c)}</span>${band == 'B' ? `<span class="rd-w">${esc(nameOf(c))}</span>` : ''}` : `<span class="rd-t">${esc(c)}</span>`;
    function draw() {
      const it = p.items[st.i];
      const dots = p.items.map((_, i) => `<i class="${i < st.i ? 'on' : i == st.i ? 'now' : ''}"></i>`).join('');
      const chs = it.ch.map((c, i) => {
        const x = st.x.includes(i), g = st.g.includes(i);
        return `<button class="choice rd-ch${p.pic ? ' pic' : ''}${x ? ' wrong' : ''}${g ? ' off' : ''}" data-c="${i}" aria-label="${esc(p.pic ? nameOf(c) : c)}"` +
          `${x || g ? ' disabled' : ''}>${face(c)}</button>`;
      }).join('');
      const tip = st.h && st.h < 3 ? it.h[st.h - 1] : '';
      el.innerHTML = `<div class="rd rd-${band}"><div class="rd-card"><span class="rd-badge" aria-hidden="true">${ico('question', 30)}</span>` +
        `<div class="rd-body"><span class="rd-dots" role="img" aria-label="Riddle ${st.i + 1} of ${p.items.length}">${dots}</span>` +
        `<p class="rd-q">${esc(it.q)}</p></div>${UI.ibtn('speak', 'Hear the riddle', { size: 'sm', cls: 'rd-say' })}</div>` +
        `<p class="rd-tip" role="status"${tip ? '' : ' hidden'}>${ico('hint', 24)}<span>${esc(tip)}</span></p>` +
        `<p class="rd-msg" role="status" aria-live="polite"></p>` +
        `<div class="rd-chs n${it.ch.length}">${chs}</div></div>`;
      el.querySelector('.rd-say').onclick = () => api.say(it.q);
      el.querySelectorAll('.rd-ch').forEach(b => b.onclick = () => tap(+b.dataset.c, b));
      if (band == 'A' || (band == 'B' && st.i == 0 && !st.miss && !st.x.length)) api.say(it.q); // R-01b: band B speaks its first instruction too (the first riddle)
    }
    const msg = (t, cls) => { const m = el.querySelector('.rd-msg'); if (m) { m.textContent = t; m.className = 'rd-msg' + (cls ? ' ' + cls : ''); } };
    function tap(i, b) {
      const it = p.items[st.i];
      if (busy || !alive || st.x.includes(i) || st.g.includes(i)) return;
      if (i !== it.a) {
        st.miss++;
        st.x.push(i);
        api.saveState(st);
        b.classList.add('wrong');
        b.disabled = true;
        api.sfx.wrong();
        msg(st.x.length == 1 ? 'Not that one. Think again!' : 'Not that one either. You can do it!', 'try');
        return;
      }
      b.classList.add('right');
      el.querySelectorAll('.rd-ch').forEach(x => { x.disabled = true; });
      const w = 'Yes! ' + cap(said(p, it.ch[it.a])) + '.';
      msg(w, 'good');
      api.sfx.right(st.i + 3);
      if (band == 'A' || band == 'B') api.say(w);
      const last = st.i == p.items.length - 1;
      st = { i: st.i + 1, miss: st.miss, h: 0, x: [], g: [] };
      if (last) {
        api.win({ mistakes: st.miss, note: p.items.map((t, n) => `Riddle ${n + 1}: ${said(p, t.ch[t.a])}`) });
        return;
      }
      api.saveState(st);
      busy = setTimeout(() => { busy = 0; if (alive) draw(); }, 1300);
    }
    draw();
    if (ASK[band] && st.i == 0 && !st.miss && !st.h) msg(ASK[band]);
    return {
      hint() {
        if (busy || st.i >= p.items.length || st.h >= 3) return false;
        const it = p.items[st.i], t = st.h + 1, r = hintFor(it, st, t);
        if (t < 3) {
          st.h = t;
          api.saveState(st);
          const tip = el.querySelector('.rd-tip');
          tip.querySelector('span').textContent = r.text;
          tip.hidden = false;
          api.say(r.text);
          return true;
        }
        if (!r.take.length) return false;
        st.h = 3;
        st.g.push(...r.take);
        api.saveState(st);
        r.take.forEach(c => { const b = el.querySelector(`.rd-ch[data-c="${c}"]`); b.classList.add('off'); b.disabled = true; });
        el.querySelector('.rd-tip').hidden = true;
        msg('Just two left. Which one is it?', '');
        return true;
      },
      destroy() { alive = false; clearTimeout(busy); },
    };
  }

  return { make, solve, mount, fit, fresh, hintFor, said, nameOf, NCH };
})();

BT.reg({
  id: 'riddle', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: RDL.make, mount: RDL.mount, solve: RDL.solve,
});
/* ---------- Brain Teasers: Robot Path (P3-13; BRAIN_TEASERS.md 5.8, 7, 8) ----------
   Build a program of blocks, press Go, watch the robot run it step by step. A bump or a stop before the flag is a failed run (one
   mistake; the type allows 3): the robot wobbles, the block that went wrong turns amber, and the child edits.

   Bands and blocks (RB.KIT):
     A  4x4, no walls; arrows up, down, left, right (icons only; tapping a block says its name). Shortest route 3, 4, 5 steps
        (levels 1-4, 5-8, 9-12); from level 7 a gem to pick up on the way. Slots: par + 2.
     B  5x5 with walls; the same arrows (icon and word). Shortest route 6-10 (RB.STEPS); a gem from level 7, two from level 10.
        Slots: par + 3.
     C  6x6 corridor; forward, turn left, turn right, repeat N [ ] (N 2-9, loops nest two deep). Slots: par + 2.
     D  8x8 corridor; as C plus, by level, "repeat until wall" (levels 1-9) or one function (levels 10-12: a second strip of up to 4
        forward and turn blocks, called by the Function block). Slots: par + 1, so a loop (or the function) is needed.
   Worlds: A and B are made here (RB.makeAB): A picks a start and a goal (and a gem) at the right distance; B walks a random path that
   never touches itself, walls every cell off it, then opens walls in random order as long as the shortest route stays as long as the
   walk (a BFS over (cell, gems held) after each one). par = that BFS. C and D come from the bank PUZ.robot (src/data/d-puz-robot.js,
   made and proven by tools/puzzles/robot.js: the exact shortest program is a search too heavy for a tablet). Level L uses bank worlds
   3(L-1)..3L-1 of RB.order(band) (band C: sorted by par, R-01b); the seeded rnd picks one and one of the 8 turns and mirrors (a
   mirror swaps turn left and turn right in the program).

   Puzzle (JSON): {b band, n, w: cells ('.' open, '#' wall, reading order), s start, d facing (0 up 1 right 2 down 3 left), g goal,
     gems: [cells], par, slots, kit: 'abs' (A, B) | '' (C) | 'u' | 'f', ref: {m, f} a shortest program (the BFS route in A and B,
     the bank's intended program in C and D), k bank index or -1, x symmetry 0-7}.
   Programs are flat token lists: up dn lf rt (arrows), fw tl tr, r2..r9 (repeat N, opens a loop), uw (repeat until wall, opens a
     loop), en (ends the innermost loop), fn (call the function). {m: main, f: function}. Blocks counted: every token but en.
   Running (RB.run): the robot stops with a win the moment it reaches the flag holding every gem; a move into a wall or off the
     board is a bump; "repeat until wall" runs its body while the cell ahead is open (40 times at most, then "dizzy"); empty loops
     do nothing; 1,000 steps at most. Otherwise the program ends: short of the flag, or on it without every gem.
   State (api.saveState after every edit and run): {m, f, cs: the strip with the cursor ('m' or 'f'), ci: the cursor (a new block
     goes in there), miss: failed runs, runs, h: undo snapshots [[m, f, cs, ci], ...]}. RB.fit rejects a state that does not fit.
   Editing: tap a palette block to put it in at the cursor (a loop comes with its end; the cursor goes inside, and Repeat asks
     how many times). Tap a placed block to take it away (a loop's head takes the loop away and keeps its blocks; Repeat's head
     opens the number picker, with a Take away key). Tap the end of a loop, or an empty slot, to move the cursor after it. Undo.
   Hints (5.8 tiers; RB.diverge): A, B: the first block that bumps or does not bring the robot one step nearer the flag (BFS);
     C, D: the first block that differs from the reference program (a repeat count the child chose is kept when the program
     still works with it). 1) that block (or the empty slot) glows star yellow and the line says what is wrong; 2) the right
     block shows faintly in its place; 3) the right block is put there (RB.applyHint). A program that already works gets "Press Go".
   Stars: 3 = no hint, at most 3 failed runs and a program of at most par blocks; a longer program wins with 2 stars at most (it
     reports allow + 1 mistakes to the frame).
   Look: one SVG board (tray, floor tiles, stone wall blocks with a shade and a highlight, light from the top left), a drawn robot
     that glides (transform only) and shows where it faces with an orange pointer; reduced motion: short steps without gliding. */
const RB = {
  DX: [0, 1, 0, -1], DY: [-1, 0, 1, 0],
  ABS: { up: 0, rt: 1, dn: 2, lf: 3 },
  STEPS: { A: [3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5], B: [6, 6, 7, 7, 8, 8, 9, 9, 9, 10, 10, 10] },
  SIZE: { A: 4, B: 5, C: 6, D: 8 },
  EXTRA: { A: 2, B: 3, C: 2, D: 1 }, // slots = par + EXTRA (5.8: C intended + 2, D tight)
  UW_CAP: 40, MAX_STEPS: 1000, FN_MAX: 4, HIST: 40, ALLOW: 3, // ALLOW: the same as allow of robot in BT.CAT (74-teasers.js)
  WORD: { up: 'Up', dn: 'Down', lf: 'Left', rt: 'Right', fw: 'Forward', tl: 'Turn left', tr: 'Turn right', rep: 'Repeat',
    uw: 'Until wall', fn: 'Function', en: 'End' },
  cur: null, // the puzzle on screen, for the smoke bot: {p, st(), busy(), inst}

  /* ---------- programs ---------- */
  isLoop: t => /^r[2-9]$/.test(t) || t == 'uw',
  isMove: t => t == 'fw' || t in RB.ABS,
  count(prog) { return [...prog.m, ...(prog.f || [])].filter(t => t != 'en').length; },
  // the tokens a kit allows in the main strip
  kitTokens(kit) {
    if (kit == 'abs') return ['up', 'dn', 'lf', 'rt'];
    const t = ['fw', 'tl', 'tr', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8', 'r9', 'en'];
    if (kit == 'u') t.push('uw');
    if (kit == 'f') t.push('fn');
    return t;
  },
  // tokens -> tree [{t, i} | {loop: N (0 = until wall), i, e, b: [...]}], or null when unbalanced
  parse(tokens) {
    const root = [], stack = [root], open = [];
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (RB.isLoop(t)) {
        const node = { loop: t == 'uw' ? 0 : +t[1], i, e: -1, b: [] };
        stack[stack.length - 1].push(node);
        stack.push(node.b);
        open.push(node);
      } else if (t == 'en') {
        if (stack.length < 2) return null;
        stack.pop();
        open.pop().e = i;
      } else stack[stack.length - 1].push({ t, i });
    }
    return stack.length == 1 ? root : null;
  },
  // index of the end of the loop opened at i (or of the head of the loop ended at i)
  match(tokens, i) {
    let k = 0;
    if (tokens[i] == 'en') {
      for (let j = i; j >= 0; j--) { if (tokens[j] == 'en') k++; else if (RB.isLoop(tokens[j]) && --k == 0) return j; }
    } else {
      for (let j = i; j < tokens.length; j++) { if (RB.isLoop(tokens[j])) k++; else if (tokens[j] == 'en' && --k == 0) return j; }
    }
    return -1;
  },
  // loops open just before position pos (the depth a block put there would have)
  depthAt(tokens, pos) {
    let k = 0;
    for (let j = 0; j < pos && j < tokens.length; j++) { if (RB.isLoop(tokens[j])) k++; else if (tokens[j] == 'en') k--; }
    return k;
  },
  maxDepth(tokens) {
    let k = 0, m = 0;
    for (const t of tokens) { if (RB.isLoop(t)) m = Math.max(m, ++k); else if (t == 'en') k--; }
    return m;
  },

  /* ---------- the world ---------- */
  front(p, c, d) {
    const n = p.n, x = c % n + RB.DX[d], y = Math.floor(c / n) + RB.DY[d];
    if (x < 0 || y < 0 || x >= n || y >= n) return -1;
    const k = y * n + x;
    return p.w[k] == '.' ? k : -1;
  },
  /* Run a program. -> {steps: [{s ('m' | 'f'), i (token), call (main index of the function call, or -1), L: [[s, i] of the loops
     around], c, d, g (gems held, bits), e: 'go' | 'turn' | 'gem' | 'bump' | 'win'}], out: 'win' | 'bump' | 'short' | 'gems' |
     'dizzy' | 'empty', at: {s, i, call} the block that went wrong (bump, dizzy) or null, c, d, g} */
  run(p, prog) {
    const gems = p.gems || [], full = (1 << gems.length) - 1, abs = p.kit == 'abs';
    const st = { c: p.s, d: p.d, g: 0, steps: [], out: null, at: null };
    const fnTree = RB.parse(prog.f || []) || [];
    if (!RB.count(prog)) return Object.assign(st, { out: 'empty' });
    const exec = (seq, s, call, L) => {
      for (const node of seq) {
        if (st.out) return;
        if (node.t == 'fn') { if (s == 'm') exec(fnTree, 'f', node.i, L.concat([[s, node.i]])); continue; }
        if (node.t) {
          if (st.steps.length >= RB.MAX_STEPS) { st.out = 'dizzy'; st.at = { s, i: node.i, call }; return; }
          let e = 'turn';
          if (node.t == 'tl') st.d = (st.d + 3) % 4;
          else if (node.t == 'tr') st.d = (st.d + 1) % 4;
          else {
            if (abs) st.d = RB.ABS[node.t];
            const k = RB.front(p, st.c, st.d);
            if (k < 0) {
              st.steps.push({ s, i: node.i, call, L, c: st.c, d: st.d, g: st.g, e: 'bump' });
              st.out = 'bump';
              st.at = { s, i: node.i, call };
              return;
            }
            st.c = k;
            e = 'go';
            const gi = gems.indexOf(k);
            if (gi >= 0 && !(st.g >> gi & 1)) { st.g |= 1 << gi; e = 'gem'; }
            if (k == p.g && st.g == full) { e = 'win'; st.out = 'win'; }
          }
          st.steps.push({ s, i: node.i, call, L, c: st.c, d: st.d, g: st.g, e });
        } else if (node.loop) {
          for (let k = 0; k < node.loop && !st.out; k++) exec(node.b, s, call, L.concat([[s, node.i]]));
        } else if (node.b.length) {
          for (let k = 0; !st.out && RB.front(p, st.c, st.d) >= 0; k++) {
            if (k >= RB.UW_CAP) { st.out = 'dizzy'; st.at = { s, i: node.i, call }; return; }
            exec(node.b, s, call, L.concat([[s, node.i]]));
          }
        }
      }
    };
    exec(RB.parse(prog.m) || [], 'm', -1, []);
    if (!st.out) st.out = st.c == p.g ? 'gems' : 'short';
    return st;
  },
  // A, B: the shortest route (arrow tokens) from cell c holding gems m to the flag with every gem, or null. BFS over (cell, gems).
  route(p, c = p.s, m = 0) {
    const gems = p.gems || [], M = 1 << gems.length, full = M - 1, N = p.n * p.n;
    const prev = new Int32Array(N * M).fill(-2), mv = new Int8Array(N * M), q = [c * M + m];
    prev[q[0]] = -1;
    const DIR = ['up', 'rt', 'dn', 'lf'];
    for (let h = 0; h < q.length; h++) {
      const x = q[h], cc = Math.floor(x / M), mm = x % M;
      if (cc == p.g && mm == full) {
        const out = [];
        for (let y = x; prev[y] >= 0; y = prev[y]) out.unshift(DIR[mv[y]]);
        return out;
      }
      for (let d = 0; d < 4; d++) {
        const k = RB.front(p, cc, d);
        if (k < 0) continue;
        const gi = gems.indexOf(k), nm = gi >= 0 ? mm | 1 << gi : mm, y = k * M + nm;
        if (prev[y] != -2) continue;
        prev[y] = x;
        mv[y] = d;
        q.push(y);
      }
    }
    return null;
  },

  /* ---------- making worlds ---------- */
  // Bands A and B. rnd: the seeded stream from the frame.
  makeAB(band, level, rnd) {
    const n = RB.SIZE[band], T = RB.STEPS[band][Math.max(1, Math.min(12, level)) - 1], N = n * n;
    const ri = k => Math.floor(rnd() * k), md = (a, b) => Math.abs(a % n - b % n) + Math.abs(Math.floor(a / n) - Math.floor(b / n));
    const ng = band == 'A' ? (level >= 7 ? 1 : 0) : level >= 10 ? 2 : level >= 7 ? 1 : 0;
    const base = { b: band, n, d: ri(4), kit: 'abs', k: -1, x: 0 };
    if (band == 'A') {
      for (let t = 0; t < 200; t++) {
        const s = ri(N), g = ri(N);
        if (!ng) { if (md(s, g) != T) continue; return RB.finish(Object.assign(base, { w: '.'.repeat(N), s, g, gems: [] })); }
        const gm = ri(N);
        if (gm == s || gm == g || s == g || md(s, gm) + md(gm, g) != T || md(s, g) > T - 2) continue;
        return RB.finish(Object.assign(base, { w: '.'.repeat(N), s, g, gems: [gm] }));
      }
      throw new Error('robot: no A world');
    }
    // B: a path that never touches itself (no shortcut), walls everywhere else, then walls opened while the route keeps its length
    for (let t = 0; t < 400; t++) {
      const path = [ri(N)];
      for (let k = 0; k < T && path.length; k++) {
        const c = path[path.length - 1], opts = [];
        for (let d = 0; d < 4; d++) {
          const x = c % n + RB.DX[d], y = Math.floor(c / n) + RB.DY[d], q = y * n + x;
          if (x < 0 || y < 0 || x >= n || y >= n || path.includes(q)) continue;
          // q may touch only c among the path cells
          let ok = true;
          for (let e = 0; e < 4 && ok; e++) {
            const xx = x + RB.DX[e], yy = y + RB.DY[e];
            if (xx >= 0 && yy >= 0 && xx < n && yy < n && yy * n + xx != c && path.includes(yy * n + xx)) ok = false;
          }
          if (ok) opts.push(q);
        }
        if (!opts.length) break;
        path.push(opts[ri(opts.length)]);
      }
      if (path.length != T + 1) continue;
      const w = Array(N).fill('#');
      path.forEach(c => { w[c] = '.'; });
      const gems = [];
      if (ng == 1) gems.push(path[2 + ri(T - 3)]);
      if (ng == 2) gems.push(path[1 + ri(Math.floor(T / 2) - 1)], path[Math.floor(T / 2) + 1 + ri(T - Math.floor(T / 2) - 2)]);
      const p = Object.assign({}, base, { s: path[0], g: path[T], gems });
      const off = [];
      for (let c = 0; c < N; c++) if (w[c] == '#') off.push(c);
      for (let i = off.length - 1; i > 0; i--) { const j = ri(i + 1); [off[i], off[j]] = [off[j], off[i]]; }
      const keep = Math.max(4, Math.round(off.length * (0.6 - level * 0.01))); // about half of the cells off the path stay walls
      let walls = off.length;
      for (const c of off) {
        if (walls <= keep) break;
        w[c] = '.';
        p.w = w.join('');
        const r = RB.route(p);
        if (!r || r.length != T) w[c] = '#'; else walls--;
      }
      p.w = w.join('');
      const r = RB.route(p);
      if (!r || r.length != T) continue;
      return RB.finish(p);
    }
    throw new Error('robot: no B world');
  },
  finish(p) {
    p.ref = { m: RB.route(p), f: [] };
    p.par = p.ref.m.length;
    p.slots = p.par + RB.EXTRA[p.b];
    return p;
  },
  // Bands C and D: bank world k under symmetry x (0-3 quarter turns clockwise, +4 mirrored left-right)
  fromBank(band, k, x) {
    const L = (typeof PUZ != 'undefined' && PUZ.robot && PUZ.robot[band]) || [];
    const e = String(L[k] || '').split('|');
    if (e.length < 10) throw new Error('robot: no bank world ' + band + k);
    const n = +e[0], w0 = e[1], mir = x >= 4, rot = x % 4;
    const map = c => {
      let cx = c % n, cy = Math.floor(c / n);
      for (let i = 0; i < rot; i++) [cx, cy] = [n - 1 - cy, cx];
      if (mir) cx = n - 1 - cx;
      return cy * n + cx;
    };
    const w = Array(n * n);
    for (let c = 0; c < n * n; c++) w[map(c)] = w0[c];
    let d = (+e[3] + rot) % 4;
    if (mir) d = (4 - d) % 4;
    const flip = t => mir && t == 'tl' ? 'tr' : mir && t == 'tr' ? 'tl' : t;
    const toks = s => s ? s.split(' ').map(flip) : [];
    return { b: band, n, w: w.join(''), s: map(+e[2]), d, g: map(+e[4]), gems: [], par: +e[5], slots: +e[5] + RB.EXTRA[band], kit: e[6],
      ref: { m: toks(e[7]), f: toks(e[8]) }, k, x, tpl: e[9] };
  },
  // The bank worlds in level order. R-01b: band C takes them sorted by par (fewest blocks first; the sort is stable, so worlds of
  // the same par keep the bank's order), so the shortest program never gets shorter from one level to the next. In the bank
  // order it went 2, 3, 5, 5, 6, 4, 4, 6 ... (the nested loops of the "turn" and "ring" worlds are short programs); now 2-3, 3,
  // 4, 4, 5, 5, 5-6, 6, 6, 7, 7, 7. Band D keeps the bank's order (its pars already never drop).
  order(band) {
    const L = (typeof PUZ != 'undefined' && PUZ.robot && PUZ.robot[band]) || [];
    const idx = L.map((_, i) => i);
    if (band != 'C') return idx;
    const par = i => +String(L[i]).split('|')[5] || 0;
    return idx.sort((a, b) => par(a) - par(b) || a - b);
  },
  make(band, level, rnd) {
    if (band == 'A' || band == 'B') return RB.makeAB(band, level, rnd);
    const lv = Math.max(1, Math.min(12, +level || 1)), k = 3 * (lv - 1) + Math.floor(rnd() * 3), x = Math.floor(rnd() * 8);
    const o = RB.order(band);
    return RB.fromBank(band, o[k] == null ? k : o[k], x);
  },

  /* ---------- saved state ---------- */
  fresh: () => ({ m: [], f: [], cs: 'm', ci: 0, miss: 0, runs: 0, h: [] }),
  // is this program (m, f) one the editor could have made for puzzle p?
  okProg(p, m, f) {
    if (!Array.isArray(m) || !Array.isArray(f)) return false;
    const ok = RB.kitTokens(p.kit);
    if (m.some(t => !ok.includes(t)) || !RB.parse(m) || RB.maxDepth(m) > 2) return false;
    if (p.kit != 'f' && f.length) return false;
    if (f.length > RB.FN_MAX || f.some(t => !['fw', 'tl', 'tr'].includes(t))) return false;
    return RB.count({ m, f }) <= p.slots;
  },
  fit(sv, p) {
    if (!sv || typeof sv != 'object' || !RB.okProg(p, sv.m, sv.f || [])) return null;
    const f = (sv.f || []).slice(), cs = sv.cs == 'f' && p.kit == 'f' ? 'f' : 'm', len = cs == 'f' ? f.length : sv.m.length;
    if (!(Number.isInteger(sv.ci) && sv.ci >= 0 && sv.ci <= len)) return null;
    const int = v => Number.isInteger(v) && v >= 0 ? v : null;
    if (int(sv.miss) == null || int(sv.runs || 0) == null) return null;
    const h = (Array.isArray(sv.h) ? sv.h : []).filter(x => Array.isArray(x) && RB.okProg(p, x[0], x[1])).slice(-RB.HIST);
    return { m: sv.m.slice(), f, cs, ci: sv.ci, miss: sv.miss, runs: sv.runs | 0, h };
  },

  /* ---------- editing (pure: take a state, return a new one) ---------- */
  copy: st => ({ m: st.m.slice(), f: st.f.slice(), cs: st.cs, ci: st.ci, miss: st.miss, runs: st.runs, h: st.h }),
  // put token t in at the cursor (a loop comes with its end, the cursor goes inside). null when it is not allowed there.
  add(p, st, t) {
    const o = RB.copy(st), L = o[o.cs];
    if (RB.count(o) >= p.slots) return null;
    if (o.cs == 'f' && (L.length >= RB.FN_MAX || !['fw', 'tl', 'tr'].includes(t))) return null;
    if (RB.isLoop(t)) {
      if (RB.depthAt(L, o.ci) >= 2) return null;
      L.splice(o.ci, 0, t, 'en');
    } else L.splice(o.ci, 0, t);
    o.ci++;
    return o;
  },
  // take away the block at i of strip s (a loop head takes the loop away and keeps its blocks); the cursor goes there
  remove(p, st, s, i) {
    const o = RB.copy(st), L = o[s], t = L[i];
    if (t == null || t == 'en') return null;
    if (RB.isLoop(t)) { const e = RB.match(L, i); L.splice(e, 1); L.splice(i, 1); } else L.splice(i, 1);
    o.cs = s;
    o.ci = i;
    return o;
  },
  // set the count of the repeat at i
  setN(st, s, i, nn) {
    const o = RB.copy(st);
    if (!/^r[2-9]$/.test(o[s][i]) || !(nn >= 2 && nn <= 9)) return null;
    o[s][i] = 'r' + nn;
    return o;
  },
  // move the cursor to position i of strip s
  cursor(p, st, s, i) {
    const o = RB.copy(st);
    if (s == 'f' && p.kit != 'f') return null;
    o.cs = s;
    o.ci = Math.max(0, Math.min(o[s].length, i));
    return o;
  },

  /* ---------- hints ---------- */
  // The first place where the program goes wrong. -> {kind: 'works' | 'fix' (the block at i is wrong; want null: not needed) |
  // 'add' (a block is missing at i) | 'close' (the loop should end at i), s, i, want, why ('bump' | 'far' | '')}
  diverge(p, st) {
    const prog = { m: st.m, f: st.f };
    if (RB.run(p, prog).out == 'win') return { kind: 'works' };
    if (p.kit == 'abs') {
      let c = p.s, g = 0;
      const gems = p.gems || [];
      for (let i = 0; i < st.m.length; i++) {
        const r = RB.route(p, c, g), k = RB.front(p, c, RB.ABS[st.m[i]]);
        if (!r || !r.length) return { kind: 'fix', s: 'm', i, want: null, why: '' };
        if (k < 0) return { kind: 'fix', s: 'm', i, want: r[0], why: 'bump' };
        const gi = gems.indexOf(k), ng = gi >= 0 ? g | 1 << gi : g, r2 = RB.route(p, k, ng);
        if (!r2 || r2.length != r.length - 1) return { kind: 'fix', s: 'm', i, want: r[0], why: 'far' };
        c = k;
        g = ng;
      }
      const r = RB.route(p, c, g);
      return { kind: 'add', s: 'm', i: st.m.length, want: r && r[0], why: '' };
    }
    // C, D: compare with the reference, keeping a repeat count the child chose when the reference still works with it
    const ref = { m: p.ref.m.slice(), f: p.ref.f.slice() };
    const cmp = (s, A, B) => {
      for (let i = 0; i < Math.max(A.length, B.length); i++) {
        const a = A[i], b = B[i];
        if (s == 'm' && a && b && a != b && /^r\d$/.test(a) && /^r\d$/.test(b)) {
          const m2 = ref.m.slice();
          m2[i] = a;
          if (RB.run(p, { m: m2, f: ref.f }).out == 'win') { ref.m = m2; continue; }
        }
        if (a == b) continue;
        if (a == 'en' && st.cs == s && st.ci == i && b != null) return { kind: 'add', s, i, want: b, why: '' };
        if (a == null) return { kind: 'add', s, i, want: b, why: '' };
        if (b == null) return { kind: 'fix', s, i, want: null, why: '' };
        if (b == 'en') return { kind: 'close', s, i, want: 'en', why: '' };
        return { kind: 'fix', s, i, want: b, why: '' };
      }
      return null;
    };
    const dm = cmp('m', st.m, ref.m), df = ref.f.length ? cmp('f', st.f, ref.f) : null;
    if (df && (!dm || st.m.slice(0, dm.i).includes('fn'))) return df;
    return dm || df || { kind: 'fix', s: 'm', i: st.m.length - 1, want: null, why: '' };
  },
  // Tier 3: put the right block in. -> the new state, or null
  applyHint(p, st, dv) {
    if (!dv || dv.kind == 'works') return null;
    const o = RB.copy(st), L = o[dv.s], i = dv.i, w = dv.want, put = (j, t) => { if (RB.isLoop(t)) L.splice(j, 0, t, 'en'); else L.splice(j, 0, t); };
    const unwrap = j => { const e = RB.match(L, j); L.splice(e, 1); L.splice(j, 1); };
    if (dv.kind == 'add') put(i, w);
    else if (dv.kind == 'close') {
      // the loop around i ends here: move its end before the block at i
      let j = i - 1;
      while (j >= 0 && !(RB.isLoop(L[j]) && RB.match(L, j) > i)) j--;
      if (j < 0) return null;
      L.splice(RB.match(L, j), 1);
      L.splice(i, 0, 'en');
    } else {
      const a = L[i];
      if (w == null) { if (RB.isLoop(a)) unwrap(i); else L.splice(i, 1); }
      else if (RB.isLoop(a) && RB.isLoop(w)) L[i] = w;
      else if (RB.isLoop(a)) { unwrap(i); put(i, w); }
      else if (a == 'en') put(i, w);
      else { L.splice(i, 1); put(i, w); }
    }
    // too many blocks now: the last block after i goes (the program was already wrong from i on)
    // AUD-BT M-2: when this strip has no block after i (the block went into the function while the main strip holds every
    // slot), the last block of the main strip goes instead: the hint only reaches the function once the main strip is right up
    // to its Function block, so what is too many is at the end of the main strip. Before, the hint did nothing there.
    while (RB.count(o) > p.slots) {
      let j = L.length - 1;
      while (j > i && L[j] == 'en') j--;
      if (j > i) { if (RB.isLoop(L[j])) unwrap(j); else L.splice(j, 1); continue; }
      if (dv.s != 'f') return null;
      const M = o.m;
      let k = M.length - 1;
      while (k >= 0 && M[k] == 'en') k--;
      if (k < 0) return null;
      if (RB.isLoop(M[k])) { M.splice(RB.match(M, k), 1); M.splice(k, 1); } else M.splice(k, 1);
    }
    o.cs = dv.s;
    o.ci = Math.min(L.length, w == null ? i : i + 1);
    return RB.okProg(p, o.m, o.f) ? o : null;
  },
  // the words of a block for a sentence ("a Turn left block", "Repeat 3 times")
  name(t) {
    if (/^r\d$/.test(t)) return `Repeat ${t[1]} times`;
    return RB.WORD[t] || t;
  },
};

/* ---------- drawings (inline SVG, colours from the tokens through classes in 49-bt-robot.css) ---------- */
RB.GLYPH = {
  fw: '<path d="M12 19V6M6.5 11.2L12 5.6L17.5 11.2"/><path d="M8 21.5H16"/>',
  tl: '<path d="M16.5 21V13a5.5 5.5 0 0 0-5.5-5.5H5.5"/><path d="M9.6 3.4L5.4 7.5L9.6 11.6"/>',
  tr: '<path d="M7.5 21V13a5.5 5.5 0 0 1 5.5-5.5H18.5"/><path d="M14.4 3.4L18.6 7.5L14.4 11.6"/>',
  rep: '<path d="M4.6 11.2a7.4 7.4 0 0 1 12.8-4.4"/><path d="M18 2.8V7.3H13.5"/><path d="M19.4 12.8a7.4 7.4 0 0 1-12.8 4.4"/><path d="M6 21.2V16.7H10.5"/>',
  uw: '<path d="M3.5 13.5a6.5 6.5 0 0 1 10.8-4.9"/><path d="M15 4.5V9H10.5"/><path d="M18.5 3.5V20.5M15.8 9.2H21.2M15.8 14.8H21.2" stroke-width="2.4"/>',
  fn: '<rect x="3.5" y="4" width="17" height="16" rx="4.5"/><path d="M8.5 9.5H15.5M8.5 14.5H12.5"/>',
  en: '<path d="M9 4H15.5V20H9"/>',
};
RB.glyph = t => {
  if (t in RB.ABS) return ico({ up: 'arrow-up', dn: 'arrow-down', lf: 'arrow-left', rt: 'arrow-right' }[t], 30);
  const k = /^r\d$/.test(t) ? 'rep' : t;
  return `<svg class="rb-g" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">${RB.GLYPH[k] || ''}</svg>`;
};
RB.kind = t => t in RB.ABS || t == 'fw' ? 'mv' : t == 'tl' || t == 'tr' ? 'tn' : /^r\d$/.test(t) || t == 'rep' ? 'rep' : t;
// the robot, drawn around (0, 0) in a 100-unit cell; light from the top left (shade lower right, gloss upper left)
RB.botSvg = () =>
  '<ellipse class="rb-sh" cx="4" cy="38" rx="31" ry="8"/>' +
  '<g class="rb-body">' +
  '<rect class="rb-whl" x="-31" y="12" width="15" height="25" rx="7"/><rect class="rb-whl" x="16" y="12" width="15" height="25" rx="7"/>' +
  '<rect class="rb-bd2" x="-21" y="-3" width="46" height="36" rx="13"/><rect class="rb-bd" x="-24" y="-6" width="46" height="36" rx="13"/>' +
  '<rect class="rb-bd1" x="-18" y="-2" width="14" height="5" rx="2.5"/><circle class="rb-led" cx="-1" cy="13" r="6.5"/>' +
  '<path class="rb-ant" d="M16 -38L19 -46"/><circle class="rb-ball" cx="20" cy="-49" r="6"/><circle class="rb-ball1" cx="18" cy="-51" r="2"/>' +
  '<rect class="rb-hd2" x="-27" y="-38" width="58" height="38" rx="15"/><rect class="rb-hd" x="-30" y="-41" width="58" height="38" rx="15"/>' +
  '<rect class="rb-scr" x="-23" y="-34" width="44" height="25" rx="10"/>' +
  '<g class="rb-eyes"><circle class="rb-eye" cx="-10" cy="-23" r="5.5"/><circle class="rb-eye" cx="8" cy="-23" r="5.5"/>' +
  '<path class="rb-smile" d="M-7 -15.5Q-1 -11.5 5 -15.5"/></g><rect class="rb-gl" x="-25" y="-37.5" width="15" height="5" rx="2.5"/>' +
  '</g>' +
  // where the robot faces: an orange pointer at the edge of its cell, drawn on top so it never hides behind the robot
  '<g class="rb-dir"><path class="rb-ptr2" d="M-11 -38L2 -50L15 -38Z"/><path class="rb-ptr" d="M-13 -40L0 -52L13 -40Z"/></g>';
RB.flagSvg = () =>
  '<ellipse class="rb-pad2" cx="3" cy="30" rx="34" ry="12"/><ellipse class="rb-pad" cx="0" cy="27" rx="34" ry="12"/>' +
  '<path class="rb-pole" d="M-12 27V-36"/><path class="rb-fg2" d="M-10 -34H28L19 -21L28 -8H-10Z"/><path class="rb-fg" d="M-10 -36H25L16 -23.5L25 -11H-10Z"/>' +
  '<rect class="rb-fg1" x="-6" y="-32" width="14" height="4" rx="2"/>';
RB.gemSvg = () =>
  '<path class="rb-gm2" d="M-15 -6L-6 -17H10L19 -6L2 18Z"/><path class="rb-gm" d="M-18 -9L-9 -20H7L16 -9L-1 15Z"/>' +
  '<path class="rb-gm1" d="M-9 -20H7L4 -9H-6Z"/><path class="rb-gm3" d="M-1 15L4 -9H16Z"/>';
// one stone block (shadow, side, top, highlight, seam) in the cell at (x, y)
RB.wallSvg = (x, y) =>
  `<rect class="rb-ws" x="${x + 10}" y="${y + 12}" width="88" height="88" rx="14"/><rect class="rb-w2" x="${x + 5}" y="${y + 9}" width="90" height="88" rx="14"/>` +
  `<rect class="rb-w" x="${x + 5}" y="${y + 4}" width="90" height="84" rx="14"/><rect class="rb-w1" x="${x + 14}" y="${y + 11}" width="34" height="9" rx="4.5"/>` +
  `<path class="rb-wl" d="M${x + 12} ${y + 47}H${x + 88}M${x + 50} ${y + 47}V${y + 86}"/>`;

/* ---------- the screen ---------- */
RB.mount = (el, p, api) => {
  const band = p.b, abs = p.kit == 'abs', n = p.n, gems = p.gems || [];
  let st = RB.fit(api.loadState(), p) || RB.fresh();
  let busy = false, won = false, pick = -1, mark = null, bad = null, away = false, ang = p.d * 90, told = '';
  const timers = new Set(), later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const V = 100, M = 14, SZ = n * V + 2 * M, cx = c => M + (c % n) * V + V / 2, cy = c => M + Math.floor(c / n) * V + V / 2;

  // ---- markup: the board (drawn once) and the side panel ----
  let floor = '', walls = '';
  for (let c = 0; c < n * n; c++) {
    const x = M + (c % n) * V, y = M + Math.floor(c / n) * V;
    if (p.w[c] == '#') walls += RB.wallSvg(x, y);
    else floor += `<rect class="rb-fl2" x="${x + 5}" y="${y + 7}" width="93" height="93" rx="12"/>` +
      `<rect class="rb-fl" x="${x + 3}" y="${y + 3}" width="92" height="92" rx="12"/>`;
  }
  const items = `<g transform="translate(${cx(p.s)} ${cy(p.s)})"><circle class="rb-st2" cx="2" cy="4" r="36"/><circle class="rb-st" r="35"/>` +
    '<circle class="rb-st1" r="24"/></g>' +
    `<g transform="translate(${cx(p.g)} ${cy(p.g)})">${RB.flagSvg()}</g>` +
    gems.map((c, k) => `<g transform="translate(${cx(c)} ${cy(c)})"><g class="rb-gem" data-k="${k}">${RB.gemSvg()}</g></g>`).join('');
  const aria = `Robot world, ${n} by ${n}. The robot starts facing ${['up', 'right', 'down', 'left'][p.d]}.` +
    (gems.length ? ` ${gems.length} gem${gems.length > 1 ? 's' : ''} to pick up.` : '');
  const fnStrip = p.kit == 'f' ? `<div class="rb-sw rb-fw"><div class="rb-hd"><span class="rb-lab">${RB.glyph('fn')}<span>Function</span></span></div>` +
    '<div class="rb-strip" data-s="f"></div></div>' : '';
  el.innerHTML = `<div class="rb rb-${band}${abs ? ' rb-abs' : ''}"><div class="rb-board">` +
    `<svg class="rb-svg" viewBox="0 0 ${SZ} ${SZ}" role="img" aria-label="${esc(aria)}">` +
    `<rect class="rb-tray2" x="5" y="7" width="${SZ - 5}" height="${SZ - 7}" rx="30"/><rect class="rb-tray" width="${SZ - 5}" height="${SZ - 7}" rx="30"/>` +
    `<g>${floor}</g><g>${walls}</g><g class="rb-trail"></g><g>${items}</g><g class="rb-bot">${RB.botSvg()}</g>` +
    '<g class="rb-bonk" visibility="hidden"><path d="M0 -21L6 -7L21 -7L9 2L13 17L0 8L-13 17L-9 2L-21 -7L-6 -7Z"/></g></svg></div>' +
    `<div class="rb-side"><div class="rb-talk"><p class="rb-msg" role="status" aria-live="polite"></p>${UI.ibtn('speak', 'Hear it', { size: 'sm', cls: 'rb-say' })}</div>` +
    `<div class="rb-prog${fnStrip ? ' rb-two' : ''}"><div class="rb-sw rb-mw">` +
    `${fnStrip ? `<div class="rb-hd"><span class="rb-lab">${ico('robot', 22)}<span>Program</span></span></div>` : ''}` +
    `<div class="rb-strip" data-s="m"></div></div>${fnStrip}</div><div class="rb-pal"></div>` +
    `<div class="rb-act">${UI.ibtn('undo', 'Undo', { cls: 'rb-undo' })}<span class="rb-cnt" role="status"></span>` +
    `${UI.btn('Go', { kind: 'primary', icon: 'play', cls: 'rb-go' })}</div></div></div>`;
  const root = el.querySelector('.rb'), svg = root.querySelector('.rb-svg'), bot = root.querySelector('.rb-bot'), dirEl = root.querySelector('.rb-dir');
  const eyes = root.querySelector('.rb-eyes'), body = root.querySelector('.rb-body'), trail = root.querySelector('.rb-trail'), bonk = root.querySelector('.rb-bonk');
  const msgEl = root.querySelector('.rb-msg'), side = root.querySelector('.rb-side'), pal = root.querySelector('.rb-pal');
  const goBtn = root.querySelector('.rb-go'), undoBtn = root.querySelector('.rb-undo');

  // ---- the robot on the board ----
  function setBot(c, d, glide) {
    bot.classList.toggle('glide', !!glide && !reduce);
    bot.style.transform = `translate(${cx(c)}px, ${cy(c)}px)`;
    let a = d * 90;
    while (a - ang > 180) a -= 360; // turn the short way round
    while (ang - a > 180) a += 360;
    ang = a;
    dirEl.style.transform = `rotate(${a}deg)`;
    eyes.style.transform = `translate(${RB.DX[d] * 3}px, ${RB.DY[d] * 2}px)`;
  }
  function playClass(cls) {
    body.classList.remove('wob', 'hop');
    void body.getBoundingClientRect(); // restart the animation
    body.classList.add(cls);
  }
  function home() { // back to the start: gems back, trail and bump mark gone
    setBot(p.s, p.d, false);
    trail.innerHTML = '';
    bonk.setAttribute('visibility', 'hidden');
    root.querySelectorAll('.rb-gem').forEach(g => g.classList.remove('got'));
    body.classList.remove('wob', 'hop');
    away = false;
  }

  // ---- the program strips ----
  const cnt = () => RB.count(st), full = () => cnt() >= p.slots;
  const warn = (s, i) => bad && bad.s == s && bad.i == i ? ico('warning', 18, 'rb-warn') : '';
  function stripHTML(s) {
    const L = st[s], tree = RB.parse(L) || [], cur = st.cs == s && !busy && !won ? st.ci : -1, mk = mark && mark.dv.s == s ? mark : null;
    // tier 1 marks the place, tier 2 shows the right block faintly there
    const ghost = i => {
      if (!mk || mk.dv.i != i) return '';
      const w = mk.dv.want;
      if (mk.tier >= 2 && w && w != 'en') {
        return `<span class="rb-ghost rb-k-${RB.kind(w)}" aria-hidden="true">${RB.glyph(w)}${/^r\d$/.test(w) ? `<b>${w[1]}</b>` : ''}</span>`;
      }
      return mk.dv.kind == 'add' ? '<span class="rb-ghost rb-gslot" aria-hidden="true"></span>' : '';
    };
    const before = i => { const g = ghost(i); return (i == cur && i < L.length && !g ? '<span class="rb-cur" aria-hidden="true"></span>' : '') + g; };
    const cls = i => (bad && bad.s == s && bad.i == i ? ' bad' : '') + (mk && mk.dv.i == i && mk.dv.kind != 'add' ? ' hint' : '');
    const node = seq => seq.map(nd => {
      if (nd.t) {
        return before(nd.i) + `<button class="rb-b rb-k-${RB.kind(nd.t)}${cls(nd.i)}" data-s="${s}" data-i="${nd.i}" ` +
          `aria-label="${esc(RB.name(nd.t))}, block ${nd.i + 1}. Tap to take it away.">${RB.glyph(nd.t)}${warn(s, nd.i)}</button>`;
      }
      const t = L[nd.i], rep = /^r\d$/.test(t), k = RB.kind(t);
      const endHint = mk && mk.dv.kind == 'close' && mk.tier >= 2 && nd.i < mk.dv.i && nd.e > mk.dv.i ? ' hint' : '';
      return before(nd.i) + `<div class="rb-loop rb-k-${k}" data-s="${s}" data-i="${nd.i}">` +
        `<button class="rb-b rb-lh rb-k-${k}${cls(nd.i)}" data-s="${s}" data-i="${nd.i}" ` +
        `aria-label="${rep ? `Repeat ${t[1]} times. Tap to change.` : 'Repeat until wall. Tap to take it away.'}">` +
        `${RB.glyph(t)}${rep ? `<b>${t[1]}</b>` : ''}${warn(s, nd.i)}</button>${node(nd.b)}${before(nd.e)}` +
        `<button class="rb-end rb-k-${k}${endHint}" data-s="${s}" data-e="${nd.e}" aria-label="End of the loop. Tap to put the next block after it.">` +
        `${RB.glyph('en')}</button></div>`;
    }).join('');
    // empty slots (A, B: one box for every block left; C, D: one, to keep the strip short); the first one is the cursor when the
    // cursor is at the end (a hint mark at the end takes its place)
    const left = Math.max(0, s == 'f' ? Math.min(RB.FN_MAX - L.length, p.slots - cnt()) : p.slots - cnt()), room = abs ? left : Math.min(1, left);
    const g = ghost(L.length);
    let html = node(tree) + g;
    for (let k = g ? 1 : 0; k < room; k++) {
      const isCur = k == 0 && cur == L.length;
      const aria = isCur ? 'The next block goes here' : 'Empty slot. Tap to put the next block here.';
      html += `<button class="rb-slot${isCur ? ' cur' : ''}" data-s="${s}" aria-label="${aria}"></button>`;
    }
    return html;
  }
  function palHTML() {
    if (pick >= 0) {
      const t = st.m[pick] || '', now = /^r\d$/.test(t) ? +t[1] : 0;
      let nums = '';
      for (let k = 2; k <= 9; k++) {
        nums += `<button class="rb-nk${k == now ? ' on' : ''}" data-n="${k}" aria-pressed="${k == now}" aria-label="${k} times">${k}</button>`;
      }
      return `<div class="rb-pick"><p>${RB.glyph('rep')}<span>How many times?</span></p><div class="rb-nums">${nums}</div>` +
        `${UI.btn('Take it away', { icon: 'trash', cls: 'rb-del' })}</div>`;
    }
    const toks = abs ? ['up', 'lf', 'dn', 'rt'] : ['fw', 'tl', 'tr', 'rep', ...(p.kit == 'u' ? ['uw'] : []), ...(p.kit == 'f' ? ['fn'] : [])];
    const inF = st.cs == 'f', deep = RB.depthAt(st[st.cs], st.ci) >= 2;
    return `<div class="rb-pals${abs ? ' rb-pad' : ''}">` + toks.map(t => {
      const off = busy || won || full() || (inF && (!['fw', 'tl', 'tr'].includes(t) || st.f.length >= RB.FN_MAX)) || ((t == 'rep' || t == 'uw') && deep);
      return `<button class="rb-p rb-k-${RB.kind(t)}" data-t="${t}" aria-label="${esc(RB.WORD[t])}"${off ? ' disabled' : ''}>${RB.glyph(t)}` +
        `${band == 'A' ? '' : `<span>${esc(RB.WORD[t])}</span>`}</button>`;
    }).join('') + '</div>';
  }
  function render() {
    root.querySelectorAll('.rb-strip').forEach(e => { e.innerHTML = stripHTML(e.dataset.s); });
    const c = root.querySelector('.rb-cnt');
    c.innerHTML = `<b>${cnt()} of ${p.slots}</b><span>blocks</span>`;
    c.setAttribute('aria-label', `${cnt()} of ${p.slots} blocks used`);
    c.classList.toggle('full', full());
    pal.innerHTML = palHTML();
    root.querySelectorAll('.rb-fw').forEach(e => e.classList.toggle('on', st.cs == 'f'));
    goBtn.querySelector('span').textContent = busy ? 'Stop' : 'Go';
    goBtn.classList.toggle('stop', busy);
    goBtn.disabled = won;
    undoBtn.disabled = busy || won || !st.h.length;
    wire();
    layout();
  }

  // ---- the talk line ----
  const msg = (t, kind, speak) => {
    msgEl.textContent = t;
    msgEl.className = 'rb-msg' + (kind ? ' ' + kind : '');
    told = t;
    if (speak) api.say(t);
    layout(); // the line may now take more or fewer rows
  };
  const intro = abs
    ? (gems.length ? `Pick up the gem${gems.length > 1 ? 's' : ''}, then go to the flag. Tap the arrows, then press Go.`
      : 'Tap the arrows to help the robot get to the flag. Then press Go.')
    : p.kit == 'u' ? 'Repeat until wall goes on while the way ahead is open.'
    : p.kit == 'f' ? 'Put moves in the function once, then use it again and again.'
    : `Use Repeat to fit the program in ${p.slots} blocks.`;

  // ---- editing ----
  const save = () => { if (!won) api.saveState(st); };
  function edit(o, say) {
    if (!o || busy || won) return false;
    o.h = st.h.concat([[st.m.slice(), st.f.slice(), st.cs, st.ci]]).slice(-RB.HIST);
    st = o;
    mark = null;
    bad = null;
    if (away) home();
    save();
    render();
    if (say) msg(say);
    return true;
  }
  function addTok(t) {
    if (busy || won) return;
    if (full()) { msg(`All ${p.slots} blocks are used. Tap a block to take it away.`, 'try'); return; }
    const o = RB.add(p, st, t == 'rep' ? 'r2' : t);
    if (!o) return;
    api.sfx.pop(Math.min(5, cnt()));
    if (band == 'A') api.say(RB.WORD[t]);
    if (t == 'rep') { pick = o.ci - 1; edit(o, 'How many times? Then put blocks inside the repeat.'); }
    else if (t == 'uw') edit(o, 'Put blocks inside. They repeat while the way ahead is open.');
    else edit(o);
  }
  function wire() {
    pal.querySelectorAll('.rb-p').forEach(b => { b.onclick = () => addTok(b.dataset.t); });
    pal.querySelectorAll('.rb-nk').forEach(b => {
      b.onclick = () => {
        const at = pick, fresh = !st.m[at + 1] || st.m[at + 1] == 'en';
        pick = -1;
        api.sfx.click();
        if (!edit(RB.setN(st, 'm', at, +b.dataset.n), fresh ? 'Now put blocks inside. Then tap the end bracket to go on after the loop.' : '')) render();
      };
    });
    const del = pal.querySelector('.rb-del');
    if (del) del.onclick = () => { const at = pick; pick = -1; api.sfx.del(); if (!edit(RB.remove(p, st, 'm', at))) render(); };
    root.querySelectorAll('.rb-strip .rb-b').forEach(b => {
      b.onclick = () => {
        if (busy || won) return;
        const s = b.dataset.s, i = +b.dataset.i;
        if (/^r\d$/.test(st[s][i])) { pick = pick == i ? -1 : i; api.sfx.click(); render(); return; }
        pick = -1;
        api.sfx.del();
        edit(RB.remove(p, st, s, i));
      };
    });
    root.querySelectorAll('.rb-end').forEach(b => {
      b.onclick = () => { if (busy || won) return; pick = -1; api.sfx.click(); edit(RB.cursor(p, st, b.dataset.s, +b.dataset.e + 1)); };
    });
    root.querySelectorAll('.rb-slot').forEach(b => {
      b.onclick = () => {
        if (busy || won) return;
        const s = b.dataset.s, other = s != st.cs;
        pick = -1;
        api.sfx.click();
        edit(RB.cursor(p, st, s, st[s].length), other ? (s == 'f' ? 'Put moves in the function: forward and turns.' : 'Back to the program.') : '');
      };
    });
  }
  undoBtn.onclick = () => {
    if (busy || won || !st.h.length) return;
    const h = st.h.slice(), [m, f, cs, ci] = h.pop();
    st = Object.assign(RB.copy(st), { m: m.slice(), f: f.slice(), cs, ci, h });
    pick = -1;
    mark = null;
    bad = null;
    if (away) home();
    api.sfx.del();
    save();
    render();
  };
  root.querySelector('.rb-say').onclick = () => { try { say(told); } catch (e) {} };

  // ---- running: the whole run is worked out first (RB.run), then shown step by step ----
  function highlight(stp) {
    root.querySelectorAll('.rb-strip .on').forEach(e => e.classList.remove('on'));
    if (!stp) return;
    const on = (s, i) => root.querySelectorAll(`.rb-strip [data-s="${s}"][data-i="${i}"]`).forEach(e => e.classList.add('on'));
    on(stp.s, stp.i);
    if (stp.call >= 0) on('m', stp.call);
    for (const [s, i] of stp.L) on(s, i);
  }
  function go() {
    if (won) return;
    if (busy) { stopRun(); return; }
    if (!cnt()) { msg('Put some blocks in first. Then press Go.', 'try', band == 'A'); return; }
    pick = -1;
    mark = null;
    bad = null;
    home();
    const tr = RB.run(p, { m: st.m, f: st.f }), steps = tr.steps;
    busy = true;
    render();
    msg('Go, robot, go!');
    // a step lasts 170-380 ms (long runs go faster); reduced motion: short steps, no gliding
    const dt = reduce ? 160 : Math.max(170, Math.min(380, Math.round(8000 / Math.max(1, steps.length))));
    root.style.setProperty('--rb-t', Math.round(dt * 0.85) + 'ms');
    let k = 0;
    const tick = () => {
      if (!busy) return;
      const s = steps[k++];
      if (!s) { later(() => end(tr), Math.round(dt * 0.5)); return; }
      highlight(s);
      setBot(s.c, s.d, true);
      away = true;
      if (s.e == 'bump') {
        const x = cx(s.c) + RB.DX[s.d] * 50, y = cy(s.c) + RB.DY[s.d] * 50;
        bonk.setAttribute('transform', `translate(${x} ${y})`);
        bonk.setAttribute('visibility', 'visible');
        playClass('wob');
        api.sfx.rattle();
      } else if (s.e != 'turn') {
        trail.insertAdjacentHTML('beforeend', `<circle class="rb-dot" cx="${cx(s.c)}" cy="${cy(s.c)}" r="9"/>`);
        api.sfx.click();
        gems.forEach((c, gi) => {
          const e = root.querySelector(`.rb-gem[data-k="${gi}"]`);
          if (s.g >> gi & 1 && e && !e.classList.contains('got')) { e.classList.add('got'); api.sfx.coin(gi); }
        });
      }
      later(tick, dt);
    };
    later(tick, 120);
  }
  function stopRun() {
    timers.forEach(clearTimeout);
    timers.clear();
    busy = false;
    highlight(null);
    home();
    render();
    msg('Stopped. Change the program, or press Go again.');
  }
  function end(tr) {
    busy = false;
    highlight(null);
    st.runs++;
    if (tr.out == 'win') {
      won = true;
      playClass('hop');
      api.sfx.chime();
      const over = cnt() > p.par;
      render();
      msg(over ? `You made it with ${cnt()} blocks! It can be done with ${p.par}.` : 'You made it!', 'good', true);
      api.saveState(st);
      api.win({ mistakes: over ? Math.max(st.miss, RB.ALLOW + 1) : st.miss });
      return;
    }
    st.miss++; // a failed run is one mistake
    bad = tr.at ? { s: tr.at.s, i: tr.at.i } : null;
    // W14: a move off the board is "the edge" (bands A and B, the arrow kits; band A has no walls at all)
    const bx = tr.c % p.n + RB.DX[tr.d], by = Math.floor(tr.c / p.n) + RB.DY[tr.d], edge = abs && (bx < 0 || by < 0 || bx >= p.n || by >= p.n);
    const words = {
      bump: edge ? 'Bump! The robot hit the edge. Change the amber arrow.' : `Bump! The robot hit a wall. Change the amber ${abs ? 'arrow' : 'block'}.`,
      dizzy: 'The robot got dizzy: that loop went round and round. Change the amber block.',
      short: 'The robot stopped before the flag. Add more blocks, or change some.',
      gems: 'The robot is on the flag, but a gem is missing. Pick it up first.',
    }[tr.out] || 'Not there yet. Try again!';
    if (tr.out != 'bump') api.sfx.wrong();
    save();
    render();
    msg(words, 'try', true);
  }
  goBtn.onclick = go;
  const keyd = e => {
    if (!root.isConnected || $('.ovl') || $('.bt-win')) return;
    const t = { ArrowUp: 'up', ArrowDown: 'dn', ArrowLeft: 'lf', ArrowRight: 'rt' }[e.key];
    if (t && abs) { e.preventDefault(); addTok(t); }
    else if (e.key == 'Backspace' && st.ci > 0 && !busy && st[st.cs][st.ci - 1] != 'en') { e.preventDefault(); edit(RB.remove(p, st, st.cs, st.ci - 1)); }
  };
  document.addEventListener('keydown', keyd);

  // ---- layout (BRAIN_TEASERS 8): the board is the biggest square left above the controls (portrait) or beside them (landscape) ----
  function layout() {
    const ps = getComputedStyle(el), aw = el.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    const ah = el.clientHeight - parseFloat(ps.paddingTop) - parseFloat(ps.paddingBottom);
    const land = aw > ah * 1.2 && aw >= 640;
    root.classList.toggle('land', land);
    // a long program: closer rows, so the panel still fits beside the board (landscape) or leaves it room (portrait)
    root.classList.remove('tight');
    if (land ? side.offsetHeight > ah : ah - side.offsetHeight - 12 < Math.min(aw, 240)) root.classList.add('tight');
    let bs = land ? Math.min(ah, aw - side.offsetWidth - 20) : Math.min(aw, ah - side.offsetHeight - 12);
    bs = Math.max(150, Math.min(bs, 640));
    svg.style.width = svg.style.height = Math.floor(bs) + 'px';
  }
  let rz = 0;
  const onResize = () => { clearTimeout(rz); rz = setTimeout(layout, 120); };
  window.addEventListener('resize', onResize);

  // ---- hints ----
  function hintNow(tier) {
    if (busy || won) return false;
    const dv = RB.diverge(p, st);
    if (dv.kind == 'works') { msg('Your program works! Press Go.', 'good', true); return false; }
    pick = -1;
    if (tier >= 3) {
      const o = RB.applyHint(p, st, dv);
      if (!edit(o)) return false;
      msg(dv.want == null ? 'I took away a block that was not needed.' : dv.kind == 'close' ? 'I ended the loop there.' : `I put in ${RB.name(dv.want)}.`, 'hint', true);
      return true;
    }
    mark = { tier, dv };
    bad = null;
    if (away) home();
    render();
    const t1 = dv.kind == 'add' ? (cnt() ? 'So far so good! The next block goes here.' : 'Start here. Which block comes first?')
      : dv.kind == 'close' ? 'The loop should end before this block.'
      : dv.want == null ? 'This block is not needed.'
      : dv.why == 'bump' ? 'This arrow bumps into a wall.' : dv.why == 'far' ? 'This arrow takes the robot the long way.'
      : 'Look at this block. Something else goes here.';
    const t2 = dv.kind == 'close' ? 'End the loop here: tap the end of the loop, then put the next blocks after it.'
      : dv.want == null ? 'Take this block away.' : `Try ${RB.name(dv.want)} here.`;
    msg(tier == 1 ? t1 : t2, 'hint', true);
    return true;
  }

  // ---- start ----
  home();
  render();
  msg(intro, '', !st.m.length && !st.runs && (band == 'A' || band == 'B')); // R-01b: band B speaks its first instruction too
  const inst = {
    hint: hintNow,
    destroy() {
      timers.forEach(clearTimeout);
      timers.clear();
      clearTimeout(rz);
      busy = false;
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', keyd);
      if (RB.cur && RB.cur.inst === inst) RB.cur = null;
    },
  };
  RB.cur = { inst, p, st: () => st, busy: () => busy, won: () => won, mark: () => mark };
  return inst;
};

BT.reg({
  id: 'robot', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make(band, level, rnd) { return RB.make(band, level, rnd); },
  solve(p) { return { m: p.ref.m.slice(), f: p.ref.f.slice() }; },
  mount(el, p, api) { return RB.mount(el, p, api); },
});
/* ---------- Brain Teasers: Memory Match (P3-14; BRAIN_TEASERS.md 5.9, 7) ----------
   One registered type, `memory`. Cards lie face down in a grid; tap two to turn them over; a pair stays up, two that do not match
   turn back after a moment (or at the next tap). Word lists are MEMW (src/data/d-memory.js) and SPN (34-gen-es.js); pictures go
   through picFor with the emoji fallback in RIDDLES.pics (read only inside functions, A11).
   Pairs and kinds per band (levels 1-4 / 5-8 / 9-12):
     A (PK-K)  3 pairs (levels 1-6), 4 pairs (7-12): the same picture twice (levels 1-8), then a big letter and its small letter
     B (1-2)   6 pairs: a number and its dots (1-6), a word and its picture, a number and its dots (4-10; 7-10 on two dice faces)
     C (3-4)   8 pairs: a fraction and its picture, a Spanish word and the English word, two words that mean the same
     D (5-6)   10 pairs: equal fractions, a fraction / decimal / percent of the same value, a word root and its meaning
   Every card has exactly one partner: the values, words and roots of a puzzle are all different (tools/test.js checks it).
   The layout is made from the seeded rnd, so it is the same for a band, level and day. A face-down card's face is not in the page
   (it is drawn only while the card is up) and the saved state names cards by place, never by what is on them.
   Mistakes: a "slip" is a pair that did not match although the child had already seen where the first card's partner was, or had
   already seen the second card (an unseen card was the better try). The first few slips of a band are free (A 0, B 1, C 2, D 3);
   the win reports the slips over that, and allow is 1, so a perfect memory is not needed for 3 stars.
   Hints (tier 1, 2, 3, then 3 again): 1 peeks at one card for a moment (the partner of the card that is up, else the unseen partner
   of a card the child has seen, else an unseen card), 2 shows one pair for a moment, 3 matches one pair (it stays up, ringed in star
   yellow). Tiers 1 and 2 change only what counts as seen.
   State (api.saveState after every turn): {m matched card places, hm the ones a hint matched, seen, turns, slips}; MM.fit rejects a
   state that does not belong to the puzzle. A card left up in the middle of a turn is face down again after a resume. */
const MM = (() => {
  const PAIRS = { A: L => (L <= 6 ? 3 : 4), B: () => 6, C: () => 8, D: () => 10 };
  const GRACE = { A: 0, B: 1, C: 2, D: 3 };
  const KINDS = { A: ['pic', 'pic', 'abc'], B: ['dots', 'word', 'dots10'], C: ['frac', 'es', 'syn'], D: ['eqf', 'fdp', 'root'] };
  const ASK = {
    pic: 'Find two pictures that are the same.', abc: 'Match each big letter to its small letter.', dots: 'Match each number to its dots.',
    dots10: 'Match each number to its dots.', word: 'Match each word to its picture.', frac: 'Match each fraction to its picture.',
    es: 'Match each Spanish word to its English word.', syn: 'Match the two words that mean the same.',
    eqf: 'Match the fractions that are equal.', fdp: 'Match the numbers that are worth the same.', root: 'Match each word root to its meaning.',
  };
  const LETTERS = 'ABDEFGHJKMNQRTY'; // letters whose two forms are easy to tell from other letters (no I and l, no C/c O/o S/s ...)
  const tier = L => (L <= 4 ? 0 : L <= 8 ? 1 : 2);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const pics = () => (typeof RIDDLES != 'undefined' && RIDDLES.pics) || {};
  const nameOf = w => ((typeof RIDDLES != 'undefined' && RIDDLES.names) || {})[w] || w;

  function shuffle(a, rnd) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const take = (a, n, rnd) => shuffle(a.slice(), rnd).slice(0, n);
  // reduced fractions n/d with d in ds, 0 < n < d (all different values)
  const fracs = ds => ds.flatMap(d => Array.from({ length: d - 1 }, (_, i) => [i + 1, d]).filter(([n]) => gcd(n, d) == 1));
  const dec = v => String(Math.round(v * 1000) / 1000);
  const FDP = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]];

  // the pairs of a kind: [[face, face], ...]; a face is {t: kind of face, ...}
  function pairsOf(kind, n, rnd) {
    if (kind == 'pic') {
      const th = MEMW.themes, keys = Object.keys(th), w = take(th[keys[Math.floor(rnd() * keys.length)]], n, rnd);
      return w.map(x => [{ t: 'pic', w: x }, { t: 'pic', w: x }]);
    }
    if (kind == 'abc') return take(LETTERS.split(''), n, rnd).map(c => [{ t: 'let', s: c }, { t: 'let', s: c.toLowerCase() }]);
    if (kind == 'dots' || kind == 'dots10') {
      const top = kind == 'dots' ? 6 : 10, ns = Array.from({ length: top }, (_, i) => i + 1);
      return take(kind == 'dots' ? ns : ns.slice(3), n, rnd).map(v => [{ t: 'num', s: String(v) }, { t: 'dots', n: v }]);
    }
    if (kind == 'word') {
      const all = [].concat(...Object.values(MEMW.themes)).filter(x => nameOf(x).length <= 5 && /^[a-z]+$/.test(nameOf(x)));
      return take(all, n, rnd).map(x => [{ t: 'txt', s: nameOf(x) }, { t: 'pic', w: x }]);
    }
    if (kind == 'frac') return take(fracs([2, 3, 4, 5, 6, 8]), n, rnd).map(([a, b]) => [{ t: 'fr', n: a, d: b }, { t: 'fpic', n: a, d: b }]);
    if (kind == 'es') {
      const all = SPN.animal.concat(SPN.food).filter(x => x[1].length <= 9);
      return take(all, n, rnd).map(x => [{ t: 'txt', s: x[0], es: 1 }, { t: 'txt', s: x[1] }]);
    }
    if (kind == 'syn') return take(MEMW.syn, n, rnd).map(([a, b]) => [{ t: 'txt', s: a }, { t: 'txt', s: b }]);
    if (kind == 'eqf') {
      return take(fracs([2, 3, 4, 5, 6]), n, rnd).map(([a, b]) => {
        const k1 = 1 + Math.floor(rnd() * 2), k2 = k1 + 1 + Math.floor(rnd() * 2); // 1-2, then 1-2 more
        return [{ t: 'fr', n: a * k1, d: b * k1 }, { t: 'fr', n: a * k2, d: b * k2 }];
      });
    }
    if (kind == 'fdp') {
      return take(FDP, n, rnd).map(([a, b]) => {
        const f = [{ t: 'fr', n: a, d: b }, { t: 'dec', s: dec(a / b) }, { t: 'pct', s: dec(100 * a / b) + '%' }];
        const skip = Math.floor(rnd() * 3); // two of the three forms
        return f.filter((_, i) => i != skip);
      });
    }
    if (kind == 'root') return take(MEMW.roots, n, rnd).map(([a, b]) => [{ t: 'txt', s: a, root: 1 }, { t: 'txt', s: b }]);
    throw new Error('memory: no kind ' + kind);
  }

  function make(band, level, rnd) {
    const L = Math.max(1, Math.min(12, level | 0 || 1)), n = PAIRS[band](L), kind = KINDS[band][tier(L)];
    const faces = pairsOf(kind, n, rnd);
    const cards = shuffle(faces.flatMap((_, k) => [[k, 0], [k, 1]]), rnd);
    return { band, kind, n, faces, cards };
  }
  // the winning moves: the two places of each pair, pair by pair
  const solve = p => p.faces.map((_, k) => p.cards.map((c, i) => (c[0] == k ? i : -1)).filter(i => i >= 0));
  const pairOf = (p, i) => p.cards[i][0];
  const partner = (p, i) => p.cards.findIndex((c, j) => j != i && c[0] == p.cards[i][0]);

  /* ---------- the rules (pure; the screen and the tests use the same functions) ---------- */
  const fresh = () => ({ m: [], hm: [], seen: [], up: [], turns: 0, slips: 0 });
  // tap card i. Returns {s: the new state, ev: 'none' | 'first' | 'match' | 'miss', slip}. A miss leaves both cards in s.up;
  // settle() turns them back (the screen does that after a moment or at the next tap).
  function pick(p, s0, i) {
    const s = JSON.parse(JSON.stringify(s0));
    if (s.up.length == 2) s.up = [];
    if (!(i >= 0 && i < p.cards.length) || s.m.includes(i) || s.up.includes(i)) return { s, ev: 'none', slip: false };
    if (!s.up.length) {
      s.up = [i];
      if (!s.seen.includes(i)) s.seen.push(i);
      return { s, ev: 'first', slip: false };
    }
    const a = s.up[0];
    s.turns++;
    if (pairOf(p, a) == pairOf(p, i)) {
      s.m.push(a, i);
      s.up = [];
      if (!s.seen.includes(i)) s.seen.push(i);
      return { s, ev: 'match', slip: false };
    }
    const slip = s.seen.includes(partner(p, a)) || s.seen.includes(i);
    if (slip) s.slips++;
    s.up = [a, i];
    if (!s.seen.includes(i)) s.seen.push(i);
    return { s, ev: 'miss', slip };
  }
  const settle = s0 => Object.assign(JSON.parse(JSON.stringify(s0)), { up: [] });
  const done = (p, s) => s.m.length == p.cards.length;
  // the pair a hint is about: the pair of the card that is up, else a pair with one card seen, else the first open pair
  function hintPair(p, s) {
    const open = p.cards.map((_, i) => i).filter(i => !s.m.includes(i));
    if (!open.length) return -1;
    if (s.up.length == 1) return pairOf(p, s.up[0]);
    const half = open.find(i => s.seen.includes(i) && !s.seen.includes(partner(p, i)));
    return pairOf(p, half != null ? half : open[0]);
  }
  // hint tier t: {s, show: [card places to show for a moment], match: [places matched by the hint]} or null when nothing is left
  function hint(p, s0, t) {
    const s = settle(s0);
    if (s0.up.length == 1) s.up = s0.up.slice();
    const k = hintPair(p, s);
    if (k < 0) return null;
    const both = p.cards.map((c, i) => (c[0] == k ? i : -1)).filter(i => i >= 0);
    if (t == 1) {
      const one = both.find(i => !s.up.includes(i) && !s.seen.includes(i));
      const show = [one != null ? one : both.find(i => !s.up.includes(i))];
      show.forEach(i => { if (!s.seen.includes(i)) s.seen.push(i); });
      return { s, show, match: [] };
    }
    both.forEach(i => { if (!s.seen.includes(i)) s.seen.push(i); });
    if (t == 2) return { s, show: both.filter(i => !s.up.includes(i)), match: [] };
    s.m.push(...both);
    s.hm.push(...both);
    s.up = [];
    return { s, show: [], match: both };
  }
  // does a saved state belong to this puzzle?
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const n = p.cards.length, places = a => Array.isArray(a) && a.every(i => Number.isInteger(i) && i >= 0 && i < n) && new Set(a).size == a.length;
    if (!places(s.m) || !places(s.hm) || !places(s.seen) || !places(s.up || [])) return false;
    if (!Number.isInteger(s.turns) || s.turns < 0 || !Number.isInteger(s.slips) || s.slips < 0 || s.slips > s.turns) return false;
    if (s.m.some(i => !s.m.includes(partner(p, i))) || s.hm.some(i => !s.m.includes(i)) || s.m.some(i => !s.seen.includes(i))) return false;
    return (s.m.length - s.hm.length) / 2 <= s.turns;
  }
  const mistakes = (p, s) => Math.max(0, s.slips - GRACE[p.band]);

  /* ---------- drawing ---------- */
  const frac = (n, d) => `<span class="mm-fr"><b>${n}</b><b>${d}</b></span>`;
  function faceHTML(f) {
    if (f.t == 'pic') return `<span class="mm-pic">${picFor(f.w, pics()[f.w] || '')}</span>`;
    if (f.t == 'let') return `<b class="mm-let">${esc(f.s)}</b>`;
    if (f.t == 'num') return `<b class="mm-num">${esc(f.s)}</b>`;
    if (f.t == 'dots') return `<span class="mm-viz">${VIZ.dots(f.n, 'dice')}</span>`;
    if (f.t == 'fpic') return `<span class="mm-viz">${VIZ.fracCircle(f.n, f.d)}</span>`;
    if (f.t == 'fr') return frac(f.n, f.d);
    if (f.t == 'dec' || f.t == 'pct') return `<b class="mm-num">${esc(f.s)}</b>`;
    const len = f.s.length;
    return `<span class="mm-txt${f.es ? ' mm-es' : ''}${f.root ? ' mm-root' : ''}${len > 6 ? ' long' : ''}"${f.es ? ' lang="es"' : ''}>${esc(f.s)}</span>`;
  }
  // what a face-up card is called (for its aria-label)
  function faceName(f) {
    if (f.t == 'pic') return nameOf(f.w);
    if (f.t == 'dots') return f.n + (f.n == 1 ? ' dot' : ' dots');
    if (f.t == 'fpic') return 'a circle with ' + f.n + ' of ' + f.d + ' parts shaded';
    if (f.t == 'fr') return f.n + ' over ' + f.d;
    if (f.t == 'let') return (f.s == f.s.toUpperCase() ? 'big ' : 'small ') + f.s;
    return f.s;
  }
  const back = () => `<span class="mm-back" aria-hidden="true"><i></i>${ico('star', 26)}</span>`;

  // the cards per row and the card size that fit w x h; ratio = height / width (4:5 cards, square ones on a wide, short screen)
  function fitGrid(n, w, h, gap, ratio = 1.25) {
    let best = { cols: 1, cw: 0 };
    for (let cols = 2; cols <= Math.min(n, 8); cols++) {
      const rows = Math.ceil(n / cols), cw = Math.min((w - (cols - 1) * gap) / cols, ((h - (rows - 1) * gap) / rows) / ratio);
      // prefer an even grid (no short last row) when it costs less than 8 percent of the card size
      const even = n % cols == 0 ? 1.08 : 1;
      if (cw * even > best.cw * (best.even || 1)) best = { cols, cw, even };
    }
    return { cols: best.cols, cw: Math.max(40, Math.floor(Math.min(best.cw, 150))) };
  }

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    st = fit(p, st) ? Object.assign(st, { up: [] }) : fresh();
    let alive = true, back_ = 0, lastW = 0, lastH = 0, peekT = 0, winT = 0;
    const band = api.band || p.band, timers = new Set();
    const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) f(); }, ms); timers.add(t); return t; };
    const SHOW = band == 'A' ? 1500 : 1100; // how long two cards that do not match stay up
    el.innerHTML = `<div class="mm mm-${band}"><div class="mm-say"><p class="mm-msg" role="status" aria-live="polite"></p>` +
      `${UI.ibtn('speak', 'Hear what to do', { size: 'sm', cls: 'mm-spk' })}</div>` +
      `<div class="mm-bar"><span class="mm-got" role="img"></span><span class="mm-turns"></span></div>` +
      `<div class="mm-area"><div class="mm-grid" role="group" aria-label="Cards">` +
      p.cards.map((_, i) => `<button class="mm-c" data-i="${i}" aria-label="Card ${i + 1}, face down"><span class="mm-in">${back()}<span class="mm-face"></span></span></button>`).join('') +
      `</div></div></div>`;
    const root = el.firstChild, grid = root.querySelector('.mm-grid'), area = root.querySelector('.mm-area'), cardEl = [...grid.children];
    const msgEl = root.querySelector('.mm-msg');
    const msg = (t, cls) => { msgEl.textContent = t; msgEl.className = 'mm-msg' + (cls ? ' ' + cls : ''); };
    root.querySelector('.mm-spk').onclick = () => api.say(ASK[p.kind]);
    function layout() {
      if (!el.isConnected) return;
      const ps = getComputedStyle(el);
      const ah = el.clientHeight - parseFloat(ps.paddingTop) - parseFloat(ps.paddingBottom);
      root.style.height = Math.max(300, ah) + 'px';
      const w = area.clientWidth, h = area.clientHeight;
      lastW = el.clientWidth; lastH = el.clientHeight;
      const ratio = w > h * 1.6 ? 1 : 1.25, g = fitGrid(p.cards.length, w, h, w < 520 ? 8 : 12, ratio);
      grid.style.setProperty('--cols', g.cols);
      grid.style.setProperty('--cw', g.cw + 'px');
      grid.style.setProperty('--ch', Math.floor(g.cw * ratio) + 'px');
      grid.style.setProperty('--gap', (w < 520 ? 8 : 12) + 'px');
    }
    let rz = 0;
    const onResize = () => { clearTimeout(rz); rz = setTimeout(() => { if (el.clientWidth != lastW || el.clientHeight != lastH) layout(); }, 120); };
    window.addEventListener('resize', onResize);
    // turn a card up or down (its face is put in only while it is up, and taken out once it has turned back)
    function show(i, up, cls) {
      const c = cardEl[i], f = p.faces[p.cards[i][0]][p.cards[i][1]], fe = c.querySelector('.mm-face');
      if (up) {
        if (!c.classList.contains('up')) fe.innerHTML = faceHTML(f);
        c.classList.add('up');
        c.setAttribute('aria-label', faceName(f));
      } else {
        c.classList.remove('up', 'no', 'peek');
        c.setAttribute('aria-label', `Card ${i + 1}, face down`);
        later(() => { if (!c.classList.contains('up')) fe.innerHTML = ''; }, 400);
      }
      if (cls) c.classList.add(cls);
    }
    function bar() {
      const got = st.m.length / 2;
      const b = root.querySelector('.mm-got');
      b.innerHTML = p.faces.map((_, k) => `<i class="${k < got ? 'on' : ''}"></i>`).join('');
      b.setAttribute('aria-label', `${got} of ${p.n} pairs found`);
      root.querySelector('.mm-turns').textContent = st.turns == 1 ? '1 turn' : st.turns + ' turns';
    }
    function paint() { // the whole board from the state (mount, resume)
      cardEl.forEach((c, i) => {
        const m = st.m.includes(i);
        if (m) show(i, true, st.hm.includes(i) ? 'hint' : 'got'); else show(i, false);
        c.disabled = m;
      });
      bar();
    }
    function flipBack() {
      clearTimeout(back_);
      back_ = 0;
      if (st.up.length == 2) st.up.forEach(i => show(i, false));
      st = settle(st);
    }
    function tap(i) {
      if (!alive || st.m.includes(i) || winT) return;
      if (st.up.length == 2) flipBack();
      if (peekT) endPeek();
      const r = pick(p, st, i);
      if (r.ev == 'none') return;
      st = r.s;
      show(i, true);
      api.sfx.click();
      if (r.ev == 'first') {
        api.saveState(Object.assign({}, st, { up: [] }));
        return msg(band == 'A' ? 'Now find its partner!' : 'Now find the one that goes with it.', '');
      }
      if (r.ev == 'match') {
        const [a, b] = st.m.slice(-2);
        [a, b].forEach(x => { cardEl[x].classList.add('got'); cardEl[x].disabled = true; });
        api.sfx.right(st.m.length / 2 + 2);
        msg(done(p, st) ? 'You found them all!' : pick1([['A pair!', 'They match!', 'Well done!', 'Great memory!'], st.turns]), 'good');
      } else {
        st.up.forEach(x => cardEl[x].classList.add('no'));
        api.sfx.del();
        msg(r.slip ? 'Not a pair. You have seen one of these before!' : 'Not a pair. Remember where they are.', 'try');
        back_ = later(flipBack, SHOW);
      }
      api.saveState(Object.assign({}, st, { up: [] }));
      bar();
      if (done(p, st)) finish();
    }
    const pick1 = ([a, n]) => a[n % a.length];
    function finish() {
      const note = [`You found ${p.n} pairs in ${st.turns} ${st.turns == 1 ? 'turn' : 'turns'}.`];
      if (!['pic', 'abc', 'dots', 'dots10', 'word', 'frac'].includes(p.kind)) {
        p.faces.slice(0, 3).forEach(f => note.push(faceName(f[0]).replace(' over ', '/') + ' = ' + faceName(f[1]).replace(' over ', '/')));
      }
      winT = later(() => api.win({ mistakes: mistakes(p, st), note }), 500);
    }
    function endPeek() {
      clearTimeout(peekT);
      peekT = 0;
      cardEl.forEach((c, i) => { if (c.classList.contains('peek') && !st.m.includes(i) && !st.up.includes(i)) show(i, false); });
    }
    cardEl.forEach((c, i) => { c.onclick = () => tap(i); });
    layout();
    paint();
    msg(ASK[p.kind], '');
    if (band == 'A' || (band == 'B' && !st.m.length && !st.turns)) api.say(ASK[p.kind]); // R-01b: band B speaks its first instruction too
    return {
      hint(t) {
        if (!alive || winT || done(p, st)) return false;
        if (st.up.length == 2) flipBack();
        if (peekT) endPeek();
        const r = hint(p, st, Math.min(3, t || 1));
        if (!r) return false;
        st = r.s;
        if (r.match.length) {
          r.match.forEach(i => { show(i, true, 'hint'); cardEl[i].disabled = true; });
          api.sfx.right(st.m.length / 2 + 2);
          msg('Here is a pair for you.', 'hint');
        } else {
          r.show.forEach(i => show(i, true, 'peek'));
          msg(r.show.length == 1 ? 'Peek! Remember where it is.' : 'Here is a pair. Remember where they are!', 'hint');
          peekT = later(() => { peekT = 0; endPeek(); }, band == 'A' ? 2200 : 1700);
        }
        api.say(msgEl.textContent);
        api.saveState(Object.assign({}, st, { up: [] }));
        bar();
        if (done(p, st)) finish();
        return true;
      },
      destroy() {
        alive = false;
        timers.forEach(clearTimeout);
        timers.clear();
        clearTimeout(rz);
        window.removeEventListener('resize', onResize);
      },
    };
  }

  return { make, solve, mount, fresh, pick, settle, done, hint, hintPair, fit, mistakes, partner, faceName, faceHTML, fitGrid, PAIRS, GRACE, KINDS };
})();

BT.reg({
  id: 'memory', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: MM.make, mount: MM.mount, solve: MM.solve,
});
/* ---------- Brain Teasers: Copy Cat (P3-14; BRAIN_TEASERS.md 5.9, 7) ----------
   One registered type, `copycat`. The cat lights big pads one after the other, each with its own note (SFX.key); the child taps them
   back in the same order. Each round the sequence grows by one; the puzzle is won when the child copies the level's target length.
   Pads differ by shape, colour, place and sound (never colour alone): red circle, blue square, yellow triangle, green star, then
   purple heart and orange diamond.
     band  pads  start  target length, levels 1-4 / 5-8 / 9-12   light on + gap (ms, a little faster each level of a tier)
     A     4     1      3 / 4 / 4                                700 + 320
     B     4     2      4 / 5 / 5        (faster)                520 + 240
     C     6     2      5 / 5 / 6                                480 + 220
     D     6     3      6 / 4 / 5        levels 5-12 backwards   440 + 200
   R-01b: the targets stay within the typical span for the age plus about one, so the top levels are a stretch, not out of reach
   (spatial span norms, Gathercole, Pickering, Ambridge & Wearing 2004; Farrell Pagulayan et al. 2006; as quoted in the R-01 review:
   forward about 3-4 at age 5, about 5 at 8-9, 5-6 at 11; backward about 4-5 at 11). Pre-K/K top 4 (was 5), grades 1-2 top 5 (was 6),
   grades 3-4 top 6 (was 7), grades 5-6 forward 6 (was 7) and backward 4 then 5 (was 5 then 6). The sequence of a level is the
   same as before, only shorter (the first pads of the old one).
   (BRAIN_TEASERS 5.9 "star thresholds 4 / 6 / 8, scaled by band" became these target lengths: the frame's stars follow hints and
   mistakes, so the length is what a level asks for, and it grows with the band and the level, section 7 "steps".)
   The sequence is made once from the seeded rnd (same for a band, level and day): bands A and B never light the same pad twice in a
   row, C and D never three times. CC.expect(p, r) is what round r asks for (the first r pads, reversed in backwards mode) and
   CC.check(p, r, taps) says 'ok' (all of it), 'go' (right so far) or 'no'.
   A wrong pad: the pad rings amber, the line says "Oops! Watch again." with a soft sound, and the round is shown again a little
   slower (one mistake; allow 2). Hints (tier 1, 2, 3, then 3 again): 1 shows the round again, slower (the child starts the round
   again), 2 rings the next pad to tap, 3 taps the next pad for the child. Hints work while it is the child's turn.
   State (api.saveState after each round and each mistake): {r the round (its length), miss}; a resume shows that round again. */
const CC = (() => {
  const CFG = {
    A: { pads: 4, start: 1, len: [3, 4, 4], on: 700, gap: 320, rev: [0, 0, 0], run: 1 },
    B: { pads: 4, start: 2, len: [4, 5, 5], on: 520, gap: 240, rev: [0, 0, 0], run: 1 },
    C: { pads: 6, start: 2, len: [5, 5, 6], on: 480, gap: 220, rev: [0, 0, 0], run: 2 },
    D: { pads: 6, start: 3, len: [6, 4, 5], on: 440, gap: 200, rev: [0, 1, 1], run: 2 },
  };
  const NAMES = ['red circle', 'blue square', 'yellow triangle', 'green star', 'purple heart', 'orange diamond'];
  const TONE = { 4: [0, 2, 4, 7], 6: [0, 1, 2, 4, 5, 7] }; // SFX.key steps: C E G C, or C D E G A C
  const tier = L => (L <= 4 ? 0 : L <= 8 ? 1 : 2);

  function make(band, level, rnd) {
    const c = CFG[band], L = Math.max(1, Math.min(12, level | 0 || 1)), t = tier(L), len = c.len[t], seq = [];
    while (seq.length < len) {
      const v = Math.floor(rnd() * c.pads), n = seq.length;
      // no pad more than c.run times in a row
      if (n >= c.run && seq.slice(n - c.run).every(x => x == v)) continue;
      seq.push(v);
    }
    const fast = 15 * ((L - 1) % 4);
    return { band, pads: c.pads, start: Math.min(c.start, len), len, seq, rev: !!c.rev[t], on: c.on - fast, gap: c.gap - Math.round(fast / 3) };
  }
  // what round r asks for, and how a list of taps compares with it
  const expect = (p, r) => { const s = p.seq.slice(0, r); return p.rev ? s.reverse() : s; };
  function check(p, r, taps) {
    const e = expect(p, r);
    if (taps.length > e.length || taps.some((v, i) => v !== e[i])) return 'no';
    return taps.length == e.length ? 'ok' : 'go';
  }
  // every round's taps, from the first round to the target (tests and the smoke bot)
  const solve = p => { const out = []; for (let r = p.start; r <= p.len; r++) out.push(expect(p, r)); return out; };
  const fresh = p => ({ r: p.start, miss: 0 });
  const fit = (p, s) => !!s && typeof s == 'object' && !Array.isArray(s) && Number.isInteger(s.r) && s.r >= p.start && s.r <= p.len &&
    Number.isInteger(s.miss) && s.miss >= 0 && s.miss < 1000 && Object.keys(s).every(k => k == 'r' || k == 'miss');

  /* ---------- drawing: a shape on a pad, light from the top left (shadow, shade, base toward the light, gloss) ---------- */
  const f1 = x => Math.round(x * 10) / 10;
  const STAR = (() => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 17 : 38;
      d += (i ? 'L' : 'M') + f1(r * Math.cos(a)) + ' ' + f1(r * Math.sin(a) + 3);
    }
    return d + 'Z';
  })();
  const SHAPES = [
    { d: 'M-34 0A34 34 0 1 1 34 0A34 34 0 1 1 -34 0Z', g: 'M-21 -14A24 24 0 0 1 -8 -24' },
    { d: 'M-29 -29H29V29H-29Z', g: 'M-20 -20H-6' },
    { d: 'M0 -33L35 29H-35Z', g: 'M-8 -12L-16 3' },
    { d: STAR, g: 'M-9 -9L-4 -21' },
    { d: 'M0 33C-44 6 -38 -31 -17 -31C-7 -31 -1 -24 0 -17C1 -24 7 -31 17 -31C38 -31 44 6 0 33Z', g: 'M-26 -9C-27 -18 -22 -23 -15 -24' },
    { d: 'M0 -38L35 0L0 38L-35 0Z', g: 'M-20 -8L-9 -20' },
  ];
  const shape = i => {
    const s = SHAPES[i];
    return `<svg class="cc-sh" viewBox="-50 -50 100 100" aria-hidden="true"><path class="cc-sw" transform="translate(4 5)" d="${s.d}"/>` +
      `<path class="cc-sd" d="${s.d}"/><path class="cc-sb" transform="translate(-3 -3) scale(.86)" d="${s.d}"/>` +
      `<path class="cc-sg" transform="translate(-3 -3) scale(.86)" d="${s.g}"/></svg>`;
  };
  const cat = () => (typeof ART != 'undefined' && ART.cat ? picArt('cat', 44) : ico('paw', 32));

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh(p);
    let alive = true, phase = 'wait', taps = [], lastW = 0, lastH = 0;
    const band = api.band || p.band, timers = new Set();
    const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) f(); }, ms); timers.add(t); return t; };
    const stopAll = () => { timers.forEach(clearTimeout); timers.clear(); };
    const ASK = p.rev ? 'Watch the cat. Then tap the pads backwards: the last one first.' : 'Watch the cat. Then tap the pads in the same order.';
    el.innerHTML = `<div class="cc cc-n${p.pads}${p.rev ? ' cc-rev' : ''}"><div class="cc-say"><span class="cc-cat" aria-hidden="true">${cat()}</span>` +
      `<p class="cc-msg" role="status" aria-live="polite"></p>${UI.ibtn('speak', 'Hear what to do', { size: 'sm', cls: 'cc-spk' })}</div>` +
      `<div class="cc-bar"><span class="cc-rounds" role="img"></span>${p.rev ? UI.tag('Backwards', 'info', 'arrow-left') : ''}<span class="cc-steps" aria-hidden="true"></span></div>` +
      `<div class="cc-area"><div class="cc-pads" role="group" aria-label="Pads">` +
      Array.from({ length: p.pads }, (_, i) => `<button class="cc-pad cc-c${i}" data-p="${i}" aria-label="${NAMES[i]}"><span class="cc-lit"></span>${shape(i)}</button>`).join('') +
      `</div></div></div>`;
    const root = el.firstChild, padsEl = root.querySelector('.cc-pads'), area = root.querySelector('.cc-area'), pad = [...padsEl.children];
    const msgEl = root.querySelector('.cc-msg');
    const msg = (t, cls) => { msgEl.textContent = t; msgEl.className = 'cc-msg' + (cls ? ' ' + cls : ''); };
    root.querySelector('.cc-spk').onclick = () => api.say(ASK);
    function layout() {
      if (!el.isConnected) return;
      const ps = getComputedStyle(el);
      root.style.height = Math.max(300, el.clientHeight - parseFloat(ps.paddingTop) - parseFloat(ps.paddingBottom)) + 'px';
      lastW = el.clientWidth; lastH = el.clientHeight;
      const w = area.clientWidth, h = area.clientHeight, gap = 16;
      let best = { cols: 2, s: 0 };
      for (const cols of p.pads == 4 ? [2, 4] : [2, 3]) {
        const rows = Math.ceil(p.pads / cols), s = Math.min((w - (cols - 1) * gap) / cols, (h - (rows - 1) * gap) / rows);
        if (s > best.s) best = { cols, s };
      }
      padsEl.style.setProperty('--cols', best.cols);
      padsEl.style.setProperty('--ps', Math.max(64, Math.floor(Math.min(best.s, 230))) + 'px');
    }
    let rz = 0;
    const onResize = () => { clearTimeout(rz); rz = setTimeout(() => { if (el.clientWidth != lastW || el.clientHeight != lastH) layout(); }, 120); };
    window.addEventListener('resize', onResize);
    function bar() {
      const b = root.querySelector('.cc-rounds'), n = p.len - p.start + 1, k = st.r - p.start;
      b.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i < k ? 'on' : i == k ? 'now' : ''}"></i>`).join('');
      b.setAttribute('aria-label', `Round ${k + 1} of ${n}: ${st.r} ${st.r == 1 ? 'pad' : 'pads'}`);
      root.querySelector('.cc-steps').innerHTML = Array.from({ length: st.r }, (_, i) => `<i class="${i < taps.length ? 'on' : ''}"></i>`).join('');
    }
    function light(i, ms, cls = 'on') {
      const b = pad[i];
      b.classList.add(cls);
      if (cls == 'on') api.sfx.key(TONE[p.pads][i]);
      later(() => b.classList.remove(cls), ms);
    }
    const setTurn = on => { padsEl.classList.toggle('wait', !on); pad.forEach(b => b.setAttribute('aria-disabled', on ? 'false' : 'true')); };
    // show round st.r: the pads light one by one, then it is the child's turn
    function showRound(slow = 1) {
      stopAll();
      phase = 'show';
      taps = [];
      setTurn(false);
      pad.forEach(b => b.classList.remove('on', 'tip', 'no'));
      bar();
      msg(slow > 1.3 ? 'Watch slowly...' : 'Watch me!', '');
      const on = Math.round(p.on * slow), step = Math.round((p.on + p.gap) * slow);
      p.seq.slice(0, st.r).forEach((v, j) => later(() => light(v, on), 450 + j * step));
      later(() => {
        phase = 'input';
        setTurn(true);
        const w = p.rev ? (st.r > 1 ? 'Your turn! Backwards: last one first.' : 'Your turn!') : 'Your turn!';
        msg(w, 'turn');
        if (band == 'A') api.say('Your turn!');
      }, 450 + st.r * step);
    }
    function tap(i, byHint) {
      if (!alive || phase != 'input') return;
      pad.forEach(x => x.classList.remove('tip'));
      taps.push(i);
      light(i, 260);
      const r = check(p, st.r, taps);
      bar();
      if (r == 'no') {
        phase = 'wait';
        setTurn(false);
        st.miss++;
        api.saveState(st);
        pad[i].classList.add('no');
        api.sfx.del();
        msg('Oops! Watch again.', 'try');
        later(() => showRound(1.2), 1100);
        return;
      }
      if (byHint) pad[i].classList.add('tip');
      if (r == 'go') return;
      phase = 'wait';
      setTurn(false);
      if (st.r >= p.len) {
        msg(`You copied all ${p.len}!`, 'good');
        later(() => api.sfx.right(st.r), 300);
        later(() => api.win({ mistakes: st.miss, note: [`You copied ${p.len} pads in a row${p.rev ? ', backwards' : ''}.`] }), 600);
        return;
      }
      st.r++;
      api.saveState(st);
      msg(['Yes!', 'Well done!', 'Great copying!', 'Super!'][st.r % 4] + ` Now ${st.r}.`, 'good');
      later(() => api.sfx.right(st.r), 300);
      later(() => showRound(), 1300);
    }
    pad.forEach((b, i) => { b.onclick = () => tap(i); });
    layout();
    bar();
    setTurn(false);
    msg(ASK, '');
    if (band == 'A' || (band == 'B' && st.r == p.start && !st.miss)) api.say(ASK); // R-01b: band B speaks its first instruction too
    later(() => showRound(), band == 'A' || band == 'B' ? 2400 : 1200); // time to hear it before the cat starts
    return {
      hint(t) {
        if (!alive || phase != 'input') return false;
        const tier_ = Math.min(3, t || 1), next = expect(p, st.r)[taps.length];
        if (tier_ == 1) { showRound(1.7); return true; }
        if (tier_ == 2) {
          pad.forEach(b => b.classList.remove('tip'));
          pad[next].classList.add('tip');
          msg('Tap the ringed pad next.', 'hint');
          api.say('Tap the ' + NAMES[next] + ' next.');
          return true;
        }
        msg('Here is the next one.', 'hint');
        tap(next, true);
        return true;
      },
      destroy() {
        alive = false;
        stopAll();
        clearTimeout(rz);
        window.removeEventListener('resize', onResize);
      },
      // for the smoke bot and the shots: what is happening now
      now: () => ({ phase, r: st.r, taps: taps.slice() }),
    };
  }

  return { make, expect, check, solve, fresh, fit, mount, shape, CFG, NAMES, TONE };
})();

BT.reg({
  id: 'copycat', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: CC.make, mount: CC.mount, solve: CC.solve,
});
/* ---------- Brain Teasers: Cube Count (P3-16; BRAIN_TEASERS.md 5.11, 7) ----------
   One registered type, `cubes`, bands B C D. A puzzle is 3 stacks of cubes drawn in isometric view; the child counts each one and
   types the number on the number pad.
   A stack is a height map hm[x][y] (cubes stand in columns on a floor tray, nothing floats), so every cube is either seen or sits
   under a cube that is seen. The viewer looks from +x +y +z: x runs down to the right, y down to the left, the top faces are lit.
   A stack is only used when the drawing shows every column's height: the top face of every column is fully in view, and every
   empty floor square shows at least 40% of its floor (so no column can hide there). The count is then the sum of the heights.
   make() builds a stack from the front to the back: a column's view depends only on the columns in front of it, so each column gets
   a height that keeps its top (or its floor) in view.
     B (1-2)  up to 2 x 2 x 2: levels 1-4 one layer, 5-8 two layers, 9-12 two layers with a hidden cube
     C (3-4)  up to 3 x 3 x 3      D (5-6)  up to 4 x 4 x 4     (section 7: smallest to largest over the levels; more hidden cubes)
   Play: type a number, tap the tick. A wrong number counts one mistake (allow 1) and the line says so gently (try-ink, never red).
   Hints (per stack; the frame counts the tiers): 1 a nudge in words, 2 shows the stack layer by layer (5.11), each layer drawn
   on its own, 3 puts the number of cubes under each layer ("Add the layers: 4 + 2."). After that the stack has no more hints.
   Drawing: inline SVG, tokens only (src/css/49-bt-cubes.css): top face light (-1), left face base, right face shade (-2), edges deep
   (-3), on a grey floor tray with a white grid; light from the top left. Faces that touch another cube are left out.
   State (api.saveState): {i stack, miss, h hint tier of this stack}; CUB.fit rejects a state that does not belong to the puzzle. */
const CUB = (() => {
  const N = 3, C30 = Math.sqrt(3) / 2, K = 40;
  // per band, levels 1-4 / 5-8 / 9-12: [nx, ny, highest, fewest cubes, most cubes, fewest hidden cubes]
  const TIER = {
    B: [[2, 2, 1, 2, 4, 0], [2, 2, 2, 3, 6, 0], [2, 2, 2, 5, 8, 1]],
    C: [[2, 3, 2, 4, 9, 0], [3, 3, 2, 6, 13, 1], [3, 3, 3, 9, 20, 2]],
    D: [[3, 3, 3, 8, 17, 1], [3, 4, 3, 12, 24, 3], [4, 4, 4, 16, 36, 5]],
  };
  const tierOf = level => Math.min(2, Math.floor((Math.max(1, Math.min(12, level | 0 || 1)) - 1) / 4));
  const count = hm => hm.reduce((s, col) => s + col.reduce((a, b) => a + b, 0), 0);
  const H = (hm, x, y) => (x >= 0 && y >= 0 && x < hm.length && y < hm[0].length) ? hm[x][y] : 0;

  /* ---------- what the viewer sees (rays toward +x +y +z) ---------- */
  // does the ray from point (px, py, pz) toward the viewer enter a cube of the stack?
  function blocked(hm, px, py, pz) {
    for (let x = 0; x < hm.length; x++) for (let y = 0; y < hm[0].length; y++) {
      const h = hm[x][y];
      if (!h || x + 1 <= px || y + 1 <= py) continue;
      const lo = Math.max(x - px, y - py, 1e-6), hi = Math.min(x + 1 - px, y + 1 - py, h - pz);
      if (hi - lo > 1e-9) return true;
    }
    return false;
  }
  const SAMP = [0.08, 0.3, 0.5, 0.7, 0.92];
  // a point grid on the top face of column (x, y) at height z (or on its floor when z is 0): how many points are in view
  function seen(hm, x, y, z) {
    let n = 0;
    for (const s of SAMP) for (const t of SAMP) if (!blocked(hm, x + s, y + t, z)) n++;
    return n;
  }
  const ALL = SAMP.length * SAMP.length;
  // the floor of an empty square: points off its diagonal (a column in front covers one side of the diagonal exactly)
  function floorSeen(hm, x, y) {
    let n = 0;
    for (const s of SAMP) for (const t of SAMP) if (s != t && !blocked(hm, x + s, y + t, 0)) n++;
    return n;
  }
  // column (x, y) is readable: its top fully in view, or (empty) at least 40% of its floor in view
  const readable = (hm, x, y) => hm[x][y] ? seen(hm, x, y, hm[x][y]) == ALL : floorSeen(hm, x, y) >= 8;
  const valid = hm => hm.every((col, x) => col.every((_, y) => readable(hm, x, y)));
  // cubes with no face in view (they are there because they hold up the cubes above them)
  function hidden(hm) {
    let n = 0;
    for (let x = 0; x < hm.length; x++) for (let y = 0; y < hm[0].length; y++) for (let z = 0; z < hm[x][y]; z++) {
      // the three faces the viewer could see: top (z+1), right (x+1), left (y+1); a face against another cube is covered
      const top = z + 1 < hm[x][y] ? 0 : seen(hm, x, y, z + 1);
      let side = 0;
      for (const s of SAMP) for (const t of SAMP) {
        if (H(hm, x + 1, y) <= z && !blocked(hm, x + 1, y + s, z + t)) side++;
        if (H(hm, x, y + 1) <= z && !blocked(hm, x + s, y + 1, z + t)) side++;
      }
      if (!top && !side) n++;
    }
    return n;
  }

  /* ---------- make ---------- */
  // a stack nx x ny, columns up to hi tall, built from the front (big x + y) to the back
  function build(rnd, nx, ny, hi, q) {
    const hm = Array.from({ length: nx }, () => Array(ny).fill(0));
    const cells = [];
    for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) cells.push([x, y]);
    cells.sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]) || b[0] - a[0]);
    for (const [x, y] of cells) {
      const ok = [];
      for (let h = 0; h <= hi; h++) {
        hm[x][y] = h;
        if (readable(hm, x, y)) ok.push(h);
      }
      // the lowest height that keeps the column in view is likeliest (each step up halves the chance), an empty square is rarer
      const m = Math.min(...ok.filter(h => h > 0)), w = ok.map(h => h == 0 ? 0.3 : Math.pow(q, h - m)), tot = w.reduce((a, b) => a + b, 0);
      let r = rnd() * tot, k = 0;
      while (k < ok.length - 1 && (r -= w[k]) > 0) k++;
      hm[x][y] = ok[k];
    }
    return hm;
  }
  // the stack fills its footprint: some cube in the last row and in the last column (so a 3 x 3 stack is not really 2 x 2)
  const fills = hm => hm[hm.length - 1].some(h => h) && hm.some(col => col[col.length - 1]) && hm[0].some(h => h) && hm.some(col => col[0]);
  function stack(rnd, band, level, avoid) {
    const [nx, ny, hi, lo, most, hid] = TIER[band][tierOf(level)];
    let best = null;
    for (let t = 0; t < 400; t++) {
      // swap the footprint sides sometimes so a 3 x 4 tray also shows as 4 x 3
      const flip = nx != ny && rnd() < 0.5, hm = build(rnd, flip ? ny : nx, flip ? nx : ny, hi, 0.35 + 0.4 * rnd());
      const n = count(hm);
      if (!fills(hm) || n < lo || n > most || avoid.includes(JSON.stringify(hm))) continue;
      if (Math.max(...hm.map(c => Math.max(...c))) < hi) continue; // reach the band's height
      const hd = hidden(hm);
      if (hd >= hid) return { hm, n, hid: hd };
      if (!best) best = { hm, n, hid: hd };
    }
    return best;
  }
  function make(band, level, rnd) {
    const items = [], seen_ = [];
    for (let i = 0; i < N; i++) {
      const s = stack(rnd, band, level, seen_);
      seen_.push(JSON.stringify(s.hm));
      items.push({ hm: s.hm, n: s.n, hid: s.hid, c: Math.floor(rnd() * 6) });
    }
    // the stacks of a puzzle get three different colours
    for (let i = 1; i < N; i++) while (items.slice(0, i).some(o => o.c == items[i].c)) items[i].c = (items[i].c + 1) % 6;
    return { band, items };
  }
  const solve = p => p.items.map(it => it.n);
  // the layers bottom first: how many cubes each layer has
  const layers = hm => {
    const top = Math.max(...hm.map(c => Math.max(...c))), out = [];
    for (let z = 0; z < top; z++) out.push(hm.reduce((s, c) => s + c.filter(h => h > z).length, 0));
    return out;
  };
  const fresh = () => ({ i: 0, miss: 0, h: 0 });
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    return int(s.i, 0, p.items.length - 1) && int(s.miss, 0, 999) && int(s.h, 0, 3);
  }
  const HINT1 = 'Count one layer at a time, from the bottom up. Cubes under the ones you see are there too.';
  function hintText(it, t) {
    if (t == 1) return HINT1;
    if (t == 2) return 'Here is each layer on its own. Count the cubes in each one.';
    const L = layers(it.hm);
    return L.length == 1 ? `There is one layer of ${L[0]} cubes.` : `Add the layers: ${L.join(' + ')}.`;
  }

  /* ---------- drawing ---------- */
  const f1 = v => Math.round(v * 10) / 10;
  const pt = (x, y, z) => f1((x - y) * C30 * K) + ' ' + f1(((x + y) / 2 - z) * K);
  const poly = (cls, ps) => `<path class="${cls}" d="M${ps.map(p => pt(...p)).join('L')}Z"/>`;
  // the box around a footprint nx x ny, up to height top, in SVG units (tray included)
  function box(nx, ny, top) {
    const T = 0.3, xs = [-ny * C30 * K, nx * C30 * K], ys = [-top * K, ((nx + ny) / 2 + T) * K], pad = 4;
    return `${f1(xs[0] - pad)} ${f1(ys[0] - pad)} ${f1(xs[1] - xs[0] + 2 * pad)} ${f1(ys[1] - ys[0] + 2 * pad)}`;
  }
  function tray(nx, ny) {
    const T = 0.3;
    let g = poly('cb-ft', [[0, 0, 0], [nx, 0, 0], [nx, ny, 0], [0, ny, 0]]) +
      poly('cb-fr', [[nx, 0, 0], [nx, ny, 0], [nx, ny, -T], [nx, 0, -T]]) +
      poly('cb-fl', [[0, ny, 0], [nx, ny, 0], [nx, ny, -T], [0, ny, -T]]);
    let d = '';
    for (let x = 1; x < nx; x++) d += `M${pt(x, 0, 0)}L${pt(x, ny, 0)}`;
    for (let y = 1; y < ny; y++) d += `M${pt(0, y, 0)}L${pt(nx, y, 0)}`;
    return g + (d ? `<path class="cb-fg" d="${d}"/>` : '');
  }
  // the cubes back to front (x + y + z grows toward the viewer); a face against another cube is not drawn
  function cubes(hm) {
    const list = [];
    hm.forEach((col, x) => col.forEach((h, y) => { for (let z = 0; z < h; z++) list.push([x, y, z]); }));
    list.sort((a, b) => (a[0] + a[1] + a[2]) - (b[0] + b[1] + b[2]) || a[2] - b[2]);
    return list.map(([x, y, z]) => {
      let s = '';
      if (H(hm, x + 1, y) <= z) s += poly('cb-r', [[x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x + 1, y, z]]);
      if (H(hm, x, y + 1) <= z) s += poly('cb-l', [[x, y + 1, z + 1], [x + 1, y + 1, z + 1], [x + 1, y + 1, z], [x, y + 1, z]]);
      if (z + 1 >= hm[x][y]) s += poly('cb-t', [[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]);
      return s;
    }).join('');
  }
  function svg(hm, c, cls, top, label) {
    const nx = hm.length, ny = hm[0].length;
    return `<svg class="${cls}" viewBox="${box(nx, ny, top)}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>` +
      `<g class="cb-c${c}">${tray(nx, ny)}${cubes(hm)}</g></svg>`;
  }
  const draw = (it, label) => svg(it.hm, it.c, 'cb-svg', Math.max(...it.hm.map(c => Math.max(...c))), label);
  // layer z alone: the columns at least z + 1 tall, one cube high, drawn at the same scale as the other layers
  const layerSvg = (it, z) => svg(it.hm.map(c => c.map(h => h > z ? 1 : 0)), it.c, 'cb-lsvg', 1, '');

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh();
    let typed = '', busy = 0, alive = true, msg = '', mk = '';
    const N_ = p.items.length;
    const say = (t, kind, speak) => {
      msg = t;
      mk = kind || '';
      const m = el.querySelector('.cb-msg');
      if (m) { m.textContent = t; m.className = 'cb-msg' + (mk ? ' ' + mk : ''); }
      if (speak) api.say(t);
    };
    const boxTxt = () => {
      const b = el.querySelector('.cb-box');
      if (b) { b.textContent = typed || '?'; b.classList.toggle('on', !!typed); }
    };
    function layersHTML(it) {
      if (st.h < 2) return '';
      const L = layers(it.hm);
      return `<div class="cb-layers" role="img" aria-label="The stack layer by layer">` + L.map((n, z) =>
        `<figure class="cb-ly">${layerSvg(it, z)}<figcaption>${z == 0 ? 'Bottom' : z == L.length - 1 ? 'Top' : 'Layer ' + (z + 1)}` +
        `${st.h >= 3 ? `<b>${n}</b>` : ''}</figcaption></figure>`).join('') + '</div>';
    }
    function render() {
      const it = p.items[st.i];
      const dots = p.items.map((_, i) => `<i class="${i < st.i ? 'on' : i == st.i ? 'now' : ''}"></i>`).join('');
      const pad = padHTML('', false).replace('class="keys qpad pad"', 'class="keys qpad pad cb-pad"');
      el.innerHTML = `<div class="cb cb-${p.band}"><div class="cb-say"><p class="cb-msg" aria-live="polite"></p>` +
        `${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'cb-spk' })}</div>` +
        `<div class="cb-main"><div class="cb-board">${draw(it, 'A stack of cubes')}</div>` +
        `<div class="cb-side">${layersHTML(it)}<div class="cb-ans"><span class="cb-dots" role="img" aria-label="Stack ${st.i + 1} of ${N_}">${dots}</span>` +
        `<span class="cb-box" aria-live="polite">?</span><span class="cb-unit">cubes</span></div>${pad}</div></div></div>`;
      el.querySelector('.cb-spk').onclick = () => api.say(msg);
      el.querySelectorAll('.cb-pad .k[data-k]').forEach(b => b.onclick = () => key(b.dataset.k));
      typed = '';
      boxTxt();
      say(msg || 'How many cubes are in the stack?', mk);
    }
    function key(k) {
      if (busy || !alive) return;
      if (k == 'del') { SFX.del(); typed = typed.slice(0, -1); return boxTxt(); }
      if (k != 'go') {
        if (typed.length >= 2 || typed == '0') return;
        SFX.key(+k);
        typed += k;
        return boxTxt();
      }
      if (!typed) return say('Type how many cubes, then tap the tick.', 'try');
      const it = p.items[st.i], b = el.querySelector('.cb-box');
      if (+typed !== it.n) {
        st.miss++;
        api.saveState(st);
        api.sfx.wrong();
        say(+typed < it.n ? (it.hid ? `Not ${typed}. Some cubes are hiding. Count again!` : `Not ${typed}. Count again!`) : // W13: flat stacks hide no cube
          `Not ${typed}. Count each cube just once.`, 'try');
        typed = '';
        boxTxt();
        b.classList.remove('no');
        void b.offsetWidth;
        b.classList.add('no');
        return;
      }
      b.classList.add('ok');
      api.sfx.right(st.i + 3);
      el.querySelector('.cb-board').classList.add('got');
      say(`Yes! ${it.n} cubes.`, 'good');
      const last = st.i == N_ - 1;
      st = { i: st.i + 1, miss: st.miss, h: 0 };
      if (last) {
        api.win({ mistakes: st.miss, note: p.items.map((t, n) => `Stack ${n + 1}: ${t.n} cubes`) });
        return;
      }
      api.saveState(st);
      busy = setTimeout(() => { busy = 0; if (alive) { msg = ''; mk = ''; render(); } }, 1200);
    }
    const hw = e => {
      if (!el.isConnected || document.querySelector('.bt-win,.sheet')) return;
      const k = /^\d$/.test(e.key) ? e.key : e.key == 'Backspace' ? 'del' : e.key == 'Enter' ? 'go' : null;
      if (k) { e.preventDefault(); key(k); }
    };
    document.addEventListener('keydown', hw);
    if (st.h) msg = hintText(p.items[st.i], st.h), mk = 'hint';
    render();
    if (p.band == 'B' && st.i == 0 && !st.miss && !st.h) api.say('How many cubes are in the stack?'); // R-01b: band B speaks its first instruction too
    return {
      hint() {
        if (busy || st.i >= N_ || st.h >= 3) return false;
        st.h++;
        api.saveState(st);
        const it = p.items[st.i];
        if (st.h >= 2) {
          const side = el.querySelector('.cb-side'), old = side.querySelector('.cb-layers');
          if (old) old.remove();
          side.insertAdjacentHTML('afterbegin', layersHTML(it));
        }
        say(hintText(it, st.h), 'hint', true);
        return true;
      },
      destroy() { alive = false; clearTimeout(busy); document.removeEventListener('keydown', hw); },
    };
  }

  return { make, solve, mount, fit, fresh, layers, hintText, count, hidden, valid, readable, TIER, tierOf };
})();

BT.reg({
  id: 'cubes', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: CUB.make, mount: CUB.mount, solve: CUB.solve,
});
/* ---------- Brain Teasers: Shape Fit (P3-12; BRAIN_TEASERS.md 5.7, 7, 8) ----------
   Fill a grid region with polyomino pieces (2 to 5 squares each). Puzzles are made at run time by construction: a region is chosen
   (a rectangle on odd levels when the size allows one, otherwise a blob without holes), then cut into connected pieces of the band's
   sizes. The cut is the stored solution, so every puzzle is solvable; any tiling wins (SF.solved checks cells, not pieces).

   BANDS AND LEVELS (section 7, "size: smallest to largest"; SF.PLAN). The region grows with the level inside a band:
     A (PK-K)  2 pieces (levels 1-6), then 3; pieces of 2-4 squares; 4 to 11 squares in all; every piece already lies the right way
               (no turning) and the outline of every piece is drawn in the region.
     B (1-2)   3 pieces, then 4; 3-4 squares each; 9 to 16 squares; pieces come turned, so turning is needed; outlines on levels 1-4.
     C (3-4)   5 pieces, then 6; 3-5 squares; 16 to 28 squares; turning; no outlines.
     D (5-6)   7 pieces, then 8; 3-5 squares; 24 to 36 squares; turning and flipping (some pieces come mirrored); no outlines.
   Puzzle (JSON): {b band, w, h (the grid), reg: [[x, y] region squares], pcs: [{s: [[x, y]] the piece's squares as it lies in the
   solution (moved to 0,0), at: [x, y] where it goes, t: [r, f] how it starts in the tray}], ol: 1 when outlines show, turn, flip}.
   A piece's squares for [r, f]: mirrored left-right when f = 1, then turned r x 90 degrees clockwise, then moved back to 0,0 (SF.xf).

   STATE (api.saveState after every move; SF.fit refuses one that does not belong to the puzzle): {pc: per piece [r, f] (tray) or
   [r, f, x, y] (on the board, whole squares), h: the slot (solution piece) a hint is showing, or -1}.
   SOLVED (SF.solved): every piece on the board, every square of every piece inside the region and no square covered twice. The pieces
   add up to the region, so that is an exact cover, whichever way the child found it.

   INPUT (one svg, touch-action none, pointer events): drag a piece from the tray or the board; on drop it snaps to the nearest whole
   square, preferring a place where it fits (SF.snap). A drop on the tray puts it back. Tap a piece to pick it; tap it again to turn it
   90 degrees (bands B-D); Turn, Flip (band D) and Undo buttons; keys R, F, U. With a piece picked, a tap on the board moves it there
   (tap-then-tap, section 8). A piece that sticks out or lies on another gets an amber dashed ring (never red). No mistakes are counted.
   HINTS (5.7): 1) the outline of one slot glows yellow and its piece is picked; 2) that piece turns (and flips) the slot's way;
   3) it goes in, and a piece lying on that slot goes back to the tray. Tiers 1 and 2 never move a piece.
   The geometry helpers TG.outline (one outline path for a set of squares) and the tangram's colours and look are shared. */
const SF = (() => {
  const PLAN = {
    A: lv => ({ n: lv <= 6 ? 2 : 3, lo: 2, hi: 4, size: 4 + Math.round((lv - 1) * 7 / 11), turn: 0, flip: 0, ol: 1 }),
    B: lv => ({ n: lv <= 6 ? 3 : 4, lo: 3, hi: 4, size: 9 + Math.round((lv - 1) * 7 / 11), turn: 1, flip: 0, ol: lv <= 4 ? 1 : 0 }),
    C: lv => ({ n: lv <= 6 ? 5 : 6, lo: 3, hi: 5, size: 16 + Math.round((lv - 1) * 12 / 11), turn: 1, flip: 0, ol: 0 }),
    D: lv => ({ n: lv <= 6 ? 7 : 8, lo: 3, hi: 5, size: 24 + Math.round((lv - 1) * 12 / 11), turn: 1, flip: 1, ol: 0 }),
  };
  const MAXW = 7; // the grid is at most 7 squares wide and 7 high (44 px squares or more on a phone)
  const COLOUR = ['red', 'blue', 'yellow', 'green', 'pink', 'orange', 'light blue', 'purple'];
  const NB = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const K = (x, y) => x + ',' + y;

  /* ---------- squares ---------- */
  const norm = cs => {
    const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1]));
    return cs.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  };
  // the squares of shape s turned r x 90 degrees clockwise (y down), mirrored first when f = 1, moved back to 0,0
  function xf(s, r, f) {
    let o = s.map(([x, y]) => [f ? -x : x, y]);
    for (let i = 0; i < r; i++) o = o.map(([x, y]) => [-y, x]);
    return norm(o);
  }
  const key = cs => norm(cs).map(c => c.join(',')).join(';');
  const cellsOf = (p, i, e) => xf(p.pcs[i].s, e[0], e[1]).map(([x, y]) => [x + e[2], y + e[3]]);
  const slotCells = (p, s) => p.pcs[s].s.map(([x, y]) => [x + p.pcs[s].at[0], y + p.pcs[s].at[1]]);

  /* ---------- making a puzzle ---------- */
  // a connected blob of n squares inside MAXW x MAXW with no holes, grown from the middle, preferring squares with more neighbours
  function blob(n, rnd) {
    for (let at = 0; at < 60; at++) {
      const c = Math.floor(MAXW / 2), got = new Set([K(c, c)]), list = [[c, c]];
      while (list.length < n) {
        const fr = [];
        for (const [x, y] of list) for (const [dx, dy] of NB) {
          const a = x + dx, b = y + dy;
          if (a < 0 || b < 0 || a >= MAXW || b >= MAXW || got.has(K(a, b)) || fr.some(q => q[0] == a && q[1] == b)) continue;
          const w = NB.filter(([ex, ey]) => got.has(K(a + ex, b + ey))).length;
          fr.push([a, b, w * w + rnd() * 2]);
        }
        fr.sort((p, q) => q[2] - p[2]);
        const pick = fr[Math.floor(rnd() * Math.min(3, fr.length))];
        got.add(K(pick[0], pick[1]));
        list.push([pick[0], pick[1]]);
      }
      if (!holes(list)) return norm(list);
    }
    return null;
  }
  // does a set of squares enclose a hole? (flood the outside of its box, one square wider)
  function holes(cs) {
    const set = new Set(cs.map(c => K(...c))), xs = cs.map(c => c[0]), ys = cs.map(c => c[1]);
    const x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, y0 = Math.min(...ys) - 1, y1 = Math.max(...ys) + 1;
    const seen = new Set([K(x0, y0)]), st = [[x0, y0]];
    while (st.length) {
      const [x, y] = st.pop();
      for (const [dx, dy] of NB) {
        const a = x + dx, b = y + dy;
        if (a < x0 || b < y0 || a > x1 || b > y1 || seen.has(K(a, b)) || set.has(K(a, b))) continue;
        seen.add(K(a, b));
        st.push([a, b]);
      }
    }
    return seen.size + set.size < (x1 - x0 + 1) * (y1 - y0 + 1);
  }
  // the region: a rectangle (odd levels, when one at most MAXW wide with sides 2+ and a ratio of 3 or less fits), else a blob
  function region(n, level, rnd) {
    if (level % 2) {
      const opt = [];
      for (let w = 2; w <= MAXW; w++) if (n % w == 0) { const h = n / w; if (h >= 2 && h <= MAXW && Math.max(w, h) <= 3 * Math.min(w, h)) opt.push([w, h]); }
      if (opt.length) {
        opt.sort((a, b) => Math.abs(a[0] - a[1]) - Math.abs(b[0] - b[1]));
        const [w, h] = opt[Math.min(opt.length - 1, Math.floor(rnd() * Math.min(2, opt.length)))];
        const out = [];
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out.push([x, y]);
        return out;
      }
    }
    return blob(n, rnd);
  }
  const connected = cs => {
    if (!cs.length) return true;
    const set = new Set(cs.map(c => K(...c))), seen = new Set([K(...cs[0])]), st = [cs[0]];
    while (st.length) {
      const [x, y] = st.pop();
      for (const [dx, dy] of NB) { const k = K(x + dx, y + dy); if (set.has(k) && !seen.has(k)) { seen.add(k); st.push([x + dx, y + dy]); } }
    }
    return seen.size == set.size;
  };
  // cut the region into n connected pieces with sizes lo..hi (adding up to the region); the remaining squares stay connected
  function cut(reg, n, lo, hi, rnd) {
    const T = reg.length;
    for (let at = 0; at < 300; at++) {
      const sizes = new Array(n).fill(lo);
      let left = T - n * lo;
      while (left > 0) { const i = Math.floor(rnd() * n); if (sizes[i] < hi) { sizes[i]++; left--; } }
      const free = new Set(reg.map(c => K(...c))), pieces = [];
      const freeN = (x, y) => NB.filter(([dx, dy]) => free.has(K(x + dx, y + dy))).length;
      let ok = true;
      for (let i = 0; i < n && ok; i++) {
        if (i == n - 1) { const rest = [...free].map(k => k.split(',').map(Number)); if (rest.length != sizes[i]) ok = false; else pieces.push(rest); break; }
        const cand = [...free].map(k => k.split(',').map(Number)).map(([x, y]) => [x, y, freeN(x, y) + rnd()]);
        cand.sort((a, b) => a[2] - b[2]);
        const piece = [[cand[0][0], cand[0][1]]];
        free.delete(K(cand[0][0], cand[0][1]));
        while (piece.length < sizes[i]) {
          const fr = [];
          for (const [x, y] of piece) for (const [dx, dy] of NB) {
            const a = x + dx, b = y + dy;
            if (free.has(K(a, b)) && !fr.some(q => q[0] == a && q[1] == b)) fr.push([a, b, freeN(a, b) + rnd() * 1.5]);
          }
          if (!fr.length) { ok = false; break; }
          fr.sort((a, b) => a[2] - b[2]);
          const q = fr[0];
          piece.push([q[0], q[1]]);
          free.delete(K(q[0], q[1]));
        }
        if (ok && !connected([...free].map(k => k.split(',').map(Number)))) ok = false;
        if (ok) pieces.push(piece);
      }
      if (ok && pieces.length == n) return pieces;
    }
    return null;
  }
  // the turns a shape can take that look different (a square piece has one, a bar two, ...)
  function forms(s, flip) {
    const seen = new Set(), out = [];
    for (let f = 0; f < (flip ? 2 : 1); f++) for (let r = 0; r < 4; r++) { const k = key(xf(s, r, f)); if (!seen.has(k)) { seen.add(k); out.push([r, f]); } }
    return out;
  }
  function make(band, level, rnd) {
    const plan = PLAN[band](level);
    for (let at = 0; at < 40; at++) {
      const reg = region(plan.size, level + at, rnd);
      if (!reg) continue;
      const pieces = cut(reg, plan.n, plan.lo, plan.hi, rnd);
      if (!pieces) continue;
      const pcs = pieces.map(cs => {
        const s = norm(cs), at = [Math.min(...cs.map(c => c[0])), Math.min(...cs.map(c => c[1]))];
        let t = [0, 0];
        if (plan.turn) {
          // start turned (and in band D sometimes mirrored) so that it does not already lie the right way, when the shape allows it
          const f = plan.flip && rnd() < 0.5 ? 1 : 0;
          const want = key(s), opts = [0, 1, 2, 3].filter(r => key(xf(s, r, f)) != want);
          t = [opts.length ? opts[Math.floor(rnd() * opts.length)] : Math.floor(rnd() * 4), f];
        }
        return { s, at, t };
      });
      const xs = reg.map(c => c[0]), ys = reg.map(c => c[1]);
      return { b: band, lv: level, w: Math.max(...xs) + 1, h: Math.max(...ys) + 1, reg, pcs, ol: plan.ol, turn: plan.turn, flip: plan.flip };
    }
    throw new Error('shapefit: no puzzle');
  }

  /* ---------- state, checks, snapping ---------- */
  const fresh = p => ({ pc: p.pcs.map(q => [q.t[0], q.t[1]]), h: -1 });
  function fit(p, st) {
    if (!st || typeof st != 'object' || Array.isArray(st) || !Array.isArray(st.pc) || st.pc.length != p.pcs.length) return false;
    for (let i = 0; i < p.pcs.length; i++) {
      const e = st.pc[i], t = p.pcs[i].t;
      if (!Array.isArray(e) || (e.length != 2 && e.length != 4)) return false;
      if (!Number.isInteger(e[0]) || e[0] < 0 || e[0] > 3 || (e[1] !== 0 && e[1] !== 1)) return false;
      if (!p.turn && e[0] != t[0]) return false;
      if (!p.flip && e[1] != t[1]) return false;
      if (e.length == 4 && !(Number.isInteger(e[2]) && Number.isInteger(e[3]) && e[2] >= -5 && e[3] >= -5 && e[2] <= p.w + 5 && e[3] <= p.h + 5)) return false;
    }
    if (!Number.isInteger(st.h) || st.h < -1 || st.h >= p.pcs.length) return false;
    return true;
  }
  const regSet = p => new Set(p.reg.map(c => K(...c)));
  // squares of the other pieces on the board
  function taken(p, st, skip) {
    const out = new Map();
    st.pc.forEach((e, j) => { if (j != skip && e.length == 4) for (const c of cellsOf(p, j, e)) out.set(K(...c), j); });
    return out;
  }
  // does piece i lie at e inside the region, on no other piece?
  function fits(p, st, i, e) {
    const R = regSet(p), T = taken(p, st, i);
    return cellsOf(p, i, e).every(c => R.has(K(...c)) && !T.has(K(...c)));
  }
  function solved(p, st) {
    if (!st.pc.every(e => e.length == 4)) return false;
    const R = regSet(p), seen = new Set();
    for (let i = 0; i < p.pcs.length; i++) for (const c of cellsOf(p, i, st.pc[i])) {
      const k = K(...c);
      if (!R.has(k) || seen.has(k)) return false;
      seen.add(k);
    }
    return seen.size == R.size;
  }
  // where piece i (turn r, flip f) lands when dropped with its corner at (x, y) in squares (not whole numbers):
  // the whole-square places within `tol` squares, a place where it fits first, then the nearest; {x, y, ok}
  function snap(p, st, i, r, f, x, y, tol = 0.8) {
    let best = null;
    for (let a = Math.floor(x - tol); a <= Math.ceil(x + tol); a++) for (let b = Math.floor(y - tol); b <= Math.ceil(y + tol); b++) {
      const d = Math.hypot(a - x, b - y);
      if (d > tol + 1e-9) continue;
      const ok = fits(p, st, i, [r, f, a, b]), s = [ok ? 1 : 0, -d];
      if (!best || s[0] > best.s[0] || (s[0] == best.s[0] && s[1] > best.s[1])) best = { s, x: a, y: b, ok };
    }
    if (!best) { const a = Math.round(x), b = Math.round(y); return { x: a, y: b, ok: fits(p, st, i, [r, f, a, b]) }; }
    return { x: best.x, y: best.y, ok: best.ok };
  }
  // the middle of a piece in squares, and the corner that keeps a turned or flipped piece's middle where it was
  const midOf = cs => [cs.reduce((s, c) => s + c[0] + 0.5, 0) / cs.length, cs.reduce((s, c) => s + c[1] + 0.5, 0) / cs.length];
  function about(p, i, e, r2, f2) {
    const m = midOf(cellsOf(p, i, e)), m2 = midOf(xf(p.pcs[i].s, r2, f2));
    return [Math.round(m[0] - m2[0]), Math.round(m[1] - m2[1])];
  }

  /* ---------- hints ---------- */
  // which slots are filled exactly by some piece, and by which
  function filled(p, st) {
    const by = new Array(p.pcs.length).fill(-1), used = new Set();
    for (let s = 0; s < p.pcs.length; s++) {
      const want = slotCells(p, s).map(c => K(...c)).sort().join('|');
      for (let j = 0; j < p.pcs.length; j++) {
        if (used.has(j) || st.pc[j].length != 4) continue;
        if (cellsOf(p, j, st.pc[j]).map(c => K(...c)).sort().join('|') == want) { by[s] = j; used.add(j); break; }
      }
    }
    return { by, used };
  }
  // the turn [r, f] that makes piece j lie like slot s, keeping what the band cannot change; or null
  function orient(p, st, j, s) {
    const e = st.pc[j], want = key(p.pcs[s].s);
    for (let f = 0; f < 2; f++) for (let r = 0; r < 4; r++) {
      if (!p.turn && r != e[0]) continue;
      if (!p.flip && f != e[1]) continue;
      if (key(xf(p.pcs[j].s, r, f)) == want) return [r, f];
    }
    return null;
  }
  function hintTarget(p, st) {
    const { by, used } = filled(p, st);
    const inTray = j => st.pc[j].length == 2;
    const pieceFor = s => {
      const c = p.pcs.map((q, j) => j).filter(j => !used.has(j) && orient(p, st, j, s));
      const pref = [s].concat(c.filter(inTray), c);
      return pref.find(j => c.includes(j)) != null ? pref.find(j => c.includes(j)) : -1;
    };
    if (st.h >= 0 && by[st.h] < 0 && pieceFor(st.h) >= 0) return { s: st.h, i: pieceFor(st.h) };
    const order = p.pcs.map((q, s) => s).sort((a, b) => p.pcs[b].s.length - p.pcs[a].s.length || a - b);
    const open = order.filter(s => by[s] < 0 && pieceFor(s) >= 0);
    if (!open.length) return null;
    const s = open.find(x => inTray(pieceFor(x))) != null ? open.find(x => inTray(pieceFor(x))) : open[0];
    return { s, i: pieceFor(s) };
  }
  function hint(p, st, tier) {
    const tg = hintTarget(p, st);
    if (!tg) return null;
    const n = JSON.parse(JSON.stringify(st)), { s, i } = tg, e = n.pc[i], o = orient(p, st, i, s), back = [];
    n.h = s;
    if (tier == 2) {
      if (e.length == 2) n.pc[i] = [o[0], o[1]];
      else { const [x, y] = about(p, i, e, o[0], o[1]); n.pc[i] = [o[0], o[1], x, y]; }
    } else if (tier >= 3) {
      const sc = slotCells(p, s), at = [Math.min(...sc.map(c => c[0])), Math.min(...sc.map(c => c[1]))];
      n.pc[i] = [o[0], o[1], at[0], at[1]];
      n.h = -1;
      const want = new Set(sc.map(c => K(...c)));
      n.pc.forEach((q, j) => {
        if (j == i || q.length != 4) return;
        if (cellsOf(p, j, q).some(c => want.has(K(...c)))) { n.pc[j] = [q[0], q[1]]; back.push(j); }
      });
    }
    return { st: n, s, i, tier, back };
  }
  // the moves that win (tests and the smoke bot): every piece to its own slot, the way it lies there: [i, r, f, x, y]
  const solve = p => p.pcs.map((q, i) => [i, 0, 0, q.at[0], q.at[1]]);

  return { PLAN, MAXW, COLOUR, norm, xf, key, cellsOf, slotCells, blob, holes, region, connected, cut, forms, make, fresh, fit, fits, solved,
    snap, midOf, about, filled, orient, hintTarget, hint, solve, cur: null };
})();

/* ---------- the screen ---------- */
SF.mount = function (el, p, api) {
  const band = p.b || api.band, n = p.pcs.length, all = p.pcs.map((q, i) => i), timers = new Set();
  const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); return t; };
  let st = api.loadState();
  if (!SF.fit(p, st)) st = SF.fresh(p);
  let sel = -1, drag = null, done = false, msg = '', undo = [], z = all.slice(), tip = -1;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const intro = band == 'A' ? 'Drag the pieces into the shape. Each one has its own place.'
    : `Fill the shape with all ${n} pieces. Drag them in. Tap a piece, then tap it again to turn it.` + (p.flip ? ' Flip turns it over.' : '');

  el.innerHTML = `<div class="sf tg sf-${band}"><div class="tg-say">${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'tg-spk' })}` +
    `<p class="tg-msg" aria-live="polite"></p></div><div class="tg-main"><svg class="tg-svg sf-svg" role="img" aria-label="Shape Fit: fill the shape"></svg></div>` +
    `<div class="tg-ctl">${UI.btn('Turn', { icon: 'rotate', cls: 'tg-turn' })}${UI.btn('Flip', { icon: 'flip', cls: 'tg-flip' })}` +
    `${UI.btn('Undo', { icon: 'undo', cls: 'tg-undo' })}</div></div>`;
  const root = el.querySelector('.sf'), svg = root.querySelector('.sf-svg'), main = root.querySelector('.tg-main');
  const say_ = root.querySelector('.tg-say'), ctl = root.querySelector('.tg-ctl'), msgEl = root.querySelector('.tg-msg');
  const bTurn = root.querySelector('.tg-turn'), bFlip = root.querySelector('.tg-flip'), bUndo = root.querySelector('.tg-undo');
  if (!p.turn) bTurn.hidden = true;
  const side = document.createElement('div');
  side.className = 'tg-side';
  root.append(side);
  function tell(text, kind, speak) {
    msg = text;
    msgEl.textContent = text;
    msgEl.className = 'tg-msg' + (kind ? ' ' + kind : '');
    if (speak) api.say(text);
  }
  root.querySelector('.tg-spk').onclick = () => { try { say(msg); } catch (e) {} };

  /* ---------- svg layers ---------- */
  const mk = (tag, cls, parent) => { const e = document.createElementNS(SVGNS, tag); if (cls) e.setAttribute('class', cls); if (parent) parent.append(e); return e; };
  const gBoard = mk('rect', 'tg-board', svg), gTray = mk('rect', 'tg-tray', svg);
  const regEl = mk('path', 'sf-reg', svg), gridEl = mk('path', 'sf-grid', svg), edgeEl = mk('path', 'sf-edge', svg);
  const gOl = mk('g', 'sf-ols', svg), hintEl = mk('path', 'tg-hl', svg), gPcs = mk('g', 'tg-pcs', svg);
  const PE = all.map(i => {
    const g = mk('g', `tg-pc sf-pc sf-c${i % 8}`, gPcs), a = mk('g', 'tg-pa', g);
    g.dataset.i = i;
    g.style.setProperty('--d', i * 60 + 'ms');
    return { g, sh: mk('path', 'tg-sh', a), ld: mk('path', 'tg-ld', a), bs: mk('path', 'tg-bs', a), hi: mk('path', 'tg-hi', a), rg: mk('path', 'tg-rg', a) };
  });

  /* ---------- layout (the tangram's: board on top or left, tray below or right) ---------- */
  let W = 300, Hh = 300, u = 40, ox = 0, oy = 0, board = null, tray = null, ut = 20, cells = {}, lastW = 0, lastH = 0;
  const loopD = (cs, f) => TG.outline(cs.map(([x, y]) => [[x, y], [x + 1, y], [x + 1, y + 1], [x, y + 1]]))
    .map(l => 'M' + l.map(q => f(q).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('');
  function arrange(land) {
    if (land) { root.append(main, side); side.append(say_, ctl); } else root.append(say_, main, ctl);
    root.classList.toggle('land', land);
  }
  const box = cs => [Math.max(...cs.map(c => c[0])) + 1, Math.max(...cs.map(c => c[1])) + 1];
  function packTray(s) {
    const out = {}, rows = [];
    let row = { w: 0, h: 0, items: [] };
    const hOf = i => box(SF.xf(p.pcs[i].s, st.pc[i][0], st.pc[i][1]))[1];
    for (const i of all.filter(j => st.pc[j].length == 2).sort((a, b) => hOf(b) - hOf(a) || a - b)) { // tallest first: rows waste less
      const b = box(SF.xf(p.pcs[i].s, st.pc[i][0], st.pc[i][1])), cw = Math.max(56, Math.ceil(b[0] * s + 14)), ch = Math.max(56, Math.ceil(b[1] * s + 14));
      if (row.items.length && row.w + cw > tray.w - 12) { rows.push(row); row = { w: 0, h: 0, items: [] }; }
      row.items.push([i, cw]);
      row.w += cw;
      row.h = Math.max(row.h, ch);
    }
    rows.push(row);
    const th = rows.reduce((a, r) => a + r.h, 0);
    let y = tray.y + (tray.h - th) / 2;
    for (const r of rows) {
      let x = tray.x + (tray.w - r.w) / 2;
      for (const [i, c] of r.items) { out[i] = { x, y, w: c, h: r.h, cx: x + c / 2, cy: y + r.h / 2 }; x += c; }
      y += r.h;
    }
    return { fits: th <= tray.h - 8 && rows.every(r => r.w <= tray.w - 12 + 1e-6), cells: out };
  }
  function packAll() {
    let lo = 6, hi = Math.max(6, u);
    if (packTray(hi).fits) lo = hi;
    else for (let it = 0; it < 16; it++) { const m = (lo + hi) / 2; if (packTray(m).fits) lo = m; else hi = m; }
    ut = lo;
    cells = packTray(ut).cells;
  }
  function layout() {
    if (!el.isConnected) return;
    const ps = getComputedStyle(el);
    const aw = el.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    const ah = el.clientHeight - parseFloat(ps.paddingTop) - parseFloat(ps.paddingBottom);
    lastW = el.clientWidth; lastH = el.clientHeight;
    const land = aw > ah * 1.15 && aw >= 640, gap = 10, pad = 14, few = n <= 3;
    arrange(land);
    if (land) { W = Math.floor(aw - side.offsetWidth - 16); Hh = Math.floor(ah); }
    else { W = Math.floor(aw); Hh = Math.floor(ah - say_.offsetHeight - ctl.offsetHeight - 2 * gap); }
    W = Math.max(240, W); Hh = Math.max(240, Hh);
    if (land) {
      const need = Math.ceil(p.w * (Hh - 2 * pad) / p.h + 2 * pad), tw = Math.max(Math.round(W * (few ? 0.28 : 0.38)), W - gap - need);
      board = { x: 0, y: 0, w: W - tw - gap, h: Hh };
      tray = { x: W - tw, y: 0, w: tw, h: Hh };
    } else {
      const need = Math.ceil(p.h * (W - 2 * pad) / p.w + 2 * pad), th = Math.min(Math.round(Hh * 0.5), Math.max(Math.round(Hh * (few ? 0.28 : n >= 6 ? 0.4 : 0.36)), Hh - gap - need));
      board = { x: 0, y: 0, w: W, h: Hh - th - gap };
      tray = { x: 0, y: Hh - th, w: W, h: th };
    }
    u = Math.min((board.w - 2 * pad) / p.w, (board.h - 2 * pad) / p.h, 80);
    ox = board.x + (board.w - p.w * u) / 2;
    oy = board.y + (board.h - p.h * u) / 2;
    svg.setAttribute('width', W);
    svg.setAttribute('height', Hh);
    svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
    const rr = (e, r) => { e.setAttribute('x', r.x + 2); e.setAttribute('y', r.y + 2); e.setAttribute('width', r.w - 4); e.setAttribute('height', r.h - 4); e.setAttribute('rx', 20); };
    rr(gBoard, board);
    rr(gTray, tray);
    const d = loopD(p.reg, px);
    regEl.setAttribute('d', d);
    edgeEl.setAttribute('d', d);
    gridEl.setAttribute('d', p.reg.map(([x, y]) => { const a = px([x, y]); return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}h${u.toFixed(1)}v${u.toFixed(1)}h${(-u).toFixed(1)}Z`; }).join(''));
    gOl.innerHTML = '';
    if (p.ol) for (const i of all) { const e = mk('path', 'sf-ol', gOl); e.setAttribute('d', loopD(SF.slotCells(p, i), px)); }
    draw();
  }
  const px = q => [ox + q[0] * u, oy + q[1] * u];
  const unit = (x, y) => [(x - ox) / u, (y - oy) / u];

  /* ---------- drawing ---------- */
  // the piece's squares in px space: on the board, in its tray cell, or lifted under the finger (board size)
  function placePx(i) {
    const e = st.pc[i], sh = SF.xf(p.pcs[i].s, e[0], e[1]);
    if (drag && drag.i == i && drag.moved) {
      const m = SF.midOf(sh);
      return { cs: sh, f: q => [drag.x + drag.gx + (q[0] - m[0]) * u, drag.y + drag.gy + (q[1] - m[1]) * u], s: u };
    }
    if (e.length == 4) return { cs: sh.map(([x, y]) => [x + e[2], y + e[3]]), f: px, s: u };
    const b = box(sh), c = cells[i];
    return { cs: sh, f: q => [c.cx + (q[0] - b[0] / 2) * ut, c.cy + (q[1] - b[1] / 2) * ut], s: ut };
  }
  // the light edges of a piece: the sides facing up or left, a little inside
  function litD(cs, f, s) {
    const set = new Set(cs.map(c => c[0] + ',' + c[1])), ins = Math.max(2, s * 0.08);
    let d = '';
    for (const [x, y] of cs) {
      if (!set.has(x + ',' + (y - 1))) { const a = f([x, y]), b = f([x + 1, y]); d += `M${(a[0] + ins).toFixed(1)} ${(a[1] + ins).toFixed(1)}H${(b[0] - ins).toFixed(1)}`; }
      if (!set.has((x - 1) + ',' + y)) { const a = f([x, y]), b = f([x, y + 1]); d += `M${(a[0] + ins).toFixed(1)} ${(a[1] + ins).toFixed(1)}V${(b[1] - ins).toFixed(1)}`; }
    }
    return d;
  }
  function drawPiece(i, bad) {
    const E = PE[i], P = placePx(i), lifted = drag && drag.i == i && drag.moved, inTray = st.pc[i].length == 2 && !lifted;
    const lw = Math.max(2, Math.min(5, P.s * 0.07));
    const d = loopD(P.cs, P.f);
    E.bs.setAttribute('d', d);
    E.rg.setAttribute('d', d);
    E.ld.setAttribute('d', loopD(P.cs, q => { const a = P.f(q); return [a[0], a[1] + lw]; }));
    E.sh.setAttribute('d', loopD(P.cs, q => { const a = P.f(q); return [a[0] + 7, a[1] + 10]; }));
    E.hi.setAttribute('d', litD(P.cs, P.f, P.s));
    E.g.classList.toggle('lift', !!lifted);
    E.g.classList.toggle('sel', i == sel);
    E.g.classList.toggle('bad', !!bad);
    E.g.classList.toggle('tip', i == tip);
    E.g.classList.toggle('intray', inTray);
  }
  function draw() {
    if (!board) return;
    packAll();
    const busy = drag && drag.moved;
    for (const i of all) drawPiece(i, !busy && !done && st.pc[i].length == 4 && !SF.fits(p, st, i, st.pc[i]));
    for (const i of z) gPcs.append(PE[i].g);
    if (sel >= 0) gPcs.append(PE[sel].g);
    if (drag && drag.moved) gPcs.append(PE[drag.i].g);
    if (st.h >= 0 && !done) { hintEl.setAttribute('d', loopD(SF.slotCells(p, st.h), px)); hintEl.style.display = ''; }
    else hintEl.style.display = 'none';
    bTurn.disabled = sel < 0 || done;
    bFlip.hidden = !(p.flip && sel >= 0);
    bUndo.disabled = !undo.length || done;
  }

  /* ---------- moves ---------- */
  const store = () => api.saveState(st);
  const remember = () => { undo.push(JSON.stringify(st)); if (undo.length > 40) undo.shift(); };
  const toTop = i => { z = z.filter(j => j != i); z.push(i); };
  const nameOf = i => `${SF.COLOUR[i % 8]} piece`;
  function after(i, res) {
    tip = -1;
    if (SF.solved(p, st)) return finish();
    if (res && st.pc[i].length == 4) {
      if (!res.ok) tell(`The ${nameOf(i)} sticks out or lies on another piece. Move it or turn it.`, 'try');
      else {
        api.sfx.pop(2);
        const left = all.filter(j => st.pc[j].length == 2).length;
        tell(left ? `Good! ${left} more ${left == 1 ? 'piece' : 'pieces'} to go.` : 'All the pieces are out. Fix the ones that do not fit.', '');
      }
    }
  }
  function place(i, r, f, x, y) {
    const res = SF.snap(p, st, i, r, f, x, y);
    st.pc[i] = [r, f, res.x, res.y];
    if (st.h >= 0 && SF.filled(p, st).by[st.h] >= 0) st.h = -1;
    toTop(i);
    return res;
  }
  function turn(i, flip) {
    if (done || i < 0) return;
    if (flip ? !p.flip : !p.turn) return;
    remember();
    const e = st.pc[i], r2 = flip ? e[0] : (e[0] + 1) % 4, f2 = flip ? 1 - e[1] : e[1];
    // flipping a turned piece over (left-right on the screen) is the mirrored piece turned the other way
    const R = flip ? (4 - e[0]) % 4 : r2;
    api.sfx.click();
    let res = null;
    if (e.length == 2) st.pc[i] = [R, f2];
    else { const [x, y] = SF.about(p, i, e, R, f2); res = place(i, R, f2, x, y); }
    sel = i;
    if (!res) tell(flip ? 'Flipped over.' : 'Turned. Tap again to keep turning.', '');
    after(i, res);
    store();
    draw();
  }
  function moveTo(i, cx, cy) { // the piece's middle to (cx, cy) in px
    if (done) return;
    remember();
    const e = st.pc[i], sh = SF.xf(p.pcs[i].s, e[0], e[1]), m = SF.midOf(sh);
    const qx = Math.max(board.x + 4, Math.min(board.x + board.w - 4, cx)), qy = Math.max(board.y + 4, Math.min(board.y + board.h - 4, cy));
    const [ux, uy] = unit(qx, qy);
    const res = place(i, e[0], e[1], ux - m[0], uy - m[1]);
    after(i, res);
    store();
  }
  function toTray(i) {
    remember();
    st.pc[i] = [st.pc[i][0], st.pc[i][1]];
    tell('Back in the tray.', '');
    store();
  }
  function finish() {
    done = true;
    sel = -1;
    st.h = -1;
    root.classList.add('won');
    api.sfx.chime();
    tell('You filled the whole shape!', 'good', true);
    store();
    draw();
    api.win({ mistakes: 0 });
  }

  /* ---------- pointer input ---------- */
  function hit(x, y) {
    const order = z.slice().reverse();
    if (sel >= 0) order.unshift(sel);
    for (const i of order) { // board pieces first, the top one first, with a margin of 10 px
      const e = st.pc[i];
      if (e.length != 4) continue;
      const [ux, uy] = unit(x, y), m = 10 / u;
      if (SF.cellsOf(p, i, e).some(([a, b]) => ux >= a - m && ux <= a + 1 + m && uy >= b - m && uy <= b + 1 + m)) return i;
    }
    for (const i of all) { const c = cells[i]; if (c && st.pc[i].length == 2 && x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) return i; }
    return -1;
  }
  const pos = e => { const r = svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const inRect = (r, x, y) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  const midPx = i => { const P = placePx(i), m = SF.midOf(P.cs); return P.f(m); };
  svg.addEventListener('pointerdown', e => {
    if (done || drag) return;
    e.preventDefault();
    try { svg.setPointerCapture(e.pointerId); } catch (er) {}
    const [x, y] = pos(e), i = hit(x, y);
    let gx = 0, gy = 0;
    if (i >= 0 && st.pc[i].length == 4) { const c = midPx(i); gx = c[0] - x; gy = c[1] - y; }
    drag = { id: e.pointerId, i, sx: x, sy: y, x, y, gx, gy, moved: false };
  });
  svg.addEventListener('pointermove', e => {
    if (!drag || e.pointerId != drag.id) return;
    const [x, y] = pos(e);
    drag.x = x; drag.y = y;
    if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) > 7 && drag.i >= 0) {
      drag.moved = true;
      sel = drag.i;
      tip = -1;
      api.sfx.click();
    }
    if (drag.moved) { drawPiece(drag.i, false); gPcs.append(PE[drag.i].g); }
  });
  const up = e => {
    if (!drag || e.pointerId != drag.id) return;
    const d = drag, [x, y] = pos(e);
    drag = null;
    if (e.type == 'pointercancel') { draw(); return; }
    if (d.moved) {
      if (inRect(tray, x, y) && !inRect(board, x, y)) toTray(d.i);
      else moveTo(d.i, x + d.gx, y + d.gy);
    } else if (d.i >= 0) {
      if (sel == d.i && p.turn) return turn(d.i, false);
      sel = d.i;
      api.sfx.click();
      tell(`The ${nameOf(d.i)}. Drag it` + (p.turn ? ', tap it again to turn it,' : '') + ' or tap where it should go.', '');
    } else if (sel >= 0 && inRect(board, x, y)) moveTo(sel, x, y);
    else sel = -1;
    draw();
  };
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  bTurn.onclick = () => turn(sel, false);
  bFlip.onclick = () => turn(sel, true);
  bUndo.onclick = () => {
    if (!undo.length || done) return;
    st = JSON.parse(undo.pop());
    api.sfx.del();
    tell('Undone.', '');
    store();
    draw();
  };
  const keyd = e => {
    if (!svg.isConnected || $('.ovl') || done || /^(INPUT|TEXTAREA)$/.test((e.target && e.target.tagName) || '')) return;
    const k = (e.key || '').toLowerCase();
    if (k == 'r') turn(sel, false);
    else if (k == 'f') turn(sel, true);
    else if (k == 'u') bUndo.onclick();
  };
  document.addEventListener('keydown', keyd);
  let rz = 0;
  const onResize = () => { clearTimeout(rz); rz = setTimeout(() => { if (el.clientWidth != lastW || el.clientHeight != lastH) layout(); }, 120); };
  window.addEventListener('resize', onResize);

  /* ---------- hints ---------- */
  function hintNow(tier) {
    if (done) return false;
    const h = SF.hint(p, st, tier);
    if (!h) return false;
    remember();
    st = h.st;
    const nm = nameOf(h.i);
    if (tier == 1) {
      sel = h.i; tip = h.i;
      tell(`See the yellow outline? The ${nm} goes there.`, 'hint', true);
    } else if (tier == 2) {
      sel = h.i; tip = h.i;
      tell(`The ${nm} is turned the right way now. Drag it into the yellow outline.`, 'hint', true);
    } else {
      sel = -1; tip = -1;
      toTop(h.i);
      tell(`Here is where the ${nm} goes.` + (h.back.length ? ' A piece in its way went back to the tray.' : ''), 'hint', true);
      if (SF.solved(p, st)) { store(); finish(); return true; }
    }
    store();
    draw();
    return true;
  }

  /* ---------- start ---------- */
  const fresh_ = all.every(i => st.pc[i].length == 2);
  tell(fresh_ ? intro : 'Keep going! Drag the pieces into the shape.', '', fresh_ && (band == 'A' || band == 'B')); // R-01b: band B speaks its first instruction too
  layout();
  later(layout, 60);
  const inst = {
    hint: hintNow,
    destroy() {
      timers.forEach(clearTimeout);
      timers.clear();
      clearTimeout(rz);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', keyd);
      if (SF.cur && SF.cur.inst === inst) SF.cur = null;
    },
  };
  // for the smoke bot and the screenshots
  SF.cur = {
    inst, p, st: () => st, sel: () => sel, u: () => u, ut: () => ut,
    page(q) { const r = svg.getBoundingClientRect(), a = px(q); return { x: r.left + a[0], y: r.top + a[1] }; },
    at(i) { const r = svg.getBoundingClientRect(), a = midPx(i); return { x: r.left + a[0], y: r.top + a[1] }; },
    cell: i => cells[i] && { w: cells[i].w, h: cells[i].h },
  };
  return inst;
};

BT.reg({
  id: 'fit', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: (band, level, rnd) => SF.make(band, level, rnd),
  mount: (el, p, api) => SF.mount(el, p, api),
  solve: p => SF.solve(p),
});
/* ---------- Brain Teasers: Turn It (P3-16; BRAIN_TEASERS.md 5.11, 7) ----------
   One registered type, `rotate`, bands A B C D. A puzzle is a few shapes made of squares (polyominoes); for each one the child taps
   the choice that is the same shape turned.
     A (PK-K)  "Which shadow matches?": the shape in colour and 3 dark shadows, one of them its own. 4 squares, 5 from level 9; the
               shadow is not turned on levels 1-6 and turned from level 7. The wrong shadows are other shapes. The question is spoken.
     B (1-2)   2D turn: 4 choices, one the shape turned (a quarter, half or three-quarter turn), three with one square moved;
               never a mirror image as a wrong choice (checked, R-01b).
               4 squares on levels 1-4, 5 after.
     C (3-4)   turn vs mirror: the shape is chiral (its mirror image cannot be turned to match it), the choices are the shape turned,
               its mirror image (turned too) and two with one square moved. 5 squares, 6 from level 7.
     D (5-6)   harder shapes: 6 squares, 7 from level 7; the choices are the shape turned, its mirror image, one with a square moved and
               that one's mirror image.
   Exactly one choice is the shape turned, checked in make() by comparing canonical forms over the 4 turns (and over all 8 turns
   and flips for "another shape"); tools/test.js checks it again with its own transforms.
   All the pieces of an item are one colour, so colour never tells the answer; every choice is drawn at the same square size.
   Play: tap a choice. A wrong one turns amber, stays out and counts one mistake (allow 1); the line says so gently, and says when
   the tapped one was the mirror image. The right one turns green and the next shape comes.
   Hints (per shape; the frame counts tiers): 1 a nudge in words; 2 shows the shape in all four turns next to it (A: takes one wrong
   shadow away); 3 takes away two wrong choices (A: the other one). After that the shape has no more hints.
   State (api.saveState): {i item, miss, h hint tier of this item, x wrong taps, g choices a hint took away}; ROT.fit checks it. */
const ROT = (() => {
  /* ---------- polyominoes: a list of [row, col] squares ---------- */
  const norm = cs => {
    const r0 = Math.min(...cs.map(c => c[0])), c0 = Math.min(...cs.map(c => c[1]));
    return cs.map(([r, c]) => [r - r0, c - c0]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  };
  const key = cs => norm(cs).map(c => c.join(',')).join(' ');
  const turn = (cs, k) => { let o = cs; for (let i = 0; i < (k & 3); i++) o = o.map(([r, c]) => [c, -r]); return norm(o); }; // a quarter turn clockwise
  const flip = cs => norm(cs.map(([r, c]) => [r, -c])); // left-right mirror
  const canonR = cs => [0, 1, 2, 3].map(k => key(turn(cs, k))).sort()[0];
  const canonF = cs => [canonR(cs), canonR(flip(cs))].sort()[0];
  const chiral = cs => canonR(cs) !== canonR(flip(cs));
  const dims = cs => { const n = norm(cs); return [Math.max(...n.map(c => c[0])) + 1, Math.max(...n.map(c => c[1])) + 1]; };
  const NB = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const has = (cs, r, c) => cs.some(q => q[0] == r && q[1] == c);
  function connected(cs) {
    if (!cs.length) return false;
    const seen = [cs[0]], todo = [cs[0]];
    while (todo.length) {
      const [r, c] = todo.pop();
      for (const [dr, dc] of NB) {
        const q = cs.find(o => o[0] == r + dr && o[1] == c + dc);
        if (q && !seen.includes(q)) { seen.push(q); todo.push(q); }
      }
    }
    return seen.length == cs.length;
  }
  // a random shape of n squares that fits in a box of side most
  function grow(rnd, n, most) {
    for (let t = 0; t < 200; t++) {
      const cs = [[0, 0]];
      while (cs.length < n) {
        const [r, c] = cs[Math.floor(rnd() * cs.length)], [dr, dc] = NB[Math.floor(rnd() * 4)];
        if (!has(cs, r + dr, c + dc)) cs.push([r + dr, c + dc]);
      }
      const d = dims(cs);
      if (Math.max(...d) <= most) return norm(cs);
    }
    return null;
  }
  // the shape with one square moved: it is still one piece, has the same size, and is a different shape (not turned, not flipped)
  function moved(rnd, cs, most, avoid) {
    for (let t = 0; t < 80; t++) {
      const i = Math.floor(rnd() * cs.length), rest = cs.filter((_, j) => j != i);
      if (!connected(rest)) continue;
      const free = [];
      for (const [r, c] of rest) for (const [dr, dc] of NB) {
        const q = [r + dr, c + dc];
        if (!has(rest, ...q) && !(q[0] == cs[i][0] && q[1] == cs[i][1]) && !has(free, ...q)) free.push(q);
      }
      const o = norm(rest.concat([free[Math.floor(rnd() * free.length)]]));
      if (Math.max(...dims(o)) > most || avoid.includes(canonF(o))) continue;
      return o;
    }
    return null;
  }

  /* ---------- make ---------- */
  // per band: items, choices, squares on levels 1-6 / 7-12 (A: 1-8 / 9-12, B: 1-4 / 5-12), the largest box side
  const BAND = {
    A: { items: 3, n: L => L <= 8 ? 4 : 5, most: 3 },
    B: { items: 4, n: L => L <= 4 ? 4 : 5, most: 4 },
    C: { items: 4, n: L => L <= 6 ? 5 : 6, most: 4 },
    D: { items: 4, n: L => L <= 6 ? 6 : 7, most: 4 },
  };
  const shuffle = (a, rnd) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // one item: {t target, ch [{s squares, k kind: r right, f mirror image, m one square moved}], a answer index, turn}
  function item(rnd, band, L, used) {
    const B = BAND[band], n = B.n(L);
    for (let t = 0; t < 300; t++) {
      const s = grow(rnd, n, B.most);
      if (!s || used.slice(-2).includes(canonF(s))) continue; // not the shape of the last two items
      if (band != 'A' && band != 'B' && !chiral(s)) continue;
      // the right answer is turned so that it looks different from the shape (band A, levels 1-6: not turned)
      const ks = band == 'A' && L <= 6 ? [0] : [1, 2, 3].filter(k => key(turn(s, k)) !== key(s));
      if (!ks.length) continue;
      const k = ks[Math.floor(rnd() * ks.length)], ch = [{ s: turn(s, k), k: 'r' }];
      const avoid = [canonF(s)];
      if (band == 'A') {
        // other shapes of the same size as shadows
        for (let j = 0; j < 2; j++) {
          let o = null;
          for (let u = 0; u < 60 && !o; u++) { const g = grow(rnd, n, B.most); if (g && !avoid.includes(canonF(g))) o = g; }
          if (!o) break;
          avoid.push(canonF(o));
          ch.push({ s: L <= 6 ? o : turn(o, Math.floor(rnd() * 4)), k: 'm' });
        }
      } else {
        if (band != 'B') ch.push({ s: turn(flip(s), Math.floor(rnd() * 4)), k: 'f' });
        const want = band == 'B' ? 3 : 2;
        let m1 = null;
        for (let g = 0; g < 40 && ch.length < 1 + (band == 'B' ? 0 : 1) + want; g++) {
          if (band == 'D' && m1) { ch.push({ s: turn(flip(m1), Math.floor(rnd() * 4)), k: 'm' }); break; }
          const o = moved(rnd, s, B.most, avoid);
          if (!o) break;
          // D: the moved shape and its mirror image are both choices, so the moved shape must be chiral too
          if (band == 'D' && !chiral(o)) continue;
          avoid.push(canonF(o));
          m1 = o;
          ch.push({ s: turn(o, Math.floor(rnd() * 4)), k: 'm' });
        }
      }
      if (ch.length !== (band == 'A' ? 3 : 4)) continue;
      // exactly one choice is the shape turned (A, levels 1-6: exactly one is the very same shadow), and no two choices look the same
      const cr = canonR(s), same = ch.filter(c => band == 'A' && L <= 6 ? key(c.s) == key(s) : canonR(c.s) == cr);
      if (same.length !== 1 || same[0].k !== 'r') continue;
      // R-01b: band B never has a mirror image among the wrong choices (mirror images are taught in band C). The moved-square
      // choices already avoid the shape's mirror image (avoid holds canonF); this says it outright. Achiral shapes look the same
      // turned and mirrored, so for them the right answer is also a mirror image, and nothing is wrong with that.
      if (band == 'B' && ch.some(c => c.k != 'r' && canonR(c.s) == canonR(flip(s)))) continue;
      if (new Set(ch.map(c => key(c.s))).size !== ch.length) continue;
      shuffle(ch, rnd);
      return { t: s, ch, a: ch.findIndex(c => c.k == 'r'), turn: k };
    }
    return null;
  }
  function make(band, level, rnd) {
    const L = Math.max(1, Math.min(12, level | 0 || 1)), items = [], used = [];
    for (let i = 0; i < BAND[band].items; i++) {
      const it = item(rnd, band, L, used);
      used.push(canonF(it.t));
      it.c = Math.floor(rnd() * 5);
      items.push(it);
    }
    for (let i = 1; i < items.length; i++) if (items[i].c == items[i - 1].c) items[i].c = (items[i].c + 1) % 5;
    return { band, level: L, shadow: band == 'A', items };
  }
  const solve = p => p.items.map(it => it.a);
  const fresh = () => ({ i: 0, miss: 0, h: 0, x: [], g: [] });
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const n = p.items.length, int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (!int(s.i, 0, n - 1) || !int(s.miss, 0, 999) || !int(s.h, 0, 3) || !Array.isArray(s.x) || !Array.isArray(s.g)) return false;
    const it = p.items[s.i], all = s.x.concat(s.g);
    if (!all.every(c => int(c, 0, it.ch.length - 1) && c !== it.a) || new Set(all).size !== all.length) return false;
    return all.length <= it.ch.length - 1;
  }
  const ASK = { A: 'Which shadow matches the shape?', B: 'Which one is the same shape, turned?', C: 'Which one is the same shape, turned?', D: 'Which one is the same shape, turned?' };
  const HINT1 = {
    A: 'Look at the bumps and corners of the shape. The right shadow has the same ones.',
    B: 'Turn the shape in your head. Watch where its corner goes.',
    C: 'One choice is the shape flipped, like in a mirror. Turning can never make that one.',
    D: 'Two choices are flipped, like in a mirror. Turn the shape in your head and check every square.',
  };
  function hintText(p, it, t) {
    if (t == 1) return HINT1[p.band];
    if (t == 2) return p.shadow ? 'One shadow is gone. Look at the two that are left.' : 'The shape in all four turns. Find one below.';
    return p.shadow ? 'Only one shadow is left. That is the one!' : 'Two wrong ones are gone. Which one is left?';
  }
  // hint 2 (shadows) or 3: which choices it takes away (wrong ones still in play: one for shadows, else two)
  function takeFor(p, it, s, t) {
    const left = it.ch.map((_, c) => c).filter(c => c !== it.a && !s.x.includes(c) && !s.g.includes(c));
    if (p.shadow) return t >= 2 ? left.slice(0, 1) : [];
    return t >= 3 ? left.slice(0, 2) : [];
  }

  /* ---------- drawing ---------- */
  const f1 = v => Math.round(v * 10) / 10;
  // a piece in a 100 x 100 box at square size u, centred; the light comes from the top left
  function piece(cs, u, cls, look) {
    const [h, w] = dims(cs), ox = (100 - w * u) / 2, oy = (100 - h * u) / 2;
    const at = (r, c) => [f1(ox + c * u), f1(oy + r * u)];
    if (look == 'shadow') {
      // a dark flat shadow: the squares merge into one silhouette
      return `<g class="ro-sh">${cs.map(([r, c]) => { const [x, y] = at(r, c); return `<rect x="${x - 0.5}" y="${y - 0.5}" width="${f1(u + 1)}" height="${f1(u + 1)}"/>`; }).join('')}</g>`;
    }
    const q = f1(u * 0.14), b = f1(u * 0.84), gl = f1(u * 0.24);
    let s = `<g class="${cls}"><g class="ro-lg">`;
    s += cs.map(([r, c]) => { const [x, y] = at(r, c); return `<rect x="${f1(x + u * 0.06)}" y="${f1(y + u * 0.1)}" width="${f1(u)}" height="${f1(u)}" rx="${q}"/>`; }).join('');
    s += '</g>';
    for (const [r, c] of cs) {
      const [x, y] = at(r, c);
      s += `<rect class="ro-sd" x="${x}" y="${y}" width="${f1(u)}" height="${f1(u)}" rx="${q}"/>` +
        `<rect class="ro-bs" x="${f1(x + u * 0.04)}" y="${f1(y + u * 0.04)}" width="${b}" height="${b}" rx="${q}"/>` +
        `<path class="ro-gl" d="M${f1(x + u * 0.2)} ${f1(y + u * 0.2)}H${f1(x + u * 0.2 + gl)}"/>`;
    }
    return s + '</g>';
  }
  const tile = (cs, u, c, look, label) => `<svg class="ro-t" viewBox="0 0 100 100" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>` +
    piece(cs, u, 'ro-c' + c, look) + '</svg>';
  // the square size for an item: every piece of it (target, turns, choices) at the same size
  const unit = it => 92 / Math.max(...[it.t].concat(it.ch.map(c => c.s)).map(s => Math.max(...dims(s))), 3);

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh();
    let busy = 0, alive = true, msg = '', mk = '';
    const N = p.items.length;
    const say = (t, kind, speak) => {
      msg = t;
      mk = kind || '';
      const m = el.querySelector('.ro-msg');
      if (m) { m.textContent = t; m.className = 'ro-msg' + (mk ? ' ' + mk : ''); }
      if (speak) api.say(t);
    };
    const turnsHTML = it => !p.shadow && st.h >= 2 ? `<div class="ro-turns" role="img" aria-label="The shape in all four turns">` +
      [0, 1, 2, 3].map(k => `<span class="ro-tn">${tile(turn(it.t, k), unit(it), it.c, '', '')}</span>`).join('') + '</div>' : '';
    function render() {
      const it = p.items[st.i], u = unit(it);
      const dots = p.items.map((_, i) => `<i class="${i < st.i ? 'on' : i == st.i ? 'now' : ''}"></i>`).join('');
      const chs = it.ch.map((c, i) => {
        const x = st.x.includes(i), g = st.g.includes(i);
        return `<button class="choice ro-ch${x ? ' wrong' : ''}${g ? ' off' : ''}" data-c="${i}" aria-label="${p.shadow ? 'Shadow' : 'Shape'} ${i + 1}"` +
          `${x || g ? ' disabled' : ''}>${tile(c.s, u, it.c, p.shadow ? 'shadow' : '', '')}</button>`;
      }).join('');
      el.innerHTML = `<div class="ro ro-${p.band}"><div class="ro-say"><span class="ro-dots" role="img" aria-label="Shape ${st.i + 1} of ${N}">${dots}</span>` +
        `<p class="ro-msg" aria-live="polite"></p>${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'ro-spk' })}</div>` +
        `<div class="ro-main"><div class="ro-top"><div class="ro-card"><span class="ro-tag">${ico(p.shadow ? 'eye' : 'rotate', 22)}</span>` +
        `${tile(it.t, u, it.c, '', 'The shape')}</div>${turnsHTML(it)}</div>` +
        `<div class="ro-chs n${it.ch.length}">${chs}</div></div></div>`;
      el.querySelector('.ro-spk').onclick = () => api.say(msg);
      el.querySelectorAll('.ro-ch').forEach(b => b.onclick = () => tap(+b.dataset.c, b));
      say(msg || ASK[p.band], mk);
    }
    function tap(i, b) {
      const it = p.items[st.i];
      if (busy || !alive || st.x.includes(i) || st.g.includes(i)) return;
      if (i !== it.a) {
        st.miss++;
        st.x.push(i);
        api.saveState(st);
        b.classList.add('wrong');
        b.disabled = true;
        api.sfx.wrong();
        const f = it.ch[i].k == 'f';
        say(p.shadow ? 'Not that shadow. Look at the shape again!' : f ? 'That one is flipped, like in a mirror. Try another!' : 'That one has a square in another place. Try again!', 'try', p.band == 'A');
        return;
      }
      b.classList.add('right');
      el.querySelectorAll('.ro-ch').forEach(x => { x.disabled = true; });
      el.querySelector('.ro-card').classList.add('got');
      api.sfx.right(st.i + 3);
      say(p.shadow ? 'Yes! That is its shadow.' : 'Yes! The same shape, turned.', 'good', p.band == 'A');
      const last = st.i == N - 1;
      st = { i: st.i + 1, miss: st.miss, h: 0, x: [], g: [] };
      if (last) { api.win({ mistakes: st.miss }); return; }
      api.saveState(st);
      busy = setTimeout(() => {
        busy = 0;
        if (!alive) return;
        msg = '';
        mk = '';
        render();
        if (p.band == 'A') api.say(ASK.A);
      }, 1200);
    }
    if (st.h) { msg = hintText(p, p.items[st.i], st.h); mk = 'hint'; }
    render();
    if ((p.band == 'A' || (p.band == 'B' && st.i == 0 && !st.miss)) && !st.h) api.say(ASK[p.band]); // R-01b: band B speaks its first instruction too
    return {
      hint() {
        if (busy || st.i >= N || st.h >= 3) return false;
        const it = p.items[st.i], t = st.h + 1, go = takeFor(p, it, st, t);
        if (t >= 2 && (p.shadow || t == 3) && !go.length) return false; // nothing left to take away
        st.h = t;
        st.g.push(...go);
        api.saveState(st);
        go.forEach(c => { const b = el.querySelector(`.ro-ch[data-c="${c}"]`); b.classList.add('off'); b.disabled = true; });
        if (t == 2 && !p.shadow) el.querySelector('.ro-top').insertAdjacentHTML('beforeend', turnsHTML(it));
        say(hintText(p, it, t), 'hint', true);
        return true;
      },
      destroy() { alive = false; clearTimeout(busy); },
    };
  }

  return { make, solve, mount, fit, fresh, hintText, takeFor, norm, key, turn, flip, canonR, canonF, chiral, connected, dims, BAND };
})();

BT.reg({
  id: 'rotate', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: ROT.make, mount: ROT.mount, solve: ROT.solve,
});
/* ---------- Brain Teasers: Mirror (P3-16; BRAIN_TEASERS.md 5.11, 7) ----------
   One registered type, `mirror`, bands B C D. Half of a picture sits on a square grid; the child taps squares on the other side to
   finish it so the two halves match.
     B (1-2)  6 x 6, a line down the middle (left-right mirror); 3-5 / 5-7 / 7-9 squares to fill over levels 1-4 / 5-8 / 9-12
     C (3-4)  8 x 8, a line across the middle (up-down mirror) on levels 1-4, the slanted corner-to-corner line on 5-8, either on 9-12;
              5-8 / 8-11 / 10-14 squares
     D (5-6)  half-turn about the centre dot (the picture looks the same upside down): 6 x 6 on levels 1-4, then 8 x 8;
              6-9 / 9-13 / 12-17 squares
   The given half is grown as one piece that touches the line (or the centre), so the whole picture is one shape. The answer is the
   exact mirror image of the given half (by construction; tools/test.js mirrors it again on its own). On the slanted line the squares
   the line runs through are their own twins: they are given and cannot be tapped.
   Play: tap a square on the empty side. A square of the mirror image fills in; any other square shakes amber, stays empty and counts
   one mistake (allow 2); the line says so gently. The picture is done when every twin is filled.
   Hints (the frame passes 1, 2, 3, then 3 again): 1 says how the mirror works and the line glows; 2 rings a square of the picture
   whose twin is still missing; 3 fills that twin (star-yellow), and each press after that fills the next one, so a child can always
   finish. Grid squares are at least 44 px (BRAIN_TEASERS 8, dense grids); the board is the largest square that fits.
   State (api.saveState): {on: filled squares, hn: the ones a hint filled, miss, h: hint tier shown, mk: ringed square or -1};
   MRR.fit rejects a state that does not belong to the puzzle. */
const MRR = (() => {
  // per band, levels 1-4 / 5-8 / 9-12: [grid side, fewest, most squares to fill]
  const TIER = {
    B: [[6, 3, 5], [6, 5, 7], [6, 7, 9]],
    C: [[8, 5, 8], [8, 8, 11], [8, 10, 14]],
    D: [[6, 6, 9], [8, 9, 13], [8, 12, 17]],
  };
  const tierOf = level => Math.min(2, Math.floor((Math.max(1, Math.min(12, level | 0 || 1)) - 1) / 4));
  // the twin of square (r, c) for a kind: v left-right, h up-down, d the slanted line (top left to bottom right), r half-turn
  const twin = (k, n, r, c) => k == 'v' ? [r, n - 1 - c] : k == 'h' ? [n - 1 - r, c] : k == 'd' ? [c, r] : [n - 1 - r, n - 1 - c];
  // which side a square is on: 'g' the given half, 't' the half to fill, 'l' on the line (slanted line only)
  function side(p, r, c) {
    const n = p.n, h = n / 2;
    if (p.k == 'v') return (c < h) == (p.s == 0) ? 'g' : 't';
    if (p.k == 'h') return (r < h) == (p.s == 0) ? 'g' : 't';
    if (p.k == 'd') return r == c ? 'l' : (r > c) == (p.s == 0) ? 'g' : 't';
    return r < h ? 'g' : 't';
  }
  const want = p => p.on.filter(i => side(p, Math.floor(i / p.n), i % p.n) == 'g').map(i => {
    const [r, c] = twin(p.k, p.n, Math.floor(i / p.n), i % p.n);
    return r * p.n + c;
  }).sort((a, b) => a - b);

  /* ---------- make ---------- */
  function make(band, level, rnd) {
    const L = Math.max(1, Math.min(12, level | 0 || 1)), T = tierOf(L), [n, lo, hi] = TIER[band][T];
    const k = band == 'B' ? 'v' : band == 'D' ? 'r' : T == 0 ? 'h' : T == 1 ? 'd' : rnd() < 0.5 ? 'h' : 'd';
    const p = { band, n, k, s: k == 'r' ? 0 : Math.floor(rnd() * 2), c: Math.floor(rnd() * 6), on: [] };
    const f = lo + Math.floor(rnd() * (hi - lo + 1));
    const h = n / 2, okCell = (r, c) => r >= 0 && c >= 0 && r < n && c < n && side(p, r, c) != 't';
    // a first square next to the line (half-turn: next to the middle, near the centre)
    let seed;
    if (k == 'v') seed = [Math.floor(rnd() * n), p.s == 0 ? h - 1 : h];
    else if (k == 'h') seed = [p.s == 0 ? h - 1 : h, Math.floor(rnd() * n)];
    else if (k == 'd') { const a = 1 + Math.floor(rnd() * (n - 2)); seed = p.s == 0 ? [a, a - 1] : [a - 1, a]; }
    else seed = [h - 1, h - 2 + Math.floor(rnd() * 3)];
    const pic = [seed], key = (r, c) => r * n + c, inPic = (r, c) => pic.some(q => q[0] == r && q[1] == c);
    const offLine = () => pic.filter(([r, c]) => side(p, r, c) == 'g').length;
    // grow one piece: a square next to the picture, likelier where it touches more of the picture (blobby, not stringy)
    for (let t = 0; t < 400 && offLine() < f; t++) {
      const cand = [];
      for (const [r, c] of pic) for (const [dr, dc] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const q = [r + dr, c + dc];
        if (!okCell(...q) || inPic(...q) || cand.some(o => o[0] == q[0] && o[1] == q[1])) continue;
        // the slanted line: at most a few of its own squares
        if (k == 'd' && side(p, ...q) == 'l' && pic.filter(([a, b]) => a == b).length >= 3) continue;
        cand.push(q);
      }
      if (!cand.length) break;
      const w = cand.map(([r, c]) => 1 + 2 * [[0, 1], [1, 0], [0, -1], [-1, 0]].filter(([dr, dc]) => inPic(r + dr, c + dc)).length);
      let x = rnd() * w.reduce((a, b) => a + b, 0), i = 0;
      while (i < cand.length - 1 && (x -= w[i]) > 0) i++;
      pic.push(cand[i]);
    }
    p.on = pic.map(([r, c]) => key(r, c)).sort((a, b) => a - b);
    return p;
  }
  const solve = p => want(p);
  const fresh = () => ({ on: [], hn: [], miss: 0, h: 0, mk: -1 });
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const W = want(p), int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (!Array.isArray(s.on) || !Array.isArray(s.hn) || !int(s.miss, 0, 999) || !int(s.h, 0, 3) || !int(s.mk, -1, p.n * p.n - 1)) return false;
    if (!s.on.every(i => W.includes(i)) || new Set(s.on).size != s.on.length) return false;
    if (!s.hn.every(i => s.on.includes(i)) || new Set(s.hn).size != s.hn.length) return false;
    return s.mk < 0 || p.on.includes(s.mk);
  }
  // the next twin still missing, and the square of the picture it belongs to
  function next(p, s) {
    const W = want(p).filter(i => !s.on.includes(i));
    if (!W.length) return null;
    const t = W[0], [r, c] = twin(p.k, p.n, Math.floor(t / p.n), t % p.n);
    return { t, g: r * p.n + c };
  }
  const ASK = {
    v: 'Finish the picture. Both sides of the line must match.',
    h: 'Finish the picture. It must match above and below the line.',
    d: 'Finish the picture. It must match on both sides of the slanted line.',
    r: 'Finish the picture. It must look the same upside down.',
  };
  const HINT1 = {
    v: 'Each square has a twin on the other side of the line, just as far from it.',
    h: 'Each square has a twin on the other side of the line, just as far from it.',
    d: 'Fold the grid along the slanted line. Each square lands on its twin.',
    r: 'Turn the grid upside down around the dot. Each square lands on its twin.',
  };
  function hintText(p, t) {
    if (t == 1) return HINT1[p.k];
    if (t == 2) return 'Look at the ringed square. Where is its twin?';
    return 'Here is one twin. Can you find the rest?';
  }

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh();
    let alive = true, msg = '', mk = '', done = false;
    const n = p.n, W = want(p);
    const say = (t, kind, speak) => {
      msg = t;
      mk = kind || '';
      const m = el.querySelector('.mr-msg');
      if (m) { m.textContent = t; m.className = 'mr-msg' + (mk ? ' ' + mk : ''); }
      if (speak) api.say(t);
    };
    function cell(i) {
      const r = Math.floor(i / n), c = i % n, sd = side(p, r, c);
      if (sd != 't') {
        const on = p.on.includes(i);
        return `<span class="mr-cell ${sd}${on ? ' on' : ''}${st.mk == i ? ' ring' : ''}"${on ? '' : ''}></span>`;
      }
      const on = st.on.includes(i);
      return `<button class="mr-cell t${on ? ' on' : ''}${st.hn.includes(i) ? ' hn' : ''}" data-i="${i}" aria-label="Row ${r + 1}, square ${c + 1}${on ? ', filled' : ''}"></button>`;
    }
    function line() {
      const h = n / 2, s = 'class="mr-ln"';
      const d = p.k == 'v' ? `<path ${s} d="M${h} -0.15V${n + 0.15}"/>` : p.k == 'h' ? `<path ${s} d="M-0.15 ${h}H${n + 0.15}"/>` :
        p.k == 'd' ? `<path ${s} d="M-0.1 -0.1L${n + 0.1} ${n + 0.1}"/>` :
          `<circle class="mr-dot" cx="${h}" cy="${h}" r="0.24"/><circle class="mr-dotc" cx="${h - 0.05}" cy="${h - 0.05}" r="0.08"/>`;
      return `<svg class="mr-line${st.h >= 1 ? ' glow' : ''}" viewBox="0 0 ${n} ${n}" aria-hidden="true">${d}</svg>`;
    }
    const left = () => W.length - st.on.length;
    const countTxt = () => left() ? `${left()} ${left() == 1 ? 'square' : 'squares'} to go` : 'Done!';
    function render() {
      const cells = [];
      for (let i = 0; i < n * n; i++) cells.push(cell(i));
      el.innerHTML = `<div class="mr mr-${p.k} mr-n${n}"><div class="mr-say"><p class="mr-msg" aria-live="polite"></p>` +
        `${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'mr-spk' })}</div>` +
        `<div class="mr-main"><div class="mr-board mr-c${p.c}" style="--n:${n}" role="group" aria-label="Picture grid">${cells.join('')}${line()}</div>` +
        `<p class="mr-count"><span class="mr-ct">${countTxt()}</span></p></div></div>`;
      el.querySelector('.mr-spk').onclick = () => api.say(msg);
      el.querySelectorAll('.mr-cell.t').forEach(b => b.onclick = () => tap(+b.dataset.i, b));
      say(msg || ASK[p.k], mk);
      size();
    }
    // the board: the largest square that fits the stage with the talk line (beside it on a wide screen), squares at least 44 px
    function size() {
      const b = el.querySelector('.mr-board'), mr = el.querySelector('.mr');
      if (!b || !el.clientWidth) return;
      const cs = getComputedStyle(el), px = v => parseFloat(v) || 0;
      const w = el.clientWidth - px(cs.paddingLeft) - px(cs.paddingRight), h = el.clientHeight - px(cs.paddingTop) - px(cs.paddingBottom);
      const wide = innerWidth >= 700 && innerWidth > innerHeight * 1.2;
      mr.classList.toggle('wide', wide);
      const talk = el.querySelector('.mr-say').offsetHeight, ct = el.querySelector('.mr-count').offsetHeight;
      const side_ = wide ? Math.min(w - 320, h - ct - 20) : Math.min(w + 12, h - talk - ct - 24, 560);
      b.style.setProperty('--cs', Math.max(44, Math.floor(side_ / n)) + 'px');
    }
    const onResize = () => { if (alive) size(); };
    addEventListener('resize', onResize);
    function fill(i, hinted) {
      st.on.push(i);
      if (hinted) st.hn.push(i);
      st.mk = -1;
      api.saveState(st);
      const b = el.querySelector(`.mr-cell.t[data-i="${i}"]`);
      if (b) { b.classList.add('on'); if (hinted) b.classList.add('hn'); b.setAttribute('aria-label', b.getAttribute('aria-label') + ', filled'); }
      el.querySelectorAll('.mr-cell.ring').forEach(x => x.classList.remove('ring'));
      el.querySelector('.mr-ct').textContent = countTxt();
      if (!left()) {
        done = true;
        el.querySelector('.mr-board').classList.add('won');
        say('The picture matches!', 'good', true);
        api.win({ mistakes: st.miss, note: [`${W.length} squares mirrored`] });
      }
    }
    function tap(i, b) {
      if (!alive || done || st.on.includes(i)) return;
      if (!W.includes(i)) {
        st.miss++;
        api.saveState(st);
        api.sfx.wrong();
        b.classList.remove('no');
        void b.offsetWidth;
        b.classList.add('no');
        say(p.k == 'r' ? 'Not that square. Turn the picture in your head and try again!' : 'Not that square. Find its twin across the line!', 'try');
        return;
      }
      SFX.key(1 + (st.on.length % 8));
      fill(i, false);
      if (!done && mk == 'try') say(ASK[p.k], '');
    }
    if (st.h) { msg = hintText(p, st.h); mk = 'hint'; }
    render();
    if (api.band == 'B' && !st.on.length && !st.h) api.say(ASK[p.k]);
    return {
      hint(tier) {
        if (done || !alive) return false;
        const nx = next(p, st);
        if (!nx) return false;
        const t = Math.max(1, Math.min(3, tier | 0));
        st.h = Math.max(st.h, t);
        if (t == 1) {
          el.querySelector('.mr-line').classList.add('glow');
        } else if (t == 2) {
          st.mk = nx.g;
          el.querySelectorAll('.mr-cell.ring').forEach(x => x.classList.remove('ring'));
          el.querySelector('.mr-board').children[nx.g].classList.add('ring');
        }
        say(hintText(p, t), 'hint', true);
        if (t == 3) fill(nx.t, true);
        else api.saveState(st);
        return true;
      },
      destroy() { alive = false; removeEventListener('resize', onResize); },
    };
  }

  return { make, solve, mount, fit, fresh, want, twin, side, next, hintText, TIER, tierOf };
})();

BT.reg({
  id: 'mirror', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: MRR.make, mount: MRR.mount, solve: MRR.solve,
});
/* ---------- Brain Teasers: Word Search (P3-15; BRAIN_TEASERS.md 5.10, 7, 8) ----------
   One registered type, `wsearch`, bands B C D. Words from the child's spelling lists (SPELL_WORDS, d-spell.js) hide in a letter grid.
     B (1-2)  spelling levels 1-3; 5 x 5 with 5 words across (levels 1-4), across and down (5-8), 6 x 6 with 6 words (9-12)
     C (3-4)  spelling levels 4-5; 7 x 7, 6 words across, down and on the down slant (1-4); 8 x 8, + the up slant, 7 / 8 words
     D (5-6)  spelling levels 5-7; every direction, backwards too: 9 x 9 with 8 words, 10 x 10 with 9 / 10 words
   make() places the longest word first, picking a direction the band allows and then a spot (two words may share one letter where
   they cross), then fills the other squares with letters weighted by English frequency. Checks before a grid is kept: every listed
   word reads exactly once in the grid in any of the 8 directions (its own place), and no word of the rude list (BTW.rude,
   d-words-bt.js) reads anywhere in any direction; a filler square in a bad run is drawn again until both hold. Words that hold a
   rude run, palindromes, and words that hold another listed word (or its reverse) are never put in one grid.
   D1 (owner, 2026-11-24): no mild word (MILD below) reads anywhere either, unless the run lies wholly inside one listed word
   (father, died, dog read backwards): such a word stays in the pool. The list lives here, not in d-words-bt.js, so start-up is not larger.
   Play: drag across a word (touch or mouse; the line snaps to the 8 directions), or tap its first letter and then its last. Either
   end may come first. A found word gets a soft coloured band in the grid and is struck through with a tick in the list (never
   colour alone) and spoken. A line of 3 or more letters that is not a word counts one mistake (allow 3); shorter slips do not.
   Hints, per word (the first word not found yet): 1 rings its first letter, 2 shades its row, column or slanted line, 3 finds it
   (a star-yellow band); the next press starts on the next word. Grid squares are at least 44 px where the screen allows
   (BRAIN_TEASERS 8; a 10 x 10 grid on a 380 px phone is 36 px, as section 8 allows for 9 x 9 on a phone).
   State (api.saveState): {f: found word indexes, hf: the ones a hint found, miss, hw: hint word or -1, h: its tier, pk: first
   tapped square or -1}; WS.fit rejects a state that does not belong to the puzzle. */
const WS = (() => {
  // directions [row step, column step]: 0-3 read forwards (right, down, down slant, up slant), 4-7 are the same lines backwards
  const DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  const ALL = [0, 1, 2, 3, 4, 5, 6, 7];
  // per band, levels 1-4 / 5-8 / 9-12: [grid side, words, directions, shortest word, longest word]
  const TIER = {
    B: [[5, 5, [0], 3, 5], [5, 5, [0, 1], 3, 5], [6, 6, [0, 1], 3, 6]],
    C: [[7, 6, [0, 1, 2], 4, 7], [8, 7, [0, 1, 2, 3], 4, 8], [8, 8, [0, 1, 2, 3], 4, 8]],
    D: [[9, 8, ALL, 5, 8], [10, 9, ALL, 5, 9], [10, 10, ALL, 5, 9]],
  };
  const SRC = { B: [1, 2, 3], C: [4, 5], D: [5, 6, 7] }; // spelling levels per band
  // filler letters, weighted by how often they appear in English (no j, q, x, z)
  const FILL = 'eeeeeeeeeeeettttttttttaaaaaaaaaooooooooiiiiiiinnnnnnnsssssshhhhhhrrrrrrddddlllluuuuccmmmwwffggyyppbbvk';
  const tierOf = level => Math.min(2, Math.floor((Math.max(1, Math.min(12, level | 0 || 1)) - 1) / 4));
  const rev = w => [...w].reverse().join('');
  const rude = () => BTW.rude.split(' ');
  // D1: mild words a grid must not spell by accident, in any direction
  const MILD = 'die dead death hate fat god bum dumb ugly drug stab devil satan idiot stupid puke jerk perv'.split(' ');
  const cache = {};
  // the words a band can use (spelling words, a-z, no BAD, no rude run either way, no palindrome)
  function pool(band) {
    if (cache[band]) return cache[band];
    const R = rude(), out = [];
    for (const lv of SRC[band]) for (const ln of SPELL_WORDS[lv].split('\n')) {
      const w = ln.split('|')[0];
      if (!/^[a-z]+$/.test(w) || out.includes(w) || BAD.test(w) || w == rev(w) || R.some(r => w.includes(r) || rev(w).includes(r))) continue;
      out.push(w);
    }
    return cache[band] = out;
  }
  const cellsOf = (n, r, c, d, len) => Array.from({ length: len }, (_, k) => (r + DIRS[d][0] * k) * n + c + DIRS[d][1] * k);
  const wcells = (p, i) => { const x = p.w[i]; return cellsOf(p.n, x.r, x.c, x.d, x.t.length); };
  // every place a word reads in the grid string g: [[r, c, d], ...] over all 8 directions
  function finds(g, n, w) {
    const out = [], L = w.length;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (g[r * n + c] != w[0]) continue;
      for (let d = 0; d < 8; d++) {
        const er = r + DIRS[d][0] * (L - 1), ec = c + DIRS[d][1] * (L - 1);
        if (er < 0 || ec < 0 || er >= n || ec >= n) continue;
        let k = 1;
        while (k < L && g[(r + DIRS[d][0] * k) * n + c + DIRS[d][1] * k] == w[k]) k++;
        if (k == L) out.push([r, c, d]);
      }
    }
    return out;
  }

  /* ---------- make ---------- */
  function pickWords(band, T, rnd) {
    const [n, k, , lo, hi] = T, cand = pool(band).filter(w => w.length >= lo && w.length <= Math.min(hi, n));
    for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
    const out = [];
    for (const w of cand) {
      if (out.length >= k) break;
      if (!out.some(o => o.includes(w) || w.includes(o) || o.includes(rev(w)) || rev(w).includes(o))) out.push(w);
    }
    return out;
  }
  function place(n, words, dirs, rnd) {
    const g = Array(n * n).fill(''), placed = [];
    for (const w of words.slice().sort((a, b) => b.length - a.length)) {
      const by = {};
      for (const d of dirs) for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const er = r + DIRS[d][0] * (w.length - 1), ec = c + DIRS[d][1] * (w.length - 1);
        if (er < 0 || ec < 0 || er >= n || ec >= n) continue;
        const cs = cellsOf(n, r, c, d, w.length);
        let ov = 0, ok = true;
        cs.forEach((i, k) => { if (g[i]) { if (g[i] == w[k]) ov++; else ok = false; } });
        if (ok && ov <= 1) (by[d] = by[d] || []).push([r, c, ov]); // two words share at most the one letter where they cross
      }
      const ds = Object.keys(by);
      if (!ds.length) return null;
      const d = +ds[Math.floor(rnd() * ds.length)], all = by[d], cross = all.filter(o => o[2]);
      const use = cross.length && rnd() < 0.45 ? cross : all, [r, c] = use[Math.floor(rnd() * use.length)];
      cellsOf(n, r, c, d, w.length).forEach((i, k) => { g[i] = w[k]; });
      placed.push({ t: w, r, c, d });
    }
    return { g, placed };
  }
  // fill the empty squares; then redraw filler squares that make a listed word read twice or a rude run read anywhere
  function fill(n, g, placed, rnd) {
    const own = new Set();
    placed.forEach(x => cellsOf(n, x.r, x.c, x.d, x.t.length).forEach(i => own.add(i)));
    for (let i = 0; i < n * n; i++) if (!g[i]) g[i] = FILL[Math.floor(rnd() * FILL.length)];
    const R = rude();
    const owns = placed.map(x => new Set(cellsOf(n, x.r, x.c, x.d, x.t.length)));
    for (let t = 0; t < 400; t++) {
      const s = g.join('');
      let badRun = null;
      for (const x of placed) {
        const f = finds(s, n, x.t).filter(([r, c, d]) => !(r == x.r && c == x.c && d == x.d));
        if (f.length) { badRun = cellsOf(n, ...f[0], x.t.length); break; }
      }
      if (!badRun) for (const w of R) { const f = finds(s, n, w); if (f.length) { badRun = cellsOf(n, ...f[0], w.length); break; } }
      // D1: a mild run that is not wholly inside one listed word is redrawn too
      if (!badRun) for (const w of MILD) {
        const f = finds(s, n, w).map(o => cellsOf(n, ...o, w.length)).filter(cs => !owns.some(o => cs.every(i => o.has(i))));
        if (f.length) { badRun = f[0]; break; }
      }
      if (!badRun) return true;
      const free = badRun.filter(i => !own.has(i));
      if (!free.length) return false;
      g[free[Math.floor(rnd() * free.length)]] = FILL[Math.floor(rnd() * FILL.length)];
    }
    return false;
  }
  function make(band, level, rnd) {
    const T = TIER[band][tierOf(level)], [n, k, dirs] = T;
    for (let a = 0; a < 200; a++) {
      const words = pickWords(band, T, rnd);
      if (words.length < k) continue;
      const pl = place(n, words, dirs, rnd);
      if (!pl || !fill(n, pl.g, pl.placed, rnd)) continue;
      return { b: band, n, dirs: dirs.slice(), g: pl.g.join(''), w: pl.placed.sort((x, y) => x.t < y.t ? -1 : 1) };
    }
    throw new Error('word search: no grid');
  }
  // the squares from a to b when they are in one straight line (any of the 8 directions), else null
  function line(n, a, b) {
    const r0 = Math.floor(a / n), c0 = a % n, dr = Math.floor(b / n) - r0, dc = b % n - c0;
    if (dr && dc && Math.abs(dr) != Math.abs(dc)) return null;
    const L = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc);
    return Array.from({ length: L + 1 }, (_, k) => (r0 + sr * k) * n + c0 + sc * k);
  }
  // the word whose first and last letters are a and b (either way round), or -1
  function match(p, a, b) {
    for (let i = 0; i < p.w.length; i++) {
      const cs = wcells(p, i), f = cs[0], l = cs[cs.length - 1];
      if ((a == f && b == l) || (a == l && b == f)) return i;
    }
    return -1;
  }
  const solve = p => p.w.map((_, i) => { const cs = wcells(p, i); return [cs[0], cs[cs.length - 1]]; });
  const fresh = () => ({ f: [], hf: [], miss: 0, hw: -1, h: 0, pk: -1 });
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const N = p.w.length, int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, idx = a => Array.isArray(a) && a.every(i => int(i, 0, N - 1)) && new Set(a).size == a.length;
    if (!idx(s.f) || !idx(s.hf) || !s.hf.every(i => s.f.includes(i)) || s.f.length >= N) return false;
    if (!int(s.miss, 0, 999) || !int(s.hw, -1, N - 1) || !int(s.h, 0, 3) || !int(s.pk, -1, p.n * p.n - 1)) return false;
    return (s.hw < 0) == (s.h == 0) && !s.f.includes(s.hw);
  }
  // the word a hint works on: the one already hinted, else the first word not found yet
  const hintWord = (p, s) => s.hw >= 0 && !s.f.includes(s.hw) ? s.hw : p.w.findIndex((_, i) => !s.f.includes(i));
  const lineName = d => d % 4 == 0 ? 'row' : d % 4 == 1 ? 'column' : 'slanted line';
  function hintText(p, i, t) {
    const W = p.w[i].t.toUpperCase();
    if (t == 1) return `${W} starts at the ringed letter.`;
    if (t == 2) return `${W} is in the shaded ${lineName(p.w[i].d)}.`;
    return `Here is ${W}!`;
  }
  const ASK = {
    0: 'Find the words. They go across. Drag over a word, or tap its first and last letter.',
    1: 'Find the words. They go across and down. Drag over a word, or tap its first and last letter.',
    2: 'Find the words: across, down and slanted. Drag over a word, or tap its first and last letter.',
    3: 'Find the words. They can go any way, even backwards!',
  };
  const ask = p => ASK[p.dirs.length > 4 ? 3 : p.dirs.length > 2 ? 2 : p.dirs.length - 1];
  const COLS = ['yellow', 'green', 'aqua', 'pink', 'purple', 'orange', 'blue'];

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh();
    let alive = true, msg = '', mk = '', done = false, drag = null, tmo = 0, cs = 44;
    const n = p.n, N = p.w.length;
    const say = (t, kind, speak) => {
      msg = t;
      mk = kind || '';
      const m = el.querySelector('.ws-msg');
      if (m) { m.textContent = t; m.className = 'ws-msg' + (mk ? ' ' + mk : ''); }
      if (speak) api.say(t);
    };
    const ctr = i => [i % n + 0.5, Math.floor(i / n) + 0.5];
    const seg = (a, b, cls) => { const [x1, y1] = ctr(a), [x2, y2] = ctr(b); return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; };
    const colOf = i => COLS[st.f.indexOf(i) % COLS.length];
    // the drawing under the letters: found bands, the hint marks, the line being drawn, the first tapped letter
    function overlay() {
      let h = '';
      const hw = st.hw;
      if (hw >= 0 && st.h >= 2) {
        const x = p.w[hw], [dr, dc] = DIRS[x.d];
        let a = x.r * n + x.c, b = a, r = x.r, c = x.c;
        while (r - dr >= 0 && r - dr < n && c - dc >= 0 && c - dc < n) { r -= dr; c -= dc; a = r * n + c; }
        r = x.r; c = x.c;
        while (r + dr >= 0 && r + dr < n && c + dc >= 0 && c + dc < n) { r += dr; c += dc; b = r * n + c; }
        h += seg(a, b, 'ws-hl');
      }
      for (const i of st.f) { const c = wcells(p, i); h += seg(c[0], c[c.length - 1], 'ws-band wk-' + (st.hf.includes(i) ? 'hint' : colOf(i))); }
      if (hw >= 0 && st.h >= 1) { const [x, y] = ctr(wcells(p, hw)[0]); h += `<circle class="ws-ring" cx="${x}" cy="${y}" r=".44"/>`; }
      if (st.pk >= 0) { const [x, y] = ctr(st.pk); h += `<circle class="ws-pk" cx="${x}" cy="${y}" r=".42"/>`; }
      h += '<line class="ws-live" x1="0" y1="0" x2="0" y2="0" style="display:none"/>';
      el.querySelector('.ws-ov').innerHTML = h;
    }
    function list() {
      return p.w.map((x, i) => {
        const got = st.f.includes(i);
        return `<li class="ws-w${got ? ' got wk-' + (st.hf.includes(i) ? 'hint' : colOf(i)) : ''}" data-w="${i}"${got ? ` aria-label="${esc(x.t)}, found"` : ''}>` +
          `<span class="ws-t">${esc(x.t.toUpperCase())}</span>${got ? ico('check', 18) : ''}</li>`;
      }).join('');
    }
    const countTxt = () => `${st.f.length} of ${N} found`;
    function render() {
      const cells = [];
      for (let i = 0; i < n * n; i++) cells.push(`<span class="ws-c">${esc(p.g[i].toUpperCase())}</span>`);
      el.innerHTML = `<div class="ws ws-${p.b}"><div class="ws-say"><p class="ws-msg" aria-live="polite"></p>` +
        `${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'ws-spk' })}</div>` +
        `<div class="ws-main"><div class="ws-board" style="--n:${n}" role="img" aria-label="Letter grid, ${n} by ${n}">` +
        `<svg class="ws-ov" viewBox="0 0 ${n} ${n}" aria-hidden="true"></svg>${cells.join('')}</div>` +
        `<div class="ws-side"><p class="ws-count">${countTxt()}</p><ul class="ws-list" aria-label="Words to find">${list()}</ul></div></div></div>`;
      el.querySelector('.ws-spk').onclick = () => api.say(msg);
      overlay();
      say(msg || ask(p), mk);
      size();
      wire();
    }
    function refresh() {
      overlay();
      el.querySelector('.ws-list').innerHTML = list();
      el.querySelector('.ws-count').textContent = countTxt();
    }
    // the board: the largest square that fits beside (wide screens) or above the word list, squares at least 44 px when possible
    function size() {
      const b = el.querySelector('.ws-board'), ws = el.querySelector('.ws');
      if (!b || !el.clientWidth) return;
      const css = getComputedStyle(el), px = v => parseFloat(v) || 0;
      const w = el.clientWidth - px(css.paddingLeft) - px(css.paddingRight), h = el.clientHeight - px(css.paddingTop) - px(css.paddingBottom);
      const wide = innerWidth >= 700 && innerWidth > innerHeight * 1.2;
      ws.classList.toggle('wide', wide);
      const talk = el.querySelector('.ws-say').offsetHeight, side = el.querySelector('.ws-side').offsetHeight;
      const room = wide ? Math.min(w - 300, h - 8) : Math.min(w + 12, h - talk - side - 28, 600);
      cs = Math.max(30, Math.min(72, Math.floor((room - 8) / n)));
      b.style.setProperty('--cs', cs + 'px');
    }
    const onResize = () => { if (alive) size(); };
    addEventListener('resize', onResize);
    // pointer -> square; while dragging the line snaps to the nearest of the 8 directions and stays inside the grid
    function at(e) {
      const r = el.querySelector('.ws-c').getBoundingClientRect();
      return [(e.clientX - r.left) / cs - 0.5, (e.clientY - r.top) / cs - 0.5]; // in squares, from the centre of the top-left one
    }
    const clampI = v => Math.max(0, Math.min(n - 1, Math.round(v)));
    function snap(a, x, y) {
      const r0 = Math.floor(a / n), c0 = a % n, dx = x - c0, dy = y - r0;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 0.5) return a;
      const ang = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)), sc = Math.round(Math.cos(ang * Math.PI / 4)), sr = Math.round(Math.sin(ang * Math.PI / 4));
      let L = Math.round(Math.max(Math.abs(dx), Math.abs(dy)));
      while (L > 0 && (r0 + sr * L < 0 || r0 + sr * L >= n || c0 + sc * L < 0 || c0 + sc * L >= n)) L--;
      return (r0 + sr * L) * n + c0 + sc * L;
    }
    function live(a, b, cls) {
      const l = el.querySelector('.ws-live');
      if (!l) return;
      const [x1, y1] = ctr(a), [x2, y2] = ctr(b);
      l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2);
      l.setAttribute('class', 'ws-live' + (cls ? ' ' + cls : ''));
      l.style.display = '';
    }
    const hideLive = () => { const l = el.querySelector('.ws-live'); if (l) l.style.display = 'none'; };
    function wire() {
      const b = el.querySelector('.ws-board');
      b.addEventListener('pointerdown', e => {
        if (done || !alive || (e.pointerType == 'mouse' && e.button)) return;
        e.preventDefault();
        try { b.setPointerCapture(e.pointerId); } catch (er) {}
        clearTimeout(tmo);
        const [x, y] = at(e), a = clampI(y) * n + clampI(x);
        drag = { id: e.pointerId, a, b: a };
        live(a, a);
      });
      b.addEventListener('pointermove', e => {
        if (!drag || e.pointerId != drag.id) return;
        const [x, y] = at(e), nb = snap(drag.a, x, y);
        if (nb != drag.b) { drag.b = nb; live(drag.a, nb); }
      });
      const up = e => {
        if (!drag || e.pointerId != drag.id) return;
        const d = drag;
        drag = null;
        if (e.type == 'pointercancel') { hideLive(); return; }
        if (d.a == d.b) tap(d.a);
        else { st.pk = -1; pick(d.a, d.b); }
      };
      b.addEventListener('pointerup', up);
      b.addEventListener('pointercancel', up);
    }
    // tap-then-tap: the first tap rings a letter, the second picks the line to it (another letter not in line starts again there)
    function tap(i) {
      if (st.pk < 0 || st.pk == i || !line(n, st.pk, i)) {
        st.pk = st.pk == i ? -1 : i;
        api.saveState(st);
        overlay();
        if (st.pk >= 0) { SFX.key(3); say('Now tap the last letter of the word.', ''); } else say(ask(p), '');
        return;
      }
      const a = st.pk;
      st.pk = -1;
      pick(a, i);
    }
    function pick(a, b) {
      const i = match(p, a, b), L = line(n, a, b).length;
      if (i >= 0 && !st.f.includes(i)) return found(i, false);
      if (i >= 0) {
        overlay();
        say(`You found ${p.w[i].t.toUpperCase()} already.`, '');
      } else if (L >= 3) {
        st.miss++;
        api.sfx.wrong();
        overlay();
        live(a, b, 'no');
        tmo = setTimeout(hideLive, 900);
        say('That is not one of the words. Try again!', 'try');
      } else {
        overlay();
        say(ask(p), '');
      }
      api.saveState(st);
    }
    function found(i, hinted) {
      st.f.push(i);
      if (hinted) st.hf.push(i);
      if (st.hw == i) { st.hw = -1; st.h = 0; }
      st.pk = -1;
      api.saveState(st);
      refresh();
      const W = p.w[i].t;
      if (st.f.length == N) {
        done = true;
        el.querySelector('.ws-board').classList.add('won');
        say('You found every word!', 'good', true);
        api.win({ mistakes: st.miss, note: [`${N} words found`] });
        return;
      }
      api.sfx.right();
      if (!hinted) say(`${W.toUpperCase()}! ${N - st.f.length} to go.`, 'good');
      api.say(W);
    }
    if (st.h && st.hw >= 0) { msg = hintText(p, st.hw, st.h); mk = 'hint'; }
    render();
    if (api.band == 'B' && !st.f.length && !st.h) api.say(ask(p));
    return {
      hint() {
        if (done || !alive) return false;
        const i = hintWord(p, st);
        if (i < 0) return false;
        const t = st.hw == i ? Math.min(3, st.h + 1) : 1;
        st.hw = i;
        st.h = t;
        st.pk = -1;
        say(hintText(p, i, t), 'hint', true);
        if (t == 3) found(i, true);
        else { api.saveState(st); overlay(); }
        return true;
      },
      destroy() { alive = false; clearTimeout(tmo); removeEventListener('resize', onResize); },
    };
  }

  return { make, solve, mount, fit, fresh, match, line, finds, wcells, pool, hintWord, hintText, TIER, SRC, DIRS, tierOf, rev, MILD };
})();

BT.reg({
  id: 'wsearch', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: WS.make, mount: WS.mount, solve: WS.solve,
});
/* ---------- Brain Teasers: Unscramble (P3-15; BRAIN_TEASERS.md 5.10, 7, 8) ----------
   One registered type, `scramble`, bands B C D. The letters of a word are mixed up on tiles; the child taps them into order.
     B (1-2)  a picture (picture words of 20-words.js that have a drawing): 3 words of 3 letters (levels 1-4), 3 of 4 (5-8), 4 of 4
     C (3-4)  a sentence with a gap (spelling levels 4-5, d-spell.js): 3 words of 5 letters, 4 of 5-6, 4 of 6
     D (5-6)  a sentence with a gap (spelling levels 6-7): 3 words of 7 letters, 4 of 7-8, 4 of 8-9
   One answer: a word is used only when no other real word has the same letters (the app's word lists and BTW.more, d-words-bt.js;
   tools/test.js checks against every word in the app's lists). The tiles never start in the word's order, never spell another
   word or a rude run, and in a word of 4 or more letters at least half the letters start out of place.
   Play: tap a tile and it goes to the first empty box; tap a box to send its tile back. When every box is full the word is checked:
   right, it turns green and is spoken; wrong, one mistake (allow 2): the letters in the wrong boxes go back and the right ones stay.
   Hints, per word (5.10: hint 2 places the first letter): 1 names the first and last letters (band B also says the word), 2 puts
   the first letter in its box, 3 puts the next letter in, and each press after that the next one, so a child can always finish.
   Letters a hint placed stay put (they are marked with a star-yellow edge).
   State (api.saveState): {i: word, sl: the tile in each box or -1, lk: boxes a hint filled, miss, h: hint tier of this word};
   US.fit rejects a state that does not belong to the puzzle. */
const US = (() => {
  // per band, levels 1-4 / 5-8 / 9-12: [words, shortest, longest]
  const TIER = {
    B: [[3, 3, 3], [3, 4, 4], [4, 4, 4]],
    C: [[3, 5, 5], [4, 5, 6], [4, 6, 6]],
    D: [[3, 7, 7], [4, 7, 8], [4, 8, 9]],
  };
  const SRC = { C: [4, 5], D: [6, 7] }; // spelling levels
  const tierOf = level => Math.min(2, Math.floor((Math.max(1, Math.min(12, level | 0 || 1)) - 1) / 4));
  const key = w => [...w].sort().join('');
  let dictK = null;
  const cache = {};
  // letters (sorted) -> the real words the app knows with those letters
  function dict() {
    if (dictK) return dictK;
    const all = BTW.more.split(' ');
    for (const lv in SPELL_WORDS) for (const ln of SPELL_WORDS[lv].split('\n')) all.push(ln.split('|')[0]);
    for (const l of DOL) all.push(...l);
    for (const L of [CVC, BLEND, SILENTE, TEAMS, DIGR, RVW, VTW, SYLP]) for (const x of L) all.push(x[0]);
    for (const l of SYLW) all.push(...l);
    dictK = {};
    for (const w of all) if (/^[a-z]+$/.test(w)) (dictK[key(w)] = dictK[key(w)] || new Set()).add(w);
    return dictK;
  }
  const alone = w => dict()[key(w)].size == 1;
  const rudeIn = s => BTW.rude.split(' ').some(r => s.includes(r));
  // the words a band can use: {w, c: the clue sentence with a gap (C, D)}
  function pool(band) {
    if (cache[band]) return cache[band];
    const lo = TIER[band][0][1], hi = TIER[band][2][2], out = [], seen = new Set(), add = (w, c) => {
      if (!/^[a-z]+$/.test(w) || w.length < lo || w.length > hi || seen.has(w) || BAD.test(w)) return;
      seen.add(w);
      if (dict()[key(w)] && alone(w)) out.push(c ? { w, c } : { w });
    };
    if (band == 'B') {
      for (const L of [CVC, BLEND, SILENTE, TEAMS, DIGR, RVW, VTW]) for (const x of L) if (ART[x[0]]) add(x[0]);
    } else {
      for (const lv of SRC[band]) for (const ln of SPELL_WORDS[lv].split('\n')) {
        const [w, s] = ln.split('|'), re = new RegExp('\\b' + w + '\\b', 'i');
        if (s && re.test(s)) add(w, s.replace(re, '___'));
      }
    }
    return cache[band] = out;
  }
  // mix the letters: never the word itself, never another word, no rude run; 4+ letters: at least half out of place
  function mix(w, rnd) {
    const a = [...w];
    for (let t = 0; t < 400; t++) {
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      const s = a.join(''), moved = a.filter((ch, i) => ch != w[i]).length;
      if (s != w && !dict()[key(w)].has(s) && !rudeIn(s) && (w.length < 4 || moved * 2 >= w.length)) return s;
    }
    throw new Error('unscramble: cannot mix ' + w);
  }
  function make(band, level, rnd) {
    const [k, lo, hi] = TIER[band][tierOf(level)];
    const cand = pool(band).filter(x => x.w.length >= lo && x.w.length <= hi);
    for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
    // a spread of lengths when the tier allows two (the longer ones last)
    const pick = cand.slice(0, k).sort((x, y) => x.w.length - y.w.length);
    return { b: band, items: pick.map(x => Object.assign({ s: mix(x.w, rnd) }, x)) };
  }
  // the tiles in order for every word (indexes into the scrambled letters): what the smoke bot taps
  function order(it) {
    const used = [];
    return [...it.w].map(ch => { const t = [...it.s].findIndex((c, j) => c == ch && !used.includes(j)); used.push(t); return t; });
  }
  const solve = p => p.items.map(order);
  const fresh = p => ({ i: 0, sl: Array(p.items[0].w.length).fill(-1), lk: 0, miss: 0, h: 0 });
  function fit(p, s) {
    if (!s || typeof s != 'object' || Array.isArray(s)) return false;
    const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
    if (!int(s.i, 0, p.items.length - 1) || !int(s.miss, 0, 999) || !int(s.h, 0, 3)) return false;
    const it = p.items[s.i], L = it.w.length;
    if (!Array.isArray(s.sl) || s.sl.length != L || !int(s.lk, 0, L - 1)) return false;
    const t = s.sl.filter(x => x >= 0);
    if (!s.sl.every(x => int(x, -1, L - 1)) || new Set(t).size != t.length || t.length == L) return false;
    for (let k = 0; k < s.lk; k++) if (s.sl[k] < 0 || it.s[s.sl[k]] != it.w[k]) return false;
    return true;
  }
  // put tile t in box k (a hint): whatever sat in box k goes back, t leaves the box it was in
  function placeAt(s, k, t) {
    const was = s.sl.indexOf(t);
    if (was >= 0) s.sl[was] = -1;
    s.sl[k] = t;
  }
  // the tile a hint puts in box k: one with the right letter, preferably still in the tray (never one a hint locked)
  function hintTile(it, s, k) {
    const ok = [...it.s].map((c, j) => j).filter(j => it.s[j] == it.w[k] && !(s.sl.indexOf(j) >= 0 && s.sl.indexOf(j) < s.lk));
    const free = ok.filter(j => s.sl.indexOf(j) < 0);
    return (free.length ? free : ok)[0];
  }
  // check a full row: 'ok', or the boxes whose letters are wrong
  function check(it, s) {
    const got = s.sl.map(t => it.s[t]).join('');
    return got == it.w ? 'ok' : s.sl.map((t, k) => it.s[t] != it.w[k] ? k : -1).filter(k => k >= 0);
  }
  const cap = ch => ch.toUpperCase();
  function hintText(p, s, t) {
    const it = p.items[s.i], f = cap(it.w[0]), l = cap(it.w[it.w.length - 1]);
    if (t == 1) return (p.b == 'B' ? `Say it slowly: ${it.w}. ` : '') + `It starts with ${f} and ends with ${l}.`;
    if (t == 2) return `${f} goes first.`;
    return 'Here is the next letter.';
  }
  const ASK = { B: 'Put the letters in order to spell the picture.', C: 'Put the letters in order to make the missing word.', D: 'Put the letters in order to make the missing word.' };

  /* ---------- the screen ---------- */
  function mount(el, p, api) {
    let st = api.loadState();
    if (!fit(p, st)) st = fresh(p);
    let alive = true, msg = '', mk = '', done = false, busy = false, tmo = 0;
    const say = (t, kind, speak) => {
      msg = t;
      mk = kind || '';
      const m = el.querySelector('.us-msg');
      if (m) { m.textContent = t; m.className = 'us-msg' + (mk ? ' ' + mk : ''); }
      if (speak) api.say(t);
    };
    const it = () => p.items[st.i];
    const clueTxt = () => p.b == 'B' ? ASK.B : it().c.replace('___', 'blank');
    function card() {
      const x = it(), dots = p.items.map((_, k) => `<i class="${k < st.i ? 'on' : k == st.i ? 'now' : ''}"></i>`).join('');
      const body = p.b == 'B' ? `<div class="us-pic">${picFor(x.w, '')}</div>` :
        `<p class="us-clue">${esc(x.c).replace('___', '<span class="us-gap" aria-label="blank"></span>')}</p>`;
      return `<div class="us-card"><div class="us-dots" aria-label="Word ${st.i + 1} of ${p.items.length}">${dots}</div>${body}` +
        `${UI.ibtn('speak', 'Read it to me', { size: 'sm', cls: 'us-spk' })}</div>`;
    }
    function boxes() {
      const x = it();
      return st.sl.map((t, k) => t < 0 ? `<button class="us-box" data-k="${k}" aria-label="Box ${k + 1}, empty"></button>` :
        `<button class="us-box full${k < st.lk ? ' lk' : ''}" data-k="${k}" aria-label="Box ${k + 1}: ${cap(x.s[t])}"${k < st.lk ? ' disabled' : ''}>` +
        `<span>${cap(x.s[t])}</span></button>`).join('');
    }
    function tiles() {
      const x = it();
      return [...x.s].map((ch, t) => st.sl.includes(t) ? `<span class="us-tile gone" aria-hidden="true"></span>` :
        `<button class="us-tile" data-t="${t}" aria-label="Letter ${cap(ch)}"><span>${cap(ch)}</span></button>`).join('');
    }
    function render() {
      const L = it().w.length;
      el.innerHTML = `<div class="us us-${p.b}${L > 6 ? ' long' : ''}" style="--len:${L}">${card()}<p class="us-msg" aria-live="polite"></p>` +
        `<div class="us-row us-boxes" role="group" aria-label="Your word">${boxes()}</div>` +
        `<div class="us-row us-tray" role="group" aria-label="Letters">${tiles()}</div></div>`;
      el.querySelector('.us-spk').onclick = () => api.say(p.b == 'B' ? msg : clueTxt());
      el.querySelectorAll('.us-tile[data-t]').forEach(b => b.onclick = () => tapTile(+b.dataset.t));
      el.querySelectorAll('.us-box.full:not(.lk)').forEach(b => b.onclick = () => tapBox(+b.dataset.k));
      say(msg || ASK[p.b], mk);
      fitRows();
    }
    // as many tiles in a row as fit, the rows balanced (8 letters on a phone: 4 and 4, not 6 and 2)
    function fitRows() {
      const u = el.querySelector('.us'), m = el.querySelector('.us-msg');
      if (!u || !m.clientWidth) return;
      const ts = parseFloat(getComputedStyle(u).getPropertyValue('--ts')) || 56, L = it().w.length;
      const fit = Math.max(1, Math.floor((m.clientWidth - 20 + 8) / (ts + 8))), rows = Math.ceil(L / fit);
      u.style.setProperty('--cols', Math.ceil(L / rows));
    }
    const onResize = () => { if (alive) fitRows(); };
    addEventListener('resize', onResize);
    function tapTile(t) {
      if (!alive || done || busy || st.sl.includes(t)) return;
      const k = st.sl.indexOf(-1);
      if (k < 0) return;
      st.sl[k] = t;
      SFX.key(1 + (k % 8));
      after();
    }
    function tapBox(k) {
      if (!alive || done || busy || k < st.lk || st.sl[k] < 0) return;
      st.sl[k] = -1;
      api.sfx.click();
      api.saveState(st);
      render();
    }
    // after a tile goes in: a full row is checked
    function after() {
      if (st.sl.includes(-1)) { api.saveState(st); return render(); }
      const r = check(it(), st);
      if (r == 'ok') return solved();
      st.miss++;
      api.sfx.wrong();
      busy = true;
      render(); // the full row, its wrong boxes shaking, for a moment
      el.querySelectorAll('.us-box').forEach(b => { b.disabled = true; if (r.includes(+b.dataset.k)) b.classList.add('no'); });
      say(r.length == st.sl.length - st.lk ? 'Not quite. Try another order!' : 'Not quite. The letters that fit stay in their boxes.', 'try');
      r.forEach(k => { st.sl[k] = -1; }); // saved at once, so leaving mid-shake resumes with them back in the tray
      api.saveState(st);
      tmo = setTimeout(() => { busy = false; if (alive) render(); }, 700);
    }
    function solved() {
      const x = it();
      busy = true;
      render();
      el.querySelector('.us-boxes').classList.add('ok');
      el.querySelectorAll('.us-box').forEach(b => { b.disabled = true; });
      api.sfx.right();
      say(`Yes! ${x.w.toUpperCase()}`, 'good');
      api.say(x.w);
      if (st.i == p.items.length - 1) {
        done = true;
        api.win({ mistakes: st.miss, note: [p.items.map(y => y.w).join(', ')] });
        return;
      }
      st.i++;
      st.sl = Array(it().w.length).fill(-1);
      st.lk = 0;
      st.h = 0;
      api.saveState(st);
      tmo = setTimeout(() => {
        busy = false;
        if (!alive) return;
        msg = '';
        mk = '';
        render();
      }, 1100);
    }
    if (st.h) { msg = hintText(p, st, st.h); mk = 'hint'; }
    render();
    if (api.band == 'B' && st.i == 0 && !st.sl.some(t => t >= 0) && !st.h) api.say(ASK.B);
    return {
      hint() {
        if (done || !alive || busy) return false;
        const t = Math.min(3, st.h + 1), x = it();
        if (t == 1) {
          st.h = 1;
          api.saveState(st);
          say(hintText(p, st, 1), 'hint', true);
          return true;
        }
        const k = st.lk;
        if (k >= x.w.length) return false;
        placeAt(st, k, hintTile(x, st, k));
        st.lk = k + 1;
        st.h = t;
        say(hintText(p, st, t), 'hint', true);
        if (!st.sl.includes(-1) && check(x, st) == 'ok') { solved(); return true; }
        if (!st.sl.includes(-1)) { // full but wrong: the boxes after the hint go back
          for (let j = st.lk; j < st.sl.length; j++) if (x.s[st.sl[j]] != x.w[j]) st.sl[j] = -1;
        }
        api.saveState(st);
        render();
        return true;
      },
      destroy() { alive = false; clearTimeout(tmo); removeEventListener('resize', onResize); },
    };
  }

  return { make, solve, mount, fit, fresh, pool, dict, mix, order, check, placeAt, hintTile, hintText, TIER, SRC, tierOf, key };
})();

BT.reg({
  id: 'scramble', // name, icon, bands, allow, rules: BT.CAT in 74-teasers.js (P6-03: Home and the hub need them before this file loads)
  make: US.make, mount: US.mount, solve: US.solve,
});
/* Memory Match words (P3-14, BRAIN_TEASERS 5.9). Data only; read by src/js/82-bt-memory.js inside functions (A11).
   themes: picture names (emoji fallback in RIDDLES.pics, src/data/d-riddles.js) for band A picture-picture and band B word-picture.
   syn: band C synonym pairs; no word is a synonym of a word in another pair, so every card has exactly one partner.
   roots: band D word roots and their meaning; no two meanings overlap (hear / sound, write / draw were left out for that).
   Band C Spanish-English pairs come from SPN (src/js/34-gen-es.js); fractions, decimals, percents, numbers and dots are made in code. */
var MEMW = {
  themes: {
    animals: ['cat', 'dog', 'pig', 'duck', 'frog', 'fish', 'hen', 'cow', 'owl', 'bee', 'snail', 'turtle', 'mouse', 'elephant',
      'giraffe', 'penguin', 'octopus', 'ant'],
    food: ['apple', 'banana', 'cookie', 'cake', 'milk', 'cheese', 'grapes', 'egg', 'bread', 'pizza', 'watermelon', 'icecream'],
    toys: ['ball', 'drum', 'kite', 'teddy', 'robot', 'gift', 'hat', 'cup', 'bed', 'book', 'bell', 'crown', 'dice'],
    go: ['car', 'bus', 'bike', 'ship', 'rocket', 'plane', 'tractor', 'helicopter', 'fire-engine'],
    sky: ['sun', 'moon', 'star', 'cloud', 'rainbow', 'tree', 'flower', 'snowman', 'web', 'shell'],
  },
  syn: [['big', 'large'], ['small', 'tiny'], ['happy', 'glad'], ['sad', 'unhappy'], ['fast', 'quick'], ['start', 'begin'],
    ['end', 'finish'], ['shut', 'close'], ['smart', 'clever'], ['angry', 'mad'], ['loud', 'noisy'], ['jump', 'leap'],
    ['shout', 'yell'], ['rock', 'stone'], ['gift', 'present'], ['easy', 'simple'], ['sick', 'ill'], ['cold', 'chilly'],
    ['talk', 'speak'], ['wet', 'damp']],
  roots: [['bio', 'life'], ['geo', 'earth'], ['tele', 'far'], ['micro', 'small'], ['phon', 'sound'], ['graph', 'write'],
    ['aqua', 'water'], ['astro', 'star'], ['chron', 'time'], ['port', 'carry'], ['therm', 'heat'], ['photo', 'light'],
    ['auto', 'self'], ['dent', 'tooth'], ['spect', 'look'], ['tri', 'three'], ['cent', 'hundred'], ['multi', 'many'],
    ['mono', 'one'], ['rupt', 'break'], ['struct', 'build'], ['cycl', 'circle'], ['manu', 'hand']],
};
/* Robot Path worlds for bands C and D (P3-13, BRAIN_TEASERS 5.8). GENERATED by `node tools/puzzles/build-banks.js robot` from
   seed 'star-school-robot-1': do not edit by hand; change the generator (tools/puzzles/robot.js) and rerun it. Same seed, same file.
   PUZ.robot[band] = [36 worlds], 3 per level in level order (level L is entries 3(L-1) to 3L-1). Each world is
   'n|cells|start|facing|goal|par|kit|main|fn|template': cells n*n characters (. open, # wall) in reading order; facing
   0 up, 1 right, 2 down, 3 left; kit = blocks added to forward, turns and repeat (u repeat until wall, f the function);
   main and fn = the intended program, a shortest one (fw tl tr, r2..r9 repeat N, uw repeat until wall, en end of a loop,
   fn call the function); par = its blocks. tools/test.js proves par with its own search. */
var PUZ = PUZ || {};
PUZ.robot = {
  C: [
    '6|##################......############|18|1|23|2||r5 fw en||line',
    '6|####.#####.#####.#####.#####.#####.#|34|0|4|2||r5 fw en||line',
    '6|##.#####.#####.#####.#####.#####.###|2|1|32|3||tr r5 fw en||line',
    '6|############......##################|17|0|12|3||tl r5 fw en||line',
    '6|##############################......|30|0|35|3||tr r5 fw en||line',
    '6|########################......######|29|2|24|3||tr r5 fw en||line',
    '6|....#####.#####.#####.#####.#####.##|0|1|33|5||r3 fw en tr r5 fw en||turn',
    '6|######......#####.#####.#####.######|29|0|6|5||r3 fw en tl r5 fw en||turn',
    '6|.....#####.#####.#####.#############|22|0|0|5||r3 fw en tl r4 fw en||turn',
    '6|######.#####..#####..#####..#####..#|6|2|34|5||r4 fw tl fw tr en||stairs',
    '6|#######..#####..#####..#####..#####.|7|1|35|5||r4 fw tr fw tl en||stairs',
    '6|######..#####..#####..#####..#####.#|34|0|6|5||r4 fw tl fw tr en||stairs',
    '6|#########..###..###..###..####.#####|30|3|10|6||tr r4 fw tr fw tl en||stairs',
    '6|.#####..#####..#####..#####..#####..|0|2|35|5||r5 fw tl fw tr en||stairs',
    '6|..#####..#####..#####..#####..#####.|0|0|35|6||tr r5 fw tr fw tl en||stairs',
    '6|#.....#####.#####.#####.#####.######|1|1|29|4||r2 r4 fw en tr en||turn',
    '6|#################.#####.#####.#.....|31|1|17|4||r2 r4 fw en tl en||turn',
    '6|.#####.#####.#####.#####......######|29|3|0|4||r2 r5 fw en tr en||turn',
    '6|#.....#.#####.###.#.###.#.....######|5|3|17|4||r4 r4 fw en tl en||ring',
    '6|....#..####..####..####..####.......|5|2|3|4||r4 r5 fw en tr en||ring',
    '6|##....##.#####.##.##....############|5|3|17|4||r4 r3 fw en tl en||ring',
    '6|####..####.####..####.#####.########|5|3|27|6||r2 fw tl fw fw tr en||stairs',
    '6|#############...#####...#####.######|29|0|13|6||r2 fw tl fw fw tr en||stairs',
    '6|###.#####.#####..#####.#####..######|29|3|3|6||r2 fw tr fw fw tl en||stairs',
    '6|######...#####...#####.#############|6|1|22|6||r2 fw fw tr fw tl en||stairs',
    '6|###...#...###.######################|13|0|5|6||r2 fw tr fw fw tl en||stairs',
    '6|##########.#####.####..####.####..##|32|1|10|6||r2 fw tl fw fw tr en||stairs',
    '6|###.#####.#####.#####..#####..#####.|35|0|3|7||r2 fw tl fw tr en r3 fw en||stairsRun',
    '6|###########.####..###..####.#####.##|11|2|33|7||r2 fw tr fw tl en r2 fw en||stairsRun',
    '6|############...#####..#####..#######|28|3|12|7||r2 fw tr fw tl en r2 fw en||stairsRun',
    '6|#.##.##.##.##.##.##.##.##.##.##....#|1|2|4|7||r2 r5 fw en tl r3 fw en tl en||rect',
    '6|######.......#####.#####.#####......|35|3|11|7||r2 r5 fw en tr r4 fw en tr en||rect',
    '6|######......#####.......############|6|1|18|7||r2 r5 fw en tr r2 fw en tr en||rect',
    '6|############......#####.......######|12|1|24|7||r2 r5 fw en tr r2 fw en tr en||rect',
    '6|##################......#####.......|30|1|18|7||r2 r5 fw en tl r2 fw en tl en||rect',
    '6|######.......#####.#####.#####......|11|3|35|7||r2 r5 fw en tl r4 fw en tl en||rect',
  ],
  D: [
    '8|########.........#######.#######.#######.#######.#######........|63|3|15|4|u|r3 uw fw en tr en||ringU',
    '8|#.......#.#######.#######.#######.......########################|7|3|39|4|u|r3 uw fw en tl en||ringU',
    '8|#.###.###.###.###.###.###.###.###.###.###.###.###.###.###.....##|1|2|5|4|u|r3 uw fw en tl en||ringU',
    '8|.##.####.##.####.##.####.##.####.##.####.##.####.##.####....####|0|2|3|4|u|r3 uw fw en tl en||ringU',
    '8|########......##.#######.#######.#######.#######.#######......##|61|3|13|4|u|r3 uw fw en tr en||ringU',
    '8|.....#######.###.###.###.....###################################|0|1|16|4|u|r4 uw fw en tr en||ringU',
    '8|.........######..#....#..####.#..####.#..####.#..####.#.......#.|63|0|18|4|u|r6 uw fw en tl en||spiral',
    '8|#.......#.#####.#.#...#.#.###.#.#.###.#.#.###.#.#.....#.########|55|0|19|4|u|r6 uw fw en tl en||spiral',
    '8|.........######..######..######..######..######.#######.........|56|1|40|4|u|r4 uw fw en tl en||spiral',
    '8|.#.......#.####..#.####..#.####..#.####..#.####..######.........|0|2|42|4|u|r5 uw fw en tl en||spiral',
    '8|.#.....#.#.###.#.#.###.#.#.###.#.#.###.#.#####.#.......#########|0|2|34|4|u|r5 uw fw en tl en||spiral',
    '8|#########......##.####.##.####.##....#.#######.##......#########|49|1|36|4|u|r5 uw fw en tl en||spiral',
    '8|####.#######.#######..#######..#######.#######.#######..#######.|4|2|63|6|u|r4 uw fw en tl fw tr en||stairsU',
    '8|#########..#######...#######..#######..#######..################|9|1|47|6|u|r5 uw fw en tr fw tl en||stairsU',
    '8|################...#######...#######..#######..#######..########|55|3|16|6|u|r5 uw fw en tr fw tl en||stairsU',
    '8|###############.######..#####..#####..#####..######.#######.####|59|0|15|6|u|r5 uw fw en tr fw tl en||stairsU',
    '8|########################...#######..#######..#######....########|24|1|55|6|u|r4 uw fw en tr fw tl en||stairsU',
    '8|################..#######..#######..#######...#######...########|16|1|55|6|u|r5 uw fw en tr fw tl en||stairsU',
    '8|####....###..#####..#####..#####..##############################|32|1|7|6|u|r5 uw fw en tl fw tr en||stairsU',
    '8|#####################################...####..####...###...#####|39|3|56|6|u|r4 uw fw en tl fw tr en||stairsU',
    '8|##.#######..#######..#######.#######..#######.#######.#######.##|61|0|2|6|u|r4 uw fw en tl fw tr en||stairsU',
    '8|#.#######..#######.#######..#######.#######..#######.#######.###|1|2|60|6|u|r4 uw fw en tl fw tr en||stairsU',
    '8|###.#######.#######..#######..#######..#######..#######.#######.|63|0|3|6|u|r5 uw fw en tl fw tr en||stairsU',
    '8|######..#####..####...####..####...#############################|7|3|32|6|u|r5 uw fw en tl fw tr en||stairsU',
    '8|################################..#######..#######...#######....|63|2|32|7|u|tr r4 uw fw en tr fw tl en||stairsU',
    '8|##############################..#####..###....##...#############|31|0|48|7|u|tl r4 uw fw en tl fw tr en||stairsU',
    '8|################..#######...#######...#######...################|16|0|47|7|u|tr r4 uw fw en tr fw tl en||stairsU',
    '8|#########..#######..#######..#######..#######.#######..#######.#|62|0|9|8|f|fn fw r4 fn en|fw tl fw tr|hills',
    '8|#####.######..######.######..#####..#####..#####################|5|2|41|8|f|fn fw r3 fn en|fw tr fw tl|hills',
    '8|#######.######..#####..####...####..############################|34|1|7|8|f|fn fw r3 fn en|fw tl fw tr|hills',
    '8|######..#####..#####..######.#######.######..#####..######.#####|58|0|7|10|f|r2 fn en r2 fw en r3 fn en|fw tr fw tl|hills',
    '8|###############.######..#####..###....###..#####..##############|48|1|15|10|f|r2 fn en r2 fw en r3 fn en|fw tl fw tr|hills',
    '8|###############.######..#####..#####..#####..####...####..######|56|1|15|8|f|fn fw r5 fn en|fw tl fw tr|hills',
    '8|#.#######..#######..#######.#######..#######..#######..#######..|1|3|63|10|f|tl r2 fn en fw r4 fn en|fw tl fw tr|hills',
    '8|..#######..#######..#######..#######.#######..#######..#######.#|62|3|0|10|f|tr r2 fn en fw r4 fn en|fw tl fw tr|hills',
    '8|########.#######..#######..#######..#######....#######..########|55|2|8|10|f|tr fn r2 fw en r4 fn en|fw tr fw tl|hills',
  ],
};
/* Tangram puzzles (P3-11, BRAIN_TEASERS 5.7). Written by hand; tools/test.js (check "tangrams P3-11") proves every entry exactly.
   PUZ.tangram = [puzzle, ...] in order of difficulty: level L of every band uses entry L-1 (levels past the end pick one of the
   harder half by the day's seed; with 12 or more entries each level gets its own slice, so P3-12 only has to add entries).
   A puzzle: {id, name, say, pcs}
     id    lowercase letters, unique            name  shown and spoken ("You made the house!")
     say   the spoken prompt, one short sentence for a pre-reader ("Make a house with a big roof.")
     pcs   the SOLUTION, seven placements in the order L L M S S Q P (big, big, middle, small, small triangles, square,
           parallelogram); the silhouette is the union of the placed pieces, so the puzzle is solvable by construction.
   A placement is [k, f, x, y] (TG in src/js/80-bt-tangram.js): the piece in its start position
     L (0,0) (4,0) (2,2)   M (0,0) (2,0) (0,2)   S (0,0) (2,0) (1,1)   Q (1,0) (2,1) (1,2) (0,1)   P (0,0) (2,0) (3,1) (1,1)
   (units: the big square of all seven has side 4; y points down) is flipped if f = 1 (x -> -x; only P may flip, the others
   use f = 0), turned k x 45 degrees clockwise about (0,0) (k = 0..7), then moved by (x, y).
   x and y are exact: a number (whole or half), or a pair [a, b] meaning a + b * sqrt(2)/2. Turning by 45 degrees maps a corner
   (x, y) to (h(x - y), h(x + y)) with h = sqrt(2)/2, so with pairs every corner stays exact: for corner (xa + xb h, ya + yb h)
   the turned corner is ((xb - yb)/2 + (xa - ya) h, (xb + yb)/2 + (xa + ya) h). Pieces must meet along edges (a shared corner
   alone does not join them), must not overlap, and must make one connected shape; the check compares corners exactly.
   How to write a new one: place a piece so that one of its corners lands on a corner of a piece already placed (the test prints
   every corner of a failing entry), and look at it with `node tools/shots.js bt-tg-sheet` (every silhouette and its solution).
   ORDER (P3-12): 32 puzzles, the 8 of P3-11 and 24 more, sorted by a difficulty score (written after each entry's say):
     score = the outline's length in units + half the number of its corners + the number of pieces turned 45 degrees against the
             rest + half the number of piece pairs that meet only at a corner
   A spread-out silhouette with many corners, thin parts and mixed turns is harder to read than a compact one; ties keep the older
   entry first. tools/test.js recomputes the score and checks the order. With 32 entries each level gets its own slice of 2 or 3
   puzzles (TG.pickIndex). Most of the new entries stand the square upright (odd turns); only the picture counts, not the turns. */
var PUZ = PUZ || {};
PUZ.tangram = [
  { id: 'boat', name: 'Sailboat', say: 'Make a sailboat with two sails.', // 25.16
    pcs: [[4, 0, 6, 0], [6, 0, 2, 0], [4, 0, 2, 0], [5, 0, [0, 2], [0, 2]],
      [3, 0, [0, 6], 0], [1, 0, [0, 3], [0, -1]], [3, 0, [0, 8], 0]] },
  { id: 'house', name: 'House', say: 'Make a house with a big roof.', // 25.81
    pcs: [[1, 0, 0, 0], [5, 0, [0, 4], [0, 4]], [1, 0, [0, 2], [0, -4]], [7, 0, [0, -2], 0],
      [1, 0, [0, 2], [0, -2]], [5, 0, [0, 1], [0, 1]], [5, 1, [0, 2], [0, -2]]] },
  { id: 'snail', name: 'Snail', say: 'Make a snail with a shell on its back.', // 25.99
    pcs: [[7, 0, [0, -2], [0, 4]], [1, 0, [0, 2], 0], [5, 0, [0, 2], [0, 6]], [1, 0, 0, [0, 4]],
      [7, 0, [0, 2], [0, 6]], [1, 0, [0, 5], [0, 3]], [3, 1, [0, 6], [0, 6]]] },
  { id: 'key', name: 'Key', say: 'Make a key for a door.', // 26.97
    pcs: [[5, 0, [0, 4], [0, 4]], [1, 0, 0, 0], [5, 0, [0, 8], [0, 5]], [1, 0, [0, 4], [0, 1]],
      [5, 0, [0, 8], [0, 3]], [1, 0, [0, 9], 0], [1, 1, [0, 8], [0, 3]]] },
  { id: 'kangaroo', name: 'Kangaroo', say: 'Make a kangaroo with a long tail.', // 28.14
    pcs: [[7, 0, [0, 2], [0, 4]], [1, 0, 0, [0, 2]], [5, 0, [0, 2], [0, 4]], [1, 0, [0, 6], [0, -2]],
      [3, 0, [0, 8], [0, 2]], [1, 0, [0, 7], [0, -1]], [1, 1, [0, 6], [0, 6]]] },
  { id: 'fish', name: 'Fish', say: 'Make a fish with a big tail.', // 28.31
    pcs: [[4, 0, 4, 0], [0, 0, 0, 0], [7, 0, 4, 0], [0, 0, 3, -1],
      [4, 0, 5, 1], [0, 0, 2, 1], [0, 0, 2, -2]] },
  { id: 'teapot', name: 'Teapot', say: 'Make a teapot with a spout and a lid.', // 28.49
    pcs: [[5, 0, [0, 6], [0, 6]], [1, 0, [0, 2], [0, 2]], [1, 0, [0, 4], 0], [7, 0, 0, [0, 4]],
      [5, 0, [0, 2], [0, 6]], [1, 0, [0, 4], [0, 5]], [3, 1, [0, 6], [0, 6]]] },
  { id: 'candle', name: 'Candle', say: 'Make a candle with a little flame.', // 29.47
    pcs: [[5, 0, [0, 4], [0, 6]], [1, 0, 0, [0, 2]], [5, 0, [0, 2], [0, 8]], [1, 0, 0, [0, 6]],
      [7, 0, [0, 2], [0, 8]], [1, 0, [0, 2], [0, 7]], [1, 1, [0, 3], [0, 2]]] },
  { id: 'butterfly', name: 'Butterfly', say: 'Make a butterfly with big wings.', // 29.66
    pcs: [[7, 0, [0, -4], [0, 4]], [1, 0, [0, 2], 0], [5, 0, [0, -2], [0, 6]], [5, 0, [0, 4], [0, 6]],
      [3, 0, [0, 6], [0, 4]], [1, 0, [0, 1], [0, 1]], [1, 1, [0, 4], [0, 6]]] },
  { id: 'boot', name: 'Boot', say: 'Make a boot for rainy days.', // 29.97
    pcs: [[5, 0, [0, 4], [0, 6]], [1, 0, 0, [0, 2]], [5, 0, [0, 2], [0, 8]], [1, 0, 0, [0, 6]],
      [7, 0, [0, 2], [0, 8]], [1, 0, [0, 5], [0, 5]], [1, 1, [0, 3], [0, 2]]] },
  { id: 'bird', name: 'Bird', say: 'Make a bird flying.', // 29.99
    pcs: [[7, 0, 0, [0, 4]], [3, 0, [0, 8], [0, 2]], [5, 0, [0, 2], [0, 2]], [3, 0, [0, 8], 0],
      [5, 0, [0, 4], [0, 6]], [1, 0, [0, 5], [0, -1]], [3, 0, [0, 2], [0, 4]]] },
  { id: 'fox', name: 'Fox', say: 'Make a fox face with big pointy ears.', // 30.14
    pcs: [[7, 0, [0, 2], [0, 4]], [3, 0, [0, 6], [0, 4]], [5, 0, [0, 2], [0, 4]], [1, 0, 0, 0],
      [7, 0, [0, 2], [0, 8]], [1, 0, [0, 1], [0, 5]], [1, 0, 0, [0, 2]]] },
  { id: 'umbrella', name: 'Umbrella', say: 'Make an umbrella for the rain.', // 30.31
    pcs: [[7, 0, 0, [0, 4]], [1, 0, [0, 4], 0], [5, 0, [0, 6], [0, 8]], [1, 0, [0, 8], [0, 2]],
      [5, 0, [0, 8], [0, 4]], [1, 0, [0, 5], [0, 3]], [1, 1, [0, 8], [0, 2]]] },
  { id: 'seal', name: 'Seal', say: 'Make a seal with a ball on its nose.', // 30.31
    pcs: [[5, 0, [0, 4], [0, 6]], [1, 0, 0, [0, 2]], [7, 0, [0, -2], [0, 4]], [3, 0, [0, 8], 0],
      [1, 0, [0, 4], [0, 4]], [1, 0, [0, 7], [0, -3]], [3, 1, [0, 4], [0, 4]]] },
  { id: 'plane', name: 'Plane', say: 'Make a plane flying in the sky.', // 30.31
    pcs: [[1, 0, 0, [0, -2]], [3, 0, [0, 6], [0, 4]], [3, 0, [0, 8], [0, 3]], [1, 0, 0, [0, 2]],
      [5, 0, [0, 4], [0, 4]], [1, 0, [0, 5], [0, 1]], [1, 1, [0, 4], [0, 4]]] },
  { id: 'rocket', name: 'Rocket', say: 'Make a rocket flying up to the stars.', // 30.81
    pcs: [[1, 0, 0, 0], [5, 0, [0, 4], [0, 4]], [1, 0, [0, 2], [0, -2]], [7, 0, [0, -2], [0, 4]],
      [1, 0, [0, 4], [0, 2]], [1, 0, [0, 2], [0, 3]], [3, 0, [0, 3], [0, 6]]] },
  { id: 'flag', name: 'Flag', say: 'Make a flag on a pole.', // 30.88
    pcs: [[5, 0, [0, 6], [0, 4]], [1, 0, [0, 2], 0], [7, 0, 0, [0, 2]], [3, 0, [0, 2], 0],
      [1, 0, 0, [0, 2]], [1, 0, [0, 1], [0, 3]], [1, 1, [0, 3], [0, 8]]] },
  { id: 'lightning', name: 'Lightning', say: 'Make a lightning bolt.', // 30.99
    pcs: [[3, 0, [0, 6], 0], [7, 0, 0, [0, 6]], [5, 0, [0, 2], [0, 8]], [1, 0, [0, 4], [0, -4]],
      [3, 0, [0, 6], [0, 4]], [1, 0, [0, 5], [0, 1]], [3, 0, [0, 6], [0, -2]]] },
  { id: 'pine', name: 'Pine tree', say: 'Make a pine tree.', // 31.31
    pcs: [[7, 0, [0, -2], [0, 4]], [1, 0, [0, 4], 0], [1, 0, [0, 3], [0, -2]], [5, 0, [0, 4], [0, 2]],
      [1, 0, [0, 2], [0, 2]], [1, 0, [0, 3], [0, 3]], [1, 0, [0, 2], 0]] },
  { id: 'seahorse', name: 'Seahorse', say: 'Make a seahorse.', // 31.31
    pcs: [[1, 0, 0, [0, -4]], [3, 0, [0, 4], 0], [5, 0, [0, 2], [0, -2]], [7, 0, 0, [0, 4]],
      [7, 0, [0, -2], [0, 2]], [1, 0, [0, -1], [0, 1]], [1, 1, [0, 4], [0, 6]]] },
  { id: 'camel', name: 'Camel', say: 'Make a camel with a hump.', // 31.49
    pcs: [[7, 0, 0, [0, 4]], [1, 0, [0, 4], 0], [5, 0, [0, 6], [0, 6]], [5, 0, [0, 8], [0, 4]],
      [3, 0, [0, 2], [0, 4]], [1, 0, [0, 7], [0, -1]], [3, 0, [0, 10], [0, -2]]] },
  { id: 'arrow', name: 'Arrow', say: 'Make an arrow pointing the way.', // 31.64
    pcs: [[3, 0, [0, 10], [0, 2]], [1, 0, [0, 6], [0, -2]], [7, 0, [0, -2], [0, 2]], [1, 0, 0, [0, 1]],
      [5, 0, [0, 4], [0, 3]], [1, 0, [0, 5], 0], [1, 1, [0, 4], [0, 3]]] },
  { id: 'train', name: 'Train', say: 'Make a train engine with a chimney.', // 31.8
    pcs: [[5, 0, [0, 4], [0, 4]], [1, 0, 0, 0], [5, 0, [0, 6], [0, 4]], [1, 0, [0, 4], [0, 2]],
      [7, 0, [0, 6], [0, 4]], [1, 0, [0, 7], [0, -1]], [1, 0, [0, 8], [0, 2]]] },
  { id: 'robot', name: 'Robot', say: 'Make a robot waving its arm.', // 32.31
    pcs: [[5, 0, [0, 4], [0, 6]], [1, 0, 0, [0, 2]], [7, 0, [0, -2], [0, 4]], [3, 0, [0, 2], [0, 6]],
      [5, 0, [0, 4], [0, 8]], [1, 0, [0, 2], [0, -1]], [1, 0, [0, 4], [0, 2]]] },
  { id: 'cat', name: 'Cat', say: 'Make a cat sitting up, with pointy ears and a tail.', // 32.49
    pcs: [[4, 0, 4, 4], [2, 0, 4, 0], [0, 0, 0, 2], [6, 0, 2, 0],
      [2, 0, 4, -2], [0, 0, 2, -1], [6, 0, 4, 4]] },
  { id: 'rabbit', name: 'Rabbit', say: 'Make a rabbit with a long ear and a fluffy tail.', // 32.49
    pcs: [[4, 0, 4, 4], [2, 0, 4, 0], [0, 0, 0, 2], [2, 0, 4, -2],
      [6, 0, 4, 4], [0, 0, 2, -1], [6, 0, 2, 0]] },
  { id: 'swan', name: 'Swan', say: 'Make a swan with a long neck.', // 32.66
    pcs: [[5, 0, [0, 4], [0, 4]], [3, 0, [0, 8], 0], [1, 0, [0, 4], [0, -2]], [7, 0, [0, 6], 0],
      [7, 0, [0, -4], [0, -2]], [1, 0, [0, -1], [0, -5]], [5, 1, [0, -2], [0, -2]]] },
  { id: 'duck', name: 'Duck', say: 'Make a duck swimming on a pond.', // 32.97
    pcs: [[3, 0, [0, 10], 0], [7, 0, [0, 4], [0, 6]], [5, 0, [0, 4], [0, 8]], [1, 0, 0, [0, 2]],
      [3, 0, [0, 4], [0, 4]], [1, 0, [0, 1], [0, 3]], [3, 0, [0, 6], [0, 4]]] },
  { id: 'whale', name: 'Whale', say: 'Make a whale with a big tail.', // 33.23
    pcs: [[3, 0, [0, 4], 0], [7, 0, 0, [0, 4]], [3, 0, [0, 8], [0, 3]], [1, 0, [0, 4], 0],
      [3, 0, [0, 4], [0, 4]], [1, 0, [0, 5], [0, 1]], [1, 1, [0, 5], 0]] },
  { id: 'pig', name: 'Pig', say: 'Make a pig with a curly tail.', // 33.73
    pcs: [[5, 0, [0, 4], [0, 4]], [1, 0, 0, 0], [1, 0, [0, 3], [0, -2]], [3, 0, [0, 2], [0, 4]],
      [5, 0, [0, 4], [0, 6]], [1, 0, [0, 5], 0], [1, 0, [0, -2], [0, -2]]] },
  { id: 'dinosaur', name: 'Dinosaur', say: 'Make a dinosaur with plates on its back.', // 33.97
    pcs: [[7, 0, 0, [0, 4]], [1, 0, [0, 4], 0], [5, 0, [0, 2], [0, 2]], [3, 0, [0, 2], [0, 2]],
      [5, 0, [0, 8], [0, 6]], [1, 0, [0, 2], [0, 3]], [1, 1, [0, 10], [0, 4]]] },
  { id: 'turtle', name: 'Turtle', say: 'Make a turtle out for a walk.', // 36.47
    pcs: [[7, 0, 0, 0], [1, 0, [0, 4], [0, -4]], [5, 0, 0, 0], [0, 0, [0, 1], 0],
      [0, 0, [-1, 8], -1], [0, 0, [-1, -2], [0, -2]], [0, 0, 3, 0]] },
];
/* Riddles bank (P3-14, BRAIN_TEASERS 5.9). Data only; read by src/js/81-bt-riddle.js inside functions (A11).
   RIDDLES[band] = 36 riddles, easiest first; level L (1-12) plays riddles 3(L-1) to 3L-1, so a band's set is used up before
   any riddle repeats. A riddle: {q: the riddle (read aloud), a: the answer, d: wrong choices, h: [tier 1 nudge, tier 2 strong clue]}.
     A (PK-K)  "Who am I?" / "What am I?" with 3 picture choices: a and d are picture names (RIDDLES.pics), no reading needed
     B (1-2)   simple riddles, 4 choices, each a picture with its word
     C (3-4)   wordplay, 4 word choices
     D (5-6)   lateral thinking and number riddles, 4 word choices
   Rules (checked in tools/test.js "riddles, memory, copy cat P3-14"): one clear answer; the wrong choices are different from the
   answer and from each other and are not also a fair answer; the answer (and its number word) is not in the riddle or its hints;
   sentence and riddle length per band; every word passes BAD; every picture is a picFor name with an allow-listed emoji.
   Original wording; a few are retold folk riddles. Nothing scary, rude or culturally narrow. */
var RIDDLES = {
  // picture name -> emoji fallback for picFor(name, emoji) (tools/emoji-allow.txt); names with a drawing in ART show it
  pics: {
    ant: '🐜', apple: '🍎', ball: '⚽', banana: '🍌', bat: '🦇', bed: '🛏', bee: '🐝', bell: '🔔', bike: '🚲', bird: '🐦',
    book: '📖', box: '📦', bread: '🍞', bus: '🚌', butterfly: '🦋', cake: '🎂', car: '🚗', cat: '🐱', cheese: '🧀', clock: '🕐',
    cloud: '☁', coat: '🧥', cookie: '🍪', cow: '🐄', crown: '👑', cup: '☕', dice: '🎲', dog: '🐶', dolphin: '🐬', drum: '🥁',
    duck: '🦆', ear: '👂', egg: '🥚', elephant: '🐘', 'fire-engine': '🚒', fish: '🐟', flag: '🚩', flower: '🌼', foot: '🦶',
    frog: '🐸', gift: '🎁', giraffe: '🦒', grapes: '🍇', hand: '✋', hat: '🎩', helicopter: '🚁', hen: '🐔', icecream: '🍦',
    kite: '🪁', map: '🗺', milk: '🥛', moon: '🌙', mouse: '🐭', nose: '👃', octopus: '🐙', owl: '🦉', pencil: '✏', penguin: '🐧',
    pig: '🐷', pizza: '🍕', plane: '✈', rainbow: '🌈', ring: '💍', robot: '🤖', rocket: '🚀', shell: '🐚', ship: '🚢',
    snail: '🐌', snowman: '⛄', sock: '🧦', spoon: '🥄', sponge: '🧽', star: '⭐', sun: '☀', teddy: '🧸', tent: '⛺',
    tooth: '🦷', tractor: '🚜', tree: '🌳', turtle: '🐢', watermelon: '🍉', web: '🕸',
  },
  // how a picture name is said and written when it is not the plain name
  names: { 'fire-engine': 'fire engine', icecream: 'ice cream', teddy: 'teddy bear' },
  A: [
    { q: 'I live on a farm. I say moo. I give you milk. Who am I?', a: 'cow', d: ['pig', 'duck'],
      h: ['Think of a big farm animal.', 'Moo! It has spots and eats grass.'] },
    { q: 'I wag my tail. I say woof. I love to play fetch. Who am I?', a: 'dog', d: ['cat', 'duck'],
      h: ['Think of a pet.', 'Woof, woof! It barks at the door.'] },
    { q: 'I say meow. I purr when I am happy. Who am I?', a: 'cat', d: ['dog', 'cow'],
      h: ['Think of a pet.', 'It has soft fur and long whiskers.'] },
    { q: 'I swim on the pond. I say quack. Who am I?', a: 'duck', d: ['pig', 'cat'],
      h: ['Think of a bird.', 'Quack, quack! It has webbed feet.'] },
    { q: 'I am pink. I roll in the mud. I say oink. Who am I?', a: 'pig', d: ['cow', 'hen'],
      h: ['Think of a farm animal.', 'Oink! It has a curly tail.'] },
    { q: 'I am green. I hop and I say ribbit. Who am I?', a: 'frog', d: ['duck', 'cat'],
      h: ['It lives near a pond.', 'Ribbit! It jumps from lily pad to lily pad.'] },
    { q: 'I live on a farm. I lay eggs. I say cluck. Who am I?', a: 'hen', d: ['pig', 'dog'],
      h: ['Think of a bird on a farm.', 'Cluck, cluck! It sits on its eggs to keep them warm.'] },
    { q: 'I buzz from flower to flower. I make honey. Who am I?', a: 'bee', d: ['fish', 'cow'],
      h: ['It is a small bug that flies.', 'Buzz, buzz! It has yellow and black stripes.'] },
    { q: 'I am awake at night. I say hoo, hoo. Who am I?', a: 'owl', d: ['duck', 'pig'],
      h: ['Think of a bird.', 'It has big round eyes and sits in a tree at night.'] },
    { q: 'I live in the water. I have fins, not legs. Who am I?', a: 'fish', d: ['dog', 'hen'],
      h: ['It swims.', 'It has scales and swims all day long.'] },
    { q: 'I am a long yellow fruit. Monkeys love me. What am I?', a: 'banana', d: ['apple', 'grapes'],
      h: ['Think of a fruit.', 'You peel it before you eat it.'] },
    { q: 'I am red and crunchy. I grow on a tree. What am I?', a: 'apple', d: ['banana', 'cheese'],
      h: ['Think of a fruit.', 'It is round. It crunches when you bite it.'] },
    { q: 'I am big and hot. I shine in the sky all day. What am I?', a: 'sun', d: ['moon', 'cake'],
      h: ['Look up in the sky.', 'It keeps us warm in the day.'] },
    { q: 'I shine in the night sky. Sometimes I am round and sometimes I am thin. What am I?', a: 'moon', d: ['sun', 'tree'],
      h: ['Look up at night.', 'It glows at night. Sometimes it looks like a smile.'] },
    { q: 'I twinkle in the dark sky. When you draw me, I have five points. What am I?', a: 'star', d: ['sun', 'ball'],
      h: ['Look up at night.', 'Twinkle, twinkle, little ...'] },
    { q: 'I am very slow. I carry my house on my back. Who am I?', a: 'snail', d: ['bee', 'dog'],
      h: ['It is a small animal.', 'It has a shell and leaves a shiny trail.'] },
    { q: 'I am big and gray. I have a long trunk. Who am I?', a: 'elephant', d: ['mouse', 'duck'],
      h: ['Think of a very big animal.', 'It sprays water with its long nose.'] },
    { q: 'I have a very long neck. I eat leaves from tall trees. Who am I?', a: 'giraffe', d: ['pig', 'frog'],
      h: ['Think of a very tall animal.', 'It has spots and the longest neck of all.'] },
    { q: 'I am a bird, but I cannot fly. I swim in icy water. Who am I?', a: 'penguin', d: ['owl', 'cat'],
      h: ['It lives where it is very cold.', 'It is black and white and waddles on the ice.'] },
    { q: 'I have a hard shell. I walk slowly and I can swim. Who am I?', a: 'turtle', d: ['bee', 'cat'],
      h: ['It is a slow animal.', 'It can hide its head inside its shell.'] },
    { q: 'A hen lays me. You can crack me. A chick can come out of me. What am I?', a: 'egg', d: ['apple', 'ball'],
      h: ['Think of breakfast.', 'It is white or brown on the outside and yellow in the middle.'] },
    { q: 'I am sweet. On your birthday I have candles on top. What am I?', a: 'cake', d: ['bread', 'milk'],
      h: ['Think of a party.', 'You blow out the candles on it and make a wish.'] },
    { q: 'I am tall. I have leaves. Birds build nests in me. What am I?', a: 'tree', d: ['car', 'cake'],
      h: ['Look outside in the park.', 'It has a trunk and branches.'] },
    { q: 'I grow in a garden. I smell nice. Bees visit me. What am I?', a: 'flower', d: ['hat', 'bus'],
      h: ['It grows in the ground.', 'It has pretty petals of many colors.'] },
    { q: 'I come after the rain. I have many colors. I look like a bridge in the sky. What am I?', a: 'rainbow', d: ['moon', 'tree'],
      h: ['Look up when the sun comes out after a shower.', 'Red, orange, yellow, green, blue and purple, all in an arch.'] },
    { q: 'Children make me out of snow. I have a carrot nose. What am I?', a: 'snowman', d: ['teddy', 'robot'],
      h: ['Think of winter.', 'It melts when the sun comes out.'] },
    { q: 'I am round. You can kick me, throw me and bounce me. What am I?', a: 'ball', d: ['box', 'hat'],
      h: ['Think of a toy.', 'It bounces up and down.'] },
    { q: 'I am soft and furry. I am a toy. I sleep in your bed with you. What am I?', a: 'teddy', d: ['ball', 'drum'],
      h: ['Think of a cuddly toy.', 'It is a toy bear.'] },
    { q: 'Hit me with sticks. Boom, boom, boom! What am I?', a: 'drum', d: ['cup', 'ball'],
      h: ['It makes music.', 'Bang it to make a loud sound.'] },
    { q: 'I have two wheels. You push my pedals to go. What am I?', a: 'bike', d: ['car', 'bus'],
      h: ['You ride it.', 'It has two wheels and a bell.'] },
    { q: 'I zoom up into space. Three, two, one, blast off! What am I?', a: 'rocket', d: ['car', 'ship'],
      h: ['It goes very, very high.', 'It flies all the way to the moon.'] },
    { q: 'I float on the sea. I carry people across the water. What am I?', a: 'ship', d: ['car', 'bike'],
      h: ['It goes on water.', 'It is a very big boat.'] },
    { q: 'You sleep on me at night. I have a pillow and a blanket. What am I?', a: 'bed', d: ['cup', 'car'],
      h: ['Think of your bedroom.', 'You lie down on it to sleep.'] },
    { q: 'You wear me on your head. I keep the sun off your face. What am I?', a: 'hat', d: ['sock', 'cup'],
      h: ['You wear it.', 'It goes on top of your head.'] },
    { q: 'I have a face and two hands. I tell you the time. What am I?', a: 'clock', d: ['book', 'cup'],
      h: ['Look on the wall.', 'Tick, tock, tick, tock!'] },
    { q: 'I am white and hard. I live in your mouth. You brush me. What am I?', a: 'tooth', d: ['nose', 'hand'],
      h: ['It is a part of you.', 'You chew your food with it.'] },
  ],
  B: [
    { q: 'What has hands but cannot clap?', a: 'clock', d: ['book', 'bell', 'sock'],
      h: ['Its hands move round and round.', 'It tells you the time.'] },
    { q: 'What has to be broken before you can use it?', a: 'egg', d: ['cup', 'box', 'ball'],
      h: ['Think of breakfast.', 'A hen lays it.'] },
    { q: 'I have a trunk, but I am not an elephant. I have leaves, but I am not a book. What am I?', a: 'tree', d: ['elephant', 'book', 'flower'],
      h: ['It grows in the park.', 'Birds build nests in its branches.'] },
    { q: 'I come out at night. I twinkle far, far away. What am I?', a: 'star', d: ['sun', 'kite', 'bell'],
      h: ['Look up at night.', 'Twinkle, twinkle, little ...'] },
    { q: 'I am full of holes, but I can still hold water. What am I?', a: 'sponge', d: ['book', 'sock', 'hat'],
      h: ['You use it to wash.', 'It is soft and soaks up water.'] },
    { q: 'I have four legs, but I cannot walk. You sleep on me. What am I?', a: 'bed', d: ['cat', 'cup', 'kite'],
      h: ['Think of your bedroom.', 'It has a pillow and a blanket.'] },
    { q: 'I have a carrot nose and coal eyes. When the sun comes out, I melt. What am I?', a: 'snowman', d: ['teddy', 'robot', 'cake'],
      h: ['Think of winter.', 'Children build it out of snow.'] },
    { q: 'I have a sharp point. I help you write and draw. You can erase what I make. What am I?', a: 'pencil', d: ['spoon', 'sock', 'flag'],
      h: ['You use it at school.', 'It often has an eraser on its end.'] },
    { q: 'I show up when the sun shines after the rain. I have many colors. What am I?', a: 'rainbow', d: ['cloud', 'moon', 'kite'],
      h: ['Look up in the sky.', 'It is a colorful arch.'] },
    { q: 'Ding, dong! I ring to tell you that someone is at the door. What am I?', a: 'bell', d: ['drum', 'kite', 'sock'],
      h: ['Listen for it.', 'You press a button by the door to make it ring.'] },
    { q: 'I am cold and sweet. I sit in a cone. Eat me fast before I melt! What am I?', a: 'icecream', d: ['cake', 'cookie', 'milk'],
      h: ['Think of a treat on a hot day.', 'It comes in scoops.'] },
    { q: 'I start as a little crawling bug. Then I sleep in a case. I wake up with pretty wings. What am I?', a: 'butterfly', d: ['bee', 'bird', 'snail'],
      h: ['It flies from flower to flower.', 'A caterpillar turns into one.'] },
    { q: 'I sleep upside down all day. At night I fly out to catch bugs. What am I?', a: 'bat', d: ['duck', 'frog', 'fish'],
      h: ['It flies at night.', 'It hangs by its feet in a cave.'] },
    { q: 'I live in the sea. I have eight long arms. What am I?', a: 'octopus', d: ['fish', 'dolphin', 'turtle'],
      h: ['It has lots of arms.', 'It can squirt ink to hide.'] },
    { q: 'A spider spins me out of silk. I catch flies. What am I?', a: 'web', d: ['box', 'tent', 'kite'],
      h: ['Look in a corner of the shed.', 'It is sticky and has lots of thin threads.'] },
    { q: 'You sleep in me when you go camping. I fold up small. What am I?', a: 'tent', d: ['box', 'car', 'ship'],
      h: ['Think of camping.', 'You put it up with poles and pegs.'] },
    { q: 'I am made from milk. I am yellow and I may have holes. Mice love me. What am I?', a: 'cheese', d: ['bread', 'egg', 'cake'],
      h: ['It is a food.', 'You put it on pizza.'] },
    { q: 'I have a spine, but I have no bones. I am full of pages. What am I?', a: 'book', d: ['fish', 'hand', 'bed'],
      h: ['You read it.', 'It has a cover and a story inside.'] },
    { q: 'You wear me over your clothes when it is cold outside. What am I?', a: 'coat', d: ['crown', 'ring', 'drum'],
      h: ['You wear it.', 'It has sleeves and buttons.'] },
    { q: 'I am up in the sky. I give you light and keep you warm. What am I?', a: 'sun', d: ['moon', 'cloud', 'kite'],
      h: ['Look up in the day.', 'It is a big, hot ball of glowing gas far away.'] },
    { q: 'I float in the sky. I am white and fluffy. Sometimes I bring rain. What am I?', a: 'cloud', d: ['sun', 'star', 'kite'],
      h: ['Look up in the sky.', 'It looks like cotton wool.'] },
    { q: 'I am round and flat. I have cheese and sauce on top. You eat me in slices. What am I?', a: 'pizza', d: ['cake', 'apple', 'milk'],
      h: ['It is a food.', 'It is baked in a very hot oven.'] },
    { q: 'I am green on the outside and red on the inside. I have black seeds. What am I?', a: 'watermelon', d: ['apple', 'banana', 'cheese'],
      h: ['It is a fruit.', 'It is big, round and very juicy.'] },
    { q: 'I have six sides and lots of dots. You roll me in games. What am I?', a: 'dice', d: ['ball', 'cup', 'book'],
      h: ['You play games with it.', 'Roll it to see how many steps to move.'] },
    { q: 'You find me on the beach. Hold me to your ear to hear the sea. What am I?', a: 'shell', d: ['ball', 'hat', 'bus'],
      h: ['Look on the sand.', 'A sea animal once lived inside it.'] },
    { q: 'I am made of metal. I beep and do what I am told. I am not alive. What am I?', a: 'robot', d: ['teddy', 'dog', 'cat'],
      h: ['It is a machine.', 'It has lights, buttons and metal arms.'] },
    { q: 'I am tiny. I live in a hill with lots of friends. I can carry big crumbs. What am I?', a: 'ant', d: ['dog', 'cow', 'fish'],
      h: ['It is a small bug.', 'It walks in a long line with the others.'] },
    { q: 'I work on a farm. I have big back wheels. I pull heavy things. What am I?', a: 'tractor', d: ['bus', 'bike', 'ship'],
      h: ['It is on a farm.', 'A farmer drives it across the fields.'] },
    { q: 'I race to help. I am red, with a long ladder and a loud siren. What am I?', a: 'fire-engine', d: ['bus', 'tractor', 'bike'],
      h: ['It helps people.', 'It carries water to put out fires.'] },
    { q: 'I fly, but I have no wings. My blades spin round on top. What am I?', a: 'helicopter', d: ['plane', 'bird', 'kite'],
      h: ['It flies.', 'It can go straight up and straight down.'] },
    { q: 'A king or a queen wears me on their head. I am gold and shiny. What am I?', a: 'crown', d: ['ring', 'sock', 'cup'],
      h: ['Think of a castle.', 'It has points and jewels.'] },
    { q: 'I am baked in an oven. You slice me and spread butter or jam on me. What am I?', a: 'bread', d: ['cheese', 'egg', 'apple'],
      h: ['It is a food.', 'You make sandwiches with it.'] },
    { q: 'I have four fingers and a thumb. I help you hold things. What am I?', a: 'hand', d: ['foot', 'nose', 'ear'],
      h: ['It is a part of you.', 'You wave it to say hello.'] },
    { q: 'I fly high on a long string on a windy day. What am I?', a: 'kite', d: ['ball', 'ship', 'bird'],
      h: ['Take it to the park.', 'It has a long tail and dances in the wind.'] },
    { q: 'I show you the way. I have roads and rivers, but I am flat. What am I?', a: 'map', d: ['kite', 'flag', 'cup'],
      h: ['You use it on a trip.', 'It shows where places are.'] },
    { q: 'I am wrapped in paper with a bow. You open me on your birthday. What am I?', a: 'gift', d: ['cake', 'moon', 'tree'],
      h: ['Think of a party.', 'There is a surprise inside.'] },
  ],
  C: [
    { q: 'What has lots of keys but cannot open a single lock?', a: 'a piano', d: ['a door', 'a car', 'a box'],
      h: ['Think of music.', 'You press its black and white keys to play a tune.'] },
    { q: 'What has a neck but no head?', a: 'a bottle', d: ['a giraffe', 'a ball', 'a book'],
      h: ['Think of something you drink from.', 'You pour juice out of its narrow top.'] },
    { q: 'What has one eye but cannot see?', a: 'a needle', d: ['an owl', 'a cat', 'a spoon'],
      h: ['Think of sewing.', 'Thread goes through its tiny hole.'] },
    { q: 'What gets wetter the more it dries?', a: 'a towel', d: ['the sun', 'the wind', 'a cloud'],
      h: ['Think of bath time.', 'You use it after a shower.'] },
    { q: 'What can you catch but never throw?', a: 'a cold', d: ['a ball', 'a stick', 'a stone'],
      h: ['It is not a thing you can hold.', 'It can make you sneeze and cough.'] },
    { q: 'What goes up every year but never comes down?', a: 'your age', d: ['a ball', 'a kite', 'a plane'],
      h: ['It changes on your birthday.', 'It is how old you are.'] },
    { q: 'What has many teeth but cannot bite?', a: 'a comb', d: ['a shark', 'a dog', 'a lion'],
      h: ['Think of your hair.', 'You pull it through your hair to make it neat.'] },
    { q: 'What can travel around the world while staying in a corner?', a: 'a stamp', d: ['a plane', 'a ship', 'a bird'],
      h: ['Think of letters in the mail.', 'It sits in the corner of an envelope.'] },
    { q: 'What is full of holes but still catches fish?', a: 'a net', d: ['a bucket', 'a fishing rod', 'a boat'],
      h: ['Think of fishing.', 'It is made of string tied in knots.'] },
    { q: 'The more you take, the more you leave behind. What are they?', a: 'footsteps', d: ['cookies', 'coins', 'books'],
      h: ['Think of walking.', 'You leave them in the sand or the snow.'] },
    { q: 'What belongs to you, but other people use it more than you do?', a: 'your name', d: ['your bike', 'your bed', 'your toys'],
      h: ['Other people call it out.', 'Your friends say it when they call you.'] },
    { q: 'What runs but never walks, and has a bed but never sleeps?', a: 'a river', d: ['a dog', 'a clock', 'a horse'],
      h: ['Think of water.', 'It flows all the way to the sea.'] },
    { q: 'I have cities but no houses, forests but no trees, and water but no fish. What am I?', a: 'a map', d: ['a book', 'a zoo', 'a park'],
      h: ['You use it to find your way.', 'It shows places, drawn flat on paper.'] },
    { q: 'What has a thumb and four fingers but is not alive?', a: 'a glove', d: ['a hand', 'a sock', 'a hat'],
      h: ['You wear it.', 'You put it on to keep your hand warm on a cold day.'] },
    { q: 'What kind of room has no doors and no windows?', a: 'a mushroom', d: ['a bedroom', 'a classroom', 'a bathroom'],
      h: ['This room is not in a house.', 'It grows in the forest after the rain.'] },
    { q: 'What can fill a whole room but takes up no space?', a: 'light', d: ['water', 'boxes', 'a bed'],
      h: ['Think of what helps you see.', 'You switch it on when it is dark.'] },
    { q: 'What has a head and a tail but no body?', a: 'a coin', d: ['a snake', 'a dog', 'a fish'],
      h: ['You can flip it.', 'You can buy things with it.'] },
    { q: 'What building has the most stories?', a: 'a library', d: ['a house', 'a garage', 'a shed'],
      h: ['A story can be a floor or a book.', 'You borrow books there.'] },
    { q: 'What has words but never speaks?', a: 'a book', d: ['a parrot', 'a radio', 'a teacher'],
      h: ['Think of reading.', 'It has pages and a cover.'] },
    { q: 'What gets bigger the more you take away from it?', a: 'a hole', d: ['a cake', 'a pile', 'a bucket'],
      h: ['Think of digging.', 'You dig it with a spade.'] },
    { q: 'What can you break without ever touching it?', a: 'a promise', d: ['a plate', 'a glass', 'a stick'],
      h: ['It is something you say.', 'You say you will do something, and then you must do it.'] },
    { q: 'What goes through towns and up hills but never moves?', a: 'a road', d: ['a car', 'a bus', 'a horse'],
      h: ['Cars drive on it.', 'It is made of stone and tar.'] },
    { q: 'What has ears but cannot hear?', a: 'corn', d: ['a rabbit', 'a dog', 'a cat'],
      h: ['It is a plant.', 'It is yellow and you can eat it off the cob.'] },
    { q: 'What has a tongue but cannot taste, and goes on your foot?', a: 'a shoe', d: ['a sock', 'a glove', 'a hat'],
      h: ['You wear it.', 'You tie its laces.'] },
    { q: 'I am an odd number. Take away one letter and I become even. What number am I?', a: 'seven', d: ['three', 'five', 'nine'],
      h: ['Spell each number.', 'Take away the first letter and read what is left.'] },
    { q: 'Which letter of the alphabet is a drink?', a: 'T', d: ['B', 'C', 'I'],
      h: ['Say each letter out loud.', 'It sounds like a hot drink you can have with milk.'] },
    { q: 'What kind of tree can you carry in your hand?', a: 'a palm', d: ['an oak', 'a pine', 'an apple tree'],
      h: ['Look at your hand.', 'It is also the name of the inside of your hand.'] },
    { q: 'What goes up when the rain comes down?', a: 'an umbrella', d: ['a kite', 'a balloon', 'a flag'],
      h: ['It keeps you dry.', 'You open it over your head.'] },
    { q: 'What has one head, one foot and four legs?', a: 'a bed', d: ['a dog', 'a chair', 'a horse'],
      h: ['You use it every night.', 'You lay your head on its pillow.'] },
    { q: 'In a big cave I repeat everything you shout, but I have no mouth. What am I?', a: 'an echo', d: ['a bat', 'a bell', 'a drum'],
      h: ['Listen in a cave or a valley.', 'It is your own voice bouncing back.'] },
    { q: 'What is at the end of time and at the end of space?', a: 'the letter E', d: ['the letter T', 'the letter S', 'the moon'],
      h: ['Look at the words, not at the sky.', 'Spell time and space. How do they end?'] },
    { q: 'I am tall when I am young and short when I am old. I glow. What am I?', a: 'a candle', d: ['a tree', 'a pencil', 'a flower'],
      h: ['It gives light.', 'You light it on a birthday cake.'] },
    { q: 'I make you cry, but I never tell a sad story. What am I?', a: 'an onion', d: ['a movie', 'a sad book', 'a teddy bear'],
      h: ['It is a vegetable.', 'You cut it up and your eyes water.'] },
    { q: 'I let light in but keep the wind out. You can see through me. What am I?', a: 'a window', d: ['a door', 'a wall', 'a curtain'],
      h: ['Look at your house.', 'It is made of glass.'] },
    { q: 'What starts with E, ends with E, and has only one letter inside?', a: 'an envelope', d: ['an eagle', 'an engine', 'an elephant'],
      h: ['Think of the mail.', 'You put a letter inside it before you post it.'] },
    { q: 'I follow you all day, but I vanish in the dark. What am I?', a: 'your shadow', d: ['your dog', 'your cat', 'your friend'],
      h: ['Stand in the sun.', 'It is dark and shaped just like you.'] },
  ],
  D: [
    { q: 'Some months have 31 days and some have 30. How many months have 28 days?', a: 'All 12', d: ['Just 1', '2', 'None'],
      h: ['Read the question very carefully.', 'Does January have 28 days in it? Does March?'] },
    { q: 'I am a two-digit number whose tens digit is twice its ones digit, and my digits add up to 9. What am I?', a: '63', d: ['36', '42', '81'],
      h: ['Try numbers whose digits add up to 9.', 'One digit is 2 times the other, so the digits are 6 and 3. Which way round?'] },
    { q: 'If you have me, you want to share me. Once you share me, you do not have me any more. What am I?', a: 'A secret', d: ['A joke', 'A song', 'A smile'],
      h: ['It is something you know.', 'Once you tell it, it is not hidden any more.'] },
    { q: 'I am a number: multiply me by 4, then add 5, and you get 29. What am I?', a: '6', d: ['4', '7', '9'],
      h: ['Work backwards from 29.', '29 take away 5 is 24. What times 4 makes 24?'] },
    { q: 'A rooster lays an egg on the very top of a pointed roof. Which way does the egg roll?', a: 'Roosters do not lay eggs', d: ['To the left', 'To the right', 'Down the windy side'],
      h: ['Think about who lays eggs.', 'A rooster is a father chicken.'] },
    { q: 'What can you put in a bucket to make it lighter?', a: 'A hole', d: ['Water', 'Sand', 'A stone'],
      h: ['Think of taking something out, not adding something.', 'What would let everything drain out?'] },
    { q: 'Which is heavier: a kilogram of feathers or a kilogram of bricks?', a: 'They weigh the same', d: ['The feathers', 'The bricks', 'Nobody can tell'],
      h: ['Look at the amounts, not at the things.', 'A kilogram is a kilogram.'] },
    { q: 'A boy and his dad have ages that add up to 36. The dad is 30 years older. How old is the boy?', a: '3', d: ['6', '30', '33'],
      h: ['Guess an age for the boy and check both facts.', 'If the boy is b, the dad is b + 30, and together they make 36.'] },
    { q: 'Multiply together all ten digits, from the smallest to the biggest. What do you get?', a: '0', d: ['45', '100', '362,880'],
      h: ['Look at the smallest digit.', 'What do you get when you multiply by the smallest digit?'] },
    { q: 'I am a three-digit number with 0 as my tens digit. My hundreds digit is 2 more than my ones digit, and my digits add up to 8. What am I?', a: '503', d: ['305', '404', '602'],
      h: ['The middle digit is 0, so the other two digits add up to 8.', 'Which two digits add up to 8 and are 2 apart?'] },
    { q: 'What happens once in a minute, twice in a moment, but never in a thousand years?', a: 'The letter M', d: ['The letter O', 'A second', 'A blink'],
      h: ['Look at the words, not at the times.', 'Spell minute and moment. Which letter is in both?'] },
    { q: 'I am taken from a mine and shut in a wooden case. I am never let out, yet nearly everyone uses me. What am I?', a: 'Pencil lead', d: ['Gold', 'A diamond', 'Coal'],
      h: ['You use it to write.', 'The wooden case has a sharp point at one end.'] },
    { q: 'What has thirteen hearts but no brain?', a: 'A pack of cards', d: ['An octopus', 'A valentine', 'A teddy bear'],
      h: ['Think of games.', 'It has hearts, spades, clubs and diamonds.'] },
    { q: 'Two fathers and two sons each catch one fish. No fish is lost, but only three fish come home. How can that be?', a: 'There are only three people', d: ['One fish was very small', 'They forgot to count', 'One of them fell asleep'],
      h: ['Count the people, not the fish.', 'A grandad is a father, and his son is a father too.'] },
    { q: 'I am an even number between 20 and 30, and my digits add up to 10. What am I?', a: '28', d: ['26', '37', '46'],
      h: ['Check the even numbers between 20 and 30.', 'The tens digit is 2. What must the ones digit be?'] },
    { q: 'What is the smallest number above zero that 2, 3, 4, 5 and 6 all divide into exactly?', a: '60', d: ['30', '120', '12'],
      h: ['It must be a multiple of 4 and of 5.', 'Try the multiples of 20. Which one also works for 3 and 6?'] },
    { q: 'A brick weighs one kilogram plus half a brick. How much does a whole brick weigh?', a: '2 kilograms', d: ['1.5 kilograms', '1 kilogram', '3 kilograms'],
      h: ['Half a brick plus one kilogram is the whole brick.', 'So the other half of the brick must weigh one kilogram.'] },
    { q: 'A snail climbs a wall 10 meters high. Each day it climbs 3 meters, and each night it slides down 2 meters. On which day does it reach the top?', a: 'Day 8', d: ['Day 10', 'Day 5', 'Day 7'],
      h: ['It gains one meter each whole day and night.', 'After 7 nights it is at 7 meters. How far does it climb the next day?'] },
    { q: 'I have no feet, no hands and no wings, but I climb up to the sky. What am I?', a: 'Smoke', d: ['A bird', 'A squirrel', 'A frog'],
      h: ['Think of a campfire.', 'It is gray and rises from a chimney.'] },
    { q: 'When does 9 plus 5 make 2?', a: 'On a clock', d: ['When you count backwards', 'Never', 'In Spanish'],
      h: ['Think of telling the time.', 'What time is it 5 hours after 9 o\'clock?'] },
    { q: 'What has a neck but no head, and two arms but no hands?', a: 'A shirt', d: ['A bottle', 'A robot', 'A guitar'],
      h: ['You wear it.', 'You put your arms through its sleeves.'] },
    { q: 'A girl has as many brothers as sisters. Each brother has half as many brothers as sisters. How many children are in the family?', a: '7', d: ['5', '6', '8'],
      h: ['Try a small family and test both facts.', 'The girl does not count herself, and a brother does not count himself.'] },
    { q: 'I am a number: halve me, then halve me again, and you get 5. What am I?', a: '20', d: ['10', '15', '25'],
      h: ['Work backwards: double 5.', 'Double 5 is 10. Double that once more.'] },
    { q: 'An electric train is going north. Which way does its smoke blow?', a: 'It has no smoke', d: ['South', 'North', 'East'],
      h: ['What does an electric train run on?', 'Only trains that burn fuel make smoke.'] },
    { q: 'What gets sharper the more you use it?', a: 'Your brain', d: ['A knife', 'Scissors', 'A pencil'],
      h: ['It is inside you.', 'You use it to think and to learn.'] },
    { q: 'I am four times as old as my daughter. In 20 years I will be twice as old as her. How old is she now?', a: '10', d: ['20', '5', '15'],
      h: ['Try an age for her and check both facts.', 'If she is 5, I am 20. In 20 years that is 25 and 40: not twice. Try a bigger age.'] },
    { q: 'How can you throw a ball as hard as you can and make it come back to you, without it hitting anything?', a: 'Throw it straight up', d: ['Throw it sideways', 'Throw it very fast', 'Bounce it on the floor'],
      h: ['Think about what pulls things down.', 'What brings a ball back down to the ground?'] },
    { q: 'A word has six letters. Take away one letter and twelve is left. What is the word?', a: 'Dozens', d: ['Twelve', 'Eleven', 'Months'],
      h: ['Think of another word for 12.', 'Twelve eggs make one ...'] },
    { q: 'I am the only number whose letters are in alphabetical order. What number am I?', a: 'Forty', d: ['Fifty', 'Eight', 'Ninety'],
      h: ['Look at the order of the letters in each word.', 'It is between 30 and 50.'] },
    { q: 'If you write all the numbers from 1 to 100, how many times do you write the digit 7?', a: '20', d: ['10', '11', '19'],
      h: ['Count the 7s in the ones place, then in the tens place.', 'There are ten in each place, and 77 has two.'] },
    { q: 'The more of me there is, the less you see. What am I?', a: 'Darkness', d: ['Light', 'Water', 'Sand'],
      h: ['Think of night time.', 'When the lights go out, it is all around you.'] },
    { q: 'Forward I am heavy, but backward I am not. What am I?', a: 'Ton', d: ['Rock', 'Bag', 'Lead'],
      h: ['Read each word backwards.', 'It is a very big weight.'] },
    { q: 'What has keys but no locks, space but no room, and lets you enter but not go inside?', a: 'A keyboard', d: ['A piano', 'A house', 'A car'],
      h: ['Think of a computer.', 'You type on it.'] },
    { q: 'I am a number: add me to myself, then multiply the answer by me, and you get 50. What am I?', a: '5', d: ['10', '25', '2'],
      h: ['Try small numbers.', 'If the number is n, then n plus n, times n, is 2 times n times n.'] },
    { q: 'A book and a pen cost 110 coins together. The book costs 100 coins more than the pen. How much is the pen?', a: '5 coins', d: ['10 coins', '100 coins', '55 coins'],
      h: ['Try 10 for the pen and check: what would the book cost then?', 'If the pen is p, the book is p + 100, and together they make 110.'] },
    { q: 'A clock strikes 6 times in 5 seconds. How many seconds does it take to strike 12 times?', a: '11', d: ['10', '12', '6'],
      h: ['Count the gaps between the strikes, not the strikes.', '6 strikes have 5 gaps, so each gap is one second.'] },
  ],
};
/* ---------- Brain Teasers word puzzles (P3-15; BRAIN_TEASERS.md 5.10) ----------
   The words themselves come from the lists the app already has: Word Search from the spelling lists (SPELL_WORDS, d-spell.js),
   Unscramble from the picture words in 20-words.js (band B, only words with a drawing) and the spelling lists with their sentences
   (bands C and D). This file only holds what those lists do not:
   - rude: letter runs a word search grid must never spell, in any direction (the BAD filter's words and a few more). A grid word
     that holds one of them, forwards or backwards (grass, shell, button ...), is not used in a word search.
   - more: real words that are not in the app's lists but are anagrams of words they hold (dog / god, star / rats, section /
     notices ...). Unscramble never uses a word whose letters spell another real word, so a scramble has exactly one answer;
     tools/test.js checks every word it can use against every word in the app's lists and these. Read only inside functions (A11). */
var BTW = {
  rude: (s => s.replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 84) % 26 + 97)))( // ROT13: no rude word in plain text in the source
    'shpx shx fuvg qvpx pbpx fhpx gvg gvgf snt phz frk nff cvff penc qnza uryy ubr fyhg phag gjng avt snc jnax cbea cbbc cbb ohgg crr sneg ' +
    'gheq obbo xvyy tha ' +
    // AUD-BT S-6: more runs the filler letters spelt (about 1 grid in 50 read one of them forwards)
    'nefr nahf nany encr tnl ubzb pbba fcvp qlxr shp spx avcf chor gneq ahqr yhfg juber ovgpu anmv cravf'),
  more: 'act god wed hueso tab sub arc hips rats arts tsar sore ores eros roes ebon ones eons carb murd nett rifts ports strop prost writs ' +
    'notices auctioned reflow fowler cleats fluor pam deb nus gorf shore could cloud finder player grown silent enlist tinsel ' +
    'three ether there pots tops opts post spot stop evil vile veil live lemon melon thing night elbow below bowel north thorn ' +
    'inch chin cheap peach study dusty canoe ocean charm march cried cider taste state words sword petal plate pleat leapt ' +
    'steal least slate tales stale cheat teach diary dairy fired fried earth heart hater stone notes tones onset angle angel ' +
    'glean parts strap traps tea eat ate nip pin top pot opt tar art rat now own won tub but bus iced mono low flea ' +
    'taco hissed appraised ' + // AUD-BT S-7: coat, dishes and disappear have these anagrams (the tiles could start as TACO or HISSED)
    'daro wont', // APPROVE-200 (owner decision 2026-11-28): Mohenjo-daro (DISC-46 history) spells "daro", so Unscramble drops "road"; RELC-WORDS: town (R12) spells wont
};

var BT2_VER='v231'; // last line: the whole file ran (checked by dataReady() before the app starts)
