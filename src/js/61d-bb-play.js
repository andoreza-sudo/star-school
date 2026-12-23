/* ---------- Block Builder, HERO-BB-PLAY (owner decision 2026-12-03, Block Builder gameplay: "all I got to do is hold down the gas…
   hop… copy in blocks. Where's the gameplay? Why do I want to come back and play this again?") ----------
   Challenges: a build that has to WORK, played out in a short "Go!" moment, with a way to fail, the why in pictures, stars by skill.
   In the games3 part with the rest of Block Builder (tools/build.py PARTS); 60-blocks.js calls these from its menu and play screen.
   Three kinds, one rule for every animal: it steps onto the next column when that column is at most ONE block higher or lower
   than where it stands (water and the sea of clouds can not be stood on; nothing can be built into a marked spot):
   - cross ("Bridge"): two cliffs with water between. The animals walk from their cliff to the flag on the other one. A bridge
     that dips down one block at a time needs fewer blocks than a flat one; stepping stones help.
   - climb ("Star Stairs"): a star floats high over the meadow; the rabbit must stand where the star is. Stairs built against the
     hills that are there need fewer blocks than stairs from the ground.
   - pen ("Farm"): sheep in a rocky field; the test lets them wander, and a sheep that reaches the edge of the field got out. A wall
     must be two blocks high (one block high, they hop over it). A smaller pen inside the rocks needs fewer blocks than closing
     every gap.
   The test (bbcCheck) is pure, fair and predictable (a search over the columns); the solver (bbcSolve: Dijkstra over the
   columns' heights for the walks, a minimum cut for the pens) proves every challenge can be done and sets the limits.
   - A block budget (the chip: blocks left): never less than the plain build (bbcPlain: the build a child thinks of first) plus
     the help's room, the cheapest working build plus room, or the cheapest build that also takes the gem (BBC_AS by help level).
     Out of blocks, Break takes one back. Undo, Redo and Break never cost.
   - Stars (kept for good, bits in S.bb.cx): 1 it works, 2 the gem (a gem floats off the cheapest way, or a flower patch lies
     outside the smallest pen), 4 few blocks (at most the cheapest build plus BBC_AS p). The fewest blocks of each challenge and
     length are kept (S.bb.cb), and shown on the card.
   - The why, in pictures: the animals walk the way the test found and stop where it ends; the column at fault pulses in the
     scene, and a picture card shows the cause (a gap, a step too tall, a sheep out, a wall too low). Nothing is lost: the child
     fixes the build and taps Go! again.
   - Harder through the list (4 groups of 6, the journey's grounds: wider gaps, taller stars, more gaps in the rocks, tighter
     room) and by grade (gv: 3rd grade and 4th to 6th get wider gaps, taller stars, wider gaps in the pens; Pre-K to 2nd get the
     last two groups a step smaller: ez in bbcGen). Help (Auto, from
     the grade as Hill Climb's and Sky Hop's: Most help Pre-K to 2nd, Little help 3rd, none from 4th; S.bb.casu steps it up
     after three failed tests in a row on a challenge, down after a pass on the first test) gives more room in the budget, a
     wider few-blocks star, and after failed tests a see-through block of a working build (at most BBC_AS hint of them).
   tools/bb-bots.js plays them all with bots (random, fill-it-up, ghost copier, a young child, the solver). */

/* ---- words: the new sentences wait for the owner (BB_W2 off: only existing words show; pictures carry the why) ----
   Preview: ?bbwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (bbW2Preview, as hopW2Preview in 67d-hop-play.js). */
var BB_W2 = true; // owner approved 2026-12-04 (all 12 Block Builder sentences)
const BB_W2T = {
  cross: 'Build a bridge so the animals can cross.',
  climb: 'Build stairs so the rabbit can reach the star.',
  pen: 'Build a pen so the sheep can not get out.',
  rule: 'Animals can step up or down one block.',
  gap: 'They can not get across here.',
  high: 'Too high! They step up only one block.',
  out: 'A sheep got out here.',
  low: 'Too low! A wall needs two blocks.',
  none: 'No blocks left! Break one to take it back.',
  gem: 'Get the gem for a star.',
  lean: 'Use this many blocks or fewer for a star.',
  best: 'Fewest blocks yet!',
};
function bbW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]bbwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && bbW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) BB_W2 = true; } catch (e) {}

/* ---- the challenges: 4 groups (the journey's chapters' grounds) of 6, in this order: cross, climb, pen, cross, climb, pen ----
   cross {W gap, hl / hr the cliffs' standing heights, st stepping stones [gap column, lane, height], gem [gap column, lane, height]}
   climb {H the star's height, s star [x, y], r rabbit [x, y], hl hills [x, y, w, d, height], gem [x, y, height]}
   pen {sh sheep [[x, y]], rg the rocks' ring [x0, y0, x1, y1], gp its gaps [side 0 top 1 right 2 bottom 3 left, from, length],
        rk more rocks [x, y, w, d], pd a pond [x, y, w, d], fl the flower patch [x, y]}
   Heights are where an animal stands (the ground is 1). */
const BBC_SPEC = {
  m1: ['cross', { W: 2, hl: 2, hr: 2, gem: [1, 1, 3] }],
  m2: ['climb', { H: 3, s: [9, 7], r: [6, 8], gem: [8, 10, 2] }],
  m3: ['pen', { sh: [[7, 7]], rg: [5, 5, 10, 10], gp: [[1, 2, 1]], fl: [12, 8], rk: [[12, 6, 2, 1], [13, 7, 1, 3], [12, 10, 2, 1]] }],
  m4: ['cross', { W: 3, hl: 3, hr: 3, gem: [1, 0, 3] }],
  m5: ['climb', { H: 4, s: [9, 6], r: [5, 9], hl: [[10, 7, 2, 2, 2]], gem: [11, 9, 3] }],
  m6: ['pen', { sh: [[6, 6], [7, 7]], rg: [4, 4, 10, 10], gp: [[0, 2, 1], [1, 3, 2]], fl: [9, 9], rk: [[8, 5, 1, 3]] }],
  b1: ['cross', { W: 4, hl: 3, hr: 4, st: [[1, 0, 2]], gem: [2, -1, 4] }],
  b2: ['climb', { H: 5, s: [10, 7], r: [4, 8], hl: [[11, 8, 2, 2, 3], [6, 5, 2, 2, 2]], gem: [6, 10, 3] }],
  b3: ['pen', { sh: [[6, 6], [6, 8]], rg: [4, 4, 11, 11], gp: [[0, 2, 2], [1, 2, 2], [2, 4, 2]], rk: [[8, 5, 1, 3], [5, 8, 3, 1]], fl: [10, 10] }],
  b4: ['cross', { W: 5, hl: 4, hr: 4, st: [[2, 1, 3]], gem: [2, 0, 4] }],
  b5: ['climb', { H: 6, s: [10, 6], r: [3, 10], hl: [[11, 7, 2, 2, 4], [7, 9, 2, 2, 2]], gem: [4, 6, 3] }],
  b6: ['pen', { sh: [[6, 6], [7, 8]], rg: [3, 3, 12, 12], gp: [[0, 3, 3], [1, 2, 2], [2, 5, 3], [3, 6, 2]], rk: [[9, 4, 1, 4], [4, 9, 4, 1]], fl: [11, 11] }],
  s1: ['cross', { W: 5, hl: 4, hr: 3, st: [[1, 1, 3], [3, -1, 2]], gem: [4, 0, 4] }],
  s2: ['climb', { H: 7, s: [11, 6], r: [3, 10], hl: [[12, 7, 2, 3, 4], [8, 9, 2, 2, 3], [5, 5, 2, 2, 2]], gem: [5, 10, 4] }],
  s3: ['pen', { sh: [[5, 6], [6, 9], [8, 6]], rg: [3, 3, 12, 12], gp: [[0, 2, 3], [1, 3, 3], [2, 3, 3], [3, 5, 2]], rk: [[10, 4, 1, 3], [4, 10, 3, 1], [10, 9, 2, 1]], pd: [9, 10, 2, 2], fl: [11, 4] }],
  s4: ['cross', { W: 6, hl: 5, hr: 5, st: [[2, 1, 3], [4, -1, 4]], gem: [3, 0, 5] }],
  s5: ['climb', { H: 8, s: [11, 5], r: [3, 11], hl: [[12, 6, 2, 2, 5], [9, 8, 2, 2, 3], [5, 8, 2, 2, 2], [13, 9, 2, 2, 3]], gem: [4, 4, 4] }],
  s6: ['pen', { sh: [[5, 5], [7, 7], [5, 9]], rg: [2, 2, 13, 13], gp: [[0, 3, 4], [1, 2, 3], [2, 4, 4], [3, 4, 3]], rk: [[9, 3, 1, 5], [3, 11, 5, 1], [10, 9, 3, 1]], pd: [10, 5, 2, 2], fl: [12, 12] }],
  k1: ['cross', { W: 6, hl: 5, hr: 4, st: [[1, 0, 4], [4, 1, 2]], gem: [3, -1, 5] }],
  k2: ['climb', { H: 8, s: [12, 5], r: [3, 11], hl: [[12, 7, 2, 2, 4], [9, 9, 2, 2, 3], [6, 6, 2, 2, 3], [13, 10, 1, 2, 2]], gem: [7, 11, 4] }],
  k3: ['pen', { sh: [[5, 5], [8, 6], [6, 9]], rg: [2, 2, 13, 13], gp: [[0, 2, 4], [1, 3, 4], [2, 2, 4], [3, 3, 4]], rk: [[10, 3, 1, 6], [3, 10, 6, 1], [11, 10, 2, 1]], pd: [9, 11, 2, 2], fl: [12, 3] }],
  k4: ['cross', { W: 7, hl: 6, hr: 5, st: [[2, 0, 4], [5, -1, 3]], gem: [3, 1, 6] }],
  k5: ['climb', { H: 9, s: [12, 4], r: [2, 11], hl: [[12, 6, 2, 2, 5], [9, 8, 2, 2, 4], [6, 10, 2, 2, 3], [9, 4, 2, 1, 2], [4, 6, 2, 2, 2]], gem: [5, 4, 5] }],
  k6: ['pen', { sh: [[5, 5], [8, 8], [5, 10], [9, 5]], rg: [2, 2, 13, 13], gp: [[0, 2, 5], [1, 2, 5], [2, 3, 5], [3, 2, 5]], rk: [[11, 3, 1, 6], [3, 11, 7, 1], [7, 3, 1, 3]], pd: [10, 10, 2, 2], fl: [12, 12] }],
};
const BBC_IDS = Object.keys(BBC_SPEC), BBC_PER = 6, BBC_NG = 4;
const BBC_KIND = { cross: ['Bridge', 'arrow-right'], climb: ['Star Stairs', 'arrow-up'], pen: ['Farm', 'paw'] }; // names already used in the app
const bbcG = id => Math.floor(BBC_IDS.indexOf(id) / BBC_PER);
const bbcName = id => BBC_KIND[BBC_SPEC[id][0]][0];
/* ---- help levels (0 No help ... 3 Most help): b room in the budget over the cheapest build, g over the cheapest with the gem,
   pl + pf (a share) over the plain build (bbcPlain: the build a child thinks of first, so it always fits), p the few-blocks star
   over the cheapest, hint see-through blocks of a working build after failed tests (from the hn-th) ---- */
