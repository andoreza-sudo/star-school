/* Whistlestop teaches v203. BUILT by tools/build.py from 52s-teach5s.css, 52z-dpic.css, 52s-bench5s.js, 52s-words5.js, 52t-lessons5s.js, 52y-deep15.js, 52z-disc46.js, 52z-esmore.js, d-art-g.js, d-art-h.js, d-deep15.js, d-disc46.js, d-es-more.js, d-why.js: never edit by hand.
   index.html v203 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v203.js. */
(function(){var s=document.createElement('style');s.id='css-teaches';s.textContent="/* TEACH-5S (v187): the Spanish and Discover lesson shapes (52s-bench5s.js, part teaches): the el / la bins and columns, \"say it with me\",\n   the look pictures (the water tank, before and after), the sun and the shade. Tokens only; every button 48 px or more. */\n.ls6-art{display:inline-flex;align-items:center;justify-content:center;min-width:48px;padding:0 var(--s-2);border-radius:var(--r-pill);background:var(--es-tint);\n  color:var(--es-shade);font-size:var(--fs-5);font-weight:700}\n.mmb.ls6-es{min-width:64px;min-height:64px;background:var(--es-tint);color:var(--es-shade)}\n.ls6-two{display:flex;gap:var(--s-4);justify-content:center;align-items:flex-start;flex-wrap:wrap}\n.ls6-col{display:flex;flex-direction:column;align-items:center;gap:var(--s-2)}\n.ls6-col .ls4-pic,.ls6-say .ls4-pic{font-size:clamp(56px,14vmin,88px)}\n.ls6-ph1{font-size:var(--fs-5);font-weight:700;color:var(--ink)}\n.ls6-ph1.ls6-big{font-size:var(--fs-7)}\n.ls6-say{display:flex;gap:var(--s-3);align-items:center;justify-content:center;flex-wrap:wrap}\n.choices.ls6-ph .ch,.choices.ls6-why .ch{letter-spacing:0}\n.choices.ls6-why .ch{font-size:var(--fs-5)}\n.ls6-look{display:flex;gap:var(--s-3);justify-content:center;flex-wrap:wrap}\n.ls6-lk{display:flex;flex-direction:column;align-items:center;gap:var(--s-1);background:var(--surface-2);border-radius:var(--r-card);padding:var(--s-2) var(--s-3)}\n.ls6-lkp{display:flex;align-items:center;gap:var(--s-1);font-size:clamp(44px,11vmin,72px);color:var(--disc-shade)}\n.ls6-lkc{font-size:var(--fs-4);font-weight:700;color:var(--ink)}\n.ls6-tank{position:relative;width:min(260px,70vw);height:160px;margin:0 auto;border-radius:0 0 var(--r-card) var(--r-card);\n  background:linear-gradient(to bottom,var(--surface) 0 22%,var(--disc-tint) 22% 100%);box-shadow:inset 0 0 0 3px var(--disc)}\n.ls6-tank .ls4-pic{font-size:56px}\n.ls6-top{position:absolute;left:18%;top:2px}\n.ls6-bot{position:absolute;right:18%;bottom:4px}\n.ls6-sc{display:inline-flex;flex-direction:column;align-items:center;line-height:1}\n.ls6-sc .ls6-sm{font-size:.5em}\n.ls6-shc{display:flex;flex-direction:column;align-items:center;gap:var(--s-1)}\n.ls6-shc small{font-size:var(--fs-3);font-weight:700;color:var(--ink)}\n.ls6-eq{font-size:56px;font-weight:700;color:var(--disc-shade);line-height:1}\n.ls6-wat{opacity:.85}\n/* RELB-MAPS: the Discover maps and diagrams (src/data/d-art-h.js, part teaches): as wide as the card allows, never taller than\n   about a third of the screen, so the question and its choices still fit on a 1024x600 or 380x780 screen. */\n.bpic .dpic{display:block;width:100%;height:auto;max-width:26rem;max-height:min(40vh,17rem);stroke-linecap:round;stroke-linejoin:round}\n.bpic .dearth,.bpic .dcell{max-width:12rem}\n.bpic .dwave{max-width:22rem}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- TEACH-5S (v187): lesson shapes for Spanish and Discover (part teaches, after teachrd; TEACH-PLAN-2 batch 5, part 1) ----------
   The six-beat engine (52-lesson.js) as the reading shapes run it (lsChk4, ls4Q, ls4Sort: part teachrd, loaded before this one): the
   test-out at the start (never a choice of two), the pet's tone by age, the pet's announced turn (always wrong when forced, with its
   reason and the fix), fresh items on resume, a win at the end. Words are drafts in batch '5s' (D.b5s; docs/drafts/BATCH5S-READ.md);
   until the owner approves them a lesson runs on its hand-written fallback words.
     Spanish  listen, sort, say with me, fix the pet's el or la. Explore: hear four pictures (each says "el perro", "la vaca") and sort
              them into el and la; Name it: the two groups, then "say it with me" (the pet says a word, the child says it aloud and taps
              "I said it!": nothing listens, nothing is recorded or sent); Together: the el / la sort, hear a word and tap its picture,
              a picture and its words to pick (read aloud); Check me: the pet picks "el vaca" (or "el mano": the ending is not the rule);
              Show: a picture and four ways to say it.
     Discover predict, look, explain (Nature Trail, K-2 science). Explore: predict, sorting four pictures (no wrong answer); Name it:
              look (what really happens, drawn) and the idea; Together: the sort, a prediction with pictures, a reason to pick (read
              aloud), each followed by what happens (q.look); Check me: the pet predicts with a real kid idea (small things float,
              things that move are alive, shade melts ice as fast as the sun); Show: a prediction or a reason, three or four choices.
   Spanish in a line is written «la vaca»: the lesson says it with the Spanish voice (the ES-AUDIO recording when there is one) and
   the rest in English (LS.talk); "el" and "la" said alone in a Spanish lesson are Spanish too. Pictures are the app's own (ART, the
   Spanish units' pictures, allowed emoji); no prompt or hint picture shows the answer (the drawn result comes only after a
   prediction, in Name it and after the answer). */

// the subjects with lessons: Spanish and Discover join math and reading (owner decision 1: the planner plans inside the subject)
for (const p of ['es', 'disc']) if (!LS_SUBJ.includes(p)) LS_SUBJ.push(p);

/* ---- the misconception codes (52b-know.js): d the idea, say the pet's repair line (12 words or fewer, fit for every age) ---- */
Object.assign(BUGS, {
  esArt: {d: 'puts el on a la word or la on an el word (el vaca)', say: 'Listen to the little word. Is it el or la?'},
  esEnd: {d: 'picks el or la by the last letter, where the word breaks that rule (el mano, la papá)', say: 'The last letter is only a clue. Listen for el or la.'},
  esWord: {d: 'picks another word of the same group (el gato for el perro)', say: 'Listen to the whole word again.'},
  dBig: {d: 'thinks small things float and big things sink', say: 'Size does not decide. Light for its size floats.'},
  dMove: {d: 'thinks a thing that moves is alive (a car, a robot)', say: 'Moving is not the same as growing. Living things grow.'},
  dStill: {d: 'thinks a plant is not alive because it does not walk', say: 'Plants are alive. They grow, even if they stay still.'},
  dSun: {d: 'thinks ice melts as fast in the shade as in the sun', say: 'Sunlight warms things. The shade keeps them cooler.'},
  dAll: {d: 'thinks everything melts in the sun (a rock)', say: 'Ice melts when it warms up. A rock stays a rock.'},
});
Object.assign(LSREP.NOTE, {
  esArt: 'sometimes puts el on a la word, or la on an el word (el vaca)',
  esEnd: 'sometimes picks el or la by the last letter, where the word breaks the rule (el mano)',
  esWord: 'sometimes picks another Spanish word of the same group',
  dBig: 'sometimes thinks small things float and big things sink',
  dMove: 'sometimes thinks a thing that moves, like a car, is alive',
  dStill: 'sometimes thinks a plant is not alive because it does not move',
  dSun: 'sometimes thinks ice melts as fast in the shade as in the sun',
  dAll: 'sometimes thinks everything melts in the sun, even a rock',
});

/* ---- the drafted lessons of batch 5s: code here and in 52t, words in docs/drafts (LSW5 once reviewed), else the fallback ---- */
const LS_B5 = [];
function lsDraft5(id, D) {
  D.id = id;
  if (D.first) D.warm = null; // the first lesson of a map: nothing to remember yet
  D.band = '5';
  LS_DRAFTED[id] = D;
  if (!LS_B5.includes(id)) LS_B5.push(id);
  return lsEnable5(id, typeof LSW5 != 'undefined' && LSW5[id] ? LSW5[id] : null);
}
function lsEnable5(id, W) {
  const D = LS_DRAFTED[id], L = D && lsEnable(id, W || lsFallback4(D));
  if (!L) return null;
  const ex = L.exp, nm = L.name;
  // a sort names its pictures before its task (a line of its own, kept when a draft's lines replace the task)
  L.exp = r => { const e = ex(r); if (e.names) e.lines = [e.names].concat(e.lines || []); return e; };
  // Spanish: Name it ends with "say it with me" (D.also: a spoken item; nothing listens)
  L.name = (c, r) => { const n = nm(c, r), x = D.also ? D.also(c, r) : null; if (x) n.also = x; return n; };
  return Object.assign(L, {band: '5', p: D.p, g: D.g, fb: !W, chk: st => lsChk4(st)});
}
const ls6D = (id, t, p, g, fam, o) => ls4(id, t, p, g, Object.assign({fam, b5s: 1, petSt: 2}, o));
// a speaker button that says a Spanish line (bound below: the lesson binds no data-sayes buttons of its own)
const ls6Ear = (t, al) => `<button class="mmb ls6-es" data-sayes="${esc(t)}" aria-label="${esc(al || 'Hear it again')}">${ico('speak', 34)}</button>`;
if (typeof document != 'undefined' && document.addEventListener && !LS.r6) {
  LS.r6 = 1;
  document.addEventListener('click', e => { const b = e.target && e.target.closest ? e.target.closest('.ls6-es') : null; if (b) say(b.dataset.sayes, b, 'es'); });
}
const ls6Or = ws => (ws.length > 1 ? ws.slice(0, -1).join(', ') + ' or ' + ws[ws.length - 1] : ws.join(''));
const ls6OrC = ws => ls6Cap(ls6Or(ws)); // a list said after a question: its first word capitalised
// "say it with me" and "I said it!", by age (engine lines of this part, checked against LS_RULES)
const LS6_SAY = {little: 'Say it with me!', kid: 'Say it with me, out loud.', teen: 'Say it out loud with me.'};

/* ---- the slots each beat has (tools/author.js checks every draft against them; the briefs: tools/briefs5.js) ---- */
const LS6_SL = {
  es: {remember: [], explore: [], name: ['a', 'b'], together: [[], [], []], check: ['ans'], show: []},
  disc: {remember: [], explore: [], name: ['a', 'b'], together: [[], [], []], check: ['ans'], show: []},
};

/* ================= Spanish ================= */
// the nouns of a lesson: [unit item, unit] of the units named, "el" or "la" only (one thing; los / las are the plural units' and left
// out), never el agua (a la word that takes el), never a word whose picture does not show it (la clase is a bell). Review fix (v186):
// nor el bebé (its picture fits a baby girl too, so "la bebé" is no wrong choice) or la cocina (its picture is a frying pan with an
// egg, which fits el huevo as well)
const LS6_NOPIC = ['agua', 'clase', 'bebé', 'cocina'];
const ls6Nouns = us => us.flatMap(id => { const u = ES_UNITS.find(x => x.id == id); return u ? u.items.filter(it => (it[3] == 'el' || it[3] == 'la') && !LS6_NOPIC.includes(it[0])).map(it => [it, u]) : []; });
const ls6Bare = w => String(w).normalize('NFD').replace(/[̀-ͯ]/g, '');
// the ending rule a child may lean on: -o words el, -a words la (null: no such ending); a word that breaks it (la mano, el papá, la moto)
const ls6Rule = it => (/o$/.test(ls6Bare(it[0])) ? 'el' : /a$/.test(ls6Bare(it[0])) ? 'la' : null);
const ls6Breaks = it => !!ls6Rule(it) && ls6Rule(it) !== it[3];
const ls6Oth = a => (a == 'el' ? 'la' : 'el');
const ls6M = t => `«${t}»`; // a Spanish piece of a spoken line
const ls6Pic = it => `<span class="ls4-pic">${picHTML(it, false)}<span class="a11y-h">${esc(it[1])}</span></span>`;
// a set of items with pictures that differ and no two a unit keeps apart (el camión / el autobús)
const ls6Ok = xs => new Set(xs.map(x => x[0][2] + (x[0][4] || ''))).size == xs.length && !xs.some((a, i) => xs.some((b, j) => j > i && (esClash(a[1], a[0], b[0]) || a[0][0] == b[0][0])));
function ls6Draw(r, P, n, must) {
  let xs = [];
  for (let k = 0; k < 60; k++) { xs = (must ? [must] : []).concat(ls4Shuf(r, P.filter(x => x !== must)).slice(0, n - (must ? 1 : 0))); if (ls6Ok(xs)) break; }
  return xs;
}
// the code a wrong article shows: esEnd when the word breaks the ending rule, else esArt
const ls6ArtCode = it => (ls6Breaks(it) ? 'esEnd' : 'esArt');
function ls6Spanish(id, t, units, o) {
  const D = ls6D(id, t, 'es', -1, 'es', Object.assign({bugs: ['esArt', 'esEnd', 'esWord'], slots: LS6_SL.es, claim: 'I pick {ans}. Am I right?', units}, o));
  const P = () => ls6Nouns(units);
  // two el words and two la words, shuffled; a breaker among them when the lesson has one, half the time
  const four = r => {
    const p = P(), br = p.filter(x => ls6Breaks(x[0])), f = br.length && r() < .5 ? ls4Pick(r, br) : null;
    for (let k = 0; k < 80; k++) {
      const e = ls4Shuf(r, p.filter(x => x[0][3] == 'el' && x !== f)).slice(0, f && f[0][3] == 'el' ? 1 : 2), l = ls4Shuf(r, p.filter(x => x[0][3] == 'la' && x !== f)).slice(0, f && f[0][3] == 'la' ? 1 : 2);
      const xs = ls4Shuf(r, (f ? [f] : []).concat(e, l));
      if (xs.length == 4 && ls6Ok(xs)) return xs;
    }
    return null;
  };
  const chip = ([it]) => ({v: esFull(it), l: ls6Pic(it), h: true, b: it[3], say: esFull(it), lang: 'es', al: it[1]});
  const bins = [{v: 'el', l: '<span class="ls6-art">el</span>', h: true, al: 'el words'}, {v: 'la', l: '<span class="ls6-art">la</span>', h: true, al: 'la words'}];
  const names = xs => xs.map(x => ls6M(esFull(x[0]))).join(', ') + '.';
  // the sort, with the pictures named first (each picture says its words when tapped)
  const sortQ = (st, r, o2) => {
    const xs = four(r), items = xs.map(chip), br = xs.filter(x => ls6Breaks(x[0]));
    const bug = br.length ? {esEnd: [items.map((c, k) => (ls6Breaks(xs[k][0]) ? ls6Oth(c.b) : c.b)).join('|')]} : {};
    return Object.assign(ls4Sort(D, st, bins, items, Object.assign({bug, sl: {}, html: lsAsk('el or la?'), say: 'Tap each picture to hear it. Then sort: el or la.',
      hint: {k: 'text', s: 'Tap a picture and listen to the little word in front.'}, label: `${id} sort ${xs.map(x => x[0][0]).join('/')}`}, o2)), {names: names(xs)});
  };
  // a picture and its words to pick: the right one, the other article, another word (and at four, that word with the other article)
  const pickQ = (st, r, n) => {
    const p = P(), x = ls4Pick(r, p), it = x[0], oth = ls6Draw(r, p, 2, x)[1] || p.find(y => y !== x), ot = oth[0];
    const full = esFull(it), wa = ls6Oth(it[3]) + ' ' + it[0], wo = esFull(ot), wb = ls6Oth(ot[3]) + ' ' + ot[0];
    const ch = ls4Shuf(r, [full, wa, wo].concat(n == 4 ? [wb] : []));
    return ls4Q(D, Math.min(st, 2), {kind: 'choice', cls: 'ls4-words ls6-ph', ans: full, choices: ls4TxtCh(ch), sl: {}, bug: {[ls6ArtCode(it)]: [wa], esWord: [wo].concat(n == 4 ? [wb] : [])},
      vsay: v => ls6M(v), html: `<div class="emo">${ls6Pic(it)}</div>` + lsAsk('Which one is right?'), ...ls6Say('', 'Which one is right?', ls6Or(ch.map(ls6M)) + '?'),
      hint: {k: 'text', s: 'Say each one out loud. Listen to the little word in front.'}, label: `${id} pick ${full}${n == 4 ? ' 4' : ''}`});
  };
  D.q = (st, r) => {
    if (st == 0) return sortQ(0, r);
    if (st == 1) {
      // listen: hear the words, tap the picture (three of the lesson's pictures)
      const xs = ls6Draw(r, P(), 3), x = xs[0], full = esFull(x[0]), ch = ls4Shuf(r, xs);
      return ls4Q(D, 1, {kind: 'choice', cls: 'pics pk3', ans: full, choices: ch.map(([it]) => ({v: esFull(it), l: ls6Pic(it), h: true})), sl: {}, bug: {esWord: xs.slice(1).map(y => esFull(y[0]))},
        vsay: v => ls6M(v), html: `<div class="pkq">${ls6Ear(full)}</div>` + lsAsk('Tap the picture.'), say: `Listen. ${ls6M(full)}. Tap its picture.`,
        hint: {k: 'text', s: 'Tap the speaker. Listen to the whole word.'}, label: `${id} hear ${full}`});
    }
    return pickQ(st, r, st == 3 ? 4 : 3);
  };
  D.exp = r => {
    const q = sortQ(0, r, {label: `${id} explore`});
    return {q, names: q.names, nudge: 'Not yet. Tap each picture. Listen for el or la.',
      react: () => { const e = q.items.find(c => c.b == 'el'), l = q.items.find(c => c.b == 'la'); return {ctx: {a: e.v, b: l.v}, lines: ['You sorted them by the little word.']}; }};
  };
  // Name it: the el word and the la word the child sorted, with their pictures
  const byFull = f => ls6Nouns(units).find(x => esFull(x[0]) === f) || ls6Nouns(units)[0];
  D.name = c => {
    const a = c.a || esFull(ls6Nouns(units).find(x => x[0][3] == 'el')[0]), b = c.b || esFull(ls6Nouns(units).find(x => x[0][3] == 'la')[0]);
    const col = (f, art) => `<div class="ls6-col"><span class="ls6-art">${art}</span><span class="ls4-nw">${ls6Pic(byFull(f)[0])}<span class="ls6-ph1">${esc(f)}</span></span></div>`;
    return {html: `<div class="ls6-two">${col(a, 'el')}${col(b, 'la')}</div>`, sl: {a: ls6M(a), b: ls6M(b)}};
  };
  // say it with me: the la word (or the el word), big, with its speaker; the child says it and taps "I said it!" (nothing listens)
  D.also = c => {
    const f = c.b || c.a;
    if (!f) return null;
    const it = byFull(f)[0];
    return [{m: 'say', with: 1, nx: 'I said it!', html: `<div class="ls6-say"><span class="ls4-nw">${ls6Pic(it)}<span class="ls6-ph1 ls6-big">${esc(f)}</span></span>${ls6Ear(f, 'Hear it again in Spanish')}</div>`,
      lines: [LS6_SAY[lsAge(typeof gradeOf == 'function' ? gradeOf() : 0)], ls6M(f)]}];
  };
  D.fix = q => q;
  // Remember, when nothing older is due: a word of the unit before, heard, and its picture tapped
  const wu = o && o.warmU;
  D.warm = wu ? r => {
    // audit v195 (N7): drawn like the listen question (ls6Draw): pictures that differ, and no two words the unit keeps apart (el camión / el autobús)
    const u = ES_UNITS.find(x => x.id == wu), xs = ls6Draw(r, u.items.filter(it => !LS6_NOPIC.includes(it[0])).map(it => [it, u]), 3).map(x => x[0]), f = esFull(xs[0]), ch = ls4Shuf(r, xs);
    return ls4Q(D, 0, {kind: 'choice', cls: 'pics pk3', ans: f, choices: ch.map(it => ({v: esFull(it), l: ls6Pic(it), h: true})), sl: {}, vsay: v => ls6M(v),
      html: `<div class="pkq">${ls6Ear(f)}</div>` + lsAsk('Tap the picture.'), say: `Listen. ${ls6M(f)}. Tap its picture.`, hint: {k: 'text', s: 'Tap the speaker and listen again.'}, label: `warm ${f}`});
  } : null;
  return D;
}

/* ================= Discover: predict, look, explain ================= */
// the things: [what the pet and the lesson call it, art name, emoji fallback]
const LS6_TH = {
  leaf: ['leaf', 'leaf', '🍃'], boat: ['toy boat', 'boat', '⛵'], apple: ['apple', 'apple', '🍎'], sponge: ['sponge', '', '🧽'], ball: ['ball', 'ball', '⚽'],
  duck: ['duck', 'duck', '🦆'], coin: ['coin', 'coin', '🪙'], ring: ['ring', '', '💍'], rock: ['rock', 'rock', '🪨'], hammer: ['hammer', '', '🔨'], brick: ['brick', '', '🧱'],
  chick: ['chick', 'chick', '🐥'], hen: ['hen', 'hen', '🐔'], seed: ['seedling', '', '🌱'], sunfl: ['sunflower', 'sunflower', '🌻'], baby: ['baby', '', '👶'], girl: ['child', '', '👧'],
  car: ['car', 'car', '🚗'], train: ['train', 'train', '🚂'], robot: ['robot', '', '🤖'], kite: ['kite', 'kite', '🪁'], teddy: ['teddy bear', '', '🧸'], bike: ['bike', 'bike', '🚲'],
  tree: ['tree', 'tree', '🌳'], fish: ['fish', 'fish', '🐟'], bird: ['bird', 'bird', '🐦'], flower: ['flower', 'flower', '🌷'], frog: ['frog', 'frog', '🐸'],
  ice: ['ice cube', '', '🧊'], snowman: ['snowman', 'snowman', '⛄'], icecream: ['ice cream', 'icecream', '🍦'], flake: ['snowflake', 'snowflake', '❄'],
  book: ['book', 'book', '📖'], shell: ['shell', 'shell', '🐚'], spoon: ['spoon', 'spoon', '🥄'], water: ['water', 'water', '💧'], sun: ['sun', 'sun', '☀'],
};
const ls6N = k => LS6_TH[k][0];
const ls6The = k => 'the ' + ls6N(k);
const ls6Cap = s => s.charAt(0).toUpperCase() + s.slice(1);
/* a question's spoken lines, short enough for the little one (12 words a line): the scene and the question, then the choices read out.
   One line (q.say) when it fits; else the scene and the question are told first (q.tell, said before q.say: LS.show) */
const ls6W = t => String(t).trim().split(/\s+/).length;
function ls6Say(scene, ask, list) {
  const tell = scene ? [scene] : [], full = ask + ' ' + list;
  return ls6W(full) <= 12 ? {tell, say: full} : {tell: tell.concat([ask]), say: list};
}
const ls6DP = (k, cls) => `<span class="ls4-pic${cls ? ' ' + cls : ''}">${picFor(LS6_TH[k][1], LS6_TH[k][2])}<span class="a11y-h">${esc(ls6N(k))}</span></span>`;
const ls6DCh = ks => ks.map(k => ({v: k, l: ls6DP(k), h: true}));
const ls6DChip = (k, b) => ({v: k, l: ls6DP(k), h: true, b, say: ls6N(k), al: ls6N(k)});
// the shared shape: C {bins [[v, label, icon]], yes (bin of the "it does" side), pool: {k: bin}, ask(k-list...) builders below}
function ls6Disc(id, t, C, o) {
  const D = ls6D(id, t, 'disc', 0, 'disc', Object.assign({bugs: C.bugs, slots: LS6_SL.disc, claim: 'I pick {ans}. Am I right?', petSt: 1}, o));
  const bins = C.bins.map(([v, l, ic]) => ({v, l: `${ico(ic, 24)}<span>${l}</span>`, h: true, al: l}));
  const binOf = k => C.pool[k];
  // a sort of four: two of each side
  const four = r => ls4Shuf(r, ls4Shuf(r, C.sortA()).slice(0, 2).concat(ls4Shuf(r, C.sortB()).slice(0, 2)));
  const sortQ = (st, r, goal, o2) => {
    const ks = four(r), items = ks.map(k => ls6DChip(k, binOf(k)));
    return Object.assign(ls4Sort(D, st, bins, items, Object.assign({goal, demo: goal ? items.map(c => c.b) : undefined, bug: C.sortBug ? C.sortBug(ks) : {}, sl: {}, html: lsAsk(C.sortAsk), say: C.sortSay,
      hint: {k: 'text', s: C.sortHint}, look: C.sortLook(ks), label: `${id} sort ${ks.join('/')}`}, o2)), {names: ls4Names(items)});
  };
  D.q = (st, r) => {
    if (st == 0) return sortQ(0, r);
    if (st == 1) return C.predict(D, 1, r, 3);
    if (st == 2) return C.explain(D, 2, r);
    return r() < .5 ? C.predict(D, 2, r, 4) : C.explain(D, 2, r); // Show and the test-out: a prediction of four, or a reason of three
  };
  D.exp = r => {
    const q = sortQ(0, r, 'any', {look: null, label: `${id} predict`, say: C.expSay});
    return {q, names: q.names, nudge: 'Put every picture in a group. Any guess is fine.',
      react: () => { const ks = q.items.map(c => c.v), a = ks.find(k => binOf(k) == C.bins[0][0]), b = ks.find(k => binOf(k) == C.bins[1][0]); return {ctx: {a, b}, lines: [C.expDone]}; }};
  };
  D.name = (c, r) => {
    const a = c.a && LS6_TH[c.a] ? c.a : C.sortA()[0], b = c.b && LS6_TH[c.b] ? c.b : C.sortB()[0];
    return {html: C.look(a, b), sl: {a: ls6N(a), b: ls6N(b)}};
  };
  D.fix = q => q;
  D.warm = C.warm ? r => C.warm(D, r) : null;
  return D;
}
// the "look" picture: what really happens, after the child's prediction
const ls6Look = (cells, cls) => `<div class="ls6-look${cls ? ' ' + cls : ''}">${cells.map(([k, cap, k2]) => `<div class="ls6-lk"><span class="ls6-lkp">${ls6DP(k)}${k2 ? `${ico('arrow-right', 22)}${ls6DP(k2)}` : ''}</span><span class="ls6-lkc">${esc(cap)}</span></div>`).join('')}</div>`;
// a reason to pick, read aloud: [right, ...wrong] with their codes
function ls6Why(D, st, r, head, say, right, wrongs, label, look) {
  const ch = ls4Shuf(r, [right].concat(wrongs.map(w => w[0]))), bug = {};
  for (const [w, c] of wrongs) if (c) (bug[c] = bug[c] || []).push(w);
  return ls4Q(D, st, {kind: 'choice', cls: 'ls4-words ls6-why', ans: right, choices: ls4TxtCh(ch), sl: {}, bug, vsay: v => v, look,
    // the scene and the question, then each reason read out on its own line (a reader and a non-reader hear the same choices)
    html: head + lsAsk(say), tell: say.split(/(?<=[.!?]) /).concat(ch), say: 'Which one is right?',
    hint: {k: 'text', s: 'Think about what really happens. Then pick the reason.'}, label});
}

/* ---- Push, Pull & Stuff (sci_phys1): sink or float. Size alone does not decide: a small coin sinks, a big toy boat floats ---- */
const LS6_FL = {leaf: 1, apple: 2, sponge: 2, ball: 3, duck: 3, boat: 4}, LS6_SK = {coin: 1, ring: 1, rock: 2, hammer: 3, brick: 3};
const ls6Size = k => LS6_FL[k] || LS6_SK[k];
const LS6_FLOAT = {
  bugs: ['dBig'], bins: [['f', 'Floats', 'arrow-up'], ['s', 'Sinks', 'arrow-down']],
  pool: Object.assign(...Object.keys(LS6_FL).map(k => ({[k]: 'f'})), ...Object.keys(LS6_SK).map(k => ({[k]: 's'}))),
  sortA: () => Object.keys(LS6_FL), sortB: () => Object.keys(LS6_SK),
  sortAsk: 'Floats or sinks?', sortSay: 'Will it float or sink? Sort the pictures.', expSay: 'Will it float or sink? Guess, and sort them.',
  sortHint: 'Light for its size floats. Heavy for its size sinks.', expDone: "Let's look in the water!",
  // the small ones on the float side, the big ones on the sink side: what "small floats" would sort
  sortBug: ks => ({dBig: [ks.map(k => (ls6Size(k) <= 1 ? 'f' : ls6Size(k) >= 3 ? 's' : LS6_FLOAT.pool[k])).join('|')]}),
  sortLook: ks => `Look! ${ls6Cap(ls6The(ks.find(k => LS6_FL[k])))} floats. ${ls6Cap(ls6The(ks.find(k => LS6_SK[k])))} sinks.`,
  look: (a, b) => `<div class="ls6-tank" aria-hidden="true"><span class="ls6-top">${ls6DP(a)}</span><span class="ls6-bot">${ls6DP(b)}</span></div>`
    + `<div class="a11y-h">In the water: the ${esc(ls6N(a))} floats on top, the ${esc(ls6N(b))} sinks to the bottom.</div>`,
  // which one floats (one floater, a small sinker among the others) or which one sinks (one small sinker, a big floater among them)
  predict(D, st, r, n) {
    const up = r() < .5, F = Object.keys(LS6_FL), K = Object.keys(LS6_SK);
    let ks, ans, big;
    if (up) { ans = ls4Pick(r, F.filter(k => LS6_FL[k] >= 2)); const sm = ls4Pick(r, K.filter(k => LS6_SK[k] == 1)); ks = [ans, sm].concat(ls4Shuf(r, K.filter(k => k !== sm)).slice(0, n - 2)); big = [sm]; }
    else { ans = ls4Pick(r, K.filter(k => LS6_SK[k] <= 2)); const bg = ls4Pick(r, F.filter(k => LS6_FL[k] > LS6_SK[ans])); ks = [ans, bg].concat(ls4Shuf(r, F.filter(k => k !== bg)).slice(0, n - 2)); big = [bg]; }
    const ch = ls4Shuf(r, ks), ask = up ? 'Which one will float?' : 'Which one will sink?';
    return ls4Q(D, st, {kind: 'choice', cls: `pics pk${n}`, ans, choices: ls6DCh(ch), sl: {}, bug: {dBig: big}, vsay: ls6The, look: `Look! ${ls6Cap(ls6The(ans))} ${up ? 'floats' : 'sinks'}.`,
      html: `<div class="emo ls6-wat" aria-hidden="true">${picFor('water', '💧')}</div>` + lsAsk(ask), ...ls6Say('', ask, ls6OrC(ch.map(ls6The)) + '?'),
      hint: {k: 'text', s: 'Not big or small: is it light or heavy for its size?'}, label: `${D.id} ${up ? 'float' : 'sink'} ${ch.join('/')}`});
  },
  explain(D, st, r) {
    const up = r() < .5, k = up ? ls4Pick(r, Object.keys(LS6_FL)) : ls4Pick(r, Object.keys(LS6_SK)), s = ls6Size(k);
    const head = `<div class="emo">${ls6DP(k)}</div>`, say = `${ls6Cap(ls6The(k))} ${up ? 'floats' : 'sinks'}. Why?`;
    return up ? ls6Why(D, st, r, head, say, 'It is light for its size.', [[s <= 2 ? 'It is small.' : 'It is big.', s <= 2 ? 'dBig' : null], ['It is heavy.', null]], `${D.id} why ${k} floats`, `${ls6Cap(ls6The(k))} is light for its size.`)
      : ls6Why(D, st, r, head, say, 'It is heavy for its size.', [[s >= 2 ? 'It is big.' : 'It is small.', s >= 2 ? 'dBig' : null], ['It has air inside.', null]], `${D.id} why ${k} sinks`, `${ls6Cap(ls6The(k))} is heavy for its size.`);
  },
};

/* ---- Living Things (sci_life1): what is alive grows. A car moves but never grows; a seedling stays still and grows ---- */
const LS6_YOUNG = {chick: 'hen', seed: 'sunfl', baby: 'girl'}, LS6_ALIVE = ['chick', 'seed', 'baby', 'tree', 'fish', 'bird', 'flower', 'frog'], LS6_PLANT = ['seed', 'tree', 'flower'];
const LS6_NOT = ['ball', 'car', 'rock', 'teddy', 'robot', 'train', 'kite', 'bike'], LS6_MOVE = ['ball', 'car', 'robot', 'train', 'kite', 'bike'];
const LS6_GROW = {
  bugs: ['dMove', 'dStill'], bins: [['g', 'Will grow', 'arrow-up'], ['n', 'Will not grow', 'close']],
  pool: Object.assign(...Object.keys(LS6_YOUNG).map(k => ({[k]: 'g'})), ...LS6_NOT.map(k => ({[k]: 'n'}))),
  sortA: () => Object.keys(LS6_YOUNG), sortB: () => LS6_NOT,
  sortAsk: 'Will it grow?', sortSay: 'Will it grow bigger? Sort the pictures.', expSay: 'Will it grow bigger? Guess, and sort them.',
  sortHint: 'Living things grow. Toys and rocks do not.', expDone: "Let's look at them later on!",
  sortBug: ks => ({dMove: [ks.map(k => (LS6_MOVE.includes(k) ? 'g' : LS6_GROW.pool[k])).join('|')], dStill: [ks.map(k => (k == 'seed' ? 'n' : LS6_GROW.pool[k])).join('|')]}),
  sortLook: ks => { const a = ks.find(k => LS6_YOUNG[k]); return `Look! ${ls6Cap(ls6The(a))} grows into a ${ls6N(LS6_YOUNG[a])}.`; },
  look: (a, b) => ls6Look([[a, `The ${ls6N(a)} grew.`, LS6_YOUNG[a]], [b, `The ${ls6N(b)} did not.`, b]]),
  // which one will grow bigger (a young living thing among things that do not grow, one of them a thing that moves), or which one is alive
  predict(D, st, r, n) {
    const alive = r() < .5, ans = alive ? ls4Pick(r, LS6_ALIVE) : ls4Pick(r, Object.keys(LS6_YOUNG)), mv = ls4Pick(r, LS6_MOVE);
    const ks = [ans, mv].concat(ls4Shuf(r, LS6_NOT.filter(k => k !== mv)).slice(0, n - 2)), ch = ls4Shuf(r, ks), ask = alive ? 'Which one is alive?' : 'Which one will grow bigger?';
    return ls4Q(D, st, {kind: 'choice', cls: `pics pk${n}`, ans, choices: ls6DCh(ch), sl: {}, bug: {dMove: [mv]}, vsay: ls6The,
      look: alive ? `Look! ${ls6Cap(ls6The(ans))} is alive. It grows.` : `Look! ${ls6Cap(ls6The(ans))} grows into a ${ls6N(LS6_YOUNG[ans])}.`,
      html: lsAsk(ask), ...ls6Say('', ask, ls6OrC(ch.map(ls6The)) + '?'), hint: {k: 'text', s: 'Moving is not growing. Which one grows?'}, label: `${D.id} ${alive ? 'alive' : 'grow'} ${ch.join('/')}`});
  },
  // is it alive, and how do we know: a thing that moves (dMove) or a plant (dStill)
  explain(D, st, r) {
    const pl = r() < .5, k = pl ? ls4Pick(r, LS6_PLANT) : ls4Pick(r, LS6_MOVE), head = `<div class="emo">${ls6DP(k)}</div>`, say = `Is ${ls6The(k)} alive?`;
    return pl ? ls6Why(D, st, r, head, say, 'Yes, it grows.', [['No, it does not move.', 'dStill'], ['No, it is green.', null]], `${D.id} why ${k} alive`, `${ls6Cap(ls6The(k))} is alive. It grows.`)
      : ls6Why(D, st, r, head, say, 'No, it does not grow.', [['Yes, it moves.', 'dMove'], ['Yes, it is big.', null]], `${D.id} why ${k} not alive`, `${ls6Cap(ls6The(k))} moves, but it does not grow.`);
  },
};

/* ---- Sky & Earth (sci_earth1): sunlight warms things; ice in the sun melts first, and a rock stays a rock ---- */
const LS6_MELT = ['ice', 'snowman', 'icecream', 'flake'], LS6_STAY = ['rock', 'ball', 'book', 'shell', 'brick', 'spoon'], LS6_COLD = ['ice', 'snowman', 'icecream'];
// a thing in the sun, or in the shade of a tree
// ice and snow melt into water; ice cream just melts (it is not water)
const ls6Melts = k => (k == 'icecream' ? 'melts' : 'melts into water');
const ls6SunPic = (k, sun) => `<span class="ls6-sc">${ls6DP(sun ? 'sun' : 'tree', 'ls6-sm')}${ls6DP(k)}</span>`;
const LS6_SUN = {
  bugs: ['dSun', 'dAll'], bins: [['m', 'Melts', 'drop'], ['s', 'Stays the same', 'check']],
  pool: Object.assign(...LS6_MELT.map(k => ({[k]: 'm'})), ...LS6_STAY.map(k => ({[k]: 's'}))),
  sortA: () => LS6_MELT, sortB: () => LS6_STAY,
  sortAsk: 'In the hot sun?', sortSay: 'On a hot sunny day, will it melt? Sort the pictures.', expSay: 'On a hot sunny day, will it melt? Guess, and sort them.',
  sortHint: 'Frozen things melt when they warm up.', expDone: "Let's look after a sunny day!",
  sortBug: ks => ({dAll: [ks.map(() => 'm').join('|')]}),
  sortLook: ks => { const k = ks.find(x => LS6_MELT.includes(x)); return `Look! ${ls6Cap(ls6The(k))} ${ls6Melts(k)}.`; },
  look: (a, b) => ls6Look([[a, a == 'icecream' ? 'The ice cream melted.' : `The ${ls6N(a)} melted into water.`, a == 'icecream' ? null : 'water'], [b, `The ${ls6N(b)} stayed the same.`, b]]),
  // which one melts first, in the sun or in the shade (dSun picks the shade, or "the same"); or which one will melt
  predict(D, st, r, n) {
    if (n == 3 && r() < .5 || n == 4 && r() < .3) {
      const k = ls4Pick(r, LS6_COLD), ch = ls4Shuf(r, ['sun', 'shade', 'same']), lab = {sun: `In the sun`, shade: 'In the shade', same: 'Both the same'};
      const pic = {sun: ls6SunPic(k, 1), shade: ls6SunPic(k, 0), same: `<span class="ls6-eq">=</span>`};
      return ls4Q(D, st, {kind: 'choice', cls: 'pics pk3 ls6-sh', ans: 'sun', choices: ch.map(v => ({v, l: `<span class="ls6-shc">${pic[v]}<small>${lab[v]}</small></span>`, h: true})), sl: {},
        bug: {dSun: ['shade', 'same']}, vsay: v => ({sun: 'in the sun', shade: 'in the shade', same: 'both the same'})[v], look: `Look! ${ls6Cap(ls6The(k))} in the sun melts first.`,
        html: `<div class="emo">${ls6DP(k)}${ls6DP(k)}</div>` + lsAsk('Which melts first?'), ...ls6Say(`One ${ls6N(k)} is in the sun. One is in the shade.`, 'Which melts first?', ls6OrC(ch.map(v => ({sun: 'in the sun', shade: 'in the shade', same: 'both the same'})[v])) + '?'),
        hint: {k: 'text', s: 'Where is it warmer: in the sun, or in the shade?'}, label: `${D.id} sun ${k} ${ch.join('/')}`});
    }
    const ans = ls4Pick(r, LS6_MELT), ks = [ans].concat(ls4Shuf(r, LS6_STAY).slice(0, n - 1)), ch = ls4Shuf(r, ks);
    return ls4Q(D, st, {kind: 'choice', cls: `pics pk${n}`, ans, choices: ls6DCh(ch), sl: {}, bug: {dAll: ks.slice(1)}, vsay: ls6The, look: `Look! ${ls6Cap(ls6The(ans))} ${ls6Melts(ans)}.`,
      html: `<div class="emo" aria-hidden="true">${picFor('sun', '☀')}</div>` + lsAsk('Which one will melt?'), ...ls6Say('It is a hot sunny day.', 'Which one will melt?', ls6OrC(ch.map(ls6The)) + '?'),
      hint: {k: 'text', s: 'Which one is frozen?'}, label: `${D.id} melt ${ch.join('/')}`});
  },
  explain(D, st, r) {
    const ice = r() < .5;
    if (ice) {
      const k = ls4Pick(r, LS6_COLD), head = `<div class="emo">${ls6SunPic(k, 1)}${ls6SunPic(k, 0)}</div>`;
      return ls6Why(D, st, r, head, `${ls6Cap(ls6The(k))} in the sun melted first. Why?`, 'The sun warmed it up.', [['The shade warmed it up.', 'dSun'], ['It was a windy day.', null]],
        `${D.id} why sun ${k}`, 'Sunlight warms things up.');
    }
    const k = ls4Pick(r, LS6_STAY), head = `<div class="emo">${ls6SunPic(k, 1)}</div>`;
    return ls6Why(D, st, r, head, `${ls6Cap(ls6The(k))} sits in the hot sun all day. What will happen?`, 'It will get warm, but it will not melt.', [['It will melt into water.', 'dAll'], ['It will get cold.', null]],
      `${D.id} why ${k} stays`, `${ls6Cap(ls6The(k))} gets warm, but it does not melt.`);
  },
  // Remember: is it alive (the lesson before: Living Things)
  warm: (D, r) => LS6_GROW.predict(D, 0, r, 3),
};
LS6_FLOAT.warm = (D, r) => LS6_SUN.predict(D, 0, r, 3);
/* ---------- TEACH-5S: the words of the drafted lessons the owner has reviewed (part teaches) ----------
   BUILT by tools/build.py from docs/drafts/<stop>.md ("status: reviewed ...") for the scripts that name them (lsDraft5, 52t-lessons5s.js):
   never edit by hand. A draft that is not reviewed is never here, so its lesson is not live with its words (it runs on its hand-written fallback words). */
const LSW5 = {
  "es_animal1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The pet shop needs name tags. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} to say \"el perro\" and \"la vaca\" with you."},
  "es_art1": {"idea":"Listen for el or la. The last letter is only a clue.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Listen for el or la. The last letter is only a clue."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The market needs price tags. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} for a word that ends in o but takes la. (la mano)"},
  "es_body1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The doctor's chart needs labels. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} to point and say \"la mano\" and \"el pie\"."},
  "es_clothes1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The clothes shop needs price tags. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name}: is a shirt \"el camisa\" or \"la camisa\"? (la camisa)"},
  "es_family1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The family album needs labels. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} who is \"la mamá\" and who is \"el papá\"."},
  "es_food1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The snack bar needs menu cards. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name}: is it \"el pan\" or \"la pan\"? (el pan)"},
  "es_house1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["Help me label the rooms and things. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} to show you \"la puerta\" and \"la ventana\"."},
  "es_school1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The classroom needs labels. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name} to say \"el libro\" and \"la mochila\"."},
  "es_trans1": {"idea":"Spanish words for things come with el or la. Learn them together.","beats":{"remember":["Here is a word from before."],"explore":["Listen for el or la. Then sort each picture."],"name":["{a} is an el word.","{b} is a la word.","Spanish words for things come with el or la. Learn them together."],"together":["Sort these into el words and la words.","Listen to the whole word. Then tap its picture.","Say each one quietly. Which one sounds right?"],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The bus station needs signs. Pick the right words."]},"reasons":{"esArt":["Oops. I put the wrong little word in front."],"esEnd":["Oops. I went by the last letter. It is only a clue."],"esWord":["Oops. I picked a different word."]},"home":"Ask {name}: \"moto\" ends in o. Is it \"el moto\" or \"la moto\"?"},
  "sci_earth1": {"idea":"Sunlight warms things up. Ice in the sun melts first.","beats":{"remember":["Do you remember this one?"],"explore":["Guess which ones will melt in the hot sun. Any guess works."],"name":["Look! The {a} melted.","The {b} stayed the same.","Sunlight warms things up. Ice in the sun melts first."],"together":["Sort them again. Is it something frozen?","Think: where is it warmer?","Now pick the reason."],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["Help the park ranger plan for a hot sunny day."]},"reasons":{"dSun":["Oops. The sun warms things more than the shade does."],"dAll":["Oops. Frozen things melt in the sun. These ones stay."]},"home":"Ask {name}: where would ice melt first, in the sun or the shade?"},
  "sci_life1": {"idea":"Living things grow. Toys and rocks do not grow.","beats":{"remember":["Do you remember this one?"],"explore":["Guess which ones will grow bigger. Any guess is fine."],"name":["Look! The {a} grew. The {b} did not.","Living things grow. Toys and rocks do not grow."],"together":["Sort them again. Think: is it alive?","Remember, moving is not the same as growing.","Now pick the reason."],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["The trail needs a sign about living things. Help me."]},"reasons":{"dMove":["Oops. It moves, but it does not grow. It is not alive."],"dStill":["Oops. A plant stays still, but it grows. It is alive."]},"home":"Ask {name}: is a tree alive? How do you know?"},
  "sci_phys1": {"idea":"Size does not decide. Light for its size floats.","beats":{"remember":["Do you remember this one?"],"explore":["Guess: will it float or sink? Any guess is fine."],"name":["Look! The {a} floats. The {b} sinks.","Size does not decide.","Light for its size floats. Heavy for its size sinks."],"together":["Sort them again. Light or heavy for its size?","Do not go by size alone.","Now pick the reason."],"check":["My turn. Check me!","I pick {ans}. Am I right?"],"show":["We are packing for a pond trip. Show me what you know."]},"reasons":{"dBig":["Oops. I went by size. Light for its size floats."]},"home":"Ask {name} to guess what floats in the bath, then try it."},
};
/* ---------- TEACH-5S (v187): the Spanish and Discover lessons (part teaches; their shapes: 52s-bench5s.js) ----------
   In map order. Each is a real stop with the stop's own name; the idea, tonight's question and the fallback Name it line are
   hand-written here, the rest of the fallback is the engine's tone lines and each code's repair line (lsFallback4). Their drafted words
   are batch '5s' (D.b5s): docs/drafts/BATCH5S-READ.md, until the owner approves them.
   Spanish: the "Listen" stop of every unit of things (one el or la word each), and El or La?. The Spanish map is the same for every
   grade, so these lessons are for every child (lsBand), in the pet's tone for the child's age; their lines fit all three ages.
   Not built, and why: the units with no "el" or "la" words (greetings, colours, numbers, feelings, days, months, weather, time, action
   words, opposites: no article to fix; the pet's slip there would be a different lesson shape); Places in Town (its pictures do not show
   the word: el parque is a tree, el restaurante a plate, el mercado a carrot, and the unit shows English under every picture); the
   "Read" and "Spell" stops (their own practice of a unit a lesson has taught); Un, Una & Plurals, Ser, Estar, Tener, Me Gusta and the
   sentence and story stops (other shapes). Discover: the three K-2 science stops of Nature Trail. Not built: Maps & Land and Our
   Community (geography and civics: no prediction to test), and the grade 3-6 science stops (their ideas need diagrams the app does not
   draw: food webs, the water cycle, moon phases, circuits). */
// Hola Plaza
lsDraft5('es_animal1', ls6Spanish('es_animal1', 'Animals', ['animal'], {warmU: 'color', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} to say "el perro" and "la vaca" with you.'}));
// Fiesta Island
lsDraft5('es_food1', ls6Spanish('es_food1', 'Food', ['food'], {warmU: 'animal', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name}: is it "el pan" or "la pan"?'}));
lsDraft5('es_body1', ls6Spanish('es_body1', 'My Body', ['body'], {warmU: 'food', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} to point and say "la mano" and "el pie".'}));
lsDraft5('es_family1', ls6Spanish('es_family1', 'Family', ['family'], {warmU: 'body', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} who is "la mamá" and who is "el papá".'}));
// La Casa
lsDraft5('es_house1', ls6Spanish('es_house1', 'Casa Dulce Casa', ['house'], {warmU: 'family', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} to show you "la puerta" and "la ventana".'}));
lsDraft5('es_clothes1', ls6Spanish('es_clothes1', '¡A Vestirse!', ['clothes'], {warmU: 'house', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name}: is your shirt "el camisa" or "la camisa"?'}));
lsDraft5('es_school1', ls6Spanish('es_school1', 'A la Escuela', ['school'], {warmU: 'clothes', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} to say "el libro" and "la mochila".'}));
// La Ciudad
lsDraft5('es_trans1', ls6Spanish('es_trans1', 'Transport', ['trans'], {warmU: 'school', idea: 'Every Spanish naming word comes with el or la. Learn them together.',
  fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name}: "moto" ends in o. Is it "el moto" or "la moto"?'}));
// Las Frases: every noun the lessons above teach, and the words that break the ending rule (la mano, el papá, la moto)
lsDraft5('es_art1', ls6Spanish('es_art1', 'El or La?', ['animal', 'food', 'body', 'family', 'house', 'clothes', 'school', 'trans'], {warmU: 'trans',
  idea: 'Listen for el or la. The last letter is only a clue.', fb: '{a} is an el word. {b} is a la word.', home: 'Ask {name} for a word that ends in o but takes la.'}));

// Nature Trail (K-2 science): predict, look, explain
lsDraft5('sci_life1', ls6Disc('sci_life1', 'Living Things', LS6_GROW, {first: true, idea: 'Living things grow. Toys and rocks do not grow.',
  fb: 'Look! The {a} grew. The {b} did not.', home: 'Ask {name}: is a tree alive? How do you know?'}));
lsDraft5('sci_earth1', ls6Disc('sci_earth1', 'Sky & Earth', LS6_SUN, {idea: 'Sunlight warms things up. Ice in the sun melts first.',
  fb: 'Look! The {a} melted. The {b} stayed the same.', home: 'Ask {name}: where would ice melt first, in the sun or the shade?'}));
lsDraft5('sci_phys1', ls6Disc('sci_phys1', 'Push, Pull & Stuff', LS6_FLOAT, {idea: 'Size does not decide. Light for its size floats.',
  fb: 'Look! The {a} floats. The {b} sinks.', home: 'Ask {name} to guess what floats in the bath, then try it.'}));
/* ---------- DEEP-15 (BEST-APP roadmap 15): deeper Discover and Spanish (part teaches; the items are in src/data/d-deep15.js) ----------
   deep15Apply() adds the drafted items, once, and only with DEEP15_ON (42d-deep15on.js, BUILT from docs/drafts/DEEP15-READ.md). With 0 it
   does nothing at all: no bank, unit, skill, map, icon or report strand changes. The part's data file calls it as its last line (the app
   loads this part after data.<VER>.js); the Discover and Spanish maps call it again after loading the part (d15Warm, d15Open in 42e-deep15.js).
   What it adds (the order matters for saved review items, which keep a bank index and a stop id):
   - Discover: match and order items at the END of each Nature Trail bank; six new skills (one stop each, max 1) with their own banks; the
     world Discovery Garden (g 1) inserted after Nature Trail. A stop is saved by its id (S.maps, nid), never by its index, so inserting a
     world moves no stars; the index of a running round (G.node) and the world picked in the strip (MAPW) are moved to match.
   - Spanish: words at the END of thirteen units (SPN shares the arrays) and two new units (esReg makes their skills), whose stops go at the
     end of La Casa and La Ciudad (before the boss).
   Returns true when it added them. */
const d15Pic = x => D15_PIC[x] || DISC_PIC[x];
// the choice rows of a new stop: as discRows (d-disc.js), grade 1-2, read aloud with the choices, pictures when every choice has one
function d15Rows(text) {
  return text.trim().split('\n').map(r => {
    const f = r.split('|'), it = {lv: 1, grade: '1-2', q: f[0], a: f[1], d: f[2].split(';'), topic: f[3], aloud: true};
    if (f[4]) it.em = f[4].split(',');
    it.hint = f[5] || D15_HINT[f[3]];
    const all = [it.a, ...it.d];
    if (all.every(d15Pic)) it.cp = Object.fromEntries(all.map(x => [x, d15Pic(x)]));
    return it;
  });
}
// a sort, match or order item of level 1 (read aloud, as the KINDS2 items of Nature Trail); a sort chip shows a picture when all have one
function d15Kind(k) {
  const it = Object.assign({lv: 1, aloud: true}, k);
  if (it.form == 'sort') { const ws = Object.values(it.bins).flat(); if (ws.every(d15Pic)) it.cp = Object.fromEntries(ws.map(w => [w, d15Pic(w)])); }
  return it;
}
/* everything deep15Apply touches is there: the banks (gen2 37-bank.js, filled by the data file), esReg (gen) and the whole of the data file up to
   SCN_W (d-scenes.js, which runs after d-disc.js and d-es.js, so DISC_PIC, ES_UNITS and SPN are set too). Only typeof on var / function /
   const names that are either declared or never declared, so it never throws: in tools/test.js the parts run before the data (no banks yet),
   and when a start-up file is missing or stale the data file stops part way (at esReg without gen, earlier without gen2) and this part's
   last line must then do nothing rather than throw (A11c: the app is refused by dataReady() as before). */
function d15Ready() {
  return typeof BANK == 'object' && !!BANK.sci_life && typeof esReg == 'function' && typeof SCN_W == 'object' && !!SCN_W;
}
function deep15Apply() {
  if (!DEEP15_ON || D15F || !d15Ready()) return false;
  D15F = 1;
  const g = typeof G != 'undefined' && G && G.path && NODES[G.path] && G.node >= 0 && NODES[G.path][G.node] ? nid(NODES[G.path][G.node]) : null;
  const mw = ['disc', 'es'].map(p => [p, MAPW[p] != null && PATHS[p].worlds[MAPW[p]] ? PATHS[p].worlds[MAPW[p]].id : null]);
  // Discover
  for (const id in D15.top) BANK[id].push(...D15.top[id].map(d15Kind));
  for (const s of D15.disc) {
    BANK[s.id] = d15Rows(s.rows).concat(s.kinds.map(d15Kind));
    SK[s.id] = {t: s.t, e: s.e, area: 'disc', max: 1, bank: s.id, gen: lv => genBank(s.id, lv)};
    ICO_SK[s.id] = s.ico;
  }
  PATHS.disc.worlds.splice(1, 0, D15.world);
  SCN_W[D15.world.id] = 'garden';
  if (typeof REP != 'undefined') for (const st of REP.STRANDS) if (D15.strands[st[0]]) st[1] += ' ' + D15.strands[st[0]];
  // Spanish
  for (const id in D15.es) ES_UNITS.find(u => u.id == id).items.push(...D15.es[id]);
  for (const id in D15.esConfuse) { const u = ES_UNITS.find(x => x.id == id); u.confuse = (u.confuse || []).concat(D15.esConfuse[id]); }
  for (const u of D15.esNew) { ES_UNITS.push(u); SPN[u.id] = u.items; esReg(u); }
  for (const wid in D15.esAt) (PATHS.es.full || PATHS.es.worlds).find(w => w.id == wid).nodes.push(...D15.esAt[wid]);
  buildNodes('disc');
  buildNodes('es');
  for (const [p, wid] of mw) if (wid) MAPW[p] = PATHS[p].worlds.findIndex(w => w.id == wid);
  if (g) G.node = NODES[G.path].findIndex(n => nid(n) == g);
  return true;
}
/* ---------- DISC-46: Discover worlds for grades 4 and 6 (part teaches; the items are in src/data/d-disc46.js) ----------
   disc46Apply() adds the drafted worlds, once, and only with DISC46_ON (42m-disc46on.js, BUILT from docs/drafts/DISC46-READ.md). With 0
   it does nothing at all: no bank, skill, map, icon, scene or report strand changes. The part's data file calls it as its last line (the
   app loads this part after data.<VER>.js); the Discover map calls it again after loading the part (d46Warm, d46Open in 42n-disc46.js).
   What it adds, as DEEP-15 did (52y-deep15.js): twelve new skills (one stop each, max 1) with their own banks; Canyon Trail (g 4) after
   Science Lab and Volcano Ridge (g 6) after Star Observatory, placed by world id, so it does not matter whether DEEP-15's Discovery Garden
   is in yet. A stop is saved by its id (S.maps, nid), never by its index, so inserting worlds moves no stars; the index of a running round
   (G.node) and the world picked in the strip (MAPW.disc) are moved to match. Returns true when it added them. */
// the choice rows of a new stop: as discRows (d-disc.js), for grade 4 or 6: no read-aloud list, a picture of the subject when the row has one
function d46Rows(text, grade) {
  return text.trim().split('\n').map(r => {
    const f = r.split('|'), it = {lv: 1, grade, q: f[0], a: f[1], d: f[2].split(';'), topic: f[3]};
    if (f[4]) it.em = f[4].split(',');
    it.hint = f[5] || D46_HINT[f[3]];
    return it;
  });
}
/* everything disc46Apply touches is there: the banks (gen2 37-bank.js, filled by the data file) and the data file up to SCN_W (d-scenes.js).
   Only typeof on names that are either declared or never declared, so it never throws: in tools/test.js the parts run before the data (no
   banks yet), and when a start-up file is missing or stale the data file stops part way and this part's last line must then do nothing
   rather than throw (A11c: the app is refused by dataReady() as before). */
function d46Ready() {
  return typeof BANK == 'object' && !!BANK.sci_life && typeof genBank == 'function' && typeof SCN_W == 'object' && !!SCN_W;
}
function disc46Apply() {
  if (!DISC46_ON || D46F || !d46Ready()) return false;
  D46F = 1;
  const g = typeof G != 'undefined' && G && G.path && NODES[G.path] && G.node >= 0 && NODES[G.path][G.node] ? nid(NODES[G.path][G.node]) : null;
  const W = PATHS.disc.worlds, mw = MAPW.disc != null && W[MAPW.disc] ? W[MAPW.disc].id : null;
  for (const s of D46.disc) {
    BANK[s.id] = d46Rows(s.rows, s.grade).concat(s.kinds.map(k => Object.assign({lv: 1}, k)));
    SK[s.id] = {t: s.t, e: s.e, area: 'disc', max: 1, bank: s.id, gen: lv => genBank(s.id, lv)};
    ICO_SK[s.id] = s.ico;
  }
  for (const x of D46.worlds) { W.splice(W.findIndex(w => w.id == x.after) + 1, 0, x.w); SCN_W[x.w.id] = x.scene; }
  if (typeof REP != 'undefined') for (const st of REP.STRANDS) if (D46.strands[st[0]]) st[1] += ' ' + D46.strands[st[0]];
  buildNodes('disc');
  if (mw) MAPW.disc = W.findIndex(w => w.id == mw);
  if (g) G.node = NODES[G.path].findIndex(n => nid(n) == g);
  return true;
}
/* ---------- ES-MORE: more Spanish weather and feelings words (part teaches; the words are in src/data/d-es-more.js) ----------
   esMoreApply() adds them, once, and only with ESMORE_ON (42f-esmoreon.js, BUILT from docs/drafts/ES-MORE-READ.md). With 0 it does
   nothing at all: no unit, word, picture or drawing changes. With 1 it adds words at the END of the units weather and feel (SPN shares
   the arrays, so the learn cards and the questions see them, and a saved review item keeps its place), their confuse pairs and caption
   words, and their drawings (ART names wx-*, read only at render time, so nothing else in the app changes its pictures). No new stop,
   unit or skill. The data file calls it as its last line; with the gate on, the Spanish map loads the part (46-home.js).
   Returns true when it added them. */
let ESMF = 0; // 1 once esMoreApply has run
/* the same test as DEEP-15's d15Ready (52y-deep15.js): only typeof on var / function names, so it never throws. In tools/test.js the parts
   run before the data, and when a start-up file is missing or stale the data file stops part way: then this does nothing (A11c). */
function esmReady() {
  return typeof BANK == 'object' && !!BANK.sci_life && typeof esReg == 'function' && typeof SCN_W == 'object' && !!SCN_W;
}
function esMoreApply() {
  if (!ESMORE_ON || ESMF || !esmReady()) return false;
  ESMF = 1;
  for (const id in ESM.es) {
    const u = ES_UNITS.find(x => x.id == id);
    u.items.push(...ESM.es[id]);
    if (ESM.confuse[id]) u.confuse = (u.confuse || []).concat(ESM.confuse[id]);
    if (ESM.cap[id] && u.cap !== 1) u.cap = (u.cap || []).concat(ESM.cap[id]);
  }
  Object.assign(ART, ESM.art);
  return true;
}
/* RELA-PICS (review fix 4), part teaches (the Spanish and Discover maps load it; until then the old emoji shows). DESIGN_SYSTEM 6.5.
   Discover: a US flag (13 stripes, 7 red, 6 white) for "The flag of the United States has ___ stripes" and a compass rose with no
   letters (north red) for "On a compass, the letter N stands for ___".
   Spanish: la clase a chalkboard (was a bell), nuevo a new shoe (the NEW sign), viejo a worn shoe (an old man: rude in Mexico), bajo
   a short person beside a tall one (an arrow), por favor open hands (a face read as sad); set as the items' art names here.
   Icons of the lazy worlds: seedling (Seeds & Plants), cloud (Weather Watch), volcano (Volcano Ridge), added to the sprite. */
Object.assign(ART, {
  'us-flag':
    '<rect x="8" y="5" width="4" height="56" rx="2" fill="var(--a-n2)"/><rect x="8" y="5" width="2.6" height="56" rx="1.3" fill="var(--a-n)"/>' +
    '<circle cx="10" cy="5" r="3" fill="var(--a-y)"/><rect x="14" y="8" width="46" height="32.5" fill="var(--a-w3)"/>' +
    '<rect x="14" y="8" width="45" height="31.5" fill="var(--a-w)"/>' +
    '<path fill="var(--a-r)" d="M14 8H60V10.5H14ZM14 13H60V15.5H14ZM14 18H60V20.5H14ZM14 23H60V25.5H14ZM14 28H60V30.5H14ZM14 33H60V35.5H14ZM14 38H60V40.5H14Z"/>' +
    '<rect x="14" y="8" width="22" height="17.5" fill="var(--a-b2)"/>' +
    '<circle cx="17.5" cy="11" r="1.1" fill="var(--a-w)"/><circle cx="22.5" cy="11" r="1.1" fill="var(--a-w)"/><circle cx="27.5" cy="11" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="32.5" cy="11" r="1.1" fill="var(--a-w)"/><circle cx="20" cy="15" r="1.1" fill="var(--a-w)"/><circle cx="25" cy="15" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="30" cy="15" r="1.1" fill="var(--a-w)"/><circle cx="17.5" cy="19" r="1.1" fill="var(--a-w)"/><circle cx="22.5" cy="19" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="27.5" cy="19" r="1.1" fill="var(--a-w)"/><circle cx="32.5" cy="19" r="1.1" fill="var(--a-w)"/><circle cx="20" cy="23" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="25" cy="23" r="1.1" fill="var(--a-w)"/><circle cx="30" cy="23" r="1.1" fill="var(--a-w)"/>' +
    '<rect x="14" y="38" width="46" height="2.5" fill="var(--a-r2)"/><rect x="4" y="58" width="12" height="4" rx="2" fill="var(--a-e)"/>',
  'compass-rose':
    '<circle cx="33" cy="33" r="28" fill="var(--a-n2)"/><circle cx="31.6" cy="31.6" r="26.6" fill="var(--a-n)"/>' +
    '<circle cx="32" cy="32" r="22" fill="var(--a-m3)"/><circle cx="31.4" cy="31.4" r="21" fill="var(--a-m1)"/>' +
    '<path fill="var(--a-e1)" d="M32 32L45 19L38 34ZM32 32L19 45L26 30ZM32 32L45 45L30 38ZM32 32L19 19L34 26Z"/>' +
    '<path fill="var(--a-e2)" d="M32 32L52 32L36 36.5ZM32 32L12 32L28 27.5ZM32 32L32 52L27.5 36Z"/>' +
    '<path fill="var(--a-e)" d="M32 32L52 32L36 27.5ZM32 32L12 32L28 36.5ZM32 32L32 52L36.5 36Z"/>' +
    '<path fill="var(--a-r)" d="M32 9L36.5 28L32 32Z"/><path fill="var(--a-r2)" d="M32 9L27.5 28L32 32Z"/>' +
    '<circle cx="32" cy="32" r="3" fill="var(--a-k2)"/><circle cx="31.2" cy="31.2" r="1" fill="var(--a-w)"/>' +
    '<rect x="30.6" y="3" width="2.8" height="4" rx="1.4" fill="var(--a-y)"/>',
});

const ARTSHOE=(s,u)=>'<path fill="var(--a-'+s+')" d="M5 48H58Q60 48 60 52.5V55.5Q60 60 57 60H8Q5 60 5 55.5Z"/><path fill="var(--a-'+u+'2)" d="M8 48V30Q8 24 12 24H22L28 33L42 36Q56 39 58 48Z"/><path fill="var(--a-'+u+')" d="M9.4 45V30.6Q9.4 26.4 12.4 26.4H21.4L27.2 34.8L41.6 38.1Q52 40.5 55 45Z"/>';
Object.assign(ART, {
  chalkboard: '<rect x="6" y="8" width="52" height="38" rx="3" fill="var(--a-n2)"/><rect x="6" y="7" width="50" height="36" rx="3" fill="var(--a-n)"/><rect x="10" y="11" width="42" height="28" rx="1.5" fill="var(--a-g3)"/><path fill="none" stroke="var(--a-w)" stroke-width="2" d="M14 31L19 18L24 31M16 26H22M29 18V31H33.5Q38 31 38 28T33.5 25H29M29 18H33Q37 18 37 21.5T33 25M46 20Q41 17 41 24.5T46 30"/><rect x="8" y="42" width="48" height="4" rx="2" fill="var(--a-n3)"/><rect x="42" y="40" width="7" height="2.6" rx="1" fill="var(--a-w)"/><rect x="8" y="50" width="20" height="4" rx="1.5" fill="var(--a-o)"/><rect x="36" y="50" width="20" height="4" rx="1.5" fill="var(--a-o)"/><path fill="none" stroke="var(--a-o3)" stroke-width="2.4" d="M11 54V61M25 54V61M39 54V61M53 54V61"/>',
  short: '<rect x="3" y="58" width="58" height="3.4" rx="1.7" fill="var(--a-e2)"/><circle cx="17" cy="9" r="6.5" fill="var(--a-e1)"/><rect x="9" y="17" width="16" height="41" rx="8" fill="var(--a-e1)"/><circle cx="44" cy="28" r="8.4" fill="var(--a-s2)"/><circle cx="43.2" cy="27.2" r="7.6" fill="var(--a-s)"/><rect x="33" y="38" width="22" height="20" rx="10" fill="var(--a-o2)"/><rect x="33" y="38" width="20" height="18.4" rx="9" fill="var(--a-o)"/><ellipse cx="39.6" cy="25" rx="2" ry="3" fill="var(--a-s1)"/><ellipse cx="38" cy="44" rx="2" ry="4" fill="var(--a-o1)"/>',
  please: '<path fill="var(--a-b2)" d="M10 50H26V60H10ZM38 50H54V60H38Z"/><path fill="var(--a-s2)" d="M4 26Q2 52 31 52H33Q62 52 60 26Q48 34 32 34T4 26Z"/><path fill="var(--a-s)" d="M6 27Q5 48 31 49V35Q16 35 6 27ZM58 27Q59 48 33 49V35Q48 35 58 27Z"/><path fill="var(--a-s)" d="M4 26Q2 16 7 15Q11 16 11 29ZM60 26Q62 16 57 15Q53 16 53 29Z"/><path fill="none" stroke="var(--a-s3)" stroke-width="1.6" d="M32 36V50M14 40Q20 44 26 44M50 40Q44 44 38 44M4.6 20H9M4.4 24H9.6M59.4 20H55M59.6 24H54.4"/><ellipse cx="14" cy="34" rx="3" ry="1.8" fill="var(--a-s1)" opacity="0.7"/>',
  'shoe-new': ARTSHOE('w3', 'b') + '<path fill="none" stroke="var(--a-w)" stroke-width="2" d="M24 30L27 34.5M28 27L31 31.5M32 30L35 34.5"/><rect x="12" y="30" width="6" height="3" rx="1" fill="var(--a-b1)"/><path fill="var(--a-y)" d="M50 6L52 13L59 15L52 17L50 24L48 17L41 15L48 13Z"/><path fill="var(--a-y)" d="M34 10L35 14L39 15L35 16L34 20L33 16L29 15L33 14Z"/>',
  'shoe-old': ARTSHOE('e2', 'n') + '<path fill="none" stroke="var(--a-e3)" stroke-width="1.6" d="M24 49.5L26 58.5M44 49.5L42 58.5"/><rect x="33" y="37.5" width="8" height="9" rx="1" fill="var(--a-t1)" transform="rotate(-8 37 42)"/><ellipse cx="50" cy="43.5" rx="3" ry="2.7" fill="var(--a-n3)"/><path fill="none" stroke="var(--a-n3)" stroke-width="1.6" d="M13 34.5L17 37.5M15 40.5L18 42M24 30L27 34.5Q30 45 26 54"/>',
});
try { // ES_UNITS is in the data file, loaded first (a test harness that reads every file at once may not have it yet)
  for (const u of ES_UNITS) for (const it of u.items) {
    const a = {clase: 'chalkboard', nuevo: 'shoe-new', viejo: 'shoe-old', bajo: 'short', 'por favor': 'please'}[it[0]];
    if (a) it[4] = a;
  }
} catch (e) {}
Object.assign(ICONS, {
  seedling: '<path fill="var(--ic3,currentColor)" opacity=".4" d="M3 21.5q9-6 18 0Z"/><path d="M11 19V12h2v7ZM12 12.4C12 7 8.5 4.6 2.6 4.8C2.6 10 6.6 13 12 12.4ZM12 11C12 6.6 15 3.6 21.4 3.8C21.4 9.2 17.4 11.6 12 11Z"/>',
  cloud: '<circle fill="var(--ic3,currentColor)" opacity=".4" cx="16.5" cy="7" r="5"/><path d="M7 19.5a5 5 0 0 1-.6-10A6.2 6.2 0 0 1 18 9a5.2 5.2 0 0 1-.6 10.5Z"/>',
  volcano: '<path fill="var(--ic3,currentColor)" opacity=".4" d="M8.6 8.4C6.6 4.6 10.4 2.4 12.2 4.6C13.6 1.6 19 3 17 6.6C15.6 8.4 10.6 9.4 8.6 8.4Z"/>' +
    '<path d="M1.6 21.6L8 10H10.6L12 12.4L13.4 10H16L22.4 21.6Z"/>',
});
try {
  const sp = document.getElementById('ico-sprite');
  for (const n of ['seedling', 'cloud', 'volcano']) if (sp && !document.getElementById('i-' + n)) sp.insertAdjacentHTML('beforeend', `<symbol id="i-${n}" viewBox="0 0 24 24" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</symbol>`);
} catch (e) {}
/* RELB-MAPS (review fix 8), part teaches (the Discover map loads it). Pictures for Discover questions that ask about a picture:
   a US state map, Earth's layers, a wave, a plant cell and an animal cell. No words in any picture (aria-hidden).
   DPIC(id, item, form) (called by bankBuild, 37-bank.js, for a choice item with no picture of its own) gives the picture or ''.
   Before the part loads DPIC is not defined, so the question shows as before, without the picture. No data row changes.
   A part is highlighted only when the question names it, and never when the answer or a choice names it too (the shaded state is
   the one asked about, never the answer: "Which state shares a border with Ohio?" shades Ohio). With two or more named parts
   nothing is highlighted (shading three layers would leave the fourth as the answer).
   The map paths are made by tools/usmap.py (hand-typed corners, projected and rounded; neighbours checked against DISC_ADJ). */
const USMAP = {AK:'M40 132 47 165 54 168 57 164 71 174 69 178 63 173 56 170 49 166 42 167 37 165 32 169 28 170 29 165 25 171 19 179 12 183 2 186 8 182 16 173 19 172H12L10 167 6 165 5 160 7 156 13 153 14 151 6 150 4 146 9 144 13 143 10 140 8 137 13 134 15 131 21 128 27 130 34 132Z',AL:'M219 95 231 94 234 106 236 117 223 118 224 122H220L219 113Z',AR:'M189 88 209 87 208 90H211L209 96 206 102V108H192V105L190 104V94Z',AZ:'M102 77 124 81 119 113 110 112 93 102 94 101 97 88 101 83Z',CA:'M66 39 83 44 78 60 97 88 94 101 82 100 78 90 69 85 66 72V64L63 51 62 47Z',CO:'M127 58 148 61H157L156 67 155 84H151L124 81Z',CT:'M276 45 283 43 284 47 280 49 277 51V50Z',DE:'M270 60 271 59V61L273 64 275 67H272Z',FL:'M223 118 236 117 237 118 250 117 254 116 256 123 261 130 264 137 265 145 261 147 256 143 251 135 249 126 243 122H240L235 124 229 121 224 122Z',GA:'M231 94 237 93H242L245 96 249 100 254 108V116L250 117 237 118 236 117 234 106Z',HI:'M105 173 112 177 114 179 108 184 104 177ZM99 167 104 168 101 170 99 168ZM94 165H99L96 166ZM86 161 91 164H87ZM74 156H78L77 159 74 158Z',IA:'M181 48 202 47 205 53 207 57 204 60 202 65H184L182 59 181 54Z',ID:'M103 8H107L106 14 110 24 111 30 115 37H122L119 51 107 49 95 47 98 34 100 24V22Z',IL:'M205 53 217 52 218 56 220 70V74L218 79 214 84 212 82 208 74 202 65 204 60 207 57Z',IN:'M218 56H221L230 55 232 70 228 75 223 78 218 79 220 74V70Z',KS:'M156 67 186 68 187 72 189 73V85L155 84Z',KY:'M214 84 212 87H219L238 84 245 77 242 73 237 72 232 70 228 75 223 78 218 79Z',LA:'M192 108H206L204 114V119H213L214 123 217 129 212 130 205 128 193 127 194 120 192 114Z',MA:'M276 41 279 40 286 38V40L288 42 290 41 291 43 289 44 287 46 285 43H283L276 45Z',MD:'M254 63 270 60 272 67H275L274 69 271 70 269 63 268 65 270 70 266 69 265 66 262 64 259 63 255 66Z',ME:'M281 24 284 20 283 16 285 11 289 10 291 11 293 19 298 23 292 27 287 33 286 36 284 33Z',MI:'M221 56 230 55 235 54 236 51 239 49V47L237 42 236 41 232 44 234 40 233 36 227 32V34L222 38V46L223 51ZM205 30 214 24 216 29 226 27 228 28 230 30 227 31H224L218 33 216 37 214 33Z',MN:'M178 16H186L194 19 203 21H207L198 29 197 33 195 36 198 42 202 47 181 48 180 37V34L179 28Z',MO:'M184 65H202L208 74 212 82 214 84 212 87 211 90H208L209 87 189 88V85V73L187 72 186 68Z',MS:'M209 96 219 95V113L220 122 214 123 213 119H204V114L206 108V102Z',MT:'M107 8 152 15 151 32 150 38 122 34V37H115L111 30 110 24 106 14Z',NC:'M273 78 247 83 244 87 238 91 237 93H242L246 91H252L253 92 258 91 264 96 267 95 271 90 273 89 277 85 275 81Z',ND:'M152 15 178 16 179 28 180 34 151 32Z',NE:'M149 49 172 50 181 54 182 59 184 65 186 68 156 67 157 61H148Z',NH:'M280 26 281 24 284 33 286 36V38L279 40V31Z',NJ:'M276 51V53L277 55V58L275 64 271 61V59L273 57 271 53 272 50Z',NM:'M124 81 151 84V87L149 113 132 111V112L124 111 123 114 119 113Z',NV:'M83 44 95 47 107 49 102 77 101 83 97 88 78 60Z',NY:'M250 49 253 45 252 43 263 39V35L268 30 273 28 275 36 276 41V45L277 50V51L284 49 280 52 276 54V53V51L272 50 269 47 251 51Z',OH:'M230 55 235 54 239 56 243 55 247 51 249 59V62L245 68 242 73 237 72 232 70Z',OK:'M151 84H155L189 85V88L190 94V104L183 103 178 104 169 101 164 99V88L151 87Z',OR:'M73 16 77 21 84 22H92L100 24 98 34 95 47 83 44 66 39V34Z',PA:'M247 51 250 49 251 51 269 47 272 50 271 53 273 57 271 59 270 60 254 63 250 64 249 59Z',RI:'M283 43H285L287 46 284 47Z',SC:'M242 93 245 96 249 100 254 108 259 104 262 99 264 96 258 91 253 92 252 91H246Z',SD:'M151 32 180 34V37L181 48V54L172 50 149 49 150 38Z',TN:'M212 87H219L238 84 247 83 244 87 238 91 237 93 231 94 219 95 209 96 211 90Z',TX:'M151 87 164 88V99L169 101 178 104 183 103 190 104 192 105V108V114L194 120 193 127 189 129 180 135 175 140 176 148 167 145 165 139 161 135 156 126 151 125 147 130 140 126 132 112V111L149 113Z',UT:'M107 49 119 51V57L127 58 124 81 102 77Z',VA:'M262 64 265 66 266 69 270 70V74L272 76 273 78 247 83 238 84 245 77 253 76 257 71 259 66ZM274 69 271 70 272 75 273 73Z',VT:'M273 28 280 26 279 31V40L276 41 275 36Z',WA:'M74 3 82 2 103 8 100 22V24L92 22H84L77 21 73 16 74 12Z',WI:'M198 29 202 28 205 30 214 33 216 37 219 36 217 43V52L205 53 202 47 198 42 195 36 197 33Z',WV:'M249 59 250 64 254 63 255 66 259 63 262 64 259 66 257 71 253 76 245 77 242 73 245 68 249 62Z',WY:'M122 34 150 38 149 49 148 61 127 58 119 57V51L122 37Z'};
const USRING = {CT:[280,47],DE:[272,63],RI:[285,45]};
const DPIC = (() => {
  const low = s => String(s).toLowerCase();
  const svg = (vb, body, cls) => `<svg class="art dpic ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
  // the names of the parts a question names, longest first; a part also named by the answer or a choice is dropped
  const named = (it, names) => {
    let q = ' ' + low(it.q.replace(/\*/g, '')) + ' ';
    const ch = [it.a, ...(it.d || [])].map(low), out = [];
    for (const n of names) {
      const rx = new RegExp('\\b' + n + 's?\\b');
      if (!rx.test(q)) continue;
      q = q.replace(new RegExp(rx.source, 'g'), ' ');
      if (!ch.some(c => c.includes(n))) out.push(n); else out.push(null);
    }
    return out;
  };
  const one = ns => ns.length == 1 && ns[0] ? ns[0] : null;

  // ---- the US map: states named by the question shaded; a small state also gets a ring ----
  let ST = null;
  const states = () => ST || (ST = DISC_ST.trim().split('\n').map(r => r.split('|')).map(f => [f[0], f[1]]).sort((a, b) => b[1].length - a[1].length));
  // the states a text names, longest name first ("West Virginia" is not also Virginia); a city, river, lake or mountain named
  // after a state is not the state (New York City, Kansas City, the Ohio River, Lake Michigan, the Sierra Nevada, Mount Washington)
  const statesIn = t => {
    t = ' ' + String(t).replace(/Washington, D\.C\./g, ' ').replace(/\b(Lake|Mount|Sierra) [A-Z][a-z]+|\b[A-Z][a-z]+ (City|Falls|River|Mountains?)\b/g, ' ') + ' ';
    const out = [];
    for (const [c, n] of states()) {
      const rx = new RegExp('\\b' + n + '\\b', 'g');
      if (rx.test(t)) { out.push(c); t = t.replace(rx, ' '); }
    }
    return out;
  };
  function map(it) {
    const hit = statesIn(it.q), ch = [it.a, ...(it.d || [])].flatMap(statesIn);
    if (hit.some(c => ch.includes(c))) return ''; // the answer or a choice names an asked state: no map at all
    if (!hit.length) return '';
    const rest = Object.keys(USMAP).filter(c => !hit.includes(c)).map(c => USMAP[c]).join('');
    return svg('0 0 300 190',
      '<rect x="1" y="126" width="72" height="62" rx="4" fill="none" stroke="var(--a-t2)" stroke-width=".8"/>' +
      '<rect x="74" y="152" width="44" height="36" rx="4" fill="none" stroke="var(--a-t2)" stroke-width=".8"/>' +
      `<path fill="var(--a-t1)" stroke="var(--a-t3)" stroke-width=".7" d="${rest}"/>` +
      hit.map(c => `<path fill="var(--a-r2)" stroke="var(--a-r3)" stroke-width=".9" d="${USMAP[c]}"/>` +
        (USRING[c] ? `<circle cx="${USRING[c][0]}" cy="${USRING[c][1]}" r="9" fill="none" stroke="var(--a-r2)" stroke-width="2"/>` : '')).join(''),
      'dmap');
  }

  // ---- Earth's layers: a globe with a quarter cut away (radii to scale but the crust, which is drawn thicker) ----
  const arc = (r0, r1) => { // the cut-away quarter (top right) of a ring from r0 to r1, centre 60 60
    const c = 60;
    return r0 ? `M${c} ${c - r1}A${r1} ${r1} 0 0 1 ${c + r1} ${c}H${c + r0}A${r0} ${r0} 0 0 0 ${c} ${c - r0}Z` : `M${c} ${c}V${c - r1}A${r1} ${r1} 0 0 1 ${c + r1} ${c}Z`;
  };
  const LAY = [['crust', 54, 50, 'n'], ['mantle', 50, 30, 'o'], ['outer core', 30, 11, 'y'], ['inner core', 11, 0, 'y1']];
  function earth(it) {
    const n = one(named(it, ['inner core', 'outer core', 'core', 'mantle', 'crust']));
    const on = l => n && (n == l || n == 'core' && / core/.test(l));
    let b = '<circle cx="60" cy="60" r="54" fill="var(--a-b2)"/><circle cx="58" cy="58" r="51" fill="var(--a-b)"/>' +
      '<path fill="var(--a-g)" d="M14 40Q22 24 38 22Q46 30 40 40Q30 38 28 50Q34 62 26 74Q14 64 14 40ZM34 84Q46 78 56 86Q58 100 48 108Q36 100 34 84Z"/>' +
      '<ellipse cx="24" cy="30" rx="7" ry="4" fill="var(--a-w)" opacity=".35" transform="rotate(-35 24 30)"/>';
    b += `<path fill="var(--a-w)" d="${arc(0, 54)}"/>`;
    for (const [l, r1, r0, h] of LAY) b += `<path fill="var(--a-${h})" d="${arc(r0, r1)}"${n && !on(l) ? ' opacity=".45"' : ''}/>`;
    if (n) { const [, r1, r0] = n == 'core' ? ['', 30, 0] : LAY.find(x => x[0] == n); b += `<path fill="none" stroke="var(--a-k)" stroke-width="2" d="${arc(r0, r1)}"/>`; }
    return svg('0 0 120 120', b, 'dearth');
  }

  // ---- a wave: rest line, crests and troughs (dots), amplitude (up arrow) and wavelength (arrow between two crests) ----
  function wave(it) {
    const n = one(named(it, ['wavelength', 'amplitude', 'crest', 'trough']));
    const c = p => n == p ? 'var(--a-r2)' : 'var(--a-e3)', w = p => n == p ? 2.6 : 1.6;
    const ar = (p, d, h) => `<path fill="none" stroke="${c(p)}" stroke-width="${w(p)}" d="${d}"/><path fill="${c(p)}" d="${h}"/>`;
    const dot = (p, xs, y) => xs.map(x => `<circle cx="${x}" cy="${y}" r="${n == p ? 4.2 : 2.8}" fill="${c(p)}"/>`).join('');
    return svg('0 0 178 84',
      '<path fill="none" stroke="var(--a-e2)" stroke-width="1.2" opacity=".8" d="M6 47H174"/>' +
      '<path fill="none" stroke="var(--a-b2)" stroke-width="5" d="M10 47Q25 7 40 47T70 47T100 47T130 47T160 47"/>' +
      '<path fill="none" stroke="var(--a-b1)" stroke-width="1.6" d="M18 32Q25 25 31 31M78 32Q85 25 91 31M138 32Q145 25 151 31"/>' +
      ar('wavelength', 'M29 12H81M25 6V18M85 6V18', 'M25 12L31 8.5V15.5ZM85 12L79 8.5V15.5Z') +
      ar('amplitude', 'M168 43V31M150 27H172', 'M168 27L164.5 33H171.5ZM168 47L164.5 41H171.5Z') +
      dot('crest', [25, 85, 145], 27) + dot('trough', [55, 115], 67), 'dwave');
  }

  // ---- cells: a plant cell (wall, membrane, big vacuole, chloroplasts, nucleus) and an animal cell ----
  function cell(it) {
    const n = one(named(it, ['cell wall', 'cell membrane', 'membrane', 'wall', 'chloroplast', 'cytoplasm', 'nucleus', 'vacuole']));
    const p = {'cell wall': 'wall', 'cell membrane': 'membrane'}[n] || n, q = low(it.q);
    const plant = /plant/.test(q), animal = /animal/.test(q), both = plant == animal;
    const hl = (k, d) => p == k ? `<path fill="none" stroke="var(--a-k)" stroke-width="2.2" d="${d}"/>` : '';
    const P = (x) => `<rect x="${x + 4}" y="6" width="84" height="72" rx="8" fill="var(--a-g2)"/>` +
      `<rect x="${x + 9}" y="11" width="74" height="62" rx="5" fill="var(--a-g1)"/>` +
      `<rect x="${x + 11}" y="13" width="70" height="58" rx="4" fill="var(--a-m1)"/>` +
      `<rect x="${x + 36}" y="18" width="40" height="40" rx="10" fill="var(--a-c1)"/>` +
      [[18, 22], [20, 58], [44, 64], [70, 64]].map(([cx, cy]) => `<ellipse cx="${x + cx}" cy="${cy}" rx="6" ry="3.4" fill="var(--a-g)"/><path fill="none" stroke="var(--a-g3)" stroke-width="1" d="M${x + cx - 3} ${cy}H${x + cx + 3}"/>`).join('') +
      `<circle cx="${x + 24}" cy="40" r="9" fill="var(--a-v)"/><circle cx="${x + 26}" cy="42" r="3.4" fill="var(--a-v3)"/>` +
      (p == 'wall' ? `<rect x="${x + 4}" y="6" width="84" height="72" rx="8" fill="none" stroke="var(--a-k)" stroke-width="2.2"/>` : '') +
      hl('membrane', `M${x + 14} 11H${x + 78}Q${x + 83} 11 ${x + 83} 16V68Q${x + 83} 73 ${x + 78} 73H${x + 14}Q${x + 9} 73 ${x + 9} 68V16Q${x + 9} 11 ${x + 14} 11Z`) +
      hl('vacuole', `M${x + 46} 18H${x + 66}Q${x + 76} 18 ${x + 76} 28V48Q${x + 76} 58 ${x + 66} 58H${x + 46}Q${x + 36} 58 ${x + 36} 48V28Q${x + 36} 18 ${x + 46} 18Z`) +
      hl('nucleus', `M${x + 15} 40A9 9 0 1 0 ${x + 33} 40A9 9 0 1 0 ${x + 15} 40Z`) +
      (p == 'chloroplast' ? [[18, 22], [20, 58], [44, 64], [70, 64]].map(([cx, cy]) => `<ellipse cx="${x + cx}" cy="${cy}" rx="7" ry="4.4" fill="none" stroke="var(--a-k)" stroke-width="1.8"/>`).join('') : '') +
      (p == 'cytoplasm' ? `<rect x="${x + 11}" y="13" width="70" height="58" rx="4" fill="none" stroke="var(--a-k)" stroke-width="2.2"/>` : '');
    const A = (x) => `<ellipse cx="${x + 46}" cy="43" rx="42" ry="34" fill="var(--a-p2)"/>` +
      `<ellipse cx="${x + 45}" cy="42" rx="39" ry="31" fill="var(--a-p1)"/>` +
      `<ellipse cx="${x + 46}" cy="43" rx="37" ry="29" fill="var(--a-m1)"/>` +
      [[22, 30, 20], [66, 58, -30], [70, 28, 15]].map(([cx, cy, r]) => `<ellipse cx="${x + cx}" cy="${cy}" rx="7" ry="3.6" fill="var(--a-o)" transform="rotate(${r} ${x + cx} ${cy})"/>`).join('') +
      `<circle cx="${x + 30}" cy="58" r="4" fill="var(--a-c1)"/><circle cx="${x + 46}" cy="42" r="11" fill="var(--a-v)"/><circle cx="${x + 48}" cy="44" r="4" fill="var(--a-v3)"/>` +
      hl('membrane', `M${x + 4} 43A42 34 0 1 0 ${x + 88} 43A42 34 0 1 0 ${x + 4} 43Z`) +
      hl('nucleus', `M${x + 35} 42A11 11 0 1 0 ${x + 57} 42A11 11 0 1 0 ${x + 35} 42Z`) +
      hl('vacuole', `M${x + 26} 58A4 4 0 1 0 ${x + 34} 58A4 4 0 1 0 ${x + 26} 58Z`) +
      (p == 'cytoplasm' ? hl('cytoplasm', `M${x + 9} 43A37 29 0 1 0 ${x + 83} 43A37 29 0 1 0 ${x + 9} 43Z`) : '');
    if (both) return svg('0 0 200 84', P(0) + A(106), 'dcell2');
    return svg('0 0 96 84', plant ? P(0) : A(2), 'dcell');
  }

  const SC = {sci_deep: 1};
  return (id, it, form) => {
    if (form != 'choice' && form != 'wide' || it.em || it.pic || it.grid || typeof it.q != 'string') return '';
    try {
      if (/^(geo|civ)_?/.test(id)) return map(it);
      if (SC[id] || id == 'sci_earth' && /\b(crust|mantle|core)\b|Earth's layers|layers? of Earth/i.test(it.q)) return earth(it);
      if ((it.topic == 'wavepat' || it.topic == 'waves') && /\b(waves?|crests?|troughs?|amplitude|wavelength)\b/i.test(it.q)) return wave(it);
      if (id == 'sci_life' && it.topic == 'cells' && /\bcells?\b/i.test(it.q)) return cell(it);
    } catch (e) {}
    return '';
  };
})();
/* ---------- DEEP-15 (BEST-APP roadmap 15): deeper Discover and Spanish, DRAFTED for the owner (part teaches) ----------
   Every item here is listed with its reason in docs/drafts/DEEP15-READ.md and reaches a child only once that file's status line says
   "status: reviewed <name> <YYYY-MM-DD>" (DEEP15_ON, 42d-deep15on.js, BUILT by tools/build.py). deep15Apply (52y-deep15.js) adds them:
   - Discover: a world for grades 1-2, Discovery Garden (after Nature Trail), with six new stops (choice rows in the format of d-disc.js:
     question | answer | wrong answers split by ; | topic | picture (art name,emoji) | hint; a missing hint is the topic's own, D15_HINT),
     each with sort, match and order items in the KINDS2 format; and two match items and one order item at the END of each Nature Trail bank
     (a saved review item keeps its bank index).
   - Spanish: words at the END of thirteen units (the format of d-es.js: [spanish, english, picture, article, art]) and two new units.
   Pictures are ART drawings or emoji from tools/emoji-allow.txt. Nothing here draws at random. No item teaches change over time in living things. */
const D15_HINT = {
  grow: 'Think about planting something small in a cup of soil and looking at it day after day. What happens first, and what comes later?',
  pneeds: 'Think about a plant on a sunny windowsill that someone waters. What does it get there every day?',
  eat: 'Picture the whole plant from the bottom to the top. Which part of it is this food?',
  spread: 'A seed cannot walk. Think about what could carry it far away from the plant it grew on.',
  wtool: 'Think about what each tool tells you: hot or cold, wet or dry, or which way the air is moving.',
  wsafe: 'Think about how to stay safe and far from danger until a storm is over.',
  wsky: 'Think about the sky over many days and nights. What happens again and again?',
  wsun: 'Think about standing in bright sunshine, and then standing where a tree blocks the light. How does each one feel?',
  wfore: 'A forecast tells what the weather will probably be. Think about what you would wear or carry that day.',
  rocks: 'Imagine holding it in your hand. Is it hard or soft, big or small, smooth or rough?',
  soil: 'Think about digging in a garden. What do you find in the dirt, and what lives in it?',
  mater: 'Think about the job the thing has to do. Which material could do that job well?',
  change: 'Some changes to the land happen in a few minutes. Others take a very long time. Which kind is this?',
  mach: 'A simple machine makes work easier. Think about what the tool helps you lift, move, split, hold or turn.',
  move: 'Think about how strong the force is, how much the thing weighs, and where it ends up.',
  longago: 'Think about how people lived long ago, before electric lights, cars and phones. What did they use instead?',
  timeline: 'Think of time as a line: what already happened, what is happening now, and what has not happened yet.',
  history: 'History is the story of the past. Which one could show how people lived before?',
  goods: 'Some things you can hold in your hands. Other times a worker does a job for you. Which is this?',
  jobs: 'Think about what this worker does all day, and the tools they use to do it.',
  money: 'Think about what grown-ups do with what they are paid, and where they go to buy and keep things.',
};
// picture answers for the new items, with Discover's own list (DISC_PIC, d-disc.js): an item whose every choice has one shows pictures
const D15_PIC = {sunflower: ['sunflower', '🌻'], 'an umbrella': ['umbrella', '☔'], 'a sled': ['sled', '🛷'], 'a beach ball': ['ball', '⚽'], 'a pebble': ['rock', '🪨'], 'a sponge': ['sponge', '🧽'], 'a cookie': ['cookie', '🍪'], 'a banana': ['banana', '🍌'], tree: ['tree', '🌳'], flower: ['flower', '🌷'], bee: ['bee', '🐝'], frog: ['frog', '🐸'], bird: ['bird', '🐦'], pumpkin: ['pumpkin', '🎃'], rock: ['rock', '🪨'], shell: ['shell', '🐚'], coin: ['coin', '🪙'], apple: ['apple', '🍎'], grapes: ['grapes', '🍇'], carrot: ['carrot', '🥕'], bike: ['bike', '🚲'], car: ['car', '🚗'], boat: ['boat', '⛵'], sled: ['sled', '🛷'], bus: ['bus', '🚌'], ball: ['ball', '⚽'], book: ['book', '📖'], box: ['box', '📦'], 'cell phone': ['phone', '📱'], bread: ['bread', '🍞'], shoes: ['shoes', '👟']};
const D15 = {
  world: {id: 'd_garden', g: 1, n: 'Discovery Garden', e: '🌻', c: '#dcfce7', nodes: [['sci_plant', 1, 'Seeds & Plants'], ['sci_wx', 1, 'Weather Watch'], ['sci_rock', 1, 'Rocks, Soil & Sand'], ['sci_mach', 1, 'Ramps & Wheels'], ['civ_past', 1, 'Long Ago & Today'], ['civ_work', 1, 'Goods & Jobs']]},
  // Science and Social studies: Discover's report strands (REP.STRANDS, 82-report.js)
  strands: {Science: 'sci_plant sci_wx sci_rock sci_mach', 'Geography and civics': 'civ_past civ_work'},
  disc: [
    {id: 'sci_plant', t: 'Seeds & Plants', e: '🌱', ico: 'seedling', rows: `
Most plants start out as a tiny ___.|seed|leaf;stem;fruit|grow
A seed is planted and watered. What grows out of it first?|a tiny root|a big flower;a ripe fruit;a pine cone|grow
A young plant that has just come up out of the soil is called a ___.|seedling|pebble;puddle;petal|grow
What does a bean plant grow from?|a bean seed|a small rock;a raindrop;a feather|grow
Many plants grow flowers. What can a flower make?|seeds|rocks;sand;rain|grow|flower,🌷
A seedling gets water and sunlight for many days. What happens?|it grows taller|it gets shorter;it turns into a seed;it stays the same size|grow
What do plants need to live and grow?|water and sunlight|darkness and ice;milk and juice;salt and sand|pneeds
A plant is kept in a dark closet for many days. What will happen to it?|it turns pale and weak|it grows stronger;it grows more flowers;it stays just the same|pneeds
A plant gets no water for a long time. What happens?|it wilts and droops|it grows taller;it makes more fruit;it gets new leaves|pneeds
Water goes into a plant through its ___.|roots|petals;flowers;seeds|pneeds
Plants need light. Where would a plant grow best?|by a sunny window|inside a dark box;inside a freezer;under a thick rug|pneeds||Think about the places in a house where light comes in.
Two plants get the same water. One sits in the sun and one sits in a dark cupboard. Which grows better?|the one in the sun|the one in the cupboard;they grow the same;neither one grows|pneeds
Plants growing too close together have a hard time. What do they need more of?|space|noise;salt;ice|pneeds
Plants make their own food. What do they use to make it?|sunlight, air and water|soil, rocks and sand;milk, eggs and bread;snow, ice and wind|pneeds
When you eat a carrot, which part of the plant are you eating?|the root|the flower;the leaf;the seed|eat|carrot,🥕
When you eat lettuce, which part of the plant are you eating?|the leaves|the roots;the seeds;the flowers|eat
When you eat a peanut, you are eating a plant's ___.|seed|root;leaf;flower|eat|peanut,🥜
An apple is the ___ of an apple tree.|fruit|root;leaf;stem|eat|apple,🍎
A pea pod holds the plant's ___.|seeds|roots;leaves;flowers|eat
A dandelion seed has a fluffy top. What carries it far away?|the wind|a worm;a snail;a ladybug|spread
A burr is a seed with tiny hooks. How does it travel?|it sticks to animal fur|it floats on the wind;it rolls down hills;it swims in ponds|spread
A coconut can float. How can a coconut seed get to a new island?|by floating on water|by flying on the wind;by rolling on roads;by sticking to fur|spread
A squirrel buries acorns and forgets some. What can a forgotten acorn do?|grow into an oak tree|turn into a stone;become a maple tree;grow into a berry bush|spread
Bees visit flowers. What do they carry from flower to flower that helps make seeds?|pollen|honey;water;sand|spread|bee,🐝
`,
      kinds: [
        {form: 'sort', topic: 'grow', q: 'Sort them: a plant or an animal?', hint: 'Plants grow in one place and make their own food. Animals move around to find food.', bins: {plant: ['tree', 'flower', 'sunflower'], animal: ['bee', 'frog', 'bird']}},
        {form: 'sort', topic: 'grow', q: 'Sort them: can it grow from a seed, or not?', hint: 'Living plants come from seeds. Things that were never alive do not.', bins: {'grows from a seed': ['tree', 'sunflower', 'pumpkin'], 'does not': ['rock', 'shell', 'coin']}},
        {form: 'match', topic: 'eat', q: 'Match each food to the plant part: carrot, lettuce and apple.', hint: 'One grows under the ground, one is green and flat, and one holds seeds.', pairs: [['carrot', 'root'], ['lettuce', 'leaf'], ['apple', 'fruit']]},
        {form: 'match', topic: 'spread', q: 'Match each seed to how it travels: dandelion, burr and coconut.', hint: 'Fluffy seeds fly, hooked seeds hold on, and big round seeds can float.', pairs: [['dandelion', 'wind'], ['burr', 'animal fur'], ['coconut', 'water']]},
        {form: 'order', topic: 'grow', q: 'Put them in order: how does a bean plant grow?', hint: 'Start with what you put in the soil.', order: ['seed', 'sprout', 'young plant', 'plant with beans']},
        {form: 'sort', topic: 'eat', q: 'Sort the foods: is it a fruit or a root?', hint: 'Does it grow under the ground, or does it hold seeds?', bins: {fruit: ['apple', 'grapes', 'banana'], root: ['carrot', 'radish']}},
        {form: 'sort', topic: 'grow', q: 'Sort them: is it a seed, or not?', hint: 'If you plant it and water it, will a new plant come up?', bins: {seed: ['acorn', 'peanut', 'bean'], 'not a seed': ['rock', 'button']}},
        {form: 'match', topic: 'pneeds', q: 'Match each plant part to its job: roots, leaves and flower.', hint: 'One is under the ground, one faces the sun, and one is colorful.', pairs: [['roots', 'take in water'], ['leaves', 'make food'], ['flower', 'makes seeds']]},
        {form: 'order', topic: 'grow', q: 'Put them in order: how does an apple tree make apples?', hint: 'In spring the tree is covered in white and pink.', order: ['flower', 'small green fruit', 'ripe apple']}]},
    {id: 'sci_wx', t: 'Weather Watch', e: '🌧', ico: 'cloud', rows: `
Which tool tells you how hot or cold it is outside?|a thermometer|a ruler;a clock;a measuring cup|wtool
The red line in a thermometer goes up. What does that mean?|it is getting warmer|it is getting colder;it is getting darker;it is getting windier|wtool
A rain gauge is a tool that measures ___.|how much rain fell|how hot it is;how fast the wind blows;how tall the clouds are|wtool
A windsock is flapping straight out. What does that tell you?|it is windy|it is raining;it is hot;it is snowing|wtool
A forecast tells us ___.|what the weather will probably be|what day of the week it is;how many hours are in a day;what time the school bus will come|wfore||Think about the person on TV or the radio who talks about tomorrow's sky.
The forecast says it will rain all day. What should you take outside?|an umbrella|a sled;a beach ball|wfore
The forecast says it will be very cold and snowy. What should you wear?|a warm coat and mittens|shorts, a T-shirt and sandals;a swimsuit;a sun hat|wfore
You hear thunder outside. What should you do?|go inside a building|stand under a tall tree;go for a swim;fly a kite|wsafe
Why is it not safe to stand under a tall tree in a thunderstorm?|lightning can hit tall things|trees make thunder;leaves are slippery;tall trees pull in all the rain|wsafe
A tornado warning comes on the radio. Where is the safest place to go?|the lowest floor, away from windows|next to a big glass window;up on the highest floor of the house;outside in the open yard|wsafe
A tornado is a ___.|spinning funnel of wind|very large, heavy snowflake;kind of rainbow;thick morning fog|wsafe
A hurricane is a giant storm that forms over ___.|warm ocean water|cold mountain tops;dry deserts;frozen lakes|wsafe
What happens to a puddle on a hot, sunny day?|it dries up|it gets deeper;it freezes;it turns into snow|wsun
You stand in bright sun, then you step under a big leafy tree. Where do you feel cooler?|in the shade|in the sun;both feel the same|wsun
Sunlight shines on a rock all afternoon. How does the rock feel?|warm|icy cold;wet;soft|wsun|rock,🪨
Which season usually has the most hours of daylight?|summer|winter;fall;spring|wsky
In winter, the sun usually sets ___ than in summer.|earlier|later;at the same time|wsky
What happens in the sky every single day?|the sun rises and sets|a rainbow;a tornado;snow falling from clouds|wsky
The Moon seems to change shape. About how long does it take to show all its shapes?|a month|a day;an hour;a hundred years|wsky|moon,🌙
Where does the sun come up in the morning?|in the east|in the west;in the north;in the south|wsky|sun,☀️
A thunderstorm is coming. What do the clouds look like?|tall and dark|small, white and puffy;thin and wispy;there are no clouds|wsky
Hail is ___.|balls of ice from storm clouds|warm drops of rain;tiny bits of sand;soft flakes of snow from winter clouds|wsky
A person whose job is to study the weather is a ___.|meteorologist|dentist;photographer;plumber|wfore
`,
      kinds: [
        {form: 'sort', topic: 'wsafe', q: 'Sort the weather: fine for playing outside, or time to go inside?', hint: 'Thunder, lightning and strong winds mean danger. Go where it is safe.', bins: {'play outside': ['sunny day', 'cloudy day', 'light breeze'], 'go inside': ['thunder', 'lightning', 'tornado']}},
        {form: 'sort', topic: 'wtool', q: 'Sort them: is it a weather tool, or not?', hint: 'A weather tool tells you about the air, the rain or the wind.', bins: {'weather tool': ['thermometer', 'rain gauge', 'windsock'], 'not a weather tool': ['spoon', 'pencil']}},
        {form: 'match', topic: 'wtool', q: 'Match each tool to what it tells you: thermometer, rain gauge and windsock.', hint: 'One has a red line, one catches drops, and one flaps in the air.', pairs: [['thermometer', 'how hot or cold'], ['rain gauge', 'how much rain'], ['windsock', 'which way the wind blows']]},
        {form: 'match', topic: 'wfore', q: 'Match the forecast to what you bring: rain, snow and hot sun.', hint: 'Think of what keeps you dry, what you ride on, and what keeps you from getting thirsty.', pairs: [['rain', 'umbrella'], ['snow', 'sled'], ['hot sun', 'water bottle']]},
        {form: 'order', topic: 'wsky', q: 'Put the seasons in order, starting with winter.', hint: 'After the cold time, flowers start to bloom.', order: ['winter', 'spring', 'summer', 'fall']},
        {form: 'sort', topic: 'wfore', q: 'Sort the clothes: for a hot day or a cold day?', hint: 'Which ones keep you cool, and which ones keep you warm?', bins: {'hot day': ['shorts', 'sun hat', 'sandals'], 'cold day': ['mittens', 'warm coat', 'scarf']}},
        {form: 'sort', topic: 'wsky', q: 'Sort them: seen in the day sky, at night, or both?', hint: 'The Moon can be up in the daytime too.', bins: {day: ['sun', 'rainbow'], night: ['stars'], both: ['moon', 'clouds']}},
        {form: 'match', topic: 'wsky', q: 'Match each weather word to what it means: hail, fog and drizzle.', hint: 'One is hard, one is hard to see through, and one is gentle.', pairs: [['hail', 'balls of ice'], ['fog', 'a cloud near the ground'], ['drizzle', 'very light rain']]},
        {form: 'order', topic: 'wtool', q: 'Put the days in order, from coldest to hottest.', hint: 'Which day would the thermometer show lowest?', order: ['snowy day', 'cool fall day', 'hot summer day']}]},
    {id: 'sci_rock', t: 'Rocks, Soil & Sand', e: '🪨', ico: 'globe', rows: `
Sand is made of tiny pieces of ___.|rock|sugar;salt;wood|rocks|beach,🏖️
Which one is the hardest?|a pebble|a sponge;a banana;a cookie|rocks
A very big rock is called a ___.|boulder|pebble;grain;crumb|rocks
A small, smooth, round rock from a river is a ___.|pebble|boulder;mountain;cliff|rocks
Why are rocks in a river often smooth and round?|moving water rubs them for a long time|the sun melts their edges;they are made smooth in a factory;they grow that way|rocks
What is soil good for?|growing plants|making ice cubes;washing dishes;cooking soup|soil
Which animal makes soil better by digging tunnels in it?|an earthworm|a goldfish;a hungry parrot;a butterfly|soil
Which kind of soil is sticky and can be shaped like dough when it is wet?|clay|sand;gravel;pebbles|soil
You pour water on dry sand. What happens?|it soaks in quickly|it sits on top in a puddle;it turns into ice;it turns the sand into rock|soil
Fossils are often found inside ___.|rock|clouds;rain;air|rocks
Which of these is NOT made of rock?|a wooden bench|a mountain;a pebble;a big stone wall|rocks
Which material would make the best window?|glass|wood;cloth;metal|mater|window,🪟
Which material is best for a warm winter hat?|wool|glass;paper;metal|mater
Which would keep you dry in the rain?|a plastic raincoat|a paper bag;a cotton towel;a thick wool sweater|mater
Which would make the strongest walls for a house?|bricks|paper;cloth;cardboard|mater|house,🏠
Which material bends and stretches easily?|rubber|stone;glass;brick|mater
Most of the water on Earth is in the ___.|oceans|lakes;rivers;clouds|change||Picture a globe. What covers most of it, and is it fresh or salty?
An earthquake shakes the ground for a few seconds. That is a ___ change to the land.|quick|slow;tiny|change
A river slowly carves a deep canyon. How long does that take?|a very long time|one afternoon;one week;one year|change||Water wears away rock only a tiny bit each year. So is a deep canyon quick to make?
Wind blows sand against a rock for many years. What happens to the rock?|it slowly wears away|it grows bigger;it turns into wood;it starts to melt|change
How can a farmer stop wind from blowing away soil?|plant rows of trees|cut down every tree;dig up the grass;leave the ground bare|change
Rain is washing a hill of dirt away. What can help hold the dirt in place?|planting grass|digging more holes;pulling up the plants;spraying more water|change
`,
      kinds: [
        {form: 'sort', topic: 'rocks', q: 'Sort them: made of rock, or not?', hint: 'Rock is hard and comes from the ground. Some bits of it are very tiny.', bins: {rock: ['pebble', 'boulder', 'sand'], 'not rock': ['leaf', 'feather', 'apple']}},
        {form: 'sort', topic: 'change', q: 'Sort the changes to the land: fast or slow?', hint: 'Did it happen in a few minutes, or over a very long time?', bins: {fast: ['an earthquake', 'a landslide', 'a volcano erupting'], slow: ['a river carving a canyon', 'wind wearing down a rock']}},
        {form: 'match', topic: 'mater', q: 'Match each material to its best use: glass, wool and brick.', hint: 'One you can see through, one is soft and warm, and one is strong and hard.', pairs: [['glass', 'window'], ['wool', 'warm hat'], ['brick', 'strong wall']]},
        {form: 'match', topic: 'rocks', q: 'Match each word to what it means: boulder, pebble and sand.', hint: 'They are all rock. Think about how big each one is.', pairs: [['boulder', 'very big rock'], ['pebble', 'small smooth rock'], ['sand', 'tiny bits of rock']]},
        {form: 'order', topic: 'rocks', q: 'Put them in order, from biggest to smallest.', hint: 'Start with the one too big to lift.', order: ['boulder', 'rock', 'pebble', 'sand']},
        {form: 'sort', topic: 'mater', q: 'Sort the materials: can you see through it, or not?', hint: 'Hold it up to a window. Does the light come through?', bins: {'see through': ['glass', 'clear plastic', 'water'], 'cannot see through': ['wood', 'brick']}},
        {form: 'sort', topic: 'mater', q: 'Sort them: does it bend easily, or is it stiff?', hint: 'Try to fold it in your hands.', bins: {bends: ['rubber band', 'paper', 'cloth'], stiff: ['brick', 'rock']}},
        {form: 'match', topic: 'soil', q: 'Match each soil to what it is like: sand, clay and topsoil.', hint: 'Rub each one between your fingers.', pairs: [['sand', 'gritty and loose'], ['clay', 'sticky when wet'], ['topsoil', 'dark and good for plants']]},
        {form: 'order', topic: 'change', q: 'Put the changes in order, from fastest to slowest.', hint: 'One is over in seconds.', order: ['an earthquake', 'a flood', 'a canyon forming']}]},
    {id: 'sci_mach', t: 'Ramps & Wheels', e: '🛞', ico: 'bolt', rows: `
Which simple machine is a slanted surface that helps move things up?|a ramp|a wheel;a pulley;a screw|mach
It is easier to push a heavy box up a ___ than to lift it straight up.|ramp|wall;fence;window|mach|box,📦
A wheel turns on a rod. What is the rod called?|an axle|an anchor;an elbow;a ladder|mach
A seesaw is a kind of ___.|lever|pulley;wheel;wedge|mach
A rope on a flagpole goes over a small wheel at the top. That wheel is a ___.|pulley|ramp;wedge;screw|mach|flag,🚩
An ax splits wood. Its sharp blade is a ___.|wedge|wheel;pulley;screw|mach
Which simple machine is like a ramp wrapped around a pole?|a screw|a wedge;a pulley;a seesaw|mach
Wagons and bikes are easy to move because they have ___.|wheels|wings;feathers;pockets|mach|bike,🚲
A doorknob is a kind of ___.|wheel and axle|ramp;pulley;wedge|mach|door,🚪
A slide at the playground is shaped like a ___.|ramp|pulley;wheel;wedge|mach
A shovel helps you lift dirt. It works like a ___.|lever|pulley;wheel;screw|mach
A doorstop is pushed under a door to hold it open. A doorstop is a ___.|wedge|wheel;pulley;screw|mach
A jar lid twists on and off. The ridges on the lid work like a ___.|screw|wheel;pulley;lever|mach
Simple machines help us by making work ___.|easier|harder;louder;messier|mach||Would you use a tool that makes a job harder? Think about why people use ramps and wheels.
You push a toy car softly, then hard. When does it go farther?|after the hard push|after the soft push;they go the same distance|move|car,🚗
A ball rolls toward you and you push it back. What happens?|it goes back the other way|it keeps rolling toward you;it rolls faster toward you|move|ball,⚽
Pulling a sled on snow is easier than on grass. Why?|snow is smooth and slippery|snow is bumpy;snow is sticky;grass is smooth|move
A shopping cart full of food is harder to push than an empty one. Why?|it is heavier|it is shinier;it is louder;it is newer|move
Which takes the smallest push to move?|a toy car with wheels|a heavy brick;a big box of books;a stack of plates|move
A magnet pulls on which one?|a steel paper clip|a crayon;a wooden block;a plastic spoon|move
What makes a swing go higher?|a bigger push|a smaller push;no push at all|move
Two ramps go up to the same step: a long, gentle ramp and a short, steep ramp. Which one is easier to push a wagon up?|the longer one|the shorter one;both are the same|move
`,
      kinds: [
        {form: 'sort', topic: 'mach', q: 'Sort them: does it have wheels, or not?', hint: 'Look for round parts that roll along the ground.', bins: {wheels: ['bike', 'car', 'bus'], 'no wheels': ['boat', 'sled']}},
        {form: 'sort', topic: 'move', q: 'Sort them: does it roll or slide when you push it?', hint: 'Round things roll. Flat things slide.', bins: {rolls: ['ball', 'marble', 'wheel'], slides: ['book', 'box', 'sled']}},
        {form: 'match', topic: 'mach', q: 'Match each simple machine to an example: ramp, pulley and wedge.', hint: 'One you slide down, one lifts a flag, and one holds a door.', pairs: [['ramp', 'playground slide'], ['pulley', 'flagpole rope'], ['wedge', 'doorstop']]},
        {form: 'match', topic: 'mach', q: 'Match each simple machine to an example: lever, screw and wheel and axle.', hint: 'One goes up and down, one twists, and one turns to open a door.', pairs: [['lever', 'seesaw'], ['screw', 'jar lid'], ['wheel and axle', 'doorknob']]},
        {form: 'order', topic: 'move', q: 'Put the carts in order, from easiest to hardest to push.', hint: 'The more it holds, the heavier it is.', order: ['an empty cart', 'a cart with two books', 'a cart full of rocks']},
        {form: 'sort', topic: 'move', q: 'Sort them: a push or a pull?', hint: 'A push moves something away from you. A pull brings it closer.', bins: {push: ['kick a ball', 'press a button'], pull: ['open a drawer', 'tug a rope', 'pick an apple']}},
        {form: 'sort', topic: 'mach', q: 'Sort them: a lever, or a wheel and axle?', hint: 'One kind tips up and down. The other kind turns round and round.', bins: {lever: ['seesaw', 'shovel'], 'wheel and axle': ['doorknob', 'wagon wheel', 'bike wheel']}},
        {form: 'match', topic: 'mach', q: 'Match each job to the simple machine that helps: lift a flag, split wood and roll a heavy load.', hint: 'Think of a rope, a blade and something round.', pairs: [['lift a flag', 'pulley'], ['split wood', 'wedge'], ['roll a heavy load', 'wheel and axle']]},
        {form: 'order', topic: 'move', q: 'Put the ramps in order, from easiest to hardest to push a cart up.', hint: 'The gentler the slope, the smaller the push.', order: ['a long gentle ramp', 'a medium ramp', 'a short steep ramp']}]},
    {id: 'civ_past', t: 'Long Ago & Today', e: '⏰', ico: 'clock', rows: `
Long ago, before electric lights, people lit their homes with ___.|candles|flashlights;light bulbs;televisions|longago
Long ago, before cars, many people traveled on land by ___.|horse and wagon|airplane;bus;motorcycle|longago|horse,🐴
Long ago, people sent messages far away by writing ___.|letters|emails;text messages;video calls|longago|mail,📬
Long ago, people kept food cold in an icebox. Today we use a ___.|refrigerator|toaster;oven;dishwasher|longago
Long ago, many children went to a school with ___.|one room for all grades|a computer for every child;a big gym and a lunchroom;a tablet on every desk|longago|school,🏫
Long ago, people washed clothes by hand on a ___.|washboard|washing machine;dishwasher;vacuum|longago
Which of these is from long ago?|a horse-drawn wagon|a tablet computer;a cell phone;a video game|longago
Which one did people NOT have long ago?|cell phones|candles;horses;books|longago||Candles, horses and books are very old. Which one needs a battery and a signal?
Long ago, people cooked over a fire. Today many people cook on a ___.|stove|washboard;candle;icebox|longago
Long ago, people used a spinning wheel to make ___.|yarn|bread;soap;paper|longago
Long ago, there were no big supermarkets. Many families got food by ___.|growing it on a farm|ordering it on a computer;driving to a big store;using a vending machine|longago
What did children play long ago that children still play today?|tag|tablet games;phone games;online games|longago
Which is true about life long ago and today?|some things changed and some stayed the same|nothing has ever changed at all;everything changes every single day;people long ago had phones too|longago
Which word means the time that already happened?|past|present;future|timeline
Which word means the time that has not happened yet?|future|past;present|timeline
The time that is happening right now is called the ___.|present|past;future|timeline
A timeline puts events in order by ___.|when they happened|how big they are;what color they are;how much they cost|timeline||Look at the first and last things on a timeline. Which one came earlier?
A calendar helps us keep track of ___.|days, weeks and months|how tall we are;how hot it is;how far away a town is|timeline|month-jan,📆
How many days are in one week?|seven|five;ten;twelve|timeline
Many photos from long ago are in ___.|black and white|bright neon colors;moving video|history
Which of these can show the history of your family?|old photos and letters|a weather report;a grocery list;a bus schedule|history
A museum is a place where we can see ___.|things from long ago|only brand-new toys for sale;today's lunch menu;cars being fixed|history
`,
      kinds: [
        {form: 'sort', topic: 'longago', q: 'Sort them: used long ago, or new today?', hint: 'Was it around before electricity, or does it need a battery or a plug?', bins: {'long ago': ['candle', 'horse and wagon', 'washboard'], 'new today': ['cell phone', 'tablet', 'video game']}},
        {form: 'sort', topic: 'timeline', q: 'Sort the words: past or future?', hint: 'Did it already happen, or is it still coming?', bins: {past: ['yesterday', 'last year'], future: ['tomorrow', 'next week', 'next year']}},
        {form: 'match', topic: 'longago', q: 'Match long ago to today: icebox, horse and wagon, and letter.', hint: 'Think of what does the same job today.', pairs: [['icebox', 'refrigerator'], ['horse and wagon', 'car'], ['letter', 'email']]},
        {form: 'match', topic: 'timeline', q: 'Match each word to its time: yesterday, today and tomorrow.', hint: 'One already happened, one is now, and one is coming.', pairs: [['yesterday', 'past'], ['today', 'present'], ['tomorrow', 'future']]},
        {form: 'order', topic: 'timeline', q: 'Put them in order, from oldest to youngest.', hint: 'Think about who was born first in the family.', order: ['grandma', 'mom', 'baby']},
        {form: 'sort', topic: 'longago', q: 'Sort the lights: from long ago, or from today?', hint: 'Does it need a flame, or electricity?', bins: {'long ago': ['candle', 'oil lamp'], today: ['light bulb', 'flashlight', 'lamp with a switch']}},
        {form: 'sort', topic: 'longago', q: 'Sort the ways to travel: from long ago, or newer?', hint: 'Which ones need an engine?', bins: {'long ago': ['horse', 'wagon', 'sailing ship'], newer: ['airplane', 'car']}},
        {form: 'match', topic: 'longago', q: 'Match each old thing to what does its job today: washboard, candle and quill pen.', hint: 'Think of washing, lighting and writing.', pairs: [['washboard', 'washing machine'], ['candle', 'light bulb'], ['quill pen', 'ballpoint pen']]},
        {form: 'order', topic: 'longago', q: 'Put them in order, from long ago to today.', hint: 'Before engines, animals pulled people along.', order: ['horse and wagon', 'the first cars', 'cars of today']}]},
    {id: 'civ_work', t: 'Goods & Jobs', e: '🛍', ico: 'coin', rows: `
Things people make or grow to sell, like bread and shoes, are called ___.|goods|services;rules;chores|goods
Jobs people do to help others, like fixing teeth or cutting hair, are called ___.|services|goods;tools;toys|goods
Which of these is a good you can buy?|a loaf of bread|a haircut;a checkup at the doctor;a bus ride|goods
Which of these is a service someone does for you?|a haircut|a toy car;a pair of shoes;an apple|goods
A mail carrier brings letters to your home. That job is a ___.|service|good;tool;toy|goods
A farmer who grows apples to sell is a ___.|producer|consumer;shopper|goods
A person who buys and uses goods is called a ___.|consumer|producer;factory;store|goods
What does a factory do?|makes goods|puts out fires;teaches children;brings the mail|goods
A farmer grows wheat. A baker uses the wheat to make ___.|bread|shoes;bricks;glass|goods
Who fixes leaky pipes and sinks?|a plumber|a pilot;a librarian;a chef|jobs
Who flies an airplane?|a pilot|a plumber;a chef;a mechanic|jobs|plane,✈️
Who cooks meals in a restaurant?|a chef|a pilot;a plumber;a mechanic|jobs
Who fixes cars when they break?|a mechanic|a chef;a pilot;a librarian|jobs|car,🚗
Who builds things out of wood, like tables and shelves?|a carpenter|a pilot;a chef;a dentist|jobs
Most grown-ups work at jobs to ___.|earn money|lose money;get taller;stay asleep|money
You want a bike, but it costs more than you have. What can you do?|save your money|throw your money away;hide it and forget it;spend it all today|money|bike,🚲
A place that keeps money safe is a ___.|bank|bakery;library;park|money
Giving something to get something else back is called ___.|trading|sleeping;reading;running|money
The amount of money something costs is its ___.|price|color;size;name|money
Coins and paper bills are kinds of ___.|money|food;toys;stamps|money|coin,🪙
Where do people go to buy food?|a grocery store|a fire station;a library;a post office|money
`,
      kinds: [
        {form: 'sort', topic: 'goods', q: 'Sort them: a good or a service?', hint: 'Can you hold it in your hands, or is it a job someone does for you?', bins: {good: ['bread', 'shoes', 'toy car'], service: ['haircut', 'teeth cleaning']}},
        {form: 'sort', topic: 'goods', q: 'Sort them: grown on a farm, or made in a factory?', hint: 'Plants and animals live on farms. Machines make things in factories.', bins: {farm: ['apples', 'eggs', 'corn'], factory: ['cars', 'crayons']}},
        {form: 'match', topic: 'jobs', q: 'Match each worker to a tool: chef, plumber and carpenter.', hint: 'One cooks, one fixes pipes, and one cuts wood.', pairs: [['chef', 'pot'], ['plumber', 'wrench'], ['carpenter', 'saw']]},
        {form: 'match', topic: 'money', q: 'Match each place to what it does: bank, factory and store.', hint: 'One keeps money, one makes things, and one sells things.', pairs: [['bank', 'keeps money safe'], ['factory', 'makes goods'], ['store', 'sells goods']]},
        {form: 'order', topic: 'goods', q: 'Put the steps in order: how does bread get to you?', hint: 'It starts as a plant in a field.', order: ['farmer grows wheat', 'baker bakes bread', 'store sells bread', 'you buy bread']},
        {form: 'sort', topic: 'goods', q: 'Sort the workers: do they make goods or give services?', hint: 'Does the worker make a thing you can hold, or do a job for you?', bins: {goods: ['baker', 'farmer', 'toy maker'], services: ['barber', 'teacher', 'mail carrier']}},
        {form: 'sort', topic: 'money', q: 'Sort them: is it money, or not?', hint: 'Could you pay for something at a store with it?', bins: {money: ['coin', 'dollar bill'], 'not money': ['button', 'sticker', 'leaf']}},
        {form: 'match', topic: 'jobs', q: 'Match each worker to what they do: pilot, mechanic and chef.', hint: 'Think of a plane, a car and a kitchen.', pairs: [['pilot', 'flies planes'], ['mechanic', 'fixes cars'], ['chef', 'cooks food']]},
        {form: 'order', topic: 'money', q: 'Put the steps in order: how do you buy something at a store?', hint: 'You cannot take it home before you pay.', order: ['choose what you want', 'pay the price', 'take it home']}]},
  ],
  top: {
    sci_life: [
      {form: 'match', topic: 'babies', q: 'Match each baby to its grown-up: puppy, kitten and calf.', hint: 'Think of who each baby\'s mom is.', pairs: [['puppy', 'dog'], ['kitten', 'cat'], ['calf', 'cow']]},
      {form: 'match', topic: 'covers', q: 'Match each animal to what covers it: bird, fish and bear.', hint: 'Think about touching each animal.', pairs: [['bird', 'feathers'], ['fish', 'scales'], ['bear', 'fur']]},
      {form: 'order', topic: 'babies', q: 'Put them in order: how does a frog grow up?', hint: 'It starts in the water, very small.', order: ['egg', 'tadpole', 'frog']}],
    sci_earth: [
      {form: 'match', topic: 'seasons', q: 'Match each season to what you might see: winter, spring and fall.', hint: 'Think about the trees and the ground outside.', pairs: [['winter', 'snow'], ['spring', 'new flowers'], ['fall', 'falling leaves']]},
      {form: 'match', topic: 'landwater', q: 'Match each word to what it means: lake, river and beach.', hint: 'Think about where the water is, and if it moves.', pairs: [['lake', 'water with land all around'], ['river', 'water that flows'], ['beach', 'sand by the water']]},
      {form: 'order', topic: 'seasons', q: 'Put the seasons in order, starting with spring.', hint: 'After the flowers bloom, it gets hot.', order: ['spring', 'summer', 'fall', 'winter']}],
    sci_phys: [
      {form: 'match', topic: 'solid', q: 'Match each one to what it is: ice, water and steam.', hint: 'Which keeps its shape, which pours, and which floats into the air?', pairs: [['ice', 'solid'], ['water', 'liquid'], ['steam', 'gas']]},
      {form: 'match', topic: 'push', q: 'Match each one to how it moves: ball, sled and swing.', hint: 'Think about pushing each one.', pairs: [['ball', 'rolls'], ['sled', 'slides'], ['swing', 'goes back and forth']]},
      {form: 'order', topic: 'soundlight', q: 'Put them in order, from quietest to loudest.', hint: 'Which one could you hardly hear?', order: ['a whisper', 'talking', 'a shout']}],
    geo_world: [
      {form: 'match', topic: 'landforms', q: 'Match each word to what it means: island, mountain and desert.', hint: 'Think about water, height and rain.', pairs: [['island', 'land with water all around'], ['mountain', 'very high land'], ['desert', 'very dry land']]},
      {form: 'match', topic: 'mapwords', q: 'Match each direction to its letter on a compass rose.', hint: 'Each letter is the first letter of its word.', pairs: [['north', 'N'], ['south', 'S'], ['east', 'E'], ['west', 'W']]},
      {form: 'order', topic: 'mapwords', q: 'Put them in order, from smallest to biggest.', hint: 'A town is inside a state.', order: ['town', 'state', 'country', 'continent']}],
    civ: [
      {form: 'match', topic: 'helpers', q: 'Match each helper to where they work: teacher, doctor and firefighter.', hint: 'Think of the building each one goes to every day.', pairs: [['teacher', 'school'], ['doctor', 'hospital'], ['firefighter', 'fire station']]},
      {form: 'match', topic: 'symbols', q: 'Match each symbol to what it is: bald eagle, flag and Liberty Bell.', hint: 'One flies, one waves, and one rings.', pairs: [['bald eagle', 'national bird'], ['flag', 'stars and stripes'], ['Liberty Bell', 'bell with a crack']]},
      {form: 'order', topic: 'rules', q: 'Put the steps in order to cross a street safely.', hint: 'What do you do before you step off the curb?', order: ['stop at the curb', 'look left and right', 'cross when it is clear']}]},
  es: {
    animal: [['elefante', 'elephant', '🐘', 'el', 'elephant'], ['jirafa', 'giraffe', '🦒', 'la', 'giraffe'], ['tortuga', 'turtle', '🐢', 'la', 'turtle'], ['oveja', 'sheep', '🐑', 'la', 'sheep'], ['gallina', 'hen', '🐔', 'la', 'hen'], ['ratón', 'mouse', '🐭', 'el', 'mouse'], ['mariposa', 'butterfly', '🦋', 'la', 'butterfly'], ['ballena', 'whale', '🐳', 'la', 'whale']],
    food: [['fresa', 'strawberry', '🍓', 'la', 'strawberry'], ['sandía', 'watermelon', '🍉', 'la'], ['zanahoria', 'carrot', '🥕', 'la'], ['maíz', 'corn', '🌽', 'el'], ['pizza', 'pizza', '🍕', 'la', 'pizza'], ['pastel', 'cake', '🎂', 'el', 'cake'], ['arroz', 'rice', '🍚', 'el'], ['cacahuate', 'peanut', '🥜', 'el']],
    body: [['cara', 'face', '🙂', 'la'], ['brazo', 'arm', '💪', 'el'], ['corazón', 'heart', '❤', 'el'], ['hueso', 'bone', '🦴', 'el', 'bone']],
    family: [['familia', 'family', '👪', 'la']],
    color: [['gris', 'gray', 'c:#9ca3af', '']],
    greet: [['buenas tardes', 'Good afternoon', '☀', '', 'sun'], ['de nada', 'You\'re welcome', '😊', '']],
    house: [['espejo', 'mirror', '🪞', 'el'], ['reloj', 'clock', '⏰', 'el', 'clock'], ['jabón', 'soap', '🧼', 'el', 'soap'], ['escoba', 'broom', '🧹', 'la'], ['cuchara', 'spoon', '🥄', 'la', 'spoon'], ['taza', 'cup', '☕', 'la']],
    clothes: [['bufanda', 'scarf', '🧣', 'la'], ['bolsa', 'purse', '👜', 'la', 'purse'], ['anillo', 'ring', '💍', 'el']],
    school: [['crayón', 'crayon', '🖍', 'el', 'crayon'], ['regla', 'ruler', '📏', 'la'], ['pluma', 'pen', '🖊', 'la', 'pen'], ['pincel', 'paintbrush', '🖌', 'el'], ['cuaderno', 'notebook', '📒', 'el'], ['mapa', 'map', '🗺', 'el', 'map']],
    trans: [['tractor', 'tractor', '🚜', 'el'], ['trineo', 'sled', '🛷', 'el']],
    place: [['panadería', 'bakery', '🍞', 'la', 'bread'], ['gasolinera', 'gas station', '⛽', 'la'], ['aeropuerto', 'airport', '✈', 'el', 'plane'], ['puente', 'bridge', '🌉', 'el']],
    verb: [['cocinar', 'to cook', '🍳', ''], ['pintar', 'to paint', '🎨', ''], ['escuchar', 'to listen', '👂', '', 'ear'], ['mirar', 'to look', '👀', ''], ['abrir', 'to open', '🔓', ''], ['cerrar', 'to close', '🔒', '']],
    adj: [['abierto', 'open', '🔓', ''], ['cerrado', 'closed', '🔒', ''], ['duro', 'hard', '🪨', '', 'rock'], ['suave', 'soft', '🧸', '']]},
  // RELA-PICS: never offered together (the family picture shows a mom, a dad and a child; the face shows its eyes, nose and mouth)
  esConfuse: {family: [['familia', 'mamá'], ['familia', 'papá'], ['familia', 'hermano'], ['familia', 'hermana']], body: [['cara', 'ojos'], ['cara', 'nariz'], ['cara', 'boca']]},
  esNew: [
    {id: 'nature', t: 'Nature', e: '🌳', theme: 'Nature: sky, land, water and growing things', items: [['sol', 'sun', '☀', 'el', 'sun'], ['luna', 'moon', '🌙', 'la', 'moon'], ['estrella', 'star', '⭐', 'la', 'star'], ['árbol', 'tree', '🌳', 'el', 'tree'], ['flor', 'flower', '🌷', 'la', 'flower'], ['hoja', 'leaf', '🍃', 'la', 'leaf'], ['nube', 'cloud', '☁', 'la', 'cloud'], ['montaña', 'mountain', '🏔', 'la'], ['mar', 'sea', '🌊', 'el'], ['isla', 'island', '🏝', 'la'], ['piedra', 'rock', '🪨', 'la', 'rock'], ['concha', 'shell', '🐚', 'la', 'shell'], ['hongo', 'mushroom', '🍄', 'el'], ['desierto', 'desert', '🏜', 'el']]},
    {id: 'toy', t: 'Toys & Play', e: '🧸', theme: 'Toys and play things', items: [['pelota', 'ball', '⚽', 'la', 'ball'], ['globo', 'balloon', '🎈', 'el', 'balloon'], ['papalote', 'kite', '🪁', 'el', 'kite'], ['osito', 'teddy bear', '🧸', 'el'], ['tambor', 'drum', '🥁', 'el', 'drum'], ['guitarra', 'guitar', '🎸', 'la', 'guitar'], ['robot', 'robot', '🤖', 'el'], ['dado', 'dice', '🎲', 'el', 'dice'], ['rompecabezas', 'puzzle', '🧩', 'el'], ['piñata', 'piñata', '🪅', 'la'], ['trompeta', 'trumpet', '🎺', 'la', 'trumpet'], ['videojuego', 'video game', '🎮', 'el', 'gamepad'], ['patín', 'skate', '⛸', 'el']]}],
  esAt: {e_ciudad: [['es_nature', 1, 'Nature'], ['es_nature', 2, 'Read Nature']], e_casa: [['es_toy', 1, 'Toys'], ['es_toy', 2, 'Read Toys']]},
};
deep15Apply(); // the app loads this part after the data file, so the banks are there; the gate decides (52y-deep15.js). In tools/test.js, which reads
// the parts before the data, the banks are not there yet and this does nothing
/* ---------- DISC-46: Discover worlds for grades 4 and 6, DRAFTED for the owner (part teaches) ----------
   Every item here is listed in docs/drafts/DISC46-READ.md and reaches a child only once that file's status line says
   "status: reviewed <name> <YYYY-MM-DD>" (DISC46_ON, 42m-disc46on.js, BUILT by tools/build.py). disc46Apply (52z-disc46.js) adds them:
   - Canyon Trail (g 4), right after Science Lab, and Volcano Ridge (g 6), right after Star Observatory, with six new stops each.
   - Each stop: choice rows in the format of d-disc.js (question | answer | wrong answers split by ; | topic | picture (art name,emoji) |
     hint; a missing hint is the topic's own, D46_HINT), then sort, match and order items in the KINDS2 format.
   Pictures are ART drawings or emoji from tools/emoji-allow.txt, and only show the subject of a question, never its answer.
   Nothing here draws at random. No item teaches change over time in living things. */
const D46_HINT = {
  // Canyon Trail (grade 4)
  enspeed: 'Think about how hard something hits when it is slow, and then when it is quick.',
  enmove: 'Follow the energy from where it starts to where it ends up. What does it turn into along the way?',
  ensource: 'Ask where the energy comes from, and whether nature can make more of it soon.',
  wavepat: 'Picture ripples on a pond: how tall they are, how far apart they are, and what they do to things they pass.',
  seeing: 'Think about where the light starts, what it hits, and where it goes next.',
  codes: 'Think about how words can be turned into a pattern, like taps, flashes or digits, and turned back again.',
  wear: 'Think about what pushes, scrapes or carries the land, and how long it keeps working.',
  layers: 'Picture a stack of pancakes. Which went down first, and which went on last?',
  hazards: 'Think about what could happen to people and buildings, and what would help protect them.',
  outside: 'Look at the part on the outside of the plant or animal. Ask what job it does for it.',
  inside: 'Think about the parts you cannot see from the outside, and what each one does to keep the body alive.',
  signals: 'Think about how a body notices something and then decides what to do about it.',
  stategov: 'Think about who runs a state, who writes its rules, and where they do it.',
  localgov: 'Think about your own town or county, and the services close to home.',
  levels: 'Ask how big an area the job covers: one town, one whole state, or the whole nation.',
  usreg: 'Picture the map of the country. Think about the land, the weather and the work people do in each part.',
  resource: 'Ask if it comes from nature, from a person and what they know how to do, or is a tool made to make other things.',
  trade: 'Think about what each place makes best, and how people get the things they cannot make themselves.',
  // Volcano Ridge (grade 6)
  pyramid: 'Picture a stack of blocks that gets smaller at each step up. Think about what eats what, and how much is passed along.',
  partner: 'Ask who gains and who is harmed, or if one of them is not affected at all.',
  limits: 'Think about what a population needs to survive. What happens when one of those needs runs short?',
  layers6: 'Picture cutting Earth open like a peach. Think about what each part is like as you go deeper.',
  motion: 'Picture slabs of rock riding on a slowly flowing layer. Think about how they move against each other.',
  quakes: 'Think about what shakes, what the shaking can cause, and what people can do to stay safe.',
  airmass: 'Think about where the weather came from: over land or sea, near the poles or near the equator, and what happens when two kinds meet.',
  pressure: 'Think about air being squeezed or spread out, and what rising and sinking air do to the sky.',
  storms: 'Think about what each storm needs to form and grow, and where it gets its energy.',
  local: 'Think about where the air or weather starts, what it passes over on its trip, and what changes along the way.',
  ground: 'Follow the rain after it lands. Does it run off, soak in, or collect somewhere?',
  spread: 'Think about how Earth made the resource, and why it is found in some places and not others.',
  impact: 'Think about what people do, what it changes in nature, and what could be done instead.',
  river: 'Think about what a big river gives the people who live along it, and picture where each one flows.',
  invent: 'Think about what problem each new idea solved for the people of long ago.',
  life: 'Think about how life changed once farmers could grow more food than their families needed.',
  greece: 'Think about how the people of Athens and Sparta ran their towns, and the ideas they gave the world.',
  rome: 'Think about how Rome was run and what the Romans built that lasted.',
  china: 'Think about what the people of that land made, traded and built.',
};
const D46 = {
  // after: the world each new one follows (by id, so it does not matter whether DEEP-15's Discovery Garden is in yet); scene: SCN_W theme (a canyon, not Decimal Desert's pyramids; no lab flasks)
  worlds: [
    {after: 'd_lab', scene: ['desert', {lm: ['mountain', 'cactus'], pr: ['cactus', 'rock', 'dune', 'mountain', 'cactus', 'rock']}], w: {id: 'd_canyon', g: 4, n: 'Canyon Trail', e: '🏜', c: '#ffedd5', nodes: [['sci_enr', 1, 'Energy at Work'], ['sci_lite', 1, 'Light & Sound'], ['sci_shape', 1, 'Shaping the Land'], ['sci_part', 1, 'Body Parts at Work'], ['civ_gov4', 1, 'Our State Government'], ['civ_reg', 1, 'Regions & Resources']]}},
    {after: 'd_cosmos', scene: ['volcano', {lm: ['volcano', 'mountain'], pr: ['rock', 'volcano', 'crystal', 'pine', 'rock', 'mountain']}], w: {id: 'd_ridge', g: 6, n: 'Volcano Ridge', e: '🌋', c: '#ffe4e6', ico: 'volcano', nodes: [['sci_web', 1, 'Food Webs & Balance'], ['sci_deep', 1, 'Inside the Earth'], ['sci_storm', 1, 'Weather Systems'], ['sci_wres', 1, 'Water & Resources'], ['civ_river', 1, 'Early River Valleys'], ['civ_class', 1, 'Greece, Rome & China']]}}],
  // Science and Social studies: Discover's report strands (REP.STRANDS, 82-report.js)
  strands: {Science: 'sci_enr sci_lite sci_shape sci_part sci_web sci_deep sci_storm sci_wres', 'Geography and civics': 'civ_gov4 civ_reg civ_river civ_class'},
  disc: [
    // ---------------- Canyon Trail (grade 4) ----------------
    {id: 'sci_enr', t: 'Energy at Work', e: '⚡', ico: 'bolt', grade: '4', rows: `
Two balls are the same size. One rolls fast and one rolls slowly. Which has more energy?|the fast ball|the slow ball;they have the same;neither ball|enspeed
A bike speeds up as it goes down a hill. What happens to its energy of motion?|it gets bigger|it gets smaller;it stays the same;it disappears|enspeed
A bowling ball hits the pins and they fly apart. What did the ball pass to the pins?|energy|water;color;air|enspeed
A crash at high speed does more damage than a crash at low speed. Why?|the fast car has more energy|the slow car is heavier;fast cars are softer;slow cars have more energy than fast ones|enspeed
Two toy cars bump into each other. Which of these is made when they bump?|sound|ice;sunlight;rain|enspeed
A soccer ball is kicked harder than before. What happens?|it moves faster|it moves slower;it stops at once;it gets heavier|enspeed
When you rub your hands together quickly, they get ___.|warm|wet;cold;sticky|enmove
A doorbell button is pushed. The electricity is changed into ___.|sound|ice;water;wind|enmove|bell,🔔
Electric energy travels from a power plant to your home through ___.|wires|pipes;roads;clouds|enmove
A calculator has a small solar panel. The panel turns ___ into electricity.|light|sound;wind;water|enmove
A toy car with a battery rolls across the floor. The battery's stored energy became ___.|motion|water;color;sand|enmove
How does the sound of a bell travel to your ears?|as vibrations in the air|as light in the sky;as drops of water;as tiny sparks|enmove
You hold a cup of hot cocoa. Which way does the heat move?|from the cup to your hands|from your hands to the cup;from the cup to the ceiling only;it does not move at all|enmove
Which one changes electricity into sound?|a speaker|a lamp;a heater;a toaster|enmove
Coal, oil and natural gas formed from the remains of plants and animals that lived ___.|long ago|last year;last week;yesterday|ensource
Why are coal and oil called nonrenewable?|they take a very long time to form|they are found everywhere;they never run out;they grow back in a few weeks like grass|ensource
Which energy source will not run out?|sunlight|coal;oil;natural gas|ensource
A dam on a river uses moving ___ to make electricity.|water|sand;ice;rock|ensource
Burning fuels like coal and oil can make the air ___.|dirty|cleaner;colder;wetter|ensource
Which is a way to save energy at home?|turn off lights you are not using|leave the TV on all night;open the fridge door often;run hot water when nobody needs it|ensource
`,
      kinds: [
        {form: 'sort', topic: 'ensource', q: 'Sort the energy sources: renewable or nonrenewable?', hint: 'Ask if nature makes more of it soon, or if it took a very long time to form.', bins: {renewable: ['sunlight', 'wind', 'moving water'], nonrenewable: ['coal', 'oil', 'natural gas']}},
        {form: 'sort', topic: 'enmove', q: 'Sort them: does it change electricity into light, or into sound?', hint: 'Think about what you notice when each one is switched on: do you see it or hear it?', bins: {light: ['lamp', 'flashlight', 'ceiling light'], sound: ['doorbell', 'speaker', 'radio']}},
        {form: 'sort', topic: 'enspeed', q: 'Sort them: is it moving energy or stored energy?', hint: 'Is it moving right now, or is it holding energy to use later?', bins: {moving: ['a rolling ball', 'a spinning fan', 'a flying kite'], stored: ['a battery', 'a stretched rubber band', 'a log of firewood']}},
        {form: 'match', topic: 'enmove', q: 'Match each thing to the energy it gives off: drum, oven and flashlight.', hint: 'One you hear, one warms the kitchen, and one helps you see in the dark.', pairs: [['drum', 'sound'], ['oven', 'heat'], ['flashlight', 'light']]},
        {form: 'match', topic: 'ensource', q: 'Match each machine to what it uses to make electricity: solar panel, wind turbine and dam.', hint: 'Think about what shines on it, blows on it or flows through it.', pairs: [['solar panel', 'sunlight'], ['wind turbine', 'moving air'], ['dam', 'moving water']]},
        {form: 'order', topic: 'enmove', q: 'Put them in order: how does electricity get from a power plant to a lamp?', hint: 'Start where the electricity is made.', order: ['power plant', 'wires', 'outlet in the wall', 'lamp']},
        {form: 'order', topic: 'enspeed', q: 'Put the balls in order from least to most energy of motion.', hint: 'A ball that is not moving has none. The quicker it goes, the more it has.', order: ['a ball sitting still', 'a ball rolling slowly', 'a ball rolling fast']}]},
    {id: 'sci_lite', t: 'Light & Sound', e: '🔦', ico: 'eye', grade: '4', rows: `
A toy boat floats on a pond. A wave passes by. What does the boat do?|it bobs up and down|it races to the shore;it sinks to the bottom;it spins in a circle|wavepat|boat,⛵
How tall a wave is, from its resting level to its top, is called its ___.|amplitude|wavelength;speed;color|wavepat
Two waves are the same height. The one with tops farther apart has a longer ___.|wavelength|amplitude;shadow;echo|wavepat
Big ocean waves carry ___ energy than small ripples.|more|less;the same;no|wavepat
A loud drum beat and a soft drum beat: which sound wave has a bigger amplitude?|the loud beat|the soft beat;they are the same;neither has one|wavepat|drum,🥁
Over many years, ocean waves can slowly wear away a ___.|rocky cliff|cloud;rainbow;shadow|wavepat
Sound is made when something ___.|vibrates|freezes;melts;shrinks|wavepat
You can see a book because light bounces off it and enters your ___.|eyes|ears;nose;hands|seeing
In a completely dark room, can you see a red ball?|no, because no light reaches your eyes|yes, if you stare at it for a long time;yes, red things shine;only if it is big|seeing||Think about what has to bounce off the ball and travel to you before you can see it.
Which surface reflects light best?|a smooth mirror|a black rug;a fuzzy wool sweater;a pile of dirt|seeing
Light travels in ___ lines.|straight|curly;zigzag;looping|seeing
A shadow forms when an object ___ light.|blocks|makes;bends;speeds up|seeing
Light passes easily through ___.|clear glass|a brick wall;a wooden door;a metal pan|seeing
You see lightning before you hear its thunder. Why?|light travels faster than sound|sound travels faster than light;thunder happens much later;your ears are asleep|seeing||Both happen at the same moment. Which one gets to you first, and what does that tell you?
Long ago people sent messages over wires as long and short clicks. This was ___.|Morse code|a radio show;a phone call;a letter|codes
A computer stores pictures and words as patterns of ___.|numbers|colors;sounds;tiny drawings|codes
A light that blinks on and off in a pattern can send a ___.|message|smell;taste;temperature|codes
A drum pattern can carry a message far away because sound ___.|travels through the air|stays in one place;turns into light;cannot be heard|codes
When you send a text, your words travel as a ___.|coded signal|paper letter;puff of smoke;loud shout|codes
`,
      kinds: [
        {form: 'sort', topic: 'seeing', q: 'Sort them: does light pass through it, or is light blocked?', hint: 'Could you read a book held behind it?', bins: {'light passes through': ['clear glass', 'clean water', 'plastic wrap'], 'light is blocked': ['a brick', 'a book', 'a wooden board']}},
        {form: 'sort', topic: 'codes', q: 'Sort them: does it send a message with sound, or with light?', hint: 'Would you hear it or see it?', bins: {sound: ['drum beats', 'a whistle', 'a ringing bell'], light: ['a blinking flashlight', 'a lighthouse beam', 'a traffic light']}},
        {form: 'sort', topic: 'seeing', q: 'Sort them: does it give off its own light, or only reflect light?', hint: 'Would it still shine in a dark room with every other light off?', bins: {'gives off light': ['the Sun', 'a lamp', 'a campfire'], 'only reflects light': ['the Moon', 'a mirror', 'a spoon']}},
        {form: 'match', topic: 'wavepat', q: 'Match each word to what it means: amplitude, wavelength and vibration.', hint: 'One is about height, one is about distance, and one is about shaking.', pairs: [['amplitude', 'how tall a wave is'], ['wavelength', 'the distance from top to top'], ['vibration', 'a quick back and forth motion']]},
        {form: 'match', topic: 'seeing', q: 'Match each body part to what it senses: eyes, ears and skin.', hint: 'Think about what you see, what you hear and what you feel.', pairs: [['eyes', 'light'], ['ears', 'sound'], ['skin', 'heat']]},
        {form: 'order', topic: 'seeing', q: 'Put them in order: how do you see a tree?', hint: 'Start where the light begins.', order: ['the Sun gives off light', 'light bounces off the tree', 'light enters your eyes', 'your brain makes sense of it']},
        {form: 'order', topic: 'wavepat', q: 'Put the waves in order from smallest to biggest amplitude.', hint: 'Think about how tall each wave is.', order: ['a ripple in a puddle', 'a wave on a lake', 'a big ocean wave']}]},
    {id: 'sci_shape', t: 'Shaping the Land', e: '🏔', ico: 'globe', grade: '4', rows: `
A river cuts deeper and deeper into rock. Over a very long time it can make a ___.|canyon|volcano;island;glacier|wear
Water seeps into a crack in a rock and freezes. What happens to the crack?|it gets wider|it gets smaller;it fills with sand;it closes up|wear|ice,🧊
A tree's roots grow into a crack in a rock. Over time the roots can ___.|split the rock|glue the rock;melt the rock;polish the rock|wear
Rocks that tumble along a fast stream for a long time become ___.|smooth and round|sharp and jagged;bigger and heavier;soft and sticky|wear
Strong winds blow sand against a rock for many years. What happens to the rock?|it wears down|it grows bigger;it turns to ice;it gets heavier|wear
A heavy rain washes soil off a bare hillside. This is ___.|erosion|melting;freezing;evaporation|wear
Where a river slows down and enters the sea, it drops sand and mud. This can build a ___.|delta|canyon;cave;volcano|wear
In rock layers that have not been moved, which one is usually the oldest?|the one at the bottom|the one on top;the one in the middle;the thinnest one|layers
A rock layer holds fossils of ferns that need a lot of rain. What was the place like when that layer formed?|wet and green|icy and frozen;dry and sandy;deep under the sea|layers
Rock layers are like pages in a history book because they show ___.|what happened in the past|what will happen next year;what people think;how to build a house|layers
A layer with fish fossils lies under a layer with fossils of land plants. What changed?|water turned into dry land|dry land turned into a sea;the place got icy;nothing changed at all|layers
Scientists who study rocks and the history of Earth are called ___.|geologists|astronauts;chefs;pilots|layers
On a map of the world, earthquakes and volcanoes are not spread out evenly. How are most of them found?|in long belts|evenly everywhere;only near the poles;only in deserts|hazards
A flood warning is given for your town. What is the safest thing to do?|move to higher ground|go and look at the river;stay in the basement;drive through deep water|hazards
Engineers build some buildings to sway a little in an earthquake so they ___.|do not fall down|fall down faster;sink into the ground;make more noise|hazards
A levee is a high bank of earth built along a river to ___.|keep floods out of towns|make the river faster;catch fish;help boats cross the river|hazards
Scientists watch a volcano for small earthquakes and gas. These can be signs that it may ___.|erupt soon|freeze over;turn into a lake;stop forever|hazards|volcano,🌋
A landslide is most likely on a ___.|steep hill after heavy rain|flat field on a dry day;sandy beach at low tide;parking lot in summer|hazards
Planting trees on a bare hillside helps stop ___.|soil from washing away|the wind from blowing;the Sun from shining;rain from falling|hazards
`,
      kinds: [
        {form: 'sort', topic: 'hazards', q: 'Sort them: does the change happen fast or slowly?', hint: 'Some changes take minutes. Others take a very long time.', bins: {fast: ['an earthquake', 'a landslide', 'a flood'], slowly: ['a river carving a canyon', 'wind wearing down a rock', 'a glacier moving']}},
        {form: 'sort', topic: 'wear', q: 'Sort them: weathering (breaking rock apart) or erosion (carrying it away)?', hint: 'Does the rock stay where it is in smaller pieces, or do the pieces travel?', bins: {weathering: ['ice cracking a rock', 'roots splitting a rock'], erosion: ['a river carrying sand', 'wind blowing dust away', 'a glacier pushing rocks']}},
        {form: 'sort', topic: 'hazards', q: 'Sort them: a natural hazard, or a way to stay safe?', hint: 'Does it cause harm, or does it protect people from harm?', bins: {'natural hazard': ['flood', 'earthquake', 'volcano'], 'way to stay safe': ['levee', 'warning siren', 'flood map']}},
        {form: 'match', topic: 'hazards', q: 'Match each problem to a way to stay safer: flood, earthquake and landslide.', hint: 'One needs a wall, one needs strong buildings, and one needs roots to hold the soil.', pairs: [['flood', 'a levee'], ['earthquake', 'buildings that sway'], ['landslide', 'plants on the hillside']]},
        {form: 'match', topic: 'wear', q: 'Match each landform to what shaped it: canyon, sand dune and delta.', hint: 'Which ones are made by water, and which by wind? Does the water cut or drop?', pairs: [['canyon', 'a river cutting down'], ['sand dune', 'wind piling up sand'], ['delta', 'a river dropping mud']]},
        {form: 'order', topic: 'layers', q: 'Put the rock layers in order from oldest to youngest.', hint: 'The first layer to settle ends up under the others.', order: ['bottom layer', 'middle layer', 'top layer']},
        {form: 'order', topic: 'wear', q: 'Put them in order: how does a delta form?', hint: 'Start high up, where the water first falls.', order: ['rain falls on the land', 'a river carries sand and mud', 'the river slows at the sea', 'sand and mud pile up']}]},
    {id: 'sci_part', t: 'Body Parts at Work', e: '🦉', ico: 'paw', grade: '4', rows: `
A rose has sharp thorns on its stem. How do the thorns help the rose?|they keep animals from eating it|they help it drink water;they make it smell sweet;they catch sunlight to make food for the leaves|outside
A turtle's hard shell helps it ___.|stay safe from predators|swim faster;find food;see in the dark|outside
A flower's bright colors and sweet smell help bring ___ to it.|bees and butterflies|rain and snow;rocks and sand;worms and snails|outside
An eagle's sharp, curved claws help it ___.|grab and hold its food|dig deep tunnels;swim in the sea;keep its eggs cool|outside|eagle,🦅
A fish uses its fins to ___.|steer and swim|breathe air;see in the dark;eat|outside
A porcupine's sharp quills help it ___.|protect itself|fly;dig;swim|outside
A duck's feathers are coated with oil. This keeps the duck ___.|dry in the water|hot in the sun;heavy in the air;hidden in the grass|outside
Which part inside your body is a muscle that keeps working even while you sleep?|the heart|the stomach;the skull;the hair|inside
Fish take in oxygen from the water with their ___.|gills|fins;scales;tails|inside|fish,🐟
Your skeleton gives your body its shape and ___.|support|color;taste;a sense of smell|inside
Tiny tubes inside a plant's stem carry ___ up from the roots to the leaves.|water|light;seeds;soil|inside
Muscles move your bones by ___.|pulling on them|growing hair on them;pumping blood into them;making them hollow|inside
Your stomach helps your body ___.|break down food|see colors;hear sounds;pump blood|inside
Your skull protects your ___.|brain|heart;stomach;lungs|inside
You touch a hot pan and pull your hand away fast. What carried the message?|your nerves|your hair;your bones;your fingernails|signals
Where does your body make sense of what your eyes see?|in the brain|in the stomach;in the hands;in the feet|signals
A rabbit hears a twig snap and runs away. Which sense warned it?|hearing|taste;touch;eyesight|signals
An owl hunts at night. What helps it find mice in the dark?|sharp hearing|a long tail;bright colors;strong legs|signals|owl,🦉
You smell smoke and leave the room. Your brain used a message from your ___.|nose|ears;knees;tongue|signals
A snake flicks its tongue in and out to ___.|smell the air|cool its body;make a sound;clean its teeth|signals|snake,🐍
`,
      kinds: [
        {form: 'sort', topic: 'inside', q: 'Sort them: a part on the outside of the body, or one inside it?', hint: 'Could you see it in a mirror?', bins: {outside: ['skin', 'hair', 'fingernails'], inside: ['heart', 'lungs', 'stomach']}},
        {form: 'sort', topic: 'outside', q: 'Sort the parts: does it help protect, or help move?', hint: 'Does it keep the plant or animal safe, or carry it from place to place?', bins: {protect: ['turtle shell', 'rose thorns', 'porcupine quills'], move: ['fish fins', 'bird wings', 'frog legs']}},
        {form: 'sort', topic: 'inside', q: 'Sort the plant parts: does it help make new plants, or move water?', hint: 'Think about where seeds come from, and how water gets from the soil to the leaves.', bins: {'makes new plants': ['flower', 'seed', 'fruit'], 'moves water': ['roots', 'stem']}},
        {form: 'match', topic: 'inside', q: 'Match each part to its job: heart, lungs and stomach.', hint: 'One works with blood, one with air, and one with food.', pairs: [['heart', 'pumps blood'], ['lungs', 'take in air'], ['stomach', 'breaks down food']]},
        {form: 'match', topic: 'outside', q: 'Match each animal to the part that helps it get food: eagle, woodpecker and frog.', hint: 'One grabs, one pecks wood, and one catches flies.', pairs: [['eagle', 'sharp claws'], ['woodpecker', 'strong beak'], ['frog', 'sticky tongue']]},
        {form: 'order', topic: 'signals', q: 'Put them in order: what happens when you hear your name?', hint: 'Start with the sound in the air.', order: ['sound reaches your ear', 'nerves carry the message', 'your brain understands it', 'you turn your head']},
        {form: 'order', topic: 'inside', q: 'Put them in order: how does water travel through a plant?', hint: 'Start under the ground.', order: ['roots take in water', 'tubes in the stem carry it up', 'water reaches the leaves']}]},
    {id: 'civ_gov4', t: 'Our State Government', e: '⚖', ico: 'scale', grade: '4', rows: `
Who signs bills to make them state laws?|the governor|the mayor;the principal;the President|stategov
The group of elected people who make the laws for a state is the state ___.|legislature|school board;city council;library board|stategov
A state's capital city is where ___.|lawmakers and the governor work|the most people in the state live;the oldest tree grows;the longest river starts|stategov
Who decides if someone broke a state law?|courts and judges|the governor alone;the city council;the fire department|stategov
Every state has its own constitution. It is a plan for ___.|how its government works|how many trees to plant;where the beaches are;which songs to sing|stategov
State governments use tax money to pay for things like ___.|highways and parks|people's own cars;the toys in stores;the food in your kitchen|stategov
Each state sends people to Congress in Washington, D.C. Congress makes laws for ___.|the whole country|only one town;only one school;only the state capital|stategov
In many cities, the group that makes local laws is the ___.|city council|Supreme Court;Congress;state legislature|localgov
Which service is usually run by a city or town?|trash and recycling pickup|printing money;the army;delivering the mail|localgov
Most states are divided into smaller areas called ___.|counties|continents;countries;hemispheres|localgov
A school board makes decisions about ___.|the public schools in an area|the state highways;the country's army;the forests and parks of the nation|localgov
A town's public library is paid for mostly by ___.|local taxes|library fines;bake sales;selling old books|localgov
People in a town want a new park. Who should they ask?|their city council|the President;a judge;the governor of another state|localgov
Which job belongs to the national government, not a state or a town?|printing money|fixing a town's potholes;running a city park;picking up trash|levels
Which is usually done by a state government?|giving out driver's licenses|printing money;running the post office;picking up trash|levels
A mayor leads a city. A governor leads a state. Who leads the whole country?|the President|the mayor;the governor;the judge|levels
Citizens choose their governor by ___.|voting in an election|drawing names from a hat;picking the oldest person;having a race|levels
A town, a state and the nation each have a government. This means people follow ___.|laws from all three|only town laws;only national laws;no laws at all|levels
Why do towns have their own governments?|to take care of local needs|to print their own money;to have their own army;to choose the President|levels
`,
      kinds: [
        {form: 'sort', topic: 'levels', q: 'Sort the jobs: town government or state government?', hint: 'Does the job cover one town, or the whole state?', bins: {town: ['trash pickup', 'city parks', 'the town library'], state: ["driver's licenses", 'state highways', 'state parks']}},
        {form: 'sort', topic: 'levels', q: 'Sort the jobs: national government or town government?', hint: 'Is it the same for the whole country, or does each town take care of it?', bins: {national: ['printing money', 'the army', 'the post office'], town: ['fixing town streets', 'trash pickup', 'the town fire station']}},
        {form: 'match', topic: 'levels', q: 'Match each leader to what they lead: mayor, governor and President.', hint: 'Think from small to big: a city, a state, the country.', pairs: [['mayor', 'a city'], ['governor', 'a state'], ['President', 'the country']]},
        {form: 'match', topic: 'stategov', q: 'Match each group to the laws it makes: city council, state legislature and Congress.', hint: 'Match the size of the group\'s area to the size of the area its laws cover.', pairs: [['city council', 'town laws'], ['state legislature', 'state laws'], ['Congress', 'national laws']]},
        {form: 'order', topic: 'localgov', q: 'Put them in order from smallest area to biggest.', hint: 'A town is inside a county, and a county is inside a state.', order: ['town', 'county', 'state', 'country']},
        {form: 'order', topic: 'stategov', q: 'Put them in order: how does a bill become a state law?', hint: 'Someone has to write it first, and the governor comes near the end.', order: ['a lawmaker writes a bill', 'the legislature votes yes', 'the governor signs it', 'it becomes a law']}]},
    {id: 'civ_reg', t: 'Regions & Resources', e: '🗺', ico: 'map', grade: '4', rows: `
The Midwest has flat land and rich soil. It is known for growing ___.|corn and wheat|oranges and lemons;coconuts;bananas|usreg
The Southwest has many deserts. Its weather is mostly ___.|hot and dry|cold and snowy;rainy all year;foggy and cool|usreg
The Rocky Mountains run through the ___ region.|West|Southeast;Northeast;Midwest|usreg
Many of the oldest cities in the United States, like Boston, are in the ___.|Northeast|Southwest;West;Midwest|usreg
Florida, in the Southeast, is famous for growing ___.|oranges|apples;cranberries;wheat|usreg
The Pacific Ocean is along the coast of the ___ region.|West|Northeast;Southeast;Midwest|usreg
Which region has much of the Great Plains, with its many farms and ranches?|the Midwest|the Northeast;the Southeast;the Pacific coast|usreg
Why do many people in the Northeast work in fishing and shipping?|it is next to the Atlantic Ocean|it has no rivers;it is in a desert;it is far from any ocean or lake|usreg
Which region is most often hit by hurricanes in late summer and fall?|the Southeast|the Midwest;the Rocky Mountains;the Great Plains|usreg
Water, trees and soil are ___ resources.|natural|human;capital;money|resource
A doctor's skills and knowledge are a ___ resource.|human|natural;capital;mineral|resource
A tractor a farmer uses to grow crops is a ___ resource.|capital|natural;human;water|resource|tractor,🚜
A sawmill turns logs into boards. The logs come from which natural resource?|trees|rocks;oil;sand|resource
Which one is a human resource?|a teacher's skill at teaching|a forest;a river;a hammer|resource
Why can't every place make everything it needs?|places have different resources|every place is the same;nothing grows anywhere;there are no tools|resource
Florida grows oranges and Idaho grows potatoes. How can people in each state get both?|by trading|by stopping all trucks;by growing only one;by closing the stores|trade
Goods a country buys from other countries are called ___.|imports|exports;taxes;savings|trade
Goods a country sells to other countries are called ___.|exports|imports;loans;wages|trade
When a region makes a lot of one thing it does well, it is ___.|specializing|borrowing;saving;voting|trade
Trucks, trains and ships help trade because they ___.|carry goods between cities and states|grow food on the way;print money;change the weather|trade
`,
      kinds: [
        {form: 'sort', topic: 'resource', q: 'Sort the resources: natural, or capital (a tool people made to make other things)?', hint: 'Did nature make it, or did people build it?', bins: {natural: ['trees', 'water', 'soil'], capital: ['a tractor', 'a factory machine', 'a delivery truck']}},
        {form: 'sort', topic: 'resource', q: 'Sort the resources: natural or human?', hint: 'Is it part of the land, or is it what a person knows how to do?', bins: {natural: ['a river', 'a forest', 'a field of soil'], human: ["a nurse's skill", "a builder's work", "a teacher's knowledge"]}},
        {form: 'sort', topic: 'usreg', q: 'Sort the regions: on the Atlantic coast, or not?', hint: 'Picture the map. The Atlantic is along the east side of the country.', bins: {'on the Atlantic coast': ['Northeast', 'Southeast'], 'not on it': ['Midwest', 'Southwest', 'West']}},
        {form: 'match', topic: 'usreg', q: 'Match each region to what it is known for: Midwest, Southwest and Northeast.', hint: 'Think about farms in the middle, deserts in the southwest, and old cities by the sea.', pairs: [['Midwest', 'corn and wheat farms'], ['Southwest', 'hot, dry deserts'], ['Northeast', 'old cities by the sea']]},
        {form: 'match', topic: 'trade', q: 'Match each word to its meaning: import, export and trade.', hint: 'Im- means in, ex- means out.', pairs: [['import', 'to buy from another place'], ['export', 'to sell to another place'], ['trade', 'to swap goods or services']]},
        {form: 'order', topic: 'trade', q: 'Put them in order: how does wheat from a Midwest farm become bread in a store far away?', hint: 'Start in the field where the wheat grows.', order: ['farmers grow wheat', 'a mill grinds it into flour', 'a bakery bakes bread', 'trucks bring it to stores']},
        {form: 'order', topic: 'usreg', q: 'Put the regions in order from east to west.', hint: 'Start on the Atlantic coast.', order: ['Northeast', 'Midwest', 'West']}]},
    // ---------------- Volcano Ridge (grade 6) ----------------
    {id: 'sci_web', t: 'Food Webs & Balance', e: '🦊', ico: 'paw', grade: '6', rows: `
In an energy pyramid, which level has the most energy?|the producers at the bottom|the top predators;the middle consumers;the large hunters at the very top|pyramid
About how much of the energy at one level of an energy pyramid passes up to the next level?|10 percent|90 percent;all of it;none of it|pyramid
Most of the energy at each level is not passed up. Where does it go?|it is used for living and lost as heat|it turns into soil;it goes back to the Sun;it is saved forever inside the animal|pyramid
Why are there fewer hawks than mice in a field?|less energy reaches the top level|hawks are younger;mice hunt hawks;hawks never eat|pyramid
A bear eats berries, fish and insects. This makes it ___.|an omnivore|a herbivore;a producer;a decomposer|pyramid|bear,🐻
Fungi and bacteria break down dead things and return nutrients to the soil. They are ___.|decomposers|producers;predators;herbivores|pyramid|mushroom,🍄
In a food web, an arrow points from the grass to the grasshopper. What does the arrow show?|which way the energy flows|where the grasshopper lives;how tall the grass grows;which one is older|pyramid
A tick feeds on a dog's blood and harms the dog. This relationship is ___.|parasitism|mutualism;commensalism;competition|partner
A bird builds a nest in a tree. The bird is helped and the tree is not affected. This is ___.|commensalism|parasitism;mutualism;predation|partner|tree,🌳
Bees get nectar from flowers and carry pollen between them. Both are helped. This is ___.|mutualism|parasitism;commensalism;predation|partner|bee,🐝
An owl hunts and eats a mouse. In this relationship the owl is the ___.|predator|prey;producer;parasite|partner|owl,🦉
In parasitism, the living thing that is harmed is called the ___.|host|predator;producer;partner|partner
Sea otters eat sea urchins, and sea urchins eat kelp. What happens to the kelp if the otters disappear?|it gets eaten away|it grows faster;it stays the same;it spreads farther|partner
Anything that keeps a population from growing larger, like a shortage of food or space, is a ___.|limiting factor|food chain;habitat;producer|limits
The largest population an area can support over time is its ___.|carrying capacity|food web;energy pyramid;habitat size|limits
A dry summer leaves little grass on a prairie. What will likely happen to the number of prairie dogs?|it will go down|it will go up;it will double;it will stay exactly the same|limits
Deer have plenty of food and no wolves nearby. Their population will likely ___.|grow|shrink;disappear;stay tiny|limits
Two kinds of birds want the same few nesting holes in old trees. What are they competing for?|shelter|water;sunlight;food|limits
Wolves were brought back to a park and began hunting elk there. Over time the number of elk ___.|went down|went up;doubled;stayed the same|limits
Which is a non-living factor that can limit a population?|the amount of water|the number of hawks;the number of mice;a disease germ|limits
`,
      kinds: [
        {form: 'sort', topic: 'pyramid', q: 'Sort the living things: producer or consumer?', hint: 'Does it make its own food from sunlight, or does it eat other living things?', bins: {producer: ['grass', 'an oak tree', 'algae'], consumer: ['a hawk', 'a deer', 'a grasshopper']}},
        {form: 'sort', topic: 'pyramid', q: 'Sort the eaters: herbivore or carnivore?', hint: 'Does it eat plants, or other animals?', bins: {herbivore: ['a deer', 'a rabbit', 'a cow'], carnivore: ['a wolf', 'a shark', 'an eagle']}},
        {form: 'sort', topic: 'limits', q: 'Sort them: does it help a deer population grow, or make it shrink?', hint: 'Does it give the deer more of what they need, or take something away?', bins: {grow: ['plenty of food', 'a mild winter', 'lots of space'], shrink: ['more wolves', 'a long drought', 'a disease']}},
        {form: 'match', topic: 'partner', q: 'Match each relationship to an example: mutualism, commensalism and parasitism.', hint: 'Both helped, one helped and one not affected, or one helped and one harmed.', pairs: [['mutualism', 'bees and flowers'], ['commensalism', 'a bird nesting in a tree'], ['parasitism', 'a tick on a dog']]},
        {form: 'match', topic: 'pyramid', q: 'Match each role to an example: producer, consumer and decomposer.', hint: 'One makes food, one eats food, and one breaks down what is left.', pairs: [['producer', 'grass'], ['consumer', 'a fox'], ['decomposer', 'a mushroom']]},
        {form: 'order', topic: 'pyramid', q: 'Put the food chain in order, starting with where the energy comes from.', hint: 'Start in the sky, then the plant, then follow who eats whom.', order: ['the Sun', 'grass', 'grasshopper', 'frog', 'snake']},
        {form: 'order', topic: 'pyramid', q: 'Put the levels of an energy pyramid in order from most energy to least.', hint: 'Start at the wide bottom of the pyramid.', order: ['producers', 'plant eaters', 'animals that eat plant eaters', 'top predators']}]},
    {id: 'sci_deep', t: 'Inside the Earth', e: '🌋', ico: 'globe', grade: '6', rows: `
As you go deeper inside Earth, the temperature ___.|goes up|goes down;stays the same;drops to freezing|layers6
The stiff outer shell made of the crust and the very top of the mantle is the ___.|lithosphere|atmosphere;hydrosphere;inner core|layers6
The soft, slowly flowing part of the mantle that the plates ride on is the ___.|asthenosphere|crust;inner core;ozone layer|layers6
The inner core is hotter than the outer core, but it is solid. Why?|the pressure there is so great|it is made of ice;it is far from the Sun;it is cooled by the ocean above it|layers6
Earth's core is made mostly of the metals iron and ___.|nickel|gold;silver;copper|layers6
How do scientists learn about Earth's deep layers, where no one has ever been?|by studying earthquake waves|by digging to the center;by looking with telescopes;by drilling a hole all the way through|layers6
Which part of Earth do we live on?|the crust|the mantle;the outer core;the inner core|layers6
Heat from deep inside Earth makes mantle rock flow in slow loops called ___.|convection currents|ocean waves;jet streams;tides|motion
Along the mid-ocean ridge, plates pull apart and new ___ forms.|seafloor|ice sheet;coral reef;sand dune|motion
A deep ocean trench forms where one plate ___.|sinks under another|pulls away from another;slides past another;stops moving|motion
The Hawaiian Islands formed as a plate moved slowly over a ___.|hot spot|trench;glacier;cold front|motion
The Himalaya Mountains are still growing taller because two plates are ___.|pushing together|pulling apart;sliding past each other;standing still|motion|mountain,🏔
Earth's plates move very slowly, about as fast as ___.|your fingernails grow|a person walks;a river flows;a snail crawls|motion
In East Africa, the land is slowly splitting as two plates pull apart. This makes a long ___.|rift valley|sand dune;coral reef;ice sheet|motion
Hot, melted rock rising up from the mantle can break through the crust and form a ___.|volcano|glacier;canyon;delta|motion
An earthquake under the ocean can push up a giant wave called a ___.|tsunami|hurricane;tornado;high tide|quakes
If you feel an earthquake indoors, what should you do?|drop, cover and hold on|run outside right away;stand by a window;ride the elevator down|quakes
The point deep underground where an earthquake begins is the ___.|focus|epicenter;crater;summit|quakes
Most earthquakes happen when rocks along a ___ suddenly slip.|fault|river;cloud;cave|quakes
Why do people use bendable steel frames for buildings in places with many earthquakes?|so they bend instead of breaking|so they look shiny;so they cost less;so they stay warm in the winter months|quakes
Scientists cannot yet predict the exact day of an earthquake, but they can ___.|map where earthquakes are likely|stop earthquakes from happening;make earthquakes smaller;move the plates back|quakes
`,
      kinds: [
        {form: 'sort', topic: 'layers6', q: 'Sort the layers: solid, or liquid or soft?', hint: 'The very middle is squeezed so hard it stays solid. The part around it is melted metal.', bins: {solid: ['crust', 'inner core'], 'liquid or soft': ['outer core', 'asthenosphere']}},
        {form: 'sort', topic: 'motion', q: 'Sort them: does it form where plates pull apart, or where they push together?', hint: 'New crust fills a gap. Crashing plates fold up or one sinks.', bins: {'pull apart': ['mid-ocean ridge', 'rift valley'], 'push together': ['ocean trench', 'Himalaya Mountains']}},
        {form: 'sort', topic: 'quakes', q: 'Sort them: safe or not safe to do in an earthquake?', hint: 'Stay low, protect your head, and keep away from glass.', bins: {'safe to do': ['drop to the floor', 'cover your head', 'hold on to a table'], 'not safe': ['stand by a window', 'run down the stairs', 'use the elevator']}},
        {form: 'match', topic: 'motion', q: 'Match each boundary to how the plates move: divergent, convergent and transform.', hint: 'Diverge means to go apart; converge means to come together.', pairs: [['divergent', 'pull apart'], ['convergent', 'push together'], ['transform', 'slide past']]},
        {form: 'match', topic: 'layers6', q: 'Match each layer to what it is like: crust, mantle and outer core.', hint: 'One is thin, one is thick, and one is melted.', pairs: [['crust', 'thin and rocky'], ['mantle', 'thick hot rock that flows slowly'], ['outer core', 'liquid metal']]},
        {form: 'order', topic: 'layers6', q: "Put Earth's layers in order from the surface to the center.", hint: 'Start where you are standing.', order: ['crust', 'mantle', 'outer core', 'inner core']},
        {form: 'order', topic: 'quakes', q: 'Put them in order: what happens in an undersea earthquake?', hint: 'Start deep under the seafloor.', order: ['rocks slip along a fault', 'the seafloor jerks up', 'a tsunami wave forms', 'the wave reaches the shore']}]},
    {id: 'sci_storm', t: 'Weather Systems', e: '🌧', ico: 'drop', grade: '6', rows: `
A huge body of air with about the same temperature and moisture all through it is called ___.|an air mass|a jet stream;an ocean current;a cold snap|airmass
An air mass that forms over the warm Gulf of Mexico, also called the Gulf of America, is ___.|warm and humid|cold and dry;cold and humid;warm and dry|airmass
The boundary where two different air masses meet is called a ___.|front|fault;current;crest|airmass
A cold front moves in fast. What weather often comes with it?|thunderstorms, then cooler air|a long, warm, sunny week;thick fog all day;light drizzle that lasts for many days|airmass
When a warm front passes, the weather usually becomes ___.|warmer|colder;much windier;frozen|airmass
In winter, an air mass from northern Canada brings ___ weather.|cold, dry|hot, humid;warm, rainy;hot, dry|airmass
Wind blows from areas of ___.|high pressure to low pressure|low pressure to high pressure;cold water to warm water;day to night|pressure
A high-pressure system usually brings ___.|clear, fair weather|heavy storms;thick clouds;rain all week|pressure
In a low-pressure system, air rises and cools and forms ___.|clouds|clear skies;dry dust;rainbows|pressure
A falling barometer reading often means ___.|stormy weather is coming|sunny weather is coming;the air is getting drier;it will be hot and still|pressure
Hurricanes form over ___.|warm ocean water|cold, dry land;icy polar seas;high mountains|storms
Why does a hurricane get weaker when it moves over land?|it loses its supply of warm, moist air|the land pushes it back;trees soak up its wind;mountains freeze it|storms
The calm center of a hurricane is called the ___.|eye|eyewall;rain band;front|storms
A spinning column of air that reaches from a thunderstorm down to the ground is a ___.|tornado|hurricane;blizzard;monsoon|storms
You see lightning and count 10 seconds before the thunder. About how far away is the storm?|2 miles|10 miles;50 miles;right overhead|storms
Scientists who study and forecast the weather are called ___.|meteorologists|geologists;astronomers;botanists|storms
A blizzard is a storm with strong winds and ___.|lots of blowing snow|hot sunshine;falling leaves;dust only|storms
Over most of the United States, weather usually moves from ___.|west to east|east to west;north to south only;the sea to the mountains|local
The jet stream is a band of very fast wind ___.|high up in the atmosphere|deep under the ocean;inside a tornado;just above the treetops in a forest|local
On a sunny afternoon at the beach, a cool wind often blows from the sea toward the land. Why?|the land heats up faster than the water|the sea is warmer than the land;the sand cools the air;the Moon pulls the wind|local
Moist air rises up the side of a tall mountain and drops rain. The other side of the mountain is often ___.|dry|very wet;frozen solid;covered in lakes|local|mountain,🏔
A warm ocean current called the Gulf Stream flows up the East Coast and across the Atlantic. It makes the places it passes ___.|milder in winter|colder in winter;drier all year;windless|local
`,
      kinds: [
        {form: 'sort', topic: 'pressure', q: 'Sort the clues: is fair weather or stormy weather on the way?', hint: 'Rising pressure means sinking, settled air. Falling pressure means rising air and clouds.', bins: {fair: ['rising air pressure', 'a high-pressure system', 'clear skies to the west'], stormy: ['falling air pressure', 'a cold front coming', 'dark clouds building']}},
        {form: 'sort', topic: 'pressure', q: 'Sort the weather words: about air pressure, or about water in the air?', hint: 'Is it about how hard the air presses down, or about wet air, drops and dew?', bins: {'air pressure': ['barometer', 'high-pressure system', 'low-pressure system'], 'water in the air': ['humidity', 'dew point', 'precipitation']}},
        {form: 'sort', topic: 'airmass', q: 'Sort the air masses: warm or cold?', hint: 'Think about where each one comes from: near the equator, or near the North Pole?', bins: {warm: ['air from the Gulf of Mexico, also called the Gulf of America', 'air from the desert Southwest'], cold: ['air from northern Canada', 'air from the Arctic']}},
        {form: 'match', topic: 'airmass', q: 'Match each weather system to what it often brings: cold front, warm front and high-pressure system.', hint: 'One is quick and stormy, one is slow and gentle, and one is calm.', pairs: [['cold front', 'short, strong storms'], ['warm front', 'long, gentle rain'], ['high-pressure system', 'clear skies']]},
        {form: 'match', topic: 'storms', q: 'Match each storm to what it is: hurricane, tornado and blizzard.', hint: 'One forms over the sea, one is a narrow funnel, and one is cold and white.', pairs: [['hurricane', 'a huge storm that forms over warm seas'], ['tornado', 'a spinning funnel of wind'], ['blizzard', 'a snowstorm with strong wind']]},
        {form: 'order', topic: 'storms', q: 'Put them in order: how does a hurricane form and end?', hint: 'Start over the warm sea, and end on land.', order: ['warm, moist air rises over the ocean', 'storm clouds begin to spin', 'the storm grows stronger at sea', 'it reaches land and weakens']},
        {form: 'order', topic: 'airmass', q: 'Put them in order: what happens as a cold front passes a town?', hint: 'Start with the air that is there before the front arrives.', order: ['warm air sits over the town', 'cold air pushes in and lifts the warm air', 'thunderstorms form', 'cooler, drier air arrives']}]},
    {id: 'sci_wres', t: 'Water & Resources', e: '💧', ico: 'drop', grade: '6', rows: `
All the land that drains into one river or lake is called a ___.|watershed|water table;flood plain;delta|ground
Rain soaks into the ground and fills spaces in rock and sand. This water is called ___.|groundwater|runoff;water vapor;sea water|ground
A layer of rock or sand underground that holds lots of water is called ___.|an aquifer|a glacier;a canyon;a river delta|ground
Most of the fresh water on Earth is frozen in ___.|glaciers and ice caps|lakes and rivers;clouds;deep underground caves|ground
About how much of Earth's water is fresh water?|3 percent or less|half of it;almost all of it;about 75 percent|ground
Pollution dumped into a stream far upstream can harm people who live ___.|downstream|upstream;on mountaintops;far uphill|ground
People pump water out of an aquifer faster than rain can refill it. The water table will ___.|drop|rise;freeze;stay the same|ground
Oil and natural gas formed from tiny ocean plants and animals buried long ago. So they are often found where ___.|ancient seas once were|volcanoes erupt today;rainforests grow today;cities are built|spread
Why do some countries have lots of oil while others have almost none?|it formed only where conditions were right|oil grows back each year;people moved it there;it falls from the sky|spread
Rich farm soil is often found near rivers because floods leave behind ___.|fresh mud full of nutrients|sharp rocks;salt crystals;dry dust|spread
Metal ores, like iron and copper, are dug out of the ground in a ___.|mine|well;dam;farm|spread
A resource that people use faster than nature can replace it will ___.|run low or run out|last forever;grow larger;turn into a new one|spread
Wind farms are often built on open plains and coasts because ___.|the wind is strong and steady there|the land is very wet;there are many trees;it is always dark|spread
Fertilizer washing off farms into a lake can cause ___.|too much algae to grow|the lake to freeze;fish to grow bigger;the water to turn sweet|impact
Cutting down a whole forest on a hillside can lead to ___.|more soil erosion|more rain;cleaner rivers;stronger tree roots|impact
Which choice helps protect a river's water?|keeping chemicals out of storm drains|washing paint into the gutter;cutting trees by the banks;dumping oil on the ground|impact
Farmers plant rows across a slope, not up and down it, to ___.|slow water and save soil|make the field look nice;help weeds grow;keep birds away|impact
A city's treatment plant takes in river water and ___.|cleans it so it is safe to drink|pumps oil out of it;makes electricity from it;turns it into soil|impact
Planting new trees where a forest was cut down is called ___.|reforestation|deforestation;irrigation;erosion|impact
A city builds bike lanes and better buses. This helps ___.|cut air pollution from cars|make more traffic;use more gasoline;make the air dirtier and smokier|impact
`,
      kinds: [
        {form: 'sort', topic: 'impact', q: 'Sort them: does it help keep water clean, or make it dirty?', hint: 'Think about what ends up in the stream after it rains.', bins: {'keeps it clean': ['picking up litter', 'a water treatment plant', 'planting trees by streams'], 'makes it dirty': ['oil spilled on a road', 'too much fertilizer', 'trash in a storm drain']}},
        {form: 'sort', topic: 'ground', q: 'Sort the water: fresh water or salt water?', hint: 'Could you drink it after it is cleaned, or is it full of salt?', bins: {fresh: ['a glacier', 'a river', 'an aquifer'], salt: ['the ocean', 'a sea', 'the Great Salt Lake']}},
        {form: 'match', topic: 'ground', q: 'Match each word to its meaning: watershed, aquifer and runoff.', hint: 'One is land, one is under the ground, and one flows over the ground.', pairs: [['watershed', 'land that drains into one river'], ['aquifer', 'underground rock that holds water'], ['runoff', 'rain that flows over the ground']]},
        {form: 'match', topic: 'spread', q: 'Match each resource to where it is often found: oil, rich soil and iron ore.', hint: 'Think about how each one was made: by old seas, by floods, or in rock.', pairs: [['oil', 'where ancient seas were'], ['rich soil', 'along rivers that flood'], ['iron ore', 'in rock dug from mines']]},
        {form: 'order', topic: 'ground', q: 'Put them in order: how does rain become well water?', hint: 'Start in the sky and end at the pump.', order: ['rain falls', 'it soaks into the soil', 'it fills spaces in rock underground', 'a well pumps it up']},
        {form: 'order', topic: 'impact', q: 'Put them in order: how does a city clean its drinking water?', hint: 'Start where the water is taken in, and end at the tap.', order: ['water comes in from a river or lake', 'dirt settles to the bottom', 'filters catch tiny bits', 'it is treated to kill germs', 'it flows to homes']}]},
    {id: 'civ_river', t: 'Early River Valleys', e: '🏺', ico: 'map', grade: '6', rows: `
The name Mesopotamia means "the land between the ___."|rivers|mountains;seas;deserts|river
Mesopotamia grew up between which two rivers?|the Tigris and the Euphrates|the Nile and the Amazon;the Indus and the Ganges;the Mississippi and the Ohio|river
Ancient Egypt grew up along the ___ River.|Nile|Amazon;Yellow;Indus|river
Every year the Nile flooded and left behind ___.|rich, dark soil|piles of gold;sharp rocks;a layer of salty sand|river
Early Chinese civilization began along the Yellow River, also called the ___.|Huang He|Nile;Tigris;Mississippi|river
Why did early farmers dig canals from rivers?|to bring water to their fields|to keep fish as pets;to make the river saltier;to stop the rain|river
The ancient cities of Harappa and Mohenjo-daro were along the ___ River.|Indus|Nile;Tigris;Yellow|river
The Yellow River was sometimes called "China's Sorrow" because ___.|its floods could destroy farms and towns|its water was too salty to use;it had no fish;it was too small for boats|river
The people of Sumer, in Mesopotamia, wrote by pressing marks into wet clay. This writing is called ___.|cuneiform|hieroglyphs;the alphabet;Morse code|invent
Ancient Egyptians wrote with picture signs called ___.|hieroglyphs|cuneiform;Latin letters;numbers|invent
Egyptians wrote on sheets made from a reed plant called ___.|papyrus|bamboo;cotton;maple bark|invent
Hammurabi, a king of Babylon, is famous for writing down a set of ___.|laws|songs;recipes;maps|invent
Which invention from ancient Mesopotamia helped carts and potters?|the wheel|the airplane;the light bulb;the telephone|invent
Why did early people begin to write?|to keep records of crops, trade and laws|to decorate their caves for fun;to stop speaking;to count stars only|invent
The great pyramids of Egypt were built as ___.|tombs for pharaohs|homes for farmers;schools;markets|life
A ruler of ancient Egypt was called a ___.|pharaoh|senator;mayor;president|life
When farmers grew more food than they needed, they had a ___.|surplus|shortage;drought;famine|life
Because not everyone had to farm, some people could work as ___.|potters, weavers and traders|factory workers;train drivers;computer coders|life
Having different people do different jobs is called ___.|specialization|irrigation;migration;transportation|life
Early cities built walls around them mostly for ___.|protection|decoration;shade;keeping cool|life
The streets of Mohenjo-daro were laid out in a grid, and many houses had ___.|drains for waste water|electric lights;glass windows;elevators|life
People in Mesopotamia built tall stepped towers of mud brick called ___.|ziggurats|pyramids;castles;skyscrapers|life
`,
      kinds: [
        {form: 'sort', topic: 'invent', q: 'Sort them: Mesopotamia or Egypt?', hint: 'One wrote on clay and built stepped towers; the other wrote in pictures by the Nile.', bins: {Mesopotamia: ['cuneiform', 'ziggurats', 'Code of Hammurabi'], Egypt: ['hieroglyphs', 'pyramids', 'pharaohs']}},
        {form: 'sort', topic: 'river', q: 'Sort them: part of nature, or made by people?', hint: 'Was it there before anyone lived there, or did people build or make it?', bins: {'part of nature': ['the Nile River', 'yearly floods', 'rich soil'], 'made by people': ['canals', 'pyramids', 'clay tablets']}},
        {form: 'match', topic: 'river', q: 'Match each river to its civilization: Nile, Tigris and Euphrates, and Huang He.', hint: 'Picture Africa, the land between two rivers, and China.', pairs: [['Nile', 'Egypt'], ['Tigris and Euphrates', 'Mesopotamia'], ['Huang He', 'China']]},
        {form: 'match', topic: 'invent', q: 'Match each word to its meaning: cuneiform, hieroglyphs and papyrus.', hint: 'Two are kinds of writing; one is what people wrote on.', pairs: [['cuneiform', 'marks pressed in clay'], ['hieroglyphs', 'picture signs'], ['papyrus', 'sheets made from reeds']]},
        {form: 'order', topic: 'life', q: 'Put them in order: how did farming lead to cities?', hint: 'Start with growing food.', order: ['people learned to farm', 'farmers grew extra food', 'some people did other jobs', 'towns grew into cities']},
        {form: 'order', topic: 'river', q: 'Put a year by the Nile in order.', hint: 'Start with the water rising.', order: ['the river floods', 'the water goes down', 'farmers plant in the wet soil', 'farmers harvest their crops']}]},
    {id: 'civ_class', t: 'Greece, Rome & China', e: '📖', ico: 'doc', grade: '6', rows: `
Ancient Greece was made up of many independent ___.|city-states|provinces of Egypt;farms with no towns;parts of one empire|greece
In Athens, citizens voted on laws themselves. This was an early form of ___.|democracy|monarchy;dictatorship;empire|greece
In ancient Athens, who could vote?|free men who were citizens|everyone, including children;only the king;only women|greece
The Olympic Games began in ancient ___.|Greece|Rome;China;Mesopotamia|greece
Sparta was a Greek city-state known for its strong ___.|army|libraries;theaters;rice farms|greece
Greek thinkers like Socrates asked questions to search for truth. They are called ___.|philosophers|pharaohs;senators;shipbuilders|greece
Many English words, like "telephone" and "geography", come from ___ words.|Greek|Chinese;Egyptian;Mayan|greece
Before it had emperors, Rome was a republic. In a republic, citizens ___.|elect leaders to make decisions|obey one king forever;never vote;let the army choose|rome
The Roman Senate was a group of leaders who ___.|advised and helped make laws|built the roads alone;ran the Olympic Games;led the army of Egypt|rome
Romans built stone channels called ___ to carry water to their cities.|aqueducts|pyramids;ziggurats;walls|rome
The language of ancient Rome was ___.|Latin|Greek;Spanish;English|rome
Roman roads were so well built that ___.|some are still used today|they fell apart in a year;they were made of wood;nobody used them|rome
The Romans were skilled builders who used arches and ___.|concrete|plastic;steel beams;glass towers|rome
Many English words come from Latin. Which English word comes from the Latin word "aqua," meaning water?|aquarium|airplane;library;mountain|rome
Paper was first made in ancient ___.|China|Greece;Rome;Mesopotamia|china
The Silk Road was a set of routes for ___.|trade between China and the West|racing horses;building walls;sailing to America|china
The Great Wall of China was built mainly to ___.|protect against invaders from the north|keep the rivers from flooding;mark a trade road;hold back the sea|china
Silk is a soft cloth made from the threads of ___.|silkworm cocoons|cotton plants;sheep's wool;tree bark|china
The Chinese thinker Confucius taught that people should ___.|respect their families and act kindly|never work;fight their neighbors;ignore their elders|china
A family of rulers in China, like the Han, was called a ___.|dynasty|republic;senate;city-state|china
`,
      kinds: [
        {form: 'sort', topic: 'greece', q: 'Sort them: ancient Greece or ancient Rome?', hint: 'Athens and Sparta were Greek. The Senate met in Rome.', bins: {Greece: ['the Olympic Games', 'democracy in Athens', 'Sparta'], Rome: ['aqueducts', 'the Senate', 'Latin']}},
        {form: 'sort', topic: 'china', q: 'Sort them: from ancient China, or not?', hint: 'Think about which ones came along the Silk Road from the east.', bins: {'ancient China': ['paper', 'silk', 'the Great Wall'], 'not from China': ['the Olympic Games', 'aqueducts', 'hieroglyphs']}},
        {form: 'match', topic: 'greece', q: 'Match each place to a word you learned: Athens, Rome and China.', hint: 'Citizens voting on laws, citizens electing leaders, and a family of rulers.', pairs: [['Athens', 'democracy'], ['Rome', 'republic'], ['China', 'dynasty']]},
        {form: 'match', topic: 'rome', q: 'Match each thing to its use: aqueduct, Great Wall and Silk Road.', hint: 'One moves water, one keeps people out, and one moves goods.', pairs: [['aqueduct', 'carrying water'], ['Great Wall', 'keeping out invaders'], ['Silk Road', 'trading goods']]},
        {form: 'order', topic: 'greece', q: 'Put them in order from oldest to newest.', hint: 'The river valleys came first. Rome came after Greece.', order: ['the first cities of Mesopotamia', 'the pyramids of Giza', 'democracy in Athens', 'the Roman Empire']},
        {form: 'order', topic: 'china', q: 'Put them in order: how did silk get from China to Rome?', hint: 'Start with the tiny animals that spin the thread.', order: ['silkworms spin cocoons in China', 'workers make silk cloth', 'traders carry it along the Silk Road', 'buyers in Rome get it']}]},
  ],
};
disc46Apply(); // the app loads this part after the data file, so the banks are there; the gate decides (52z-disc46.js). In tools/test.js, which
// reads the parts before the data, the banks are not there yet and this does nothing
/* ---------- ES-MORE: more Spanish weather and feelings words, DRAFTED for the owner (part teaches) ----------
   Every word, meaning, picture and line a child sees or hears is listed in docs/drafts/ES-MORE-READ.md. The words reach a child only once
   that file's status line says "status: reviewed <name> <YYYY-MM-DD>" (ESMORE_ON, 42f-esmoreon.js); esMoreApply (52z-esmore.js) then adds
   them at the END of the units weather and feel. Format of d-es.js: [spanish, english, picture, article, art, say]; a feeling shows both
   forms ('contento / contenta', said 'contento, contenta'), as the feelings already there do (R-01s).
   confuse: pairs never offered together in one question (two right answers by picture, meaning or ear), added to the unit's own list.
   cap: the words whose picture alone is not enough, which show their English under the picture (as hace calor does).
   art: the new drawings, object-art style and rules of DESIGN_SYSTEM.md 6.5 (64 grid, var(--a-x) roles, light from the top left, no faces
   on objects); named wx-* so no other picture in the app changes. Feelings keep emoji faces, like the feelings already there.
   Not recorded yet (audio/es): until the owner records them the tablet's voice says them. Nothing here draws at random. */
const ESM = {
  es: {
    weather: [
      ['lluvia', 'rain', '🌧', 'la', 'wx-rain'],
      ['relámpago', 'lightning', '⚡', 'el', 'wx-lightning'],
      ['niebla', 'fog', '🌫', 'la', 'wx-fog'],
      ['tornado', 'tornado', '🌪', 'el', 'wx-tornado'],
      ['hielo', 'ice', '🧊', 'el', 'wx-ice'],
      ['termómetro', 'thermometer', '🌡', 'el', 'wx-thermometer'],
      ['impermeable', 'raincoat', '🧥', 'el', 'wx-raincoat'],
      ['charco', 'puddle', '💧', 'el', 'wx-puddle'],
      ['muñeco de nieve', 'snowman', '⛄', 'el', 'snowman'],
      ['lentes de sol', 'sunglasses', '😎', 'los', 'wx-sunglasses'],
      ['hace buen tiempo', 'the weather is nice', '🌤', '', 'wx-fair']],
    feel: [
      ['contento / contenta', 'glad', '😄', '', '', 'contento, contenta'],
      ['nervioso / nerviosa', 'nervous', '😬', '', '', 'nervioso, nerviosa'],
      ['preocupado / preocupada', 'worried', '😟', '', '', 'preocupado, preocupada'],
      ['aburrido / aburrida', 'bored', '😒', '', '', 'aburrido, aburrida'],
      ['tímido / tímida', 'shy', '😳', '', '', 'tímido, tímida'],
      ['confundido / confundida', 'confused', '😕', '', '', 'confundido, confundida'],
      ['cariñoso / cariñosa', 'loving', '🥰', '', '', 'cariñoso, cariñosa'],
      ['orgulloso / orgullosa', 'proud', '🏆', '', '', 'orgulloso, orgullosa'],
      ['valiente', 'brave', '🦸', ''],
      ['tengo hambre', 'I am hungry', '😋', ''],
      ['tengo sed', 'I am thirsty', '🥤', '']]},
  confuse: {
    weather: [['llueve', 'lluvia'], ['hay tormenta', 'lluvia'], ['está nublado', 'lluvia'], ['lluvia', 'charco'], ['llueve', 'charco'], ['llueve', 'impermeable'], ['hay tormenta', 'relámpago'], ['está nublado', 'niebla'], ['hace viento', 'tornado'], ['hay tormenta', 'tornado'], ['nieva', 'muñeco de nieve'], ['hace frío', 'muñeco de nieve'], ['nieva', 'hielo'], ['hace frío', 'hielo'], ['hace calor', 'termómetro'], ['hace frío', 'termómetro'], ['hace fresco', 'termómetro'], ['hace sol', 'hace buen tiempo'], ['hace calor', 'hace buen tiempo'], ['hace fresco', 'hace buen tiempo'], ['está nublado', 'hace buen tiempo'], ['hace sol', 'lentes de sol'], ['hace calor', 'lentes de sol'], ['hace buen tiempo', 'lentes de sol']],
    feel: [['feliz', 'contento / contenta'], ['emocionado / emocionada', 'contento / contenta'], ['tranquilo / tranquila', 'contento / contenta'], ['feliz', 'cariñoso / cariñosa'], ['contento / contenta', 'cariñoso / cariñosa'], ['asustado / asustada', 'nervioso / nerviosa'], ['preocupado / preocupada', 'nervioso / nerviosa'], ['asustado / asustada', 'preocupado / preocupada'], ['triste', 'preocupado / preocupada'], ['enojado / enojada', 'aburrido / aburrida'], ['cansado / cansada', 'aburrido / aburrida'], ['sorprendido / sorprendida', 'tímido / tímida'], ['asustado / asustada', 'tímido / tímida'], ['nervioso / nerviosa', 'tímido / tímida'], ['triste', 'confundido / confundida'], ['preocupado / preocupada', 'confundido / confundida'], ['feliz', 'orgulloso / orgullosa'], ['contento / contenta', 'orgulloso / orgullosa'], ['emocionado / emocionada', 'orgulloso / orgullosa'], ['valiente', 'orgulloso / orgullosa'], ['feliz', 'tengo hambre'], ['contento / contenta', 'tengo hambre']]},
  cap: {weather: ['hace buen tiempo'], feel: ['orgulloso / orgullosa', 'valiente', 'tengo hambre', 'tengo sed']},
  art: {
    'wx-rain':
      '<path fill="var(--a-e)" d="M11 35Q3 35 3 27.5Q3 20 10.5 19Q12 10 21 9Q27 2 37 4.5Q45 2 50 10Q60 11 61 21Q62 33 53 35Z"/>' +
      '<path fill="var(--a-e1)" d="M11.7 32.9Q4.1 32.9 4.1 25.9Q4.1 18.8 11.2 17.9Q12.6 9.4 21.1 8.5Q26.7 1.9 36.1 4.2Q43.6 1.9 48.3 9.4Q57.7 10.3 58.7 19.7Q59.6 31 51.1 32.9Z"/>' +
      '<path fill="var(--a-w)" opacity="0.7" d="M12.4 21.4Q13.4 13.6 21.4 12.6Q26.4 7.4 33.4 7.6Q26.6 11 23.4 15.8Q16 16 15 22.4Z"/>' +
      '<path fill="var(--a-b2)" d="M14.6 39.6Q19 46 19 48.2Q19 52.4 14.6 52.4Q10.2 52.4 10.2 48.2Q10.2 46 14.6 39.6ZM31.6 37.6Q36 44 36 46.2Q36 50.4 31.6 50.4Q27.2 50.4 27.2 46.2Q27.2 44 31.6 37.6ZM48.6 39.6Q53 46 53 48.2Q53 52.4 48.6 52.4Q44.2 52.4 44.2 48.2Q44.2 46 48.6 39.6ZM22.6 50.6Q27 57 27 59.2Q27 63.4 22.6 63.4Q18.2 63.4 18.2 59.2Q18.2 57 22.6 50.6ZM40.6 50.6Q45 57 45 59.2Q45 63.4 40.6 63.4Q36.2 63.4 36.2 59.2Q36.2 57 40.6 50.6Z"/>' +
      '<path fill="var(--a-b)" d="M14 39.6Q18 45.4 18 47.3Q18 51.1 14 51.1Q10 51.1 10 47.3Q10 45.4 14 39.6ZM31 37.6Q35 43.4 35 45.3Q35 49.1 31 49.1Q27 49.1 27 45.3Q27 43.4 31 37.6ZM48 39.6Q52 45.4 52 47.3Q52 51.1 48 51.1Q44 51.1 44 47.3Q44 45.4 48 39.6ZM22 50.6Q26 56.4 26 58.3Q26 62.1 22 62.1Q18 62.1 18 58.3Q18 56.4 22 50.6ZM40 50.6Q44 56.4 44 58.3Q44 62.1 40 62.1Q36 62.1 36 58.3Q36 56.4 40 50.6Z"/>' +
      '<ellipse cx="12.6" cy="46.6" rx="1" ry="1.8" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="29.6" cy="44.6" rx="1" ry="1.8" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="46.6" cy="46.6" rx="1" ry="1.8" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="20.6" cy="57.6" rx="1" ry="1.8" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="38.6" cy="57.6" rx="1" ry="1.8" fill="var(--a-b1)" opacity="0.9"/>',
    'wx-lightning':
      '<path fill="var(--a-y2)" d="M27 2L47 2L38 23L51 23L19 62L28 33L14 33Z"/>' +
      '<path fill="var(--a-y)" d="M26.2 3.4L44.6 3.4L36.3 22.7L48.3 22.7L18.8 58.6L27.1 31.9L14.2 31.9Z"/>' +
      '<path fill="var(--a-y1)" opacity="0.9" d="M26.6 3.6L32.6 3.6L24.6 30.6L18.4 30.6Z"/>' +
      '<circle cx="47" cy="8" r="1.8" fill="var(--a-w)" opacity="0.9"/><circle cx="12" cy="46" r="1.4" fill="var(--a-w)" opacity="0.8"/>' +
      '<circle cx="54" cy="32" r="1.2" fill="var(--a-w)" opacity="0.8"/>',
    'wx-fog':
      '<path fill="var(--a-w3)" d="M14 30Q6 30 6 23Q6 16 13 15.4Q14.4 7.6 22.4 7Q27.6 1.6 36 3.6Q43.4 1.6 47.6 8.4Q56 9.4 57 17.6Q58 28 50 30Z"/>' +
      '<path fill="var(--a-w)" d="M14.5 28.2Q7 28.2 7 21.6Q7 15 13.5 14.4Q14.9 7.1 22.4 6.5Q27.3 1.5 35.2 3.3Q42.1 1.5 46.1 7.9Q54 8.8 54.9 16.5Q55.8 26.3 48.3 28.2Z"/>' +
      '<rect x="7.8" y="29.8" width="44" height="6" rx="3" fill="var(--a-e2)"/>' +
      '<rect x="7" y="29" width="43.4" height="5.4" rx="2.7" fill="var(--a-e)"/>' +
      '<rect x="10" y="30.2" width="19.8" height="1.6" rx="0.8" fill="var(--a-e1)" opacity="0.8"/>' +
      '<rect x="15.8" y="38.8" width="43" height="6" rx="3" fill="var(--a-e2)"/>' +
      '<rect x="15" y="38" width="42.4" height="5.4" rx="2.7" fill="var(--a-e)"/>' +
      '<rect x="18" y="39.2" width="19.4" height="1.6" rx="0.8" fill="var(--a-e1)" opacity="0.8"/>' +
      '<rect x="5.8" y="47.8" width="40" height="6" rx="3" fill="var(--a-e2)"/>' +
      '<rect x="5" y="47" width="39.4" height="5.4" rx="2.7" fill="var(--a-e)"/>' +
      '<rect x="8" y="48.2" width="18" height="1.6" rx="0.8" fill="var(--a-e1)" opacity="0.8"/>' +
      '<rect x="18.8" y="56.8" width="40" height="6" rx="3" fill="var(--a-e2)"/>' +
      '<rect x="18" y="56" width="39.4" height="5.4" rx="2.7" fill="var(--a-e)"/>' +
      '<rect x="21" y="57.2" width="18" height="1.6" rx="0.8" fill="var(--a-e1)" opacity="0.8"/>',
    'wx-tornado':
      '<ellipse cx="30" cy="60" rx="14" ry="2.6" fill="var(--a-n1)" opacity="0.6"/><circle cx="16" cy="57" r="1.4" fill="var(--a-n)"/>' +
      '<circle cx="44" cy="58" r="1.2" fill="var(--a-n)"/><circle cx="40" cy="55" r="1" fill="var(--a-n2)"/>' +
      '<circle cx="19" cy="53" r="1" fill="var(--a-n)"/><ellipse cx="29.6" cy="55.6" rx="4.4" ry="3" fill="var(--a-e2)"/>' +
      '<ellipse cx="28.6" cy="54.6" rx="4.1" ry="2.6" fill="var(--a-e)"/><ellipse cx="28.6" cy="49.6" rx="6.6" ry="3.6" fill="var(--a-e2)"/>' +
      '<ellipse cx="27.6" cy="48.6" rx="6.2" ry="3.1" fill="var(--a-e)"/><ellipse cx="30.6" cy="42.6" rx="9.4" ry="4" fill="var(--a-e2)"/>' +
      '<ellipse cx="29.6" cy="41.6" rx="8.8" ry="3.4" fill="var(--a-e)"/><ellipse cx="33.6" cy="35.6" rx="13" ry="4.6" fill="var(--a-e2)"/>' +
      '<ellipse cx="32.6" cy="34.6" rx="12.2" ry="4" fill="var(--a-e)"/><ellipse cx="35.6" cy="27.6" rx="17.4" ry="5" fill="var(--a-e2)"/>' +
      '<ellipse cx="34.6" cy="26.6" rx="16.4" ry="4.3" fill="var(--a-e)"/><ellipse cx="34.6" cy="18.6" rx="22.4" ry="5.6" fill="var(--a-e2)"/>' +
      '<ellipse cx="33.6" cy="17.6" rx="21.1" ry="4.8" fill="var(--a-e)"/><ellipse cx="32.6" cy="9.6" rx="27" ry="6.4" fill="var(--a-e2)"/>' +
      '<ellipse cx="31.6" cy="8.6" rx="25.4" ry="5.5" fill="var(--a-e)"/>' +
      '<ellipse cx="32" cy="8.4" rx="20" ry="3.4" fill="var(--a-e3)" opacity="0.7"/>' +
      '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.9" d="M13.4 17.6Q20 14.4 28 14.4M18.6 26.6Q22.6 24 28.6 23.8M22.4 34.4Q25 32.6 29 32.4"/>',
    'wx-thermometer':
      '<rect x="24" y="3" width="16" height="47" rx="8" fill="var(--a-w3)"/>' +
      '<rect x="25.4" y="4.4" width="13.2" height="44" rx="6.6" fill="var(--a-w)"/>' +
      '<rect x="27" y="6" width="3" height="30" rx="1.5" fill="var(--a-e1)" opacity="0.8"/><circle cx="32.6" cy="50.6" r="11" fill="var(--a-r2)"/>' +
      '<circle cx="31.8" cy="49.8" r="9.8" fill="var(--a-r)"/><rect x="29.4" y="18" width="6.6" height="30" rx="3.3" fill="var(--a-r2)"/>' +
      '<rect x="29" y="17.6" width="5.8" height="30" rx="2.9" fill="var(--a-r)"/>' +
      '<ellipse cx="28" cy="46" rx="2.6" ry="3.4" fill="var(--a-r1)" opacity="0.9"/>' +
      '<rect x="29.8" y="19.6" width="1.6" height="24" rx="0.8" fill="var(--a-r1)" opacity="0.8"/>' +
      '<path fill="none" stroke="var(--a-e3)" stroke-width="2" d="M41.6 10L47 10M41.6 17L45.4 17M41.6 24L47 24M41.6 31L45.4 31M41.6 38L47 38"/>',
    'wx-raincoat':
      '<path fill="var(--a-y2)" d="M21 16Q15 17 12.6 23L7 49Q6.6 52 9.6 52.6L14 53.4Q16.6 53.8 17 51.2L18 45L18 58Q18 61 21 61L43 61Q46 61 46 58L46 45L47 51.2Q47.4 53.8 50 53.4L54.4 52.6Q57.4 52 57 49L51.4 23Q49 17 43 16Z"/>' +
      '<path fill="var(--a-y)" d="M20.8 16.2Q15.1 17.2 12.8 22.8L7.5 47.6Q7.1 50.4 9.9 51L14.1 51.7Q16.6 52.1 17 49.6L17.9 43.8L17.9 56.1Q17.9 59 20.8 59L41.7 59Q44.5 59 44.5 56.1L44.5 43.8L45.5 49.6Q45.8 52.1 48.3 51.7L52.5 51Q55.3 50.4 55 47.6L49.6 22.8Q47.4 17.2 41.7 16.2Z"/>' +
      '<path fill="var(--a-y2)" d="M19.4 21Q17 5 32 4Q47 5 44.6 21Q40 14.6 32 14.6Q24 14.6 19.4 21Z"/>' +
      '<path fill="var(--a-y)" d="M19.6 19.9Q17.3 4.8 31.4 3.9Q45.5 4.8 43.2 19.9Q38.9 13.8 31.4 13.8Q23.9 13.8 19.6 19.9Z"/>' +
      '<path fill="var(--a-y3)" d="M23.6 18.4Q23.4 10.4 32 9.8Q40.6 10.4 40.4 18.4Q37 15.6 32 15.6Q27 15.6 23.6 18.4Z"/>' +
      '<path fill="none" stroke="var(--a-y2)" stroke-width="1.6" d="M32 17L32 60.4M18 45L19.2 24M46 45L44.8 24"/>' +
      '<path fill="var(--a-y1)" opacity="0.8" d="M14 26Q15.6 20.6 20.4 19.6L16.4 40Z"/>' +
      '<rect x="34" y="25" width="6" height="2.6" rx="1.3" fill="var(--a-b2)"/>' +
      '<rect x="34" y="34" width="6" height="2.6" rx="1.3" fill="var(--a-b2)"/>' +
      '<rect x="34" y="43" width="6" height="2.6" rx="1.3" fill="var(--a-b2)"/>' +
      '<rect x="20" y="47" width="8" height="2.4" rx="1.2" fill="var(--a-y2)"/>' +
      '<rect x="36.6" y="47" width="8" height="2.4" rx="1.2" fill="var(--a-y2)"/>' +
      '<path fill="var(--a-b2)" d="M7.6 6.1Q10.9 10.9 10.9 12.6Q10.9 15.7 7.6 15.7Q4.3 15.7 4.3 12.6Q4.3 10.9 7.6 6.1ZM57.6 8.1Q60.9 12.9 60.9 14.6Q60.9 17.7 57.6 17.7Q54.3 17.7 54.3 14.6Q54.3 12.9 57.6 8.1ZM58.6 28.1Q61.9 32.9 61.9 34.6Q61.9 37.7 58.6 37.7Q55.3 37.7 55.3 34.6Q55.3 32.9 58.6 28.1Z"/>' +
      '<path fill="var(--a-b)" d="M7 5.9Q10 10.3 10 11.8Q10 14.6 7 14.6Q4 14.6 4 11.8Q4 10.3 7 5.9ZM57 8Q60 12.3 60 13.8Q60 16.6 57 16.6Q54 16.6 54 13.8Q54 12.3 57 8ZM58 28Q61 32.3 61 33.8Q61 36.6 58 36.6Q55 36.6 55 33.8Q55 32.3 58 28Z"/>' +
      '<ellipse cx="6" cy="11.2" rx="0.8" ry="1.4" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="56" cy="13.2" rx="0.8" ry="1.4" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="57" cy="33.2" rx="0.8" ry="1.4" fill="var(--a-b1)" opacity="0.9"/>',
    'wx-puddle':
      '<path fill="var(--a-g2)" d="M2 52Q4 44 7 50Q8 43 11 50L11 54L2 54ZM53 52Q55 44 58 50Q59 43 62 50L62 54L53 54Z"/>' +
      '<ellipse cx="32.8" cy="48.8" rx="28.6" ry="11.6" fill="var(--a-b2)"/><ellipse cx="31.8" cy="47.8" rx="27.2" ry="10.4" fill="var(--a-b)"/>' +
      '<ellipse cx="22" cy="44.4" rx="10" ry="2.8" fill="var(--a-b1)" opacity="0.8"/>' +
      '<ellipse cx="38" cy="49" rx="7" ry="2.6" fill="none" stroke="var(--a-b1)" stroke-width="1.6"/>' +
      '<ellipse cx="38" cy="49" rx="13" ry="5" fill="none" stroke="var(--a-b1)" stroke-width="1.4" opacity="0.7"/>' +
      '<path fill="var(--a-b2)" d="M38.6 25.5Q42.3 30.9 42.3 32.8Q42.3 36.4 38.6 36.4Q34.9 36.4 34.9 32.8Q34.9 30.9 38.6 25.5ZM18.6 11.5Q22.3 16.9 22.3 18.8Q22.3 22.4 18.6 22.4Q14.9 22.4 14.9 18.8Q14.9 16.9 18.6 11.5ZM50.6 7.5Q54.3 12.9 54.3 14.8Q54.3 18.4 50.6 18.4Q46.9 18.4 46.9 14.8Q46.9 12.9 50.6 7.5Z"/>' +
      '<path fill="var(--a-b)" d="M38 25.4Q41.4 30.3 41.4 32Q41.4 35.2 38 35.2Q34.6 35.2 34.6 32Q34.6 30.3 38 25.4ZM18 11.4Q21.4 16.3 21.4 18Q21.4 21.2 18 21.2Q14.6 21.2 14.6 18Q14.6 16.3 18 11.4ZM50 7.4Q53.4 12.3 53.4 14Q53.4 17.2 50 17.2Q46.6 17.2 46.6 14Q46.6 12.3 50 7.4Z"/>' +
      '<ellipse cx="36.8" cy="31.4" rx="0.9" ry="1.5" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="16.8" cy="17.4" rx="0.9" ry="1.5" fill="var(--a-b1)" opacity="0.9"/>' +
      '<ellipse cx="48.8" cy="13.4" rx="0.9" ry="1.5" fill="var(--a-b1)" opacity="0.9"/><circle cx="33" cy="41.6" r="1.2" fill="var(--a-b1)"/>' +
      '<circle cx="43" cy="41.2" r="1.2" fill="var(--a-b1)"/>',
    'wx-fair':
      '<path fill="var(--a-y2)" stroke="var(--a-y2)" stroke-width="3" d="M37.9 21L43.3 14.6L34.9 13.9ZM34.9 32.1L43.3 31.4L37.9 25ZM25 37.9L31.4 43.3L32.1 34.9ZM13.9 34.9L14.6 43.3L21 37.9ZM8.1 25L2.7 31.4L11.1 32.1ZM11.1 13.9L2.7 14.6L8.1 21ZM21 8.1L14.6 2.7L13.9 11.1ZM32.1 11.1L31.4 2.7L25 8.1Z"/>' +
      '<circle cx="23" cy="23" r="13.6" fill="var(--a-y2)"/><circle cx="21.8" cy="21.8" r="12" fill="var(--a-y)"/>' +
      '<ellipse cx="17.6" cy="16.4" rx="4.4" ry="2.2" fill="var(--a-y1)" transform="rotate(-35 17.6 16.4)"/>' +
      '<path fill="var(--a-w3)" stroke="var(--a-w3)" stroke-width="1.6" d="M32.7 56.5Q26.9 56.5 26.9 51.6Q26.9 46.2 32.4 46Q33.3 40.4 38.5 39.4Q41.1 33.8 47.2 34.4Q53.4 35.1 54.4 40.9Q60.2 41.6 60.8 47.8Q61.2 56.5 54.4 56.5Z"/>' +
      '<path fill="var(--a-w)" d="M32.7 55Q27.2 55 27.2 50.3Q27.2 45.3 32.5 45.1Q33.3 39.8 38.2 38.9Q40.7 33.6 46.4 34.3Q52.2 34.8 53.1 40.3Q58.6 41 59.2 46.8Q59.5 55 53.1 55Z"/>' +
      '<path fill="none" stroke="var(--a-w3)" stroke-width="1.6" opacity="0.9" d="M36 50.3Q38.9 48.3 41.7 49.7M46.3 47.1Q48.8 45 51.9 46"/>',
    'wx-sunglasses':
      '<path fill="none" stroke="var(--a-r2)" stroke-width="3" d="M5 27L2.6 21.4M59 27L61.4 21.4"/>' +
      '<ellipse cx="17.6" cy="33.6" rx="13.4" ry="11.4" fill="var(--a-r2)"/><ellipse cx="17" cy="33" rx="12.8" ry="10.8" fill="var(--a-r)"/>' +
      '<ellipse cx="17.3" cy="33.4" rx="10.4" ry="8.6" fill="var(--a-k)"/>' +
      '<ellipse cx="13" cy="29.6" rx="3.6" ry="1.6" fill="var(--a-w)" opacity="0.5" transform="rotate(-25 13 29.6)"/>' +
      '<circle cx="22" cy="37.6" r="1" fill="var(--a-w)" opacity="0.5"/><ellipse cx="47.6" cy="33.6" rx="13.4" ry="11.4" fill="var(--a-r2)"/>' +
      '<ellipse cx="47" cy="33" rx="12.8" ry="10.8" fill="var(--a-r)"/><ellipse cx="47.3" cy="33.4" rx="10.4" ry="8.6" fill="var(--a-k)"/>' +
      '<ellipse cx="43" cy="29.6" rx="3.6" ry="1.6" fill="var(--a-w)" opacity="0.5" transform="rotate(-25 43 29.6)"/>' +
      '<circle cx="52" cy="37.6" r="1" fill="var(--a-w)" opacity="0.5"/>' +
      '<path fill="none" stroke="var(--a-r)" stroke-width="3.2" d="M28.6 28.6Q32 25.4 35.4 28.6"/>' +
      '<rect x="9" y="23.6" width="8" height="1.8" rx="0.9" fill="var(--a-r1)" opacity="0.8"/>' +
      '<rect x="39" y="23.6" width="8" height="1.8" rx="0.9" fill="var(--a-r1)" opacity="0.8"/>',
    'wx-ice':
      '<ellipse cx="32" cy="57" rx="26" ry="4" fill="var(--a-c1)" opacity="0.6"/><path fill="var(--a-c)" d="M8 24L40 24L40 56L8 56Z"/>' +
      '<path fill="var(--a-c1)" d="M8 24L22 12L54 12L40 24Z"/><path fill="var(--a-c2)" d="M40 24L54 12L54 44L40 56Z"/>' +
      '<path fill="none" stroke="var(--a-c3)" stroke-width="1.4" opacity="0.6" d="M8 24L40 24L54 12M40 24L40 56"/>' +
      '<path fill="var(--a-w)" opacity="0.7" d="M12 50L12 34L16 30L16 46Z"/><path fill="var(--a-w)" opacity="0.6" d="M20 52L20 47L23 44L23 49Z"/>' +
      '<circle cx="30" cy="18" r="1.6" fill="var(--a-w)" opacity="0.9"/><path fill="var(--a-w)" opacity="0.5" d="M45 20L49 16.6L49 22L45 25.4Z"/>' +
      '<path fill="var(--a-c)" d="M46 56Q48 52 50 56Q50 58 48 58Q46 58 46 56Z"/>'}
};
esMoreApply(); // the app loads this part after the data file; the gate decides (52z-esmore.js). In tools/test.js, which reads the parts
// before the data, the units are not there yet and this does nothing
/* ---------- WHY: the Discover "why" lines of Nature Trail (d_nature, Pre-K and K), Science Lab (d_lab, grade 3), Star Observatory
   (d_cosmos, grade 5) and (WHY-3) Discovery Garden (d_garden, grades 1-2; DEEP-15), Canyon Trail (d_canyon, grade 4) and Volcano Ridge
   (d_ridge, grade 6; DISC-46), part teaches (the Discover map loads it). Made from docs/drafts/WHY-NATURE-READ.md, WHY-LAB-READ.md,
   WHY-COSMOS-READ.md (reviewed owner 2026-11-28; the coal line of sci_earth 2 #33 in the words approved 2026-11-28, the axis line of
   sci_earth 3 in those of 2026-11-29), WHY-GARDEN-READ.md, WHY-CANYON-READ.md and WHY-RIDGE-READ.md (reviewed owner 2026-11-29), each line
   and template word for word.
   DWHY(id, item, q) (called by bankBuild, 37-bank.js, for every bank question) sets q.after, the line the round says after the answer
   (50-round.js: after the cheer on a right answer; in place of "The answer is ..." after the second miss), and q.aw, the extra time
   before the next question so the line is heard to its end. Only the choice items of the 33 stops of the six worlds get a line,
   by skill and level, then the exact question text (question#answer where a stop asks one question with several answers: "Which
   one is alive?"); the geo_us 1 rows built from the state tables (d-disc2-soc.js) fill their row type's template from the row's
   question and answer. Nature Trail's "(grade 1+)" rows (RELA-YOUNG) have their line for the 1st graders who meet them. Sort, match,
   order and mark items get none. Before the part loads DWHY is not defined, so the question is the same, without a line. No data row
   changes. tools/test.js "WHY-LAB" checks all of it. */
// skill and level -> one line per item: question | why
const DWHY_T = {
  'sci_life 1': `
Which one is alive?#a tree|A tree is alive. It drinks water, grows taller, and makes new leaves.
Which one is alive?#a puppy|A puppy is alive. It eats, drinks, grows, and runs around.
Which one is alive?#a daisy|A daisy is alive. It drinks water and grows from a tiny seed.
Which one is alive?#a goldfish|A goldfish is alive. It swims, eats fish food, and grows.
Which one is alive?#a butterfly|A butterfly is alive. It flies, sips from flowers, and lays eggs.
Which one is alive?#a worm|A worm is alive. It wiggles, eats bits of dirt and leaves, and grows.
Which one is NOT alive?#a rock|A rock is not alive. It never eats, drinks, or grows.
Which one is NOT alive?#a spoon|A spoon is not alive. It cannot eat, grow, or move by itself.
Which one is NOT alive?#a toy robot|A toy robot is not alive. It never eats, drinks, or grows.
Which one is NOT alive?#a bicycle|A bicycle is not alive. It moves only when someone pedals it.
Which one is NOT alive?#a blanket|A blanket is not alive. It keeps you warm, but it never grows.
Which one is NOT alive?#a snowman|A snowman is not alive. It is made of snow, and it melts.
Which one needs food and water to live?|A hamster is alive, so it needs food and water every day.
Which thing do ALL living things do?|All living things grow and change, like a tiny seed becoming a big plant.
A baby dog is called a ___.|A baby dog is a puppy. Puppies drink milk from their mom.
A baby cat is called a ___.|A baby cat is a kitten. Kittens play, purr, and grow into cats.
A baby cow is called a ___.|A baby cow is a calf. A calf drinks milk from its mother.
A baby sheep is called a ___.|A baby sheep is a lamb. Lambs have soft, curly wool.
A baby horse is called a ___.|A baby horse is a foal. A foal stands on long, wobbly legs.
A baby pig is called a ___.|A baby pig is a piglet. Piglets oink and stay close to their mom.
A baby chicken is called a ___.|A baby chicken is a chick. Chicks are fluffy and say peep, peep.
A baby duck is called a ___.|A baby duck is a duckling. Ducklings swim behind their mother in a line.
A baby frog is called a ___.|A baby frog is a tadpole. It swims in water with its tail.
A baby bear is called a ___.|A baby bear is a cub. Cubs stay close to their mother bear.
A baby lion is called a ___.|A baby lion is a cub. Lion cubs play and wrestle together.
A baby goat is called a ___.|A baby goat is a kid. Kids love to jump and climb.
Which baby animal hatches from an egg?|A chick hatches from an egg. It pecks its way out of the shell.
A puppy grows up to be a ___.|A puppy's mom and dad are dogs. A puppy grows into a dog.
A kitten grows up to be a ___.|A kitten's mom and dad are cats. A kitten grows into a cat.
A tadpole grows up to be a ___.|A tadpole grows legs and loses its tail. Then it is a frog.
Which animal is covered in feathers?|A duck is covered in feathers. They keep it warm and dry in water.
Which animal has fur?|A bear has thick, soft fur that keeps it warm.
Which animal has scales?|A fish has scales. They cover its body like tiny shiny tiles.
Which animal has a hard shell on its back?|A turtle has a hard shell. It pulls its head inside to stay safe.
Which animal has thick wool?|A sheep has thick wool. People make it into warm sweaters and socks.
What covers a bird's body?|Feathers cover a bird's body. They help it stay warm and fly.
What covers a fish's body?|Scales cover a fish's body. They are smooth, slippery, and shiny.
What covers a dog's body?|Fur covers a dog's body. You can pet its soft fur.
A turtle has a hard ___ on its back.|A turtle has a hard shell on its back, like a suit of armor.
Which animal does NOT have fur?|A fish does not have fur. Its body is covered in scales.
Which animal lays eggs?|A hen lays eggs. The eggs we eat for breakfast come from hens.
What do wings and feathers help most birds do?|Wings and feathers help most birds fly up into the sky.
Fur helps keep an animal ___.|Fur keeps an animal warm, like a cozy coat on a cold day.
Where does a fish live?|A fish lives in water. It swims with fins and breathes with gills.
The place where an animal lives is its ___.|An animal's home in nature is its habitat. It has food, water, and shelter.
Which animal lives in the ocean?|A whale lives in the ocean. It swims in the deep, salty sea.
Which animal lives in a pond?|A frog lives in a pond. It swims and hops on lily pads.
Which animal lives in a very cold, icy place?|A polar bear lives on cold ice and snow. Thick fur keeps it warm.
Which animal lives in a hot, dry desert?|A camel lives in the hot, dry desert. It can go days without drinking.
Which animal lives on a farm?|A cow lives on a farm. Farmers give it grass and hay to eat.
Which animal lives in a tree?|A monkey lives in trees. It climbs and swings from branch to branch.
Where do many birds build their nests?|Many birds build nests in trees, high up and safe.
Where does a honeybee live?|A honeybee lives in a hive with lots of other bees.
Where does a rabbit make its home?|A rabbit lives in a burrow, a hole it digs in the ground.
Which animal lives in a forest?|A deer lives in a forest. It eats leaves and hides among the trees.
A polar bear lives in a place that is ___.|A polar bear lives where it is cold and icy, near the North Pole.
A shark lives in the ___.|A shark lives in the ocean. It swims in salty sea water.
A cactus grows in the ___.|A cactus grows in the desert. It can live a long time without rain.
A water lily grows in a ___.|A water lily grows in a pond. It floats on the still water.
Which part of a plant is under the ground?|Roots grow under the ground. They hold the plant in the soil.
Which part of a plant takes in water from the soil?|Roots take in water from the soil, like straws for the plant.
Which part of a plant holds it up tall?|The stem holds a plant up tall and carries water to the leaves.
The colorful part that makes seeds is the ___.|The flower is the colorful part that makes seeds. Bees love to visit it.
Which part of a plant is usually green and flat?|A leaf is usually green and flat. It soaks up sunlight for the plant.
Leaves use sunlight to help a plant make its ___.|Leaves use sunlight, air, and water to make the plant's food.
A new plant can grow from a ___.|A new plant grows from a seed. Plant it, water it, and watch.
What do seeds need to start growing?|Seeds need water and warmth to start growing. Then a tiny root pokes out.
Which part of a plant is a carrot?|A carrot is a root. It grows down under the ground.
Which part of a plant is lettuce?|Each piece of lettuce is a leaf. We eat the green, crunchy leaves.
The pretty rose is the plant's ___.|A rose is a flower. It has soft, colorful petals.
Where do most plants get their water?|Most plants get water from the soil. Their roots drink it up.
Which part of a flower smells sweet and has bright colors?|Petals are the bright, sweet-smelling parts of a flower.
The tall, strong middle part of a tree is its ___.|A tree's trunk is its tall, strong middle. Bark covers the outside.
What do plants need to grow?|Plants need sunlight and water to grow. Without them, they droop.
What do animals need to live?|Animals need food, water, and air to live, just like you.
Which one do all living things need?|All living things need water. Without it, plants droop and animals get thirsty.
A plant on a dark shelf gets weak. What is it missing?|The plant is missing light. Plants need sunlight to grow strong.
A dog is thirsty. What does it need?|A thirsty dog needs water. Fill its bowl so it can drink.
A hungry kitten needs ___.|A hungry kitten needs food to grow big and strong.
A plant that never gets any water will ___.|A plant that never gets water will droop and dry up.
What do we breathe in?|We breathe in air, all day and all night.
A shelter is ___.|A shelter is a safe place to stay, like a house, nest, or den.
Which one does a living thing NOT need to stay alive?|A video game is fun, but nobody needs one to stay alive.
Which body part do you use to see?|You see with your eyes. Close them, and everything goes dark.
Which body part do you use to hear?|You hear with your ears. They catch sounds all around you.
Which body part do you use to smell?|You smell with your nose, like when you sniff cookies baking.
Which body part do you use to taste?|You taste with your tongue. It can tell sweet from sour.
Which part of your body feels if something is soft or rough?|Your skin feels if something is soft or rough when you touch it.
You smell a flower with your ___.|You smell a flower with your nose. Breathe in slowly and sniff.
You taste ice cream with your ___.|You taste ice cream with your tongue when you lick it.
Which sense do you use to read a book?|You read a book with sight. Your eyes see the words and pictures.
Which sense do you use to hear music?|You hear music with your sense of hearing. Your ears do the work.
Which sense tells you that a blanket is soft?|Touch tells you a blanket is soft. You feel it with your skin.
Which sense tells you that a lemon is sour?|Taste tells you a lemon is sour, the moment you bite it.
How many main senses do people have?|People have five main senses: sight, hearing, smell, taste, and touch.`,
  'sci_earth 1': `
What do you wear on a rainy day?|A raincoat keeps you dry on a rainy day. Rain rolls right off.
What falls from clouds on a rainy day?|Rain falls from clouds. Drops of water land on the ground.
Snow is frozen ___.|Snow is frozen water. Bring snow inside, and it melts into water.
A kite flies best on a ___ day.|A kite flies best on a windy day. The wind lifts it up high.
What do we use to measure how hot or cold it is?|A thermometer measures how hot or cold it is.
A rainbow can appear when the sun shines after ___.|A rainbow can appear when the sun shines after rain, through the leftover drops.
Which word tells about the weather?|Cloudy tells about the weather. It means clouds fill the sky.
It is hot and bright and the sun is shining. What kind of day is it?|Hot and bright with the sun shining means it is a sunny day.
What kind of day is it when white flakes fall from the sky?|White flakes falling from the sky mean it is a snowy day.
Puddles, gray clouds and umbrellas. What kind of day is it?|Puddles, gray clouds, and umbrellas mean it is a rainy day.
Leaves and flags flutter and kites zoom up high. What kind of day is it?|Fluttering leaves and zooming kites mean it is a windy day.
The sky is gray and full of clouds, but no rain is falling. What kind of day is it?|A gray sky full of clouds, with no rain, is a cloudy day.
What do you wear on a cold, snowy day?|Mittens keep your hands warm on a cold, snowy day.
What can you hold over your head to stay dry in the rain?|An umbrella over your head keeps the rain off you.
Which one is NOT weather?|A tree is not weather. Weather is what the sky and air are doing.
Clouds are made of tiny drops of ___.|Clouds are made of tiny drops of water, too small to see alone.
Which season is usually the coldest?|Winter is usually the coldest season. It can bring ice and snow.
Which season is usually the hottest?|Summer is usually the hottest season, time for shorts and sunscreen.
In which season do flowers start to bloom?|Flowers start to bloom in spring, when the days get warmer.
In which season do many leaves turn red and orange and drop?|In fall, many leaves turn red and orange and drop to the ground.
How many seasons are in a year?|A year has four seasons: spring, summer, fall, and winter.
Which season comes after winter?|Spring comes after winter. The snow melts and flowers start to grow.
Which season comes after spring?|Summer comes after spring. The days get long and hot.
Which season comes after summer?|Fall comes after summer. The air gets cool and leaves drop.
Which season comes after fall?|Winter comes after fall. The days get cold and short.
We build snowmen in the ___.|We build snowmen in winter, when snow covers the ground.
Swimming at the beach is most fun in the ___.|Summer is the hot season, so swimming at the beach is most fun then.
Mittens, hot cocoa and a snowman. Which season is it?|Mittens, hot cocoa, and a snowman all mean it is winter.
When can we see stars in the sky?|We see stars at night, when the sky is dark.
The sun rises in the ___.|The sun rises in the morning, and the sky gets light.
The sun sets in the ___.|The sun sets in the evening, and then it gets dark.
Which part of the day is dark?|Night is the dark part of the day, when we sleep.
During the day, most of our light comes from the ___.|During the day, most of our light comes from the sun.
Which one shines in the night sky?|The moon shines in the night sky while we sleep.
Which animal is usually awake at night?|An owl is usually awake at night. It sleeps during the day.
A shadow is made when something blocks the ___.|A shadow is made when something blocks the light, like your hand.
Day ends and night begins when the sun ___.|Night begins when the sun goes down and the sky gets dark.
What time of day is it when the sun is high in the sky?|At noon, the sun is high in the sky. It is lunchtime.
Which one is NOT in the sky at night?|A rainbow needs sunshine, so you do not see one at night.
The sun is a ___.|The sun is a star. It is the closest star to us.
Which one gives us heat and light?|The sun gives us heat and light. Feel it warm your face.
The moon shines because light from the ___ bounces off it.|The moon makes no light. Light from the sun bounces off it.
What shape does a full moon look like?|A full moon looks like a big, round circle.
Which one twinkles in the night sky?|Stars twinkle in the night sky, like tiny blinking lights.
How does the sun make us feel on a bright summer day?|The sun makes us feel warm on a bright summer day.
The sun looks small because it is very ___ away.|The sun is huge, but it is very far away, so it looks small.
The star closest to Earth is the ___.|The sun is the star closest to Earth, so it looks big and bright.
The sun gives our world ___.|The sun gives our world light and heat, every single day.
What is the moon mostly made of?|The moon is mostly rock. Its ground is gray, bumpy, and dusty.
Most of Earth's surface is covered by ___.|Water covers most of the Earth. Look at a globe: it is mostly blue.
A very big body of salty water is called ___.|An ocean is a very big body of salty water.
Water that flows along in a long line is a ___.|A river is water that flows along in a long line.
Land with water all around it is called ___.|An island is land with water all around it.
A big body of water with land all around it is a ___.|A lake is a big body of water with land all around it.
A very tall, rocky piece of land is a ___.|A mountain is very tall, rocky land. It takes a long time to climb.
The low land between mountains is a ___.|A valley is the low land between mountains.
A small, round bump of land is a ___.|A hill is a small, round bump of land. You can roll down one.
Sand along the edge of the ocean is a ___.|A beach is the sand along the edge of the ocean.
A very dry place with lots of sand is a ___.|A desert is a very dry place with lots of sand and little rain.
Ocean water tastes ___.|Ocean water tastes salty, because it has lots of salt in it.
Which one is NOT a body of water?|A hill is land, not water. You can walk up a hill.
Which one is land, not water?|A mountain is land, not water. You can climb up a mountain.`,
  'sci_phys 1': `
Kicking a ball is a ___.|Kicking a ball is a push. Your foot sends it away from you.
Pulling a wagon by its handle is a ___.|Pulling a wagon is a pull. You tug the handle toward you.
Pushing a friend on a swing is a ___.|Pushing a swing is a push. Your hands send it away from you.
Opening a drawer by its knob is a ___.|Opening a drawer is a pull. You tug the knob toward you.
Closing a door by pressing on it is a ___.|Closing a door by pressing on it is a push, away from you.
Which one is a pull?|Tugging a rope is a pull. You bring the rope toward you.
Which one is a push?|Pushing a stroller is a push. Your hands move it away from you.
A push or a pull can make an object ___.|A push or a pull can make an object move, like a kicked ball.
What do we call a push or a pull?|A push or a pull is called a force.
Which push will send a ball the farthest?|A big push sends a ball the farthest. Push hard, and it zooms.
A ball rolls on the grass and nobody pushes it again. What happens?|A rolling ball slows down and stops. The grass rubs against it.
You let go of a ball. Which way does it fall?|A ball you let go of falls down to the ground.
Which one is soft?|A pillow is soft. It squishes when you squeeze it.
Which one is hard?|A rock is hard. Squeeze it, and it does not squish.
Which one is rough?|Sandpaper is rough. It feels scratchy and bumpy under your fingers.
Which one is smooth?|A glass marble is smooth. Your finger slides right over it.
Which one is shiny?|A mirror is shiny. Light bounces off it, and you see yourself.
Which one is bendy?|A rubber band is bendy. It stretches and bends, then snaps back.
Which one can you see through?|You can see through a window. Its clear glass lets light in.
A log from a tree is made of ___.|A log is made of wood. Wood comes from trees.
A window is made of ___.|A window is made of glass, so you can see through it.
A woolly sweater is made from the ___ of a sheep.|A woolly sweater is made from a sheep's wool.
Which one would float on water?|A rubber duck floats on water. It is light and full of air.
Which one would sink in water?|A rock sinks in water. It is heavy for its size.
Which one soaks up water best?|A sponge soaks up water best. Its tiny holes fill with water.
What could keep you dry in the rain?|A raincoat keeps you dry. Rain slides right off it.
Which one can you bend easily?|Paper bends easily. You can fold it in half.
How do you make sound with a drum?|You hit a drum to make a sound. Tap it and hear it boom.
When you pluck a guitar string you can see it ___.|A plucked guitar string shakes back and forth. That shaking makes the sound.
Which one is the loudest?|A fire truck siren is the loudest. It is loud so everyone hears it.
Which one is the quietest?|A whisper is the quietest. It is soft and hushed.
Which one makes its own light?#a flashlight|A flashlight makes its own light. Click it on, and it shines.
Which one makes its own light?#the sun|The sun makes its own light. It is a giant, glowing star.
What do you see when something blocks the light?|When something blocks the light, you see a shadow.
A mirror ___ light so you can see yourself.|A mirror bounces light back, so you can see yourself.
Which one can you hear but NOT hold in your hand?|You can hear a song, but you cannot hold it in your hand.
If you hit a bell harder, the sound gets ___.|Hit a bell harder, and the sound gets louder.
In a dark room, what helps you see?|A flashlight helps you see in a dark room. It lights the way.
Which one makes a sound when you shake it?|A rattle makes a sound when you shake it, from the bits inside.
Which one is a liquid?#water|Water is a liquid. You can pour it, and it splashes.
Which one is a solid?#a ball|A ball is a solid. It keeps its shape, even when you hold it.
Which one keeps its shape on a table?|A block is a solid, so it keeps its shape on a table.
Which one spreads out into a puddle if you spill it?|Juice is a liquid. Spill it, and it spreads into a puddle.
Which one can be poured into a cup?|Milk is a liquid, so you can pour it into a cup.
Ice is water that is ___.|Ice is frozen water. Water turns to ice when it gets very cold.
When ice gets warm it ___.|When ice gets warm, it melts back into water.
Water put in the freezer becomes ___.|Water in the freezer becomes ice. It gets cold and hard.
Which one is a solid?#ice|Ice is a solid. It keeps its shape until it melts.
Which one is a liquid?#honey|Honey is a liquid. It pours slowly, but it still pours.
Which one is NOT a liquid?|A crayon is not a liquid. It is a solid that keeps its shape.
A liquid takes the shape of the ___ it is poured into.|A liquid takes the shape of its container, like juice in a cup.`,
  'geo_world 1': `
On a compass, the letter N stands for ___.|On a compass, the letter N stands for north.
On most maps, north is at the ___ of the map.|On most maps, north is at the top.
On most maps, south is at the ___ of the map.|On most maps, south is at the bottom, across from north.
On most maps, east is on the ___ side of the map.|On most maps, east is on the right side.
On most maps, west is on the ___ side of the map.|On most maps, west is on the left side.
The Sun comes up in the east and goes down in the ___.|The Sun comes up in the east and goes down in the west.
The opposite of north is ___.|South is the opposite of north. They point opposite ways.
The opposite of east is ___.|West is the opposite of east. They point opposite ways.
If you face north, east is on your ___.|When you face north, east is on your right side.
If you face north, west is on your ___.|When you face north, west is on your left side.
A map is a drawing of a place as seen from ___.|A map shows a place from above, like a bird flying over it.
The tool that shows which way is north is a ___.|A compass shows which way is north. Its needle points north.
A small picture on a map, such as a tree or a house, is a ___.|A small picture on a map, like a tree, is a symbol.
A map key tells you what the ___ on the map mean.|A map key tells what the symbols on the map mean.
Which one is a direction word?|South is a direction word, like north, east, and west.
A map of your classroom shows ___.|A classroom map shows where things are, like desks and the door.
Which one is a compass direction?|West is a compass direction, like north, east, and south.
If you walk toward the place where the Sun sets, you are walking ___.|The Sun sets in the west, so walking toward it is walking west.
On a map, the top is north. Which way is the bottom of the map?|If the top is north, the bottom of the map is south.
A very tall landform with a peak is a ___.|A mountain is a very tall landform with a pointy peak on top.
A low area of land between mountains or hills is a ___.|A valley is low land between mountains or hills.
Land that has water all around it is called ___.|An island is land with water all around it.
A big flat area of land is a ___.|A plain is a big, flat area of land, flat like a table.
A hill is ___ than a mountain.|A hill is smaller than a mountain. A mountain is much taller.
A large area of very dry land with little rain is a ___.|A desert is very dry land that gets little rain.
A body of water with land all around it is a ___.|A lake is a body of water with land all around it.
A stream of water that flows across the land to the sea is a ___.|A river is water that flows across the land to the sea.
A mountain that can erupt with hot melted rock is a ___.|A volcano is a mountain that can erupt with hot, melted rock.
Land with water on three sides is a ___.|A peninsula is land with water on three sides. One side touches more land.
A deep, narrow valley with steep sides, often cut by a river, is a ___.|A canyon is a deep valley with steep sides, often cut by a river.
The sandy or rocky land beside the sea is a ___.|A beach is the sandy or rocky land beside the sea.
Which one is NOT a landform?|A cloud is not a landform. It floats in the sky, not on land.
Which one is a body of water?|An ocean is a body of water, a huge, salty sea.
A flat-topped area of high land is a ___.|A plateau is high land with a flat top, like a table.
A river that drops over a high cliff makes a ___.|A river dropping over a high cliff makes a waterfall.
A part of the ocean that cuts into the land is a ___.|A bay is a part of the ocean that cuts into the land.
Which landform is usually the highest?|A mountain is usually the highest landform, with a peak way up high.
How many continents are there?|There are seven continents. You can count them on seven fingers.
Which continent is the biggest?|Asia is the biggest continent. It has the most land.
Which continent is the coldest and covered in ice?|Antarctica is the coldest continent. Thick ice covers almost all of it.
People in most of the United States live on the continent of ___.|The United States is on the continent of North America.
Which continent has the Amazon rain forest?|The Amazon rain forest is in South America. It is hot, wet, and green.
Which continent is mostly one country?|Almost all of the continent of Australia is one country, also called Australia.
Which continent has the Sahara Desert?|The Sahara Desert is in Africa. It is huge, hot, and sandy.
Giraffes live in the wild on the continent of ___.|Giraffes live in the wild in Africa, eating leaves from tall trees.
The South Pole is on the continent of ___.|The South Pole is in Antarctica, the icy land at the bottom of Earth.
China is on the continent of ___.|China is on the continent of Asia.
Mexico is on the continent of ___.|Mexico is in North America, just south of the United States.
Brazil is on the continent of ___.|Brazil is in South America. The Amazon rain forest is there.
France is on the continent of ___.|France is on the continent of Europe.
A continent is a very large piece of ___.|A continent is a very large piece of land. Earth has seven.
Africa, Antarctica, Asia, Australia, Europe, North America and ___ are the seven continents.|The seventh continent is South America. It is south of North America.
Which one of these is a continent?|Europe is a continent, a big piece of land with many countries.
Which continent has the most people?|Asia has the most people of any continent.
Which is the biggest ocean?|The Pacific Ocean is the biggest ocean on Earth.
Which is the smallest ocean?|The Arctic Ocean is the smallest ocean. It is cold and icy.
Which ocean is between North America and Europe?|The Atlantic Ocean lies between North America and Europe.
Which ocean touches the west coast of the United States?|The Pacific Ocean touches the west coast of the United States.
Which ocean touches the east coast of the United States?|The Atlantic Ocean touches the east coast of the United States.
Most of Earth's surface is covered by ___.|Water covers most of Earth's surface. A globe looks mostly blue.
Which one is an ocean?|The Atlantic is an ocean, a huge body of salty water.
Ocean water tastes ___.|Ocean water tastes salty. It has lots of salt in it.
Which ocean is at the very top of the world, around the North Pole?|The Arctic Ocean is at the top of the world, around the North Pole.
Which ocean flows all the way around Antarctica?|The Southern Ocean flows all the way around Antarctica.
Earth's five oceans are the Pacific, Atlantic, Indian, Arctic and ___.|The fifth ocean is the Southern Ocean. It circles Antarctica.`,
  'civ 1': `
Who helps put out fires?|A firefighter puts out fires with water from a big hose.
Who helps keep us safe in our town?|A police officer helps keep everyone in our town safe.
Who helps sick people feel better?|A doctor helps sick people feel better and stay healthy.
Who brings letters and packages to our homes?|A mail carrier brings letters and packages to our homes.
Who teaches students at school?|A teacher teaches students at school, like reading and counting.
Who takes care of your teeth?|A dentist takes care of your teeth and helps keep them clean.
Who grows food for us on a farm?|A farmer grows food for us, like corn, apples, and carrots.
Who drives the big yellow bus to school?|A bus driver drives the big yellow bus to school and home.
Who helps you find and borrow books?|A librarian helps you find books and borrow them from the library.
Who takes care of sick pets and farm animals?|A veterinarian, or vet, takes care of sick pets and farm animals.
Who builds houses and buildings?|A builder builds houses and buildings with wood, bricks, and tools.
Who collects the trash and recycling?|A sanitation worker collects the trash and recycling from our homes.
Community helpers are people who ___.|Community helpers do jobs that help others, like teaching or putting out fires.
Who makes bread and cakes in a bakery?|A baker makes bread and cakes in a bakery.
Why do we have rules at school?|School rules keep everyone safe and fair, so we can all learn.
What should you do before you cross a street?|Before you cross a street, stop and look both ways for cars.
At a red light, cars must ___.|At a red light, cars must stop and wait.
A rule made for everyone in a town, state or country is called a ___.|A rule for everyone in a town, state, or country is a law.
Who must follow the law?|Everyone must follow the law, kids and grown-ups too.
A good rule for the playground is to ___.|Taking turns is a good playground rule. Everyone gets to play.
If someone breaks a rule, there is a ___.|Breaking a rule brings a consequence, like losing a turn.
Wearing a seat belt is a rule that keeps you ___.|A seat belt keeps you safe in the car.
Raising your hand in class helps everyone ___.|Raising your hand helps everyone get a turn to talk.
Which is a fair way to share a toy?|Taking turns is a fair way to share. Everyone gets a turn.
A good citizen follows the rules and ___.|A good citizen follows the rules and helps others.
Voting is a fair way for a group to ___.|Voting is a fair way for a group to make a choice. Everyone counts.
Walking in the hallway at school helps keep everyone ___.|Walking in the hallway keeps everyone safe from bumps and falls.
The flag of the United States has ___ stripes.|The United States flag has 13 stripes, red and white.
The flag of the United States has ___ stars.|The United States flag has 50 stars, one for each state.
Each star on the United States flag stands for a ___.|Each star on the flag stands for a state. There are 50 stars.
The 13 stripes on the flag stand for the first 13 ___.|The 13 stripes stand for the first 13 colonies, where our country began.
The Statue of Liberty is a symbol of ___.|The Statue of Liberty is a symbol of freedom. Liberty means freedom.
The bald eagle is a symbol of the ___.|The bald eagle is a symbol of the United States.
The colors of the United States flag are red, white and ___.|The flag's colors are red, white, and blue.
The Statue of Liberty holds a ___ in her raised hand.|The Statue of Liberty holds a torch up high in her hand.
A symbol is a picture or thing that stands for an ___.|A symbol stands for an idea, like a heart stands for love.
A red eight-sided sign on a street corner tells drivers to ___.|A red eight-sided sign is a stop sign. It tells drivers to stop.
A national anthem is a ___ about a country.|A national anthem is a song about a country.
Which one is a United States symbol?|The bald eagle is a symbol of the United States, strong and free.
The White House is where the President lives and ___.|The President lives and works in the White House.
Washington, D.C. is the ___ of the United States.|Washington, D.C. is the capital of the United States. Our country's leaders work there.
Which is a need?#food|Food is a need. Everyone must eat to live and grow.
Which is a want?#a new toy|A new toy is a want. It is fun, but not a must-have.
Which is a need?#clean water|Clean water is a need. We must drink it to stay healthy.
Which is a want?#a game|A game is a want. It is fun, but we can live without it.
People need ___ to stay safe from the weather.|People need shelter, like a home, to stay safe from the weather.
Food, water, clothes and a home are all ___.|Food, water, clothes, and a home are needs. We must have them.
Things we would like to have but can live without are ___.|Things we would like but can live without are wants.
A need is something you must have to ___.|A need is something you must have to live and stay healthy.
Which is a need on a freezing day?|A warm coat is a need on a freezing day. It keeps you warm.
Which is a want?#a toy robot|A toy robot is a want. It is fun, but not a must-have.
Saving money means keeping some to use ___.|Saving money means keeping some to use later.
A community is a group of people who ___.|A community is people who live, work, or play in the same place.
Where can you borrow books for free?|You can borrow books for free at a library, then bring them back.
A big place with many people and tall buildings is a ___.|A city is a big place with many people and tall buildings.
A town park is a place for everyone to ___.|A town park is for everyone to share and enjoy.
People in a community can help each other by ___.|People in a community help each other by working together.
A mayor is the leader of a ___.|A mayor is the leader of a town or city.
A principal is the leader of a ___.|A principal is the leader of a school.
Which is a way to be a good neighbor?|Helping with a chore is a way to be a good neighbor.
What do we call the people who live near you?|The people who live near you are your neighbors.
A fire station is where ___ work.|Firefighters work at a fire station, where the fire trucks wait.
A post office is where you can ___.|At a post office, you can mail a letter.
A hospital is a place where ___.|A hospital is where sick people get care from doctors and nurses.
A bus or a train helps people ___.|A bus or a train helps people get from place to place.`,
  'sci_life 2': `
A butterfly hatches from an egg as a ___.|A butterfly's egg hatches into a caterpillar, a hungry crawler that eats leaves and grows before it makes a chrysalis.
The stage of a butterfly's life spent inside a chrysalis is the ___.|Inside the chrysalis, the pupa changes its whole body. It goes in a caterpillar and comes out a butterfly.
A young frog that lives in water and has a tail is a ___.|Frogs start life in water as tadpoles. A tadpole swims with its tail and breathes with gills, like a fish.
A tadpole grows legs and lungs and becomes a ___.|Legs let a frog hop on land, and lungs let it breathe air, so the tadpole becomes a frog.
A hen's egg hatches into a ___.|Birds hatch from eggs, and a baby chicken is called a chick. Calves, cubs and pups grow inside their mothers.
Which is the first stage in the life cycle of most plants?|Most plants begin as a seed. A tiny new plant and its food are packed inside, waiting to grow.
A seed that starts to grow roots and a shoot is said to ___.|To germinate means to start growing. Water and warmth wake up the seed, so it sends out a root and a shoot.
The stages of a living thing's life, from birth to death, make up its ___.|A life cycle is all the stages from birth to death. The stages repeat when the grown-up has young of its own.
Which animal does NOT change its body shape as it grows, but only gets bigger?|A puppy already looks like a small dog and just grows bigger. Frogs, butterflies and beetles change shape completely.
Which of these has a pupa stage?|Beetles, like butterflies, rest as a pupa while their body changes. Humans, dogs and birds just grow bigger.
In a food chain, plants are called ___ because they make their own food.|Plants are producers because they produce, or make, their own food from sunlight, air and water.
An animal that hunts other animals for food is a ___.|A predator hunts other animals for food. Lions, owls and sharks are predators.
An animal that is hunted by another animal is called ___.|Prey is an animal that gets hunted and eaten. A mouse is prey for an owl.
Mushrooms and some bacteria break down dead plants and animals. They are ___.|Decomposers break down dead things into tiny bits. That puts food back into the soil for new plants.
An animal that eats only plants is a ___.|Herbivores eat only plants, like grass and leaves. Cows, rabbits and deer are herbivores.
An animal that eats only other animals is a ___.|Carnivores eat only other animals. Lions, wolves and sharks are carnivores.
An animal that eats both plants and animals is called ___.|Omnivores eat both plants and animals. Bears, raccoons and chickens are omnivores.
An arrow in a food chain shows where the ___ goes.|Each arrow points from the food to the eater. It shows the energy the eater gets for running and growing.
Almost every food chain starts with energy from the ___.|Plants use sunlight to make food, and animals eat the plants. So the energy first came from the Sun.
A snake that eats mice is the ___ of the mice.|The snake hunts and eats the mice, so the snake is the predator and the mice are its prey.
Which food chain is in the right order, from food to eater?|Energy moves from food to eater. The rabbit eats the grass, and then the fox eats the rabbit.
Most of the insects a frog eats disappear from its pond. What happens to the frogs?|With fewer insects, the frogs have less to eat. When food runs low, fewer frogs can live in the pond.
A polar bear's thick fur and layer of fat help it stay warm in the ___.|The Arctic is freezing cold. Thick fur and a layer of fat keep the polar bear's body heat in.
A cactus stores water in its thick stem. This helps it live in the ___.|Deserts get very little rain. A cactus soaks up water when it rains and saves it in its stem.
A giraffe's long neck helps it ___.|A long neck lets a giraffe reach leaves high in trees, where most other animals cannot reach.
A stick insect looks like a twig. This helps it ___.|Looking like a twig is a kind of hiding. Birds and other hungry animals pass right by without seeing it.
A duck's webbed feet help it ___.|Webbed feet work like paddles. The skin between the toes pushes lots of water, so the duck can swim.
A bird's beak is shaped to fit ___.|A beak is a tool for eating. Strong, thick beaks crack seeds, and long, thin beaks sip nectar from flowers.
A body part or habit that helps a living thing survive where it lives is called ___.|An adaptation is a body part or habit that helps a living thing survive, like thick fur in the cold.
Birds that fly far away for the winter to find food and warmth are ___.|Migrating means traveling far when the seasons change. Many birds fly south to find food and warmth in winter.
A bear sleeps through the cold winter in a den. This is called ___.|In hibernation, a bear's body slows way down. It can rest all winter, when food is hard to find.
A camel's wide, flat feet help it walk on ___.|Wide, flat feet spread the camel's weight, so its feet do not sink into soft sand.
Which animal has thick white fur that helps it hide and stay warm in snow?|White fur blends in with the snow, and thick fur keeps out the cold. That suits an Arctic fox.
A thick waxy coat on a leaf helps a plant ___.|The waxy coat works like plastic wrap. It keeps water from drying out of the leaf.
Animals with a backbone are called ___.|Vertebrates have a backbone. The small bones down your back are your backbone, so you are a vertebrate too.
Animals without a backbone are called ___.|Invertebrates have no backbone at all. Insects, worms, spiders and snails are all invertebrates.
Which group of animals feeds its babies milk?|Mammal mothers make milk to feed their babies. That is one big way to tell a mammal.
Which animal is a mammal?|A whale breathes air with lungs and feeds its babies milk, so it is a mammal, not a fish.
Which animal is a reptile?|A lizard has dry, scaly skin and breathes with lungs. That makes it a reptile.
Which animal is an amphibian?|A frog starts life in water and later lives on land too. Animals like that are amphibians.
Which animal is an insect?|An ant has six legs and three body parts, like every insect. Spiders have eight legs.
An insect has how many legs?|All insects have six legs. Count an ant's or a beetle's legs and you will find six.
A spider is not an insect because it has ___ legs.|Insects have six legs, but spiders have eight. So a spider belongs to a different animal group.
Which group of animals has feathers and lays eggs?|Birds are the only animals with feathers, and all birds lay eggs.
Fish breathe underwater using their ___.|Gills take oxygen out of the water. That is how fish breathe without coming up for air.
A bat can fly, but it is a ___ because it has fur and feeds its babies milk.|Flying does not make an animal a bird. Bats have fur and feed milk to their babies, like all mammals.
A dolphin is a ___.|A dolphin breathes air through a blowhole and feeds its babies milk, so it is a mammal.
Water from the soil is taken in by a plant's ___.|Roots grow down into the soil. They drink up water and hold the plant in place.
Which part of a plant holds it up and carries water to the leaves?|The stem is like a straw and a pole. It holds the plant up and carries water to the leaves.
Which part of a plant makes food using sunlight?|Leaves are a plant's food makers. They use sunlight, air and water to make food.
The part of a plant that makes seeds is the ___.|Flowers are where seeds are made. After a flower gets pollen, seeds start to grow inside it.
Bees carry a yellow dust from flower to flower. It is called ___.|Pollen is a yellow dust made by flowers. Bees carry it from flower to flower, which helps seeds form.
Seeds can be spread by wind, by water or by ___.|Animals carry seeds in their fur or eat fruit and drop the seeds far away. That spreads the plants.
A dandelion seed floats away on the wind. This helps the plant ___.|The wind carries the dandelion seed far away. That gives the new plant its own space to grow.
Plants need light, water and air. Which of these does a plant NOT need?|Plants need light, water and air to make their own food. Chocolate is a food for people, not plants.
Fossils are the traces of living things from ___.|Fossils come from living things that died long ago, many thousands of years or more before today.
Where would you most likely find a fossil?|Mud and sand bury a living thing and slowly harden into rock. So fossils are found in rock layers.
Which part of an animal is most likely to become a fossil?|Bones are hard, so they last a very long time. Soft parts like skin and fur rot away first.
Scientists who study fossils are called ___.|Paleontologists are scientists who dig up and study fossils to learn about life long ago.
A fossil footprint can show how an animal ___.|A footprint shows the shape of the feet and how far apart the steps were. That tells how it walked.
Which of these animals is extinct, with none alive today?|Woolly mammoths are extinct. We know about them from bones and fossils, but none are alive today.
Fossils of sea shells are found high on a mountain. The place was once ___.|Sea animals live only in the ocean. Finding their shells on a mountain means the sea once covered that land.
Older fossils are usually found in ___ layers of rock.|New layers pile on top of old ones. So the deeper the rock layer, the older the fossil usually is.`,
  'sci_earth 2': `
Water changing from a liquid into a gas is called ___.|Evaporation is liquid water turning into a gas. Heat from the Sun makes the water rise into the air.
Water vapor cooling into tiny drops of water in clouds is called ___.|When water vapor cools, it turns back into tiny drops. That is condensation, and it is how clouds form.
Rain, snow and hail falling from clouds is called ___.|Precipitation is any water falling from clouds, like rain, snow, sleet or hail.
What gives the water cycle the heat it needs to evaporate water?|The Sun heats the oceans, lakes and puddles. That heat turns the water into vapor and starts the cycle.
Where is most of Earth's water found?|Oceans cover most of Earth. They hold almost all of Earth's water, far more than rivers, lakes and clouds.
Water that runs downhill over the ground to rivers and seas is called ___.|Runoff is rain that runs off the ground instead of soaking in. Gravity pulls it downhill to rivers.
After a sunny morning a puddle is gone because its water ___.|The sun warmed the puddle, and its water evaporated into the air as vapor you cannot see.
Drops appear on the outside of a cold glass. They come from water vapor in the ___.|Air has water vapor in it. The cold glass cools the vapor, and it turns into drops on the glass.
Water in the form of a gas in the air is called water ___.|Water vapor is water as a gas. It floats in the air, and you cannot see it.
Snow forms when water in clouds freezes into ___.|When clouds are below freezing, water turns into tiny ice crystals. They stick together and fall as snowflakes.
A raindrop falls from a cloud because ___ pulls it down.|Gravity pulls everything down toward Earth. When raindrops get heavy enough, gravity pulls them out of the cloud.
Tiny pieces of rock mixed with bits of dead plants and animals make ___.|Soil is broken bits of rock mixed with bits of dead plants and animals. That mix helps plants grow.
Rocks are made of one or more ___.|Minerals are the natural building blocks of rocks. A rock can be made of one mineral or many.
Which of these is the hardest mineral?|Diamond is the hardest natural mineral. It can scratch every other mineral, so it is used on cutting tools.
The dark top layer of soil, full of plant food, is the ___.|Topsoil is the top layer. It is dark because it is full of bits of old plants that feed new plants.
The solid rock far under the soil layers is called ___.|Bedrock is the solid rock under all the soil. The soil layers rest on top of it.
Which kind of soil holds water best?|Clay has the tiniest bits, packed very close together. Water gets stuck between them, so clay holds water well.
Which kind of soil lets water drain through quickly?|Sand grains are big with wide spaces between them. Water slips through those spaces quickly.
A scientist uses a ___ to look closely at a rock.|A hand lens makes small things look bigger. It helps a scientist see the tiny grains in a rock.
Sand, silt and clay are tiny pieces of ___.|Sand, silt and clay are rock broken into tiny pieces. Sand is the biggest and clay is the smallest.
Earthworms help soil by ___.|Earthworm tunnels are like tiny hallways. Air and water flow through them down to plant roots.
Wind, water and ice carrying bits of rock and soil away is called ___.|Erosion is wind, water or ice carrying bits of rock and soil away to a new place.
Moving water or wind drops the pieces it carried in a new place. This is called ___.|Deposition means dropping off. When wind or water slows down, it drops the sand and soil it was carrying.
The Grand Canyon was carved mostly by ___.|The Colorado River cut the Grand Canyon. Over a very long time, its water wore away layer after layer of rock.
Plant roots slow down erosion because they ___.|Roots grip the soil like a net. That keeps rain and wind from washing or blowing it away.
Weathering is when rock is slowly ___.|Weathering breaks rock into smaller pieces. Water, ice, wind and plant roots all slowly crack and wear rock down.
Water freezes in a crack in a rock. As it turns to ice it ___.|Water takes up more space when it freezes. The ice pushes on the crack and makes it wider.
A fast river can carry ___ soil and rock than a slow river.|Faster water pushes harder. That push lets a fast river carry more soil and rock than a slow one.
Which can slow erosion on a hillside?|Grass and tree roots hold the soil in place, so rain cannot wash the hillside away as easily.
A glacier is a slow-moving river of ___.|A glacier is a huge sheet of ice. Snow piles up for years, packs into ice, and slowly slides downhill.
Sand dunes in a desert are shaped by ___.|Wind blows sand grains along the desert and piles them up into hills. Those sand hills are dunes.
Resources that can be used again and again, like sunlight and wind, are ___.|Renewable means it comes back again. The Sun keeps shining and the wind keeps blowing.
Coal, oil and natural gas cannot be made again once they are used up, so they are ___ resources.|Coal, oil and gas took a very, very long time to form underground. Once we burn them, they are gone for good.
Which energy source is renewable?|Wind keeps blowing, so it will not run out. Coal, oil and gas are used up once they are burned.
Which of these is a natural resource?|Water is a natural resource because nature makes it, not people. Cars, phones and bikes are made in factories.
Using less and not wasting a resource is called ___.|Conservation means using less and not wasting, so a resource lasts longer. Turning off the tap saves water.
Trees cut for wood can be replaced by planting new ones, so wood can be a ___ resource.|New trees can be planted to replace the ones we cut. That way wood can keep coming back.
Reduce, reuse and ___ are three ways to help the Earth.|Recycling turns old things, like cans and paper, into new things. That saves resources and makes less trash.
Solar panels change sunlight into ___.|Solar panels catch sunlight and turn it into electricity that can light a house.
Dirty air, water or land is called ___.|Pollution is anything that makes the air, water or land dirty. Trash and smoke are kinds of pollution.
The Moon shines because it ___ light from the Sun.|The Moon makes no light of its own. Sunlight bounces off it, so it reflects light from the Sun.
The changing shape of the Moon that we see in the sky is called the Moon's ___.|The Moon's phases are the shapes we see as more or less of its sunny side faces us.
When we can see the whole round face of the Moon lit up, it is a ___ Moon.|At a full Moon, the whole sunlit half faces Earth, so we see a bright, round circle.
When we cannot see the Moon's lit side at all, it is a ___ Moon.|At a new Moon, the sunlit half faces away from Earth. The dark side faces us, so we see nothing.
About how long does the Moon take to go through all its phases?|The Moon goes around Earth about once a month, and it shows all its phases on each trip.
The Moon travels around the ___.|The Moon orbits Earth. Earth's gravity keeps the Moon traveling around and around us.
A Moon that looks like a thin curved slice is a ___ Moon.|A crescent Moon looks like a thin slice because only a sliver of its sunlit side faces us.
Why does the Moon seem to change shape over a month?|The Sun always lights half the Moon. As the Moon goes around Earth, we see more or less of that half.
After a new Moon, the lit part we see gets bigger each night. This is called ___.|Waxing means growing. After a new Moon, we see a little more of the lit side each night.
Which is true about the Moon?|The Moon has no air to breathe. That is why astronauts there wear space suits.
The same side of the Moon always faces ___.|The Moon spins once each time it goes around Earth. So the same side always faces us.
Which planet is closest to the Sun?|Mercury is the first planet from the Sun. Its path around the Sun is the smallest of all.
Earth is the ___ planet from the Sun.|Going out from the Sun, the planets go Mercury, Venus, then Earth. That makes Earth the third planet.
Which is the biggest planet in our solar system?|Jupiter is the biggest planet. More than a thousand Earths could fit inside it.
Which planet has bright rings you can see with a small telescope?|Saturn's rings are made of ice and rock. They shine in sunlight, so even small telescopes can see them.
Which planet is called the Red Planet?|Mars looks red because its ground is covered in rusty red dust.
The four planets closest to the Sun are made mostly of ___.|Mercury, Venus, Earth and Mars are small, rocky planets. You could stand on their hard ground.
Which of these is a gas giant?|Jupiter is huge and made mostly of gas, so it is called a gas giant. Mars, Venus and Earth are rocky.
Which planet comes right after Earth, going away from the Sun?|The order goes Mercury, Venus, Earth, Mars. So Mars is the next planet out after Earth.
Which planet is the farthest from the Sun?|Neptune is the eighth and last planet. It is so far away that it is dark and icy cold.
Pluto is now called a ___ planet.|Pluto is smaller than our Moon and shares its path with many icy objects, so scientists call it a dwarf planet.
Our Sun is a ___.|The Sun is a star, a giant ball of hot glowing gas. It looks big because it is our closest star.
A planet travels around the Sun in a path called ___.|An orbit is a planet's path around the Sun. The Sun's gravity keeps each planet on its path.
How many planets are in our solar system?|There are eight planets: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.
Which planet is the hottest, with thick clouds that trap heat?|Venus is wrapped in thick, cloudy air that traps the Sun's heat. That makes it hotter than Mercury.`,
  'sci_phys 2': `
The three common states of matter are solid, liquid and ___.|Matter comes in three common states: solid like ice, liquid like water and gas like steam.
Matter that keeps its own shape and size is a ___.|A solid's tiny pieces are packed tight and locked in place, so it keeps its own shape and size.
Matter that takes the shape of its container but keeps its size is a ___.|A liquid's tiny pieces can slide past each other. It pours and takes the container's shape but keeps its size.
Matter that spreads out to fill its whole container is a ___.|A gas's tiny pieces zoom around far apart, so a gas spreads out to fill any container.
When a solid turns into a liquid, it ___.|Heat makes a solid's tiny pieces move faster and break loose. Then the solid melts into a liquid, like ice.
When a liquid turns into a solid, it ___.|Taking heat away slows a liquid's tiny pieces until they lock together. That is freezing, like water into ice.
When a liquid turns into a gas, it ___.|Heat gives a liquid's tiny pieces enough energy to fly off into the air. That is evaporating.
When a gas cools and turns into a liquid, it ___.|When a gas cools, its pieces slow down and come together as drops. That is condensing.
Water freezes at ___.|Water freezes at 0 degrees Celsius, which is 32 degrees Fahrenheit. Below that, puddles turn to ice.
Water boils at ___.|Water boils at 100 degrees Celsius, or 212 degrees Fahrenheit. At that heat, it bubbles and turns into steam.
Anything that has mass and takes up space is called ___.|Matter is anything that has mass and takes up space. Rocks, water and even air are matter.
Which one is NOT matter?|Light has no mass and takes up no space, so it is not matter. Air, water and rocks are matter.
Which of these is a gas?|The air inside a tire is a gas. It spreads out to fill the whole tire.
Mass is the amount of ___ in an object.|Mass is how much matter, or stuff, is in something. A bowling ball has more mass than a balloon.
You can measure mass with a ___.|A balance compares an object with measuring weights until both sides level out. That tells its mass.
You can measure temperature with a ___.|A thermometer shows how hot or cold something is. Thermo means heat, and meter means measure.
A push or a pull is called a ___.|Any push or pull is a force. Forces make things start moving, stop, speed up or turn.
The force that pulls things down toward Earth is ___.|Gravity is the pull that makes things fall. Earth's gravity pulls everything down toward the ground.
The force that slows down things that rub together is ___.|Friction happens when surfaces rub together. It works against motion and slows things down.
Which surface has the most friction?|Rough surfaces rub more, so they have more friction. Sandpaper is very rough, while ice and glass are smooth.
A magnet pulls on objects made of ___.|Magnets pull on iron and things made with iron, like steel. Wood, plastic and glass are not pulled.
Which would a magnet pick up?|Steel is made mostly of iron, so a magnet pulls on a steel paper clip.
Which would a magnet NOT pick up?|Magnets only pull on certain metals, like iron. A plastic button has no iron, so the magnet does not pull it.
Every magnet has two ends called ___.|A magnet's pull is strongest at its two ends, called the north pole and the south pole.
Two north poles of magnets will ___ each other.|Same poles push away from each other. Two north poles always push apart.
The north pole of one magnet and the south pole of another will ___ each other.|Opposite poles pull together. A north pole and a south pole attract each other.
Which force can act without touching an object?|A magnet can pull a paper clip from a short distance away. Kicking, throwing and pulling a rope all need touching.
A ball rolling across grass slows down and stops mostly because of ___.|As the ball rolls, it rubs against the grass. That friction slows it down until it stops.
If the forces on an object are balanced, the object ___.|Balanced forces cancel each other out, like a tie in tug of war. So the motion does not change.
A bigger push makes a ball go ___.|A bigger force makes a bigger change in motion. So a harder push sends the ball faster and farther.
Wheels on a wagon make it easier to move because they ___.|Wheels roll instead of drag. Rolling makes much less friction than sliding, so the wagon moves easily.
A ramp is a kind of simple machine called ___.|A ramp is a flat surface set at a slant. Inclined means slanted, so it is called an inclined plane.
A seesaw is a ___.|A seesaw is a long bar that tips on a turning point in the middle. That makes it a lever.
A knife blade works as a ___.|A knife blade is thin on one edge and thicker at the back. That shape is a wedge, which splits things apart.
A flagpole uses a rope and a wheel called a ___.|A pulley is a wheel with a rope around it. Pulling down on the rope raises the flag up the pole.
A jar lid works like a ___.|A screw is a ramp wrapped around in a spiral. The jar lid's twisting ridges work the same way.
How does a simple machine, like a ramp or a lever, help us?|A simple machine lets you use a smaller push or pull. The load weighs the same, but the job feels easier.
Lever, pulley, wheel and axle, inclined plane, wedge and ___ are the six simple machines.|The six simple machines are the lever, pulley, wheel and axle, inclined plane, wedge and screw.
A doorknob is an example of a ___.|The knob is a big wheel, and the rod inside is the axle. Turning the big knob easily turns the rod.
A crowbar is a ___.|A crowbar is a bar that tips on a turning point. A small push on the long end lifts a heavy load.
A ramp makes it easier to lift a heavy box because you push it over a ___ distance.|Pushing up a long ramp takes less force than lifting straight up. You trade a longer path for an easier push.
The turning point of a lever is called the ___.|The fulcrum is the point a lever turns on, like the middle of a seesaw.
Which one is NOT a simple machine?|A toaster has many parts and runs on electricity. A simple machine has few or no moving parts and no motor.
A bicycle wheel turns on a rod called the ___.|An axle is the rod at the center of a wheel. The wheel spins around it.
Energy of motion is called ___ energy.|Kinetic energy is the energy of anything moving. The faster it moves, the more kinetic energy it has.
A ball held high up has stored energy called ___ energy.|A ball held up high has potential energy. Gravity can pull it down, turning stored energy into motion.
The Sun gives us light and ___.|The Sun gives off light and heat. Its warmth is why a sunny sidewalk feels hot.
A ringing bell gives off ___ energy.|A ringing bell shakes back and forth very fast. Those shakes travel through the air as sound energy.
A cup of hot cocoa warms your hands with ___ energy.|Heat moves from warm things to cooler things. The hot cocoa passes its heat into your cold hands.
A toaster changes electrical energy into ___.|Electricity flows through thin wires in the toaster. The wires get very hot, and that heat toasts the bread.
A light bulb changes electrical energy into light and ___.|Light bulbs make light, but some energy always turns into heat. That is why a bulb feels warm.
Food gives your body ___ energy.|Food stores chemical energy. Your body breaks the food down and uses that energy to move and grow.
Plants use ___ energy to make food.|Plants catch light energy from the Sun with their leaves and use it to make food.
Which one has stored energy?|A stretched rubber band stores energy. Let it go and the stored energy turns into motion.
A wind turbine changes the energy of moving air into ___.|Moving air spins the turbine's blades. A machine inside turns that spinning into electricity.
Which one gives off both light and heat?|Burning wood gives off both light and heat. The Moon only reflects light, and a mirror just bounces it.
Which is an example of kinetic energy?|A running dog is moving, and the energy of motion is kinetic energy. A book on a shelf is not moving.
A battery stores ___ energy.|Chemicals inside a battery store energy. In a circuit, that chemical energy changes into electricity.
A complete path that electricity can flow around is a ___.|A circuit is a complete path, like a circle. Electricity flows from the battery, around the loop and back.
A circuit has to be ___ for a bulb to light.|A closed circuit has no gaps. Electricity can flow all the way around, so the bulb lights.
A switch turns a circuit off by making a ___ in it.|A switch opens a gap in the path. With the loop broken, electricity stops flowing.
Which material lets electricity flow through it?|Copper is a metal, and metals let electricity flow easily. That is why wires are made of copper.
A material that does NOT let electricity flow easily is called ___.|An insulator blocks electricity. Rubber, plastic and wood are insulators.
A material that lets electricity flow easily is a ___.|A conductor lets electricity flow easily, the way metals like copper do.
The plastic around a wire keeps us safe because plastic is a good ___.|Plastic is an insulator, so electricity cannot get through it. The plastic coat keeps the electricity inside the wire.
Which would NOT carry electricity in a circuit?|Rubber is an insulator and blocks electricity. Paper clips, wires and keys are metal, so they carry it.
Which part of a flashlight gives it power?|Batteries store energy that becomes electricity. Without them, the flashlight bulb has no power.
Electricity from a wall outlet can be very ___, so never touch it.|Electricity from a wall outlet is strong enough to badly hurt people, so never poke anything into an outlet.
In a circuit, the wire is like a ___ for the electricity.|Electricity travels along the wire like cars on a road. The wire is its path.
Lightning is a huge spark of ___ electricity.|Lightning is static electricity. Charges build up in storm clouds and then jump in a giant spark.
Rubbing a balloon on your hair can make ___ electricity.|Rubbing moves tiny charges from your hair onto the balloon. That built-up charge is static electricity.
A bulb in a circuit does not light. Which is a good first check?|A bulb only lights if the loop is complete. A loose wire leaves a gap, so check the wires first.`,
  'geo_world 2': `
In the point (4, 2), the first number tells how far to go ___.|In a point, the first number tells how far to go across. You walk along first, then climb up.
In the point (4, 2), the second number tells how far to go ___.|The second number tells how far to go up. Across comes first, then up.
Start at (0, 0). Go 3 across and 2 up. Where are you?|Going 3 across and 2 up lands on (3, 2). Across is always written first, then up.
Start at (0, 0). Go 1 across and 4 up. Where are you?|Going 1 across and 4 up lands on (1, 4). The across number is always written first.
A treasure is at (2, 5). From (0, 0) you go ___.|In (2, 5), the first number, 2, means across, and the second number, 5, means up.
A park is at (3, 4) and a school is at (3, 1). The school is ___ squares south of the park.|Both are 3 across, so only the up number changes. From 4 down to 1 is 3 squares south.
A library is at (1, 2) and a zoo is at (5, 2). The zoo is ___ squares east of the library.|Both are 2 up, so only the across number changes. From 1 to 5 is 4 squares east.
A bank is at (2, 2). Go 3 squares east and 1 square north. Where are you?|East adds to across and north adds to up. 2 plus 3 is 5, and 2 plus 1 is 3.
Which point is farthest to the east: (2, 1), (6, 1), (4, 4) or (1, 6)?|East is to the right, so the biggest across number is farthest east. 6 is the biggest first number.
Which point is farthest north: (1, 2), (4, 6), (5, 3) or (6, 1)?|North is up, so the biggest up number is farthest north. 6 is the biggest second number.
How many squares apart are (1, 1) and (1, 5)?|Both points are 1 across. From 1 up to 5 up is 4 squares.
How many squares apart are (2, 3) and (7, 3)?|Both points are 3 up. From 2 across to 7 across is 5 squares.
Which point is 2 across and 6 up from (0, 0)?|Across comes first and up comes second, so 2 across and 6 up is written (2, 6).
A kite is at (3, 3). Move it 2 squares west. Where is it?|West moves left, so the across number gets smaller. 3 take away 2 is 1, so the kite is at (1, 3).
A boat is at (4, 5). Move it 3 squares south. Where is it?|South moves down, so the up number gets smaller. 5 take away 3 is 2, so the boat is at (4, 2).
A compass rose shows ___.|A compass rose shows north, south, east and west, so you can tell which way to go.
NE on a compass rose stands for ___.|NE is halfway between north and east. The N is for north and the E is for east.
Which direction is between south and west?|Halfway between south and west is southwest. Its name joins the two directions together.
A map scale tells you ___.|A map is much smaller than the real place. The scale tells how much real distance each inch or centimeter stands for.
On a scale where 1 inch equals 10 miles, 3 inches on the map is ___ miles.|Each inch stands for 10 miles. Three inches is 10 plus 10 plus 10, which makes 30 miles.
On a map where 1 centimeter equals 5 kilometers, two towns 4 centimeters apart are ___ kilometers apart.|Each centimeter stands for 5 kilometers. Four centimeters is 4 times 5, which makes 20 kilometers.
On most maps, blue stands for ___.|Most maps color water blue, like a lake or the sea on a sunny day.
A map title tells you ___.|The title is the map's name. It tells you what place or idea the map shows.
A political map shows ___.|Political maps show where countries and states begin and end. Those lines are called borders.
A physical map shows ___.|Physical maps show the land itself, like mountains, valleys, rivers and lakes.
To find how far apart two towns are, use the map ___.|The scale turns map distance into real distance. Measure on the map, then use the scale to find the real miles.
To find out what a map symbol means, check the ___.|The key lists each symbol and what it means, like a tiny tent meaning a campground.
To find which way is north, check the ___.|The compass rose points to north, south, east and west. Its N arrow shows which way is north.
A road map is most useful for ___.|A road map shows highways and streets between towns, so it helps you plan a car trip.
The equator divides Earth into the Northern and ___ Hemispheres.|The equator cuts Earth in half around the middle. The top half is northern and the bottom half is southern.
The imaginary line around the middle of Earth is the ___.|The equator is an imaginary line around Earth's middle, the same distance from the North Pole and the South Pole.
Places near the equator are usually ___.|Near the equator, the Sun shines almost straight down all year, so it is usually hot.
The North Pole is in the ___ Hemisphere.|The North Pole is at the very top of Earth, north of the equator, so it is in the Northern Hemisphere.
The Prime Meridian divides Earth into the Eastern and ___ Hemispheres.|The Prime Meridian runs from pole to pole and splits Earth into an eastern half and a western half.
Most of the United States is in the Northern and ___ Hemispheres.|The United States is north of the equator and west of the Prime Meridian, so it is mostly Northern and Western.
Australia is in the ___ Hemisphere.|Australia lies south of the equator, so it is in the Southern Hemisphere. Its summer comes in December.
Lines of latitude run ___ around Earth.|Latitude lines are rings that circle the globe going east and west, side by side like ladder rungs.
Lines of longitude run from ___.|Longitude lines run from the North Pole to the South Pole, like the slices of an orange.
Latitude tells how far a place is north or south of the ___.|Latitude measures how far north or south a place is, starting from the equator at zero.
Longitude tells how far a place is east or west of the ___.|Longitude measures how far east or west a place is, starting from the Prime Meridian at zero.
The farthest north place on Earth is the ___.|The North Pole is as far north as you can go. Every direction from there is south.
A globe is a ___ model of Earth.|Earth is shaped like a ball, so a round globe shows its true shape best.
Places far from the equator, near the poles, are usually ___.|Near the poles, sunlight comes in at a low slant and spreads out, so those places stay cold.
The usual weather of a place over many years is its ___.|Climate is the weather pattern a place keeps over many years. One rainy day is weather, not climate.
Weather is what the sky is doing today. Climate is ___.|Weather can change in an hour. Climate is the usual weather a place has year after year.
A tropical climate near the equator is ___ all year.|Near the equator, the Sun shines strongly all year, so tropical places stay warm in every season.
A desert climate is ___.|A desert climate gets very little rain or snow all year, so the land stays dry.
A polar climate is ___.|Polar places are near the poles, where the Sun's light is weak and slanted. So they stay very cold.
A tropical rain forest gets ___ rain.|Rain forests are warm, wet places. Rain falls there most days, which helps the thick forest grow.
Which place has a polar climate?|Antarctica surrounds the South Pole. It is covered in ice, so it has a polar climate.
Which place usually has a desert climate?|The Sahara gets very little rain all year, so it has a desert climate.
It is colder near the poles because the Sun's light hits Earth there ___.|Near the poles, sunlight hits at a slant and spreads over more ground, so each spot gets less warmth.
The top of a high mountain is colder because the air there is ___.|High up, the air is thinner and holds less heat. That is why mountaintops can have snow even in summer.
A place near the ocean usually has ___ temperatures than a place far inland.|Oceans warm up and cool down slowly. That keeps nearby places from getting very hot or very cold.
The three main climate zones are tropical, temperate and ___.|Going from the equator to the poles, the zones are tropical, then temperate, then polar.
A temperate climate has ___.|Temperate places sit between the hot tropics and the cold poles, so they get summer, fall, winter and spring.
Most of the United States has a ___ climate.|Most of the United States is between the tropics and the poles, so it has four seasons and a temperate climate.
Mount Everest is the tallest mountain on Earth above sea level. It is in the ___ Mountains.|Mount Everest is in the Himalaya, a giant mountain range in Asia with many of the world's tallest peaks.
The Himalayas are in ___.|The Himalayas run across southern Asia, through countries like Nepal, India and China.
The Andes Mountains run along the west side of ___.|The Andes are the longest mountain range on land. They run all along South America's west coast.
The Alps are a mountain range in ___.|The Alps are in Europe, crossing countries like France, Switzerland, Italy and Austria.
The Nile River flows through ___.|The Nile flows north through Africa into the Mediterranean Sea. It is one of the longest rivers on Earth.
The Amazon River is in ___.|The Amazon River flows across South America, through the giant Amazon rain forest, to the Atlantic Ocean.
The Sahara, the largest hot desert, is in ___.|The Sahara covers much of northern Africa. It is the biggest hot desert on Earth.
The Rocky Mountains are in ___.|The Rocky Mountains run through the western United States and Canada, which are in North America.
The Ganges River flows through ___.|The Ganges begins high in the Himalaya mountains and flows across northern India toward the sea.
The Danube River flows through ___.|The Danube flows across Europe, through many countries, before it reaches the Black Sea.
Mount Kilimanjaro is the tallest mountain in ___.|Mount Kilimanjaro is in Tanzania, in eastern Africa. It is the tallest mountain on the whole continent.
The Great Barrier Reef is off the coast of ___.|The Great Barrier Reef lies off Australia's northeast coast. It is the largest coral reef system on Earth.
Mount Fuji, a famous volcano, is in ___.|Mount Fuji is the tallest mountain in Japan, an island country in Asia. It is a quiet volcano.
The Yangtze River flows through ___.|The Yangtze is the longest river in Asia, and it flows across China from west to east.
The biggest island in the world that is not a continent is ___.|Australia is counted as a continent, so the next biggest, Greenland, is the largest island.
The deepest spot in the ocean is in the Mariana ___.|A trench is a long, deep crack in the ocean floor. The Mariana Trench in the Pacific is the deepest.`,
  'geo_us 1': `
The capital of the United States is ___.|Washington, D.C. is our nation's capital. Congress, the President and the Supreme Court all work there.
How many states are in the United States?|The United States has 50 states, and each one has its own star on the flag.`,
  'sci_life 3': `
All living things are made of tiny building blocks called ___.|Skin, leaves and wood are all made of cells, tiny living building blocks you can see with a microscope.
Which cell part controls what the cell does?|The nucleus is the cell's control center. It holds the instructions that tell the cell what to do.
Which part is found in plant cells but NOT in animal cells?|Plant cells have a stiff cell wall outside the membrane that helps plants stand up. Animal cells have no cell wall.
Which part of a plant cell makes food using sunlight?|Chloroplasts hold green chlorophyll, which traps sunlight so the plant cell can make sugar for food.
The cell membrane ___.|The cell membrane is a thin layer around the cell. It controls what goes in and out, like a gate.
Which tool do scientists use to see cells?|Cells are far too small to see with our eyes alone, so scientists use a microscope to make them look bigger.
The jelly-like liquid that fills a cell is the ___.|Cytoplasm is the jelly-like liquid that fills the cell. The other cell parts sit in it.
Which living thing is made of just one cell?|An amoeba is made of just one cell, yet that single cell can move, eat and divide.
Many similar cells that work together form a ___.|Similar cells working together form a tissue, like muscle tissue made of many muscle cells.
Tissues that work together form an ___.|Different tissues working together form an organ, such as the heart, the stomach or the lungs.
The heart is an example of an ___.|The heart is an organ. It is made of several kinds of tissue working together to pump blood.
Where do new cells come from?|New cells come from other cells dividing. One cell splits in two, which is how bodies grow and heal.
Which part of a cell holds its instructions, called DNA?|The nucleus holds the cell's DNA, the instructions for how the cell grows and works.
All the living and non-living things in one place make up an ___.|An ecosystem is all the living and non-living things in one place, like a pond's fish, plants, water and rocks.
All the deer living in one forest are a ___.|All the deer in one forest are one kind of animal living in one place, so together they are a population.
All the different populations living in one area form a ___.|All the populations living in one area, like the plants, birds and insects of a meadow, form a community.
Parts of an ecosystem that are not alive, like water and sunlight, are ___ factors.|Biotic means living, so abiotic means not living. Water, sunlight, air and rocks are abiotic factors.
Which of these is a living, or biotic, part of an ecosystem?|A mushroom is a fungus, a living thing that grows and feeds, so it is a biotic part of an ecosystem.
Many connected food chains in one ecosystem make a food ___.|Most animals eat more than one thing, so food chains cross and connect. Together they make a food web.
Most of the frogs in a pond die. Over time the number of insects the frogs ate will ___.|With fewer frogs eating them, more insects survive and have young, so the number of insects goes up.
Two animals trying to eat the same food are in ___.|When two animals try to eat the same food, they are in competition, because there is not enough for both.
A clownfish and a sea anemone protect and feed each other. This kind of partnership is ___.|In mutualism, both partners help each other. The anemone shelters the clownfish, and the clownfish cleans and feeds the anemone.
Which ecosystem is hot and dry and gets very little rain?|A desert is the ecosystem that gets very little rain. Many deserts are also very hot in the daytime.
A very cold ecosystem with no trees and frozen ground is the ___.|The tundra is so cold that the ground below stays frozen all year, so trees cannot grow there.
Which is a way that people can harm an ecosystem?|Pollution puts harmful trash, smoke or chemicals into the air, water or soil, which harms the living things there.
Energy in nearly every ecosystem first comes from the ___.|Plants use the Sun's light to make food, and animals eat plants or plant eaters. So energy first comes from the Sun.
A vulture is a scavenger. It eats ___.|A vulture is a scavenger, so it eats dead animals it finds. That helps clean up the ecosystem.
An invasive species can harm an ecosystem because it ___.|An invasive species comes from somewhere else. It competes with native species for food and space and can crowd them out.
Plants make their own food through a process called ___.|Plants make their own food through photosynthesis. "Photo" means light, because the plant uses sunlight to make it.
In photosynthesis, plants use sunlight, water and ___.|In photosynthesis, plants use sunlight, water and carbon dioxide, a gas they take in from the air through their leaves.
During photosynthesis, plants give off ___.|During photosynthesis, plants give off oxygen, the gas that people and animals need to breathe.
The food a plant makes in its leaves is a kind of ___.|The food a plant makes in its leaves is a sugar called glucose. The plant uses it for energy and growth.
The green material in leaves that traps sunlight is ___.|Chlorophyll is the green material in leaves. It traps sunlight, and it is what makes leaves look green.
Leaves take in air through tiny openings called ___.|Stomata are tiny openings, mostly under the leaf. They let carbon dioxide in and let oxygen and water vapor out.
Which part of the plant takes in the water used for photosynthesis?|The roots take in water from the soil. Then tubes in the stem carry it up to the leaves.
A plant kept in the dark for weeks would ___.|Without light, a plant cannot make food or keep its green chlorophyll, so it becomes weak and pale.
Which of these can make food by photosynthesis?|A tree has green leaves full of chlorophyll, so it can make food by photosynthesis. Mushrooms and animals cannot.
Photosynthesis changes light energy into ___ energy stored in food.|Photosynthesis changes light energy into chemical energy, stored in the sugar the plant makes.
Animals depend on photosynthesis because it gives them food and ___.|Photosynthesis makes the food at the start of food chains, and it gives off oxygen, which animals need to breathe.
Which system carries blood around the body?|The circulatory system is the heart, blood and blood vessels. The heart pumps blood through them around the body.
Which system breaks down the food you eat?|The digestive system, from mouth to stomach to intestines, breaks food down into nutrients the body can use.
The brain, spinal cord and nerves make up the ___ system.|The brain, spinal cord and nerves make up the nervous system. They send messages all through the body.
Your bones make up the ___ system.|Your bones make up the skeletal system. It holds you up, protects your organs and works with muscles to move you.
Which organs bring oxygen into the body?|The lungs bring air into the body. Oxygen passes from them into the blood.
The job of the heart is to ___.|The heart is a strong muscle whose job is to pump blood. Each beat pushes blood around the body.
Muscles that pull on bones help the body ___.|Muscles pull on bones, and bones bend at joints, so muscles help the body move.
Most nutrients from food pass into the blood in the ___.|Most nutrients pass into the blood in the small intestine, a long coiled tube with a huge inner surface.
The kidneys ___.|The kidneys filter waste out of the blood. The waste leaves the body in urine.
The skin is the ___ organ of the body.|The skin is the largest organ of the body. It covers you all over and protects everything inside.
Which tubes carry blood away from the heart?|Arteries carry blood away from the heart, and veins bring it back. Arteries and away both start with A.
The ribs protect the ___.|The ribs form a bony cage around the chest, so they protect the heart and lungs.
Tiny air sacs in the lungs let oxygen pass into the ___.|Tiny air sacs in the lungs have very thin walls, so oxygen passes through them into the blood.
A trait you get from your parents is called ___.|A trait you get from your parents is inherited. It is passed down in the genes they gave you.
Which trait is inherited?|Eye color is inherited. It comes from genes passed down from your parents, not from practice.
Which is a learned behavior?|Riding a bike is a learned behavior. Nobody is born knowing how; you learn it by practicing.
The instructions for traits are carried in ___.|Genes carry the instructions for traits. They are made of DNA and passed from parents to young.
A baby gets genes from ___ of its parents.|A baby gets genes from both of its parents, about half from each.
Can a scar from a cut be passed on to a child?|No. A scar comes from an injury, not from genes, so it cannot be passed on to a child.
Identical twins have almost exactly the same ___.|Identical twins start as one cell that splits into two babies, so they have almost exactly the same genes.
Which of these did a lion cub get from its parents?|Fur color comes from genes, so the cub got its golden fur from its parents. Scars and tricks are not inherited.
Members of one kind of animal are not all exactly alike. This is called ___.|Members of one kind of animal are not all exactly alike. Those differences, like size or color, are called variation.`,
  'sci_earth 3': `
Earth's outer shell is broken into huge slabs called ___ plates.|Earth's outer shell is broken into huge slabs called tectonic plates. They fit together like giant puzzle pieces.
Earth's plates move slowly, a few ___ each year.|Plates move a few centimeters each year, about as fast as your fingernails grow.
Earthquakes happen most often where plates ___.|Earthquakes happen most where plates meet and rub or push. Rock gets stuck, then suddenly slips and shakes the ground.
Mountains can form where two plates push together. This is a ___ boundary.|Converge means come together. At a convergent boundary, plates push together, and the crumpled crust can rise into mountains.
Where plates pull apart, the boundary is called ___.|Diverge means move apart. Where plates pull apart, the boundary is divergent, and melted rock rises to fill the gap.
The San Andreas Fault in California is where two plates ___.|At the San Andreas Fault, two plates slide past each other sideways. That is called a transform boundary.
Most volcanoes form near plate ___.|Most volcanoes form near plate boundaries, where cracks in the crust let melted rock rise to the surface.
The Ring of Fire, with many volcanoes and earthquakes, circles the ___ Ocean.|The Ring of Fire circles the Pacific Ocean, where many plate edges meet, so volcanoes and earthquakes are common there.
Earth's layers from outside to inside are crust, mantle, outer core and ___.|From outside to inside, Earth's layers are crust, mantle, outer core and inner core, a solid metal ball at the center.
Which layer of Earth is the thinnest?|The crust is the thinnest layer. Compared to the whole Earth, it is as thin as an apple's skin.
Which layer of Earth is the thickest?|The mantle is the thickest layer, almost 2,900 kilometers deep. It holds most of Earth's rock.
The outer core is made of hot, liquid ___.|The outer core is hot liquid metal, mostly iron and nickel. Its flowing helps make Earth's magnetic field.
Scientists use a ___ to record earthquakes.|"Seismo" means shaking. A seismograph records earthquake waves as wiggly lines that show how strong the shaking was.
The spot on the ground right above where an earthquake starts is the ___.|An earthquake starts underground. The epicenter is the spot on the ground right above where it starts.
Long ago the continents were joined in one huge landmass called ___.|Long ago the continents were joined in one landmass called Pangaea. The moving plates slowly split it apart.
Melted rock that flows out of a volcano onto the ground is called ___.|Melted rock is called lava once it flows out of a volcano onto the ground. Underground, it is called magma.
Rock that forms when melted rock cools and hardens is ___.|Igneous rock forms when melted rock cools and hardens. "Igneous" comes from a Latin word for fire.
Rock that forms when layers of sediment are pressed together is ___.|Sedimentary rock forms when layers of sand, mud and bits of shell are pressed and cemented together over a long time.
Rock that is changed by heat and pressure is ___.|Metamorphic rock is rock changed by heat and pressure. "Metamorphic" means changed in form.
Granite is an ___ rock.|Granite forms when magma cools slowly deep underground, so it is an igneous rock with large, easy-to-see crystals.
Limestone is a ___ rock.|Limestone is a sedimentary rock. It often forms from shells and skeletons of sea creatures pressed together in layers.
Marble forms from limestone that is squeezed and heated deep down, so it is ___.|Marble is limestone changed by heat and pressure deep underground, so it is a metamorphic rock.
Which kind of rock most often holds fossils?|Sedimentary rock forms in layers of mud and sand that gently bury plants and animals, so it most often holds fossils.
Melted rock that is still underground is called ___.|Melted rock that is still underground is magma. When it reaches the surface, it is called lava.
Layers of sediment get squeezed together by the weight above them. This is called ___.|The weight of upper layers squeezes the lower ones tighter. This squeezing is called compaction.
Any rock can slowly become any other kind of rock. This is the rock ___.|Rocks keep changing from one kind to another, over and over, like a loop. That is the rock cycle.
Which process breaks rock down into sediment?|Weathering breaks rock down into sediment. Rain, ice, wind and plant roots slowly crack and wear rock into small pieces.
Sand and mud carried by a river and dropped at its mouth are called ___.|Sand and mud carried by a river are sediment. The river slows at its mouth and drops them there.
Melted rock that cools slowly deep underground forms ___ crystals.|Melted rock that cools slowly gives crystals a long time to grow, so it forms large crystals.
Rock layers in a canyon wall were laid down one on top of another from mud and sand. They are ___ rock.|Rock laid down in layers from mud and sand is sedimentary rock. That is why canyon walls look striped.
The layer of air nearest the ground is the ___.|The troposphere is the layer of air nearest the ground. We live in it, and most clouds float there.
Almost all weather happens in the ___.|Almost all weather happens in the troposphere, because that layer holds nearly all the air's water vapor.
The ozone layer is found in the ___.|The ozone layer is in the stratosphere, the layer just above the troposphere where weather happens.
The ozone layer protects us from the Sun's harmful ___ rays.|The ozone layer absorbs much of the Sun's ultraviolet rays, the same rays that cause sunburn.
Most of the air around us is ___.|Most of the air, about 78 percent, is nitrogen. Oxygen is only about one fifth.
About one fifth of the air is ___.|About one fifth of the air is oxygen, the gas we breathe. Most of the rest is nitrogen.
As you climb a tall mountain, the air gets ___.|Higher up, there is less air pressing down, so the air gets thinner. Climbers may need extra oxygen.
Air pressure is greatest ___.|Air pressure is greatest at sea level, because the most air is stacked above you there, pressing down.
A barometer measures ___.|A barometer measures air pressure. Falling pressure often means stormy weather is coming.
Which layer is the highest, where the air is very thin and fades into space?|The exosphere is the highest layer. Its air is so thin that it slowly fades into space.
Gases such as carbon dioxide trap heat near Earth. This is called the ___ effect.|Carbon dioxide and some other gases trap heat near Earth, like glass in a greenhouse. That is the greenhouse effect.
In the troposphere, the temperature ___ as you go higher.|In the troposphere, the air gets colder as you go higher, because the ground warms the air from below.
The colorful lights called auroras glow in the upper atmosphere, in the ___.|Auroras glow high up in the thermosphere, where particles from the Sun make the thin air give off light.
Light from the Sun takes about ___ to reach Earth.|Light is very fast, but the Sun is about 150 million kilometers away, so sunlight takes about 8 minutes to reach us.
About how many Earths could fit side by side across the Sun?|The Sun is about 109 times wider than Earth, so about 100 Earths could fit side by side across it.
One astronomical unit (AU) is the distance from ___.|One astronomical unit is the distance from Earth to the Sun, about 150 million kilometers. It helps measure the solar system.
A light-year is a measure of ___.|A light-year is a distance, not a time. It is how far light travels in one year, nearly 10 trillion kilometers.
Which planet has the longest year?|Neptune is the farthest planet from the Sun, so it has the longest path and the longest year, about 165 Earth years.
Which is the largest object in our solar system?|The Sun is the largest object in our solar system. It is about ten times wider than Jupiter, the biggest planet.
The belt of rocky pieces between Mars and Jupiter is the ___ belt.|The asteroid belt lies between Mars and Jupiter. It holds millions of rocky pieces called asteroids.
The tail of a comet always points ___.|Sunlight and the solar wind push a comet's gas and dust outward, so the tail always points away from the Sun.
Which one is closest to Earth?|The Moon is about 384,000 kilometers away. That is much closer than the Sun or any planet.
Jupiter's Great Red Spot is a giant ___.|Jupiter's Great Red Spot is a giant storm, wider than Earth, that has swirled for hundreds of years.
Which planet spins on its side?|Uranus is tilted so far that it spins on its side, rolling around the Sun like a ball.
Which planet has the shortest year?|Mercury is closest to the Sun, so it has the shortest path and the shortest year, about 88 Earth days.
Which is made of ice, dust and rock and grows a glowing tail near the Sun?|A comet is made of ice, dust and rock. Near the Sun, its ice turns to gas and forms a glowing tail.
Which of these is a rocky planet?|Mars is a rocky planet, like Mercury, Venus and Earth. The outer planets are giants made mostly of gas and ice.
The Sun holds about ___ of all the mass in our solar system.|The Sun holds about 99 percent of all the mass in our solar system. Everything else together is tiny next to it.
Earth spins once on its axis about every ___.|Earth spins once on its axis about every 24 hours. That one spin gives us one day and one night.
Earth travels once around the Sun in about ___.|Earth travels once around the Sun in about 365 days. That trip is one year.
Day and night are caused by Earth's ___.|Day and night are caused by Earth's rotation. As Earth spins, your side turns toward the Sun, then away.
The seasons are caused mainly by Earth's ___ as it travels around the Sun.|The seasons come mainly from Earth's tilt. The half tipped toward the Sun gets more direct sunlight and has summer.
Earth's axis is tilted about ___ degrees.|Earth's axis is tilted about 23.5 degrees. The tilt keeps pointing the same way all year, which gives us seasons.
When it is summer in the Northern Hemisphere, it is ___ in the Southern Hemisphere.|Earth's tilt tips one hemisphere toward the Sun while the other tips away. So northern summer is southern winter.
Earth spins in one direction, so the Sun seems to rise in the ___.|Earth spins from west to east, so the Sun seems to rise in the east and set in the west.
A year is about 365 and a quarter days, so every four years we add a ___.|Four extra quarter days add up to one whole day, so every four years we add a leap day, February 29.
A solar eclipse happens when the ___ passes between Earth and the Sun.|In a solar eclipse, the Moon passes between Earth and the Sun and blocks the Sun's light.
A lunar eclipse happens when Earth is between the Sun and the ___.|In a lunar eclipse, Earth is between the Sun and the Moon, so Earth's shadow falls on the Moon.
Summer days are longer because Earth's tilt points your half of the world ___ the Sun.|In summer, Earth's tilt points your half of the world toward the Sun, so the Sun stays up longer each day.
Near the equator, day and night are about the same length ___.|Near the equator, the tilt changes daylight very little, so day and night are about 12 hours each all year.
The Sun is at its highest point in the sky around ___.|The Sun climbs until midday, around noon, when it is highest in the sky. Then it sinks toward the west.
Earth's path around the Sun is called its ___.|Earth's path around the Sun is its orbit. The Sun's gravity keeps Earth moving along it.
The imaginary line Earth spins around is its ___.|Earth spins around an imaginary line called its axis, which runs through the North and South Poles.`,
  'sci_phys 3': `
Salt stirred into water until it seems to disappear makes a ___.|Salt stirred into water breaks into bits too small to see and spreads evenly, so it makes a solution.
In salt water, the salt is the solute and the water is the ___.|In salt water, the water is the solvent, the part that does the dissolving. The salt is the solute.
Sand mixed in water can be separated by ___.|Sand does not dissolve, so filtering works. The water passes through the filter and the sand stays behind.
Iron filings mixed with sand can be separated with a ___.|Iron is magnetic and sand is not, so a magnet pulls the iron filings out.
Which one is a mixture?|Trail mix is a mixture. Its nuts, raisins and seeds are mixed together, but each one stays the same.
Which one is a solution?|Sugar dissolved in tea is a solution. The sugar spreads evenly through the tea and does not settle out.
To get salt back out of salt water, you can let the water ___.|Let the water evaporate. The water goes into the air as vapor, and the salt stays behind.
The parts of a mixture can be ___.|The parts of a mixture can be separated without making anything new, because each part keeps its own properties.
Oil floats on water because it is ___.|Oil floats on water because it is less dense. A cup of oil has less mass than a cup of water.
Which helps sugar dissolve faster in water?|Stirring helps sugar dissolve faster, because it keeps bringing fresh water up against the sugar.
Air is a mixture of ___.|Air is a mixture of gases, mostly nitrogen and oxygen, with small amounts of others like argon and carbon dioxide.
Which is a pure substance?|Distilled water is a pure substance. Boiling it and cooling the steam removes salts and dirt, leaving only water.
Sugar dissolves faster in hot water than in cold water because heat ___.|Heat speeds up the tiny particles of water, so they bump into the sugar more often and pull it apart faster.
Which is a physical change?|Ice melting is a physical change. It is still water, just in liquid form, and it can freeze again.
Which is a chemical change?|Wood burning is a chemical change. It makes new substances, like ash, smoke and gases, that cannot turn back into wood.
A new substance is made in a ___ change.|In a chemical change, the tiny particles rearrange to make a new substance, like rust forming on iron.
Which is a sign of a chemical change?|A new color and gas bubbles are signs of a chemical change, because they show that a new substance formed.
Rusting iron is a ___.|Rusting iron is a chemical change. Iron joins with oxygen and water to make rust, a new substance.
Cutting paper into pieces is a ___.|Cutting paper is a physical change. Each small piece is still paper, just a different size.
Baking cake batter makes new substances. It is a ___ change.|Baking turns batter into cake, with new substances that cannot be unbaked, so it is a chemical change.
Water boiling into steam is a ___ change because it is still water.|Steam is still water, just as a gas, and it can cool back into liquid. So boiling is a physical change.
Which one can be undone easily?|Freezing water can be undone easily. Just warm the ice and it melts back into water.
An apple slice turning brown is a ___ change.|When a cut apple meets the air, oxygen reacts with it and makes new brown substances. That is a chemical change.
Baking soda mixed with vinegar makes bubbles of new gas. This is a ___ change.|Baking soda and vinegar react to make a new gas, carbon dioxide. A new substance means a chemical change.
Crushing a can is a ___ change.|A crushed can is still the same metal, just a new shape, so crushing it is a physical change.
Dissolving sugar in water is a ___ change.|Dissolved sugar is still sugar. You can get it back by letting the water evaporate, so dissolving is a physical change.
Which one is NOT a physical change?|Bread toasting is not a physical change. Heat makes new brown substances, so it is a chemical change.
When matter changes state, it ___.|When matter changes state, it is still the same kind of matter. Ice, liquid water and steam are all water.
The Moon's gravity is ___ than Earth's.|The Moon has much less mass than Earth, so its gravity is weaker, about one sixth as strong.
On the Moon you would weigh ___ than on Earth.|The Moon's gravity is weaker, so you would weigh less there, about one sixth of your weight on Earth.
Your mass is the same on the Moon because mass is the amount of ___ in you.|Mass is the amount of matter in you. Going to the Moon does not change how much of you there is.
Weight is a measure of the pull of ___ on an object.|Weight measures the pull of gravity on an object. More pull means more weight.
Gravity pulls objects ___.|Gravity pulls objects toward the center of Earth. That is why things fall down everywhere on the globe.
A feather and a hammer dropped together on the airless Moon will ___.|With no air on the Moon to slow the feather, gravity pulls both equally, so they land at the same time.
The more mass an object has, the ___ its gravity.|The more mass an object has, the stronger its gravity. That is why Earth pulls harder than the Moon.
The farther apart two objects are, the ___ the pull of gravity between them.|Gravity gets weaker as objects get farther apart. That is why faraway stars barely pull on us.
What keeps the Moon traveling around Earth?|Gravity keeps the Moon traveling around Earth. Earth's pull bends the Moon's path into an orbit.
The Sun's gravity keeps the planets ___.|The Sun's gravity keeps the planets in their orbits. Without it, they would fly off in straight lines.
Weight is measured in units called ___.|Weight is a force, so it is measured in newtons, named after the scientist Isaac Newton.
A crumpled paper falls faster than a flat sheet because of less ___.|A crumpled paper has less surface pushing against the air, so it meets less air resistance and falls faster.
Astronauts seem to float in orbit because they are ___.|Astronauts in orbit are falling around Earth. They move sideways so fast that they keep missing the ground, so they float.
Heat always flows from ___.|Heat always flows from hot things to cold things. That is why a cold drink warms up in a hot room.
Heat moving through a solid by touch is called ___.|Conduction is heat moving through a solid by touch, as fast-moving particles bump into their neighbors.
Heat moving in liquids and gases as they flow is called ___.|Convection is heat carried by moving liquids and gases. Warm parts rise, cool parts sink, and they flow in circles.
Heat from the Sun reaches Earth through space by ___.|Space is nearly empty, with nothing to carry heat by touch or flow, so the Sun's heat reaches Earth by radiation.
A metal spoon left in hot soup gets hot by ___.|The spoon touches the hot soup, and metal passes heat along well, so it gets hot by conduction.
Which material is the best insulator?|Foam is full of trapped air pockets that slow heat down, so it is the best insulator. Metals let heat through easily.
Which is a good conductor of heat?|Metal is a good conductor of heat. That is why pots are metal and their handles are often wood or plastic.
A hot air balloon rises because warm air is ___.|Warm air spreads out and is less dense than the cooler air around it, so the balloon rises.
At the top of a hill, a roller coaster has the most ___ energy.|At the top of the hill, the coaster is highest, so it has the most potential, or stored, energy.
At the bottom of a hill, a roller coaster has the most ___ energy.|At the bottom, the coaster moves fastest, so it has the most kinetic energy, the energy of motion.
Energy cannot be created or destroyed. It can only ___.|Energy cannot be created or destroyed. It can only change from one form to another, like light into heat.
Rubbing your hands together changes motion energy into ___.|Rubbing your hands makes friction, which changes motion energy into heat. That is why your hands feel warm.
A solar cell changes light into ___.|A solar cell changes light into electrical energy. That is how solar panels power homes and calculators.
Most of the energy an old-style light bulb uses is wasted as ___.|An old-style bulb makes light by heating a thin wire until it glows, so most of its energy is wasted as heat.
A fan changes electrical energy into ___.|A fan's motor changes electrical energy into motion, which spins the blades and moves the air.
The highest point of a wave is the ___.|The highest point of a wave is the crest, like the top of a hill.
The lowest point of a wave is the ___.|The lowest point of a wave is the trough, the dip between two crests.
The distance from one crest to the next crest is the ___.|The wavelength is the distance from one crest to the next crest, the length of one full wave.
Sound cannot travel through ___.|Sound is a vibration passed from particle to particle, so it cannot travel through empty space, where there are none.
Which can travel through empty space?|Light can travel through empty space. That is how sunlight and starlight reach us.
A higher pitch means the sound wave has a higher ___.|A higher pitch means a higher frequency. The waves come faster, with more vibrations each second.
The loudness of a sound depends on the wave's ___.|Loudness depends on the wave's amplitude, how big the vibration is. Bigger amplitude means a louder sound.
Light bouncing off a surface is called ___.|Light bouncing off a surface is reflection. A mirror reflects light so well that you can see yourself.
Light bending as it passes from air into water is called ___.|Light bends when it passes from air into water because it changes speed. That bending is refraction.
A straw looks bent in a glass of water because of ___.|Light from the straw bends as it leaves the water, so the straw looks broken. That is refraction.
Sound travels fastest through ___.|Particles in a solid are packed tightly, so they pass vibrations along quickly. Sound travels fastest through a solid.
An echo is a sound that has ___.|An echo is a sound that has bounced back off a hard surface, like a cliff or a wall.
A rainbow shows that white light is made of ___.|A rainbow shows that white light is made of many colors. Raindrops bend each color a different amount and spread them out.
A red apple looks red because it ___ red light.|A red apple reflects red light into your eyes and absorbs the other colors, so it looks red.
Waves carry ___ from place to place.|Waves carry energy from place to place. The water in an ocean wave mostly moves up and down, not along.
Radio waves, microwaves and visible light are all ___ waves.|Radio waves, microwaves and visible light are all electromagnetic waves. They can travel through empty space at the speed of light.
Earthquake waves are called ___ waves.|Earthquake waves are called seismic waves. "Seismic" comes from a Greek word for shaking.`,
  'geo_us 2': `
The Statue of Liberty stands in the harbor of ___.|The Statue of Liberty stands on Liberty Island in New York Harbor. It greeted ships arriving from across the ocean.
The Grand Canyon is mostly in ___.|The Grand Canyon is mostly in Arizona. The Colorado River carved it over a very, very long time.
Mount Rushmore, with four presidents carved in rock, is in ___.|Mount Rushmore is in the Black Hills of South Dakota. Four presidents' faces are carved into its granite.
The Golden Gate Bridge is in ___.|The Golden Gate Bridge is in California. It crosses the strait where San Francisco Bay meets the Pacific Ocean.
The Gateway Arch is in ___.|The Gateway Arch is in St. Louis, Missouri, beside the Mississippi River. It honors the city as a gateway to the West.
Old Faithful, a famous geyser, is in ___ National Park.|Old Faithful is in Yellowstone National Park. Water heated deep underground builds up pressure and erupts again and again.
The Liberty Bell is in ___.|The Liberty Bell is in Philadelphia, near Independence Hall, where the Declaration of Independence was signed.
The Space Needle is in ___.|The Space Needle is in Seattle, Washington. It was built for the World's Fair held there in 1962.
Niagara Falls is on the border between New York and ___.|Niagara Falls lies on the Niagara River, which forms the border between New York and Canada.
The Alamo is in ___.|The Alamo is in San Antonio, Texas. It is an old mission where a famous battle was fought in 1836.
Denali (also called Mount McKinley), the highest mountain in North America, is in ___.|Denali, also called Mount McKinley, is in Alaska. It rises over 20,000 feet, higher than any other peak in North America.
The Everglades, a huge wetland, are in ___.|The Everglades are in southern Florida. Warm weather and slow-moving water make a huge, grassy wetland.
The White House is in ___.|The White House is in Washington, D.C., the nation's capital, because it is where the President lives and works.
Crater Lake, the deepest lake in the United States, is in ___.|Crater Lake is in Oregon. It fills the bowl of a collapsed volcano and is nearly 2,000 feet deep.
Mount St. Helens is a volcano in ___.|Mount St. Helens is in Washington, in the Cascade Range. It erupted in 1980.
Death Valley, one of the hottest places on Earth, is mostly in ___.|Death Valley is mostly in California. It sits low, below sea level, between mountains that block rain, so it gets very hot.
Lake Michigan is the only Great Lake entirely inside the ___.|Lake Michigan is the only Great Lake entirely inside the United States. The other four are shared with Canada.
Which is the biggest of the Great Lakes?|Lake Superior is the biggest Great Lake. By area, it is the largest freshwater lake on Earth.
Cape Canaveral, where rockets are launched, is in ___.|Cape Canaveral is on Florida's east coast. Rockets launch east over the ocean and get a boost from Earth's spin.
The Mississippi River flows into the ___.|The Mississippi River flows south into the Gulf of Mexico, also called the Gulf of America, near New Orleans.
The Mississippi River flows mostly from north to ___.|The Mississippi flows mostly from north to south, downhill from Minnesota to the Gulf of Mexico, also called the Gulf of America.
The Colorado River carved the ___.|Over a very, very long time, the Colorado River cut down through layers of rock and carved the Grand Canyon.
The Ohio River flows into the ___ River.|The Ohio River flows into the Mississippi River at Cairo, Illinois. It is one of the Mississippi's biggest tributaries.
The Hudson River runs through ___.|The Hudson River runs through New York, from the Adirondack Mountains down to New York City.
The Rio Grande forms part of the border between Texas and ___.|The Rio Grande forms the long border between Texas and Mexico, with Texas on the north bank and Mexico on the south.
The Columbia River flows through the Pacific ___.|The Columbia River flows through the Pacific Northwest, through Washington and along the Oregon border to the Pacific Ocean.
The Missouri River flows into the ___ River.|The Missouri River flows into the Mississippi River near St. Louis. It is the longest river in the United States.
The Great Lakes are in the northern United States, next to ___.|The Great Lakes sit along the border with Canada. Four of the five are shared by both countries.
The Great Salt Lake is in ___.|The Great Salt Lake is in northern Utah. Its water has no way out to the sea, so salt builds up.
The Great Plains are mostly ___.|The Great Plains are mostly flat grassland, too dry for many trees. Today much of it is farms and ranches.
A river that flows into a bigger river is called a ___.|A river that flows into a bigger river is a tributary, like the Missouri River flowing into the Mississippi.
Where a river meets the sea and spreads out, it often builds a ___.|Where a river meets the sea, it slows and drops sediment that spreads out into a delta, often shaped like a fan.
The Appalachian Mountains run through the ___ part of the United States.|The Appalachian Mountains run through the eastern United States, from Maine down to Alabama.
The Rocky Mountains are in the ___ part of the United States.|The Rocky Mountains are in the western United States, stretching from Canada down to New Mexico.
The Sierra Nevada mountains are in ___.|The Sierra Nevada mountains run along eastern California. Their name is Spanish for "snowy mountain range."
Which mountain range is older, with lower and rounder peaks worn down over time?|The Appalachian Mountains are very old. Wind, rain and ice have slowly worn them into low, rounded peaks.
The Cascade Range, with volcanoes like Mount St. Helens, is in the ___.|The Cascade Range runs through the Pacific Northwest, in Washington, Oregon and northern California.
The Appalachian Mountains stretch from Canada south to ___.|The Appalachian Mountains stretch from Canada south to Alabama, where their last low hills fade into flatter land.
Which is the tallest mountain in the United States?|Denali, also called Mount McKinley, is the tallest mountain in the United States, rising over 20,000 feet in Alaska.
The long mountain chain down the western side of North America, with peaks over 14,000 feet, is the ___.|The Rocky Mountains run down western North America from Canada to New Mexico, with many peaks over 14,000 feet.
The ___ Mountains are in the northeast of the United States and include Mount Washington.|The White Mountains are in New Hampshire, in the northeast. Mount Washington, their tallest peak, is famous for strong winds.
Mount Whitney, the highest peak in the lower 48 states, is in the ___ mountains.|Mount Whitney is in California's Sierra Nevada mountains. At about 14,500 feet, it is the highest peak in the lower 48 states.
Mauna Loa and Kilauea are volcanoes in ___.|Mauna Loa and Kilauea are volcanoes in Hawaii. Volcanoes rising from the Pacific Ocean floor built the Hawaiian islands.
The lower 48 states have ___ main time zones.|The lower 48 states have four main time zones: Eastern, Central, Mountain and Pacific.
Which is the easternmost main time zone of the lower 48 states?|Eastern Time is the easternmost main zone of the lower 48 states. The Sun rises there first, so its clocks run ahead.
When it is noon in New York (Eastern), it is ___ in Chicago (Central).|Chicago is one zone west of New York, and going west, clocks go back one hour. So noon becomes 11 a.m.
When it is 3 p.m. in Eastern Time, it is ___ in Pacific Time.|Pacific Time is three hours behind Eastern Time, so 3 p.m. Eastern is noon in Pacific Time.
Going west across time zones, the clock time gets ___.|Going west, clock time gets earlier, because the Sun reaches places farther west later in the day.
Going east across time zones, the clock time gets ___.|Going east, clock time gets later, because the Sun reaches places farther east earlier in the day.
Time zones exist because Earth ___.|Time zones exist because Earth spins. Sunlight sweeps from east to west, so noon comes at different times in different places.
Los Angeles is in the ___ time zone.|Los Angeles is on the West Coast, along the Pacific Ocean, so it is in the Pacific time zone.
Chicago is in the ___ time zone.|Chicago is in the middle part of the country, so it is in the Central time zone.
Denver is in the ___ time zone.|Denver sits beside the Rocky Mountains, so it is in the Mountain time zone.
New York City is in the ___ time zone.|New York City is on the East Coast, so it is in the Eastern time zone.
When it is 9 a.m. in Pacific Time, it is ___ in Mountain Time.|Mountain Time is one hour ahead of Pacific Time, so 9 a.m. Pacific is 10 a.m. Mountain.
A game starts at 8 p.m. Eastern Time. A fan in the Central time zone should tune in at ___.|Central Time is one hour behind Eastern Time, so an 8 p.m. Eastern game starts at 7 p.m. Central.
Earth is divided into about ___ main time zones.|Earth turns once in 24 hours, so it is divided into about 24 main time zones, one for each hour.
Each time zone is about ___ wide in clock time.|There are about 24 zones around Earth and 24 hours in a day, so each zone is about one hour wide.
Pacific Time is ___ hours behind Eastern Time.|Going west from Eastern, you pass Central, Mountain, then Pacific, one hour each, so Pacific Time is 3 hours behind.
How many hours ahead of Pacific Time is Mountain Time?|Mountain Time is one zone east of Pacific Time, so it is 1 hour ahead.`,
  'civ 2': `
The three branches of the United States government are legislative, executive and ___.|The three branches are legislative, executive and judicial. The judicial branch, the courts, decides what laws mean.
Congress makes the laws. It is part of the ___ branch.|Congress makes the laws, so it is the legislative branch. "Legislate" means to make laws.
The President leads the ___ branch.|The President leads the executive branch, which carries out and enforces the laws.
Courts and judges are part of the ___ branch.|Courts and judges are part of the judicial branch. "Judicial" comes from the same root as "judge."
Which branch decides what laws mean and whether they were broken?|The judicial branch, the courts, decides what laws mean and whether they were broken.
Which branch carries out and enforces the laws?|The executive branch carries out and enforces the laws. It is led by the President.
Congress has two parts, the Senate and the ___.|Congress has two parts, the Senate and the House of Representatives. Together they make the nation's laws.
How many senators does each state have?|Each state has two senators, whatever its size. In the House, states with more people get more members.
The highest court in the United States is the ___.|The Supreme Court is the highest court in the United States. Its decisions are final for all other courts.
Each branch can limit the power of the others. This idea is called ___.|Checks and balances lets each branch limit the others, so no single branch gets too much power.
A President can say no to a bill by using a ___.|A President can say no to a bill with a veto. Congress can still pass it with a two-thirds vote.
A proposed law is called a ___.|A proposed law is called a bill. It usually becomes a law after Congress passes it and the President signs it.
The leader of a state government is a ___.|The leader of a state government is a governor, elected by the people of that state.
The leader of a city or town is a ___.|The leader of a city or town is a mayor. Mayors help run local services like parks and police.
A government in which people choose their leaders by voting is a ___.|In a democracy, the people choose their leaders by voting. "Democracy" means rule by the people.
In a republic, the people choose ___ to make decisions for them.|In a republic, people elect representatives to make decisions and laws for them. The United States is a republic.
Congress meets in the Capitol building in ___.|Congress meets in the Capitol building in Washington, D.C., the nation's capital, where the national government works.
The Constitution is the ___ of the United States.|The Constitution is the supreme law of the land. Every other law in the country must follow it.
The first words of the Constitution are "We the ___."|The Constitution begins "We the People," showing that the government's power comes from the people.
A change added to the Constitution is called ___.|A change added to the Constitution is an amendment. "Amend" means to change or improve.
The first ten amendments are called the ___.|The first ten amendments are the Bill of Rights. They list basic freedoms the government must protect.
The Bill of Rights protects the rights of ___.|The Bill of Rights protects the rights of the people, all of them, not just leaders.
The Constitution was written in the year ___.|The Constitution was written in 1787 in Philadelphia. It is still the plan for our government today.
The Declaration of Independence said the colonies were free from ___ rule.|The Declaration of Independence said the thirteen colonies were free from British rule, under the king of Great Britain.
The Declaration of Independence was adopted in ___.|The Declaration of Independence was adopted on July 4, 1776. That is why the Fourth of July is our national birthday.
The delegates met in ___ to write the Constitution.|The delegates met in Philadelphia, at Independence Hall, to write the Constitution in 1787.
A constitution is a set of basic ___ for how a government works.|A constitution is a set of basic rules for how a government works and what powers it has.
The Preamble is the ___ of the Constitution.|The Preamble is the introduction of the Constitution. It explains the goals of the government that follows.
The First Amendment protects freedom of speech, religion, the press, assembly and ___.|The First Amendment protects speech, religion, the press, assembly and petition, which means asking the government to change something.
Under the Constitution, every state also has ___.|Under the Constitution, every state also has its own state government, with its own governor, lawmakers and courts.
Power shared between the national government and the state governments is called ___.|Federalism means power is shared between the national government and the state governments.
The Constitution can be changed by ___.|The Constitution can be changed by adding an amendment. It takes approval from Congress and three fourths of the states.
Which is a responsibility of a citizen?|Obeying the laws is a responsibility of every citizen. Laws help keep people safe and treat everyone fairly.
Which is a right of people in the United States?|Freedom of speech is a right protected by the First Amendment. People may share their ideas and opinions.
Citizens aged 18 and over have the right to ___.|Citizens aged 18 and over have the right to vote, so they help choose their leaders.
Serving on a jury is a ___ of citizens.|Serving on a jury is a duty of citizens. A jury of ordinary people helps make trials fair.
Paying taxes is a ___ of citizens.|Paying taxes is a responsibility of citizens. Taxes pay for things everyone shares, like roads and schools.
Taxes pay for things like roads, schools and ___.|Taxes pay for public services everyone shares, like roads, schools and fire departments.
Which is a way to be a good citizen?|Helping clean up a park is a way to be a good citizen, because it makes a shared place better for everyone.
A fair trial is a right of people ___ of a crime.|A fair trial is a right of people accused of a crime. Everyone is treated as innocent until proven guilty.
Freedom of religion means people may ___.|Freedom of religion means people may choose their own beliefs, and the government cannot force or forbid any religion.
Which is NOT a right of United States citizens?|Voting at age 10 is not a right. In the United States, citizens must be 18 or older to vote.
Freedom of the press means newspapers can ___.|Freedom of the press means newspapers can report the news without government control, so people can learn what is happening.
A citizen is a person who belongs to a ___.|A citizen is a person who belongs to a country, with rights and responsibilities there.
Rights come with ___.|Rights come with responsibilities. For example, the right to vote comes with the duty to learn about the choices.
A student who returns a library book on time is showing ___.|Returning a library book on time shows responsibility, because you keep a promise and let others have a turn.
Something you can touch and buy, like a shirt, is a ___.|A shirt is a good, something you can touch and buy.
Work done for you, like a haircut, is a ___.|A haircut is a service, work someone does for you, not an object you take home.
Which one is a service?|A dentist cleaning teeth is a service, because it is work done for you, not a thing you can hold.
Which one is a good?|A bicycle is a good, an object you can touch, buy and take home.
A person who buys goods and services is a ___.|A person who buys goods and services is a consumer. "Consume" means to use up.
A person or company that makes goods is a ___.|A producer is a person or company that makes goods, like a farmer growing corn or a factory building cars.
Money earned from a job is called ___.|Money earned from a job is income. It is money that comes in to you.
Trading things without using money is called ___.|Bartering is trading things without money, like swapping eggs for a loaf of bread.
Money that people pay to the government for public services is called ___.|Taxes are money people pay to the government, which uses it for public services like roads and parks.
A place where people keep their money safe is a ___.|A bank keeps people's money safe, and it can pay a little extra, called interest, on savings.
Spending less than you earn lets you ___.|Spending less than you earn leaves money left over, so you can save it.
Something that is hard to get and that many people want is said to be ___.|Something hard to get that many people want is scarce. There is not enough for everyone who wants it.
A budget is a plan for how to ___ money.|A budget is a plan for how to spend and save money, so you know where each dollar goes.
A factory line where each worker does one job is an example of ___.|When each worker does one job, that is division of labor. Workers get quick at their task, so more gets made.
Supply is how much of something is ___.|Supply is how much of something is for sale or available. Full shelves mean a big supply.
Demand is how much people ___ something.|Demand is how much people want to buy something. Long lines of shoppers mean high demand.
Many people want a toy but there are few of them. The price usually ___.|When many people want a few toys, buyers compete for them, so the price usually goes up.
A store has too many apples and few buyers. The price usually ___.|With too many apples and few buyers, the store lowers prices to sell them, so the price usually goes down.
When demand goes up and supply stays the same, prices tend to ___.|When demand goes up and supply stays the same, more buyers compete for the same goods, so prices tend to rise.
When supply goes up and demand stays the same, prices tend to ___.|When supply goes up and demand stays the same, sellers have extra to sell, so prices tend to fall.
A frost destroys many orange trees. The supply of oranges ___.|A frost destroys orange trees, so fewer oranges grow. The supply of oranges goes down.
More people want umbrellas on a rainy day. The demand ___.|On a rainy day, more people want umbrellas, so the demand goes up.
A price is the amount of money you pay for ___.|A price is the amount of money you pay for a good or service.
Competition between businesses often leads to ___.|Businesses compete to win shoppers, which often leads to lower prices and better goods.
A market is any place where buyers and ___ meet.|A market is any place where buyers and sellers meet, from a farm stand to a website.
Very few of a rare stamp exist and many people want one. Its price is ___.|Very few rare stamps exist and many people want one, so its price is high.
A shop has too many winter coats left in spring. It may ___ the price to sell them.|A shop with too many coats in spring may lower the price, so shoppers buy them before warm weather.
Which would make the price of gas go up?|Less gas being supplied while drivers still need it would make the price go up.`,
  // WHY-3: Discovery Garden (d_garden, grades 1-2), Canyon Trail (d_canyon, grade 4), Volcano Ridge (d_ridge, grade 6)
  'sci_plant 1': `
Most plants start out as a tiny ___.|Most plants start as a tiny seed. A baby plant waits inside it.
A seed is planted and watered. What grows out of it first?|A tiny root comes out first. It reaches down to drink water and hold on.
A young plant that has just come up out of the soil is called a ___.|A seedling is a young plant that just came up out of the soil.
What does a bean plant grow from?|A bean plant grows from a bean seed planted in the soil.
Many plants grow flowers. What can a flower make?|A flower makes seeds. Those seeds can grow into new plants.
A seedling gets water and sunlight for many days. What happens?|With water and sunlight, a seedling grows taller day by day.
What do plants need to live and grow?|Plants need water and sunlight. Roots drink the water, and leaves catch the light.
A plant is kept in a dark closet for many days. What will happen to it?|Without light, a plant cannot make its food. It turns pale and weak.
A plant gets no water for a long time. What happens?|Without water, a plant wilts and droops. Its leaves and stem go soft.
Water goes into a plant through its ___.|Roots soak up water from the soil and send it up into the plant.
Plants need light. Where would a plant grow best?|A plant grows best by a sunny window, where lots of light comes in.
Two plants get the same water. One sits in the sun and one sits in a dark cupboard. Which grows better?|The one in the sun grows better. Plants need light to make their food.
Plants growing too close together have a hard time. What do they need more of?|Plants need space. Packed too close, they must share the water, light and soil.
Plants make their own food. What do they use to make it?|Leaves use sunlight, air and water to make food for the plant.
When you eat a carrot, which part of the plant are you eating?|A carrot is the root. It grows down under the ground.
When you eat lettuce, which part of the plant are you eating?|Lettuce is the leaves of the plant. We eat its big green leaves.
When you eat a peanut, you are eating a plant's ___.|A peanut is a seed. Plant one, and a peanut plant can grow.
An apple is the ___ of an apple tree.|An apple is the fruit of an apple tree. It holds the seeds inside.
A pea pod holds the plant's ___.|A pea pod holds the plant's seeds. Each little pea is a seed.
A dandelion seed has a fluffy top. What carries it far away?|The wind carries a dandelion seed far away. Its fluffy top helps it float.
A burr is a seed with tiny hooks. How does it travel?|A burr's tiny hooks stick to animal fur. The animal carries it to a new place.
A coconut can float. How can a coconut seed get to a new island?|A coconut floats on water. The sea can carry it to a new island.
A squirrel buries acorns and forgets some. What can a forgotten acorn do?|An acorn is an oak seed. A forgotten acorn can grow into an oak tree.
Bees visit flowers. What do they carry from flower to flower that helps make seeds?|Bees carry pollen from flower to flower. Pollen helps flowers make seeds.`,
  'sci_wx 1': `
Which tool tells you how hot or cold it is outside?|A thermometer tells how hot or cold it is outside.
The red line in a thermometer goes up. What does that mean?|When it is getting warmer, the red line in a thermometer goes up.
A rain gauge is a tool that measures ___.|A rain gauge catches rain, so it measures how much rain fell.
A windsock is flapping straight out. What does that tell you?|A windsock flaps straight out when it is windy. Strong wind fills it up.
A forecast tells us ___.|A forecast tells us what the weather will probably be, like rain or sun tomorrow.
The forecast says it will rain all day. What should you take outside?|An umbrella keeps you dry when the forecast says rain all day.
The forecast says it will be very cold and snowy. What should you wear?|A warm coat and mittens keep you warm on a cold, snowy day.
You hear thunder outside. What should you do?|Thunder means lightning is near. Go inside a building to stay safe.
Why is it not safe to stand under a tall tree in a thunderstorm?|Lightning can hit tall things, like trees. A building is a safer place to be.
A tornado warning comes on the radio. Where is the safest place to go?|Go to the lowest floor, away from windows. Strong wind can break glass.
A tornado is a ___.|A tornado is a spinning funnel of wind that reaches down from a storm cloud.
A hurricane is a giant storm that forms over ___.|A hurricane forms over warm ocean water. The warm water gives the storm its power.
What happens to a puddle on a hot, sunny day?|The hot sun warms the water, so the puddle dries up into the air.
You stand in bright sun, then you step under a big leafy tree. Where do you feel cooler?|You feel cooler in the shade. The leafy tree blocks the sun's light.
Sunlight shines on a rock all afternoon. How does the rock feel?|Sunlight warms what it shines on, so the rock feels warm.
Which season usually has the most hours of daylight?|Summer has the most hours of daylight. The sun sets late on summer evenings.
In winter, the sun usually sets ___ than in summer.|In winter, the sun sets earlier than in summer, so the days are shorter.
What happens in the sky every single day?|Every day, the sun rises in the morning and sets in the evening.
The Moon seems to change shape. About how long does it take to show all its shapes?|The Moon shows all its shapes in about a month. Then it starts again.
Where does the sun come up in the morning?|The sun comes up in the east every morning and goes down in the west.
A thunderstorm is coming. What do the clouds look like?|Storm clouds are tall and dark. They are full of rain.
Hail is ___.|Hail is balls of ice that fall from storm clouds, even on a warm day.
A person whose job is to study the weather is a ___.|A meteorologist studies the weather and tells us the forecast.`,
  'sci_rock 1': `
Sand is made of tiny pieces of ___.|Sand is made of tiny pieces of rock, broken down by water and wind.
Which one is the hardest?|A pebble is a small rock, so it is the hardest one.
A very big rock is called a ___.|A very big rock is called a boulder. It is too big to lift.
A small, smooth, round rock from a river is a ___.|A pebble is a small, smooth, round rock, like the ones in a river.
Why are rocks in a river often smooth and round?|Moving water rubs river rocks for a long time. Their sharp edges wear away.
What is soil good for?|Soil is good for growing plants. Roots hold on and get water there.
Which animal makes soil better by digging tunnels in it?|An earthworm digs tunnels in soil. The tunnels let air and water reach the roots.
Which kind of soil is sticky and can be shaped like dough when it is wet?|Clay is sticky when it is wet, so you can shape it like dough.
You pour water on dry sand. What happens?|Sand has lots of tiny spaces, so water soaks in quickly.
Fossils are often found inside ___.|Fossils are often found inside rock. They are shapes and bones from long ago.
Which of these is NOT made of rock?|A wooden bench is made of wood from trees, not rock.
Which material would make the best window?|Glass makes the best window because you can see right through it.
Which material is best for a warm winter hat?|Wool is soft and thick, so a wool hat keeps your head warm.
Which would keep you dry in the rain?|Rain cannot soak through plastic, so a plastic raincoat keeps you dry.
Which would make the strongest walls for a house?|Bricks are hard and strong, so they make the strongest walls.
Which material bends and stretches easily?|Rubber bends and stretches easily, then goes back to its shape.
Most of the water on Earth is in the ___.|Most of Earth's water is in the oceans. Oceans cover most of the globe.
An earthquake shakes the ground for a few seconds. That is a ___ change to the land.|An earthquake is a quick change. It shakes the land in just seconds.
A river slowly carves a deep canyon. How long does that take?|Carving a deep canyon takes a very long time. Water wears rock away bit by bit.
Wind blows sand against a rock for many years. What happens to the rock?|Blowing sand rubs the rock, so it slowly wears away.
How can a farmer stop wind from blowing away soil?|Plant rows of trees. They block the wind, so it cannot blow the soil away.
Rain is washing a hill of dirt away. What can help hold the dirt in place?|Planting grass helps. Grass roots hold the dirt in place when it rains.`,
  'sci_mach 1': `
Which simple machine is a slanted surface that helps move things up?|A ramp is a slanted surface. It helps you move heavy things up.
It is easier to push a heavy box up a ___ than to lift it straight up.|Pushing a box up a ramp takes a smaller push than lifting it straight up.
A wheel turns on a rod. What is the rod called?|The rod a wheel turns on is called an axle.
A seesaw is a kind of ___.|A seesaw is a lever. It tips up and down on a middle point.
A rope on a flagpole goes over a small wheel at the top. That wheel is a ___.|That little wheel is a pulley. Pull the rope down, and the flag goes up.
An ax splits wood. Its sharp blade is a ___.|An ax blade is a wedge. Its thin, sharp edge pushes the wood apart.
Which simple machine is like a ramp wrapped around a pole?|A screw is like a ramp wrapped around a pole. Its ridges wind round and round.
Wagons and bikes are easy to move because they have ___.|Wheels roll, so wagons and bikes are easy to move.
A doorknob is a kind of ___.|A doorknob is a wheel and axle. Turning the knob turns the rod inside.
A slide at the playground is shaped like a ___.|A slide is shaped like a ramp. It slants from high to low.
A shovel helps you lift dirt. It works like a ___.|A shovel works like a lever. You push down on the handle to lift the dirt.
A doorstop is pushed under a door to hold it open. A doorstop is a ___.|A doorstop is a wedge. Its thin end slides under the door and holds it.
A jar lid twists on and off. The ridges on the lid work like a ___.|A jar lid's ridges work like a screw. They twist to hold the lid tight.
Simple machines help us by making work ___.|Simple machines make work easier, like a ramp for a heavy box.
You push a toy car softly, then hard. When does it go farther?|It goes farther after the hard push. A hard push makes the car go faster.
A ball rolls toward you and you push it back. What happens?|A push can change which way a ball moves, so it goes back the other way.
Pulling a sled on snow is easier than on grass. Why?|Snow is smooth and slippery, so a sled slides easily. Grass rubs and slows it.
A shopping cart full of food is harder to push than an empty one. Why?|A full cart is heavier. Heavier things need a bigger push to move.
Which takes the smallest push to move?|A toy car with wheels rolls easily, so it takes the smallest push.
A magnet pulls on which one?|A magnet pulls on some metals, like a steel paper clip.
What makes a swing go higher?|A bigger push makes a swing go higher.
Two ramps go up to the same step: a long, gentle ramp and a short, steep ramp. Which one is easier to push a wagon up?|The longer, gentle ramp is easier. It needs a smaller push than the steep one.`,
  'civ_past 1': `
Long ago, before electric lights, people lit their homes with ___.|Before electric lights, people lit their homes with candles.
Long ago, before cars, many people traveled on land by ___.|Before cars, many people traveled on land by horse and wagon.
Long ago, people sent messages far away by writing ___.|Long ago, people wrote letters. The mail carried them far away.
Long ago, people kept food cold in an icebox. Today we use a ___.|Today a refrigerator keeps food cold. Long ago, an icebox used a big block of ice.
Long ago, many children went to a school with ___.|Many schools long ago had just one room. Children of all grades learned together.
Long ago, people washed clothes by hand on a ___.|Long ago, people scrubbed clothes by hand on a bumpy washboard.
Which of these is from long ago?|A horse-drawn wagon is from long ago, before cars and buses.
Which one did people NOT have long ago?|People long ago did not have cell phones. Phones like that are new.
Long ago, people cooked over a fire. Today many people cook on a ___.|Today many people cook on a stove instead of over a fire.
Long ago, people used a spinning wheel to make ___.|A spinning wheel twists wool into yarn. People made clothes from the yarn.
Long ago, there were no big supermarkets. Many families got food by ___.|Many families long ago got food by growing it on their own farm.
What did children play long ago that children still play today?|Children played tag long ago, and they still play it today.
Which is true about life long ago and today?|Some things changed, like lights and cars. Some stayed the same, like families and play.
Which word means the time that already happened?|The past is the time that already happened, like yesterday.
Which word means the time that has not happened yet?|The future is the time that has not happened yet, like tomorrow.
The time that is happening right now is called the ___.|The present is right now, the time that is happening today.
A timeline puts events in order by ___.|A timeline puts events in order by when they happened, from first to last.
A calendar helps us keep track of ___.|A calendar helps us keep track of days, weeks and months.
How many days are in one week?|One week has seven days, from Sunday to Saturday.
Many photos from long ago are in ___.|Many old photos are black and white. Most cameras back then could not show colors.
Which of these can show the history of your family?|Old photos and letters show how your family lived long ago.
A museum is a place where we can see ___.|A museum keeps things from long ago, so we can see them and learn.`,
  'civ_work 1': `
Things people make or grow to sell, like bread and shoes, are called ___.|Bread and shoes are goods. Goods are things people make or grow to sell.
Jobs people do to help others, like fixing teeth or cutting hair, are called ___.|Fixing teeth and cutting hair are services. A worker does a job for you.
Which of these is a good you can buy?|A loaf of bread is a good. You can hold it and take it home.
Which of these is a service someone does for you?|A haircut is a service. A worker does the job for you.
A mail carrier brings letters to your home. That job is a ___.|Bringing the mail is a service. The mail carrier does a job for you.
A farmer who grows apples to sell is a ___.|A farmer who grows apples to sell is a producer. Producers make or grow goods.
A person who buys and uses goods is called a ___.|A consumer buys and uses goods, like a family buying apples.
What does a factory do?|A factory makes goods, like toys, cars and shoes.
A farmer grows wheat. A baker uses the wheat to make ___.|Wheat is ground into flour, and a baker uses the flour to make bread.
Who fixes leaky pipes and sinks?|A plumber fixes leaky pipes and sinks with tools like a wrench.
Who flies an airplane?|A pilot flies an airplane and keeps it safe in the sky.
Who cooks meals in a restaurant?|A chef cooks meals in a restaurant kitchen.
Who fixes cars when they break?|A mechanic fixes cars when they break.
Who builds things out of wood, like tables and shelves?|A carpenter builds things out of wood, like tables and shelves, with a saw and hammer.
Most grown-ups work at jobs to ___.|Most grown-ups work to earn money. They use it to buy what they need.
You want a bike, but it costs more than you have. What can you do?|Save your money a little at a time, and soon you can buy the bike.
A place that keeps money safe is a ___.|A bank keeps money safe until people need it.
Giving something to get something else back is called ___.|Giving something to get something back is trading, like swapping a sticker for a ball.
The amount of money something costs is its ___.|The price is how much money something costs.
Coins and paper bills are kinds of ___.|Coins and paper bills are money. People use them to buy things.
Where do people go to buy food?|People buy food at a grocery store, like milk, bread and apples.`,
  'sci_enr 1': `
Two balls are the same size. One rolls fast and one rolls slowly. Which has more energy?|The fast ball has more energy. The faster something moves, the more energy of motion it has.
A bike speeds up as it goes down a hill. What happens to its energy of motion?|As the bike goes faster down the hill, its energy of motion gets bigger. More speed means more energy.
A bowling ball hits the pins and they fly apart. What did the ball pass to the pins?|The rolling ball passed its energy to the pins. That energy is what sends them flying apart.
A crash at high speed does more damage than a crash at low speed. Why?|The fast car has more energy, so it hits much harder. More speed means more energy, and more damage.
Two toy cars bump into each other. Which of these is made when they bump?|When things bump, some of their energy turns into sound. That is why you hear a click or a clunk.
A soccer ball is kicked harder than before. What happens?|A harder kick gives the ball more energy, so it moves faster.
When you rub your hands together quickly, they get ___.|Rubbing makes friction, and friction turns your motion into heat. That is why your hands get warm.
A doorbell button is pushed. The electricity is changed into ___.|Pushing the button sends electricity to the bell, and the bell changes it into sound you can hear.
Electric energy travels from a power plant to your home through ___.|Electricity travels through wires. Power lines carry it from the power plant all the way to the outlets in your home.
A calculator has a small solar panel. The panel turns ___ into electricity.|A solar panel turns light into electricity. That is why a calculator works best in a bright room.
A toy car with a battery rolls across the floor. The battery's stored energy became ___.|The battery's stored energy became motion. It ran a little motor that turned the wheels.
How does the sound of a bell travel to your ears?|The bell shakes the air, and those vibrations in the air travel to your ears as sound.
You hold a cup of hot cocoa. Which way does the heat move?|Heat always moves from warmer things to cooler things, so it moves from the hot cup to your hands.
Which one changes electricity into sound?|A speaker changes electricity into sound. Its parts shake back and forth to make sound waves in the air.
Coal, oil and natural gas formed from the remains of plants and animals that lived ___.|Coal, oil and natural gas formed from plants and animals that lived long ago, buried and squeezed deep underground.
Why are coal and oil called nonrenewable?|Coal and oil take a very long time to form, so once we burn them up, nature cannot make more soon.
Which energy source will not run out?|Sunlight will not run out. The Sun shines every day, so it is a renewable energy source.
A dam on a river uses moving ___ to make electricity.|A dam uses moving water. The rushing water spins machines called turbines, and they make electricity.
Burning fuels like coal and oil can make the air ___.|Burning coal and oil sends smoke and gases into the air, and that makes the air dirty.
Which is a way to save energy at home?|Turning off lights you are not using saves energy. A light that is off uses no electricity at all.`,
  'sci_lite 1': `
A toy boat floats on a pond. A wave passes by. What does the boat do?|The boat bobs up and down. A wave moves through the water, but the water and the boat mostly stay in place.
How tall a wave is, from its resting level to its top, is called its ___.|A wave's amplitude is how tall it is, measured from its resting level up to its top.
Two waves are the same height. The one with tops farther apart has a longer ___.|The wave with tops farther apart has a longer wavelength. Wavelength is the distance from one top to the next.
Big ocean waves carry ___ energy than small ripples.|Big ocean waves carry more energy than small ripples. Taller waves push harder on anything they hit.
A loud drum beat and a soft drum beat: which sound wave has a bigger amplitude?|The loud beat has a bigger amplitude. A harder hit makes taller sound waves, and taller sound waves sound louder.
Over many years, ocean waves can slowly wear away a ___.|Waves crash against a rocky cliff again and again. Over many years they slowly wear the rock away.
Sound is made when something ___.|Sound is made when something vibrates. The quick back and forth shaking sends sound waves through the air.
You can see a book because light bounces off it and enters your ___.|Light bounces off the book and enters your eyes. That is how you see it.
In a completely dark room, can you see a red ball?|No, because no light reaches your eyes. You only see the ball when light bounces off it and travels to you.
Which surface reflects light best?|A smooth mirror reflects light best. Its smooth, shiny surface bounces light straight back without scattering it.
Light travels in ___ lines.|Light travels in straight lines. That is why it cannot bend around corners to reach you.
A shadow forms when an object ___ light.|A shadow forms when an object blocks light. The dark spot is where the light cannot reach.
Light passes easily through ___.|Light passes easily through clear glass. That is why windows are made of it.
You see lightning before you hear its thunder. Why?|Light travels much faster than sound, so you see the lightning flash first and hear the thunder later.
Long ago people sent messages over wires as long and short clicks. This was ___.|Morse code sent messages as long and short clicks. Each letter had its own pattern of dots and dashes.
A computer stores pictures and words as patterns of ___.|A computer stores pictures and words as patterns of numbers, using just two digits, zero and one.
A light that blinks on and off in a pattern can send a ___.|A blinking light can send a message. Each pattern of long and short flashes stands for a letter or word.
A drum pattern can carry a message far away because sound ___.|Sound travels through the air, so drum beats can carry a message to people far away.
When you send a text, your words travel as a ___.|Your text travels as a coded signal. The phone turns your words into a pattern, and another phone turns it back.`,
  'sci_shape 1': `
A river cuts deeper and deeper into rock. Over a very long time it can make a ___.|A river carries sand and stones that scrape its bed. Over a very long time, the river can cut a deep canyon.
Water seeps into a crack in a rock and freezes. What happens to the crack?|The crack gets wider. Water grows bigger when it freezes, so the ice pushes the rock apart.
A tree's roots grow into a crack in a rock. Over time the roots can ___.|The roots can split the rock. As they grow thicker, they push hard on the sides of the crack.
Rocks that tumble along a fast stream for a long time become ___.|They become smooth and round. Bumping and rubbing against other rocks wears off their sharp edges.
Strong winds blow sand against a rock for many years. What happens to the rock?|The rock wears down. Blowing sand scrapes it a little at a time, like sandpaper.
A heavy rain washes soil off a bare hillside. This is ___.|That is erosion: rain carrying soil away. Bare ground has no plant roots to hold the soil in place.
Where a river slows down and enters the sea, it drops sand and mud. This can build a ___.|That builds a delta. The slow water drops its sand and mud, and they pile up into new land.
In rock layers that have not been moved, which one is usually the oldest?|The bottom layer is usually the oldest, because it settled first and the newer layers piled on top.
A rock layer holds fossils of ferns that need a lot of rain. What was the place like when that layer formed?|The place was wet and green. Ferns that need a lot of rain could only have grown there if it was rainy.
Rock layers are like pages in a history book because they show ___.|Rock layers show what happened in the past, layer by layer, like pages you can read from the bottom up.
A layer with fish fossils lies under a layer with fossils of land plants. What changed?|Water turned into dry land. The lower fish layer is older, so the sea came first and the land plants later.
Scientists who study rocks and the history of Earth are called ___.|Geologists study rocks and the history of Earth. They read rock layers and fossils to learn what happened long ago.
On a map of the world, earthquakes and volcanoes are not spread out evenly. How are most of them found?|Most are found in long belts, along the edges of the giant slabs of rock that make up Earth's surface.
A flood warning is given for your town. What is the safest thing to do?|Moving to higher ground is safest, because floodwater collects in low places. Never walk or drive through it.
Engineers build some buildings to sway a little in an earthquake so they ___.|Buildings that sway a little bend instead of breaking, so they do not fall down when the ground shakes.
A levee is a high bank of earth built along a river to ___.|A levee keeps floods out of towns. The high bank of earth holds the river back when the water rises.
Scientists watch a volcano for small earthquakes and gas. These can be signs that it may ___.|Small earthquakes and gas mean melted rock is moving under the volcano, so it may erupt soon.
A landslide is most likely on a ___.|A steep hill after heavy rain. Soaked soil gets heavy and slippery, and on a steep slope it can slide down.
Planting trees on a bare hillside helps stop ___.|Tree roots hold the soil in place, so planting trees stops soil from washing away in the rain.`,
  'sci_part 1': `
A rose has sharp thorns on its stem. How do the thorns help the rose?|The thorns keep animals from eating the rose. A sharp poke teaches a hungry animal to leave it alone.
A turtle's hard shell helps it ___.|A turtle's hard shell keeps it safe from predators. It can pull in its head and legs to hide.
A flower's bright colors and sweet smell help bring ___ to it.|Bright colors and sweet smells bring bees and butterflies. They sip nectar and carry pollen from flower to flower.
An eagle's sharp, curved claws help it ___.|An eagle's sharp, curved claws, called talons, grab and hold its food so it cannot get away.
A fish uses its fins to ___.|A fish uses its fins to steer and swim. Fins help it turn, stop and stay balanced in the water.
A porcupine's sharp quills help it ___.|A porcupine's sharp quills protect it. An animal that gets poked by them learns to stay away.
A duck's feathers are coated with oil. This keeps the duck ___.|The oil keeps the duck dry in the water, because water rolls right off oily feathers.
Which part inside your body is a muscle that keeps working even while you sleep?|The heart is a muscle that keeps working, even while you sleep, pumping blood all around your body.
Fish take in oxygen from the water with their ___.|Fish take in oxygen with their gills. Water flows over the gills, and they pull oxygen out of it.
Your skeleton gives your body its shape and ___.|Your skeleton gives your body shape and support. Without bones, your body would flop like a rag doll.
Tiny tubes inside a plant's stem carry ___ up from the roots to the leaves.|Tiny tubes in the stem carry water up from the roots to the leaves, a bit like drinking straws.
Muscles move your bones by ___.|Muscles move bones by pulling on them. A muscle gets shorter and tugs the bone along with it.
Your stomach helps your body ___.|Your stomach helps break down food. It squeezes and mixes the food with juices so your body can use it.
Your skull protects your ___.|Your skull protects your brain. It is a hard, bony case around the brain, like a helmet.
You touch a hot pan and pull your hand away fast. What carried the message?|Your nerves carried the message. They send signals between your hand and your brain and spinal cord in a flash.
Where does your body make sense of what your eyes see?|Your brain makes sense of what your eyes see. Your eyes take in light and send messages to the brain.
A rabbit hears a twig snap and runs away. Which sense warned it?|Hearing warned the rabbit. Its big ears picked up the sound of the twig, so it ran.
An owl hunts at night. What helps it find mice in the dark?|Sharp hearing helps an owl hunt in the dark. It can hear a mouse moving even when it cannot see it.
You smell smoke and leave the room. Your brain used a message from your ___.|Your nose sensed the smoke and sent a message to your brain, so you knew to leave the room.
A snake flicks its tongue in and out to ___.|A snake flicks its tongue to smell the air. The tongue picks up smells and brings them into its mouth.`,
  'civ_gov4 1': `
Who signs bills to make them state laws?|The governor signs bills to make them state laws. The governor leads the state, the way a mayor leads a city.
The group of elected people who make the laws for a state is the state ___.|The state legislature is the group of elected people who make the laws for the state.
A state's capital city is where ___.|A state's capital is where lawmakers and the governor work. It is not always the biggest city in the state.
Who decides if someone broke a state law?|Courts and judges decide if someone broke a state law. They listen to both sides and follow the law.
Every state has its own constitution. It is a plan for ___.|A state's constitution is a plan for how its government works. It lists the jobs and the rules for leaders.
State governments use tax money to pay for things like ___.|States use tax money to pay for things everyone shares, like highways and parks.
Each state sends people to Congress in Washington, D.C. Congress makes laws for ___.|Congress makes laws for the whole country. People from every state work together in Washington, D.C.
In many cities, the group that makes local laws is the ___.|In many cities, the city council makes the local laws. Its members are chosen by people who live there.
Which service is usually run by a city or town?|Trash and recycling pickup is usually run by a city or town, because it is a service close to home.
Most states are divided into smaller areas called ___.|Most states are divided into smaller areas called counties. Each county has its own local government.
A school board makes decisions about ___.|A school board makes decisions about the public schools in its area, like what to teach and how to spend money.
A town's public library is paid for mostly by ___.|A public library is paid for mostly by local taxes, money that people in the town pay to share services.
People in a town want a new park. Who should they ask?|They should ask their city council. The council makes decisions about local things, like parks.
Which job belongs to the national government, not a state or a town?|Printing money is a job for the national government, so the same dollars work everywhere in the country.
Which is usually done by a state government?|A state government gives out driver's licenses. Each state sets its own driving rules and tests.
A mayor leads a city. A governor leads a state. Who leads the whole country?|The President leads the whole country, the way a governor leads a state and a mayor leads a city.
Citizens choose their governor by ___.|Citizens choose their governor by voting in an election. The person with the most votes wins.
A town, a state and the nation each have a government. This means people follow ___.|People follow laws from all three: town, state and nation. Each government makes laws for its own area.
Why do towns have their own governments?|Towns have their own governments to take care of local needs, like streets, parks and fire stations.`,
  'civ_reg 1': `
The Midwest has flat land and rich soil. It is known for growing ___.|The Midwest grows corn and wheat. Its flat land and rich soil are just right for big farms.
The Southwest has many deserts. Its weather is mostly ___.|The Southwest has mostly hot and dry weather. Deserts get very little rain.
The Rocky Mountains run through the ___ region.|The Rocky Mountains run through the West, a region of tall mountains, wide valleys and big open spaces.
Many of the oldest cities in the United States, like Boston, are in the ___.|Many of the oldest cities, like Boston, are in the Northeast, where many early English settlers built towns by the sea.
Florida, in the Southeast, is famous for growing ___.|Florida's warm, sunny weather is just right for growing oranges, so the Southeast is famous for them.
The Pacific Ocean is along the coast of the ___ region.|The Pacific Ocean is along the coast of the West region, on the far left side of the map.
Which region has much of the Great Plains, with its many farms and ranches?|Much of the Great Plains is in the Midwest. Its wide, flat grassland is just right for farms and ranches.
Why do many people in the Northeast work in fishing and shipping?|The Northeast is next to the Atlantic Ocean, so many people there work in fishing and shipping.
Which region is most often hit by hurricanes in late summer and fall?|The Southeast is most often hit by hurricanes. They grow over warm ocean water in late summer and fall.
Water, trees and soil are ___ resources.|Water, trees and soil are natural resources, because they come from nature, not from people.
A doctor's skills and knowledge are a ___ resource.|A doctor's skills and knowledge are a human resource: what a person knows how to do.
A tractor a farmer uses to grow crops is a ___ resource.|A tractor is a capital resource, a tool people made to help make other things, like crops.
A sawmill turns logs into boards. The logs come from which natural resource?|The logs come from trees, a natural resource. The sawmill cuts the trees into boards for building.
Which one is a human resource?|A teacher's skill at teaching is a human resource, because it is something a person knows how to do.
Why can't every place make everything it needs?|Places have different resources, like soil, water or trees, so no place can make everything it needs.
Florida grows oranges and Idaho grows potatoes. How can people in each state get both?|By trading, each state sells what it grows well and buys what it cannot grow, so people get both.
Goods a country buys from other countries are called ___.|Imports are goods a country buys from other countries. Think of "im-" as bringing goods in.
Goods a country sells to other countries are called ___.|Exports are goods a country sells to other countries. Think of "ex-" as sending goods out.
When a region makes a lot of one thing it does well, it is ___.|That is specializing: making a lot of one thing a region does well, then trading for other things.
Trucks, trains and ships help trade because they ___.|Trucks, trains and ships carry goods between cities and states, so things made in one place reach another.`,
  'sci_web 1': `
In an energy pyramid, which level has the most energy?|The producers at the bottom hold the most energy. Plants capture it from sunlight, and each level above gets only part.
About how much of the energy at one level of an energy pyramid passes up to the next level?|Only about 10 percent of the energy passes up a level. The rest is used for living or lost as heat.
Most of the energy at each level is not passed up. Where does it go?|Animals use most of their energy to move, grow and stay warm, so it is used for living and lost as heat.
Why are there fewer hawks than mice in a field?|Less energy reaches the top level, so a field can feed many mice but only a few hawks that hunt them.
A bear eats berries, fish and insects. This makes it ___.|An omnivore eats both plants and animals. Berries are plants, and fish and insects are animals, so the bear is an omnivore.
Fungi and bacteria break down dead things and return nutrients to the soil. They are ___.|Decomposers break down dead plants and animals. Fungi and bacteria return the nutrients to the soil so new plants can use them.
In a food web, an arrow points from the grass to the grasshopper. What does the arrow show?|Food web arrows show which way the energy flows. Here it flows from the grass into the grasshopper that eats it.
A tick feeds on a dog's blood and harms the dog. This relationship is ___.|In parasitism, one living thing gains and the other is harmed. The tick feeds on the dog, and the dog is hurt.
A bird builds a nest in a tree. The bird is helped and the tree is not affected. This is ___.|In commensalism, one side is helped and the other is not affected. The bird gets a home, and the tree is unchanged.
Bees get nectar from flowers and carry pollen between them. Both are helped. This is ___.|In mutualism, both sides gain. Bees get food from the nectar, and flowers get their pollen carried so they can make seeds.
An owl hunts and eats a mouse. In this relationship the owl is the ___.|A predator hunts and eats other animals. The owl is the predator, and the mouse it catches is its prey.
In parasitism, the living thing that is harmed is called the ___.|The host is the living thing a parasite feeds on or lives in. The parasite gains, and the host is harmed.
Sea otters eat sea urchins, and sea urchins eat kelp. What happens to the kelp if the otters disappear?|Without otters, sea urchins multiply and munch the kelp, so it gets eaten away. One predator protects the whole kelp forest.
Anything that keeps a population from growing larger, like a shortage of food or space, is a ___.|A limiting factor keeps a population from growing larger. When food or space runs short, not every animal can survive.
The largest population an area can support over time is its ___.|Carrying capacity is the largest population an area can support over time, set by how much food, water and space it has.
A dry summer leaves little grass on a prairie. What will likely happen to the number of prairie dogs?|Less grass means less food, so the number of prairie dogs will likely go down. Food is a limiting factor.
Deer have plenty of food and no wolves nearby. Their population will likely ___.|With plenty of food and no wolves hunting them, more deer survive and have young, so the population will grow.
Two kinds of birds want the same few nesting holes in old trees. What are they competing for?|Nesting holes are safe places to live and raise young, so the birds are competing for shelter.
Wolves were brought back to a park and began hunting elk there. Over time the number of elk ___.|Wolves hunted the elk, so more elk were eaten than before, and over time the number of elk went down.
Which is a non-living factor that can limit a population?|Water is not alive, but every living thing needs it, so the amount of water is a non-living limiting factor.`,
  'sci_deep 1': `
As you go deeper inside Earth, the temperature ___.|Earth keeps great heat deep inside, so the temperature goes up as you go deeper. Deep mines feel hot for this reason.
The stiff outer shell made of the crust and the very top of the mantle is the ___.|The lithosphere is the stiff, rocky shell made of the crust and the top of the mantle. Lithos means stone in Greek.
The soft, slowly flowing part of the mantle that the plates ride on is the ___.|The asthenosphere is hot, soft rock in the upper mantle. It flows very slowly, so the stiff plates can ride on top.
The inner core is hotter than the outer core, but it is solid. Why?|The pressure there is so great that the metal is squeezed solid, even though the inner core is hotter.
Earth's core is made mostly of the metals iron and ___.|Earth's core is mostly iron and nickel. These heavy metals sank to the center when Earth was young and very hot.
How do scientists learn about Earth's deep layers, where no one has ever been?|No one can dig that deep, so scientists study earthquake waves. The waves bend and change speed in each layer.
Which part of Earth do we live on?|We live on the crust, Earth's thin, rocky outer layer. Compared with the whole Earth, it is thinner than an apple's skin.
Heat from deep inside Earth makes mantle rock flow in slow loops called ___.|Hot mantle rock rises, cools and sinks again in slow loops called convection currents. They help move Earth's plates.
Along the mid-ocean ridge, plates pull apart and new ___ forms.|At the mid-ocean ridge, melted rock rises into the gap as the plates pull apart, and it cools into new seafloor.
A deep ocean trench forms where one plate ___.|A deep ocean trench forms where one plate sinks under another, bending the seafloor down into a long, deep valley.
The Hawaiian Islands formed as a plate moved slowly over a ___.|At a hot spot, melted rock rises from deep below. As the plate slid over it, a chain of islands formed.
The Himalaya Mountains are still growing taller because two plates are ___.|The plate carrying India keeps pushing together with the plate carrying Asia, so the land crumples up and the Himalaya keep growing.
Earth's plates move very slowly, about as fast as ___.|Plates move a few centimeters a year, about as fast as your fingernails grow. Over a very long time, that adds up.
In East Africa, the land is slowly splitting as two plates pull apart. This makes a long ___.|When two plates pull apart, the land between them sinks and makes a long rift valley, like the one in East Africa.
Hot, melted rock rising up from the mantle can break through the crust and form a ___.|When melted rock, called magma, breaks through the crust, it builds a volcano. Once it pours out, it is called lava.
An earthquake under the ocean can push up a giant wave called a ___.|When an undersea earthquake jerks the seafloor up, it lifts the water above and starts a giant wave called a tsunami.
If you feel an earthquake indoors, what should you do?|Drop, cover and hold on keeps you low and shields your head from falling things, away from glass that may break.
The point deep underground where an earthquake begins is the ___.|The focus is the spot deep underground where the rocks first slip. The epicenter is on the surface right above it.
Most earthquakes happen when rocks along a ___ suddenly slip.|A fault is a crack where blocks of rock meet. Stress builds up until the rocks suddenly slip, and the ground shakes.
Why do people use bendable steel frames for buildings in places with many earthquakes?|Steel frames can flex, so they bend instead of breaking when the ground shakes. Stiff, brittle walls are more likely to crack.
Scientists cannot yet predict the exact day of an earthquake, but they can ___.|Most earthquakes happen along faults and plate edges, so scientists can map where earthquakes are likely and people can build safer there.`,
  'sci_storm 1': `
A huge body of air with about the same temperature and moisture all through it is called ___.|An air mass is a huge body of air that takes on the temperature and moisture of the land or sea below.
An air mass that forms over the warm Gulf of Mexico, also called the Gulf of America, is ___.|Air that sits over warm sea water picks up heat and water vapor, so that air mass is warm and humid.
The boundary where two different air masses meet is called a ___.|A front is the boundary where two different air masses meet. The weather often changes quickly as a front passes.
A cold front moves in fast. What weather often comes with it?|A fast cold front shoves warm air up quickly, which builds thunderstorms. Then cooler air moves in behind it.
When a warm front passes, the weather usually becomes ___.|At a warm front, warm air slides in to replace cooler air, so after it passes, the weather usually becomes warmer.
In winter, an air mass from northern Canada brings ___ weather.|Air over northern Canada sits on cold, snowy land far from warm seas, so it brings cold, dry weather.
Wind blows from areas of ___.|Air spreads from where it is packed tight to where it is not, so wind blows from high pressure to low pressure.
A high-pressure system usually brings ___.|In a high-pressure system, air sinks and warms, which keeps clouds from forming. So it usually brings clear, fair weather.
In a low-pressure system, air rises and cools and forms ___.|Rising air cools, and the water vapor in it condenses into tiny droplets. That is how a low-pressure system forms clouds.
A falling barometer reading often means ___.|A falling barometer means air pressure is dropping as a low moves in, so stormy weather is often coming.
Hurricanes form over ___.|Hurricanes form over warm ocean water. Warm, moist air rises from the sea and gives the storm its energy.
Why does a hurricane get weaker when it moves over land?|Over land, a hurricane loses its supply of warm, moist air from the ocean, so it runs low on energy and weakens.
The calm center of a hurricane is called the ___.|The eye is the calm center of a hurricane. Air sinks there and skies can clear, while the strongest winds circle it.
A spinning column of air that reaches from a thunderstorm down to the ground is a ___.|A tornado is a spinning column of air reaching from a thunderstorm down to the ground. It is narrow but very strong.
You see lightning and count 10 seconds before the thunder. About how far away is the storm?|Sound travels about a mile in five seconds, so 10 seconds before the thunder means the storm is about 2 miles away.
Scientists who study and forecast the weather are called ___.|Meteorologists study the air and forecast the weather. Geologists study rocks, astronomers study space, and botanists study plants.
A blizzard is a storm with strong winds and ___.|A blizzard brings strong winds and lots of blowing snow, so it becomes very hard to see far.
Over most of the United States, weather usually moves from ___.|Winds high above most of the United States blow from west to east, and they carry the weather along that way too.
The jet stream is a band of very fast wind ___.|The jet stream is a band of very fast wind high up in the atmosphere. It helps steer storms across the country.
On a sunny afternoon at the beach, a cool wind often blows from the sea toward the land. Why?|The land heats up faster than the water, so warm air rises over the land and cooler sea air flows in.
Moist air rises up the side of a tall mountain and drops rain. The other side of the mountain is often ___.|The air drops its rain rising up one side, so the far side is often dry. This is called a rain shadow.
A warm ocean current called the Gulf Stream flows up the East Coast and across the Atlantic. It makes the places it passes ___.|The Gulf Stream carries warm water from the south and warms the air above, so places it passes are milder in winter.`,
  'sci_wres 1': `
All the land that drains into one river or lake is called a ___.|A watershed is all the land that drains into one river or lake. Rain falling anywhere on it ends up there.
Rain soaks into the ground and fills spaces in rock and sand. This water is called ___.|Rain that soaks in and fills spaces in rock and sand is groundwater. Water that flows over the surface is runoff.
A layer of rock or sand underground that holds lots of water is called ___.|An aquifer is underground rock or sand full of tiny spaces that hold water. Wells pump water up from aquifers.
Most of the fresh water on Earth is frozen in ___.|About two thirds of Earth's fresh water is frozen in glaciers and ice caps, mostly in Antarctica and Greenland.
About how much of Earth's water is fresh water?|Almost all of Earth's water is salty ocean. Only 3 percent or less is fresh, and most of that is frozen.
Pollution dumped into a stream far upstream can harm people who live ___.|Water carries pollution along as it flows, so waste dumped upstream can harm people who live downstream.
People pump water out of an aquifer faster than rain can refill it. The water table will ___.|If water is pumped out faster than rain can refill the aquifer, the water table will drop, and wells may run dry.
Oil and natural gas formed from tiny ocean plants and animals buried long ago. So they are often found where ___.|Oil and gas come from sea life buried long ago, so they are found where ancient seas once were, even under deserts.
Why do some countries have lots of oil while others have almost none?|Oil formed only where conditions were right: lots of buried sea life, plus heat and pressure for a very long time.
Rich farm soil is often found near rivers because floods leave behind ___.|When rivers flood, they spread fresh mud full of nutrients over the land. That rich soil helps crops grow well.
Metal ores, like iron and copper, are dug out of the ground in a ___.|Metal ores are rocks that hold metal, so they are dug out of the ground in a mine, not pumped from wells.
A resource that people use faster than nature can replace it will ___.|If people use a resource faster than nature can replace it, the supply shrinks until it will run low or run out.
Wind farms are often built on open plains and coasts because ___.|Open plains and coasts have few hills or trees to block the wind, so the wind is strong and steady there.
Fertilizer washing off farms into a lake can cause ___.|Fertilizer feeds algae too, so too much algae grows. When it dies and rots, it can use up the oxygen fish need.
Cutting down a whole forest on a hillside can lead to ___.|Tree roots hold soil in place. Without them, rain washes the soil down the hill, causing more soil erosion.
Which choice helps protect a river's water?|Storm drains often flow straight into rivers without cleaning, so keeping chemicals out of storm drains helps protect the water.
Farmers plant rows across a slope, not up and down it, to ___.|Rows across a slope act like little walls. They slow water and save soil, so rain cannot race downhill carrying it off.
A city's treatment plant takes in river water and ___.|A treatment plant lets dirt settle, filters the water and kills germs. It cleans river water so it is safe to drink.
Planting new trees where a forest was cut down is called ___.|Re- means again, so reforestation means planting new trees to grow a forest again where one was cut down.
A city builds bike lanes and better buses. This helps ___.|When more people bike or ride the bus, fewer cars burn gasoline, and that helps cut air pollution from cars.`,
  'civ_river 1': `
The name Mesopotamia means "the land between the ___."|Mesopotamia comes from Greek words meaning the land between the rivers. It lay between the Tigris and the Euphrates.
Mesopotamia grew up between which two rivers?|Mesopotamia grew up between the Tigris and the Euphrates, two rivers in what is now Iraq. Their water let farmers grow crops.
Ancient Egypt grew up along the ___ River.|Ancient Egypt grew up along the Nile River. Most of Egypt is desert, so people lived close to its water.
Every year the Nile flooded and left behind ___.|Each yearly flood spread rich, dark soil over the riverbanks. Farmers planted in it once the water went down.
Early Chinese civilization began along the Yellow River, also called the ___.|Huang He means Yellow River in Chinese. Its water carries yellow silt, which gives the river its color and its name.
Why did early farmers dig canals from rivers?|Canals carried river water to bring water to their fields, so crops could grow even far from the river.
The ancient cities of Harappa and Mohenjo-daro were along the ___ River.|Harappa and Mohenjo-daro were cities of the Indus River valley, in what is now Pakistan. The river watered their farms.
The Yellow River was sometimes called "China's Sorrow" because ___.|The Yellow River flooded often and sometimes changed course. Its floods could destroy farms and towns, so it was called China's Sorrow.
The people of Sumer, in Mesopotamia, wrote by pressing marks into wet clay. This writing is called ___.|Cuneiform means wedge-shaped. Sumerian writers pressed a cut reed into wet clay, making little wedge marks that hardened as it dried.
Ancient Egyptians wrote with picture signs called ___.|Hieroglyphs were picture signs. Some stood for whole words and others for sounds, so Egyptians could write down anything.
Egyptians wrote on sheets made from a reed plant called ___.|Papyrus is a reed that grew along the Nile. Egyptians pressed its stems into sheets, and our word paper comes from papyrus.
Hammurabi, a king of Babylon, is famous for writing down a set of ___.|Hammurabi had his laws carved in stone for people to see. Written laws meant everyone could know the same rules.
Which invention from ancient Mesopotamia helped carts and potters?|The wheel was invented in ancient Mesopotamia. Potters spun clay on wheels, and wheels on carts made heavy loads easier to move.
Why did early people begin to write?|Early people began to write to keep records of crops, trade and laws. Writing held more than anyone could remember.
The great pyramids of Egypt were built as ___.|The great pyramids were built as tombs for pharaohs. Their huge size showed how powerful these rulers were.
A ruler of ancient Egypt was called a ___.|A pharaoh was a ruler of ancient Egypt. Pharaohs led the government, collected taxes and ordered great building projects.
When farmers grew more food than they needed, they had a ___.|A surplus is extra, more than people need. With surplus food, farmers could store it or trade it for other goods.
Because not everyone had to farm, some people could work as ___.|Surplus food meant not everyone had to farm, so some people could work as potters, weavers and traders.
Having different people do different jobs is called ___.|Specialization means people do different jobs and grow skilled at one thing. Then they trade for what they do not make.
Early cities built walls around them mostly for ___.|Thick walls kept out raiders and wild animals, so early cities built walls around them mostly for protection.
The streets of Mohenjo-daro were laid out in a grid, and many houses had ___.|Mohenjo-daro had covered drains along its streets, and many houses had drains for waste water. It was very well planned.
People in Mesopotamia built tall stepped towers of mud brick called ___.|Ziggurats were tall stepped towers at the center of Mesopotamian cities. Their mud bricks were made from river clay.`,
  'civ_class 1': `
Ancient Greece was made up of many independent ___.|Mountains and seas split Greece into small areas, so it grew into many independent city-states, each with its own government.
In Athens, citizens voted on laws themselves. This was an early form of ___.|Democracy means rule by the people. In Athens, citizens voted on laws themselves, an early form of democracy.
In ancient Athens, who could vote?|In Athens, only free men who were citizens could vote. Women, enslaved people and people from other places could not.
The Olympic Games began in ancient ___.|The Olympic Games began in ancient Greece, at Olympia. Athletes from many city-states came to run, wrestle and race.
Sparta was a Greek city-state known for its strong ___.|Sparta trained its boys to be soldiers from a young age, so it was known for its strong army.
Greek thinkers like Socrates asked questions to search for truth. They are called ___.|Philosopher means lover of wisdom in Greek. Philosophers like Socrates asked questions to search for truth.
Many English words, like "telephone" and "geography", come from ___ words.|Tele means far and phone means sound in Greek, so telephone comes from Greek words. Geo, in geography, means earth.
Before it had emperors, Rome was a republic. In a republic, citizens ___.|In a republic, citizens elect leaders to make decisions for them. The United States is a republic too.
The Roman Senate was a group of leaders who ___.|The Roman Senate was a group of leaders who advised and helped make laws. Our word senate comes from it.
Romans built stone channels called ___ to carry water to their cities.|Aqueducts were stone channels that sloped gently downhill, so gravity carried water from far away into Roman cities.
The language of ancient Rome was ___.|The language of ancient Rome was Latin. Spanish, French and Italian grew from it, and English borrowed many Latin words.
Roman roads were so well built that ___.|Romans built roads in deep layers of stone and gravel, so some are still used today, about two thousand years later.
The Romans were skilled builders who used arches and ___.|Roman concrete was made with volcanic ash, which made it very strong. With arches and concrete, Romans built bridges, domes and aqueducts.
Many English words come from Latin. Which English word comes from the Latin word "aqua," meaning water?|Aqua means water, and an aquarium is a tank of water for fish. So aquarium comes from the Latin word aqua.
Paper was first made in ancient ___.|Paper was first made in ancient China, from plant fibers and rags beaten into pulp and dried in thin sheets.
The Silk Road was a set of routes for ___.|The Silk Road was a set of routes for trade between China and the West. Silk, spices and ideas traveled along it.
The Great Wall of China was built mainly to ___.|The Great Wall was built mainly to protect against invaders from the north. Guards in its towers watched for raiders.
Silk is a soft cloth made from the threads of ___.|Silkworms spin cocoons from one long, fine thread. Workers unwind silkworm cocoons and weave the thread into soft silk cloth.
The Chinese thinker Confucius taught that people should ___.|Confucius, a Chinese thinker, taught that people should respect their families and act kindly, so homes and towns would be peaceful.
A family of rulers in China, like the Han, was called a ___.|A dynasty is a family of rulers, with power passed from parent to child. The Han dynasty ruled China about 400 years.`
};
// geo_us 1, the rows built from tables: [question pattern, the slot its answer fills, why template]
const DWHY_P = [
  ['What is the capital of {state}?', 'capital', '{capital} is the capital of {state}. That is the city where the state\'s leaders meet to make its laws.'],
  ['{capital} is the capital of which state?', 'state', '{capital} is the capital of {state}, so {state}\'s leaders meet in {capital} to make the state\'s laws.'],
  ['Which region of the United States is {state} in?', 'region', '{state} is in {where} of the country, so it belongs to the {region} region.'],
  ['Which state shares a border with {state}?', 'neighbor', '{neighbor} and {state} are neighbors. On a map, they touch along a shared border line.']
];
// {where} of the regions template, by region
const DWHY_W = {Northeast: 'the northeast corner', Southeast: 'the southeast corner', Midwest: 'the north-central part', Southwest: 'the southwest part', West: 'the far west'};
let DWHYX = null; // 'skill level|question' -> line, made at the first call
function DWHY(id, it, q) {
  const k = id + ' ' + it.lv, f = it.form || 'choice';
  if (!DWHY_T[k] || q.kind != 'choice' || f != 'choice' && f != 'wide') return;
  if (!DWHYX) { DWHYX = {}; for (const s in DWHY_T) for (const r of DWHY_T[s].trim().split('\n')) { const i = r.indexOf('|'); DWHYX[s + '|' + r.slice(0, i)] = r.slice(i + 1); } }
  let w = DWHYX[k + '|' + it.q] || DWHYX[k + '|' + it.q + '#' + it.a];
  if (!w && k == 'geo_us 1') for (const [p, s, t] of DWHY_P) {
    const n = [], m = new RegExp('^' + p.replace(/[.?]/g, '\\$&').replace(/\{(\w+)\}/g, (_, x) => (n.push(x), '(.+)')) + '$').exec(it.q);
    if (!m) continue;
    const v = {[s]: it.a};
    n.forEach((x, i) => { v[x] = m[i + 1]; });
    v.where = DWHY_W[v.region];
    w = t.replace(/\{(\w+)\}/g, (_, x) => v[x]);
    break;
  }
  if (w) { q.after = w; q.aw = Math.max(0, w.split(' ').length * 400 - 1500); } // about 0.4 s a word at the voice's rate (.88)
}

var TEACHES_VER='v203'; // last line: the whole file ran (checked by dataReady() before the app starts)
