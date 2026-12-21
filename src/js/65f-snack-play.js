/* ---------- Snack Stand, HERO-SNACK-PLAY (owner decision 2026-12-05, Snack Stand gameplay; the full design: docs/PROGRESS.md) ----------
   In the snackart part (tools/build.py PARTS: 65[c-f]-snack-*.js), loaded with the Game Room. snNew (65-game-snack.js) calls snPlayNew
   when given a help level (o.as): a day opened from the menu always gives one; without one (the chef's taste test, older engine checks)
   a day keeps the old rules.
   - Every customer has a patience heart, in Calm too (one customer at a time) and in Busy (two or three at once). An empty heart: the
     customer leaves sad. A wrong plate, a customer who left and a wrong change (the first try of a payment) each cost a smile; with no
     smiles left the stand closes early and the day is not passed. The fail card shows each mistake in pictures: who, what they asked
     for, what they got (the wrong food ringed, the missing food dashed), an empty heart, or the coins given against the change.
   - Skills: reading an order and counting it (Pre-K to K: the pictures, one by one); counting and adding (1st and 2nd: a numeral, then
     sums like 2+3 on one picture); money (2nd from the fifth place, 3rd to 6th always: give the change, and from
     the fourth place they pay with bigger coins); times (3rd from the fifth place, 4th-6th: 2x3); remembering (from some places the
     order hides part way through the customer's patience: tap the customer to see it again, which costs a little patience); choosing
     who to serve first (Busy); counting to five with pictures only for Pre-K and K.
   - The places are the levels, in the menu's order (SN_PLACES). Patience (snPF: SN_PF by mode, grade band, help level and place) is set
     with tools/snack-bots.js --calib (the young-child bot: about 95% of first-place days passed with Most help down to about 55% on the
     last in Calm, never rising place to place, for every grade band and help level; Busy is the harder way to the same stars).
   - Stars (S.snack.sk bits): 1 the stand open to the end, 2 few mistakes (SN_AS clean), 4 fast service (4 of 5 served with their
     heart at least half full). S.snack.stars keeps the best count of old and new rules, so no save loses a star. Best coins in a day
     per place (S.snack.bd).
   - Help levels No / Little / Some / Most (SN_AS: smiles, the patience factor, ticks on counted food, when an order hides, what a
     look costs) default from the grade (Most help Pre-K to 2nd, Little 3rd, No help 4th-6th) and move a step after 2 failed days in
     a row at a place (S.snack.asu, asf), back after a three-star day. */

/* ---- words: the new sentences wait for the owner (SNACK_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?snackwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (snW2Preview, as rlW2Preview in 63d-rally-play.js). */
var SNACK_W2 = true; // owner approved 2026-12-07 (all 15 Snack Stand words)
const SNACK_W2T = {
  failTitle: 'The stand closed early',
  wrong: 'Wrong snack', slow: 'Waited too long', change: 'Wrong change',
  whyWrong: 'Look at every picture before you tap Serve.',
  whySlow: 'Be quick! Watch the hearts.',
  whyChange: 'Count up from the price to what they paid.',
  starOpen: 'Open to the end', starClean: 'Few mistakes', starFast: 'Fast service',
  peek: 'Tap me to see my order again!',
  sad: 'Oh no! I waited too long.',
  smiles: 'Smiles left',
  best: 'Best day here!',
  whyList: 'What went wrong',
};
function snW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]snackwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && snW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) SNACK_W2 = true; } catch (e) {}
const snW = k => (SNACK_W2 ? SNACK_W2T[k] : '');

/* ---- grade bands and help levels (0 No help ... 3 Most help) ----
   lives: smiles (mistakes that close the stand); pat: patience (share); clean: mistakes allowed for the star; tick: ticks on a counted
   food (a numeral, a sum or a product) as it goes on the plate; hide: the share of the patience added before an order hides (null:
   never); peek: the share of the patience a look costs */
