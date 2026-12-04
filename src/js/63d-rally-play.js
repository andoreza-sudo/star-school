/* ---------- Star Rally, HERO-RALLY-PLAY (owner decision 2026-12-04, Star Rally gameplay: "all I got to do is hold down the gas…
   hop… copy in blocks. Where's the gameplay? Why do I want to come back and play this again?") ----------
   In the rally part with the rest of Star Rally (tools/build.py PARTS). rlNew (63-game-race.js) calls rlPlayNew when it is given a
   help level (o.as): the race screen always gives one, so every race a child drives plays by these rules; without one (the older
   checks of the engine) a race plays by the old rules. rlStep hands such a race to rlStep2 below.
   The rules (one thing to learn at a time; the pictures carry the why):
   - The bends push the kart out (Easy too, not only Pro): steering into a bend holds it on the road; a child who does not steer
     slides wide onto the grass (RL_GRASS: slow) or into the rails (a bump, and scraping along a rail is as slow as the grass). Too
     fast for a tight bend in Pro and even full steering does not hold it: let go of Go before the bend. In Easy the kart eases into
     a tight bend by itself, so full steering always holds it, except on a zoom (a pad or a star just before a tight bend is a risk).
   - The racing line: through a bend the inside of the road is shorter than the outside (rlLineF), so a kart that hugs the inside
     gains on one that runs wide. The rivals drive it too.
   - Drift is a skill with a risk (rlDriftStep): held in a bend it slides the kart round with more turn, and the longer it is held
     the bigger the zoom when it is let go (three steps: the Drift button fills, sparks change colour). But a drifting kart grips
     less (it slides out unless the child steers into the bend), a drift still held when the bend ends spins the kart, a drift off
     the road or into a rail breaks with no zoom, and a drift onto a puddle or ice spins.
   - Rivals drive believably (rlRivalStep): they slow for the bends they see coming and speed up on the straights, take the inside
     line, now and then run wide or miss a hazard and spin; they do not wait for a child who is behind (no catch-up from the front),
     only hurry a little when they are far behind, and never move across in front of a faster kart close behind (a fair bump). Their pace is set from the skilled driver's time on the track (RL_TG, made by
     tools/rally-bots.js --targets) and the track's place in the cup list (RL_MG): later tracks have faster rivals, but never
     faster in Pro than the skilled time plus RL_MFLOOR, so driving well can always reach the podium.
   - A race is passed on the podium (1st to 3rd). Finishing 4th to 6th is a fail: the card shows where the time was lost, in
     pictures, on the track's own road map (off the road, a bump, a spin, a drift that went wrong, wide in the bends), and how far
     ahead the podium was.
   - Stars by skill (S.rally.sk, kept for good; bits): 1 the podium, 2 a clean race (at most RL_AS clean bumps: walls, spins, trips off
     the road, drifts gone wrong), 4 the target time (RL_TG plus RL_TGM). S.rally.stars keeps the best count of either rules, so old
     saves never lose a star (car shapes open with stars).
   - Harder through the cup list (tighter bends come with the later tracks; RL_MG: faster rivals) and for older children (gv: 3rd
     grade and 4th to 6th get a narrower road, bends that push harder, rivals closer to the skilled time; RL_GV).
   - Help (Auto from the grade as Hill Climb's, Sky Hop's and Block Builder's: Most help Pre-K to 2nd, Little help 3rd, none from
     4th; S.rally.asu steps it up after two failed races on a track in a row, down after a three-star race): a steering helper that
     adds to a child's steering back from the edge (it never steers for a child who does not), softer bends, a smaller hit box,
     shorter spins, a drift that forgives longer, rivals a little slower. It never makes holding Go or random steering pass
     (tools/rally-bots.js).
   - Bests and a ghost per track: the best race time (S.rally.best) and the best lap of any race or time trial (S.rally.lap and its
     ghost, S.rally.ghost) as before; races record their laps too now. */

/* ---- words: the new sentences wait for the owner (RALLY_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?rallywords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (rlW2Preview, as bbW2Preview in 61d-bb-play.js). */
var RALLY_W2 = false;
const RALLY_W2T = {
  pod: 'Finish in the top 3 to pass a race.',
  off: 'Off the road', wall: 'Bumps', spin: 'Spins', drift: 'Drifts gone wrong', line: 'Wide in the bends',
  whyOff: 'Steer into the bends to stay on the road.',
  whyWall: 'Keep away from the rails.',
  whySpin: 'Steer round the cones, rolling things and animals.',
  whyDrift: 'Let go of Drift before the bend ends.',
  whyLine: 'Keep to the inside of the bends.',
  gap: 'The podium was this far ahead.',
  starClean: 'A clean race for a star.', starTime: 'Beat the clock for a star.',
  dlong: 'Too long! Let go of Drift sooner.',
};
function rlW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]rallywords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && rlW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) RALLY_W2 = true; } catch (e) {}
const rlW = k => (RALLY_W2 ? RALLY_W2T[k] : '');

/* ---- help levels (0 No help ... 3 Most help) ----
   push: how hard the bends push (share); hold: the steering helper (road widths a second it adds to the child's own steering back
   from the edge; it never steers for a child who does not); box: the hit box of cones, rolling things and animals; spin: a spin's length; m: rivals this much
   slower (share of the target time); clean: bumps allowed for the clean star; dgr: how long a drift may run on after its bend (s);
   dpush: how much looser a drifting kart is; slip: a drift onto a puddle or ice spins (0 only on ice) */
