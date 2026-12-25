/* ---------- TEACH-3: the grade 3 to 5 math lessons (part teach35, after teach and teach12; TEACH-PLAN-2 batch 3) ----------
   Each lesson is code (here) and words (a draft in docs/drafts/<stop>.md; until the owner reviews it, the fallback words of
   52i-bench35.js). The code of a lesson (lsDraft3) is a family builder called with its stop: every number, the questions at each stage
   (0 build on a model, 1 a picture, 2 symbols; 3 a typed item for a stop whose symbols are a choice), the Explore task, the Name it
   picture, a warm-up on the idea it builds on, the misconception codes the pet may show (q.bug on every question), the pet's written
   steps for Check me (fix: a k2Fix* function of 49b-kinds2.js, the label it reads, the codes of its mistakes) and "your problem"
   (mine: the steppers' ranges). Words are lines with {slots} (brief and slots say which numbers each beat has; tools/author.js gives
   both to the drafting model and checks each draft against them). The idea and tonight's question (home) here are the hand-written
   fallback; a reviewed draft's own replace them. Ages: grades 3 and 4 hear the older kid, grade 5 (and a 6th grader on these
   lessons) the teen-like partner (lsAge, 52c-scripts.js). */
const ls3 = (id, t, g, o) => lsSk(id, Object.assign({t, g, test: 2}, o));
const ls3Rows = n => [6, 5, 4, 3].find(c => n % c == 0 && n / c <= 10);
const ls3Seq = (n, k) => Array.from({length: n}, (_, i) => k * (i + 1));
// the "your problem" steppers: two numbers (o.lab, o.lo, o.hi, o.ds: the step sizes of each row), a problem format, a check
const ls3Mine = (v, lo, hi, ds, lab, fmt, ok, say) => ({v, lo, hi, ds, lab, fmt, ok, say: say || 'Set the numbers. Then check.', nudge: 'Pick numbers I can work with, then check.'});
// an "any way you like" array (Explore): the rows and how many in each are the child's
const ls3ArrExp = (D, say, react) => () => ({q: lsDq(D, 0, {kind: 'make', model: 'array', m: {r: 3, c: 4}, eq: 'exact', ans: 12, goal: 'any', raw: 1, sl: {}, demo: '3×4',
  html: lsCap('Make any array you like.'), say}), nudge: 'Set the rows and how many in each row, then check.',
react: v => { const [a, b] = Array.isArray(v) ? v : /×/.test(v) ? String(v).split('×').map(Number) : [3, 4]; return react(a, b); }});
// a times fact to type (the warm-up of the dividing lessons)
const ls3WarmFact = (D, lo, hi) => r => { const a = lsRi(r, 2, 9), b = lsRi(r, lo, hi); return lsDq(D, 0, {kind: 'num', ans: a * b, html: lsEq(`${a} × ${b} = ${SLOT}`), say: `${a} times ${b} equals what?`,
  sl: {a, b}, hint: {k: 'text', s: `Count by ${b}s, ${a} times.`}, bug: {mulAdd: [a + b]}}); };

/* ---- times facts on arrays: Arrays, Easy Times Facts, Times 3 & 4, Times 6 to 9, All Times Facts ---- */
const LS3_BRIEF_FACT = `Explore: the child makes any array (rows of dots) with steppers for the rows and how many in each row (no slots in the task).
Name it: the array they made; lines on it (slots {a}: the rows, {b}: how many in each row, {sum}: how many in all) and the idea: rows times how many in each row.
Together (slots {a} {b}; never how many in all, the answer): line 1 before building {a} rows of {b} on the array, line 2 before a picture of an array (they type how many in all), line 3 before the fact in symbols only.
Remember: a warm-up: skip counting (slot {k}: the step).
Show: two times facts to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3Fact(id, t, g, pick, k, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['skip', 'mulAdd'], brief: LS3_BRIEF_FACT, idea, home, fb: '{a} rows of {b} make {sum}.',
    slots: {remember: ['k'], explore: [], name: ['a', 'b', 'sum'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  D.q = (st, r) => {
    const [a, b] = pick(r), c = a * b, sl = {a, b}, bug = {skip: [c - b, c + b], mulAdd: [a + b]};
    const hint = {k: 'html', html: `<div class="pkhint">${VIZ.array(a, b)}<div>Count by ${b}s, ${a} times: ${ls3Seq(Math.min(a - 1, 3), b).join(', ')} …</div></div>`, w: `Count by ${b}s, ${a} times.`};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'array', m: {r: a, c: b}, eq: 'exact', ans: c, ansSay: `${a} rows of ${b}`, sl, bug, hint,
      html: lsEq(`${a} × ${b}`) + lsCap(`Make ${a} rows of ${b}.`), say: `${a} times ${b}. Make ${a} rows of ${b}.`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.array(a, b)}</div>` + lsEq(`${a} × ${b} = ${SLOT}`), say: `${a} rows of ${b}. How many in all?`});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(`${a} × ${b} = ${SLOT}`), say: `${a} times ${b} equals what?`});
  };
  D.warm = r => lsSeqQ(D, 0, k * lsRi(r, 1, 5), k);
  D.exp = ls3ArrExp(D, 'Make any array you like. Set the rows, then how many in each row.', (a, b) => ({ctx: {a, b, sum: a * b}, lines: [`${qN(a, 'row')} of ${b} ${a == 1 ? 'makes' : 'make'} ${a * b}.`]}));
  D.name = c => ({html: `<div class="pkq">${VIZ.array(c.a, c.b)}</div>` + lsEq(`${c.a} × ${c.b} = ${c.sum}`), sl: c});
  return D;
}

