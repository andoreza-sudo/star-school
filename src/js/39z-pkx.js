/* ---------- PREK-NEW: two Pre-K stops for children who cannot read yet: Feelings (feel, last in ABC Beach) and Little Scientist
   (lsci, last in Tiny Town). Owner approved building them 2026-12-07 (learning-research review); their words wait (PKX_W1).
   Part hints, loaded before a Pre-K or K round starts (start() in 50-round.js). The stops and their SK entries are added in 42-paths.js
   only with PKX_W1 (a fallback question there until this part is in, e.g. the first question of a boss round).
   A question is the usual one-tap picture choice (kind 'choice', 2 pictures, so one try: TEACH-1's twoWay in 50-round.js): any tap
   gets a kind line (q.after) and the right picture is shown (K.reveal and the hint's picture). Pictures only on screen; every prompt
   is spoken (q.say, read on its own for Pre-K and K). Items are picked by the round's seed (genQ), so a seed always gives the same item.
     Feelings:   a scene with the child's own pet (petSVG, little one); "How does <pet> feel?" with two faces of the pet (two feelings
                 that cannot both fit: PKX_FEEL's x lists the ones that could), or "What can <pet> do?" with two small scenes (share,
                 take turns, say sorry, help, and one that is not). After a tap the pet's face (or the friend's) changes to show it.
     Science:    sink or float (a tank), hot or cold (a thermometer), which one is alive, which one is heavier or lighter (a balance).
                 The child predicts with a tap, then sees the true result move (CSS transitions on transform and opacity, class go on
                 the scene: 39z-pkx.css; reduced motion and html.calm end them at once, 20-base.css).
   Art: original drawings, 64x64 like ART (15-pics.js), var(--a-x) roles of 21-art.css only; the app's own ART where it has the thing.
   tools/test.js "PREK-NEW" checks every item; tools/smoke.js segment PREK-NEW plays both stops by touch. */