const RL_AS = [
  { push: 1, hold: 0, box: 1, spin: 1, m: 0, clean: 1, dgr: .3, dpush: 1.3, slip: 1 },
  { push: .92, hold: .1, box: .92, spin: .9, m: .012, clean: 2, dgr: .4, dpush: 1.22, slip: 1 },
  { push: .84, hold: .18, box: .85, spin: .8, m: .024, clean: 3, dgr: .5, dpush: 1.15, slip: 0 },
  { push: .76, hold: .28, box: .78, spin: .7, m: .036, clean: 4, dgr: .65, dpush: 1.08, slip: 0 },
];
// by grade (gv: 0 Pre-K to 2nd, 1 3rd, 2 4th to 6th): the road's width, the bends' push, rivals closer to the skilled time
const RL_GV = [{ rw: 1, push: 1, m: 0 }, { rw: .93, push: 1.07, m: -.012 }, { rw: .87, push: 1.14, m: -.024 }];
const RL_PK = { easy: .42, pro: .38 }; // the bends' push by driving mode (the old rules: Easy .105, Pro .35)
const RL_GRASS = .32; // the speed on the grass (share; the old rules Easy .6, Pro .52): leaving the road costs a lot
const RL_TURN = 2; // the steering (old rules 1.7): with full steering a kart at its own speed holds the tightest bend (Pro: Go let go)
const RL_LINE = .05; // the racing line: through a tight bend the inside is this much shorter than the middle (the outside as much longer)
const RL_COAST = .7; // Pro: the speed without Go (old rules .8): letting go slows the kart for a bend (slower still in a tight one)
const RL_EASE = .045; // Easy drives by itself and eases into a bend: its speed over 1 + RL_EASE x (the curve - 1); Pro without Go the same
// the speed (share) the kart keeps by itself on a curve c: Easy, or Pro without Go
const rlSelfV = (easy, c) => (easy ? RL_CRUISE : RL_COAST) / (1 + RL_EASE * Math.max(0, Math.abs(c) - 1));
const RL_RC = .028; // rivals slow for a bend: their speed over 1 + RL_RC x its curve
const RL_SPREAD = [-.04, -.018, 0, .02, .045];
const RL_RMISS = .12; // the chance a rival does not steer round a hazard ahead (it spins) // the five rivals' finish times around the podium's (the third is the podium)
const RL_MFLOOR = .03; // Pro: the rivals are never faster than 3% over the skilled time, so a skilled driver can reach the podium
// (Easy drives at its own steady speed, so there the young child's bot sets the margins alone)
const RL_TGM = [.06, 1]; // the target time: the skilled time plus 6% and a second
const rlGv = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const rlAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const rlAsLevel = (r = rlPeek()) => Math.max(0, Math.min(3, rlAsBase() + rlNum(r.asu, 0, 3)));
// the cup list's order of tracks (30): the difficulty curve follows it
const RL_CUPORD = RL_CUPS.flatMap(c => c.races.map(q => q[0]));
/* RL_MG: per track in cup order, the podium's margin over the skilled time (share) for the youngest at Most help, before the help's
   and the grade's own (RL_AS m, RL_GV m). Set with the young-child bot of tools/rally-bots.js (--calib) so that its pass rate falls
   from about 95% on the first track to about 55% on the last (the --calib quantile of its time over the skilled time, less Most help's
   own RL_AS m). A track's margin follows how much a young child loses on it, not its place alone: the pass rate is what falls. */
const RL_MG = [.186, .127, .15, .15, .099, .133, .057, .018, .158, .123, .095, .168, .1, .107, .018, .156, .009, .102, .027, .102, .088, .049, -.045, .115, .048, .043, .186, .097, .003, -.031];
/* RL_TG: the skilled driver's race time per track, driving mode and grade: {id: [easy gv0, gv1, gv2, pro gv0, gv1, gv2]} in seconds.
   Easy gv0 (what RL_MG is set against): tools/rally-bots.js --targets of the first rules (the slower of two races, the better of No
   help and Most help). The others: the larger of that (an older grade's capped at 2% over the youngest's) and --targets at the grade's
   own help level (the median of three races; at most 6% more), so the skilled driver can make the podium on a grade's narrower road.
   A track not in the table: its length at the mode's speed. */
