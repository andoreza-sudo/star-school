/* ---------- Sky Hop, HERO-HOP-PLAY (owner decision 2026-12-01: "All you do is hop with the egg... Where's the gameplay? Why do I want
   to come back and play this again?"): the rules that need skill, a way to fail, the why in pictures, stars by skill, longer courses ----------
   In the hopart part (tools/build.py), loaded with the Game Room beside 67-game-skyhop.js (games2 is near its 400 KB warning). The
   simulation in 67-game-skyhop.js calls these behind typeof, so without the part the course plays by the old rules.
   The rules (owner's plan, 2026-12-01: timing platforms, hold to hop higher, gems, a gentle chaser):
   - Hold to hop higher (67-game-skyhop.js, HOP_P.J0, HOLD, GH): a tap is a small hop (about 0.8 tiles high, 2 tiles long), holding
     is a big one (up to about 2.5 high, 4.2 long; holding longer adds nothing). Reading the gap and choosing the hop is the skill.
   - Timing platforms, one new kind a world, each first met gently: bouncy clouds (Windy Peaks: a press as you land bounces you high),
     kite clouds that move (Starry Night; with Some or Most help the pet still waits at the edge for them), blinking clouds (Rainbow
     Bridge: there, then gone, on a beat; they flicker before they go), clouds that crumble (Sunset Isles). Later worlds mix them.
   - Gems: the course's three hidden things are gems now (the same three places in the save, S.hop.stars), on the riskier hops: high
     over a wide gap (a full hop from the right spot), down on a ledge in a gap (drop, then a big hop out), up a second hop.
   - Balloons and the fog: a fall costs a balloon (it carries the pet back to the last little flag); with none left a fall ends the
     run. A sleepy fog rolls in from behind at a little under the pet's pace, so a fall costs time and dawdling lets it catch up; it
     ends the run when it reaches the pet. How many balloons, how fast the fog and how far behind it may lag depend on the help level
     (HOP_AS) and the world. Today's twist and the sky race keep their own rules (no fog, no balloons, the old helper balloon).
   - The why, mostly in pictures: a balloon floats up from the pet and its slot on the run bar empties; the fog's marker on the run
     bar pulses when it is near; the fail card shows the cause (the pet falling past empty balloon strings, or the fog over the pet).
   - Stars by skill (S.hop.sk): 1 the flag, 2 all three gems (found over the runs that reached the flag), 3 the target time (the
     skilled bot's time plus a little, HOP_TG, per length). Kept for good. A failed run keeps nothing but the stars already won.
   - Longer and harder by world and grade (hopPlanOf): each course keeps its own plan and gets seeded phrases of its world's pool added
     before the flag, so the courses grow world by world (Cloud Meadow as before, up to about 500 tiles at Star Castle); 3rd grade
     +20%, 4th to 6th +35% (variant 1 and 2), the same course every time for a course and grade. Bests and ghosts per variant.
   - Help (Auto, from the grade as Hill Climb's: Most help Pre-K to 2nd, Little help 3rd, none from 4th; S.hop.asu steps it up after
     two failed runs in a row on a course and down after a clean win): more balloons, a slower fog that lags further, a little wider
     landing (the pet's feet reach HOP_AS lw tiles past a cloud's edge), a moment more to hop off an edge, and the wait at kite clouds.
     It never makes tapping all the time pass: the wide gaps need a big hop at every level (tools/hop-bots.js). */

/* ---- words: the new sentences (HOP_W2; off would show only the older words, the pictures carrying the why) ----
   Preview: ?hopwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (hopW2Preview); kept for a later set of words. */
var HOP_W2 = true; // owner approved 2026-12-03 (all 13 Sky Hop strings)
const HOP_W2T = {
  gem: 'A gem!', gems: 'All three gems!', gemsAria: 'Gems found',
  one: 'One-touch: your pet runs by itself. Tap for a small hop. Hold for a big hop.',
  fall: 'Fall off? A balloon carries you back to the last little flag. No balloons left, or the fog catches you, and the run ends. Nothing is lost.',
  hidden: 'Three gems hide on every course. Stars: reach the flag, find the 3 gems, beat the clock.',
  whyFall: 'No balloons left! Hold for a big hop over the wide gaps.',
  whyFog: 'The sleepy fog caught up. Keep hopping: every fall costs time.',
  failT: 'Oops! Try again!', bal: 'A balloon brings you back!', fog: 'The fog is coming!',
  starGems: 'Find all 3 gems for a star.', starTime: 'Beat the clock for a star.',
};
function hopW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]hopwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && hopW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) HOP_W2 = true; } catch (e) {}

