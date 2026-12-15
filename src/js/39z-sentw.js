/* ---------- SENT-W: Sentence Workshop, grades 2 to 6 (part comp; APPGAPS: was hints) ----------
   Writing practice that is checked offline, built on the kinds the app already has (order tiles, mark, choice wide). The owner approved
   the build 2026-12-07 (learning-research review); the words wait for the owner: SENT_W1 (42s-sentw.js, index.html) is false, and with
   it off swApply never runs, so there is no stop, no skill and no new word anywhere (the bank SWD, d-sentw.js, only sits in the part).
   With it on, the reading map loads this part (swWarm) and swApply adds the skill wsent and its 12 stops (stop ids wsent1 ... wsent12):
     Word Workshop (2nd)      wsent1 join, wsent2 add details, wsent3 fix, wsent4 order        after sent 5
     Story Summit (3rd)       wsent5 join + add details, wsent6 fix + order (grade 3 items)    after vocab 5 (v224; was gram 5)
     Dragon Library (4th)     wsent7, wsent8 (grade 4 items)                                    after gram 7
     Author Island (5th)      wsent9, wsent10 (grade 5 items)                                   at the end (v224; was after gram 8)
     Legend Lab (6th)         wsent11, wsent12 (grade 6 items)                                  at the end (v224; was after gram 9)
   Four activity types, one list each in SWD (tools/sentw-check.js checks every item):
     c combine  [grade, sentence 1, sentence 2, 'tile|tile|tile', wrong joining word]: tap the tiles to join them (the wrong joining
                word is an extra tile), or pick the joined sentence (the wrong word, and the two pushed together with no joining word)
     e expand   [grade, template]: '[when:After lunch,] the [adj:sleepy] puppy slept [where:on the rug].' (kinds adj, where, when,
                how, why): which sentence tells where; which has the most details; tap the words that tell when
     f fix      [grade, wrong, right, mistake]: tap the word with the mistake (one word differs), pick the right way, or (3rd up)
                name the mistake; mistakes: cap name I endp endq endx runon splice frag sva tense comma
     o order    [grade, 'S:The bird|V:sang|A:all morning.'] words in roles (F front part with its comma, S who, V action, O what,
                A where / when / how), or [grade, 'p', 'sentence|sentence|...'] a paragraph in order of its order words
   One accepted answer: swAcc lists every order of a word item's tiles that the end marks, capitals and roles allow; the check wants
   exactly one (the bank's). A paragraph's order words (SW_TR) go up in rank, so only one order fits. Choices are built so that only
   one says it right. The why of a wrong choice is q.why (KINDS2-D, shown above the hint); the hint teaches without the answer; the
   right answer is said with its reason (q.after). Deterministic: every draw uses the round's seeded RNG and bankChoose. */