const BBC_AS = [
  { b: 1, g: 0, p: 0, hint: 0, hn: 9, pl: 0, pf: 0 },
  { b: 2, g: 1, p: 1, hint: 1, hn: 2, pl: 1, pf: 0 },
  { b: 4, g: 2, p: 2, hint: 2, hn: 1, pl: 2, pf: .05 },
  { b: 6, g: 3, p: 3, hint: 3, hn: 1, pl: 3, pf: .1 },
];
const bbcAsBase = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 3 : g == 3 ? 1 : 0; };
const bbcGv = () => { const g = S.grade == null ? 0 : +S.grade; return g <= 2 ? 0 : g == 3 ? 1 : 2; };
const bbcAs = () => Math.max(0, Math.min(3, bbcAsBase() + (bbcS().casu | 0)));

/* ---- making a challenge's ground (deterministic: the same every time for a challenge and length) ---- */
const BBC_TOP = [1, 9, 11, 1], BBC_BLK = { cross: [4, 28, 30, 33], climb: [8, 27, 31, 34], pen: [4, 8, 30, 33] };
const BBC_WHO = { cross: ['pig', 'sheep', 'hen'], climb: ['rabbit'], pen: ['sheep', 'sheep', 'sheep', 'sheep'] };
const bbcCol = (x, y) => y * BW + x;
function bbcGen(id, gv) {
  const [k, P] = BBC_SPEC[id], g = bbcG(id), w = new Uint8Array(BW * BD * BH), soft = new Set(), res = new Set(), top = BBC_TOP[g];
  gv = Math.max(0, Math.min(2, gv | 0));
  const ez = gv ? 0 : [0, 0, k == 'cross' ? 0 : 1, k == 'climb' ? 0 : 1][g]; // the youngest (Pre-K to 2nd) get the later groups a step smaller: a gap one shorter, a star one lower, each gap in the rocks one narrower
  const L = { id, k, g, gv, w, soft, res, who: [], goal: null, gem: null, zone: null, blk: BBC_BLK[k][g], fl: null, sheep: null };
  const stack = (x, y, h, t = top) => { for (let z = 0; z < BH; z++) w[bbI(x, y, z)] = z < h ? (z == h - 1 ? t : 3) : 0; };
  const keep = (x, y, z) => res.add(bbI(x, y, z));
  if (k == 'cross') {
    const W = P.W + gv - ez, up = gv >= 2 ? 1 : 0, hl = P.hl + up, hr = P.hr + up, D = 3, x0 = Math.floor((BW - 6 - W) / 2), y0 = Math.floor((BD - D) / 2), yc = y0 + 1;
    const fl = g == 3 ? 33 : 10, sc = i => Math.round(i * (W - 1) / Math.max(1, P.W - 1));
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) { w[bbI(x, y, 0)] = fl; soft.add(bbI(x, y, 0)); }
    for (let x = 0; x < 3; x++) for (let y = y0; y < y0 + D; y++) {
      stack(x0 + x, y, hl); stack(x0 + 3 + W + x, y, hr);
      for (let z = 0; z < hl; z++) soft.delete(bbI(x0 + x, y, z));
      for (let z = 0; z < hr; z++) soft.delete(bbI(x0 + 3 + W + x, y, z));
    }
    for (const [i, dy, h] of P.st || []) { const x = x0 + 3 + sc(i), y = yc + dy; stack(x, y, h, 3); for (let z = 0; z < h; z++) soft.delete(bbI(x, y, z)); }
    const n = g ? 3 : 2;
    for (let q = 0; q < n; q++) { const y = [yc, y0, y0 + 2][q]; L.who.push([x0, y, hl, BBC_WHO.cross[q]]); keep(x0, y, hl); }
    L.goal = [x0 + 5 + W, yc, hr];
    w[bbI(x0 + 5 + W, yc, hr)] = 36; // the flag, a little picture on the far cliff
    keep(...L.goal);
    L.gem = [x0 + 3 + sc(P.gem[0]), yc + P.gem[1], P.gem[2] + up];
    L.zone = [x0, y0 - 1, x0 + 5 + W, y0 + D];
  } else if (k == 'climb') {
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) stack(x, y, 1);
    for (const [x, y, a, b, h] of P.hl || []) for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) stack(i, j, h, h > 3 ? 3 : top);
    L.who.push([P.r[0], P.r[1], 1, 'rabbit']);
    keep(P.r[0], P.r[1], 1);
    L.goal = [P.s[0], P.s[1], P.H + Math.min(1, gv) - ez]; // (taller still would only be more tapping)
    keep(...L.goal);
    L.gem = P.gem.slice();
    keep(...L.gem);
    let b = [P.r[0], P.r[1], P.s[0], P.s[1]];
    const add = (x, y) => { b = [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)]; };
    add(P.gem[0], P.gem[1]);
    for (const [x, y, a, c] of P.hl || []) { add(x, y); add(x + a - 1, y + c - 1); }
    L.zone = [Math.max(0, b[0] - 1), Math.max(0, b[1] - 1), Math.min(BW - 1, b[2] + 1), Math.min(BD - 1, b[3] + 1)];
  } else {
    for (let x = 0; x < BW; x++) for (let y = 0; y < BD; y++) stack(x, y, 1);
    const rock = (x, y) => { if (x >= 0 && y >= 0 && x < BW && y < BD) stack(x, y, 3, 3); };
    const [x0, y0, x1, y1] = P.rg, ring = [];
    for (let x = x0; x < x1; x++) ring.push([0, x - x0, x, y0]);
    for (let y = y0; y < y1; y++) ring.push([1, y - y0, x1, y]);
    for (let x = x1; x > x0; x--) ring.push([2, x1 - x, x, y1]);
    for (let y = y1; y > y0; y--) ring.push([3, y1 - y, x0, y]);
    const gaps = (P.gp || []).map(([s, o, n], q) => [s, o, Math.max(1, n + (q < 2 ? gv : 0) - ez)]);
    for (const [s, o, x, y] of ring) if (!gaps.some(([gs, go, gn]) => gs == s && o >= go && o < go + gn)) rock(x, y);
    for (const [x, y, a, b] of P.rk || []) for (let i = x; i < x + a; i++) for (let j = y; j < y + b; j++) rock(i, j);
    if (P.pd) for (let i = P.pd[0]; i < P.pd[0] + P.pd[2]; i++) for (let j = P.pd[1]; j < P.pd[1] + P.pd[3]; j++) { w[bbI(i, j, 0)] = 10; soft.add(bbI(i, j, 0)); }
    L.sheep = P.sh.map(([x, y], q) => [x, y, 1, BBC_WHO.pen[q]]);
    L.who = L.sheep;
    for (const [x, y] of P.sh) { stack(x, y, 1); keep(x, y, 1); }
    L.fl = [P.fl[0], P.fl[1], 1];
    stack(P.fl[0], P.fl[1], 1);
    w[bbI(P.fl[0], P.fl[1], 1)] = 17;
    keep(...L.fl);
    L.gem = L.fl;
    L.zone = [1, 1, BW - 2, BD - 2];
  }
  return L;
}
// can a block go in this cell of the challenge (inside its area, not a marked spot, empty)?
const bbcInZone = (L, x, y) => x >= L.zone[0] && x <= L.zone[2] && y >= L.zone[1] && y <= L.zone[3];
const bbcFree = (L, w, x, y, z) => x >= 0 && y >= 0 && z >= 0 && x < BW && y < BD && z < BH && bbcInZone(L, x, y) && !L.res.has(bbI(x, y, z)) && !bbSolid(w[bbI(x, y, z)]);