/* ---- help levels (0 No help ... 3 Most help) ----
   bal: balloons (falls before a fall ends the run); fog: the fog's pace as a share of the run speed (plus HOP_WD's a world); lag: how
   far behind the pet (tiles) the fog may lag at most (it hurries to keep up); back: when a balloon brings the pet back to a flag,
   the fog is at least this far behind it (a fall costs time, not the run); lw: the landing reaches this far past a cloud's edge;
   cy: extra time to hop off an edge (s); aw: the pet waits at the edge for a kite cloud (one-touch); ed: its speed on the last tile
   before a gap (a moment more to see it and hop) */
const HOP_AS = [
  { bal: 2, fog: .84, lag: 26, back: 6, lw: 0, cy: 0, aw: 0, ed: 1 },
  { bal: 3, fog: .8, lag: 32, back: 8, lw: .15, cy: .03, aw: 0, ed: 1 },
  { bal: 4, fog: .75, lag: 40, back: 10, lw: .35, cy: .06, aw: 1, ed: 1 },
  { bal: 5, fog: .7, lag: 52, back: 12, lw: .55, cy: .1, aw: 1, ed: 1 },
];
const HOP_FOG0 = 9, HOP_FOGT = 1.6; // the fog starts this far behind the start, after this long
// per world (owner decision 2026-12-03: each world no easier than the one before, smoothed with the young-child bot of
// tools/hop-bots.js): f the fog's extra pace (a share of the run speed), b extra balloons, lw a wider landing (tiles; a narrower one
// below 0, never past the edge), g extra balloons again on the longer courses (3rd grade and up); at every help level
const HOP_WD = [
  { f: 0, b: 1, lw: 0, g: 1 }, { f: .012, b: 0, lw: 0, g: 1 }, { f: .024, b: 0, lw: 0, g: -1 }, { f: .012, b: 1, lw: 0 },
  { f: .07, b: 0, lw: -.04 }, { f: .02, b: 1, lw: 0 }, { f: .085, b: 0, lw: 0 }, { f: .058, b: 1, lw: 0 },
];
const hopAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const hopAsLevel = (r = hopPeek()) => Math.max(0, Math.min(3, hopAsBase() + hopNum(r.asu, 0, 3)));
// the length variant from the grade: 0 Pre-K to 2nd, 1 3rd (+20%), 2 4th to 6th (+35%)
const hopGvOf = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const HOP_GVX = [1, 1.2, 1.35];
// a run's rules (hopPlay gives the help level): a course run (not a twist, not a race) gets the fog, the balloons and the help's softening
function hopRules(st, o) {
  if (o.as == null) return; // (no help level given: the old rules, as the tests of the engine and the twists' callers expect)
  const as = Math.max(0, Math.min(3, o.as == null ? 3 : o.as | 0)), A = HOP_AS[as], D = HOP_WD[st.C.c.w] || HOP_WD[0];
  st.as = as;
  st.lw = Math.max(0, A.lw + D.lw);
  st.cy = A.cy;
  st.aw = A.aw;
  st.ed = A.ed;
  if (o.tw || o.boss || o.old) return;
  const C = st.C, x0 = C.cps[0].x;
  st.bal = A.bal + D.b + (C.gv > 0 ? 1 + (D.g || 0) : 0); // (a longer course for an older child: one balloon more, g more again)
  st.bal0 = st.bal;
  st.fog = { x: x0 - HOP_FOG0, v: HOP_P.RUN * (A.fog + D.f), lag: A.lag, back: A.back, far: x0 };
}
// a balloon brought the pet back to the flag at x: the fog stays back a little
function hopFogBack(st, x) {
  const F = st.fog;
  F.x = Math.min(F.x, x - F.back);
  F.far = x;
}
// one step of the fog (called by hopStep after the clock moves): it rolls on, hurries to stay within its lag of the furthest the pet
// has got, and ends the run when it reaches the pet (not while the pet is gone in a fall: it is checked again at the flag it comes
// back to). Returns true when it caught the pet.
function hopFogStep(st) {
  const F = st.fog, p = st.p;
  if (st.t > HOP_FOGT) F.x += F.v * HOP_DT;
  if (st.wait != 'fall' && st.wait != 'back') F.far = Math.max(F.far, p.x);
  F.x = Math.max(F.x, F.far - F.lag);
  if (st.wait != 'fall' && st.wait != 'back' && st.wait != 'lift' && p.x - F.x < .3) {
    st.fail = 'fog';
    st.ev.push(['fail', 'fog']);
    return true;
  }
  return false;
}

