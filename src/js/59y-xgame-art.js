/* ---------- HERO-XGAME: the pictures of the cross-game prizes (part xgame, with 59x-xgame.js) ----------
   Original art drawn in code with the Game Room's helpers (ghC, ghE, ghR, ghP, ghL, ghBall, ghShad, ghPts in 59-game-hub.js; the part
   loads after games). Object-art rules of DESIGN_SYSTEM 6.5: light from the top left, shade / base / highlight, roles var(--a-x) only,
   no ids, gradients, filters, text or raw colours. Pictures only: the names are words behind XG_W1 (59x-xgame.js).
   XG_DECO[id](): a fair decoration in its own frame, standing on (0, 0), about 90 wide and up to 90 high (drawn in the Game Room's
   fair and in the book). xgStampArt(game, tier): a round stamp on a 64 grid, the game's emblem on a scalloped badge of the tier's hue. */
const XG_DECO = {
  // a flower bed: a curved bed of earth with five flowers
  flowers() {
    let s = ghShad(0, 1, 40, 4) + ghE(0, -3, 38, 9, 'n2') + ghE(-2, -5, 35, 7, 'n') + ghE(-12, -7, 12, 2.4, 'n1', .7);
    [[-26, -14, 'r'], [-13, -22, 'y'], [0, -16, 'p'], [13, -24, 'v'], [26, -13, 'o']].forEach(([x, y, h]) => {
      s += ghL(`M${x} -4Q${x - 2} ${(y - 4) / 2} ${x} ${y}`, 'g2', 2.2) + ghE(x - 4, (y - 4) / 2 + 2, 4, 2, 'g', 1, -30);
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; s += ghC(x + Math.cos(a) * 4.2, y + Math.sin(a) * 4.2, 3.4, h + '2'); }
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5 - Math.PI / 2; s += ghC(x - .4 + Math.cos(a) * 3.8, y - .4 + Math.sin(a) * 3.8, 2.9, h); }
      s += ghBall(x, y, 2.6, 'y');
    });
    return s;
  },
  // paper lanterns on a string between two poles
  lanterns() {
    let s = ghShad(-40, 1, 5, 1.6) + ghShad(40, 1, 5, 1.6) + ghR(-42, -70, 4, 70, 2, 'n2') + ghR(38, -70, 4, 70, 2, 'n2') +
      ghR(-41.4, -70, 1.4, 68, .7, 'n1', .8) + ghR(38.6, -70, 1.4, 68, .7, 'n1', .8) + ghL('M-40 -68Q0 -44 40 -68', 'e3', 1.4);
    [[-26, -58, 'r'], [-10, -52, 'y'], [8, -52, 'g'], [24, -57, 'b']].forEach(([x, y, h]) => {
      s += ghL(`M${x} ${y}v4`, 'e3', 1.2) + ghE(x + .8, y + 13, 7.4, 9, h + '2') + ghE(x - .3, y + 12, 6.6, 8.2, h) +
        ghL(`M${x - 6} ${y + 12}h12M${x - 5} ${y + 8}h10M${x - 5} ${y + 16}h10`, h + '2', .9, .7) + ghR(x - 3, y + 3, 6, 2.4, 1, 'n2') +
        ghR(x - 3, y + 20.4, 6, 2.4, 1, 'n2') + ghE(x - 2.6, y + 8.6, 1.8, 3, 'w', .55, 20) + ghL(`M${x} ${y + 23}v4`, h, 1.4);
    });
    return s;
  },
  // a kite on a long string, tied to a little stake
  kite() {
    const k = (dx, dy, c) => ghPts([[0 + dx, -92 + dy], [16 + dx, -74 + dy], [0 + dx, -46 + dy], [-16 + dx, -74 + dy]]);
    let s = ghShad(22, 1, 5, 1.4) + ghR(20.6, -9, 3, 9, 1, 'n2') + ghL('M22 -8C14 -24 18 -36 0 -48', 'e3', 1.1, .9) +
      ghP(k(1.2, 1.4), 'r2') + ghP(k(0, 0), 'r') + ghP(ghPts([[0, -92], [16, -74], [0, -74]]), 'y') + ghP(ghPts([[0, -74], [-16, -74], [0, -46]]), 'y') +
      ghL('M0 -92V-46M-16 -74H16', 'r3', 1.2, .7) + ghE(-5, -82, 2.4, 4, 'w', .5, 35) + ghL('M0 -46C-6 -38 6 -32 0 -24', 'e3', 1);
    [[-2, -40, 'b'], [2, -32, 'g'], [-1, -25, 'p']].forEach(([x, y, h]) => { s += ghP(`M${x} ${y}l-5 -3v6Z`, h) + ghP(`M${x} ${y}l5 -3v6Z`, h + '2'); });
    return s;
  },
  // a round fountain: a stone basin, a little bowl on a stem and water arcs
  fountain() {
    let s = ghShad(0, 1, 42, 4.6) + ghE(0, -8, 40, 10, 'e2') + ghR(-40, -14, 80, 8, 4, 'e2') + ghE(0, -14, 40, 10, 'e1') + ghE(0, -15, 34, 7.4, 'c') +
      ghE(-10, -17, 14, 2.6, 'w', .5) + ghR(-4, -40, 8, 26, 3, 'e2') + ghR(-3.4, -40, 3, 25, 1.5, 'e1', .9) +
      ghE(0, -40, 15, 4.6, 'e2') + ghE(0, -41.5, 15, 4, 'e1') + ghE(0, -42, 11, 2.8, 'c');
    s += ghL('M-2 -44C-10 -64 -24 -60 -30 -18M2 -44C10 -64 24 -60 30 -18M0 -44C-2 -58 -10 -62 -14 -40M0 -44C2 -58 10 -62 14 -40', 'c1', 2.2, .9) +
      ghL('M0 -44V-60', 'w', 2.6, .9) + ghC(0, -62, 2.4, 'w', .9);
    for (const [x, y] of [[-30, -22], [30, -22], [-14, -36], [14, -36], [-22, -50], [22, -50]]) s += ghC(x, y, 1.4, 'w', .85);
    return s;
  },
  // a carousel: a striped tent roof, a flag, poles and two wooden ponies on a round floor
  carousel() {
    const pony = (x, y, h) => ghE(x, y, 9, 5, h + '2') + ghE(x - .5, y - .6, 8.2, 4.4, h) + ghR(x + 5, y - 11, 4.6, 9, 2, h) +
      ghE(x + 9, y - 10.5, 5, 3, h) + ghC(x + 10, y - 11, .9, 'k') + ghL(`M${x - 6} ${y + 3}l-2 6M${x + 5} ${y + 3}l2 6`, h + '2', 2) +
      ghL(`M${x - 8} ${y - 1}q-5 2 -4 8`, 'n2', 1.6) + ghR(x - 3, y - 6, 6, 2.4, 1, 'r');
    let s = ghShad(0, 1, 44, 4.6) + ghE(0, -5, 42, 8, 'n2') + ghE(0, -7, 42, 7.4, 'n') + ghR(-42, -10, 84, 4, 2, 't1');
    for (const x of [-30, -10, 10, 30]) s += ghR(x - 1.2, -62, 2.4, 54, 1.2, 'y2') + ghR(x - 1.2, -62, 1, 54, .5, 'y1');
    s += pony(-18, -26, 'w') + pony(16, -32, 't');
    let roof = '', roof2 = '';
    for (let i = 0; i < 6; i++) { const x0 = -46 + i * 92 / 6, x1 = x0 + 92 / 6; const tri = ghPts([[0, -92], [x0, -62], [x1, -62]]); if (i % 2) roof += tri; else roof2 += tri; }
    s += ghP(roof2, 'w') + ghP(roof, 'b') + ghP('M0 -92L46 -62H0Z', 'k', .1);
    let sc = 'M-46 -62';
    for (let i = 0; i < 6; i++) sc += 'a7.67 6 0 0 0 15.33 0';
    s += ghP(sc + 'Z', 'y') + ghL('M0 -92V-104', 'e3', 1.6) + ghP('M0 -104L11 -100L0 -96Z', 'r') + ghBall(0, -92, 3, 'y');
    return s;
  },
  // a little steam engine and one carriage on a short track (the train that stops at the fair)
  train() {
    const wheel = (x, r) => ghC(x, -6, r, 'k2') + ghC(x - .5, -6.5, r * .55, 'e1') + ghC(x, -6, r * .2, 'e3');
    let s = ghShad(0, 1, 48, 3.4) + ghR(-50, -2, 100, 3, 1.5, 'n2');
    for (let x = -46; x < 50; x += 10) s += ghR(x, -1.5, 5, 2.4, 1, 'n1');
    s += ghR(-48, -26, 34, 18, 4, 'b2') + ghR(-48, -27, 33, 16, 4, 'b') + ghR(-44, -24, 10, 8, 2, 'c1') + ghR(-30, -24, 10, 8, 2, 'c1') +
      ghR(-50, -30, 38, 4, 2, 'r2') + ghL('M-13 -14H-6', 'e3', 2) + wheel(-40, 6) + wheel(-22, 6);
    s += ghR(-4, -24, 36, 16, 6, 'g2') + ghR(-4, -25, 35, 15, 6, 'g') + ghR(24, -38, 18, 30, 3, 'g2') + ghR(24, -39, 17, 29, 3, 'g') +
      ghR(27, -35, 11, 9, 2, 'c1') + ghR(22, -42, 22, 4, 2, 'r2') + ghR(2, -40, 7, 16, 2, 'k2') + ghR(0, -43, 11, 4, 2, 'k2') +
      ghE(2, -21, 3, 1.6, 'w', .5) + ghR(-6, -12, 50, 4, 2, 'r') + ghP('M44 -12L50 -4H40Z', 'r2') +
      wheel(4, 5) + wheel(16, 5) + wheel(33, 7.4) + ghBall(16, -27, 2.4, 'y') +
      ghC(5, -50, 4.6, 'w', .85) + ghC(-1, -58, 5.6, 'w', .7) + ghC(-9, -66, 6.4, 'w', .55);
    return s;
  },
  // an arch over the way in: two striped posts, a banner and a big star on top
  arch() {
    let s = ghShad(-34, 1, 8, 2) + ghShad(34, 1, 8, 2) + ghR(-40, -64, 12, 64, 3, 'r2') + ghR(28, -64, 12, 64, 3, 'r2') +
      ghR(-40, -64, 10, 64, 3, 'r') + ghR(28, -64, 10, 64, 3, 'r');
    for (let y = -58; y < 0; y += 12) s += ghR(-40, y, 10, 5, 0, 'w', .85) + ghR(28, y, 10, 5, 0, 'w', .85);
    s += ghL('M-34 -62Q0 -92 34 -62', 'v2', 10) + ghL('M-34 -63Q0 -93 34 -63', 'v', 7.4) + ghL('M-30 -66Q0 -90 30 -66', 'v1', 1.6, .8) +
      `<path ${ghF('y2')} stroke="var(--a-y2)" stroke-width="3" stroke-linejoin="round" d="${rwStarD(0, -84, 14, 7)}"/>` +
      `<path ${ghF('y')} d="${rwStarD(-.8, -85, 12.4, 6.2)}"/>` + ghE(-4, -89, 2.6, 1.6, 'w', .7, -30) + ghBall(-34, -66, 4, 'y') + ghBall(34, -66, 4, 'y');
    return s;
  },
  // fireworks over the fair: three bursts of light and the sparks falling
  fireworks() {
    const burst = (x, y, r, h) => {
      let d = '', e = '';
      for (let k = 0; k < 12; k++) {
        const a = k * Math.PI / 6, c = Math.cos(a), sn = Math.sin(a);
        d += `M${gh1(x + c * r * .3)} ${gh1(y + sn * r * .3)}L${gh1(x + c * r)} ${gh1(y + sn * r)}`;
        e += `M${gh1(x + c * r * 1.18)} ${gh1(y + sn * r * 1.18)}h.1`;
      }
      return ghL(d, h, 2.4) + ghL(e, h + '1', 3.4) + ghC(x, y, r * .2, 'w', .9);
    };
    return burst(-22, -70, 18, 'p') + burst(20, -78, 15, 'y') + burst(2, -46, 12, 'c') + ghL('M-22 -46V-6M20 -58V-8', 'e3', 1, .5) +
      ghR(-24, -8, 4, 8, 1, 'r') + ghR(18, -10, 4, 10, 1, 'b') + ghShad(-2, 1, 28, 2.4);
  },
};
// where each decoration stands in the Game Room's fair (GH.scene's frame: -420 to 1380 wide, the grass at about 160) and its size.
// The middle (about 470 to 790 past the ticket) is what a phone shows; wider screens show the rest.
const XG_DECO_AT = { flowers: [668, 168, .7], lanterns: [700, 150, .8], kite: [560, 96, .8], fountain: [1010, 166, .8], carousel: [1110, 160, .8],
  train: [880, 172, .8], arch: [-60, 166, .9], fireworks: [180, 112, 1] };
