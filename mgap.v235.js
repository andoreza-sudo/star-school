/* Whistlestop mgap v235. BUILT by tools/build.py from 58m-mgap.css, 52z-mgl.js, 58m-mgap.js: never edit by hand.
   index.html v235 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v235.js. */
(function(){var s=document.createElement('style');s.id='css-mgap';s.textContent="/* MATH-GAPS (part mgap, 58m-mgap.js): the balance, bar, area model, hundred grid and double number line pictures. Tokens only. */\n.viz .mgbt{font-size:20px}\n.viz .mgnm{fill:var(--ink-2)}\n.viz text.mgnt{pointer-events:none}\n.viz .vp.mgc1{fill:var(--math-tint)}\n.viz .vp.mgc2{fill:var(--play-tint)}\n/* text drawn larger where a phone shrinks the picture beside the keypad (to 0.75): still 16 px on screen */\n.viz-mgdnl text,.viz-mgbal text,.viz-mgdnl .vqt,.viz-mgbal .vqt{font-size:22px}\n.viz-mgtape text{font-size:18px}\n.viz-mgarea text{font-size:18px}\n/* tap targets: real buttons over the picture (mgTapWrap); class tp gives the tick or cross badge */\n.mgtw{position:relative;width:fit-content;max-width:100%;margin:0 auto}\n.mgtw>.viz{display:block}\n.mgtw .tp.mgtb{position:absolute;padding:0;min-width:0;min-height:0;background:transparent;box-shadow:none;border-radius:var(--r-chip);cursor:pointer}\n.mgtw .tp.mgtb.right{box-shadow:inset 0 0 0 4px var(--good)}\n.mgtw .tp.mgtb.wrong{box-shadow:inset 0 0 0 4px var(--try-ink)}\n.choices.mgpics{grid-template-columns:1fr}\n@media (min-width:600px){.choices.mgpics{grid-template-columns:repeat(3,1fr)}}\n.choices.mgpics .ch{padding:6px}\n.choices.mgpics .ch .viz{--k:1;width:auto;height:110px;max-width:100%}\n.mgpair{display:flex;justify-content:center;align-items:flex-start;gap:var(--s-4);flex-wrap:wrap}\n.mgpair>div{display:flex;flex-direction:column;align-items:center}\n.mm-mgbal .mmv .viz{max-height:170px}\n.mm-mggrid .mmv .viz{max-height:170px}\n.mm-mgtape .mmv .viz{max-height:110px}\n@media (min-width:600px) and (min-height:700px){.mm-mgbal .mmv .viz,.mm-mggrid .mmv .viz{max-height:220px}}\n.mglr{margin:6px 0 0;text-align:center}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- MGL: a spoken lesson stop in front of each of the 11 MATH-GAPS practice stops (part mgap, beside 58m-mgap.js) ----------
   Owner decision 2026-12-10: the MATH-GAPS stops (what "=" means, times as many, area models, hundred grids, double number lines) get a
   lesson each, like the other drafted lessons: eqs1 eqs2 eqs3, tmul1 tmul2, amod1 amod2, hgrid1 hgrid2, dnl1 dnl2. Behind MGL_W1.
   The code and the words are both here; the words are the draft docs/drafts/MATH-GAP-LESSONS.md (tools/test.js MGL checks every line of
   it is there word for word). Grade 1 and 2 lessons (eqs1, eqs2) are little-pet lessons (lsEnable, 52g-drafted.js); the rest are grade
   3-6 lessons (lsEnable3, 52i-bench35.js: Check me with the reason from word tiles).
   How they get in: the math map loads this part with MG_W1; mgApply (58m-mgap.js) adds the practice stops, then mglApply puts the lesson
   stops in front of them (LS_STOPS.math) and keeps open, once per save (S.mglK), every one of these stops the child had already reached
   (the rule of migrations 6 to 10, 00-core.js). The lessons themselves need the lesson engine (parts teach, teach12, teach35), which the
   lesson stop loads (lsParts): mglReg registers them as soon as both this part and the engine are in, whichever comes first (it is also
   called at the end of 52g-drafted.js and 52o-lessons3b.js).
   Every lesson has three fixed Together items (L.togQ: the build, the picture, the symbols; their own lines), says its symbols as words
   (L.spk: the caption shows "= sign", the voice says "equals sign") and asks no choice in the show-me items or in Show (typed). Its
   controls are the steppers of the lesson's models ("less: X" / "more: X" buttons, 48 px): the counter balance, the times balance, the
   bar, the area model, the hundred grid and the double number line. */
var MGL_W1 = true; // owner approved 2026-12-10
const MGL_IDS = ['eqs1', 'eqs2', 'eqs3', 'tmul1', 'tmul2', 'amod1', 'amod2', 'hgrid1', 'hgrid2', 'dnl1', 'dnl2'];
// symbols said as words (the caption keeps them): "= sign" -> "equals sign", 3 + 4 = 7 -> 3 plus 4 equals 7, 25% -> 25 percent
const MGL_SPK = t => String(t).replace(/= sign/g, 'equals sign').replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/ × /g, ' times ')
  .replace(/ ÷ /g, ' divided by ').replace(/ = /g, ' equals ').replace(/(\d)%/g, '$1 percent');
// a question of a lesson: its label names its own numbers (a resumed Show never asks it again: LS.make avoid)
const mglQ = (D, st, o) => { const q = lsQ(D.sk, D.lv, st, Object.assign({pk: false, sl: {}}, o)); q.label = `${D.sk}${D.lv} ${st} ${MGL_SPK(q.say)}`; return q; };
const mglCap = t => `<div class="sub">${t}</div>`;
const mglEq = t => `<div class="eq">${t}</div>`;
const mglPic = t => `<div class="pkq">${t}</div>`;
const mglPk = (r, a) => a[Math.floor(r() * a.length)];
// a typed equation: '?' is the slot; said with the symbols as words
const mglSlot = t => t.replace('?', SLOT);
const mglSay = t => MGL_SPK(t).replace('?', 'what number');
// owner feedback 2026-12-10 (MGL Explore): every builder says under its drawing, live, what the child has built (aria-live)
const mglRead = t => `<div class="sub mglr" aria-live="polite">${t}</div>`;

/* ---- the models (keys of K2MM; the lesson's controls are the existing stepper rows, mmRow) ---- */
const MGL_MODELS = {
  // the counter balance: a + b counters on the left, c on the right, the child puts more on the right; state [added]
  mglbal: {
    s0: () => [0], val: (q, s) => s[0], ans: q => [+q.ans],
    step: (q, s, i, d) => (s[0] + d < 0 || s[0] + d > q.m.top ? null : [s[0] + d]),
    draw: (q, s) => { const l = q.m.a + q.m.b, rr = q.m.c + s[0];
      return mgBalance({n1: q.m.a, n2: q.m.b, t: `${q.m.a} + ${q.m.b}`}, {n1: q.m.c, n2: s[0], t: `${q.m.c} + ${s[0]}`})
        + mglRead(l == rr ? `Left ${l}, right ${rr}. Level!` : `Left ${l}, right ${rr}.`); },
    ctl: () => `<div class="mmc mmcol">${mmRow('Counters', 0, true)}</div>`,
    fits: (q, v) => Number.isInteger(+v) && +v >= 0 && +v <= q.m.top,
  },
  // the times balance: a × b on the left, c × the box on the right; state [the box]
  mgltb: {
    s0: () => [1], val: (q, s) => s[0], ans: q => [+q.ans],
    step: (q, s, i, d) => (s[0] + d < 1 || s[0] + d > 12 ? null : [s[0] + d]),
    draw: (q, s) => { const l = q.m.a * q.m.b, rr = q.m.c * s[0];
      return mgBalance({t: `${q.m.a} × ${q.m.b}`}, {t: `${q.m.c} × ${s[0]}`}, {lv: l, rv: rr, words: 1})
        + mglRead(`${q.m.a} × ${q.m.b} = ${l}. ${q.m.c} × ${s[0]} = ${rr}.` + (l == rr ? ' Level!' : '')); },
    ctl: () => `<div class="mmc mmcol">${mmRow('Box', 0, true)}</div>`,
    fits: (q, v) => Number.isInteger(+v) && +v >= 1 && +v <= 12,
  },
  // the bar: boxes of the small amount u; state [boxes]
  mgltape: {
    s0: () => [1], val: (q, s) => s[0] * q.m.u, ans: q => [+q.ans / q.m.u], of: (q, v) => [Math.round(+v / q.m.u)],
    step: (q, s, i, d) => (s[0] + d < 1 || s[0] + d > 10 ? null : [s[0] + d]),
    draw: (q, s) => mgTape([{name: q.m.big, boxes: s[0], each: q.m.u, tot: s[0] * q.m.u}, {name: q.m.sm, boxes: 1, each: q.m.u}], {bw: 30})
      + mglRead(`${q.m.big}: ${qN(s[0], 'box', 'boxes')} of ${q.m.u} = ${s[0] * q.m.u}`),
    ctl: () => `<div class="mmc mmcol">${mmRow('Boxes', 0, true)}</div>`,
    fits: (q, v) => +v > 0 && +v % q.m.u == 0 && +v / q.m.u <= 10,
  },
  // the area model: the child splits the top number into tens and ones; the side is given (m.rows); state [tens, ones]
  mglam: {
    s0: () => [0, 0], val: (q, s) => 10 * s[0] + s[1], ans: q => [Math.floor(+q.ans / 10), +q.ans % 10], of: (q, v) => [Math.floor(+v / 10), +v % 10],
    step: (q, s, i, d) => { const o = s.slice(); o[i] += d; return o[i] < 0 || o[i] > 9 ? null : o; },
    // owner feedback 2026-12-10: the box splits live into a tens column and a ones column labelled with their sizes; once the parts make
    // the number (m.a), every part shows its product and the total is written under it; before, the parts are added up under it
    draw: (q, s) => { const cols = [10 * s[0], s[1]].filter(x => x > 0), ok = 10 * s[0] + s[1] == q.m.a, rows = q.m.rows;
      if (!cols.length) return mgArea(['?'], rows, rows.map(() => ['']), {rmin: 66}) + mglRead(`So far 0. We need ${q.m.a}.`);
      const P = rows.map(y => cols.map(x => x * y)), tot = q.m.a * rows.reduce((a, b) => a + b, 0);
      return mgArea(cols, rows, P.map(r => r.map(x => (ok ? String(x) : ''))), {rmin: 66})
        + mglRead(ok ? `${P.flat().join(' + ')} = ${tot}` : `So far ${cols.length > 1 ? cols.join(' + ') + ' = ' : ''}${10 * s[0] + s[1]}. We need ${q.m.a}.`); },
    ctl: () => `<div class="mmc mmcol">${mmRow('Tens', 0, true)}${mmRow('Ones', 1, true)}</div>`,
    fits: (q, v) => Number.isInteger(+v) && +v >= 10 && +v <= 99,
  },
  // the hundred grid: whole rows and small squares (m.pct: a percent; else a decimal); state [rows, squares]
  mglgrid: {
    s0: () => [0, 0], val: (q, s) => (q.m.pct ? 10 * s[0] + s[1] : k2Clean((10 * s[0] + s[1]) / 100)),
    ans: q => MGL_MODELS.mglgrid.of(q, q.ans), of: (q, v) => { const n = q.m.pct ? +v : Math.round(k2Val(v) * 100); return [Math.floor(n / 10), n % 10]; },
    step: (q, s, i, d) => { const t = s.map((x, j) => (j == i ? x + d : x)); return t[0] < 0 || t[1] < 0 || t[1] > 9 || 10 * t[0] + t[1] > 100 ? null : t; },
    draw: (q, s) => { const n = 10 * s[0] + s[1];
      return mgGrid(n, 16) + mglRead(q.m.pct ? `${n} squares out of 100 = ${n}%` : `${qN(s[0], 'tenth')} and ${qN(s[1], 'hundredth')} = ${mgDec(n)}`); },
    ctl: q => `<div class="mmc mmcol">${mmRow(q.m.pct ? 'Rows of 10' : 'Tenths', 0, true)}${mmRow(q.m.pct ? 'Squares' : 'Hundredths', 1, true)}</div>`,
    fits: (q, v) => { const n = q.m.pct ? +v : Math.round(k2Val(v) * 100); return Number.isInteger(n) && n >= 0 && n <= 100; },
  },
  // the double number line: jumps on both lines at once (m.a, m.b each jump; m.pct: the top is percent); state [jumps]
  mgldnl: {
    s0: () => [0], val: (q, s) => s[0] * q.m.a, ans: q => [+q.ans / q.m.a], of: (q, v) => [Math.round(+v / q.m.a)],
    step: (q, s, i, d) => (s[0] + d < 0 || s[0] + d > q.m.n ? null : [s[0] + d]),
    draw: (q, s) => { const L = (k, u, pc) => Array.from({length: q.m.n + 1}, (_, j) => (j <= k ? (q.m.n == 10 && j % 2 && j != k ? '' : j * u + (pc ? '%' : '')) : '')); // 10 jumps: every other label (they would touch)
      return mgDnl(L(s[0], q.m.a, q.m.pct), L(s[0], q.m.b, 0), q.m.n, {names: q.m.names})
        + mglRead(q.m.pct ? `${qN(s[0], 'jump')}: ${s[0] * q.m.a}% is ${s[0] * q.m.b}` : `${qN(s[0], 'jump')}: ${q.m.names[0]} ${s[0] * q.m.a}, ${q.m.names[1]} ${s[0] * q.m.b}`); },
    ctl: () => `<div class="mmc mmcol">${mmRow('Jumps', 0, true)}</div>`,
    fits: (q, v) => +v >= 0 && +v % q.m.a == 0 && +v / q.m.a <= q.m.n,
  },
};

/* ---- the new misconception codes: the pet's repair line (BUGS), the reason built from tiles (LS_WHY, its last three words are the
   tiles), the line a grown-up reads (LSREP.NOTE) ---- */
const MGL_BUGS = {
  eqNext: {d: 'reads = as "the answer comes next" and writes the total of one side', say: 'Equals means the same amount. It does not mean the answer.'},
  eqAll: {d: 'adds every number in the equation', say: 'Do not add every number. Make both sides the same.'},
  tmSwap: {d: 'mixes up who has more in a "times as many" story', say: 'Find who has more first. That one has the long bar.'},
  tmMore: {d: 'reads "3 times as many" as "3 more"', say: 'Times as many means equal groups, not a few more.'},
  pctLeft: {d: 'gives the part that is left over instead of the part asked for', say: 'That is the part left over. Count the part asked for.'},
};
const MGL_WHY = {eqNext: 'Both sides are the same amount', eqAll: 'Make both sides the same', tmSwap: 'Find who has more', tmMore: 'Times means equal groups',
  pctLeft: 'Count the part asked for'};
const MGL_NOTE = {eqNext: 'sometimes reads = as "the answer comes next"', eqAll: 'sometimes adds every number in an equation',
  tmSwap: 'sometimes mixes up who has more in a "times as many" story', tmMore: 'sometimes reads "3 times as many" as "3 more"',
  pctLeft: 'sometimes gives the part left over instead of the part asked for'};

/* ---- the lessons ---- */
const MGL_L = [];
// a lesson: its stop (id), name (as on the map), grade, words W; o: the rest of the drafted script (q, exp, name, togQ, bugs, ...)
function mglL(id, t, g, o, W) {
  const D = Object.assign({id, sk: id.replace(/\d+$/, ''), lv: +id.match(/\d+$/)[0], t, g, test: 2, petSt: 1, W}, o);
  if (!D.togQ) D.togQ = (k, r) => D.q(Math.min(k, 2), r);
  MGL_L.push(D);
  return D;
}

/* == 1. What "=" means: eqs1 (grade 1, sums to 10), eqs2 (grade 2, to 20, and a take-away side), eqs3 (grade 3, times facts) == */
// a + b = c + d with v = a + b; c is never a or b (the two sides are never the same two numbers)
function mglEqN(lv, r) {
  const v = lv == 1 ? lsRi(r, 4, 10) : lsRi(r, 8, 18), a = lsRi(r, 1, v - 1), b = v - a;
  let c; do c = lsRi(r, 1, v - 1); while (c == a || c == b);
  return {v, a, b, c, d: v - c};
}
const mglEqHint = (v, c) => ({k: 'text', s: `The left side makes ${v}. The right side has ${c} already. How many more?`});
function mglEqs(lv) {
  return (st, r) => {
    const {v, a, b, c, d} = mglEqN(lv, r), D = MGL_L.find(x => x.id == 'eqs' + lv), bug = {eqNext: [v], eqAll: [v + c]}, hint = mglEqHint(v, c);
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mglbal', m: {a, b, c, top: Math.min(20, v + 6) - c}, eq: 'value', ans: d, ansSay: String(d), bug: {eqNext: [v]}, hint,
      html: mglCap('Put counters on the right.') + mglEq(`${a} + ${b} = ${c} + ${lsQm}`), say: `${a} + ${b} = ${c} + what number?`});
    if (st == 1) return mglQ(D, 1, {kind: 'num', ans: d, bug, hint, html: mglPic(mgBalance({t: `${a} + ${b}`}, {t: `${c} + ?`}, {level: 1, words: 1})) + mglEq(mglSlot(`${a} + ${b} = ${c} + ?`)),
      say: mglSay(`${a} + ${b} = ${c} + ?`)});
    // the symbols: the missing number in any place; grade 2 also a take-away side (x − y = c + ?)
    const sub = lv == 2 && r() < .35, y = lsRi(r, 1, 20 - v), L = sub ? `${v + y} − ${y}` : `${a} + ${b}`;
    const t = mglPk(r, [`${L} = ${c} + ?`, `${L} = ? + ${c}`, `${c} + ? = ${L}`, `? + ${c} = ${L}`]);
    return mglQ(D, 2, {kind: 'num', ans: d, bug, hint: {k: 'text', s: `Work out the side you know. Then make the other side the same.`}, html: mglEq(mglSlot(t)), say: mglSay(t)});
  };
}
// Explore: the balance with a few counters on the left; the child puts counters on the right until it is level
const mglEqExp = id => r => {
  const D = MGL_L.find(x => x.id == id), a = lsRi(r, 2, 4), b = lsRi(r, 2, 3), c = 1, n = a + b;
  return {q: mglQ(D, 0, {kind: 'make', model: 'mglbal', m: {a, b, c, top: 9}, eq: 'value', ans: n - c, sl: {a, b},
    html: mglEq(`${a} + ${b} = 1 + ${lsQm}`) + mglCap('Put counters on the right until the balance is level.'), say: 'Put counters on the right until the balance is level.'}),
    nudge: 'Not level yet. Try again.', react: v => ({ctx: {a, b, c, s: +v, n}, lines: []})};
};
const mglEqName = c => ({html: mglPic(mgBalance({n1: c.a, n2: c.b, t: `${c.a} + ${c.b}`}, {n1: c.c, n2: c.s, t: `${c.c} + ${c.s}`})) + mglEq(`${c.a} + ${c.b} = ${c.c} + ${c.s}`), sl: c});
const mglWarmAdd = (id, sub) => r => {
  const D = MGL_L.find(x => x.id == id), a = lsRi(r, sub ? 9 : 2, sub ? 18 : 7), b = sub ? lsRi(r, 2, a - 2) : lsRi(r, 1, 9 - a);
  return mglQ(D, 0, {kind: 'num', ans: sub ? a - b : a + b, html: mglEq(mglSlot(`${a} ${sub ? '−' : '+'} ${b} = ?`)), say: mglSay(`${a} ${sub ? '−' : '+'} ${b} = ?`), sl: {a, b},
    hint: {k: 'text', s: sub ? `Count back ${b} from ${a}.` : `Count on ${b} from ${a}.`}});
};
const MGL_EQW = {explore: ['The left side has {a} + {b}.', 'Put counters on the right until the balance is level.'],
  name: ['{a} + {b} = {c} + {s}.', 'Both sides have {n}.', 'The = sign means both sides are the same amount.'],
  together: ['Make both sides the same.', 'The balance is level. What goes in the box?', 'No balance now. Keep both sides the same.'],
  check: ['My turn. Check me!', 'I say {ans}. Am I right?']};