/* ---- longer courses: phrases of the world's pool added before the flag (seeded by the course and the length variant) ---- */
// [world's own and earlier phrases, its harder ones]; the target length of a world's base course (tiles to the flag)
const HOP_POOL = [
  ['gap gap3 up down stones hole puff ledge row ups step gapB', 'gap3 hole ledge gapB mix'],
  ['wind gust lift dbl dblUp windGap bnc bncGap gap3 stones ledge', 'dbl dblUp bncGap windGap gapB mix'],
  ['kite kiteV kites kiteHi dbl lift bnc gap3 stones gust', 'kites kiteHi dblUp bncGap gapB'],
  ['blink blinks rbow gateLow kite dbl bnc gap3 stones lift', 'blinks kiteHi dblUp gateHi bncGap'],
  ['crumble crumbles crumbleUp crumbleRow blink kite dbl gap3 bnc', 'crumbleRow crumbleUp blinks dblUp bncGap'],
  ['circ circHi circs circWind crumble blink bnc dbl kite', 'circs circHi crumbleRow blinks bncGap dblUp'],
  ['door doorHi doorGap circ crumble blink bnc kite dbl', 'doorGap circs crumbleRow blinks dblUp kiteHi'],
  ['gate door circ crumble blink bnc kite dbl crumbleUp circWind', 'doorGap circHi crumbleRow blinks bncGap kiteHi dblUp gateHi'],
].map(([a, b]) => [a.split(' '), b.split(' ')]);
const HOP_LEN = [0, 235, 255, 275, 295, 315, 335, 355];
// a token's width in tiles (the plan's cursor moves this far)
function hopTokW(t) {
  const k = t[0], a = t.slice(1).split(',').map(Number), n = a[0] || 0;
  return 'FBQJNG'.includes(k) ? n : k == 'S' || k == 'X' || k == 'Z' ? 1 : k == 'K' ? 2 : k == 'H' ? n + a[1] : k == 'V' ? n : k == 'O' ? n + 2 * a[1] : k == 'E' ? 9 : 0;
}
const hopPlanW = toks => toks.reduce((a, t) => a + hopTokW(t), 0);
const hopExp = list => list.flatMap(t => (HOP_PH[t] ? HOP_PH[t].split(' ') : [t]));
// the course's plan for a length variant (0 base, 1 3rd grade, 2 4th to 6th): its own plan, then the world's added phrases up to the
// world's length, then (variant 1 or 2) more of them, a little harder, up to 1.2 or 1.35 times that; then the flag
function hopPlanOf(c, gv) {
  const own = c.plan.split(/\s+/), end = own.pop(), base = hopExp(own), L0 = hopPlanW(base) + 9, P = HOP_POOL[c.w];
  const want = Math.max(L0, HOP_LEN[c.w] + (c.i % 6) * 4), add = [];
  let h = hopHash('hop+' + c.id), len = L0;
  const pick = (pool) => { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = (h + 0x9E3779B9) >>> 0; return pool[h % pool.length]; };
  while (len < want - 4) { const q = pick(c.i % 6 > 2 && (h & 3) == 0 ? P[1] : P[0]); add.push(q); len += hopPlanW(hopExp([q])); }
  gv = Math.max(0, Math.min(2, gv | 0));
  if (gv) {
    h = hopHash('hop+' + c.id + '~' + gv);
    const w2 = len * HOP_GVX[gv];
    while (len < w2 - 4) { const q = pick((h & 1) ? P[1] : P[0]); add.push(q); len += hopPlanW(hopExp([q])); }
  }
  return own.concat(add, [end]).join(' ');
}

