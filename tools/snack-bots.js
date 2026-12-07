// HERO-SNACK-PLAY: Snack Stand's bots, outside the test suite (like tools/rally-bots.js and tools/bb-bots.js). Run:
//   node tools/snack-bots.js [--before] [--mode calm|busy] [--seeds 100] [--as 3] [--grade 0] [--bots kid,skill,...] [--L 0,1,...]
//   node tools/snack-bots.js --table [--slots 2]   the young-child table for every grade band and help level (Calm and Busy; Busy
//                                             with 3 customers at once as on a tablet, or 2 as on a phone)
//   node tools/snack-bots.js --calib [--seeds 200] [--mode calm,busy] [--band 0,...]   prints SN_PF (patience) per mode, grade band, help
//                                             level and place, set to the target curves (65f-snack-play.js)
// Plays whole days with the game's own simulation (src/js/65-game-snack.js: snNew, snStep, snAdd, snPan, snUndo, snServe, snChange;
// src/js/65f-snack-play.js: the new rules, when there) with these players, each acting through those calls only, with its own
// timing (seconds of game time for each look and tap):
//   none   does nothing (a child who walks away, or only watches)
//   rand   taps a random food now and then, Serve after 1 to 4, random coins at the till (a child who taps without looking)
//   mash   taps food and Serve as fast as a finger can, never looks (a button-masher)
//   kid    a young child who looks and tries: slow to read and tap (slower the younger), a wrong food now and then, counts a few off by
//          one (more for a sum or a product), forgets a hidden order or looks again, checks the plate only sometimes, a pause now and
//          then; serves whoever is first in line; the change with a slip now and then. The grade sets its speed and slips.
//   slow   copies every picture one by one, never wrong, but very slowly (4 s a tap: no skill but patience)
//   skill  a skilled player: quick, never wrong, serves the emptiest heart first, looks again only when it must
// A day is passed when the stand stays open to the end (before HERO-SNACK-PLAY: when the day ends at all).
// The days: each place (level) with the kinds of day a child plays there in Mix (plain, special, the place's own, picky, party,
// recipe; one by seed) and the food a child owns by then.
const fs = require('fs'), path = require('path');
const ARGV = process.argv.slice(2), arg = (k, d) => { const i = ARGV.indexOf('--' + k); return i < 0 ? d : ARGV[i + 1]; }, flag = k => ARGV.includes('--' + k);
const BEFORE = flag('before');
const files = ['65-game-snack.js'].concat(BEFORE ? [] : ['65f-snack-play.js']).map(f => path.join(__dirname, '..', 'src', 'js', f)).filter(f => fs.existsSync(f));
const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const S = { grade: 0, snack: {} }, GH = { reg() {}, bossRec: b => (b && typeof b == 'object' ? b : {}) };
const NAMES = ['SN_PLACES', 'SN_ING', 'SN_SHOP', 'SN_STATIONS', 'SN_PF', 'SN_AS', 'SN_HIDE', 'snNew', 'snStep', 'snAdd', 'snServe', 'snChange', 'snUndo', 'snPan',
  'snAvail', 'snFits', 'snCells', 'snStepNext', 'snPlayPeek', 'snPlayHid', 'snRate', 'snBits', 'snGv', 'snMathOf', 'snStarsFor'];
const A = new Function('S', 'GH', 'today', src + ';return{' + NAMES.map(n => `${n}:typeof ${n}=='undefined'?null:${n}`).join(',') + '}')(S, GH, () => '2026-12-05');
const AFTER = !!A.snPlayPeek;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const KINDS = ['plain', 'special', 'place', 'picky', 'party', 'recipe'];
const OWN = ['tomato', 'milk', 'straw', 'lettuce', 'grape', 'choc', 'cake', 'egg', 'berry', 'mint', 'pancake'];
const ownFor = L => Object.fromEntries(OWN.slice(0, Math.min(OWN.length, L * 2)).map(k => [k, 1]));