const snGrade = () => (typeof S == 'undefined' || S.grade == null ? 0 : +S.grade || 0);
const snGv = (g = snGrade()) => (g <= 2 ? 0 : g == 3 ? 1 : 2);
const snAsBase = () => { const g = snGrade(); return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const snAsLevel = (r = snPeek()) => Math.max(0, Math.min(3, snAsBase() + snNum(r.asu, 0, 3)));
const SN_AS = [
  { lives: 3, pat: .8, clean: 0, tick: 0, hide: 0, peek: .25 },
  { lives: 4, pat: .87, clean: 0, tick: 0, hide: .1, peek: .2 },
  { lives: 4, pat: .94, clean: 1, tick: 1, hide: .2, peek: .15 },
  { lives: 5, pat: 1, clean: 1, tick: 1, hide: null, peek: .1 },
];
/* SN_HIDE[gv][L]: when an order hides (0: never), as a share of the customer's patience, before the help's own; it shows at least
   1.5 s and 0.5 s for each picture, and an order that would hide in the last second of the heart never hides */
const SN_HIDE = [[0, 0, 0, 0, .7, .65, .6, .55], [0, 0, .7, .65, .6, .55, .55, .5], [0, .7, .65, .6, .55, .5, .5, .45]];
/* patience: SN_PF[mode][band][as][L], a share of SN_PT for each mode (0 Calm, 1 Busy with three at the counter as on a tablet, 2 Busy
   with two as on a phone), grade band (snBand: Pre-K, K, 1st, 2nd, 3rd,
   4th-6th), help level and place; set with the young-child bot of tools/snack-bots.js (--calib, 500 days a cell): at each band's own help
   level Calm falls from about 95% of first-place days passed to about 55% on the last (Pre-K to 2nd, Most help), 88% to 45% (3rd,
   Little help), 85% to 40% (4th-6th, No help); Busy is the harder way to the same stars (85% to 40%, 80% to 35%, 78% to 32%). Every
   other help level starts from its band's row and is lowered only where a place would be easier than the one before (never rising) */
const SN_PF = [
  [ // calm
    [[2.01, 1.118, 0.962, 1.02, 0.975, 0.899, 0.697, 0.689], [2.01, 1.118, 0.962, 1.002, 0.975, 0.975, 0.892, 0.93], [2.01, 1.118, 0.962, 1.02, 0.975, 0.979, 0.892, 0.93], [2.01, 1.118, 0.962, 1.02, 0.975, 0.979, 0.892, 0.93]],
    [[1.473, 1.015, 0.848, 0.911, 0.852, 0.784, 0.613, 0.612], [1.473, 1.015, 0.848, 0.893, 0.852, 0.838, 0.774, 0.799], [1.473, 1.015, 0.848, 0.917, 0.852, 0.848, 0.774, 0.806], [1.473, 1.015, 0.848, 0.93, 0.852, 0.848, 0.774, 0.806]],
    [[0.823, 0.587, 0.528, 0.561, 0.527, 0.492, 0.44, 0.44], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.507], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.51], [0.823, 0.587, 0.561, 0.561, 0.56, 0.546, 0.511, 0.511]],
    [[0.766, 0.601, 0.557, 0.561, 0.598, 0.594, 0.56, 0.594], [0.766, 0.601, 0.584, 0.561, 0.558, 0.582, 0.584, 0.594], [0.766, 0.601, 0.584, 0.561, 0.598, 0.594, 0.584, 0.594], [0.766, 0.601, 0.584, 0.561, 0.598, 0.594, 0.584, 0.594]],
    [[0.803, 0.665, 0.65, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.665, 0.65, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.665, 0.632, 0.65, 0.647, 0.639, 0.572, 0.567], [0.803, 0.601, 0.576, 0.629, 0.615, 0.639, 0.572, 0.567]],
    [[1, 0.793, 0.733, 0.752, 0.711, 0.73, 0.641, 0.638], [1, 0.793, 0.709, 0.752, 0.711, 0.709, 0.641, 0.638], [1, 0.762, 0.656, 0.752, 0.711, 0.73, 0.637, 0.638], [0.823, 0.607, 0.495, 0.574, 0.497, 0.523, 0.519, 0.52]],
  ],
  [ // busy
    [[1.887, 1.885, 1.744, 1.877, 1.67, 1.502, 1.169, 1.28], [1.887, 1.945, 1.936, 1.877, 1.67, 1.502, 1.246, 1.345], [1.887, 1.912, 1.936, 1.877, 1.67, 1.502, 1.246, 1.344], [1.887, 1.945, 1.936, 1.877, 1.67, 1.502, 1.246, 1.345]],
    [[1.644, 1.561, 1.451, 1.644, 1.488, 1.299, 1.017, 1.083], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.15, 1.177], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.152, 1.177], [1.644, 1.561, 1.62, 1.644, 1.488, 1.299, 1.152, 1.177]],
    [[1.051, 0.734, 0.711, 0.782, 0.797, 0.699, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652], [1.051, 0.734, 0.711, 0.782, 0.797, 0.762, 0.709, 0.652]],
    [[0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937], [0.955, 0.768, 0.818, 0.897, 0.897, 0.963, 0.905, 0.937]],
    [[0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 1.026, 1.028], [0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 1.026, 1.028], [0.984, 0.893, 0.873, 1.025, 1.013, 1.11, 1.026, 1.028], [0.984, 0.893, 0.873, 1.044, 1.013, 1.114, 0.993, 1.028]],
    [[1.003, 1.036, 1.1, 1.314, 1.284, 1.241, 1.193, 1.25], [1.003, 1.036, 1.1, 1.314, 1.284, 1.241, 1.193, 1.25], [1.003, 0.969, 1.087, 1.305, 1.284, 1.241, 1.193, 1.25], [1.003, 0.878, 0.967, 1.022, 1.015, 1.023, 0.989, 1.039]],
  ],
  [ // busy2
    [[1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.251, 1.164], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253], [1.807, 1.903, 1.774, 1.905, 1.584, 1.493, 1.28, 1.253]],
    [[1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.1], [1.569, 1.617, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102], [1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102], [1.569, 1.641, 1.528, 1.64, 1.356, 1.252, 1.106, 1.102]],
    [[0.984, 0.783, 0.72, 0.777, 0.783, 0.736, 0.692, 0.671], [0.984, 0.783, 0.745, 0.777, 0.796, 0.76, 0.692, 0.696], [0.984, 0.783, 0.745, 0.777, 0.796, 0.778, 0.692, 0.696], [0.984, 0.783, 0.745, 0.777, 0.796, 0.778, 0.692, 0.696]],
    [[0.922, 0.795, 0.794, 0.845, 0.883, 0.961, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.941, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.961, 0.931, 0.894], [0.922, 0.795, 0.813, 0.845, 0.883, 0.961, 0.931, 0.894]],
    [[0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.999, 0.941, 1.02, 1.029, 1.124, 0.964, 0.988], [0.979, 0.998, 0.941, 1.02, 1.029, 1.124, 0.946, 0.988]],
    [[1.109, 1.179, 1.123, 1.263, 1.244, 1.223, 1.211, 1.208], [1.109, 1.179, 1.123, 1.263, 1.244, 1.223, 1.211, 1.208], [1.109, 1.063, 1.123, 1.263, 1.215, 1.223, 1.211, 1.208], [1.109, 0.976, 1.081, 1.079, 1.041, 0.977, 0.986, 1.049]],
  ],
];
const snBand = (g = snGrade()) => Math.max(0, Math.min(5, g + 1));
const snPF = (b, as, L, m) => SN_PF[m][b][as][L] * SN_AS[as].pat;
const SN_PT = [5, 2.4]; // a customer's patience before snPF (s): 5 and 2.4 for each thing to put on the plate (more to count, cook or think)
// owner decision 2026-12-15: play-test round 1 (Pre-K to 1st: customers left 10-15 s after a 5 s spoken order): patience x this by band
const SN_YNG = [2, 2, 1.6, 1.3, 1, 1];
const SN_BUSY = .55; // Busy: patience x (1 + this for each other place at the counter): two or three customers wait at once
const SN_FAST = [.5, .8]; // the fast-service star: 80% of the customers served with their heart at least half full