/* ---- stars by skill, targets and the save ---- */
// the target time of a course (s) for each length variant [base, 3rd grade, 4th to 6th]: the skilled bot's time with all three gems
// (tools/hop-bots.js --targets, the slower of No help and Most help) plus 1 s and 3%; a course not in the table: its length at the
// run speed plus 4 s
const HOP_TG = {
  m1: [45, 53.5, 61.5], m2: [48, 57, 66], m3: [46.5, 55.5, 61.5], m4: [45, 55.5, 61], m5: [52, 61.5, 70.5], m6: [56, 68.5, 76.5],
  p1: [52.5, 62.5, 73.5], p2: [50.5, 62.5, 71.5], p3: [51.5, 63.5, 71], p4: [57, 70.5, 77], p5: [56.5, 70, 76.5], p6: [57.5, 71, 76.5],
  n1: [54, 65.5, 72], n2: [57.5, 69, 77], n3: [56, 66.5, 78], n4: [59, 70.5, 80], n5: [62.5, 75.5, 84.5], n6: [60.5, 73, 82],
  r1: [57.5, 71, 78], r2: [63, 74.5, 83.5], r3: [67, 81, 90], r4: [67.5, 80, 90.5], r5: [64.5, 78, 86.5], r6: [68, 84, 91.5],
  q1: [63, 75, 86.5], q2: [64, 77.5, 86.5], q3: [65.5, 78, 92.5], q4: [67.5, 83, 93.5], q5: [67.5, 81.5, 89.5], q6: [69.5, 85.5, 93],
  t1: [68, 82.5, 90.5], t2: [68.5, 83.5, 94], t3: [76, 90.5, 103], t4: [70.5, 84.5, 95], t5: [75.5, 92, 101], t6: [76, 89, 100],
  a1: [69.5, 83.5, 94.5], a2: [72.5, 87.5, 99], a3: [74, 90.5, 99.5], a4: [75.5, 92, 102.5], a5: [75.5, 95.5, 106], a6: [73.5, 90.5, 100.5],
  c1: [73, 87.5, 98.5], c2: [76.5, 91, 104.5], c3: [76.5, 93, 102], c4: [77, 91.5, 104.5], c5: [79.5, 95, 105.5], c6: [81.5, 104.5, 110.5],
};
function hopTarget(id, gv) {
  const t = HOP_TG[id];
  if (t && t[gv | 0]) return t[gv | 0];
  const C = hopBuild(id, gv | 0);
  return Math.ceil((C.goal.x - C.cps[0].x) / HOP_P.RUN + 4 + C.movers.length * 1.2);
}
// HERO-HOP-PLAY: the medals' gold time follows the course's length now (two seconds over the target)
const hopGoldOf = (c, gv) => Math.ceil(hopTarget(c.id, gv) + 2);
// the stars a run earned (bits: 1 the flag, 2 the three gems in this run, 4 the target time)
const hopRate = (st, id, gv) => (st.done && !st.fail ? 1 | (st.stars == 7 ? 2 : 0) | (st.t <= hopTarget(id, gv) ? 4 : 0) : 0);
const hopRateN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);
// the key of a course's best and ghost for a variant
const hopVk = (id, gv) => (gv ? id + '~' + gv : id);
// HERO-HOP-PLAY (owner decision 2026-12-01): the save's new fields, read once into shape (hopS calls this):
//   sk {course: stars won, bits 1 flag, 2 gems, 4 time}; os: the stars the save had before (a key: what stars opened stays open);
//   bv {course[~variant]: best ms}; asu: Auto's step up (0-3); asf {c, n}: failed runs in a row on a course; rv 2: converted
// An older save: every finished course keeps its flag star, the gems star where all three of its hidden stars were found, the time
// star where it had gold; its ghosts and best times were for the old courses, so they go (the courses changed), its finished
// courses stay finished (r.best) and stay open.
function hopS2(r) {
  if (r.rv !== 2) {
    let os = 0;
    const sk = {}, st0 = hopObj(r.stars), md = hopObj(r.medal);
    for (const c of HOP_COURSES) {
      const s = hopNum(st0[c.id], 0, 7);
      os += hopBits(s);
      const b = (r.best[c.id] ? 1 : 0) | (s == 7 ? 2 : 0) | (hopNum(md[c.id], 0, 3) == 3 ? 4 : 0);
      if (b) sk[c.id] = b;
    }
    r.sk = sk;
    r.os = Math.max(0, os - hopSkAll(r)); // the stars the old save had beyond what its courses now hold (totals never drop)
    r.ghost = {};
    r.bv = {};
    r.rv = 2;
  }
  const sk = hopObj(r.sk), bv = hopObj(r.bv);
  r.sk = {};
  for (const c of HOP_COURSES) { const v = hopNum(sk[c.id], 0, 7); if (v) r.sk[c.id] = v; }
  r.bv = {};
  for (const k in bv) { const id = k.split('~')[0], g = k.split('~')[1]; if (HOP_BY[id] && (g == null || g == '1' || g == '2') && hopNum(bv[k], 0, 36e5) > 0) r.bv[k] = hopNum(bv[k], 0, 36e5); }
  if (hopNum(r.os, 0, HOP_COURSES.length * 3)) r.os = hopNum(r.os, 0, HOP_COURSES.length * 3); else delete r.os;
  if (hopNum(r.asu, 0, 3)) r.asu = hopNum(r.asu, 0, 3); else delete r.asu;
  const f = hopObj(r.asf);
  if (HOP_BY[f.c] && hopNum(f.n, 1, 9) > 0) r.asf = { c: f.c, n: hopNum(f.n, 1, 9) }; else delete r.asf;
  return r;
}
const hopSkAll = r => HOP_COURSES.reduce((a, c) => a + hopBits(hopNum(hopObj(r.sk)[c.id], 0, 7)), 0);
// Auto after a course run: two failed runs in a row on a course step the help up; a clean win (no fall) steps it back down
function hopAsNote(r, st, won) {
  let u = hopNum(r.asu, 0, 3);
  if (!won) {
    const n = r.asf && r.asf.c == st.id ? r.asf.n + 1 : 1;
    if (n >= 2) { u++; delete r.asf; } else r.asf = { c: st.id, n };
  } else { delete r.asf; if (!st.falls) u--; }
  u = Math.max(0, Math.min(3, u));
  if (u) r.asu = u; else delete r.asu;
}

