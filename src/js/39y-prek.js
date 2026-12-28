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
   Both:    a build on a model (make) is judged only when the child taps Done, a big check (#mcheck, 96 px, 39x-prek.css; R4-A, owner
            decision 2026-12-16, round-3 fix 3: it was judged on a timer, pkDue, and a child who paused was marked wrong); the ten
            frame's cells take the taps (its +/- are hidden);
            a tap on a ten frame says how many counters are in it now (pkCount); a Next is replaced by going on after the line (52-lesson.js). A big Hear it again button. After PKX.NUDGE ms
            with no tap the question is said once more (pkIdle; only where it would be said on its own); a build left that long
            without Done: PKX.DONE once instead (R4-A). Undo says its name on touch.
   Lessons (owner decision 2026-12-28, "Start both fixes"; in 52-lesson.js, which has no room for this note): a Pre-K lesson whose
            Explore builds on a model (LS.pkTry: Count to 5, Hear a Number, Which Has More, ...) opens with the child's own try, as K's
            does, so Name it's "You put in 3." is what the child did. Where Explore is a sort (skipped) or the child has not done it
            (st.did), or put in as many blue as orange (pk_more1), Name it leaves out its "You put / made / sorted / had" line.
   Styles: src/css/39x-prek.css (.pkm Pre-K, .kkm K, on the round's .play and the lesson's #lsplay). */
// PLAY-1 (owner decision 2026-12-15: play-test round 1): IDLE 2500 -> 5000 (a 4-year-old counts slowly and looks up); the nudge waits for
// QUIET ms with nothing said too (it came 0.5 s after a long line ended)
// R2-A (owner decision pending: round-2 regression fix; play-test round 2: a right build sat in 5 s of silence, a check came at 2 of 13
// counters): IDLE 5000 is replaced by SOON 2500 / LATE 8000 quiet ms (pkDue), counted from the last tap or the last line said
// R4-A (owner decision 2026-12-16, round-3 fix 3): no timer judges a build (SOON and LATE are gone); DONE, said once a screen when a
// build has been left PKX.NUDGE ms without Done (new line: WORDING-r4A.md)
const PKX = {N: [5, 6], DONE: 'All done? Tap the check!', NUDGE: 8000, QUIET: 4000, BAD: /^(sort|mark|line|order|multi|spell|match|num)$/, n: 0, el: null, go: null};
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
// a whole number typed on the keypad as a tap on one of 3 numerals: the answer and two near it. R6-A2 (owner decision 2026-12-19,
// round-5 fix 3): the answer is the smallest, the middle or the biggest of the three, as often each (it was always the middle: n-1, n,
// n+1); the others are 1 or 2 away, never under 0
function pkNum(q) {
  const a = +q.ans, lo = shuffle([a - 1, a - 2].filter(x => x >= 0)), k = Math.floor(Math.random() * (Math.min(2, lo.length) + 1)),
    ch = shuffle([a].concat(lo.slice(0, k), shuffle([a + 1, a + 2]).slice(0, 2 - k)));
  return Object.assign({}, q, {kind: 'choice', k0: 'num', cls: 'syms', ans: String(a), choices: ch.map(x => ({l: String(x), v: String(x)}))});
}
// Pre-K: at most 3 choices (the answer and two others, in their order) and at most 3 tiles for a one-letter build. R6-A2/A4 (owner
// decision 2026-12-19, round-5 fixes 3 and 8): the two others at random (the first two put the answer last half the time), and a list
// the question's words name ("...the robot or the kite?") loses the name of the one left out (pkSayCut), so it names only what shows
function pkCap(q) {
  if (q.kind == 'choice' && q.choices.length > 3) {
    const a = q.choices, i = a.findIndex(c => String(c.v) === String(q.ans)), o = shuffle(a.map((c, k) => k).filter(k => k !== i)).slice(0, 2);
    q.choices = a.filter((c, k) => k === i || o.includes(k));
    q.say = pkSayCut(q.say, a, q.choices);
    q.cls = String(q.cls || '').replace(/\bpk[4-9]\b/, 'pk3').replace(/\s*\bsym4\b/, '');
  }
  if (q.kind == 'build' && q.tiles.length > 3 && q.word.length < 3) {
    const need = [...q.word], keep = [];
    for (const t of q.tiles) { const i = need.indexOf(t); if (i >= 0) { need.splice(i, 1); keep.push(t); } else if (keep.length < 3 - need.length) keep.push(t); }
    q.tiles = keep;
  }
  return q;
}
// the names of a choice: its picture's hidden name, its words, its value when it is a word (as lsNames, 52f-wording.js)
const pkNames = c => { const l = String(c.l), a = (l.match(/class="a11y-h">([^<]*)</) || [])[1], t = l.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').trim();
  return [a, t, /\p{L}/u.test(String(c.v)) ? String(c.v) : ''].filter(Boolean); };
// t names every choice of all, in order ("The teddy bear, the chick, the robot or the kite?"): the same words naming only those kept, with
// the list's own joins (", " then " or "): "The teddy bear, the chick or the robot?". Else t as it is
function pkSayCut(t, all, keep) {
  if (typeof t != 'string') return t;
  const P = [];
  let at = 0;
  for (const c of all) {
    let b = null;
    for (const x of pkNames(c)) { const m = new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u').exec(t.slice(at)); if (m) { const p = at + m.index + m[1].length; if (!b || p < b[0]) b = [p, p + x.length]; } }
    if (!b) return t;
    P.push(b);
    at = b[1];
  }
  const sep = P.slice(1).map((b, k) => t.slice(P[k][1], b[0])), ks = keep.map(c => all.indexOf(c));
  if (ks.includes(-1)) return t;
  return t.slice(0, P[0][0]) + ks.map((k, j) => (j ? sep[j == ks.length - 1 ? sep.length - 1 : j - 1] : '') + t.slice(P[k][0], P[k][1])).join('') + t.slice(P[P.length - 1][1]);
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
  // R4-A: the big check is named Done (its word is hidden: a picture of a check, 39x-prek.css)
  const ck = el.querySelector('#mcheck');
  if (ck) ck.setAttribute('aria-label', 'Done');
  pkIdle(el, again);
}
// the nudge: PKX.NUDGE ms with no tap on this screen, the question once more (not while something is being said, or Go Home? is open)
function pkIdle(el, again) {
  clearTimeout(PKX.n);
  PKX.el = again ? el : null;
  PKX.go = again;
  PKX.dn = 0;
  PKX.s = PKX.q = Date.now();
  if (again) PKX.n = setTimeout(pkNudge, 500);
}
// polled every 500 ms: PKX.s the screen or last tap, PKX.q the last time something was being said
function pkNudge() {
  const el = PKX.el, now = Date.now();
  if (!el || !el.isConnected) return (PKX.el = null);
  try { if (speakBusy() || typeof NAV != 'undefined' && NAV.held) PKX.q = now; } catch (e) {}
  if (now - PKX.s < PKX.NUDGE || now - PKX.q < PKX.QUIET) { PKX.n = setTimeout(pkNudge, 500); return; }
  PKX.el = null;
  PKX.go();
}
if (typeof document != 'undefined' && document.addEventListener) document.addEventListener('pointerdown', () => { if (PKX.el && PKX.el.isConnected) PKX.s = Date.now(); }, true);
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
    if (innerWidth <= 480) fit(); // R9-C (v236 review fix 11): a phone's card measured again: pkWire just made its buttons bigger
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
  // CARDS360: a picture that is only a character (an emoji with no drawing yet) in a card that still scrolls (a phone, the hint open):
  // wrapped in a span (.pkbw) so the buttons can go beside it too; a card that fits is left as it was (1024x600 unchanged)
  if (t && !p.firstElementChild && p.textContent.trim() && qa.scrollHeight - qa.clientHeight > 1) {
    const w = document.createElement('span'); w.className = 'pkbw'; w.append(...p.childNodes); p.append(w);
  }
  if (!t || !p.firstElementChild || p.firstElementChild === t) return false;
  const was = t.parentNode === p, f = document.activeElement;
  const put = side => { if (side) p.append(t); else pr.after(t); p.classList.toggle('pkbeside', side); fit0(); };
  const m = () => [Math.max(0, qa.scrollHeight - qa.clientHeight - 1), p.firstElementChild.getBoundingClientRect().height, parseFloat(pr.style.getPropertyValue('--k') || 1)];
  if (was) put(false);
  const [o0, h0, k0] = m();
  let side = false;
  if (o0 || parseFloat(pr.style.getPropertyValue('--k') || 1) < 1) {
    put(true);
    const [o1, h1, k1] = m();
    side = o1 < o0 || !o1 && !o0 && (h1 > h0 + 2 || k1 > k0 + .01); // R6-A5: the hint now shrinks to fit (hintFit), so a bigger question counts too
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
// APPGAPS (owner decision 2026-12-09): a Pre-K/K card that still scrolls with its wide answers one to a row (the picture-word reading
// items with the hint open on a phone: four 96 px answers left a 196 px card) puts them two to a row (.pk2, 39x-prek.css: still 96 px)
// when every answer's words fit at 18 px (fitCh shrinks none) and the card scrolls less; else one to a row as before. On every fit().
function pkTwo() {
  const qa = document.querySelector('.qs:is(.pkm,.kkm):not(.ls-play) .qarea'), c = qa && document.querySelector('.qs:is(.pkm,.kkm):not(.ls-play) .choices.wide');
  if (!c) return false;
  const o = () => Math.max(0, qa.scrollHeight - qa.clientHeight - 1), put = on => { c.classList.toggle('pk2', on); fit0(); };
  put(false);
  const o0 = o();
  if (!o0 || getComputedStyle(c).gridTemplateColumns.split(' ').length > 1) return false;
  put(true);
  const ok = o() < o0 && [...c.querySelectorAll('.choice.ch')].every(b => !b.style.fontSize && parseFloat(getComputedStyle(b).fontSize) >= 18 && b.scrollWidth <= b.clientWidth + 1);
  if (!ok) put(false);
  return ok;
}
if (typeof fit == 'function' && !fit.pk2) {
  const f1 = fit;
  fit = function () { pkTwo(); f1.apply(this, arguments); };
  fit.pk2 = 1;
}
// CARDS360: a Pre-K/K card with picture answers (.bpics: a drawing and its word) that still scrolls after everything above (a 360x740
// phone, the hint open: 128 px answers) draws the answers' pictures smaller (.pksm, --pkf, 39x-prek.css), 6 px at a time down to 44 px
// (the size 42-question.css allows at least), until the card fits; the answers stay 96 px or more, their word 18 px. A card that fits
// is left as it was (1024x600, 380x780 and 1st grade up unchanged). On every fit(), after pkBeside.
function pkPicFit() {
  const qa = document.querySelector('.qs:is(.pkm,.kkm):not(.ls-play) .qarea'), c = qa && document.querySelector('.qs:is(.pkm,.kkm):not(.ls-play) .choices.pics.bpics');
  if (!c) return false;
  const o = () => qa.scrollHeight - qa.clientHeight > 1, re = () => { fit0(); pkBeside(); };
  let ch = !!c.style.getPropertyValue('--pkf');
  if (ch) { c.classList.remove('pksm'); c.style.removeProperty('--pkf'); re(); }
  if (!o()) return ch;
  const b = c.querySelector('.choice.ch'), f0 = b ? parseFloat(getComputedStyle(b).fontSize) : 0;
  for (let f = f0 - 6; f >= 44; f -= 6) {
    c.classList.add('pksm'); c.style.setProperty('--pkf', f + 'px'); re(); ch = true;
    if (!o()) break;
  }
  return ch;
}
if (typeof fit == 'function' && !fit.pkp) {
  const f2 = fit;
  fit = function () { f2.apply(this, arguments); if (pkPicFit() && typeof qpFit == 'function') qpFit(); };
  fit.pkp = 1;
}
// the counters in a ten frame now (the fixed ones too), or null for another model
const pkCount = (q, s) => q.model == 'frame' ? (q.m.fixed || 0) + s[0] : q.model == 'frame2' ? s[0] + s[1] : null;
if (typeof KIND != 'undefined' && KIND.make && !KIND.make.pk) {
  const d0 = KIND.make.draw;
  KIND.make.draw = function (q, st) {
    d0.apply(this, arguments);
    const b = typeof document != 'undefined' && document.querySelector && document.querySelector('.pkm #mcheck,.kkm #mcheck');
    PKX.mq = q; PKX.ms = st;
    if (!b || !st || !st.mmMoved) { PKX.c = null; return; }
    // a tap changed the build (draw with mmMoved is the child's act, 49b-kinds2.js): a ten frame says its count (R2-A: was "Put one in")
    const n = pkCount(q, st.mm);
    if (n != null && n !== PKX.c && UI.kidOn()) say(String(n));
    PKX.c = n;
    // R4-A: nothing is judged until Done is tapped. A build left PKX.NUDGE ms (and PKX.QUIET ms with nothing said) without Done: the
    // nudge (pkNudge) says PKX.DONE once on this screen, in place of the question once more. R6-A7 (owner decision 2026-12-19, decision C,
    // option 1): only once the build has as many pieces as the task asks for (pkEnough; right or not), and so still when it says it
    const el = b.closest('.pkm,.kkm');
    if (el && !PKX.dn && pkEnough(q, st.mm)) {
      clearTimeout(PKX.n);
      PKX.el = el;
      PKX.go = () => { if (b.isConnected && !b.disabled && !st.lock && pkEnough(q, st.mm) && UI.kidOn()) { PKX.dn = 1; say(PKX.DONE); } };
      PKX.s = PKX.q = Date.now();
      PKX.n = setTimeout(pkNudge, 500);
    }
  };
  KIND.make.pk = 1;
}
// R6-A7: as many pieces as the task asks for: the build's pieces (its counts: counters, rods and cubes, coins, parts shaded) at least
// those of the answer; a take-away (m.from) the other way round. A model whose state is no count (a clock) always has enough
function pkEnough(q, s) {
  const M = typeof K2MM != 'undefined' && K2MM[q.model], n = a => (Array.isArray(a) && a.length && a.every(x => typeof x == 'number') ? a.reduce((x, y) => x + y, 0) : null);
  let t = null;
  try { t = M && /^(frame2?|b10|coins|parts|groups|b10r)$/.test(q.model) ? n(M.ans(q)) : null; } catch (e) {}
  const v = n(s);
  return t == null || v == null || (q.m && q.m.from ? v <= t : v >= t);
}
// R6-A7: a tap on the grey Done check with nothing in the build (it did nothing) says the kinds' own line for too few
if (typeof document != 'undefined' && document.addEventListener) document.addEventListener('pointerdown', e => {
  const b = e.target && e.target.closest && e.target.closest('.pkm #mcheck,.kkm #mcheck'), s = PKX.ms;
  if (!b || !b.disabled || !s || !Array.isArray(s.mm) || s.lock || !PKX.mq || PKX.mq.m && PKX.mq.m.from || s.mm.some(x => x !== 0) || !UI.kidOn()) return;
  if (Date.now() - (PKX.gt || 0) > 2500) { PKX.gt = Date.now(); setTimeout(() => say('Not enough yet. Put in some more.'), 0); } // after the tap's own hush (52-lesson.js)
}, true);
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
  if (small && UI.kidOn()) w.querySelectorAll('.mmc .mmb:not([data-d="1"])').forEach(b => { b.dataset.kid = b.getAttribute('aria-label'); }); // R2-A: Put one in says the count (pkCount)
}
if (typeof KIND != 'undefined' && KIND.make && !KIND.make.pkf) {
  // play-test 1: "Tap the ten frame": squares too small to aim at (.mm-notap), so a tap anywhere on the frame is the + button (the keys' way)
  if (typeof document != 'undefined' && document.addEventListener) document.addEventListener('click', e => {
    const v = e.target.closest && e.target.closest('.mm-frame .mmv.mm-notap,.mm-frame2 .mmv.mm-notap'), b = v && v.parentNode.querySelector('.mmc .mmb[data-d="1"]');
    if (b) b.click();
  });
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