/* ---- the rule: where an animal stands on each column (-1: it can not), and the test ---- */
function bbcStands(w, L) {
  const Z = new Int8Array(BW * BD);
  for (let y = 0; y < BD; y++) for (let x = 0; x < BW; x++) {
    let z = BH - 1;
    while (z >= 0 && !bbSolid(w[bbI(x, y, z)])) z--;
    Z[bbcCol(x, y)] = z < 0 || z >= BH - 1 || L.soft.has(bbI(x, y, z)) ? -1 : z + 1;
  }
  return Z;
}
const BBC_D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
// every column the walk can reach from column c0 (one block up or down a step): {d: distance, p: the column before}
function bbcWalk(Z, c0) {
  const d = new Int16Array(BW * BD).fill(-1), p = new Int16Array(BW * BD).fill(-1), q = [c0];
  d[c0] = 0;
  for (let h = 0; h < q.length; h++) {
    const c = q[h], x = c % BW, y = (c - x) / BW;
    for (const [dx, dy] of BBC_D4) {
      const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= BW || b >= BD) continue;
      const n = bbcCol(a, b);
      if (d[n] >= 0 || Z[n] < 0 || Math.abs(Z[n] - Z[c]) > 1) continue;
      d[n] = d[c] + 1; p[n] = c; q.push(n);
    }
  }
  return { d, p };
}
const bbcPathTo = (R, Z, c) => { const o = []; for (let n = c; n >= 0; n = R.p[n]) o.unshift([n % BW, Math.floor(n / BW), Z[n]]); return o; };
const bbcUsed = (w, L) => { let n = 0; for (let i = 0; i < w.length; i++) if (w[i] && w[i] != L.w[i]) n++; return n; };
/* the test of a build: {ok, gem, n blocks used, paths [[x, y, z] ...] one a walker (the way it goes), fail {at: [x, y, z], why}}
   why: 'gap' (nothing to step on, or too far down), 'high' (more than one block up), 'out' (a sheep reached the field's edge),
   'low' (a sheep got over a wall the child built only one block high) */
function bbcCheck(w, L) {
  const Z = bbcStands(w, L), n = bbcUsed(w, L), C = (x, y) => bbcCol(x, y);
  if (L.k == 'pen') {
    const fc = C(L.fl[0], L.fl[1]), paths = [];
    let fail = null, gem = false;
    for (const [x, y] of L.sheep) {
      const R = bbcWalk(Z, C(x, y));
      if (R.d[fc] >= 0) gem = true;
      let out = -1;
      for (let c = 0; c < BW * BD; c++) { const a = c % BW, b = (c - a) / BW; if (R.d[c] >= 0 && (a == 0 || b == 0 || a == BW - 1 || b == BD - 1) && (out < 0 || R.d[c] < R.d[out])) out = c; }
      if (out < 0) { paths.push(null); continue; }
      const P = bbcPathTo(R, Z, out);
      paths.push(P);
      if (fail) continue;
      // where it got through: a step onto a column the child built (a wall too low), else the open gap in the rocks' ring it
      // walked through, else the narrowest place on its way
      let at = null, why = 'out', best = -1, gap = null;
      const [r0, s0, r1, s1] = BBC_SPEC[L.id][1].rg;
      for (let i = 1; i < P.length - 1; i++) {
        const [a, b] = P[i];
        if (Z[C(a, b)] > 1 && w[bbI(a, b, Z[C(a, b)] - 1)] != L.w[bbI(a, b, Z[C(a, b)] - 1)]) { at = P[i]; why = 'low'; break; }
        if (!gap && (a == r0 || a == r1 || b == s0 || b == s1) && a >= r0 && a <= r1 && b >= s0 && b <= s1) gap = P[i];
        let k = 0;
        for (const [dx, dy] of BBC_D4) { const u = a + dx, v = b + dy; if (u < 0 || v < 0 || u >= BW || v >= BD || Z[C(u, v)] < 0 || Math.abs(Z[C(u, v)] - P[i][2]) > 1) k++; }
        if (k > best) { best = k; at = P[i]; }
      }
      fail = { at: (why == 'out' && gap) || at || P[P.length - 1], why };
    }
    const ok = !fail;
    return { ok, gem: ok && gem, n, paths, fail };
  }
  const [sx, sy] = L.who[0], s0 = C(sx, sy), [gx, gy, gz] = L.goal, gc = C(gx, gy), R = bbcWalk(Z, s0), [mx, my, mz] = L.gem, mc = C(mx, my);
  const ok = R.d[gc] >= 0 && Z[gc] == gz, gem = ok && R.d[mc] >= 0 && Z[mc] == mz;
  let path, fail = null;
  if (ok) {
    if (gem) { const R2 = bbcWalk(Z, mc); path = bbcPathTo(R, Z, mc).concat(bbcPathTo(R2, Z, gc).slice(1)); } else path = bbcPathTo(R, Z, gc);
  } else {
    // the furthest it got: the reached column nearest the goal; the fault: its neighbour toward the goal
    let near = s0, nd = 1e9;
    for (let c = 0; c < BW * BD; c++) {
      if (R.d[c] < 0) continue;
      const a = c % BW, b = (c - a) / BW, d = Math.abs(a - gx) + Math.abs(b - gy) + Math.abs(Z[c] - gz) * .01 + R.d[c] * .001;
      if (d < nd) { nd = d; near = c; }
    }
    path = bbcPathTo(R, Z, near);
    const a = near % BW, b = (near - a) / BW;
    if (near == gc) fail = { at: [gx, gy, gz], why: 'high' }; // under the star, not as high as it
    else {
      let nb = null, bd = 1e9;
      for (const [dx, dy] of BBC_D4) { const u = a + dx, v = b + dy, d = Math.abs(u - gx) + Math.abs(v - gy) + (dx ? 0 : .1); if (u >= 0 && v >= 0 && u < BW && v < BD && d < bd) { bd = d; nb = [u, v]; } }
      const zn = Z[C(nb[0], nb[1])], zh = Z[near];
      fail = zn > zh + 1 ? { at: [nb[0], nb[1], zh + 1], why: 'high' } : { at: [nb[0], nb[1], Math.max(1, zn < 0 ? zh - 1 : zn)], why: 'gap' };
    }
  }
  return { ok, gem, n, paths: L.who.map((q, i) => (i ? [[q[0], q[1], q[2]]].concat(path) : path)), fail };
}
// the stars of a test (bits: 1 it works, 2 the gem, 4 few blocks)
const bbcRate = (r, par) => (r.ok ? 1 | (r.gem ? 2 : 0) | (r.n <= par ? 4 : 0) : 0);
const bbcBitsN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);