/* ---- the math in the orders, by grade (-1 Pre-K ... 6) and place (L) ----
   fm: how a count shows ('pic' the pictures one by one, 'num' a numeral, 'sum' a+b, 'mul' a x b); max: the most of one food;
   cap: the most pictures in such an order (Pre-K and K: 5, counting to five); p: the share of orders that ask for several of one food; ch: the share of customers who pay with a bigger coin (give the change; the
   others pay just right); big: they pay with a bigger coin still, sometimes */
function snMathOf(g, L) {
  const fm = g <= 0 ? ['pic'] : g == 1 ? (L >= 4 ? ['num', 'sum'] : L >= 1 ? ['num'] : ['pic']) : g == 2 ? (L >= 2 ? ['num', 'sum', 'sum'] : ['num']) :
    g == 3 ? (L >= 4 ? ['sum', 'mul'] : ['sum']) : ['sum', 'mul', 'mul'];
  const max = g <= 0 ? Math.min(4, 2 + (L >> 1)) : g == 1 ? Math.min(6, 3 + (L >> 1)) : Math.min(8, 4 + (L >> 1));
  const ch = g == 2 ? (L >= 4 ? .3 + (L - 4) * .1 : 0) : g == 3 ? .35 + L * .06 : g >= 4 ? .5 + L * .06 : 0;
  return { fm, max, cap: g <= 0 ? 5 : 8, p: Math.min(.7, .2 + L * .07), ch, big: g >= 4 && L >= 3 };
}
const SN_MXST = ['ice', 'juice', 'treat'];
// one customer's order, made to count: several of one food (shown as the grade's math), the price and what they pay with
function snPlayMath(c, rnd, N) {
  const M = N.M;
  const plain = !(c.chef || c.any || c.steps || c.req || c.guest);
  if (plain && !c.group && rnd() < M.p) {
    const ids = [...new Set(c.order)].filter(id => SN_MXST.includes(SN_ING[id][1]) && id != 'icecube');
    if (ids.length) {
      const id = snPick(rnd, ids), rest = c.order.filter(x => x !== id), room = Math.min(M.max, M.cap - rest.length);
      let k = 2 + Math.floor(rnd() * Math.max(1, room - 1));
      if (M.fm.includes('mul') && rnd() < .5) k = [4, 6, 8].filter(v => v <= room).pop() || k;
      if (k >= 2 && k <= room) c.order = rest.concat(Array(k).fill(id));
    }
  }
  // the counts: every food asked for more than once (not the bread of a sandwich, not its fillings)
  const n = {};
  for (const id of c.order) n[id] = (n[id] || 0) + 1;
  const mx = {};
  for (const id in n) {
    if (!plain || n[id] < 2 || SN_ING[id][1] == 'sand') continue;
    let f = snPick(rnd, M.fm);
    if (f == 'mul' && ![4, 6, 8].includes(n[id])) f = M.fm.includes('sum') ? 'sum' : 'num';
    if (f == 'pic') continue;
    if (f == 'num') mx[id] = String(n[id]);
    else if (f == 'sum') { const a = 1 + Math.floor(rnd() * (n[id] - 1)); mx[id] = a + '+' + (n[id] - a); }
    else { const a = n[id] == 4 ? 2 : n[id] == 6 ? snPick(rnd, [2, 3]) : snPick(rnd, [2, 4]); mx[id] = a + '×' + n[id] / a; }
  }
  if (Object.keys(mx).length) { c.mx = mx; if (!N.A.tick) c.nt = 1; }
  c.price = snPrice(c.order);
  c.paid = snPaid(c.price);
  if (M.big && rnd() < .5) c.paid = [10, 20, 50].find(v => v > c.paid) || c.paid;
  if (M.ch && rnd() >= M.ch) c.noch = 1; // pays just right: no change to give
}
// how long a customer waits (s): their order's work at this place, grade band and help level (Busy: more at the counter at once)
function snPlayPat(st, c) {
  const N = st.np;
  let w = c.order.length + c.order.filter(x => x == 'pancake').length * 1.5 + (c.steps ? 1 : 0) + (c.req ? 1 : 0);
  for (const k in c.mx || {}) w += /×/.test(c.mx[k]) ? 2 : /\+/.test(c.mx[k]) ? 1.5 : .5;
  const busy = st.mode == 'busy', f = snPF(N.band, N.as, N.L, busy ? (st.slots >= 3 ? 1 : 2) : 0) * (busy ? 1 + SN_BUSY * (st.slots - 1) : 1);
  return Math.round((SN_PT[0] + SN_PT[1] * w) * f * SN_YNG[N.band] * 10) / 10;
}
function snPlayHideAt(N, c) {
  const h = SN_HIDE[N.gv][N.L];
  if (!h || N.A.hide == null || c.chef) return 0;
  const t = Math.max(1.5 + .5 * snCells(c).length, (h + N.A.hide) * c.pat);
  return t < c.pat - 1 ? Math.round(t * 10) / 10 : 0;
}
// the day by these rules (snNew calls it with o.as): o.grade (else S.grade)
function snPlayNew(st, o) {
  const g = o.grade != null ? +o.grade : snGrade(), as = snNum(o.as, 0, 3), A = SN_AS[as];
  const L = Math.max(0, SN_PLACES.findIndex(p => p.id === st.place)), M = snMathOf(g, L);
  const N = (st.np = { as, gv: snGv(g), band: snBand(g), g, L, A, M, lives: A.lives, miss: 0, mk: [], fast: 0, fail: 0, peeks: 0 });
  const rnd = snRng((st.seed * 13 + 5) >>> 0);
  if (M.ch) st.till = true;
  for (const c of st.list) {
    snPlayMath(c, rnd, N);
    c.pat = snPlayPat(st, c);
    c.hideAt = snPlayHideAt(N, c);
  }
  return st;
}
// is this customer's order hidden now (remember it, or tap the customer to look again)?
const snPlayHid = (st, c) => !!(st.np && c.hideAt && c.state == 'wait' && !c.hold && st.clock - c.came - (c.hq || 0) > c.hideAt && !(c.pk > st.clock));
// each step (snStep): hearts empty while nobody is paying; an empty heart sends the customer away sad; orders hide
function snPlayStep(st, dt) {
  if (st.pay) return;
  for (const c of st.at) {
    if (c.state != 'wait') continue;
    if (c.hold) { c.hq = (c.hq || 0) + dt; continue; } // the order is still being said (snHoldEnd, 65-game-snack.js)
    c.pat = Math.max(0, c.pat - dt);
    const h = snPlayHid(st, c);
    if (h !== !!c.hid) { c.hid = h; st.ev.push(['hide', c]); }
    if (!c.pat) {
      c.state = 'sad';
      c.leave = st.clock + 1.6;
      st.ev.push(['sad', c]);
      snPlayMiss(st, 'slow', c);
      if (st.done) return;
    }
  }
}
// a mistake costs a smile; with none left the stand closes early (the day is not passed)
function snPlayMiss(st, k, c, x = {}) {
  const N = st.np;
  N.miss++;
  N.mk.push(Object.assign({ k, who: c.who, i: c.i, order: c.order.slice(), mx: c.mx || null, any: c.any ? 1 : 0, steps: c.steps ? 1 : 0 }, x));
  st.combo = 0;
  st.ev.push(['miss', k]);
  if (N.miss >= N.lives) {
    N.fail = 1;
    st.done = true;
    st.pay = null;
    st.ev.push(['closed']);
  }
}
// a wrong plate: a smile, and the customer's heart drops; the order shows again for a moment. Play-test round 2 ("Almost!" then
// "I waited too long" half a second later): after a wrong plate at least SN_RETRY s are left (never more than the whole heart):
// the 2.6 s the try-again note shows, then time to put a thing on the plate and serve again
const SN_RETRY = 5;
function snPlayWrong(st, c, d) {
  snPlayMiss(st, 'wrong', c, { plate: st.plate.slice(), missing: d.missing.slice(), extra: d.extra.slice() });
  c.pat = Math.max(Math.min(c.patMax, SN_RETRY), c.pat - c.patMax * .25);
  c.pk = st.clock + 2.5;
}
// a right plate: fast service when the heart is at least half full
function snPlayOk(st, c) {
  if (c.pat >= c.patMax * SN_FAST[0]) st.np.fast++;
}
// tap a customer whose order is hidden: it shows again for a moment and costs a little patience; true when it did
function snPlayPeek(st, i) {
  const c = st.at[i];
  if (!c || !snPlayHid(st, c)) return false;
  c.pk = st.clock + 2.5;
  c.pat = Math.max(.5, c.pat - c.patMax * st.np.A.peek);
  c.hid = false;
  st.np.peeks++;
  return true;
}
// the bubble's cells for an order that counts (c.mx): a counted food is one cell with its numeral, sum or product; the rest as before
function snPlayCells(c) {
  const out = [], mx = c.mx || {};
  for (const id of c.order) {
    if (mx[id]) {
      const e = out.find(x => x.id == id);
      if (e) e.n++;
      else out.push({ id, n: 1, mx: mx[id], nt: c.nt ? 1 : 0 });
    } else if (c.group) {
      const e = out.find(x => x.id == id && x.cnt);
      if (e) e.n++;
      else out.push({ id, n: 1, cnt: 1 });
    } else out.push({ id, n: 1 });
  }
  return out;
}
// the stars a day earns by these rules (bits: 1 open to the end, 2 few mistakes, 4 fast service)
function snRate(st) {
  const N = st.np;
  if (!N || !st.done || N.fail) return 0;
  return 1 | (N.miss <= N.A.clean ? 2 : 0) | (N.fast >= Math.ceil(st.n * SN_FAST[1]) ? 4 : 0);
}
const snBits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);

