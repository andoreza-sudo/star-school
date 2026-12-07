/* ---------- HERO-XGAME (owner ask 2026-12-07: cross-game features): prizes earned by skill, daily challenges, the collection book ----------
   Its own lazy part, xgame (tools/build.py PARTS; GAME_PARTS loads it last, with the Game Room), so start-up carries none of it.
   Everything lives in the Game Room: under the game-time ticket a strip with today's challenges and the way into the book.
   1. Prizes (XG_FAIR, the stamps): unlocked by the stars the six games give for SKILL (each game's own stars by skill: Hill Climb's
      stages, Sky Hop's courses, Block Builder's challenges, Star Rally's tracks, Snack Stand's places, Art Challenge's levels). Stars
      are finite and never drop, so a prize is a milestone, never a purchase: nothing is spent, there is no new currency, nothing can be
      ground out by replaying (a replay earns no star already won), and nothing comes from time spent. Two kinds:
      - the fair's decorations (XG_FAIR): a total of stars AND stars in a number of different games (variety, not one game over and
        over). They stand in the Game Room's fair (GH.scene), so a child sees them every visit.
      - stamps: three per game (copper, silver, gold) at that game's stars (XG_TIERS of its most).
      Unlocks are worked out from the games' saves each time (xgUnlocked); the save keeps only which ones the child has seen (the
      unlock moment shows each once).
   2. Daily challenges (xgDraw, pure): 2 (Pre-K, K) or 3 a day from the local date, the child's name and grade (no server), each a
      game and the skill to show in ONE play of any of its levels: 1 pass a level, 2 or 4 that game's skill star, 7 all three stars.
      Kinds fit the grade and the game's help level as it is when the day is drawn: the first is always a pass; a skill star next; the
      third (1st grade up) is three stars only for a child with No or Little help in that game, else the other skill star. The list
      is kept for the day (S.xg.d), so it never changes under the child. The games tell xgRun(game, bits) the stars a play earned.
      All of the day's challenges done: one sticker (award(), the app's sticker book: an existing reward, once a day).
   3. The streak is forgiving: a day counts with ANY one challenge done; the learning streak's rule (STRK.calc) forgives a missed day
      once a week, and the book shows the days done in all, which never goes down.
   4. The collection book (XG.book): Prizes (what is next and how to earn it, every decoration and stamp, silhouettes for the ones to
      come), Games (each game's stars, levels passed, levels with three stars, a best), Days (the streak, the last 14 days).
   Save: S.xg = {d: {k day, c: [[game, bits]...], m done mask, s mask already celebrated, st sticker given}, days: {day: n done}, best,
   seen: {prizeId: 1}}. xgS() drops anything bad and keeps the rest (an old save has none: nothing breaks). */

/* ---- words: the new sentences wait for the owner (XG_W1 off: only words the app already has, and pictures) ----
   Preview: ?xgwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play app or
   on app.whistlestoplearning.com (xgW1Preview, as rlW2Preview in 63d-rally-play.js). Pre-K and K see pictures only either way. */
var XG_W1 = false;
const XG_WT = {
  today: "Today's challenges", book: 'Collection book', prizes: 'Prizes', days: 'Days', next: 'Next prize',
  more: n => `${n} more star${n == 1 ? '' : 's'} to the next prize`,
  howStars: n => `Earn ${n} more star${n == 1 ? '' : 's'} in any game.`, howGames: n => `Earn stars in ${n} more game${n == 1 ? '' : 's'}.`,
  newPrize: 'A new prize!', allDone: 'All done today! Here is a sticker.', streak: 'days in a row', total: 'challenge days',
  fair: 'For the fair', stamps: 'Stamps', perfect: 'levels with 3 stars', passed: 'levels passed',
  dayHow: 'Do one challenge a day. A missed day is OK!',
  hill: ['Finish a stage.', 'Find the three hidden stars on a stage.', 'Beat the target time on a stage.', 'Get 3 stars on a stage.'],
  hop: ['Reach the flag.', 'Find all three gems on a course.', 'Beat the target time on a course.', 'Get 3 stars on a course.'],
  blocks: ['Pass a challenge.', 'Get the gem in a challenge.', 'Pass a challenge with few blocks.', 'Get 3 stars on a challenge.'],
  rally: ['Finish on the podium.', 'Have a clean race.', 'Beat the clock in a race.', 'Get 3 stars in a race.'],
  snack: ['Keep the stand open to the end.', 'Have a day with few mistakes.', 'Give fast service all day.', 'Get 3 stars in a day.'],
  art: ['Pass a level.', 'Get every square right.', 'Pass a level with no peeking.', 'Get 3 stars on a level.'],
  deco: { flowers: 'Flower bed', lanterns: 'Lanterns', kite: 'Kite', fountain: 'Fountain', carousel: 'Carousel', train: 'Little train', arch: 'Star arch', fireworks: 'Fireworks' },
  tier: ['Copper stamp', 'Silver stamp', 'Gold stamp'],
};
function xgW1Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]xgwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && xgW1Preview(location, typeof PLAY != 'undefined' && PLAY.on)) XG_W1 = true; } catch (e) {}
const xgYoung = () => (S.grade == null ? 0 : +S.grade) <= 0; // Pre-K (-1) and K (0): pictures only, big targets
const xgWords = () => XG_W1 && !xgYoung();

