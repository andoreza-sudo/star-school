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