/* ---- the save (snS calls it): sk {place: bits}, bd {place: best coins in a day}, asu (Auto's step up, 0-3), asf {c: place, n} ---- */
function snPlayS(r) {
  const ok = k => SN_PLACES.some(p => p.id === k);
  for (const f of ['sk', 'bd']) {
    const o = snObj(r[f]);
    r[f] = {};
    for (const k in o) { const v = snNum(o[k], 0, f == 'sk' ? 7 : 1e6); if (ok(k) && v) r[f][k] = v; }
  }
  if (snNum(r.asu, 0, 3)) r.asu = snNum(r.asu, 0, 3); else delete r.asu;
  const f = snObj(r.asf);
  if (ok(f.c) && snNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: snNum(f.n, 1, 9) }; else delete r.asf;
}
// Auto after a day: two failed days in a row at a place step the help up; a three-star day steps it back down (never below the
// grade's own level)
function snAsNote(r, st) {
  let u = snNum(r.asu, 0, 3);
  if (st.np.fail) {
    const f = snObj(r.asf), n = f.c == st.place ? snNum(f.n, 0, 9) + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.place, n };
  } else {
    delete r.asf;
    if (snBits(snRate(st)) == 3) u--;
  }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}
// the end of a day by these rules: the stars (kept as bits and as the best count), the best day, Auto. -> {bits, stars, best}
function snPlayDone(r, st) {
  const bits = snRate(st), pid = st.place, stars = snBits(bits);
  r.sk[pid] = (r.sk[pid] || 0) | bits;
  if (!st.np.fail && typeof xgRun == 'function') xgRun('snack', bits); // HERO-XGAME: daily challenges
  r.stars[pid] = Math.max(snNum(r.stars[pid], 0, 3), snBits(r.sk[pid]));
  const best = !st.np.fail && st.coins > (r.bd[pid] || 0) && !!r.bd[pid];
  if (!st.np.fail) r.bd[pid] = Math.max(r.bd[pid] || 0, st.coins);
  snAsNote(r, st);
  return { bits, stars, best };
}