/* ---- the six games: what the book and the challenges read from each one's own save (each reader is guarded: a game whose part or
   save is missing counts 0). stars: its stars by skill; max: the most; bits: each level's star bits; help: its help level now
   (0 No help ... 3 Most help); best: [icon, number] or null ---- */
const xgTry = (f, d) => { try { const v = f(); return v == null || (typeof v == 'number' && !isFinite(v)) ? d : v; } catch (e) { return d; } };
const xgVals = o => (o && typeof o == 'object' && !Array.isArray(o) ? Object.values(o) : []).map(v => Math.max(0, Math.min(7, Math.floor(+v || 0))));
const xgB3 = v => (v & 1) + (v >> 1 & 1) + (v >> 2 & 1);
const XG_AD = {
  hill: { n: () => HC_ST.length * HC_SPW, max: () => hcMax(), stars: () => Math.min(hcMax(), hcKey()), bits: () => xgVals(garageS().st), help: () => hcAsLevel(), icon: ['check-circle', 'sparkle', 'timer'] },
  hop: { n: () => HOP_COURSES.length, max: () => HOP_COURSES.length * 3, stars: () => hopStarsAll(hopPeek()),
    bits: () => { const r = hopPeek(); return xgVals(r.rv === 2 ? r.sk : r.stars); }, help: () => hopAsLevel(), icon: ['check-circle', 'sparkle', 'timer'] },
  blocks: { n: () => BBC_IDS.length, max: () => BBC_IDS.length * 3, stars: () => xgVals(bbcS().cx).reduce((a, v) => a + xgB3(v), 0),
    bits: () => xgVals(bbcS().cx), help: () => bbcAs(), icon: ['check-circle', 'sparkle', 'blocks'] },
  rally: { n: () => RL_ALL.length, max: () => RL_ALL.length * 3, stars: () => rlStarsAll(), bits: () => xgVals(rlPeek().sk), help: () => rlAsLevel(), icon: ['trophy', 'heart', 'timer'] },
  snack: { n: () => SN_PLACES.length, max: () => SN_PLACES.length * 3, stars: () => snStarsAll(), bits: () => xgVals(snPeek().sk), help: () => snAsLevel(), icon: ['check-circle', 'heart', 'timer'],
    best: () => { const b = Math.max(0, ...xgVals0(snPeek().bd)); return b ? ['coin', b] : null; } },
  art: { n: () => ACH_N, max: () => ACH_N * 3, stars: () => Math.min(ACH_N * 3, ['0', '1', '2', '3'].reduce((a, g) => a + achStars(g), 0)),
    bits: () => achS().g[achGvOf(S.grade)].s.slice(), help: () => achAsLevel(), icon: ['check-circle', 'target', 'eye'] },
};
const xgVals0 = o => (o && typeof o == 'object' && !Array.isArray(o) ? Object.values(o) : []).map(v => Math.max(0, Math.floor(+v || 0)));
const XG_IDS = Object.keys(XG_AD);
const xgGame = id => (typeof GH != 'undefined' && GH.get(id)) || null;
// one game's numbers now (all zero when it cannot be read)
function xgInfo(id) {
  const A = XG_AD[id], bits = xgTry(A.bits, []);
  const max = xgTry(A.max, 0);
  return { id, max, stars: Math.max(0, Math.min(max, xgTry(A.stars, 0))), n: xgTry(A.n, bits.length), passed: bits.filter(v => v & 1).length,
    three: bits.filter(v => v == 7).length, help: Math.max(0, Math.min(3, xgTry(A.help, 3))), best: A.best ? xgTry(A.best, null) : null };
}
const xgAll = () => XG_IDS.filter(xgGame).map(xgInfo);

