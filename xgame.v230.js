/* Whistlestop xgame v230. BUILT by tools/build.py from 49e-xgame.css, 59x-xgame.js, 59y-xgame-art.js, d-teachx-xgame.js: never edit by hand.
   index.html v230 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v230.js. */
(function(){var s=document.createElement('style');s.id='css-xgame';s.textContent="/* HERO-XGAME: the Game Room's challenge strip, the collection book and the unlock moment (src/js/59x-xgame.js, part xgame). Tokens\n   only; motion on transform and opacity, none in calm mode or with reduced motion. .xg-y: Pre-K and K (pictures only, 96 px targets). */\n.xg-sil *{fill:var(--ink)!important;stroke:var(--ink)!important;opacity:1!important}\n.xg-sil{opacity:.2}\n.xg-strip{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,340px);gap:var(--s-4);max-width:1040px;margin:0 auto var(--s-5);align-items:stretch}\n.xg-day{min-width:0;padding:var(--s-3) var(--s-4) var(--s-4);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}\n.xg-day h2,.xg-sec h2{display:flex;align-items:center;gap:var(--s-2);margin:0 0 var(--s-3);font-family:var(--font-display);font-size:var(--fs-4);line-height:1.2;color:var(--ink)}\n.xg-day h2 .ic,.xg-sec h2 .ic{flex:none;color:var(--play)}\n.xg-stk{display:inline-flex;align-items:center;gap:2px;margin-left:auto;padding:2px var(--s-3) 2px var(--s-2);border-radius:var(--r-pill);background:var(--play-tint);font-size:var(--fs-3)}\n.xg-stk .ic{color:var(--play-shade)}\n.xg-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-3);align-items:stretch}\n.xg-tiles.n2{grid-template-columns:repeat(2,minmax(0,1fr))}\n.xg-ch{position:relative;display:flex;flex-direction:column;align-items:center;gap:var(--s-1);min-height:96px;padding:var(--s-1) var(--s-1) var(--s-2);border:0;border-radius:var(--r-card);\n  background:var(--surface-2);color:var(--ink);font:inherit;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.xg-ch:active{transform:translateY(3px)}\n.xg-chp{display:block;width:100%;height:56px;border-radius:calc(var(--r-card) - 4px);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.xg-chp .gh-art{width:100%;height:100%}\n.xg-chs{display:flex;align-items:center;justify-content:center;min-height:30px;color:var(--play-shade)}\n.xg-sk3{display:inline-flex;color:var(--star-shade)}.xg-sk3 .ic{margin:0 -2px}\n.xg-cht{font-size:var(--fs-2);font-weight:700;line-height:1.25;text-align:center}\n.xg-chk{position:absolute;top:var(--s-1);right:var(--s-1);display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--surface);color:var(--ink-3);box-shadow:0 2px 0 var(--ledge-soft)}\n.xg-ch.done{background:var(--good-tint);box-shadow:inset 0 0 0 3px var(--good),0 4px 0 var(--ledge-soft)}\n.xg-ch.done .xg-chk{background:var(--good-ink);color:var(--surface)}\n.xg-ch.pop .xg-chk{animation:xg-pop var(--t-xl) var(--spring) both}\n@keyframes xg-pop{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.4);opacity:1}100%{transform:scale(1)}}\n.xg-gift{display:grid;place-items:center;min-height:96px;border-radius:var(--r-card);background:var(--star-tint);font-size:48px;line-height:1}\n.xg-gift svg{width:72px;height:72px}\n.xg-tiles:has(.xg-gift).n3{grid-template-columns:repeat(4,minmax(0,1fr))}.xg-tiles:has(.xg-gift).n2{grid-template-columns:repeat(3,minmax(0,1fr))}\n.xg-bookb{display:grid;grid-template-columns:96px minmax(0,1fr) auto;align-items:center;gap:var(--s-3);min-height:96px;padding:var(--s-3);border:0;border-radius:var(--r-card);\n  background:var(--surface);color:var(--ink);font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft);transition:transform var(--t-fast) var(--ease)}\n.xg-bookb:active{transform:translateY(3px)}\n.xg-bkn{display:block;width:96px;height:96px;border-radius:var(--r-card);background:linear-gradient(var(--sc-sky-1),var(--sc-sky))}\n.xg-dart,.xg-sart{display:block;width:100%;height:100%}\n.xg-bkt{display:flex;flex-direction:column;gap:var(--s-1);min-width:0}\n.xg-bkt>b{font-family:var(--font-display);font-size:var(--fs-4);line-height:1.15}\n.xg-bks{display:flex;align-items:center;gap:var(--s-1);font-size:var(--fs-4)}.xg-bks .ic{color:var(--star-shade)}.xg-bks span{color:var(--ink-2);font-size:var(--fs-3)}\n.xg-bkm{font-size:var(--fs-2);color:var(--ink-2);line-height:1.3}\n.xg-bki{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;color:var(--surface);background:var(--play-shade);box-shadow:0 4px 0 var(--play-deep)}\n.xg-y .xg-ch{min-height:120px}.xg-y .xg-chp{height:64px}.xg-y .xg-bookb{min-height:112px}\n@media (max-width:760px){.xg-strip{grid-template-columns:1fr}}\n@media (max-width:480px){.xg-day{padding:var(--s-3)}.xg-tiles{gap:var(--s-2)}.xg-chp{height:48px}.xg-tiles:has(.xg-gift).n3{grid-template-columns:repeat(3,minmax(0,1fr))}.xg-tiles:has(.xg-gift).n3 .xg-gift{grid-column:1/-1;min-height:72px}}\n/* the book */\n.xg-book{display:flex;flex-direction:column;min-height:100%;height:100%}\n.xg-scroll{padding:var(--s-3) var(--s-4) var(--s-7)}\n.xg-scroll>*{max-width:1040px;margin-left:auto;margin-right:auto}\n.xg-h1{display:flex;align-items:center;gap:var(--s-2);margin:0 auto var(--s-3);font-family:var(--font-display);font-size:var(--fs-5);line-height:1.2;color:var(--ink)}\n.xg-h1 .ic{color:var(--play)}.xg-h1 b{margin-left:auto;font-size:var(--fs-4);color:var(--ink-2)}\n.xg-tabs{display:flex;gap:var(--s-2);margin-bottom:var(--s-4)}\n.xg-tabs .xg-tab{flex:1;justify-content:center;min-height:56px}\n.xg-y .xg-tabs .xg-tab{min-height:96px}\n.xg-next{display:grid;grid-template-columns:160px minmax(0,1fr);gap:var(--s-4);align-items:center;margin-bottom:var(--s-5);padding:var(--s-4);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line)}\n.xg-nxp{width:160px;height:160px;border-radius:var(--r-card);background:linear-gradient(var(--sc-sky-1),var(--sc-sky))}\n.xg-nxt h2{margin:0 0 var(--s-2);font-family:var(--font-display);font-size:var(--fs-4);line-height:1.2}\n.xg-h2i{display:flex;align-items:center;gap:var(--s-2)}.xg-h2i .ic{color:var(--play)}\n.xg-need{display:inline-flex;align-items:center;gap:var(--s-1);margin:0 var(--s-4) var(--s-2) 0;font-size:var(--fs-4)}\n.xg-need .ic{color:var(--star-shade)}.xg-need span{color:var(--ink-2);font-size:var(--fs-3)}\n.xg-how{margin:var(--s-2) 0 0;font-size:var(--fs-3);line-height:1.4;color:var(--ink-2)}\n.xg-sec{margin-bottom:var(--s-5)}\n.xg-fair{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:var(--s-3)}\n.xg-pt{display:flex;flex-direction:column;align-items:center;gap:var(--s-1);padding:var(--s-2);border-radius:var(--r-card);background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line)}\n.xg-pt.on{background:linear-gradient(var(--sc-sky-1),var(--sc-sky));box-shadow:inset 0 0 0 3px var(--star)}\n.xg-pt .xg-dart{width:96px;height:96px}\n.xg-ptl{display:flex;align-items:center;justify-content:center;text-align:center;line-height:1.2;gap:var(--s-1);font-size:var(--fs-2);color:var(--ink)}.xg-ptl .ic{color:var(--star-shade)}.xg-pt.on .xg-ptl .ic{color:var(--good)}\n.xg-ptg{display:inline-flex;align-items:center;gap:2px;margin-left:var(--s-1);color:var(--ink-2)}\n.xg-stamps{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,460px),1fr));gap:var(--s-3)}\n.xg-srow{display:grid;grid-template-columns:72px minmax(0,1fr) auto;align-items:center;gap:var(--s-3);padding:var(--s-2) var(--s-3);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line)}\n.xg-sg,.xg-gp{display:block;width:72px;height:48px;border-radius:var(--r-chip);overflow:hidden;background:linear-gradient(var(--gh-a),var(--gh-b))}\n.xg-sn{display:flex;flex-direction:column;min-width:0;font-size:var(--fs-2);color:var(--ink-2)}.xg-sn b{font-size:var(--fs-3);color:var(--ink)}.xg-sn span{display:inline-flex;align-items:center;gap:2px}.xg-sn .ic{color:var(--star-shade)}\n.xg-ss{display:flex;gap:var(--s-1)}\n.xg-st{display:flex;flex-direction:column;align-items:center;font-size:var(--fs-2);color:var(--ink-2)}.xg-st .xg-sart{width:56px;height:56px}.xg-st.on b{color:var(--good)}\n.xg-games{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:var(--s-3)}\n.xg-gc{display:grid;grid-template-columns:96px minmax(0,1fr);gap:var(--s-1) var(--s-3);padding:var(--s-3);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line)}\n.xg-gc .xg-gp{grid-row:span 3;width:96px;height:72px}\n.xg-gc h2{margin:0;font-family:var(--font-display);font-size:var(--fs-4);line-height:1.15}\n.xg-gst{display:flex;align-items:center;gap:var(--s-2);font-size:var(--fs-3)}\n.xg-gl{display:flex;flex-direction:column;gap:var(--s-1);margin:0;padding:0;list-style:none;font-size:var(--fs-3)}\n.xg-gl li{display:inline-flex;align-items:center;gap:var(--s-1)}.xg-gl li>.ic{color:var(--play-shade)}.xg-gl span:not(.xg-sk3){font-size:var(--fs-2);color:var(--ink-2)}\n.xg-big{display:flex;gap:var(--s-6);justify-content:center;font-family:var(--font-display);font-size:var(--fs-6)}\n.xg-big>span{display:inline-flex;align-items:center;gap:var(--s-2)}.xg-big .ic{color:var(--play)}\n.xg-days .xg-how{text-align:center}\n.xg-cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--s-2);max-width:520px;margin:var(--s-4) auto 0}\n.xg-cd{display:grid;place-items:center;aspect-ratio:1;border-radius:50%;background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line);color:var(--ink-3)}\n.xg-cd.on{background:var(--good-ink);color:var(--surface);box-shadow:none}.xg-cd.rest{color:var(--try)}.xg-cd.now{box-shadow:inset 0 0 0 3px var(--play)}\n@media (max-width:480px){.xg-scroll{padding:var(--s-2) var(--s-3) var(--s-7)}.xg-next{grid-template-columns:112px minmax(0,1fr);padding:var(--s-3)}.xg-nxp{width:112px;height:112px}\n  .xg-srow{grid-template-columns:minmax(0,1fr) auto}.xg-sg{display:none}.xg-st .xg-sart{width:48px;height:48px}.xg-big{font-size:var(--fs-5)}}\n/* the unlock moment */\n.xg-mcard{text-align:center}\n.xg-mcard h1{position:relative;display:flex;align-items:center;justify-content:center;gap:var(--s-2);margin:0 0 var(--s-3);font-family:var(--font-display);font-size:var(--fs-5)}\n.xg-mcard h1 .ic{color:var(--play)}\n.xg-mpics{position:relative;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3);margin-bottom:var(--s-3)}\n.xg-mpics.n1{grid-template-columns:1fr}\n.xg-mfig{margin:0;display:flex;flex-direction:column;align-items:center;gap:var(--s-1);animation:xg-pop var(--t-xl) var(--spring) both}\n.xg-mfig svg{width:120px;height:120px}.xg-mpics.n1 .xg-mfig svg{width:200px;height:200px;max-height:34vh}\n.xg-mfig figcaption{font-size:var(--fs-3);font-weight:700}\n.xg-mmore{position:relative;margin:0 0 var(--s-2);font-size:var(--fs-4);font-weight:800;color:var(--ink-2)}\n@media (max-height:620px){.xg-mfig svg{width:84px;height:84px}.xg-mpics.n1 .xg-mfig svg{width:140px;height:140px}.xg-mcard{padding:var(--s-4)}}\nhtml.calm .xg-ch.pop .xg-chk,html.calm .xg-mfig{animation:none}\n@media (prefers-reduced-motion:reduce){.xg-ch.pop .xg-chk,.xg-mfig{animation:none}.xg-ch,.xg-bookb{transition:none}}\n/* POLISH (owner decision 2026-12-08: HERO-XGAME layouts). Here, not in 48-game-hub.css: the games part is at its 400 KB warning, and\n   this part always loads with the Game Room.\n   Phones: the game-time ticket stood over the fair and hid some of it; the fair is now a strip of its own and the ticket sits under it. */\n@media (max-width:480px){\n  .gh-hero{height:auto;overflow:visible;background:none;box-shadow:none;display:flex;flex-direction:column;align-items:center;gap:var(--s-2)}\n  .gh-hero .gh-scene{position:relative;inset:auto;height:108px;border-radius:var(--r-hero);overflow:hidden;\n    background:linear-gradient(var(--sc-sky-1),var(--sc-sky) 62%,var(--sc-green) 63%);box-shadow:inset 0 0 0 2px var(--wash),0 5px 0 var(--sc-green-2)}\n  .gh-hero .gh-tk{position:relative;left:auto;bottom:auto;transform:none;width:min(212px,64%)}\n}\n/* Short landscape (1024 x 600): the challenges took a tall row and pushed the game cards down a scroll; each challenge is now its\n   picture beside its stars and words, the book button smaller (still 64 px and up; Pre-K and K keep 96) */\n@media (max-height:620px) and (orientation:landscape){\n  .gh-why.on{margin-bottom:var(--s-2)}\n  .xg-strip{gap:var(--s-3);margin-bottom:var(--s-4)}\n  .xg-day{padding:var(--s-2) var(--s-3) var(--s-3)}\n  .xg-day h2{margin-bottom:var(--s-2);font-size:var(--fs-3)}\n  .xg-strip{grid-template-columns:minmax(0,1fr) minmax(240px,290px)}\n  .xg-ch{display:grid;grid-template-columns:76px minmax(0,1fr);grid-template-areas:\"p t\" \"s t\";align-content:center;align-items:center;column-gap:var(--s-2);\n    min-height:96px;padding:var(--s-2)}\n  .xg-chp{grid-area:p;height:44px}\n  .xg-chs{grid-area:s;min-height:24px}\n  .xg-cht{grid-area:t;text-align:left}\n  .xg-chk{top:2px;right:auto;left:2px;width:28px;height:28px}\n  .xg-gift{min-height:72px}.xg-gift svg{width:56px;height:56px}\n  .xg-bookb{grid-template-columns:64px minmax(0,1fr) auto;min-height:72px;padding:var(--s-2) var(--s-3)}\n  .xg-bkn{width:64px;height:64px}\n  .xg-bki{width:48px;height:48px}\n  .xg-y .xg-ch{min-height:96px;display:flex}.xg-y .xg-chp{height:56px}.xg-y .xg-chk{top:var(--s-1);right:var(--s-1);left:auto;width:32px;height:32px}.xg-y .xg-bookb{min-height:96px}\n}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- HERO-XGAME (owner ask 2026-12-07: cross-game features): prizes earned by skill, daily challenges, the collection book ----------
   Its own lazy part, xgame (tools/build.py PARTS; GAME_PARTS loads it last, with the Game Room), so start-up carries none of it.
   The Game Room calls it behind typeof (59-game-hub.js): GH.hub() then XG.hubAdd(), GH.scene() adds XG.fairSVG().
   Everything lives in the Game Room: under the game-time ticket a strip with today's challenges and the way into the book.
   1. Prizes (XG_FAIR, the stamps): unlocked by the stars the six games give for SKILL (each game's own stars by skill: Hill Climb's
      stages, Sky Hop's courses, Block Builder's challenges, Star Rally's tracks, Snack Stand's places, Art Challenge's levels). Stars
      are finite and never drop, so a prize is a milestone, never a purchase: nothing is spent, there is no new currency, nothing can be
      ground out by replaying (a replay earns no star already won), and nothing comes from time spent. Two kinds:
      - the fair's decorations (XG_FAIR): a total of stars AND stars in a number of different games (variety, not one game over and
        over). They stand in the Game Room's fair (GH.scene), so a child sees them every visit.
      - stamps: three per game (copper, silver, gold) at that game's stars (XG_TIERS of its most).
      Unlocks are worked out from the games' saves each time (xgUnlocked); the save keeps only which ones the child has seen (the
      unlock moment shows each once).
   2. Daily challenges (xgDraw, pure): 2 (Pre-K, K) or 3 a day from the local date, the child's name and grade (no server), each a
      game and the skill to show in ONE play of any of its levels: 1 pass a level, 2 or 4 that game's skill star, 7 all three stars.
      Kinds fit the grade and the game's help level as it is when the day is drawn: the first is always a pass; a skill star next; the
      third (1st grade up) is three stars only for a child with No or Little help in that game, else the other skill star. The list
      is kept for the day (S.xg.d), so it never changes under the child. The games tell xgRun(game, bits) the stars a play earned.
      All of the day's challenges done: one sticker (award(), the app's sticker book: an existing reward, once a day).
   3. The streak is forgiving: a day counts with ANY one challenge done; the learning streak's rule (STRK.calc) forgives a missed day
      once a week, and the book shows the days done in all, which never goes down.
   4. The collection book (XG.book): Prizes (what is next and how to earn it, every decoration and stamp, silhouettes for the ones to
      come), Games (each game's stars, levels passed, levels with three stars, a best), Days (the streak, the last 14 days).
   Save: S.xg = {d: {k day, c: [[game, bits]...], m done mask, s mask already celebrated, st sticker given}, days: {day: n done}, best,
   seen: {prizeId: 1}}. xgS() drops anything bad and keeps the rest (an old save has none: nothing breaks). */

/* ---- words: the new sentences wait for the owner (XG_W1 off: only words the app already has, and pictures) ----
   Preview: ?xgwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app or
   on app.whistlestoplearning.com (xgW1Preview, as rlW2Preview in 63d-rally-play.js). Pre-K and K see pictures only either way. */
var XG_W1 = true; // owner approved 2026-12-07 (all 52 prize, challenge and book words)
const XG_WT = {
  today: "Today's challenges", book: 'Collection book', prizes: 'Prizes', days: 'Days', next: 'Next prize',
  more: n => `${n} more star${n == 1 ? '' : 's'} to the next prize`,
  howStars: n => `Earn ${n} more star${n == 1 ? '' : 's'} in any game.`, howGames: n => `Earn stars in ${n} more game${n == 1 ? '' : 's'}.`,
  newPrize: 'A new prize!', allDone: 'All done today! Here is a sticker.', streak: 'days in a row', total: 'challenge days',
  fair: 'For the fair', stamps: 'Stamps', perfect: 'levels with 3 stars', passed: 'levels passed',
  dayHow: 'Do one challenge a day. A missed day is OK!',
  hill: ['Finish a stage.', 'Find the three hidden stars on a stage.', 'Beat the target time on a stage.', 'Get 3 stars on a stage.'],
  hop: ['Reach the flag.', 'Find all three gems on a course.', 'Beat the target time on a course.', 'Get 3 stars on a course.'],
  blocks: ['Pass a challenge.', 'Get the gem in a challenge.', 'Pass a challenge with few blocks.', 'Get 3 stars on a challenge.'],
  rally: ['Finish on the podium.', 'Have a clean race.', 'Beat the clock in a race.', 'Get 3 stars in a race.'],
  snack: ['Keep the stand open to the end.', 'Have a day with few mistakes.', 'Give fast service all day.', 'Get 3 stars in a day.'],
  art: ['Pass a level.', 'Get every square right.', 'Pass a level with no peeking.', 'Get 3 stars on a level.'],
  deco: { flowers: 'Flower bed', lanterns: 'Lanterns', kite: 'Kite', fountain: 'Fountain', carousel: 'Carousel', train: 'Little train', arch: 'Star arch', fireworks: 'Fireworks' },
  tier: ['Copper stamp', 'Silver stamp', 'Gold stamp'],
};
function xgW1Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]xgwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && xgW1Preview(location, typeof PLAY != 'undefined' && PLAY.on)) XG_W1 = true; } catch (e) {}
const xgYoung = () => (S.grade == null ? 0 : +S.grade) <= 0; // Pre-K (-1) and K (0): pictures only, big targets
const xgWords = () => XG_W1 && !xgYoung();

