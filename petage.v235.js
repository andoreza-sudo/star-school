/* Whistlestop petage v235. BUILT by tools/build.py from 17b-pet-age.js, 17c-garden.js, d-esx-petage.js, d-teachx-petage.js: never edit by hand.
   index.html v235 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v235.js. */
/* ---------- pet age: the pet grows up with the grade (17-pets-svg.js petAge, petSVG) ----------
   PET_AGED[kind] = [older kid (age 1, grades 3-4), grown-up (age 2, grades 5-6)]: a body plan of its own per age, drawn on the same rig
   (named groups, faces, anchors, --pc-* roles, no filters), in the grown stage's coordinates; the star stage only scales it about the
   ground point (100, 184): PET_AGE_SC. Age 0 (Pre-K to 2nd) is the little one in PET_RIG, unchanged.
   A design: P anchors {head [x, y, s], arm (far, behind the body) and arm2 (near, holds the toy) [x, y, s, flip], wing / wing2 (xl, xr),
   tail, sh (shadow rx), hat and toy [x, y, s, degrees]}; markup xl, xr (front: xr is drawn over the body), tail, arm, arm2, body, belly
   (absolute), head and cheeks (the face frame: eyes at x -16 / 16, y -4, as PET_FACE), mouth (mood -> markup in the face frame).
   A bigger head drawing at a smaller head scale is what makes the eyes smaller as the pet grows up. */
const PET_AGE_SC = { baby: .72, kid: .87, grown: 1 };
// a volume from one shape: the shape in the shade colour, moved down and right, then the shape in the base colour
const paV = (d, c, t = '2 2.5', c2 = c + '2') => `<path d="${d}" transform="translate(${t})" fill="var(--pc-${c2})"/><path d="${d}" fill="var(--pc-${c})"/>`;
const paE = (x, y, rx, ry, c, rot) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''} fill="var(--pc-${c})"/>`;
const paF = (d, c, w, a) => `<path d="${d}" fill="none" stroke="var(--pc-${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${a ? ` opacity="${a}"` : ''}/>`;
// a face (mood -> [eyes, mouth]) from the shared eyes and this design's mouths
const paFace = mo => Object.fromEntries(PET_MOODS.map(m => [m, [PET_FACE[m][0], mo[m]]]));
// claws or toes: small circles
const paDots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--pc-${c})"/>`).join('');

// a jaw (the T-Rex's and the dragon's mouth): the lip line from c to t through k, a row of friendly teeth on it, open by o
function paJaw(c, k, t, o, n, tw) {
  const r = petR1, q = (u, a, b, z) => (1 - u) * (1 - u) * a + 2 * u * (1 - u) * b + u * u * z, lip = `M${c[0]} ${c[1]}Q${k[0]} ${k[1]} ${t[0]} ${t[1]}`;
  let s = '';
  if (o) s += `<path d="${lip}L${r(t[0] - 6)} ${r(t[1] + o)}Q${k[0]} ${r(k[1] + o * 1.5)} ${c[0]} ${c[1]}Z" fill="var(--pc-e)" stroke="var(--pc-e)" stroke-width="2.4" stroke-linejoin="round"/>` +
    paE(r(k[0] - 4), r((c[1] + t[1]) / 2 + o * .95), r(o * 1.4 + 4), r(o * .32), 't');
  for (let i = 0; i < n; i++) {
    const u = .3 + i * .62 / (n - 1), x = r(q(u, c[0], k[0], t[0])), y = r(q(u, c[1], k[1], t[1]) - .5);
    s += `<path d="M${r(x - tw)} ${y}L${x} ${r(y + tw * 1.7)}L${r(x + tw)} ${y}Z" fill="var(--pc-w)" stroke="var(--pc-w)" stroke-width="1" stroke-linejoin="round"/>`;
  }
  return s + petLn(lip, 3);
}

// the older kid's mouths, on a snout that reaches to the right (dino, dragon)
const paKidMouth = {
  idle: petLn('M-4 18Q20 26 52 16', 3), happy: petMo('M0 15Q24 30 48 14Z') + petTongue(22, 22, 6, 2.6),
  cheer: petMo('M-2 13Q24 36 52 12Z') + petTongue(24, 25, 7.5, 3.4), oops: petLn('M2 21q6-5 12 0t12 0t12 0', 2.8),
  sleepy: '<ellipse cx="20" cy="21" rx="3.4" ry="4" fill="var(--pc-e)"/>',
  hungry: petMo('M2 16Q22 28 42 16Z') + petTongue(24, 25, 4.6, 5.4) + '<path d="M14 23q-2.5 5 0 7q2.5-2 0-7Z" fill="var(--pc-d)"/>',
};

const PET_AGED = {};

// >>> dino: a lanky young theropod, then a full-grown T-Rex (horizontal body, big head and jaw, tiny arms, thick legs, heavy tail)
{
  const plate = (x, y, a, s) => petAt(x, y, a, s, petPlateS);
  const rexFoot = (x, y, w, c) => paE(x, y, w, petR1(w * .38), c) + paDots([[x - w * .62, y + 2], [x, y + 3], [x + w * .62, y + 2]].map(([a, b]) => [petR1(a), petR1(b)]), petR1(w * .16), 'l');
  const rexMouth = {
    idle: paJaw([-20, 16], [40, 26], [94, 10], 0, 6, 3.4),
    happy: paJaw([-20, 16], [40, 26], [94, 10], 8, 6, 3.4),
    cheer: paJaw([-20, 14], [40, 24], [94, 8], 15, 6, 3.4),
    oops: petLn('M-18 20Q-6 14 6 20T30 20T54 18T78 14', 3),
    sleepy: petLn('M-14 18Q40 26 90 12', 3),
    hungry: paJaw([-20, 16], [40, 26], [94, 10], 11, 6, 3.4) + '<path d="M30 40q-3 6 0 9q3-3 0-9Z" fill="var(--pc-d)"/>',
  };
  PET_AGED.dino = [{
    // older kid: a lanky young theropod leaning forward, longer snout and tail, a bigger head than the grown-up, legs that show
    P: { head: [122, 64, .66], arm: [124, 112, .9], arm2: [132, 116, .95], wing: [0, 0, 1], wing2: [0, 0, 1], tail: [70, 122, 1], sh: 56,
      hat: [116, 38, .92, -6], toy: [150, 132, .8, 10] },
    xl: '', xr: '',
    tail: paV('M4-14C-14-14-34-10-52-2C-58 1-60 6-56 8C-38 8-14 10 6 16Z', 'b') + paE(-22, -4, 4, 3, 'b2') + paE(-38, 0, 3, 2.2, 'b2') +
      [[-14, -13, -10, .3], [-30, -9, -16, .26], [-44, -5, -22, .22]].map(a => plate(...a)).join('') + petGl('M-4-10C-18-10-32-7-44-2', 2.4, .3),
    arm: paV('M-2-3C4-6 10-2 12 4C13 8 10 10 8 7C6 4 3 3-1 4Z', 'b', '1 1.5') + paDots([[9.5, 9], [12.5, 7.5]], 1.6, 'l'),
    body: paV('M78 136C70 128 70 114 80 104C90 92 104 88 116 78L136 82C138 96 136 110 128 124C118 140 94 146 78 136Z', 'b', '1.5 2') +
      [[96, 98, 30, .36], [84, 108, 10, .34], [108, 88, 44, .34]].map(a => plate(...a)).join('') +
      // far leg, then near leg (long shins), feet
      paV('M84 132C80 122 92 116 100 124C104 130 102 138 98 142L100 172C100 177 92 177 92 172L88 146C85 142 84 138 84 132Z', 'b2', '1.5 1.5', 'b3') +
      paV('M96 128C92 114 112 110 118 124C121 132 118 140 114 146L116 172C116 178 106 178 106 172L104 148C99 142 96 136 96 128Z', 'b', '1.5 1.5') +
      rexFoot(96, 177, 11, 'b2') + rexFoot(112, 177, 12, 'b2') + paE(88, 112, 5, 3.6, 'b2', -30) + paE(100, 104, 4, 3, 'b2') +
      petHi(92, 106, 6, 12, 40, .22),
    belly: paV('M136 92C136 108 130 122 118 132C108 138 94 140 84 136C100 132 116 124 124 112C130 104 134 98 136 92Z', 'l', '1 1'),
    head: plate(-30, -30, -40, .5) + plate(-14, -38, -12, .56) + plate(4, -38, 14, .5) +
      paV('M-42 2C-44-26-22-40 4-38C24-36 40-28 60-20C76-14 84-6 82 6C80 18 70 24 56 26C40 30 10 34-10 32C-32 30-42 20-42 2Z', 'b') +
      paV('M-30 22C-10 30 30 30 56 24C66 22 74 18 78 12C78 20 70 28 56 32C30 38-6 36-24 30C-28 28-30 26-30 22Z', 'l', '1 1') +
      petHi(-14, -22, 16, 7, -14, .22) + paE(-4, -30, 4, 3, 'b2') + paE(10, -28, 3, 2.2, 'b2') + paE(72, -6, 2.6, 1.8, 'b2', -20),
    cheeks: [-30, 30].map(x => `<ellipse cx="${x}" cy="12" rx="6.5" ry="4" fill="var(--pc-ck)" opacity=".9"/>`).join(''),
    mouth: paKidMouth,
  }, {
    // grown-up: a full-grown T-Rex
    P: { head: [126, 56, .64], arm: [140, 116, 1], arm2: [146, 120, 1], wing: [0, 0, 1], wing2: [0, 0, 1], tail: [62, 112, 1], sh: 74,
      hat: [122, 32, .86, -4], toy: [164, 130, .72, 10] },
    xl: '', xr: '',
    tail: paV('M4-20C-20-18-42-10-59 0C-62 2-62 5-58 6C-40 8-18 14 6 20Z', 'b') +
      [[-14, -17, -12, .34], [-30, -12, -18, .3], [-45, -6, -24, .25]].map(a => plate(...a)).join('') +
      paE(-20, -6, 5, 3.4, 'b2', -10) + paE(-38, -1, 3.6, 2.6, 'b2', -12) + petGl('M-4-14C-20-13-36-8-48-2', 2.6, .3),
    arm: paV('M-2-3C5-5 12-1 14 5C15 9 11 10 9 7C7 4 4 3-1 4Z', 'b', '1 1.5') + paDots([[11.5, 9.5], [14.5, 7.5]], 1.7, 'l'),
    body: paV('M56 128C54 110 84 104 94 120C98 130 94 140 88 146L90 170C90 177 74 177 74 170L72 150C62 145 56 137 56 128Z', 'b2', '1.5 2', 'b3') +
      rexFoot(83, 178, 14, 'b2') +
      paV('M50 112C48 94 70 84 94 84C106 84 112 76 114 66L146 66C150 78 150 96 148 106C150 120 140 134 122 140C102 146 72 144 60 134C53 128 50 120 50 112Z', 'b') +
      [[58, 96, -40, .36], [72, 88, -24, .4], [88, 84, -8, .42], [102, 81, 10, .4]].map(a => plate(...a)).join('') +
      paE(76, 98, 6, 4, 'b2', -10) + paE(92, 94, 4.6, 3.2, 'b2') + paE(64, 110, 4, 3, 'b2') + paE(106, 92, 3.4, 2.4, 'b2') +
      petHi(80, 100, 18, 7, -8, .22) +
      paV('M74 120C70 100 112 92 120 114C124 126 120 138 112 146L112 170C112 177 94 177 94 170L92 150C81 144 75 132 74 120Z', 'b', '2 2') +
      paF('M78 110C86 98 108 96 117 110', 'b2', 3) + petHi(88, 114, 8, 12, 30, .25) + rexFoot(104, 178, 16, 'b2'),
    belly: paV('M148 100C150 118 140 134 120 140C102 145 80 142 66 136C88 136 110 130 126 120C138 112 144 104 148 100Z', 'l', '1 1'),
    head: '<ellipse cx="20" cy="46" rx="44" ry="7" fill="var(--pc-b3)" opacity=".3"/>' +
      [[-40, -18, -60, .5], [-34, -32, -40, .56], [-20, -40, -18, .56]].map(a => plate(...a)).join('') +
      paV('M-42-6C-44-30-24-40 0-38C24-36 50-30 78-20C96-14 104-6 102 6C100 16 92 22 80 24C88 28 90 36 80 40C50 46 0 46-24 40C-40 34-44 18-42-6Z', 'b') +
      paV('M-30 26C0 34 50 34 80 27C86 32 84 38 78 40C50 46 0 46-24 40C-30 36-32 30-30 26Z', 'l', '1 1') +
      petHi(-10, -26, 22, 7, -8, .22) + paE(90, -6, 3.4, 2.2, 'b2', -20) + paE(14, -30, 5, 3.4, 'b2') + paE(32, -26, 4, 2.6, 'b2') + paE(46, -21, 3, 2, 'b2') +
      paF('M-30-17Q-16-24-3-18M5-18Q18-23 30-17', 'b2', 4),
    cheeks: [-31, 27].map(x => `<ellipse cx="${x}" cy="10" rx="6" ry="3.8" fill="var(--pc-ck)" opacity=".9"/>`).join(''),
    mouth: rexMouth,
  }];
}
// <<< dino

