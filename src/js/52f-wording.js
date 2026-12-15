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
// the question's words name every choice, in their order ("«el vaca», «la vaca» ... or «el cerdo»?"): their order stays
const lsSaysAll = q => {
  const t = String(q.say || ''), at = q.choices.map(x => t.search(new RegExp('(^|[^\\p{L}])' + String(x.l).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'u')));
  return at.every((v, i) => v >= 0 && (!i || v > at[i - 1]));
};
// a question's sign: its kind and the operation signs in its words
const lsSig = q => q.kind + [...new Set(String(q.html).replace(/<[^>]*>/g, '').match(/[+−×÷]/g) || [])].sort().join('');
LS.rtItem = (st, m) => {
  if (!m || !m.q) return lsRt0(st);
  const T = lsTone(), q = m.q, L = st.L;
  if (typeof twoWay == 'function' && twoWay(q)) {
    for (let k = 0; k < 30; k++) {
      const n = L.showQ ? L.showQ(st.r) : L.q(L.test, st.r);
      if (n.label !== q.label && lsSig(n) == lsSig(q) && twoWay(n)) return {m: 'ask', one: 1, rt: 1, q: n, lines: [T.showMe]};
    }
  }
  const c = Object.assign({}, q), ch = q.choices;
  if (q.kind == 'choice' && ch && ch.length > 2 && !/\bsyms\b/.test(q.cls || '') && !lsSaysAll(q))
    for (let k = 0; k < 8 && (!k || c.choices.every((x, i) => x === ch[i])); k++) { const a = ch.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (st.r() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } c.choices = a; }
  return {m: 'ask', one: 1, rt: 1, q: c, lines: [T.again || T.showMe]};
};