const PKN = {
  // ---- new object art (64 grid) ----
  A: {
    rock: '<ellipse cx="32" cy="57" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-e2)" d="M8 50Q5 38 14 28Q22 19 35 20Q49 21 56 33Q61 44 55 52Q48 58 31 58Q13 58 8 50Z"/>' +
      '<path fill="var(--a-e)" d="M10 47Q8 37 16 29Q23 22 35 23Q47 24 53 34Q57 43 52 49Q45 53 31 53Q15 53 10 47Z"/><path fill="var(--a-e1)" d="M18 31Q25 25 34 26Q28 30 22 36Q18 35 18 31Z"/>' +
      '<path fill="none" stroke="var(--a-e3)" stroke-width="2" d="M38 30L42 38L39 44"/>',
    coin: '<ellipse cx="32" cy="58" rx="20" ry="3" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="32" r="24" fill="var(--a-y3)"/><circle cx="31" cy="31" r="22" fill="var(--a-y2)"/>' +
      '<circle cx="31" cy="31" r="16" fill="var(--a-y)"/><path fill="var(--a-y1)" d="M21 24Q25 16 33 15Q27 20 24 27Z"/><path fill="var(--a-y3)" d="M31 21L34 28L41 28L35 33L37 40L31 36L25 40L27 33L21 28L28 28Z" opacity=".7"/>',
    key: '<ellipse cx="32" cy="56" rx="24" ry="2.5" fill="var(--a-k)" opacity=".12"/><circle cx="18" cy="32" r="13" fill="var(--a-y2)"/><circle cx="18" cy="32" r="5.5" fill="var(--a-w)"/>' +
      '<path fill="var(--a-y2)" d="M28 28H58V36H54V44H49V36H45V42H40V36H28Z"/><path fill="var(--a-y1)" d="M10 27Q13 21 19 21Q14 25 13 30Z"/><path fill="var(--a-y)" d="M30 29H57V31H30Z"/>',
    nail: '<ellipse cx="32" cy="58" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><rect x="16" y="6" width="32" height="7" rx="3" fill="var(--a-e2)"/>' +
      '<path fill="var(--a-e2)" d="M28 13H36V48L32 57L28 48Z"/><path fill="var(--a-e1)" d="M29 13H31.5V49L29 48Z"/><rect x="17" y="7" width="20" height="2.5" rx="1.2" fill="var(--a-e1)"/>',
    marble: '<ellipse cx="32" cy="57" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="34" r="20" fill="var(--a-b2)"/><circle cx="31" cy="33" r="18" fill="var(--a-b)"/>' +
      '<path fill="none" stroke="var(--a-c1)" stroke-width="4" d="M18 36Q26 24 34 32Q42 40 46 28"/><circle cx="24" cy="25" r="5" fill="var(--a-w)" opacity=".85"/>',
    cork: '<ellipse cx="32" cy="57" rx="18" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-t2)" d="M18 18Q32 12 46 18L43 52Q32 57 21 52Z"/>' +
      '<ellipse cx="32" cy="18" rx="14" ry="5" fill="var(--a-t1)"/><circle cx="27" cy="32" r="1.8" fill="var(--a-t3)"/><circle cx="37" cy="38" r="1.6" fill="var(--a-t3)"/><circle cx="30" cy="45" r="1.6" fill="var(--a-t3)"/><circle cx="29" cy="18" r="1.4" fill="var(--a-t3)"/><circle cx="36" cy="17" r="1.2" fill="var(--a-t3)"/>',
    block: '<ellipse cx="32" cy="58" rx="24" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-o2)" d="M42 22L54 14V44L42 54Z"/><path fill="var(--a-o1)" d="M10 22L22 14H54L42 22Z"/>' +
      '<path fill="var(--a-o)" d="M10 22H42V54H10Z"/><path fill="none" stroke="var(--a-o2)" stroke-width="1.6" d="M14 30Q24 28 38 31M14 40Q26 38 38 42M14 48Q22 47 30 49"/>',
    ice: '<ellipse cx="32" cy="58" rx="22" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-c)" d="M42 22L54 15V44L42 53Z"/><path fill="var(--a-w)" d="M10 22L22 15H54L42 22Z"/>' +
      '<path fill="var(--a-c1)" d="M10 22H42V53H10Z"/><path fill="var(--a-w)" d="M14 27H20V42H14Z" opacity=".8"/><path fill="var(--a-w)" d="M23 27H26V32H23Z" opacity=".7"/>',
    feather: '<path fill="var(--a-p)" d="M50 8Q60 22 46 40Q36 52 20 54Q18 40 28 26Q38 12 50 8Z"/><path fill="var(--a-p1)" d="M48 12Q54 24 43 37Q35 46 24 50Q25 39 32 29Q40 17 48 12Z"/>' +
      '<path fill="none" stroke="var(--a-p2)" stroke-width="2.4" d="M50 9Q38 30 12 60"/><path fill="none" stroke="var(--a-p2)" stroke-width="1.4" d="M42 24L48 22M36 33L44 33M30 41L38 43"/>',
    sponge: '<ellipse cx="32" cy="57" rx="26" ry="2.5" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-y2)" d="M48 22L56 17V46L48 53Z"/><path fill="var(--a-y1)" d="M8 22L16 17H56L48 22Z"/>' +
      '<rect x="8" y="22" width="40" height="31" rx="3" fill="var(--a-y)"/><circle cx="16" cy="30" r="2.6" fill="var(--a-y2)"/><circle cx="27" cy="36" r="3.2" fill="var(--a-y2)"/><circle cx="39" cy="29" r="2.4" fill="var(--a-y2)"/>' +
      '<circle cx="18" cy="45" r="2.2" fill="var(--a-y2)"/><circle cx="38" cy="45" r="2.8" fill="var(--a-y2)"/>',
    fire: '<ellipse cx="32" cy="58" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-r)" d="M32 4Q44 18 46 30Q50 22 48 16Q58 28 54 42Q50 52 32 52Q14 52 10 42Q6 30 16 20Q16 28 20 32Q20 16 32 4Z"/>' +
      '<path fill="var(--a-o)" d="M32 16Q40 26 40 36Q44 32 44 28Q50 38 46 44Q42 50 32 50Q22 50 19 44Q16 38 22 30Q23 36 26 38Q25 26 32 16Z"/><path fill="var(--a-y)" d="M32 30Q37 37 37 43Q36 48 32 48Q27 48 27 43Q27 37 32 30Z"/>' +
      '<rect x="8" y="48" width="48" height="8" rx="4" fill="var(--a-n)" transform="rotate(-10 32 52)"/><rect x="8" y="48" width="48" height="8" rx="4" fill="var(--a-n2)" transform="rotate(10 32 52)"/>',
    soup: '<ellipse cx="32" cy="58" rx="26" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-b2)" d="M6 34H58Q58 56 32 56Q6 56 6 34Z"/><path fill="var(--a-b)" d="M8 36H56Q55 52 32 53Q9 52 8 36Z"/>' +
      '<ellipse cx="32" cy="34" rx="26" ry="6" fill="var(--a-b2)"/><ellipse cx="32" cy="34" rx="23" ry="4.5" fill="var(--a-o)"/><circle cx="24" cy="34" r="2" fill="var(--a-g)"/><circle cx="38" cy="33" r="2.2" fill="var(--a-r)"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M22 26Q18 20 22 14Q26 8 22 3M32 26Q28 19 32 13Q36 7 32 2M42 26Q38 20 42 14Q46 8 42 3"/>',
    cocoa: '<ellipse cx="30" cy="58" rx="22" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="none" stroke="var(--a-r2)" stroke-width="5" d="M46 32Q58 32 56 42Q54 50 44 49"/>' +
      '<path fill="var(--a-r2)" d="M10 28H48V50Q48 56 42 56H16Q10 56 10 50Z"/><path fill="var(--a-r)" d="M12 30H46V49Q46 54 41 54H17Q12 54 12 49Z"/><ellipse cx="29" cy="28" rx="19" ry="4" fill="var(--a-n2)"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M22 22Q18 16 22 10Q26 4 22 1M34 22Q30 15 34 9Q38 4 34 1"/><circle cx="22" cy="42" r="4" fill="var(--a-w)"/>',
    kettle: '<ellipse cx="32" cy="58" rx="24" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-e2)" d="M44 36L58 24L60 27L48 44Z"/><path fill="none" stroke="var(--a-k2)" stroke-width="4" d="M20 26Q30 12 40 26"/>' +
      '<path fill="var(--a-e2)" d="M12 56Q8 40 18 30Q30 22 42 30Q52 40 48 56Z"/><path fill="var(--a-e)" d="M15 53Q12 40 20 32Q30 26 40 32Q48 40 45 53Z"/><path fill="var(--a-e1)" d="M20 36Q25 31 31 31Q24 36 22 44Z"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="2.6" d="M58 20Q54 14 58 8Q62 3 58 0"/>',
    candle: '<ellipse cx="32" cy="58" rx="16" ry="2.5" fill="var(--a-k)" opacity=".12"/><rect x="22" y="26" width="20" height="31" rx="3" fill="var(--a-m2)"/><rect x="23" y="27" width="16" height="29" rx="3" fill="var(--a-m)"/>' +
      '<path fill="var(--a-m1)" d="M25 28H29V52H25Z"/><path fill="var(--a-k2)" d="M31 19H33V27H31Z"/><path fill="var(--a-o)" d="M32 2Q41 12 38 18Q36 23 32 23Q28 23 26 18Q23 12 32 2Z"/><path fill="var(--a-y)" d="M32 10Q36 15 35 18Q34 21 32 21Q30 21 29 18Q28 15 32 10Z"/>',
    popsicle: '<ellipse cx="32" cy="60" rx="12" ry="2" fill="var(--a-k)" opacity=".12"/><rect x="28" y="40" width="8" height="20" rx="3" fill="var(--a-t)"/><path fill="var(--a-p2)" d="M18 14Q18 4 32 4Q46 4 46 14V44H18Z"/>' +
      '<path fill="var(--a-p)" d="M20 14Q20 6 32 6Q44 6 44 14V42H20Z"/><path fill="var(--a-p1)" d="M23 12H28V38H23Z"/><path fill="var(--a-w)" d="M37 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    igloo: '<ellipse cx="32" cy="57" rx="30" ry="3" fill="var(--a-k)" opacity=".12"/><path fill="var(--a-c1)" d="M3 56Q3 18 32 18Q61 18 61 56Z"/><path fill="var(--a-w)" d="M6 54Q6 21 32 21Q58 21 58 54Z"/>' +
      '<path fill="none" stroke="var(--a-c1)" stroke-width="1.6" d="M8 44H56M10 34H54M18 26H46M20 21V26M32 26V34M44 21V26M22 34V44M42 34V44M14 44V54M50 44V54"/>' +
      '<path fill="var(--a-b3)" d="M24 56V46Q24 38 32 38Q40 38 40 46V56Z"/>',
    icicle: '<path fill="var(--a-w)" d="M2 6H62V16H2Z"/><path fill="var(--a-c1)" d="M2 14H62V18H2Z"/><path fill="var(--a-c1)" d="M6 18H18L12 50Z"/><path fill="var(--a-c)" d="M20 18H30L25 60Z"/>' +
      '<path fill="var(--a-c1)" d="M32 18H44L38 44Z"/><path fill="var(--a-c)" d="M46 18H58L52 56Z"/><path fill="var(--a-w)" d="M22 20H24L24.5 40Z"/><path fill="var(--a-w)" d="M48 20H50L51 38Z"/>',
    snowball: '<ellipse cx="32" cy="58" rx="22" ry="3" fill="var(--a-k)" opacity=".12"/><circle cx="32" cy="34" r="23" fill="var(--a-c1)"/><circle cx="30" cy="32" r="21" fill="var(--a-w)"/>' +
      '<circle cx="40" cy="40" r="4" fill="var(--a-w2)"/><circle cx="24" cy="44" r="3" fill="var(--a-w2)"/><path fill="var(--a-w)" d="M50 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    heart: '<path fill="var(--a-r)" d="M32 56Q6 38 6 22Q6 10 18 10Q27 10 32 19Q37 10 46 10Q58 10 58 22Q58 38 32 56Z"/><path fill="var(--a-r1)" d="M14 20Q15 15 20 15Q16 18 16 24Z"/>',
    swing: '<path fill="none" stroke="var(--a-n2)" stroke-width="5" d="M6 62L16 4H48L58 62"/><path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M24 6V44M40 6V44"/>' +
      '<rect x="20" y="43" width="24" height="5" rx="2" fill="var(--a-r)"/>',
    slide: '<path fill="none" stroke="var(--a-e2)" stroke-width="3.6" d="M10 62V8M22 62V8M10 16H22M10 28H22M10 40H22M10 52H22"/><path fill="var(--a-y)" d="M22 8H28Q34 30 58 56V62H52Q30 38 22 14Z"/>' +
      '<rect x="8" y="4" width="22" height="6" rx="2" fill="var(--a-r)"/>',
    tower: '<rect x="18" y="44" width="28" height="16" rx="2" fill="var(--a-r)"/><rect x="22" y="30" width="20" height="14" rx="2" fill="var(--a-b)"/><rect x="20" y="16" width="24" height="14" rx="2" fill="var(--a-y)"/>' +
      '<path fill="var(--a-g)" d="M24 16L32 4L40 16Z"/><path fill="var(--a-w)" opacity=".4" d="M20 46H26V58H20ZM24 32H28V42H24ZM22 18H27V28H22Z"/>',
    fallen: '<rect x="4" y="46" width="22" height="13" rx="2" fill="var(--a-r)" transform="rotate(-12 15 52)"/><rect x="30" y="48" width="16" height="12" rx="2" fill="var(--a-b)" transform="rotate(20 38 54)"/>' +
      '<rect x="44" y="40" width="18" height="12" rx="2" fill="var(--a-y)" transform="rotate(-30 53 46)"/><path fill="var(--a-g)" d="M20 36L28 28L32 40Z"/>',
    puzzle: '<rect x="6" y="10" width="52" height="46" rx="4" fill="var(--a-n2)"/><path fill="var(--a-b)" d="M9 13H31V24Q35 22 35 28Q35 34 31 32V33H9Z"/><path fill="var(--a-g)" d="M33 13H55V33H45Q47 37 42 37Q37 37 39 33H33Z"/>' +
      '<path fill="var(--a-y)" d="M9 35H20Q18 31 23 31Q28 31 26 35H31V53H9Z"/><path fill="var(--a-r)" d="M33 35H55V53H33V46Q29 48 29 43Q29 38 33 40Z"/>',
    jack: '<rect x="12" y="38" width="40" height="22" rx="2" fill="var(--a-v)"/><path fill="var(--a-v2)" d="M12 38L4 30H44L52 38Z"/><path fill="var(--a-y)" d="M26 44H38V54H26Z"/>' +
      '<path fill="none" stroke="var(--a-e2)" stroke-width="3" d="M32 38L24 34L40 30L24 26L40 22L32 18"/><circle cx="32" cy="12" r="9" fill="var(--a-r)"/><circle cx="29" cy="10" r="1.6" fill="var(--a-k)"/><circle cx="35" cy="10" r="1.6" fill="var(--a-k)"/>' +
      '<path fill="none" stroke="var(--a-k)" stroke-width="1.6" d="M28 14Q32 18 36 14"/>',
    picture: '<path fill="var(--a-w3)" d="M6 8H58V58H6Z"/><path fill="var(--a-w)" d="M8 10H56V56H8Z"/><circle cx="20" cy="22" r="7" fill="var(--a-y)"/><path fill="var(--a-g)" d="M8 46Q20 36 32 44Q44 34 56 42V56H8Z"/>' +
      '<path fill="var(--a-r)" d="M34 24H46V36H34Z"/><path fill="var(--a-n)" d="M32 25L40 17L48 25Z"/>',
    scrib: '<path fill="none" stroke="var(--a-k2)" stroke-width="3" d="M12 20Q24 10 20 26Q16 40 30 22Q44 6 38 32Q34 50 50 28Q58 18 48 46"/>',
    mud: '<path fill="var(--a-n2)" d="M10 30Q6 22 14 20Q18 12 26 18Q34 14 34 24Q42 28 34 34Q30 42 20 38Q10 40 10 30Z"/><circle cx="44" cy="16" r="4" fill="var(--a-n2)"/><circle cx="48" cy="40" r="5" fill="var(--a-n2)"/><circle cx="6" cy="48" r="3" fill="var(--a-n2)"/>',
    wheel: '<circle cx="32" cy="32" r="14" fill="var(--a-k2)"/><circle cx="32" cy="32" r="6" fill="var(--a-e1)"/>',
    rain: '<path fill="var(--a-b1)" d="M10 10q-3 6 0 8q3-2 0-8ZM30 4q-3 6 0 8q3-2 0-8ZM50 12q-3 6 0 8q3-2 0-8ZM20 30q-3 6 0 8q3-2 0-8ZM42 34q-3 6 0 8q3-2 0-8ZM8 48q-3 6 0 8q3-2 0-8ZM56 46q-3 6 0 8q3-2 0-8ZM32 52q-3 6 0 8q3-2 0-8Z"/>',
    cloud: '<path fill="var(--a-e)" d="M12 46Q2 46 4 36Q6 28 14 28Q14 16 26 14Q36 12 40 22Q46 16 54 22Q62 28 58 38Q60 46 50 46Z"/><path fill="var(--a-e1)" d="M14 40Q8 38 10 34Q12 31 17 32Q17 22 26 20Q33 19 36 26Q31 24 25 27Q21 30 21 38Z"/>',
    zz: '<path fill="none" stroke="var(--a-o)" stroke-width="3" d="M8 10L18 18M4 28H16M8 46L18 38"/>',
    snowy: '<path fill="var(--a-w)" d="M10 10l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM40 6l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM56 30l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM24 32l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM8 50l2 4 4 1-4 1-2 4-2-4-4-1 4-1ZM44 48l2 4 4 1-4 1-2 4-2-4-4-1 4-1Z"/>',
    confetti: '<path fill="var(--a-r)" d="M6 8h6v4H6Z"/><path fill="var(--a-y)" d="M30 4h4v6h-4Z"/><path fill="var(--a-b)" d="M50 10h6v4h-6Z"/><path fill="var(--a-g)" d="M18 26h4v6h-4Z"/><path fill="var(--a-v)" d="M42 28h6v4h-6Z"/><path fill="var(--a-p)" d="M8 44h4v6H8Z"/><path fill="var(--a-o)" d="M54 46h4v6h-4Z"/>',
    sparkle: '<path fill="var(--a-y)" d="M32 4C34 24 40 30 60 32C40 34 34 40 32 60C30 40 24 34 4 32C24 30 30 24 32 4Z"/>',
  },
  // ---- the feelings: two faces that cannot both fit (x: the feelings a distractor may be) ----
  FEEL: ['happy', 'sad', 'mad', 'scared', 'surprised', 'proud'],
  NOT: { happy: ['sad', 'mad', 'scared'], sad: ['happy', 'proud'], mad: ['happy', 'proud'], scared: ['happy', 'proud'], surprised: ['sad', 'mad'], proud: ['sad', 'scared', 'mad'] },
};
/* Feelings items: [id, feeling, background, props [[art, x, y, size, rot, cls]], friend mood or '' (no friend), pet x].
   The scene is 240 x 150 (ground at 134). Props are ART names or PKN.A names. */
