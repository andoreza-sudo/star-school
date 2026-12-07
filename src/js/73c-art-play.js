/* ---------- Art Studio Challenge, HERO-ART-PLAY (owner decision 2026-12-07: Art gameplay: "All I got to do is hold down the gas…
   hop… copy in blocks. Where's the gameplay? Why do I want to come back and play this again?") ----------
   In the artart part (tools/build.py PARTS), beside AART; its CSS is src/css/49d-art-play.css (artart too). Free drawing and
   colouring stay as they were (no fail, no score). Challenge, the fourth mode of the Art menu (AART.menuHTML), is a path of 12
   levels per grade band. Each level is a little mosaic on a grid of squares, painted with stamps (a colour, and for Pre-K to 2nd a
   shape: square, circle, triangle, star):
   - copy: the picture shows for a few seconds (the ring runs down), then hides; paint it from memory.
   - mirror: one half is painted; paint the other half as its mirror (mirror2, 4th to 6th: one corner, paint the other three). With
     a look, the given half hides too: remember it, then mirror it.
   - count: an outlined shape; paint this many squares of each stamp (pictures of the stamps; numerals from 1st), the whole shape.
   - frac: an outlined shape; paint each part as its fraction shows (1/2 and 1/2, 1/4 and 3/4 ...), the whole shape.
   - coord: paint the squares on the list (3rd: B3, rows from the top; 4th to 6th: (x, y) from the bottom left); the labels on the
     edges thin out (lab 2 every other line, lab 3 the ends only). With a look, the list hides: remember it.
   Score: copy, mirror and coord, the share of right squares among the squares painted in the picture or by the child (a blank
   picture scores 0; no stamp covers more than ACH_MAX of a picture, under every bar, so painting every square one stamp never passes), passed at the
   help level's bar; count and frac need every count exact (blank squares count against the parts).
   The why of a fail in pictures: the child's painting with every wrong square marked (wrong stamp, missed, extra), the picture,
   counts of each mark and a meter with the pass line; for count and frac the count of each part against what it should be.
   Stars (S.artc.g[gv].s, bits): 1 passed, 2 every square right, 4 no peek. The best score per level (S.artc.g[gv].b).
   Harder through the path (more squares, colours, blobs, twin stamps, thinner labels, shorter looks) and by grade band
   (gv 0 Pre-K/K: pictures only, a 3-wide board of squares at least 96 px, taps only; 1 1st-2nd; 2 3rd; 3 4th-6th).
   Help (No help, Little, Some, Most; from the grade: Most Pre-K to 2nd, Little 3rd, none from 4th; S.artc.asu steps it up after 2
   fails in a row on a level, down after a 3-star level): a longer look (ACH_VT), a lower pass bar, and on a count, fraction or
   list without a look peeks that number or name the squares. A level with a look has one peek at every help level.
   ACH_VT, the look of every level for every grade band and help level, is set with the young-child bot (tools/art-bots.js
   --calib) so no level is easier than the one before; tools/art-bots.js plays every level with five bots. */

/* ---- words: the new sentences wait for the owner (ART_W2 off: only existing words show; the pictures carry the why) ----
   Preview: ?artwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app
   or on app.whistlestoplearning.com (artW2Preview, as rlW2Preview in 63d-rally-play.js). */
var ART_W2 = false;
const ART_W2T = {
  look: 'Look closely!', now: 'Now paint it!',
  doMirror: 'Paint the other half like a mirror.', doMirror2: 'Paint the other corners like a mirror.',
  doCoord: 'Paint each square on the list.', doCoordM: 'Remember the list, then paint the squares.',
  doCount: 'Paint this many of each.', doFrac: 'Paint each part of the shape.',
  peek: 'Peek',
  failTitle: 'Not quite this time',
  wrong: 'Wrong color or shape', miss: 'Missed', extra: 'Not in the picture',
  bar: 'Get to the flag to pass.',
  countWhy: 'Count the squares again.',
  starPass: 'Passed', starAll: 'Every square right', starPeek: 'No peeking',
  sRight: 'right', sBest: 'best', sStars: 'stars',
};
function artW2Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]artwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && artW2Preview(location, typeof PLAY != 'undefined' && PLAY.on)) ART_W2 = true; } catch (e) {}
const achW = k => (ART_W2 ? ART_W2T[k] : '');

/* ---- help levels (0 No help ... 3 Most help): pk peeks, bar the pass line (share; count and frac need it exact), lab the steps of
   edge labels given back ---- */
const ACH_AS = [{ pk: 0, bar: .85, lab: 0 }, { pk: 1, bar: .85, lab: 0 }, { pk: 1, bar: .8, lab: 1 }, { pk: 2, bar: .75, lab: 2 }];
const ACH_MAX = .7; // in a scored picture no stamp covers more than this share, under every pass bar (so painting all one stamp never passes)
const ACH_PEEK = 1500; // a peek shows the help for this long (ms)
const achGvOf = g => { g = g == null ? 0 : +g; return g <= 0 ? 0 : g <= 2 ? 1 : g == 3 ? 2 : 3; };
const achAsBase = g => { g = g == null ? 0 : +g; return g <= 2 ? 3 : g == 3 ? 1 : 0; };

/* ---- the levels: per grade band, 12 rows. k kind; w, h the board; n squares (copy, coord: the picture; mirror: the squares to
   paint; count, frac: the shape); ch blobs; nc stamps; tw twin stamps (the same colour, another shape); ax 'h' a mirror top to
   bottom; m a look (the picture, the half, the counts or the list shows, then hides; its length is ACH_VT); ct the counts (count; the last part is the rest of the shape); fr the
   fractions (frac; the last part is the rest); lab the labels on the edges (coord: 2 every other line, 3 the ends); xy (x, y)
   names. The levels without a look come first: their difficulty is fixed, so the looks after them are set no easier. ---- */