/* ---- pictures (SVG in the --a-* roles, made once into canvases by hopSprite; no words) ---- */
const HOP_PIC = {
  // a gem: a cut stone with its facets, a shine (40 x 40)
  gem: (h = 'c') => ghShad(20, 37, 10, 2) + ghP('M8 15L14 6H26L32 15L20 34Z', h + '2') + ghP('M9 15L14.5 7H25.5L31 15L20 32Z', h) +
    ghP('M9 15H31L20 32Z', h + '2', .5) + ghP('M14.5 7L17 15H23L25.5 7Z', h + '1') + ghP('M17 15L20 31L23 15Z', 'w', .35) + ghE(15, 10, 2.6, 1.3, 'w', .8, -30),
  // the balloon of the run bar (24 x 32)
  bal: (h = 'r') => ghL('M12 22Q9 27 12 31', 'k2', 1.2, .6) + ghP('M10 21L14 21L12 24Z', h + '2') + ghE(12.6, 12, 9, 10.4, h + '2') + ghE(12, 11.4, 8.4, 9.8, h) + ghE(8.6, 7.4, 2.4, 3.4, 'w', .6, -25),
  // an empty balloon slot: just the string
  nobal: () => ghL('M12 6Q8 14 12 22Q15 27 12 31', 'e1', 1.6, .8),
  // the sleepy fog's little face (the run bar's marker, 40 x 32)
  fog: () => hopPuffs([[12, 20, 9], [24, 18, 11], [33, 22, 7]], 'v1') + hopPuffs([[12, 18, 8], [24, 16, 10], [32, 20, 6]], 'w2') +
    ghL('M16 17Q18.5 19.5 21 17M26 17Q28.5 19.5 31 17', 'v3', 1.6) + ghE(23.5, 22.5, 2, 1.2, 'v2', .8),
  // the flag of the run bar (20 x 32)
  flag: () => ghR(3, 3, 2.4, 27, 1, 'e2') + ghP('M5 4H18L15 9L18 14H5Z', 'k2') + ghP('M5 4H11V9H5ZM11 9H18L15 9ZM5 9V14H11V9Z', 'w') + ghBall(4.2, 3, 2.2, 'y'),
  // the fail card: the pet's cloud edge, the pet falling past it, the balloons' empty strings (120 x 100)
  failFall: () => ghR(0, 30, 52, 16, 6, 'w2') + ghR(0, 26, 50, 14, 6, 'w') + hopPuffs([[10, 42, 8], [26, 44, 9], [42, 42, 7]], 'w3') +
    ghL('M70 14Q66 30 70 46M84 10Q80 28 84 44M98 14Q94 30 98 46', 'e1', 1.8, .9) + ghC(76, 72, 13, 'y2') + ghC(75, 71, 12, 'y') +
    ghC(71, 68, 1.8, 'k') + ghC(80, 68, 1.8, 'k') + ghE(75.5, 75, 3, 2.4, 'k2') + ghL('M60 60L56 52M92 60L96 52', 'y2', 3) +
    ghL('M66 88V96M76 90V99M86 88V96', 'c1', 2.4, .7),
  // the fail card: the sleepy fog over the pet (120 x 100)
  failFog: () => ghR(0, 78, 120, 14, 6, 'w2') + ghC(60, 62, 14, 'y2') + ghC(59, 61, 13, 'y') + ghC(55, 58, 1.8, 'k') + ghC(64, 58, 1.8, 'k') +
    hopPuffs([[18, 50, 20], [40, 42, 22], [8, 72, 16], [52, 70, 14]], 'v1', .95) + hopPuffs([[16, 48, 18], [38, 40, 20], [6, 70, 14], [50, 68, 12]], 'w2', .95) +
    ghL('M24 42Q28 46 32 42M40 42Q44 46 48 42', 'v3', 2.4) + ghE(36, 52, 3, 2, 'v2') + ghL('M84 22h7l-7 8h7M98 10h5l-5 6h5', 'v2', 2),
  // the fog's Z (20 x 20)
  fogZ: () => ghL('M5 4H15L5 16H15', 'v3', 2.6),
  // tap = a small arc, hold = a big arc (the start tip, no words; 120 x 60)
  hopTip: () => ghR(6, 46, 24, 6, 3, 'w2') + ghR(36, 46, 22, 6, 3, 'w2') + ghL('M20 44Q30 30 40 44', 'y', 3) + ghC(18, 40, 5, 'p') +
    ghR(66, 46, 20, 6, 3, 'w2') + ghR(102, 46, 16, 6, 3, 'w2') + ghL('M78 44Q94 4 108 44', 'y', 3) + ghC(76, 40, 5, 'p') +
    ghC(30, 22, 6, 'w') + ghC(30, 22, 3, 'c') + ghR(86, 16, 16, 8, 4, 'w') + ghR(87, 17, 14, 6, 3, 'c'),
};
const hopPicSvg = (k, cls, vb, a) => `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${HOP_PIC[k](a)}</svg>`;