// >>> dragon: a young dragon (bigger wings and horns, a snout), then a full-grown dragon sitting up tall: long neck, wings spread wide,
// swept-back horns, spines along the back, a long tail curled on the ground
{
  const spine = (x, y, a, s) => petAt(x, y, a, s, '<path d="M-6 1L0-13L6 1Z" fill="var(--pc-l2)"/><path d="M-5 0L-.5-11L3.5 0Z" fill="var(--pc-l)"/>');
  const horn = '<path d="M-26-24C-40-40-54-52-70-58C-62-46-48-30-36-14Z" fill="var(--pc-h)"/><path d="M-70-58C-62-46-48-30-36-14L-31-19C-42-32-54-46-70-58Z" fill="var(--pc-h2)"/>';
  // a wing on the left, joint at (0, 0): arm bone, three fingers, the skin between them
  const wing = s => paV('M2 2C-6-20-14-44-26-60C-44-66-64-66-80-62C-72-54-74-44-86-32C-76-28-74-14-70-2C-56-4-46 0-36 6C-24 2-10 2 2 2Z', s ? 'b2' : 'b', '2 2', s ? 'b3' : 'b2') +
    paF('M-26-60L-78-61M-26-60L-84-32M-26-60L-69-3', 'b2', 2.6) + paF('M0 0C-8-22-16-44-26-60', s ? 'b3' : 'b2', 5) + paE(-26, -60, 4, 4, 'l');
  const arm = paV('M-4-4C4-6 12 2 14 12C15 18 10 20 8 16C6 10 2 6-4 4Z', 'b', '1 1.5') + paDots([[9, 18.5], [13, 17.5], [15.5, 14]], 1.8, 'x');
  const tip = '<path d="M0 0C-4-12 0-24 10-30C12-20 10-8 4 2Z" fill="var(--pc-l)"/><path d="M10-30C12-20 10-8 4 2L1 0C6-10 9-20 10-30Z" fill="var(--pc-l2)"/>';
  const drMouth = {
    idle: paJaw([-6, 16], [36, 24], [80, 12], 0, 3, 2.6),
    happy: paJaw([-6, 16], [36, 24], [80, 12], 7, 3, 2.6),
    cheer: paJaw([-6, 14], [36, 22], [80, 10], 13, 3, 2.6),
    oops: petLn('M-4 20q6-5 12 0t12 0t12 0t12 0', 2.8),
    sleepy: petLn('M-2 18Q36 25 76 14', 3),
    hungry: paJaw([-6, 16], [36, 24], [80, 12], 10, 3, 2.6) + '<path d="M30 38q-3 6 0 9q3-3 0-9Z" fill="var(--pc-d)"/>',
  };
  const head = sn => `<g transform="translate(-6 0) scale(1.2)">${horn}</g><g transform="scale(1.25)">${horn}</g>` +
    paV('M-46-6L-62-14L-56-2L-64 8L-44 8Z', 'b2', '1 1', 'b3') +
    paV(`M-40 0C-42-24-22-36 2-34C22-32 ${petR1(40 * sn)} -24 ${petR1(62 * sn)} -16C${petR1(78 * sn)} -10 ${petR1(86 * sn)} -4 ${petR1(86 * sn)} 6C${petR1(86 * sn)} 16 ${petR1(76 * sn)} 22 ${petR1(62 * sn)} 22C${petR1(40 * sn)} 26 10 30-12 28C-32 26-40 16-40 0Z`, 'b') +
    paV(`M-28 20C0 26 ${petR1(40 * sn)} 24 ${petR1(62 * sn)} 18C${petR1(72 * sn)} 16 ${petR1(80 * sn)} 14 ${petR1(84 * sn)} 10C${petR1(84 * sn)} 18 ${petR1(76 * sn)} 22 ${petR1(62 * sn)} 23C${petR1(40 * sn)} 27 10 31-12 29C-20 28-26 24-28 20Z`, 'l', '1 1') +
    paE(petR1(74 * sn), -4, 3, 2, 'b2', -20) + petHi(-12, -22, 18, 7, -10, .22) + petHi(-22, -24, 5, 3, -30, .5) +
    '<path d="M-14-30L-8-44L-2-33L4-46L10-31Z" fill="var(--pc-l)" stroke="var(--pc-l)" stroke-width="3" stroke-linejoin="round"/>';
  PET_AGED.dragon = [{
    // older kid: standing up, leaning forward, a short snout, bigger horns and wings than the little one
    P: { head: [124, 70, .68], arm: [128, 116, .85], arm2: [134, 120, .9], wing: [112, 96, .6], wing2: [104, 104, .72], tail: [86, 156, 1], sh: 50,
      hat: [121, 49, .88, -4], toy: [150, 138, .78, 10] },
    xl: petAt(0, 0, 28, 1, wing(1)), xr: wing(0),
    tail: paV('M2-10C-16-10-32-6-44 2C-50 6-54 6-58 2L-60 10C-48 18-24 18 4 8Z', 'b') + petAt(-59, 6, -70, .7, tip) +
      [[-14, -9, -80, .5], [-30, -5, -70, .44]].map(a => spine(...a)).join(''),
    arm,
    body: [[84, 132, -90, .7], [88, 116, -70, .8], [98, 104, -55, .8], [108, 94, -45, .7]].map(a => spine(...a)).join('') +
      paV('M110 150C112 140 128 140 130 152L132 172C132 178 120 178 120 172Z', 'b2', '1 1', 'b3') + paE(127, 178, 9, 4, 'b2') +
      paV('M80 150C76 128 86 108 104 100C110 96 114 88 116 80L140 84C138 96 134 106 136 116C140 134 134 154 120 164C106 172 86 166 80 150Z', 'b') +
      petHi(96, 122, 7, 14, 20, .22) +
      paV('M84 152C80 134 104 128 112 144C116 152 112 162 108 166L116 170C122 172 122 180 114 180L96 180C88 180 84 168 84 152Z', 'b', '1.5 2') +
      paF('M86 142C92 134 104 132 110 140', 'b2', 2.6) + paDots([[112, 181], [118, 179]], 1.8, 'x'),
    belly: paV('M138 86C130 100 128 112 130 124C134 142 126 156 112 164C104 166 98 164 96 160C110 154 118 142 118 126C118 110 124 96 138 86Z', 'l', '1 1') +
      paF('M124 104L134 106M120 118L131 119M120 132L131 133M116 146L126 149', 'l2', 2.2),
    head: head(.72),
    cheeks: [-31, 27].map(x => `<ellipse cx="${x}" cy="11" rx="6.5" ry="4" fill="var(--pc-ck)" opacity=".9"/>`).join(''),
    mouth: paKidMouth,
  }, {
    P: { head: [140, 48, .6], arm: [132, 116, 1], arm2: [138, 122, 1], wing: [108, 86, .9], wing2: [94, 96, 1], tail: [68, 162, 1], sh: 66,
      hat: [137, 28, .84, -4], toy: [158, 140, .76, 10] },
    xl: petAt(0, 0, 28, 1, wing(1)), xr: wing(0),
    tail: paV('M4-12C-16-4-34 8-48 8C-58 8-62 0-62-12L-69-11C-71 6-62 18-48 20C-30 22-10 16 6 8Z', 'b') + petAt(-66, -11, -22, .9, tip) +
      [[-12, -5, -60, .7], [-28, 3, -70, .6], [-44, 9, -84, .5]].map(a => spine(...a)).join('') + petGl('M0-8C-14-2-28 6-42 9', 2.4, .3),
    arm,
    body: [[74, 140, -100, .9], [76, 122, -80, 1], [84, 106, -64, 1], [96, 94, -50, 1], [106, 80, -40, .9], [114, 66, -30, .8]].map(a => spine(...a)).join('') +
      paV('M70 160C62 140 70 112 92 98C100 92 106 80 112 64C116 54 126 46 136 46L150 60C142 70 136 82 134 96C140 110 140 132 134 148C128 164 112 172 96 172C84 172 74 168 70 160Z', 'b') +
      petHi(90, 116, 9, 18, 20, .22) +
      paV('M58 154C54 132 80 122 98 132C112 140 112 160 102 170L114 172C121 174 121 182 113 182L84 182C72 182 64 172 58 154Z', 'b', '1.5 2') +
      paF('M62 140C70 128 88 124 100 132', 'b2', 3) + paDots([[110, 183], [116, 182], [120, 178]], 2, 'x') + petHi(74, 142, 6, 10, 30, .25),
    belly: paV('M146 62C140 74 136 86 134 98C140 112 140 132 134 148C128 162 116 170 104 172C114 160 120 146 120 130C120 112 124 96 130 84C134 74 140 66 146 62Z', 'l', '1 1') +
      paF('M126 90L138 94M122 106L139 108M120 122L140 122M120 138L137 140M116 154L130 158M131 76L142 80', 'l2', 2.4),
    head: head(1),
    cheeks: [-31, 27].map(x => `<ellipse cx="${x}" cy="11" rx="6" ry="3.8" fill="var(--pc-ck)" opacity=".9"/>`).join(''),
    mouth: drMouth,
  }];
}
// <<< dragon

// >>> bird: a fledgling (taller, longer wing and tail feathers, legs that show), then a grown bird of prey: sleek, wings spread wide,
// the head turned to show a hooked beak, a proud brow, talons
{
  // the hooked beak in profile is the grown-up's mouth: upper part over the lower part, open by o
  const beak = o => {
    const r = petR1;
    return (o ? paE(36, r(8 + o * .5), 12, r(o * .5 + 2), 'e') + paE(34, r(9 + o * .7), 6, r(Math.min(o * .3 + 1, 3)), 't') : '') +
      paV(`M20 7L46 6C44 ${r(12 + o)} 34 ${r(15 + o)} 22 ${r(14 + o * .7)}Z`, 'x2', '.5 .5', 'x2') +
      paV('M16-12C34-16 54-12 62-2C66 6 64 14 58 19C56 11 50 7 42 7L18 9Z', 'x', '1 1') + petHi(30, -8, 9, 2.4, -6, .6);
  };
  const feather = (x, y, a, s) => petAt(x, y, a, s, birdFeather);
  // a long flight feather from (0, 0), pointing down before the turn a
  const quill = (x, y, a, l, c) => petAt(x, y, a, 1, `<path d="M-6 0C-7 ${petR1(l * .5)}-4 ${petR1(l * .9)} 0 ${l}C4 ${petR1(l * .9)} 7 ${petR1(l * .5)} 6 0Z" fill="var(--pc-${c})"/>`);
  const talons = (x, y, l) => paF(`M${x} ${y - l}L${x} ${y - 2}`, 'x2', 5) + paDots([[x - 6, y], [x, y + 1], [x + 6, y]], 3, 'x') +
    paF(`M${x - 9} ${y + 1}l-1.5 2.5M${x} ${y + 3}v3M${x + 9} ${y + 1}l1.5 2.5`, 'e', 2);
  const chev = pts => pts.map(([x, y]) => paF(`M${x - 4} ${y}q4 4 8 0`, 'l2', 2)).join('');
  const B = PET_RIG.bird;
  PET_AGED.bird = [{
    // older kid: a fledgling
    P: { head: [100, 80, .94], arm: [74, 124, .95], arm2: [126, 124, .95, -1], wing: [0, 0, 1], wing2: [0, 0, 1], tail: [118, 166, 1], sh: 42,
      hat: [100, 54, .94, -6], toy: [144, 150, .8, 10] },
    xl: '', xr: '',
    tail: [[-118, 40, 'b2'], [-102, 44, 'b'], [-86, 40, 'b2'], [-70, 34, 'b']].map(([a, l, c]) => quill(0, 0, a, l, c)).join(''),
    arm: [[0, 40, 'b2'], [12, 36, 'b'], [24, 30, 'b2']].map(([a, l, c]) => quill(-8 + a * .2, 14, a, l, c)).join('') + B.arm,
    body: paV('M100 100C118 100 128 120 128 142C128 164 116 174 100 174C84 174 72 164 72 142C72 120 82 100 100 100Z', 'b') +
      petHi(84, 124, 6, 13, 20, .25) + talons(90, 180, 10) + talons(110, 180, 10),
    belly: paV('M100 112C112 112 118 128 118 144C118 160 110 168 100 168C90 168 82 160 82 144C82 128 88 112 100 112Z', 'l', '1 1') +
      chev([[92, 130], [108, 130], [100, 142], [92, 154], [108, 154]]),
    head: B.head({ crest: 1.05 }),
    cheeks: B.cheeks, face: B.face,
  }, {
    // grown-up: a bird of prey
    P: { head: [102, 52, .66], arm: [74, 100, 1], arm2: [126, 100, 1, -1], wing: [0, 0, 1], wing2: [0, 0, 1], tail: [100, 150, 1], sh: 50,
      hat: [99, 30, .84, -6], toy: [162, 122, .74, 10] },
    xl: '', xr: '',
    tail: [[-36, 'b2'], [-18, 'b'], [0, 'b2'], [18, 'b'], [36, 'b2']].map(([a, c]) => quill(0, 0, a, 34, c)).join(''),
    // a broad wing spread out and up: long dark flight feathers like fingers, then the covert feathers
    arm: [[-40, -10, 66, 30], [-30, -2, 52, 28], [-20, 4, 38, 26], [-10, 8, 26, 22]].map(([x, y, a, l]) => quill(x, y, a, l, 'b2')).join('') +
      [[-54, -38, 164, 46], [-52, -32, 148, 50], [-50, -26, 132, 48], [-48, -18, 116, 44], [-46, -12, 100, 38]].map(([x, y, a, l]) => quill(x, y, a, l, 'b3')).join('') +
      paV('M8 8C-8-14-28-38-52-48C-62-30-58-8-46 6C-32 16-10 18 8 8Z', 'b', '1.5 2') +
      chev([[-32, -22], [-22, -8], [-40, -4], [-10, 4]]).replace(/l2/g, 'b2'),
    body: paV('M100 68C122 68 134 92 134 118C134 144 120 162 100 162C80 162 66 144 66 118C66 92 78 68 100 68Z', 'b') +
      paV('M78 146C76 160 84 168 94 166C96 158 94 150 88 144Z', 'b2', '1 1', 'b3') + paV('M122 146C124 160 116 168 106 166C104 158 106 150 112 144Z', 'b2', '1 1', 'b3') +
      talons(90, 180, 14) + talons(110, 180, 14),
    belly: paV('M100 80C114 80 122 98 122 120C122 142 112 154 100 154C88 154 78 142 78 120C78 98 86 80 100 80Z', 'l', '1 1') +
      chev([[92, 100], [108, 100], [100, 112], [88, 124], [104, 124], [116, 124], [94, 136], [110, 136], [100, 146]]),
    head: [[-44, -2, -86, .9], [-42, -14, -72, 1], [-36, -26, -58, .9]].map(a => feather(...a)).join('') +
      paV('M-40 6C-42-20-24-36 0-36C22-36 36-26 40-8C42 6 34 20 18 28C0 36-26 34-36 22C-39 18-40 12-40 6Z', 'b') +
      paV('M-10 24C4 26 18 24 30 16C30 26 18 34 4 35C-6 35-14 30-10 24Z', 'l', '1 1') +
      petHi(-12, -24, 18, 6, -10, .3) + paF('M-30-15Q-16-23-3-17M4-17Q18-23 32-15', 'b3', 4.5),
    cheeks: [-30, 22].map(x => `<ellipse cx="${x}" cy="12" rx="5.5" ry="3.4" fill="var(--pc-ck)" opacity=".8"/>`).join(''),
    mouth: { idle: beak(0), happy: beak(6), cheer: beak(10), oops: beak(0) + petLn('M30 24q4-3 8 0t8 0', 2.4),
      sleepy: beak(0), hungry: beak(8) + '<path d="M36 30q-3 6 0 9q3-3 0-9Z" fill="var(--pc-d)"/>' },
  }];
}
// <<< bird

