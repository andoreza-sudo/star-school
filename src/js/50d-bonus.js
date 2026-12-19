/* ---------- R5-D8 (owner decision 2026-12-18, round-4 fix D8): the Bonus game after a round with no subject of its own ----------
   Part comp (every way into a round loads it first: compWait, 50-round.js), so nothing here is on the start-up path. Mixed Practice,
   Daily Review, a boss or a test with no subject took any of math, reading and Spanish (a Pre-K child who had never opened Spanish got
   "Pop every diez"). Now only a subject the child has opened (a round played on its map, or a lesson tried: S.maps, S.know), at their
   grade: no words to read for Pre-K (math in its place) and Spanish numbers up to cinco, as Pre-K counts to 5. None opened: math. */
const bnOpen = p => !!NODES[p] && NODES[p].some(n => n.sk != 'boss' && (nid(n) in (S.maps[p] || {}) || !!(S.know && S.know[nid(n)])));
const bnArea = () => { const a = ['math', 'read', 'es'].filter(p => bnOpen(p) && !(p == 'read' && gradeOf() < 0)); return a.length ? pick(a) : 'math'; };
if (typeof balloons == 'function' && !balloons.bn) {
  const b0 = balloons;
  balloons = function (area, g) { return b0(g && (g.mix || g.boss || g.test) && !g.path ? bnArea() : area, g); };
  balloons.bn = 1;
}
if (typeof balloonRule == 'function' && !balloonRule.bn) {
  const r0 = balloonRule, big = () => SPN.num.slice(5).map(x => x[0]);
  balloonRule = function (area) { let r = r0(area); for (let k = 0; k < 30 && gradeOf() < 0 && r.es && big().includes(r.es); k++) r = r0(area); return r; };
  balloonRule.bn = 1;
}