const RL_TG = {
  'meadow-0': [52.3, 55.4, 54.9, 46.4, 46.4, 47.3], 'beach-0': [64.3, 68.1, 68.2, 55.4, 55.4, 58.9],
  'meadow-1': [60.9, 65.5, 65.5, 52, 54.8, 54.9], 'beach-1': [61.4, 65.2, 66.4, 53.1, 53.1, 52.7],
  'snow-0': [57.3, 60.7, 59.4, 49.6, 49.8, 49.8], 'meadow-2': [62.1, 63, 65.6, 52.9, 53.4, 56.3],
  'snow-1': [64.6, 66.4, 69.6, 54.9, 55.2, 55.1], 'city-0': [65.1, 67, 68, 52.8, 56, 56],
  'beach-2': [66.3, 70.2, 71.7, 57, 58, 58.9], 'city-1': [59.6, 62.5, 64.4, 50.7, 50.7, 51.7],
  'snow-2': [66.1, 66.8, 67.6, 63.1, 65.4, 61.3], 'city-2': [71.5, 77.3, 77.3, 59.7, 60.9, 60.6],
  'woods-0': [58.6, 63.4, 63.4, 48.5, 51.4, 49.8], 'woods-1': [58.2, 57.9, 62.8, 48.1, 48.4, 48.8],
  'woods-2': [61.2, 64.4, 62.9, 48.4, 51.1, 51.2], 'meadow-0m': [51.2, 55, 55.3, 46.3, 46.5, 48.8],
  'beach-0m': [69.9, 71.3, 70.6, 59.7, 60.2, 56.1], 'meadow-1m': [61, 62.6, 65.9, 51.9, 55.2, 53],
  'beach-1m': [66.6, 68.4, 66.4, 53.1, 53.6, 53.1], 'snow-0m': [56.4, 61, 59.6, 49.3, 49.3, 50.3],
  'meadow-2m': [63.8, 66.9, 69, 54.7, 51.6, 55.4], 'snow-1m': [64.1, 66.4, 65.7, 54, 55.7, 55.1],
  'city-0m': [68.1, 68.8, 68.6, 56.8, 61.4, 61.4], 'beach-2m': [65.9, 70.6, 71.2, 56.9, 57.5, 58.1],
  'city-1m': [60.5, 64.6, 64.5, 50.4, 50.5, 51.1], 'snow-2m': [68.1, 69.5, 69.6, 60.7, 61.9, 61.9],
  'city-2m': [69.6, 73.4, 74, 64.6, 64.9, 66.2], 'woods-0m': [58.2, 60.8, 60.3, 48, 48.1, 48.5],
  'woods-1m': [61.9, 64.1, 63.7, 48.3, 49, 51.2], 'woods-2m': [62.6, 62.9, 63.7, 47.7, 51.4, 50.7]
};
const RL_TGI = { easy: 0, pro: 3 };
function rlTref(tid, mode, gv) {
  const t = RL_TG && RL_TG[tid];
  if (t && t[RL_TGI[mode] + gv]) return t[RL_TGI[mode] + gv];
  const T = rlTrack(tid);
  return (T.L * RL_TRK[tid].laps) / ((mode == 'pro' ? .97 : RL_CRUISE * 1.03) * RL_VMAX) + 2;
}
const rlTarget = (tid, mode, gv) => Math.round((rlTref(tid, mode, gv) * (1 + RL_TGM[0]) + RL_TGM[1]) * 10) / 10;
const rlMargin = (tid, as, gv, mode = 'pro') => {
  const i = RL_CUPORD.indexOf(tid), m = RL_MG ? RL_MG[i < 0 ? 0 : i] : .12 - .003 * Math.max(0, i);
  return Math.max(mode == 'pro' ? RL_MFLOOR : -1, m + RL_AS[as].m + RL_GV[gv].m);
};
// the track as a race of a grade drives it: the road narrower for older children (the drawing reads st.T too)
const RL_BUILT2 = {};
function rlTrackGv(tid, gv) {
  const T = rlTrack(tid), k = RL_GV[gv].rw;
  if (k == 1) return T;
  const key = tid + '~' + gv;
  return RL_BUILT2[key] || (RL_BUILT2[key] = Object.assign({}, T, { rw: T.rw.map(w => w * k), gv }));
}
// the push of a bend for a race (per unit of curve and speed squared), with the grippy tyres
const rlPushK = st => (st.np ? RL_PK[st.mode] * st.np.A.push * RL_GV[st.np.gv].push : .35 * (st.mode == 'easy' ? .3 : 1)) * (1 - .08 * st.up.grip);
// the racing line: progress through a bend is this share faster on the inside (x on the bend's inside side, -1 to 1)
const rlLineF = (x, cur, rw) => 1 + RL_LINE * Math.max(-1, Math.min(1, x * Math.sign(cur) / Math.max(.5, rw))) * Math.min(1, Math.abs(cur) / 6);
// a rival's speed (share of RL_VMAX) at pace b on a road whose bend just ahead is c
const rlRivalV = (b, c) => b / (1 + RL_RC * Math.abs(c));
// the curve a rival brakes for: the tightest one in the next k segments
function rlAheadC(T, s, k) {
  let m = 0;
  for (let j = 0; j < k; j++) { const c = T.cv[rlMod(s + j, T.n)]; if (Math.abs(c) > Math.abs(m)) m = c; }
  return m;
}
// how long a rival at pace b takes alone (start from the grid, accelerate, slow for bends, the inside line): for its pace
function rlFreeRun(T, laps, b, d0) {
  const fin = RL_START * RL_SEG + laps * T.L, dt = 1 / 30;
  let d = d0, v = 0, t = 0;
  while (d < fin && t < 400) {
    const s = rlMod(Math.floor(d / RL_SEG), T.n), c = rlAheadC(T, s, 8), ct = rlRivalV(b, c) * RL_VMAX;
    v += Math.max(-.6 * RL_VMAX * dt, Math.min(.42 * RL_VMAX * dt, ct - v));
    const cs = T.cv[s];
    d += v * dt * rlLineF(Math.sign(cs) * .45 * T.rw[s], cs, T.rw[s]);
    t += dt;
  }
  return t - (d - fin) / Math.max(1, v);
}
// the pace that finishes alone in time t: t(b) = a + u / b, fitted from two runs (cached per track and grade)
const RL_FREE = {};
function rlPaceFor(T, tid, laps, t, d0) {
  const key = tid + '~' + (T.gv || 0) + '~' + Math.round(d0);
  const f = RL_FREE[key] || (RL_FREE[key] = (() => { const t1 = rlFreeRun(T, laps, .7, d0), t2 = rlFreeRun(T, laps, 1, d0), u = (t1 - t2) / (1 / .7 - 1); return { a: t2 - u, u }; })());
  return Math.max(.4, Math.min(1.3, f.u / Math.max(5, t - f.a)));
}
// a new race by these rules (rlNew calls it when o.as is given)
function rlPlayNew(st, o) {
  const as = Math.max(0, Math.min(3, o.as | 0)), gv = Math.max(0, Math.min(2, o.gv | 0)), A = RL_AS[as];
  st.T = rlTrackGv(st.tid, gv);
  st.help = 0;
  const tref = rlTref(st.tid, st.mode, gv), m = rlMargin(st.tid, as, gv, st.mode);
  st.np = { as, gv, A, tref, tg: rlTarget(st.tid, st.mode, gv), m, loss: { off: 0, wall: 0, spin: 0, drift: 0, line: 0 }, mk: [], bumps: 0, dm: 0,
    lc: '', lcT: -9, dst: 0, offT: 0, wallT: 0, lv: 0 };
  // the rivals' paces: each finishes alone about RL_SPREAD around the podium's time (shuffled by the seed: the old rlNew already
  // shuffled their bases, so the order of their bases is kept)
  const order = st.cars.map((c, i) => [c.base, i]).sort((a, b) => a[0] - b[0]).map(q => q[1]).reverse(); // fastest first
  order.forEach((ci, k) => {
    const c = st.cars[ci], tk = tref * (1 + m + (st.champ ? RL_SPREAD[0] : RL_SPREAD[k]));
    c.base = rlPaceFor(st.T, st.tid, st.laps, tk, c.d);
    if (st.champ) c.base *= 1 - RL_CHAMP_EASE * Math.min(RL_CHAMP_MAX, Math.max(0, st.champ.n | 0));
    c.e = 0;
  });
  if (!st.trial) st.rec = { cur: '', n: 0, d0: 0, best: null };
}
// a mistake the card will show: count it (the clean star) and mark where (the road map), once per incident
function rlMiss(st, k, seg) {
  const N = st.np;
  if (k != 'line') {
    N.bumps++;
    if (N.mk.length < 40) N.mk.push([seg, k]);
  }
  N.lc = k;
  N.lcT = st.rt;
  st.ev.push(['miss', k]);
}
// the drift (both modes): start in a bend, charge, let go for a zoom; the risks above. into: the drift's own start condition
function rlDriftStep(st, seg, cur, sp, into, held) {
  const P = st.P, N = st.np, U = st.up, dt = RL_DT;
  if (P.spin > 0) { P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; return; }
  if (!P.drifting) {
    if (N.dlock) { N.dlock = held || into; P.dh = 0; return; } // after a drift went wrong: let go first
    if (into) {
      P.dh += dt;
      if (P.dh > (held ? 0 : .35)) {
        P.drifting = true;
        P.dsp = 0;
        N.dst = 0;
        P.dside = Math.sign(cur);
        st.ev.push(['drift']);
      }
    } else P.dh = 0;
    return;
  }
  P.dsp += dt;
  const lv = P.dsp >= 1.5 ? 3 : P.dsp >= .9 ? 2 : P.dsp >= .45 ? 1 : 0;
  if (lv > N.lv) st.ev.push(['dlv', lv]);
  N.lv = lv;
  const go = held ? true : into; // still drifting: the button held, or Pro's turn still held into the bend
  // the bend ended under a held drift: a moment's grace, then a spin
  if (Math.abs(cur) < 1 || Math.sign(cur) != P.dside) N.dst += dt;
  else N.dst = 0;
  const brk = why => {
    P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; N.dm++; N.dlock = true;
    rlMiss(st, 'drift', seg);
    st.ev.push(['dmiss', why]);
  };
  if (go && N.dst > N.A.dgr) {
    brk('long');
    rlCrash(st, P, 'drift', .4);
    return;
  }
  if (P.off) { brk('off'); return; }
  if (P.surf == 'i' || (P.surf == 'p' && N.A.slip)) { brk('slip'); rlCrash(st, P, 'drift', .3); return; }
  if (!go) {
    if (lv >= 1) {
      P.boost = Math.max(P.boost, [0, .55, .95, 1.35][lv] * (1 + .15 * U.turbo));
      st.drifts++;
      st.ev.push(['zoom', lv]);
    }
    P.drifting = false; P.dh = P.dsp = 0; N.lv = 0;
  }
}
// the rivals by these rules: see the bend coming and slow for it, the inside line, a little hurry when far behind, no wait for a
// child who is behind; lanes, hazards and spins as before
function rlRivalStep(st, c, P, dt) {
  const T = st.T, n = T.n, cs = rlMod(Math.floor(c.d / RL_SEG), n), crw = T.rw[cs], gap = (P.d - c.d) / (RL_VMAX * .8);
  const ca = rlAheadC(T, cs, 8);
  let ct = rlRivalV(c.base, ca) * (1 + c.wob) * (gap > 1 ? 1 + Math.min(.04, .012 * (gap - 1)) : 1) * RL_VMAX;
  if ((c.wobT -= dt) <= 0) {
    c.wobT = 2 + st.rnd() * 3;
    c.wob = (st.rnd() - .5) * .04;
    // now and then a rival runs a little wide in a bend (it costs it time, as it would a child)
    c.wide = Math.abs(ca) >= 3 && st.rnd() < .18 ? 1.2 : 0;
  }
  const csf = rlSurf(T, cs, c.x);
  if (csf) ct *= csf == 's' ? .75 : .9;
  if (Math.abs(c.x) > crw + .02) ct = Math.min(ct, .6 * RL_VMAX);
  if (c.spin > 0) {
    c.spin -= dt;
    ct = .28 * RL_VMAX;
  } else {
    let block = null;
    for (const o of st.cars.concat([P])) {
      if (o === c) continue;
      const dd = o.d - c.d;
      if (dd > 0 && dd < RL_SEG * 3 && Math.abs(o.x - c.x) < .42 && (!block || dd < block.d - c.d)) block = o;
    }
    // its line: its lane, pulled to the inside of the bend ahead (or wide now and then)
    const pref = Math.max(-(crw - .3), Math.min(crw - .3, c.lx * .5 + Math.sign(ca) * Math.min(1, Math.abs(ca) / 3) * (crw - .35) * (c.wide > 0 ? -.3 : .8)));
    if (c.wide > 0) c.wide -= dt;
    if (block) {
      c.tx = Math.max(-.75, Math.min(.75, block.x + (block.x > c.x || (block.x == c.x && c.x < 0) ? -.6 : .6)));
      if (block.d - c.d < RL_SEG * 1.2) ct = Math.min(ct, (block.v || 0) * .98);
    } else c.tx += (pref - c.tx) * Math.min(1, dt * 1.5);
    rlLook(st, c);
    let fk = 0;
    for (let j = 0; j < 12 && !fk; j++) if (T.dv[rlMod(cs + j, n)]) fk = 1;
    if (fk) {
      if (!c.fs) c.fs = st.rnd() < .5 ? -1 : 1;
      c.tx = c.fs * Math.max(.45, Math.min(Math.abs(c.tx), crw - .3));
    } else c.fs = 0;
    // it looks in its mirror: it does not move across in front of a kart that is close behind and faster
    const pb = c.d - P.d;
    if (pb > 0 && pb < RL_SEG * 4 && P.v > c.v && Math.abs(c.tx - P.x) < .45 && Math.abs(c.x - P.x) >= .3) c.tx = c.x;
    c.tx = Math.max(-(crw - .25), Math.min(crw - .25, c.tx));
    c.x += Math.max(-.9 * dt, Math.min(.9 * dt, c.tx - c.x));
  }
  const hold = rlChampHold(st, c);
  if (hold) {
    ct = Math.min(ct, P.v * RL_CHAMP_HOLD);
    if (c.d > P.d - RL_SEG && Math.abs(c.x - P.x) < .5) c.tx = Math.max(-(crw - .25), Math.min(crw - .25, P.x + (P.x > 0 ? -.6 : .6)));
  }
  c.v += Math.max(-.6 * RL_VMAX * dt, Math.min(.42 * RL_VMAX * dt, ct - c.v));
  const cd0 = c.d;
  c.d += c.v * dt * rlLineF(c.x, T.cv[cs], crw);
  if (hold) {
    if (cd0 <= P.d && c.d > P.d - RL_SEG * .4) {
      c.d = Math.max(cd0, P.d - RL_SEG * .4);
      c.v = Math.min(c.v, P.v);
    }
    if (P.d < st.fin && c.d > st.fin - RL_SEG * .5) c.d = Math.max(cd0, st.fin - RL_SEG * .5);
  }
  if (c.spin <= 0) rlHits(st, c, cd0, c.d);
  if (c.dizzy > 0) c.dizzy -= dt;
  if (!c.fin && c.d >= st.fin) c.fin = st.rt;
}
// one step of a race by these rules (rlStep hands it here)
function rlStep2(st, inp = {}) {
  const dt = RL_DT, P = st.P, T = st.T, L = T.L, easy = st.mode == 'easy', U = st.up, n = T.n, N = st.np, A = N.A;
  if (st.done) return;
  if (st.cd > 0) {
    st.cd -= dt;
    if (st.cd <= 0) st.ev.push(['go']);
    return;
  }
  st.rt += dt;
  const seg = rlMod(Math.floor(P.d / RL_SEG), n), cur = T.cv[seg], sp = P.v / RL_VMAX, rw = T.rw[seg], e0 = st.ev.length, b0 = N.bumps;
  let steer = Math.max(-1, Math.min(1, +inp.steer || 0));
  if (P.spin > 0) steer = 0;
  const sf = rlSurf(T, seg, P.x);
  let grip = 1, cap = 9;
  if (sf == 'p') { grip = st.W.fall == 'rain' ? .22 : .35; cap = easy ? .68 : .72; }
  else if (sf == 's') { grip = .7; cap = easy ? .55 : .5; }
  else if (sf == 'i') grip = .1;
  grip *= st.W.grip || 1;
  grip += (1 - grip) * .2 * U.grip;
  if (sf && sf != P.surf && !st.seen[sf]) { st.seen[sf] = 1; st.ev.push(['surf', sf]); }
  P.surf = sf;
  // speed: Easy keeps its speed by itself, Pro has Go (letting go slows it for a bend); off the road, sand and puddles slow
  const ref = !easy && inp.go ? 1 : rlSelfV(easy, cur);
  let tgt = ref;
  const wasOff = P.off;
  P.off = Math.abs(P.x) > rw + .02;
  if (P.off) tgt = Math.min(tgt, RL_GRASS); // the grass is slow (the old rules: Easy .6, Pro .52)
  tgt = Math.min(tgt, cap);
  if (P.boost > 0) {
    P.boost -= dt;
    tgt = 1.18 + .03 * U.turbo;
  }
  if (P.spin > 0) {
    P.spin -= dt;
    tgt = easy ? .3 : .22;
    if (P.spin <= 0) P.dizzy = .9;
  } else if (P.dizzy > 0) P.dizzy -= dt;
  if (P.shield > 0) P.shield -= dt;
  if (P.bumpT > 0) P.bumpT -= dt;
  const dv = tgt * RL_VMAX - P.v;
  P.v += Math.max(-(P.off || P.spin > 0 ? 1.2 : .6) * RL_VMAX * dt, Math.min(.45 * RL_VMAX * dt, dv));
  // the drift: the Drift button in a bend (both modes), or in Pro a turn held into a bend at speed
  const dbtn = !!inp.drift && st.drift;
  const into = dbtn ? (P.drifting || (Math.abs(cur) >= 2 && sp > .6)) : !easy && Math.abs(steer) > .5 && Math.sign(steer) == Math.sign(cur) && Math.abs(cur) >= 2 && sp > .74;
  rlDriftStep(st, seg, cur, sp, into, dbtn);
  const turn = RL_TURN * (P.drifting ? 1.5 : 1);
  P.s += (steer - P.s) * Math.min(1, dt * 10);
  const pk = rlPushK(st) * (P.drifting ? A.dpush : 1);
  const want = steer * turn * sp - pk * cur * sp * sp;
  P.vx += (want - P.vx) * Math.min(1, grip * dt * 30);
  const x0 = P.x;
  P.x += P.vx * dt;
  // the steering helper (help level): near the edge, a child steering back toward the road is pulled back more; it adds to the
  // child's steering and never drives for a child who does not steer
  if (A.hold && P.spin <= 0 && Math.abs(P.x) > .62 * rw && steer * Math.sign(P.x) < 0) P.x -= Math.sign(P.x) * A.hold * dt;
  const bar = T.fl[seg] & 4 ? rw + .1 - RL_CARW / 2 : 0, vin = Math.abs(P.x - x0) / dt;
  if (bar && Math.abs(P.x) > bar) {
    const dr = P.drifting;
    rlWall(st, P, Math.sign(P.x), Math.sign(P.x) * bar, vin);
    if (dr && P.drifting) { P.drifting = false; P.dh = P.dsp = 0; N.lv = 0; N.dm++; N.dlock = true; rlMiss(st, 'drift', seg); st.ev.push(['dmiss', 'wall']); }
  } else if (Math.abs(P.x) > rw + .5) {
    P.x = Math.sign(P.x) * (rw + .5);
    P.v *= 1 - 1.5 * dt;
  }
  // scraping along a rail is slow (as slow as the grass, soon): the rails are no bumper to lean on
  if (bar && Math.abs(P.x) >= bar - .005 && P.v > RL_GRASS * RL_VMAX) P.v -= (P.v - RL_GRASS * RL_VMAX) * 2.5 * dt;
  const band = .12 + RL_CARW / 2;
  if (T.dv[seg] && Math.abs(P.x) < band) {
    const side = Math.sign(x0) || 1;
    if (!T.dv[rlMod(seg - 1, n)] || Math.abs(x0) < band) rlCrash(st, P, 'wall', .8), P.x = side * band;
    else rlWall(st, P, -side, side * band, vin);
  }
  if (A.hold && !steer && Math.abs(P.x) < band + .1) for (let j = 1; j < 10; j++) if (T.dv[rlMod(seg + j, n)]) { P.x += (Math.sign(P.x) || 1) * .5 * A.hold * dt; break; }
  const d0 = P.d;
  P.d += P.v * dt * rlLineF(P.x, cur, rw);
  rlHits(st, P, d0, P.d);
  // what went wrong this step, for the card: a new spin, a new bump into a rail, a trip off the road (once it lasts 0.3 s)
  if (N.bumps == b0) {
    const ev = st.ev.slice(e0), cr = ev.find(e => e[0] == 'crash');
    if (cr) rlMiss(st, cr[1] == 'wall' ? 'wall' : 'spin', seg);
    else if (ev.some(e => e[0] == 'wall') && !(N.lc == 'wall' && st.rt - N.lcT < 1.5)) rlMiss(st, 'wall', seg); // a scrape along a rail counts once
    else if (ev.some(e => e[0] == 'wall')) N.lcT = st.rt;
  }
  if (P.off) {
    N.offT += dt;
    if (N.offT >= .3 && N.offT - dt < .3) rlMiss(st, 'off', seg);
  } else if (!wasOff || N.offT > .3) N.offT = 0;
  // time lost: below the speed it would have had, while a mistake lasts and while it gets back up to speed (1.2 s)
  const cause = P.spin > 0 ? (N.lc == 'wall' ? 'wall' : N.lc == 'drift' ? 'drift' : 'spin') : P.off && N.offT >= .3 ? 'off' : st.rt - N.lcT < 1.2 && N.lc ? N.lc : '';
  if (cause && P.boost <= 0) N.loss[cause] += Math.max(0, 1 - P.v / (ref * RL_VMAX)) * dt;
  // wide in a bend: what the inside would have gained
  if (Math.abs(cur) >= 2 && !P.off) N.loss.line += Math.max(0, rlLineF(Math.sign(cur) * .7 * rw, cur, rw) - rlLineF(P.x, cur, rw)) * dt;
  // sparkles, pads, the gate (as before)
  const s0 = Math.floor(d0 / RL_SEG), s1 = Math.floor(P.d / RL_SEG);
  for (let s = s0; s <= s1; s++) {
    const a = T.spAt[rlMod(s, n)];
    if (a) for (const i of a) {
      const [ss, x] = T.sp[i], at = rlCross(L, d0, P.d, rlMod(ss, n) * RL_SEG + RL_SEG / 2);
      if (at < 0) continue;
      const id = Math.floor(at / L) + 1;
      if (st.taken[i] != id && Math.abs(P.x - x) < .26) {
        st.taken[i] = id;
        P.spk++;
        st.ev.push(['spark', P.spk]);
      }
    }
  }
  const px = T.padAt[seg];
  if (px != null && Math.abs(P.x - px) < .3 && P.spin <= 0) {
    const key = Math.floor(P.d / L) * 1000 + T.pads.findIndex(p => rlMod(seg - p[0], n) < 6);
    if (key != st.padKey) {
      st.padKey = key;
      P.boost = Math.max(P.boost, 1.1 * (1 + .15 * U.turbo));
      st.ev.push(['pad']);
    }
  }
  if (st.quiz && rlCross(L, d0, P.d, T.gate * RL_SEG) >= 0) {
    const lanes = [-.62, 0, .62], k = lanes.reduce((b, l, i) => (Math.abs(P.x - l) < Math.abs(P.x - lanes[b]) ? i : b), 0);
    const ok = st.q.opts[k] === st.q.a;
    if (ok) P.boost = Math.max(P.boost, 1.4);
    st.ev.push(['gate', ok, st.q.a]);
    st.q = rlGateQ(st);
  }
  for (const c of st.cars) {
    rlRivalStep(st, c, P, dt);
    const dd = c.d - P.d;
    if (Math.abs(dd) < RL_SEG * .8 && Math.abs(c.x - P.x) < RL_CARW * .95) {
      const side = Math.sign(P.x - c.x) || (P.x < 0 ? -1 : 1), back = dd > 0 ? P : c, front = dd > 0 ? c : P;
      if (st.rt > 3 && back.v - front.v > .2 * RL_VMAX && Math.abs(dd) > RL_SEG * .3 && back.spin <= 0) {
        rlCrash(st, back, 'bonk');
        back.v = Math.min(back.v, front.v * .7);
      }
      if (dd > 0) {
        P.v = Math.min(P.v, c.v * .9);
        P.d = Math.min(P.d, c.d - RL_SEG * .8);
      } else {
        c.v = Math.min(c.v, P.v * .9);
        c.d = Math.min(c.d, P.d - RL_SEG * .8);
      }
      P.x += side * .05;
      c.x -= side * .05;
      if (P.bumpT <= 0) {
        P.bumpT = .6;
        st.ev.push(['bump']);
      }
    }
  }
  if (st.rec) rlRec(st);
  const lap = rlLap(st, P.d);
  if (lap != P.lap && lap <= st.laps + 1) {
    const over = (P.d - (RL_START * RL_SEG + (lap - 1) * L)) / Math.max(1, P.v), lt = st.rt - over - P.lap0;
    P.laps.push(lt);
    P.lap0 = st.rt - over;
    if (st.rec) rlRecLap(st, lt);
    if (lap <= st.laps) {
      P.lap = lap;
      st.ev.push(['lap', lap]);
    }
  }
  if (!st.trial) {
    const pl = rlPlace(st);
    if (pl < P.place) {
      const by = st.cars.filter(c => c.d < P.d).sort((a, b) => b.d - a.d)[0];
      if (by) st.ev.push(['pass', by.rv]);
    }
    P.place = pl;
  }
  if (P.d >= st.fin) {
    st.done = true;
    P.time = st.rt - (P.d - st.fin) / Math.max(1, P.v);
    P.place = st.trial ? 1 : 1 + st.cars.filter(c => c.fin && c.fin <= P.time).length;
    st.pass = st.trial || P.place <= 3;
    st.ev.push(['finish']);
  }
}
// the stars a finished race earns by these rules (bits: 1 the podium, 2 clean, 4 the target time)
function rlRate(st) {
  if (!st.np || !st.done || st.trial) return 0;
  const P = st.P;
  return (P.place <= 3 ? 1 : 0) | (P.place <= 3 && st.np.bumps <= st.np.A.clean ? 2 : 0) | (P.place <= 3 && P.time <= st.np.tg ? 4 : 0);
}
const rlBits = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
// how far ahead the podium was (s): the third finisher's time, or where the third car was when the child finished
function rlPodGap(st) {
  const P = st.P, fins = st.cars.map(c => c.fin).filter(Boolean).sort((a, b) => a - b);
  if (P.place <= 3 || fins.length < 3) return 0;
  return Math.max(0, P.time - fins[2]);
}