/* ---- the solver: the cheapest working build (gem: the cheapest that also takes the gem); null when there is none ----
   Walks: Dijkstra over (column, standing height[, gem taken]); entering a column at a height costs the blocks to raise it there.
   Pens: a minimum cut between the sheep (and the flowers) and the field's edge; a cut column gets a wall two blocks high. */
function bbcSolve(L, gem) {
  const plan = cells => { const o = cells.map(q => q.slice(0, 3).concat([L.blk])); return { cells: o, n: o.length }; };
  if (L.k == 'pen') return bbcCut(L, gem, plan);
  // the walk: the cheapest way in one search (the gem as a second layer of states); when that way crosses itself at two heights,
  // the way to the gem first and then from the gem with those blocks built; the cheaper of those that pass the test
  const ok = cells => { const w = bbcApply(L.w.slice(), cells.map(q => q.slice(0, 3).concat([L.blk]))), r = bbcCheck(w, L); return r.ok && (!gem || r.gem); };
  const tries = [], [sx, sy, sz] = L.who[0], [gx, gy, gz] = L.goal, [mx, my, mz] = L.gem;
  const one = bbcRoute(L, L.w, [bbcCol(sx, sy), sz], [bbcCol(gx, gy), gz], gem ? [bbcCol(mx, my), mz] : null);
  if (one) tries.push(one);
  if (gem) {
    const a = bbcRoute(L, L.w, [bbcCol(sx, sy), sz], [bbcCol(mx, my), mz], null);
    if (a) { const b = bbcRoute(L, bbcApply(L.w.slice(), a.map(q => q.concat([L.blk]))), [bbcCol(mx, my), mz], [bbcCol(gx, gy), gz], null); if (b) tries.push(a.concat(b)); }
  }
  const good = tries.filter(ok).sort((p, q) => p.length - q.length)[0];
  return good ? plan(good) : null;
}
// the cheapest walk whose columns each keep one height: when the cheapest way uses a column at two heights (stairs that wind round
// a column twice), each of those heights is tried as the column's only one (a few levels deep), and the cheapest of those is kept
function bbcRoute(L, w, from, to, via, fix = new Map(), deep = 5) {
  const r = bbcWay(L, w, from, to, via, fix);
  if (!r || !r.clash) return r && r.cells;
  if (!deep) return null;
  let best = null;
  for (const z of r.clash[1]) { const f = new Map(fix); f.set(r.clash[0], z); const q = bbcRoute(L, w, from, to, via, f, deep - 1); if (q && (!best || q.length < best.length)) best = q; }
  return best;
}
// the cells to build for the cheapest walk from [column, height] to [column, height] on world w (through via first, when given;
// fix: columns that may only be stood on at one height); clash: a column the way uses at two heights, and those heights
function bbcWay(L, w, from, to, via, fix) {
  const Z = bbcStands(w, L), T = new Int8Array(BW * BD);
  for (let c = 0; c < BW * BD; c++) { const x = c % BW, y = (c - x) / BW; let z = BH - 1; while (z >= 0 && !bbSolid(w[bbI(x, y, z)])) z--; T[c] = z + 1; }
  const cost = (c, z) => { // blocks to make column c stand at height z (Infinity: it can not)
    if (fix.has(c) && fix.get(c) != z) return Infinity;
    if (z <= T[c]) return z == Z[c] ? 0 : Infinity;
    if (z >= BH - 1) return Infinity;
    const x = c % BW, y = (c - x) / BW;
    for (let k = T[c]; k < z; k++) if (!bbcFree(L, w, x, y, k)) return Infinity;
    return z - T[c];
  };
  const S = (c, z, g) => (c * BH + z) * 2 + g, n = BW * BD * BH * 2, dist = new Float64Array(n).fill(Infinity), prev = new Int32Array(n).fill(-1);
  const s0 = S(from[0], from[1], via ? 0 : 1), heap = [[0, s0]];
  dist[s0] = 0;
  const push = (d, s) => { heap.push([d, s]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m == i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
  let end = -1;
  while (heap.length) {
    const [d, s] = pop();
    if (d > dist[s]) continue;
    const g = s & 1, z = (s >> 1) % BH, c = ((s >> 1) - z) / BH;
    if (c == to[0] && z == to[1] && g) { end = s; break; }
    const x = c % BW, y = (c - x) / BW;
    for (const [dx, dy] of BBC_D4) {
      const a = x + dx, b = y + dy;
      if (a < 0 || b < 0 || a >= BW || b >= BD) continue;
      const nc = bbcCol(a, b);
      for (let nz = z - 1; nz <= z + 1; nz++) {
        const k = cost(nc, nz);
        if (k == Infinity) continue;
        const ng = g || (via && nc == via[0] && nz == via[1]) ? 1 : 0, t = S(nc, nz, ng), nd = d + k + .001; // (+.001: the shorter of two as cheap)
        if (nd < dist[t]) { dist[t] = nd; prev[t] = s; push(nd, t); }
      }
    }
  }
  if (end < 0) return null;
  const hs = new Map(), order = [];
  for (let s = end; s >= 0; s = prev[s]) { const z = (s >> 1) % BH, c = ((s >> 1) - z) / BH; if (!hs.has(c)) { order.unshift(c); hs.set(c, new Set()); } hs.get(c).add(z); }
  const cells = [];
  let clash = null;
  for (const c of order) {
    const zs = [...hs.get(c)], hi = Math.max(...zs), x = c % BW, y = (c - x) / BW;
    if (zs.length > 1 && !clash) clash = [c, zs];
    for (let k = T[c]; k < hi; k++) cells.push([x, y, k]);
  }
  return { cells, clash };
}
// the pen: a minimum cut between the sheep (and the flowers) and the field's edge; each cut column gets a wall two blocks high
function bbcCut(L, gem, plan) {
  const w = L.w, Z = bbcStands(w, L), N = BW * BD, S0 = 2 * N, T0 = 2 * N + 1, INF = 1e6, head = new Int32Array(2 * N + 2).fill(-1), to = [], cap = [], nx = [];
  const wall = c => { const x = c % BW, y = (c - x) / BW; return bbcFree(L, w, x, y, Z[c]) && bbcFree(L, w, x, y, Z[c] + 1) ? 2 : INF; };
  const edge = (a, b, c) => { to.push(b); cap.push(c); nx.push(head[a]); head[a] = to.length - 1; to.push(a); cap.push(0); nx.push(head[b]); head[b] = to.length - 1; };
  for (let c = 0; c < N; c++) {
    if (Z[c] < 0) continue;
    const x = c % BW, y = (c - x) / BW;
    edge(2 * c, 2 * c + 1, wall(c));
    for (const [dx, dy] of BBC_D4) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < BW && b < BD && Z[bbcCol(a, b)] >= 0 && Math.abs(Z[bbcCol(a, b)] - Z[c]) <= 1) edge(2 * c + 1, 2 * bbcCol(a, b), INF); }
    if (x == 0 || y == 0 || x == BW - 1 || y == BD - 1) edge(2 * c + 1, T0, INF);
  }
  // inside: the sheep (with the gem, the flowers and a way from the sheep to them, so they are in the same pen); never a wall
  const inside = L.sheep.map(([x, y]) => bbcCol(x, y));
  if (gem) { const R = bbcWalk(Z, inside[0]), f = bbcCol(L.fl[0], L.fl[1]); if (R.d[f] < 0) return null; for (let c = f; c >= 0; c = R.p[c]) inside.push(c); }
  for (const c of inside) { edge(S0, 2 * c, INF); edge(S0, 2 * c + 1, INF); }
  let flow = 0;
  for (;;) {
    const pe = new Int32Array(2 * N + 2).fill(-1), q = [S0], seen = new Uint8Array(2 * N + 2);
    seen[S0] = 1;
    for (let h = 0; h < q.length && !seen[T0]; h++) for (let e = head[q[h]]; e >= 0; e = nx[e]) if (cap[e] > 0 && !seen[to[e]]) { seen[to[e]] = 1; pe[to[e]] = e; q.push(to[e]); }
    if (!seen[T0]) {
      const cells = [];
      for (let c = 0; c < N; c++) if (seen[2 * c] && !seen[2 * c + 1]) { const x = c % BW, y = (c - x) / BW; cells.push([x, y, Z[c]], [x, y, Z[c] + 1]); }
      return plan(cells);
    }
    let f = INF;
    for (let v = T0; v != S0; v = to[pe[v] ^ 1]) f = Math.min(f, cap[pe[v]]);
    for (let v = T0; v != S0; v = to[pe[v] ^ 1]) { cap[pe[v]] -= f; cap[pe[v] ^ 1] += f; }
    flow += f;
    if (flow >= INF) return null;
  }
}
// a challenge for a length and help level: the ground, the cheapest builds, the budget and the few-blocks star (made once)
const BBC_CACHE = {};
function bbcLevel(id, gv = bbcGv(), as = bbcAs()) {
  const key = id + '~' + gv + '~' + as;
  if (BBC_CACHE[key]) return BBC_CACHE[key];
  const L = bbcGen(id, gv), A = BBC_AS[as], lean = bbcSolve(L, false), gem = bbcSolve(L, true) || lean, plain = bbcPlain(L).length;
  return (BBC_CACHE[key] = { id, gv, as, L, lean, gem, plain, par: lean.n + A.p, budget: Math.max(lean.n + A.b, gem.n + A.g, plain + A.pl + Math.round(plain * A.pf)) });
}
/* the plain build: what a child thinks of first, with no trick (a flat bridge at the near cliff's height along the middle, a step a
   column where it must; stairs straight from the rabbit to the star; every gap in the rocks closed two high). It works; it is
   longer than the cheapest. The budget always has room for it (BBC_AS pl): the challenge is to make it work, the few-blocks star
   is the trick. Cells [x, y, z, block] */