const PKX_FEEL = [
  ['gift', 'happy', 'in', [['gift', 160, 108, 50], ['confetti', 160, 60, 50]], ''],
  ['party', 'happy', 'in', [['cake', 160, 112, 44], ['balloon', 200, 50, 40], ['balloon', 132, 44, 34]], ''],
  ['ball', 'happy', 'out', [['ball', 120, 70, 26], ['sun', 30, 26, 34]], 'happy'],
  ['kite', 'happy', 'out', [['kite', 170, 36, 48], ['sun', 30, 26, 34]], ''],
  ['puppy', 'happy', 'out', [['dog', 165, 110, 50], ['heart', 140, 60, 20]], ''],
  ['icefall', 'sad', 'out', [['icecream', 160, 122, 40, 160], ['sun', 30, 26, 30]], ''],
  ['balloon', 'sad', 'out', [['balloon', 190, 24, 30, 12]], ''],
  ['rain', 'sad', 'out', [['cloud', 150, 26, 54], ['rain', 150, 70, 54], ['ball', 190, 124, 22]], ''],
  ['bye', 'sad', 'out', [['bus', 200, 112, 46]], 'idle'],
  ['broke', 'sad', 'in', [['car', 160, 116, 46, 12], ['wheel', 200, 124, 18]], ''],
  ['knock', 'mad', 'in', [['fallen', 130, 112, 48]], 'idle'],
  ['grab', 'mad', 'out', [['ball', 196, 82, 24], ['zz', 158, 80, 26]], 'idle'],
  ['scribble', 'mad', 'in', [['picture', 128, 98, 44], ['scrib', 128, 98, 40], ['crayon', 152, 124, 22, 30]], 'idle'],
  ['mud', 'mad', 'out', [['mud', 74, 92, 26], ['mud', 128, 124, 30]], 'idle'],
  ['storm', 'scared', 'out', [['storm', 160, 40, 64]], ''],
  ['dog', 'scared', 'out', [['dog', 172, 98, 76], ['zz', 128, 80, 26]], ''],
  ['dark', 'scared', 'dark', [], ''],
  ['slide', 'scared', 'out', [['slide', 120, 84, 100]], '', 112],
  ['surprise', 'surprised', 'in', [['balloon', 210, 44, 34], ['confetti', 150, 48, 60], ['balloon', 128, 40, 30]], 'happy'],
  ['spring', 'surprised', 'in', [['jack', 160, 104, 56]], ''],
  ['frog', 'surprised', 'out', [['frog', 140, 86, 40, -15]], ''],
  ['snow', 'surprised', 'snow', [['snowy', 120, 40, 120], ['snowman', 180, 104, 54]], ''],
  ['tower', 'proud', 'in', [['tower', 160, 74, 60], ['tower', 160, 108, 52], ['sparkle', 120, 40, 20]], ''],
  ['puzzle', 'proud', 'in', [['puzzle', 162, 106, 52], ['sparkle', 126, 54, 18]], ''],
  ['bike', 'proud', 'out', [['bike', 160, 108, 56], ['sparkle', 120, 40, 18]], ''],
];
/* The kind or fair thing: [id, act, background, the thing(s) of the problem, the friend's mood in the problem scene]. */
const PKX_KIND = [
  ['crayon', 'share', 'in', 'crayon'], ['cookie', 'share', 'in', 'cookie'], ['grapes', 'share', 'out', 'grapes'],
  ['swing', 'turns', 'out', 'swing'], ['bike2', 'turns', 'out', 'bike'], ['kite2', 'turns', 'out', 'kite'],
  ['bump', 'sorry', 'in', 'fallen'], ['spill', 'sorry', 'in', 'milk'], ['oops', 'sorry', 'out', 'zz'],
  ['books', 'help', 'in', 'books'], ['fell', 'help', 'out', 'zz'], ['box', 'help', 'out', 'box'],
];
// Science items. Sink or float: [thing, sinks?]; hot or cold: [thing, hot?]; alive: living things and things that are not;
// heavier: [heavy thing, light thing]
const PKX_SINK = [['rock', 1], ['coin', 1], ['key', 1], ['nail', 1], ['marble', 1], ['egg', 1], ['shell', 1], ['bell', 1], ['spoon', 1],
  ['duck', 0], ['leaf', 0], ['apple', 0], ['ball', 0], ['pumpkin', 0], ['pencil', 0], ['banana', 0], ['cork', 0], ['block', 0], ['ice', 0],
  ['feather', 0], ['sponge', 0]];
