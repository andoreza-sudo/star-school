// SENT-W: the checker of the Sentence Workshop (src/js/39z-sentw.js, src/data/d-sentw.js, src/js/42s-sentw.js).
// Run: node tools/sentw-check.js   (it runs the tools/test.js check "Sentence Workshop SENT-W", which calls check() below)
// check() runs INSIDE the app's code (tools/test.js evals every src file, then this function). What it checks:
//   flag off: swApply adds nothing (no skill, no stop); on: the 12 stops once, in their worlds after their stops, every other stop in
//     its old order, a round in play keeps its stop;
//   every bank item: grade 2 to 6, at least 40 per type for every grade 2 to 6 (MORE-ITEMS raised 3rd to 6th from 20), no repeats, no banned
//     or unkind word; combine: the tiles make the joined sentence, only one order of them fits the capital and end mark, one joining
//     word, a wrong joining word that changes the meaning (SW_JBAD), the same words as the two sentences (plus the joining word and a
//     pronoun); expand: two or more details of different kinds, each one looks like its kind, every version a sentence; fix: one
//     mistake of its kind (one word differs for capitals, end marks, agreement and tense; commas only added for commas ...);
//     order: the roles allow exactly one order of the parts (swAcc), a paragraph's order words go up in rank (one order);
//   every level's questions (3000 seeds): kindProblems, one right choice, why lines, hints, say, labels (one answer each), the
//     item's grade, rebuilt the same from the seed, every item drawn, every format seen.
'use strict';
function check() {
  const BANNED = /\b(magic\w*|spells?|wizards?|witch\w*|wands?|potions?|enchant\w*|curse[sd]?|fairy|fairies|evolution|evolv\w*|millions? of years|billions?|prehistoric|dinosaurs?|fossils?|ghosts?|monsters?|haunt\w*|blood\w*|dead|death|die[sd]?|dying|kill\w*|weapons?|guns?|scary|terrif\w*|nightmares?|devil|demons?|hell|stupid|dumb|hate)\b/i;
  const bad = [], note = [], b = m => { if (bad.length < 80 && !bad.includes(m)) bad.push(m); };
  const ban = (t, w) => {
    const m = BANNED.exec(String(t)); if (m) b(w + ': banned word "' + m[0] + '"');
    if (String(t).split(/[^A-Za-z]+/).some(x => x && BAD.test(x.toLowerCase()))) b(w + ': a word is not kid-safe');
  };
  const words = s => String(s).toLowerCase().replace(/[^a-z0-9' -]/g, ' ').split(/\s+/).filter(Boolean);
  const PRON = ['i', 'he', 'she', 'it', 'they', 'we', 'you', 'him', 'her', 'them', 'us'];
  const DROP = PRON.concat(['then']);
  const SENT = s => /^[A-Z0-9]/.test(s) && /[.?!]$/.test(s) && !/\s{2}|\s[.,!?]/.test(s);
  const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));

  // 1. the flag off: nothing
  const ids0 = NODES.read.map(nid).join(), w0 = JSON.stringify(PATHS.read.worlds.map(w => w.nodes));
  const swOn = SENT_W1; SENT_W1 = false; // owner decision 2026-12-08: the words are on (v224); the off case is set here (MORE-ITEMS)
  if (!swOn) b('SENT_W1 should be on (owner approved the words 2026-12-08)');
  if (swApply() !== false || SK.wsent || NODES.read.some(n => n.sk == 'wsent') || JSON.stringify(PATHS.read.worlds.map(w => w.nodes)) !== w0) b('swApply added something with SENT_W1 off');
  // 2. on: the stops once, where they belong; a round in play keeps its stop
  SENT_W1 = true;
  const gi = NODES.read.findIndex(n => nid(n) == 'comp4'); G = {path: 'read', node: gi};
  if (swApply() !== true) b('swApply did not add the stops with SENT_W1 on');
  if (swApply() !== false) b('swApply added twice');
  if (nid(NODES.read[G.node]) !== 'comp4') b('a round in play lost its stop: ' + nid(NODES.read[G.node]));
  G = null;
  const ids1 = NODES.read.map(nid), sw = NODES.read.filter(n => n.sk == 'wsent');
  if (ids1.filter(x => !/^wsent/.test(x)).join() !== ids0) b('the other reading stops moved');
  if (sw.map(n => n.lv).join() !== '1,2,3,4,5,6,7,8,9,10,11,12') b('wsent stops: ' + sw.map(n => n.lv));
  for (const [wid, after, lvs] of SW_AT) {
    const at = ids1.indexOf(after);
    lvs.forEach((lv, k) => { const n = NODES.read[at + 1 + k]; if (!n || nid(n) !== 'wsent' + lv || n.wid !== wid) b('wsent' + lv + ' should follow ' + after + ' in ' + wid); });
    const w = PATHS.read.worlds.find(x => x.id == wid);
    if (w.g !== SW_LV[lvs[0]][1] && !(wid == 'r_workshop' && w.g == 2)) b(wid + ' is grade ' + w.g + ', its stops ask grade ' + SW_LV[lvs[0]][1]);
  }
  if (!SK.wsent || !SK.wsent.noPlace || SK.wsent.max !== 12 || SK.wsent.area !== 'read' || icoSk('wsent') !== 'edit') b('SK.wsent: ' + JSON.stringify(SK.wsent));
  sw.forEach(n => { if (n.t !== SWW.t[n.lv] || n.t.length > 24) b('wsent' + n.lv + ' title: ' + n.t); });

  // 3. the bank
  const keys = new Set(), cnt = {};
  const key = (t, k, w) => { const x = k.toLowerCase(); if (keys.has(t + x)) b(w + ': repeated'); keys.add(t + x); };
  const tell = {
    where: /^(in|on|at|under|by|near|behind|across|into|inside|outside|over|through|along|around|beside|between|up|down|to|from|above|below|past|toward|onto|off|out of|against)\b/i,
    when: /\b(morning|night|noon|midnight|day|days|week|weekend|lunch|dinner|bed|school|recess|summer|winter|spring|autumn|fall|year|sunrise|sunset|sun set|monday|tuesday|wednesday|thursday|friday|saturday|sunday|july|time|storm|rain|show|song|race|game|trip|practice|debate|concert|seconds|halftime|eclipse|law|passed|simmered|before|after|during|every|each|last|this|since|while|as|throughout|early|long)\b/i,
    how: /(\w+ly\b|^(with|without|like|in a|in an|in three|by|using|out of|back and forth|again and again|line by line|fast|hard|well))/i,
    why: /^(because|to|so)\b/i,
    adj: /^[a-z]+(-[a-z]+)?$/,
  };
  // combine
  SWD.c.forEach((it, i) => {
    const w = 'combine ' + i + ' "' + it[1] + '"', [g, s1, s2, tl, dj] = it;
    cnt['c' + g] = (cnt['c' + g] || 0) + 1;
    if (it.length !== 5 || ![2, 3, 4, 5, 6].includes(g)) return b(w + ': fields or grade');
    if (!SENT(s1) || !SENT(s2)) b(w + ': the two sentences must start with a capital and end with an end mark');
    const P = swCParts(it), t = P.tiles;
    if (t.length < 3 || t.length > 5 || t.some(x => !x || x !== x.trim())) b(w + ': 3 to 5 tiles');
    if (t.filter(swIsJ).length !== 1) b(w + ': exactly one joining-word tile');
    if (!SENT(P.ans)) b(w + ': the joined sentence: ' + P.ans);
    if (!(SW_JBAD[P.j] || []).includes(dj.toLowerCase())) b(w + ': the wrong word "' + dj + '" for "' + P.j + '" (SW_JBAD)');
    if (/^[A-Z]/.test(dj) !== /^[A-Z]/.test(t[P.ji]) || t.includes(dj)) b(w + ': the wrong word should look like the joining tile and not be a tile');
    // a capital joining word (While, Because) can only start the sentence
    const fit = perms(t).filter(p => /^[A-Z]/.test(p[0]) && /[.?!]$/.test(p[p.length - 1]) && !p.slice(0, -1).some(x => /[.?!]$/.test(x)) && !p.slice(1).some(x => swIsJ(x) && /^[A-Z]/.test(x)));
    if (fit.length !== 1) b(w + ': ' + fit.length + ' orders of the tiles fit the capital and the end mark');
    const sw0 = words(s1 + ' ' + s2), aw = words(P.ans);
    const extra = aw.filter(x => !sw0.includes(x) && !SW_J.includes(x) && !PRON.includes(x)), miss = sw0.filter(x => !aw.includes(x) && !DROP.includes(x));
    if (extra.length || miss.length) b(w + ': words added ' + extra + ', words lost ' + miss);
    if (new Set([P.ans, P.bad, P.none]).size !== 3 || !SENT(P.none) || !SENT(P.bad)) b(w + ': the three choices');
    key('c', s1 + s2, w); key('ca', P.ans, w);
    [s1, s2, P.ans, dj].forEach(x => ban(x, w));
  });
  // expand
  SWD.e.forEach((it, i) => {
    const w = 'expand ' + i + ' "' + it[1] + '"', g = it[0];
    cnt['e' + g] = (cnt['e' + g] || 0) + 1;
    if (it.length !== 2 || ![2, 3, 4, 5, 6].includes(g)) return b(w + ': fields or grade');
    const parts = swParse(it[1]), ks = swSlots(parts);
    if (ks.length < 2 || new Set(ks).size !== ks.length || ks.some(k => !SWW.kind[k])) b(w + ': two or more details of different kinds');
    const vs = [swMake(parts, []).s, ...ks.map(k => swMake(parts, [k]).s), swMake(parts, ks).s];
    vs.forEach(s => { if (!SENT(s)) b(w + ': not a sentence: ' + s); });
    if (new Set(vs).size !== vs.length) b(w + ': two versions are the same');
    for (const p of parts) if (p.k && tell[p.k] && !tell[p.k].test(p.t.replace(/,$/, ''))) b(w + ': "' + p.t + '" does not look like ' + p.k);
    // the bare sentence holds no where, when or how words of its own (a child tapping them would be marked wrong)
    const plain = parts.filter(p => !p.k).map(p => p.t).join(' ');
    if (/\b(in|on|at|under|behind|near|into|across|by) (the|a|an|my|our|his|her)\b/i.test(plain) || words(plain).some(x => /\w{2}ly$/.test(x) && !/^(family|butterfly|lily|jelly|belly|holly|ugly|early|silly|curly|chilly|only|friendly|lovely)$/.test(x))) b(w + ': the bare part has a detail of its own: ' + plain);
    key('e', vs[0], w);
    ban(it[1], w);
  });
  // fix
  const KD = Object.keys(SW_FG);
  SWD.f.forEach((it, i) => {
    const w = 'fix ' + i + ' "' + it[1] + '"', [g, wr, ri, kd] = it;
    cnt['f' + g] = (cnt['f' + g] || 0) + 1;
    if (it.length !== 4 || ![2, 3, 4, 5, 6].includes(g)) return b(w + ': fields or grade');
    if (!KD.includes(kd)) return b(w + ': mistake ' + kd);
    if (wr === ri || !SENT(ri)) b(w + ': the fixed sentence');
    const x = wr.split(' '), y = ri.split(' '), d = swDiff(wr, ri), ww = words(wr), rw = words(ri);
    if (SW_MARK.includes(kd)) {
      // a two-word name (Grand Canyon) differs in two words, both only by their capitals: a choice only (swMarkable)
      if (d < 0) { if (!(kd == 'name' && x.length == y.length && x.every((z, k) => z.toLowerCase() === y[k].toLowerCase()))) b(w + ': one word should differ'); }
      else {
        const a = x[d], c = y[d], strip = s => s.replace(/[.?!]$/, '');
        if (['cap', 'name', 'I'].includes(kd) && (a.toLowerCase() !== c.toLowerCase() || a === c)) b(w + ': only a capital should differ');
        if (kd == 'cap' && d !== 0) b(w + ': the capital is not the first word');
        if (kd == 'name' && (d === 0 || !/^[A-Z]/.test(c))) b(w + ': the name');
        if (kd == 'I' && strip(c) !== 'I') b(w + ': the word I');
        if (/^end/.test(kd) && (d !== x.length - 1 || strip(a) !== strip(c) || c.slice(-1) !== {endp: '.', endq: '?', endx: '!'}[kd])) b(w + ': only the end mark should differ');
        if (['sva', 'tense'].includes(kd) && a.toLowerCase() === c.toLowerCase()) b(w + ': the action word should change');
      }
    } else if (kd == 'comma') {
      if (wr.replace(/,/g, '') !== ri.replace(/,/g, '') || (ri.match(/,/g) || []).length <= (wr.match(/,/g) || []).length) b(w + ': only commas should be added');
    } else if (kd == 'frag') {
      if (rw.length <= ww.length || ww.some(z => !rw.includes(z))) b(w + ': the whole sentence should keep the part and add to it');
      if (!/[.?!]$/.test(wr)) b(w + ': the part should look like a sentence (end mark)');
    } else { // runon, splice
      const two = /[.?!] [A-Z]/.test(ri), joins = rw.filter(z => SW_J.includes(z) && !ww.includes(z)).length;
      if (ww.some(z => !rw.includes(z)) || !(two || joins)) b(w + ': the fix should keep every word and add an end mark or a joining word');
      if (kd == 'splice' && !/, /.test(wr)) b(w + ': a comma splice has a comma');
      if (kd == 'runon' && /[.?!] [A-Z]|, /.test(wr)) b(w + ': a run-on has no comma or end mark inside');
    }
    if (!swFixThird(it)) b(w + ': no third choice');
    key('f', wr, w);
    [wr, ri].forEach(s => ban(s, w));
  });
  // order
  SWD.o.forEach((it, i) => {
    const g = it[0], w = 'order ' + i + ' "' + (it[2] || it[1]).slice(0, 40) + '"';
    cnt['o' + g] = (cnt['o' + g] || 0) + 1;
    if (![2, 3, 4, 5, 6].includes(g)) return b(w + ': grade');
    if (it[1] == 'p') {
      const ss = it[2].split('|'), rk = ss.map(swRank);
      if (ss.length < 3 || ss.length > 5 || ss.some(s => !SENT(s))) b(w + ': 3 to 5 sentences');
      if (rk.slice(1).some(r => r === 0) || rk.some((r, k) => k && r <= rk[k - 1]) || (rk[0] > 1)) b(w + ': the order words do not make one order: ' + rk);
      key('p', ss[0], w);
      ss.forEach(s => ban(s, w));
    } else {
      const t = swRoles(it[1]), rs = t.map(x => x.r).join('');
      if (t.length < 3 || t.length > 6 || t.some(x => x.r == '?') || (rs.match(/S/g) || []).length !== 1 || (rs.match(/V/g) || []).length !== 1 || (rs.match(/O/g) || []).length > 1) b(w + ': roles ' + rs);
      if (t.some(x => (x.r == 'F') !== /,$/.test(x.t))) b(w + ': a front part (F) ends with a comma, nothing else does');
      const acc = swAcc(t);
      if (acc.length !== 1 || acc[0].join('|') !== t.map(x => x.t).join('|')) b(w + ': ' + acc.length + ' orders fit: ' + acc.map(a => a.join(' ')).join(' / '));
      key('o', t.map(x => x.t).join(' '), w);
      ban(it[1], w);
    }
  });
  for (const t of 'cefo') for (const g of [2, 3, 4, 5, 6]) if ((cnt[t + g] || 0) < 40) b('type ' + t + ' grade ' + g + ': ' + (cnt[t + g] || 0) + ' items');
  // the words of the screens
  const sww = [];
  (function walk(v) { if (typeof v == 'string') sww.push(v); else if (typeof v == 'function') sww.push(String(v(...['where', 'when'].slice(0, v.length)))); else if (v && typeof v == 'object') for (const k in v) walk(v[k]); })(SWW);
  sww.forEach(s => ban(s, 'SWW'));
  for (const k in SWW.fWhy) if (SWW.fWhy[k].length > 90) b('fWhy ' + k + ' over 90 characters');

  // 4. the questions of every level
  bankReset();
  const lab = {}, seen = {}, fmt = {}, strip = q => { const c = {...q}; delete c.sk; delete c.lv; delete c.seed; return JSON.stringify(c); };
  const nDet = {}; for (const it of SWD.e) { const ps = swParse(it[1]); nDet[swMake(ps, []).s.replace(/[.?!]$/, '')] = swSlots(ps).length; } // the details of each expand item, by its label
  for (let lv = 1; lv <= 12; lv++) {
    const [ts, g] = SW_LV[lv];
    for (let s = 1; s <= 3000; s++) {
      const q = genQ('wsent', lv, s), w = 'wsent' + lv + ' seed ' + s + ' (' + q.label + ')';
      for (const m of kindProblems(q)) b(w + ': ' + m);
      if (!q.label || q.label.length > 58 || /undefined|NaN|\[object/.test(q.label + q.html + q.say + JSON.stringify(q.choices || q.items || q.words) + (q.after || ''))) b(w + ': bad text');
      if (!q.hint || q.hint.k !== 'text' || !q.hint.s || !q.say) b(w + ': no hint or say');
      const ans = JSON.stringify(q.ans);
      if (lab[q.label] != null && lab[q.label] !== ans) b(w + ': one label, two answers');
      lab[q.label] = ans;
      if (q.kind == 'choice') {
        // owner decision 2026-12-15: giveaway wording (code only): "Which sentence tells ...?" on a sentence with two details has two
        // choices, not three (the bare sentence, always the shortest, was the third); was 3 for every choice question
        const dk = /^detail \w+: (.*)$/.exec(q.label), want = dk ? Math.min(3, nDet[dk[1]] || 0) : 3;
        if (q.choices.filter(c => String(c.v) === String(q.ans)).length !== 1 || new Set(q.choices.map(c => c.v)).size !== q.choices.length || q.choices.length !== want) b(w + ': choices');
        if (!q.why || Object.keys(q.why).length < 1) { if (!/^fix what/.test(q.label)) b(w + ': no why for the wrong choices'); }
      }
      if (q.kind == 'order' && q.items.slice(0, q.ans.length).every((x, k) => x.v === q.ans[k])) b(w + ': tiles shown in order');
      // which item: by its label; the item's grade and type
      const f = /^(join|detail|details|fix|order|paragraph)/.exec(q.label)[1], t = {join: 'c', detail: 'e', details: 'e', fix: 'f', order: 'o', paragraph: 'o'}[f];
      if (!ts.includes(t)) b(w + ': type ' + t + ' at level ' + lv);
      const v = q.label.replace(/:.*/, '') + ' ' + q.kind;
      fmt[lv + v] = 1;
      (seen[lv + t] = seen[lv + t] || new Set()).add(q.label.replace(/^[^:]*: /, ''));
      if (s <= 40 && strip(genQ('wsent', lv, s)) !== strip(q)) b(w + ': not the same from the same seed');
    }
    for (const t of ts) {
      const n = SWD[t].filter(x => x[0] == g).length, got = (seen[lv + t] || new Set()).size;
      if (got < n) b('wsent' + lv + ' type ' + t + ': ' + got + ' of ' + n + ' items drawn');
    }
  }
  const want = ['join order', 'join pick choice', 'detail tap', 'details most choice', 'fix pick choice', 'fix tap mark', 'order order', 'paragraph order'];
  for (const v of want) if (!Object.keys(fmt).some(k => k.replace(/^\d+/, '').startsWith(v))) b('never asked: ' + v);
  if (!Object.keys(fmt).some(k => /^(5|7|9|11)detail \w+ choice/.test(k))) b('never asked: which detail (3rd grade up)');
  if (!Object.keys(fmt).some(k => /^(6|8|10|12)fix what choice/.test(k))) b('never asked: what is the mistake (3rd grade up)');
  if (Object.keys(fmt).some(k => /^3fix what/.test(k))) b('2nd grade got "What is the mistake?"');
  // grade 2 order: at least 10 time-order paragraphs (sentences in the order they happen)
  note.push(['c', 'e', 'f', 'o'].map(t => t + ' ' + [2, 3, 4, 5, 6].map(g => cnt[t + g] || 0).join('/')).join(', ') + ' items by grade; ' + Object.keys(lab).length + ' labels; formats ' + Object.keys(fmt).length);
  return {bad, note};
}
module.exports = {check};
if (require.main === module) {
  const r = require('child_process').spawnSync(process.execPath, [require('path').join(__dirname, 'test.js'), '--only', 'SENT-W'], {stdio: 'inherit'});
  process.exit(r.status);
}