// a day at place L. o: {L, as, grade, mode, seed, slots, kind}
function newDay(o) {
  S.grade = o.grade;
  const pl = A.SN_PLACES[o.L], kind = o.kind || KINDS[o.seed % KINDS.length];
  return A.snNew({ seed: 1000 + o.seed * 7919 + o.L * 104729, mode: o.mode, place: pl.id, own: ownFor(o.L), kind, slots: o.slots || 3,
    as: AFTER ? o.as : undefined, grade: o.grade, till: !AFTER && o.grade >= 2 && o.till });
}
function play(st, bot, maxT = 900) {
  const dt = .1;
  while (!st.done && st.clock < maxT) {
    A.snStep(st, dt);
    const ev = st.ev.splice(0);
    if (st.done) break;
    bot(st, ev);
  }
  return st;
}
const passed = st => st.done && !(st.np && st.np.fail);
const starsOf = st => (!passed(st) ? 0 : st.np ? A.snBits(A.snRate(st)) : A.snStarsFor(st.right, st.n));
const coinsFor = v => { const o = []; for (const c of [10, 5, 2, 1]) while (v >= c) { o.push(c); v -= c; } return o; };
const avail = st => A.snAvail(st.np ? ownFor(st.np.L) : ownFor(A.SN_PLACES.findIndex(p => p.id === st.place)), st.place, st.mode, st.kind);

// ---- the simple bots ----
function noneBot() { return () => {}; }
function randBot(seed, fast) {
  const r = rng(seed);
  let wait = 0, k = 0, want = 1;
  return st => {
    if (st.clock < wait) return;
    wait = st.clock + (fast ? .25 : .6 + r() * .9);
    if (st.pay) { const n = 1 + Math.floor(r() * 3), c = []; for (let i = 0; i < n; i++) c.push([1, 2, 5, 10][Math.floor(r() * 4)]); A.snChange(st, c); return; }
    const w = st.at.filter(c => c.state == 'wait');
    if (!w.length) return;
    if (r() < .3) st.sel = st.at.indexOf(w[Math.floor(r() * w.length)]);
    const k0 = st.pans.findIndex(p => p);
    if (k0 >= 0 && r() < .5) { A.snPan(st, k0); k++; return; }
    if (k >= want || (fast && r() < .35)) {
      const res = A.snServe(st);
      if (res && res.ok === false && !fast && r() < .5) while (A.snUndo(st));
      k = 0; want = 1 + Math.floor(r() * 4);
      return;
    }
    const av = avail(st);
    if (A.snAdd(st, av[Math.floor(r() * av.length)])) k++;
  };
}