const ACH_LV = [
  [ // gv 0: Pre-K and K (3 wide, every square 96 px or more, pictures only, taps only; mirrors top to bottom, like a pond)
    { k: 'count', w: 3, h: 3, n: 5, ct: [2] }, { k: 'mirror', ax: 'h', w: 3, h: 4, n: 4, ch: 3, nc: 3 },
    { k: 'copy', w: 3, h: 3, n: 3, ch: 2, nc: 2, m: 1 }, { k: 'count', w: 3, h: 3, n: 8, ct: [3, 2], m: 1 },
    { k: 'mirror', ax: 'h', w: 3, h: 4, n: 4, ch: 2, nc: 2, m: 1 }, { k: 'copy', w: 3, h: 3, n: 4, ch: 3, nc: 3, m: 1 },
    { k: 'copy', w: 3, h: 4, n: 5, ch: 3, nc: 3, tw: 1, m: 1 }, { k: 'count', w: 3, h: 4, n: 11, ct: [4, 3, 2], m: 1 },
    { k: 'mirror', ax: 'h', w: 3, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'copy', w: 3, h: 4, n: 6, ch: 4, nc: 4, tw: 1, m: 1 },
    { k: 'copy', w: 3, h: 4, n: 7, ch: 4, nc: 4, tw: 1, m: 1 }, { k: 'copy', w: 3, h: 4, n: 7, ch: 5, nc: 4, tw: 2, m: 1 },
  ],
  [ // gv 1: 1st and 2nd
    { k: 'count', w: 4, h: 4, n: 8, ct: [3, 2] }, { k: 'mirror', w: 4, h: 4, n: 4, ch: 2, nc: 2 },
    { k: 'copy', w: 4, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'count', w: 4, h: 4, n: 12, ct: [5, 4], m: 1 },
    { k: 'mirror', w: 4, h: 4, n: 5, ch: 3, nc: 3, m: 1 }, { k: 'copy', w: 4, h: 4, n: 6, ch: 4, nc: 3, tw: 1, m: 1 },
    { k: 'copy', w: 4, h: 5, n: 7, ch: 4, nc: 4, tw: 2, m: 1 }, { k: 'mirror', w: 6, h: 4, n: 6, ch: 4, nc: 4, tw: 2, m: 1 },
    { k: 'count', w: 4, h: 4, n: 15, ct: [6, 4, 3], m: 1 }, { k: 'copy', w: 5, h: 5, n: 8, ch: 4, nc: 4, tw: 2, m: 1 },
    { k: 'mirror', w: 6, h: 4, n: 8, ch: 5, nc: 4, tw: 2, m: 1 }, { k: 'copy', w: 6, h: 5, n: 11, ch: 5, nc: 4, tw: 2, m: 1 },
  ],
  [ // gv 2: 3rd (squares only; B3 names, labels thinning out; fractions of a shape)
    { k: 'frac', w: 5, h: 5, n: 8, fr: [[1, 2]] }, { k: 'frac', w: 5, h: 5, n: 12, fr: [[1, 4], [1, 2]] },
    { k: 'coord', w: 5, h: 5, n: 6, ch: 3, nc: 3, lab: 3 }, { k: 'coord', w: 5, h: 5, n: 4, ch: 3, nc: 3, lab: 2, m: 1 },
    { k: 'mirror', w: 6, h: 6, n: 8, ch: 4, nc: 4, m: 1 }, { k: 'copy', w: 6, h: 5, n: 9, ch: 5, nc: 4, m: 1 },
    { k: 'coord', w: 5, h: 5, n: 5, ch: 3, nc: 3, lab: 3, m: 1 }, { k: 'mirror', w: 6, h: 6, n: 9, ch: 5, nc: 5, m: 1 },
    { k: 'copy', w: 6, h: 6, n: 11, ch: 6, nc: 5, m: 1 }, { k: 'coord', w: 6, h: 6, n: 6, ch: 3, nc: 3, lab: 3, m: 1 },
    { k: 'mirror', w: 6, h: 6, n: 12, ch: 6, nc: 5, m: 1 }, { k: 'copy', w: 6, h: 6, n: 12, ch: 7, nc: 6, m: 1 },
  ],
  [ // gv 3: 4th to 6th ((x, y) names from the bottom left, labels thinning out; fractions in two parts and three; both mirrors)
    { k: 'frac', w: 6, h: 6, n: 12, fr: [[2, 3]] }, { k: 'frac', w: 6, h: 6, n: 12, fr: [[1, 3], [1, 2]] },
    { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 2 }, { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 3 },
    { k: 'mirror2', w: 6, h: 6, n: 7, ch: 5, nc: 4, m: 1 }, { k: 'copy', w: 6, h: 6, n: 12, ch: 6, nc: 5, m: 1 },
    { k: 'coord', w: 6, h: 6, n: 5, ch: 3, nc: 3, xy: 1, lab: 2, m: 1 }, { k: 'mirror2', w: 6, h: 6, n: 8, ch: 7, nc: 5, m: 1 },
    { k: 'coord', w: 6, h: 6, n: 6, ch: 3, nc: 3, xy: 1, lab: 3, m: 1 }, { k: 'mirror2', w: 6, h: 6, n: 9, ch: 8, nc: 6, m: 1 },
    { k: 'copy', w: 6, h: 6, n: 14, ch: 7, nc: 6, m: 1 }, { k: 'copy', w: 6, h: 6, n: 15, ch: 8, nc: 6, m: 1 },
  ],
];
const ACH_N = 12;
/* the look (s) of every level: [grade band][help level][level], 0 for a level without one. Set by tools/art-bots.js --calib with
   the young-child bot (1000 seeds a level): each level's pass rate near a line from about 95% (the first level) down to about 55%
   (the last) for Pre-K to 2nd with the most help (3rd with Little help 88 to 48, 4th to 6th with none 85 to 42; lower lines with
   less help), and never above the level before. Less help than the grade's own never a longer look. */
const ACH_VT = [[[0,0,2.25,2.75,2,3.75,6.5,6,3.5,8.5,8,11.5],[0,0,2.5,3.25,2.5,4.25,6.75,6.5,3.5,8.75,8.25,12.75],[0,0,2.5,3.25,2.5,4.75,6.75,7.5,3.5,8.75,10,14.25],[0,0,2.75,3.75,2.75,4.75,8.25,9,4,9.75,10,14.5]],[[0,0,3.75,3.25,3,7.75,8.5,7.75,5,7.75,8,11.25],[0,0,3.75,3.25,3.25,7.75,9,7.75,5.25,8,9,11.25],[0,0,3.75,3.75,3.25,7.75,10,7.75,6,8,9,11.25],[0,0,4.25,4.5,3.75,8.75,10,8.5,7.25,8,9,12.5]],[[0,0,0,0,2.75,4.5,3.5,6.25,3.75,5,5.75,5],[0,0,0,0,4,7,5.5,9.75,5.5,7.25,8.25,6.75],[0,0,0,0,4.75,7.25,5.25,9,5.25,6.75,7.75,6.25],[0,0,0,0,4,8.25,5.25,10,5.75,7,8.75,6.25]],[[0,0,0,0,2.25,5,3.5,2.5,5.5,2.25,5,3],[0,0,0,0,3,6.5,5.5,3.25,7,3,6.25,3.75],[0,0,0,0,3.25,6,5.75,3.25,6.75,3,6.75,4],[0,0,0,0,3.25,5.75,8.25,3.25,9,3.25,6.75,4]]];
const ACH_COL = ['r', 'b', 'y', 'g', 'v', 'o']; // art roles (--a-r ...)
const ACH_CN = ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'];
const ACH_SH = ['sq', 'ci', 'tr', 'st'];
const ACH_SN = { sq: 'square', ci: 'circle', tr: 'triangle', st: 'star' };
const achKind = R => R.k == 'mirror2' ? 'mirror' : R.k;