/* ---- the six games: what the book and the challenges read from each one's own save (each reader is guarded: a game whose part or
   save is missing counts 0). stars: its stars by skill; max: the most; bits: each level's star bits; help: its help level now
   (0 No help ... 3 Most help); best: [icon, number] or null ---- */
const xgTry = (f, d) => { try { const v = f(); return v == null || (typeof v == 'number' && !isFinite(v)) ? d : v; } catch (e) { return d; } };
const xgVals = o => (o && typeof o == 'object' && !Array.isArray(o) ? Object.values(o) : []).map(v => Math.max(0, Math.min(7, Math.floor(+v || 0))));
const xgB3 = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
const XG_AD = {
  hill: { n: () => HC_ST.length * HC_SPW, max: () => hcMax(), stars: () => Math.min(hcMax(), hcKey()), bits: () => xgVals(garageS().st), help: () => hcAsLevel(), icon: ['check-circle', 'sparkle', 'timer'] },
  hop: { n: () => HOP_COURSES.length, max: () => HOP_COURSES.length * 3, stars: () => hopStarsAll(hopPeek()),
    bits: () => { const r = hopPeek(); return xgVals(r.rv === 2 ? r.sk : r.stars); }, help: () => hopAsLevel(), icon: ['check-circle', 'sparkle', 'timer'] },
  blocks: { n: () => BBC_IDS.length, max: () => BBC_IDS.length * 3, stars: () => xgVals(bbcS().cx).reduce((a, v) => a + xgB3(v), 0),
    bits: () => xgVals(bbcS().cx), help: () => bbcAs(), icon: ['check-circle', 'sparkle', 'blocks'] },
  rally: { n: () => RL_ALL.length, max: () => RL_ALL.length * 3, stars: () => rlStarsAll(), bits: () => xgVals(rlPeek().sk), help: () => rlAsLevel(), icon: ['trophy', 'heart', 'timer'] },
  snack: { n: () => SN_PLACES.length, max: () => SN_PLACES.length * 3, stars: () => snStarsAll(), bits: () => xgVals(snPeek().sk), help: () => snAsLevel(), icon: ['check-circle', 'heart', 'timer'],
    best: () => { const b = Math.max(0, ...xgVals0(snPeek().bd)); return b ? ['coin', b] : null; } },
  art: { n: () => ACH_N, max: () => ACH_N * 3, stars: () => Math.min(ACH_N * 3, ['0', '1', '2', '3'].reduce((a, g) => a + achStars(g), 0)),
    bits: () => achS().g[achGvOf(S.grade)].s.slice(), help: () => achAsLevel(), icon: ['check-circle', 'target', 'eye'] },
};
const xgVals0 = o => (o && typeof o == 'object' && !Array.isArray(o) ? Object.values(o) : []).map(v => Math.max(0, Math.floor(+v || 0)));
const XG_IDS = Object.keys(XG_AD);
const xgGame = id => (typeof GH != 'undefined' && GH.get(id)) || null;
// one game's numbers now (all zero when it cannot be read)
function xgInfo(id) {
  const A = XG_AD[id], bits = xgTry(A.bits, []);
  const max = xgTry(A.max, 0);
  return { id, max, stars: Math.max(0, Math.min(max, xgTry(A.stars, 0))), n: xgTry(A.n, bits.length), passed: bits.filter(v => v & 1).length,
    three: bits.filter(v => v == 7).length, help: Math.max(0, Math.min(3, xgTry(A.help, 3))), best: A.best ? xgTry(A.best, null) : null };
}
const xgAll = () => XG_IDS.filter(xgGame).map(xgInfo);

