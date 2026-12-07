// HERO-ART-PLAY: the Art Studio Challenge's bots, outside the test suite (like tools/rally-bots.js and tools/bb-bots.js). Run:
//   node tools/art-bots.js [--seeds 100] [--from 1] [--gv 0,1,2,3] [--as 0,1,2,3] [--bots none,mash,rand,kid,skill] [--before]
//   node tools/art-bots.js --calib [--seeds 300]      sets ACH_VT (prints the table for src/js/73c-art-play.js)
//   node tools/art-bots.js --mono [--seeds 400] [--from 1001]   every row of the young child on other seeds: only falls?
// Plays every level (src/js/73c-art-play.js: achGen, achScore, achRate, achLevel) with these bots and prints, per grade band and
// help level, the share of plays that pass each level (skill: the share with 3 stars). A painting is scored by the game's own
// achScore; peeks are the game's own count (ACH_AS pk), and the look's length is the level's (ACH_VT through achLevel).
//   none   taps Done at once
//   mash   one stamp on every square it can tap (the first stamp), then Done
//   rand   each square it can tap gets a random stamp half the time, then Done
//   kid    a child of the grade band (model below), the young child at Pre-K to 2nd: remembers blobs, not squares; slips; peeks when
//          it forgot something
//   skill  remembers everything, slips on 1 square in 400, never peeks
// The kid model (an assumption, not a measurement; tune it here, never in the game):
//   copy: the picture is blobs (same stamp, side by side). The load is each blob (1 + 0.25 a square after its first, more if
//     another stamp has its colour: 0.3) and the child holds K[gv] x sqrt(look / 5 s) of it; each blob is kept with chance
//     min(.98, (hold / load)^1.3). A kept blob: each square goes one square off with chance SLIP[gv]; a twin stamp is mixed up with
//     chance TWIN[gv]. A blob not kept: painted with the wrong stamp (45%), left out (30%), or the right stamp a square off (25%).
//     A peek (1.5 s) brings back each lost blob with chance min(.98, (0.6 hold / lost load)^1.3).
//   mirror: the child sees the half (with a look: remembers its blobs as in copy); it copies instead of mirroring with chance
//     FLIPC[gv] (x1.5 for both ways), and each square goes one off with chance MS[gv] + 0.012 x its distance from the line (x1.3
//     for both ways); a twin mix-up as copy. A peek fixes each mistake with chance .6 and a copied half with chance .8.
//   coord: each square on the list goes one off with chance CE[gv] (x2.2 with a label on every other line, x3.5 with labels
//     only at the ends: lab 2, 3), x and y swapped with chance CS[gv]; (x, y) counted from the top with chance CO[gv] for the
//     whole list. A peek (every square named) fixes each with chance .6. With a look the list is remembered: each item a load of
//     1.2, kept as a blob in copy; a lost item is left out (50%) or put one square off; a peek (the list again) as in copy.
//   count: each part (not the rest) counted right with chance 1 - CTE[gv] x its count, else one too many or too few; the rest
//     of the shape painted with the last stamp. A peek (the squares numbered) fixes each with chance .6. With a look the counts
//     are remembered: each a load of 1 + 0.2 a picture after its first, kept as a blob in copy; a lost count is one off (70%)
//     or two off; a peek (the counts again) as in copy.
//   frac: each part (not the rest) right with chance FR[den] - FG[gv] - 0.008 a square to count; else one square too many or
//     too few (60%) or another fraction (40%); the rest painted with the last stamp. A peek (the squares numbered) fixes each
//     with chance .5.
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'src', 'js', '73c-art-play.js');
const AFTER = fs.existsSync(f);
const src = AFTER ? fs.readFileSync(f, 'utf8') : '';
const S = { grade: 1 };
const rng0 = function rng(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; };
const NAMES = ['ACH_LV', 'ACH_AS', 'ACH_N', 'ACH_MAX', 'ACH_VT', 'achGen', 'achScore', 'achRate', 'achBitsN', 'achLevel', 'achAsBase', 'achGvOf', 'achAsNote', 'ART_W2', 'ART_W2T'];
const A = AFTER ? new Function('S', 'rng', 'location', src + ';return{' + NAMES.map(n => `${n}:typeof ${n}=='undefined'?null:${n}`).join(',') + '}')(S, rng0, undefined) : {};
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// the model's numbers by grade band (0 Pre-K/K, 1 1st-2nd, 2 3rd, 3 4th-6th)
const M = {
  K: [2.4, 3.0, 3.8, 4.6], SLIP: [.03, .025, .015, .012], TWIN: [.06, .05, .03, .03],
  FLIPC: [.06, .08, .05, .04], MS: [.035, .03, .02, .018],
  CE: [0, 0, .03, .025], CS: [0, 0, .02, .03], CO: [0, 0, 0, .06], CTE: [.02, .012, .008, .006],
  FR: { 2: .95, 3: .86, 4: .9, 5: .82, 6: .82, 8: .85 }, FG: [0, 0, .04, 0],
};
const nb4 = (L, i) => { const w = L.w, x = i % w, y = (i / w) | 0, o = []; if (x > 0) o.push(i - 1); if (x < w - 1) o.push(i + 1); if (y > 0) o.push(i - w); if (y < L.h - 1) o.push(i + w); return o; };
const tappable = L => L.reg ? L.reg.slice() : L.scope.slice();
// one square off: a tappable neighbour (the stamp moves there; the square it meant stays as it was)
function slipTo(L, P, i, v, r, ok) { const n = nb4(L, i).filter(ok); if (!n.length) return; P[n[Math.floor(r() * n.length)]] = v; }
// the blobs of a picture over the given squares: [{v, cells}]
function blobs(L, cells) {
  const seen = new Set(), out = [], set = new Set(cells);
  for (const i of cells) { if (!L.T[i] || seen.has(i)) continue; const v = L.T[i], q = [i], c = []; seen.add(i);
    while (q.length) { const j = q.pop(); c.push(j); for (const k of nb4(L, j)) if (set.has(k) && !seen.has(k) && L.T[k] == v) { seen.add(k); q.push(k); } }
    out.push({ v, cells: c }); }
  return out;
}
const twinOf = (L, v) => { const p = L.pal[v - 1]; const j = L.pal.findIndex((q, k) => k != v - 1 && q.c == p.c); return j < 0 ? 0 : j + 1; };
const otherStamp = (L, v, r) => { const o = L.pal.map((_, k) => k + 1).filter(k => k != v); return o.length ? o[Math.floor(r() * o.length)] : v; };
const given = L => { const P = new Int8Array(L.w * L.h); for (let i = 0; i < P.length; i++) if (L.giv[i]) P[i] = L.T[i]; return P; };