// ---- the young child and the skilled player: one plan at a time (choose, read, tap each food, check, serve) ----
function prof(g, skilled) {
  if (skilled) return { pick: .3, read0: .4, read1: .15, tap: .45, tab: .2, react: .3, fix: .6, pw: 0, pcPic: 0, pcNum: 0, pcSum: 0, pcMul: 0, check: 1, distract: 0,
    forget: 0, peekP: 1, chT: 1.2, chC: .3, chErr: 0, cnt: .05, sum: .3, mul: .4, num: .05, best: true };
  const y = g <= -1 ? 1.15 : g <= 0 ? 1 : g <= 2 ? .82 : g == 3 ? .68 : .58;
  return { pick: .8 * y, read0: 1.2 * y, read1: .55 * y, tap: 1.25 * y, tab: .8 * y, react: .8 * y, fix: 2 * y, pw: g <= 0 ? .045 : g <= 2 ? .03 : .02,
    pcPic: g <= 0 ? .07 : .04, pcNum: .04, pcSum: g <= 1 ? .17 : g == 2 ? .11 : g == 3 ? .07 : .05, pcMul: g <= 3 ? .14 : .07, check: g <= 0 ? .35 : g <= 2 ? .45 : .55,
    distract: g <= 0 ? .1 : .06, forget: g <= 0 ? .22 : .14, peekP: .6, chT: 3 * y, chC: .7 * y, chErr: g <= 2 ? .2 : g == 3 ? .13 : .09,
    cnt: .35 * y, sum: (g <= 1 ? 1.8 : g == 2 ? 1.3 : .8) * y, mul: (g <= 3 ? 2.2 : 1.4) * y, num: .4 * y, best: false };
}
function playerBot(seed, g, skilled, slow) {
  const r = rng(seed), P = prof(g, skilled);
  if (slow) Object.assign(P, { pick: 2, read0: 4, read1: 1.5, tap: 4, tab: 2, react: 2, best: false });
  let plan = null;
  // every look and tap takes a little more or less time (a log-normal spread; less for the skilled player)
  const jit = () => Math.exp((skilled ? .12 : .35) * (r() + r() + r() - 1.5) * 2);
  let wait = 0;
  const later = (st, d) => { wait = st.clock + d * jit(); };
  const station = id => A.SN_ING[id][1];
  // what the player means to put on the plate for c (its slips included): a list of food ids in tap order
  const intend = (st, c, hid) => {
    if (c.any) return [c.any[Math.floor(r() * c.any.length)]];
    if (c.steps) return c.order.slice(); // a recipe: numbered steps, and the game refuses a step out of order
    const n = {}, seq = [];
    for (const id of c.order) n[id] = (n[id] || 0) + 1;
    const mx = c.mx || {}, av = avail(st);
    let think = 0;
    for (const id of Object.keys(n)) {
      let k = n[id];
      const f = mx[id], pc = !f ? (k > 1 ? P.pcPic * (k - 1) : 0) : /×/.test(f) ? P.pcMul : /\+/.test(f) ? P.pcSum : P.pcNum;
      think += !f ? (k > 1 ? P.cnt * k : 0) : /×/.test(f) ? P.mul : /\+/.test(f) ? P.sum : P.num;
      if (k > 1 && r() < pc) k = Math.max(1, k + (r() < .5 ? -1 : 1));
      if (hid && r() < P.forget * (1 + .15 * Object.keys(n).length) && !(skilled)) k = r() < .5 ? Math.max(0, k - 1) : k; // half-remembered
      for (let j = 0; j < k; j++) {
        let x = id;
        if (r() < P.pw) { const same = av.filter(q => station(q) == station(id) && q != id && q != 'icecube'); if (same.length) x = same[Math.floor(r() * same.length)]; }
        seq.push(x);
      }
    }
    // a sandwich is tapped bread first, bread last
    const b = seq.filter(x => x == 'bread'), rest = seq.filter(x => x != 'bread');
    const out = b.length >= 2 ? [b[0], ...rest.filter(x => station(x) == 'sand'), ...b.slice(1), ...rest.filter(x => station(x) != 'sand')] : seq;
    out.think = think;
    return out;
  };
  const choose = st => {
    const w = st.at.map((c, i) => [c, i]).filter(([c]) => c.state == 'wait');
    if (!w.length) return -1;
    if (P.best) return w.sort((a, b) => a[0].pat - b[0].pat)[0][1];
    return w[0][1];
  };
  return (st, ev) => {
    if (st.clock < wait) return;
    if (st.pay) {
      const p = st.pay;
      let give = p.change;
      if (r() < P.chErr * (p.tries ? .5 : 1)) give = Math.max(1, give + (r() < .5 ? -1 : 1) * (1 + Math.floor(r() * 3)));
      if (give === p.change && P.chErr && r() < P.chErr * .3) give += 5;
      const cs = coinsFor(give);
      later(st, P.chT + P.chC * cs.length);
      A.snChange(st, cs.length ? cs : [1]);
      plan = null;
      return;
    }
    // the plan's customer is gone (served, sad or the stand closed): clear the plate and choose again
    if (plan && (!st.at.includes(plan.c) || plan.c.state != 'wait')) { while (A.snUndo(st)); plan = null; later(st, P.react); return; }
    if (!plan) {
      const i = choose(st);
      if (i < 0) return;
      st.sel = i;
      const c = st.at[i];
      if (st.plate.length) while (A.snUndo(st));
      let hid = AFTER && A.snPlayHid(st, c);
      if (hid && (P.best || r() < P.peekP)) { A.snPlayPeek(st, i); hid = false; }
      const seq = intend(st, c, hid);
      plan = { c, seq, j: 0, checked: false, tries: 0, last: '' };
      later(st, P.pick + P.read0 + P.read1 * A.snCells(c).length + seq.think + (r() < P.distract ? 3 + r() * 5 : 0));
      return;
    }
    const c = plan.c;
    st.sel = st.at.indexOf(c);
    // a pancake on the grill: wait until golden, then take it
    const pk = st.pans.findIndex(p => p && p.t >= 3);
    if (plan.grill) {
      if (pk < 0) return;
      A.snPan(st, pk);
      plan.grill--;
      later(st, P.react);
      return;
    }
    if (plan.j < plan.seq.length) {
      const id = plan.seq[plan.j], t0 = P.tap + (plan.last && station(plan.last) != station(id) ? P.tab : 0);
      const res = A.snAdd(st, id);
      if (res == 'step') { const nx = A.snStepNext(st); if (nx) plan.seq[plan.j] = nx; later(st, P.fix); return; }
      if (res == 'grill') plan.grill = (plan.grill || 0) + 1;
      plan.j++;
      plan.last = id;
      later(st, t0);
      return;
    }
    // check the plate against the order before Serve (sometimes; the skilled player always): fix what is off
    const right = A.snFits(c, st.plate);
    if (!right && !plan.checked && r() < P.check * (c.nt || (AFTER && A.snPlayHid(st, c)) ? .6 : 1)) {
      plan.checked = true;
      plan.seq = intend(st, c, false);
      while (A.snUndo(st));
      plan.j = 0;
      later(st, P.fix);
      return;
    }
    const res = A.snServe(st);
    if (res && res.ok === false) {
      plan.tries++;
      while (A.snUndo(st));
      plan.seq = intend(st, c, false);
      plan.j = 0;
      later(st, P.fix);
      return;
    }
    plan = null;
    later(st, P.react);
  };
}
const BOTS = {
  none: () => noneBot(), rand: s => randBot(s, false), mash: s => randBot(s, true),
  kid: (s, g) => playerBot(s, g, false), skill: (s, g) => playerBot(s, g, true), slow: (s, g) => playerBot(s, g, true, true),
};
const FROM = +arg('from', 1);
function rate(bot, o, seeds, from = FROM) {
  let pass = 0, stars = 0, three = 0, t = 0;
  for (let s = from; s < from + seeds; s++) {
    const st = play(newDay(Object.assign({}, o, { seed: s })), BOTS[bot](s * 31 + 7, o.grade));
    if (passed(st)) pass++;
    const k = starsOf(st);
    stars += k; if (k == 3) three++; t += st.clock;
  }
  return { pass: pass / seeds, stars: stars / seeds, three: three / seeds, t: t / seeds };
}
const pct = v => String(Math.round(v * 100)).padStart(3);
const GR = [[-1, 'Pre-K'], [0, 'K'], [1, '1st'], [2, '2nd'], [3, '3rd'], [5, '5th']];
const ASN = ['No help', 'Little', 'Some', 'Most'];

