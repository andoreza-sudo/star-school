// HERO-BB-PLAY: Block Builder's challenge bots, outside the test suite (like tools/hill-bots.js and tools/hop-bots.js). Run:
//   node tools/bb-bots.js [--as 0,1,2,3] [--gv 0] [--seeds 8] [challengeId ...]
// Plays every challenge (src/js/61d-bb-play.js: bbcGen, bbcCheck, bbcSolve, bbcLevel) with these bots and prints, per help
// level and length, what each passes and earns. A build is tested with the game's own test (bbcCheck); the budget (blocks left)
// is the game's own (bbcLevel): a bot can never place more. A challenge counts as passed by a bot with seeds when at least half pass.
//   rand   a child placing blocks anywhere in the challenge's area (a random column, on top) until the blocks run out, then Go!
//   fill   fills it up: one block on every column of the area, row after row from the animals' side, layer after layer, until the
//          blocks run out, then Go! (the child who "just builds a lot", or copies every spot it can see)
//   ghost  copies the help's see-through blocks: Go! at once; after each fail it builds the see-through blocks the help shows
//          (BBC_AS hint, from the hn-th fail); when the help shows no more it fills up as fill does
//   kid    a young child who knows the idea but not the trick: the plain build (a flat bridge at its cliff's height along the
//          middle; stairs straight up from the ground to the star; every gap in the rocks closed two high), sloppy: one block in 10
//          goes on a column next to where it meant, one in 12 is forgotten, a wall is sometimes built one high; after a fail it
//          builds on the column that pulses (the picture shows where), up to 8 tests, until the blocks run out
//   skill  the solver's builds (bbcSolve): the cheapest (few blocks), then the cheapest with the gem; stars over both tests
// Before HERO-BB-PLAY there are no challenges: the blueprints' see-through blocks are copied one by one and a build cannot fail
// (--before prints that table from the blueprint list).
const fs = require('fs'), path = require('path');
const files = ['60-blocks.js', '61d-bb-play.js'].map(f => path.join(__dirname, '..', 'src', 'js', f)).filter(f => fs.existsSync(f));
const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const S = { grade: 1, bb: {} }, GH = { reg() {}, bossRec: b => (b && typeof b == 'object' ? b : {}) };
const rng0 = function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; };
const NAMES = ['BBC_IDS', 'BBC_SPEC', 'BBC_AS', 'bbcGen', 'bbcCheck', 'bbcSolve', 'bbcLevel', 'bbcPlain', 'bbcRate', 'bbcBitsN', 'bbcUsed', 'bbcFree', 'bbcStands', 'bbcG', 'BBP', 'bbGoal', 'bbMake', 'bbFlat', 'BW', 'BD', 'BH', 'bbI', 'bbSolid'];
const A = new Function('S', 'GH', 'today', 'window', 'rng', src + ';return{' + NAMES.map(n => `${n}:typeof ${n}=='undefined'?null:${n}`).join(',') + '}')(S, GH, () => '2026-12-03', {}, rng0);
const AFTER = !!A.BBC_IDS;
const { BW, BD, BH, bbI, bbSolid } = A;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// a play of a challenge: the ground, the blocks left, build on top of a column (the game's Build tap: the cell over its top)
function play(K) {
  const L = K.L, w = L.w.slice();
  const top = (x, y) => { let z = BH - 1; while (z >= 0 && !bbSolid(w[bbI(x, y, z)])) z--; return z + 1; };
  const P = {
    K, L, w, tests: 0, best: 0,
    left: () => K.budget - A.bbcUsed(w, L),
    // a Build tap on column (x, y): false when the game refuses it (outside, a marked spot, no blocks left)
    build(x, y) { const z = top(x, y); if (P.left() <= 0 || !A.bbcFree(L, w, x, y, z)) return false; w[bbI(x, y, z)] = L.blk; return true; },
    put(x, y, z) { if (P.left() <= 0 || !A.bbcFree(L, w, x, y, z)) return false; if (z > 0 && !bbSolid(w[bbI(x, y, z - 1)])) return false; w[bbI(x, y, z)] = L.blk; return true; },
    test() { P.tests++; const r = A.bbcCheck(w, L); P.bits |= A.bbcRate(r, K.par); return r; },
    bits: 0, top,
  };
  return P;
}
const zoneCols = L => { const o = []; for (let y = L.zone[1]; y <= L.zone[3]; y++) for (let x = L.zone[0]; x <= L.zone[2]; x++) o.push([x, y]); return o; };
// the area's columns from the animals' side
const sweep = L => { const s = L.who[0], c = zoneCols(L); return c.sort((a, b) => (Math.abs(a[0] - s[0]) + Math.abs(a[1] - s[1])) - (Math.abs(b[0] - s[0]) + Math.abs(b[1] - s[1])) || a[1] - b[1] || a[0] - b[0]); };
const fillUp = P => { const cols = sweep(P.L); for (let layer = 0; layer < BH && P.left() > 0; layer++) { let any = false; for (const [x, y] of cols) if (P.left() > 0 && P.build(x, y)) any = true; if (!any) break; } };
const bots = {
  rand: seed => K => { const P = play(K), r = rng(seed), cols = zoneCols(K.L); for (let n = 0; n < 400 && P.left() > 0; n++) { const [x, y] = cols[Math.floor(r() * cols.length)]; P.build(x, y); } return [P, P.test()]; },
  fill: () => K => { const P = play(K); fillUp(P); return [P, P.test()]; },
  ghost: () => K => {
    const P = play(K), Ah = A.BBC_AS[K.as];
    let r = P.test(), fails = 0, hints = 0;
    while (!r.ok && P.tests < 12) {
      fails++;
      if (Ah.hint && fails >= Ah.hn && hints < Ah.hint) hints++;
      const shown = K.lean.cells.slice(0, hints).filter(c => !bbSolid(P.w[bbI(c[0], c[1], c[2])])); // (the game's own: the first few of the cheapest build)
      const before = A.bbcUsed(P.w, P.L);
      for (const [x, y, z] of hints ? shown : []) P.put(x, y, z);
      if (A.bbcUsed(P.w, P.L) == before) { fillUp(P); r = P.test(); break; }
      r = P.test();
    }
    return [P, r];
  },
  kid: seed => K => {
    const P = play(K), L = K.L, r = rng(seed), plan = kidPlan(L), cols = zoneCols(L);
    for (const [x, y, z] of plan) {
      if (P.left() <= 0) break;
      const u = r();
      if (u < 1 / 12) continue; // forgotten
      if (u < 1 / 12 + 1 / 10) { const [dx, dy] = [[1, 0], [-1, 0], [0, 1], [0, -1]][Math.floor(r() * 4)]; P.build(x + dx, y + dy); continue; } // next door
      if (L.k == 'pen' && z > P.top(x, y) && r() < 1 / 6) continue; // the wall's second block forgotten
      while (P.top(x, y) <= z && P.left() > 0 && P.build(x, y));
    }
    let t = P.test();
    while (!t.ok && P.tests < 8 && P.left() > 0) {
      const [x, y] = t.fail.at;
      // it builds on the column that pulses; a step too tall: on the column the animal stopped on
      let ok = false;
      if (t.fail.why == 'high' && L.k != 'climb') { const p = t.paths[0], e = p[p.length - 1]; ok = P.build(e[0], e[1]); }
      // (stairs: the picture shows a step too tall, so it puts a step on the column the rabbit stopped on; on the pulsing column,
      // the tall one, a block would only make it taller. Fixed in the difficulty follow-up: before, it tried that column first)
      // a step that leaves the one before it too tall gets a step under it too (back along the way it walked)
      else if (t.fail.why == 'high') {
        const p = t.paths[0], e = p[p.length - 1];
        ok = (e[0] != t.fail.at[0] || e[1] != t.fail.at[1]) && P.build(e[0], e[1]) || P.build(x, y);
        for (let i = p.length - 2; ok && i >= 0 && P.left() > 0; i--) { const [a, b] = p[i], [c, d] = p[i + 1]; if (P.top(c, d) - P.top(a, b) > 1) { if (!P.build(a, b)) break; } else break; }
      }
      else ok = P.build(x, y);
      if (!ok) { const near = cols.filter(([a, b]) => Math.abs(a - x) + Math.abs(b - y) == 1); for (const [a, b] of near) if (P.build(a, b)) { ok = true; break; } }
      t = P.test();
    }
    return [P, t];
  },
};
// the young child's plain build (cells to fill up to, [x, y, z] = the column built up to and including z)
function kidPlan(L) {
  const o = [], T = (x, y) => { let z = BH - 1; while (z >= 0 && !bbSolid(L.w[bbI(x, y, z)])) z--; return z + 1; };
  if (L.k == 'cross') { // flat at the near cliff's height, a step a column toward the far cliff where it must
    const [sx, sy, hl] = L.who[0], [gx, , hr] = L.goal;
    for (let x = sx + 3, i = 0, W = gx - sx - 5; x < gx - 2; x++, i++) { const z = Math.max(hr - (W - i), Math.min(hr + (W - i), hl)); if (T(x, sy) < z) o.push([x, sy, z - 1]); }
  } else if (L.k == 'climb') { // straight stairs from the star down toward the rabbit (along the longer way first)
    const [rx, ry] = L.who[0], [sx, sy, H] = L.goal;
    let x = sx, y = sy, h = H;
    while (h > 1 && !(x == rx && y == ry)) {
      if (T(x, y) < h) o.unshift([x, y, h - 1]);
      if (T(x, y) >= h) break;
      if (Math.abs(rx - x) >= Math.abs(ry - y)) x += Math.sign(rx - x); else y += Math.sign(ry - y);
      h--;
    }
  } else { // every gap in the rocks' ring closed, two high
    const Z = A.bbcStands(L.w, L), sp = A.BBC_SPEC[L.id][1], [x0, y0, x1, y1] = sp.rg;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if ((x == x0 || x == x1 || y == y0 || y == y1) && Z[y * BW + x] == 1) o.push([x, y, 2]);
  }
  return o;
}
// the solver's two builds, tested as a child would play them (the stars over both tests)
function skilled(K) {
  const P1 = play(K);
  for (const [x, y, z] of K.lean.cells) P1.put(x, y, z);
  const r1 = P1.test(), P2 = play(K);
  for (const [x, y, z] of K.gem.cells) P2.put(x, y, z);
  const r2 = P2.test();
  return { bits: P1.bits | P2.bits, n: r1.n, ok: r1.ok && r2.ok };
}
module.exports = { A, play, bots, kidPlan, skilled, AFTER };

