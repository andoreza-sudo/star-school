/* ---------- PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): K Discover pictures for Push, Pull & Stuff, Maps & Land and Our Community ----------
   Part hints (a Pre-K or K round or lesson waits for it: start() in 50-round.js, LS.start in 52-lesson.js), so none of these bytes load at
   start-up. Object art drawn in code like 16-art-a.js (64 x 64, light from the top left, the --a-* roles of 21-art.css, no emoji):
   materials and forces, landforms and map words, community helpers, needs and wants, and the pictures some K items already named
   but nobody had drawn (brick, sponge, mirror, desert, island, kangaroo, panda: they showed their emoji; the bald eagle is
   bald-eagle, for Pre-K and K only: ART.eagle stays undrawn on purpose, DRAW8 E1).
   PKCP maps a choice's words to its drawing. pkCpOn() gives every level 1 item of sci_phys, geo_world and civ whose choices all have
   one picture answers (cp, as R-01d's DISC_PIC does), only for a Pre-K or K child (a getter: 1st grade and up, and a save with no
   grade, draw exactly as before). bankYoung (37-bank.js) then asks a K child only pictured items (100% where 6 or more are pictured).
   A drawing that puts other drawings inside (a helper holding bread) reads them when it is first shown (getters on ART), since
   d-art-b.js and d-art-c.js may load after this part. */