if (require.main === module) {
  const seeds = +arg('seeds', 100), mode = arg('mode', 'calm'), Ls = arg('L', '0,1,2,3,4,5,6,7').split(',').map(Number);
  if (flag('calib')) {
    // SN_PF[mode][band][as][L] (65f-snack-play.js), with the young child on --seeds days a cell (seeds --from on):
    // 1. each grade band's own help level (Pre-K to 2nd Most help, 3rd Little, 4th-6th No help) to its curve, place by place: the most
    //    patience at which the place is passed no more often than the curve and than the place before (less --margin, 0.02)
    // 2. every other help level: the own row, lowered only where a place would be passed more often than the place before
    const BANDS = [[-1, 3], [0, 3], [1, 3], [2, 3], [3, 1], [5, 0]];
    const CURVE = { calm: [[95, 55], [95, 55], [95, 55], [95, 55], [88, 45], [85, 40]], busy: [[85, 40], [85, 40], [85, 40], [85, 40], [80, 35], [78, 32]] };
    CURVE.busy2 = CURVE.busy; // Busy with two at the counter (a phone): the same curve
    const MG = +arg('margin', .02); // a place passed at least this much less often than the one before (room for other days)
    const modes = arg('mode', 'calm,busy,busy2').split(','), bands = arg('band', '0,1,2,3,4,5').split(',').map(Number);
    for (const md of modes) {
      const T = A.SN_PF[{ calm: 0, busy: 1, busy2: 2 }[md]];
      for (const b of bands) {
        const [g, own] = BANDS[b], [c0, c1] = CURVE[md][b];
        const run = (as, L) => rate('kid', { L, as, grade: g, mode: md == 'calm' ? 'calm' : 'busy', slots: md == 'busy2' ? 2 : 3 }, seeds).pass;
        // the largest value in [lo, hi] at which place L is passed at most `want` (14 halvings)
        const fit = (as, L, want, lo, hi) => {
          for (let it = 0; it < 14; it++) { const m = (lo + hi) / 2; T[b][as][L] = m; if (run(as, L) <= want + 1e-9) lo = m; else hi = m; }
          T[b][as][L] = Math.floor(lo * 1000) / 1000;
          return run(as, L);
        };
        let prev = 1;
        for (const L of [0, 1, 2, 3, 4, 5, 6, 7]) prev = fit(own, L, Math.min(prev - MG, (c0 + (c1 - c0) * L / 7) / 100), .1, 6);
        for (const as of [0, 1, 2, 3]) {
          if (as != own) T[b][as] = T[b][own].slice();
          let pv = 1;
          const row = [];
          for (const L of [0, 1, 2, 3, 4, 5, 6, 7]) {
            let v = run(as, L);
            if (v > pv - MG) v = fit(as, L, Math.max(0, pv - MG), .05, T[b][as][L]);
            row.push(pct(v));
            pv = v;
          }
          process.stderr.write(`${md} band ${b} (grade ${g}) ${ASN[as].padEnd(7)}${as == own ? '*' : ' '} ${row.join(' ')}\n`);
        }
      }
    }
    console.log('const SN_PF = [\n' + A.SN_PF.map((M, k) => '  [ // ' + ['calm', 'busy', 'busy2'][k] + '\n' + M.map(B => '    [' + B.map(r => '[' + r.join(', ') + ']').join(', ') + '],').join('\n') + '\n  ],').join('\n') + '\n];');
  } else if (flag('table')) {
    const modes = arg('mode', 'calm,busy').split(','), gs = arg('grade', '0,2,3,5').split(',').map(Number), ass = arg('as', '0,1,2,3').split(',').map(Number);
    for (const md of modes) for (const g of gs) for (const as of ass) {
      const row = Ls.map(L => rate(arg('bot', 'kid'), { L, as, grade: g, mode: md, slots: +arg('slots', 3) }, seeds).pass);
      const mono = row.every((v, i) => !i || v <= row[i - 1] + 1e-9);
      console.log(`${md.padEnd(4)} grade ${String(g).padStart(2)} ${ASN[as].padEnd(7)} ${row.map(pct).join(' ')}${mono ? '' : '  (rises)'}`);
    }
  } else {
    const bots = arg('bots', 'none,rand,mash,slow,kid,skill').split(','), g = +arg('grade', 0), as = +arg('as', 3);
    console.log(`Snack Stand ${BEFORE || !AFTER ? 'BEFORE (old rules)' : 'new rules'}: ${mode}, grade ${g}${AFTER && !BEFORE ? ', ' + ASN[as] : ''}, ${seeds} days a place. pass% (3-star%)`);
    console.log('bot    ' + Ls.map(L => A.SN_PLACES[L].id.padEnd(9)).join(''));
    for (const b of bots) {
      const cells = Ls.map(L => { const x = rate(b, { L, as, grade: g, mode, till: true }, seeds); return (pct(x.pass) + '(' + pct(x.three).trim() + ')').padEnd(9); });
      console.log(b.padEnd(7) + cells.join(''));
    }
  }
}
module.exports = { A, AFTER, newDay, play, passed, starsOf, rate, BOTS, ownFor };