function bbcPlain(L) {
  const o = [], T = (x, y) => { let z = BH - 1; while (z >= 0 && !bbSolid(L.w[bbI(x, y, z)])) z--; return z + 1; };
  const up = (x, y, h) => { for (let z = T(x, y); z < h; z++) o.push([x, y, z, L.blk]); };
  if (L.k == 'cross') {
    const [sx, sy, hl] = L.who[0], [gx, , hr] = L.goal;
    for (let x = sx + 3, i = 0, W = gx - sx - 5; x < gx - 2; x++, i++) up(x, sy, Math.max(hr - (W - i), Math.min(hr + (W - i), hl)));
  } else if (L.k == 'climb') {
    // (a hill on the way is stood on, and the stairs go on down from its top)
    const [rx, ry] = L.who[0], [sx, sy, H] = L.goal;
    let x = sx, y = sy, h = H;
    while (h > 1 && !(x == rx && y == ry)) {
      h = Math.max(h, T(x, y));
      up(x, y, h);
      if (Math.abs(rx - x) >= Math.abs(ry - y)) x += Math.sign(rx - x); else y += Math.sign(ry - y);
      h--;
    }
  } else {
    const Z = bbcStands(L.w, L), [x0, y0, x1, y1] = BBC_SPEC[L.id][1].rg;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if ((x == x0 || x == x1 || y == y0 || y == y1) && Z[bbcCol(x, y)] == 1) up(x, y, 3);
  }
  return o;
}
const bbcApply = (w, cells) => { for (const [x, y, z, v] of cells) w[bbI(x, y, z)] = v; return w; };

/* ---- the save (all new and optional; an older save has none of them): S.bb.cx {id: star bits}, cb {id[~gv]: fewest blocks},
   casu (Auto's step up, 0-3), casf {c, n} failed tests in a row on a challenge ---- */
function bbcS() {
  const b = bbS(), ok = id => Object.prototype.hasOwnProperty.call(BBC_SPEC, id), num = (v, a, z) => (Number.isFinite(+v) ? Math.max(a, Math.min(z, Math.floor(+v))) : 0);
  const ob = o => (o && typeof o == 'object' && !Array.isArray(o) ? o : {});
  if (b.cx != null) { const o = ob(b.cx); b.cx = {}; for (const k in o) if (ok(k) && num(o[k], 0, 7)) b.cx[k] = num(o[k], 0, 7); if (!Object.keys(b.cx).length) delete b.cx; }
  if (b.cb != null) { const o = ob(b.cb); b.cb = {}; for (const k in o) { const [id, g] = k.split('~'); if (ok(id) && (g == null || g == '1' || g == '2') && num(o[k], 1, 999)) b.cb[k] = num(o[k], 1, 999); } if (!Object.keys(b.cb).length) delete b.cb; }
  if (b.casu != null) { const u = num(b.casu, 0, 3); if (u) b.casu = u; else delete b.casu; }
  if (b.casf != null) { const f = ob(b.casf); if (ok(f.c) && num(f.n, 1, 99)) b.casf = { c: f.c, n: num(f.n, 1, 99) }; else delete b.casf; }
  return b;
}
const bbcBits = id => { const b = bbS().cx; return b && b[id] > 0 ? b[id] & 7 : 0; };
const bbcStars = id => bbcBitsN(bbcBits(id));
const bbcBest = (id, gv = bbcGv()) => { const b = bbS().cb; return (b && b[gv ? id + '~' + gv : id]) || 0; };
const bbcDone = g => BBC_IDS.slice(g * BBC_PER, g * BBC_PER + BBC_PER).filter(id => bbcBits(id)).length;
const bbcGOpen = g => g <= 0 || bbcDone(g - 1) >= BB_OPEN_AT || bbcDone(g) > 0;
// a challenge is open when its group is open and it is the group's first, or one before it (or itself, or a later one) is done
function bbcOpen(id) {
  const i = BBC_IDS.indexOf(id), g = Math.floor(i / BBC_PER), f = g * BBC_PER;
  if (i < 0 || !bbcGOpen(g)) return false;
  if (i <= f) return true;
  for (let j = i - 1; j < f + BBC_PER; j++) if (bbcBits(BBC_IDS[j])) return true;
  return false;
}
// Auto after a test: three failed tests in a row on a challenge step the help up (from the next visit); a pass on the first test steps it down
function bbcAsNote(id, ok, first) {
  const b = bbcS();
  let u = b.casu | 0;
  if (!ok) {
    const n = b.casf && b.casf.c == id ? b.casf.n + 1 : 1;
    if (n >= 3) { u++; delete b.casf; } else b.casf = { c: id, n };
  } else { delete b.casf; if (first) u--; }
  u = Math.max(0, Math.min(3, u));
  if (u) b.casu = u; else delete b.casu;
}