/* ---- prizes: the fair's decorations [id, total stars, stars in this many games] and each game's three stamps ---- */
const XG_FAIR = [['flowers', 3, 1], ['lanterns', 8, 1], ['kite', 15, 2], ['fountain', 25, 3], ['carousel', 40, 3], ['train', 60, 4], ['arch', 90, 5], ['fireworks', 130, 6]];
const XG_TIERS = [0, .3, .65]; // a stamp at 3 stars, then at this share of the game's most (rounded up)
const xgTierNeed = (max, t) => (t == 0 ? 3 : Math.max(3 + t * 3, Math.ceil(max * XG_TIERS[t])));
// pure: the prizes a set of game infos opens. -> [{id, k: 'fair' | 'stamp', g (game), t (tier), need, have, needG, haveG, open}]
function xgPrizes(infos) {
  const tot = infos.reduce((a, i) => a + i.stars, 0), ng = infos.filter(i => i.stars > 0).length, out = [];
  for (const [id, need, needG] of XG_FAIR) out.push({ id: 'f:' + id, k: 'fair', d: id, need, have: tot, needG, haveG: ng, open: tot >= need && ng >= needG });
  for (const i of infos) for (let t = 0; t < 3; t++) { const need = xgTierNeed(i.max, t); out.push({ id: 's:' + i.id + t, k: 'stamp', g: i.id, t, need, have: i.stars, needG: 0, haveG: 0, open: i.max > 0 && i.stars >= need }); }
  return out;
}
// the next decoration to earn and how far it is (null when all are open)
function xgNext(pr) {
  const f = pr.find(p => p.k == 'fair' && !p.open);
  if (!f) return null;
  return Object.assign({ moreS: Math.max(0, f.need - f.have), moreG: Math.max(0, f.needG - f.haveG), v: Math.min(1, f.have / f.need, f.needG ? f.haveG / f.needG : 1) }, f);
}

/* ---- the save ---- */
const xgN = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
const xgDayOk = k => typeof k == 'string' && /^\d{4}-\d{1,2}-\d{1,2}$/.test(k) && STRK.idx(k) >= 0;
function xgS() {
  const r = S.xg = S.xg && typeof S.xg == 'object' && !Array.isArray(S.xg) ? S.xg : {};
  const d = r.d && typeof r.d == 'object' && !Array.isArray(r.d) ? r.d : null;
  const c = d && Array.isArray(d.c) ? d.c.filter(x => Array.isArray(x) && XG_AD[x[0]] && [1, 2, 4, 7].includes(x[1])).slice(0, 3).map(x => [x[0], x[1]]) : [];
  if (d && xgDayOk(d.k) && c.length) {
    const all = (1 << c.length) - 1;
    r.d = { k: d.k, c, m: xgN(d.m, 0, all), s: xgN(d.s, 0, all) };
    if (typeof d.st == 'string' && d.st.length <= 16) r.d.st = d.st;
    r.d.s &= r.d.m;
  } else delete r.d;
  const days = r.days && typeof r.days == 'object' && !Array.isArray(r.days) ? r.days : {};
  r.days = {};
  const t = STRK.idx(today());
  for (const k in days) if (xgDayOk(k) && STRK.idx(k) > t - STRK.KEEP && STRK.idx(k) <= t && xgN(days[k], 0, 3) > 0) r.days[k] = xgN(days[k], 0, 3);
  r.tot = Math.max(xgN(r.tot, 0, 1e5), Object.keys(r.days).length); // days with a challenge done, in all (kept past the 120 days)
  r.best = xgN(r.best, 0, 1e5);
  const seen = r.seen && typeof r.seen == 'object' && !Array.isArray(r.seen) ? r.seen : {};
  r.seen = {};
  for (const k in seen) if (/^(f:[a-z]+|s:[a-z]+[0-2])$/.test(k) && seen[k]) r.seen[k] = 1;
  return r;
}