// the rules of a level for a help level: the row, the look, peeks and the bar
function achLevel(gv, lv, as) {
  const R = ACH_LV[gv][lv], A = ACH_AS[as];
  // peeks: a level with a look has one at every help level (the picture, the counts or the list again; it costs the no-peek star,
  // so help there is the look and the bar alone); a count, fraction or list without a look has the help level's (the squares
  // numbered or named); a mirror without a look has none (it would show the answer)
  // the edge labels of a list to remember: Some help brings back one step (every other line), Most help all of them (a list
  // without a look gets peeks that name the squares instead)
  return Object.assign({}, R, { gv, lv, as, view: R.m ? ACH_VT[gv][as][lv] : 0, pk: R.m ? 1 : /^mirror/.test(R.k) ? 0 : A.pk, bar: R.k == 'frac' || R.k == 'count' ? 1 : A.bar,
    lab: R.lab ? Math.max(1, R.lab - (R.m ? A.lab : 0)) : 0 });
}

// blobs of the given sizes grown on the allowed squares (4-neighbours); null when they do not fit
function achBlobs(w, h, ok, sizes, r) {
  const g = new Int8Array(w * h), nb = i => { const x = i % w, y = (i / w) | 0, o = []; if (x > 0) o.push(i - 1); if (x < w - 1) o.push(i + 1); if (y > 0) o.push(i - w); if (y < h - 1) o.push(i + w); return o; };
  for (let b = 0; b < sizes.length; b++) {
    const free = []; for (let i = 0; i < w * h; i++) if (ok(i) && !g[i]) free.push(i);
    const lone = free.filter(i => nb(i).every(j => !g[j]));
    const pool = lone.length ? lone : free;
    if (!pool.length) return null;
    const mine = [pool[Math.floor(r() * pool.length)]]; g[mine[0]] = b + 1;
    while (mine.length < sizes[b]) {
      const fr = []; for (const i of mine) for (const j of nb(i)) if (ok(j) && !g[j] && !fr.includes(j)) fr.push(j);
      if (!fr.length) return null;
      const j = fr[Math.floor(r() * fr.length)]; g[j] = b + 1; mine.push(j);
    }
  }
  return g;
}
// n split into k sizes (each at least 1, as even as the dice allow)
function achSizes(n, k, r) { const s = Array(k).fill(1); for (let i = k; i < n; i++) s[Math.floor(r() * k)]++; return s; }
const achGcd = (a, b) => (b ? achGcd(b, a % b) : a);