/* ---- dividing on arrays: Easy Dividing, Divide by 3 & 4, Divide by 6 to 9, All Dividing; Factors & Multiples ---- */
const LS3_BRIEF_DIVF = `Explore: the child makes an array of {n} dots any way they like (any rows).
Name it: the array they made; lines on it (slots {n}: all the dots, {a}: the rows, {b}: how many in each row) and the idea: dividing finds how many rows (or how many in each row).
Together (slots {n}: all the dots, {b}: how many in each row; never the rows, the answer): line 1 before building {n} dots in rows of {b}, line 2 before a picture of the array (they type how many rows), line 3 before the division in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two divisions to type, no help, inside a small job in the world (slots {n} {b}).`;
const LS3_BRIEF_FCT = `Explore: the child makes an array of {n} dots any way they like (more than one row).
Name it: the array they made; lines on it (slots {n}: all the dots, {a}: the rows, {b}: how many in each row) and the idea: the rows and the row length are factors of the number.
Together (slots {n}: the number, {a}: one factor; never the other factor, the answer): line 1 before building {n} dots in {a} rows, line 2 before a picture of the array (they type the other factor), line 3 before the same in symbols.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two missing factors to type, no help, inside a small job in the world (slots {n} {a}).`;
function ls3Div(id, t, g, pick, idea, home, fct) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['fact', 'given'], brief: fct ? LS3_BRIEF_FCT : LS3_BRIEF_DIVF, idea, home, fb: fct ? '{n} is {a} times {b}.' : '{n} in rows of {b} makes {a} rows.',
    slots: {remember: ['a', 'b'], explore: ['n'], name: ['n', 'a', 'b'], together: fct ? ['n', 'a'] : ['n', 'b'], check: ['ans'], show: fct ? ['n', 'a'] : ['n', 'b']}});
  D.q = (st, r) => {
    const [b, a] = pick(r), n = a * b, sl = fct ? {n, a: b} : {n, b}, bug = {fact: [a - 1, a + 1].filter(x => x > 0), given: [b, n]};
    const hint = {k: 'html', html: `<div class="pkhint">${VIZ.array(Math.min(a, 2), b)}<div>Count by ${b}s until you reach ${n}. Count the rows.</div></div>`, w: `Count by ${b}s up to ${n}.`};
    // fct: the rows are given (b of them) and the child finds how many in each (a): the array is b rows of a
    if (st == 0) return fct ? lsDq(D, 0, {kind: 'make', model: 'array', m: {r: b, c: a}, eq: 'exact', ans: n, ansSay: `${b} rows of ${a}`, sl, bug: {}, hint,
      html: lsEq(n) + lsCap(`Make ${n} in ${b} equal rows.`), say: `Make ${n} dots in ${b} equal rows.`})
      : lsDq(D, 0, {kind: 'make', model: 'array', m: {r: a, c: b}, eq: 'exact', ans: n, ansSay: `${a} rows of ${b}`, sl, bug: {}, hint,
        html: lsEq(`${n} ÷ ${b}`) + lsCap(`Make ${n} in rows of ${b}.`), say: `${n} divided by ${b}. Make ${n} dots in rows of ${b}.`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: a, sl, bug, hint, html: `<div class="pkq">${fct ? VIZ.array(b, a) : VIZ.array(a, b)}</div>`
      + lsEq(fct ? `${n} = ${b} × ${SLOT}` : `${n} ÷ ${b} = ${SLOT}`), say: fct ? `${n} dots in ${b} rows. How many in each row?` : `${n} dots in rows of ${b}. How many rows?`});
    return lsDq(D, 2, {kind: 'num', ans: a, sl, bug, hint, html: lsEq(fct ? `${n} = ${b} × ${SLOT}` : `${n} ÷ ${b} = ${SLOT}`), say: fct ? `${n} equals ${b} times what?` : `${n} divided by ${b} equals what?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = r => {
    const n = [12, 16, 18, 20, 24][Math.floor(r() * 5)];
    return {q: lsDq(D, 0, {kind: 'make', model: 'array', m: {r: n / ls3Rows(n), c: ls3Rows(n), n, big: 1}, eq: 'exact', ans: n, goal: 'arrN', raw: 1, sl: {n}, demo: [2, n / 2],
      html: lsEq(n) + lsCap(`Make ${n} dots in equal rows, any way.`), say: `Make ${n} dots in equal rows, any way you like.`}), nudge: `Make exactly ${n} dots, more than one row.`,
    react: v => { const [a, b] = Array.isArray(v) ? v : /×/.test(v) ? String(v).split('×').map(Number) : [2, n / 2]; return {ctx: {n, a, b}, lines: [`${qN(a, 'row')} of ${b} ${a == 1 ? 'makes' : 'make'} ${n}.`]}; }};
  };
  D.name = c => ({html: `<div class="pkq">${VIZ.array(c.a, c.b)}</div>` + lsEq(fct ? `${c.n} = ${c.a} × ${c.b}` : `${c.n} ÷ ${c.b} = ${c.a}`), sl: c});
  return D;
}
// Prime or Composite: a composite number makes an array with more than one row; the test and Show items ask for a factor (typed)
const LS3_BRIEF_PRIME = `Explore: the child makes an array of {n} dots any way they like (more than one row).
Name it: the array they made; lines on it (slots {n}: all the dots, {a}: the rows, {b}: how many in each row) and the idea: a composite number makes an array with more than one row; a prime number makes only one row.
Together (slot {n}: the number; never whether it is prime): line 1 before building {n} dots in more than one row, line 2 before choosing prime or composite for {n}, line 3 the same with no picture.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two numbers; the child types a factor that is not 1 or the number itself, no help, inside a small job in the world (slot {n}).`;
function ls3Prime(id, t, g, idea, home) {
  const D = ls3(id, t, g, {test: 3, petSt: 1, bugs: ['oddPrime'], brief: LS3_BRIEF_PRIME, idea, home, fb: '{n} is {a} times {b}.',
    slots: {remember: ['a', 'b'], explore: ['n'], name: ['n', 'a', 'b'], together: ['n'], check: ['ans'], show: ['n']}});
  const SP = [21, 33, 35, 39, 51, 55, 57, 65, 77, 85, 91, 95], PR = [17, 19, 23, 29, 31, 37, 41, 43, 47, 53], CO = [24, 28, 30, 32, 36, 40, 42, 45, 48, 27, 49, 63];
  D.q = (st, r) => {
    if (st == 3) { const n = SP[Math.floor(r() * SP.length)]; return lsDq(D, 2, {kind: 'num', ans: SP.includes(n) ? [3, 5, 7].find(p => n % p == 0) : 2, goal: 'factor', m: {n}, sl: {n},
      html: lsEq(n) + lsCap(`Type a factor of ${n}. Not 1 or ${n}.`) + SLOT, say: `Type a factor of ${n} that is not 1 and not ${n}.`, bug: {oddPrime: [1, n]},
      hint: {k: 'text', s: 'Try dividing by 3, 5 and 7.'}}); }
    if (st == 0) { const n = CO[Math.floor(r() * CO.length)], a = [3, 4, 5, 6, 7].find(x => n % x == 0 && n / x <= 10);
      return lsDq(D, 0, {kind: 'make', model: 'array', m: {r: a, c: n / a, n, big: 1}, eq: 'exact', ans: n, goal: 'arrN', raw: 1, sl: {n},
        html: lsEq(n) + lsCap(`Make ${n} in more than one row.`), say: `Make ${n} dots in equal rows, more than one row.`, hint: {k: 'text', s: `Try ${a} rows.`}}); }
    const n = r() < .65 ? SP.concat(CO.filter(x => x % 2))[Math.floor(r() * 16)] : PR[Math.floor(r() * PR.length)], ans = PR.includes(n) ? 'prime' : 'composite';
    return lsPick(D.sk, D.lv, st, ans, lsEq(n) + lsCap(st == 1 ? 'Prime or composite? Try dividing by 3, 5 and 7.' : 'Prime or composite?') + SLOT,
      `Is ${n} prime or composite?`, [['prime', 'Prime'], ['composite', 'Composite']], {pk: false, sl: {n}, bug: {oddPrime: ans == 'composite' ? ['prime'] : []},
        hint: {k: 'text', s: 'A composite number has a factor besides 1 and itself. Try 3, 5 and 7.'}, after: `${n} is ${ans}.`});
  };
  D.warm = ls3WarmFact(D, 3, 9);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'array', m: {r: 4, c: 6, n: 24, big: 1}, eq: 'exact', ans: 24, goal: 'arrN', raw: 1, sl: {n: 24}, demo: [4, 6],
    html: lsEq(24) + lsCap('Make 24 in equal rows, any way.'), say: 'Make 24 dots in equal rows, any way you like.'}), nudge: 'Make exactly 24 dots, more than one row.',
  react: v => { const [a, b] = Array.isArray(v) ? v : [4, 6]; return {ctx: {n: 24, a, b}, lines: [`${qN(a, 'row')} of ${b} ${a == 1 ? 'makes' : 'make'} 24.`]}; }});
  D.name = c => ({html: `<div class="pkq">${VIZ.array(c.a, c.b)}</div>` + lsEq(`${c.n} = ${c.a} × ${c.b}`), sl: c});
  return D;
}

/* ---- multiplying with blocks: Times Tens & Hundreds, Times 11 & 12, 2-Digit Times 1-Digit, Big Times 1-Digit ----
   Stage 0 puts every group's blocks in (each place times the number) and the child trades ten of a place for one of the next; stage 1
   the blocks and a typed product; stage 2 the symbols. */
const LS3_BRIEF_BMUL = `Explore: the child makes any number with blocks (rods are tens, little cubes are ones, flats are hundreds); the app then says how much that many groups of it makes (no slots in the task).
Name it: the blocks of a product; lines on it (slots {n}: the number they made, {b}: how many groups, {sum}: the product) and the idea: multiply each place, then trade ten of a place for one of the next.
Together (slots {a} {b}: the problem {a} times {b}; never the product, the answer): line 1 before a build (every group's blocks are in; they trade ten for one of the next place), line 2 before a picture of the blocks (they type the product), line 3 before the problem in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two products to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3BMul(id, t, g, kind, bugs, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs, brief: LS3_BRIEF_BMUL, idea, home, fb: '{b} groups of {n} make {sum}.',
    slots: {remember: ['a', 'b'], explore: [], name: ['n', 'b', 'sum'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  // [a, b, the blocks of every group (biggest place first) or null when nothing needs trading, places]
  const pick = r => {
    for (;;) {
      let a, b;
      if (kind == 'tens') { a = lsRi(r, 2, 9); const big = r() < .35, k = lsRi(r, 2, big ? 4 : 9); b = big ? 100 * k : 10 * k; if (big && a * k > 9) continue; }
      else if (kind == 'el') { b = r() < .5 ? 11 : 12; a = lsRi(r, 2, 9); }
      else if (kind == '2d') { a = lsRi(r, 12, 49); b = lsRi(r, 2, 5); if (!(a % 10) || (a % 10) * b < 10 || (a % 10) * b > 19 || Math.floor(a / 10) * b > 19) continue; }
      else { a = lsRi(r, 102, 399); b = lsRi(r, 2, 4); const d = lsDigits(a, 3); if (d[2] * b < 10 || d.some(x => x * b > 19) || a * b > 999 || !d[2]) continue; }
      const c = a * b, pl = c >= 100 ? 3 : 2;
      const s = kind == 'tens' ? (b >= 100 ? null : a * b / 10 >= 10 ? [0, a * b / 10, 0] : null) : kind == 'el' ? lsDigits(b, pl).map(x => x * a)
        : lsDigits(a, pl).map(x => x * b);
      const s0 = s && s.some(x => x > 9) ? s : null;
      return [a, b, s0, pl];
    }
  };
  D.q = (st, r) => {
    const [a, b, s0, pl] = pick(r), c = a * b, sl = {a, b}, mc = (kind == 'el' ? lsDigits(b, pl).map(x => x * a) : lsDigits(a, pl).map(x => x * b)).reduce((s, x) => s * 10 + x % 10, 0);
    const bug = kind == 'tens' ? {tens0: [c / 10], zeros: [c * 10]} : {mcarry: [mc], tens0: [kind == 'el' ? a + a * (b - 10) : lsDigits(a, 3).reduce((s, x) => s + x * b, 0)],
      skip: kind == 'el' ? [c - b, c + b] : []};
    const hint = {k: 'html', html: `<div class="pkhint">${lsBlocks(s0 || lsDigits(c, pl))}<div>Multiply each place. Ten of a place trade for one of the next.</div></div>`,
      w: 'Multiply each place. Trade ten for one of the next place.'};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'b10r', m: {places: pl, target: c}, goal: 'regroup', eq: 'value', ans: c, sl, bug, hint, s0,
      html: lsEq(`${a} × ${b}`) + lsCap(s0 ? 'All the blocks are in. Trade so each place has nine or fewer.' : 'Make the answer with blocks.'),
      say: s0 ? `${a} times ${b}. All the blocks are in. Trade ten for one of the next place.` : `${a} times ${b}. Make the answer with blocks.`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${lsBlocks(s0 || lsDigits(c, pl))}</div>` + lsEq(`${a} × ${b} = ${SLOT}`),
      say: `${a} times ${b} equals what?`});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(`${a} × ${b} = ${SLOT}`), say: `${a} times ${b} equals what?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  const k = kind == 'tens' ? 3 : kind == 'el' ? 12 : 3;
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'b10r', m: {places: 2}, goal: 'moved', eq: 'value', ans: 23, sl: {}, demo: [2, 3],
    html: lsCap('Make any number with blocks!'), say: `Make any number with rods and cubes. I will show you ${k} groups of it.`}), nudge: 'Put in some blocks, then check.',
  react: v => { const n = lsVal({model: 'b10r', m: {places: 2}}, v); return {ctx: {n, b: k, sum: n * k}, lines: [`${k} groups of ${n} make ${n * k}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsBlocks(lsDigits(c.sum, c.sum >= 100 ? 3 : 2))}</div>` + lsEq(`${c.b} × ${c.n} = ${c.sum}`), sl: c});
  if (kind == '2d' || kind == '3d') {
    D.fix = {fn: k2FixMbig, nums: r => pick(r).slice(0, 2), label: ([a, b]) => `${a} × ${b} = ?`, sl: ([a, b]) => ({a, b}), code: {zero: 'tens0'}};
    D.mine = kind == '2d' ? ls3Mine([24, 3], [12, 2], [99, 9], [[1, 10], [1]], ['Number', 'Times'], s => `${s[0]} × ${s[1]}`, s => s[0] % 10 > 0)
      : ls3Mine([132, 3], [102, 2], [999, 9], [[1, 10, 100], [1]], ['Number', 'Times'], s => `${s[0]} × ${s[1]}`, s => String(s[0]).split('').filter(x => x != '0').length >= 2);
  }
  return D;
}

/* ---- multiplying with the area model: 2-Digit Times 2-Digit, 3-Digit Times 2-Digit ---- */
const LS3_BRIEF_AREA = `Explore: the child picks any two numbers to multiply with steppers (no slots in the task); the app shows the area model of them.
Name it: the area model of their numbers, cut into tens and ones with each part's product; lines on it (slots {a} {b}: the numbers, {sum}: the product) and the idea: multiply each part, then add the parts.
Together (slots {a} {b}: the problem; never the product, the answer): line 1 before an area model with every part's product shown (they add the parts), line 2 before an area model with the parts empty (they type the product), line 3 before the problem in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two products to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3Area(id, t, g, big, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['tens0', 'part', 'slip'], brief: LS3_BRIEF_AREA, idea, home, fb: '{a} times {b} is {sum}.',
    slots: {remember: ['a', 'b'], explore: [], name: ['a', 'b', 'sum'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  const pick = r => { for (;;) { const a = big ? lsRi(r, 102, 499) : lsRi(r, 12, 49), b = lsRi(r, 12, big ? 29 : 49); if (a % 10 && b % 10) return [a, b]; } };
  D.q = (st, r) => {
    const [a, b] = pick(r), c = a * b, o = b % 10, tn = b - o, sl = {a, b}, bug = {tens0: [a * o + a * tn / 10], part: [a * o, a * tn], slip: [c + 10, c - 10]};
    const hint = {k: 'html', html: `<div class="pkhint">${lsAreaModel(a, b, {parts: true, splitA: !big})}<div>Add the parts: ${a * tn} + ${a * o}.</div></div>`, w: 'Multiply each part, then add the parts.'};
    if (st == 0) return lsDq(D, 0, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${lsAreaModel(a, b, {parts: true, splitA: !big})}</div>` + lsCap('Add the parts.') + lsEq(`${a} × ${b} = ${SLOT}`),
      say: `${a} times ${b}. Add the parts of the area model.`, max: 6});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${lsAreaModel(a, b, {splitA: !big})}</div>` + lsEq(`${a} × ${b} = ${SLOT}`),
      say: `${a} times ${b} equals what? Work out each part.`, max: 6});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(`${a} × ${b} = ${SLOT}`), say: `${a} times ${b} equals what?`, max: 6});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pickn', m: {v: big ? [123, 14] : [23, 14], lo: [big ? 101 : 11, 11], hi: [big ? 499 : 49, 49], ds: [big ? [1, 10, 100] : [1, 10], [1, 10]],
    lab: ['First number', 'Second number'], fmt: s => `${s[0]} × ${s[1]}`}, raw: 1, goal: 'mine', eq: 'value', ans: 1, sl: {},
    html: lsCap('Pick any two numbers to multiply.'), say: 'Pick any two numbers to multiply.'}), nudge: 'Change a number, then check.',
  react: v => { const [a, b] = Array.isArray(v) ? v : [23, 14]; return {ctx: {a, b, sum: a * b}, lines: [`${a} times ${b} is ${a * b}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsAreaModel(c.a, c.b, {parts: true, splitA: !big})}</div>` + lsEq(`${c.a} × ${c.b} = ${c.sum}`), sl: c});
  D.fix = {fn: k2FixMbig, nums: pick, label: ([a, b]) => `${a} × ${b} = ?`, sl: ([a, b]) => ({a, b}), code: {zero: 'tens0'}};
  D.mine = big ? ls3Mine([215, 23], [101, 11], [999, 99], [[1, 10, 100], [1, 10]], ['First number', 'Second number'], s => `${s[0]} × ${s[1]}`, s => s[1] % 10 > 0)
    : ls3Mine([23, 14], [11, 11], [99, 99], [[1, 10], [1, 10]], ['First number', 'Second number'], s => `${s[0]} × ${s[1]}`, s => s[1] % 10 > 0);
  return D;
}

/* ---- dividing with blocks: Divide 2-Digit Numbers, Divide with Leftovers, Divide Big Numbers ----
   Stage 0 shows the number's blocks and the child builds ONE of the equal groups; stage 1 the blocks and a typed answer; stage 2 the
   symbols. A leftover is typed after R. */
const LS3_BRIEF_DIVB = `Explore: the child picks a number and how many equal groups to share it into, with steppers (no slots in the task); the app says how many in each group and how many are left.
Name it: the blocks of one group; lines on it (slots {n}: the number shared, {b}: the groups, {a}: in each group, {k}: left over) and the idea: share the biggest place first; leftovers break into the next place.
Together (slots {n}: the number, {b}: the groups; never the answer): line 1 before building one of {b} equal groups from {n}'s blocks, line 2 before a picture of {n}'s blocks (they type the answer), line 3 before the division in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two divisions to type, no help, inside a small job in the world (slots {n} {b}).`;
function ls3DivB(id, t, g, kind, bugs, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs, brief: LS3_BRIEF_DIVB, idea, home, fb: kind == 'rem' ? '{n} shared into {b} groups is {a} each, {k} left over.' : '{n} shared into {b} groups is {a} each.',
    slots: {remember: ['a', 'b'], explore: [], name: ['n', 'b', 'a', 'k'], together: ['n', 'b'], check: ['ans'], show: ['n', 'b']}});
  const pick = r => {
    for (;;) {
      const d = lsRi(r, 2, kind == 'big' ? 6 : 6), q = kind == 'big' ? lsRi(r, 101, Math.floor(999 / d)) : lsRi(r, 11, Math.floor(99 / d)), m = kind == 'rem' ? lsRi(r, 1, d - 1) : 0, n = q * d + m;
      if (n > (kind == 'big' ? 999 : 99) || n < (kind == 'big' ? 200 : 20)) continue;
      const lead = +String(n)[0];
      if (lead % d == 0 && r() < .7) continue; // most need a trade of the first place
      return [n, d, q, m];
    }
  };
  D.q = (st, r) => {
    const [n, d, q, m] = pick(r), pl = String(n).length, ql = q >= 100 ? 3 : 2, sl = {n, b: d}, ans = m ? `${q}R${m}` : q;
    const drop = +String(n).split('').map(x => Math.floor(+x / d)).join(''), vs = m ? x => String(x).replace('R', ' remainder ') : null;
    const bug = m ? {remBig: [`${q - 1}R${m + d}`], drop: drop != q ? [`${drop}R${m}`] : []} : {drop: [drop], zero0: /\d0/.test(String(q)) ? [+String(q).replace(/(\d)0/, '$1')] : [], slip: [q + 1, q - 1]};
    const hint = {k: 'text', s: `Share the biggest place first. What is left breaks into the next place.`};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'b10r', m: {places: ql, target: q}, goal: 'value', eq: 'value', ans: q, sl, bug: {}, hint,
      html: `<div class="pkq">${lsBlocks(lsDigits(n, pl))}</div>` + lsEq(`${n} ÷ ${d}`) + lsCap(`Share into ${d} equal groups. Make one group.${m ? ' Some are left over.' : ''}`),
      say: `${n} divided by ${d}. Share the blocks into ${d} equal groups, and make one group.`});
    const o = m ? {sep: 'R', vsay: vs} : {};
    if (st == 1) return lsDq(D, 1, Object.assign({kind: 'num', ans, sl, bug, hint, html: `<div class="pkq">${lsBlocks(lsDigits(n, pl))}</div>` + lsEq(`${n} ÷ ${d} = ${m ? SLOT_R : SLOT}`),
      say: `Share ${n} into ${d} equal groups. How many in each?${m ? ' And how many are left?' : ''}`}, o));
    return lsDq(D, 2, Object.assign({kind: 'num', ans, sl, bug, hint, html: lsEq(`${n} ÷ ${d} = ${m ? SLOT_R : SLOT}`), say: `${n} divided by ${d} equals what?`}, o));
  };
  D.warm = ls3WarmFact(D, 2, 6);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pickn', m: {v: [57, 4], lo: [10, 2], hi: [99, 9], ds: [[1, 10], [1]], lab: ['Number', 'Groups'], fmt: s => `${s[0]} ÷ ${s[1]}`},
    raw: 1, goal: 'mine', eq: 'value', ans: 1, sl: {}, html: lsCap('Pick a number to share, and how many groups.'), say: 'Pick a number to share, and how many equal groups.'}),
  nudge: 'Change a number, then check.',
  react: v => { const [n, b] = Array.isArray(v) ? v : [57, 4], a = Math.floor(n / b), k = n % b; return {ctx: {n, b, a, k}, lines: [`${n} shared into ${b} groups is ${a} each${k ? `, and ${k} left over` : ''}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsBlocks(lsDigits(c.a, c.a >= 100 ? 3 : 2))}</div>` + lsEq(`${c.n} ÷ ${c.b} = ${c.a}${c.k ? ' R' + c.k : ''}`), sl: c});
  D.fix = {fn: k2FixDiv, nums: r => pick(r).slice(0, 2), label: ([n, d]) => `${n} ÷ ${d} = ?`, sl: ([n, d]) => ({n, b: d}), code: {rem: 'remBig', zero: 'zero0'}, vsay: v => String(v).replace(/ ?R ?/, ' remainder ')};
  D.mine = kind == 'big' ? ls3Mine([432, 3], [100, 2], [999, 9], [[1, 10, 100], [1]], ['Number', 'Groups'], s => `${s[0]} ÷ ${s[1]}`, s => s[0] >= s[1] * 10)
    : ls3Mine([57, 4], [20, 2], [99, 9], [[1, 10], [1]], ['Number', 'Groups'], s => `${s[0]} ÷ ${s[1]}`, s => s[0] >= s[1] * 2);
  return D;
}

/* ---- taking away 3-digit numbers with blocks: 3-Digit Take Away, Take Away Across Zeros ---- */
const LS3_BRIEF_SUB = `Explore: the child has a number's blocks (flats are hundreds, rods tens, cubes ones) and takes away as many as they like (slot {a}: the blocks they start with).
Name it: the blocks left; lines on what they did (slots {a} {b} {diff}: they had {a}, took {b}, {diff} are left) and the idea: when a place runs out, break one from the next place.
Together (slots {a} {b}; never the answer): line 1 before a build (take {b} away from {a}'s blocks, breaking a hundred or a ten when a place runs out), line 2 before a picture of {a}'s blocks (they type what is left), line 3 before the problem in columns.
Remember: a warm-up: make a number with blocks (slot {n}).
Show: two take-aways in columns to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3Sub(id, t, g, zero, idea, home) {
  const D = ls3(id, t, g, {bugs: ['col', 'keep', 'slip'], brief: LS3_BRIEF_SUB, idea, home, fb: '{a} take away {b} leaves {diff}.',
    slots: {remember: ['n'], explore: ['a'], name: ['a', 'b', 'diff'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  const pick = r => {
    for (;;) {
      const a = zero ? lsRi(r, 2, 9) * 100 + (r() < .3 ? 0 : 0) + lsRi(r, 0, 8) : lsRi(r, 301, 989), b = lsRi(r, 101, a - 50), x = lsDigits(a, 3), y = lsDigits(b, 3);
      if (zero ? x[1] == 0 && y[2] > x[2] && y[1] > 0 : y[2] > x[2] && x[1] > 0 && a - b >= 10) return [a, b];
    }
  };
  D.q = (st, r) => {
    const [a, b] = pick(r), c = a - b, sl = {a, b, diff: c}, ab = [a, b, '-'], bug = {slip: [c + 10, c - 10]};
    const hint = {k: 'html', w: 'Take away the ones first. Not enough? Break one from the next place.',
      html: `<div class="pkhint">${lsBlocks(lsDigits(a, 3))}<div>Take away the ones first. Not enough? Break one from the next place.</div></div>`};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'b10r', m: {places: 3, target: c}, goal: 'value', eq: 'value', ans: c, ab, sl, bug, hint, s0: lsDigits(a, 3),
      html: lsEq(`${a} − ${b}`) + lsCap(`Take away ${b}.`), say: `${a} take away ${b}. Take the blocks away.`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, ab, sl, bug, hint, html: `<div class="pkq">${lsBlocks(lsDigits(a, 3))}</div>` + lsEq(`${a} − ${b} = ${SLOT}`), say: `${a} minus ${b} equals what?`});
    const m = mathQ(a, '-', b, c, 'c', true);
    return lsDq(D, 2, {kind: 'num', ans: c, ab, sl, bug, hint, html: m.html, say: m.say});
  };
  D.warm = lsWarmB10(D, 201, 899);
  D.exp = r => {
    const a = zero ? lsRi(r, 3, 8) * 100 + lsRi(r, 1, 9) : lsRi(r, 321, 876);
    return {q: lsDq(D, 0, {kind: 'make', model: 'b10r', m: {places: 3}, s0: lsDigits(a, 3), goal: 'fewer', eq: 'value', ans: a - 1, sl: {a},
      html: lsEq(a) + lsCap('Take some away!'), say: `Here are ${a}. Take away as many as you like.`}), nudge: 'Tap minus to take blocks away. A trade button breaks one into ten.',
    react: v => { const d = lsVal({model: 'b10r', m: {places: 3}}, v); return {ctx: {a, b: a - d, diff: d}, lines: [`${a} take away ${a - d} leaves ${d}.`]}; }};
  };
  D.name = c => ({html: `<div class="pkq">${lsBlocks(lsDigits(c.diff, 3))}</div>` + lsEq(`${c.a} − ${c.b} = ${c.diff}`), sl: c});
  D.fix = {fn: k2FixSub, nums: pick, label: ([a, b]) => `${a} − ${b} = ?`, sl: ([a, b]) => ({a, b}), code: {flip: 'col', trade: 'keep'}};
  D.mine = ls3Mine([503, 278], [100, 100], [999, 999], [[1, 10, 100], [1, 10, 100]], ['Top number', 'Take away'], s => `${s[0]} − ${s[1]}`, s => s[0] > s[1]);
  return D;
}

/* ---- big numbers in columns: Add 4-Digit Numbers, Take Away Big Numbers, Add Big Numbers ---- */
const LS3_BRIEF_BIG = `Explore: the child makes any four-digit number on a place-value chart (thousands, hundreds, tens, ones) with steppers (no slots in the task).
Name it: the chart of their number; lines on it (slots {n}: the number, {a}: its thousands digit) and the idea: line up the places, work from the ones, and trade when a place needs it.
Together (slots {a} {b}: the two numbers; never the answer): line 1 before both numbers on a place-value chart (they type the answer), line 2 before the problem written in columns, line 3 before the problem in a row.
Remember: a warm-up: make a number with blocks (slot {n}).
Show: two problems to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3Big(id, t, g, op, digits, idea, home) {
  const add = op == '+', D = ls3(id, t, g, {petSt: 1, bugs: add ? ['nocarry', 'cat', 'slip'] : ['col', 'keep', 'slip'], brief: LS3_BRIEF_BIG, idea, home, fb: 'Your number {n} has {a} thousands.',
    slots: {remember: ['n'], explore: [], name: ['n', 'a'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  const lo = Math.pow(10, digits - 1), pick = r => {
    for (;;) {
      const a = lsRi(r, lo, 10 * lo - 1), b = lsRi(r, lo, 10 * lo - 1);
      if (add ? a + b < 10 * lo && lsCols(a, b, (x, y) => x + y).some(s => s >= 10) : a > b && lsCols(a, b, (x, y) => x - y).some(s => s < 0)) return [a, b];
    }
  };
  const pl = Array.from({length: digits}, (_, i) => digits - 1 - i);
  D.q = (st, r) => {
    const [a, b] = pick(r), c = add ? a + b : a - b, sl = {a, b}, ab = [a, b, add ? '+' : '-'], bug = {slip: [c + 10, c - 10, c + 100]};
    const hint = {k: 'text', s: add ? 'Add the ones first. Ten in a place trade for one of the next place.' : 'Take away the ones first. Not enough? Trade one from the next place.'};
    const o = {kind: 'num', ans: c, ab, sl, bug, hint, max: 7};
    if (st == 0) return lsDq(D, 0, Object.assign(o, {html: `<div class="pkq">${lsPvChart(a, pl, {rows: [a, b]})}</div>` + lsEq(`${ffComma(a)} ${add ? '+' : '−'} ${ffComma(b)} = ${SLOT}`),
      say: `${a} ${add ? 'plus' : 'minus'} ${b}. The places are lined up. Work from the ones.`}));
    if (st == 1) { const m = mathQ(a, add ? '+' : '-', b, c, 'c', true); return lsDq(D, 1, Object.assign(o, {html: m.html, say: m.say})); }
    return lsDq(D, 2, Object.assign(o, {html: lsEq(`${ffComma(a)} ${add ? '+' : '−'} ${ffComma(b)} = ${SLOT}`), say: `${a} ${add ? 'plus' : 'minus'} ${b} equals what?`}));
  };
  D.warm = lsWarmB10(D, 101, 999);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pvc', m: {pl: [3, 2, 1, 0]}, goal: 'moved', eq: 'value', ans: 1000, sl: {}, demo: [4, 2, 0, 7],
    html: lsCap('Make any number on the chart!'), say: 'Make any number on the place value chart. Use the thousands too.'}), nudge: 'Change a place, then check.',
  react: v => { const n = Array.isArray(v) ? K2MM.pvc.val({m: {pl: [3, 2, 1, 0]}}, v) : +v; return {ctx: {n, a: Math.floor(n / 1000)}, lines: [`You made ${n}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsPvChart(c.n, [3, 2, 1, 0])}</div>` + lsEq(ffComma(c.n)), sl: c});
  if (digits == 4) {
    D.fix = add ? {fn: k2FixAdd, nums: pick, label: ([a, b]) => `${a} + ${b} = ?`, sl: ([a, b]) => ({a, b}), code: {carry: 'nocarry'}}
      : {fn: k2FixSub, nums: pick, label: ([a, b]) => `${a} − ${b} = ?`, sl: ([a, b]) => ({a, b}), code: {flip: 'col', trade: 'keep'}};
  }
  return D;
}

/* ---- place value: Place Value to 999,999, Decimal Place Value, Powers of Ten ---- (the place-value chart) */
const LS3_BRIEF_PV = `Explore: the child makes any number on a place-value chart with one stepper a place (no slots in the task).
Name it: the chart of their number; lines on it (slots {n}: the number, {a}: one digit of it, {value}: what that digit is worth) and the idea: each place is worth ten times the place to its right.
Together (SLOTS): line 1 before building {n} on the chart, line 2 before a picture of a chart (they type what a digit is worth), line 3 before the same in symbols only.
Remember: a warm-up: make a number with blocks (slot {n}).
Show: two items to type, no help, inside a small job in the world (SHOW).`;
const LS3_BRIEF_P10 = `Explore: the child makes any number on a place-value chart with one stepper a place (no slots in the task).
Name it: the chart of their number and of it times ten; lines on it (slots {n}: their number, {value}: it times ten) and the idea: times ten moves every digit one place to the left; divided by ten, one place to the right.
Together (slots {n}: the number, {k}: ten, a hundred or a thousand; never the answer): line 1 before building {n} times or divided by {k} on the chart, line 2 before a picture of {n} on a chart (they type the answer), line 3 before the problem in symbols only.
Remember: a warm-up: make a number with blocks (slot {n}).
Show: two problems to type, no help, inside a small job in the world (slots {n} {k}).`;
function ls3Pv(id, t, g, kind, idea, home) {
  const dec = kind == 'dec', p10 = kind == 'p10', pl = dec ? [1, 0, -1, -2] : p10 ? [3, 2, 1, 0, -1, -2] : [5, 4, 3, 2, 1, 0];
  const D = ls3(id, t, g, {petSt: 1, bugs: p10 ? ['place', 'given'] : ['given', 'place'], idea, home, fb: p10 ? '{n} times ten is {value}.' : 'In {n}, the {a} is worth {value}.',
    brief: p10 ? LS3_BRIEF_P10 : LS3_BRIEF_PV.replace('SLOTS', 'slots {n}: the number, {a}: the digit asked about; never what it is worth, the answer').replace('SHOW', 'slots {n} {a}'),
    slots: p10 ? {remember: ['n'], explore: [], name: ['n', 'value'], together: ['n', 'k'], check: ['ans'], show: ['n', 'k']}
      : {remember: ['n'], explore: [], name: ['n', 'a', 'value'], together: [['n'], ['n', 'a'], ['n', 'a']], check: ['ans'], show: ['n', 'a']}});
  const say = v => k2SayNum(+v), shw = v => (dec || p10 ? String(v) : ffComma(v));
  D.q = (st, r) => {
    if (p10) {
      for (;;) {
        const k = [10, 100, 1000][lsRi(r, 0, 2)], mul = r() < .6, n = mul ? (r() < .5 ? lsRi(r, 2, 99) : lsRi(r, 12, 99) / 10) : lsRi(r, 2, 99) * (k == 10 ? 1 : k == 100 ? 1 : 10), c = k2Clean(mul ? n * k : n / k);
        if (c >= 10000 || c < .01 || Math.abs(c * 100 - Math.round(c * 100)) > 1e-9) continue;
        const sl = {n, k}, bug = {place: [k2Clean(mul ? n * k / 10 : n / k * 10), k2Clean(mul ? n * k * 10 : n / k / 10)].filter(x => x < 1e5 && x >= .01), given: [n]};
        // round-6 W1 (owner 2026-12-21): a ÷ item's own Together line (q.tw): "Divide it by {k}." / "What do you get divided by {k}?"
        const e = `${n} ${mul ? '×' : '÷'} ${k}`, o = {sl, bug, pad: 'dec', max: 7, vsay: say, tw: mul || st > 1 ? undefined : st ? [/^.* times/, 'What do you get divided by'] : ['Times it', 'Divide it'], hint: {k: 'text', s: mul ? `Times ${k}: every digit moves ${String(k).length - 1} place${k > 10 ? 's' : ''} to the left.` : `Divided by ${k}: every digit moves ${String(k).length - 1} place${k > 10 ? 's' : ''} to the right.`}};
        // R8-A C9 (owner 2026-12-22): byLine: the Together line already asks it, so the item's own question is not said after it
        if (st == 0) return lsDq(D, 0, Object.assign(o, {kind: 'make', model: 'pvc', m: {pl, target: c}, goal: 'value', eq: 'value', ans: c, pad: null, byLine: 1, html: `<div class="pkq">${lsPvChart(n, pl)}</div>` + lsEq(e) + lsCap('Make the answer on the chart.'),
          say: `${say(n)} ${mul ? 'times' : 'divided by'} ${k}. Make the answer on the chart.`}));
        if (st == 1) return lsDq(D, 1, Object.assign(o, {kind: 'num', ans: c, eq: 'value', byLine: 1, html: `<div class="pkq">${lsPvChart(n, pl)}</div>` + lsEq(`${e} = ${SLOT}`), say: `${say(n)} ${mul ? 'times' : 'divided by'} ${k} equals what?`}));
        return lsDq(D, 2, Object.assign(o, {kind: 'num', ans: c, eq: 'value', html: lsEq(`${e} = ${SLOT}`), say: `${say(n)} ${mul ? 'times' : 'divided by'} ${k} equals what?`}));
      }
    }
    for (;;) {
      const n = dec ? lsRi(r, 102, 9899) / 100 : lsRi(r, 10203, 987654), ds = pl.map(p => ls3Digit(n, p)), ps = pl.filter((p, i) => ds[i] && ds.filter(x => x == ds[i]).length == 1 && (dec || p >= 1));
      if (!ps.length || dec && ds.every(x => !x)) continue;
      const p = ps[Math.floor(r() * ps.length)], a = ls3Digit(n, p), v = k2Clean(a * Math.pow(10, p)), sl = {n: shw(n), a};
      const bug = {given: [a], place: [k2Clean(v * 10), k2Clean(v / 10)].filter(x => x >= .01)}, hint = {k: 'html', html: `<div class="pkhint">${lsPvChart(n, pl, {mark: p})}<div>The ${a} is in the ${LS_PVN[p].toLowerCase()} place.</div></div>`, w: `The ${a} is in the ${LS_PVN[p].toLowerCase()} place.`};
      const o = {sl, bug, hint, vsay: say, max: 7};
      if (st == 0) return lsDq(D, 0, Object.assign(o, {kind: 'make', model: 'pvc', m: {pl: pl.filter(x => dec || x <= Math.floor(Math.log10(n))), target: n}, goal: 'value', eq: 'value', ans: n, bug: {},
        html: lsEq(shw(n)) + lsCap('Make it on the chart.'), say: `Make ${say(n)} on the place value chart.`}));
      if (st == 1) return lsDq(D, 1, Object.assign(o, {kind: 'num', ans: v, pad: dec ? 'dec' : null, eq: 'value', html: `<div class="pkq">${lsPvChart(n, pl, {mark: p})}</div>` + lsCap(`What is the ${a} worth?`) + SLOT,
        say: `In ${say(n)}, what is the ${a} worth?`}));
      return lsDq(D, 2, Object.assign(o, {kind: 'num', ans: v, pad: dec ? 'dec' : null, eq: 'value', html: lsEq(shw(n)) + lsCap(`What is the ${a} worth?`) + SLOT, say: `In ${say(n)}, what is the ${a} worth?`}));
    }
  };
  D.warm = lsWarmB10(D, 101, 999);
  const epl = dec ? [1, 0, -1, -2] : p10 ? [2, 1, 0, -1] : [5, 4, 3, 2, 1, 0];
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pvc', m: {pl: epl}, goal: 'moved', eq: 'value', ans: dec || p10 ? 1 : 100000, sl: {}, demo: epl.map((x, i) => [3, 4, 0, 5, 2, 7][i]),
    html: lsCap('Make any number on the chart!'), say: 'Make any number you like on the place value chart.'}), nudge: 'Change a place, then check.',
  react: v => {
    const n = Array.isArray(v) ? K2MM.pvc.val({m: {pl: epl}}, v) : +v, top = epl.find(p => ls3Digit(n, p)), a = top == null ? 0 : ls3Digit(n, top), val = top == null ? 0 : k2Clean(a * Math.pow(10, top));
    return {ctx: p10 ? {n, value: k2Clean(n * 10)} : {n: shw(n), a, value: shw(val)}, lines: []}; // R8-A C9: Name it says "You built {n}." next
  }});
  D.name = c => (p10 ? {html: `<div class="pkq">${lsPvChart(+c.n, [3, 2, 1, 0, -1, -2], {rows: [+c.n, +c.value]})}</div>` + lsEq(`${c.n} × 10 = ${c.value}`), sl: c}
    : {html: `<div class="pkq">${lsPvChart(+String(c.n).replace(/,/g, ''), epl)}</div>` + lsEq(c.n), sl: c});
  return D;
}

/* ---- rounding on a number line: Round to 10, Round to 100, Round Big Numbers, Round Decimals ---- */
const LS3_BRIEF_RND = `Explore: a number line between two round numbers; the child puts the pin anywhere on it (slots {a} {b}: the two ends).
Name it: the line with their number; lines on it (slots {n}: their number, {a}: what it rounds to) and the idea: find the two round numbers it sits between, then the nearer one; halfway rounds up.
Together (slot {n}: the number to round; never the rounded number, the answer): line 1 before sliding a pin on the line to the rounded number, line 2 before a picture of the line (they type the rounded number), line 3 before the number with no line.
Remember: a warm-up: what comes next counting by tens (slot {k}).
Show: two numbers to round, no help, inside a small job in the world (slot {n}).`;
function ls3Round(id, t, g, kind, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['trunc', 'rup'], brief: LS3_BRIEF_RND, idea, home, fb: '{n} rounds to {a}.',
    slots: {remember: ['k'], explore: ['a', 'b'], name: ['n', 'a'], together: ['n'], check: ['ans'], show: ['n']}});
  const U = {ten: 10, hund: 100, big: 1000, dec: .1}[kind], W = {ten: 'ten', hund: 'hundred', big: 'thousand', dec: 'tenth'}[kind], say = v => k2SayNum(+v);
  const pick = r => {
    for (;;) {
      const n = kind == 'ten' ? lsRi(r, 11, 98) : kind == 'hund' ? lsRi(r, 101, 989) : kind == 'big' ? lsRi(r, 1050, 9950) : lsRi(r, 102, 998) / 100;
      const lo = k2Clean(Math.floor(n / U + 1e-9) * U), hi = k2Clean(lo + U), up = n - lo >= U / 2 - 1e-9, a = up ? hi : lo;
      if (n == lo || Math.abs(n - lo - U / 2) < 1e-9 && r() < .5) continue;
      return {n, lo, hi, a};
    }
  };
  const line = ({lo, hi, n}) => ({min: lo, max: hi, step: k2Clean(U / 10), labels: [lo, k2Clean(lo + U / 2), hi], marks: [n]});
  D.q = (st, r) => {
    const x = pick(r), {n, lo, hi, a} = x, sl = {n}, bug = {trunc: [lo], rup: [hi]}, o = {sl, bug, vsay: say, pad: kind == 'dec' ? 'dec' : null, eq: 'value',
      // WORDS-MATH W18: a number exactly halfway is nearer to neither: its hint ends with the practice hint's rule
      hint: {k: 'text', s: Math.abs(n - lo - U / 2) < 1e-9 ? `${n} is between ${lo} and ${hi}. Halfway is ${k2Clean(lo + U / 2)}. Halfway or more? Round up. Less than halfway? Round down.`
        : `${n} is between ${lo} and ${hi}. Which one is it nearer to? Halfway is ${k2Clean(lo + U / 2)}.`}};
    const ask = `Round ${n} to the nearest ${W}.`;
    if (st == 0) { const snap = k2Clean(U / 10), k = Math.min(9, Math.max(1, Math.round((n - lo) / snap)));
      return lsLine(D.sk, D.lv, 0, a, line(x), lsCap(ask) + lsCap('Slide the pin to the rounded number.'), `${ask} Slide the pin to the rounded number.`, {sl, bug, vsay: say, hint: o.hint, pk: false, start: String(k2Clean(lo + k * snap)), snap, ansSay: say(a)}); }
    if (st == 1) return lsDq(D, 1, Object.assign(o, {kind: 'num', ans: a, html: `<div class="pkq">${VIZ.numLine(line(x))}</div>` + lsCap(ask) + SLOT, say: ask}));
    return lsDq(D, 2, Object.assign(o, {kind: 'num', ans: a, html: lsEq(n) + lsCap(ask) + SLOT, say: ask}));
  };
  D.warm = r => { const s = 10 * lsRi(r, 1, 6); return lsSeqQ(D, 0, s, 10); };
  D.exp = r => {
    const x = pick(r), L = line(x), mid = k2Clean(x.lo + 3 * U / 10);
    return {q: lsLine(D.sk, D.lv, 0, mid, Object.assign({}, L, {marks: []}), lsCap('Put the pin anywhere on the line.'), `Put the pin anywhere between ${x.lo} and ${x.hi}.`,
      {pk: false, goal: 'pin', start: String(k2Clean(x.lo + U / 2)), snap: k2Clean(U / 10), sl: {a: x.lo, b: x.hi}, demo: String(mid)}), nudge: 'Slide the pin, then check.',
    react: v => { const n = k2Clean(+v), a = n - x.lo >= U / 2 - 1e-9 ? x.hi : x.lo; return {ctx: {n, a, lo: x.lo, hi: x.hi}, lines: [`${n} rounds to ${a}.`]}; }};
  };
  D.name = c => { const lo = c.lo != null ? c.lo : k2Clean(Math.floor(c.n / U + 1e-9) * U); return {html: `<div class="pkq">${VIZ.numLine({min: lo, max: k2Clean(lo + U), step: k2Clean(U / 10), labels: [lo, k2Clean(lo + U / 2), k2Clean(lo + U)], marks: [c.n]})}</div>` + lsEq(`${c.n} → ${c.a}`), sl: c}; };
  return D;
}

/* ---- fractions on bars and lines: Name the Fraction, Fractions on a Line, Compare Fractions, Unlike Fractions, Equal Fractions,
   Simplest Form ---- */
const ls3FQ = (D, st, ans, html, say, o) => lsDq(D, st, Object.assign({kind: 'num', pad: 'frac', ans, html, say, vsay: ls3Say}, o));
const ls3Frs = (n, d) => ls3FrSay(`${n}/${d}`);
const LS3_BRIEF_FNAME = `Explore: a fraction bar cut into equal parts; the child shades any parts they like (no slots in the task).
Name it: the bar they shaded; lines on it (slots {top}: the parts shaded, {bottom}: all the equal parts) and the idea: the bottom number counts the equal parts, the top counts the parts we mean.
Together (slots {top} {bottom}: the fraction asked for; on the picture item they are the answer, so line 2 has no slots): line 1 before shading {top} of {bottom} parts on a bar, line 2 before a picture of a shaded bar (they type the fraction), line 3 before the same told in words (they type the fraction).
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two pictures; they type each fraction, no help, inside a small job in the world (no slots).`;
const LS3_BRIEF_FLINE = `Explore: a number line from 0 to 1 cut into equal jumps; the child puts the pin anywhere on it (slot {bottom}: how many equal jumps).
Name it: the line with their pin; lines on it (slots {top}: jumps from 0, {bottom}: all the jumps) and the idea: a fraction is a point on the line, counted in equal jumps from 0.
Together (slots {top} {bottom} on line 1 only; lines 2 and 3 have none, the fraction is the answer): line 1 before putting the pin on {top} of {bottom} jumps, line 2 before a picture of a marked line (they type the fraction), line 3 before the same told in words.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two marked lines; they type each fraction, no help, inside a small job in the world (no slots).`;
function ls3FName(id, t, g, line, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: line ? ['ticks', 'flip'] : ['unshaded', 'fpart'], brief: line ? LS3_BRIEF_FLINE : LS3_BRIEF_FNAME, idea, home, fb: '{top} of {bottom} equal parts.',
    slots: {remember: ['a', 'b'], explore: line ? ['bottom'] : [], name: ['top', 'bottom'], together: [['top', 'bottom'], [], []], check: ['ans'], show: []}});
  D.q = (st, r) => {
    const d = line ? lsRi(r, 3, 8) : lsRi(r, 3, 6), n = lsRi(r, 1, d - 1), ans = `${n}/${d}`, sl = {top: n, bottom: d};
    const bug = line ? {ticks: [`${n}/${d + 1}`], flip: [`${d}/${n}`]} : {unshaded: [`${d - n}/${d}`], fpart: [`${n}/${d - n}`], flip: [`${d}/${n}`]};
    const L = {min: 0, max: 1, step: 1 / d, den: d, labels: [0, 1]}, hint = {k: 'text', s: line ? `Count the jumps from 0 to 1: there are ${d}. Then count the jumps to the dot.` : `Count all the equal parts: that is the bottom number. Count the shaded ones: the top.`};
    if (st == 0) return line ? lsLine(D.sk, D.lv, 0, ans, L, lsCap('Put the pin on') + lsEq(ls3Fr(n, d)), `Put the pin on ${ls3Frs(n, d)}.`, {pk: false, snap: 1 / d, sl, bug: {}, hint, ansSay: ls3Frs(n, d)})
      : lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'bar', d, whole: 1}, ans, eq: 'value', ansSay: ls3Frs(n, d), sl, bug: {}, hint,
        html: lsCap('Shade') + lsEq(ls3Fr(n, d)) + lsCap('of the bar.'), say: `Tap the parts to shade ${ls3Frs(n, d)} of the bar.`});
    if (st == 1) return ls3FQ(D, 1, ans, `<div class="pkq">${line ? VIZ.numLine(Object.assign({}, L, {marks: [n / d]})) : VIZ.fracBar(n, d)}</div>` + lsCap(line ? 'What fraction is marked?' : 'What fraction is shaded?') + lsEq(SLOT_FRAC),
      line ? 'What fraction does the dot show?' : 'What fraction of the bar is shaded?', {sl, bug, hint, eq: 'value'}); // AUDIT-MATH M5: an equal fraction is right
    const j = `${n} jump${n > 1 ? 's' : ''}`;
    return ls3FQ(D, 2, ans, lsCap(line ? `The line from 0 to 1 has ${d} equal jumps. The dot is ${j} from 0.` : `${n} of ${d} equal parts are shaded.`) + lsEq(SLOT_FRAC),
      line ? `${d} equal jumps from 0 to 1. What fraction is ${j} from 0?` : `${n} of ${d} equal parts are shaded. What fraction is that?`, {sl, bug, hint, eq: 'value'});
  };
  // play-test round 2 (B8): Show is the picture item, as its line says ("Name each fraction you see."); the told-in-words item (stage
  // 2, "3 of 5 equal parts are shaded.") gave the answer away there
  D.showQ = r => D.q(1, r);
  D.warm = ls3WarmFact(D, 2, 5);
  D.exp = () => line ? {q: lsLine(D.sk, D.lv, 0, '0.25', {min: 0, max: 1, step: 1 / 4, den: 4, labels: [0, 1]}, lsCap('Put the pin anywhere on the line.'), 'Put the pin anywhere on the line.',
    {pk: false, goal: 'pin', start: '0.5', snap: 1 / 4, sl: {bottom: 4}, demo: '0.75'}), nudge: 'Slide the pin, then check.',
  react: v => { const n = Math.round(k2Val(v) * 4); return {ctx: {top: n, bottom: 4}, lines: [`You put it ${qN(n, 'jump')} from 0.`]}; }}
    : {q: lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'bar', d: 6, whole: 1}, ans: '2/6', eq: 'value', goal: 'some', sl: {}, demo: '2/6',
      html: lsCap('Shade any parts you like.'), say: 'Tap the bar to shade any parts you like.'}), nudge: 'Shade a part or more, then check.',
    react: v => { const n = Math.round(k2Val(v) * 6); return {ctx: {top: n, bottom: 6}, lines: []}; }}; // round-6 fix 7: Name it says "You shaded {top} of {bottom} parts." next (was said twice)
  D.name = c => ({html: `<div class="pkq">${line ? VIZ.numLine({min: 0, max: 1, step: 1 / c.bottom, den: c.bottom, labels: [0, 1], marks: [c.top / c.bottom]}) : VIZ.fracBar(c.top, c.bottom)}</div>` + lsEq(ls3Fr(c.top, c.bottom)), sl: c});
  return D;
}
// comparing two fractions on two bars (the fraction comparison of TEACH-PLAN-2 system B): the same top or the same bottom (3rd grade),
// or neither (4th grade); the typed item: the bigger fraction
const LS3_BRIEF_FCMP = `Explore: two fraction bars; the child shades any parts of each (no slots in the task).
Name it: the two bars they shaded, compared; lines on them (slots {a} of {x} parts on the top bar, {b} of {y} parts on the bottom bar) and the idea: compare how much of the same whole is shaded; more parts means smaller pieces.
Together (no slots: the fractions are on the screen and the app says them): line 1 before shading two fractions on two bars, line 2 before two shaded bars (they pick greater than, less than or equal), line 3 before the same with no bars.
Remember: a warm-up: name a shaded fraction (no slots).
Show: two pairs; they type the bigger fraction, no help, inside a small job in the world (no slots).`;
function ls3FCmp(id, t, g, unlike, idea, home) {
  const D = ls3(id, t, g, {test: 3, petSt: 1, bugs: ['bigden', 'small'], brief: LS3_BRIEF_FCMP, idea, home, fb: '{a} of {x} and {b} of {y}.',
    slots: {remember: [], explore: [], name: ['a', 'b', 'x', 'y'], together: [], check: ['ans'], show: []}});
  // GIVE-11: about 1 in 5 asks a pair that is equal ("=" was never right): the same fraction (same parts), or (unlike) one cut finer
  const pick = (r, eq) => {
    if (eq && r() < .2) { const a = lsRi(r, 1, 3), b = lsRi(r, a + 1, unlike ? 6 : 8), k = unlike ? lsRi(r, 2, Math.floor(12 / b)) : 1; return [a, b, a * k, b * k]; }
    for (;;) {
      let a, b, c, d;
      if (unlike) { b = lsRi(r, 2, 6); d = b * lsRi(r, 2, 2) <= 12 && r() < .5 ? b * 2 : lsRi(r, 3, 12); a = lsRi(r, 1, b - 1); c = lsRi(r, 1, d - 1); if (a == c || b == d) continue; }
      else if (r() < .55) { a = c = lsRi(r, 1, 3); b = lsRi(r, a + 1, 8); d = lsRi(r, a + 1, 8); if (b == d) continue; }
      else { b = d = lsRi(r, 3, 10); a = lsRi(r, 1, b - 1); c = lsRi(r, 1, b - 1); if (a == c) continue; }
      if (a * d == b * c) continue;
      return [a, b, c, d];
    }
  };
  D.q = (st, r) => {
    // R6-A1 (owner decision 2026-12-19, round-5 fix 1): the two bars shaded (two, R5-D5) are then compared: the next picture keeps them
    const P = st == 1 && r.fcp ? r.fcp : pick(r, st != 3);
    r.fcp = st == 0 ? P : null;
    const [a, b, c, d] = P, ans = a * d > b * c ? '>' : a * d < b * c ? '<' : '=', big = ans == '>' ? `${a}/${b}` : `${c}/${d}`, small = ans == '>' ? `${c}/${d}` : `${a}/${b}`;
    const bd = b > d ? '>' : '<', sl = {}, hint = {k: 'html', html: `<div class="pkhint">${ls3Bars([a, c], [b, d], {lab: true})}<div>Compare how much of each bar is shaded.</div></div>`, w: 'Compare how much of each bar is shaded.'};
    const f1 = ls3Fr(a, b), f2 = ls3Fr(c, d), s1 = ls3Frs(a, b), s2 = ls3Frs(c, d);
    if (st == 3) return ls3FQ(D, 2, big, lsEq(`${f1} or ${f2}?`) + lsCap('Type the bigger fraction.') + lsEq(SLOT_FRAC), `Which is bigger, ${s1} or ${s2}? Type the bigger fraction.`,
      {sl, hint, bug: {bigden: b != d && bd != ans ? [ans == '>' ? `${c}/${d}` : `${a}/${b}`] : [], small: [small]}});
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [b, d], ans: [a, c], lab: false}, goal: 'two', eq: 'value', ans, sl, bug: {}, hint, two: 1,
      html: lsEq(`${f1} and ${f2}`) + lsCap('Shade the top bar, then the bottom bar.'), say: `Shade ${s1} on the top bar and ${s2} on the bottom bar.`});
    return lsPick(D.sk, D.lv, st, ans, (st == 1 ? `<div class="pkq">${ls3Bars([a, c], [b, d], {lab: true})}</div>` : '') + lsEq(`${f1} ${SLOT} ${f2}`) + lsCap('Greater, less, or equal?'),
      `Is ${s1} greater than, less than, or equal to ${s2}?`, [['<'], ['='], ['>']], {pk: false, sl, hint, bug: {bigden: b != d ? [bd] : [], small: ans == '=' ? [] : [ans == '>' ? '<' : '>']},
        vsay: v => `${s1} ${LS_SIGN[v] || v} ${s2}`, after: `${s1} is ${ans == '>' ? 'greater than' : ans == '<' ? 'less than' : 'equal to'} ${s2}.`});
  };
  D.warm = r => { const d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return ls3FQ(D, 0, `${n}/${d}`, `<div class="pkq">${VIZ.fracBar(n, d)}</div>` + lsCap('What fraction is shaded?') + lsEq(SLOT_FRAC),
    'What fraction of the bar is shaded?', {sl: {}, hint: {k: 'text', s: 'All the parts on the bottom, the shaded parts on top.'}}); };
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [3, 6], ans: [1, 2], lab: false}, goal: 'shade', eq: 'value', ans: '1', sl: {}, demo: [2, 3],
    html: lsCap('Shade any parts of each bar.'), say: 'Shade any parts you like on the top bar and the bottom bar.'}), nudge: 'Shade some parts, then check.',
  react: v => { const [a, b] = Array.isArray(v) ? v : [2, 3], w = a * 6 > b * 3 ? 'more' : a * 6 < b * 3 ? 'less' : 'the same'; return {ctx: {a, b, x: 3, y: 6}, lines: [w == 'the same' ? 'You shaded the same amount.' : `The top bar has ${w} shaded.`]}; }}); // R8-A C7
  D.name = c => { const s = c.a * c.y > c.b * c.x ? '>' : c.a * c.y < c.b * c.x ? '<' : '='; return {html: `<div class="pkq">${ls3Bars([c.a, c.b], [c.x, c.y], {lab: true})}</div>` + lsEq(`${ls3Fr(c.a, c.x)} ${s} ${ls3Fr(c.b, c.y)}`), sl: c}; };
  return D;
}
// equal fractions and simplest form: the top bar is fixed and the child shades the bottom bar, cut in other parts, to match it
const LS3_BRIEF_FEQ = `Explore: two fraction bars, the top cut in thirds and the bottom in sixths; the child shades the same amount on both, any way (no slots in the task).
Name it: the two bars they shaded the same; lines on them (slots {a} of {x} parts on top, {b} of {y} parts below) and the idea: SAME.
Together (slots {top} {bottom}: the given fraction; never the answer): line 1 before shading the bottom bar to match {top} of {bottom} on the top bar, line 2 before two bars shaded the same (they type the missing number), line 3 before the same in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two to type, no help, inside a small job in the world (slots {top} {bottom}).`;
function ls3FEq(id, t, g, simp, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: simp ? ['oneSide', 'flip'] : ['addEq', 'given'], idea, home, fb: '{a} of {x} is the same as {b} of {y}.',
    brief: LS3_BRIEF_FEQ.replace('SAME', simp ? 'the simplest form has the fewest, biggest parts: divide the top and bottom by the same number' : 'multiply the top and bottom by the same number and the fraction stays the same'),
    slots: {remember: ['a', 'b'], explore: [], name: ['a', 'b', 'x', 'y'], together: ['top', 'bottom'], check: ['ans'], show: ['top', 'bottom']}});
  D.q = (st, r) => {
    let n, d, n2, d2;
    if (simp) { const k = lsRi(r, 2, 4); d2 = lsRi(r, 2, Math.floor(12 / k)); n2 = lsRi(r, 1, d2 - 1); while (k2Gcd(n2, d2) > 1) n2 = lsRi(r, 1, d2 - 1); n = n2 * k; d = d2 * k; }
    else { d = lsRi(r, 2, 4); n = lsRi(r, 1, d - 1); const k = lsRi(r, 2, Math.floor(12 / d)); n2 = n * k; d2 = d * k; }
    const sl = {top: n, bottom: d}, hint = {k: 'html', html: `<div class="pkhint">${ls3Bars([n, n2], [d, d2], {lab: true})}<div>${simp ? `Divide the top and the bottom by ${d / d2}.` : `Multiply the top and the bottom by ${d2 / d}.`}</div></div>`,
      w: simp ? 'Divide the top and the bottom by the same number.' : 'Multiply the top and the bottom by the same number.'};
    const bug = simp ? {oneSide: [`${n2}/${d}`, `${n}/${d2}`], flip: [`${d2}/${n2}`]} : {addEq: [n + d2 - d], given: [n]};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [d, d2], ans: [n, n2], lock: [true, false], lab: false}, s0: [n, 0], goal: 'equiv', eq: 'value', ans: n2, sl, bug: {}, hint,
      html: lsEq(`${ls3Fr(n, d)} = ${ls3Fr(lsQm, d2)}`) + lsCap('Shade the bottom bar to match the top.'), say: `Shade the bottom bar so it matches ${ls3Frs(n, d)}.`});
    const pic = st == 1 ? `<div class="pkq">${ls3Bars([n, n2], [d, d2])}</div>` : '';
    if (simp) return ls3FQ(D, st, `${n2}/${d2}`, pic + lsCap('Write it in simplest form.') + lsEq(`${ls3Fr(n, d)} = ${SLOT_FRAC}`), `Write ${ls3Frs(n, d)} in simplest form.`, {sl, bug, hint});
    return lsDq(D, st, {kind: 'num', ans: n2, sl, bug, hint, html: pic + lsEq(`${ls3Fr(n, d)} = ${ls3Fr(SLOT, d2)}`), say: `${ls3Frs(n, d)} equals how many ${FC_NAMES[d2] || 'parts'}s?`});
  };
  D.warm = ls3WarmFact(D, 2, 4);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [3, 6], ans: [1, 2], lab: false}, goal: 'same', eq: 'value', ans: '1', sl: {}, demo: [2, 4],
    html: lsCap('Shade the same amount on both bars.'), say: 'Shade the same amount on both bars, any way you like.'}), nudge: 'Make both bars shaded the same amount, then check.',
  react: v => { const [a, b] = Array.isArray(v) ? v : [2, 4]; return {ctx: {a, b, x: 3, y: 6}, lines: [`${ls3Frs(a, 3)} is the same as ${ls3Frs(b, 6)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${ls3Bars([c.a, c.b], [c.x, c.y], {lab: true})}</div>` + lsEq(`${ls3Fr(c.a, c.x)} = ${ls3Fr(c.b, c.y)}`), sl: c});
  return D;
}

/* ---- adding and multiplying fractions: Add & Subtract Parts, Whole × Fraction, Unlike Denominators, Multiply Fractions ---- */
const LS3_BRIEF_FOP = `Explore: EXP (no slots in the task).
Name it: what they made; lines on it (slots {a} {b}: the two numerators, {x}: the parts of the whole, {sum}: the result's numerator) and the idea: IDEA.
Together (slots {a} {b}: the two numerators, {x}: the bottom; never the answer): line 1 before LINE1, line 2 before a picture (they type the answer as a fraction), line 3 before the problem in symbols only.
Remember: a warm-up: name a shaded fraction (no slots).
Show: two problems to type as fractions, no help, inside a small job in the world (slots {a} {b} {x}).`;
// R9-A-1: the picture of a/b × c/d (Multiply Fractions): b rows by d columns, the a rows and the c columns lightly tinted, and the squares
// where they meet (the asked-for part) solid with a thick border
function ls3Meet(a, b, c, d) {
  const z = 40, sq = [];
  for (let i = 0; i < b * d; i++) {
    const y = Math.floor(i / d), x = i % d, r = y < a, k = x < c;
    sq.push(`<rect class="vp${r && k ? ' vs' : ''}"${r && k ? '' : ` style="fill:var(--${r ? 'math-tint' : k ? 'play-tint' : 'surface'})"`} data-m="${r && k ? 'both' : r ? 'row' : k ? 'col' : ''}" x="${4 + x * z}" y="${4 + y * z}" width="${z}" height="${z}"/>`);
  }
  return `<svg class="viz viz-area" viewBox="0 0 ${d * z + 8} ${b * z + 8}" style="--vw:${d * z + 8}" role="img" aria-label="grid of squares">${sq.join('')}<rect x="4" y="4" width="${c * z}" height="${a * z}" style="fill:none;stroke:var(--ink);stroke-width:5"/></svg>`;
}
function ls3Fop(id, t, g, kind, bugs, idea, home) {
  const W = {like: ['two fraction bars cut the same way; the child shades some of each', 'same-size parts add like things: add the tops, the bottom stays', 'shading {a} parts and then {b} more on one bar'],
    whole: ['two fraction bars cut the same way; the child shades some of each', 'a whole number times a fraction is that many copies of the fraction: multiply the top', 'counting the shaded parts on {a} copies of a bar'],
    unlike: ['two bars cut in thirds and sixths; the child shades the same amount on both', 'make the bottoms the same first (rename), then add the tops', 'renaming the first fraction on a bar cut into {x} parts'],
    mul: ['a grid of squares; the child shades any squares', 'part of a part: multiply the tops and multiply the bottoms', 'shading rows and columns of a grid where they overlap']}[kind];
  const D = ls3(id, t, g, {petSt: 1, bugs, idea, home, fb: '{a} and {b} make {sum} of {x} parts.',
    brief: LS3_BRIEF_FOP.replace('EXP', W[0]).replace('IDEA', W[1]).replace('LINE1', W[2]),
    slots: {remember: [], explore: [], name: ['a', 'b', 'x', 'sum'], together: ['a', 'b', 'x'], check: ['ans'], show: ['a', 'b', 'x']}});
  const pick = r => {
    for (;;) {
      if (kind == 'like') { const d = lsRi(r, 3, 6), add = r() < .65, a = lsRi(r, 1, d - 1), c = lsRi(r, 1, d - 1); if (add ? a + c >= d : a <= c) continue; return {a, b: d, c, d, op: add ? '+' : '−'}; }
      if (kind == 'whole') { const w = lsRi(r, 2, 4), d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return {a: w, b: 1, c: n, d, op: '×'}; }
      if (kind == 'unlike') { const [b, d] = [[2, 4], [2, 6], [3, 6], [2, 8], [4, 8], [2, 3], [3, 4], [2, 5], [4, 6]][lsRi(r, 0, 8)], L = b * d / k2Gcd(b, d), a = lsRi(r, 1, b - 1), c = lsRi(r, 1, d - 1);
        if (a * L / b + c * L / d > L) continue; return {a, b, c, d, op: '+', L}; }
      const b = lsRi(r, 2, 4), d = lsRi(r, 2, 6), a = lsRi(r, 1, b - 1), c = lsRi(r, 1, d - 1); if (b == d && a == c) continue; return {a, b, c, d, op: '×'};
    }
  };
  D.q = (st, r) => {
    // play-test 1: Unlike Denominators' Together picture (stage 1) right after its shading (stage 0) keeps that problem
    // R6-A1 (owner decision 2026-12-19, round-5 fix 1): Add & Subtract Parts' shading too: its picture next keeps that problem (two, R5-D5)
    const two = kind == 'unlike' || kind == 'like', x = two && st == 1 && r.fop ? r.fop : pick(r), {a, b, c, d, op} = x, sl = {a, b: c, x: d};
    if (two) r.fop = st == 0 ? x : null;
    let ans, bug, pic, pre = '', hint, s0q = null, tw;
    const F1 = kind == 'whole' ? a : ls3Fr(a, b), e = `${F1} ${op} ${ls3Fr(c, d)}`, S1 = kind == 'whole' ? a : ls3Frs(a, b), se = `${S1} ${op == '+' ? 'plus' : op == '−' ? 'minus' : 'times'} ${ls3Frs(c, d)}`;
    if (kind == 'like') { const n = op == '+' ? a + c : a - c; ans = `${n}/${d}`; bug = {addBot: op == '+' ? [`${n}/${2 * d}`] : [], slip: [`${n + 1}/${d}`, `${n - 1}/${d}`].filter(v => !/^0\/|^-/.test(v))};
      // R6-A1: a take-away's picture is what is left ("How many parts are shaded now?"); its lines are its own (q.tw, 52-lesson.js
      // togItem): the card's "4 parts are shaded. Clear 3." for "Shade 4 parts then shade 3 more on one bar.", the hint's words for "Add the tops"
      pic = op == '+' ? ls3Bars([a, c], [d, d], {lab: true}) : VIZ.fracBar(n, d); hint = {k: 'text', s: 'Same-size parts: the bottom stays. Work with the tops.'};
      if (op == '−') tw = st == 0 ? [/Shade \S+ parts then shade \S+ more on one bar\./, `${qN(a, 'part')} ${a == 1 ? 'is' : 'are'} shaded. Clear ${c}.`] : ['Add the tops. The bottom stays the same.', hint.s];
      s0q = {kind: 'make', model: 'parts', m: {shape: 'bar', d, whole: 1}, ans, eq: 'value', two: 1, s0: op == '−' ? Array.from({length: d}, (_, i) => +(i < a)) : null,
        html: lsEq(e) + lsCap(op == '+' ? `Shade ${qN(a, 'part')}, then ${c} more.` : `${qN(a, 'part')} ${a == 1 ? 'is' : 'are'} shaded. Clear ${c}.`), say: op == '+' ? `${se}. Shade ${qN(a, 'part')}, then ${c} more.` : `${se}. Clear ${c} of the shaded parts.`}; }
    else if (kind == 'whole') { ans = `${a * c}/${d}`; bug = {mulBot: [`${a * c}/${a * d}`], slip: [`${a * c + 1}/${d}`]};
      pic = `<div class="ls-copies">${Array.from({length: a}, () => VIZ.fracBar(c, d, {w: 150})).join('')}</div>`; hint = {k: 'text', s: `${a} copies of ${qN(c, 'part')}: count all the shaded parts. The part size stays.`};
      s0q = {kind: 'num', ans: a * c, html: `<div class="pkq">${pic}</div>` + lsEq(e) + lsCap(`How many ${FC_NAMES[d]}s are shaded in all?`) + SLOT, say: `${se}. How many ${FC_NAMES[d]}s are shaded in all?`}; }
    else if (kind == 'unlike') { const L = x.L, A = a * L / b, C = c * L / d; ans = `${A + C}/${L}`; bug = {addBot: [`${a + c}/${b + d}`], renameTop: A != a ? [`${a + C}/${L}`] : [], slip: [`${A + C + 1}/${L}`]};
      pic = ls3Bars([A, C], [L, L], {lab: true}); hint = {k: 'text', s: `Make both bottoms ${L}. Then add the tops.`};
      s0q = {kind: 'make', model: 'bars2', m: {d: [b, L], ans: [a, A], lock: [true, false], lab: false}, s0: [a, 0], goal: 'equiv', eq: 'value', ans: A, two: 1, // R5-D5: its total next (52f-wording.js)
        html: lsEq(e) + lsCap(`First, shade ${ls3Frs(a, b)} on a bar cut into ${L} parts.`), say: `${se}. First, shade the bottom bar to match ${ls3Frs(a, b)}.`}; }
    else { ans = `${a * c}/${b * d}`; bug = {mixAdd: [`${a * d + c * b}/${b * d}`], topOnly: [`${a * c}/${d}`, `${a * c}/${b}`]};
      pic = ls3Meet(a, b, c, d); hint = {k: 'text', s: `Shade ${a} of the ${b} rows and ${c} of the ${d} columns. Count where they meet.`};
      s0q = {kind: 'make', model: 'parts', m: {shape: 'grid', w: d, h: b, rect: [c, a], way: 1}, ans: a * c, eq: 'value', html: lsEq(e) + lsCap(`Shade ${qN(a, 'row')} and ${qN(c, 'column')} where they meet.`),
        say: `${se}. Shade a rectangle ${qN(c, 'square')} long and ${qN(a, 'row')} high.`}; }
    if (st == 0) return lsDq(D, 0, Object.assign({sl, bug: {}, hint, tw}, s0q));
    return ls3FQ(D, st, ans, (st == 1 ? `<div class="pkq">${pic}</div>` : '') + lsEq(`${e} = ${SLOT_FRAC}`), `${se} equals what?`, {sl, bug, hint, eq: 'value', tw: st == 2 ? tw : undefined, sw: !!tw}); // R8-A C6: sw, a take-away: no sand-story Show line (52-lesson.js)
  };
  D.warm = r => { const d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return ls3FQ(D, 0, `${n}/${d}`, `<div class="pkq">${VIZ.fracBar(n, d)}</div>` + lsCap('What fraction is shaded?') + lsEq(SLOT_FRAC),
    'What fraction of the bar is shaded?', {sl: {}, hint: {k: 'text', s: 'All the parts on the bottom, the shaded parts on top.'}}); };
  D.exp = () => (kind == 'mul' ? {q: lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'grid', w: 4, h: 3}, ans: 3, eq: 'value', goal: 'some', sl: {}, demo: '6',
    html: lsCap('Shade any squares you like.'), say: 'Tap the grid to shade any squares you like.'}), nudge: 'Shade a square or more, then check.',
  react: v => { const n = Math.round(k2Val(v)); return {ctx: {a: n, b: 12, x: 12, sum: n}, lines: [`You shaded ${n} of 12 squares.`]}; }}
    : kind == 'unlike' ? {q: lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [3, 6], ans: [1, 2], lab: false}, goal: 'same', eq: 'value', ans: '1', sl: {}, demo: [1, 2],
      html: lsCap('Shade the same amount on both bars.'), say: 'Shade the same amount on both bars, any way you like.'}), nudge: 'Make both bars shaded the same amount, then check.',
    react: v => { const [a, b] = Array.isArray(v) ? v : [1, 2]; return {ctx: {a, b, x: 6, sum: 2 * a, y: 3}, lines: [`${ls3Frs(a, 3)} is ${ls3Frs(b, 6)}.`]}; }}
      : {q: lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [6, 6], ans: [1, 2], lab: false}, goal: 'shade', eq: 'value', ans: '1', sl: {}, demo: [2, 3],
        html: lsCap('Shade some parts on each bar.'), say: 'Shade some parts on each bar, any way you like.'}), nudge: 'Shade some parts, then check.',
      react: v => { const [a, b] = Array.isArray(v) ? v : [2, 3]; return {ctx: {a, b, x: 6, sum: a + b}, lines: [`${ls3Frs(a, 6)} and ${ls3Frs(b, 6)} make ${ls3Frs(a + b, 6)}.`]}; }});
  D.name = c => {
    if (kind == 'mul') return {html: `<div class="pkq">${VIZ.areaGrid(4, 3, {n: Math.min(12, c.sum)})}</div>` + lsEq(ls3Fr(c.sum, 12)), sl: c};
    // play-test 1: no {a} {b} {sum} here, so the two lines on adding the same parts ("You shaded 2 and 4 out of 6. 4 out of 6 in all.") are not said
    if (kind == 'unlike') return {html: `<div class="pkq">${ls3Bars([c.a, c.b], [3, 6], {lab: true})}</div>` + lsEq(`${ls3Fr(c.a, 3)} = ${ls3Fr(c.b, 6)}`), sl: {x: c.x}};
    return {html: `<div class="pkq">${ls3Bars([c.a, c.b], [6, 6], {lab: true})}</div>` + lsEq(`${ls3Fr(c.a, 6)} + ${ls3Fr(c.b, 6)} = ${ls3Fr(c.sum, 6)}`), sl: c};
  };
  if (kind == 'like') {
    D.fix = {fn: k2FixFop, nums: r => { const x = pick(r); return [x.a, x.c, x.d, x.op == '+' ? 0 : 1]; }, label: ([a, c, d, m]) => `fop1 ${a}/${d} ${m ? '−' : '+'} ${c}/${d}`,
      sl: ([a, c, d]) => ({a, b: c, x: d}), code: {bottoms: 'addBot'}, vsay: ls3Say};
    D.mine = ls3Mine([2, 3, 8], [1, 1, 2], [11, 11, 12], [[1], [1], [1]], ['First top', 'Second top', 'Bottom'], s => `${s[0]}/${s[2]} + ${s[1]}/${s[2]}`, s => s[0] < s[2] && s[1] < s[2]);
  }
  if (kind == 'unlike') {
    D.fix = {fn: k2FixFop, nums: r => { const x = pick(r); return [x.a, x.b, x.c, x.d]; }, label: ([a, b, c, d]) => `fop3 ${a}/${b} + ${c}/${d}`,
      sl: ([a, b, c, d]) => ({a, b: c, x: d}), code: {bottom: 'renameTop', bottoms: 'addBot'}, vsay: ls3Say};
  }
  return D;
}

/* ---- decimals: Tenths & Hundredths, Compare Decimals, Add/Subtract Decimals, Multiply Decimals ---- */
const ls3DQ = (D, st, ans, html, say, o) => lsDq(D, st, Object.assign({kind: 'num', pad: 'dec', eq: 'value', ans, html, say, vsay: v => k2SayNum(+v), max: 6}, o));
const LS3_BRIEF_DTEN = `Explore: ten squares make one whole; the child shades any of them (no slots in the task).
Name it: the squares they shaded; lines on them (slot {n}: how many tenths) and the idea: the first place after the point is tenths, the next is hundredths.
Together (no slots: the decimal is the answer): line 1 before shading tenths of ten squares, line 2 before a picture of a shaded bar of ten (they type the decimal), line 3 before a fraction of ten or a hundred written as a decimal.
Remember: a warm-up: name a shaded fraction (no slots).
Show: two to type as decimals, no help, inside a small job in the world (no slots).`;
function ls3DTen(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['dzero', 'given'], brief: LS3_BRIEF_DTEN, idea, home, fb: '{n} tenths of the whole.',
    slots: {remember: [], explore: [], name: ['n'], together: [], check: ['ans'], show: []}});
  D.q = (st, r) => {
    const k = lsRi(r, 1, 9), hint = {k: 'text', s: 'Tenths sit right after the point. Hundredths sit next.'};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'grid', w: 5, h: 2, whole: 1}, ans: `0.${k}`, eq: 'value', sl: {}, hint, ansSay: qN(k, 'tenth'),
      html: lsCap('The ten squares are one whole. Shade') + lsEq(`0.${k}`), say: `The ten squares make one whole. Shade ${k2SayNum(k / 10)}.`});
    if (st == 1) return ls3DQ(D, 1, `0.${k}`, `<div class="pkq">${VIZ.fracBar(k, 10)}</div>` + lsCap('The bar is one whole. What decimal is shaded?') + SLOT, 'The bar is one whole. What decimal is shaded?',
      {sl: {}, hint, bug: {dzero: [`0.0${k}`], given: [k]}});
    if (r() < .5) return ls3DQ(D, 2, `0.${k}`, lsEq(`${ls3Fr(k, 10)} = ${SLOT}`), `${qN(k, 'tenth')} as a decimal is what?`, {sl: {}, hint, bug: {dzero: [`0.0${k}`], given: [k]}});
    const j = lsRi(r, 1, 9);
    return ls3DQ(D, 2, `0.0${j}`, lsEq(`${ls3Fr(j, 100)} = ${SLOT}`), `${qN(j, 'hundredth')} as a decimal is what?`, {sl: {}, hint, bug: {dzero: [`0.${j}`], given: [j]}});
  };
  D.warm = r => { const d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return ls3FQ(D, 0, `${n}/${d}`, `<div class="pkq">${VIZ.fracBar(n, d)}</div>` + lsCap('What fraction is shaded?') + lsEq(SLOT_FRAC),
    'What fraction of the bar is shaded?', {sl: {}, hint: {k: 'text', s: 'All the parts on the bottom, the shaded parts on top.'}}); };
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'grid', w: 5, h: 2, whole: 1}, ans: '0.3', eq: 'value', goal: 'some', sl: {}, demo: '0.4',
    html: lsCap('Shade any squares you like.'), say: 'The ten squares make one whole. Shade any squares you like.'}), nudge: 'Shade a square or more, then check.',
  react: v => { const n = Math.round(k2Val(v) * 10); return {ctx: {n}, lines: [`You shaded ${k2SayNum(n / 10)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${VIZ.fracBar(c.n, 10)}</div>` + lsEq(`${ls3Fr(c.n, 10)} = ${k2Clean(c.n / 10)}`), sl: c});
  return D;
}
const LS3_BRIEF_DCMP = `Explore: a place-value chart with ones, tenths and hundredths; the child makes any decimal (no slots in the task).
Name it: the chart of their number; lines on it (slot {n}: their number) and the idea: compare the ones, then the tenths, then the hundredths; more digits does not mean bigger.
Together (no slots: the numbers are on the screen and the app says them): line 1 before two decimals on a number line (they pick greater than, less than or equal), line 2 before the two on a place-value chart, line 3 before the two with no picture.
Remember: a warm-up: name a shaded fraction (no slots).
Show: two pairs; they type the bigger decimal, no help, inside a small job in the world (no slots).`;
function ls3DCmp(id, t, g, idea, home) {
  const D = ls3(id, t, g, {test: 3, petSt: 1, bugs: ['longer', 'small'], brief: LS3_BRIEF_DCMP, idea, home, fb: 'Your number is {n}.',
    slots: {remember: [], explore: [], name: ['n'], together: [], check: ['ans'], show: []}});
  // GIVE-11: about 1 in 5 asks tenths against the same hundredths (0.5 and 0.50: "=" was never right); y is then a string
  const pick = (r, eq) => { if (eq && r() < .2) { const a = lsRi(r, 1, 9) / 10; return r() < .5 ? [a, a.toFixed(2)] : [a.toFixed(2), a]; }
    for (;;) { const a = lsRi(r, 1, 9) / 10, b = lsRi(r, 11, 99) / 100; if (Math.abs(a - b) < 1e-9 || b % .1 < 1e-9) continue; return r() < .5 ? [a, b] : [b, a]; } };
  D.q = (st, r) => {
    const [x, y] = pick(r, st != 3), ans = +x > +y ? '>' : +x < +y ? '<' : '=', big = String(Math.max(x, y)), lg = String(x).length > String(y).length ? '>' : '<', sl = {}, hint = {k: 'text', s: 'Compare the tenths first. 0.5 is the same as 0.50.'};
    if (st == 3) return ls3DQ(D, 2, big, lsEq(`${x} or ${y}?`) + lsCap('Type the bigger number.') + SLOT, `Which is bigger, ${k2SayNum(x)} or ${k2SayNum(y)}? Type it.`,
      {sl, hint, bug: {longer: lg != ans ? [String(Math.min(x, y))] : [], small: [String(Math.min(x, y))]}});
    const pic = st == 0 ? VIZ.numLine({min: 0, max: 1, step: .1, labels: [0, .5, 1], marks: [+x, +y]}) : st == 1 ? lsPvChart(+x, [0, -1, -2], {rows: [+x, +y]}) : '';
    return lsPick(D.sk, D.lv, st, ans, (pic ? `<div class="pkq">${pic}</div>` : '') + lsEq(`${x} ${SLOT} ${y}`) + lsCap('Greater, less, or equal?'),
      `Is ${k2SayNum(x)} greater than, less than, or equal to ${k2SayNum(y)}?`, [['<'], ['='], ['>']], {pk: false, sl, hint, bug: {longer: [lg], small: ans == '=' ? [] : [ans == '>' ? '<' : '>']},
        vsay: v => `${k2SayNum(x)} ${LS_SIGN[v] || v} ${k2SayNum(y)}`, after: `${k2SayNum(x)} is ${ans == '>' ? 'greater than' : ans == '<' ? 'less than' : 'equal to'} ${k2SayNum(y)}.`});
  };
  D.warm = r => { const d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return ls3FQ(D, 0, `${n}/${d}`, `<div class="pkq">${VIZ.fracBar(n, d)}</div>` + lsCap('What fraction is shaded?') + lsEq(SLOT_FRAC),
    'What fraction of the bar is shaded?', {sl: {}, hint: {k: 'text', s: 'All the parts on the bottom, the shaded parts on top.'}}); };
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pvc', m: {pl: [0, -1, -2]}, goal: 'moved', eq: 'value', ans: 1, sl: {}, demo: [0, 4, 5],
    html: lsCap('Make any decimal on the chart!'), say: 'Make any decimal you like on the place value chart.'}), nudge: 'Change a place, then check.',
  react: v => { const n = Array.isArray(v) ? K2MM.pvc.val({m: {pl: [0, -1, -2]}}, v) : +v; return {ctx: {n}, lines: [`You made ${k2SayNum(n)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsPvChart(c.n, [0, -1, -2])}</div>` + lsEq(String(c.n)), sl: c});
  return D;
}
const LS3_BRIEF_DOP = `Explore: a place-value chart with ones, tenths and hundredths; the child makes any decimal (no slots in the task).
Name it: the chart of their number; lines on it (slot {n}: their number) and the idea: IDEA.
Together (slots {a} {b}: the two numbers; never the answer): line 1 before LINE1, line 2 before LINE2, line 3 before the problem in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two problems to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3DOp(id, t, g, mul, idea, home) {
  const div = mul == 'div';
  if (div) return ls3DDiv(id, t, g, idea, home);
  const D = ls3(id, t, g, {petSt: 1, bugs: mul ? ['dpt', 'slip'] : ['point', 'slip'], idea, home, fb: 'Your number is {n}.',
    brief: LS3_BRIEF_DOP.replace('IDEA', mul ? 'multiply as if there were no points, then count the digits after both points' : 'line up the points; a whole number has its point at the end')
      .replace('LINE1', mul ? 'multiplying the same digits without the points' : 'the two numbers lined up on a place-value chart (they type the answer)')
      .replace('LINE2', mul ? 'putting the point into the answer' : 'the problem written in columns with the points lined up'),
    slots: {remember: ['a', 'b'], explore: [], name: ['n'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  const pick = r => {
    if (mul) { const x = lsRi(r, 2, 49) / 10, y = r() < .6 ? lsRi(r, 2, 9) : lsRi(r, 2, 9) / 10; return x % 1 ? [x, y] : [k2Clean(x + .1), y]; }
    for (;;) { const w = lsRi(r, 2, 19), dv = lsRi(r, 101, 999) / 100, add = r() < .6; if (!add && dv > w) continue; return add ? (r() < .5 ? [w, dv, '+'] : [dv, w, '+']) : [w, dv, '−']; }
  };
  D.q = (st, r) => {
    const [x, y, op0] = pick(r), op = mul ? '×' : op0, c = k2Clean(mul ? x * y : op == '+' ? x + y : x - y), sl = {a: x, b: y}, sv = v => k2SayNum(v), w = op == '+' ? 'plus' : op == '−' ? 'minus' : 'times';
    let bug;
    if (mul) bug = {dpt: [k2Clean(c * 10), k2Clean(c / 10)], slip: [k2Clean(c + y)]};
    else { const W = Number.isInteger(x) ? x : y, P = k2Dp(Number.isInteger(x) ? y : x), wn = W / Math.pow(10, P), X = Number.isInteger(x) ? wn : x, Y = Number.isInteger(x) ? y : wn; bug = {point: [k2Clean(op == '+' ? X + Y : X - Y)].filter(v => v >= 0), slip: [k2Clean(c + 1), k2Clean(c - 1)]}; }
    const hint = {k: 'text', s: mul ? 'Multiply without the points. Then count the digits after both points.' : 'Line up the points. A whole number has its point at the end.'};
    // owner decision 2026-12-15: round-2 wording: a subtraction's Together line is "Take these away. Line up the points first." (play-test
    // round 2: 13 − 1.68 was introduced "We add these."; "Take these away." is sub4's, recorded) via q.tw (52-lesson.js togItem). Show's
    // two lines are mixing amounts ("How much in all?"): Show asks sums
    const o = op == '−' ? {sl, bug, hint, tw: ['We add these.', 'Take these away.']} : {sl, bug, hint};
    if (st == 0) {
      if (mul) { const X = +String(x).replace('.', ''), Y = +String(y).replace('.', ''); return lsDq(D, 0, Object.assign(o, {kind: 'num', ans: X * Y, bug: {}, html: lsEq(`${x} × ${y}`) + lsCap('First, multiply without the points:') + lsEq(`${X} × ${Y} = ${SLOT}`),
        say: `${sv(x)} times ${sv(y)}. First multiply without the points: ${X} times ${Y}.`})); }
      return ls3DQ(D, 0, c, `<div class="pkq">${lsPvChart(x, [1, 0, -1, -2], {rows: [x, y]})}</div>` + lsEq(`${x} ${op} ${y} = ${SLOT}`), `${sv(x)} ${w} ${sv(y)}. The points are lined up.`, o);
    }
    if (st == 1) {
      if (mul) { const X = +String(x).replace('.', ''), Y = +String(y).replace('.', ''); return ls3DQ(D, 1, c, lsCap(`${X} × ${Y} = ${X * Y}. Now put the point in.`) + lsEq(`${x} × ${y} = ${SLOT}`), `${X} times ${Y} is ${X * Y}. So ${sv(x)} times ${sv(y)} equals what?`, o); }
      return ls3DQ(D, 1, c, ST.vert([x.toFixed(2), y.toFixed(2)], op == '+' ? '+' : '−', SLOT), `${sv(x)} ${w} ${sv(y)} equals what?`, o);
    }
    return ls3DQ(D, 2, c, lsEq(`${x} ${op} ${y} = ${SLOT}`), `${sv(x)} ${w} ${sv(y)} equals what?`, o);
  };
  D.warm = ls3WarmFact(D, 2, 9);
  if (!mul) D.showQ = r => { for (let k = 0; k < 40; k++) { const q = D.q(D.test, r); if (!q.tw) return q; } return D.q(D.test, r); }; // R2-A: as the Show lines say
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pvc', m: {pl: [0, -1, -2]}, goal: 'moved', eq: 'value', ans: 1, sl: {}, demo: [2, 4, 5],
    html: lsCap('Make any decimal on the chart!'), say: 'Make any decimal you like on the place value chart.'}), nudge: 'Change a place, then check.',
  react: v => { const n = Array.isArray(v) ? K2MM.pvc.val({m: {pl: [0, -1, -2]}}, v) : +v; return {ctx: {n}, lines: [`You made ${k2SayNum(n)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsPvChart(c.n, [0, -1, -2])}</div>` + lsEq(String(c.n)), sl: c});
  D.fix = mul ? {fn: k2FixDecMul, nums: pick, label: ([x, y]) => `${x} × ${y} = ?`, sl: ([x, y]) => ({a: x, b: y}), code: (i, k) => (i == 0 ? 'slip' : 'dpt'), vsay: v => k2SayNum(+v)}
    : {fn: k2FixDecAdd, nums: pick, label: ([x, y, op]) => `${x} ${op} ${y} = ?`, sl: ([x, y]) => ({a: x, b: y}), code: {point: 'point'}, vsay: v => k2SayNum(+v)};
  return D;
}

/* ---- measuring: Perimeter, Area, Volume of a Box ---- */
const LS3_BRIEF_GEO = `Explore: EXP (no slots in the task).
Name it: what they made; lines on it (slots {a} {b}: its sides, {sum}: WHAT) and the idea: IDEA.
Together (slots {a} {b}: the sides; never the answer): line 1 before LINE1, line 2 before LINE2, line 3 before the sides told in words only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3Geo(id, t, g, kind, bugs, idea, home) {
  const W = {per: ['the child makes any rectangle of dots with steppers', 'the distance around', 'perimeter is the distance around: add all the sides', 'a rectangle with all four sides labelled (they add them)', 'a rectangle with two sides labelled (they type the perimeter)'],
    area: ['the child shades any squares on a grid', 'the squares inside', 'area counts the squares inside: rows times how many in each row', 'shading a rectangle on a grid', 'a picture of a shaded rectangle (they type the area)'],
    vol: ['the child makes any array of cubes: one layer', 'the cubes in the box', 'volume counts the cubes: one layer times how many layers', 'one layer of a box and how many layers (they type the volume)', 'a picture of a box (they type the volume)']}[kind];
  const D = ls3(id, t, g, {petSt: 1, bugs, idea, home, fb: kind == 'per' ? 'Around {a} by {b} is {sum}.' : kind == 'area' ? 'You shaded {sum} squares.' : 'One layer of {a} by {b} is {sum} cubes.',
    brief: LS3_BRIEF_GEO.replace('EXP', W[0]).replace('WHAT', W[1]).replace('IDEA', W[2]).replace('LINE1', W[3]).replace('LINE2', W[4]).replace(kind == 'vol' ? 'slots {a} {b}: the sides' : '@', kind == 'vol' ? 'slots {a} {b}: the length and width, {k}: the layers' : '@')
      .replace(kind == 'vol' ? 'inside a small job in the world (slots {a} {b})' : '@', 'inside a small job in the world (slots {a} {b} {k})'),
    slots: {remember: ['a', 'b'], explore: [], name: ['a', 'b', 'sum'], together: kind == 'vol' ? ['a', 'b', 'k'] : ['a', 'b'], check: ['ans'], show: kind == 'vol' ? ['a', 'b', 'k'] : ['a', 'b']}});
  D.q = (st, r) => {
    if (kind == 'per') {
      let a = lsRi(r, 2, 12), b = lsRi(r, 2, 9); if (a == b) a++;
      const c = 2 * a + 2 * b, sl = {a, b}, bug = {area: [a * b], half: [a + b]}, hint = {k: 'text', s: `Go around: ${a} + ${b} + ${a} + ${b}.`};
      if (st == 0) return lsDq(D, 0, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.rectSides(a, b, {w: a, h: b}, {all: 1, unit: 'cm'})}</div>` + lsCap('Add all four sides.') + SLOT + ' cm', say: `A rectangle ${a} centimeters by ${b}. Add all four sides.`});
      if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.rectSides(a, b, {w: a, h: b}, {unit: 'cm'})}</div>` + lsCap('What is the perimeter?') + SLOT + ' cm', say: `A rectangle ${a} centimeters by ${b}. What is its perimeter?`});
      return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsCap(`A rectangle is ${a} cm long and ${b} cm wide. Perimeter?`) + SLOT + ' cm', say: `A rectangle is ${a} centimeters long and ${b} wide. What is its perimeter?`});
    }
    if (kind == 'area') {
      const big = st == 2, a = lsRi(r, 2, big ? 9 : 6), b = lsRi(r, 2, big ? 9 : 4), c = a * b, sl = {a, b}, bug = {perim: [2 * a + 2 * b], mulAdd: [a + b]}, hint = {k: 'text', s: `${b} rows of ${a} squares.`};
      if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'grid', w: 6, h: 4, rect: [a, b]}, ans: c, eq: 'value', sl, bug: {}, hint, ansSay: `${c} squares`,
        html: lsCap(`Shade a rectangle ${a} squares long and ${b} squares wide.`), say: `Shade a rectangle ${a} squares long and ${b} squares wide.`});
      if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.areaGrid(a, b)}</div>` + lsCap('What is the area in squares?') + SLOT, say: 'How many squares is the area?'});
      return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsCap(`A rectangle is ${a} units long and ${b} units wide. Area?`) + SLOT, say: `A rectangle is ${a} units long and ${b} wide. What is its area?`});
    }
    const a = lsRi(r, 2, 6), b = lsRi(r, 2, 5), k = lsRi(r, 2, 5), c = a * b * k, sl = {a, b, k}, bug = {layer: [a * b], mulAdd: [a + b + k]}, hint = {k: 'text', s: `One layer is ${a} × ${b}. There are ${k} layers.`};
    if (st == 0) return lsDq(D, 0, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.array(b, a)}</div>` + lsCap(`One layer of cubes. The box has ${k} layers like it. How many cubes?`) + SLOT,
      say: `One layer has ${b} rows of ${a} cubes. The box has ${k} layers. How many cubes?`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: `<div class="pkq">${VIZ.solid([{l: a, h: k}], {w: b})}</div>` + lsCap(`${a} long, ${b} wide, ${k} high. Volume?`) + SLOT,
      say: `A box ${a} cubes long, ${b} wide and ${k} high. What is its volume?`});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(`${a} × ${b} × ${k} = ${SLOT}`), say: `A box is ${a} by ${b} by ${k}. What is its volume?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = kind == 'area' ? () => ({q: lsDq(D, 0, {kind: 'make', model: 'parts', m: {shape: 'grid', w: 6, h: 4}, ans: 6, eq: 'value', goal: 'some', sl: {}, demo: '8',
    html: lsCap('Shade any squares you like.'), say: 'Tap the grid to shade any squares you like.'}), nudge: 'Shade a square or more, then check.',
  react: v => { const n = Math.round(k2Val(v)); return {ctx: {a: n, b: 1, sum: n}, lines: [`You shaded ${qN(n, 'square')}.`]}; }})
    : ls3ArrExp(D, kind == 'per' ? 'Make any rectangle of dots you like.' : 'Make one layer of cubes, any size you like.',
      (a, b) => ({ctx: {a, b, sum: kind == 'per' ? 2 * a + 2 * b : a * b}, lines: kind == 'per' ? [`Around ${a} by ${b} is ${2 * a + 2 * b}.`] : []})); // R8-A C9: Volume's Name it says "One layer of {a} by {b} holds {sum} cubes." next
  D.name = c => (kind == 'per' ? {html: `<div class="pkq">${VIZ.rectSides(c.b, c.a, {w: c.b, h: c.a}, {all: 1})}</div>` + lsEq(`${c.b} + ${c.a} + ${c.b} + ${c.a} = ${c.sum}`), sl: c}
    : kind == 'area' ? {html: `<div class="pkq">${VIZ.areaGrid(6, 4, {n: Math.min(24, c.sum)})}</div>` + lsEq(qN(c.sum, 'square')), sl: c}
      : {html: `<div class="pkq">${VIZ.solid([{l: c.b, h: 2}], {w: c.a})}</div>` + lsEq(`${c.a} × ${c.b} = ${c.sum}`), sl: c});
  return D;
}

