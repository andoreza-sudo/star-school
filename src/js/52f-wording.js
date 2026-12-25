/* ---------- owner decision 2026-12-15: round-2 wording (play-test rounds 1 and 2) ----------
   The lines the owner approved on 2026-12-15, word for word (WORDING-voice.md 1 and 2, WORDING-content.md draft 1). They are in teach12,
   the part every lesson loads right after teach (lsParts, 42b-lstop.js), because teach is at its 150 KB line. Until this part is in,
   each hook falls back to the line it had before (52-lesson.js).
     again   Show's one retry (LS.rtItem): the missed item asked again opens with it, in place of "show me" (showMe)
     hintGo  a lesson retry with no picture, older tones only (LS.answer): a pointer to the hint on the screen, said only when the item
             has a hint (shown with the retry); the little one has none: it always says its help line, as before
     notYet  the end card of a lesson not passed (LS.end), its title and first line, in place of "Great learning today!", while its
             next stop is still shut (LS.record's next); with the next stop open (a stop passed before) it stays "Great learning today!"
   The little one's "again" and "notYet" are recorded in the teacher voice (node tools/en-audio.js --teach, owner approval 2026-12-15);
   the older ages' new sentences are the tablet's voice (NO_REC in tools/en-audio.js); a sentence they share with the little one's
   lines ("Let's try that part again.", "Try again.") plays its recording, as every recorded sentence does (REC-ALL). */
Object.assign(LS_TONE.little, {again: "Let's try that part again. Show me!", hintGo: ''});
Object.assign(LS_TONE.kid, {again: "Let's try that part again. You've got this.", hintGo: 'Look at the hint. Try again.'});
Object.assign(LS_TONE.teen, {again: 'One more go at that part.', hintGo: 'Read the hint, then try again.'});
Object.assign(LS_TONE2.little, {notYet: "Good try! Let's learn it once more to open the next stop."});
Object.assign(LS_TONE2.kid, {notYet: 'Good try. One more run opens the next stop.'});
Object.assign(LS_TONE2.teen, {notYet: 'Close. Run it once more to unlock the next stop.'});

/* R4-A (owner decision 2026-12-16, round-3 fix 2): Show's retry (Pre-K: Your turn) asks the very item missed (m, LS.answer), so "Let's
   try that part again" is true: the same numbers, picture and choices; a choice list is shuffled into a new order, except symbols
   (< = >) and a question whose words name all its choices in their order (lsSaysAll). Two answers to tap (twoWay, 50-round.js) would leave only the other
   one, so that miss gets another item of the same kind and sign (+, −, ×, ÷: never another operation), opened with T.showMe, as it
   is not the same item. A retry left part way and resumed has no missed item (it is not in the save): a fresh one, as before.
   round-3 fix 6: a lesson not passed ends with byeNo ("You can do it!", the app's own line) in place of bye (LS.end). */
Object.assign(LS_TONE2.little, {byeNo: 'You can do it!'});
Object.assign(LS_TONE2.kid, {byeNo: 'You can do it!'});
Object.assign(LS_TONE2.teen, {byeNo: 'You can do it!'});
const lsRt0 = LS.rtItem;
// the question's words name every choice, in their order ("«el vaca», «la vaca» ... or «el cerdo»?"): their order stays.
// R5-D2 (owner decision 2026-12-18, round-4 fix D2): a choice is named by its words, its picture's hidden name or its value (a picture's
// label is a drawing: First Sounds' "web, bus, leaf or cow?" was shuffled and then read in the old order), in the question (q.say) or in
// its told sentences and question together (Discover's reasons, each a sentence of q.tell)
const lsNames = c => { const l = String(c.l), a = (l.match(/class="a11y-h">([^<]*)</) || [])[1], t = l.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '').trim();
  return [a, t, /\p{L}/u.test(String(c.v)) ? String(c.v) : ''].filter(Boolean); };