// >>> ocean: a sea pal with a longer, sleeker body and longer fins, then a full-grown sea pal: a dolphin-like body standing tall on its
// tail flukes, a dorsal fin, long flippers, a long smiling snout
{
  const O = PET_RIG.ocean, flip = (x, y, a, s) => petAt(x, y, a, s, O.arm);
  const spots = pts => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--pc-b1)"/>`).join('');
  const fluke = paV('M0-2C-10 2-24 2-38-2C-32 8-20 14-4 12Z', 'p', '1 1.5') + paV('M0-2C10 2 24 2 38-2C32 8 20 14 4 12Z', 'p', '1 1.5');
  PET_AGED.ocean = [{
    // older kid: taller and sleeker, longer flippers and tail, a small back fin
    P: { head: [100, 70, .92], arm: [77, 122, 1.15], arm2: [123, 122, 1.15, -1], wing: [74, 128, .9], wing2: [0, 0, 1], tail: [114, 168, 1.35], sh: 44,
      hat: [100, 43, .92, -6], toy: [146, 148, .82, 10] },
    xl: petAt(0, 0, -60, 1, seaFin), xr: '',
    tail: O.tail, arm: O.arm,
    body: paV('M100 94C118 94 126 118 126 144C126 166 116 176 100 176C84 176 74 166 74 144C74 118 82 94 100 94Z', 'b') +
      petHi(84, 124, 6, 13, 20, .25) + spots([[76, 132, 2.6], [80, 120, 2], [124, 128, 2.4]]) +
      [-1, 1].map(s => paE(100 + s * 15, 178, 14, 6.5, 'p', s * 10)).join(''),
    belly: paV('M100 108C110 108 117 124 117 144C117 160 110 170 100 170C90 170 83 160 83 144C83 124 90 108 100 108Z', 'l', '1 1') +
      paF('M93 120Q91 142 93 162M100 118V164M107 120Q109 142 107 162', 'l2', 2.2),
    head: O.head({ fin: 1.1 }),
    cheeks: O.cheeks, face: PET_FACE,
  }, {
    // grown-up
    P: { head: [108, 56, .62], arm: [82, 116, 1.4], arm2: [128, 112, 1.4, -1], wing: [78, 104, 1], wing2: [0, 0, 1], tail: [100, 174, 1], sh: 48,
      hat: [106, 34, .84, -6], toy: [158, 146, .76, 10] },
    xl: petAt(0, 0, -62, 1.7, seaFin), xr: '',
    tail: fluke,
    arm: O.arm,
    body: paV('M104 62C126 62 140 80 140 104C140 132 128 154 110 168L106 178L94 178L92 168C78 150 70 132 70 108C70 80 84 62 104 62Z', 'b') +
      petHi(84, 100, 7, 18, 15, .25) + spots([[80, 96, 3], [76, 112, 2.4], [82, 128, 2.6], [78, 144, 2], [90, 84, 2]]),
    belly: paV('M134 82C142 102 140 130 126 152C118 162 110 170 104 174C110 154 116 134 116 112C116 98 122 88 134 82Z', 'l', '1 1') +
      paF('M126 100Q128 120 120 144M132 104Q134 124 126 146', 'l2', 2),
    head: paV('M-42 8C-44-20-24-38 2-38C26-38 42-26 46-10C60-8 76-4 82 4C84 12 76 18 62 20C44 28 16 34-8 32C-30 30-42 22-42 8Z', 'b') +
      paV('M-20 26C10 28 40 24 62 20C76 18 84 12 83 6C86 18 76 28 60 30C40 36 10 38-10 34C-16 32-20 30-20 26Z', 'l', '1 1') +
      petHi(-12, -24, 20, 7, -10, .25) + petHi(-24, -26, 5, 3, -30, .5) + paE(-4, -35, 4, 1.8, 'b2') +
      spots([[18, -28, 3], [28, -20, 2.4], [8, -32, 2]]),
    cheeks: [-31, 26].map(x => `<ellipse cx="${x}" cy="12" rx="6" ry="3.8" fill="var(--pc-ck)" opacity=".9"/>`).join(''),
    mouth: {
      idle: petLn('M24 14Q54 24 82 8', 3), happy: petMo('M26 13Q52 32 80 9Z') + petTongue(50, 20, 7, 2.6),
      cheer: petMo('M24 11Q52 40 82 6Z') + petTongue(52, 24, 9, 3.6), oops: petLn('M28 18q6-5 12 0t12 0t12 0t12 0', 2.8),
      sleepy: petLn('M30 16Q54 22 76 12', 3),
      hungry: petMo('M28 14Q50 30 74 12Z') + petTongue(52, 22, 5, 5.4) + '<path d="M40 22q-2.5 5 0 7q2.5-2 0-7Z" fill="var(--pc-d)"/>',
    },
  }];
}
// <<< ocean

for (const k in PET_AGED) for (const D of PET_AGED[k]) if (D) D.face = D.face || paFace(D.mouth);
/* ---------- GARDEN: the knowledge garden and Teach the pet (part petage; owner approved building them, learning-research review:
   "making progress visible through the pet") ----------
   Lives in the lazy part petage (with 17b-pet-age.js): Pet Care (care(), 56-petcare.js) loads it and calls gdPet(); Home loads it
   for a grade 3+ child as before. Start-up carries only that one call. Every word is behind GARDEN_W1 (on: owner approved 2026-12-08):
   with it off, gdPet() draws nothing and the feature does not exist for the child.
   The garden: one plant per map stop the child has passed (S.maps stars > 0, a boss is no plant), in beds by subject, in map order.
     plant kind: by subject (math a sunflower, reading a tulip, Spanish a poppy, Discover a star flower); its colour by world (GDN.HUE)
     stage 1..5: the stop's stars (1 sprout, 2 leafy, 3 in flower), +1 mastered (masteryState, 51-mastery.js) or its check-in badge
                 (CHK.has, 51b-checkin.js), +1 taught to the pet at least once (S.gdn.t)
     drooping:   the stop is due for review (a spaced check-in, SPC.list, or a missed question, dueItems: 59-review.js) and has not been
                 practised since it fell due (mastRec(k).last, a day number). It never dies or loses its stage: practising the stop
                 (any first try there sets last to today) lifts it, and the garden shows it perking up the next time it opens.
   Saved data: S.gdn = {t: {nid: times taught}, dr: [nid drooping when last shown], n: Teach sessions finished}. Optional: gdGet()
   reads it with defaults and repairs a damaged value (an old save has none; nothing else in the save changes).
   Teach the pet (1st grade up; Pre-K and K have the garden only: finding a mistake in someone else's working is a reading task and a
   step they are not asked to do anywhere else in the app): three short problems from math stops the child has passed. The pet "tried"
   each one and made one typical mistake:
     steps   a worked example from the KINDS2-D families (49b-kinds2.js: the forgotten carry, flipped digits, the trade forgotten, ...):
             tap the wrong step, then pick what it should say (the right line, the pet's line, another likely mistake)
     sheet   three facts of the stop answered by the pet, one with a misconception from the hint engine (hmPredict, 39m-mist.js, part
             hints): tap the wrong one, then pick the right answer. The reviewed hint line of that mistake (HINTW) is what the pet
             says it learned.
   Every problem is built from the stop's own generator by seed (deterministic), and only used when the pet's line is really wrong
   and the fix right (tools/test.js "GARDEN"). A finished session makes the pet cheer and adds 1 to S.gdn.t of each stop taught. */
var GARDEN_W1 = true; // owner approved 2026-12-08 ("garden words are fine"; the ?gardenwords=1 preview line dropped, no longer needed)

// the words (behind GARDEN_W1; scratchpad garden/words.md lists each with where it shows and whether it is said)
const GDW = {
  title: 'Garden',
  open: 'My garden',
  teach: p => `Teach ${p}`,
  plants: n => `${n} ${n == 1 ? 'plant' : 'plants'}`,
  dry: n => `${n} want${n == 1 ? 's' : ''} a drink`,
  bed: (n, m) => `${n} of ${m} stops growing`,
  empty: 'Pass a stop on a map to grow your first plant.',
  thirsty: 'wants a drink',
  thirstyLine: 'This plant wants a drink. Practice it to perk it up!',
  practice: 'Practice',
  spotSteps: p => `${p} tried this. One step has a mistake. Tap it.`,
  spotSheet: p => `${p} did these. One is wrong. Tap it.`,
  fix: 'What should it say?',
  look: 'Look again.',
  notThat: 'Not that one. Try again.',
  got: p => `${p}: Now I get it!`,
  next: 'Next',
  done: p => `You taught ${p}! Your garden grew.`,
  see: 'See my garden',
  none: p => `Pass more math stops, then teach ${p}.`,
  of: (i, n) => `Problem ${i} of ${n}`,
};

const GDN = {
  KIND: { math: 'sun', read: 'tulip', es: 'poppy', disc: 'star' },
  HUE: { math: ['yellow', 'orange', 'red', 'pink'], read: ['pink', 'purple', 'red', 'blue'], es: ['orange', 'red', 'yellow', 'pink'], disc: ['blue', 'purple', 'aqua', 'yellow'] },
  N: 3,        // problems in one Teach session
  TOP: 12,     // the stops a session draws from (the most grown first)
  SEEDS: 60,   // seeds tried for one problem
};
function gdGet() {
  let o = S.gdn;
  if (!o || typeof o != 'object' || Array.isArray(o)) o = S.gdn = {};
  if (!o.t || typeof o.t != 'object' || Array.isArray(o.t)) o.t = {};
  for (const k in o.t) { const v = Math.floor(+o.t[k]); if (!(v >= 1)) delete o.t[k]; else o.t[k] = Math.min(99, v); }
  if (!Array.isArray(o.dr)) o.dr = [];
  o.dr = o.dr.filter(x => typeof x == 'string').slice(0, 500);
  if (!(Number.isInteger(o.n) && o.n >= 0)) o.n = 0;
  return o;
}
const gdYoung = () => gradeOf() < 1;

// every plant: [{p, i, k, wi, t, st, stage, dr, kind, hue}] in path and map order
function gdPlants(d) {
  if (d == null) d = mastDay();
  const due = {}, at = (k, v) => { due[k] = Math.min(due[k] == null ? Infinity : due[k], v); };
  try { for (const x of SPC.list(null, d)) at(x.k, x.e.d); } catch (e) {}
  try { for (const it of dueItems(null, null, d)) at(it.sk + it.lv, Math.min(+it.due || 0, d)); } catch (e) {}
  const o = gdGet(), out = [], seen = {};
  for (const p in NODES) {
    if (!S.maps || !S.maps[p]) continue;
    NODES[p].forEach((n, i) => {
      if (n.sk == 'boss') return;
      const k = nid(n), st = +getSt(p, i) || 0;
      if (seen[k] || !(st > 0)) return;
      seen[k] = 1;
      const r = mastRec(k), m = masteryState(k) == 'mastered' || (typeof CHK != 'undefined' && CHK.has(k));
      const stage = Math.max(1, Math.min(5, Math.min(3, Math.floor(st)) + (m ? 1 : 0) + (o.t[k] ? 1 : 0)));
      const dd = due[k], dr = dd != null && dd <= d && !(r && +r.last >= dd);
      const H = GDN.HUE[p] || GDN.HUE.math;
      out.push({ p, i, k, wi: n.wi, t: n.t, st, stage, dr, kind: GDN.KIND[p] || 'sun', hue: H[n.wi % H.length] });
    });
  }
  return out;
}

