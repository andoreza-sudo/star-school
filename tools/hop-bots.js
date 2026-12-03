// HERO-HOP-PLAY: Sky Hop's bots, outside the test suite (like tools/hill-bots.js). Run:
//   node tools/hop-bots.js [--as 0,1,2,3] [--gv 0] [--seeds 8] [--worlds 0,1,...] [courseId ...]
// Plays every course in one-touch mode (the default up to 2nd grade) with the simulation of src/js/67-game-skyhop.js (and the rules
// of src/js/67d-hop-play.js when it is there: fixed 1/60 s step, deterministic per seed) and prints, per help level, what each bot
// finishes and earns. A course counts as passed by a bot that plays with seeds when at least half the seeds pass.
//   spam   taps all the time: a press of 1-3 steps every 0.10-0.25 s (a child who only taps)
//   hold   holds the screen down from the start and never lets go
//   rand   random: a press now and then (0.1-1.2 s apart), held for 1-30 steps
//   kid    a young child who has watched the course: it hops where the skilled bot hopped on its safe way to the flag with no help
//          (not going for the gems: that run's presses, the place of each, so its hops are sized for the gaps), but
//          sees late and is sloppy: it waits until a hop from where it is would land (it looks ahead, like a child who sees the gap),
//          then presses 0.03-0.25 s later (now and then 0.45 s, a slow reaction about 0.5 s after the gap came into view); it holds
//          a big hop 0.85-1.45 times as long as the skilled bot and a small one 0.7-1.4 times, and one hop in 12 is the wrong size (a tap for a big hop, or a big hop for a
//          tap); every 11 s or so it taps for no reason. When the pet has stood still (or got nowhere) for a while, it tries a big hop, a
//          small one or a hop-hop, whichever would land. Without a press to copy near (a fall put it somewhere else) it waits.
//   skill  the skilled bot: a beam search over the presses every 4 steps (1/15 s) that goes for the flag, the 3 hidden things
//          (stars before HERO-HOP-PLAY, gems after) and the time (the same search as tools/test.js "sky hop G-04b"; a wider one
//          where the first missed a gem)
// --targets prints HOP_TG (67d-hop-play.js): per course and length variant, the slower of the skilled bot's No help and Most help
// times plus 1 s and 3%, to the half second
// Before HERO-HOP-PLAY the course cannot be failed: a fall goes back to the flag and the helper balloon offers a lift after three
// falls at one flag (the bots say yes, as a child would), so every bot reaches the flag; the table then shows how (falls, lifts).
const fs = require('fs'), path = require('path');
const files = ['67-game-skyhop.js', '67d-hop-play.js'].map(f => path.join(__dirname, '..', 'src', 'js', f)).filter(f => fs.existsSync(f));
const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const S = { grade: 1, hop: {} }, GH = { reg() {}, bossRec: b => (b && typeof b == 'object' ? b : {}) };
const NAMES = ['HOP_COURSES', 'HOP_WORLDS', 'HOP_BY', 'hopNew', 'hopStep', 'hopClone', 'hopHelp', 'hopBuild', 'HOP_DT', 'HOP_P', 'hopRate', 'hopTarget', 'HOP_AS', 'hopPlanOf', 'HOP_PH'];
const A = new Function('S', 'GH', 'today', 'window', src + ';return{' + NAMES.map(n => `${n}:typeof ${n}=='undefined'?null:${n}`).join(',') + '}')(S, GH, () => '2026-12-01', {});
const AFTER = !!A.HOP_AS; // the HERO-HOP-PLAY rules are there
const TMAX = 400;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const newRun = (id, as, gv) => A.hopNew(id, AFTER ? { mode: 'one', as, gv } : { mode: 'one' });
const over = st => st.done || st.fail;
// one run with a bot (a function of the state giving {jump}); before HERO-HOP-PLAY the balloon's offer is accepted
function run(id, as, gv, bot) {
  const st = newRun(id, as, gv);
  let lifts = 0;
  while (!over(st) && st.t < TMAX) {
    A.hopStep(st, bot(st));
    if (st.wait == 'offer') { A.hopHelp(st, true); lifts++; }
    st.ev.length = 0;
  }
  st.lifts = lifts;
  return st;
}
const pass = st => st.done && !st.fail;
const bits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
// what a run earned: after HERO-HOP-PLAY the course's stars (1 the flag, 2 the three gems, 3 the target time); before, the hidden
// stars found
const starsOf = (st, id, gv) => {
  if (!pass(st)) return 0;
  if (AFTER && A.hopRate) return bits(A.hopRate(st, id, gv));
  return (st.stars & 1) + (st.stars >> 1 & 1) + (st.stars >> 2 & 1);
};
// ---- the bots ----
const bots = {
  spam: seed => { const r = rng(seed); let t = 0, on = 0; return st => { if (on > 0) { on--; return { jump: true }; } t -= A.HOP_DT; if (t <= 0) { t = .1 + r() * .15; on = 1 + Math.floor(r() * 3); } return { jump: false }; }; },
  hold: () => () => ({ jump: true }),
  rand: seed => { const r = rng(seed); let t = .3 + r(), on = 0; return () => { if (on > 0) { on--; return { jump: true }; } t -= A.HOP_DT; if (t <= 0) { t = .1 + r() * 1.1; on = 1 + Math.floor(r() * 30); } return { jump: false }; }; },
};
// ---- the skilled bot: a beam search over the presses (every 4 steps), as tools/test.js does ----
const OPT = [{ jump: false }, { jump: true }];
const keyOf = n => { const q = n.p; return Math.round(q.x * 6) + ',' + Math.round(q.y * 6) + ',' + Math.round(q.vx * 2) + ',' + Math.round(q.vy) + ',' + q.gr + q.jl + n.stars + '.' + n.gates + n.wait + q.held + Object.keys(n.crum).join('') + (n.bal != null ? '/' + n.bal : ''); };
const keep = (all, B) => {
  all.sort((a, b) => b.sc - a.sc);
  const beam = all.slice(0, B >> 1), bins = new Map();
  for (const s of all.slice(B >> 1)) { const k = Math.floor(s.p.x) + ',' + Math.floor(s.p.y) + ',' + (s.p.gr ? 'g' : Math.round(s.p.vy / 4)); if (!bins.has(k)) bins.set(k, s); }
  return beam.concat([...bins.values()].slice(0, B));
};
function skilled(id, as, gv, B = 40, gems = true) { // gems false: the safe way to the flag (the young child's)
  let beam = [newRun(id, as, gv)];
  if (!gems) beam[0].lw = -.3; // (the safe way lands well inside the clouds: its hops have room to spare)
  beam[0].h = '';
  for (let L = 0; L < 2400; L++) {
    const next = new Map();
    for (const s of beam) for (let o = 0; o < 2; o++) {
      const n = A.hopClone(s);
      n.h = s.h + o;
      n.np = (s.np || 0) + (o && !s.p.held ? 1 : 0);
      for (let k = 0; k < 4 && !over(n); k++) { A.hopStep(n, OPT[o]); if (n.wait == 'offer') A.hopHelp(n, true); }
      n.ev = [];
      if (n.fail) continue;
      n.sc = (n.anim ? n.anim.x1 : n.p.x) + (n.anim ? 0 : n.p.y * .3) - n.falls * 300 - n.bumps * 6 + (gems ? bits(n.stars) * 40 : 0) + (n.done ? 1e6 - n.t * 100 : 0);
      const k = keyOf(n), q = next.get(k);
      if (!q || q.sc < n.sc) next.set(k, n);
    }
    if (!next.size) return null;
    beam = keep([...next.values()], B);
    const d = beam.filter(s => s.done).sort((a, b) => b.sc - a.sc)[0];
    if (d) return d;
    if (beam[0].t > TMAX) break;
  }
  return null;
}
// the skilled bot as the tables use it: a wider search where the first one missed a gem
function skilled3(id, as, gv) {
  const s = skilled(id, as, gv);
  if (s && bits(s.stars) == 3) return s;
  const w = skilled(id, as, gv, 120) || s;
  if (w && bits(w.stars) == 3) return w;
  return skilled(id, as, gv, 300) || w; // (wider again where it still missed one)
}
// the skilled run's presses as places: [{x, h: steps held, wait: the pet stood still when it pressed}]
function plan(sk) {
  const s = newRun(sk.id, sk.as, sk.gv), out = [];
  if (sk.lw != null) s.lw = sk.lw;
  let held = 0, cur = null;
  for (const ch of sk.h) for (let k = 0; k < 4 && !over(s); k++) {
    const j = ch == '1';
    if (j && !held) {
      const f = s.p.gr && s.p.on >= 0 && s.p.on < 1000 ? s.C.floors[s.p.on] : null;
      cur = { x: s.p.x, h: 0, wait: Math.abs(s.p.vx) < .5 && s.p.gr, mv: !!(f && f.mv >= 0 && s.p.x > f.x1 - 1.5) }; // (mv: at a kite cloud's edge)
      out.push(cur);
    }
    if (j) cur.h++;
    held = j;
    A.hopStep(s, { jump: j });
    if (s.wait == 'offer') A.hopHelp(s, true);
    s.ev.length = 0;
  }
  return out;
}
// the young child's plan: the skilled bot's safe way (no gems) with no help, the hops sized for the gaps as they are (the help then
// gives the child's sloppy hops some room)
const KP = {};
function kidPlan(id, gv) {
  const k = id + '~' + gv;
  if (!KP[k]) { const s = skilled(id, 0, gv, 40, false); KP[k] = s ? plan(Object.assign(s, { id, as: 0, gv })) : []; }
  return KP[k];
}
// the young child (see the top of the file)
const DBL = Array(14).fill(true).concat([false, false], Array(22).fill(true));
bots.kid = (seed, P) => {
  const r = rng(seed);
  let i = 0, press = [], hold = 0, wantH = 0, delay = -1, stray = 6 + r() * 6, lastFalls = 0, lastBumps = 0, lastX = -1e9, stuck = 0, bumped = 0, prog = { x: 0, t: 0 };
  const pick = ev => { let h = Math.max(1, Math.min(26, Math.round(ev.h * (ev.h > 6 ? .85 + r() * .6 : .7 + r() * .7)))); if (r() < 1 / 12) h = ev.h > 8 ? 2 : 22; return h; };
  // would a press now, held h steps, land on something (no fall, a little further on)?
  // h: steps held, or a list of inputs (a double hop)
  const lands = (st, h) => {
    const s = A.hopClone(st), seq = h, inp = typeof seq == 'number' ? k => k < seq : k => !!seq[k];
    if (typeof h != 'number') h = h.length;
    s.p.hit = 0; // (a child does not count on the moment a puff lets you through after a bump)
    let air = false, end = -1;
    for (let k = 0; k < 160; k++) {
      A.hopStep(s, { jump: inp(k) });
      if (s.fail || s.falls > st.falls || s.bumps > st.bumps || s.wait == 'fall' || s.wait == 'back') return false;
      if (s.done) return true;
      if (end >= 0) { if (k >= end) return true; continue; }
      if (!s.p.gr || s.p.sq > 0) air = true; // (a bouncy cloud's squash is not a landing)
      else if (air && k > h) { if (s.p.x <= st.p.x + .3) return false; end = k + 24; } // (and no bump just after it lands)
    }
    return false;
  };
  return st => {
    if (st.falls != lastFalls || st.bumps != lastBumps || st.p.x < lastX - 2) { // after a fall or a bump: find the next press from here
      const bump = st.falls == lastFalls && st.bumps != lastBumps;
      bumped = 4; // (a bump pushes the pet back over the place it hopped from)
      lastFalls = st.falls;
      lastBumps = st.bumps;
      i = P.findIndex(e => e.x > st.p.x - (bump ? 2.5 : .4));
      wantH = 0;
      if (i < 0) i = P.length;
      delay = -1;
      press = [];
    }
    lastX = st.p.x;
    bumped -= A.HOP_DT;
    if (press.length) return { jump: press.shift() };
    if (st.wait) return { jump: false };
    if (st.p.kb > 0) { delay = -1; return { jump: false }; } // bounced back by a puff: it waits to land
    // stood still for a while (a wall, or the edge before a moving or blinking cloud): it hops when a hop would land
    // (or it got nowhere for a while: bouncing at a wall)
    stuck = st.p.gr && Math.abs(st.p.vx) < .3 ? stuck + A.HOP_DT : 0;
    if (st.p.x > prog.x + .5) prog = { x: st.p.x, t: st.t };
    if ((stuck > .8 || st.t - prog.t > 1.6) && delay < 0) {
      prog = { x: st.p.x, t: st.t };
      const h = lands(st, 22) ? 22 : lands(st, 3) ? 3 : st.dj && lands(st, DBL) ? DBL : 0; // (a big hop, a small one, or a hop-hop)
      if (h) { hold = h; delay = r() < .12 ? .45 : .03 + r() * .22; stuck = 0; const j = P.findIndex(e => e.x > st.p.x + .5); i = Math.max(0, Math.max(i, j < 0 ? P.length : j) - 1); }
    }
    while (i < P.length && ((P[i].x < st.p.x - 1.2 && !P[i].wait) || (P[i].mv && st.aw))) i++; // (with help the pet walks onto a kite cloud)
    stray -= A.HOP_DT;
    if (stray <= 0) { stray = 8 + r() * 7; return { jump: true }; }
    const ev = P[i];
    if (!ev) return { jump: false };
    if (delay >= 0) {
      if ((delay -= A.HOP_DT) <= 0) { press = typeof hold == 'number' ? Array(hold - 1).fill(true) : hold.slice(1); i++; delay = -1; return { jump: true }; }
      return { jump: false };
    }
    if (st.p.x < ev.x - 2.6 || (st.p.vx < 1 && !(ev.wait && st.p.gr))) return { jump: false }; // (it waits for the pet to run on after a bump)
    if (!wantH || wantH.ev !== ev) wantH = { ev, h: pick(ev) };
    hold = wantH.h;
    const late = st.p.x > ev.x + .6 && !ev.wait;
    // after a bump or a fall it tries a big hop when the copied one would not land (a child learns "hold for that one")
    if (!late && bumped > 0 && (st.p.gr || st.p.coy > 0) && !lands(st, hold) && lands(st, 22)) { hold = 22; delay = .03 + r() * .22; return { jump: false }; }
    if (late || ((st.p.gr || st.p.coy > 0 || st.dj) && lands(st, hold))) delay = r() < .12 ? .45 : .03 + r() * .22;
    return { jump: false };
  };
};
module.exports = { A, run, skilled, skilled3, plan, kidPlan, bots, pass, starsOf, AFTER };

