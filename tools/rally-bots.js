// HERO-RALLY-PLAY: Star Rally's bots, outside the test suite (like tools/hill-bots.js, hop-bots.js, bb-bots.js). Run:
//   node tools/rally-bots.js [--as 0,1,2,3] [--gv 0,1,2] [--seeds 6] [--seed0 0] [--bots gas,rand,nodrift,kid,skill] [--cups 0,1,..] [--tracks] [trackId ...]
// Races every cup race (the 30 tracks in cup order) with the simulation of src/js/63-game-race.js (and the rules of
// src/js/63d-rally-play.js when it is there: fixed 1/60 s step, deterministic per seed) and prints, per help level and grade, what
// each bot passes. A race is passed when the bot finishes on the podium (1st to 3rd; before HERO-RALLY-PLAY nothing else can fail).
// The grade picks the driving mode as the game does (Easy for Pre-K to 2nd, Pro from 3rd) and, after HERO-RALLY-PLAY, the grade's
// harder road and rivals (gv 0 Pre-K to 2nd, 1 3rd, 2 4th to 6th).
// The bots (every one presses buttons: steer is -1, 0 or 1, as the arrows give; Go and Drift are held or not):
//   gas      holds Go (Pro) and never steers (in Easy: no input at all, the car drives by itself)
//   rand     random arrows: left, none or right for 0.2-0.8 s each (Go held in Pro), Drift pressed now and then once it is open
//   nodrift  the skilled driver without the Drift button (and in Pro without a held-turn drift)
//   kid      a young child: looks 0.5 s ahead but sees it 0.45 s late (now and then 0.7 s), so it steers for a bend about when it is in it;
//            steers toward the middle of the road, not the racing line,
//            with taps that last at least 0.15 s; reads the bend's push 0.6-1.3 times right; sees a cone, a puddle or an animal only
//            10 segments ahead and misses one in four; goes for a pad or a star half the time; every 9 s or so a wrong arrow for 0.3 s;
//            in Pro it lets go of Go only for the tightest bends, late; drifts in a third of the bends once Drift is open and lets go
//            when it sees the bend end (late)
//   skill    the skilled driver: the racing line (the inside of a bend), round every hazard, over the pads and stars, Go off before a
//            bend too tight for its speed, Drift through the bends with a release before the bend ends
// --tracks prints a row per track; --targets prints RL_TG (63d-rally-play.js): per track, mode and grade, the skilled bot's time
// (the 70th percentile of its seeds, 3 by default, at the grade's own help level); --calib [--seeds 40] prints RL_MG: per track in cup order, the rivals' margin (by bisection, 8 steps)
// that lets the kid bot at Most help (Pre-K to 2nd) pass about p of its races, p falling from 95% (first track) to 55% (last);
// --calibgv [--gv 1,2] [--as 0,1,2,3] prints RL_GVC: per grade, help level and cup, the share added to the margins
const fs = require('fs'), path = require('path');
const files = ['63-game-race.js', '63d-rally-play.js'].map(f => path.join(__dirname, '..', 'src', 'js', f)).filter(f => fs.existsSync(f));
const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const S = { grade: 1, rally: {} }, GH = { reg() {}, bossRec: b => (b && typeof b == 'object' ? b : {}) };
const NAMES = ['rlNew', 'rlStep', 'rlTrack', 'rlMod', 'rlMvX', 'rlRng', 'RL_CUPS', 'RL_TRK', 'RL_ALL', 'RL_SEG', 'RL_VMAX', 'RL_DT', 'RL_CRUISE',
  'RL_AS', 'RL_TURN', 'RL_MG', 'RL_GVC', 'RL_MCAP', 'RL_MFLOOR', 'RL_CUPORD', 'rlTref', 'rlMargin', 'rlPushK', 'rlRate', 'rlGv', 'RL_TG', 'rlPlayOn', 'rlLossOf'];