const PKA = (() => {
  const f = c => `fill="var(--a-${c})"`;
  const P = (c, d, x = '') => `<path ${f(c)} d="${d}"${x}/>`;
  const L = (c, w, d, x = '') => `<path fill="none" stroke="var(--a-${c})" stroke-width="${w}" d="${d}"${x}/>`;
  const C = (c, x, y, r, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${f(c)}${o}/>`;
  const E = (c, x, y, rx, ry, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${f(c)}${o}/>`;
  const R = (c, x, y, w, h, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${f(c)}${o}/>`;
  const sh = (w = 22, y = 59) => E('k', 32, y, w, 2.4, ' opacity="0.1"');
  const shine = (x, y, a = -35) => E('w', x, y, 3.4, 1.5, ` opacity="0.75" transform="rotate(${a} ${x} ${y})"`);
  const put = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${ART[n] || ''}</g>`;
  const A = {};
  // ---- forces ----
  const box = (x, y) => R('n2', x, y + 1.5, 22, 22, 3) + R('n', x, y, 22, 21, 3) + R('n1', x + 2, y + 2, 18, 5, 2) + L('n2', 1.6, `M${x + 3} ${y + 11}H${x + 19}`);
  const hand = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">` + P('s2', 'M-16 -4H-2Q4 -6 6 -2Q8 2 6 6Q4 9 -2 8H-16Z') + P('s', 'M-16 -3H-2Q3 -5 5 -1Q6 2 5 5Q3 7 -2 7H-16Z')
    + L('s2', 1.2, 'M0 -1H4M0 2.5H4.6') + R('b', -24, -5, 9, 14, 2) + '</g>';
  const arrow = (c, d) => L(c + '2', 4.4, d) + L(c, 3.2, d);
  A.push = sh(26) + box(30, 30) + hand(30, 41) + arrow('r', 'M30 20H52') + P('r', 'M58 20L50 14.5V25.5Z');
  A.pull = sh(26) + box(6, 30) + L('n3', 2.4, 'M28 41Q38 42 44 41') + hand(44, 41, 1) + arrow('r', 'M8 20H30') + P('r', 'M36 20L28 14.5V25.5Z');
  A.twist = sh(16) + R('c2', 18, 30, 28, 27, 6) + R('c1', 18.6, 30, 26, 25, 6, ' opacity="0.8"') + R('o', 20, 40, 24, 14, 4) + R('r2', 16, 20, 32, 11, 3) + R('r', 16, 19, 32, 9, 3)
    + L('r1', 1.6, 'M20 21.5H44') + L('r2', 1.4, 'M22 22V27M27 22V27M32 22V27M37 22V27M42 22V27') + L('b', 3.2, 'M12 14Q32 2 52 14') + P('b', 'M56 18L54 9L47 14Z');
  const ballAt = (x, y) => C('r2', x + .6, y + .8, 8) + C('r', x, y, 8) + L('w', 2, `M${x - 8} ${y}Q${x} ${y - 4} ${x + 8} ${y}`) + shine(x - 3, y - 4);
  A['fall-down'] = E('g', 32, 58, 26, 3) + ballAt(32, 12) + arrow('b', 'M32 24V44') + P('b', 'M32 52L26 43H38Z');
  A['go-up'] = E('g', 32, 58, 26, 3) + ballAt(32, 46) + arrow('b', 'M32 34V16') + P('b', 'M32 7L26 16H38Z');
  A['go-side'] = E('g', 32, 58, 26, 3) + ballAt(12, 32) + arrow('b', 'M24 32H46') + P('b', 'M55 32L46 26V38Z');
  // ---- stuff ----
  A.pillow = sh(26) + P('v2', 'M8 22Q5 14 12 13Q32 17 52 13Q59 14 56 22Q53 36 56 50Q59 57 52 56Q32 52 12 56Q5 57 8 50Q11 36 8 22Z')
    + P('v', 'M9 22Q7 15 13 14.5Q32 18 51 14.5Q57 15 54.5 22Q51.5 35 54.5 48Q56 54 50 53.5Q32 50 14 53.5Q8 54 9.5 48Q12.5 35 9 22Z')
    + P('v1', 'M14 20Q32 23 48 20Q44 26 32 26Q20 26 14 20Z', ' opacity="0.8"') + L('v2', 1.4, 'M20 34Q32 37 44 34');
  const bricks = (x0, y0, cols, rows) => { let s = R('e1', x0, y0, cols * 14, rows * 9, 2); for (let r = 0; r < rows; r++) for (let c = 0; c < cols + 1; c++) {
    const x = x0 + c * 14 - (r % 2 ? 7 : 0), w = Math.min(13, x0 + cols * 14 - x - 1, x + 13 - x0);
    if (w > 2) s += R(r % 2 ? 'r2' : 'r', Math.max(x, x0), y0 + r * 9 + .5, w, 8, 1); } return s; };
  A.brick = sh(26) + bricks(6, 12, 4, 5);
  A.sponge = sh(22) + P('y2', 'M10 26Q9 20 15 19H50Q56 20 55 26V46Q55 52 49 52H16Q10 52 10 46Z') + P('y', 'M10 24Q10 18 16 18H49Q55 18 54 24V44Q54 49 48 49H16Q10 49 10 44Z')
    + C('y2', 20, 28, 2.6) + C('y2', 31, 25, 1.8) + C('y2', 42, 30, 3) + C('y2', 25, 39, 2) + C('y2', 38, 42, 2.4) + C('y2', 47, 39, 1.6) + C('y2', 16, 42, 1.4) + R('y1', 14, 21, 20, 3, 1.5, ' opacity="0.8"');
  A.mirror = sh(14) + R('n2', 28, 50, 8, 9, 2) + E('n2', 32, 29, 19, 24) + E('n', 31.4, 28.4, 18, 23) + E('c1', 32, 28.4, 14, 19) + P('w', 'M23 18Q27 12 33 11L22 30Q20 24 23 18Z', ' opacity="0.85"') + P('w', 'M38 14L41 16L28 42L25 40Z', ' opacity="0.6"');
  A.towel = sh(24) + R('b2', 10, 18, 44, 38, 4) + R('b', 10, 16, 44, 36, 4) + R('w', 10, 24, 44, 5) + R('w', 10, 40, 44, 5) + R('b1', 10, 16, 44, 4, 2, ' opacity="0.8"') + P('b2', 'M10 46H54V52Q54 56 50 56H14Q10 56 10 52Z');
  A['rubber-band'] = sh(20) + E('r2', 32, 35, 22, 15) + E('w', 32, 35, 17.5, 10.5) + L('r', 3.4, 'M11 34Q12 21 32 20Q52 21 53 34Q52 48 32 49Q12 48 11 34Z') + L('r1', 1.4, 'M16 28Q22 22 32 22', ' opacity="0.9"');
  A.glass = sh(14) + P('c2', 'M16 10H48L44 56Q44 58 42 58H22Q20 58 20 56Z', ' opacity="0.55"') + P('c1', 'M17.5 11.5H46.5L42.6 55.6H21.4Z', ' opacity="0.7"') + E('c2', 32, 10.5, 16, 2.6) + P('w', 'M21 15H25L25.6 50H23Z', ' opacity="0.8"');
  A.key = sh(20) + C('y2', 19, 29, 12.6) + C('y', 18.4, 28.2, 12) + C('w', 18, 28, 4.6) + R('y2', 28, 27, 28, 7, 2) + R('y', 28, 25.6, 28, 6.4, 2) + R('y', 44, 30, 4.4, 9, 1) + R('y', 51, 30, 4.4, 7, 1) + shine(13, 22);
  A.feather = sh(18) + L('t3', 2.2, 'M14 56Q28 36 48 10') + P('m1', 'M48 10Q57 16 50 30Q44 42 30 46Q26 47 21 48Q28 38 34 30Q40 20 48 10Z') + P('m2', 'M48 10Q36 12 28 24Q22 34 21 48Q26 40 32 32Q40 22 48 10Z')
    + L('m3', 1.2, 'M40 22L48 22M35 29L45 31M30 36L40 39M33 24L30 18M29 31L24 26', ' opacity="0.8"');
  A.bottle = sh(14) + R('c2', 26, 4, 12, 7, 2) + P('c2', 'M26 10H38V18Q48 22 48 32V54Q48 59 43 59H21Q16 59 16 54V32Q16 22 26 18Z', ' opacity="0.6"')
    + P('c1', 'M27.5 11H36.5V19Q46.5 23 46.5 32V53.5Q46.5 57.5 42.5 57.5H21.5Q17.5 57.5 17.5 53.5V32Q17.5 23 27.5 19Z', ' opacity="0.7"') + P('w', 'M21 30Q22 25 26 23V52H22Z', ' opacity="0.75"');
  A.flashlight = sh(24) + P('y1', 'M38 22L62 8V48L38 34Z', ' opacity="0.75"') + R('e3', 6, 22, 24, 14, 4) + R('e2', 6, 21, 24, 13, 4) + P('e2', 'M28 18H36Q40 18 40 22V34Q40 38 36 38H28Z') + R('y', 37, 21, 3.4, 15, 1)
    + R('r', 14, 24, 7, 5, 2) + R('e1', 9, 23, 16, 2.6, 1.3, ' opacity="0.8"');
  A.blanket = sh(26) + R('p2', 6, 22, 52, 34, 5) + R('p', 6, 20, 52, 33, 5) + R('p1', 6, 20, 26, 16.5, 5) + R('p1', 32, 36.5, 26, 16.5, 5) + L('p3', 1.4, 'M8 36.5H56M32 22V51', ' stroke-dasharray="2 2"') + P('p2', 'M6 44H58V50Q58 56 52 56H12Q6 56 6 50Z', ' opacity="0.6"');
  A.rug = E('k', 32, 48, 28, 6, ' opacity="0.1"') + P('r2', 'M8 30L56 30L60 46L4 46Z') + P('r', 'M8 28L56 28L59.4 43L4.6 43Z') + P('y', 'M14 31L50 31L52.6 40L11.4 40Z') + P('r', 'M32 32L40 35.5L32 39L24 35.5Z')
    + L('y2', 1.4, 'M6 46V50M12 46V50M18 46V50M24 46V50M30 46V50M36 46V50M42 46V50M48 46V50M54 46V50M58 46V50');
  A.rattle = sh(16) + R('t2', 29, 34, 7, 24, 3) + R('t', 29, 34, 6, 23, 3) + C('p2', 33, 23, 15) + C('p', 32, 22, 14.4) + C('y', 26, 18, 2.6) + C('b', 36, 26, 2.6) + C('g', 37, 15, 2.2) + C('w', 28, 28, 1.8) + R('y', 25, 36, 15, 4, 2) + shine(25, 13);
  A.block = sh(20, 58) + P('b2', 'M32 50L54 40V18L32 28Z') + P('b', 'M10 18L32 28V50L10 40Z') + P('b1', 'M10 18L32 8L54 18L32 28Z') + E('y', 21, 34, 5, 6, ' transform="skewY(24) translate(0 -9.4)"')
    + P('r', 'M43 28L49 36L37 39Z') + C('g', 32, 18, 4, ' transform="scale(1 .55) translate(0 14.7)"');
  A.juice = sh(14) + P('w2', 'M17 14H47L43 56Q43 58 41 58H23Q21 58 21 56Z') + P('o', 'M18.6 24H45.4L42 55.6H22Z') + E('o1', 32, 24, 13.4, 2.2) + L('g', 2.4, 'M40 6L36 26') + P('w', 'M22 26H25.6L26 52H23.6Z', ' opacity="0.6"') + C('y', 46, 15, 6) + C('y1', 46, 15, 4);
  // play-test 1: the ice cube read as a box (Unscramble ICE, then BOX): rounded corners, see-through, air bubbles, a puddle and a drip
  A.ice = E('c1', 32, 57, 21, 3.6, ' opacity="0.7"') + P('c2', 'M51 26Q52 24.6 50.2 25.4L34.4 32.6Q33 33.4 33 35V51.6Q33 54 35.2 53L49 46.6Q51 45.6 51 43.6Z', ' opacity="0.85"')
    + P('c', 'M13 26Q12 24.6 13.8 25.4L29.6 32.6Q31 33.4 31 35V51.6Q31 54 28.8 53L15 46.6Q13 45.6 13 43.6Z', ' opacity="0.85"')
    + P('c1', 'M15 23.6Q12.4 22.4 15.2 21L29.6 14Q32 12.8 34.4 14L48.8 21Q51.6 22.4 49 23.6L34.4 30.6Q32 31.8 29.6 30.6Z')
    + L('w', 1.8, 'M17 31.6V41.4', ' opacity="0.8" stroke-linecap="round"') + E('w', 26, 20, 5, 1.6, ' opacity="0.85" transform="rotate(-25 26 20)"')
    + C('w', 23, 41, 1.5, ' opacity="0.75"') + C('w', 26.4, 45, 1, ' opacity="0.75"') + C('w', 41, 37, 1.4, ' opacity="0.7"') + C('w', 44, 42.4, 0.9, ' opacity="0.7"')
    + P('c', 'M53 45Q55.6 49.4 53 51.4Q50.4 49.4 53 45Z') + C('w', 52.4, 49.6, 0.7, ' opacity="0.8"');
  A.honey = sh(18) + R('y3', 14, 20, 36, 38, 8) + R('y2', 14, 19, 35, 37, 8) + R('y', 17, 22, 29, 29, 6) + R('n2', 16, 11, 32, 10, 3) + R('n', 16, 10, 32, 9, 3) + P('y2', 'M22 19V24Q22 27 24 27Q26 27 26 24V19Z') + P('y2', 'M36 19V29Q36 32 38 32Q40 32 40 29V19Z') + shine(23, 34, -70);
  A.cotton = sh(16) + [[22, 32, 10], [34, 25, 11], [44, 34, 10], [32, 40, 12], [28, 34, 9]].map(([x, y, r]) => C('e1', x, y, r + 1.4)).join('') + C('w', 22, 32, 10) + C('w', 34, 25, 11) + C('w', 44, 34, 10) + C('w', 32, 40, 12) + C('w2', 38, 44, 7) + C('w', 28, 34, 9) + C('w3', 40, 30, 2, ' opacity="0.6"') + C('w3', 26, 40, 2.4, ' opacity="0.6"');
  // ---- land and water: a scene in a rounded frame ----
  const scene = (sky, body) => R('b3', 4, 6, 56, 52, 8, ' opacity="0.25"') + R(sky, 4, 4, 56, 52, 8) + body;
  const sea = (y) => P('b', `M4 ${y}H60V48Q60 56 52 56H12Q4 56 4 48Z`) + L('b1', 1.6, `M10 ${y + 6}Q13 ${y + 4} 16 ${y + 6}M30 ${y + 11}Q33 ${y + 9} 36 ${y + 11}M46 ${y + 5}Q49 ${y + 3} 52 ${y + 5}`);
  const grass = y => P('g', `M4 ${y}H60V48Q60 56 52 56H12Q4 56 4 48Z`);
  A.mountain = scene('b1', grass(46) + P('e2', 'M8 48L30 10L54 48Z') + P('e1', 'M8 48L30 10L28 48Z') + P('w', 'M23.5 21L30 10L36.8 21.6L33 19.6L30 22.4L26.6 19.6Z') + P('g2', 'M4 46Q20 42 32 46Q46 50 60 45V50H4Z'));
  A.hill = scene('b1', P('g2', 'M4 46Q32 18 60 46V48Q60 56 52 56H12Q4 56 4 48Z') + P('g', 'M4 47Q30 21 60 47V48Q60 56 52 56H12Q4 56 4 48Z') + P('g1', 'M16 38Q26 28 36 28Q24 32 20 40Z', ' opacity="0.7"') + C('y', 50, 14, 5));
  A.valley = scene('b1', P('e2', 'M4 50V22L22 8L30 44Z') + P('e2', 'M60 50V20L42 10L34 44Z') + P('e1', 'M4 50V22L22 8L18 46Z') + P('g', 'M4 48Q32 34 60 48Q60 56 52 56H12Q4 56 4 48Z') + L('b', 3, 'M32 40Q28 46 34 50Q38 53 34 56'));
  A.island = scene('b1', sea(36) + E('t', 32, 40, 18, 7) + E('t1', 30, 38.6, 15, 5) + L('n', 2.6, 'M33 38Q34 26 30 16') + P('g', 'M30 16Q20 12 14 18Q22 15 30 18Q24 22 22 28Q28 21 31 18Q36 22 38 28Q37 20 32 17Q40 14 46 18Q40 11 30 16Z'));
  A.lake = scene('g1', grass(30) + E('b2', 32, 41, 20, 9) + E('b', 32, 40, 19, 8) + L('b1', 1.6, 'M22 38Q25 36 28 38M36 42Q39 40 42 42') + C('g2', 12, 26, 5) + R('n', 11, 28, 2, 4) + C('g2', 52, 25, 5) + R('n', 51, 27, 2, 4));
  A.plain = scene('b1', grass(32) + P('g1', 'M4 32H60V36H4Z') + L('g2', 1.4, 'M10 44L12 40L14 44M24 50L26 46L28 50M40 42L42 38L44 42M50 50L52 46L54 50M18 38L19.6 35L21 38') + C('y', 14, 16, 5) + E('w', 44, 16, 8, 3.4));
  A.desert = scene('y1', P('t', 'M4 40Q20 30 36 38Q48 32 60 36V48Q60 56 52 56H12Q4 56 4 48Z') + P('t1', 'M4 46Q24 40 42 48Q52 44 60 46V48Q60 56 52 56H12Q4 56 4 48Z') + C('y', 48, 15, 6)
    + R('g2', 17, 22, 6, 22, 3) + R('g', 17, 22, 5, 21, 2.5) + L('g', 4, 'M18 34H12V27M22 31H27V25'));
  A.river = scene('g1', grass(4) + P('b', 'M26 4H38Q34 16 42 26Q50 38 38 46Q32 51 34 56H20Q18 48 26 42Q34 36 28 26Q20 14 26 4Z') + L('b1', 1.6, 'M31 10Q30 16 34 22M34 34Q36 38 31 43')
    + C('g2', 12, 20, 5) + R('n', 11, 23, 2, 4) + C('g2', 52, 44, 5) + R('n', 51, 47, 2, 4));
  A.ocean = scene('b1', sea(26) + L('w', 1.6, 'M8 26Q14 22 20 26Q26 22 32 26Q38 22 44 26Q50 22 56 26') + C('y', 46, 13, 5) + P('w', 'M12 14Q16 10 20 14Q24 12 26 15H12Z'));
  A.waterfall = scene('b1', P('e2', 'M4 12H28V56H12Q4 56 4 48Z') + P('e1', 'M4 12H28V16H4Z') + P('b1', 'M28 16H36V48H28Z') + L('w', 1.4, 'M30 18V46M33.5 18V46') + P('b', 'M20 46Q32 42 60 46V48Q60 56 52 56H20Z') + E('w', 32, 47, 8, 2.4, ' opacity="0.8"') + P('g', 'M36 16H60V20H36Z'));
  A.pond = scene('g1', grass(28) + E('b2', 32, 41, 16, 8) + E('b', 32, 40, 15, 7) + E('g2', 26, 38, 4, 1.6) + L('g2', 1.8, 'M46 40V30M49 41V32') + E('n', 46, 29, 1.6, 3) + E('n', 49, 31, 1.6, 3));
  A.farm = scene('b1', grass(40) + P('r2', 'M14 44V26L24 18L34 26V44Z') + P('r', 'M15 44V26.5L24 19.5L33 26.5V44Z') + R('w', 20, 32, 8, 12) + L('r2', 1.4, 'M20 32L28 44M28 32L20 44') + P('n', 'M12 27L24 17L36 27L34 28L24 20L14 28Z')
    + R('e1', 40, 22, 8, 22, 4) + E('e', 44, 22, 4, 2) + L('n', 1.4, 'M36 48H58M38 46V50M44 46V50M50 46V50M56 46V50'));
  A.city = scene('b1', R('e1', 6, 26, 12, 30) + R('e', 20, 14, 12, 42) + R('e2', 34, 22, 10, 34) + R('e1', 46, 30, 12, 26)
    + [[8, 30], [8, 38], [22, 18], [22, 26], [22, 34], [36, 26], [36, 34], [48, 34], [48, 42], [12, 46], [26, 44], [52, 50]].map(([x, y]) => R('y1', x, y, 3, 4)).join(''));
  // ---- map words ----
  const rose = d => { const arm = (k, p) => P(k == d ? 'r' : 'e1', p); return sh(20) + C('n2', 32.6, 32.6, 26) + C('n', 32, 32, 25) + C('m1', 32, 32, 21)
    + arm('w', 'M32 28L6 32L32 36Z') + arm('e', 'M32 28L58 32L32 36Z') + arm('s', 'M28 32L32 58L36 32Z') + arm('n', 'M28 32L32 6L36 32Z')
    + ({n: P('r2', 'M32 6L36 32H32Z'), s: P('r2', 'M32 58L36 32H32Z'), e: P('r2', 'M58 32L32 36V32Z'), w: P('r2', 'M6 32L32 36V32Z')})[d] + C('k2', 32, 32, 2.6); };
  for (const d of 'nsew') A['dir-' + d] = rose(d);
  A.compass = rose('n'); // the tool (compass-rose of d-art-g.js is in the part teaches, which a round may not have)
  const sheet = (side) => { const b = {top: [8, 8, 48, 6], bottom: [8, 50, 48, 6], left: [8, 8, 6, 48], right: [50, 8, 6, 48]}[side];
    return sh(24, 60) + R('m3', 9, 10, 48, 48, 3) + R('m1', 8, 8, 48, 48, 3) + L('t2', 2, 'M14 44Q24 34 34 38Q44 42 50 26', ' stroke-dasharray="3 3"') + C('g', 20, 22, 4) + R('n', 19.2, 24, 1.6, 4) + C('b1', 42, 44, 4)
      + R('r', ...b, 2) + ({top: P('r', 'M32 16L27 22H37Z'), bottom: P('r', 'M32 48L27 42H37Z'), left: P('r', 'M16 32L22 27V37Z'), right: P('r', 'M48 32L42 27V37Z')})[side]; };
  for (const s of ['top', 'bottom', 'left', 'right']) A['edge-' + s] = sheet(s);
  A.ruler = sh(26, 46) + P('y2', 'M6 26L58 26V42L6 42Z') + R('y', 6, 24, 52, 16, 2) + L('y3', 1.4, 'M10 24V32M15 24V29M20 24V32M25 24V29M30 24V34M35 24V29M40 24V32M45 24V29M50 24V32M55 24V29') + R('y1', 8, 36, 48, 2, 1, ' opacity="0.8"');
  A.scale = sh(22) + R('e2', 30, 14, 4, 40, 2) + R('e2', 20, 54, 24, 5, 2) + L('e3', 2.4, 'M10 20H54') + C('y', 32, 14, 3.4) + L('e2', 1.2, 'M10 20L4 36M10 20L16 36M54 20L48 36M54 20L60 36')
    + P('y2', 'M3 36H17Q16 42 10 42Q4 42 3 36Z') + P('y2', 'M47 36H61Q60 42 54 42Q48 42 47 36Z');
  // ---- helpers of the community: a person, their hat and what they hold ----
  const person = (shirt, hat, prop, o = {}) => sh(20, 61) + P(shirt + '2', 'M10 62Q10 44 22 41H42Q54 44 54 62Z') + P(shirt, 'M12 62Q12 46 23 43H41Q52 46 52 62Z') + (o.coat || '')
    + R('s2', 28.6, 36, 7, 7, 2) + C('n3', 32, 25, 11.6) + C('s', 32, 27, 10.4) + C('k2', 28.2, 27, 1.3) + C('k2', 35.8, 27, 1.3) + L('k2', 1.3, 'M28.8 31.4Q32 34 35.2 31.4') + E('p1', 26, 30.4, 1.8, 1, ' opacity="0.7"') + E('p1', 38, 30.4, 1.8, 1, ' opacity="0.7"')
    + (hat || '') + (prop || '');
  const cap = c => P(c + '2', 'M20 22Q20 12 32 12Q44 12 44 22Z') + P(c, 'M21 21Q21 13 32 13Q43 13 43 21Z') + P(c + '2', 'M20 21H48Q48 24 44 24H20Z');
  const chefHat = P('w3', 'M22 20V12Q16 10 18 5Q21 1 26 4Q29 0 34 2Q38 0 42 4Q47 2 47 8Q47 11 42 12V20Z') + P('w', 'M23 19V11.6Q18 10 19.4 6Q22 2.6 26.4 5.4Q29 1.6 33.6 3.4Q37.6 1.6 41 5.4Q45.4 4 45.4 8Q45 10.6 41 11.6V19Z') + R('w2', 22, 17, 20, 4, 1);
  const badge = c => P(c, 'M42 48L43.4 51L46.6 51.3L44.2 53.4L45 56.6L42 55L39 56.6L39.8 53.4L37.4 51.3L40.6 51Z');
  A.firefighter = person('y2', P('r2', 'M16 22Q16 9 32 9Q48 9 48 22Z') + P('r', 'M17.6 21Q17.6 10.6 32 10.6Q46.4 10.6 46.4 21Z') + P('r2', 'M12 21H52Q52 25 48 25H16Q12 25 12 21Z') + R('y', 29, 12, 6, 7, 1.5),
    L('w', 2.6, 'M14 52H50') + L('k2', 1, 'M14 50.6H50M14 53.4H50', ' opacity="0.25"'));
  A.police = person('b2', cap('b3') + C('y', 32, 16.5, 2.4), badge('y') + L('b3', 1.2, 'M32 44V62'));
  A.pilot = () => person('w2', cap('b3') + L('y', 1.6, 'M27 17H37') + C('y', 32, 17, 1.6), R('b3', 40, 48, 8, 2, 1) + L('y', 1.6, 'M38 49H50') + put('plane', 44, 2, .3));
  A.farmer = person('b', P('t2', 'M10 21Q10 18 16 18H48Q54 18 54 21Q54 24 48 24H16Q10 24 10 21Z') + P('t', 'M21 19Q21 8 32 8Q43 8 43 19Z') + R('r', 21, 16, 22, 3),
    R('r', 12, 44, 8, 18) + R('r', 44, 44, 8, 18) + L('r2', 1.4, 'M12 50H20M12 56H20M44 50H52M44 56H52') + C('y', 26, 50, 1.6) + C('y', 38, 50, 1.6) + L('g', 2, 'M56 62V40') + P('y', 'M56 40Q52 34 56 28Q60 34 56 40Z'));
  A.baker = () => person('w2', chefHat, put('bread', 36, 40, .38));
  A.chef = person('w2', chefHat, L('e2', 3, 'M54 46L62 40') + E('e2', 48, 48, 9, 4) + E('e1', 47.4, 47, 8, 3) + C('k2', 22, 50, 1.4) + C('k2', 22, 55, 1.4));
  A.painter = person('o', P('r2', 'M18 20Q18 11 32 11Q46 13 46 20Z') + C('r', 32, 10, 2), E('n1', 46, 52, 10, 6) + C('r', 42, 50, 1.8) + C('b', 47, 49, 1.8) + C('y', 51, 52, 1.8) + C('g', 45, 55, 1.6) + L('n2', 2, 'M16 62L24 46') + P('b', 'M24 46L26 41L27 47Z'));
  const coat = P('w', 'M12 62Q12 46 23 43H28L32 52L36 43H41Q52 46 52 62Z') + L('w3', 1.2, 'M32 52V62');
  A.doctor = person('b1', '', L('e3', 1.8, 'M25 43Q23 54 30 56M39 43Q41 54 34 56') + C('e2', 32, 57, 2.6) + C('e1', 32, 57, 1.4), {coat});
  A.dentist = () => person('c1', '', put('tooth', 40, 40, .34), {coat});
  A.teacher = person('v', P('n3', 'M20.4 30Q18 14 32 13Q46 14 43.6 30Q43 21 38 18H26Q21 21 20.4 30Z'), R('n', 40, 36, 22, 18, 2) + R('g3', 42, 38, 18, 14, 1) + L('w', 1.2, 'M45 42H55M45 46H52') + L('n2', 2, 'M38 50L46 44'));
  A.librarian = () => person('g', P('n3', 'M20 30Q18 14 32 13Q46 14 44 30Q43 21 38 18H26Q21 21 20 30Z') + L('k2', 1.2, 'M26 27H30M34 27H38M30 27H34', ' opacity="0.8"') + C('w', 28.2, 27, 2.6, ' fill-opacity="0.2" stroke="var(--a-k2)" stroke-width="1"') + C('w', 35.8, 27, 2.6, ' fill-opacity="0.2" stroke="var(--a-k2)" stroke-width="1"'), put('books', 34, 36, .42));
  A.vet = () => person('c', cap('c2'), put('dog', 34, 34, .45));
  A.builder = person('o', P('y2', 'M17 22Q17 9 32 9Q47 9 47 22Z') + P('y', 'M18.4 21Q18.4 10.4 32 10.4Q45.6 10.4 45.6 21Z') + P('y2', 'M14 21H50Q50 24.4 46 24.4H18Q14 24.4 14 21Z') + R('y1', 30, 10, 4, 11, 2),
    L('y', 3, 'M20 44V62M44 44V62') + L('n', 3, 'M52 62L58 46') + R('e2', 52, 42, 11, 6, 1.5));
  A['mail-carrier'] = () => person('b1', cap('b2'), L('n2', 2, 'M22 43L44 58') + R('n', 38, 50, 16, 12, 2) + R('n1', 38, 50, 16, 4, 2) + put('mail', 40, 39, .25));
  A['bus-driver'] = () => person('b2', cap('e2'), put('bus', 36, 40, .38));
  A['trash-worker'] = person('o', cap('g2'), L('y', 3, 'M20 44V62M44 44V62') + R('g2', 44, 42, 16, 20, 2) + R('g', 43, 40, 18, 4, 1.5) + L('g2', 1.4, 'M48 46V58M52 46V58M56 46V58'));
  // ---- colours, symbols, needs and wants ----
  const splat = c => sh(20) + P(c + '2', 'M32 9Q40 8 42 15Q50 12 53 19Q57 26 51 31Q58 37 52 44Q48 51 41 48Q37 56 29 53Q21 56 18 48Q9 49 9 41Q6 34 13 30Q8 22 15 17Q20 11 26 14Q27 9 32 9Z')
    + P(c, 'M32 10.6Q39 10 41 16.6Q48.6 14 51.4 20Q55 26 49.4 31Q56 36.6 50.6 43Q47 49 40.6 46.4Q36.6 54 29.4 51.4Q22 54 19.4 46.6Q11 47.6 11 41Q8.4 34.6 15 30.4Q10.4 23 16.4 18.4Q21 13 26.6 15.6Q27.6 10.6 32 10.6Z') + shine(22, 22, -40);
  for (const c of [['blue', 'b'], ['green', 'g'], ['yellow', 'y'], ['black', 'k2']]) A['paint-' + c[0]] = splat(c[1]);
  A['bald-eagle'] = sh(18) + P('n2', 'M10 30Q20 18 32 26Q44 18 54 30Q46 30 42 36L40 52H24L22 36Q18 30 10 30Z') + P('n', 'M14 31Q22 23 30 29L26 48H25L23 36Q20 32 14 31Z') + P('n', 'M50 31Q42 23 34 29L38 48H39L41 36Q44 32 50 31Z')
    + C('w', 32, 20, 9) + C('w2', 33, 22, 6, ' opacity="0.6"') + P('y', 'M36 20L44 22L38 26Z') + P('y2', 'M38 24L44 22L40 27Z') + C('k2', 34.6, 18, 1.4) + L('y', 2, 'M28 52V58M36 52V58');
  A.kangaroo = sh(24) + L('n2', 5, 'M24 46Q10 50 6 58') + E('n', 30, 40, 12, 14) + E('t', 32, 44, 6, 7) + C('n', 40, 22, 8) + P('n', 'M36 16L34 4L40 13Z') + P('n2', 'M42 15L46 4L46 15Z') + E('n', 47, 25, 6, 4) + C('k2', 42, 20, 1.3) + C('k2', 52.4, 24.6, 1.4)
    + L('n2', 4, 'M38 46L42 58H50') + L('n2', 3, 'M38 32L44 38');
  A.panda = sh(22) + E('w2', 32, 46, 18, 13) + E('k2', 18, 54, 6, 5) + E('k2', 46, 54, 6, 5) + E('k2', 32, 40, 17, 5) + C('k2', 18, 14, 6) + C('k2', 46, 14, 6) + C('w', 32, 26, 15)
    + E('k2', 25, 25, 4.4, 5.6, ' transform="rotate(25 25 25)"') + E('k2', 39, 25, 4.4, 5.6, ' transform="rotate(-25 39 25)"') + C('w', 25.6, 24, 1.4) + C('w', 38.4, 24, 1.4) + E('k2', 32, 31, 2.6, 1.8) + L('k2', 1.2, 'M29 34Q32 36 35 34');
  A.teddy = sh(20) + C('n2', 18, 14, 6) + C('n2', 46, 14, 6) + C('t', 18, 14, 3) + C('t', 46, 14, 3) + E('n', 32, 46, 15, 13) + E('t', 32, 48, 8, 7) + C('n2', 15, 56, 6) + C('n2', 49, 56, 6) + C('n', 32, 25, 13)
    + E('t', 32, 30, 6, 4.6) + E('k2', 32, 28, 2.4, 1.6) + C('k2', 27, 22, 1.6) + C('k2', 37, 22, 1.6) + L('k2', 1.2, 'M30 32Q32 33.6 34 32') + P('r', 'M26 38L32 41L38 38L38 44L32 41L26 44Z');
  A.food = () => sh(26, 55) + E('w3', 32, 46, 27, 9) + E('w', 32, 44.6, 26, 8) + E('w2', 32, 44.6, 18, 5) + put('apple', 8, 18, .45) + put('bread', 28, 22, .5);
  A.sneakers = sh(26, 54) + P('p2', 'M6 50V34Q6 28 12 28H24Q28 34 36 36L50 38Q58 40 58 46V50Z') + P('p', 'M7 46V33Q7 29 12 29H23Q28 35 36 37L49 39Q57 41 57 46Z') + R('w', 5, 46, 54, 6, 3)
    + L('w', 1.6, 'M22 32L28 36M20 35L26 38M25 30L31 34') + P('y', 'M36 40L48 41L44 44Z') + R('y', 8, 49, 48, 1.6, .8, ' opacity="0.8"');
  A.pool = sh(26) + R('c2', 6, 20, 52, 36, 6) + R('c', 8, 22, 48, 32, 5) + L('c1', 1.8, 'M12 32Q16 29 20 32Q24 35 28 32M34 42Q38 39 42 42Q46 45 50 42') + L('e1', 2.4, 'M46 8V28M54 8V28M46 14H54M46 20H54') + C('r', 22, 44, 5) + C('w', 22, 44, 2.6);
  A.puzzle = sh(20) + P('g2', 'M10 18H24Q22 10 30 10Q38 10 36 18H50V30Q58 28 58 36Q58 44 50 42V56H10Z') + P('g', 'M11 19H25.6Q23 11.4 30 11.4Q37 11.4 34.4 19H49V31.6Q56.6 29.4 56.6 36Q56.6 42.6 49 40.6V54.4H11Z') + shine(18, 25);
  A.robot = sh(18) + R('e2', 16, 30, 32, 24, 5) + R('e1', 16, 29, 31, 23, 5) + R('b', 22, 36, 20, 10, 2) + C('y', 27, 41, 2) + C('r', 37, 41, 2) + R('e2', 20, 10, 24, 17, 4) + R('e1', 20, 9, 23, 16, 4) + C('c', 27, 17, 3) + C('c', 37, 17, 3) + R('e3', 27, 22, 10, 2, 1)
    + L('e3', 1.6, 'M32 9V4') + C('r', 32, 4, 2) + R('e2', 10, 32, 6, 14, 3) + R('e2', 48, 32, 6, 14, 3) + R('e3', 20, 54, 8, 5, 2) + R('e3', 36, 54, 8, 5, 2);
  A.breakfast = sh(26, 55) + E('b2', 32, 46, 27, 9) + E('b1', 32, 44.6, 26, 8) + E('w', 22, 41, 10, 6.4) + C('y', 22, 41, 3.6) + C('y1', 21, 40, 1.2) + C('o2', 44, 42, 7) + C('o', 44, 41.4, 6.2) + L('o1', 1, 'M44 36V47M39 41.4H49M40.4 38L47.6 45M47.6 38L40.4 45');
  A['sun-hat'] = sh(26, 50) + E('t2', 32, 42, 28, 9) + E('t', 32, 40.6, 27, 8) + P('t', 'M18 40Q18 20 32 20Q46 20 46 40Z') + P('t1', 'M21 34Q22 23 32 22Q26 26 25 35Z', ' opacity="0.8"') + R('p', 18, 33, 28, 5, 1) + C('y', 44, 35, 3) + C('o', 44, 35, 1.4);
  return A;
})();
// the drawings go into ART when first read (a getter each: some hold drawings of d-art-b.js, which may load after this part)
for (const k of Object.keys(PKA)) if (!Object.prototype.hasOwnProperty.call(ART, k)) Object.defineProperty(ART, k, {get() { return typeof PKA[k] == 'function' ? PKA[k]() : PKA[k]; }, enumerable: true, configurable: true});
// a choice's words -> its drawing (only words whose picture alone shows the answer to a child who hears the question)
const PKCP = (() => {
  const m = {}, add = (art, ...ws) => { for (const w of ws) m[w] = art; };
  add('push', 'push'); add('pull', 'pull'); add('twist', 'twist'); add('fall-down', 'down'); add('go-up', 'up'); add('go-side', 'sideways');
  add('pillow', 'a pillow'); add('rock', 'a rock'); add('brick', 'a brick'); add('spoon', 'a spoon'); add('cotton', 'a cotton ball'); add('sponge', 'a sponge');
  add('mirror', 'a mirror'); add('sock', 'a sock'); add('towel', 'a towel'); add('rubber-band', 'a rubber band'); add('glass', 'a glass cup');
  add('duck', 'a rubber duck'); add('coin', 'a coin'); add('key', 'a key'); add('leaf', 'a leaf'); add('feather', 'a feather'); add('paper', 'paper');
  add('bottle', 'a glass bottle'); add('flashlight', 'a flashlight'); add('book', 'a book'); add('moon', 'the moon'); add('blanket', 'a blanket'); add('rug', 'a rug');
  add('rattle', 'a rattle'); add('water', 'water', 'clean water'); add('block', 'a block'); add('pencil', 'a pencil'); add('ball', 'a ball'); add('juice', 'juice');
  add('milk', 'milk'); add('car', 'a toy car'); add('ice', 'ice'); add('honey', 'honey'); add('crayon', 'a crayon');
  for (const d of ['north', 'south', 'east', 'west']) add('dir-' + d[0], d);
  for (const s of ['top', 'bottom', 'left', 'right']) add('edge-' + s, s);
  add('compass', 'compass'); add('clock', 'clock'); add('ruler', 'ruler'); add('scale', 'scale');
  for (const l of ['mountain', 'valley', 'island', 'lake', 'plain', 'desert', 'river', 'hill', 'ocean', 'waterfall', 'beach', 'volcano']) add(l, l, 'a ' + l, 'an ' + l);
  add('cloud', 'a cloud'); add('bald-eagle', 'the bald eagle'); add('kangaroo', 'a kangaroo'); add('panda', 'a panda'); add('lion', 'a lion');
  const job = (art, ...ws) => add(art, ...ws.flatMap(w => ['a ' + w, w + 's']));
  job('firefighter', 'firefighter'); job('police', 'police officer'); job('pilot', 'pilot'); job('farmer', 'farmer'); job('baker', 'baker'); job('painter', 'painter');
  job('doctor', 'doctor'); job('teacher', 'teacher'); job('dentist', 'dentist'); job('librarian', 'librarian'); job('vet', 'vet', 'veterinarian'); job('builder', 'builder');
  job('mail-carrier', 'mail carrier'); job('bus-driver', 'bus driver', 'school bus driver'); job('chef', 'chef'); job('trash-worker', 'sanitation worker');
  for (const c of ['blue', 'green', 'yellow', 'black']) add('paint-' + c, c);
  add('food', 'food'); add('sneakers', 'fancy sneakers'); add('gamepad', 'a video game', 'a game'); add('teddy', 'a toy', 'a new toy'); add('house', 'a home');
  add('coat', 'warm winter clothes', 'a warm coat', 'a coat'); add('pool', 'a swimming pool'); add('puzzle', 'a puzzle'); add('bike', 'a bike'); add('sun-hat', 'a sun hat');
  add('robot', 'a toy robot'); add('bed', 'a bed'); add('breakfast', 'a healthy breakfast'); add('city', 'city'); add('farm', 'farm'); add('pond', 'pond');
  return m;
})();
// the picture answers of a K item, as cp: {choice: [art, '']} (the second field, the old emoji fallback, is empty: every one is drawn)
let PKCPD = 0;
function pkCpOn() {
  if (PKCPD || typeof BANK == 'undefined' || !BANK.civ) return;
  PKCPD = 1;
  for (const id of ['sci_phys', 'geo_world', 'civ']) for (const it of BANK[id] || []) {
    if (it.lv == 1 && it.cp && !it.pkcp && Object.keys(it.cp).some(x => !ART[it.cp[x][0]] && PKCP[x])) { // a picture never drawn: ours, for Pre-K and K
      const c0 = it.cp, c1 = Object.fromEntries(Object.entries(c0).map(([x, v]) => [x, !ART[v[0]] && PKCP[x] ? [PKCP[x], ''] : v]));
      it.pkcp = 2;
      Object.defineProperty(it, 'cp', {get: () => (typeof S != 'undefined' && S && (S.grade === -1 || S.grade === 0) ? c1 : c0), enumerable: true, configurable: true});
    }
    if (it.lv != 1 || it.cp || it.pkcp || (it.form || 'choice') != 'choice' || !Array.isArray(it.d)) continue;
    const all = [it.a, ...it.d.map(x => (Array.isArray(x) ? x[0] : x))];
    // a compass, a map's edge or an arrow is a picture only beside its own kind ("the opposite of north": south, east, west, up is not)
    const grp = x => (/^(dir|edge|go)-|^fall-/.exec(PKCP[x]) || [''])[0].replace('fall-', 'go-');
    if (!all.every(x => PKCP[x]) || new Set(all.map(grp)).size > 1) continue;
    const cp = Object.fromEntries(all.map(x => [x, [PKCP[x], '']]));
    it.pkcp = 1;
    Object.defineProperty(it, 'cp', {get: () => (typeof S != 'undefined' && S && (S.grade === -1 || S.grade === 0) ? cp : undefined), enumerable: true, configurable: true});
  }
}
// once the banks are in (the data file may load after this part): at load, and before a bank question is drawn
pkCpOn();
if (typeof genBank == 'function' && !genBank.pk) {
  const g0 = genBank;
  genBank = function () { pkCpOn(); return g0.apply(this, arguments); };
  genBank.pk = 1;
}