mglL('eqs1', 'Same on Both Sides', 1, {bugs: ['eqNext', 'eqAll'], q: mglEqs(1), exp: mglEqExp('eqs1'), name: mglEqName, warm: mglWarmAdd('eqs1')},
  {idea: 'The = sign means both sides are the same amount.', home: 'Ask {name}: "Is 3 + 4 = 5 + 2 true?"',
    beats: Object.assign({remember: ['Do you remember this?'], show: ['The candy shop has a balance. Make both sides the same.', 'One more for the candy shop.']}, MGL_EQW),
    reasons: {eqNext: [MGL_BUGS.eqNext.say], eqAll: [MGL_BUGS.eqAll.say]}});
mglL('eqs2', 'Balance It', 2, {bugs: ['eqNext', 'eqAll'], q: mglEqs(2), exp: mglEqExp('eqs2'), name: mglEqName, warm: mglWarmAdd('eqs2', 1)},
  {idea: 'The = sign means both sides are the same amount.', home: 'Ask {name}: "What number makes 9 + 6 = 10 + ? true?"',
    beats: Object.assign({remember: ['Do you remember this?'], show: ['The space station has a balance. Keep both sides the same.', 'One more for the space station.']}, MGL_EQW),
    reasons: {eqNext: [MGL_BUGS.eqNext.say], eqAll: [MGL_BUGS.eqAll.say]}});
// eqs3: a × b = c × d, the same product two ways (never the same two numbers turned round)
const MGL_TPAIRS = [12, 16, 18, 20, 24, 30, 36, 40].map(v => [v, Array.from({length: 9}, (_, i) => i + 2).filter(x => v % x == 0 && v / x >= 2 && v / x <= 10).map(x => [x, v / x])]);
function mglTimesN(r) {
  const [v, P] = mglPk(r, MGL_TPAIRS), [a, b] = mglPk(r, P);
  let c, d; do [c, d] = mglPk(r, P); while (c == a || c == b);
  return {v, a, b, c, d};
}
mglL('eqs3', 'Balance Times Facts', 3, {bugs: ['eqNext', 'fact'],
  q: (st, r) => {
    const {v, a, b, c, d} = mglTimesN(r), D = MGL_L.find(x => x.id == 'eqs3'), bug = {eqNext: [v], fact: [d - 1, d + 1].filter(x => x > 0)};
    const hint = {k: 'text', s: `${a} × ${b} = ${v}. ${c} × which number makes ${v}?`};
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mgltb', m: {a, b, c}, eq: 'value', ans: d, ansSay: String(d), bug: {}, hint,
      html: mglCap('Change the number in the box.') + mglEq(`${a} × ${b} = ${c} × ${lsQm}`), say: mglSay(`${a} × ${b} = ${c} × ?`)});
    if (st == 1) return mglQ(D, 1, {kind: 'num', ans: d, bug, hint, html: mglPic(mgBalance({t: `${a} × ${b}`}, {t: `${c} × ?`}, {level: 1, words: 1})) + mglEq(mglSlot(`${a} × ${b} = ${c} × ?`)),
      say: mglSay(`${a} × ${b} = ${c} × ?`)});
    const t = mglPk(r, [`${a} × ${b} = ${c} × ?`, `${a} × ${b} = ? × ${c}`, `${c} × ? = ${a} × ${b}`, `? × ${c} = ${a} × ${b}`]);
    return mglQ(D, 2, {kind: 'num', ans: d, bug, hint, html: mglEq(mglSlot(t)), say: mglSay(t)});
  },
  exp: () => ({q: mglQ(MGL_L.find(x => x.id == 'eqs3'), 0, {kind: 'make', model: 'mgltb', m: {a: 3, b: 4, c: 2}, eq: 'value', ans: 6,
    html: mglEq(`3 × 4 = 2 × ${lsQm}`) + mglCap('Change the number in the box until the balance is level.'), say: 'Change the number in the box until the balance is level.'}),
    nudge: 'Not level yet. Try again.', react: v => ({ctx: {a: 3, b: 4, c: 2, d: +v, n: 12}, lines: []})}),
  name: c => ({html: mglPic(mgBalance({t: `${c.a} × ${c.b}`}, {t: `${c.c} × ${c.d}`}, {level: 1, words: 1})) + mglEq(`${c.a} × ${c.b} = ${c.c} × ${c.d}`), sl: c}),
  warm: r => { const a = lsRi(r, 2, 9), b = lsRi(r, 2, 9); return mglQ(MGL_L.find(x => x.id == 'eqs3'), 0, {kind: 'num', ans: a * b, html: mglEq(mglSlot(`${a} × ${b} = ?`)), say: mglSay(`${a} × ${b} = ?`), sl: {a, b}, hint: {k: 'text', s: `Count by ${b}s, ${a} times.`}}); }},
{idea: 'The = sign means both sides make the same amount.', home: 'Ask {name}: "3 × 8 = 6 × ? What number goes in the box?"',
  beats: {remember: ['Remember this one?'], explore: ['The left side is 3 × 4.', 'Change the number in the box until the balance is level.'],
    name: ['{a} × {b} = {c} × {d}.', 'Both sides make {n}.', 'The = sign means both sides make the same amount.'],
    together: ['Make the balance level.', 'The balance is level. What goes in the box?', 'No balance now. Make both sides equal.'],
    check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], show: ['The mountain shop weighs packs on a balance. Make both sides equal.', 'One more pack to weigh.']},
  reasons: {eqNext: ['That is what the left side makes. The box is only part of the right side.'], fact: ['That fact is one off. Multiply back to check.']}});

/* == 2. Times as many: tmul1 (grade 3: the bigger or the smaller amount), tmul2 (grade 4: and how many times) == */
const mglTmN = (lv, r) => { const k = lv == 1 ? lsRi(r, 2, 5) : lsRi(r, 2, 9), u = lsRi(r, k == 2 ? 3 : 2, lv == 1 ? 10 : 12); return {k, u, B: k * u}; };
function mglTmul(lv) {
  return (st, r) => {
    const D = MGL_L.find(x => x.id == 'tmul' + lv), {k, u, B} = mglTmN(lv, r), [big, sm] = mglPk(r, [['Ana', 'Sam'], ['Mia', 'Leo'], ['Zoe', 'Ben'], ['Ivy', 'Kai']]).map(x => notMe(x, ['Max', 'Lily'])); // R7-B fix 3
    const [one, many] = mglPk(r, [['shell', 'shells'], ['sticker', 'stickers'], ['marble', 'marbles'], ['stamp', 'stamps'], ['card', 'cards']]), n = x => qN(x, one, many);
    const bw = k > 6 ? 30 : 40;
    if (st == 0) { const t = `${sm} has ${n(u)}. ${big} has ${k} times as many.`;
      return mglQ(D, 0, {kind: 'make', model: 'mgltape', m: {u, big, sm}, eq: 'value', ans: B, ansSay: `${k} boxes of ${u}, ${B}`, bug: {tmMore: [u + k]},
        hint: {k: 'text', s: `${k} times as many means ${k} boxes, each the same as ${sm}'s box.`}, html: mglCap(t) + mglCap(`Make ${big}'s bar.`), say: `${t} Make ${big}'s bar.`}); }
    const F = mglPk(r, lv == 1 ? ['big', 'big', 'small'] : ['big', 'small', 'times']), pic = st == 1;
    if (F == 'big') {
      const t = `${sm} has ${n(u)}. ${big} has ${k} times as many. How many ${many} does ${big} have?`;
      return mglQ(D, st, {kind: 'num', max: 3, ans: B, bug: {tmMore: [u + k], tmSwap: [u]}, hint: {k: 'text', s: `${big} has ${k} groups of ${u}. ${k} × ${u} = ?`},
        html: (pic ? mglPic(mgTape([{name: big, boxes: k, each: u, tot: '?'}, {name: sm, boxes: 1, each: u, tot: null}], {bw})) : '') + mglCap(t) + mglEq(SLOT), say: t});
    }
    if (F == 'small') {
      const t = `${big} has ${n(B)}. That is ${k} times as many as ${sm} has. How many ${many} does ${sm} have?`;
      return mglQ(D, st, {kind: 'num', max: 3, ans: u, bug: {tmMore: [B - k], tmSwap: [B * k]}, hint: {k: 'text', s: `${B} is ${k} equal groups. ${sm} has one group. ${B} ÷ ${k} = ?`},
        html: (pic ? mglPic(mgTape([{name: big, boxes: k, each: '?', tot: B}, {name: sm, boxes: 1, each: '?', tot: null}], {bw})) : '') + mglCap(t) + mglEq(SLOT), say: t});
    }
    const t = `${big} has ${n(B)}. ${sm} has ${n(u)}. How many times as many ${many} does ${big} have?`;
    return mglQ(D, st, {kind: 'num', max: 2, ans: k, bug: {tmMore: [B - u]}, hint: {k: 'text', s: `How many groups of ${u} make ${B}? ${B} ÷ ${u} = ?`},
      html: (pic ? mglPic(mgTape([{name: big, boxes: k, each: '', tot: B, long: 1}, {name: sm, boxes: 1, each: u}], {bw})) : '') + mglCap(t) + mglEq(`${SLOT} times`), say: t});
  };
}
const mglTmExp = id => () => ({q: mglQ(MGL_L.find(x => x.id == id), 0, {kind: 'make', model: 'mgltape', m: {u: 3, big: 'Ana', sm: 'Sam'}, eq: 'value', ans: 12,
  html: mglCap('Sam has 3 shells. Ana has 4 times as many.') + mglCap("Make Ana's bar: 4 boxes of 3."), say: "Make Ana's bar: 4 boxes, each the same as Sam's box."}),
nudge: "Ana needs 4 boxes, each the same as Sam's box.",
react: v => { const n = +v, k = Math.round(n / 3); return {ctx: {k, u: 3, n}, lines: []}; }});
const mglTmName = c => ({html: mglPic(mgTape([{name: 'Ana', boxes: c.k, each: c.u, tot: c.n}, {name: 'Sam', boxes: 1, each: c.u}], {bw: 30})), sl: c});
const MGL_TMW = {explore: ['Sam has 3 shells. Ana has 4 times as many.', "Make Ana's bar: 4 boxes, each the same as Sam's box."],
  name: ['{k} boxes of {u} make {n}.', 'Times as many means equal groups of the same size.'],
  together: ['Build the bar for the story.', 'Use the bar picture. Find the missing amount.', 'No picture now. Think of the bars.'],
  check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], remember: ['Remember this one?']};
const mglWarmFact = id => r => { const a = lsRi(r, 2, 9), b = lsRi(r, 2, 9); return mglQ(MGL_L.find(x => x.id == id), 0, {kind: 'num', ans: a * b, html: mglEq(mglSlot(`${a} × ${b} = ?`)), say: mglSay(`${a} × ${b} = ?`), sl: {a, b}, hint: {k: 'text', s: `Count by ${b}s, ${a} times.`}}); };
const MGL_TMR = {tmMore: ['Times as many is not a few more. It is equal groups.'], tmSwap: ['Look at who has more first. That one has the long bar.']};
mglL('tmul1', 'Times as Many', 3, {bugs: ['tmMore', 'tmSwap'], q: mglTmul(1), exp: mglTmExp('tmul1'), name: mglTmName, warm: mglWarmFact('tmul1')},
  {idea: 'Times as many means equal groups of the same size.', home: 'Ask {name}: "Sam has 4 shells. Ana has 3 times as many. How many does Ana have?"',
    beats: Object.assign({show: ['The mountain store packs things in equal boxes. Solve the story.', 'One more story for the store.']}, MGL_TMW), reasons: MGL_TMR});
mglL('tmul2', 'Times as Many Stories', 4, {bugs: ['tmMore', 'tmSwap'], q: mglTmul(2), exp: mglTmExp('tmul2'), name: mglTmName, warm: mglWarmFact('tmul2')},
  {idea: 'Times as many means equal groups of the same size.', home: 'Ask {name}: "Mia has 24 cards. That is 6 times as many as Leo. How many does Leo have?"',
    beats: Object.assign({show: ['The factory makes parts in equal batches. Solve the story.', 'One more story for the factory.']}, MGL_TMW), reasons: MGL_TMR});