const bots = {
  none: () => L => ({ P: given(L), peeks: 0 }),
  mash: () => L => { const P = given(L); for (const i of tappable(L)) P[i] = 1; return { P, peeks: 0 }; },
  rand: seed => L => { const r = rng(seed * 31 + 7), P = given(L); for (const i of tappable(L)) if (r() < .5) P[i] = 1 + Math.floor(r() * L.pal.length); return { P, peeks: 0 }; },
  skill: seed => L => { const r = rng(seed * 17 + 3), P = given(L), ok = i => !L.giv[i] && (!L.reg || L.reg.includes(i));
    for (const i of L.scope) if (L.T[i]) { if (r() < .0025) slipTo(L, P, i, L.T[i], r, ok); else P[i] = L.T[i]; }
    return { P, peeks: 0 }; },
  kid: seed => L => kidPlay(L, rng(seed * 101 + 11)),
};
const keepOf = (hold, load) => Math.min(.98, Math.pow(hold / load, 1.3));
function kidPlay(L, r) {
  const gv = L.gv, P = given(L), ok = i => !L.giv[i] && (!L.reg || L.reg.includes(i));
  let peeks = 0;
  const hold = M.K[gv] * Math.sqrt(Math.max(.5, L.view || 5) / 5);
  if (L.k == 'copy') {
    const B = blobs(L, L.scope), load = b => 1 + .25 * (b.cells.length - 1) + (twinOf(L, b.v) ? .3 : 0);
    const all = B.reduce((a, b) => a + load(b), 0), keep = keepOf(hold, all);
    const lost = [];
    const paintKept = b => { const tw = twinOf(L, b.v), v = tw && r() < M.TWIN[gv] ? tw : b.v; for (const i of b.cells) { if (r() < M.SLIP[gv]) slipTo(L, P, i, v, r, ok); else P[i] = v; } };
    for (const b of B) { if (r() < keep) paintKept(b); else lost.push(b); }
    const guess = b => { const q = r(); if (q < .45) { const v = otherStamp(L, b.v, r); for (const i of b.cells) P[i] = v; } else if (q < .75) {} else for (const i of b.cells) slipTo(L, P, i, b.v, r, ok); };
    let left = lost.slice();
    while (left.length && peeks < L.pk) {
      peeks++; const ll = left.reduce((a, b) => a + load(b), 0), k2 = keepOf(.6 * hold, ll), still = [];
      for (const b of left) { if (r() < k2) paintKept(b); else still.push(b); } left = still;
    }
    for (const b of left) guess(b);
  } else if (L.k == 'mirror' || L.k == 'mirror2') {
    const two = L.k == 'mirror2', hz = L.ax == 'h', w = L.w, h = L.h, hw = Math.floor(w / 2), odd = w % 2, hh = h / 2;
    const src = i => { const x = i % w, y = (i / w) | 0; return two ? (y < hh ? y : h - 1 - y) * w + (x < hw ? x : w - 1 - x) : hz ? (h - 1 - y) * w + x : y * w + (w - 1 - x); };
    const slide = i => { const x = i % w, y = (i / w) | 0; return two ? (y % hh) * w + (x % hw) : hz ? (y - hh) * w + x : y * w + (x - hw - odd); };
    let flip = r() < M.FLIPC[gv] * (two ? 1.5 : 1), care = 1;
    // a half from memory (a look first): its blobs, kept as in copy; a lost blob is guessed (wrong stamp, left out, a square off)
    const givCells = []; for (let i = 0; i < L.w * L.h; i++) if (L.giv[i]) givCells.push(i);
    const B = blobs(L, givCells), of = new Map(); B.forEach((b, k) => b.cells.forEach(i => of.set(i, k)));
    const load = b => 1 + .25 * (b.cells.length - 1) + (twinOf(L, b.v) ? .3 : 0);
    const all = B.reduce((a, b) => a + load(b), 0);
    const lost = new Map(); // blob -> how it is guessed (0 wrong stamp, 1 left out, 2 a square off)
    if (L.view > 0) { const keep = keepOf(hold, all); B.forEach((b, k) => { if (r() >= keep) lost.set(k, r() < .45 ? 0 : r() < .55 ? 1 : 2); }); }
    const wrongV = new Map(); B.forEach((b, k) => wrongV.set(k, otherStamp(L, b.v, r)));
    const half = () => {
      for (const i of L.scope) P[i] = 0;
      let errs = 0;
      for (const i of L.scope) {
        const x = i % w, y = (i / w) | 0, s0 = flip ? slide(i) : src(i), v0 = L.T[s0];
        if (!v0) continue;
        const k = of.get(s0), g = lost.get(k);
        if (g === 1) continue;
        const dist = two ? Math.min(Math.abs(x - (w - 1) / 2), Math.abs(y - (h - 1) / 2)) : hz ? Math.abs(y - (h - 1) / 2) : Math.abs(x - (w - 1) / 2);
        const tw = twinOf(L, v0); let v = g === 0 ? wrongV.get(k) : tw && r() < M.TWIN[gv] * care ? tw : v0;
        if (g === 2 || r() < (M.MS[gv] + .012 * dist) * (two ? 1.3 : 1) * care) { slipTo(L, P, i, v, r, ok); errs++; } else { P[i] = v; if (v != L.T[i]) errs++; }
      }
      return errs || flip || lost.size;
    };
    let wrong = half();
    while (wrong && peeks < L.pk) {
      peeks++;
      if (flip && r() < .8) flip = false;
      const ll = [...lost.keys()].reduce((a, k) => a + load(B[k]), 0), k2 = ll ? keepOf(.6 * hold, ll) : 1;
      for (const k of [...lost.keys()]) if (r() < k2) lost.delete(k);
      care *= .4; wrong = half();
    }
  } else if (L.k == 'coord') {
    const w = L.w, h = L.h, top = L.xy && r() < M.CO[gv];
    // with a look: which items of the list are remembered (a lost one is left out or put one square off)
    const items = L.chips.map(c => ({ c, lost: false }));
    if (L.view > 0) {
      const keep = keepOf(hold, 1.2 * items.length); for (const it of items) it.lost = r() >= keep;
      let left = items.filter(it => it.lost);
      while (left.length && peeks < L.pk) { peeks++; const k2 = keepOf(.6 * hold, 1.2 * left.length); for (const it of left) if (r() < k2) it.lost = false; left = left.filter(it => it.lost); }
    }
    const errs = [];
    for (const it of items) {
      const [i, v] = it.c;
      if (it.lost) { if (r() < .5) continue; const n = nb4(L, i); P[n[Math.floor(r() * n.length)]] = v; continue; }
      let x = i % w, y = (i / w) | 0;
      if (top) y = h - 1 - y;
      if (r() < M.CS[gv] && x < h && y < w) { const t = x; x = y; y = t; }
      let j = y * w + x;
      if (r() < M.CE[gv] * [1, 1, 2.2, 3.5][L.lab || 1]) { const n = nb4(L, j); j = n[Math.floor(r() * n.length)]; }
      P[j] = v; if (j != i) errs.push([i, j, v]);
    }
    // without a look, a peek names every square: each wrong square fixed with chance .6
    if (!(L.view > 0) && errs.length && peeks < L.pk) { peeks++; for (const e of errs) if (r() < .6) { if (!L.T[e[1]]) P[e[1]] = 0; P[e[0]] = e[2]; } }
  } else { // count, frac: the parts counted, the rest of the shape the last stamp
    const own = L.parts.slice(0, -1);
    // count with a look: which counts are remembered (a load of 1 + 0.2 a picture after the first); a lost one is one off (70%)
    // or two off; a peek (the counts again) brings each back as in copy
    const lost = own.map(() => false);
    if (L.view > 0) {
      const ld = p => 1 + .2 * (p.c - 1), keep = keepOf(hold, own.reduce((a, p) => a + ld(p), 0)); own.forEach((p, j) => { lost[j] = r() >= keep; });
      while (lost.some(Boolean) && peeks < L.pk) { peeks++; const k2 = keepOf(.6 * hold, own.reduce((a, p, j) => a + (lost[j] ? ld(p) : 0), 0)); own.forEach((p, j) => { if (lost[j] && r() < k2) lost[j] = false; }); }
    }
    const cnt = own.map((p, j) => {
      if (lost[j]) return Math.max(0, p.c + (r() < .5 ? -1 : 1) * (r() < .7 ? 1 : 2));
      if (L.k == 'count') { if (r() < 1 - M.CTE[gv] * p.c) return p.c; return Math.max(0, p.c + (r() < .5 ? -1 : 1)); }
      if (r() < (M.FR[p.d] || .8) - M.FG[gv] - .008 * p.c) return p.c; if (r() < .6) return Math.max(0, p.c + (r() < .5 ? -1 : 1));
      const d2 = [2, 3, 4, 5, 6, 8].filter(d => L.n % d == 0 && d != p.d); const d = d2.length ? d2[Math.floor(r() * d2.length)] : p.d; return Math.max(1, Math.round(L.n * p.a / d)); });
    if (!(L.view > 0) && cnt.some((c, j) => c != own[j].c) && peeks < L.pk) { peeks++; for (let j = 0; j < cnt.length; j++) if (cnt[j] != own[j].c && r() < (L.k == 'count' ? .6 : .5)) cnt[j] = own[j].c; }
    const cells = L.reg.slice().sort(() => r() - .5); let k = 0;
    own.forEach((p, j) => { for (let m = 0; m < cnt[j] && k < cells.length; m++) P[cells[k++]] = p.v; });
    const last = L.parts[L.parts.length - 1].v; while (k < cells.length) P[cells[k++]] = last;
  }
  return { P, peeks };
}

