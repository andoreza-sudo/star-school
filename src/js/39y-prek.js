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
  let n = q;
  for (let t = 0; t < 8 && !pkOk(n); t++) n = pkGen(q) || n;
  if (n.kind == 'match' && n.sk == 'abc') n = pkMatch(n);
  if (n.kind == 'num' && pkOk(n)) n = pkNum(n);
  if (n !== q) {
    const keep = {review: q.review, lsx: q.lsx, ctx: q.ctx};
    for (const k of Object.keys(q)) delete q[k];
    Object.assign(q, n);
    for (const k in keep) if (keep[k] != null) q[k] = keep[k];
  }
  if (gr < 0) pkCap(q);
  q.pkx = 1;
  return q;
}
// after a screen is drawn: the classes, Undo's name on touch, the nudge. el: the round's .play or the lesson's #lsplay; again():
// say the question once more
function pkWire(el, gr, again) {
  if (!el) return;
  el.classList.add(gr < 0 ? 'pkm' : 'kkm');
  // a picture choice with no name gets its value's word when it is one ("circle"); a screen reader had nothing to read
  const q = typeof G != 'undefined' && G && G.q;
  if (q && q.choices && el.matches('.qs:not(.ls-play)')) el.querySelectorAll('.ch').forEach(b => { const c = q.choices[+b.dataset.i];
    if (c && !b.getAttribute('aria-label') && !b.textContent.trim() && /^[a-z][a-z ]+$/i.test(c.al || c.v)) b.setAttribute('aria-label', c.al || c.v); });
  for (const b of el.querySelectorAll('#undo,.mmb[data-d="-1"]')) pkSpeak(b);
  pkIdle(el, again);
}
// a button that says its own name when touched (local helper; to become UI.kid / UI.KID of 14-ui.js when the branches merge)
function pkSpeak(b) { b.addEventListener('pointerdown', () => { try { say(b.getAttribute('aria-label') || b.textContent.trim()); } catch (e) {} }); }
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
// a lesson item (52-lesson.js LS.show): a number typed on the keypad as a tap on one of 3 numerals; Pre-K: at most 3 choices
function pkItemQ(q, gr) {
  if (!q || q.pkx) return q;
  if (q.kind == 'num' && pkOk(q)) Object.assign(q, pkNum(q));
  if (gr < 0) pkCap(q);
  q.pkx = 1;
  return q;
}