/* == 3a. The area model: amod1 (2-digit × 1-digit), amod2 (2-digit × 2-digit); the top number split into tens and ones == */
const mglNo10 = (r, lo, hi) => { let v; do v = lsRi(r, lo, hi); while (v % 10 == 0); return v; };
function mglAmod(lv) {
  return (st, r) => {
    const D = MGL_L.find(x => x.id == 'amod' + lv), a = mglNo10(r, 12, 99), b = lv == 1 ? lsRi(r, 3, 9) : mglNo10(r, 12, 49), cols = mgParts(a), rows = mgParts(b);
    const P = rows.map(y => cols.map(x => x * y)), tot = a * b, fd = cols.map(x => +String(x)[0]), fb = rows.map(y => +String(y)[0]);
    // the two ideas a total can show: a tens part worked as ones (every part without its zeros), and parts left out
    const tens0 = fb.reduce((s, y) => s + fd.reduce((t, x) => t + x * y, 0), 0), part = lv == 1 ? [P[0][0], P[0][1]] : [P[0][0] + P[1][1]];
    const hint = {k: 'text', s: `Split ${a} into ${cols.join(' + ')}. Multiply each part by ${b}. Then add.`};
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mglam', m: {rows, a}, eq: 'value', ans: a, ansSay: `${cols.join(' and ')}`, bug: {},
      hint: {k: 'text', s: `${a} is ${qN(cols[0] / 10, 'ten')} and ${qN(cols[1], 'one')}.`}, html: mglCap(`Split ${a} into tens and ones.`) + mglEq(`${a} × ${b}`), say: `Split ${a} into tens and ones. ${a} times ${b}.`});
    if (st == 1) return mglQ(D, 1, {kind: 'num', max: 4, ans: tot, bug: {tens0: [tens0], part}, hint,
      html: mglPic(mgArea(cols, rows, P.map(row => row.map(() => '')), {rmin: 66})) + mglEq(mglSlot(`${a} × ${b} = ?`)), say: `Use the area model. ${mglSay(`${a} × ${b} = ?`)}`});
    return mglQ(D, 2, {kind: 'num', max: 4, ans: tot, bug: {tens0: [tens0], part}, hint, html: mglEq(mglSlot(`${a} × ${b} = ?`)), say: mglSay(`${a} × ${b} = ?`)});
  };
}
// Together's second item: amod1 a part of the model to fill in (the tens part: a tens part works as tens); amod2 a part to tap
function mglAmodTog(lv) {
  return (k, r) => {
    const D = MGL_L.find(x => x.id == 'amod' + lv);
    if (k != 1) return D.q(k, r);
    const a = mglNo10(r, 12, 99), b = lv == 1 ? lsRi(r, 3, 9) : mglNo10(r, 12, 49), cols = mgParts(a), rows = mgParts(b), P = rows.map(y => cols.map(x => x * y));
    if (lv == 1) {
      const t = `${cols[0]} × ${b} = ?`, cells = [[`?`, String(P[0][1])]];
      return mglQ(D, 1, {kind: 'num', max: 4, ans: P[0][0], bug: {tens0: [+String(cols[0])[0] * b]}, hint: {k: 'text', s: `${String(cols[0])[0]} × ${b} = ${+String(cols[0])[0] * b}. ${cols[0]} is tens, so put back the zero.`},
        html: mglPic(mgArea(cols, rows, cells, {rmin: 66})) + mglEq(mglSlot(t)), say: mglSay(t)});
    }
    const i = lsRi(r, 0, 1), j = lsRi(r, 0, 1), t = `${cols[j]} × ${rows[i]}`;
    return mglQ(D, 1, {kind: 'tap', ans: `${i}-${j}`, ansSay: `${cols[j]} by ${rows[i]}`, bug: {}, hint: {k: 'text', s: `Find ${cols[j]} along the top and ${rows[i]} down the side.`},
      html: mglCap(`Tap the part that is ${t}.`) + mglPic(mgArea(cols, rows, P.map(row => row.map(() => '')), {tap: 1, rmin: 66})), say: `Tap the part that is ${MGL_SPK(t)}.`});
  };
}
// owner feedback 2026-12-10: a real problem (23 × the side) and one clear job: split 23 into tens and ones
const mglAmodExp = (id, rows) => () => ({q: mglQ(MGL_L.find(x => x.id == id), 0, {kind: 'make', model: 'mglam', m: {rows, a: 23}, eq: 'value', ans: 23,
  html: mglEq(`23 × ${rows.reduce((s, x) => s + x, 0)}`) + mglCap('Split 23 into tens and ones.'), say: 'Split 23 into tens and ones.', sl: {b: rows.reduce((s, x) => s + x, 0)}}),
nudge: 'The tens and the ones must make 23. Try again.',
react: v => { const a = +v, tp = 10 * Math.floor(a / 10), o = a % 10, b = rows.reduce((s, x) => s + x, 0); return {ctx: {a, tp, o, b, p1: tp * b, p2: o * b, n: a * b}, lines: []}; }});
const mglAmodName = rows => c => { const cols = [c.tp, c.o].filter(x => x > 0); return {html: mglPic(mgArea(cols.length ? cols : [c.a], rows, rows.map(y => (cols.length ? cols : [c.a]).map(x => String(x * y))), {rmin: 66})), sl: c}; };
const MGL_AMW = {explore: ["Let's work out 23 × {b}.", 'Split 23 into tens and ones.'],
  name: ['{tp} × {b} = {p1}. {o} × {b} = {p2}.', '{p1} + {p2} = {n}.', 'Split the number into parts. Multiply each part, then add.'],
  check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], remember: ['Remember this one?']};
const MGL_AMR = {tens0: ['I worked a tens part as ones. A tens part ends in zero.'], part: ['I left out a part. Add every part together.']};
mglL('amod1', 'Area Models', 4, {bugs: ['tens0', 'part'], q: mglAmod(1), togQ: mglAmodTog(1), exp: mglAmodExp('amod1', [4]), name: mglAmodName([4]), warm: mglWarmFact('amod1')},
  {idea: 'Split the number into parts. Multiply each part, then add.', home: 'Ask {name}: "How can you split 34 to work out 34 × 6?"',
    beats: Object.assign({together: ['Build the area model. Split the top number.', 'What goes in the box?', 'No picture now. Split it in your head.'],
      show: ['The factory builds big orders. Multiply with an area model.', 'One more order to work out.']}, MGL_AMW), reasons: MGL_AMR});
mglL('amod2', 'Area Models 2 by 2', 4, {bugs: ['part', 'tens0'], q: mglAmod(2), togQ: mglAmodTog(2), exp: mglAmodExp('amod2', [10, 2]), name: mglAmodName([10, 2]), warm: mglWarmFact('amod2')},
  {idea: 'Split both numbers into parts. Multiply each part, then add all four.', home: 'Ask {name}: "What four parts make 23 × 14?"',
    beats: Object.assign({together: ['Build the area model. Split the top number.', 'Find the part. Tap it.', 'No picture now. Split it in your head.'],
      show: ['The factory needs bigger orders. Multiply both numbers.', 'One more big order.']}, MGL_AMW), reasons: MGL_AMR});

/* == 3b. The hundred grid: hgrid1 (grade 4: tenths and hundredths), hgrid2 (grade 6: percents) == */
const mglDecSay = v => mgDecRead(String(v));
mglL('hgrid1', 'Hundred Grids', 4, {bugs: ['dzero', 'place'],
  q: (st, r) => {
    const D = MGL_L.find(x => x.id == 'hgrid1'), x = r(), n = x < .3 ? 10 * lsRi(r, 1, 9) : x < .45 ? lsRi(r, 1, 9) : mglNo10(r, 11, 99), d = mgDec(n), t = Math.floor(n / 10), h = n % 10;
    const dz = n < 10 ? `0.${n}` : h == 0 ? `0.0${t}` : t != h ? `0.${h}${t}` : null, bug = Object.assign({place: [String(n)]}, dz ? {dzero: [dz]} : {});
    const hint = {k: 'text', s: 'Each row is one tenth. Each small square is one hundredth.'};
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mglgrid', m: {pct: 0}, eq: 'value', ans: d, ansSay: `${d}, ${mgDecSay(n)}`, bug: {}, hint, vsay: mglDecSay,
      html: mglCap(`Shade ${d}.`), say: `Shade ${mgDecRead(d)}.`});
    if (st == 1) return mglQ(D, 1, {kind: 'num', pad: 'dec', eq: 'value', ans: d, bug, hint, vsay: mglDecSay,
      html: mglPic(mgGrid(n)) + mglCap('The whole grid is 1. What decimal is shaded?') + mglEq(SLOT), say: 'The whole grid is 1. What decimal is shaded?'});
    const tx = qN(n, 'hundredth');
    return mglQ(D, 2, {kind: 'num', pad: 'dec', eq: 'value', ans: d, bug, hint: {k: 'text', s: 'Hundredths need two places after the point.'}, vsay: mglDecSay,
      html: mglCap(`Write ${tx} as a decimal.`) + mglEq(SLOT), say: `Write ${tx} as a decimal.`});
  },
  exp: () => ({q: mglQ(MGL_L.find(x => x.id == 'hgrid1'), 0, {kind: 'make', model: 'mglgrid', m: {pct: 0}, eq: 'value', ans: '0.23',
    html: mglEq('0.23') + mglCap('Shade 0.23 on the grid.'), say: 'Shade 0.23 on the grid.'}), nudge: 'Not 0.23 yet. Count the rows and the squares.',
  react: v => { const n = Math.round(k2Val(v) * 100); return {ctx: {n, d: mgDec(n), t: Math.floor(n / 10), h: n % 10}, lines: []}; }}),
  name: c => ({html: mglPic(mgGrid(c.n)) + mglEq(c.d), sl: c})},
{idea: 'Each row is one tenth. Each small square is one hundredth.', home: 'Ask {name}: "Which is more, 0.4 or 0.35? How do you know?"',
  beats: {explore: ['Each row is a tenth. Each small square is a hundredth.', 'Shade 0.23 on the grid.'],
    name: ['{t} rows and {h} squares make {d}.', 'Each row is one tenth. Each small square is one hundredth.'],
    together: ['Shade the grid to show the decimal.', 'Look at the grid. Write the decimal.', 'No grid now. Picture the rows and squares.'],
    check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], show: ['The desert map uses hundred grids. Write each decimal.', 'One more decimal for the map.']},
  reasons: {dzero: ['Tenths come first after the point. Hundredths come next.'], place: ['That is the number of squares. A decimal needs its point.']}});
mglL('hgrid2', 'Percent Grids', 6, {bugs: ['pctLeft', 'pctCat'],
  q: (st, r) => {
    const D = MGL_L.find(x => x.id == 'hgrid2'), p = r() < .3 ? mglPk(r, [5, 10, 20, 25, 40, 50, 60, 75]) : lsRi(r, 3, 97), vs = v => `${v} percent`;
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mglgrid', m: {pct: 1}, eq: 'value', ans: p, ansSay: `${p} percent`, bug: {pctLeft: [100 - p]}, vsay: vs,
      hint: {k: 'text', s: `The grid has 100 squares. Each row is 10.`}, html: mglCap(`Shade ${p}% of the grid.`), say: `Shade ${p} percent of the grid.`});
    if (st == 1) { const not = r() < .35, ans = not ? 100 - p : p, t = `What percent of the grid is${not ? ' not' : ''} shaded?`;
      return mglQ(D, 1, {kind: 'num', ans, bug: {pctLeft: [100 - ans]}, vsay: vs, hint: {k: 'text', s: not ? 'The whole grid is 100%. Count the white squares.' : 'Count the shaded squares: full rows of 10 first.'},
        html: mglPic(mgGrid(p)) + mglCap(t) + mglEq(`${SLOT} %`), say: t}); }
    const [n, d] = mglPk(r, MG_PFR), pc = n * 100 / d, cat = +(String(n) + String(d));
    return mglQ(D, 2, {kind: 'num', ans: pc, bug: Object.assign({pctLeft: [100 - pc]}, cat < 100 && cat != pc ? {pctCat: [cat]} : {}), vsay: vs,
      hint: {k: 'text', s: `Make the bottom 100: ${d} × ? = 100. Multiply the top by the same number.`},
      html: mglCap(`${fcFr(n, d)} of a grid is shaded. What percent is that?`) + mglEq(`${SLOT} %`), say: `${skyFcSay(n, d)} of a grid is shaded. What percent is that?`});
  },
  exp: () => ({q: mglQ(MGL_L.find(x => x.id == 'hgrid2'), 0, {kind: 'make', model: 'mglgrid', m: {pct: 1}, eq: 'value', ans: 23,
    html: mglEq('23%') + mglCap('Shade 23% of the grid.'), say: 'Shade 23 percent of the grid.'}), nudge: 'Not 23% yet. Count the squares.', react: v => ({ctx: {p: +v}, lines: []})}),
  name: c => ({html: mglPic(mgGrid(c.p)) + mglEq(`${c.p}%`), sl: c})},
{idea: 'Percent means out of a hundred.', home: 'Ask {name}: "Is 3/4 the same as 75%? How do you know?"',
  beats: {explore: ['The grid has 100 squares.', 'Shade 23% of the grid.'], name: ['{p} squares out of 100 is {p}%.', 'Percent means out of a hundred.'],
    together: ['Shade the grid to show the percent.', 'Look at the grid. Write the percent.', 'No grid now. Make it out of a hundred.'],
    check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], show: ['Sky City lights some windows. Find each percent.', 'One more for Sky City.']},
  reasons: {pctLeft: ['That is the part left over. Count the part asked for.'], pctCat: ['Not two numbers stuck together. Make it out of a hundred.']}});

/* == 3c. Double number lines: dnl1 (grade 6: ratios and rates), dnl2 (grade 6: percents) == */
const MGL_RATE = [{t: ['cups', 'lemons'], s: (a, b) => `${qN(a, 'cup')} of lemonade ${a == 1 ? 'uses' : 'use'} ${qN(b, 'lemon')}.`},
  {t: ['laps', 'minutes'], s: (a, b) => `A runner does ${qN(a, 'lap')} in ${qN(b, 'minute')}.`},
  {t: ['boxes', 'muffins'], s: (a, b) => `${qN(a, 'box', 'boxes')} ${a == 1 ? 'holds' : 'hold'} ${qN(b, 'muffin')}.`},
  {t: ['tickets', 'dollars'], s: (a, b) => `${qN(a, 'ticket')} ${a == 1 ? 'costs' : 'cost'} ${qN(b, 'dollar')}.`}];
mglL('dnl1', 'Double Number Lines', 6, {bugs: ['addRat', 'ratSwap'],
  q: (st, r) => {
    const D = MGL_L.find(x => x.id == 'dnl1'), c = mglPk(r, MGL_RATE), n = 5, k = lsRi(r, 2, n);
    let a, b; do { a = lsRi(r, 1, 5); b = lsRi(r, 2, 9); } while (a == b || skyGcd(a, b) != 1);
    const [t0, t1] = c.t, bug = {addRat: [a * k + (b - a)], ratSwap: [a * k]}, hint = {k: 'text', s: `Each jump adds ${a} on top and ${b} below. ${qN(k, 'jump')}: ${k} × ${b}.`};
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mgldnl', m: {a, b, n, names: c.t}, eq: 'value', ans: a * k, ansSay: `${qN(k, 'jump')}: ${a * k} ${t0} and ${b * k} ${t1}`, bug: {},
      hint: {k: 'text', s: `Each jump adds ${a} on the top line.`}, html: mglCap(`${c.s(a, b)} Add jumps until the top line shows ${a * k}.`), say: `${c.s(a, b)} Add jumps until the top line shows ${a * k}.`});
    const ask = `How many ${t1} go with ${a * k} ${t0}?`;
    if (st == 1) return mglQ(D, 1, {kind: 'num', ans: b * k, bug, hint,
      html: mglCap(c.s(a, b)) + mglPic(mgDnl(Array.from({length: n + 1}, (_, j) => String(a * j)), Array.from({length: n + 1}, (_, j) => (j == k ? '?' : String(b * j))), n, {names: c.t})) + mglCap(ask) + mglEq(SLOT),
      say: `${c.s(a, b)} ${ask}`});
    return mglQ(D, 2, {kind: 'num', ans: b * k, bug, hint, html: mglCap(`${c.s(a, b)} ${ask}`) + mglEq(SLOT), say: `${c.s(a, b)} ${ask}`});
  },
  exp: () => ({q: mglQ(MGL_L.find(x => x.id == 'dnl1'), 0, {kind: 'make', model: 'mgldnl', m: {a: 2, b: 3, n: 5, names: ['cups', 'lemons']}, eq: 'value', ans: 6,
    html: mglCap('2 cups of lemonade use 3 lemons.') + mglCap('How many lemons for 6 cups? Add jumps until the top line shows 6.'), say: 'Add jumps until the top line shows 6 cups.'}),
  nudge: 'Look at the top line. Stop at 6 cups.',
  react: v => { const k = Math.round(+v / 2); return {ctx: {k, top: 2 * k, bot: 3 * k}, lines: []}; }}),
  name: c => ({html: mglPic(mgDnl(Array.from({length: 6}, (_, j) => (j <= c.k ? String(2 * j) : '')), Array.from({length: 6}, (_, j) => (j <= c.k ? String(3 * j) : '')), 5, {names: ['cups', 'lemons']})), sl: c})},
{idea: 'Both lines take the same jumps. Multiply both lines by the same number.', home: 'Ask {name}: "2 cups use 3 lemons. How many lemons for 8 cups?"',
  beats: {explore: ['2 cups of lemonade use 3 lemons. How many lemons for 6 cups?', 'Add jumps until the top line shows 6 cups.'],
    name: ['{k} jumps: {top} on top, {bot} below.', 'Both lines take the same jumps. Multiply both lines by the same number.'],
    together: ['Build the double number line.', 'Use the double number line. Find the box.', 'No line now. Count the jumps in your head.'],
    check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], show: ['Sky City runs a lemonade stand. Use equal jumps.', 'One more for the stand.']},
  reasons: {addRat: ['I added the same amount. Both lines grow by multiplying.'], ratSwap: ['I read the wrong line. Use the line the question asks about.']}});
