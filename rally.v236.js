/* Whistlestop rally v236. BUILT by tools/build.py from 49-game-race.css, 63-game-race.js, 63b-rally-gl.js, 63c-rally-hero.js, 63d-rally-play.js: never edit by hand.
   index.html v236 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v236.js. */
(function(){var s=document.createElement('style');s.id='css-rally';s.textContent="/* Star Rally, the racing game (G-02, G-02b; src/js/63-game-race.js). Ships in games2.<VER>.js. Tokens only; motion is\n   transform/opacity. The menu (next goal, cups, single races and time trials, rivals, how to drive), the garage with upgrades, the\n   race: a full-screen canvas under the shared top bar (.gh-hud), big steer buttons, a message bubble and the boost-gate question;\n   the cup standings on the end card. */\n\n/* ---- menu ---- */\n.rl-menu,.rl-gar{padding:var(--s-2) var(--s-4) var(--s-7)}\n.rl-menu>*,.rl-gar>*{max-width:1000px;margin-left:auto;margin-right:auto}\n.rl-h{margin:var(--s-5) auto var(--s-3);font-size:var(--fs-4);color:var(--ink)}\n/* HERO-RALLY: the menu is pictures first: the hero (the place of the next race, the child's kart with the pet at the wheel, one big\n   Play button), then the cups as a map of picture cards on a dotted road */\n.rl-hero{display:grid;gap:var(--s-3);padding:var(--s-3);border-radius:var(--r-hero);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--ledge-soft)}\n@media (min-width:700px){.rl-hero{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:stretch}}\n.rl-hscene{position:relative;min-height:214px;border-radius:var(--r-card);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.rl-hscene>svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-hcar{position:absolute;left:50%;bottom:5%;width:min(52%,210px);aspect-ratio:120/84;transform:translateX(-50%);cursor:pointer;touch-action:manipulation}\n.rl-hcar svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-hpet{position:absolute;display:none;pointer-events:none}\n.rl-hcar.pet .rl-hpet{display:block}.rl-hcar.pet .rl-hk-h{display:none}\n.rl-hcar.rl-epet{bottom:auto;transform:none;cursor:default;pointer-events:none}\n.rl-hinfo{display:flex;flex-direction:column;gap:var(--s-2);justify-content:center;min-width:0}\n.rl-hinfo .rl-goal{margin:0;padding:var(--s-2) var(--s-3);font-size:var(--fs-2);box-shadow:inset 0 0 0 2px var(--math-tint)}.rl-hinfo .rl-goal .rl-hi{width:36px;height:36px}\n.rl-hls{display:flex;flex-wrap:wrap;gap:var(--s-1) var(--s-4)}\n.rl-menu .rl-play{margin:0;min-height:76px;justify-content:flex-start;gap:var(--s-3);text-align:left}\n.rl-play .ic{flex:none;width:44px;height:44px}\n.rl-play span{display:flex;flex-direction:column;min-width:0;line-height:1.2}.rl-play b{font-size:var(--fs-5)}.rl-play small{font-size:var(--fs-2);font-weight:700;opacity:.92}\n.rl-menu #rlgar{margin:0}\n.rl-hl{display:flex;align-items:center;gap:var(--s-2);margin:0;font-size:var(--fs-2);color:var(--ink)}\n.rl-hl .ic,.rl-psub .ic,.rl-iprice .ic.rs-f{color:var(--star-shade)}\n.rl-places{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3)}\n@media (min-width:760px){.rl-places{grid-template-columns:repeat(5,minmax(0,1fr))}}\n.rl-place{display:flex;flex-direction:column;gap:var(--s-1);min-height:var(--tap);padding:var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.rl-place:active{transform:translateY(3px)}\n.rl-place.on{box-shadow:inset 0 0 0 3px var(--math),0 4px 0 var(--math-shade)}\n.rl-ppic{position:relative;display:block;aspect-ratio:240/100;border-radius:var(--r-btn);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.rl-ppic svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-place.lock .rl-ppic svg{opacity:.45}\n.rl-plock{position:absolute;inset:0;display:grid;place-items:center;color:var(--ink-2)}\n.rl-pname{font-size:var(--fs-3);font-weight:700;line-height:1.2}\n.rl-psub{display:flex;align-items:center;gap:var(--s-1);font-size:var(--fs-2);color:var(--ink-2)}\n.rl-trks{display:grid;gap:var(--s-3)}\n@media (min-width:760px){.rl-trks{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.rl-trk{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:var(--s-3);min-height:72px;padding:var(--s-3);\n  border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.rl-trk:active{transform:translateY(4px)}\n.rl-tpic{position:relative;display:block;width:96px;aspect-ratio:100/64;border-radius:var(--r-btn);overflow:hidden}\n.rl-tpic svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-trk.lock .rl-tpic svg{opacity:.4}\n.rl-tn{position:absolute;left:3px;top:3px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--surface);color:var(--math-shade);\n  font-family:var(--font-display);font-size:var(--fs-2);font-weight:700;box-shadow:0 1px 0 var(--ledge-soft)}\n@media (max-width:420px){.rl-tpic{width:72px}}\n.rl-ti{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0;line-height:1.25}\n.rl-ti b{font-size:var(--fs-3)}.rl-ti span{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-go{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--math);color:var(--surface);box-shadow:0 3px 0 var(--math-shade)}\n.rl-trk.lock{background:var(--surface-2)}.rl-trk.lock .rl-go{background:var(--surface);color:var(--ink-3);box-shadow:inset 0 0 0 2px var(--line)}\n.rl-trk.lock .rl-tn{color:var(--ink-3)}\n.rl-rivals{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--s-2)}\n.rl-rv{display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.2}\n.rl-rv svg{width:min(76px,100%);height:auto}.rl-rv b{font-size:var(--fs-2)}.rl-rv span{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-opts{margin-top:var(--s-2)}\n.rl-mode{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-4)}\n.rl-mode p{margin:0;flex:1 1 220px;font-size:var(--fs-2);color:var(--ink-2)}\n.rl-how{display:grid;gap:var(--s-2);margin:var(--s-4) 0;padding:0;list-style:none}\n@media (min-width:760px){.rl-how{grid-template-columns:1fr 1fr}}\n.rl-how li{display:flex;align-items:center;gap:var(--s-3);font-size:var(--fs-3);line-height:1.3;color:var(--ink)}\n.rl-hi{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--math-tint);color:var(--math-shade)}\n.rl-opts .switch{margin-top:var(--s-3)}\n.stat.rl-spk .ic,.stat.rl-pos .ic{color:var(--star-shade);--ic2:var(--star-tint)}\n.stat.rl-lap .ic{color:var(--math-shade)}\n\n/* G-02b: the next goal, cups, time trial buttons, cup standings, upgrades */\n.rl-goal{display:flex;align-items:center;gap:var(--s-3);margin-top:var(--s-4);margin-bottom:0;padding:var(--s-3) var(--s-4);border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font-size:var(--fs-3);line-height:1.3;box-shadow:inset 0 0 0 2px var(--math-tint),0 4px 0 var(--ledge-soft)}\n.rl-goal .rl-hi{width:44px;height:44px}\n.rl-map{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-4) var(--s-3);padding-top:var(--s-2)}\n@media (min-width:760px){.rl-map{grid-template-columns:repeat(5,minmax(0,1fr))}\n  .rl-map::before{content:\"\";position:absolute;left:6%;right:6%;top:calc(var(--s-2) + 46px);height:8px;border-radius:4px;background:var(--ink-3);opacity:.4}}\n.rl-cw{position:relative;min-width:0;display:flex}\n.rl-cup{position:relative;flex:1 1 auto;display:flex;flex-direction:column;gap:var(--s-2);min-width:0;min-height:var(--tap);padding:var(--s-2) var(--s-2) var(--s-3);border:0;\n  border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.rl-cup:active{transform:translateY(4px)}\n.rl-cup.won{box-shadow:inset 0 0 0 3px var(--star),0 5px 0 var(--star-shade)}\n.rl-cw.cur .rl-cup{box-shadow:inset 0 0 0 4px var(--brand),0 5px 0 var(--brand-shade)}\n.rl-cpic{position:relative;display:block;aspect-ratio:240/128;border-radius:var(--r-btn);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.rl-cpic>svg{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-cpic>svg.rl-flip{transform:scaleX(-1)}\n.rl-ctro{position:absolute;left:4%;bottom:2%;width:38%;aspect-ratio:1}.rl-ctro svg{width:100%;height:100%;display:block}\n.rl-cpip{position:absolute;right:6px;bottom:6px;display:flex;gap:4px}\n.rl-cpip i{width:12px;height:12px;border-radius:50%;background:var(--surface);box-shadow:inset 0 0 0 2px var(--ink-3)}\n.rl-cpip i.on{background:var(--good);box-shadow:inset 0 0 0 2px var(--surface)}.rl-cpip i.now{background:var(--star);box-shadow:inset 0 0 0 2px var(--surface)}\n.rl-cup.lock{background:var(--surface-2)}.rl-cup.lock .rl-cpic>svg,.rl-cup.lock .rl-ctro{opacity:.4}\n.rl-cup .rl-ci b{font-size:var(--fs-3)}.rl-cup .rl-ci .rl-cs{font-size:var(--fs-2);font-weight:400;color:var(--ink-2)}\n.rl-cup:not(.lock) .rl-ci .rl-cs{font-weight:700;color:var(--ink)}\n.rl-cup.lock .rl-ci .rl-cs{display:none}\n.rl-ci{display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1.25}\n.rl-ci b{font-size:var(--fs-4)}.rl-ci span{font-size:var(--fs-2);color:var(--ink-2)}.rl-ci .rl-cs{color:var(--ink);font-weight:700}\n.rl-h3{margin:var(--s-4) auto var(--s-3);font-size:var(--fs-3);color:var(--ink)}\n.rl-trow{display:flex;gap:var(--s-2);min-width:0}.rl-trow .rl-trk{flex:1 1 auto;min-width:0}\n.rl-tt{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:84px;min-height:72px;padding:var(--s-1);border:0;\n  border-radius:var(--r-card);background:var(--surface);color:var(--math-shade);font:inherit;font-size:var(--fs-2);font-weight:700;line-height:1.1;text-align:center;\n  cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 5px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.rl-tt:active{transform:translateY(4px)}\n.rl-sth{margin:var(--s-2) 0 var(--s-1);font-size:var(--fs-2);font-weight:700;color:var(--ink-2)}\n.rl-stand{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-1) var(--s-2);margin:0;padding:0;list-style:none;text-align:left}\n.rl-stand li{display:grid;grid-template-columns:auto 30px minmax(0,1fr);grid-template-rows:auto auto;column-gap:var(--s-1);align-items:center;padding:2px var(--s-2);\n  border-radius:var(--r-btn);background:var(--surface-2);line-height:1.15}\n.rl-stand li.me{background:var(--star-tint);box-shadow:inset 0 0 0 2px var(--star)}\n.rl-stand .rl-sn{grid-row:1/span 2;font-family:var(--font-display);font-size:var(--fs-3);font-weight:700;color:var(--ink-2)}\n.rl-stand svg{grid-row:1/span 2;width:30px;height:32px}\n.rl-stand b{font-size:var(--fs-2);color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rl-stand span:last-child{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-epic{display:grid;place-items:center;width:100%;height:100%}.rl-etro{height:90%;width:auto}\n.rl-ups{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}\n.rl-upic{display:grid;place-items:center;color:var(--math-shade)}.rl-upic .ic{width:36px;height:36px}\n.rl-pips{display:flex;gap:4px}.rl-pips i{width:14px;height:14px;border-radius:50%;background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.rl-pips i.on{background:var(--good);box-shadow:none}\n.rl-iwhat{font-size:var(--fs-2);color:var(--ink-2);text-align:center;line-height:1.2}\n\n/* G-RALLY2: what to save for, today's twist, mirror cups and tracks, garage level 2 */\n.rl-save{margin-top:var(--s-3);box-shadow:inset 0 0 0 2px var(--star-tint),0 4px 0 var(--ledge-soft)}\n.rl-tw{display:grid;grid-template-columns:120px minmax(0,1fr) auto;align-items:center;gap:var(--s-3);width:100%;min-height:96px;margin-top:var(--s-3);\n  padding:var(--s-3);border:0;border-radius:var(--r-card);background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;\n  touch-action:manipulation;box-shadow:inset 0 0 0 3px var(--play),0 5px 0 var(--play-shade);transition:transform var(--t-fast) var(--ease)}\n.rl-tw:active{transform:translateY(4px)}\n.rl-tw .rl-go{background:var(--play-shade)}\n@media (max-width:420px){.rl-tw{grid-template-columns:84px minmax(0,1fr) auto}}\n.rl-trk.mir .rl-tn{color:var(--bt-shade)}.rl-trk.mir .rl-tn .ic{width:18px;height:18px}\n.rl-t2{margin-top:var(--s-5);padding:var(--s-1) var(--s-4) var(--s-4);border-radius:var(--r-hero);background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.rl-t2>.rl-h{display:flex;align-items:center;gap:var(--s-2)}.rl-t2>.rl-h .ic{color:var(--star-shade)}\n.rl-t2.lock>.rl-h .ic{color:var(--ink-3)}\n.rl-item.lock .rl-ipic{opacity:.55}\n.rl-t2 .rl-ipic{width:72px;height:52px}\n\n/* ---- garage ---- */\n.rl-gcar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:var(--s-3) var(--s-5);padding:var(--s-4);border-radius:var(--r-hero);\n  background:linear-gradient(var(--gh-a),var(--gh-b))}\n.rl-gcar .rl-big{width:min(300px,80%);height:auto}\n.rl-buy{flex:1 1 260px;max-width:420px;padding:var(--s-3) var(--s-4);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line)}\n.rl-buy p{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-1);margin:0 0 var(--s-2);font-size:var(--fs-3);color:var(--ink)}\n.rl-buy p+p{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-buy .ic{color:var(--star-shade)}\n.rl-bacts{display:flex;flex-wrap:wrap;gap:var(--s-2)}\n.rl-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--s-3)}\n.rl-item{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:var(--tap);padding:var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);\n  transition:transform var(--t-fast) var(--ease)}\n.rl-item:active{transform:translateY(3px)}\n.rl-item.on{box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--good-ink)}\n.rl-ipic{display:block;width:64px;height:48px}.rl-ipic svg{width:100%;height:100%}\n.rl-iname{font-size:var(--fs-2);font-weight:700;text-align:center;line-height:1.2}\n.rl-iprice{display:flex;align-items:center;gap:2px;font-size:var(--fs-2);color:var(--ink-2)}\n.rl-iprice .ic{color:var(--star-shade)}.rl-item.on .rl-iprice{color:var(--good-ink)}.rl-item.on .rl-iprice .ic{color:var(--good)}\n.rl-note{margin:var(--s-2) auto 0;font-size:var(--fs-2);color:var(--ink-2)}\n\n/* ---- the race ---- */\n.rl{position:fixed;inset:0;z-index:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--sc-sky)}\n.rl canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n.rl-msg{position:absolute;left:50%;top:28%;padding:var(--s-2) var(--s-5);border-radius:var(--r-pill);background:var(--surface);color:var(--ink);\n  font-family:var(--font-display);font-size:var(--fs-5);font-weight:700;width:max-content;max-width:calc(100% - 32px);text-align:center;line-height:1.2;pointer-events:none;box-shadow:0 4px 0 var(--ledge-soft);\n  opacity:0;transform:translate(-50%,-12px) scale(.9);transition:opacity var(--t) var(--ease),transform var(--t) var(--spring)}\n.rl-msg.on{opacity:1;transform:translate(-50%,0) scale(1)}\n.rl-msg.big{font-size:var(--fs-7);padding:var(--s-2) var(--s-6)}\n.rl-q{position:absolute;left:50%;top:84px;transform:translateX(-50%);padding:var(--s-2) var(--s-5);border-radius:var(--r-pill);background:var(--bt);\n  color:var(--surface);font-family:var(--font-display);font-size:var(--fs-6);font-weight:700;white-space:nowrap;pointer-events:none;box-shadow:0 4px 0 var(--bt-shade)}\n.rl-q[hidden]{display:none}\n.rl-ctl{position:absolute;left:0;right:0;bottom:0;pointer-events:none}\n.rl-btn{position:absolute;bottom:calc(8px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;justify-content:center;\n  width:96px;height:96px;padding:0;border:0;border-radius:50%;background:none;color:var(--math-shade);\n  font:inherit;font-family:var(--font-display);font-size:var(--fs-4);font-weight:700;pointer-events:auto;touch-action:none;\n  transition:transform var(--t-fast) var(--ease)}\n/* GFX-1 lighter controls: the touch area stays 96 px, the drawn disc is smaller and see-through, symbol only (the name is its label) */\n.rl-btn::before{content:'';position:absolute;inset:12px;border-radius:50%;background:var(--surface);opacity:.62;box-shadow:inset 0 0 0 3px var(--wash),0 4px 0 var(--math-shade)}\n.rl-btn .ic{position:relative;width:44px;height:44px}\n.rl-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n.rl-btn.on{transform:translateY(4px) scale(.96)}.rl-btn.on::before{opacity:.9}\n#rll{left:8px}#rlr{right:8px}\n.rl-pro #rlr{left:100px;right:auto}\n.rl-pro #rlgo{right:8px;color:var(--surface)}.rl-pro #rlgo::before{background:var(--play-shade);box-shadow:inset 0 0 0 3px var(--wash),0 4px 0 var(--play-deep)}\n.rl-pro #rlgo .ic{width:40px;height:40px}\n/* G-MOVES (v188): the Drift button above the right-hand button (Easy: steer right; Pro: Go); the champion's face on its card and end card */\n#rldr{right:8px;bottom:calc(104px + env(safe-area-inset-bottom,0px));width:80px;height:80px;color:var(--surface);font-size:var(--fs-2)}\n#rldr::before{inset:8px;background:var(--play-shade);box-shadow:inset 0 0 0 3px var(--wash),0 4px 0 var(--play-deep)}\n#rldr .ic{width:34px;height:34px}\n.rl-champ{position:absolute;right:-8px;top:-10px;z-index:1;width:60px;height:60px;padding:5px;border:0;border-radius:50%;\n  background:linear-gradient(var(--sc-sky-1),var(--sc-sky));cursor:pointer;touch-action:manipulation;\n  box-shadow:inset 0 0 0 3px var(--surface),0 3px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.rl-champ svg.art,.rl-champ>svg{display:block;width:100%;height:100%}\n.rl-champ:active{transform:translateY(3px)}\n.rl-champ.won{box-shadow:inset 0 0 0 3px var(--star),0 3px 0 var(--star-shade)}\n.rl-champ.lock{background:var(--surface-2)}.rl-champ.lock>svg{opacity:.35}\n.rl-chi{position:absolute;right:-4px;bottom:-4px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--math);color:var(--surface);box-shadow:0 2px 0 var(--math-shade)}\n.rl-chi .ic{width:16px;height:16px}\n.rl-champ.won .rl-chi{background:var(--star);color:var(--ink);box-shadow:0 2px 0 var(--star-shade)}\n.rl-champ.lock .rl-chi{background:var(--surface);color:var(--ink-3);box-shadow:inset 0 0 0 2px var(--line)}\n.rl-epic .gh-face{height:90%;width:auto}\n/* HERO-RALLY-PLAY: the Drift button's charge (three steps, the sparks' colours) and a drift gone wrong (a red ring, no motion); a mistake's picture in the\n   race; the end card's star reasons and, after a miss, the road map with the mistakes and what each cost */\n#rldr[data-lv=\"0\"]::before{box-shadow:inset 0 0 0 5px var(--ill-white),0 4px 0 var(--play-deep)}\n#rldr[data-lv=\"1\"]::before{box-shadow:inset 0 0 0 6px var(--ill-yellow-1),0 4px 0 var(--play-deep)}\n#rldr[data-lv=\"2\"]::before{box-shadow:inset 0 0 0 7px var(--ill-orange-1),0 4px 0 var(--play-deep)}\n#rldr[data-lv=\"3\"]::before{box-shadow:inset 0 0 0 8px var(--ill-purple-1),0 4px 0 var(--play-deep)}\n#rldr.miss::before{box-shadow:inset 0 0 0 6px var(--ill-red-1),0 4px 0 var(--play-deep)}\n.rl-pop{position:absolute;left:50%;top:44%;width:72px;height:72px;margin:-36px 0 0 -36px;padding:8px;border-radius:50%;background:var(--surface);\n  box-shadow:0 4px 0 var(--ledge-soft);opacity:0;transform:scale(.6);transition:opacity var(--t-fast) var(--ease),transform var(--t-fast) var(--ease);pointer-events:none}\n.rl-pop.on{opacity:1;transform:none}.rl-pop svg{display:block;width:100%;height:100%}\n.rl-play{margin:var(--s-2) 0 0}\n.rl-sbs{display:flex;justify-content:center;gap:var(--s-2);margin:0;padding:0;list-style:none}\n.rl-sb{display:flex;align-items:center;gap:4px;min-height:44px;padding:2px var(--s-3);border-radius:var(--r-pill);background:var(--surface-2);color:var(--ink-3)}\n.rl-sb .ic{width:28px;height:28px}.rl-sb b{font-size:var(--fs-2);color:var(--ink-2)}.rl-sb span{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-sb.on{background:var(--star-tint);color:var(--ink-2);box-shadow:inset 0 0 0 2px var(--star)}.rl-sb.on b{color:var(--ink)}\n.rl-why{display:flex;align-items:center;justify-content:center;gap:var(--s-3);margin-top:var(--s-2)}\n.rl-wmap{flex:0 1 180px;min-width:120px;border-radius:var(--r-chip);overflow:hidden;box-shadow:inset 0 0 0 2px var(--line)}\n.rl-wmap svg{display:block;width:100%;height:auto}\n.rl-wl{display:grid;gap:var(--s-1);margin:0;padding:0;list-style:none;text-align:left}\n.rl-wl li{display:flex;align-items:center;gap:var(--s-1)}.rl-wl svg{width:36px;height:36px;flex:none}\n.rl-wl b{font-size:var(--fs-2);color:var(--ink);white-space:nowrap}.rl-wl span{font-size:var(--fs-2);color:var(--ink-2)}\n.rl-gap{display:flex;align-items:center;justify-content:center;gap:var(--s-1);margin:var(--s-2) 0 0;color:var(--ink-2)}\n.rl-gap .ic{width:28px;height:28px;color:var(--star-shade)}.rl-gap b{font-size:var(--fs-2);color:var(--ink)}.rl-gap span{font-size:var(--fs-2)}\n.rl-sb span{text-align:left;line-height:1.2}\n/* phones: the star badges one under another, the map over the list (the words are 16 px; the card scrolls if it must) */\n@media (max-width:420px){.rl-sbs{flex-direction:column;align-items:stretch}.rl-sb{justify-content:flex-start;border-radius:var(--r-chip)}\n  .rl-why{flex-direction:column;gap:var(--s-2)}.rl-wmap{flex:none;width:min(160px,100%)}}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- Star Rally: the racing game (G-02, G-02b, G-RALLY2; CSS src/css/49-game-race.css; both go into rally.<VER>.js) ----------
   An original Whistlestop game. Races against five friendly animal drivers, seen from behind the car on a pseudo-3D road
   (the road is drawn in strips, cheap on a canvas). A race lasts about 60-90 seconds, then the shared end card.

   How it plays
   - Easy (default for Pre-K to 2nd grade): the car keeps its speed by itself; two big buttons (or a touch on the left or right
     half of the road) steer; a steering helper keeps the car near the road. Pro (default from 3rd grade, switchable): hold Go to
     go faster (but wide in tight bends), hold a turn through a bend at speed to drift, let go for a zoom.
     G-FEEL1: Easy helps most in the first cup and less in each later one (RL_EASY_HELP): a weaker steering helper and catch-up,
     longer spins, longer zooms from pads and boost stars, and a kart that eases off when nobody steers, so from the second cup on
     a car that is never steered finishes 5th or 6th while a child who steers round hazards and over pads still reaches the podium.
   - G-02b: 12 tracks, each with its own layout and length (sweepers, S-bends, hairpins, city corners, big hills and drops, long
     straights, tunnels, bridges with rails, narrow piers, two-way splits with a faster side) and its own hazards (puddles, sand,
     ice, cones, rolling hay rolls / barrels / snowballs, crossing ducks / crabs / penguin chicks). Pick-ups: a boost star and a
     shield bubble. Some races have sunset, rain, snowfall or fog (rain makes puddles slippier, snow the road a little).
   - Crashes suit children: hitting a rail, a wall, a cone, a rolling thing or an animal at speed, or running into a kart from
     behind, spins the car round with cartoon dizzy stars and a short slowdown (the animals hop away; nothing breaks). A light
     touch is a bounce. Off the road is slow. In Pro a harder hit spins longer. In Easy spins are short, the hit boxes a little
     smaller and the helper still keeps the car on the road, so a 5-year-old always finishes, but mistakes visibly cost time.
   - Progress: 4 cups of 3 races (points 10/8/6/5/4/3, standings after each race, a gold / silver / bronze trophy); a cup opens
     with a trophy in the one before (or after racing the one before twice, so nobody is stuck). Rivals get a little faster in
     later cups. Single races on any track of an open cup (stars per track as before), and a time trial against the ghost of the
     child's own best lap. Upgrades (grip, turbo, bumper) bought with sparkles from racing and opened by trophies. The menu shows
     one clear next goal. Nothing is random in what you earn; nothing changes while the app is closed. No lives, no game over.
   - Rivals keep the race close (gentle catch-up); each race they get a seeded pace style (fast start or strong finish, the same
     on average) and the same small chance to miss a hazard. Nothing ever says "last" or shows red.
   - G-RALLY2 (R-03 R1, R2, A1, A2, A4, A5): a second season. Maple Woods, a fifth place with three new layouts, and its Maple Cup
     after the Star Cup; five mirror cups (every track raced the other way round: its sections reversed, bends and hills turned the
     other way, new scenery) that open when the first four cups each have a trophy (or were each raced 3 times); a second garage
     tier (body kits, wheels, horns, trails; 7,250 sparkles, every price shown) that opens when a mirror cup is raced to the end; the
     next thing to save for on the menu; today's twist from the date (a track the other way round or in a weather; +25 sparkles the
     first time a day, nothing lost on a missed day, no streak); a calm music loop per place (Music switch, never in Calm mode); a
     short buzz on a crash and at the finish (Grown-ups "Buzz" switch, buzz() in 10-sfx.js, never in Calm mode).

   Game time: paid exactly like the other games (gtStart: 1 s a second while racing, held while paused or hidden, 20 s of grace,
   then the shared time-up card). A race cannot start without game time (ptLeft(), ptWhyNot()).
   Save: S.rally (created when the game is first opened; an old save loads unchanged): {spk, best: {track: ms}, stars: {track: 0-3},
   paint, paints: {hue: 1}, stk, stks: {id: 1}, body, mode, quiz, tilt, place, races} and from G-02b {cups: {cup: {best: 1-4, runs}},
   cup: {id, i, pts: {who: n}} (a cup being raced), lap: {track: ms}, ghost: {track: {ms, g}}, upg: {grip, turbo, bumper}} and from
   G-RALLY2 {kit, kits: {id: 1}, whl, whls, horn, horns, trail, trails, tw (the date today's twist paid its bonus)}; the mirror and
   Maple tracks use the same maps (stars, best, lap, ghost) under their own ids ('meadow-0m', 'woods-1').
   Drawing: object-art style (DESIGN_SYSTEM 6.5). Sprites are SVG in the --a-* roles, turned into cached canvases once (with
   half-size copies for far away, so small things do not shimmer); the road is drawn as one path per colour each frame; the sky and
   two parallax layers are cached canvases. No raw colours anywhere in this file.
   GFX-RALLY: the road is one surface (no light and dark bands) with painted edge lines, kerbs in blocks with a darker outer face,
   the land one colour with small things on the verge fixed in track space; the karts move on their own (rlFx: the body rolls into
   turns and bounces on its springs, drift smoke, dust, skid marks, boost flames), the view widens while a zoom lasts, the wind and
   speed lines show speed, the camera shakes a little on kerbs and grass (none of that motion in calm mode). The child's car is
   three layers (wheels, driver, body); rlDriverPic is where an animated driver can be put in later. The 3D look: 63b-rally-gl.js. */

/* ---- sizes and speeds (world units: a road segment is RL_SEG long; the road is 2 x RL_ROADW wide) ---- */
const RL_SEG = 200;
const RL_ROADW = 2000;
const RL_VMAX = 9500; // units a second at full speed (Go held)
const RL_CAMH = 1000; // camera height
const RL_PZ = 1000; // the player's car is this far in front of the camera
const RL_DRAW = 150; // segments drawn ahead
const RL_DT = 1 / 60; // fixed simulation step
const RL_START = 24; // the start line is at this segment
const RL_CARW = 0.3; // a car is this wide, in road half-widths
const RL_CRUISE = 0.78; // the speed the car keeps by itself (share of RL_VMAX)
const RL_DEV = { fast: 1, flush: false }; // test hooks (smoke): fast runs the race N times faster; flush times the drawing too

/* ---- places ---- */
// sky: two --sc-* tokens (top, horizon); grass, road, rumble, lane: --a-* roles (base and the stripe); props: [kind, weight];
// rail: the two stripes of rails and walls; water: under bridges; wall: tunnel walls (two bands); roll: the thing that rolls
// across; crit: the animal that crosses (city: none); wx: the weathers a single race can have (the first is the usual one)
const RL_PLACES = [
  { id: 'meadow', name: 'Sunny Meadow', sky: ['sky-1', 'sky'], grass: ['g', 'g1'], road: ['e2', 'e'], rumble: ['r', 'w'],
    lane: 'w', edge: 'g2', props: [['tree', 5], ['bush', 3], ['flowers', 3], ['fence', 2]],
    rail: ['n', 'm'], water: 'b', wall: ['e2', 'e3'], roll: 'hayroll', crit: 'duck', wx: ['sun', 'dusk', 'rain'] },
  { id: 'beach', name: 'Sandy Bay', sky: ['sea-1', 'sea'], grass: ['t1', 'm'], road: ['e2', 'e'], rumble: ['b', 'w'],
    lane: 'w', edge: 't', props: [['palm', 5], ['umbrella', 3], ['rock', 2], ['hut', 1]],
    rail: ['b', 'w'], water: 'c', wall: ['t2', 't3'], roll: 'barrel', crit: 'crab', wx: ['sun', 'dusk', 'fog'] },
  { id: 'snow', name: 'Snowy Peaks', sky: ['blue', 'sky-1'], grass: ['w', 'w2'], road: ['e2', 'e'], rumble: ['v', 'w'],
    lane: 'w', edge: 'w3', props: [['pine', 6], ['snowman', 2], ['rock', 1], ['igloo', 1]],
    rail: ['w2', 'c1'], water: 'c1', wall: ['b2', 'b3'], roll: 'snowball', crit: 'chick', wx: ['sun', 'snow', 'fog'] },
  { id: 'city', name: 'Night City', sky: ['night', 'night-1'], grass: ['k2', 'v3'], road: ['k2', 'e3'], rumble: ['y', 'k2'],
    lane: 'y', edge: 'v3', night: true, props: [['tower', 2], ['tower2', 2], ['lamp', 3], ['cone', 1]],
    rail: ['r', 'w'], water: 'b3', wall: ['v3', 'k2'], roll: 'barrel', crit: '', wx: ['night', 'rain'] },
  // G-RALLY2: the fifth place (its cup opens after the Star Cup): autumn woods, pumpkins rolling, hedgehogs crossing
  { id: 'woods', name: 'Maple Woods', sky: ['sky', 'peach'], grass: ['o1', 't'], road: ['e2', 'e'], rumble: ['o', 'w'],
    lane: 'w', edge: 'n1', props: [['maple', 5], ['mushroom', 3], ['leaves', 2], ['fence', 2], ['rock', 1]],
    rail: ['n', 'm'], water: 'b', wall: ['n2', 'n3'], roll: 'pumpkin', crit: 'hedgehog', wx: ['sun', 'fog', 'rain'] },
];
const rlPl = id => RL_PLACES.find(p => p.id === id) || RL_PLACES[0];
// the animals that cross the road (a crash with one says its name)
const RL_CRIT = { duck: 'duck', crab: 'crab', chick: 'penguin chick', hedgehog: 'hedgehog' };
// weather: sky tokens (none = the place's own), grip on puddles and the road, what falls, fog
const RL_WX = {
  sun: { name: '' }, night: { name: '' },
  dusk: { name: 'Sunset', sky: ['dusk', 'dusk-1'] },
  rain: { name: 'Rain', sky: ['stone-2', 'stone'], grip: .85, fall: 'rain' },
  snow: { name: 'Snowfall', sky: ['blue-2', 'stone'], grip: .9, fall: 'snow' },
  fog: { name: 'Fog', sky: ['stone', 'sky-1'], fog: 1 },
};

/* ---- tracks: each its own layout. A plan is road sections [enter, hold, leave, curve (+ right), hill (height change in
   segments), what is on it]. What is on it (letters): W wide, N narrow, B bridge (water and rails), T tunnel, R rails or walls,
   F a two-way split (a divider; one side is faster with boost pads, but has cones); hazards p puddles, s sand, i ice, c cones,
   b something rolling across, a animals crossing; z boost pad, * boost star, o shield bubble, g / G one / two sparkle lines. */
const RL_TRACKS = {
  meadow: [
    // gentle and wide: sweepers, a pond bridge, one puddle stretch, ducks
    { name: 'Daisy Lane', laps: 3, plan: [[20, 80, 20, 2, 0, 'Wg'], [0, 50, 0, 0, 0, 'z'], [25, 60, 25, -2, 6, 'pg'], [0, 40, 0, 0, -6, 'a*'],
      [10, 40, 10, 0, 0, 'Bg'], [25, 90, 25, 3, 0, 'WG'], [0, 40, 0, 0, 0, 'z'], [20, 50, 20, -2, 0, 'g']] },
    // long and hilly: a tunnel through the hill, hay rolls, a narrow farm bridge, a big drop
    { name: 'Windmill Hill', laps: 2, plan: [[30, 60, 30, 2, 25, 'g'], [10, 40, 10, 0, -10, 'z'], [0, 70, 0, 0, 0, 'Tg'], [20, 40, 20, -3, 15, 'b'],
      [20, 60, 20, 0, -35, 'G'], [25, 50, 25, 3, 0, 'pa'], [10, 50, 10, 0, 0, 'NB*'], [20, 60, 20, -2, 20, 'b'], [20, 40, 20, 0, -15, 'z'],
      [25, 70, 25, 4, 0, 'g'], [20, 80, 20, -3, 10, 'Rc'], [0, 60, 0, 0, -10, 'g'], [10, 40, 10, 0, 0, 'o']] },
    // a chain of S-bends, a hairpin with rails, a split, cones in the chicane
    { name: 'Butterfly Bends', laps: 3, plan: [[10, 20, 10, 4, 0, 'g'], [10, 20, 10, -4, 0, ''], [10, 20, 10, 4, 0, 'c'], [10, 20, 10, -4, 0, ''],
      [0, 40, 0, 0, 0, 'z'], [15, 30, 15, 7, 0, 'R'], [0, 30, 0, 0, 8, 'a'], [10, 20, 10, -5, -8, 'g'], [0, 100, 0, 0, 0, 'Fg'],
      [15, 40, 15, 3, 0, 'p*'], [10, 20, 10, -4, 0, ''], [10, 20, 10, 4, 0, 'c'], [20, 60, 20, -2, 10, 'g'], [0, 40, 0, 0, -10, 'oz']] },
  ],
  beach: [
    // long straights by the sea, sand at the edges, crabs, a boardwalk bridge
    { name: 'Seashell Shore', laps: 3, plan: [[0, 120, 0, 0, 0, 'Wsg'], [30, 60, 30, -2, 0, 'z'], [0, 80, 0, 0, 0, 'aG'], [30, 80, 30, 3, 8, 's'],
      [10, 60, 10, 0, -8, 'B*'], [30, 50, 30, -3, 0, 'g'], [0, 60, 0, 0, 0, 'Wz'], [20, 40, 20, 2, 0, 's']] },
    // fast sweepers, a narrow palm road, a long narrow pier with rails, rolling barrels
    { name: 'Palm Parade', laps: 2, plan: [[25, 90, 25, 3, 0, 'g'], [25, 90, 25, -3, 10, 'z'], [0, 60, 0, 0, -10, 'Nb'], [20, 60, 20, 4, 0, 'Ng'],
      [0, 140, 0, 0, 0, 'NBbo'], [25, 80, 25, -4, 0, 'G'], [0, 50, 0, 0, 15, 'z'], [25, 70, 25, 2, -15, 'ap'], [20, 60, 20, -3, 0, '*g'],
      [0, 60, 0, 0, 0, 'b'], [30, 70, 30, 3, 0, 'g']] },
    // a long climbing curve round the lighthouse, a hairpin at the top, the drop back, a split with a sandy side
    { name: 'Lighthouse Loop', laps: 3, plan: [[0, 60, 0, 0, 0, 'z'], [30, 150, 30, 3, 40, 'Rg'], [15, 25, 15, 7, 0, 'R*'], [20, 60, 20, -2, -20, 'b'],
      [30, 60, 30, -3, -20, 'g'], [0, 90, 0, 0, 0, 'Fsg'], [20, 40, 20, 4, 0, 'a'], [0, 40, 0, 0, 0, 'z'], [15, 30, 15, -5, 0, 'o']] },
  ],
  snow: [
    // ice on the straights, snowballs rolling down, gentle hills
    { name: 'Snowball Run', laps: 3, plan: [[25, 60, 25, 2, 10, 'g'], [0, 80, 0, 0, -10, 'iz'], [25, 60, 25, -3, 0, 'b'], [10, 50, 10, 0, 15, 'G'],
      [25, 70, 25, 3, -15, 'b*'], [0, 70, 0, 0, 0, 'i'], [20, 50, 20, -2, 0, 'gz'], [0, 40, 0, 0, 0, 'b']] },
    // a long valley: up, then a long run down, an icy tunnel, pine S-bends, a narrow log bridge, penguin chicks
    { name: 'Pine Valley', laps: 2, plan: [[30, 80, 30, -2, 30, 'g'], [0, 60, 0, 0, 0, 'z'], [30, 100, 30, 3, -50, 'G'], [0, 80, 0, 0, 0, 'Ti'],
      [15, 30, 15, -4, 0, 'a'], [15, 30, 15, 4, 0, ''], [15, 30, 15, -4, 0, 'c'], [0, 70, 0, 0, 0, 'NB*'], [30, 60, 30, 3, 20, 'g'],
      [0, 50, 0, 0, 0, 'iz'], [25, 60, 25, -3, 0, 'ao'], [20, 80, 20, 2, -10, 'bg'], [0, 90, 0, 0, 10, 'Wz']] },
    // switchbacks up the mountain between snow banks, ice on the bends, a long drop, a split
    { name: 'Frosty Summit', laps: 3, plan: [[0, 40, 0, 0, 0, 'z'], [15, 30, 15, 6, 20, 'R'], [0, 40, 0, 0, 15, 'Rg'], [15, 30, 15, -6, 20, 'Ri'],
      [0, 40, 0, 0, 15, 'Rb'], [15, 30, 15, 7, 10, 'R*'], [30, 90, 30, 0, -70, 'G'], [0, 80, 0, 0, 0, 'Fi'], [20, 50, 20, -3, 0, 'a'],
      [0, 40, 0, 0, 0, 'zo'], [20, 40, 20, 3, 0, 'c']] },
  ],
  city: [
    // city blocks: sharp corners between straights, walls, cones and puddles
    { name: 'Lamp Street', laps: 3, plan: [[0, 90, 0, 0, 0, 'Rg'], [8, 12, 8, 6, 0, ''], [0, 80, 0, 0, 0, 'pz'], [8, 12, 8, -6, 0, ''], [0, 70, 0, 0, 0, 'cg'],
      [8, 12, 8, 6, 0, ''], [0, 60, 0, 0, 6, '*'], [8, 12, 8, 6, -6, ''], [0, 90, 0, 0, 0, 'Gp'], [8, 12, 8, -6, 0, 'c'], [0, 70, 0, 0, 0, 'Rb'],
      [8, 12, 8, 6, 0, ''], [0, 60, 0, 0, 0, 'z']] },
    // an underpass tunnel, a wide boulevard with rolling barrels, a river bridge
    { name: 'Neon Avenue', laps: 2, plan: [[0, 60, 0, 0, 0, 'Wg'], [20, 50, 20, 3, 0, 'z'], [0, 100, 0, 0, 0, 'Tg'], [20, 50, 20, -3, 15, ''],
      [0, 120, 0, 0, -15, 'WbbG'], [25, 50, 25, 4, 0, 'p'], [0, 110, 0, 0, 0, 'B*'], [20, 40, 20, -4, 0, 'c'], [0, 80, 0, 0, 0, 'Wzp'],
      [25, 60, 25, 3, 10, 'o'], [0, 60, 0, 0, -10, 'g'], [20, 60, 20, -2, 0, 'gb']] },
    // a ring high above the city between walls: long banked bends, sharp turns, a split, ice on the top bend
    { name: 'Starlight Ring', laps: 3, plan: [[0, 50, 0, 0, 0, 'Rz'], [30, 120, 30, 4, 10, 'RG'], [0, 40, 0, 0, -10, 'Rc'], [20, 40, 20, -6, 0, 'R'],
      [0, 90, 0, 0, 0, 'Fbg'], [30, 100, 30, 5, 15, 'Ri*'], [0, 40, 0, 0, -15, 'Rp'], [15, 30, 15, -6, 0, 'R'], [0, 50, 0, 0, 0, 'Ro'],
      [20, 60, 20, 3, 0, 'Rg']] },
  ],
  // G-RALLY2: three new layouts for the fifth cup
  woods: [
    // a corkscrew: two long bends the same way climbing round the hill, a hollow-log tunnel, the drop, a zigzag of short flicks
    { name: 'Acorn Spiral', laps: 3, plan: [[0, 40, 0, 0, 0, 'z'], [20, 70, 20, 4, 18, 'g'], [0, 20, 0, 0, 6, 'a'], [20, 70, 20, 4, 18, 'R*'],
      [0, 60, 0, 0, 0, 'Tg'], [30, 50, 30, -2, -42, 'G'], [6, 10, 6, -3, 0, 'c'], [6, 10, 6, 3, 0, ''], [6, 10, 6, -3, 0, 'p'], [6, 10, 6, 3, 0, ''],
      [0, 50, 0, 0, 0, 'zo'], [25, 40, 25, -5, 0, 'b']] },
    // long and winding by a stream: bends that grow tighter, a narrow log bridge, a split round a big oak, hedgehogs, puddles
    { name: 'Mushroom Meander', laps: 2, plan: [[30, 40, 30, 1, 0, 'Wg'], [30, 40, 30, -2, 0, 'p'], [25, 35, 25, 3, 8, 'a'], [20, 30, 20, -4, -8, 'g'],
      [15, 25, 15, 5, 0, 'R'], [0, 60, 0, 0, 0, 'NB*'], [0, 40, 0, 0, 0, 'z'], [0, 110, 0, 0, 0, 'Fbg'], [20, 30, 20, 5, 12, 'a'], [20, 30, 20, -4, 0, 'pG'],
      [25, 35, 25, 3, -12, 'o'], [30, 40, 30, -2, 0, 'b'], [30, 50, 30, 1, 0, 'gz']] },
    // a pumpkin farm: a square of four sharp right corners, a long hill straight with pumpkins rolling down, a hairpin back
    { name: 'Pumpkin Patch', laps: 3, plan: [[0, 90, 0, 0, 0, 'bg'], [10, 15, 10, 6, 0, 'R'], [0, 80, 0, 0, 20, 'z'], [10, 15, 10, 6, 0, 'Rc'],
      [0, 110, 0, 0, -20, 'bbG'], [10, 15, 10, 6, 0, 'R*'], [0, 70, 0, 0, 0, 'Ta'], [15, 30, 15, -7, 0, 'R'], [0, 70, 0, 0, 0, 'po'],
      [15, 30, 15, 4, 0, 'gz']] },
  ],
};
// every track by id ('meadow-0'), in order
const RL_TRK = {};
const RL_ORDER = [];
for (const pl of RL_PLACES) {
  RL_TRACKS[pl.id].forEach((t, i) => {
    t.id = pl.id + '-' + i;
    t.place = pl.id;
    t.i = i;
    RL_TRK[t.id] = t;
    RL_ORDER.push(t.id);
  });
}
// G-RALLY2 (R-03 R1): mirror tracks: every track raced the other way round. Its sections come in reverse order, each bend turns
// the other way and each hill goes the other way (what was uphill is now downhill), with the same hazards on each section. The
// roadside things are placed again from the new id, so the scenery is new too. Id: the track's id + 'm' ('meadow-0m').
const rlMirrorPlan = plan => plan.slice().reverse().map(([a, h, l, c, dy, f]) => [l, h, a, c ? -c : 0, dy ? -dy : 0, f]);
const RL_MIRROR = RL_ORDER.map(id => {
  const b = RL_TRK[id], m = { name: 'Mirror ' + b.name, laps: b.laps, plan: rlMirrorPlan(b.plan), id: id + 'm', place: b.place, i: b.i, mirror: id };
  RL_TRK[m.id] = m;
  return m.id;
});
const RL_ALL = RL_ORDER.concat(RL_MIRROR); // every track: the 15 forwards, then the 15 mirror tracks
// the tracks of a place, forwards then mirror
const rlPlaceTracks = pid => RL_ALL.filter(id => RL_TRK[id].place === pid).map(id => RL_TRK[id]);
// the cups: 3 races each (track, weather), harder in order; tier makes the rivals a little faster (0-3).
// G-RALLY2: the Maple Cup (the fifth, new tracks) follows the Star Cup; the five mirror cups open when the first four cups each
// have a trophy (R-03 R1), then follow one another.
const RL_CUPS = [
  { id: 'sprout', name: 'Sprout Cup', hue: 'g', tier: 0, races: [['meadow-0', 'sun'], ['beach-0', 'sun'], ['meadow-1', 'dusk']] },
  { id: 'wave', name: 'Wave Cup', hue: 'b', tier: 1, races: [['beach-1', 'sun'], ['snow-0', 'snow'], ['meadow-2', 'rain']] },
  { id: 'frost', name: 'Frost Cup', hue: 'c', tier: 2, races: [['snow-1', 'snow'], ['city-0', 'night'], ['beach-2', 'fog']] },
  { id: 'star', name: 'Star Cup', hue: 'v', tier: 3, races: [['city-1', 'rain'], ['snow-2', 'sun'], ['city-2', 'night']] },
  { id: 'maple', name: 'Maple Cup', hue: 'o', tier: 3, races: [['woods-0', 'sun'], ['woods-1', 'fog'], ['woods-2', 'rain']] },
  { id: 'msprout', name: 'Mirror Sprout Cup', hue: 'g', tier: 1, mirror: 1, races: [['meadow-0m', 'dusk'], ['beach-0m', 'fog'], ['meadow-1m', 'rain']] },
  { id: 'mwave', name: 'Mirror Wave Cup', hue: 'b', tier: 2, mirror: 1, races: [['beach-1m', 'dusk'], ['snow-0m', 'fog'], ['meadow-2m', 'sun']] },
  { id: 'mfrost', name: 'Mirror Frost Cup', hue: 'c', tier: 3, mirror: 1, races: [['snow-1m', 'sun'], ['city-0m', 'rain'], ['beach-2m', 'dusk']] },
  { id: 'mstar', name: 'Mirror Star Cup', hue: 'v', tier: 3, mirror: 1, races: [['city-1m', 'night'], ['snow-2m', 'snow'], ['city-2m', 'rain']] },
  { id: 'mmaple', name: 'Mirror Maple Cup', hue: 'o', tier: 3, mirror: 1, races: [['woods-0m', 'dusk'], ['woods-1m', 'sun'], ['woods-2m', 'fog']] },
];
RL_CUPS.forEach((c, i) => { for (const [t] of c.races) RL_TRK[t].cup = i; });
const RL_M0 = RL_CUPS.findIndex(c => c.mirror); // the first mirror cup
const RL_PTS = [10, 8, 6, 5, 4, 3]; // cup points by place
const RL_TROPHY = ['', 'Gold', 'Silver', 'Bronze'];

/* ---- the friendly rivals: an animal driver and a kart colour each ---- */
const RL_RIVALS = [
  { id: 'fox', name: 'Fern', kind: 'Fox', car: 'b' },
  { id: 'bunny', name: 'Bo', kind: 'Bunny', car: 'p' },
  { id: 'bear', name: 'Bruno', kind: 'Bear', car: 'y' },
  { id: 'penguin', name: 'Pip', kind: 'Penguin', car: 'c' },
  { id: 'frog', name: 'Fizz', kind: 'Frog', car: 'v' },
];

/* ---- G-MOVES (v188): a new move, Drift, and a boss per cup, the champion race ----
   Drift (opens after RL_DRIFT_RACES races): a button beside the arrows, in Easy and in Pro. Held in a bend, the kart slides round
   at once (no 0.35 s wait, from a little lower speed than Pro's held turn) and keeps its line in the bend (the bend's push is
   held off, so a 5-year-old stays on the road); let go after half a second of drifting for a zoom. Pro's held turn still drifts.
   D or Shift on a keyboard. The move card shows once on the menu (S.rally.mv = 1 once seen).
   Champion race (opens once the cup was raced to the end): one friendly rival, the cup's champion, races the child one to one on
   the cup's last track. The champion's pace is a share of the top rival's (RL_CHAMP_PACE), less for each race not won
   (RL_CHAMP_EASE, up to RL_CHAMP_MAX races): rlChampBase. The usual gentle catch-up keeps it close. Finish first to win: sparkles
   (more the first time) and a crown on the cup; second costs nothing. S.rally.bs {cupId: {n: races not won, w: wins}}. */
const RL_DRIFT_RACES = 3;
const rlDriftOpen = (r = rlPeek()) => rlNum(r.races, 0, 1e7) >= RL_DRIFT_RACES;
// the champion of each of the five forward cups: a rival (RL_RIVALS) and their face for the boss screen
const RL_CHAMP = [['fox', 'fox'], ['bunny', 'rabbit'], ['bear', 'bear'], ['penguin', 'penguin'], ['frog', 'frog']];
const RL_CHAMP_PACE = { easy: 1.04, pro: 1.02 }, RL_CHAMP_EASE = .04, RL_CHAMP_MAX = 8, RL_CHAMP_PAY = [80, 15];
// review fix (v186): once the races not won reach RL_CHAMP_MAX the champion may not pass the child: within RL_CHAMP_NEAR of the
// child, or ahead, its pace is at most RL_CHAMP_HOLD of the child's (rlStep), so the child finishes first
const RL_CHAMP_HOLD = .92, RL_CHAMP_NEAR = 3;
const rlChampHold = (st, c) => !!(st.champ && st.champ.n >= RL_CHAMP_MAX && c.d > st.P.d - RL_SEG * RL_CHAMP_NEAR);
const rlChampOpen = (i, r = rlPeek()) => i < RL_CHAMP.length && rlNum(rlCupRec(r, RL_CUPS[i].id).runs, 0, 1e6) >= 1;
const rlChampRec = (i, r = rlPeek()) => rlObj(rlObj(r.bs)[RL_CUPS[i].id]);
// the champion's base pace (share of RL_VMAX) for cup i in a mode, after n races not won
const rlChampBase = (i, mode, n) => {
  const CU = RL_CU[mode == 'pro' ? 'pro' : 'easy'], tier = RL_CUPS[i].tier;
  return CU.base[4] * (1 + tier * CU.tier) * RL_CHAMP_PACE[mode == 'pro' ? 'pro' : 'easy'] * (1 - RL_CHAMP_EASE * Math.min(RL_CHAMP_MAX, Math.max(0, n | 0)));
};

/* ---- the garage: paint, stickers (bought with sparkles), car shapes (opened with stars), upgrades (sparkles + trophies) ---- */
// a race pays about 40-60 sparkles, so paint and stickers take about 20 races
const RL_PAINTS = [['r', 'Red', 0], ['b', 'Blue', 40], ['g', 'Green', 50], ['y', 'Yellow', 50], ['o', 'Orange', 60],
  ['p', 'Pink', 60], ['v', 'Purple', 80], ['c', 'Aqua', 80]];
const RL_STICKERS = [['', 'No sticker', 0], ['star', 'Star', 30], ['heart', 'Heart', 40], ['bolt', 'Lightning', 50],
  ['flower', 'Flower', 60], ['paw', 'Paw', 70], ['moon', 'Moon', 80], ['rainbow', 'Rainbow', 100], ['flame', 'Flame', 120]];
const RL_BODIES = [['kart', 'Kart', 0], ['buggy', 'Buggy', 6], ['rocket', 'Rocket car', 15]]; // [id, name, stars needed]
// upgrades: [id, name, what it does, icon, levels [sparkles, trophies needed]]
const RL_UPG = [
  ['grip', 'Grippy tyres', 'Less sliding on ice and puddles; bends push you less.', 'target', [[60, 0], [120, 1], [200, 2]]],
  ['turbo', 'Turbo', 'Zooms from pads, stars and drifts last longer.', 'bolt', [[60, 0], [120, 1], [200, 3]]],
  ['bumper', 'Bouncy bumper', 'Spins after a bump are shorter.', 'replay', [[50, 0], [100, 1], [180, 2]]],
];
// G-RALLY2 (R-03 R2, A2): the second garage tier, opened by finishing a mirror cup: body kits, wheels, horns and a trail, each with
// its fixed price (7,250 sparkles in all; the first tier is 2,060). [id, name, sparkles]; the first of each list is free and owned.
// They only change how the car looks and sounds: nothing drives faster.
const RL_KITS = [['', 'No kit', 0], ['stripes', 'Racing stripes', 250], ['spoiler', 'Big spoiler', 300], ['fins', 'Tail fins', 450],
  ['lights', 'Light bar', 500]];
const RL_WHEELS = [['', 'Black tyres', 0], ['white', 'White walls', 200], ['gold', 'Gold rims', 400], ['stars', 'Star wheels', 600],
  ['monster', 'Monster tyres', 800]];
const RL_HORNS = [['beep', 'Beep beep', 0], ['quack', 'Duck quack', 150], ['tune', 'Happy tune', 250], ['choo', 'Choo choo', 300],
  ['moo', 'Cow moo', 350]];
const RL_TRAILS = [['', 'No trail', 0], ['sparkle', 'Sparkle trail', 500], ['bubble', 'Bubble trail', 600], ['star', 'Star trail', 700],
  ['rainbow', 'Rainbow trail', 900]];
// every shop list by kind: [items, the save's owned map, the save's chosen field, tier]
const RL_SHOP = { paint: [RL_PAINTS, 'paints', 'paint', 1], stk: [RL_STICKERS, 'stks', 'stk', 1], kit: [RL_KITS, 'kits', 'kit', 2],
  whl: [RL_WHEELS, 'whls', 'whl', 2], horn: [RL_HORNS, 'horns', 'horn', 2], trail: [RL_TRAILS, 'trails', 'trail', 2] };
const RL_T2 = ['kit', 'whl', 'horn', 'trail'];

/* ---- the save (S.rally): read with defaults, every number checked; the sparkle count can never go below 0 ---- */
const rlNum = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
const rlObj = v => (v && typeof v == 'object' && !Array.isArray(v) ? v : {});
function rlS() {
  const r = (S.rally = rlObj(S.rally));
  r.spk = rlNum(r.spk, 0, 1e7);
  r.races = rlNum(r.races, 0, 1e7);
  r.best = rlObj(r.best);
  r.stars = rlObj(r.stars);
  for (const k in r.best) if (!RL_TRK[k] || !(+r.best[k] > 0)) delete r.best[k];
  for (const k in r.stars) if (!RL_TRK[k]) delete r.stars[k];
  else r.stars[k] = rlNum(r.stars[k], 0, 3);
  r.paints = rlObj(r.paints);
  r.paints.r = 1;
  if (!RL_PAINTS.some(p => p[0] === r.paint) || !r.paints[r.paint]) r.paint = 'r';
  r.stks = rlObj(r.stks);
  if (typeof r.stk != 'string' || (r.stk && !r.stks[r.stk])) r.stk = '';
  if (!RL_BODIES.some(b => b[0] === r.body) || !rlBodyOpen(r.body, r)) r.body = 'kart';
  if (r.mode !== 'easy' && r.mode !== 'pro') delete r.mode;
  r.quiz = !!r.quiz;
  r.tilt = !!r.tilt;
  if (!RL_PLACES.some(p => p.id === r.place)) r.place = 'meadow';
  // G-02b fields (absent in older saves): cups won, a cup being raced, best laps, ghosts, upgrades
  r.cups = rlObj(r.cups);
  for (const k in r.cups) {
    if (!RL_CUPS.some(c => c.id === k)) { delete r.cups[k]; continue; }
    const c = (r.cups[k] = rlObj(r.cups[k]));
    c.best = rlNum(c.best, 1, 4);
    c.runs = rlNum(c.runs, 0, 1e6);
  }
  if (r.cup != null) {
    const c = rlObj(r.cup), cup = RL_CUPS.find(x => x.id === c.id);
    if (!cup || !rlCupOpen(RL_CUPS.indexOf(cup), r)) delete r.cup;
    else {
      const pts = {};
      for (const w of ['you'].concat(RL_RIVALS.map(v => v.id))) pts[w] = rlNum(rlObj(c.pts)[w], 0, 30);
      r.cup = { id: c.id, i: rlNum(c.i, 0, 2), pts };
    }
  }
  r.lap = rlObj(r.lap);
  for (const k in r.lap) if (!RL_TRK[k] || !(+r.lap[k] > 0)) delete r.lap[k];
  else r.lap[k] = Math.round(+r.lap[k]);
  r.ghost = rlObj(r.ghost);
  for (const k in r.ghost) {
    const g = rlObj(r.ghost[k]);
    if (!RL_TRK[k] || !(+g.ms > 0) || typeof g.g != 'string' || g.g.length % 2 || g.g.length > 2400 || !/^[A-Za-z0-9_-]*$/.test(g.g)) delete r.ghost[k];
    else r.ghost[k] = { ms: Math.round(+g.ms), g: g.g };
  }
  const u = (r.upg = rlObj(r.upg));
  for (const k in u) if (!RL_UPG.some(x => x[0] === k)) delete u[k];
  for (const [k] of RL_UPG) u[k] = rlNum(u[k], 0, 3);
  // G-RALLY2 fields (absent in older saves): the second garage tier (owned maps and the chosen one; the free first item is
  // always owned), and tw, the date (today()) the day's twist paid its bonus
  for (const kind of RL_T2) {
    const [list, own, cur] = RL_SHOP[kind], o = (r[own] = rlObj(r[own]));
    for (const k in o) if (!list.some(x => x[0] === k && x[2] > 0)) delete o[k];
    else o[k] = 1;
    if (typeof r[cur] != 'string' || !list.some(x => x[0] === r[cur]) || (r[cur] !== list[0][0] && !o[r[cur]])) r[cur] = list[0][0];
  }
  if (typeof r.tw != 'string' || r.tw.length > 12) delete r.tw;
  // G-MOVES fields (absent in older saves): mv (1 once the Drift card was seen), bs (champion races: {cupId: {n, w}})
  if (r.mv !== 1) delete r.mv;
  r.bs = GH.bossRec(r.bs, k => RL_CUPS.some((c, i) => i < RL_CHAMP.length && c.id === k));
  if (typeof rlPlayS == 'function') rlPlayS(r); // HERO-RALLY-PLAY fields (absent in older saves): sk, asu, asf
  return r;
}
// the hub and the tests read without creating S.rally
const rlPeek = () => (S.rally && typeof S.rally == 'object' && !Array.isArray(S.rally) ? S.rally : {});
const rlStarsAll = (r = rlPeek()) => RL_ALL.reduce((a, k) => a + rlNum((r.stars || {})[k], 0, 3), 0);
const rlMode = (r = rlPeek()) => r.mode || ((S.grade == null ? 0 : +S.grade) <= 2 ? 'easy' : 'pro');
const rlCupRec = (r, id) => rlObj(rlObj(r.cups)[id]);
// trophies: cups finished in the top 3
const rlTrophies = (r = rlPeek()) => RL_CUPS.filter(c => { const b = rlNum(rlCupRec(r, c.id).best, 0, 4); return b >= 1 && b <= 3; }).length;
const rlWon = (r, c) => { const b = rlNum(rlCupRec(r, c.id).best, 0, 4); return b >= 1 && b <= 3; };
// G-RALLY2: the mirror cups open when the first four cups each have a trophy (so nobody is stuck: or each was raced 3 times)
const rlMirrorOpen = (r = rlPeek()) => RL_CUPS.slice(0, 4).every(c => rlWon(r, c) || rlNum(rlCupRec(r, c.id).runs, 0, 1e6) >= 3);
// a cup opens with a trophy in the one before, after racing the one before twice, or (the first four cups) when one of its tracks
// was raced (old saves); the first mirror cup opens with rlMirrorOpen
function rlCupOpen(i, r = rlPeek()) {
  const cup = RL_CUPS[i];
  if (!cup) return false;
  if (i == 0 || (i < 4 && cup.races.some(([t]) => rlNum((r.stars || {})[t], 0, 3) > 0))) return true;
  if (i == RL_M0) return rlMirrorOpen(r);
  const p = rlCupRec(r, RL_CUPS[i - 1].id);
  return rlWon(r, RL_CUPS[i - 1]) || rlNum(p.runs, 0, 1e6) >= 2;
}
// G-RALLY2: the second garage tier opens when a mirror cup was raced to the end
const rlT2Open = (r = rlPeek()) => RL_CUPS.some(c => c.mirror && rlNum(rlCupRec(r, c.id).runs, 0, 1e6) >= 1);
// a track can be raced on its own (and timed) when its cup is open or it was raced before
const rlTrackOpen = (id, r = rlPeek()) => !!RL_TRK[id] && (rlCupOpen(RL_TRK[id].cup, r) || rlNum((r.stars || {})[id], 0, 3) > 0);
function rlBodyOpen(id, r) {
  const b = RL_BODIES.find(x => x[0] === id);
  return !!b && rlStarsAll(r) >= b[2];
}
// buy an item: true when bought; never takes more sparkles than there are
// (kind: paint, stk, or since G-RALLY2 kit, whl, horn, trail: those only once the second tier is open)
function rlBuy(kind, id) {
  const r = rlS(), sh = RL_SHOP[kind];
  if (!sh) return false;
  const [list, ownK, , tier] = sh, own = r[ownK], it = list.find(x => x[0] === id);
  if (!it || !it[2] || own[id]) return false;
  if (tier == 2 && !rlT2Open(r)) return false;
  if (r.spk < it[2]) return false;
  r.spk -= it[2];
  own[id] = 1;
  return true;
}
// the next level of an upgrade: {lv, cost, need} or null at the top
function rlUpNext(id, r = rlPeek()) {
  const u = RL_UPG.find(x => x[0] === id);
  if (!u) return null;
  const lv = rlNum(rlObj(r.upg)[id], 0, 3);
  return lv >= u[4].length ? null : { lv: lv + 1, cost: u[4][lv][0], need: u[4][lv][1] };
}
function rlBuyUp(id) {
  const r = rlS(), nx = rlUpNext(id, r);
  if (!nx || r.spk < nx.cost || rlTrophies(r) < nx.need) return false;
  r.spk -= nx.cost;
  r.upg[id] = nx.lv;
  return true;
}
// G-RALLY2 (R-03 A2): the next thing to save for, shown on the menu: the cheapest thing the child can buy now or soon (an
// upgrade level whose trophies are won, paint, a sticker, and once the second tier is open its kits, wheels, horns and trails).
// {name, cost, kind, id} or {lock: true} when only the closed second tier is left, or null when everything is bought.
function rlSaveFor(r = rlPeek()) {
  const all = [], t2 = rlT2Open(r);
  for (const kind in RL_SHOP) {
    const [list, ownK, , tier] = RL_SHOP[kind], own = rlObj(r[ownK]);
    if (tier == 2 && !t2) continue;
    for (const [id, name, cost] of list) if (cost && !own[id]) all.push({ name, cost, kind, id });
  }
  for (const u of RL_UPG) {
    const nx = rlUpNext(u[0], r);
    if (nx && rlTrophies(r) >= nx.need) all.push({ name: u[1] + ' level ' + nx.lv, cost: nx.cost, kind: 'upg', id: u[0] });
  }
  if (!all.length) return t2 ? null : { lock: true };
  return all.sort((a, b) => a.cost - b.cost)[0];
}
// the menu's line for it
function rlSaveLine(r) {
  const s = rlSaveFor(r), spk = rlNum(r.spk, 0, 1e7);
  if (!s) return 'Everything in the garage is yours!';
  if (s.lock) return 'Race a mirror cup to open new things in the garage: body kits, wheels, horns and trails.';
  return spk >= s.cost ? `You can buy ${s.name} in the garage now (${s.cost} sparkles)!` : `Save for ${s.name}: ${s.cost} sparkles, ${s.cost - spk} more to go.`;
}
// a time in ms as 1:05.3
const rlTime = ms => {
  const t = Math.max(0, Math.round(ms / 100)), m = Math.floor(t / 600), s = (t % 600) / 10;
  return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
};
const rlOrd = n => n + (n == 1 ? 'st' : n == 2 ? 'nd' : n == 3 ? 'rd' : 'th');

/* ---- drawings (SVG in --a-* roles; the gh* shape helpers are in 59-game-hub.js) ---- */
// a tyre seen from behind: dark rubber, a grey sheen on the left, tread lines
const rlTyre = (x, y, w, h, lite) => ghR(x + 1.2, y + 1.2, w, h, gh1(w * .32), 'k') + ghR(x, y, w, h, gh1(w * .32), 'k2') +
  ghR(x + w * .16, y + h * .1, w * .2, h * .76, gh1(w * .1), 'e3', .6) + (lite ? '' : ghL(`M${gh1(x + w * .2)} ${gh1(y + h * .32)}h${gh1(w * .6)}M${gh1(x + w * .2)} ${gh1(y + h * .52)}h${gh1(w * .6)}` +
    `M${gh1(x + w * .2)} ${gh1(y + h * .72)}h${gh1(w * .6)}`, 'k', 1.4, .55));
// G-RALLY2: a tyre with the chosen wheels: white walls, gold rims, star wheels, monster tyres (bigger, chunky tread)
function rlWheel(x, y, w, h, lite, whl) {
  if (whl == 'monster') {
    const W = w * 1.22, H = h * 1.18;
    x -= (W - w) / 2;
    y -= H - h;
    w = W;
    h = H;
  }
  let s = rlTyre(x, y, w, h, lite);
  // the outer half of a tyre shows beside the body: decorations go there
  const cx = x + w * (x < 60 ? .3 : .7);
  if (whl == 'white') s += ghR(cx - w * .14, y + h * .08, w * .28, h * .84, gh1(w * .12), 'w', .95) + ghR(cx - w * .06, y + h * .14, w * .12, h * .72, gh1(w * .05), 'k2');
  else if (whl == 'gold') s += ghR(cx - w * .2, y + h * .26, w * .4, h * .48, gh1(w * .16), 'y2') + ghR(cx - w * .18, y + h * .28, w * .33, h * .4, gh1(w * .14), 'y') +
    ghE(cx - w * .06, y + h * .38, w * .07, h * .08, 'y1', .9);
  else if (whl == 'stars') s += `<path ${ghF('y')} d="${rwStarD(cx, y + h * .3, w * .26, w * .11)}"/><path ${ghF('y')} d="${rwStarD(cx, y + h * .72, w * .26, w * .11)}"/>`;
  else if (whl == 'monster') s += ghL(`M${gh1(x + w * .1)} ${gh1(y + h * .2)}h${gh1(w * .8)}M${gh1(x + w * .1)} ${gh1(y + h * .45)}h${gh1(w * .8)}` +
    `M${gh1(x + w * .1)} ${gh1(y + h * .7)}h${gh1(w * .8)}`, 'e3', gh1(h * .07), .8);
  return s;
}
// G-RALLY2: body kits seen from behind (viewBox 120 x 84): racing stripes go on the body (under the sticker), the spoiler, the tail
// fins and the light bar stand above it; hue h is the paint
function rlKitArt(kit, body, h, layer) {
  const top = body == 'rocket' ? 29 : 33, bot = body == 'rocket' ? 67 : 65;
  if (layer == 'under') return kit == 'stripes' ? ghR(48, top, 7, bot - top, 1, 'w', .92) + ghR(65, top, 7, bot - top, 1, 'w', .92) : '';
  if (kit == 'spoiler') return ghR(33, top - 8, 5, 9, 1, 'k2') + ghR(82, top - 8, 5, 9, 1, 'k2') + ghR(13, top - 13, 94, 8, 3, h + '2') +
    ghR(12, top - 14, 94, 6.5, 3, h) + ghR(16, top - 13, 40, 1.6, .8, h + '1', .9);
  if (kit == 'fins') return ghP(`M14 ${top + 14}L10 ${top - 16}L30 ${top + 2}Z`, h + '2') + ghP(`M15 ${top + 12}L11.6 ${top - 13}L28 ${top + 2}Z`, h) +
    ghP(`M106 ${top + 14}L110 ${top - 16}L90 ${top + 2}Z`, h + '2') + ghP(`M105 ${top + 12}L108.4 ${top - 13}L92 ${top + 2}Z`, h);
  if (kit == 'lights') return ghL('M44 9V3M76 9V3', 'e3', 2.4) + ghR(36, 0, 48, 6, 3, 'e3') + ghBall(44, 3, 3.4, 'r') + ghBall(60, 3, 3.4, 'y') +
    ghBall(76, 3, 3.4, 'b');
  return '';
}
// a heart path around (x, y), r about its half-width
const rlHeartD = (x, y, r) => `M${gh1(x)} ${gh1(y + r * .85)}C${gh1(x - r * 1.3)} ${gh1(y)} ${gh1(x - r * .9)} ${gh1(y - r * 1.05)}` +
  ` ${gh1(x)} ${gh1(y - r * .4)}C${gh1(x + r * .9)} ${gh1(y - r * 1.05)} ${gh1(x + r * 1.3)} ${gh1(y)} ${gh1(x)} ${gh1(y + r * .85)}Z`;
// a sticker on a white die-cut disc: star, heart, bolt, flower, paw, moon, rainbow, flame
function rlStk(id, x, y, r) {
  if (!id) return '';
  let s = ghC(x + r * .08, y + r * .1, r, 'w3') + ghC(x, y, r * .95, 'w');
  const q = r * .62;
  if (id == 'star') {
    s += `<path ${ghF('y2')} d="${rwStarD(x + q * .06, y + q * .1, q, q * .46)}"/>` + `<path ${ghF('y')} d="${rwStarD(x - q * .04, y, q * .9, q * .42)}"/>`;
  } else if (id == 'heart') {
    s += ghP(rlHeartD(x + q * .06, y + q * .08, q), 'r2') + ghP(rlHeartD(x, y, q * .9), 'r') + ghE(x - q * .45, y - q * .35, q * .2, q * .13, 'w', .7, -30);
  } else if (id == 'bolt') {
    const bd = (dx, k) => ghPts([[.15, -1], [-.55, .12], [-.05, .12], [-.25, 1], [.6, -.18], [.08, -.18], [.35, -1]]
      .map(([a, b]) => [x + dx + a * q * k, y + dx + b * q * k]));
    s += ghP(bd(q * .08, 1), 'y2') + ghP(bd(0, .92), 'y');
  } else if (id == 'flower') {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2, px = x + Math.cos(a) * q * .55, py = y + Math.sin(a) * q * .55;
      s += ghC(px + q * .05, py + q * .05, q * .4, 'p2') + ghC(px, py, q * .36, 'p');
    }
    s += ghBall(x, y, q * .34, 'y');
  } else if (id == 'paw') {
    s += ghE(x + q * .05, y + q * .35, q * .5, q * .4, 'n2') + ghE(x, y + q * .3, q * .46, q * .36, 'n');
    for (const [a, b] of [[-.62, -.12], [-.24, -.55], [.24, -.55], [.62, -.12]]) s += ghBall(x + a * q, y + b * q, q * .2, 'n');
  } else if (id == 'moon') {
    const m = (dx, R, c) => `<path ${ghF(c)} d="M${gh1(x + dx)} ${gh1(y - R)}a${gh1(R)} ${gh1(R)} 0 1 0 ${gh1(R * .9)} ${gh1(R * 1.6)}` +
      `a${gh1(R * .8)} ${gh1(R * .8)} 0 0 1 ${gh1(-R * .9)} ${gh1(-R * 1.6)}Z"/>`;
    s += m(q * .1, q, 'y2') + m(0, q * .92, 'y');
  } else if (id == 'rainbow') {
    ['r', 'o', 'y', 'g', 'b'].forEach((c, i) => {
      const R = q * (1 - i * .17);
      s += ghL(`M${gh1(x - R)} ${gh1(y + q * .45)}A${gh1(R)} ${gh1(R)} 0 0 1 ${gh1(x + R)} ${gh1(y + q * .45)}`, c, gh1(q * .18));
    });
  } else if (id == 'flame') {
    const f = (k, c) => ghP(`M${gh1(x)} ${gh1(y - q * k)}C${gh1(x + q * .9 * k)} ${gh1(y - q * .2 * k)} ${gh1(x + q * .85 * k)} ${gh1(y + q)}` +
      ` ${gh1(x)} ${gh1(y + q)}C${gh1(x - q * .85 * k)} ${gh1(y + q)} ${gh1(x - q * .9 * k)} ${gh1(y - q * .2 * k)} ${gh1(x)} ${gh1(y - q * k)}Z`, c);
    s += f(1.05, 'o2') + f(.95, 'o') + f(.5, 'y');
  }
  return s;
}
// a driver's head seen from behind, around (60, 24): the player's helmet (hue h) or an animal
function rlBackHead(who, h) {
  if (who == 'fox') {
    return ghP('M84 46C106 46 114 26 102 14C100 26 94 33 82 38Z', 'o2') + ghP('M84 44C104 44 111 27 102 16C99 27 93 33 82.5 37Z', 'o') +
      ghP('M102 14C108 18 110 24 108.5 30C104 28 101 22 102 14Z', 'w') +
      ghP('M45 18L47 1L58 12Z', 'o2') + ghP('M46 17L47.6 3.4L56.4 12.4Z', 'o') + ghP('M46.6 9L47.4 2.6L51 6Z', 'k2') +
      ghP('M75 18L73 1L62 12Z', 'o2') + ghP('M74 17L72.4 3.4L63.6 12.4Z', 'o') + ghP('M73.4 9L72.6 2.6L69 6Z', 'k2') +
      ghBall(60, 24, 14, 'o');
  }
  if (who == 'bunny') {
    return ghE(51.5, 6, 5.4, 14, 'w3', null, -10) + ghE(51, 5.4, 4.6, 13, 'w', null, -10) + ghE(51.6, 7.5, 2, 8.5, 'p1', .9, -10) +
      ghE(68.5, 6, 5.4, 14, 'w3', null, 10) + ghE(68, 5.4, 4.6, 13, 'w', null, 10) + ghE(68.4, 7.5, 2, 8.5, 'p1', .9, 10) +
      ghC(61, 26, 14.6, 'w3') + ghBall(60, 25, 14, 'w');
  }
  if (who == 'bear') {
    return ghBall(46.5, 12, 6.4, 'n') + ghC(46.5, 12, 2.8, 'n2') + ghBall(73.5, 12, 6.4, 'n') + ghC(73.5, 12, 2.8, 'n2') + ghBall(60, 24, 14.5, 'n');
  }
  if (who == 'penguin') {
    return ghC(61, 25, 15, 'k') + ghC(59.6, 23.6, 13.4, 'k2') + ghE(54.5, 17, 4, 2.4, 'w', .3, -35) +
      ghP('M70 34L88 27L86 37Z', 'r2') + ghP('M70 33.4L86 28.4L84.6 35.6Z', 'r') + ghR(45, 32, 30, 7, 3.5, 'r2') + ghR(45, 31, 30, 6, 3, 'r');
  }
  if (who == 'frog') return ghBall(60, 25, 14.6, 'g') + ghBall(49.5, 14, 6.6, 'g') + ghBall(70.5, 14, 6.6, 'g');
  // the player's helmet: white with a stripe in the car's paint
  return ghC(61, 24, 14.6, 'w3') + ghBall(60, 23, 14, 'w') + ghL('M60 9.4V36.6', h, 5) + ghL('M58.6 10.6V22', h + '1', 1.4, .8) +
    ghR(47, 33, 26, 5, 2.5, 'k2');
}
// a car seen from behind, viewBox 120 x 84 (ground at 80): body kart | buggy | rocket, paint hue h, sticker st, driver who;
// lite leaves out the small details (pipes, glints, tread) for small pictures. GFX-RALLY: part picks one layer of the same drawing (in
// the same viewBox, so the layers put back together are the whole car): 'w' the wheels, the shadow and the chassis bar, 'h' the
// driver's head (and the light bar behind it), 'b' the body, 'bh' the head and the body; none: the whole car (menus, garage)
function rlCarArt(body, h, st, who, lite, kx, part) {
  const pw = !part || part == 'w', ph = !part || part == 'h' || part == 'bh', pb = !part || part == 'b' || part == 'bh';
  let s = pw ? ghShad(60, 79, 56, 5, .18) : '';
  const kit = (kx && kx.kit) || '', whl = (kx && kx.whl) || '', over = kit ? rlKitArt(kit, body, h, 'over') : '', under = kit ? rlKitArt(kit, body, h, 'under') : '';
  // the light bar sits behind the driver's head; the spoiler and the fins in front of it
  const head = ph ? (kit == 'lights' ? over : '') + rlBackHead(who, h) : '', front = kit == 'lights' ? '' : over;
  if (part == 'h') return head;
  if (body == 'rocket') {
    const wh = pw ? rlWheel(12, 62, 16, 16, lite, whl) + rlWheel(92, 62, 16, 16, lite, whl) : '';
    if (part == 'w') return s + wh;
    return s + wh + head +
      ghP('M30 36L6 72H34Z', h + '2') + ghP('M30 36.6L8.6 70.6H32.6Z', h) + ghP('M90 36L114 72H86Z', h + '2') + ghP('M90 36.6L111.4 70.6H87.4Z', h) +
      ghR(25, 31, 72, 40, 18, h + '2') + ghR(23, 29, 71, 38, 17, h) + ghR(30, 32, 36, 5, 2.5, h + '1', .85) +
      ghR(27, 56, 66, 9, 4.5, h + '3', .45) + ghC(60, 51, 12, 'e3') + ghC(59.4, 50.4, 10.6, 'e1') + ghC(60, 51, 8, 'o') +
      ghC(60, 51, 4.6, 'y1') + ghE(57, 48, 2.2, 1.4, 'w', .8, -30) + ghR(11, 66, 10, 4, 2, 'y') + ghR(99, 66, 10, 4, 2, 'y') + under +
      rlStk(st, 40, 42, 7.5) + front;
  }
  const big = body == 'buggy', ty = big ? 40 : 46, th = big ? 38 : 31, tw = big ? 27 : 24;
  if (pw) s += rlWheel(big ? 3 : 6, ty, tw, th, lite, whl) + rlWheel(90, ty, tw, th, lite, whl) + ghR(26, 58, 68, 6, 3, 'k2');
  if (part == 'w') return s;
  s += head;
  if (big) s += ghL('M35 38C35 7 85 7 85 38', 'e3', 5.4) + ghL('M34.2 36C34.2 8.6 83.6 8.6 83.6 34', 'e1', 2, .9);
  return s + ghR(20, 35, 82, 34, 13, h + '2') + ghR(18, 33, 80, 32, 12, h) + ghR(25, 36, 42, 5, 2.5, h + '1', .85) +
    ghR(21, 55, 78, 8, 4, h + '3', .4) + under +
    ghR(23, 41, 13, 8, 4, 'y2') + ghR(22.4, 40.4, 12, 7, 3.5, 'y') + ghR(84, 41, 13, 8, 4, 'y2') + ghR(83.4, 40.4, 12, 7, 3.5, 'y') +
    ghR(27, 66, 67, 7, 3.5, 'e3') + ghR(26, 65, 67, 6, 3, 'e1') + rlStk(st, 60, 47, 9) + (lite ? '' : ghE(25.6, 42.4, 2.4, 1.2, 'w', .8) +
    ghE(86.6, 42.4, 2.4, 1.2, 'w', .8) + ghR(30, 66, 30, 1.6, .8, 'w', .7) + ghC(47, 71, 4, 'e3') + ghC(46.5, 70.5, 3, 'e1') + ghC(47, 71, 1.6, 'k2') +
    ghC(73, 71, 4, 'e3') + ghC(72.5, 70.5, 3, 'e1') + ghC(73, 71, 1.6, 'k2')) + front;
}
// the child's car drawing with everything chosen in the garage (look: optional overrides while trying something on)
const rlMyKx = (r, look = {}) => ({ kit: look.kit != null ? look.kit : r.kit || '', whl: look.whl != null ? look.whl : r.whl || '' });
// a face from the front (menus, the podium): the five animals or the player's helmet (hue h); centre x, y, scale k (head radius 15k)
function rlFace(who, x, y, k, h = 'r') {
  const X = v => gh1(x + v * k), Y = v => gh1(y + v * k);
  const eyes = (dy = 0, gap = 6) => ghE(x - gap * k, y + (dy - 1) * k, 2.2 * k, 2.8 * k, 'k') + ghE(x + gap * k, y + (dy - 1) * k, 2.2 * k, 2.8 * k, 'k') +
    ghC(x - (gap + .8) * k, y + (dy - 2.2) * k, .85 * k, 'w') + ghC(x + (gap - .8) * k, y + (dy - 2.2) * k, .85 * k, 'w');
  const smile = (dy, w) => ghL(`M${X(-w)} ${Y(dy)}Q${X(0)} ${Y(dy + 3)} ${X(w)} ${Y(dy)}`, 'k', gh1(1.3 * k));
  const cheeks = dy => ghE(x - 10 * k, y + dy * k, 2.6 * k, 1.7 * k, 'p', .6) + ghE(x + 10 * k, y + dy * k, 2.6 * k, 1.7 * k, 'p', .6);
  let s = ghShad(x + 1 * k, y + 17 * k, 13 * k, 2.4 * k, .12);
  if (who == 'fox') {
    s += ghP(`M${X(-13)} ${Y(-4)}L${X(-12)} ${Y(-20)}L${X(-2)} ${Y(-11)}Z`, 'o2') + ghP(`M${X(13)} ${Y(-4)}L${X(12)} ${Y(-20)}L${X(2)} ${Y(-11)}Z`, 'o2') +
      ghP(`M${X(-11)} ${Y(-7)}L${X(-11)} ${Y(-17)}L${X(-4)} ${Y(-11)}Z`, 'w') + ghP(`M${X(11)} ${Y(-7)}L${X(11)} ${Y(-17)}L${X(4)} ${Y(-11)}Z`, 'w') +
      ghBall(x, y, 15 * k, 'o') + ghE(x, y + 6 * k, 9 * k, 6.5 * k, 'w') + eyes() + ghE(x, y + 3.4 * k, 2 * k, 1.5 * k, 'k') + smile(6.6, 2.4) + cheeks(5);
  } else if (who == 'bunny') {
    s += ghE(x - 6 * k, y - 17 * k, 4.4 * k, 12 * k, 'w3', null, -8) + ghE(x - 6.4 * k, y - 17.4 * k, 3.8 * k, 11 * k, 'w', null, -8) +
      ghE(x - 6.2 * k, y - 16 * k, 1.8 * k, 7.5 * k, 'p', .85, -8) + ghE(x + 6 * k, y - 17 * k, 4.4 * k, 12 * k, 'w3', null, 8) +
      ghE(x + 5.6 * k, y - 17.4 * k, 3.8 * k, 11 * k, 'w', null, 8) + ghE(x + 5.8 * k, y - 16 * k, 1.8 * k, 7.5 * k, 'p', .85, 8) +
      ghC(x + 1 * k, y + 1 * k, 15 * k, 'w3') + ghBall(x, y, 14.4 * k, 'w') + eyes() + ghE(x, y + 3.2 * k, 1.8 * k, 1.3 * k, 'p2') +
      smile(6, 2.4) + cheeks(4.5);
  } else if (who == 'bear') {
    s += ghBall(x - 11 * k, y - 11 * k, 5.4 * k, 'n') + ghC(x - 11 * k, y - 11 * k, 2.6 * k, 'n2') + ghBall(x + 11 * k, y - 11 * k, 5.4 * k, 'n') +
      ghC(x + 11 * k, y - 11 * k, 2.6 * k, 'n2') + ghBall(x, y, 15 * k, 'n') + ghE(x, y + 5.5 * k, 7 * k, 5.4 * k, 't1') + eyes(-1) +
      ghE(x, y + 3.2 * k, 2.4 * k, 1.7 * k, 'k') + smile(6.4, 2.2) + cheeks(4);
  } else if (who == 'penguin') {
    s += ghC(x + 1 * k, y + 1 * k, 15 * k, 'k') + ghC(x - .6 * k, y - .6 * k, 13.6 * k, 'k2') + ghE(x - 4.6 * k, y + 1.5 * k, 6.4 * k, 9 * k, 'w') +
      ghE(x + 4.6 * k, y + 1.5 * k, 6.4 * k, 9 * k, 'w') + eyes(0, 5) + ghP(`M${X(-3)} ${Y(3.4)}L${X(3)} ${Y(3.4)}L${X(0)} ${Y(7.4)}Z`, 'o') +
      cheeks(5.5) + ghR(x - 12 * k, y + 12 * k, 24 * k, 5 * k, gh1(2.5 * k), 'r2') + ghR(x - 12 * k, y + 11.4 * k, 24 * k, 4.2 * k, gh1(2 * k), 'r');
  } else if (who == 'frog') {
    s += ghE(x + 1 * k, y + 2 * k, 17 * k, 13 * k, 'g2') + ghE(x - .5 * k, y + .8 * k, 16 * k, 12 * k, 'g') +
      ghBall(x - 7.5 * k, y - 10 * k, 6 * k, 'g') + ghBall(x + 7.5 * k, y - 10 * k, 6 * k, 'g') + ghC(x - 7.5 * k, y - 10 * k, 3.8 * k, 'w') +
      ghC(x + 7.5 * k, y - 10 * k, 3.8 * k, 'w') + ghC(x - 7 * k, y - 9.6 * k, 2 * k, 'k') + ghC(x + 8 * k, y - 9.6 * k, 2 * k, 'k') +
      ghL(`M${X(-7)} ${Y(3)}Q${X(0)} ${Y(9)} ${X(7)} ${Y(3)}`, 'k', gh1(1.4 * k)) + cheeks(3) + ghE(x - 4 * k, y - 3 * k, 4 * k, 2 * k, 'g1', .5, -20);
  } else {
    const visor = (d, c) => ghP(`M${X(-11 + d)} ${Y(-2 - d * .3)}Q${X(0)} ${Y(-8 - d * .4)} ${X(11 - d)} ${Y(-2 - d * .3)}` +
      `Q${X(12 - d)} ${Y(7 - d)} ${X(0)} ${Y(8 - d * 1.2)}Q${X(-12 + d)} ${Y(7 - d)} ${X(-11 + d)} ${Y(-2 - d * .3)}Z`, c);
    s += ghBall(x, y, 15 * k, h) + ghL(`M${X(0)} ${Y(-15)}V${Y(-8)}`, 'w', gh1(2.6 * k)) + visor(0, 'c2') + visor(1, 'c') +
      ghE(x - 5 * k, y - 2.4 * k, 3.2 * k, 1.6 * k, 'w', .8, -15);
  }
  return s;
}

// a drawing placed in a box: a nested <svg> with its own viewBox (pictures may not use scale transforms)
const rlNest = (x, y, w, h, vw, vh, inner) =>
  `<svg x="${gh1(x)}" y="${gh1(y)}" width="${gh1(w)}" height="${gh1(h)}" viewBox="0 0 ${vw} ${vh}">${inner}</svg>`;
// one path of many small rectangles (lit windows, checks): [x, y, w, h] each
const rlRects = (list, c, o) => ghP(list.map(([x, y, w, h]) => `M${gh1(x)} ${gh1(y)}h${gh1(w)}v${gh1(h)}h${gh1(-w)}Z`).join(''), c, o);
// a little flower: five petals round a yellow middle
const rlBloom = (x, y, r, c) => {
  let s = '';
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * .4 - Math.PI / 2;
    s += ghC(x + Math.cos(a) * r * .6, y + Math.sin(a) * r * .6, r * .5, c);
  }
  return s + ghC(x, y, r * .38, 'y') + ghC(x - r * .12, y - r * .12, r * .14, 'w', .8);
};
// a snowy pine: three tiers, the light (left) side lighter, a snow cap on each tier
function rlPine(x, y, s) {
  let d = ghShad(x + 2 * s, y, 20 * s, 3 * s) + ghR(x - 4 * s, y - 22 * s, 8 * s, 22 * s, gh1(2 * s), 'n2');
  for (let t = 0; t < 3; t++) {
    const top = y - (116 - t * 30) * s, hw = (17 + t * 8) * s, bot = top + 44 * s;
    d += ghP(ghPts([[x + 2 * s, top], [x + hw + 2 * s, bot + 1 * s], [x - hw + 2 * s, bot + 1 * s]]), 'g3') +
      ghP(ghPts([[x, top], [x + hw, bot], [x - hw, bot]]), 'g2') + ghP(ghPts([[x, top], [x, bot], [x - hw, bot]]), 'g') +
      ghP(`M${gh1(x)} ${gh1(top)}L${gh1(x + hw * .42)} ${gh1(top + 18 * s)}Q${gh1(x + hw * .2)} ${gh1(top + 14 * s)} ${gh1(x)} ${gh1(top + 19 * s)}` +
        `Q${gh1(x - hw * .2)} ${gh1(top + 14 * s)} ${gh1(x - hw * .42)} ${gh1(top + 18 * s)}Z`, 'w');
  }
  return d;
}
// a building with lit windows (city): x, ground y, width, height, hue, window hue
function rlTower(x, y, w, h, c, wc) {
  const win = [], off = [];
  for (let r = 0, yy = y - h + 14; yy < y - 20; r++, yy += 20) {
    for (let k = 0, xx = x + 10; xx < x + w - 14; k++, xx += 18) ((r * 7 + k * 3) % 5 == 1 ? off : win).push([xx, yy, 10, 12]);
  }
  return ghShad(x + w / 2 + 4, y, w / 2 + 4, 4) + ghR(x + 3, y - h + 3, w, h, 4, c + '3') + ghR(x, y - h, w, h, 4, c + '2') +
    ghR(x + 2, y - h + 2, 8, h - 4, 3, c, .7) + rlRects(win, wc) + rlRects(off, c + '3', .7) +
    ghL(`M${gh1(x + w * .7)} ${gh1(y - h)}V${gh1(y - h - 16)}`, 'e3', 2.4) + ghC(x + w * .7, y - h - 17, 3, 'r');
}
// roadside things: viewBox [w, h] with the ground at the bottom middle; wr = width on the road in road half-widths
const RL_PROPS = {
  tree: { vb: [80, 110], wr: 1.1, art: () => ghShad(42, 106, 30, 4.5, .15) + ghR(35.5, 64, 10, 42, 3, 'n2') + ghR(35, 64, 7.5, 42, 3, 'n') +
    ghBall(24, 56, 17, 'g') + ghBall(56, 54, 18, 'g') + ghBall(40, 34, 24, 'g') + ghBall(28, 44, 3.2, 'r') + ghBall(52, 38, 3.2, 'r') +
    ghBall(46, 58, 3.2, 'r') },
  bush: { vb: [90, 52], wr: .75, art: () => ghShad(46, 49, 40, 3.5, .14) + ghBall(24, 35, 15, 'g') + ghBall(66, 34, 16, 'g') +
    ghBall(45, 26, 19, 'g') + rlBloom(30, 22, 7, 'p') + rlBloom(58, 18, 7, 'w') + rlBloom(72, 32, 6, 'p') },
  flowers: { vb: [80, 46], wr: .5, art: () => ghShad(40, 44, 34, 2.6, .12) + ghL('M16 44V24M40 44V14M64 44V24', 'g2', 2.6) +
    ghE(28, 34, 8, 3.4, 'g', null, -30) + ghE(52, 32, 8, 3.4, 'g', null, 30) + rlBloom(16, 22, 11, 'r') + rlBloom(40, 13, 12, 'v') +
    rlBloom(64, 22, 11, 'o') },
  fence: { vb: [110, 52], wr: 1.1, art: () => {
    let s = ghShad(55, 50, 54, 3, .12);
    for (const x of [10, 55, 100]) s += ghP(`M${x - 5} 50V14L${x} 8L${x + 5} 14V50Z`, 'm2') + ghP(`M${x - 5} 50V14L${x} 8L${x + 3} 11V50Z`, 'm');
    return s + ghR(2, 19, 106, 7, 2, 'm2') + ghR(2, 18, 106, 5.4, 2, 'm') + ghR(2, 34, 106, 7, 2, 'm2') + ghR(2, 33, 106, 5.4, 2, 'm') +
      ghR(4, 18.6, 60, 1.4, .7, 'w', .8) + ghR(4, 33.6, 60, 1.4, .7, 'w', .8);
  } },
  palm: { vb: [110, 150], wr: 1.15, art: () => {
    let s = ghShad(52, 147, 24, 3.4, .15);
    for (let i = 0; i < 9; i++) s += ghE(48 + i * i * .14, 144 - i * 13, 7.4 - i * .3, 8, 'n2') + ghE(47 + i * i * .14, 143 - i * 13, 6.4 - i * .3, 6, 'n');
    const leaf = (ex, ey, cx, cy, c) => ghP(`M60 34Q${cx} ${cy - 12} ${ex} ${ey}Q${cx + 4} ${cy + 6} 60 38Z`, c);
    return s + leaf(4, 50, 28, 18, 'g2') + leaf(106, 52, 90, 18, 'g2') + leaf(18, 70, 34, 38, 'g2') + leaf(100, 74, 86, 40, 'g2') +
      leaf(8, 46, 30, 14, 'g') + leaf(102, 46, 86, 14, 'g') + leaf(46, 4, 52, 16, 'g') + leaf(80, 6, 72, 14, 'g') +
      ghBall(55, 42, 5, 'n') + ghBall(65, 43, 5, 'n') + ghBall(60, 47, 5, 'n');
  } },
  umbrella: { vb: [90, 100], wr: .9, art: () => {
    let st = '';
    for (let i = 0; i < 6; i += 2) st += ghPts([[45, 12], [6 + i * 13, 44], [19 + i * 13, 44]]);
    return ghShad(45, 97, 34, 4, .15) + ghL('M46 100V18', 'e3', 3.2) + ghL('M45 100V18', 'e1', 1.4, .8) +
      ghP('M4 46Q8 12 45 10Q82 12 86 46Z', 'r2') + ghP('M5 44Q9 13 45 11.4Q80 13 83 44Z', 'r') + ghP(st, 'w') +
      ghP('M4 44a6.8 5 0 0 0 13.6 0a6.8 5 0 0 0 13.6 0a6.8 5 0 0 0 13.6 0a6.8 5 0 0 0 13.6 0a6.8 5 0 0 0 13.6 0a6.8 5 0 0 0 13.6 0Z', 'r2') +
      ghE(28, 22, 9, 3.6, 'w', .45, -25) + ghBall(45, 10, 3.4, 'y');
  } },
  rock: { vb: [70, 46], wr: .6, art: () => ghShad(36, 44, 32, 3, .14) + ghP('M6 44C4 30 16 14 32 12C50 10 66 24 64 44Z', 'e2') +
    ghP('M8 42C6 30 17 15.6 31 14C46 13 58 24 58 40Z', 'e') + ghE(24, 22, 8, 4, 'e1', .85, -20) + ghE(46, 34, 5, 2.4, 'e2', .6) },
  hut: { vb: [80, 96], wr: 1.0, art: () => ghShad(42, 93, 36, 3.6, .15) + ghR(12, 40, 58, 54, 3, 'b2') + ghR(10, 38, 56, 54, 3, 'b') +
    rlRects([[18, 38, 7, 54], [32, 38, 7, 54], [46, 38, 7, 54]], 'w', .85) + ghR(30, 60, 18, 34, 8, 'n2') + ghR(30, 60, 15, 34, 7, 'n') +
    ghC(42, 78, 1.6, 'y') + ghP('M2 42L40 8L80 42Z', 'r2') + ghP('M3 40L40 9.4L76 40Z', 'r') + ghP('M3 40L40 9.4L30 22Z', 'r1', .5) },
  pine: { vb: [80, 132], wr: .95, art: () => rlPine(40, 129, 1) },
  igloo: { vb: [100, 62], wr: 1.15, art: () => ghShad(50, 59, 48, 3.4, .14) + ghP('M4 60A46 46 0 0 1 96 60Z', 'w3') +
    ghP('M5 59A44 44 0 0 1 91 59Z', 'w2') + ghP('M5 59A43 43 0 0 1 84 46C70 34 40 26 12 44Z', 'w') +
    ghL('M10 46H90M18 34H82M32 24H68M30 46V34M52 46V34M72 46V34M44 34V24M58 34V24', 'w3', 1.4, .8) +
    ghP('M36 60V48A14 14 0 0 1 64 48V60Z', 'b2') + ghP('M40 60V49A10 10 0 0 1 60 49V60Z', 'k2') },
  snowman: { vb: [64, 104], wr: .6, art: () => ghShad(33, 101, 24, 3, .15) + ghC(33, 81, 20, 'w3') + ghBall(32, 80, 19, 'w') +
    ghC(33, 51, 15, 'w3') + ghBall(32, 50, 14, 'w') + ghC(33, 27, 12, 'w3') + ghBall(32, 26, 11, 'w') +
    ghR(19, 33, 27, 6, 3, 'r2') + ghR(19, 32.4, 26, 5, 2.5, 'r') + ghR(35, 34, 6, 15, 3, 'r') + ghC(32, 47, 1.9, 'k2') + ghC(32, 56, 1.9, 'k2') +
    ghC(28, 24, 1.7, 'k') + ghC(36, 24, 1.7, 'k') + ghP('M32 27L44 29.4L32 31Z', 'o') + ghE(26, 30, 2.2, 1.4, 'p', .6) + ghE(38, 30, 2.2, 1.4, 'p', .6) +
    ghR(23, 3, 18, 14, 2, 'k2') + ghR(18, 15, 28, 4, 2, 'k2') + ghR(23, 12, 18, 3, 0, 'r') },
  tower: { vb: [100, 220], wr: 1.2, art: () => rlTower(8, 218, 80, 190, 'v', 'y1') },
  tower2: { vb: [110, 170], wr: 1.3, art: () => rlTower(8, 168, 92, 140, 'b', 'o1') },
  lamp: { vb: [54, 150], wr: .45, art: () => ghC(34, 24, 21, 'y1', .3) + ghC(34, 24, 12, 'y1', .45) + ghShad(20, 148, 12, 2.4, .2) +
    ghL('M19 148V34Q19 20 32 20', 'e3', 4.4) + ghL('M18 146V34Q18 21 30 20', 'e1', 1.4, .7) + ghR(25, 15, 20, 8, 3, 'e2') +
    ghE(35, 24, 7, 3.4, 'y1') + ghR(12, 138, 14, 11, 3, 'e3') },
  cone: { vb: [44, 46], wr: .3, art: () => ghShad(22, 44, 20, 2.4, .18) + ghR(4, 39, 36, 6, 2, 'o2') + ghP('M13 40L22 5L31 40Z', 'o2') +
    ghP('M13 40L21.4 5.6L28 40Z', 'o') + ghP('M17.5 22H26.5L28.3 29H15.7Z', 'w') + ghP('M15 33H29L30 37H14Z', 'w', .9) },
  // the start and finish arch over the road, the boost gate (answers are written on the three boards), a sparkle to collect
  arch: { vb: [300, 132], wr: 2.6, art: () => {
    const sq = [[], []];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 20; c++) sq[(r + c) % 2].push([18 + c * 13.2, 12 + r * 13, 13.2, 13]);
    return ghShad(14, 131, 10, 2, .2) + ghShad(288, 131, 10, 2, .2) + ghR(8, 18, 12, 114, 4, 'e3') + ghR(7, 18, 9, 114, 4, 'e1') +
      ghR(282, 18, 12, 114, 4, 'e3') + ghR(281, 18, 9, 114, 4, 'e1') + ghR(16, 10, 270, 32, 4, 'k') + rlRects(sq[0], 'w') +
      rlRects(sq[1], 'k2') + ghR(18, 12, 264, 3, 1.5, 'w', .5) + ghBall(13, 13, 10, 'r') + ghBall(289, 13, 10, 'b') +
      ghE(9, 9, 3, 2, 'w', .6, -30) + ghE(285, 9, 3, 2, 'w', .6, -30);
  } },
  gate: { vb: [300, 112], wr: 2.6, art: () => {
    let s = ghShad(14, 111, 10, 2, .2) + ghShad(288, 111, 10, 2, .2) + ghR(8, 8, 12, 104, 4, 'v3') + ghR(7, 8, 9, 104, 4, 'v1') +
      ghR(282, 8, 12, 104, 4, 'v3') + ghR(281, 8, 9, 104, 4, 'v1') + ghR(10, 4, 282, 16, 6, 'v2') + ghR(9, 3, 282, 13, 6, 'v');
    for (const x of [77, 150, 223]) {
      s += ghL(`M${x - 18} 18V26M${x + 18} 18V26`, 'e3', 2) + ghR(x - 32, 25, 66, 50, 9, 'v3') + ghR(x - 33, 24, 64, 47, 8, 'w');
    }
    for (const x of [44, 112, 188, 256]) s += `<path ${ghF('y2')} d="${rwStarD(x + .6, 11.6, 6, 2.6)}"/><path ${ghF('y')} d="${rwStarD(x, 11, 5.4, 2.4)}"/>`;
    return s;
  } },
  sparkle: { vb: [40, 40], wr: .3, art: () => ghC(20, 20, 17, 'y1', .35) + `<path ${ghF('y2')} d="${rwStarD(21, 21, 17, 5.6, 4)}"/>` +
    `<path ${ghF('y')} d="${rwStarD(20, 20, 15.6, 5, 4)}"/><path ${ghF('y1')} d="${rwStarD(17.6, 17.6, 6.4, 2.2, 4)}"/>` + ghC(15, 15, 1.6, 'w', .9) },
};
// G-02b: things on the road (hazards, pick-ups) in the same style; wr = width on the road in road half-widths
Object.assign(RL_PROPS, {
  duck: { vb: [66, 58], wr: .3, art: () => ghShad(32, 55, 22, 3, .16) + ghL('M25 50V56M36 50V56', 'o2', 2.6) + ghE(32, 40, 21, 13, 'y2') +
    ghE(30.6, 38.6, 20, 12, 'y') + ghE(25, 37, 10, 6, 'y2', .8, -12) + ghBall(47, 20, 11, 'y') + ghP('M56 18L66 22L56 26Z', 'o2') +
    ghP('M56 18L64.6 21.4L56 23.6Z', 'o') + ghC(49, 16.6, 1.9, 'k') + ghC(49.6, 16, .6, 'w') + ghE(43, 24, 2.4, 1.5, 'p', .6) },
  crab: { vb: [70, 46], wr: .34, art: () => ghShad(35, 43, 28, 3, .16) + ghL('M19 33L9 42M23 35L15 44M51 33L61 42M47 35L55 44', 'r2', 2.6) +
    ghE(35, 30, 20, 12, 'r2') + ghE(34, 29, 19, 11, 'r') + ghE(28, 25, 8, 3.4, 'r1', .7, -10) + ghBall(10, 18, 7, 'r') + ghBall(60, 18, 7, 'r') +
    ghP('M5 13L12 18L3 20Z', 'r2') + ghP('M65 13L58 18L67 20Z', 'r2') + ghL('M30 20V12M40 20V12', 'r2', 2) + ghC(30, 11, 3.4, 'w') +
    ghC(40, 11, 3.4, 'w') + ghC(30.6, 11, 1.7, 'k') + ghC(40.6, 11, 1.7, 'k') + ghL('M30 32Q35 35 40 32', 'k', 1.4) },
  chick: { vb: [52, 62], wr: .26, art: () => ghShad(26, 59, 17, 2.6, .16) + ghE(18, 58, 5, 2.4, 'o') + ghE(34, 58, 5, 2.4, 'o') +
    ghE(27, 39, 17, 19, 'e2') + ghE(26, 38, 16, 18, 'e') + ghE(26, 30, 11, 10, 'w') + ghE(21, 26, 4, 2.6, 'e1', .6, -30) +
    ghC(21.6, 28, 2, 'k') + ghC(30.4, 28, 2, 'k') + ghC(22.2, 27.4, .6, 'w') + ghC(31, 27.4, .6, 'w') + ghP('M23 33H29L26 37Z', 'k2') +
    ghE(11, 42, 4, 9, 'e2', null, 20) + ghE(41, 42, 4, 9, 'e2', null, -20) },
  hayroll: { vb: [64, 64], wr: .5, art: () => ghShad(32, 62, 24, 3, .16) + ghC(33, 33, 28, 't2') + ghC(31.6, 31.6, 26.6, 't') +
    ghL('M32 32m-4 0a4 4 0 1 1 8 0a9 9 0 1 1 -18 0a14 14 0 1 1 28 0a19 19 0 1 1 -38 0', 't3', 2.2, .7) + ghE(21, 19, 7, 4, 't1', .7, -35) },
  barrel: { vb: [60, 60], wr: .42, art: () => ghShad(30, 58, 22, 3, .16) + ghC(31, 31, 27, 'e3') + ghC(30, 30, 26, 'e2') + ghC(30, 30, 21, 'n2') +
    ghC(29, 29, 19.6, 'n') + ghL('M29 10V48M15 15L43 43M43 15L15 43', 'n2', 1.6, .6) + ghC(29, 29, 5, 'n2') + ghE(21, 20, 6, 3.4, 'n1', .7, -35) +
    ghE(18, 14, 4, 2, 'e1', .8, -40) },
  snowball: { vb: [60, 60], wr: .44, art: () => ghShad(30, 58, 22, 3, .16) + ghBall(30, 30, 26, 'w') + ghC(40, 40, 3, 'w3') + ghC(20, 42, 2.4, 'w3') +
    ghC(36, 18, 1.8, 'w3') },
  pstar: { vb: [48, 48], wr: .3, art: () => ghC(24, 24, 22, 'y1', .35) + `<path ${ghF('o')} d="${rwStarD(25, 25.4, 19, 8)}"/>` +
    `<path ${ghF('y')} d="${rwStarD(24, 24, 18, 7.6)}"/><path ${ghF('y1')} d="${rwStarD(21, 20, 7, 3)}"/>` + ghC(17, 16, 1.8, 'w', .9) },
  bubble: { vb: [48, 48], wr: .3, art: () => ghC(24, 24, 22, 'c1', .5) + ghC(25, 25, 17, 'c2', .25) + ghL('M24 3a21 21 0 1 1 -.1 0', 'c', 2.6) +
    ghE(15, 14, 6, 3.4, 'w', .85, -40) + ghC(31, 33, 2, 'w', .7) },
});
// G-RALLY2: Maple Woods: a maple tree, a red mushroom, a pile of leaves, a rolling pumpkin and a hedgehog that crosses
Object.assign(RL_PROPS, {
  maple: { vb: [80, 110], wr: 1.1, art: () => ghShad(42, 106, 30, 4.5, .15) + ghR(35.5, 62, 10, 44, 3, 'n2') + ghR(35, 62, 7.5, 44, 3, 'n') +
    ghL('M40 70L28 56M41 64L54 52', 'n2', 3) + ghBall(22, 54, 16, 'o') + ghBall(58, 52, 17, 'r') + ghBall(40, 32, 23, 'o') +
    ghBall(30, 40, 12, 'y') + ghBall(54, 34, 10, 'o') + ghE(32, 22, 7, 4, 'y1', .6, -30) + ghC(16, 70, 3, 'o') + ghC(64, 72, 2.6, 'r') },
  mushroom: { vb: [60, 56], wr: .55, art: () => ghShad(30, 53, 24, 3, .15) + ghR(23, 28, 15, 26, 6, 'm2') + ghR(22, 28, 12, 26, 6, 'm') +
    ghP('M3 32C3 10 18 3 30 3C42 3 57 10 57 32Z', 'r2') + ghP('M3 30C3 10 18 4.6 30 4.6C41 4.6 54 10 54 30Z', 'r') +
    ghC(18, 16, 4, 'w') + ghC(34, 11, 3.4, 'w') + ghC(44, 22, 4.4, 'w') + ghC(26, 25, 2.8, 'w') + ghE(16, 9, 6, 3, 'r1', .7, -25) },
  leaves: { vb: [90, 40], wr: .8, art: () => ghShad(45, 38, 42, 3, .12) + ghE(45, 30, 40, 9, 'o2') + ghE(28, 27, 18, 8, 'o') +
    ghE(58, 26, 20, 8, 'r') + ghE(44, 22, 16, 8, 'y') + ghE(70, 30, 12, 5, 'o') + ghE(20, 32, 10, 4, 'y2') + ghE(40, 18, 6, 3, 'y1', .7) },
  pumpkin: { vb: [64, 64], wr: .46, art: () => ghShad(32, 62, 24, 3, .16) + ghE(33, 37, 28, 24, 'o2') + ghE(32, 36, 27, 23, 'o') +
    ghE(20, 36, 9, 21, 'o2', .45) + ghE(44, 36, 9, 21, 'o2', .45) + ghE(32, 36, 7, 22, 'o1', .5) + ghR(29, 8, 7, 9, 2, 'g2') +
    ghP('M35 12C44 6 50 10 48 16C44 12 40 13 35 15Z', 'g') + ghE(18, 26, 6, 3.4, 'o1', .8, -35) },
  hedgehog: { vb: [66, 50], wr: .3, art: () => {
    let sp = '';
    for (let i = 0; i < 9; i++) { const x = 8 + i * 5.4; sp += `M${gh1(x)} ${gh1(30 - Math.sin(i * .38) * 18)}L${gh1(x + 4)} ${gh1(16 - Math.sin(i * .38) * 12)}L${gh1(x + 8)} ${gh1(30 - Math.sin(i * .4) * 16)}Z`; }
    return ghShad(33, 47, 25, 3, .16) + ghP(sp, 'n2') + ghE(30, 33, 23, 14, 'n2') + ghE(29, 32, 22, 13, 'n') + ghE(50, 36, 12, 9, 't1') +
      ghE(48, 34, 10, 7, 't') + ghC(61, 37, 2.6, 'k') + ghC(52, 32, 1.8, 'k') + ghC(52.5, 31.5, .6, 'w') + ghE(50, 39, 2.4, 1.4, 'p', .6) +
      ghL('M22 46V50M36 46V50', 'n3', 2.6) + ghE(18, 26, 6, 3, 'n1', .6, -20);
  } },
});
// a trophy cup (viewBox 0 0 100 100) in gold y, silver e or bronze o
const rlCupArt = h => ghShad(50, 95, 30, 4, .14) + ghR(30, 80, 40, 13, 3, 'n2') + ghR(29, 79, 40, 12, 3, 'n') + ghR(33, 82, 18, 2, 1, 'n1', .7) +
  ghR(42, 61, 16, 20, 2, h + '2') + ghR(41, 61, 14, 20, 2, h) + ghL('M25 21C8 21 10 45 32 47', h + '2', 6) + ghL('M75 21C92 21 90 45 68 47', h + '2', 6) +
  ghP('M21 13H79C79 44 67 63 50 63C33 63 21 44 21 13Z', h + '2') + ghP('M21 13H77C77 42 65 61 50 61C35 61 21 42 21 13Z', h) +
  ghE(33, 26, 5, 12, 'w', .45, -12) + `<path ${ghF('w', .8)} d="${rwStarD(50, 34, 10, 4.2)}"/>` + ghR(20, 10, 60, 6, 3, h + '2') + ghR(20, 9, 58, 5, 2.5, h + '1');

/* ---- the far and near layers behind each place (960 wide and periodic, so they wrap; the horizon is their bottom) ---- */
const rlWave = (base, waves, x) => waves.reduce((y, [a, k, p]) => y - a * Math.sin(Math.PI * 2 * k * x / 960 + p), base);
function rlRidge(base, waves, bottom, dx = 0, dy = 0) {
  let d = `M0 ${bottom}`;
  for (let x = 0; x <= 960; x += 16) d += `L${x} ${gh1(rlWave(base, waves, x - dx) + dy)}`;
  return d + `L960 ${bottom}Z`;
}
// a band along a ridge's crest (snow on mountain tops)
function rlCap(base, waves, t) {
  const pts = [];
  for (let x = 0; x <= 960; x += 16) pts.push([x, rlWave(base, waves, x)]);
  return ghPts(pts.concat(pts.slice().reverse().map(([x, y]) => [x, y + t])));
}
const rlStars = n => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const x = (i * 263 + 37) % 960, y = 12 + (i * 97) % 110, r = 1 + (i % 3) * .5;
    d += `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  }
  return ghP(d, 'w', .85);
};
// the sun (or the moon) stays put in the sky: it is far away, so it does not move with the layers (100 x 100)
const RL_SKY = {
  meadow: () => ghSun(50, 50, 24), beach: () => ghSun(50, 50, 26), snow: () => ghC(50, 50, 34, 'w', .3) + ghC(50, 50, 24, 'w', .85),
  city: () => ghC(50, 50, 30, 'y1', .22) + `<path ${ghF('m')} d="M46 26a24 24 0 1 0 22 34a19 19 0 0 1 -22 -34Z"/>`,
  woods: () => ghC(50, 50, 32, 'o1', .3) + ghSun(50, 50, 24),
};
const RL_BACK = {
  meadow: {
    far: () => {
      const m = [[30, 2, .5], [16, 5, 1.2], [6, 9, 2]], h = [[10, 3, 1], [6, 7, .3]];
      return ghCloud(320, 60, 1.6) + ghCloud(640, 80, 1.2) + ghCloud(860, 50, 1.4) +
        ghP(rlRidge(150, m, 200, 0, 0), 'b1', .55) + ghP(rlRidge(150, m, 200, 8, 4), 'c1', .6) + ghP(rlRidge(178, h, 200), 'g1');
    },
    near: () => {
      const w = [[12, 3, .2], [7, 7, 1.7]];
      let s = ghP(rlRidge(92, w, 120, 0, 2), 'g2') + ghP(rlRidge(92, w, 120, -4, 0), 'g');
      for (const x of [70, 150, 172, 420, 690, 712, 880]) s += ghTree(x, rlWave(92, w, x + 4) + 4, 1.1);
      const bx = 280, by = rlWave(92, w, bx + 4) + 6;
      s += ghShad(bx + 18, by, 26, 3) + ghR(bx, by - 26, 36, 26, 1, 'r2') + ghR(bx, by - 26, 32, 26, 1, 'r') + ghP(`M${bx - 3} ${by - 24}L${bx + 18} ${by - 40}L${bx + 39} ${by - 24}Z`, 'r3') +
        ghR(bx + 12, by - 16, 12, 16, 1, 'm') + ghL(`M${bx + 12} ${by - 16}L${bx + 24} ${by}M${bx + 24} ${by - 16}L${bx + 12} ${by}`, 'r2', 1.4);
      const wx = 560, wy = rlWave(92, w, wx + 4) + 6;
      s += ghShad(wx + 2, wy, 14, 2.4) + ghP(`M${wx - 9} ${wy}L${wx - 5} ${wy - 40}H${wx + 5}L${wx + 9} ${wy}Z`, 'm2') +
        ghP(`M${wx - 9} ${wy}L${wx - 5} ${wy - 40}H${wx + 2}L${wx + 3} ${wy}Z`, 'm') +
        ghL(`M${wx - 22} ${wy - 62}L${wx + 22} ${wy - 18}M${wx + 22} ${wy - 62}L${wx - 22} ${wy - 18}`, 'w', 5) + ghBall(wx, wy - 40, 4, 'e');
      return s;
    },
  },
  beach: {
    far: () => {
      let s = ghCloud(380, 70, 1.4) + ghCloud(760, 54, 1.6) + ghR(0, 158, 960, 42, 0, 'c') + ghR(0, 158, 960, 7, 0, 'c1', .8);
      let wv = '';
      for (let i = 0; i < 24; i++) wv += `M${(i * 151) % 960} ${172 + (i * 37) % 24}h${18 + (i % 3) * 8}`;
      s += ghL(wv, 'w', 2, .6) + ghP('M600 160C620 140 680 136 720 160Z', 'g2') + ghP('M604 160C624 143 670 140 708 158Z', 'g1');
      return s + ghP('M240 152L270 152L264 160H246Z', 'r') + ghL('M256 152V122', 'n2', 1.6) + ghP('M257 124L274 148H257Z', 'w') +
        ghP('M255 126L242 148H255Z', 'w2');
    },
    near: () => {
      const w = [[5, 3, .4], [3, 8, 1.1]];
      let s = ghP(rlRidge(108, w, 120, 0, 2), 't2') + ghP(rlRidge(108, w, 120, -4, 0), 't');
      const lx = 730, ly = 112;
      s += ghShad(lx, ly, 18, 2.6) + ghP(`M${lx - 12} ${ly}L${lx - 7} ${ly - 70}H${lx + 7}L${lx + 12} ${ly}Z`, 'w2') +
        ghP(`M${lx - 12} ${ly}L${lx - 7} ${ly - 70}H${lx + 3}L${lx + 5} ${ly}Z`, 'w') +
        ghP(`M${lx - 10.2} ${ly - 24}L${lx - 9} ${ly - 38}H${lx + 9}L${lx + 10.2} ${ly - 24}Z`, 'r') +
        ghP(`M${lx - 8.2} ${ly - 52}L${lx - 7.6} ${ly - 62}H${lx + 7.6}L${lx + 8.2} ${ly - 52}Z`, 'r') +
        ghR(lx - 9, ly - 82, 18, 12, 2, 'y1') + ghP(`M${lx - 11} ${ly - 82}L${lx} ${ly - 94}L${lx + 11} ${ly - 82}Z`, 'r2');
      for (const x of [90, 330, 520, 880]) s += rlNest(x - 22, 46, 44, 60, 110, 150, RL_PROPS.palm.art());
      return s;
    },
  },
  snow: {
    far: () => {
      const m = [[40, 3, .2], [22, 6, 1.4], [10, 11, .5]], h = [[8, 4, 1], [5, 9, .3]];
      return ghCloud(260, 50, 1.4) + ghCloud(720, 70, 1.2) +
        ghP(rlRidge(140, m, 200, 6, 4), 'b2', .5) + ghP(rlRidge(140, m, 200), 'b1') + ghP(rlCap(140, m, 22), 'w') +
        ghP(rlRidge(182, h, 200), 'w2');
    },
    near: () => {
      const w = [[10, 3, 2.2], [6, 6, .7]];
      let s = ghP(rlRidge(96, w, 120, 0, 2), 'w3') + ghP(rlRidge(96, w, 120, -4, 0), 'w');
      for (const x of [60, 84, 300, 330, 620, 646, 850]) s += rlNest(x - 16, rlWave(96, w, x + 4) - 52, 32, 54, 80, 132, rlPine(40, 129, 1));
      return s;
    },
  },
  city: {
    far: () => {
      let s = rlStars(40);
      const win = [];
      let x = 0, i = 0;
      while (x < 960) {
        const w = 40 + (i * 37) % 36, h = 40 + (i * 53) % 70;
        s += ghR(x, 200 - h, w - 4, h, 2, i % 2 ? 'v3' : 'b3', .9);
        for (let yy = 200 - h + 8; yy < 194; yy += 12) for (let xx = x + 6; xx < x + w - 12; xx += 10) if ((xx * 3 + yy * 7) % 13 < 5) win.push([xx, yy, 4, 5]);
        x += w;
        i++;
      }
      return s + rlRects(win, 'y1', .75);
    },
    near: () => {
      let s = '', x = 0, i = 0;
      const win = [];
      while (x < 960) {
        const w = 60 + (i * 41) % 40, h = 30 + (i * 29) % 50;
        if (i % 3 != 2) {
          s += ghR(x, 120 - h, w - 8, h, 3, 'k2') + ghR(x, 120 - h, 6, h, 2, 'v3', .8);
          for (let yy = 120 - h + 8; yy < 114; yy += 13) for (let xx = x + 10; xx < x + w - 16; xx += 12) if ((xx * 5 + yy * 3) % 11 < 6) win.push([xx, yy, 6, 7]);
        }
        x += w;
        i++;
      }
      return s + rlRects(win, 'y', .9) + ghR(0, 112, 960, 8, 0, 'k2');
    },
  },
  // G-RALLY2: rolling autumn hills, a far line of red and orange woods; near, a ridge of maples and a little log cabin
  woods: {
    far: () => {
      const m = [[24, 2, .9], [14, 5, .2], [6, 11, 1.4]], h = [[9, 4, .6], [5, 9, 1.9]];
      let s = ghCloud(220, 56, 1.4) + ghCloud(700, 72, 1.2) + ghP(rlRidge(146, m, 200, 6, 4), 'o2', .45) + ghP(rlRidge(146, m, 200), 'o1', .8);
      let d = '';
      for (let x = 8; x < 960; x += 22) { const y = rlWave(176, h, x) + 2; d += `M${x} ${gh1(y)}a11 12 0 0 1 22 0Z`; }
      return s + ghP(d, 'r', .55) + ghP(rlRidge(180, h, 200), 'y2', .9);
    },
    near: () => {
      const w = [[10, 3, 1.1], [5, 8, .4]];
      let s = ghP(rlRidge(94, w, 120, 0, 2), 'o2') + ghP(rlRidge(94, w, 120, -4, 0), 'o1');
      for (const x of [50, 76, 260, 470, 500, 760, 900]) s += rlNest(x - 18, rlWave(94, w, x + 4) - 48, 36, 50, 80, 110, RL_PROPS.maple.art());
      const bx = 620, by = rlWave(94, w, bx + 4) + 6;
      s += ghShad(bx + 20, by, 28, 3) + ghR(bx, by - 24, 40, 24, 1, 'n2') + ghR(bx, by - 24, 36, 24, 1, 'n') +
        ghL(`M${bx} ${by - 16}h36M${bx} ${by - 8}h36`, 'n2', 1.4, .8) + ghP(`M${bx - 4} ${by - 22}L${bx + 18} ${by - 38}L${bx + 44} ${by - 22}Z`, 'r2') +
        ghR(bx + 14, by - 14, 9, 14, 1, 'n3') + ghR(bx + 26, by - 19, 7, 6, 1, 'y1') + ghR(bx + 30, by - 44, 5, 10, 1, 'e2');
      return s;
    },
  },
};

/* ---- pictures for the hub card, the places and the podium (240 x 100, the --a-* roles) ---- */
// a road running into the distance (vanishing point vx, vy) with rumble edges and a centre line
function rlRoadPic(vx, vy, rc, road = 'e2') {
  const L = [[vx - 3, vy], [40, 100]], R = [[vx + 3, vy], [236, 100]];
  let s = ghP(`M${vx - 3} ${vy}L${vx + 3} ${vy}L250 100H26Z`, road) + ghP(`M${vx - 3} ${vy}L${vx - 2} ${vy}L50 100H26Z`, rc) +
    ghP(`M${vx + 2} ${vy}L${vx + 3} ${vy}L250 100H226Z`, rc);
  let d = '', dw = '';
  for (let i = 0; i < 6; i++) {
    const t0 = Math.pow(i / 6, 1.8), t1 = Math.pow((i + .45) / 6, 1.8), y0 = vy + (100 - vy) * t0, y1 = vy + (100 - vy) * t1;
    const lx = t => L[0][0] + (L[1][0] - L[0][0]) * t, rx = t => R[0][0] + (R[1][0] - R[0][0]) * t;
    d += `M${gh1(lx(t0))} ${gh1(y0)}L${gh1(lx(t1))} ${gh1(y1)}M${gh1(rx(t0))} ${gh1(y0)}L${gh1(rx(t1))} ${gh1(y1)}`;
    dw += `M${gh1(vx + (138 - vx) * t0)} ${gh1(y0)}L${gh1(vx + (138 - vx) * t1)} ${gh1(y1)}`;
  }
  return s + ghL(d, 'w', 2.6, .9) + ghL(dw, 'w', 2.4, .85);
}
const RL_ART = {
  // the hub card: a red kart from behind racing a fox to the finish arch, sparkles on the road
  hub() {
    return ghSun(26, 20, 9) + ghCloud(86, 14, .7) + ghCloud(206, 20, .6) +
      ghP('M0 52Q40 38 84 48T160 44T240 50V100H0Z', 'g1') + ghR(0, 50, 240, 50, 0, 'g') + ghP('M0 60Q60 54 120 56T240 58V100H0Z', 'g', .6) +
      rlRoadPic(146, 50, 'r') + rlNest(126, 26, 40, 24, 300, 132, RL_PROPS.arch.art()) +
      ghTree(30, 64, .8) + ghTree(210, 58, .7) + rlNest(148, 58, 16, 16, 40, 40, RL_PROPS.sparkle.art()) +
      rlNest(168, 50, 32, 22, 120, 84, rlCarArt('kart', 'b', '', 'fox', true)) +
      rlNest(66, 50, 84, 59, 120, 84, rlCarArt('kart', 'r', 'star', 'you', true)) + ghL('M50 96h-16M56 88h-22M48 80h-10', 'w', 2.4, .7);
  },
  // a place: its ground and road, two of its things by the road
  place(id) {
    const pl = RL_PLACES.find(p => p.id === id) || RL_PLACES[0], [g] = pl.grass;
    const P = RL_PROPS, a = { meadow: ['tree', 'bush'], beach: ['palm', 'umbrella'], snow: ['pine', 'snowman'], city: ['tower', 'lamp'],
      woods: ['maple', 'mushroom'] }[pl.id];
    const pa = P[a[0]], pb = P[a[1]], aw = Math.min(48, 70 * pa.vb[0] / pa.vb[1]), bw = Math.min(50, 54 * pb.vb[0] / pb.vb[1]);
    const far = { meadow: ghSun(30, 18, 8) + ghP('M0 50Q50 30 110 44T240 40V100H0Z', 'b1', .6),
      beach: ghSun(30, 18, 8) + ghR(0, 40, 240, 12, 0, 'c') + ghR(0, 40, 240, 3, 0, 'c1'),
      snow: ghP('M0 50L30 26L52 40L84 14L120 42L150 22L186 44L214 24L240 38V100H0Z', 'b1') + ghP('M72 24L84 14L96 26L88 23L84 27Z', 'w') +
        ghP('M140 30L150 22L160 30L154 28L150 31Z', 'w'),
      city: rlStars(8) + ghR(0, 26, 30, 30, 2, 'v3') + ghR(34, 16, 26, 40, 2, 'b3') + ghR(180, 20, 30, 36, 2, 'v3') + ghR(214, 30, 26, 26, 2, 'b3'),
      woods: ghSun(30, 18, 8) + ghP('M0 50Q40 30 90 42T170 36T240 44V100H0Z', 'o2', .55) + ghP('M0 52Q60 40 120 48T240 46V100H0Z', 'r', .35) }[pl.id];
    return far + ghR(0, 50, 240, 50, 0, g) + rlRoadPic(120, 50, pl.rumble[0], pl.road[0]) +
      rlNest(4, 92 - aw * pa.vb[1] / pa.vb[0], aw, aw * pa.vb[1] / pa.vb[0], pa.vb[0], pa.vb[1], pa.art()) +
      rlNest(206 - bw / 2, 96 - bw * pb.vb[1] / pb.vb[0], bw, bw * pb.vb[1] / pb.vb[0], pb.vb[0], pb.vb[1], pb.art()) +
      rlNest(150, 54, 22, 22, 40, 40, P.sparkle.art()) + ghShad(120, 99, 60, 2, .1);
  },
  // the podium: the first three, each a face on a step (who: the ids in order, 'you' for the player); calm: no confetti (a failed race)
  podium(who, h, r = {}, calm = false) {
    const step = (x, y, w, c) => ghR(x + 2, y + 2, w, 100 - y, 4, c + '2') + ghR(x, y, w, 100 - y, 4, c) + ghR(x + 3, y + 3, w * .5, 3, 1.5, c + '1', .8);
    let s = ghShad(120, 99, 96, 3, .12) + step(84, 50, 72, 'y') + step(14, 64, 68, 'e') + step(158, 72, 68, 'o');
    s += `<path ${ghF('y2')} d="${rwStarD(120.8, 66.6, 9, 4)}"/><path ${ghF('y')} d="${rwStarD(120, 66, 8, 3.6)}"/>`;
    const at = [[120, 30], [48, 44], [192, 52]];
    who.slice(0, 3).forEach((w, i) => {
      const [x, y] = at[i], k = i ? 1 : 1.15;
      s += w == 'you' ? `<g class="rl-pody" data-b="${x - 26 * k} ${y - 22 * k} ${52 * k}">` + rlNest(x - 26 * k, y - 22 * k, 52 * k, 36.4 * k, 120, 84, rlCarArt(r.body || 'kart', h, r.stk || '', 'you', false, rlMyKx(r))) + '</g>' : rlFace(w, x, y, k, h);
    });
    if (!calm) for (const [x, y, c, a] of [[30, 14, 'r', 20], [70, 8, 'b', -30], [168, 12, 'g', 40], [212, 22, 'p', -15], [100, 6, 'y', 10], [146, 20, 'v', -40]]) {
      s += ghR(x, y, 7, 3.4, 1, c, null) .replace('/>', ` transform="rotate(${a} ${x} ${y})"/>`);
    }
    return s;
  },
};

/* ---- tracks: built once from their plan (curves, hills and widths eased in and out), with what stands by and on the road ----
   T.cv curve, T.hy height, T.rw road half-width (1 = normal), T.fl bits (1 tunnel, 2 bridge, 4 rails or walls), T.dv the split's
   divider; T.sf surface patches per segment [x0, x1, kind]; T.ob things that stand (cones), T.mv things that roll or walk across,
   T.pk pick-ups, T.sp sparkles, T.pads boost pads; *At: the same by segment. */
// a small seeded random number generator (the same seed gives the same race)
function rlRng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rlHash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const rlMod = (i, n) => ((i % n) + n) % n;
const rlIO = t => .5 - Math.cos(Math.PI * Math.max(0, Math.min(1, t))) / 2;
const RL_BUILT = {};
const rlAt = (n, list) => {
  const a = new Array(n).fill(null);
  list.forEach((o, i) => { const s = rlMod(o.s, n); (a[s] = a[s] || []).push(i); });
  return a;
};
function rlTrack(id) {
  if (RL_BUILT[id]) return RL_BUILT[id];
  const t = RL_TRK[id], pl = rlPl(t.place), cv = [], hy = [], wd = [], fl = [], secs = [];
  let y = 0;
  const sec = (a, h, l, c, dy, f = '') => {
    const n = a + h + l, y0 = y, y1 = y + dy * RL_SEG, s0 = cv.length;
    const w = f.includes('F') ? 1.25 : f.includes('W') ? 1.3 : f.includes('N') ? .78 : f.includes('B') ? .88 : 1;
    const bits = (f.includes('T') ? 1 : 0) | (f.includes('B') ? 2 : 0) | (/[RTB]/.test(f) ? 4 : 0);
    for (let i = 0; i < n; i++) {
      cv.push(i < a ? c * (i / a) * (i / a) : i < a + h ? c : c * (1 - rlIO((i - a - h) / l)));
      hy.push(y0 + (y1 - y0) * rlIO(i / n));
      wd.push(w);
      fl.push(bits);
    }
    y = y1;
    secs.push([s0, a, h, l, f]);
  };
  sec(0, 40, 0, 0, 0); // the start straight (the start line is at RL_START)
  for (const s of t.plan) sec(...s);
  sec(0, 10, 50, 0, -y / RL_SEG); // back to the start height on the finishing straight
  const n = cv.length, L = n * RL_SEG, r = rlRng(rlHash(id));
  // widths change smoothly (over 13 segments)
  const rw = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = -6; j <= 6; j++) s += wd[rlMod(i + j, n)];
    rw[i] = s / 13;
  }
  const dv = new Uint8Array(n), sfAt = new Array(n).fill(null), ob = [], mv = [], pk = [], sp = [], pads = [], forks = [];
  const patch = (s0, len, x0, x1, k) => { for (let j = 0; j < len; j++) (sfAt[rlMod(s0 + j, n)] = sfAt[rlMod(s0 + j, n)] || []).push([x0, x1, k]); };
  const pick = a => a[Math.floor(r() * a.length)];
  for (const [s0, a, h, l, f] of secs) {
    if (!f) continue;
    const hs = h >= 8 ? s0 + a : s0, hl = h >= 8 ? h : a + h + l, at = q => hs + Math.floor(hl * q);
    for (const ch of f) {
      if (ch == 'p') for (let k = 0; k < 3; k++) { const x = (k % 2 ? 1 : -1) * (r() < .5 ? .35 : .45) * (r() < .5 ? 1 : -1); patch(at((k + 1) / 4), 5, x - .26, x + .26, 'p'); }
      else if (ch == 'i') { const sd = r() < .5 ? -1 : 1; patch(at(.2), 12, sd < 0 ? -1.4 : -.05, sd < 0 ? .05 : 1.4, 'i'); patch(at(.62), 10, sd < 0 ? -.05 : -1.4, sd < 0 ? 1.4 : .05, 'i'); }
      else if (ch == 's') for (const q of [.15, .6]) { const sd = r() < .5 ? -1 : 1; patch(at(q), 14, sd < 0 ? -1.6 : .42, sd < 0 ? -.42 : 1.6, 's'); }
      else if (ch == 'c' || (ch == 'a' && !pl.crit)) {
        const xs = pick([[-.5, .45, 0], [.5, -.45, 0], [0, -.55, .55]]);
        xs.forEach((x, k) => ob.push({ s: at(.3) + k * 7, x, w: .12, k: 'cone' }));
      } else if (ch == 'b') mv.push({ s: at(r() < .5 ? .4 : .6), k: pl.roll, a: 1.35, sp: .38 + r() * .14, ph: r() * 4, w: .17 });
      else if (ch == 'a') mv.push({ s: at(.45), k: pl.crit, a: 1.4, sp: .24 + r() * .06, ph: r() * 4, w: .13 });
      else if (ch == 'z') pads.push([at(.5) - 3, pick([-.45, .45])]);
      else if (ch == '*' || ch == 'o') pk.push({ s: at(ch == '*' ? .62 : .72), x: pick([-.45, 0, .45]), k: ch == '*' ? 'star' : 'shield' });
      else if (ch == 'g' || ch == 'G') for (const q of ch == 'g' ? [.18] : [.12, .6]) { const x = pick([-.5, 0, .5]); for (let j = 0; j < 5; j++) sp.push([at(q) + j * 3, x]); }
      else if (ch == 'F') {
        const sd = r() < .5 ? -1 : 1, a0 = hs + 6, a1 = hs + hl - 4;
        for (let i = a0; i < a1; i++) dv[rlMod(i, n)] = 1;
        forks.push([a0, a1, sd]);
        pads.push([a0 + Math.floor((a1 - a0) * .22), sd * .62], [a0 + Math.floor((a1 - a0) * .62), sd * .62]);
        ob.push({ s: a0 + Math.floor((a1 - a0) * .42), x: sd * .45, w: .12, k: 'cone' }, { s: a0 + Math.floor((a1 - a0) * .82), x: sd * .85, w: .12, k: 'cone' });
      }
    }
  }
  // roadside things: a weighted pick per side every few segments, never on the start line, in tunnels or over water
  const kinds = pl.props.map(p => p[0]), wsum = pl.props.reduce((a, p) => a + p[1], 0);
  const pickK = () => {
    let v = r() * wsum;
    for (const [k, w] of pl.props) if ((v -= w) < 0) return k;
    return kinds[0];
  };
  const pr = new Array(n).fill(null);
  const put = (i, k, x) => (pr[i] = pr[i] || []).push(k, x);
  for (let i = 0; i < n; i++) {
    if ((i >= RL_START - 2 && i <= RL_START + 2) || fl[i] & 3) continue;
    for (const side of [-1, 1]) {
      if (r() < (pl.id == 'city' ? .09 : .14)) {
        const k = pickK(), P = RL_PROPS[k];
        put(i, k, side * (rw[i] + .3 + P.wr / 2 + (k.startsWith('tower') ? .5 + r() * 2.5 : r() * 1.6)));
      }
    }
    if (pl.id == 'city' && i % 14 == 0) put(i, 'lamp', (i % 28 ? 1 : -1) * (rw[i] + .55));
  }
  put(RL_START, 'arch', 0);
  // the boost gate (used when boost gates are on): on a straight without a split, over half way round
  const plain = i => { for (let j = -6; j < 14; j++) { const k = rlMod(i + j, n); if (cv[k] !== 0 || dv[k] || fl[k] & 1) return false; } return true; };
  let gate = Math.floor(n * .55);
  while (!plain(gate) && gate < n - 70) gate++;
  if (!plain(gate)) for (gate = 60; gate < n && !plain(gate); gate++);
  const spAt = new Array(n).fill(null), padAt = new Array(n).fill(null);
  sp.forEach(([s], i) => (spAt[rlMod(s, n)] = spAt[rlMod(s, n)] || []).push(i));
  pads.forEach(([s, x]) => { for (let j = 0; j < 6; j++) padAt[rlMod(s + j, n)] = x; });
  return (RL_BUILT[id] = { id, pl, n, L, cv: Float32Array.from(cv), hy: Float32Array.from(hy), rw, fl: Uint8Array.from(fl), dv, sfAt, pr, sp, pads,
    spAt, padAt, gate, ob, obAt: rlAt(n, ob), mv, mvAt: rlAt(n, mv), pk, pkAt: rlAt(n, pk), forks });
}
// the surface under x on a segment: '' road, 'p' puddle, 's' sand, 'i' ice
function rlSurf(T, seg, x) {
  const a = T.sfAt[seg];
  if (a) for (const [x0, x1, k] of a) if (x >= x0 && x <= x1) return k;
  return '';
}
// where something rolling or walking across is at race time t: from side to side and back
const rlMvX = (m, t) => {
  const u = rlMod(t * m.sp / (2 * m.a) + m.ph, 2);
  return m.a * (u < 1 ? 2 * u - 1 : 3 - 2 * u);
};
// shape numbers of a track (tests, docs): length, mean and largest bend, share of straight and of tight road, bend direction
// changes, the hill range, tunnels, bridges, splits and hazards
function rlShape(id) {
  const T = rlTrack(id), n = T.n;
  let abs = 0, mx = 0, str = 0, tight = 0, flips = 0, last = 0, hmax = 0, hmin = 0, tun = 0, bri = 0, nar = 0;
  for (let i = 0; i < n; i++) {
    const c = T.cv[i], s = Math.abs(c) > .5 ? Math.sign(c) : 0;
    abs += Math.abs(c);
    mx = Math.max(mx, Math.abs(c));
    if (Math.abs(c) < .05) str++;
    if (Math.abs(c) >= 4) tight++;
    if (s && last && s != last) flips++;
    if (s) last = s;
    hmax = Math.max(hmax, T.hy[i]);
    hmin = Math.min(hmin, T.hy[i]);
    if (T.fl[i] & 1) tun++;
    if (T.fl[i] & 2) bri++;
    if (T.rw[i] < .9) nar++;
  }
  const sf = { p: 0, s: 0, i: 0 };
  for (const a of T.sfAt) if (a) for (const q of a) sf[q[2]]++;
  return { n, laps: RL_TRK[id].laps, mean: abs / n, max: mx, straight: str / n, tight: tight / n, flips, hill: (hmax - hmin) / RL_SEG,
    tunnel: tun, bridge: bri, narrow: nar, forks: T.forks.length, cones: T.ob.length, movers: T.mv.length, puddle: sf.p, sand: sf.s, ice: sf.i };
}

/* ---- boost gate questions (only when the grown-up or child turns them on): a sum or a times fact by grade, three answers ---- */
function rlQuiz(grade, rnd) {
  const g = grade == null ? 1 : +grade, R = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  let q, a;
  if (g <= 0) {
    const x = R(0, 3), y = R(1, 2);
    q = x + ' + ' + y; a = x + y;
  } else if (g == 1) {
    const x = R(1, 6), y = R(1, 4);
    q = x + ' + ' + y; a = x + y;
  } else if (g == 2) {
    if (rnd() < .5) { const x = R(4, 12), y = R(2, 8); q = x + ' + ' + y; a = x + y; }
    else { const x = R(8, 18), y = R(2, 7); q = x + ' − ' + y; a = x - y; }
  } else {
    const x = R(2, g >= 5 ? 12 : 10), y = R(2, g >= 5 ? 12 : 9);
    q = x + ' × ' + y; a = x * y;
  }
  return { q, a, opts: rlOpts(a, rnd) };
}
// three different answers, the right one among them, never below 0, shuffled
// GIVE-05: dn of the two near misses sit below the answer (0, 1 or 2 at random), so it is the smallest, middle or biggest alike
function rlOpts(a, rnd) {
  const opts = [a], dn = Math.min(a, Math.floor(rnd() * 3));
  for (const s of [-1, 1]) {
    const k = s < 0 ? dn : 2 - dn, o = [];
    for (const d of [1, 2, 10, 3]) if (o.length < k && a + s * d >= 0 && rnd() < .7) o.push(a + s * d);
    for (let d = 1; o.length < k; d++) if (!o.includes(a + s * d)) o.push(a + s * d);
    opts.push(...o);
  }
  for (let i = 2; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
  return opts;
}
/* G-FEEL2: the gates ask the child's own number facts first. The due Daily Review items (59-review.js) that are single number facts
   (REV_ARITH: "7 + 5 = ?", "? + 6 = 14", "6 × 7 = ?", "32 ÷ ? = 4") become gate questions, read from the label (no generator runs);
   after them, or with none due, rlQuiz as before. Read only: a gate does not move an item between boxes (a quick choice of three in
   a moving car is not the careful answer the review counts) and a wrong gate books nothing. At most 6 a race.
   Returns [{t: the label as shown, a: the missing number, say}] */
function rlGateFacts() {
  if (typeof dueItems != 'function' || typeof REV_ARITH == 'undefined') return [];
  const out = [];
  let items = [];
  try { items = dueItems(); } catch (e) { return []; }
  for (const it of items) {
    const m = REV_ARITH.exec(String(it.label || ''));
    if (!m || !revFact(it, null) || [m[1], m[3], m[4]].filter(x => x == '?').length != 1) continue;
    const a = rlFactAns(m[1], m[2], m[3], m[4]);
    if (a == null) continue;
    const say = it.label.replace(/\?/g, 'what').replace('+', 'plus').replace(/[−-]/, 'minus').replace('×', 'times').replace('÷', 'divided by').replace('=', 'equals');
    out.push({ t: it.label, a, say });
    if (out.length >= 6) break;
  }
  return out;
}
// the missing number of "x op y = z" (one of them '?'), or null when it is not a whole number 0 or more
function rlFactAns(x, op, y, z) {
  const n = v => +v, add = op == '+', sub = op == '−' || op == '-', mul = op == '×';
  let a;
  if (z == '?') a = add ? n(x) + n(y) : sub ? n(x) - n(y) : mul ? n(x) * n(y) : n(y) ? n(x) / n(y) : NaN;
  else if (x == '?') a = add ? n(z) - n(y) : sub ? n(z) + n(y) : mul ? (n(y) ? n(z) / n(y) : NaN) : n(z) * n(y);
  else a = add ? n(z) - n(x) : sub ? n(x) - n(z) : mul ? (n(x) ? n(z) / n(x) : NaN) : n(z) ? n(x) / n(z) : NaN;
  return Number.isInteger(a) && a >= 0 ? a : null;
}
// the next gate question: the child's own facts first (st.facts, each once), then rlQuiz
function rlGateQ(st) {
  const f = st.facts[st.fi];
  if (f) {
    st.fi++;
    return { q: f.t, t: f.t, say: f.say, a: f.a, opts: rlOpts(f.a, st.rnd), own: 1 };
  }
  return rlQuiz(st.grade, st.rnd);
}

/* ---- the race: rlNew makes it, rlStep moves it on by one fixed step. No drawing, no DOM: the tests run whole races ----
   st.ev collects what happened (sounds and messages for the screen): ['go'], ['spark', n], ['pad'], ['zoom'], ['drift'],
   ['lap', n], ['pass', rival], ['bump'], ['wall'], ['crash', why], ['pop'], ['dizzy', rival], ['get', 'star' | 'shield'],
   ['surf', kind], ['gate', right, answer], ['best', ms] (a new best lap in a time trial), ['finish']. */
// rivals: base speeds (share of RL_VMAX, shuffled each race) and the catch-up: ka eases a rival that is ahead (per second of
// lead), kb hurries one that is behind, lo and hi are the limits; miss: the chance a rival does not steer round a hazard;
// tier: how much faster per cup. Tuned with test bots (tools/test.js "Star Rally 2 G-02b").
const RL_CU = {
  easy: { base: [.73, .75, .77, .79, .82], ka: .2, kb: .07, lo: .56, hi: 1.12, miss: .4, tier: .015 },
  pro: { base: [.9, .92, .94, .96, .98], ka: .06, kb: .03, lo: .9, hi: 1.05, miss: .2, tier: .02 },
};
// G-FEEL1: Easy's help by cup (st.help, from the cup the track belongs to: cup races, single races and today's twist alike; the
// rlNew option help overrides it). 1 is the full help of the first cup, where the youngest can still reach the podium without
// steering; it is less in each later cup, so steering round hazards, pads and boost stars are worth 3-4 places. As the help goes
// from 1 to 0, Easy moves to RL_EASY_LOOSE: the catch-up of a rival in the lead (ka, lo), the rivals' speeds (base, the same spread
// as Easy's, a little closer together), the chance a rival misses a hazard (miss); the player's spins grow up to 1 + spin times
// longer and the smaller Easy hit box grows back; pads and boost stars last up to 1 + zoom times longer; the slowdown near the
// finish and the steering helper fade. With no steering at all for idleT seconds (hands off the wheel) the kart eases off by idle
// (the first cup: never). Pro has none of it (help 0, its own catch-up). Tuned with the tools/test.js bots (G-FEEL1).
const RL_EASY_HELP = [1, .35, .3, .25, .2, .2, .15, .1, .1, .1];
const RL_EASY_LOOSE = { ka: .05, lo: .9, base: [.75, .765, .78, .795, .81], spin: .5, zoom: .6, miss: .2, idle: .1, idleT: 3 };
// in Easy a boost pad or a boost star lasts longer in later cups (a clean line is worth more)
const rlZoom = st => (st.mode == 'easy' ? 1 + RL_EASY_LOOSE.zoom * (1 - st.help) : 1);
// o: {seed, mode, quiz, grade, tier (0-3; default the track's cup), wx (weather; default by seed), up (upgrades), trial (no
// rivals, laps timed), ghost ({ms, g} of the best lap to race against)}
function rlNew(tid, o = {}) {
  const T = rlTrack(tid), t = RL_TRK[tid], rnd = rlRng(o.seed || 1), mode = o.mode == 'pro' ? 'pro' : 'easy', pl = T.pl;
  const lane = k => (k % 2 ? .45 : -.45), row = k => (RL_START - 3 - Math.floor(k / 2) * 3.2) * RL_SEG;
  const help = mode == 'easy' ? (o.help != null ? Math.max(0, Math.min(1, +o.help || 0)) : RL_EASY_HELP[Math.min(RL_EASY_HELP.length - 1, t.cup || 0)]) : 0;
  const CU = RL_CU[mode], tier = o.tier != null ? rlNum(o.tier, 0, 3) : t.cup || 0;
  // G-FEEL1: in Easy the rivals' speeds move from the first cup's spread towards RL_EASY_LOOSE.base as the help goes down
  const base = CU.base.map((b, i) => b * (1 + tier * CU.tier) + (mode == 'easy' ? (RL_EASY_LOOSE.base[i] - b) * (1 - help) : 0));
  for (let i = base.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  const wx = RL_WX[o.wx] ? o.wx : rnd() < .4 && pl.wx.length > 1 ? pl.wx[1 + Math.floor(rnd() * (pl.wx.length - 1))] : pl.wx[0];
  const slots = [0, 1, 2, 3, 5];
  const champ = o.champ ? RL_RIVALS.find(v => v.id === RL_CHAMP[o.champ.i][0]) : null; // G-MOVES: one champion, side by side at the start
  const cars = o.trial ? [] : champ ? [{ rv: champ, d: row(0), x: lane(0), lx: lane(0) * .9, tx: lane(0), v: 0, base: rlChampBase(o.champ.i, mode, o.champ.n),
    wob: 0, wobT: rnd() * 3, fin: 0, e: 0, spin: 0, dizzy: 0, miss: {}, fs: 0, hits: 0 }] :
    RL_RIVALS.map((rv, i) => ({ rv, d: row(slots[i]), x: lane(slots[i]), lx: lane(slots[i]) * .9, tx: lane(slots[i]), v: 0,
    base: base[i], wob: 0, wobT: rnd() * 3, fin: 0, e: (rnd() - .5) * .05, spin: 0, dizzy: 0, miss: {}, fs: 0, hits: 0 }));
  const up = {};
  for (const [k] of RL_UPG) up[k] = rlNum((o.up || {})[k], 0, 3);
  const st = { tid, T, laps: t.laps, mode, help, quiz: !!o.quiz && !o.trial, grade: o.grade, rnd,
    facts: Array.isArray(o.facts) ? o.facts.slice(0, 6) : [], fi: 0, cd: 3, rt: 0, done: false, ev: [], cars, tier, wx, W: RL_WX[wx], up,
    trial: !!o.trial, champ: champ ? { i: o.champ.i, n: o.champ.n | 0 } : null, drift: !!o.drift, drifts: 0, fin: RL_START * RL_SEG + t.laps * T.L, taken: new Int16Array(T.sp.length), pkT: new Int16Array(T.pk.length),
    kn: new Float32Array(T.ob.length).fill(-9), knL: new Int16Array(T.ob.length), knS: new Int8Array(T.ob.length), padKey: -1, seen: {},
    P: { d: row(o.trial || champ ? 1 : 4), x: o.trial ? 0 : champ ? lane(1) : lane(4), v: 0, s: 0, vx: 0, dh: 0, dsp: 0, drifting: false, boost: 0, bumpT: 0, spin: 0, spinD: 0,
      dizzy: 0, shield: 0, hits: 0, lap: 1, place: o.trial ? 1 : champ ? 2 : 6, spk: 0, time: 0, off: false, surf: '', lap0: 0, laps: [] } };
  if (st.trial) {
    st.rec = { cur: '', n: 0, d0: 0, best: null };
    st.gh = rlGhostIn(o.ghost);
  }
  if (st.quiz) st.q = rlGateQ(st);
  if (o.as != null && typeof rlPlayNew == 'function') rlPlayNew(st, o); // HERO-RALLY-PLAY: a help level given: the rules of 63d-rally-play.js
  return st;
}
const rlLap = (st, d) => Math.max(1, Math.floor((d - RL_START * RL_SEG) / st.T.L) + 1);
const rlPlace = st => 1 + st.cars.filter(c => c.d > st.P.d).length;
// crossed the point z of the lap going from d0 to d1?
const rlCross = (L, d0, d1, z) => {
  const k = Math.ceil((d0 - z) / L);
  return z + k * L > d0 && z + k * L <= d1 ? z + k * L : -1;
};
// the ghost: a lap as two letters every 0.1 s (distance moved in steps of 20 units, carried exactly; x in 64 steps)
const RL_G64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const RL_GQ = 20;
function rlGhostIn(g) {
  if (!g || typeof g.g != 'string' || !g.g.length) return null;
  const d = [0], x = [];
  for (let i = 0; i < g.g.length; i += 2) {
    const a = RL_G64.indexOf(g.g[i]), b = RL_G64.indexOf(g.g[i + 1]);
    if (a < 0 || b < 0) return null;
    d.push(d[d.length - 1] + a * RL_GQ);
    x.push(b / 63 * 3.2 - 1.6);
  }
  x.push(x[x.length - 1] || 0);
  return { ms: g.ms, d, x };
}
// where the ghost is, tau seconds into a lap: {d (from the lap's start), x} or null after its lap
function rlGhostAt(gh, tau) {
  if (!gh || tau < 0) return null;
  const f = tau * 10, i = Math.floor(f);
  if (i + 1 >= gh.d.length) return null;
  const u = f - i;
  return { d: gh.d[i] + (gh.d[i + 1] - gh.d[i]) * u, x: gh.x[i] + (gh.x[i + 1] - gh.x[i]) * u };
}
// a spin (crash) or, with the shield up, a pop. why: 'wall', 'cone', 'roll', 'crit', 'bonk'; sev 0-1 (Pro: harder = longer)
function rlCrash(st, car, why, sev = 0) {
  const me = car === st.P, easy = st.mode == 'easy';
  if (car.spin > 0) return;
  if (me && car.shield > 0) {
    car.shield = 0;
    car.v *= .88;
    st.ev.push(['pop']);
    return;
  }
  const bonk = why == 'bonk';
  let dur = easy ? (bonk ? .5 : .75) : (bonk ? .65 : .95 + .6 * Math.min(1, sev));
  if (me) dur *= (1 - .15 * st.up.bumper) * (st.np ? st.np.A.spin : easy ? 1 + RL_EASY_LOOSE.spin * (1 - st.help) : 1); // G-FEEL1: longer in later cups (HERO-RALLY-PLAY: by help level)
  car.spin = car.spinD = dur;
  car.v *= easy ? .6 : bonk ? .55 : .42;
  car.hits = (car.hits || 0) + 1;
  if (me) {
    car.boost = 0;
    car.drifting = false;
    car.dh = car.dsp = 0;
    car.vx *= .2;
    st.ev.push(['crash', why]);
  } else st.ev.push(['dizzy', car.rv, why]);
}
// hit a rail, wall or the split's divider: a bounce, or a spin when it was hard (sideways speed into it)
function rlWall(st, car, side, at, vin) {
  const easy = st.mode == 'easy', sp = car.v / RL_VMAX;
  car.x = at;
  const hard = vin > (easy ? 1.2 : 1.0) && sp > .45;
  if (car === st.P) {
    car.vx = -side * Math.min(.7, .3 + vin * .25);
    if (hard) rlCrash(st, car, 'wall', (vin - 1) / 1.2);
    else {
      car.v *= 1 - Math.min(.12, vin * .06);
      if (car.bumpT <= 0) {
        car.bumpT = .5;
        st.ev.push(['wall']);
      }
    }
  } else if (hard) rlCrash(st, car, 'wall', 0);
}
// did a car at x hit a cone, a rolling thing or an animal while moving from d0 to d1? (the Easy hit box is a little smaller)
function rlHits(st, car, d0, d1) {
  const T = st.T, L = T.L, me = car === st.P, k = st.np ? (me ? st.np.A.box : .9) : st.mode == 'easy' ? (me ? 1 - .22 * st.help : .78) : 1; // G-FEEL1: the player's smaller box grows back in later cups (HERO-RALLY-PLAY: by help level)
  const s0 = Math.floor(d0 / RL_SEG), s1 = Math.floor(d1 / RL_SEG);
  for (let s = s0; s <= s1; s++) {
    const seg = rlMod(s, T.n), oa = T.obAt[seg], ma = T.mvAt[seg];
    if (oa) for (const i of oa) {
      const o = T.ob[i], z = (Math.floor(s / T.n) * T.n + seg) * RL_SEG + RL_SEG / 2;
      if (z <= d0 || z > d1) continue;
      const lap = Math.floor(z / L) + 1;
      if (st.knL[i] == lap) continue;
      if (Math.abs(car.x - o.x) < (RL_CARW * .5 + o.w) * k) {
        st.knL[i] = lap;
        st.kn[i] = st.rt;
        st.knS[i] = car.x < o.x ? 1 : -1;
        rlCrash(st, car, 'cone', .3);
      }
    }
    if (ma) for (const i of ma) {
      const m = T.mv[i], z = (Math.floor(s / T.n) * T.n + seg) * RL_SEG + RL_SEG / 2;
      if (z <= d0 || z > d1) continue;
      if (Math.abs(car.x - rlMvX(m, st.rt)) < (RL_CARW * .5 + m.w) * k) rlCrash(st, car, RL_CRIT[m.k] ? 'crit' : 'roll', .6);
    }
    if (me && T.pkAt[seg]) for (const i of T.pkAt[seg]) {
      const p = T.pk[i], z = (Math.floor(s / T.n) * T.n + seg) * RL_SEG + RL_SEG / 2;
      if (z <= d0 || z > d1) continue;
      const lap = Math.floor(z / L) + 1;
      if (st.pkT[i] == lap || Math.abs(car.x - p.x) > .3) continue;
      st.pkT[i] = lap;
      if (p.k == 'star') car.boost = Math.max(car.boost, 1.6 * (1 + .15 * st.up.turbo) * rlZoom(st));
      else car.shield = 14;
      st.ev.push(['get', p.k]);
    }
  }
}
// a rival looks ahead for hazards in its lane and moves over (unless it misses this one: the same small chance for all)
function rlLook(st, c) {
  const T = st.T, n = T.n, s0 = Math.floor(c.d / RL_SEG), CU = RL_CU[st.mode];
  for (let j = 2; j < 15; j++) {
    const seg = rlMod(s0 + j, n), xs = [];
    if (T.obAt[seg]) for (const i of T.obAt[seg]) if (st.knL[i] != Math.floor((s0 + j) * RL_SEG / T.L) + 1) xs.push([T.ob[i].x, 'o' + i]);
    if (T.mvAt[seg]) for (const i of T.mvAt[seg]) xs.push([rlMvX(T.mv[i], st.rt + j * RL_SEG / Math.max(2000, c.v)), 'm' + i]);
    if (T.sfAt[seg]) for (const [x0, x1, k] of T.sfAt[seg]) if (x1 - x0 < 1.2) xs.push([(x0 + x1) / 2, 's' + seg + k]);
    for (const [x, key] of xs) {
      if (Math.abs(x - c.tx) > .34) continue;
      if (c.miss[key] == null) c.miss[key] = st.rnd() < (st.np ? RL_RMISS : st.mode == 'easy' ? RL_EASY_LOOSE.miss + (CU.miss - RL_EASY_LOOSE.miss) * st.help : CU.miss);
      if (c.miss[key]) continue;
      const w = Math.max(.6, T.rw[seg]), alt = [-.5, 0, .5].map(v => v * w).filter(v => Math.abs(v - x) > .38);
      if (alt.length) c.tx = alt.reduce((b, v) => (Math.abs(v - c.x) < Math.abs(b - c.x) ? v : b));
      return;
    }
  }
}
function rlStep(st, inp = {}) {
  if (st.np) return rlStep2(st, inp); // HERO-RALLY-PLAY (63d-rally-play.js)
  const dt = RL_DT, P = st.P, T = st.T, L = T.L, easy = st.mode == 'easy', U = st.up, n = T.n;
  if (st.done) return;
  if (st.cd > 0) {
    st.cd -= dt;
    if (st.cd <= 0) st.ev.push(['go']);
    return;
  }
  st.rt += dt;
  const seg = rlMod(Math.floor(P.d / RL_SEG), n), cur = T.cv[seg], sp = P.v / RL_VMAX, rw = T.rw[seg];
  let steer = Math.max(-1, Math.min(1, +inp.steer || 0));
  // G-FEEL1: hands off the wheel for a while (Easy, later cups): the kart eases off a little until the child steers again
  P.idle = steer ? 0 : (P.idle || 0) + dt;
  if (P.spin > 0) steer = 0;
  // the surface: puddles slip and slow, sand slows, ice slides; rain or snow makes it a little worse; grippy tyres help
  const sf = rlSurf(T, seg, P.x);
  let grip = 1, cap = 9;
  if (sf == 'p') { grip = st.W.fall == 'rain' ? .22 : .35; cap = easy ? .68 : .72; }
  else if (sf == 's') { grip = .7; cap = easy ? .55 : .5; }
  else if (sf == 'i') grip = .1;
  grip *= st.W.grip || 1;
  grip += (1 - grip) * .2 * U.grip;
  if (sf && sf != P.surf && !st.seen[sf]) { st.seen[sf] = 1; st.ev.push(['surf', sf]); }
  P.surf = sf;
  // speed: Easy keeps its speed by itself; Pro has Go; the grass slows you; pads, stars and drifts zoom; a spin slows
  let tgt = easy ? RL_CRUISE * (P.idle > RL_EASY_LOOSE.idleT ? 1 - RL_EASY_LOOSE.idle * Math.min(1, 3 * (1 - st.help)) : 1) : inp.go ? 1 : .8;
  P.off = Math.abs(P.x) > rw + .02;
  if (P.off) tgt = Math.min(tgt, easy ? .62 : .5);
  tgt = Math.min(tgt, cap);
  if (P.boost > 0) {
    P.boost -= dt;
    tgt = 1.18 + .03 * U.turbo;
  }
  if (P.spin > 0) {
    P.spin -= dt;
    tgt = easy ? .32 : .22;
    if (P.spin <= 0) P.dizzy = .9;
  } else if (P.dizzy > 0) P.dizzy -= dt;
  if (P.shield > 0) P.shield -= dt;
  if (P.bumpT > 0) P.bumpT -= dt;
  const dv = tgt * RL_VMAX - P.v;
  P.v += Math.max(-(P.off || P.spin > 0 ? 1.2 : .6) * RL_VMAX * dt, Math.min(.45 * RL_VMAX * dt, dv));
  // steering, the drift (Pro: hold a turn into a bend at speed) and the push of a bend
  let turn = 1.7;
  const dbtn = !!inp.drift && st.drift; // G-MOVES: the Drift button (Easy and Pro)
  if ((!easy || dbtn || P.drifting) && P.spin <= 0) {
    const into = dbtn ? Math.abs(cur) >= 2 && sp > .6 : !easy && Math.abs(steer) > .5 && Math.sign(steer) == Math.sign(cur) && Math.abs(cur) >= 2 && sp > .74;
    if (into) {
      P.dh += dt;
      if (P.dh > (dbtn ? 0 : .35)) {
        if (!P.drifting) st.ev.push(['drift']);
        P.drifting = true;
        P.dsp += dt;
      }
    } else {
      if (P.drifting && P.dsp > .5) {
        P.boost = Math.min(1.4, .45 + P.dsp * .45) * (1 + .15 * U.turbo);
        st.drifts++;
        st.ev.push(['zoom']);
      }
      P.drifting = false;
      P.dh = 0;
      P.dsp = 0;
    }
    if (P.drifting) turn *= 1.5;
  }
  P.s += (steer - P.s) * Math.min(1, dt * 10); // for the car's lean on screen
  const want = steer * turn * sp - .35 * cur * sp * sp * (easy ? .3 : 1) * (1 - .08 * U.grip) * (P.drifting && dbtn ? 0 : 1);
  P.vx += (want - P.vx) * Math.min(1, grip * dt * 30);
  const x0 = P.x;
  P.x += P.vx * dt;
  if (easy && !steer && P.spin <= 0 && Math.abs(P.x) > .7 * rw) P.x -= Math.sign(P.x) * .6 * (.3 + .7 * st.help) * dt; // the steering helper (G-FEEL1: weaker in later cups)
  // rails, walls and the split's divider; off the road, hedges stop you at last
  const bar = T.fl[seg] & 4 ? rw + .1 - RL_CARW / 2 : 0, vin = Math.abs(P.x - x0) / dt;
  if (bar && Math.abs(P.x) > bar) rlWall(st, P, Math.sign(P.x), Math.sign(P.x) * bar, vin);
  else if (Math.abs(P.x) > rw + .5) {
    P.x = Math.sign(P.x) * (rw + .5);
    P.v *= 1 - 1.5 * dt;
  }
  const band = .12 + RL_CARW / 2;
  if (T.dv[seg] && Math.abs(P.x) < band) {
    const side = Math.sign(x0) || 1;
    if (!T.dv[rlMod(seg - 1, n)] || Math.abs(x0) < band) rlCrash(st, P, 'wall', .8), P.x = side * band;
    else rlWall(st, P, -side, side * band, vin);
  }
  // Easy: before a split, the helper eases the car off the divider's nose
  if (easy && !steer && Math.abs(P.x) < band + .1) for (let j = 1; j < 10; j++) if (T.dv[rlMod(seg + j, n)]) { P.x += (Math.sign(P.x) || 1) * .5 * (.3 + .7 * st.help) * dt; break; }
  const d0 = P.d;
  P.d += P.v * dt;
  rlHits(st, P, d0, P.d);
  // sparkles (each one once a lap), boost pads, the gate
  const s0 = Math.floor(d0 / RL_SEG), s1 = Math.floor(P.d / RL_SEG);
  for (let s = s0; s <= s1; s++) {
    const a = T.spAt[rlMod(s, n)];
    if (a) for (const i of a) {
      const [ss, x] = T.sp[i], at = rlCross(L, d0, P.d, rlMod(ss, n) * RL_SEG + RL_SEG / 2);
      if (at < 0) continue;
      const id = Math.floor(at / L) + 1;
      if (st.taken[i] != id && Math.abs(P.x - x) < .26) {
        st.taken[i] = id;
        P.spk++;
        st.ev.push(['spark', P.spk]);
      }
    }
  }
  const px = T.padAt[seg];
  if (px != null && Math.abs(P.x - px) < .3 && P.spin <= 0) {
    const key = Math.floor(P.d / L) * 1000 + T.pads.findIndex(p => rlMod(seg - p[0], n) < 6);
    if (key != st.padKey) {
      st.padKey = key;
      P.boost = Math.max(P.boost, 1.1 * (1 + .15 * U.turbo) * rlZoom(st));
      st.ev.push(['pad']);
    }
  }
  if (st.quiz && rlCross(L, d0, P.d, T.gate * RL_SEG) >= 0) {
    const lanes = [-.62, 0, .62], k = lanes.reduce((b, l, i) => (Math.abs(P.x - l) < Math.abs(P.x - lanes[b]) ? i : b), 0);
    const ok = st.q.opts[k] === st.q.a;
    if (ok) P.boost = Math.max(P.boost, 1.4);
    st.ev.push(['gate', ok, st.q.a]);
    st.q = rlGateQ(st); // G-FEEL2: a wrong gate costs nothing (no boost, no slow down); the next question comes
  }
  // the rivals: gentle catch-up, a pace style, a wobble now and then, lanes, hazards, spins
  const last = P.d > st.fin - L * .35, CU = RL_CU[st.mode], span = st.fin - RL_START * RL_SEG, h = st.help;
  // G-FEEL1: in Easy the catch-up of a rival that leads loosens as the help goes down (cup by cup)
  const ka = easy ? RL_EASY_LOOSE.ka + (CU.ka - RL_EASY_LOOSE.ka) * h : CU.ka, lo = easy ? RL_EASY_LOOSE.lo + (CU.lo - RL_EASY_LOOSE.lo) * h : CU.lo;
  for (const c of st.cars) {
    const cs = rlMod(Math.floor(c.d / RL_SEG), n), crw = T.rw[cs], gap = (c.d - P.d) / (RL_VMAX * .8);
    let f = Math.max(lo, Math.min(CU.hi, 1 - (gap > 0 ? ka : CU.kb) * gap));
    if (easy && last && gap > 0 && gap < 2.5) f *= 1 - .03 * h;
    if ((c.wobT -= dt) <= 0) {
      c.wobT = 2 + st.rnd() * 3;
      c.wob = (st.rnd() - .5) * .06;
    }
    const cc = Math.abs(T.cv[cs]), prog = (c.d - RL_START * RL_SEG) / span, csf = rlSurf(T, cs, c.x);
    let ct = c.base * f * (1 + c.wob) * (1 + (prog < .5 ? c.e : -c.e)) * (1 - Math.max(0, cc - 3) * .03) * RL_VMAX;
    if (csf) ct *= csf == 's' ? .75 : .9;
    if (c.spin > 0) {
      c.spin -= dt;
      ct = .28 * RL_VMAX;
    } else {
      // keep a lane: move over for hazards and for someone just ahead, otherwise drift back to the own lane
      let block = null;
      for (const o of st.cars.concat([P])) {
        if (o === c) continue;
        const dd = o.d - c.d;
        if (dd > 0 && dd < RL_SEG * 3 && Math.abs(o.x - c.x) < .42 && (!block || dd < block.d - c.d)) block = o;
      }
      if (block) {
        c.tx = Math.max(-.75, Math.min(.75, block.x + (block.x > c.x || (block.x == c.x && c.x < 0) ? -.6 : .6)));
        if (block.d - c.d < RL_SEG * 1.2) ct = Math.min(ct, (block.v || 0) * .98);
      } else c.tx += (c.lx - c.tx) * Math.min(1, dt * .5);
      rlLook(st, c);
      // at a split each rival picks a side when it gets there (seeded) and keeps to it
      let fk = 0;
      for (let j = 0; j < 12 && !fk; j++) if (T.dv[rlMod(cs + j, n)]) fk = 1;
      if (fk) {
        if (!c.fs) c.fs = st.rnd() < .5 ? -1 : 1;
        c.tx = c.fs * Math.max(.45, Math.min(Math.abs(c.tx), crw - .3));
      } else c.fs = 0;
      c.tx = Math.max(-(crw - .25), Math.min(crw - .25, c.tx));
      c.x += Math.max(-.9 * dt, Math.min(.9 * dt, c.tx - c.x));
    }
    const hold = rlChampHold(st, c);
    if (hold) {
      // G-MOVES review fix: the champion after RL_CHAMP_MAX races not won never outpaces the child. Near or ahead of the
      // child it drives a little under the child's speed and keeps out of the child's lane, so the child always gets by
      ct = Math.min(ct, P.v * RL_CHAMP_HOLD);
      if (c.d > P.d - RL_SEG && Math.abs(c.x - P.x) < .5) c.tx = Math.max(-(crw - .25), Math.min(crw - .25, P.x + (P.x > 0 ? -.6 : .6)));
    }
    c.v += Math.max(-.6 * RL_VMAX * dt, Math.min(.42 * RL_VMAX * dt, ct - c.v));
    const cd0 = c.d;
    c.d += c.v * dt;
    if (hold) {
      // ... and never goes by: from behind it stays just behind (the child stopped by a wall or a spin is waited for), and it
      // never reaches the line before the child
      if (cd0 <= P.d && c.d > P.d - RL_SEG * .4) {
        c.d = Math.max(cd0, P.d - RL_SEG * .4);
        c.v = Math.min(c.v, P.v);
      }
      if (P.d < st.fin && c.d > st.fin - RL_SEG * .5) c.d = Math.max(cd0, st.fin - RL_SEG * .5);
    }
    if (c.spin <= 0) rlHits(st, c, cd0, c.d);
    if (c.dizzy > 0) c.dizzy -= dt;
    if (!c.fin && c.d >= st.fin) c.fin = st.rt;
    // contact with the player: running into a kart from behind (fast) gives the one behind a dizzy bounce; otherwise a nudge
    const dd = c.d - P.d;
    if (Math.abs(dd) < RL_SEG * .8 && Math.abs(c.x - P.x) < RL_CARW * .95) {
      const side = Math.sign(P.x - c.x) || (P.x < 0 ? -1 : 1), back = dd > 0 ? P : c, front = dd > 0 ? c : P;
      if (st.rt > 3 && back.v - front.v > .2 * RL_VMAX && Math.abs(dd) > RL_SEG * .3 && back.spin <= 0) {
        rlCrash(st, back, 'bonk');
        back.v = Math.min(back.v, front.v * .7);
      }
      if (dd > 0) {
        P.v = Math.min(P.v, c.v * .9);
        P.d = Math.min(P.d, c.d - RL_SEG * .8);
      } else {
        c.v = Math.min(c.v, P.v * .9);
        c.d = Math.min(c.d, P.d - RL_SEG * .8);
      }
      P.x += side * .05;
      c.x -= side * .05;
      if (P.bumpT <= 0) {
        P.bumpT = .6;
        st.ev.push(['bump']);
      }
    }
  }
  // laps (a time trial times each lap and records it for the ghost), places, the finish
  if (st.trial) rlRec(st);
  const lap = rlLap(st, P.d);
  if (lap != P.lap && lap <= st.laps + 1) {
    const over = (P.d - (RL_START * RL_SEG + (lap - 1) * L)) / Math.max(1, P.v), lt = st.rt - over - P.lap0;
    P.laps.push(lt);
    P.lap0 = st.rt - over;
    if (st.trial) rlRecLap(st, lt);
    if (lap <= st.laps) {
      P.lap = lap;
      st.ev.push(['lap', lap]);
    }
  }
  if (!st.trial) {
    const pl = rlPlace(st);
    if (pl < P.place) {
      const by = st.cars.filter(c => c.d < P.d).sort((a, b) => b.d - a.d)[0];
      if (by) st.ev.push(['pass', by.rv]);
    }
    P.place = pl;
  }
  if (P.d >= st.fin) {
    st.done = true;
    P.time = st.rt - (P.d - st.fin) / Math.max(1, P.v);
    P.place = st.trial ? 1 : 1 + st.cars.filter(c => c.fin && c.fin <= P.time).length;
    st.ev.push(['finish']);
  }
}
// time trial: a sample every 6 steps (0.1 s) of the lap; the best lap is kept as the next ghost
function rlRec(st) {
  const R = st.rec, P = st.P;
  if (++R.n % 6) return;
  const lapD = P.d - (RL_START * RL_SEG + (P.lap - 1) * st.T.L), q = Math.max(0, Math.min(63, Math.round((lapD - R.d0) / RL_GQ)));
  R.d0 += q * RL_GQ; // the ghost's distance is exactly the sum of what is written, so the next sample makes up any rounding
  R.cur += RL_G64[q] + RL_G64[Math.max(0, Math.min(63, Math.round((P.x + 1.6) / 3.2 * 63)))];
}
function rlRecLap(st, lt) {
  const R = st.rec, ms = Math.round(lt * 1000);
  if (R.cur.length && R.cur.length <= 2400 && (!R.best || ms < R.best.ms)) {
    R.best = { ms, g: R.cur };
    st.ev.push(['best', ms]);
  }
  R.cur = '';
  R.d0 = 0;
  R.n = 0;
}
// stars for a finish: 1 for finishing, 1 more for the top 3, 1 more for winning
const rlStarsFor = place => 1 + (place <= 3 ? 1 : 0) + (place == 1 ? 1 : 0);
// sparkles a race pays: the ones collected, plus a little for the place
const rlPay = (spk, place) => spk + [0, 10, 7, 5, 3, 3, 3][place || 6];
// the finishing order of a race: who finished before the player, the player, then the others by how far they got
const rlOrder = st => st.cars.filter(c => c.fin && c.fin <= st.P.time).sort((a, b) => a.fin - b.fin).map(c => c.rv.id).concat(['you'],
  st.cars.filter(c => !(c.fin && c.fin <= st.P.time)).sort((a, b) => b.d - a.d).map(c => c.rv.id));
// cup standings: points added for a race's order; the table sorted by points (ties: the better place in the last race)
function rlCupAdd(pts, order) {
  order.forEach((w, i) => { pts[w] = (pts[w] || 0) + (RL_PTS[i] || 0); });
  return pts;
}
const rlCupTable = (pts, order) => Object.keys(pts).sort((a, b) => pts[b] - pts[a] || order.indexOf(a) - order.indexOf(b));

/* ---- drawing the race on a canvas ----
   Colours come from the tokens (--ill-* for the --a-* roles, --sc-* for skies), read once. Sprites are the SVG drawings above,
   turned into canvases once (async; drawn as soon as they are ready), each with half-size copies down to 16 px so that small far
   things are drawn from a copy near their size (no shimmer). Each frame: the sky (one gradient), two parallax layers, the ground,
   the road as one path per colour (grass stripe, water, rumble, road, patches, lane marks, start line, pads); stripes too thin to
   draw (under 2 px, near the horizon) are not drawn; then, far to near, tunnel walls, rails, the split's divider, roadside things,
   sparkles, hazards, pick-ups and every car (the player's too) in the order of their distance, clipped behind hills.
   G-02b fixed the flashing cars: a car was placed with its distance from the camera but drawn between the road edges of the
   wrong segment (the camera's part-segment was not added), so it jumped by up to a segment every time the camera passed a
   segment line, and cars next to the player were drawn in front of or behind it by segment, not by distance. */
const RL_HUE = { r: 'red', o: 'orange', y: 'yellow', g: 'green', c: 'aqua', b: 'blue', v: 'purple', p: 'pink', n: 'brown', t: 'tan',
  s: 'skin', m: 'cream', e: 'grey', w: 'white', k: 'ink' };
let RL_COL = {};
// a role ('g2', 'w', 'k2') or a scene token ('sc-sky') as the colour its token holds
function rlCol(role) {
  if (RL_COL[role]) return RL_COL[role];
  const cs = getComputedStyle(document.documentElement);
  const tok = role.startsWith('sc-') ? '--' + role : '--ill-' + RL_HUE[role[0]] + (role[1] ? '-' + role[1] : '');
  return (RL_COL[role] = cs.getPropertyValue(tok).trim() || cs.getPropertyValue('--ink').trim());
}
const rlRes = svg => svg.replace(/var\(--a-([a-z]\d?)\)/g, (m, r) => rlCol(r));
// an SVG drawing as a canvas of pxw pixels wide (cached by key; .c is set once the image has loaded; .m: c and its half-size copies)
const RL_SPR = {};
// (ink, GFX-1: [width, mix] a thin outline in a dark shade of its own colours, baked in before the smaller copies are made)
function rlSprite(key, vw, vh, inner, pxw, ink) {
  const k = key + '@' + Math.round(pxw) + (ink ? '~' + ink.join() : '');
  if (RL_SPR[k]) return RL_SPR[k];
  const w = Math.max(2, Math.round(pxw)), h = Math.max(2, Math.round(pxw * vh / vw)), s = (RL_SPR[k] = { c: null, m: [], w, h, ar: vh / vw });
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(img, 0, 0, w, h);
    const m = [ink && typeof JFX != 'undefined' ? JFX.ink(c, ink[0], { mix: ink[1] }) : c];
    for (let p = m[0]; p.width > 32;) {
      const q = document.createElement('canvas');
      q.width = Math.ceil(p.width / 2);
      q.height = Math.max(1, Math.ceil(p.height / 2));
      q.getContext('2d').drawImage(p, 0, 0, q.width, q.height);
      m.push((p = q));
    }
    s.m = m;
    s.c = m[0];
    rlBox(s); // GFX-RALLY: the part with anything in it (both looks draw only that)
  };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" ` +
    `width="${w}" height="${h}">${rlRes(inner)}</svg>`);
  return s;
}
// the copy of a sprite to draw at w pixels: the smallest that is still at least w wide
const rlMip = (s, w) => {
  let i = 0;
  while (i + 1 < s.m.length && s.m[i + 1].width >= w) i++;
  return s.m[i];
};
const rlCalm = () => !!S.calm || (typeof matchMedia == 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
// sizes and the cached pictures for this screen size
function rlSize(R) {
  const cv = R.cv, cw = Math.max(1, cv.clientWidth), ch = Math.max(1, cv.clientHeight);
  // k0: the full pixel scale (sprites are made at it); k: the canvas's, lower when frames are slow (R.q, see rlRace's loop)
  const k0 = Math.min(Math.min(1.5, devicePixelRatio || 1), Math.sqrt(1.2e6 / (cw * ch))), k = k0 * (R.q || 1), sc = k / k0;
  cv.width = Math.round(cw * k);
  cv.height = Math.round(ch * k);
  const W = cv.width, H = cv.height, port = ch > cw * 1.1, st = R.st, pl = st.T.pl, c = R.ctx;
  const hz = Math.round(H * (port ? .3 : .37)), ground = H - (port ? 136 : 12) * k, rw = W * (port ? .95 : .52);
  const V = { W, H, k, sc, port, hz, ground, rw, KX: rw * RL_PZ / RL_ROADW, KY: (ground - hz) * RL_PZ / RL_CAMH };
  const sky = !pl.night && st.W.sky ? st.W.sky : pl.sky;
  V.sky = c.createLinearGradient(0, 0, 0, hz);
  V.sky.addColorStop(0, rlCol('sc-' + sky[0]));
  V.sky.addColorStop(1, rlCol('sc-' + sky[1]));
  V.haze = c.createLinearGradient(0, hz - H * .02, 0, hz + H * .06);
  V.haze.addColorStop(0, rlCol('sc-' + sky[1]));
  V.haze.addColorStop(1, 'transparent');
  V.fog = c.createLinearGradient(0, hz - H * .1, 0, hz + H * .22);
  V.fog.addColorStop(0, rlCol('sc-' + sky[1]));
  V.fog.addColorStop(.55, rlCol('sc-' + sky[1]));
  V.fog.addColorStop(1, 'transparent');
  const B = RL_BACK[pl.id], fh = hz / sc * .66, nh = Math.max(24, hz / sc * .34);
  V.far = rlSprite('far-' + pl.id, 960, 200, B.far(), 960 * fh / 200);
  V.near = rlSprite('near-' + pl.id, 960, 120, B.near(), 960 * nh / 120);
  V.sun = rlSprite('sky-' + pl.id, 100, 100, RL_SKY[pl.id](), hz / sc * .4);
  // cars: the player's and the five rivals'; props, sparkle, arch, gate, hazards and pick-ups at a size they are often seen at
  const rs = rw / sc, cw2 = Math.min(360, RL_CARW * rs * 1.25), r = rlS();
  const kx = rlMyKx(r), mk = `${r.body}-${r.paint}-${r.stk}-${kx.kit}-${kx.whl}`, ink = [Math.max(1.5, cw2 / 70), .68];
  // GFX-RALLY: the child's car in three layers that move on their own: the wheels (on the road), the driver, the body (on its springs)
  V.me = rlSprite('me-' + mk, 120, 84, rlCarArt(r.body, r.paint, r.stk, 'you', false, kx, 'b'), cw2, ink);
  V.meW = rlSprite('mew-' + mk, 120, 84, rlCarArt(r.body, r.paint, r.stk, 'you', false, kx, 'w'), cw2, ink);
  V.drv = rlSprite('drv-' + mk, 120, 84, rlCarArt(r.body, r.paint, r.stk, 'you', false, kx, 'h'), cw2, ink);
  V.flame = rlSprite('flame', 40, 60, RL_FLAME_ART(), Math.max(16, cw2 * .2));
  // G-RALLY2: the trail's pieces (small sprites, made once) and a fixed pool of 32 pieces (no allocation while racing)
  V.trail = r.trail && RL_TRAIL_ART[r.trail] ? RL_TRAIL_ART[r.trail]().map((a, i) => rlSprite('tr-' + r.trail + i, 40, 40, a, Math.max(8, cw2 * .22))) : null;
  if (!R.tr) R.tr = { x: new Float32Array(32), y: new Float32Array(32), vx: new Float32Array(32), vy: new Float32Array(32), life: new Float32Array(32),
    k: new Uint8Array(32), n: 0, acc: 0 };
  V.rv = {};
  for (const rv of RL_RIVALS) V.rv[rv.id] = rlSprite('rv-' + rv.id, 120, 84, rlCarArt('kart', rv.car, '', rv.id), cw2 * .8);
  V.pr = {};
  for (const k2 of new Set(pl.props.map(p => p[0]).concat(['arch', 'gate', 'sparkle', 'lamp', 'cone', 'pstar', 'bubble', pl.roll, pl.crit || 'duck']))) {
    const P = RL_PROPS[k2];
    V.pr[k2] = rlSprite('pr-' + k2, P.vb[0], P.vb[1], P.art(), Math.min(480, P.wr * rs * .55));
    V.pr[k2].wr = P.wr;
  }
  V.col = {};
  for (const [k2, v] of [['g0', pl.grass[0]], ['g1', pl.grass[1]], ['ra', pl.rumble[0]], ['rb', pl.rumble[1]], ['da', pl.road[0]],
    ['db', pl.road[1]], ['ln', pl.lane], ['w', 'w'], ['k', 'k2'], ['pa', 'o'], ['pb', 'y'], ['ink', 'k'], ['edge', pl.edge], ['spk', 'y1'],
    ['dr1', 'c1'], ['dr2', 'o1'], ['la', pl.rail[0]], ['lb', pl.rail[1]], ['wa', pl.wall[0]], ['wb', pl.wall[1]], ['wat', pl.water],
    ['sp', 'c'], ['ss', 't'], ['si', 'c1'], ['sh', 'c1'], ['shl', 'c']]) V.col[k2] = rlCol(v);
  // GFX-RALLY: the 2D look's land and road are each one even fill (no bands), faded into the sky's colour in the distance; the
  // verge's small things
  const GD = RL_GROUND[pl.id] || RL_GROUND.meadow, far = rlCol('sc-' + sky[1]), dd = ground - hz;
  for (const [k2, v] of [['gf', GD.far], ['v1', GD.v[0]], ['v2', GD.v[1]], ['v3', GD.v[2]], ['kd', 'k'], ['ed', GD.edge]]) V.col[k2] = rlCol(v);
  V.dist = c.createLinearGradient(0, hz - H * .02, 0, hz + dd * .12);
  V.dist.addColorStop(0, far);
  V.dist.addColorStop(1, 'transparent');
  V.puff = RL_FX_COL(pl).map(role => rlPuffPic(rlCol(role)));
  V.shd = rlSoft(64, 16, V.col.ink, g => { const r = g.createRadialGradient(32, 8, 0, 32, 8, 8); r.addColorStop(0, V.col.ink); r.addColorStop(.6, V.col.ink); r.addColorStop(1, 'transparent'); g.setTransform(4, 0, 0, 1, -96, 0); return r; });
  const D = RL_DRAW + 2;
  V.e = {};
  for (const a of ['x', 'X', 'Y', 'Wd', 'R', 'clip', 'cx', 'cy', 'cw', 'cr']) V.e[a] = new Float64Array(D);
  V.e.ok = new Uint8Array(D);
  // falling rain or snow: fixed spots (moved each frame by the race clock)
  V.fall = [];
  for (let i = 0; i < 90; i++) V.fall.push([(Math.sin(i * 12.9898) * 43758.5453) % 1, (Math.sin(i * 78.233) * 12543.123) % 1].map(Math.abs));
  R.v = V;
}
// draw a layer (a cached canvas) repeated across the screen, shifted by off pixels, with its bottom at y. GFX-RALLY: in RL_SLICES
// upright slices, each from where its picture starts (the empty sky over the hills is not drawn: fewer pixels)
const RL_SLICES = 8;
function rlTile(c, s, off, y, W, sc) {
  if (!s.c) return;
  const w = s.w * sc, h = s.h * sc, cv = s.c, CW = cv.width, CH = cv.height;
  // (slices only when the picture is drawn at its own size: whole pixels, a plain copy; scaled, one draw is cheaper)
  const one = Math.abs(w - CW) > .5 || Math.abs(h - CH) > .5, tp = one ? null : rlTops(s);
  for (let x = -rlMod(off, w); x < W; x += w) {
    const x0 = Math.round(x), y0 = Math.round(y - h);
    if (one) { c.drawImage(cv, x0, y0, Math.ceil(w), Math.ceil(h)); continue; }
    for (let j = 0; j < RL_SLICES; j++) {
      const sa = Math.floor(j * CW / RL_SLICES), sb = Math.floor((j + 1) * CW / RL_SLICES), sy = Math.floor(tp[j] * CH);
      if (x0 + sa > W || x0 + sb < 0 || sy >= CH) continue;
      c.drawImage(cv, sa, sy, sb - sa, CH - sy, x0 + sa, y0 + sy, sb - sa, CH - sy);
    }
  }
}
// where each of a layer's RL_SLICES upright slices starts (share of its height from the top), found once
function rlTops(s) {
  if (s.tops) return s.tops;
  const c = s.c, W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data, t = new Float32Array(RL_SLICES).fill(1);
  for (let j = 0; j < RL_SLICES; j++) {
    const xa = Math.floor(j * W / RL_SLICES), xb = Math.ceil((j + 1) * W / RL_SLICES);
    find: for (let y = 0; y < H; y++) for (let x = xa; x < xb; x++) if (d[(y * W + x) * 4 + 3] > 2) { t[j] = Math.max(0, y - 2) / H; break find; }
  }
  return (s.tops = t);
}
// a sprite standing on the road: centre x, ground y, width w, hidden below the clip line; ang turns it round its middle
function rlStand(c, s, x, y, w, clip, alpha, ang) {
  if (!s || !s.c || w < 2 || x + w / 2 < 0 || x - w / 2 > c.canvas.width) return;
  const h = w * s.ar, top = y - h;
  if (top >= clip || y < 0) return;
  const vis = Math.min(1, (clip - top) / h), m = rlMip(s, w);
  if (alpha != null) c.globalAlpha = alpha;
  if (ang) {
    c.save();
    c.translate(x, y - h / 2);
    c.rotate(ang);
    c.drawImage(m, -w / 2, -h / 2, w, h);
    c.restore();
  } else {
    // GFX-RALLY: only the part of the picture with anything in it (fewer pixels to blend on a slow tablet), cut at the clip line
    const b = s.bb || RL_BB1, dy = top + b[1] * h, dh = (b[3] - b[1]) * h;
    if (dh > 0 && dy < clip) {
      const v = Math.min(1, (clip - dy) / dh);
      c.drawImage(m, b[0] * m.width, b[1] * m.height, (b[2] - b[0]) * m.width, (b[3] - b[1]) * m.height * v, x - w / 2 + b[0] * w, dy, (b[2] - b[0]) * w, dh * v);
    }
  }
  if (alpha != null) c.globalAlpha = 1;
}
const RL_BB1 = [0, 0, 1, 1];
// a trapezoid of the road from a near edge (x1, y1, half-width w1) to a far edge, between a and b (in half-widths)
function rlQuad(p, x1, y1, w1, x2, y2, w2, a, b) {
  p.moveTo(x1 + w1 * a, y1);
  p.lineTo(x1 + w1 * b, y1);
  p.lineTo(x2 + w2 * b, y2);
  p.lineTo(x2 + w2 * a, y2);
  p.closePath();
}
// an upright strip (a rail, a wall's foot) standing on the line from (x1, y1) to (x2, y2), h1 / h2 high
function rlFence(p, x1, y1, h1, x2, y2, h2) {
  p.moveTo(x1, y1);
  p.lineTo(x2, y2);
  p.lineTo(x2, y2 - h2);
  p.lineTo(x1, y1 - h1);
  p.closePath();
}
// spinning: a full turn over the spin (calm mode: a small wobble instead)
const rlSpinA = (car, t, calm) => (car.spin > 0 ? (calm ? Math.sin(t * 14) * .18 : (1 - car.spin / car.spinD) * Math.PI * 2 * (car.spinD > .8 ? 2 : 1)) : 0);
// dizzy stars going round above a car (x, top y, width w)
function rlDizzy(R, x, y, w) {
  const s = R.v.pr.pstar;
  for (let i = 0; i < 3; i++) {
    const a = R.t * 6 + i * 2.1;
    rlStand(R.ctx, s, x + Math.cos(a) * w * .32, y + Math.sin(a) * w * .06, w * .2, 1e9);
  }
}
/* ---- GFX-RALLY: how the karts move and how speed feels (both looks; drawing only, never the race) ----
   rlFx runs once a frame before either look draws. It keeps, in R.fx (typed arrays made once a race; nothing is made while racing):
   - the child's kart on its springs: the body's bounce (sy, a share of the car's height) and roll (ro, radians), pushed by the
     steering, a drift, the road's crests and dips, the kerbs and the grass, a bump or a wall; the wheels stay on the road
   - puffs (RL_NP): drift smoke, dust off the road and on sand, splashes in puddles, snow sprays, from the child's kart and from the
     rivals' in tight bends, kept in track space (d along the track, x in road half-widths, h up), so they stay where they were made
     and the karts drive away from them; none in calm mode
   - skid marks (RL_NS): short dark ribbons on the road behind a drifting or spinning kart, in track space, fading out
   - the camera: a wider view while a zoom lasts (zf, the view pulls back), a little shake on kerbs, grass and bumps (none in calm
     mode); the wind: thin streaks flying past at speed (none in calm mode)
   While the race waits (paused, the Pause sheet, a hidden page) the kart is drawn at rest. */
const RL_NP = 64, RL_NS = 120, RL_NW = 12;
// the land beside the road, per place: far (its colour in the distance), v (the verge's small things: two shades and a bright one),
// kind (what they are), edge (the painted line along each side of the road)
const RL_GROUND = {
  meadow: { far: 'g2', v: ['g2', 'g1', 'y'], kind: 'tuft', edge: 'w' },
  beach: { far: 't', v: ['t2', 'm2', 'w'], kind: 'pebble', edge: 'w' },
  snow: { far: 'w2', v: ['w3', 'w2', 'c1'], kind: 'drift', edge: 'w' },
  city: { far: 'v3', v: ['v2', 'v3', 'y1'], kind: 'slab', edge: 'w' },
  woods: { far: 'o2', v: ['o', 'r', 'y'], kind: 'leaf', edge: 'w' },
};
// the colours of the puffs: smoke, dust off the road (the place's), a splash, sand
const RL_FX_COL = pl => ['w', { meadow: 'n1', beach: 't1', snow: 'w', city: 'e1', woods: 'o1' }[pl.id] || 'n1', 'c1', 't1'];
// a soft round puff in one colour (32 px; drawn at any size)
function rlPuffPic(col) {
  return rlSoft(32, 32, col, g => { const gr = g.createRadialGradient(15, 14, 1, 16, 16, 16); gr.addColorStop(0, col); gr.addColorStop(.55, col); gr.addColorStop(1, 'transparent'); return gr; });
}
// a w x h picture in one colour whose shape is only its see-through-ness (shape(g) gives a gradient that fades to 'transparent'): a
// gradient to 'transparent' alone would pass through grey at its edge (a dark rim on a puff, a glow, a soft patch)
function rlSoft(w, h, col, shape) {
  const q = document.createElement('canvas'), g = q.getContext('2d');
  q.width = w;
  q.height = h;
  g.fillStyle = col;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-in';
  g.fillStyle = shape(g);
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
  return q;
}
// a boost flame out of an exhaust (viewBox 40 x 60, the pipe at the top)
const RL_FLAME_ART = () => ghP('M20 3C33 3 37 15 33 28C29 40 25 48 20 59C15 48 11 40 7 28C3 15 7 3 20 3Z', 'o', .9) +
  ghP('M20 6C29 6 31 16 28 26C25 35 23 41 20 48C17 41 15 35 12 26C9 16 11 6 20 6Z', 'y') + ghE(20, 15, 6, 9, 'y1') + ghE(20, 12, 3, 4.6, 'w', .9);
// GFX-RALLY: the hook for the driver. Both looks ask rlDriverPic for the picture of the child's driver this frame and draw it
// between the wheels and the body, in the car's own 120 x 84 box, turned by pose.lean round the neck (pose: lean, bob, cheer). Today
// it is the head seen from behind (V.drv, a sprite: {c, m, ar}); an animated rig can replace this function and return its own
// picture each frame (with .dirty set when it changed, so the 3D look loads it again).
let rlDriverPic = (R, pose) => R.v.drv;
const RL_POSE = { lean: 0, bob: 0, cheer: 0 };
function rlFxNew(R) {
  const f = n => new Float64Array(n);
  return (R.fx = { t: R.t || 0, sy: 0, vy: 0, ro: 0, vr: 0, bump: 0, zb: 0, zf: 1, shx: 0, shy: 0, hy0: null, wind: 0,
    d: f(RL_NP), x: f(RL_NP), h: f(RL_NP), vd: f(RL_NP), vx: f(RL_NP), vh: f(RL_NP), life: f(RL_NP), max: f(RL_NP), sz: f(RL_NP),
    k: new Uint8Array(RL_NP), np: 0, acc: f(8), dacc: f(8),
    s0: f(RL_NS), sx0: f(RL_NS), s1: f(RL_NS), sx1: f(RL_NS), st: f(RL_NS).fill(-99), ns: 0, wd: f(12), wx: f(12), won: new Uint8Array(12),
    rx: f(8), rr: f(8), rb: f(8), wa: f(RL_NW), wr: f(RL_NW), wn: 0 });
}
// a new puff (the oldest one is reused when all are in use)
function rlPuff(F, d, x, h, vd, vx, vh, life, sz, k) {
  const i = F.np = (F.np + 1) % RL_NP;
  F.d[i] = d; F.x[i] = x; F.h[i] = h; F.vd[i] = vd; F.vx[i] = vx; F.vh[i] = vh; F.life[i] = F.max[i] = life; F.sz[i] = sz; F.k[i] = k;
}
// a wheel's skid mark: from where it was to (d, x); on (0 / 1) whether it marks now
function rlSkid(F, w, d, x, on, now) {
  if (!on) { F.won[w] = 0; return; }
  if (!F.won[w]) { F.won[w] = 1; F.wd[w] = d; F.wx[w] = x; return; }
  if (d - F.wd[w] < 90) return;
  const i = F.ns = (F.ns + 1) % RL_NS;
  F.s0[i] = F.wd[w]; F.sx0[i] = F.wx[w]; F.s1[i] = d; F.sx1[i] = x; F.st[i] = now;
  F.wd[w] = d; F.wx[w] = x;
}
// a knock from the race (a bump, a wall, a crash): the body jumps on its springs, the camera shakes a little
function rlFxKick(R, k) {
  const F = R.fx;
  if (!F) return;
  F.vy -= k * 1.4;
  F.vr += (F.ro > 0 ? -1 : 1) * k * 1.2;
  F.bump = Math.max(F.bump, k);
}
function rlFx(R) {
  const st = R.st, P = st.P, T = st.T, N = T.n, F = R.fx || rlFxNew(R), calm = R.calm, now = R.t || 0, V = R.v;
  let dt = now - F.t;
  F.t = now;
  dt = dt > 0 ? Math.min(.1, dt) : 0;
  if (R.paused || (typeof GH != 'undefined' && GH.held)) {
    // the race waits: the kart at rest, the view as it is without a zoom (HERO-RALLY-PLAY, GL-02: and no wind streaks, which were left
    // where the last frame had them, over the car)
    F.sy = F.vy = F.ro = F.vr = F.zb = F.bump = F.wind = 0;
    F.zf = 1; F.shx = F.shy = 0;
    return F;
  }
  const seg = rlMod(Math.floor(P.d / RL_SEG), N), rw = T.rw[seg], sp = P.v / RL_VMAX, run = dt > 0 && st.cd <= 0 && !st.done;
  // the body's roll: into the turn as it steers and drifts, with a little sway (springs that settle; calmer in calm mode)
  const rt = P.spin > 0 ? 0 : P.s * (calm ? .05 : .08) * Math.min(1, sp * 1.4) + (P.drifting ? Math.sign(P.s) * (calm ? .04 : .09) : 0);
  // the bounce: a dip pushes the body down, a crest lets it rise (the road's bend up or down at this speed)
  const c2 = (T.hy[(seg + 1) % N] - 2 * T.hy[seg] + T.hy[rlMod(seg - 1, N)]) / RL_SEG;
  const yt = Math.max(-.06, Math.min(.06, c2 * sp * sp * 2.2));
  if (dt > 0) {
    const kk = calm ? .5 : 1, n = Math.max(1, Math.ceil(dt / .008)), h = dt / n;
    for (let j = 0; j < n; j++) {
      F.vr += (140 * (rt - F.ro) - (calm ? 24 : 11) * F.vr) * h;
      F.ro += F.vr * h;
      F.vy += (180 * (yt * kk - F.sy) - (calm ? 26 : 12) * F.vy) * h;
      F.sy += F.vy * h;
    }
    F.ro = Math.max(-.25, Math.min(.25, F.ro));
    F.sy = Math.max(-.12, Math.min(.12, F.sy));
  }
  // kerbs and grass rumble under the wheels
  const ax = Math.abs(P.x), kerb = ax > rw - .1 && ax < rw + .16, rough = run && sp > .15 && (P.off || kerb);
  if (rough) {
    F.bump = Math.max(F.bump, P.off ? .45 : .28);
    if (!calm) F.sy += (Math.sin(now * 57) * .5 + Math.sin(now * 31)) * (P.off ? .006 : .004);
  }
  F.kerb = rough ? (P.off ? 2 : 1) : 0; // HERO-RALLY: heard too (rlEngine)
  F.bump = Math.max(0, F.bump - dt * 2.2);
  // the camera: a crest seen at speed lifts the view a hair; a zoom pulls it back (wider) and lets it come in again
  F.zb += (Math.min(1, P.boost / .45) - F.zb) * Math.min(1, dt * 7);
  F.zf = calm ? 1 : 1 - .1 * F.zb;
  F.shx = calm ? 0 : Math.sin(now * 61) * F.bump * 3.2 * V.k;
  F.shy = calm ? 0 : Math.cos(now * 43) * F.bump * 2.4 * V.k;
  // the wind at speed: streaks that start near the middle of the view and fly out past the edges
  F.wind = calm ? 0 : Math.max(0, Math.min(1, (sp - .55) * 2.6)) + (P.boost > 0 ? .6 : 0);
  if (dt > 0) for (let j = 0; j < RL_NW; j++) {
    F.wr[j] += dt * (.5 + F.wr[j] * 2.4) * (.6 + sp);
    if (F.wr[j] > 1.25 || F.wr[j] <= 0) { F.wn++; F.wa[j] = (Math.sin(F.wn * 12.9898 + j) * 43758.5453) % 1 * Math.PI * 2; F.wr[j] = .12 + ((F.wn * .618) % 1) * .3; }
  }
  // skid marks: the rear wheels of a drifting or spinning kart (the child's, and the rivals' in a tight bend)
  const mark = run && sp > .3 && (P.drifting || P.spin > 0) && ax < rw;
  for (let s = 0; s < 2; s++) rlSkid(F, s, P.d - 40, P.x + (s ? .11 : -.11), mark, now);
  const cars = st.cars;
  for (let j = 0; j < cars.length && j < 5; j++) {
    const c = cars[j], ci = rlMod(Math.floor(c.d / RL_SEG), N), near = c.d > P.d - RL_PZ && c.d < P.d + 70 * RL_SEG;
    const tight = near && run && Math.abs(T.cv[ci]) >= 3 && c.v > RL_VMAX * .7 && Math.abs(c.x) < T.rw[ci];
    for (let s = 0; s < 2; s++) rlSkid(F, 2 + j * 2 + s, c.d - 40, c.x + (s ? .1 : -.1), run && c.spin > 0 && near, now);
    // their bodies roll with how fast they move across the road, and bounce a little
    const vx = dt > 0 ? (c.x - F.rx[j]) / dt : 0;
    F.rx[j] = c.x;
    if (dt > 0) F.rr[j] += (Math.max(-.09, Math.min(.09, vx * (calm ? .04 : .07) + T.cv[ci] * .004)) - F.rr[j]) * Math.min(1, dt * 8);
    F.rb[j] = calm ? 0 : Math.sin(now * 9 + j * 1.7) * .006 + (Math.abs(c.x) > T.rw[ci] ? Math.sin(now * 50 + j) * .01 : 0);
    // puffs from a rival: smoke in a tight bend, dust off the road
    if (!calm && near && run && c.v > RL_VMAX * .3) {
      const off = Math.abs(c.x) > T.rw[ci] + .02, rate = off ? 10 : tight ? 6 : 0;
      F.acc[j] += dt * rate;
      for (; F.acc[j] >= 1; F.acc[j]--) {
        const sd = F.acc[j] > 1.5 ? 1 : (j + Math.floor(now * 37)) & 1 ? 1 : -1;
        rlPuff(F, c.d - 80, c.x + sd * .1, 30, c.v * .3, sd * .25, 140, .8, 150, off ? 1 : 0);
      }
    }
  }
  // puffs from the child's kart: drift smoke, dust off the road, sand, splashes; a light spray of snow when it turns hard
  if (!calm && run && sp > .2) {
    const snow = T.pl.id == 'snow', surf = P.surf;
    let rate = 0, k = 0, life = .9, sz = 130, vh = 150;
    if (P.drifting) { rate = 40; k = P.off ? 1 : 0; }
    else if (P.off) { rate = 26; k = 1; life = .7; }
    else if (surf == 's') { rate = 22; k = 3; life = .7; }
    else if (surf == 'p') { rate = 30; k = 2; life = .45; sz = 100; vh = 420; }
    else if (snow && Math.abs(P.vx) > .45) { rate = 14; k = 1; life = .6; sz = 130; }
    F.acc[7] += dt * rate * Math.min(1, sp * 1.5);
    for (; F.acc[7] >= 1; F.acc[7]--) {
      const sd = (F.np & 1) ? 1 : -1;
      rlPuff(F, P.d - 70, P.x + sd * .12, 25, P.v * (P.drifting ? .82 : .88), sd * (.25 + .2 * ((F.np * .37) % 1)) - P.vx * .3, vh, life, sz, k);
    }
  }
  for (let j = 0; j < RL_NP; j++) {
    if (F.life[j] <= 0) continue;
    F.life[j] -= dt;
    F.d[j] += F.vd[j] * dt;
    F.x[j] += F.vx[j] * dt;
    F.h[j] += F.vh[j] * dt;
    F.vd[j] *= 1 - Math.min(1, dt * 1.6);
    F.vx[j] *= 1 - Math.min(1, dt * 2);
    F.vh[j] *= 1 - Math.min(1, dt * 2.5);
  }
  return F;
}
function rlDraw(R) {
  rlFx(R);
  // GL-02: the 3D look (63b-rally-gl.js) draws the world on #rlgl under this canvas, which then carries only what is over the car
  const gl = !!(R.gl && !R.gl.off && rlGlFrame(R));
  if (typeof FPS != 'undefined') FPS.tag = gl ? '3D' : '2D'; // the speed box says which look is drawing
  if (gl) return rlGlTop(R);
  const c = R.ctx, V = R.v, st = R.st, T = st.T, N = T.n, P = st.P, W = V.W, H = V.H, hz = V.hz, col = V.col, E = V.e, wx = st.W;
  const D = wx.fog ? 80 : RL_DRAW, calm = R.calm, t = R.t || 0, F = R.fx, KX = V.KX * F.zf, KY = V.KY * F.zf;
  R.ovl = 1; // (this canvas has a whole picture on it: the 3D look clears it once when it takes over)
  // a short shake after a crash, a little on kerbs and grass (none in calm mode or with reduced motion)
  const sh = !calm && R.shake > 0 ? Math.sin(t * 70) * R.shake * 20 * V.k : 0;
  c.save();
  if (sh || F.shx || F.shy) c.translate(Math.round(sh + F.shx), Math.round(sh * .3 + F.shy)); // whole pixels: the pictures stay sharp and cheap
  // GFX-RALLY: the sky and its sun are one picture made once (a plain copy each frame, cheaper than painting the gradient)
  if (!V.skyC || (!V.skyS && V.sun.c)) {
    const q = V.skyC || (V.skyC = document.createElement('canvas')), g = q.getContext('2d');
    q.width = W + 60;
    q.height = Math.ceil(hz + 32);
    g.translate(30, 30);
    g.fillStyle = V.sky;
    g.fillRect(-30, -30, W + 60, hz + 32);
    if (V.sun.c && !wx.fall && !wx.fog) g.drawImage(V.sun.c, W * (R.mood ? R.mood.sx : .1), hz * .12, V.sun.w * V.sc, V.sun.h * V.sc);
    V.skyS = !!V.sun.c;
  }
  c.drawImage(V.skyC, -30, -30);
  rlTile(c, V.far, R.bgx * V.far.w * V.sc * .5, hz + 2, W, V.sc);
  rlTile(c, V.near, R.bgx * V.near.w * V.sc, hz + 2, W, V.sc);
  // edges of the segments ahead: x of the bending road, then projection (camera RL_PZ behind the player, following the car)
  const camD = P.d - RL_PZ, base = Math.floor(camD / RL_SEG), frac = camD / RL_SEG - base;
  let x = 0, dx = -T.cv[rlMod(base, N)] * frac;
  for (let e = 0; e <= D; e++) {
    E.x[e] = x;
    x += dx;
    dx += T.cv[rlMod(base + e, N)];
  }
  const ep = RL_PZ / RL_SEG + frac, ei = Math.floor(ep);
  const camX = E.x[ei] + (E.x[ei + 1] - E.x[ei]) * (ep - ei) + P.x * RL_ROADW;
  const pi = rlMod(Math.floor(P.d / RL_SEG), N), pf = P.d / RL_SEG - Math.floor(P.d / RL_SEG);
  const camY = RL_CAMH + T.hy[pi] + (T.hy[(pi + 1) % N] - T.hy[pi]) * pf;
  for (let e = 1; e <= D; e++) {
    const p = 1 / ((e - frac) * RL_SEG), i = rlMod(base + e, N);
    E.X[e] = W / 2 + (E.x[e] - camX) * p * KX;
    E.Y[e] = hz + (camY - T.hy[i]) * p * KY;
    E.Wd[e] = RL_ROADW * p * KX;
    E.R[e] = E.Wd[e] * T.rw[i];
  }
  // GFX-RALLY: the road as one surface (no light and dark bands): one path for all of it, filled with a fade from the far colour to
  // the near one; a painted line along each edge, the lane dashes; kerbs in blocks one segment long with a darker outer face (a
  // raised edge), one even colour when they are too small to see; the land one fill (fading into the distance) with small things on
  // the verge (tufts, pebbles, snow, slabs, leaves) fixed in track space, so they rush past; a segment behind a hill top is skipped,
  // one partly behind it is cut
  const pRd = new Path2D(), pRa = new Path2D(), pRb = new Path2D(), pRm = new Path2D(), pRs = new Path2D(), pEd = new Path2D(), pL = new Path2D();
  const pW = new Path2D(), pK = new Path2D(), pPa = new Path2D(), pPb = new Path2D(), pWa = new Path2D(), pDv = new Path2D();
  const pS = { p: new Path2D(), s: new Path2D(), i: new Path2D() }, pV = R.vg || (R.vg = new Float32Array(600));
  pV.n = 0;
  const GD = RL_GROUND[T.pl.id] || RL_GROUND.meadow;
  let maxy = H;
  for (let n = 1; n < D; n++) {
    E.clip[n] = maxy;
    E.ok[n] = 0;
    let x1 = E.X[n], y1 = E.Y[n], w1 = E.Wd[n], r1 = E.R[n];
    const x2 = E.X[n + 1], y2 = E.Y[n + 1], w2 = E.Wd[n + 1], r2 = E.R[n + 1];
    if (y2 >= maxy || y2 >= y1) continue;
    if (y1 > maxy) {
      const q = (maxy - y2) / (y1 - y2);
      x1 = x2 + (x1 - x2) * q;
      w1 = w2 + (w1 - w2) * q;
      r1 = r2 + (r1 - r2) * q;
      y1 = maxy;
    }
    E.ok[n] = 1;
    E.cx[n] = x1;
    E.cy[n] = y1;
    E.cw[n] = w1;
    E.cr[n] = r1;
    const i = rlMod(base + n, N), fine = y1 - y2 >= 2 * V.k, rr1 = r1 / w1, kw = .14 / rr1;
    if (T.fl[i] & 2) pWa.rect(0, y2, W, y1 - y2 + 1);
    else if (n < 24 && y1 - y2 >= 1.2 * V.k) rlVerge(pV, GD.kind, i, x1, y1, w1, r1, x2, y2, w2, r2);
    const kb = fine ? (i & 1 ? pRa : pRb) : pRm;
    rlQuad(kb, x1, y1, r1, x2, y2, r2, -1 - kw, -1);
    rlQuad(kb, x1, y1, r1, x2, y2, r2, 1, 1 + kw);
    rlQuad(pRd, x1, y1 + .5, r1, x2, y2, r2, -1, 1);
    if (fine) {
      rlQuad(pEd, x1, y1, r1, x2, y2, r2, -.965, -.925);
      rlQuad(pEd, x1, y1, r1, x2, y2, r2, .925, .965);
      if (y1 - y2 >= 4 * V.k) {
        rlQuad(pRs, x1, y1, r1, x2, y2, r2, -1 - kw, -1 - kw * .45);
        rlQuad(pRs, x1, y1, r1, x2, y2, r2, 1 + kw * .45, 1 + kw);
      }
    }
    const sf = T.sfAt[i];
    if (sf) for (const [a, b, k] of sf) rlQuad(pS[k], x1, y1, w1, x2, y2, w2, Math.max(a, -rr1 - .1), Math.min(b, rr1 + .1));
    if (fine && (i & 7) < 4 && !T.dv[i]) {
      rlQuad(pL, x1, y1, r1, x2, y2, r2, -.36, -.33);
      rlQuad(pL, x1, y1, r1, x2, y2, r2, .33, .36);
    }
    if (T.dv[i]) rlQuad(pDv, x1, y1, w1, x2, y2, w2, -.14, .14);
    if (i == RL_START || i == RL_START + 1) for (let q = 0; q < 8; q++) rlQuad((q + i) & 1 ? pW : pK, x1, y1, r1, x2, y2, r2, -1 + q / 4, -.75 + q / 4);
    const px = T.padAt[i];
    if (px != null) {
      rlQuad(i & 1 ? pPa : pPb, x1, y1, w1, x2, y2, w2, px - .22, px + .22);
      rlQuad(i & 1 ? pPb : pPa, x1, y1, w1, x2, y2, w2, px - .1, px + .1);
    }
    maxy = y2;
  }
  for (let n = D; n < D + 2; n++) E.clip[n] = maxy;
  // the ground, up to the horizon or to the top of a hill that hides it (its colour fades into the distance)
  c.fillStyle = col.g0;
  c.fillRect(-30, Math.min(hz, maxy), W + 60, H + 30);
  const fill = (p, k, a) => {
    c.fillStyle = typeof k == 'string' ? col[k] : k;
    if (a) c.globalAlpha = a;
    c.fill(p);
    if (a) c.globalAlpha = 1;
  };
  rlVergeFill(c, pV, col);
  fill(pWa, 'wat');
  fill(pRm, 'ra');
  fill(pRa, 'ra');
  fill(pRb, 'rb');
  fill(pRs, 'kd', .22);
  fill(pRd, 'da');
  fill(pS.s, 'ss', .9);
  fill(pS.p, 'sp', .7);
  fill(pS.i, 'si', .85);
  fill(pEd, 'ed', .9);
  fill(pL, 'ln');
  fill(pW, 'w');
  fill(pK, 'k');
  fill(pPa, 'pa');
  fill(pPb, 'pb');
  fill(pDv, 'edge');
  // skid marks on the road (behind a hill top: not drawn)
  rlSkid2(R, camD, frac, D);
  // the distance fades into the sky's horizon colour
  c.fillStyle = V.dist;
  c.globalAlpha = .75;
  c.fillRect(-30, hz - H * .02, W + 60, (V.ground - hz) * .12 + H * .02);
  c.globalAlpha = 1;
  // cars, the ghost, the puffs and the player by the segment they are in (u: in units of the edges above, which start frac behind)
  const at = R.at || (R.at = []);
  at.length = 0;
  const add = (it, d) => {
    const u = (d - camD) / RL_SEG + frac, n = u < 1 && u > .4 ? 1 : Math.floor(u); // just in front of the camera: drawn from the first edge
    if (n >= 1 && n < D) (at[n] = at[n] || []).push([d, it]);
  };
  for (const car of st.cars) add(car, car.d);
  add(P, P.d);
  const pz = R.pz || (R.pz = []);
  for (let j = 0; j < RL_NP; j++) if (F.life[j] > 0) add(pz[j] || (pz[j] = { puff: j }), F.d[j]);
  if (st.gh && P.lap <= st.laps) {
    const g = rlGhostAt(st.gh, st.rt - P.lap0);
    if (g) {
      R.ghost = { ghost: 1, d: RL_START * RL_SEG + (P.lap - 1) * T.L + g.d, x: g.x };
      add(R.ghost, R.ghost.d);
    }
  }
  const lapOf = d => Math.floor(d / T.L) + 1;
  // rails, divider and tunnel walls are collected and filled just before the next sprite (so a nearer one covers a farther one):
  // a rail is its post colour with a lighter bar along the top (no stripes); a tunnel is one colour with a dark rim at its mouth
  let pLa = new Path2D(), pLb = new Path2D(), pTa = new Path2D(), any = 0;
  const flush = () => {
    if (!any) return;
    fill(pLb, 'lb');
    fill(pLa, 'la');
    fill(pTa, 'la');
    pLa = new Path2D();
    pLb = new Path2D();
    pTa = new Path2D();
    any = 0;
  };
  const fogN = wx.fog ? 26 : 0;
  let meOK = 0;
  for (let n = D - 1; n >= 1; n--) {
    if (n == fogN) {
      flush();
      c.fillStyle = V.fog;
      c.globalAlpha = .85;
      c.fillRect(-30, hz - H * .1, W + 60, H * .32);
      c.globalAlpha = 1;
    }
    const i = rlMod(base + n, N), X = E.X[n], Y = E.Y[n], Wd = E.Wd[n], clip = E.clip[n], fl = T.fl[i];
    if (E.ok[n]) {
      const x1 = E.cx[n], y1 = E.cy[n], w1 = E.cw[n], r1 = E.cr[n], x2 = E.X[n + 1], y2 = E.Y[n + 1], w2 = E.Wd[n + 1], r2 = E.R[n + 1];
      if (fl & 1) {
        // a tunnel slice: everything round its far opening (and its piece of road) is wall
        flush();
        const a1 = r1 + .1 * w1, a2 = r2 + .1 * w2, t1 = w1 * 1.25, t2 = w2 * 1.25, p = new Path2D();
        p.rect(x1 - a1 - 2.2 * w1, y1 - t1 - .9 * w1, 2 * a1 + 4.4 * w1, t1 + .9 * w1);
        p.moveTo(x1 - a1, y1);
        p.lineTo(x2 - a2, y2);
        p.lineTo(x2 - a2, y2 - t2);
        p.lineTo(x2 + a2, y2 - t2);
        p.lineTo(x2 + a2, y2);
        p.lineTo(x1 + a1, y1);
        p.closePath();
        c.fillStyle = !(T.fl[rlMod(i - 1, N)] & 1) ? col.wb : col.wa;
        c.fill(p, 'evenodd');
      } else if (fl & 4) {
        // rails or walls on both sides: the post colour, a lighter bar along the top
        const a1 = r1 + .1 * w1, a2 = r2 + .1 * w2, h1 = w1 * .16, h2 = w2 * .16;
        const top = y1 - y2 >= 2 * V.k ? .45 : 1, pb = top < 1 ? pLb : pLa;
        rlFence(pb, x1 - a1, y1, h1, x2 - a2, y2, h2);
        rlFence(pb, x1 + a1, y1, h1, x2 + a2, y2, h2);
        if (top < 1) {
          rlFence(pLa, x1 - a1, y1 - h1 * .55, h1 * .45, x2 - a2, y2 - h2 * .55, h2 * .45);
          rlFence(pLa, x1 + a1, y1 - h1 * .55, h1 * .45, x2 + a2, y2 - h2 * .55, h2 * .45);
        }
        any = 1;
      }
      if (T.dv[i]) {
        // the split's divider: a low wall with a light top
        const h1 = w1 * .14, h2 = w2 * .14;
        rlFence(pLb, x1 - .14 * w1, y1, h1, x2 - .14 * w2, y2, h2);
        rlFence(pLb, x1 + .14 * w1, y1, h1, x2 + .14 * w2, y2, h2);
        rlQuad(pTa, x1, y1 - h1, w1, x2, y2 - h2, w2, -.14, .14);
        if (!T.dv[rlMod(i - 1, N)]) rlFence(pLb, x1 - .14 * w1, y1, h1, x1 + .14 * w1, y1, h1);
        any = 1;
      }
    }
    if (E.Y[n] < 0 && E.Y[n + 1] < 0) continue;
    const pr = T.pr[i], sp = T.spAt[i], ob = T.obAt[i], mv = T.mvAt[i], pk = T.pkAt[i], cs = at[n];
    if (!(pr || sp || ob || mv || pk || cs || (st.quiz && i == T.gate))) continue;
    flush();
    if (pr) {
      for (let j = 0; j < pr.length; j += 2) {
        const s = V.pr[pr[j]];
        if (!s) continue;
        // a soft contact shadow on the ground under the big things nearby
        if (s.wr >= 1 && n < 16 && Y < clip) rlShadow(c, V, X + Wd * pr[j + 1] - (R.mood ? R.mood.L[0] : 0) * Wd * .25 * s.wr, Y, s.wr * Wd * 1.1, .2);
        rlStand(c, s, X + Wd * pr[j + 1], Y, s.wr * Wd, clip);
      }
    }
    if (st.quiz && i == T.gate) rlDrawGate(R, X, Y, Wd, clip);
    const zl = lapOf((base + n) * RL_SEG + RL_SEG / 2);
    if (sp) {
      for (const k of sp) {
        if (st.taken[k] == zl) continue;
        const b = 1 + .12 * Math.sin(t * 6 + k);
        rlStand(c, V.pr.sparkle, X + Wd * T.sp[k][1], Y - Wd * .06, V.pr.sparkle.wr * Wd * b, clip);
      }
    }
    if (pk) for (const k of pk) {
      if (st.pkT[k] == zl) continue;
      const p = T.pk[k], s = V.pr[p.k == 'star' ? 'pstar' : 'bubble'];
      rlStand(c, s, X + Wd * p.x, Y - Wd * (.1 + .03 * Math.sin(t * 4 + k)), s.wr * Wd, clip, null, p.k == 'star' && !calm ? Math.sin(t * 3) * .3 : 0);
    }
    if (ob) for (const k of ob) {
      const o = T.ob[k], s = V.pr[o.k];
      if (st.knL[k] == zl) {
        // knocked over: it tumbles off the road, then is gone for this lap
        const a = st.rt - st.kn[k];
        if (a < .8) rlStand(c, s, X + Wd * (o.x + st.knS[k] * a * 1.8), Y - Wd * Math.sin(a * 4) * .25, s.wr * Wd, 1e9, null, st.knS[k] * a * 9);
      } else rlStand(c, s, X + Wd * o.x, Y, s.wr * Wd, clip);
    }
    if (mv) for (const k of mv) {
      const m = T.mv[k], s = V.pr[m.k], mx = rlMvX(m, st.rt), crit = !!RL_CRIT[m.k];
      const hop = crit && !calm ? Math.abs(Math.sin(t * 9 + k)) * Wd * .05 : 0;
      if (Y < clip) rlShadow(c, V, X + Wd * mx, Y, s.wr * Wd * .9, .2);
      rlStand(c, s, X + Wd * mx, Y - hop, s.wr * Wd, clip, null, crit ? 0 : mx * 3.2);
    }
    if (cs) {
      cs.sort((a, b) => b[0] - a[0]);
      for (const [d, car] of cs) {
        if (car === P) { rlDrawMe(R); meOK = 1; continue; }
        const f = (d - camD) / RL_SEG + frac - n, cx = X + (E.X[n + 1] - X) * f, cy = Y + (E.Y[n + 1] - Y) * f, cw = Wd + (E.Wd[n + 1] - Wd) * f;
        if (car.puff != null) {
          // a puff: grows and fades as it drifts up and out
          const j = car.puff, L = F.life[j] / F.max[j], r = F.sz[j] * (1 + (1 - L) * 1.6) * cw / RL_ROADW, py = cy - F.h[j] * cw / RL_ROADW * V.KY / V.KX, z = d - camD;
          if (py - r < clip && r > 1 && z > 450 && z < 7000) { // (gone before it fills the view; too small to matter far away)
            c.globalAlpha = Math.min(1, L * 1.6) * (F.k[j] == 0 ? .42 : .5) * Math.min(1, (z - 450) / 300);
            c.drawImage(V.puff[F.k[j]], cx + cw * F.x[j] - r, py - r, 2 * r, 2 * r);
            c.globalAlpha = 1;
          }
          continue;
        }
        if (car.ghost) { rlStand(c, rlMeC(V) || V.me, cx + cw * car.x, cy, RL_CARW * cw, clip, .45); continue; }
        // a rival (one picture here: its roll shows once it is big enough to see, its bounce always)
        const s = V.rv[car.rv.id], w = RL_CARW * cw, j = st.cars.indexOf(car), ang = rlSpinA(car, t, calm) + (w > 44 && Math.abs(F.rr[j]) > .02 ? F.rr[j] : 0), cxx = cx + cw * car.x;
        if (cy < clip) rlShadow(c, V, cxx, cy, w * 1.05, .28);
        rlStand(c, s, cxx, cy - Math.round(w * F.rb[j]), w, clip, null, ang);
        if ((car.spin > 0 || car.dizzy > 0) && cy - w * s.ar < clip) rlDizzy(R, cxx, cy - w * s.ar * 1.05, w);
      }
    }
  }
  flush();
  if (!meOK) rlDrawMe(R);
  rlFall(R);
  rlSpeedFx(R);
  c.restore();
}
// GFX-RALLY: the verge's small things for one segment (2D look): one on each side, placed by the segment's number (so they stay put
// on the land and rush past), out to about 2 road widths; kind: tuft (three blades of grass, now and then a flower), pebble, drift
// (a snow mound), slab (a pavement joint), leaf. They are small rectangles kept in B (x, y, w, h, shade 0-2; B.n of them), filled
// by rlVergeFill: plain rectangles are the cheapest thing a slow tablet can fill
function rlVerge(B, kind, i, x1, y1, w1, r1, x2, y2, w2, r2) {
  const put = (x, y, w, h, k) => { if (B.n >= 120) return; const o = B.n++ * 5; B[o] = x; B[o + 1] = y; B[o + 2] = w; B[o + 3] = h; B[o + 4] = k; };
  for (let q = 0; q < 2; q++) {
    const hsh = Math.abs(Math.sin(i * 12.9898 + q * 78.233) * 43758.5453) % 1, sd = q ? 1 : -1, f = hsh * .6;
    const y = y1 + (y2 - y1) * f, w = w1 + (w2 - w1) * f, r = r1 + (r2 - r1) * f, x = x1 + (x2 - x1) * f + w * sd * (r / w + .3 + hsh * 1.8), s = w * .05, k = i & 1;
    if (s < 1.2) continue;
    if (kind == 'tuft') {
      put(x - s, y - s * 2, s * .45, s * 2, k); put(x, y - s * 2.6, s * .45, s * 2.6, k); put(x + s * .8, y - s * 1.8, s * .45, s * 1.8, k);
      if (hsh > .8) put(x - s * .1, y - s * 3.2, s * .7, s * .7, 2);
    } else if (kind == 'pebble') put(x - s, y - s * .45, s * 2, s * .7, k);
    else if (kind == 'drift') put(x - s * 2.4, y - s * .6, s * 4.8, s * .6, k);
    else if (kind == 'slab') {
      const a = x1 + w1 * sd * (r1 / w1 + .2), b = x1 + w1 * sd * (r1 / w1 + 1.4), h = Math.max(.8, (y1 - y2) * .12);
      put(Math.min(a, b), y1 - h, Math.abs(b - a), h, k);
    } else put(x - s * 1.2, y - s * .4, s * 2.4, s * .6, hsh > .5 ? 2 : k);
  }
}
function rlVergeFill(c, B, col) {
  for (let k = 0; k < 3; k++) {
    c.fillStyle = col['v' + (k + 1)];
    for (let j = 0; j < B.n; j++) { const o = j * 5; if (B[o + 4] == k) c.fillRect(B[o], B[o + 1], B[o + 2], B[o + 3]); }
  }
}
// GFX-RALLY: the part of a sprite that has anything in it, as shares of its width and height [x0, y0, x1, y1] with a small margin,
// found once (the 3D look draws only that part: fewer pixels)
function rlBox(s) {
  if (s.bb) return s.bb;
  if (!s.c) return [0, 0, 1, 1];
  const c = s.c, W = c.width, H = c.height, d = c.getContext('2d').getImageData(0, 0, W, H).data;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return (s.bb = x1 < 0 ? [0, 0, 0, 0] : [Math.max(0, x0 - 2) / W, Math.max(0, y0 - 2) / H, Math.min(W, x1 + 3) / W, Math.min(H, y1 + 3) / H]);
}
// a soft shadow on the ground (2D look): middle x, ground y, width w, how dark (one small picture, stretched)
function rlShadow(c, V, x, y, w, a) {
  if (w < 3) return;
  c.globalAlpha = a;
  c.drawImage(V.shd, x - w / 2, y - w * .13, w, w * .22);
  c.globalAlpha = 1;
}
// the child's car as one picture (wheels, driver, body), made once its three layers are in (the 2D look draws it in one go, cheap on
// a slow tablet; it then rolls and bounces as one)
function rlMeC(V) {
  if (V.meC) return V.meC;
  if (!V.me.c || !V.meW.c || !V.drv.c) return null;
  const q = document.createElement('canvas'), g = q.getContext('2d');
  q.width = V.me.c.width;
  q.height = V.me.c.height;
  for (const s of [V.meW, V.drv, V.me]) g.drawImage(s.c, 0, 0, q.width, q.height);
  return (V.meC = { c: q, m: [q], ar: V.me.ar, w: q.width, h: q.height });
}
// the skid marks on the road (2D look), one path; behind a hill top they are not drawn
function rlSkid2(R, camD, frac, D) {
  const F = R.fx, E = R.v.e, c = R.ctx, now = R.t || 0, q = R.sq || (R.sq = new Float64Array(6));
  // a point of a mark on the screen, into q[o..o+2] (x, y, half width); false when it is not on a row drawn
  const at = (d, x, o) => {
    const u = (d - camD) / RL_SEG + frac, n = Math.floor(u), f = u - n;
    if (n < 1 || n >= D - 1 || !E.ok[n]) return false;
    const Y = E.Y[n] + (E.Y[n + 1] - E.Y[n]) * f, Wd = E.Wd[n] + (E.Wd[n + 1] - E.Wd[n]) * f;
    if (Y > E.clip[n] + 1) return false;
    q[o] = E.X[n] + (E.X[n + 1] - E.X[n]) * f + Wd * x; q[o + 1] = Y; q[o + 2] = Wd * .035;
    return true;
  };
  let p = null;
  for (let j = 0; j < RL_NS; j++) {
    if (now - F.st[j] > 7 || !at(F.s0[j], F.sx0[j], 0) || !at(F.s1[j], F.sx1[j], 3)) continue;
    p = p || new Path2D();
    p.moveTo(q[0] - q[2], q[1]); p.lineTo(q[0] + q[2], q[1]); p.lineTo(q[3] + q[5], q[4]); p.lineTo(q[3] - q[5], q[4]); p.closePath();
  }
  if (!p) return;
  c.fillStyle = R.v.col.ink;
  c.globalAlpha = .22;
  c.fill(p);
  c.globalAlpha = 1;
}
// rain or snow falling (both looks)
function rlFall(R) {
  const c = R.ctx, V = R.v, wx = R.st.W, W = V.W, H = V.H, col = V.col, calm = R.calm, t = R.t || 0;
  if (wx.fall) {
    const p = new Path2D(), nf = calm ? 40 : 90, rain = wx.fall == 'rain', k = V.k;
    for (let j = 0; j < nf; j++) {
      const [a, b] = V.fall[j], fx = rlMod(a * W + (rain ? -.08 : .03 * Math.sin(t + j)) * W * t, W), fy = rlMod(b * H + t * H * (rain ? 1.4 + a * .5 : .16 + a * .1), H);
      if (rain) { p.moveTo(fx, fy); p.lineTo(fx - 5 * k, fy + 20 * k); }
      else { p.moveTo(fx + (2 + a * 2.5) * k, fy); p.arc(fx, fy, (2 + a * 2.5) * k, 0, Math.PI * 2); }
    }
    if (rain) {
      c.strokeStyle = col.w;
      c.globalAlpha = .5;
      c.lineWidth = 2 * k;
      c.stroke(p);
    } else {
      c.fillStyle = col.w;
      c.globalAlpha = .9;
      c.fill(p);
    }
    c.globalAlpha = 1;
  }
}
// the boost gate: the sprite, then the three answers written on its boards
function rlDrawGate(R, X, Y, Wd, clip) {
  const c = R.ctx, s = R.v.pr.gate, w = s.wr * Wd, h = w * s.ar;
  rlStand(c, s, X, Y, w, clip);
  if (!s.c || w < 60 || Y - h >= clip || !R.st.q) return;
  c.fillStyle = R.v.col.ink;
  c.font = `700 ${Math.round(h * .3)}px Andika, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  R.st.q.opts.forEach((o, i) => c.fillText(String(o), X - w / 2 + w * [77, 150, 223][i] / 300, Y - h + h * 47 / 112));
}
// the player's car: centred near the bottom, spinning after a crash; GFX-RALLY: in three layers (rlMePose): the wheels on the road,
// leaning a little into turns; the driver (rlDriverPic, the hook for a future rig) and the body on their springs, rolling into the
// turn and bouncing on crests, dips, kerbs and grass; boost flames from the exhausts; then drift sparks, the shield bubble, dizzy stars
// (top: the 3D look has drawn the car, its flames and its trail; only what is over the car is drawn here)
function rlMePose(R) {
  const V = R.v, P = R.st.P, F = R.fx, t = R.t || 0, calm = R.calm, m = R.mp || (R.mp = {}), zf = F ? F.zf : 1;
  const w = RL_CARW * V.rw * zf, h = w * V.me.ar, bob = P.off && !calm ? Math.sin(t * 40) * 2 * V.k : Math.sin(t * 9) * .6 * V.k;
  m.w = w;
  m.h = h;
  m.a0 = P.s * .03 + (P.drifting ? Math.sign(P.s) * .05 : 0) + rlSpinA(P, t, calm);
  m.ab = m.a0 + (F ? F.ro : 0);
  if (Math.abs(m.ab) < .006) m.ab = 0; // (upright: drawn as a plain copy, cheap)
  m.x = V.W / 2 + P.s * w * .06 + (P.drifting ? Math.sign(P.s) * w * .04 : 0);
  m.y = V.hz + (V.ground - V.hz) * zf + bob;
  m.by = F ? F.sy * h : 0;
  RL_POSE.lean = (F ? F.ro * .9 : 0) + P.s * .05;
  RL_POSE.bob = m.by;
  RL_POSE.cheer = R.st.done && P.place <= 3 ? 1 : 0;
  m.fl = P.boost > 0 ? Math.min(1, P.boost / .3) : 0;
  m.pipes = R.rocket ? RL_PIPES.rocket : RL_PIPES.kart;
  return m;
}
// the exhausts in the car's 120 x 84 box, from its middle (share of its width, of its height)
const RL_PIPES = { kart: [-.108, .345, .108, .345], rocket: [0, .107] };
// where the driver's neck is in the car's box (share of its height from the middle): the driver turns round it
const RL_NECK = 38 / 84 - .5;
function rlDrawMe(R, top) {
  const c = R.ctx, V = R.v, P = R.st.P, s = V.me, t = R.t || 0, calm = R.calm;
  if (!s.c) return;
  const m = rlMePose(R), w = m.w, h = m.h, x = m.x, y = m.y;
  if (!top) {
    if (V.trail) rlTrail(R, x, y, w, h);
    // its shadow, the wheels, the driver, the body, the flames (one picture when the driver is the usual one)
    rlShadow(c, V, x, y - h * .03, w * 1.1, .32);
    const dp = rlDriverPic(R, RL_POSE), one = dp === V.drv && rlMeC(V);
    if (V.meW.c && !one) {
      c.save();
      c.translate(x, y - h / 2);
      c.rotate(m.a0);
      c.drawImage(V.meW.c, -w / 2, -h / 2, w, h);
      c.restore();
    }
    c.save();
    c.translate(x, Math.round(y - h / 2 + m.by));
    c.rotate(m.ab);
    if (one) c.drawImage(one.c, -w / 2, -h / 2, w, h);
    else if (dp && (dp.c || dp.it)) {
      c.save();
      c.translate(0, h * RL_NECK);
      c.rotate(RL_POSE.lean);
      if (dp.it) rlPetDraw(c, dp, w, h, -h * RL_NECK); // HERO-RALLY: the pet, its parts stamped
      else c.drawImage(dp.c, -w / 2, -h / 2 - h * RL_NECK, w, h);
      c.restore();
    }
    if (!one) c.drawImage(s.c, -w / 2, -h / 2, w, h);
    if (m.fl > 0 && V.flame.c) {
      const pp = m.pipes;
      for (let j = 0; j < pp.length; j += 2) {
        const fk = calm ? .9 : .8 + .35 * Math.abs(Math.sin(t * 37 + j * 2)), fw = w * .17 * fk * (.6 + .4 * m.fl), fh = fw * 1.5;
        c.globalAlpha = .65 + .35 * m.fl;
        c.drawImage(rlMip(V.flame, fw), w * pp[j] - fw / 2, h * pp[j + 1] - fh * .12, fw, fh);
      }
      c.globalAlpha = 1;
    }
    c.restore();
  }
  if (P.shield > 0) {
    const p = new Path2D(), a = P.shield < 2 && !calm ? .35 + .25 * Math.sin(t * 12) : .55;
    p.ellipse(x, y - h * .5 + m.by, w * .66, h * .78, 0, 0, Math.PI * 2);
    c.globalAlpha = a * .35;
    c.fillStyle = V.col.sh;
    c.fill(p);
    c.globalAlpha = a;
    c.strokeStyle = V.col.shl;
    c.lineWidth = 4 * V.k;
    c.stroke(p);
    c.globalAlpha = 1;
  }
  if (!calm && !top) rlPuffs(R, x, y, w, h);
  if (P.spin > 0 || P.dizzy > 0) rlDizzy(R, x, y - h * 1.05, w);
  if (P.drifting) {
    // review fix (v186, perf): the dots move every frame, so they go straight into the context's own path (no new Path2D a frame)
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const sx = x + (i < 3 ? -1 : 1) * w * .38 + Math.sin(t * 50 + i * 2) * w * .05, sy = y - h * .05 - Math.abs(Math.cos(t * 37 + i)) * h * .25;
      c.moveTo(sx + w * .025, sy);
      c.arc(sx, sy, w * .025, 0, Math.PI * 2);
    }
    c.fillStyle = P.dsp > 1 ? V.col.dr2 : V.col.dr1;
    c.fill();
  }
}
// GFX-RALLY: speed you can feel (both looks, over everything; none in calm mode): thin wind streaks flying out past the edges at speed,
// and while a zoom lasts, long speed lines rushing out from the middle of the view. line: the 3D look's drawing of one line
// (x0, y0, x1, y1, width, alpha), so it draws them in its own picture; else they are drawn on the 2D canvas
function rlSpeedFx(R, line) {
  const F = R.fx, V = R.v, c = R.ctx, P = R.st.P, t = R.t || 0;
  if (R.calm || !F || (F.wind <= 0 && !(P.boost > 0))) return;
  const cx = V.W / 2, cy = V.hz + (V.ground - V.hz) * .25, rr = Math.hypot(V.W, V.H) * .6;
  if (!line) c.strokeStyle = V.col.w;
  if (F.wind > 0) {
    const al = Math.min(.5, F.wind * .35), lw = 1.8 * V.k;
    if (!line) c.beginPath();
    for (let j = 0; j < RL_NW; j++) {
      const r = F.wr[j], a = F.wa[j], ca = Math.cos(a), sa = Math.sin(a);
      if (r < .4) continue;
      const r0 = r * rr, r1 = r0 + rr * (.03 + .09 * r) * (.5 + F.wind), x0 = cx + ca * r0, y0 = cy + sa * r0 * .72, x1 = cx + ca * r1, y1 = cy + sa * r1 * .72;
      if (line) line(x0, y0, x1, y1, lw, al);
      else { c.moveTo(x0, y0); c.lineTo(x1, y1); }
    }
    if (!line) { c.globalAlpha = al; c.lineWidth = lw; c.stroke(); }
  }
  if (P.boost > 0) {
    const al = .5 * Math.min(1, P.boost / .4), lw = 3 * V.k;
    if (!line) c.beginPath();
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * Math.PI * 2 + Math.sin(i * 7.3) * .15, ph = (t * 2.4 + i * .618) % 1, r0 = rr * (.5 + ph * .55), r1 = r0 + rr * (.1 + .06 * (i % 3));
      const x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0 * .7, x1 = cx + Math.cos(a) * r1, y1 = cy + Math.sin(a) * r1 * .7;
      if (line) line(x0, y0, x1, y1, lw, al);
      else { c.moveTo(x0, y0); c.lineTo(x1, y1); }
    }
    if (!line) { c.globalAlpha = al; c.lineWidth = lw; c.stroke(); }
  }
  c.globalAlpha = 1;
}

// GFX-1: little exhaust puffs from behind the car while it drives (a pool of 12 from the shared kit, one soft sprite made once;
// none in calm mode, none while the race waits). fix v194: the slow-frame throttle (E.frame) takes the real time between frames (the
// race clock stops and runs at its own pace); no new object or closure a frame (one emit object reused, a plain loop to draw).
// GFX-RALLY: put: the 3D look's drawing of one puff (x, y, radius, alpha), so they are in its own picture
function rlPuffs(R, x, y, w, h, put) {
  if (typeof JFX == 'undefined') return;
  const c = R.ctx, P = R.st.P, t = R.t || 0, dt = Math.max(0, Math.min(.1, t - (R.pf0 == null ? t : R.pf0))), E = R.ex || (R.ex = JFX.pool(12));
  const now = performance.now();
  R.pf0 = t;
  if (R.pfr != null) E.frame((now - R.pfr) / 1000);
  R.pfr = now;
  if (dt > 0 && !R.st.done && P.v > RL_VMAX * .15) {
    R.pa = (R.pa || 0) + dt * 9;
    const o = R.eo || (R.eo = {});
    o.y = y - h * .14; o.vy = h * .45; o.life = .45; o.r = w * .03;
    for (; R.pa >= 1; R.pa--) for (let sd = -1; sd <= 1; sd += 2) { o.x = x + sd * w * .22; o.vx = sd * w * .2; E.emit(o); }
  }
  E.step(dt);
  if (!E.list.length) return;
  const S = R.puffS || (R.puffS = (() => {
    const q = JFX.can(32, 32), g = q.getContext('2d');
    g.fillStyle = JFX.css('--ill-white-3');
    g.beginPath();
    g.arc(16, 16, 15, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = JFX.css('--ill-white');
    g.beginPath();
    g.arc(13, 13, 10, 0, Math.PI * 2);
    g.fill();
    return q;
  })());
  for (const q of E.list) {
    const f = q.life / q.max, r = q.r * (1 + (1 - f) * 1.8);
    if (put) { put(q.x, q.y, r, f * .5); continue; }
    c.globalAlpha = f * .5;
    c.drawImage(S, q.x - r, q.y - r, 2 * r, 2 * r);
  }
  c.globalAlpha = 1;
}
// GFX-1: a sparkle flies from the car to the sparkles chip (JFX.fly: off in calm mode)
function rlFly() {
  const cv = RL && RL.cv, V = RL && RL.v;
  if (!cv || !V || typeof JFX == 'undefined') return;
  const b = JFX.rect(cv); // fix v194: measured once per screen size
  JFX.fly(b.left + b.width / 2, b.top + b.height * (V.ground / V.H) - 30, '#rlspk', 'sparkle');
}
// G-RALLY2: the trail behind the car: pieces come out from behind the car on both sides and float up and out as they fade (fewer
// and slower in calm mode). A fixed pool (R.tr), moved by the race clock; nothing is made while racing.
const RL_TRAIL_ART = {
  sparkle: () => [RL_PROPS.sparkle.art()],
  bubble: () => [rlNest(0, 0, 40, 40, 48, 48, RL_PROPS.bubble.art())],
  star: () => [rlNest(0, 0, 40, 40, 48, 48, RL_PROPS.pstar.art())],
  rainbow: () => ['r', 'o', 'y', 'g', 'b', 'v'].map(h => ghBall(20, 20, 13, h)),
};
// (put: the 3D look's drawing of a piece, put(piece, x, y, size, alpha); else it is drawn on the 2D canvas)
function rlTrail(R, x, y, w, h, put) {
  const c = R.ctx, V = R.v, tr = R.tr, P = R.st.P, pcs = V.trail, dt = Math.max(0, Math.min(.1, (R.t || 0) - (tr.t || 0)));
  tr.t = R.t || 0;
  // new pieces: up to 18 a second at speed (8 in calm mode), only while the race runs
  if (dt > 0 && !R.st.done && P.v > RL_VMAX * .2) {
    tr.acc += dt * (R.calm ? 8 : 18) * Math.min(1, P.v / (RL_VMAX * .7));
    while (tr.acc >= 1) {
      tr.acc--;
      const i = tr.n = (tr.n + 1) % 32, side = i % 2 ? 1 : -1;
      tr.x[i] = x + side * w * .3;
      tr.y[i] = y - h * .3;
      tr.vx[i] = side * w * (.35 + (i % 5) * .1);
      tr.vy[i] = -h * (R.calm ? .3 : .45 + (i % 3) * .15);
      tr.life[i] = 1;
      tr.k[i] = (i >> 1) % pcs.length;
    }
  }
  for (let i = 0; i < 32; i++) {
    if (tr.life[i] <= 0) continue;
    tr.life[i] -= dt * 1.25;
    tr.x[i] += tr.vx[i] * dt;
    tr.y[i] += tr.vy[i] * dt;
    const sp = pcs[tr.k[i]], L = tr.life[i];
    if (L <= 0 || !sp.c) continue;
    const sz = w * (.12 + (1 - L) * .14);
    if (put) { put(tr.k[i], tr.x[i], tr.y[i], sz, Math.min(1, L * 1.4) * .9); continue; }
    c.globalAlpha = Math.min(1, L * 1.4) * .9;
    c.drawImage(rlMip(sp, sz), tr.x[i] - sz / 2, tr.y[i] - sz / 2, sz, sz);
  }
  c.globalAlpha = 1;
}

/* ---- the screens: menu (next goal, cups, single races and time trials, how to drive), garage, the race, the end cards ---- */
let RL = null; // the race on screen
const rlPic = (inner, cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" ` +
  `aria-hidden="true" focusable="false">${inner}</svg>`;
const rlCarSVG = (body, h, st, cls = '', kx) => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 120 84" aria-hidden="true" focusable="false">` +
  `${rlCarArt(body, h, st, 'you', false, kx)}</svg>`;
const rlCupSVG = (h, cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${rlCupArt(h)}</svg>`;
const rlSpkChip = (n, id = 'rlspk') => `<span class="stat rl-spk" id="${id}" aria-label="Sparkles">${ico('sparkle', 32)}<b>${n}</b></span>`;
const rlSnd = () => !!S.sound;
const rlTone = (...a) => { if (rlSnd()) tone(...a); };
const rlTiltOK = () => typeof window != 'undefined' && 'DeviceOrientationEvent' in window && (navigator.maxTouchPoints || 0) > 0;
const rlTrophyHue = b => ['', 'y', 'e', 'o'][b] || '';
const rlWho = id => (id == 'you' ? (S.name || 'You') : (RL_RIVALS.find(v => v.id === id) || {}).name || id);
const rlAnd = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
// G-RALLY2: the horns (the second garage tier): a short sound made with tone() (silent with Sound effects off)
const RL_HORN_SND = {
  beep: () => { rlTone(NOTE(76), .1, 0, 'square', .05); rlTone(NOTE(76), .14, .15, 'square', .05); },
  quack: () => { rlTone(560, .13, 0, 'sawtooth', .04, 330); rlTone(520, .16, .17, 'sawtooth', .04, 300); },
  tune: () => [72, 76, 79, 84].forEach((m, i) => rlTone(NOTE(m), .12, i * .1, 'triangle', .07)),
  choo: () => { for (const t of [0, .42]) { rlTone(NOTE(74), .34, t, 'triangle', .06); rlTone(NOTE(78), .34, t, 'triangle', .05); } },
  moo: () => { rlTone(210, .7, 0, 'sawtooth', .035, 150); rlTone(105, .7, 0, 'sine', .05, 80); },
};
const rlHorn = id => (RL_HORN_SND[id] || RL_HORN_SND.beep)();
// R-03 A5: today's twist, from the date (the same all day, another tomorrow): one open track raced the other way round, or in a
// weather; the first race of it each day pays a small bonus. A missed day loses nothing, and there is no streak.
const RL_TWX = ['rev', 'rain', 'snow', 'fog', 'dusk', 'rev'];
const RL_TW_BONUS = 25;
// the bonus for finishing today's twist: RL_TW_BONUS the first time that day (marks the save), else 0
function rlTwistPay(r, twist) {
  if (!twist || !twist.key || r.tw === twist.key) return 0;
  r.tw = twist.key;
  return RL_TW_BONUS;
}
function rlTwist(key = today(), r = rlPeek()) {
  const h = rlHash('rally' + key), open = RL_ORDER.filter(id => rlTrackOpen(id, r)), base = open[h % open.length], pl = rlPl(RL_TRK[base].place);
  let k = RL_TWX[(h >>> 8) % RL_TWX.length];
  if (k == 'dusk' && pl.night) k = 'fog';
  const rev = k == 'rev', name = RL_TRK[base].name;
  const label = rev ? `${name}, the other way round` : `${name} ${{ rain: 'in the rain', snow: 'in the snow', fog: 'in the fog', dusk: 'at sunset' }[k]}`;
  return { key, base, tid: rev ? base + 'm' : base, wx: rev ? pl.wx[0] : k, rev, label, done: r.tw === key };
}
// HERO-RALLY: a child who has not raced yet never starts in rain, snow or fog: the twist is then the same track at sunset (or, in
// the night city, as it is), and a single race keeps its place's usual weather (rlRace)
function rlTwistKid(key = today(), r = rlPeek()) {
  const t = rlTwist(key, r);
  if (rlNum(r.races, 0, 1e7) > 0 || !RL_WX[t.wx] || !(RL_WX[t.wx].fall || RL_WX[t.wx].fog)) return t;
  const pl = rlPl(RL_TRK[t.base].place), name = RL_TRK[t.base].name;
  return Object.assign({}, t, pl.night ? { wx: pl.wx[0], label: name } : { wx: 'dusk', label: `${name} at sunset` });
}
// a track's own road as a small picture: its bends, from above (the heading turns with each segment's curve), fitted in 100 x 64
const RL_MAPS = {};
function rlRoadMap(id) {
  if (RL_MAPS[id]) return RL_MAPS[id];
  const T = rlTrack(id), n = T.n, st = Math.max(1, Math.floor(n / 90)), pts = [];
  let x = 0, y = 0, a = -Math.PI / 2, x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (let i = 0; i < n; i++) {
    a += T.cv[i] * .011;
    x += Math.cos(a); y += Math.sin(a);
    if (i % st == 0) { pts.push([x, y]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const k = Math.min(80 / Math.max(1, x1 - x0), 46 / Math.max(1, y1 - y0)), ox = 50 - (x0 + x1) / 2 * k, oy = 32 - (y0 + y1) / 2 * k;
  const d = 'M' + pts.map(([px, py]) => gh1(ox + px * k) + ' ' + gh1(oy + py * k)).join('L'), [sx, sy] = pts[0], pl = T.pl;
  return (RL_MAPS[id] = `<svg class="art" viewBox="0 0 100 64" aria-hidden="true" focusable="false">` + ghR(0, 0, 100, 64, 0, pl.grass[0]) + ghE(22, 54, 30, 12, pl.grass[1], .5) + ghE(80, 8, 26, 10, pl.grass[1], .5) +
    ghL(d, 'k', 9.5, .16).replace('/>', ' transform="translate(1 2)"/>') + ghL(d, pl.rumble[0], 8.6) + ghL(d, 'w', 8.6).replace('/>', ' stroke-dasharray="4 4"/>') + ghL(d, pl.road[0], 6) +
    ghL(d, pl.lane, .9, .8).replace('/>', ' stroke-dasharray="3 4"/>') + ghC(gh1(ox + sx * k), gh1(oy + sy * k), 4.6, 'w') + ghC(gh1(ox + sx * k), gh1(oy + sy * k), 2.8, 'r') + '</svg>');
}
// R-03 A1: music while racing: a short calm loop for each place, made of soft notes with tone() (the same way as Sky Hop and Snack
// Stand); only with Sound effects and Music on, never in Calm mode; it waits while the race waits (paused, hidden, finished) and
// goes quiet under the voice (the shared duck of every sound). Notes are MIDI numbers (0 a rest): [melody, bass, step in s].
const RL_TUNE = {
  meadow: [[72, 76, 79, 76, 74, 0, 72, 0, 76, 79, 81, 79, 76, 0, 74, 0], [48, 53, 55, 53], .26],
  beach: [[74, 0, 79, 81, 79, 76, 74, 0, 71, 74, 76, 0, 74, 71, 69, 0], [50, 55, 57, 55], .28],
  snow: [[76, 79, 84, 0, 83, 79, 76, 0, 74, 76, 79, 0, 76, 74, 72, 0], [52, 47, 45, 47], .3],
  city: [[69, 0, 72, 74, 76, 0, 74, 72, 69, 0, 67, 69, 72, 0, 74, 0], [45, 41, 43, 45], .24],
  woods: [[67, 72, 0, 72, 74, 76, 74, 72, 0, 69, 71, 72, 74, 0, 72, 0], [48, 43, 45, 43], .28],
};
const rlMusicOn = R => !!(R && S.sound && S.music && !S.calm && !R.paused && !GH.held && !document.hidden && !R.st.done);
function rlMusic(R) {
  const a = typeof AC != 'undefined' && AC;
  if (!rlMusicOn(R) || !a || a.state != 'running') { R.mb = 0; return; }
  const [mel, bass, step] = RL_TUNE[R.st.T.pl.id] || RL_TUNE.meadow;
  if (!R.mb || R.mb < a.currentTime) R.mb = a.currentTime + .05;
  while (R.mb < a.currentTime + .15) {
    const i = R.mi = ((R.mi || 0) + 1) % 64, n = mel[i % 16], t = R.mb - a.currentTime;
    if (n) tone(NOTE(n + (i >= 32 && i % 4 == 2 ? 12 : 0)), step * 1.5, t, 'triangle', .024);
    if (i % 4 == 0) tone(NOTE(bass[(i >> 2) % 4]), step * 3.6, t, 'sine', .035);
    R.mb += step;
  }
}
// the one next goal on the menu
function rlGoal(r) {
  if (r.cup) {
    const c = RL_CUPS.find(x => x.id === r.cup.id);
    return `Finish the ${c.name}: race ${r.cup.i + 1} of 3 is next.`;
  }
  const open = RL_CUPS.map((c, i) => rlCupOpen(i, r)), last = (a, b) => { let k = -1; for (let i = a; i < b; i++) if (open[i]) k = i; return k; };
  // the first season and the Maple Cup: a trophy in the last open cup opens the next one
  const k = last(0, RL_M0);
  if (k < RL_M0 - 1 && !rlWon(r, RL_CUPS[k])) return `Win a trophy in the ${RL_CUPS[k].name} to open the ${RL_CUPS[k + 1].name}.`;
  // G-RALLY2: the mirror cups open with a trophy in each of the first four cups, then follow one another
  if (!open[RL_M0]) {
    const miss = RL_CUPS.slice(0, 4).filter(c => !rlWon(r, c)).map(c => c.name);
    return `Win a trophy in the ${rlAnd(miss)} to open the mirror cups: every track the other way round!`;
  }
  const m = last(RL_M0, RL_CUPS.length);
  if (m < RL_CUPS.length - 1 && !rlWon(r, RL_CUPS[m])) return `Win a trophy in the ${RL_CUPS[m].name} to open the ${RL_CUPS[m + 1].name}.`;
  if (!rlT2Open(r)) return `Race the whole ${RL_CUPS[RL_M0].name} to open new things in the garage.`;
  const g = RL_CUPS.findIndex((c, i) => open[i] && rlNum(rlCupRec(r, c.id).best, 0, 4) != 1);
  if (g >= 0) return `Win the gold trophy in the ${RL_CUPS[g].name}.`;
  const up = RL_UPG.map(u => [u, rlUpNext(u[0], r)]).find(([, nx]) => nx && rlTrophies(r) >= nx.need);
  if (up) return r.spk >= up[1].cost ? `Get ${up[0][1]} level ${up[1].lv} in the garage.` : `Collect ${up[1].cost - r.spk} more sparkles for ${up[0][1]} level ${up[1].lv}.`;
  const tt = RL_ALL.find(id => !r.ghost[id] && rlTrackOpen(id, r));
  if (tt) return `Race a time trial on ${RL_TRK[tt].name} to make your ghost.`;
  const ids = RL_ALL.filter(id => r.ghost[id]), id = ids[r.races % ids.length];
  return `Beat your ghost on ${RL_TRK[id].name}: best lap ${rlTime(r.ghost[id].ms)}.`;
}
function rlMenu(place) {
  const r = rlS();
  if (place && RL_PLACES.some(p => p.id === place)) r.place = place;
  let pl = rlPl(r.place);
  const tracksOpen = p => rlPlaceTracks(p.id).some(t => rlTrackOpen(t.id, r));
  if (!tracksOpen(pl)) pl = RL_PLACES[0];
  const stars = rlStarsAll(r), mode = rlMode(r), tw = rlTwistKid(today(), r), twT = RL_TRK[tw.tid];
  // HERO-RALLY: the one big Play button is the cup to race next: the cup being raced, else the first open cup without a trophy,
  // else the first open one without the gold trophy, else the first cup
  const opens = RL_CUPS.map((c, i) => rlCupOpen(i, r));
  let nextI = r.cup ? RL_CUPS.findIndex(c => c.id === r.cup.id) : RL_CUPS.findIndex((c, i) => opens[i] && !rlWon(r, c));
  if (nextI < 0) nextI = RL_CUPS.findIndex((c, i) => opens[i] && rlNum(rlCupRec(r, c.id).best, 0, 4) != 1);
  if (nextI < 0) nextI = 0;
  // HERO-RALLY: a cup on the map is a picture card (its first track's place, its trophy, three pips for its races) with its champion's
  // face on the corner (rlChampCard); the words that were on the card and are not shown any more are its spoken name
  const csub = (c, i) => {
    const open = rlCupOpen(i, r), rec = rlCupRec(r, c.id), b = rlNum(rec.best, 0, 4), run = r.cup && r.cup.id === c.id ? r.cup : null;
    return !open ? (i == RL_M0 ? 'Win a trophy in the first four cups to open' : `Win a trophy in the ${esc(RL_CUPS[i - 1].name)} to open`) :
      run ? `Go on: race ${run.i + 1} of 3` : b >= 1 && b <= 3 ? `${RL_TROPHY[b]} trophy` : rec.runs ? 'Raced, no trophy yet' : 'Not raced yet';
  };
  const ccard = (c, i) => {
    const open = rlCupOpen(i, r), rec = rlCupRec(r, c.id), b = rlNum(rec.best, 0, 4), run = r.cup && r.cup.id === c.id ? r.cup : null, sub = csub(c, i);
    const p0 = rlPl(RL_TRK[c.races[0][0]].place), names = c.races.map(([t]) => esc(RL_TRK[t].name.replace(/^Mirror /, ''))).join(', ');
    return `<div class="rl-cw${i == nextI ? ' cur' : ''}"><button class="rl-cup${open ? '' : ' lock'}${b >= 1 && b <= 3 ? ' won' : ''}${c.mirror ? ' mir' : ''}" data-cup="${i}" data-ok="${open ? 1 : 0}" ` +
      `aria-label="${esc(c.name)}: ${names}. ${sub}">` +
      `<span class="rl-cpic" style="--gh-a:var(--sc-${p0.sky[0]});--gh-b:var(--sc-${p0.sky[1]})">${rlPic(RL_ART.place(p0.id), c.mirror ? 'rl-flip' : '')}` +
      `<span class="rl-ctro">${rlCupSVG(rlTrophyHue(b) || c.hue)}</span>${open ? '' : `<span class="rl-plock">${ico('lock', 28)}</span>`}` +
      `<span class="rl-cpip" aria-hidden="true">${c.races.map((_, k) => `<i class="${run ? (k < run.i ? 'on' : k == run.i ? 'now' : '') : rec.runs ? 'on' : ''}"></i>`).join('')}</span></span>` +
      `<span class="rl-ci"><b>${esc(c.name)}</b><span class="rl-cs">${sub}</span></span></button>${i < RL_CHAMP.length ? rlChampCard(i, r) : ''}</div>`;
  };
  const pcard = p => {
    const open = tracksOpen(p), list = rlPlaceTracks(p.id), got = list.reduce((a, t) => a + (r.stars[t.id] || 0), 0);
    return `<button class="rl-place${p.id === pl.id ? ' on' : ''}${open ? '' : ' lock'}" data-pl="${p.id}" aria-pressed="${p.id === pl.id}">` +
      `<span class="rl-ppic" style="--gh-a:var(--sc-${p.sky[0]});--gh-b:var(--sc-${p.sky[1]})">${rlPic(RL_ART.place(p.id))}` +
      `${open ? '' : `<span class="rl-plock">${ico('lock', 22)}</span>`}</span><span class="rl-pname">${esc(p.name)}</span>` +
      `<span class="rl-psub">${ico('star', 18)}${open ? `<b>${got}</b> of ${list.length * 3}` : 'Opens with a cup'}</span></button>`;
  };
  const tcard = t => {
    const ok = rlTrackOpen(t.id, r), best = r.best[t.id], lap = r.lap[t.id];
    return `<div class="rl-trow"><button class="rl-trk${ok ? '' : ' lock'}${t.mirror ? ' mir' : ''}" data-trk="${t.id}" data-ok="${ok ? 1 : 0}">` +
      `<span class="rl-tpic">${rlRoadMap(t.id)}` +
      `<span class="rl-tn">${t.mirror ? ico('replay', 20) : t.i + 1}</span></span>` +
      `<span class="rl-ti"><b>${esc(t.name)}</b><span>${ok ? (best ? 'Best time ' + rlTime(best) : t.laps + ' laps' + (t.mirror ? ', the other way round' : '')) :
        `Opens with the ${esc(RL_CUPS[t.cup].name)}`}</span>` +
      (ok ? UI.stars(r.stars[t.id] || 0, 3, 22) : '') + `</span><span class="rl-go" aria-hidden="true">${ico(ok ? 'play' : 'lock')}</span></button>` +
      (ok ? `<button class="rl-tt" data-tt="${t.id}" aria-label="Time trial on ${esc(t.name)}">${ico('timer', 24)}<span>${lap ? rlTime(lap) : 'Time trial'}</span></button>` : '') + '</div>';
  };
  const how = (mode == 'pro' ? [['bolt', 'Hold Go to go faster. Let go in tight bends!'],
    ['rotate', 'Hold a turn all through a bend to drift. Let go for a zoom!']] : [['arrow-right', 'Tap the big arrows, or the sides of the road, to steer.']])
    .concat(rlDriftOpen(r) ? [['rotate', 'Hold Drift in a bend to slide round. Let go to zoom!']] : [])
    .concat([['warning', 'Rails, cones, rolling things and animals make you spin. Off the road is slow.'],
      ['star', 'Grab a boost star to zoom, or a bubble to keep you safe from one bump.'], ['play', 'Drive over the orange pads to zoom.'],
      ['trophy', 'A cup is 3 races. Points for every place, a trophy at the end.'], ['timer', 'Time trial: race your ghost, your own best lap.'],
      ['replay', 'Mirror cups: every track the other way round.'], ['sparkle', 'Collect sparkles. Spend them on paint, stickers, upgrades and more.']]);
  const mOpen = rlCupOpen(RL_M0, r), nc = RL_CUPS[nextI], np = rlPl(RL_TRK[nc.races[r.cup && r.cup.id === nc.id ? r.cup.i : 0][0]].place);
  const kx = rlMyKx(r), car = part => `<svg class="art rl-hk-${part}" viewBox="0 0 120 84" aria-hidden="true" focusable="false">${rlCarArt(r.body, r.paint, r.stk, 'you', false, kx, part)}</svg>`;
  view(`${GH.top('rally')}<div class="scroll rl-menu">
  <section class="rl-hero" style="--gh-a:var(--sc-${np.sky[0]});--gh-b:var(--sc-${np.sky[1]})"><div class="rl-hscene">${rlPic(RL_ART.place(np.id))}
   <div class="rl-hcar" id="rlhcar">${car('w')}${car('h')}<canvas class="rl-hpet" id="rlhpet" width="2" height="2" aria-hidden="true"></canvas>${car('b')}</div></div>
   <div class="rl-hinfo"><div class="rl-hls">
   <p class="rl-hl">${ico('trophy', 22)}<b>${rlTrophies(r)}</b> of ${RL_CUPS.length} trophies</p><p class="rl-hl">${ico('star', 22)}<b>${stars}</b> of ${RL_ALL.length * 3} stars</p>
   <p class="rl-hl">${ico('sparkle', 22)}<b>${r.spk}</b> sparkles</p></div>
   <button class="btn primary lg wide rl-play" id="rlplay">${ico('play', 40)}<span><b>${esc(nc.name)}</b><small>${csub(nc, nextI)}</small></span></button>
   <p class="rl-goal" id="rlgoal"><span class="rl-hi">${ico('target', 22)}</span><span><b>Next goal:</b> ${esc(rlGoal(r))}</span></p>
   ${UI.btn('Garage', { icon: 'palette', id: 'rlgar', wide: true })}</div></section>
  <h2 class="rl-h">Cups</h2><div class="rl-map">${RL_CUPS.slice(0, RL_M0).map((c, i) => ccard(c, i)).join('')}</div>
  <h2 class="rl-h">Mirror cups</h2><p class="rl-note" id="rlmnote">${mOpen ? 'Every track the other way round: the bends and hills turn the other way.' :
    'Every track the other way round! They open when the Sprout, Wave, Frost and Star Cups each have a trophy.'}</p>
  <div class="rl-map mir">${RL_CUPS.slice(RL_M0).map((c, j) => ccard(c, RL_M0 + j)).join('')}</div>
  <button class="rl-tw" id="rltwist" data-tw="${tw.tid}"><span class="rl-ppic" style="--gh-a:var(--sc-${rlPl(twT.place).sky[0]});--gh-b:var(--sc-${rlPl(twT.place).sky[1]})">` +
    `${rlPic(RL_ART.place(twT.place))}</span><span class="rl-ci"><b>Today's twist</b><span>${esc(tw.label)}</span>` +
    `<span class="rl-cs">${tw.done ? 'Done today. Race it again any time!' : `+${RL_TW_BONUS} sparkles the first time today`}</span></span>` +
    `<span class="rl-go" aria-hidden="true">${ico('play')}</span></button>
  <p class="rl-goal rl-save" id="rlsave"><span class="rl-hi">${ico('sparkle', 22)}</span><span>${esc(rlSaveLine(r))}</span></p>
  <h2 class="rl-h">Single races</h2><div class="rl-places">${RL_PLACES.map(pcard).join('')}</div>
  <h3 class="rl-h3">${esc(pl.name)}</h3><div class="rl-trks">${rlPlaceTracks(pl.id).map(tcard).join('')}</div>
  <h2 class="rl-h">Your rivals</h2><div class="rl-rivals">${RL_RIVALS.map(v => `<div class="rl-rv"><svg class="art" viewBox="0 0 50 54" aria-hidden="true" focusable="false">` +
    `${rlFace(v.id, 25, 30, 1.2)}</svg><b>${esc(v.name)}</b><span>${esc(v.kind)}</span></div>`).join('')}</div>
  <section class="rl-opts"><h2 class="rl-h">How to drive</h2>
   <div class="rl-mode">${UI.seg([['easy', 'Easy'], ['pro', 'Pro']], mode, { id: 'rlmode', label: 'Driving' })}
   <p>${mode == 'pro' ? 'Pro: hold Go to speed up, drift through bends; bumps cost more time and the animals race hard.' : 'Easy: the car drives by itself. You steer.'}</p></div>
   <ul class="rl-how">${how.map(([i, t]) => `<li><span class="rl-hi">${ico(i, 22)}</span><span>${esc(t)}</span></li>`).join('')}</ul>
   ${UI.sw('Boost gates: drive through the right answer to zoom', rlGatesOn(), 'rlquiz')}
   ${rlTiltOK() ? UI.sw('Steer by tilting the tablet', r.tilt, 'rltilt') : ''}
   ${UI.sw('3D look (off: the flat look, for slow tablets)', S.rlGl !== false, 'rl3d')}</section></div>`);
  GH.wire({ back: () => gameRoom() });
  const again = () => { const y = $('.scroll').scrollTop; rlMenu(); $('.scroll').scrollTop = y; };
  const gt = () => {
    if (ptLeft() > 0) return true;
    SFX.wrong();
    fbSay(ptWhyNot(), 'warn long', 3000);
    return false;
  };
  $('#rlgar').onclick = () => { SFX.whoosh(); rlGarage(); };
  if ($('#rlplay')) $('#rlplay').onclick = () => {
    if (!gt()) return;
    SFX.whoosh();
    rlCupGo(nextI);
  };
  try { rlHeroPet(r); } catch (e) {}
  $('#rltwist').onclick = () => {
    if (!gt()) return;
    SFX.whoosh();
    rlRace(tw.tid, { twist: tw });
  };
  $$('[data-cup]').forEach(b => b.onclick = () => {
    const i = +b.dataset.cup, c = RL_CUPS[i];
    if (!rlCupOpen(i, r)) {
      SFX.wrong();
      fb(i == RL_M0 ? 'Win a trophy in the Sprout, Wave, Frost and Star Cups to open the mirror cups!' :
        `Win a trophy in the ${RL_CUPS[i - 1].name} to open the ${c.name}!`, 'warn long', 2800);
      return;
    }
    if (!gt()) return;
    SFX.whoosh();
    rlCupGo(i);
  });
  $$('[data-champ]').forEach(b => b.onclick = () => {
    const i = +b.dataset.champ;
    if (!rlChampOpen(i, r)) {
      SFX.wrong();
      fb(`Race the whole ${RL_CUPS[i].name} to meet its champion!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    rlChampMenu(i);
  });
  // G-MOVES: the Drift card, once
  if (rlDriftOpen(r) && !r.mv) GH.moveNew({ name: 'Drift', icon: 'rotate', line: 'Hold Drift in a bend to slide round. Let go to zoom!', done: () => { r.mv = 1; save(); } });
  $$('[data-pl]').forEach(b => b.onclick = () => {
    const p = rlPl(b.dataset.pl);
    if (!tracksOpen(p)) {
      SFX.wrong();
      fb(`${p.name} opens with a cup. Race the cups to open it!`, 'warn long', 2600);
      return;
    }
    SFX.pop(2);
    r.place = p.id;
    save();
    again();
  });
  $$('[data-trk]').forEach(b => b.onclick = () => {
    const t = RL_TRK[b.dataset.trk];
    if (!rlTrackOpen(t.id, r)) {
      SFX.wrong();
      fb(`${t.name} opens with the ${RL_CUPS[t.cup].name}!`, 'warn long', 2600);
      return;
    }
    if (!gt()) return;
    SFX.whoosh();
    rlRace(t.id);
  });
  $$('[data-tt]').forEach(b => b.onclick = () => {
    if (!gt()) return;
    SFX.whoosh();
    rlRace(b.dataset.tt, { trial: true });
  });
  UI.segOn($('#rlmode'), v => { r.mode = v; save(); again(); });
  $('#rl3d').onchange = e => { S.rlGl = e.target.checked; RL_GLOFF = false; save(); }; // GL-02 (on again: 3D again, even after it was too slow)
  $('#rlquiz').onchange = e => { r.gates = e.target.checked ? 'on' : 'off'; save(); }; // G-FEEL2: the choice (rlGatesOn, 80-grown.js)
  if ($('#rltilt')) $('#rltilt').onchange = e => {
    r.tilt = e.target.checked;
    save();
    // some tablets ask before they share the tilt
    if (r.tilt && window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().catch(() => {});
  };
}
// G-MOVES: a finger still on Drift (or an arrow) when the end card opens must not press the card's buttons when it lifts: since the
// v186 review fix GH.end does that for every game's card (its own guard here, rlGuard, was the same lines and is gone)
// G-MOVES: a cup's champion race on the menu (the champion's face; a crown once beaten; a lock until the cup was raced to the end)
function rlChampCard(i, r) {
  const c = RL_CUPS[i], rv = RL_RIVALS.find(v => v.id === RL_CHAMP[i][0]), ok = rlChampOpen(i, r), rec = rlChampRec(i, r);
  return `<button class="rl-champ${ok ? '' : ' lock'}${rec.w ? ' won' : ''}" data-champ="${i}" data-ok="${ok ? 1 : 0}" ` + // its own class: not a cup
    `aria-label="${esc(c.name)} champion: ${esc(rv.name)}. ${esc(RL_TRK[c.races[2][0]].name)}, one to one. ` +
    `${!ok ? `Race the whole ${esc(c.name)} first` : rec.w ? 'You beat the champion!' : 'Not beaten yet'}">` +
    `${GH.faceSVG(RL_CHAMP[i][1], 'helmet', 'y')}<span class="rl-chi" aria-hidden="true">${ico(!ok ? 'lock' : rec.w ? 'crown' : 'play', 18)}</span></button>`;
}
function rlChampMenu(i) {
  const c = RL_CUPS[i], rv = RL_RIVALS.find(v => v.id === RL_CHAMP[i][0]), rec = rlChampRec(i, rlS());
  GH.boss({ id: 'rally', key: `${c.name} champion`, name: rv.name, kind: RL_CHAMP[i][1], hat: 'helmet', hue: 'y', line: 'I am the champion! Race me!',
    goal: `Finish before ${rv.name} on ${RL_TRK[c.races[2][0]].name}.`, prize: `Win: plus ${RL_CHAMP_PAY[0]} sparkles the first time and a crown.`,
    won: !!rec.w, tries: rlNum(rec.n, 0, 999), easier: `${rv.name} drives a little slower each time you try.`, go: `Race ${rv.name}!`,
    start: () => rlRace(c.races[2][0], { champ: i }), back: () => rlMenu() });
}
// the end of a champion race: first place wins (sparkles, more the first time, and a crown); second costs nothing and makes the
// champion a little slower next time; quitting or game time running out counts as a race not won
function rlChampDone(st, won) {
  const r = rlS(), id = RL_CUPS[st.champ.i].id, rec = (r.bs[id] = r.bs[id] || { n: 0, w: 0 }), first = won && !rec.w;
  if (won) rec.w++;
  else rec.n = Math.min(999, rec.n + 1);
  st.champRec = 1;
  return won ? RL_CHAMP_PAY[first ? 0 : 1] : 0;
}
function rlChampEnd() {
  const st = RL.st, P = st.P, r = rlS(), i = st.champ.i, c = RL_CUPS[i], rv = RL_RIVALS.find(v => v.id === RL_CHAMP[i][0]), won = P.place == 1;
  const first = won && !rlChampRec(i, r).w, bonus = rlChampDone(st, won), pay = P.spk + bonus;
  r.spk += pay;
  r.races++;
  save();
  rlStop();
  gtStop();
  const lines = won ? [['crown', first ? `A crown for the ${esc(c.name)}! Plus ${bonus} sparkles.` : 'You beat the champion again!']] :
    [['heart', `${esc(rv.name)} won this time. Nothing is lost!`], ['go', `${esc(rv.name)} will drive a little slower next time.`]];
  if (st.drifts) lines.push(['rotate', `${st.drifts} drift ${st.drifts == 1 ? 'zoom' : 'zooms'}!`]);
  const time = ptLeft() > 0;
  const o = GH.end('rally', { win: won, title: won ? `You beat ${rv.name}!` : `${rv.name} won this time`, pic: `<div class="rl-epic">${GH.faceSVG(RL_CHAMP[i][1], 'helmet', 'y')}</div>`,
    stats: [[rlOrd(P.place), 'place', 'trophy'], [rlTime(Math.round(P.time * 1000)), 'your time', 'timer'], ['+' + pay, 'sparkles', 'sparkle']], lines,
    btns: time ? NAV.end3({ again: 'rlagain', home: 'rlmenu' }) : NAV.end3({ next: 'rllearn', home: 'rlmenu' }) });
  if (S.voice) say(won ? `You beat ${rv.name}! Well done, ${S.name}!` : `${rv.name} won this time. Try again!`);
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#rlagain')) o.querySelector('#rlagain').onclick = () => go(() => rlRace(c.races[2][0], { champ: i }));
  if (o.querySelector('#rllearn')) o.querySelector('#rllearn').onclick = () => go(() => learnHub());
  o.querySelector('#rlmenu').onclick = () => go(() => home());
}
// start or go on with a cup: its next race
function rlCupGo(i) {
  const r = rlS(), c = RL_CUPS[i];
  if (!r.cup || r.cup.id !== c.id) {
    const pts = { you: 0 };
    for (const v of RL_RIVALS) pts[v.id] = 0;
    r.cup = { id: c.id, i: 0, pts };
    save();
  }
  rlRace(c.races[r.cup.i][0], { cup: c });
}

/* ---- the garage: try a paint, sticker or car shape on the car; buy it, or an upgrade, with sparkles (prices shown).
   G-RALLY2: a second tier below (body kits, wheels, horns, trails), every price shown, opened by finishing a mirror cup ---- */
const RL_T2NAME = { kit: 'Body kits', whl: 'Wheels', horn: 'Horns', trail: 'Trails' };
function rlGarage(sel) {
  const r = rlS(), stars = rlStarsAll(r), tro = rlTrophies(r), t2 = rlT2Open(r);
  sel = sel || null;
  const look = { body: r.body, paint: r.paint, stk: r.stk, kit: r.kit, whl: r.whl };
  let bar = '';
  if (sel) {
    let name, cost;
    if (sel.k == 'upg') {
      const u = RL_UPG.find(x => x[0] === sel.id), nx = rlUpNext(sel.id, r);
      name = `${u[1]} level ${nx.lv}`;
      cost = nx.cost;
    } else {
      const it = RL_SHOP[sel.k][0].find(x => x[0] === sel.id);
      look[RL_SHOP[sel.k][2]] = sel.id;
      name = it[1];
      cost = it[2];
    }
    const left = r.spk - cost;
    bar = `<div class="rl-buy"><p><b>${esc(name)}</b> for ${ico('sparkle', 22)}<b>${cost}</b></p><p>${left >= 0 ? `You will have ${left} sparkles left.` :
      `You need ${-left} more sparkles. Collect them on the track!`}</p><div class="rl-bacts">` +
      UI.btn('Buy', { kind: 'primary', size: 'lg', icon: 'check', id: 'rlbuy', off: left < 0 }) + UI.btn('Not now', { icon: 'close', id: 'rlno' }) + '</div></div>';
  }
  const tile = (k, id, label, pic, own, on, price, need, needIc = 'star') => `<button class="rl-item${on ? ' on' : ''}${own ? '' : ' new'}" data-k="${k}" data-id="${id}" ` +
    `aria-pressed="${on}"><span class="rl-ipic">${pic}</span><span class="rl-iname">${esc(label)}</span><span class="rl-iprice">` +
    (on ? ico('check', 18) + 'On' : own ? 'Yours' : need != null ? ico('lock', 18) + need + ' ' + ico(needIc, 18) : ico('sparkle', 18) + price) + '</span></button>';
  const swatch = h => `<svg class="art" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${ghBall(20, 20, 15, h)}</svg>`;
  const stk = id => `<svg class="art" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${id ? rlStk(id, 20, 20, 15) : ghC(20, 20, 14, 'e1') +
    ghL('M13 13L27 27', 'e3', 3)}</svg>`;
  const upTile = ([id, name, what, icon, lv]) => {
    const nx = rlUpNext(id, r), have = r.upg[id];
    return `<button class="rl-item rl-up" data-k="upg" data-id="${id}"><span class="rl-ipic rl-upic">${ico(icon, 36)}</span>` +
      `<span class="rl-iname">${esc(name)}</span><span class="rl-pips" aria-label="Level ${have} of ${lv.length}">${lv.map((x, i) => `<i class="${i < have ? 'on' : ''}"></i>`).join('')}</span>` +
      `<span class="rl-iprice">${!nx ? ico('check', 18) + 'Top level' : tro < nx.need ? ico('lock', 18) + nx.need + ' ' + ico('trophy', 18) : ico('sparkle', 18) + nx.cost}</span>` +
      `<span class="rl-iwhat">${esc(what)}</span></button>`;
  };
  // the second tier's pictures: the car with the kit or the wheels, a horn, three pieces of a trail
  const pic2 = (kind, id) => {
    if (kind == 'kit') return rlCarSVG(r.body, r.paint, '', '', Object.assign(rlMyKx(r), { kit: id }));
    if (kind == 'whl') return `<svg class="art" viewBox="0 0 64 52" aria-hidden="true" focusable="false">${ghShad(32, 50, 28, 2.4, .16)}` +
      `${rlWheel(5, 12, 22, 36, false, id)}${rlWheel(37, 12, 22, 36, false, id)}</svg>`;
    if (kind == 'horn') return `<svg class="art" viewBox="0 0 64 48" aria-hidden="true" focusable="false">${ghBall(14, 24, 11, 'r')}` +
      ghP('M22 20L52 8V40L22 28Z', 'y2') + ghP('M22 20L50 9.4V24L22 24Z', 'y') + ghE(52, 24, 5, 16, 'y2') +
      (id == 'beep' ? '' : ghL('M57 14Q62 24 57 34', 'e3', 2.4)) + '</svg>';
    if (!id) return stk('');
    const a = RL_TRAIL_ART[id]();
    return `<svg class="art" viewBox="0 0 64 48" aria-hidden="true" focusable="false">${[0, 1, 2].map(i =>
      rlNest(4 + i * 18, 26 - i * 10, 20 - i * 3, 20 - i * 3, 40, 40, a[i % a.length])).join('')}</svg>`;
  };
  const tile2 = kind => {
    const [list, ownK, cur] = RL_SHOP[kind];
    return list.map(([id, n, c]) => {
      const own = !c || !!r[ownK][id], on = r[cur] === id && !sel;
      return `<button class="rl-item${on ? ' on' : ''}${own ? '' : ' new'}${t2 || own ? '' : ' lock'}" data-k="${kind}" data-id="${id}" aria-pressed="${on}">` +
        `<span class="rl-ipic">${pic2(kind, id)}</span><span class="rl-iname">${esc(n)}</span><span class="rl-iprice">` +
        (on ? ico('check', 18) + 'On' : own ? 'Yours' : (t2 ? '' : ico('lock', 18)) + ico('sparkle', 18) + c) + '</span></button>';
    }).join('');
  };
  view(`${GH.top('rally', { sub: 'Garage', chips: rlSpkChip(r.spk) })}<div class="scroll rl-gar">
  <section class="rl-gcar" style="--gh-a:var(--sc-sky-1);--gh-b:var(--sc-sky)">${rlCarSVG(look.body, look.paint, look.stk, 'rl-big', rlMyKx(r, look))}${bar}</section>
  <h2 class="rl-h">Upgrades</h2><div class="rl-items rl-ups">${RL_UPG.map(upTile).join('')}</div>
  <p class="rl-note">Upgrades open with trophies from the cups and make the car easier to drive.</p>
  <h2 class="rl-h">Cars</h2><div class="rl-items">${RL_BODIES.map(([id, n, need]) => tile('body', id, n, rlCarSVG(id, r.paint, ''),
    stars >= need, r.body === id, 0, stars >= need ? null : need)).join('')}</div>
  <p class="rl-note">New car shapes open with stars from racing. They all drive the same.</p>
  <h2 class="rl-h">Paint</h2><div class="rl-items">${RL_PAINTS.map(([id, n, c]) => tile('paint', id, n, swatch(id), !!r.paints[id], r.paint === id && !sel, c)).join('')}</div>
  <h2 class="rl-h">Stickers</h2><div class="rl-items">${RL_STICKERS.map(([id, n, c]) => tile('stk', id, n, stk(id), !id || !!r.stks[id], r.stk === id && !sel, c)).join('')}</div>
  <section class="rl-t2${t2 ? '' : ' lock'}" id="rlt2"><h2 class="rl-h">${ico(t2 ? 'sparkle' : 'lock', 28)}Garage level 2</h2>
  <p class="rl-note">${t2 ? 'Body kits, wheels, horns and trails. They change how your car looks and sounds.' :
    'Race a whole mirror cup to open these. Every price is here, so you can start saving now!'}</p>
  ${RL_T2.map(k => `<h3 class="rl-h3">${RL_T2NAME[k]}</h3><div class="rl-items">${tile2(k)}</div>`).join('')}</section>
  </div>`);
  GH.wire({ back: () => rlMenu() });
  $$('.rl-item').forEach(b => b.onclick = () => {
    const k = b.dataset.k, id = b.dataset.id;
    if (k == 'upg') {
      const nx = rlUpNext(id, r);
      if (!nx) return SFX.pop(1), fb('That one is at the top level!', 'long', 2000);
      if (tro < nx.need) {
        SFX.wrong();
        fb(`Win ${nx.need - tro} more ${nx.need - tro == 1 ? 'trophy' : 'trophies'} in the cups to open it!`, 'warn long', 2600);
        return;
      }
      return SFX.pop(1), rlGarage({ k, id });
    }
    if (k == 'body') {
      const need = RL_BODIES.find(x => x[0] === id)[2];
      if (stars < need) {
        SFX.wrong();
        fb(`Win ${need - stars} more stars to open it!`, 'warn long', 2400);
        return;
      }
      r.body = id;
    } else {
      const [list, ownK, cur, tier] = RL_SHOP[k], it = list.find(x => x[0] === id);
      if (k == 'horn') rlHorn(id);
      if (!it[2] || r[ownK][id]) r[cur] = id;
      else if (tier == 2 && !t2) {
        SFX.wrong();
        fb('Race a whole mirror cup to open the new garage things!', 'warn long', 2600);
        return;
      } else return SFX.pop(1), rlGarage({ k, id });
    }
    SFX.pop(2);
    save();
    rlGarage();
  });
  if (sel) {
    $('#rlno').onclick = () => rlGarage();
    $('#rlbuy').onclick = () => {
      if (!(sel.k == 'upg' ? rlBuyUp(sel.id) : rlBuy(sel.k, sel.id))) {
        SFX.wrong();
        return;
      }
      if (sel.k != 'upg') r[RL_SHOP[sel.k][2]] = sel.id;
      save();
      SFX.fanfare();
      rlGarage();
    };
  }
}

/* ---- the race ---- */
const rlNow = () => (window.__realNow || (() => performance.now()))();
function rlStop() {
  if (!RL) return;
  cancelAnimationFrame(RL.raf);
  clearTimeout(RL.endT);
  if (RL.eng) {
    rlEngStop(RL.eng);
  }
  removeEventListener('resize', RL.rs);
  removeEventListener('keydown', RL.kd);
  removeEventListener('keyup', RL.ku);
  removeEventListener('deviceorientation', RL.ori);
  if (RL.gl) { GLX.end(RL.gl.R); RL.gl.off = true; } // GL-02: its WebGL context goes at once (a tablet keeps only a few)
  if (typeof FPS != 'undefined') FPS.tag = '';
  RL = null;
}
function rlMsg(t, ms = 1200, cls = '') {
  const m = $('#rlmsg');
  if (!m) return;
  m.textContent = t;
  m.className = 'rl-msg on' + (cls ? ' ' + cls : '');
  clearTimeout(m._t);
  m._t = setTimeout(() => m.classList.remove('on'), ms);
}
// o: {cup (a cup being raced: its race r.cup.i), trial (a time trial against the ghost), twist (today's twist, rlTwist)}
function rlRace(tid, o = {}) {
  const r = rlS(), t = RL_TRK[tid], mode = rlMode(r), cup = o.cup || null, trial = !!o.trial, twist = !cup && !trial && o.twist ? o.twist : null;
  const ch = !cup && !trial && !twist && o.champ != null && rlChampOpen(o.champ, r) ? o.champ : null, drift = rlDriftOpen(r); // G-MOVES
  r.place = t.place;
  save();
  const btn = (id, icon, aria, txt) => `<button class="rl-btn" id="${id}" data-k="${id.slice(2)}" aria-label="${aria}">${ico(icon, 48)}` +
    `${txt ? `<span>${txt}</span>` : ''}</button>`;
  const seed = ((Date.now() & 0xffffff) ^ (r.races * 7919)) >>> 0 || 1;
  const quiz = rlGatesOn() && !trial; // G-FEEL2: on by default from 1st grade; the child's own due number facts first
  const st = rlNew(tid, { mode, quiz, facts: quiz ? rlGateFacts() : [], grade: S.grade, seed, up: r.upg, trial, ghost: trial ? r.ghost[tid] : null,
    tier: cup ? cup.tier : null, wx: cup ? cup.races[r.cup.i][1] : twist ? twist.wx : ch != null ? RL_CUPS[ch].races[2][1] : rlNum(r.races, 0, 1e7) ? null : rlPl(t.place).wx[0],
    champ: ch != null ? { i: ch, n: rlNum(rlChampRec(ch, r).n, 0, 999) } : null, drift,
    ...(typeof rlPlayNew == 'function' ? { as: rlAsLevel(r), gv: rlGv() } : {}) }); // HERO-RALLY-PLAY: the help level and the grade's road
  const wxn = st.W.name, sub = (cup ? `${cup.name} ${r.cup.i + 1}/3: ` : trial ? 'Time trial: ' : twist ? "Today's twist: " :
    ch != null ? `Champion race with ${RL_RIVALS.find(v => v.id === RL_CHAMP[ch][0]).name}: ` : '') + t.name + (wxn ? ', ' + wxn : '');
  view(`${GH.top('rally', { play: true, hud: true, sub, chips: (trial ? `<span class="stat rl-pos" id="rlpos" aria-label="Lap time">${ico('timer', 32)}<b>0:00.0</b></span>` :
    `<span class="stat rl-pos" id="rlpos" aria-label="Place">${ico('trophy', 32)}<b>6th</b></span>`) +
    `<span class="stat rl-lap" id="rllap" aria-label="Lap">${ico('replay', 32)}<b>1/${t.laps}</b></span>${rlSpkChip(0)}` })}
  <div class="rl rl-${mode}" id="rl"><canvas id="rlcv" role="img" aria-label="The race track"></canvas><div class="rl-msg" id="rlmsg" aria-live="polite"></div>
  <div class="rl-q" id="rlq" hidden></div><div class="rl-ctl">${btn('rll', 'arrow-left', 'Steer left')}${btn('rlr', 'arrow-right', 'Steer right')}` +
    `${mode == 'pro' ? btn('rlgo', 'bolt', 'Go faster', 'Go') : ''}${drift ? btn('rldr', 'rotate', 'Drift', 'Drift') : ''}</div></div>`);
  const cv = $('#rlcv'), mood = rlMood(seed), R0 = {};
  // GL-02: the 3D look (63b-rally-gl.js) draws the world on a WebGL canvas under #rlcv, which then keeps its alpha; without WebGL,
  // or with the 3D look off, #rlcv draws everything as before. mood: the race's own light and scenery (drawing only, both looks)
  let glc = null, glr = null;
  if (rlGlWant()) {
    glc = document.createElement('canvas');
    glc.id = 'rlgl';
    glc.setAttribute('aria-hidden', 'true');
    cv.parentNode.insertBefore(glc, cv);
    glr = rlGlStart(R0, glc);
    if (!glr) glc.remove();
  }
  RL = { st, cv, ctx: cv.getContext('2d', { alpha: !!glr }), gl: glr, rocket: r.body == 'rocket', glWhy: R0.glWhy || '', mood, ptr: {}, key: {}, tilt: 0, bgx: mood.bg, t: 0, acc: 0, last: 0, raf: 0, paused: false, ft: [], fi: [],
    cd: 4, chips: {}, q: 1, fc: 0, qAt: 0, cup, trial, twist, shake: 0, calm: rlCalm(), msgT: 0, hornT: 0, horn: r.horn || 'beep' };
  rlSize(RL);
  RL.rs = () => { if (RL) rlSize(RL); };
  addEventListener('resize', RL.rs);
  // steering: the buttons (several fingers at once), the left or right half of the road in Easy, the arrow keys, tilting
  const box = $('#rl'), keyOf = e => {
    const b = e.target.closest && e.target.closest('.rl-btn');
    if (b) return b.dataset.k;
    return mode == 'easy' ? (e.clientX < innerWidth / 2 ? 'l' : 'r') : '';
  };
  const show = () => {
    const on = new Set(Object.values(RL.ptr).concat(Object.keys(RL.key).filter(k => RL.key[k])));
    for (const k of ['l', 'r', 'go', 'dr']) {
      const b = $('#rl' + k);
      if (b) b.classList.toggle('on', on.has(k));
    }
    RL.on = on;
  };
  box.addEventListener('pointerdown', e => {
    if (!RL || e.target.closest('.gh-top')) return;
    e.preventDefault();
    const k = keyOf(e);
    if (!k) return;
    RL.ptr[e.pointerId] = k;
    try { box.setPointerCapture(e.pointerId); } catch (x) {}
    show();
  });
  const up = e => {
    if (!RL) return;
    delete RL.ptr[e.pointerId];
    show();
  };
  box.addEventListener('pointerup', up);
  box.addEventListener('pointercancel', up);
  box.addEventListener('contextmenu', e => e.preventDefault());
  const KEYS = { ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'go', ' ': 'go', d: 'dr', D: 'dr', Shift: 'dr' };
  RL.kd = e => { if (RL && KEYS[e.key]) { RL.key[KEYS[e.key]] = 1; show(); } };
  RL.ku = e => { if (RL && KEYS[e.key]) { RL.key[KEYS[e.key]] = 0; show(); } };
  addEventListener('keydown', RL.kd);
  addEventListener('keyup', RL.ku);
  RL.ori = e => {
    if (!RL || !r.tilt) return;
    const a = (screen.orientation && screen.orientation.angle) || +window.orientation || 0;
    const v = a == 90 ? e.beta : a == 270 || a == -90 ? -e.beta : a == 180 ? -e.gamma : e.gamma;
    RL.tilt = Math.abs(v) < 3 ? 0 : Math.max(-1, Math.min(1, v / 18));
  };
  if (r.tilt) addEventListener('deviceorientation', RL.ori);
  show();
  // the shared Pause sheet holds the race and the game-time clock; Quit keeps the sparkles collected so far
  GH.wire({quit: () => rlQuit(), hold: on => {
    if (!RL) return;
    RL.paused = on;
    RL.ptr = {};
    show();
    rlEngine();
  } });
  gtStart('#gtm', () => rlTimeUp());
  if (S.voice) say(trial ? 'Race your ghost!' : wxn ? `${wxn} today. Ready?` : 'Ready? Steer with the arrows!');
  const loop = ts => {
    if (!RL || RL.st !== st) return;
    if (!document.getElementById('rlcv')) return rlStop();
    const t0 = rlNow(), dt = RL.last ? Math.min(.1, (ts - RL.last) / 1000) : 0;
    if (RL.last) {
      RL.fi.push(ts - RL.last);
      if (RL.fi.length > 240) RL.fi.shift();
    }
    RL.last = ts;
    if (!document.hidden && !RL.paused && !GH.held && !st.done) {
      const on = RL.on || new Set();
      const inp = { steer: Math.max(-1, Math.min(1, (on.has('r') ? 1 : 0) - (on.has('l') ? 1 : 0) + RL.tilt)), go: on.has('go'), drift: on.has('dr') };
      RL.acc += dt * RL_DEV.fast;
      let n = 0;
      while (RL.acc >= RL_DT && n < 10 * RL_DEV.fast && !st.done) {
        const seg = rlMod(Math.floor(st.P.d / RL_SEG), st.T.n);
        rlStep(st, inp);
        RL.bgx += st.T.cv[seg] * st.P.v * RL_DT / RL_SEG * .0009;
        RL.acc -= RL_DT;
        n++;
      }
      RL.acc = Math.min(RL.acc, RL_DT);
      RL.t += dt;
      if (RL.shake > 0) RL.shake -= dt;
      rlEvents();
    }
    rlEngine();
    rlMusic(RL);
    rlDraw(RL);
    if (RL_DEV.flush) RL.ctx.getImageData(0, 0, 1, 1);
    RL.ft.push(rlNow() - t0);
    if (RL.ft.length > 240) RL.ft.shift();
    // a slow tablet: fewer pixels (down to 60 %) when frames take long; back up when there is time to spare
    if (++RL.fc % 90 == 0 && RL.fi.length >= 60) {
      const med = RL.fi.slice(-60).sort((a, b) => a - b)[30], q = RL.q;
      if (rlGlPace(RL, med)) {} // GL-02: the 3D look first draws fewer of its own pixels, then gives way to the 2D look
      else if (med > 26 && RL.q > .6) RL.q = Math.max(.6, RL.q - .15);
      else if (med < 18 && RL.q < 1 && RL.fc - RL.qAt > 300) RL.q = Math.min(1, RL.q + .1);
      if (RL.q != q) {
        RL.qAt = RL.fc;
        rlSize(RL);
      }
    }
    RL.raf = requestAnimationFrame(loop);
  };
  RL.raf = requestAnimationFrame(loop);
}
// (HERO-RALLY: the engine and the road sounds are rlEngine in 63c-rally-hero.js)
// what happened in the race: sounds, messages, the chips
function rlEvents() {
  const st = RL.st, P = st.P;
  const cd = Math.ceil(st.cd);
  if (st.cd > 0 && cd != RL.cd && cd <= 3) {
    RL.cd = cd;
    rlMsg(String(cd), 700, 'big');
    RL_STING.tick();
  }
  for (const [k, a, b] of st.ev) {
    rlPetEv(RL, k); // HERO-RALLY: the pet at the wheel shows it too
    if (st.np) rlPlayEv(RL, k, a); // HERO-RALLY-PLAY: a mistake's picture, the Drift button's charge
    if (k == 'go') {
      rlMsg('Go!', 900, 'big');
      RL_STING.go();
      RL.hornT = RL.t + 4;
      setTimeout(() => { if (RL && RL.st === st) rlHorn(RL.horn); }, 450);
    } else if (k == 'spark') {
      const m = [72, 74, 76, 79, 81, 84][a % 6];
      if (a % 3 == 1) rlFly();
      rlTone(NOTE(m + 12), .08, 0, 'sine', .07);
      rlTone(NOTE(m + 19), .12, .05, 'triangle', .04);
    } else if (k == 'pad' || k == 'zoom') {
      RL_STING.zoom();
      rlMsg(k == 'pad' ? 'Zoom!' : 'Drift zoom!', 700);
    } else if (k == 'drift') rlTone(1800, .1, 0, 'sine', .05, 2400);
    else if (k == 'bump' || k == 'wall') { rlTone(300, .25, 0, 'triangle', .14, 120); rlFxKick(RL, .5); }
    else if (k == 'crash') {
      rlFxKick(RL, .8);
      // a cartoon spin: a wobbly falling whistle and a boing
      rlTone(900, .5, 0, 'sine', .09, 260);
      rlTone(180, .2, .05, 'triangle', .12, 90);
      if (!RL.calm) RL.shake = .3;
      buzz(25);
      rlMsg(a == 'crit' ? `Whoa! The ${RL_CRIT[st.T.pl.crit] || 'animal'} hopped away. Dizzy!` : a == 'cone' ? 'Bonk! A cone! Dizzy!' :
        a == 'bonk' ? 'Bonk! Too close! Dizzy!' : 'Whoa! Spin! Dizzy!', 1300);
    } else if (k == 'pop') {
      rlTone(1200, .12, 0, 'sine', .1, 600);
      rlMsg('Pop! Your bubble kept you safe.', 1300);
    } else if (k == 'get') {
      RL_STING.get();
      if (a == 'star') RL_STING.zoom();
      rlMsg(a == 'star' ? 'Star zoom!' : 'Bubble shield!', 900);
    } else if (k == 'surf') {
      rlMsg(a == 'p' ? 'Splash! Puddles are slippery.' : a == 's' ? 'Sand slows you down.' : 'Ice! Steer gently.', 1300);
      rlTone(a == 'i' ? 1500 : 400, .15, 0, 'sine', .05, a == 'i' ? 1900 : 250);
    } else if (k == 'dizzy') {
      if (Math.abs(st.cars.find(c => c.rv === a).d - P.d) < RL_SEG * 25 && RL.t > RL.msgT) {
        RL.msgT = RL.t + 2;
        rlMsg(`Oops! ${a.name} spun round.`, 1000);
      }
    } else if (k == 'lap') {
      const lt = P.laps[P.laps.length - 1];
      rlMsg(st.trial && lt ? `Lap ${a}. Last lap ${rlTime(lt * 1000)}` : a == st.laps ? 'Last lap!' : 'Lap ' + a, 1300);
      RL_STING.lap(a == st.laps);
    } else if (k == 'best') {
      rlMsg('Best lap! ' + rlTime(a), 1300);
    } else if (k == 'pass') {
      rlMsg('You passed ' + a.name + '!', 1000);
      // G-RALLY2: the car's horn as it passes (not more than every 4 s)
      if (RL.t > RL.hornT) { RL.hornT = RL.t + 4; rlHorn(RL.horn); }
      RL_STING.pass();
    } else if (k == 'gate') {
      if (a) { SFX.right(3); rlMsg('Right! Zoom!', 1000); }
      else { rlTone(320, .18, 0, 'triangle', .12, 200); rlMsg('It was ' + b + '. Next time!', 1400); }
    } else if (k == 'finish') {
      rlMsg('Finish!', 1500, 'big');
      SFX.fanfare();
      buzz(40);
      RL.endT = setTimeout(() => { if (RL && RL.st === st) rlFinish(); }, 1100);
    }
  }
  st.ev.length = 0;
  if (st.np) rlPlayHud(RL);
  const set = (id, v) => {
    if (RL.chips[id] === v) return;
    RL.chips[id] = v;
    UI.setChip($('#' + id), v);
  };
  set('rlpos', st.trial ? rlTime((st.done ? P.laps[P.laps.length - 1] || 0 : st.rt - P.lap0) * 1000) : rlOrd(P.place));
  set('rllap', Math.min(P.lap, st.laps) + '/' + st.laps);
  set('rlspk', P.spk);
  // the boost gate's question shows a few seconds before the gate
  const q = $('#rlq');
  if (q && st.quiz && st.q) {
    const ahead = rlMod(st.T.gate * RL_SEG - P.d, st.T.L), show = st.cd <= 0 && ahead < P.v * 3.5 + 1;
    if (show != !q.hidden || q.dataset.q != st.q.q) {
      q.hidden = !show;
      q.dataset.q = st.q.q;
      q.textContent = st.q.t || st.q.q + ' = ?';
      if (show && S.voice) say(st.q.say || st.q.q.replace('−', 'minus').replace('×', 'times') + '?');
    }
  }
}
function rlQuit() {
  const r = rlS();
  if (RL) r.spk += RL.st.P.spk;
  // G-MOVES: a race left counts once; a win left before its card (the 1.1 s after the finish) still pays its sparkles
  if (RL && RL.st.champ && !RL.st.champRec) r.spk += rlChampDone(RL.st, RL.st.done && RL.st.P.place == 1);
  save();
  rlStop();
  gtStop();
  rlMenu();
}
function rlTimeUp() {
  const r = rlS();
  if (RL) r.spk += RL.st.P.spk;
  if (RL && RL.st.champ && !RL.st.champRec) r.spk += rlChampDone(RL.st, RL.st.done && RL.st.P.place == 1); // G-MOVES (and its pay)
  save();
  rlStop();
  timeUpOverlay();
}
// the cup standings as a list (the child's row marked)
function rlStandHTML(pts, order, h) {
  return `<ol class="rl-stand" aria-label="Cup standings">${rlCupTable(pts, order).map((w, i) => `<li${w == 'you' ? ' class="me"' : ''}><span class="rl-sn">${i + 1}</span>` +
    `<svg class="art" viewBox="0 0 50 54" aria-hidden="true" focusable="false">${rlFace(w, 25, 30, 1.2, h)}</svg><b>${esc(rlWho(w))}</b>` +
    `<span>${pts[w]} points</span></li>`).join('')}</ol>`;
}
// the finish: stars, the best time, sparkles, what opened; a cup's standings and trophy; a time trial's best lap and ghost
function rlFinish() {
  if (RL.st.champ) return rlChampEnd(); // G-MOVES
  const st = RL.st, P = st.P, r = rlS(), tid = st.tid, t = RL_TRK[tid], cup = RL.cup, trial = st.trial, twist = RL.twist;
  const openCups = RL_CUPS.map((c, i) => rlCupOpen(i, r)), bodies = RL_BODIES.filter(b => rlBodyOpen(b[0], r)).map(b => b[0]), t2 = rlT2Open(r);
  const ms = Math.round(P.time * 1000), lines = [], order = rlOrder(st);
  let n = null, pay, title, extra = '', pic = '', rec = false, had = r.best[tid], tag = '', win = P.place <= 3, stats;
  if (trial) {
    const b = st.rec.best, old = r.lap[tid];
    rec = !!b && (!old || b.ms < old);
    if (rec) {
      r.lap[tid] = b.ms;
      r.ghost[tid] = { ms: b.ms, g: b.g };
    }
    pay = P.spk + (rec ? 5 : 0);
    title = rec ? 'New best lap!' : 'Time trial done!';
    tag = rec && old ? 'Faster than your ghost!' : '';
    win = rec;
    stats = [[b ? rlTime(b.ms) : '-', 'best lap', 'timer'], [rlTime(ms), 'time', 'replay'], ['+' + pay, 'sparkles', 'sparkle']];
    lines.push(['car', rec ? 'Your ghost will race you next time: that is this lap.' : `Your ghost's lap is ${rlTime(old)}. Try again to beat it!`]);
  } else {
    // HERO-RALLY-PLAY: stars by skill (the podium, a clean race, the clock; kept for good as bits) and Auto's help; races record
    // their laps too (the best lap and its ghost); the old rules (no st.np): a star for finishing, one for the podium, one for a win
    const bits = st.np ? rlRate(st) : 0;
    n = st.np ? rlBits(bits) : rlStarsFor(P.place);
    rec = !had || ms < had;
    if (rec) r.best[tid] = ms;
    if (st.np) {
      r.sk = rlObj(r.sk);
      r.sk[tid] = rlNum(r.sk[tid], 0, 7) | bits;
      if (typeof xgRun == 'function') xgRun('rally', bits); // HERO-XGAME: daily challenges
      r.stars[tid] = Math.max(r.stars[tid] || 0, rlBits(r.sk[tid]));
      rlAsNote(r, st);
      const b = st.rec && st.rec.best;
      if (b && (!r.lap[tid] || b.ms < r.lap[tid])) { r.lap[tid] = b.ms; r.ghost[tid] = { ms: b.ms, g: b.g }; }
      extra = rlPlayCard(st);
    } else r.stars[tid] = Math.max(r.stars[tid] || 0, n);
    pay = rlPay(P.spk, P.place);
    title = P.place == 1 ? 'You won!' : P.place <= 3 ? rlOrd(P.place) + ' place!' : st.np && RALLY_W2 ? rlW('failTitle') : 'You finished the race!';
    tag = rec && had ? 'New best time!' : '';
    stats = [[rlOrd(P.place), 'place', 'trophy'], [rlTime(ms), rec ? (had ? 'new best' : 'your time') : 'best ' + rlTime(r.best[tid]), 'timer'], ['+' + pay, 'sparkles', 'sparkle']];
    pic = rlPic(RL_ART.podium(order.slice(0, 3), r.paint, r, !!st.np && P.place > 3), 'gh-art'); // HERO-RALLY-PLAY: a failed race, no confetti
  }
  let final = false, rank = 0;
  if (cup && r.cup && r.cup.id === cup.id) {
    rlCupAdd(r.cup.pts, order);
    extra += `<p class="rl-sth">${esc(cup.name)} after race ${r.cup.i + 1} of 3</p>` + rlStandHTML(r.cup.pts, order, r.paint);
    r.cup.i++;
    if (r.cup.i >= 3) {
      final = true;
      rank = rlCupTable(r.cup.pts, order).indexOf('you') + 1;
      const c = (r.cups[cup.id] = rlObj(r.cups[cup.id])), was = rlNum(c.best, 0, 4) || 4;
      c.best = Math.min(was, rank <= 3 ? rank : 4);
      c.runs = rlNum(c.runs, 0, 1e6) + 1;
      delete r.cup;
      title = rank <= 3 ? `${RL_TROPHY[rank]} trophy!` : `You raced the whole ${cup.name}!`;
      win = rank <= 3;
      if (rank <= 3) pic = `<div class="rl-epic">${rlCupSVG(rlTrophyHue(rank), 'rl-etro')}</div>`;
      lines.push(['trophy', rank <= 3 ? `You won the ${RL_TROPHY[rank].toLowerCase()} trophy in the ${esc(cup.name)}!` : `${rlOrd(rank)} in the cup. Race it again for a trophy!`]);
    }
  }
  // R-03 A5: today's twist pays its bonus the first time it is finished each day
  const twb = rlTwistPay(r, twist);
  if (twb) {
    pay += twb;
    stats[2][0] = '+' + pay;
    lines.push(['sparkle', `Today's twist done: +${RL_TW_BONUS} sparkles! A new twist comes tomorrow.`]);
  }
  r.spk += pay;
  r.races++;
  save();
  rlStop();
  gtStop();
  RL_CUPS.forEach((c, i) => { if (rlCupOpen(i, r) && !openCups[i]) lines.push(['sparkle', `New cup open: ${esc(c.name)}! Its tracks are open too.`]); });
  for (const b of RL_BODIES) if (rlBodyOpen(b[0], r) && !bodies.includes(b[0])) lines.push(['car', `New car in the garage: ${esc(b[1])}!`]);
  if (rlT2Open(r) && !t2) lines.push(['palette', 'Garage level 2 is open: body kits, wheels, horns and trails!']);
  // HERO-RALLY-PLAY: not when the loss list already shows spins, or on a failed race (its map and list say where the time went)
  if (!trial && P.hits && !(st.np && (P.place > 3 || extra.includes('rl-w-spin')))) lines.push(['replay', `${P.hits} ${P.hits == 1 ? 'spin' : 'spins'} this race. ${P.hits > 2 ? 'Steer round the cones, rails and animals to go faster!' : ''}`]);
  if (!trial && P.place > 3 && !cup && !st.np) // HERO-RALLY-PLAY: the new card shows where the time went instead
    lines.push(['hint', st.mode == 'pro' ? 'Tip: drift through the bends, then let go to zoom.' : 'Tip: drive over the orange pads and grab the stars to zoom past.']);
  const time = ptLeft() > 0, nextC = cup && !final;
  const next = RL_ALL[RL_ALL.indexOf(tid) + 1], nextOk = !cup && !trial && !twist && next && rlTrackOpen(next, r) && !r.stars[next];
  const o = GH.end('rally', { win, title, stars: n, tag, pic: pic || undefined, stats, lines, extra,
    // NAV-01: Play again, Next (the cup's next race, or the next track), Home; with no game time left, Next goes to Learn
    btns: time ? NAV.end3({ again: nextC ? '' : 'rlagain', next: nextC ? 'rlnextc' : nextOk ? 'rlnext' : '', home: 'rlmenu' })
      : NAV.end3({ next: 'rllearn', home: 'rlmenu' }) });
  try { rlEndPet(o, r); } catch (e) {} // HERO-RALLY: the pet cheers in the kart on the podium
  if (S.voice) say(final && rank <= 3 ? `${RL_TROPHY[rank]} trophy! Well done, ${S.name}!` : trial ? (rec ? 'New best lap!' : 'Good driving!') :
    P.place == 1 ? `You won! Well done, ${S.name}!` : P.place <= 3 ? `${rlOrd(P.place)} place! Great racing!` : st.np && RALLY_W2 ? rlW('failTitle') : 'You finished the race! Well done!');
  const go = f => { o.remove(); f(); };
  const ci = cup ? RL_CUPS.indexOf(cup) : -1;
  if (o.querySelector('#rlnextc')) o.querySelector('#rlnextc').onclick = () => go(() => (ptLeft() > 0 ? rlCupGo(ci) : rlMenu()));
  if (o.querySelector('#rlagain')) o.querySelector('#rlagain').onclick = () => go(() => (cup ? rlCupGo(ci) : rlRace(tid, { trial, twist })));
  if (o.querySelector('#rlnext')) o.querySelector('#rlnext').onclick = () => go(() => rlRace(next));
  if (o.querySelector('#rllearn')) o.querySelector('#rllearn').onclick = () => go(() => learnHub());
  o.querySelector('#rlmenu').onclick = () => go(() => home());
}

// The Game Room card (59-game-hub.js shows it after the other three)
GH.reg({
  id: 'rally', btn: 'grally', name: 'Star Rally', icon: 'car', p: 'math', sky: ['sky-1', 'sky'], art: () => RL_ART.hub(),
  sub: () => {
    const r = rlPeek(), n = rlStarsAll(r);
    return n || r.spk ? `<span>${ico('trophy', 18)}<b>${rlTrophies(r)}</b> of ${RL_CUPS.length} cups</span><span>${ico('star', 18)}<b>${n}</b> of ${RL_ALL.length * 3} stars</span>`
      : `<span>Race the animals: ${RL_CUPS.length} cups, ${RL_ALL.length} tracks</span>`;
  },
  open: () => rlMenu(), tapToPlay: '.rl-trk[data-ok="1"]', saved: 'Your sparkles are saved.',
});
/* ---------- Star Rally in 2.5D (GL-02): the WebGL look, on the GLX layer (60-gl.js, games part, loaded before rally) ----------
   Only the drawing changes: rlNew / rlStep, the controls, tracks, rivals, stars and saves are the same code as the 2D look, and the
   3D view uses the 2D look's own projection (the camera RL_PZ behind the car, RL_CAMH up, the same bends and hills), so every
   car, hazard, pad and pick-up is exactly where the 2D look puts it. rlRace puts a WebGL canvas (#rlgl) under the 2D canvas
   (#rlcv); each frame rlDraw calls rlGlFrame and the 2D canvas carries only the small things on top (the shield, dizzy stars and
   drift sparks of the child's car, rain and snow; GFX-RALLY: it is cleared and drawn only while there is any of that, so while
   driving it stays empty and costs nothing to show). The 2D look stays and is used when WebGL is missing or fails or is drawn by
   the CPU (no GPU: RGL.soft turns 3D on there anyway, for tools/smoke.js and the screenshots), when the context is lost, when it is
   turned off (the Star Rally menu, "3D look": S.rlGl = false), and for the rest of the visit when frames stay slow even at the
   lowest pixel scale (rlGlPace, rlGlDrop).
   The scene (camera space: x right, y up, z ahead; world units as the simulation's; heights scaled like the 2D look's, AK):
   - The ground is one mesh, rebuilt each frame into one buffer (the road bends round the camera, as in the 2D look). GFX-RALLY: it
     has its own small program (RGL_VS / RGL_FS: position, texture, a lit colour, the haze and a gloss; one texture read a pixel)
     and two textures per place, made once (rgGroundPic): the road's (a soft asphalt grain, worn patches, darker tyre lines, painted
     edge lines and lane dashes, all one continuous surface: no light and dark bands), with the kerbs (blocks with a rounded face) and
     a white corner for things of one colour (walls, water, pads); and the land's (grass, sand, snow, pavement or leaves with their own
     colour variation), laid flat on the land in track space so it never turns into streaks or stripes. The buffer has two parts:
     the land, drawn first, nearest first, with the depth test (a nearer hill hides a farther one), then the road, kerbs, walls,
     rails, tunnels and water against its depth (a hill top hides the road behind it; what is painted on the road lies RGL_UP over
     it); the depth buffer then hides the sprites behind them. The road's sheen is worked out per vertex: the sky's colour on the far
     road at a low angle and the sun's glint toward the sun, stronger on a wet road, on water, puddles and ice. Each row: water by
     bridges, the land on both sides (flat by the road, then rising into hills that are fixed in track space, lit by their slope and
     hazy far away; textured where it is near enough to see it), the raised kerbs (two lit faces), the road, puddles, sand, ice, pads
     and the start line, rails and walls as lit boxes, the split's divider, bridge decks on pillars, tunnels with walls, a roof,
     lamps and a face round their mouth in a hill. At night the street lamps light pools on the road (added, like the headlights).
   - Behind: the sky, the sun and clouds (GFX-RALLY: flat shapes in the sky's colours), the place's two painted layers (the 2D
     look's, in upright slices from where each picture starts), a haze band. Ahead of the ground's own haze (distance fog toward the
     sky colour, much more in Fog).
   - Sprites: the roadside things, sparkles, pick-ups, hazards, the rivals and the ghost are the 2D look's art in one texture atlas
     (mipmapped, so far things do not shimmer; GFX-RALLY: each cut to the part of its picture with anything in it), drawn far to
     near in one batch with the depth test on; soft contact shadows under the cars and the big roadside things. GFX-RALLY: skid
     marks lie on the road under everything; the puffs (drift smoke, dust, sand, splashes, snow) stand among the sprites by their
     distance; a rival rolls into its turns and bounces (rlFx). The child's car is drawn where the 2D look draws it, with the depth
     test off (so a hill or a wall never hides it, the FIX3 lesson of Hill Climb's bridge rail): its wheels, the driver
     (rlDriverPic, the hook for a later rig), the body on its springs, the exhaust puffs and the boost flames, then only the sprites
     nearer than it, as in the 2D look; the wind and the speed lines over everything. While a zoom lasts the view widens (the camera
     pulls back, rlFx's zf).
   - Each race has its own light (rlMood, from the race's seed; drawing only): the sun's side and height, a warm or cool tint, where
     the painted layers start, the clouds, and the shape of the hills, so no two races look quite the same. The 2D look uses the
     sun's place and the layers' start too.
   About 12-18 draw calls a frame; the buffers, matrices, textures and draw options are made once per race. GFX-RALLY: what the
   textured ground costs a cheap tablet is won back elsewhere: the sky only above the horizon, flat clouds, the painted layers and
   the sprites without their empty parts, the far land without its texture, an empty 2D canvas left alone. Colours are the --ill-*
   and --sc-* tokens (rlCol). */
const RGL = { soft: false, near: 100, far: 40000, AT: 1024, MAXF: 300000, FLAT: 110000, LAND: 190000, ST: 10, DL: [0, .5, 1.3, 2.6, 4.5, 8, 15, 30, 150] };
let RL_GLOFF = false; // set for the rest of the visit when the 3D look was too slow (rlGlDrop)
// the 3D look is wanted: not turned off (Star Rally menu), not dropped for speed this visit
const rlGlWant = () => S.rlGl !== false && !RL_GLOFF;
// the race's own light and scenery (drawing only, never the race): from the race's seed, with its own random numbers
function rlMood(seed) {
  const r = rlRng(((seed >>> 0) ^ 0x5bd1e995) >>> 0 || 7), side = r() < .5 ? -1 : 1, hi = .5 + r() * .35, warm = r() * 2 - 1, sx = side < 0 ? .06 + r() * .2 : .5 + r() * .24;
  const L = [side * (.35 + r() * .45), hi, .3], l = Math.hypot(L[0], L[1], L[2]);
  return { sx, bg: r() * 2, side, warm, ph: r() * 60, hill: .75 + r() * .5, cl: r(), L: L.map(v => v / l),
    tint: warm > 0 ? [1, 1 - .03 * warm, 1 - .09 * warm] : [1 + .02 * warm, 1, 1 - .05 * warm] };
}
// GFX-RALLY: the ground's program. Per vertex: aP position, aU texture, aC the lit colour (already faded by the haze), aF the haze
// (0-1) and the gloss; the sheen (the sky's colour at a low angle, the sun's glint) is worked out here per vertex, so a cheap GPU does
// one texture read and an add per pixel (the land is drawn with its own texture bound, the rest with the road's)
const RGL_VS = 'attribute vec3 aP;attribute vec2 aU;attribute vec3 aC;attribute vec2 aF;uniform mat4 uMVP;uniform vec3 uL;' +
  'varying vec2 vU;varying vec3 vC;varying vec2 vF;void main(){vec3 v=normalize(-aP);float fr=pow(1.-max(v.y,0.),5.);' +
  'float sn=pow(max(dot(vec3(-uL.x,uL.y,-uL.z),v),0.),10.);vU=aU;vC=aC;vF=vec2(aF.x,aF.y*(fr*.7+sn*.5)*(1.-aF.x));' +
  'gl_Position=uMVP*vec4(aP,1.);}';
const RGL_FS = 'precision mediump float;uniform sampler2D uS;uniform vec3 uF;uniform vec3 uK;varying vec2 vU;varying vec3 vC;varying vec2 vF;' +
  'void main(){gl_FragColor=vec4(texture2D(uS,vU).rgb*vC+uF*vF.x+uK*vF.y,1.);}';
// the same for the ground's one-colour parts (walls, rails, water, pads, the far land): no texture to read
const RGL_FSF = 'precision mediump float;uniform vec3 uF;uniform vec3 uK;varying vec2 vU;varying vec3 vC;varying vec2 vF;' +
  'void main(){gl_FragColor=vec4(vC+uF*vF.x+uK*vF.y,1.);}';
// make the ground's program on the GLX context (null when it does not compile: the 2D look takes over)
function rgProg(X, fs) {
  const gl = X.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error('shader'); return x; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, RGL_VS));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs || RGL_FS));
  ['aP', 'aU', 'aC', 'aF'].forEach((a, n) => gl.bindAttribLocation(p, n, a));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
  const u = {};
  for (const k of ['uMVP', 'uL', 'uS', 'uF', 'uK']) u[k] = gl.getUniformLocation(p, k);
  return { p, u };
}
// make the renderer on canvas cv for race R; null when WebGL is missing or fails (the race then draws in 2D)
function rlGlStart(R, cv) {
  if (!rlGlWant()) return null;
  const X = GLX.init(cv);
  if (!X) return null;
  if (X.soft && !RGL.soft) { GLX.end(X); R.glWhy = 'software'; return null; }
  let pg = null, pf = null;
  try { pg = rgProg(X); pf = rgProg(X, RGL_FSF); } catch (e) { GLX.end(X); R.glWhy = 'shader'; return null; }
  const f = new Float32Array(RGL.MAXF), D = 154;
  const G = { R: X, cv, off: false, q: 1, fq: 0, slow: 0, frames: 0, f, k: 0, gm: GLX.mesh(X, 'grad', f, 0, true), B: GLX.batch(X, 1200), pg, pf, st: RGL.ST,
    VP: new Float32Array(16), SCR: new Float32Array(16), ex: new Float64Array(D), ez: new Float64Array(D), ey: new Float64Array(D), ew: new Float64Array(D),
    ys: new Float64Array(D), bx: new Float64Array(8), by: new Float64Array(4), ei: new Int32Array(D), ok: new Uint8Array(D), cr: new Int8Array(8), cd: new Float64Array(8), L: [0, 1, 0], amb: .6, l0: 1,
    T: [1, 1, 1], F: [1, 1, 1], f0: 0, fk: 0, fm: 0, col: {}, tid: '', at: null, W: 0, H: 0, V: null, tex: null, gq: null, gate: null, O: {}, KX: 1, KY: 1,
    gt: null, gpl: '', vb: 0, lp: new Float64Array(96), nl: 0, ph0: new Int16Array(D), pnx: new Int16Array(RL_NP), pp: new Float64Array(4) };
  G.cf = new Float32Array(4 * RGL_CLOUD.length * 15 * 21); G.cm = GLX.mesh(X, 'grad', G.cf, 0, true); G.cn = 0;
  G.O = { gnd: { n: 0 }, lt: { n: 0, first: 0 }, cl: { n: 0 }, spr: { tex: null }, me: { tex: null }, far: { tex: null }, near: { tex: null }, gate: { tex: null } };
  G.put = (k, x, y, sz, a) => rgTrailPut(G, k, x, y, sz, a);
  // GFX-RALLY: the exhaust puffs and the speed lines are drawn in this picture too (so the 2D canvas over it stays empty while driving)
  G.pput = (x, y, r, a) => rgSQ(G, x, y, 2 * r, 2 * r, 0, G.cell.puff, a);
  G.line = (x0, y0, x1, y1, lw, a) => rgSQ(G, (x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) + lw, lw * 2.4, Math.atan2(y1 - y0, x1 - x0), G.cell.streak, a);
  return G;
}
// the 3D look stops for this race (and for the rest of the visit when it was too slow); the 2D look takes over at once
function rlGlDrop(R, why) {
  const G = R.gl;
  if (!G) return;
  G.off = true;
  if (why == 'slow') RL_GLOFF = true;
  try { G.cv.style.display = 'none'; } catch (e) {}
  try { R.ctx.clearRect(0, 0, R.cv.width, R.cv.height); } catch (e) {}
  R.glWhy = why;
}
// every 90 frames with the median frame time (ms): slow frames first draw fewer WebGL pixels (.8, .64, then .5 of them a side,
// stretched to the screen), then, still slow 3 times running, the 2D look (rlGlDrop). True while the 3D look is drawing.
function rlGlPace(R, med) {
  const G = R.gl;
  if (!G || G.off) return false;
  if (med > 26) {
    if (G.q > .51) { G.q = G.q > .9 ? .8 : G.q > .7 ? .64 : .5; G.slow = 0; }
    else if (++G.slow >= 3) { rlGlDrop(R, 'slow'); return false; }
  } else G.slow = 0;
  return true;
}
// one frame of the 3D look; false when it cannot draw (the 2D look draws this frame instead). A failure drops to the 2D look for
// the race and is kept in the app log (Grown-ups), never shown to the child.
function rlGlFrame(R) {
  try { return rgFrame(R); } catch (e) { rlGlDrop(R, 'error'); logErr('Star Rally 3D look: ' + (e && e.message)); return false; }
}
const rgC = (G, role) => G.col[role] || (G.col[role] = GLX.rgb(rlCol(role)));
const rgRamp = (v, a, b) => (v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a));
// the track's tunnels and bridges spread over the segments round them (the hills over a tunnel, the dip down to a bridge's water)
function rgTrackOf(G, T, mood) {
  if (G.tid === T.id) return;
  const n = T.n, tm = new Float32Array(n), bd = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let a = 0, b = 0;
    for (let j = -12; j <= 12; j++) {
      const fl = T.fl[rlMod(i + j, n)], d = Math.abs(j);
      if (fl & 1) a = Math.max(a, 1 - rgRamp(d, 0, 12));
      if (fl & 2 && d <= 5) b = Math.max(b, 1 - rgRamp(d, 0, 5));
    }
    tm[i] = a * a * (3 - 2 * a);
    bd[i] = b;
  }
  // the hills' waves on each side of each segment (rgTh): [left near, left far, right near, right far]
  const hw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) for (let q = 0; q < 2; q++) {
    const p = (mood || rlMood(1)).ph + (q ? 1 : -1) * 3.1;
    hw[i * 4 + q * 2] = 650 + 450 * Math.sin(i * .061 + p);
    hw[i * 4 + q * 2 + 1] = 2400 + 1500 * Math.sin(i * .017 + p * 1.7) + 700 * Math.sin(i * .043 + p * .6);
  }
  G.hw = hw;
  G.tm = tm; G.bd = bd; G.tid = T.id;
}
// the land's height d road half-widths beyond the kerb on side s of segment i (fixed in track space: it does not swim)
function rgTh(G, i, s, d) {
  let h = 0;
  const A = G.amp;
  if (A) {
    // HERO-RALLY: the hills' two waves are fixed for a track and a race (G.hw, rgTrackOf): no sines here, this runs thousands of times a frame
    const r1 = rgRamp(d, .8, 4), r2 = rgRamp(d, 4, 18), o = i * 4 + (s > 0 ? 2 : 0), hw = G.hw;
    if (r1 > 0) h = A * (r1 * r1 * (3 - 2 * r1) * hw[o] + r2 * hw[o + 1]);
  }
  const tm = G.tm[i];
  if (tm > 0) h = Math.max(h, tm * G.Hm * rgRamp(d, 0, 2.6) * (1 - .4 * rgRamp(d, 6, 16)));
  const bd = G.bd[i];
  if (bd > 0) h += (G.WD - h) * (bd >= .99 ? 1 : bd * rgRamp(d, 0, .8));
  return h;
}
// ---- GFX-RALLY: the ground's textures, made once a visit for each place (512 x 512, repeating, with smaller copies so far things do
// not shimmer). One holds columns side by side, each repeating along the track (v: 8 segments a texture): the road, the kerbs, and a
// white corner for things of one colour (they take it from their vertices). The land has a texture of its own that repeats both ways,
// laid flat on the land in track space (1600 world units a texture each way, RGL_LU), so its texels are square everywhere: nothing
// turns into streaks or stripes ----
const RGL_RU0 = 2 / 512, RGL_RU1 = 254 / 512, RGL_KU0 = 258 / 512, RGL_KU1 = 318 / 512, RGL_WU = 509 / 512, RGL_LU = 1 / 1600;
const RGL_GC = {}; // the pictures, by place (kept for the visit)
// a soft round patch on a texture, drawn again a texture away on each side it crosses, so it repeats without a seam (wx: across too)
const RGL_DOT = {}; // soft round patches by colour (64 px, made once)
function rgBlob(x, px, py, r, col, a, wx) {
  const d = RGL_DOT[col] || (RGL_DOT[col] = rlSoft(64, 64, col, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, col); gr.addColorStop(1, 'transparent'); return gr; }));
  x.globalAlpha = a;
  for (let ox = wx ? -512 : 0; ox <= (wx ? 512 : 0); ox += 512) for (let oy = -512; oy <= 512; oy += 512) {
    const qx = px + ox, qy = py + oy;
    if (qx + r < 0 || qx - r > 512 || qy + r < 0 || qy - r > 512) continue;
    x.drawImage(d, qx - r, qy - r, 2 * r, 2 * r);
  }
}
function rgGroundPic(pl) {
  if (RGL_GC[pl.id]) return RGL_GC[pl.id];
  const c = document.createElement('canvas'), r = rlRng(rlHash('ground-' + pl.id)), GD = RL_GROUND[pl.id] || RL_GROUND.meadow, K = rlCol;
  let x = c.getContext('2d');
  c.width = c.height = 512;
  // the road: its colour, big soft patches (worn and newer asphalt), a fine grain, two darker tyre lines, a lighter crown
  x.fillStyle = K(pl.road[0]);
  x.fillRect(0, 0, 256, 512);
  for (let j = 0; j < 34; j++) rgBlob(x, 8 + r() * 240, r() * 512, 16 + r() * 46, K(j % 3 ? pl.road[1] : 'k2'), .08 + r() * .1);
  for (const u of [.27, .73]) for (const [hw, a] of [[18, .05], [10, .06], [5, .05]]) { x.globalAlpha = a; x.fillStyle = K('k2'); x.fillRect(u * 256 - hw, 0, 2 * hw, 512); }
  x.globalAlpha = .05;
  x.fillStyle = K('w');
  x.fillRect(110, 0, 36, 512);
  for (let j = 0; j < 5200; j++) {
    x.globalAlpha = .08 + r() * .16;
    x.fillStyle = K(j % 3 ? 'k2' : j % 2 ? 'w' : pl.road[1]);
    x.fillRect(r() * 256, r() * 512, .8 + r() * 1.6, .8 + r() * 1.6);
  }
  // the painted lines: along each edge, and the lane dashes (4 segments on, 4 off, as the 2D look's), a little worn
  x.globalAlpha = .93;
  x.fillStyle = K(GD.edge);
  x.fillRect(128 * (1 - .965), 0, 128 * .04, 512);
  x.fillRect(128 * (1 + .925), 0, 128 * .04, 512);
  x.fillStyle = K(pl.lane);
  x.fillRect(128 * (1 - .36), 0, 128 * .03, 256);
  x.fillRect(128 * (1 + .33), 0, 128 * .03, 256);
  for (let j = 0; j < 500; j++) {
    x.globalAlpha = .15 + r() * .2;
    x.fillStyle = K(pl.road[0]);
    const u = [128 * (1 - .945), 128 * (1 + .945), 128 * (1 - .345), 128 * (1 + .345)][j & 3];
    x.fillRect(u - 3 + r() * 6, r() * 512, 1 + r() * 2, 1 + r() * 3);
  }
  // the kerbs: blocks two segments long in the place's two colours, a rounded face (light by the road, darker at the outer edge)
  // and a thin gap between blocks
  x.globalAlpha = 1;
  for (let b = 0; b < 4; b++) { x.fillStyle = K(pl.rumble[b & 1]); x.fillRect(256, b * 128, 64, 128); }
  x.fillStyle = K('w');
  for (const [u, w, a] of [[262, 18, .1], [266, 10, .12], [269, 4, .1]]) { x.globalAlpha = a; x.fillRect(u, 0, w, 512); }
  x.fillStyle = K('k');
  for (const [u, a] of [[294, .06], [302, .08], [310, .1], [315, .12]]) { x.globalAlpha = a; x.fillRect(u, 0, 320 - u, 512); }
  x.globalAlpha = .35;
  x.fillStyle = K('k');
  for (let b = 0; b < 4; b++) x.fillRect(256, b * 128, 64, 2);
  // the rest: the land's colour (only ever seen in the smallest copies), then the white corner, written as numbers so it is exactly
  // white
  x.globalAlpha = 1;
  x.fillStyle = K(pl.grass[0]);
  x.fillRect(320, 0, 184, 512);
  const wd = x.getImageData(504, 0, 8, 512);
  wd.data.fill(255);
  x.putImageData(wd, 504, 0);
  // the land: the place's ground with its colour varied at a few sizes, small round things (blades seen from above, grains, snow
  // crystals, slab joints, leaves) and a few flowers or shells; every patch drawn wrapped both ways
  const l = document.createElement('canvas'), g = pl.grass;
  l.width = l.height = 512;
  x = l.getContext('2d');
  x.fillStyle = K(g[0]);
  x.fillRect(0, 0, 512, 512);
  const blobs = (n, cols, r0, r1, a0, a1) => { for (let j = 0; j < n; j++) rgBlob(x, r() * 512, r() * 512, r0 + r() * (r1 - r0), K(cols[j % cols.length]), a0 + r() * (a1 - a0), true); };
  const dots = (n, cols, r0, r1, a0, a1) => {
    for (let j = 0; j < n; j++) {
      x.globalAlpha = a0 + r() * (a1 - a0);
      x.fillStyle = K(cols[j % cols.length]);
      const rr = r0 + r() * (r1 - r0);
      x.beginPath();
      x.ellipse(4 + r() * 504, 4 + r() * 504, rr, rr * (.7 + r() * .3), r() * 3, 0, 6.3);
      x.fill();
    }
  };
  if (GD.kind == 'tuft') {
    blobs(40, [g[1], GD.v[0], 'g3', g[1]], 30, 90, .14, .28);
    blobs(90, [g[1], GD.v[0]], 8, 24, .12, .24);
    dots(5200, [GD.v[0], g[1], 'g3', g[1]], .7, 1.6, .25, .5);
    dots(120, ['y', 'w', 'p1', 'y1'], 1.4, 2.2, .85, 1);
  } else if (GD.kind == 'pebble') {
    blobs(40, [g[1], 't', 'm'], 30, 90, .14, .28);
    for (let j = 0; j < 40; j++) {
      x.globalAlpha = .1 + r() * .08;
      x.fillStyle = K('t2');
      const y0 = r() * 512, ph = r() * 6;
      for (let u = 0; u < 512; u += 2) x.fillRect(u, rlMod(y0 + 5 * Math.sin(u * Math.PI * 2 / 128 + ph), 512), 2, 1.6);
    }
    dots(3000, ['t2', 'm', 't'], .6, 1.4, .2, .45);
    dots(60, ['w', 'p1', 'n1'], 1.4, 2.4, .8, 1);
  } else if (GD.kind == 'drift') {
    blobs(50, ['c1', 'w2', 'c1'], 30, 100, .08, .18);
    dots(2000, ['w2', 'w3'], .6, 1.4, .15, .3);
    dots(300, ['w', 'c1'], .8, 1.4, .7, 1);
  } else if (GD.kind == 'slab') {
    blobs(40, ['v3', 'e3', 'k'], 20, 70, .1, .22);
    x.globalAlpha = .4;
    x.fillStyle = K('v3');
    for (let u = 0; u < 512; u += 64) x.fillRect(u, 0, 2, 512);
    for (let v = 0; v < 512; v += 64) x.fillRect(0, v, 512, 2);
    dots(1800, ['v3', 'k', 'e3'], .6, 1.4, .15, .35);
  } else {
    blobs(50, ['t', 'o2', g[1]], 20, 80, .12, .26);
    for (let j = 0; j < 1400; j++) {
      x.globalAlpha = .6 + r() * .4;
      x.fillStyle = K(['o', 'r', 'y', 'o2', 'n1'][j % 5]);
      x.beginPath();
      x.ellipse(5 + r() * 502, 5 + r() * 502, 2.4 + r() * 3, 1.2 + r() * 1.6, r() * 3, 0, 6.3);
      x.fill();
    }
  }
  x.globalAlpha = 1;
  // the land texture's average colour (what it is far away, where the land is drawn without it)
  const ld = x.getImageData(0, 0, 512, 512).data, av = [0, 0, 0];
  for (let j = 0; j < ld.length; j += 4 * 7) { av[0] += ld[j]; av[1] += ld[j + 1]; av[2] += ld[j + 2]; }
  const nn = ld.length / 28;
  return (RGL_GC[pl.id] = [c, l, av.map(v => v / nn / 255)]);
}
// the two textures on the GPU (the land's on texture unit 1)
function rgGroundTex(G, pl) {
  if (G.gpl === pl.id && G.gt) return G.gt;
  const gl = G.R.gl, pics = rgGroundPic(pl);
  G.gt = G.gt || gl.createTexture();
  G.lt = G.lt || gl.createTexture();
  for (let j = 0; j < 2; j++) {
    gl.bindTexture(gl.TEXTURE_2D, j ? G.lt : G.gt);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pics[j]);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  }
  G.gpl = pl.id;
  G.lav = pics[2];
  return G.gt;
}
// ---- the ground buffer: x, y, z, u, v, the lit colour faded by the haze, the haze, the gloss (RGL.ST floats a vertex) ----
function rgV(G, x, y, z, u, v, c, l, gs) {
  const f = G.f, T = G.T, t = Math.min(G.fm, Math.max(0, (z - G.f0) * G.fk)), k1 = l * (1 - t);
  let k = G.k;
  f[k++] = x; f[k++] = y; f[k++] = z; f[k++] = u; f[k++] = v; f[k++] = c[0] * T[0] * k1; f[k++] = c[1] * T[1] * k1; f[k++] = c[2] * T[2] * k1; f[k++] = t; f[k++] = gs;
  G.k = k;
}
// a quad a b c d (a to b across, a to d along), colour c lit by its slope (lit false: as it is); gs its gloss; the texture at each
// corner (none: the white corner, so the colour is c)
function rgQ(G, ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, c, lit, gs, ua, va, ub, vb, uc, vc, ud, vd) {
  if (G.k + 60 > G.ke) return;
  let l = 1;
  if (lit !== false) {
    const ux = dx - ax, uy = dy - ay, uz = dz - az, vx = bx - ax, vy = by - ay, vz = bz - az, L = G.L;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * (ax + cx) + ny * (ay + cy) + nz * (az + cz) > 0) { nx = -nx; ny = -ny; nz = -nz; } // the side the camera sees
    const nl = Math.hypot(nx, ny, nz) || 1;
    l = Math.min(1.25, (G.amb + (1 - G.amb) * Math.max(0, (nx * L[0] + ny * L[1] + nz * L[2]) / nl)) / G.l0);
  }
  if (gs == null) gs = 0;
  // (a quad of one colour goes in the buffer's one-colour part: drawn without reading the texture)
  const k = G.k, flat = ua == null;
  if (flat) { if (G.kf + 60 > RGL.LAND) return; G.k = G.kf; ua = ub = uc = ud = RGL_WU; va = vb = vc = vd = .5; }
  rgV(G, ax, ay, az, ua, va, c, l, gs); rgV(G, bx, by, bz, ub, vb, c, l, gs); rgV(G, cx, cy, cz, uc, vc, c, l, gs);
  rgV(G, ax, ay, az, ua, va, c, l, gs); rgV(G, cx, cy, cz, uc, vc, c, l, gs); rgV(G, dx, dy, dz, ud, vd, c, l, gs);
  if (flat) { G.kf = G.k; G.k = k; }
}
// a strip along the row from edge e0 to e1 between u0 and u1 (world units from the road's middle) at height h over the road
function rgS(G, e0, e1, u0, u1, h, c, lit, gs) {
  const ex = G.ex, ey = G.ey, ez = G.ez;
  rgQ(G, ex[e0] + u0, ey[e0] + h, ez[e0], ex[e0] + u1, ey[e0] + h, ez[e0], ex[e1] + u1, ey[e1] + h, ez[e1], ex[e1] + u0, ey[e1] + h, ez[e1], c, lit, gs);
}
// the same, but u in road half-widths of each edge (the road's own width changes along the track)
function rgSW(G, e0, e1, u0, u1, h, c, lit) {
  const ex = G.ex, ey = G.ey, ez = G.ez, w0 = G.ew[e0], w1 = G.ew[e1];
  rgQ(G, ex[e0] + u0 * w0, ey[e0] + h, ez[e0], ex[e0] + u1 * w0, ey[e0] + h, ez[e0], ex[e1] + u1 * w1, ey[e1] + h, ez[e1], ex[e1] + u0 * w1, ey[e1] + h, ez[e1], c, lit);
}
// an upright face along the row at x = u from the road (or uw road half-widths more), from height h0 to h1
function rgWall(G, e0, e1, s, uw, ux, h0, h1, c) {
  const ex = G.ex, ey = G.ey, ez = G.ez, xa = ex[e0] + s * (G.ew[e0] * uw + ux), xb = ex[e1] + s * (G.ew[e1] * uw + ux);
  rgQ(G, xa, ey[e0] + h0, ez[e0], xb, ey[e1] + h0, ez[e1], xb, ey[e1] + h1, ez[e1], xa, ey[e0] + h1, ez[e0], c);
}
const RGL_MIX = [0, 0, 0], RGL_MIX2 = [0, 0, 0], RGL_ONE = [1, 1, 1];
const rgMix = (a, b, t, o = RGL_MIX) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; };
// one row of the ground, from edge n to edge n + s (s > 1 far away, where one segment is a pixel or two)
function rgRow(G, R, n, s) {
  const st = R.st, T = st.T, N = T.n, RW = RL_ROADW, AK = G.AK, e0 = n, e1 = n + s, i = G.ei[n], i1 = G.ei[e1], fl = T.fl[i];
  let ok = 0;
  for (let q = 0; q < s; q++) ok |= G.ok[n + q];
  const fine = s == 1 && G.ys[e0] - G.ys[e1] >= 2 * R.v.k, C = G.cc, z0 = G.ez[e0], z1 = G.ez[e1], ex = G.ex, ey = G.ey, ew = G.ew;
  const DL = RGL.DL, J = z0 > 20000 ? RGL_JF : z0 > 8000 ? RGL_JM : RGL_JN, kw = .14 * RW, tun = fl & 1, va = (e0 - G.vb) / 8, vz = (e1 - G.vb) / 8;
  // water by bridges (the land dips to it), with the sky's sheen on it
  if (G.bd[i] > .01 || G.bd[i1] > .01) rgS(G, e0, e1, -150 * RW, 150 * RW, G.WL, C.wat, false, 1.3);
  // the land on both sides, from far out in to the kerb, textured where it is near enough to see it (far out, and far ahead, it is the
  // texture's own average colour: the same look for a cheap tablet's fewer texture reads)
  for (let sd = -1; sd <= 1; sd += 2) {
    for (let q = J.length - 1; q > 0; q--) {
      const j0 = J[q - 1], j1 = J[q], d0 = DL[j0], d1 = DL[j1];
      const xa0 = ex[e0] + sd * (ew[e0] + kw + d0 * RW), xa1 = ex[e0] + sd * (ew[e0] + kw + d1 * RW);
      const xb0 = ex[e1] + sd * (ew[e1] + kw + d0 * RW), xb1 = ex[e1] + sd * (ew[e1] + kw + d1 * RW);
      const c = d0 < 1.2 ? RGL_ONE : rgMix(RGL_ONE, C.gr, rgRamp(d0, 1.2, 12) * .8), a0 = ew[e0] + kw, a1 = ew[e1] + kw;
      if (d0 >= 2.6 || z0 > 9000) {
        const la = G.lav, cf = RGL_MIX2;
        cf[0] = c[0] * la[0]; cf[1] = c[1] * la[1]; cf[2] = c[2] * la[2];
        rgQ(G, xa0, ey[e0] + rgTh(G, i, sd, d0), z0, xa1, ey[e0] + rgTh(G, i, sd, d1), z0, xb1, ey[e1] + rgTh(G, i1, sd, d1), z1,
          xb0, ey[e1] + rgTh(G, i1, sd, d0), z1, cf, true, G.lg);
        continue;
      }
      if (G.kl - 60 < RGL.LAND) continue;
      // the land goes in its own part of the buffer, filled from its end backwards: drawn first, nearest first, so the land a hill hides
      // is turned away by the depth test before it is painted (its own texture)
      const k = G.k, ke = G.ke;
      G.k = G.kl - 60; G.ke = G.kl;
      rgQ(G, xa0, ey[e0] + rgTh(G, i, sd, d0), z0, xa1, ey[e0] + rgTh(G, i, sd, d1), z0, xb1, ey[e1] + rgTh(G, i1, sd, d1), z1,
        xb0, ey[e1] + rgTh(G, i1, sd, d0), z1, c, true, G.lg, sd * (a0 + d0 * RW) * RGL_LU, va, sd * (a0 + d1 * RW) * RGL_LU, va,
        sd * (a1 + d1 * RW) * RGL_LU, vz, sd * (a1 + d0 * RW) * RGL_LU, vz);
      G.kl -= 60; G.k = k; G.ke = ke;
    }
  }
  // bridge pillars down to the water (every 5th segment)
  if (fl & 2 && i % 5 == 0) for (let sd = -1; sd <= 1; sd += 2) {
    const x = ex[e0] + sd * ew[e0] * .7, y = ey[e0];
    rgQ(G, x - .07 * RW, y + G.WL, z0 + 1, x + .07 * RW, y + G.WL, z0 + 1, x + .07 * RW, y - 120 * AK, z0 + 1, x - .07 * RW, y - 120 * AK, z0 + 1, C.wa);
  }
  // the road's sides: a deck edge on bridges, a bank down to low land, a wall up to high land (a cutting before a tunnel)
  for (let sd = -1; sd <= 1; sd += 2) {
    const h0 = rgTh(G, i, sd, 0), h1 = rgTh(G, i1, sd, 0);
    if (fl & 2) rgWall(G, e0, e1, sd, 1, kw, -140 * AK, 0, C.lb);
    else if (h0 < -5 || h1 < -5) rgQ(G, ex[e0] + sd * (ew[e0] + kw), ey[e0] + Math.min(0, h0), z0, ex[e1] + sd * (ew[e1] + kw), ey[e1] + Math.min(0, h1), z1,
      ex[e1] + sd * (ew[e1] + kw), ey[e1], z1, ex[e0] + sd * (ew[e0] + kw), ey[e0], z0, C.e);
    else if (h0 > 5 || h1 > 5) rgQ(G, ex[e0] + sd * (ew[e0] + kw), ey[e0], z0, ex[e1] + sd * (ew[e1] + kw), ey[e1], z1,
      ex[e1] + sd * (ew[e1] + kw), ey[e1] + Math.max(0, h1), z1, ex[e0] + sd * (ew[e0] + kw), ey[e0] + Math.max(0, h0), z0, C.wa);
  }
  // over a tunnel: the hill's top across the road (under the tunnel's roof, seen only from outside)
  if (tun) {
    const h0 = rgTh(G, i, 1, 2.6), h1 = rgTh(G, i1, 1, 2.6);
    rgQ(G, ex[e0] - ew[e0] - kw, ey[e0] + h0, z0, ex[e0] + ew[e0] + kw, ey[e0] + h0, z0, ex[e1] + ew[e1] + kw, ey[e1] + h1, z1,
      ex[e1] - ew[e1] - kw, ey[e1] + h1, z1, C.gf);
  }
  if (ok) {
    // the kerbs: a raised edge with a rounded top (a face up from the road, a top falling to the land, a little face down to it), in
    // blocks from the texture; then the road: one textured surface with its painted lines and its sheen
    const hk = .03 * RW * AK, kr = .45 * kw, ku = RGL_KU0 + (RGL_KU1 - RGL_KU0) * .45, ka = va, kz = vz;
    for (let sd = -1; sd <= 1; sd += 2) {
      const a0 = ex[e0] + sd * ew[e0], a1 = ex[e1] + sd * ew[e1];
      rgQ(G, a0, ey[e0], z0, a0 + sd * kr, ey[e0] + hk, z0, a1 + sd * kr, ey[e1] + hk, z1, a1, ey[e1], z1, RGL_ONE, true, .25, RGL_KU0, ka, ku, ka, ku, kz, RGL_KU0, kz);
      rgQ(G, a0 + sd * kr, ey[e0] + hk, z0, a0 + sd * kw, ey[e0] + hk * .35, z0, a1 + sd * kw, ey[e1] + hk * .35, z1, a1 + sd * kr, ey[e1] + hk, z1, RGL_ONE, true, .25,
        ku, ka, RGL_KU1, ka, RGL_KU1, kz, ku, kz);
      rgWall(G, e0, e1, sd, 1, kw, 0, hk * .35, C.kd);
    }
    rgQ(G, ex[e0] - ew[e0], ey[e0], z0, ex[e0] + ew[e0], ey[e0], z0, ex[e1] + ew[e1], ey[e1], z1, ex[e1] - ew[e1], ey[e1], z1, RGL_ONE, true, G.rg,
      RGL_RU0, va, RGL_RU1, va, RGL_RU1, vz, RGL_RU0, vz);
    if (fine) {
      const sf = T.sfAt[i], rr = T.rw[i];
      if (sf) for (const [a, b, k] of sf) rgS(G, e0, e1, Math.max(a, -rr - .1) * RW, Math.min(b, rr + .1) * RW, RGL_UP, rgMix(C.da, C['s' + k], k == 's' ? .9 : k == 'p' ? .7 : .85), false, k == 'p' ? 1.6 : k == 'i' ? 1.2 : 0);
      if (i == RL_START || i == RL_START + 1) for (let q = 0; q < 8; q++) rgSW(G, e0, e1, -1 + q / 4, -.75 + q / 4, RGL_UP, (q + i) & 1 ? C.w : C.k, false);
      const px = T.padAt[i];
      if (px != null) { rgS(G, e0, e1, (px - .22) * RW, (px + .22) * RW, RGL_UP, i & 1 ? C.pa : C.pb, false, .4); rgS(G, e0, e1, (px - .1) * RW, (px + .1) * RW, RGL_UP * 2, i & 1 ? C.pb : C.pa, false, .4); }
    }
  }
  // street lamps at night light the road under them (a pool each, added after the ground)
  if (G.night && T.pr[i] && G.nl < 12 && z0 < 12000) {
    const pr = T.pr[i];
    for (let j = 0; j < pr.length; j += 2) if (pr[j] == 'lamp' && G.nl < 12) { const o = G.nl++ * 4; G.lp[o] = ex[e0] + RW * pr[j + 1] * .62; G.lp[o + 1] = ey[e0] + RGL_UP; G.lp[o + 2] = z0; G.lp[o + 3] = .8 * RW; }
  }
  // rails or walls on both sides: lit boxes, the post colour with a light top (no stripes)
  if (fl & 4 && !tun) {
    const h = .16 * RW * AK;
    for (let sd = -1; sd <= 1; sd += 2) {
      rgWall(G, e0, e1, sd, 1, .14 * RW, 0, h, C.lbd);
      rgWall(G, e0, e1, sd, 1, .1 * RW, 0, h * .55, C.lb);
      rgWall(G, e0, e1, sd, 1, .1 * RW, h * .55, h, C.la);
      rgQ(G, ex[e0] + sd * (ew[e0] + .1 * RW), ey[e0] + h, z0, ex[e0] + sd * (ew[e0] + .14 * RW), ey[e0] + h, z0,
        ex[e1] + sd * (ew[e1] + .14 * RW), ey[e1] + h, z1, ex[e1] + sd * (ew[e1] + .1 * RW), ey[e1] + h, z1, C.lat);
    }
  }
  // the split's divider: a low wall with a top (the face nearer the camera drawn last)
  if (T.dv[i]) {
    const h = .14 * RW * AK, sd = ex[e0] > 0 ? -1 : 1;
    rgWall(G, e0, e1, sd, 0, .14 * RW, 0, h, C.lb);
    rgWall(G, e0, e1, -sd, 0, .14 * RW, 0, h, C.lb);
    rgS(G, e0, e1, -.14 * RW, .14 * RW, h, C.la);
    if (!T.dv[rlMod(i - 1, N)]) rgQ(G, ex[e0] - .14 * RW, ey[e0], z0, ex[e0] + .14 * RW, ey[e0], z0, ex[e0] + .14 * RW, ey[e0] + h, z0, ex[e0] - .14 * RW, ey[e0] + h, z0, C.lb);
  }
  // a tunnel: walls, the roof, a lamp on each wall every 4th segment
  if (tun) {
    const h = 1.25 * RW * AK, wc = C.wa;
    for (let sd = -1; sd <= 1; sd += 2) rgWall(G, e0, e1, sd, 1, .1 * RW, 0, h, wc);
    rgQ(G, ex[e0] - ew[e0] - .1 * RW, ey[e0] + h, z0, ex[e0] + ew[e0] + .1 * RW, ey[e0] + h, z0, ex[e1] + ew[e1] + .1 * RW, ey[e1] + h, z1,
      ex[e1] - ew[e1] - .1 * RW, ey[e1] + h, z1, rgMix(C.wb, C.k, .35), false);
    if (fine && i % 4 == 0) for (let sd = -1; sd <= 1; sd += 2) {
      const x0 = ex[e0] + sd * (ew[e0] + .09 * RW), x1 = ex[e1] + sd * (ew[e1] + .09 * RW), y0 = ey[e0] + h * .72, y1 = ey[e1] + h * .72;
      rgQ(G, x0, y0, z0, x0 + (x1 - x0) * .5, y0 + (y1 - y0) * .5, z0 + (z1 - z0) * .5, x0 + (x1 - x0) * .5, y0 + (y1 - y0) * .5 + .05 * RW * AK, z0 + (z1 - z0) * .5,
        x0, y0 + .05 * RW * AK, z0, C.lamp, false);
    }
  }
  // a tunnel's mouth: a stone face in the hill round the opening (left, right and over it), a dark rim
  for (let q = 0; q < s; q++) {
    const iq = G.ei[n + q];
    if (!(T.fl[iq] & 1) || T.fl[rlMod(iq - 1, N)] & 1) continue;
    const e = n + q, x = ex[e], y = ey[e], z = G.ez[e] - 2, a = ew[e] + .1 * RW, b = a + 2.2 * RW, h = 1.25 * RW * AK, top = Math.max(h + .9 * RW * AK, rgTh(G, iq, 1, 2.6));
    rgQ(G, x - b, y, z, x - a, y, z, x - a, y + top, z, x - b, y + top, z, C.wa);
    rgQ(G, x + a, y, z, x + b, y, z, x + b, y + top, z, x + a, y + top, z, C.wa);
    rgQ(G, x - a, y + h, z, x + a, y + h, z, x + a, y + top, z, x - a, y + top, z, C.wa);
    const r = .12 * RW;
    rgQ(G, x - b, y + top - .05 * RW * AK, z - 1, x + b, y + top - .05 * RW * AK, z - 1, x + b, y + top, z - 1, x - b, y + top, z - 1, C.gf, false);
    rgQ(G, x - a - r, y, z - 1, x - a, y, z - 1, x - a, y + h + r * AK, z - 1, x - a - r, y + h + r * AK, z - 1, C.wb);
    rgQ(G, x + a, y, z - 1, x + a + r, y, z - 1, x + a + r, y + h + r * AK, z - 1, x + a, y + h + r * AK, z - 1, C.wb);
    rgQ(G, x - a - r, y + h, z - 1, x + a + r, y + h, z - 1, x + a + r, y + h + r * AK, z - 1, x - a - r, y + h + r * AK, z - 1, C.wb);
  }
}
const RGL_JN = [0, 1, 2, 3, 5, 7, 8], RGL_JM = [0, 2, 4, 6, 8], RGL_JF = [0, 4, 8];
// GFX-RALLY: how far the things painted on the road (puddles, sand, ice, pads, the start line) lie over it: enough that the depth test
// keeps them in front of the road even with a 16-bit depth buffer, far too little to see
const RGL_UP = 6;
// draw part of the ground buffer with the ground's program (first and n in vertices; fog and sheen colours as set)
function rgGnd(G, VP, first, n, F, K, tex, P) {
  const X = G.R, gl = X.gl, u = P.u, S = RGL.ST * 4;
  gl.useProgram(P.p);
  X.cur = null; // GLX sets its own program again on its next draw
  gl.bindBuffer(gl.ARRAY_BUFFER, G.gm.b);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, S, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, S, 12);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, S, 20);
  gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, S, 32);
  gl.uniformMatrix4fv(u.uMVP, false, VP);
  gl.uniform3f(u.uL, G.L[0], G.L[1], G.L[2]);
  gl.uniform3f(u.uF, F[0], F[1], F[2]);
  gl.uniform3f(u.uK, K[0], K[1], K[2]);
  if (tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(u.uS, 0); }
  gl.drawArrays(gl.TRIANGLES, first, n);
  gl.disableVertexAttribArray(3);
  X.draws++;
}
// GFX-RALLY: a cloud's round puffs (x, y, r in a 224 x 96 box) and its flat base (x, y, w, h); drawn as triangle fans in screen pixels
// (rgCloud), white mixed with the sky behind it (the old pictures were drawn at 80 % over the sky), a little more of the sky at the rim
const RGL_CLOUD = [[60, 62, 30], [104, 48, 40], [150, 60, 32], [180, 70, 22], [36, 74, 18]], RGL_CBASE = [36, 62, 150, 30], RGL_CSEG = 14;
function rgCloud(G, x0, y0, cw, ch, hz) {
  const f = G.cf, k1 = cw / 224, s0 = G.s0, s1 = G.s1, wt = G.cc.w;
  const col = (y, m, o) => { const a = Math.max(0, Math.min(1, y / hz)); for (let q = 0; q < 3; q++) o[q] = (s0[q] + (s1[q] - s0[q]) * a) * (1 - m) + wt[q] * m; return o; };
  const ci = col(y0, .8, G.ca), cr = col(y0 + ch * .3, .66, G.cb);
  const put = (x, y, c) => { let k = G.cn; f[k++] = x; f[k++] = y; f[k++] = 0; f[k++] = c[0]; f[k++] = c[1]; f[k++] = c[2]; f[k++] = 1; G.cn = k; };
  const bx = x0 - cw / 2 + RGL_CBASE[0] * k1, by = y0 - ch / 2 + RGL_CBASE[1] * k1, bw = RGL_CBASE[2] * k1, bh = RGL_CBASE[3] * k1;
  put(bx, by, ci); put(bx + bw, by, ci); put(bx + bw, by + bh, cr); put(bx, by, ci); put(bx + bw, by + bh, cr); put(bx, by + bh, cr);
  for (const [a, b, r] of RGL_CLOUD) {
    const cx = x0 - cw / 2 + a * k1, cy = y0 - ch / 2 + b * k1, rr = r * k1;
    for (let s = 0; s < RGL_CSEG; s++) {
      const a0 = s / RGL_CSEG * Math.PI * 2, a1 = (s + 1) / RGL_CSEG * Math.PI * 2;
      put(cx, cy - rr * .15, ci); put(cx + Math.cos(a0) * rr, cy + Math.sin(a0) * rr, cr); put(cx + Math.cos(a1) * rr, cy + Math.sin(a1) * rr, cr);
    }
  }
}
// ---- sprites: one atlas of the place's things, the rivals (their bodies and their wheels), the sun, a shadow, a cloud, a glow, a
// puff, a skid mark, a flame and the trail's pieces ----
function rgAtlas(G, R) {
  if (G.at) return true;
  const st = R.st, pl = st.T.pl, r = rlPeek();
  if (!G.want) {
    G.want = [];
    for (const k of new Set(pl.props.map(p => p[0]).concat(['arch', 'sparkle', 'lamp', 'cone', 'pstar', 'bubble', pl.roll, pl.crit || 'duck']))) {
      const P = RL_PROPS[k];
      G.want.push(['pr-' + k, rlSprite('pr-' + k, P.vb[0], P.vb[1], P.art(), Math.min(256, Math.max(64, P.wr * 190))), P.wr]);
    }
    for (const rv of RL_RIVALS) G.want.push(['rv-' + rv.id, rlSprite('rv-' + rv.id, 120, 84, rlCarArt('kart', rv.car, '', rv.id), 224)]);
    G.want.push(['flame', rlSprite('flame', 40, 60, RL_FLAME_ART(), 64)]);
    G.want.push(['sky', rlSprite('sky-' + pl.id, 100, 100, RL_SKY[pl.id](), 160)]);
    if (r.trail && RL_TRAIL_ART[r.trail]) RL_TRAIL_ART[r.trail]().forEach((a, i) => G.want.push(['tr' + i, rlSprite('tr-' + r.trail + i, 40, 40, a, 64)]));
    const P = RL_PROPS.gate;
    G.gs = rlSprite('pr-gate', P.vb[0], P.vb[1], P.art(), 512);
  }
  if (G.want.some(w => !w[1].c) || !G.gs.c) return false;
  // shelves of cells (6 pixels apart, so a mipmap does not mix two), smaller when they do not fit
  const A = RGL.AT, c = document.createElement('canvas');
  c.width = c.height = A;
  const x = c.getContext('2d'), cells = G.want.map(([k, s]) => [k, s.c, /^(pr|rv)-/.test(k) ? rlBox(s) : null]);
  const mk = (w, h, f) => { const q = document.createElement('canvas'); q.width = w; q.height = h; f(q.getContext('2d'), w, h); return q; };
  // GFX-RALLY: the soft cells fade by their see-through-ness only (rlSoft), so they have no grey rim
  const soft = (w, h, col, f) => rlSoft(w, h, rlCol(col), f);
  cells.push(['shadow', soft(96, 48, 'k', g => { const r = g.createRadialGradient(48, 24, 1, 48, 24, 24); r.addColorStop(0, rlCol('k')); r.addColorStop(1, 'transparent'); g.setTransform(2, 0, 0, 1, -48, 0); return r; })]);
  cells.push(['glow', soft(64, 64, 'y1', g => { const r = g.createRadialGradient(32, 32, 1, 32, 32, 31); r.addColorStop(0, rlCol('y1')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['cloud', mk(224, 96, (y) => { y.fillStyle = rlCol('w'); for (const [a, b, rr] of [[60, 62, 30], [104, 48, 40], [150, 60, 32], [180, 70, 22], [36, 74, 18]]) { y.beginPath(); y.arc(a, b, rr, 0, 7); y.fill(); }
    y.fillRect(36, 62, 150, 30); })]);
  // GFX-RALLY: a soft white puff (tinted per kind as it is drawn) and a skid mark (dark across its middle, soft at its sides)
  cells.push(['puff', soft(64, 64, 'w', g => { const r = g.createRadialGradient(30, 29, 1, 32, 32, 31); r.addColorStop(0, rlCol('w')); r.addColorStop(.5, rlCol('w')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['streak', soft(64, 8, 'w', g => { const r = g.createLinearGradient(0, 0, 64, 0); r.addColorStop(0, 'transparent'); r.addColorStop(.25, rlCol('w')); r.addColorStop(.75, rlCol('w')); r.addColorStop(1, 'transparent'); return r; })]);
  cells.push(['skid', soft(16, 32, 'k', g => { const r = g.createLinearGradient(0, 0, 16, 0); r.addColorStop(0, 'transparent'); r.addColorStop(.3, rlCol('k')); r.addColorStop(.7, rlCol('k')); r.addColorStop(1, 'transparent'); return r; })]);
  let k = 1;
  for (; k > .4; k *= .85) {
    let px = 6, py = 6, rh = 0, fit = true;
    const pos = [];
    for (const [, cv, bb] of cells.slice().sort((a, b) => b[1].height * (b[2] ? b[2][3] - b[2][1] : 1) - a[1].height * (a[2] ? a[2][3] - a[2][1] : 1))) {
      const w = Math.ceil(cv.width * k * (bb ? bb[2] - bb[0] : 1)), h = Math.ceil(cv.height * k * (bb ? bb[3] - bb[1] : 1));
      if (px + w + 6 > A) { px = 6; py += rh + 8; rh = 0; }
      if (py + h + 6 > A) { fit = false; break; }
      pos.push([cv, px, py, w, h, bb]);
      px += w + 8; rh = Math.max(rh, h);
    }
    if (!fit) continue;
    G.cell = {};
    for (const [cv, px2, py2, w, h, bb] of pos) {
      const key = cells.find(q => q[1] === cv)[0];
      if (bb) {
        // GFX-RALLY: a sprite stands in the atlas cut to the part with anything in it; its cell keeps where that part is in the whole
        // picture (u[5] to u[8]), so rgBB draws only those pixels
        x.drawImage(cv, bb[0] * cv.width, bb[1] * cv.height, (bb[2] - bb[0]) * cv.width, (bb[3] - bb[1]) * cv.height, px2, py2, w, h);
        G.cell[key] = [px2 / A, py2 / A, (px2 + w) / A, (py2 + h) / A, cv.height / cv.width, bb[0], bb[1], bb[2], bb[3]];
      } else {
        x.drawImage(cv, px2, py2, w, h);
        G.cell[key] = [px2 / A, py2 / A, (px2 + w) / A, (py2 + h) / A, cv.height / cv.width];
      }
    }
    break;
  }
  if (!G.cell) return false;
  const gl = G.R.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  G.at = t;
  G.wr = {};
  for (const [k2, , wr] of G.want) if (wr) G.wr[k2] = wr;
  G.trc = G.want.filter(w => /^tr\d/.test(w[0])).map(w => G.cell[w[0]]);
  G.gc = document.createElement('canvas');
  G.gc.width = G.gs.c.width; G.gc.height = G.gs.c.height;
  return true;
}
// the boost gate's picture with the three answers written on its boards (made again when the question changes)
function rgGate(G, R) {
  const q = R.st.q || null;
  if (G.gq === q && G.gate) return G.gate;
  const c = G.gc, x = c.getContext('2d'), w = c.width, h = c.height;
  x.clearRect(0, 0, w, h);
  x.drawImage(G.gs.c, 0, 0, w, h);
  if (q) {
    x.fillStyle = rlCol('k');
    x.font = `700 ${Math.round(h * .3)}px Andika, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    q.opts.forEach((o, i) => x.fillText(String(o), w * [77, 150, 223][i] / 300, h * 47 / 112));
  }
  c._dirty = true;
  G.gq = q;
  return (G.gate = GLX.tex(G.R, 'gate', c));
}
// a sprite standing at (x, y, z) (camera space, its bottom middle), ww world units wide, ar its height / width as drawn, turned by
// a (screen radians, as the 2D look turns it) round its middle; cell its atlas rectangle; tint r g b, alpha al. The corners are
// placed in screen pixels first (the 2D look's turn), then taken back to camera space at the sprite's depth.
function rgBB(G, x, y, z, ww, ar, a, u, r, g, b, al) {
  const B = G.B;
  if (B.n >= B.max || z < RGL.near) return;
  const zx = z / G.KX, zy = z / G.KY, w = ww / zx, h = w * ar, f = B.f, c = Math.cos(a), sn = Math.sin(a), my = y + h / 2 * zy;
  // (a cell cut to its picture's filled part: only that part, in its place)
  let hw = w / 2, hh = h / 2, ox = 0, oy = 0;
  if (u.length > 5) { ox = ((u[5] + u[7]) / 2 - .5) * w; oy = ((u[6] + u[8]) / 2 - .5) * h; hw = (u[7] - u[5]) * w / 2; hh = (u[8] - u[6]) * h / 2; }
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], px = ox + (cn & 1 ? hw : -hw), py = oy + (cn & 2 ? hh : -hh);
    f[k++] = x + (px * c - py * sn) * zx; f[k++] = my - (px * sn + py * c) * zy; f[k++] = z;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = r; f[k++] = g; f[k++] = b; f[k++] = al;
  }
  B.n++;
}
const RGL_TRI = [0, 1, 3, 0, 3, 2]; // corners: bit 1 right, bit 2 bottom (screen)
// a flat quad on the ground at (x, y, z): sw wide, sd deep (a soft shadow)
function rgFlat(G, x, y, z, sw, sd, u, al) {
  const B = G.B;
  if (B.n >= B.max || z - sd / 2 < RGL.near) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v];
    f[k++] = x + (cn & 1 ? sw : -sw) / 2; f[k++] = y; f[k++] = z + (cn & 2 ? -sd : sd) / 2;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
// GFX-RALLY: a ribbon on the ground from (ax, ay, az) to (bx, by, bz), hw half wide across x (a skid mark), tinted c, alpha al
function rgFQ(G, ax, ay, az, bx, by, bz, hw, u, c, al) {
  const B = G.B;
  if (B.n >= B.max || az < RGL.near || bz < RGL.near) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], far = cn & 2 ? 0 : 1;
    f[k++] = (far ? bx : ax) + (cn & 1 ? hw : -hw); f[k++] = far ? by : ay; f[k++] = far ? bz : az;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = c[0]; f[k++] = c[1]; f[k++] = c[2]; f[k++] = al;
  }
  B.n++;
}
// a quad in screen pixels (the 2D look's coordinates): middle (x, y), w x h, turned by a
function rgSQ(G, x, y, w, h, a, u, al) {
  const B = G.B;
  if (B.n >= B.max) return;
  const f = B.f, c = Math.cos(a), sn = Math.sin(a), hw = w / 2, hh = h / 2;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], px = cn & 1 ? hw : -hw, py = cn & 2 ? hh : -hh;
    f[k++] = x + px * c - py * sn; f[k++] = y + px * sn + py * c; f[k++] = 0;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
function rgFlush(G, mvp, tex) { if (G.B.n) { G.O.spr.tex = tex; GLX.bflush(G.R, G.B, mvp, tex, G.O.spr); } }
// the trail's pieces (rlTrail moves them; here they are drawn under the car, in screen pixels)
function rgTrailPut(G, k, x, y, sz, a) { const u = G.trc && G.trc[k]; if (u) rgSQ(G, x, y, sz, sz, 0, u, a); }
const RGL_FULL = [0, 0, 1, 1];
// the row of the 2D look's car list a car at distance d is drawn in (just in front of the camera: the first)
function rgRowOf(d, camD, frac) { const u = (d - camD) / RL_SEG + frac; return u < 1 && u > .4 ? 1 : Math.floor(u); }
// the haze of a sprite at depth z (it fades into the hazy distance, more in Fog)
const rgHaze = (G, z) => 1 - Math.min(G.fm, Math.max(0, (z - G.f0) * G.fk)) * .95;
// GFX-RALLY: a point in track space (d along the track, x in road half-widths from the middle line, h up) in camera space, into
// G.pp (x, y, z); false when it is not on the rows drawn
function rgAt(G, d, x, h, camD, frac, D) {
  const u = (d - camD) / RL_SEG + frac, n = Math.floor(u), f = u - n, ex = G.ex, ey = G.ey, ez = G.ez;
  if (n < 0 || n >= D) return false;
  G.pp[0] = ex[n] + (ex[n + 1] - ex[n]) * f + RL_ROADW * x;
  G.pp[1] = ey[n] + (ey[n + 1] - ey[n]) * f + h * G.AK;
  G.pp[2] = ez[n] + (ez[n + 1] - ez[n]) * f;
  return true;
}
// the projection (camera space to clip space, column-major): the 2D look's own, x at W / 2 + KX x / z and y at hz - KY y / z (game
// pixels), shifted by a crash's shake sh as rlDraw shifts its canvas (sy: its own up-down shift, sh * .3 when not given); w = z,
// depth -1 at RGL.near and 1 at RGL.far
function rgVP(o, W, H, hz, KX, KY, sh, sy) {
  const n = RGL.near, f = RGL.far;
  o.fill(0);
  o[0] = 2 * KX / W; o[5] = 2 * KY / H; o[8] = 2 * sh / W; o[9] = 1 - 2 * (hz + (sy == null ? sh * .3 : sy)) / H; o[10] = (f + n) / (f - n); o[11] = 1; o[14] = -2 * f * n / (f - n);
  return o;
}
// sizes, colours and the screen meshes for this screen (rlSize makes a new R.v on a resize)
function rgScreen(G, R) {
  const X = G.R, V = R.v, st = R.st, pl = st.T.pl, wx = st.W, W = V.W, H = V.H, hz = V.hz, mood = R.mood || rlMood(1);
  G.W = W; G.H = H; G.V = V; G.KX = V.KX; G.KY = V.KY; G.AK = V.KX / V.KY;
  const sky = !pl.night && wx.sky ? wx.sky : pl.sky, s0 = rgC(G, 'sc-' + sky[0]), s1 = rgC(G, 'sc-' + sky[1]);
  const cc = {};
  for (const [k, v] of [['g0', pl.grass[0]], ['da', pl.road[0]], ['w', 'w'], ['k', 'k2'], ['pa', 'o'], ['pb', 'y'], ['la', pl.rail[0]], ['lb', pl.rail[1]], ['wa', pl.wall[0]],
    ['wb', pl.wall[1]], ['wat', pl.water], ['sp', 'c'], ['ss', 't'], ['si', 'c1'], ['e', 'e3'], ['lamp', 'y1']]) cc[k] = rgC(G, v);
  cc.gf = { meadow: rgC(G, 'g2'), beach: rgC(G, 't'), snow: rgC(G, 'w2'), city: rgC(G, 'v3'), woods: rgC(G, 'o2') }[pl.id] || cc.g0;
  // GFX-RALLY: the land's texture is in the place's own colours; far away it turns toward gf (gr: gf as a share of g0)
  cc.gr = [0, 1, 2].map(j => Math.min(1.6, cc.gf[j] / Math.max(.05, cc.g0[j])));
  cc.kd = GLX.mix(rgC(G, pl.rumble[0]), cc.k, .45);
  cc.lbd = GLX.mix(cc.lb, cc.k, .25);
  cc.lat = GLX.mix(cc.la, cc.w, .3);
  G.cc = cc;
  G.s0 = s0; G.s1 = s1; G.ca = [0, 0, 0]; G.cb = [0, 0, 0];
  // the light: the race's sun, a lower light at night; the ground's own haze toward the sky's horizon colour
  G.L = mood.L; G.T = mood.tint; G.amb = pl.night ? .72 : .58; G.l0 = G.amb + (1 - G.amb) * Math.max(0, G.L[1]);
  G.F = s1; G.f0 = wx.fog ? 1200 : 5000; G.fm = wx.fog ? .94 : pl.night ? .55 : .62; G.fk = 1 / (wx.fog ? 6500 : 26000);
  G.amp = ({ meadow: 1, beach: .35, snow: 1.35, city: 0, woods: 1.1 }[pl.id] || 0) * mood.hill; G.ph = mood.ph;
  G.Hm = 2.15 * RL_ROADW * G.AK; G.WL = -420; G.WD = -600;
  // the sheen: the sky's horizon colour (warmer toward the sun), stronger on a wet road; the road's, the land's gloss
  const wet = wx.fall == 'rain';
  G.K = GLX.mulc(GLX.mix(s1, rgC(G, 'y1'), pl.night ? .05 : .2), pl.night ? .5 : .62);
  G.Z0 = [0, 0, 0];
  G.rg = wet ? 1.15 : pl.night ? .55 : .42;
  G.lg = pl.id == 'snow' || wx.fall == 'snow' ? .35 : wet ? .12 : 0;
  G.night = !!pl.night;
  G.pc = RL_FX_COL(pl).map(k => rgC(G, k));
  G.ink = rgC(G, 'k');
  // the sky (screen pixels): the gradient down to the horizon (the ground covers everything under it); a haze band over the painted
  // layers
  const o = [], A = (c, a) => [c[0], c[1], c[2], a], hb = [];
  GLX.quad(o, 'grad', [-40, -40, 0], [W + 40, -40, 0], [W + 40, hz + 2, 0], [-40, hz + 2, 0], A(s0, 1), A(s0, 1), A(s1, 1), A(s1, 1));
  const fog = !!wx.fog, y0 = hz - H * (fog ? .1 : .02), y1 = hz + H * (fog ? .06 : .03), al = fog ? .85 : .7;
  GLX.quad(hb, 'grad', [-40, y0, 0], [W + 40, y0, 0], [W + 40, hz, 0], [-40, hz, 0], A(s1, 0), A(s1, 0), A(s1, al), A(s1, al));
  GLX.quad(hb, 'grad', [-40, hz, 0], [W + 40, hz, 0], [W + 40, y1, 0], [-40, y1, 0], A(s1, al), A(s1, al), A(s1, 0), A(s1, 0));
  for (const m of [G.sky, G.haze]) GLX.free(X, m);
  G.sky = GLX.arr(X, 'grad', o); G.haze = GLX.arr(X, 'grad', hb);
  G.SCR.set(GLX.screen(W, H, 0));
  G.fq = 0; // the WebGL canvas is sized again
}
function rgFrame(R) {
  const G = R.gl;
  if (!G || G.off) return false;
  const X = G.R, gl = X.gl;
  if (X.lost || gl.isContextLost()) { rlGlDrop(R, 'lost'); return false; }
  const V = R.v, st = R.st, T = st.T, N = T.n, P = st.P, wx = st.W, calm = R.calm, t = R.t || 0, F = R.fx;
  if (!V || !V.me.c || !V.meW.c || !V.far.c || !V.near.c || !V.sun.c) return false;
  if (!rgAtlas(G, R)) return false;
  rgTrackOf(G, T, R.mood);
  rgGroundTex(G, T.pl);
  if (G.V !== V) rgScreen(G, R);
  if (G.fq !== G.q) { GLX.fit(G.cv, { dpr: 1.5, px: 1.2e6, q: G.q }); G.fq = G.q; }
  const W = V.W, H = V.H, hz = V.hz, D = Math.min(wx.fog ? 80 : RL_DRAW, G.ex.length - 3), RW = RL_ROADW, AK = G.AK, mood = R.mood, cell = G.cell, O = G.O;
  // the camera: a crash's shake and the bumps' (rlFx); a wider view while a zoom lasts
  const sh = !calm && R.shake > 0 ? Math.sin(t * 70) * R.shake * 20 * V.k : 0, shx = sh + F.shx, shy = sh * .3 + F.shy;
  G.KX = V.KX * F.zf; G.KY = V.KY * F.zf;
  gl.viewport(0, 0, G.cv.width, G.cv.height);
  X.draws = 0;
  const VP = rgVP(G.VP, W, H, hz, G.KX, G.KY, shx, shy), f0 = RGL.far;
  // the edges of the segments ahead, exactly as the 2D look finds them (rlDraw), in camera space
  const ex = G.ex, ey = G.ey, ez = G.ez, ew = G.ew, ei = G.ei, ys = G.ys, okr = G.ok;
  const camD = P.d - RL_PZ, base = Math.floor(camD / RL_SEG), frac = camD / RL_SEG - base;
  let x = 0, dx = -T.cv[rlMod(base, N)] * frac;
  for (let e = 0; e <= D + 1; e++) { ex[e] = x; x += dx; dx += T.cv[rlMod(base + e, N)]; }
  const ep = RL_PZ / RL_SEG + frac, eq = Math.floor(ep);
  const camX = ex[eq] + (ex[eq + 1] - ex[eq]) * (ep - eq) + P.x * RW;
  const pi = rlMod(Math.floor(P.d / RL_SEG), N), pf = P.d / RL_SEG - Math.floor(P.d / RL_SEG);
  const camY = RL_CAMH + T.hy[pi] + (T.hy[(pi + 1) % N] - T.hy[pi]) * pf;
  for (let e = 0; e <= D + 1; e++) {
    const i = rlMod(base + e, N);
    ex[e] -= camX; ez[e] = (e - frac) * RL_SEG; ey[e] = T.hy[i] - camY; ew[e] = RW * T.rw[i]; ei[e] = i;
    ys[e] = ez[e] > 1 ? hz - ey[e] * G.KY / ez[e] : 1e9;
  }
  // GFX-RALLY: the textures run along the track from a segment that is a multiple of 8 (vb, so the lane dashes keep their place)
  G.vb = -rlMod(base, 8);
  // a row behind a hill top is not drawn (the 2D look's clip line): its road is hidden by a nearer one
  let maxy = H;
  for (let n = 1; n < D; n++) { okr[n] = 0; const y1 = ys[n], y2 = ys[n + 1]; if (y2 >= maxy || y2 >= y1) continue; okr[n] = 1; maxy = y2; }
  // ---- behind: the sky, the sun and clouds, the painted layers, the haze ----
  gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
  gl.clearColor(G.F[0], G.F[1], G.F[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  GLX.draw(X, G.sky, G.SCR);
  // GFX-RALLY: the clouds are flat shapes in the sky's own colours (round puffs on a flat base; one plain colour a pixel, no picture to
  // read and nothing to blend: far cheaper for a tablet than the cloud pictures they replace)
  if (!wx.fall && !wx.fog && !T.pl.night) {
    G.cn = 0;
    for (let j = 0; j < 4; j++) {
      const cw = W * (.22 + .1 * ((j + mood.cl * 7) % 3)), ch = cw * 96 / 224, span = W + cw * 2;
      rgCloud(G, rlMod(W * ((mood.cl * 3.7 + j * .29) % 1) - R.bgx * W * .06 + t * W * .004 * (1 + j % 2), span) - cw, hz * (.16 + .17 * ((j * 7 + Math.floor(mood.cl * 9)) % 4) / 3), cw, ch, hz);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, G.cm.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, G.cf.subarray(0, G.cn));
    O.cl.n = G.cn / 7; GLX.draw(X, G.cm, G.SCR, O.cl);
  }
  gl.enable(gl.BLEND);
  // HERO-RALLY: the sun and the two painted layers stand in one texture (rgBackTex), so they are one draw, not three
  const BT = rgBackTex(G, V), su = G.su || (G.su = [0, 0, 1, 1]), K = RL_SLICES;
  if (!wx.fall && !wx.fog) rgSQ(G, W * mood.sx + V.sun.w * V.sc / 2, hz * .12 + V.sun.h * V.sc / 2, V.sun.w * V.sc, V.sun.h * V.sc, 0, BT.sun, 1);
  // the painted layers, each tile in upright slices from where its picture starts (GFX-RALLY: the empty sky over the hills is not drawn)
  for (let q = 0; q < 2; q++) {
    const s = q ? V.near : V.far, off = R.bgx * s.w * V.sc * (q ? 1 : .5), bu = q ? BT.near : BT.far;
    const w = s.w * V.sc, h = s.h * V.sc, tp = rlTops(s), sw = w / K, uw = bu[2] - bu[0], vh = bu[3] - bu[1];
    for (let xx = -rlMod(off, w); xx < W; xx += w) for (let j = 0; j < K; j++) {
      const xa = Math.round(xx) + j * sw;
      if (xa > W || xa + sw < 0 || tp[j] >= 1) continue;
      su[0] = bu[0] + uw * j / K; su[1] = bu[1] + vh * tp[j]; su[2] = bu[0] + uw * (j + 1) / K; su[3] = bu[3];
      rgSQ(G, xa + sw / 2, hz + 2 - h * (1 - tp[j]) / 2, sw + .5, h * (1 - tp[j]), 0, su, 1);
    }
  }
  rgFlush(G, G.SCR, BT.t);
  GLX.draw(X, G.haze, G.SCR);
  gl.disable(gl.BLEND);
  // ---- the ground: one mesh, far to near, depth written but not tested ----
  // GFX-RALLY: the buffer in two parts: from 0 the road, kerbs, walls, rails, tunnels, water and what is painted on the road (then the
  // light), and from the end back to RGL.LAND the land (it has its own texture)
  G.k = 0; G.ke = RGL.FLAT; G.kf = RGL.FLAT; G.kl = RGL.MAXF;
  G.nl = 0;
  // a far ground plane up to the horizon (under the farthest row)
  const zf = ez[D] * 1.02, C = G.cc;
  rgQ(G, -400 * RW, ey[D] - 1, zf, 400 * RW, ey[D] - 1, zf, 400 * RW, ey[D] - 1, f0 * .98, -400 * RW, ey[D] - 1, f0 * .98, C.gf, false);
  for (let n = D - 1; n >= 1;) {
    const s = n > 80 ? 3 : n > 50 ? 2 : 1, a = Math.max(1, n - s + 1);
    rgRow(G, R, a, n - a + 1);
    n = a - 1;
  }
  const kg = G.k;
  // headlights (at night and in or near tunnels, never by day): two warm beams lying on the road from the car's lamps, widening
  // ahead in the road's perspective and fading out, added to the light of the road (the sprites, rivals too, are drawn over them);
  // GFX-RALLY: and the pools of light under the street lamps at night
  const dark = T.pl.night || wx.fog || T.fl[pi] & 1 || T.fl[rlMod(pi + 6, N)] & 1, lamps = T.pl.night || T.fl[pi] & 1 || T.fl[rlMod(pi + 6, N)] & 1;
  if (lamps || G.nl) {
    const ly = rgC(G, 'y'), lh = .03 * RW * AK, fm = G.fm, NS = 9, B = G.bx, Y = G.by;
    G.fm = 0; // light is not hazed
    if (lamps) for (let q = -1; q <= 1; q += 2) for (let j = 0; j < NS; j++) {
      const k0 = j / NS, k1 = (j + 1) / NS;
      for (let h = 0; h < 2; h++) {
        const kk = h ? k1 : k0, z = RL_PZ + 90 + kk * 1500, f = z / RL_SEG + frac, e = Math.min(D - 1, Math.floor(f)), t2 = f - e;
        const cx = ex[e] + (ex[e + 1] - ex[e]) * t2 + P.x * RW + q * (.1 + .32 * kk) * RW, cy = ey[e] + (ey[e + 1] - ey[e]) * t2 + lh, w = (.06 + .62 * kk) * RW, al = .36 * (1 - kk) * (1 - kk);
        B[h * 4] = cx - w; B[h * 4 + 1] = cx; B[h * 4 + 2] = cx + w; B[h * 4 + 3] = al; Y[h * 2] = cy; Y[h * 2 + 1] = z;
      }
      for (let c = 0; c < 2; c++) { // the bright middle to each soft edge
        const o = c * 2;
        rgV(G, B[o], Y[0], Y[1], RGL_WU, .5, ly, c ? B[3] : 0, 0); rgV(G, B[o + 1], Y[0], Y[1], RGL_WU, .5, ly, c ? 0 : B[3], 0); rgV(G, B[4 + o + 1], Y[2], Y[3], RGL_WU, .5, ly, c ? 0 : B[7], 0);
        rgV(G, B[o], Y[0], Y[1], RGL_WU, .5, ly, c ? B[3] : 0, 0); rgV(G, B[4 + o + 1], Y[2], Y[3], RGL_WU, .5, ly, c ? 0 : B[7], 0); rgV(G, B[4 + o], Y[2], Y[3], RGL_WU, .5, ly, c ? B[7] : 0, 0);
      }
    }
    // a lamp's pool: a soft diamond of light, bright in the middle (its far half is drawn first: far to near is how the ground goes)
    const lc = C.lamp, lp = G.lp;
    for (let j = 0; j < G.nl; j++) {
      const o = j * 4, px = lp[o], py = lp[o + 1], pz = lp[o + 2], r = lp[o + 3], a = .42;
      if (pz - r < RGL.near || G.k + 120 > G.f.length) continue;
      for (let s = 0; s < 4; s++) {
        const ax = s == 0 ? -r : s == 2 ? r : 0, az = s == 1 ? r : s == 3 ? -r : 0, bx = s == 0 ? 0 : s == 1 ? r : s == 2 ? 0 : -r, bz = s == 0 ? r : s == 1 ? 0 : s == 2 ? -r : 0;
        rgV(G, px, py, pz, RGL_WU, .5, lc, a, 0); rgV(G, px + ax, py, pz + az * .8, RGL_WU, .5, lc, 0, 0); rgV(G, px + bx, py, pz + bz * .8, RGL_WU, .5, lc, 0, 0);
      }
    }
    G.fm = fm;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, G.gm.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, G.f.subarray(0, G.k));
  gl.bufferSubData(gl.ARRAY_BUFFER, RGL.FLAT * 4, G.f.subarray(RGL.FLAT, G.kf));
  gl.bufferSubData(gl.ARRAY_BUFFER, G.kl * 4, G.f.subarray(G.kl, RGL.MAXF));
  const st0 = RGL.ST;
  // the land first, near to far (a nearer hill hides a farther one, depth written), then the rest against its depth: a hill hides the
  // road behind it, the road in front covers the land behind (real depth: both parts are the same 3D ground)
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
  rgGnd(G, VP, G.kl / st0, (RGL.MAXF - G.kl) / st0, G.F, G.K, G.lt, G.pg);
  rgGnd(G, VP, RGL.FLAT / st0, (G.kf - RGL.FLAT) / st0, G.F, G.K, null, G.pf);
  O.gnd.n = kg / st0; rgGnd(G, VP, 0, kg / st0, G.F, G.K, G.gt, G.pg);
  if (G.k > kg) { gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); O.lt.first = kg / st0; O.lt.n = (G.k - kg) / st0; rgGnd(G, VP, O.lt.first, O.lt.n, G.Z0, G.Z0, null, G.pf); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); }
  // ---- sprites, far to near, against the ground's depth (a hill top or a wall hides what is behind it) ----
  gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.enable(gl.BLEND);
  // RL-BLINK: many phones give WebGL a 16-bit depth buffer, where a rival standing 4 units in front of the road behind it (and
  // its shadow 3 units over the road) round to the road's own depth and flicker frame to frame; a few steps of offset toward the
  // camera keep them in front (still far less than a hill top, which hides what is behind it as before)
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-1, -8);
  const tn = G.T, sp = T.spAt, prA = T.pr, pp = G.pp;
  // GFX-RALLY: the skid marks first (they lie on the road, under everything), then the puffs sorted into the rows they are in
  const now = R.t || 0, sk = cell.skid;
  for (let j = 0; j < RL_NS; j++) {
    const age = now - F.st[j];
    if (age > 7 || F.s1[j] < camD + 150) continue;
    if (!rgAt(G, F.s0[j], F.sx0[j], 0, camD, frac, D)) continue;
    const ax = pp[0], ay = pp[1] + 2, az = pp[2];
    if (!rgAt(G, F.s1[j], F.sx1[j], 0, camD, frac, D)) continue;
    rgFQ(G, ax, ay, az, pp[0], pp[1] + 2, pp[2], .035 * RW, sk, G.ink, .34 * (1 - age / 7) * rgHaze(G, az));
  }
  const ph = G.ph0, pn = G.pnx;
  ph.fill(0);
  for (let j = 0; j < RL_NP; j++) {
    if (F.life[j] <= 0) continue;
    const n = rgRowOf(F.d[j], camD, frac);
    if (n < 1 || n >= D) continue;
    pn[j] = ph[n]; ph[n] = j + 1;
  }
  // the cars by row, as the 2D look sorts them (the ghost too): cr row, cd distance; the player is index 7
  const cars = st.cars, nc = cars.length, cr = G.cr, cdv = G.cd;
  for (let j = 0; j < 8; j++) cr[j] = -1;
  for (let j = 0; j < nc; j++) { cr[j] = rgRowOf(cars[j].d, camD, frac); cdv[j] = cars[j].d; }
  let gh = null;
  if (st.gh && P.lap <= st.laps) {
    const g = rlGhostAt(st.gh, st.rt - P.lap0);
    if (g) { gh = R.ghost || (R.ghost = { ghost: 1 }); gh.d = RL_START * RL_SEG + (P.lap - 1) * T.L + g.d; gh.x = g.x; cr[6] = rgRowOf(gh.d, camD, frac); cdv[6] = gh.d; }
  }
  cr[7] = rgRowOf(P.d, camD, frac); cdv[7] = P.d;
  let meOK = false, tex = G.at;
  for (let n = D - 1; n >= 1; n--) {
    if (ys[n] < 0 && ys[n + 1] < 0) continue;
    const i = ei[n], X0 = ex[n], Y0 = ey[n], Z = ez[n] - 2;
    if (Z < RGL.near) continue;
    const hzA = rgHaze(G, Z), dim = T.fl[i] & 1 ? .62 : 1, tr = tn[0] * dim, tg = tn[1] * dim, tb = tn[2] * dim;
    const pr = prA[i];
    if (pr) for (let j = 0; j < pr.length; j += 2) {
      const k = 'pr-' + pr[j], u = cell[k];
      if (!u) continue;
      const xr = pr[j + 1], wr = G.wr[k], sd = xr < 0 ? -1 : 1, d = Math.abs(xr) - T.rw[i] - .14, hy = d > 0 ? rgTh(G, i, sd, d) : 0, px = X0 + RW * xr;
      // GFX-RALLY: every roadside thing nearby stands on a soft contact shadow, thrown a little away from the sun
      if (wr >= .75 && Z < 10000) rgFlat(G, px + mood.L[0] * -.35 * RW * wr, Y0 + hy + 3, Z + 60, wr * RW * 1.3, wr * RW * .62, cell.shadow, (wr >= .75 ? .34 : .26) * hzA);
      rgBB(G, px, Y0 + hy, Z, wr * RW, u[4], 0, u, tr, tg, tb, hzA);
    }
    if (st.quiz && i == T.gate) {
      rgFlush(G, VP, tex);
      const P2 = RL_PROPS.gate, gt = rgGate(G, R);
      rgBB(G, X0, Y0, Z, P2.wr * RW, P2.vb[1] / P2.vb[0], 0, RGL_FULL, tr, tg, tb, hzA);
      rgFlush(G, VP, gt);
    }
    const zl = Math.floor(((base + n) * RL_SEG + RL_SEG / 2) / T.L) + 1, spi = sp[i];
    if (spi) for (const k of spi) {
      if (st.taken[k] == zl) continue;
      const b = 1 + .12 * Math.sin(t * 6 + k), u = cell['pr-sparkle'];
      rgBB(G, X0 + RW * T.sp[k][1], Y0 + .06 * RW * AK, Z, G.wr['pr-sparkle'] * RW * b, u[4], 0, u, tr, tg, tb, hzA);
    }
    const pk = T.pkAt[i];
    if (pk) for (const k of pk) {
      if (st.pkT[k] == zl) continue;
      const p = T.pk[k], key = p.k == 'star' ? 'pr-pstar' : 'pr-bubble', u = cell[key];
      rgFlat(G, X0 + RW * p.x, Y0 + 2, Z + 40, G.wr[key] * RW, G.wr[key] * RW * .5, cell.shadow, .25 * hzA);
      rgBB(G, X0 + RW * p.x, Y0 + (.1 + .03 * Math.sin(t * 4 + k)) * RW * AK, Z, G.wr[key] * RW, u[4], p.k == 'star' && !calm ? Math.sin(t * 3) * .3 : 0, u, tr, tg, tb, hzA);
    }
    const ob = T.obAt[i];
    if (ob) for (const k of ob) {
      const o = T.ob[k], key = 'pr-' + o.k, u = cell[key];
      if (!u) continue;
      if (st.knL[k] == zl) {
        const a = st.rt - st.kn[k];
        if (a < .8) rgBB(G, X0 + RW * (o.x + st.knS[k] * a * 1.8), Y0 + Math.sin(a * 4) * .25 * RW * AK, Z, G.wr[key] * RW, u[4], st.knS[k] * a * 9, u, tr, tg, tb, hzA);
      } else { rgFlat(G, X0 + RW * o.x, Y0 + 2, Z + 40, G.wr[key] * RW * 1.1, G.wr[key] * RW * .45, cell.shadow, .26 * hzA); rgBB(G, X0 + RW * o.x, Y0, Z, G.wr[key] * RW, u[4], 0, u, tr, tg, tb, hzA); }
    }
    const mv = T.mvAt[i];
    if (mv) for (const k of mv) {
      const m = T.mv[k], key = 'pr-' + m.k, u = cell[key], mx = rlMvX(m, st.rt), crit = !!RL_CRIT[m.k];
      if (!u) continue;
      const hop = crit && !calm ? Math.abs(Math.sin(t * 9 + k)) * .05 * RW * AK : 0;
      rgFlat(G, X0 + RW * mx, Y0 + 2, Z + 40, G.wr[key] * RW, G.wr[key] * RW * .45, cell.shadow, .3 * hzA);
      rgBB(G, X0 + RW * mx, Y0 + hop, Z, G.wr[key] * RW, u[4], crit ? 0 : mx * 3.2, u, tr, tg, tb, hzA);
    }
    // the cars in this row, farthest first
    for (;;) {
      let j = -1;
      for (let q = 0; q < 8; q++) if (cr[q] == n && (j < 0 || cdv[q] > cdv[j])) j = q;
      if (j < 0) break;
      cr[j] = -1;
      const f2 = (cdv[j] - camD) / RL_SEG + frac - n, px = ex[n] + (ex[n + 1] - ex[n]) * f2, py = ey[n] + (ey[n + 1] - ey[n]) * f2, z = ez[n] + (ez[n + 1] - ez[n]) * f2 - 4, hz3 = rgHaze(G, z);
      if (j == 7) {
        // the child's car: its shadow, then (depth test off) the trail and the car where the 2D look draws them, then the rest
        rgFlat(G, px + P.x * RW - mood.L[0] * .04 * RW, py + 3, z + 40, RL_CARW * RW * 1.12, 160, cell.shadow, .32);
        rgFlush(G, VP, tex);
        rgMe(G, R, sh);
        meOK = true;
        continue;
      }
      if (j == 6) {
        if (!gh) continue;
        rgFlush(G, VP, tex);
        rgBB(G, px + RW * gh.x, py, z, RL_CARW * RW, V.me.ar, 0, RGL_FULL, 1, 1, 1, .45 * hz3);
        O.me.tex = GLX.tex(X, 'me', V.me.c); rgFlush(G, VP, O.me.tex);
        continue;
      }
      // a rival: its shadow, then the kart rolling into its turns and bouncing (rlFx), lamps in the dark
      const car = cars[j], key = 'rv-' + car.rv.id, u = cell[key], w = RL_CARW * RW, cx = px + RW * car.x, ang = rlSpinA(car, t, calm);
      rgFlat(G, cx - mood.L[0] * .04 * RW, py + 3, z + 40, RL_CARW * RW * 1.12, 160, cell.shadow, .34 * hz3);
      rgBB(G, cx, py + w * F.rb[j] * AK, z, w, u[4], ang + F.rr[j], u, tr, tg, tb, hz3);
      if (dark && !ang) for (let q = -1; q <= 1; q += 2) rgBB(G, cx + q * w * .25, py + w * u[4] * AK * .35, z - 6, w * .24, 1, 0, cell.glow, 1, 1, 1, .7 * hz3);
      if (car.spin > 0 || car.dizzy > 0) for (let q = 0; q < 3; q++) {
        const a = t * 6 + q * 2.1, us = cell['pr-pstar'];
        rgBB(G, cx + Math.cos(a) * w * .32, py + w * u[4] * AK * 1.05 - Math.sin(a) * w * .06 * AK, z - 8, w * .2, us[4], 0, us, 1, 1, 1, hz3);
      }
    }
    // the puffs in this row: they grow and fade as they drift up and out
    for (let q = ph[n]; q; q = pn[q - 1]) {
      const j = q - 1, L = F.life[j] / F.max[j], sz = F.sz[j] * (1 + (1 - L) * 1.6), c = G.pc[F.k[j]];
      if (!rgAt(G, F.d[j], F.x[j], F.h[j], camD, frac, D) || pp[2] < 450) continue; // (gone before it fills the view)
      rgBB(G, pp[0], pp[1] - sz * AK * .5, pp[2], sz, 1, 0, cell.puff, c[0] * tn[0], c[1] * tn[1], c[2] * tn[2], Math.min(1, L * 1.6) * (F.k[j] ? .55 : .45) * rgHaze(G, pp[2]) * rgRamp(pp[2], 450, 750));
    }
  }
  if (!meOK) { rgFlush(G, VP, tex); rgMe(G, R, sh); }
  rgFlush(G, VP, tex);
  // GFX-RALLY: the wind and the speed lines over everything (screen pixels)
  gl.disable(gl.DEPTH_TEST);
  rlSpeedFx(R, G.line);
  rgFlush(G, G.SCR, G.at);
  gl.enable(gl.DEPTH_TEST);
  gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.disable(gl.BLEND); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
  G.frames++;
  return true;
}
// the child's car where the 2D look draws it (screen pixels, rlMePose: its place, lean, springs and spin), over the world; the trail
// under it; GFX-RALLY: its wheels, the driver (rlDriverPic, the hook for a later rig), the body, then the boost flames
function rgMe(G, R, sh) {
  const X = G.R, gl = X.gl, V = R.v, s = V.me, t = R.t || 0, calm = R.calm, F = R.fx, m = rlMePose(R), w = m.w, h = m.h;
  const x = m.x + sh + F.shx, y0 = m.y + sh * .3 + F.shy, y = y0 + m.by, ang = m.ab;
  gl.disable(gl.DEPTH_TEST);
  if (V.trail && G.trc && G.trc.length) { rlTrail(R, x, y0, w, h, G.put); rgFlush(G, G.SCR, G.at); }
  // (the wheels and the driver are drawn as only the part of their box they fill: fewer pixels for a cheap tablet)
  // HERO-RALLY: the three layers stand in one small texture (rgMeTex: wheels, helmet, body), so they are one draw, not three
  const dp = rlDriverPic(R, RL_POSE), pet = dp && dp.it ? dp : null;
  // (with the pet, the wheels and the body stand in the pet's texture too: the whole car is one draw)
  const A = pet ? rgPetTex(G, pet) : null, aw = A && rgPetUV(G, A, pet, V.meW.c), ab = aw && rgPetUV(G, A, pet, s.c), one = !!ab;
  const M = one ? G.mt1 || (G.mt1 = { u: [0, 0, 0, 0], bd: [0, 0, 0, 0] }) : rgMeTex(G, R, pet ? null : dp), U = M.u, mt = one ? A.t : M.t;
  if (one) { M.kx = aw[2] - aw[0]; M.ky = aw[3] - aw[1]; M.ub = ab; }
  const bw = rlBox(V.meW), c0 = Math.cos(m.a0), s0 = Math.sin(m.a0), wx = ((bw[0] + bw[2]) / 2 - .5) * w, wy = ((bw[1] + bw[3]) / 2 - .5) * h;
  U[0] = bw[0] * M.kx; U[1] = bw[1] * M.ky; U[2] = bw[2] * M.kx; U[3] = bw[3] * M.ky;
  if (one) { U[0] += aw[0]; U[2] += aw[0]; U[1] += aw[1]; U[3] += aw[1]; }
  rgSQ(G, x + wx * c0 - wy * s0, y0 - h / 2 + wx * s0 + wy * c0, (bw[2] - bw[0]) * w, (bw[3] - bw[1]) * h, m.a0, U, 1);
  if (dp && (dp.c || pet)) {
    // round the neck: the neck turns with the body, the driver turns a little more round it
    const nk = h * RL_NECK, cb = y - h / 2, nx = x - nk * Math.sin(ang), ny = cb + nk * Math.cos(ang), a2 = ang + RL_POSE.lean;
    const bx = dp.box, bd = bx ? M.bd : rlBox(dp), c2 = Math.cos(a2), s2 = Math.sin(a2), U2 = M.u2;
    if (bx) { bd[0] = bx[0] + .5; bd[1] = bx[1] + .5; bd[2] = bx[2] + .5; bd[3] = bx[3] + .5; }
    const dx2 = ((bd[0] + bd[2]) / 2 - .5) * w, dy2 = ((bd[1] + bd[3]) / 2 - .5) * h, dcx = nx + nk * s2, dcy = ny - nk * c2;
    if (pet) {} else if (bx) { U2[0] = 0; U2[1] = M.dy; U2[2] = M.dw / M.W; U2[3] = M.dy + M.dh / M.H; }
    else { U2[0] = bd[0] * M.dw / M.W; U2[1] = M.dy + bd[1] * M.dh / M.H; U2[2] = bd[2] * M.dw / M.W; U2[3] = M.dy + bd[3] * M.dh / M.H; }
    const qx = dcx + dx2 * c2 - dy2 * s2, qy = dcy + dx2 * s2 + dy2 * c2, qw = (bd[2] - bd[0]) * w, qh = (bd[3] - bd[1]) * h;
    if (pet) {
      // HERO-RALLY: the pet's parts straight from their own texture (rgPetTex), between the wheels and the body
      if (!one) rgFlush(G, G.SCR, mt);
      const kx = qw / pet.w, ky = qh / pet.h, Q = G.pq || (G.pq = [0, 0, 0, 0, 0, 0, 0, 0]);
      for (let i = 0; i < pet.n; i++) {
        const e = pet.it[i], uv = rgPetUV(G, A, pet, e.c), mm = e.m;
        if (!uv) continue;
        for (let k = 0; k < 4; k++) {
          const px = e.x + (k & 1 ? e.w : 0), py = e.y + (k & 2 ? e.h : 0);
          const lx = (mm[0] * px + mm[2] * py + mm[4]) * kx - qw / 2, ly = (mm[1] * px + mm[3] * py + mm[5]) * ky - qh / 2;
          Q[k * 2] = qx + lx * c2 - ly * s2; Q[k * 2 + 1] = qy + lx * s2 + ly * c2;
        }
        rgCQ(G, Q, uv, 1);
      }
      if (!one) rgFlush(G, G.SCR, A.t);
    } else rgSQ(G, qx, qy, qw, qh, a2, U2, 1);
  }
  rgSQ(G, x, y - h / 2, w, h, ang, M.ub, 1);
  G.O.me.tex = mt;
  rgFlush(G, G.SCR, mt);
  if (!calm) rlPuffs(R, x, y0, w, h, G.pput);
  if (m.fl > 0 && G.cell.flame) {
    const pp = m.pipes, c = Math.cos(ang), sn = Math.sin(ang), cy = y - h / 2;
    for (let j = 0; j < pp.length; j += 2) {
      const fk = calm ? .9 : .8 + .35 * Math.abs(Math.sin(t * 37 + j * 2)), fw = w * .17 * fk * (.6 + .4 * m.fl), fh = fw * 1.5, ox = w * pp[j], oy = h * pp[j + 1] + fh * .38;
      rgSQ(G, x + ox * c - oy * sn, cy + ox * sn + oy * c, fw, fh, ang, G.cell.flame, .65 + .35 * m.fl);
    }
  }
  rgFlush(G, G.SCR, G.at);
  gl.enable(gl.DEPTH_TEST);
}
// a sprite by its four corners (q: left top, right top, left bottom, right bottom, in screen pixels)
function rgCQ(G, q, u, al) {
  const B = G.B;
  if (B.n >= B.max) return;
  const f = B.f;
  let k = B.n * 54;
  for (let v = 0; v < 6; v++) {
    const cn = RGL_TRI[v], j = (cn & 3) * 2;
    f[k++] = q[j]; f[k++] = q[j + 1]; f[k++] = 0;
    f[k++] = cn & 1 ? u[2] : u[0]; f[k++] = cn & 2 ? u[3] : u[1]; f[k++] = 1; f[k++] = 1; f[k++] = 1; f[k++] = al;
  }
  B.n++;
}
// HERO-RALLY: the pet's part sprites in one texture. Each sprite is loaded once, the first time it is drawn (a new face later, a
// few small ones); only the turned head (the pet's own little canvas, hc) is loaded again when it changes
function rgPetTex(G, D) {
  const gl = G.R.gl;
  let A = G.pa;
  if (!A) A = G.pa = { t: gl.createTexture(), D: null, m: new Map(), x: 0, y: 0, rh: 0, W: 1024, H: 1024 };
  if (A.D !== D) {
    A.D = D; A.m.clear(); A.x = A.y = A.rh = 0;
    A.H = D.rig.L && D.q * 200 > 230 ? 2048 : 1024;
    gl.bindTexture(gl.TEXTURE_2D, A.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, A.W, A.H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  return A;
}
function rgPetUV(G, A, D, c) {
  let u = A.m.get(c);
  if (u && (c !== D.hc || u.n == D.hcN)) return u;
  const gl = G.R.gl, cw = c.width, ch = c.height;
  if (!u) {
    if (!cw || !ch || cw + 4 > A.W) return null;
    if (A.x + cw + 2 > A.W) { A.x = 0; A.y += A.rh + 2; A.rh = 0; }
    if (A.y + ch + 2 > A.H) return null;
    u = [(A.x + 1) / A.W, (A.y + 1) / A.H, (A.x + 1 + cw) / A.W, (A.y + 1 + ch) / A.H];
    u.x = A.x + 1; u.y = A.y + 1;
    A.x += cw + 2; A.rh = Math.max(A.rh, ch);
    A.m.set(c, u);
  }
  u.n = D.hcN;
  gl.bindTexture(gl.TEXTURE_2D, A.t);
  try { gl.texSubImage2D(gl.TEXTURE_2D, 0, u.x, u.y, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
  return u;
}
// HERO-RALLY: the far and the near painted layer and the sun, one under the other in one texture (made once a screen size); each
// keeps a clear row round it, and its sides repeat its own edge (the layers tile across the screen)
function rgBackTex(G, V) {
  let B = G.bt;
  if (B && B.f === V.far.c && B.n === V.near.c && B.s === V.sun.c) return B;
  const gl = G.R.gl, f = V.far.c, n = V.near.c, sn = V.sun.c, c = document.createElement('canvas'), P = 2;
  c.width = Math.max(f.width, n.width, sn.width) + P * 2;
  c.height = f.height + n.height + sn.height + P * 4;
  const g = c.getContext('2d'), W = c.width, H = c.height, put = (im, y) => {
    g.drawImage(im, P, y);
    g.drawImage(im, 0, 0, 1, im.height, P - 1, y, 1, im.height); g.drawImage(im, im.width - 1, 0, 1, im.height, P + im.width, y, 1, im.height);
    return [P / W, y / H, (P + im.width) / W, (y + im.height) / H];
  };
  if (!B) {
    B = G.bt = { t: gl.createTexture() };
    gl.bindTexture(gl.TEXTURE_2D, B.t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  B.far = put(f, P); B.near = put(n, f.height + P * 2); B.sun = put(sn, f.height + n.height + P * 3);
  gl.bindTexture(gl.TEXTURE_2D, B.t);
  try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
  B.f = f; B.n = n; B.s = sn;
  return B;
}
// HERO-RALLY: the child's car in one texture: the wheels and the body side by side, the driver's picture (the helmet, or the pet's
// canvas, which changes about 30 times a second) under them. Made again when a picture or its size changes; else only the driver's
// part is loaded when it is dirty
function rgMeTex(G, R, dp) {
  const gl = G.R.gl, V = R.v, a = V.meW.c, b = V.me.c, d = dp && dp.c ? dp.c : null;
  let M = G.mt;
  if (!M) {
    M = G.mt = { c: document.createElement('canvas'), t: gl.createTexture(), a: null, b: null, d: null, u: [0, 0, 0, 0], u2: [0, 0, 0, 0], ub: [0, 0, 0, 0], bd: [0, 0, 0, 0] };
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  const dw = d ? d.width : 0, dh = d ? d.height : 0;
  if (M.a !== a || M.b !== b || M.d !== d || M.dw != dw || M.dh != dh) {
    const c = M.c, cw = b.width, ch = b.height;
    c.width = Math.max(cw * 2 + 4, dw);
    c.height = ch + 4 + dh;
    const g = c.getContext('2d');
    g.drawImage(a, 0, 0);
    g.drawImage(b, cw + 4, 0);
    if (d) g.drawImage(d, 0, ch + 4);
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) {}
    M.a = a; M.b = b; M.d = d; M.dw = dw; M.dh = dh; M.W = c.width; M.H = c.height; M.oy = ch + 4;
    M.kx = cw / M.W; M.ky = ch / M.H; M.dy = M.oy / M.H;
    M.ub[0] = (cw + 4) / M.W; M.ub[1] = 0; M.ub[2] = (cw * 2 + 4) / M.W; M.ub[3] = ch / M.H;
    if (dp) dp.dirty = false;
  } else if (d && dp.dirty) {
    gl.bindTexture(gl.TEXTURE_2D, M.t);
    try { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, M.oy, gl.RGBA, gl.UNSIGNED_BYTE, d); } catch (e) {}
    dp.dirty = false;
  }
  return M;
}
// in the 3D look the 2D canvas carries only what is drawn over the car: its shield, dizzy stars, drift sparks, and the rain or snow.
// GFX-RALLY: only while there is any of that; an empty canvas left alone costs nothing to show (cleared once when it empties)
function rlGlTop(R) {
  const c = R.ctx, V = R.v, t = R.t || 0, F = R.fx, P = R.st.P;
  const need = P.shield > 0 || P.spin > 0 || P.dizzy > 0 || P.drifting || !!R.st.W.fall;
  if (!need && !R.ovl) return;
  c.clearRect(0, 0, V.W, V.H);
  R.ovl = need;
  if (!need) return;
  const sh = !R.calm && R.shake > 0 ? Math.sin(t * 70) * R.shake * 20 * V.k : 0;
  c.save();
  if (sh || F.shx || F.shy) c.translate(Math.round(sh + F.shx), Math.round(sh * .3 + F.shy));
  rlDrawMe(R, true);
  rlFall(R);
  c.restore();
}
/* ---------- Star Rally: the child's pet at the wheel, and the kart's sounds (HERO-RALLY) ----------
   In the rally part, after 63-game-race.js and 63b-rally-gl.js. Only drawing and sound: the race (rlNew / rlStep) is not touched.
   - The driver: rlDriverPic (the hook GFX-RALLY left) now gives the child's own pet, the shared rig (PETRIG, 59c-petrig.js), drawn
     into one small canvas about 30 times a second; both looks draw that picture between the wheels and the body. The little pets
     (grades K-2: they face the child on Home) are seen from behind: the rig's parts without the face, wings and tail on top, the
     tail wagging faster with speed, the head leaning and turning into the corner (the near eye shows at the edge of the head);
     arms up during a zoom. On a pass and at the finish the pet turns round and cheers; on a spin it turns round with its oops face,
     then smiles. The older pets (grades 3-6) stand side on, so they look left or right, the way the kart steers. Without a pet or
     the rig, the helmet of before. Calm mode: the rig's own calm rule, no turn-round flip, about 10 pictures a second.
   - Sound (all synthesised, all under Sound effects, silent while the race waits): the engine is a soft putter whose pitch, beat
     and brightness follow the speed; one loop of noise feeds four filters: the road and wind at speed, the tyres' screech in a
     drift, the rumble of a kerb or the grass, the whoosh of a zoom. Short stingers (a pass, a lap, the last lap, a drift caught,
     a kerb touched, a landing after a bump), each with its pitch a few per cent off every time and a soft attack. */
const RLH = { k: .56, fy: 52, hz: 30, hzCalm: 10 };
// the pet driver of a race (made when its car's pictures are; a new one when the car's size changes). Its picture is a short list
// of the rig's own part sprites, each with its place (D.it: [canvas, matrix, box], D.n of them, in the units of a w x h picture that
// lies in the car's box at D.box): both looks stamp the parts straight from it, so nothing is painted or loaded again per frame
function rlPetNew(R) {
  const V = R.v;
  if (typeof PETRIG == 'undefined' || typeof S == 'undefined' || !S.pet || !V || !V.me) return null;
  const cw = V.me.w, q = RLH.k * cw / 120, px = Math.round(200 * q);
  let rig = null;
  try { rig = PETRIG.make({ px, ink: [Math.max(1, px / 80), '--ill-ink', .7] }); } catch (e) { rig = null; }
  if (!rig) return null;
  const hc = document.createElement('canvas');
  // box: where the picture lies in the car's 120 x 84 box, as shares of it from its middle (x0, y0, x1, y1)
  const k = RLH.k, x0 = 60 - 140 * k, y0 = RLH.fy - 228 * k;
  return { rig, hc, hg: hc.getContext('2d'), hcN: 0, q, cw, w: 280 * q, h: 252 * q,
    box: [x0 / 120 - .5, y0 / 84 - .5, (x0 + 280 * k) / 120 - .5, (y0 + 252 * k) / 84 - .5],
    last: 0, acc: 1, tacc: 0, front: 0, tr: 1, cheerT: 0, turn: 0, dir: 1, wag: 0, drawn: false, P: {}, it: [], n: 0, B: [1, 0, 0, 1, 0, 0], T: [1, 0, 0, 1, 0, 0], T2: [1, 0, 0, 1, 0, 0] };
}
// a moment of the race the pet shows (rlEvents): a pass is a cheer, a bump a little squash
function rlPetEv(R, k) {
  const D = R && R.pd;
  if (!D) return;
  if (k == 'pass' || k == 'get' || k == 'best') D.cheerT = 1.25;
  else if (k == 'bump' || k == 'wall' || k == 'land') D.rig.land(k == 'land' ? .5 : .8);
  else if (k == 'zoom' || k == 'pad') D.rig.face('happy', 1.2);
}
const RLH_BACK = ['glow', 'arm-l', 'arm-r', 'leg0', 'leg1', 'body', 'xl', 'xr', 'tail', 'head', 'hat'];
// o = a . b (2D matrices [a, b, c, d, e, f] as a canvas has them: b is done first)
function rlMx(o, a, b) {
  const o0 = a[0] * b[0] + a[2] * b[1], o1 = a[1] * b[0] + a[3] * b[1], o2 = a[0] * b[2] + a[2] * b[3], o3 = a[1] * b[2] + a[3] * b[3];
  const o4 = a[0] * b[4] + a[2] * b[5] + a[4], o5 = a[1] * b[4] + a[3] * b[5] + a[5];
  o[0] = o0; o[1] = o1; o[2] = o2; o[3] = o3; o[4] = o4; o[5] = o5;
  return o;
}
// a turn by th round (px, py), then dx to the side
function rlMxRot(o, th, px, py, dx) {
  const c = Math.cos(th), s = Math.sin(th);
  o[0] = c; o[1] = s; o[2] = -s; o[3] = c; o[4] = px - c * px + s * py + dx; o[5] = py - s * px - c * py;
  return o;
}
function rlPetPut(D, c, m, p) {
  const e = D.it[D.n] || (D.it[D.n] = { c: null, m: [1, 0, 0, 1, 0, 0], x: 0, y: 0, w: 0, h: 0 });
  D.n++;
  e.c = c; e.x = p.x; e.y = p.y; e.w = p.w; e.h = p.h;
  for (let i = 0; i < 6; i++) e.m[i] = m[i];
}
function rlPetPic(R, pose) {
  const V = R.v;
  let D = R.pd;
  if (D === undefined || (D && D.cw != V.me.w && V.me.c)) D = R.pd = rlPetNew(R);
  if (!D || !D.rig.ready) return null;
  const rig = D.rig, L = rig.L, st = R.st, P = st.P, calm = R.calm, now = rlNow() / 1000;
  let dt = D.last ? Math.min(.05, Math.max(0, now - D.last)) : 0;
  D.last = now;
  if (R.paused || (typeof GH != 'undefined' && GH.held) || document.hidden) dt = 0;
  // what the pet does now
  D.cheerT -= dt;
  const sp = P.v / RL_VMAX, oops = P.spin > 0 || P.dizzy > 0, cheer = !oops && (st.done || D.cheerT > 0), boost = P.boost > 0 && !oops && !cheer;
  const steer = oops ? 0 : Math.max(-1, Math.min(1, P.s * 1.15 + (P.drifting ? Math.sign(P.s) * .3 : 0)));
  D.turn += (steer - D.turn) * Math.min(1, dt * 9);
  if (Math.abs(D.turn) > .12) D.dir = D.turn < 0 ? -1 : 1;
  const want = L.front ? (oops || cheer ? 1 : 0) : D.dir;
  if (want != D.front) {
    if (calm || !D.drawn) { D.front = want; D.tr = 1; } else if (D.tr >= 1) D.tr = 0;
  }
  if (D.tr < 1) {
    const t0 = D.tr;
    D.tr = Math.min(1, D.tr + dt / .2);
    if (t0 < .5 && D.tr >= .5) D.front = want;
  }
  if (oops) rig.set('oops');
  else if (cheer) rig.set('cheer');
  else if (boost) rig.set('jump', 1);
  else rig.set('steer', L.front ? -D.turn * .5 : 0);
  if (!L.front) rig.look(1, 0);
  D.wag += dt * (5 + 16 * sp);
  // the rig moves on about 30 times a second (10 in calm mode); the list is stamped every frame
  D.tacc += dt;
  D.acc += dt * (calm ? RLH.hzCalm : RLH.hz);
  if (D.acc < 1 && D.drawn) return D;
  rig.update(Math.min(.1, D.tacc), calm);
  D.acc = D.tacc = 0;
  D.drawn = true;
  // the list. Turning round, the picture is squeezed toward its middle line (it flips at the narrowest)
  const q = D.q, fx = D.tr < 1 ? Math.max(.06, Math.abs(1 - 2 * D.tr)) : 1, sx = !L.front && D.front < 0 ? -1 : 1, B = D.B, T = D.T, T2 = D.T2;
  B[0] = fx * sx * q; B[1] = 0; B[2] = 0; B[3] = q; B[4] = D.w / 2 + fx * (140 * q - sx * 100 * q - D.w / 2); B[5] = 44 * q;
  D.n = 0;
  if (!L.front || D.front) { rig.parts((n, m, p) => rlPetPut(D, p.c, rlMx(T, B, m), p)); return D; }
  // from behind: no face; the tail and the wings in front of the body; the head turns into the corner
  const M = D.P, a = Math.abs(D.turn), wob = calm ? 0 : Math.sin(D.wag * .9) * .015 * Math.min(1, sp * 2);
  for (const n of RLH_BACK) M[n] = null;
  M.eyes = M.mouth = null;
  rig.parts((n, m, p) => { M[n] = [m, p]; });
  for (const n of RLH_BACK) {
    const e = M[n];
    if (!e) continue;
    const p = e[1];
    let c = p.c;
    rlMx(T, B, e[0]);
    if (n == 'tail' || n == 'xl' || n == 'xr') {
      const pv = L.piv[n], th = n == 'tail' ? Math.sin(D.wag) * (calm ? .06 : .16 + .12 * sp) : (n == 'xl' ? 1 : -1) * (calm ? 0 : Math.sin(D.wag * 1.7) * .07 * sp);
      if (pv && th) rlMx(T, T, rlMxRot(T2, th, pv[0], pv[1], 0));
    } else if (n == 'head' || n == 'hat') {
      const pv = L.piv.head || L.eye;
      rlMx(T, T, rlMxRot(T2, D.turn * .13 + wob, pv[0] + D.turn * 7, pv[1] + 30, D.turn * 7));
      if (n == 'head') {
        const bh = D.bh || (D.bh = rlPetBack(L, p));
        c = a > .3 && M.eyes ? rlPetHead(D, p, bh, M.eyes[1], M.mouth && M.mouth[1], a) : bh;
      }
    } else if (n == 'body') c = D.bb || (D.bb = rlPetBack(L, p, p.x + p.w / 2, p.y + p.h * .5, Math.min(p.w, p.h) * .5, 1));
    rlPetPut(D, c, T, p);
  }
  return D;
}
// the 2D look: the list stamped into the car's box (c stands at the middle of the car's box, w x h)
function rlPetDraw(c, D, w, h, oy) {
  const bx = D.box, kx = (bx[2] - bx[0]) * w / D.w, ky = (bx[3] - bx[1]) * h / D.h;
  c.save();
  c.translate(bx[0] * w, bx[1] * h + oy);
  c.scale(kx, ky);
  // (each part's place is worked out here and set once: no save and restore round every part)
  const t = c.getTransform(), a = t.a, b = t.b, cc = t.c, d = t.d, e0 = t.e, f0 = t.f;
  for (let i = 0; i < D.n; i++) {
    const e = D.it[i], m = e.m;
    c.setTransform(a * m[0] + cc * m[1], b * m[0] + d * m[1], a * m[2] + cc * m[3], b * m[2] + d * m[3], a * m[4] + cc * m[5] + e0, b * m[4] + d * m[5] + f0);
    c.drawImage(e.c, e.x, e.y, e.w, e.h);
  }
  c.restore();
}
// the head from behind, turned: the face slides in from the side it turns to, cut to the head's own shape (the near eye and cheek)
function rlPetHead(D, p, bh, e, mo, a) {
  const hc = D.hc, hg = D.hg, s = p.c.width / p.w, dir = D.turn < 0 ? -1 : 1, L = D.rig.L;
  if (hc.width != p.c.width || hc.height != p.c.height) { hc.width = p.c.width; hc.height = p.c.height; }
  hg.setTransform(1, 0, 0, 1, 0, 0);
  hg.globalCompositeOperation = 'source-over';
  hg.clearRect(0, 0, hc.width, hc.height);
  hg.drawImage(bh, 0, 0);
  // the side of the face it turns to keeps its cheek and muzzle (the head's own picture, through a soft window)
  const s2 = p.c.width / p.w, ex = (L.eye[0] + dir * 52 - p.x) * s2, ey = (L.eye[1] + 8 - p.y) * s2, k2 = Math.min(1, (a - .3) / .5);
  hg.save();
  hg.beginPath();
  hg.ellipse(ex, ey, 30 * s2 * k2 + 1, 40 * s2, 0, 0, Math.PI * 2);
  hg.clip();
  hg.drawImage(p.c, 0, 0);
  hg.restore();
  hg.globalCompositeOperation = 'source-atop';
  // the face's middle moves from outside the head to near its edge as the head turns further; it is seen narrower, from the side
  const cx = L.eye[0], off = dir * (88 - 46 * Math.min(1, (a - .3) / .6)), sx = .62;
  hg.setTransform(s * sx, 0, 0, s, (cx + off - p.x - cx * sx) * s, -p.y * s);
  for (const f of [e, mo]) if (f && f.c) hg.drawImage(f.c, f.x, f.y, f.w, f.h);
  hg.setTransform(1, 0, 0, 1, 0, 0);
  hg.globalCompositeOperation = 'source-over';
  D.hcN++; // (the 3D look loads it again)
  return hc;
}
// the back of the head, made once: the head's own picture with the face's place (cheeks, muzzle) painted over in the head's main
// colour, soft at the edge and only where the head is; the body's back the same way (its belly painted over: bx, by, br)
function rlPetBack(L, p, bx, by, br, body) {
  const c = document.createElement('canvas'), g = c.getContext('2d'), s = p.c.width / p.w;
  c.width = p.c.width;
  c.height = p.c.height;
  g.drawImage(p.c, 0, 0);
  let col = null;
  try {
    // (the body: its colour is the one most seen along its sides, where the belly is not)
    const x0 = body ? 0 : Math.max(0, Math.round((L.eye[0] - 40 - p.x) * s)), y0 = body ? 0 : Math.max(0, Math.round((L.eye[1] - 30 - p.y) * s));
    const w = body ? Math.max(1, Math.round(c.width * .22)) : Math.min(c.width - x0, Math.round(80 * s)), h = body ? c.height : Math.min(c.height - y0, Math.round(70 * s));
    const d = g.getImageData(x0, y0, w, h).data, n = new Map();
    let best = 0;
    for (let i = 0; i < d.length; i += 16) if (d[i + 3] > 250) {
      const k = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3, v = (n.get(k) || 0) + 1;
      n.set(k, v);
      if (v > best) { best = v; col = [d[i], d[i + 1], d[i + 2]]; }
    }
  } catch (e) {}
  if (!col) return p.c;
  const cx = ((body ? bx : L.eye[0]) - p.x) * s, cy = ((body ? by : L.eye[1] + 10) - p.y) * s, r = (body ? br : 62) * s, gr = g.createRadialGradient(cx, cy, r * .55, cx, cy, r);
  gr.addColorStop(0, `rgb(${col})`);
  gr.addColorStop(1, `rgba(${col},0)`);
  g.globalCompositeOperation = 'source-atop';
  g.fillStyle = gr;
  g.setTransform(1, 0, 0, .82, 0, cy * .18);
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fill();
  return c;
}
rlDriverPic = (R, pose) => rlPetPic(R, pose) || R.v.drv;

/* ---- the sounds ---- */
// a pitch a few per cent off each time, so a sound heard often never sounds canned
const rlVar = (f, k = .06) => f * (1 + (Math.random() - .5) * k);
// a soft note: a slower attack than tone()'s click-free 12 ms (a sine or triangle swelling in), through the shared master gain
function rlSoftTone(f, d, t = 0, type = 'sine', vol = .06, slide = 0, att = .04) {
  if (!rlSnd()) return;
  try {
    const a = ac();
    if (!a) return;
    const n = a.currentTime + t, o = a.createOscillator(), g = a.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, n);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, n + d);
    g.gain.setValueAtTime(.0001, n);
    g.gain.linearRampToValueAtTime(vol, n + Math.min(att, d * .5));
    g.gain.exponentialRampToValueAtTime(.0001, n + d);
    o.connect(g).connect(MG);
    o.start(n);
    o.stop(n + d + .05);
  } catch (e) {}
}
const RL_STING = {
  // a pass: two quick rising notes and a little sparkle on top
  pass() { const f = rlVar(NOTE(79)); rlSoftTone(f, .12, 0, 'triangle', .07, f * 1.5, .02); rlSoftTone(f * 2, .18, .09, 'sine', .05, 0, .03); },
  // a lap: a rising four-note figure; the last lap goes one higher and ends on a long note
  lap(last) {
    const r = rlVar(NOTE(72), .03), up = [1, 1.26, 1.5, 2];
    up.forEach((m, i) => rlSoftTone(r * m, i == 3 ? (last ? .5 : .28) : .13, i * .09, 'triangle', .07, 0, .02));
    if (last) { rlSoftTone(r * 2.52, .5, .36, 'sine', .05, 0, .05); noise(.25, .3, .03, 3000, 7000); }
  },
  // a drift caught: a short chirp of the tyres
  drift() { noise(.16, 0, .05, rlVar(2400, .2), 1500); },
  // onto a kerb or the grass: a soft thud
  kerb() { rlSoftTone(rlVar(110, .15), .14, 0, 'triangle', .09, 70, .01); noise(.08, 0, .035, 300, 160); },
  // the springs after a bump or a crest
  land() { rlSoftTone(rlVar(150, .15), .16, 0, 'sine', .08, 80, .01); },
  // the start of a zoom: air rushing up, a rising hum under it
  zoom() { noise(.5, 0, .07, rlVar(500, .2), 3600); rlSoftTone(rlVar(180), .45, 0, 'sawtooth', .025, 420, .08); },
  // a boost star or a bubble picked up
  get() { [0, 4, 7, 12].forEach((d, i) => rlSoftTone(rlVar(NOTE(84 + d), .02), .12, i * .045, 'sine', .05, 0, .01)); },
  // the countdown's lights and the start
  tick() { rlSoftTone(rlVar(520, .01), .16, 0, 'triangle', .1, 0, .015); },
  go() { rlSoftTone(1040, .34, 0, 'triangle', .1, 0, .015); rlSoftTone(1560, .34, .07, 'sine', .07, 0, .02); noise(.3, 0, .04, 800, 3000); },
};
// the engine and the road: one small graph kept for the race (two oscillators with a putter, one noise loop into four filters)
function rlEngNew(a) {
  const o = a.createOscillator(), o2 = a.createOscillator(), f = a.createBiquadFilter(), am = a.createGain(), lfo = a.createOscillator(), ld = a.createGain(), g = a.createGain();
  o.type = 'sawtooth';
  o2.type = 'triangle';
  f.type = 'lowpass';
  f.frequency.value = 380;
  f.Q.value = 1.2;
  am.gain.value = .75;
  lfo.type = 'sine';
  lfo.frequency.value = 11;
  ld.gain.value = .25;
  g.gain.value = 0;
  lfo.connect(ld).connect(am.gain);
  o.connect(f);
  o2.connect(f);
  f.connect(am).connect(g).connect(MG);
  // two seconds of noise, looped (made once a race)
  const len = a.sampleRate * 2 | 0, buf = a.createBuffer(1, len, a.sampleRate), x = buf.getChannelData(0);
  let s = 22222;
  for (let i = 0; i < len; i++) { s = (s * 16807) % 2147483647; x[i] = s / 1073741823.5 - 1; }
  const ns = a.createBufferSource();
  ns.buffer = buf;
  ns.loop = true;
  const band = (type, fr, Q) => {
    const b = a.createBiquadFilter(), bg = a.createGain();
    b.type = type; b.frequency.value = fr; b.Q.value = Q; bg.gain.value = 0;
    ns.connect(b).connect(bg).connect(MG);
    return { b, g: bg };
  };
  const E = { o, o2, f, lfo, g, ns, road: band('bandpass', 700, .7), scr: band('bandpass', 2100, 7), rum: band('lowpass', 150, 1), zoom: band('bandpass', 900, 1.4),
    n: 0, drift: false, rough: 0, boost: false, air: 0, sv: rlVar(2100, .16) };
  o.start(); o2.start(); lfo.start(); ns.start();
  return E;
}
function rlEngStop(E) {
  try {
    const a = ac(), t = a.currentTime;
    for (const k of [E.g, E.road.g, E.scr.g, E.rum.g, E.zoom.g]) k.gain.setTargetAtTime(0, t, .04);
    for (const k of [E.o, E.o2, E.lfo, E.ns]) k.stop(t + .25);
  } catch (e) {}
}
// each frame: the sounds follow the kart (only with sound on; quiet while paused, hidden, before the lights and after the finish)
function rlEngine() {
  if (!RL) return;
  const st = RL.st, P = st.P, F = RL.fx, want = rlSnd() && !RL.paused && !GH.held && !st.done && !document.hidden && st.cd < 3;
  try {
    if (want && !RL.eng) RL.eng = rlEngNew(ac());
    const E = RL.eng;
    if (!E) return;
    // moments: a drift caught, the kerb, a landing (heard once each)
    const drift = want && P.drifting, rough = want && F ? F.kerb | 0 : 0, boost = want && P.boost > 0;
    if (drift && !E.drift) { E.sv = rlVar(2100, .16); RL_STING.drift(); }
    if (rough && !E.rough) RL_STING.kerb();
    if (F && want && st.cd <= 0) {
      if (F.sy < -.035) E.air = 1;
      else if (E.air && F.sy > .01) { E.air = 0; RL_STING.land(); rlPetEv(RL, 'land'); }
    }
    E.drift = drift; E.rough = rough; E.boost = boost;
    if (++E.n % 2 && want) return; // (the levels move every other frame: they glide between)
    const a = ac(), now = a.currentTime, sp = Math.max(0, Math.min(1.3, P.v / RL_VMAX)), on = want ? 1 : 0, tc = .07;
    const fr = 48 + 74 * sp + (boost ? 16 : 0) + (drift ? 6 * Math.sin(now * 23) : 0);
    E.o.frequency.setTargetAtTime(fr, now, tc);
    E.o2.frequency.setTargetAtTime(fr * 1.5, now, tc);
    E.lfo.frequency.setTargetAtTime(9 + 20 * sp, now, tc);
    E.f.frequency.setTargetAtTime(300 + 520 * sp + (boost ? 260 : 0), now, tc);
    E.g.gain.setTargetAtTime(on * (.02 + .012 * sp), now, .08);
    E.road.b.frequency.setTargetAtTime(500 + 1100 * sp, now, tc);
    E.road.g.gain.setTargetAtTime(on * (st.cd > 0 ? 0 : .02 * sp * sp + (st.W.fall == 'rain' ? .008 : 0)), now, .1);
    E.scr.b.frequency.setTargetAtTime(E.sv * (1 + .05 * Math.sin(now * 31)) * (.9 + .2 * Math.min(1, P.dsp || 0)), now, .03);
    E.scr.g.gain.setTargetAtTime(drift ? .05 * Math.min(1, sp * 1.4) : P.spin > 0 && on ? .035 : 0, now, drift ? .05 : .09);
    E.rum.b.frequency.setTargetAtTime(rough == 2 ? 210 : 140, now, tc);
    E.rum.g.gain.setTargetAtTime(rough ? (.1 + .05 * Math.sin(now * 150)) * Math.min(1, sp * 1.6) : 0, now, .03);
    E.zoom.b.frequency.setTargetAtTime(boost ? 1500 + 900 * Math.min(1, P.boost) : 700, now, .12);
    E.zoom.g.gain.setTargetAtTime(boost ? .035 * Math.min(1, P.boost / .3) : 0, now, boost ? .05 : .18);
  } catch (e) {}
}

/* ---- the menu's hero: the pet in the child's kart (the rig, facing the child, breathing and blinking; a tap makes it cheer and
   sounds the horn). Without the rig or a pet the helmet stays. Calm mode: one still picture. ---- */
function rlHeroPet(r) {
  const box = document.getElementById('rlhcar');
  if (!box) return;
  const seat = rlPetSeat(box, document.getElementById('rlhpet'), 'idle');
  box.onclick = () => { rlHorn(r.horn || 'beep'); if (seat) seat.cheer(); };
}
// the rig in a kart's box (120 x 84, the car's wheels under the canvas and its body over it): pose 'idle' or 'cheer'
function rlPetSeat(box, cv, pose) {
  if (!cv || !box || !cv.getContext || typeof PETRIG == 'undefined' || !S.pet) return null;
  const k = RLH.k, cw = Math.min(520, Math.round((box.clientWidth || 200) * Math.min(2, devicePixelRatio || 1))), q = k * cw / 120;
  const rig = PETRIG.make({ px: Math.round(200 * q) }), g = cv.getContext('2d'), x0 = 60 - 140 * k, y0 = RLH.fy - 228 * k;
  cv.width = Math.ceil(280 * q);
  cv.height = Math.ceil(252 * q);
  cv.style.cssText = `left:${x0 / 1.2}%;top:${y0 / .84}%;width:${280 * k / 1.2}%;height:${252 * k / .84}%`;
  let last = 0, n = 0, cheer = 0;
  const draw = () => { g.clearRect(0, 0, cv.width, cv.height); rig.draw(g, 140 * q, 228 * q, 200 * q); };
  rig.p.then(ok => {
    if (!ok || !cv.isConnected) return;
    rig.set(pose).update(.3, true);
    draw();
    box.classList.add('pet');
    if (rlCalm()) return;
    const f = t => {
      if (!cv.isConnected) return;
      const dt = last ? Math.min(.1, (t - last) / 1000) : 0;
      last = t;
      if (cheer > 0 && (cheer -= dt) <= 0) rig.set(pose);
      rig.update(dt);
      if (++n % 2 == 0) draw();
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });
  return { cheer() { if (!rlCalm()) { cheer = 1.3; rig.set('cheer'); } } };
}
// the end card's podium: the pet cheers in the child's kart on its step (the kart of the picture is under it: without the rig it stays)
function rlEndPet(o, r) {
  const you = o && o.querySelector('.rl-pody'), svg = you && you.closest('svg'), host = svg && svg.parentNode;
  if (!host || typeof PETRIG == 'undefined' || !S.pet) return;
  // (smaller than the picture's kart, and standing on the step, so that the pet's head and hat stay inside the picture)
  const [x0, y0, w0] = you.getAttribute('data-b').split(' ').map(Number), w = w0 * .74, x = x0 + (w0 - w) / 2, y = y0 + w0 * .7 + 2.5 - w * .7, W = host.clientWidth, H = host.clientHeight;
  if (!W || !H) return;
  const sc = Math.max(W / 240, H / 100), kx = rlMyKx(r);
  const car = part => `<svg class="art rl-hk-${part}" viewBox="0 0 120 84" aria-hidden="true" focusable="false">${rlCarArt(r.body || 'kart', r.paint, r.stk || '', 'you', false, kx, part)}</svg>`;
  const box = document.createElement('div');
  box.className = 'rl-hcar rl-epet';
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = `left:${(W - 240 * sc) / 2 + x * sc}px;top:${(H - 100 * sc) / 2 + y * sc}px;width:${w * sc}px`;
  box.innerHTML = `${car('w')}<canvas class="rl-hpet" width="2" height="2"></canvas>${car('b')}`;
  if (getComputedStyle(host).position == 'static') host.style.position = 'relative';
  host.appendChild(box);
  box.style.visibility = 'hidden';
  if (!rlPetSeat(box, box.querySelector('canvas'), 'cheer')) { box.remove(); return; }
  // shown, with the picture's own kart hidden, only once the rig has drawn
  const t0 = rlNow(), wait = () => {
    if (!box.isConnected) return;
    if (box.classList.contains('pet')) { box.style.visibility = ''; you.style.display = 'none'; } else if (rlNow() - t0 < 4000) requestAnimationFrame(wait); else box.remove();
  };
  wait();
}
/* ---------- Star Rally, HERO-RALLY-PLAY (owner decision 2026-12-04, Star Rally gameplay; the full design: docs/PROGRESS.md) ----------
   In the rally part (tools/build.py PARTS). rlNew (63-game-race.js) calls rlPlayNew when given a help level (o.as): the race screen
   always gives one; without one (older engine checks) a race keeps the old rules. rlStep hands such a race to rlStep2.
   - Bends push the kart out (Easy too): steer into them, or slide onto the grass (RL_GRASS) or into the rails. The inside of a bend
     is shorter (rlLineF). Drift (rlDriftStep) charges in three steps for a zoom, but spins if held past the bend.
   - Rivals (rlRivalStep) slow for bends, take the inside line, sometimes run wide or spin, no catch-up from the front, never cut in
     front of a faster kart. Pace: the skilled time (RL_TG) and the track's place in the cups (RL_MG, RL_GVC), in Pro never faster
     than the skilled time plus RL_MFLOOR.
   - 4th to 6th place fails; the card shows where the time went on the track's map. Stars (S.rally.sk bits): 1 podium, 2 clean
     (RL_AS bumps), 4 target time (RL_TG plus RL_TGM); S.rally.stars keeps the best of either rules.
   - Older grades: a narrower road, harder bends, closer rivals (RL_GV). Help levels (RL_AS) default from the grade and step with
     S.rally.asu; holding Go or random steering never passes (tools/rally-bots.js). */

/* ---- words: the new sentences wait for the owner (RALLY_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?rallywords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (rlW2Preview, as bbW2Preview in 61d-bb-play.js). */
var RALLY_W2 = true; // owner approved 2026-12-05 (all 15 Star Rally sentences)
const RALLY_W2T = {
  failTitle: 'Not on the podium this time',
  off: 'Off the road', wall: 'Bumps', spin: 'Spins', drift: 'Drifts gone wrong', line: 'Wide in the bends',
  whyOff: 'Steer into the bends to stay on the road.',
  whyWall: 'Keep away from the rails.',
  whySpin: 'Steer round the cones, rolling things and animals.',
  whyDrift: 'Let go of Drift before the bend ends.',
  whyLine: 'Keep to the inside of the bends.',
  gap: 'The podium was this far ahead.',
  starClean: 'A clean race for a star.', starTime: 'Beat the clock for a star.',
  dlong: 'Too long! Let go of Drift sooner.',
};
function rlW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]rallywords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && rlW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) RALLY_W2 = true; } catch (e) {}
const rlW = k => (RALLY_W2 ? RALLY_W2T[k] : '');

/* ---- help levels (0 No help ... 3 Most help) ----
   push: how hard the bends push (share); hold: the steering helper (road widths a second it adds to the child's own steering back
   from the edge; it never steers for a child who does not); box: the hit box of cones, rolling things and animals; spin: a spin's length; m: rivals this much
   slower (share of the target time); clean: bumps allowed for the clean star; dgr: how long a drift may run on after its bend (s);
   dpush: how much looser a drifting kart is; slip: a drift onto a puddle or ice spins (0 only on ice) */
const RL_AS = [
  { push: 1, hold: 0, box: 1, spin: 1, m: 0, clean: 1, dgr: .3, dpush: 1.3, slip: 1 },
  { push: .92, hold: .1, box: .92, spin: .9, m: .012, clean: 2, dgr: .4, dpush: 1.22, slip: 1 },
  { push: .84, hold: .18, box: .85, spin: .8, m: .024, clean: 3, dgr: .5, dpush: 1.15, slip: 0 },
  { push: .76, hold: .28, box: .78, spin: .7, m: .036, clean: 4, dgr: .65, dpush: 1.08, slip: 0 },
];
// by grade (gv: 0 Pre-K to 2nd, 1 3rd, 2 4th to 6th): the road's width, the bends' push, rivals closer to the skilled time
const RL_GV = [{ rw: 1, push: 1, m: 0 }, { rw: .93, push: 1.07, m: -.012 }, { rw: .87, push: 1.14, m: -.024 }];
/* RL_GVC[gv][as]: a share added to each cup's margins so the kid bot's pass rate never rises from one cup to the next at any grade
   and help level (tools/rally-bots.js --calibgv, then fixed with 200 races a track; the youngest at Most help: zeros). */
const RL_GVC = [
  [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  [[0, .042, .065, .089, .108, -.023, .056, -.145, -.145, 0], [0, .075, .061, .193, .07, -.042, .043, -.145, -.014, 0], [0, .103, .052, .089, .028, -.084, .01, -.089, -.014, 0], [-.009, .103, .019, .155, .018, -.09, .037, -.028, -.028, .023]],
  [[0, .07, .108, .164, .169, .028, .075, -.145, -.145, 0], [0, .047, .08, .127, .099, .015, .066, -.145, .019, 0], [0, .038, .061, .103, .038, -.033, .024, -.145, .014, 0], [-.005, .052, .056, .188, .019, -.033, .024, -.019, .001, .033]]
];
const RL_PK = { easy: .42, pro: .38 }; // the bends' push by driving mode (the old rules: Easy .105, Pro .35)
const RL_GRASS = .32; // the speed on the grass (share; the old rules Easy .6, Pro .52): leaving the road costs a lot
const RL_TURN = 2; // the steering (old rules 1.7): with full steering a kart at its own speed holds the tightest bend (Pro: Go let go)
const RL_LINE = .05; // the racing line: through a tight bend the inside is this much shorter than the middle (the outside as much longer)
const RL_COAST = .7; // Pro: the speed without Go (old rules .8): letting go slows the kart for a bend (slower still in a tight one)
const RL_EASE = .045; // Easy drives by itself and eases into a bend: its speed over 1 + RL_EASE x (the curve - 1); Pro without Go the same
// the speed (share) the kart keeps by itself on a curve c: Easy, or Pro without Go
const rlSelfV = (easy, c) => (easy ? RL_CRUISE : RL_COAST) / (1 + RL_EASE * Math.max(0, Math.abs(c) - 1));
const RL_RC = .028; // rivals slow for a bend: their speed over 1 + RL_RC x its curve
const RL_SPREAD = [-.04, -.018, 0, .02, .045];
const RL_RMISS = .12; // the chance a rival does not steer round a hazard ahead (it spins)
// Pro, [gv][as]: on these gentle tracks holding Go loses only 8-20% on the skilled time, so the rivals are never slower than the
// gas bot's best of four races less 5% (never more with more help). Gas then misses the podium.
const RL_MCAP = {
  'city-1': [[.13, .12, .11, .1], [.57, .14, .12, .11], [.56, .23, .16, .03]],
  'snow-2': [[.31, .22, .11, .11], [.13, .13, .12, .06], [.31, .23, .17, .15]],
  'woods-2': [[.32, .29, .26, .15], [.31, .17, .12, .04], [.12, .12, .12, .06]],
  'woods-1m': [[.44, .4, .4, .12], [.26, .26, .05, .05], [.25, .16, .16, .16]]
};
const RL_MFLOOR = .03; // Pro: the rivals are never faster than 3% over the skilled time, so a skilled driver can reach the podium
// (Easy drives at its own steady speed, so there the young child's bot sets the margins alone)
const RL_TGM = [.06, 1]; // the target time: the skilled time plus 6% and a second
const rlGv = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const rlAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const rlAsLevel = (r = rlPeek()) => Math.max(0, Math.min(3, rlAsBase() + rlNum(r.asu, 0, 3)));
// the cup list's order of tracks (30): the difficulty curve follows it
const RL_CUPORD = RL_CUPS.flatMap(c => c.races.map(q => q[0]));
/* RL_MG: per track in cup order, the podium's margin over the skilled time (share) for the youngest at Most help, before the help's
   and the grade's own (RL_AS m, RL_GV m). Set with the young-child bot of tools/rally-bots.js (--calib) so that its pass rate falls
   from about 95% on the first track to about 55% on the last (the --calib quantile of its time over the skilled time, less Most help's
   own RL_AS m). A track's margin follows how much a young child loses on it, not its place alone: the pass rate is what falls. */
const RL_MG = [.186, .127, .15, .15, .099, .133, .057, .018, .158, .123, .095, .168, .1, .107, .018, .156, .009, .102, .027, .102, .088, .049, -.045, .115, .048, .043, .186, .097, .003, -.031];
/* RL_TG: the skilled driver's race time per track, driving mode and grade: {id: [easy gv0, gv1, gv2, pro gv0, gv1, gv2]} in seconds.
   Easy gv0 (what RL_MG is set against): tools/rally-bots.js --targets of the first rules (the slower of two races, the better of No
   help and Most help). Pro gv0: the larger of that and --targets at Most help (at most 6% more). 3rd and 4th-6th grade (gv1, gv2):
   --targets --seeds 5 at the grade's own help level on its own road (the 4th best of five races), so the rivals follow what a skilled
   driver can do on a grade's narrower road with its cones.
   A track not in the table: its length at the mode's speed. */
const RL_TG = {
  'meadow-0': [52.3, 55.5, 59.9, 46.4, 46.3, 47.8], 'beach-0': [64.3, 64.3, 73.1, 55.4, 55.3, 56.8],
  'meadow-1': [60.9, 68.1, 67.6, 52, 52, 51.9], 'beach-1': [61.4, 65.3, 68.2, 53.1, 53.1, 52.7],
  'snow-0': [57.3, 60.2, 63.4, 49.6, 49.6, 49.9], 'meadow-2': [62.1, 64, 65.1, 52.9, 51, 54.7],
  'snow-1': [64.6, 69.7, 70.8, 54.9, 55.7, 54], 'city-0': [65.1, 66.1, 67.8, 52.8, 60.6, 65.1],
  'beach-2': [66.3, 70.5, 73.8, 57, 58, 58.5], 'city-1': [59.6, 62.5, 64.3, 50.7, 50.7, 55.2],
  'snow-2': [66.1, 65.8, 65.9, 63.1, 67, 61], 'city-2': [71.5, 79.4, 79.7, 59.7, 60.9, 62.5],
  'woods-0': [58.6, 64.1, 63.3, 48.5, 48.3, 47.9], 'woods-1': [58.2, 62.6, 61.3, 48.1, 48.5, 50.2],
  'woods-2': [61.2, 63.1, 62.1, 48.4, 55.8, 56.5], 'meadow-0m': [51.2, 57.1, 55, 46.3, 46.5, 46.7],
  'beach-0m': [69.9, 65.1, 69.6, 59.7, 56.8, 55.9], 'meadow-1m': [61, 64.2, 65.5, 51.9, 55.3, 53.2],
  'beach-1m': [66.6, 67.6, 70.3, 53.1, 53.2, 53.6], 'snow-0m': [56.4, 61.7, 63.2, 49.3, 49.5, 49.3],
  'meadow-2m': [63.8, 66.3, 67.4, 54.7, 51.4, 52.9], 'snow-1m': [64.1, 64.5, 66.3, 54, 55, 54.5],
  'city-0m': [68.1, 67.8, 67.3, 56.8, 59.8, 62.7], 'beach-2m': [65.9, 74, 76.9, 56.9, 57.6, 58.2],
  'city-1m': [60.5, 63.9, 64.8, 50.4, 50.4, 50.7], 'snow-2m': [68.1, 65, 71.6, 60.7, 68.2, 63],
  'city-2m': [69.6, 72.7, 73.7, 64.6, 66.9, 67.1], 'woods-0m': [58.2, 63.2, 63.6, 48, 48.1, 48.6],
  'woods-1m': [61.9, 64.8, 66.2, 48.3, 53.4, 52.9], 'woods-2m': [62.6, 63.8, 63.8, 47.7, 50.8, 50.8]
};
const RL_TGI = { easy: 0, pro: 3 };
function rlTref(tid, mode, gv) {
  const t = RL_TG && RL_TG[tid];
  if (t && t[RL_TGI[mode] + gv]) return t[RL_TGI[mode] + gv];
  const T = rlTrack(tid);
  return (T.L * RL_TRK[tid].laps) / ((mode == 'pro' ? .97 : RL_CRUISE * 1.03) * RL_VMAX) + 2;
}
const rlTarget = (tid, mode, gv) => Math.round((rlTref(tid, mode, gv) * (1 + RL_TGM[0]) + RL_TGM[1]) * 10) / 10;
const rlMargin = (tid, as, gv, mode = 'pro') => {
  const i = RL_CUPORD.indexOf(tid), m = RL_MG ? RL_MG[i < 0 ? 0 : i] : .12 - .003 * Math.max(0, i);
  const c = i >= 0 ? RL_GVC[gv][as][Math.floor(i / 3)] : 0, t = m + RL_AS[as].m + RL_GV[gv].m + c;
  return mode == 'pro' ? Math.max(RL_MFLOOR, Math.min(RL_MCAP[tid] ? RL_MCAP[tid][gv][as] : 1, t)) : t;
};
// the track as a race of a grade drives it: the road narrower for older children (the drawing reads st.T too)
const RL_BUILT2 = {};
function rlTrackGv(tid, gv) {
  const T = rlTrack(tid), k = RL_GV[gv].rw;
  if (k == 1) return T;
  const key = tid + '~' + gv;
  return RL_BUILT2[key] || (RL_BUILT2[key] = Object.assign({}, T, { rw: T.rw.map(w => w * k), ob: rlConesGv(T), gv }));
}
// older grades' narrower roads: in a row of three cones 7 segments apart (no room to weave at speed) the middle-of-the-road cone
// moves to its neighbour's side, leaving a clean line. Same indexes (obAt is shared); the youngest's track is not changed
function rlConesGv(T) {
  const ob = T.ob.map(o => Object.assign({}, o)), cs = ob.map((o, i) => i).filter(i => ob[i].k == 'cone').sort((i, j) => ob[i].s - ob[j].s);
  for (let a = 0; a + 2 < cs.length; a++) {
    const r3 = [cs[a], cs[a + 1], cs[a + 2]].map(i => ob[i]);
    if (r3[1].s - r3[0].s != 7 || r3[2].s - r3[1].s != 7) continue;
    const z = r3.findIndex(o => o.x == 0);
    if (z >= 0) r3[z].x = r3[z ? z - 1 : 1].x;
    a += 2;
  }
  return ob;
}
// the push of a bend for a race (per unit of curve and speed squared), with the grippy tyres
const rlPushK = st => (st.np ? RL_PK[st.mode] * st.np.A.push * RL_GV[st.np.gv].push : .35 * (st.mode == 'easy' ? .3 : 1)) * (1 - .08 * st.up.grip);
// the racing line: progress through a bend is this share faster on the inside (x on the bend's inside side, -1 to 1)
const rlLineF = (x, cur, rw) => 1 + RL_LINE * Math.max(-1, Math.min(1, x * Math.sign(cur) / Math.max(.5, rw))) * Math.min(1, Math.abs(cur) / 6);
// a rival's speed (share of RL_VMAX) at pace b on a road whose bend just ahead is c
const rlRivalV = (b, c) => b / (1 + RL_RC * Math.abs(c));
// the curve a rival brakes for: the tightest one in the next k segments
function rlAheadC(T, s, k) {
  let m = 0;
  for (let j = 0; j < k; j++) { const c = T.cv[rlMod(s + j, T.n)]; if (Math.abs(c) > Math.abs(m)) m = c; }
  return m;
}
// how long a rival at pace b takes alone (start from the grid, accelerate, slow for bends, the inside line): for its pace
function rlFreeRun(T, laps, b, d0) {
  const fin = RL_START * RL_SEG + laps * T.L, dt = 1 / 30;
  let d = d0, v = 0, t = 0;
  while (d < fin && t < 400) {
    const s = rlMod(Math.floor(d / RL_SEG), T.n), c = rlAheadC(T, s, 8), ct = rlRivalV(b, c) * RL_VMAX;
    v += Math.max(-.6 * RL_VMAX * dt, Math.min(.42 * RL_VMAX * dt, ct - v));
    const cs = T.cv[s];
    d += v * dt * rlLineF(Math.sign(cs) * .45 * T.rw[s], cs, T.rw[s]);
    t += dt;
  }
  return t - (d - fin) / Math.max(1, v);
}
// the pace that finishes alone in time t: t(b) = a + u / b, fitted from two runs (cached per track and grade)
const RL_FREE = {};
function rlPaceFor(T, tid, laps, t, d0) {
  const key = tid + '~' + (T.gv || 0) + '~' + Math.round(d0);
  const f = RL_FREE[key] || (RL_FREE[key] = (() => { const t1 = rlFreeRun(T, laps, .7, d0), t2 = rlFreeRun(T, laps, 1, d0), u = (t1 - t2) / (1 / .7 - 1); return { a: t2 - u, u }; })());
  return Math.max(.4, Math.min(1.3, f.u / Math.max(5, t - f.a)));
}
// a new race by these rules (rlNew calls it when o.as is given)
function rlPlayNew(st, o) {
  const as = Math.max(0, Math.min(3, o.as | 0)), gv = Math.max(0, Math.min(2, o.gv | 0)), A = RL_AS[as];
  st.T = rlTrackGv(st.tid, gv);
  st.help = 0;
  const tref = rlTref(st.tid, st.mode, gv), m = rlMargin(st.tid, as, gv, st.mode);
  st.np = { as, gv, A, tref, tg: rlTarget(st.tid, st.mode, gv), m, loss: { off: 0, wall: 0, spin: 0, drift: 0, line: 0 }, mk: [], bumps: 0, dm: 0,
    lc: '', lcT: -9, dst: 0, offT: 0, wallT: 0, lv: 0 };
  // the rivals' paces: each finishes alone about RL_SPREAD around the podium's time (shuffled by the seed: the old rlNew already
  // shuffled their bases, so the order of their bases is kept)
  const order = st.cars.map((c, i) => [c.base, i]).sort((a, b) => a[0] - b[0]).map(q => q[1]).reverse(); // fastest first
  order.forEach((ci, k) => {
    const c = st.cars[ci], tk = tref * (1 + m + (st.champ ? RL_SPREAD[0] : RL_SPREAD[k]));
    c.base = rlPaceFor(st.T, st.tid, st.laps, tk, c.d);
    if (st.champ) c.base *= 1 - RL_CHAMP_EASE * Math.min(RL_CHAMP_MAX, Math.max(0, st.champ.n | 0));
    c.e = 0;
  });
  if (!st.trial) st.rec = { cur: '', n: 0, d0: 0, best: null };
}
// a mistake the card will show: count it (the clean star) and mark where (the road map), once per incident
function rlMiss(st, k, seg) {
  const N = st.np;
  if (k != 'line') {
    N.bumps++;
    if (N.mk.length < 40) N.mk.push([seg, k]);
  }
  N.lc = k;
  N.lcT = st.rt;
  st.ev.push(['miss', k]);
}
// the drift (both modes): start in a bend, charge, let go for a zoom; the risks above. into: the drift's own start condition
function rlDriftStep(st, seg, cur, sp, into, held) {
  const P = st.P, N = st.np, U = st.up, dt = RL_DT;
  if (P.spin > 0) { P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; return; }
  if (!P.drifting) {
    if (N.dlock) { N.dlock = held || into; P.dh = 0; return; } // after a drift went wrong: let go first
    if (into) {
      P.dh += dt;
      if (P.dh > (held ? 0 : .35)) {
        P.drifting = true;
        P.dsp = 0;
        N.dst = 0;
        P.dside = Math.sign(cur);
        st.ev.push(['drift']);
      }
    } else P.dh = 0;
    return;
  }
  P.dsp += dt;
  const lv = P.dsp >= 1.5 ? 3 : P.dsp >= .9 ? 2 : P.dsp >= .45 ? 1 : 0;
  if (lv > N.lv) st.ev.push(['dlv', lv]);
  N.lv = lv;
  const go = held ? true : into; // still drifting: the button held, or Pro's turn still held into the bend
  // the bend ended under a held drift: a moment's grace, then a spin
  if (Math.abs(cur) < 1 || Math.sign(cur) != P.dside) N.dst += dt;
  else N.dst = 0;
  const brk = why => {
    P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; N.dm++; N.dlock = true;
    rlMiss(st, 'drift', seg);
    st.ev.push(['dmiss', why]);
  };
  if (go && N.dst > N.A.dgr) {
    brk('long');
    rlCrash(st, P, 'drift', .4);
    return;
  }
  if (P.off) { brk('off'); return; }
  if (P.surf == 'i' || (P.surf == 'p' && N.A.slip)) { brk('slip'); rlCrash(st, P, 'drift', .3); return; }
  if (!go) {
    if (lv >= 1) {
      P.boost = Math.max(P.boost, [0, .55, .95, 1.35][lv] * (1 + .15 * U.turbo));
      st.drifts++;
      st.ev.push(['zoom', lv]);
    }
    P.drifting = false; P.dh = P.dsp = 0; N.lv = 0;
  }
}
// the rivals by these rules: see the bend coming and slow for it, the inside line, a little hurry when far behind, no wait for a
// child who is behind; lanes, hazards and spins as before
function rlRivalStep(st, c, P, dt) {
  const T = st.T, n = T.n, cs = rlMod(Math.floor(c.d / RL_SEG), n), crw = T.rw[cs], gap = (P.d - c.d) / (RL_VMAX * .8);
  const ca = rlAheadC(T, cs, 8);
  let ct = rlRivalV(c.base, ca) * (1 + c.wob) * (gap > 1 ? 1 + Math.min(.04, .012 * (gap - 1)) : 1) * RL_VMAX;
  if ((c.wobT -= dt) <= 0) {
    c.wobT = 2 + st.rnd() * 3;
    c.wob = (st.rnd() - .5) * .04;
    // now and then a rival runs a little wide in a bend (it costs it time, as it would a child)
    c.wide = Math.abs(ca) >= 3 && st.rnd() < .18 ? 1.2 : 0;
  }
  const csf = rlSurf(T, cs, c.x);
  if (csf) ct *= csf == 's' ? .75 : .9;
  if (Math.abs(c.x) > crw + .02) ct = Math.min(ct, .6 * RL_VMAX);
  if (c.spin > 0) {
    c.spin -= dt;
    ct = .28 * RL_VMAX;
  } else {
    let block = null;
    for (const o of st.cars.concat([P])) {
      if (o === c) continue;
      const dd = o.d - c.d;
      if (dd > 0 && dd < RL_SEG * 3 && Math.abs(o.x - c.x) < .42 && (!block || dd < block.d - c.d)) block = o;
    }
    // its line: its lane, pulled to the inside of the bend ahead (or wide now and then)
    const pref = Math.max(-(crw - .3), Math.min(crw - .3, c.lx * .5 + Math.sign(ca) * Math.min(1, Math.abs(ca) / 3) * (crw - .35) * (c.wide > 0 ? -.3 : .8)));
    if (c.wide > 0) c.wide -= dt;
    if (block) {
      c.tx = Math.max(-.75, Math.min(.75, block.x + (block.x > c.x || (block.x == c.x && c.x < 0) ? -.6 : .6)));
      if (block.d - c.d < RL_SEG * 1.2) ct = Math.min(ct, (block.v || 0) * .98);
    } else c.tx += (pref - c.tx) * Math.min(1, dt * 1.5);
    rlLook(st, c);
    let fk = 0;
    for (let j = 0; j < 12 && !fk; j++) if (T.dv[rlMod(cs + j, n)]) fk = 1;
    if (fk) {
      if (!c.fs) c.fs = st.rnd() < .5 ? -1 : 1;
      c.tx = c.fs * Math.max(.45, Math.min(Math.abs(c.tx), crw - .3));
    } else c.fs = 0;
    // it looks in its mirror: it does not move across in front of a kart that is close behind and faster
    const pb = c.d - P.d;
    if (pb > 0 && pb < RL_SEG * 4 && P.v > c.v && Math.abs(c.tx - P.x) < .45 && Math.abs(c.x - P.x) >= .3) c.tx = c.x;
    c.tx = Math.max(-(crw - .25), Math.min(crw - .25, c.tx));
    c.x += Math.max(-.9 * dt, Math.min(.9 * dt, c.tx - c.x));
  }
  const hold = rlChampHold(st, c);
  if (hold) {
    ct = Math.min(ct, P.v * RL_CHAMP_HOLD);
    if (c.d > P.d - RL_SEG && Math.abs(c.x - P.x) < .5) c.tx = Math.max(-(crw - .25), Math.min(crw - .25, P.x + (P.x > 0 ? -.6 : .6)));
  }
  c.v += Math.max(-.6 * RL_VMAX * dt, Math.min(.42 * RL_VMAX * dt, ct - c.v));
  const cd0 = c.d;
  c.d += c.v * dt * rlLineF(c.x, T.cv[cs], crw);
  if (hold) {
    if (cd0 <= P.d && c.d > P.d - RL_SEG * .4) {
      c.d = Math.max(cd0, P.d - RL_SEG * .4);
      c.v = Math.min(c.v, P.v);
    }
    if (P.d < st.fin && c.d > st.fin - RL_SEG * .5) c.d = Math.max(cd0, st.fin - RL_SEG * .5);
  }
  if (c.spin <= 0) rlHits(st, c, cd0, c.d);
  if (c.dizzy > 0) c.dizzy -= dt;
  if (!c.fin && c.d >= st.fin) c.fin = st.rt;
}
// one step of a race by these rules (rlStep hands it here)
function rlStep2(st, inp = {}) {
  const dt = RL_DT, P = st.P, T = st.T, L = T.L, easy = st.mode == 'easy', U = st.up, n = T.n, N = st.np, A = N.A;
  if (st.done) return;
  if (st.cd > 0) {
    st.cd -= dt;
    if (st.cd <= 0) st.ev.push(['go']);
    return;
  }
  st.rt += dt;
  const seg = rlMod(Math.floor(P.d / RL_SEG), n), cur = T.cv[seg], sp = P.v / RL_VMAX, rw = T.rw[seg], e0 = st.ev.length, b0 = N.bumps;
  let steer = Math.max(-1, Math.min(1, +inp.steer || 0));
  if (P.spin > 0) steer = 0;
  const sf = rlSurf(T, seg, P.x);
  let grip = 1, cap = 9;
  if (sf == 'p') { grip = st.W.fall == 'rain' ? .22 : .35; cap = easy ? .68 : .72; }
  else if (sf == 's') { grip = .7; cap = easy ? .55 : .5; }
  else if (sf == 'i') grip = .1;
  grip *= st.W.grip || 1;
  grip += (1 - grip) * .2 * U.grip;
  if (sf && sf != P.surf && !st.seen[sf]) { st.seen[sf] = 1; st.ev.push(['surf', sf]); }
  P.surf = sf;
  // speed: Easy keeps its speed by itself, Pro has Go (letting go slows it for a bend); off the road, sand and puddles slow
  const ref = !easy && inp.go ? 1 : rlSelfV(easy, cur);
  let tgt = ref;
  const wasOff = P.off;
  P.off = Math.abs(P.x) > rw + .02;
  if (P.off) tgt = Math.min(tgt, RL_GRASS); // the grass is slow (the old rules: Easy .6, Pro .52)
  tgt = Math.min(tgt, cap);
  if (P.boost > 0) {
    P.boost -= dt;
    tgt = 1.18 + .03 * U.turbo;
  }
  if (P.spin > 0) {
    P.spin -= dt;
    tgt = easy ? .3 : .22;
    if (P.spin <= 0) P.dizzy = .9;
  } else if (P.dizzy > 0) P.dizzy -= dt;
  if (P.shield > 0) P.shield -= dt;
  if (P.bumpT > 0) P.bumpT -= dt;
  const dv = tgt * RL_VMAX - P.v;
  P.v += Math.max(-(P.off || P.spin > 0 ? 1.2 : .6) * RL_VMAX * dt, Math.min(.45 * RL_VMAX * dt, dv));
  // the drift: the Drift button in a bend (both modes), or in Pro a turn held into a bend at speed
  const dbtn = !!inp.drift && st.drift;
  const into = dbtn ? (P.drifting || (Math.abs(cur) >= 2 && sp > .6)) : !easy && Math.abs(steer) > .5 && Math.sign(steer) == Math.sign(cur) && Math.abs(cur) >= 2 && sp > .74;
  rlDriftStep(st, seg, cur, sp, into, dbtn);
  const turn = RL_TURN * (P.drifting ? 1.5 : 1);
  P.s += (steer - P.s) * Math.min(1, dt * 10);
  const pk = rlPushK(st) * (P.drifting ? A.dpush : 1);
  const want = steer * turn * sp - pk * cur * sp * sp;
  P.vx += (want - P.vx) * Math.min(1, grip * dt * 30);
  const x0 = P.x;
  P.x += P.vx * dt;
  // the steering helper (help level): near the edge, a child steering back toward the road is pulled back more; it adds to the
  // child's steering and never drives for a child who does not steer
  if (A.hold && P.spin <= 0 && Math.abs(P.x) > .62 * rw && steer * Math.sign(P.x) < 0) P.x -= Math.sign(P.x) * A.hold * dt;
  const bar = T.fl[seg] & 4 ? rw + .1 - RL_CARW / 2 : 0, vin = Math.abs(P.x - x0) / dt;
  if (bar && Math.abs(P.x) > bar) {
    const dr = P.drifting;
    rlWall(st, P, Math.sign(P.x), Math.sign(P.x) * bar, vin);
    if (dr && P.drifting) { P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; N.dm++; N.dlock = true; rlMiss(st, 'drift', seg); st.ev.push(['dmiss', 'wall']); }
  } else if (Math.abs(P.x) > rw + .5) {
    P.x = Math.sign(P.x) * (rw + .5);
    P.v *= 1 - 1.5 * dt;
  }
  // scraping along a rail is slow (as slow as the grass, soon): the rails are no bumper to lean on
  if (bar && Math.abs(P.x) >= bar - .005 && P.v > RL_GRASS * RL_VMAX) P.v -= (P.v - RL_GRASS * RL_VMAX) * 2.5 * dt;
  const band = .12 + RL_CARW / 2;
  if (T.dv[seg] && Math.abs(P.x) < band) {
    const side = Math.sign(x0) || 1;
    if (!T.dv[rlMod(seg - 1, n)] || Math.abs(x0) < band) rlCrash(st, P, 'wall', .8), P.x = side * band;
    else rlWall(st, P, -side, side * band, vin);
  }
  if (A.hold && !steer && Math.abs(P.x) < band + .1) for (let j = 1; j < 10; j++) if (T.dv[rlMod(seg + j, n)]) { P.x += (Math.sign(P.x) || 1) * .5 * A.hold * dt; break; }
  const d0 = P.d;
  P.d += P.v * dt * rlLineF(P.x, cur, rw);
  rlHits(st, P, d0, P.d);
  // what went wrong this step, for the card: a new spin, a new bump into a rail, a trip off the road (once it lasts 0.3 s)
  if (N.bumps == b0) {
    const ev = st.ev.slice(e0), cr = ev.find(e => e[0] == 'crash');
    if (cr) rlMiss(st, cr[1] == 'wall' ? 'wall' : 'spin', seg);
    else if (ev.some(e => e[0] == 'wall') && !(N.lc == 'wall' && st.rt - N.lcT < 1.5)) rlMiss(st, 'wall', seg); // a scrape along a rail counts once
    else if (ev.some(e => e[0] == 'wall')) N.lcT = st.rt;
  }
  if (P.off) {
    N.offT += dt;
    if (N.offT >= .3 && N.offT - dt < .3) rlMiss(st, 'off', seg);
  } else if (!wasOff || N.offT > .3) N.offT = 0;
  // time lost: below the speed it would have had, while a mistake lasts and while it gets back up to speed (1.2 s)
  const cause = P.spin > 0 ? (N.lc == 'wall' ? 'wall' : N.lc == 'drift' ? 'drift' : 'spin') : P.off && N.offT >= .3 ? 'off' : st.rt - N.lcT < 1.2 && N.lc ? N.lc : '';
  if (cause && P.boost <= 0) N.loss[cause] += Math.max(0, 1 - P.v / (ref * RL_VMAX)) * dt;
  // wide in a bend: what the inside would have gained
  if (Math.abs(cur) >= 2 && !P.off) N.loss.line += Math.max(0, rlLineF(Math.sign(cur) * .7 * rw, cur, rw) - rlLineF(P.x, cur, rw)) * dt;
  // sparkles, pads, the gate (as before)
  const s0 = Math.floor(d0 / RL_SEG), s1 = Math.floor(P.d / RL_SEG);
  for (let s = s0; s <= s1; s++) {
    const a = T.spAt[rlMod(s, n)];
    if (a) for (const i of a) {
      const [ss, x] = T.sp[i], at = rlCross(L, d0, P.d, rlMod(ss, n) * RL_SEG + RL_SEG / 2);
      if (at < 0) continue;
      const id = Math.floor(at / L) + 1;
      if (st.taken[i] != id && Math.abs(P.x - x) < .26) {
        st.taken[i] = id;
        P.spk++;
        st.ev.push(['spark', P.spk]);
      }
    }
  }
  const px = T.padAt[seg];
  if (px != null && Math.abs(P.x - px) < .3 && P.spin <= 0) {
    const key = Math.floor(P.d / L) * 1000 + T.pads.findIndex(p => rlMod(seg - p[0], n) < 6);
    if (key != st.padKey) {
      st.padKey = key;
      P.boost = Math.max(P.boost, 1.1 * (1 + .15 * U.turbo));
      st.ev.push(['pad']);
    }
  }
  if (st.quiz && rlCross(L, d0, P.d, T.gate * RL_SEG) >= 0) {
    const lanes = [-.62, 0, .62], k = lanes.reduce((b, l, i) => (Math.abs(P.x - l) < Math.abs(P.x - lanes[b]) ? i : b), 0);
    const ok = st.q.opts[k] === st.q.a;
    if (ok) P.boost = Math.max(P.boost, 1.4);
    st.ev.push(['gate', ok, st.q.a]);
    st.q = rlGateQ(st);
  }
  for (const c of st.cars) {
    rlRivalStep(st, c, P, dt);
    const dd = c.d - P.d;
    if (Math.abs(dd) < RL_SEG * .8 && Math.abs(c.x - P.x) < RL_CARW * .95) {
      const side = Math.sign(P.x - c.x) || (P.x < 0 ? -1 : 1), back = dd > 0 ? P : c, front = dd > 0 ? c : P;
      if (st.rt > 3 && back.v - front.v > .2 * RL_VMAX && Math.abs(dd) > RL_SEG * .3 && back.spin <= 0) {
        rlCrash(st, back, 'bonk');
        back.v = Math.min(back.v, front.v * .7);
      }
      if (dd > 0) {
        P.v = Math.min(P.v, c.v * .9);
        P.d = Math.min(P.d, c.d - RL_SEG * .8);
      } else {
        c.v = Math.min(c.v, P.v * .9);
        c.d = Math.min(c.d, P.d - RL_SEG * .8);
      }
      P.x += side * .05;
      c.x -= side * .05;
      if (P.bumpT <= 0) {
        P.bumpT = .6;
        st.ev.push(['bump']);
      }
    }
  }
  if (st.rec) rlRec(st);
  const lap = rlLap(st, P.d);
  if (lap != P.lap && lap <= st.laps + 1) {
    const over = (P.d - (RL_START * RL_SEG + (lap - 1) * L)) / Math.max(1, P.v), lt = st.rt - over - P.lap0;
    P.laps.push(lt);
    P.lap0 = st.rt - over;
    if (st.rec) rlRecLap(st, lt);
    if (lap <= st.laps) {
      P.lap = lap;
      st.ev.push(['lap', lap]);
    }
  }
  if (!st.trial) {
    const pl = rlPlace(st);
    if (pl < P.place) {
      const by = st.cars.filter(c => c.d < P.d).sort((a, b) => b.d - a.d)[0];
      if (by) st.ev.push(['pass', by.rv]);
    }
    P.place = pl;
  }
  if (P.d >= st.fin) {
    st.done = true;
    P.time = st.rt - (P.d - st.fin) / Math.max(1, P.v);
    P.place = st.trial ? 1 : 1 + st.cars.filter(c => c.fin && c.fin <= P.time).length;
    st.pass = st.trial || P.place <= 3;
    st.ev.push(['finish']);
  }
}
// the stars a finished race earns by these rules (bits: 1 the podium, 2 clean, 4 the target time)
function rlRate(st) {
  if (!st.np || !st.done || st.trial) return 0;
  const P = st.P;
  return (P.place <= 3 ? 1 : 0) | (P.place <= 3 && st.np.bumps <= st.np.A.clean ? 2 : 0) | (P.place <= 3 && P.time <= st.np.tg ? 4 : 0);
}
const rlBits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
// how far ahead the podium was (s): the third finisher's time, or where the third car was when the child finished
function rlPodGap(st) {
  const P = st.P, fins = st.cars.map(c => c.fin).filter(Boolean).sort((a, b) => a - b);
  if (P.place <= 3 || fins.length < 3) return 0;
  return Math.max(0, P.time - fins[2]);
}

/* ---- the save (rlS calls it): sk {track: bits}, asu (Auto's step up, 0-3), asf {c: track, n: failed races in a row there} ---- */
function rlPlayS(r) {
  const sk = rlObj(r.sk);
  r.sk = {};
  for (const k in sk) { const v = rlNum(sk[k], 0, 7); if (RL_TRK[k] && v) r.sk[k] = v; }
  if (rlNum(r.asu, 0, 3)) r.asu = rlNum(r.asu, 0, 3); else delete r.asu;
  const f = rlObj(r.asf);
  if (RL_TRK[f.c] && rlNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: rlNum(f.n, 1, 9) }; else delete r.asf;
}
// Auto after a race: two failed races in a row on a track step the help up; a three-star race steps it back down (never below the
// grade's own level)
function rlAsNote(r, st) {
  let u = rlNum(r.asu, 0, 3);
  if (st.P.place > 3) {
    const f = rlObj(r.asf), n = f.c == st.tid ? rlNum(f.n, 0, 9) + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.tid, n };
  } else {
    delete r.asf;
    if (rlBits(rlRate(st)) == 3) u--;
  }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}

/* ---- pictures of what went wrong (SVG in the --a-* roles; no words) ---- */
const RL_MISS_K = ['off', 'wall', 'spin', 'drift', 'line'];
const RL_MISS_C = { off: 'g', wall: 'o', spin: 'v', drift: 'c', line: 'b' };
const RL_MISS_ART = {
  // off the road: the road's edge and grass tufts, the kart's track running onto them
  off: () => ghR(2, 4, 16, 32, 3, 'e') + ghL('M10 8V32', 'w', 1.6, .7).replace('/>', ' stroke-dasharray="3 3"/>') + ghR(18, 4, 20, 32, 3, 'g', .45) +
    ghL('M22 30l2-6 2 6M30 22l2-6 2 6M24 14l2-6 2 6', 'g', 2.2) + ghL('M10 34C12 24 18 18 30 12', 'k', 2, .55).replace('/>', ' stroke-dasharray="2 3"/>'),
  // a bump: the rail's stripes and a star burst
  wall: () => ghR(4, 6, 8, 28, 2, 'r') + ghR(4, 12, 8, 5, 0, 'w') + ghR(4, 23, 8, 5, 0, 'w') +
    ghP('M24 9l2.6 6.4 6.8-1.4-4.4 5.4 4.4 5.4-6.8-1.4L24 31l-2.6-6.4-6.8 1.4 4.4-5.4-4.4-5.4 6.8 1.4z', 'y') + ghC(24, 20, 3.4, 'o'),
  // a spin: a swirl round a dizzy dot
  spin: () => ghL('M20 20m-3 0a3 3 0 1 1 6 0a6 6 0 1 1-12 0a9 9 0 1 1 18 0a12 12 0 1 1-24 0', 'v', 2.6) + ghC(20, 20, 2.6, 'k'),
  // a drift gone wrong: the slide's arc of sparks broken off
  drift: () => ghL('M6 32C8 18 18 10 30 8', 'c', 3) + ghL('M30 8l-6 0M30 8l-2 6', 'c', 3) + ghL('M14 26l6 4M18 20l6 4', 'w', 2.6) +
    ghL('M14 26l6 4M18 20l6 4', 'r', 1.6),
  // wide in a bend: the bend's road, the kart's line on its outside and the short line on its inside
  line: () => ghL('M6 36C6 14 14 6 36 6', 'e', 12) + ghL('M10 36C10 18 18 10 36 10', 'g', 2, .9) +
    ghL('M2 36C2 10 10 2 36 2', 'b', 2.2).replace('/>', ' stroke-dasharray="3 3"/>'),
};
const rlMissSVG = (k, cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${RL_MISS_ART[k]()}</svg>`;
// the track's road map (rlRoadMap) with where the mistakes happened: a dot in the mistake's colour for each (close ones as one)
function rlMissMap(st) {
  const T = rlTrack(st.tid), n = T.n, pts = [];
  let x = 0, y = 0, a = -Math.PI / 2, x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (let i = 0; i < n; i++) {
    a += T.cv[i] * .011;
    x += Math.cos(a); y += Math.sin(a);
    pts.push([x, y]);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const k = Math.min(80 / Math.max(1, x1 - x0), 46 / Math.max(1, y1 - y0)), ox = 50 - (x0 + x1) / 2 * k, oy = 32 - (y0 + y1) / 2 * k, seen = [];
  let dots = '';
  for (const [s, kind] of st.np.mk) {
    const [px, py] = pts[rlMod(s, n)], cx = ox + px * k, cy = oy + py * k;
    if (seen.some(q => q[2] == kind && Math.hypot(q[0] - cx, q[1] - cy) < 4)) continue;
    seen.push([cx, cy, kind]);
    dots += ghC(cx, cy, 3.6, 'w') + ghC(cx, cy, 2.6, RL_MISS_C[kind]);
  }
  return rlRoadMap(st.tid).replace('</svg>', dots + '</svg>');
}
const rlSec = v => (Math.round(v * 10) / 10).toFixed(1) + ' s';
// the end card's part (both rules' words: RALLY_W2 off shows the pictures and numbers only):
// passed: the three stars' reasons (the podium, a clean race, the clock), each lit or not; not clean: where the bumps were
// failed: the road map with the mistakes, the time each kind cost, how far ahead the podium was
function rlPlayCard(st) {
  const N = st.np, P = st.P, bits = rlRate(st), fail = P.place > 3, W = RALLY_W2;
  const loss = RL_MISS_K.map(k => [k, N.loss[k]]).filter(q => q[1] >= .2).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const badge = (on, ic, num, k) => `<li class="rl-sb${on ? ' on' : ''}">${ico(ic, 32)}${num ? `<b>${num}</b>` : ''}${W && k ? `<span>${esc(rlW(k))}</span>` : ''}</li>`;
  let h = `<div class="rl-play${fail ? ' fail' : ''}">`;
  if (!fail) h += `<ul class="rl-sbs" aria-hidden="true">${badge(bits & 1, 'trophy', '', '')}${badge(bits & 2, 'check-circle', N.bumps ? String(N.bumps) : '', 'starClean')}` +
    `${badge(bits & 4, 'timer', rlTime(N.tg * 1000), 'starTime')}</ul>`;
  if (fail || N.bumps > N.A.clean) {
    h += `<div class="rl-why"><div class="rl-wmap" role="img" aria-label="${W ? esc(rlW('gap')) : 'The race track'}">${rlMissMap(st)}</div>`;
    if (loss.length) h += `<ul class="rl-wl"${W ? '' : ' aria-hidden="true"'}>${loss.map(([k, v]) => `<li class="rl-w-${k}">${rlMissSVG(k)}<b>+${rlSec(v)}</b>` +
      `${W ? `<span>${esc(rlW('why' + k[0].toUpperCase() + k.slice(1)))}</span>` : ''}</li>`).join('')}</ul>`;
    h += '</div>';
    if (fail) h += `<p class="rl-gap"${W ? '' : ' aria-hidden="true"'}>${ico('trophy', 28)}<b>+${rlSec(rlPodGap(st))}</b>${W ? `<span>${esc(rlW('gap'))}</span>` : ''}</p>`;
  }
  return h + '</div>';
}
// in the race: a picture pops up for a mistake; the Drift button fills as the drift charges and flashes when it goes wrong
function rlPlayEv(R, k, a) {
  const box = document.getElementById('rl');
  if (!box) return;
  if (k == 'miss' && a != 'line') {
    let p = document.getElementById('rlpop');
    if (!p) { p = document.createElement('div'); p.id = 'rlpop'; p.className = 'rl-pop'; p.setAttribute('aria-hidden', 'true'); box.appendChild(p); }
    p.innerHTML = rlMissSVG(a);
    p.className = 'rl-pop on rl-w-' + a;
    clearTimeout(R.popT);
    R.popT = setTimeout(() => { p.className = 'rl-pop'; }, 900);
    if (RALLY_W2 && a == 'drift' && R.st.np.dm) rlMsg(rlW('dlong'), 1200);
  }
  const b = document.getElementById('rldr');
  if (!b) return;
  if (k == 'drift') b.dataset.lv = '0';
  else if (k == 'dlv') b.dataset.lv = String(a);
  else if (k == 'zoom') delete b.dataset.lv;
  else if (k == 'dmiss') {
    delete b.dataset.lv;
    b.classList.add('miss');
    clearTimeout(R.dmT);
    R.dmT = setTimeout(() => b.classList.remove('miss'), 700);
  }
}
// each frame: the Drift button empties when the drift ended without a zoom
function rlPlayHud(R) {
  const b = document.getElementById('rldr');
  if (b && !R.st.P.drifting && b.dataset.lv != null) delete b.dataset.lv;
}

var RALLY_VER='v236'; // last line: the whole file ran (checked by dataReady() before the app starts)