/* ---- prizes: the fair's decorations [id, total stars, stars in this many games] and each game's three stamps ---- */
const XG_FAIR = [['flowers', 3, 1], ['lanterns', 8, 1], ['kite', 15, 2], ['fountain', 25, 3], ['carousel', 40, 3], ['train', 60, 4], ['arch', 90, 5], ['fireworks', 130, 6]];
const XG_TIERS = [0, .3, .65]; // a stamp at 3 stars, then at this share of the game's most (rounded up)
const xgTierNeed = (max, t) => (t == 0 ? 3 : Math.max(3 + t * 3, Math.ceil(max * XG_TIERS[t])));
// pure: the prizes a set of game infos opens. -> [{id, k: 'fair' | 'stamp', g (game), t (tier), need, have, needG, haveG, open}]
function xgPrizes(infos) {
  const tot = infos.reduce((a, i) => a + i.stars, 0), ng = infos.filter(i => i.stars > 0).length, out = [];
  for (const [id, need, needG] of XG_FAIR) out.push({ id: 'f:' + id, k: 'fair', d: id, need, have: tot, needG, haveG: ng, open: tot >= need && ng >= needG });
  for (const i of infos) for (let t = 0; t < 3; t++) { const need = xgTierNeed(i.max, t); out.push({ id: 's:' + i.id + t, k: 'stamp', g: i.id, t, need, have: i.stars, needG: 0, haveG: 0, open: i.max > 0 && i.stars >= need }); }
  return out;
}
// the next decoration to earn and how far it is (null when all are open)
function xgNext(pr) {
  const f = pr.find(p => p.k == 'fair' && !p.open);
  if (!f) return null;
  return Object.assign({ moreS: Math.max(0, f.need - f.have), moreG: Math.max(0, f.needG - f.haveG), v: Math.min(1, f.have / f.need, f.needG ? f.haveG / f.needG : 1) }, f);
}