mglL('dnl2', 'Percent Number Lines', 6, {bugs: ['pctNum', 'pctLeft'],
  q: (st, r) => {
    const D = MGL_L.find(x => x.id == 'dnl2'), n = mglPk(r, [4, 5, 10]), s = 100 / n, u = lsRi(r, 2, n == 10 ? 9 : 15), W = u * n, k = lsRi(r, 1, n - 1), p = k * s;
    const bug = {pctNum: [p], pctLeft: [W - u * k]}, hint = {k: 'text', s: `100% is ${W}. One jump is ${W} ÷ ${n}. Then count ${qN(k, 'jump')}.`};
    if (st == 0) return mglQ(D, 0, {kind: 'make', model: 'mgldnl', m: {a: s, b: u, n, pct: 1, names: ['percent', 'amount']}, eq: 'value', ans: p, ansSay: `${p} percent, ${u * k}`, bug: {}, vsay: v => `${v} percent`,
      hint: {k: 'text', s: `Each jump is ${s}%.`}, html: mglCap(`100% is ${W}. Add jumps to reach ${p}%.`), say: `100 percent is ${W}. Add jumps to reach ${p} percent.`});
    const t = `What is ${p}% of ${W}?`;
    if (st == 1) {
      const top = Array.from({length: n + 1}, (_, j) => (n == 10 && j % 2 && j != 5 && j != k ? '' : j * s + '%')), bot = Array.from({length: n + 1}, (_, j) => (j == 0 ? '0' : j == n ? String(W) : j == k ? '?' : ''));
      return mglQ(D, 1, {kind: 'num', ans: u * k, bug, hint, html: mglPic(mgDnl(top, bot, n, {names: ['percent', 'amount']})) + mglCap(t) + mglEq(SLOT), say: MGL_SPK(t)});
    }
    return mglQ(D, 2, {kind: 'num', ans: u * k, bug, hint, html: mglCap(t) + mglEq(SLOT), say: MGL_SPK(t)});
  },
  exp: () => ({q: mglQ(MGL_L.find(x => x.id == 'dnl2'), 0, {kind: 'make', model: 'mgldnl', m: {a: 25, b: 5, n: 4, pct: 1, names: ['percent', 'amount']}, eq: 'value', ans: 50,
    html: mglCap('100% is 20. What is 50% of 20?') + mglCap('Add jumps until the top line shows 50%.'), say: 'Add jumps until the top line shows 50 percent.'}),
  nudge: 'Look at the top line. Stop at 50%.',
  react: v => { const p = +v; return {ctx: {p, w: 20, v: p / 5}, lines: []}; }}),
  name: c => ({html: mglPic(mgDnl(Array.from({length: 5}, (_, j) => (j * 25 <= c.p ? j * 25 + '%' : '')), Array.from({length: 5}, (_, j) => (j * 25 <= c.p ? String(5 * j) : '')), 4, {names: ['percent', 'amount']})), sl: c})},
{idea: 'The whole is 100%. Equal jumps on one line are equal jumps on the other.', home: 'Ask {name}: "What is 25% of 40? Can you draw it?"',
  beats: {explore: ['100% is 20. What is 50% of 20?', 'Add jumps until the top line shows 50%.'],
    name: ['{p}% of {w} is {v}.', 'The whole is 100%. Equal jumps on one line are equal jumps on the other.'],
    together: ['Build the percent line.', 'Use the line. Find the amount.', 'No line now. Find the percent of the number.'],
    check: ['My turn. Check my work.', 'I think it is {ans}. Am I right?'], show: ['Galaxy Core tracks its fuel in percents. Find each amount.', 'One more fuel check.']},
  reasons: {pctNum: ['That is the percent, not the amount. Read the bottom line.'], pctLeft: ['That is the part left over. Start from zero.']}});

/* ---- registering: the lessons live (LESSONS), their stops on the map, the stops a child already reached kept open ---- */
function mglOn(D) {
  LS_DRAFTED[D.id] = D;
  let L;
  if (D.g < 3) L = lsEnable(D.id, D.W);
  else { D.band = '35'; if (!LS_B35.includes(D.id)) LS_B35.push(D.id); L = lsEnable3(D.id, D.W); }
  return L && Object.assign(L, {g: D.g, togQ: D.togQ, spk: MGL_SPK, mgl: 1, noPlay: 1}); // noPlay: Explore opens with its own lines (owner feedback 2026-12-10)
}
// the lessons the engine can run now (teach and teach12; the grade 3 up ones also teach35); once this part's stops are in
function mglReg() {
  // (called from the lesson parts too, which may run before this part's own lines or 58m-mgap.js's MGF are declared: a check of a
  // let/const not yet declared throws, so the whole check is guarded)
  try { if (!MGL_W1 || !MGF || !MGL_L.length || typeof LESSONS == 'undefined' || typeof lsEnable != 'function') return 0; } catch (e) { return 0; }
  Object.assign(K2MM, MGL_MODELS);
  for (const c in MGL_BUGS) if (!BUGS[c]) BUGS[c] = MGL_BUGS[c];
  if (typeof LSREP != 'undefined') for (const c in MGL_NOTE) if (!LSREP.NOTE[c]) LSREP.NOTE[c] = MGL_NOTE[c];
  let n = 0;
  for (const D of MGL_L) if (!LESSONS[D.id] && (D.g < 3 || typeof lsEnable3 == 'function')) {
    if (D.g >= 3) for (const c in MGL_WHY) if (!LS_WHY[c]) LS_WHY[c] = MGL_WHY[c];
    if (mglOn(D)) n++;
  }
  return n;
}
/* once per save (S.mglK): a lesson stop now waits in front of each of these stops; every one the child could already play because of
   their own progress (the stop before it passed, the first stop after a skipped world, or a later stop of its world passed) and has not
   passed is kept open (S.lsOpen), as migrations 6 to 10 did for the lessons before. Under PLAY.mig (nothing locked by the Play app's free
   sample), as a migration. Idempotent; never throws; removes nothing. true when S was changed (saved with the app's next save) */
function mglKeep() {
  if (!MGL_W1 || typeof S == 'undefined' || !S || S.mglK) return false;
  const ids = new Set(MGL_IDS), o = S.lsOpen && typeof S.lsOpen == 'object' && !Array.isArray(S.lsOpen) ? S.lsOpen : {}, P = typeof PLAY != 'undefined' ? PLAY : null;
  if (P) P.mig++;
  try {
    if (NODES.math && S.maps && S.maps.math) NODES.math.forEach((n, i) => { try { const a = NODES.math[i - 1];
      if (ids.has(nid(n)) && !passed('math', i) && unlocked('math', i) && (a && (passed('math', i - 1) || a.wi !== n.wi && worldSkipped('math', a.wi)) || stopBehind('math', i))) o[nid(n)] = 1; } catch (e) {} });
  } finally { if (P) P.mig--; }
  if (Object.keys(o).length) S.lsOpen = o;
  S.mglK = 1; // not saved here: the next save keeps it; a session that ends first runs this again on the same progress (the same stops)
  return true;
}
// called by mgApply once the practice stops are in
function mglApply() {
  if (!MGL_W1) return;
  for (const id of MGL_IDS) LS_STOPS.math.add(id);
  mglKeep();
  mglReg();
}
/* ---------- MATH-GAPS: three gaps a learning-research review found in Math, as new stops (lazy part mgap) ----------
   1. What "=" means (grades 1-3): eqs 1-3. The equals sign as "the same amount on both sides", not "the answer comes next": true or
      false equations (5 = 5, 3 + 2 = 4 + 1, 7 = 3 + 4), a missing number in any place (8 = ? + 3, 4 + ? = 3 + 5), balance pictures
      (a make model: put counters on one pan until the beam is level).
   2. "Times as many" (grades 3-4): tmul 1-2. Multiplicative comparison stories with bar pictures, all three ways round (find the
      bigger amount, the smaller amount, how many times), a bar to build (make model mgtape), bar pictures to pick.
   3. Visual models (grades 4-6): amod 1-2 (the area model and partial products), hgrid 1-2 (a hundred grid for decimals and
      percents, a make model that shades rows and squares), dnl 1-2 (double number lines for ratios, rates and percents; tap a spot).
   Every child-facing sentence here is new and waits for the owner: the stops reach a child only with MG_W1 (42p-mgapon.js; preview
   ?mathgapswords=1 on localhost, 127.0.0.1 and *.vercel.app). With it off the math map never loads this part, so nothing here runs.
   With it on, the math map loads the part (46-home.js) and mgApply() adds the skills and stops once (inserted after a stop of their
   world, past the Play app's free sample), then the map is drawn again. A stop is saved by its id, so no stars move; a running
   round's G.node and the world picked in the strip are moved to match (as disc46Apply, 52z-disc46.js).
   Generators are deterministic by seed (rnd() only), wrong choices come from real mistakes, and q.why holds a short, kind line for
   the likely mistake behind a wrong answer (KINDS2-D: shown on the first miss). Checked by tools/test.js "MATH-GAPS". */
let MGF = 0; // 1 once mgApply has added the stops

// ---- shared helpers ----
const MG_OPW = {'+': 'plus', '−': 'minus', '×': 'times', '÷': 'divided by'};
const mgOp = (a, op, b) => (op == '+' ? a + b : op == '−' ? a - b : op == '×' ? a * b : a / b);
// spoken form of a text with symbols: 3 + 2 = ? -> 3 plus 2 equals what number
const mgSay = s => String(s).replace(/<[^>]+>/g, '').replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/ × /g, ' times ')
  .replace(/ ÷ /g, ' divided by ').replace(/ = /g, ' equals ').replace(/\?/g, 'what number');
// a step hint from [picture, head, text] rows (the hint panel shows one step at a time; never the final answer)
const mgHint = rows => ({k: 'steps', w: 0, steps: rows.map(([pic, head, text]) => ST.step(pic || '', head, text, null, mgSay((head ? head + ' ' : '') + text).replace(/what number/g, 'what')))});
/* tap targets as real buttons over a picture (the KINDS2 line kind's way: the picture is a picture, the controls are controls): each spot
   {v, l, x, y, w, h} in the picture's units, placed in percent so it follows the picture's size; class tp draws the tick and cross badges */
const mgTapWrap = (svg, W, H, spots) => !spots.length ? svg : `<div class="mgtw">${svg}${spots.map(t => `<button type="button" class="tp mgtb" data-v="${t.v}" aria-label="${t.l}" style="left:${(100 * t.x / W).toFixed(2)}%;top:${(100 * t.y / H).toFixed(2)}%;width:${(100 * t.w / W).toFixed(2)}%;height:${(100 * t.h / H).toFixed(2)}%"></button>`).join('')}</div>`;
const mgSvg = (name, w, h, body, label, tap) => `<svg class="viz viz-${name}${tap ? ' vi' : ''}" viewBox="0 0 ${w} ${h}" style="--vw:${w}" role="${tap ? 'group' : 'img'}" aria-label="${label}">${body}</svg>`;
const mgQbox = (x, y, w = 30, h = 28) => `<rect class="vq" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="7"/><text class="vqt" x="${x}" y="${y + 6}">?</text>`;
const mgTxt = (x, y, t, cls) => (t === '?' ? mgQbox(x, y - 6) : t === '' || t == null ? '' : `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}">${t}</text>`);
// q.why only where KINDS2-D shows it (num, choice, line); a key a child cannot type (a negative number) is left out
const mgWhy = (q, w) => k2WhySet(q, Object.fromEntries(Object.entries(w).filter(([k]) => !/^-/.test(k))));
const MG_NAMES = ['Ana', 'Sam', 'Leo', 'Mia', 'Kai', 'Zoe', 'Ben', 'Ivy', 'Max', 'Lily'];
const mgTwo = () => { const a = notMe(pick(MG_NAMES), MG_NAMES); let b; do b = notMe(pick(MG_NAMES), MG_NAMES); while (b == a); return [a, b]; }; // R7-B fix 3