/* ---- pictures (SVG in the --a-* roles; no words) ---- */
const BBC_PIC = {
  // a gem (40 x 40)
  gem: () => ghShad(20, 37, 10, 2) + ghP('M8 15L14 6H26L32 15L20 34Z', 'c2') + ghP('M9 15L14.5 7H25.5L31 15L20 32Z', 'c') + ghP('M9 15H31L20 32Z', 'c2', .5) +
    ghP('M14.5 7L17 15H23L25.5 7Z', 'c1') + ghE(15, 10, 2.6, 1.3, 'w', .8, -30),
  // the star the rabbit climbs to (40 x 40)
  star: () => ghP('M20 3L25 14L37 15L28 23L31 35L20 29L9 35L12 23L3 15L15 14Z', 'y2') + ghP('M20 6L24.2 15.4L34 16.4L26.6 23L29 32.6L20 27.6L11 32.6L13.4 23L6 16.4L15.8 15.4Z', 'y') + ghE(16, 14, 3, 1.6, 'w', .7, -30),
  // a block (the budget, the few-blocks star; 40 x 40)
  blk: () => ghP('M20 5L35 13L20 21L5 13Z', 'n1') + ghP('M5 13L20 21V36L5 28Z', 'n2') + ghP('M35 13L20 21V36L35 28Z', 'n3') + ghL('M20 5L35 13L20 21L5 13ZM20 21V36', 'k2', 1, .35),
  // the fail cards (120 x 90): two cliffs and a gap, the animal at the edge
  gap: () => ghR(0, 50, 44, 40, 4, 'g2') + ghR(0, 46, 44, 8, 3, 'g') + ghR(80, 50, 40, 40, 4, 'g2') + ghR(80, 46, 40, 8, 3, 'g') + ghR(44, 80, 36, 10, 0, 'b1', .8) +
    ghL('M48 74Q54 70 60 74T72 74', 'b', 2.4, .8) + ghC(34, 34, 10, 'p2') + ghC(33, 33, 9, 'p') + ghC(36, 31, 1.6, 'k') + ghL('M62 30V58M55 51L62 58L69 51', 'r', 4) +
    ghL('M50 20L74 44M74 20L50 44', 'r', 5, .9),
  // a step too tall: the animal, a tall wall, an arrow up crossed out
  high: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(0, 66, 120, 8, 3, 'g') + ghR(60, 20, 30, 50, 3, 'n2') + ghR(60, 20, 30, 7, 3, 'n1') + ghL('M60 45H90', 'n3', 1.4) +
    ghC(32, 54, 10, 'p2') + ghC(31, 53, 9, 'p') + ghC(35, 51, 1.6, 'k') + ghL('M44 40V12M37 19L44 12L51 19', 'y2', 4) + ghL('M34 14L54 34M54 14L34 34', 'r', 5, .9),
  // a sheep out through a gap in the rocks
  out: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(8, 44, 26, 28, 5, 'e2') + ghR(76, 44, 36, 28, 5, 'e2') + ghR(8, 44, 26, 7, 4, 'e1') + ghR(76, 44, 36, 7, 4, 'e1') +
    ghL('M28 76H88M80 69L88 76L80 83', 'r', 4) + ghC(56, 58, 11, 'w2') + ghC(55, 57, 10, 'w') + ghC(63, 55, 5, 'e2') + ghC(64, 54, 1.4, 'k'),
  // a wall one block high: the sheep hops over it
  low: () => ghR(0, 70, 120, 20, 3, 'g2') + ghR(48, 56, 24, 16, 3, 'n2') + ghR(48, 56, 24, 5, 3, 'n1') + ghL('M24 66Q60 0 96 66', 'r', 3, .9) + ghL('M90 56L96 66L86 64', 'r', 3, .9) +
    ghC(60, 28, 11, 'w2') + ghC(59, 27, 10, 'w') + ghC(67, 25, 5, 'e2') + ghC(68, 24, 1.4, 'k'),
};
const bbcPic = (k, cls, vb) => `<svg class="art ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${BBC_PIC[k]()}</svg>`;
const BBC_WHYVB = '0 0 120 90';

/* ---- the play screen's cards: the task (its kind, the two skill stars to aim for: the gem and the block count), Go! and the why ---- */
function bbcTaskHtml(K) {
  const k = K.L.k, Kd = BBC_KIND[k], b = bbcBits(K.id), on = m => (b & m ? ' on' : '');
  return `<div class="bb-task bb-ctask" id="bbtask"><p class="bb-tt"><span class="bb-tm">${ico(Kd[1], 22)}${esc(Kd[0])}</span>` +
    (BB_W2 ? `<span>${esc(BB_W2T[k])} ${esc(BB_W2T.rule)}</span>` : '') +
    `<span class="bb-cst" aria-hidden="true"><i class="bb-cs2${on(2)}">${bbcPic('gem', 'bb-csti', '0 0 40 40')}</i>` +
    `<i class="bb-cs3${on(4)}">${bbcPic('blk', 'bb-csti', '0 0 40 40')}<b>${K.par}</b></i></span></p></div>`;
}
const bbcGoHtml = () => `<button class="btn primary bb-cgo" id="bbcgo" aria-disabled="false">${ico('play', 30)}<span>Go!</span></button><div class="bb-why" id="bbwhy" hidden></div>`;

/* ---- the menu's section: the four groups of challenges as picture cards (60-blocks.js bbMenu puts it under the hero) ---- */
function bbcMenuHtml() {
  bbcS();
  const all = BBC_IDS.reduce((a, id) => a + bbcStars(id), 0);
  const card = (id, i) => {
    const ok = bbcOpen(id), sv = bbcStars(id), b = bbcBits(id), K = BBC_KIND[BBC_SPEC[id][0]], best = bbcBest(id);
    return `<button class="bb-bp bb-cx${ok ? '' : ' lock'}${sv ? ' done' : ''}" data-cx="${id}" aria-label="${esc((i % BBC_PER + 1) + '. ' + K[0] + (ok ? ', ' + sv + ' of 3 stars' : ', locked'))}">` +
      `<span class="bb-bpic"><canvas width="200" height="150" data-cxc="${id}" aria-hidden="true"></canvas>${ok ? '' : `<span class="bb-lk">${ico('lock', 26)}</span>`}</span>` +
      `<span class="bb-bpn">${i % BBC_PER + 1}. ${esc(K[0])}</span><span class="bb-bm" aria-hidden="true">${ico(K[1], 18)}` +
      `<i class="bb-cxg${b & 2 ? ' on' : ''}">${bbcPic('gem', 'bb-cxi', '0 0 40 40')}</i><i class="bb-cxg${b & 4 ? ' on' : ''}">${bbcPic('blk', 'bb-cxi', '0 0 40 40')}</i></span>` +
      (ok ? `<span class="bb-bps">${UI.stars(sv, 3, 20)}${best ? `<span>${best} blocks</span>` : ''}</span>` : '') + '</button>';
  };
  const grp = (c, g) => {
    const open = bbcGOpen(g), n = bbcDone(g), ids = BBC_IDS.slice(g * BBC_PER, g * BBC_PER + BBC_PER);
    return `<div class="bb-chap bb-cchap s-${c.id}${open ? '' : ' lock'}" data-cxg="${g}"><h3 class="bb-chh"><span class="bb-chi">${ico(open ? c.ico : 'lock', 24)}</span>` +
      `<span class="bb-cht"><b>${esc(c.n)}</b></span><span class="bb-chn">${n}/${BBC_PER}</span></h3>` +
      `<div class="bb-bpg">${ids.map((id, j) => card(id, g * BBC_PER + j)).join('')}</div></div>`;
  };
  return `<section class="bb-sec bb-csec"><h2>${ico('target', 28)}<span>Challenge</span><span class="bb-sc" aria-label="${all} of ${BBC_IDS.length * 3} stars">${ico('star', 20, 'ic-star')}${all}/${BBC_IDS.length * 3}</span></h2>` +
    BB_CHS.slice(0, BBC_NG).map(grp).join('') + '</section>';
}
// the cards' taps and pictures (jobs: the menu draws one picture a frame)
function bbcMenuWire(jobs) {
  for (const b of $$('[data-cx]')) b.onclick = () => {
    const id = b.dataset.cx;
    if (!bbcOpen(id)) { SFX.wrong(); anim(b, 'sad'); return; }
    if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; }
    SFX.whoosh();
    blockBuilder('c:' + id);
  };
  for (const c of $$('[data-cxc]')) jobs.push(() => bbcMini(c, c.dataset.cxc));
  for (let g = 0; g < BBC_NG; g++) { // each group's row starts at its next challenge
    const nx = BBC_IDS.find((id, i) => Math.floor(i / BBC_PER) == g && bbcOpen(id) && !bbcBits(id)), card = nx && nx != BBC_IDS[g * BBC_PER] && $(`[data-cx="${nx}"]`);
    if (card && card.parentNode) card.parentNode.scrollLeft = Math.max(0, card.offsetLeft - card.parentNode.offsetLeft - 24);
  }
}
// a challenge's picture: its ground, the animals' spot, the goal and the gem marked
function bbcMini(cv, id) {
  const L = bbcGen(id, bbcGv()), cells = [], [x0, y0, x1, y1] = L.zone;
  for (let n = 0; n < L.w.length; n++) { const v = L.w[n], x = n % BW, y = Math.floor(n / BW) % BD; if (v && x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1) cells.push([x, y, Math.floor(n / (BW * BD)), v]); }
  bbMini(cv, cells, { after: (E, x) => { for (const [k, q] of [[L.k == 'climb' ? 'star' : '', L.goal], ['gem', L.k == 'pen' ? null : L.gem]]) if (k && q) bbcStamp(x, k, E.proj(q[0] + .5, q[1] + .5, q[2] + .5), E.a() * 1.1); } });
}