const PKX_HOT = [['sun', 1], ['fire', 1], ['soup', 1], ['cocoa', 1], ['kettle', 1], ['torch', 1], ['volcano', 1], ['candle', 1],
  ['snowman', 0], ['snowflake', 0], ['icecream', 0], ['ice', 0], ['popsicle', 0], ['igloo', 0], ['icicle', 0], ['snowball', 0]];
const PKX_LIVE = ['dog', 'cat', 'bird', 'fish', 'frog', 'bee', 'butterfly', 'cow', 'horse', 'rabbit', 'ladybug', 'turtle', 'tree', 'flower',
  'sunflower', 'sheep', 'elephant', 'owl', 'chick', 'duck', 'penguin', 'whale', 'mouse'];
const PKX_THING = ['rock', 'chair', 'ball', 'car', 'cup', 'book', 'shoes', 'spoon', 'clock', 'kite', 'truck', 'bike', 'lamp', 'balloon',
  'umbrella', 'sock', 'hat', 'bus', 'bell', 'block', 'coin'];
const PKX_HEAVY = [['elephant', 'mouse'], ['rock', 'feather'], ['truck', 'bike'], ['whale', 'fish'], ['horse', 'cat'], ['pumpkin', 'strawberry'],
  ['table', 'pencil'], ['car', 'ball'], ['bus', 'balloon'], ['cow', 'chick'], ['giraffe', 'bee'], ['sofa', 'sock'], ['bed', 'hat'],
  ['train', 'kite'], ['lion', 'butterfly'], ['books', 'leaf'], ['bell', 'feather'], ['chair', 'paper'], ['horse', 'rabbit'],
  ['bike', 'apple'], ['elephant', 'dog'], ['dinosaur', 'ladybug'], ['pumpkin', 'grapes']];