const lsSaysAll = q => [String(q.say || ''), (q.tell || []).concat(q.say || '').join(' ')].some(t => {
  let at = 0;
  return q.choices.every(c => { let b = -1;
    for (const x of lsNames(c)) { const m = new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u').exec(t.slice(at)); if (m) { const p = at + m.index + m[1].length; if (b < 0 || p < b) b = p; } }
    return b >= 0 && (at = b + 1); });
});
// a question's sign: its kind and the operation signs in its words
const lsSig = q => q.kind + [...new Set(String(q.html).replace(/<[^>]*>/g, '').match(/[+−×÷]/g) || [])].sort().join('');
LS.rtItem = (st, m) => {
  if (!m || !m.q) { let t = lsRt0(st); for (let k = 0; k < 40 && LS.dup(st, t.q); k++) t = lsRt0(st); return t; } // R6-A3: never an item seen
  const T = lsTone(), q = m.q, L = st.L;
  if (typeof twoWay == 'function' && twoWay(q)) {
    for (let k = 0; k < 30; k++) {
      const n = L.showQ ? L.showQ(st.r) : L.q(L.test, st.r);
      if (n.label !== q.label && lsSig(n) == lsSig(q) && twoWay(n) && !LS.dup(st, n)) return {m: 'ask', one: 1, rt: 1, q: n, lines: [T.showMe]};
    }
  }
  const c = Object.assign({}, q), ch = q.choices;
  if (q.kind == 'choice' && ch && ch.length > 2 && !/\bsyms\b/.test(q.cls || '') && !lsSaysAll(q))
    for (let k = 0; k < 8 && (!k || c.choices.every((x, i) => x === ch[i])); k++) { const a = ch.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (st.r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } c.choices = a; }
  return {m: 'ask', one: 1, rt: 1, same: 1, q: c, lines: [T.again || T.showMe]};
};
/* R5-D9 (owner decision 2026-12-18, round-4 fix 1, option A): the first miss on a Show item (Pre-K: Your turn) re-asks that very item at
   once (same: LS.rtItem above), with no answer shown or said before it: no line but the retry's own ("Let's try that part again. Show
   me!"). The retry missed too: then its answer and why, as a miss did before (LS.answer, 52-lesson.js: it.rt), and on; never a third
   time. Two answers to tap (another item, not same) still show the answer first. LS.submit hands such a miss (res.re) to LS.reask.
   R5-D1 (round-4 fix D1): the retry takes Check and the keys at once (no LS.GRACE: no answer was shown), a tap on its keys stops its
   line, and digits tapped on the missed item's keys while the screen changes (LS.RE ms) are kept in the retry's box (LS.carry). */
// a wrapped engine function reads as the engine's own source and then the wrapper's (tools/test.js reads the engine's source)
const lsWrap = (f0, f) => Object.assign(f, {toString: () => Function.prototype.toString.call(f0) + '\n' + Function.prototype.toString.call(f)});
const lsAns0 = LS.answer;
LS.answer = (st, v) => {
  const it = LS.cur(st), r = lsAns0(st, v), n = st.items && st.items[st.i + 1];
  return r && !r.ok && r.act == 'reveal' && it && it.one && !it.rt && n && n.rt && n.same ? {ok: false, act: 'next', re: 1, lines: []} : r;
};
lsWrap(lsAns0, LS.answer);
LS.RE = 300; // R8-A C23 (owner 2026-12-22): was 700: the retry and its line come sooner after a miss
LS.carry = '';
LS.reask = (res, el) => {
  const me = LS.st, it = me && LS.cur(me), inp = $('#lsinp');
  if (el) el.classList.add('wrong');
  SFX.pop(1);
  LS.mood('oops', 'sad');
  LS.carry = '';
  if (inp && it && it.q.kind == 'num') inp.addEventListener('pointerdown', e => { const k = e.target.closest && e.target.closest('.k[data-k]');
    if (LS.st === me && k && /^\d$/.test(k.dataset.k) && LS.carry.length < (it.q.max || 4)) LS.carry += k.dataset.k; }, true);
  const on = () => { if (LS.st !== me || !$('#lsplay')) return; if (NAV.held) return setTimeout(on, 400); LS.next(me); LS.show(); };
  setTimeout(on, LS.RE);
};
const lsShow0 = LS.show;
LS.show = function () {
  const c = LS.carry;
  LS.carry = '';
  const r = lsShow0.apply(this, arguments), st = LS.st, it = st && LS.cur(st), u = LS.u, i = $('#lsinp');
  if (c && it && it.rt && it.same && it.q.kind == 'num' && u && !u.lock) { u.typed = c; KIND.num.draw(it.q, u, numSeps(it.q)); if (i) i.dispatchEvent(new Event('pointerdown')); }
  return r;
};
lsWrap(lsShow0, LS.show);
/* R5-D5 (owner decision 2026-12-18, round-4 fix D5): a two-part item (q.two: its first part, as Unlike Denominators' "First, shade ...")
   always gets its second part next, of the same problem ("Both bars are cut the same now. Type the total."): in Together after a miss
   too (a miss dropped to a new first part) and past Together's 3 items; the last build (win) after Show gets it as a second item */
const lsTog1 = LS.togItem;
LS.togItem = (st, lines) => {
  const p = !lines && st.items && st.items[st.i];
  if (!(p && p.tog && p.q && p.q.two)) return lsTog1(st, lines);
  st.last = 0; // the next stage, 1: the second part
  st.drop = false;
  const k0 = knowTie;
  knowTie = () => null; // no probe question in its place
  try { return lsTog1(st, lines); } finally { knowTie = k0; }
};
lsWrap(lsTog1, LS.togItem);
// R8-A C27 (owner 2026-12-22): a Together item is never the problem just asked (9 + 9, then 9 + 9): drawn again, up to 20 times
const lsTog2 = LS.togItem;
LS.togItem = (st, lines) => {
  const p = !lines && st.items && st.items[st.i], o = p && p.tog && !st.L.togQ && p.q && !p.q.two && p.q, l = st.last, d = st.drop;
  let it = lsTog2(st, lines);
  for (let n = 0; o && it.q && n < 20 && (it.q.label == o.label || lsCardN(it.q).length && lsSame(it.q, o)); n++) { st.last = l; st.drop = d; it = lsTog2(st, lines); }
  return it;
};
lsWrap(lsTog2, LS.togItem);
const lsNext1 = LS.next;
LS.next = st => {
  const it = !st.done && LSB[st.b] == 'tog' && st.i == st.items.length - 1 && st.items[st.i];
  if (it && it.tog && it.q && it.q.two) { st.items.push(LS.togItem(st)); st.i++; return st; }
  return lsNext1(st);
};
lsWrap(lsNext1, LS.next);
const lsBeat1 = LS.beat;
LS.beat = function (st) {
  const r = lsBeat1.apply(this, arguments), w = !st.done && LSB[st.b] == 'win' && st.items.length == 1 && st.items[0];
  if (w && w.win && w.q && w.q.two) { const q = st.L.q(1, st.r); st.items.push({m: 'ask', help: 3, win: 1, q, lines: st.L.w ? lsW(st.L.w.beats.together, q.tl != null ? q.tl : q.st | 0, q.sl) : []}); }
  return r;
};
lsWrap(lsBeat1, LS.beat);
/* R6-A3 (owner decision 2026-12-19, round-5 fix 5): Show (and its retry of another item, and the test-out) never asks a problem the child
   has already had in this lesson: Together, Check me, Remember (Show re-asked 1/2 + 1/3 and "Round 28", passed from memory). Every item
   shown is kept (LS.cur below: st.sq); a new one-try item is the same problem as one of them (LS.dup) when that one's card starts with its
   card's numbers (a Check me card: the problem, then the fixed steps), or holds them all and not twice as many (pictures left out: 4/12
   shaded, then "4/12 in simplest form"), or, with no number on its card, when its answer is the
   same (a sight word, a picture). LS.beat's one() draws again, up to 40 times. Show's retry of the item missed (same) is meant to repeat.
   R6-A2 (round-5 fix 3): the answer's place in a choice list is even: a list of three or more is put in a new order when it first shows,
   unless its order means something: symbols or numerals in order (syms), or a list its words name in order (lsSaysAll). Its own random
   numbers (st.ev), so the lesson's items stay as its seed draws them. A retry (R4-A) has its own new order already. */
const lsCardN = q => String(q.html || '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>|&#?\w+;/g, ' ').match(/\d+(\.\d+)?/g) || [];
const lsSame = (q, t) => { const a = lsCardN(q), b = lsCardN(t), o = x => x.slice().sort().join();
  return a.length ? o(a) == o(b.slice(0, a.length)) || a.every(x => b.includes(x)) && b.length <= 2 * a.length : !b.length && q.ans != null && String(q.ans) === String(t.ans); };
// an item taken (not the same as one kept) is kept at once: Show draws its two items together, before either shows
LS.dup = (st, q) => { if (!q) return false; const s = st.sq || (st.sq = new Set()); if ([...s].some(t => t !== q && lsSame(q, t))) return true; s.add(q); return false; };
const lsCur0 = LS.cur;
LS.cur = st => {
  const it = lsCur0(st), q = it && it.q;
  if (!q) return it;
  (st.sq || (st.sq = new Set())).add(q);
  const c = q.choices;
  if (!q.ev && !it.rt && q.kind == 'choice' && c && c.length > 2 && !/\bsyms\b/.test(q.cls || '') && !lsSaysAll(q)) {
    const r = st.ev || (st.ev = mulberry32((st.seed ^ 0x5bd1e995) >>> 0)), a = c.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    q.choices = a;
  }
  q.ev = 1;
  return it;
};
lsWrap(lsCur0, LS.cur);