/* ======== 1. What "=" means: eqs 1 (grade 1, to 10, +), 2 (grade 2, to 20, + and −), 3 (grade 3, × and ÷ facts) ======== */
// an expression {t: text, v: value} of the level with value v; one = a lone number
const MG_EQ = {1: {max: 10, ops: ['+']}, 2: {max: 20, ops: ['+', '−']}, 3: {max: 90, ops: ['×', '÷']}};
const mgEx = (t, v) => ({t, v});
function mgExpr(v, lv, not) { // an expression worth v, not the text `not`
  for (let k = 0; k < 40; k++) {
    const op = pick(MG_EQ[lv].ops);
    let a, b;
    if (op == '+') { if (v < 2) continue; a = R(1, v - 1); b = v - a; }
    else if (op == '−') { b = R(1, MG_EQ[lv].max - v); if (b < 1) continue; a = v + b; }
    else if (op == '×') { const fs = []; for (let x = 2; x <= 10; x++) if (v % x == 0 && v / x >= 2 && v / x <= 10) fs.push(x); if (!fs.length) continue; a = pick(fs); b = v / a; }
    else { b = R(2, 9); a = v * b; if (a > 90 || v > 10) continue; }
    const t = `${a} ${op} ${b}`;
    if (t != not) return mgEx(t, v);
  }
  return mgEx(String(v), v);
}
// a value the level can write in two different ways (lv 3: a product with two factor pairs, or a quotient)
function mgVal(lv) {
  if (lv == 1) return R(3, 10);
  if (lv == 2) return R(5, 18);
  return pick([12, 16, 18, 20, 24, 30, 36, 40]);
}
// one equation of the level: [left, right, true?, kind] (kind names the mistake a wrong verdict would show)
function mgEquation(lv, truth) {
  const v = mgVal(lv), r = rnd();
  if (truth) {
    if (r < .15) return [mgEx(String(v), v), mgEx(String(v), v), true, 'same'];
    if (r < .45) { const e = mgExpr(v, lv); return [mgEx(String(v), v), e, true, 'back']; }
    if (r < .85) { const e1 = mgExpr(v, lv), e2 = mgExpr(v, lv, e1.t); if (e2.t != e1.t && e2.t != String(v)) return [e1, e2, true, 'both']; }
    const e = mgExpr(v, lv); return [e, mgEx(String(v), v), true, 'fwd'];
  }
  if (r < .45) { // the running total: 4 + 1 = 5 + 2 (4 + 1 is 5, so it "looks" right)
    const vt = lv == 3 ? v : Math.min(v, MG_EQ[lv].max - 1), e = mgExpr(vt, lv), d = lv == 3 ? R(2, 6) : R(1, Math.min(4, MG_EQ[lv].max - vt));
    return [e, mgEx(`${vt} + ${d}`, vt + d), false, 'trap'];
  }
  if (lv == 3) { // one group too many: 4 × 6 = 4 × 7, or 24 = 4 × 7
    const e = mgExpr(v, 3), [x, , y] = e.t.split(' ').map(Number), up = y < 10 && (x == 10 || coin()), dn = x == 10 && y == 10, off = dn ? mgEx(`${x} × ${y - 1}`, x * (y - 1)) : mgEx(up ? `${x} × ${y + 1}` : `${x + 1} × ${y}`, up ? x * (y + 1) : (x + 1) * y); // factors stay 10 or less
    return r < .75 ? [e, off, false, 'near'] : [mgEx(String(v), v), off, false, 'backF'];
  }
  const w = v + ((coin() || v < 4) && v < MG_EQ[lv].max ? 1 : -1);
  if (r < .75) { const e1 = mgExpr(v, lv), e2 = mgExpr(w, lv); return [e1, e2, false, 'near']; }
  const e = mgExpr(w, lv); return [mgEx(String(v), v), e, false, 'backF'];
}
const mgEqText = (L, Rr) => `${L.t} = ${Rr.t}`;
function mgEqsTF(lv) {
  const [L, Rr, ok, kind] = mgEquation(lv, coin()), eq = mgEqText(L, Rr), ans = ok ? 'True' : 'False';
  const q = {kind: 'choice', cls: 'mgtf', choices: [{v: 'True', l: 'True'}, {v: 'False', l: 'False'}], ans,
    html: `<div class="sub">True or false?</div><div class="eq">${eq}</div>`, say: `${mgSay(eq)}. True or false?`,
    hint: mgHint([['', 'Left side:', L.t == String(L.v) ? `The left side is ${L.t}.` : `Work out the left side: ${L.t} = ?`],
      ['', 'Right side:', Rr.t == String(Rr.v) ? `The right side is ${Rr.t}.` : `Work out the right side: ${Rr.t} = ?`],
      ['', 'Same amount?', 'The = sign means both sides are the same amount. Are they?']]),
    label: `eqs tf ${eq}`};
  const w = {same: `${L.t} is the same amount as ${Rr.t}. Nothing has to be added for = to be true.`,
    back: `The = sign does not mean "the answer comes next". ${L.t} is the same amount as ${Rr.t}.`,
    both: 'Work out both sides. When they make the same amount, it is true.',
    fwd: 'Work out the left side. Is it the same amount as the right side?',
    trap: `${L.t} is ${L.v}, but the other side is ${Rr.t}. That is ${Rr.v}, not ${L.v}.`,
    near: `Work out each side. ${L.t} is ${L.v}, and ${Rr.t} is ${Rr.v}. Not the same amount.`,
    backF: `Work out ${Rr.t}. It is ${Rr.v}, not ${L.v}.`}[kind];
  return mgWhy(q, {[ok ? 'False' : 'True']: w});
}
function mgEqsSort(lv) {
  const out = [], seen = new Set();
  const want = shuffle([true, true, false, false]);
  for (const t of want) {
    let e;
    for (let k = 0; k < 20; k++) { e = mgEquation(lv, t); if (!seen.has(mgEqText(e[0], e[1]))) break; }
    seen.add(mgEqText(e[0], e[1]));
    out.push(e);
  }
  const items = out.map(([L, Rr, ok]) => ({l: mgEqText(L, Rr), b: ok ? 't' : 'f', say: mgSay(mgEqText(L, Rr))}));
  const q = k2Sort({bins: [{v: 't', l: 'True'}, {v: 'f', l: 'False'}], items,
    html: '<div class="sub">Sort them. Is each one true or false?</div>', say: 'Sort them. Is each one true or false?',
    hint: 'Work out both sides of each one. The same amount on both sides means true.',
    label: 'eqs sort ' + items.map(c => c.l.replace(/ /g, '')).sort().join(',')});
  q.hint = mgHint([['', 'One at a time:', 'Work out both sides of each one.'], ['', 'Same amount?', 'The same amount on both sides means true. A different amount means false.']]);
  return q;
}
// a missing number anywhere: tokens [a, op, b, '=', c, op2, d] with one '?'
function mgEqsMiss(lv) {
  const v = mgVal(lv);
  const shape = pick(lv == 1 ? ['L', 'R1', 'R2', 'B1', 'B2', 'B2'] : ['L', 'R1', 'R2', 'B1', 'B2', 'B2', 'B3']);
  const e1 = mgExpr(v, lv);
  if (e1.t == String(v)) return mgEqsTF(lv);
  const [a, op, b] = e1.t.split(' '), A = +a, B = +b;
  let text, ans, why = {};
  if (shape == 'L') { text = `? = ${e1.t}`; ans = v; }
  else if (shape == 'R1') { text = `${v} = ? ${op} ${b}`; ans = A;
    if (op == '+') why[v + B] = `${v} is the whole. Which number and ${b} make ${v}?`;
    else if (op == '−') why[v - B] = `? take away ${b} leaves ${v}. So ? is more than ${v}.`;
    else if (op == '×') why[v * B] = `The = means the same amount. ${v} is the same as ? groups of ${b}.`; }
  else if (shape == 'R2') { text = `${v} = ${a} ${op} ?`; ans = B; if (op == '+') why[v + A] = `${v} is the whole. ${a} and which number make ${v}?`; }
  else { // both sides are sums: 4 + ? = 3 + 5
    const e2 = mgExpr(v, lv, e1.t);
    if (e2.t == String(v)) return mgEqsTF(lv);
    const [c, op2, d] = e2.t.split(' ');
    const k = shape == 'B1' ? 0 : shape == 'B2' ? 2 : 4;
    const toks = [a, op, b, '=', c, op2, d], hid = k == 4 ? 6 : k;
    ans = +toks[hid];
    toks[hid] = '?';
    text = toks.join(' ');
    const other = hid < 3 ? e2 : e1;
    why[other.v] = `${other.t} is ${other.v}. That is the other side. Make this side ${other.v} too.`;
    const nums = toks.filter(x => /^\d+$/.test(x)).map(Number);
    if (op == '+' && op2 == '+') why[nums.reduce((s, x) => s + x, 0)] = 'Do not add all the numbers. Make both sides the same amount.';
  }
  const q = {kind: 'num', html: `<div class="sub">What number makes it true?</div><div class="eq">${text.replace('?', SLOT)}</div>`,
    say: `${k2Cap(mgSay(text))}?`, ans: String(ans),
    hint: mgHint([['', 'Same amount:', 'The = sign means both sides are the same amount.'],
      ['', 'The full side:', text.split(' = ').find(s => !s.includes('?')) + ' is how much? Work it out first.'],
      ['', 'The other side:', 'Which number makes the side with the box the same amount?']]),
    label: text};
  return mgWhy(q, why);
}
/* the balance: a beam on a stand, a pan at each end with counters (left: the first number blue, the second orange; right: the fixed
   counters blue, the ones the child adds orange) and the side's numbers under it. The beam tilts toward the heavier side. */
function mgPan(x, y, n1, n2, txt) {
  let c = '';
  const all = n1 + n2;
  for (let k = 0; k < all; k++) {
    const cx = x + (k % 5 - (Math.min(all, 5) - 1) / 2) * 15, cy = y - 9 - Math.floor(k / 5) * 15;
    c += `<circle class="${k < n1 ? 'v1' : 'v2'}" cx="${cx}" cy="${cy}" r="7"/>`;
  }
  return `<path class="vsr" d="M${x} ${y - 78}L${x - 42} ${y}M${x} ${y - 78}L${x + 42} ${y}"/><path class="vpan" d="M${x - 46} ${y}h92a46 14 0 0 1-92 0z"/>`
    + c + (txt ? `<text class="mgbt" x="${x}" y="${y + 38}">${txt}</text>` : '');
}
function mgBalance(L, Rr, o = {}) { // L, Rr: {n1, n2, t}, or {t} for words only (o.words); tilt by value
  const lv = o.lv != null ? o.lv : (L.n1 || 0) + (L.n2 || 0), rv = o.rv != null ? o.rv : (Rr.n1 || 0) + (Rr.n2 || 0);
  const tilt = o.level ? 0 : Math.sign(lv - rv), th = tilt * 8 * Math.PI / 180, cx = 160, py = 46, half = 104;
  const e = [[cx - half * Math.cos(th), py + half * Math.sin(th)], [cx + half * Math.cos(th), py - half * Math.sin(th)]].map(([x, y]) => [Math.round(x), Math.round(y)]);
  const pan = (P, [x, y]) => (P.t != null && P.n1 == null ? `<path class="vsr" d="M${x} ${y}L${x - 42} ${y + 78}M${x} ${y}L${x + 42} ${y + 78}"/><path class="vpan" d="M${x - 46} ${y + 78}h92a46 14 0 0 1-92 0z"/>`
    + `<rect class="${P === L ? 'vwl' : 'vwr'}" x="${x - 44}" y="${y + 40}" width="88" height="34" rx="8"/>${P.t.includes('?') ? mgQbox(x, y + 57, 34, 28) : `<text x="${x}" y="${y + 63}">${P.t}</text>`}`
    : mgPan(x, y + 78, P.n1, P.n2, P.t));
  const body = `<path class="vst" d="M${cx} ${py + 8}L${cx - 28} 186h56z"/>` + pan(L, e[0]) + pan(Rr, e[1])
    + `<path class="vbm" d="M${e[0][0]} ${e[0][1]}L${e[1][0]} ${e[1][1]}"/><circle class="vpin" cx="${cx}" cy="${py}" r="7"/>`;
  return mgSvg('mgbal', 320, o.words ? 196 : 206, body, 'balance scale');
}
// make: put counters on the right pan until both sides are the same (lv 1-2: sums only, at most 20 counters a side)
function mgEqsBal(lv) {
  const v = lv == 1 ? R(4, 10) : R(8, 18), a = R(1, v - 1), b = v - a, c = R(1, v - 1), need = v - c;
  return {kind: 'make', model: 'mgbal', m: {a, b, c, top: Math.min(20, v + 6) - c}, ans: String(need), eq: 'value',
    html: `<div class="sub">Make both sides the same amount. Put counters on the right.</div><div class="eq">${a} + ${b} = ${c} + ?</div>`,
    say: `Make both sides the same amount. ${a} plus ${b} equals ${c} plus what number? Put counters on the right side.`,
    ansSay: String(need),
    hint: mgHint([['', 'The left side:', `${a} + ${b} = ?`], ['', 'Level:', `The right side has ${c} already. How many more make it the same as the left side?`]]),
    label: `eqs bal ${a}+${b}=${c}+?`};
}
// lv 3: the balance with numbers on its pans, drawn level: which number keeps it level?
function mgEqsBal3() {
  const v = pick([12, 16, 18, 20, 24, 30, 36]), e1 = mgExpr(v, 3), e2 = mgExpr(v, 3, e1.t);
  if (e1.t == String(v) || e2.t == String(v)) return mgEqsMiss(3);
  const [c, op2, d] = e2.t.split(' '), t2 = `${c} ${op2} ?`;
  const q = {kind: 'num', html: `${mgBalance({t: e1.t}, {t: t2}, {level: 1, words: 1})}<div class="sub">The balance is level. What number is in the box?</div><div class="eq">${e1.t} = ${c} ${op2} ${SLOT}</div>`,
    say: `The balance is level. ${mgSay(e1.t)} equals ${c} ${MG_OPW[op2]} what number?`, ans: d,
    hint: mgHint([['', 'Level means same:', `Both sides weigh the same. ${e1.t} = ?`], ['', 'The box:', `${c} ${op2} which number makes that same amount?`]]),
    label: `eqs bal3 ${e1.t} = ${t2}`};
  return mgWhy(q, {[String(v)]: `${v} is what the left side makes. The box is only part of the right side: ${c} ${op2} ? = ${v}.`});
}
function mgEqs(lv) {
  const r = rnd();
  if (r < .3) return mgEqsTF(lv);
  if (r < .45) return mgEqsSort(lv);
  if (r < .75) return mgEqsMiss(lv);
  return lv == 3 ? mgEqsBal3() : mgEqsBal(lv);
}

/* ======== 2. "Times as many": tmul 1 (grade 3: 2 to 5 times, find the bigger or the smaller amount), 2 (grade 4: up to 10 times, all three ways) ======== */
const MG_THINGS = [['sticker', 'stickers'], ['shell', 'shells'], ['marble', 'marbles'], ['stamp', 'stamps'], ['card', 'cards'], ['rock', 'rocks'], ['book', 'books'], ['bead', 'beads']];
/* a bar picture: rows [{name, boxes, each (number or '?'), tot (number, '?' or null), long: one long box (no parts)}]; every box is the
   same width, so "3 times as many" is 3 boxes as long as the 1 box */