// ---- drawing helpers ----
const pkxArt = n => PKN.A[n] || (typeof ART != 'undefined' && ART[n]) || '';
// a thing centred at (x, y), size s (of 64), turned r degrees; cls on an outer group (CSS may move it: no transform attribute there)
function pkxP(n, x, y, s, r, cls) {
  const k = s / 64, g = `<g transform="translate(${+(x - s / 2).toFixed(1)} ${+(y - s / 2).toFixed(1)}) scale(${+k.toFixed(3)})${r ? ` rotate(${r} 32 32)` : ''}">${pkxArt(n)}</g>`;
  return cls ? `<g class="${cls}">${g}</g>` : g;
}
// the moods the pet rig lacks (face frame of PET_FACE, 17-pets-svg.js: eyes at x -16 / 16, y -4; mouth near y 18)
function pkxMoods() {
  if (typeof PET_FACE == 'undefined' || PET_FACE.mad) return;
  const tear = '<path d="M-22 8q-3.4 6.5 0 8.5q3.4-2 0-8.5Z" fill="var(--pc-d)"/>', drop = '<path d="M34-30Q29-21 30.5-18Q33-14.5 36-17.5Q38-21 34-30Z" fill="var(--pc-d)"/>';
  Object.assign(PET_FACE, {
    sad: [petEyes(0, 3, 7, 8.5) + petLn('M-25-11L-11-17M25-11L11-17', 2.8) + tear, petLn('M-8 23Q0 15 8 23', 3)],
    mad: [petEyes(0, 1, 7.5, 7) + petLn('M-26-18L-9-10M26-18L9-10', 3.6), petLn('M-9 21Q0 16 9 21', 3.4)],
    scared: [petEyes(0, -2, 8.5, 11) + petLn('M-25-19L-11-24M25-19L11-24', 2.6) + drop, petLn('M-10 21q2.5-3 5 0t5 0t5 0t5 0', 2.6)],
    surprised: [petEyes(0, -3, 9.5, 12) + petLn('M-24-21Q-16-28-8-21M8-21Q16-28 24-21', 2.6), '<ellipse cy="20" rx="5.5" ry="7" fill="var(--pc-e)"/>'],
    proud: [petLn('M-23-2Q-16-10-9-2M9-2Q16-10 23-2', 3.6) + petLn('M-24-14L-10-16M24-14L10-16', 2.4), petLn('M-11 14Q0 25 11 14', 3.4)],
  });
  const B = typeof PET_RIG != 'undefined' && PET_RIG.bird && PET_RIG.bird.face;
  if (B && typeof birdBeak == 'function') for (const [m, o] of [['sad', 0], ['mad', 0], ['scared', 3], ['surprised', 8], ['proud', 0]]) B[m] = [PET_FACE[m][0], birdBeak(o)];
}
const PKX_KINDS = ['dragon', 'dino', 'bird', 'ocean'];
const pkxPet = () => (typeof S != 'undefined' && S && PKX_KINDS.includes(S.pet) ? S.pet : 'dragon');
const pkxFriend = () => PKX_KINDS[(PKX_KINDS.indexOf(pkxPet()) + 1) % 4];
const pkxStage = k => (k == pkxPet() && typeof S != 'undefined' && S && typeof stage == 'function' ? stage(S.stars) : 2);
// a pet drawn as a group: feet at (x, ground), s of its 200 box; the little one (age 0) whatever the grade
function pkxPetG(kind, mood, x, gy, s, cls) {
  pkxMoods();
  const m = petSVG(kind, pkxStage(kind), mood, {age: 0}).match(/^<svg class="([^"]*)"[^>]*>([\s\S]*)<\/svg>$/);
  if (!m) return '';
  const g = `<g class="${m[1]}" transform="translate(${+(x - 100 * s).toFixed(1)} ${+(gy - 184 * s).toFixed(1)}) scale(${s})">${m[2]}</g>`;
  return cls ? `<g class="${cls}">${g}</g>` : g;
}
// the pet's head with a mood, as a choice picture (the face frame of the stage, zoomed)
function pkxFace(mood) {
  pkxMoods();
  const k = pkxPet(), st = pkxStage(k), P = PET_RIG[k].stages[petStageName(st)], h = P.head, s = h[2];
  const m = petSVG(k, st, mood, {age: 0}).match(/^<svg class="([^"]*)"[^>]*>([\s\S]*)<\/svg>$/);
  const vb = [h[0] - 52 * s, h[1] - 50 * s, 104 * s, 100 * s].map(v => +v.toFixed(1)).join(' ');
  return `<svg class="pkx-pic pkx-face" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="${m[1]}">${m[2]}</g>` +
    (mood == 'proud' ? `<g transform="translate(${+(h[0] + 30 * s).toFixed(1)} ${+(h[1] - 46 * s).toFixed(1)}) scale(${+(s * .4).toFixed(3)})">${PKN.A.sparkle}</g>` : '') + '</svg>';
}
const PKX_BG = {
  out: '<rect width="240" height="150" fill="var(--a-b1)"/><rect y="118" width="240" height="32" fill="var(--a-g1)"/><path fill="var(--a-g)" d="M0 118Q60 110 120 118T240 118V124H0Z"/>',
  in: '<rect width="240" height="150" fill="var(--a-m1)"/><rect y="124" width="240" height="26" fill="var(--a-t1)"/><rect y="122" width="240" height="4" fill="var(--a-t2)"/>' +
    '<rect x="16" y="18" width="44" height="36" rx="3" fill="var(--a-b1)" stroke="var(--a-w)" stroke-width="4"/>',
  dark: '<rect width="240" height="150" fill="var(--a-k)"/><rect y="124" width="240" height="26" fill="var(--a-k2)"/><circle cx="60" cy="30" r="2" fill="var(--a-y1)"/><circle cx="190" cy="22" r="2" fill="var(--a-y1)"/><circle cx="150" cy="44" r="1.6" fill="var(--a-y1)"/>',
  snow: '<rect width="240" height="150" fill="var(--a-b1)"/><path fill="var(--a-w)" d="M0 114Q60 104 120 114T240 112V150H0Z"/>',
  lab: '<rect width="240" height="150" fill="var(--a-m1)"/><rect y="128" width="240" height="22" fill="var(--a-t1)"/>',
};
// the scene: an svg that names what it shows (screen readers), with the pieces; class go (39z-pkx.css) shows the result
const pkxScene = (bg, body, label, cls = '') => `<svg class="art pkx-sc${cls ? ' ' + cls : ''}" viewBox="0 0 240 150" role="img" aria-label="${esc(label)}">${PKX_BG[bg] || ''}${body}</svg>`;
// a small picture of 160 x 110 (a choice)
const pkxMini = (bg, body, vb) => `<svg class="art pkx-pic${vb ? '' : ' pkx-mini'}" viewBox="${vb || '0 0 160 110'}" aria-hidden="true" focusable="false">${bg}${body}</svg>`;
const pkxHint = (pic, line) => PK.hint(`<div class="pkhint pkx-hint">${pic}${pkTxt(esc(line))}</div>`, line);
const pkxPic = n => `<svg class="art pkx-pic" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${pkxArt(n)}</svg>`;
const pkxOne = (o) => pkQ(Object.assign({kind: 'choice', cls: 'pics pkx-ch', pkxa: 1, aw: 700}, o));

