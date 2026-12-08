/* Whistlestop hints v226. BUILT by tools/build.py from 39p-pers.css, 39r-ask.css, 39u-stage.css, 39v-qpet.css, 39w-learnw2.css, 39x-prek.css, 39z-pkx.css, 39z-sentw.css, 39m-mist.js, 39n-hintw.js, 39p-pers.js, 39q-persw.js, 39r-ask.js, 39s-askw.js, 39u-stage.js, 39v-qpet.js, 39w-learnw2.js, 39x-prekw.js, 39y-prek.js, 39z-pkx.js, 39z-pkxw.js, 39z-prekart.js, 39z-sentw.js, d-learnw2.js, d-sentw.js: never edit by hand.
   index.html v226 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v226.js. */
(function(){var s=document.createElement('style');s.id='css-hints';s.textContent="/* PERS-01: the Story themes picker (39p-pers.js, part hints). Tokens only. */\n.pp-card{background:var(--surface);border-radius:var(--r-card);border:2px solid var(--line);padding:var(--s-4);max-width:620px;margin:0 auto}\n.pp-h{font-family:var(--font-display);font-size:var(--fs-5);margin:0 0 var(--s-1);text-align:center}\n.pp-sub{margin:0 0 var(--s-3);text-align:center;color:var(--ink-2);font-size:var(--fs-3)}\n.pp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:var(--s-2)}\n.btn.pp-c{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-1);min-height:116px;\n  padding:var(--s-2);border-radius:var(--r-btn);background:var(--surface-2);border:3px solid var(--line);font-size:var(--fs-3);color:var(--ink)}\n.btn.pp-c.on{border-color:var(--brand);background:var(--brand-tint);box-shadow:0 4px 0 var(--brand-shade)}\n.pp-pic{display:flex;align-items:center;justify-content:center;width:56px;height:56px}\n.pp-emo{line-height:1}\n.pp-ok{position:absolute;top:6px;right:6px;color:var(--brand);opacity:0}\n.btn.pp-c.on .pp-ok{opacity:1}\n.pp-ex{margin:var(--s-3) 0 0;padding:var(--s-3);border-radius:var(--r-card);background:var(--paper);font-size:var(--fs-3);line-height:var(--lh-3);min-height:3em}\n.pp-exl{font-weight:700;color:var(--ink-2)}\n.pp-btns{display:flex;justify-content:center;margin-top:var(--s-3)}\n@media (max-width:420px){.pp-card{padding:var(--s-3)}.pp-grid{grid-template-columns:repeat(2,1fr)}.btn.pp-c{min-height:104px}}\n/* ASK-01: the \"Ask the pet\" sheet (askOpen, 39r-ask.js, part hints). Tokens only; every question a 48 px button with its words.\n   The pet and the title in a row with Close, \"Hear the questions again\" (48 px), the answer in a speech bubble under the pet, then the\n   questions (two columns when wide), each with its own 32 px icon on the left. ASK-READ: the question being read aloud is lit\n   (.ak-now: a thick ring, no movement, so reduced motion needs nothing more). */\n.ak-top{display:flex;align-items:center;gap:var(--s-3)}\n.ak-pet{flex:none;font-size:32px;line-height:1}\n.ak-pet .pet-svg{width:1.95em;height:1.95em}\n.sheet .ak-top h2{flex:1;min-width:0;margin:0;text-align:left;font-size:var(--fs-5);line-height:var(--lh-5)}\n.sheet .ak-bub{position:relative;margin:var(--s-3) 0 var(--s-4);padding:var(--s-3) var(--s-4);border-radius:var(--r-card);background:var(--brand-tint);\n  color:var(--ink);text-align:left;font-size:var(--fs-3);line-height:var(--lh-3);min-height:2.9em}\n.ak-bub::before{content:'';position:absolute;left:var(--s-6);top:calc(-1 * var(--s-2));border:var(--s-2) solid transparent;border-top:0;border-bottom-color:var(--brand-tint)}\n.ak-qs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--s-2)}\n.btn.ak-q{justify-content:flex-start;gap:var(--s-2);min-height:var(--tap);padding:var(--s-2) var(--s-3);text-align:left;font-size:var(--fs-3);line-height:var(--lh-3)}\n.btn.ak-q .ic{flex:none;width:32px;height:32px;color:var(--brand)}\n.ak-tools{margin-top:var(--s-3);text-align:left}\n.btn.ak-q.ak-now{background:var(--brand-tint);box-shadow:0 0 0 4px var(--brand)}\n.btn.ak-q[aria-pressed=\"true\"]{background:var(--brand-tint);box-shadow:0 0 0 3px var(--brand) inset}\n@media (max-height:640px){.sheet .ak-bub{margin:var(--s-2) 0 var(--s-3)}}\n/* LESSON-STAGE (owner, 2026-11-23): the boss round's stage (39u-stage.js, part hints): a window onto the stop's world at the top of\n   the prompt card, the boss big on its ground (the round's .bossE, its hit and knock-out animations as before), the pet facing it.\n   Calm mode and reduced motion stop the motion as everywhere (20-base.css). Tokens only. */\n.qs .qarea>.bstage{margin-top:0}\n.bstage{position:relative;flex:none;align-self:stretch;height:clamp(150px,30vh,210px);margin:calc(var(--s-3) * -1) calc(var(--s-3) * -1) 0;\n  border-radius:var(--r-card) var(--r-card) var(--r-chip) var(--r-chip);overflow:hidden;display:flex;align-items:flex-end;justify-content:center;gap:12%;\n  padding:0 var(--s-4) var(--s-2)}\n.bstage>.wband{border-radius:0;box-shadow:none;top:0}\n.bstage .bs-pet{position:relative;top:auto;z-index:1;font-size:clamp(64px,14vh,96px);transform:scaleX(1)}\n.bstage .bs-pet .petwrap,.bstage .bs-pet .pet-svg{display:block;width:1.2em;height:1.2em;margin:0}\n.bstage .bs-boss{position:relative;z-index:1;line-height:0}\n.bstage .bossE{font-size:clamp(84px,19vh,124px)}\n.bstage .bossE .bubble{top:auto;bottom:100%;left:50%!important;right:auto!important;transform:translateX(-50%);line-height:1.2;font-size:var(--fs-3)}\n/* a phone held upright: the number pad takes the bottom half, so the stage stays small enough for the question, Hear it and Help\n   (fix2 v194: phones only, max-width 480px: a 600x960 tablet held upright keeps the full stage) */\n@media (max-aspect-ratio:3/4) and (max-width:480px){.bstage{height:clamp(96px,16vh,150px)}.bstage>.wband{top:auto!important;bottom:0}.bstage .bs-pet{font-size:clamp(48px,8vh,72px)}.bstage .bossE{font-size:clamp(60px,10.5vh,96px)}}\n@media (max-height:520px){.bstage{height:140px}.bstage .bs-pet{font-size:64px}.bstage .bossE{font-size:80px}}\n/* RELB-PET (review fix 7): the pet in a Practice card's bottom corner (39v-qpet.js, part hints), on a small mound of the round's world.\n   No taps, no idle loop (the jump and wobble of a reaction only; calm mode and reduced motion stop those as everywhere). Tokens only. */\n.qs .qarea>.qpet{position:absolute;left:var(--s-3);bottom:var(--s-2);width:var(--qp,clamp(64px,19vh,116px));height:var(--qp,clamp(64px,19vh,116px));\n  margin:0;pointer-events:none;z-index:0}\n.qs .qarea>.qpet+*{margin-top:auto} /* first in the card (the centring's auto margins stay on the question) */\n.qs .qarea>.qpet.qp-r{left:auto;right:var(--s-3)}\n.qs .qarea>.qpet.qp-off{visibility:hidden}\n.qp-gr{position:absolute;left:4%;right:4%;bottom:0;height:22%;border-radius:50%;background:var(--qp-g,var(--surface-2));box-shadow:inset 0 -4px 0 var(--qp-g2,var(--line))}\n.qp-pet{position:absolute;left:0;right:0;bottom:7%;height:86%;display:block}\n.qp-pet .petwrap,.qp-pet .pet-svg{display:block;width:100%;height:100%;margin:0}\n.qpet .pg-fig,.qpet .pg-shadow,.qpet .pg-eyes,.qpet .pg-tail{animation:none}\n@media (orientation:portrait){.qs .qarea>.qpet{--qp:clamp(56px,10vh,96px)}}\n@media (max-width:480px){.qs .qarea>.qpet{--qp:64px;left:var(--s-2);bottom:var(--s-1)}.qs .qarea>.qpet.qp-r{left:auto;right:var(--s-2)}}\n/* LEARN-2 (part hints): heart words in sound boxes, one joined row of boxes; the heart over the part to learn by heart */\n.choices.hwb{display:flex;justify-content:center;align-items:stretch;gap:0;flex-wrap:nowrap;max-width:560px}\n.choices.hwb .ch{flex:0 1 auto;min-width:68px;min-height:96px;padding:26px 12px 10px;font-size:clamp(34px,6vh,48px);border-radius:0;margin-left:-3px}\n.choices.hwb .ch:first-child{margin-left:0;border-radius:var(--r-card) 0 0 var(--r-card)}\n.choices.hwb .ch:last-child{border-radius:0 var(--r-card) var(--r-card) 0}\n.choices.hwb .ch:only-child{border-radius:var(--r-card)}\n.hw-ht{position:absolute;top:4px;left:50%;transform:translateX(-50%);color:var(--danger);line-height:0}\n.hw-ht .ic{fill:currentColor}\n/* Discover: a small bar graph above the question (html, fixed sizes: the prompt fit does not shrink it) */\n.bpic.lw2c{display:flex;flex-direction:column;align-items:center}\n.bpic.lw2c .sub{margin:0 0 4px}\n.lw2g{display:flex;justify-content:center}\n.lw2b{display:flex;flex-direction:column;align-items:center;width:clamp(72px,20vw,88px)}\n.lw2p{height:clamp(60px,8vh,96px);width:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding-top:24px;\n  box-sizing:content-box;border-bottom:3px solid var(--ink-2)}\n.lw2p b{font-size:18px;line-height:22px;color:var(--ink)}\n.lw2p i{display:block;flex-shrink:0;width:60%;background:var(--math);border:2px solid var(--math-shade);border-bottom:0;border-radius:6px 6px 0 0;box-sizing:border-box}\n.lw2b span{font-size:16px;font-weight:700;line-height:20px;color:var(--ink);padding-top:4px;white-space:nowrap}\n/* PREK-LESSON (owner decision 2026-12-05: Pre-K/K for non-readers): a Pre-K (.pkm) or K (.kkm) round or lesson screen (39y-prek.js).\n   No Check (a build on a model is judged on its own), the ten frame's cells take the taps (no +/-), main targets 96 px. */\n.pkm #mcheck,.kkm #mcheck{display:none}\n.pkm .mm-frame .mmc,.kkm .mm-frame .mmc{display:none}\n.pkm .mm-frame .mmv .viz,.kkm .mm-frame .mmv .viz{width:min(100%,560px);max-width:100%;height:auto}\n.pkm .choices .ch{min-height:96px;min-width:96px}\n.kkm .choices .ch,:is(.pkm,.kkm) .choices.bpass .choice.ch,:is(.pkm,.kkm) .choices.pics.dlg .choice.ch{min-height:96px;min-width:96px} /* POLISH: K's answer buttons too (were 48-79 px high), and the story answers */\n.pkm .tiles .lt{min-width:96px;min-height:96px;font-size:var(--fs-6,44px)}\n.pkm .ls5-clapb,.kkm .ls5-clapb{min-height:96px;min-width:160px}\n.pkm .ls5-cbs .mmb,.kkm .ls5-cbs .mmb{min-height:96px;min-width:96px}.pkm .mmb.ls5-clapb,.kkm .mmb.ls5-clapb{min-width:160px} /* PREK-FIX: over 52q-teach5r.css when teachrd loads after hints */\n.qs.pkm .btn.pkspk,.qs.kkm .btn.pkspk,.ls-play .btn.pkhear{width:96px;height:96px;min-width:96px;min-height:96px;padding:0;border-radius:50%}\n.qs.pkm .btn.pkspk .ic,.qs.kkm .btn.pkspk .ic,.ls-play .btn.pkhear .ic{width:52px;height:52px}\n/* PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): a ten frame whose squares are under 96 px (pkFrame, 39y-prek.js) is a picture;\n   its two buttons, 96 px, put in and take away */\n.pkm .mm-frame.pkbig .mmc,.kkm .mm-frame.pkbig .mmc{display:flex;justify-content:center;gap:var(--s-4)}\n.pkbig .mmc .mmb{min-width:96px;min-height:96px}\n.pkbig .mmc .mmb .ic{width:44px;height:44px}\n.pkbig .mmv.mm-notap{cursor:default}\n.mmv.mm-notap [data-c]{pointer-events:none}\n/* GRID-FIX: a Pre-K/K picture question that does not fit a phone's card (hint open): Hear it and Help beside the picture (pkBeside, 39y-prek.js) */\n.qs .bpic.pkbeside{flex-direction:row;align-items:center;gap:var(--s-3)}\n.bpic.pkbeside>:first-child{min-width:0;flex:0 1 auto}\n.bpic.pkbeside>.tools{flex:none;flex-wrap:nowrap}\n.qs:is(.pkm,.kkm) .prompt .bpic .dpic{max-height:calc(min(40vh,17rem)*var(--k,1))} /* GRID-FIX: a Discover drawing shrinks with the question (fit()) as the grid does */\n@media (orientation:portrait) and (max-height:900px){.qs:is(.pkm,.kkm) .qarea:has(.bpic) .hint:not(:empty){font-size:var(--fs-3)}} /* GRID-FIX: on a phone the hint under a picture at 18 px (was up to 22), so more of these cards fit */\n/* GRID-FIX 2: on a phone K's one-per-row Discover answers are 96 px too (38-bank.css's compact Discover rule made them 48 px) */\n@media (orientation:portrait) and (max-height:900px){.qs.s-disc:is(.pkm,.kkm) .choices.wide{grid-template-columns:1fr 1fr}\n  .qs.s-disc:is(.pkm,.kkm) .choices.wide .choice.ch{min-height:96px;font-size:var(--fs-3);padding:var(--s-2);white-space:normal;overflow-wrap:break-word;hyphens:manual}}\n/* GRID-FIX 3: a Pre-K/K question line never under 16 px; fit() shrinks the picture (a picture word, .bem) instead */\n.qs:is(.pkm,.kkm) .prompt .bq{font-size:max(.55em,var(--fs-2))}\n.qs:is(.pkm,.kkm) .prompt .bpic.bem{font-size:calc(clamp(72px,min(24vh,32vw),140px)*var(--k,1))}\n/* PREK-NEW (39z-pkx.js, part hints): the Feelings and Little Scientist scenes and picture choices. A tap adds .go to the scene and the\n   true result shows: transform and opacity only; reduced motion and html.calm end them at once (20-base.css). */\n.pkx-sc{display:block;width:min(100%,440px);height:auto;max-height:42vh;margin:0 auto;border-radius:var(--r-btn);overflow:hidden}\n.pkx-sc .pkx-b,.pkx-sc .pkx-h,.pkx-sc .pkx-st{opacity:0;transition:opacity .6s var(--ease)}\n.pkx-sc.go .pkx-b,.pkx-sc.go .pkx-h,.pkx-sc.go .pkx-st{opacity:1}\n.pkx-sc .pkx-a{transition:opacity .6s var(--ease)}\n.pkx-sc.go .pkx-a{opacity:0}\n.pkx-sc .pkx-st{transform:translateY(8px);transition:opacity .8s var(--ease) .3s,transform 1.2s var(--ease) .3s}\n.pkx-sc.go .pkx-st{transform:none}\n.pkx-sc .pkx-ob{transition:transform 1.1s var(--ease)}\n.pkx-sc.go .pkx-ob{transform:translateY(var(--dy))}\n.pkx-sc .pkx-th{transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.2s var(--ease)}\n.pkx-sc.go .pkx-th{transform:scaleY(var(--th))}\n.pkx-sc .pkx-gr{transform-box:fill-box;transform-origin:50% 100%;transition:transform .9s var(--ease)}\n.pkx-sc.go .pkx-gr{transform:scale(1.16)}\n.pkx-sc .pkx-dim{transition:opacity .9s var(--ease)}\n.pkx-sc.go .pkx-dim{opacity:.45}\n.pkx-sc .pkx-bm{transform-box:view-box;transform-origin:120px 52px;transition:transform 1.1s var(--ease)}\n.pkx-sc.go .pkx-bm{transform:rotate(var(--rot))}\n.pkx-sc .pkx-pl,.pkx-sc .pkx-pr{transition:transform 1.1s var(--ease)}\n.pkx-sc.go .pkx-pl,.pkx-sc.go .pkx-pr{transform:translate(var(--dx,0px),var(--d))}\n.choices.pkx-ch .choice.ch{min-width:120px;min-height:96px}\n.choices.pkx-ch .pkx-pic{display:block;width:1.9em;height:auto;max-width:100%;max-height:19vh}\n.choices.pkx-ch .pkx-mini{width:2.7em}\n.pkx-hint .pkx-pic{display:block;width:96px;height:auto;margin:0 auto}\n.pkx-hint .pkx-mini{width:150px}\n.qs .choices.pics.pkx-ch{width:min(100%,600px)}\n.qs .choices.pics.pkx-ch{grid-template-columns:repeat(2,minmax(0,1fr))}\n/* POLISH (owner decision 2026-12-08: PREK-NEW on phones): the two kind-or-fair pictures were 152 px wide at 380 x 780; on a phone they\n   take the row's whole width (into the gutters), with a thin edge, rounded like their buttons: 177 px */\n@media (max-width:480px){\n  .qs .choices.pics.pkx-ch:has(.pkx-mini){gap:6px;width:calc(100% + 20px);max-width:none;margin-inline:-10px}\n  .qs .choices.pics.pkx-ch .choice.ch:has(.pkx-mini){padding:2px}\n  .choices.pkx-ch .pkx-mini{width:100%;max-height:none;border-radius:calc(var(--r-btn) - 2px)}\n}\n/* SENT-W (part hints): the sentences to join or fix, in a card above the question; never under 18 px (the prompt fit shrinks the rest) */\n.sw-src{display:flex;flex-direction:column;gap:var(--s-1);margin:0 auto var(--s-2);padding:var(--s-2) var(--s-3);max-width:640px;\n  background:var(--surface-2);border:2px solid var(--line);border-radius:var(--r-card);font-size:max(.55em,18px);line-height:1.3;text-align:left}\n.sw-src p{margin:0}\n/* v224: a long joined part (\"she gave a great speech to the whole school.\") wraps inside a 380 px screen instead of running off both\n   edges: the tiles and their places may break lines and never grow wider than the row (text size unchanged, so never under 18 px) */\n.play:has(.sw-src) :is(.otiles .ot,.oslots .os){max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}\n.play:has(.sw-src) :is(.otiles,.oslots){max-width:100%}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- HINT-01: a hint for each common mistake, in every Practice question (part hints since v182: loaded when a Practice round starts) ----------
   docs/ROADMAP.md 10d (owner decisions 2026-11-18). For a Practice question the app works out what each known mistake would answer
   (forgot to carry, wrote 15 in the ones place, added instead of took away, read "cat" as "cap", la for el ...). When the child's
   wrong answer is one of those, the round shows that mistake's hint, with the question's own numbers filled in, where it shows its
   generic hint today (50-round.js, check(): the first miss). Nothing else about the round changes: scoring, stars, the second try,
   the one try of a two-choice question (no mistake hint there: a random tap on the only other choice would always "match") and the
   reveal stay as they were.

   The words. Every hint line is drafted at authoring time (node tools/author.js --hints-draft) into docs/drafts/hints/<code>.md and
   is live only once the owner has approved it ("status: reviewed ..."): tools/build.py copies reviewed lines only into
   src/js/39n-hintw.js (HINTW). A code with no reviewed line shows the generic hint, as before. Numbers and words of the question are
   never written into a line: a line has {slots} that this file fills (HM_SLOTS), so a hint cannot state a wrong fact.

   How a question is read. hmProb(q) turns the question's label (the generators' fact id: "38 + 47 = ?", "clock 4:30", "read “bag”")
   and its answer and choices into a small problem object P with a type t. HM[code] lists, for one or more types, what a child holding
   that mistake answers (f(P) -> [[value, slots], ...]). hmPredict(q) gathers them, drops any that would be right, and hmMatch(q, v)
   gives the first code (in HM order: the more particular mistakes first) whose answer is v. The same code names as the lessons'
   misconception codes (BUGS in 52b-know.js, 52i-bench35.js, 52l-bench4.js) where the idea is the same; the new ones are listed in
   docs/drafts/HINTS-READ.md. tools/test.js "hints ... HINT-01" plays simulated children on every Practice skill. */

// ---- small number helpers ----
const hmF = x => String(+(+x).toFixed(9)); // a number as text, without float noise (0.1 + 0.2 -> "0.3")
const hmInt = s => +String(s).replace(/,/g, '');
const hmDig = n => String(n).split('').reverse().map(Number); // ones first
const hmPlaceName = i => ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands', 'hundred thousands'][i] || 'next';
const hmGcd = (a, b) => (b ? hmGcd(b, a % b) : Math.abs(a));
// column by column: fn(top digit, bottom digit, place) for each place, ones first
function hmCols(a, b, fn) {
  const x = hmDig(a), y = hmDig(b), o = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) o.push(fn(x[i] || 0, y[i] || 0, i));
  return o;
}
const hmJoin = o => +o.slice().reverse().join('');
// a fraction "n/d" as [n, d] (null when it is not one)
const hmFr = s => { const m = /^(-?\d+)\/(\d+)$/.exec(String(s).trim()); return m ? [+m[1], +m[2]] : null; };
const hmPad2 = n => String(n).padStart(2, '0');
const hmClk = (h, m) => `${(h + 11) % 12 + 1}:${hmPad2(m)}`;
const hmDecs = s => (String(s).split('.')[1] || '').length;
// the decimal value of x with the point moved k places to the right (k < 0: to the left), as text
const hmShift = (x, k) => hmF(+x * Math.pow(10, k));

/* ---- the question, read as a problem: hmProb(q) -> P {t, ...} or null. Labels are the generators' fact ids (38-skills.js and the
   gen*.js files); a label this does not know gives null, and that question keeps its generic hint. ---- */
const HM_UNITS = {hr: {min: 60}, min: {sec: 60}, gal: {qt: 4}, qt: {pt: 2}, ft: {in: 12}, yd: {ft: 3, in: 36}, lb: {oz: 16},
  L: {mL: 1000}, kg: {g: 1000}, km: {m: 1000}, m: {cm: 100}, cm: {mm: 10}, day: {hr: 24}, wk: {day: 7}};
const HM_LOOK = ['bdpq', 'mw', 'nu', 'MW', 'EF', 'OQ', 'CG', 'PR', 'NZ', 'ij', 'IJL', '69', '17'];
// sets of words that sound the same (or almost) and are spelt differently: the homophone mistakes the word banks allow
const HM_HOMO = ['its|it\'s', 'their|there|they\'re', 'your|you\'re', 'whose|who\'s', 'to|too|two', 'bear|bare', 'cell|sell', 'plain|plane',
  'blew|blue', 'pair|pear', 'hour|our', 'ate|eight', 'wood|would', 'bored|board', 'stare|stair', 'flour|flower', 'steel|steal',
  'weather|whether', 'four|for|fore', 'heel|heal', 'meat|meet', 'break|brake', 'road|rode', 'beat|beet', 'son|sun', 'weight|wait',
  'sail|sale', 'hole|whole', 'won|one', 'dear|deer', 'week|weak', 'main|mane', 'knew|new', 'right|write', 'fair|fare', 'see|sea',
  'seen|scene', 'piece|peace', 'night|knight', 'hear|here', 'buy|by|bye', 'tale|tail', 'mail|male', 'aloud|allowed', 'threw|through',
  'no|know', 'tide|tied', 'hi|high', 'flew|flu', 'made|maid', 'rain|reign', 'red|read', 'sent|cent', 'wear|where', 'ant|aunt'].map(s => s.split('|'));
const hmHomo = (a, b) => HM_HOMO.some(s => s.includes(String(a).toLowerCase()) && s.includes(String(b).toLowerCase()));
// Spanish verb forms and who they go with (the person a form is for), for "the form of another person" (esper)
const HM_ESP = {soy: 'yo', eres: 'tú', es: 'él o ella', somos: 'nosotros', son: 'ellos', estoy: 'yo', estás: 'tú', está: 'él o ella',
  estamos: 'nosotros', están: 'ellos', tengo: 'yo', tienes: 'tú', tiene: 'él o ella', tenemos: 'nosotros', tienen: 'ellos'};
const hmNoAcc = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
const hmTxt = s => String(s == null ? '' : s).trim();
const hmQuoted = l => { const m = /[“"]([^”"]+)[”"]/.exec(l); return m ? m[1] : null; };
const HM_OPS = {'+': '+', '−': '-', '-': '-', '×': '*', 'x': '*', '÷': '/', '/': '/'};

function hmProb(q) {
  const l = hmTxt(q.label), a = q.ans, ch = (q.choices || []).map(c => String(c.v));
  let m;
  const base = {ans: String(a), ch, kind: q.kind, tiles: q.tiles ? q.tiles.slice() : null};
  const P = o => Object.assign({}, base, o);
  // ---- whole-number and decimal sums: "38 + 47 = ?", "story join 6 + 4 = ?", "1,000 − 174 = ?", "28.87 + 54 = ?" ----
  if ((m = /^(?:story \w+ )?([\d,.]+) ([+−-]) ([\d,.]+) = \?$/.exec(l))) {
    const x = m[1].replace(/,/g, ''), y = m[3].replace(/,/g, ''), op = m[2] == '+' ? '+' : '-';
    if (/\./.test(x + y)) return P({t: 'dec', a: x, b: y, op});
    const story = /^story /.test(l); // a story problem shows no sign: its words say what happens
    // two parts that make a number (expanded form, "800 + 7 = ?") are an adding question too
    const ex = op == '+' && /^[1-9]0*$/.test(x) && /^[1-9]0*$/.test(y) && x.length != y.length;
    return P(Object.assign({t: op == '+' ? 'add' : 'sub', a: +x, b: +y, story}, ex ? {also: ['expand'], xs: [x, y], tot: '?'} : {}));
  }
  // RELC-WORDS M6: the change from 5 dollars is typed in dollars (1.50), so its mistakes are those of a decimal subtraction
  if ((m = /^change from (\d+) for (\d+)$/.exec(l))) return m[1] == '500' ? P({t: 'dec', a: '5.00', b: (m[2] / 100).toFixed(2), op: '-', story: true})
    : P({t: 'sub', a: +m[1], b: +m[2], story: true});
  // several parts that make a number (expanded form): "100 + 70 + 4 = ?", "100 + ? + 2 = 162", "800 + 7 = ?"
  if ((m = /^((?:[\d?]+ \+ )+[\d?]+) = ([\d?]+)$/.exec(l)) && (l.match(/\+/g) || []).length >= 1) {
    const xs = m[1].split(' + '), tot = m[2];
    const ex = xs.every(x => x == '?' || /^[1-9]0*$/.test(x)) && new Set(xs.map(x => x.length)).size == xs.length;
    if (ex && xs.length >= 2) return P({t: 'expand', xs, tot});
    if (tot == '?' && xs.every(x => x != '?')) return P({t: 'adds', xs: xs.map(Number)});
  }
  // a missing number: "? + 6 = 8", "8 + ? = 13", "story chgS 6 − ? = 3", "6 and ? make 10", "make 17 from 10"
  if ((m = /^(?:story \w+ )?(\?|\d+) ([+−-]) (\?|\d+) = (\?|\d+)$/.exec(l))) {
    const v = [m[1], m[3], m[4]], at = v.indexOf('?');
    if (at >= 0) return P({t: 'miss', op: m[2] == '+' ? '+' : '-', v: v.map(x => (x == '?' ? null : +x)), at});
  }
  if ((m = /^(\d+) and \? make (\d+)$/.exec(l))) return P({t: 'miss', op: '+', v: [+m[1], null, +m[2]], at: 1});
  if ((m = /^make (\d+) from (\d+)$/.exec(l))) return P({t: 'miss', op: '+', v: [+m[2], null, +m[1]], at: 1});
  if ((m = /^(\d+) and (\d+)$/.exec(l))) return P({t: 'add', a: +m[1], b: +m[2], nosign: true}); // a full frame and some more
  // powers of ten: "5422 ÷ 10 = ?", "5.85 × 100 = ?", "51 × 10^1 = ?", (10^2 = ? is an expression, below)
  if ((m = /^([\d.]+) ([×÷]) (10+|10\^\d) = \?$/.exec(l))) {
    const k = /\^/.test(m[3]) ? +m[3].split('^')[1] : m[3].length - 1;
    return P({t: 'p10', x: m[1], op: m[2], k});
  }
  // times and divide: "7 × 6 = ?", "3 × 2" (equal groups), "array 4 rows of 3", "story 8 × 6", "? × 10 = 20", "57 ÷ 7 = ?"
  if ((m = /^(?:story )?(\d+) × (\d+)(?: = \?)?$/.exec(l)) || (m = /^array (\d+) rows of (\d+)$/.exec(l))) return P({t: 'mul', a: +m[1], b: +m[2]});
  if ((m = /^(\?|\d+) × (\?|\d+) = (\d+)$/.exec(l))) return P({t: 'mmiss', v: [m[1], m[2], m[3]].map(x => (x == '?' ? null : +x))});
  if ((m = /^(?:story )?(\d+) ÷ (\d+)(?: = \?)?$/.exec(l))) return P({t: 'div', a: +m[1], b: +m[2], story: /^story /.test(l)});
  if ((m = /^(\?|\d+) ÷ (\?|\d+) = (\d+)$/.exec(l))) return P({t: 'dmiss', v: [m[1], m[2], m[3]].map(x => (x == '?' ? null : +x))});
  // compare: "66 ? 65", "dec2 0.6 ? 0.43", "frac cmp 1/5 ? 1/8", "frac cmp2 1/2 ? 6/7", "int1 cmp -10 3"
  if ((m = /^(?:dec2 |frac cmp2? )?([\d./]+) \? ([\d./]+)$/.exec(l))) return P({t: 'cmp', x: m[1], y: m[2]});
  if ((m = /^int1 cmp (-?\d+) (-?\d+)$/.exec(l))) return P({t: 'cmp', x: m[1], y: m[2], neg: true});
  // clocks: "clock 4:30", "clock to 5 min 8:35", "clock5 read 1:03", "clock5 pick 9:19"
  if ((m = /^clock(?: to 5 min|5 read|5 pick)? (\d+):(\d\d)$/.exec(l))) return P({t: 'clock', h: +m[1], m: +m[2], one: /^clock5/.test(l), fine: /to 5 min|^clock5/.test(l)});
  if ((m = /^time6 (\d+) (after|before) (\d+):(\d\d)$/.exec(l))) return P({t: 'el', n: +m[1], dir: m[2], h: +m[3], m: +m[4]});
  if ((m = /^time6 (\d+):(\d\d) to (\d+):(\d\d)$/.exec(l))) return P({t: 'span', h1: +m[1], m1: +m[2], h2: +m[3], m2: +m[4]});
  // money: "coins 10+5+1", "money 100+25"
  if ((m = /^coins ([\d+]+)$/.exec(l))) return P({t: 'coins', xs: m[1].split('+').map(Number)});
  if ((m = /^money ([\d+]+)$/.exec(l))) return P({t: 'money', xs: m[1].split('+').map(Number)});
  // rounding: "round 393 to 10", "round 98.29 to tenth"
  if ((m = /^round ([\d.]+) to (\d+|tenth|hundredth|whole number)$/.exec(l))) {
    const to = {tenth: 0.1, hundredth: 0.01, 'whole number': 1}[m[2]] || +m[2];
    return P({t: 'round', n: m[1], to});
  }
  // place value: "value of 6 in 865", "pv picture 6 tens 5 ones", "pv tens in 23"
  if ((m = /^value of (\d) in ([\d.]+)$/.exec(l))) return P({t: 'pvval', d: +m[1], n: m[2]});
  if ((m = /^pv picture (\d+) tens (\d+) ones$/.exec(l))) return P({t: 'pvto', tn: +m[1], on: +m[2]});
  if ((m = /^pv tens in (\d+)$/.exec(l))) return P({t: 'pvtens', n: +m[1]});
  // number patterns: "0,10,20,_,40", "skip 0,4,8,_,16", "grow 26,33,40,47" (the next one)
  if ((m = /^(?:skip )?(-?\d+(?:,(?:-?\d+|_))+|_(?:,-?\d+)+)$/.exec(l)) && /_/.test(l)) {
    const xs = m[1].split(','), at = xs.indexOf('_');
    return P({t: 'seq', xs: xs.map(x => (x == '_' ? null : +x)), at});
  }
  if ((m = /^grow ([\d,]+)$/.exec(l))) { const xs = m[1].split(',').map(Number); return P({t: 'seq', xs: xs.concat([null]), at: xs.length}); }
  // fractions
  if ((m = /^frac (?:pic )?(\d+)\/(\d+)(?: (?:bar|circle))?$/.exec(l))) return P({t: 'fname', n: +m[1], d: +m[2]});
  if ((m = /^frac read (\d+)\/(\d+)(?: to \d+)?$/.exec(l))) return P({t: 'fline', n: +m[1], d: +m[2]});
  if ((m = /^frac eq (\d+)\/(\d+) = \?\/(\d+)$/.exec(l))) return P({t: 'feq', n: +m[1], d: +m[2], D: +m[3]});
  if ((m = /^frac which (\d+)\/(\d+) = (\d+)\/(\d+)$/.exec(l))) return P({t: 'fwhich', n: +m[1], d: +m[2]});
  if ((m = /^frac simplest (\d+)\/(\d+)$/.exec(l))) return P({t: 'fsimp', n: +m[1], d: +m[2]});
  if ((m = /^frac to mixed (\d+)\/(\d+)$/.exec(l))) return P({t: 'fmixed', n: +m[1], d: +m[2]});
  if ((m = /^frac to improper (\d+) (\d+)\/(\d+)$/.exec(l))) return P({t: 'fimp', w: +m[1], n: +m[2], d: +m[3]});
  if ((m = /^fop[13] (\d+)\/(\d+) ([+−]) (\d+)\/(\d+)(?: simplest)?$/.exec(l))) return P({t: 'fop', a: [+m[1], +m[2]], b: [+m[4], +m[5]], op: m[3] == '+' ? '+' : '-'});
  if ((m = /^fop2 (\d+) × (\d+)\/(\d+)$/.exec(l))) return P({t: 'fwx', w: +m[1], n: +m[2], d: +m[3]});
  if ((m = /^fop5 (\d+)\/(\d+) x (\d+)\/(\d+)$/.exec(l))) return P({t: 'fmul', a: [+m[1], +m[2]], b: [+m[3], +m[4]]});
  if ((m = /^fop6 ([\d/]+) \/ ([\d/]+)$/.exec(l))) return P({t: 'fdiv', a: m[1], b: m[2]});
  // decimals
  if ((m = /^dec1 grid (\d+) of (10|100)$/.exec(l))) return P({t: 'grid', n: +m[1], of: +m[2]});
  if ((m = /^([\d.]+) ([×÷]) ([\d.]+) = \?$/.exec(l)) && /\./.test(m[1] + m[3])) return P({t: 'decx', a: m[1], b: m[3], op: m[2]});
  if ((m = /^meas6 ([\d.]+) (\w+) to (\w+)$/.exec(l))) return P({t: 'conv', n: +m[1], u: m[2], v: m[3], six: true});
  if ((m = /^meas5 ([\d.]+) (\w+) to (\w+)$/.exec(l))) return P({t: 'conv', n: +m[1], u: m[2], v: m[3]});
  // order of operations, exponents, expressions with a letter, two-step stories
  if ((m = /^([\d ()+−×÷^]+) = \?$/.exec(l)) && /[×÷^(]/.test(m[1])) return P({t: 'expr', s: m[1]});
  if ((m = /^(.+), ([a-z]) = (\d+)$/.exec(l)) && new RegExp('\\b' + m[2] + '\\b|\\d' + m[2]).test(m[1])) return P({t: 'alg', s: m[1], x: m[2], n: +m[3]});
  if ((m = /^(?:2-step|story6) (.+)$/.exec(l)) && /^[\d ()+−×÷-]+$/.test(m[1])) return P({t: 'expr', s: m[1].replace(/-/g, '−'), story: true});
  if ((m = /^story7 (?:\d+x\d+=)?(\d+) \/ (\d+) (up|left|down)$/.exec(l))) return P({t: 'storyr', n: +m[1], k: +m[2], mode: m[3]});
  // equations: "alg1 m + 33 = 98", "alg1 15 + p = 22", "alg1 x − 19 = 56"
  if ((m = /^alg1 (?:([a-z]) ([+−]) (\d+)|(\d+) \+ ([a-z])) = (\d+)$/.exec(l))) return P({t: 'eq', op: m[2] == '−' ? '-' : '+', k: +(m[3] || m[4]), c: +m[6]});
  // integers
  if ((m = /^int3 (-?\d+) ([+-]) (-?\d+)$/.exec(l))) return P({t: 'int', a: +m[1], op: m[2], b: +m[3]});
  if ((m = /^int2 dist (-?\d+) (-?\d+)$/.exec(l))) return P({t: 'idist', a: +m[1], b: +m[2]});
  if ((m = /^int2 (?:opp|abs) (-?\d+)$/.exec(l))) return P({t: 'iopp', a: +m[1]});
  // shapes and measures
  if ((m = /^geo1 rect (\d+)x(\d+) \w+$/.exec(l))) return P({t: 'perim', w: +m[1], h: +m[2]});
  if ((m = /^geo2 (?:shade |grid )?(\d+)x(\d+)(?: \w+)?$/.exec(l))) return P({t: 'area', w: +m[1], h: +m[2]});
  if ((m = /^geo3 perimeter (\d+) side (\d+) \w+$/.exec(l))) return P({t: 'pside', p: +m[1], s: +m[2]});
  if ((m = /^geo4 (?:vol|cubes) (\d+)x(\d+)x(\d+)$/.exec(l))) return P({t: 'vol', l: +m[1], w: +m[2], h: +m[3]});
  if ((m = /^geo5 tri (\d+) (\d+) \w+$/.exec(l))) return P({t: 'tri', b: +m[1], h: +m[2]});
  if ((m = /^ruler (?:cm|in) from (\d+) to (\d+)$/.exec(l))) return P({t: 'ruler', a: +m[1], b: +m[2]});
  // data
  if ((m = /^data5 (range|mean) ([\d,]+)(?: plot)?$/.exec(l))) return P({t: 'data5', what: m[1], xs: m[2].split(',').map(Number)});
  if ((m = /^data more (\w+) than (\w+): (.+)$/.exec(l))) {
    const vals = Object.fromEntries([...m[3].matchAll(/(\w+) (\d+)/g)].map(x => [x[1], +x[2]]));
    if (vals[m[1]] != null && vals[m[2]] != null) return P({t: 'more', x: vals[m[1]], y: vals[m[2]]});
  }
  if ((m = /^bar more (\w+) than (\w+): (.+)$/.exec(l))) {
    const vals = Object.fromEntries([...m[3].matchAll(/([A-Z][a-z])(\d+)/g)].map(x => [x[1], +x[2]]));
    const x = vals[m[1].slice(0, 2)], y = vals[m[2].slice(0, 2)];
    if (x != null && y != null) return P({t: 'more', x, y});
  }
  if ((m = /^fact3 lcm(?:-w)? (\d+) (\d+)$/.exec(l))) return P({t: 'lcm', a: +m[1], b: +m[2]});
  // coordinates and ratios: "coord1 pair 0,5", "coord1 read 10,10", "coord1 tap 1,4", "ratio1 sent 5 3 xy", "ratio1 tbl 5 8 35 ?"
  if ((m = /^coord1 (?:pair|read|tap) (\d+),(\d+)$/.exec(l))) return P({t: 'xy', x: +m[1], y: +m[2]});
  if (/^ratio1 (?:sent|dots) /.test(l) && /^\d+:\d+$/.test(a)) return P({t: 'ratio'});
  if ((m = /^ratio1 tbl (\d+) (\d+) (\d+|\?) (\d+|\?)$/.exec(l))) return P({t: 'rtab', a: +m[1], b: +m[2], c: m[3] == '?' ? null : +m[3], d: m[4] == '?' ? null : +m[4]});
  // Pre-K and K counting: "count 4 apples", "count 7 apples (scatter)", "frame 6", "count 14 cars (frames)", "tap 17 (teens)"
  if ((m = /^count (\d+) \w+(?: \(scatter\))?$/.exec(l)) || (m = /^frame (\d+)$/.exec(l)) || (m = /^meas \w+(?: \w+)? (\d+) cubes$/.exec(l))) return P({t: 'count', n: +m[1]});
  if ((m = /^count (\d+) \w+ \(frames\)$/.exec(l))) return P({t: 'frames', n: +m[1]});
  if ((m = /^tap (\d+) \(teens\)$/.exec(l))) return P({t: 'teen', n: +m[1]});
  if ((m = /^tap (\d+)(?: to ten)?$/.exec(l)) && q.kind == 'choice') return P({t: 'numeral', n: +m[1]});
  // the biggest or smallest of three: "tallest tower 4/3/2", "shortest crayon 150/60/180 (not lined up)" (the answer is a place, 0 1 2)
  if ((m = /^(tallest|shortest|longest|biggest|smallest) \w+ ([\d./]+)$/.exec(l))) return P({t: 'size', xs: m[2].split('/').map(Number), big: /tall|long|big/.test(m[1])});
  if ((m = /^which is prime ([\d,]+)$/.exec(l))) return P({t: 'prime'});
  if ((m = /^alg2 (\d+)([a-z]) = (\d+)$/.exec(l))) return P({t: 'eq', op: '×', k: +m[1], c: +m[3]});
  if ((m = /^ang2 (right|straight) (\d+) - (\d+)$/.exec(l))) return P({t: 'ang', tot: +m[2], x: +m[3]});
  // ---- reading ----
  if ((m = /^(?:claps|syllables): (\w+)$/.exec(l))) return P({t: 'syl'});
  if ((m = /^middle: (\w+)$/.exec(l))) return P({t: 'midv', w: m[1]});
  if ((m = /^(big|little) ([A-Z])$/.exec(l))) return P({t: 'letter'});
  if ((m = /^after ([a-z])$/.exec(l))) return P({t: 'after', l: m[1]});
  if ((m = /^(starts|ends): (\w+)$/.exec(l))) return P({t: 'snd', end: m[1] == 'ends', w: m[2]});
  if ((m = /^starts (ch|sh|th|wh): /.exec(l)) || (m = /^ends (ch|sh|th|ck): /.exec(l))) return P({t: 'dig'});
  if (/^read “/.test(l) && q.kind == 'choice') return P({t: 'word', w: hmQuoted(l)});
  if (/^spell “/.test(l) && q.kind == 'build') return P({t: 'word', w: q.word, built: true});
  if (/^spelling “/.test(l) && q.kind == 'spell') return P({t: 'word', w: q.word, typed: true});
  if (/^hear “/.test(l) && q.kind == 'choice') return P({t: 'sight', w: String(a)});
  if ((m = /^rhyme: (\w+)$/.exec(l))) return P({t: 'rhyme', w: m[1]});
  if (/^“.+”$/.test(l) && q.kind == 'choice' && /^\w+$/.test(a)) return P({t: 'sight', w: String(a)});
  if ((m = /^One (\w+), two ___\. = (\w+)$/.exec(l))) return P({t: 'plural', s: m[1], p: m[2]});
  if (q.kind == 'choice' && ch.some(c => c !== String(a) && hmHomo(c, a))) return P({t: 'homo'});
  // ---- Spanish ----
  if ((m = /^(los|las) (\S+) \(plural\)$/.exec(l))) return P({t: 'esart'});
  if (q.kind == 'choice' && HM_ESP[String(a)] && ch.every(c => HM_ESP[c])) return P({t: 'esper'});
  if ((m = /^(No me|Me) gusta.+\(picture\)$/.exec(l))) return P({t: 'esno'});
  if ((m = /^(\S+) \(spell\)$/.exec(l)) && q.kind == 'spell') return P({t: 'esspell', w: q.word});
  return null;
}

/* ---- the reading mistakes: what changed between the right word w and the child's word x (the codes of 52l-bench4.js, ls4Code, and
   a few for spelling). null when the change is none of them. ---- */
const HM_TEAMS = ['ai', 'ay', 'ee', 'ea', 'oa', 'oo', 'ou', 'ow', 'oi', 'oy', 'ie', 'ue', 'ew', 'aw', 'au', 'ui', 'ey'];
const HM_DIGS = ['sh', 'ch', 'th', 'wh', 'ck', 'ph', 'ng'];
const hmVow = c => 'aeiou'.includes(c);
function hmWord(w, x) {
  w = String(w).toLowerCase();
  x = String(x).toLowerCase();
  if (!w || !x || w === x) return null;
  // the silent e left off (kite as kit), or an e put on
  if (/[aeiou][^aeiou]e$/.test(w) && x === w.slice(0, -1)) return {c: 'silent'};
  // the -ed ending written as it sounds (jumped as jumpt, played as playd)
  if (w.length >= 6 && /[^e]ed$/.test(w) && (x === w.slice(0, -2) + 't' || x === w.slice(0, -2) + 'd')) return {c: 'ed'};
  // ch for sh (or sh for ch)
  for (const [p, r] of [['ch', 'sh'], ['sh', 'ch']]) if (w.includes(p) && x === w.replace(p, r)) return {c: 'shch', l: r};
  // a vowel team read as one vowel (boat as bat, bot), or as another team (toy as tow)
  for (const t of HM_TEAMS) {
    const i = w.indexOf(t);
    if (i < 0) continue;
    if (x === w.slice(0, i) + t[0] + w.slice(i + 2) || x === w.slice(0, i) + t[1] + w.slice(i + 2)) return {c: 'team'};
    if (HM_TEAMS.includes(x.slice(i, i + 2)) && x.slice(0, i) === w.slice(0, i) && x.slice(i + 2) === w.slice(i + 2)) return {c: 'team'};
  }
  // er, ir, ur (and ar, or) mixed up: the vowel before an r
  if (w.length == x.length) {
    const d = [...w].map((c, i) => (c === x[i] ? -1 : i)).filter(i => i >= 0);
    if (d.length == 1 && hmVow(w[d[0]]) && hmVow(x[d[0]]) && w[d[0] + 1] == 'r') return {c: 'rvow'};
  }
  // two letters that make one sound read as one letter (ship as sip, duck as duk)
  for (const g of HM_DIGS) {
    const i = w.indexOf(g);
    if (i >= 0 && (x === w.slice(0, i) + g[0] + w.slice(i + 2) || x === w.slice(0, i) + g[1] + w.slice(i + 2))) return {c: 'dig'};
  }
  // one letter of a double left out (hill as hil)
  if (x.length == w.length - 1) {
    for (let i = 0; i < w.length - 1; i++) if (w[i] === w[i + 1] && !hmVow(w[i]) && x === w.slice(0, i) + w.slice(i + 1)) return {c: 'dbl'};
    // one letter of a blend left out (frog as fog, hand as had)
    for (let i = 0; i < w.length; i++) {
      if (x !== w.slice(0, i) + w.slice(i + 1) || hmVow(w[i])) continue;
      const nb = (i > 0 && !hmVow(w[i - 1])) || (i < w.length - 1 && !hmVow(w[i + 1]));
      if (nb) return {c: 'blend'};
    }
  }
  if (x.length == w.length) {
    const d = [...w].map((c, i) => (c === x[i] ? -1 : i)).filter(i => i >= 0);
    // two letters next to each other swapped (form as from)
    if (d.length == 2 && d[1] == d[0] + 1 && w[d[0]] === x[d[1]] && w[d[1]] === x[d[0]]) return {c: 'lswap'};
    if (d.length == 1 || (d.length == 2 && d[1] == d[0] + 1)) {
      const i = d[0], j = d[d.length - 1], lx = x.slice(i, j + 1), cons = d.every(k => !hmVow(w[k]) && !hmVow(x[k]));
      // the first or last sound: consonants only (sun as bun, cat as cap), not a vowel put in their place
      if (i == 0 && cons) return {c: 'first', l: lx};
      if (j == w.length - 1 && cons) return {c: 'last', l: lx};
      if (d.length == 1 && hmVow(w[i]) && hmVow(x[i])) return {c: 'mid', l: lx};
    }
  }
  return null;
}

/* ---- the mistakes. HM[code] = {d: what the child does (for the drafting brief and tests), t: [problem types], s: the slots its hint
   may use, f(P): [[the answer this mistake gives, {slot: value}], ...]}. Order matters: hmMatch takes the first code that fits. ---- */
const hmSign = P => (P.t == 'add' || P.op == '+' ? 'add' : 'take away');
const HM = {
  // ---- adding and taking away (the lessons' codes: BUGS in 52b-know.js) ----
  cat: {d: 'writes each column total side by side (27 + 15 as 312)', t: ['add'], s: ['a', 'b', 'x', 'y', 'n', 'place'],
    f: P => {
      const cs = hmCols(P.a, P.b, (x, y) => x + y), i = cs.findIndex(n => n > 9);
      if (i < 0 || hmDig(P.a).length < 2 && hmDig(P.b).length < 2) return [];
      return [[String(+cs.slice().reverse().join('')), {a: P.a, b: P.b, x: hmDig(P.a)[i] || 0, y: hmDig(P.b)[i] || 0, n: cs[i], place: hmPlaceName(i)}]];
    }},
  nocarry: {d: 'adds each column and drops the extra ten (forgot to carry)', t: ['add'], s: ['a', 'b', 'x', 'y', 'n', 'place'],
    f: P => {
      const cs = hmCols(P.a, P.b, (x, y) => x + y), i = cs.findIndex(n => n > 9);
      if (i < 0 || P.a < 10 && P.b < 10) return [];
      return [[String(hmJoin(cs.map(n => n % 10))), {a: P.a, b: P.b, x: hmDig(P.a)[i] || 0, y: hmDig(P.b)[i] || 0, n: cs[i], place: hmPlaceName(i)}]];
    }},
  col: {d: 'takes the smaller digit from the bigger one in each column', t: ['sub'], s: ['a', 'b', 'x', 'y', 'place'],
    f: P => {
      if (P.a < P.b || P.b < 10 && P.a < 10) return [];
      const x = hmDig(P.a), y = hmDig(P.b), i = x.findIndex((d, j) => d < (y[j] || 0));
      if (i < 0) return [];
      return [[String(hmJoin(hmCols(P.a, P.b, (p, r) => Math.abs(p - r)))), {a: P.a, b: P.b, x: x[i], y: y[i], place: hmPlaceName(i)}]];
    }},
  keep: {d: 'trades a ten for the ones but does not take it from the tens', t: ['sub'], s: ['a', 'b', 'place'],
    f: P => {
      if (P.a < P.b || P.b < 10 && P.a < 10) return [];
      const x = hmDig(P.a), y = hmDig(P.b), i = x.findIndex((d, j) => d < (y[j] || 0));
      if (i < 0 || i + 1 >= x.length) return [];
      return [[String(hmJoin(hmCols(P.a, P.b, (p, r) => (p < r ? p + 10 - r : p - r)))), {a: P.a, b: P.b, place: hmPlaceName(i + 1)}]];
    }},
  point: {d: 'lines up the last digits instead of the decimal points', t: ['dec'], s: ['a', 'b'],
    f: P => {
      const k = Math.max(hmDecs(P.a), hmDecs(P.b)), x = +P.a.replace('.', ''), y = +P.b.replace('.', '');
      if (hmDecs(P.a) == hmDecs(P.b)) return [];
      const r = P.op == '+' ? x + y : x - y;
      return r >= 0 ? [[hmShift(r, -k), {a: P.a, b: P.b}]] : [];
    }},
  op: {d: 'adds instead of taking away, or takes away instead of adding', t: ['add', 'sub', 'dec'], s: ['a', 'b', 'sign'],
    f: P => {
      if (P.story || P.nosign) return [];
      if (P.t == 'dec') { const r = P.op == '+' ? +P.a - +P.b : +P.a + +P.b; return r >= 0 ? [[hmF(r), {a: P.a, b: P.b, sign: hmSign(P)}]] : []; }
      const r = P.t == 'add' ? P.a - P.b : P.a + P.b;
      return r >= 0 ? [[String(r), {a: P.a, b: P.b, sign: hmSign(P)}]] : [];
    }},
  opst: {d: 'adds when the story takes away, or takes away when it adds', t: ['add', 'sub'], s: ['a', 'b'],
    f: P => {
      if (!P.story) return [];
      const r = P.t == 'add' ? P.a - P.b : P.a + P.b;
      return r >= 0 ? [[String(r), {a: P.a, b: P.b}]] : [];
    }},
  diff: {d: 'adds the two amounts when the question asks how many more', t: ['more'], s: ['a', 'b'], f: P => [[String(P.x + P.y), {a: P.x, b: P.y}]]},
  swap: {d: 'writes the tens and ones the wrong way round (14 as 41)', t: ['add', 'sub', 'pvto', 'teen', 'miss'], s: ['v'],
    f: P => {
      const r = P.t == 'pvto' ? P.tn * 10 + P.on : +P.ans;
      if (!/^\d\d$/.test(String(r)) || String(r)[0] == String(r)[1] || String(r)[1] == '0') return [];
      return [[String(r)[1] + String(r)[0], {}]];
    }},
  teen: {d: 'hears a teen number as a tens number (seventeen as seventy)', t: ['teen'], s: ['v'],
    f: P => (P.n > 12 && P.n < 20 ? [[String((P.n - 10) * 10), {}]] : [])},
  tot: {d: 'adds the two numbers it sees when a part is missing', t: ['miss'], s: ['a', 'b'],
    f: P => {
      const k = P.v.filter(x => x != null);
      if (P.op != '+' || P.at == 2) return [];
      return [[String(k[0] + k[1]), {a: P.v[P.at == 0 ? 1 : 0], b: P.v[2]}]];
    }},
  given: {d: 'answers with a number that is already in the problem', t: ['miss', 'mmiss', 'dmiss', 'iopp', 'add', 'sub'], s: ['v'],
    f: P => {
      if (P.t == 'iopp') return [[String(P.a), {}]];
      if (P.t == 'add' || P.t == 'sub') return Math.max(P.a, P.b) <= 20 && P.a && P.b ? [P.a, P.b].map(x => [String(x), {}]) : [];
      return P.v.filter(x => x != null).map(x => [String(x), {}]);
    }},
  on1: {d: 'one too many or one too few when counting on or back', t: ['add', 'sub'], s: ['a', 'b'],
    f: P => {
      if (Math.max(P.a, P.b) > 20 || +P.ans > 20 || !P.a || !P.b) return [];
      return [+P.ans - 1, +P.ans + 1].filter(x => x >= 0).map(x => [String(x), {a: P.a, b: P.b}]);
    }},
  off1: {d: 'counts one too many or one too few (a thing counted twice, or one missed)', t: ['count'], s: [],
    f: P => [P.n - 1, P.n + 1].filter(x => x >= 0).map(x => [String(x), {}])},
  ten: {d: 'forgets the full ten frame (or counts it as one)', t: ['frames'], s: [],
    f: P => (P.n > 10 ? [[String(P.n - 10), {}], [String(P.n - 9), {}]] : [])},
  // ---- place value ----
  pvzero: {d: 'leaves out the zero of an empty place (800 + 7 as 87)', t: ['expand'], s: [],
    f: P => {
      if (P.tot != '?' || P.xs.includes('?')) return [];
      const r = P.xs.map(x => x[0]).join('');
      return [[r, {}]];
    }},
  pvcat: {d: 'writes the parts side by side (70 + 2 as 702)', t: ['expand'], s: [],
    f: P => (P.tot == '?' && !P.xs.includes('?') ? [[P.xs.join(''), {}]] : [])},
  digit: {d: 'gives the digit instead of what it is worth in its place', t: ['expand', 'pvval'], s: ['d', 'place'],
    f: P => {
      if (P.t == 'pvval') { const i = pvAt(P); return i == null || i == 0 ? [] : [[String(P.d), {d: P.d, place: hmPlaceName(i)}]]; }
      if (P.tot == '?') return [];
      const v = +P.ans;
      if (v < 10) return [];
      return [[String(v)[0], {d: String(v)[0], place: hmPlaceName(String(v).length - 1)}]];
    }},
  tensOnes: {d: 'gives the ones digit when asked how many tens', t: ['pvtens'], s: [],
    f: P => (P.n >= 10 && P.n % 10 != Math.floor(P.n / 10) % 10 ? [[String(P.n % 10), {}]] : [])},
  place: {d: 'gives a digit the value of the place next to it', t: ['pvval'], s: ['d', 'place'],
    f: P => {
      const i = pvAt(P);
      if (i == null) return [];
      const v = +P.ans;
      return [v * 10, v / 10].filter(x => x >= 1 || /\./.test(P.n)).map(x => [hmF(x), {d: P.d, place: hmPlaceName(i)}]);
    }},
  // ---- times and divide (TEACH-3 codes, 52i-bench35.js) ----
  mulAdd: {d: 'adds the numbers instead of multiplying them', t: ['mul'], s: ['a', 'b'], f: P => [[String(P.a + P.b), {a: P.a, b: P.b}]]},
  part: {d: 'leaves out the zero when multiplying by the tens digit (forgets it is tens)', t: ['mul'], s: ['a', 'b', 'y'],
    f: P => (P.a >= 10 && P.b >= 10 && P.b < 100 && P.b % 10 ? [[String(P.a * (P.b % 10) + P.a * Math.floor(P.b / 10)), {a: P.a, b: P.b, y: Math.floor(P.b / 10)}]] : [])},
  mcarry: {d: 'multiplies each place but forgets to add the ten it carried', t: ['mul'], s: ['a', 'b', 'x', 'n'],
    f: P => {
      if (P.a < 10 || P.b > 9) return [];
      const ds = hmDig(P.a), i = ds.findIndex(d => d * P.b > 9);
      if (i < 0 || i == ds.length - 1 && ds.slice(0, i).every(d => d * P.b < 10)) return [];
      const r = ds.map((d, j) => (j == ds.length - 1 ? d * P.b : (d * P.b) % 10));
      return [[String(+r.slice().reverse().join('')), {a: P.a, b: P.b, x: ds[i], n: ds[i] * P.b}]];
    }},
  zeros: {d: 'writes one zero too many or too few', t: ['mul', 'p10'], s: ['a', 'b'],
    f: P => {
      if (P.t == 'mul' && ![P.a, P.b].some(x => /^10+$/.test(String(x)))) return [];
      const v = +P.ans;
      if (/\./.test(P.ans) || P.t == 'p10' && /\./.test(P.x)) return [];
      return [v * 10, v / 10].filter(x => Number.isInteger(x) && x > 0).map(x => [String(x), P.t == 'mul' ? {a: P.a, b: P.b} : {}]);
    }},
  dpt: {d: 'puts the decimal point one place off', t: ['decx', 'p10', 'conv'], s: [],
    f: P => {
      if (P.t == 'conv' && (!P.six || !/^(10*|0\.0*1)$/.test(hmF(hmFac(P) || 0)) || !/\./.test(P.ans + P.n))) return [];
      const v = +P.ans;
      if (!(/\./.test(P.ans) || P.t == 'decx' || P.t == 'p10' && /\./.test(P.x) || P.t == 'conv')) return [];
      return [hmShift(v, 1), hmShift(v, -1)].filter(x => +x > 0).map(x => [x, {}]);
    }},
  pway: {d: 'moves the digits the wrong way (multiplies when it should divide by ten, or the other way)', t: ['p10'], s: ['sign'],
    f: P => [[hmShift(P.x, P.op == '×' ? -P.k : P.k), {sign: P.op == '×' ? 'times' : 'divided by'}]]},
  fact: {d: 'gives a neighbouring times fact: one group too many or too few', t: ['mul'], s: ['a', 'b'],
    f: P => (P.a <= 12 && P.b <= 12 && P.a > 1 && P.b > 1 ? [P.a * (P.b - 1), P.a * (P.b + 1), (P.a - 1) * P.b, (P.a + 1) * P.b].map(x => [String(x), {a: P.a, b: P.b}]) : [])},
  dfact: {d: 'gives a neighbouring fact when dividing (or finding a missing factor): one too many or too few', t: ['div', 'mmiss', 'dmiss'], s: ['a', 'b'],
    f: P => {
      // a = the total, b = the number it is shared by (or the factor shown): the child's answer v times b should make a
      if (P.t == 'div') return P.a % P.b == 0 && P.a <= 144 && P.b > 1 ? [+P.ans - 1, +P.ans + 1].filter(x => x > 0).map(x => [String(x), {a: P.a, b: P.b}]) : [];
      if (P.t == 'dmiss' && P.v[0] == null) return [];
      const tot = P.t == 'mmiss' ? P.v[2] : P.v[0], other = P.t == 'mmiss' ? P.v[P.v[0] == null ? 1 : 0] : P.v[2];
      return +P.ans > 1 && tot <= 144 ? [+P.ans - 1, +P.ans + 1].map(x => [String(x), {a: tot, b: other}]) : [];
    }},
  divMul: {d: 'multiplies when it should divide', t: ['div'], s: ['a', 'b'], f: P => (P.story ? [] : [[String(P.a * P.b), {a: P.a, b: P.b}]])},
  remBig: {d: 'leaves a remainder as big as the divisor, or bigger', t: ['div'], s: ['b'],
    f: P => {
      const q = Math.floor(P.a / P.b), r = P.a % P.b;
      return q > 0 && P.ans.includes('R') ? [[`${q - 1}R${r + P.b}`, {b: P.b}]] : [];
    }},
  zero0: {d: 'drops a zero inside the answer (624 ÷ 6 as 14)', t: ['div'], s: [],
    f: P => {
      const q = String(Math.floor(P.a / P.b)), r = P.a % P.b;
      if (!/^[1-9]\d*0\d*$/.test(q) || !/0./.test(q)) return [];
      const z = q.replace(/0(?=.)/g, '');
      return [[P.ans.includes('R') ? `${z}R${r}` : z, {}]];
    }},
  // ---- comparing ----
  bigden: {d: 'thinks a bigger bottom number means a bigger fraction', t: ['cmp'], s: ['x', 'y'],
    f: P => {
      const a = hmFr(P.x), b = hmFr(P.y);
      if (!a || !b || a[1] == b[1]) return [];
      return [[a[1] > b[1] ? '>' : '<', {x: a[1], y: b[1]}]];
    }},
  longer: {d: 'thinks a decimal with more digits is bigger', t: ['cmp'], s: ['x', 'y'],
    f: P => {
      if (!/\./.test(P.x + P.y) || P.x.split('.')[0] !== P.y.split('.')[0]) return [];
      const a = +(P.x.split('.')[1] || 0), b = +(P.y.split('.')[1] || 0);
      return a == b ? [] : [[a > b ? '>' : '<', {x: P.x, y: P.y}]];
    }},
  ineg: {d: 'compares negative numbers by their size without the minus sign', t: ['cmp'], s: ['x', 'y'],
    f: P => {
      if (!P.neg || +P.x >= 0 && +P.y >= 0) return [];
      const a = Math.abs(+P.x), b = Math.abs(+P.y);
      return a == b ? [] : [[a > b ? '>' : '<', {x: P.x, y: P.y}]];
    }},
  small: {d: 'turns the sign round (picks the smaller one as bigger)', t: ['cmp'], s: ['x', 'y'],
    f: P => (P.ans == '>' ? [['<', {x: P.x, y: P.y}]] : P.ans == '<' ? [['>', {x: P.x, y: P.y}]] : [])},
  // ---- clocks (52b-know.js hands; 52i-bench35.js minute) ----
  hands: {d: 'reads the long hand as the hour and the short hand as the minutes', t: ['clock'], s: [],
    f: P => (P.m % 5 == 0 ? [[`${P.m ? P.m / 5 : 12}:${hmPad2((P.h % 12) * 5)}`, {}]] : [])},
  hnext: {d: 'reads the hour the short hand is moving towards, not the one it has passed', t: ['clock'], s: ['n'],
    f: P => (P.m > 0 ? [[hmClk(P.h + 1, P.m), {n: (P.h % 12) + 1}]] : [])},
  minute: {d: 'counts the minute marks one five off (or one mark off)', t: ['clock'], s: [],
    f: P => (!P.fine ? [] : P.one ? [P.m - 1, P.m + 1, P.m - 5, P.m + 5] : [P.m - 5, P.m + 5]).filter(x => x >= 0 && x < 60).map(x => [hmClk(P.h, x), {}])},
  el100: {d: 'works with time as if an hour had a hundred minutes', t: ['el', 'span'], s: ['n'],
    f: P => {
      if (P.t == 'span') { const r = (P.h2 * 100 + P.m2) - (P.h1 * 100 + P.m1); return r > 0 ? [[String(r), {n: 60}]] : []; }
      const r = P.h * 100 + P.m + (P.dir == 'after' ? P.n : -P.n), mm = ((r % 100) + 100) % 100;
      return mm < 60 && r > 0 ? [[hmClk(Math.floor(r / 100), mm), {n: 60}]] : [];
    }},
  // ---- money ----
  count: {d: 'counts the coins instead of adding their values', t: ['coins'], s: ['n'], f: P => [[String(P.xs.length), {n: P.xs.length}]]},
  nickel: {d: 'mixes up a nickel and a dime (the bigger coin is worth less)', t: ['coins', 'money'], s: [],
    f: P => {
      if (!P.xs.some(x => x == 5 || x == 10)) return [];
      const v = P.xs.reduce((s, x) => s + (x == 5 ? 10 : x == 10 ? 5 : x), 0);
      return [[P.t == 'money' ? '$' + (v / 100).toFixed(2) : String(v), {}]];
    }},
  // ---- rounding (52i-bench35.js trunc, rup) ----
  trunc: {d: 'always rounds down: drops the digits after the place', t: ['round'], s: ['d'],
    f: P => {
      const lo = Math.floor(+P.n / P.to + 1e-9) * P.to, hi = lo + P.to;
      return Math.abs(+P.ans - hi) < 1e-9 && Math.abs(lo - +P.n) > 1e-9 ? [[hmF(lo), {d: hmNext(P)}]] : [];
    }},
  rup: {d: 'rounds up when the next digit is below five', t: ['round'], s: ['d'],
    f: P => {
      const lo = Math.floor(+P.n / P.to + 1e-9) * P.to, hi = lo + P.to;
      return Math.abs(+P.ans - lo) < 1e-9 && Math.abs(lo - +P.n) > 1e-9 ? [[hmF(hi), {d: hmNext(P)}]] : [];
    }},
  rplace: {d: 'rounds to the wrong place (to the hundreds when asked for tens)', t: ['round'], s: ['place'],
    f: P => [P.to * 10, P.to / 10].filter(t => t <= +P.n && t >= 0.001).map(t => [hmF(Math.round(+P.n / t) * t), {place: hmPlaceWord(P.to)}])},
  // ---- counting patterns ----
  seqone: {d: 'counts on by one instead of by the pattern\'s step', t: ['seq'], s: ['n'],
    f: P => {
      const st = hmStep(P);
      if (st == null || Math.abs(st) == 1 || P.at == 0) return [];
      return [[String(P.xs[P.at - 1] + Math.sign(st)), {n: Math.abs(st)}]];
    }},
  seqdir: {d: 'counts the wrong way (on instead of back, or back instead of on)', t: ['seq'], s: [],
    f: P => {
      const st = hmStep(P);
      return st == null || P.at == 0 ? [] : [[String(P.xs[P.at - 1] - st), {}]];
    }},
  // ---- fractions (52i-bench35.js) ----
  flip: {d: 'writes the fraction upside down', t: ['fname', 'fline'], s: [], f: P => (P.n != P.d ? [[`${P.d}/${P.n}`, {}]] : [])},
  unshaded: {d: 'names the parts that are not shaded', t: ['fname'], s: [],
    f: P => (P.n < P.d && P.d - P.n != P.n ? [[`${P.d - P.n}/${P.d}`, {}]] : [])},
  fpart: {d: 'writes shaded parts over unshaded parts, not over all the parts', t: ['fname'], s: [],
    f: P => (P.n < P.d ? [[`${P.n}/${P.d - P.n}`, {}]] : [])},
  ticks: {d: 'counts the tick marks instead of the jumps (spaces)', t: ['fline', 'ruler'], s: [],
    f: P => (P.t == 'ruler' ? [[String(P.b - P.a + 1), {}]] : [[`${P.n}/${P.d + 1}`, {}]])},
  addEq: {d: 'adds the same number to the top and the bottom of a fraction', t: ['feq', 'fwhich'], s: ['n', 'd'],
    f: P => {
      if (P.t == 'feq') return [[String(P.n + P.D - P.d), {n: P.n, d: P.d}]];
      const o = [];
      for (let k = 1; k <= 12; k++) o.push([`${P.n + k}/${P.d + k}`, {n: P.n, d: P.d}]);
      return o;
    }},
  oneSide: {d: 'divides only the top, or only the bottom, to simplify', t: ['fsimp'], s: [],
    f: P => { const g = hmGcd(P.n, P.d); return g > 1 ? [[`${P.n / g}/${P.d}`, {}], [`${P.n}/${P.d / g}`, {}]] : []; }},
  mixTop: {d: 'keeps all the parts on top after taking out the wholes', t: ['fmixed'], s: [],
    f: P => (P.n > P.d ? [[`${Math.floor(P.n / P.d)} ${P.n}/${P.d}`, {}]] : [])},
  mixSwap: {d: 'swaps the wholes and the parts left over', t: ['fmixed'], s: [],
    f: P => { const w = Math.floor(P.n / P.d), r = P.n % P.d; return r && r != w && w < P.d ? [[`${r} ${w}/${P.d}`, {}]] : []; }},
  impAdd: {d: 'adds the whole, the top and the bottom instead of multiplying', t: ['fimp'], s: [],
    f: P => [[String(P.w + P.d + P.n), {}]]},
  impTop: {d: 'multiplies the whole by the bottom and forgets to add the top', t: ['fimp'], s: [],
    f: P => [[String(P.w * P.d), {}]]},
  addBot: {d: 'adds (or takes away) the bottom numbers too, when the bottoms are the same', t: ['fop'], s: [],
    f: P => {
      if (P.a[1] != P.b[1]) return [];
      const n = P.op == '+' ? P.a[0] + P.b[0] : P.a[0] - P.b[0], d = P.op == '+' ? P.a[1] + P.b[1] : P.a[1] - P.b[1];
      return d > 0 && n >= 0 ? [[`${n}/${d}`, {}]] : [];
    }},
  addUnl: {d: 'adds (or takes away) the tops and the bottoms when the bottoms are different', t: ['fop'], s: [],
    f: P => {
      if (P.a[1] == P.b[1]) return [];
      const n = P.op == '+' ? P.a[0] + P.b[0] : P.a[0] - P.b[0], d = P.op == '+' ? P.a[1] + P.b[1] : P.a[1] - P.b[1];
      return d > 0 && n >= 0 ? [[`${n}/${d}`, {}]] : [];
    }},
  mulBot: {d: 'multiplies the bottom number too (3 × 2/5 as 6/15)', t: ['fwx'], s: [], f: P => [[`${P.w * P.n}/${P.w * P.d}`, {}]]},
  topOnly: {d: 'multiplies the tops and keeps one bottom', t: ['fmul'], s: [],
    f: P => [[`${P.a[0] * P.b[0]}/${P.a[1]}`, {}], [`${P.a[0] * P.b[0]}/${P.b[1]}`, {}]]},
  fdivx: {d: 'multiplies when dividing by a fraction (forgets to flip it)', t: ['fdiv'], s: [],
    f: P => {
      const a = hmFr(P.a) || [+P.a, 1], b = hmFr(P.b) || [+P.b, 1];
      return [[`${a[0] * b[0]}/${a[1] * b[1]}`, {}]];
    }},
  dzero: {d: 'mixes up tenths and hundredths', t: ['grid'], s: [], f: P => [[hmF(P.of == 10 ? P.n / 100 : P.n / 10), {}]]},
  // ---- order of operations, letters, stories ----
  order: {d: 'works left to right, adding before multiplying', t: ['expr', 'alg'], s: [],
    f: P => { const v = hmEval(hmExprOf(P), 'ltr'); return v == null ? [] : [[hmF(v), {}]]; }},
  apow: {d: 'multiplies the base by the power (7^2 as 14)', t: ['expr', 'alg'], s: [],
    f: P => {
      const v = /\^/.test(hmExprOf(P)) ? hmEval(hmExprOf(P), 'pow') : null;
      return v == null ? [] : [[hmF(v), {}]];
    }},
  ocat: {d: 'reads a number next to a letter as two digits (5n with n = 3 as 53)', t: ['alg'], s: ['x'],
    f: P => {
      if (!new RegExp('\\d' + P.x).test(P.s)) return [];
      const v = hmEval(P.s.replace(new RegExp('(\\d)' + P.x, 'g'), '$1' + P.n).replace(new RegExp('\\b' + P.x + '\\b', 'g'), P.n), 'std');
      return v == null ? [] : [[hmF(v), {x: P.x}]];
    }},
  step1: {d: 'stops after the first step of a two-step problem', t: ['expr'], s: [],
    f: P => {
      if (!P.story) return [];
      const m = /\(([^()]+)\)/.exec(P.s), first = m ? m[1] : (/^\s*\d+ [+−×÷] \d+/.exec(P.s) || [])[0];
      const v = first ? hmEval(first, 'std') : null;
      return v == null ? [] : [[hmF(v), {}]];
    }},
  remUp: {d: 'forgets that the leftover still needs one more (a bus, a box)', t: ['storyr'], s: [],
    f: P => (P.mode == 'up' && P.n % P.k ? [[String(Math.floor(P.n / P.k)), {}]] : [])},
  remLeft: {d: 'gives how many groups when the question asks what is left over', t: ['storyr'], s: [],
    f: P => (P.mode == 'left' ? [[String(Math.floor(P.n / P.k)), {}]] : [])},
  aop: {d: 'does the sign\'s operation again instead of undoing it (m + 33 = 98 gives 131)', t: ['eq'], s: ['sign'],
    f: P => {
      const r = P.op == '+' ? P.c + P.k : P.op == '-' ? P.c - P.k : P.c * P.k;
      return r >= 0 ? [[String(r), {sign: {'+': 'plus', '-': 'minus', '×': 'times'}[P.op]}]] : [];
    }},
  a180: {d: 'takes the angle from the wrong total (180 for a right angle)', t: ['ang'], s: ['n'],
    f: P => (P.tot == 90 && 180 - P.x > 0 ? [[String(180 - P.x), {n: P.tot}]] : [])},
  oddPrime: {d: 'thinks every odd number is prime', t: ['prime'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && +c % 2 == 1 && +c > 1).map(c => [c, {o: c}])},
  size: {d: 'picks the smallest when asked for the biggest (or the other way round)', t: ['size'], s: [],
    f: P => { const e = (P.big ? Math.min : Math.max)(...P.xs); return P.xs.filter(x => x == e).length == 1 ? [[String(P.xs.indexOf(e)), {}]] : []; }},
  clap: {d: 'claps one beat too many or too few', t: ['syl'], s: [], f: P => [+P.ans - 1, +P.ans + 1].filter(x => x > 0).map(x => [String(x), {}])},
  // ---- integers ----
  dneg: {d: 'treats taking away a negative number as taking away', t: ['int'], s: [],
    f: P => (P.op == '-' && P.b < 0 ? [[String(P.a + P.b), {}]] : [])},
  isign: {d: 'gets the size right but the sign wrong', t: ['int'], s: [],
    f: P => (+P.ans ? [[String(-P.ans), {}]] : [])},
  idist: {d: 'takes one number from the other without the minus sign (distance across zero)', t: ['idist'], s: [],
    f: P => ((P.a < 0) != (P.b < 0) ? [[String(Math.abs(Math.abs(P.a) - Math.abs(P.b))), {}]] : [])},
  // ---- shapes, measures and data (52i-bench35.js) ----
  area: {d: 'multiplies the sides (finds the area, not the perimeter)', t: ['perim'], s: ['a', 'b'], f: P => [[String(P.w * P.h), {a: P.w, b: P.h}]]},
  half: {d: 'adds only two of the four sides', t: ['perim'], s: ['a', 'b'], f: P => [[String(P.w + P.h), {a: P.w, b: P.h}]]},
  perim: {d: 'adds the sides instead of counting the squares inside', t: ['area'], s: ['a', 'b'],
    f: P => [[String(P.w + P.h), {a: P.w, b: P.h}], [String(2 * (P.w + P.h)), {a: P.w, b: P.h}]]},
  sideP: {d: 'takes one side from the whole perimeter (forgets to halve it)', t: ['pside'], s: [], f: P => [[String(P.p - P.s), {}], [String(P.p - 2 * P.s), {}]]},
  layer: {d: 'counts only one layer of the box', t: ['vol'], s: [], f: P => [[String(P.l * P.w), {}]]},
  thalf: {d: 'forgets to halve for a triangle (base times height only)', t: ['tri'], s: [], f: P => [[String(P.b * P.h), {}]]},
  conv: {d: 'adds instead of multiplying when changing to a smaller unit', t: ['conv'], s: ['u', 'w'],
    f: P => { const f = hmFac(P); return f && f > 1 && !P.six ? [[String(P.n + f), {u: P.u, w: P.v}]] : []; }},
  rend: {d: 'reads the number at the end of the thing, not how far it is from the start', t: ['ruler'], s: [], f: P => [[String(P.b), {}]]},
  rmax: {d: 'gives the biggest number instead of the range', t: ['data5'], s: [],
    f: P => (P.what == 'range' ? [[String(Math.max(...P.xs)), {}]] : [])},
  mean: {d: 'adds the numbers and forgets to share the total out', t: ['data5'], s: [],
    f: P => (P.what == 'mean' ? [[String(P.xs.reduce((s, x) => s + x, 0)), {}]] : [])},
  lcmx: {d: 'multiplies the two numbers (a common multiple, but not the least)', t: ['lcm'], s: [], f: P => [[String(P.a * P.b), {}]]},
  xyswap: {d: 'switches the x and y numbers of a point', t: ['xy'], s: [], f: P => (P.x != P.y ? [[`${P.y},${P.x}`, {}]] : [])},
  rflip: {d: 'writes the ratio the other way round', t: ['ratio'], s: [], f: P => { const [x, y] = P.ans.split(':'); return x != y ? [[`${y}:${x}`, {}]] : []; }},
  radd: {d: 'adds the same amount instead of multiplying (ratio tables)', t: ['rtab'], s: [],
    f: P => {
      if (P.d == null && P.c != null) return [[String(P.c + P.b - P.a), {}]];
      if (P.c == null && P.d != null && P.d - (P.b - P.a) > 0) return [[String(P.d - (P.b - P.a)), {}]];
      return [];
    }},
  // ---- reading (52l-bench4.js codes, and new ones for spelling) ----
  look: {d: 'picks a letter or number that looks alike (b for d, M for W, 6 for 9)', t: ['letter', 'numeral'], s: ['l'],
    f: P => P.ch.filter(c => c !== P.ans && HM_LOOK.some(g => g.includes(c) && g.includes(P.ans))).map(c => [c, {l: c}])},
  abc: {d: 'picks the letter before instead of the letter after', t: ['after'], s: [],
    f: P => (P.l > 'a' ? [[String.fromCharCode(P.l.charCodeAt(0) - 1), {}]] : [])},
  first: {d: 'hears or reads the first sound wrong (sun as bun)', t: ['word', 'snd'], s: ['o', 'l'], f: P => hmWordF(P, 'first')},
  last: {d: 'hears or reads the last sound wrong (cat as cap)', t: ['word', 'snd'], s: ['o', 'l'], f: P => hmWordF(P, 'last')},
  mid: {d: 'reads (or hears) the middle vowel wrong (cat as cut)', t: ['word', 'midv'], s: ['o', 'l'],
    f: P => (P.t == 'midv' ? P.ch.filter(c => c !== P.ans).map(c => [c, {o: c, l: c}]) : hmWordF(P, 'mid'))},
  blend: {d: 'leaves out one letter of a blend (frog as fog)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'blend')},
  dig: {d: 'reads two letters that make one sound as one letter (ship as sip)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'dig')},
  shch: {d: 'mixes up ch and sh', t: ['word', 'dig'], s: ['o', 'l'],
    f: P => (P.t == 'dig' ? P.ch.filter(c => c !== P.ans && [c, P.ans].sort().join() == 'ch,sh').map(c => [c, {o: c, l: c}]) : hmWordF(P, 'shch'))},
  silent: {d: 'leaves off the silent e at the end (kite as kit)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'silent')},
  team: {d: 'reads a vowel team as one short vowel (boat as bat), or as another team', t: ['word'], s: ['o'], f: P => hmWordF(P, 'team')},
  rvow: {d: 'mixes up er, ir and ur (they sound the same)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'rvow')},
  dbl: {d: 'writes one letter where the word has two the same (hill as hil)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'dbl')},
  ed: {d: 'spells the -ed ending the way it sounds (jumped as jumpt)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'ed')},
  lswap: {d: 'puts two letters in the wrong order (from as form)', t: ['word'], s: ['o'], f: P => hmWordF(P, 'lswap')},
  homo: {d: 'picks a word that sounds the same but is spelt differently and means something else', t: ['homo', 'word', 'sight'], s: ['o'],
    f: P => {
      if (P.t == 'word') return P.typed ? (HM_HOMO.find(s => s.includes(P.w)) || []).filter(c => c !== P.w && /^[a-z]+$/.test(c)).map(c => [c, {o: c}]) : [];
      return hmCands(P).filter(c => hmHomo(c, P.t == 'homo' ? P.ans : P.w)).map(c => [c, {o: c}]);
    }},
  wstart: {d: 'picks a word that starts the same way without reading to the end', t: ['sight'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && c[0] && c[0].toLowerCase() == P.ans[0].toLowerCase()).map(c => [c, {o: c}])},
  rfirst: {d: 'picks a word that starts like it instead of one that ends like it', t: ['rhyme'], s: ['o', 'w'],
    f: P => P.ch.filter(c => c !== P.ans && c[0] == P.w[0]).map(c => [c, {o: c, w: P.w}])},
  pl2: {d: 'adds s to a word that is already more than one (mens, childrens)', t: ['plural'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && P.p !== P.s && (c === P.p + 's' || c === P.p + 'es')).map(c => [c, {o: c}])},
  plS: {d: 'adds s to a word that changes when there is more than one (mouses, shelfs)', t: ['plural'], s: ['o', 'w'],
    f: P => (hmRegPl(P.s).includes(P.p) ? [] : P.ch.filter(c => c !== P.ans && hmRegPl(P.s).concat([P.s + 's', P.s + 'es']).includes(c)).map(c => [c, {o: c, w: P.s}]))},
  ply: {d: 'gets the y to ies rule wrong (babys, or benchies)', t: ['plural'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && (/y$/.test(P.s) && (c === P.s + 's' || c === P.s + 'es') || !/y$/.test(P.s) && /ies$/.test(c))).map(c => [c, {o: c}])},
  ples: {d: 'gets the es rule wrong (brushs, or doges)', t: ['plural'], s: ['o'],
    f: P => (P.p === P.s + 'es' ? [[P.s + 's', {o: P.s + 's'}]] : P.p === P.s + 's' ? [[P.s + 'es', {o: P.s + 'es'}]] : []).filter(x => P.ch.includes(x[0]))},
  plone: {d: 'leaves the word as one (bed for beds)', t: ['plural'], s: ['o'], f: P => (P.p !== P.s && P.ch.includes(P.s) ? [[P.s, {o: P.s}]] : [])},
  // ---- Spanish ----
  esgen: {d: 'uses el or los with a la word (or la, las with an el word)', t: ['esart'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && c.split(' ')[1] === P.ans.split(' ')[1]).map(c => [c, {o: c.split(' ')[0]}])},
  esnum: {d: 'keeps the word as one after los or las (los carro)', t: ['esart'], s: ['o'],
    f: P => P.ch.filter(c => c !== P.ans && c.split(' ')[0] === P.ans.split(' ')[0]).map(c => [c, {o: c.split(' ').slice(1).join(' ')}])},
  esper: {d: 'uses the verb form of another person (soy for es)', t: ['esper'], s: ['o', 'w'],
    f: P => P.ch.filter(c => c !== P.ans && HM_ESP[c] !== HM_ESP[P.ans]).map(c => [c, {o: c, w: HM_ESP[c]}])},
  esno: {d: 'misses the "no": picks the opposite of what the sentence says', t: ['esno'], s: [],
    f: P => P.ch.filter(c => c !== P.ans && c.slice(0, -1) === P.ans.slice(0, -1)).map(c => [c, {}])},
  tilde: {d: 'leaves off the accent mark (or the ~ of ñ)', t: ['esspell'], s: [],
    f: P => (hmNoAcc(P.w) !== P.w ? [[hmNoAcc(P.w), {}]] : [])},
};
// the reading codes: every wrong word on offer (choices), or the word built or typed, classed by hmWord
const hmCands = P => (P.ch.length ? P.ch.filter(c => c !== P.ans) : []);
function hmWordF(P, code) {
  if (P.t == 'snd') {
    // "starts: star" answered with the word's last letter, or "ends: leg" with its first
    const l = P.end ? P.w[0] : P.w[P.w.length - 1], c = P.end ? 'last' : 'first';
    return code == c && P.ch.includes(l) && l !== P.ans ? [[l, {o: l, l}]] : [];
  }
  if (P.built || P.typed) return hmWordMist(P.w).filter(x => x.c == code && hmTiles(P, x.v)).map(x => [x.v, {o: x.v, l: x.l || ''}]);
  return hmCands(P).map(c => [c, hmWord(P.w, c)]).filter(x => x[1] && x[1].c == code).map(([c, r]) => [c, {o: c, l: r.l || ''}]);
}
/* the words a child holding each reading mistake builds or types for the word w (what hmWord classes back): [{c, v, l}]. For the
   tests and the read-through; the round classes any built or typed word with hmWord. */
const HM_WM = new Map(); // hmWordMist's answers by word (the same word is asked about by several codes)
function hmWordMist(w) {
  w = String(w).toLowerCase();
  if (HM_WM.has(w)) return HM_WM.get(w);
  if (HM_WM.size > 500) HM_WM.clear();
  const o = [], add = (v, l) => { const r = hmWord(w, v); if (r && v !== w) o.push({c: r.c, v, l: r.l || l || ''}); };
  add(w.slice(0, -1));
  if (/ed$/.test(w)) { add(w.slice(0, -2) + 't'); add(w.slice(0, -2) + 'd'); }
  for (const [p, r] of [['ch', 'sh'], ['sh', 'ch']]) if (w.includes(p)) add(w.replace(p, r));
  for (let i = 0; i < w.length; i++) {
    add(w.slice(0, i) + w.slice(i + 1));
    if (i < w.length - 1 && w[i] !== w[i + 1]) add(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    for (const c of 'abcdefghijklmnopqrstuvwxyz') if (c !== w[i]) add(w.slice(0, i) + c + w.slice(i + 1));
    for (const t of HM_TEAMS) add(w.slice(0, i) + t + w.slice(i + 2));
  }
  const r = o.filter((x, i) => o.findIndex(y => y.v === x.v) === i);
  HM_WM.set(w, r);
  return r;
}
// can the word v be built from the question's tiles? (always, for a typed word)
function hmTiles(P, v) {
  if (!P.built || !P.tiles) return true;
  const t = P.tiles.slice();
  for (const c of String(v)) { const i = t.indexOf(c); if (i < 0) return false; t.splice(i, 1); }
  return true;
}
const hmRegPl = s => [/(s|x|z|ch|sh)$/.test(s) ? s + 'es' : /[^aeiou]y$/.test(s) ? s.slice(0, -1) + 'ies' : s + 's'];
// place value: the place of the digit d in P.n (0 = ones, -1 = tenths ...), null when it is not there once
function pvAt(P) {
  const [w, f = ''] = P.n.split('.'), i = w.indexOf(String(P.d)), j = f.indexOf(String(P.d));
  if ((w.split(String(P.d)).length - 1) + (f.split(String(P.d)).length - 1) != 1) return null;
  return i >= 0 ? w.length - 1 - i : -(j + 1);
}
const hmPlaceWord = to => ({0.1: 'tenths', 0.01: 'hundredths', 1: 'ones', 10: 'tens', 100: 'hundreds', 1000: 'thousands', 10000: 'ten thousands', 100000: 'hundred thousands'})[to] || 'place';
// the digit that decides a rounding (the one after the place)
const hmNext = P => { const s = String(Math.floor(+P.n / (P.to / 10) + 1e-9)); return s[s.length - 1]; };
const hmFac = P => (HM_UNITS[P.u] && HM_UNITS[P.u][P.v]) || (HM_UNITS[P.v] && HM_UNITS[P.v][P.u] ? 1 / HM_UNITS[P.v][P.u] : null);
// the step of a number pattern with a gap (null when the known steps differ)
function hmStep(P) {
  const st = [];
  for (let i = 1; i < P.xs.length; i++) if (P.xs[i] != null && P.xs[i - 1] != null) st.push(P.xs[i] - P.xs[i - 1]);
  return st.length && st.every(s => s == st[0]) ? st[0] : null;
}
// the expression of P (a letter replaced by its number for 'alg')
const hmExprOf = P => (P.t == 'alg' ? P.s.replace(new RegExp('(\\d)' + P.x, 'g'), '$1×' + P.n).replace(new RegExp('\\b' + P.x + '\\b', 'g'), P.n) : P.s);
/* a tiny calculator for the order-of-operations mistakes: mode 'std' (the rules), 'ltr' (left to right, brackets first, no other
   rule), 'pow' (the rules, but a^b worked as a × b). null when the text is not a sum it knows. */
function hmEval(s, mode) {
  const tk = String(s).replace(/−/g, '-').match(/\d+(?:\.\d+)?|[-+×÷^()]/g);
  if (!tk || tk.join('') !== String(s).replace(/−/g, '-').replace(/\s+/g, '')) return null;
  let i = 0;
  const num = () => {
    const t = tk[i++];
    if (t == '(') { const v = sum(); if (tk[i++] != ')') throw 0; return v; }
    if (!/^\d/.test(t)) throw 0;
    return +t;
  };
  const pw = () => { let v = num(); while (tk[i] == '^') { i++; const e = num(); v = mode == 'pow' ? v * e : Math.pow(v, e); } return v; };
  const prod = () => { let v = pw(); while (tk[i] == '×' || tk[i] == '÷') { const o = tk[i++], r = pw(); v = o == '×' ? v * r : v / r; } return v; };
  const ltr = () => {
    let v = pw();
    while (i < tk.length && tk[i] != ')') { const o = tk[i++], r = pw(); v = o == '+' ? v + r : o == '-' ? v - r : o == '×' ? v * r : v / r; }
    return v;
  };
  function sum() {
    if (mode == 'ltr') return ltr();
    let v = prod();
    while (tk[i] == '+' || tk[i] == '-') { const o = tk[i++], r = prod(); v = o == '+' ? v + r : v - r; }
    return v;
  }
  try { const v = sum(); return i == tk.length && isFinite(v) ? v : null; } catch (e) { return null; }
}

/* ---- the round's side: predictions, the match, the words ---- */
// is v the right answer to q? (the kind's own rule, as check() in 50-round.js)
function hmRight(q, v) {
  const K = KIND[q.kind];
  try { return K && K.same ? !!K.same(q, v) : String(v) === String(q.ans); } catch (e) { return false; }
}
// is v the same answer as the mistake's w? (the kind's rule: a fraction or decimal by its value when the question takes any form)
const hmSame = (q, v, w) => (q.kind == 'num' && q.eq == 'value' && typeof numEq == 'function' ? numEq(String(v), String(w)) : String(v).trim() === String(w).trim());
// could a child give v at all? (a choice on offer; a typed number in the form the pad allows)
function hmCan(q, v) {
  if (q.kind == 'choice' || q.kind == 'tap' && /data-v/.test(q.html || '')) return q.kind == 'choice' ? q.choices.some(c => String(c.v) === v) : String(q.html).includes(`data-v="${v}"`);
  if (q.kind != 'num') return true;
  if (q.sep == 'R') return /^\d+R\d+$/.test(v);
  if (q.sep == 'mix') return /^\d+ \d+\/\d+$/.test(v);
  if (q.sep == 'xy') return /^-?\d+,-?\d+$/.test(v);
  if (q.pad == 'frac') return /^\d+\/\d+$/.test(v) || /^\d+$/.test(v);
  if (q.pad == 'dec') return /^\d*\.?\d+$/.test(v);
  if (q.pad == 'neg') return /^-?\d+$/.test(v);
  return /^\d+$/.test(v);
}
// every mistake's answer for q: [{c, v, s}], none of them right, in HM order
function hmPredict(q) {
  const P = hmProb(q), o = [];
  if (!P) return o;
  const ts = [P.t].concat(P.also || []);
  for (const c in HM) {
    if (!HM[c].t.some(t => ts.includes(t))) continue;
    let r = [];
    try { r = HM[c].f(P) || []; } catch (e) { r = []; }
    for (const [v, s] of r) if (v != null && String(v) !== '' && hmCan(q, String(v)) && !hmRight(q, v)) o.push({c, v: String(v), s: s || {}});
  }
  return o;
}
// the mistake a wrong answer v shows, or null: {c, s} (s: the slots, with v the child's answer)
function hmMatch(q, v) {
  if (v == null || Array.isArray(v) || hmRight(q, v)) return null;
  const P = hmProb(q);
  if (!P) return null;
  // a built or typed word: classed by what changed (52l-bench4.js codes), or a sound-alike word
  if (P.t == 'word' && (P.built || P.typed) || P.t == 'esspell') {
    if (P.t == 'esspell') return hmNoAcc(P.w) !== P.w && String(v).trim().toLowerCase() === hmNoAcc(P.w).toLowerCase() ? {c: 'tilde', s: {v: String(v)}} : null;
    if (P.typed && hmHomo(v, P.w)) return {c: 'homo', s: {o: String(v).toLowerCase(), v: String(v)}};
    const r = hmWord(P.w, String(v));
    return r && HM[r.c] && HM[r.c].t.includes('word') ? {c: r.c, s: {o: String(v).toLowerCase(), l: r.l || '', v: String(v)}} : null;
  }
  const m = hmPredict(q).find(x => hmSame(q, v, x.v));
  return m ? {c: m.c, s: Object.assign({v: String(v)}, m.s)} : null;
}
// every slot a hint line may use (tools/author.js checks lines against it): what each one is filled with
const HM_SLOTS = {a: 'the first number of the problem', b: 'the second number', v: 'the child\'s answer', x: 'a digit or number of the problem',
  y: 'another digit or number of the problem', n: 'a helper number (a column total, a count, a step, the hour)', d: 'a digit',
  place: 'a place name (ones, tens, hundreds, tenths)', sign: 'what the sign says (add, take away, times, divided by, plus, minus)',
  o: 'the word (or letter) the child chose', l: 'a letter or letters', w: 'a word of the problem', u: 'a unit', };
// a line with its slots filled from s; null when a slot it names has no value (the line then does not show)
function hmFill(t, s) {
  let bad = false;
  const out = String(t).replace(/\{([a-z]+)\}/g, (_, k) => {
    if (s[k] == null || s[k] === '') { bad = true; return ''; }
    return String(s[k]);
  });
  return bad ? null : out.charAt(0).toUpperCase() + out.slice(1); // a line that starts with the child's word starts with a capital
}
// would this filled line give the answer away? (its answer, as a word or number, in the line but nowhere in the question: a slot can
// happen to hold it, as the step 5 of "0, _, 10, 15" or "In the ones, 0 take away 5" when 100 − 95 is 5). Such a line is not shown.
const hmToks = t => String(t).split(/[^A-Za-z0-9.\/:$-]+/).map(x => x.replace(/[.:]+$/, '').toLowerCase()).filter(Boolean);
function hmLeaks(q, line) {
  const a = String(q.ans).toLowerCase();
  return hmToks(line).includes(a) && !hmToks(String(q.label) + ' ' + (q.say || '')).includes(a);
}
/* The round (50-round.js check(), the first miss): the line for a wrong answer v, as HTML for the top of the hint panel (the generic hint
   stays under it), or '' for none. It looks and is said like the KINDS2-D "why" sentences (49b-kinds2.js, class why), and gives way to
   one: a question whose wrong value has its own why sentence (G.why) shows that, as before. Only a code with a reviewed line (HINTW,
   built from the approved drafts) shows; never on a two-choice question (a guess there is always the other choice), never on a
   Challenge question (as the why), never in a check-in (check() does not ask), never with lessons off (TEACH.off: the app as it was).
   G.hm keeps the code shown (tools/smoke.js reads it). */
function hmHint(q, v) {
  if (q && q.lsx) return ''; // audit v195: a lesson mix-in (lsMix) has another question's label
  if (typeof HINTW == 'undefined' || !q || typeof G == 'undefined' || !G || (typeof TEACH != 'undefined' && TEACH.off) || twoWay(q)) return '';
  if (G.why && G.why.q === q || typeof mastTag == 'function' && mastTag(q) == 'ch') return '';
  const m = hmMatch(q, v), t = m && (LEARN_W1 && m.c == 'col' && lwRg() ? LW1.colHint : HINTW[m.c]); // LEARN-FIX-1: "regroup" from 3rd grade (the reviewed line says "a trade")
  if (!t) return '';
  // a word the child built or typed is said back only when it is kid-safe (20-words.js); otherwise the generic hint alone
  if (m.s.o != null && typeof ksBad == 'function' && ksBad(m.s.o, true)) return '';
  const line = hmFill(t, m.s);
  if (!line || hmLeaks(q, line)) return '';
  G.hm = m.c;
  // said as the why is: for Pre-K to 1st, or with "Read questions out loud" on, after the hint's own words (150 ms)
  if (gradeOf() <= 1 || S.voice) setTimeout(() => { if (G && G.q === q && G.tries == 1) say(line, null, null, 1); }, 250);
  return `<div class="why hm" data-hm="${esc(m.c)}">${ico('hint', 22)}<span>${esc(line)}</span></div>`;
}
/* ---------- HINT-01: the mistake hints the owner has reviewed (part hints) ----------
   BUILT by tools/build.py from docs/drafts/hints/<code>.md ("status: reviewed ..."): never edit by hand. A hint that is
   not reviewed is never here, so its mistake shows the generic hint (hmHint in 39m-mist.js). */
const HINTW = {
  "a180": "A right angle is {n} degrees, not a straight line.",
  "abc": "That letter comes before. Which letter comes after?",
  "addBot": "Same-size parts: the bottom number stays the same.",
  "addEq": "Multiply the top and bottom by the same number. Do not add.",
  "addUnl": "Make the bottom numbers the same first. Then work with the tops.",
  "aop": "To find the letter, undo the {sign}: do the opposite.",
  "apow": "The small raised number says how many times to use the base.",
  "area": "Perimeter goes all the way around. Add every side.",
  "bigden": "A bigger bottom number means smaller pieces. Compare the pieces.",
  "blend": "Say each sound slowly. Did you hear every letter?",
  "cat": "{x} + {y} = {n}. Only one digit fits in the {place}.",
  "clap": "Clap once for each syllable you say. Try it slowly.",
  "col": "In the {place}, {x} take away {y} needs a trade first.",
  "conv": "Smaller units need more of them. Multiply, do not add.",
  "count": "You counted {n} coins. Add what each coin is worth.",
  "dbl": "This word has a double letter. Look again.",
  "dfact": "Multiply back to check. Does {v} × {b} make {a}?",
  "diff": "How many more? Find the difference, not the total.",
  "dig": "Some letters go together to make one sound. Look again.",
  "digit": "The {d} is in the {place}. What is it worth there?",
  "divMul": "Look at the sign. We share, we do not multiply.",
  "dneg": "Taking away a negative is the same as adding.",
  "dpt": "Count the digits after the points. Where does the point go?",
  "dzero": "The first place after the point is tenths. The next is hundredths.",
  "ed": "It sounds like t or d, but the ending is spelled ed.",
  "el100": "An hour has {n} minutes, not a hundred. Count to the next hour first.",
  "esgen": "Check the little word: {o} does not go with this word.",
  "esno": "Look for the word no. It changes the meaning.",
  "esnum": "Los and las mean more than one. Add s or es too.",
  "esper": "{o} goes with {w}. Who is the sentence about?",
  "fact": "Check: is {v} really {a} groups of {b}? Count on once more.",
  "fdivx": "Dividing? Flip what you divide by, then multiply.",
  "first": "Listen to the very first sound again. Say it slowly.",
  "flip": "The shaded parts go on top. All the parts go below.",
  "fpart": "The bottom number counts all the parts, shaded or not.",
  "given": "{v} is in the problem already. Find the missing number.",
  "half": "Each side length is there twice. Add every side.",
  "hands": "The short hand shows the hour. The long hand shows minutes.",
  "hnext": "The short hand has not reached {n} yet. Look again.",
  "homo": "{o} sounds right, but it means something else. Look again.",
  "idist": "One number is below zero. Count to zero, then past it.",
  "impAdd": "Multiply the whole by the bottom, then add the top.",
  "impTop": "You multiplied. Now add the top number too.",
  "ineg": "Below zero, the number farther from zero is smaller.",
  "isign": "The size is right. Check the sign: plus or minus?",
  "keep": "You traded from the {place}. Now the {place} have one less.",
  "last": "Say it slowly. Listen to the very end.",
  "layer": "Count the cubes in one layer, then times the number of layers.",
  "lcmx": "That is a common multiple. Is there a smaller one?",
  "longer": "More digits does not mean bigger. Compare the tenths first.",
  "look": "{l} looks a lot like it. Look closely at its shape.",
  "lswap": "Check the order of the letters in {o}.",
  "mcarry": "{x} × {b} = {n}. Add what you carry to the next place.",
  "mean": "That is the total. Now share it equally among the numbers.",
  "mid": "Say it slowly. Listen to the middle sound.",
  "minute": "Count by fives to the last number, then count on.",
  "mixSwap": "How many wholes fit? That goes first. The leftover goes on top.",
  "mixTop": "After taking out the wholes, only the leftover parts stay on top.",
  "mulAdd": "{a} × {b} means {a} groups of {b}, not {a} + {b}.",
  "mulBot": "A whole number times parts: multiply the top only.",
  "nickel": "A dime is small, but it is worth more than a nickel.",
  "nocarry": "{x} + {y} = {n}. Carry one to the next place.",
  "ocat": "A number next to {x} means times {x}.",
  "oddPrime": "{o} is odd, but it has other factors. Look again.",
  "off1": "Touch each one as you count. Count each one just once.",
  "on1": "So close. Count again from {a}, one step for each of {b}.",
  "oneSide": "Divide both the top and bottom by the same number.",
  "op": "Look at the sign. It says {sign}.",
  "opst": "Read it again. Are things joining, or going away?",
  "order": "Times and divide come before plus and minus.",
  "part": "Multiplying by the tens digit? Write a zero in the ones first.",
  "perim": "Area counts the squares inside, not the sides around.",
  "pl2": "That word already means more than one. No s is needed.",
  "plS": "{w} changes to a new word for more than one.",
  "place": "Count the places again. The {d} is in the {place}.",
  "ples": "Only words ending in s, x, sh or ch add es.",
  "plone": "This word needs to show more than one.",
  "ply": "Look at the last letter. Ending in y? Change it to ies.",
  "point": "Line up the points of {a} and {b}, not the last digits.",
  "pvcat": "The parts share places. Each digit takes the place of a zero.",
  "pvzero": "Each place needs a digit. Put a zero in an empty place.",
  "pway": "Multiplying by ten makes a number bigger. Dividing makes it smaller.",
  "radd": "Ratios grow by multiplying, not by adding the same amount.",
  "remBig": "The leftover must be smaller than {b}. Can one more group fit?",
  "remLeft": "That is how many groups. The question asks what is left over.",
  "remUp": "The ones left over need one more too.",
  "rend": "It does not start at zero. Count the spaces from its start.",
  "rfirst": "{o} starts like {w}. Rhymes end the same.",
  "rflip": "Keep the order the question asks for: the first thing named goes first.",
  "rmax": "The range is the biggest take away the smallest.",
  "rplace": "We round to the {place} here. Find that place first.",
  "rup": "The next digit is {d}. That is not enough to round up.",
  "rvow": "Look at the vowel before the r. Which one is it?",
  "seqdir": "Do the numbers go up or down? Keep going the same way.",
  "seqone": "Each jump here is {n}, not one. Look at the pattern.",
  "shch": "Listen closely: is it sh, or ch?",
  "sideP": "Half the perimeter is one long side and one short side.",
  "silent": "The e at the end changes the vowel sound.",
  "size": "Is the question asking for the big end or the small end?",
  "small": "The open side faces the bigger number. Look again.",
  "step1": "That is the first step. Now finish the second step.",
  "swap": "Look at {v}. Which digit is the tens?",
  "team": "Vowels side by side make one sound. Look at the vowels.",
  "teen": "Listen again. A teen number is one ten and some ones.",
  "ten": "A full frame is ten. Count the ten first, then the rest.",
  "tensOnes": "That is the ones digit. Look for the tens digit.",
  "thalf": "A triangle is half a rectangle. Halve base times height.",
  "ticks": "Count the jumps between the marks, not the marks.",
  "tilde": "{v} needs a mark over one letter.",
  "topOnly": "Multiply the tops, and multiply the bottoms too.",
  "tot": "{b} is the total. What goes with {a} to make it?",
  "trunc": "The next digit is {d}. That is enough to round up.",
  "unshaded": "The top number counts the shaded parts.",
  "wstart": "Read all the way to the end of each word.",
  "xyswap": "Go across first, then up. The first number is across.",
  "zero0": "When a place has nothing to share, write a zero there.",
  "zeros": "Count the zeros in the problem, then in {v}.",
};
/* ---------- PERS-01: the Story themes picker (part hints; the words are PERSW, 39q-persw.js; the engine is 30p-pers.js) ----------
   Grown-ups shows a "Story themes" card (persCard) once the part is in, and only when the owner has reviewed at least one interest.
   Its button opens the picker (persPick): big picture buttons, written so a grown-up can hand the tablet to the child; a tap says
   the name and turns it on or off (up to PERS_MAX; saved at once in S.ints, per child); a sample sentence shows what a story
   problem will sound like. CSS in src/css/39p-pers.css (part hints). */
const PERS_MAX = 3;
// the reviewed interests, in the order of the read-through (sorted ids)
const persList = () => Object.keys(PERSW).sort();
const persPic = (id, size) => {
  const p = PERSW[id].pic || [];
  return p[0] && ART[p[0]] ? picArt(p[0], size) : `<span class="pp-emo" style="font-size:${size}">${esc(p[1] || '')}</span>`;
};
// the names of the child's picks ("Animals and Space"), or ''
function persNames() {
  const n = persOn().map(id => PERSW[id].name);
  return n.length < 2 ? n.join('') : n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1];
}
// a sample: the first pick's first joining sentence, with the child's name, a friend and small numbers (what a story will sound like)
function persSample() {
  const id = persOn()[0];
  if (!id) return '';
  const P = PERSW[id], t = P.things[0], line = [].concat((P.st || {}).join || [])[0];
  if (!line) return '';
  return persFill(line, [t[0], t[3] || '', t[1], t[2] || t[1]], {who: S.name || 'Sam', other: S.buddy || petN(), a: 4, b: 3});
}
// Grown-ups: fill the placeholder #gw-pers with the card (nothing when no interest is reviewed)
function persCard(el) {
  if (!el || !persList().length) return;
  const names = persNames();
  el.outerHTML = GW.card('gw-pers', 'skill-story', 'Story themes',
    `<p class="gw-p" id="pers-now">${names ? 'Story problems are about ' + esc(names) + '.' : 'Nothing picked: the usual story problems.'}</p>` +
    UI.btn(names ? 'Change themes' : 'Choose themes', {size: 'sm', icon: 'heart', id: 'pers-open'}),
    {sub: `Pick up to ${PERS_MAX} things ${esc(S.name || 'your child')} likes. Story problems use them. The math stays the same.`});
  $('#pers-open').onclick = () => persPick(() => NAV.gwBack()); // RC-2: Grown-ups only while the grown-up session is valid
}
// the picker screen; back: where Back and Done go
function persPick(back) {
  if (!Array.isArray(S.ints)) S.ints = [];
  const ids = persList(), on = id => S.ints.includes(id);
  NAV.gwK = 1; // RC-2: the grown-up's own screen: the session goes on (its time does not: NAV.GW_MS)
  const chips = ids.map(id => `<button class="btn pp-c${on(id) ? ' on' : ''}" data-int="${id}" aria-pressed="${on(id)}">` +
    `<span class="pp-pic">${persPic(id, '48px')}</span><b>${esc(PERSW[id].name)}</b>${ico('check-circle', 22, 'pp-ok')}</button>`).join('');
  view(`<div class="top tbar gx-mtop s-math">${UI.ibtn('back', 'Back', {size: 'sm', id: 'back'})}<div class="ttl gx-ttl"><span class="gx-tb">${ico('skill-story', 24)}</span><span>Story themes</span></div></div>
   <div class="scroll"><div class="pp-card">
    <h1 class="pp-h">What does ${esc(S.name || 'your child')} like?</h1>
    <p class="pp-sub">Pick up to ${PERS_MAX}. Story problems will be about them.</p>
    <div class="pp-grid" role="group" aria-label="Story themes">${chips}</div>
    <div class="pp-ex" id="pers-ex" aria-live="polite"></div>
    <div class="pp-btns">${UI.btn('Done', {kind: 'primary', icon: 'check', id: 'pers-done'})}</div>
   </div></div>`);
  NAV.bar('');
  const ex = () => {
    const s = persSample();
    $('#pers-ex').innerHTML = s ? `<span class="pp-exl">Like this:</span> <span class="pp-ext">${esc(s)}</span>` : `<span class="pp-ext">Nothing picked: the usual story problems.</span>`;
  };
  ex();
  $$('.pp-c').forEach(b => b.onclick = () => {
    const id = b.dataset.int;
    if (on(id)) S.ints = S.ints.filter(x => x !== id);
    else if (persOn().length >= PERS_MAX) { fb(`Up to ${PERS_MAX}. Tap one to take it off.`, 'warn'); SFX.wrong(); return; }
    else S.ints = S.ints.filter(x => PERSW[x]).concat(id); // an interest no longer offered is dropped when the list changes
    save();
    b.classList.toggle('on', on(id));
    b.setAttribute('aria-pressed', on(id));
    SFX.pop(on(id) ? 2 : 1);
    if (S.voice) say(PERSW[id].name, b);
    ex();
  });
  $('#back').onclick = back;
  $('#pers-done').onclick = back;
}
/* ---------- PERS-01: the interest themes the owner has reviewed (part hints) ----------
   BUILT by tools/build.py from docs/drafts/pers/<id>.md ("status: reviewed ..."): never edit by hand. An interest that
   is not reviewed is never here, so it is never offered and its story problems stay the default ones (30p-pers.js). */
const PERSW = {
  "animals": {"name":"Animals","pic":["horse","🐴"],"things":[["toy horses","toy horse","horse","🐴"],["toy cows","toy cow","cow","🐄"],["toy pigs","toy pig","pig","🐷"],["toy sheep","toy sheep","sheep","🐑"],["toy ducks","toy duck","duck","🦆"],["toy rabbits","toy rabbit","rabbit","🐰"]],"st":{"join":["{who} has {a things} on the toy farm. {other} brings {b} more. How many {pl} are on the farm now?","{who} puts {a things} in the barn and {b} more by the pond. How many {pl} in all?"],"sep":["{who} had {a things} in the barn. {who} gave {b} to {other}. How many {pl} are left in the barn?","There were {a things} in the toy pen. {b} went out the gate. How many are still in the pen?"],"chg":["{who} has {a things} on the toy farm. {other} brings some more. Now there are {c things}. How many {pl} did {other} bring?"],"chgS":["{who} had {c things} in the barn. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things} on the toy farm. {a} are big and the rest are small babies. How many small {pl} does {who} have?"],"cmpDm":["{who} has {x things} in the barn. {other} has {y things} in the field. How many more {pl} does {who} have than {other}?"],"cmpDf":["{who} has {x things} in the barn. {other} has {y things} in the field. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} on the toy farm. Then {other} brought {b} more. Now {who} has {c things}. How many {pl} did {who} have at the start?"],"startS":["{who} had some {pl} in the barn. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} were in the barn at the start?"],"cmpB":["{other} has {y things} on the toy farm. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} on the toy farm. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "cooking": {"name":"Cooking","pic":["cookie","🍪"],"things":[["cookies","cookie","cookie","🍪"],["cupcakes","cupcake","cake","🎂"],["bread rolls","bread roll","bread","🍞"],["mini pizzas","mini pizza","pizza","🍕"],["pies","pie","","🥧"]],"st":{"join":["{who} bakes {a things}. Then {other} bakes {b} more. How many {pl} are on the tray?","{who} made {a things} in the morning and {b} more after lunch. How many {pl} is that?"],"sep":["{who} baked {a things}. {who} gave {b} to {other}. How many {pl} are left?","There were {a things} on the cooling rack. {other} ate {b}. How many are still on the rack?"],"chg":["{who} has {a things} on the tray. {other} bakes some more. Now there are {c things} on the tray. How many {pl} did {other} bake?"],"chgS":["{who} baked {c things}. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} bakes {c things}. {a} are big and the rest are small. How many small {pl} did {who} bake?"],"cmpDm":["{who} baked {x things} and {other} baked {y things}. How many more {pl} did {who} bake than {other}?"],"cmpDf":["{who} baked {x things} and {other} baked {y things}. How many fewer {pl} did {other} bake than {who}?"],"start":["{who} baked some {pl}. Then {other} baked {b} more. Now there are {c things}. How many {pl} did {who} bake first?"],"startS":["{who} baked some {pl}. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} did {who} bake?"],"cmpB":["{other} baked {y things}. {who} baked {d} more than {other}. How many {pl} did {who} bake?"],"cmpS":["{who} baked {x things}. {other} baked {d} fewer than {who}. How many {pl} did {other} bake?"]}},
  "dinosaurs": {"name":"Dinosaurs","pic":["","🦕"],"things":[["toy dinosaurs","toy dinosaur","","🦕"],["dinosaur stickers","dinosaur sticker","","🦖"],["dinosaur eggs","dinosaur egg","egg","🥚"],["dinosaur bones","dinosaur bone","bone","🦴"],["dinosaur books","dinosaur book","book","📗"]],"st":{"join":["{who} digs up {a things} in the sandbox. {other} digs up {b} more. How many {pl} did they find?"],"sep":["{who} had {a things} in the sandbox. {who} gave {b} to {other}. How many {pl} are left?","There were {a things} in the dig pit. {other} took {b} home. How many are still in the pit?"],"chg":["{who} has {a things} in the sandbox. {other} hides some more there. Now there are {c things} in the sandbox. How many {pl} did {other} hide?"],"chgS":["{who} had {c things}. {who} gave some to {other} for the dino show. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things}. {a} are big and the rest are small, like baby dinosaurs. How many small {pl} does {who} have?"],"cmpDm":["{who} has {x things} at the dino dig. {other} has {y things}. How many more {pl} does {who} have than {other}?"],"cmpDf":["{who} has {x things} at the dino dig. {other} has {y things}. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} in the sandbox. Then {other} added {b} more. Now there are {c things}. How many {pl} were in the sandbox at the start?"],"startS":["{who} had some {pl}. {who} gave {b} to {other} for the dino show. Now {who} has {a things} left. How many {pl} did {who} have at the start?"],"cmpB":["{other} has {y things} for the dino show. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} for the dino show. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "music": {"name":"Music","pic":["drum","🥁"],"things":[["toy drums","toy drum","drum","🥁"],["bells","bell","bell","🔔"],["toy guitars","toy guitar","","🎸"],["toy trumpets","toy trumpet","","🎺"],["toy microphones","toy microphone","","🎤"]],"st":{"join":["{who} brings {a things} to music class. {other} brings {b} more. How many {pl} are in the class?","The band has {a things}. {who} gives the band {b} more. How many {pl} does the band have now?"],"sep":["{who} had {a things} for the band. {who} gave {b} to {other}. How many {pl} are left?","There were {a things} on the stage. {b} went back in the box. How many are still on the stage?"],"chg":["{who} has {a things} on the stage. {other} brings some more. Now there are {c things} on the stage. How many {pl} did {other} bring?"],"chgS":["{who} had {c things} in music class. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things} for the show. {a} are big and the rest are small. How many small {pl} does {who} have?"],"cmpDm":["In the band, {who} has {x things} and {other} has {y things}. How many more {pl} does {who} have than {other}?"],"cmpDf":["In the band, {who} has {x things} and {other} has {y things}. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} for the show. Then {other} brought {b} more. Now {who} has {c things}. How many {pl} did {who} have at the start?"],"startS":["{who} had some {pl} in music class. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} did {who} have at the start?"],"cmpB":["{other} has {y things} in the band. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} in the band. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "ocean": {"name":"Ocean","pic":["shell","🐚"],"things":[["seashells","seashell","shell","🐚"],["toy crabs","toy crab","crab","🦀"],["toy fish","toy fish","fish","🐟"],["toy turtles","toy turtle","turtle","🐢"],["toy whales","toy whale","","🐳"],["toy octopuses","toy octopus","","🐙"]],"st":{"join":["{who} finds {a things} on the beach. {other} finds {b} more. How many {pl} did they find?","{who} has {a things} in a bucket. {other} puts in {b} more. How many {pl} are in the bucket now?"],"sep":["{who} had {a things} at the beach. {who} gave {b} to {other}. How many {pl} are left?","There were {a things} on the sand. A wave took {b}. How many are still on the sand?"],"chg":["{who} has {a things} in a bucket. {other} puts in some more. Now there are {c things} in the bucket. How many {pl} did {other} put in?"],"chgS":["{who} had {c things} at the beach. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things} from the beach. {a} are big and the rest are small. How many small {pl} does {who} have?"],"cmpDm":["At the beach, {who} has {x things} and {other} has {y things}. How many more {pl} does {who} have than {other}?"],"cmpDf":["At the beach, {who} has {x things} and {other} has {y things}. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} in a bucket. Then {other} put in {b} more. Now there are {c things}. How many {pl} were in the bucket at the start?"],"startS":["{who} had some {pl} at the beach. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} did {who} have at the start?"],"cmpB":["{other} has {y things} from the beach. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} from the beach. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "space": {"name":"Space","pic":["rocket","🚀"],"things":[["toy rockets","toy rocket","rocket","🚀"],["star stickers","star sticker","star","⭐"],["moon stickers","moon sticker","moon","🌙"],["toy robots","toy robot","","🤖"],["toy spaceships","toy spaceship","","🛸"]],"st":{"join":["{who} has {a things} at space camp. {other} gives {who} {b} more. How many {pl} does {who} have now?","{who} lines up {a things} for a trip to the moon. {other} adds {b} more. How many {pl} are lined up?"],"sep":["{who} had {a things} at space camp. {who} gave {b} to {other}. How many {pl} are left?","There were {a things} on the space station table. {b} floated away. How many are still on the table?"],"chg":["{who} has {a things} in the rocket box. {other} adds some more. Now there are {c things} in the box. How many {pl} did {other} add?"],"chgS":["{who} had {c things} on the space station. {who} sent some to {other} on the moon. Now {who} has {a things}. How many {pl} did {who} send?"],"part":["{who} has {c things} at space camp. {a} are big and the rest are small. How many small {pl} does {who} have?"],"cmpDm":["{who} has {x things} on the space station. {other} has {y things} on the moon. How many more {pl} does {who} have than {other}?"],"cmpDf":["{who} has {x things} on the space station. {other} has {y things} on the moon. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} at space camp. Then {other} gave {who} {b} more. Now {who} has {c things}. How many {pl} did {who} have at the start?"],"startS":["{who} had some {pl} on the space station. {who} sent {b} to {other}. Now {who} has {a things} left. How many {pl} did {who} have at the start?"],"cmpB":["{other} has {y things} at space camp. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} at space camp. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "sports": {"name":"Sports","pic":["ball","⚽"],"things":[["soccer balls","soccer ball","ball","⚽"],["basketballs","basketball","","🏀"],["tennis balls","tennis ball","","🎾"],["trophies","trophy","","🏆"],["team flags","team flag","flag","🚩"],["team caps","team cap","cap",""]],"st":{"join":["{who} packs {a things} for practice. {other} packs {b} more. How many {pl} are in the bags?","At the game, {who} lines up {a things} and {other} lines up {b} more. How many {pl} in all?"],"sep":["{who} had {a things} at practice. {who} gave {b} to {other}. How many {pl} does {who} have left?","There were {a things} on the bench. {b} fell off. How many are still on the bench?"],"chg":["{who} has {a things} in the team bag. {other} puts in some more. Now there are {c things}. How many {pl} did {other} put in?"],"chgS":["{who} had {c things} at the game. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things} for the team. {a} are big and the rest are small, for the little kids. How many small {pl} are there?"],"cmpDm":["After the game, {who} has {x things} and {other} has {y things}. How many more {pl} does {who} have than {other}?"],"cmpDf":["After the game, {who} has {x things} and {other} has {y things}. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} at practice. Then {other} brought {b} more. Now {who} has {c things}. How many {pl} did {who} have at the start?"],"startS":["{who} had some {pl} in the team bag. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} were in the bag at the start?"],"cmpB":["On the field, {other} has {y things}. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["On the field, {who} has {x things}. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
  "vehicles": {"name":"Vehicles","pic":["car","🚗"],"things":[["toy cars","toy car","car","🚗"],["toy trucks","toy truck","truck","🚚"],["toy buses","toy bus","bus","🚌"],["toy trains","toy train","train","🚂"],["toy boats","toy boat","boat","⛵"],["toy planes","toy plane","plane","✈"]],"st":{"join":["{who} parks {a things} on the play mat. {other} parks {b} more. How many {pl} are on the mat?","{who} has {a things}. {other} gives {who} {b} more for the race. How many {pl} does {who} have now?"],"sep":["{who} had {a things} on the play mat. {who} gave {b} to {other}. How many {pl} are left on the mat?","There were {a things} on the toy bridge. {b} fell off. How many are still on the bridge?"],"chg":["{who} has {a things} in the toy garage. {other} brings in some more. Now there are {c things} in the garage. How many {pl} did {other} bring in?"],"chgS":["{who} had {c things} in the toy box. {who} gave some to {other}. Now {who} has {a things}. How many {pl} did {who} give away?"],"part":["{who} has {c things} on the play mat. {a} are big and the rest are small. How many small {pl} does {who} have?"],"cmpDm":["{who} has {x things} in the race. {other} has {y things} in the race. How many more {pl} does {who} have than {other}?"],"cmpDf":["{who} has {x things} in the race. {other} has {y things} in the race. How many fewer {pl} does {other} have than {who}?"],"start":["{who} had some {pl} in the toy garage. Then {other} brought {b} more. Now there are {c things}. How many {pl} were in the garage at the start?"],"startS":["{who} had some {pl} on the shelf. {who} gave {b} to {other}. Now {who} has {a things} left. How many {pl} did {who} have at the start?"],"cmpB":["{other} has {y things} at the toy show. {who} has {d} more than {other}. How many {pl} does {who} have?"],"cmpS":["{who} has {x things} at the toy show. {other} has {d} fewer than {who}. How many {pl} does {other} have?"]}},
};
/* ---------- ASK-01: "Ask the pet", a short menu of questions a child can ask the pet (part hints) ----------
   Owner rules (2026-11-18): no AI on the tablet. Every question and every answer is a sentence written at authoring time and approved
   by the owner (docs/drafts/ask/<id>.md, tools/author.js --ask-draft / --ask-approve); the tablet only picks the approved answer
   that fits the moment and fills its {slots} from the child's real state (the next stop of the map, the game-time bank, the hint of
   the last mistake, the lesson's idea line). No free text, no typing, no speech input.
     ASK_Q          the questions in menu order: what each answer variant means and the slots it may use (tools/author.js reads it)
     askState(id)   which variant fits now and its slot values, or null when the question does not fit now (it is then not on the menu)
     askItems()     the menu: the reviewed questions (ASKW, built from the approved drafts) that fit now, each with its filled answer
     askOpen(btn)   the sheet: the pet, "Hear the questions again", the answer bubble, one 48 px button per question with its own
                    32 px icon (a tap says the question, then shows and says the answer), Close; the pet reads the menu aloud (askRead)
   The gate: ASKW holds reviewed questions only (tools/build.py), and ASK_ON (39t-askon.js, index.html) counts them, so with none
   reviewed Home and the map draw no Ask button (askBtn in 46-home.js). Nothing here is saved, and nothing changes a score, a star or
   game time. Ask is not offered inside a round: an answer can never land beside a Practice question. The "why" answer still never
   holds the answer of the question it is about, nor of a question left open (askLeak), since a missed question comes back in review.
   CSS: src/css/39r-ask.css (part hints, tokens only). */
const ASK_Q = [
  {id: 'next', icon: 'pin', q: [], v: {
    lesson: {slots: ['stop', 'world'], about: 'the next stop on the map is {stop} (in the world {world}); its lesson with the pet comes first ("Learn with <pet>" stop in front of it)', ex: {stop: 'Make Ten', world: 'Shape Garden'}},
    stop: {slots: ['stop', 'world'], about: 'the next stop to play on the map is {stop}, in the world {world}', ex: {stop: 'Take Away', world: 'Number Meadow'}},
    done: {slots: ['subject'], about: 'every stop on this map ({subject}) is done', ex: {subject: 'Math'}}}},
  {id: 'how', icon: 'hint', q: ['stop'], v: {
    idea: {slots: ['idea', 'stop'], about: 'the lesson of the current stop {stop} has this idea line (one sentence, already approved): {idea}. The answer says the idea, then may point to the lesson', ex: {idea: 'Two parts make ten.', stop: 'Make Ten'}}}},
  {id: 'why', icon: 'question', q: [], v: {
    tip: {slots: ['hint'], about: 'the child got a Practice question wrong; {hint} is the approved hint for that mistake (or the question\'s usual hint), one or two sentences', ex: {hint: 'Line up the ones. Then add the tens.'}},
    look: {slots: [], about: 'the child got a Practice question wrong, but there is no hint that can be said without giving its answer away', ex: {}}}},
  {id: 'time', icon: 'clock', q: [], v: {
    ok: {slots: ['time'], about: 'the child has {time} of game time to spend now', ex: {time: '4 and a half minutes'}},
    empty: {slots: [], about: 'the child has no game time saved yet', ex: {}},
    learn: {slots: ['more'], about: 'a grown-up set a rule: learn {more} more today before the Game Room opens', ex: {more: '6 minutes'}},
    max: {slots: ['max'], about: 'today\'s game time is used up (the daily limit is {max}); more tomorrow', ex: {max: '30 minutes'}},
    paused: {slots: [], about: 'a grown-up has paused game time', ex: {}}}},
  {id: 'earn', icon: 'ticket', q: [], v: {
    lesson: {slots: ['min'], about: 'how to earn game time: passing a lesson with the pet pays {min}; finishing learning rounds earns time too', ex: {min: '5 minutes'}},
    round: {slots: [], about: 'how to earn game time: finishing learning rounds (lessons with the pet are off, or a grown-up set them to pay nothing)', ex: {}}}},
  {id: 'grow', icon: 'star', q: [], v: {
    egg: {slots: ['stars'], about: 'the pet is still an egg; {stars} until it hatches (stars come from learning)', ex: {stars: '12 more stars'}},
    grow: {slots: ['stars'], about: 'the pet grows to its next stage in {stars} (stars come from learning)', ex: {stars: '40 more stars'}},
    big: {slots: [], about: 'the pet is fully grown (a super pet)', ex: {}}}},
  {id: 'feel', icon: 'heart', q: [], v: {
    hungry: {slots: [], about: 'the pet is hungry (Pet Care: feed it)', ex: {}},
    messy: {slots: [], about: 'the pet needs a bath (Pet Care: wash it)', ex: {}},
    bored: {slots: [], about: 'the pet wants to play (Pet Care: play with it)', ex: {}},
    happy: {slots: [], about: 'the pet is happy and cared for', ex: {}}}},
  {id: 'stuck', icon: 'help', q: [], v: {
    help: {slots: [], about: 'what to do when a question is too hard: tap Help (in a round) for a hint, go slowly, ask a grown-up, try an easier stop; mistakes help us learn', ex: {}}}},
];
const ASK_AGES = ['little', 'kid', 'teen'];
/* ASK-READ (2026-11-19, the owner: "if a first grader does not know how to read well how will they answer those questions?"): the menu is
   audio-first. Each question has its own icon (ASK_Q icon, 32 px, no two alike: next a map pin, how a light bulb, why a question
   mark, time a clock, earn a ticket (game time, as on the lesson's end card), grow a star, feel a heart, stuck the help ring). The
   sheet's own words (the owner reads them in docs/drafts/ASK-READ.md, tools/author.js --ask-read reads them from here):
     intro   said before the questions when the pet reads the menu
     again   the button at the top of the sheet that reads the menu again (speaker icon, 48 px) */
const ASK_SHEET = {intro: 'You can ask me:', again: 'Hear the questions again'};
/* The little pet (Pre-K to 2nd grade) offers at most 5 questions, so the whole menu is heard in a few seconds. Left out for little
   children: "How do I do {stop}?" (the stop's lesson says its idea itself), "How do I get more game time?" (the game time they have
   is what matters; earning is the grown-up's rule) and "What if it is too hard?" (a round's Help button does that in the moment). */
const ASK_LITTLE = ['next', 'why', 'time', 'grow', 'feel'];
const ASK_MAX = {little: 5, kid: 10, teen: 10};
// the pet's age for the child's grade: the same rule as lsAge (52c-scripts.js, part teach; tools/test.js checks they agree)
const askAge = (g = gradeOf()) => g <= 2 ? 'little' : g <= 4 ? 'kid' : 'teen';
const askPl = (n, w) => n + ' ' + w + (n == 1 ? '' : 's');
// seconds as the pet says them: "4 minutes", "1 and a half minutes", "half a minute", "less than half a minute"
function askMins(sec) {
  sec = Math.max(0, Math.floor(sec));
  const m = Math.floor(sec / 60), half = sec % 60 >= 30;
  if (!m) return half ? 'half a minute' : 'less than half a minute';
  return half ? m + ' and a half minutes' : askPl(m, 'minute');
}
// the map the child means: the one on screen, else the last one opened this session (MAPP, 46-home.js), else Math
const askMap = () => (typeof MAPP == 'string' && NODES[MAPP] ? MAPP : 'math');
// the question's usual hint as plain words, without drawing or saying anything ('' when it has none in words)
function askGenHint(q) {
  const h = q && q.hint;
  if (!h) return '';
  const strip = t => String(t || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  // the words of a drawn hint are its last caption (<div>...</div>): the rods, dots and signs before it say nothing without the picture
  const cap = x => { const m = [...String(x).matchAll(/<div>([^<]*)<\/div>/g)]; return m.length ? m[m.length - 1][1] : x; };
  let t = '';
  if (h.k == 'text' || h.k == 'say') t = h.s;
  else if (h.k == 'html') t = h.w || cap(h.html);
  else if (h.k == 'steps') t = h.w || (h.steps && h.steps[0] && h.steps[0].say) || '';
  else if (h.k == 'pairs' || h.k == 'emoji' || h.k == 'blocks') t = cap(hintHTML(q)); // these three only draw: no sound, no DOM
  t = strip(t).replace(/\p{Extended_Pictographic}|\uFE0F/gu, '').replace(/\s+/g, ' ').trim();
  // a long one (a table of units) is cut after the sentence that passes 160 characters
  if (t.length > 160) t = (t.match(/^.{0,160}?[.?!](?=\s|$)/) || [''])[0];
  // words only: a bare number or sign under a picture ("3 went away") says nothing on its own
  return /[A-Za-z]{3}/.test(t) ? t : '';
}
// the number words a line may say an answer with ("Count with me. one.")
const ASK_NUMW = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
/* Would this line give away the answer of question q? Stricter than the round's hmLeaks: the question may come back in review, and
   by then the child has neither heard nor seen it, so any part of its answer (a number, its number word, a word, a letter) in the
   line counts, even when the question's own words held it. */
function askLeak(q, line) {
  if (!q || q.ans == null || !line) return false;
  const t0 = typeof hmToks == 'function' ? hmToks(line) : String(line).toLowerCase().split(/[^a-z0-9.]+/);
  const toks = t0.concat(t0.map(x => x.replace(/^-/, ''))); // "-20" holds the answer 20 too
  const parts = String(q.ans).toLowerCase().split('|').map(x => x.trim().replace(/^\+/, '')).filter(x => x && !['yes', 'no'].includes(x));
  return parts.some(a => toks.includes(a) || /^\d+$/.test(a) && toks.includes(ASK_NUMW[+a]) || a.length > 2 && /[a-z]/.test(a) && String(line).toLowerCase().includes(a));
}
// the hint for the last mistake: its approved HINT-01 line when it has one (as hmHint picks it), else the question's usual hint
function askTip(lm) {
  const q = lm.q, v = lm.v, open = typeof G != 'undefined' && G && G.q;
  const ok = t => t && !askLeak(q, t) && !(open && open !== q && askLeak(open, t)) && !(typeof ksBad == 'function' && ksBad(t, true));
  try {
    const own = !q.lsx && !TEACH.off && !twoWay(q) && !(typeof mastTag == 'function' && mastTag(q) == 'ch');
    const m = own && typeof hmMatch == 'function' ? hmMatch(q, v) : null, w = m && HINTW[m.c];
    const line = w && !(m.s.o != null && ksBad(m.s.o, true)) ? hmFill(w, m.s) : null;
    if (ok(line)) return line;
  } catch (e) {}
  const g = askGenHint(q);
  return ok(g) ? g : '';
}
/* Which answer fits now: {v, s} (the variant and its slot values), or null when the question does not fit now. o.p: the map. */
function askState(id, o = {}) {
  const p = o.p || askMap(), N = NODES[p];
  if (id == 'next' || id == 'how') {
    const i = curNode(p), n = N[i], w = PATHS[p].worlds[n.wi];
    if (id == 'next') {
      if (passed(p, i)) return PLAY.locked() ? null : {v: 'done', s: {subject: placeName(p)}}; // the Play sample done: no "all done"
      return {v: lsGate(p, i) ? 'lesson' : 'stop', s: {stop: n.t, world: w.n}};
    }
    // the lesson's idea line (its parts loaded: askOpen asks for them); only a stop with a lesson for this child (lsStopAt)
    const L = typeof LESSONS != 'undefined' && lsStopAt(p, i) && !passed(p, i) ? LESSONS[nid(n)] : null;
    return L && typeof L.idea == 'string' && L.idea && !/[{}]/.test(L.idea) ? {v: 'idea', s: {stop: n.t, idea: L.idea}} : null;
  }
  if (id == 'why') {
    const lm = typeof ASK_LM != 'undefined' ? ASK_LM : null;
    if (!lm || lm.k !== SKEY || !lm.q) return null; // no mistake yet this session (or it was another child's)
    const t = askTip(lm);
    return t ? {v: 'tip', s: {hint: t}} : {v: 'look', s: {}};
  }
  if (id == 'time') {
    const t = ptState();
    if (t.why == 'paused') return {v: 'paused', s: {}};
    if (t.why == 'learn') return {v: 'learn', s: {more: askMins(t.more)}};
    if (t.why == 'max') return {v: 'max', s: {max: askPl(t.max, 'minute')}};
    if (t.why == 'empty' || t.left <= 0) return {v: 'empty', s: {}};
    return {v: 'ok', s: {time: askMins(t.left)}};
  }
  if (id == 'earn') {
    const m = lsPayCfg().ls1; // earning goes on while game time is paused (ptEarn): only spending stops
    return !TEACH.off && m > 0 ? {v: 'lesson', s: {min: askPl(m, 'minute')}} : {v: 'round', s: {}};
  }
  if (id == 'grow') {
    const st = stage(), nx = GROW[st + 1];
    if (nx == null) return {v: 'big', s: {}};
    const k = nx - S.stars;
    return {v: st == 0 ? 'egg' : 'grow', s: {stars: k + ' more star' + (k == 1 ? '' : 's')}};
  }
  if (id == 'feel') {
    const c = careTick();
    return {v: c.food < 30 ? 'hungry' : c.clean < 30 ? 'messy' : c.fun < 30 ? 'bored' : 'happy', s: {}};
  }
  if (id == 'stuck') return {v: 'help', s: {}};
  return null;
}
// a line with its slots filled ({name} the child, {pet} the pet, and the variant's own); null when a slot has no value
function askFill(t, s) {
  let bad = false;
  const all = Object.assign({name: S.name, pet: petN()}, s);
  const out = String(t).replace(/\{([a-z]+)\}/g, (_, k) => {
    if (all[k] == null || all[k] === '') { bad = true; return ''; }
    return String(all[k]);
  });
  const r = out.replace(/\s+/g, ' ').trim();
  return bad ? null : r.charAt(0).toUpperCase() + r.slice(1); // a line that starts with a slot starts with a capital
}
/* The menu now: [{id, icon, q (the question, filled), a (the answer, filled), v}] for every reviewed question that fits now.
   o.age: the pet's age (default the child's), o.p: the map. */
function askItems(o = {}) {
  const age = o.age || askAge(), out = [];
  for (const Q of ASK_Q) {
    const W = typeof ASKW != 'undefined' && ASKW[Q.id];
    if (!W || age == 'little' && !ASK_LITTLE.includes(Q.id)) continue;
    let st = null;
    try { st = askState(Q.id, o); } catch (e) { st = null; }
    if (!st) continue;
    const ls = [].concat(((W.a || {})[age] || {})[st.v] || []);
    if (!ls.length) continue;
    const q = askFill(W.q, st.s), a = askFill(ls.join(' '), st.s); // one or two lines, said one after the other
    if (q && a) out.push({id: Q.id, icon: Q.icon, q, a, v: st.v});
  }
  return out.slice(0, ASK_MAX[age] || 10);
}
// the lesson parts the "how" question needs (the idea line of the current stop's lesson), as the map's lesson stop loads them
const askParts = p => { const i = curNode(p); return !TEACH.off && lsStopAt(p, i) ? lsParts(p, i) : []; };
/* ASK-READ: the pet reads the menu aloud: ASK_SHEET.intro, then each question in the order shown, its button lit (.ak-now) while it
   is said. Each line goes through say() queued (q), so it waits for whatever the pet is already saying (a cheer is never cut off),
   in the tablet's voice at the child's voice settings; the next line starts once the voice is quiet (speakBusy, at least ASKR.MIN ms
   a line, at most ASKR.CAP). A tap or a key anywhere on the sheet stops it at once (askHush: the voice, the queue, the light).
   Read on its own when the sheet opens for the little and older kid pets when the child's prompts are read aloud (the voice setting
   "Read questions out loud", or Pre-K to 1st grade, as LS.voice); the teen-like pet reads it on "Hear the questions again". */
const ASKR = {gen: 0, on: false, el: null, MIN: 450, CAP: 9000};
const askReadOn = (age = askAge()) => age != 'teen' && (!!S.voice || gradeCfg().auto != 'tap');
const askReadLines = items => [ASK_SHEET.intro].concat(items.map(x => x.q));
function askHush() {
  if (!ASKR.on) return false;
  ASKR.on = false;
  ASKR.gen++;
  hush();
  if (ASKR.el) for (const b of ASKR.el.querySelectorAll('.ak-q')) b.classList.remove('ak-now');
  return true;
}
// el: the sheet; items: the menu as shown; btn: the Hear button when the child asked (it shows "no voice here" when nothing can speak)
function askRead(el, items, btn) {
  askHush();
  if (!canSpeak()) { if (btn) noVoice(btn); return false; }
  const g = ++ASKR.gen, bs = [...el.querySelectorAll('.ak-q')], lines = askReadLines(items);
  ASKR.on = true;
  ASKR.el = el;
  let i = 0;
  const step = () => {
    if (g !== ASKR.gen) return;
    bs.forEach(b => b.classList.remove('ak-now'));
    if (i >= lines.length || !el.isConnected) { ASKR.on = false; return; }
    const b = i ? bs.find(x => x.dataset.ask == items[i - 1].id) : null;
    if (b) { b.classList.add('ak-now'); if (b.scrollIntoView) b.scrollIntoView({block: 'nearest'}); }
    say(lines[i++], null, null, 1);
    const t0 = Date.now(), w = () => {
      if (g !== ASKR.gen) return;
      const d = Date.now() - t0;
      if (d < ASKR.MIN || d < ASKR.CAP && speakBusy()) return setTimeout(w, 150);
      step();
    };
    setTimeout(w, 150);
  };
  step();
  return true;
}
// a question tapped: the reading stops, the pet says the question (so a mistap is heard), then its answer, shown in the bubble
function askTap(el, items, b) {
  askHush();
  const x = items.find(y => y.id == b.dataset.ask);
  if (!x) return;
  for (const c of el.querySelectorAll('.ak-q')) c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
  const ans = el.querySelector('#ak-a');
  if (ans) { ans.textContent = x.a; ans.dataset.ask = x.id; }
  SFX.pop();
  anim(el.querySelector('#ak-pet'), 'jump');
  say(x.q); // the tablet's voice, as the pet's other lines on Home (no recording)
  say(x.a, null, null, 1);
}
/* The sheet. from: the Ask button that opened it (the sheet opens only while it is still on screen). */
async function askOpen(from) {
  const p = askMap();
  if (askParts(p).length) await partsLoad(askParts(p)).catch(() => null);
  if (from && !from.isConnected) return; // the child went elsewhere while a lesson part loaded
  const items = askItems({p});
  if (!items.length) return;
  const pn = esc(petN());
  const s = UI.sheet(`<div class="ak">
    <div class="ak-top"><span class="ak-pet ${petAura()}" id="ak-pet" aria-hidden="true">${petHTML()}</span><h2>Ask ${pn}</h2>
      ${UI.ibtn('close', 'Close', {size: 'sm', id: 'ak-done', cls: 'ak-x'})}</div>
    <div class="ak-tools">${UI.btn(ASK_SHEET.again, {size: 'sm', icon: 'speak', id: 'ak-hear', cls: 'ak-hear'})}</div>
    <p class="ak-bub" id="ak-a" role="status" aria-live="polite">Pick a question.</p>
    <div class="ak-qs">${items.map(x => `<button class="btn soft ak-q" data-ask="${x.id}" aria-pressed="false">${ico(x.icon, 32)}<span>${esc(x.q)}</span></button>`).join('')}</div></div>`,
  {onClose: askHush});
  const el = s.el, bg = el.parentNode;
  // a tap or a key anywhere on the sheet (or its backdrop) stops the reading before the tap does anything else
  bg.addEventListener('pointerdown', askHush, true);
  bg.addEventListener('keydown', askHush, true);
  el.querySelectorAll('.ak-q').forEach(b => b.onclick = () => askTap(el, items, b));
  el.querySelector('#ak-hear').onclick = e => askRead(el, items, e.currentTarget);
  el.querySelector('#ak-done').onclick = () => s.close();
  if (askReadOn()) askRead(el, items);
  return s;
}
/* ---------- ASK-01: the "Ask the pet" questions and answers the owner has reviewed (part hints) ----------
   BUILT by tools/build.py from docs/drafts/ask/<id>.md ("status: reviewed ..."): never edit by hand. A question that is
   not reviewed is never here, so it is never on the menu (39r-ask.js). */
const ASKW = {
  "earn": {"q":"How do I get more game time?","a":{"little":{"lesson":["Pass a new lesson with me to earn {min}!","Finishing rounds earns time too."],"round":["Finish learning rounds to earn game time!","Perfect rounds earn a bit more."]},"kid":{"lesson":["Pass a new lesson with me and you earn {min}.","Rounds, new stops and bosses earn time too."],"round":["Finish learning rounds to fill your bank.","New stops, perfect scores and bosses add extra."]},"teen":{"lesson":["A new lesson passed with me pays {min}.","Rounds, new stops, bosses and Brain Teasers add more."],"round":["Learning rounds fill the bank.","New stops, perfect scores, bosses and Brain Teasers pay extra."]}}},
  "feel": {"q":"How are you feeling?","a":{"little":{"hungry":["My tummy is rumbling!","Can we visit Pet Care for a snack?"],"messy":["I feel a bit muddy!","Can we visit Pet Care for a bath?"],"bored":["I want to play!","Can we visit Pet Care and play?"],"happy":["I feel happy, {name}!","I like learning with you."]},"kid":{"hungry":["Honestly? Hungry.","A snack in Pet Care would be great."],"messy":["A little messy, to be honest.","A bath in Pet Care would help."],"bored":["A bit bored.","Want to play with me in Pet Care?"],"happy":["Pretty great, {name}.","Learning with you is fun."]},"teen":{"hungry":["Hungry, honestly.","Pet Care has food, if you have a minute."],"messy":["Could use a bath.","Pet Care, when you get a chance."],"bored":["A bit restless.","A quick game in Pet Care would help."],"happy":["Good. Things are going well.","Thanks for asking, {name}."]}}},
  "grow": {"q":"When will you grow?","a":{"little":{"egg":["I'm still in my egg!","{stars} and I hatch!"],"grow":["{stars} and I grow bigger!","Stars come from learning."],"big":["I'm all grown up, {name}!","Thanks for taking care of me."]},"kid":{"egg":["I'm still in my egg.","Get {stars} and I hatch. Learning earns stars."],"grow":["I grow again after {stars}.","Every learning round earns some."],"big":["I'm fully grown now.","Thanks for all the stars, {name}."]},"teen":{"egg":["Still in the egg.","{stars} and I hatch."],"grow":["{stars} until my next stage.","Learning rounds earn them."],"big":["Fully grown.","Thanks for sticking with me, {name}."]}}},
  "how": {"q":"How do I do {stop}?","a":{"little":{"idea":["Here is the big idea: {idea}","Let's learn it together!"]},"kid":{"idea":["Here's the main idea: {idea}","The lesson shows it step by step."]},"teen":{"idea":["The key idea: {idea}","The lesson walks through it if you want it."]}}},
  "next": {"q":"What should I do next?","a":{"little":{"lesson":["Next is {stop}.","Let's learn it together first!"],"stop":["Let's play {stop} next!","It's right next to me on the map."],"done":["You did every {subject} stop, {name}!","Let's pick another map."]},"kid":{"lesson":["Next up is {stop}, in {world}.","We do its lesson together first, then you practice."],"stop":["Next up is {stop}, in {world}.","It's the stop right next to me on the map."],"done":["Every {subject} stop is done. Nice work, {name}.","Pick another map to keep going."]},"teen":{"lesson":["Next is {stop}, in {world}.","We start with its lesson, then the practice opens."],"stop":["Next is {stop}, in {world}.","It's the stop next to me on the map."],"done":["Every {subject} stop is done.","Another map has more for you."]}}},
  "stuck": {"q":"What if it is too hard?","a":{"little":{"help":["Tap Help to see a hint.","Mistakes help us learn. Let's go slow!"]},"kid":{"help":["Tap Help for a hint, and take it slow.","You can ask a grown-up, or try an easier stop."]},"teen":{"help":["Tap Help and work through the hint.","Slow down, ask a grown-up, or go back a stop. Mistakes are how you learn."]}}},
  "time": {"q":"How much game time do I have?","a":{"little":{"ok":["You have {time} of game time!","Tap Games to play."],"empty":["No game time yet.","Let's learn and earn some!"],"learn":["Let's learn for {more} more first.","Then the games open!"],"max":["You played all {max} for today!","More game time tomorrow."],"paused":["A grown-up paused game time.","Let's learn together for now!"]},"kid":{"ok":["You've got {time} of game time.","Spend it now or save it for later."],"empty":["Your game time bank is empty right now.","Finish a learning round and it fills up."],"learn":["Learn for {more} more first.","Then the Game Room opens."],"max":["You've used today's {max} of game time.","It opens again tomorrow."],"paused":["A grown-up has paused game time.","They can turn it back on."]},"teen":{"ok":["You have {time} in the bank.","Your call when to use it."],"empty":["Nothing in the bank yet.","A learning round or a lesson earns some."],"learn":["The rule today: {more} more of learning first.","Then the Game Room opens."],"max":["You've hit today's limit of {max}.","It resets tomorrow."],"paused":["Game time is paused by a grown-up.","Ask them if you want it back on."]}}},
  "why": {"q":"Why did I get that wrong?","a":{"little":{"tip":["Mistakes help us learn!","Here is a tip: {hint}"],"look":["Mistakes help us learn!","Next time, tap Help. We'll look together."]},"kid":{"tip":["Good question to ask.","Here's a tip for that question: {hint}"],"look":["Good question to ask.","Next time, tap Help and we'll look at the hint."]},"teen":{"tip":["Fair question.","Here's what to check next time: {hint}"],"look":["Fair question.","Next time, tap Help and work through the hint."]}}},
};
/* ---------- LESSON-STAGE (owner, 2026-11-23): the boss round on a stage (part hints, which every Practice round loads) ----------
   renderQ (50-round.js) calls bossStage() on a boss question once this part is in, and the part calls it itself when it lands while
   a boss question is showing. At the top of the prompt card: a window onto the stop's world (the map's scene, SCN.band in
   43-scenes.js), the boss standing big on it and the pet facing it. The top bar's boss (#bossE) moves into the window, so the hit
   (a flinch with the zap burst), the knock-out and the giggle on a miss all play on the big one, and the pet (#runner) jumps on a
   hit and wobbles on a miss (check() already does both); the hearts and the life bar stay in the top bar. Decoration only
   (aria-hidden): the hearts' label says the same as before. Nothing new is said or written. */
function bossStage() {
  const qa = $('.qarea'), b = $('#bossE');
  if (typeof G == 'undefined' || !G || !G.boss || !qa || !b || qa.querySelector('.bstage')) return;
  const n = G.path && NODES[G.path] && NODES[G.path][G.node], w = n && PATHS[G.path].worlds[n.wi];
  const W = Math.max(240, Math.round(qa.clientWidth) || 320);
  const sc = w && typeof SCN != 'undefined' && SCN.theme(w) ? SCN.band(w, W, -20, 240, {stops: [], trail: [], pet: null}) : '';
  qa.insertAdjacentHTML('afterbegin', `<div class="bstage" aria-hidden="true">${sc}<div class="runner bs-pet" id="runner">${petHTML()}</div><div class="bs-boss"></div></div>`);
  qa.querySelector('.bs-boss').appendChild(b);
  if (typeof fit == 'function') fit();
}
if (typeof G != 'undefined' && G && G.boss) try { bossStage(); } catch (e) { /* no screen yet */ }
/* ---------- RELB-PET (review fix 7): the child's pet in the Practice card (part hints, which every Practice round loads) ----------
   A Practice question's card (.qarea) had half of it empty, while a lesson shows the pet on its world. fit() (50-round.js) calls
   qpFit() after every fit: it puts the pet (petRigHTML, as the lessons draw it, no new words) on a small mound in the colours of the
   round's world (SCN.theme(w).g, the map's ground) in a bottom corner of the card: the left one, else the right one, else none, so it
   never covers the question, its picture, Hear it, Help or the hint (checked against what the card holds), and none when the card
   scrolls. Not in a boss round (its stage has the pet: 39u-stage.js), a lesson (.ls-play), a Brain Teaser, or for an older child who
   turned the pet off (petShown). petAn (50-round.js) calls qpRe: the pet's jump on a right answer, its wobble and "oops" face on a
   miss (anim, 12-speech.js). No idle loop (nothing moves between answers); calm mode and reduced motion stop the jump and the wobble
   as everywhere (20-base.css), the face still changes. Decoration only: aria-hidden, no taps. */
function qpOk(qa) {
  return typeof G != 'undefined' && G && !G.boss && !G.dead && typeof S != 'undefined' && S.pet && $('#qtrack') &&
    !qa.closest('.ls-play,.s-bt') && (typeof petShown != 'function' || petShown());
}
// the round's pet is drawn once and the same element moves to each new question's card (no SVG parsed again per question)
let QP = null;
function qpNew(qa) {
  if (QP && QP.g === G && !QP.el.isConnected && !(petAge() && typeof PET_AGED != 'undefined' && !QP.aged)) {
    const e = QP.el; e.className = 'qpet'; e.querySelector('.qp-pet').className = 'qp-pet rig'; qa.prepend(e); return e;
  }
  const e = qpMake(qa);
  QP = {g: G, el: e, aged: typeof PET_AGED != 'undefined'};
  return e;
}
function qpMake(qa) {
  const n = G.path && NODES[G.path] && NODES[G.path][G.node], w = n && PATHS[G.path].worlds[n.wi];
  const T = w && typeof SCN != 'undefined' && SCN.theme(w), g = T && T.g ? T.g : null;
  const gr = g ? ` style="--qp-g:var(--sc-${g[0]});--qp-g2:var(--sc-${g[1]})"` : '';
  qa.insertAdjacentHTML('afterbegin', `<div class="qpet" aria-hidden="true"><i class="qp-gr"${gr}></i>` +
    `<span class="qp-pet rig">${petRigHTML(Math.max(S.stars, GROW[1]), 'idle')}</span></div>`);
  if (petAge() && typeof PET_AGED == 'undefined' && typeof partLoad == 'function') {
    partLoad('petage').then(ok => { const p = ok && qa.isConnected && qa.querySelector('.qp-pet'); if (p) p.innerHTML = petRigHTML(Math.max(S.stars, GROW[1]), 'idle'); });
  }
  return qa.querySelector(':scope>.qpet');
}
// what the card shows: each child's box (the prompt's by its contents: it spans the card), empty ones left out
function qpBoxes(qa, e) {
  const out = [];
  for (const c of qa.children) {
    if (c === e) continue;
    let r = c.getBoundingClientRect();
    if (c.id == 'prompt') { const g = document.createRange(); g.selectNodeContents(c); r = g.getBoundingClientRect(); }
    if (r.width * r.height > 0) out.push(r);
  }
  return out;
}
function qpFit() {
  const qa = $('.qs .qarea');
  if (!qa) return;
  let e = qa.querySelector(':scope>.qpet');
  if (!qpOk(qa)) { if (e) e.remove(); return; }
  if (!e) e = qpNew(qa);
  e.classList.remove('qp-r', 'qp-off');
  if (qa.scrollHeight > qa.clientHeight + 1) return e.classList.add('qp-off');
  const bs = qpBoxes(qa, e), m = 12;
  const free = () => { const p = e.getBoundingClientRect(); return !bs.some(r => r.left < p.right + m && r.right > p.left - m && r.top < p.bottom + m && r.bottom > p.top - m); };
  if (free()) return;
  e.classList.add('qp-r');
  if (!free()) e.classList.add('qp-off');
}
function qpRe(c) { const a = $('.qpet:not(.qp-off) .qp-pet'); if (a) anim(a, c); }
if (typeof G != 'undefined' && G) try { qpFit(); } catch (e) { /* no screen yet */ }
/* ---------- LEARN-2: learning review phase 2 (part hints, loaded where a Practice round starts) ----------
   Every new sentence a child sees or hears is behind LEARN_W2 (on: owner decision 2026-12-05; 03b-learnw.js, index.html; preview ?learnwords2=1
   on localhost, 127.0.0.1 and *.vercel.app only). With the flag off nothing here is used: lw2On adds nothing, genSight never calls
   lw2H. With it on, every round warms this part (hintsWarm, 50-round.js) and lw2On adds the content when it lands, for the next round:
   1. Heart words (genSight, 32-gen-read.js): a sight word with one part that does not say its usual sound is shown in sound boxes,
      one box per sound, the heart over the part to learn by heart (LW2HW, d-learnw2.js); the child taps that box.
   2. Passages: LW2P (d-learnw2.js), 5 more fiction and 5 more nonfiction for each of grades 2-6, APPENDED to COMP and PASS by
      compAdd after the 50 of d-comp.js (saved review items keep a passage by its position, q.bk.bp; ids g2f06 ... g6n10).
   3. Discover: LW2D (d-learnw2.js), predict then see, fair test, read a small chart, claim and evidence, appended to the science
      banks (a saved review item keeps an item by its position, q.bk.bi). A review item of a new passage or item met while the part
      is not in (or with the flag off) is rebuilt as a fresh question of its skill (revQ catches it, 59-review.js).
   tools/learnw2-check.js checks the passages and items; tools/test.js "learning review phase 2 LEARN-W2" runs it. */
const LW2T = {
  heart: 'Tap the heart part.',
  heartHint: 'Look for the box with the heart.',
};
// LW2HW: word -> its sound boxes split by '.', the heart box starred ('s.*ai.d')
function lw2Boxes(w) {
  const s = typeof LW2HW != 'undefined' && LW2HW[w];
  if (!s) return null;
  const b = s.split('.');
  return {b: b.map(x => x.replace('*', '')), hi: b.findIndex(x => x[0] == '*')};
}
const lw2Sp = g => [...g].join('-'); // "ai" is said "a-i"
// "Said. The s and the d say their sounds. The middle, a-i, is the part to learn by heart."
function lw2Line(w) {
  const o = lw2Boxes(w);
  if (!o) return '';
  const r = o.b.filter((x, i) => i != o.hi).map(x => 'the ' + lw2Sp(x)), pos = o.hi == 0 ? 'start' : o.hi == o.b.length - 1 ? 'end' : 'middle';
  const regs = r.length == 1 ? r[0] + ' says its sound.' : r.slice(0, -1).join(', ') + ' and ' + r[r.length - 1] + ' say their sounds.';
  return `${w[0].toUpperCase() + w.slice(1)}. T${regs.slice(1)} The ${pos}, ${lw2Sp(o.b[o.hi])}, is the part to learn by heart.`;
}
// the heart step: about 2 in 5 sight word questions of a heart word (genSight calls it with the word it picked). A word of more than 4
// boxes (pretty) keeps the old question: a choice question has 2 to 4 choices. The hint is said aloud, as every Pre-K and K reading help
function lw2H(w) {
  const o = lw2Boxes(w);
  if (!o || o.b.length > 4 || rnd() >= .4) return null;
  const line = lw2Line(w) + ' ' + LW2T.heart;
  return {kind: 'choice', cls: 'hwb', auto: 'must', say: line, ans: o.b[o.hi], after: w, topic: 'heart',
    html: `<button class="btn hear" data-say="${esc(line)}">🔊</button><div class="sub">${LW2T.heart}</div>`,
    choices: o.b.map((x, i) => ({v: x, l: (i == o.hi ? `<span class="hw-ht">${ico('heart', 22)}</span>` : '') + esc(x), h: true})),
    hint: {k: 'say', s: LW2T.heartHint, w: LW2T.heartHint}, label: `heart “${w}”`};
}
// Discover: predict, then see (the result is said after the answer, as the Discover why lines: q.after, q.aw)
const lw2See = s => q => { q.after = s; q.aw = Math.max(0, s.split(' ').length * 400 - 1500); };
// Discover: a small bar graph above the question, its title over it and each value printed on its bar. Drawn in html (not VIZ.barGraph,
// whose svg the prompt fit shrinks), so its words stay at 16 px or more on a phone
const lw2Chart = (title, data, see) => q => {
  const top = Math.max(...data.map(d => d[1])), lab = data.map(d => d[0] + ' ' + d[1]).join(', ');
  const cols = data.map(([n, v]) => `<div class="lw2b"><div class="lw2p"><b>${v}</b><i style="height:${Math.round(v / top * 100)}%"></i></div><span>${esc(n)}</span></div>`).join('');
  q.html = `<div class="bpic lw2c"><div class="sub"><b>${esc(title)}</b></div><div class="lw2g" role="img" aria-label="${esc(title)}: ${esc(lab)}">${cols}</div></div>` + q.html;
  if (see) lw2See(see)(q);
};
// adds the passages and the Discover items once, only with LEARN_W2 (the last line of d-learnw2.js calls it; the tests call it). The app
// loads this part after the data file, so the banks are there; tools/test.js reads the parts before the data: then this does nothing
// (as deep15Apply), and a check that wants the new content calls it
function lw2On() {
  if (!LEARN_W2 || lw2On.done || !BANK.sci_life || !COMP.length) return false;
  lw2On.done = true;
  compAdd(LW2P);
  for (const [id, lv, list] of LW2D) BANK[id].push(...list.map(it => Object.assign({lv, grade: DISC_GRADE[lv]}, lv == 1 ? {aloud: true} : {}, it)));
  return true;
}
/* ---------- PREK-LESSON: the new words a Pre-K or K child sees or hears (part hints; used by 39y-prek.js, 52-lesson.js, 52m-lessons4.js) ----------
   Owner approved 2026-12-06 (PREK-WORDS-ON); every use is `PREK_W1 ? PKW.x : <the old words, or none>` (tools/test.js PREK-LESSON).
   Preview ?prekwords=1: localhost, 127.0.0.1 and *.vercel.app only (learnW1Preview, 03b-learnw.js). This part loads before a Pre-K or
   K round or lesson starts, so the uses in the lesson parts read `typeof PREK_W1 != 'undefined' && PREK_W1`. */
var PREK_W1 = true; // owner approved 2026-12-06 (Pre-K/K lesson words)
const PKW = {
  watch: 'Watch',          // the lesson step where the pet shows the idea (screen readers: the step label)
  turn: 'Your turn',       // the lesson step of the two one-try items (screen readers: the step label)
  clap: 'Clap the Syllables',  // the Pre-K syllable lesson's title, as its map stop (owner decision 2026-12-07: "clap the syllables", not "Clap the Parts")
};
try { if (typeof location != 'undefined' && learnW1Preview(location, typeof PLAY != 'undefined' && PLAY.on, 'prekwords')) PREK_W1 = true; } catch (e) {}
/* ---------- PREK-LESSON (owner decision 2026-12-05: Pre-K/K for non-readers): practice and lessons a child who cannot read yet can do alone ----------
   Part hints (loaded before a Pre-K or K round or lesson starts: start() in 50-round.js, LS.start in 52-lesson.js). Only for a child
   whose chosen grade is Pre-K (-1) or K (0) (pkGr; a save with no grade chosen plays as before). Nothing here changes a word.
   Rounds:  5 questions for Pre-K, 6 for K (gradeCfg() with no argument). Before a question shows (renderQ, pkRQ, the question changed
            in place so the round's maps keyed by it keep working):
              a kind that needs dragging, two-step taps or a Check (sort, mark, line, order, multi, spell) is drawn again from its stop,
              without the mixed formats (K2.off), up to 8 times; a big-and-little match (ABC Beach) becomes "tap the little partner"
              among 3, with the lesson's own words; a number typed on the keypad becomes a tap on one of 3 numerals (q.k0 = 'num');
              Pre-K: at most 3 pictures (pkCap: the answer and the first two others, in the order they had), at most 3 letter tiles.
            A traced number (trace) stays: tracing is the skill itself.
   Both:    no Check: a build on a model (make) is judged after PKX.IDLE ms with no tap (the ten frame's cells take the taps, its +/-
            are hidden); a Next is replaced by going on after the line (52-lesson.js). A big Hear it again button. After PKX.NUDGE ms
            with no tap the question is said once more (pkIdle; only where it would be said on its own). Undo says its name on touch.
   Styles: src/css/39x-prek.css (.pkm Pre-K, .kkm K, on the round's .play and the lesson's #lsplay). */
const PKX = {N: [5, 6], IDLE: 2500, NUDGE: 8000, BAD: /^(sort|mark|line|order|multi|spell|match|num)$/, t: 0, n: 0, el: null, go: null};
// the child's chosen grade when it is Pre-K (-1) or K (0), else null
const pkGr = () => (typeof S != 'undefined' && S && (S.grade === -1 || S.grade === 0) ? S.grade : null);
// a question the child can answer with one tap (or taps on a model that is judged on its own)
const pkOk = q => !PKX.BAD.test(q.kind) || q.kind == 'match' && q.sk == 'abc' || q.kind == 'num' && /^\d{1,3}$/.test(String(q.ans)) && (!q.pad || q.pad == 'int') && !q.sep;
// the stop's question again, without the mixed formats
function pkGen(q) {
  if (!q.sk || typeof SK == 'undefined' || !SK[q.sk]) return null;
  const o = K2.off;
  K2.off = true;
  try { return genQ(q.sk, q.lv); } catch (e) { return null; } finally { K2.off = o; }
}
// ABC Beach's match of big and little letters as one tap: the first big letter, its little partner among 3 (the words of ls4Match)
function pkMatch(q) {
  const it = q.items[0], a = q.opts.find(o => o.v === it.v), c = a.l, ch = [a].concat(q.opts.filter(o => o !== a).slice(0, 2)), r = shuffle(ch);
  return {kind: 'choice', cls: 'syms', sk: q.sk, lv: q.lv, seed: q.seed, label: q.label, auto: 'must', ans: a.v, choices: r.map(o => ({l: o.l, v: o.v})),
    html: `<div class="emo">${esc(it.l)}</div>`, say: `Big ${c}. Tap its little partner.`, hint: {k: 'say', s: `Big ${c} and little ${c} are partners.`, w: `Big ${c} and little ${c} are partners.`}};
}
// PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): the Spanish Spell stops (level 3) and sentence stops (es_sent) a child who cannot
// read yet can do: Spell asks the stop's own Listen question (tap the picture for the word heard, its recording); a sentence is heard
// (its recording) and the child taps the picture it is about (level 1: the thing; level 2: the place), 3 pictures drawn in code. Only
// words the app already says ("Tap the picture that matches.", the Listen hint). 1st grade and up: as before (pkRQ runs only below 1st).
const pkEsPic = w => { const it = Object.values(SPN).flat().find(x => x[0] == w); return it && it[4] && ART[it[4]] ? it : null; };
function pkEs(q) {
  if (!/^es_/.test(q.sk || '') || !/^(spell|order)$/.test(q.kind)) return null;
  if (q.kind == 'spell') { try { return genQ(q.sk, 1); } catch (e) { return null; } }
  if (q.sk != 'es_sent' || typeof ES_GRAM == 'undefined') return null;
  // no clase (its picture, a bell, and the school both fit "en clase"); parque (a tree) and jardín (a flower) never side by side
  const lv = q.lv == 2 ? 2 : 1, key = s => { const w = s.replace(/\.$/, '').toLowerCase().split(' '), k = lv == 1 ? w[1] : w[w.length - 1]; return k != 'clase' && pkEsPic(k) && k; },
    park = k => k == 'parque' || k == 'jardín';
  const L = ES_GRAM.sent[lv].filter(x => key(x[0])), it = L.find(x => x[0] == q.after) || pick(L), sp = it[0], a = key(sp),
    ws = sp.toLowerCase().split(/[ .]/), others = shuffle([...new Set(L.map(x => key(x[0])))].filter(k => !ws.includes(k) && !(park(a) && park(k)))).slice(0, 2),
    opts = shuffle([a, ...others]).map(pkEsPic);
  return {kind: 'choice', cls: 'pics', sk: q.sk, lv: q.lv, ...gSay(sp), html: `<div class="sent">${esc(sp)}</div>${gSub('Tap the picture that matches.')}`, ans: esFull(pkEsPic(a)),
    choices: opts.map(x => ({l: picHTML(x, false), v: esFull(x), h: 1})), hint: {k: 'say', lang: 'es', w: sp, slow: .75, s: `Listen again, slowly: “${sp}”. Which picture is it?`}, label: `${sp} (picture)`};
}
// PREK-FIX: the practice "How many claps?" (genSyl level 1) as the syl1 lesson asks it: the picture, the word said, the Clap button
// (K2MM.clap, part teachrd: the reading map loads it; until it is in, the question stays as it was and the part is asked for)
function pkClap(q) {
  const m = q.kind == 'choice' && /^claps: /.test(q.label || '') && /\bclps\b/.test(q.cls || '') && q.label.slice(7);
  if (!m) return null;
  if (typeof K2MM == 'undefined' || !K2MM.clap) { if (typeof partsLoad == 'function') partsLoad(['teach', 'teach12', 'teachrd']).catch(() => {}); return null; }
  // a word with no drawing (candy, dragon, crocodile, bicycle, triangle: their emoji) gives way to a drawn one with as many syllables
  const n = +q.ans, w = ART[m] || typeof SYLP == 'undefined' ? m : (pick(SYLP.filter(x => x[2] == n && ART[x[0]])) || [m])[0];
  return {kind: 'make', model: 'clap', m: {n}, eq: 'value', ans: n, sk: q.sk, lv: q.lv, auto: 'must', after: `${w} has ${n} ${n == 1 ? 'clap' : 'claps'}!`, html: `<div class="emo">${picFor(w)}</div>`,
    say: `${w}. Clap once for each syllable.`, hint: {k: 'text', s: `Say ${w} slowly and clap each syllable.`}, label: `claps: ${w}`};
}
// a whole number typed on the keypad as a tap on one of 3 numerals: the answer and two near it
function pkNum(q) {
  const a = +q.ans, near = shuffle([a - 1, a + 1]).concat(shuffle([a - 2, a + 2])).filter(x => x >= 0), ch = shuffle([a].concat(near.slice(0, 2)));
  return Object.assign({}, q, {kind: 'choice', k0: 'num', cls: 'syms', ans: String(a), choices: ch.map(x => ({l: String(x), v: String(x)}))});
}
// Pre-K: at most 3 choices (the answer and the first two others, in their order) and at most 3 tiles for a one-letter build
function pkCap(q) {
  if (q.kind == 'choice' && q.choices.length > 3) {
    let k = 0;
    q.choices = q.choices.filter(c => String(c.v) === String(q.ans) || k++ < 2);
    q.cls = String(q.cls || '').replace(/\bpk[4-9]\b/, 'pk3').replace(/\s*\bsym4\b/, '');
  }
  if (q.kind == 'build' && q.tiles.length > 3 && q.word.length < 3) {
    const need = [...q.word], keep = [];
    for (const t of q.tiles) { const i = need.indexOf(t); if (i >= 0) { need.splice(i, 1); keep.push(t); } else if (keep.length < 3 - need.length) keep.push(t); }
    q.tiles = keep;
  }
  return q;
}
// the question changed in place for a Pre-K or K child (once: a question that comes back is already done)
function pkRQ(q, gr) {
  if (!q || q.pkx) return q;
  let n = pkEs(q) || q;
  for (let t = 0; t < 8 && !pkOk(n); t++) n = pkGen(q) || n;
  n = pkClap(n) || n;
  if (n.kind == 'match' && n.sk == 'abc') n = pkMatch(n);
  if (n.kind == 'num' && pkOk(n)) n = pkNum(n);
  if (n !== q) {
    const keep = {review: q.review, lsx: q.lsx, ctx: q.ctx};
    for (const k of Object.keys(q)) delete q[k];
    Object.assign(q, n);
    for (const k in keep) if (keep[k] != null) q[k] = keep[k];
  }
  if (gr < 0) pkCap(q);
  // POLISH: emoji pictures as drawings (46q-pkpic.js, part prekh)
  if (typeof pkPics == 'function') pkPics(q); else if (typeof partLoad == 'function') partLoad('prekh').catch(() => {});
  q.pkx = 1;
  return q;
}
// after a screen is drawn: the classes, Undo's name on touch, the nudge. el: the round's .play or the lesson's #lsplay; again():
// say the question once more
function pkWire(el, gr, again) {
  if (!el) return;
  el.classList.add(gr < 0 ? 'pkm' : 'kkm');
  pkFrame();
  // a picture choice with no name gets its value's word when it is one ("circle"); a screen reader had nothing to read
  const q = typeof G != 'undefined' && G && G.q;
  if (q && q.choices && el.matches('.qs:not(.ls-play)')) el.querySelectorAll('.ch').forEach(b => { const c = q.choices[+b.dataset.i];
    if (c && !b.getAttribute('aria-label') && !b.textContent.trim() && /^\p{L}[\p{L} /]+$/u.test(c.al || c.v)) b.setAttribute('aria-label', c.al || c.v); }); // POLISH: "enfermo / enferma" too (its emoji was its name)
  // Undo and the take-back buttons say their names on touch: the kid buttons of 14-ui.js (PREK-FIX: was a local helper here)
  for (const b of el.querySelectorAll('#undo,.mmb[data-d="-1"]')) if (UI.kidOn()) b.dataset.kid = b.getAttribute('aria-label') || b.textContent.trim();
  pkIdle(el, again);
}
// the nudge: PKX.NUDGE ms with no tap on this screen, the question once more (not while something is being said, or Go Home? is open)
function pkIdle(el, again) {
  clearTimeout(PKX.n);
  PKX.el = again ? el : null;
  PKX.go = again;
  if (again) PKX.n = setTimeout(pkNudge, PKX.NUDGE);
}
function pkNudge() {
  const el = PKX.el;
  if (!el || !el.isConnected) return (PKX.el = null);
  try { if (speakBusy() || typeof NAV != 'undefined' && NAV.held) { PKX.n = setTimeout(pkNudge, 1500); return; } } catch (e) {}
  PKX.el = null;
  PKX.go();
}
if (typeof document != 'undefined' && document.addEventListener) document.addEventListener('pointerdown', () => { if (PKX.el && PKX.el.isConnected) { clearTimeout(PKX.n); PKX.n = setTimeout(pkNudge, PKX.NUDGE); } }, true);
// ---- the hooks (once; this part can be read again in tests) ----
if (typeof gradeCfg == 'function' && !gradeCfg.pk) {
  const g0 = gradeCfg;
  gradeCfg = function (g) { const c = g0.apply(this, arguments), gr = pkGr(); if (!arguments.length && gr != null) c.n = PKX.N[gr + 1]; return c; };
  gradeCfg.pk = 1;
}
if (typeof renderQ == 'function' && !renderQ.pk) {
  const r0 = renderQ;
  renderQ = function () {
    const gr = pkGr(), q = G && G.q;
    if (gr != null && q) pkRQ(q, gr);
    r0.apply(this, arguments);
    if (gr == null || typeof document == 'undefined' || !document.querySelector) return;
    const g = G, said = q && q.say && (q.auto === 'must' || q.pk || q.auto && S.voice || gradeCfg().auto === 'all');
    pkWire(document.querySelector('.play.qs'), gr, said ? () => { if (G === g && G.q === q && !G.lock && !G.dead) say(q.say, null, q.lang == 'es' ? 'es' : null); } : null);
  };
  renderQ.pk = 1;
}
// GRID-FIX (v225 regression: POLISH made K's answers 96 px, so a picture question with its hint open overflowed the card on a phone
// and the coordinate grid's top scrolled out of sight): when a Pre-K or K card with a picture (.bpic) does not fit, its Hear it and Help
// buttons (.tools, sizes unchanged) move up beside the picture (.bpic.pkbeside, 39x-prek.css), if that shows more of the picture or the
// card fits better; else they stay under the question. Measured again on every fit() (the hint opening, a resize); focus is kept.
function pkBeside() {
  const qa = document.querySelector('.qs:is(.pkm,.kkm):not(.ls-play) .qarea'), pr = qa && qa.querySelector(':scope>#prompt');
  const p = pr && pr.querySelector(':scope>.bpic'), t = p && (qa.querySelector(':scope>.tools') || p.querySelector(':scope>.tools'));
  if (!t || !p.firstElementChild || p.firstElementChild === t) return false;
  const was = t.parentNode === p, f = document.activeElement;
  const put = side => { if (side) p.append(t); else pr.after(t); p.classList.toggle('pkbeside', side); fit0(); };
  const m = () => [Math.max(0, qa.scrollHeight - qa.clientHeight - 1), p.firstElementChild.getBoundingClientRect().height];
  if (was) put(false);
  const [o0, h0] = m();
  let side = false;
  if (o0 || parseFloat(pr.style.getPropertyValue('--k') || 1) < 1) {
    put(true);
    const [o1, h1] = m();
    side = o1 < o0 || !o1 && !o0 && h1 > h0 + 2;
    if (!side) put(false);
  }
  if (f && f.isConnected && f !== document.activeElement) f.focus({preventScroll: true});
  return side || was;
}
if (typeof fit == 'function' && !fit.pk) {
  const f0 = fit;
  fit = function () { f0.apply(this, arguments); if (pkBeside() && typeof qpFit == 'function') qpFit(); };
  fit.pk = 1;
}
// a build on a model: judged PKX.IDLE ms after the last tap on a Pre-K or K screen (its Check, hidden, does it)
if (typeof KIND != 'undefined' && KIND.make && !KIND.make.pk) {
  const d0 = KIND.make.draw;
  KIND.make.draw = function (q, st) {
    d0.apply(this, arguments);
    const b = typeof document != 'undefined' && document.querySelector && document.querySelector('.pkm #mcheck,.kkm #mcheck');
    clearTimeout(PKX.t);
    if (b && st && st.mmMoved) PKX.t = setTimeout(() => { if (b.isConnected && !b.disabled && st.mmMoved && !st.lock) b.click(); }, PKX.IDLE);
  };
  KIND.make.pk = 1;
}
// PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): a ten frame whose squares come out under 96 px (5 in a row: a phone, a 20 frame
// beside the question) takes no taps on its squares; its own two buttons (Put one in, Take one away), 96 px, do it (.pkbig, 39x-prek.css).
// Measured when drawn and on a resize. 96 px and up: the squares take the taps, the buttons stay hidden.
function pkFrame() {
  const w = typeof document != 'undefined' && document.querySelector && document.querySelector('.pkm .mmw.mm-frame,.kkm .mmw.mm-frame,.pkm .mmw.mm-frame2,.kkm .mmw.mm-frame2');
  if (!w) return;
  const v = w.querySelector('.mmv'), g = v && v.querySelector('svg'), vb = g && g.viewBox && g.viewBox.baseVal;
  if (!vb || !vb.width || !g.clientWidth) return;
  const small = 40 * g.clientWidth / vb.width < 96 - .5; // a square is 40 units of VIZ.tenFrame; layout size (a screen-in scale does not count)
  w.classList.toggle('pkbig', small);
  if (v) v.classList.toggle('mm-notap', small);
  if (small && UI.kidOn()) w.querySelectorAll('.mmc .mmb').forEach(b => { b.dataset.kid = b.getAttribute('aria-label'); });
}
if (typeof KIND != 'undefined' && KIND.make && !KIND.make.pkf) {
  const p0 = KIND.make.paint;
  KIND.make.paint = function (q) { p0.apply(this, arguments); if (pkGr() != null && /^frame2?$/.test(q.model)) pkFrame(); };
  KIND.make.pkf = 1;
  if (typeof addEventListener == 'function') addEventListener('resize', () => { if (pkGr() != null) pkFrame(); });
}
// a lesson item (52-lesson.js LS.show): a number typed on the keypad as a tap on one of 3 numerals; Pre-K: at most 3 choices
function pkItemQ(q, gr) {
  if (!q || q.pkx) return q;
  if (q.kind == 'num' && pkOk(q)) Object.assign(q, pkNum(q));
  if (gr < 0) pkCap(q);
  // POLISH: emoji pictures as drawings (46q-pkpic.js, part prekh)
  if (typeof pkPics == 'function') pkPics(q); else if (typeof partLoad == 'function') partLoad('prekh').catch(() => {});
  q.pkx = 1;
  return q;
}
/* ---------- PREK-NEW: two Pre-K stops for children who cannot read yet: Feelings (feel, last in ABC Beach) and Little Scientist
   (lsci, last in Tiny Town). Owner approved building them 2026-12-07 (learning-research review); their words wait (PKX_W1).
   Part hints, loaded before a Pre-K or K round starts (start() in 50-round.js). The stops and their SK entries are added in 42-paths.js
   only with PKX_W1 (a fallback question there until this part is in, e.g. the first question of a boss round).
   A question is the usual one-tap picture choice (kind 'choice', 2 pictures, so one try: TEACH-1's twoWay in 50-round.js): any tap
   gets a kind line (q.after) and the right picture is shown (K.reveal and the hint's picture). Pictures only on screen; every prompt
   is spoken (q.say, read on its own for Pre-K and K). Items are picked by the round's seed (genQ), so a seed always gives the same item.
     Feelings:   a scene with the child's own pet (petSVG, little one); "How does <pet> feel?" with two faces of the pet (two feelings
                 that cannot both fit: PKX_FEEL's x lists the ones that could), or "What can <pet> do?" with two small scenes (share,
                 take turns, say sorry, help, and one that is not). After a tap the pet's face (or the friend's) changes to show it.
     Science:    sink or float (a tank), hot or cold (a thermometer), which one is alive, which one is heavier or lighter (a balance).
                 The child predicts with a tap, then sees the true result move (CSS transitions on transform and opacity, class go on
                 the scene: 39z-pkx.css; reduced motion and html.calm end them at once, 20-base.css).
   Art: original drawings, 64x64 like ART (15-pics.js), var(--a-x) roles of 21-art.css only; the app's own ART where it has the thing.
   tools/test.js "PREK-NEW" checks every item; tools/smoke.js segment PREK-NEW plays both stops by touch. */
const PKN = {
  // ---- new object art (64 grid) ----
  A: {
    rock: '<ellipse cx="32" cy="57" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-e2)" d="M8 50Q5 38 14 28Q22 19 35 20Q49 21 56 33Q61 44 55 52Q48 58 31 58Q13 58 8 50Z"/>' +
      '<path fill="var(--a-e)" d="M10 47Q8 37 16 29Q23 22 35 23Q47 24 53 34Q57 43 52 49Q45 53 31 53Q15 53 10 47Z"/><path fill="var(--a-e1)" d="M18 31Q25 25 34 26Q28 30 22 36Q18 35 18 31Z"/>' +
      '<path fill="none" stroke="var(--a-e3)" stroke-width="2" d="M38 30L42 38L39 44"/>',
    coin: '<ellipse cx="32" cy="58" rx="20" ry="3" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="32" r="24" fill="var(--a-y3)"/><circle cx="31" cy="31" r="22" fill="var(--a-y2)"/>' +
      '<circle cx="31" cy="31" r="16" fill="var(--a-y)"/><path fill="var(--a-y1)" d="M21 24Q25 16 33 15Q27 20 24 27Z"/><path fill="var(--a-y3)" d="M31 21L34 28L41 28L35 33L37 40L31 36L25 40L27 33L21 28L28 28Z" opacity=".7"/>',
    key: '<ellipse cx="32" cy="56" rx="24" ry="2.5" fill="var(--a-k)" opacity=".12"/><circle cx="18" cy="32" r="13" fill="var(--a-y2)"/><circle cx="18" cy="32" r="5.5" fill="var(--a-w)"/>' +
      '<path fill="var(--a-y2)" d="M28 28H58V36H54V44H49V36H45V42H40V36H28Z"/><path fill="var(--a-y1)" d="M10 27Q13 21 19 21Q14 25 13 30Z"/><path fill="var(--a-y)" d="M30 29H57V31H30Z"/>',
    nail: '<ellipse cx="32" cy="58" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><rect x="16" y="6" width="32" height="7" rx="3" fill="var(--a-e2)"/>' +
      '<path fill="var(--a-e2)" d="M28 13H36V48L32 57L28 48Z"/><path fill="var(--a-e1)" d="M29 13H31.5V49L29 48Z"/><rect x="17" y="7" width="20" height="2.5" rx="1.2" fill="var(--a-e1)"/>',
    marble: '<ellipse cx="32" cy="57" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="34" r="20" fill="var(--a-b2)"/><circle cx="31" cy="33" r="18" fill="var(--a-b)"/>' +
      '<path fill="none" stroke="var(--a-c1)" stroke-width="4" d="M18 36Q26 24 34 32Q42 40 46 28"/><circle cx="24" cy="25" r="5" fill="var(--a-w)" opacity=".85"/>',
    cork: '<ellipse cx="32" cy="57" rx="18" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-t2)" d="M18 18Q32 12 46 18L43 52Q32 57 21 52Z"/>' +
      '<ellipse cx="32" cy="18" rx="14" ry="5" fill="var(--a-t1)"/><circle cx="27" cy="32" r="1.8" fill="var(--a-t3)"/><circle cx="37" cy="38" r="1.6" fill="var(--a-t3)"/><circle cx="30" cy="45" r="1.6" fill="var(--a-t3)"/><circle cx="29" cy="18" r="1.4" fill="var(--a-t3)"/><circle cx="36" cy="17" r="1.2" fill="var(--a-t3)"/>',
    block: '<ellipse cx="32" cy="58" rx="24" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-o2)" d="M42 22L54 14V44L42 54Z"/><path fill="var(--a-o1)" d="M10 22L22 14H54L42 22Z"/>' +
      '<path fill="var(--a-o)" d="M10 22H42V54H10Z"/><path fill="none" stroke="var(--a-o2)" stroke-width="1.6" d="M14 30Q24 28 38 31M14 40Q26 38 38 42M14 48Q22 47 30 49"/>',
    ice: '<ellipse cx="32" cy="58" rx="22" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-c)" d="M42 22L54 15V44L42 53Z"/><path fill="var(--a-w)" d="M10 22L22 15H54L42 22Z"/>' +
      '<path fill="var(--a-c1)" d="M10 22H42V53H10Z"/><path fill="var(--a-w)" d="M14 27H20V42H14Z" opacity=".8"/><path fill="var(--a-w)" d="M23 27H26V32H23Z" opacity=".7"/>',
    feather: '<path fill="var(--a-p)" d="M50 8Q60 22 46 40Q36 52 20 54Q18 40 28 26Q38 12 50 8Z"/><path fill="var(--a-p1)" d="M48 12Q54 24 43 37Q35 46 24 50Q25 39 32 29Q40 17 48 12Z"/>' +
      '<path fill="none" stroke="var(--a-p2)" stroke-width="2.4" d="M50 9Q38 30 12 60"/><path fill="none" stroke="var(--a-p2)" stroke-width="1.4" d="M42 24L48 22M36 33L44 33M30 41L38 43"/>',
    sponge: '<ellipse cx="32" cy="57" rx="26" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-y2)" d="M48 22L56 17V46L48 53Z"/><path fill="var(--a-y1)" d="M8 22L16 17H56L48 22Z"/>' +
      '<rect x="8" y="22" width="40" height="31" rx="3" fill="var(--a-y)"/><circle cx="16" cy="30" r="2.6" fill="var(--a-y2)"/><circle cx="27" cy="36" r="3.2" fill="var(--a-y2)"/><circle cx="39" cy="29" r="2.4" fill="var(--a-y2)"/>' +
      '<circle cx="18" cy="45" r="2.2" fill="var(--a-y2)"/><circle cx="38" cy="45" r="2.8" fill="var(--a-y2)"/>',
    fire: '<ellipse cx="32" cy="58" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-r)" d="M32 4Q44 18 46 30Q50 22 48 16Q58 28 54 42Q50 52 32 52Q14 52 10 42Q6 30 16 20Q16 28 20 32Q20 16 32 4Z"/>' +
      '<path fill="var(--a-o)" d="M32 16Q40 26 40 36Q44 32 44 28Q50 38 46 44Q42 50 32 50Q22 50 19 44Q16 38 22 30Q23 36 26 38Q25 26 32 16Z"/><path fill="var(--a-y)" d="M32 30Q37 37 37 43Q36 48 32 48Q27 48 27 43Q27 37 32 30Z"/>' +
      '<rect x="8" y="48" width="48" height="8" rx="4" fill="var(--a-n)" transform="rotate(-10 32 52)"/><rect x="8" y="48" width="48" height="8" rx="4" fill="var(--a-n2)" transform="rotate(10 32 52)"/>',
    soup: '<ellipse cx="32" cy="58" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-b2)" d="M6 34H58Q58 56 32 56Q6 56 6 34Z"/><path fill="var(--a-b)" d="M8 36H56Q55 52 32 53Q9 52 8 36Z"/>' +
      '<ellipse cx="32" cy="34" rx="26" ry="6" fill="var(--a-b2)"/><ellipse cx="32" cy="34" rx="23" ry="4.5" fill="var(--a-o)"/><circle cx="24" cy="34" r="2" fill="var(--a-g)"/><circle cx="38" cy="33" r="2.2" fill="var(--a-r)"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M22 26Q18 20 22 14Q26 8 22 3M32 26Q28 19 32 13Q36 7 32 2M42 26Q38 20 42 14Q46 8 42 3"/>',
    cocoa: '<ellipse cx="30" cy="58" rx="22" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="none" stroke="var(--a-r2)" stroke-width="5" d="M46 32Q58 32 56 42Q54 50 44 49"/>' +
      '<path fill="var(--a-r2)" d="M10 28H48V50Q48 56 42 56H16Q10 56 10 50Z"/><path fill="var(--a-r)" d="M12 30H46V49Q46 54 41 54H17Q12 54 12 49Z"/><ellipse cx="29" cy="28" rx="19" ry="4" fill="var(--a-n2)"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M22 22Q18 16 22 10Q26 4 22 1M34 22Q30 15 34 9Q38 4 34 1"/><circle cx="22" cy="42" r="4" fill="var(--a-w)"/>',
    kettle: '<ellipse cx="32" cy="58" rx="24" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-e2)" d="M44 36L58 24L60 27L48 44Z"/><path fill="none" stroke="var(--a-k2)" stroke-width="4" d="M20 26Q30 12 40 26"/>' +
      '<path fill="var(--a-e2)" d="M12 56Q8 40 18 30Q30 22 42 30Q52 40 48 56Z"/><path fill="var(--a-e)" d="M15 53Q12 40 20 32Q30 26 40 32Q48 40 45 53Z"/><path fill="var(--a-e1)" d="M20 36Q25 31 31 31Q24 36 22 44Z"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M58 20Q54 14 58 8Q62 3 58 0"/>',
    candle: '<ellipse cx="32" cy="58" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><rect x="22" y="26" width="20" height="31" rx="3" fill="var(--a-m2)"/><rect x="23" y="27" width="16" height="29" rx="3" fill="var(--a-m)"/>' +
      '<path fill="var(--a-m1)" d="M25 28H29V52H25Z"/><path fill="var(--a-k2)" d="M31 19H33V27H31Z"/><path fill="var(--a-o)" d="M32 2Q41 12 38 18Q36 23 32 23Q28 23 26 18Q23 12 32 2Z"/><path fill="var(--a-y)" d="M32 10Q36 15 35 18Q34 21 32 21Q30 21 29 18Q28 15 32 10Z"/>',
    popsicle: '<ellipse cx="32" cy="60" rx="12" ry="2" fill="var(--a-k)" opacity=".12"/><rect x="28" y="40" width="8" height="20" rx="3" fill="var(--a-t)"/><path fill="var(--a-p2)" d="M18 14Q18 4 32 4Q46 4 46 14V44H18Z"/>' +
      '<path fill="var(--a-p)" d="M20 14Q20 6 32 6Q44 6 44 14V42H20Z"/><path fill="var(--a-p1)" d="M23 12H28V38H23Z"/><path fill="var(--a-w)" d="M37 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    igloo: '<ellipse cx="32" cy="57" rx="30" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-c1)" d="M3 56Q3 18 32 18Q61 18 61 56Z"/><path fill="var(--a-w)" d="M6 54Q6 21 32 21Q58 21 58 54Z"/>' +
      '<path fill="none" stroke="var(--a-c1)" stroke-width="1.6" d="M8 44H56M10 34H54M18 26H46M20 21V26M32 26V34M44 21V26M22 34V44M42 34V44M14 44V54M50 44V54"/>' +
      '<path fill="var(--a-b3)" d="M24 56V46Q24 38 32 38Q40 38 40 46V56Z"/>',
    icicle: '<path fill="var(--a-w)" d="M2 6H62V16H2Z"/><path fill="var(--a-c1)" d="M2 14H62V18H2Z"/><path fill="var(--a-c1)" d="M6 18H18L12 50Z"/><path fill="var(--a-c)" d="M20 18H30L25 60Z"/>' +
      '<path fill="var(--a-c1)" d="M32 18H44L38 44Z"/><path fill="var(--a-c)" d="M46 18H58L52 56Z"/><path fill="var(--a-w)" d="M22 20H24L24.5 40Z"/><path fill="var(--a-w)" d="M48 20H50L51 38Z"/>',
    snowball: '<ellipse cx="32" cy="58" rx="22" ry="3" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="34" r="23" fill="var(--a-c1)"/><circle cx="30" cy="32" r="21" fill="var(--a-w)"/>' +
      '<circle cx="40" cy="40" r="4" fill="var(--a-w2)"/><circle cx="24" cy="44" r="3" fill="var(--a-w2)"/><path fill="var(--a-w)" d="M50 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    heart: '<path fill="var(--a-r)" d="M32 56Q6 38 6 22Q6 10 18 10Q27 10 32 19Q37 10 46 10Q58 10 58 22Q58 38 32 56Z"/><path fill="var(--a-r1)" d="M14 20Q15 15 20 15Q16 18 16 24Z"/>',
    swing: '<path fill="none" stroke="var(--a-n2)" stroke-width="5" d="M6 62L16 4H48L58 62"/><path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M24 6V44M40 6V44"/>' +
      '<rect x="20" y="43" width="24" height="5" rx="2" fill="var(--a-r)"/>',
    slide: '<path fill="none" stroke="var(--a-e2)" stroke-width="3.6" d="M10 62V8M22 62V8M10 16H22M10 28H22M10 40H22M10 52H22"/><path fill="var(--a-y)" d="M22 8H28Q34 30 58 56V62H52Q30 38 22 14Z"/>' +
      '<rect x="8" y="4" width="22" height="6" rx="2" fill="var(--a-r)"/>',
    tower: '<rect x="18" y="44" width="28" height="16" rx="2" fill="var(--a-r)"/><rect x="22" y="30" width="20" height="14" rx="2" fill="var(--a-b)"/><rect x="20" y="16" width="24" height="14" rx="2" fill="var(--a-y)"/>' +
      '<path fill="var(--a-g)" d="M24 16L32 4L40 16Z"/><path fill="var(--a-w)" opacity=".4" d="M20 46H26V58H20ZM24 32H28V42H24ZM22 18H27V28H22Z"/>',
    fallen: '<rect x="4" y="46" width="22" height="13" rx="2" fill="var(--a-r)" transform="rotate(-12 15 52)"/><rect x="30" y="48" width="16" height="12" rx="2" fill="var(--a-b)" transform="rotate(20 38 54)"/>' +
      '<rect x="44" y="40" width="18" height="12" rx="2" fill="var(--a-y)" transform="rotate(-30 53 46)"/><path fill="var(--a-g)" d="M20 36L28 28L32 40Z"/>',
    puzzle: '<rect x="6" y="10" width="52" height="46" rx="4" fill="var(--a-n2)"/><path fill="var(--a-b)" d="M9 13H31V24Q35 22 35 28Q35 34 31 32V33H9Z"/><path fill="var(--a-g)" d="M33 13H55V33H45Q47 37 42 37Q37 37 39 33H33Z"/>' +
      '<path fill="var(--a-y)" d="M9 35H20Q18 31 23 31Q28 31 26 35H31V53H9Z"/><path fill="var(--a-r)" d="M33 35H55V53H33V46Q29 48 29 43Q29 38 33 40Z"/>',
    jack: '<rect x="12" y="38" width="40" height="22" rx="2" fill="var(--a-v)"/><path fill="var(--a-v2)" d="M12 38L4 30H44L52 38Z"/><path fill="var(--a-y)" d="M26 44H38V54H26Z"/>' +
      '<path fill="none" stroke="var(--a-e2)" stroke-width="3" d="M32 38L24 34L40 30L24 26L40 22L32 18"/><circle cx="32" cy="12" r="9" fill="var(--a-r)"/><circle cx="29" cy="10" r="1.6" fill="var(--a-k)"/><circle cx="35" cy="10" r="1.6" fill="var(--a-k)"/>' +
      '<path fill="none" stroke="var(--a-k)" stroke-width="1.6" d="M28 14Q32 18 36 14"/>',
    picture: '<path fill="var(--a-w3)" d="M6 8H58V58H6Z"/><path fill="var(--a-w)" d="M8 10H56V56H8Z"/><circle cx="20" cy="22" r="7" fill="var(--a-y)"/><path fill="var(--a-g)" d="M8 46Q20 36 32 44Q44 34 56 42V56H8Z"/>' +
      '<path fill="var(--a-r)" d="M34 24H46V36H34Z"/><path fill="var(--a-n)" d="M32 25L40 17L48 25Z"/>',
    scrib: '<path fill="none" stroke="var(--a-k2)" stroke-width="3" d="M12 20Q24 10 20 26Q16 40 30 22Q44 6 38 32Q34 50 50 28Q58 18 48 46"/>',
    mud: '<path fill="var(--a-n2)" d="M10 30Q6 22 14 20Q18 12 26 18Q34 14 34 24Q42 28 34 34Q30 42 20 38Q10 40 10 30Z"/><circle cx="44" cy="16" r="4" fill="var(--a-n2)"/><circle cx="48" cy="40" r="5" fill="var(--a-n2)"/><circle cx="6" cy="48" r="3" fill="var(--a-n2)"/>',
    wheel: '<circle cx="32" cy="32" r="14" fill="var(--a-k2)"/><circle cx="32" cy="32" r="6" fill="var(--a-e1)"/>',
    rain: '<path fill="var(--a-b1)" d="M10 10q-3 6 0 8q3-2 0-8ZM30 4q-3 6 0 8q3-2 0-8ZM50 12q-3 6 0 8q3-2 0-8ZM20 30q-3 6 0 8q3-2 0-8ZM42 34q-3 6 0 8q3-2 0-8ZM8 48q-3 6 0 8q3-2 0-8ZM56 46q-3 6 0 8q3-2 0-8ZM32 52q-3 6 0 8q3-2 0-8Z"/>',
    cloud: '<path fill="var(--a-e)" d="M12 46Q2 46 4 36Q6 28 14 28Q14 16 26 14Q36 12 40 22Q46 16 54 22Q62 28 58 38Q60 46 50 46Z"/><path fill="var(--a-e1)" d="M14 40Q8 38 10 34Q12 31 17 32Q17 22 26 20Q33 19 36 26Q31 24 25 27Q21 30 21 38Z"/>',
    zz: '<path fill="none" stroke="var(--a-o)" stroke-width="3" d="M8 10L18 18M4 28H16M8 46L18 38"/>',
    snowy: '<path fill="var(--a-w)" d="M10 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM40 6l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM56 30l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM24 32l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM8 50l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM44 48l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    confetti: '<path fill="var(--a-r)" d="M6 8h6v4H6Z"/><path fill="var(--a-y)" d="M30 4h4v6h-4Z"/><path fill="var(--a-b)" d="M50 10h6v4h-6Z"/><path fill="var(--a-g)" d="M18 26h4v6h-4Z"/><path fill="var(--a-v)" d="M42 28h6v4h-6Z"/><path fill="var(--a-p)" d="M8 44h4v6H8Z"/><path fill="var(--a-o)" d="M54 46h4v6h-4Z"/>',
    sparkle: '<path fill="var(--a-y)" d="M32 4C34 24 40 30 60 32C40 34 34 40 32 60C30 40 24 34 4 32C24 30 30 24 32 4Z"/>',
  },
  // ---- the feelings: two faces that cannot both fit (x: the feelings a distractor may be) ----
  FEEL: ['happy', 'sad', 'mad', 'scared', 'surprised', 'proud'],
  NOT: { happy: ['sad', 'mad', 'scared'], sad: ['happy', 'proud'], mad: ['happy', 'proud'], scared: ['happy', 'proud'], surprised: ['sad', 'mad'], proud: ['sad', 'scared', 'mad'] },
};
/* Feelings items: [id, feeling, background, props [[art, x, y, size, rot, cls]], friend mood or '' (no friend), pet x].
   The scene is 240 x 150 (ground at 134). Props are ART names or PKN.A names. */
const PKX_FEEL = [
  ['gift', 'happy', 'in', [['gift', 160, 108, 50], ['confetti', 160, 60, 50]], ''],
  ['party', 'happy', 'in', [['cake', 160, 112, 44], ['balloon', 200, 50, 40], ['balloon', 132, 44, 34]], ''],
  ['ball', 'happy', 'out', [['ball', 120, 70, 26], ['sun', 30, 26, 34]], 'happy'],
  ['kite', 'happy', 'out', [['kite', 170, 36, 48], ['sun', 30, 26, 34]], ''],
  ['puppy', 'happy', 'out', [['dog', 165, 110, 50], ['heart', 140, 60, 20]], ''],
  ['icefall', 'sad', 'out', [['icecream', 160, 122, 40, 160], ['sun', 30, 26, 30]], ''],
  ['balloon', 'sad', 'out', [['balloon', 190, 24, 30, 12]], ''],
  ['rain', 'sad', 'out', [['cloud', 150, 26, 54], ['rain', 150, 70, 54], ['ball', 190, 124, 22]], ''],
  ['bye', 'sad', 'out', [['bus', 200, 112, 46]], 'idle'],
  ['broke', 'sad', 'in', [['car', 160, 116, 46, 12], ['wheel', 200, 124, 18]], ''],
  ['knock', 'mad', 'in', [['fallen', 130, 112, 48]], 'idle'],
  ['grab', 'mad', 'out', [['ball', 196, 82, 24], ['zz', 158, 80, 26]], 'idle'],
  ['scribble', 'mad', 'in', [['picture', 128, 98, 44], ['scrib', 128, 98, 40], ['crayon', 152, 124, 22, 30]], 'idle'],
  ['mud', 'mad', 'out', [['mud', 74, 92, 26], ['mud', 128, 124, 30]], 'idle'],
  ['storm', 'scared', 'out', [['storm', 160, 40, 64]], ''],
  ['dog', 'scared', 'out', [['dog', 172, 98, 76], ['zz', 128, 80, 26]], ''],
  ['dark', 'scared', 'dark', [], ''],
  ['slide', 'scared', 'out', [['slide', 120, 84, 100]], '', 112],
  ['surprise', 'surprised', 'in', [['balloon', 210, 44, 34], ['confetti', 150, 48, 60], ['balloon', 128, 40, 30]], 'happy'],
  ['spring', 'surprised', 'in', [['jack', 160, 104, 56]], ''],
  ['frog', 'surprised', 'out', [['frog', 140, 86, 40, -15]], ''],
  ['snow', 'surprised', 'snow', [['snowy', 120, 40, 120], ['snowman', 180, 104, 54]], ''],
  ['tower', 'proud', 'in', [['tower', 160, 74, 60], ['tower', 160, 108, 52], ['sparkle', 120, 40, 20]], ''],
  ['puzzle', 'proud', 'in', [['puzzle', 162, 106, 52], ['sparkle', 126, 54, 18]], ''],
  ['bike', 'proud', 'out', [['bike', 160, 108, 56], ['sparkle', 120, 40, 18]], ''],
];
/* The kind or fair thing: [id, act, background, the thing(s) of the problem, the friend's mood in the problem scene]. */
const PKX_KIND = [
  ['crayon', 'share', 'in', 'crayon'], ['cookie', 'share', 'in', 'cookie'], ['grapes', 'share', 'out', 'grapes'],
  ['swing', 'turns', 'out', 'swing'], ['bike2', 'turns', 'out', 'bike'], ['kite2', 'turns', 'out', 'kite'],
  ['bump', 'sorry', 'in', 'fallen'], ['spill', 'sorry', 'in', 'milk'], ['oops', 'sorry', 'out', 'zz'],
  ['books', 'help', 'in', 'books'], ['fell', 'help', 'out', 'zz'], ['box', 'help', 'out', 'box'],
];
// Science items. Sink or float: [thing, sinks?]; hot or cold: [thing, hot?]; alive: living things and things that are not;
// heavier: [heavy thing, light thing]
const PKX_SINK = [['rock', 1], ['coin', 1], ['key', 1], ['nail', 1], ['marble', 1], ['egg', 1], ['shell', 1], ['bell', 1], ['spoon', 1],
  ['duck', 0], ['leaf', 0], ['apple', 0], ['ball', 0], ['pumpkin', 0], ['pencil', 0], ['banana', 0], ['cork', 0], ['block', 0], ['ice', 0],
  ['feather', 0], ['sponge', 0]];
const PKX_HOT = [['sun', 1], ['fire', 1], ['soup', 1], ['cocoa', 1], ['kettle', 1], ['torch', 1], ['volcano', 1], ['candle', 1],
  ['snowman', 0], ['snowflake', 0], ['icecream', 0], ['ice', 0], ['popsicle', 0], ['igloo', 0], ['icicle', 0], ['snowball', 0]];
const PKX_LIVE = ['dog', 'cat', 'bird', 'fish', 'frog', 'bee', 'butterfly', 'cow', 'horse', 'rabbit', 'ladybug', 'turtle', 'tree', 'flower',
  'sunflower', 'sheep', 'elephant', 'owl', 'chick', 'duck', 'penguin', 'whale', 'mouse'];
const PKX_THING = ['rock', 'chair', 'ball', 'car', 'cup', 'book', 'shoes', 'spoon', 'clock', 'kite', 'truck', 'bike', 'lamp', 'balloon',
  'umbrella', 'sock', 'hat', 'bus', 'bell', 'block', 'coin'];
const PKX_HEAVY = [['elephant', 'mouse'], ['rock', 'feather'], ['truck', 'bike'], ['whale', 'fish'], ['horse', 'cat'], ['pumpkin', 'strawberry'],
  ['table', 'pencil'], ['car', 'ball'], ['bus', 'balloon'], ['cow', 'chick'], ['giraffe', 'bee'], ['sofa', 'sock'], ['bed', 'hat'],
  ['train', 'kite'], ['lion', 'butterfly'], ['books', 'leaf'], ['bell', 'feather'], ['chair', 'paper'], ['horse', 'rabbit'],
  ['bike', 'apple'], ['elephant', 'dog'], ['dinosaur', 'ladybug'], ['pumpkin', 'grapes']];

// ---- drawing helpers ----
const pkxArt = n => PKN.A[n] || (typeof ART != 'undefined' && ART[n]) || '';
// a thing centred at (x, y), size s (of 64), turned r degrees; cls on an outer group (CSS may move it: no transform attribute there)
function pkxP(n, x, y, s, r, cls) {
  const k = s / 64, g = `<g transform="translate(${+(x - s / 2).toFixed(1)} ${+(y - s / 2).toFixed(1)}) scale(${+k.toFixed(3)})${r ? ` rotate(${r} 32 32)` : ''}">${pkxArt(n)}</g>`;
  return cls ? `<g class="${cls}">${g}</g>` : g;
}
// the moods the pet rig lacks (face frame of PET_FACE, 17-pets-svg.js: eyes at x -16 / 16, y -4; mouth near y 18)
function pkxMoods() {
  if (typeof PET_FACE == 'undefined' || PET_FACE.mad) return;
  const tear = '<path d="M-22 8q-3.4 6.5 0 8.5q3.4-2 0-8.5Z" fill="var(--pc-d)"/>', drop = '<path d="M34-30Q29-21 30.5-18Q33-14.5 36-17.5Q38-21 34-30Z" fill="var(--pc-d)"/>';
  Object.assign(PET_FACE, {
    sad: [petEyes(0, 3, 7, 8.5) + petLn('M-25-11L-11-17M25-11L11-17', 2.8) + tear, petLn('M-8 23Q0 15 8 23', 3)],
    mad: [petEyes(0, 1, 7.5, 7) + petLn('M-26-18L-9-10M26-18L9-10', 3.6), petLn('M-9 21Q0 16 9 21', 3.4)],
    scared: [petEyes(0, -2, 8.5, 11) + petLn('M-25-19L-11-24M25-19L11-24', 2.6) + drop, petLn('M-10 21q2.5-3 5 0t5 0t5 0t5 0', 2.6)],
    surprised: [petEyes(0, -3, 9.5, 12) + petLn('M-24-21Q-16-28-8-21M8-21Q16-28 24-21', 2.6), '<ellipse cy="20" rx="5.5" ry="7" fill="var(--pc-e)"/>'],
    proud: [petLn('M-23-2Q-16-10-9-2M9-2Q16-10 23-2', 3.6) + petLn('M-24-14L-10-16M24-14L10-16', 2.4), petLn('M-11 14Q0 25 11 14', 3.4)],
  });
  const B = typeof PET_RIG != 'undefined' && PET_RIG.bird && PET_RIG.bird.face;
  if (B && typeof birdBeak == 'function') for (const [m, o] of [['sad', 0], ['mad', 0], ['scared', 3], ['surprised', 8], ['proud', 0]]) B[m] = [PET_FACE[m][0], birdBeak(o)];
}
const PKX_KINDS = ['dragon', 'dino', 'bird', 'ocean'];
const pkxPet = () => (typeof S != 'undefined' && S && PKX_KINDS.includes(S.pet) ? S.pet : 'dragon');
const pkxFriend = () => PKX_KINDS[(PKX_KINDS.indexOf(pkxPet()) + 1) % 4];
const pkxStage = k => (k == pkxPet() && typeof S != 'undefined' && S && typeof stage == 'function' ? stage(S.stars) : 2);
// a pet drawn as a group: feet at (x, ground), s of its 200 box; the little one (age 0) whatever the grade
function pkxPetG(kind, mood, x, gy, s, cls) {
  pkxMoods();
  const m = petSVG(kind, pkxStage(kind), mood, {age: 0}).match(/^<svg class="([^"]*)"[^>]*>([\s\S]*)<\/svg>$/);
  if (!m) return '';
  const g = `<g class="${m[1]}" transform="translate(${+(x - 100 * s).toFixed(1)} ${+(gy - 184 * s).toFixed(1)}) scale(${s})">${m[2]}</g>`;
  return cls ? `<g class="${cls}">${g}</g>` : g;
}
// the pet's head with a mood, as a choice picture (the face frame of the stage, zoomed)
function pkxFace(mood) {
  pkxMoods();
  const k = pkxPet(), st = pkxStage(k), P = PET_RIG[k].stages[petStageName(st)], h = P.head, s = h[2];
  const m = petSVG(k, st, mood, {age: 0}).match(/^<svg class="([^"]*)"[^>]*>([\s\S]*)<\/svg>$/);
  const vb = [h[0] - 52 * s, h[1] - 50 * s, 104 * s, 100 * s].map(v => +v.toFixed(1)).join(' ');
  return `<svg class="pkx-pic pkx-face" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="${m[1]}">${m[2]}</g>` +
    (mood == 'proud' ? `<g transform="translate(${+(h[0] + 30 * s).toFixed(1)} ${+(h[1] - 46 * s).toFixed(1)}) scale(${+(s * .4).toFixed(3)})">${PKN.A.sparkle}</g>` : '') + '</svg>';
}
const PKX_BG = {
  out: '<rect width="240" height="150" fill="var(--a-b1)"/><rect y="118" width="240" height="32" fill="var(--a-g1)"/><path fill="var(--a-g)" d="M0 118Q60 110 120 118T240 118V124H0Z"/>',
  in: '<rect width="240" height="150" fill="var(--a-m1)"/><rect y="124" width="240" height="26" fill="var(--a-t1)"/><rect y="122" width="240" height="4" fill="var(--a-t2)"/>' +
    '<rect x="16" y="18" width="44" height="36" rx="3" fill="var(--a-b1)" stroke="var(--a-w)" stroke-width="4"/>',
  dark: '<rect width="240" height="150" fill="var(--a-k)"/><rect y="124" width="240" height="26" fill="var(--a-k2)"/><circle cx="60" cy="30" r="2" fill="var(--a-y1)"/><circle cx="190" cy="22" r="2" fill="var(--a-y1)"/><circle cx="150" cy="44" r="1.6" fill="var(--a-y1)"/>',
  snow: '<rect width="240" height="150" fill="var(--a-b1)"/><path fill="var(--a-w)" d="M0 114Q60 104 120 114T240 112V150H0Z"/>',
  lab: '<rect width="240" height="150" fill="var(--a-m1)"/><rect y="128" width="240" height="22" fill="var(--a-t1)"/>',
};
// the scene: an svg that names what it shows (screen readers), with the pieces; class go (39z-pkx.css) shows the result
const pkxScene = (bg, body, label, cls = '') => `<svg class="art pkx-sc${cls ? ' ' + cls : ''}" viewBox="0 0 240 150" role="img" aria-label="${esc(label)}">${PKX_BG[bg] || ''}${body}</svg>`;
// a small picture of 160 x 110 (a choice)
const pkxMini = (bg, body, vb) => `<svg class="art pkx-pic${vb ? '' : ' pkx-mini'}" viewBox="${vb || '0 0 160 110'}" aria-hidden="true" focusable="false">${bg}${body}</svg>`;
const pkxHint = (pic, line) => PK.hint(`<div class="pkhint pkx-hint">${pic}${pkTxt(esc(line))}</div>`, line);
const pkxPic = n => `<svg class="art pkx-pic" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${pkxArt(n)}</svg>`;
const pkxOne = (o) => pkQ(Object.assign({kind: 'choice', cls: 'pics pkx-ch', pkxa: 1, aw: 700}, o));

// ---- Feelings ----
function pkxFeelQ() {
  const N = petN(), it = pick(PKX_FEEL), [id, f, bg, props, fr, px] = it, other = pick(PKN.NOT[f]);
  const x = px || 70, pet = pkxPet(), sit = PKXW.sit[id](N);
  let body = props.map(p => pkxP(p[0], p[1], p[2], p[3], p[4])).join('');
  if (fr) body += id == 'bye' ? pkxPetG(pkxFriend(), fr, 150, 132, .22) : pkxPetG(pkxFriend(), fr, 196, 134, .36);
  const s = id == 'slide' ? .26 : .45, gy = id == 'slide' ? 44 : 134;
  body += pkxPetG(pet, 'idle', x, gy, s, 'pkx-a') + pkxPetG(pet, f, x, gy, s, 'pkx-b');
  if (id == 'dark') body = `<g opacity=".55">${body}</g>`;
  const ch = shuffle([f, other]), after = PKXW.feels(N, PKXW.fn[f]);
  return pkxOne({
    ans: f, choices: ch.map(v => ({v, l: pkxFace(v), h: true, al: PKXW.fn[v]})),
    html: pkxScene(bg, body, sit, 'pkx-feel') + pkTxt(esc(PKXW.ask(N))), say: sit + ' ' + PKXW.ask(N), after,
    hint: pkxHint(pkxFace(f), after), label: 'feel ' + id, pkxi: id,
  });
}
// the two small pictures of a kind item: the kind thing (both happy, a heart) and the other (the friend sad, the pet away or keeping it)
function pkxActPics(act, th) {
  const P = pkxPet(), Fk = pkxFriend(), bg = '<rect width="160" height="110" fill="var(--a-m1)"/><rect y="92" width="160" height="18" fill="var(--a-g1)"/>';
  const me = (m, x, s = .4) => pkxPetG(P, m, x, 104, s), fr = (m, x, s = .4) => pkxPetG(Fk, m, x, 104, s), heart = pkxP('heart', 80, 16, 26);
  let good, bad;
  if (act == 'share') {
    good = me('happy', 38) + fr('happy', 122) + pkxP(th, 64, 70, 22) + pkxP(th, 96, 70, 22) + heart;
    bad = me('idle', 38) + fr('sad', 128) + pkxP(th, 64, 62, 22) + pkxP(th, 64, 80, 22, 20) + pkxP(th, 80, 74, 20, -20);
  } else if (act == 'turns') {
    good = me('happy', 36) + pkxP(th, 110, 62, 64) + fr('happy', 110, .3) + heart;
    bad = pkxP(th, 50, 62, 64) + me('idle', 50, .3) + fr('sad', 128);
  } else if (act == 'sorry') {
    good = me('sad', 52) + fr('happy', 108) + heart;
    bad = me('idle', 146, .28) + fr('sad', 64) + pkxP('zz', 128, 70, 20);
  } else {
    good = me('happy', 48) + fr('happy', 112) + (th == 'zz' ? '' : pkxP(th, 80, 76, 26)) + heart;
    bad = me('idle', 146, .28) + fr('sad', 64) + (th == 'zz' ? '' : pkxP(th, 98, 86, 24, 14)) + pkxP('zz', 128, 70, 20);
  }
  return [pkxMini(bg, good), pkxMini(bg, bad)];
}
function pkxKindQ() {
  const N = petN(), [id, act, bg, th] = pick(PKX_KIND), P = pkxPet(), Fk = pkxFriend(), sit = PKXW.kind[id](N), ask = PKXW.doAsk(N);
  let body = '';
  if (act == 'share') body = pkxP(th, 96, 104, 26) + pkxP(th, 110, 112, 26, 20) + pkxP(th, 100, 120, 24, -15);
  else if (act == 'turns') body = pkxP(th, 140, 86, 82);
  else if (th != 'zz') body = pkxP(th, 140, 112, 40, id == 'spill' ? 70 : 0);
  else body = pkxP('zz', 162, 112, 24);
  if (id == 'spill') body += '<ellipse cx="150" cy="130" rx="22" ry="5" fill="var(--a-w)"/>';
  const fy = id == 'fell' ? 140 : 134;
  body += pkxPetG(P, 'idle', 56, 134, .42) + pkxPetG(Fk, 'sad', 196, fy, .36, 'pkx-a') + pkxPetG(Fk, 'happy', 196, fy, .36, 'pkx-b') + pkxP('heart', 196, 30, 24, 0, 'pkx-h');
  const [good, bad] = pkxActPics(act, th), nm = PKXW.actName[act], after = PKXW.act[act];
  const ch = shuffle([{v: 'kind', l: good, h: true, al: nm[0]}, {v: 'not', l: bad, h: true, al: nm[1]}]);
  return pkxOne({
    ans: 'kind', choices: ch, html: pkxScene(bg, body, sit, 'pkx-feel') + pkTxt(esc(ask)), say: sit + ' ' + ask, after,
    hint: pkxHint(good, after), label: 'kind ' + id, pkxi: id,
  });
}

// ---- Little Scientist ----
const pkxTh = n => PKXW.thing[n];
// sink or float: the thing over a tank of water; go: it drops to the top of the water or to the bottom
const pkxTank = (body, w) => `<rect x="${w ? 30 : 10}" y="${w ? 56 : 30}" width="${w ? 180 : 80}" height="${w ? 80 : 62}" rx="6" fill="var(--a-w)" opacity=".5"/>` +
  `<rect x="${w ? 32 : 12}" y="${w ? 74 : 44}" width="${w ? 176 : 76}" height="${w ? 60 : 46}" rx="4" fill="var(--a-c1)" opacity=".9"/>${body}` +
  `<rect x="${w ? 32 : 12}" y="${w ? 74 : 44}" width="${w ? 176 : 76}" height="${w ? 60 : 46}" rx="4" fill="var(--a-c)" opacity=".25"/>` +
  `<rect x="${w ? 30 : 10}" y="${w ? 56 : 30}" width="${w ? 180 : 80}" height="${w ? 80 : 62}" rx="6" fill="none" stroke="var(--a-c2)" stroke-width="3"/>`;
function pkxSinkQ() {
  const [n, sk] = pick(PKX_SINK), x = pkxTh(n), sz = 48, dy = sk ? 82 : (n == 'feather' || n == 'leaf' ? 42 : 46);
  const body = `<g class="pkx-ob" style="--dy:${dy}px">${pkxP(n, 120, 22, sz)}</g>` + `<ellipse class="pkx-h" cx="120" cy="75" rx="34" ry="4" fill="none" stroke="var(--a-w)" stroke-width="2.4"/>`;
  const pic = d => pkxMini('', pkxTank(pkxP(n, 50, d ? 74 : 42, 34), 0), '6 6 88 88');
  const ch = shuffle([{v: 'sink', l: pic(1), h: true, al: PKXW.sinkName.sink}, {v: 'float', l: pic(0), h: true, al: PKXW.sinkName.float}]);
  const after = sk ? PKXW.sinks(x) : PKXW.floats(x), ask = PKXW.sinkAsk(x);
  return pkxOne({ans: sk ? 'sink' : 'float', choices: ch, html: pkxScene('lab', pkxTank(body, 1), ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pic(sk), after), label: 'sink ' + n, pkxi: n});
}
// hot or cold: the thing and a thermometer; go: the red line goes up (hot, steam) or down (cold, frost)
const pkxTherm = (x, y, h, lv, cls, st) => `<rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="7" fill="var(--a-w)" stroke="var(--a-e2)" stroke-width="2.4"/>` +
  `<circle cx="${x}" cy="${y + h + 4}" r="11" fill="var(--a-r)" stroke="var(--a-e2)" stroke-width="2.4"/>` +
  `<g${cls ? ` class="${cls}" style="${st}"` : ''}><rect x="${x - 3.5}" y="${y + h - lv}" width="7" height="${lv + 6}" rx="3.5" fill="var(--a-r)"/></g>`;
const pkxHC = hot => pkxMini('', hot
  ? pkxTherm(118, 10, 76, 70) + pkxP('fire', 56, 58, 70)
  : pkxTherm(118, 10, 76, 12) + pkxP('snowflake', 56, 58, 70), '16 4 120 100');
function pkxHotQ() {
  const [n, hot] = pick(PKX_HOT), x = pkxTh(n);
  const steam = hot ? '<path class="pkx-st" fill="none" stroke="var(--a-e1)" stroke-width="3" d="M70 42Q64 32 70 22Q76 12 70 4M96 40Q90 30 96 20Q102 10 96 2"/>'
    : pkxP('snowy', 84, 70, 90, 0, 'pkx-st');
  const body = pkxP(n, 84, 82, 84) + steam + pkxTherm(176, 24, 90, 34, 'pkx-th', `--th:${hot ? 2.4 : .3}`);
  const ask = PKXW.hotAsk(x), after = hot ? PKXW.isHot(x) : PKXW.isCold(x);
  const ch = shuffle([{v: 'hot', l: pkxHC(1), h: true, al: PKXW.hotName.hot}, {v: 'cold', l: pkxHC(0), h: true, al: PKXW.hotName.cold}]);
  return pkxOne({ans: hot ? 'hot' : 'cold', choices: ch, html: pkxScene('lab', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxHC(hot), after), label: 'hot ' + n, pkxi: n});
}
// which one is alive: a living thing and a thing that is not; go: the living one grows and a heart shows
function pkxAliveQ() {
  const a = pick(PKX_LIVE), b = pick(PKX_THING.filter(t => t != a)), L = coin(), xa = L ? 66 : 174, xb = L ? 174 : 66;
  const body = `<g class="pkx-gr">${pkxP(a, xa, 86, 82)}</g><g class="pkx-dim">${pkxP(b, xb, 86, 82)}</g>` + pkxP('heart', xa, 26, 26, 0, 'pkx-h');
  const ask = PKXW.aliveAsk, after = PKXW.alive(pkxTh(a));
  const ch = shuffle([{v: a, l: pkxPic(a), h: true, al: pkxTh(a)}, {v: b, l: pkxPic(b), h: true, al: pkxTh(b)}]);
  return pkxOne({ans: a, choices: ch, html: pkxScene('out', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxPic(a), after), label: 'alive ' + a + ' ' + b, pkxi: a});
}
// heavier or lighter: a balance with one thing on each pan; go: the heavy side goes down
function pkxHeavyQ() {
  const [h, l] = pick(PKX_HEAVY), hv = coin(), L = coin(), lt = L ? h : l, rt = L ? l : h, down = L ? 1 : -1;
  // POLISH (owner decision 2026-12-08: PREK-NEW balance): a pan hangs from its point on the beam and goes where that point goes when the
  // beam turns about (120, 52) (it moved straight down 16 px, so its strings left the beam a little); the beam turns by a, in degrees
  const a = down * -12, pan = (n, x, c) => `<g class="${c}" style="--dx:${((x - 120) * (Math.cos(a * Math.PI / 180) - 1)).toFixed(2)}px;--d:${((x - 120) * Math.sin(a * Math.PI / 180)).toFixed(2)}px"><path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M${x} 52L${x - 30} 96M${x} 52L${x + 30} 96"/>` +
    `<path fill="var(--a-e)" d="M${x - 36} 96H${x + 36}Q${x + 30} 108 ${x} 108Q${x - 30} 108 ${x - 36} 96Z"/>${pkxP(n, x, 72, 48)}</g>`;
  const body = '<path fill="var(--a-n2)" d="M112 134L120 60L128 134Z"/><rect x="88" y="130" width="64" height="8" rx="4" fill="var(--a-n)"/>' +
    `<g class="pkx-bm" style="--rot:${a}deg"><rect x="44" y="48" width="152" height="8" rx="4" fill="var(--a-n)"/></g><circle cx="120" cy="52" r="6" fill="var(--a-y2)"/>` +
    pan(lt, 50, 'pkx-pl') + pan(rt, 190, 'pkx-pr');
  const want = hv ? h : l, ask = hv ? PKXW.heavyAsk : PKXW.lightAsk, after = hv ? PKXW.heavier(pkxTh(h)) : PKXW.lighter(pkxTh(l));
  const ch = shuffle([{v: h, l: pkxPic(h), h: true, al: pkxTh(h)}, {v: l, l: pkxPic(l), h: true, al: pkxTh(l)}]);
  return pkxOne({ans: want, choices: ch, html: pkxScene('lab', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxPic(want), after), label: (hv ? 'heavy ' : 'light ') + h + ' ' + l, pkxi: h + ' ' + l});
}
// the generator of both stops (SK.feel.gen and SK.lsci.gen, 42-paths.js): feelings two in three, the kind thing one in three;
// the four science kinds alike
function pkxQ(k, lv) {
  if (k == 'feel') return rnd() < 2 / 3 ? pkxFeelQ() : pkxKindQ();
  return [pkxSinkQ, pkxHotQ, pkxAliveQ, pkxHeavyQ][Math.floor(rnd() * 4)]();
}
// ---- the hook: a tap on a choice of these stops shows the result (the scene's class go), right or wrong. A click listener in the
// capture phase (it runs before the choice's own handler, while the round is still open), so check() itself stays as it is ----
if (typeof document != 'undefined' && document.addEventListener && !PKN.on) {
  PKN.on = 1;
  document.addEventListener('click', e => {
    const b = e.target && e.target.closest && e.target.closest('.choices.pkx-ch .ch'), q = typeof G != 'undefined' && G && G.q;
    if (b && q && q.pkxa && !G.lock) { const s = document.querySelector('#prompt .pkx-sc'); if (s) s.classList.add('go'); }
  }, true);
}
/* ---------- PREK-NEW: the words of the two new Pre-K stops, Feelings (feel) and Little Scientist (lsci) ----------
   Part hints (with 39z-pkx.js). Every word here waits for the owner: the stops exist only with PKX_W1 (42-paths.js, false until
   approved; preview ?pkxwords=1 on localhost, 127.0.0.1 and *.vercel.app only, learnW1Preview). With the flag off no stop, no
   question and no word of this file reaches a child. All lines are spoken by the tablet voice (say()); none is recorded yet.
   n is the pet's name (petN()). The list for the owner is in the session's words.md. */
const PKXW = {
  stop: { feel: 'Feelings', lsci: 'Little Scientist' }, // the map stops' names (42-paths.js keeps the same two)
  // the feeling names: the choices' spoken names (screen readers) and the line after an answer
  fn: { happy: 'happy', sad: 'sad', mad: 'mad', scared: 'scared', surprised: 'surprised', proud: 'proud' },
  ask: n => `How does ${n} feel?`,
  feels: (n, f) => `${n} feels ${f}.`,
  // a situation, said before the question (one per item, 39z-pkx.js PKX_FEEL)
  sit: {
    gift: n => `${n} got a present!`,
    party: n => `It is ${n}'s birthday party!`,
    ball: n => `${n} plays ball with a friend.`,
    kite: n => `${n} flies a kite on a sunny day.`,
    puppy: n => `${n} gets to pet a puppy.`,
    icefall: () => 'Oh no! The ice cream fell on the ground.',
    balloon: () => 'Oh no! The balloon floated away.',
    rain: n => `It is raining. ${n} can't go out to play.`,
    bye: () => 'The friend has to go home now.',
    broke: () => 'Oh no! The toy car broke.',
    knock: n => `${n} built a tower. A friend knocked it down on purpose.`,
    grab: n => `A friend grabbed the ball from ${n}.`,
    scribble: n => `A friend scribbled on ${n}'s picture.`,
    mud: n => `A friend splashed mud on ${n}.`,
    storm: () => 'Boom! Thunder and lightning!',
    dog: n => `A big dog barks at ${n}.`,
    dark: () => 'The lights went out. It is very dark.',
    slide: n => `${n} is at the top of a very tall slide.`,
    surprise: () => 'Surprise! Friends jump out with balloons.',
    spring: n => `${n} opens a box and a toy pops out!`,
    frog: n => `A frog jumps right in front of ${n}!`,
    snow: n => `${n} wakes up. There is snow everywhere!`,
    tower: n => `${n} built a tall tower all alone.`,
    puzzle: n => `${n} worked hard and finished the puzzle!`,
    bike: n => `${n} learned to ride a bike!`,
  },
  // the kind or fair thing to do: the situation, the question, the line after, the two choices' spoken names
  doAsk: n => `What can ${n} do?`,
  kind: {
    crayon: n => `The friend has no crayons. ${n} has lots.`,
    cookie: n => `${n} has two cookies. The friend has none.`,
    grapes: n => `${n} has lots of grapes. The friend is hungry.`,
    swing: () => 'The friend wants a turn on the swing.',
    bike2: () => 'The friend wants a turn on the bike.',
    kite2: () => 'The friend wants a turn with the kite.',
    bump: n => `Oops! ${n} knocked down the friend's tower by accident.`,
    spill: n => `Oops! ${n} spilled the friend's milk.`,
    oops: n => `Oops! ${n} bumped into a friend.`,
    books: () => 'The friend dropped a lot of books.',
    fell: () => 'The friend fell down.',
    box: () => 'The friend is carrying a big, heavy box.',
  },
  act: { share: 'Sharing is kind.', turns: 'Taking turns is fair.', sorry: 'Saying sorry is kind.', help: 'Helping is kind.' },
  actName: { share: ['share', 'keep them'], turns: ['take turns', 'keep playing'], sorry: ['say sorry', 'walk away'], help: ['help', 'walk away'] },
  // Little Scientist
  sinkAsk: x => `Will the ${x} sink or float?`,
  sinks: x => `The ${x} sinks.`,
  floats: x => `The ${x} floats.`,
  sinkName: { sink: 'sink', float: 'float' },
  hotAsk: x => `Is the ${x} hot or cold?`,
  isHot: x => `The ${x} is hot.`,
  isCold: x => `The ${x} is cold.`,
  hotName: { hot: 'hot', cold: 'cold' },
  aliveAsk: 'Which one is alive?',
  alive: x => `The ${x} is alive. It grows!`,
  heavyAsk: 'Which one is heavier?',
  lightAsk: 'Which one is lighter?',
  heavier: x => `The ${x} is heavier.`,
  lighter: x => `The ${x} is lighter.`,
  // the things' names (the questions above, and the picture choices' spoken names)
  thing: {
    rock: 'rock', coin: 'coin', key: 'key', nail: 'nail', marble: 'marble', egg: 'egg', shell: 'shell', bell: 'bell', spoon: 'spoon',
    duck: 'duck', leaf: 'leaf', apple: 'apple', ball: 'ball', pumpkin: 'pumpkin', pencil: 'pencil', banana: 'banana', cork: 'cork',
    block: 'wood block', ice: 'ice cube', feather: 'feather', sponge: 'sponge',
    sun: 'sun', fire: 'fire', soup: 'soup', cocoa: 'cocoa', kettle: 'kettle', torch: 'torch', volcano: 'lava', candle: 'candle flame',
    snowman: 'snowman', snowflake: 'snowflake', icecream: 'ice cream', popsicle: 'ice pop', igloo: 'igloo', icicle: 'icicle',
    snowball: 'snowball',
    dog: 'dog', cat: 'cat', bird: 'bird', fish: 'fish', frog: 'frog', bee: 'bee', butterfly: 'butterfly', cow: 'cow', horse: 'horse',
    rabbit: 'rabbit', ladybug: 'ladybug', turtle: 'turtle', tree: 'tree', flower: 'flower', sunflower: 'sunflower',
    sheep: 'sheep', elephant: 'elephant', owl: 'owl', chick: 'chick', penguin: 'penguin', whale: 'whale', mouse: 'mouse',
    chair: 'chair', car: 'car', cup: 'cup', book: 'book', shoes: 'shoe', clock: 'clock', kite: 'kite', truck: 'truck', bike: 'bike',
    lamp: 'lamp', balloon: 'balloon', umbrella: 'umbrella', sock: 'sock', hat: 'hat', bus: 'bus',
    giraffe: 'giraffe', strawberry: 'strawberry', table: 'table', sofa: 'sofa', bed: 'bed', train: 'train', lion: 'lion',
    books: 'books', paper: 'paper', grapes: 'grapes', dinosaur: 'dinosaur',
  },
};
/* ---------- PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): K Discover pictures for Push, Pull & Stuff, Maps & Land and Our Community ----------
   Part hints (a Pre-K or K round or lesson waits for it: start() in 50-round.js, LS.start in 52-lesson.js), so none of these bytes load at
   start-up. Object art drawn in code like 16-art-a.js (64 x 64, light from the top left, the --a-* roles of 21-art.css, no emoji):
   materials and forces, landforms and map words, community helpers, needs and wants, and the pictures some K items already named
   but nobody had drawn (brick, sponge, mirror, desert, island, kangaroo, panda: they showed their emoji; the bald eagle is
   bald-eagle, for Pre-K and K only: ART.eagle stays undrawn on purpose, DRAW8 E1).
   PKCP maps a choice's words to its drawing. pkCpOn() gives every level 1 item of sci_phys, geo_world and civ whose choices all have
   one picture answers (cp, as R-01d's DISC_PIC does), only for a Pre-K or K child (a getter: 1st grade and up, and a save with no
   grade, draw exactly as before). bankYoung (37-bank.js) then asks a K child only pictured items (100% where 6 or more are pictured).
   A drawing that puts other drawings inside (a helper holding bread) reads them when it is first shown (getters on ART), since
   d-art-b.js and d-art-c.js may load after this part. */
const PKA = (() => {
  const f = c => `fill="var(--a-${c})"`;
  const P = (c, d, x = '') => `<path ${f(c)} d="${d}"${x}/>`;
  const L = (c, w, d, x = '') => `<path fill="none" stroke="var(--a-${c})" stroke-width="${w}" d="${d}"${x}/>`;
  const C = (c, x, y, r, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${f(c)}${o}/>`;
  const E = (c, x, y, rx, ry, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${f(c)}${o}/>`;
  const R = (c, x, y, w, h, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${f(c)}${o}/>`;
  const sh = (w = 22, y = 59) => E('k', 32, y, w, 2.4, ' opacity="0.1"');
  const shine = (x, y, a = -35) => E('w', x, y, 3.4, 1.5, ` opacity="0.75" transform="rotate(${a} ${x} ${y})"`);
  const put = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[n] || ''}</g>`;
  const A = {};
  // ---- forces ----
  const box = (x, y) => R('n2', x, y + 1.5, 22, 22, 3) + R('n', x, y, 22, 21, 3) + R('n1', x + 2, y + 2, 18, 5, 2) + L('n2', 1.6, `M${x + 3} ${y + 11}H${x + 19}`);
  const hand = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">` + P('s2', 'M-16 -4H-2Q4 -6 6 -2Q8 2 6 6Q4 9 -2 8H-16Z') + P('s', 'M-16 -3H-2Q3 -5 5 -1Q6 2 5 5Q3 7 -2 7H-16Z')
    + L('s2', 1.2, 'M0 -1H4M0 2.5H4.6') + R('b', -24, -5, 9, 14, 2) + '</g>';
  const arrow = (c, d) => L(c + '2', 4.4, d) + L(c, 3.2, d);
  A.push = sh(26) + box(30, 30) + hand(30, 41) + arrow('r', 'M30 20H52') + P('r', 'M58 20L50 14.5V25.5Z');
  A.pull = sh(26) + box(6, 30) + L('n3', 2.4, 'M28 41Q38 42 44 41') + hand(44, 41, 1) + arrow('r', 'M8 20H30') + P('r', 'M36 20L28 14.5V25.5Z');
  A.twist = sh(16) + R('c2', 18, 30, 28, 27, 6) + R('c1', 18.6, 30, 26, 25, 6, ' opacity="0.8"') + R('o', 20, 40, 24, 14, 4) + R('r2', 16, 20, 32, 11, 3) + R('r', 16, 19, 32, 9, 3)
    + L('r1', 1.6, 'M20 21.5H44') + L('r2', 1.4, 'M22 22V27M27 22V27M32 22V27M37 22V27M42 22V27') + L('b', 3.2, 'M12 14Q32 2 52 14') + P('b', 'M56 18L54 9L47 14Z');
  const ballAt = (x, y) => C('r2', x + .6, y + .8, 8) + C('r', x, y, 8) + L('w', 2, `M${x - 8} ${y}Q${x} ${y - 4} ${x + 8} ${y}`) + shine(x - 3, y - 4);
  A['fall-down'] = E('g', 32, 58, 26, 3) + ballAt(32, 12) + arrow('b', 'M32 24V44') + P('b', 'M32 52L26 43H38Z');
  A['go-up'] = E('g', 32, 58, 26, 3) + ballAt(32, 46) + arrow('b', 'M32 34V16') + P('b', 'M32 7L26 16H38Z');
  A['go-side'] = E('g', 32, 58, 26, 3) + ballAt(12, 32) + arrow('b', 'M24 32H46') + P('b', 'M55 32L46 26V38Z');
  // ---- stuff ----
  A.pillow = sh(26) + P('v2', 'M8 22Q5 14 12 13Q32 17 52 13Q59 14 56 22Q53 36 56 50Q59 57 52 56Q32 52 12 56Q5 57 8 50Q11 36 8 22Z')
    + P('v', 'M9 22Q7 15 13 14.5Q32 18 51 14.5Q57 15 54.5 22Q51.5 35 54.5 48Q56 54 50 53.5Q32 50 14 53.5Q8 54 9.5 48Q12.5 35 9 22Z')
    + P('v1', 'M14 20Q32 23 48 20Q44 26 32 26Q20 26 14 20Z', ' opacity="0.8"') + L('v2', 1.4, 'M20 34Q32 37 44 34');
  const bricks = (x0, y0, cols, rows) => { let s = R('e1', x0, y0, cols * 14, rows * 9, 2); for (let r = 0; r < rows; r++) for (let c = 0; c < cols + 1; c++) {
    const x = x0 + c * 14 - (r % 2 ? 7 : 0), w = Math.min(13, x0 + cols * 14 - x - 1, x + 13 - x0);
    if (w > 2) s += R(r % 2 ? 'r2' : 'r', Math.max(x, x0), y0 + r * 9 + .5, w, 8, 1); } return s; };
  A.brick = sh(26) + bricks(6, 12, 4, 5);
  A.sponge = sh(22) + P('y2', 'M10 26Q9 20 15 19H50Q56 20 55 26V46Q55 52 49 52H16Q10 52 10 46Z') + P('y', 'M10 24Q10 18 16 18H49Q55 18 54 24V44Q54 49 48 49H16Q10 49 10 44Z')
    + C('y2', 20, 28, 2.6) + C('y2', 31, 25, 1.8) + C('y2', 42, 30, 3) + C('y2', 25, 39, 2) + C('y2', 38, 42, 2.4) + C('y2', 47, 39, 1.6) + C('y2', 16, 42, 1.4) + R('y1', 14, 21, 20, 3, 1.5, ' opacity="0.8"');
  A.mirror = sh(14) + R('n2', 28, 50, 8, 9, 2) + E('n2', 32, 29, 19, 24) + E('n', 31.4, 28.4, 18, 23) + E('c1', 32, 28.4, 14, 19) + P('w', 'M23 18Q27 12 33 11L22 30Q20 24 23 18Z', ' opacity="0.85"') + P('w', 'M38 14L41 16L28 42L25 40Z', ' opacity="0.6"');
  A.towel = sh(24) + R('b2', 10, 18, 44, 38, 4) + R('b', 10, 16, 44, 36, 4) + R('w', 10, 24, 44, 5) + R('w', 10, 40, 44, 5) + R('b1', 10, 16, 44, 4, 2, ' opacity="0.8"') + P('b2', 'M10 46H54V52Q54 56 50 56H14Q10 56 10 52Z');
  A['rubber-band'] = sh(20) + E('r2', 32, 35, 22, 15) + E('w', 32, 35, 17.5, 10.5) + L('r', 3.4, 'M11 34Q12 21 32 20Q52 21 53 34Q52 48 32 49Q12 48 11 34Z') + L('r1', 1.4, 'M16 28Q22 22 32 22', ' opacity="0.9"');
  A.glass = sh(14) + P('c2', 'M16 10H48L44 56Q44 58 42 58H22Q20 58 20 56Z', ' opacity="0.55"') + P('c1', 'M17.5 11.5H46.5L42.6 55.6H21.4Z', ' opacity="0.7"') + E('c2', 32, 10.5, 16, 2.6) + P('w', 'M21 15H25L25.6 50H23Z', ' opacity="0.8"');
  A.key = sh(20) + C('y2', 19, 29, 12.6) + C('y', 18.4, 28.2, 12) + C('w', 18, 28, 4.6) + R('y2', 28, 27, 28, 7, 2) + R('y', 28, 25.6, 28, 6.4, 2) + R('y', 44, 30, 4.4, 9, 1) + R('y', 51, 30, 4.4, 7, 1) + shine(13, 22);
  A.feather = sh(18) + L('t3', 2.2, 'M14 56Q28 36 48 10') + P('m1', 'M48 10Q57 16 50 30Q44 42 30 46Q26 47 21 48Q28 38 34 30Q40 20 48 10Z') + P('m2', 'M48 10Q36 12 28 24Q22 34 21 48Q26 40 32 32Q40 22 48 10Z')
    + L('m3', 1.2, 'M40 22L48 22M35 29L45 31M30 36L40 39M33 24L30 18M29 31L24 26', ' opacity="0.8"');
  A.bottle = sh(14) + R('c2', 26, 4, 12, 7, 2) + P('c2', 'M26 10H38V18Q48 22 48 32V54Q48 59 43 59H21Q16 59 16 54V32Q16 22 26 18Z', ' opacity="0.6"')
    + P('c1', 'M27.5 11H36.5V19Q46.5 23 46.5 32V53.5Q46.5 57.5 42.5 57.5H21.5Q17.5 57.5 17.5 53.5V32Q17.5 23 27.5 19Z', ' opacity="0.7"') + P('w', 'M21 30Q22 25 26 23V52H22Z', ' opacity="0.75"');
  A.flashlight = sh(24) + P('y1', 'M38 22L62 8V48L38 34Z', ' opacity="0.75"') + R('e3', 6, 22, 24, 14, 4) + R('e2', 6, 21, 24, 13, 4) + P('e2', 'M28 18H36Q40 18 40 22V34Q40 38 36 38H28Z') + R('y', 37, 21, 3.4, 15, 1)
    + R('r', 14, 24, 7, 5, 2) + R('e1', 9, 23, 16, 2.6, 1.3, ' opacity="0.8"');
  A.blanket = sh(26) + R('p2', 6, 22, 52, 34, 5) + R('p', 6, 20, 52, 33, 5) + R('p1', 6, 20, 26, 16.5, 5) + R('p1', 32, 36.5, 26, 16.5, 5) + L('p3', 1.4, 'M8 36.5H56M32 22V51', ' stroke-dasharray="2 2"') + P('p2', 'M6 44H58V50Q58 56 52 56H12Q6 56 6 50Z', ' opacity="0.6"');
  A.rug = E('k', 32, 48, 28, 6, ' opacity="0.1"') + P('r2', 'M8 30L56 30L60 46L4 46Z') + P('r', 'M8 28L56 28L59.4 43L4.6 43Z') + P('y', 'M14 31L50 31L52.6 40L11.4 40Z') + P('r', 'M32 32L40 35.5L32 39L24 35.5Z')
    + L('y2', 1.4, 'M6 46V50M12 46V50M18 46V50M24 46V50M30 46V50M36 46V50M42 46V50M48 46V50M54 46V50M58 46V50');
  A.rattle = sh(16) + R('t2', 29, 34, 7, 24, 3) + R('t', 29, 34, 6, 23, 3) + C('p2', 33, 23, 15) + C('p', 32, 22, 14.4) + C('y', 26, 18, 2.6) + C('b', 36, 26, 2.6) + C('g', 37, 15, 2.2) + C('w', 28, 28, 1.8) + R('y', 25, 36, 15, 4, 2) + shine(25, 13);
  A.block = sh(20, 58) + P('b2', 'M32 50L54 40V18L32 28Z') + P('b', 'M10 18L32 28V50L10 40Z') + P('b1', 'M10 18L32 8L54 18L32 28Z') + E('y', 21, 34, 5, 6, ' transform="skewY(24) translate(0 -9.4)"')
    + P('r', 'M43 28L49 36L37 39Z') + C('g', 32, 18, 4, ' transform="scale(1 .55) translate(0 14.7)"');
  A.juice = sh(14) + P('w2', 'M17 14H47L43 56Q43 58 41 58H23Q21 58 21 56Z') + P('o', 'M18.6 24H45.4L42 55.6H22Z') + E('o1', 32, 24, 13.4, 2.2) + L('g', 2.4, 'M40 6L36 26') + P('w', 'M22 26H25.6L26 52H23.6Z', ' opacity="0.6"') + C('y', 46, 15, 6) + C('y1', 46, 15, 4);
  A.ice = sh(18) + P('c2', 'M32 54L52 45V22L32 31Z', ' opacity="0.85"') + P('c', 'M12 22L32 31V54L12 45Z', ' opacity="0.85"') + P('c1', 'M12 22L32 13L52 22L32 31Z') + P('w', 'M16 27L20 28.8V40L16 38.2Z', ' opacity="0.8"') + P('w', 'M24 20L31 17L34 18.4L27 21.6Z', ' opacity="0.9"');
  A.honey = sh(18) + R('y3', 14, 20, 36, 38, 8) + R('y2', 14, 19, 35, 37, 8) + R('y', 17, 22, 29, 29, 6) + R('n2', 16, 11, 32, 10, 3) + R('n', 16, 10, 32, 9, 3) + P('y2', 'M22 19V24Q22 27 24 27Q26 27 26 24V19Z') + P('y2', 'M36 19V29Q36 32 38 32Q40 32 40 29V19Z') + shine(23, 34, -70);
  A.cotton = sh(16) + [[22, 32, 10], [34, 25, 11], [44, 34, 10], [32, 40, 12], [28, 34, 9]].map(([x, y, r]) => C('e1', x, y, r + 1.4)).join('') + C('w', 22, 32, 10) + C('w', 34, 25, 11) + C('w', 44, 34, 10) + C('w', 32, 40, 12) + C('w2', 38, 44, 7) + C('w', 28, 34, 9) + C('w3', 40, 30, 2, ' opacity="0.6"') + C('w3', 26, 40, 2.4, ' opacity="0.6"');
  // ---- land and water: a scene in a rounded frame ----
  const scene = (sky, body) => R('b3', 4, 6, 56, 52, 8, ' opacity="0.25"') + R(sky, 4, 4, 56, 52, 8) + body;
  const sea = (y) => P('b', `M4 ${y}H60V48Q60 56 52 56H12Q4 56 4 48Z`) + L('b1', 1.6, `M10 ${y + 6}Q13 ${y + 4} 16 ${y + 6}M30 ${y + 11}Q33 ${y + 9} 36 ${y + 11}M46 ${y + 5}Q49 ${y + 3} 52 ${y + 5}`);
  const grass = y => P('g', `M4 ${y}H60V48Q60 56 52 56H12Q4 56 4 48Z`);
  A.mountain = scene('b1', grass(46) + P('e2', 'M8 48L30 10L54 48Z') + P('e1', 'M8 48L30 10L28 48Z') + P('w', 'M23.5 21L30 10L36.8 21.6L33 19.6L30 22.4L26.6 19.6Z') + P('g2', 'M4 46Q20 42 32 46Q46 50 60 45V50H4Z'));
  A.hill = scene('b1', P('g2', 'M4 46Q32 18 60 46V48Q60 56 52 56H12Q4 56 4 48Z') + P('g', 'M4 47Q30 21 60 47V48Q60 56 52 56H12Q4 56 4 48Z') + P('g1', 'M16 38Q26 28 36 28Q24 32 20 40Z', ' opacity="0.7"') + C('y', 50, 14, 5));
  A.valley = scene('b1', P('e2', 'M4 50V22L22 8L30 44Z') + P('e2', 'M60 50V20L42 10L34 44Z') + P('e1', 'M4 50V22L22 8L18 46Z') + P('g', 'M4 48Q32 34 60 48Q60 56 52 56H12Q4 56 4 48Z') + L('b', 3, 'M32 40Q28 46 34 50Q38 53 34 56'));
  A.island = scene('b1', sea(36) + E('t', 32, 40, 18, 7) + E('t1', 30, 38.6, 15, 5) + L('n', 2.6, 'M33 38Q34 26 30 16') + P('g', 'M30 16Q20 12 14 18Q22 15 30 18Q24 22 22 28Q28 21 31 18Q36 22 38 28Q37 20 32 17Q40 14 46 18Q40 11 30 16Z'));
  A.lake = scene('g1', grass(30) + E('b2', 32, 41, 20, 9) + E('b', 32, 40, 19, 8) + L('b1', 1.6, 'M22 38Q25 36 28 38M36 42Q39 40 42 42') + C('g2', 12, 26, 5) + R('n', 11, 28, 2, 4) + C('g2', 52, 25, 5) + R('n', 51, 27, 2, 4));
  A.plain = scene('b1', grass(32) + P('g1', 'M4 32H60V36H4Z') + L('g2', 1.4, 'M10 44L12 40L14 44M24 50L26 46L28 50M40 42L42 38L44 42M50 50L52 46L54 50M18 38L19.6 35L21 38') + C('y', 14, 16, 5) + E('w', 44, 16, 8, 3.4));
  A.desert = scene('y1', P('t', 'M4 40Q20 30 36 38Q48 32 60 36V48Q60 56 52 56H12Q4 56 4 48Z') + P('t1', 'M4 46Q24 40 42 48Q52 44 60 46V48Q60 56 52 56H12Q4 56 4 48Z') + C('y', 48, 15, 6)
    + R('g2', 17, 22, 6, 22, 3) + R('g', 17, 22, 5, 21, 2.5) + L('g', 4, 'M18 34H12V27M22 31H27V25'));
  A.river = scene('g1', grass(4) + P('b', 'M26 4H38Q34 16 42 26Q50 38 38 46Q32 51 34 56H20Q18 48 26 42Q34 36 28 26Q20 14 26 4Z') + L('b1', 1.6, 'M31 10Q30 16 34 22M34 34Q36 38 31 43')
    + C('g2', 12, 20, 5) + R('n', 11, 23, 2, 4) + C('g2', 52, 44, 5) + R('n', 51, 47, 2, 4));
  A.ocean = scene('b1', sea(26) + L('w', 1.6, 'M8 26Q14 22 20 26Q26 22 32 26Q38 22 44 26Q50 22 56 26') + C('y', 46, 13, 5) + P('w', 'M12 14Q16 10 20 14Q24 12 26 15H12Z'));
  A.waterfall = scene('b1', P('e2', 'M4 12H28V56H12Q4 56 4 48Z') + P('e1', 'M4 12H28V16H4Z') + P('b1', 'M28 16H36V48H28Z') + L('w', 1.4, 'M30 18V46M33.5 18V46') + P('b', 'M20 46Q32 42 60 46V48Q60 56 52 56H20Z') + E('w', 32, 47, 8, 2.4, ' opacity="0.8"') + P('g', 'M36 16H60V20H36Z'));
  A.pond = scene('g1', grass(28) + E('b2', 32, 41, 16, 8) + E('b', 32, 40, 15, 7) + E('g2', 26, 38, 4, 1.6) + L('g2', 1.8, 'M46 40V30M49 41V32') + E('n', 46, 29, 1.6, 3) + E('n', 49, 31, 1.6, 3));
  A.farm = scene('b1', grass(40) + P('r2', 'M14 44V26L24 18L34 26V44Z') + P('r', 'M15 44V26.5L24 19.5L33 26.5V44Z') + R('w', 20, 32, 8, 12) + L('r2', 1.4, 'M20 32L28 44M28 32L20 44') + P('n', 'M12 27L24 17L36 27L34 28L24 20L14 28Z')
    + R('e1', 40, 22, 8, 22, 4) + E('e', 44, 22, 4, 2) + L('n', 1.4, 'M36 48H58M38 46V50M44 46V50M50 46V50M56 46V50'));
  A.city = scene('b1', R('e1', 6, 26, 12, 30) + R('e', 20, 14, 12, 42) + R('e2', 34, 22, 10, 34) + R('e1', 46, 30, 12, 26)
    + [[8, 30], [8, 38], [22, 18], [22, 26], [22, 34], [36, 26], [36, 34], [48, 34], [48, 42], [12, 46], [26, 44], [52, 50]].map(([x, y]) => R('y1', x, y, 3, 4)).join(''));
  // ---- map words ----
  const rose = d => { const arm = (k, p) => P(k == d ? 'r' : 'e1', p); return sh(20) + C('n2', 32.6, 32.6, 26) + C('n', 32, 32, 25) + C('m1', 32, 32, 21)
    + arm('w', 'M32 28L6 32L32 36Z') + arm('e', 'M32 28L58 32L32 36Z') + arm('s', 'M28 32L32 58L36 32Z') + arm('n', 'M28 32L32 6L36 32Z')
    + ({n: P('r2', 'M32 6L36 32H32Z'), s: P('r2', 'M32 58L36 32H32Z'), e: P('r2', 'M58 32L32 36V32Z'), w: P('r2', 'M6 32L32 36V32Z')})[d] + C('k2', 32, 32, 2.6); };
  for (const d of 'nsew') A['dir-' + d] = rose(d);
  A.compass = rose('n'); // the tool (compass-rose of d-art-g.js is in the part teaches, which a round may not have)
  const sheet = (side) => { const b = {top: [8, 8, 48, 6], bottom: [8, 50, 48, 6], left: [8, 8, 6, 48], right: [50, 8, 6, 48]}[side];
    return sh(24, 60) + R('m3', 9, 10, 48, 48, 3) + R('m1', 8, 8, 48, 48, 3) + L('t2', 2, 'M14 44Q24 34 34 38Q44 42 50 26', ' stroke-dasharray="3 3"') + C('g', 20, 22, 4) + R('n', 19.2, 24, 1.6, 4) + C('b1', 42, 44, 4)
      + R('r', ...b, 2) + ({top: P('r', 'M32 16L27 22H37Z'), bottom: P('r', 'M32 48L27 42H37Z'), left: P('r', 'M16 32L22 27V37Z'), right: P('r', 'M48 32L42 27V37Z')})[side]; };
  for (const s of ['top', 'bottom', 'left', 'right']) A['edge-' + s] = sheet(s);
  A.ruler = sh(26, 46) + P('y2', 'M6 26L58 26V42L6 42Z') + R('y', 6, 24, 52, 16, 2) + L('y3', 1.4, 'M10 24V32M15 24V29M20 24V32M25 24V29M30 24V34M35 24V29M40 24V32M45 24V29M50 24V32M55 24V29') + R('y1', 8, 36, 48, 2, 1, ' opacity="0.8"');
  A.scale = sh(22) + R('e2', 30, 14, 4, 40, 2) + R('e2', 20, 54, 24, 5, 2) + L('e3', 2.4, 'M10 20H54') + C('y', 32, 14, 3.4) + L('e2', 1.2, 'M10 20L4 36M10 20L16 36M54 20L48 36M54 20L60 36')
    + P('y2', 'M3 36H17Q16 42 10 42Q4 42 3 36Z') + P('y2', 'M47 36H61Q60 42 54 42Q48 42 47 36Z');
  // ---- helpers of the community: a person, their hat and what they hold ----
  const person = (shirt, hat, prop, o = {}) => sh(20, 61) + P(shirt + '2', 'M10 62Q10 44 22 41H42Q54 44 54 62Z') + P(shirt, 'M12 62Q12 46 23 43H41Q52 46 52 62Z') + (o.coat || '')
    + R('s2', 28.6, 36, 7, 7, 2) + C('n3', 32, 25, 11.6) + C('s', 32, 27, 10.4) + C('k2', 28.2, 27, 1.3) + C('k2', 35.8, 27, 1.3) + L('k2', 1.3, 'M28.8 31.4Q32 34 35.2 31.4') + E('p1', 26, 30.4, 1.8, 1, ' opacity="0.7"') + E('p1', 38, 30.4, 1.8, 1, ' opacity="0.7"')
    + (hat || '') + (prop || '');
  const cap = c => P(c + '2', 'M20 22Q20 12 32 12Q44 12 44 22Z') + P(c, 'M21 21Q21 13 32 13Q43 13 43 21Z') + P(c + '2', 'M20 21H48Q48 24 44 24H20Z');
  const chefHat = P('w3', 'M22 20V12Q16 10 18 5Q21 1 26 4Q29 0 34 2Q38 0 42 4Q47 2 47 8Q47 11 42 12V20Z') + P('w', 'M23 19V11.6Q18 10 19.4 6Q22 2.6 26.4 5.4Q29 1.6 33.6 3.4Q37.6 1.6 41 5.4Q45.4 4 45.4 8Q45 10.6 41 11.6V19Z') + R('w2', 22, 17, 20, 4, 1);
  const badge = c => P(c, 'M42 48L43.4 51L46.6 51.3L44.2 53.4L45 56.6L42 55L39 56.6L39.8 53.4L37.4 51.3L40.6 51Z');
  A.firefighter = person('y2', P('r2', 'M16 22Q16 9 32 9Q48 9 48 22Z') + P('r', 'M17.6 21Q17.6 10.6 32 10.6Q46.4 10.6 46.4 21Z') + P('r2', 'M12 21H52Q52 25 48 25H16Q12 25 12 21Z') + R('y', 29, 12, 6, 7, 1.5),
    L('w', 2.6, 'M14 52H50') + L('k2', 1, 'M14 50.6H50M14 53.4H50', ' opacity="0.25"'));
  A.police = person('b2', cap('b3') + C('y', 32, 16.5, 2.4), badge('y') + L('b3', 1.2, 'M32 44V62'));
  A.pilot = () => person('w2', cap('b3') + L('y', 1.6, 'M27 17H37') + C('y', 32, 17, 1.6), R('b3', 40, 48, 8, 2, 1) + L('y', 1.6, 'M38 49H50') + put('plane', 44, 2, .3));
  A.farmer = person('b', P('t2', 'M10 21Q10 18 16 18H48Q54 18 54 21Q54 24 48 24H16Q10 24 10 21Z') + P('t', 'M21 19Q21 8 32 8Q43 8 43 19Z') + R('r', 21, 16, 22, 3),
    R('r', 12, 44, 8, 18) + R('r', 44, 44, 8, 18) + L('r2', 1.4, 'M12 50H20M12 56H20M44 50H52M44 56H52') + C('y', 26, 50, 1.6) + C('y', 38, 50, 1.6) + L('g', 2, 'M56 62V40') + P('y', 'M56 40Q52 34 56 28Q60 34 56 40Z'));
  A.baker = () => person('w2', chefHat, put('bread', 36, 40, .38));
  A.chef = person('w2', chefHat, L('e2', 3, 'M54 46L62 40') + E('e2', 48, 48, 9, 4) + E('e1', 47.4, 47, 8, 3) + C('k2', 22, 50, 1.4) + C('k2', 22, 55, 1.4));
  A.painter = person('o', P('r2', 'M18 20Q18 11 32 11Q46 13 46 20Z') + C('r', 32, 10, 2), E('n1', 46, 52, 10, 6) + C('r', 42, 50, 1.8) + C('b', 47, 49, 1.8) + C('y', 51, 52, 1.8) + C('g', 45, 55, 1.6) + L('n2', 2, 'M16 62L24 46') + P('b', 'M24 46L26 41L27 47Z'));
  const coat = P('w', 'M12 62Q12 46 23 43H28L32 52L36 43H41Q52 46 52 62Z') + L('w3', 1.2, 'M32 52V62');
  A.doctor = person('b1', '', L('e3', 1.8, 'M25 43Q23 54 30 56M39 43Q41 54 34 56') + C('e2', 32, 57, 2.6) + C('e1', 32, 57, 1.4), {coat});
  A.dentist = () => person('c1', '', put('tooth', 40, 40, .34), {coat});
  A.teacher = person('v', P('n3', 'M20.4 30Q18 14 32 13Q46 14 43.6 30Q43 21 38 18H26Q21 21 20.4 30Z'), R('n', 40, 36, 22, 18, 2) + R('g3', 42, 38, 18, 14, 1) + L('w', 1.2, 'M45 42H55M45 46H52') + L('n2', 2, 'M38 50L46 44'));
  A.librarian = () => person('g', P('n3', 'M20 30Q18 14 32 13Q46 14 44 30Q43 21 38 18H26Q21 21 20 30Z') + L('k2', 1.2, 'M26 27H30M34 27H38M30 27H34', ' opacity="0.8"') + C('w', 28.2, 27, 2.6, ' fill-opacity="0.2" stroke="var(--a-k2)" stroke-width="1"') + C('w', 35.8, 27, 2.6, ' fill-opacity="0.2" stroke="var(--a-k2)" stroke-width="1"'), put('books', 34, 36, .42));
  A.vet = () => person('c', cap('c2'), put('dog', 34, 34, .45));
  A.builder = person('o', P('y2', 'M17 22Q17 9 32 9Q47 9 47 22Z') + P('y', 'M18.4 21Q18.4 10.4 32 10.4Q45.6 10.4 45.6 21Z') + P('y2', 'M14 21H50Q50 24.4 46 24.4H18Q14 24.4 14 21Z') + R('y1', 30, 10, 4, 11, 2),
    L('y', 3, 'M20 44V62M44 44V62') + L('n', 3, 'M52 62L58 46') + R('e2', 52, 42, 11, 6, 1.5));
  A['mail-carrier'] = () => person('b1', cap('b2'), L('n2', 2, 'M22 43L44 58') + R('n', 38, 50, 16, 12, 2) + R('n1', 38, 50, 16, 4, 2) + put('mail', 40, 39, .25));
  A['bus-driver'] = () => person('b2', cap('e2'), put('bus', 36, 40, .38));
  A['trash-worker'] = person('o', cap('g2'), L('y', 3, 'M20 44V62M44 44V62') + R('g2', 44, 42, 16, 20, 2) + R('g', 43, 40, 18, 4, 1.5) + L('g2', 1.4, 'M48 46V58M52 46V58M56 46V58'));
  // ---- colours, symbols, needs and wants ----
  const splat = c => sh(20) + P(c + '2', 'M32 9Q40 8 42 15Q50 12 53 19Q57 26 51 31Q58 37 52 44Q48 51 41 48Q37 56 29 53Q21 56 18 48Q9 49 9 41Q6 34 13 30Q8 22 15 17Q20 11 26 14Q27 9 32 9Z')
    + P(c, 'M32 10.6Q39 10 41 16.6Q48.6 14 51.4 20Q55 26 49.4 31Q56 36.6 50.6 43Q47 49 40.6 46.4Q36.6 54 29.4 51.4Q22 54 19.4 46.6Q11 47.6 11 41Q8.4 34.6 15 30.4Q10.4 23 16.4 18.4Q21 13 26.6 15.6Q27.6 10.6 32 10.6Z') + shine(22, 22, -40);
  for (const c of [['blue', 'b'], ['green', 'g'], ['yellow', 'y'], ['black', 'k2']]) A['paint-' + c[0]] = splat(c[1]);
  A['bald-eagle'] = sh(18) + P('n2', 'M10 30Q20 18 32 26Q44 18 54 30Q46 30 42 36L40 52H24L22 36Q18 30 10 30Z') + P('n', 'M14 31Q22 23 30 29L26 48H25L23 36Q20 32 14 31Z') + P('n', 'M50 31Q42 23 34 29L38 48H39L41 36Q44 32 50 31Z')
    + C('w', 32, 20, 9) + C('w2', 33, 22, 6, ' opacity="0.6"') + P('y', 'M36 20L44 22L38 26Z') + P('y2', 'M38 24L44 22L40 27Z') + C('k2', 34.6, 18, 1.4) + L('y', 2, 'M28 52V58M36 52V58');
  A.kangaroo = sh(24) + L('n2', 5, 'M24 46Q10 50 6 58') + E('n', 30, 40, 12, 14) + E('t', 32, 44, 6, 7) + C('n', 40, 22, 8) + P('n', 'M36 16L34 4L40 13Z') + P('n2', 'M42 15L46 4L46 15Z') + E('n', 47, 25, 6, 4) + C('k2', 42, 20, 1.3) + C('k2', 52.4, 24.6, 1.4)
    + L('n2', 4, 'M38 46L42 58H50') + L('n2', 3, 'M38 32L44 38');
  A.panda = sh(22) + E('w2', 32, 46, 18, 13) + E('k2', 18, 54, 6, 5) + E('k2', 46, 54, 6, 5) + E('k2', 32, 40, 17, 5) + C('k2', 18, 14, 6) + C('k2', 46, 14, 6) + C('w', 32, 26, 15)
    + E('k2', 25, 25, 4.4, 5.6, ' transform="rotate(25 25 25)"') + E('k2', 39, 25, 4.4, 5.6, ' transform="rotate(-25 39 25)"') + C('w', 25.6, 24, 1.4) + C('w', 38.4, 24, 1.4) + E('k2', 32, 31, 2.6, 1.8) + L('k2', 1.2, 'M29 34Q32 36 35 34');
  A.teddy = sh(20) + C('n2', 18, 14, 6) + C('n2', 46, 14, 6) + C('t', 18, 14, 3) + C('t', 46, 14, 3) + E('n', 32, 46, 15, 13) + E('t', 32, 48, 8, 7) + C('n2', 15, 56, 6) + C('n2', 49, 56, 6) + C('n', 32, 25, 13)
    + E('t', 32, 30, 6, 4.6) + E('k2', 32, 28, 2.4, 1.6) + C('k2', 27, 22, 1.6) + C('k2', 37, 22, 1.6) + L('k2', 1.2, 'M30 32Q32 33.6 34 32') + P('r', 'M26 38L32 41L38 38L38 44L32 41L26 44Z');
  A.food = () => sh(26, 55) + E('w3', 32, 46, 27, 9) + E('w', 32, 44.6, 26, 8) + E('w2', 32, 44.6, 18, 5) + put('apple', 8, 18, .45) + put('bread', 28, 22, .5);
  A.sneakers = sh(26, 54) + P('p2', 'M6 50V34Q6 28 12 28H24Q28 34 36 36L50 38Q58 40 58 46V50Z') + P('p', 'M7 46V33Q7 29 12 29H23Q28 35 36 37L49 39Q57 41 57 46Z') + R('w', 5, 46, 54, 6, 3)
    + L('w', 1.6, 'M22 32L28 36M20 35L26 38M25 30L31 34') + P('y', 'M36 40L48 41L44 44Z') + R('y', 8, 49, 48, 1.6, .8, ' opacity="0.8"');
  A.pool = sh(26) + R('c2', 6, 20, 52, 36, 6) + R('c', 8, 22, 48, 32, 5) + L('c1', 1.8, 'M12 32Q16 29 20 32Q24 35 28 32M34 42Q38 39 42 42Q46 45 50 42') + L('e1', 2.4, 'M46 8V28M54 8V28M46 14H54M46 20H54') + C('r', 22, 44, 5) + C('w', 22, 44, 2.6);
  A.puzzle = sh(20) + P('g2', 'M10 18H24Q22 10 30 10Q38 10 36 18H50V30Q58 28 58 36Q58 44 50 42V56H10Z') + P('g', 'M11 19H25.6Q23 11.4 30 11.4Q37 11.4 34.4 19H49V31.6Q56.6 29.4 56.6 36Q56.6 42.6 49 40.6V54.4H11Z') + shine(18, 25);
  A.robot = sh(18) + R('e2', 16, 30, 32, 24, 5) + R('e1', 16, 29, 31, 23, 5) + R('b', 22, 36, 20, 10, 2) + C('y', 27, 41, 2) + C('r', 37, 41, 2) + R('e2', 20, 10, 24, 17, 4) + R('e1', 20, 9, 23, 16, 4) + C('c', 27, 17, 3) + C('c', 37, 17, 3) + R('e3', 27, 22, 10, 2, 1)
    + L('e3', 1.6, 'M32 9V4') + C('r', 32, 4, 2) + R('e2', 10, 32, 6, 14, 3) + R('e2', 48, 32, 6, 14, 3) + R('e3', 20, 54, 8, 5, 2) + R('e3', 36, 54, 8, 5, 2);
  A.breakfast = sh(26, 55) + E('b2', 32, 46, 27, 9) + E('b1', 32, 44.6, 26, 8) + E('w', 22, 41, 10, 6.4) + C('y', 22, 41, 3.6) + C('y1', 21, 40, 1.2) + C('o2', 44, 42, 7) + C('o', 44, 41.4, 6.2) + L('o1', 1, 'M44 36V47M39 41.4H49M40.4 38L47.6 45M47.6 38L40.4 45');
  A['sun-hat'] = sh(26, 50) + E('t2', 32, 42, 28, 9) + E('t', 32, 40.6, 27, 8) + P('t', 'M18 40Q18 20 32 20Q46 20 46 40Z') + P('t1', 'M21 34Q22 23 32 22Q26 26 25 35Z', ' opacity="0.8"') + R('p', 18, 33, 28, 5, 1) + C('y', 44, 35, 3) + C('o', 44, 35, 1.4);
  return A;
})();
// the drawings go into ART when first read (a getter each: some hold drawings of d-art-b.js, which may load after this part)
for (const k of Object.keys(PKA)) if (!Object.prototype.hasOwnProperty.call(ART, k)) Object.defineProperty(ART, k, {get() { return typeof PKA[k] == 'function' ? PKA[k]() : PKA[k]; }, enumerable: true, configurable: true});
// a choice's words -> its drawing (only words whose picture alone shows the answer to a child who hears the question)
const PKCP = (() => {
  const m = {}, add = (art, ...ws) => { for (const w of ws) m[w] = art; };
  add('push', 'push'); add('pull', 'pull'); add('twist', 'twist'); add('fall-down', 'down'); add('go-up', 'up'); add('go-side', 'sideways');
  add('pillow', 'a pillow'); add('rock', 'a rock'); add('brick', 'a brick'); add('spoon', 'a spoon'); add('cotton', 'a cotton ball'); add('sponge', 'a sponge');
  add('mirror', 'a mirror'); add('sock', 'a sock'); add('towel', 'a towel'); add('rubber-band', 'a rubber band'); add('glass', 'a glass cup');
  add('duck', 'a rubber duck'); add('coin', 'a coin'); add('key', 'a key'); add('leaf', 'a leaf'); add('feather', 'a feather'); add('paper', 'paper');
  add('bottle', 'a glass bottle'); add('flashlight', 'a flashlight'); add('book', 'a book'); add('moon', 'the moon'); add('blanket', 'a blanket'); add('rug', 'a rug');
  add('rattle', 'a rattle'); add('water', 'water', 'clean water'); add('block', 'a block'); add('pencil', 'a pencil'); add('ball', 'a ball'); add('juice', 'juice');
  add('milk', 'milk'); add('car', 'a toy car'); add('ice', 'ice'); add('honey', 'honey'); add('crayon', 'a crayon');
  for (const d of ['north', 'south', 'east', 'west']) add('dir-' + d[0], d);
  for (const s of ['top', 'bottom', 'left', 'right']) add('edge-' + s, s);
  add('compass', 'compass'); add('clock', 'clock'); add('ruler', 'ruler'); add('scale', 'scale');
  for (const l of ['mountain', 'valley', 'island', 'lake', 'plain', 'desert', 'river', 'hill', 'ocean', 'waterfall', 'beach', 'volcano']) add(l, l, 'a ' + l, 'an ' + l);
  add('cloud', 'a cloud'); add('bald-eagle', 'the bald eagle'); add('kangaroo', 'a kangaroo'); add('panda', 'a panda'); add('lion', 'a lion');
  const job = (art, ...ws) => add(art, ...ws.flatMap(w => ['a ' + w, w + 's']));
  job('firefighter', 'firefighter'); job('police', 'police officer'); job('pilot', 'pilot'); job('farmer', 'farmer'); job('baker', 'baker'); job('painter', 'painter');
  job('doctor', 'doctor'); job('teacher', 'teacher'); job('dentist', 'dentist'); job('librarian', 'librarian'); job('vet', 'vet', 'veterinarian'); job('builder', 'builder');
  job('mail-carrier', 'mail carrier'); job('bus-driver', 'bus driver', 'school bus driver'); job('chef', 'chef'); job('trash-worker', 'sanitation worker');
  for (const c of ['blue', 'green', 'yellow', 'black']) add('paint-' + c, c);
  add('food', 'food'); add('sneakers', 'fancy sneakers'); add('gamepad', 'a video game', 'a game'); add('teddy', 'a toy', 'a new toy'); add('house', 'a home');
  add('coat', 'warm winter clothes', 'a warm coat', 'a coat'); add('pool', 'a swimming pool'); add('puzzle', 'a puzzle'); add('bike', 'a bike'); add('sun-hat', 'a sun hat');
  add('robot', 'a toy robot'); add('bed', 'a bed'); add('breakfast', 'a healthy breakfast'); add('city', 'city'); add('farm', 'farm'); add('pond', 'pond');
  return m;
})();
// the picture answers of a K item, as cp: {choice: [art, '']} (the second field, the old emoji fallback, is empty: every one is drawn)
let PKCPD = 0;
function pkCpOn() {
  if (PKCPD || typeof BANK == 'undefined' || !BANK.civ) return;
  PKCPD = 1;
  for (const id of ['sci_phys', 'geo_world', 'civ']) for (const it of BANK[id] || []) {
    if (it.lv == 1 && it.cp && !it.pkcp && Object.keys(it.cp).some(x => !ART[it.cp[x][0]] && PKCP[x])) { // a picture never drawn: ours, for Pre-K and K
      const c0 = it.cp, c1 = Object.fromEntries(Object.entries(c0).map(([x, v]) => [x, !ART[v[0]] && PKCP[x] ? [PKCP[x], ''] : v]));
      it.pkcp = 2;
      Object.defineProperty(it, 'cp', {get: () => (typeof S != 'undefined' && S && (S.grade === -1 || S.grade === 0) ? c1 : c0), enumerable: true, configurable: true});
    }
    if (it.lv != 1 || it.cp || it.pkcp || (it.form || 'choice') != 'choice' || !Array.isArray(it.d)) continue;
    const all = [it.a, ...it.d.map(x => (Array.isArray(x) ? x[0] : x))];
    // a compass, a map's edge or an arrow is a picture only beside its own kind ("the opposite of north": south, east, west, up is not)
    const grp = x => (/^(dir|edge|go)-|^fall-/.exec(PKCP[x]) || [''])[0].replace('fall-', 'go-');
    if (!all.every(x => PKCP[x]) || new Set(all.map(grp)).size > 1) continue;
    const cp = Object.fromEntries(all.map(x => [x, [PKCP[x], '']]));
    it.pkcp = 1;
    Object.defineProperty(it, 'cp', {get: () => (typeof S != 'undefined' && S && (S.grade === -1 || S.grade === 0) ? cp : undefined), enumerable: true, configurable: true});
  }
}
// once the banks are in (the data file may load after this part): at load, and before a bank question is drawn
pkCpOn();
if (typeof genBank == 'function' && !genBank.pk) {
  const g0 = genBank;
  genBank = function () { pkCpOn(); return g0.apply(this, arguments); };
  genBank.pk = 1;
}
/* ---------- SENT-W: Sentence Workshop, grades 2 to 6 (part hints) ----------
   Writing practice that is checked offline, built on the kinds the app already has (order tiles, mark, choice wide). The owner approved
   the build 2026-12-07 (learning-research review); the words wait for the owner: SENT_W1 (42s-sentw.js, index.html) is false, and with
   it off swApply never runs, so there is no stop, no skill and no new word anywhere (the bank SWD, d-sentw.js, only sits in the part).
   With it on, the reading map loads this part (swWarm) and swApply adds the skill wsent and its 12 stops (stop ids wsent1 ... wsent12):
     Word Workshop (2nd)      wsent1 join, wsent2 add details, wsent3 fix, wsent4 order        after sent 5
     Story Summit (3rd)       wsent5 join + add details, wsent6 fix + order (grade 3 items)    after vocab 5 (v224; was gram 5)
     Dragon Library (4th)     wsent7, wsent8 (grade 4 items)                                    after gram 7
     Author Island (5th)      wsent9, wsent10 (grade 5 items)                                   at the end (v224; was after gram 8)
     Legend Lab (6th)         wsent11, wsent12 (grade 6 items)                                  at the end (v224; was after gram 9)
   Four activity types, one list each in SWD (tools/sentw-check.js checks every item):
     c combine  [grade, sentence 1, sentence 2, 'tile|tile|tile', wrong joining word]: tap the tiles to join them (the wrong joining
                word is an extra tile), or pick the joined sentence (the wrong word, and the two pushed together with no joining word)
     e expand   [grade, template]: '[when:After lunch,] the [adj:sleepy] puppy slept [where:on the rug].' (kinds adj, where, when,
                how, why): which sentence tells where; which has the most details; tap the words that tell when
     f fix      [grade, wrong, right, mistake]: tap the word with the mistake (one word differs), pick the right way, or (3rd up)
                name the mistake; mistakes: cap name I endp endq endx runon splice frag sva tense comma
     o order    [grade, 'S:The bird|V:sang|A:all morning.'] words in roles (F front part with its comma, S who, V action, O what,
                A where / when / how), or [grade, 'p', 'sentence|sentence|...'] a paragraph in order of its order words
   One accepted answer: swAcc lists every order of a word item's tiles that the end marks, capitals and roles allow; the check wants
   exactly one (the bank's). A paragraph's order words (SW_TR) go up in rank, so only one order fits. Choices are built so that only
   one says it right. The why of a wrong choice is q.why (KINDS2-D, shown above the hint); the hint teaches without the answer; the
   right answer is said with its reason (q.after). Deterministic: every draw uses the round's seeded RNG and bankChoose. */
const SW_LV = [null, ['c', 2], ['e', 2], ['f', 2], ['o', 2], ['ce', 3], ['fo', 3], ['ce', 4], ['fo', 4], ['ce', 5], ['fo', 5], ['ce', 6], ['fo', 6]];
// v224: every stop goes past its world's free sample (PLAY.FREE_STOPS, the first 5 stops; the MATH-GAPS and DISC-46 rule), so the
// Play app's free stops of a grade stay the same: Story Summit after vocab5 (not gram5), Author Island and Legend Lab at the end
const SW_AT = [['r_workshop', 'sent5', [1, 2, 3, 4]], ['r_summit', 'vocab5', [5, 6]], ['r_library', 'gram7', [7, 8]], ['r_island', 'info4', [9, 10]], ['r_legend', 'info5', [11, 12]]];
// the words (SENT_W1): stop titles, prompts, hints and the why lines; tools/sentw-check.js lists them all for the owner
const SWW = {
  t: [null, 'Join Sentences', 'Add Details', 'Fix the Sentence', 'Put It in Order', 'Join and Add Details', 'Fix and Put in Order',
    'Join and Add Details 2', 'Fix and Put in Order 2', 'Join and Add Details 3', 'Fix and Put in Order 3', 'Join and Add Details 4', 'Fix and Put in Order 4'],
  skill: 'Sentence Workshop',
  cTiles: 'Join the two sentences. Tap the parts in order.',
  cPick: 'Which one joins the two sentences best?',
  cHint: 'Read both sentences. Do the ideas go together, show a difference, tell why, or tell what happened next?',
  fits: 'Does that fit here?',
  noJoin: 'Two sentences need a joining word. A comma or nothing is not enough.',
  noJoinS: 'The two parts need a joining word between them.',
  // what each joining word means (said after the answer, and in the why of a wrong one)
  jm: {and: 'adds one more idea.', but: 'shows two ideas that do not match.', so: 'tells what happened because of something.',
    because: 'tells why something happened.', or: 'gives a choice.', although: 'shows something surprising.',
    when: 'tells the time something happens.', while: 'means two things happen at the same time.', after: 'means it came later.',
    before: 'means it came first.', until: 'means up to that time.', unless: 'means "if not."', since: 'means "because."', if: 'tells what has to happen first.'},
  kind: {adj: 'what kind', where: 'where', when: 'when', how: 'how', why: 'why'},
  eWhich: k => `Which sentence tells ${SWW.kind[k]}?`,
  eMost: 'Which sentence has the most details?',
  eTap: (k, one) => one ? `Tap the word that tells ${SWW.kind[k]}.` : `Tap the words that tell ${SWW.kind[k]}.`,
  eNot: (u, k) => `That one tells ${SWW.kind[u]}, not ${SWW.kind[k]}.`,
  eNone: 'That one has no new details.',
  eOne: 'That one has only one new detail.',
  eTells: (p, k) => `“${p}” tells ${SWW.kind[k]}.`,
  eHint: {adj: 'What kind words describe a thing, like tiny, red or noisy.',
    where: 'Where words tell a place, like in the park or under the bed.',
    when: 'When words tell a time, like after lunch or on Monday.',
    how: 'How words tell the way something is done, like slowly or with a smile.',
    why: 'Why words give a reason. They often start with because or to.'},
  eHintMost: 'Look for words that tell what kind, where, when, how or why. Count them.',
  fTap: 'Tap the word with the mistake.',
  fPick: 'Which one is written the right way?',
  fWhat: 'What is the mistake?',
  noEnd: 'That one has no end mark.',
  noCap: 'That one starts with a small letter.',
  // the why of the mistake (a wrong choice), its teaching hint, and its name (3rd grade up: "What is the mistake?")
  fWhy: {cap: 'A sentence starts with a capital letter.', name: 'Names of people, pets, places and days start with a capital letter.',
    I: 'When you write about yourself, I is always a capital letter.', endp: 'A telling sentence ends with a period.',
    endq: 'A sentence that asks something ends with a question mark.', endx: 'A sentence that shows strong feeling ends with an exclamation mark.',
    runon: 'That is two sentences run together. Each one needs its own end mark and capital.',
    splice: 'A comma alone cannot join two sentences.', frag: 'That is only part of a sentence. It needs who or what, and what they do.',
    sva: 'The action word has to match who is doing it: one dog barks, two dogs bark.',
    tense: 'The action words should all tell about the same time.', comma: 'A comma is missing.'},
  fHint: {cap: 'Look at the first letter of the sentence.', name: 'Look for the name of a person, pet, place or day.',
    I: 'Look for the word that means you.', endp: 'Is it telling, asking or showing strong feeling? Check the end mark.',
    endq: 'Is it telling, asking or showing strong feeling? Check the end mark.', endx: 'Is it telling, asking or showing strong feeling? Check the end mark.',
    runon: 'Read it aloud. Where does one idea stop and the next one start?', splice: 'Find the comma. Is it holding two whole sentences together?',
    frag: 'A whole sentence tells who or what, and what they do.', sva: 'Who is doing the action? One or more than one?',
    tense: 'Did it happen in the past, or is it happening now? Check every action word.',
    comma: 'Commas go after an opening part, between things in a list, and before and, but or so when they join two sentences.'},
  fLab: {cap: 'A word needs a capital letter.', end: 'The end mark is wrong or missing.', join: 'Two sentences are run together.',
    frag: 'It is not a whole sentence.', sva: 'The action word does not match who is doing it.', tense: 'It mixes up past and present.',
    comma: 'A comma is missing.'},
  oWords: 'Tap the words to make a sentence',
  oWordsSay: 'Tap the words in the right order to make a sentence.',
  oHint: 'Start with the part that has a capital letter. Who or what comes before the action. The part with the end mark goes last.',
  oTime: 'Tap the sentences in the order they happen',
  oPara: 'Put the sentences in order to make a paragraph.',
  oHintP: 'The sentence that tells what it is all about comes first. Then look for order words like First, Next and Finally.',
};
const SW_J = Object.keys(SWW.jm);
// a wrong joining word must change the meaning (never and for so or because: "It rained, and we stayed in" is fine English)
const SW_JBAD = {and: ['because', 'so'], but: ['so', 'because'], so: ['but', 'because'], because: ['so', 'but', 'although'], or: ['because', 'so'],
  although: ['because'], when: ['unless', 'although'], while: ['unless', 'until'], after: ['before'], before: ['after'], until: ['because', 'unless'],
  unless: ['because'], since: ['although'], if: ['although', 'because']};
const SW_FG = {cap: 'cap', name: 'cap', I: 'cap', endp: 'end', endq: 'end', endx: 'end', runon: 'join', splice: 'join', frag: 'frag', sva: 'sva', tense: 'tense', comma: 'comma'};
// mistake names that could also be said of another mistake are never offered beside it
const SW_FX = {join: ['end', 'comma'], end: ['join'], comma: ['join'], sva: ['tense'], tense: ['sva']};
const SW_MARK = ['cap', 'name', 'I', 'endp', 'endq', 'endx', 'sva', 'tense'];
// order words of a paragraph, by rank: a paragraph uses each rank once at most, going up (an opening sentence has none)
const SW_TR = [[], ['First', 'To begin', 'To start', 'At first'], ['Next', 'Then', 'After that', 'Second', 'Later', 'Also', 'In addition', 'For example', 'Soon'],
  ['As a result', 'Because of this', 'Because of that', 'Third'], ['Finally', 'Last', 'Lastly', 'In the end', 'At last', 'In conclusion', 'All in all']];
// one-word "how" and "when" parts that can also stand right before the action word ("The fox quickly ran")
const SW_ADV = /^(\w+ly|often|always|never|sometimes|soon|still|just|already|almost)$/i;

const swCap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const swLow = s => String(s).charAt(0).toLowerCase() + String(s).slice(1);
const swIsJ = t => SW_J.includes(String(t).toLowerCase());
const swSrc = a => `<div class="sw-src">${a.map(s => `<p>${esc(s)}</p>`).join('')}</div>`;
const swSub = s => `<div class="sub">${esc(s)}</div>`;
const swLab = (k, s) => (k + ': ' + s).slice(0, 58);
// an order question's tiles, never handed over already in order
function swTiles(items, ans) {
  let it = shuffle(items);
  for (let t = 0; t < 9 && it.slice(0, ans.length).every((x, i) => x.v === ans[i]); t++) it = shuffle(items);
  if (it.slice(0, ans.length).every((x, i) => x.v === ans[i])) it = [...it.slice(1), it[0]];
  return it;
}
const swWhy = (q, w) => (typeof k2WhySet == 'function' ? k2WhySet(q, w) : q);

// ---- c: combine ----
function swCParts(it) {
  const [, s1, s2, tl, dj] = it, tiles = tl.split('|'), ji = tiles.findIndex(swIsJ), j = ji < 0 ? '' : tiles[ji].toLowerCase();
  const ans = tiles.join(' '), bad = tiles.map((x, k) => (k == ji ? dj : x)).join(' ');
  const none = swCap(tiles.filter((x, k) => k != ji).join(' ')), shared = ans.split(' ').length < (s1 + ' ' + s2).split(' ').length;
  return {s1, s2, tiles, ji, j, dj, ans, bad, none, shared};
}
function swC(it) {
  const P = swCParts(it), hint = {k: 'text', s: SWW.cHint}, after = `${P.ans} ${swCap(P.j)} ${SWW.jm[P.j]}`;
  if (coin()) {
    const items = swTiles([...P.tiles.map(x => ({v: x, l: x})), {v: P.dj, l: P.dj}], P.tiles);
    return {kind: 'order', html: swSrc([P.s1, P.s2]) + swSub(SWW.cTiles), say: `${P.s1} ${P.s2} ${SWW.cTiles}`, items, ans: P.tiles, hint, after,
      label: swLab('join', P.s1 + ' ' + P.s2)};
  }
  const q = {kind: 'choice', cls: 'wide', html: swSrc([P.s1, P.s2]) + swSub(SWW.cPick), say: `${P.s1} ${P.s2} ${SWW.cPick}`,
    choices: shuffle([P.ans, P.bad, P.none]).map(x => ({v: x, l: x})), ans: P.ans, hint, after, label: swLab('join pick', P.s1 + ' ' + P.s2)};
  const dl = P.dj.toLowerCase();
  return swWhy(q, {[P.bad]: `“${dl}” ${SWW.jm[dl]} ${SWW.fits}`, [P.none]: P.shared ? SWW.noJoinS : SWW.noJoin});
}

// ---- e: expand ----
// the template's parts: text, and slots {k, t}; swMake(parts, keep) the sentence with the slots in keep, and its tokens tagged by slot
function swParse(tpl) {
  const parts = [], rx = /\[(\w+):([^\]]+)\]/g;
  let at = 0, m;
  while ((m = rx.exec(tpl))) {
    if (m.index > at) parts.push({t: tpl.slice(at, m.index)});
    parts.push({k: m[1], t: m[2]});
    at = rx.lastIndex;
  }
  if (at < tpl.length) parts.push({t: tpl.slice(at)});
  return parts;
}
function swMake(parts, keep) {
  const toks = [];
  for (const p of parts) {
    if (p.k && !keep.includes(p.k)) continue;
    for (const w of p.t.split(/\s+/).filter(Boolean)) {
      if (/^[.,!?;:]+$/.test(w) && toks.length) toks[toks.length - 1].w += w;
      else toks.push({w, k: p.k || null});
    }
  }
  if (toks.length) toks[0].w = swCap(toks[0].w);
  return {s: toks.map(t => t.w).join(' '), toks};
}
const swSlots = parts => parts.filter(p => p.k).map(p => p.k);
const swPhrase = (parts, k) => parts.find(p => p.k == k).t.replace(/,$/, '');
function swE(it) {
  const parts = swParse(it[1]), ks = swSlots(parts), full = swMake(parts, ks), base = swMake(parts, []).s, r = rnd();
  const lab = base.replace(/[.?!]$/, '');
  if (r < 0.4 && full.toks.length <= 14 && full.s.length <= 90) { // tap the words that tell k
    const k = pick(ks), ans = full.toks.map((t, i) => (t.k == k ? String(i) : null)).filter(x => x != null), one = ans.length == 1;
    return {kind: 'mark', words: full.toks.map(t => t.w), one, ans: kindSort(ans), ansSay: swPhrase(parts, k),
      html: swSub(SWW.eTap(k, one)), say: `${full.s} ${SWW.eTap(k, one)}`, hint: {k: 'text', s: SWW.eHint[k]},
      after: SWW.eTells(swPhrase(parts, k), k), label: swLab('detail tap ' + k, lab)};
  }
  if (r < 0.6) { // the most details
    const one = swMake(parts, [pick(ks)]).s, q = {kind: 'choice', cls: 'wide', html: swSub(SWW.eMost), say: SWW.eMost,
      choices: shuffle([base, one, full.s]).map(x => ({v: x, l: x})), ans: full.s, hint: {k: 'text', s: SWW.eHintMost}, after: full.s,
      label: swLab('details most', lab)};
    return swWhy(q, {[base]: SWW.eNone, [one]: SWW.eOne});
  }
  const k = pick(ks), others = shuffle(ks.filter(x => x != k)).slice(0, 2), ans = swMake(parts, [k]).s, why = {};
  const opts = [ans, ...others.map(u => { const s = swMake(parts, [u]).s; why[s] = SWW.eNot(u, k); return s; })];
  if (opts.length < 3) { opts.push(base); why[base] = SWW.eNone; }
  const q = {kind: 'choice', cls: 'wide', html: swSub(SWW.eWhich(k)), say: SWW.eWhich(k), choices: shuffle(opts).map(x => ({v: x, l: x})), ans,
    hint: {k: 'text', s: SWW.eHint[k]}, after: SWW.eTells(swPhrase(parts, k), k), label: swLab('detail ' + k, lab)};
  return swWhy(q, why);
}

// ---- f: fix ----
// the one token that differs (same number of tokens), or -1
function swDiff(a, b) {
  const x = a.split(' '), y = b.split(' ');
  if (x.length != y.length) return -1;
  const d = x.map((t, i) => (t !== y[i] ? i : -1)).filter(i => i >= 0);
  return d.length == 1 ? d[0] : -1;
}
const swMarkable = it => SW_MARK.includes(it[3]) && swDiff(it[1], it[2]) >= 0 && it[1].split(' ').length <= 14 && it[1].length <= 90;
// a third choice that is wrong for an easy reason: no end mark, or a small first letter (never the same as the wrong one).
// POLISH (owner decision 2026-12-08: SENT-W why lines): [sentence, its why, its hint]: the why and the hint shown under it tell this
// sentence's own mistake (was the item's hint under it: "he has a red kite." said "starts with a small letter" over the hint about
// who does the action; "i have a dog." said "a small letter" where the mistake is the word I). Only words SWW already has.
function swFixThird(it) {
  const [, wrong, right, kd] = it, I = /^I\b/.test(right), end = /^end/.test(kd);
  const c = [[right.replace(/[.?!]$/, ''), SWW.noEnd, SWW.fHint[end ? kd : 'endp']], [swLow(right), I ? SWW.fWhy.I : SWW.noCap, SWW.fHint[I ? 'I' : 'cap']]]
    .filter(x => x[0] !== wrong && x[0] !== right);
  return c.length ? pick(c) : null;
}
// the hint under a why line: a third choice's own (q.swHint {value: hint}), for the round's first miss on that choice (G.why, 49b-kinds2.js)
if (typeof hintHTML == 'function' && !hintHTML.sw) {
  const h0 = hintHTML;
  hintHTML = q => {
    const w = typeof G != 'undefined' && G && G.why, k = q && q.swHint && w && w.q === q && q.why && Object.keys(q.why).find(x => q.why[x] === w.s);
    if (!k || !q.swHint[k]) return h0(q);
    const keep = q.hint;
    q.hint = {k: 'text', s: q.swHint[k]};
    try { return h0(q); } finally { q.hint = keep; }
  };
  hintHTML.sw = 1;
}
function swF(it, g) {
  const [, wrong, right, kd] = it, r = rnd(), lab = wrong.replace(/[.?!]$/, ''), hint = {k: 'text', s: SWW.fHint[kd]};
  if (swMarkable(it) && r < 0.4) {
    const d = swDiff(wrong, right);
    return {kind: 'mark', words: wrong.split(' '), one: true, ans: [String(d)], ansSay: right, html: swSub(SWW.fTap), say: `${wrong} ${SWW.fTap}`,
      hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix tap', lab)};
  }
  if (g >= 3 && r >= 0.8) { // name the mistake
    const grp = SW_FG[kd], no = SW_FX[grp] || [], others = shuffle(Object.keys(SWW.fLab).filter(x => x != grp && !no.includes(x) && !(SW_FX[x] || []).includes(grp))).slice(0, 2);
    return {kind: 'choice', cls: 'wide', html: swSrc([wrong]) + swSub(SWW.fWhat), say: `${wrong} ${SWW.fWhat}`,
      choices: shuffle([grp, ...others]).map(x => ({v: x, l: SWW.fLab[x]})), ans: grp, hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix what', lab)};
  }
  const third = swFixThird(it), why = {[wrong]: SWW.fWhy[kd]};
  if (third) why[third[0]] = third[1];
  const q = {kind: 'choice', cls: 'wide', html: swSub(SWW.fPick), say: SWW.fPick, choices: shuffle([right, wrong, ...(third ? [third[0]] : [])]).map(x => ({v: x, l: x})),
    ans: right, hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix pick', lab)};
  if (third && third[2] !== hint.s) q.swHint = {[third[0]]: third[2]};
  return swWhy(q, why);
}

// ---- o: order ----
const swRoles = s => s.split('|').map(x => { const m = /^([FSVOA]):(.+)$/.exec(x); return m ? {r: m[1], t: m[2]} : {r: '?', t: x}; });
// every order of the tiles that the cues and roles allow: the first tile starts with a capital, only the last has the end mark; the roles
// go F* S h? V O? A* (an A tile that is one adverb, SW_ADV, may stand as h right before V)
function swAcc(tiles) {
  const out = [], n = tiles.length, used = [], seq = [];
  const ok = s => {
    if (!/^[A-Z]/.test(s[0].t) || !/[.?!]$/.test(s[n - 1].t) || s.slice(0, -1).some(t => /[.?!]$/.test(t.t))) return false;
    const r = s.map(t => (t.r == 'A' && SW_ADV.test(t.t) ? 'a' : t.r)).join('');
    return /^F*S[a]?V[O]?[Aa]*$/.test(r);
  };
  const go = () => {
    if (seq.length == n) { if (ok(seq)) out.push(seq.map(t => t.t)); return; }
    for (let i = 0; i < n; i++) if (!used[i]) { used[i] = 1; seq.push(tiles[i]); go(); seq.pop(); used[i] = 0; }
  };
  if (n <= 7) go();
  return out;
}
// the rank of a paragraph sentence's order word (0: none)
function swRank(s) {
  for (let r = 1; r < SW_TR.length; r++) if (SW_TR[r].some(w => s.startsWith(w + ',') || s.startsWith(w + ' '))) return r;
  return 0;
}
function swO(it, g) {
  if (it[1] == 'p') {
    const ss = it[2].split('|'), items = swTiles(ss.map(x => ({v: x, l: '<span class="sl">' + esc(x) + '</span>', h: true})), ss);
    const pr = g == 2 ? SWW.oTime : SWW.oPara;
    return {kind: 'order', html: swSub(pr), say: pr, items, ans: ss, hint: {k: 'text', s: SWW.oHintP}, label: swLab('paragraph', ss[0])};
  }
  const tiles = swRoles(it[1]).map(t => t.t), items = swTiles(tiles.map(x => ({v: x, l: x})), tiles);
  return {kind: 'order', html: swSub(SWW.oWords), say: SWW.oWordsSay, items, ans: tiles, hint: {k: 'text', s: SWW.oHint}, after: tiles.join(' '),
    label: swLab('order', tiles.join(' '))};
}

const SWB = {c: swC, e: swE, f: swF, o: swO};
// the skill's generator: the level's grade and type (two types from 3rd grade: one of them by the seed), then the least recently shown item
function swGen(lv) {
  const [ts, g] = SW_LV[lv] || SW_LV[1], t = ts.length > 1 ? pick(ts.split('')) : ts, L = SWD[t];
  const cands = L.map((x, i) => i).filter(i => L[i][0] == g), i = bankChoose('wsent' + lv + t, cands, bankSeed());
  return SWB[t](L[i], g);
}
// SENT_W1 on: the skill and the stops (once); the reading map is built again, and a round in play keeps its stop (by stop id)
function swApply() {
  if (!SENT_W1 || SK.wsent) return false;
  SK.wsent = {t: SWW.skill, area: 'read', max: 12, noPlace: true, gen: lv => swGen(lv)};
  ICO_SK.wsent = 'edit';
  if (typeof REP != 'undefined') for (const st of REP.STRANDS) if (st[0] == 'Grammar') st[1] += ' wsent'; // v224: the report card's strand
  const g = typeof G != 'undefined' && G && G.path == 'read' && NODES.read[G.node];
  for (const [wid, after, lvs] of SW_AT) {
    const w = PATHS.read.worlds.find(x => x.id == wid);
    if (!w) continue;
    const at = w.nodes.findIndex(n => n[0] + n[1] == after);
    w.nodes.splice(at < 0 ? w.nodes.length : at + 1, 0, ...lvs.map(lv => ['wsent', lv, SWW.t[lv]]));
  }
  buildNodes('read');
  if (g) G.node = NODES.read.findIndex(n => nid(n) == nid(g));
  return true;
}
/* ---------- LEARN-2: the learning review phase 2 words (part hints). Used only with LEARN_W2 (39w-learnw2.js has the rules). ----------
   Waiting for the owner: every sentence below is child-facing. Never reorder: append (saved review items keep positions). */

// ---- heart words: the sight words (DOL, 20-words.js) with exactly one part that does not say its usual sound, in sound boxes
// (one box per sound, split by '.'), the heart part starred. A silent final e, a vowel team or a pattern taught later (ee, ar, -ind,
// -old, -all) is NOT a heart part: words that decode (and, see, find, cold, ball) and words with more than one odd part or no regular
// part (a, one, of, once, who, come, some, have, give, laugh, again, because) are left out and stay as they were.
const LW2HW = {
  said: 's.*ai.d', the: 'th.*e', to: 't.*o', two: 't.*wo', you: 'y.*ou', where: 'wh.*ere',
  do: 'd.*o', four: 'f.*our', into: 'i.n.t.*o', pretty: 'p.r.*e.tt.y', there: 'th.*ere', they: 'th.*ey', want: 'w.*a.n.t', was: 'w.*a.s', what: 'wh.*a.t',
  any: '*a.n.y', could: 'c.*oul.d', from: 'f.r.*o.m', put: 'p.*u.t', walk: 'w.*al.k', were: 'w.*ere',
  been: 'b.*ee.n', both: 'b.*o.th', buy: 'b.*uy', does: 'd.*oe.s', many: 'm.*a.n.y', pull: 'p.*u.ll', their: 'th.*eir', wash: 'w.*a.sh', work: 'w.*or.k', would: 'w.*oul.d', your: 'y.*our',
  eight: '*eigh.t', full: 'f.*u.ll', only: '*o.n.l.y', warm: 'w.*ar.m',
};

// ---- Discover: [bank, level, items]. Level 1 is K-2 (read aloud), 2 is grades 3-4, 3 is grades 5-6 (DISC_GRADE).
// topic: predict (guess, then the result is said: lw2See), fair (a fair test), chart (read a small chart: lw2Chart), claim (claim and evidence)
const LW2D = [
  ['sci_phys', 1, [
    {topic: 'predict', q: 'A ball rolls down a ramp. Then the ramp is made steeper. Will the ball roll faster or slower? Guess first!', a: 'faster', d: ['slower', 'the same'],
      hint: 'Think about a slide. Is a steep slide fast or slow?', w2: lw2See('It rolls faster! A steeper ramp makes the ball speed up more.')},
    {topic: 'predict', q: 'You drop a ball of clay into a cup of water. Will it sink or float? Guess first!', a: 'sink', d: ['float', 'fly up'],
      hint: 'Think about a pebble in a puddle. Clay is heavy like a pebble.', w2: lw2See('It sinks! A ball of clay is heavy for its size, so it sinks.')},
    {topic: 'fair', q: 'Leo wants to see which ball bounces higher. How should he drop them so the test is fair?', a: 'from the same height', d: ['from two different heights', 'one on grass, one on the floor'],
      hint: 'A fair test changes only one thing: the ball.'},
    {topic: 'claim', q: 'Ana says a magnet pulls on iron. Which one shows that she is right?', a: 'A magnet picks up an iron nail.', d: ['A nail sits on a table.', 'The magnet is red.'],
      hint: 'Look for something a magnet does to iron.'},
  ]],
  ['sci_earth', 1, [
    {topic: 'predict', q: 'You put an ice cube in the hot sun. What will happen? Guess first!', a: 'It melts.', d: ['It grows bigger.', 'It turns to sand.'],
      hint: 'Think about a snowman on a warm, sunny day.', w2: lw2See('It melts! The warm sun turns the ice into water.')},
    {topic: 'chart', q: 'The chart shows rainy days in three months. Which month had the most rainy days?', a: 'April', d: ['March', 'May'],
      hint: 'Find the tallest bar. Then read the name under it.', w2: lw2Chart('Rainy days', [['March', 6], ['April', 9], ['May', 4]])},
    {topic: 'claim', q: 'Sam says the ice melted because it was in the sun. Which fact helps show that Sam is right?', a: 'The ice in the shade did not melt yet.', d: ['The ice was in a blue cup.', 'The ice was shaped like a square.'],
      hint: 'Look for ice that was NOT in the sun. What happened to it?'},
  ]],
  ['sci_life', 1, [
    {topic: 'predict', q: 'A green plant is kept in a dark closet for two weeks. What will happen? Guess first!', a: 'It turns pale and weak.', d: ['It grows greener.', 'It grows big flowers.'],
      hint: 'Plants need light to make their food. What happens with no light?', w2: lw2See('It turns pale and weak! Plants need light to make their food.')},
    {topic: 'fair', q: 'Mia wants to know if plants need light. Which test is fair?', a: 'Two plants, same water, one in the dark', d: ['Two plants, different water, both in sun', 'One plant in the sun and no other plant'],
      hint: 'In a fair test, only one thing is different. Here it is the light.'},
    {topic: 'chart', q: 'The chart shows how tall a bean plant was each week. In which week was it tallest?', a: 'Week 3', d: ['Week 1', 'Week 2'],
      hint: 'Find the tallest bar. Then read the name under it.', w2: lw2Chart('Bean plant (cm)', [['Week 1', 2], ['Week 2', 5], ['Week 3', 9]])},
  ]],
  ['sci_phys', 2, [
    {topic: 'predict', q: 'You push a toy car gently, then hard, on the same floor. Which push makes it roll farther? Guess first!', a: 'the hard push', d: ['the gentle push', 'Both go the same distance.'],
      hint: 'A bigger push gives a bigger change in motion.', w2: lw2See('The hard push wins! A bigger push gives the car more speed, so it rolls farther.')},
    {topic: 'predict', q: 'You stir a spoon of salt into a glass of warm water. What happens to the salt? Guess first!', a: 'It dissolves and spreads through the water.', d: ['It floats on top in a pile.', 'It turns into sugar.'],
      hint: 'Think about what happens to a drink mix when you stir it in.', w2: lw2See('It dissolves! The salt is still there, spread through the water. If the water dries up, the salt is left behind.')},
    {topic: 'fair', q: 'Kim tests which paper towel soaks up the most water. Which plan is fair?', a: 'Same size pieces, same water, same time', d: ['A big piece of one, a small piece of the other', 'One dipped for 1 second, one for 1 minute'],
      hint: 'Keep everything the same except the kind of paper towel.'},
    {topic: 'claim', q: 'Nia says sound can travel through solid things. Which observation supports her claim?', a: 'She hears tapping through a table with her ear on it.', d: ['She sees that the table is made of wood.', 'She hears birds singing outside.'],
      hint: 'Find the sound that had to go through something solid.'},
  ]],
  ['sci_earth', 2, [
    {topic: 'predict', q: 'A jar of water with no lid sits on a sunny windowsill for a week. What happens to the water level? Guess first!', a: 'It goes down.', d: ['It goes up.', 'It stays the same.'],
      hint: 'Think about where a puddle goes on a sunny day.', w2: lw2See('It goes down! The water evaporates into the air as water vapor.')},
    {topic: 'chart', q: 'The chart shows the high temperature each day. How much warmer was Tuesday than Thursday?', a: '12 degrees', d: ['8 degrees', '4 degrees', '70 degrees'],
      hint: 'Read both bars. Then subtract the smaller number from the bigger one.', w2: lw2Chart('High temperature (°F)', [['Mon', 62], ['Tue', 70], ['Wed', 66], ['Thu', 58]])},
  ]],
  ['sci_life', 2, [
    {topic: 'predict', q: 'A bean seed gets water, air and warmth. What grows out of it first? Guess first!', a: 'a root', d: ['a flower', 'a bean pod'],
      hint: 'The young plant needs water before it can grow up toward the light.', w2: lw2See('A root comes first! It grows down into the soil to take in water.')},
    {topic: 'fair', q: 'Ravi tests whether plant food helps beans grow. What should be different between his two plants?', a: 'only the plant food', d: ['the amount of water', 'the amount of light', 'the kind of plant'],
      hint: 'In a fair test, change one thing and keep the rest the same.'},
    {topic: 'chart', q: 'The chart shows birds seen at a feeder in one hour. How many birds were seen in all?', a: '18', d: ['16', '8', '20'],
      hint: 'Read the number on each bar, then add them all.', w2: lw2Chart('Birds at the feeder', [['Sparrow', 8], ['Finch', 5], ['Cardinal', 2], ['Robin', 3]])},
    {topic: 'claim', q: 'Jada says a cactus stores water in its stem. Which fact best supports her claim?', a: 'Its thick stem swells after it rains.', d: ['Its flowers are bright pink.', 'It grows in sunny places.', 'It has sharp spines.'],
      hint: 'Look for a fact about the stem and water.'},
  ]],
  ['sci_phys', 3, [
    {topic: 'predict', q: 'A plastic bottle is filled to the top with water, closed, and frozen. What happens to the bottle? Guess first!', a: 'It bulges out.', d: ['It shrinks in.', 'Nothing changes.'],
      hint: 'Think about an ice cube tray. Is the ice higher or lower than the water was?', w2: lw2See('It bulges! Water expands as it freezes, so the ice takes up more space than the water did.')},
    {topic: 'predict', q: 'A metal spoon and a wooden spoon stand in the same cup of hot water. Which handle gets hot first? Guess first!', a: 'the metal one', d: ['the wooden one', 'Both at the same time.'],
      hint: 'Which material do cooks use for pot handles, and why?', w2: lw2See('The metal one! Metal is a good conductor, so heat moves through it quickly.')},
    {topic: 'fair', q: 'Lena tests whether a heavier weight makes a pendulum swing faster. What must she keep the same?', a: 'the length of the string', d: ['the weight on the end', 'nothing at all'],
      hint: 'She is testing the weight, so the weight changes. What else could change the swing?'},
    {topic: 'chart', q: 'The chart shows how far a toy car rolled from ramps of different heights. If the pattern holds, how far would it roll from a 40 cm ramp?', a: 'about 160 cm', d: ['about 130 cm', 'about 140 cm', 'about 200 cm'],
      hint: 'How much farther does the car go each time the ramp is 10 cm higher?', w2: lw2Chart('Distance rolled (cm)', [['10 cm', 40], ['20 cm', 80], ['30 cm', 120]],
        'About 160 centimeters. Each 10 centimeters of height added 40 centimeters of rolling.')},
  ]],
  ['sci_earth', 3, [
    {topic: 'predict', q: 'A bowl of hot water is covered with a cold plate. What forms on the bottom of the plate? Guess first!', a: 'drops of water', d: ['grains of salt', 'specks of dust'],
      hint: 'Think about a cold glass of juice on a warm day.', w2: lw2See('Drops of water! Water vapor cools on the plate and condenses into liquid, the way clouds form.')},
    {topic: 'chart', q: 'The chart shows hours of daylight in a city in the northern half of Earth. Which month has the longest days?', a: 'June', d: ['December', 'March', 'September'],
      hint: 'Find the tallest bar. Then read the month under it.', w2: lw2Chart('Hours of daylight', [['Dec', 9], ['Mar', 12], ['Jun', 15], ['Sep', 12]])},
    {topic: 'claim', q: 'Kai claims that the moon does not make its own light. Which fact supports his claim?', a: 'We see only the part the sun lights up.', d: ['The moon has many craters.', 'The moon is smaller than Earth.'],
      hint: 'Look for a fact about where moonlight comes from.'},
  ]],
  ['sci_life', 3, [
    {topic: 'fair', q: 'A class tests whether music helps beans sprout. Which setup is fair?', a: 'Same seeds, soil, water and light; only music differs', d: ['Music beans by a window, quiet beans in a closet', 'Music beans watered more often than the others'],
      hint: 'Only the thing being tested may be different.'},
    {topic: 'chart', q: 'The chart shows bees seen on four kinds of flowers in 10 minutes. How many times as many bees visited lavender as tulips?', a: '2 times', d: ['7 times', '3 times', '14 times'],
      hint: 'Read the lavender bar and the tulip bar. Then divide.', w2: lw2Chart('Bees seen', [['Lavender', 14], ['Daisy', 9], ['Tulip', 7], ['Rose', 5]])},
    {topic: 'claim', q: 'Rosa claims that plants give off water through their leaves. Which observation supports her claim?', a: 'A clear bag tied over leaves fills with drops.', d: ['The roots grow under the soil.', 'The leaves are green.'],
      hint: 'Look for water that came out of the leaves.'},
  ]],
];

// ---- passages: COMP format (37-comp.js header), the same rules per grade as d-comp.js (COMPSPEC). Appended after the 50 of d-comp.js.
const LW2P = [
// ---- grade 2 ----
{id:"g2f06",g:2,type:"f",title:"Grandma's Garden",text:[
  "Amara and her grandma planted bean seeds in a sunny box.",
  "Every morning, Amara gave the seeds a cup of water.",
  "For a week, nothing came up, and Amara felt sad.",
  "\"Seeds need time,\" Grandma said with a smile.",
  "The next day, Amara saw tiny green sprouts in the dirt.",
  "She ran inside to tell Grandma.",
  "Soon the vines climbed up a string by the window.",
  "By summer, they picked a big bowl of beans for dinner."],
 qs:[
  {t:"detail",q:"What did Amara give the seeds every morning?",a:"a cup of water",d:["a bowl of beans","a piece of string","a pinch of salt"],ev:[1]},
  {t:"sequence",q:"What did Amara do right after she saw the sprouts?",a:"She ran inside to tell Grandma",d:["She planted more seeds","She picked a bowl of beans","She gave the seeds water"],ev:[4,5]},
  {t:"vocab",q:"In this story, \"sprouts\" means...",a:"new little plants",d:["small wet stones","long brown sticks","big red flowers"],ev:[4]},
  {t:"main",q:"What is \"Grandma's Garden\" mostly about?",a:"Amara and Grandma grow beans from seeds",d:["Amara plants pretty flowers for her mom and dad","Grandma cooks a big dinner","A bird eats all the seeds"],ev:[0,4,7]},
  {t:"infer",q:"How did Amara most likely feel when she saw the sprouts?",a:"happy",d:["bored","grumpy","sleepy"],ev:[4,5]}]},
{id:"g2f07",g:2,type:"f",title:"The Lunch Swap",text:[
  "Mateo opened his lunch box and saw rice and beans again.",
  "He sighed, because he wanted something new.",
  "His friend Ravi had a warm roti and a little cup of dal.",
  "\"Do you want to swap half?\" Ravi asked.",
  "Mateo shared his rice and beans, and Ravi shared his roti.",
  "Mateo dipped the soft bread in the dal and grinned.",
  "Ravi took a big bite of rice and beans.",
  "\"Your lunch is yummy!\" they both said at the same time.",
  "Now they swap half of their lunch every Friday."],
 qs:[
  {t:"detail",q:"What did Ravi have for lunch?",a:"a warm roti and dal",d:["rice and beans","a cheese sandwich","soup and crackers"],ev:[2]},
  {t:"sequence",q:"What happened right after Ravi asked to swap?",a:"Mateo shared his rice and beans",d:["Mateo opened his lunch box","Mateo sighed at his lunch","They swapped on a Friday"],ev:[3,4]},
  {t:"vocab",q:"In this story, \"sighed\" means...",a:"let out a long, tired breath",d:["laughed very loudly","jumped up and down","ate very fast"],ev:[1]},
  {t:"main",q:"What is \"The Lunch Swap\" mostly about?",a:"Two friends share their lunches",d:["Mateo forgets his lunch at home","Ravi learns to cook rice","The class goes on a picnic"],ev:[3,4,7,8]},
  {t:"infer",q:"Why did Mateo want to swap?",a:"He was tired of eating the same thing",d:["He did not like Ravi","He was not hungry","He wanted to keep all of his rice and beans"],ev:[0,1]}]},
{id:"g2f08",g:2,type:"f",title:"The Snow Fort",text:[
  "Snow fell all night in Yuki's town.",
  "In the morning, Yuki and her brother Ken ran outside.",
  "They rolled big balls of snow to make a fort.",
  "The walls kept falling down, and Ken wanted to quit.",
  "\"Let's pack the snow tight,\" said Yuki.",
  "They pressed each ball hard with their mittens.",
  "This time the walls stood strong and tall.",
  "They sat inside the fort and drank warm cocoa."],
 qs:[
  {t:"detail",q:"What did Yuki and Ken drink inside the fort?",a:"warm cocoa",d:["cold milk","orange juice","hot soup"],ev:[7]},
  {t:"sequence",q:"What did they do right after Yuki said to pack the snow tight?",a:"They pressed each ball hard",d:["They ran outside","They drank warm cocoa","Ken wanted to quit"],ev:[4,5]},
  {t:"vocab",q:"In this story, a \"fort\" is...",a:"a little shelter with walls",d:["a big white hill","a warm winter coat","a kind of sled"],ev:[2]},
  {t:"main",q:"What is \"The Snow Fort\" mostly about?",a:"Yuki and Ken work hard to build a fort",d:["Ken loses his mittens in the snow","Yuki and Ken go sledding down a big hill","A storm keeps the children inside"],ev:[2,3,6]},
  {t:"infer",q:"Why did the walls stand strong the second time?",a:"The snow was packed tight",d:["The sun came out","Ken went home","The snow was soft and loose"],ev:[4,5,6]}]},
{id:"g2f09",g:2,type:"f",title:"Leila Learns to Ride",text:[
  "Leila got a blue bike for her birthday.",
  "At first, she wobbled and fell into the grass.",
  "Her knees got green, and she wanted to give up.",
  "Her dad held the back of the seat and walked beside her.",
  "\"Look ahead, not down,\" he said.",
  "Leila looked at the big tree at the end of the path.",
  "She pedaled faster and faster.",
  "When she reached the tree, she turned around.",
  "Dad was far behind her, waving and cheering!"],
 qs:[
  {t:"detail",q:"What color was Leila's bike?",a:"blue",d:["red","green","yellow"],ev:[0]},
  {t:"sequence",q:"What happened right after Leila reached the tree?",a:"She turned around",d:["She fell into the grass","She got a blue bike","Her knees got green"],ev:[7]},
  {t:"vocab",q:"In this story, \"pedaled\" means...",a:"pushed the pedals with her feet",d:["rang the bike bell","fixed a flat tire","sat very still"],ev:[6]},
  {t:"main",q:"What is \"Leila Learns to Ride\" mostly about?",a:"Leila learns to ride her new bike",d:["Leila plants a big tree","Dad gets a bike for his birthday","Leila loses her bike in the grass"],ev:[0,1,6,7]},
  {t:"infer",q:"Why was Dad far behind Leila at the end?",a:"He let go, and she rode alone",d:["He fell into the grass","He went home to rest","He rode his own bike"],ev:[3,8]}]},
{id:"g2f10",g:2,type:"f",title:"The Class Fish",text:[
  "Room 7 had a little orange fish named Bubbles.",
  "Each week, a different child got to feed him.",
  "This week it was Sofia's turn.",
  "On Monday, she gave Bubbles a big pinch of food.",
  "Most of the food sank to the bottom of the tank.",
  "\"Fish only need a tiny bit,\" said Mr. Chen.",
  "On Tuesday, Sofia gave Bubbles just three flakes.",
  "He gobbled them up right away.",
  "On Friday, Sofia wrote a note for the next child: \"Just a little!\""],
 qs:[
  {t:"detail",q:"What color was Bubbles?",a:"orange",d:["blue","green","gold"],ev:[0]},
  {t:"sequence",q:"What happened after Sofia gave a big pinch of food?",a:"Most of the food sank",d:["Bubbles ate every flake","Sofia wrote a note","Mr. Chen got a new fish"],ev:[3,4]},
  {t:"vocab",q:"In this story, \"gobbled\" means...",a:"ate quickly",d:["spit out","swam away from","hid behind"],ev:[7]},
  {t:"main",q:"What is \"The Class Fish\" mostly about?",a:"Sofia learns how much to feed the fish",d:["Room 7 gets a brand new fish","Bubbles hides at the bottom of the tank","Mr. Chen teaches the class to swim"],ev:[3,5,6,8]},
  {t:"infer",q:"Why did Sofia write the note?",a:"To help the next child feed Bubbles right",d:["To ask for a new fish","To say goodbye to Bubbles","To tell Mr. Chen she was sick"],ev:[5,8]}]},
{id:"g2n06",g:2,type:"n",title:"Snails",text:[
  "A snail is a small animal with a shell on its back.",
  "The shell is its home, and it never leaves it.",
  "A snail moves on one flat foot.",
  "The foot makes slime, which helps the snail slide along.",
  "Many snails have eyes at the tips of their long feelers.",
  "Snails eat leaves and other plants.",
  "Most snails come out to eat at night or after rain.",
  "When the sun comes up, they hide in cool, shady spots.",
  "In dry air, a snail pulls into its shell."],
 qs:[
  {t:"detail",q:"Where are many snails' eyes?",a:"at the tips of their feelers",d:["under their shells","on their one flat foot","inside their mouths"],ev:[4]},
  {t:"sequence",q:"What do most snails do after they eat at night?",a:"They hide in cool, shady spots",d:["They grow a new shell","They lay eggs in the rain","They eat more leaves"],ev:[6,7]},
  {t:"vocab",q:"In this passage, \"slime\" is...",a:"a wet, slippery goo",d:["a hard shell","a long feeler","a green leaf"],ev:[3]},
  {t:"main",q:"What is this passage mostly about?",a:"How snails live, move and eat",d:["How to keep a snail as a pet at home","Why snails are fast","Where shells come from"],ev:[0,2,5,6]},
  {t:"infer",q:"Why might snails like to come out after rain?",a:"Wet air keeps them from drying out",d:["They like to swim","Rain washes their shells","They can see better in the dark"],ev:[6,8]}]},
{id:"g2n07",g:2,type:"n",title:"Busy Beavers",text:[
  "Beavers are animals that live near streams and ponds.",
  "They have big front teeth that never stop growing.",
  "Beavers chew through small trees to cut them down.",
  "Then they drag the sticks into the water.",
  "They pile up sticks, stones and mud to block the stream.",
  "The water backs up, and a pond fills up behind the wall.",
  "In the pond, beavers build a home called a lodge.",
  "The door to the lodge is under the water, which keeps the family safe."],
 qs:[
  {t:"detail",q:"What do beavers use to block the stream?",a:"sticks, stones and mud",d:["leaves and grass","sand and shells","snow and ice"],ev:[4]},
  {t:"sequence",q:"What do beavers do right after they cut down small trees?",a:"They drag the sticks into the water",d:["They build a lodge","They fill a pond","They chew on stones"],ev:[2,3]},
  {t:"vocab",q:"In this passage, a \"lodge\" is...",a:"a beaver home",d:["a kind of tree","a big rock","a fast stream"],ev:[6]},
  {t:"main",q:"What is this passage mostly about?",a:"How beavers block streams and build homes",d:["Why beavers have big tails","How streams turn into rivers","What fish eat in a pond"],ev:[2,4,6]},
  {t:"infer",q:"Why is a door under the water safer for beavers?",a:"Animals on land cannot easily get in",d:["It lets in more sunlight","It keeps the water in the pond nice and warm","It helps the beavers eat"],ev:[7]}]},
{id:"g2n08",g:2,type:"n",title:"Rainbows",text:[
  "A rainbow is a curve of colors in the sky.",
  "You can see one when the sun shines while rain is falling.",
  "Sunlight looks white, but it is really made of many colors.",
  "Raindrops bend the light and split the colors apart.",
  "Red is always on the outside of the bow.",
  "Violet is on the inside.",
  "You can make your own rainbow on a sunny day.",
  "First, stand with the sun at your back.",
  "Then spray a fine mist of water from a hose."],
 qs:[
  {t:"detail",q:"Which color is on the outside of a rainbow?",a:"red",d:["violet","green","blue"],ev:[4]},
  {t:"sequence",q:"What do you do after you stand with the sun at your back?",a:"Spray a fine mist of water",d:["Wait for snow","Look straight at the sun","Paint the sky"],ev:[7,8]},
  {t:"vocab",q:"In this passage, \"mist\" means...",a:"tiny drops of water in the air",d:["a loud noise","a kind of rainbow","a strong wind"],ev:[8]},
  {t:"main",q:"What is this passage mostly about?",a:"What rainbows are and how they form",d:["Why the sky is blue","How to paint a rainbow","Where rain comes from"],ev:[0,1,3]},
  {t:"infer",q:"Why is there no rainbow on a rainy day with no sun?",a:"A rainbow needs sunlight",d:["Rain washes the colors away","Rainbows only come in snow","The rain is too warm"],ev:[1,3]}]},
{id:"g2n09",g:2,type:"n",title:"How Bread Is Made",text:[
  "Bread is made from flour, water, salt and yeast.",
  "Most flour comes from wheat that farmers grow.",
  "First, a baker mixes everything into a soft dough.",
  "Next, the baker kneads the dough by pushing and folding it.",
  "Then the dough rests in a warm place.",
  "The yeast makes tiny bubbles of gas, so the dough puffs up.",
  "Last, the bread bakes in a hot oven until it is brown.",
  "People all over the world bake bread in many shapes."],
 qs:[
  {t:"detail",q:"What four things is bread made from?",a:"flour, water, salt and yeast",d:["milk, eggs, sugar and butter","rice, beans, corn and oil","apples, honey, salt and nuts"],ev:[0]},
  {t:"sequence",q:"What does the baker do right after mixing the dough?",a:"kneads the dough",d:["bakes it in the oven","lets it cool","cuts it into slices"],ev:[2,3]},
  {t:"vocab",q:"In this passage, \"kneads\" means...",a:"presses and folds",d:["cuts with a knife","fills with water","paints with butter"],ev:[3]},
  {t:"main",q:"What is this passage mostly about?",a:"The steps to make bread",d:["Where farmers grow wheat","Why bread is brown","How to keep bread fresh"],ev:[2,3,4,6]},
  {t:"infer",q:"What would most likely happen without the yeast?",a:"The dough would not puff up",d:["The bread would be blue","The bread would bake faster","The bread would taste sweet"],ev:[5]}]},
{id:"g2n10",g:2,type:"n",title:"Ladybugs",text:[
  "Ladybugs are small beetles.",
  "Many are red or orange with black spots.",
  "Their bright colors tell birds, \"I taste bad!\"",
  "Ladybugs eat tiny bugs called aphids.",
  "Aphids drink the juice from plants and harm them.",
  "One ladybug can eat about fifty aphids in a day.",
  "That is why gardeners like them.",
  "A ladybug starts life as a tiny yellow egg on a leaf.",
  "The egg hatches, and a larva crawls out.",
  "Later, the larva turns into a beetle with spots."],
 qs:[
  {t:"detail",q:"What do ladybugs eat?",a:"tiny bugs called aphids",d:["green leaves","flower petals","seeds"],ev:[3]},
  {t:"sequence",q:"What comes right after the egg in a ladybug's life?",a:"a larva",d:["a beetle with spots","a yellow flower","an aphid"],ev:[7,8]},
  {t:"vocab",q:"In this passage, \"hatches\" means...",a:"comes out of its egg",d:["eats a plant","flies away fast","falls asleep"],ev:[8]},
  {t:"main",q:"What is this passage mostly about?",a:"Ladybugs and how they help gardens",d:["How birds find food","Why plants need water","How to draw a beetle"],ev:[3,5,6]},
  {t:"infer",q:"Why might a bird stay away from a ladybug?",a:"Its colors warn that it tastes bad",d:["It is too fast to catch","It hides inside a flower","It has a hard shell like a big turtle"],ev:[2]}]},
// ---- grade 3 ----
{id:"g3f06",g:3,type:"f",title:"The Recipe Letter",text:[
  "Nadia wanted to bake her grandmother's sweet date bread for the class picnic.",
  "Her grandmother lived far away in Morocco, so she sent the recipe in a letter.",
  "Nadia read each step carefully and measured the flour, eggs, and chopped dates.",
  "Her dad helped her turn on the oven.",
  "While the bread baked, the kitchen began to smell warm and sweet.",
  "But when Nadia took a bite, the bread tasted flat and plain.",
  "She looked at the letter again and gasped.",
  "The back of the page said, \"Add two spoons of honey.\"",
  "She had never turned the paper over!",
  "The next day, Nadia baked a new loaf and read both sides first.",
  "Her classmates ate every crumb."],
 qs:[
  {t:"main",q:"What is \"The Recipe Letter\" mostly about?",a:"Nadia learns to read a whole recipe",d:["Nadia visits her grandmother in Morocco","Dad teaches Nadia to use the oven","The class picnic is stopped by rain"],ev:[2,5,7,9]},
  {t:"detail",q:"What did the back of the page say to add?",a:"two spoons of honey",d:["a cup of chopped dates","three eggs","a pinch of salt"],ev:[7]},
  {t:"cause",q:"Why did the first loaf taste flat and plain?",a:"Nadia left out the honey",d:["The oven was too hot","Her dad added salt","The dates were old"],ev:[5,7,8]},
  {t:"vocab",q:"In this story, \"gasped\" means...",a:"took a quick breath in surprise",d:["laughed at a joke","fell fast asleep","sang a short song"],ev:[6]},
  {t:"feel",q:"How did Nadia most likely feel when she saw the back of the page?",a:"shocked",d:["cheerful","relaxed","sleepy"],ev:[6,8]}]},
{id:"g3f07",g:3,type:"f",title:"Mei's First Day",text:[
  "Mei had just moved from Taipei, and today was her first day at her new school.",
  "She knew some English, but the teacher talked very fast.",
  "At lunch, Mei sat alone and ate her dumplings quietly.",
  "A girl named Rosa looked over and smiled.",
  "\"Those look good,\" Rosa said. \"My grandma makes empanadas, and they look a little like that.\"",
  "Mei smiled back and held out a dumpling.",
  "Rosa tried it and said it was delicious.",
  "The next day, Rosa brought an empanada to share.",
  "The two girls traded foods and taught each other new words.",
  "By Friday, Mei did not sit alone anymore."],
 qs:[
  {t:"main",q:"What is \"Mei's First Day\" mostly about?",a:"Mei makes a new friend at school",d:["Mei teaches the class to cook dumplings","Rosa moves away to Taipei","Mei and Rosa win a cooking contest"],ev:[0,3,8,9]},
  {t:"detail",q:"What did Mei eat at lunch on her first day?",a:"dumplings",d:["empanadas","noodles","rice balls"],ev:[2]},
  {t:"cause",q:"Why did Mei sit alone at first?",a:"She was new and did not know anyone",d:["She was angry at Rosa","She did not like the lunchroom","The teacher told her to"],ev:[0,2]},
  {t:"vocab",q:"In this story, \"delicious\" means...",a:"very tasty",d:["too spicy","very cold","hard to chew"],ev:[6]},
  {t:"feel",q:"How did Mei most likely feel by Friday?",a:"happy and welcome",d:["lonely and sad","bored and tired","worried and very shy"],ev:[8,9]}]},
{id:"g3f08",g:3,type:"f",title:"Kenji's Paper Crane",text:[
  "Kenji's aunt showed him how to fold a paper crane.",
  "She made it look easy, but Kenji's first crane came out lumpy and bent.",
  "His second one tore in half.",
  "Kenji crumpled the paper and wanted to give up.",
  "His aunt smoothed out a fresh square and said, \"Slow folds make sharp wings.\"",
  "This time, Kenji pressed each fold flat with his thumbnail.",
  "He took his time and checked the picture after every step.",
  "At last, a neat crane sat in his hand.",
  "Kenji made five more and hung them over his sister's bed.",
  "She said they looked like birds flying home."],
 qs:[
  {t:"main",q:"What is \"Kenji's Paper Crane\" mostly about?",a:"Kenji learns to fold a crane by going slowly",d:["Kenji's aunt teaches him to draw birds and flowers","Kenji's sister builds a bird house","Kenji tears up all of his paper"],ev:[0,4,5,7]},
  {t:"detail",q:"What did Kenji use to press each fold flat?",a:"his thumbnail",d:["a ruler","a spoon","his elbow"],ev:[5]},
  {t:"cause",q:"Why did Kenji crumple the paper?",a:"His first two cranes did not turn out well",d:["His aunt told him to throw all of the paper away","He wanted to make a paper ball","The paper was the wrong color"],ev:[1,2,3]},
  {t:"vocab",q:"In this story, \"crumpled\" means...",a:"squeezed into a messy ball",d:["folded into a neat square","painted bright red","cut into strips"],ev:[3]},
  {t:"feel",q:"How did Kenji feel after his second crane tore?",a:"upset",d:["proud","calm","sleepy"],ev:[2,3]}]},
{id:"g3f09",g:3,type:"f",title:"The Tomato Helper",text:[
  "Mrs. Park next door hurt her arm and could not water her garden.",
  "Olu saw her tomato plants drooping in the hot sun.",
  "He knocked on her door and offered to help.",
  "Every afternoon after school, Olu filled the watering can and soaked the soil.",
  "He pulled weeds and tied the tall stems to sticks so they would not fall over.",
  "Mrs. Park watched from her porch and told him stories about her garden in Korea.",
  "After three weeks, the plants were heavy with red tomatoes.",
  "Mrs. Park filled a basket for Olu's family.",
  "\"You grew these, not me,\" she said with a smile."],
 qs:[
  {t:"main",q:"What is \"The Tomato Helper\" mostly about?",a:"Olu helps a neighbor care for her garden",d:["Olu plants his own garden in Korea","Mrs. Park teaches Olu to cook tomato soup","Olu and Mrs. Park sell tomatoes"],ev:[2,3,4,6]},
  {t:"detail",q:"What did Olu tie the tall stems to?",a:"sticks",d:["the fence","the porch","a basket"],ev:[4]},
  {t:"cause",q:"Why could Mrs. Park not water her garden?",a:"She had hurt her arm",d:["She was away in Korea","Her watering can was lost","It rained every day"],ev:[0]},
  {t:"vocab",q:"In this story, \"drooping\" means...",a:"bending down weakly",d:["growing very tall","turning bright red","standing up straight"],ev:[1]},
  {t:"feel",q:"How did Mrs. Park most likely feel about Olu's help?",a:"glad",d:["annoyed","jealous","nervous"],ev:[5,7,8]}]},
{id:"g3f10",g:3,type:"f",title:"The Class Play",text:[
  "Diego had a big part in the class play about the water cycle.",
  "He played the sun, and he had six lines to say.",
  "He practiced them at home in front of the mirror every night.",
  "On the night of the show, Diego looked out at all the families and froze.",
  "His mind went blank, and the room was very quiet.",
  "Then his friend Hana, who played a raindrop, whispered his first word.",
  "\"Warm,\" she said softly.",
  "Diego remembered the rest at once.",
  "\"Warm rays heat the water, and up it goes!\" he called out.",
  "At the end, the families clapped, and Diego thanked Hana for her help."],
 qs:[
  {t:"main",q:"What is \"The Class Play\" mostly about?",a:"A friend helps Diego remember his lines",d:["Diego writes a play about the water cycle","Hana gets the part of the sun","The class play is stopped by a storm"],ev:[3,5,7,9]},
  {t:"detail",q:"What part did Hana play?",a:"a raindrop",d:["the sun","a cloud","a river"],ev:[5]},
  {t:"cause",q:"Why was the room very quiet?",a:"Diego had forgotten his lines",d:["The play had not started yet","The families had gone home","Hana was singing a song"],ev:[3,4]},
  {t:"vocab",q:"In this story, \"froze\" means...",a:"stopped and could not move",d:["turned into ice","felt very cold","ran off the stage"],ev:[3]},
  {t:"feel",q:"How did Diego most likely feel toward Hana at the end?",a:"grateful",d:["annoyed","jealous","confused"],ev:[9]}]},
{id:"g3n06",g:3,type:"n",title:"From Caterpillar to Butterfly",text:[
  "A butterfly begins life as a tiny egg on a leaf.",
  "When the egg hatches, a caterpillar crawls out.",
  "The caterpillar is very hungry, so it eats leaves all day long.",
  "As it grows, it sheds its skin several times.",
  "Next, the caterpillar hangs from a twig and forms a hard case called a chrysalis.",
  "Inside the chrysalis, its body slowly changes.",
  "After about two weeks, a butterfly pushes its way out.",
  "Its wings are wet and crumpled at first.",
  "It waits for them to dry before it flies away to find flowers."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How a caterpillar changes into a butterfly",d:["What butterflies eat","Why leaves are green","How birds find caterpillars to feed their babies"],ev:[0,1,4,6]},
  {t:"detail",q:"What is the hard case called?",a:"a chrysalis",d:["a cocoon","a nest","a shell"],ev:[4]},
  {t:"cause",q:"Why does a new butterfly wait before it flies away?",a:"Its wings need to dry first",d:["It is too hungry to fly","It needs to lay eggs first","It is waiting for night"],ev:[7,8]},
  {t:"vocab",q:"In this passage, \"sheds\" means...",a:"gets rid of an old outer layer",d:["eats a leaf","spins a web","grows a wing"],ev:[3]},
  {t:"infer",q:"Why do you think a caterpillar eats so much?",a:"It needs food to grow and change",d:["It is getting ready to sleep","Leaves help it see","It wants to save leaves for birds"],ev:[2,3]}]},
{id:"g3n07",g:3,type:"n",title:"Hot Air Balloons",text:[
  "A hot air balloon can float high above the ground without wings or an engine.",
  "It works because hot air is lighter than the cool air around it.",
  "A burner under the balloon makes a flame to heat the air inside.",
  "As the air warms, the balloon rises.",
  "To come down, the pilot lets the air cool or opens a flap at the top.",
  "A balloon cannot be steered like a car.",
  "Instead, the pilot moves up or down to find winds that blow in different directions.",
  "The first riders in a hot air balloon, in 1783, were a sheep, a duck, and a rooster!"],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How hot air balloons go up, come down and move",d:["How to build a paper airplane","Why ducks can fly","How wind is made"],ev:[1,3,4,6]},
  {t:"detail",q:"Who were the first riders in a hot air balloon?",a:"a sheep, a duck, and a rooster",d:["two pilots","a dog and a cat","three farmers"],ev:[7]},
  {t:"cause",q:"Why does the balloon rise when the burner is on?",a:"The air inside gets hot and lighter",d:["The flame pushes it up like a rocket does","The wind blows it up","The basket gets lighter"],ev:[1,2,3]},
  {t:"vocab",q:"In this passage, \"steered\" means...",a:"guided in a chosen direction",d:["filled with air","painted with stripes","tied to the ground"],ev:[5]},
  {t:"infer",q:"The pilot wants to go east, but the wind blows west. What might the pilot try?",a:"Go higher or lower to find a wind going east",d:["Turn the balloon around with a big steering wheel","Open the flap and float west","Wait for the sun to set"],ev:[6]}]},
{id:"g3n08",g:3,type:"n",title:"A Can's Second Life",text:[
  "When you drop an aluminum can into a recycling bin, its journey has just begun.",
  "A truck carries the cans to a recycling center.",
  "There, machines crush them into large blocks.",
  "Next, the blocks are shredded into small pieces and melted in a very hot furnace.",
  "The liquid metal is poured into molds and cooled into bars.",
  "Then the bars are rolled into thin sheets.",
  "Factories cut the sheets and shape them into new cans.",
  "The new can may be back on a store shelf in about two months.",
  "Making cans from old ones uses much less energy than making them from new metal."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How old cans are turned into new cans",d:["Why trucks carry trash","How to open a can safely","Where new metal is dug from the ground"],ev:[0,3,6,7]},
  {t:"detail",q:"What do the machines at the recycling center do first?",a:"crush the cans into blocks",d:["roll them into sheets","paint them","fill them with juice"],ev:[2]},
  {t:"cause",q:"Why is recycling cans helpful?",a:"It uses less energy than making new metal",d:["It makes the drinks inside cans taste better","It makes trucks go faster","It keeps cans cold"],ev:[8]},
  {t:"vocab",q:"In this passage, a \"furnace\" is...",a:"a very hot oven for melting",d:["a cold storage room","a kind of truck","a metal sheet"],ev:[3]},
  {t:"feature",q:"The words \"Next\" and \"Then\" help the reader...",a:"follow the order of the steps",d:["find the biggest machine","learn new words for colors","see where the cans are sold"],ev:[3,5]}]},
{id:"g3n09",g:3,type:"n",title:"The Great Wall of China",text:[
  "The Great Wall of China is one of the longest structures ever built by people.",
  "It stretches across mountains, deserts, and grasslands in northern China.",
  "Workers built it over many hundreds of years.",
  "Some parts are made of packed earth, and others are made of stone and brick.",
  "The wall was built to help guard China's northern border.",
  "Guards watched from tall towers along the top.",
  "To send a warning, they lit fires and sent smoke signals from tower to tower.",
  "Some people say you can see the wall from space with just your eyes.",
  "Astronauts say that is not true, because the wall is too narrow."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"What the Great Wall is and why it was built",d:["How astronauts travel to space and back home again","Why China has many deserts","How to make bricks from clay"],ev:[0,2,4]},
  {t:"detail",q:"How did guards send a warning from tower to tower?",a:"with fires and smoke signals",d:["by sending letters","with bells","with mirrors"],ev:[6]},
  {t:"cause",q:"Why was the wall built?",a:"To help guard the northern border",d:["To hold back a river","To give visitors a place to walk","To mark where a road would go"],ev:[4]},
  {t:"vocab",q:"In this passage, \"stretches\" means...",a:"reaches over a long distance",d:["bends like rubber","gets shorter","stands up tall"],ev:[1]},
  {t:"infer",q:"Why do you think the towers were built tall?",a:"So guards could see far away",d:["So visitors could rest","To store bricks","To catch rain water"],ev:[5,6]}]},
{id:"g3n10",g:3,type:"n",title:"Sea Turtle Nests",text:[
  "Sea turtles spend almost their whole lives in the ocean.",
  "But a mother turtle comes onto a sandy beach to lay her eggs.",
  "At night, she digs a hole with her back flippers.",
  "She lays about one hundred eggs and covers them with sand.",
  "Then she crawls back to the sea.",
  "About two months later, the baby turtles, called hatchlings, dig their way out.",
  "They crawl toward the brightest light, which is usually the moon shining on the water.",
  "Bright lights from houses can confuse them and lead them the wrong way.",
  "That is why some beach towns turn off outdoor lights when the turtles are nesting."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How sea turtles nest and how babies reach the sea",d:["How turtles grow their shells","Why the moon shines at night","How beach towns build their houses close to the water"],ev:[1,3,5,6]},
  {t:"detail",q:"What does a mother turtle use to dig the hole?",a:"her back flippers",d:["her front teeth","a stick","her shell"],ev:[2]},
  {t:"cause",q:"Why do some beach towns turn off outdoor lights?",a:"Bright lights can lead hatchlings the wrong way",d:["To help people sleep","To save money on lights","To let the mother turtles see the stars above the sea"],ev:[7,8]},
  {t:"vocab",q:"In this passage, \"hatchlings\" are...",a:"baby turtles just out of their eggs",d:["grown-up turtles","turtle eggs","holes in the sand"],ev:[5]},
  {t:"infer",q:"What would most likely help hatchlings on a beach at night?",a:"Keeping the beach dark",d:["Shining flashlights on the sand","Playing loud music","Building more houses"],ev:[6,7]}]},
// ---- grade 4 ----
{id:"g4f06",g:4,type:"f",title:"Aisha's Bake Sale",text:[
  "Aisha wanted to raise money for new books for the school library, so she planned a bake sale all by herself.",
  "She baked three dozen cookies, made the signs, and set up the table before school.",
  "By lunch, she had sold only six cookies, and she was too tired to call out to the students walking by.",
  "Her friends Ben and Lucía noticed her slumped behind the table.",
  "\"Why didn't you ask us?\" Lucía asked.",
  "Aisha admitted that she had wanted to prove she could do it alone.",
  "Ben offered to make a bigger sign, and Lucía said she could play her guitar to draw a crowd.",
  "After school, music filled the hallway, and families lined up at the table.",
  "Every cookie was gone in twenty minutes.",
  "That night, Aisha counted the money and smiled.",
  "She had raised enough for ten new books, and she knew she could not have done it alone."],
 qs:[
  {t:"main",q:"What is this story mostly about?",a:"Aisha's friends help her bake sale succeed",d:["Aisha learns to bake three dozen cookies for her class","Lucía gives a guitar concert at school","The library gets a brand new building"],ev:[0,6,7,10]},
  {t:"infer",q:"Why did Aisha not ask her friends for help at first?",a:"She wanted to show she could do it alone",d:["Her friends were away that week","She thought they did not like cookies","The teacher told her she had to do the work by herself"],ev:[5]},
  {t:"summary",q:"Which sentence is the best summary of the story?",a:"A bake sale goes well once friends join in",d:["A girl sells six cookies and then gives up for good","Two friends start a band in the school hallway","A library buys books with money it found"],ev:[0,2,6,8]},
  {t:"vocab",q:"In this story, \"slumped\" means...",a:"sitting in a tired, drooping way",d:["standing up very straight","jumping with joy","running in circles"],ev:[3]},
  {t:"theme",q:"Which lesson does this story teach?",a:"Working together can do more than working alone",d:["It is best to always work alone","Cookies are more important to a school than books are","Music is more fun than reading"],ev:[5,6,10]}]},
{id:"g4f07",g:4,type:"f",title:"Grandfather's Drum",text:[
  "Every summer, Kwame's grandfather visited from Ghana and brought his old wooden drum.",
  "This year, Kwame asked if he could learn to play it.",
  "Grandfather showed him a simple rhythm: slap, tap, tap, slap.",
  "Kwame tried to play fast like his grandfather, but his hands got tangled, and the beat fell apart.",
  "\"Listen first,\" Grandfather said. \"The drum is a conversation, not a race.\"",
  "So Kwame closed his eyes and listened while Grandfather played the rhythm again and again.",
  "Then he played it slowly, one beat at a time, until his hands found the pattern.",
  "Day by day, he played a little faster.",
  "On the last night of the visit, the family gathered in the backyard.",
  "Grandfather played one part, and Kwame answered with his own.",
  "Their drums talked back and forth under the stars, and everyone clapped along."],
 qs:[
  {t:"main",q:"What is this story mostly about?",a:"Kwame learns a rhythm from his grandfather",d:["Kwame's family takes a long trip to Ghana","Grandfather builds a new wooden drum","Kwame plays a drum in a school race"],ev:[1,2,6,10]},
  {t:"infer",q:"What did Grandfather mean when he said the drum is \"a conversation, not a race\"?",a:"Listening matters more than speed",d:["Drums are only for talking to friends","Kwame should play as fast as he can","The drum is too old to play"],ev:[4,5]},
  {t:"summary",q:"Which sentence is the best summary of the story?",a:"A boy learns to drum by listening and going slowly",d:["A boy plays the drum perfectly on the first day","A grandfather sells his drum before he leaves","A family moves from Ghana to a new home"],ev:[3,4,6,9]},
  {t:"vocab",q:"In this story, \"tangled\" means...",a:"mixed up and out of order",d:["clean and neat","strong and quick","warm and dry"],ev:[3]},
  {t:"theme",q:"Which lesson does this story teach?",a:"Patience and listening help us learn",d:["Old things should be put away","The fastest player is always the best player","Music should only be played alone"],ev:[4,5,6,7]}]},
{id:"g4f08",g:4,type:"f",title:"The Sunflower Fence",text:[
  "Ana and her neighbor, Mr. Lindqvist, both loved to garden, but they did not agree about the fence between their yards.",
  "Ana wanted to grow tall sunflowers along it, and Mr. Lindqvist worried the flowers would block the sun from his tomatoes.",
  "For a week, they barely waved to each other.",
  "Then Ana had an idea.",
  "She asked Mr. Lindqvist to walk along the fence with her and look at the garden together.",
  "They saw that his tomatoes grew only near the middle of the fence.",
  "So Ana planted her sunflowers at the far corner, where they would not block his plants.",
  "In return, Mr. Lindqvist gave her extra tomato plants for her own yard.",
  "By August, golden sunflowers nodded over one corner, and red tomatoes filled the middle.",
  "The two neighbors shared lemonade by the fence and laughed about their silly week of silence."],
 qs:[
  {t:"main",q:"What is this story mostly about?",a:"Two neighbors solve a problem about their gardens",d:["Ana grows the tallest sunflowers in town","Mr. Lindqvist builds a new fence","Two neighbors move to a sunnier street across town"],ev:[0,1,6,9]},
  {t:"infer",q:"Why did the neighbors \"barely wave\" for a week?",a:"They were upset with each other",d:["They were too busy gardening every day","They could not see over the tall fence","They had never met before"],ev:[0,1,2]},
  {t:"summary",q:"Which sentence is the best summary of the story?",a:"Two neighbors who disagree find a plan for both",d:["A girl's sunflowers block all of her neighbor's tomatoes","A man gives away every one of his tomato plants","Two neighbors stop gardening and drink lemonade"],ev:[0,4,6,7]},
  {t:"vocab",q:"In this story, \"silence\" means...",a:"a time without talking",d:["a loud fight","a sunny day","a long walk"],ev:[9]},
  {t:"theme",q:"Which lesson does this story teach?",a:"Talking things over can solve a disagreement",d:["Flowers are better than vegetables","It is best to stay away from neighbors","Fences keep friends apart"],ev:[4,6,7,9]}]},
{id:"g4f09",g:4,type:"f",title:"Saving for a Scooter",text:[
  "Diego wanted a blue scooter that cost sixty dollars, but he had only nine dollars in his jar.",
  "His mom suggested that he earn the rest instead of waiting for his birthday.",
  "So Diego made a plan.",
  "He walked Mrs. Hall's dog every afternoon, and he helped his uncle sweep the bakery on Saturdays.",
  "Every time he was paid, he dropped the money into the jar and marked a line on a chart taped to the wall.",
  "Some weeks were slow, and once he almost spent his savings on a video game.",
  "He looked at the chart, saw how far he had come, and put the money back.",
  "After ten weeks, the line on the chart finally reached the top.",
  "Diego counted his coins and bills at the store counter, and the clerk handed him the scooter.",
  "He rode it home slowly, feeling prouder than he had ever felt about anything he owned."],
 qs:[
  {t:"main",q:"What is this story mostly about?",a:"Diego saves up to buy a scooter",d:["Diego gets a scooter for his birthday","Diego opens his own bakery","Diego wins a video game at the store"],ev:[0,2,4,7]},
  {t:"infer",q:"Why did Diego put the money back instead of buying the game?",a:"The chart showed he was close to his goal",d:["The store had run out of games","His uncle told him he had to","He did not like video games"],ev:[5,6]},
  {t:"summary",q:"Which sentence is the best summary of the story?",a:"A boy works and saves for weeks to buy a scooter",d:["A boy spends his money on a game and is sorry","A boy borrows money from his uncle to buy a bike","A boy sweeps a bakery to earn free bread"],ev:[0,3,4,7]},
  {t:"vocab",q:"In this story, \"savings\" means...",a:"money that has been put away",d:["coins found on the ground","a list of chores","prizes from a game"],ev:[5]},
  {t:"theme",q:"Which lesson does this story teach?",a:"Hard work and patience can help you reach a goal",d:["It is better to wait for gifts","Money should be spent right away","Video games are a waste of time and of money"],ev:[3,4,6,9]}]},
{id:"g4f10",g:4,type:"f",title:"Signs of Friendship",text:[
  "When a new boy named Eli moved in across the street, Maya waved and called hello, but he did not answer.",
  "Later she saw him talking with his mother, and their hands were moving quickly.",
  "Her mom explained that Eli was deaf and that his family used American Sign Language.",
  "Maya felt silly for thinking he had ignored her.",
  "That night, she watched videos and learned to sign \"hello,\" \"friend,\" and \"want to play?\"",
  "The next morning, she walked over and signed the words slowly.",
  "Eli's face lit up, and he signed back so fast that Maya laughed and shook her head.",
  "He slowed down and showed her how to sign \"basketball.\"",
  "All summer, they shot hoops in his driveway, and Maya learned a new sign almost every day.",
  "By fall, she could tell jokes with her hands."],
 qs:[
  {t:"main",q:"What is this story mostly about?",a:"Maya learns sign language to be friends with Eli",d:["Eli teaches Maya to play the drums","Maya moves to a new street","Eli joins Maya's basketball team at school"],ev:[2,4,5,8]},
  {t:"infer",q:"Why did Maya feel silly?",a:"Eli had not heard her, so he was not rude",d:["She had waved at the wrong house","She forgot her new friend's name","Her mom laughed at her"],ev:[0,2,3]},
  {t:"summary",q:"Which sentence is the best summary of the story?",a:"A girl learns sign language and makes a friend",d:["A boy moves away and leaves his basketball behind","A girl watches videos all summer instead of playing","A mother teaches her son to play basketball"],ev:[2,4,6,8]},
  {t:"vocab",q:"In this story, \"ignored\" means...",a:"paid no attention to on purpose",d:["shouted at","followed closely","helped out"],ev:[3]},
  {t:"theme",q:"Which lesson does this story teach?",a:"Learning about others helps friendships grow",d:["It is rude not to answer when someone says hello","Basketball is the best summer game","Friends should always talk the same way"],ev:[3,4,8,9]}]},
{id:"g4n06",g:4,type:"n",title:"How We Hear",text:[
  "Every sound you hear starts as a vibration, a quick back-and-forth movement.",
  "When a drum is hit, its skin shakes and pushes on the air around it.",
  "The air passes the shaking along in waves, called sound waves.",
  "Your outer ear is shaped like a cup, so it catches these waves and sends them into a tube.",
  "At the end of the tube is the eardrum, a thin piece of skin that vibrates when sound waves hit it.",
  "Next, three tiny bones pass the vibrations along.",
  "One of them, the stirrup, is the smallest bone in the human body.",
  "The vibrations then reach a snail-shaped part filled with fluid, called the cochlea.",
  "Tiny hairs inside it bend and send signals to your brain.",
  "Finally, your brain tells you what you heard, whether it is a whisper or a thunderclap."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How sound travels into the ear and to the brain",d:["Why drums are louder than whispers","How to keep your ears clean","Why some animals have big ears"],ev:[0,3,4,8,9]},
  {t:"infer",q:"Why might a torn eardrum make it harder to hear?",a:"It could not vibrate well to pass sound on",d:["Sound waves would move faster","The brain would get too many signals","The outer ear would lose its cup shape"],ev:[4,5]},
  {t:"summary",q:"Which sentence is the best summary of the passage?",a:"Ear parts pass sound along until the brain gets it",d:["Drums make sound by shaking their skins","The stirrup is the smallest bone in the body","The outer ear is shaped just like a cup"],ev:[2,4,5,8]},
  {t:"vocab",q:"In this passage, a \"vibration\" is...",a:"a quick back-and-forth movement",d:["a loud bang","a kind of bone","a long tube"],ev:[0]},
  {t:"structure",q:"How is most of this passage organized?",a:"It follows sound step by step through the ear",d:["It compares two kinds of drums","It tells a story about a girl who hears thunder","It lists reasons to protect your ears"],ev:[3,4,5,7,9]}]},
{id:"g4n07",g:4,type:"n",title:"Tiny, Fast Hummingbirds",text:[
  "Hummingbirds are the smallest birds in the world.",
  "The tiniest kind, the bee hummingbird of Cuba, is only about two inches long.",
  "A hummingbird's wings can beat about fifty times every second, which makes the humming sound that gives the bird its name.",
  "These quick wings let it hover in one spot and even fly backward, which few other birds can do.",
  "Hummingbirds drink sweet nectar from flowers with their long beaks and tongues.",
  "They also eat tiny insects for protein.",
  "Because they use so much energy, they must eat many times every hour.",
  "At night, a hummingbird rests in a deep sleep called torpor, and its body cools down to save energy.",
  "Some hummingbirds even fly across the Gulf of Mexico in spring, about five hundred miles without stopping."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How hummingbirds are built for a busy life",d:["Where Cuba is on a map","How flowers make their sweet nectar","Why birds fly south in winter"],ev:[0,2,3,6]},
  {t:"infer",q:"Why might a hummingbird visit so many flowers in a day?",a:"It needs lots of food for energy",d:["It is looking for a place to sleep at night","It wants to hum for other birds","It is building a nest of petals"],ev:[4,6]},
  {t:"summary",q:"Which sentence is the best summary of the passage?",a:"Hummingbirds are tiny, fast birds that eat often",d:["Hummingbirds sleep all day and all night","Hummingbirds fly backward to escape from cats","Hummingbirds eat only insects and never visit flowers"],ev:[0,2,6]},
  {t:"vocab",q:"In this passage, \"hover\" means...",a:"stay in one place in the air",d:["dive down quickly","sing a song","land on a branch"],ev:[3]},
  {t:"structure",q:"How does the author mostly organize this passage?",a:"By giving facts about one kind of animal",d:["By telling the events of a story","By comparing two different kinds of birds","By listing steps to follow"],ev:[0,2,4,7]}]},
{id:"g4n08",g:4,type:"n",title:"How the Bicycle Changed",text:[
  "The bicycle took many years and many inventors to become the machine we ride today.",
  "In 1817, a German inventor named Karl Drais built a wooden \"running machine\" with two wheels and no pedals.",
  "Riders pushed it along by running their feet on the ground.",
  "In the 1860s, inventors in France added pedals to the front wheel.",
  "These bikes were so bumpy on stone streets that people called them \"boneshakers.\"",
  "Next came the high-wheeler, with a giant front wheel that let riders go faster with each turn of the pedals.",
  "However, it was hard to climb onto, and riders often tumbled over the front.",
  "In the 1880s, the \"safety bicycle\" arrived, with two wheels of the same size and a chain that turned the back wheel.",
  "A few years later, tires filled with air made rides smooth.",
  "The shape of that safety bicycle is still the shape of most bikes today."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How the bicycle changed over time",d:["How to ride a bike safely on busy city streets","Why German inventors liked wood","How tires are filled with air"],ev:[0,1,5,7,9]},
  {t:"infer",q:"Why was the high-wheeler not a good bike for everyone?",a:"It was hard to get on and easy to fall from",d:["It had no pedals at all","It could only go very slowly","It was too small for grown-ups"],ev:[6]},
  {t:"summary",q:"Which sentence is the best summary of the passage?",a:"Bikes changed from no pedals to the shape we use now",d:["A German inventor built the very first car","Boneshakers were the most comfortable bikes ever made","People stopped riding bikes in the 1880s"],ev:[1,3,5,7,9]},
  {t:"vocab",q:"In this passage, \"tumbled\" means...",a:"fell over",d:["sped up","rang a bell","sat down"],ev:[6]},
  {t:"structure",q:"How is this passage mostly organized?",a:"It tells events in time order",d:["It explains a problem and how to solve it","It compares two kinds of trains","It describes one place in detail"],ev:[1,3,5,7,8]}]},
{id:"g4n09",g:4,type:"n",title:"The Giant Saguaro",text:[
  "The saguaro is a giant cactus that grows in the Sonoran Desert of Arizona and Mexico.",
  "It grows very slowly.",
  "After ten years, a young saguaro may be only a few inches tall.",
  "Many saguaros do not grow their first arms until they are about seventy years old.",
  "A grown saguaro can reach forty feet tall and live for more than one hundred fifty years.",
  "Its stem has folds, like the pleats of an accordion.",
  "After a big rain, the folds spread out as the cactus soaks up water, and the stem gets fatter.",
  "The saguaro then lives on that stored water during long dry months.",
  "Many desert animals depend on it.",
  "Woodpeckers carve nest holes in its stem, and tiny elf owls move into old holes later.",
  "Bats and birds drink the nectar of its white flowers in late spring."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How the saguaro lives and helps desert animals",d:["How to grow a cactus at home","Why it rarely rains in Arizona","How woodpeckers find insects to eat in the desert"],ev:[0,6,7,8]},
  {t:"infer",q:"Why is it rare to see a young saguaro with arms?",a:"Arms usually grow only after many years",d:["Young saguaros lose their arms in the rain","Birds eat the arms of young cactuses","Arms grow only on cactuses in Mexico"],ev:[3]},
  {t:"summary",q:"Which sentence is the best summary of the passage?",a:"The slow saguaro stores water and shelters animals",d:["Woodpeckers are the only animals in the desert","Saguaros grow forty feet tall in ten years","Rain falls in the desert almost every day"],ev:[1,6,7,9]},
  {t:"vocab",q:"In this passage, \"depend\" on something means to...",a:"need it to live",d:["be afraid of it","stay far away from it","eat all of it"],ev:[8]},
  {t:"structure",q:"How is this passage mostly organized?",a:"It describes the features of one plant",d:["It tells events from one day in time order","It compares a cactus with an oak tree","It explains a problem and its solution"],ev:[0,4,5,8]}]},
{id:"g4n10",g:4,type:"n",title:"Rice Around the World",text:[
  "Rice is the main food for more than half of the people on Earth.",
  "Most rice grows in flooded fields called paddies.",
  "Farmers plant young rice plants in shallow water, which helps keep many weeds from growing.",
  "On steep hills in places like the Philippines, farmers built giant steps called terraces.",
  "Each step is a flat field that can hold water.",
  "When the grains are ripe, the fields are drained, and the rice is cut and dried.",
  "Next, machines or workers remove the hard outer shell, called the husk.",
  "Brown rice keeps a thin layer under the husk, while white rice has that layer polished away.",
  "Then the rice is ready to cook.",
  "Around the world, people make it into many dishes, such as paella in Spain, jollof rice in West Africa, and biryani in India."],
 qs:[
  {t:"main",q:"What is this passage mostly about?",a:"How rice is grown, prepared and eaten",d:["Why paddies are full of fish","How to cook paella","Why hills in the Philippines are so steep and tall"],ev:[0,1,5,9]},
  {t:"infer",q:"Why do so many places have their own rice dishes?",a:"People all over the world eat rice",d:["Rice grows only in Spain","Every country has terraces on its hills","Rice must be eaten raw"],ev:[0,9]},
  {t:"summary",q:"Which sentence is the best summary of the passage?",a:"Rice is grown in wet fields, cleaned, and cooked",d:["Rice grows best on dry and sandy hills","Only people in Asia eat rice at home with their families","Rice is always polished until it is white"],ev:[1,5,6,9]},
  {t:"vocab",q:"In this passage, the \"husk\" is...",a:"the hard outer shell of a grain",d:["a flooded field","a step on a hill","a kind of rice dish"],ev:[6]},
  {t:"structure",q:"How is most of this passage organized?",a:"It follows rice from the field to the table",d:["It compares rice and wheat","It tells the life story of one farmer","It lists rules for cooking rice"],ev:[1,5,6,8]}]},
// ---- grade 5 ----
{id:"g5f06",g:5,type:"f",title:"The Scrap Rover",text:[
  "For the science fair, Lin and her partner, Tobi, had to build a small rover that could climb a wooden ramp.",
  "Lin wanted to buy a motor kit, but Tobi insisted they use only things they could find at home.",
  "\"Anyone can buy a kit,\" he argued. \"Building from scrap is the real challenge.\"",
  "Lin rolled her eyes, but she agreed to try it his way for one week.",
  "They collected bottle caps for wheels, a shoebox for the body, and a small motor from an old toy in Tobi's garage.",
  "Their first rover spun in circles because one wheel was larger than the other.",
  "The second version reached the ramp but slid backward halfway up.",
  "Lin noticed that the bottle caps were too smooth to grip the wood.",
  "She wrapped each cap with rubber bands, and the third rover crawled all the way to the top.",
  "At the fair, the judges asked many questions about how they had solved each problem.",
  "Lin and Tobi explained every failed version, using photos they had taken along the way.",
  "They did not win first place, but they earned a special ribbon for creative engineering.",
  "On the bus home, Lin admitted that the scrap rover had taught her more than a kit ever could."],
 qs:[
  {t:"infer",q:"Why did the judges give Lin and Tobi a special ribbon?",a:"They solved problems in clever ways",d:["Their rover was the fastest one at the fair","They bought the most expensive kit","They had the neatest poster"],ev:[9,10,11]},
  {t:"compare",q:"How did Lin's view of building from scrap change?",a:"She doubted it at first but later valued it",d:["She loved it at first but later regretted it","She always thought kits were a waste of money","She never cared how the rover was built"],ev:[3,12]},
  {t:"pov",q:"What did Tobi believe about building the rover?",a:"Building from scrap was a bigger challenge",d:["A kit was the only way to win a prize","An adult should build the rover","Scrap parts would break too easily"],ev:[2]},
  {t:"vocab",q:"In this story, \"insisted\" means...",a:"said firmly and would not give in",d:["asked in a quiet voice","forgot to mention","agreed right away"],ev:[1]},
  {t:"theme",q:"Which sentence states a lesson of the story?",a:"Mistakes along the way can teach the most",d:["Winning first place is all that matters","Buying a kit is always the smartest choice","Partners should never disagree"],ev:[5,8,10,12]}]},
{id:"g5f07",g:5,type:"f",title:"Aunt Malee's Noodle Stand",text:[
  "Every Friday evening, Pim helped her aunt Malee at a busy night market in Bangkok, where her aunt sold bowls of noodle soup.",
  "Pim's job was simple: wipe the tables, carry bowls, and say thank you to every customer.",
  "One night, Aunt Malee had to leave for a few minutes to buy more limes, and she asked Pim to watch the money box.",
  "\"Just take the money and make change,\" she said. \"You know your numbers.\"",
  "Pim's heart pounded as a long line formed in front of the stand.",
  "A man ordered two bowls and handed her a large bill, and she counted out his change slowly and carefully.",
  "Then a visitor who spoke only a little Thai pointed at the menu and held up three fingers.",
  "Pim smiled, said \"three\" in English, and showed him the price with her fingers.",
  "When Aunt Malee returned with the limes, the line was moving smoothly and the money box was in perfect order.",
  "She squeezed Pim's shoulder.",
  "Later, as they packed up the stand, Pim realized she was no longer nervous about the money box at all.",
  "In fact, she hoped her aunt would need more limes next Friday."],
 qs:[
  {t:"infer",q:"Why did Pim hope her aunt would need more limes next Friday?",a:"She enjoyed being trusted to run the stand",d:["She wanted to eat all the limes","She did not like carrying bowls","She wanted to go home early"],ev:[10,11]},
  {t:"compare",q:"How was Pim at the start of her turn at the money box compared with the end?",a:"Nervous at first, then confident",d:["Bored at first, then sleepy and ready to go home","Confident at first, then worried","Angry at first, then sad"],ev:[4,10]},
  {t:"pov",q:"From the story, how does Aunt Malee most likely see Pim?",a:"As a helper she can trust",d:["As a child who should only wipe tables","As a worker who makes many mistakes","As a customer who needs soup"],ev:[2,3,8,9]},
  {t:"vocab",q:"In this story, \"smoothly\" means...",a:"easily, without trouble",d:["very slowly","with a lot of noise","in a crooked way"],ev:[8]},
  {t:"theme",q:"Which sentence states the lesson of this story?",a:"Being trusted with a job can build confidence",d:["Night markets are too busy for children","It is easier to work alone than with family","Learning other languages is not useful"],ev:[2,8,10]}]},
{id:"g5f08",g:5,type:"f",title:"From the Mountains to the Lake",text:[
  "When Amaru's family moved from Cusco, Peru, to Chicago, he felt as if he had landed on another planet.",
  "In Cusco, the mountains rose around his neighborhood like the walls of a giant bowl.",
  "In Chicago, the land was so flat that the sky seemed to swallow everything.",
  "At school, Amaru barely spoke, and at home he scrolled through photos of the mountains.",
  "His older sister, Sisa, saw things differently.",
  "\"Have you seen the lake?\" she asked. \"It's so big it looks like the ocean.\"",
  "One Saturday, she dragged him to the shore of Lake Michigan.",
  "Amaru stood on the sand and stared at the gray-blue water stretching to the edge of the sky.",
  "Waves rolled in, and gulls circled overhead.",
  "\"The mountains made you feel safe,\" Sisa said. \"Maybe the lake can make you feel free.\"",
  "Amaru did not answer right away, but he picked up a smooth stone and put it in his pocket.",
  "That night, he placed it on his shelf beside a small photo of the mountains.",
  "For the first time, his new home felt a little bit like his own."],
 qs:[
  {t:"infer",q:"Why did Amaru put the stone beside the photo of the mountains?",a:"He was starting to value both homes",d:["He wanted to throw it at the gulls","He planned to give it to Sisa as a gift","He thought the stone came from Peru"],ev:[10,11,12]},
  {t:"compare",q:"How is Chicago different from Cusco in the story?",a:"Chicago is flat, but Cusco has mountains",d:["Chicago has mountains, but Cusco is flat","Both cities are next to an ocean","Cusco is bigger than Chicago"],ev:[1,2]},
  {t:"pov",q:"How does Sisa see the move to Chicago?",a:"As a chance to find new things to love",d:["As a mistake the family must fix","As a reason to stay inside","As the worst thing that ever happened"],ev:[4,5,9]},
  {t:"vocab",q:"In this story, \"barely\" means...",a:"almost not at all",d:["very loudly","all the time","in a happy way"],ev:[3]},
  {t:"theme",q:"Which sentence states the lesson of this story?",a:"A new place can feel like home with time",d:["Mountains are better than lakes","Older sisters are always right about everything","It is best never to move"],ev:[9,11,12]}]},
{id:"g5f09",g:5,type:"f",title:"The Chess Rematch",text:[
  "Sana had been the best chess player in her club for two years, so she expected an easy win against Felix, a quiet second grader.",
  "She moved quickly, barely looking at the board, and chatted with her friends between turns.",
  "Felix, on the other hand, studied every piece before he touched it.",
  "Twenty minutes later, Felix trapped her king in a corner, and the game was over.",
  "Sana's cheeks burned as the other players clapped.",
  "She wanted to walk out, but she remembered her coach's words: \"Every loss is a lesson in disguise.\"",
  "So she shook Felix's hand and asked him how he had planned his moves.",
  "Felix explained that he always asked himself one question before each move: \"What does my opponent want?\"",
  "Sana realized that she had only been thinking about her own plans.",
  "For the next month, she practiced asking the same question at every turn.",
  "When she and Felix played again, the game lasted almost an hour, and it ended in a draw.",
  "Afterward, they set up the pieces and played again, just for fun.",
  "Both of them were grinning."],
 qs:[
  {t:"infer",q:"Why did Sana lose the first game?",a:"She did not think about Felix's moves",d:["Felix cheated when she looked away","Her friends gave Felix advice","She was sick that day and could not think"],ev:[1,2,8]},
  {t:"compare",q:"How was Felix's way of playing different from Sana's in the first game?",a:"He played slowly and carefully, and she rushed",d:["He played fast, and she was careful","They both rushed every move","He chatted with friends, and she stayed quiet"],ev:[1,2]},
  {t:"pov",q:"What does Sana's coach believe about losing?",a:"A loss can teach you something",d:["Losing means you should quit","Only winning shows real skill","A loss should be forgotten quickly"],ev:[5]},
  {t:"vocab",q:"In this story, \"in disguise\" means...",a:"hidden so it looks like something else",d:["dressed in a fancy costume","far away from home","written in a book"],ev:[5]},
  {t:"theme",q:"Which sentence states the lesson of this story?",a:"You can learn from losing if you stay open",d:["Younger players are always better","Winning fast is the best way to win any game","Chess is a game only for quiet people"],ev:[5,6,8,9]}]},
{id:"g5f10",g:5,type:"f",title:"Lessons Both Ways",text:[
  "When my grandmother, Abuela Rosa, got her first smartphone, she held it like a fragile egg.",
  "\"Too many buttons,\" she said, frowning at the screen.",
  "I offered to teach her, and she agreed, as long as I would let her teach me something in return.",
  "Every Sunday afternoon, we sat at her kitchen table.",
  "First, I showed her how to make a video call, how to take photos, and how to send a message with a smiling face.",
  "She pressed each button slowly, repeating the steps out loud so she would remember them.",
  "Then it was her turn to teach.",
  "She showed me how to make tamales, spreading the dough thin and folding the corn husks just right.",
  "My first tamales looked like lumpy pillows, and Abuela laughed until she had to wipe her eyes.",
  "By the end of the summer, she was video calling my cousins in Guadalajara every week.",
  "My tamales were finally neat enough to serve at my birthday party.",
  "I used to think that teaching was something only grown-ups did.",
  "Now I know that everyone has something to teach and something to learn."],
 qs:[
  {t:"infer",q:"Why did Abuela repeat the steps out loud?",a:"It helped her remember how to use the phone",d:["She wanted the narrator to stop talking","She was singing a song","She was talking to her cousins"],ev:[5]},
  {t:"compare",q:"How did Abuela and the narrator both do as learners?",a:"Each one struggled at first and then improved",d:["Each one gave up after the first try","Only Abuela learned anything new that summer","Neither one wanted to learn"],ev:[1,8,9,10]},
  {t:"pov",q:"Who is telling this story?",a:"Abuela Rosa's grandchild",d:["Abuela Rosa","A cousin in Guadalajara","A teacher at the narrator's school"],ev:[0,2]},
  {t:"vocab",q:"In this story, \"fragile\" means...",a:"easily broken",d:["very heavy","brand new","very loud"],ev:[0]},
  {t:"theme",q:"Which sentence states the lesson of this story?",a:"People of any age can learn from each other",d:["Phones are too hard for grandparents","Cooking is more important than phones","Only grown-ups can be teachers"],ev:[11,12]}]},
{id:"g5n06",g:5,type:"n",title:"The Printing Press",text:[
  "Before the middle of the 1400s, most books in Europe were copied by hand.",
  "A scribe might spend months writing out a single book, so books were rare and very expensive.",
  "Around 1450, a German metalworker named Johannes Gutenberg changed that.",
  "He made small metal blocks, each with one raised letter, that could be arranged into words and lines.",
  "After a page was printed, the letters could be taken apart and used again.",
  "Gutenberg also used a press, a machine that squeezed paper against the inked letters, much like the presses farmers used to squeeze grapes.",
  "With his press, a small team could print hundreds of pages in a day.",
  "Gutenberg was not the first to print with movable letters, however.",
  "About four hundred years earlier, an inventor in China named Bi Sheng had made movable letters from baked clay.",
  "Printers in Korea later made letters of metal.",
  "Still, Gutenberg's press spread quickly across Europe.",
  "Within fifty years, printers had made millions of books, and more people than ever learned to read.",
  "Ideas could now travel farther and faster than ever before, from one city to the next."],
 qs:[
  {t:"infer",q:"Why did more people learn to read after the printing press spread?",a:"Books became easier to get and cost less",d:["Scribes started teaching reading","Books were written in clay","People had more free time"],ev:[1,6,11]},
  {t:"compare",q:"How was making a book with a press different from copying it by hand?",a:"The press was much faster",d:["The press was much slower","Copying by hand used metal letters","Both took about the same amount of time"],ev:[1,6]},
  {t:"pov",q:"How does the author present Gutenberg?",a:"As an important inventor who built on older ideas",d:["As the only person who ever invented printing","As a scribe who did not like books","As an inventor whose press did not work"],ev:[2,7,10]},
  {t:"vocab",q:"In this passage, \"arranged\" means...",a:"put in a certain order",d:["melted down","painted over","thrown away"],ev:[3]},
  {t:"purpose",q:"Why does the author mention Bi Sheng?",a:"To show printing with movable letters began earlier",d:["To prove that Gutenberg copied him","To explain how to bake clay","To describe a famous book"],ev:[7,8]}]},
{id:"g5n07",g:5,type:"n",title:"Power from Wind and Sun",text:[
  "For many years, most electricity has come from power plants that burn coal or gas, which puts smoke and other pollution into the air.",
  "Today, more and more of our power comes from two cleaner sources: wind and sunlight.",
  "A wind turbine looks like a giant pinwheel on a tall tower.",
  "When the wind blows, it spins the blades, which turn a machine called a generator inside the tower.",
  "The generator changes the spinning motion into electricity.",
  "Turbines can work day or night, but only when the wind is strong enough.",
  "That is why many are built on open plains, on hilltops, or out at sea.",
  "Solar panels work in a completely different way.",
  "They have no moving parts at all.",
  "Instead, special cells inside the panels turn sunlight directly into electricity.",
  "Panels can sit quietly on a rooftop, but they make power only during the day, and less when clouds cover the sun.",
  "Because the wind and sun come and go, many places store extra electricity in large batteries for later.",
  "Using both sources together helps keep the lights on with less pollution."],
 qs:[
  {t:"infer",q:"Why might a town use both wind turbines and solar panels?",a:"One can make power when the other cannot",d:["Turbines need sunlight to spin","Solar panels work only at night","Using two sources makes more smoke"],ev:[5,10,12]},
  {t:"compare",q:"What is one difference between turbines and solar panels?",a:"Turbines have spinning parts, but panels do not",d:["Panels have spinning parts, but turbines do not","Both burn gas to make power","Turbines work only in sunlight"],ev:[3,8]},
  {t:"pov",q:"How does the author seem to feel about wind and solar power?",a:"Hopeful that they can cut pollution",d:["Worried that they are far too noisy","Sure that coal is still the best","Doubtful that they work at all"],ev:[1,12]},
  {t:"vocab",q:"In this passage, a \"generator\" is...",a:"a machine that makes electricity from motion",d:["a large battery","a kind of solar cell","a tall metal tower"],ev:[3]},
  {t:"purpose",q:"Why did the author most likely write this passage?",a:"To explain and compare two clean energy sources",d:["To tell a story about a windy day","To persuade readers to build a new coal power plant","To teach how to fix a solar panel"],ev:[1,7,12]}]},
{id:"g5n08",g:5,type:"n",title:"The Monarchs' Long Trip",text:[
  "Every fall, millions of monarch butterflies in eastern North America begin an amazing journey.",
  "They fly south as far as three thousand miles to the mountain forests of central Mexico.",
  "There, they crowd together on fir trees, covering the branches like orange leaves, and rest through the winter.",
  "In spring, they start the trip north and lay eggs along the way.",
  "What makes this journey so remarkable is that no single butterfly makes the whole round trip.",
  "Summer monarchs live only a few weeks.",
  "However, the monarchs born in late summer can live for about eight months, long enough to fly to Mexico and partway back.",
  "Their children and grandchildren finish the trip north.",
  "How do monarchs find a place they have never seen?",
  "Scientists think they use the position of the sun, along with a kind of clock inside their bodies, to stay on course.",
  "Monarch caterpillars eat only one kind of plant, milkweed.",
  "Because milkweed has disappeared from many fields and roadsides, the number of monarchs has dropped.",
  "Many families and schools now plant milkweed to give these travelers places to stop and lay their eggs."],
 qs:[
  {t:"infer",q:"Why can planting milkweed help monarchs?",a:"Their caterpillars can eat only milkweed",d:["Milkweed helps them see the sun","Monarchs sleep in milkweed all winter long","Milkweed grows only in Mexico"],ev:[10,11,12]},
  {t:"compare",q:"How are monarchs born in late summer different from other summer monarchs?",a:"They live much longer",d:["They cannot fly","They eat only fir trees","They never lay eggs"],ev:[5,6]},
  {t:"pov",q:"How does the author seem to feel about the monarchs' journey?",a:"Amazed by it",d:["Bored by it","Sure it is easy","Upset by it"],ev:[0,4]},
  {t:"vocab",q:"In this passage, \"remarkable\" means...",a:"worth noticing because it is unusual",d:["easy to forget","very short","common and ordinary"],ev:[4]},
  {t:"purpose",q:"Why did the author most likely write this passage?",a:"To inform readers about the trip and how to help",d:["To tell a made-up story about one butterfly","To persuade readers to move to Mexico","To compare monarchs with birds"],ev:[0,4,12]}]},
{id:"g5n09",g:5,type:"n",title:"The Story of Chocolate",text:[
  "Long before chocolate bars existed, people in Mexico and Central America were enjoying cacao.",
  "Cacao trees grow in hot, rainy places near the equator, and their seeds, called cacao beans, grow inside large pods.",
  "The Maya ground roasted beans into a paste and mixed it with water, sometimes adding chili peppers.",
  "The result was a bitter, foamy drink, nothing like the sweet treat most people know today.",
  "Cacao was so valuable that the Aztecs used the beans as money.",
  "A few beans could buy a tomato or a tamale.",
  "In the 1500s, Spanish travelers carried cacao back to Europe, where cooks began adding sugar and spices.",
  "For many years, chocolate was mostly a drink for the rich.",
  "Then, in the 1800s, new machines made it possible to press cacao into solid bars that more people could afford.",
  "Today, most cacao is grown on farms in West Africa, especially in Ivory Coast and Ghana.",
  "After the beans are picked, farmers let them ferment, dry them in the sun, and send them to factories to be roasted.",
  "So the next time you eat a piece of chocolate, remember its long journey."],
 qs:[
  {t:"infer",q:"Why would the Aztecs use cacao beans as money?",a:"People valued them highly",d:["They were too bitter to eat","They were easy to grow anywhere","They tasted like sugar"],ev:[4,5]},
  {t:"compare",q:"How was the Maya cacao drink different from chocolate today?",a:"It was bitter, not sweet",d:["It was sweet, not bitter","It was made from milk","It was a solid bar"],ev:[2,3]},
  {t:"pov",q:"How does the author want readers to think about chocolate?",a:"As a food with a long, surprising history",d:["As a food that is bad for you","As a new invention from the 1800s","As a drink that only rich people can have today"],ev:[0,11]},
  {t:"vocab",q:"In this passage, \"afford\" means...",a:"have enough money to pay for",d:["taste","carry home","make by hand"],ev:[8]},
  {t:"purpose",q:"Why did the author most likely write this passage?",a:"To tell the history of chocolate",d:["To explain how to grow a cacao tree at home","To persuade readers to visit Ghana","To list recipes for chocolate drinks"],ev:[0,6,8,9]}]},
{id:"g5n10",g:5,type:"n",title:"Why Your Brain Needs Sleep",text:[
  "It might seem as if nothing happens while you sleep, but your brain and body are busy all night.",
  "Sleep comes in cycles that last about an hour and a half each.",
  "During deep sleep, your body releases a chemical that helps you grow and repairs your muscles.",
  "During another stage, called REM sleep, your eyes dart back and forth under your eyelids, and most dreaming happens.",
  "Scientists have found that sleep also helps the brain sort and store what you learned during the day.",
  "In one kind of study, people who slept after practicing a new skill did better the next day than people who stayed awake.",
  "Doctors say that children from six to twelve years old need nine to twelve hours of sleep each night.",
  "Many kids get less than that.",
  "One reason is screens.",
  "The light from phones and tablets can trick the brain into thinking it is still daytime, which makes it harder to fall asleep.",
  "Experts suggest turning screens off an hour before bed and keeping the same bedtime every night.",
  "A good night of sleep may be one of the easiest ways to learn better."],
 qs:[
  {t:"infer",q:"Why might a student who stays up late remember less of a lesson?",a:"The brain had less sleep to store it",d:["Late nights make the eyes dart back and forth","Screens erase memories","Dreams take the place of lessons"],ev:[4,5]},
  {t:"compare",q:"In the study, how did the people who slept compare with those who stayed awake?",a:"They did better at the new skill",d:["They did worse at the new skill","They did exactly the same","They forgot the skill completely by morning"],ev:[5]},
  {t:"pov",q:"How does the author seem to feel about sleep?",a:"That it is important and often overlooked",d:["That it is a waste of time","That children sleep too much","That dreams are the only reason to sleep"],ev:[0,7,11]},
  {t:"vocab",q:"In this passage, \"repairs\" means...",a:"fixes",d:["hides","weakens","counts"],ev:[2]},
  {t:"purpose",q:"Why did the author most likely write this passage?",a:"To explain why sleep matters and how to get more",d:["To tell a story about a dream","To sell a new kind of bed","To explain how tablets are made"],ev:[0,4,10]}]},
// ---- grade 6 ----
{id:"g6f06",g:6,type:"f",title:"The Craft-Stick Bridge",text:[
  "When Ms. Okonkwo announced the bridge challenge, Theo was sure his design would win: a long, flat span of craft sticks glued edge to edge, as sleek as a highway.",
  "His partner, Amira, frowned at the drawing and suggested adding triangles along the sides.",
  "\"Triangles are ugly,\" Theo said, waving the idea away like a fly.",
  "They built his version first, and for two days the classroom smelled of glue.",
  "On testing day, Ms. Okonkwo hung a bucket from the middle of each bridge and slowly poured in sand.",
  "Theo's bridge sagged at the first cup and cracked down the center at the third.",
  "The room went quiet, and Theo stared at the broken sticks, his face hot.",
  "Amira did not say, \"I told you so.\"",
  "Instead, she picked up two broken pieces and a third stick and held them in a triangle.",
  "\"Push on it,\" she said.",
  "Theo pressed hard, and the shape did not bend at all.",
  "That weekend, they rebuilt the bridge together, with rows of triangles running along both sides like the teeth of a zipper.",
  "The new bridge held eleven cups of sand before a single stick snapped.",
  "When Ms. Okonkwo asked the class what they had learned, Theo raised his hand first.",
  "\"Sometimes the best idea is the one you almost waved away,\" he said, glancing at Amira, who grinned back.",
  "Later, Amira joked that the zipper bridge had been a team idea all along."],
 qs:[
  {t:"main",q:"Which statement best expresses the central idea of the story?",a:"Theo learns to value his partner's idea",d:["Craft-stick bridges are always too weak to test","Ms. Okonkwo builds the strongest bridge","Sand is heavier than it looks"],ev:[1,8,10,14]},
  {t:"infer",q:"Why did Theo raise his hand first at the end?",a:"He wanted to admit what he had learned",d:["He wanted to blame Amira for the first bridge","He knew the answer to a math problem","He wanted to leave class early"],ev:[13,14]},
  {t:"figure",q:"Theo waved the idea away \"like a fly.\" This comparison shows that he...",a:"treated the idea as an annoyance",d:["was afraid of insects","thought about the idea carefully for a long time","agreed with Amira right away"],ev:[2]},
  {t:"evidence",q:"Which detail best shows that a triangle is a strong shape?",a:"\"the shape did not bend at all\"",d:["\"Triangles are ugly\"","\"the classroom smelled of glue\"","\"his face hot\""],ev:[10]},
  {t:"purpose",q:"Why does the author include the detail that Amira did not say \"I told you so\"?",a:"To show she cared more about helping than being right",d:["To show she had not noticed the bridge break","To explain how the sand was measured","To show that she was angry at Theo"],ev:[7,8]}]},
{id:"g6f07",g:6,type:"f",title:"The Rooftop Garden",text:[
  "From the roof of her apartment building in Seoul, Jae-won could see a sea of gray: concrete, glass, and more concrete stretching all the way to the hills.",
  "The roof itself was empty except for a broken chair and a few puddles, but Jae-won saw something else there, a garden waiting to happen.",
  "The building manager, Mr. Seo, was not convinced.",
  "\"Soil is heavy, and water leaks,\" he said, crossing his arms. \"Who will take care of it when you lose interest?\"",
  "Jae-won did not argue.",
  "Instead, she spent two weeks gathering facts: how much weight the roof could hold, which plants grew well in containers, and how drip trays could catch extra water.",
  "She also knocked on doors and found eleven neighbors who promised to help.",
  "When she presented her plan, Mr. Seo read every page twice.",
  "Finally, he uncrossed his arms and agreed to a trial of six planters.",
  "By midsummer, the planters had multiplied to thirty.",
  "Peppers, sesame leaves, and cherry tomatoes climbed bamboo poles, and bees appeared from somewhere in the city to visit the flowers.",
  "Older neighbors traded gardening tips, and small children watered the herbs with tiny cups.",
  "One evening, Jae-won found Mr. Seo on the roof, quietly pinching dry leaves from a pepper plant.",
  "\"I suppose someone has to keep an eye on it,\" he said, not quite hiding his smile."],
 qs:[
  {t:"main",q:"Which statement best expresses the central idea of the story?",a:"A careful plan wins support for a rooftop garden",d:["Mr. Seo plans to repair a broken roof","Bees take over an apartment building","Neighbors argue over who owns the roof"],ev:[1,5,6,8,9]},
  {t:"infer",q:"What does Mr. Seo's last line suggest about him?",a:"He has come to care about the garden",d:["He wants to close the garden before winter comes","He thinks Jae-won has lost interest","He is tired of the neighbors"],ev:[12,13]},
  {t:"figure",q:"Jae-won could see \"a sea of gray.\" This phrase suggests that the city looked...",a:"huge and full of buildings",d:["wet and stormy","calm and peaceful","bright and full of color"],ev:[0]},
  {t:"evidence",q:"Which detail best shows that Jae-won answered Mr. Seo's worries with facts?",a:"\"how drip trays could catch extra water\"",d:["\"Jae-won did not argue\"","\"bees appeared from somewhere in the city\"","\"crossing his arms\""],ev:[5]},
  {t:"purpose",q:"Why does the author describe children watering herbs with tiny cups?",a:"To show the garden brought neighbors together",d:["To show that water was hard to find on the roof","To explain how herbs are grown","To show the children were bored"],ev:[11]}]},
{id:"g6f08",g:6,type:"f",title:"The Day My Son Built a Bridge",text:[
  "Omar was eleven the first time he translated for his father at the bank, and the word \"loan\" sat in his mouth like a stone.",
  "His father, who had owned a bakery in Aleppo, wanted to open a small shop on Main Street, and he needed the bank's help to buy an oven.",
  "The banker spoke quickly, using words like \"interest\" and \"collateral\" that Omar had never heard in school.",
  "Omar's palms grew damp.",
  "He wanted to help his father, but he was afraid of choosing the wrong words and ruining everything.",
  "Finally, he took a breath and did something that felt brave: he asked the banker to slow down and explain.",
  "To his surprise, she smiled, set down her pen, and drew a simple chart showing how the money would be paid back each month.",
  "Omar explained the chart to his father in Arabic, pointing to each box.",
  "His father nodded, asked two careful questions, and signed the papers.",
  "Six months later, the smell of warm bread drifted down Main Street every morning.",
  "Customers lined up for sesame rings and date cookies, and Omar's father greeted each one in his new, careful English.",
  "Above the register hung a framed photo of a boy and a banker bent over a hand-drawn chart.",
  "When people asked about it, Omar's father always said the same thing: \"That is the day my son built a bridge.\""],
 qs:[
  {t:"main",q:"Which statement best expresses the central idea of the story?",a:"Omar helps his father start a bakery by translating",d:["Omar learns to bake sesame rings","A banker refuses to help a new shop","Omar's father teaches English at school"],ev:[1,5,7,9]},
  {t:"infer",q:"Why did Omar's palms grow damp?",a:"He was nervous about making mistakes",d:["He had been washing dishes","The bank was hot, noisy and very crowded that day","He had eaten too many cookies"],ev:[3,4]},
  {t:"figure",q:"Omar's father says it was the day his son \"built a bridge.\" What does he mean?",a:"Omar connected people who spoke different languages",d:["Omar built a real bridge on Main Street","Omar drew a picture of a bridge","Omar crossed a river to reach the bank"],ev:[12,7]},
  {t:"evidence",q:"Which detail best shows that asking a question helped Omar?",a:"\"she smiled, set down her pen, and drew a simple chart\"",d:["\"Omar's palms grew damp\"","\"the smell of warm bread drifted down Main Street\"","\"he needed the bank's help to buy an oven\""],ev:[6]},
  {t:"purpose",q:"Why does the author describe the framed photo above the register?",a:"To show how much that day meant to the family",d:["To explain how the bakery got its name","To show that the banker owns the shop","To describe what the bakery sells"],ev:[11,12]}]},
{id:"g6f09",g:6,type:"f",title:"Counting Meteors",text:[
  "Every August, the Perseid meteor shower streaks across the night sky, and this year Priyanka was determined to count every meteor she could see.",
  "Her uncle drove her and her cousin Mateo to a field two hours from the city, where the sky was dark enough to show the faint band of the Milky Way.",
  "They spread blankets on the grass, and Uncle Raj handed each of them a clipboard and a red flashlight, which would not spoil their night vision.",
  "For the first forty minutes, Priyanka saw nothing but a blinking airplane.",
  "Mateo yawned so loudly that a dog barked from a distant farm.",
  "\"Meteors don't follow a schedule,\" Uncle Raj said. \"The sky rewards patience.\"",
  "Priyanka let her eyes relax and stopped searching one spot.",
  "Suddenly, a bright streak flashed across the stars like a scratch of silver chalk, and then another followed close behind.",
  "By two in the morning, she had marked forty-one meteors on her clipboard, each with its time and direction.",
  "Back at school, her class compared her tally with counts from other observers around the world, posted on a science website.",
  "Her numbers matched the pattern: the shower had been strongest a few hours after midnight.",
  "Priyanka realized that her sleepy night in a field had added a small piece to a much bigger picture.",
  "Next August, she plans to bring a bigger clipboard and an extra blanket for Mateo."],
 qs:[
  {t:"main",q:"Which statement best expresses the central idea of the story?",a:"Priyanka's patient watching adds to real science",d:["Uncle Raj buys a new telescope","Mateo falls asleep and misses the whole night","Airplanes make meteors hard to see"],ev:[0,8,9,11]},
  {t:"infer",q:"Why did Uncle Raj drive two hours from the city?",a:"City lights would hide the faint meteors",d:["The city had no grass for blankets","Meteors only fall on farms","He wanted to visit a dog"],ev:[1]},
  {t:"figure",q:"A meteor flashed \"like a scratch of silver chalk.\" This comparison shows the meteor was...",a:"a thin, bright line",d:["slow and heavy","loud and dusty","round and dim"],ev:[7]},
  {t:"evidence",q:"Which detail best shows that Priyanka recorded careful data?",a:"\"each with its time and direction\"",d:["\"Mateo yawned so loudly\"","\"a blinking airplane\"","\"the faint band of the Milky Way\""],ev:[8]},
  {t:"purpose",q:"Why does the author include Uncle Raj's words, \"The sky rewards patience\"?",a:"To hint that waiting will pay off",d:["To show that Uncle Raj is bored","To explain how airplanes fly","To warn that the trip is a waste of a night"],ev:[5,7,8]}]},
{id:"g6f10",g:6,type:"f",title:"The Class Election",text:[
  "When Zainab decided to run for class representative, she expected her biggest challenge to be her opponent, Marcus, the funniest kid in sixth grade.",
  "Marcus promised longer recess, a pizza party every Friday, and a class pet iguana.",
  "The crowd at lunch roared with laughter at his speech, and Zainab's stomach sank.",
  "Her own ideas seemed dull by comparison: a suggestion box, a homework club, and fixing the broken water fountain.",
  "That night, she almost decided to drop out.",
  "Instead, she did something Marcus had not done: she asked questions.",
  "For three days, she interviewed classmates in the halls and on the bus, writing their answers in a small notebook.",
  "Over and over, she heard the same complaint: the fountain had been broken since September, and students had to carry water bottles everywhere.",
  "On election day, Zainab gave a short speech and held up her notebook.",
  "\"I didn't promise you a pizza party,\" she said, \"because I can't deliver one. But I can take your ideas to the principal, starting with the fountain.\"",
  "The room was quiet for a moment, and then the applause began.",
  "Zainab won by six votes.",
  "Two weeks later, the water fountain was fixed, and Marcus was the first in line to try it.",
  "\"Okay,\" he admitted, wiping his chin, \"that was a pretty good promise.\"",
  "Zainab grinned and added his idea for a class pet to the suggestion box."],
 qs:[
  {t:"main",q:"Which statement best expresses the central idea of the story?",a:"Zainab wins by listening and making real promises",d:["Marcus gets a class pet iguana","The principal fixes the fountain on her own","Students vote for longer recess and a party"],ev:[5,6,9,11]},
  {t:"infer",q:"Why did Zainab hold up her notebook during her speech?",a:"To show her ideas came from classmates",d:["To read jokes from it","To show that her homework was finished","To prove that Marcus had copied her"],ev:[6,8,9]},
  {t:"figure",q:"Zainab's \"stomach sank\" during lunch. This phrase means she...",a:"felt worried and discouraged",d:["felt hungry","ate too quickly","felt excited and ready"],ev:[2]},
  {t:"evidence",q:"Which detail best shows that Zainab's ideas matched what students wanted?",a:"\"she heard the same complaint\"",d:["\"the funniest kid in sixth grade\"","\"a class pet iguana\"","\"she almost decided to drop out\""],ev:[7]},
  {t:"claim",q:"Which claim does the story best support?",a:"Promises you can keep matter more than flashy ones",d:["Funny speeches always win elections","Students do not care about water fountains","Class elections are not important"],ev:[9,11,12,13]}]},
{id:"g6n06",g:6,type:"n",title:"Wetlands: Nature's Sponges",text:[
  "Wetlands are places where water covers the soil for at least part of the year, such as marshes, swamps, and bogs.",
  "For a long time, many people saw them as useless land, and huge areas were drained and filled to make room for farms, roads, and buildings.",
  "Today, scientists recognize that wetlands do important work.",
  "First, they act like giant sponges.",
  "During heavy rains, wetland soil and plants soak up extra water and release it slowly, which can lower flooding in nearby towns.",
  "Second, wetlands clean water.",
  "As water moves slowly through thick roots and mud, many pollutants and loose soil settle out or are taken up by plants before the water reaches rivers and lakes.",
  "Third, wetlands are crowded with life.",
  "Ducks rest there on long migrations, frogs lay their eggs in shallow pools, and young fish hide among the reeds until they are large enough for open water.",
  "Along some coasts, salt marshes and mangrove forests also soften the force of storm waves before they reach the shore.",
  "Because of these benefits, many communities now protect wetlands, and some are even rebuilding ones that were lost.",
  "Protecting a wetland can cost far less than building walls and treatment plants to do the same jobs.",
  "Some cities have even built new wetlands in parks, where visitors walk on wooden paths and watch herons wade through the reeds.",
  "A swamp may not look busy, but it is one of the hardest-working places on Earth."],
 qs:[
  {t:"main",q:"What is the central idea of the passage?",a:"Wetlands do valuable work and are worth protecting",d:["Wetlands should be drained to build farms","Ducks are the most important wetland animal","Storms are growing stronger every year"],ev:[2,4,6,10]},
  {t:"infer",q:"Based on the passage, what might happen to a town after a nearby wetland is paved over?",a:"It could flood more during heavy rains",d:["It would get fewer storms each year from now on","Its rivers would become cleaner","More ducks would visit the town"],ev:[4]},
  {t:"figure",q:"The author says wetlands \"act like giant sponges.\" This means wetlands...",a:"soak up water and let it out slowly",d:["are soft to walk on","are used for washing dishes","are yellow and full of holes"],ev:[3,4]},
  {t:"evidence",q:"Which detail best shows that wetlands help clean water?",a:"\"pollutants and loose soil settle out\"",d:["\"frogs lay their eggs in shallow pools\"","\"Ducks rest there on long migrations\"","\"soften the force of storm waves\""],ev:[6]},
  {t:"purpose",q:"Why does the author compare the cost of protecting a wetland with building walls and treatment plants?",a:"To argue that protecting wetlands is a smart choice",d:["To explain how treatment plants work","To show that walls are better than wetlands","To describe how towns build their roads"],ev:[11]}]},
{id:"g6n07",g:6,type:"n",title:"Life on the Space Station",text:[
  "About two hundred fifty miles above Earth, a laboratory about as long as a football field circles the planet: the International Space Station.",
  "It travels so fast, about seventeen thousand miles per hour, that it goes all the way around Earth in roughly ninety minutes.",
  "As a result, the crew sees about sixteen sunrises and sixteen sunsets every day.",
  "Astronauts from many countries, including the United States, Russia, Japan, and Canada, have lived on board, usually for about six months at a time.",
  "Many people believe astronauts float because there is no gravity in space, but that is not true.",
  "At the station's height, gravity is still almost as strong as on the ground.",
  "The crew floats because the station and everything inside it are falling around Earth together, moving sideways so fast that they never hit the ground.",
  "Living this way changes the human body.",
  "Without the steady pull on their skeletons, astronauts can lose bone and muscle, so they exercise about two hours every day on special machines.",
  "Water is too precious to waste, so the station recycles moisture from the air, and even from sweat, into clean drinking water.",
  "At night, astronauts sleep in sleeping bags strapped to the walls so they do not drift around.",
  "Scientists use the station to test how plants, materials, and people behave in this unusual setting, preparing for longer journeys to the moon and beyond."],
 qs:[
  {t:"main",q:"What is the central idea of the passage?",a:"How people live and work on the space station",d:["Why gravity disappears in space","How rockets are built and launched from Earth","Why Earth has sixteen sunrises a day"],ev:[0,8,9,11]},
  {t:"infer",q:"Why would an astronaut who skipped exercise for months have trouble back on Earth?",a:"Weaker bones and muscles would have to hold up the body",d:["The astronaut would forget how to walk","Earth's gravity would be stronger than before","The sleeping bags would be too small"],ev:[8]},
  {t:"figure",q:"The station is \"about as long as a football field.\" This comparison helps readers picture...",a:"how large the station is",d:["how fast the station moves","what sports astronauts play","how many people live on board"],ev:[0]},
  {t:"evidence",q:"Which detail best shows that astronauts do not float because gravity is missing?",a:"\"gravity is still almost as strong as on the ground\"",d:["\"the crew sees about sixteen sunrises\"","\"astronauts sleep in sleeping bags\"","\"preparing for longer journeys to the moon\""],ev:[5]},
  {t:"purpose",q:"Why does the author explain the real reason astronauts float?",a:"To correct a common mistaken idea",d:["To persuade readers to become astronauts","To explain how sleeping bags work","To compare Earth with the moon"],ev:[4,6]}]},
{id:"g6n08",g:6,type:"n",title:"The Silk Road",text:[
  "For more than a thousand years, a web of trade routes stretched across Asia, linking China with Central Asia, the Middle East, and the lands around the Mediterranean Sea.",
  "Today we call this network the Silk Road, a name a German geographer gave it in the 1800s, long after the busiest trading days were over.",
  "The name is a little misleading.",
  "It was not one road but many paths, and silk was only one of the goods that moved along them.",
  "Chinese merchants traded silk, tea, and fine porcelain, while traders from the west brought glass, wool, silver, and horses.",
  "Few people ever traveled the whole route.",
  "Instead, goods passed from hand to hand, like a bucket in a long line of firefighters, changing owners many times between one end and the other.",
  "Camel caravans crossed scorching deserts and high mountain passes, stopping at roadside inns called caravanserais, where travelers could rest, trade news, and water their animals.",
  "Busy market cities such as Samarkand grew rich from this traffic.",
  "The routes carried more than goods.",
  "Ideas, inventions, languages, and beliefs traveled along with the merchants.",
  "Papermaking, for example, spread from China to the Middle East and later to Europe, changing how people everywhere kept records and shared knowledge.",
  "Musicians carried new instruments, cooks carried new spices and recipes, and storytellers carried tales from one land to the next.",
  "In many ways, the Silk Road was the internet of its time, connecting people who would never meet face to face."],
 qs:[
  {t:"main",q:"What is the central idea of the passage?",a:"The Silk Road linked far lands through trade and ideas",d:["Silk was the only good traded in Asia","Camels are the best animals for deserts","One merchant traveled from China to Europe"],ev:[0,3,10,13]},
  {t:"infer",q:"Based on the passage, why did cities like Samarkand grow rich?",a:"Many traders passed through to buy and sell",d:["They were the only cities that made silk","They were built high in the mountains","They made all of the paper"],ev:[7,8]},
  {t:"figure",q:"Goods passed \"like a bucket in a long line of firefighters.\" This comparison shows that goods...",a:"moved in short steps between many people",d:["were carried in buckets of water","moved in one long trip with one person","were often dropped and lost along the way"],ev:[6]},
  {t:"evidence",q:"Which detail best shows that the name \"Silk Road\" is misleading?",a:"\"It was not one road but many paths\"",d:["\"Busy market cities such as Samarkand grew rich\"","\"Ideas, inventions, languages, and beliefs traveled\"","\"travelers could rest, trade news, and water their animals\""],ev:[3]},
  {t:"purpose",q:"Why does the author call the Silk Road \"the internet of its time\"?",a:"To show how it connected people and spread ideas",d:["To explain that computers were used long ago","To show that the routes were made of wires","To argue that trade was slow"],ev:[13,10]}]},
{id:"g6n09",g:6,type:"n",title:"Seeing with Sound",text:[
  "On a summer evening, a little brown bat swoops through the dark, snatching insects out of the air with amazing accuracy.",
  "Contrary to the old saying \"blind as a bat,\" bats can see, but in the dark they rely mostly on their ears.",
  "As it flies, the bat sends out a stream of high-pitched calls, most of them too high for human ears to hear.",
  "When the sound waves strike an object, such as a moth or a branch, they bounce back as echoes.",
  "By sensing how long each echo takes to return, the bat can tell how far away the object is.",
  "Other clues in the echo reveal its size and the direction it is moving.",
  "This skill, called echolocation, is so precise that some bats can detect a strand as thin as a human hair.",
  "As a bat closes in on an insect, its calls speed up into a rapid buzz, updating the target's position many times each second.",
  "Some insects have defenses of their own.",
  "Certain moths can hear bat calls and dive out of the way, and tiger moths even answer with clicks of their own that may confuse the bat.",
  "Bats are not the only animals with this ability; dolphins and some whales use echolocation underwater.",
  "Engineers have borrowed the same idea for sonar, which helps ships map the seafloor.",
  "A single little brown bat can catch hundreds of insects in an hour, so bats help farmers by eating pests."],
 qs:[
  {t:"main",q:"What is the central idea of the passage?",a:"Bats find their way and their food by using echoes",d:["Bats are blind and cannot see at all","Moths are the cleverest insects","Ships use sonar to find and catch fish in the deep ocean"],ev:[2,3,4,6]},
  {t:"infer",q:"Why do a bat's calls speed up as it nears an insect?",a:"It needs quick updates on where the insect is",d:["It wants to frighten the insect away","It is getting tired from flying all night long","It is calling other bats to share"],ev:[7]},
  {t:"figure",q:"Tiger moths \"answer with clicks of their own.\" This phrase means the moths...",a:"make sounds back toward the bats",d:["write replies to the bats","nod their heads","stop making any sound"],ev:[9]},
  {t:"evidence",q:"Which detail best shows how exact echolocation can be?",a:"\"a strand as thin as a human hair\"",d:["\"too high for human ears to hear\"","\"dolphins and some whales use echolocation\"","\"bats help farmers by eating pests\""],ev:[6]},
  {t:"purpose",q:"Why does the author mention the saying \"blind as a bat\"?",a:"To clear up a wrong idea about bats",d:["To show that bats cannot see","To tell a joke about bats","To explain how moths see in the dark"],ev:[1]}]},
{id:"g6n10",g:6,type:"n",title:"Louis Braille's Code",text:[
  "In the early 1800s, a French boy named Louis Braille lost his sight after an accident in his father's workshop.",
  "He was a curious, determined student, and at ten he won a place at a school for blind children in Paris.",
  "The school had only a few books for its students, and their letters were raised from the page in huge shapes.",
  "Reading them was painfully slow, and each book was so heavy that it was hard to carry.",
  "Then a visitor showed the students a code invented for soldiers, who could use raised dots to share messages in the dark without making a sound or lighting a lamp.",
  "The idea of dots excited Louis, but the soldiers' code used up to twelve dots for a single sound, too many for a fingertip to feel at once.",
  "Louis spent years experimenting.",
  "By the age of fifteen, he had created a simpler system in which every letter fits in a small cell of just six dots, two across and three down.",
  "A reader could feel a whole letter with one touch, like recognizing a friend's face at a glance.",
  "His classmates learned it quickly and loved it, but some teachers resisted the change, and it took about thirty years for the school to officially adopt it.",
  "Today, braille is used in many languages around the world, on everything from books and menus to elevator buttons."],
 qs:[
  {t:"main",q:"What is the central idea of the passage?",a:"Louis Braille made a reading system still used today",d:["Soldiers invented a code for reading in the dark","Large raised letters are the easiest to read","Teachers in Paris invented braille for their students"],ev:[0,7,10]},
  {t:"infer",q:"Why did Louis want a code with fewer dots?",a:"So one fingertip could feel a letter at once",d:["So soldiers could read it faster","So books would have more pages","So teachers could see it better"],ev:[5,7]},
  {t:"figure",q:"Feeling a letter was \"like recognizing a friend's face at a glance.\" This shows that reading braille could be...",a:"quick and natural",d:["slow and tiring","only for friends","done with the eyes"],ev:[8]},
  {t:"evidence",q:"Which detail best shows that the old books were hard to use?",a:"\"each book was so heavy that it was hard to carry\"",d:["\"His classmates learned it quickly and loved it\"","\"on everything from books and menus to elevator buttons\"","\"Louis spent years experimenting\""],ev:[3]},
  {t:"purpose",q:"Why does the author describe the soldiers' code?",a:"To show where Louis got the idea of raised dots",d:["To explain how soldiers trained","To show that soldiers wrote books for blind children","To compare Paris with other cities"],ev:[4,5]}]},
];

lw2On(); // last line: adds the passages and items when LEARN_W2 is on (in tools/test.js, which reads the parts before the data, the banks
// are not there yet and this does nothing; a check calls lw2On)
/* SENT-W: the Sentence Workshop bank (part hints; read only by 39z-sentw.js, and only with SENT_W1 on). Original sentences, grades 2 to 6.
   Field notes are at the top of 39z-sentw.js; tools/sentw-check.js checks every item (one accepted answer, the tiles make it, no
   repeats, grades, counts: at least 40 per type for each grade 2 to 6). */
const SWD = {
  // combine: [grade, sentence 1, sentence 2, 'tile|tile|tile' (the joined sentence; one tile is the joining word), wrong joining word]
  c: [
    [2, 'The sun came out.', 'We went to the park.', 'The sun came out,|so|we went to the park.', 'but'],
    [2, 'Mia sang.', 'Mia danced.', 'Mia sang|and|danced.', 'because'],
    [2, 'I was hungry.', 'I ate an apple.', 'I was hungry,|so|I ate an apple.', 'but'],
    [2, 'The dog barked.', 'It saw a cat.', 'The dog barked|because|it saw a cat.', 'so'],
    [2, 'Ben likes milk.', 'He does not like juice.', 'Ben likes milk,|but|he does not like juice.', 'so'],
    [2, 'We can paint.', 'We can play a game.', 'We can paint|or|play a game.', 'because'],
    [2, 'It was raining.', 'We stayed inside.', 'It was raining,|so|we stayed inside.', 'but'],
    [2, 'Ana ran fast.', 'Ana won the race.', 'Ana ran fast|and|won the race.', 'because'],
    [2, 'The cup fell.', 'It did not break.', 'The cup fell,|but|it did not break.', 'so'],
    [2, 'My cat is soft.', 'My cat is fluffy.', 'My cat is soft|and|fluffy.', 'because'],
    [2, 'Leo was cold.', 'He put on a coat.', 'Leo was cold,|so|he put on a coat.', 'but'],
    [2, 'I like the beach.', 'I like the pool.', 'I like the beach|and|the pool.', 'because'],
    [2, 'We were late.', 'The bus was slow.', 'We were late|because|the bus was slow.', 'so'],
    [2, 'Do you want an apple?', 'Do you want a pear?', 'Do you want an apple|or|a pear?', 'because'],
    [2, 'The baby smiled.', 'The baby clapped.', 'The baby smiled|and|clapped.', 'because'],
    [2, 'Sam jumped up.', 'He could not reach the branch.', 'Sam jumped up,|but|he could not reach the branch.', 'so'],
    [2, 'The plant got water.', 'It grew tall.', 'The plant got water,|so|it grew tall.', 'but'],
    [2, 'Kim smiled.', 'She got a new puppy.', 'Kim smiled|because|she got a new puppy.', 'so'],
    [2, 'We fed the ducks.', 'We fed the geese.', 'We fed the ducks|and|the geese.', 'because'],
    [2, 'The box was big.', 'It was not heavy.', 'The box was big,|but|it was not heavy.', 'so'],
    [2, 'The room was dark.', 'Dad turned on the lamp.', 'The room was dark,|so|Dad turned on the lamp.', 'but'],
    [2, 'Zoe wore boots.', 'It was snowing.', 'Zoe wore boots|because|it was snowing.', 'so'],
    [2, 'You can walk.', 'You can ride a bike.', 'You can walk|or|ride a bike.', 'because'],
    [2, 'Max read a book.', 'Max drew a picture.', 'Max read a book|and|drew a picture.', 'because'],
    [2, 'I looked for my hat.', 'I could not find it.', 'I looked for my hat,|but|I could not find it.', 'so'],
    [2, 'The bell rang.', 'We went to lunch.', 'The bell rang,|so|we went to lunch.', 'but'],
    [2, 'The kitten was sleepy.', 'It played all day.', 'The kitten was sleepy|because|it played all day.', 'so'],
    [2, 'Grandma baked bread.', 'Grandma made soup.', 'Grandma baked bread|and|made soup.', 'because'],
    [2, 'The water was cold.', 'We swam anyway.', 'The water was cold,|but|we swam anyway.', 'so'],
    [2, 'My shoe was untied.', 'I tied it.', 'My shoe was untied,|so|I tied it.', 'but'],
    [2, 'The frog jumped.', 'It heard a noise.', 'The frog jumped|because|it heard a noise.', 'so'],
    [2, 'Should we play inside?', 'Should we play outside?', 'Should we play inside|or|outside?', 'because'],
    [2, 'Eli has a red bike.', 'Eli has a blue helmet.', 'Eli has a red bike|and|a blue helmet.', 'because'],
    [2, 'The cookies smelled good.', 'They were too hot to eat.', 'The cookies smelled good,|but|they were too hot to eat.', 'so'],
    [2, 'The car was dirty.', 'We washed it.', 'The car was dirty,|so|we washed it.', 'but'],
    [2, 'Lily laughed.', 'The clown did a silly dance.', 'Lily laughed|because|the clown did a silly dance.', 'so'],
    [2, 'The bird built a nest.', 'The bird laid eggs.', 'The bird built a nest|and|laid eggs.', 'because'],
    [2, 'I wanted to swim.', 'The pool was closed.', 'I wanted to swim,|but|the pool was closed.', 'so'],
    [2, 'The snow melted.', 'The sun was warm.', 'The snow melted|because|the sun was warm.', 'so'],
    [2, 'We can have pizza.', 'We can have tacos.', 'We can have pizza|or|tacos.', 'because'],
    [2, 'Tom found a shell.', 'He gave it to his sister.', 'Tom found a shell|and|gave it to his sister.', 'because'],
    [3, 'The storm was loud.', 'Our dog hid under the bed.', 'The storm was loud,|so|our dog hid under the bed.', 'but'],
    [3, 'Jada practiced every day.', 'She still felt nervous.', 'Jada practiced every day,|but|she still felt nervous.', 'so'],
    [3, 'We planted seeds.', 'We watered them every morning.', 'We planted seeds|and|watered them every morning.', 'because'],
    [3, 'The library was quiet.', 'Everyone was reading.', 'The library was quiet|because|everyone was reading.', 'so'],
    [3, 'We washed our hands.', 'Then we ate lunch.', 'We washed our hands|before|we ate lunch.', 'after'],
    [3, 'The movie ended.', 'We walked home.', 'When|the movie ended,|we walked home.', 'Unless'],
    [3, 'My brother is tall.', 'He cannot reach the top shelf.', 'My brother is tall,|but|he cannot reach the top shelf.', 'so'],
    [3, 'Owls hunt at night.', 'Owls sleep during the day.', 'Owls hunt at night|and|sleep during the day.', 'because'],
    [3, 'The bridge was closed.', 'We took a different road.', 'The bridge was closed,|so|we took a different road.', 'but'],
    [3, 'The leaves turned red.', 'The weather got cold.', 'The leaves turned red|when|the weather got cold.', 'unless'],
    [3, 'You can write a story.', 'You can draw a comic.', 'You can write a story|or|draw a comic.', 'because'],
    [3, 'The baby was crying.', 'She was hungry.', 'The baby was crying|because|she was hungry.', 'so'],
    [3, 'Ravi studied his spelling words.', 'He got them all right.', 'Ravi studied his spelling words,|so|he got them all right.', 'but'],
    [3, 'The river looked calm.', 'The water moved fast.', 'The river looked calm,|but|the water moved fast.', 'so'],
    [3, 'We cleaned the classroom.', 'Then we went to recess.', 'We cleaned the classroom|before|we went to recess.', 'after'],
    [3, 'The puppy chewed the shoe.', 'It was bored.', 'The puppy chewed the shoe|because|it was bored.', 'so'],
    [3, 'Mom made pancakes.', 'Mom cut up strawberries.', 'Mom made pancakes|and|cut up strawberries.', 'because'],
    [3, 'The game was tied.', 'It went into extra time.', 'The game was tied,|so|it went into extra time.', 'but'],
    [3, 'We finished the puzzle.', 'Then we played outside.', 'After|we finished the puzzle,|we played outside.', 'Before'],
    [3, 'The farmer wanted rain.', 'The sky stayed clear.', 'The farmer wanted rain,|but|the sky stayed clear.', 'so'],
    [4, 'The wind was strong.', 'The kite flew high.', 'Because|the wind was strong,|the kite flew high.', 'Although'],
    [4, 'It was very cold.', 'We played in the snow for hours.', 'Although|it was very cold,|we played in the snow for hours.', 'Because'],
    [4, 'Dad cooked dinner.', 'I set the table.', 'While|Dad cooked dinner,|I set the table.', 'Unless'],
    [4, 'We waited by the door.', 'The rain stopped.', 'We waited by the door|until|the rain stopped.', 'because'],
    [4, 'The museum was crowded.', 'We still saw every painting.', 'The museum was crowded,|but|we still saw every painting.', 'so'],
    [4, 'Aisha finished her chores.', 'Then she went to the pool.', 'After|Aisha finished her chores,|she went to the pool.', 'Before'],
    [4, 'Bees carry pollen.', 'They help flowers make seeds.', 'Bees carry pollen,|so|they help flowers make seeds.', 'but'],
    [4, 'The lights went out.', 'We lit candles.', 'When|the lights went out,|we lit candles.', 'Unless'],
    [4, 'Marco is the youngest player.', 'He is the fastest runner.', 'Marco is the youngest player,|but|he is the fastest runner.', 'so'],
    [4, 'Plants need sunlight.', 'They make their own food with it.', 'Plants need sunlight|because|they make their own food with it.', 'so'],
    [4, 'The team practiced hard.', 'It won the championship.', 'Since|the team practiced hard,|it won the championship.', 'Although'],
    [4, 'We can visit the zoo.', 'We can go to the science center.', 'We can visit the zoo|or|go to the science center.', 'because'],
    [4, 'The ice cream melted.', 'We sat in the hot sun.', 'The ice cream melted|while|we sat in the hot sun.', 'unless'],
    [4, 'Lena forgot her lunch.', 'Her friend shared a sandwich.', 'Lena forgot her lunch,|so|her friend shared a sandwich.', 'but'],
    [4, 'The trail was steep.', 'We reached the top before noon.', 'Although|the trail was steep,|we reached the top before noon.', 'Because'],
    [4, 'The baby was sleeping.', 'We whispered.', 'We whispered|because|the baby was sleeping.', 'so'],
    [4, 'The pond froze.', 'The kids went skating.', 'When|the pond froze,|the kids went skating.', 'Unless'],
    [4, 'My sister loves soccer.', 'She practices every weekend.', 'My sister loves soccer,|so|she practices every weekend.', 'but'],
    [4, 'The map was old.', 'It still showed the right path.', 'The map was old,|but|it still showed the right path.', 'so'],
    [4, 'The puppy whined.', 'It wanted to go outside.', 'The puppy whined|because|it wanted to go outside.', 'so'],
    [5, 'The forecast called for rain.', 'We packed umbrellas.', 'Since|the forecast called for rain,|we packed umbrellas.', 'Although'],
    [5, 'Maya is shy.', 'She gave a great speech to the whole school.', 'Although|Maya is shy,|she gave a great speech to the whole school.', 'Because'],
    [5, 'The scientists collected samples.', 'They studied them in the lab.', 'The scientists collected samples|and|studied them in the lab.', 'because'],
    [5, 'The road was icy.', 'The buses ran late.', 'Because|the road was icy,|the buses ran late.', 'Although'],
    [5, 'Grandpa grew up on a farm.', 'He knows a lot about cows.', 'Grandpa grew up on a farm,|so|he knows a lot about cows.', 'but'],
    [5, 'The crowd cheered.', 'The runners crossed the finish line.', 'The crowd cheered|when|the runners crossed the finish line.', 'unless'],
    [5, 'Our team lost the game.', 'We were proud of how we played.', 'Although|our team lost the game,|we were proud of how we played.', 'Because'],
    [5, 'The power was out.', 'We read by flashlight.', 'While|the power was out,|we read by flashlight.', 'Until'],
    [5, 'Elena checked her answers.', 'Then she turned in the test.', 'Elena checked her answers|before|she turned in the test.', 'after'],
    [5, 'The bakery sells fresh bread.', 'People line up every morning.', 'The bakery sells fresh bread,|so|people line up every morning.', 'but'],
    [5, 'The hikers were tired.', 'They kept climbing toward the peak.', 'The hikers were tired,|but|they kept climbing toward the peak.', 'so'],
    [5, 'Jamal saved his allowance.', 'Then he bought a new telescope.', 'After|Jamal saved his allowance,|he bought a new telescope.', 'Before'],
    [5, 'Bats sleep during the day.', 'Bats hunt insects at night.', 'Bats sleep during the day|and|hunt insects at night.', 'because'],
    [5, 'The recipe needed eggs.', 'We went to the store.', 'Since|the recipe needed eggs,|we went to the store.', 'Although'],
    [5, 'The violin is small.', 'It can make a big sound.', 'Although|the violin is small,|it can make a big sound.', 'Because'],
    [5, 'We could take the train.', 'We could ride with our cousins.', 'We could take the train|or|ride with our cousins.', 'because'],
    [5, 'The library stayed open late.', 'Students had more time to study.', 'The library stayed open late,|so|students had more time to study.', 'but'],
    [5, 'Priya finished the race.', 'She thanked her coach.', 'When|Priya finished the race,|she thanked her coach.', 'Unless'],
    [5, 'The ship sailed through the fog.', 'The captain watched the radar closely.', 'While|the ship sailed through the fog,|the captain watched the radar closely.', 'Unless'],
    [5, 'The paint was still wet.', 'We did not touch the wall.', 'Because|the paint was still wet,|we did not touch the wall.', 'Although'],
    [6, 'The experiment failed the first time.', 'Then the students tried a new method.', 'After|the experiment failed the first time,|the students tried a new method.', 'Before'],
    [6, 'The author wrote every morning.', 'She finished her novel in a year.', 'Because|the author wrote every morning,|she finished her novel in a year.', 'Although'],
    [6, 'The city built a new bike lane.', 'More people ride to work.', 'Since|the city built a new bike lane,|more people ride to work.', 'Although'],
    [6, 'The desert gets little rain.', 'Many plants there store water.', 'The desert gets little rain,|so|many plants there store water.', 'but'],
    [6, 'The museum was free on Sunday.', 'Few people visited.', 'Although|the museum was free on Sunday,|few people visited.', 'Because'],
    [6, 'Keep stirring the soup.', 'It starts to bubble.', 'Keep stirring the soup|until|it starts to bubble.', 'because'],
    [6, 'The orchestra tuned their instruments.', 'The audience found their seats.', 'The orchestra tuned their instruments|while|the audience found their seats.', 'unless'],
    [6, 'Sound travels slower than light.', 'We see lightning before we hear thunder.', 'Sound travels slower than light,|so|we see lightning before we hear thunder.', 'but'],
    [6, 'Leah was nervous about the debate.', 'She spoke clearly and calmly.', 'Although|Leah was nervous about the debate,|she spoke clearly and calmly.', 'Because'],
    [6, 'The trail is muddy.', 'We will wear our boots.', 'If|the trail is muddy,|we will wear our boots.', 'Although'],
    [6, 'The farmers rotated their crops.', 'The soil stayed healthy.', 'The farmers rotated their crops,|so|the soil stayed healthy.', 'but'],
    [6, 'The coach explained the play.', 'The team listened closely.', 'While|the coach explained the play,|the team listened closely.', 'Unless'],
    [6, 'Ming had practiced the piece for weeks.', 'She still made one small mistake.', 'Ming had practiced the piece for weeks,|but|she still made one small mistake.', 'so'],
    [6, 'The satellite reached orbit.', 'Then it sent back its first pictures.', 'After|the satellite reached orbit,|it sent back its first pictures.', 'Before'],
    [6, 'Honeybees are important.', 'They pollinate many of our crops.', 'Honeybees are important|because|they pollinate many of our crops.', 'so'],
    [6, 'The town held a public meeting.', 'Then it voted on a new park.', 'Before|the town voted on a new park,|it held a public meeting.', 'After'],
    [6, 'The tide went out.', 'We explored the tide pools.', 'When|the tide went out,|we explored the tide pools.', 'Unless'],
    [6, 'The book was long.', 'I could not stop reading it.', 'Although|the book was long,|I could not stop reading it.', 'Because'],
    [6, 'The store ran out of paper.', 'We used the backs of old posters.', 'Since|the store ran out of paper,|we used the backs of old posters.', 'Although'],
    [6, 'The volunteers cleaned the beach.', 'They sorted the trash for recycling.', 'The volunteers cleaned the beach|and|sorted the trash for recycling.', 'because'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6 (appended, so the old items keep their places)
    [3, 'The sky got dark.', 'We hurried home.', 'The sky got dark,|so|we hurried home.', 'but'],
    [3, 'Nora wanted to play outside.', 'Her homework was not done.', 'Nora wanted to play outside,|but|her homework was not done.', 'so'],
    [3, 'Frogs can swim.', 'Frogs can hop on land.', 'Frogs can swim|and|hop on land.', 'because'],
    [3, 'The class cheered.', 'Our teacher brought a pet rabbit.', 'The class cheered|because|our teacher brought a pet rabbit.', 'so'],
    [3, 'You can read a book.', 'You can work on a puzzle.', 'You can read a book|or|work on a puzzle.', 'because'],
    [3, 'The batter swung hard.', 'She missed the ball.', 'The batter swung hard,|but|she missed the ball.', 'so'],
    [3, 'The milk smelled sour.', 'We poured it out.', 'The milk smelled sour,|so|we poured it out.', 'but'],
    [3, 'Diego wore sunscreen.', 'The sun was very strong.', 'Diego wore sunscreen|because|the sun was very strong.', 'so'],
    [3, 'We brushed our teeth.', 'Then we went to bed.', 'We brushed our teeth|before|we went to bed.', 'after'],
    [3, 'The whistle blew.', 'The players ran onto the field.', 'When|the whistle blew,|the players ran onto the field.', 'Unless'],
    [3, 'Grandpa fixed the fence.', 'Grandpa painted the shed.', 'Grandpa fixed the fence|and|painted the shed.', 'because'],
    [3, 'The ice was thin.', 'Nobody skated on the pond.', 'The ice was thin,|so|nobody skated on the pond.', 'but'],
    [3, 'Spiders have eight legs.', 'Insects have six legs.', 'Spiders have eight legs,|but|insects have six legs.', 'so'],
    [3, 'The cat hid under the porch.', 'It was afraid of the thunder.', 'The cat hid under the porch|because|it was afraid of the thunder.', 'so'],
    [3, 'Should we walk to school?', 'Should we ride the bus?', 'Should we walk to school|or|ride the bus?', 'because'],
    [3, 'We ate our snack.', 'Then we read a story.', 'After|we ate our snack,|we read a story.', 'Before'],
    [3, 'Hana lost her front tooth.', 'She smiled in every picture.', 'Hana lost her front tooth,|but|she smiled in every picture.', 'so'],
    [3, 'The garden needed water.', 'We turned on the hose.', 'The garden needed water,|so|we turned on the hose.', 'but'],
    [3, 'Our team ran fast.', 'Our team passed well.', 'Our team ran fast|and|passed well.', 'because'],
    [3, 'The bus was late.', 'It had a flat tire.', 'The bus was late|because|it had a flat tire.', 'so'],
    [4, 'The music started.', 'Everyone began to dance.', 'When|the music started,|everyone began to dance.', 'Unless'],
    [4, 'The goalie was tall.', 'She could not stop the last shot.', 'Although|the goalie was tall,|she could not stop the last shot.', 'Because'],
    [4, 'Mom read the newspaper.', 'I fed the fish.', 'While|Mom read the newspaper,|I fed the fish.', 'Unless'],
    [4, 'We stayed at the beach.', 'The sun went down.', 'We stayed at the beach|until|the sun went down.', 'because'],
    [4, 'Owen loves animals.', 'He wants to be a vet.', 'Owen loves animals,|so|he wants to be a vet.', 'but'],
    [4, 'The pool was crowded.', 'We found a spot in the shade.', 'The pool was crowded,|but|we found a spot in the shade.', 'so'],
    [4, 'It was the last day of school.', 'The class had a picnic.', 'Since|it was the last day of school,|the class had a picnic.', 'Although'],
    [4, 'Cactus plants store water.', 'They can live in dry places.', 'Cactus plants store water,|so|they can live in dry places.', 'but'],
    [4, 'The fans waved flags.', 'The players walked onto the court.', 'The fans waved flags|while|the players walked onto the court.', 'unless'],
    [4, 'We can take the stairs.', 'We can wait for the elevator.', 'We can take the stairs|or|wait for the elevator.', 'because'],
    [4, 'The moon looks bright.', 'It reflects light from the sun.', 'The moon looks bright|because|it reflects light from the sun.', 'so'],
    [4, 'Zara finished her book report.', 'Then she helped her brother.', 'After|Zara finished her book report,|she helped her brother.', 'Before'],
    [4, 'The rain was heavy.', 'The soccer game went on.', 'Although|the rain was heavy,|the soccer game went on.', 'Because'],
    [4, 'Keep the lid on the pot.', 'The water boils.', 'Keep the lid on the pot|until|the water boils.', 'because'],
    [4, 'The dog dug a hole.', 'It buried its bone.', 'The dog dug a hole|and|buried its bone.', 'because'],
    [4, 'The bakery smelled wonderful.', 'We stopped to buy muffins.', 'The bakery smelled wonderful,|so|we stopped to buy muffins.', 'but'],
    [4, 'Ruby was tired.', 'She finished the long hike.', 'Although|Ruby was tired,|she finished the long hike.', 'Because'],
    [4, 'My little sister napped.', 'I built a tower of blocks.', 'While|my little sister napped,|I built a tower of blocks.', 'Unless'],
    [4, 'The roads were covered in snow.', 'School started two hours late.', 'Since|the roads were covered in snow,|school started two hours late.', 'Although'],
    [4, 'The lifeguard blew her whistle.', 'A swimmer went too far out.', 'The lifeguard blew her whistle|because|a swimmer went too far out.', 'so'],
    [5, 'The storm knocked out the power.', 'We played board games by candlelight.', 'After|the storm knocked out the power,|we played board games by candlelight.', 'Before'],
    [5, 'The trail was marked clearly.', 'The hikers never got lost.', 'Because|the trail was marked clearly,|the hikers never got lost.', 'Although'],
    [5, 'Felix had a cold.', 'He still sang in the concert.', 'Although|Felix had a cold,|he still sang in the concert.', 'Because'],
    [5, 'The tide comes in.', 'The beach gets much smaller.', 'When|the tide comes in,|the beach gets much smaller.', 'Unless'],
    [5, 'The students worked quietly.', 'The principal visited the room.', 'The students worked quietly|while|the principal visited the room.', 'unless'],
    [5, 'Everyone is in a seat.', 'The bus cannot leave.', 'The bus cannot leave|unless|everyone is in a seat.', 'because'],
    [5, 'Whales are mammals.', 'They must come up for air.', 'Whales are mammals,|so|they must come up for air.', 'but'],
    [5, 'The bread had cooled.', 'Dad sliced it for sandwiches.', 'After|the bread had cooled,|Dad sliced it for sandwiches.', 'Before'],
    [5, 'The penguin cannot fly.', 'It is an excellent swimmer.', 'Although|the penguin cannot fly,|it is an excellent swimmer.', 'Because'],
    [5, 'Our class wrote to the mayor.', 'The city fixed the crosswalk.', 'After|our class wrote to the mayor,|the city fixed the crosswalk.', 'Before'],
    [5, 'The soil was dry.', 'The seeds did not sprout.', 'Since|the soil was dry,|the seeds did not sprout.', 'Although'],
    [5, 'Wait by the gate.', 'Your group leader arrives.', 'Wait by the gate|until|your group leader arrives.', 'because'],
    [5, 'Carla studied the map.', 'Her brother packed the snacks.', 'Carla studied the map|while|her brother packed the snacks.', 'unless'],
    [5, 'The puppy was small.', 'It pulled hard on the leash.', 'Although|the puppy was small,|it pulled hard on the leash.', 'Because'],
    [5, 'The lights dimmed.', 'The audience grew quiet.', 'When|the lights dimmed,|the audience grew quiet.', 'Unless'],
    [5, 'Earth spins on its axis.', 'We have day and night.', 'Earth spins on its axis,|so|we have day and night.', 'but'],
    [5, 'We could paint the fence.', 'We could plant a hedge.', 'We could paint the fence|or|plant a hedge.', 'because'],
    [5, 'The test was long.', 'Lucas finished it on time.', 'The test was long,|but|Lucas finished it on time.', 'so'],
    [5, 'The volcano is quiet now.', 'Scientists still watch it closely.', 'Although|the volcano is quiet now,|scientists still watch it closely.', 'Because'],
    [5, 'The baby birds chirped.', 'Their mother brought worms.', 'The baby birds chirped|when|their mother brought worms.', 'unless'],
    [6, 'The rover landed safely.', 'Scientists cheered in the control room.', 'When|the rover landed safely,|scientists cheered in the control room.', 'Unless'],
    [6, 'The novel had a slow start.', 'Its ending was thrilling.', 'Although|the novel had a slow start,|its ending was thrilling.', 'Because'],
    [6, 'Plants release oxygen.', 'Forests are important for clean air.', 'Plants release oxygen,|so|forests are important for clean air.', 'but'],
    [6, 'The architect sketched the design.', 'Her partner built a model.', 'While|the architect sketched the design,|her partner built a model.', 'Unless'],
    [6, 'Bake the bread.', 'The crust turns golden brown.', 'Bake the bread|until|the crust turns golden brown.', 'because'],
    [6, 'We leave by noon.', 'We will reach the coast before dark.', 'If|we leave by noon,|we will reach the coast before dark.', 'Although'],
    [6, 'The bridge was being repaired.', 'Drivers used the ferry.', 'Since|the bridge was being repaired,|drivers used the ferry.', 'Although'],
    [6, 'The moon has no wind.', 'Footprints there can last a very long time.', 'The moon has no wind,|so|footprints there can last a very long time.', 'but'],
    [6, 'The chess match lasted three hours.', 'Neither player looked tired.', 'Although|the chess match lasted three hours,|neither player looked tired.', 'Because'],
    [6, 'The mayor finished her speech.', 'Then the crowd asked questions.', 'After|the mayor finished her speech,|the crowd asked questions.', 'Before'],
    [6, 'The class compared two articles.', 'They wrote about the differences.', 'The class compared two articles|and|wrote about the differences.', 'because'],
    [6, 'Salt lowers the freezing point of water.', 'Trucks spread it on icy roads.', 'Trucks spread salt on icy roads|because|it lowers the freezing point of water.', 'so'],
    [6, 'The power returned.', 'The refrigerator hummed again.', 'When|the power returned,|the refrigerator hummed again.', 'Unless'],
    [6, 'The team trailed at halftime.', 'It rallied to win the game.', 'Although|the team trailed at halftime,|it rallied to win the game.', 'Because'],
    [6, 'You can present your project alone.', 'You can work with a partner.', 'You can present your project alone|or|work with a partner.', 'because'],
    [6, 'The scientist repeated the test.', 'She wanted to be sure of the results.', 'The scientist repeated the test|because|she wanted to be sure of the results.', 'so'],
    [6, 'The coastline is rocky.', 'Ships need a lighthouse to guide them.', 'Because|the coastline is rocky,|ships need a lighthouse to guide them.', 'Although'],
    [6, 'Keep practicing the scales.', 'Your fingers move smoothly.', 'Keep practicing the scales|until|your fingers move smoothly.', 'because'],
    [6, 'The students finished their survey.', 'Then they made a graph of the results.', 'After|the students finished their survey,|they made a graph of the results.', 'Before'],
    [6, 'The storm passed.', 'The sky turned a deep orange.', 'After|the storm passed,|the sky turned a deep orange.', 'Before'],
  ],
  // expand: [grade, template]; [kind:words] is a detail (adj what kind, where, when, how, why); the sentence without them is the bare one
  e: [
    [2, 'The [adj:tiny] kitten slept [where:in a basket].'],
    [2, '[when:After lunch,] we played [where:on the swings].'],
    [2, 'The [adj:red] ball rolled [where:under the bed].'],
    [2, 'The dog barked [how:loudly] [when:at night].'],
    [2, 'My [adj:little] brother ran [where:to the park].'],
    [2, 'The bird sang [how:sweetly] [when:in the morning].'],
    [2, '[when:On Saturday,] we baked [adj:yummy] cookies.'],
    [2, 'The [adj:hungry] goat ate grass [where:by the fence].'],
    [2, 'The frog jumped [where:into the pond] [how:with a splash].'],
    [2, 'The [adj:fluffy] cat sat [where:on the mat].'],
    [2, 'We read books [where:in the library] [when:every Friday].'],
    [2, 'The [adj:old] bus stopped [where:at the corner].'],
    [2, 'Mom smiled [how:happily] [when:after the show].'],
    [2, 'The [adj:shiny] fish swam [where:in the tank].'],
    [2, '[when:Last night,] I saw the [adj:bright] moon.'],
    [2, 'The [adj:busy] bees buzzed [where:around the flowers].'],
    [2, 'The baby slept [how:quietly] [where:in her crib].'],
    [2, 'The [adj:tall] tree swayed [when:during the storm].'],
    [2, 'We planted [adj:yellow] flowers [where:in the garden].'],
    [2, 'The puppy dug a hole [where:in the yard] [when:this morning].'],
    [2, '[when:At recess,] the [adj:happy] kids ran [where:around the field].'],
    [2, 'The [adj:green] turtle walked [how:slowly].'],
    [2, 'Dad made [adj:hot] soup [when:on Sunday].'],
    [2, 'The [adj:brave] firefighter climbed the ladder [how:quickly].'],
    [2, 'The kids sang [how:loudly] [where:on the bus].'],
    [2, '[when:In the winter,] we build a [adj:big] snowman.'],
    [2, 'The [adj:striped] cat hid [where:behind the couch].'],
    [2, 'The horse ran [how:fast] [where:across the field].'],
    [2, 'The [adj:soft] blanket kept me warm [when:at night].'],
    [2, 'Ana painted a [adj:purple] butterfly [when:after school].'],
    [2, 'The ducks swam [where:across the lake] [how:in a line].'],
    [2, 'The [adj:muddy] dog ran [where:into the house].'],
    [2, 'We ate lunch [where:under a tree] [when:on Monday].'],
    [2, 'The [adj:little] seed grew [how:slowly].'],
    [2, 'The cat purred [how:softly] [where:on my lap].'],
    [2, '[when:Before bed,] I read a [adj:funny] book.'],
    [2, 'The [adj:noisy] trucks drove [where:down the street].'],
    [2, 'The girl kicked the ball [how:hard] [where:into the net].'],
    [2, 'The [adj:gray] squirrel hid nuts [where:in the ground].'],
    [2, 'The children waved [how:excitedly] [where:from the window].'],
    [2, 'The [adj:sleepy] owl hooted [when:at midnight].'],
    [2, '[when:This morning,] we wore coats [why:because it was cold].'],
    [2, 'The [adj:hungry] baby cried [why:because she wanted milk].'],
    [3, '[when:Early in the morning,] the [adj:busy] baker made bread [where:in the kitchen].'],
    [3, 'The [adj:curious] puppy sniffed the box [how:carefully].'],
    [3, 'Our class planted trees [where:near the school] [why:to give the birds a home].'],
    [3, 'The [adj:loud] thunder rumbled [when:all night].'],
    [3, 'Jin practiced the piano [when:every day] [why:because he had a concert].'],
    [3, 'The [adj:clever] fox crept [where:through the tall grass].'],
    [3, '[when:During the storm,] the [adj:little] boat rocked [how:back and forth].'],
    [3, 'We walked [how:quietly] [where:past the sleeping baby].'],
    [3, 'The [adj:hungry] bears searched for berries [where:in the forest].'],
    [3, 'Lucy wore her [adj:warm] scarf [why:because the wind was cold].'],
    [3, 'The [adj:proud] team lifted the trophy [where:above their heads].'],
    [3, '[when:After the rain,] a [adj:bright] rainbow appeared [where:over the hills].'],
    [3, 'The students listened [how:carefully] [why:to learn the new song].'],
    [3, 'The [adj:huge] castle stood [where:on a hill].'],
    [3, 'My grandma knits [adj:cozy] sweaters [when:in the winter].'],
    [3, 'The firefighters raced [where:down the street] [how:with their sirens on].'],
    [3, '[when:Every summer,] my family camps [where:by the lake].'],
    [3, 'The [adj:tiny] ant carried a crumb [where:across the table].'],
    [3, 'Ben closed the door [how:gently] [why:so the baby would not wake up].'],
    [3, 'The [adj:colorful] kites danced [where:in the sky] [when:on Saturday].'],
    [4, '[when:At sunrise,] the [adj:patient] fisherman cast his line [where:into the river].'],
    [4, 'The [adj:enormous] whale rose [how:slowly] [where:out of the water].'],
    [4, '[when:After the field trip,] the scientist studied the rocks [how:with a magnifying glass].'],
    [4, 'Our neighbors planted a garden [where:behind their house] [why:to grow fresh vegetables].'],
    [4, 'The [adj:nervous] actor waited [where:behind the curtain].'],
    [4, '[when:Before the race,] the runners stretched [how:carefully].'],
    [4, 'The [adj:gentle] nurse wrapped my arm [how:with a soft bandage].'],
    [4, 'The town held a parade [when:on the Fourth of July] [where:down Main Street].'],
    [4, 'The [adj:mischievous] raccoon tipped over the trash can [when:at midnight].'],
    [4, 'Elena whispered the secret [how:softly] [why:so nobody else would hear].'],
    [4, 'The [adj:crowded] train rattled [where:through the tunnel].'],
    [4, '[when:During the winter,] many birds fly [where:to warmer places].'],
    [4, 'The chef chopped the onions [how:quickly] [where:on a wooden board].'],
    [4, 'The [adj:exhausted] hikers rested [where:beside the waterfall].'],
    [4, 'The puppy waited [where:by the door] [why:because it heard the car].'],
    [4, '[when:Last spring,] our class hatched [adj:fluffy] chicks.'],
    [4, 'The [adj:clever] engineer fixed the bridge [when:in two days].'],
    [4, 'The crowd clapped [how:loudly] [when:after the last song].'],
    [4, 'The [adj:rusty] gate creaked [when:every time we opened it].'],
    [4, 'Marcus saved his money [why:to buy a new bike] [when:all year].'],
    [5, '[when:As the sun set,] the [adj:weary] travelers reached the village.'],
    [5, 'The [adj:determined] climber pulled herself [where:onto the ledge] [how:with one last push].'],
    [5, 'The museum displayed the painting [where:in a glass case] [why:to protect it from dust].'],
    [5, '[when:While the soup simmered,] the [adj:hungry] children set the table.'],
    [5, 'The [adj:towering] waves crashed [where:against the rocky shore].'],
    [5, 'The volunteers sorted the donations [how:quickly and carefully] [where:in the gym].'],
    [5, '[when:Long before sunrise,] the [adj:dedicated] farmer milked the cows.'],
    [5, 'The team celebrated [where:in the locker room] [why:because they had won the final game].'],
    [5, 'The [adj:fragile] vase sat [where:on the highest shelf].'],
    [5, '[when:After weeks of practice,] the band played the song [how:without a single mistake].'],
    [5, 'The [adj:anxious] puppy paced [where:by the front window].'],
    [5, 'Grandpa repaired the old clock [how:with tiny tools] [why:so it would chime again].'],
    [5, '[when:During the eclipse,] the [adj:curious] students watched the sky [how:with special glasses].'],
    [5, 'The river flowed [how:swiftly] [where:through the narrow canyon].'],
    [5, 'The [adj:thoughtful] student wrote a letter [why:to thank the bus driver].'],
    [5, '[when:Every autumn,] the geese fly [where:over our town].'],
    [5, 'The [adj:sharp] detective examined the clue [how:with a careful eye].'],
    [5, 'The kids built a fort [where:in the backyard] [when:on the first snowy day].'],
    [5, 'The [adj:brilliant] fireworks lit up the sky [when:at midnight].'],
    [5, 'Nadia trained her dog [how:patiently] [why:so it could help at the hospital].'],
    [6, '[when:After the long debate,] the [adj:weary] council voted [where:in the town hall].'],
    [6, 'The [adj:meticulous] artist painted each leaf [how:with a tiny brush].'],
    [6, 'The researchers tracked the whales [how:using satellite tags] [why:to learn where they travel].'],
    [6, '[when:Throughout the night,] the [adj:relentless] wind howled [where:around the cabin].'],
    [6, 'The city planted trees [where:along the avenue] [why:to cool the streets].'],
    [6, 'The [adj:resourceful] campers built a shelter [how:out of branches and leaves].'],
    [6, '[when:Before the concert began,] the violinist tuned her instrument [how:with great care].'],
    [6, 'The [adj:dense] fog rolled [where:across the harbor] [when:early in the morning].'],
    [6, 'The students presented their findings [how:clearly and confidently] [where:to the school board].'],
    [6, 'The [adj:abandoned] lighthouse stood [where:at the edge of the cliff].'],
    [6, '[when:Since the new law passed,] the [adj:polluted] river has become cleaner.'],
    [6, 'The coach changed the lineup [why:because two players were hurt] [when:at halftime].'],
    [6, 'The [adj:ambitious] inventor tested her design [how:again and again].'],
    [6, 'The hikers crossed the stream [how:by stepping on flat stones] [why:to keep their boots dry].'],
    [6, '[when:In the final seconds,] the [adj:quick-thinking] goalie blocked the shot.'],
    [6, 'The [adj:faded] map showed a trail [where:through the mountains].'],
    [6, 'The editor read the article [how:line by line] [why:to catch every error].'],
    [6, '[when:Each spring,] [adj:migrating] butterflies rest [where:in our school garden].'],
    [6, 'The scientists sealed the samples [where:in airtight jars] [why:so they would not spoil].'],
    [6, 'The [adj:patient] tutor explained the problem [how:in three simple steps].'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, '[when:On Monday,] the [adj:excited] class visited the farm.'],
    [3, 'The [adj:playful] otters slid [where:down the muddy bank].'],
    [3, 'Mom read us a story [when:before bed] [how:in a soft voice].'],
    [3, 'The [adj:shiny] beetle crawled [where:along the log].'],
    [3, 'Our dog wags its tail [how:happily] [when:after school].'],
    [3, '[when:In the spring,] [adj:tiny] buds grow [where:on the branches].'],
    [3, 'Carlos kicked the ball [how:hard] [where:into the net].'],
    [3, 'The [adj:sleepy] bear crawled [where:into its den] [when:in the fall].'],
    [3, 'We ate [adj:juicy] watermelon [where:on the porch].'],
    [3, 'The kids laughed [how:loudly] [why:because the puppy did a flip].'],
    [3, 'Grandma waters her plants [when:every morning] [why:so they stay healthy].'],
    [3, 'The [adj:brave] lifeguard swam [how:quickly] [where:toward the swimmer].'],
    [3, '[when:After the game,] our team shared [adj:cold] oranges.'],
    [3, 'The chipmunk stored seeds [where:under the leaves] [why:to eat in the winter].'],
    [3, 'The [adj:fuzzy] bumblebees hummed [where:around the flowers].'],
    [3, 'Ella painted a picture [how:carefully] [when:on a rainy day].'],
    [3, 'The [adj:noisy] geese flew [where:over the lake].'],
    [3, 'Dad fixed my bike [how:with a wrench] [when:on Sunday].'],
    [3, 'The children whispered [how:softly] [where:in the library].'],
    [3, 'A [adj:gentle] breeze blew [when:all day].'],
    [4, '[when:Every Saturday,] my [adj:older] sister volunteers [where:at the animal shelter].'],
    [4, 'The [adj:curious] students examined the leaves [how:with hand lenses].'],
    [4, 'The [adj:speedy] cheetah chased the gazelle [where:across the plain].'],
    [4, 'Our class wrote letters [why:to thank the firefighters] [when:after their visit].'],
    [4, 'The [adj:tired] puppy curled up [where:beside the fireplace].'],
    [4, 'Ava decorated the cake [how:with tiny flowers] [why:to surprise her mom].'],
    [4, '[when:During recess,] we played tag [where:on the blacktop].'],
    [4, 'The river rushed [how:loudly] [where:over the rocks] [when:after the storm].'],
    [4, 'The [adj:wise] owl watched the field [when:all night].'],
    [4, 'Jordan practiced his lines [how:again and again] [why:so he would remember them].'],
    [4, 'The [adj:thirsty] elephants drank [where:at the water hole].'],
    [4, 'The workers repaired the road [when:in one week] [how:with big machines].'],
    [4, '[when:Each morning,] the [adj:hungry] birds searched [where:in the grass].'],
    [4, 'The [adj:patient] teacher explained fractions [how:with paper strips].'],
    [4, 'Maya walked her dog [where:around the block] [when:before dinner].'],
    [4, 'The [adj:gigantic] waves splashed [where:onto the beach].'],
    [4, 'Our family watched the fireworks [where:from the hill] [when:after sunset].'],
    [4, 'The scientist measured the plant [how:carefully] [why:to see how much it grew].'],
    [4, 'The [adj:cheerful] mail carrier whistled [where:down the sidewalk].'],
    [4, 'The kittens napped [where:in a sunny window] [when:after lunch].'],
    [5, '[when:As the storm approached,] the [adj:cautious] sailors lowered the sails.'],
    [5, 'The [adj:skilled] potter shaped the clay [how:with steady hands].'],
    [5, 'The volunteers planted seedlings [where:along the riverbank] [why:to prevent erosion].'],
    [5, 'The [adj:exhausted] marathon runners rested [where:under a shady tree].'],
    [5, '[when:Throughout the summer,] the [adj:diligent] ants gathered food.'],
    [5, 'The librarian sorted the returned books [how:quickly and neatly] [when:before the library opened].'],
    [5, 'The [adj:majestic] eagle perched [where:on a high branch] [when:at sunrise].'],
    [5, 'Our neighbor shoveled our sidewalk [why:because we were away] [when:after the blizzard].'],
    [5, 'The [adj:nervous] student read her poem [how:in a clear voice].'],
    [5, 'The scientists studied the coral [where:below the waves] [how:with underwater cameras].'],
    [5, '[when:After a long winter,] the [adj:hungry] deer searched for grass.'],
    [5, 'The orchestra rehearsed [where:in the auditorium] [why:to prepare for the concert].'],
    [5, 'The [adj:observant] hiker spotted a deer [where:between the trees].'],
    [5, 'The class tested the water [how:using test strips] [why:to see if it was clean].'],
    [5, 'The [adj:steady] rain fell [where:across the valley] [when:for three days].'],
    [5, 'The chef tasted the sauce [how:thoughtfully] [when:before serving it].'],
    [5, 'The [adj:dedicated] coach helped each player [how:patiently] [when:after practice].'],
    [5, '[when:Every winter,] [adj:hungry] birds visit the feeder [where:outside our kitchen].'],
    [5, 'The students designed a garden [where:behind the gym] [why:so the school could grow vegetables].'],
    [5, 'The [adj:tiny] hummingbird hovered [where:near the feeder] [how:with rapid wingbeats].'],
    [6, '[when:After weeks of research,] the [adj:determined] students presented their solution.'],
    [6, 'The [adj:experienced] pilot landed the plane [how:smoothly] [where:on the narrow runway].'],
    [6, 'The engineers reinforced the bridge [how:with steel cables] [why:so it could hold heavier trucks].'],
    [6, 'The [adj:persistent] woodpecker tapped [where:on the old oak] [when:every morning].'],
    [6, '[when:During the drought,] the [adj:thirsty] crops wilted [where:in the fields].'],
    [6, 'The historian examined the letters [how:with gloved hands] [why:to protect the fragile paper].'],
    [6, 'The [adj:vibrant] mural covered the wall [where:beside the library].'],
    [6, 'The council debated the proposal [how:respectfully] [when:throughout the evening].'],
    [6, 'The [adj:diligent] student revised her essay [how:carefully] [when:before the deadline].'],
    [6, 'The researchers released the tagged turtles [where:into the ocean] [why:to study their migration].'],
    [6, '[when:Before dawn broke,] the [adj:eager] photographers set up their cameras.'],
    [6, 'The [adj:gusty] wind scattered the leaves [where:across the courtyard].'],
    [6, 'The volunteers restored the trail [how:by hand] [why:so hikers could use it safely].'],
    [6, 'The [adj:reluctant] cat stepped [where:into the carrier] [how:slowly].'],
    [6, 'The astronomers observed the comet [how:with a powerful telescope] [when:last night].'],
    [6, 'The [adj:weathered] sailor told stories [where:on the dock] [when:each evening].'],
    [6, 'The town installed solar panels [where:on the library roof] [why:to save energy].'],
    [6, '[when:During the spelling bee,] the [adj:calm] speller answered [how:without hesitation].'],
    [6, 'The [adj:winding] creek trickled [where:through the valley].'],
    [6, 'The [adj:tireless] beavers stacked branches [where:in the stream] [when:all week].'],
  ],
  // fix: [grade, sentence with one mistake, the same sentence fixed, mistake]
  f: [
    [2, 'my cat likes milk.', 'My cat likes milk.', 'cap'],
    [2, 'the bus is yellow.', 'The bus is yellow.', 'cap'],
    [2, 'We went to the zoo with sam.', 'We went to the zoo with Sam.', 'name'],
    [2, 'Mom and i made a cake.', 'Mom and I made a cake.', 'I'],
    [2, 'Where is my red hat.', 'Where is my red hat?', 'endq'],
    [2, 'I like to play tag?', 'I like to play tag.', 'endp'],
    [2, 'Wow, we won the game.', 'Wow, we won the game!', 'endx'],
    [2, 'Two dogs runs fast.', 'Two dogs run fast.', 'sva'],
    [2, 'She play with her blocks.', 'She plays with her blocks.', 'sva'],
    [2, 'We went home we ate soup.', 'We went home. We ate soup.', 'runon'],
    [2, 'Ran to the park.', 'Lucy ran to the park.', 'frag'],
    [2, 'can you help me?', 'Can you help me?', 'cap'],
    [2, 'My dog is named max.', 'My dog is named Max.', 'name'],
    [2, 'Do you like apples.', 'Do you like apples?', 'endq'],
    [2, 'The sun is hot?', 'The sun is hot.', 'endp'],
    [2, 'He have a red kite.', 'He has a red kite.', 'sva'],
    [2, 'Three birds sings in the tree.', 'Three birds sing in the tree.', 'sva'],
    [2, 'i can tie my shoes.', 'I can tie my shoes.', 'I'],
    [2, 'We swim on sunday.', 'We swim on Sunday.', 'name'],
    [2, 'The cat is on the bed it is asleep.', 'The cat is on the bed. It is asleep.', 'runon'],
    [2, 'The big red ball.', 'The big red ball rolled away.', 'frag'],
    [2, 'my friend lives next door.', 'My friend lives next door.', 'cap'],
    [2, 'Is it time for lunch.', 'Is it time for lunch?', 'endq'],
    [2, 'We is going to the park.', 'We are going to the park.', 'sva'],
    [2, 'We live in texas.', 'We live in Texas.', 'name'],
    [2, 'Yesterday i saw a frog.', 'Yesterday I saw a frog.', 'I'],
    [2, 'The fish swim in the pond?', 'The fish swim in the pond.', 'endp'],
    [2, 'Hooray, it is snowing.', 'Hooray, it is snowing!', 'endx'],
    [2, 'Mia like to draw.', 'Mia likes to draw.', 'sva'],
    [2, 'Jumped over the log.', 'The frog jumped over the log.', 'frag'],
    [2, 'the leaves are falling.', 'The leaves are falling.', 'cap'],
    [2, 'Can we go outside now.', 'Can we go outside now?', 'endq'],
    [2, 'I have a dog his name is Rex.', 'I have a dog. His name is Rex.', 'runon'],
    [2, 'Our dog jack likes to dig.', 'Our dog Jack likes to dig.', 'name'],
    [2, 'The two kids was happy.', 'The two kids were happy.', 'sva'],
    [2, 'Under the table.', 'The cat hid under the table.', 'frag'],
    [2, 'It is cold outside?', 'It is cold outside.', 'endp'],
    [2, 'He run to the bus.', 'He runs to the bus.', 'sva'],
    [2, 'The sky is blue the grass is green.', 'The sky is blue. The grass is green.', 'runon'],
    [2, 'Did you feed the fish.', 'Did you feed the fish?', 'endq'],
    [2, 'Yay, we get a new puppy.', 'Yay, we get a new puppy!', 'endx'],
    [3, 'We bought apples pears and plums.', 'We bought apples, pears, and plums.', 'comma'],
    [3, 'Yesterday we walk to the library.', 'Yesterday we walked to the library.', 'tense'],
    [3, 'Our trip starts on June 3 2027.', 'Our trip starts on June 3, 2027.', 'comma'],
    [3, 'The puppy and the kitten plays together.', 'The puppy and the kitten play together.', 'sva'],
    [3, 'We visited the grand canyon.', 'We visited the Grand Canyon.', 'name'],
    [3, 'The bell rang, we lined up.', 'The bell rang, so we lined up.', 'splice'],
    [3, 'Because it was raining.', 'We stayed inside because it was raining.', 'frag'],
    [3, 'Last summer we swim in the lake every day.', 'Last summer we swam in the lake every day.', 'tense'],
    [3, 'Everyone in my class like recess.', 'Everyone in my class likes recess.', 'sva'],
    [3, 'Will you come to my party.', 'Will you come to my party?', 'endq'],
    [3, 'I need a pencil a ruler and glue.', 'I need a pencil, a ruler, and glue.', 'comma'],
    [3, 'We go to the beach in july.', 'We go to the beach in July.', 'name'],
    [3, 'My brother and i built a fort.', 'My brother and I built a fort.', 'I'],
    [3, 'The movie was long we watched it all.', 'The movie was long, but we watched it all.', 'runon'],
    [3, 'A big storm.', 'A big storm knocked down the fence.', 'frag'],
    [3, 'The flowers in the vase is pretty.', 'The flowers in the vase are pretty.', 'sva'],
    [3, 'Wow, that was a huge wave.', 'Wow, that was a huge wave!', 'endx'],
    [3, 'My cousin lives in Austin Texas.', 'My cousin lives in Austin, Texas.', 'comma'],
    [3, 'The baby is sleeping please be quiet.', 'The baby is sleeping. Please be quiet.', 'runon'],
    [3, 'Marcus and his dad goes fishing.', 'Marcus and his dad go fishing.', 'sva'],
    [4, 'I wanted to go, it was too late.', 'I wanted to go, but it was too late.', 'splice'],
    [4, 'Yes I finished my homework.', 'Yes, I finished my homework.', 'comma'],
    [4, 'When the bell rang.', 'When the bell rang, we went outside.', 'frag'],
    [4, 'The team practices every day, they want to win.', 'The team practices every day because they want to win.', 'splice'],
    [4, 'My dog and my cat sleeps on the couch.', 'My dog and my cat sleep on the couch.', 'sva'],
    [4, 'She opened the door and she sees a box.', 'She opened the door and she saw a box.', 'tense'],
    [4, 'We played chess, then we ate lunch.', 'We played chess, and then we ate lunch.', 'splice'],
    [4, 'The students in the band practices after school.', 'The students in the band practice after school.', 'sva'],
    [4, 'We could go to the movies or we could stay home.', 'We could go to the movies, or we could stay home.', 'comma'],
    [4, 'Jake ran to the store he bought milk.', 'Jake ran to the store. He bought milk.', 'runon'],
    [4, 'Running down the hall.', 'Running down the hall is not safe.', 'frag'],
    [4, 'The scientist looks through the microscope and saw cells.', 'The scientist looked through the microscope and saw cells.', 'tense'],
    [4, 'No we do not have school today.', 'No, we do not have school today.', 'comma'],
    [4, 'We read a book about the pacific ocean.', 'We read a book about the Pacific Ocean.', 'name'],
    [4, 'The plants grew tall, they got lots of sun.', 'The plants grew tall because they got lots of sun.', 'splice'],
    [4, 'One of my shoes are missing.', 'One of my shoes is missing.', 'sva'],
    [4, 'Is the library open on Saturday.', 'Is the library open on Saturday?', 'endq'],
    [4, 'The rain stopped, the sun came out.', 'The rain stopped, and the sun came out.', 'splice'],
    [4, 'Since it was her birthday.', 'Since it was her birthday, we made a card.', 'frag'],
    [4, 'Dad bakes bread every Sunday and gave some to the neighbors.', 'Dad bakes bread every Sunday and gives some to the neighbors.', 'tense'],
    [4, 'We need flour sugar eggs and butter.', 'We need flour, sugar, eggs, and butter.', 'comma'],
    [5, 'After we finished the science fair we packed up our project.', 'After we finished the science fair, we packed up our project.', 'comma'],
    [5, 'Sam can you pass the paint?', 'Sam, can you pass the paint?', 'comma'],
    [5, 'My aunt a nurse works at night.', 'My aunt, a nurse, works at night.', 'comma'],
    [5, 'The box of crayons are on the shelf.', 'The box of crayons is on the shelf.', 'sva'],
    [5, 'The players have numbers, they wear them on their shirts.', 'The players have numbers, and they wear them on their shirts.', 'splice'],
    [5, 'Although the test was hard.', 'Although the test was hard, I did my best.', 'frag'],
    [5, 'The hikers reached the top and they take a picture.', 'The hikers reached the top and they took a picture.', 'tense'],
    [5, 'The list of chores are on the fridge.', 'The list of chores is on the fridge.', 'sva'],
    [5, 'We visited Paris France last summer.', 'We visited Paris, France, last summer.', 'comma'],
    [5, 'The wind howled all night we could not sleep.', 'The wind howled all night, so we could not sleep.', 'runon'],
    [5, 'Because the river flooded the road.', 'Because the river flooded the road, we took the long way.', 'frag'],
    [5, 'There is three birds on the fence.', 'There are three birds on the fence.', 'sva'],
    [5, 'Yes Dr. Lee will see you now.', 'Yes, Dr. Lee will see you now.', 'comma'],
    [5, 'Mia finished her book, she started another one.', 'Mia finished her book, and she started another one.', 'splice'],
    [5, 'The class plants seeds in May and watched them grow all summer.', 'The class planted seeds in May and watched them grow all summer.', 'tense'],
    [5, 'Hoping to win the spelling bee.', 'Hoping to win the spelling bee, Omar studied every night.', 'frag'],
    [5, 'The teacher and the students was ready for the field trip.', 'The teacher and the students were ready for the field trip.', 'sva'],
    [5, 'Well I think we should try again.', 'Well, I think we should try again.', 'comma'],
    [5, 'The lake was frozen, we went skating.', 'The lake was frozen, so we went skating.', 'splice'],
    [5, 'Did you know that octopuses have three hearts.', 'Did you know that octopuses have three hearts?', 'endq'],
    [6, 'The scientists who studied the reef was surprised by the results.', 'The scientists who studied the reef were surprised by the results.', 'sva'],
    [6, 'While the audience waited the musicians tuned their instruments.', 'While the audience waited, the musicians tuned their instruments.', 'comma'],
    [6, 'The museum, which opened last year.', 'The museum, which opened last year, has a planetarium.', 'frag'],
    [6, 'The forecast predicted snow, the schools closed early.', 'The forecast predicted snow, so the schools closed early.', 'splice'],
    [6, 'Neither the coach nor the players knows the answer.', 'Neither the coach nor the players know the answer.', 'sva'],
    [6, 'In 1969, astronauts walk on the moon for the first time.', 'In 1969, astronauts walked on the moon for the first time.', 'tense'],
    [6, 'Our town, which sits beside a river floods every spring.', 'Our town, which sits beside a river, floods every spring.', 'comma'],
    [6, 'The committee met for hours they could not agree.', 'The committee met for hours, but they could not agree.', 'runon'],
    [6, 'Each of the students have a locker.', 'Each of the students has a locker.', 'sva'],
    [6, 'Determined to finish the race.', 'Determined to finish the race, Ava kept running.', 'frag'],
    [6, 'The author describes the forest and then explained why it matters.', 'The author describes the forest and then explains why it matters.', 'tense'],
    [6, 'However the plan did not work.', 'However, the plan did not work.', 'comma'],
    [6, 'My grandfather, a retired pilot loves to tell stories.', 'My grandfather, a retired pilot, loves to tell stories.', 'comma'],
    [6, 'The volcano erupted, ash covered the town.', 'The volcano erupted, and ash covered the town.', 'splice'],
    [6, 'Which planet is closest to the sun.', 'Which planet is closest to the sun?', 'endq'],
    [6, 'The news about the new park are exciting.', 'The news about the new park is exciting.', 'sva'],
    [6, 'Even though the trail was steep.', 'Even though the trail was steep, we reached the summit.', 'frag'],
    [6, 'We studied the map, then we planned our route.', 'We studied the map, and then we planned our route.', 'splice'],
    [6, 'If you heat ice it melts into water.', 'If you heat ice, it melts into water.', 'comma'],
    [6, 'The class reads the novel last month and wrote reports.', 'The class read the novel last month and wrote reports.', 'tense'],
    [6, 'I visited Chicago Illinois and Denver Colorado.', 'I visited Chicago, Illinois, and Denver, Colorado.', 'comma'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, 'I wanted pizza but we had soup.', 'I wanted pizza, but we had soup.', 'comma'],
    [3, 'The mail came, the dog barked.', 'The mail came, so the dog barked.', 'splice'],
    [3, 'Because the bus was late.', 'We missed the start of the show because the bus was late.', 'frag'],
    [3, 'My friends and i rode bikes.', 'My friends and I rode bikes.', 'I'],
    [3, 'Yesterday Pablo plants a sunflower.', 'Yesterday Pablo planted a sunflower.', 'tense'],
    [3, 'The birds in the tree sings every morning.', 'The birds in the tree sing every morning.', 'sva'],
    [3, 'My birthday is in october.', 'My birthday is in October.', 'name'],
    [3, 'What time does the game start.', 'What time does the game start?', 'endq'],
    [3, 'The sun was hot we sat in the shade.', 'The sun was hot, so we sat in the shade.', 'runon'],
    [3, 'Hooray, we won the game.', 'Hooray, we won the game!', 'endx'],
    [3, 'I packed a sandwich an apple and a drink.', 'I packed a sandwich, an apple, and a drink.', 'comma'],
    [3, 'The kitten was tired, it took a nap.', 'The kitten was tired, so it took a nap.', 'splice'],
    [3, 'Every morning.', 'Every morning, my dad makes oatmeal.', 'frag'],
    [3, 'Last week we bake cookies for our neighbors.', 'Last week we baked cookies for our neighbors.', 'tense'],
    [3, 'My sister play soccer on Saturdays.', 'My sister plays soccer on Saturdays.', 'sva'],
    [3, 'We swam in lake Erie last summer.', 'We swam in Lake Erie last summer.', 'name'],
    [3, 'Do you like apples or bananas.', 'Do you like apples or bananas?', 'endq'],
    [3, 'It started to snow we built a snowman.', 'It started to snow, so we built a snowman.', 'runon'],
    [3, 'The cookies is still warm.', 'The cookies are still warm.', 'sva'],
    [3, 'Mom and i made a card for Grandpa.', 'Mom and I made a card for Grandpa.', 'I'],
    [4, 'We saw lions tigers and bears at the zoo.', 'We saw lions, tigers, and bears at the zoo.', 'comma'],
    [4, 'I like to swim but my brother likes to run.', 'I like to swim, but my brother likes to run.', 'comma'],
    [4, 'The girl who won the race are my cousin.', 'The girl who won the race is my cousin.', 'sva'],
    [4, 'The book, which I borrowed from the library.', 'The book, which I borrowed from the library, is about whales.', 'frag'],
    [4, 'The wind blew hard, the tent shook.', 'The wind blew hard, and the tent shook.', 'splice'],
    [4, 'Mia can you hold the door?', 'Mia, can you hold the door?', 'comma'],
    [4, 'The players who scored a goal gets a sticker.', 'The players who scored a goal get a sticker.', 'sva'],
    [4, 'I finished my chores and I go to the park.', 'I finished my chores and I went to the park.', 'tense'],
    [4, 'The snow was deep we wore our tall boots.', 'The snow was deep, so we wore our tall boots.', 'runon'],
    [4, 'My family drove across the mississippi River.', 'My family drove across the Mississippi River.', 'name'],
    [4, 'Did you remember to feed the fish.', 'Did you remember to feed the fish?', 'endq'],
    [4, 'What a beautiful sunset that was.', 'What a beautiful sunset that was!', 'endx'],
    [4, 'Whenever it snows.', 'Whenever it snows, we build a fort in the yard.', 'frag'],
    [4, 'The students packed pencils crayons markers and glue.', 'The students packed pencils, crayons, markers, and glue.', 'comma'],
    [4, 'The movie ended, we clapped.', 'The movie ended, and we clapped.', 'splice'],
    [4, 'The fox that lives in the woods hunt at night.', 'The fox that lives in the woods hunts at night.', 'sva'],
    [4, 'Last night the owl hoots in the tree.', 'Last night the owl hooted in the tree.', 'tense'],
    [4, 'The music was loud I covered my ears.', 'The music was loud, so I covered my ears.', 'runon'],
    [4, 'The teacher who runs the chess club.', 'The teacher who runs the chess club is very kind.', 'frag'],
    [4, 'We can have tacos or we can have pasta.', 'We can have tacos, or we can have pasta.', 'comma'],
    [5, 'When the timer beeped we took the cake out.', 'When the timer beeped, we took the cake out.', 'comma'],
    [5, 'Meanwhile the other team rested.', 'Meanwhile, the other team rested.', 'comma'],
    [5, 'First we read the directions.', 'First, we read the directions.', 'comma'],
    [5, 'The crowd cheers when the band walked onto the stage.', 'The crowd cheered when the band walked onto the stage.', 'tense'],
    [5, 'Jenna opens the box and found a letter inside.', 'Jenna opened the box and found a letter inside.', 'tense'],
    [5, 'Since the store was closed.', 'Since the store was closed, we went home.', 'frag'],
    [5, 'The bag of apples are heavy.', 'The bag of apples is heavy.', 'sva'],
    [5, 'The bell rang, the students lined up.', 'The bell rang, and the students lined up.', 'splice'],
    [5, 'The hikers were thirsty they stopped at the spring.', 'The hikers were thirsty, so they stopped at the spring.', 'runon'],
    [5, 'Unless it rains tomorrow.', 'Unless it rains tomorrow, we will have a picnic.', 'frag'],
    [5, 'The members of the team is proud.', 'The members of the team are proud.', 'sva'],
    [5, 'As a result the park stayed clean.', 'As a result, the park stayed clean.', 'comma'],
    [5, 'The museum was closed for repairs, we visited the zoo.', 'The museum was closed for repairs, so we visited the zoo.', 'splice'],
    [5, 'Last summer my family travels to the coast and stayed in a cabin.', 'Last summer my family traveled to the coast and stayed in a cabin.', 'tense'],
    [5, 'Do you know where the atlas is.', 'Do you know where the atlas is?', 'endq'],
    [5, 'The rain stopped we went outside to play.', 'The rain stopped. We went outside to play.', 'runon'],
    [5, 'Although the puzzle had a thousand pieces.', 'Although the puzzle had a thousand pieces, we finished it in a day.', 'frag'],
    [5, 'There is two eggs left in the carton.', 'There are two eggs left in the carton.', 'sva'],
    [5, 'The test is on wednesday.', 'The test is on Wednesday.', 'name'],
    [5, 'If the river rises the bridge will close.', 'If the river rises, the bridge will close.', 'comma'],
    [6, 'Exhausted from the hike the campers fell asleep early.', 'Exhausted from the hike, the campers fell asleep early.', 'comma'],
    [6, 'In the early morning fog covered the valley.', 'In the early morning, fog covered the valley.', 'comma'],
    [6, 'To finish the project on time we divided the work.', 'To finish the project on time, we divided the work.', 'comma'],
    [6, 'Surprisingly the smallest plant grew the fastest.', 'Surprisingly, the smallest plant grew the fastest.', 'comma'],
    [6, 'The collection of rare stamps were displayed in the hall.', 'The collection of rare stamps was displayed in the hall.', 'sva'],
    [6, 'Either the students or the teacher have the key.', 'Either the students or the teacher has the key.', 'sva'],
    [6, 'Everyone on both teams want a rematch.', 'Everyone on both teams wants a rematch.', 'sva'],
    [6, 'The narrator explains the problem and then revealed the solution.', 'The narrator explains the problem and then reveals the solution.', 'tense'],
    [6, 'In 1903, the first airplane flight lasts only twelve seconds.', 'In 1903, the first airplane flight lasted only twelve seconds.', 'tense'],
    [6, 'Although the forecast called for sun.', 'Although the forecast called for sun, a storm rolled in.', 'frag'],
    [6, 'Hoping to see the eclipse.', 'Hoping to see the eclipse, we climbed the hill.', 'frag'],
    [6, 'The glacier melted slowly, the lake grew larger each year.', 'The glacier melted slowly, so the lake grew larger each year.', 'splice'],
    [6, 'The experiment worked, the class celebrated.', 'The experiment worked, and the class celebrated.', 'splice'],
    [6, 'The orchestra finished the piece the audience rose to its feet.', 'The orchestra finished the piece. The audience rose to its feet.', 'runon'],
    [6, 'How far is the nearest star from Earth.', 'How far is the nearest star from Earth?', 'endq'],
    [6, 'On the other hand the second plan costs less.', 'On the other hand, the second plan costs less.', 'comma'],
    [6, 'The volcano on the island have been quiet for years.', 'The volcano on the island has been quiet for years.', 'sva'],
    [6, 'The thunderstorm ended we went back outside.', 'The thunderstorm ended, so we went back outside.', 'runon'],
    [6, 'The ship crossed the atlantic Ocean.', 'The ship crossed the Atlantic Ocean.', 'name'],
    [6, 'After the votes were counted the winner gave a short speech.', 'After the votes were counted, the winner gave a short speech.', 'comma'],
  ],
  // order: [grade, 'R:part|R:part|...'] a sentence's parts in order with their roles (F front part, S who, V action, O what, A where,
  // when or how), or [grade, 'p', 'sentence|sentence|...'] a paragraph in order (its order words go up in rank: SW_TR)
  o: [
    [2, 'S:The cat|V:sat|A:on the mat.'],
    [2, 'S:My dog|V:chased|O:the ball|A:in the yard.'],
    [2, 'S:We|V:ate|O:pizza|A:for lunch.'],
    [2, 'S:The bird|V:built|O:a nest|A:in the tree.'],
    [2, 'F:After school,|S:we|V:played|O:tag.'],
    [2, 'S:Sam|V:kicked|O:the ball|A:to his friend.'],
    [2, 'S:The baby|V:drank|O:her milk.'],
    [2, 'S:The frog|V:jumped|A:into the pond.'],
    [2, 'S:Mom|V:read|O:a story|A:to us.'],
    [2, 'S:The kids|V:built|O:a sandcastle|A:at the beach.'],
    [2, 'S:A little fish|V:swam|A:under the rock.'],
    [2, 'F:On Monday,|S:our class|V:went|A:to the zoo.'],
    [2, 'S:The farmer|V:fed|O:the pigs.'],
    [2, 'S:I|V:wear|O:my boots|A:in the rain.'],
    [2, 'S:The bus|V:stopped|A:at the corner.'],
    [2, 'S:Lily|V:painted|O:a picture|A:of her cat.'],
    [2, 'S:The puppy|V:slept|A:on my bed.'],
    [2, 'F:In the morning,|S:I|V:eat|O:cereal.'],
    [2, 'S:The leaves|V:fell|A:from the tree.'],
    [2, 'S:Dad|V:fixed|O:the bike|A:in the garage.'],
    [2, 'S:The moon|V:shines|A:at night.'],
    [2, 'S:We|V:planted|O:seeds|A:in the garden.'],
    [2, 'S:The snail|V:crawled|A:up the wall|A:slowly.'],
    [2, 'S:The girls|V:jumped|O:rope|A:at recess.'],
    [2, 'S:My grandpa|V:grows|O:tomatoes.'],
    [2, 'F:At the park,|S:we|V:fed|O:the ducks.'],
    [2, 'S:The bear|V:caught|O:a fish|A:in the river.'],
    [2, 'S:Ben|V:shared|O:his snack|A:with me.'],
    [2, 'S:The rain|V:fell|A:all day.'],
    [2, 'S:The children|V:sang|O:a song|A:together.'],
    [2, 'p', 'First, I got out the bread.|Then, I spread the peanut butter.|Last, I ate my sandwich.'],
    [2, 'p', 'First, we dug a hole.|Next, we put in the seed.|Finally, we gave it water.'],
    [2, 'p', 'First, I put on my socks.|Then, I put on my shoes.|Last, I tied the laces.'],
    [2, 'p', 'First, the caterpillar ate leaves.|Next, it made a chrysalis.|Finally, it came out as a butterfly.'],
    [2, 'p', 'First, we mixed the flour and eggs.|Then, we baked the muffins.|Last, we shared them with friends.'],
    [2, 'p', 'First, I filled the tub with water.|Next, I washed my dog.|Finally, I dried him with a towel.'],
    [2, 'p', 'Our class made a snowman.|First, we rolled three big balls.|Last, we added a hat and a scarf.'],
    [2, 'p', 'First, Mia found a box.|Then, she painted it blue.|Last, she made it a bed for her doll.'],
    [2, 'p', 'First, the bird found twigs.|Next, it built a nest.|Finally, it laid two eggs.'],
    [2, 'p', 'We had a fun day at the lake.|First, we went swimming.|Then, we had a picnic.'],
    [2, 'p', 'First, I brushed my teeth.|Then, I put on my pajamas.|Last, Dad read me a story.'],
    [2, 'p', 'First, the ice cube was hard.|Then, it sat in the sun.|Finally, it melted into water.'],
    [3, 'S:The busy squirrel|V:buried|O:an acorn|A:under the oak tree.'],
    [3, 'F:Before dinner,|S:we|V:set|O:the table.'],
    [3, 'S:Our teacher|V:hung|O:a map|A:on the wall.'],
    [3, 'S:The children|V:splashed|A:in the puddles|A:after the storm.'],
    [3, 'F:During the game,|S:Maria|V:scored|O:two goals.'],
    [3, 'S:The tired hikers|V:rested|A:by the stream.'],
    [3, 'S:My cousin|V:plays|O:the drums|A:in a band.'],
    [3, 'F:Every night,|S:the owl|V:hunts|A:for mice.'],
    [3, 'S:The firefighters|V:rescued|O:a kitten|A:from the roof.'],
    [3, 'S:The wind|V:blew|O:the leaves|A:across the yard.'],
    [3, 'p', 'Plants need a few things to grow.|First, they need sunlight.|Next, they need water.|Finally, they need good soil.'],
    [3, 'p', 'First, Jamal read the directions.|Next, he gathered the materials.|Finally, he built the birdhouse.'],
    [3, 'p', 'Making lemonade is easy.|First, squeeze the lemons.|Then, stir in water and sugar.|Last, add some ice.'],
    [3, 'p', 'Our school had a book fair.|First, we looked at all the books.|Then, I picked a book about space.|In the end, I read it in two days.'],
    [3, 'p', 'First, the clouds turned dark.|Then, the rain began to fall.|Finally, a rainbow appeared.'],
    [3, 'p', 'Ella wanted a puppy.|First, she read about how to care for dogs.|Next, she saved her money.|Finally, she adopted a puppy named Pip.'],
    [3, 'p', 'Recycling is simple.|First, rinse the bottles and cans.|Next, sort them into the right bins.|Last, put the bins by the curb.'],
    [3, 'p', 'First, the seed sprouted.|Next, a small stem grew.|Finally, the plant had leaves and flowers.'],
    [3, 'p', 'We made a paper airplane.|First, we folded the paper in half.|Then, we folded the wings.|Finally, we threw it across the room.'],
    [3, 'p', 'Our field trip was exciting.|First, we rode the bus to the aquarium.|Then, we watched the sea lions.|At last, we headed back to school.'],
    [4, 'F:Early in the morning,|S:the baker|V:pulled|O:the bread|A:out of the oven.'],
    [4, 'S:The scientist|V:recorded|O:the temperature|A:every hour.'],
    [4, 'F:After the long winter,|S:the bears|V:left|O:their dens.'],
    [4, 'S:Our neighbor|V:planted|O:sunflowers|A:along the fence.'],
    [4, 'S:The orchestra|V:played|O:a lively song|A:at the festival.'],
    [4, 'F:With a loud crack,|S:the ice|V:broke|A:into pieces.'],
    [4, 'S:The students|V:presented|O:their project|A:to the class.'],
    [4, 'S:The eagle|V:soared|A:over the canyon|A:silently.'],
    [4, 'p', 'Volunteers helped clean the park.|First, they picked up trash.|Next, they planted new flowers.|Finally, they painted the benches.'],
    [4, 'p', 'Water moves in a cycle.|First, the sun warms the water in lakes and oceans.|Next, the water rises into the air and forms clouds.|Finally, it falls back down as rain or snow.'],
    [4, 'p', 'Our class held a bake sale.|First, we made posters.|Then, we baked cookies and muffins.|In the end, we raised money for the library.'],
    [4, 'p', 'Leo learned to ride a bike.|At first, he wobbled and fell.|Then, he practiced every day.|Finally, he rode all the way around the block.'],
    [4, 'p', 'Building a campfire takes care.|First, clear a safe spot.|Next, stack small sticks.|Finally, have an adult light the fire.'],
    [4, 'p', 'The town had a big storm.|First, the wind knocked down trees.|As a result, the power went out.|Finally, workers fixed the lines the next day.'],
    [4, 'p', 'Making a smoothie is quick.|First, put fruit in the blender.|Next, pour in some milk.|Finally, blend it until it is smooth.'],
    [4, 'p', 'Sofia wanted to join the swim team.|First, she took swimming lessons.|Then, she practiced at the pool every weekend.|In the end, she made the team.'],
    [4, 'p', 'A frog changes as it grows.|First, it hatches from an egg as a tadpole.|Then, it grows back legs and front legs.|Finally, it becomes an adult frog.'],
    [4, 'p', 'Our family planned a garden.|First, we chose a sunny spot.|Next, we turned the soil.|Finally, we planted beans and peppers.'],
    [4, 'p', 'The library got new computers.|First, the old ones were packed up.|Then, the new ones were set up.|Finally, students could use them for research.'],
    [4, 'p', 'Marcus had a busy Saturday.|First, he cleaned his room.|After that, he walked the dog.|Finally, he visited his grandmother.'],
    [5, 'F:Despite the heavy rain,|S:the team|V:finished|O:the game|A:on time.'],
    [5, 'S:The young musician|V:practiced|O:the difficult piece|A:for hours.'],
    [5, 'F:Every spring,|S:thousands of birds|V:return|A:to the wetlands.'],
    [5, 'S:The engineers|V:tested|O:the bridge|A:with heavy trucks.'],
    [5, 'F:Without a sound,|S:the cat|V:crept|A:toward the bird feeder.'],
    [5, 'S:The class|V:interviewed|O:a local author|A:about her books.'],
    [5, 'p', 'Our school started a recycling program.|First, each classroom got a blue bin.|Then, students learned what could be recycled.|As a result, the school threw away much less trash.'],
    [5, 'p', 'Exercise is good for your body.|For example, running makes your heart stronger.|As a result, you have more energy.|In conclusion, staying active helps you feel your best.'],
    [5, 'p', 'The town needed a new playground.|First, the students wrote letters to the mayor.|Next, families raised money at a fair.|Finally, the new playground opened in June.'],
    [5, 'p', 'Maya wanted to learn to code.|To begin, she watched videos about simple programs.|Then, she built a small game.|In the end, she showed it at the science fair.'],
    [5, 'p', 'Dogs can be wonderful helpers.|For example, some dogs guide people who cannot see.|Because of this, many people depend on them every day.|All in all, dogs do important jobs.'],
    [5, 'p', 'The storm hit the coast at night.|First, strong winds bent the palm trees.|Then, high waves washed over the beach.|Finally, the storm moved out to sea.'],
    [5, 'p', 'Bread rises for a reason.|First, the baker mixes yeast into the dough.|Then, the yeast makes tiny bubbles of gas.|As a result, the dough puffs up.'],
    [5, 'p', 'Our class planned a food drive.|First, we made a list of foods that were needed.|Next, we put collection boxes in the hallway.|Finally, we delivered the food to the food bank.'],
    [5, 'p', 'Learning a new language takes practice.|For example, you can learn ten new words each day.|As a result, you will understand more and more.|In the end, you will be able to have a conversation.'],
    [5, 'p', 'The class grew bean plants.|First, they planted the beans in cups.|Next, they put some cups in the sun and some in a closet.|Finally, they saw that the plants in the sun grew taller.'],
    [5, 'p', 'Kenji wanted a new bike.|First, he made a plan to save money.|Then, he did extra chores every week.|At last, he had enough to buy it.'],
    [5, 'p', 'Trees help our neighborhood.|For example, they give shade on hot days.|Because of that, people can play outside longer.|In conclusion, we should plant more trees.'],
    [5, 'p', 'The play was a big success.|First, the actors practiced their lines for weeks.|Then, the crew built the sets.|Finally, the audience gave them a standing ovation.'],
    [5, 'p', 'Our neighbor lost her cat.|First, we made posters with its picture.|Next, we knocked on doors.|At last, we found the cat hiding in a shed.'],
    [6, 'F:After months of planning,|S:the students|V:launched|O:their weather balloon|A:from the field.'],
    [6, 'S:The historian|V:compared|O:the two maps|A:with great care.'],
    [6, 'F:During the drought,|S:the farmers|V:saved|O:rainwater|A:in large barrels.'],
    [6, 'S:The city council|V:approved|O:the plan|A:after a long debate.'],
    [6, 'F:To protect the eggs,|S:the sea turtles|V:dig|O:deep nests|A:in the sand.'],
    [6, 'p', 'Our town should build a skate park.|First, kids need a safe place to skate.|In addition, a skate park would bring families together.|In conclusion, the park would help the whole town.'],
    [6, 'p', 'Scientists study ice from glaciers.|First, they drill long tubes of ice.|Then, they look at bubbles of old air trapped inside.|As a result, they learn what the air was like long ago.'],
    [6, 'p', 'The school day should start later.|To begin, many students are tired in the morning.|Also, studies show that rested students learn better.|In conclusion, a later start would help everyone.'],
    [6, 'p', 'Recycling aluminum saves energy.|First, used cans are collected and cleaned.|Next, they are melted down.|Finally, the metal is made into new cans.'],
    [6, 'p', 'Ana wanted to win the science fair.|At first, her experiment did not work.|Then, she changed one step and tried again.|In the end, she won second place.'],
    [6, 'p', 'Reading every day has many benefits.|For example, it builds your vocabulary.|As a result, you become a stronger writer.|All in all, reading is time well spent.'],
    [6, 'p', 'The bridge needed repairs.|First, engineers inspected every beam.|Next, workers replaced the rusty bolts.|Finally, the bridge opened again.'],
    [6, 'p', 'Bees are important to farmers.|For example, they carry pollen from flower to flower.|Because of this, many fruits and vegetables can grow.|In conclusion, protecting bees protects our food.'],
    [6, 'p', 'Our class debated school uniforms.|First, one team shared reasons for uniforms.|Then, the other team shared reasons against them.|Finally, the class voted on the best arguments.'],
    [6, 'p', 'Making paper by hand takes time.|First, tear old paper into small pieces.|Next, soak the pieces in water and blend them.|Lastly, press the pulp flat and let it dry.'],
    [6, 'p', 'A good night of sleep matters.|To start, sleep helps your body grow and heal.|Also, it helps your brain remember what you learned.|In conclusion, kids should get enough sleep every night.'],
    [6, 'p', 'The town wanted to save the old theater.|First, people formed a committee.|Then, they held concerts to raise money.|In the end, the theater was restored.'],
    [6, 'p', 'Water expands when it freezes.|First, water fills a crack in a rock.|Then, the water freezes and pushes the crack wider.|As a result, the rock slowly breaks apart.'],
    [6, 'p', 'The class wanted a cleaner lunchroom.|First, they counted how much food was thrown away.|Next, they made a compost bin.|Finally, the food waste dropped by half.'],
    [6, 'p', 'Lin learned to play chess.|At first, she lost almost every game.|Then, she studied famous matches.|At last, she won the school tournament.'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, 'S:The hungry rabbit|V:nibbled|O:the carrots|A:in the garden.'],
    [3, 'F:After school,|S:Gwen|V:walked|O:her dog.'],
    [3, 'S:Our class|V:sang|O:a song|A:for the parents.'],
    [3, 'S:The kite|V:floated|A:high|A:above the trees.'],
    [3, 'F:On Saturday,|S:my family|V:visited|O:the aquarium.'],
    [3, 'S:The frog|V:caught|O:a fly|A:with its tongue.'],
    [3, 'S:Grandpa|V:told|O:a funny story|A:at dinner.'],
    [3, 'F:In the winter,|S:the pond|V:freezes|A:solid.'],
    [3, 'S:The students|V:cleaned|O:the playground|A:after lunch.'],
    [3, 'S:A ladybug|V:landed|A:on my sleeve.'],
    [3, 'p', 'Planting a seed is easy.|First, fill a pot with soil.|Next, push the seed into the soil.|Finally, water it and wait.'],
    [3, 'p', 'We built a snowman together.|First, we rolled a big ball for the bottom.|Then, we added a smaller ball on top.|Last, we gave it a carrot nose.'],
    [3, 'p', 'Getting ready for school takes a few steps.|First, I eat breakfast.|Next, I brush my teeth.|Finally, I pack my backpack.'],
    [3, 'p', 'First, the caterpillar ate many leaves.|Next, it made a chrysalis.|Finally, it came out as a butterfly.'],
    [3, 'p', 'We made a fruit salad.|First, we washed the fruit.|Then, we cut it into pieces.|Finally, we mixed it in a big bowl.'],
    [3, 'p', 'Rosa took care of her new fish.|First, she filled the tank with clean water.|Next, she added the fish.|At last, she fed it a pinch of food.'],
    [3, 'p', 'First, the coach blew the whistle.|Then, the runners took off.|In the end, Kai crossed the finish line first.'],
    [3, 'p', 'Washing a dog can be messy.|First, get the dog wet.|Next, rub in the soap.|Last, rinse off all the bubbles.'],
    [3, 'p', 'Our family went camping.|First, we set up the tent.|Then, we cooked dinner over the campfire.|Finally, we looked at the stars.'],
    [3, 'p', 'Making a card is fun.|First, fold a sheet of paper.|Next, draw a picture on the front.|Finally, write a kind note inside.'],
    [4, 'F:During the storm,|S:the lights|V:flickered|A:on and off.'],
    [4, 'S:The mechanic|V:fixed|O:the flat tire|A:in ten minutes.'],
    [4, 'F:Before the test,|S:Kayla|V:reviewed|O:her notes.'],
    [4, 'S:The beavers|V:built|O:a lodge|A:in the pond.'],
    [4, 'S:The pilot|V:landed|O:the plane|A:smoothly.'],
    [4, 'F:At the science fair,|S:Devin|V:showed|O:his solar oven.'],
    [4, 'S:The whole audience|V:clapped|A:after the play.'],
    [4, 'S:The tour guide|V:led|O:our group|A:through the cave.'],
    [4, 'F:Every autumn,|S:the maple trees|V:drop|O:their leaves.'],
    [4, 'S:My grandmother|V:sews|O:quilts|A:for the hospital.'],
    [4, 'p', 'Our class cleaned up the beach.|First, we picked up plastic and cans.|Next, we sorted what we found.|Finally, we made a chart of the trash.'],
    [4, 'p', 'A spider builds a web in steps.|First, it lets out a long silk thread.|Next, it builds spokes like a wheel.|Finally, it adds a sticky spiral.'],
    [4, 'p', 'Diego trained for the big race.|At first, he could only run one mile.|Then, he ran a little farther each week.|In the end, he finished the whole race.'],
    [4, 'p', 'Our town had a spring festival.|First, a band played in the square.|After that, families shared food.|Finally, everyone watched the parade.'],
    [4, 'p', 'Making a bird feeder is simple.|First, cut a hole in a clean milk carton.|Next, fill the bottom with birdseed.|Last, hang it from a branch.'],
    [4, 'p', 'The snow day was full of fun.|First, we built a snow fort.|Then, we had a snowball contest.|At last, we drank warm cocoa inside.'],
    [4, 'p', 'Heavy rain can cause a flood.|First, rain falls for many days.|Next, rivers fill up with water.|As a result, the water spills over the banks.'],
    [4, 'p', 'Noor wanted to learn the guitar.|First, she learned how to hold it.|Next, she practiced three chords.|Finally, she played a whole song for her family.'],
    [4, 'p', 'Our class tested paper towels.|First, we spilled the same amount of water on each one.|Then, we measured how much each towel soaked up.|Finally, we chose the strongest towel.'],
    [4, 'p', 'Packing for a trip takes planning.|First, make a list of what you need.|Next, lay everything out on the bed.|Lastly, fold it all into the suitcase.'],
    [5, 'F:Despite the cold wind,|S:the sailors|V:raised|O:the sails.'],
    [5, 'S:The weather reporter|V:predicted|O:heavy snow|A:for Friday.'],
    [5, 'F:Before sunrise,|S:the fishermen|V:loaded|O:their nets|A:onto the boat.'],
    [5, 'S:The young chef|V:prepared|O:a three-course meal|A:for her family.'],
    [5, 'F:After the fire drill,|S:the students|V:returned|A:to their classrooms.'],
    [5, 'S:The volunteers|V:painted|O:a mural|A:on the community center.'],
    [5, 'F:With great patience,|S:the trainer|V:taught|O:the dog|A:a new trick.'],
    [5, 'S:Hummingbirds|V:beat|O:their wings|A:very quickly.'],
    [5, 'F:During the field trip,|S:our guide|V:pointed out|O:a bald eagle.'],
    [5, 'S:The swim team|V:practiced|A:in the pool|A:before school.'],
    [5, 'p', 'Our school garden needed help.|First, students pulled the weeds.|Next, they added fresh compost.|As a result, the vegetables grew much bigger.'],
    [5, 'p', 'Saving water at home is easy.|For example, you can take shorter showers.|Because of this, your family uses less water.|In conclusion, small changes make a big difference.'],
    [5, 'p', 'Ezra wanted to build a robot.|To start, he read a book about simple machines.|Then, he collected old parts.|At last, his robot rolled across the floor.'],
    [5, 'p', 'A thunderstorm forms in steps.|First, warm, wet air rises quickly.|Next, the air cools and forms tall clouds.|Finally, rain and lightning begin.'],
    [5, 'p', 'Our class held a spelling bee.|First, each student studied a list of words.|Then, we took turns spelling on stage.|In the end, two friends tied for first place.'],
    [5, 'p', 'Libraries offer more than books.|For example, many lend out tools and games.|Because of that, families can try new hobbies for free.|All in all, libraries help the whole community.'],
    [5, 'p', 'Kiara planned a surprise party.|First, she sent secret invitations.|Next, she baked a lemon cake.|Finally, everyone cheered when her mom walked in.'],
    [5, 'p', 'The town built a new library.|First, workers poured the foundation.|Then, they built the walls and roof.|Finally, the shelves were filled with books.'],
    [5, 'p', 'Recess is important for students.|For example, playing outside helps them move their bodies.|As a result, they focus better in class.|In conclusion, schools should keep recess.'],
    [5, 'p', 'Making pottery takes patience.|First, the potter shapes wet clay on a wheel.|Next, the pot dries for several days.|Finally, it is baked in a very hot oven called a kiln.'],
    [6, 'F:After the class vote,|S:the students|V:chose|O:a class motto.'],
    [6, 'S:The marine biologist|V:measured|O:the sea turtle|A:on the beach.'],
    [6, 'F:To save energy,|S:the school|V:installed|O:new windows.'],
    [6, 'F:Throughout the night,|S:the volunteers|V:watched|O:the rising river.'],
    [6, 'S:The reporter|V:interviewed|O:the town librarian|A:about the new program.'],
    [6, 'F:Unlike most birds,|S:the ostrich|V:cannot fly.'],
    [6, 'S:The robotics team|V:programmed|O:their robot|A:in under an hour.'],
    [6, 'F:During the eclipse,|S:the sky|V:darkened|A:for a few minutes.'],
    [6, 'F:With steady hands,|S:the artist|V:carved|O:a small bird|A:from a block of wood.'],
    [6, 'S:The student council|V:organized|O:a canned food drive|A:in November.'],
    [6, 'p', 'Our school should plant a pollinator garden.|First, it would give bees and butterflies a place to feed.|In addition, students could study the plants up close.|In conclusion, the garden would help both nature and learning.'],
    [6, 'p', 'Glaciers shape the land.|First, snow piles up and turns into thick ice.|Then, the heavy ice slowly slides downhill.|As a result, it carves deep valleys into the land.'],
    [6, 'p', 'Inez wanted to start a dog-walking business.|To begin, she made flyers for her neighbors.|Next, she set a fair price.|In the end, she walked five dogs every week.'],
    [6, 'p', 'Volunteering helps the volunteer too.|For example, it teaches new skills.|Because of this, volunteers often feel more confident.|All in all, helping others helps you grow.'],
    [6, 'p', 'A bill becomes a law in steps.|First, a member of Congress writes the bill.|Next, both houses of Congress vote on it.|Finally, the president signs it into law.'],
    [6, 'p', 'The class studied how sound travels.|First, they stretched a string between two cups.|Then, one student whispered into a cup.|As a result, the other student heard the whisper through the string.'],
    [6, 'p', 'Our team improved over the season.|At first, we lost our first three games.|Then, we practiced passing every day.|Finally, we won the last game of the year.'],
    [6, 'p', 'Composting turns scraps into soil.|First, collect fruit and vegetable scraps.|Next, mix them with dry leaves.|Lastly, turn the pile every week until it becomes rich soil.'],
    [6, 'p', 'Students should have a longer lunch.|To start, many students do not have time to finish eating.|Also, a longer lunch would give friends time to talk.|In conclusion, a few more minutes would make a big difference.'],
    [6, 'p', 'The town restored its old train station.|First, workers repaired the leaky roof.|After that, artists repainted the faded murals.|At last, the station reopened as a museum.'],
  ],
};

var HINTS_VER='v226'; // last line: the whole file ran (checked by dataReady() before the app starts)