function mgTape(rows, o = {}) {
  const bw = o.bw || 40, X = 62, H = 34, gap = 16, maxB = Math.max(...rows.map(r => r.boxes));
  let body = '', y = 10;
  for (const [i, r] of rows.entries()) {
    body += `<text class="vta mgbt" x="${X - 6}" y="${y + 24}">${r.name}</text>`;
    if (r.long) body += `<rect class="${i ? 'vwl' : 'vwr'}" x="${X}" y="${y}" width="${r.boxes * bw}" height="${H}" rx="4"/>` + mgTxt(X + r.boxes * bw / 2, y + 23, r.each);
    else for (let k = 0; k < r.boxes; k++) body += `<rect class="${i ? 'vwl' : 'vwr'}" x="${X + k * bw}" y="${y}" width="${bw}" height="${H}" rx="4"/>` + mgTxt(X + k * bw + bw / 2, y + 23, r.each);
    if (r.tot != null) body += `<path class="vk" d="M${X + r.boxes * bw + 6} ${y + 2}h6v${H - 4}h-6"/>` + mgTxt(X + r.boxes * bw + 32, y + 23, r.tot);
    y += H + gap;
  }
  const w = X + maxB * bw + 56;
  return mgSvg('mgtape', w, y - gap + 10, body, 'bar picture');
}
function mgTmulNums(lv) {
  // never 2 and 2: "2 times as many" and "2 more" would both be right
  if (lv == 1) { const k = R(2, 5); return {k, u: R(k == 2 ? 3 : 2, k == 5 ? 9 : 10)}; }
  if (rnd() < .2) { const k = R(2, 4); return {k, u: R(13, 25)}; }
  const k = R(2, 9); return {k, u: R(k == 2 ? 3 : 2, 12)};
}
function mgTmul(lv) {
  const {k, u} = mgTmulNums(lv), B = k * u, [big, sm] = mgTwo(), [one, many] = pick(MG_THINGS);
  const n = x => qN(x, one, many), r = rnd(), pic = lv == 1 || coin();
  const tape = (each1, tot1, each2, tot2) => mgTape([{name: big, boxes: k, each: each1, tot: tot1}, {name: sm, boxes: 1, each: each2, tot: tot2}], {bw: k > 6 ? 30 : 40});
  const F = lv == 1 ? (r < .3 ? 'big' : r < .5 ? 'small' : r < .75 ? 'build' : 'pick') : (r < .2 ? 'big' : r < .4 ? 'small' : r < .6 ? 'times' : r < .75 ? 'build' : 'eq');
  if (F == 'big') {
    const t = `${sm} has ${n(u)}. ${big} has ${k} times as many ${many} as ${sm}. How many ${many} does ${big} have?`;
    const q = {kind: 'num', html: (pic ? tape(u, '?', u, null) : '') + `<div class="sub">${t}</div>` + `<div class="eq">${SLOT}</div>`, say: t, ans: String(B),
      hint: mgHint([['', `${k} times as many:`, `${big} has ${k} groups of what ${sm} has. Picture ${k} boxes, each the same as ${sm}'s box.`], ['', 'Multiply:', `${k} × ${u} = ?`]]),
      label: `tmul big ${u}x${k} ${one}`};
    return mgWhy(q, {[u + k]: `${k} times as many is not ${k} more. ${big} has ${k} groups of ${u}.`, [u]: `${u} is what ${sm} has. ${big} has ${k} times as many.`});
  }
  if (F == 'small') {
    const t = `${big} has ${n(B)}. That is ${k} times as many as ${sm} has. How many ${many} does ${sm} have?`;
    const q = {kind: 'num', html: (pic ? tape('?', B, '?', null) : '') + `<div class="sub">${t}</div>` + `<div class="eq">${SLOT}</div>`, say: t, ans: String(u),
      hint: mgHint([['', 'Who has more?', `${big} has more. ${big}'s ${B} is ${k} equal groups, and ${sm} has one of them.`], ['', 'Divide:', `${B} ÷ ${k} = ?`]]),
      label: `tmul small ${B}/${k} ${one}`};
    return mgWhy(q, {[B * k]: `${sm} has fewer than ${big}. Split ${B} into ${k} equal groups.`, [B - k]: `${k} times as many is not ${k} more. Split ${B} into ${k} equal groups.`, [B + k]: `${sm} has fewer than ${big}. Split ${B} into ${k} equal groups.`});
  }
  if (F == 'times') {
    const t = `${big} has ${n(B)}. ${sm} has ${n(u)}. How many times as many ${many} does ${big} have as ${sm}?`;
    const q = {kind: 'num', html: (pic ? mgTape([{name: big, boxes: k, each: '', tot: B, long: 1}, {name: sm, boxes: 1, each: u}], {bw: k > 6 ? 30 : 40}) : '') + `<div class="sub">${t}</div><div class="eq">${SLOT} times</div>`,
      say: t, ans: String(k),
      hint: mgHint([['', 'Groups:', `How many groups of ${u} make ${B}?`], ['', 'Divide:', `${B} ÷ ${u} = ? Or: ${u} × ? = ${B}`]]),
      label: `tmul times ${B}/${u} ${one}`};
    return mgWhy(q, {[B - u]: `${B - u} is how many more. How many groups of ${u} make ${B}?`});
  }
  if (F == 'build') {
    const t = `${sm} has ${n(u)}. ${big} has ${k} times as many. Make ${big}'s bar.`;
    return {kind: 'make', model: 'mgtape', m: {u, big, sm}, ans: String(B), eq: 'value', ansSay: `${k} boxes of ${u}, ${B}`,
      html: `<div class="sub">${t}</div>`, say: t,
      hint: mgHint([['', 'Same size:', `Each box is the same as ${sm}'s box, ${u}.`], ['', 'How many boxes?', `${k} times as many means ${k} boxes.`]]),
      label: `tmul build ${u}x${k}`};
  }
  if (F == 'pick') { // which bar picture shows it? the right one; "k more" (k small squares added); the names swapped
    // one size for all three (the bars compare across pictures), the names above the bars so a 144 px wide choice still draws them at 16 px
    const BW = 24, pic = (rows, i) => mgSvg('mgtape', 5 * BW + 16, 128, rows.map((r, j) => {
      const y = 4 + j * 64, cl = j ? 'vwl' : 'vwr';
      return `<text class="vts mgbt" x="8" y="${y + 20}">${r.name}</text>`
        + Array.from({length: r.boxes}, (_, m) => `<rect class="${cl}" x="${8 + m * BW}" y="${y + 26}" width="${BW}" height="30" rx="4"/>`).join('')
        + Array.from({length: r.extra || 0}, (_, m) => `<rect class="${cl}" x="${10 + BW + m * 10}" y="${y + 46}" width="8" height="10" rx="2"/>`).join('');
    }).join(''), 'bar picture ' + 'ABC'[i]);
    const kinds = shuffle([['times', [{name: big, boxes: k}, {name: sm, boxes: 1}]], ['more', [{name: big, boxes: 1, extra: k}, {name: sm, boxes: 1}]], ['swap', [{name: big, boxes: 1}, {name: sm, boxes: k}]]]);
    const ch = kinds.map(([v, rows], i) => ({v, l: pic(rows, i), h: true}));
    const t = `Which picture shows this? ${big} has ${k} times as many ${many} as ${sm}.`;
    const q = {kind: 'choice', cls: 'mgpics', choices: ch, ans: 'times', html: `<div class="sub">${t}</div>`, say: t,
      hint: mgHint([['', 'Who has more?', `${big} has more, so ${big}'s bar is longer.`], ['', `${k} times:`, `${big}'s bar is ${k} boxes, each the same size as ${sm}'s box.`]]),
      label: `tmul pick ${k} ${big} ${sm}`};
    return mgWhy(q, {more: `That picture shows ${k} more, not ${k} times as many. ${k} times as many is ${k} same-size boxes.`, swap: `Look at who has more. ${big} has more, so ${big} has the long bar.`});
  }
  // eq: which equation fits the story?
  const fwd = coin();
  const t = fwd ? `${sm} has ${n(u)}. ${big} has ${k} times as many. Which one finds how many ${big} has?`
    : `${big} has ${n(B)}. That is ${k} times as many as ${sm} has. Which one finds how many ${sm} has?`;
  const good = fwd ? `${k} × ${u} = ?` : `${k} × ? = ${B}`;
  const bad = fwd ? [`${u} + ${k} = ?`, `${u} ÷ ${k} = ?`, `${k} × ? = ${u}`] : [`${B} × ${k} = ?`, `${B} − ${k} = ?`, `${B} + ${k} = ?`];
  const ch = shuffle([good, ...bad].map(x => ({v: x, l: x})));
  const q = {kind: 'choice', cls: 'wide', choices: ch, ans: good, html: `<div class="sub">${t}</div>`, say: t,
    hint: mgHint([['', 'Times as many:', fwd ? `${big} has ${k} groups of ${u}.` : `${B} is ${k} groups of what ${sm} has.`], ['', 'Find it:', 'Which one shows equal groups?']]),
    label: `tmul eq ${fwd ? u + 'x' + k : B + '/' + k}`};
  return mgWhy(q, fwd ? {[bad[0]]: `${k} times as many is not ${k} more.`, [bad[1]]: `${big} has more than ${sm}, so the answer is bigger than ${u}.`, [bad[2]]: `${u} is what ${sm} has, not what ${big} has.`}
    : {[bad[0]]: `${sm} has fewer, so the answer is smaller than ${B}.`, [bad[1]]: `${k} times as many is not ${k} more.`, [bad[2]]: `${sm} has fewer, so the answer is smaller than ${B}.`});
}

/* ======== 3a. The area model: amod 1 (2- and 3-digit × 1-digit), 2 (2-digit × 2-digit) ======== */
const mgParts = n => { const s = String(n), out = []; for (let i = 0; i < s.length; i++) if (s[i] != '0') out.push(+s[i] * 10 ** (s.length - 1 - i)); return out; };
/* the rectangle: columns of the top number's parts, rows of the other's; cells[r][c] = text, '?' or ''. o.tap: every cell is a tap target
   (data-v "r-c"). Widths follow the parts' sizes, at least 70 units a column and 52 a row, so a tap target is never under 48 px. */
function mgArea(cols, rows, cells, o = {}) { // MGL: o.rmin, a taller row (the lesson's tap spots stay 48 px on a phone, which draws it at 0.75)
  const W = 250, X = 56, Y = 30;
  // MGL: a '?' side (nothing built yet) counts as one part
  const sz = (ps0, tot, min) => { const ps = ps0.map(p => (+p > 0 ? +p : 1)), s = ps.reduce((a, b) => a + b, 0); let w = ps.map(p => Math.max(min, p / s * tot)); const k = tot / w.reduce((a, b) => a + b, 0); return w.map(x => Math.round(x * k)); };
  // o.rmin: every row at least rmin tall (plus a share of 40 by its size), so no tap spot shrinks below it; without it the rows as before
  const rs = rows.reduce((a, b) => a + b, 0), rh = o.rmin ? rows.map(r => (rows.length > 1 ? o.rmin + Math.round(40 * r / rs) : Math.max(70, o.rmin))) : rows.length > 1 ? sz(rows, 130, 52) : [70];
  const cw = sz(cols, W, 70), H = rh.reduce((a, b) => a + b, 0);
  let body = '', x = X;
  const spots = [];
  cols.forEach((c, j) => { body += `<text x="${x + cw[j] / 2}" y="${Y - 10}">${c}</text>`; x += cw[j]; });
  let y = Y;
  rows.forEach((r, i) => {
    body += `<text class="vta" x="${X - 8}" y="${y + rh[i] / 2 + 6}">${r}</text>`;
    x = X;
    cols.forEach((c, j) => {
      const cl = `vp mgc${(i + j) % 2 + 1}`, t = cells[i][j];
      body += `<rect class="${cl}" x="${x}" y="${y}" width="${cw[j]}" height="${rh[i]}"/>`;
      if (o.tap) spots.push({v: `${i}-${j}`, l: `${r} by ${c}`, x, y, w: cw[j], h: rh[i]});
      body += mgTxt(x + cw[j] / 2, y + rh[i] / 2 + 6, t, o.tap ? 'mgnt' : '');
      x += cw[j];
    });
    y += rh[i];
  });
  return mgTapWrap(mgSvg('mgarea', X + W + 8, Y + H + 8, body, 'area model'), X + W + 8, Y + H + 8, spots);
}
function mgAmodNums(lv) {
  let a, b;
  if (lv == 1) { a = rnd() < .7 ? R(12, 99) : R(102, 999); b = R(3, 9); if (a % 10 == 0) a++; }
  else { a = R(12, 99); b = R(12, 99); if (a % 10 == 0) a++; if (b % 10 == 0) b++; }
  return {a, b, cols: mgParts(a), rows: mgParts(b)};
}
function mgAmod(lv) {
  const {a, b, cols, rows} = mgAmodNums(lv), r = rnd(), P = rows.map(y => cols.map(x => x * y)), tot = a * b;
  const flat = P.flat(), F = r < .3 ? 'part' : r < .55 ? 'total' : r < .8 || flat.length < 3 ? 'expr' : 'tap'; // tap: 3 parts or more
  const eq = `${a} × ${b}`;
  if (F == 'part') {
    let i, j;
    do { i = R(0, rows.length - 1); j = R(0, cols.length - 1); } while (cols[j] < 10 && rows[i] < 10);
    const cells = P.map((row, ii) => row.map((v, jj) => (ii == i && jj == j ? '?' : String(v))));
    const t = `${cols[j]} × ${rows[i]} = ?`;
    const q = {kind: 'num', max: 5, html: `<div class="sub">The area model of ${eq}. What goes in the box?</div>${mgArea(cols, rows, cells)}<div class="eq">${cols[j]} × ${rows[i]} = ${SLOT}</div>`,
      say: `The area model of ${mgSay(eq)}. What goes in the box? ${mgSay(t)}?`, ans: String(P[i][j]),
      hint: mgHint([['', 'Find its sides:', `The box is under ${cols[j]} and next to ${rows[i]}.`], ['', 'Use a fact:', `${String(cols[j])[0]} × ${String(rows[i])[0]} = ${+String(cols[j])[0] * +String(rows[i])[0]}. Now put back the zeros of ${cols[j]} and ${rows[i]}.`]]),
      label: `amod part ${a}x${b} ${i}${j}`};
    const fact = +String(cols[j])[0] * +String(rows[i])[0];
    return mgWhy(q, {[fact]: `That part is ${cols[j]} by ${rows[i]}, not ${String(cols[j])[0]} by ${String(rows[i])[0]}. Put back the zeros.`, [cols[j] + rows[i]]: `Multiply the sides of the part. Do not add them.`});
  }
  if (F == 'total') {
    const show = lv == 1 || coin(), cells = P.map(row => row.map(v => (show ? String(v) : '')));
    const q = {kind: 'num', max: 5, html: `<div class="sub">${show ? 'Add the parts.' : 'Use the area model.'}</div>${mgArea(cols, rows, cells)}<div class="eq">${eq} = ${SLOT}</div>`,
      say: `${show ? 'Add the parts.' : 'Use the area model.'} ${mgSay(eq)} equals what number?`, ans: String(tot),
      hint: mgHint(show ? [['', 'All the parts:', `Add every part: ${flat.join(' + ')} = ?`]]
        : [['', 'Each part:', `Multiply the sides of each part: ${rows.map(y => cols.map(x => `${x} × ${y}`).join(', ')).join(', ')}.`], ['', 'Then add:', 'Add all the parts together.']]),
      label: `amod total ${a}x${b}${show ? '' : ' empty'}`};
    const w = {[flat[0]]: 'That is only one part. Add all the parts together.'};
    if (lv == 2) w[cols[0] * rows[0] + (cols[1] || 0) * (rows[1] || 0)] = `There are ${flat.length} parts. Do not forget the other two.`;
    const fd = mgParts(a).map(x => +String(x)[0]), fb = mgParts(b).map(y => +String(y)[0]);
    w[fb.reduce((s, y) => s + fd.reduce((t, x) => t + x * y, 0), 0)] = 'Keep the zeros. Each part is tens or hundreds, not ones.';
    return mgWhy(q, w);
  }
  if (F == 'expr') {
    let good, bad;
    if (lv == 1) {
      good = cols.map(x => `${x} × ${b}`).join(' + ');
      bad = [[cols.map(x => `${String(x)[0]} × ${b}`).join(' + '), `${String(cols[0])[0]} is not the part. The part is ${cols[0]}: keep its zeros.`],
        [cols.map((x, j) => (j ? String(x) : `${x} × ${b}`)).join(' + '), `Multiply every part by ${b}, not just the first one.`],
        [`${a} + ${b}`, 'Multiply, do not add.']];
    } else {
      const [x1, x2] = cols, [y1, y2] = rows;
      good = `${x1} × ${b} + ${x2} × ${b}`;
      bad = [[`${x1} × ${y1} + ${x2} × ${y2}`, `Each part of ${a} times all of ${b}. Do not skip any parts.`],
        [`${String(x1)[0]} × ${b} + ${x2} × ${b}`, `The part is ${x1}, not ${String(x1)[0]}. Keep its zero.`],
        [`${x1} × ${b} + ${x2}`, `Multiply every part by ${b}.`]];
    }
    // GIVE-07: the right one was always the longest. Two wrong ones as long as it (a + for a ×: the parts added, not multiplied) and
    // one of the others: the right one is no longer the one to spot by its length
    const val = e => e.split(' + ').reduce((u, p) => u + p.split(' × ').reduce((x, y) => x * y, 1), 0), xs = good.split(' × ').length - 1, same = [];
    for (const k of shuffle([...Array(xs).keys(), -1])) {
      let j = 0;
      const e = good.replace(/ × /g, m => (k < 0 || j++ == k ? ' + ' : m));
      if (same.length < 2 && e != good && val(e) != a * b) same.push([e]);
    }
    const seen = new Set([good]), w = {}, ch = [{v: good, l: good}];
    for (const [x, y] of same.concat(shuffle(bad))) if (!seen.has(x) && ch.length < 4) { seen.add(x); if (y) w[x] = y; ch.push({v: x, l: x}); }
    const q = {kind: 'choice', cls: 'wide', choices: shuffle(ch), ans: good, html: `<div class="sub">Which one shows the parts of ${eq}?</div>${mgArea(cols, lv == 1 ? rows : [b], lv == 1 ? P.map(r2 => r2.map(() => '')) : [cols.map(() => '')])}`,
      say: `Which one shows the parts of ${mgSay(eq)}?`,
      hint: mgHint([['', 'Split it:', `${a} splits into ${cols.join(' + ')}.`], ['', 'Each part:', `Multiply each part by ${b}, then add.`]]),
      label: `amod expr ${a}x${b}`};
    return mgWhy(q, w);
  }
  // tap the part that is x × y
  const i = R(0, rows.length - 1), j = R(0, cols.length - 1);
  const t = `Tap the part that is ${cols[j]} × ${rows[i]}.`;
  const q = {kind: 'tap', html: `<div class="sub">${t}</div>${mgArea(cols, rows, P.map(r2 => r2.map(() => '')), {tap: 1})}`, say: mgSay(t),
    ans: `${i}-${j}`, ansSay: `${cols[j]} by ${rows[i]}`,
    hint: mgHint([['', 'Look at the edges:', `Find ${cols[j]} along the top and ${rows[i]} down the side.`], ['', 'Where they meet:', 'The part under one and beside the other is the one.']]),
    label: `amod tap ${a}x${b} ${i}${j}`};
  return q;
}