// ---- Feelings ----
function pkxFeelQ() {
  const N = petN(), it = pick(PKX_FEEL), [id, f, bg, props, fr, px] = it, other = pick(PKN.NOT[f]);
  const x = px || 70, pet = pkxPet(), sit = PKXW.sit[id](N);
  let body = props.map(p => pkxP(p[0], p[1], p[2], p[3], p[4])).join('');
  if (fr) body += id == 'bye' ? pkxPetG(pkxFriend(), fr, 150, 132, .22) : pkxPetG(pkxFriend(), fr, 196, 134, .36);
  const s = id == 'slide' ? .26 : .45, gy = id == 'slide' ? 44 : 134;
  body += pkxPetG(pet, 'idle', x, gy, s, 'pkx-a') + pkxPetG(pet, f, x, gy, s, 'pkx-b');
  if (id == 'dark') body = `<g opacity=".55">${body}</g>`;
  const ch = shuffle([f, other]), after = PKXW.feels(N, PKXW.fn[f]);
  return pkxOne({
    ans: f, choices: ch.map(v => ({v, l: pkxFace(v), h: true, al: PKXW.fn[v]})),
    html: pkxScene(bg, body, sit, 'pkx-feel') + pkTxt(esc(PKXW.ask(N))), say: sit + ' ' + PKXW.ask(N), after,
    hint: pkxHint(pkxFace(f), after), label: 'feel ' + id, pkxi: id,
  });
}
// the two small pictures of a kind item: the kind thing (both happy, a heart) and the other (the friend sad, the pet away or keeping it)
function pkxActPics(act, th) {
  const P = pkxPet(), Fk = pkxFriend(), bg = '<rect width="160" height="110" fill="var(--a-m1)"/><rect y="92" width="160" height="18" fill="var(--a-g1)"/>';
  const me = (m, x, s = .4) => pkxPetG(P, m, x, 104, s), fr = (m, x, s = .4) => pkxPetG(Fk, m, x, 104, s), heart = pkxP('heart', 80, 16, 26);
  let good, bad;
  if (act == 'share') {
    good = me('happy', 38) + fr('happy', 122) + pkxP(th, 64, 70, 22) + pkxP(th, 96, 70, 22) + heart;
    bad = me('idle', 38) + fr('sad', 128) + pkxP(th, 64, 62, 22) + pkxP(th, 64, 80, 22, 20) + pkxP(th, 80, 74, 20, -20);
  } else if (act == 'turns') {
    good = me('happy', 36) + pkxP(th, 110, 62, 64) + fr('happy', 110, .3) + heart;
    bad = pkxP(th, 50, 62, 64) + me('idle', 50, .3) + fr('sad', 128);
  } else if (act == 'sorry') {
    good = me('sad', 52) + fr('happy', 108) + heart;
    bad = me('idle', 146, .28) + fr('sad', 64) + pkxP('zz', 128, 70, 20);
  } else {
    good = me('happy', 48) + fr('happy', 112) + (th == 'zz' ? '' : pkxP(th, 80, 76, 26)) + heart;
    bad = me('idle', 146, .28) + fr('sad', 64) + (th == 'zz' ? '' : pkxP(th, 98, 86, 24, 14)) + pkxP('zz', 128, 70, 20);
  }
  return [pkxMini(bg, good), pkxMini(bg, bad)];
}
function pkxKindQ() {
  const N = petN(), [id, act, bg, th] = pick(PKX_KIND), P = pkxPet(), Fk = pkxFriend(), sit = PKXW.kind[id](N), ask = PKXW.doAsk(N);
  let body = '';
  if (act == 'share') body = pkxP(th, 96, 104, 26) + pkxP(th, 110, 112, 26, 20) + pkxP(th, 100, 120, 24, -15);
  else if (act == 'turns') body = pkxP(th, 140, 86, 82);
  else if (th != 'zz') body = pkxP(th, 140, 112, 40, id == 'spill' ? 70 : 0);
  else body = pkxP('zz', 162, 112, 24);
  if (id == 'spill') body += '<ellipse cx="150" cy="130" rx="22" ry="5" fill="var(--a-w)"/>';
  const fy = id == 'fell' ? 140 : 134;
  body += pkxPetG(P, 'idle', 56, 134, .42) + pkxPetG(Fk, 'sad', 196, fy, .36, 'pkx-a') + pkxPetG(Fk, 'happy', 196, fy, .36, 'pkx-b') + pkxP('heart', 196, 30, 24, 0, 'pkx-h');
  const [good, bad] = pkxActPics(act, th), nm = PKXW.actName[act], after = PKXW.act[act];
  const ch = shuffle([{v: 'kind', l: good, h: true, al: nm[0]}, {v: 'not', l: bad, h: true, al: nm[1]}]);
  return pkxOne({
    ans: 'kind', choices: ch, html: pkxScene(bg, body, sit, 'pkx-feel') + pkTxt(esc(ask)), say: sit + ' ' + ask, after,
    hint: pkxHint(good, after), label: 'kind ' + id, pkxi: id,
  });
}

