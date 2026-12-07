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
     order hides after a while: tap the customer to see it again, which costs a little patience); choosing who to serve first (Busy).
   - The places are the levels, in the menu's order (SN_PLACES). Patience (snPF: SN_PL, the help, SN_PFC by grade band) is set with
     tools/snack-bots.js (the young-child bot: about 95% of first-place days passed with Most help down to about 55% on the last,
     never rising place to place, for every grade band and help level).
   - Stars (S.snack.sk bits): 1 the stand open to the end, 2 few mistakes (SN_AS clean), 4 fast service (4 of 5 served with their
     heart at least half full). S.snack.stars keeps the best count of old and new rules, so no save loses a star. Best coins in a day
     per place (S.snack.bd).
   - Help levels No / Little / Some / Most (SN_AS: smiles, the patience factor, ticks on counted food, when an order hides, what a
     look costs) default from the grade (Most help Pre-K to 2nd, Little 3rd, No help 4th-6th) and move a step after 2 failed days in
     a row at a place (S.snack.asu, asf), back after a three-star day. */

/* ---- words: the new sentences wait for the owner (SNACK_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?snackwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (snW2Preview, as rlW2Preview in 63d-rally-play.js). */
var SNACK_W2 = false;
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
   food (a numeral, a sum or a product) as it goes on the plate; hide: seconds added before an order hides (null: never); peek: the
   patience a look costs (s) */
