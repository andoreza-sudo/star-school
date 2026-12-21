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