/* ---- the course screen: the run bar (balloons, the course from start to flag with the pet and the fog), pops, the fog, the fail card ---- */
// the run bar's markup (a course run only); it is a picture: the canvas already has the course's name
function hopHud(st) {
  if (st.bal == null) return '';
  return '<div class="hp-run" id="hprun" aria-hidden="true"><span class="hp-bals">' + Array.from({ length: st.bal0 }, () => `<i class="on">${hopPicSvg('bal', 'hp-bal', '0 0 24 32')}${hopPicSvg('nobal', 'hp-nob', '0 0 24 32')}</i>`).join('') +
    `</span><span class="hp-trk"><b class="hp-tf" id="hptf"></b><span class="hp-tfog" id="hptfog">${hopPicSvg('fog', 'hp-tfi', '0 0 40 32')}</span>` +
    `<span class="hp-tpet" id="hptpet"></span><span class="hp-tend">${hopPicSvg('flag', 'hp-tfl', '0 0 20 32')}</span></span></div>`;
}
// the run bar's places (called each frame; it writes only when a place moved by half a per cent)
function hopHudSet(R) {
  const st = R.st, F = st.fog;
  if (!F) return;
  const C = st.C, x0 = C.cps[0].x, L = C.goal.x - x0, u = q => Math.max(0, Math.min(1, (q - x0) / L));
  const a = Math.round(u(st.p.x) * 100) * 2, b = Math.round(u(F.x) * 100) * 2, near = st.p.x - F.x < 6;
  if (a === R.ha && b === R.hb && near === R.hn) return;
  R.ha = a; R.hb = b; R.hn = near;
  const pe = document.getElementById('hptpet'), fe = document.getElementById('hptfog'), te = document.getElementById('hptf'), bar = document.getElementById('hprun');
  // (moved by transforms only, from the track's width measured once a screen size: no layout while running)
  if (R.hwV !== R.v) { const tk = bar && bar.querySelector('.hp-trk'); R.hw = tk ? tk.clientWidth : 0; R.hwV = R.v; }
  if (pe) pe.style.transform = `translate(${Math.round(a / 200 * R.hw - 8)}px,-50%)`;
  if (fe) fe.style.transform = `translate(${Math.round(b / 200 * R.hw - 15)}px,-50%)`;
  if (te) te.style.transform = `scaleX(${(b / 200).toFixed(3)})`;
  if (bar) bar.classList.toggle('near', near && !hopCalm());
  if (near && st.t > HOP_FOGT + 2 && st.t - (R.fogT == null ? -99 : R.fogT) > 8) { R.fogT = st.t; hopPop('fog', HOP_W2T.fog); }
}
// the balloons on the run bar: the ones used are empty strings
function hopHudBal(st) {
  document.querySelectorAll('#hprun .hp-bals i').forEach((e, k) => e.classList.toggle('on', k < st.bal));
}
// a picture pops over the pet for a moment (k: 'bal' a balloon used, 'gem' a gem, 'fog' the fog is near), with its words only with HOP_W2
function hopPop(k, words) {
  const box = document.getElementById('hp');
  if (!box) return;
  let o = document.getElementById('hppop');
  if (!o) { o = document.createElement('div'); o.id = 'hppop'; o.className = 'hp-pop'; o.setAttribute('aria-hidden', 'true'); box.appendChild(o); }
  const pic = k == 'gem' ? hopPicSvg('gem', 'hp-popi', '0 0 40 40') : k == 'fog' ? hopPicSvg('fog', 'hp-popi', '0 0 40 32') : hopPicSvg('bal', 'hp-popi', '0 0 24 32');
  o.className = 'hp-pop k-' + k;
  o.innerHTML = pic + (HOP_W2 && words ? `<b>${esc(words)}</b>` : '');
  void o.offsetWidth;
  o.classList.add('on');
  clearTimeout(o._t);
  o._t = setTimeout(() => o.classList.remove('on'), 1200);
}
// the fog on the course: a flat wash behind its front, the front's puffs (one column picture, made once per screen size), its sleepy
// face and a drifting Z (cached sprites, V.fogF and V.fogZ): a frame only fills one rectangle and stamps three pictures
function hopFogDraw(R, c, V, X, Y, T, calm, tt) {
  const F = R.st.fog;
  if (!F) return;
  const fx = X(F.x);
  if (fx < -T * 3) return;
  if (!V.fog || V.fog.T !== T || V.fog.h !== Math.round(V.H)) {
    const w = Math.round(T * 4), h = Math.round(V.H), cv = document.createElement('canvas'), x = cv.getContext('2d');
    cv.width = w; cv.height = h;
    const a = rlCol('v1'), b = rlCol('w2');
    x.globalAlpha = .9;
    for (let y = -T, i = 0; y < h + T; y += T * .9, i++) {
      x.fillStyle = i % 2 ? a : b;
      x.beginPath(); x.arc(w * .45 + (i % 3) * T * .25, y, T * (1 + (i % 2) * .3), 0, 6.2832); x.fill();
    }
    x.globalAlpha = 1;
    x.fillStyle = a; x.fillRect(0, 0, w * .45, h);
    V.fog = { c: cv, w, h, T, col: a };
  }
  const G = V.fog, sway = calm ? 0 : Math.round(Math.sin(tt * 1.3) * T * .12), l = Math.round(fx - G.w * .45) + sway;
  c.globalAlpha = .82;
  c.fillStyle = G.col;
  if (l > 0) c.fillRect(0, 0, l + 1, V.H);
  c.drawImage(G.c, l, 0);
  c.globalAlpha = 1;
  // its sleepy face at the pet's height, and (not in calm mode) a Z drifting up from it
  const ey = Y(R.st.p.y + 1.2);
  hopImg(c, V.fogF, fx - T * .8 + sway, ey - T * .7, T * 1.8);
  if (!calm && V.fogZ) {
    const z = (tt * .6) % 1;
    c.globalAlpha = 1 - z;
    hopImg(c, V.fogZ, fx - T * .3 + z * T * .8 + sway, ey - T * (1.3 + z * 1.2), T * .5);
    c.globalAlpha = 1;
  }
}
// the new kinds of cloud as the world's own platform with something of their own (made once per course and size):
// 'j' bouncy: a springy pink top with dots; 'k' blinking: a rainbow-lit edge (it fades and flickers in the course)
const HOP_PX = {};
function hopPlatX(A, id, w, dep, kind, sp) {
  const P = A.plat(id, w, dep, '', sp), key = [id, w, dep, kind, P.w].join();
  if (!P.c || HOP_PX[key]) return HOP_PX[key] || P;
  const c = document.createElement('canvas');
  c.width = P.c.width; c.height = P.c.height;
  const x = c.getContext('2d'), u = Math.max(8, Math.round(sp)), top = P.oy * u, l = P.ox * u, W = w * u;
  x.drawImage(P.c, 0, 0);
  if (kind == 'j') {
    x.fillStyle = rlCol('p2'); x.beginPath(); x.ellipse(l + W / 2, top + u * .08, W / 2 + u * .06, u * .26, 0, 0, 6.2832); x.fill();
    x.fillStyle = rlCol('p'); x.beginPath(); x.ellipse(l + W / 2, top, W / 2, u * .22, 0, 0, 6.2832); x.fill();
    x.fillStyle = rlCol('p1');
    for (let k = 0; k < w * 2; k++) { x.beginPath(); x.arc(l + (k + .5) * W / (w * 2), top - u * .02 + (k % 2) * u * .06, u * .05, 0, 6.2832); x.fill(); }
    x.strokeStyle = rlCol('w'); x.globalAlpha = .7; x.lineWidth = u * .05; x.beginPath(); x.ellipse(l + W * .3, top - u * .07, W * .14, u * .05, 0, 0, 6.2832); x.stroke(); x.globalAlpha = 1;
  } else if (kind == 'k') {
    const H = ['r', 'o', 'y', 'g', 'b', 'v'];
    for (let k = 0; k < H.length; k++) { x.fillStyle = rlCol(H[k]); x.fillRect(l + k * W / H.length, top - u * .1, W / H.length + 1, u * .09); }
    x.globalAlpha = .5; x.fillStyle = rlCol('w'); x.fillRect(l, top - u * .1, W, u * .03); x.globalAlpha = 1;
  }
  return (HOP_PX[key] = Object.assign({}, P, { c }));
}