// ---- Little Scientist ----
const pkxTh = n => PKXW.thing[n];
// sink or float: the thing over a tank of water; go: it drops to the top of the water or to the bottom
const pkxTank = (body, w) => `<rect x="${w ? 30 : 10}" y="${w ? 56 : 30}" width="${w ? 180 : 80}" height="${w ? 80 : 62}" rx="6" fill="var(--a-w)" opacity=".5"/>` +
  `<rect x="${w ? 32 : 12}" y="${w ? 74 : 44}" width="${w ? 176 : 76}" height="${w ? 60 : 46}" rx="4" fill="var(--a-c1)" opacity=".9"/>${body}` +
  `<rect x="${w ? 32 : 12}" y="${w ? 74 : 44}" width="${w ? 176 : 76}" height="${w ? 60 : 46}" rx="4" fill="var(--a-c)" opacity=".25"/>` +
  `<rect x="${w ? 30 : 10}" y="${w ? 56 : 30}" width="${w ? 180 : 80}" height="${w ? 80 : 62}" rx="6" fill="none" stroke="var(--a-c2)" stroke-width="3"/>`;
function pkxSinkQ() {
  const [n, sk] = pick(PKX_SINK), x = pkxTh(n), sz = 48, dy = sk ? 82 : (n == 'feather' || n == 'leaf' ? 42 : 46);
  const body = `<g class="pkx-ob" style="--dy:${dy}px">${pkxP(n, 120, 22, sz)}</g>` + `<ellipse class="pkx-h" cx="120" cy="75" rx="34" ry="4" fill="none" stroke="var(--a-w)" stroke-width="2.4"/>`;
  const pic = d => pkxMini('', pkxTank(pkxP(n, 50, d ? 74 : 42, 34), 0), '6 6 88 88');
  const ch = shuffle([{v: 'sink', l: pic(1), h: true, al: PKXW.sinkName.sink}, {v: 'float', l: pic(0), h: true, al: PKXW.sinkName.float}]);
  const after = sk ? PKXW.sinks(x) : PKXW.floats(x), ask = PKXW.sinkAsk(x);
  return pkxOne({ans: sk ? 'sink' : 'float', choices: ch, html: pkxScene('lab', pkxTank(body, 1), ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pic(sk), after), label: 'sink ' + n, pkxi: n});
}
// hot or cold: the thing and a thermometer; go: the red line goes up (hot, steam) or down (cold, frost)
const pkxTherm = (x, y, h, lv, cls, st) => `<rect x="${x - 7}" y="${y}" width="14" height="${h}" rx="7" fill="var(--a-w)" stroke="var(--a-e2)" stroke-width="2.4"/>` +
  `<circle cx="${x}" cy="${y + h + 4}" r="11" fill="var(--a-r)" stroke="var(--a-e2)" stroke-width="2.4"/>` +
  `<g${cls ? ` class="${cls}" style="${st}"` : ''}><rect x="${x - 3.5}" y="${y + h - lv}" width="7" height="${lv + 6}" rx="3.5" fill="var(--a-r)"/></g>`;