if (require.main === module) {
  const arg = process.argv.slice(2), opt = k => { const i = arg.indexOf('--' + k); return i >= 0 ? arg[i + 1] : null; };
  if (!AFTER || arg.includes('--before')) {
    // before: the blueprints. Copying the see-through blocks one layer at a time always finishes a build; the only thing that
    // changes the stars is mistakes, and the app shows the right block in the palette after one: every bot that copies passes.
    console.log('Block Builder before HERO-BB-PLAY: blueprints only (copy the see-through blocks; a build can not fail)');
    console.log('blueprint | blocks | random taps on the ground finish it | copy nearest ghost | skilled');
    let n = 0;
    for (const bp of A.BBP) {
      const g = A.bbGoal(bp);
      console.log(bp.id.padEnd(12) + ' | ' + String(g.size).padStart(3) + ' | n/a (a tap off the see-through blocks is only a tip) | pass 3* | pass 3*');
      n++;
    }
    console.log(n + ' blueprints: every one passed by copying the see-through blocks (3 stars with no mistakes); nothing can be failed');
    return;
  }
  const levels = (opt('as') || '0,1,2,3').split(',').map(Number), gvs = (opt('gv') || '0').split(',').map(Number), NS = +(opt('seeds') || 8);
  const only = arg.filter((a, k) => !a.startsWith('--') && !(arg[k - 1] || '').startsWith('--'));
  const ids = A.BBC_IDS.filter(id => !only.length || only.includes(id)), NG = 4, HN = ['No help', 'Little help', 'Some help', 'Most help'];
  console.log('Block Builder challenge bots, HERO-BB-PLAY rules');
  for (const gv of gvs) for (const as of levels) {
    const P = { rand: 0, fill: 0, ghost: 0, kid: 0, skill: 0, s3: 0 }, KG = Array(NG).fill(0), KN = Array(NG).fill(0), ST = { rand: 0, fill: 0, ghost: 0, kid: 0 };
    console.log(`\nvariant ${gv}, help ${as} (${HN[as]}): challenge kind | cheapest / with gem / plain / budget / few-blocks star | random | fill | ghost | young child | skilled`);
    for (const id of ids) {
      const K = A.bbcLevel(id, gv, as), L = K.L, g = A.bbcG(id), plain = kidPlan(L).reduce((a, [x, y, z]) => { let t = BH - 1; while (t >= 0 && !bbSolid(L.w[bbI(x, y, t)])) t--; return a + Math.max(0, z - t); }, 0);
      let row = id + ' ' + L.k.padEnd(5) + ' ' + [K.lean.n, K.gem.n, plain, K.budget, K.par].map(v => String(v).padStart(2)).join('/');
      for (const b of ['rand', 'fill', 'ghost', 'kid']) {
        const ns = b == 'fill' || b == 'ghost' ? 1 : NS;
        let n = 0, st = 0;
        for (let k = 0; k < ns; k++) { const [Pl, r] = bots[b](1000 * A.BBC_IDS.indexOf(id) + 17 * k + 5)(K); n += r.ok ? 1 : 0; st += A.bbcBitsN(Pl.bits); if (b == 'kid') { KN[g]++; KG[g] += r.ok ? 1 : 0; } }
        if (n * 2 >= ns) P[b]++;
        ST[b] += st / ns;
        row += ' | ' + b + ' ' + n + '/' + ns;
      }
      const s = skilled(K), s3 = A.bbcBitsN(s.bits);
      P.skill += s.ok ? 1 : 0; P.s3 += s3 == 3 ? 1 : 0;
      console.log(row + ' | skilled ' + (s.ok ? 'pass ' + s.n + ' blocks ' : 'FAIL ') + s3 + '*');
    }
    const tag = 'variant ' + gv + ', help ' + as;
    console.log(`${tag}: passed (half the seeds or more) of ${ids.length}: random ${P.rand}, fill ${P.fill}, ghost ${P.ghost}, young child ${P.kid}, skilled ${P.skill} with 3 stars on ${P.s3}`);
    console.log(`${tag}: stars a challenge (mean): random ${(ST.rand / ids.length).toFixed(2)}, fill ${(ST.fill / ids.length).toFixed(2)}, ghost ${(ST.ghost / ids.length).toFixed(2)}, young child ${(ST.kid / ids.length).toFixed(2)}`);
    console.log(`${tag}: young child tests passed by group: ` + KN.map((n, g) => (n ? Math.round(KG[g] / n * 100) + '%' : '-')).join(' '));
  }
}
