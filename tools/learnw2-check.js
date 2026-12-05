// LEARN-2: the checker of the learning review phase 2 content (src/data/d-learnw2.js, src/js/39w-learnw2.js).
// Run: node tools/learnw2-check.js   (it runs the tools/test.js check "learning review phase 2 LEARN-W2", which calls check() below)
// check() runs INSIDE the app's code (tools/test.js evals every src file, then this function): LEARN_W2 is on (owner decision 2026-12-05),
// it adds the new content with lw2On() and returns {bad, note}. What it checks:
//   passages: every new passage passes compProblems for its grade on its own (5 fiction and 5 nonfiction per grade, words, sentence
//     lengths, reading level, the grade's question types, ev indexes that exist, detail and sequence answers in the evidence, quoted
//     vocabulary words in the evidence, the right answer not the longest choice in more than half), plus the grade checks of
//     tools/test.js P2-25 to P2-29 (3 wrong choices, no repeated choice, grade 4 theme / structure by kind, grade 6 evidence quotes
//     and a purpose or claim question), ids g<grade><f|n>06..10 in order, titles unique among all 100, appended after the 50, the
//     proof question (LEARN_W1) on each, rounds of 10, rebuilds, no banned word (magic, spells, evolution, deep time, scary words);
//   heart words: every word a sight word, boxes that spell it, one heart box with a regular box beside it, the spoken line;
//   Discover items: bank item rules, forms, the chart and the predict line, no banned word.
'use strict';
function check() {
  const BANNED = /\b(magic\w*|spells?|wizards?|witch\w*|wands?|potions?|enchant\w*|curse[sd]?|fairy|fairies|evolution|evolv\w*|millions? of years|billions?|prehistoric|dinosaurs?|fossils?|ghosts?|monsters?|haunt\w*|blood\w*|dead|death|die[sd]?|dying|kill\w*|weapons?|guns?|scary|terrif\w*|nightmares?|devil|demons?|hell)\b/i;
  const bad = [], note = [], b = m => { if (bad.length < 60 && !bad.includes(m)) bad.push(m); };
  const ban = (t, where) => { const m = BANNED.exec(String(t)); if (m) b(where + ': banned word "' + m[0] + '"'); };
  // 1. with the flag off: nothing is added, no heart step. Owner decision 2026-12-05 (round 2 words approved): LEARN_W2 is on, so the
  //    flag is off only for a moment here (as before the approval); tools/test.js reads the parts before the data, so lw2On has not run
  const n0 = COMP.length, ids0 = COMP.map(p => p.id).join(), pc0 = PASS.comp.length, pi0 = PASS.info.length;
  const bk0 = Object.fromEntries(['sci_life', 'sci_earth', 'sci_phys'].map(k => [k, BANK[k].length]));
  if (!LEARN_W2) b('LEARN_W2 should be on (owner decision 2026-12-05)');
  if (lw2On.done) b('lw2On ran before the data was in');
  LEARN_W2 = false;
  try {
    if (lw2On() !== false || COMP.length !== n0) b('lw2On added content with LEARN_W2 off');
    for (let lv = 1; lv <= 5; lv++) for (let s = 1; s <= 300; s++) if (/^heart /.test(genQ('sight', lv, s).label)) { b('a heart step with LEARN_W2 off'); break; }
  } finally { LEARN_W2 = true; }
  // 2. on: appended after the 50, nothing before them moves
  if (lw2On() !== true) b('lw2On did not add with LEARN_W2 on');
  if (lw2On() !== false) b('lw2On added twice');
  const NEW = COMP.slice(n0);
  if (COMP.slice(0, n0).map(p => p.id).join() !== ids0) b('the old passages moved');
  if (NEW.length !== LW2P.length) b('COMP got ' + NEW.length + ' of ' + LW2P.length + ' new passages');
  if (PASS.comp.length + PASS.info.length !== pc0 + pi0 + NEW.length) b('PASS did not get every new passage');
  if (PASS.comp.slice(pc0).some(p => !NEW.some(x => x.id == p.id)) || PASS.info.slice(pi0).some(p => !NEW.some(x => x.id == p.id))) b('a new passage is not at the end of PASS');
  if (new Set(COMP.map(p => p.id)).size !== COMP.length) b('two passages share an id');
  if (new Set(COMP.map(p => p.title)).size !== COMP.length) b('two passages share a title');
  // 3. the new passages alone, with the grade rules of d-comp.js (compProblems) and of the tests P2-25 to P2-29
  const keep = {c: COMP.slice(), pc: PASS.comp, pi: PASS.info};
  COMP.length = 0; PASS.comp = []; PASS.info = [];
  try {
    compAdd(LW2P);
    for (const id of ['comp', 'info']) for (const m of passageProblems(id)) b(m);
    const gs = [...new Set(LW2P.map(p => p.g))].sort();
    if (gs.join() !== '2,3,4,5,6') b('new passages for grades ' + gs + ', want 2-6');
    for (const g of gs) for (const m of compProblems(g)) b('grade ' + g + ': ' + m);
  } finally { COMP.length = 0; COMP.push(...keep.c); PASS.comp = keep.pc; PASS.info = keep.pi; }
  const words = {};
  for (const p of NEW) {
    const w = p.id + ': ', nf = NEW.filter(x => x.g == p.g && x.type == p.type);
    if (p.id !== 'g' + p.g + p.type + String(6 + nf.indexOf(p)).padStart(2, '0')) b(w + 'ids go g' + p.g + p.type + '06 to 10, in order');
    if (p.title.length > 40) b(w + 'title over 40 letters');
    ban(p.title, w + 'title'); p.text.forEach((s, i) => ban(s, w + 'text[' + i + ']'));
    (words[p.g] = words[p.g] || []).push(p.text.flatMap(bankWords).length);
    if (p.g == 4 && p.qs.some(q => q.t == (p.type == 'f' ? 'structure' : 'theme'))) b(w + 'a ' + (p.type == 'f' ? 'structure' : 'theme') + ' question for the wrong kind');
    if (p.g == 6 && !p.qs.some(q => q.t == 'purpose' || q.t == 'claim')) b(w + 'no purpose or claim question');
    p.qs.forEach((q, j) => {
      const ww = w + 'qs[' + j + '] ', all = [q.a, ...q.d].map(x => x.toLowerCase());
      ban(q.q, ww); ban(q.a, ww); q.d.forEach(x => ban(x, ww));
      if (new Set(all).size !== all.length) b(ww + 'repeated choice');
      if (q.d.length !== 3) b(ww + 'needs 3 wrong choices');
      if (q.q.length > 140 || [q.a, ...q.d].some(x => x.length > 60)) b(ww + 'question over 140 or a choice over 60 letters');
      if (q.t == 'evidence') {
        const quote = q.a.replace(/^"|"$/g, '');
        if (!q.ev.some(i => p.text[i].includes(quote))) b(ww + 'evidence answer not quoted from an evidence sentence');
        for (const d of q.d) if (!p.text.some(x => x.includes(d.replace(/^"|"$/g, '')))) b(ww + 'evidence choice not in the passage: ' + d);
      }
      // grades 2-4: a one-sentence question's hint quotes its sentence (grades 5-6 have longer sentences: the type's own hint then)
      if (p.g < 5 && q.ev.length == 1 && ['detail', 'sequence', 'vocab', 'infer'].includes(q.t) && p.text[q.ev[0]].length > 113) b(ww + 'the evidence sentence is too long for the hint');
    });
  }
  // 4. in play: every level's round is 10 questions with a proof question per passage, the new passages come up, questions rebuild
  const strip = q => { const c = {...q}; delete c.sk; delete c.lv; delete c.seed; return JSON.stringify(c); };
  const seen = new Set();
  for (const [sk, lv] of [['comp', 3], ['comp', 4], ['comp', 5], ['comp', 6], ['comp', 7], ['info', 1], ['info', 2], ['info', 3], ['info', 4], ['info', 5]]) {
    for (let s = 1; s <= 30; s++) {
      bankRound(); const r = compRound(sk, lv);
      if (r.length !== 10) b(sk + lv + ': a round of ' + r.length);
      for (const q of r) {
        if (q.ctx) seen.add(q.ctx.title);
        if (!q.choices.some(c => String(c.v) === String(q.ans)) || q.choices.length !== 4) b(sk + lv + ': ' + q.label + ' choices');
        if (/undefined|NaN|\[object/.test(q.html)) b(sk + lv + ': bad html ' + q.label);
        for (const m of kindProblems(q)) b(sk + lv + ': ' + m);
      }
    }
    for (let i = 0; i < 400; i++) { const q = genQ(sk, lv, i * 7919 + 31); if (q.bk && strip(bankRebuild(q.bk)) !== strip(q)) b(sk + lv + ': bankRebuild differs ' + q.label); }
  }
  bankReset();
  const unseen = NEW.filter(p => !seen.has(p.title)).map(p => p.id);
  if (unseen.length) b('30 rounds a level never showed ' + unseen.join(' '));
  for (const p of NEW) {
    const pi = PASS[COMPSK[p.type]].find(x => x.id == p.id);
    for (let s = 1; s <= 8; s++) {
      const pf = compProof(pi, s);
      if (!pf) { if (p.g < 6) b(p.id + ': no proof question'); break; }
      const q = genPassage(COMPSK[p.type], pi.lv, {bp: PASS[COMPSK[p.type]].indexOf(pi), qi: pf.j, s}); pf.f(q);
      if (q.choices.length !== 4 || !q.choices.some(c => c.v === q.ans) || !pi.sents[+q.ans]) b(p.id + ': proof question ' + q.label);
    }
  }
  // 5. heart words
  const sight = new Set(DOL.flat());
  for (const [w, s] of Object.entries(LW2HW)) {
    const o = lw2Boxes(w), hs = s.split('.').filter(x => x[0] == '*');
    if (!sight.has(w)) b('heart word ' + w + ' is not a sight word');
    if (o.b.join('') !== w || hs.length !== 1 || o.b.length < 2 || o.b.some(x => !x) || new Set(o.b).size !== o.b.length) b('heart word ' + w + ': boxes ' + s);
    const line = lw2Line(w); ban(line, 'heart ' + w);
    if (!/^[A-Z][a-z]+\. The [a-z-]+((, the [a-z-]+)* and the [a-z-]+ say their sounds\.| says its sound\.) The (start|middle|end), [a-z-]+, is the part to learn by heart\.$/.test(line) || !line.endsWith('is the part to learn by heart.')) b('heart word ' + w + ': line ' + line);
  }
  if (lw2Line('said') !== 'Said. The s and the d say their sounds. The middle, a-i, is the part to learn by heart.') b('the heart line for said: ' + lw2Line('said'));
  const hw = new Set();
  for (let lv = 1; lv <= 5; lv++) {
    let n = 0, h = 0;
    for (let s = 1; s <= 1500; s++) {
      const q = genQ('sight', lv, s); n++;
      if (!/^heart /.test(q.label)) continue;
      h++; const w = q.label.slice(7, -1); hw.add(w);
      const o = lw2Boxes(w);
      if (!o || q.ans !== o.b[o.hi] || q.choices.length !== o.b.length || q.choices.map(c => c.v).join('') !== w) b('sight ' + lv + ' seed ' + s + ': ' + q.label + ' boxes');
      if (q.hint.k !== 'say' || q.hint.w !== LW2T.heartHint || q.say !== lw2Line(w) + ' ' + LW2T.heart || !q.html.includes(LW2T.heart) || (q.choices[o.hi].l.match(/hw-ht/g) || []).length !== 1 || q.choices.filter(c => /hw-ht/.test(c.l)).length !== 1) b('sight ' + lv + ' seed ' + s + ': heart step words or heart');
      for (const m of kindProblems(q)) b('sight ' + lv + ': ' + m);
      try { KIND.choice.render(q); } catch (e) { b('sight ' + lv + ': render threw ' + e.message); }
      if (/undefined|NaN|\[object/.test(q.html + q.choices.map(c => c.l).join())) b('sight ' + lv + ': bad html');
    }
    if (h < 30 || h > n * .3) b('sight ' + lv + ': ' + h + ' heart steps in ' + n);
  }
  // owner decision 2026-12-05 (round 2 words approved): a word of more than 4 boxes (pretty) keeps the old question (2 to 4 choices)
  const hw4 = Object.keys(LW2HW).filter(w => lw2Boxes(w).b.length <= 4);
  if (hw.size !== hw4.length || [...hw].some(w => !hw4.includes(w))) b('heart steps reached ' + hw.size + ' of ' + hw4.length + ' heart words of 4 boxes or fewer');
  // 6. Discover items: in their banks, at the end, valid, each one builds; the chart and the predict line
  let nd = 0;
  const band = {};
  for (const [id, lv, list] of LW2D) {
    const items = BANK[id], at = items.length - LW2D.filter(x => x[0] == id).reduce((a, x) => a + x[2].length, 0);
    if (at !== bk0[id]) b(id + ': the new items are not appended after the ' + bk0[id] + ' old ones');
    for (const src of list) {
      nd++; band[lv] = (band[lv] || 0) + 1;
      const bi = items.findIndex(x => x.q === src.q && x.lv === lv), it = items[bi], w = id + ' ' + lv + ' "' + src.q.slice(0, 30) + '"';
      if (bi < bk0[id]) { b(w + ': not added at the end'); continue; }
      for (const m of bankItemProblems(it, w)) b(m);
      if (!['predict', 'fair', 'chart', 'claim'].includes(it.topic)) b(w + ': topic ' + it.topic);
      if (lv == 1 && !it.aloud) b(w + ': a K-2 item should be read aloud');
      [it.q, it.a, it.hint, ...it.d].forEach(t => ban(t, w));
      if (it.hint.toLowerCase().includes(String(it.a).toLowerCase())) b(w + ': the hint names the answer');
      const q = genBank(id, lv, {bi, s: 7});
      for (const m of kindProblems(q)) b(w + ': ' + m);
      if (/undefined|NaN|\[object/.test(q.html)) b(w + ': bad html');
      if (it.topic == 'predict' && !(q.after && /Guess first!$/.test(it.q))) b(w + ': a predict item needs "Guess first!" and its result line');
      if (it.topic == 'chart' && !/lw2c[\s\S]*class="lw2g" role="img"/.test(q.html)) b(w + ': no chart');
      if (q.after) ban(q.after, w);
    }
  }
  for (const lv of [1, 2, 3]) if ((band[lv] || 0) < 8) b('Discover level ' + lv + ': ' + band[lv] + ' items');
  note.push(NEW.length + ' passages, ' + NEW.reduce((a, p) => a + p.qs.length, 0) + ' questions; words by grade ' + Object.entries(words).map(([g, a]) => g + ':' + Math.min(...a) + '-' + Math.max(...a)).join(' '));
  note.push(Object.keys(LW2HW).length + ' heart words, ' + nd + ' Discover items');
  return {bad, note};
}
module.exports = {check};
if (require.main === module) {
  const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'test.js'), '--only', 'LEARN-W2'], {stdio: 'inherit'});
  process.exit(r.status);
}