/* ---- the save (rlS calls it): sk {track: bits}, asu (Auto's step up, 0-3), asf {c: track, n: failed races in a row there} ---- */
function rlPlayS(r) {
  const sk = rlObj(r.sk);
  r.sk = {};
  for (const k in sk) { const v = rlNum(sk[k], 0, 7); if (RL_TRK[k] && v) r.sk[k] = v; }
  if (rlNum(r.asu, 0, 3)) r.asu = rlNum(r.asu, 0, 3); else delete r.asu;
  const f = rlObj(r.asf);
  if (RL_TRK[f.c] && rlNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: rlNum(f.n, 1, 9) }; else delete r.asf;
}
// Auto after a race: two failed races in a row on a track step the help up; a three-star race steps it back down (never below the
// grade's own level)
function rlAsNote(r, st) {
  let u = rlNum(r.asu, 0, 3);
  if (st.P.place > 3) {
    const f = rlObj(r.asf), n = f.c == st.tid ? rlNum(f.n, 0, 9) + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.tid, n };
  } else {
    delete r.asf;
    if (rlBits(rlRate(st)) == 3) u--;
  }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}

/* ---- pictures of what went wrong (SVG in the --a-* roles; no words) ---- */
const RL_MISS_K = ['off', 'wall', 'spin', 'drift', 'line'];
const RL_MISS_C = { off: 'g', wall: 'o', spin: 'v', drift: 'c', line: 'b' };
const RL_MISS_ART = {
  // off the road: the road's edge and grass tufts, the kart's track running onto them
  off: () => ghR(2, 4, 16, 32, 3, 'e') + ghL('M10 8V32', 'w', 1.6, .7).replace('/>', ' stroke-dasharray="3 3"/>') + ghR(18, 4, 20, 32, 3, 'g', .45) +
    ghL('M22 30l2-6 2 6M30 22l2-6 2 6M24 14l2-6 2 6', 'g', 2.2) + ghL('M10 34C12 24 18 18 30 12', 'k', 2, .55).replace('/>', ' stroke-dasharray="2 3"/>'),
  // a bump: the rail's stripes and a star burst
  wall: () => ghR(4, 6, 8, 28, 2, 'r') + ghR(4, 12, 8, 5, 0, 'w') + ghR(4, 23, 8, 5, 0, 'w') +
    ghP('M24 9l2.6 6.4 6.8-1.4-4.4 5.4 4.4 5.4-6.8-1.4L24 31l-2.6-6.4-6.8 1.4 4.4-5.4-4.4-5.4 6.8 1.4z', 'y') + ghC(24, 20, 3.4, 'o'),
  // a spin: a swirl round a dizzy dot
  spin: () => ghL('M20 20m-3 0a3 3 0 1 1 6 0a6 6 0 1 1-12 0a9 9 0 1 1 18 0a12 12 0 1 1-24 0', 'v', 2.6) + ghC(20, 20, 2.6, 'k'),
  // a drift gone wrong: the slide's arc of sparks broken off
  drift: () => ghL('M6 32C8 18 18 10 30 8', 'c', 3) + ghL('M30 8l-6 0M30 8l-2 6', 'c', 3) + ghL('M14 26l6 4M18 20l6 4', 'w', 2.6) +
    ghL('M14 26l6 4M18 20l6 4', 'r', 1.6),
  // wide in a bend: the bend's road, the kart's line on its outside and the short line on its inside
  line: () => ghL('M6 36C6 14 14 6 36 6', 'e', 12) + ghL('M10 36C10 18 18 10 36 10', 'g', 2, .9) +
    ghL('M2 36C2 10 10 2 36 2', 'b', 2.2).replace('/>', ' stroke-dasharray="3 3"/>'),
};
const rlMissSVG = (k, cls = '') => `<svg class="art${cls ? ' ' + cls : ''}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">${RL_MISS_ART[k]()}</svg>`;
// the track's road map (rlRoadMap) with where the mistakes happened: a dot in the mistake's colour for each (close ones as one)
function rlMissMap(st) {
  const T = rlTrack(st.tid), n = T.n, pts = [];
  let x = 0, y = 0, a = -Math.PI / 2, x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (let i = 0; i < n; i++) {
    a += T.cv[i] * .011;
    x += Math.cos(a); y += Math.sin(a);
    pts.push([x, y]);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const k = Math.min(80 / Math.max(1, x1 - x0), 46 / Math.max(1, y1 - y0)), ox = 50 - (x0 + x1) / 2 * k, oy = 32 - (y0 + y1) / 2 * k, seen = [];
  let dots = '';
  for (const [s, kind] of st.np.mk) {
    const [px, py] = pts[rlMod(s, n)], cx = ox + px * k, cy = oy + py * k;
    if (seen.some(q => q[2] == kind && Math.hypot(q[0] - cx, q[1] - cy) < 4)) continue;
    seen.push([cx, cy, kind]);
    dots += ghC(cx, cy, 3.6, 'w') + ghC(cx, cy, 2.6, RL_MISS_C[kind]);
  }
  return rlRoadMap(st.tid).replace('</svg>', dots + '</svg>');
}
const rlSec = v => (Math.round(v * 10) / 10).toFixed(1) + ' s';
// the end card's part (both rules' words: RALLY_W2 off shows the pictures and numbers only):
// passed: the three stars' reasons (the podium, a clean race, the clock), each lit or not; not clean: where the bumps were
// failed: the road map with the mistakes, the time each kind cost, how far ahead the podium was
function rlPlayCard(st) {
  const N = st.np, P = st.P, bits = rlRate(st), fail = P.place > 3, W = RALLY_W2;
  const loss = RL_MISS_K.map(k => [k, N.loss[k]]).filter(q => q[1] >= .2).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const badge = (on, ic, num, k) => `<li class="rl-sb${on ? ' on' : ''}">${ico(ic, 32)}${num ? `<b>${num}</b>` : ''}${W && k ? `<span>${esc(rlW(k))}</span>` : ''}</li>`;
  let h = `<div class="rl-play${fail ? ' fail' : ''}">`;
  if (!fail) h += `<ul class="rl-sbs" aria-hidden="true">${badge(bits & 1, 'trophy', '', '')}${badge(bits & 2, 'check-circle', N.bumps ? String(N.bumps) : '', 'starClean')}` +
    `${badge(bits & 4, 'timer', rlTime(N.tg * 1000), 'starTime')}</ul>`;
  if (fail || N.bumps > N.A.clean) {
    h += `<div class="rl-why"><div class="rl-wmap" role="img" aria-label="${W ? esc(rlW('gap')) : 'The race track'}">${rlMissMap(st)}</div>`;
    if (loss.length) h += `<ul class="rl-wl"${W ? '' : ' aria-hidden="true"'}>${loss.map(([k, v]) => `<li class="rl-w-${k}">${rlMissSVG(k)}<b>+${rlSec(v)}</b>` +
      `${W ? `<span>${esc(rlW('why' + k[0].toUpperCase() + k.slice(1)))}</span>` : ''}</li>`).join('')}</ul>`;
    h += '</div>';
    if (fail) h += `<p class="rl-gap"${W ? '' : ' aria-hidden="true"'}>${ico('trophy', 28)}<b>+${rlSec(rlPodGap(st))}</b>${W ? `<span>${esc(rlW('gap'))}</span>` : ''}</p>`;
  }
  return h + '</div>';
}
// in the race: a picture pops up for a mistake; the Drift button fills as the drift charges and flashes when it goes wrong
function rlPlayEv(R, k, a) {
  const box = document.getElementById('rl');
  if (!box) return;
  if (k == 'miss' && a != 'line') {
    let p = document.getElementById('rlpop');
    if (!p) { p = document.createElement('div'); p.id = 'rlpop'; p.className = 'rl-pop'; p.setAttribute('aria-hidden', 'true'); box.appendChild(p); }
    p.innerHTML = rlMissSVG(a);
    p.className = 'rl-pop on rl-w-' + a;
    clearTimeout(R.popT);
    R.popT = setTimeout(() => { p.className = 'rl-pop'; }, 900);
    if (RALLY_W2 && a == 'drift' && R.st.np.dm) rlMsg(rlW('dlong'), 1200);
  }
  const b = document.getElementById('rldr');
  if (!b) return;
  if (k == 'drift') b.dataset.lv = '0';
  else if (k == 'dlv') b.dataset.lv = String(a);
  else if (k == 'zoom') delete b.dataset.lv;
  else if (k == 'dmiss') {
    delete b.dataset.lv;
    b.classList.add('miss');
    clearTimeout(R.dmT);
    R.dmT = setTimeout(() => b.classList.remove('miss'), 700);
  }
}
// each frame: the Drift button empties when the drift ended without a zoom
function rlPlayHud(R) {
  const b = document.getElementById('rldr');
  if (b && !R.st.P.drifting && b.dataset.lv != null) delete b.dataset.lv;
}
