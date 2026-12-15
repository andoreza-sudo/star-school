/* Whistlestop blend v232. BUILT by tools/build.py from 58n-blend.css, 58n-blend.js, d-blend-audio.js, d-teachx-blend.js: never edit by hand.
   index.html v232 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v232.js. */
(function(){var s=document.createElement('style');s.id='css-blend';s.textContent="/* BLEND (58n-blend.js, part blend): the sound button with its dots, the sound boxes, big pictures and 96 px taps for Pre-K and K.\n   Only transform and opacity move; reduced motion and html.calm end them at once (20-base.css). */\n.bl{display:flex;flex-direction:column;align-items:center;gap:var(--s-2)}\n.bl-hear{display:inline-flex;align-items:center;gap:var(--s-3);min-width:168px;min-height:104px;padding:var(--s-2) var(--s-4);border-radius:var(--r-btn);\n  border:2px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer}\n.bl-hear .ico{width:44px;height:44px}\n.bl-dots,.bl-boxes{display:inline-flex;gap:var(--s-2);align-items:center}\n.bl-dot{display:block;width:22px;height:22px;border-radius:50%;background:var(--line);transition:transform .15s var(--ease),opacity .15s var(--ease);opacity:.7}\n.bl-dot.on{background:var(--brand);opacity:1;transform:scale(1.35)}\n.bl-box{display:block;width:30px;height:30px;border:3px solid var(--ink-2);border-radius:6px;background:var(--surface)}\n.bl-pic{display:inline-block;line-height:0}\n.bl-big{font-size:clamp(84px,20vh,150px)}\n.bl-row{opacity:0;transition:opacity .3s var(--ease)}\n.bl-row .bl-box{width:38px;height:38px;transition:transform .15s var(--ease)}\n.bl-row.go{opacity:1}\n.bl-row .bl-box.on{background:var(--brand);transform:scale(1.15)}\n.choices.bl-ch .choice.ch{min-width:96px;min-height:96px}\n.choices.bl-cc{grid-template-columns:repeat(3,minmax(0,1fr))}\n.choices.bl-cc .ch{padding:var(--s-2)}\n.choices.bl-cc .bl-boxes{flex-wrap:wrap;justify-content:center;gap:4px;max-width:100%}\n.choices.bl-cc .bl-box{width:20px;height:20px}\n@media (min-width:600px){.choices.bl-cc .bl-box{width:28px;height:28px}}\n.qs:has(.bl-t) .otiles .ot,.qs:has(.bl-t) .oslots .os{min-width:96px;min-height:96px;font-size:var(--fs-4)}\n.bl-g{pointer-events:none}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- BLEND: blending and segmenting speech sounds (phonemic awareness and decoding, Pre-K to 2nd grade; lazy part blend) ----------
   Owner approved building it 2026-12-08 (learning-research review), recording the sounds ("yes record the sounds") and the words
   ("yes words fine, vowel teams in 2nd is fine"): BLEND_W1 is on (42u-blendon.js). With it off the app never loads this part, and if it
   is loaded anyway (a test) nothing is added.
   With it on, the app loads the part once it has started (42u-blendon.js, on the page's load event) and blApply() at the end of
   this file adds the skill blend and five stops (each after the Play app's free sample of its world); an open reading map is drawn again.
   The sounds: EN_BLEND (src/data/d-blend-audio.js, made by tools/blend-audio.js): one short clip per speech sound in the teacher voice,
   played on the app's recording player (esaPlay, 12-speech.js) so hush() stops them and they wait for the line being said. Where
   recordings cannot play, the tablet's voice says a stand-in (EN_BLEND.t, never shown).
   Three kinds of question (q.blm), all checkable offline and drawn from the round's seed (rnd()):
     b  blending: the sounds one by one (/sh/ /i/ /p/), a dot lights for each; tap the picture of the word (3 pictures)
     c  segmenting: see the picture, hear the word, pick how many sounds (2 to 5 boxes); after the answer the boxes light with the sounds
     t  segmenting: tap the letter tiles in sound order into the sound boxes (one extra tile); a tile says its sound when tapped
   Levels (the words decode at the stop's stage of tools/decode.js; tools/test.js "BLEND" checks each one):
     1 Pre-K (ABC Beach)          b only, 2 or 3 sounds, pictures only              stage cvc
     2 K (Letter Meadow)          b, c, t: short vowel words (CVC)                  stage cvc
     3 1st (Candy Canyon)         b, c, t: sh ch th ck ng                            stage digraph
     4 1st (Ocean Reef)           b, c: silent e (long vowels)                       stage silente
     5 2nd (Word Workshop)        b, c, t: vowel teams and bossy r                   stage team2 (the map teaches vowel teams in 2nd grade)
   A word is used only when every one of its sounds has a verified clip (EN_BLEND.f) and it has a picture (ART or BLART below). */
let BLF = 0; // 1 once blApply has added the stops

// ---- the words: word | its spelling split by sound | its sounds (clip ids of EN_BLEND) ----
const BL_D = {
  1: 'egg|e.gg|e g,cat|c.a.t|k a t,dog|d.o.g|d o g,sun|s.u.n|s u n,hat|h.a.t|h a t,pig|p.i.g|p i g,bed|b.e.d|b e d,bus|b.u.s|b u s,cup|c.u.p|k u p,bug|b.u.g|b u g,hen|h.e.n|h e n,map|m.a.p|m a p,bat|b.a.t|b a t,pen|p.e.n|p e n,web|w.e.b|w e b,tub|t.u.b|t u b,cap|c.a.p|k a p',
  3: 'ship|sh.i.p|sh i p,fish|f.i.sh|f i sh,dish|d.i.sh|d i sh,shell|sh.e.ll|sh e l,chick|ch.i.ck|ch i k,duck|d.u.ck|d u k,sock|s.o.ck|s o k,moth|m.o.th|m o th,swing|s.w.i.ng|s w i ng,chest|ch.e.s.t|ch e s t',
  4: 'cake|c.a.k.e|k ae k,kite|k.i.t.e|k ie t,bone|b.o.n.e|b oe n,nose|n.o.s.e|n oe z,bike|b.i.k.e|b ie k,whale|wh.a.l.e|w ae l,plane|p.l.a.n.e|p l ae n,cone|c.o.n.e|k oe n',
  5: 'boat|b.oa.t|b oe t,coat|c.oa.t|k oe t,moon|m.oo.n|m oo n,spoon|s.p.oo.n|s p oo n,book|b.oo.k|b uu k,foot|f.oo.t|f uu t,car|c.ar|k ar,star|s.t.ar|s t ar,shirt|sh.ir.t|sh er t,horn|h.or.n|h or n,cow|c.ow|k ow,owl|ow.l|ow l,mouth|m.ou.th|m ow th,bee|b.ee|b ee,sheep|sh.ee.p|sh ee p,feet|f.ee.t|f ee t,leaf|l.ea.f|l ee f,seed|s.ee.d|s ee d,mail|m.ai.l|m ae l,soil|s.oi.l|s oi l',
};
BL_D[2] = BL_D[1];
// the stage of tools/decode.js each level's words must decode at, and the kinds of question it asks
const BL_LV = {1: ['cvc', 'b'], 2: ['cvc', 'bct'], 3: ['digraph', 'bct'], 4: ['silente', 'bc'], 5: ['team2', 'bct']};
const blParse = s => s.split(',').map(r => { const [w, g, p] = r.split('|'); return {w, g: g.split('.'), p: p.split(' ')}; });
const BL_W = {};
for (const k in BL_D) BL_W[k] = blParse(BL_D[k]);

// ---- new pictures (64 grid, the roles of 21-art.css only, as ART): words the app had no drawing of ----
const BLART = {
  moth: '<ellipse cx="32" cy="58" rx="20" ry="2.5" fill="var(--a-k)" opacity=".12"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="2" d="M30 18Q26 9 20 7M34 18Q38 9 44 7"/>' +
    '<path fill="var(--a-t2)" d="M30 26Q20 12 8 16Q2 24 10 34Q18 40 30 34Z"/><path fill="var(--a-t2)" d="M34 26Q44 12 56 16Q62 24 54 34Q46 40 34 34Z"/>' +
    '<path fill="var(--a-t)" d="M29 27Q20 16 11 18Q6 24 12 31Q19 36 29 32Z"/><path fill="var(--a-t)" d="M35 27Q44 16 53 18Q58 24 52 31Q45 36 35 32Z"/>' +
    '<path fill="var(--a-t3)" d="M30 34Q20 36 16 44Q18 52 26 50Q30 46 31 38Z"/><path fill="var(--a-t3)" d="M34 34Q44 36 48 44Q46 52 38 50Q34 46 33 38Z"/>' +
    '<circle cx="18" cy="24" r="3.4" fill="var(--a-n2)"/><circle cx="46" cy="24" r="3.4" fill="var(--a-n2)"/>' +
    '<ellipse cx="32" cy="33" rx="4.6" ry="15" fill="var(--a-n2)"/><ellipse cx="31" cy="29" rx="2.4" ry="8" fill="var(--a-n)"/>' +
    '<circle cx="30" cy="20" r="1.3" fill="var(--a-k)"/><circle cx="34" cy="20" r="1.3" fill="var(--a-k)"/>',
  swing: '<ellipse cx="32" cy="60" rx="26" ry="2.5" fill="var(--a-k)" opacity=".12"/>' +
    '<path fill="none" stroke="var(--a-r2)" stroke-width="5" d="M8 60L16 6M56 60L48 6"/><path fill="none" stroke="var(--a-r)" stroke-width="5" d="M6 8H58"/>' +
    '<path fill="none" stroke="var(--a-r1)" stroke-width="2" d="M8 6.5H56"/>' +
    '<path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M24 9L22 42M40 9L42 42"/>' +
    '<rect x="17" y="40" width="30" height="7" rx="3" fill="var(--a-n2)"/><rect x="17" y="40" width="30" height="3.5" rx="1.75" fill="var(--a-n)"/>',
  chest: '<ellipse cx="32" cy="57" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/>' +
    '<path fill="var(--a-n2)" d="M8 30H56V54Q56 56 54 56H10Q8 56 8 54Z"/><path fill="var(--a-n)" d="M8 30H56V36H8Z"/>' +
    '<path fill="var(--a-n)" d="M8 30Q8 12 32 12Q56 12 56 30Z"/><path fill="var(--a-n1)" d="M12 26Q14 16 30 15Q20 18 17 27Z"/>' +
    '<path fill="var(--a-y2)" d="M14 13H20V56H14ZM44 13H50V56H44Z"/><path fill="var(--a-y)" d="M14 13H17V56H14ZM44 13H47V56H44Z"/>' +
    '<path fill="var(--a-y2)" d="M8 29H56V33H8Z"/><rect x="27" y="29" width="10" height="12" rx="2" fill="var(--a-y)"/>' +
    '<circle cx="32" cy="34" r="1.8" fill="var(--a-n3)"/><path fill="var(--a-n3)" d="M31 34H33V38H31Z"/>',
  cone: '<ellipse cx="32" cy="58" rx="24" ry="3" fill="var(--a-k)" opacity=".12"/>' +
    '<path fill="var(--a-o2)" d="M10 50H54L56 56H8Z"/><path fill="var(--a-o)" d="M26 6H38L50 50H14Z"/><path fill="var(--a-o1)" d="M27 7H31L20 49H15Z"/>' +
    '<path fill="var(--a-w)" d="M22 22H42L44 30H20Z"/><path fill="var(--a-w)" d="M18 36H46L48 43H16Z"/>' +
    '<path fill="var(--a-w2)" d="M38 22H42L44 30H40ZM43 36H46L48 43H45Z"/><path fill="var(--a-o3)" d="M8 55H56V57H8Z"/>',
};
// a word's picture: the app's drawing (ART, 15-pics.js) or ours; named for screen readers (role img), never shown as text
const blHasPic = w => !!(typeof ART != 'undefined' && ART[w] || BLART[w]);
const blPic = (w, cls = '') => `<span class="bl-pic${cls ? ' ' + cls : ''}" role="img" aria-label="${esc(w)}">` +
  (typeof ART != 'undefined' && ART[w] ? picArt(w) : `<svg class="art" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true" focusable="false">${BLART[w] || ''}</svg>`) + '</span>';

// ---- the sounds ----
const blHas = id => typeof EN_BLEND != 'undefined' && !!EN_BLEND.f[id];
const blOk = () => typeof esaOk == 'function' && esaOk() && !ENA.off && cheerMode() != 'tts';
// one sound; q: wait for what is being said. Returns the player item (null: the tablet's voice says the stand-in)
function blSnd(id, btn, q) {
  if (!blHas(id)) return null;
  const E = EN_BLEND, f = E.f[id], t = E.t[id]; // t: the stand-in, said by the tablet voice only, never shown
  if (!blOk() || ESA.bad[f]) { say(t, btn, null, q); return null; }
  if (!q && cheerBusy()) { q = 1; ESA.q = []; }
  if (!q) hush();
  const it = {a: [[f, 0]], i: 0, t, ts: [t], btn, tch: 1, m: E};
  if (q && speakBusy()) ESA.q.push(it); else esaPlay(it);
  return it;
}
// a word's sounds one by one (queued after what is being said unless now); the dots (or boxes) of sel light as each one plays
const BLP = {t: 0};
function blPlay(q, now, sel) {
  if (!q || !q.bl) return;
  if (now) hush();
  const its = q.bl.map((id, i) => blSnd(id, null, i || !now ? 1 : 0)), g = typeof G != 'undefined' ? G : null;
  clearInterval(BLP.t);
  if (!its.some(Boolean) || typeof document == 'undefined') return;
  const els = () => [...document.querySelectorAll(sel || '#prompt .bl-dot')];
  BLP.t = setInterval(() => {
    const k = its.indexOf(ESA.cur), live = k >= 0 || its.some(x => x && ESA.q.includes(x));
    els().forEach((e, i) => e.classList.toggle('on', i == k));
    if (!live || g !== (typeof G != 'undefined' ? G : null)) { clearInterval(BLP.t); els().forEach(e => e.classList.remove('on')); }
  }, 60);
}

// ---- the words a level may use: every sound recorded and verified, a picture, and (tools/test.js) decodable at its stage ----
const blWords = lv => (BL_W[lv] || []).filter(x => x.p.every(blHas) && blHasPic(x.w));
// distractors that differ in one or two sounds (the same first, last or vowel sound) when there are some, so blending decides it
function blNear(x, L, n) {
  const sc = y => (y.p[0] == x.p[0]) + (y.p[y.p.length - 1] == x.p[x.p.length - 1]) + (y.p.length == x.p.length);
  const o = shuffle(L.filter(y => y.w != x.w && y.p.join() != x.p.join()));
  o.sort((a, b) => sc(b) - sc(a));
  return shuffle(o.slice(0, n + 2)).slice(0, n);
}
const blDots = n => `<span class="bl-dots" aria-hidden="true">${'<i class="bl-dot"></i>'.repeat(n)}</span>`;
const blBoxes = (n, cls = '') => `<span class="bl-boxes${cls ? ' ' + cls : ''}" role="img" aria-label="${n}">${'<i class="bl-box"></i>'.repeat(n)}</span>`;
function blQ(lv) {
  lv = BL_LV[lv] ? lv : 1;
  const L = blWords(lv), modes = BL_LV[lv][1];
  if (L.length < 3) return genSound(1); // never: tools/test.js checks every level has its words
  const m = modes[Math.floor(rnd() * modes.length)], x = pick(L), B = BLW;
  const base = {bl: x.p, blm: m, blw: x.w, auto: 'must', label: 'blend ' + m + ': ' + x.w};
  if (m == 'b') {
    const ch = shuffle([x, ...blNear(x, L, 2)]);
    return Object.assign(base, {kind: 'choice', cls: 'pics bl-ch', ans: x.w, say: B.blend, after: B.word(x.w),
      html: `<div class="bl bl-b"><button type="button" class="bl-hear" aria-label="${esc(B.hear)}">${ico('speak')}${blDots(x.p.length)}</button></div>`,
      choices: ch.map(y => ({v: y.w, l: blPic(y.w), h: true, al: y.w})), hint: {k: 'say', s: B.bHint, w: B.bHint}});
  }
  if (m == 'c') {
    const n = x.p.length, lo = n - Math.floor(rnd() * Math.min(3, n)), opts = [lo, lo + 1, lo + 2]; // GIVE-03: the answer first, middle or last (was always the middle)
    return Object.assign(base, {kind: 'choice', cls: 'bl-ch bl-cc', ans: String(n), say: B.count(x.w), after: B.countAfter(x.w, n),
      html: `<div class="bl bl-c">${blPic(x.w, 'bl-big')}${blBoxes(n, 'bl-row')}</div>`,
      choices: opts.map(k => ({v: String(k), l: blBoxes(k), h: true, al: String(k)})), hint: {k: 'say', s: B.cHint, w: B.cHint}});
  }
  // t: the tiles; one extra tile whose sound is not in the word (never a second spelling of one of its sounds: c and k)
  const pool = [];
  for (const y of L) y.g.forEach((g, i) => { if (!x.p.includes(y.p[i]) && !x.g.includes(g) && !pool.some(z => z[0] == g)) pool.push([g, y.p[i]]); });
  const ex = pick(pool), items = shuffle([...x.g.map((g, i) => [g, x.p[i], 'g' + i]), [ex[0], ex[1], 'x']]);
  return Object.assign(base, {kind: 'order', ans: x.g.map((g, i) => 'g' + i), say: B.tiles(x.w), after: B.word(x.w),
    html: `<div class="bl bl-t">${blPic(x.w, 'bl-big')}</div>`,
    items: items.map(([g, id, v]) => ({v, l: `<span class="bl-g" data-blp="${id}">${esc(g)}</span>`, h: true})), hint: {k: 'say', s: B.tHint, w: B.tHint}});
}
// order's K.same compares the values in order; two tiles of one spelling (none in these words) would need it to compare spellings

// ---- the hooks (once; this part can be read again in tests) ----
if (typeof renderQ == 'function' && !renderQ.bl) {
  const r0 = renderQ;
  renderQ = function () {
    r0.apply(this, arguments);
    const g = typeof G != 'undefined' ? G : null, q = g && g.q;
    if (!q || q.blm != 'b') return;
    // the sounds follow the spoken prompt (said 400 ms after the screen is drawn, renderQ)
    setTimeout(() => { if (G === g && G.q === q && !G.lock && !G.dead) blPlay(q, 0); }, 700);
  };
  renderQ.bl = 1;
}
if (typeof document != 'undefined' && document.addEventListener && !BLP.on) {
  BLP.on = 1;
  document.addEventListener('click', e => {
    const t = e.target && e.target.closest ? e.target : null, q = typeof G != 'undefined' && G && G.q;
    if (!t || !q || !q.blm) return;
    if (t.closest('#prompt .bl-hear')) { blPlay(q, 1); return; }
    const tile = t.closest('.otiles .ot'), s = tile && tile.querySelector('.bl-g');
    if (s && !G.lock && !tile.classList.contains('used')) { blSnd(s.dataset.blp, null, 0); return; }
    const b = t.closest('.choices.bl-ch .ch');
    if (b && !G.lock) {
      const c = q.choices[+b.dataset.i], ok = c && String(c.v) === String(q.ans);
      // after the answer line, the sounds again: the boxes of a count question light one by one (right only); a blend miss hears them again
      if (ok && q.blm == 'c') { const r = document.querySelector('#prompt .bl-row'); if (r) r.classList.add('go'); }
      if (ok || q.blm == 'b') setTimeout(() => { if (G && G.q === q) blPlay(q, 0, q.blm == 'c' ? '#prompt .bl-row .bl-box' : null); }, 60);
    }
  }, true);
}

// ---- the skill and the stops (added by blApply only) ----
const BL_STOPS = [ // [world, the stop it goes after, level]: each after the Play app's free sample (the first 5 stops of a world)
  ['r_abc', 'syl1', 1], ['r_meadow', 'pic1', 2], ['r_candy', 'sound4', 3], ['r_reef', 'spell2', 4], ['r_workshop', 'vocab2', 5]];
const blPC = () => { try { const g = PCQ.find(x => x.id == 'phon'); if (!g.sk.split(' ').includes('blend')) g.sk += ' blend'; return 1; } catch (e) { return 0; } };
function blApply() {
  if (!BLEND_W1 || BLF) return false;
  BLF = 1;
  const g = typeof G != 'undefined' && G && G.path == 'read' && G.node >= 0 && NODES.read[G.node] ? nid(NODES.read[G.node]) : null;
  const W = PATHS.read.worlds, mw = typeof MAPW != 'undefined' && MAPW.read != null && W[MAPW.read] ? W[MAPW.read].id : null;
  // side (as tracing, 42-paths.js sideOpen): a blending stop never holds back the stop after it, so no saved stop locks again
  SK.blend = {t: BLW.skill, e: '', area: 'read', max: 5, side: true, noPlace: true, gen: lv => blQ(lv)};
  ICO_SK.blend = 'ear';
  // the report card strand and the Parent corner's dinner group (PCQ, part gate: now if it is in, else once it loads)
  const st = REP.STRANDS.find(x => x[0] == 'Letters and phonics');
  if (st && !st[1].split(' ').includes('blend')) st[1] += ' blend';
  if (!blPC()) { const pl = partLoad; partLoad = s => pl(s).then(r => (s == 'gate' && blPC(), r)); }
  for (const [wid, after, lv] of BL_STOPS) {
    const w = W.find(x => x.id == wid), i = w ? w.nodes.findIndex(n => n[0] + n[1] == after) : -1;
    if (w && i >= 0 && !w.nodes.some(n => n[0] == 'blend' && n[1] == lv)) w.nodes.splice(i + 1, 0, ['blend', lv, BLW.stops[lv - 1]]);
  }
  buildNodes('read');
  if (mw) MAPW.read = W.findIndex(w => w.id == mw);
  if (g) G.node = NODES.read.findIndex(n => nid(n) == g);
  return true;
}

// ---- the words (owner approved 2026-12-08; listed in the BLEND job's words.md) ----
const BLW = {
  skill: 'Sound Blending',
  stops: ['Put Sounds Together', 'Blend and Count Sounds', 'Blend Letter Teams', 'Blend Silent E', 'Blend Vowel Teams'],
  blend: 'Listen to the sounds. Which picture is it?',
  hear: 'Hear the sounds',
  count: w => `How many sounds are in ${w}?`,
  countAfter: (w, n) => `${w} has ${n} sounds.`,
  tiles: w => `Tap the sounds of ${w} in order.`,
  word: w => `${w}!`,
  bHint: 'Say the sounds faster and faster. What word do you hear?',
  cHint: 'Say the word very slowly. Count each sound you hear.',
  tHint: 'Say the word very slowly. Which sound do you hear first?',
};
// with the words on: add the stops as soon as the part is in, and draw an open reading map again (as mgApply, 58m-mgap.js)
if (BLEND_W1 && blApply() && typeof MAPP != 'undefined' && MAPP == 'read' && $('#map')) pathMap('read');
/* BLEND: the speech-sound clips (owner approved recording them 2026-12-08), audio/blend/; t: the tablet voice's stand-in (never shown). BUILT by tools/blend-audio.js: never edit by hand */
const EN_BLEND={dir:"audio/blend/",ext:".ogg",voice:"luna",f:{
p:"p-f119953fd4",t:"t-4efc69ad63",k:"k-4ac1031d09",ch:"ch-46cc5ffc14",th:"th-1ee6a2d02f",f:"f-bda38e8a73",s:"s-019fc612f5",sh:"sh-7a8dd87cb6",h:"h-0a9d8ce300",m:"m-ea49e2a8fb",n:"n-f30e5cc2ba",ng:"ng-3ff9b018a9",l:"l-b0cc45f6f3",r:"r-1ad81b23d9",v:"v-e3c0b4d867",z:"z-2ee4c2772a",dh:"dh-b1215a404f",b:"b-e42cc2e7dd",d:"d-7586f2d761",g:"g-53f32a5781",j:"j-5330b5d0ce",w:"w-68fb49d65f",y:"y-02e647f19c",a:"a-0390447491",e:"e-6f3c285ab3",i:"i-4cf7e278c4",o:"o-ef3550ec7a",u:"u-bb0bca1b92",oo:"oo-4f89f4f7fc",uu:"uu-473dcbb01b",ae:"ae-8aeb485323",ee:"ee-440cdc3b9a",ie:"ie-1d95862f46",oe:"oe-f6edbfc3d2",ue:"ue-f13bf53d55",ar:"ar-ebe9bc460b",or:"or-984bd1b73c",er:"er-81ff78169c",ow:"ow-57a67077d2",oi:"oi-d0ad767042"},
t:{p:"puh",t:"tuh",k:"kuh",ch:"chuh",th:"thh",f:"fff",s:"sss",sh:"shh",h:"hhh",m:"mmm",n:"nnn",ng:"ng",l:"lll",r:"rrr",v:"vvv",z:"zzz",dh:"thh",b:"buh",d:"duh",g:"guh",j:"juh",w:"wuh",y:"yuh",a:"aa",e:"eh",i:"ih",o:"ah",u:"uh",oo:"oo",uu:"uh",ae:"ay",ee:"ee",ie:"eye",oe:"oh",ue:"you",ar:"ar",or:"or",er:"er",ow:"ow",oi:"oy"}};
/* REC43, BUILT by node tools/en-audio.js --teach-start (never edit): the recorded lines of sound blending, in the part blend, added to EN_TEACH0. 4 lines. */
(function(L){try{Object.assign(EN_TEACH0.lines,L)}catch(e){}})({
"Listen to the sounds. Which picture is it?":"3d2c6a75d645",
"Say the sounds faster and faster. What word do you hear?":"cb95f3ce83bc",
"Say the word very slowly. Count each sound you hear.":"7144a94ecdc9",
"Say the word very slowly. Which sound do you hear first?":"dc0ed8559d7c"});

var BLEND_VER='v232'; // last line: the whole file ran (checked by dataReady() before the app starts)
