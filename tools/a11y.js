// Accessibility scan (P6-01, DESIGN_SYSTEM.md section 10). Opens the built app like smoke.js (tools/lib/browser.js) and checks the
// named screens below at 380x780 and 1024x600. Usage:
//   node tools/a11y.js                     every screen, both sizes (a screen with its own sizes: those); exit 1 on any failure
//   node tools/a11y.js home map --size=380x780 --v    some screens, one size, -v prints what was measured
//   A11Y_SHOTS=dir node tools/a11y.js ...  also writes a 2x screenshot of each screen and of each focus-ring stop it checks
//
// Checks, per screen and size (the rule name is the first word of each failure line):
//   target   every tappable thing is at least 48 x 48 CSS px; a game's main controls (SCREENS[].main) at least 64.
//            Tappable = a button, link, input, select, summary, an element with a role a person presses, a tabindex, a click /
//            pointer / touch listener (counted by wrapping addEventListener), an on* handler, or cursor:pointer that is not
//            inherited. Allowed smaller only where DESIGN_SYSTEM 10 / BRAIN_TEASERS 8 allow it (ALLOW below: 9x9 puzzle grids).
//   keys     every tappable thing can be reached with the keyboard (a native control or tabindex 0 with a role), except a play
//            surface (a canvas or an area over a third of the screen, played by touch).
//   name     every button, link and control has an accessible name with a letter or digit (aria-label, aria-labelledby, label,
//            alt, svg <title>, or visible text); an icon-only or emoji-only button needs aria-label.
//   text     visible text (letters or digits; html and svg text, measured at its drawn size) is at least 16 px on child screens,
//            14 px on Grown-ups screens (SCREENS[].adult).
//   focus    Tab walks every focusable control in order; each one shows a ring (outline at least 2 px, not transparent) and
//            the ring is not cut off by a scrolling or clipping parent.
//   image    every <img> has alt; every outer <svg> and <canvas> is aria-hidden or role="img" with a name; [role=img] has a name.
//   landmark exactly one main landmark; exactly one h1; heading levels never skip a level going down.
//   signal   (screens with an act) after a wrong and a right answer, each marked element (.right, .wrong) carries a shape, icon
//            or text as well as its colour, and a toast or line says it in words.
//   sound    every sound (SFX.*, tone, noise, playClip) comes with a change on screen within 600 ms; every spoken line (say) is
//            on screen as text, or the screen has a visible "hear it again" button (listening tasks).
//   motion   with prefers-reduced-motion and, separately, with Calm mode on (S.calm): no CSS or Web animation longer than
//            MOTION_MS or repeating, and no particle (.burst, .rw-burst, .fly, .pc-fx) visible. Canvases are games and are not checked.
//   sheet    (screens with a sheet) the sheet takes focus when it opens, Tab stays inside it and reaches every control in it,
//            and the keyboard can close it (Escape, or Enter on its first button), after which focus is back on the page.
//   contrast tools/contrast.js passes (every token pair, including each colour/background pair the CSS sets together).
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { launch, openApp, cpKeys } = require('./lib/browser');

const SIZES = [[380, 780], [1024, 600]];
const MOTION_MS = 100; // an animation may run at most this long with reduced motion or Calm mode (the CSS sets .01 ms)
const VERBOSE = process.argv.includes('--v');
const SHOTS = process.env.A11Y_SHOTS ? path.resolve(process.env.A11Y_SHOTS) : null;

// Smaller targets allowed (selector, minimum, why). Only dense puzzle grids, as DESIGN_SYSTEM 10 and BRAIN_TEASERS 8 allow.
const ALLOW = [
  ['.sd-board .sd-c', 36, 'Sudoku 9x9 grid square on a phone (DESIGN_SYSTEM 10: 36 px inside 9x9 puzzle grids)'],
];

// ---- the screens -------------------------------------------------------------------------------------------------------
// fixture: save to start from (default midway). run: shows the screen. adult: Grown-ups text size (14 px). main: the game's
// main controls (64 px). act: wrong then right answer (signal and sound checks). sheet: opens a sheet (keyboard trap check);
// it returns {close: 'escape' | 'enter'}.
const wait = ms => new Promise(r => setTimeout(r, ms));
const ev = (fn, arg) => async p => { await p.evaluate(fn, arg); await p.waitForTimeout(500); };

// a question of the real round engine, answered wrong then right by taps (choice, number keys or picture taps)
async function answerAct(p) {
  const q = await p.evaluate(() => ({ kind: G.q.kind, ans: String(G.q.ans), vals: G.q.choices ? G.q.choices.map(c => String(c.v)) : null }));
  if (['sort', 'mark', 'line', 'make'].includes(q.kind)) return k2Act(p);
  const wrongSel = await p.evaluate(() => {
    const q = G.q;
    if (q.choices) {
      const i = q.choices.findIndex(c => String(c.v) !== String(q.ans));
      return [`.ch[data-i="${i}"]`];
    }
    if (q.kind === 'tap') return [[...document.querySelectorAll('#prompt [data-v]')].map(e => `#prompt [data-v="${e.dataset.v}"]`).find(x => !x.includes(`"${q.ans}"`))]; // KINDS2-D
    if (q.kind === 'num') {
      const w = String(Math.abs(parseInt(q.ans, 10) || 0) + 1);
      return [...w].map(d => `.k[data-k="${d}"]`).concat('.k[data-k="go"]');
    }
    return null;
  });
  if (!wrongSel) throw new Error('act: question kind ' + q.kind + ' has no wrong tap here');
  await p.evaluate(() => { window.__a11y.mark('wrong'); });
  for (const s of wrongSel) await p.click(s);
  await p.waitForTimeout(250);
  const wrong = await p.evaluate(() => window.__a11y.signal('wrong'));
  await p.waitForTimeout(900);
  await p.evaluate(() => { window.__a11y.mark('right'); });
  if (q.kind === 'num') {
    await p.evaluate(() => { const d = document.querySelector('.k[data-k="del"]'); for (let i = 0; i < 6 && d; i++) d.click(); });
    for (const d of await cpKeys(p, q.ans)) await p.click(`.k[data-k="${/\d|\./.test(d) ? d : d === '-' ? 'neg' : 'go'}"]`);
    await p.click('.k[data-k="go"]');
  } else if (q.kind === 'tap') {
    await p.click(`#prompt [data-v="${q.ans}"]`);
  } else {
    await p.click(`.ch[data-i="${q.vals.indexOf(q.ans)}"]`);
  }
  await p.waitForTimeout(250);
  const right = await p.evaluate(() => window.__a11y.signal('right'));
  await p.waitForTimeout(900);
  return [wrong, right];
}
const qScreen = fn => ({ run: ev(fn), act: answerAct });
// CHECK-IN: a check-in question (add 1) answered wrong: the answer shows and the round moves on (one try, no hint); the next one right.
// A check-in mixes the stop's kinds (CHK.qs, pickQ), and TAP-10 turns some add 1 questions into make questions (a frame to fill): a
// typed question is answered on the number keys, a KINDS2 one (make, line, sort, mark) by its own controls (k2Wrong, k2Right)
const K2KINDS = ['sort', 'mark', 'line', 'make'];
async function chkAct(p) {
  const key = d => p.click(`.k[data-k="${d}"]`);
  await p.evaluate(() => { window.__a11y.mark('wrong'); window.__q = G.q; });
  if (K2KINDS.includes(await p.evaluate(() => G.q.kind))) await k2Wrong(p);
  else {
    for (const d of await p.evaluate(() => String(+G.q.ans + 1))) await key(d);
    await key('go');
  }
  await p.waitForTimeout(250);
  const wrong = await p.evaluate(() => window.__a11y.signal('wrong'));
  await p.waitForFunction(() => G && G.q !== window.__q && !G.lock, null, { timeout: 8000 });
  await p.waitForTimeout(500);
  await p.evaluate(() => { window.__a11y.mark('right'); });
  if (K2KINDS.includes(await p.evaluate(() => G.q.kind))) await k2Right(p);
  else {
    for (const d of await p.evaluate(() => String(G.q.ans))) await key(d);
    await key('go');
  }
  await p.waitForTimeout(250);
  const right = await p.evaluate(() => window.__a11y.signal('right'));
  await p.waitForTimeout(900);
  return [wrong, right];
}

// KINDS2: the sort and mark kinds. k2Wrong taps a wrong answer: every chip into another bin, or a wrong word (then Check)
const k2Bin = (p, b) => p.click(`.sbt[data-b="${b}"]`, { position: { x: 16, y: 12 } });
// KINDS2-B, C: line (a tap on a stop of the line, then Check) and make (the controls to the answer, one more step off it for a wrong
// answer, then Check), with the helpers of tools/kinds-samples.js
const KSM = require('./kinds-samples');
async function k2LineMake(p, wrong) {
  if (await p.evaluate(() => G.q.kind) === 'line') {
    const a = await p.evaluate(`(${KSM.linePt.toString()})(null)`);
    let k = a.k;
    if (wrong) for (k = a.n; k >= 0; k--) if (k !== a.k && k !== await p.evaluate(() => G.lnK)) break;
    const pt = await p.evaluate(`(${KSM.linePt.toString()})(${k})`);
    await p.mouse.click(pt.x, pt.y);
  } else {
    for (let i = 0; i < 80; i++) {
      const sel = await p.evaluate(`(${KSM.makeStep.toString()})(false)`);
      if (!sel) break;
      await p.click(sel);
    }
    if (wrong) await p.click(await p.evaluate(`(${KSM.makeStep.toString()})(true)`));
  }
  await p.click('#mcheck');
}
async function k2Wrong(p) {
  if (['line', 'make'].includes(await p.evaluate(() => G.q.kind))) return k2LineMake(p, true);
  const q = await p.evaluate(() => ({ kind: G.q.kind, one: !!G.q.one, n: G.q.bins ? G.q.bins.length : 0,
    plan: G.q.kind == 'sort' ? G.q.items.map((c, i) => [i, G.q.bins.findIndex(b => String(b.v) === String(c.b))]) : null,
    w: G.q.words ? G.q.words.findIndex((_, i) => !G.q.ans.includes(String(i))) : -1 }));
  if (q.kind === 'sort') {
    for (const [i, b] of q.plan) { await p.click(`.schip[data-i="${i}"]`); await k2Bin(p, (b + 1) % q.n); }
    await p.click('#mcheck');
  } else {
    await p.click(`.mkt[data-i="${q.w}"]`);
    if (!q.one) await p.click('#mcheck');
  }
}
// wrong then right, measuring the signal after each (as answerAct does for the older kinds)
async function k2Act(p) {
  await p.evaluate(() => { window.__a11y.mark('wrong'); });
  await k2Wrong(p);
  await p.waitForTimeout(250);
  const wrong = await p.evaluate(() => window.__a11y.signal('wrong'));
  await p.waitForTimeout(900);
  await p.evaluate(() => { window.__a11y.mark('right'); });
  await k2Right(p);
  await p.waitForTimeout(250);
  const right = await p.evaluate(() => window.__a11y.signal('right'));
  await p.waitForTimeout(900);
  return [wrong, right];
}
// the right answer to the KINDS2 question on screen (after a wrong try: what is already right stays)
async function k2Right(p) {
  const q = await p.evaluate(() => ({ kind: G.q.kind, one: !!G.q.one, ans: G.q.kind == 'mark' ? G.q.ans.map(Number) : null,
    plan: G.q.kind == 'sort' ? G.q.items.map((c, i) => [i, G.q.bins.findIndex(b => String(b.v) === String(c.b))]) : null }));
  if (q.kind === 'line' || q.kind === 'make') await k2LineMake(p, false);
  else if (q.kind === 'sort') {
    for (const [i, b] of q.plan) {
      if (await p.$(`.schip[data-i="${i}"].done`)) continue;
      await p.click(`.schip[data-i="${i}"]`);
      await k2Bin(p, b);
    }
    await p.click('#mcheck');
  } else {
    for (const i of q.ans) if (!(await p.$(`.mkt[data-i="${i}"].right`))) await p.click(`.mkt[data-i="${i}"]`);
    if (!q.one) await p.click('#mcheck');
  }
}
// a two-question round of the first generated questions of that kind at a stop (real sort or mark questions); the second one keeps a
// question screen (with its Hear it button) after the first is answered
const k2Start = (sk, lv, kind) => async p => {
  await p.evaluate(([sk, lv, kind]) => {
    const qs = [];
    for (let s = 1; s < 400 && qs.length < 2; s++) { const q = genQ(sk, lv, s); if (q.kind == kind && !qs.some(x => x.label == q.label)) qs.push(q); }
    G = newG({ sk, mix: true, n: 2, pool: qs });
    next();
  }, [sk, lv, kind]);
  await p.waitForTimeout(600);
};
const k2Screen = (sk, lv, kind) => ({ run: k2Start(sk, lv, kind), act: k2Act });
const k2Miss = (sk, lv, kind) => ({ run: async p => { await k2Start(sk, lv, kind)(p); await k2Wrong(p); await p.waitForTimeout(1400); } });

const rwRun = async p => {
  await p.evaluate(() => start('math', 0));
  await p.waitForTimeout(600); // the question's own spoken prompt (400 ms after it shows) belongs to the question screen
  await p.evaluate(() => { const n = G.n; G.score = n; G.done = n; finish(); if (window.__a11y) window.__a11y.said = []; });
  await p.click('#chest');
  await p.waitForSelector('#btns', { state: 'visible', timeout: 8000 });
  await p.waitForTimeout(3000);
};
// gtime, rlSave, snSave (game time in the bank, a Star Rally and a Snack Stand save) are defined in the page by pageInit
const pauseSheet = async p => { await p.click('#gpause'); await p.waitForTimeout(500); return { close: 'escape' }; };