// a level's board for a seed: T the answer (0 blank, else a stamp 1..), giv the squares shown and fixed, scope the scored squares,
// pal the stamps [{c, s}], chips (coord: [i, v]), parts (count, frac: [{v, c, a, d}], the last the rest), reg (count, frac: the shape)
function achGen(gv, lv, seed, as) {
  const L = achLevel(gv, lv, as == null ? 3 : as), { w, h } = L, N = w * h;
  const r = rng(((seed | 0) * 7919 + gv * 1009 + lv * 131 + 17) % 2147483646 + 1);
  const young = gv <= 1, tw = L.tw || 0, shape = L.k == 'frac' || L.k == 'count';
  for (let tries = 0; tries < 400; tries++) {
    // the stamps: distinct colours; the young get shapes, and twins share a colour with an earlier stamp
    const cols = ACH_COL.slice().sort(() => r() - .5), shs = ACH_SH.slice().sort(() => r() - .5), pal = [];
    const nc = shape ? (L.fr || L.ct).length + 1 : L.nc;
    for (let i = 0; i < nc - tw; i++) pal.push({ c: cols[i], s: young ? shs[i % shs.length] : 'sq' });
    for (let i = 0; i < tw; i++) { const b = pal[i]; pal.push({ c: b.c, s: ACH_SH.find(s => s != b.s && !pal.some(p => p.c == b.c && p.s == s)) }); }
    const T = new Int8Array(N), giv = new Int8Array(N);
    let scope = [], chips = null, parts = null, reg = null, axis = null;
    const colour = (g, ch) => { const out = new Int8Array(N), map = []; for (let b = 0; b < ch; b++) map.push(b < nc ? b + 1 : 1 + Math.floor(r() * nc)); map.sort(() => r() - .5); for (let i = 0; i < N; i++) if (g[i]) out[i] = map[g[i] - 1]; return out; };
    if (L.k == 'copy' || L.k == 'coord') {
      const g = achBlobs(w, h, () => true, achSizes(L.n, L.ch, r), r); if (!g) continue;
      T.set(colour(g, L.ch)); for (let i = 0; i < N; i++) scope.push(i);
      if (L.k == 'coord') { chips = []; for (let i = 0; i < N; i++) if (T[i]) chips.push([i, T[i]]); chips.sort((a, b) => a[1] - b[1] || a[0] - b[0]); }
    } else if (L.k == 'mirror' && L.ax == 'h') { // Pre-K and K: the top half given, the bottom half its mirror (like a pond)
      const hh = h / 2; axis = 'h';
      const g = achBlobs(w, h, i => i < hh * w, achSizes(L.n, L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { const x = i % w, y = (i / w) | 0; if (y < hh) { T[i] = c[i]; giv[i] = 1; } else { T[i] = c[(h - 1 - y) * w + x]; scope.push(i); } }
    } else if (L.k == 'mirror') {
      const hw = Math.floor(w / 2), odd = w % 2, inL = i => i % w < hw + odd; axis = 'v';
      const g = achBlobs(w, h, inL, achSizes(L.n + (odd ? Math.ceil(h / 3) : 0), L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { const x = i % w, y = (i / w) | 0; if (x < hw + odd) { T[i] = c[i]; giv[i] = 1; } else { T[i] = c[y * w + (w - 1 - x)]; scope.push(i); } }
      if (scope.filter(i => T[i]).length != L.n) continue;
    } else if (L.k == 'mirror2') {
      const hw = w / 2, hh = h / 2; axis = 'vh';
      const g = achBlobs(w, h, i => i % w < hw && i < hh * w, achSizes(L.n, L.ch, r), r); if (!g) continue;
      const c = colour(g, L.ch);
      for (let i = 0; i < N; i++) { let x = i % w, y = (i / w) | 0; const q = x < hw && y < hh; if (x >= hw) x = w - 1 - x; if (y >= hh) y = h - 1 - y; T[i] = c[y * w + x]; if (q) giv[i] = 1; else scope.push(i); }
    } else { // count, frac: a shape of n squares in one piece; parts of it, the last the rest
      const g = achBlobs(w, h, () => true, [L.n], r); if (!g) continue;
      reg = []; for (let i = 0; i < N; i++) if (g[i]) reg.push(i);
      // a shape, not a line: at least 3 rows and 3 columns
      const xs = new Set(reg.map(i => i % w)), ys = new Set(reg.map(i => (i / w) | 0)); if (xs.size < 3 || ys.size < 3) continue;
      if (L.k == 'frac') {
        parts = L.fr.map(([a, d], j) => ({ v: j + 1, a, d, c: L.n * a / d }));
        // the rest as a fraction in its lowest terms
        let ra = 1, rd = 1; for (const p of parts) { ra = ra * p.d - p.a * rd; rd *= p.d; const q = achGcd(ra, rd); ra /= q; rd /= q; }
        parts.push({ v: parts.length + 1, a: ra, d: rd, c: L.n * ra / rd, rest: 1 });
      } else { parts = L.ct.map((c, j) => ({ v: j + 1, c })); parts.push({ v: parts.length + 1, c: L.n - L.ct.reduce((a, b) => a + b, 0), rest: 1 }); }
      if (parts.some(p => p.c % 1 || p.c < 1)) return null; // (a table error: the test catches it)
      let k = 0; for (const p of parts) for (let m = 0; m < p.c; m++) T[reg[k++]] = p.v;
      scope = reg.slice();
    }
    // nobody passes by painting every square one stamp
    if (!shape && pal.some((p, j) => scope.filter(i => T[i] == j + 1).length > scope.length * ACH_MAX)) continue;
    if (!shape && new Set(scope.map(i => T[i]).filter(Boolean)).size < Math.min(2, nc)) continue;
    return Object.assign(L, { seed, T, giv, scope, pal, chips, parts, reg, axis });
  }
  return null;
}

// a painting P (Int8Array, stamps as T) scored: s the share right, pass, m {square: 'wrong' | 'miss' | 'extra'} and n the counts
// of each (copy, mirror, coord); cnt the count of each stamp in the shape and e the squares off (count, frac)
function achScore(L, P) {
  if (L.parts) {
    const cnt = {}; for (const i of L.scope) if (P[i]) cnt[P[i]] = (cnt[P[i]] || 0) + 1;
    let e = 0; for (const p of L.parts) e += Math.abs((cnt[p.v] || 0) - p.c);
    return { s: Math.max(0, 1 - e / L.n), e, cnt, m: {}, n: {}, pass: e == 0 };
  }
  let u = 0, ok = 0; const m = {}, n = { wrong: 0, miss: 0, extra: 0 };
  for (const i of L.scope) { const t = L.T[i], p = P[i] || 0; if (!t && !p) continue; u++; if (t == p) ok++; else { const k = !p ? 'miss' : !t ? 'extra' : 'wrong'; m[i] = k; n[k]++; } }
  const s = u ? ok / u : 0;
  return { s, m, n, pass: s >= L.bar - 1e-9 };
}
// star bits of one play: 1 passed, 2 every square right, 4 passed without a peek
const achRate = (sc, peeks) => (sc.pass ? 1 | (sc.s >= 1 - 1e-9 ? 2 : 0) | (peeks ? 0 : 4) : 0);
const achBitsN = b => (b & 1) + (b >> 1 & 1) + (b >> 2 & 1);

/* ---- the save: S.artc = {g: {gv: {s: [bits per level], b: [best % per level]}}, asu: Auto's step up, asf: {l, n} fails in a row} ---- */
function achS() {
  const r = S.artc && typeof S.artc == 'object' && !Array.isArray(S.artc) ? S.artc : (S.artc = {});
  if (!r.g || typeof r.g != 'object' || Array.isArray(r.g)) r.g = {};
  for (const gv of ['0', '1', '2', '3']) {
    const o = r.g[gv] && typeof r.g[gv] == 'object' ? r.g[gv] : {};
    const arr = (a, hi) => Array.from({ length: ACH_N }, (_, i) => { const v = Array.isArray(a) ? +a[i] : 0; return v >= 0 && v <= hi ? Math.round(v) : 0; });
    r.g[gv] = { s: arr(o.s, 7), b: arr(o.b, 100) };
  }
  const u = +r.asu; if (u >= 1 && u <= 3) r.asu = Math.round(u); else delete r.asu;
  if (!(r.asf && typeof r.asf == 'object' && r.asf.n >= 1 && r.asf.n <= 9 && typeof r.asf.l == 'string')) delete r.asf;
  return r;
}
const achAsLevel = (r = achS()) => Math.max(0, Math.min(3, achAsBase(S.grade) + (r.asu || 0)));
// Auto after a level: two fails in a row on a level step the help up; a three-star play steps it back down (never under the grade's)
function achAsNote(r, key, bits) {
  let u = r.asu || 0;
  if (!(bits & 1)) { const n = r.asf && r.asf.l == key ? r.asf.n + 1 : 1; if (n >= 2) { u++; delete r.asf; } else r.asf = { l: key, n }; }
  else { delete r.asf; if (achBitsN(bits) == 3) u--; }
  u = Math.max(0, Math.min(3 - achAsBase(S.grade), u));
  if (u) r.asu = u; else delete r.asu;
}
const achRec = gv => achS().g[gv];
const achOpen = (gv, lv) => lv == 0 || !!(achRec(gv).s[lv - 1] & 1);
const achStars = gv => achRec(gv).s.reduce((a, b) => a + achBitsN(b), 0);

/* ---- pictures (roles only, no words) ---- */
const achStar = (cx, cy, R, r) => { let d = ''; for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r : R; d += (k ? 'L' : 'M') + (cx + Math.cos(a) * q).toFixed(2) + ' ' + (cy + Math.sin(a) * q).toFixed(2); } return d + 'Z'; };
// one stamp in a 10 x 10 box at (x, y)
function achStampSvg(p, x = 0, y = 0, o = {}) {
  if (!p) return '';
  const f = `fill="var(--a-${p.c})" stroke="var(--a-${p.c}2)" stroke-width=".55"` + (o.op ? ` opacity="${o.op}"` : '');
  const t = (x || y) ? ` transform="translate(${x} ${y})"` : '';
  const body = p.s == 'ci' ? `<circle cx="5" cy="5" r="3.9" ${f}/>` : p.s == 'tr' ? `<path d="M5 .9L9.3 8.7H.7Z" ${f}/>` :
    p.s == 'st' ? `<path d="${achStar(5, 5.4, 4.6, 2)}" ${f}/>` : `<rect x=".7" y=".7" width="8.6" height="8.6" rx="1.4" ${f}/>`;
  return `<g${t}>${body}<ellipse cx="3.6" cy="3.3" rx="1.3" ry=".8" fill="var(--a-w)" opacity=".45"/></g>`;
}
const achStampSvgBox = p => `<svg class="art ach-hs" viewBox="0 0 10 10" aria-hidden="true" focusable="false">${achStampSvg(p)}</svg>`;
// a board as one picture: P the stamps to draw, marks {i: kind}, giv drawn faded, reg outlined (count, frac)
function achBoardSvg(L, P, o = {}) {
  const { w, h } = L; let s = `<rect x="0" y="0" width="${w * 10}" height="${h * 10}" rx="1.5" fill="var(--a-m1)"/>`;
  for (let i = 0; i < w * h; i++) { const x = (i % w) * 10, y = ((i / w) | 0) * 10, inR = !L.reg || L.reg.includes(i);
    s += `<rect x="${x + .3}" y="${y + .3}" width="9.4" height="9.4" rx="1" fill="var(--a-${inR ? 'w' : 'e1'})" stroke="var(--a-e)" stroke-width=".3"/>`;
    if (P[i]) s += achStampSvg(L.pal[P[i] - 1], x, y, { op: o.giv && L.giv[i] ? .8 : 0 }); }
  if (L.axis) s += (L.axis.includes('v') ? `<path d="M${w * 5} -1V${h * 10 + 1}" stroke="var(--a-k)" stroke-width=".7" stroke-dasharray="2 1.4"/>` : '') +
    (L.axis.includes('h') ? `<path d="M-1 ${h * 5}H${w * 10 + 1}" stroke="var(--a-k)" stroke-width=".7" stroke-dasharray="2 1.4"/>` : '');
  if (L.reg) s += achRegPath(L);
  for (const i in (o.marks || {})) s += achMark(o.marks[i], (i % w) * 10, ((i / w) | 0) * 10, L.pal[L.T[i] - 1]);
  return `<svg class="art ach-bsv" viewBox="-1.5 -1.5 ${w * 10 + 3} ${h * 10 + 3}" aria-hidden="true" focusable="false">${s}</svg>`;
}
// the outline of a shape: the edges between a square in it and one outside
function achRegPath(L) {
  const { w, h } = L, inR = (x, y) => x >= 0 && y >= 0 && x < w && y < h && L.reg.includes(y * w + x); let d = '';
  for (const i of L.reg) { const x = i % w, y = (i / w) | 0, X = x * 10, Y = y * 10;
    if (!inR(x, y - 1)) d += `M${X} ${Y}h10`; if (!inR(x, y + 1)) d += `M${X} ${Y + 10}h10`; if (!inR(x - 1, y)) d += `M${X} ${Y}v10`; if (!inR(x + 1, y)) d += `M${X + 10} ${Y}v10`; }
  return `<path d="${d}" stroke="var(--a-k)" stroke-width="1.1" stroke-linecap="round" fill="none"/>`;
}
// the marks of a fail: wrong (a ring and a slash), miss (the missing stamp's ghost and a dashed ring), extra (a cross)
function achMark(k, x, y, p) {
  const t = `transform="translate(${x} ${y})"`;
  if (k == 'miss') return `<g ${t}>${achStampSvg(p, 0, 0, { op: .35 })}<rect x="1" y="1" width="8" height="8" rx="2" fill="none" stroke="var(--a-k)" stroke-width=".9" stroke-dasharray="1.6 1.1"/></g>`;
  if (k == 'extra') return `<g ${t}><path d="M2.2 2.2L7.8 7.8M7.8 2.2L2.2 7.8" stroke="var(--a-w)" stroke-width="2.6" stroke-linecap="round"/><path d="M2.2 2.2L7.8 7.8M7.8 2.2L2.2 7.8" stroke="var(--a-k)" stroke-width="1.3" stroke-linecap="round"/></g>`;
  return `<g ${t}><circle cx="5" cy="5" r="4.2" fill="none" stroke="var(--a-w)" stroke-width="2.2"/><circle cx="5" cy="5" r="4.2" fill="none" stroke="var(--a-k)" stroke-width="1"/><path d="M2 8L8 2" stroke="var(--a-k)" stroke-width="1"/></g>`;
}
const achMarkIco = k => `<svg class="art ach-mki" viewBox="-.5 -.5 11 11" aria-hidden="true" focusable="false"><rect x=".3" y=".3" width="9.4" height="9.4" rx="1" fill="var(--a-w)" stroke="var(--a-e)" stroke-width=".3"/>${k == 'wrong' ? achStampSvg({ c: 'e', s: 'sq' }) : ''}${achMark(k, 0, 0, { c: 'e', s: 'sq' })}</svg>`;
// a level's kind as a picture (the path's tiles, the task bar, the mode button)
function achKindPic(k, cls = 'ach-kp') {
  const a = `<svg class="art ${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">`, R = (x, y, c) => `<rect x="${x}" y="${y}" width="9" height="9" rx="2" fill="var(--a-${c})" stroke="var(--a-${c}2)" stroke-width="1"/>`;
  if (k == 'copy') return a + '<path d="M3 20Q20 4 37 20Q20 36 3 20Z" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/><circle cx="20" cy="20" r="7" fill="var(--a-b)"/><circle cx="20" cy="20" r="3.2" fill="var(--a-k)"/><circle cx="17.6" cy="17.4" r="1.8" fill="var(--a-w)"/></svg>';
  if (k == 'mirror' || k == 'mirror2') return a + R(6, 8, 'r') + R(6, 21, 'y') + R(25, 8, 'r') + R(25, 21, 'y') + '<path d="M20 2V38" stroke="var(--a-k)" stroke-width="2" stroke-dasharray="4 3"/>' + (k == 'mirror2' ? '<path d="M2 20H38" stroke="var(--a-k)" stroke-width="2" stroke-dasharray="4 3"/>' : '') + '</svg>';
  if (k == 'coord') return a + '<path d="M6 4V34H36" fill="none" stroke="var(--a-k)" stroke-width="2.4" stroke-linecap="round"/><path d="M6 20H24V34M6 12H32" fill="none" stroke="var(--a-e)" stroke-width="1.4" stroke-dasharray="2 2"/>' + R(19.5, 15.5, 'g') + '</svg>';
  if (k == 'count') return a + R(4, 6, 'o') + R(15.5, 6, 'o') + R(27, 6, 'o') + R(4, 25, 'b') + R(15.5, 25, 'b') + '</svg>';
  if (k == 'play') return a + '<rect x="3" y="3" width="34" height="34" rx="5" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/>' + R(7, 7, 'r') + R(19, 7, 'b') + R(7, 19, 'y') + '<path d="M22 22h12v12H22Z" fill="none" stroke="var(--a-k)" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M26 28.5l2.3 2.3L33 25" fill="none" stroke="var(--a-g2)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  return a + '<circle cx="20" cy="20" r="15" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="2"/><path d="M20 20V5A15 15 0 1 1 5 20Z" fill="var(--a-v)" stroke="var(--a-k)" stroke-width="2" stroke-linejoin="round"/></svg>';
}
// a pie of a/d (the frac task and its why)
const achPie = (a, d, c, cls = 'ach-pie') => { let s = `<svg class="art ${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="17" fill="var(--a-w)" stroke="var(--a-k)" stroke-width="1.6"/>`;
  for (let k = 0; k < d; k++) { const a0 = -Math.PI / 2 + k * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d, P = t => `${(20 + Math.cos(t) * 17).toFixed(2)} ${(20 + Math.sin(t) * 17).toFixed(2)}`;
    s += `<path d="M20 20L${P(a0)}A17 17 0 0 1 ${P(a1)}Z" fill="${k < a ? `var(--a-${c})` : 'none'}" stroke="var(--a-k)" stroke-width="1.2" stroke-linejoin="round"/>`; }
  return s + '</svg>'; };
// a square's name: B3 (3rd: rows from the top) or (x, y) (4th to 6th: from the bottom left); the board's edges show the same
const achName = (L, i) => { const x = i % L.w, y = (i / L.w) | 0; return L.xy ? `(${x + 1}, ${L.h - y})` : String.fromCharCode(65 + x) + (y + 1); };
// an edge label shown (lab 2: every other line, the first and last always; lab 3: the first and last only)
const achLabOn = (L, j, n) => !(L.lab > 1) || j == 0 || j == n - 1 || (L.lab == 2 && j % 2 == 0);
const achStampName = p => (ACH_CN[ACH_COL.indexOf(p.c)] || 'Paint') + (p.s != 'sq' || p.tw ? ' ' + ACH_SN[p.s] : '');

/* ---- the screens ---- */
const ACH = { st: null, tm: [] };
ACH.gv = () => achGvOf(S.grade);
ACH.clear = () => { for (const t of ACH.tm) clearTimeout(t); ACH.tm = []; };
ACH.later = (f, ms) => ACH.tm.push(setTimeout(f, ms));
ACH.say = k => { const t = achW(k); if (t && S.voice && typeof say == 'function') say(t); };
const achTaskK = L => (L.k == 'mirror2' ? 'doMirror2' : L.k == 'mirror' ? 'doMirror' : L.k == 'coord' ? (L.view > 0 ? 'doCoordM' : 'doCoord') : L.k == 'count' ? 'doCount' : L.k == 'frac' ? 'doFrac' : 'now');
// the Challenge mode's page in the Art menu (AART.menuHTML 'play'): how it goes in pictures, then the path of 12 levels
ACH.pathHTML = () => {
  const gv = ACH.gv(), rec = achRec(gv), n = achStars(gv);
  const tile = lv => { const R = ACH_LV[gv][lv], ok = achOpen(gv, lv), b = rec.s[lv], k = achBitsN(b), nx = ok && !b;
    return `<button class="btn ach-lv${ok ? '' : ' lock'}${nx ? ' nx' : ''}" data-lv="${lv}" aria-label="Level ${lv + 1}${ok ? ', ' + k + ' of 3 stars' : ', locked'}">` +
      `<span class="ach-ln">${lv + 1}</span>${ok ? achKindPic(R.k) : ico('lock', 30)}` +
      (ok ? `<span class="ach-ls">${UI.stars(k, 3, 18)}</span>` + (rec.b[lv] ? `<span class="ach-lb">${rec.b[lv]}%</span>` : '') : '') + '</button>'; };
  const how = `<div class="ach-how" aria-hidden="true">${achKindPic('copy')}${ico('arrow-right', 22)}<span class="ach-hc">${achStampSvgBox({ c: 'r', s: gv <= 1 ? 'ci' : 'sq' })}${achStampSvgBox({ c: 'b', s: 'sq' })}</span>${ico('arrow-right', 22)}${ico('check-circle', 30)}${ico('arrow-right', 22)}${ico('star', 30, 'ic-star')}</div>`;
  return `<section class="aa-sec ach-menu g${gv}" id="aa-play"><div class="ach-top">${how}<span class="ach-tot" role="img" aria-label="${n} of ${ACH_N * 3} stars">${ico('star', 26, 'ic-star')}<b>${n}</b><span>/${ACH_N * 3}</span></span></div>` +
    `<div class="ach-path">${Array.from({ length: ACH_N }, (_, i) => tile(i)).join('')}</div></section>`;
};
// after colorMenu draws the Challenge page (70-art.js): the level buttons
ACH.wire = () => {
  const gv = ACH.gv();
  for (const b of $$('.ach-lv')) b.onclick = () => { const lv = +b.dataset.lv; if (!achOpen(gv, lv)) { SFX.wrong(); anim(b, 'sad'); return; } if (ptLeft() <= 0) { SFX.wrong(); fbSay(ptWhyNot(), 'warn long', 3000); return; } SFX.whoosh(); ACH.start(lv); };
  const nx = $('.ach-lv.nx'); if (nx && nx.scrollIntoView && nx.dataset.lv > 5) nx.scrollIntoView({ block: 'center' });
};
ACH.menu = () => { ACH.clear(); gtStop(); ACH.st = null; colorMenu('play'); };
// a level: o.seed (tests and screenshots), o.as (a help level, else Auto's)
ACH.start = (lv, o = {}) => {
  ACH.clear(); document.querySelectorAll('.gh-ovl').forEach(e => e.remove());
  const gv = ACH.gv(), as = o.as == null ? achAsLevel() : o.as, seed = o.seed == null ? Math.floor(Math.random() * 1e6) + 1 : o.seed;
  const L = achGen(gv, lv, seed, as); if (!L) { ACH.menu(); return; }
  const st = ACH.st = { L, P: new Int8Array(L.w * L.h), cur: 1, peeks: 0, phase: L.view > 0 ? 'show' : 'paint', t0: Date.now() };
  if (!(L.view > 0)) for (let i = 0; i < st.P.length; i++) if (L.giv[i]) st.P[i] = L.T[i];
  const task = achW(L.view > 0 ? 'look' : achTaskK(L)), young = gv == 0;
  let side = '';
  if (L.k == 'coord') side = `<div class="ach-chips${L.view > 0 ? ' mem' : ''}">${L.chips.map(([i, v]) => `<button class="btn ach-chip" data-v="${v}" aria-label="${esc(achStampName(L.pal[v - 1]))} ${achName(L, i)}">${achStampSvgBox(L.pal[v - 1])}<b>${achName(L, i)}</b></button>`).join('')}</div>`;
  if (L.k == 'frac') side = `<div class="ach-fr">${L.parts.map(p => `<span class="ach-frc" role="img" aria-label="${p.a} / ${p.d}">${achStampSvgBox(L.pal[p.v - 1])}<span class="ach-frn" aria-hidden="true"><b>${p.a}</b><b>${p.d}</b></span>${achPie(p.a, p.d, L.pal[p.v - 1].c)}</span>`).join('')}</div>`;
  if (L.k == 'count') side = `<div class="ach-fr ach-ct">${L.parts.map(p => `<span class="ach-frc" role="img" aria-label="${p.c} ${esc(achStampName(L.pal[p.v - 1]))}"><span class="ach-dots">${achStampSvgBox(L.pal[p.v - 1]).repeat(p.c)}</span>${young ? '' : `<b class="ach-cn" aria-hidden="true">${p.c}</b>`}</span>`).join('')}</div>`;
  const cells = Array.from({ length: L.w * L.h }, (_, i) => { const out = L.reg && !L.reg.includes(i), off = L.giv[i] || out;
    return `<button class="ach-c${L.giv[i] ? ' giv' : ''}${out ? ' out' : ''}" data-i="${i}" aria-label="${achName(L, i)}"${off ? ' disabled' : ''}></button>`; }).join('');
  const axes = L.k == 'coord' ? `<div class="ach-ax ach-axx" aria-hidden="true">${Array.from({ length: L.w }, (_, x) => `<i>${achLabOn(L, x, L.w) ? (L.xy ? x + 1 : String.fromCharCode(65 + x)) : ''}</i>`).join('')}</div>` +
    `<div class="ach-ax ach-axy" aria-hidden="true">${Array.from({ length: L.h }, (_, y) => `<i>${achLabOn(L, L.xy ? L.h - 1 - y : y, L.h) ? (L.xy ? L.h - y : y + 1) : ''}</i>`).join('')}</div>` : '';
  const pal = L.pal.map((p, j) => `<button class="btn ach-st${j == 0 ? ' on' : ''}" data-s="${j + 1}" aria-pressed="${j == 0}" aria-label="${esc(achStampName(p))}">${achStampSvgBox(p)}</button>`).join('');
  const pk = L.pk ? `<button class="btn ach-pk" id="achpk" aria-label="${esc(achW('peek') || 'Hint')}">${ico('eye', 30)}<span class="ach-pkn" aria-hidden="true">${'<i></i>'.repeat(L.pk)}</span></button>` : '';
  view(`${GH.top('art', { play: true, sub: 'Challenge ' + (lv + 1) })}
    <div class="ach-wrap g${gv} k-${L.k}${L.xy ? ' xy' : ''}${L.view > 0 ? ' mem' : ''}" style="--w:${L.w};--h:${L.h}">
      <div class="ach-task">${achKindPic(L.k)}${task && gv ? `<p class="ach-tt" id="achtt">${esc(task)}</p>` : ''}${L.view > 0 ? `<svg class="ach-ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><circle class="ach-rf" cx="20" cy="20" r="16" style="--d:${L.view.toFixed(2)}s"/></svg>` : ''}${side}</div>
      <div class="ach-bw"><div class="ach-board${L.view > 0 ? ' show' : ''}" id="achb" role="group" aria-label="${esc(achW(achTaskK(L)) || 'Challenge')}">${cells}</div>${axes}</div>
      <div class="ach-side"><div class="ach-pal" role="group" aria-label="Colors">${pal}</div><div class="ach-acts">${pk}<button class="btn primary ach-done" id="achdone" aria-label="Done">${ico('check', 36)}<span>Done</span></button></div></div>
    </div>`);
  ACH.draw();
  ACH.size();
  for (const c of $$('.ach-c')) c.onclick = () => ACH.tap(+c.dataset.i);
  for (const b of $$('.ach-st')) b.onclick = () => ACH.pick(+b.dataset.s);
  for (const b of $$('.ach-chip')) b.onclick = () => ACH.pick(+b.dataset.v);
  if ($('#achpk')) $('#achpk').onclick = () => ACH.peek();
  $('#achdone').onclick = () => ACH.check();
  GH.wire({ quit: () => { ACH.clear(); gtStop(); ACH.st = null; } });
  gtStart('#gtm', () => { ACH.clear(); timeUpOverlay(); });
  if (!ACH.rs) { ACH.rs = 1; addEventListener('resize', () => { if (ACH.st && $('#achb')) ACH.size(); }); }
  if (L.view > 0) { ACH.lock(true); ACH.say('look'); ACH.later(() => ACH.hide(), L.view * 1000); }
  else ACH.say(achTaskK(L));
};
// the board's squares as big as the screen allows (Pre-K and K: 96 px or more)
ACH.size = () => {
  const st = ACH.st, b = $('#achb'), wr = $('.ach-wrap'); if (!st || !b || !wr) return;
  const L = st.L, land = innerWidth > innerHeight, r = wr.getBoundingClientRect(), side = $('.ach-side'), task = $('.ach-task');
  const ax = L.k == 'coord' ? 32 : 0, gap = 3;
  let aw, ah;
  if (land) { aw = r.width - Math.max(side.offsetWidth, task.offsetWidth) - 56 - ax; ah = innerHeight - r.top - 28 - ax; }
  else { aw = r.width - 24 - ax; ah = innerHeight - r.top - task.offsetHeight - side.offsetHeight - 48 - ax; }
  const c = Math.max(L.gv == 0 ? 96 : 44, Math.min(130, Math.floor(Math.min((aw - 12) / L.w - gap, (ah - 12) / L.h - gap))));
  wr.style.setProperty('--cs', c + 'px');
};
// what the squares show: the picture while it shows (copy, a mirror's given half) or in a peek; else the child's painting;
// a peek at a shape numbers its squares, at a coordinate list without a look names every square
ACH.draw = () => {
  const st = ACH.st; if (!st) return; const L = st.L, show = st.phase == 'show', pic = st.peekOn && !L.parts && !(L.k == 'coord');
  const num = st.peekOn && L.parts && !(L.view > 0), nm = st.peekOn && L.k == 'coord' && !(L.view > 0);
  for (const c of $$('.ach-c')) { const i = +c.dataset.i, v = pic || (show && (L.k == 'copy' || L.giv[i])) ? L.T[i] : st.P[i];
    const lab = num && L.reg.includes(i) ? String(L.reg.indexOf(i) + 1) : nm ? achName(L, i) : '';
    const k = (v ? v + (show || pic ? 't' : '') : '') + (lab ? '#' + lab : ''); if (c.dataset.k === k) continue; c.dataset.k = k;
    c.innerHTML = (v ? `<svg class="art" viewBox="0 0 10 10" aria-hidden="true" focusable="false">${achStampSvg(L.pal[v - 1])}</svg>` : '') + (lab ? `<span class="ach-cl" aria-hidden="true">${lab}</span>` : ''); }
};
ACH.lock = on => { for (const b of $$('.ach-st, .ach-chip, #achdone, #achpk')) b.disabled = !!on; const bd = $('#achb'); if (bd) bd.classList.toggle('locked', !!on); };
ACH.hide = () => {
  const st = ACH.st; if (!st || st.phase != 'show') return;
  st.phase = 'paint'; const L = st.L, b = $('#achb'); if (b) b.classList.remove('show');
  const wr = $('.ach-wrap'); if (wr) wr.classList.add('hid');
  ACH.draw(); ACH.lock(false); SFX.whoosh();
  const k = L.k == 'copy' ? 'now' : achTaskK(L), t = $('#achtt'); if (t && achW(k)) t.textContent = achW(k); ACH.say(k);
};
ACH.pick = v => {
  const st = ACH.st; if (!st || st.phase != 'paint') return; st.cur = v;
  for (const b of $$('.ach-st')) { const on = +b.dataset.s == v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
  SFX.pop(2);
};
// a tap: the chosen stamp, or blank again when it is already there
ACH.tap = i => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn || st.L.giv[i] || (st.L.reg && !st.L.reg.includes(i))) return;
  st.P[i] = st.P[i] == st.cur ? 0 : st.cur; ACH.draw();
  const c = $(`.ach-c[data-i="${i}"]`); if (c) { c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); }
  if (typeof tone == 'function') tone(st.P[i] ? 420 + st.cur * 60 : 300, .07, 0, 'sine', .1);
};
// a peek (it costs the no-peek star): the picture again for a moment (copy, mirror), the list (a coordinate list from memory),
// every square's name (coordinates), the squares numbered (count, frac)
ACH.peek = () => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn || st.peeks >= st.L.pk) return;
  st.peeks++; st.peekOn = 1; ACH.draw(); const b = $('#achb'), wr = $('.ach-wrap'); if (b) b.classList.add('show'); if (wr) wr.classList.add('peek'); SFX.whoosh();
  const dots = $$('.ach-pkn i'); if (dots[st.L.pk - st.peeks]) dots[st.L.pk - st.peeks].classList.add('used');
  ACH.lock(true);
  ACH.later(() => { st.peekOn = 0; if (b) b.classList.remove('show'); if (wr) wr.classList.remove('peek'); ACH.draw(); ACH.lock(false); if (st.peeks >= st.L.pk && $('#achpk')) $('#achpk').disabled = true; }, ACH_PEEK);
};
// Done: score, keep the best, Auto's help, then the card
ACH.check = () => {
  const st = ACH.st; if (!st || st.phase != 'paint' || st.peekOn) return;
  st.phase = 'end'; ACH.clear(); gtStop();
  const L = st.L, sc = achScore(L, st.P), bits = achRate(sc, st.peeks), r = achS(), rec = r.g[L.gv], pct = Math.round(sc.s * 100);
  const first = !(rec.s[L.lv] & 1) && !!(bits & 1), newBest = pct > rec.b[L.lv];
  rec.s[L.lv] |= bits; rec.b[L.lv] = Math.max(rec.b[L.lv], pct);
  achAsNote(r, L.gv + ':' + L.lv, bits);
  save();
  st.sc = sc; st.bits = bits; for (let i = 0; i < st.P.length; i++) if (L.giv[i]) st.P[i] = L.T[i];
  if (sc.pass) { SFX.chime(); ACH.winCard(st, first, newBest, pct); } else { SFX.wrong(); ACH.failCard(st, pct); }
};
// the end card's buttons
ACH.endWire = (o, again, next) => {
  const go = f => { o.remove(); f(); };
  if (o.querySelector('#achagain')) o.querySelector('#achagain').onclick = () => go(() => (ptLeft() > 0 ? ACH.start(again) : ACH.menu()));
  if (o.querySelector('#achnext')) o.querySelector('#achnext').onclick = () => go(() => (ptLeft() > 0 ? ACH.start(next) : ACH.menu()));
  if (o.querySelector('#achmenu')) o.querySelector('#achmenu').onclick = () => go(() => ACH.menu());
};
// the meter: the score, the pass line with its flag
const achMeter = (L, s) => `<div class="ach-meter" role="img" aria-label="${Math.round(s * 100)}%"><span class="ach-mt"><i style="transform:scaleX(${Math.max(0, Math.min(1, s)).toFixed(3)})"></i><b style="left:${(L.bar * 100).toFixed(1)}%">${ico('target', 18)}</b></span><span class="ach-mp">${Math.round(s * 100)}%</span></div>`;
// the why of a fail, in pictures (and the legend's words with ART_W2, from 1st grade)
function achWhy(st) {
  const L = st.L, sc = st.sc, W = ART_W2 && L.gv > 0;
  if (L.parts) {
    const row = p => { const n = sc.cnt[p.v] || 0; return `<span class="ach-fw" role="img" aria-label="${n} / ${p.c}">${achStampSvgBox(L.pal[p.v - 1])}<b class="${n == p.c ? 'ok' : 'no'}">${n}</b><span aria-hidden="true">/</span><b>${p.c}</b>${ico(n == p.c ? 'check' : n < p.c ? 'arrow-up' : 'arrow-down', 22)}</span>`; };
    return `<div class="ach-why ach-wp">${L.parts.map(row).join('')}</div>`;
  }
  const leg = ['wrong', 'miss', 'extra'].filter(k => sc.n[k]).map(k => `<span class="ach-lg" role="img" aria-label="${esc(achW(k) || k)} ${sc.n[k]}">${achMarkIco(k)}<b>${sc.n[k]}</b>${W ? `<span class="ach-lgt">${esc(achW(k))}</span>` : ''}</span>`).join('');
  return `<div class="ach-why"><span class="ach-tgt">${ico('eye', 22)}${achBoardSvg(L, L.T)}</span><span class="ach-legs">${leg}</span></div>${achMeter(L, sc.s)}`;
}
ACH.failCard = (st, pct) => {
  const L = st.L, lines = [], W = ART_W2 && L.gv > 0;
  if (W) lines.push(L.parts ? ['hash', esc(achW('countWhy'))] : ['target', esc(achW('bar'))]);
  lines.push(['star', 'Your stars are saved.']);
  const time = ptLeft() > 0;
  const o = GH.end('art', { win: false, made: true, title: ART_W2 ? achW('failTitle') : 'Oops! Try again!', pic: `<div class="ach-mine">${achBoardSvg(L, st.P, { marks: L.parts ? {} : st.sc.m, giv: 1 })}</div>`, extra: achWhy(st), lines,
    btns: NAV.end3({ again: time ? 'achagain' : '', home: 'achmenu' }) });
  o.querySelector('.gh-end').classList.add('ach-end', 'ach-fail');
  ACH.endWire(o, L.lv);
  if (S.voice && typeof say == 'function') say(ART_W2 ? achW('failTitle') : 'So close! Try again!');
};
ACH.winCard = (st, first, newBest, pct) => {
  const L = st.L, b = st.bits, rec = achRec(L.gv), next = L.lv + 1 < ACH_N ? L.lv + 1 : null;
  const sr = [[1, 'check', 'starPass'], [2, 'target', 'starAll'], [4, 'eye', 'starPeek']].map(([k, ic, w]) => `<span class="ach-sr${b & k ? ' on' : ''}">${ico(ic, 22)}${achW(w) ? `<span>${esc(achW(w))}</span>` : ''}</span>`).join('');
  const o = GH.end('art', { win: true, made: true, title: first ? 'Level ' + (L.lv + 1) + '!' : 'Well done!', stars: achBitsN(b), tag: newBest && !first ? 'New record!' : '',
    pic: `<div class="ach-mine">${achBoardSvg(L, st.P, { giv: 1 })}</div>`, stats: [[pct + '%', achW('sRight'), 'target'], [rec.b[L.lv] + '%', achW('sBest'), 'trophy'], [achStars(L.gv) + ' / ' + ACH_N * 3, achW('sStars'), 'star']],
    extra: `<div class="ach-srow"${ART_W2 ? '' : ' aria-hidden="true"'}>${sr}</div>`, lines: [],
    btns: NAV.end3({ again: 'achagain', next: next != null && ptLeft() > 0 ? 'achnext' : '', home: 'achmenu' }) });
  o.querySelector('.gh-end').classList.add('ach-end');
  ACH.endWire(o, L.lv, next);
  if (S.voice && typeof say == 'function') say('Beautiful!');
};