/* ---- the save ---- */
const xgN = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
const xgDayOk = k => typeof k == 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(k) && STRK.idx(k) >= 0;
function xgS() {
  const r = S.xg = S.xg && typeof S.xg == 'object' && !Array.isArray(S.xg) ? S.xg : {};
  const d = r.d && typeof r.d == 'object' && !Array.isArray(r.d) ? r.d : null;
  const c = d && Array.isArray(d.c) ? d.c.filter(x => Array.isArray(x) && XG_AD[x[0]] && [1, 2, 4, 7].includes(x[1])).slice(0, 3).map(x => [x[0], x[1]]) : [];
  if (d && xgDayOk(d.k) && c.length) {
    const all = (1 << c.length) - 1;
    r.d = { k: d.k, c, m: xgN(d.m, 0, all), s: xgN(d.s, 0, all) };
    if (typeof d.st == 'string' && d.st.length <= 16) r.d.st = d.st;
    r.d.s &= r.d.m;
  } else delete r.d;
  const days = r.days && typeof r.days == 'object' && !Array.isArray(r.days) ? r.days : {};
  r.days = {};
  const t = STRK.idx(today());
  for (const k in days) if (xgDayOk(k) && STRK.idx(k) > t - STRK.KEEP && STRK.idx(k) <= t && xgN(days[k], 0, 3) > 0) r.days[k] = xgN(days[k], 0, 3);
  r.tot = Math.max(xgN(r.tot, 0, 1e5), Object.keys(r.days).length); // days with a challenge done, in all (kept past the 120 days)
  r.best = xgN(r.best, 0, 1e5);
  const seen = r.seen && typeof r.seen == 'object' && !Array.isArray(r.seen) ? r.seen : {};
  r.seen = {};
  for (const k in seen) if (/^(f:[a-z]+|s:[a-z]+[0-2])$/.test(k) && seen[k]) r.seen[k] = 1;
  return r;
}