// boards are made once per grade band, level and seed (achGen's dice do not depend on the help level), then given each help level
const CACHE = new Map();
function board(gv, lv, as, seed) {
  const key = gv + ':' + lv + ':' + seed;
  let B = CACHE.get(key); if (B === undefined) { B = A.achGen(gv, lv, seed, 3); CACHE.set(key, B); }
  if (!B) return null;
  const L0 = A.achLevel(gv, lv, as);
  return Object.assign({}, B, { as, view: L0.view, pk: L0.pk, bar: L0.bar });
}
// one play: [passed, bits, score]
function play(gv, lv, as, kind, seed) {
  const L = board(gv, lv, as, seed);
  if (!L) return null;
  const { P, peeks } = bots[kind](seed)(L), sc = A.achScore(L, P), b = A.achRate(sc, peeks);
  return [sc.pass, b, sc.s];
}
// the share (%) of n plays from seed s0 that pass (skill: with 3 stars)
const rate = (gv, lv, as, kind, s0, n) => { let k = 0, m = 0; for (let s = s0; s < s0 + n; s++) { const q = play(gv, lv, as, kind, s); if (!q) continue; m++; if (kind == 'skill' ? A.achBitsN(q[1]) == 3 : q[0]) k++; } return m ? 100 * k / m : -1; };
module.exports = { A, AFTER, play, bots, M, rate, clear: () => CACHE.clear() };