/* ---- the canvas pictures of the scene (made once per kind and size, then stamped) ---- */
const BBC_SPR = {};
function bbcSprite(k, px) {
  const key = k + px;
  if (BBC_SPR[key]) return BBC_SPR[key];
  const c = bbCanvas(px), x = c.getContext('2d'), s = px / 40;
  x.scale(s, s);
  const P = (d, t, a = 1) => { x.globalAlpha = a; x.fillStyle = bbCol(t); x.fill(new Path2D(d)); };
  if (k == 'star') {
    P('M20 2L25.4 13.6L38 15L28.6 23.6L31.4 36L20 29.6L8.6 36L11.4 23.6L2 15L14.6 13.6Z', 'orange');
    P('M20 5.4L24.4 15L34.6 16.2L27 23.2L29.2 33.2L20 28L10.8 33.2L13 23.2L5.4 16.2L15.6 15Z', 'yellow');
    P('M12 15.6L15.6 15L20 5.4L18.4 15.8Z', 'white', .55);
  } else {
    P('M7 15L13.6 5H26.4L33 15L20 35Z', 'blue-2');
    P('M8.6 15L14.4 6.6H25.6L31.4 15L20 32.6Z', 'aqua');
    P('M8.6 15H31.4L20 32.6Z', 'blue-1', .7);
    P('M14.4 6.6L17 15H23L25.6 6.6Z', 'white', .55);
  }
  x.globalAlpha = 1;
  return (BBC_SPR[key] = c);
}
const bbcStamp = (x, k, p, sz) => { x.drawImage(bbcSprite(k, Math.max(32, Math.min(160, Math.round(sz / 16) * 16))), p[0] - sz / 2, p[1] - sz / 2, sz, sz); };

/* ---- the play screen's part (blockBuilder in 60-blocks.js makes it with the scene's own helpers) ----
   K: {L, lean, gem, par, budget}; api: {x (the overlay canvas), outline(i, j, k, fill, stroke, solid, lw), say(t, kind, ms), hint(sel), after(), dpr()} */
function bbcPlay(E, K, api) {
  const L = K.L, A = BBC_AS[K.as], id = L.id, P = { fails: 0, tests: 0, hints: 0, test: null, fail: null, no: null, got: 0, won: 0 };
  E.chal = K;
  E.side = false;
  E.tool = 'build';
  E.sel = L.blk;
  // the view opens on the challenge's area, close enough to tap
  E.home = () => {
    const [x0, y0, x1, y1] = L.zone, wx = x1 - x0 + 1, wy = y1 - y0 + 1, hz = Math.max(L.goal ? L.goal[2] : 3, L.gem ? L.gem[2] : 3) + 1;
    const fit = Math.min(.9 * E.W / (wx + wy), .78 * E.H / ((wx + wy) / 2 + hz));
    E.F = [(x0 + x1 + 1) / 2, (y0 + y1 + 1) / 2, hz / 2];
    E.zoom = Math.max(24 * E.dpr, Math.min(fit, 46 * E.dpr)) / E.a0;
    E.clamp();
  };
  // the walkers: small models that stand still until Go!
  const put = () => { E.animals = L.who.map(([x, y, z, k], i) => ({ k, x, y, z, fx: x, fy: y, fz: z, tx: x, ty: y, tz: z, hop: 1, t: 1, dir: 1, ph: i * 1.7, scr: 1 })); };
  put();
  const left = () => K.budget - bbcUsed(E.w, L);
  P.left = left;
  // can these cells be built (inside the area, not on a marked spot, and blocks left)?
  P.can = cells => {
    if (P.test) return { kind: 'none' };
    const bad = cells.find(([a, b, z]) => !bbcFree(L, E.w, a, b, z));
    if (bad) return { kind: 'cno', at: bad.slice(0, 3) };
    if (cells.length > left()) return { kind: 'cnone' };
    return null;
  };
  const tap0 = E.tap;
  P.tap = (px, py) => {
    if (P.test) return { kind: 'none' };
    if (E.tool == 'break') { // only the child's own blocks can be taken back
      const h = E.hit(px, py, q => !q.ghost);
      if (!h) return { kind: 'none' };
      const n = bbI(h.i, h.j, h.k);
      if (!E.w[n] || E.w[n] == L.w[n]) return { kind: 'cno', at: [h.i, h.j, h.k], lock: 1 };
      return tap0(px, py);
    }
    const t = E.target(px, py);
    if (!t || t.high) return tap0(px, py);
    const no = P.can([[t.i, t.j, t.k]]);
    return no || tap0(px, py);
  };
  E.tap = P.tap;
  // the chip: blocks left (red when there are none)
  P.chip = () => {
    const n = left(), c = $('#bbcl'), b = $('#bbcln');
    if (b) b.textContent = String(n);
    if (c) { c.setAttribute('aria-label', n + ' blocks'); c.classList.toggle('none', n <= 0); }
    const g = $('#bbcgo');
    if (g) g.setAttribute('aria-disabled', P.test ? 'true' : 'false');
  };
  P.changed = () => { P.fail = null; const y = $('#bbwhy'); if (y) y.hidden = true; P.chip(); };
  // a refused tap: the spot pulses red; out of blocks the chip shakes and Break shines
  P.result = r => {
    if (r.kind == 'cno') { SFX.wrong(); P.no = { at: r.at, t: performance.now() }; return true; }
    if (r.kind == 'cnone') {
      SFX.wrong();
      const c = $('#bbcl');
      anim(c, 'sad');
      api.hint('#bbm-break');
      if (BB_W2) api.say(BB_W2T.none, 'try', 2400);
      return true;
    }
    return false;
  };
  /* Go!: the test, played out. The walkers follow the way the test found (one behind the other), the gem sparkles when taken;
     then a pass ends the challenge, a fail shows where and why and the walkers go back */
  P.go = () => {
    if (P.test || P.won) return;
    const r = bbcCheck(E.w, L), now = performance.now(), calm = bbCalm();
    P.tests++;
    P.fail = null;
    const y = $('#bbwhy');
    if (y) y.hidden = true;
    const q = r.paths.map((p, i) => { const s = p ? p.slice(1) : wander(i); return { p: s, all: [L.who[i].slice(0, 3)].concat(s), d: L.k == 'cross' ? i * .75 : 0 }; });
    P.test = { r, t0: now, q, back: 0 };
    SFX.whoosh();
    if (calm) for (const [i, an] of E.animals.entries()) { const p = q[i].p; if (p.length) { const e = p[p.length - 1]; Object.assign(an, { x: e[0], y: e[1], z: e[2], fx: e[0], fy: e[1], fz: e[2], tx: e[0], ty: e[1], tz: e[2], hop: 1 }); q[i].p = []; } }
    P.chip();
  };
  // a sheep that stays in walks a few steps about the pen (cosmetic: the way back and forth to a column next to it)
  const wander = i => {
    if (L.k != 'pen') return [];
    const Z = bbcStands(E.w, L), [x, y] = L.who[i], o = [];
    let c = [x, y];
    for (let s = 0; s < 4; s++) {
      const nb = BBC_D4.map(([dx, dy]) => [c[0] + dx, c[1] + dy]).filter(([a, b]) => a > 0 && b > 0 && a < BW - 1 && b < BD - 1 && Z[bbcCol(a, b)] == 1);
      if (!nb.length) break;
      c = nb[(i * 3 + s * 7) % nb.length];
      o.push([c[0], c[1], 1]);
    }
    return o;
  };
  // one frame of the test: each walker takes its next step when it has landed
  P.step = (dt, now) => {
    const T = P.test;
    if (!T) return;
    const t = (now - T.t0) / 1000;
    let busy = false;
    E.animals.forEach((an, i) => {
      const q = T.q[i];
      if (!q) return;
      if (an.hop < 1) { busy = true; return; }
      if (!q.p.length || t < q.d) { if (q.p.length) busy = true; return; }
      const [x, y, z] = q.p.shift(), p0 = E.proj(an.x + .5, an.y + .5, an.z), p1 = E.proj(x + .5, y + .5, z);
      Object.assign(an, { fx: an.x, fy: an.y, fz: an.z, tx: x, ty: y, tz: z, hop: 0, dir: Math.abs(p1[0] - p0[0]) > 1 ? Math.sign(p1[0] - p0[0]) : an.dir });
      if (!T.back && L.gem && L.k != 'pen' && x == L.gem[0] && y == L.gem[1] && z == L.gem[2] && !P.got) { P.got = 1; api.burst(L.gem, 'gem'); }
      busy = true;
    });
    if (busy) return;
    if (T.back) { P.test = null; P.got = 0; P.chip(); return; }
    if (T.done) return;
    T.done = 1;
    if (T.r.ok) { P.won = 1; api.win(T.r); return; }
    // the fail: where and why, in the scene and on the card; the walkers then go back to where they started
    P.fails++;
    bbcAsNote(id, false, false);
    save();
    P.fail = { at: T.r.fail.at, why: T.r.fail.why, t: now };
    [7, 4, 0].forEach((d, k) => tone(NOTE(72 + d), .16, k * .12, 'triangle', .05));
    const y = $('#bbwhy');
    if (y) {
      y.innerHTML = bbcPic(P.fail.why, 'bb-whyi', BBC_WHYVB) + (BB_W2 ? `<b>${esc(BB_W2T[P.fail.why])}</b>` : '');
      y.className = 'bb-why k-' + P.fail.why;
      y.hidden = false;
    }
    if (A.hint && P.fails >= A.hn && P.hints < A.hint) P.hints++;
    setTimeout(() => {
      if (BB !== E || P.test !== T) return;
      T.back = 1;
      E.animals.forEach((an, i) => {
        const home = L.who[i], q = T.q[i];
        if (bbCalm() || !q) { Object.assign(an, { x: home[0], y: home[1], z: home[2], fx: home[0], fy: home[1], fz: home[2], tx: home[0], ty: home[1], tz: home[2], hop: 1 }); if (q) q.p = []; }
        else { q.p = q.all.slice(0, -1).reverse(); q.d = 0; }
      });
      T.t0 = performance.now();
    }, bbCalm() ? 0 : 1500);
  };
  // the see-through blocks of help: the first blocks of the cheapest build that are not built yet
  const hints = () => {
    if (!P.hints) return [];
    return K.lean.cells.slice(0, P.hints).filter(c => !bbSolid(E.get(c[0], c[1], c[2]))); // (the same few: help never shows the whole build)
  };
  // the overlay: the star and the gem, the column at fault, a refused spot, the help's see-through blocks
  P.draw = now => {
    const x = api.x(), a = E.a(), calm = bbCalm(), bob = calm ? 0 : Math.sin(now / 420) * .08;
    for (const [k, q] of [['star', L.k == 'climb' ? L.goal : null], ['gem', L.k == 'pen' ? null : L.gem]]) {
      if (!q || (k == 'gem' && P.got) || (k == 'star' && P.won)) continue;
      bbcStamp(x, k, E.proj(q[0] + .5, q[1] + .5, q[2] + .45 + bob), a * (k == 'star' ? 1.15 : .9));
    }
    if (L.k == 'pen' && P.test && P.test.r.gem && !P.test.back) { const q = L.fl; bbcStamp(x, 'gem', E.proj(q[0] + .5, q[1] + .5, q[2] + 1.2 + bob), a * .7); }
    for (const c of hints()) {
      api.outline(c[0], c[1], c[2], bbA('white', .32), null, true);
      x.setLineDash([a * .18, a * .1]);
      api.outline(c[0], c[1], c[2], null, bbCol('white'), false, Math.max(1.5, a * .05));
      x.setLineDash([]);
    }
    if (P.fail) {
      const u = calm ? 1 : .55 + .45 * Math.sin((now - P.fail.t) / 160), [i, j, k] = P.fail.at;
      x.globalAlpha = .4 + .4 * u;
      api.outline(i, j, k, bbA('red', .35), bbCol('red'), false, Math.max(3, a * .1));
      x.globalAlpha = 1;
    }
    if (P.no && now - P.no.t < 700) {
      const [i, j, k] = P.no.at;
      x.globalAlpha = 1 - (now - P.no.t) / 700;
      api.outline(i, j, k, bbA('red', .25), bbCol('red'), false, Math.max(2, a * .07));
      x.globalAlpha = 1;
    }
  };
  P.quit = () => { if (!P.won && P.tests) save(); };
  return P;
}