/* ---- the art: one plant in a 60 x 84 box, the soil at y 80; roles only (--ill-*, --gd-a/b/l set by the hue class) ---- */
const gdR = v => Math.round(v * 10) / 10;
function gdHead(kind, stage) {
  if (stage <= 1) return `<path d="M0 0C-2 -6 -8 -8 -11 -6C-8 -2 -4 0 0 0Z" fill="var(--ill-green)"/><path d="M0 0C2 -6 8 -9 11 -7C8 -2 4 0 0 0Z" fill="var(--ill-green-1)"/>`;
  if (stage == 2) return `<path d="M0 1C-4 -3 -3 -9 0 -12C3 -9 4 -3 0 1Z" fill="var(--ill-green)"/><path d="M0 0C-1 -4 -1 -8 0 -10" stroke="var(--ill-green-1)" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  if (stage == 3) return `<path d="M0 -15C6 -9 6 -2 0 0C-6 -2 -6 -9 0 -15Z" fill="var(--gd-a)"/><path d="M0 -15C3 -10 3 -4 0 0C-2 -4 -2 -10 0 -15Z" fill="var(--gd-l)"/>` +
    `<path d="M-6 -3L0 1L6 -3L3 -1L0 -4L-3 -1Z" fill="var(--ill-green-2)"/>`;
  if (kind == 'tulip') return `<path d="M-9 -6C-10 -14 -7 -18 -5 -18L0 -12L5 -18C7 -18 10 -14 9 -6C8 1 -8 1 -9 -6Z" fill="var(--gd-a)"/>` +
    `<path d="M-3.4 -8C-3.4 -14 0 -19 0 -19C0 -19 3.4 -14 3.4 -8C3.4 -2 -3.4 -2 -3.4 -8Z" fill="var(--gd-l)"/><path d="M-8.6 -5C-6 0 6 0 8.6 -5C7 1 -7 1 -8.6 -5Z" fill="var(--gd-b)"/>`;
  let h = '';
  if (kind == 'sun') {
    for (let j = 0; j < 12; j++) h += `<ellipse cx="0" cy="-7.4" rx="2.6" ry="5.2" fill="var(--gd-a)" transform="rotate(${j * 30})"/>`;
    h += `<circle r="5" fill="var(--gd-b)"/><circle r="4" fill="var(--ill-brown-2)"/><circle cx="-1.3" cy="-1.3" r="1.2" fill="var(--ill-brown-1)"/>`;
  } else if (kind == 'poppy') {
    for (let j = 0; j < 5; j++) { const a = (j * 72 - 90) * Math.PI / 180; h += `<circle cx="${gdR(Math.cos(a) * 5.4)}" cy="${gdR(Math.sin(a) * 5.4)}" r="5.6" fill="var(--gd-a)"/>`; }
    for (let j = 0; j < 5; j++) { const a = (j * 72 - 54) * Math.PI / 180; h += `<circle cx="${gdR(Math.cos(a) * 4)}" cy="${gdR(Math.sin(a) * 4)}" r="2.2" fill="var(--gd-l)"/>`; }
    h += `<circle r="3" fill="var(--ill-ink-2)"/><circle cx="-.8" cy="-.8" r=".9" fill="var(--ill-grey-1)"/>`;
  } else { // star
    h = `<path d="M0 -11L3 -3.4L11 -2.6L4.6 2.6L6.6 10.6L0 6.2L-6.6 10.6L-4.6 2.6L-11 -2.6L-3 -3.4Z" fill="var(--gd-a)" stroke="var(--gd-a)" stroke-width="2.4" stroke-linejoin="round"/>` +
      `<path d="M0 -6L1.6 -1.8L6 -1.4L2.5 1.4L3.6 5.8L0 3.4L-3.6 5.8L-2.5 1.4L-6 -1.4L-1.6 -1.8Z" fill="var(--gd-l)"/><circle r="2.6" fill="var(--ill-yellow)"/>`;
  }
  return `<g transform="translate(0 -9)">${h}</g>`;
}
function gdArt(kind, stage, dr) {
  const H = [0, 16, 28, 40, 46, 50][stage] || 16, top = 80 - H;
  const hx = dr ? 30 + H * (stage >= 3 ? .12 : .36) : 30, hy = dr ? 80 - H * (stage >= 3 ? .66 : .7) : top, rot = dr ? (stage >= 3 ? 120 : 40) : 0;
  let s = `<ellipse cx="30" cy="80.5" rx="17" ry="3.6" fill="var(--ill-brown-1)"/><ellipse cx="30" cy="79.6" rx="12" ry="2.2" fill="var(--ill-brown)"/>`;
  s += `<path d="M30 80Q${dr ? 29 : 30} ${gdR(80 - H * .62)} ${gdR(hx)} ${gdR(hy)}" stroke="var(--ill-green-2)" stroke-width="${stage > 2 ? 3 : 2.4}" fill="none" stroke-linecap="round"/>`;
  const leaf = (y, sz, sd) => { const t = dr ? sd * 28 : 0; return `<g transform="rotate(${t} 30 ${gdR(y)})"><path d="M30 ${gdR(y)}c${-sd * sz} ${-sz * .7} ${-sd * sz * 1.6} ${-sz * .1} ${-sd * sz * 1.7} ${sz * .2}c${sd * sz * .6} ${sz * .6} ${sd * sz * 1.4} ${sz * .5} ${sd * sz * 1.7} ${-sz * .2}Z" fill="${sd < 0 ? 'var(--ill-green-1)' : 'var(--ill-green)'}"/></g>`; };
  if (stage >= 2) s += leaf(80 - H * .28, 7, 1) + leaf(80 - H * .34, 7, -1);
  if (stage >= 4) s += leaf(80 - H * .56, 6, -1);
  if (stage >= 5) { // a second, small flower on a side stem, and a butterfly
    s += `<path d="M30 ${gdR(80 - H * .4)}Q20 ${gdR(80 - H * .52)} 15 ${gdR(80 - H * .62)}" stroke="var(--ill-green-2)" stroke-width="2" fill="none" stroke-linecap="round"/>` +
      `<g transform="translate(15 ${gdR(80 - H * .62)}) scale(.55)">${gdHead(kind, 4)}</g>`;
    if (!dr) s += `<g class="gd-fly" transform="translate(48 18)"><ellipse cx="-3" cy="0" rx="3.4" ry="4.4" fill="var(--ill-purple-1)" transform="rotate(-20 -3 0)"/>` +
      `<ellipse cx="3" cy="0" rx="3.4" ry="4.4" fill="var(--ill-purple-1)" transform="rotate(20 3 0)"/><ellipse cx="0" cy="0" rx=".9" ry="3.6" fill="var(--ill-ink-2)"/></g>`;
  }
  s += `<g transform="translate(${gdR(hx)} ${gdR(hy)}) rotate(${rot}) scale(${dr && stage >= 3 ? 1.05 : stage >= 5 ? 1.45 : stage >= 3 ? 1.3 : 1.15})">${gdHead(kind, stage)}</g>`;
  if (dr) s += `<g transform="translate(12 60)"><path d="M0 -7C3 -3 4.4 -.6 4.4 1.4A4.4 4.4 0 0 1 -4.4 1.4C-4.4 -.6 -3 -3 0 -7Z" fill="var(--ill-blue)" stroke="var(--ill-blue-2)" stroke-width="1"/>` +
    `<ellipse cx="-1.4" cy="0" rx="1" ry="1.6" fill="var(--ill-white)"/></g>`; // a drop: it wants a drink (shape as well as the bend)
  return s;
}
const gdSym = (kind, stage, dr) => `gd-${kind}-${stage}-${dr ? 1 : 0}`;
const gdDefs = ps => `<svg class="gd-defs" aria-hidden="true" focusable="false"><defs>${[...new Set(ps.map(x => gdSym(x.kind, x.stage, x.dr)))].map(id => {
  const [, kind, st, d] = id.split('-');
  return `<symbol id="${id}" viewBox="0 0 60 84">${gdArt(kind, +st, d == '1')}</symbol>`;
}).join('')}</defs></svg>`;
const gdUse = x => `<svg class="gd-pl gd-h-${x.hue}" viewBox="0 0 60 84" aria-hidden="true" focusable="false"><use href="#${gdSym(x.kind, x.stage, x.dr)}"/></svg>`;
const gdInline = (x, cls = '') => `<svg class="gd-pl gd-h-${x.hue} ${cls}" viewBox="0 0 60 84" aria-hidden="true" focusable="false">${gdArt(x.kind, x.stage, x.dr)}</svg>`;
const gdIco = (sz = 24) => `<svg class="ic gd-ic" width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 22V11" stroke="var(--ill-green-2)" stroke-width="2.4" stroke-linecap="round" fill="none"/>` +
  `<path d="M12 12C11 6 6 3 2 4C3 9 7 12 12 12Z" fill="var(--ill-green)"/><path d="M12 10C13 5 17 2 22 3C21 8 17 11 12 10Z" fill="var(--ill-green-1)"/><ellipse cx="12" cy="22" rx="7" ry="1.6" fill="var(--ill-brown-1)"/></svg>`;

/* ---- the screens' rules (added once, the first time a garden screen draws; tokens only, motion on transform and opacity) ---- */
const GD_CSS = `
.gd-defs{position:absolute;width:0;height:0;overflow:hidden}
.gd-h-yellow{--gd-a:var(--ill-yellow);--gd-b:var(--ill-yellow-2);--gd-l:var(--ill-yellow-1)}
.gd-h-orange{--gd-a:var(--ill-orange);--gd-b:var(--ill-orange-2);--gd-l:var(--ill-orange-1)}
.gd-h-red{--gd-a:var(--ill-red);--gd-b:var(--ill-red-2);--gd-l:var(--ill-red-1)}
.gd-h-pink{--gd-a:var(--ill-pink);--gd-b:var(--ill-pink-2);--gd-l:var(--ill-pink-1)}
.gd-h-purple{--gd-a:var(--ill-purple);--gd-b:var(--ill-purple-2);--gd-l:var(--ill-purple-1)}
.gd-h-blue{--gd-a:var(--ill-blue);--gd-b:var(--ill-blue-2);--gd-l:var(--ill-blue-1)}
.gd-h-aqua{--gd-a:var(--ill-aqua);--gd-b:var(--ill-aqua-2);--gd-l:var(--ill-aqua-1)}
.gd-ic{vertical-align:middle;flex:none}
.gd-patch{position:absolute;left:var(--s-3);bottom:18%;display:flex;align-items:flex-end;gap:0;min-width:96px;min-height:64px;padding:var(--s-1) var(--s-2);border:0;border-radius:var(--r-card);background:none;cursor:pointer;z-index:2}
.gd-patch:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.gd-patch .gd-pl{width:44px;height:62px;margin:0 -8px}
.gd-card{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-3);padding:var(--s-3) var(--s-4)}
.gd-card .gd-cn{display:flex;align-items:center;gap:var(--s-2);font-size:var(--fs-3);font-weight:700;color:var(--ink);flex:1 1 140px}
.gd-card .btn{flex:1 1 auto}
.scroll.gd{padding:var(--s-2) var(--s-4) var(--s-7);max-width:1180px;width:100%;margin:0 auto}
.gd-hd{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-3);margin:0 0 var(--s-4)}
.gd-pet{width:96px;height:96px;flex:none;display:flex;align-items:flex-end;justify-content:center}
.gd-pet .petwrap,.gd-pet svg{width:96px;height:96px}
.gd-sum{display:flex;flex-wrap:wrap;gap:var(--s-2);flex:1 1 180px}
.gd-chip{display:inline-flex;align-items:center;gap:var(--s-2);min-height:44px;padding:var(--s-1) var(--s-3);border-radius:var(--r-pill);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line);font-size:var(--fs-3);font-weight:700;color:var(--ink)}
.gd-chip svg{width:26px;height:26px;flex:none}
.gd-hd .btn{flex:0 1 auto}
.gd-bed{margin:0 0 var(--s-4);padding:var(--s-3) var(--s-3) var(--s-2);border-radius:var(--r-card);background:var(--sc-green);box-shadow:inset 0 0 0 2px var(--sc-green-2)}
.gd-bh{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-2) var(--s-3);margin:0 0 var(--s-2)}
.gd-bh h2{display:flex;align-items:center;gap:var(--s-2);margin:0;font-size:var(--fs-4);color:var(--ink);flex:1 1 auto}
.gd-bh .gauge{flex:1 1 140px;max-width:260px}
.gd-bh .gd-bn{font-size:var(--fs-2);color:var(--ink-2);font-weight:700}
.gd-row{display:flex;flex-wrap:wrap;gap:var(--s-1);padding:0 0 var(--s-1)}
.gd-p{position:relative;width:56px;height:76px;padding:0;border:0;border-radius:var(--r-chip);background:none;cursor:pointer}
.gd-young .gd-p{width:96px;height:112px}
.gd-p .gd-pl{width:100%;height:100%;transform-origin:50% 96%}
.gd-p.perk .gd-pl{animation:gd-perk 900ms var(--spring) both}
@keyframes gd-perk{0%{transform:rotate(12deg) scaleY(.86)}60%{transform:rotate(-4deg) scaleY(1.06)}100%{transform:none}}
.gd-p:active .gd-pl{transform:scale(.94)}
.gd-p:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.gd-empty{display:flex;flex-direction:column;align-items:center;gap:var(--s-3);padding:var(--s-6) var(--s-4);text-align:center;font-size:var(--fs-3);color:var(--ink)}
.gd-empty .gd-pl{width:96px;height:134px}
.gd-sh{display:flex;flex-direction:column;align-items:center;gap:var(--s-2);text-align:center}
.gd-sh .gd-pl{width:110px;height:154px}
.gd-sh h2{margin:0;font-size:var(--fs-5);color:var(--ink)}
.gd-sh p{margin:0;font-size:var(--fs-3);color:var(--ink-2)}
.gd-sh .gd-note{display:flex;align-items:center;gap:var(--s-2);color:var(--ink)}
.gd-sh .acts{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-2);width:100%}
.gd-sh .gd-big{min-width:96px;min-height:96px}
.scroll.gt{padding:var(--s-2) var(--s-4) var(--s-7);max-width:880px;width:100%;margin:0 auto}
.gt-top{display:flex;align-items:center;gap:var(--s-3);margin:0 0 var(--s-3)}
.gt-top .gd-pet{width:110px;height:110px}
.gt-top .gd-pet .petwrap,.gt-top .gd-pet svg{width:110px;height:110px}
.gt-top .speech{flex:1 1 auto;font-size:var(--fs-3)}
.gt-card{padding:var(--s-3) var(--s-4);border-radius:var(--r-card);background:var(--surface);box-shadow:inset 0 0 0 2px var(--line),0 4px 0 var(--ledge-soft)}
.gt-n{margin:0 0 var(--s-2);font-size:var(--fs-2);color:var(--ink-2);font-weight:700}
.gt-prob{margin:0 0 var(--s-2);font-size:var(--fs-5);font-weight:700;color:var(--ink);text-align:center}
.gt-lines{display:flex;flex-direction:column;gap:var(--s-2)}
.gt-l{display:flex;align-items:center;gap:var(--s-3);width:100%;min-height:52px;padding:var(--s-2) var(--s-3);border:0;border-radius:var(--r-btn);background:var(--surface-2);box-shadow:inset 0 0 0 2px var(--line);font:inherit;font-size:var(--fs-4);color:var(--ink);text-align:left;cursor:pointer}
.gt-l b{display:inline-flex;align-items:center;justify-content:center;min-width:32px;height:32px;border-radius:var(--r-pill);background:var(--brand-tint);color:var(--brand-shade);font-size:var(--fs-3)}
.gt-l .gt-mk{margin-left:auto;display:inline-flex}
.gt-l.bad{background:var(--try-tint);box-shadow:inset 0 0 0 3px var(--try)}
.gt-l.ok{background:var(--good-tint);box-shadow:inset 0 0 0 3px var(--good)}
.gt-so{background:none;box-shadow:none;cursor:default}.gt-so b{background:none}
.gt-l.shake{animation:gt-shake var(--t-shake) ease}
@keyframes gt-shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.gt-fix{margin:var(--s-3) 0 0}
.gt-fix h2{margin:0 0 var(--s-2);font-size:var(--fs-4);color:var(--ink)}
.gt-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--s-2)}
.gt-ch .btn{min-height:56px;font-size:var(--fs-4)}
.gt-got{display:flex;flex-direction:column;gap:var(--s-2);margin:var(--s-3) 0 0;padding:var(--s-3);border-radius:var(--r-card);background:var(--good-tint);font-size:var(--fs-3);color:var(--ink)}
.gt-got .btn{align-self:flex-end}
.gt-end{display:flex;flex-direction:column;align-items:center;gap:var(--s-3);text-align:center;font-size:var(--fs-4);color:var(--ink)}
.gt-end .gd-row{justify-content:center}
.gt-end .gd-pl{width:72px;height:100px;transform-origin:50% 96%}
.gt-end .gt-grow{animation:gd-grow 900ms var(--spring) both}
.gt-end .gt-grow:nth-child(2){animation-delay:150ms}.gt-end .gt-grow:nth-child(3){animation-delay:300ms}
@keyframes gd-grow{0%{transform:scale(.6);opacity:.4}100%{transform:none;opacity:1}}
.gd-note svg{width:26px;height:26px;flex:none}
@media (min-width:760px){.scroll.gt{display:grid;grid-template-columns:220px minmax(0,1fr);gap:var(--s-4);align-items:start;max-width:1100px}.gt-top{flex-direction:column;align-items:center;text-align:center;position:sticky;top:0}.gt-end{grid-column:1/-1}}
.gt-end .acts{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--s-2)}
@media (max-width:420px){.gt-top .gd-pet,.gt-top .gd-pet .petwrap,.gt-top .gd-pet svg{width:84px;height:84px}.gt-l{font-size:var(--fs-3)}}
`;
function gdCss() {
  if (document.getElementById('gd-css')) return;
  const s = document.createElement('style');
  s.id = 'gd-css';
  s.textContent = GD_CSS + (PETTEACH_W1 ? GTX_CSS : ''); // PET-TEACH: the rows of the new subjects
  document.head.appendChild(s);
}

/* ---- Pet Care: a small garden patch by the pet's home and a card with the two ways in (care() calls this once the part is in) ---- */
function gdPet() {
  if (!GARDEN_W1 || !$('.pc') || $('#gdcard')) return;
  gdCss();
  const ps = gdPlants(), dry = ps.filter(x => x.dr).length, young = gdYoung(), pn = petN();
  const best = ps.slice().sort((a, b) => b.stage - a.stage || a.dr - b.dr).slice(0, 4);
  const stage = $('#stage');
  if (stage && best.length) stage.insertAdjacentHTML('beforeend', `<button class="gd-patch" id="gdpatch" aria-label="${esc(GDW.open)}">${best.map(x => gdInline(x)).join('')}</button>`);
  const r = $('.pc-r');
  if (!r) return;
  r.insertAdjacentHTML('afterbegin', `<div class="pc-card gd-card" id="gdcard"><span class="gd-cn">${gdIco(30)}${young ? `<span aria-label="${esc(GDW.plants(ps.length))}">${ps.length}</span>` : `<span>${esc(GDW.plants(ps.length))}</span>`}` +
    `${dry ? `<span class="gd-chip" aria-label="${esc(GDW.dry(dry))}">${gdDrop()}<b>${dry}</b></span>` : ''}</span>` +
    UI.btn(GDW.open, { kind: 'primary', id: 'gdgo', kid: 1 }) + (gdTeachOk() ? UI.btn(GDW.teach(pn), { id: 'gtgo', kid: 1 }) : '') + '</div>');
  const go = () => { SFX.whoosh(); gdOpen('care'); };
  $('#gdgo').onclick = go;
  if ($('#gdpatch')) $('#gdpatch').onclick = go;
  if ($('#gtgo')) $('#gtgo').onclick = () => { SFX.whoosh(); gtOpen('care'); };
}
const gdDrop = () => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3C16 8 18 11 18 14A6 6 0 0 1 6 14C6 11 8 8 12 3Z" fill="var(--ill-blue)" stroke="var(--ill-blue-2)" stroke-width="1.4"/><ellipse cx="9.6" cy="14" rx="1.4" ry="2.2" fill="var(--ill-white)"/></svg>`;

/* ---- the garden screen ---- */
let GD_FROM = 'care';
function gdBack(from) { if (from == 'home') home(); else care(); }
function gdOpen(from) {
  if (!GARDEN_W1) return care();
  if (from) GD_FROM = from;
  gdCss();
  const o = gdGet(), ps = gdPlants(), young = gdYoung(), pn = petN();
  const now = new Set(ps.filter(x => x.dr).map(x => x.k)), perk = new Set(o.dr.filter(k => !now.has(k) && ps.some(x => x.k == k)));
  o.dr = [...now];
  save();
  const dry = now.size;
  let beds = '';
  for (const p in NODES) {
    const mine = ps.filter(x => x.p == p);
    if (!mine.length) continue;
    const total = Math.max(mine.length, new Set(NODES[p].filter(n => n.sk != 'boss' && worldOpen(p, n.wi)).map(nid)).size), P = PATHS[p];
    beds += `<section class="gd-bed" aria-label="${esc(P.n)}"><div class="gd-bh"><h2>${ico(UI.SUBJ_ICON[p] || 'map', 28)}${young ? '' : `<span>${esc(P.n)}</span>`}</h2>` +
      UI.meter(mine.length / total, { p, label: GDW.bed(mine.length, total) }) + (young ? '' : `<span class="gd-bn">${mine.length} / ${total}</span>`) + '</div><div class="gd-row">' +
      mine.map(x => `<button class="gd-p${x.dr ? ' dr' : ''}${perk.has(x.k) ? ' perk' : ''}" data-k="${esc(x.k)}" aria-label="${esc(x.t + (x.dr ? ', ' + GDW.thirsty : ''))}">${gdUse(x)}</button>`).join('') + '</div></section>';
  }
  const empty = !ps.length ? `<div class="gd-empty">${gdInline({ kind: 'sun', hue: 'yellow', stage: 1, dr: false })}${young ? '' : `<p>${esc(GDW.empty)}</p>`}</div>` : '';
  view(`<div class="top tbar gx-mtop s-play">${UI.ibtn('back', 'Back', { size: 'sm', id: 'back' })}<div class="ttl gx-ttl"><span class="gx-tb">${gdIco(24)}</span><span>${esc(GDW.title)}</span></div>${UI.chip('star', S.stars, { aria: 'Stars' })}</div>
  <div class="scroll gd${young ? ' gd-young' : ''}" id="gd">${gdDefs(ps)}<div class="gd-hd"><div class="gd-pet" id="pet">${petRigHTML(S.stars, dry ? 'idle' : 'happy')}</div>
  <div class="gd-sum"><span class="gd-chip" role="img" aria-label="${esc(GDW.plants(ps.length))}">${gdIco(26)}<b>${ps.length}</b></span>${dry ? `<span class="gd-chip" role="img" aria-label="${esc(GDW.dry(dry))}">${gdDrop()}<b>${dry}</b></span>` : ''}</div>
  ${gdTeachOk() ? UI.btn(GDW.teach(pn), { kind: 'primary', id: 'gtgo', kid: 1 }) : ''}</div>${empty}${beds}</div>`);
  NAV.bar('pet');
  $('#back').onclick = () => gdBack(GD_FROM);
  if ($('#gtgo')) $('#gtgo').onclick = () => { SFX.whoosh(); gtOpen('garden'); };
  $$('.gd-p').forEach(b => b.onclick = () => { const x = ps.find(y => y.k == b.dataset.k); if (x) gdSheet(x); });
  if (perk.size) { SFX.chime(); setTimeout(() => $$('.gd-p.perk').forEach(b => b.classList.remove('perk')), 1200); }
}
function gdSheet(x) {
  const young = gdYoung(), w = PATHS[x.p].worlds[x.wi], teach = !young && gdTeachOk() && gtStopsAll().some(s => s.k == x.k); // PET-TEACH: a tulip, poppy or star flower too
  SFX.click();
  const sh = UI.sheet(`<div class="gd-sh">${gdInline(x)}<h2>${esc(x.t)}</h2>${young ? '' : `<p>${esc(w ? w.n : '')}</p>`}${UI.stars(Math.min(3, x.st), 3, 30)}` +
    (x.dr && !young ? `<p class="gd-note">${gdDrop()}<span>${esc(GDW.thirstyLine)}</span></p>` : '') +
    `<div class="acts">${young ? UI.ibtn('play', GDW.practice, { kind: 'primary', id: 'gdplay', cls: 'gd-big' }) : UI.btn(GDW.practice, { kind: 'primary', icon: 'play', id: 'gdplay', kid: 1 })}` +
    (teach ? UI.btn(GDW.teach(petN()), { id: 'gdteach', kid: 1 }) : '') + '</div></div>');
  if (young || S.voice) say(x.t);
  sh.el.querySelector('#gdplay').onclick = () => { sh.close(); SFX.whoosh(); start(x.p, x.i); };
  const t = sh.el.querySelector('#gdteach');
  if (t) t.onclick = () => { sh.close(); SFX.whoosh(); gtOpen('garden', x.k); };
}

/* ---- Teach the pet: the problems ---- */
// the find-the-mistake family of a stop (KINDS2-D: a converter of K2GEN whose name starts k2Fix), or null
function gtFam(sk, lv) {
  const f = typeof K2GEN != 'undefined' && K2GEN[sk] && K2GEN[sk][lv];
  if (!f) return null;
  for (const [, c] of Array.isArray(f[0]) ? f : [f]) if (typeof c == 'function' && /^k2Fix/.test(c.name)) return c;
  return null;
}
// a fact the sheet can show: "a op b = c" with one ? and a number answer -> {xs: [a, op, b, c], at}
function gtFact(q) {
  const m = q && /^(?:story \w+ )?([\d,.]+|\?) ([+−×÷]) ([\d,.]+|\?) = ([\d,.]+|\?)$/.exec(String(q.label || ''));
  if (!m || !/^\d[\d,]*(\.\d+)?$/.test(String(q.ans))) return null;
  const xs = [m[1], m[2], m[3], m[4]], at = [0, 2, 3].filter(j => xs[j] == '?');
  return at.length == 1 ? { xs, at: at[0] } : null;
}
const gtShow = (f, v) => { const x = f.xs.map((y, j) => (j == f.at ? v : y)); return `${x[0]} ${x[1]} ${x[2]} = ${x[3]}`; };
// a stop's problem by seed: steps {mode, k, prob, lines, i, alt, bad, ok, ch} or sheet {mode, k, rows: [{line, ok}], i, ch, right, why}
function gtProblem(sk, lv, s) {
  const k = sk + lv, fam = gtFam(sk, lv);
  if (fam) {
    const prev = RNG, off = K2.off, orig = k2FixQ;
    let F = null;
    try {
      RNG = mulberry32(s >>> 0); K2.off = true;
      const q0 = SK[sk].gen(lv);
      K2.off = off;
      k2FixQ = (a, f) => { F = f; return null; };
      fam(q0, lv);
    } catch (e) { F = null; } finally { k2FixQ = orig; K2.off = off; RNG = prev; }
    const ok = F && F.build(null);
    if (ok && ok.length >= 3 && ok.length <= 5) {
      // the pet's mistake: one of the family's (the forgotten carry, flipped digits, a forgotten trade, a lost zero ... first; a slip,
      // one more or one less, only when the fact has none). Every line before it is right; the answer it gives is wrong; and the child
      // can see it: its own line is false as written, or it is a misconception the line before shows (a carry the ones made).
      // GIVE-02: a closing "So ..." line is shown, not tapped, and never holds the mistake; the step is drawn evenly from the steps
      // that can hold one (k2Slot, 49b-kinds2.js), then that step's misconception before a slip (it was always step 2 in big 3, mbig 2)
      const last = ok.length - 1, so = /^So /.test(ok[last]), seen = {}, cand = [];
      for (const [i, kk] of F.muts) {
        if (seen[i + kk] || (so && i == last)) continue;
        seen[i + kk] = 1;
        let b = null;
        try { b = F.build({ i, k: kk }); } catch (e) { b = null; }
        if (!b || b.length != ok.length || b[i] === ok[i] || b[last] === ok[last] || !b.every((t, j) => j >= i || t === ok[j])) continue;
        const slip = /^(up|down)$/.test(kk);
        if (slip && k2FixFace(b[i]) !== false) continue;
        cand.push({ i, k: kk, b, slip });
      }
      if (cand.length) {
        const r = mulberry32((s ^ 0x9e37) >>> 0), i = k2Slot(cand, r, x => x.i).i, at = cand.filter(x => x.i == i), real = at.filter(x => !x.slip);
        const pool = real.length ? real : at, c = pool[Math.floor(r() * pool.length)], bad = c.b;
        const other = cand.filter(x => x.i == i && x.b[i] !== bad[i] && x.b[i] !== ok[i]).map(x => x.b[i]).filter((v, j, A) => A.indexOf(v) == j);
        const ch = [ok[i], bad[i]].concat(other.slice(0, 1)), sh = ch.map(v => [r(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
        return { mode: 'steps', k, sk, lv, prob: F.prob, lines: bad, ok, i, so: so ? last : -1, kind: c.k, slip: c.slip, right: ok[i], ch: sh, why: typeof F.hint == 'string' ? F.hint : '' };
      }
    }
  }
  if (typeof hmPredict != 'function') return null;
  const q = genQ(sk, lv, s), f = gtFact(q);
  if (!f) return null;
  const w = hmPredict(q).filter(x => /^\d[\d,]*(\.\d+)?$/.test(x.v) && x.v !== String(q.ans) && gtTrue(gtShow(f, x.v)) === false);
  if (!w.length) return null;
  const pw = w[s % w.length], rows = [];
  for (let j = 1; j < 60 && rows.length < 2; j++) {
    const r2 = genQ(sk, lv, (s + j * 7919) >>> 0), f2 = gtFact(r2);
    if (f2 && r2.label !== q.label && !rows.some(x => x.label == r2.label)) rows.push({ label: r2.label, line: gtShow(f2, String(r2.ans)), ok: true });
  }
  if (rows.length < 2) return null;
  const at = s % 3;
  rows.splice(at, 0, { label: q.label, line: gtShow(f, pw.v), fixed: gtShow(f, String(q.ans)), ok: false });
  const right = String(q.ans), alts = w.map(x => x.v).filter(v => v !== pw.v && v !== right);
  const n = +right.replace(/,/g, ''), near = [n + 1, n - 1, n + 10, n - 10].filter(v => v >= 0).map(String).filter(v => v !== pw.v && v !== right && !/[,.]/.test(right));
  const ch = [right, pw.v].concat((alts.length ? alts : near).slice(0, 1));
  const r = mulberry32((s ^ 0x51ed) >>> 0), sh = ch.map(v => [r(), v]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  let why = '';
  try { const t = typeof HINTW != 'undefined' && HINTW[pw.c]; if (t) why = hmFill(t, Object.assign({ v: pw.v }, pw.s)) || ''; } catch (e) { why = ''; }
  return { mode: 'sheet', k, sk, lv, rows, i: at, fact: gtShow(f, '?'), right, wrong: pw.v, code: pw.c, ch: sh, why };
}
// is a shown fact "a op b = c" true? (numbers with commas and decimals; tools/test.js checks the sheets with it)
function gtTrue(line) {
  const m = /^([\d,.]+) ([+−×÷]) ([\d,.]+) = ([\d,.]+)$/.exec(line);
  if (!m) return null;
  const a = +m[1].replace(/,/g, ''), b = +m[3].replace(/,/g, ''), c = +m[4].replace(/,/g, '');
  const v = m[2] == '+' ? a + b : m[2] == '−' ? a - b : m[2] == '×' ? a * b : b ? a / b : NaN;
  return Math.abs(v - c) < 1e-9;
}
// the math stops a session may use: passed, with a find-the-mistake family or facts the sheet can show; the most grown first
function gtStops() {
  if (gdYoung()) return [];
  const ps = gdPlants().filter(x => x.p == 'math');
  const ok = ps.filter(x => { const n = NODES.math[x.i]; if (gtFam(n.sk, n.lv)) return true; for (let s = 1; s <= 8; s++) { try { if (gtFact(genQ(n.sk, n.lv, s))) return true; } catch (e) { return false; } } return false; });
  return ok.sort((a, b) => b.stage - a.stage || b.i - a.i).slice(0, GDN.TOP);
}
const gdTeachOk = () => GARDEN_W1 && !gdYoung() && gtStopsAll().length > 0; // PET-TEACH: any subject's stops
// the session's problems (deterministic from the day and the sessions so far); k: a stop to start with. PET-TEACH: one subject a
// session: k's, else that of the stop seed % (every teachable stop) picks, as the math session picks its first stop
function gtSet(seed, k) {
  if (PETTEACH_W1 && !gdYoung()) {
    const all = gtStopsAll(), x = k ? all.find(y => y.k == k) : all[seed % (all.length || 1)];
    if (x && x.p != 'math') return gtSetX(x.p, seed, k);
  }
  return gtSetMath(seed, k);
}
function gtSetMath(seed, k) {
  const st = gtStops();
  if (!st.length) return [];
  if (k) { const j = st.findIndex(x => x.k == k); if (j > 0) st.unshift(st.splice(j, 1)[0]); }
  const out = [], slips = [], off = k ? 0 : seed % st.length;
  for (let r = 0; r < st.length * 2 && out.length < GDN.N; r++) {
    const x = st[(off + r) % st.length], n = NODES.math[x.i];
    let slip = null; // a worked example whose mistake is only a slip (one more, one less) is kept only when no real misconception turns up
    for (let t = 0; t < GDN.SEEDS; t++) {
      const pr = gtProblem(n.sk, n.lv, (seed * 977 + r * 131 + t * 7) >>> 0);
      if (!pr || out.some(y => (y.prob || y.fact) == (pr.prob || pr.fact))) continue;
      if (pr.slip) { slip = slip || pr; continue; }
      slip = pr;
      break;
    }
    if (slip && slip.slip) slips.push(slip); else if (slip) out.push(slip);
  }
  while (out.length < GDN.N && slips.length) out.push(slips.shift()); // a stop with only slips (no carry or trade in its facts) comes last
  return out;
}

/* ---- PET-TEACH: Teach the pet for reading, Spanish and Discover (owner decision 2026-12-10: built as drafted in the helper's
   words/pet-teach.md; the 3 new lines behind PETTEACH_W1, on: owner approved 2026-12-10). With it off, Teach is math only, as before.
   Every one is a "did these" sheet: three items of one stop the child has passed, as the pet answered them. Two rows are right; one
   has a typical mistake the app already knows and has an approved reason for: the hint engine's mistake (hmPredict, part hints) with a
   reviewed line (HINTW) for reading and Spanish, a wrong choice of the bank with the item's why line (DWHY, part discwhy) for Discover.
   The child taps the wrong row and picks the right answer from 3 (2 for a Spanish word whose only mark is the ~ of ñ). A session stays
   in one subject: from a plant, that plant's subject and stop first; from Pet Care or the garden, the subject of the stop the math
   session would start from (seed % stops, over every teachable stop of every subject).
   Row makers (GTX: stop -> [row kind, the mistake codes it may use]):
     rhyme   "{word} rhymes with {pet's word}." (new, PTW.rhyme) and the word's picture
     pic     the picture and the pet's word (only items drawn as a picture, never an emoji)
     slot    the stop's sentence with the pet's word in the blank (plurals, homophones; Discover too)
     esart   the pet's los / las phrase, "the cats" under it, the picture; said in the Spanish voice
     esser   the pet's sentence, its English under it; said in the Spanish voice
     esword the picture, the English word, the pet's spelling; the third choice is a made spelling with the mark on another vowel
             (gtMade: never a real word, so it is never right; the right spelling is said, a misspelling is not)
   The pet's Spanish mistake is one per item (gtEsWrong), so every Spanish row it can show is recorded (tools/es-audio.js collects
   gtEsLines(); the clips are in the petage part, src/data/d-esx-petage.js). tools/test.js "PET-TEACH" checks every stop. */
var PETTEACH_W1 = true; // owner approved 2026-12-10 ("build Teach the pet for reading, Spanish and Discover exactly as drafted")
const PTW = {
  none: p => `Pass more stops, then teach ${p}.`,
  rhyme: (w, v) => `${w} rhymes with ${v}.`,
  hear: 'Hear it',
};
const GTX = {
  rhyme2: ['rhyme', ['rfirst']], pic3: ['pic', ['silent']], pic4: ['pic', ['team']], gram3: ['slot', ['plS', 'ply', 'ples', 'pl2', 'plone']], vocab6: ['slot', ['homo']],
  es_art2: ['esart', ['esgen', 'esnum']], es_ser1: ['esser', ['esper']], es_ser2: ['esser', ['esper']], es_house3: ['esword', ['tilde']], es_school3: ['esword', ['tilde']],
  sci_plant1: ['disc'], sci_wx1: ['disc'], sci_life2: ['disc'], sci_earth2: ['disc'], geo_world2: ['disc'],
};
const gtDec = s => String(s).replace(/<[^>]*>/g, '').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// the question's sentence with v in its blank (the first .bq or .sent that holds the slot), or null
function gtSent(q, v) {
  const m = /<div class="(?:bq|sent)">((?:(?!<\/div>)[\s\S])*?<span class="slot" id="slot"><\/span>(?:(?!<\/div>)[\s\S])*)<\/div>/.exec(String(q.html || ''));
  if (!m) return null;
  const [a, b] = m[1].split('<span class="slot" id="slot"></span>'), A = gtDec(a).replace(/^\s+/, '');
  const w = A ? String(v) : String(v).charAt(0).toUpperCase() + String(v).slice(1), art = /\b(an?) $/i.exec(A);
  if (art && (art[1].length == 2) != /^[aeiou]/i.test(w)) return null; // "a amphibian": not a row (a sentence the child could not trust)
  return (A + w + gtDec(b)).replace(/\s+/g, ' ').trim();
}
// the question's picture when it is a drawing (never an emoji)
const gtPic = q => { const m = /<div class="emo">(?:<span>)?(<svg[\s\S]*?<\/svg>)/.exec(String(q.html || '')); return m ? m[1] : ''; };
// a made spelling: the mark moved to another vowel (the nearest after it, else before); null when the word has no mark or the made
// spelling is a real word (gtRealEs)
const GT_ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
function gtMade(w) {
  const c = [...String(w)], at = c.findIndex(x => /[áéíóú]/.test(x));
  if (at < 0) return null;
  c[at] = c[at].normalize('NFD')[0];
  let j = -1;
  for (let d = 1; d < c.length && j < 0; d++) { if (GT_ACC[c[at + d]]) j = at + d; else if (GT_ACC[c[at - d]]) j = at - d; }
  if (j < 0) return null;
  c[j] = GT_ACC[c[j]];
  const m = c.join('');
  return gtRealEs().has(m.toLowerCase()) ? null : m;
}
// every Spanish word of the app's banks, and some common words with a mark (a made spelling is never one of them)
const GT_REAL_X = 'bañó está esté papá mamá sofá café jardín lápiz lápices cámara número música página teléfono árbol avión camión ratón limón jamón corazón canción lección también aquí allí así más sí tú él mí qué cómo dónde cuándo quién día tía río frío pájaro sábado miércoles último fácil difícil útil rápido médico plátano crayón crayones lámpara lámparas sillón balón botón melón japonés inglés francés océano párrafo pétalo química técnico tráfico frió rió envió crió guió lió pió trió'.split(' ');
let GT_REAL = null;
function gtRealEs() {
  if (GT_REAL) return GT_REAL;
  const s = new Set(GT_REAL_X), add = t => { for (const w of String(t).toLowerCase().match(/[a-zñáéíóúü]+/g) || []) s.add(w); };
  try { for (const u of ES_UNITS) for (const it of u.items) { add(it[0]); add(it[4] && /[áéíóúñ]/.test(it[4]) ? it[4] : ''); } } catch (e) {}
  try { add(JSON.stringify(ES_GRAM)); } catch (e) {}
  try { add(JSON.stringify(ES_STORY)); } catch (e) {}
  return (GT_REAL = s);
}
const gtSeedShuffle = (a, s) => { const r = mulberry32(s >>> 0); return a.map(v => [r(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]); };
const gtNoun = q => { const right = String(q.label || '').replace(/ \(plural\)$/, ''); const i = ES_GRAM.nouns.findIndex(n => `${gPlArt(n[3])} ${n[4]}` == right); return i < 0 ? null : [ES_GRAM.nouns[i], i]; };
const gtSer = (q, lv) => { const L = ES_GRAM.ser[lv] || [], i = L.findIndex(it => `${it[0]} ___ ${it[2]}` == q.label); return i < 0 ? null : [L[i], i]; };
// the pet's one Spanish mistake for an item and the fix choices: [right, wrong, third]
function gtEsWrong(kind, q, lv) {
  if (kind == 'esart') {
    const g = gtNoun(q);
    if (!g) return null;
    const [n, i] = g, art = gPlArt(n[3]), right = `${art} ${n[4]}`, gen = `${art == 'los' ? 'las' : 'los'} ${n[4]}`, num = `${art} ${n[0]}`;
    if (num == right) return null;
    return i % 2 ? [right, num, gen] : [right, gen, num];
  }
  if (kind == 'esser') {
    const g = gtSer(q, lv);
    if (!g) return null;
    const [it, i] = g, F = ES_FORMS[lv], a = F[it[1]], o = Object.values(F).filter(x => x != a);
    return [a, o[i % o.length], o[(i + 1) % o.length]];
  }
  if (kind == 'esword') {
    const w = String(q.word || ''), bare = hmNoAcc(w);
    if (!w || bare === w) return null;
    const m = gtMade(w);
    return m ? [w, bare, m] : [w, bare];
  }
  return null;
}
const gtEsRow = (kind, q, lv, v) => {
  if (kind == 'esart') { const g = gtNoun(q); return g && { t: v, sub: 'the ' + enPlural(g[0][1]), pic: gtPic(q), es: v }; }
  if (kind == 'esser') { const g = gtSer(q, lv); return g && { t: `${g[0][0]} ${v} ${g[0][2]}.`, sub: g[0][3], es: `${g[0][0]} ${v} ${g[0][2]}.` }; }
  const u = ES_UNITS.find(x => 'es_' + x.id == q.sk), it = u && u.items.find(x => x[0] == q.word);
  return it && { t: v, sub: it[1], pic: gtPic(q), es: v === q.word ? v : '' }; // a misspelling is shown, not said
};
// one row of a stop's question with the answer v; null when the question cannot be a row of this kind
function gtRow(kind, q, v) {
  if (!q) return null;
  if (kind == 'disc') {
    if (q.kind != 'choice' || /pics/.test(q.cls || '') || typeof q.after != 'string' || !q.after) return null;
    if (/class="bpic(?! bem)/.test(String(q.html || ''))) return null; // a map, grid or diagram the question may need: not a row
    const t = gtSent(q, v);
    return t && { t, en: t };
  }
  if (kind == 'esart' || kind == 'esser' || kind == 'esword') {
    if (kind == 'esword' ? !(q.lang == 'es' && q.word && q.kind != 'choice') : q.kind != 'choice' || (kind == 'esart' && !/ \(plural\)$/.test(q.label))) return null;
    return gtEsRow(kind, q, q.lv, v);
  }
  if (q.kind != 'choice') return null;
  if (kind == 'rhyme') { const m = /^rhyme: (\w+)$/.exec(q.label || ''); if (!m) return null; const t = PTW.rhyme(m[1], v); return { t, pic: gtPic(q), en: t }; }
  if (kind == 'pic') { const pic = gtPic(q); return pic && /^read “/.test(q.label || '') ? { t: String(v), pic } : null; }
  const t = gtSent(q, v);
  return t && { t, en: t };
}
// a stop's sheet by seed: {mode: 'sheet', x: 1, p, k, rows: [{t, sub, pic, es, en, ok, fixed}], i, right, wrong, code, ch, why, fact}
function gtProblemX(sk, lv, s) {
  const k = sk + lv, X = GTX[k];
  if (!X || !SK[sk]) return null;
  const [kind, codes] = X, q = genQ(sk, lv, s);
  if (!gtRow(kind, q, q.ans)) return null;
  let wrong, ch, code = '', why = '';
  if (kind == 'disc') {
    const wr = (q.choices || []).map(c => String(c.v)).filter(v => v !== String(q.ans));
    if (!wr.length) return null;
    wrong = wr[s % wr.length];
    ch = [String(q.ans), wrong].concat(wr.length > 1 ? [wr[(s + 1) % wr.length]] : []);
    why = q.after;
  } else {
    if (typeof hmPredict != 'function' || typeof HINTW == 'undefined') return null;
    let pr;
    if (kind == 'esart' || kind == 'esser' || kind == 'esword') {
      const w = gtEsWrong(kind, q, lv);
      if (!w) return null;
      ch = w; wrong = w[1];
      const q2 = kind == 'esword' ? q : Object.assign({}, q, { choices: w.map(v => ({ v, l: v })) });
      pr = hmPredict(q2).filter(x => x.v === wrong && codes.includes(x.c));
    } else {
      const all = hmPredict(q), ok = all.filter(x => codes.includes(x.c) && HINTW[x.c] && (q.choices || []).some(c => String(c.v) === x.v));
      if (!ok.length) return null;
      wrong = ok[s % ok.length].v;
      const rest = (q.choices || []).map(c => String(c.v)).filter(v => v !== wrong && v !== String(q.ans));
      rest.sort((a, b) => (all.some(x => x.v === b) ? 1 : 0) - (all.some(x => x.v === a) ? 1 : 0));
      ch = [String(q.ans), wrong].concat(rest.slice(0, 1));
      pr = ok.filter(x => x.v === wrong);
    }
    const m = pr.find(x => HINTW[x.c]);
    if (!m) return null;
    code = m.c;
    why = hmFill(HINTW[m.c], Object.assign({ v: wrong }, m.s)) || '';
    if (!why) return null;
  }
  const bad = gtRow(kind, q, wrong), fixed = gtRow(kind, q, q.ans);
  if (!bad || !fixed || bad.t === fixed.t) return null;
  const rows = [];
  for (let j = 1; j < 80 && rows.length < 2; j++) {
    const q2 = genQ(sk, lv, (s + j * 7919) >>> 0), r = q2.label !== q.label && String(q2.ans) !== String(q.ans) && gtRow(kind, q2, q2.ans);
    if (r && r.t !== bad.t && r.t !== fixed.t && !rows.some(x => x.t === r.t || x.label === q2.label)) rows.push(Object.assign(r, { ok: true, label: q2.label }));
  }
  if (rows.length < 2) return null;
  const at = s % 3;
  rows.splice(at, 0, Object.assign(bad, { ok: false, label: q.label, fixed }));
  for (const r of rows) r.line = r.t + (r.sub ? ', ' + r.sub : '');
  return { mode: 'sheet', x: 1, p: kind == 'disc' ? 'disc' : /^es/.test(kind) ? 'es' : 'read', k, sk, lv, rows, i: at, right: String(q.ans), wrong, code,
    ch: gtSeedShuffle(ch, s ^ 0x51ed), why, fact: k + ' ' + q.label };
}
// every Spanish row the pet can show (tools/es-audio.js records them; tools/test.js checks each one has its clip)
function gtEsLines() {
  const o = new Set();
  for (const n of ES_GRAM.nouns) { const art = gPlArt(n[3]); o.add(`${art} ${n[4]}`); if (n[0] != n[4]) { const i = ES_GRAM.nouns.indexOf(n); o.add(i % 2 ? `${art} ${n[0]}` : `${art == 'los' ? 'las' : 'los'} ${n[4]}`); } }
  for (const lv of [1, 2]) ES_GRAM.ser[lv].forEach((it, i) => { const F = ES_FORMS[lv], a = F[it[1]], f = Object.values(F).filter(x => x != a); o.add(`${it[0]} ${a} ${it[2]}.`); o.add(`${it[0]} ${f[i % f.length]} ${it[2]}.`); });
  for (const k of ['es_house3', 'es_school3']) { const u = ES_UNITS.find(x => 'es_' + x.id == k.slice(0, -1)); if (u) for (const it of u.items) if (/^[a-zñáéíóúü]{1,12}$/.test(it[0])) o.add(it[0]); } // the words the stop asks for (esSpellable, 34-gen-es.js)
  return [...o];
}
// the stops of a subject a session may use: passed, in GTX; the most grown first
function gtStopsOf(p) {
  if (gdYoung() || !PETTEACH_W1 || p == 'math') return p == 'math' ? gtStops() : [];
  return gdPlants().filter(x => x.p == p && GTX[x.k]).sort((a, b) => b.stage - a.stage || b.i - a.i).slice(0, GDN.TOP);
}
function gtStopsAll() {
  const a = gtStops();
  if (!PETTEACH_W1 || gdYoung()) return a;
  return a.concat(gtStopsOf('read'), gtStopsOf('es'), gtStopsOf('disc')).sort((x, y) => y.stage - x.stage || y.i - x.i);
}
// one subject's session (as the math one: the stop k first, else from seed % stops)
function gtSetX(p, seed, k) {
  const st = gtStopsOf(p);
  if (!st.length) return [];
  if (k) { const j = st.findIndex(x => x.k == k); if (j > 0) st.unshift(st.splice(j, 1)[0]); }
  const out = [], off = k ? 0 : seed % st.length;
  for (let r = 0; r < st.length * 3 && out.length < GDN.N; r++) {
    const x = st[(off + r) % st.length], n = NODES[p][x.i];
    for (let t = 0; t < GDN.SEEDS; t++) {
      let pr = null;
      try { pr = gtProblemX(n.sk, n.lv, (seed * 977 + r * 131 + t * 7) >>> 0); } catch (e) { pr = null; }
      if (!pr || out.some(y => y.fact == pr.fact || y.rows && y.rows.some(z => pr.rows.some(w => w.t === z.t)))) continue;
      out.push(pr);
      break;
    }
  }
  return out;
}
// the parts a session needs: the hints, and for Discover and the Discovery Garden or drafted Spanish stops their parts
function gtParts() {
  const o = ['hints'];
  if (!PETTEACH_W1) return o;
  const has = p => !!(S.maps && S.maps[p] && Object.values(S.maps[p]).some(v => v > 0));
  if (has('disc')) o.push('discwhy');
  if (typeof D15P != 'undefined' && (has('disc') || typeof DEEP15_ON != 'undefined' && DEEP15_ON && !D15F && has('es'))) o.push(...D15P.filter(x => !o.includes(x)));
  return o;
}
const GTX_CSS = `
.gt-lw{display:flex;align-items:stretch;gap:var(--s-2)}
.gt-lw .gt-l{flex:1 1 auto;min-width:0}
.gt-say{flex:none;display:inline-flex;align-items:center;justify-content:center;width:56px;min-height:56px;padding:0;border:0;border-radius:var(--r-btn);background:var(--brand-tint);color:var(--brand-shade);cursor:pointer}
.gt-say:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
.gt-say:active{transform:scale(.94)}
.gt-c{display:flex;align-items:center;gap:var(--s-3);min-width:0}
.gt-pic{flex:none;display:inline-flex;width:56px;height:56px}
.gt-pic svg{width:56px;height:56px;font-size:var(--fs-6)}
.gt-tx{display:flex;flex-direction:column;min-width:0;overflow-wrap:anywhere}
.gt-sub{font-size:var(--fs-2);color:var(--ink-2)}
@media (max-width:420px){.gt-pic,.gt-pic svg{width:44px;height:44px}.gt-say{width:48px;min-height:48px}}
`;
const gtRowHTML = r => `<span class="gt-c">${r.pic ? `<span class="gt-pic" aria-hidden="true">${r.pic}</span>` : ''}<span class="gt-tx"><span class="gt-t">${esc(r.t)}</span>${r.sub ? `<span class="gt-sub">${esc(r.sub)}</span>` : ''}</span></span>`;
const gtSayBtn = r => (r.es ? `<button class="gt-say" data-es="${esc(r.es)}" aria-label="${esc(PTW.hear + ', ' + r.es)}">${ico('speak', 26)}</button>` : '');

/* ---- Teach the pet: the screen ---- */
let GTS = null;
// the pet's hop on a right fix and at the end: not with reduced motion or Calm mode (the face and the words still show it)
const gdJump = el => { if (document.documentElement.classList.contains('calm') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return; anim(el, 'jump'); };
function gtOpen(from, k) {
  if (!GARDEN_W1 || gdYoung()) return gdOpen(from == 'garden' ? null : from);
  const at = $('#app') && $('#app').firstElementChild, parts = gtParts(); // PET-TEACH: and the parts of the other subjects
  partsLoad(parts).then(bad => {
    if (at && !at.isConnected) return;
    if (bad) return dataMissing([bad]);
    if (typeof d15Want == 'function' && (d15Want('disc') || d15Want('es')) && typeof deep15Apply == 'function' && deep15Apply()) D15F = 1; // the Discovery Garden stops
    gdCss();
    const o = gdGet(), set = gtSet(mastDay() * 31 + o.n * 7 + 1, k);
    GTS = { from: from || 'care', set, n: 0, ph: 'spot', taught: [] };
    gtDraw();
  });
}
function gtDraw() {
  const g = GTS, pn = petN(), pr = g.set[g.n];
  const top = `<div class="top tbar gx-mtop s-play">${UI.ibtn('back', 'Back', { size: 'sm', id: 'back' })}<div class="ttl gx-ttl"><span class="gx-tb">${gdIco(24)}</span><span>${esc(GDW.teach(pn))}</span></div>${g.set.length ? UI.dots(g.set.length, g.n) : ''}</div>`;
  if (!pr) return gtEnd(top);
  const say1 = pr.mode == 'steps' ? GDW.spotSteps(pn) : GDW.spotSheet(pn);
  const lines = pr.mode == 'steps' ? pr.lines.map((t, j) => [t, j]) : pr.rows.map((r, j) => [r.line, j]);
  const row = ([t, j]) => (pr.x ? `<div class="gt-lw"><button class="gt-l" data-j="${j}">${gtRowHTML(pr.rows[j])}<span class="gt-mk"></span></button>${gtSayBtn(pr.rows[j])}</div>` // PET-TEACH
    : j === pr.so ? `<div class="gt-l gt-so" data-j="${j}"><b aria-hidden="true"></b><span>${esc(t)}</span><span class="gt-mk"></span></div>` // GIVE-02: not a step to tap
    : `<button class="gt-l" data-j="${j}"><b aria-hidden="true">${j + 1}</b><span>${esc(t)}</span><span class="gt-mk"></span></button>`);
  view(top + `<div class="scroll gt" id="gt"><div class="gt-top"><div class="gd-pet" id="pet">${petRigHTML(S.stars, 'idle')}</div>${UI.speech(say1)}</div>
  <div class="gt-card"><p class="gt-n">${esc(GDW.of(g.n + 1, g.set.length))}</p>${pr.mode == 'steps' ? `<p class="gt-prob">${esc(pr.prob)}</p>` : ''}
  <div class="gt-lines" id="gtl">${lines.map(row).join('')}</div>
  <div id="gtfix"></div></div></div>`);
  NAV.bar('pet');
  $('#back').onclick = () => (g.from == 'garden' ? gdOpen() : gdBack(g.from));
  nrSay(say1, '#gt', 400);
  $$('#gtl button.gt-l').forEach(b => b.onclick = () => gtSpot(+b.dataset.j, b));
  if (pr.x) gtXSay(g, pr);
}
// PET-TEACH: the rows said after the pet's ask: Spanish always, in the Spanish voice (owner decision 2026-12-10: the pet's wrong
// Spanish too); English for a child who has questions read out (nrOn). A row's speaker button says it again.
function gtXSay(g, pr) {
  $$('#gtl .gt-say').forEach(b => b.onclick = () => say(b.dataset.es, b, 'es'));
  const n = g.n, es = pr.p == 'es';
  if (!es && !nrOn()) return;
  setTimeout(() => {
    if (GTS !== g || g.n !== n || g.ph != 'spot' || !$('#gtl')) return;
    for (const r of pr.rows) if (es ? r.es : r.en) say(es ? r.es : r.en, null, es ? 'es' : null, 1);
  }, 600);
}
function gtSpot(j, b) {
  const g = GTS, pr = g.set[g.n];
  if (g.ph != 'spot') return;
  const hit = j == pr.i;
  if (!hit) { SFX.wrong(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); fbSay(GDW.look); return; }
  g.ph = 'fix';
  SFX.pop();
  const bad = $(`#gtl .gt-l[data-j="${pr.i}"]`);
  bad.classList.add('bad');
  bad.querySelector('.gt-mk').innerHTML = ico('close', 26);
  bad.setAttribute('aria-label', (pr.mode == 'steps' ? pr.lines[pr.i] : pr.rows[pr.i].line) + ', ' + GDW.fix);
  if (pr.x) hush(); // PET-TEACH: the rows stop being read
  $('#pet').innerHTML = petRigHTML(S.stars, 'oops');
  $('#gtfix').innerHTML = `<div class="gt-fix"><h2>${esc(GDW.fix)}</h2><div class="gt-ch">${pr.ch.map((v, c) => UI.btn(v, { id: 'gtc' + c, attrs: `data-c="${c}"` })).join('')}</div></div>`;
  nrSay(GDW.fix, '#gtfix', 300);
  $$('#gtfix [data-c]').forEach(x => x.onclick = () => gtFixTap(pr.ch[+x.dataset.c], x));
  const first = $('#gtc0');
  if (first) first.focus();
}
function gtFixTap(v, b) {
  const g = GTS, pr = g.set[g.n], pn = petN();
  if (g.ph != 'fix') return;
  if (v !== pr.right) { SFX.wrong(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); b.disabled = true; fbSay(GDW.notThat); return; }
  g.ph = 'got';
  SFX.right();
  const el = $(`#gtl .gt-l[data-j="${pr.i}"]`);
  el.classList.remove('bad');
  el.classList.add('ok');
  if (pr.x) { // PET-TEACH: the fixed row (and its speaker when it is Spanish that is said)
    const f = pr.rows[pr.i].fixed, old = el.parentNode.querySelector('.gt-say');
    el.querySelector('.gt-c').outerHTML = gtRowHTML(f);
    if (old) old.replaceWith(document.createRange().createContextualFragment(gtSayBtn(f)));
    else if (f.es) el.insertAdjacentHTML('afterend', gtSayBtn(f));
  } else el.querySelector('span:not(.gt-mk)').textContent = pr.mode == 'steps' ? pr.ok[pr.i] : gtShowRow(pr);
  el.querySelector('.gt-mk').innerHTML = ico('check', 26);
  if (pr.mode == 'steps') pr.ok.forEach((t, j) => { // the lines after it are worked again from the fixed step (the answer changes too)
    const e = $(`#gtl .gt-l[data-j="${j}"]`);
    if (!e || j == pr.i || t === pr.lines[j]) return;
    e.querySelector('span:not(.gt-mk)').textContent = t;
    e.classList.add('ok');
    e.querySelector('.gt-mk').innerHTML = ico('check', 26);
  });
  $$('#gtl button.gt-l').forEach(x => { x.onclick = null; x.setAttribute('aria-disabled', 'true'); });
  el.removeAttribute('aria-label');
  const pet = $('#pet');
  pet.innerHTML = petRigHTML(S.stars, 'cheer');
  gdJump(pet);
  if (!g.taught.includes(pr.k)) g.taught.push(pr.k);
  const line = GDW.got(pn) + (pr.why ? ' ' + pr.why : '');
  $('#gtfix').innerHTML = `<div class="gt-got" role="status"><span>${esc(line)}</span>${UI.btn(GDW.next, { kind: 'primary', icon: 'arrow-right', id: 'gtnext', kid: 1 })}</div>`;
  if (pr.x) { // PET-TEACH: the fixed Spanish row in the Spanish voice; the reason on its own, so a recorded why line plays its clip
    const f = pr.rows[pr.i].fixed;
    $$('#gtl .gt-say').forEach(b => b.onclick = () => say(b.dataset.es, b, 'es'));
    if (f.es) say(f.es, null, 'es');
    if (S.voice || gradeOf() <= 1) { say(GDW.got(pn), null, null, f.es ? 1 : 0); if (pr.why) say(pr.why, null, null, 1); }
  } else if (S.voice || gradeOf() <= 1) say(line);
  $('#gtnext').onclick = () => { g.n++; g.ph = 'spot'; gtDraw(); };
  $('#gtnext').focus();
}
const gtShowRow = pr => pr.rows[pr.i].fixed;
function gtEnd(top) {
  const g = GTS, pn = petN(), o = gdGet();
  if (!g.set.length) {
    view(top + `<div class="scroll gt" id="gt"><div class="gt-end"><div class="gd-pet" id="pet">${petRigHTML(S.stars, 'idle')}</div><p>${esc(PETTEACH_W1 ? PTW.none(pn) : GDW.none(pn))}</p>${UI.btn(GDW.see, { kind: 'primary', id: 'gtsee' })}</div></div>`);
  } else {
    if (!g.saved) { g.saved = 1; for (const k of g.taught) o.t[k] = Math.min(99, (o.t[k] || 0) + 1); o.n++; save(); }
    const ps = gdPlants().filter(x => g.taught.includes(x.k));
    view(top + `<div class="scroll gt" id="gt"><div class="gt-end"><div class="gd-pet" id="pet">${petRigHTML(S.stars, 'cheer')}</div><p role="status">${esc(GDW.done(pn))}</p>` +
      `<div class="gd-row">${ps.map(x => gdInline(x, 'gt-grow')).join('')}</div><div class="acts">${UI.btn(GDW.see, { kind: 'primary', icon: 'arrow-right', id: 'gtsee', kid: 1 })}</div></div></div>`);
    SFX.fanfare();
    if (S.voice || gradeOf() <= 1) say(GDW.done(pn));
    const pet = $('#pet');
    gdJump(pet);
  }
  NAV.bar('pet');
  $('#back').onclick = () => gdBack(g.from == 'garden' ? GD_FROM : g.from);
  $('#gtsee').onclick = () => gdOpen();
}
/* PET-TEACH, BUILT by node tools/es-audio.js (never edit): the Spanish rows only Teach the pet says (the pet's mistakes too), in the
   part petage, added to ES_AUDIO (d-es-audio.js) when the part loads. 90 lines. */
(function(L){try{Object.assign(ES_AUDIO.lines,L)}catch(e){}})({
"El gato están en la cama.":["d3a8a4e4407d","leo"],
"El gato soy negro.":["093878799753","leo"],
"Ella estoy en la cocina.":["e665e7669cb3","leo"],
"Ella están enojada.":["d6a3dfb14c3e","leo"],
"Ella soy Sofía.":["96877d489a6f","leo"],
"Ella soy de Perú.":["ea72094685b5","leo"],
"La casa eres blanca.":["8b808a5ba76f","leo"],
"Las niñas estoy en la escuela.":["d67c5c102f33","leo"],
"Los niños estás felices.":["b0505f778494","leo"],
"Mi hermana soy muy simpática.":["6e35ea917c9a","leo"],
"Mi libro estoy en la mochila.":["0fc27a341f11","leo"],
"Mi mamá estoy tranquila.":["6d3e10fc816b","leo"],
"Mi mamá soy doctora.":["19bc8515ee17","leo"],
"Mi papá eres alto.":["caf4bd829dae","leo"],
"Mi perro eres grande.":["13a3ea6264e5","leo"],
"Mis amigos está en el parque.":["7f4e96965113","leo"],
"Mis hermanas estás tristes.":["e222b9acb10b","leo"],
"Tú es Mateo.":["d2adcc335898","leo"],
"Tú es de Colombia.":["3de6f9854e73","leo"],
"Tú es de Texas.":["b3b5a61ba87e","leo"],
"Tú es muy amable.":["0db7d89dc7b7","leo"],
"Tú está triste.":["cfd9c2580140","leo"],
"Tú están bien.":["dc165968c1b8","leo"],
"Tú están en el parque.":["1d2aff4afe73","leo"],
"Yo eres Lucía.":["ce66c7c8a3cf","leo"],
"Yo eres de México.":["1525e22689de","leo"],
"Yo eres estudiante.":["f33a7cd00c8b","leo"],
"Yo eres muy inteligente.":["82f667a84ef7","leo"],
"Yo está bien.":["668dcb25b812","leo"],
"Yo está en la escuela.":["7ef770be3a49","leo"],
"Yo estás feliz.":["9178699b31fb","leo"],
"las abuela":["01cecbb54b31","leo"],
"las abuelos":["adf3e3d983fb","leo"],
"las barcos":["d8ff5414bf94","leo"],
"las bicicleta":["8f27303eeab3","leo"],
"las caballos":["94a366ff352b","leo"],
"las cama":["128b02e400f6","leo"],
"las camiones":["0e91309cceab","leo"],
"las camisa":["fe0daf165ee8","leo"],
"las cohetes":["e37e075e6ef8","leo"],
"las conejos":["cfbeb9b19bc6","leo"],
"las galleta":["e0f15dc19bd1","leo"],
"las goma":["1c08b2759ffe","leo"],
"las helados":["b8cc27a1f4bf","leo"],
"las huevos":["36d66f888cc8","leo"],
"las jardines":["d0f1ca3d120b","leo"],
"las leones":["8288ef9f63a4","leo"],
"las libros":["215e8116dedd","leo"],
"las lápices":["98da1669bcde","leo"],
"las mesa":["871451c2a65c","leo"],
"las oreja":["ab1b8765375c","leo"],
"las patos":["c587df37e461","leo"],
"las perros":["a11414ea847c","leo"],
"las sombreros":["6cdfe0e400d0","leo"],
"las tienda":["0bb0f639ee5f","leo"],
"las trenes":["18b2a96b9e52","leo"],
"las vaca":["afbd94f77fdd","leo"],
"las ventana":["53077ee639ec","leo"],
"los autobús":["64b5e7c6f79f","leo"],
"los avión":["51ad1c6bf3bb","leo"],
"los carro":["71c5ad90232b","leo"],
"los casas":["5f90c37bfa4c","leo"],
"los cerdo":["9484d59052c1","leo"],
"los chamarras":["d04501e19541","leo"],
"los diente":["2e5681730174","leo"],
"los escuelas":["7bb5de6ed30b","leo"],
"los gato":["bc09bae1d3ad","leo"],
"los hermanas":["b4365b643ce8","leo"],
"los hermano":["35ba21eee256","leo"],
"los hospital":["1bff4af253d7","leo"],
"los manzanas":["7509125e2625","leo"],
"los mochilas":["71acd4581a0a","leo"],
"los narices":["398e650c387b","leo"],
"los oso":["7981145d7cff","leo"],
"los papel":["fbba7e23b1c9","leo"],
"los pez":["ebad824e02be","leo"],
"los piernas":["caa17fdf8057","leo"],
"los playas":["a35f1dc689da","leo"],
"los plátano":["daa613510223","leo"],
"los puertas":["a6fdfe1ff7ca","leo"],
"los pájaro":["863a926de812","leo"],
"los queso":["eb9eb4071d7b","leo"],
"los ranas":["415eec839e67","leo"],
"los sillas":["c7b7632fb045","leo"],
"los vestido":["4b1fff7c942b","leo"],
"los zapato":["c19c584c3db1","leo"],
"Él eres Pablo.":["57c9a330beea","leo"],
"Él eres de Chile.":["1b63ebfe9e69","leo"],
"Él estoy cansado.":["5c446cda0ab2","leo"],
"Él estás en la playa.":["4cfdb176da33","leo"]});
/* REC43, BUILT by node tools/en-audio.js --teach-start (never edit): the recorded lines of the knowledge garden and Teach the pet, in the part petage, added to EN_TEACH0. 9 lines. */
(function(L){try{Object.assign(EN_TEACH0.lines,L)}catch(e){}})({
"My garden":"6d1668b9422e",
"Not that one.":"53146d741fd5",
"One is wrong.":"e7b82cfe1d1a",
"One step has a mistake.":"d61c8c02fda3",
"Practice":"42d945a37155",
"See my garden":"f20286b802d8",
"Try again.":"4a5b0e7e493a",
"What should it say?":"eaa69abec17a",
"Your garden grew.":"d3738a17fab6"});

var PETAGE_VER='v235'; // last line: the whole file ran (checked by dataReady() before the app starts)