const snGrade = () => (typeof S == 'undefined' || S.grade == null ? 0 : +S.grade || 0);
const snGv = (g = snGrade()) => (g <= 2 ? 0 : g == 3 ? 1 : 2);
const snAsBase = () => { const g = snGrade(); return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const snAsLevel = (r = snPeek()) => Math.max(0, Math.min(3, snAsBase() + snNum(r.asu, 0, 3)));
const SN_AS = [
  { lives: 3, pat: .8, clean: 0, tick: 0, hide: 0, peek: 4 },
  { lives: 4, pat: .87, clean: 0, tick: 0, hide: 2, peek: 3 },
  { lives: 4, pat: .94, clean: 1, tick: 1, hide: 4, peek: 2 },
  { lives: 5, pat: 1, clean: 1, tick: 1, hide: null, peek: 1 },
];
/* SN_HIDE[gv][L]: seconds after it comes that an order hides (0: never), before the help's own; a longer order stays 0.8 s more for
   each picture over two */
const SN_HIDE = [[0, 0, 0, 0, 9, 8, 7, 6], [0, 0, 9, 8, 7, 6, 6, 5], [0, 8, 7, 6, 6, 5, 5, 4]];
/* patience: SN_PL[L] per place, set with the young-child bot of tools/snack-bots.js (--calib, K at Most help, Calm: about 95% of
   first-place days passed down to about 55% on the last); times the help's pat and (1 + SN_PFC[band][as][L]) per grade band
   (snBand: Pre-K, K, 1st, 2nd, 3rd, 4th-6th). --calib sets each band's row at its own help level (Pre-K to 2nd Most help: 95% to 55%,
   3rd Little help: 88% to 45%, 4th-6th No help: 85% to 40%, never rising), and for the other help levels lowers a place's patience
   only where it would otherwise be easier than the place before */
const snBand = (g = snGrade()) => Math.max(0, Math.min(5, g + 1));
const SN_PL = [1.492, 1.016, 0.864, 0.849, 0.841, 0.841, 0.784, 0.784];
const SN_PFC = [
  [[0.112, 0.177, 0.167, 0.187, 0.152, 0.151, 0.134, 0.133], [0.112, 0.177, 0.167, 0.187, 0.152, 0.151, 0.134, 0.133], [0.112, 0.177, 0.167, 0.187, 0.152, 0.151, 0.134, 0.133], [0.112, 0.177, 0.167, 0.187, 0.152, 0.151, 0.134, 0.133]],
  [[0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0]],
  [[-0.454, -0.424, -0.349, -0.34, -0.334, -0.35, -0.337, -0.347], [-0.454, -0.424, -0.346, -0.34, -0.334, -0.35, -0.337, -0.347], [-0.454, -0.424, -0.343, -0.34, -0.334, -0.35, -0.337, -0.347], [-0.454, -0.424, -0.343, -0.34, -0.334, -0.35, -0.337, -0.347]],
  [[-0.487, -0.391, -0.328, -0.334, -0.328, -0.329, -0.329, -0.285], [-0.487, -0.391, -0.321, -0.334, -0.328, -0.329, -0.285, -0.285], [-0.487, -0.391, -0.321, -0.334, -0.328, -0.329, -0.296, -0.285], [-0.487, -0.391, -0.321, -0.334, -0.328, -0.329, -0.284, -0.285]],
  [[-0.448, -0.337, -0.243, -0.241, -0.234, -0.234, -0.238, -0.277], [-0.448, -0.337, -0.243, -0.241, -0.234, -0.234, -0.238, -0.277], [-0.448, -0.337, -0.268, -0.241, -0.234, -0.234, -0.238, -0.277], [-0.448, -0.337, -0.243, -0.241, -0.234, -0.234, -0.238, -0.277]],
  [[-0.317, -0.206, -0.176, -0.162, -0.201, -0.201, -0.171, -0.194], [-0.317, -0.206, -0.176, -0.162, -0.201, -0.201, -0.198, -0.194], [-0.317, -0.206, -0.176, -0.162, -0.201, -0.201, -0.171, -0.194], [-0.317, -0.206, -0.208, -0.162, -0.214, -0.201, -0.171, -0.194]],
];
const snPF = (b, as, L) => SN_PL[L] * SN_AS[as].pat * (1 + SN_PFC[b][as][L]);
const SN_PT = [5, 2.4]; // a customer's patience before snPF (s): 5 and 2.4 for each thing to put on the plate (more to count, cook or think)
const SN_BUSY = .55; // Busy: patience x (1 + this for each other customer at the counter) x SN_BZ[band][L]
/* SN_BZ: Busy's own factor per grade band and place (tools/snack-bots.js --calib --busy: Busy is harder than Calm; at each band's own help
   level Pre-K to 2nd 85% to 40%, 3rd 80% to 35%, 4th-6th 78% to 32%, never rising) */
const SN_BZ = [[1.148, 1.535, 1.901, 2.078, 1.926, 1.758, 1.634, 1.54], [1.076, 1.542, 1.847, 2.098, 1.936, 1.712, 1.583, 1.522], [1.301, 1.27, 1.25, 1.379, 1.354, 1.396, 1.339, 1.274], [1.247, 1.183, 1.387, 1.66, 1.597, 1.705, 1.546, 1.667], [1.26, 1.326, 1.521, 1.896, 1.876, 1.917, 1.948, 1.958], [0.984, 1.561, 1.833, 2.314, 2.006, 2.075, 2.225, 2.055]];
const SN_FAST = [.5, .8]; // the fast-service star: 80% of the customers served with their heart at least half full

/* ---- the math in the orders, by grade (-1 Pre-K ... 6) and place (L) ----
   fm: how a count shows ('pic' the pictures one by one, 'num' a numeral, 'sum' a+b, 'mul' a x b); max: the most of one food;
   p: the share of orders that ask for several of one food; ch: the share of customers who pay with a bigger coin (give the change; the
   others pay just right); big: they pay with a bigger coin still, sometimes */
function snMathOf(g, L) {
  const fm = g <= 0 ? ['pic'] : g == 1 ? (L >= 4 ? ['num', 'sum'] : L >= 1 ? ['num'] : ['pic']) : g == 2 ? (L >= 2 ? ['num', 'sum', 'sum'] : ['num']) :
    g == 3 ? (L >= 4 ? ['sum', 'mul'] : ['sum']) : ['sum', 'mul', 'mul'];
  const max = g <= 0 ? Math.min(4, 2 + (L >> 1)) : g == 1 ? Math.min(6, 3 + (L >> 1)) : Math.min(8, 4 + (L >> 1));
  const ch = g == 2 ? (L >= 4 ? .3 + (L - 4) * .1 : 0) : g == 3 ? .35 + L * .06 : g >= 4 ? .5 + L * .06 : 0;
  return { fm, max, p: Math.min(.7, .2 + L * .07), ch, big: g >= 4 && L >= 3 };
}
const SN_MXST = ['ice', 'juice', 'treat'];
// one customer's order, made to count: several of one food (shown as the grade's math), the price and what they pay with
function snPlayMath(c, rnd, N) {
  const M = N.M;
  const plain = !(c.chef || c.any || c.steps || c.req || c.guest);
  if (plain && !c.group && rnd() < M.p) {
    const ids = [...new Set(c.order)].filter(id => SN_MXST.includes(SN_ING[id][1]) && id != 'icecube');
    if (ids.length) {
      const id = snPick(rnd, ids), rest = c.order.filter(x => x !== id), room = Math.min(M.max, 8 - rest.length);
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
  const f = snPF(N.band, N.as, N.L) * (st.mode == 'busy' ? (1 + SN_BUSY * (st.slots - 1)) * SN_BZ[N.band][N.L] : 1);
  return Math.round((SN_PT[0] + SN_PT[1] * w) * f * 10) / 10;
}
function snPlayHideAt(N, c) {
  const h = SN_HIDE[N.gv][N.L];
  if (!h || N.A.hide == null || c.chef) return 0;
  return h + N.A.hide + .8 * Math.max(0, snCells(c).length - 2);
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
const snPlayHid = (st, c) => !!(st.np && c.hideAt && c.state == 'wait' && st.clock - c.came > c.hideAt && !(c.pk > st.clock));
// each step (snStep): hearts empty while nobody is paying; an empty heart sends the customer away sad; orders hide
function snPlayStep(st, dt) {
  if (st.pay) return;
  for (const c of st.at) {
    if (c.state != 'wait') continue;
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
// a wrong plate: a smile, and the customer's heart drops (never below 3 s for it alone); the order shows again for a moment
function snPlayWrong(st, c, d) {
  snPlayMiss(st, 'wrong', c, { plate: st.plate.slice(), missing: d.missing.slice(), extra: d.extra.slice() });
  c.pat = Math.max(Math.min(c.pat, 3), c.pat - c.patMax * .25);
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
  c.pat = Math.max(.5, c.pat - st.np.A.peek);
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
  r.stars[pid] = Math.max(snNum(r.stars[pid], 0, 3), snBits(r.sk[pid]));
  const best = !st.np.fail && st.coins > (r.bd[pid] || 0) && !!r.bd[pid];
  if (!st.np.fail) r.bd[pid] = Math.max(r.bd[pid] || 0, st.coins);
  snAsNote(r, st);
  return { bits, stars, best };
}