// --calib: the young child's pass rate on each level with a look, by grade band and help level, near a straight line from TG[0]
// on the first level to TG[1] on the last (a higher line with more help), never above the level before (on these seeds). The
// grade's own help level first (Most for Pre-K to 2nd, Little for 3rd, none from 4th), then each level of help above it (on its
// own line: its lower bar can make a look a little shorter than with less help), then each below it (never a longer look than with
// more help). Looks from 2 s to 16 s in tenths of a second.
const TG = [[[80, 35], [85, 42], [90, 48], [95, 55]], [[80, 35], [85, 42], [90, 48], [95, 55]], [[82, 40], [88, 48], [92, 55], [95, 62]], [[85, 42], [88, 50], [92, 58], [95, 65]]];
const VMIN = 2, VMAX = 16, VSTEP = .1, DEF = [3, 3, 1, 0], MARGIN = 2;
function calib(seeds, gvs = [0, 1, 2, 3]) {
  const out = [], VT = A.ACH_VT, log = [];
  for (const gv of gvs) {
    const order = [DEF[gv]]; for (let a = DEF[gv] + 1; a <= 3; a++) order.push(a); for (let a = DEF[gv] - 1; a >= 0; a--) order.push(a);
    for (const as of order) {
      let prev = 101; const row = [];
      for (let lv = 0; lv < A.ACH_N; lv++) {
        const R = A.ACH_LV[gv][lv], want = TG[gv][as][0] + (TG[gv][as][1] - TG[gv][as][0]) * lv / (A.ACH_N - 1);
        if (!R.m) { VT[gv][as][lv] = 0; const p = rate(gv, lv, as, 'kid', 1, seeds); row.push(Math.round(p)); if (p > prev - MARGIN) log.push(`gv ${gv} help ${as} level ${lv + 1} (no look): ${p.toFixed(1)}%, the level before ${prev.toFixed(1)}%`); prev = Math.min(prev, p); continue; }
        const hi = as < DEF[gv] ? VT[gv][as + 1][lv] : VMAX; let best = null, lo = VMIN;
        // at least MARGIN points under the level before when a look allows it (so other seeds keep the order), else at most level
        for (const mg of [MARGIN, 0]) {
          for (let v = lo; v <= hi + 1e-9; v = Math.round((v + VSTEP) * 10) / 10) {
            VT[gv][as][lv] = v; const p = rate(gv, lv, as, 'kid', 1, seeds);
            if (p > prev - mg + 1e-9) break; // longer looks only pass more
            if (!best || Math.abs(p - want) < Math.abs(best[1] - want) - 1e-9) best = [v, p];
          }
          if (best) break;
          if (mg) log.push(`gv ${gv} help ${as} level ${lv + 1}: less than ${MARGIN} points under the level before`);
        }
        if (!best) { VT[gv][as][lv] = lo; best = [lo, rate(gv, lv, as, 'kid', 1, seeds)]; log.push(`gv ${gv} help ${as} level ${lv + 1}: ${best[1].toFixed(0)}% at ${lo} s, over the level before (${prev.toFixed(0)}%)`); }
        VT[gv][as][lv] = best[0]; row.push(Math.round(best[1]) + '@' + best[0]); prev = best[1];
      }
      out.push(`gv ${gv} help ${as}: ${row.join(' ')}`);
    }
  }
  return { out, log, VT };
}
// --mono: every row (young child, each grade band and help level) on other seeds; rises listed
function mono(seeds, from) {
  const bad = [];
  for (let gv = 0; gv < 4; gv++) for (let as = 0; as < 4; as++) {
    const row = []; for (let lv = 0; lv < A.ACH_N; lv++) row.push(rate(gv, lv, as, 'kid', from, seeds));
    for (let lv = 1; lv < A.ACH_N; lv++) if (row[lv] > row[lv - 1] + 1e-9) bad.push(`gv ${gv} help ${as} level ${lv + 1}: ${row[lv - 1].toFixed(1)} -> ${row[lv].toFixed(1)}`);
    console.log(`gv ${gv} help ${as}: ${row.map(v => v.toFixed(0)).join(' ')}`);
  }
  return bad;
}
if (require.main === module) {
  const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
  if (process.argv.includes('--calib')) {
    const { out, log, VT } = calib(+arg('seeds', 300), arg('gv', '0,1,2,3').split(',').map(Number));
    console.log(out.join('\n')); if (log.length) console.log('rises:\n' + log.join('\n'));
    console.log('const ACH_VT = ' + JSON.stringify(VT) + ';');
    process.exit(0);
  }
  if (process.argv.includes('--mono')) { const b = mono(+arg('seeds', 400), +arg('from', 1001)); console.log(b.length ? 'rises:\n' + b.join('\n') : 'every row only falls'); process.exit(0); }
  if (process.argv.includes('--before') || !AFTER) {
    console.log('BEFORE (v221): the Art Studio has no challenge. Every activity is free colouring: Done finishes any picture with');
    console.log('one piece coloured (a pack star needs a third of the pieces, or every square of a number picture). Nothing can be');
    console.log('failed, so every bot "passes" 100%: none (Done at once: refused until one piece is coloured, then kept), masher,');
    console.log('random, kid and skill alike. No levels, no help levels, no grade difference.');
    process.exit(0);
  }
  const seeds = +arg('seeds', 100), gvs = arg('gv', '0,1,2,3').split(',').map(Number), ass = arg('as', '0,1,2,3').split(',').map(Number);
  const bl = arg('bots', 'none,mash,rand,kid,skill').split(','), s0 = +arg('from', 1);
  const pad = (s, n) => String(s).padStart(n);
  console.log(`Art Challenge bots: ${seeds} seeds a level (seeds ${s0}-${s0 + seeds - 1}). Each row: % of plays passed on levels 1..12 (skill: % with 3 stars). Defaults: Pre-K-2nd Most help (3), 3rd Little (1), 4th-6th No help (0).`);
  for (const gv of gvs) for (const as of ass) {
    console.log(`\ngrade band ${gv} (${['Pre-K/K', '1st-2nd', '3rd', '4th-6th'][gv]}), help ${as} (${['No help', 'Little', 'Some', 'Most'][as]})${as == A.achAsBase([0, 1, 3, 5][gv]) ? ', the default' : ''}`);
    console.log('bot   ' + Array.from({ length: A.ACH_N }, (_, i) => pad('L' + (i + 1), 5)).join('') + '   all');
    for (const kind of bl) {
      const row = []; for (let lv = 0; lv < A.ACH_N; lv++) row.push(rate(gv, lv, as, kind, s0, seeds));
      console.log(kind.padEnd(6) + row.map(v => pad(Math.round(v), 5)).join('') + pad(Math.round(row.reduce((a, b) => a + b, 0) / row.length), 6));
    }
  }
}