// the stamps' emblems (64 grid, centre 32 32, inside a circle of radius 15)
const XG_EMB = {
  hill: () => ghP('M18 42Q28 26 46 30V44H18Z', 'g') + ghR(25, 26, 14, 7, 3, 'r', 1) + ghC(27, 34, 3.4, 'k2') + ghC(38, 34, 3.4, 'k2') + ghR(29, 22, 7, 5, 2, 'c1'),
  hop: () => ghE(32, 28, 9, 11, 'p2') + ghE(31.4, 27.4, 8, 10, 'p') + ghE(28.6, 23.6, 2.2, 3.4, 'w', .6, 20) + ghL('M32 39Q30 43 33 47', 'e3', 1.2) + ghCloud(32, 46, .4),
  blocks: () => ghP(ghPts([[32, 18], [44, 24], [32, 30], [20, 24]]), 'g1') + ghP(ghPts([[20, 24], [32, 30], [32, 44], [20, 38]]), 'n') + ghP(ghPts([[32, 30], [44, 24], [44, 38], [32, 44]]), 'n2'),
  rally: () => ghL('M24 46V18', 'e3', 2) + ghR(24, 18, 18, 13, 1, 'w') + ghP('M24 18h6v6.5h-6ZM36 18h6v6.5h-6ZM30 24.5h6V31h-6Z', 'k2'),
  snack: () => ghP('M22 32H42L39 46H25Z', 'b') + ghL('M24 36H40M25 41H39', 'b2', 1.2, .8) + ghC(27, 29, 5, 'p') + ghC(34, 27, 6, 'p') + ghC(39, 30, 4, 'p') + ghC(33, 20, 2.6, 'r'),
  art: () => ghE(31, 34, 13, 10, 't') + ghC(25, 31, 2.6, 'r') + ghC(31, 28, 2.6, 'y') + ghC(37, 31, 2.6, 'b') + ghC(28, 38, 2.4, 'g') + ghE(37, 38, 3, 2.4, 'm') +
    ghL('M40 44L48 20', 'n2', 2.6) + ghL('M47 22L49 16', 'v', 3.4),
};
const XG_TIER = ['o', 'e', 'y']; // a stamp's hue by tier: copper, silver, gold
// a stamp: a scalloped badge in the tier's hue, a cream face, the game's emblem and the tier's stars
function xgStampArt(game, tier) {
  const h = XG_TIER[tier] || 'o';
  let sc = '';
  for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8; sc += `M${gh1(32 + Math.cos(a) * 27)} ${gh1(32 + Math.sin(a) * 27)}m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`; }
  let st = '';
  for (let i = 0; i <= tier; i++) { const x = 32 + (i - tier / 2) * 9; st += `<path ${ghF('y2')} d="${rwStarD(x + .4, 55.4, 4.4, 2.2)}"/><path ${ghF('y')} d="${rwStarD(x, 55, 4, 2)}"/>`; }
  return ghShad(32, 61, 22, 2.4) + ghP(sc, h + '2') + ghC(32, 32, 26, h + '2') + ghC(31.2, 31.2, 24.6, h) + ghC(32, 32, 18.4, h + '2') +
    ghC(32, 32, 17, 'm') + ghE(25, 22, 6, 3, 'w', .55, -35) + (XG_EMB[game] ? XG_EMB[game]() : '') + st;
}
