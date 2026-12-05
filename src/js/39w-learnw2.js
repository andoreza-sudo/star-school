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