/* ======== 3b. The hundred grid: hgrid 1 (grade 4: tenths and hundredths), 2 (grade 6: percents) ======== */
// a small grid of 100 squares, n shaded row by row (each row is a tenth); p: the square's size
function mgGrid(n, p = 12) {
  let on = '', off = '';
  for (let r = 0; r < 10; r++) {
    const k = Math.max(0, Math.min(10, n - r * 10)), y = 3 + r * p + p / 2;
    if (k) on += `M4 ${y}h${k * p - 2}`;
    if (k < 10) off += `M${4 + k * p} ${y}h${(10 - k) * p - 2}`;
  }
  const d = `stroke-width="${p - 2}" stroke-dasharray="${p - 2} 2"`;
  return mgSvg('area', 10 * p + 6, 10 * p + 6, `<rect class="vb" x="3" y="3" width="${10 * p}" height="${10 * p}" rx="3"/>`
    + (off ? `<path class="vce" ${d} d="${off}"/>` : '') + (on ? `<path class="vc" ${d} d="${on}"/>` : ''), 'grid of 100 squares');
}
const mgDec = n => (n == 100 ? '1' : '0.' + String(n).padStart(2, '0').replace(/0$/, '')); // hundredths -> '0.37', '0.4', '0.07'
const mgDecSay = n => (n % 10 == 0 ? qN(n / 10, 'tenth') : qN(n, 'hundredth'));
const mgDecRead = d => d.replace('.', ' point ').replace(/point (\d)(\d)/, 'point $1 $2');
const mgCap = s => s.charAt(0).toUpperCase() + s.slice(1);
const mgNot10 = (lo, hi) => { let v; do v = R(lo, hi); while (v % 10 == 0); return v; };
// MORE-ITEMS (2026-12-08): more values and forms at the same level (hgrid 1: compare both ways, any two hundredths, tenths and
// hundredths by name, name the shaded decimal; hgrid 2: shade a fraction, more fractions, decimal to percent, compare a percent and a decimal)
function mgHgrid1() {
  const r = rnd();
  const pickN = () => { const x = rnd(); return x < .3 ? 10 * R(1, 9) : x < .5 ? R(1, 9) : mgNot10(11, 99); };
  const rows = ['', 'Rows and squares:', 'Each row of 10 is one tenth. Each small square is one hundredth.'];
  if (r < .2) { // shade it
    const n = pickN(), d = mgDec(n);
    const q = {kind: 'make', model: 'mggrid', m: {pct: 0}, ans: d, eq: 'value', ansSay: `${d}, ${mgDecSay(n)}`,
      html: `<div class="sub">The whole grid is 1. Shade ${d}.</div>`, say: `The whole grid is 1. Shade ${mgDecRead(d)}.`,
      hint: mgHint([rows, ['', 'Read the digits:', `In ${d}, the first digit after the point is tenths (rows), the next is hundredths (squares).`]]),
      label: `hgrid shade ${d}`};
    return q;
  }
  if (r < .32) { // shade tenths and hundredths named in words
    const t = R(1, 9), h = R(1, 9), d = mgDec(10 * t + h), tx = `${qN(t, 'tenth')} and ${qN(h, 'hundredth')}`;
    return {kind: 'make', model: 'mggrid', m: {pct: 0}, ans: d, eq: 'value', ansSay: `${d}, ${tx}`,
      html: `<div class="sub">Shade ${tx}.</div>`, say: `Shade ${tx}.`,
      hint: mgHint([rows, ['', 'Two parts:', 'Shade the tenths as whole rows, then the hundredths as single squares.']]),
      label: `hgrid parts ${t} ${h}`};
  }
  if (r < .55) { // which is more, or less? the longer decimal is not always bigger
    const a = rnd() < .55 ? 10 * R(1, 9) : mgNot10(1, 99); let b; do b = mgNot10(1, 99); while (Math.abs(b - a) < 3);
    const more = rnd() < .6, x = coin() ? [a, b] : [b, a], ds = x.map(mgDec), right = more ? Math.max(a, b) : Math.min(a, b), wrong = a + b - right;
    const w = more ? 'more' : 'less', q = {kind: 'choice', cls: 'wide', choices: ds.map(d => ({v: d, l: d})), ans: mgDec(right),
      html: `<div class="mgpair">${x.map(v => `<div>${mgGrid(v)}<div class="sub">${mgDec(v)}</div></div>`).join('')}</div><div class="sub">Which is ${w}?</div>`,
      say: `Which is ${w}, ${ds[0]} or ${ds[1]}?`,
      hint: mgHint([a % 10 == 0 ? ['', 'Same size:', `Write both as hundredths: ${mgDec(a)} = ${mgDec(a)}0.`] : ['', 'Same size:', 'Both are hundredths. Compare the tenths digits first.'],
        ['', 'Compare:', `Which grid has ${w} shaded?`]]),
      label: `hgrid ${w} ${ds.join(' ')}`};
    const old = more && a % 10 == 0 && (a > b ? `More digits does not mean more. ${mgDec(a)} is ${qN(a / 10, 'tenth')}, the same as ${a} hundredths.`
      : `Write both with two digits: ${mgDec(a)} is ${mgDec(a)}0. Then compare ${a} and ${b} hundredths.`);
    return mgWhy(q, {[mgDec(wrong)]: old || `${mgDec(wrong)} is ${qN(wrong, 'hundredth')}. ${mgDec(right)} is ${qN(right, 'hundredth')}.`});
  }
  if (r < .65) { // a decimal as hundredths
    if (rnd() < .4) {
      const t = R(1, 9);
      const q = {kind: 'num', html: `${mgGrid(10 * t)}<div class="sub">${mgDec(10 * t)} is how many hundredths?</div><div class="eq">${SLOT} hundredths</div>`,
        say: `${mgDec(10 * t)} is how many hundredths?`, ans: String(10 * t),
        hint: mgHint([['', 'Rows:', `${mgDec(10 * t)} is ${qN(t, 'tenth')}: ${qN(t, 'row')} of the grid.`], ['', 'Squares:', 'Each row has 10 small squares. How many squares are shaded?']]),
        label: `hgrid hund ${t}`};
      return mgWhy(q, {[t]: `${t} is the number of rows, the tenths. Each row is 10 hundredths.`});
    }
    const n = mgNot10(11, 99), d = mgDec(n), t = Math.floor(n / 10);
    const q = {kind: 'num', html: `${mgGrid(n)}<div class="sub">${d} is how many hundredths?</div><div class="eq">${SLOT} hundredths</div>`,
      say: `${mgDecRead(d)} is how many hundredths?`, ans: String(n),
      hint: mgHint([['', 'Rows:', 'Each full row is 10 hundredths.'], ['', 'Squares:', 'Count the full rows by tens, then add the extra squares.']]),
      label: `hgrid hunds ${d}`};
    return mgWhy(q, {[t]: `${t} is only the tenths digit. Count every shaded square.`});
  }
  if (r < .75) { // the same amount, both ways
    // GIVE-08: the other amounts above, below or one each side of the answer (it was always the middle one)
    const t = R(1, 9), d = mgDec(10 * t), same = d + '0', near = '0.0' + t, oh = 10 * t + (t == 9 ? 1 : t + 1), oth = mgDec(oh), back = coin(), k = R(0, 2);
    const [ask, ans] = back ? [same, d] : [d, same], o2 = k ? 9 * t - 1 : t == 9 ? 95 : 11 * t + 11, oth2 = mgDec(o2), ws = k == 1 ? [near, oth] : [k ? near : oth, oth2];
    const q = {kind: 'choice', cls: 'wide', choices: shuffle([ans, ...ws].map(v => ({v, l: v}))), ans,
      html: `${mgGrid(10 * t)}<div class="sub">Which decimal is the same amount as ${ask}?</div>`, say: `Which decimal is the same amount as ${ask}?`,
      hint: mgHint([['', 'Look at the grid:', `${ask} is ${qN(t, 'row')} of 10 squares.`], ['', 'Count squares:', back ? 'How many tenths is that?' : 'How many hundredths is that?']]),
      label: `hgrid same ${ask}`};
    return mgWhy(q, {[near]: `${near} is only ${qN(t, 'small square')}. ${ask} is ${qN(t, 'whole row')}.`, [oth]: `${oth} is ${oh} hundredths. ${ask} is ${10 * t} hundredths.`,
      [oth2]: `${oth2} is ${o2} hundredths. ${ask} is ${10 * t} hundredths.`});
  }
  if (r < .88) { // name the shaded decimal
    const n = pickN(), d = mgDec(n);
    const q = {kind: 'num', pad: 'dec', eq: 'value', html: `${mgGrid(n)}<div class="sub">The whole grid is 1. What decimal is shaded?</div><div class="eq">${SLOT}</div>`,
      say: 'The whole grid is 1. What decimal is shaded?', ans: d,
      hint: mgHint([rows, ['', 'Count:', 'Count the full rows, then the extra squares. Write the rows first after the point.']]),
      label: `hgrid name ${n}`};
    const w = {[String(n)]: `${n} is the number of squares. A decimal has a point: ${n} squares are ${qN(n, 'hundredth')}.`};
    if (n < 10) w['0.' + n] = `0.${n} is ${qN(n, 'tenth')}: ${qN(n, 'row')}. Here only ${qN(n, 'small square')} ${n == 1 ? 'is' : 'are'} shaded.`;
    return mgWhy(q, w);
  }
  // tenths and hundredths as one decimal
  const t = R(1, 9), h = R(1, 9), n = 10 * t + h, tx = `${qN(t, 'tenth')} and ${qN(h, 'hundredth')}`;
  const q = {kind: 'num', pad: 'dec', eq: 'value', html: `${mgGrid(n)}<div class="sub">${mgCap(tx)}. What decimal is that?</div><div class="eq">${SLOT}</div>`,
    say: `${tx}. What decimal is that?`, ans: mgDec(n),
    hint: mgHint([rows, ['', 'Place value:', 'Tenths go in the first place after the point, hundredths in the second.']]),
    label: `hgrid tnh ${t} ${h}`};
  return mgWhy(q, h == t ? {} : {[mgDec(10 * h + t)]: 'The tenths come first after the point, then the hundredths.'});
}
// every fraction with a bottom number that makes 100 (2, 4, 5, 10, 20, 25, 50), in lowest terms
const MG_PFR = [2, 4, 5, 10, 20, 25, 50].flatMap(d => Array.from({length: d - 1}, (x, i) => [i + 1, d]).filter(([n]) => { let a = n, b = d; while (b) [a, b] = [b, a % b]; return a == 1; }));
function mgHgrid2() {
  const r = rnd();
  if (r < .14) {
    const p = rnd() < .3 ? pick([5, 10, 20, 25, 50, 75, 40, 60]) : R(1, 99);
    const q = {kind: 'make', model: 'mggrid', m: {pct: 1}, ans: String(p), eq: 'value', ansSay: `${p} percent`,
      html: `<div class="sub">Shade ${p}% of the grid.</div>`, say: `Shade ${p} percent of the grid.`,
      hint: mgHint([['', 'Out of 100:', 'The grid has 100 squares. Percent means out of 100.'], ['', 'Rows and squares:', `Each row is 10 squares. How many rows and squares make ${p}?`]]),
      label: `hgrid shade ${p}%`};
    return q;
  }
  if (r < .24) { // shade a fraction of the grid
    const [n, d] = pick(MG_PFR), pc = n * 100 / d;
    return {kind: 'make', model: 'mggrid', m: {pct: 1}, ans: String(pc), eq: 'value', ansSay: `${pc} percent`,
      html: `<div class="sub">Shade ${fcFr(n, d)} of the grid.</div>`, say: `Shade ${skyFcSay(n, d)} of the grid.`,
      hint: mgHint([['', 'Out of 100:', 'The grid has 100 squares.'], ['', 'Make the bottom 100:', `${d} × ? = 100. Multiply the top by the same number.`]]),
      label: `hgrid shadef ${n}/${d}`};
  }
  const p = R(3, 97);
  if (r < .34) {
    const q = {kind: 'num', html: `${mgGrid(p)}<div class="sub">What percent of the grid is shaded?</div><div class="eq">${SLOT} %</div>`,
      say: 'What percent of the grid is shaded?', ans: String(p),
      hint: mgHint([['', 'Out of 100:', 'The grid has 100 squares. Count the shaded ones: full rows of 10 first.']]),
      label: `hgrid read ${p}`};
    return mgWhy(q, {[String(100 - p)]: 'That is the white part. Count the shaded squares.'});
  }
  if (r < .42) {
    const q = {kind: 'num', html: `${mgGrid(p)}<div class="sub">What percent of the grid is not shaded?</div><div class="eq">${SLOT} %</div>`,
      say: 'What percent of the grid is not shaded?', ans: String(100 - p),
      hint: mgHint([['', 'The whole:', 'The whole grid is 100%.'], ['', 'The white part:', `${p}% is shaded. What is left of 100%?`]]),
      label: `hgrid not ${p}`};
    return mgWhy(q, {[String(p)]: `${p}% is the shaded part. Count the white squares.`});
  }
  if (r < .56) { // a fraction on the grid as a percent; "3/4 is 34%" is the mistake
    const [n, d] = pick(MG_PFR);
    const pc = n * 100 / d, cat = +(String(n) + String(d)), rev = +(String(d) + String(n));
    const opts = [...new Set([cat, rev, 100 - pc, d * 10, pc + 10, pc - 5, n, d].filter(v => v > 0 && v < 100 && v != pc))];
    const ch = shuffle([pc, ...opts.slice(0, 3)].map(v => ({v: String(v), l: v + '%'})));
    const q = {kind: 'choice', cls: 'wide', choices: ch, ans: String(pc), html: `${mgGrid(pc)}<div class="sub">${fcFr(n, d)} of the grid is shaded. What percent is that?</div>`,
      say: `${skyFcSay(n, d)} of the grid is shaded. What percent is that?`,
      hint: mgHint([['', 'Out of 100:', `Count the shaded squares, or make the bottom 100: ${d} × ? = 100.`]]),
      label: `hgrid frac ${n}/${d}`};
    const w = {[String(d)]: `${d} is the bottom number. Percent means out of 100: count the shaded squares.`,
      [String(n)]: `${n} is the top number. Percent means out of 100: count the shaded squares.`,
      [String(cat)]: `${n}/${d} is not ${cat}%. Percent means out of 100: count the shaded squares.`, [String(100 - pc)]: 'That is the white part.'};
    return mgWhy(q, w);
  }
  if (r < .66) {
    const q = {kind: 'num', pad: 'dec', eq: 'value', html: `${mgGrid(p)}<div class="sub">${p}% is shaded. Write it as a decimal.</div><div class="eq">${SLOT}</div>`,
      say: `${p} percent is shaded. Write it as a decimal.`, ans: mgDec(p),
      hint: mgHint([['', 'Out of 100:', `${p}% means ${p} out of 100: ${qN(p, 'hundredth')}.`], ['', 'Hundredths:', 'Hundredths have two digits after the point.']]),
      label: `hgrid dec ${p}`};
    return mgWhy(q, {[String(p)]: `${p}% is ${p} hundredths. A decimal has a point: two digits after it.`, [`${p / 10}`]: `${p}% is ${p} hundredths, not ${p} tenths.`});
  }
  if (r < .76) { // a decimal as a percent
    const d = mgDec(p);
    const q = {kind: 'num', html: `${mgGrid(p)}<div class="sub">${d} of the grid is shaded. What percent is that?</div><div class="eq">${SLOT} %</div>`,
      say: `${mgDecRead(d)} of the grid is shaded. What percent is that?`, ans: String(p),
      hint: mgHint([['', 'Out of 100:', 'Percent means out of 100. Write the decimal as hundredths.'], ['', 'Count:', 'Or count the shaded squares: the full rows first, then the extra squares.']]),
      label: `hgrid pct ${d}`};
    return mgWhy(q, p % 10 == 0 ? {[String(p / 10)]: `${d} is ${qN(p / 10, 'tenth')}: that is ${p / 10} rows of 10 squares.`} : {});
  }
  // a percent and a decimal: which is more, or less?
  let b; do b = R(1, 99); while (Math.abs(b - p) < 3);
  const more = rnd() < .6, w = more ? 'more' : 'less', pv = `${p}%`, bv = mgDec(b), big = p > b, right = big === more ? pv : bv, wrong = right == pv ? bv : pv;
  const x = coin() ? [[p, pv], [b, bv]] : [[b, bv], [p, pv]];
  const q = {kind: 'choice', cls: 'wide', choices: x.map(([, v]) => ({v, l: v})), ans: right,
    html: `<div class="mgpair">${x.map(([n, v]) => `<div>${mgGrid(n)}<div class="sub">${v}</div></div>`).join('')}</div><div class="sub">Which is ${w}?</div>`,
    say: `Which is ${w}, ${x[0][1].replace('%', ' percent')} or ${x[1][1].replace('%', ' percent')}?`,
    hint: mgHint([['', 'Same kind:', 'Write both as hundredths. Percent means out of 100.'], ['', 'Compare:', `Which grid has ${w} shaded?`]]),
    label: `hgrid cmp ${w} ${pv} ${bv}`};
  return mgWhy(q, {[wrong]: wrong == pv ? `${pv} is ${p} hundredths, the same as ${mgDec(p)}.` : `${bv} is ${b} hundredths, the same as ${b}%.`});
}

/* ======== 3c. Double number lines: dnl 1 (ratios and rates), 2 (percents) ======== */
/* two lines, ticks 0..n at the same places; top[k] and bot[k] are the labels ('?' a box, '' none); o.tap 't' or 'b': a tap spot on every
   tick of that line but 0 (data-v = k), 48 units at least; o.names [top, bottom] written at the left above each line */