/* ---- the end of a run that failed (fell with no balloon left, or the fog caught up) ---- */
function hopFailEnd() {
  const st = HP.st, c = HP.c, r = hopS(), why = st.fail;
  r.runs++;
  hopAsNote(r, st, false);
  save();
  hopStop();
  gtStop();
  if (S.voice) say('So close! Try again!');
  const C = st.C, x0 = C.cps[0].x, L = C.goal.x - x0, got = Math.max(0, Math.min(1, (Math.max(st.p.x, st.fog ? st.fog.far : 0) - x0) / L));
  const pic = `<div class="hp-why k-${why}" aria-hidden="true">${hopPicSvg(why == 'fog' ? 'failFog' : 'failFall', 'hp-whyi', '0 0 120 100')}</div>`;
  const prog = `<div class="hp-prog" aria-hidden="true"><span class="hp-pbar"><b style="transform:scaleX(${got.toFixed(3)})"></b></span>` +
    `<span class="hp-ppet" style="left:${(got * 100).toFixed(1)}%"></span>${hopPicSvg('flag', 'hp-pfl', '0 0 20 32')}</div>` +
    `<div class="hp-pbal" aria-hidden="true">${Array.from({ length: st.bal0 || 0 }, (_, k) => k < st.bal ? hopPicSvg('bal', 'hp-bal', '0 0 24 32') : hopPicSvg('nobal', 'hp-bal', '0 0 24 32')).join('')}</div>`;
  const lines = [['star', 'Your stars are saved.']];
  if (HOP_W2) lines.unshift([why == 'fog' ? 'replay' : 'balloon', esc(why == 'fog' ? HOP_W2T.whyFog : HOP_W2T.whyFall)]);
  const time = ptLeft() > 0;
  const o = GH.end('hop', { win: false, title: HOP_W2 ? HOP_W2T.failT : 'Oops! Try again!', pic, extra: prog, lines,
    btns: time ? NAV.end3({ again: 'hpagain', home: 'hpmenu' }) : NAV.end3({ next: 'hplearn', home: 'hpmenu' }) });
  o.querySelector('.gh-end').classList.add('hp-fail');
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#hpagain')) o.querySelector('#hpagain').onclick = () => go(() => (ptLeft() > 0 ? hopPlay(c.id) : hopMenu()));
  if (o.querySelector('#hplearn')) o.querySelector('#hplearn').onclick = () => go(() => learnHub());
  o.querySelector('#hpmenu').onclick = () => go(() => home());
}
// (tests and screenshots) end the run on the screen now with a cause
function hopFailNow(k) {
  if (!HP) return;
  const st = HP.st;
  if (k == 'fall' && st.bal != null) { st.bal = 0; hopHudBal(st); }
  st.fail = k;
  st.ev.push(['fail', k]);
  hopEvents();
}
// the stars row of the end card: the flag, the three gems, the clock with the target (pictures and a number)
function hopStarRow(st, c, gv, bits) {
  const ok = b => (bits & b ? ' on' : '');
  return `<div class="hp-srow" aria-hidden="true"><span class="hp-sr1${ok(1)}">${hopPicSvg('flag', 'hp-sri', '0 0 20 32')}${ico('check', 18)}</span>` +
    `<span class="hp-sr2${ok(2)}">${[0, 1, 2].map(k => `<i class="${st.stars >> k & 1 ? 'on' : ''}">${hopPicSvg('gem', 'hp-sri', '0 0 40 40')}</i>`).join('')}</span>` +
    `<span class="hp-sr3${ok(4)}">${ico('timer', 22)}<b>${hopTime(hopTarget(c.id, gv) * 1000)}</b></span></div>`;
}
// the picture tip at the start of a course not finished yet: a tap is a small hop, a hold a big one (no words). R9 fix 7: it sits in
// the words' own bubble (#hpmsg), under them, so it can never cover them, and goes with them (the next message replaces both)
function hopTipShow() {
  const m = document.getElementById('hpmsg');
  if (m) m.insertAdjacentHTML('beforeend', `<span class="hp-tip" aria-hidden="true">${hopPicSvg('hopTip', 'hp-tipi', '0 0 120 60')}</span>`);
}
// the course's events of these rules (hopEvents passes on the ones it does not know)
function hopEv2(k, a, st) {
  if (k == 'bal') {
    // a balloon carries the pet back: it pops up over the pet and its place on the run bar empties
    hopHudBal(st);
    hopPop('bal', HOP_W2T.bal);
    hopTone(620, .18, 0, 'sine', .05, 880);
  } else if (k == 'balup') {
    hopHudBal(st);
    hopTone(NOTE(84), .1, 0, 'triangle', .04);
  } else if (k == 'bounce') {
    hopTone((a ? 260 : 200) * hopVary(), a ? .32 : .2, 0, 'triangle', .08, a ? 1100 : 600);
    if (a) { hopBuzz(12); if (HP.rig) HP.rig.face('surprised', .4); }
  } else if (k == 'squash') hopTone(140 * hopVary(), .08, 0, 'sine', .05, 110);
  else if (k == 'fail') {
    // the run ends: a soft falling tune, a moment to see why, then the card
    if (HP.failing) return;
    HP.failing = 1;
    gtStop();
    [7, 4, 0].forEach((d, i) => hopTone(NOTE(72 + d), .16, i * .12, 'triangle', .05));
    if (HP.rig) HP.rig.face('surprised', 1);
    HP.endT = setTimeout(() => { if (HP && HP.st === st) hopFailEnd(); }, hopCalm() ? 500 : 1400);
  }
}