const SW_LV = [null, ['c', 2], ['e', 2], ['f', 2], ['o', 2], ['ce', 3], ['fo', 3], ['ce', 4], ['fo', 4], ['ce', 5], ['fo', 5], ['ce', 6], ['fo', 6]];
// v224: every stop goes past its world's free sample (PLAY.FREE_STOPS, the first 5 stops; the MATH-GAPS and DISC-46 rule), so the
// Play app's free stops of a grade stay the same: Story Summit after vocab5 (not gram5), Author Island and Legend Lab at the end
const SW_AT = [['r_workshop', 'sent5', [1, 2, 3, 4]], ['r_summit', 'vocab5', [5, 6]], ['r_library', 'gram7', [7, 8]], ['r_island', 'info4', [9, 10]], ['r_legend', 'info5', [11, 12]]];
// the words (SENT_W1): stop titles, prompts, hints and the why lines; tools/sentw-check.js lists them all for the owner
const SWW = {
  t: [null, 'Join Sentences', 'Add Details', 'Fix the Sentence', 'Put It in Order', 'Join and Add Details', 'Fix and Put in Order',
    'Join and Add Details 2', 'Fix and Put in Order 2', 'Join and Add Details 3', 'Fix and Put in Order 3', 'Join and Add Details 4', 'Fix and Put in Order 4'],
  skill: 'Sentence Workshop',
  cTiles: 'Join the two sentences. Tap the parts in order.',
  cPick: 'Which one joins the two sentences best?',
  cHint: 'Read both sentences. Do the ideas go together, show a difference, tell why, or tell what happened next?',
  fits: 'Does that fit here?',
  noJoin: 'Two sentences need a joining word. A comma or nothing is not enough.',
  noJoinS: 'The two parts need a joining word between them.',
  // what each joining word means (said after the answer, and in the why of a wrong one)
  jm: {and: 'adds one more idea.', but: 'shows two ideas that do not match.', so: 'tells what happened because of something.',
    because: 'tells why something happened.', or: 'gives a choice.', although: 'shows something surprising.',
    when: 'tells the time something happens.', while: 'means two things happen at the same time.', after: 'means it came later.',
    before: 'means it came first.', until: 'means up to that time.', unless: 'means "if not."', since: 'means "because."', if: 'tells what has to happen first.'},
  kind: {adj: 'what kind', where: 'where', when: 'when', how: 'how', why: 'why'},
  eWhich: k => `Which sentence tells ${SWW.kind[k]}?`,
  eMost: 'Which sentence has the most details?',
  eTap: (k, one) => one ? `Tap the word that tells ${SWW.kind[k]}.` : `Tap the words that tell ${SWW.kind[k]}.`,
  eNot: (u, k) => `That one tells ${SWW.kind[u]}, not ${SWW.kind[k]}.`,
  eNone: 'That one has no new details.',
  eOne: 'That one has only one new detail.',
  eTells: (p, k) => `“${p}” tells ${SWW.kind[k]}.`,
  eHint: {adj: 'What kind words describe a thing, like tiny, red or noisy.',
    where: 'Where words tell a place, like in the park or under the bed.',
    when: 'When words tell a time, like after lunch or on Monday.',
    how: 'How words tell the way something is done, like slowly or with a smile.',
    why: 'Why words give a reason. They often start with because or to.'},
  eHintMost: 'Look for words that tell what kind, where, when, how or why. Count them.',
  fTap: 'Tap the word with the mistake.',
  fPick: 'Which one is written the right way?',
  fWhat: 'What is the mistake?',
  noEnd: 'That one has no end mark.',
  noCap: 'That one starts with a small letter.',
  // the why of the mistake (a wrong choice), its teaching hint, and its name (3rd grade up: "What is the mistake?")
  fWhy: {cap: 'A sentence starts with a capital letter.', name: 'Names of people, pets, places and days start with a capital letter.',
    I: 'When you write about yourself, I is always a capital letter.', endp: 'A telling sentence ends with a period.',
    endq: 'A sentence that asks something ends with a question mark.', endx: 'A sentence that shows strong feeling ends with an exclamation mark.',
    runon: 'That is two sentences run together. Each one needs its own end mark and capital.',
    splice: 'A comma alone cannot join two sentences.', frag: 'That is only part of a sentence. It needs who or what, and what they do.',
    sva: 'The action word has to match who is doing it: one dog barks, two dogs bark.',
    tense: 'The action words should all tell about the same time.', comma: 'A comma is missing.'},
  fHint: {cap: 'Look at the first letter of the sentence.', name: 'Look for the name of a person, pet, place or day.',
    I: 'Look for the word that means you.', endp: 'Is it telling, asking or showing strong feeling? Check the end mark.',
    endq: 'Is it telling, asking or showing strong feeling? Check the end mark.', endx: 'Is it telling, asking or showing strong feeling? Check the end mark.',
    runon: 'Read it aloud. Where does one idea stop and the next one start?', splice: 'Find the comma. Is it holding two whole sentences together?',
    frag: 'A whole sentence tells who or what, and what they do.', sva: 'Who is doing the action? One or more than one?',
    tense: 'Did it happen in the past, or is it happening now? Check every action word.',
    comma: 'Commas go after an opening part, between things in a list, and before and, but or so when they join two sentences.'},
  fLab: {cap: 'A word needs a capital letter.', end: 'The end mark is wrong or missing.', join: 'Two sentences are run together.',
    frag: 'It is not a whole sentence.', sva: 'The action word does not match who is doing it.', tense: 'It mixes up past and present.',
    comma: 'A comma is missing.'},
  oWords: 'Tap the words to make a sentence',
  oWordsSay: 'Tap the words in the right order to make a sentence.',
  oHint: 'Start with the part that has a capital letter. Who or what comes before the action. The part with the end mark goes last.',
  oTime: 'Tap the sentences in the order they happen',
  oPara: 'Put the sentences in order to make a paragraph.',
  oHintP: 'The sentence that tells what it is all about comes first. Then look for order words like First, Next and Finally.',
};
const SW_J = Object.keys(SWW.jm);
// a wrong joining word must change the meaning (never and for so or because: "It rained, and we stayed in" is fine English)
const SW_JBAD = {and: ['because', 'so'], but: ['so', 'because'], so: ['but', 'because'], because: ['so', 'but', 'although'], or: ['because', 'so'],
  although: ['because'], when: ['unless', 'although'], while: ['unless', 'until'], after: ['before'], before: ['after'], until: ['because', 'unless'],
  unless: ['because'], since: ['although'], if: ['although', 'because']};