const A = new Function('S', 'GH', 'today', 'window', 'location', src + ';return{' + NAMES.map(n => `${n}:typeof ${n}=='undefined'?null:${n}`).join(',') + '}')(S, GH, () => '2026-12-04', {}, { hostname: '', search: '' });
const AFTER = !!A.RL_AS;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const modeOf = gv => (gv ? 'pro' : 'easy');
// the cup races in order: [track, weather, cup index, tier]
const RACES = A.RL_CUPS.flatMap((c, ci) => c.races.map(([t, w]) => [t, w, ci, c.tier]));
const TMAX = 200;
function newRace(tid, as, gv, seed, o = {}) {
  const [, wx, , tier] = RACES.find(r => r[0] == tid) || [tid, null, 0, 0];
  const opt = Object.assign({ mode: modeOf(gv), seed, tier, wx, drift: true, grade: [1, 3, 5][gv] }, o);
  if (AFTER) Object.assign(opt, { as, gv });
  return A.rlNew(tid, opt);
}
// the push of a bend (outward, per unit of curve and speed squared) the way the game works it out
const pushK = st => (A.rlPushK ? A.rlPushK(st) : .35 * (st.mode == 'easy' ? .3 : 1) * (1 - .08 * st.up.grip));
const turnK = st => (A.RL_TURN && st.np ? A.RL_TURN : 1.7) * (st.P.drifting ? 1.5 : 1);
// what lies ahead: hazards' x (cones, rolling things where they will be, narrow patches), pads, pick-ups, the split
function ahead(st, from, n, see = 1) {
  const T = st.T, P = st.P, out = { bad: [], pad: null, pk: null, fork: null };
  for (let j = 1; j < 32; j++) { const s = A.rlMod(from + j, T.n); if (T.dv[s]) { const f = T.forks.find(f => A.rlMod(s - f[0], T.n) < f[1] - f[0] + 1); out.fork = [j, f ? f[2] : 1]; break; } }
  for (let j = 1; j < n; j++) {
    const s = A.rlMod(from + j, T.n);
    if (out.pad == null && T.padAt[s] != null) out.pad = [j, T.padAt[s]];
    if (out.pk == null && T.pkAt[s]) out.pk = [j, T.pk[T.pkAt[s][0]].x];
    if (T.obAt[s]) for (const i of T.obAt[s]) if (see >= 1 || ((i * 7 + 3) % 4)) out.bad.push([j, T.ob[i].x]);
    if (T.mvAt[s]) for (const i of T.mvAt[s]) out.bad.push([j, A.rlMvX(T.mv[i], st.rt + j * A.RL_SEG / Math.max(2000, P.v))]);
    if (T.sfAt[s]) for (const [a, b] of T.sfAt[s]) out.bad.push([j, b - a < 1.2 ? (a + b) / 2 : a < 0 ? Math.min(b, 0) - .3 : Math.max(a, 0) + .3]);
  }
  return out;
}
// steer a pressed-button style toward x' = want: a duty cycle at 60 steps a second (taps), so a held button and taps both happen
function press(m, want, lag = 0) {
  m.acc = (m.acc || 0) + Math.max(-1, Math.min(1, want));
  const s = Math.max(-1, Math.min(1, Math.round(m.acc)));
  m.acc -= s;
  if (lag) {
    // a slow child holds a press at least lag seconds
    if (m.hold > 0 && m.last != null) { m.hold -= A.RL_DT; m.acc = 0; return m.last; }
    if (s != m.last) { m.hold = lag; m.last = s; }
  }
  return s;
}
// the skilled driver (and nodrift): the racing line, hazards, pads, Go and Drift
function skilledBot(st, m, drift) {
  const P = st.P, T = st.T, seg = A.rlMod(Math.floor(P.d / A.RL_SEG), T.n), sp = P.v / A.RL_VMAX, cur = T.cv[seg];
  const pk = pushK(st), look = Math.max(10, Math.round(P.v * .9 / A.RL_SEG)), v = Math.max(1500, P.v), frac = P.d / A.RL_SEG - Math.floor(P.d / A.RL_SEG);
  // the racing line: the inside of the bend ahead (weighted to the next 0.9 s)
  let cs = 0, cw = 0, rw = T.rw[seg];
  for (let j = 0; j < look; j++) { const w = 1 - j / look; cs += T.cv[A.rlMod(seg + j, T.n)] * w; cw += w; }
  for (let j = 0; j < 14; j++) rw = Math.min(rw, T.rw[A.rlMod(seg + j, T.n)]);
  const cbar = cs / cw;
  let pref = Math.sign(cbar) * Math.min(1, Math.abs(cbar) / 2.5) * (rw - .3);
  const a = ahead(st, seg, 30);
  // a pad or a star only when the bends in the next 2.5 s can be held at the boost's speed
  let hot = 0;
  for (let j = 0; j < Math.min(150, 2.5 * 1.18 * A.RL_VMAX / A.RL_SEG); j++) hot = Math.max(hot, Math.abs(T.cv[A.rlMod(seg + j, T.n)]));
  const boostOk = st.mode == 'pro' || pk * hot * 1.18 < .85 * turnK(st);
  if (boostOk && a.pad && a.pad[0] < 22) pref = a.pad[1];
  else if (boostOk && a.pk && a.pk[0] < 22) pref = a.pk[1];
  // a split ahead or under it: its side (the faster one), never across the divider
  const fk = a.fork && a.fork[0] < 22 ? a.fork[1] : 0, side = T.dv[seg] ? Math.sign(P.x) || 1 : fk;
  let lo = -(rw - .22), hi = rw - .22;
  if (side) { const fr = T.rw[A.rlMod(seg + (T.dv[seg] ? 0 : a.fork[0]), T.n)] - .22; if (side > 0) { lo = .36; hi = Math.max(.5, fr); } else { lo = -Math.max(.5, fr); hi = -.36; } if (!a.pad || a.pad[0] > 22) pref = side * .62; }
  // what is ahead in the next 1.5 s, where it will be when the kart gets there: a plan through it (the lane at each point ahead)
  const box = (A.RL_AS && st.np ? st.np.A.box : 1), wp = [], at = tau => { let w = wp.find(q => Math.abs(q.tau - tau) < .012); if (!w) wp.push(w = { tau, hz: [], cv: 0 }); return w; };
  for (const t of [.3, .7, 1.1, 1.5, 2]) at(t);
  for (let j = 0; j < 130; j++) {
    const s = A.rlMod(seg + j, T.n), tau = ((j + .5 - frac) * A.RL_SEG) / v;
    if (tau > 2) break;
    if (tau < .004) continue;
    if (T.obAt[s]) for (const i of T.obAt[s]) at(tau).hz.push([T.ob[i].x - (.15 + T.ob[i].w) * box - .06, T.ob[i].x + (.15 + T.ob[i].w) * box + .06, 1000]);
    if (T.mvAt[s]) for (const i of T.mvAt[s]) { const mv = T.mv[i], xs = [-.15, 0, .15].map(dt => A.rlMvX(mv, st.rt + tau + dt)), r = (.15 + mv.w) * box + .04; at(tau).hz.push([Math.min(...xs) - r, Math.max(...xs) + r, 1000]); }
    if (T.sfAt[s]) for (const [x0, x1, k] of T.sfAt[s]) at(tau).hz.push([x0 - .12, x1 + .12, k == 's' ? 25 : 60]);
    if (!boostOk && T.padAt[s] != null) at(tau).hz.push([T.padAt[s] - .34, T.padAt[s] + .34, 80]);
    if (!boostOk && T.pkAt[s]) for (const i of T.pkAt[s]) if (T.pk[i].k == 'star') at(tau).hz.push([T.pk[i].x - .34, T.pk[i].x + .34, 80]);
  }
  wp.sort((p, q) => p.tau - q.tau);
  wp.forEach((w, k) => (w.t0 = k ? wp[k - 1].tau : 0));
  for (const w of wp) {
    { const j1 = Math.max(0, Math.round(w.t0 * v / A.RL_SEG)), j2 = Math.max(j1 + 1, Math.round(w.tau * v / A.RL_SEG)); let cs = 0; for (let j = j1; j < j2; j++) cs += T.cv[A.rlMod(seg + j, T.n)]; w.cv = cs / (j2 - j1); }
    for (const car of st.cars) { const dd = car.d + car.v * w.tau - (P.d + P.v * w.tau); if (dd > -A.RL_SEG * .9 && dd < A.RL_SEG * 1.6) w.hz.push([car.x - .42, car.x + .42, 300]); }
  }
  const G = [];
  for (let x = lo; x <= hi + 1e-6; x += .04) G.push(x);
  const tk = turnK(st) * Math.max(.35, sp) * .9;
  let prev = G.map(x => (Math.abs(x - P.x) < .03 ? 0 : 1e6)), t0 = 0;
  if (prev.every(c => c >= 1e6)) prev = G.map(x => Math.abs(x - P.x) * 50);
  const back = [];
  for (const w of wp) {
    const dt = w.tau - t0, pu = pk * w.cv * sp * sp, cost = G.map(x => { let c = Math.abs(x - pref) * dt * 3; for (const [a0, a1, k] of w.hz) if (x > a0 && x < a1) c += k; return c; }), bk = [];
    const vlo = -tk - pu, vhi = tk - pu, g0 = G[0], gs = G.length > 1 ? G[1] - G[0] : 1; // the steering that is left after the bend's push
    const nx = G.map((x, gi) => {
      let bc = 1e9, bi = 0;
      // reachable lanes first (x0 with vlo < (x - x0) / dt < vhi), then any lane at a cost for the steering it does not have
      const j0 = Math.max(0, Math.ceil((x - vhi * dt - g0) / gs)), j1 = Math.min(G.length - 1, Math.floor((x - vlo * dt - g0) / gs));
      for (let gj = j0; gj <= j1; gj++) if (prev[gj] < bc) { bc = prev[gj]; bi = gj; }
      if (bc >= 1e5) for (let gj = 0; gj < G.length; gj++) { const c = prev[gj] + 5000 * Math.abs(x - G[gj]); if (c < bc) { bc = c; bi = gj; } }
      bk[gi] = bi;
      return bc + cost[gi];
    });
    back.push(bk);
    prev = nx;
    t0 = w.tau;
  }
  if (process.env.RBDBG) m.cost = prev.map((c, i) => G[i].toFixed(2) + "=" + Math.round(c)).join(" ") + " sp" + sp.toFixed(2) + " pk" + pk.toFixed(2) + " tk" + tk.toFixed(2) + " cv" + wp.map(w => w.cv).join(",");
  const pmin = Math.min(...prev);
  let gi = prev.indexOf(pmin);
  const path = [];
  for (let k = back.length - 1; k >= 0; k--) { path[k] = G[gi]; gi = back[k][gi]; }
  // aim at the lane planned for the first hazard ahead (or the first point): as fast as needed to be there in time
  let wi = wp.findIndex(w => w.tau >= .05);
  if (wi < 0) wi = 0;
  const tx = path[wi], tau1 = wp[wi].tau, bad = wp.filter(w => w.tau < .6 && w.hz.some(h => h[2] >= 1000));
  if (process.env.RBDBG) m.dbg = [tx, tau1, pref, boostOk, wp.map(w => w.tau.toFixed(2) + ":" + w.hz.map(h => h.map(q => +q.toFixed(2)).join("/")).join(";")).join(" ")];
  // Go: off when a bend ahead needs more steering than there is at this speed
  let go = !(pmin >= 500 && sp > .5); // no way round what is ahead at this speed: slow down
  for (let j = 2; j < look + 8 && go; j++) {
    const c = Math.abs(T.cv[A.rlMod(seg + j, T.n)]);
    if (pk * c * sp / turnK(st) > .8 && !P.drifting) { go = false; break; }
  }
  // Drift: in a bend of 2 or more at speed, while the bend lasts a while longer; let go before it ends
  let dr = false;
  if (drift && st.drift) {
    let left = 0;
    for (let j = 0; j < 40; j++) { if (Math.abs(T.cv[A.rlMod(seg + j, T.n)]) >= 1.5 && Math.sign(T.cv[A.rlMod(seg + j, T.n)]) == Math.sign(cur)) left++; else break; }
    const room = P.drifting ? left > Math.max(3, P.v * .25 / A.RL_SEG) : left > P.v * .9 / A.RL_SEG;
    let slick = false;
    for (let j = 0; j < 30 && !slick; j++) { const q = T.sfAt[A.rlMod(seg + j, T.n)]; if (q) slick = q.some(([x0, x1, k]) => k != 's' && P.x > x0 - .4 && P.x < x1 + .4); }
    dr = (P.drifting ? Math.abs(cur) >= 1 : Math.abs(cur) >= 2 && sp > .6 && !bad.length && !m.cool) && room && P.spin <= 0 && !slick;
    if (P.drifting && A.RL_AS && P.dsp > 1.6) dr = false;
    if (!dr && P.drifting) m.cool = 20; // after a drift, a moment before the next
    if (m.cool > 0) m.cool--;
  }
  const want = ((tx - P.x) / Math.max(.06, tau1) + pk * cur * sp * sp) / (turnK(st) * Math.max(.3, sp));
  return { steer: press(m, want), go: st.mode == 'pro' ? go : false, drift: dr };
}
let LASTM = null;
const bots = {
  gas: () => st => ({ steer: 0, go: true }),
  rand: seed => { const r = rng(seed), m = { t: 0, s: 0, d: false }; return st => { m.t -= A.RL_DT; if (m.t <= 0) { m.s = [-1, 0, 1][Math.floor(r() * 3)]; m.d = r() < .2; m.t = .2 + r() * .6; } return { steer: m.s, go: true, drift: m.d }; }; },
  nodrift: () => { const m = {}; return st => skilledBot(st, m, false); },
  skill: () => { const m = {}; LASTM = m; return st => skilledBot(st, m, true); },
  kid: seed => {
    const r = rng(seed), hist = [], m = {};
    let lagN = 27, lagT = 0, gain = 1, gainT = 0, wrong = 0, padOk = r() < .5, padK = -1, drOn = false, drK = -1;
    return st => {
      const P = st.P, T = st.T, seg = A.rlMod(Math.floor(P.d / A.RL_SEG), T.n);
      hist.push({ seg, x: P.x, v: P.v, rt: st.rt });
      if (hist.length > 60) hist.shift();
      lagT -= A.RL_DT;
      if (lagT <= 0) { lagN = r() < .15 ? 42 : 27; lagT = 1 + r() * 2; }
      gainT -= A.RL_DT;
      if (gainT <= 0) { gain = .6 + r() * .7; gainT = 1.5 + r() * 1.5; }
      // it looks a little ahead (0.5 s) at what the road does, but sees it lagN steps late: it steers for about where it is, late
      const h = hist[Math.max(0, hist.length - 1 - lagN)], sp = h.v / A.RL_VMAX, rw = T.rw[h.seg], pk = pushK(st);
      const cur = T.cv[A.rlMod(h.seg + Math.round(h.v * .5 / A.RL_SEG), T.n)];
      // what it sees from where the car was: the middle of the road, a pad or a star now and then, hazards close by (not all)
      let tx = 0;
      const a = ahead(st, h.seg, 12, 0);
      const pi = a.pad ? A.rlMod(h.seg + a.pad[0], T.n) : -1;
      if (pi != padK) { padK = pi; padOk = r() < .5; }
      if (a.pad && padOk) tx = a.pad[1];
      else if (a.pk && padOk) tx = a.pk[1];
      // a split: it picks a side when it sees it (the faster side half the time) and keeps to it
      const fi = a.fork ? T.forks.findIndex(f => A.rlMod(h.seg + a.fork[0] - f[0], T.n) < f[1] - f[0] + 1) : -1;
      if (fi >= 0 && m.fi != fi) { m.fi = fi; m.fside = r() < .5 ? a.fork[1] : -a.fork[1]; }
      const side = T.dv[h.seg] || a.fork ? m.fside || 1 : 0;
      if (side) tx = side * .55;
      // the hazards it sees, and a kart close ahead that it is catching (it steers round those too, when it sees them)
      const bad = a.bad.map(b => b[1]).concat(st.cars.filter(c => c.d > P.d && c.d - P.d < A.RL_SEG * 8 && c.v < P.v).map(c => c.x));
      if (bad.some(b => Math.abs(b - tx) < .4)) {
        const c = (side ? [.4, .65, .95].map(v => v * side) : [-.6, 0, .6].map(v => v * rw)).filter(v => bad.every(q => Math.abs(q - v) > .38));
        if (c.length) tx = c.reduce((b, v) => (Math.abs(v - h.x) < Math.abs(b - h.x) ? v : b));
      }
      let want = ((tx - h.x) * 2.2 + gain * pk * cur * sp * sp) / (turnK(st) * Math.max(.3, sp));
      if (Math.abs(want) < .25) want = 0;
      if (wrong > 0) { wrong -= A.RL_DT; want = -Math.sign(want || 1); } else if (r() < A.RL_DT / 9) wrong = .3;
      // Pro: lets go of Go late, only for the tightest bends; Drift in a third of the bends, let go late when the bend ends
      const go = !(Math.abs(cur) >= 5 && sp > .8);
      let dr = false;
      if (st.drift) {
        const bk = Math.abs(cur) >= 2 ? Math.floor(h.seg / 40) : -1;
        if (bk >= 0 && bk != drK) { drK = bk; drOn = r() < .33; }
        dr = drOn && Math.abs(cur) >= 1;
      }
      return { steer: press(m, want, .15), go: st.mode == 'pro' ? go : false, drift: dr };
    };
  },
};
function race(tid, as, gv, kind, seed, o) {
  const st = newRace(tid, as, gv, seed, o), bot = bots[kind](seed * 31 + 7);
  let n = 0;
  while (!st.done && !st.fail && n < TMAX * 60) { A.rlStep(st, bot(st)); st.ev.length = 0; n++; }
  return st;
}
const pass = st => !!st.done && !st.fail && st.P.place <= 3;
module.exports = { A, bots, race, pass, RACES, newRace, AFTER, lastDbg: () => LASTM && [LASTM.dbg, LASTM.cost] };
if (require.main === module) {
  const arg = process.argv.slice(2), opt = k => { const i = arg.indexOf('--' + k); return i >= 0 ? arg[i + 1] : null; };
  const levels = AFTER ? (opt('as') || '0,1,2,3').split(',').map(Number) : [null], gvs = (opt('gv') || '0,1,2').split(',').map(Number), NS = +(opt('seeds') || 6), S0 = +(opt('seed0') || 0);
  const kinds = (opt('bots') || 'gas,rand,nodrift,kid,skill').split(','), cups = opt('cups') ? opt('cups').split(',').map(Number) : null;
  const only = arg.filter((a, k) => !a.startsWith('--') && !arg[k - 1].startsWith('--')), rows = arg.includes('--tracks');
  const list = RACES.filter(([t, , ci]) => (!only.length || only.includes(t)) && (!cups || cups.includes(ci)));
  if (arg.includes('--targets')) {
    const out = {};
    // per track: Easy gv 0-2, Pro gv 0-2; the skilled bot's median time of three seeds at the grade's own help level (the level the
    // game starts a child of that grade on: Most help for Pre-K to 2nd, Little for 3rd, No help for 4th to 6th), in tenths
    for (const [tid] of list) {
      out[tid] = [];
      for (const mode of ['easy', 'pro']) for (const gv of [0, 1, 2]) {
        const ts = [...Array(+(opt('seeds') || 3)).keys()].map(s => { const st = race(tid, [3, 1, 0][gv], gv, 'skill', s + 1, { mode }); return st.done ? st.P.time : 999; }).sort((a, b) => a - b);
        out[tid].push(Math.round(ts[Math.floor(ts.length * .7)] * 10) / 10); // a little slower than the median: the 4th of 5
      }
      process.stderr.write(tid + ' ' + out[tid].join(',') + '\n');
    }
    console.log(JSON.stringify(out));
    process.exit(0);
  }
  if (arg.includes('--calibgv')) {
    // RL_GVC (63d-rally-play.js): per grade, help level and cup, a share added to the cup's margins: a bisection per cup on seeds
    // 2001 on (the tables use seeds 1 on) so the kid bot passes p of the cup's races. Most help (as 3) of 3rd and 4th-6th: p falls
    // from 93% (3rd) or 88% (4th-6th) on the first cup by 48 or 50 points to the last. Other levels: the first and last cups keep
    // no share and p falls in a straight line between their rates. A cup that cannot get that hard (its rivals at RL_MFLOOR, the
    // most they may be) sets the floor of p for the cups before it, so no cup is easier than the one before
    const N = +(opt('seeds') || 24), out = {};
    const cupRate = (gv, as, ci) => { let k = 0; const tr = RACES.filter(r => r[2] == ci).map(r => r[0]); for (const t of tr) for (let s = 1; s <= N; s++) k += pass(race(t, as, gv, 'kid', 2000 + s)); return k / (N * tr.length); };
    for (const gv of gvs) for (const as of levels) {
      if (gv == 0 && as == 3) continue;
      const C = A.RL_GVC[gv][as];
      const rmin = [];
      for (let ci = 0; ci < 10; ci++) { const c0 = C[ci]; C[ci] = -.3; rmin[ci] = cupRate(gv, as, ci); C[ci] = c0; }
      let p0, p9, cups = [...Array(10).keys()];
      if (as == 3) { p0 = gv == 1 ? .93 : .88; p9 = p0 - (gv == 1 ? .48 : .5); }
      else { p0 = cupRate(gv, as, 0); p9 = Math.min(p0, cupRate(gv, as, 9)); cups = cups.slice(1, 9); }
      for (const ci of cups) {
        const p = Math.max(p0 - (p0 - p9) * ci / 9, Math.max(...rmin.slice(ci + 1)) + .03);
        let lo = -.15, hi = .15, rate = 0;
        for (let it = 0; it < 6; it++) {
          const mid = (lo + hi) / 2;
          C[ci] = mid;
          rate = cupRate(gv, as, ci);
          if (rate < p) lo = mid; else hi = mid;
        }
        C[ci] = Math.round(hi * 1000) / 1000;
        process.stderr.write(`gv${gv} as${as} cup ${ci} p${p.toFixed(2)} (hardest ${rmin[ci].toFixed(2)}) shift ${C[ci].toFixed(3)} rate ${rate.toFixed(2)}\n`);
      }
      out[gv + ',' + as] = C.slice();
    }
    console.log(JSON.stringify(out));
    process.exit(0);
  }
  if (arg.includes('--calib')) {
    // RL_MG (63d-rally-play.js): per track in cup order, the rivals' margin over the skilled time that lets the young child (Most help,
    // Pre-K to 2nd) pass about p of its races, p falling from 95% on the first track to 55% on the last: a bisection on the margin
    // with a fixed set of races (seeds 1001 on; the tables use seeds 1 on), less Most help's own share (RL_AS m)
    const N = +(opt('seeds') || 40), out = [];
    list.forEach(([tid]) => {
      const i = A.RL_CUPORD.indexOf(tid), p = .95 - .4 * i / Math.max(1, A.RL_CUPORD.length - 1);
      let lo = -.15, hi = .45, rate = 0;
      for (let it = 0; it < 8; it++) {
        const mid = (lo + hi) / 2;
        A.RL_MG[i] = mid - A.RL_AS[3].m;
        let k = 0;
        for (let s = 1; s <= N; s++) k += pass(race(tid, 3, 0, 'kid', 1000 + s));
        rate = k / N;
        if (rate < p) lo = mid; else hi = mid;
      }
      out[i] = Math.round((hi - A.RL_AS[3].m) * 1000) / 1000;
      A.RL_MG[i] = out[i];
      process.stderr.write(tid + ' p' + p.toFixed(2) + ' m' + hi.toFixed(3) + ' rate' + rate.toFixed(2) + '\n');
    });
    console.log(JSON.stringify(out));
    process.exit(0);
  }
  for (const gv of gvs) for (const as of levels) {
    console.log(`\n== ${['Pre-K to 2nd (Easy)', '3rd (Pro)', '4th to 6th (Pro)'][gv]}${as == null ? '' : ', ' + ['No help', 'Little help', 'Some help', 'Most help'][as]}: share of races on the podium (top 3), by cup; wins in ()`);
    const tot = {};
    const byCup = {};
    for (const [tid, , ci] of list) {
      const cells = [];
      for (const k of kinds) {
        let p = 0, w = 0, lost = 0;
        for (let s = S0 + 1; s <= S0 + NS; s++) {
          const st = race(tid, as, gv, k, s);
          p += pass(st); w += st.done && st.P.place == 1;
          if (k == 'skill' && A.rlRate && pass(st)) lost += A.rlRate(st) == 7 ? 1 : 0;
        }
        const c = (byCup[k] = byCup[k] || {}), cc = (c[ci] = c[ci] || [0, 0, 0]);
        cc[0] += p; cc[1] += w; cc[2] += NS;
        (tot[k] = tot[k] || [0, 0, 0, 0]);
        tot[k][0] += p; tot[k][1] += w; tot[k][2] += NS; tot[k][3] += lost;
        cells.push(k + ' ' + p + '/' + NS + (k == 'skill' && A.rlRate ? ' 3*' + lost : ''));
      }
      if (rows) console.log(tid.padEnd(12) + ' cup ' + ci + ' | ' + cells.join(' | '));
    }
    for (const k of kinds) {
      const c = byCup[k];
      console.log(k.padEnd(8) + ' ' + Object.keys(c).map(ci => String(Math.round(c[ci][0] / c[ci][2] * 100)).padStart(3) + '%(' + Math.round(c[ci][1] / c[ci][2] * 100) + ')').join(' ') +
        '  all ' + Math.round(tot[k][0] / tot[k][2] * 100) + '%' + (k == 'skill' && A.rlRate ? ', 3 stars ' + tot[k][3] + '/' + tot[k][2] : ''));
    }
  }
}