/* ---- the screen (65-game-snack.js calls these only for a day by these rules, st.np) ----
   The smiles in the scene's info row (one lost for each mistake, with a little shake), the patience heart under every customer,
   an order that hides (a bubble of question cards: tap the customer to see it again), a customer who leaves sad (an empty heart),
   and the end card: the three stars' reasons on a day passed; on a day not passed (or a day with mistakes) the mistakes in pictures. */
// a smile face (64 x 64): yellow and smiling, or grey and flat once it is lost
const snSmileArt = on => ghC(33, 34, 26, on ? 'y2' : 'e2') + ghC(31, 32, 25, on ? 'y' : 'e1') + ghE(22, 22, 8, 5, 'w', on ? .5 : .3, -30) +
  ghC(23, 30, 3.6, 'k') + ghC(39, 30, 3.6, 'k') + (on ? ghL('M20 41Q31 52 42 41', 'k', 4) + ghC(17, 39, 4, 'p', .45) + ghC(45, 39, 4, 'p', .45) : ghL('M22 45H40', 'k2', 4));
const snSmileSVG = on => `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${snSmileArt(on)}</svg>`;
function snPlayHud() {
  const st = SN && SN.st, N = st && st.np, box = document.querySelector('#sn .sn-info');
  if (!N || !box) return;
  let e = document.getElementById('snsmiles');
  if (!e) {
    e = document.createElement('span');
    e.id = 'snsmiles';
    e.className = 'sn-smiles';
    box.insertBefore(e, box.firstChild);
  }
  const left = Math.max(0, N.lives - N.miss);
  if (SNACK_W2) { e.setAttribute('role', 'img'); e.setAttribute('aria-label', `${snW('smiles')}: ${left}`); } else e.setAttribute('aria-hidden', 'true');
  e.innerHTML = Array.from({ length: N.lives }, (_, i) => `<i class="${i < left ? 'on' : 'off'}">${snSmileSVG(i < left)}</i>`).join('');
}
// a mistake, a sad customer or an order that hid (snTick): the smiles again, a shake for the one just lost; the first hidden order
// of a day says how to see it again (with the words)
function snPlayEv(k, c) {
  const st = SN && SN.st;
  if (!st || !st.np) return;
  if (k == 'miss') {
    snPlayHud();
    const e = document.querySelectorAll('#snsmiles i.off');
    const last = e[0];
    if (last) { last.classList.remove('lost'); void last.offsetWidth; last.classList.add('lost'); }
    if (typeof JFX != 'undefined') JFX.buzz(40);
  } else if (k == 'sad') {
    SFX.wrong();
    if (SNACK_W2) snMsg(snW('sad'), 1800, 'try');
  } else if (k == 'hide' && c && c.hid && !st.np.toldPeek) {
    st.np.toldPeek = 1;
    if (SNACK_W2) snMsg(snW('peek'), 2600);
  }
}
// a tap on a customer whose order is hidden: it shows again for a moment (and costs a little patience); true when it did
function snPlayTap(i) {
  const st = SN.st;
  if (!snPlayPeek(st, i)) return false;
  SFX.pop(1);
  st.sel = i;
  snLine();
  snPlate();
  if (S.voice) say(snSayC(st.at[i]));
  return true;
}
// the bubble of a hidden order: one question card for each picture, an eye on the first
const snPlayHidHTML = c => `<div class="sn-bub hid n${snCells(c).length}">${snCells(c).map((x, j) => `<span class="sn-oi ask">${j ? '' : ico('eye', 28)}<em class="sn-n">?</em></span>`).join('')}</div>`;
// the bubble of a customer who waited too long: an empty heart
const snPlaySadHTML = () => `<div class="sn-bub yum sad"><span class="sn-hx">${ico('heart', 26)}</span></div>`; // (the words, if on: the message line)