const SW_FG = {cap: 'cap', name: 'cap', I: 'cap', endp: 'end', endq: 'end', endx: 'end', runon: 'join', splice: 'join', frag: 'frag', sva: 'sva', tense: 'tense', comma: 'comma'};
// mistake names that could also be said of another mistake are never offered beside it
const SW_FX = {join: ['end', 'comma'], end: ['join'], comma: ['join'], sva: ['tense'], tense: ['sva']};
const SW_MARK = ['cap', 'name', 'I', 'endp', 'endq', 'endx', 'sva', 'tense'];
// order words of a paragraph, by rank: a paragraph uses each rank once at most, going up (an opening sentence has none)
const SW_TR = [[], ['First', 'To begin', 'To start', 'At first'], ['Next', 'Then', 'After that', 'Second', 'Later', 'Also', 'In addition', 'For example', 'Soon'],
  ['As a result', 'Because of this', 'Because of that', 'Third'], ['Finally', 'Last', 'Lastly', 'In the end', 'At last', 'In conclusion', 'All in all']];
// one-word "how" and "when" parts that can also stand right before the action word ("The fox quickly ran")
const SW_ADV = /^(\w+ly|often|always|never|sometimes|soon|still|just|already|almost)$/i;

const swCap = s => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const swLow = s => String(s).charAt(0).toLowerCase() + String(s).slice(1);
const swIsJ = t => SW_J.includes(String(t).toLowerCase());
const swSrc = a => `<div class="sw-src">${a.map(s => `<p>${esc(s)}</p>`).join('')}</div>`;
const swSub = s => `<div class="sub">${esc(s)}</div>`;
const swLab = (k, s) => (k + ': ' + s).slice(0, 58);
// an order question's tiles, never handed over already in order
function swTiles(items, ans) {
  let it = shuffle(items);
  for (let t = 0; t < 9 && it.slice(0, ans.length).every((x, i) => x.v === ans[i]); t++) it = shuffle(items);
  if (it.slice(0, ans.length).every((x, i) => x.v === ans[i])) it = [...it.slice(1), it[0]];
  return it;
}
const swWhy = (q, w) => (typeof k2WhySet == 'function' ? k2WhySet(q, w) : q);

// ---- c: combine ----
function swCParts(it) {
  const [, s1, s2, tl, dj] = it, tiles = tl.split('|'), ji = tiles.findIndex(swIsJ), j = ji < 0 ? '' : tiles[ji].toLowerCase();
  const ans = tiles.join(' '), bad = tiles.map((x, k) => (k == ji ? dj : x)).join(' ');
  const none = swCap(tiles.filter((x, k) => k != ji).join(' ')), shared = ans.split(' ').length < (s1 + ' ' + s2).split(' ').length;
  return {s1, s2, tiles, ji, j, dj, ans, bad, none, shared};
}
function swC(it) {
  const P = swCParts(it), hint = {k: 'text', s: SWW.cHint}, after = `${P.ans} ${swCap(P.j)} ${SWW.jm[P.j]}`;
  if (coin()) {
    const items = swTiles([...P.tiles.map(x => ({v: x, l: x})), {v: P.dj, l: P.dj}], P.tiles);
    return {kind: 'order', html: swSrc([P.s1, P.s2]) + swSub(SWW.cTiles), say: `${P.s1} ${P.s2} ${SWW.cTiles}`, items, ans: P.tiles, hint, after,
      label: swLab('join', P.s1 + ' ' + P.s2)};
  }
  const q = {kind: 'choice', cls: 'wide', html: swSrc([P.s1, P.s2]) + swSub(SWW.cPick), say: `${P.s1} ${P.s2} ${SWW.cPick}`,
    choices: shuffle([P.ans, P.bad, P.none]).map(x => ({v: x, l: x})), ans: P.ans, hint, after, label: swLab('join pick', P.s1 + ' ' + P.s2)};
  const dl = P.dj.toLowerCase();
  return swWhy(q, {[P.bad]: `“${dl}” ${SWW.jm[dl]} ${SWW.fits}`, [P.none]: P.shared ? SWW.noJoinS : SWW.noJoin});
}