/* ---- the daily draw (pure): key the day, who 'name|grade', games [{id, help}] the open games. -> [[game, bits]] ---- */
function xgHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function xgRng(seed) { let a = seed || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function xgDraw(key, who, grade, games) {
  if (!games.length) return [];
  const R = xgRng(xgHash(key + '|' + who)), g = games.slice(), n = Math.min(+grade <= 0 ? 2 : 3, g.length);
  for (let i = g.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [g[i], g[j]] = [g[j], g[i]]; }
  const sk = R() < .5 ? [2, 4] : [4, 2], out = [];
  for (let i = 0; i < n; i++) {
    const h = g[i].help;
    out.push([g[i].id, i == 0 ? 1 : i == 1 ? sk[0] : h <= 1 ? 7 : sk[1]]);
  }
  return out;
}
// today's challenges (drawn once a day and kept)
function xgToday() {
  const r = xgS(), k = today();
  if (!r.d || r.d.k !== k) {
    const games = XG_IDS.filter(id => { const g = xgGame(id); return g && !(g.lock && xgTry(() => g.lock(), '')); }).map(id => ({ id, help: xgInfo(id).help }));
    const c = xgDraw(k, String(S.name || '') + '|' + (S.grade == null ? 0 : +S.grade), S.grade == null ? 0 : +S.grade, games);
    if (c.length) { r.d = { k, c, m: 0, s: 0 }; save(); } else delete r.d;
  }
  return r.d || null;
}
const xgDoneN = d => (d ? d.c.filter((_, i) => d.m >> i & 1).length : 0);
const xgStreak = (r = xgS()) => STRK.calc(r.days, today());

/* ---- the games call this when a play is banked: game id, the stars (bits) that play earned. Never throws. ---- */
function xgRun(game, bits) {
  try {
    bits = xgN(bits, 0, 7);
    if (!XG_AD[game] || !bits) return;
    const d = xgToday();
    if (!d) return;
    let hit = 0;
    d.c.forEach(([g, b], i) => { if (g == game && (bits & b) == b && !(d.m >> i & 1)) { d.m |= 1 << i; hit++; } });
    if (!hit) return;
    const r = xgS(), n = xgDoneN(r.d);
    r.days[r.d.k] = n;
    r.tot = Math.max(r.tot, Object.keys(r.days).length);
    r.best = Math.max(r.best, xgStreak(r).count);
    if (n == r.d.c.length && !r.d.st) { const a = award(); r.d.st = a.s; } // the day's set done: one sticker, once a day
    save();
  } catch (e) { try { logErr('xgame: ' + e.message); } catch (e2) {} }
}

/* ---- pictures ---- */
const xgSvg = (vb, body, cls, label) => `<svg class="art ${cls}" viewBox="${vb}" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;
const xgDecoSvg = (id, cls = '', label = '') => xgSvg('-55 -110 110 116', XG_DECO[id] ? XG_DECO[id]() : '', 'xg-dart ' + cls, label);
const xgStampSvg = (g, t, cls = '', label = '') => xgSvg('0 0 64 64', xgStampArt(g, t), 'xg-sart ' + cls, label);
const xgPrizeSvg = (p, label) => (p.k == 'fair' ? xgDecoSvg(p.d, p.open ? '' : 'xg-sil', label) : xgStampSvg(p.g, p.t, p.open ? '' : 'xg-sil', label));
const xgPrizeName = p => (p.k == 'fair' ? XG_WT.deco[p.d] : (xgGame(p.g) ? xgGame(p.g).name + ': ' : '') + XG_WT.tier[p.t]);
// the label of a prize: its name with the words on, else the stars it needs (words the app has)
const xgPrizeLab = p => (xgWords() ? xgPrizeName(p) : `${p.need} stars`);
// the skill of a challenge as pictures: the game's icon for that star, or three stars
function xgSkill(g, b, sz = 26) {
  if (b == 7) return `<span class="xg-sk3">${ico('star', sz)}${ico('star', sz)}${ico('star', sz)}</span>`;
  if (b == 1) return `<span class="xg-sk3">${ico('star', sz)}</span>`; // pass a level: its first star
  const A = XG_AD[g];
  return `<span class="xg-sk">${ico(A.icon[b == 1 ? 0 : b == 2 ? 1 : 2], sz)}</span>`;
}
const xgChLine = (g, b) => XG_WT[g][b == 1 ? 0 : b == 2 ? 1 : b == 4 ? 2 : 3];
const xgChLab = (g, b, done) => { const G = xgGame(g), nm = G ? G.name : g; return (xgWords() ? nm + ': ' + xgChLine(g, b) : nm + ', ' + (b == 7 ? '3 stars' : b == 1 ? '1 star' : '1 star')) + (done ? ', done' : ''); };

/* ---- the Game Room: the strip under the ticket, the decorations in the fair, the unlock moment ---- */
const XG = {
  tab: 'prize',
  // the strip: today's challenges (a tap opens that game) and the book's button with the next prize
  stripHTML() {
    const d = xgToday(), y = xgYoung(), w = xgWords(), all = xgAll(), pr = xgPrizes(all), nx = xgNext(pr), st = xgStreak();
    const tiles = d ? d.c.map(([g, b], i) => {
      const done = d.m >> i & 1, fresh = done && !(d.s >> i & 1), G = xgGame(g);
      return `<button class="xg-ch${done ? ' done' : ''}${fresh ? ' pop' : ''}" data-xg="${esc(g)}" aria-label="${esc(xgChLab(g, b, done))}">` +
        `<span class="xg-chp" style="${G ? GH.sky(G) : ''}">${GH.pic(g)}</span><span class="xg-chs">${xgSkill(g, b)}</span>` +
        (w ? `<span class="xg-cht">${esc(xgChLine(g, b))}</span>` : '') +
        `<span class="xg-chk" aria-hidden="true">${ico(done ? 'check' : 'play', 22)}</span></button>`;
    }).join('') : '';
    const gift = d && d.st ? `<span class="xg-gift" role="img" aria-label="${esc(w ? XG_WT.allDone : 'Sticker')}">${stkPic(d.st)}</span>` : '';
    const book = `<button class="xg-bookb" id="xgbook" aria-label="${esc(w ? XG_WT.book : 'Stars')}">` +
      `<span class="xg-bkn">${nx ? xgDecoSvg(nx.d, 'xg-sil') : xgDecoSvg('fireworks')}</span>` +
      `<span class="xg-bkt">${w ? `<b>${esc(XG_WT.book)}</b>` : ''}<span class="xg-bks">${ico('star', 24)}<b>${pr.length ? all.reduce((a, i) => a + i.stars, 0) : 0}</b>` +
      (nx ? `<span>/ ${nx.need}</span>` : '') + `</span>${nx ? UI.meter(nx.v, { kind: 'grow', p: 'play' }) : ''}` +
      (w && nx && nx.moreS ? `<span class="xg-bkm">${esc(XG_WT.more(nx.moreS))}</span>` : '') + `</span><span class="xg-bki" aria-hidden="true">${ico('sticker-book', 30)}</span></button>`;
    return `<section class="xg-strip${y ? ' xg-y' : ''}" aria-label="${esc(w ? XG_WT.today : 'Today')}">` +
      `<div class="xg-day"><h2>${ico('calendar', 26)}<span>${esc(w ? XG_WT.today : 'Today')}</span>` +
      (st.count ? `<span class="xg-stk" role="img" aria-label="${esc(st.count + ' ' + (w ? XG_WT.streak : 'Days'))}">${ico('flame', 22)}<b>${st.count}</b></span>` : '') + `</h2>` +
      `<div class="xg-tiles n${d ? d.c.length : 0}">${tiles}${gift}</div></div>${book}</section>`;
  },
  // called after GH.hub() has drawn: the strip goes under the line about game time; the moments follow
  hubAdd() {
    const why = typeof document != 'undefined' && document.querySelector ? document.querySelector('.gh-why') : null;
    if (!why || !why.insertAdjacentHTML) return;
    why.insertAdjacentHTML('afterend', XG.stripHTML());
    for (const b of document.querySelectorAll('.xg-ch[data-xg]')) b.onclick = () => {
      const g = xgGame(b.dataset.xg), why2 = g && g.lock ? g.lock() : '';
      if (!g) return;
      if (why2) { SFX.wrong(); fbSay(why2, 'warn long', 2600); return; }
      SFX.whoosh(); g.open();
    };
    const bk = document.getElementById('xgbook');
    if (bk) bk.onclick = () => { SFX.pop(2); XG.book(); };
    const r = xgS(), d = r.d;
    if (d && d.m & ~d.s) { d.s = d.m; save(); SFX.chime(); }
    XG.moment();
  },
  // the unlock moment: prizes opened and not seen yet (at most 4 drawn), shown once over the Game Room
  moment() {
    const r = xgS(), fresh = xgPrizes(xgAll()).filter(p => p.open && !r.seen[p.id]);
    if (!fresh.length || document.querySelector('.xg-ovl')) return null;
    for (const p of fresh) r.seen[p.id] = 1;
    save();
    const w = xgWords(), show = fresh.slice(0, 4), el = document.createElement('div');
    el.className = 'ovl rw-ovl xg-ovl';
    el.innerHTML = `<div class="rw-card xg-mcard rw-growc" role="dialog" aria-modal="true" aria-label="${esc(w ? XG_WT.newPrize : 'New!')}">${RW.rays()}` +
      `<h1>${ico('gift', 32)}<span>${esc(w ? XG_WT.newPrize : 'New!')}</span></h1><div class="xg-mpics n${show.length}">` +
      show.map(p => `<figure class="xg-mfig">${xgPrizeSvg(p, xgWords() ? xgPrizeName(p) : 'Prize')}${w ? `<figcaption>${esc(xgPrizeName(p))}</figcaption>` : ''}</figure>`).join('') +
      `</div>${fresh.length > show.length ? `<p class="xg-mmore">+${fresh.length - show.length}</p>` : ''}` +
      `<div class="rw-acts">${UI.btn('Got it!', { kind: 'primary', size: 'lg', icon: 'check', id: 'xgok' })}</div></div>`;
    document.body.appendChild(el);
    try { RW.burst(el.firstChild, 24); } catch (e) {}
    SFX.fanfare();
    const ok = el.querySelector('#xgok');
    ok.onclick = () => { SFX.pop(2); el.remove(); };
    el.addEventListener('keydown', e => { if (e.key == 'Escape') el.remove(); });
    setTimeout(() => { try { ok.focus(); } catch (e) {} }, 50);
    if (S.voice && w) say(XG_WT.newPrize);
    return el;
  },
  // the decorations the child has opened, in the fair (GH.scene's frame)
  fairSVG() {
    const pr = xgPrizes(xgAll());
    return pr.filter(p => p.k == 'fair' && p.open).map(p => { const [x, y, s] = XG_DECO_AT[p.d]; return `<g transform="translate(${x} ${y}) scale(${s})">${XG_DECO[p.d]()}</g>`; }).join('');
  },

  /* ---- the collection book ---- */
  book(tab) {
    if (tab) XG.tab = tab;
    const t = XG.tab, y = xgYoung(), w = xgWords(), all = xgAll(), pr = xgPrizes(all), nx = xgNext(pr);
    const tabs = [['prize', 'gift', w ? XG_WT.prizes : 'Prize'], ['games', 'gamepad', 'Games'], ['days', 'calendar', w ? XG_WT.days : 'Days']].map(([k, ic, l]) =>
      `<button class="btn sm tab xg-tab${k == t ? ' on' : ''}" data-xt="${k}" aria-pressed="${k == t}"${y ? ` aria-label="${esc(l)}"` : ''}>${ico(ic, y ? 40 : 26)}${y ? '' : `<span>${esc(l)}</span>`}</button>`).join('');
    let body = '';
    if (t == 'prize') body = XG.prizeHTML(pr, nx, all);
    else if (t == 'games') body = XG.gamesHTML(all);
    else body = XG.daysHTML();
    const tot = all.reduce((a, i) => a + i.stars, 0), most = all.reduce((a, i) => a + i.max, 0);
    view(`<div class="xg-book${y ? ' xg-y' : ''}"><div class="top tbar gh-top gh-mtop s-play">${UI.ibtn('back', 'Back', { size: 'sm', id: 'back' })}` +
      `<div class="ttl gh-ttl"><span class="gh-tb">${ico('gamepad', 24)}</span><span class="gh-tt"><span class="gh-gn">Game Room</span></span></div>` +
      `${UI.chip('star', tot, { aria: tot + ' of ' + most + ' stars' })}</div>` +
      `<div class="scroll xg-scroll"><h1 class="xg-h1">${ico('sticker-book', 32)}<span>${esc(w ? XG_WT.book : 'Stars')}</span><b>${tot} / ${most}</b></h1>` +
      `<div class="xg-tabs" role="group">${tabs}</div>${body}</div></div>`);
    NAV.bar('games');
    $('#back').onclick = () => { SFX.pop(1); GH.hub(); };
    for (const b of document.querySelectorAll('[data-xt]')) b.onclick = () => { SFX.pop(2); XG.book(b.dataset.xt); };
    for (const b of document.querySelectorAll('.xg-ch[data-xg]')) b.onclick = () => { const g = xgGame(b.dataset.xg); if (g && !(g.lock && g.lock())) { SFX.whoosh(); g.open(); } };
  },
  // what is next and how to earn it, then every decoration and every stamp (silhouettes for the ones to come)
  prizeHTML(pr, nx, all) {
    const w = xgWords();
    const next = nx ? `<section class="xg-next"><div class="xg-nxp">${xgDecoSvg(nx.d, 'xg-sil')}</div><div class="xg-nxt">` +
      (w ? `<h2>${esc(XG_WT.next)}: ${esc(XG_WT.deco[nx.d])}</h2>` : `<h2 class="xg-h2i">${ico('gift', 28)}<span>${nx.need} stars</span></h2>`) +
      `<p class="xg-need">${ico('star', 26)}<b>${nx.have}</b><span>/ ${nx.need}</span></p>` +
      `<p class="xg-need">${ico('gamepad', 26)}<b>${nx.haveG}</b><span>/ ${nx.needG}</span></p>${UI.meter(nx.v, { kind: 'grow', p: 'play', lg: true })}` +
      (w ? `<p class="xg-how">${esc(nx.moreS ? XG_WT.howStars(nx.moreS) : '')} ${esc(nx.moreG ? XG_WT.howGames(nx.moreG) : '')}</p>` : '') + `</div></section>` : '';
    const fair = pr.filter(p => p.k == 'fair').map(p => `<div class="xg-pt${p.open ? ' on' : ''}">${xgPrizeSvg(p, xgPrizeLab(p))}` +
      `<span class="xg-ptl">${p.open ? ico('check-circle', 22) : ico('star', 22)}<b>${p.open && w ? esc(XG_WT.deco[p.d]) : p.need}</b>${!p.open && p.needG > 1 ? `<span class="xg-ptg">${ico('gamepad', 20)}${p.needG}</span>` : ''}</span></div>`).join('');
    const stamps = all.map(i => { const G = xgGame(i.id);
      return `<div class="xg-srow"><span class="xg-sg" style="${GH.sky(G)}">${GH.pic(i.id)}</span><span class="xg-sn"><b>${UI.t(G.short || G.name)}</b>` +
        `<span>${ico('star', 20)}${i.stars} / ${i.max}</span></span><span class="xg-ss">` +
        [0, 1, 2].map(t => { const p = pr.find(q => q.id == 's:' + i.id + t); return `<span class="xg-st${p.open ? ' on' : ''}">${xgPrizeSvg(p, w ? xgPrizeName(p) : p.need + ' stars')}<b>${p.open ? ico('check', 18) : p.need}</b></span>`; }).join('') + '</span></div>'; }).join('');
    return next + `<section class="xg-sec"><h2>${ico('image', 26)}<span>${esc(w ? XG_WT.fair : 'Game Room')}</span></h2><div class="xg-fair">${fair}</div></section>` +
      `<section class="xg-sec"><h2>${ico('medal', 26)}<span>${esc(w ? XG_WT.stamps : 'Games')}</span></h2><div class="xg-stamps">${stamps}</div></section>`;
  },
  // each game: its stars, the levels passed and with three stars, a best
  gamesHTML(all) {
    const w = xgWords();
    return `<div class="xg-games">${all.map(i => { const G = xgGame(i.id);
      return `<section class="xg-gc"><span class="xg-gp" style="${GH.sky(G)}">${GH.pic(i.id)}</span><h2>${UI.t(G.name)}</h2>` +
        `<div class="xg-gst">${UI.stars(i.max ? Math.round(3 * i.stars / i.max) : 0, 3, 26)}<b>${i.stars} / ${i.max}</b></div><ul class="xg-gl">` +
        `<li>${ico('check-circle', 24)}<b>${i.passed} / ${i.n}</b>${w ? `<span>${esc(XG_WT.passed)}</span>` : ''}</li>` +
        `<li><span class="xg-sk3">${ico('star', 18)}${ico('star', 18)}${ico('star', 18)}</span><b>${i.three}</b>${w ? `<span>${esc(XG_WT.perfect)}</span>` : ''}</li>` +
        (i.best ? `<li>${ico(i.best[0], 24, i.best[0] == 'coin' ? 'ic-coin' : '')}<b>${i.best[1]}</b></li>` : '') + `</ul></section>`; }).join('')}</div>`;
  },
  // the streak, the days in all and the last 14 days; today's challenges again
  daysHTML() {
    const r = xgS(), w = xgWords(), st = xgStreak(r), t = STRK.idx(today()), d = xgToday();
    let cal = '';
    for (let i = 13; i >= 0; i--) {
      const k = STRK.key(t - i), n = r.days[k] || 0, rest = st.rests.includes(k);
      cal += `<span class="xg-cd${n ? ' on' : ''}${rest ? ' rest' : ''}${i == 0 ? ' now' : ''}" role="img" aria-label="${esc(k + (n ? ', ' + n : ''))}">` +
        `${n ? ico(n >= 3 || (d && i == 0 && n == d.c.length) ? 'star' : 'check', 22) : rest ? ico('heart', 18) : ''}</span>`;
    }
    const tiles = d ? d.c.map(([g, b], i) => { const done = d.m >> i & 1, G = xgGame(g);
      return `<button class="xg-ch${done ? ' done' : ''}" data-xg="${esc(g)}" aria-label="${esc(xgChLab(g, b, done))}"><span class="xg-chp" style="${G ? GH.sky(G) : ''}">${GH.pic(g)}</span>` +
        `<span class="xg-chs">${xgSkill(g, b)}</span>${w ? `<span class="xg-cht">${esc(xgChLine(g, b))}</span>` : ''}<span class="xg-chk" aria-hidden="true">${ico(done ? 'check' : 'play', 22)}</span></button>`; }).join('') : '';
    return `<section class="xg-sec xg-days"><div class="xg-big"><span role="img" aria-label="${esc(st.count + ' ' + (w ? XG_WT.streak : 'Days'))}">${ico('flame', 40)}<b>${st.count}</b></span>` +
      `<span role="img" aria-label="${esc(r.tot + ' ' + (w ? XG_WT.total : 'Days'))}">${ico('calendar', 40)}<b>${r.tot}</b></span></div>` +
      (w ? `<p class="xg-how">${esc(XG_WT.dayHow)}</p>` : '') + `<div class="xg-cal">${cal}</div></section>` +
      `<section class="xg-sec"><h2>${ico('calendar', 26)}<span>${esc(w ? XG_WT.today : 'Today')}</span></h2><div class="xg-tiles n${d ? d.c.length : 0}">${tiles}</div></section>`;
  },
};

/* ---- hook into the Game Room (games part, loaded before this one): the strip after the hub draws, the decorations in its fair ---- */
if (typeof GH != 'undefined' && !GH.xg) {
  GH.xg = 1;
  const hub0 = GH.hub, scene0 = GH.scene;
  GH.hub = function () { const r = hub0.apply(this, arguments); try { XG.hubAdd(); } catch (e) { try { logErr('xgame hub: ' + e.message); } catch (e2) {} } return r; };
  GH.scene = function () { const s = scene0.apply(this, arguments); let f = ''; try { f = XG.fairSVG(); } catch (e) {} return f ? s.replace(/<\/svg>$/, f + '</svg>') : s; };
}