const pkxHC = hot => pkxMini('', hot
  ? pkxTherm(118, 10, 76, 70) + pkxP('fire', 56, 58, 70)
  : pkxTherm(118, 10, 76, 12) + pkxP('snowflake', 56, 58, 70), '16 4 120 100');
function pkxHotQ() {
  const [n, hot] = pick(PKX_HOT), x = pkxTh(n);
  const steam = hot ? '<path class="pkx-st" fill="none" stroke="var(--a-e1)" stroke-width="3" d="M70 42Q64 32 70 22Q76 12 70 4M96 40Q90 30 96 20Q102 10 96 2"/>'
    : pkxP('snowy', 84, 70, 90, 0, 'pkx-st');
  const body = pkxP(n, 84, 82, 84) + steam + pkxTherm(176, 24, 90, 34, 'pkx-th', `--th:${hot ? 2.4 : .3}`);
  const ask = PKXW.hotAsk(x), after = hot ? PKXW.isHot(x) : PKXW.isCold(x);
  const ch = shuffle([{v: 'hot', l: pkxHC(1), h: true, al: PKXW.hotName.hot}, {v: 'cold', l: pkxHC(0), h: true, al: PKXW.hotName.cold}]);
  return pkxOne({ans: hot ? 'hot' : 'cold', choices: ch, html: pkxScene('lab', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxHC(hot), after), label: 'hot ' + n, pkxi: n});
}
// which one is alive: a living thing and a thing that is not; go: the living one grows and a heart shows
function pkxAliveQ() {
  const a = pick(PKX_LIVE), b = pick(PKX_THING.filter(t => t != a)), L = coin(), xa = L ? 66 : 174, xb = L ? 174 : 66;
  const body = `<g class="pkx-gr">${pkxP(a, xa, 86, 82)}</g><g class="pkx-dim">${pkxP(b, xb, 86, 82)}</g>` + pkxP('heart', xa, 26, 26, 0, 'pkx-h');
  const ask = PKXW.aliveAsk, after = PKXW.alive(pkxTh(a));
  const ch = shuffle([{v: a, l: pkxPic(a), h: true, al: pkxTh(a)}, {v: b, l: pkxPic(b), h: true, al: pkxTh(b)}]);
  return pkxOne({ans: a, choices: ch, html: pkxScene('out', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxPic(a), after), label: 'alive ' + a + ' ' + b, pkxi: a});
}
// heavier or lighter: a balance with one thing on each pan; go: the heavy side goes down
function pkxHeavyQ() {
  const [h, l] = pick(PKX_HEAVY), hv = coin(), L = coin(), lt = L ? h : l, rt = L ? l : h, down = L ? 1 : -1;
  // POLISH (owner decision 2026-12-08: PREK-NEW balance): a pan hangs from its point on the beam and goes where that point goes when the
  // beam turns about (120, 52) (it moved straight down 16 px, so its strings left the beam a little); the beam turns by a, in degrees
  const a = down * -12, pan = (n, x, c) => `<g class="${c}" style="--dx:${((x - 120) * (Math.cos(a * Math.PI / 180) - 1)).toFixed(2)}px;--d:${((x - 120) * Math.sin(a * Math.PI / 180)).toFixed(2)}px"><path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M${x} 52L${x - 30} 96M${x} 52L${x + 30} 96"/>` +
    `<path fill="var(--a-e)" d="M${x - 36} 96H${x + 36}Q${x + 30} 108 ${x} 108Q${x - 30} 108 ${x - 36} 96Z"/>${pkxP(n, x, 72, 48)}</g>`;
  const body = '<path fill="var(--a-n2)" d="M112 134L120 60L128 134Z"/><rect x="88" y="130" width="64" height="8" rx="4" fill="var(--a-n)"/>' +
    `<g class="pkx-bm" style="--rot:${a}deg"><rect x="44" y="48" width="152" height="8" rx="4" fill="var(--a-n)"/></g><circle cx="120" cy="52" r="6" fill="var(--a-y2)"/>` +
    pan(lt, 50, 'pkx-pl') + pan(rt, 190, 'pkx-pr');
  const want = hv ? h : l, ask = hv ? PKXW.heavyAsk : PKXW.lightAsk, after = hv ? PKXW.heavier(pkxTh(h)) : PKXW.lighter(pkxTh(l));
  const ch = shuffle([{v: h, l: pkxPic(h), h: true, al: pkxTh(h)}, {v: l, l: pkxPic(l), h: true, al: pkxTh(l)}]);
  return pkxOne({ans: want, choices: ch, html: pkxScene('lab', body, ask, 'pkx-sci') + pkTxt(esc(ask)), say: ask, after,
    hint: pkxHint(pkxPic(want), after), label: (hv ? 'heavy ' : 'light ') + h + ' ' + l, pkxi: h + ' ' + l});
}
// the generator of both stops (SK.feel.gen and SK.lsci.gen, 42-paths.js): feelings two in three, the kind thing one in three;
// the four science kinds alike
function pkxQ(k, lv) {
  if (k == 'feel') return rnd() < 2 / 3 ? pkxFeelQ() : pkxKindQ();
  return [pkxSinkQ, pkxHotQ, pkxAliveQ, pkxHeavyQ][Math.floor(rnd() * 4)]();
}
// ---- the hook: a tap on a choice of these stops shows the result (the scene's class go), right or wrong. A click listener in the
// capture phase (it runs before the choice's own handler, while the round is still open), so check() itself stays as it is ----
if (typeof document != 'undefined' && document.addEventListener && !PKN.on) {
  PKN.on = 1;
  document.addEventListener('click', e => {
    const b = e.target && e.target.closest && e.target.closest('.choices.pkx-ch .ch'), q = typeof G != 'undefined' && G && G.q;
    if (b && q && q.pkxa && !G.lock) { const s = document.querySelector('#prompt .pkx-sc'); if (s) s.classList.add('go'); }
  }, true);
}