// ---- e: expand ----
// the template's parts: text, and slots {k, t}; swMake(parts, keep) the sentence with the slots in keep, and its tokens tagged by slot
function swParse(tpl) {
  const parts = [], rx = /\[(\w+):([^\]]+)\]/g;
  let at = 0, m;
  while ((m = rx.exec(tpl))) {
    if (m.index > at) parts.push({t: tpl.slice(at, m.index)});
    parts.push({k: m[1], t: m[2]});
    at = rx.lastIndex;
  }
  if (at < tpl.length) parts.push({t: tpl.slice(at)});
  return parts;
}
function swMake(parts, keep) {
  const toks = [];
  for (const p of parts) {
    if (p.k && !keep.includes(p.k)) continue;
    for (const w of p.t.split(/\s+/).filter(Boolean)) {
      if (/^[.,!?;:]+$/.test(w) && toks.length) toks[toks.length - 1].w += w;
      else toks.push({w, k: p.k || null});
    }
  }
  if (toks.length) toks[0].w = swCap(toks[0].w);
  return {s: toks.map(t => t.w).join(' '), toks};
}
const swSlots = parts => parts.filter(p => p.k).map(p => p.k);
const swPhrase = (parts, k) => parts.find(p => p.k == k).t.replace(/,$/, '');
function swE(it) {
  const parts = swParse(it[1]), ks = swSlots(parts), full = swMake(parts, ks), base = swMake(parts, []).s, r = rnd();
  const lab = base.replace(/[.?!]$/, '');
  if (r < 0.4 && full.toks.length <= 14 && full.s.length <= 90) { // tap the words that tell k
    const k = pick(ks), ans = full.toks.map((t, i) => (t.k == k ? String(i) : null)).filter(x => x != null), one = ans.length == 1;
    return {kind: 'mark', words: full.toks.map(t => t.w), one, ans: kindSort(ans), ansSay: swPhrase(parts, k),
      html: swSub(SWW.eTap(k, one)), say: `${full.s} ${SWW.eTap(k, one)}`, hint: {k: 'text', s: SWW.eHint[k]},
      after: SWW.eTells(swPhrase(parts, k), k), label: swLab('detail tap ' + k, lab)};
  }
  if (r < 0.6 && it[0] > 2) { // the most details (owner decision 2026-12-15: not for 2nd grade, where the longest sentence was always the answer)
    const one = swMake(parts, [pick(ks)]).s, q = {kind: 'choice', cls: 'wide', html: swSub(SWW.eMost), say: SWW.eMost,
      choices: shuffle([base, one, full.s]).map(x => ({v: x, l: x})), ans: full.s, hint: {k: 'text', s: SWW.eHintMost}, after: full.s,
      label: swLab('details most', lab)};
    return swWhy(q, {[base]: SWW.eNone, [one]: SWW.eOne});
  }
  const k = pick(ks), others = shuffle(ks.filter(x => x != k)).slice(0, 2), ans = swMake(parts, [k]).s, why = {};
  const opts = [ans, ...others.map(u => { const s = swMake(parts, [u]).s; why[s] = SWW.eNot(u, k); return s; })];
  // owner decision 2026-12-15: giveaway wording (code only): two details, two choices; the bare sentence, always the shortest, only with one
  if (opts.length < 2) { opts.push(base); why[base] = SWW.eNone; }
  const q = {kind: 'choice', cls: 'wide', html: swSub(SWW.eWhich(k)), say: SWW.eWhich(k), choices: shuffle(opts).map(x => ({v: x, l: x})), ans,
    hint: {k: 'text', s: SWW.eHint[k]}, after: SWW.eTells(swPhrase(parts, k), k), label: swLab('detail ' + k, lab)};
  return swWhy(q, why);
}