const SCREENS = {
  // the 12 named in ROADMAP P6-01
  setup: { fixture: 'fresh', run: async () => {} },
  home: { run: ev(() => home(true)) },
  map: { run: ev(() => pathMap('math')) },
  'math-question': qScreen(() => { window.say = window.__a11y.say; start('math', 0); }),
  // LESSON-STAGE: a boss round on its stage (the hints part puts the boss and the pet on the world's scene in the prompt card)
  'boss-round': { run: async p => { await p.evaluate(async () => { window.say = window.__a11y.say; await partsLoad(['hints']); const a = NODES.math.findIndex(n => nid(n) === 'add3'), i = NODES.math.findIndex((n, j) => j > a && n.sk == 'boss');
    G = newG({ path: 'math', node: i, sk: 'boss', boss: { e: RW.boss('Robo-Bonk', 'idle') || 'x', name: 'Robo-Bonk' }, hp: 7, pool: [genQ('add', 3)] }); next(); });
    await p.waitForSelector('.bstage .bossE'); await p.waitForTimeout(400); } },
  // fix v194: the same at a small phone (360x740, its own size only): the stage leaves the question (the taller, column form), Hear it and Help in the card
  'boss-round-360': { sizes: [[360, 740]], run: async p => { await p.evaluate(async () => { window.say = window.__a11y.say; await partsLoad(['hints']); const a = NODES.math.findIndex(n => nid(n) === 'add3'), i = NODES.math.findIndex((n, j) => j > a && n.sk == 'boss');
    G = newG({ path: 'math', node: i, sk: 'boss', boss: { e: RW.boss('Robo-Bonk', 'idle') || 'x', name: 'Robo-Bonk' }, hp: 7, pool: [genQ('add', 3, 2)] }); next(); });
    await p.waitForSelector('.bstage .bossE'); await p.waitForTimeout(400);
    const cut = await p.evaluate(() => { const qa = document.querySelector('.qarea').getBoundingClientRect(); return ['#spk', '#hb', '#prompt'].filter(s => { const e = document.querySelector(s); if (!e) return true; const r = e.getBoundingClientRect(); return r.bottom > qa.bottom + 1 || r.top < qa.top - 1; }); });
    if (cut.length) throw new Error('boss stage: cut off in the card: ' + cut.join(' ')); } },
  'read-question': qScreen(() => start('read', NODES.read.findIndex(n => n.sk == 'pic'))),
  'es-question': qScreen(() => start('es', 0)),
  // KINDS2: sort (a Kindergarten picture sort with three bins of Discover, and an even / odd sort) and mark, fresh and after a miss
  'sort-question': k2Screen('sci_life', 1, 'sort'),
  'sort-miss': k2Miss('eo', 2, 'sort'),
  'mark-question': k2Screen('gram', 7, 'mark'),
  'mark-miss': k2Miss('gram', 7, 'mark'),
  // KINDS2-B, C: line (the rounding model, fourths) and make (clock, coins, shaded parts, the ten frame), fresh and after a miss
  'line-question': k2Screen('round', 1, 'line'),
  'line-miss': k2Miss('frac', 3, 'line'),
  'make-question': k2Screen('time', 3, 'make'),
  'make-miss': k2Miss('coins', 3, 'make'),
  'make-parts': k2Screen('frac', 2, 'make'),
  'make-frame': k2Screen('tenf', 2, 'make'),
  // TAP-10: take away on the ten frame (it starts full; Kindergarten), its miss, the double frame (1st), an equal fraction shaded (3rd)
  'make-take': k2Screen('sub', 1, 'make'),
  'make-take-miss': k2Miss('sub', 1, 'make'),
  'make-frame20': k2Screen('miss', 2, 'make'),
  'make-equal': k2Screen('frac', 5, 'make'),
  // KINDS2-D: find the mistake (kind tap: the steps of a worked example), fresh and after a wrong step; why (the sentence above the hint
  // after the misconception value of a real sub 4 question)
  // owner decision 2026-12-15: answer-giveaway fixes: big 3 -> big 4. The closing "So" line is no step to tap now, so a 2-digit sum has
  // two steps, a two-way question with one try (twoWay, 50-round.js); the wrong-then-right act needs three
  'fix-question': { run: k2Start('big', 4, 'tap'), act: answerAct },
  // LETTER-SOUNDS: First Sounds (Kindergarten) after a miss: the hint carries "Hear it", the answer's letter sound
  'sound-miss': { run: async p => { await k2Start('sound', 1, 'choice')(p); await p.evaluate(() => { window.say = window.__a11y.say; const e = [...document.querySelectorAll('.inp .ch')].find(x => G.q.choices[x.dataset.i].v !== String(G.q.ans)); e.click(); }); await p.waitForTimeout(1400);
    if (!(await p.$('#hint button[data-lsnd]'))) throw new Error('sound-miss: no Hear it in the hint'); } },
  'fix-miss': { run: async p => { await k2Start('sub', 4, 'tap')(p); await p.evaluate(() => { const e = [...document.querySelectorAll('#prompt [data-v]')].find(x => x.dataset.v !== String(G.q.ans)); e.click(); }); await p.waitForTimeout(1400); } },
  'why-miss': { run: async p => {
    await p.evaluate(() => { let q = null; for (let s = 1; s < 400 && !q; s++) { const t = genQ('sub', 4, s); if (t.kind == 'num' && t.why) q = t; } G = newG({ sk: 'sub', mix: true, n: 2, pool: [q, genQ('sub', 4, 7)] }); next(); });
    await p.waitForTimeout(600);
    for (const d of await cpKeys(p, await p.evaluate(() => Object.keys(G.q.why)[0]))) await p.click(`.k[data-k="${d}"]`);
    await p.click('.k[data-k="go"]');
    await p.waitForTimeout(1400);
  } },
  // S-SPK: the Spanish "Say it!" step (src/js/50-say.js) over the first question of a Spanish round; the microphone is the main control (64 px)
  'say-it': { run: ev(() => { SPK.mic = 'yes'; start('es', NODES.es.findIndex(n => n.sk == 'es_animal' && n.lv == 1)); G.spk = 1; spkOpen(G.q, () => next()); }), main: '.spk-mic' },
  // S-SPK2: Say it! after a try, with the kind line of the sound check ("Close! Listen again"); the Grown-ups Spanish listening card and
  // Listening corner (one kept recording); Home with the grown-up's star message
  'say-it-check': { run: ev(() => { SPK.mic = 'yes'; start('es', NODES.es.findIndex(n => n.sk == 'es_animal' && n.lv == 1)); G.spk = 1; spkOpen(G.q, () => next()); SPK.url = ''; SPK.jd = { k: 'again' }; spkCheck(); }) },
  'grown-listen': {
    adult: true,
    run: async p => {
      await p.evaluate(async () => { S.spkKeep = 'day'; await spkrAdd(new Blob([new Uint8Array(400)], { type: 'audio/webm' }), { es: 'el perro', say: 'el perro' }); grown(); });
      await p.waitForSelector('#lc-list .lc-row', { timeout: 5000 });
      await p.evaluate(() => document.querySelector('#gw-lis').scrollIntoView());
      await p.waitForTimeout(400);
    },
  },
  'home-star': { run: ev(() => { S.spkStars = [{ es: 'el perro', t: Date.now() }]; home(); }) },
  reward: { run: rwRun },
  shop: {
    run: ev(() => { S.coins = 5000; shop(); }),
    // try on an item not owned, then Buy: the "Buy it?" sheet
    sheet: async p => { await p.click('.ps-card:not(.own)'); await p.waitForTimeout(300); await p.click('#psact'); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  care: { run: ev(() => { S.care = { food: 40, clean: 40, fun: 40, t: Date.now(), gift: '' }; care(); }) },
  // GARDEN (part petage, words behind GARDEN_W1, on since 2026-12-08): Pet Care's garden card and patch, the garden
  // with a drooping plant and its sheet, the Pre-K garden (pictures, 96 px plants), Teach the pet (the spot, the fix, the end)
  ...(() => {
    const gd = async (p, grade, go) => { await p.evaluate(async ([grade, go]) => { await partLoad('petage'); await partLoad('hints'); GARDEN_W1 = true; S.grade = grade;
      Object.assign(S.maps.math, { big3: 3, sub4: 3, mbig2: 2 }); S.gdn = { t: { big3: 1 } }; S.mast = S.mast || {}; S.mast.add2 = { n: 12, p: .8, d: 2, last: mastDay() - 9 }; S.maps.math.add2 = 2; SPC.get().s.add2 = { b: 1, d: mastDay() - 2 };
      (0, eval)(go); }, [grade, go]); await p.waitForTimeout(900); };
    const teach = async (p, n) => { await gd(p, 3, "care();setTimeout(()=>gtOpen('care'),300)"); await p.waitForSelector('#gtl .gt-l');
      if (n) { await p.evaluate(() => { const i = GTS.set[GTS.n].i; document.querySelector(`.gt-l[data-j="${i}"]`).click(); }); await p.waitForTimeout(500); }
      if (n > 1) { await p.evaluate(() => { const pr = GTS.set[GTS.n]; document.querySelector(`#gtfix [data-c="${pr.ch.indexOf(pr.right)}"]`).click(); }); await p.waitForTimeout(500); } };
    return {
      'garden-care': { run: p => gd(p, 3, 'care()') },
      'garden': { run: p => gd(p, 3, "care();setTimeout(()=>gdOpen('care'),300)"),
        sheet: async p => { await p.click('.gd-p.dr'); await p.waitForTimeout(500); return { close: 'escape' }; } },
      'garden-prek': { run: p => gd(p, -1, "care();setTimeout(()=>gdOpen('care'),300)"),
        sheet: async p => { await p.click('.gd-p'); await p.waitForTimeout(500); return { close: 'escape' }; } },
      'teach-spot': { run: p => teach(p, 0) },
      'teach-fix': { run: p => teach(p, 1) },
      'teach-got': { run: p => teach(p, 2) },
      'teach-end': { run: async p => { await teach(p, 0); await p.evaluate(() => { GTS.n = GTS.set.length; gtDraw(); }); await p.waitForTimeout(1200); } },
    };
  })(),
  // PET-TEACH (owner decision 2026-12-10): Teach the pet for reading, Spanish and Discover: a sheet of each (the spot), the Spanish fix
  // and the Discover reason (got)
  ...(() => {
    const tx = async (p, k, n) => { await p.evaluate(async k => { await partLoad('petage'); GARDEN_W1 = true; PETTEACH_W1 = true; S.grade = 2;
      Object.assign(S.maps.read, { rhyme2: 3, gram3: 2, vocab6: 2 }); Object.assign(S.maps.es, { es_ser1: 3, es_art2: 2, es_school3: 1 }); Object.assign(S.maps.disc, { sci_life2: 2, sci_earth2: 3 });
      S.gdn = {}; care(); setTimeout(() => gtOpen('garden', k), 300); }, k);
      await p.waitForSelector('#gtl .gt-l', { timeout: 20000 });
      if (n) { await p.evaluate(() => { const i = GTS.set[GTS.n].i; document.querySelector(`.gt-l[data-j="${i}"]`).click(); }); await p.waitForTimeout(500); }
      if (n > 1) { await p.evaluate(() => { const pr = GTS.set[GTS.n]; document.querySelector(`#gtfix [data-c="${pr.ch.indexOf(pr.right)}"]`).click(); }); await p.waitForTimeout(500); }
      await p.waitForTimeout(400); };
    return {
      'teach-read-spot': { run: p => tx(p, 'rhyme2', 0) },
      'teach-es-spot': { run: p => tx(p, 'es_ser1', 0) },
      'teach-es-fix': { run: p => tx(p, 'es_school3', 1) },
      'teach-disc-got': { run: p => tx(p, 'sci_earth2', 2) },
    };
  })(),
  gameroom: { run: ev(() => { gtime(); gameRoom(); }) },
  'bt-sudoku': {
    run: async p => {
      await p.evaluate(() => { S.grade = 1; S.bt = {}; BT.start('sudoku', BT.band(), 9); });
      await p.waitForSelector('#btstage .sd');
      await p.waitForTimeout(400);
    },
  },
  grown: { adult: true, run: ev(() => grown()) },
  // RENAME (v191): About Whistlestop with its Privacy policy button; the moved notice as the old address shows it (at the top of Grown-ups)
  'grown-about': { adult: true, run: ev(() => { grown(); document.querySelector('#gw-about').scrollIntoView({ block: 'start' }); }) },
  'grown-moved': { adult: true, run: ev(() => { grown(); document.querySelector('.scroll.gw').insertAdjacentHTML('afterbegin', gwMoved('andoreza-sudo.github.io')); }) },
  // BRAND (v193): the Try again screen ("needs to finish updating") now starts with the logo
  'data-missing': { run: ev(() => dataMissing()) },
  // PLAY-01: the Play app's free sample: a locked world on the map with the grown-ups' button, and the child's line when a locked stop
  // is tapped (sheet); the Unlock Whistlestop sheet (behind the grown-up question) and its card in Grown-ups, with the price from Google Play
  'play-map': {
    run: ev(() => { playMock(); S.grade = 0; pathMap('math', PATHS.math.worlds.findIndex(w => w.id == 'm_meadow')); document.querySelector('.plgu').scrollIntoView({ block: 'center' }); }),
    sheet: async p => { await p.evaluate(() => PLAY.kid('world', 'math')); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  'play-unlock': {
    adult: true,
    run: async p => { await p.evaluate(() => { playMock(); grown(); }); await p.waitForTimeout(400); },
    sheet: async p => { await p.evaluate(() => PLAY.sheet()); await p.waitForFunction(() => !document.querySelector('#plbuy').disabled); await p.waitForTimeout(400); return { close: 'escape' }; },
  },
  'grown-play': {
    adult: true,
    run: async p => { await p.evaluate(() => { playMock(); grown(); document.querySelector('#gw-play').scrollIntoView(); }); await p.waitForTimeout(300); },
  },
  // WEBLOCK (owner decision 2026-12-08): the web version's free sample: Grown-ups with its card and the one-time notice, and the web
  // sheet (Google Play, iPhone and iPad later), with the words on as ?weblock=1 shows them
  'weblock-grown': { adult: true, run: async p => { await p.evaluate(async () => { await partLoad('gate'); WEBLOCK_W1 = true; PLAY.web = true; WEBL.shut = false;
    localStorage.removeItem(WEBL.SEEN); grown(); }); await p.waitForTimeout(400); } },
  'weblock-sheet': {
    adult: true,
    run: async p => { await p.evaluate(async () => { await partLoad('gate'); WEBLOCK_W1 = true; PLAY.web = true; S.grade = 0; pathMap('math', 1); }); await p.waitForTimeout(400); },
    sheet: async p => { await p.evaluate(() => WEBL.sheet()); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  // PARENT-11: the Parent corner on the report card (its words as if the owner had approved them: PARENT_ON = 1) with a week of play,
  // and the certificate it opens
  'parent-corner': { adult: true, run: async p => { await p.evaluate(async () => { await partLoad('gate'); parentWeek(); PARENT_ON = 1; report();
    document.querySelector('#rp-parent').scrollIntoView(); }); await p.waitForTimeout(500); } },
  'parent-cert': { adult: true, run: async p => { await p.evaluate(async () => { await partLoad('gate'); parentWeek(); PARENT_ON = 1; PC.cert(); }); await p.waitForTimeout(500); } },
  // FEEDBACK-4: Tell us what you think in Grown-ups: Email us on the web; Email us and Review on Google Play in the Play app
  'grown-feedback': { adult: true, run: ev(() => { grown(); document.querySelector('#gw-tell').scrollIntoView({ block: 'center' }); }) },
  'grown-feedback-play': {
    adult: true,
    run: async p => { await p.evaluate(() => { playMock(); grown(); document.querySelector('#gw-tell').scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(300); },
  },
  // P5-10 profile screens (P6-05): the "Who is playing?" picker (two children) and the Grown-ups Children card
  'who-picker': { run: ev(() => { if (!PRF.many()) PRF.add(Object.assign(PRF.fresh(), { name: 'Ben', pet: 'dino' })); PRF.pick(); }) },
  // PERS-01: the Story themes picker (every interest draft's words as if the owner had approved them, one picked) and its card in Grown-ups
  'pers-pick': { run: async p => { await persReady(p); await p.evaluate(() => { window.say = window.__a11y.say; S.ints = ['dinosaurs']; persPick(() => grown()); }); await p.waitForTimeout(400); } },
  'grown-pers': { adult: true, run: async p => { await persReady(p); await p.evaluate(() => { S.ints = ['space', 'music']; grown(); });
    await p.waitForSelector('#pers-open', { timeout: 10000 }); await p.evaluate(() => document.querySelector('#gw-pers').scrollIntoView()); await p.waitForTimeout(300); } },
  // ASK-01: the Ask the pet sheet from Home and from the map (every question draft as if the owner had approved it; a real last mistake
  // so the "why" question is on the menu), one question tapped so its answer shows in the bubble
  'ask-home': { run: async p => { await askReady(p); await p.evaluate(() => home()); await askTap(p); } },
  'ask-map': { run: async p => { await askReady(p); await p.evaluate(() => pathMap('math')); await p.waitForSelector('.ak-mp', { timeout: 5000 });
    await p.evaluate(() => document.querySelector('.ak-mp').scrollIntoView({ block: 'center' })); await askTap(p); } },
  // STORIES-7: the decodable mini-stories as if the owner had approved them (STORY7_ON = 1): the Stories stop on the reading map, the
  // shelf, a story while Read to me lights its words, Now you read it with a word tapped, a picture question, the end card
  'story-map': { run: async p => { await p.evaluate(() => { window.say = window.__a11y.say; STORY7_ON = 1; S.unlockAll = true; pathMap('read', 1); });
    await p.waitForSelector('.st7n', { timeout: 5000 }); await p.evaluate(() => document.querySelector('.st7n').scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); } },
  'story-shelf': { run: async p => { await storyReady(p); await p.evaluate(() => ST7.shelf('pic2')); await p.waitForTimeout(500); } },
  'story-read': { run: async p => { await storyReady(p); await p.evaluate(() => { ST7.open('cvc-1'); st7Play(); }); await p.waitForTimeout(1500); } },
  'story-you': { run: async p => { await storyReady(p); await p.evaluate(() => { ST7.open('team2-2'); st7You(); st7Tap(3); }); await p.waitForTimeout(600); } },
  'story-quiz': { run: async p => { await storyReady(p); await p.evaluate(() => { ST7.open('cvc-1'); st7Quiz(0); }); await p.waitForTimeout(600); } },
  // LEARN-FIX-1 (LEARN_W1 as if approved): the proof question (4 sentences of its passage), the symbol line under 3 × 5, a Pre-K numeral
  // choice at 104 px, and the story end with its sticker and bookmark line
  // v218: the proof question is in its passage now; the screen checks its own parts (the prompt, the 4 sentence choices) without the passage
  // panel (q.ctx), whose tap-to-hear words every passage question has and no screen here checks (a closed panel still measures as shown)
  'proof-question': qScreen(async () => { await partLoad('comp'); /* owner decision 2026-12-08: start-up diet: the passages are part comp */ LEARN_W1 = true; S.grade = 3; const q = compRound('comp', 4).find(x => /bproof/.test(x.cls || '')); delete q.ctx; G = newG({ sk: 'comp', lv: 4, mix: true, n: 1, pool: [q] }); next(); }),
  // owner decision 2026-12-15: giveaway wording: grammar 1's tap the word (new sentences) and Push, Pull & Stuff's "floats. Why?"
  // (new wrong reasons)
  'caps-mark': k2Screen('gram', 1, 'mark'),
  'teach5s-disc-floatwhy': { run: async p => teach5Beat(p, 'sci_phys1', 'tog', 0) },
  // LEARN-2 (LEARN_W2 as if approved; the part hints loaded, lw2On): the heart word step (sight 1, "said"), a new passage question (g4f06,
  // without its panel, as proof-question), a K-2 Discover predict item (read aloud) and a grade 3-4 chart item
  'learn2-heart': qScreen(async () => { LEARN_W2 = true; await partsLoad(['hints']); lw2On(); S.grade = 0; let q; for (let s = 1; s < 3000 && !q; s++) { const t = genQ('sight', 1, s); if (t.label == 'heart “said”') q = t; } G = newG({ sk: 'sight', lv: 1, mix: true, n: 1, pool: [q] }); next(); }),
  'learn2-passage': qScreen(async () => { LEARN_W2 = true; await partsLoad(['hints', 'comp']); /* owner decision 2026-12-08: start-up diet: the passages are part comp */ lw2On(); S.grade = 4; const bp = PASS.comp.findIndex(x => x.id == 'g4f06'), q = genPassage('comp', 6, { bp, qi: 2, s: 5 }); delete q.ctx; G = newG({ sk: 'comp', lv: 6, mix: true, n: 1, pool: [q] }); next(); }),
  'learn2-predict': qScreen(async () => { LEARN_W2 = true; await partsLoad(['hints', 'comp']); /* owner decision 2026-12-08: start-up diet: a round's passages are the lazy part comp; the app loads it before every round (compWait) */ lw2On(); S.grade = 1; const bi = BANK.sci_phys.findIndex(x => x.topic == 'predict' && x.lv == 1); G = newG({ sk: 'sci_phys', lv: 1, mix: true, n: 1, pool: [genBank('sci_phys', 1, { bi, s: 3 })] }); next(); }),
  'learn2-chart': qScreen(async () => { LEARN_W2 = true; await partsLoad(['hints', 'comp']); /* owner decision 2026-12-08: start-up diet: a round's passages are the lazy part comp; the app loads it before every round (compWait) */ lw2On(); S.grade = 3; const bi = BANK.sci_earth.findIndex(x => x.topic == 'chart' && x.lv == 2); G = newG({ sk: 'sci_earth', lv: 2, mix: true, n: 1, pool: [genBank('sci_earth', 2, { bi, s: 3 })] }); next(); }),
  'sym-question': qScreen(() => { LEARN_W1 = true; S.grade = 3; S.symN = {}; let q; for (let s = 1; s < 200 && !q; s++) { const t = genQ('mfact', 2, s); if (t.kind == 'num' && /×/.test(t.html)) q = t; } G = newG({ sk: 'mfact', lv: 2, mix: true, n: 1, pool: [q] }); next(); }),
  // (a round of 3, so the screen is still a question after the act: with 1 the round end could come before the sound check on a busy
  // machine, and the end screen rightly does not repeat the question's spoken words)
  'pk-numerals': qScreen(() => { S.grade = -1; let q; for (let s = 1; s < 200 && !q; s++) { const t = genQ('pk_num', 1, s); if (t.kind == 'choice' && /\bsyms\b/.test(t.cls || '')) q = t; } G = newG({ sk: 'pk_num', lv: 1, mix: true, n: 3, pool: [q, genQ('pk_num', 1, 201), genQ('pk_num', 1, 202)] }); next(); }),
  'story-pay': { run: async p => { await storyReady(p); await p.evaluate(() => { LEARN_W1 = true; S.day = {}; ST7.open('cvc-1'); st7Fin(); }); await p.waitForTimeout(600); } },
  'story-end': { run: async p => { await storyReady(p); await p.evaluate(() => { ST7.open('rvowel-1'); st7Fin(); }); await p.waitForTimeout(600); } },
  // OLDER-14: the older look as if the owner had approved it (OLDER_ON = 1), a 5th grader: the score card with no chest (a 10 of 10 over an
  // earlier best: New best!), Home with Show my pet off, and the switch in Grown-ups
  'older-card': { run: async p => { await p.evaluate(() => { window.say = window.__a11y.say; OLDER_ON = 1; S.grade = 5; const i = NODES.math.findIndex(n => n.sk != 'boss' && PATHS.math.worlds[n.wi].g == 5);
      S.pb = { [OLD14.key('math', i)]: [6, 10, 400000] }; start('math', i); });
    await p.waitForTimeout(600);
    await p.evaluate(() => { const n = G.n; G.score = n; G.done = n; finish(); if (window.__a11y) window.__a11y.said = []; });
    await p.waitForSelector('#btns', { state: 'visible', timeout: 8000 }); await p.waitForTimeout(3000); } },
  'older-home': { run: ev(() => { OLDER_ON = 1; S.grade = 5; S.petOff = true; home(); }) },
  'grown-older': { adult: true, run: ev(() => { OLDER_ON = 1; S.grade = 5; grown(); document.querySelector('#petshow').closest('label').scrollIntoView({ block: 'center' }); }) },
  'grown-children': {
    adult: true,
    run: ev(() => { if (!PRF.many()) PRF.add(Object.assign(PRF.fresh(), { name: 'Ben', pet: 'dino' })); grown(); document.querySelector('#gw-kids').scrollIntoView(); }),
  },
  // more: the sticker book, the Brain Teasers hub, the report card, and every game screen
  stickers: { run: ev(() => book()) },
  'bt-hub': { run: ev(() => { S.grade = 2; BT.hub(); }) },
  // OWNER-1127: the free sample's Puzzles tab (the Puzzle of the Day, one line, the grown-ups button)
  'bt-hub-sample': { run: ev(() => { playMock(); S.grade = 0; BT.hub(); }) },
  'bt-maze': {
    // P6-03: after the reload the puzzle code is not in yet: BT.start loads it ("Getting the puzzles ready..."), so wait for the maze
    run: async p => { await p.evaluate(() => { S.grade = 2; S.bt = {}; BT.start('maze', BT.band(), 3); }); await p.waitForSelector('#btstage .mz'); await p.waitForTimeout(600); },
  },
  // PREK-HOME: the Pre-K and K screens (home and map load the part prekh first; mazes are tap only)
  'pk-home': { run: async p => { await p.evaluate(async () => { setGrade(-1); await partLoad('prekh'); home(true); }); await p.waitForSelector('.pkh-grid'); await p.waitForTimeout(500); } },
  'pk-map': { run: async p => { await p.evaluate(async () => { setGrade(-1); await partLoad('prekh'); pathMap('math'); }); await p.waitForSelector('.pkh-next'); await p.waitForTimeout(500); } },
  'k-home': { run: async p => { await p.evaluate(async () => { setGrade(0); await partLoad('prekh'); home(true); }); await p.waitForSelector('.pkh-k'); await p.waitForTimeout(500); } },
  'k-map': { run: async p => { await p.evaluate(async () => { setGrade(0); await partLoad('prekh'); pathMap('math'); }); await p.waitForSelector('.pkh-km'); await p.waitForTimeout(500); } },
  'pk-reward': { run: async p => { await p.evaluate(() => setGrade(-1)); await rwRun(p); } },
  'k-discover': qScreen(() => { window.say = window.__a11y.say; setGrade(0); start('disc', 0); }),
  'pk-spanish-map': { run: async p => { await p.evaluate(async () => { setGrade(-1); await partLoad('prekh'); pathMap('es'); }); await p.waitForTimeout(600); } },
  'pk-spanish-learn': { run: ev(() => { setGrade(-1); learn('es', 0); }) },
  // PREK-NEW: a Little Scientist and a Feelings question in the real round (the stops wait behind PKX_W1, so the screen registers them
  // as the preview does); then the scene after a tap (the result shown). run only: two choices give one try, so no wrong-then-right act
  ...Object.fromEntries([['pk-sci', 'math', 'lsci', 3], ['pk-feel', 'read', 'feel', 2], ['pk-kind', 'read', 'feel', 7]].map(([id, p, sk, seed]) => [id, {
    run: async pg => {
      await pg.evaluate(async ([id, p, sk, seed]) => {
        setGrade(-1); window.say = window.__a11y.say; await partLoad('hints');
        if (!SK[sk]) SK[sk] = { t: sk, area: p, gen: l => pkxQ(sk, l) };
        start(p, NODES[p].findIndex(n => n.wi == 0 && n.sk != 'boss'));
        let s = seed; G.q = genQ(sk, 1, s); while (id == 'pk-kind' && !/^kind/.test(G.q.label)) G.q = genQ(sk, 1, ++s); renderQ();
      }, [id, p, sk, seed]);
      await pg.waitForSelector('#prompt .pkx-sc'); await pg.waitForTimeout(500);
    } }])),
  'pk-bt-hub': { run: ev(() => { setGrade(-1); BT.hub(); }) },
  'pk-bt-maze-rules': { run: ev(() => { setGrade(-1); BT.levels('maze'); }) },
  'pk-bt-maze': { run: async p => { await p.evaluate(() => { setGrade(-1); S.bt = {}; BT.start('maze', BT.band(), 1); }); await p.waitForSelector('#btstage .mz'); await p.waitForTimeout(600); } },
  report: { adult: true, run: ev(() => report()) },
  // the report card's minutes-per-day chart (two weeks of play) at a phone and a tablet: its labels are measured by smoke.js P5-06
  'report-chart': { adult: true, sizes: [[360, 740], [1024, 600]], run: ev(() => {
    S.log = [100, 110, 0.5, 20, 99, 50, 2, 120, 105, 110, 30, 40, 1, 90].map((mn, d) => ({ d: ACT.shift(today(), -d), sec: mn * 60, rounds: 1, q: 10, ok: 9, by: { math: mn * 60 } }));
    report();
    document.querySelector('.rp-chart').scrollIntoView({ block: 'center' });
  }) },
  // G-FEEL2: the Needs practice list with its "Practise this next" buttons (one pinned) and the sentence per subject
  'report-pin': { adult: true, run: ev(() => {
    const s = mastStops('math').filter(x => unlocked('math', x.i)).slice(0, 3);
    S.mast = S.mast || {};
    S.mast[s[0].nid] = { n: 14, p: .95, ms: 3000, d: 3, last: mastDay() };
    S.mast[s[1].nid] = { n: 10, p: .4, ms: 5000, d: 2, last: mastDay() };
    S.mast[s[2].nid] = { n: 9, p: .55, ms: 5000, d: 2, last: mastDay() };
    const n = NODES.math[s[1].i];
    S.pin = { p: 'math', sk: n.sk, lv: n.lv, t: s[1].t, d: today() };
    report();
    document.querySelector('#rp-needs').scrollIntoView();
  }) },
  // CHECK-IN (src/js/51b-checkin.js): the map with a stop ready for a check-in (its 52 px button and the sheet it opens), a check-in
  // question (no Help; a wrong answer shows the answer and moves on, so the right answer is the next question's), the badge card, the
  // gentle card, the badge shelf, and the report card's badges by stop
  'checkin-map': {
    run: ev(() => { const i = chkReady(); pathMap('math', NODES.math[i].wi); document.querySelector('.ck-go').scrollIntoView({ block: 'center' }); }),
    sheet: async p => { await p.click('.ck-go'); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  'checkin-question': { run: ev(() => { window.say = window.__a11y.say; CHK.start('math', chkReady()); }), act: chkAct },
  'checkin-win': { run: async p => { await p.evaluate(() => { CHK.start('math', chkReady()); }); await p.waitForTimeout(600);
    await p.evaluate(() => { G.score = G.n; G.done = G.n; finish(); }); await p.waitForTimeout(1600); } },
  'checkin-try': { run: async p => { await p.evaluate(() => { CHK.start('math', chkReady()); }); await p.waitForTimeout(600);
    await p.evaluate(() => { G.score = 2; G.done = G.n; finish(); }); await p.waitForTimeout(1200); } },
  'badge-shelf': { run: ev(() => { for (const sk of ['add', 'cnt']) { const i = NODES.math.findIndex(n => n.sk == sk && n.lv == 1); (S.chk = S.chk || {})[nid(NODES.math[i])] = { n: 1, best: 5, last: mastDay(), at: 14, b: mastDay() }; } chkReady('eo'); CHK.shelf(); }) },
  'report-badges': { adult: true, run: ev(() => { const i = chkReady(); S.chk[nid(NODES.math[i])] = { n: 2, best: 4, last: mastDay(), at: 20, b: mastDay() }; chkReady('cnt'); report(); document.querySelector('#rp-badges').scrollIntoView(); }) },
  // TEACH-2: the notebook (two pages, one kept), a repair lesson's contrast, and the report card's lessons card (the four stages, what we
  // noticed with its pin); the lessons' part is loaded first, as the math map and the report card load it
  'teach-notebook': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; teachSave(); NB.open(); }); await p.waitForTimeout(600); } },
  'teach-contrast': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; teachSave(); LS.WAKE = 400;
    const st = LS.make('tenf2', { seed: 3, day: lsDay(), repair: 'given' }); st.pre = [true, false]; LS.beat(st, LSB.indexOf('exp')); LS.st = st; LS.show(); }); await p.waitForTimeout(1500); } },
  // TEACH-2b: the workbench pieces of the grade 1-2 lessons (teach12), each as a Together build: the blocks with trade buttons (Carry the 1,
  // live), the clock with named hands and equal groups (Half Past, Equal Groups: turned on with their drafts' words, as tools/test.js does)
  'teach12-blocks': { run: async p => teach12Tog(p, 'big3') },
  'teach12-clock': { run: async p => teach12Tog(p, 'time2') },
  'teach12-groups': { run: async p => teach12Tog(p, 'mult1') },
  // TEACH-3: the grade 3-5 lessons (teach35): two fraction bars (Unlike Fractions), the place-value chart (Place Value to 999,999), the area model
  // (2-Digit Times 2-Digit), each as a Together build or picture; the pet's written steps in Check me, the slip tapped, the reason from word
  // tiles, and "your problem" (2-Digit Times 1-Digit, as a 4th grader; the pet made to slip)
  'teach35-bars': { run: async p => teach35Beat(p, 'frac6', 'tog', 0) },
  'teach35-chart': { run: async p => teach35Beat(p, 'pv4', 'tog', 0) },
  'teach35-area': { run: async p => teach35Beat(p, 'mbig4', 'tog', 0) },
  'teach35-steps': { run: async p => teach35Beat(p, 'mbig2', 'chk', 0, 'steps') },
  'teach35-fix': { run: async p => teach35Beat(p, 'mbig2', 'chk', 1, 'steps') },
  'teach35-tiles': { run: async p => teach35Beat(p, 'mbig2', 'chk', 2, 'steps') },
  'teach35-mine': { run: async p => teach35Beat(p, 'mbig2', 'chk', 0, 'mine') },
  // TEACH-3b: the models of the stops TEACH-3 left out, each at its first Together item (a build)
  'teach3b-graph': { run: async p => teach35Beat(p, 'data3', 'tog', 0) },
  'teach3b-plot': { run: async p => teach35Beat(p, 'data4', 'tog', 0) },
  'teach3b-angle': { run: async p => teach35Beat(p, 'ang1', 'tog', 0) },
  'teach3b-proto': { run: async p => teach35Beat(p, 'ang2', 'tog', 0) },
  'teach3b-xy': { run: async p => teach35Beat(p, 'coord1', 'tog', 0) },
  'teach3b-dial': { run: async p => teach35Beat(p, 'meas4', 'tog', 0) },
  'teach3b-tape': { run: async p => teach35Beat(p, 'story5', 'tog', 0) },
  'teach3b-left': { run: async p => teach35Beat(p, 'story7', 'tog', 0) },
  'teach3b-rule': { run: async p => teach35Beat(p, 'pat4', 'tog', 0) },
  'teach3b-props': { run: async p => teach35Beat(p, 'shape5', 'tog', 0) },
  'teach3b-sym': { run: async p => teach35Beat(p, 'shape6', 'tog', 0) },
  'teach3b-qtry': { run: async p => teach35Beat(p, 'dbig4', 'tog', 0) },
  'teach3b-mixb': { run: async p => teach35Beat(p, 'fop4', 'tog', 0) },
  'teach3b-cut': { run: async p => teach35Beat(p, 'fop6', 'tog', 0) },
  // TEACH-6M: the grade 6 lessons (teach6): each new model on its first Together item (model: the item wanted), the pet's written steps and
  // "your problem" in One-Step Equations, a typed negative answer (Integers on a Line)
  'teach6m-rtab': { run: async p => teach6Beat(p, 'ratio1', 'tog', 0, 'rtab') },
  'teach6m-iline': { run: async p => teach6Beat(p, 'int3', 'tog', 0, 'iline') },
  'teach6m-pbar': { run: async p => teach6Beat(p, 'ratio3', 'tog', 0, 'pct') },
  'teach6m-grid': { run: async p => teach6Beat(p, 'ratio4', 'tog', 0, 'pct') },
  'teach6m-fit': { run: async p => teach6Beat(p, 'fop7', 'tog', 0, 'fit') },
  'teach6m-pow': { run: async p => teach6Beat(p, 'ooo2', 'tog', 0, 'pow') },
  'teach6m-eqbar': { run: async p => teach6Beat(p, 'alg3', 'tog', 0, 'eqbar') },
  'teach6m-tri': { run: async p => teach6Beat(p, 'geo5', 'tog', 0, 'tri') },
  'teach6m-xy4': { run: async p => teach6Beat(p, 'coord2', 'tog', 0, 'xy4') },
  'teach6m-mults': { run: async p => teach6Beat(p, 'fact3', 'tog', 0, 'mults') },
  // MGL (owner decision 2026-12-10): the lessons before the math-gap stops (part mgap with the lesson parts): each control on its
  // Together item (k: the item, the build, the picture, the symbols), Name it with "= sign", the pet's reason from word tiles
  'mgl-balance': { run: async p => mglBeat(p, 'eqs1', 'tog', 0) },
  'mgl-name': { run: async p => mglBeat(p, 'eqs2', 'name', 0) },
  'mgl-times': { run: async p => mglBeat(p, 'eqs3', 'tog', 0) },
  'mgl-bar': { run: async p => mglBeat(p, 'tmul1', 'tog', 0) },
  'mgl-area': { run: async p => mglBeat(p, 'amod1', 'tog', 0) },
  'mgl-area-tap': { run: async p => mglBeat(p, 'amod2', 'tog', 1) },
  'mgl-grid': { run: async p => mglBeat(p, 'hgrid1', 'tog', 0) },
  'mgl-pct': { run: async p => mglBeat(p, 'hgrid2', 'tog', 0) },
  'mgl-dnl': { run: async p => mglBeat(p, 'dnl2', 'tog', 0) },
  'mgl-tiles': { run: async p => mglBeat(p, 'dnl1', 'chk', 2) },
  'teach6m-gcf': { run: async p => teach6Beat(p, 'fact3', 'tog', 0, 'gcf') },
  'teach6m-lev': { run: async p => teach6Beat(p, 'data5', 'tog', 0, 'lev') },
  'teach6m-mine': { run: async p => teach6Beat(p, 'alg1', 'chk', 0, 'pickn') },
  'teach6m-steps': { run: async p => teach6Beat(p, 'alg1', 'chk', 1, 'pickn') },
  'teach6m-neg': { run: async p => teach6Beat(p, 'int1', 'tog', 0, 'num') },
  'teach6m-pic-tri': { run: async p => teach6Beat(p, 'geo5', 'tog', 0, 'pic') },
  'teach6m-pic-tow': { run: async p => teach6Beat(p, 'data5', 'tog', 0, 'pic') },
  'teach6m-pic-xy4': { run: async p => teach6Beat(p, 'coord2', 'tog', 0, 'pic') },
  'teach6m-pic-pbar': { run: async p => teach6Beat(p, 'ratio3', 'tog', 0, 'pic') },
  'teach6m-pic-fit': { run: async p => teach6Beat(p, 'fop7', 'tog', 0, 'pic') },
  'teach6m-pic-rtab': { run: async p => teach6Beat(p, 'ratio1', 'tog', 0, 'pic') },
  // TEACH-4: the reading and Pre-K lessons (teachrd): the sound sort with pictures (First Sounds), the letter named (Name it), building a word
  // from letter tiles (Build a Word), the pet's letters in Check me and its fix, the sentence matched to a picture (Picture Words), a Pre-K
  // picture choice (Which Has More)
  // owner decision 2026-12-05: Pre-K/K for non-readers: the sorting opener is gone for Pre-K and K, so the sort shows as a 1st grader meets it
  'teach4-sort': { run: async p => teach4Beat(p, 'sound1', 'exp', 0, 1) },
  'teach4-name': { run: async p => teach4Beat(p, 'sound1', 'name', 0) },
  // LETTER-SOUNDS: ABC Beach's Name it (Pre-K; after its Explore, whose letter it names): the big letter, its letter sound's Hear it, the two pictures
  // owner decision 2026-12-05: Pre-K/K for non-readers: as a 1st grader (Pre-K has no Explore)
  'teach4-abc-name': { run: async p => { await teach4Beat(p, 'abc1', 'exp', 0, 1); await p.evaluate(() => { const st = LS.st; Object.assign(st.ctx, st.exp.react(lsRight(st.exp.q)).ctx); LS.beat(st, LSB.indexOf('name')); LS.show(); }); await p.waitForTimeout(1500); if (!(await p.$('#prompt button[data-lsnd]'))) throw new Error('teach4-abc-name: no Hear it under the letter'); } },
  'teach4-build': { run: async p => teach4Beat(p, 'build1', 'tog', 0) },
  'teach4-pet': { run: async p => teach4Beat(p, 'build1', 'chk', 0) },
  'teach4-fix': { run: async p => teach4Beat(p, 'build1', 'chk', 1) },
  'teach4-sent': { run: async p => teach4Beat(p, 'pic1', 'show', 0) },
  'teach4-plates': { run: async p => teach4Beat(p, 'pk_more1', 'show', 0) },
  // PREK-LESSON (owner decision 2026-12-05: Pre-K/K for non-readers): a Pre-K lesson's Watch, Together (the ten frame, no Check) and Your
  // turn; a K lesson's Together (a ten frame, no Check) and its one Check me; a Pre-K and a K practice question (no Check, the big Hear it)
  // owner decision 2026-12-28: the child's own try, first in the Pre-K lessons that build on a frame (one and two colours)
  'prek-lesson-try': { run: async p => prekLesson(p, 'pk_count1', -1, 'exp', 0) },
  'prek-lesson-try2': { run: async p => prekLesson(p, 'pk_more1', -1, 'exp', 0) },
  'prek-lesson-watch': { run: async p => prekLesson(p, 'pk_count1', -1, 'name', 0) },
  'prek-lesson-tog': { run: async p => prekLesson(p, 'pk_count1', -1, 'tog', 0) },
  'prek-lesson-turn': { run: async p => prekLesson(p, 'shape1', -1, 'show', 0) },
  'k-lesson-tog': { run: async p => prekLesson(p, 'tenf2', 0, 'tog', 0) },
  'k-lesson-chk': { run: async p => prekLesson(p, 'tenf2', 0, 'chk', 0) },
  'prek-round': { run: async p => prekRound(p, -1, 'shape', 1), act: answerAct },
  'k-round': { run: async p => prekRound(p, 0, 'tenf', 2) },
  // PREK-FIX (owner decision 2026-12-07: Pre-K/K fixes): K Discover's drawn picture answers (Our Community), a Pre-K Spanish sentence stop
  // (tap the picture that matches), the practice claps on the Clap button, a K round's ten frame with its two 96 px buttons
  'k-disc-civ': qScreen(() => { window.say = window.__a11y.say; setGrade(0); S.unlockAll = true; start('disc', NODES.disc.findIndex(n => n.sk == 'civ')); }),
  'pk-es-sent': qScreen(() => { window.say = window.__a11y.say; setGrade(-1); S.unlockAll = true; buildNodes('es'); start('es', NODES.es.findIndex(n => n.sk == 'es_sent' && n.lv == 2)); }),
  'pk-clap': { run: async p => { await p.evaluate(() => partsLoad(['teach', 'teach12', 'teachrd'])); await p.waitForFunction(() => typeof K2MM != 'undefined' && K2MM.clap, null, { timeout: 30000 });
    await p.evaluate(() => { window.say = window.__a11y.say; S.grade = -1; S.unlockAll = true; start('read', NODES.read.findIndex(n => n.sk == 'syl' && n.lv == 1)); });
    await p.waitForSelector('.play.qs.pkm .mm-clap', { timeout: 15000 }); await p.waitForTimeout(800); } },
  'k-frame-btns': { run: async p => { await prekRound(p, 0, 'tenf', 2); await p.evaluate(() => { for (let i = 0; i < 60 && !(G.q.kind == 'make' && G.q.model == 'frame'); i++) { G.q = pickQ('tenf', 2); renderQ(); } }); await p.waitForTimeout(800); } },
  // READ-SHAPES: the K-2 reading lesson shapes (teachrd): word cards to turn over, the word that flashes, the rhyme sorter, clap-to-count,
  // dictation tiles, the story card with a speaker per sentence and the pet's pick on it, the pairs match, the sentence fixer, word tiles in
  // order, the naming and doing sorter, plurals built from tiles
  'read5-cards': { run: async p => teach4Beat(p, 'sight1', 'exp', 0) },
  'read5-flash': { run: async p => teach4Beat(p, 'sight2', 'tog', 2) },
  'read5-rhyme': { run: async p => teach4Beat(p, 'rhyme1', 'exp', 0) },
  'read5-claps': { run: async p => teach4Beat(p, 'syl2', 'tog', 0) },
  'read5-dict': { run: async p => teach4Beat(p, 'spell1', 'tog', 0) },
  'read5-story': { run: async p => teach4Beat(p, 'comp1', 'tog', 0) },
  'read5-story-pet': { run: async p => teach4Beat(p, 'comp2', 'chk', 0) },
  'read5-pairs': { run: async p => teach4Beat(p, 'vocab1', 'tog', 0) },
  'read5-fix': { run: async p => teach4Beat(p, 'gram1', 'tog', 0) },
  'read5-order': { run: async p => teach4Beat(p, 'sent3', 'tog', 0) },
  'read5-pos': { run: async p => teach4Beat(p, 'gram2', 'exp', 0) },
  'read5-plural': { run: async p => teach4Beat(p, 'gram3', 'tog', 0) },
  // TEACH-5S: the Spanish shape (the el / la sort, say it with me, a word heard, words to pick, the pet's el or la) and the Discover shape (the guess, the look
  // picture, a prediction, the sun and the shade, a reason, the pet's prediction)
  'teach5s-es-sort': { run: async p => teach5Beat(p, 'es_animal1', 'exp', 0) },
  'teach5s-es-name': { run: async p => teach5Beat(p, 'es_food1', 'name', 0) },
  'teach5s-es-with': { run: async p => teach5Beat(p, 'es_food1', 'name', 1) },
  'teach5s-es-hear': { run: async p => teach5Beat(p, 'es_body1', 'tog', 1) },
  'teach5s-es-pick': { run: async p => teach5Beat(p, 'es_house1', 'tog', 2) },
  'teach5s-es-pet': { run: async p => teach5Beat(p, 'es_trans1', 'chk', 0) },
  'teach5s-disc-guess': { run: async p => teach5Beat(p, 'sci_phys1', 'exp', 0) },
  'teach5s-disc-look': { run: async p => teach5Beat(p, 'sci_phys1', 'name', 0) },
  'teach5s-disc-look2': { run: async p => teach5Beat(p, 'sci_life1', 'name', 0) },
  'teach5s-disc-predict': { run: async p => teach5Beat(p, 'sci_life1', 'tog', 1) },
  'teach5s-disc-sun': { run: async p => teach5Beat(p, 'sci_earth1', 'show', 0, 1) },
  'teach5s-disc-why': { run: async p => teach5Beat(p, 'sci_earth1', 'tog', 2) },
  'teach5s-disc-pet': { run: async p => teach5Beat(p, 'sci_life1', 'chk', 0) },
  'report-lessons': { adult: true, run: async p => { await teachReady(p); await p.evaluate(() => { teachSave(); report(); document.querySelector('#rp-teach').scrollIntoView(); }); await p.waitForTimeout(500); } },
  // LS-STOP: the lesson stop on the map (its ticket, Make Ten's practice locked behind it), the start card, the top bar's ticket meter, the
  // end card with its game time
  'lstop-map': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; lstopSave(); pathMap('math', NODES.math[lstopI()].wi); });
    await p.waitForTimeout(800); await p.evaluate(() => document.querySelector(`.lsn[data-ls="${lstopI()}"]`).scrollIntoView({ block: 'center' })); await p.waitForTimeout(300); } },
  // G-PROPS: the map with the job props by the learned lesson stops of Ocean Reef (a 1st grader, stops and lessons passed up to it)
  'props-map': { run: ev(() => { const wi = PATHS.math.worlds.findIndex(w => w.id == 'm_reef'), last = WR.math[wi][1]; S.grade = 1; S.know = {};
    NODES.math.forEach((n, i) => { setSt('math', i, i <= last ? 2 : 0); if (i <= last && LS_STOPS.math.has(nid(n))) S.know[nid(n)] = { s: 2 }; });
    pathMap('math', wi); [...document.querySelectorAll('.lsn.done')].find(e => NODES.math[+e.dataset.ls].wi == wi).scrollIntoView({ block: 'center' }); }) },
  // RC-1 (v188): a fresh 1st grader's math map, opened on their own stop (add2's lesson stop, ringed); the grown-up question (no word of
  // the hold); Grown-ups offering Undo erase; Home with the "can't save" banner
  'rc1-map-g1': { fixture: 'fresh', run: async p => { await p.evaluate(() => { loadSave(null); S.name = 'Sam'; S.grade = 1; migrate(); for (const q in PATHS) S.maps[q] = S.maps[q] || {}; save(); pathMap('math'); });
    await teachReady(p); await p.waitForTimeout(800); } },
  'rc1-gate': { run: ev(() => home()), sheet: async p => { await p.click('#gear'); await p.waitForTimeout(500); return { close: 'escape' }; } },
  'rc1-undo-erase': { adult: true, run: ev(() => { localStorage.setItem(KEY + '-undo', JSON.stringify(S)); localStorage.setItem(BAK.ERASED, KEY + '|new'); grown();
    document.querySelector('#gw-bak').scrollIntoView({ block: 'start' }); }) },
  // owner decisions 2026-11-19: the Grown-ups PIN pad and Forgot PIN?, a child's picture password grid, Grown-ups' game time card
  'rc1-pin-pad': { run: ev(async () => { await partLoad('gate'); PIN.set('2580'); home(); }), sheet: async p => { await p.click('#gear'); await p.waitForTimeout(600); return { close: 'escape' }; } },
  'rc1-pin-forgot': { run: async p => { await p.evaluate(async () => { await partLoad('gate'); PIN.set('2580'); home(); PIN.forgot(() => {}); }); await p.waitForTimeout(700); } },
  'rc1-kids-grid': { run: async p => { await p.evaluate(async () => { await partLoad('gate'); PRF.add(Object.assign(PRF.fresh(), { name: 'Ben' }), false); KPW.set('p2', ['sun', 'sun', 'cake']);
    window.say = window.__a11y.say; PRF.pick(); KPW.ask('p2', () => {}); }); await p.waitForTimeout(700); } },
  'rc1-gametime': { adult: true, run: ev(() => { grown(); document.querySelector('#gw-give').scrollIntoView({ block: 'center' }); }) },
  'rc1-gift-home': { run: ev(() => { pt().gift = 600; home(); }) },
  'rc1-save-banner': { run: ev(() => { SAVE_FAILED = true; SAVE_WARNED = false; home(); }) },
  // RC-2 (v189): Grown-ups naming a Forgot PIN reset; the Give game time row with "learn first" on (the hint under it)
  'rc2-pin-note': { adult: true, run: ev(async () => { await partLoad('gate'); PIN.noteR = Date.now() - 864e5; grown(); }) },
  'rc2-gift-learn': { adult: true, run: ev(() => { ptCfg().need = 10; pt().open = ''; grown(); document.querySelector('#gw-give').scrollIntoView({ block: 'center' }); }) },
  'lstop-start': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; lstopSave(); LS.open('tenf2'); }); await p.waitForTimeout(600); } },
  'lstop-meter': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; lstopSave(); LS.WAKE = 400; LS.start('tenf2', { learn: 1 }); }); await p.waitForTimeout(1500); } },
  'lstop-end': { run: async p => { await teachReady(p); await p.evaluate(() => { window.say = window.__a11y.say; lstopSave();
    const st = LS.make('tenf2', { seed: 4, day: lsDay(), proof: true }); st.caught = true; LS.beat(st, LSB.indexOf('show'));
    for (let k = 0; k < 2; k++) { LS.answer(st, LS.cur(st).q.ans); LS.next(st); } LS.st = st; LS.end(); }); await p.waitForTimeout(2500); } },
  // TEACH-UX: a 1st grader's Remember in add3 with its model up front (the ten frame above the sum) and the beat label in the top bar
  'teachux-rem': { run: async p => { await p.evaluate(() => partsLoad(['teach', 'teach12'])); await p.waitForFunction(() => typeof LS_DRAFTED != 'undefined', null, { timeout: 30000 });
    await p.evaluate(() => { window.say = window.__a11y.say; teachSave(); S.grade = 1; LS.WAKE = 400;
      LS.st = LS.make('add3', { seed: 3, day: lsDay(), learn: 1, rem: ['add2'] }); LS.show(); }); await p.waitForTimeout(1500); } },
  'hill-garage': { run: ev(() => { gtime(); garage(); }) },
  'hill-drive': { run: ev(() => { gtime(); hcStart('meadow'); }), main: '.pedal', sheet: pauseSheet },
  'hill-end': {
    run: async p => { await p.evaluate(() => { gtime(); hcStart('meadow'); }); await p.waitForTimeout(600); await p.evaluate(() => hcEnd('fuel')); await p.waitForTimeout(900); },
    sheet: async () => ({ close: 'enter' }), // the shared end card (an overlay) is already open
  },
  // HERO-HILL-FAIL: a stage drive ended by the empty tank: the Out of gas card with Try again (Play again) and Home
  'hill-fail': {
    run: async p => { await p.evaluate(() => { gtime(); hcStart(0, 0); }); await p.waitForTimeout(600); await p.evaluate(() => hcEnd('fuel')); await p.waitForTimeout(900); },
    sheet: async () => ({ close: 'enter' }),
  },
  // HERO-HILL-GAUGES: a stage drive ended by a broken truck (its own card, Play again and Home); a drive just after a knock (the truck
  // gauge beside the fuel gauge, the pop-up of the knock's cause over the truck)
  'hill-broke': {
    run: async p => { await p.evaluate(() => { gtime(); hcStart(0, 1); }); await p.waitForTimeout(600); await p.evaluate(() => { HC.hp = 0; hcEnd('broke'); }); await p.waitForTimeout(900); },
    sheet: async () => ({ close: 'enter' }),
  },
  'hill-knock': { run: async p => { await p.evaluate(() => { gtime(); hcStart(0, 1); }); await p.waitForTimeout(800); await p.evaluate(() => { HC.air = .8; hcHit(HC, 'bump', 0, true); }); await p.waitForTimeout(300); },
    main: '.pedal', sheet: pauseSheet },
  // HERO-HILL-LONG (owner decision 2026-12-02, longer roads; owner approval 2026-12-02 of the words): the knock's pop with no words once
  // the cause has been told 3 times (S.garage.pw); a 5th grader's Moon road (the longest) driven 40 s in, on the added road; the menu's
  // How to drive lines (the air line, the checkpoint line) in view
  'hill-knock-icon': { run: async p => { await p.evaluate(() => { gtime(); garageS().pw = { spin: 3, bump: 3, tow: 3 }; hcStart(0, 1); }); await p.waitForTimeout(800); await p.evaluate(() => { HC.air = .8; hcHit(HC, 'bump', 0, true); }); await p.waitForTimeout(300); },
    main: '.pedal', sheet: pauseSheet },
  // the words' pop with the truck at the screen's right edge: the words stay on the screen (they wrap at 380 px)
  'hill-knock-edge': { run: async p => { await p.evaluate(() => { gtime(); hcStart(0, 1); }); await p.waitForTimeout(800); await p.evaluate(() => { HC.sx0 = document.getElementById('hcv').width; HC.air = .8; hcHit(HC, 'bump', 0, true); }); await p.waitForTimeout(300); },
    main: '.pedal', sheet: pauseSheet },
  'hill-long': { run: async p => { await p.evaluate(() => { gtime(); S.grade = 5; S.garage = { st: { m5: 7, d5: 7, j5: 7, s5: 7, v5: 7, o1: 7, o2: 7, o3: 7, o4: 7 }, sv: 2, rv: 1 }; hcStart(5, 4); }); await p.waitForTimeout(600);
    await p.evaluate(() => { for (let n = 0; n < 4300 && !HC.over; n++) { hcBot(HC, 'race'); hcStep(HC, 1 / 120); } }); await p.waitForTimeout(700); },
    main: '.pedal', sheet: pauseSheet },
  // the stage tiles of Green Meadow (First Hills' star line: "find the 3 hidden stars", owner approval 2026-12-02)
  'hill-tiles': { run: async p => { await p.evaluate(() => { gtime(); garage(); }); await p.waitForTimeout(500); await p.evaluate(() => { const t = document.querySelector('.hc-stages'); if (t) t.scrollIntoView({ block: 'start' }); }); await p.waitForTimeout(400); } },
  'hill-howto': { run: async p => { await p.evaluate(() => { gtime(); garage(); }); await p.waitForTimeout(500); await p.evaluate(() => { const t = document.querySelector('.hc-tips'); if (t) t.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(400); } },
  // G-HC2: the garage (vehicles, upgrades, paint), a stage's drive in the rain and its end card with stars and missions
  'hill-shop': { run: ev(() => { gtime(); garageS().bolts = 200; hcGarage(); }) },
  'hill-stage': { run: ev(() => { gtime(); hcStart(2, 1); }), main: '.pedal', sheet: pauseSheet },
  // G-FEEL2: a won stage with the next one open ends on the light banner (hill-chain); the full card is the last stage of a world
  'hill-win': {
    run: async p => { await p.evaluate(() => { gtime(); hcStart(0, HC_SPW - 1); }); await p.waitForTimeout(600); await p.evaluate(() => { HC.t = 20; hcWin(); }); await p.waitForTimeout(900); },
    sheet: async () => ({ close: 'enter' }),
  },
  'hill-chain': {
    run: async p => { await p.evaluate(() => { gtime(); hcStart(0, 0); }); await p.waitForTimeout(600); await p.evaluate(() => { HC.t = 20; hcWin(); }); await p.waitForTimeout(400);
      await p.evaluate(() => { const e = document.querySelector('.nv-light'); if (e) e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); }); }, // stays (a touch stops Next)
  },
  'art-menu': { run: ev(() => { gtime(); colorMenu('mandala'); }) },
  // colouring: the picture is the main control (tap a shape); the colour swatches are pickers (48 px)
  'art-page': { run: ev(() => { gtime(); artPage('m:17'); }), sheet: pauseSheet },
  'art-pixel': { run: ev(() => { gtime(); colorPic(CB_PICS[0][0], 'num'); }) },
  // G-ART2: the picture packs (next goal, today's picture), the gallery with its big view, Neon with its Done (a main control, 64 px)
  'art-packs': { run: ev(() => { gtime(); colorMenu('packs'); }) },
  // HERO-ART: the Pixel Art mode (pixel pictures and Block Paint on one page), a number picture as line art
  'art-pixelmenu': { run: ev(() => { gtime(); colorMenu('pixel'); }) },
  'art-shape': { run: ev(() => { gtime(); shapePage('elephant', 'num'); }) },
  'art-gallery': {
    run: ev(() => { gtime(); artDone({ k: 'v', key: 'm:3', n: 'Mandala', d: { p: ['c:#f97316'], s: '#' }, star: true }); colorMenu('gallery'); }),
    sheet: async p => { await p.click('[data-gi]'); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  'art-neon': { run: ev(() => { gtime(); neonDraw(); }), main: '#adone', sheet: pauseSheet },
  // HERO-ART-PLAY: the Challenge path (stars by level), a level being painted (the squares, the stamps, Peek and Done), a missed
  // painting (the why card: the picture beside the child's, the marks with their counts) and a passed one (the three stars' row);
  // -w: the same cards with ART_W2's words (as if approved)
  'art-play': { run: ev(() => { gtime(); S.grade = 3; S.artc = { g: { 2: { s: [7, 3], b: [100, 90] } } }; colorMenu('play'); }) },
  'art-chal': { run: async p => { await p.evaluate(() => { gtime(); S.grade = 3; ACH.start(2, { seed: 7 }); }); await p.waitForTimeout(400); await p.evaluate(() => ACH.hide()); await p.waitForTimeout(300); },
    main: '#achdone', sheet: pauseSheet },
  'art-chal-k': { run: async p => { await p.evaluate(() => { gtime(); S.grade = 0; ACH.start(0, { seed: 7 }); }); await p.waitForTimeout(500); }, main: '#achdone, .ach-c:not(:disabled), .ach-st', sheet: pauseSheet },
  'art-fail': { run: async p => { await p.evaluate(() => { gtime(); S.grade = 3; ACH.start(2, { seed: 7 }); ACH.hide(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { const st = ACH.st; st.P = st.P.map((v, i) => i % 3 ? v : (st.L.T[i] ? 0 : 1)); ACH.check(); }); await p.waitForTimeout(900); }, sheet: async () => ({ close: 'enter' }) },
  'art-end': { run: async p => { await p.evaluate(() => { gtime(); S.grade = 3; ACH.start(2, { seed: 7 }); ACH.hide(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { const st = ACH.st; st.P = st.L.T.slice(); ACH.check(); }); await p.waitForTimeout(900); }, sheet: async () => ({ close: 'enter' }) },
  'art-fail-w': { run: async p => { await p.evaluate(() => { ART_W2 = true; gtime(); S.grade = 3; ACH.start(2, { seed: 7 }); ACH.hide(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { const st = ACH.st; st.P = st.P.map((v, i) => i % 3 ? v : (st.L.T[i] ? 0 : 1)); ACH.check(); }); await p.waitForTimeout(900); }, sheet: async () => ({ close: 'enter' }) },
  'art-end-w': { run: async p => { await p.evaluate(() => { ART_W2 = true; gtime(); S.grade = 3; ACH.start(2, { seed: 7 }); ACH.hide(); }); await p.waitForTimeout(200);
    await p.evaluate(() => { const st = ACH.st; st.P = st.L.T.slice(); ACH.check(); }); await p.waitForTimeout(900); }, sheet: async () => ({ close: 'enter' }) },
  'blocks-menu': { run: ev(() => { gtime(); bbMenu(); }) },
  'blocks-build': {
    run: ev(() => { gtime(); blockBuilder(); }),
    main: '.bb-pal button',
    sheet: async p => { await p.click('#bbmore'); await p.waitForTimeout(500); return { close: 'escape' }; },
  },
  // G-01b: a picture build (the task card with its picture button) and the menu with a gallery picture and every chapter open
  'blocks-pic': { run: ev(() => { gtime(); for (let i = 0; i < 16; i++) bbBP()[BBP[i].id] = 2; blockBuilder(16); }), main: '.bb-pal button', sheet: pauseSheet },
  // HERO-BB-PLAY: a challenge (the task card with its two skill marks, the blocks-left chip, Go!), a failed test (the why card),
  // a passed one (the end card with the three skill marks) and the menu with some challenges won
  'blocks-chal': { run: ev(() => { gtime(); blockBuilder('c:m2'); }), main: '#bbcgo', sheet: pauseSheet },
  'blocks-chal-fail': { run: async p => { await p.evaluate(() => { gtime(); blockBuilder('c:m2'); }); await p.waitForTimeout(400); await p.evaluate(() => BB.chp.go()); await p.waitForTimeout(6000); }, main: '#bbcgo' },
  'blocks-chal-end': { run: async p => { await p.evaluate(() => { gtime(); blockBuilder('c:m1'); }); await p.waitForTimeout(400);
    await p.evaluate(() => { for (const [x, y, z, v] of BB.chal.gem.cells) BB.w[bbI(x, y, z)] = v; BB.chp.changed(); BB.chp.go(); }); await p.waitForTimeout(9000); } },
  'blocks-chal-menu': { run: ev(() => { gtime(); const b = bbS(); b.cx = { m1: 7, m2: 3, m3: 1, m4: 5, m5: 7, b1: 1 }; b.cb = { m1: 3, m2: 6 }; bbMenu(); setTimeout(() => document.querySelector('.bb-csec').scrollIntoView(), 50); }) },
  'blocks-journey': { run: ev(() => { gtime(); for (let i = 0; i < 20; i++) bbBP()[BBP[i].id] = 3; const g = bbGal(); if (!g.length) g.push({ n: 'My Island', d: bbPack(bbGen('island', 7)), t: today() }); bbMenu(); }) },
  'rally-menu': { run: ev(() => { rlSave(); rlMenu(); }) },
  'rally-garage': { run: ev(() => { rlSave(); rlGarage({ k: 'paint', id: 'b' }); }) },
  // G-RALLY2: the menu later (mirror cups open, today's twist, what to save for) and garage level 2 open with a kit tried on
  'rally-menu2': { run: ev(() => { rlSave(); S.rally.cups = { sprout: { best: 1, runs: 1 }, wave: { best: 1, runs: 1 }, frost: { best: 2, runs: 1 }, star: { best: 3, runs: 1 },
    msprout: { best: 2, runs: 1 } }; rlMenu(); }) },
  'rally-garage2': { run: ev(() => { rlSave(); S.rally.spk = 900; S.rally.cups = { msprout: { best: 2, runs: 1 } }; S.rally.trails = { star: 1 }; S.rally.trail = 'star';
    rlGarage({ k: 'kit', id: 'fins' }); }) },
  'rally-race': { run: async p => { await p.evaluate(() => rlSave()); await p.evaluate(() => rlRace('meadow-0')); await p.waitForTimeout(4500); }, main: '.rl-btn', sheet: pauseSheet },
  // HERO-RALLY-PLAY: a race finished off the podium (the road map with the mistakes, what each cost, how far ahead the podium was) and
  // one won (the three stars' reasons: the podium, a clean race, the clock)
  'rally-fail': { run: async p => { await p.evaluate(() => { rlSave(); rlRace('meadow-0'); }); await p.waitForTimeout(4500);
    await p.evaluate(() => { const st = RL.st; st.np.mk.push([120, 'off'], [300, 'spin'], [520, 'wall']); Object.assign(st.np.loss, { off: 2.3, spin: 1.4, wall: .6 }); st.np.bumps = 3;
      for (const c of st.cars) { c.d = st.fin + 50; c.fin = st.rt - 1; } st.P.d = st.fin - 20; }); await p.waitForTimeout(3500); } },
  'rally-end': { run: async p => { await p.evaluate(() => { rlSave(); rlRace('meadow-0'); }); await p.waitForTimeout(4500);
    await p.evaluate(() => { const st = RL.st; for (const c of st.cars) c.d = 0; st.P.d = st.fin - 20; }); await p.waitForTimeout(3500); } },
  'snack-menu': { run: ev(() => { snSave(); snMenu(); }) },
  'snack-day': { run: async p => { await p.evaluate(() => snSave()); await p.evaluate(() => snDay()); await p.waitForTimeout(2500); }, main: '.sn-fb, .sn-serve, .sn-undo', sheet: pauseSheet },
  'snack-shop': { run: ev(() => { snSave(); snShop('lettuce'); }) },
  // HERO-SNACK-PLAY: a day that closed early (the mistakes in pictures: a wrong plate, a customer who waited too long, wrong change) and
  // a day passed with the three stars' reasons; with the new words (SNACK_W2)
  // owner decision 2026-12-07 (Snack Stand words approved): the cards are checked with the live words by default (SNACKWORDS=0: words off)
  'snack-fail': { run: async p => { await p.evaluate(w => { snSave(); SNACK_W2 = w; S.snack.mode = 'calm'; snDay(); }, process.env.SNACKWORDS != '0'); await p.waitForTimeout(1500);
    await p.evaluate(() => { const st = SN.st, N = st.np; N.mk = [{ k: 'wrong', who: 'cat', order: ['van', 'van', 'van', 'apple'], mx: { van: '2+1' }, plate: ['van', 'van', 'straw', 'apple'], missing: ['van'], extra: ['straw'] },
      { k: 'slow', who: 'dog', order: ['bread', 'cheese', 'bread', 'orange'], mx: null }, { k: 'change', who: 'fox', order: ['cookie', 'apple'], mx: null, sum: 4, change: 3, price: 7, paid: 10 }];
      N.miss = N.lives; N.fail = 1; st.done = true; st.served = 4; snClose(); }); await p.waitForTimeout(3500); } },
  'snack-end': { run: async p => { await p.evaluate(w => { snSave(); SNACK_W2 = w; S.snack.mode = 'calm'; S.snack.bd = { park: 10 }; snDay(); }, process.env.SNACKWORDS != '0'); await p.waitForTimeout(1500);
    await p.evaluate(() => { const st = SN.st, N = st.np; N.miss = 1; N.mk = [{ k: 'wrong', who: 'cat', order: ['van', 'van', 'choc'], mx: null, plate: ['van', 'choc'], missing: ['van'], extra: [] }];
      st.served = st.n; N.fast = st.n - 1; st.coins = 31; st.done = true; snClose(); }); await p.waitForTimeout(3500); } },
  // G-04a2: the recipe book and the café journey in the shop (8 days played opens it)
  'snack-book': { run: ev(() => { snSave(); S.snack.book = { cheesy: 2, jamtoast: 1 }; snBook(); }) },
  'snack-cafe': { run: ev(() => { snSave(); S.snack.days = 8; S.snack.coins = 400; S.snack.cafe = { cart: 1 }; snShop('c:lights'); }) },
  // G-MOVES (v188): the new move's card (once, over a menu), each game's boss screen (GH.boss), the rival run with the Hop button, the
  // chef's taste test with the Star serve button, the champion race with the Drift button, Bea's mirror build, the sky race's Dash
  // HERO-XGAME: the Game Room's challenge strip (two done, the third to do), the collection book's three pages, a Pre-K child's book
  // (pictures only, 96 px targets) and the unlock moment (a sheet); -w: XG_W1's words on (as if approved)
  'game-xg-hub': { run: ev(() => { S.grade = 3; xgFill(1); xgSeen(); const d = xgToday(); xgRun(d.c[0][0], 7); xgRun(d.c[1][0], 7); gameRoom(); }) },
  'game-xg-hub-w': { run: ev(() => { XG_W1 = true; S.grade = 3; xgFill(1); xgSeen(); const d = xgToday(); xgRun(d.c[0][0], 7); gameRoom(); }) },
  'game-xg-book': { run: ev(() => { S.grade = 3; xgFill(2); xgSeen(); XG.book('prize'); }) },
  'game-xg-book-w': { run: ev(() => { XG_W1 = true; S.grade = 3; xgFill(1); xgSeen(); XG.book('prize'); }) },
  'game-xg-games': { run: ev(() => { XG_W1 = true; S.grade = 3; xgFill(2); xgSeen(); XG.book('games'); }) },
  'game-xg-days': { run: ev(() => { XG_W1 = true; S.grade = 3; xgFill(2); xgSeen(); const d = xgToday(); xgRun(d.c[0][0], 7); XG.book('days'); }) },
  'game-xg-book-k': { run: ev(() => { S.grade = -1; xgFill(1); xgSeen(); XG.book('prize'); }) },
  'game-xg-moment': { run: ev(() => { S.grade = 3; xgFill(1); xgS().seen = {}; gameRoom(); }), sheet: async () => ({ close: 'enter' }) },
  'game-xg-moment-w': { run: ev(() => { XG_W1 = true; S.grade = 3; xgFill(2); xgS().seen = {}; gameRoom(); }), sheet: async () => ({ close: 'enter' }) },
  'game-move': { run: ev(() => { gtime(); S.garage = { st: { m1: 7, m2: 7 } }; garage(); }) }, // the Hop's card at the top of the menu
  'hill-boss': { run: ev(() => { gtime(); S.garage = { st: { m5: 1 } }; hcBossMenu(0); }), main: '#gbgo' },
  'hill-race': { run: ev(() => { gtime(); S.garage = { st: { m1: 7, m2: 7, m5: 7 } }; hcStart(0, null, null, true); }), main: '.pedal, #hchop', sheet: pauseSheet },
  'rally-boss': { run: ev(() => { rlSave(); S.rally.cups = { sprout: { best: 1, runs: 1 } }; S.rally.bs = { sprout: { n: 2, w: 1 } }; rlChampMenu(0); }), main: '#gbgo' },
  'rally-champ': { run: async p => { await p.evaluate(() => { rlSave(); S.rally.races = 5; S.rally.cups = { sprout: { best: 1, runs: 1 } }; rlRace('meadow-1', { champ: 0 }); }); await p.waitForTimeout(4500); },
    main: '.rl-btn', sheet: pauseSheet },
  'snack-boss': { run: ev(() => { snSave(); S.snack.stars = { park: 2 }; S.snack.place = 'park'; snChefMenu(); }), main: '#gbgo' },
  'snack-chef': { run: async p => { await p.evaluate(() => { snSave(); S.snack.days = 2; S.snack.stars = { park: 2 }; S.snack.place = 'park'; S.snack.mode = 'calm'; snDay({ chef: true }); });
    await p.waitForTimeout(2500); }, main: '.sn-fb, .sn-serve, .sn-undo, .sn-star', sheet: pauseSheet },
  'game-hop-boss': { run: ev(() => { gtime(); const best = {}; for (const c of HOP_COURSES.slice(0, 6)) best[c.id] = 60000; S.hop = { mode: 'one', best, runs: 6 }; hopBossMenu(0); }), main: '#gbgo' },
  'game-hop-race': { run: async p => { await p.evaluate(() => { gtime(); const best = {}; for (const c of HOP_COURSES.slice(0, 6)) best[c.id] = 60000; S.hop = { mode: 'one', best, runs: 6 };
    hopPlay(HOP_COURSES[5].id, null, true); }); await p.waitForTimeout(2500); }, main: '.hp-btn', sheet: pauseSheet },
  // HERO-HOP-PLAY: the menu (stars by skill), a course with the run bar (balloons, the fog), a run that failed (the why in pictures),
  // the flag with the three stars' row
  'game-hop-menu': { run: ev(() => { gtime(); S.hop = { mode: 'one', best: { m1: 50000 }, stars: { m1: 7 }, runs: 2 }; hopMenu(0); }) },
  'game-hop-course': { run: async p => { await p.evaluate(() => { gtime(); S.hop = { mode: 'one', runs: 1 }; hopPlay('m2'); }); await p.waitForTimeout(2500); }, main: '.hp-btn', sheet: pauseSheet },
  'game-hop-fail': { run: async p => { await p.evaluate(() => { gtime(); S.hop = { mode: 'one', runs: 1 }; hopPlay('m2'); }); await p.waitForTimeout(1500);
    await p.keyboard.press('Space'); await p.waitForTimeout(1500); // the course waits for the first move (R9 fix 7): a run can only fail once it has started
    await p.evaluate(() => hopFailNow('fog')); await p.waitForTimeout(2500); } },
  'game-hop-end': { run: async p => { await p.evaluate(() => { gtime(); S.hop = { mode: 'one', runs: 1 }; hopPlay('m1'); }); await p.waitForTimeout(1500);
    await p.evaluate(() => { const st = HP.st; st.stars = 7; st.t = 30; st.done = true; hopFinish(); }); await p.waitForTimeout(1500); } },
  'blocks-boss': { run: ev(() => { gtime(); for (let i = 0; i < 6; i++) bbBP()[BBP[i].id] = 2; bbBossMenu(0); }), main: '#gbgo' },
  'blocks-mirror': { run: ev(() => { gtime(); for (let i = 0; i < 6; i++) bbBP()[BBP[i].id] = 2; blockBuilder('boss0'); }), main: '.bb-pal button', sheet: pauseSheet },
  // MATH-GAPS (part mgap, MG_W1 on): a two-question round of each new kind on its real generator (the first two questions whose label
  // matches), answered wrong then right by answerAct: true/false, sort, the balance and the tape (make), the bar pictures, the area model
  // (a tap on a part, and the sum), the hundred grid (make), the percent choice, the double number line (a number, and a tap on a spot)
  ...Object.fromEntries([['mg-tf', 'eqs', 1, 'choice', '^eqs tf'], ['mg-sort', 'eqs', 2, 'sort', ''], ['mg-bal', 'eqs', 1, 'make', ''], ['mg-bal3', 'eqs', 3, 'num', 'bal3'],
    ['mg-tape', 'tmul', 1, 'make', ''], ['mg-pick', 'tmul', 1, 'choice', 'pick'], ['mg-times', 'tmul', 2, 'num', 'times'], ['mg-area-tap', 'amod', 1, 'tap', ''],
    ['mg-area-sum', 'amod', 2, 'num', 'total'], ['mg-grid', 'hgrid', 1, 'make', ''], ['mg-pct', 'hgrid', 2, 'choice', 'frac'], ['mg-dnl', 'dnl', 1, 'num', 'miss'],
    ['mg-dnl-tap', 'dnl', 2, 'tap', '']].map(([id, sk, lv, kind, re]) => [id, { act: id == 'mg-tf' ? undefined : answerAct, run: async p => { // mg-tf: two choices get one try (TEACH-1, twoWay), so no wrong-then-right act
    await p.evaluate(async ([sk, lv, kind, re]) => {
      MG_W1 = true; await partLoad('mgap'); mgApply();
      const qs = [], R = new RegExp(re);
      for (let s = 1; s < 3000 && qs.length < 2; s++) { const q = genQ(sk, lv, s); if (q.kind == kind && R.test(q.label) && !qs.some(x => x.label == q.label)) qs.push(q); }
      G = newG({ sk, mix: true, n: 2, pool: qs });
      next();
    }, [sk, lv, kind, re]);
    await p.waitForTimeout(600);
  } }])),
  // BLEND (part blend, BLEND_W1 on, owner approved 2026-12-08): blending (hear the sounds, tap the picture; Pre-K), counting the sounds
  // (K) and the sound tiles in order (1st), on the real generator; b and c answered wrong then right by answerAct
  ...Object.fromEntries([['blend-b', 1, 'b'], ['blend-c', 2, 'c'], ['blend-t', 3, 't']].map(([id, lv, m]) => [id, { act: m == 't' ? undefined : answerAct, run: async p => {
    await p.evaluate(async ([lv, m]) => {
      BLEND_W1 = true; await partLoad('blend'); blApply(); S.grade = lv < 3 ? 0 : 1;
      const qs = [];
      for (let s = 1; s < 3000 && qs.length < 2; s++) { const q = genQ('blend', lv, s); if (q.blm == m && !qs.some(x => x.label == q.label)) qs.push(q); }
      G = newG({ sk: 'blend', mix: true, n: 2, pool: qs });
      next();
    }, [lv, m]);
    await p.waitForTimeout(600);
  } }])),
  // ESVOW (part esvow, ESVOW_W1 on, owner approved 2026-12-10): Las Vocales for a K child: the cards, then hear the word (tap the letter)
  // and see the letter (tap the picture), on the real generator; the questions answered wrong then right by answerAct
  'esvow-cards': { run: async p => { await p.evaluate(async () => { await partLoad('esvow'); S.grade = 0; esRefit(); S.unlockAll = true; open('es', NODES.es.findIndex(n => nid(n) == 'esvow1')); }); await p.waitForTimeout(600); } },
  ...Object.fromEntries([['esvow-a', 'a'], ['esvow-b', 'b']].map(([id, m]) => [id, { act: answerAct, run: async p => {
    await p.evaluate(async m => {
      await partLoad('esvow'); S.grade = 0; esRefit();
      const qs = [];
      for (let s = 1; s < 3000 && qs.length < 2; s++) { const q = genQ('esvow', 1, s); if (q.esv.m == m && !qs.some(x => x.label == q.label)) qs.push(q); }
      G = newG({ sk: 'esvow', mix: true, n: 2, pool: qs });
      next();
    }, m);
    await p.waitForTimeout(600);
  } }])),
  // ESLET (part esvow, owner decision 2026-12-10): Letras y Sonidos and Más Letras for a 1st grader: the cards of each, then both questions
  ...Object.fromEntries(['eslet', 'esmas'].map(sk => [sk + '-cards', { run: async p => { await p.evaluate(async sk => { await partLoad('esvow'); S.grade = 1; esRefit(); S.unlockAll = true; open('es', NODES.es.findIndex(n => nid(n) == sk + '1')); }, sk); await p.waitForTimeout(600); } }])),
  ...Object.fromEntries([['eslet', 'a'], ['eslet', 'b'], ['esmas', 'a'], ['esmas', 'b']].map(([sk, m]) => [sk + '-' + m, { act: answerAct, run: async p => {
    await p.evaluate(async ([sk, m]) => {
      await partLoad('esvow'); S.grade = 1; esRefit();
      const qs = [];
      for (let s = 1; s < 3000 && qs.length < 2; s++) { const q = genQ(sk, 1, s); if (q.esv.m == m && !qs.some(x => x.label == q.label)) qs.push(q); }
      G = newG({ sk, mix: true, n: 2, pool: qs });
      next();
    }, [sk, m]);
    await p.waitForTimeout(600);
  } }])),
  'game-timeup': {
    run: async p => { await p.evaluate(() => { gtime(); artPage('m:17'); }); await p.waitForTimeout(600); await p.evaluate(() => timeUpOverlay()); await p.waitForTimeout(900); },
    sheet: async () => ({ close: 'enter' }),
  },
  // POLISH (2026-12-08): K questions whose emoji pictures are now drawings (Living Things, Sky and Earth, Spanish feelings and house) and
  // whose answer buttons are 96 px, also at 1024x768; the Pre-K balance tipped (its pans on the beam ends); the Game Room for a K child and
  // at 1024x768 (the ticket under the fair on phones, the compact challenge strip on short landscape screens)
  ...Object.fromEntries([['k-life-pic', 'disc', 'sci_life', 'daisy|goldfish|snake|eyes'], ['k-sky-pic', 'disc', 'sci_earth', 'rain|wind'],
    ['k-es-feel-pic', 'es', 'es_feel', 'pics'], ['k-es-house-pic', 'es', 'es_house', 'cocina'], ['k-count-768', 'math', 'cnt', '']].map(([id, p, sk, re]) => [id, {
    ...(id == 'k-count-768' ? { sizes: [[1024, 768]] } : {}), act: answerAct,
    run: async pg => {
      await pg.evaluate(async ([p, sk, re]) => {
        setGrade(0); window.say = window.__a11y.say; await partLoad('hints'); await partLoad('prekh'); buildNodes(p);
        start(p, NODES[p].findIndex(n => n.sk == sk));
        for (let s = 1; s < 400; s++) { const q = genQ(sk, NODES[p].find(n => n.sk == sk).lv, s); if (!re || new RegExp(re).test(q.label + ' ' + q.kind + ' ' + (q.cls || ''))) { G.q = q; break; } }
        renderQ();
      }, [p, sk, re]);
      await pg.waitForTimeout(600);
    } }])),
  'pk-heavy-go': { run: async pg => {
    await pg.evaluate(async () => {
      setGrade(-1); window.say = window.__a11y.say; await partLoad('hints'); buildNodes('math');
      start('math', NODES.math.findIndex(n => n.sk == 'lsci'));
      let s = 1; G.q = genQ('lsci', 1, s); while (!/^(heavy|light)/.test(G.q.label)) G.q = genQ('lsci', 1, ++s); renderQ();
      document.querySelector('.pkx-sc').classList.add('go');
    });
    await pg.waitForTimeout(1600);
  } },
  'game-xg-hub-k': { run: ev(() => { S.grade = 0; xgFill(1); xgSeen(); const d = xgToday(); xgRun(d.c[0][0], 7); gameRoom(); }) },
  'game-xg-hub-768': { sizes: [[1024, 768]], run: ev(() => { S.grade = 3; xgFill(1); xgSeen(); const d = xgToday(); xgRun(d.c[0][0], 7); gameRoom(); }) },
};
// Game screens: the games' part files may load only when the Game Room opens (P6-02's lazy parts). Open the Game Room first when
// the game code is not there yet and wait for it (and for the hub); with the parts already loaded this does nothing.
// P6-03: GAME_PARTS, not LAZY_PARTS: bt is lazy too but is not the Game Room's (gameRoom() never loads it)
// PERS-01: the hints part (the picker and PERSW) loaded, with the interest drafts' words in PERSW (nothing is reviewed yet)
// STORIES-7: the stories' parts in, the gate on, every stop open, the page's say watched
async function storyReady(p) {
  await p.evaluate(async () => { window.say = window.__a11y.say; STORY7_ON = 1; S.unlockAll = true; await partsLoad(['teach', 'teach12', 'teachrd']); });
  await p.waitForFunction(() => typeof ST7 != 'undefined' && typeof ST7.open == 'function', null, { timeout: 30000 });
}
// ASK-01: the hints part loaded, the question drafts' words in ASKW (nothing is reviewed yet), the Ask button on (ASK_ON), a last mistake
async function askReady(p) {
  await p.evaluate(() => partLoad('hints'));
  await p.waitForFunction(() => typeof askOpen == 'function', null, { timeout: 30000 });
  const W = Object.fromEntries(require('./author.js').askDrafts().filter(x => x.d).map(x => [x.d.id, { q: x.d.q, a: x.d.a }]));
  await p.evaluate(W => { window.say = window.__a11y.say; Object.assign(ASKW, W); ASK_ON = Object.keys(W).length; S.grade = 1;
    const q = genQ('add', 2, 3); ASK_LM = { q, v: String(+q.ans + 1), k: SKEY }; }, W);
}
async function askTap(p) {
  await p.click('.ak-btn');
  await p.waitForSelector('.sheet-bg.on .ak-q', { timeout: 15000 });
  await p.click('.ak-q[data-ask="next"]');
  await p.waitForTimeout(400);
}
async function persReady(p) {
  await p.evaluate(() => partLoad('hints'));
  await p.waitForFunction(() => typeof persPick == 'function', null, { timeout: 30000 });
  const W = Object.fromEntries(require('./author.js').persDrafts().filter(x => x.d).map(x => [x.d.id, { name: x.d.name, pic: x.d.pic, things: x.d.things, st: x.d.st }]));
  await p.evaluate(W => Object.assign(PERSW, W), W);
}
async function teachReady(p) {
  await p.evaluate(() => partLoad('teach'));
  await p.waitForFunction(() => typeof NB != 'undefined', null, { timeout: 30000 });
}
async function teach12Tog(p, id) {
  const W = Object.fromEntries(require('./author.js').drafts().filter(x => x.d).map(x => [x.d.id, { idea: x.d.idea, beats: x.d.beats, reasons: x.d.reasons, home: x.d.home }]));
  await p.evaluate(() => partsLoad(['teach', 'teach12']));
  await p.waitForFunction(() => typeof LS_DRAFTED != 'undefined', null, { timeout: 30000 });
  await p.evaluate(([id, w]) => { window.say = window.__a11y.say; teachSave(); if (!LESSONS[id]) lsEnable(id, w); LS.WAKE = 400;
    const st = LS.make(id, { seed: 5, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf('tog')); LS.st = st; LS.show(); }, [id, W[id]]);
  await p.waitForTimeout(1500);
}
// TEACH-3: a grade 3-5 lesson at a beat (k: the item; for Check me, 1 is the fix and 2 the reason from tiles after the pet's slip)
async function teach35Beat(p, id, beat, k, form) {
  await p.evaluate(() => partsLoad(['teach', 'teach12', 'teach35']));
  await p.waitForFunction(() => typeof LS_B35 != 'undefined', null, { timeout: 30000 });
  await p.evaluate(([id, beat, k, form]) => { window.say = window.__a11y.say; teachSave(); S.grade = 4; LS.WAKE = 400; LS.PET_OK = 0;
    let st = null;
    for (let s = 1; s < 60; s++) { st = LS.make(id, { seed: s, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf(beat)); const it = LS.cur(st);
      if (!form || (form == 'mine' ? it.mine : it.steps)) break; }
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; LS.show(); }, [id, beat, k, form]);
  await p.waitForTimeout(1500);
}
// TEACH-6M: a grade 6 lesson at a beat, as a 6th grader (part teach6, after teach35); model: the first item's model (or 'num') wanted, found by seed
async function teach6Beat(p, id, beat, k, model) {
  await p.evaluate(() => partsLoad(['teach', 'teach12', 'teach35', 'teach6']));
  await p.waitForFunction(() => typeof LS_B35 != 'undefined' && typeof ls6mRatio == 'function', null, { timeout: 30000 });
  await p.evaluate(([id, beat, k, model]) => { window.say = window.__a11y.say; teachSave(); S.grade = 6; LS.WAKE = 400; LS.PET_OK = 0;
    let st = null;
    for (let s = 1; s < 80; s++) { st = LS.make(id, { seed: s, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf(beat)); const q = LS.cur(st).q;
      if (model == 'pic') { LS.cur(st).q = LESSONS[id].q(1, mulberry32(s)); break; } // the stage 1 picture with its typed answer
      if ((q.model || q.kind) == model && (model != 'pct' || !!q.m.grid == (id == 'ratio4')) && (model != 'num' || q.pad == 'neg')) break; }
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; LS.show(); }, [id, beat, k, model]);
  await p.waitForTimeout(1500);
}
// MGL: a lesson before a math-gap stop at a beat, as a child of its grade (part mgap and the lesson parts; k: the item, as teach35Beat)
async function mglBeat(p, id, beat, k) {
  await p.evaluate(async () => { MG_W1 = true; await partsLoad(['teach', 'teach12', 'teach35', 'teach6', 'mgap']); if (!MGF) mgApply(); else mglReg(); });
  await p.waitForFunction(id => typeof LESSONS != 'undefined' && !!LESSONS[id], id, { timeout: 30000 });
  await p.evaluate(([id, beat, k]) => { window.say = window.__a11y.say; teachSave(); S.grade = LESSONS[id].g; LS.WAKE = 400; LS.PET_OK = 0;
    const st = LS.make(id, { seed: 5, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf(beat));
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; LS.show(); }, [id, beat, k]);
  await p.waitForTimeout(1500);
}
// TEACH-4: a reading or Pre-K lesson at a beat (k: the item; in Check me, 1 is the fix after the pet's mistake)
async function teach4Beat(p, id, beat, k, g) {
  await p.evaluate(() => partsLoad(['teach', 'teach12', 'teachrd']));
  await p.waitForFunction(() => typeof LS_B4 != 'undefined', null, { timeout: 30000 });
  await p.evaluate(([id, beat, k, g]) => { window.say = window.__a11y.say; teachSave(); S.grade = g != null ? g : LESSONS[id].g; LS.WAKE = 400; LS.PET_OK = 0;
    const st = LS.make(id, { seed: 3, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf(beat));
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; LS.show(); }, [id, beat, k, g]);
  await p.waitForTimeout(1500);
}
// PREK-LESSON: a lesson as a Pre-K (-1) or K (0) child, run with right answers up to the beat wanted (its k-th item)
async function prekLesson(p, id, g, beat, k) {
  await p.evaluate(() => partsLoad(['teach', 'teach12', 'teachrd', 'hints']));
  await p.waitForFunction(() => typeof LS_B4 != 'undefined' && typeof pkWire == 'function', null, { timeout: 30000 });
  await p.evaluate(([id, g, beat, k]) => { window.say = window.__a11y.say; teachSave(); S.grade = g; LS.WAKE = 400; LS.PET_OK = 0;
    const st = LS.make(id, { seed: 3, day: lsDay(), learn: 1, proof: true });
    for (let n = 0; n < 30 && !st.done && LSB[st.b] != beat; n++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : it.m == 'say' ? 'ok' : lsRight(it.q)); LS.next(st); }
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; if (beat == 'name') LS.go = () => {}; LS.show(); }, [id, g, beat, k]); // Watch goes on by itself after its line: held for the scan
  await p.waitForSelector('#lsplay.pkm, #lsplay.kkm', { timeout: 10000 });
  await p.waitForTimeout(1500);
}
// PREK-LESSON: a practice round of a Pre-K (-1) or K (0) child (start() waits for the part hints)
async function prekRound(p, g, sk, lv) {
  await p.evaluate(([g, sk, lv]) => { window.say = window.__a11y.say; S.grade = g; S.unlockAll = true; start('math', NODES.math.findIndex(n => n.sk == sk && n.lv == lv)); }, [g, sk, lv]);
  await p.waitForSelector('.play.qs.pkm, .play.qs.kkm', { timeout: 15000 });
  await p.waitForTimeout(500);
}
// TEACH-5S: a beat of a Spanish or Discover lesson (part teaches, after teachrd); seed: a seed that draws the item wanted
async function teach5Beat(p, id, beat, k, seed) {
  await p.evaluate(() => partsLoad(['teach', 'teach12', 'teachrd', 'teaches']));
  await p.waitForFunction(() => typeof LS_B5 != 'undefined', null, { timeout: 30000 });
  await p.evaluate(([id, beat, k, seed]) => { window.say = window.__a11y.say; teachSave(); S.grade = Math.max(0, LESSONS[id].g); LS.WAKE = 400; LS.PET_OK = 0;
    const st = LS.make(id, { seed: seed || 3, day: lsDay() }); st.pre = [true, false]; LS.beat(st, LSB.indexOf(beat));
    if (beat == 'name' && !Object.keys(st.ctx).length) { st.exp = st.L.exp(st.r); Object.assign(st.ctx, st.exp.react(lsRight(st.exp.q)).ctx); LS.beat(st, LSB.indexOf('name')); }
    for (let i = 0; i < k; i++) { const it = LS.cur(st); LS.answer(st, it.m == 'judge' ? '0' : it.m == 'say' ? 'ok' : lsRight(it.q)); LS.next(st); }
    LS.PET_OK = .25; LS.st = st; LS.show(); }, [id, beat, k, seed]);
  await p.waitForTimeout(1500);
}
async function gamesReady(p) {
  const need = await p.evaluate(() => typeof GH == 'undefined' || !GAME_PARTS.every(partReady));
  if (!need) return;
  await p.evaluate(() => { gtime(); gameRoom(); });
  await p.waitForFunction(() => typeof GH != 'undefined' && GAME_PARTS.every(partReady), null, { timeout: 30000 });
}
for (const [n, sc] of Object.entries(SCREENS)) {
  if (!/^(gameroom|hill-|art-|blocks-|rally-|snack-|game-)/.test(n)) continue;
  const run = sc.run;
  sc.run = async p => { await gamesReady(p); await run(p); };
}
SCREENS.gameroom.run = async p => { await gamesReady(p); await p.evaluate(() => { gtime(); gameRoom(); }); await p.waitForSelector('.gh-card'); await p.waitForTimeout(400); };

const NAMED = ['setup', 'home', 'map', 'math-question', 'read-question', 'es-question', 'reward', 'shop', 'care', 'gameroom', 'bt-sudoku', 'grown'];

// ---- in-page helpers (installed before the app's code runs) ------------------------------------------------------------
function pageInit() {
  const A = window.__a11y = { sounds: [], said: [], muts: [], marks: {} };
  // count every element that gets a press listener
  const orig = EventTarget.prototype.addEventListener;
  const PRESS = /^(click|pointerdown|pointerup|mousedown|mouseup|touchstart|touchend)$/;
  EventTarget.prototype.addEventListener = function (type, fn, o) {
    if (PRESS.test(type) && this instanceof Element) this.__press = true;
    return orig.call(this, type, fn, o);
  };
  A.now = () => performance.now();
  // helpers the screens' run functions call in the page
  window.gtime = () => { S.pt = { bank: 1200, day: today(), used: 0 }; };
  // PLAY-01: the Play app's free sample with a mocked Google Play billing (the price comes from getDetails)
  window.playMock = () => {
    const svc = { getDetails: async ids => ids.map(id => ({ itemId: id, price: { currency: 'USD', value: '9.99' } })), listPurchases: async () => [] };
    window.getDigitalGoodsService = async () => svc;
    PLAY.st = { v: 1, on: 1, own: 0 }; PLAY.write(); PLAY.read(); PLAY.priceT = '';
  };
  window.rlSave = () => { gtime(); const r = rlS(); r.spk = 130; r.stars = { 'meadow-0': 3 }; save(); };
  // HERO-XGAME: some stars by skill in every game (k 1: a few, 2: more), for the challenge strip, the book and the unlock moment
  window.xgFill = k => { gtime(); const n = [0, 3, 9][k];
    const gs = garageS(); gs.st = {}; HC_ST.flat().slice(0, n).forEach((s, i) => { gs.st[s[0]] = i % 3 ? 7 : 3; });
    const r = hopS(); r.rv = 2; r.sk = {}; HOP_COURSES.slice(0, n).forEach((c, i) => { r.sk[c.id] = i % 2 ? 7 : 5; r.best[c.id] = 30000; });
    const bb = bbcS(); bb.cx = {}; BBC_IDS.slice(0, n).forEach((id, i) => { bb.cx[id] = i % 2 ? 7 : 1; });
    const rl = rlS(); rl.sk = {}; rl.stars = {}; RL_ALL.slice(0, n).forEach(t => { rl.sk[t] = 7; rl.stars[t] = 3; });
    const sn = snS(); sn.sk = {}; sn.stars = {}; SN_PLACES.slice(0, k == 2 ? 6 : 0).forEach((q, i) => { sn.sk[q.id] = i % 2 ? 7 : 3; sn.stars[q.id] = i % 2 ? 3 : 2; });
    save(); };
  window.xgSeen = () => { xgS().seen = Object.fromEntries(xgPrizes(xgAll()).map(q => [q.id, 1])); };
  window.snSave = () => { gtime(); S.grade = 3; const r = snS(); r.coins = 80; r.days = 2; save(); };
  A.mark = k => { A.marks[k] = A.now(); };
  // TEACH-2: a Kindergartner with two ideas learned (one kept) and a misconception held on Add to 5, for the notebook and the report
  window.lstopI = () => NODES.math.findIndex(n => nid(n) === 'tenf2');
  window.lstopSave = () => { S.grade = 0; S.know = {}; S.lsPay = {}; delete S.lsOpen; delete S.les; const i = lstopI(); for (let j = 0; j < NODES.math.length; j++) setSt('math', j, j < i ? 2 : 0); save(); };
  window.teachSave = () => { const d = STRK.idx(today()); S.grade = 0;
    S.know = { tenf2: { s: 2, n: 1, lv: [[1, 1], [1, 1], [1, 1]], b: {}, box: 0, due: d + 2, d: d - 1, last: d - 1, note: { a: 7, b: 3 } },
      tenf3: { s: 3, n: 1, lv: [[1, 1], [0, 0], [1, 1]], b: {}, box: 1, due: d + 5, d: d - 8, last: d - 3, k: d - 3 },
      add4: { s: 1, n: 2, lv: [[1, 2], [0, 2], [0, 1]], b: { op: 3 }, box: 0, due: 0, w: [['op', 'add4 3', d], ['op', 'add4 4', d], ['op', 'add4 4', d]] } };
    S.lm = [['tenf2', d - 1, 1, 2, 2, 2, 0], ['add4', d, 0, 2, 1, 2, 0]]; S.tq = 'Ask them: "How many more make 10?"'; save(); };
  // PARENT-11: a week of play for the Parent corner: two math stops passed this week, a reading stop mastered, a lesson. No S.log (the
  // minutes line; the report card's minutes-per-day chart has its own screen, report-chart)
  window.parentWeek = () => { const n = STRK.idx(today()); S.name = 'Ava'; S.grade = 3;
    S.mast = { add1: { n: 30, p: .95, ms: 5000, d: 3, last: n, md: n - 2 }, frac2: { n: 12, p: .8, ms: 6000, d: 2, last: n - 1, md: -1 }, sight1: { n: 25, p: .92, ms: 4000, d: 4, last: n - 1, md: n - 6 } };
    S.maps.math.add1 = 3; S.maps.math.frac2 = 2; S.maps.read.sight1 = 3; S.lm = [['add1', n - 3, 1, 2, 2, 2, 0]]; S.know = { add1: { s: 2 } }; save(); };
  A.say = (t) => { A.said.push({ t: String(t || ''), at: A.now() }); };
  // CHECK-IN: make a passed math stop (skill sk, level 1; add by default) ready for a check-in; returns its index on the math map
  window.chkReady = (sk = 'add') => { const i = NODES.math.findIndex(n => n.sk == sk && n.lv == 1), k = nid(NODES.math[i]); S.maps.math[k] = Math.max(1, S.maps.math[k] || 0);
    S.mast = S.mast || {}; S.mast[k] = { n: 14, p: .9, ms: 4000, d: 2, last: mastDay() }; return i; };
  // wrap the sound functions once the app has loaded (called from node)
  A.wrapSound = () => {
    const log = k => A.sounds.push({ k, at: A.now() });
    if (typeof SFX == 'object') for (const k of Object.keys(SFX)) { const f = SFX[k]; SFX[k] = (...a) => { log('SFX.' + k); return f(...a); }; }
    for (const g of ['tone', 'noise', 'playClip']) {
      const f = window[g];
      if (typeof f == 'function') window[g] = (...a) => { log(g); return f(...a); };
    }
    const sy = window.say;
    window.say = (t, ...a) => { A.said.push({ t: String(t || ''), at: A.now() }); try { return sy(t, ...a); } catch (e) {} };
    new MutationObserver(ms => { if (ms.length) A.muts.push(A.now()); })
      .observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  };
}

// The static scan of one screen (runs in the page). o: {adult, main, allow}
function pageScan(o) {
  const out = [];
  const fail = (rule, el, msg) => out.push({ rule, what: el ? desc(el) : '', msg });
  const info = [];
  const vw = innerWidth, vh = innerHeight;
  function desc(el) {
    if (!el || !el.tagName) return String(el);
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const c = typeof el.className == 'string' ? el.className : (el.getAttribute('class') || '');
    if (c.trim()) s += '.' + c.trim().split(/\s+/).slice(0, 3).join('.');
    for (const a of ['data-i', 'data-k', 'data-p', 'data-v', 'data-go', 'data-md', 'data-f']) if (el.hasAttribute(a)) s += `[${a}="${el.getAttribute(a).slice(0, 12)}"]`;
    const t = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24);
    return t ? s + ' "' + t + '"' : s;
  }
  const hiddenUp = el => {
    for (let e = el; e && e.nodeType == 1; e = e.parentElement) {
      if (e.getAttribute('aria-hidden') == 'true' || e.inert) return true;
      const cs = getComputedStyle(e);
      if (cs.display == 'none' || cs.visibility == 'hidden' || +cs.opacity < 0.05) return true;
    }
    return false;
  };
  const shown = el => {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    for (let e = el; e && e.nodeType == 1; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display == 'none' || cs.visibility == 'hidden' || +cs.opacity < 0.05) return false;
    }
    return true;
  };
  // the box a person can hit: inside a scrolling or clipping parent only what lies in it (if any of it does)
  const NATIVE = 'button,a[href],input:not([type=hidden]),select,textarea,summary,[role=button],[role=switch],[role=checkbox],[role=tab],[role=link],[role=radio],[role=menuitem],[role=option],[role=slider],[tabindex]:not([tabindex="-1"])';
  const all = [...document.querySelectorAll('body *')];
  const tappable = new Set();
  for (const el of all) {
    if (el.closest('svg') && el.tagName.toLowerCase() != 'svg') {
      // parts of a drawing: only if they have their own handler
      if (!(el.__press || el.onclick || el.onpointerdown)) continue;
    }
    let t = el.matches(NATIVE) || el.__press || el.onclick || el.onpointerdown || el.onpointerup || el.ontouchstart || el.onmousedown;
    if (!t) {
      const cs = getComputedStyle(el);
      if (cs.cursor == 'pointer' && (!el.parentElement || getComputedStyle(el.parentElement).cursor != 'pointer')) t = true;
    }
    if (!t) continue;
    if (el === document.body || el.id == 'app') continue;
    if (el.disabled && el.matches('input[type=range]')) continue;
    tappable.add(el);
  }
  const targets = [];
  for (let el of tappable) {
    // an input inside its label: the label is what you hit
    let box = el;
    if (el.matches('input') && el.closest('label')) box = el.closest('label');
    if (el.tagName == 'LABEL' && el.querySelector('input') && tappable.has(el.querySelector('input'))) continue;
    if (!shown(box) || hiddenUp(el) && !el.matches('input')) continue;
    if (getComputedStyle(el).pointerEvents == 'none') continue;
    targets.push([el, box]);
  }
  const mainEls = o.main ? new Set(document.querySelectorAll(o.main)) : new Set();
  if (o.main && !mainEls.size) fail('target', null, 'no main controls found for ' + o.main);
  const isSurface = (el, r) => el.tagName == 'CANVAS' || el.querySelector('canvas') || r.width * r.height > vw * vh / 3;
  for (const [el, box] of targets) {
    const r = box.getBoundingClientRect();
    if (isSurface(el, r)) continue;
    let min = mainEls.has(el) ? 64 : 48, why = '';
    for (const [sel, m, w] of o.allow) if (el.matches(sel)) { min = Math.min(min, m); why = w; }
    const w = Math.round(r.width * 10) / 10, h = Math.round(r.height * 10) / 10;
    if (o.v) info.push(`target ${w}x${h} ${desc(el)}`);
    if (w + 0.5 < min || h + 0.5 < min) fail('target', el, `${w} x ${h} px, needs ${min}${mainEls.has(el) ? ' (main game control)' : ''}`);
  }
  // keys: keyboard reachable
  for (const [el, box] of targets) {
    const r = box.getBoundingClientRect();
    if (isSurface(el, r)) continue;
    const focusable = el.matches('button,a[href],input,select,textarea,summary') || (el.tabIndex >= 0 && el.hasAttribute('tabindex'));
    if (el.matches('label') && el.querySelector('input,button,select')) continue;
    if (!focusable) {
      // a container that hands taps on to the controls inside it (UI.segOn, a grid's own handler) is fine when they are buttons
      if (el.querySelector('button,a[href],input,select,[tabindex]:not([tabindex="-1"])')) continue;
      // an element that only shows a pointer inside a control that is focusable (a part of a button) is fine
      if (el.parentElement && el.parentElement.closest('button,a[href],summary,label,[tabindex]:not([tabindex="-1"])')) continue;
      fail('keys', el, 'tappable but not reachable with the keyboard (not a button and no tabindex)');
    } else if (!el.matches('button,a[href],input,select,textarea,summary') && !el.getAttribute('role')) {
      fail('keys', el, 'focusable element without a role (use a button)');
    }
  }
  // name
  const nameOf = el => {
    const lb = el.getAttribute('aria-labelledby');
    if (lb) return lb.split(/\s+/).map(id => (document.getElementById(id) || {}).textContent || '').join(' ');
    if (el.getAttribute('aria-label')) return el.getAttribute('aria-label');
    if (el.labels && el.labels.length) return [...el.labels].map(l => textOf(l)).join(' ');
    if (el.tagName == 'IMG') return el.alt || '';
    const t = textOf(el);
    if (t.trim()) return t;
    return el.getAttribute('title') || '';
  };
  const textOf = el => {
    let s = '';
    for (const n of el.childNodes) {
      if (n.nodeType == 3) s += n.textContent;
      else if (n.nodeType == 1) {
        if (n.getAttribute('aria-hidden') == 'true') continue;
        if (n.tagName == 'IMG') s += ' ' + (n.alt || '');
        else if (n.tagName.toLowerCase() == 'svg') {
          if (n.getAttribute('aria-label')) s += ' ' + n.getAttribute('aria-label');
          else { const ti = n.querySelector('title'); if (ti) s += ' ' + ti.textContent; }
        } else if (n.getAttribute('aria-label')) s += ' ' + n.getAttribute('aria-label');
        else if (getComputedStyle(n).display != 'none') s += ' ' + textOf(n);
      }
    }
    return s;
  };
  for (const [el] of targets) {
    if (!el.matches(NATIVE)) continue;
    if (el.tagName == 'LABEL') continue;
    const n = nameOf(el).trim();
    if (!/[\p{L}\p{N}]/u.test(n)) fail('name', el, n ? `name "${n}" has no words (emoji or symbol only): add aria-label` : 'no accessible name: add aria-label');
  }
  // text size
  const minText = o.adult ? 14 : 16;
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n; (n = tw.nextNode());) {
    const s = n.textContent;
    if (!/[\p{L}\p{N}]/u.test(s)) continue;
    const el = n.parentElement;
    if (!el || seen.has(el) || /^(SCRIPT|STYLE|TITLE|OPTION)$/.test(el.tagName) || el.closest('title,desc,style,script')) continue;
    seen.add(el);
    if (!shown(el)) continue;
    // letters drawn inside a picture (an icon's digits, a sign in a drawing) are art: allowed when the picture is aria-hidden
    if (el instanceof SVGElement && hiddenUp(el)) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement) {
      const m = el.getScreenCTM && el.getScreenCTM();
      if (m) px *= Math.hypot(m.a, m.b);
    }
    if (o.v && px < minText + 2) info.push(`text ${px.toFixed(1)} ${desc(el)}`);
    if (px + 0.05 < minText) fail('text', el, `text ${px.toFixed(1)} px, needs ${minText}`);
  }
  // images
  for (const el of document.querySelectorAll('img')) if (!el.hasAttribute('alt')) fail('image', el, 'img without alt');
  for (const el of document.querySelectorAll('svg, canvas')) {
    if (el.tagName.toLowerCase() == 'svg' && el.parentElement && el.parentElement.closest('svg')) continue;
    if (!shown(el)) continue;
    let hidden = false;
    for (let e = el; e && e.nodeType == 1; e = e.parentElement) if (e.getAttribute('aria-hidden') == 'true') { hidden = true; break; }
    if (hidden) continue;
    const role = el.getAttribute('role');
    const nm = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || (el.querySelector(':scope > title') || {}).textContent;
    if (role == 'img' && nm) continue;
    fail('image', el, `${el.tagName.toLowerCase()} is neither aria-hidden nor role="img" with a name`);
  }
  for (const el of document.querySelectorAll('[role=img]')) {
    if (!shown(el)) continue;
    if (!(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || (el.querySelector(':scope > title') || {}).textContent))
      fail('image', el, 'role="img" without a name');
  }
  // landmarks and headings
  const mains = [...document.querySelectorAll('main,[role=main]')];
  if (mains.length != 1) fail('landmark', null, `${mains.length} main landmarks (want 1)`);
  // headings of the page, or of the open dialog when one is open (a sheet or an overlay card; the page behind is aria-hidden)
  const dlg = [...document.querySelectorAll('[role=dialog][aria-modal=true]')].filter(d => shown(d) && !hiddenUp(d)).pop();
  const hs = [...(dlg || document).querySelectorAll('h1,h2,h3,h4,h5,h6,[role=heading]')]
    .filter(h => !hiddenUp(h) && (dlg || !h.closest('[role=dialog]')));
  const lv = h => +(h.getAttribute('aria-level') || h.tagName.slice(1) || 2);
  const h1 = hs.filter(h => lv(h) == 1);
  if (dlg) { if (!hs.length) fail('landmark', dlg, 'the open dialog has no heading'); }
  else if (h1.length != 1) fail('landmark', h1[1] || null, `${h1.length} h1 headings (want 1)`);
  let last = dlg ? lv(hs[0] || { getAttribute: () => 1, tagName: 'H1' }) - 1 : 0;
  for (const h of hs) {
    const l = lv(h);
    if (last && l > last + 1) fail('landmark', h, `heading level ${l} after level ${last}`);
    last = l;
  }
  return { fails: out, info };
}

// Focus walk: Tab through the page; returns failures and the list of stops (runs from node, one Tab at a time)
async function focusWalk(p, shotBase) {
  const fails = [];
  const n = await p.evaluate(() => {
    document.activeElement && document.activeElement.blur && document.activeElement.blur();
    const sel = 'button:not([disabled]),a[href],input:not([type=hidden]):not([disabled]),select,textarea,summary,[tabindex]:not([tabindex="-1"])';
    return [...document.querySelectorAll(sel)].filter(e => e.getClientRects().length && getComputedStyle(e).visibility != 'hidden').length;
  });
  const stops = [];
  const max = Math.min(n + 2, 90);
  for (let i = 0; i < max; i++) {
    await p.keyboard.press('Tab');
    await p.waitForTimeout(60); // let the focus scroll settle
    const r = await p.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const desc = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className == 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 3).join('.') : '') +
        ((e.getAttribute('aria-label') || e.textContent || '').trim() ? ' "' + (e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 20) + '"' : '');
      // the element that draws the ring: an input inside a switch label draws it on its label's track (.sw) or the label
      let ring = el;
      const cs0 = getComputedStyle(el);
      if ((+cs0.opacity < 0.05 || el.getBoundingClientRect().width < 2) && el.closest('label')) {
        const l = el.closest('label');
        ring = l.querySelector('.sw') || l;
      }
      const cs = getComputedStyle(ring);
      const ow = parseFloat(cs.outlineWidth) || 0;
      const transparent = /rgba\([^)]*,\s*0\)$/.test(cs.outlineColor) || cs.outlineColor == 'transparent';
      const has = cs.outlineStyle != 'none' && ow >= 2 && !transparent;
      const fv = el.matches(':focus-visible');
      // clipped: the ring box must lie inside every clipping parent (1 px tolerance)
      const off = parseFloat(cs.outlineOffset) || 0, R = ring.getBoundingClientRect();
      const box = { l: R.left - off - ow, t: R.top - off - ow, r: R.right + off + ow, b: R.bottom + off + ow };
      let clip = '';
      for (let e = ring.parentElement; e && e !== document.body; e = e.parentElement) {
        const c = getComputedStyle(e);
        if (c.overflowX == 'visible' && c.overflowY == 'visible' && c.clipPath == 'none') continue;
        const q = e.getBoundingClientRect();
        const cut = Math.max(q.left - box.l, q.top - box.t, box.r - q.right, box.b - q.bottom);
        if (cut > ow / 2 + 1) { clip = `${Math.round(cut)} px cut by ${desc(e)}`; break; }
      }
      const ins = innerWidth, inh = innerHeight;
      const onScreen = R.right > 0 && R.bottom > 0 && R.left < ins && R.top < inh;
      return { d: desc(el), has, fv, clip, onScreen, ow, style: cs.outlineStyle, color: cs.outlineColor, x: R.left, y: R.top };
    });
    if (!r) continue;
    if (stops.length && stops[0].d == r.d && i > 1) break; // came round
    stops.push(r);
    if (!r.has) fail_('focus', r.d, `no visible focus ring (outline ${r.style} ${r.ow}px ${r.color})`);
    else if (r.clip) fail_('focus', r.d, 'focus ring cut off: ' + r.clip);
    if (shotBase && stops.length <= 3) await p.screenshot({ path: `${shotBase}-focus${stops.length}.png` });
  }
  function fail_(rule, what, msg) { fails.push({ rule, what, msg }); }
  return { fails, stops };
}

// motion: sample the running animations a few times
async function motionCheck(p, mode) {
  const fails = [];
  for (const t of [0, 250, 700]) {
    if (t) await p.waitForTimeout(t === 250 ? 250 : 450);
    const r = await p.evaluate(MS => {
      const bad = [];
      for (const a of document.getAnimations()) {
        if (a.playState != 'running') continue;
        const tg = a.effect && a.effect.target;
        if (!tg || (tg.closest && tg.closest('canvas'))) continue;
        const tm = a.effect.getComputedTiming();
        const total = tm.activeDuration;
        if (total > MS || tm.iterations === Infinity) {
          const d = tg.tagName.toLowerCase() + (tg.id ? '#' + tg.id : '') + (typeof tg.className == 'string' && tg.className ? '.' + tg.className.split(/\s+/).slice(0, 2).join('.') : '');
          bad.push(`${a.animationName || a.transitionProperty || 'animation'} on ${d}: ${Math.round(tm.duration)} ms x ${tm.iterations}`);
        }
      }
      for (const el of document.querySelectorAll('.burst, .rw-burst, .fly, .pc-fx')) {
        const cs = getComputedStyle(el);
        if (cs.display != 'none' && cs.visibility != 'hidden' && +cs.opacity > 0.05 && el.getClientRects().length) bad.push('particle shown: ' + el.className);
      }
      return bad;
    }, MOTION_MS);
    for (const b of r) if (!fails.some(f => f.msg == b)) fails.push({ rule: 'motion', what: mode, msg: b });
  }
  return fails;
}

// signal check (runs in the page after a wrong or right tap): every visible .right/.wrong mark carries a shape too, and words say it
function pageSignal() {
  window.__a11y.signal = kind => {
    const out = [];
    // marks: .right / .ok (right), .wrong / .no (wrong); a wrong typed answer may have none (the slot clears), the words still say it
    const cls = kind == 'wrong' ? '#app .wrong, #app .no' : '#app .right, #app .ok';
    const els = [...document.querySelectorAll(cls)].filter(e => e.getClientRects().length);
    for (const el of els) {
      const pc = ['::before', '::after'].map(ps => getComputedStyle(el, ps)).filter(c => c.content && c.content != 'none' && c.content != 'normal' && c.display != 'none');
      const icon = el.querySelector('svg:not(.art):not([class*="pic"])');
      if (!pc.length && !icon) out.push({ rule: 'signal', what: el.className, msg: `${kind} is shown by colour only (no badge, icon or shape)` });
    }
    const t = document.getElementById('toast');
    const words = t && t.classList.contains('on') ? t.textContent.trim() : '';
    if (!/[\p{L}]/u.test(words)) out.push({ rule: 'signal', what: kind, msg: `no words (toast) say the answer was ${kind}` });
    return out;
  };
}

// sound check (in the page): every sound has a change on screen within 600 ms; every spoken line is on screen or replayable
function pageSound() {
  const A = window.__a11y, out = [];
  for (const s of A.sounds) {
    if (!A.muts.some(m => Math.abs(m - s.at) < 600)) out.push({ rule: 'sound', what: s.k, msg: `${s.k} played with no change on screen` });
  }
  const norm = t => t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const page = norm(document.body.innerText);
  const replay = [...document.querySelectorAll('button')].some(b => b.getClientRects().length &&
    /hear|listen|again|say it|read it|speak|play the/i.test((b.getAttribute('aria-label') || '') + ' ' + b.textContent));
  for (const s of A.said) {
    const t = norm(s.t);
    if (!t) continue;
    // each sentence (or the whole line) must be on screen, unless the screen has a replay button (a listening task)
    const parts = t.split(/ (?=[a-z])/).length > 12 ? [t.slice(0, 40)] : [t];
    if (!parts.every(x => page.includes(x)) && !replay) out.push({ rule: 'sound', what: 'say', msg: `spoken "${s.t.slice(0, 50)}" is not on screen and there is no replay button` });
  }
  const seen = new Set();
  return out.filter(f => { const k = f.msg; if (seen.has(k)) return false; seen.add(k); return true; });
}

// sheet: focus moves in, Tab stays inside and reaches every control, the keyboard closes it, focus comes back to the page
async function sheetCheck(p, how) {
  const fails = [];
  const f = (msg) => fails.push({ rule: 'sheet', what: 'sheet', msg });
  const info = await p.evaluate(() => {
    const s = [...document.querySelectorAll('.sheet-bg, .ovl')].filter(e => e.getClientRects().length).pop();
    if (!s) return null;
    window.__sheet = s;
    const sel = 'button:not([disabled]),a[href],input:not([type=hidden]):not([disabled]),select,textarea,summary,[tabindex]:not([tabindex="-1"])';
    const ctl = [...s.querySelectorAll(sel)].filter(e => e.getClientRects().length);
    // each control gets its own number, so two different controls that read the same (the Blocks Builder's next goals can list
    // a big project that is also in "Big projects") are not counted as one
    ctl.forEach((e, i) => { e.dataset.a11yN = i; });
    return { n: ctl.length, inside: s.contains(document.activeElement) };
  });
  if (!info) { f('no sheet opened'); return fails; }
  if (!info.inside) f('focus did not move into the sheet when it opened');
  const visited = new Set();
  for (let i = 0; i < info.n + 3; i++) {
    await p.keyboard.press('Tab');
    const r = await p.evaluate(() => {
      const a = document.activeElement;
      return { inside: window.__sheet.contains(a), d: a === document.body ? 'body' : (a.dataset && a.dataset.a11yN != null ? '#' + a.dataset.a11yN + ' ' : '') + a.tagName + (a.id ? '#' + a.id : '') + '|' + (a.textContent || '').trim().slice(0, 20) + '|' + [...a.parentNode.children].indexOf(a) };
    });
    if (!r.inside) { f('Tab left the open sheet (to ' + r.d + ')'); break; }
    visited.add(r.d);
  }
  if (visited.size < info.n) f(`Tab reached ${visited.size} of the sheet's ${info.n} controls`);
  // close it with the keyboard
  if (how == 'escape') await p.keyboard.press('Escape');
  else {
    await p.evaluate(() => { const b = window.__sheet.querySelector('button'); b && b.focus(); });
    await p.keyboard.press('Enter');
  }
  await p.waitForTimeout(500);
  // closed: gone from the page, or (a sheet) sliding out
  const after = await p.evaluate(() => {
    const s = window.__sheet;
    return { gone: !document.body.contains(s) || (s.classList.contains('sheet-bg') && !s.classList.contains('on')) };
  });
  if (!after.gone) { f(`the keyboard (${how}) did not close the sheet`); return fails; }
  await p.keyboard.press('Tab');
  const back = await p.evaluate(() => { const a = document.activeElement; return a && a !== document.body && document.getElementById('app').contains(a); });
  if (!back) f('after the sheet closed, Tab did not land on the page');
  return fails;
}

// ---- runner ---------------------------------------------------------------------------------------------------------------
async function scanOne(browser, name, s, [w, h]) {
  const fails = [];
  const tag = `${name} ${w}x${h}`;
  const shotBase = SHOTS ? path.join(SHOTS, `${name}-${w}x${h}`) : null;
  // 1. normal: static scan, focus walk, act (signal, sound), sheet
  {
    const { ctx, page: p, errors } = await openApp(browser, { fixture: s.fixture || 'midway', width: w, height: h, scale: SHOTS ? 2 : 1, speed: 1 });
    await ctx.addInitScript(pageInit);
    await p.reload();
    await p.waitForSelector('#app *', { timeout: 10000 });
    await p.waitForTimeout(300);
    await p.evaluate(() => window.__a11y.wrapSound());
    await p.evaluate(pageSignal);
    await s.run(p);
    await p.waitForTimeout(300);
    // the screen-in (#app fades in from opacity 0): on a busy machine its first frame can come late, and a scan while #app is still
    // under opacity .05 sees every element as hidden (no targets, "0 h1 headings"). Scan once it has finished (or after 10 s anyway).
    await p.waitForFunction(() => { const a = document.querySelector('#app');
      return !a || !a.getAnimations().some(x => (x.playState == 'running' || x.pending) && x.effect && x.effect.target === a); }, null, { timeout: 10000 }).catch(() => {});
    const r = await p.evaluate(pageScan, { adult: !!s.adult, main: s.main || '', allow: ALLOW, v: VERBOSE });
    fails.push(...r.fails);
    if (VERBOSE) for (const i of r.info) console.log('    ' + tag + ' ' + i);
    if (shotBase) await p.screenshot({ path: shotBase + '.png' });
    const fw = await focusWalk(p, shotBase);
    fails.push(...fw.fails);
    if (VERBOSE) console.log(`    ${tag} focus stops: ${fw.stops.length}`);
    if (s.act) {
      await p.evaluate(() => { document.activeElement && document.activeElement.blur(); });
      const res = await s.act(p);
      for (const x of res) fails.push(...x);
    }
    fails.push(...(await p.evaluate(pageSound)));
    if (s.sheet) {
      // start the screen again clean (an overlay the first run left open would sit under the new one)
      await p.evaluate(() => document.querySelectorAll('.ovl, .sheet-bg').forEach(e => e.remove()));
      await s.run(p);
      await p.waitForTimeout(300);
      const o = await s.sheet(p);
      if (shotBase) await p.screenshot({ path: shotBase + '-sheet.png' });
      fails.push(...(await sheetCheck(p, o.close)));
    }
    for (const e of errors) fails.push({ rule: 'error', what: '', msg: e });
    await ctx.close();
  }
  // 2. reduced motion, 3. Calm mode
  for (const mode of ['reduced-motion', 'calm']) {
    const { ctx, page: p } = await openApp(browser, { fixture: s.fixture || 'midway', width: w, height: h, speed: 1 });
    if (mode == 'reduced-motion') await p.emulateMedia({ reducedMotion: 'reduce' });
    else await p.evaluate(() => { S.calm = true; save(); calmApply(true); });
    await p.evaluate(pageInit);
    await p.evaluate(pageSignal);
    await p.evaluate(() => { window.say = () => {}; });
    const run = s.run(p);
    await wait(150);
    fails.push(...(await motionCheck(p, mode)));
    await run;
    fails.push(...(await motionCheck(p, mode)));
    if (s.act) {
      try { await s.act(p); } catch (e) { fails.push({ rule: 'error', what: mode, msg: 'act: ' + e.message }); }
      fails.push(...(await motionCheck(p, mode)));
    }
    await ctx.close();
  }
  return fails.map(f => Object.assign(f, { tag }));
}

async function main() {
  // SHARDS: --shard=i/N scans only every N-th job from the i-th (tools/check.sh runs the N shards side by side, each its own browser)
  const shardArg = (process.argv.find(a => a.startsWith('--shard=')) || '').slice(8);
  const shard = shardArg ? shardArg.split('/').map(Number) : null;
  if (shard && !(shard[1] >= 1 && shard[0] >= 1 && shard[0] <= shard[1])) { console.error('--shard=i/N wants 1 <= i <= N'); process.exit(2); }
  const args = process.argv.slice(2).filter(a => !a.startsWith('-'));
  const sizeArg = process.argv.find(a => a.startsWith('--size='));
  const sizes = sizeArg ? [sizeArg.slice(7).split('x').map(Number)] : SIZES;
  const names = args.length ? args : Object.keys(SCREENS);
  for (const n of names) if (!SCREENS[n]) { console.error('unknown screen ' + n + '; screens: ' + Object.keys(SCREENS).join(' ')); process.exit(2); }
  for (const n of NAMED) if (!SCREENS[n]) throw new Error('named screen missing: ' + n);
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const all = [];
  // contrast (token pairs)
  try {
    execFileSync('node', [path.join(__dirname, 'contrast.js')], { stdio: 'pipe' });
    console.log('a11y contrast: tools/contrast.js passes');
  } catch (e) {
    const lines = String(e.stdout).split('\n').filter(l => l.startsWith('FAIL'));
    for (const l of lines) all.push({ tag: 'tokens', rule: 'contrast', what: '', msg: l });
  }
  const browser = await launch();
  const t0 = Date.now();
  try {
    const jobs = [];
    // a screen with its own sizes (SCREENS[].sizes) runs at those only, unless --size names one
    for (const size of sizes) for (const n of names) if (sizeArg || !SCREENS[n].sizes) jobs.push([n, size]);
    if (!sizeArg) for (const n of names) for (const size of SCREENS[n].sizes || []) jobs.push([n, size]);
    const total = jobs.length;
    if (shard) jobs.splice(0, jobs.length, ...jobs.filter((j, k) => k % shard[1] === shard[0] - 1));
    if (shard) console.log(`a11y shard ${shard[0]}/${shard[1]}: ${jobs.length} of ${total} jobs (screen x size)`);
    let next = 0;
    const PAR = +process.env.A11Y_PAR || 2;
    const worker = async () => {
      while (next < jobs.length) {
        const [n, size] = jobs[next++];
        let f;
        try { f = await scanOne(browser, n, SCREENS[n], size); } catch (e) { f = [{ tag: `${n} ${size.join('x')}`, rule: 'error', what: '', msg: e.message.split('\n')[0] }]; }
        console.log(`a11y ${n} ${size.join('x')}: ${f.length ? f.length + ' failure(s)' : 'ok'}`);
        for (const x of f) console.log(`  FAIL ${x.tag} ${x.rule}: ${x.what ? x.what + ': ' : ''}${x.msg}`);
        all.push(...f);
      }
    };
    await Promise.all(Array.from({ length: PAR }, worker));
  } finally {
    await browser.close();
  }
  const by = {};
  for (const f of all) by[f.rule] = (by[f.rule] || 0) + 1;
  console.log(`a11y${shard ? ' shard ' + shard.join('/') : ''}: ${names.length} screens x ${sizes.length} sizes in ${Math.round((Date.now() - t0) / 1000)} s; ` +
    (all.length ? `${all.length} failure(s): ` + Object.entries(by).map(([k, v]) => k + ' ' + v).join(', ') : 'zero failures'));
  process.exit(all.length ? 1 : 0);
}

module.exports = { SCREENS, NAMED };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