function mgDnl(top, bot, n, o = {}) {
  const X = 22, W = 292, step = W / n, y1 = 60, y2 = 136, tx = k => Math.round(X + k * step);
  const spots = [];
  let body = `<text class="vts mgnm" x="${X - 6}" y="${y1 - 42}">${o.names[0]}</text><text class="vts mgnm" x="${X - 6}" y="${y2 + 52}">${o.names[1]}</text>`
    + `<path class="va" d="M${X} ${y1}H${X + W}M${X} ${y2}H${X + W}"/>`;
  for (let k = 0; k <= n; k++) {
    body += `<path class="vk" d="M${tx(k)} ${y1 - 8}v16M${tx(k)} ${y2 - 8}v16"/>`;
    body += mgTxt(tx(k), y1 - 14, top[k]) + mgTxt(tx(k), y2 + 28, bot[k]);
    if (o.tap && k > 0) {
      const y = o.tap == 't' ? y1 : y2;
      body += `<circle class="vm" cx="${tx(k)}" cy="${y}" r="9"/>`;
      spots.push({v: k, l: `Spot ${k}`, x: tx(k) - 28, y: y - 28, w: 56, h: 56});
    }
  }
  return mgTapWrap(mgSvg('mgdnl', X + W + 20, y2 + 60, body, 'double number line'), X + W + 20, y2 + 60, spots);
}
const MG_RATES = [
  {t: ['cups', 'lemons'], s: (a, b) => `${qN(a, 'cup')} of lemonade ${a == 1 ? 'uses' : 'use'} ${qN(b, 'lemon')}.`},
  {t: ['scoops', 'cups'], s: (a, b) => `${qN(a, 'scoop')} of mix ${a == 1 ? 'goes' : 'go'} with ${qN(b, 'cup')} of water.`},
  {t: ['laps', 'minutes'], s: (a, b) => `A runner does ${qN(a, 'lap')} in ${qN(b, 'minute')}.`},
  {t: ['boxes', 'muffins'], s: (a, b) => `${qN(a, 'box', 'boxes')} ${a == 1 ? 'holds' : 'hold'} ${qN(b, 'muffin')}.`},
  {t: ['tickets', 'dollars'], s: (a, b) => `${qN(a, 'ticket')} ${a == 1 ? 'costs' : 'cost'} ${qN(b, 'dollar')}.`}];
function mgDnl1() {
  const c = pick(MG_RATES), r = rnd();
  let a, b; do { a = R(1, 5); b = R(2, 9); } while (a == b || skyGcd(a, b) != 1);
  const n = R(4, 5), T = k => a * k, Bv = k => b * k, nm = c.t;
  if (r < .45) { // a missing value on one line
    const k = R(2, n), onTop = rnd() < .35;
    const top = Array.from({length: n + 1}, (_, j) => (onTop && j == k ? '?' : String(T(j)))), bot = Array.from({length: n + 1}, (_, j) => (!onTop && j == k ? '?' : String(Bv(j))));
    const ans = onTop ? T(k) : Bv(k), other = onTop ? Bv(k) : T(k);
    const q = {kind: 'num', html: `<div class="sub">${c.s(a, b)}</div>${mgDnl(top, bot, n, {names: nm})}<div class="sub">What number is in the box?</div><div class="eq">${SLOT}</div>`,
      say: `${c.s(a, b)} The double number line shows more. What number is in the box, across from ${other} ${onTop ? nm[1] : nm[0]}?`, ans: String(ans),
      hint: mgHint([['', 'Equal jumps:', `Each jump on the top line adds ${a}. Each jump on the bottom line adds ${b}.`], ['', 'Count the jumps:', `The box is ${qN(k, 'jump')} from 0. Multiply.`]]),
      label: `dnl miss ${a}:${b} ${k}${onTop ? 't' : 'b'} ${nm[0]}`};
    const add = onTop ? Bv(k) - (b - a) : T(k) + (b - a);
    return mgWhy(q, {[add]: `The two lines grow by multiplying, not by adding the same number. Count jumps of ${onTop ? a : b}.`, [ans + (onTop ? a : b)]: 'Count the jumps from 0 again.', [ans - (onTop ? a : b)]: 'Count the jumps from 0 again.'});
  }
  if (r < .7) { // the unit rate: what goes with 1?
    const u = R(2, 12), tot = u * n;
    const top = Array.from({length: n + 1}, (_, j) => String(j)), bot = Array.from({length: n + 1}, (_, j) => (j == 0 ? '0' : j == 1 ? '?' : j == n ? String(tot) : ''));
    const s2 = c.s(n, tot);
    const q = {kind: 'num', html: `<div class="sub">${s2}</div>${mgDnl(top, bot, n, {names: nm})}<div class="sub">How many ${nm[1]} go with 1?</div><div class="eq">${SLOT}</div>`,
      say: `${s2} How many ${nm[1]} go with 1?`, ans: String(u),
      hint: mgHint([['', 'Equal jumps:', `The top line goes from 0 to ${n} in ${qN(n, 'jump')} of 1. The bottom line must too.`], ['', 'Share it:', `${tot} ÷ ${n} = ?`]]),
      label: `dnl unit ${n}:${tot} ${nm[0]}`};
    return mgWhy(q, {[tot * n]: `1 is less than ${n}, so the answer is less than ${tot}. Divide.`, [tot - n]: `Split ${tot} into ${n} equal jumps. Do not take away.`});
  }
  // tap the spot
  const k = R(2, n), top = Array.from({length: n + 1}, (_, j) => String(T(j))), bot = Array.from({length: n + 1}, (_, j) => (j < 2 ? String(Bv(j)) : ''));
  const t = `Where do ${Bv(k)} ${nm[1]} go? Tap the spot on the bottom line.`;
  const q = {kind: 'tap', html: `<div class="sub">${c.s(a, b)} ${t}</div>${mgDnl(top, bot, n, {names: nm, tap: 'b'})}`, say: `${c.s(a, b)} ${t}`, ans: String(k), ansSay: `across from ${T(k)} ${nm[0]}`,
    hint: mgHint([['', 'Count by:', `The bottom line counts by ${b}s: 0, ${b}, ${2 * b} ...`], ['', 'Find it:', `Which spot is ${Bv(k)}?`]]),
    label: `dnl tap ${a}:${b} ${k} ${nm[0]}`};
  return q;
}
function mgDnl2() {
  const n = pick([4, 5, 10]), stp = 100 / n, u = R(2, n == 10 ? 9 : 15), W = u * n, r = rnd();
  const pct = Array.from({length: n + 1}, (_, j) => (n == 10 && j % 2 && j != 5 ? '' : j * stp + '%')), val = j => u * j; // 10 jumps: every other label (they would touch)
  if (r < .35) { // the part
    const k = R(1, n - 1), bot = Array.from({length: n + 1}, (_, j) => (j == 0 ? '0' : j == n ? String(W) : j == k ? '?' : ''));
    const p = k * stp;
    const q = {kind: 'num', html: `${mgDnl(pct, bot, n, {names: ['percent', 'amount']})}<div class="sub">What is ${p}% of ${W}?</div><div class="eq">${SLOT}</div>`,
      say: `What is ${p} percent of ${W}?`, ans: String(val(k)),
      hint: mgHint([['', 'Equal jumps:', `100% is ${W}. The line has ${n} equal jumps of ${stp}%.`], ['', 'One jump:', `One jump on the bottom is ${W} ÷ ${n}. Then count ${qN(k, 'jump')}.`]]),
      label: `dnl part ${p}% of ${W}`};
    return mgWhy(q, {[p]: `${p} is the percent. Find the amount under ${p}% on the bottom line.`, [W - val(k)]: `That is what is left. ${p}% starts from 0.`});
  }
  if (r < .6) { // the whole
    const k = R(1, n - 1), p = k * stp, bot = Array.from({length: n + 1}, (_, j) => (j == 0 ? '0' : j == k ? String(val(k)) : j == n ? '?' : ''));
    const q = {kind: 'num', html: `${mgDnl(pct, bot, n, {names: ['percent', 'amount']})}<div class="sub">${val(k)} is ${p}% of what number?</div><div class="eq">${SLOT}</div>`,
      say: `${val(k)} is ${p} percent of what number?`, ans: String(W),
      hint: mgHint([['', 'One jump:', `${p}% is ${qN(k, 'jump')}. One jump is ${val(k)} ÷ ${k}.`], ['', 'All the jumps:', `100% is ${qN(n, 'jump')}.`]]),
      label: `dnl whole ${val(k)} is ${p}%`};
    return mgWhy(q, {[val(k) + 100 - p]: 'Percents grow by equal jumps. Multiply, do not add on.', [val(k)]: `${val(k)} is only ${p}%. The whole is at 100%.`});
  }
  if (r < .8) { // the percent (never one jump: the hint would say it)
    const k = R(2, n - 1), p = k * stp, top = pct.map((x, j) => (j == k ? '?' : n == 10 && (j == k - 1 || j == k + 1) ? '' : x)), bot = Array.from({length: n + 1}, (_, j) => (j == 0 ? '0' : j == k ? String(val(k)) : j == n ? String(W) : ''));
    const q = {kind: 'num', html: `${mgDnl(top, bot, n, {names: ['percent', 'amount']})}<div class="sub">${val(k)} out of ${W} is what percent?</div><div class="eq">${SLOT} %</div>`,
      say: `${val(k)} out of ${W} is what percent?`, ans: String(p),
      hint: mgHint([['', 'Equal jumps:', `Each jump on the top is ${stp}%. Each jump on the bottom is ${W} ÷ ${n}.`], ['', 'Count:', `How many jumps to ${val(k)}?`]]),
      label: `dnl pct ${val(k)} of ${W}`};
    return mgWhy(q, {[val(k)]: `${val(k)} is the amount. The percent is on the top line.`});
  }
  // tap: where is this amount? (4 or 5 jumps, so every spot is big enough)
  const m = n == 10 ? 5 : n, s2 = 100 / m, k = R(1, m - 1), u2 = W / m, top = Array.from({length: m + 1}, (_, j) => j * s2 + '%'), bot = Array.from({length: m + 1}, (_, j) => (j == 0 ? '0' : j == m ? String(W) : ''));
  const t = `Where is ${u2 * k} on the bottom line? Tap it.`;
  const q = {kind: 'tap', html: `<div class="sub">100% is ${W}. ${t}</div>${mgDnl(top, bot, m, {names: ['percent', 'amount'], tap: 'b'})}`, say: `100 percent is ${W}. ${t}`,
    ans: String(k), ansSay: `under ${k * s2} percent`,
    hint: mgHint([['', 'One jump:', `The bottom line has ${qN(m, 'jump')} from 0 to ${W}. One jump is ${W} ÷ ${m}.`], ['', 'Count:', `How many jumps make ${u2 * k}?`]]),
    label: `dnl tapp ${u2 * k} of ${W}`};
  return q;
}

/* ======== the make models (KINDS2 make, 49b-kinds2.js K2MM): mgbal, mgtape, mggrid ======== */
K2MM.mgbal = {
  s0: () => [0],
  val: (q, s) => s[0],
  ans: q => [+q.ans],
  step: (q, s, i, d) => (s[0] + d < 0 || s[0] + d > q.m.top ? null : [s[0] + d]),
  draw: (q, s) => mgBalance({n1: q.m.a, n2: q.m.b, t: `${q.m.a} + ${q.m.b}`}, {n1: q.m.c, n2: s[0], t: `${q.m.c} + ${s[0]}`}),
  ctl: () => `<div class="mmc mmcol">${mmRow('On the right', 0, true)}</div>`,
};
K2MM.mgtape = {
  s0: () => [1],
  val: (q, s) => s[0] * q.m.u,
  ans: q => [+q.ans / q.m.u],
  step: (q, s, i, d) => (s[0] + d < 1 || s[0] + d > 10 ? null : [s[0] + d]),
  draw: (q, s) => mgTape([{name: q.m.big, boxes: s[0], each: q.m.u, tot: s[0] * q.m.u}, {name: q.m.sm, boxes: 1, each: q.m.u}], {bw: 30}),
  ctl: () => `<div class="mmc mmcol">${mmRow('Boxes', 0, true)}</div>`,
};
K2MM.mggrid = {
  s0: () => [0, 0],
  val: (q, s) => (q.m.pct ? 10 * s[0] + s[1] : k2Clean((10 * s[0] + s[1]) / 100)),
  ans: q => { const n = q.m.pct ? +q.ans : Math.round(k2Val(q.ans) * 100); return [Math.floor(n / 10), n % 10]; },
  step: (q, s, i, d) => { const t = s.map((x, j) => (j == i ? x + d : x)); return t[0] < 0 || t[1] < 0 || t[1] > 9 || 10 * t[0] + t[1] > 100 ? null : t; },
  draw: (q, s) => mgGrid(10 * s[0] + s[1], 16),
  ctl: q => `<div class="mmc mmcol">${mmRow(q.m.pct ? 'Rows of 10' : 'Tenths', 0, true)}${mmRow(q.m.pct ? 'Squares' : 'Hundredths', 1, true)}</div>`,
};

/* ======== the skills and the stops (added by mgApply only) ======== */
const MG_SK = {
  eqs: {t: 'What Equals Means', e: '', area: 'math', max: 3, gen: lv => mgEqs(lv)},
  tmul: {t: 'Times as Many', e: '', area: 'math', max: 2, gen: lv => mgTmul(lv)},
  amod: {t: 'Area Models', e: '', area: 'math', max: 2, gen: lv => mgAmod(lv)},
  hgrid: {t: 'Hundred Grids', e: '', area: 'math', max: 2, gen: lv => (lv == 1 ? mgHgrid1() : mgHgrid2())},
  dnl: {t: 'Double Number Lines', e: '', area: 'math', max: 2, gen: lv => (lv == 1 ? mgDnl1() : mgDnl2())},
};
// [world, the stop it goes after, the new stop]: each after the Play app's free sample (the first 5 stops of a world)
const MG_STOPS = [
  ['m_candy', 'sub2', ['eqs', 1, 'Same on Both Sides']],
  ['m_space', 'eo2', ['eqs', 2, 'Balance It']],
  ['m_mult', 'dfact4', ['eqs', 3, 'Balance Times Facts']],
  ['m_mult', 'mbig1', ['tmul', 1, 'Times as Many']],
  ['m_factory', 'dbig1', ['tmul', 2, 'Times as Many Stories']],
  ['m_factory', 'mbig3', ['amod', 1, 'Area Models']],
  ['m_factory', 'mbig4', ['amod', 2, 'Area Models 2 by 2']],
  ['m_desert', 'dec1', ['hgrid', 1, 'Hundred Grids']],
  ['m_sky', 'int2', ['dnl', 1, 'Double Number Lines']],
  ['m_sky', 'ratio4', ['hgrid', 2, 'Percent Grids']],
  ['m_galaxy', 'data5', ['dnl', 2, 'Percent Number Lines']]];
const MG_ICO = {eqs: 'scale', tmul: 'times', amod: 'skill-array', hgrid: 'skill-frac', dnl: 'ruler'};
const MG_STRAND = {'Addition and subtraction': 'eqs', 'Multiplication and division': 'tmul amod', 'Fractions and decimals': 'hgrid', 'Ratios, integers, algebra': 'dnl'};
function mgApply() {
  if (!MG_W1) return false;
  if (MGF) return typeof mglKeep == 'function' && mglKeep(); // MGL: another child's save keeps the stops it had reached (52z-mgl.js)
  MGF = 1;
  const g = typeof G != 'undefined' && G && G.path == 'math' && G.node >= 0 && NODES.math[G.node] ? nid(NODES.math[G.node]) : null;
  const W = PATHS.math.worlds, mw = typeof MAPW != 'undefined' && MAPW.math != null && W[MAPW.math] ? W[MAPW.math].id : null;
  Object.assign(SK, MG_SK);
  Object.assign(ICO_SK, MG_ICO);
  for (const [wid, after, node] of MG_STOPS) {
    const w = W.find(x => x.id == wid), i = w ? w.nodes.findIndex(n => n[0] + n[1] == after) : -1;
    if (w && i >= 0 && !w.nodes.some(n => n[0] == node[0] && n[1] == node[1])) w.nodes.splice(i + 1, 0, node);
  }
  if (typeof REP != 'undefined') for (const st of REP.STRANDS) if (MG_STRAND[st[0]]) st[1] += ' ' + MG_STRAND[st[0]];
  buildNodes('math');
  if (typeof mglApply == 'function') mglApply(); // MGL: a lesson stop in front of each (52z-mgl.js)
  if (mw) MAPW.math = W.findIndex(w => w.id == mw);
  if (g) G.node = NODES.math.findIndex(n => nid(n) == g);
  return true;
}

var MGAP_VER='v235'; // last line: the whole file ran (checked by dataReady() before the app starts)