/* ---- Order of Operations (times and divide first; the pet's steps can do the plus first) ---- */
const LS3_BRIEF_OOO = `Explore: the child picks three numbers for a problem of the form {a} plus {b} times {k}, with steppers (no slots in the task).
Name it: their problem worked out; lines on it (slots {a} {b} {k}: the three numbers, {sum}: the answer) and the idea: times and divide come before plus and minus.
Together (slots {a} {b} {k}: the numbers; never the answer): line 1 before working out the times part first, line 2 before the whole problem with the times part marked, line 3 before the problem in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two problems to type, no help, inside a small job in the world (slots {a} {b} {k}).`;
function ls3Ooo(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['order', 'slip'], brief: LS3_BRIEF_OOO, idea, home, fb: '{a} plus {b} times {k} is {sum}.',
    slots: {remember: ['a', 'b'], explore: [], name: ['a', 'b', 'k', 'sum'], together: ['a', 'b', 'k'], check: ['ans'], show: ['a', 'b', 'k']}});
  const pick = r => { for (;;) { const a = lsRi(r, 2, 20), b = lsRi(r, 2, 9), k = lsRi(r, 2, 9), f = r() < .6; return [a, b, k, f ? '+' : '×']; } };
  D.q = (st, r) => {
    const [a, b, k, o] = pick(r), e = o == '+' ? `${a} + ${b} × ${k}` : `${a} × ${b} + ${k}`, c = o == '+' ? a + b * k : a * b + k, sl = {a, b, k};
    const bug = {order: [o == '+' ? (a + b) * k : a * (b + k)], slip: [c + 1, c - 1]}, hint = {k: 'text', s: 'Do the times part first. Then add.'};
    const sp = e.replace('+', 'plus').replace('×', 'times').replace('×', 'times');
    if (st == 0) { const x = o == '+' ? b : a, y = o == '+' ? k : b; return lsDq(D, 0, {kind: 'num', ans: x * y, sl, bug: {}, hint, html: lsEq(e) + lsCap('First, the times part:') + lsEq(`${x} × ${y} = ${SLOT}`), say: `${sp}. First the times part: ${x} times ${y}.`}); }
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(o == '+' ? `${a} + <u>${b} × ${k}</u> = ${SLOT}` : `<u>${a} × ${b}</u> + ${k} = ${SLOT}`) + lsCap('The times part first.'), say: `${sp} equals what? The times part first.`});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, html: lsEq(`${e} = ${SLOT}`), say: `${sp} equals what?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pickn', m: {v: [3, 4, 5], lo: [1, 1, 1], hi: [20, 9, 9], ds: [[1], [1], [1]], lab: ['First', 'Second', 'Third'], fmt: s => `${s[0]} + ${s[1]} × ${s[2]}`},
    raw: 1, goal: 'mine', eq: 'value', ans: 1, sl: {}, html: lsCap('Pick three numbers.'), say: 'Pick any three numbers for this problem.'}), nudge: 'Change a number, then check.',
  react: v => { const [a, b, k] = Array.isArray(v) ? v : [3, 4, 5]; return {ctx: {a, b, k, sum: a + b * k}, lines: [`${a} plus ${b} times ${k} is ${a + b * k}.`]}; }});
  D.name = c => ({html: lsEq(`${c.a} + ${c.b} × ${c.k}`) + lsEq(`${c.a} + ${c.b * c.k} = ${c.sum}`), sl: c});
  D.fix = {fn: k2FixOoo, nums: r => pick(r), label: ([a, b, k, o]) => (o == '×' ? `${a} × ${b} + ${k} = ?` : `${a} + ${b} × ${k} = ?`), sl: ([a, b, k]) => ({a, b, k}), code: {order: 'order'}};
  D.mine = ls3Mine([3, 4, 5], [1, 1, 1], [20, 9, 9], [[1], [1], [1]], ['First', 'Second', 'Third'], s => `${s[0]} + ${s[1]} × ${s[2]}`, () => true);
  return D;
}

/* ---- more: Time to the Minute, Find the Missing Side, Convert Units, Mixed Numbers, Divide Decimals ---- */
const LS3_BRIEF_TIME = `Explore: a clock with two hands the child moves, the long hand by one minute or five; they set any time they like (no slots in the task).
Name it: the clock they set; lines on it (slots {time}: the time as it is said, {hour}: the hour) and the idea: count the long hand by fives to the last number, then on by ones.
Together (line 1 slot {time}; lines 2 and 3 have none, the time is the answer): line 1 before setting {time} on the clock, line 2 before reading a clock picture and picking its time, line 3 before working out the minute from where the long hand points.
Remember: a warm-up: set an o'clock time (slot {time}).
Show: two minutes to type, no help, inside a small job in the world (no slots).`;
function ls3Time(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['minute', 'given'], brief: LS3_BRIEF_TIME, idea, home, fb: 'You set {time}.',
    slots: {remember: ['time'], explore: [], name: ['time', 'hour'], together: [['time'], [], []], check: ['ans'], show: []}});
  D.q = (st, r) => {
    let m; do m = lsRi(r, 1, 58); while (m % 5 == 0);
    const h = lsRi(r, 1, 12), mm = String(m).padStart(2, '0'), ans = `${h}:${mm}`, k = Math.floor(m / 5), e = m % 5, sl = {time: mmTimeSay(h, m), hour: h};
    const hint = {k: 'html', html: `<div class="pkhint">${VIZ.clock(h, m)}<div>Count by fives to the ${k || 12}, then on by ones.</div></div>`, w: 'Count by fives, then on by ones.'};
    if (st == 0) return lsDq(D, 0, {kind: 'make', model: 'hands', m: {one: true}, eq: 'exact', ans, ansSay: mmTimeSay(h, m), hm: [h, m], sl, hint, bug: {},
      html: lsEq(ans) + lsCap('Set the clock.'), say: `Show ${mmTimeSay(h, m)} on the clock.`});
    if (st == 1) {
      const o = [[5, 10], [5, 55], [55, 50]][Math.floor(r() * 3)], ch = [...new Set([ans, ...o.map(x => `${h}:${String((m + x) % 60).padStart(2, '0')}`)])]; // GIVE-06: 5 minutes off on one side or both
      return lsPick(D.sk, D.lv, 1, ans, `<div class="pkq">${VIZ.clock(h, m)}</div>` + lsCap('What time is it?') + SLOT, 'What time does the clock show?', ch.sort().map(x => [x]),
        {hm: [h, m], sl: {}, hint, pk: false, bug: {minute: ch.filter(x => x != ans)}, vsay: v => mmTimeSay(...String(v).split(':').map(Number)), after: `It is ${mmTimeSay(h, m)}.`});
    }
    return lsDq(D, 2, {kind: 'num', ans: m, sl: {}, hint, bug: {minute: [m + 5, m - 5].filter(x => x > 0 && x < 60), given: [k, e].filter(x => x > 0)},
      html: lsCap(`The long hand is ${e} small mark${e > 1 ? 's' : ''} past the ${k || 12}. What minute is it?`) + SLOT, say: `The long hand is ${e} small mark${e > 1 ? 's' : ''} past the ${k || 12}. What minute is it?`});
  };
  D.warm = lsWarmHour(D);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'hands', m: {one: true}, eq: 'exact', ans: '3:00', goal: 'moved', sl: {}, demo: '3:17',
    html: lsCap('Set any time you like!'), say: 'Move the hands to any time you like.'}), nudge: 'Move a hand, then check.',
  react: v => { const [h, m] = String(v).split(':').map(Number); return {ctx: {hour: h, min: m, time: mmTimeSay(h, m)}, lines: [`You set ${mmTimeSay(h, m)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${VIZ.clock(c.hour, c.min)}</div>` + lsEq(`${c.hour}:${String(c.min).padStart(2, '0')}`), sl: c});
  return D;
}
const LS3_BRIEF_SIDE = `Explore: the child makes any rectangle of dots with steppers (no slots in the task).
Name it: the rectangle they made; lines on it (slots {a} {b}: its sides, {sum}: the distance around) and the idea: half the perimeter is one long side and one short side.
Together (slots {a}: the side shown, {n}: the perimeter; never the missing side, the answer): line 1 before a rectangle with one side and the perimeter shown, line 2 before the same as a sum with a box, line 3 before the same told in words only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two missing sides to type, no help, inside a small job in the world (slots {a} {n}).`;
function ls3Side(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['sideP', 'half'], brief: LS3_BRIEF_SIDE, idea, home, fb: 'Around {a} by {b} is {sum}.',
    slots: {remember: ['a', 'b'], explore: [], name: ['a', 'b', 'sum'], together: ['a', 'n'], check: ['ans'], show: ['a', 'n']}});
  D.q = (st, r) => {
    let a = lsRi(r, 3, 12), b = lsRi(r, 2, 9); if (a == b) a++;
    const P = 2 * a + 2 * b, sl = {a, n: P}, bug = {sideP: [P - a], half: [P / 2, P - 2 * a]}, hint = {k: 'text', s: `Half of ${P} is ${P / 2}. That is ${a} and the missing side.`};
    if (st == 0) return lsDq(D, 0, {kind: 'num', ans: b, sl, bug, hint, html: `<div class="pkq">${VIZ.rectSides(a, b, {w: a, h: '?'}, {unit: 'cm'})}</div>` + lsCap(`The perimeter is ${P} cm. The missing side?`) + SLOT + ' cm',
      say: `The perimeter is ${P} centimeters. One side is ${a}. What is the missing side?`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: b, sl, bug, hint, html: lsEq(`${a} + ${SLOT} + ${a} + ? = ${P}`), say: `${a} plus a side plus ${a} plus the same side is ${P}. What is the side?`});
    return lsDq(D, 2, {kind: 'num', ans: b, sl, bug, hint, html: lsCap(`A rectangle has a perimeter of ${P} cm. One side is ${a} cm. The other side?`) + SLOT + ' cm',
      say: `Perimeter ${P} centimeters, one side ${a}. How long is the other side?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = ls3ArrExp(D, 'Make any rectangle of dots you like.', (a, b) => ({ctx: {a, b, sum: 2 * a + 2 * b}, lines: [`Around ${a} by ${b} is ${2 * a + 2 * b}.`]}));
  D.name = c => ({html: `<div class="pkq">${VIZ.rectSides(c.b, c.a, {w: c.b, h: c.a}, {all: 1})}</div>` + lsEq(`${c.b} + ${c.a} = ${c.sum / 2}`), sl: c});
  return D;
}
const LS3_UNITS = [['feet', 'inches', 12, 'foot'], ['yards', 'feet', 3, 'yard'], ['meters', 'centimeters', 100, 'meter'], ['kilograms', 'grams', 1000, 'kilogram'], ['hours', 'minutes', 60, 'hour'], ['minutes', 'seconds', 60, 'minute']];
const LS3_BRIEF_CONV = `Explore: the child picks how many of a big unit (feet) with a stepper (no slots in the task); the app says how many of the small unit that is.
Name it: lines on their pick (slots {n}: how many big units, {sum}: how many small units) and the idea: a smaller unit needs more of it, so multiply.
Together (slot {n}: how many big units; never the answer; the units change from item to item and the app says them): line 1 before a table that counts up by one unit, line 2 before one unit's size and a problem, line 3 before the problem only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two to type, no help, inside a small job in the world (slot {n}).`;
function ls3Conv(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['conv', 'skip'], brief: LS3_BRIEF_CONV, idea, home, fb: '{n} feet is {sum} inches.',
    slots: {remember: ['a', 'b'], explore: [], name: ['n', 'sum'], together: ['n'], check: ['ans'], show: ['n']}});
  D.q = (st, r) => {
    const [B, S, k, one] = LS3_UNITS[lsRi(r, 0, 5)], n = lsRi(r, 2, 9), c = n * k, sl = {n}, bug = {conv: [n + k], skip: [c - k, c + k]}, hint = {k: 'text', s: `One ${one} is ${k} ${S}. ${n} ${B} is ${n} times ${k}.`};
    if (st == 0) return lsDq(D, 0, {kind: 'num', ans: c, sl, bug, hint, max: 5, html: `<div class="pkq">${VIZ.tableInOut([[1, k], [2, 2 * k], [3, 3 * k], [n, '?']], {head: [B, S]})}</div>` + SLOT + ' ' + S,
      say: `The table counts ${B} and ${S}. How many ${S} are ${n} ${B}?`});
    if (st == 1) return lsDq(D, 1, {kind: 'num', ans: c, sl, bug, hint, max: 5, html: lsCap(`1 ${one} = ${k} ${S}`) + lsEq(`${n} ${B} = ${SLOT} ${S}`), say: `One ${one} is ${k} ${S}. How many ${S} are ${n} ${B}?`});
    return lsDq(D, 2, {kind: 'num', ans: c, sl, bug, hint, max: 5, html: lsEq(`${n} ${B} = ${SLOT} ${S}`), say: `How many ${S} are ${n} ${B}?`});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pickn', m: {v: [3], lo: [1], hi: [9], ds: [[1]], lab: ['Feet'], fmt: s => `${s[0]} feet`}, raw: 1, goal: 'mine', eq: 'value', ans: 1, sl: {},
    html: lsCap('Pick how many feet.'), say: 'Pick how many feet. I will tell you the inches.'}), nudge: 'Change the number, then check.',
  react: v => { const n = Array.isArray(v) ? v[0] : 3; return {ctx: {n, sum: 12 * n}, lines: [`${n} feet is ${12 * n} inches.`]}; }});
  D.name = c => ({html: `<div class="pkq">${VIZ.tableInOut([[1, 12], [c.n, c.sum]], {head: ['feet', 'inches']})}</div>` + lsEq(`${c.n} × 12 = ${c.sum}`), sl: c});
  return D;
}
const LS3_BRIEF_MIX = `Explore: two fraction bars cut in fourths; the child shades any parts of each (no slots in the task).
Name it: the parts they shaded (slots {a}: all the shaded fourths) and the idea: every full bar is one whole; the parts left over make the fraction.
Together (no slots: the fraction is on the screen and the app says it): line 1 before a picture of bars (they type the whole bars and the parts left), line 2 before a picture on a number line, line 3 before the fraction in symbols only.
Remember: a warm-up: name a shaded fraction (no slots).
Show: two to type as mixed numbers, no help, inside a small job in the world (no slots).`;
function ls3Mix(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['mixTop', 'slip'], brief: LS3_BRIEF_MIX, idea, home, fb: 'You shaded {a} fourths.',
    slots: {remember: [], explore: [], name: ['a'], together: [], check: ['ans'], show: []}});
  D.q = (st, r) => {
    let d, n; do { d = lsRi(r, 2, 6); n = lsRi(r, d + 1, 3 * d - 1); } while (n % d == 0);
    const w = Math.floor(n / d), m = n % d, ans = `${w} ${m}/${d}`, bug = {mixTop: [`${w} ${n}/${d}`], slip: [`${w + 1} ${m}/${d}`, `${w - 1} ${m}/${d}`].filter(x => !/^0 /.test(x))}, hint = {k: 'text', s: `Each full bar is one whole: ${d} ${FC_NAMES[d]}s. Count the full bars, then the parts left.`};
    const o = {kind: 'num', sep: 'mix', ans, sl: {}, bug, hint, vsay: ls3Say};
    if (st == 0) return lsDq(D, 0, Object.assign(o, {html: `<div class="pkq">${VIZ.fracBar(n, d, {w: 200})}</div>` + lsEq(`${ls3Fr(n, d)} = ${SLOT_MIX}`), say: `${ls3Frs(n, d)}. How many whole bars, and how many parts left?`}));
    if (st == 1) return lsDq(D, 1, Object.assign(o, {html: `<div class="pkq">${VIZ.numLine({min: 0, max: 3, step: 1 / d, den: d, labels: [0, 1, 2, 3], marks: [n / d]})}</div>` + lsEq(`${ls3Fr(n, d)} = ${SLOT_MIX}`),
      say: `Write ${ls3Frs(n, d)} as a mixed number.`}));
    return lsDq(D, 2, Object.assign(o, {html: lsEq(`${ls3Fr(n, d)} = ${SLOT_MIX}`), say: `Write ${ls3Frs(n, d)} as a mixed number.`}));
  };
  D.warm = r => { const d = lsRi(r, 3, 6), n = lsRi(r, 1, d - 1); return ls3FQ(D, 0, `${n}/${d}`, `<div class="pkq">${VIZ.fracBar(n, d)}</div>` + lsCap('What fraction is shaded?') + lsEq(SLOT_FRAC),
    'What fraction of the bar is shaded?', {sl: {}, hint: {k: 'text', s: 'All the parts on the bottom, the shaded parts on top.'}}); };
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'bars2', m: {d: [4, 4], ans: [4, 1], lab: false}, goal: 'shade', eq: 'value', ans: '1', sl: {}, demo: [4, 3],
    html: lsCap('Shade any parts of both bars.'), say: 'Shade any parts you like on both bars.'}), nudge: 'Shade some parts, then check.',
  react: v => { const [x, y] = Array.isArray(v) ? v : [4, 3], a = x + y; return {ctx: {a}, lines: [`You shaded ${ls3Frs(a, 4)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${VIZ.fracBar(c.a, 4, {w: 200})}</div>` + lsEq(c.a > 4 && c.a % 4 ? `${ls3Fr(c.a, 4)} = ${Math.floor(c.a / 4)} ${ls3Fr(c.a % 4, 4)}` : ls3Fr(c.a, 4)), sl: c});
  return D;
}
const LS3_BRIEF_DDIV = `Explore: a place-value chart with ones, tenths and hundredths; the child makes any decimal (no slots in the task).
Name it: the chart of their number; lines on it (slot {n}: their number) and the idea: divide as if there were no point, then put the point back in the same place.
Together (slots {a}: the decimal, {b}: the whole number it is divided by; never the answer): line 1 before dividing the digits without the point, line 2 before putting the point into the answer, line 3 before the problem in symbols only.
Remember: a warm-up: a times fact (slots {a} {b}).
Show: two problems to type, no help, inside a small job in the world (slots {a} {b}).`;
function ls3DDiv(id, t, g, idea, home) {
  const D = ls3(id, t, g, {petSt: 1, bugs: ['dpt', 'slip'], brief: LS3_BRIEF_DDIV, idea, home, fb: 'Your number is {n}.',
    slots: {remember: ['a', 'b'], explore: [], name: ['n'], together: ['a', 'b'], check: ['ans'], show: ['a', 'b']}});
  D.q = (st, r) => {
    const b = lsRi(r, 2, 9), qn = lsRi(r, 11, 99), x = k2Clean(qn * b / 10), c = k2Clean(qn / 10), X = qn * b, sl = {a: x, b}, sv = v => k2SayNum(v);
    const bug = {dpt: [k2Clean(c * 10), k2Clean(c / 10)], slip: [k2Clean(c + .1), k2Clean(c - .1)]}, hint = {k: 'text', s: `Divide ${X} by ${b}, then put the point back: one digit after it.`};
    if (st == 0) return lsDq(D, 0, {kind: 'num', ans: qn, sl, bug: {}, hint, html: lsEq(`${x} ÷ ${b}`) + lsCap('First, divide without the point:') + lsEq(`${X} ÷ ${b} = ${SLOT}`),
      say: `${sv(x)} divided by ${b}. First divide without the point: ${X} divided by ${b}.`});
    if (st == 1) return ls3DQ(D, 1, c, lsCap(`${X} ÷ ${b} = ${qn}. Now put the point in.`) + lsEq(`${x} ÷ ${b} = ${SLOT}`), `${X} divided by ${b} is ${qn}. So ${sv(x)} divided by ${b} equals what?`, {sl, bug, hint});
    return ls3DQ(D, 2, c, lsEq(`${x} ÷ ${b} = ${SLOT}`), `${sv(x)} divided by ${b} equals what?`, {sl, bug, hint});
  };
  D.warm = ls3WarmFact(D, 2, 9);
  D.exp = () => ({q: lsDq(D, 0, {kind: 'make', model: 'pvc', m: {pl: [0, -1, -2]}, goal: 'moved', eq: 'value', ans: 1, sl: {}, demo: [2, 4, 5],
    html: lsCap('Make any decimal on the chart!'), say: 'Make any decimal you like on the place value chart.'}), nudge: 'Change a place, then check.',
  react: v => { const n = Array.isArray(v) ? K2MM.pvc.val({m: {pl: [0, -1, -2]}}, v) : +v; return {ctx: {n}, lines: [`You made ${k2SayNum(n)}.`]}; }});
  D.name = c => ({html: `<div class="pkq">${lsPvChart(c.n, [0, -1, -2])}</div>` + lsEq(String(c.n)), sl: c});
  return D;
}