if (require.main === module) {
  const arg = process.argv.slice(2), opt = k => { const i = arg.indexOf('--' + k); return i >= 0 ? arg[i + 1] : null; };
  const levels = AFTER ? (opt('as') || '0,1,2,3').split(',').map(Number) : [0];
  const gvs = AFTER ? (opt('gv') || '0').split(',').map(Number) : [0];
  const NS = +(opt('seeds') || 8), worlds = opt('worlds') ? opt('worlds').split(',').map(Number) : null;
  const only = arg.filter((a, k) => !a.startsWith('--') && !(arg[k - 1] || '').startsWith('--'));
  const courses = A.HOP_COURSES.filter(c => (!only.length || only.includes(c.id)) && (!worlds || worlds.includes(c.w)));
  const NW = A.HOP_WORLDS.length, HN = ['No help', 'Little help', 'Some help', 'Most help'];
  const t0 = Date.now();
  if (arg.includes('--targets')) { // the target times for HOP_TG (67d-hop-play.js): the skilled bot's time, the slower of No help and Most help, plus 1 s and 3%
    for (const c of courses) {
      const row = [];
      for (const gv of [0, 1, 2]) {
        const t = [0, 3].map(as => { const s = skilled3(c.id, as, gv); return s ? s.t + (bits(s.stars) < 3 ? 1e3 : 0) : 1e3; });
        row.push(Math.ceil((Math.max(...t) * 1.03 + 1) * 2) / 2);
      }
      console.log(`  ${c.id}: [${row.join(', ')}],`);
    }
    return;
  }
  console.log(AFTER ? 'Sky Hop bots, HERO-HOP-PLAY rules (one-touch)' : 'Sky Hop bots, the rules before HERO-HOP-PLAY (one-touch; falls go back to the flag, the balloon\'s lifts are accepted)');
  for (const gv of gvs) for (const as of levels) {
    const P = { spam: 0, hold: 0, rand: 0, kid: 0, skill: 0, s3: 0 }, ST = { spam: 0, hold: 0, rand: 0, kid: 0, skill: 0 }, W = { kid: Array(NW).fill(0), kidN: Array(NW).fill(0), kidW: Array(NW).fill(0) };
    const why = {};
    const note = (b, st) => { const k = pass(st) ? 'ok' : st.fail || (st.t >= TMAX ? 'time' : '?'); (why[b] = why[b] || {})[k] = (why[b][k] || 0) + 1; };
    console.log(`\n${AFTER ? 'variant ' + gv + ', help ' + as + ' (' + HN[as] + ')' : 'before'}: course | spam | hold | random | young child | skilled (time, stars)`);
    for (const c of courses) {
      const sk = skilled3(c.id, as, gv);
      let row = c.id + ' ' + c.name.padEnd(20);
      for (const b of ['spam', 'hold', 'rand', 'kid']) {
        let n = 0, stars = 0, falls = 0, lifts = 0;
        const ns = b == 'hold' ? 1 : NS;
        const P0 = b == 'kid' ? kidPlan(c.id, gv) : null;
        for (let k = 0; k < ns; k++) {
          const st = run(c.id, as, gv, bots[b](1000 * c.i + 17 * k + 5, P0));
          note(b, st);
          n += pass(st);
          stars += starsOf(st, c.id, gv);
          falls += st.falls;
          lifts += st.lifts;
        }
        if (n * 2 >= ns) P[b]++;
        ST[b] += stars / ns;
        if (b == 'kid') { W.kidN[c.w] += ns; W.kidW[c.w] += n; if (n * 2 >= ns) W.kid[c.w]++; }
        row += ' | ' + b + ' ' + n + '/' + ns + ' f' + (falls / ns).toFixed(1) + (lifts ? ' l' + (lifts / ns).toFixed(1) : '');
      }
      if (sk) {
        const st = run(c.id, as, gv, (() => { let i = 0, k = 0; return () => { const j = sk.h[i] == '1'; if (++k == 4) { k = 0; i++; } return { jump: j }; }; })());
        const s3 = starsOf(st, c.id, gv);
        P.skill += pass(st);
        ST.skill += s3;
        P.s3 += s3 == 3;
        note('skill', st);
        row += ' | skilled ' + (pass(st) ? st.t.toFixed(1) + ' s' : 'FAIL') + ' ' + s3 + '* f' + st.falls;
      } else row += ' | skilled: no run found';
      console.log(row);
    }
    const tag = AFTER ? 'variant ' + gv + ', help ' + as : 'before';
    console.log(`${tag}: courses passed (half the seeds or more) of ${courses.length}: spam ${P.spam}, hold ${P.hold}, random ${P.rand}, young child ${P.kid} (by world ${W.kid.join(',')}), skilled ${P.skill} with 3 stars on ${P.s3}`);
    console.log(`${tag}: stars a course (mean): spam ${(ST.spam / courses.length).toFixed(2)}, hold ${(ST.hold / courses.length).toFixed(2)}, random ${(ST.rand / courses.length).toFixed(2)}, young child ${(ST.kid / courses.length).toFixed(2)}, skilled ${(ST.skill / courses.length).toFixed(2)}`);
    console.log(`${tag}: young child runs passed by world: ` + W.kidN.map((n, w) => n ? Math.round(W.kidW[w] / n * 100) + '%' : '-').join(' '));
    console.log(`${tag}: how runs ended: ` + Object.entries(why).map(([b, o]) => b + ' ' + Object.entries(o).map(([k, v]) => k + ' ' + v).join(' ')).join(' | '));
  }
  console.log('\n(' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)');
}