/* ---- a passed challenge: stars by skill kept for good, the fewest blocks kept, coins for new stars, what opened ---- */
function bbcWin(K, r) {
  const L = K.L, id = L.id, b = bbcS(), bits = bbcRate(r, K.par), old = bbcBits(id), before = [0, 1, 2, 3].map(bbcGOpen), first = (BB && BB.chp && BB.chp.tests) == 1;
  const nb = old | bits, cx = b.cx = b.cx || {}, cb = b.cb = b.cb || {}, bk = L.gv ? id + '~' + L.gv : id, best0 = cb[bk] || 0;
  cx[id] = nb;
  if (BB && BB.chp) { BB.chp.won = 1; bbHalfSave(BB); }
  if (typeof xgRun == 'function') xgRun('blocks', bits); // HERO-XGAME: daily challenges
  if (!best0 || r.n < best0) cb[bk] = r.n;
  bbcAsNote(id, true, first);
  const coins = Math.max(0, bbcBitsN(nb) - bbcBitsN(old)) * 3 + 1;
  S.coins += coins;
  save();
  SFX.fanfare();
  if (S.voice) say(bbcBitsN(bits) == 3 ? 'Perfect build! Three stars!' : 'You built it!');
  const lines = [];
  BB_CHS.slice(0, BBC_NG).forEach((c, g) => { if (!before[g] && bbcGOpen(g)) lines.push(['map', `${esc(c.n)} is open!`]); });
  const i = BBC_IDS.indexOf(id), nx = BBC_IDS.find((q, j) => j > i && bbcOpen(q) && !bbcBits(q));
  if (nx && !lines.length) lines.push(['go', `Next: ${esc(bbcName(nx))}`]);
  if (BB_W2 && best0 && r.n < best0) lines.unshift(['trophy', esc(BB_W2T.best)]);
  let pic = '';
  try {
    const c = bbCanvas(360, 240), [x0, y0, x1, y1] = L.zone, cells = [];
    for (let n = 0; n < BB.w.length; n++) { const v = BB.w[n], x = n % BW, y = Math.floor(n / BW) % BD; if (v && x >= x0 && x <= x1 && y >= y0 && y <= y1) cells.push([x, y, Math.floor(n / (BW * BD)), v]); }
    bbMini(c, cells);
    pic = `<img class="bb-epic" src="${c.toDataURL()}" alt="${esc(bbcName(id))}">`;
  } catch (e) { pic = ''; }
  const on = k => (bits & k ? ' on' : ''), row = `<div class="bb-csr" aria-hidden="true"><span class="bb-csr1${on(1)}">${ico('check', 26)}</span>` +
    `<span class="bb-csr2${on(2)}">${bbcPic('gem', 'bb-csri', '0 0 40 40')}</span><span class="bb-csr3${on(4)}">${bbcPic('blk', 'bb-csri', '0 0 40 40')}<b>${K.par}</b></span></div>`;
  const o = GH.end('blocks', { win: true, title: 'Nice building!', stars: bbcBitsN(bits), pic: pic || undefined, extra: row,
    stats: [[String(r.n), 'blocks', 'blocks'], ['+' + coins, 'coins', 'coin']], lines,
    btns: NAV.end3({ again: 'bbre', next: nx ? 'bbnx' : '', home: 'bbls' }) });
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#bbnx')) o.querySelector('#bbnx').onclick = () => go(() => blockBuilder('c:' + nx));
  o.querySelector('#bbre').onclick = () => go(() => blockBuilder('c:' + id));
  o.querySelector('#bbls').onclick = () => go(() => { gtStop(); home(); });
  return o;
}