// ---- the lessons, in map order (Multiply Mountain and Fraction Forest: 3rd grade; Factor Factory and Decimal Desert: 4th grade;
// Volcano Lab and Crystal Caves: 5th grade). The idea and tonight's question here are the hand-written fallback. ----
const ls3P = (a, b) => r => [lsRi(r, a[0], a[1]), b[Math.floor(r() * b.length)]];
lsDraft3('arr2', ls3Fact('arr2', 'Arrays', 3, ls3P([2, 5], [2, 3, 4, 5, 6]), 2, 'An array is equal rows: rows times how many in each row.', 'Ask {name}: "How many eggs are in 3 rows of 4?"'));
lsDraft3('mfact1', ls3Fact('mfact1', 'Easy Times Facts', 3, ls3P([2, 9], [2, 5, 10]), 5, 'Times 2, 5 and 10 are skip counting.', 'Ask {name}: "What is 7 times 5? Count by fives."'));
lsDraft3('mfact2', ls3Fact('mfact2', 'Times 3 & 4', 3, ls3P([2, 9], [3, 4]), 3, 'Times 4 is double, then double again.', 'Ask {name}: "What is 6 times 4? Double 6, then double again."'));
lsDraft3('dfact1', ls3Div('dfact1', 'Easy Dividing', 3, r => [[2, 5, 10][Math.floor(r() * 3)], lsRi(r, 2, 9)], 'Dividing is sharing into equal rows.', 'Ask {name}: "20 grapes in rows of 5. How many rows?"'));
lsDraft3('mfact3', ls3Fact('mfact3', 'Times 6 to 9', 3, ls3P([2, 9], [6, 7, 8, 9]), 6, 'A hard fact is two easy facts put together.', 'Ask {name}: "What is 7 times 8?"'));
lsDraft3('dfact2', ls3Div('dfact2', 'Divide by 3 & 4', 3, r => [[3, 4][Math.floor(r() * 2)], lsRi(r, 2, 9)], 'Every division has a times fact behind it.', 'Ask {name}: "What is 24 divided by 4?"'));
lsDraft3('mfact4', ls3Fact('mfact4', 'All Times Facts', 3, r => [lsRi(r, 2, 9), lsRi(r, 2, 9)], 4, 'Turning an array gives the same total.', 'Ask {name}: "What is 6 times 7? And 7 times 6?"'));
lsDraft3('dfact3', ls3Div('dfact3', 'Divide by 6 to 9', 3, r => [lsRi(r, 6, 9), lsRi(r, 2, 9)], 'Use the times fact you know to divide.', 'Ask {name}: "56 divided by 8. Which times fact helps?"'));
lsDraft3('dfact4', ls3Div('dfact4', 'All Dividing', 3, r => [lsRi(r, 2, 9), lsRi(r, 2, 9)], 'Multiply back to check a division.', 'Ask {name}: "What is 63 divided by 9?"'));
lsDraft3('mbig1', ls3BMul('mbig1', 'Times Tens & Hundreds', 3, 'tens', ['tens0', 'zeros'], 'Times tens means the fact, then tens.', 'Ask {name}: "What is 4 times 30?"'));
lsDraft3('frac2', ls3FName('frac2', 'Name the Fraction', 3, false, 'The bottom number counts all the equal parts.', 'Ask {name}: "A pizza has 8 slices. You eat 3. What fraction is that?"'));
lsDraft3('round1', ls3Round('round1', 'Round to 10', 3, 'ten', 'Round to the nearer ten. Halfway goes up.', 'Ask {name}: "Is 47 nearer to 40 or to 50?"'));
lsDraft3('frac3', ls3FName('frac3', 'Fractions on a Line', 3, true, 'A fraction is a point on the number line.', 'Ask {name}: "Where is one half on a ruler from 0 to 1?"'));
lsDraft3('sub6', ls3Sub('sub6', '3-Digit Take Away', 3, false, 'When a place runs out, break one from the next place.', 'Ask {name}: "What is 452 take away 178?"'));
lsDraft3('geo1', ls3Geo('geo1', 'Perimeter', 3, 'per', ['area', 'half'], 'Perimeter is the distance all the way around.', 'Ask {name} to find the perimeter of a book with a ruler.'));
lsDraft3('frac4', ls3FCmp('frac4', 'Compare Fractions', 3, false, 'More equal parts means smaller pieces.', 'Ask {name}: "Which is bigger, one half or one fourth?"'));
lsDraft3('time5', ls3Time('time5', 'Time to the Minute', 3, 'Count the long hand by fives, then on by ones.', 'Ask {name} to read a clock at 4:37.'));
lsDraft3('round2', ls3Round('round2', 'Round to 100', 3, 'hund', 'Look at the tens digit to round to a hundred.', 'Ask {name}: "Is 362 nearer to 300 or to 400?"'));
lsDraft3('geo2', ls3Geo('geo2', 'Area', 3, 'area', ['perim', 'mulAdd'], 'Area counts the squares inside a shape.', 'Ask {name} how many floor tiles cover a small rug.'));
lsDraft3('frac5', ls3FEq('frac5', 'Equal Fractions', 3, false, 'Equal fractions cover the same amount of the whole.', 'Ask {name}: "Is 2 fourths the same as 1 half?"'));
lsDraft3('sub7', ls3Sub('sub7', 'Take Away Across Zeros', 3, true, 'A zero place breaks a hundred first, then a ten.', 'Ask {name}: "What is 403 take away 158?"'));
lsDraft3('mfact5', ls3BMul('mfact5', 'Times 11 & 12', 4, 'el', ['mcarry', 'skip', 'tens0'], 'Times 12 is times 10 and times 2 put together.', 'Ask {name}: "What is 12 times 7?"'));
lsDraft3('pv4', ls3Pv('pv4', 'Place Value to 999,999', 4, 'big', 'Each place is worth ten times the place to its right.', 'Ask {name}: "In 352,104, what is the 5 worth?"'));
lsDraft3('mbig2', ls3BMul('mbig2', '2-Digit Times 1-Digit', 4, '2d', ['mcarry', 'tens0', 'slip'], 'Multiply each place, then trade.', 'Ask {name}: "What is 4 times 23?"'));
lsDraft3('big6', ls3Big('big6', 'Add 4-Digit Numbers', 4, '+', 4, 'Line up the places and add from the ones.', 'Ask {name}: "What is 2,475 plus 1,368?"'));
lsDraft3('dbig1', ls3DivB('dbig1', 'Divide 2-Digit Numbers', 4, 'two', ['drop', 'remBig', 'slip'], 'Share the tens first, then the ones.', 'Ask {name}: "72 stickers shared by 4 friends. How many each?"'));
lsDraft3('mbig3', ls3BMul('mbig3', 'Big Times 1-Digit', 4, '3d', ['mcarry', 'tens0', 'slip'], 'Multiply every place, then trade from the ones up.', 'Ask {name}: "What is 3 times 214?"'));
lsDraft3('sub8', ls3Big('sub8', 'Take Away Big Numbers', 4, '−', 4, 'Line up the places; trade when a place is too small.', 'Ask {name}: "What is 5,203 take away 1,875?"'));
lsDraft3('dbig2', ls3DivB('dbig2', 'Divide with Leftovers', 4, 'rem', ['remBig', 'drop'], 'The leftover is always smaller than the divisor.', 'Ask {name}: "25 cookies, 4 per bag. How many bags, how many left?"'));
lsDraft3('fact1', ls3Div('fact1', 'Factors & Multiples', 4, r => [lsRi(r, 2, 9), lsRi(r, 2, 9)], 'Factors are the rows and row lengths of an array.', 'Ask {name}: "Name two numbers that multiply to make 24."', true));
lsDraft3('mbig4', ls3Area('mbig4', '2-Digit Times 2-Digit', 4, false, 'Cut both numbers into tens and ones, then add the parts.', 'Ask {name}: "What is 23 times 14?"'));
lsDraft3('big7', ls3Big('big7', 'Add Big Numbers', 4, '+', 5, 'Big numbers add the same way: place by place.', 'Ask {name}: "What is 34,507 plus 21,846?"'));
lsDraft3('dbig3', ls3DivB('dbig3', 'Divide Big Numbers', 4, 'big', ['drop', 'zero0', 'remBig', 'slip'], 'Divide place by place, from the biggest.', 'Ask {name}: "What is 624 divided by 3?"'));
lsDraft3('fact2', ls3Prime('fact2', 'Prime or Composite', 4, 'A prime number has only two factors: 1 and itself.', 'Ask {name}: "Is 21 prime? Can you make it in rows?"'));
lsDraft3('round3', ls3Round('round3', 'Round Big Numbers', 4, 'big', 'Find the two round numbers, then the nearer one.', 'Ask {name}: "Round 4,682 to the nearest thousand."'));
lsDraft3('frac6', ls3FCmp('frac6', 'Unlike Fractions', 4, true, 'Compare fractions by how much of the same whole they cover.', 'Ask {name}: "Which is bigger, 2 thirds or 3 fifths?"'));
lsDraft3('frac7', ls3FEq('frac7', 'Simplest Form', 4, true, 'Simplest form uses the fewest, biggest parts.', 'Ask {name}: "What is 6 eighths in simplest form?"'));
lsDraft3('fop1', ls3Fop('fop1', 'Add & Subtract Parts', 4, 'like', ['addBot', 'slip'], 'Same-size parts: add the tops, the bottom stays.', 'Ask {name}: "What is 2 fifths plus 1 fifth?"'));
lsDraft3('fop2', ls3Fop('fop2', 'Whole × Fraction', 4, 'whole', ['mulBot', 'slip'], 'A whole number times a fraction is copies of it.', 'Ask {name}: "What is 3 times 2 fifths?"'));
lsDraft3('frac8', ls3Mix('frac8', 'Mixed Numbers', 4, 'Every full bar is one whole; the parts left make the fraction.', 'Ask {name}: "How many wholes in 7 fourths?"'));
lsDraft3('dec1', ls3DTen('dec1', 'Tenths & Hundredths', 4, 'Tenths come first after the point, then hundredths.', 'Ask {name}: "How do you write 7 tenths as a decimal?"'));
lsDraft3('dec2', ls3DCmp('dec2', 'Compare Decimals', 4, 'Compare tenths first: more digits is not always more.', 'Ask {name}: "Which is bigger, 0.5 or 0.45?"'));
lsDraft3('geo3', ls3Side('geo3', 'Find the Missing Side', 4, 'Half the perimeter is one long side and one short side.', 'Ask {name}: "A pen has a perimeter of 20. One side is 6. The other?"'));
lsDraft3('meas5', ls3Conv('meas5', 'Convert Units', 4, 'A smaller unit needs more of it, so multiply.', 'Ask {name}: "How many inches are in 3 feet?"'));
lsDraft3('pv5', ls3Pv('pv5', 'Decimal Place Value', 5, 'dec', 'Each place after the point is a tenth of the one before.', 'Ask {name}: "In 3.47, what is the 4 worth?"'));
lsDraft3('mbig5', ls3Area('mbig5', '3-Digit Times 2-Digit', 5, true, 'Multiply by the tens and by the ones, then add.', 'Ask {name}: "What is 213 times 12?"'));
lsDraft3('dec3', ls3DOp('dec3', 'Add/Subtract Decimals', 5, false, 'Line up the points before adding or taking away.', 'Ask {name}: "What is 4 plus 2.35?"'));
lsDraft3('pv6', ls3Pv('pv6', 'Powers of Ten', 5, 'p10', 'Times ten moves every digit one place left.', 'Ask {name}: "What is 3.6 times 100?"'));
lsDraft3('dec4', ls3DOp('dec4', 'Multiply Decimals', 5, true, 'Multiply as whole numbers, then count the digits after the points.', 'Ask {name}: "What is 0.4 times 3?"'));
lsDraft3('round4', ls3Round('round4', 'Round Decimals', 5, 'dec', 'Round a decimal by the digit to the right of the place.', 'Ask {name}: "Round 3.47 to the nearest tenth."'));
lsDraft3('ooo1', ls3Ooo('ooo1', 'Order of Operations', 5, 'Times and divide come before plus and minus.', 'Ask {name}: "What is 2 plus 3 times 4?"'));
lsDraft3('dec5', ls3DOp('dec5', 'Divide Decimals', 5, 'div', 'Divide as if there were no point, then put it back.', 'Ask {name}: "What is 8.4 divided by 4?"'));
lsDraft3('fop3', ls3Fop('fop3', 'Unlike Denominators', 5, 'unlike', ['addBot', 'renameTop', 'slip'], 'Make the bottoms the same, then add the tops.', 'Ask {name}: "What is 1 half plus 1 fourth?"'));
lsDraft3('geo4', ls3Geo('geo4', 'Volume of a Box', 5, 'vol', ['layer', 'mulAdd'], 'Volume is one layer of cubes times the layers.', 'Ask {name} how many cubes fill a box 3 by 2 by 2.'));
lsDraft3('fop5', ls3Fop('fop5', 'Multiply Fractions', 5, 'mul', ['mixAdd', 'topOnly'], 'Part of a part: multiply the tops and the bottoms.', 'Ask {name}: "What is half of a half?"'));