/* ---- the daily draw (pure): key the day, who 'name|grade', games [{id, help}] the open games. -> [[game, bits]] ---- */
function xgHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function xgRng(seed) { let a = seed || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function xgDraw(key, who, grade, games) {
  if (!games.length) return [];
  const R = xgRng(xgHash(key + '|' + who)), g = games.slice(), n = Math.min(+grade <= 0 ? 2 : 3, g.length);
  for (let i = g.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [g[i], g[j]] = [g[j], g[i]]; }
  const sk = R() < .5 ? [2, 4] : [4, 2], out = [];
  for (let i = 0; i < n; i++) {
    const h = g[i].help;
    out.push([g[i].id, i == 0 ? 1 : i == 1 ? sk[0] : h <= 1 ? 7 : sk[1]]);
  }
  return out;
}
// today's challenges (drawn once a day and kept)
function xgToday() {
  const r = xgS(), k = today();
  if (!r.d || r.d.k !== k) {
    const games = XG_IDS.filter(id => { const g = xgGame(id); return g && !(g.lock && xgTry(() => g.lock(), '')); }).map(id => ({ id, help: xgInfo(id).help }));
    const c = xgDraw(k, String(S.name || '') + '|' + (S.grade == null ? 0 : +S.grade), S.grade == null ? 0 : +S.grade, games);
    if (c.length) { r.d = { k, c, m: 0, s: 0 }; save(); } else delete r.d;
  }
  return r.d || null;
}
const xgDoneN = d => (d ? d.c.filter((_, i) => d.m >> i & 1).length : 0);
const xgStreak = (r = xgS()) => STRK.calc(r.days, today());

/* ---- the games call this when a play is banked: game id, the stars (bits) that play earned. Never throws. ---- */
function xgRun(game, bits) {
  try {
    bits = xgN(bits, 0, 7);
    if (!XG_AD[game] || !bits) return;
    const d = xgToday();
    if (!d) return;
    let hit = 0;
    d.c.forEach(([g, b], i) => { if (g == game && (bits & b) == b && !(d.m >> i & 1)) { d.m |= 1 << i; hit++; } });
    if (!hit) return;
    const r = xgS(), n = xgDoneN(r.d);
    r.days[r.d.k] = n;
    r.tot = Math.max(r.tot, Object.keys(r.days).length);
    r.best = Math.max(r.best, xgStreak(r).count);
    if (n == r.d.c.length && !r.d.st) { const a = award(); r.d.st = a.s; } // the day's set done: one sticker, once a day
    save();
  } catch (e) { try { logErr('xgame: ' + e.message); } catch (e2) {} }
}

/* ---- pictures ---- */
const xgSvg = (vb, body, cls, label) => `<svg class="art ${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;
const xgDecoSvg = (id, cls = '', label = '') => xgSvg('-55 -110 110 116', XG_DECO[id] ? XG_DECO[id]() : '', 'xg-dart ' + cls, label);
const xgStampSvg = (g, t, cls = '', label = '') => xgSvg('0 0 64 64', xgStampArt(g, t), 'xg-sart ' + cls, label);
const xgPrizeSvg = (p, label) => (p.k == 'fair' ? xgDecoSvg(p.d, p.open ? '' : 'xg-sil', label) : xgStampSvg(p.g, p.t, p.open ? '' : 'xg-sil', label));
const xgPrizeName = p => (p.k == 'fair' ? XG_WT.deco[p.d] : (xgGame(p.g) ? xgGame(p.g).name + ': ' : '') + XG_WT.tier[p.t]);
// the label of a prize: its name with the words on, else the stars it needs (words the app has)
const xgPrizeLab = p => (xgWords() ? xgPrizeName(p) : `${p.need} stars`);
// the skill of a challenge as pictures: the game's icon for that star, or three stars
function xgSkill(g, b, sz = 26) {
  if (b == 7) return `<span class="xg-sk3">${ico('star', sz)}${ico('star', sz)}${ico('star', sz)}</span>`;
  if (b == 1) return `<span class="xg-sk3">${ico('star', sz)}</span>`; // pass a level: its first star
  const A = XG_AD[g];
  return `<span class="xg-sk">${ico(A.icon[b == 1 ? 0 : b == 2 ? 1 : 2], sz)}</span>`;
}
const xgChLine = (g, b) => XG_WT[g][b == 1 ? 0 : b == 2 ? 1 : b == 4 ? 2 : 3];
const xgChLab = (g, b, done) => { const G = xgGame(g), nm = G ? G.name : g; return (xgWords() ? nm + ': ' + xgChLine(g, b) : nm + ', ' + (b == 7 ? '3 stars' : b == 1 ? '1 star' : '1 star')) + (done ? ', done' : ''); };

/* ---- the Game Room: the strip under the ticket, the decorations in the fair, the unlock moment ---- */
const XG = {
  tab: 'prize',
  // the strip: today's challenges (a tap opens that game) and the book's button with the next prize
  stripHTML() {
    const d = xgToday(), y = xgYoung(), w = xgWords(), all = xgAll(), pr = xgPrizes(all), nx = xgNext(pr), st = xgStreak();
    const tiles = d ? d.c.map(([g, b], i) => {
      const done = d.m >> i & 1, fresh = done && !(d.s >> i & 1), G = xgGame(g);
      return `<button class="xg-ch${done ? ' done' : ''}${fresh ? ' pop' : ''}" data-xg="${esc(g)}" aria-label="${esc(xgChLab(g, b, done))}">` +
        `<span class="xg-chp" style="${G ? GH.sky(G) : ''}">${GH.pic(g)}</span><span class="xg-chs">${xgSkill(g, b)}</span>` +
        (w ? `<span class="xg-cht">${esc(xgChLine(g, b))}</span>` : '') +
        `<span class="xg-chk" aria-hidden="true">${ico(done ? 'check' : 'play', 22)}</span></button>`;
    }).join('') : '';
    const gift = d && d.st ? `<span class="xg-gift" role="img" aria-label="${esc(w ? XG_WT.allDone : 'Sticker')}">${stkPic(d.st)}</span>` : '';
    const book = `<button class="xg-bookb" id="xgbook" aria-label="${esc(w ? XG_WT.book : 'Stars')}">` +
      `<span class="xg-bkn">${nx ? xgDecoSvg(nx.d, 'xg-sil') : xgDecoSvg('fireworks')}</span>` +
      `<span class="xg-bkt">${w ? `<b>${esc(XG_WT.book)}</b>` : ''}<span class="xg-bks">${ico('star', 24)}<b>${pr.length ? all.reduce((a, i) => a + i.stars, 0) : 0}</b>` +
      (nx ? `<span>/ ${nx.need}</span>` : '') + `</span>${nx ? UI.meter(nx.v, { kind: 'grow', p: 'play' }) : ''}` +
      (w && nx && nx.moreS ? `<span class="xg-bkm">${esc(XG_WT.more(nx.moreS))}</span>` : '') + `</span><span class="xg-bki" aria-hidden="true">${ico('sticker-book', 30)}</span></button>`;
    return `<section class="xg-strip${y ? ' xg-y' : ''}" aria-label="${esc(w ? XG_WT.today : 'Today')}">` +
      `<div class="xg-day"><h2>${ico('calendar', 26)}<span>${esc(w ? XG_WT.today : 'Today')}</span>` +
      (st.count ? `<span class="xg-stk" role="img" aria-label="${esc(st.count + ' ' + (w ? XG_WT.streak : 'Days'))}">${ico('flame', 22)}<b>${st.count}</b></span>` : '') + `</h2>` +
      `<div class="xg-tiles n${d ? d.c.length : 0}">${tiles}${gift}</div></div>${book}</section>`;
  },
  // called after GH.hub() has drawn: the strip goes under the line about game time; the moments follow
  hubAdd() { try { XG.hubAdd1(); } catch (e) { try { logErr('xgame hub: ' + e.message); } catch (e2) {} } },
  hubAdd1() {
    const why = typeof document != 'undefined' && document.querySelector ? document.querySelector('.gh-why') : null;
    if (!why || !why.insertAdjacentHTML) return;
    why.insertAdjacentHTML('afterend', XG.stripHTML());
    for (const b of document.querySelectorAll('.xg-ch[data-xg]')) b.onclick = () => {
      const g = xgGame(b.dataset.xg), why2 = g && g.lock ? g.lock() : '';
      if (!g) return;
      if (why2) { SFX.wrong(); fbSay(why2, 'warn long', 2600); return; }
      SFX.whoosh(); g.open();
    };
    const bk = document.getElementById('xgbook');
    if (bk) bk.onclick = () => { SFX.pop(2); XG.book(); };
    const r = xgS(), d = r.d;
    if (d && d.m & ~d.s) { d.s = d.m; save(); SFX.chime(); }
    XG.moment();
  },
  // the unlock moment: prizes opened and not seen yet (at most 4 drawn), shown once over the Game Room
  moment() {
    const r = xgS(), fresh = xgPrizes(xgAll()).filter(p => p.open && !r.seen[p.id]);
    if (!fresh.length || document.querySelector('.xg-ovl')) return null;
    for (const p of fresh) r.seen[p.id] = 1;
    save();
    const w = xgWords(), show = fresh.slice(0, 4), el = document.createElement('div');
    el.className = 'ovl rw-ovl xg-ovl';
    el.innerHTML = `<div class="rw-card xg-mcard rw-growc" role="dialog" aria-modal="true" aria-label="${esc(w ? XG_WT.newPrize : 'New!')}">${RW.rays()}` +
      `<h1>${ico('gift', 32)}<span>${esc(w ? XG_WT.newPrize : 'New!')}</span></h1><div class="xg-mpics n${show.length}">` +
      show.map(p => `<figure class="xg-mfig">${xgPrizeSvg(p, xgWords() ? xgPrizeName(p) : 'Prize')}${w ? `<figcaption>${esc(xgPrizeName(p))}</figcaption>` : ''}</figure>`).join('') +
      `</div>${fresh.length > show.length ? `<p class="xg-mmore">+${fresh.length - show.length}</p>` : ''}` +
      `<div class="rw-acts">${UI.btn('Got it!', { kind: 'primary', size: 'lg', icon: 'check', id: 'xgok' })}</div></div>`;
    document.body.appendChild(el);
    try { RW.burst(el.firstChild, 24); } catch (e) {}
    SFX.fanfare();
    const ok = el.querySelector('#xgok');
    ok.onclick = () => { SFX.pop(2); el.remove(); };
    el.addEventListener('keydown', e => { if (e.key == 'Escape') el.remove(); });
    setTimeout(() => { try { ok.focus(); } catch (e) {} }, 50);
    if (S.voice && w) say(XG_WT.newPrize);
    return el;
  },
  // the decorations the child has opened, in the fair (GH.scene's frame)
  fairSVG() {
    let pr = [];
    try { pr = xgPrizes(xgAll()); } catch (e) {}
    return pr.filter(p => p.k == 'fair' && p.open).map(p => { const [x, y, s] = XG_DECO_AT[p.d]; return `<g transform="translate(${x} ${y}) scale(${s})">${XG_DECO[p.d]()}</g>`; }).join('');
  },

  /* ---- the collection book ---- */
  book(tab) {
    if (tab) XG.tab = tab;
    const t = XG.tab, y = xgYoung(), w = xgWords(), all = xgAll(), pr = xgPrizes(all), nx = xgNext(pr);
    const tabs = [['prize', 'gift', w ? XG_WT.prizes : 'Prize'], ['games', 'gamepad', 'Games'], ['days', 'calendar', w ? XG_WT.days : 'Days']].map(([k, ic, l]) =>
      `<button class="btn sm tab xg-tab${k == t ? ' on' : ''}" data-xt="${k}" aria-pressed="${k == t}"${y ? ` aria-label="${esc(l)}"` : ''}>${ico(ic, y ? 40 : 26)}${y ? '' : `<span>${esc(l)}</span>`}</button>`).join('');
    let body = '';
    if (t == 'prize') body = XG.prizeHTML(pr, nx, all);
    else if (t == 'games') body = XG.gamesHTML(all);
    else body = XG.daysHTML();
    const tot = all.reduce((a, i) => a + i.stars, 0), most = all.reduce((a, i) => a + i.max, 0);
    view(`<div class="xg-book${y ? ' xg-y' : ''}"><div class="top tbar gh-top gh-mtop s-play">${UI.ibtn('back', 'Back', { size: 'sm', id: 'back' })}` +
      `<div class="ttl gh-ttl"><span class="gh-tb">${ico('gamepad', 24)}</span><span class="gh-tt"><span class="gh-gn">Game Room</span></span></div>` +
      `${UI.chip('star', tot, { aria: tot + ' of ' + most + ' stars' })}</div>` +
      `<div class="scroll xg-scroll"><h1 class="xg-h1">${ico('sticker-book', 32)}<span>${esc(w ? XG_WT.book : 'Stars')}</span><b>${tot} / ${most}</b></h1>` +
      `<div class="xg-tabs" role="group">${tabs}</div>${body}</div></div>`);
    NAV.bar('games');
    $('#back').onclick = () => { SFX.pop(1); GH.hub(); };
    for (const b of document.querySelectorAll('[data-xt]')) b.onclick = () => { SFX.pop(2); XG.book(b.dataset.xt); };
    for (const b of document.querySelectorAll('.xg-ch[data-xg]')) b.onclick = () => { const g = xgGame(b.dataset.xg); if (g && !(g.lock && g.lock())) { SFX.whoosh(); g.open(); } };
  },
  // what is next and how to earn it, then every decoration and every stamp (silhouettes for the ones to come)
  prizeHTML(pr, nx, all) {
    const w = xgWords();
    const next = nx ? `<section class="xg-next"><div class="xg-nxp">${xgDecoSvg(nx.d, 'xg-sil')}</div><div class="xg-nxt">` +
      (w ? `<h2>${esc(XG_WT.next)}: ${esc(XG_WT.deco[nx.d])}</h2>` : `<h2 class="xg-h2i">${ico('gift', 28)}<span>${nx.need} stars</span></h2>`) +
      `<p class="xg-need">${ico('star', 26)}<b>${nx.have}</b><span>/ ${nx.need}</span></p>` +
      `<p class="xg-need">${ico('gamepad', 26)}<b>${nx.haveG}</b><span>/ ${nx.needG}</span></p>${UI.meter(nx.v, { kind: 'grow', p: 'play', lg: true })}` +
      (w ? `<p class="xg-how">${esc(nx.moreS ? XG_WT.howStars(nx.moreS) : '')} ${esc(nx.moreG ? XG_WT.howGames(nx.moreG) : '')}</p>` : '') + `</div></section>` : '';
    const fair = pr.filter(p => p.k == 'fair').map(p => `<div class="xg-pt${p.open ? ' on' : ''}">${xgPrizeSvg(p, xgPrizeLab(p))}` +
      `<span class="xg-ptl">${p.open ? ico('check-circle', 22) : ico('star', 22)}<b>${p.open && w ? esc(XG_WT.deco[p.d]) : p.need}</b>${!p.open && p.needG > 1 ? `<span class="xg-ptg">${ico('gamepad', 20)}${p.needG}</span>` : ''}</span></div>`).join('');
    const stamps = all.map(i => { const G = xgGame(i.id);
      return `<div class="xg-srow"><span class="xg-sg" style="${GH.sky(G)}">${GH.pic(i.id)}</span><span class="xg-sn"><b>${UI.t(G.short || G.name)}</b>` +
        `<span>${ico('star', 20)}${i.stars} / ${i.max}</span></span><span class="xg-ss">` +
        [0, 1, 2].map(t => { const p = pr.find(q => q.id == 's:' + i.id + t); return `<span class="xg-st${p.open ? ' on' : ''}">${xgPrizeSvg(p, w ? xgPrizeName(p) : p.need + ' stars')}<b>${p.open ? ico('check', 18) : p.need}</b></span>`; }).join('') + '</span></div>'; }).join('');
    return next + `<section class="xg-sec"><h2>${ico('image', 26)}<span>${esc(w ? XG_WT.fair : 'Game Room')}</span></h2><div class="xg-fair">${fair}</div></section>` +
      `<section class="xg-sec"><h2>${ico('medal', 26)}<span>${esc(w ? XG_WT.stamps : 'Games')}</span></h2><div class="xg-stamps">${stamps}</div></section>`;
  },
  // each game: its stars, the levels passed and with three stars, a best
  gamesHTML(all) {
    const w = xgWords();
    return `<div class="xg-games">${all.map(i => { const G = xgGame(i.id);
      return `<section class="xg-gc"><span class="xg-gp" style="${GH.sky(G)}">${GH.pic(i.id)}</span><h2>${UI.t(G.name)}</h2>` +
        `<div class="xg-gst">${UI.stars(i.max ? Math.round(3 * i.stars / i.max) : 0, 3, 26)}<b>${i.stars} / ${i.max}</b></div><ul class="xg-gl">` +
        `<li>${ico('check-circle', 24)}<b>${i.passed} / ${i.n}</b>${w ? `<span>${esc(XG_WT.passed)}</span>` : ''}</li>` +
        `<li><span class="xg-sk3">${ico('star', 18)}${ico('star', 18)}${ico('star', 18)}</span><b>${i.three}</b>${w ? `<span>${esc(XG_WT.perfect)}</span>` : ''}</li>` +
        (i.best ? `<li>${ico(i.best[0], 24, i.best[0] == 'coin' ? 'ic-coin' : '')}<b>${i.best[1]}</b></li>` : '') + `</ul></section>`; }).join('')}</div>`;
  },
  // the streak, the days in all and the last 14 days; today's challenges again
  daysHTML() {
    const r = xgS(), w = xgWords(), st = xgStreak(r), t = STRK.idx(today()), d = xgToday();
    let cal = '';
    for (let i = 13; i >= 0; i--) {
      const k = STRK.key(t - i), n = r.days[k] || 0, rest = st.rests.includes(k);
      cal += `<span class="xg-cd${n ? ' on' : ''}${rest ? ' rest' : ''}${i == 0 ? ' now' : ''}" role="img" aria-label="${esc(k + (n ? ', ' + n : ''))}">` +
        `${n ? ico(n >= 3 || (d && i == 0 && n == d.c.length) ? 'star' : 'check', 22) : rest ? ico('heart', 18) : ''}</span>`;
    }
    const tiles = d ? d.c.map(([g, b], i) => { const done = d.m >> i & 1, G = xgGame(g);
      return `<button class="xg-ch${done ? ' done' : ''}" data-xg="${esc(g)}" aria-label="${esc(xgChLab(g, b, done))}"><span class="xg-chp" style="${G ? GH.sky(G) : ''}">${GH.pic(g)}</span>` +
        `<span class="xg-chs">${xgSkill(g, b)}</span>${w ? `<span class="xg-cht">${esc(xgChLine(g, b))}</span>` : ''}<span class="xg-chk" aria-hidden="true">${ico(done ? 'check' : 'play', 22)}</span></button>`; }).join('') : '';
    return `<section class="xg-sec xg-days"><div class="xg-big"><span role="img" aria-label="${esc(st.count + ' ' + (w ? XG_WT.streak : 'Days'))}">${ico('flame', 40)}<b>${st.count}</b></span>` +
      `<span role="img" aria-label="${esc(r.tot + ' ' + (w ? XG_WT.total : 'Days'))}">${ico('calendar', 40)}<b>${r.tot}</b></span></div>` +
      (w ? `<p class="xg-how">${esc(XG_WT.dayHow)}</p>` : '') + `<div class="xg-cal">${cal}</div></section>` +
      `<section class="xg-sec"><h2>${ico('calendar', 26)}<span>${esc(w ? XG_WT.today : 'Today')}</span></h2><div class="xg-tiles n${d ? d.c.length : 0}">${tiles}</div></section>`;
  },
};
/* ---------- HERO-XGAME: the pictures of the cross-game prizes (part xgame, with 59x-xgame.js) ----------
   Original art drawn in code with the Game Room's helpers (ghC, ghE, ghR, ghP, ghL, ghBall, ghShad, ghPts in 59-game-hub.js; the part
   loads after games). Object-art rules of DESIGN_SYSTEM 6.5: light from the top left, shade / base / highlight, roles var(--a-x) only,
   no ids, gradients, filters, text or raw colours. Pictures only: the names are words behind XG_W1 (59x-xgame.js).
   XG_DECO[id](): a fair decoration in its own frame, standing on (0, 0), about 90 wide and up to 90 high (drawn in the Game Room's
   fair and in the book). xgStampArt(game, tier): a round stamp on a 64 grid, the game's emblem on a scalloped badge of the tier's hue. */
const XG_DECO = {
  // a flower bed: a curved bed of earth with five flowers
  flowers() {
    let s = ghShad(0, 1, 40, 4) + ghE(0, -3, 38, 9, 'n2') + ghE(-2, -5, 35, 7, 'n') + ghE(-12, -7, 12, 2.4, 'n1', .7);
    [[-26, -14, 'r'], [-13, -22, 'y'], [0, -16, 'p'], [13, -24, 'v'], [26, -13, 'o']].forEach(([x, y, h]) => {
      s += ghL(`M${x} -4Q${x - 2} ${(y - 4) / 2} ${x} ${y}`, 'g2', 2.2) + ghE(x - 4, (y - 4) / 2 + 2, 4, 2, 'g', 1, -30);
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; s += ghC(x + Math.cos(a) * 4.2, y + Math.sin(a) * 4.2, 3.4, h + '2'); }
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; s += ghC(x - .4 + Math.cos(a) * 3.8, y - .4 + Math.sin(a) * 3.8, 2.9, h); }
      s += ghBall(x, y, 2.6, 'y');
    });
    return s;
  },
  // paper lanterns on a string between two poles
  lanterns() {
    let s = ghShad(-40, 1, 5, 1.6) + ghShad(40, 1, 5, 1.6) + ghR(-42, -70, 4, 70, 2, 'n2') + ghR(38, -70, 4, 70, 2, 'n2') +
      ghR(-41.4, -70, 1.4, 68, .7, 'n1', .8) + ghR(38.6, -70, 1.4, 68, .7, 'n1', .8) + ghL('M-40 -68Q0 -44 40 -68', 'e3', 1.4);
    [[-26, -58, 'r'], [-10, -52, 'y'], [8, -52, 'g'], [24, -57, 'b']].forEach(([x, y, h]) => {
      s += ghL(`M${x} ${y}v4`, 'e3', 1.2) + ghE(x + .8, y + 13, 7.4, 9, h + '2') + ghE(x - .3, y + 12, 6.6, 8.2, h) +
        ghL(`M${x - 6} ${y + 12}h12M${x - 5} ${y + 8}h10M${x - 5} ${y + 16}h10`, h + '2', .9, .7) + ghR(x - 3, y + 3, 6, 2.4, 1, 'n2') +
        ghR(x - 3, y + 20.4, 6, 2.4, 1, 'n2') + ghE(x - 2.6, y + 8.6, 1.8, 3, 'w', .55, 20) + ghL(`M${x} ${y + 23}v4`, h, 1.4);
    });
    return s;
  },
  // a kite on a long string, tied to a little stake
  kite() {
    const k = (dx, dy, c) => ghPts([[0 + dx, -92 + dy], [16 + dx, -74 + dy], [0 + dx, -46 + dy], [-16 + dx, -74 + dy]]);
    let s = ghShad(22, 1, 5, 1.4) + ghR(20.6, -9, 3, 9, 1, 'n2') + ghL('M22 -8C14 -24 18 -36 0 -48', 'e3', 1.1, .9) +
      ghP(k(1.2, 1.4), 'r2') + ghP(k(0, 0), 'r') + ghP(ghPts([[0, -92], [16, -74], [0, -74]]), 'y') + ghP(ghPts([[0, -74], [-16, -74], [0, -46]]), 'y') +
      ghL('M0 -92V-46M-16 -74H16', 'r3', 1.2, .7) + ghE(-5, -82, 2.4, 4, 'w', .5, 35) + ghL('M0 -46C-6 -38 6 -32 0 -24', 'e3', 1);
    [[-2, -40, 'b'], [2, -32, 'g'], [-1, -25, 'p']].forEach(([x, y, h]) => { s += ghP(`M${x} ${y}l-5 -3v6Z`, h) + ghP(`M${x} ${y}l5 -3v6Z`, h + '2'); });
    return s;
  },
  // a round fountain: a stone basin, a little bowl on a stem and water arcs
  fountain() {
    let s = ghShad(0, 1, 42, 4.6) + ghE(0, -8, 40, 10, 'e2') + ghR(-40, -14, 80, 8, 4, 'e2') + ghE(0, -14, 40, 10, 'e1') + ghE(0, -15, 34, 7.4, 'c') +
      ghE(-10, -17, 14, 2.6, 'w', .5) + ghR(-4, -40, 8, 26, 3, 'e2') + ghR(-3.4, -40, 3, 25, 1.5, 'e1', .9) +
      ghE(0, -40, 15, 4.6, 'e2') + ghE(0, -41.5, 15, 4, 'e1') + ghE(0, -42, 11, 2.8, 'c');
    s += ghL('M-2 -44C-10 -64 -24 -60 -30 -18M2 -44C10 -64 24 -60 30 -18M0 -44C-2 -58 -10 -62 -14 -40M0 -44C2 -58 10 -62 14 -40', 'c1', 2.2, .9) +
      ghL('M0 -44V-60', 'w', 2.6, .9) + ghC(0, -62, 2.4, 'w', .9);
    for (const [x, y] of [[-30, -22], [30, -22], [-14, -36], [14, -36], [-22, -50], [22, -50]]) s += ghC(x, y, 1.4, 'w', .85);
    return s;
  },
  // a carousel: a striped tent roof, a flag, poles and two wooden ponies on a round floor
  carousel() {
    const pony = (x, y, h) => ghE(x, y, 9, 5, h + '2') + ghE(x - .5, y - .6, 8.2, 4.4, h) + ghR(x + 5, y - 11, 4.6, 9, 2, h) +
      ghE(x + 9, y - 10.5, 5, 3, h) + ghC(x + 10, y - 11, .9, 'k') + ghL(`M${x - 6} ${y + 3}l-2 6M${x + 5} ${y + 3}l2 6`, h + '2', 2) +
      ghL(`M${x - 8} ${y - 1}q-5 2 -4 8`, 'n2', 1.6) + ghR(x - 3, y - 6, 6, 2.4, 1, 'r');
    let s = ghShad(0, 1, 44, 4.6) + ghE(0, -5, 42, 8, 'n2') + ghE(0, -7, 42, 7.4, 'n') + ghR(-42, -10, 84, 4, 2, 't1');
    for (const x of [-30, -10, 10, 30]) s += ghR(x - 1.2, -62, 2.4, 54, 1.2, 'y2') + ghR(x - 1.2, -62, 1, 54, .5, 'y1');
    s += pony(-18, -26, 'w') + pony(16, -32, 't');
    let roof = '', roof2 = '';
    for (let i = 0; i < 6; i++) { const x0 = -46 + i * 92 / 6, x1 = x0 + 92 / 6; const tri = ghPts([[0, -92], [x0, -62], [x1, -62]]); if (i % 2) roof += tri; else roof2 += tri; }
    s += ghP(roof2, 'w') + ghP(roof, 'b') + ghP('M0 -92L46 -62H0Z', 'k', .1);
    let sc = 'M-46 -62';
    for (let i = 0; i < 6; i++) sc += 'a7.67 6 0 0 0 15.33 0';
    s += ghP(sc + 'Z', 'y') + ghL('M0 -92V-104', 'e3', 1.6) + ghP('M0 -104L11 -100L0 -96Z', 'r') + ghBall(0, -92, 3, 'y');
    return s;
  },
  // a little steam engine and one carriage on a short track (the train that stops at the fair)
  train() {
    const wheel = (x, r) => ghC(x, -6, r, 'k2') + ghC(x - .5, -6.5, r * .55, 'e1') + ghC(x, -6, r * .2, 'e3');
    let s = ghShad(0, 1, 48, 3.4) + ghR(-50, -2, 100, 3, 1.5, 'n2');
    for (let x = -46; x < 50; x += 10) s += ghR(x, -1.5, 5, 2.4, 1, 'n1');
    s += ghR(-48, -26, 34, 18, 4, 'b2') + ghR(-48, -27, 33, 16, 4, 'b') + ghR(-44, -24, 10, 8, 2, 'c1') + ghR(-30, -24, 10, 8, 2, 'c1') +
      ghR(-50, -30, 38, 4, 2, 'r2') + ghL('M-13 -14H-6', 'e3', 2) + wheel(-40, 6) + wheel(-22, 6);
    s += ghR(-4, -24, 36, 16, 6, 'g2') + ghR(-4, -25, 35, 15, 6, 'g') + ghR(24, -38, 18, 30, 3, 'g2') + ghR(24, -39, 17, 29, 3, 'g') +
      ghR(27, -35, 11, 9, 2, 'c1') + ghR(22, -42, 22, 4, 2, 'r2') + ghR(2, -40, 7, 16, 2, 'k2') + ghR(0, -43, 11, 4, 2, 'k2') +
      ghE(2, -21, 3, 1.6, 'w', .5) + ghR(-6, -12, 50, 4, 2, 'r') + ghP('M44 -12L50 -4H40Z', 'r2') +
      wheel(4, 5) + wheel(16, 5) + wheel(33, 7.4) + ghBall(16, -27, 2.4, 'y') +
      ghC(5, -50, 4.6, 'w', .85) + ghC(-1, -58, 5.6, 'w', .7) + ghC(-9, -66, 6.4, 'w', .55);
    return s;
  },
  // an arch over the way in: two striped posts, a banner and a big star on top
  arch() {
    let s = ghShad(-34, 1, 8, 2) + ghShad(34, 1, 8, 2) + ghR(-40, -64, 12, 64, 3, 'r2') + ghR(28, -64, 12, 64, 3, 'r2') +
      ghR(-40, -64, 10, 64, 3, 'r') + ghR(28, -64, 10, 64, 3, 'r');
    for (let y = -58; y < 0; y += 12) s += ghR(-40, y, 10, 5, 0, 'w', .85) + ghR(28, y, 10, 5, 0, 'w', .85);
    s += ghL('M-34 -62Q0 -92 34 -62', 'v2', 10) + ghL('M-34 -63Q0 -93 34 -63', 'v', 7.4) + ghL('M-30 -66Q0 -90 30 -66', 'v1', 1.6, .8) +
      `<path ${ghF('y2')} stroke="var(--a-y2)" stroke-width="3" stroke-linejoin="round" d="${rwStarD(0, -84, 14, 7)}"/>` +
      `<path ${ghF('y')} d="${rwStarD(-.8, -85, 12.4, 6.2)}"/>` + ghE(-4, -89, 2.6, 1.6, 'w', .7, -30) + ghBall(-34, -66, 4, 'y') + ghBall(34, -66, 4, 'y');
    return s;
  },
  // fireworks over the fair: three bursts of light and the sparks falling
  fireworks() {
    const pop3 = (x, y, r, h) => {
      let d = '', e = '';
      for (let k = 0; k < 12; k++) {
        const a = k * Math.PI / 6, c = Math.cos(a), sn = Math.sin(a);
        d += `M${gh1(x + c * r * .3)} ${gh1(y + sn * r * .3)}L${gh1(x + c * r)} ${gh1(y + sn * r)}`;
        e += `M${gh1(x + c * r * 1.18)} ${gh1(y + sn * r * 1.18)}h.1`;
      }
      return ghL(d, h, 2.4) + ghL(e, h + '1', 3.4) + ghC(x, y, r * .2, 'w', .9);
    };
    return pop3(-22, -70, 18, 'p') + pop3(20, -78, 15, 'y') + pop3(2, -46, 12, 'c') + ghL('M-22 -46V-6M20 -58V-8', 'e3', 1, .5) +
      ghR(-24, -8, 4, 8, 1, 'r') + ghR(18, -10, 4, 10, 1, 'b') + ghShad(-2, 1, 28, 2.4);
  },
};
// where each decoration stands in the Game Room's fair (GH.scene's frame: -420 to 1380 wide, the grass at about 160) and its size.
// The middle (about 470 to 790 past the ticket) is what a phone shows; wider screens show the rest.
const XG_DECO_AT = { flowers: [668, 168, .7], lanterns: [700, 150, .8], kite: [560, 96, .8], fountain: [1010, 166, .8], carousel: [1110, 160, .8],
  train: [880, 172, .8], arch: [-60, 166, .9], fireworks: [180, 112, 1] };
// the stamps' emblems (64 grid, centre 32 32, inside a circle of radius 15)
const XG_EMB = {
  hill: () => ghP('M18 42Q28 26 46 30V44H18Z', 'g') + ghR(25, 26, 14, 7, 3, 'r', 1) + ghC(27, 34, 3.4, 'k2') + ghC(38, 34, 3.4, 'k2') + ghR(29, 22, 7, 5, 2, 'c1'),
  hop: () => ghE(32, 28, 9, 11, 'p2') + ghE(31.4, 27.4, 8, 10, 'p') + ghE(28.6, 23.6, 2.2, 3.4, 'w', .6, 20) + ghL('M32 39Q30 43 33 47', 'e3', 1.2) + ghCloud(32, 46, .4),
  blocks: () => ghP(ghPts([[32, 18], [44, 24], [32, 30], [20, 24]]), 'g1') + ghP(ghPts([[20, 24], [32, 30], [32, 44], [20, 38]]), 'n') + ghP(ghPts([[32, 30], [44, 24], [44, 38], [32, 44]]), 'n2'),
  rally: () => ghL('M24 46V18', 'e3', 2) + ghR(24, 18, 18, 13, 1, 'w') + ghP('M24 18h6v6.5h-6ZM36 18h6v6.5h-6ZM30 24.5h6V31h-6Z', 'k2'),
  snack: () => ghP('M22 32H42L39 46H25Z', 'b') + ghL('M24 36H40M25 41H39', 'b2', 1.2, .8) + ghC(27, 29, 5, 'p') + ghC(34, 27, 6, 'p') + ghC(39, 30, 4, 'p') + ghC(33, 20, 2.6, 'r'),
  art: () => ghE(31, 34, 13, 10, 't') + ghC(25, 31, 2.6, 'r') + ghC(31, 28, 2.6, 'y') + ghC(37, 31, 2.6, 'b') + ghC(28, 38, 2.4, 'g') + ghE(37, 38, 3, 2.4, 'm') +
    ghL('M40 44L48 20', 'n2', 2.6) + ghL('M47 22L49 16', 'v', 3.4),
};
const XG_TIER = ['o', 'e', 'y']; // a stamp's hue by tier: copper, silver, gold
// a stamp: a scalloped badge in the tier's hue, a cream face, the game's emblem and the tier's stars
function xgStampArt(game, tier) {
  const h = XG_TIER[tier] || 'o';
  let sc = '';
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; sc += `M${gh1(32 + Math.cos(a) * 27)} ${gh1(32 + Math.sin(a) * 27)}m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`; }
  let st = '';
  for (let i = 0; i <= tier; i++) { const x = 32 + (i - tier / 2) * 9; st += `<path ${ghF('y2')} d="${rwStarD(x + .4, 55.4, 4.4, 2.2)}"/><path ${ghF('y')} d="${rwStarD(x, 55, 4, 2)}"/>`; }
  return ghShad(32, 61, 22, 2.4) + ghP(sc, h + '2') + ghC(32, 32, 26, h + '2') + ghC(31.2, 31.2, 24.6, h) + ghC(32, 32, 18.4, h + '2') +
    ghC(32, 32, 17, 'm') + ghE(25, 22, 6, 3, 'w', .55, -35) + (XG_EMB[game] ? XG_EMB[game]() : '') + st;
}
/* REC43, BUILT by node tools/en-audio.js --teach-start (never edit): the recorded lines of the Game Room: Art Challenge and the prize card, in the part xgame, added to EN_TEACH0. 10 lines. */
(function(L){try{Object.assign(EN_TEACH0.lines,L)}catch(e){}})({
"A new prize!":"a1a07323f65e",
"Look closely!":"0efa0e481f37",
"Not quite this time.":"afa863c6ac44",
"Now paint it!":"81f8d54b8195",
"Paint each part of the shape.":"70cf653be6a9",
"Paint each square on the list.":"660f09d11958",
"Paint the other corners like a mirror.":"fbb03d40ea42",
"Paint the other half like a mirror.":"d80c08befd28",
"Paint this many of each.":"8fe44cb06639",
"Remember the list, then paint the squares.":"3cbc475b2b7a"});

var XGAME_VER='v230'; // last line: the whole file ran (checked by dataReady() before the app starts)