// ---- f: fix ----
// the one token that differs (same number of tokens), or -1
function swDiff(a, b) {
  const x = a.split(' '), y = b.split(' ');
  if (x.length != y.length) return -1;
  const d = x.map((t, i) => (t !== y[i] ? i : -1)).filter(i => i >= 0);
  return d.length == 1 ? d[0] : -1;
}
const swMarkable = it => SW_MARK.includes(it[3]) && swDiff(it[1], it[2]) >= 0 && it[1].split(' ').length <= 14 && it[1].length <= 90;
// a third choice that is wrong for an easy reason: no end mark, or a small first letter (never the same as the wrong one).
// POLISH (owner decision 2026-12-08: SENT-W why lines): [sentence, its why, its hint]: the why and the hint shown under it tell this
// sentence's own mistake (was the item's hint under it: "he has a red kite." said "starts with a small letter" over the hint about
// who does the action; "i have a dog." said "a small letter" where the mistake is the word I). Only words SWW already has.
function swFixThird(it) {
  const [, wrong, right, kd] = it, I = /^I\b/.test(right), end = /^end/.test(kd);
  const c = [[right.replace(/[.?!]$/, ''), SWW.noEnd, SWW.fHint[end ? kd : 'endp']], [swLow(right), I ? SWW.fWhy.I : SWW.noCap, SWW.fHint[I ? 'I' : 'cap']]]
    .filter(x => x[0] !== wrong && x[0] !== right);
  return c.length ? pick(c) : null;
}
// the hint under a why line: a third choice's own (q.swHint {value: hint}), for the round's first miss on that choice (G.why, 49b-kinds2.js)
if (typeof hintHTML == 'function' && !hintHTML.sw) {
  const h0 = hintHTML;
  hintHTML = q => {
    const w = typeof G != 'undefined' && G && G.why, k = q && q.swHint && w && w.q === q && q.why && Object.keys(q.why).find(x => q.why[x] === w.s);
    if (!k || !q.swHint[k]) return h0(q);
    const keep = q.hint;
    q.hint = {k: 'text', s: q.swHint[k]};
    try { return h0(q); } finally { q.hint = keep; }
  };
  hintHTML.sw = 1;
}
function swF(it, g) {
  const [, wrong, right, kd] = it, r = rnd(), lab = wrong.replace(/[.?!]$/, ''), hint = {k: 'text', s: SWW.fHint[kd]};
  if (swMarkable(it) && r < 0.4) {
    const d = swDiff(wrong, right);
    return {kind: 'mark', words: wrong.split(' '), one: true, ans: [String(d)], ansSay: right, html: swSub(SWW.fTap), say: `${wrong} ${SWW.fTap}`,
      hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix tap', lab)};
  }
  if (g >= 3 && r >= 0.8) { // name the mistake
    const grp = SW_FG[kd], no = SW_FX[grp] || [], others = shuffle(Object.keys(SWW.fLab).filter(x => x != grp && !no.includes(x) && !(SW_FX[x] || []).includes(grp))).slice(0, 2);
    return {kind: 'choice', cls: 'wide', html: swSrc([wrong]) + swSub(SWW.fWhat), say: `${wrong} ${SWW.fWhat}`,
      choices: shuffle([grp, ...others]).map(x => ({v: x, l: SWW.fLab[x]})), ans: grp, hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix what', lab)};
  }
  const third = swFixThird(it), why = {[wrong]: SWW.fWhy[kd]};
  if (third) why[third[0]] = third[1];
  const q = {kind: 'choice', cls: 'wide', html: swSub(SWW.fPick), say: SWW.fPick, choices: shuffle([right, wrong, ...(third ? [third[0]] : [])]).map(x => ({v: x, l: x})),
    ans: right, hint, after: `${right} ${SWW.fWhy[kd]}`, label: swLab('fix pick', lab)};
  if (third && third[2] !== hint.s) q.swHint = {[third[0]]: third[2]};
  return swWhy(q, why);
}

// ---- o: order ----
const swRoles = s => s.split('|').map(x => { const m = /^([FSVOA]):(.+)$/.exec(x); return m ? {r: m[1], t: m[2]} : {r: '?', t: x}; });
// every order of the tiles that the cues and roles allow: the first tile starts with a capital, only the last has the end mark; the roles
// go F* S h? V O? A* (an A tile that is one adverb, SW_ADV, may stand as h right before V)
function swAcc(tiles) {
  const out = [], n = tiles.length, used = [], seq = [];
  const ok = s => {
    if (!/^[A-Z]/.test(s[0].t) || !/[.?!]$/.test(s[n - 1].t) || s.slice(0, -1).some(t => /[.?!]$/.test(t.t))) return false;
    const r = s.map(t => (t.r == 'A' && SW_ADV.test(t.t) ? 'a' : t.r)).join('');
    return /^F*S[a]?V[O]?[Aa]*$/.test(r);
  };
  const go = () => {
    if (seq.length == n) { if (ok(seq)) out.push(seq.map(t => t.t)); return; }
    for (let i = 0; i < n; i++) if (!used[i]) { used[i] = 1; seq.push(tiles[i]); go(); seq.pop(); used[i] = 0; }
  };
  if (n <= 7) go();
  return out;
}
// the rank of a paragraph sentence's order word (0: none)
function swRank(s) {
  for (let r = 1; r < SW_TR.length; r++) if (SW_TR[r].some(w => s.startsWith(w + ',') || s.startsWith(w + ' '))) return r;
  return 0;
}
function swO(it, g) {
  if (it[1] == 'p') {
    const ss = it[2].split('|'), items = swTiles(ss.map(x => ({v: x, l: '<span class="sl">' + esc(x) + '</span>', h: true})), ss);
    const pr = g == 2 ? SWW.oTime : SWW.oPara;
    return {kind: 'order', html: swSub(pr), say: pr, items, ans: ss, hint: {k: 'text', s: SWW.oHintP}, label: swLab('paragraph', ss[0])};
  }
  const tiles = swRoles(it[1]).map(t => t.t), items = swTiles(tiles.map(x => ({v: x, l: x})), tiles);
  return {kind: 'order', html: swSub(SWW.oWords), say: SWW.oWordsSay, items, ans: tiles, hint: {k: 'text', s: SWW.oHint}, after: tiles.join(' '),
    label: swLab('order', tiles.join(' '))};
}

const SWB = {c: swC, e: swE, f: swF, o: swO};
// the skill's generator: the level's grade and type (two types from 3rd grade: one of them by the seed), then the least recently shown item
function swGen(lv) {
  const [ts, g] = SW_LV[lv] || SW_LV[1], t = ts.length > 1 ? pick(ts.split('')) : ts, L = SWD[t];
  const cands = L.map((x, i) => i).filter(i => L[i][0] == g), i = bankChoose('wsent' + lv + t, cands, bankSeed());
  return SWB[t](L[i], g);
}
// SENT_W1 on: the skill and the stops (once); the reading map is built again, and a round in play keeps its stop (by stop id)
function swApply() {
  if (!SENT_W1 || SK.wsent) return false;
  SK.wsent = {t: SWW.skill, area: 'read', max: 12, noPlace: true, gen: lv => swGen(lv)};
  ICO_SK.wsent = 'edit';
  if (typeof REP != 'undefined') for (const st of REP.STRANDS) if (st[0] == 'Grammar') st[1] += ' wsent'; // v224: the report card's strand
  const g = typeof G != 'undefined' && G && G.path == 'read' && NODES.read[G.node];
  for (const [wid, after, lvs] of SW_AT) {
    const w = PATHS.read.worlds.find(x => x.id == wid);
    if (!w) continue;
    const at = w.nodes.findIndex(n => n[0] + n[1] == after);
    w.nodes.splice(at < 0 ? w.nodes.length : at + 1, 0, ...lvs.map(lv => ['wsent', lv, SWW.t[lv]]));
  }
  buildNodes('read');
  if (g) G.node = NODES.read.findIndex(n => nid(n) == nid(g));
  return true;
}