// ---- the end card's pictures ----
const snMini = (id, cls = '') => `<span class="sn-mi${cls ? ' ' + cls : ''}">${snPic(id)}</span>`;
// an order as small pictures: up to four of a food one by one (Pre-K and K count them), more (or a count the order showed as a
// number, a sum or a product) as one picture with that number, sum or product
function snMiniOrder(order, mx) {
  const n = {};
  for (const id of order) n[id] = (n[id] || 0) + 1;
  return Object.keys(n).map(id => (n[id] <= 4 && !(mx && mx[id]) ? snMini(id).repeat(n[id]) : `<span class="sn-mi">${snPic(id)}<em>${esc(mx && mx[id] || String(n[id]))}</em></span>`)).join('');
}
const snCoinArt = (v, cls = '') => `<span class="sn-mc${cls ? ' ' + cls : ''}"><svg class="art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ghC(33, 33, 25, 'y3')}` +
  `${ghC(31, 31, 24, 'y2')}${ghC(30, 30, 20, 'y')}${ghE(22, 21, 7, 4, 'y1', .9, -35)}</svg><b>${v}</b></span>`;
// one mistake: who, what they asked for, then what went wrong (the plate with the wrong food ringed and the missing food dashed; the
// empty heart and the clock; the change given against the change that was right)
function snMissRow(m) {
  const W = SNACK_W2, k = m.k;
  let what = '';
  if (k == 'wrong') {
    const extra = m.extra.slice(), plate = m.plate.map(id => { const j = extra.indexOf(id); if (j < 0) return snMini(id, 'ok'); extra.splice(j, 1); return snMini(id, 'x'); });
    what = `<span class="sn-wp">${plate.join('')}${m.missing.map(id => snMini(id, 'm')).join('')}</span>`;
  } else if (k == 'slow') what = `<span class="sn-wp"><span class="sn-hx">${ico('heart', 28)}</span>${ico('clock', 28)}</span>`;
  else what = `<span class="sn-wp">${snCoinArt(m.paid)}<b>&minus;</b>${snCoinArt(m.price)}<b>=</b>${snCoinArt(m.change, 'ok')}${snCoinArt(m.sum, 'x')}</span>`;
  return `<li class="sn-wr sn-w-${k}"><span class="sn-wa">${picArt(m.who, '100%')}</span><span class="sn-wo">${m.any ? snMini(m.order[0]) : snMiniOrder(m.order, m.mx)}</span>` +
    `<span class="sn-war" aria-hidden="true">${ico('arrow-right', 22)}</span>${what}${W ? `<span class="sn-wt">${esc(snW(k))}</span>` : ''}</li>`;
}
// the end card's own part (snFinish: extra): on a day passed, the three stars' reasons; with mistakes, the last three in pictures
function snPlayCard(st) {
  const N = st.np, bits = snRate(st), W = SNACK_W2, fail = !!N.fail;
  const badge = (on, ic, num, k) => `<li class="sn-pb${on ? ' on' : ''}"><span class="sn-pi">${ico(on ? 'star' : ic, 28)}${ico(ic, 28)}${num ? `<b>${num}</b>` : ''}</span>${W ? `<span>${esc(snW(k))}</span>` : ''}</li>`;
  let h = `<div class="sn-play${fail ? ' fail' : ''}">`;
  if (!fail) h += `<ul class="sn-pbs"${W ? '' : ' aria-hidden="true"'}>${badge(bits & 1, 'home', '', 'starOpen')}${badge(bits & 2, 'check-circle', String(N.miss), 'starClean')}` +
    `${badge(bits & 4, 'timer', `${N.fast}/${st.served}`, 'starFast')}</ul>`;
  if (N.mk.length && (fail || !(bits & 2))) {
    const show = N.mk.slice(-3);
    h += `<ul class="sn-why" ${W ? `role="img" aria-label="${esc(snW('whyList'))}"` : 'aria-hidden="true"'}>${show.map(snMissRow).join('')}</ul>`;
  }
  return h + '</div>';
}
// the end of a day by these rules (snFinish): the stars, best and Auto saved; the card's title, stars, tag and lines
function snPlayEnd(r, st) {
  const res = snPlayDone(r, st), N = st.np, W = SNACK_W2, fail = !!N.fail;
  const k = ['wrong', 'slow', 'change'].map(x => [x, N.mk.filter(m => m.k == x).length]).sort((a, b) => b[1] - a[1])[0];
  const why = k[1] ? (W ? snW('why' + k[0][0].toUpperCase() + k[0].slice(1)) : k[0] == 'wrong' ? 'Tip: look at every picture in the bubble before you tap Serve.' : '') : '';
  return Object.assign(res, { fail, why, title: fail ? (W ? snW('failTitle') : 'So close!') : 'Closed for today!', tag: res.best ? (W ? snW('best') : '') : '' });
}
