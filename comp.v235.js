/* Whistlestop comp v235. BUILT by tools/build.py from 39z-sentw.css, 50c-mixto.css, 50e-read.css, 37d-compchk.js, 39z-sentw.js, 50c-mixto.js, 50d-bonus.js, 50e-read.js, d-comp.js, d-compz.js, d-sentw.js: never edit by hand.
   index.html v235 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v235.js. */
(function(){var s=document.createElement('style');s.id='css-comp';s.textContent="/* SENT-W (part comp; APPGAPS: was hints): the sentences to join or fix, in a card above the question; never under 18 px (the prompt fit shrinks the rest) */\n.sw-src{display:flex;flex-direction:column;gap:var(--s-1);margin:0 auto var(--s-2);padding:var(--s-2) var(--s-3);max-width:640px;\n  background:var(--surface-2);border:2px solid var(--line);border-radius:var(--r-card);font-size:max(.55em,18px);line-height:1.3;text-align:left}\n.sw-src p{margin:0}\n/* v224: a long joined part (\"she gave a great speech to the whole school.\") wraps inside a 380 px screen instead of running off both\n   edges: the tiles and their places may break lines and never grow wider than the row (text size unchanged, so never under 18 px) */\n.play:has(.sw-src) :is(.otiles .ot,.oslots .os){max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}\n.play:has(.sw-src) :is(.otiles,.oslots){max-width:100%}\n/* R4-B (round-3 fix 4b): the hundred grid of \"What decimal is shaded?\" on a phone: Decimal place value's (VIZ.areaGrid(10, 10), a 246 x\n   246 picture) and Hundred Grids' (mgGrid, 58m-mgap.js, 126 x 126). The question's fit (fitK, 50-round.js) shrank it with the words to\n   63-96 px, cells of 6-9 px, too small to count (a 4th grader's Decimal Desert test-out). Beside the words it keeps 14 px cells at least\n   (part comp, which every round loads first). Tablets keep the picture above the words. */\n@media (max-width:599px){\n.qs .prompt:has(>.viz-area:is([viewBox=\"0 0 246 246\"],[aria-label=\"grid of 100 squares\"]):first-child){display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:12px;text-align:left}\n.qs .prompt>.viz-area:is([viewBox=\"0 0 246 246\"],[aria-label=\"grid of 100 squares\"]):first-child{grid-row:1/span 2;width:max(140px,calc(var(--k,1)*215px));max-width:46vw;margin:0}}\n/* R9-C (v236 review fix 10): the reading view of a passage on a phone (50e-read.js) */\n.psg-foot{display:none}\n.qs.psg-on>.inp,.qs.psg-on .qarea>:not(.bctx){display:none}\n.qs.psg-on{display:flex;flex-direction:column}\n.qs.psg-on .qarea{flex:1 1 auto;min-height:0;overflow:hidden;padding:var(--s-2);justify-content:flex-start}\n.qs.psg-on .bctx{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;margin:0;border:0;background:none}\n.qs.psg-on .bctx::details-content{flex:1 1 auto;min-height:0;display:flex;flex-direction:column}\n.qs.psg-on .qarea .bctx .bctx-b{flex:1 1 auto;min-height:0;max-height:none!important}\n.qs.psg-on .bctx-b::after{background:linear-gradient(transparent,var(--surface) 80%)}\n.qs.psg-on .bctx-p{font-size:20px;line-height:1.55}\n.qs.psg-on .bctx-say{min-height:var(--tap)}\n.qs.psg-on>.psg-foot{display:flex;justify-content:center;flex:none}\n.psg-foot .btn{width:100%;max-width:420px}\n.qs.psg:not(.psg-on) .bctx{border-color:var(--brand)}\n.qs.psg:not(.psg-on) .bctx .bctx-h{min-height:var(--tap);padding:0 var(--s-3)}\n.qs.psg:not(.psg-on) .bctx-s{font-size:var(--fs-3);font-weight:700}\n.qs.psg .prompt:focus{outline:none!important}\n@media (max-width:480px){.qtop:has(+.qs.psg-on)>.qtrack{display:none}}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- comprehension validator (P2-25), moved out of 37-comp.js by START-DIET (owner decision 2026-12-08: start-up diet) ----------
   Only tools/test.js (P2-25 to P2-29) and tools/learnw2-check.js call it, never the app: it is in the lazy part comp with the passages
   (d-comp.js), off the start-up path. Unchanged code. */
const COMPSTOP=new Set('the and was were her his she they them then that this with from have had has for are not but all can out one you its our your who how what when why where which than into over under after before while each some very just also too'.split(' '));
const compContent=t=>bankWords(t).map(w=>w.toLowerCase()).filter(w=>w.length>=3&&!COMPSTOP.has(w));
function compSyl(w){
  w=w.toLowerCase().replace(/[^a-z]/g,'');
  if(w.length<=3)return 1;
  w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');
  const m=w.match(/[aeiouy]{1,2}/g);
  return m?m.length:1;
}
// Flesch-Kincaid grade of a list of sentences
function compFK(sents){
  const ws=sents.flatMap(bankWords);
  const syl=ws.reduce((a,w)=>a+compSyl(w),0);
  return .39*ws.length/sents.length+11.8*syl/ws.length-15.59;
}
// problems with the passages of one grade (a spec for the grade must exist in COMPSPEC)
function compProblems(g){
  const sp=COMPSPEC[g],ps=COMP.filter(p=>p.g==g),p=[];
  if(!sp)return['COMPSPEC['+g+'] is missing'];
  const ids=new Set();
  for(const t of ['f','n']){
    const n=ps.filter(x=>x.type==t).length;
    if(n!==5)p.push('grade '+g+' has '+n+' '+(t=='f'?'fiction':'nonfiction')+' passages, needs 5');
  }
  const longest=[]; // is the right answer the longest choice?
  for(const x of ps){
    const w=x.id+': ';
    if(ids.has(x.id))p.push(w+'id used twice');
    ids.add(x.id);
    if(!/^g\d[fn]\d\d$/.test(x.id)||x.id[1]!=g||x.id[2]!=x.type)p.push(w+'id must look like g'+g+(x.type||'f')+'01');
    if(!Array.isArray(x.text)||!x.text.length||x.text.some(s=>typeof s!=='string'||!s.trim())){p.push(w+'text must be a list of sentences');continue}
    const words=x.text.flatMap(bankWords),lens=x.text.map(s=>bankWords(s).length);
    if(words.length<sp.words[0]||words.length>sp.words[1])p.push(w+words.length+' words, needs '+sp.words.join(' to '));
    if(Math.max(...lens)>sp.maxSent)p.push(w+'a sentence has '+Math.max(...lens)+' words, most is '+sp.maxSent);
    if(words.length/x.text.length>sp.sent)p.push(w+'sentences average '+(words.length/x.text.length).toFixed(1)+' words, most is '+sp.sent);
    const fk=compFK(x.text);
    if(fk>sp.fk)p.push(w+'reading grade '+fk.toFixed(1)+', most is '+sp.fk);
    const body=new Set(words.map(v=>v.toLowerCase()));
    if(x.qs.length!==5)p.push(w+'needs 5 questions');
    const types=x.qs.map(q=>q.t);
    for(const need of (Array.isArray(sp.need)?sp.need:sp.need[x.type]))if(!types.includes(need))p.push(w+'no '+need+' question');
    x.qs.forEach((q,j)=>{
      const ww=w+'qs['+j+'] ';
      if(!COMPTYPES[q.t])p.push(ww+'unknown type '+q.t);
      if(!Array.isArray(q.ev)||!q.ev.length||q.ev.some(i=>!Number.isInteger(i)||i<0||i>=x.text.length)){p.push(ww+'ev must list sentence indexes that exist');return}
      const evw=new Set(q.ev.flatMap(i=>compContent(x.text[i])));
      if(q.t=='detail'||q.t=='sequence'){
        const miss=compContent(q.a).filter(v=>!body.has(v));
        if(miss.length)p.push(ww+'answer words not in the passage: '+miss.join(' '));
        if(!compContent(q.a).some(v=>evw.has(v)))p.push(ww+'no answer word is in the evidence sentences');
      }
      if(q.t=='detail')for(const d of q.d){
        const c=compContent(d);
        if(c.length&&c.every(v=>evw.has(v)))p.push(ww+'wrong choice "'+d+'" is also supported by the evidence');
      }
      if(q.t=='vocab'){
        const m=/"([^"]+)"/.exec(q.q);
        if(!m)p.push(ww+'vocab question must quote the word');
        else if(!q.ev.some(i=>x.text[i].toLowerCase().includes(m[1].toLowerCase())))p.push(ww+'quoted word "'+m[1]+'" is not in the evidence sentence');
      }
      longest.push([q.a,...q.d].every(v=>v===q.a||v.length<q.a.length));
    });
  }
  const share=longest.filter(Boolean).length/(longest.length||1);
  if(share>.5)p.push('the right answer is the longest choice in '+Math.round(share*100)+'% of the questions (most 50%)');
  // the PASS items hold exactly these passages, in order
  for(const sk of ['comp','info']){
    const items=(PASS[sk]||[]).filter(q=>q.g==g);
    const want=ps.filter(x=>COMPSK[x.type]==sk);
    if(items.length!==want.length)p.push('PASS.'+sk+' has '+items.length+' grade '+g+' passages, COMP has '+want.length);
    items.forEach((it,i)=>{
      const x=want[i];
      if(x&&(it.text!==x.text.join(' ')||it.lv!==compLv(x.type,g)))p.push('PASS.'+sk+' '+it.id+' does not match its source');
    });
  }
  return p;
}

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
/* ---------- R4-B (owner decision 2026-12-16, round-3 fixes 7 and 4b): Mixed Practice, Daily Review and a world's test-out ----------
   Part comp (tools/build.py), which every way into a round loads first (compWait, 50-round.js: startMix, startReview, testOut), so
   none of this is on the start-up path (start-up had about 200 bytes left). Moved here from 50-round.js, then changed:
   - Mixed Practice and Daily Review use only stops the child has opened (mixOpen): played a round of it (S.maps keeps its key, 0
     after a round not passed, passed it) or tried its lesson (S.know). The first stop of a subject that is only open (Spanish or
     Discover never played: 1st and 3rd grade got Discover at 0/39, 6th grade the locked Food stop) is not one. R5-C1 (owner
     decision 2026-12-18, round-4 fix 2): nor is a stop of a world skipped by Find my level or a test-out (the test-out's stars put
     every stop's key in S.maps): there a stop counts only once played SPC.OWN first tries (59-review.js, as the check-ins count it)
     or its lesson tried. Placed or tested ahead, a 2nd grader got 10 of 10 1st-grade review and a 6th grader 4 of 19 6th-grade items.
     R6-B6 (owner decision 2026-12-19, decision B option 1): nothing else. The fill-in that gave a path (math, reading) with fewer
     than 2 stops opened the first stops of its start world is gone: a 4th grader placed at Multiply Mountain and Story Summit got
     Arrays, Easy Times Facts (5 × 0, 7 × 1) and spelling words before opening anything. A child with nothing opened gets the first
     math stop only (the map's own stop, mixGroups' last line).
   - A review item of a stop the child never opened (Mixed Practice served such stops before this fix, and a miss there made one)
     is dropped (revJunk), so Daily Review never asks it and Home stops counting it. R5-C1 (R7-B fix 1: and math or reading of a land ahead, revMine): only Spanish and Discover items: every
     math and reading item is a miss of the child's own in a round they played (a first Mixed Practice's start stops, a test-out, a
     skipped world's round), and so is a Spanish or Discover miss in a skipped world (its test-out). Before, a new child's misses
     were dropped once Find my level moved the start world, and "1 to review" opened a Mixed Practice instead (2nd grade).
   - A world's test-out asks every stop it skips: k = the world's stops, 10 at least (worldPool gives each stop once before any
     comes again), and passes at k - 1 right (finish, 50-round.js). Decimal Desert (14 stops) asked 10 and skipped all 14. */

// Tricky Mix / Mixed Practice: up to 7 due review items, then reached stops (no boss). R-01b: 50% recent (the last MIX_RECENT on each
// path), 30% weak (3+ tries under 80%, or 1 star), 20% older; an empty group gives its share to recent.
const MIX_W={recent:.5,weak:.3,old:.2},MIX_RECENT=10,MIX_SIDE=3,MIX_CORE=['math','read'];
// play-test 1 (a 5th grader got 1 + 1): stops of the child's grade and the one below, or from the world they started in (mixAt; review items too)
const mixAt=(p,n)=>{const w=PATHS[p].worlds;return PATHS[p].byLevel||w[n.wi].g>=Math.min(gradeOf()-1,w[startWorld(p)].g)};
// R4-B: a stop the child has opened (see the head; R5-C1: in a skipped world, only one played SPC.OWN first tries or its lesson tried)
// (mixOpen is in 55-missions.js since R6-B6: Home's Mixed Practice line names what it gives, MIS.mixL)
// R5-C1: a review item of this stop is the child's own: opened, or in a skipped world (a passed test-out's misses), or (math, reading)
// a stop open on the map or in a world the child has reached (R5-C1: an old save's misses in its own land stay). R7-B fix 1 (owner
// decision 2026-12-21, round-6 fix 1): not a stop of a land ahead (a failed test-out's, in an old save: it filled Mixed Practice,
// Daily Review and the review slots); a new failed test-out leaves none (toUndo)
const revMine=(p,n,i)=>mixOpen(p,n)||worldSkipped(p,n.wi)||MIX_CORE.includes(p)&&(unlocked(p,i)||n.wi<=curWorld(p));
// an item the child's own (and, b, in the band); an item of no stop at all, a demo skill, is kept as before
const revOwn=(it,b)=>{let f=0;for(const p in NODES)for(const[i,n]of NODES[p].entries())if(n.sk==it.sk&&n.lv==it.lv){if((!b||mixAt(p,n))&&revMine(p,n,i))return 1;f=1}return!f};
const revAt=it=>revOwn(it,1);
// R7-B fix 1: an item of a math or reading stop of a land ahead only (a failed test-out's, in an old save): dueItems (59-review.js)
// leaves it out, so Home's count, the review slots, Daily Review and the Game Room's facts never ask it (revJunk drops it)
const revLk=it=>{let f=0;for(const p of MIX_CORE)for(const[i,n]of NODES[p].entries())if(n.sk==it.sk&&n.lv==it.lv){if(revMine(p,n,i))return 0;f=1}return f};
// Spanish or Discover (the subjects Mixed Practice gives at most MIX_SIDE of)
const mixSide=x=>{const s=mastStop(x.sk,x.lv);return!!s&&!MIX_CORE.includes(s.p)};
// R4-B: drops the review items of stops the child never opened (revMine) as a review starts; returns how many. R7-B fix 1: dueItems
// (59-review.js) asks revLk before that
function revJunk(){const a=REV.get(),n0=a.length;
  for(let i=a.length-1;i>=0;i--)if(!revOwn(a[i]))a.splice(i,1);
  if(a.length<n0)save();return n0-a.length}
// R7-B fix 1: a failed test-out leaves no review item behind: the items as they were before it (toAsk keeps them: g.rv0); a passed one
// keeps its misses (R5-C1)
function toUndo(g){if(!g.rv0)return;const o=new Map(g.rv0.map(x=>[revKey(x),x])),a=REV.get();
  for(let i=a.length-1;i>=0;i--){const x=o.get(revKey(a[i]));if(!x)a.splice(i,1);else if(a[i].n!==x.n)a[i]=x}}
// ps: only these paths (MIX_CORE: math and reading); the stops are opened ones (mixOpen) up to the map's own stop
function mixGroups(ps){const out={recent:[],weak:[],old:[]};
  for(const p in NODES){if(ps&&!ps.includes(p))continue;const c=curNode(p),st=[];
    NODES[p].forEach((n,i)=>{if(n.sk!='boss'&&SK[n.sk]&&i<=c&&unlocked(p,i)&&mixAt(p,n)&&mixOpen(p,n))st.push([n,i])});
    st.forEach(([n,i],j)=>{if(j>=st.length-MIX_RECENT)return out.recent.push(n);const r=mastRec(nid(n));out[r&&r.n>=3&&r.p<.8||getSt(p,i)==1?'weak':'old'].push(n)})}
  if(!ps&&!out.recent.length&&!out.weak.length&&!out.old.length)out.recent.push(NODES.math[curNode('math')]); // R6-B6: not for math and reading alone (mixQs' cap of Spanish and Discover)
  return out}
function mixPick(gr){const x=rnd(),k=x<MIX_W.recent?'recent':x<MIX_W.recent+MIX_W.weak?'weak':'old';return pick(gr[k].length?gr[k]:gr.recent.length?gr.recent:gr.weak.length?gr.weak:gr.old)}
function mixQs(){revJunk();const gr=mixGroups(),cg=mixGroups(MIX_CORE),core=[...cg.recent,...cg.weak,...cg.old].length?cg:null,qs=[];let sd=0;
  // R4-B: a Spanish or Discover question past MIX_SIDE is left out while math or reading has a stop to give
  const put=q=>{if(!q)return 0;const s=mixSide(q);if(s&&core&&sd>=MIX_SIDE)return 0;sd+=s;qs.push(q);return 1};
  let r=0;for(const it of allMiss().filter(revAt)){if(r>=7)break;r+=put(revQ(it))} // P5-02: rebuilt from review items
  for(const q of spcMix()){sd+=mixSide(q);qs.push(q)} // SPACED-9: then up to 2 stops' check-ins that are due, within the day's cap (59-review.js)
  for(let t=0;qs.length<10;t++){const n=mixPick(core&&sd>=MIX_SIDE?core:gr),q=qNew(n.sk,n.lv,qs);if(!put(q)&&t>60)qs.push(q)}
  return qs}
// Daily Review (startReview, 59-review.js): the due items, most urgent first, once the items of stops never opened are dropped. Not
// filtered by grade band as Mixed Practice is: every item left is a miss of the child's own (revMine), and an item the
// review skipped would stay due for ever (Home's "1 due", the review mission never done)
function reviewQs(){revJunk();return dueItems(REVIEW_N).map(revQ).filter(Boolean)}

// a world's test-out: k questions, one per stop at least (see the head)
const toN=(p,wi)=>Math.max(10,NODES[p].filter(n=>n.wi==wi&&n.sk!='boss').length);
function toAsk(p,wi){const w=PATHS[p].worlds[wi],k=toN(p,wi),o=document.createElement('div');o.className='ovl rw-ovl';
  o.innerHTML=`<div class="rw-card" role="dialog" aria-modal="true"><div class="rw-disc">${ico('bolt',52)}</div><h2>Test out of ${esc(w.n)}?</h2>
   <p>${k} questions from this whole world. Get <b>${k-1} right</b> and you skip all of its stops!</p><div class="rw-acts">${UI.btn("Let's do it!",{kind:'primary',size:'lg',wide:true,icon:'bolt',id:'tgo'})}${UI.btn('Not now',{kind:'ghost',wide:true,id:'tno'})}</div></div>`;
  document.body.appendChild(o);o.querySelector('#tno').onclick=()=>o.remove();
  o.querySelector('#tgo').onclick=()=>{o.remove();SFX.whoosh();const bi=NODES[p].findIndex(n=>n.sk=='boss'&&n.wi==wi);G=newG({path:p,node:bi,sk:'test',test:{wi,k},n:k,pool:worldPool(p,wi,k),rv0:REV.get().map(x=>({...x}))});next()}}

/* R6-B1, B2, B7 (owner decision 2026-12-19, round-5 fixes 2 and 4, decision D): the end card of a round (finish, 50-round.js), here off
   the start-up path (every round waits for this part). */
// a test-out that can no longer pass: right first tries (a helped one counts half) and every new question left are under k - 1
const toLost=g=>g.score-hlp(g)+g.n-g.done<(g.test.k||10)-1;
// (rwSay, the end card's line queue, is in 50-round.js, at start-up)
// a failed test-out's tip: "So close!" only within 2 of the pass; under half right the new line (R6-B7, wording for the owner), else
// the same words without "So close!"; R8-B decision A: a test-out stopped early (e), the approved line
function toTip(sc,tk,n,half,e){return e?"Let's learn this land stop by stop.":half?`So close! Answers with the hint showing count half. Get ${tk} right on your own to test out.`
  :sc>=tk-2?`So close! Get ${tk} right to test out. Or play the stops one by one.`:sc*2<n?"Let's learn this land stop by stop.":`Get ${tk} right to test out. Or play the stops one by one.`}

/* R6-B3 (owner decision 2026-12-19, round-5 fix 6): "Remember this one?" brought a fact just fixed back as the very next question, and 3
   facts took 8 of 10 questions (1st grade). next() (50-round.js) books every question shown (g.ql: label -> [times, at]; g.qi: the
   questions so far), and a review slot (revSlot, 59-review.js) skips an item asked in this round fewer than REV_GAP questions ago, or
   twice already: the round's own question and a miss coming back (MIX-8) count. A fact comes back 3 questions later at the soonest
   (as a miss coming back does: BACK), and at most twice a round. */
const REV_GAP=3;
const qSeen=g=>{const l=g.ql||(g.ql={}),k=revLabel(g.q.label),x=l[k]||(l[k]=[0,0]);x[0]++;x[1]=g.qi=(g.qi|0)+1};
const revGap=(g,it)=>{const x=g.ql&&g.ql[it.label];return!x||x[0]<2&&(g.qi|0)+1-x[1]>=REV_GAP};
/* ---------- R5-D8 (owner decision 2026-12-18, round-4 fix D8): the Bonus game after a round with no subject of its own ----------
   Part comp (every way into a round loads it first: compWait, 50-round.js), so nothing here is on the start-up path. Mixed Practice,
   Daily Review, a boss or a test with no subject took any of math, reading and Spanish (a Pre-K child who had never opened Spanish got
   "Pop every diez"). Now only a subject the child has opened (a round played on its map, or a lesson tried: S.maps, S.know), at their
   grade: no words to read for Pre-K (math in its place) and Spanish numbers up to cinco, as Pre-K counts to 5. None opened: math. */
const bnOpen = p => !!NODES[p] && NODES[p].some(n => n.sk != 'boss' && (nid(n) in (S.maps[p] || {}) || !!(S.know && S.know[nid(n)])));
const bnArea = () => { const a = ['math', 'read', 'es'].filter(p => bnOpen(p) && !(p == 'read' && gradeOf() < 0)); return a.length ? pick(a) : 'math'; };
if (typeof balloons == 'function' && !balloons.bn) {
  const b0 = balloons;
  balloons = function (area, g) { return b0(g && (g.mix || g.boss || g.test) && !g.path ? bnArea() : area, g); };
  balloons.bn = 1;
}
if (typeof balloonRule == 'function' && !balloonRule.bn) {
  const r0 = balloonRule, big = () => SPN.num.slice(5).map(x => x[0]);
  balloonRule = function (area) { let r = r0(area); for (let k = 0; k < 30 && gradeOf() < 0 && r.es && big().includes(r.es); k++) r = r0(area); return r; };
  balloonRule.bn = 1;
}
/* ---------- R9-C (owner decision 2026-12-23, v236 review fix 10): the reading view of a passage question on a phone ----------
   Part comp (every way into a round loads it first: compWait, 50-round.js), so nothing here is on the start-up path. On a phone the
   passage panel (bankCtx, 37-bank.js) showed two lines of a story, or none, above the question and its answers. When the panel is too
   small for its words (under RDV.MIN lines show, and not all of them) the question screen has two views:
   - reading (.psg-on): the open panel fills the screen (50e-read.css), Hear the story at its top, and one big button, Next, goes on;
   - the question: the panel closed, its header a bar over the question ("Show"), which opens the reading view at the same place.
   The first question on a passage in a round starts reading, the others at the question (g.rd: passage -> scroll place). While a new
   passage is read the question is not read out (g.lock while renderQ's timer runs) and takes no key (RDV.keys); it is read out on
   going on, and the answer clocks start then. A screen with room (a tablet) keeps its panel as it was. */
const RDV = {
  MIN: 6,
  key: q => q.ctx.title + '|' + (q.ctx.text || q.ctx.html),
  // does the panel show too little? The lines (a dialogue: its rows) seen in the panel and the card, unless all are
  small(b) {
    const R = e => e.getBoundingClientRect(), p = b.querySelector('.bctx-p'), rows = [...b.querySelectorAll('.dl-l')], c = R(b), q = R(b.closest('.qarea')),
      top = Math.max(c.top, q.top), end = Math.min(c.bottom, q.bottom, innerHeight) + 1;
    if (!p) return rows.some(e => R(e).bottom > end) && rows.filter(e => R(e).bottom <= end).length < RDV.MIN;
    return R(p).bottom > end && (end - Math.max(R(p).top, top)) / parseFloat(getComputedStyle(p).lineHeight) < RDV.MIN;
  },
  // g: the round (G) or Find my level (PL)
  // (after every other change to the new screen, before it is painted: part hints makes a Pre-K to 1st grade card's buttons bigger)
  show(...a) { Promise.resolve().then(() => RDV.on(...a)); },
  on(g, q, alive, said) {
    if (!alive()) return;
    const d = $('.qs .bctx'), qs = d && d.closest('.qs'), b = d && d.querySelector('.bctx-b');
    if (!b || !q.ctx) return;
    const all = g.rd || (g.rd = {}), k = RDV.key(q);
    fit();
    if (!RDV.small(b)) return;
    const seen = k in all, t0 = Date.now(), go = document.createElement('div');
    go.className = 'psg-foot';
    go.innerHTML = UI.btn('Next', {kind: 'primary', size: 'lg', icon: 'go', cls: 'psg-go'});
    qs.classList.add('psg');
    qs.append(go);
    let first = !seen;
    const set = on => {
      d.open = on;
      qs.classList.toggle('psg-on', on);
      if (on) b.scrollTop = all[k] || 0;
      fit();
      if (on || !first) return;
      first = false;
      g.lock = false;
      if (typeof G != 'undefined' && g === G) { G.qt = Date.now(); actQStart(q.sk, q.lv); }
      hush();
      if (said && alive() && Date.now() - t0 > 400) say(q.say, null, q.lang == 'es' ? 'es' : null);
    };
    b.addEventListener('scroll', () => { if (d.open) all[k] = b.scrollTop; }, {passive: true});
    go.firstElementChild.onclick = () => { SFX.pop(1); set(false); const p = $('#prompt'); if (p) { p.tabIndex = -1; p.focus({preventScroll: true}); } };
    // Hide and Show in the panel's header are the same two moves (at once, not after the details element's own toggle)
    d.querySelector('.bctx-h').addEventListener('click', e => { e.preventDefault(); set(!d.open); });
    if (seen) return set(false);
    all[k] = 0;
    g.lock = true;
    setTimeout(() => { if (first && alive()) g.lock = false; }, 450);
    set(true);
  },
  // a key pressed in the reading view is not an answer to the hidden question; the panel, the buttons and scrolling keep theirs
  keys(e) { if (/^([0-9a-z./-]|Enter|Backspace)$/i.test(e.key) && $('.qs.psg-on') && !(e.target.closest && e.target.closest('button,summary'))) e.stopImmediatePropagation(); },
};
if (typeof addEventListener == 'function') addEventListener('keydown', RDV.keys, true);
// is a question read out at once? renderQ's own rule (50-round.js); placeSaid (45-placement.js, part sprint; placeQ calls RDV.show itself) is the same
const rdSaid = (q, gr = gradeOf()) => q.auto === 'must' || !!q.pk || !!((q.auto || q.say && gr > 0 && gr < 4) && S.voice) || !!(q.say && gradeCfg().auto === 'all');
if (typeof renderQ == 'function' && !renderQ.rd) {
  const r0 = renderQ;
  renderQ = function () {
    const g = G, q = G.q;
    r0();
    if (q.ctx && G === g && g.q === q) RDV.show(g, q, () => G === g && g.q === q && !g.dead, rdSaid(q));
  };
  renderQ.rd = 1;
}
/* Comprehension passages (P2-25: 2nd grade). Format and how to add a grade: header of src/js/37-comp.js.
   Fiction (type 'f') is the comp skill, level 3; nonfiction (type 'n') is the info skill, level 1. Original text, no brands, no real people.
   Append new grades below; never reorder or insert (saved review items remember a passage by its position). */

// ---- grade 2: 60-90 words, 5 questions: detail, sequence, vocabulary, main idea, inference ----
COMPSPEC[2]={words:[60,90],sent:11,maxSent:15,fk:3.5,need:['detail','sequence','vocab','main','infer']};
compAdd([
{id:'g2f01',g:2,type:'f',title:'The Lost Kite',text:[
  'Mia had a red kite with a long tail.',
  'One windy day, she ran to the park to fly it.',
  'The wind pulled hard, and the string slipped from her hand.',
  'The kite floated up over the trees.',
  'Mia felt sad and tried to follow it.',
  'Then she saw her friend Sam at the gate, holding the kite.',
  '"It landed on my fence," he said.',
  'Mia gave him a big hug, and they flew the kite together.'],
 qs:[
  {t:'detail',q:'What color was Mia\'s kite?',a:'red',d:['blue','green','yellow'],ev:[0]},
  {t:'sequence',q:'What happened right after the string slipped from Mia\'s hand?',a:'The kite floated over the trees',
   d:['Sam gave her a big hug at the gate','Mia flew the kite with Sam','Mia ran home to rest'],ev:[2,3]},
  {t:'vocab',q:'In this story, "floated" means...',a:'drifted through the air',d:['fell down fast','broke into bits','got very wet'],ev:[3]},
  {t:'main',q:'What is "The Lost Kite" mostly about?',a:'Mia loses her kite and gets it back',
   d:['Mia builds a brand new kite','Sam wins a kite contest at the park','A storm breaks the kite in two'],ev:[2,3,5,7]},
  {t:'infer',q:'How did Mia feel when she saw Sam with the kite?',a:'happy and thankful',d:['cross and upset','bored and a little sleepy','scared and shy'],ev:[5,7]}]},

{id:'g2f02',g:2,type:'f',title:'Ben and the Big Rain',text:[
  'Ben wanted to play ball outside.',
  'But dark clouds filled the sky, and rain began to fall.',
  'Ben sat by the window and frowned.',
  '"Why not splash instead?" asked Dad.',
  'Ben put on his boots and a yellow coat.',
  'He jumped in every puddle he could find.',
  'Water sprayed up high, and Ben laughed out loud.',
  'When he came in, he said, "Rain is not so bad!"'],
 qs:[
  {t:'detail',q:'What did Ben put on before he went out?',a:'boots and a yellow coat',d:['a blue hat, gloves and a scarf','a swim suit and fins','shorts and sandals'],ev:[4]},
  {t:'sequence',q:'What did Ben do before he put on his boots?',a:'He sat by the window and frowned',
   d:['He jumped in the puddles','He laughed out loud','He said rain is not so bad'],ev:[2,4]},
  {t:'vocab',q:'In this story, "frowned" means...',a:'made a sad or cross face',d:['gave a big smile','fell fast asleep','ran far away'],ev:[2]},
  {t:'main',q:'What is "Ben and the Big Rain" mostly about?',a:'Ben finds a fun way to enjoy a rainy day',
   d:['Ben loses his boots in a puddle','Ben and Dad go to a big ball game at the park','Ben stays inside all day and naps'],ev:[0,3,5,6]},
  {t:'infer',q:'Why did Ben say, "Rain is not so bad!"?',a:'He had fun in the puddles',
   d:['He wanted to stay inside','He lost his ball outside','Dad told him to say it'],ev:[5,6,7]}]},

{id:'g2f03',g:2,type:'f',title:'The Shy Turtle',text:[
  'Tilly the turtle was very shy.',
  'At the pond, the other turtles played tag on the log.',
  'Tilly watched from the reeds and said nothing.',
  'One day, a baby frog fell off the log and cried for help.',
  'Tilly swam fast and let the frog climb on her shell.',
  'She carried him safely to the bank.',
  'The turtles cheered, and Tilly smiled.',
  '"Come play with us!" they said, and she did.'],
 qs:[
  {t:'detail',q:'Where did Tilly carry the frog?',a:'to the bank',d:['to the log','to the reeds','to the deep end'],ev:[5]},
  {t:'sequence',q:'What happened after the baby frog cried for help?',a:'Tilly swam fast and let him climb up',
   d:['The turtles said, "Come play with us!"','The frog fell off the log','Tilly watched from the reeds'],ev:[3,4]},
  {t:'vocab',q:'In this story, "shy" means...',a:'nervous about talking to others',d:['loud and bossy','very fast','hungry and tired'],ev:[0]},
  {t:'main',q:'What is "The Shy Turtle" mostly about?',a:'Tilly helps a frog and makes new friends',
   d:['A frog teaches Tilly how to swim','Tilly wins a big game of tag with the turtles','The turtles move to a new pond'],ev:[3,4,6,7]},
  {t:'infer',q:'Why did the turtles ask Tilly to play?',a:'She was kind and brave',d:['She was the fastest swimmer','She had the biggest shell','She was the oldest turtle'],ev:[4,5,6,7]}]},

{id:'g2f04',g:2,type:'f',title:'The Cookie Surprise',text:[
  'Grandma baked a big batch of cookies.',
  'She set them on the table to cool.',
  'Then the phone rang, and she went to the hall.',
  'Max tiptoed into the kitchen.',
  'He took one cookie, then another, then a third.',
  'When Grandma came back, crumbs were on his shirt.',
  'Max looked down and turned red.',
  '"I am sorry," he said, "I will ask next time."',
  'Grandma smiled and shared a cookie with him.'],
 qs:[
  {t:'detail',q:'Where did Grandma put the cookies to cool?',a:'on the table',d:['in the hall','in a jar','on the porch'],ev:[1]},
  {t:'sequence',q:'What did Max do right after Grandma left the kitchen?',a:'He tiptoed in and took cookies',
   d:['He said he was sorry to her','He baked another big batch','He answered the ringing phone in the hall'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "batch" means...',a:'a group made at one time',d:['a kind of oven','a loud noise','a small plate'],ev:[0]},
  {t:'main',q:'What is "The Cookie Surprise" mostly about?',a:'Max takes cookies and then says sorry',
   d:['Grandma loses her phone at home','Max bakes cookies with Grandma','Max sells cookies at a small shop'],ev:[3,4,5,7]},
  {t:'infer',q:'How did Max feel when he looked at his shirt?',a:'sorry and embarrassed',d:['proud of what he did','sleepy from the long day','full of joy and pride'],ev:[5,6,7]}]},

{id:'g2f05',g:2,type:'f',title:'Zip the Robot',text:[
  'Zip was a small robot who loved to sweep.',
  'One night, his battery ran low and his lights went dim.',
  'Zip rolled slowly to the wall plug.',
  'But the cord was too short to reach.',
  'He beeped for help, and Nina woke up.',
  'She plugged in a longer cord.',
  'Soon, Zip\'s lights glowed bright again.',
  '"Thank you," he beeped, and he swept until morning.'],
 qs:[
  {t:'detail',q:'Why could Zip not reach the plug?',a:'The cord was too short',d:['The door was locked','His wheel was broken','Nina was asleep'],ev:[3]},
  {t:'sequence',q:'What did Nina do after she woke up?',a:'She plugged in a longer cord',
   d:['She swept the floor for Zip','She turned off all his lights','She gave him a brand new battery pack'],ev:[4,5]},
  {t:'vocab',q:'In this story, "dim" means...',a:'not bright',d:['very loud','very hot','broken in two'],ev:[1]},
  {t:'main',q:'What is "Zip the Robot" mostly about?',a:'Zip needs power and gets help from Nina',
   d:['Zip breaks the kitchen floor','Nina builds a brand new robot','Zip goes to sleep inside a box'],ev:[1,3,4,5,6]},
  {t:'infer',q:'What can you tell about Nina?',a:'She is kind and wants to help',d:['She is afraid of all small robots','She does not like to sweep','She is a robot too'],ev:[4,5,6]}]},

{id:'g2n01',g:2,type:'n',title:'Honey Bees',text:[
  'Honey bees live together in a hive.',
  'Each bee has a job to do.',
  'Some bees fly out to find flowers.',
  'They sip sweet nectar and carry it back.',
  'Other bees stay inside and take care of the babies.',
  'The bees turn nectar into honey.',
  'They store the honey in small wax rooms.',
  'Honey is food that helps the hive through the cold winter.'],
 qs:[
  {t:'detail',q:'What do bees carry back to the hive?',a:'nectar',d:['wax','water','seeds'],ev:[3]},
  {t:'sequence',q:'What do bees do after they bring nectar to the hive?',a:'They turn it into honey',
   d:['They fly out to find flowers','They carry water inside','They build new wax rooms'],ev:[3,5]},
  {t:'vocab',q:'In this passage, "hive" means...',a:'a home where bees live',d:['a big patch of flowers nearby','a jar for honey','a kind of wing'],ev:[0]},
  {t:'main',q:'What is this passage mostly about?',a:'How honey bees live and work',
   d:['How to cook with honey','Why flowers have bright colors','How bees sting people'],ev:[0,1,2,4,5]},
  {t:'infer',q:'What would happen if no bees went to find flowers?',a:'The hive would run out of food',
   d:['The flowers would grow faster','The babies would fly away','The wax rooms would melt'],ev:[2,3,5,7]}]},

{id:'g2n02',g:2,type:'n',title:'The Changing Moon',text:[
  'The moon does not make its own light.',
  'It shines because the sun lights it up.',
  'The moon moves around Earth.',
  'As it moves, we see more or less of its bright side.',
  'First, we see a thin curve in the sky.',
  'Then the curve grows into a half circle.',
  'Later, we see a big round circle.',
  'After that, the shape gets smaller again.'],
 qs:[
  {t:'detail',q:'What lights up the moon?',a:'the sun',d:['Earth','the stars','a lamp'],ev:[1]},
  {t:'sequence',q:'What shape do we see right after the thin curve?',a:'a half circle',d:['a big round circle','no moon at all','a bright star'],ev:[4,5]},
  {t:'vocab',q:'In this passage, "bright" means...',a:'full of light',d:['very small','far away','cold and wet'],ev:[3]},
  {t:'main',q:'What is this passage mostly about?',a:'Why the moon seems to change shape',
   d:['How the sun makes heat','How people travel to visit the moon','Why Earth is round'],ev:[2,3,4,5,6,7]},
  {t:'infer',q:'What would we see if the sun stopped shining on the moon?',a:'The moon would look dark',
   d:['The moon would look bigger','The moon would spin faster','The moon would shine the same'],ev:[0,1]}]},

{id:'g2n03',g:2,type:'n',title:'Frogs Grow Up',text:[
  'A frog starts life as a tiny egg in the water.',
  'After a few days, a tadpole hatches out.',
  'The tadpole has a tail and no legs.',
  'It swims and eats tiny plants.',
  'Soon, back legs grow, and then front legs.',
  'The tail gets shorter and shorter.',
  'At last, a young frog hops onto land.',
  'Now it can live on land and in water.'],
 qs:[
  {t:'detail',q:'What does a tadpole eat?',a:'tiny plants',d:['small fish','big bugs','frog eggs'],ev:[3]},
  {t:'sequence',q:'What grows after the back legs?',a:'front legs',d:['a longer tail','a new egg','two wings'],ev:[4]},
  {t:'vocab',q:'In this passage, "hatches" means...',a:'comes out of an egg',d:['falls into water','grows a long strong tail','jumps very high'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How a frog changes as it grows',
   d:['What frogs like to eat','Where frogs sleep at night','How to catch a frog'],ev:[0,1,4,6]},
  {t:'infer',q:'Why does a tadpole need a tail?',a:'to help it swim',d:['to help it hop','to catch its food','to dig in the mud'],ev:[2,3]}]},

{id:'g2n04',g:2,type:'n',title:'Growing a Plant',text:[
  'Plants need a few things to grow.',
  'First, put a seed in soft soil.',
  'Next, water the soil so it stays damp.',
  'Then, set the pot where the sun can shine on it.',
  'After some days, a tiny green shoot pops out.',
  'The shoot keeps growing taller each week.',
  'If you forget the water, the plant will droop.',
  'Daily care helps it stay strong.'],
 qs:[
  {t:'detail',q:'Where should you set the pot?',a:'where the sun can shine on it',d:['in a dark closet','under the bed','in the freezer'],ev:[3]},
  {t:'sequence',q:'What do you do right after you put the seed in the soil?',a:'water the soil',
   d:['set the pot in the sun','wait for a green shoot','pick the plant'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "droop" means...',a:'bend down and look weak',d:['grow very tall','turn bright red in the sun','float away'],ev:[6]},
  {t:'main',q:'What is this passage mostly about?',a:'How to help a seed grow into a plant',
   d:['How to cook with seeds','Why the sun is hot','How to build a pot'],ev:[0,1,2,3,5]},
  {t:'infer',q:'What will happen if you never water the plant?',a:'It will not grow well',
   d:['It will grow faster','It will turn into a tree','It will not need the sun'],ev:[2,6]}]},

{id:'g2n05',g:2,type:'n',title:'Penguins',text:[
  'Penguins are birds that cannot fly.',
  'Their wings work like flippers in the water.',
  'They swim fast to catch fish.',
  'Most penguins live in cold places.',
  'A thick layer of fat keeps them warm.',
  'When the wind blows, they stand close together.',
  'Then they take turns standing on the cold outer edge.',
  'This way, every penguin gets to be warm.',
  'Some penguins even carry an egg on their feet.'],
 qs:[
  {t:'detail',q:'What do penguins catch to eat?',a:'fish',d:['bugs','seeds','frogs'],ev:[2]},
  {t:'sequence',q:'What do penguins do after they stand close together?',a:'They take turns on the outer edge',
   d:['They swim far away from the wind','They catch more fish','They grow new feathers'],ev:[5,6]},
  {t:'vocab',q:'In this passage, "flippers" means...',a:'wings that work like paddles',d:['feathers that keep heat','feet that dig holes','tails that point up'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How penguins swim and stay warm',
   d:['How birds build nests','Why penguins fly south for winter','What penguins eat at the zoo'],ev:[1,2,4,5,6]},
  {t:'infer',q:'Why do penguins take turns on the outer edge?',a:'So no one stays cold all the time',
   d:['So they can swim faster','Because the middle is empty','To look for more fish'],ev:[5,6,7]}]}
]);

// ---- grade 3: 90-130 words, 5 questions: main idea, detail, cause and effect, vocabulary, character feeling (stories) or text feature (nonfiction) ----
COMPSPEC[3]={words:[90,130],sent:13,maxSent:18,fk:5,need:['main','detail','cause','vocab']};
compAdd([
{id:'g3f01',g:3,type:'f',title:'The Lost Book',text:[
  'Nina\'s library book was due on Friday, but it was not in her bag.',
  'She looked under her bed and behind the couch.',
  'She even checked the refrigerator, because she had been hungry the last time she read it.',
  'Nina felt worried, since she had promised the librarian she would be on time.',
  'Then she heard giggles from the next room.',
  'Her little brother Leo had stacked blocks into a tall tower, and the book was its roof.',
  '"I needed something flat," he said.',
  'Nina smiled and carefully lifted the book away.',
  'The tower wobbled, so she helped him build a new roof from a cookie tray.',
  'She returned the book on Thursday, one day early.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Nina searches for a lost book and finds it',
   d:['Nina and Leo build the tallest tower ever','Nina forgets to visit the library','Leo learns how to read a new book'],ev:[0,1,5,9]},
  {t:'detail',q:'Where did Nina find the book?',a:'As the roof of a tall tower',
   d:['Behind the couch','In the refrigerator','Under her bed'],ev:[5]},
  {t:'cause',q:'Why did Nina feel worried?',a:'She had promised to return the book on time',
   d:['She was too hungry to read','Her brother was angry with her','The librarian had lost her card'],ev:[0,3]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook from side to side',
   d:['fell flat on the floor','grew much taller','turned bright red'],ev:[8]},
  {t:'feel',q:'How did Nina feel when she could not find her book?',a:'worried that she might be late',
   d:['proud of her search','sleepy and bored','silly and cheerful'],ev:[3]}]},

{id:'g3f02',g:3,type:'f',title:'Rainy Day Recess',text:[
  'Rain fell all morning, so recess was moved inside.',
  'Kai groaned because he had wanted to play soccer.',
  'The other children sat at their desks with long faces.',
  '"We have no room to run," said Zoe.',
  'Kai looked at the chairs, the mats, and a long rope in the supply closet.',
  '"What if we make a game with these?" he asked.',
  'Soon the class had built an indoor obstacle course.',
  'Each child had to crawl under the rope, hop across the mats, and weave around the chairs.',
  'They timed each other with a clock, and everyone cheered.',
  'At the end of the day, Kai said it was the best rainy day ever.'],
 qs:[
  {t:'main',q:'What is "Rainy Day Recess" mostly about?',a:'A class turns a rainy recess into a fun game',
   d:['A class waits for the rain to stop','Kai wins a soccer game outside','Zoe teaches the class a new song'],ev:[0,4,6,9]},
  {t:'detail',q:'What did the children use to time each other?',a:'a clock',
   d:['a stopwatch','a sand timer','a song'],ev:[8]},
  {t:'cause',q:'Why did the class have recess inside?',a:'It rained all morning',
   d:['The playground was being painted','Kai had hurt his foot','The soccer ball was lost'],ev:[0]},
  {t:'vocab',q:'In this story, "groaned" means...',a:'made a sound of being unhappy',
   d:['laughed out loud','sang a short tune','asked a question'],ev:[1]},
  {t:'feel',q:'How did Kai feel at the end of the day?',a:'happy',
   d:['upset about the rain','tired and grumpy','jealous of Zoe'],ev:[9]}]},

{id:'g3f03',g:3,type:'f',title:'Lemonade for Sale',text:[
  'Marta set up a lemonade stand on the corner and waited.',
  'An hour passed, and nobody stopped.',
  'Then a man bought one cup, took a sip, and made a sour face.',
  '"It needs more sugar," he said politely.',
  'Marta tasted it and agreed, so she stirred in three spoonfuls of sugar.',
  'She also drew a bright sign with big yellow letters.',
  'Soon a line of neighbors stretched down the sidewalk.',
  'By afternoon, the pitcher was empty.',
  'Marta counted her coins and smiled.',
  'Next time, she planned to taste her lemonade first.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Marta makes her lemonade better',
   d:['Marta wins a big prize','Marta buys a new stand','A man teaches her to draw'],ev:[1,4,5,6]},
  {t:'detail',q:'How much sugar did Marta stir in?',a:'three spoonfuls',
   d:['two spoonfuls','one whole cup','a pinch'],ev:[4]},
  {t:'cause',q:'Why did Marta add more sugar?',a:'The lemonade tasted too sour',
   d:['The sign was hard to read','She ran out of cups','Her neighbors asked for ice'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "politely" means...',a:'in a kind way',
   d:['in a loud voice','with a big grin','in a rush'],ev:[3]},
  {t:'feel',q:'How did Marta feel when she counted her coins?',a:'pleased with her work',
   d:['worried about the sour taste','angry at the man','too tired to count'],ev:[8]}]},

{id:'g3f04',g:3,type:'f',title:'Eli and the Puppy',text:[
  'Eli found a small brown puppy shivering near the bus stop.',
  'It had no collar, so he could not tell who owned it.',
  'Eli carried the puppy home and gave it a bowl of water.',
  '"We must find its family," he told his mom.',
  'Together they made a poster with a drawing of the puppy and their phone number.',
  'They taped it to the lamp posts along Maple Street.',
  'That evening, the phone rang.',
  'A girl named Rosa said her puppy, Pepper, had slipped out the gate.',
  'When Rosa arrived, Pepper leaped into her arms and licked her chin.',
  'Eli felt a little sad to say goodbye, but mostly he felt proud.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Eli helps a lost puppy get home',
   d:['Eli gets a new pet puppy','Rosa teaches Eli to draw','A bus stop is moved to Maple Street'],ev:[0,3,4,8]},
  {t:'detail',q:'What was on the poster?',a:'a drawing of the puppy',
   d:['a map of Maple Street','a photo of Rosa','a picture of the bus stop'],ev:[4]},
  {t:'cause',q:'Why could Eli not tell who owned the puppy?',a:'The puppy had no collar',
   d:['The puppy ran away from him','Nobody was at the bus stop','His mom said it was too late'],ev:[1]},
  {t:'vocab',q:'In this story, "shivering" means...',a:'shaking from the cold',
   d:['running very fast','sleeping on the ground','barking loudly'],ev:[0]},
  {t:'feel',q:'How did Eli feel at the end of the story?',a:'proud, with a little sadness',
   d:['bored and sleepy','angry at Rosa','afraid of the puppy'],ev:[9]}]},

{id:'g3f05',g:3,type:'f',title:'Dev\'s Paper Boat',text:[
  'Dev built a boat from paper for the class boat race.',
  'He set it on the water, and it sank in a few seconds.',
  'His teammates frowned, and Dev felt like giving up.',
  'Then he remembered that wax keeps water out.',
  'He rubbed a candle stub along the bottom and sides until they shone.',
  'When he tried again, the boat floated across the tub.',
  'Then he added three pennies as cargo, and it still floated.',
  'The class clapped when his boat crossed the finish line first.',
  'Dev learned that one small change can fix a big problem.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Dev fixes his boat so that it floats',
   d:['Dev loses the boat race on purpose','Dev collects pennies from his class','Dev builds a boat out of candles'],ev:[1,3,4,5]},
  {t:'detail',q:'What did Dev rub on the boat?',a:'a candle stub',
   d:['a wet sponge','a coat of paint','a piece of tape'],ev:[4]},
  {t:'cause',q:'Why did the boat float the second time?',a:'The wax kept the water out',
   d:['The pennies made it heavier','The tub was filled with less water','His teammates held it up'],ev:[3,4,5]},
  {t:'vocab',q:'In this story, "cargo" means...',a:'things a boat carries',
   d:['the sails of a boat','a prize for the winner','the front end of a boat'],ev:[6]},
  {t:'feel',q:'How did Dev feel right after his boat sank?',a:'ready to give up',
   d:['excited to race','proud of his work','calm and sleepy'],ev:[2]}]},

{id:'g3n01',g:3,type:'n',title:'How Bees Make Honey',text:[
  'Honey bees make honey from a sweet liquid called nectar.',
  'First, a worker bee visits flowers and drinks nectar with her long tongue.',
  'She stores the nectar in a special stomach and flies back to the hive.',
  'There, other bees mix the nectar in their mouths and pass it along.',
  'Next, the bees spread the nectar into wax cells.',
  'They fan their wings to dry it out until it becomes thick honey.',
  'Finally, they cover each cell with a lid of wax.',
  'The honey stays safe inside until the bees need food in winter.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How bees turn nectar into honey',
   d:['How bees build wax hives','Why flowers grow in spring','How bees keep warm in winter'],ev:[0,1,3,5]},
  {t:'detail',q:'What does a worker bee use to drink nectar?',a:'her long tongue',
   d:['her sharp stinger','her wings','her six legs'],ev:[1]},
  {t:'cause',q:'Why do bees fan their wings over the honey?',a:'To dry it until it is thick',
   d:['To cool the hive down for winter','To call other bees to the flowers','To keep ants out of the cells'],ev:[5]},
  {t:'vocab',q:'In this passage, the "hive" is...',a:'the home where bees live',
   d:['a flower that makes nectar','a tool for making wax','a kind of honey'],ev:[2]},
  {t:'feature',q:'The words "First," "Next," and "Finally" are used to show...',a:'the order of the steps',
   d:['which bee is the biggest','where the flowers grow','how much honey is made'],ev:[1,4,6]}]},

{id:'g3n02',g:3,type:'n',title:'Shapes of the Moon',text:[
  'The Moon does not make its own light.',
  'It shines because it reflects light from the Sun.',
  'The Sun always lights up half of the Moon.',
  'As the Moon travels around Earth, we see different amounts of that bright half.',
  'This is why the Moon seems to change shape.',
  'When we see the whole bright half, it is called a full moon.',
  'When the bright half faces away from us, we cannot see it, and that is a new moon.',
  'It takes about one month for the Moon to go through all of its shapes.',
  'Then the pattern begins again.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why the Moon changes shape',
   d:['How the Sun makes its own light','How far away the Moon is from Earth','Why the Sun rises each morning'],ev:[3,4,7]},
  {t:'detail',q:'What does the Moon reflect?',a:'light from the Sun',
   d:['heat from Earth','light from the stars','water from the sea'],ev:[1]},
  {t:'cause',q:'Why does the Moon seem to change shape?',a:'We see more or less of its bright half as it moves',
   d:['Earth blocks the Moon every night','The Moon makes less light each week','Clouds cover part of the Moon'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "reflects" means...',a:'bounces back',
   d:['gives away','soaks up','turns off'],ev:[1]},
  {t:'feature',q:'What does the title tell the reader?',a:'It names the topic: the shapes of the Moon',
   d:['It tells a story about a girl','It lists the planets in order','It shows how to make a telescope'],ev:[4]}]},

{id:'g3n03',g:3,type:'n',title:'Rain Forest Layers',text:[
  'A rain forest has four layers, and each one is home to different living things.',
  'The tallest trees poke out above the rest in the top layer, called the emergent layer.',
  'Below it is the canopy, where leaves grow so thick that they form a green roof.',
  'Many monkeys, birds, and frogs live in the canopy.',
  'The understory is darker and has small trees and bushes.',
  'On the forest floor, it is dim and damp.',
  'Only a little sunlight can get through the thick leaves above.',
  'Because of this, few plants grow on the ground.',
  'Fallen leaves rot quickly there and feed the soil.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The four layers of a rain forest',
   d:['The animals of a desert','How trees grow from seeds','Why rain forests get so much rain'],ev:[0,2,4,5]},
  {t:'detail',q:'Which animals live in the canopy?',a:'monkeys, birds, and frogs',
   d:['snakes, bats, and ants','deer, wolves, and bears','fish, turtles, and crabs'],ev:[3]},
  {t:'cause',q:'Why do few plants grow on the forest floor?',a:'Only a little sunlight reaches the ground',
   d:['The soil is too dry','Too many monkeys live there','The trees drop too few leaves'],ev:[6,7]},
  {t:'vocab',q:'In this passage, "dim" means...',a:'not very bright',
   d:['very loud','full of animals','hot and dry'],ev:[5]},
  {t:'feature',q:'How does the passage help you understand the word "canopy"?',a:'It says the leaves form a green roof',
   d:['It shows a picture of a monkey','It lists the animals that eat leaves','It puts the word in a title'],ev:[2]}]},

{id:'g3n04',g:3,type:'n',title:'How Maps Help Us',text:[
  'A map is a drawing that shows where places are.',
  'Most maps have a key that explains the small pictures, called symbols.',
  'A tree symbol might show a park, and a blue line might show a river.',
  'Many maps also have a compass rose, which points out north, south, east, and west.',
  'If you know which way is north, you can tell which way to walk.',
  'Some maps have a scale, too.',
  'The scale tells how far a short line on the map is in real life.',
  'For example, one inch on the map might equal one mile on the ground.',
  'With these tools, a map can guide you to a place you have never visited.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The parts of a map and how they help us',
   d:['How to draw a picture of a park','Why rivers are blue','Where the oldest maps were found'],ev:[0,1,3,5,8]},
  {t:'detail',q:'What does the key of a map explain?',a:'the small pictures',
   d:['the names of cities','the age of the map','the best road to take'],ev:[1]},
  {t:'cause',q:'Why is a compass rose useful?',a:'It shows which way is north, south, east, and west',
   d:['It tells how long a trip will take','It shows where the rivers begin','It lists the streets in order'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "symbols" are...',a:'small pictures that stand for things',
   d:['long roads between towns','the names of mapmakers','words printed in red'],ev:[1]},
  {t:'feature',q:'Which part of a map tells how far apart two places are?',a:'the scale',
   d:['the key','the compass rose','the title'],ev:[5,6]}]},

{id:'g3n05',g:3,type:'n',title:'How Seeds Travel',text:[
  'Plants cannot walk, so their seeds need other ways to travel.',
  'Some seeds, like those of the dandelion, have fluffy parts that catch the wind.',
  'The wind carries them far from the parent plant.',
  'Other seeds, such as burrs, have tiny hooks.',
  'These hooks stick to the fur of passing animals.',
  'The animals carry the seeds along until they brush them off.',
  'Later, the seeds drop to the ground and begin to grow.',
  'Coconuts travel by water.',
  'A coconut can float across the sea and sprout on a faraway beach.',
  'Moving away gives young plants room to grow.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Ways that seeds travel to new places',
   d:['How animals find food in the fur','Why dandelions are yellow','How to plant a garden at home'],ev:[0,1,3,6]},
  {t:'detail',q:'What do burrs have that lets them stick to fur?',a:'tiny hooks',
   d:['fluffy parts','a hard shell','sweet juice'],ev:[3,4]},
  {t:'cause',q:'Why can dandelion seeds travel far?',a:'Their fluffy parts catch the wind',
   d:['They float on the sea','Animals eat them and fly away','Their roots pull them along'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "sprout" means...',a:'start to grow',
   d:['float away','break open','dry out'],ev:[8]},
  {t:'feature',q:'Why does the writer name the dandelion, the burr, and the coconut?',a:'They are examples of different ways seeds travel',
   d:['They are the only plants in the world','They are all grown in the same garden','They are the largest seeds'],ev:[1,3,7]}]}
]);

// ---- grade 4 (P2-27): 130-180 words, 5 questions: main idea, inference, summary choice, vocabulary, and theme (fiction) or text structure (nonfiction) ----
// comp level 5 (fiction), info level 3 (nonfiction)
COMPSPEC[4]={words:[130,180],sent:17,maxSent:24,fk:7,need:{f:['main','infer','summary','vocab','theme'],n:['main','infer','summary','vocab','structure']}};
compAdd([
{id:'g4f01',g:4,type:'f',title:'The Tuba Problem',text:[
  'Tomás was the smallest kid in the school band, and he had been given the biggest instrument, a shiny brass tuba.',
  'Every time he blew into it, the tuba let out a loud honk like an angry goose.',
  'The other students giggled, and Tomás wanted to quit.',
  '"Every player sounds funny at first," said Ms. Reyes, the band teacher.',
  'She showed him how to sit tall and breathe from his belly instead of his cheeks.',
  'That night Tomás practiced in the garage for twenty minutes, even though his lips felt tired.',
  'He practiced again the next day, and the next.',
  'By Friday, the honks had turned into low, round notes.',
  'At the school concert, the band played a slow song, and Tomás\'s deep notes held the whole tune together.',
  'When it ended, the same students who had giggled cheered the loudest.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Tomás gets better at the tuba by practicing',
   d:['Tomás is picked to lead the school band','A teacher gets upset about a goose in the music room','Tomás trades his tuba for a smaller instrument'],ev:[0,5,7,8]},
  {t:'infer',q:'Why did the students who had giggled cheer the loudest at the end?',a:'They were surprised by how well he played',
   d:['Ms. Reyes had asked them to cheer','They wanted the long concert to be over','They still thought the tuba was a funny sound'],ev:[9,8]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A boy practices until he can play the tuba well',
   d:['A band gets in trouble for being too noisy','A boy quits the band because others laugh at him','A boy wins a prize for the loudest tuba honk'],ev:[0,4,7,9]},
  {t:'vocab',q:'In this story, "giggled" means...',a:'laughed in a quiet, silly way',d:['shouted in an angry voice','whispered a secret to a friend nearby','clapped with excitement'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'With steady practice, a hard thing gets easier',
   d:['Small kids should wait to join a band','It is best to quit when others laugh','Loud music is better than quiet music'],ev:[4,5,6,7]}]},

{id:'g4f02',g:4,type:'f',title:'The Whale Book',text:[
  'Priya loved the library book about whales, and she had read it three times before it was due on Friday.',
  'On Thursday night, she looked for the book so she could pack it, but it was nowhere in sight.',
  'She searched under her bed, behind the couch, and inside every drawer.',
  'Her stomach felt tight, and for a moment she thought about pretending she had never borrowed it.',
  'Then she remembered Mr. Okafor saying that mistakes are easy to fix when people are honest.',
  'In the morning, Priya went to the desk and told him the whole truth.',
  '"I lost your whale book," she said quietly. "I am so sorry."',
  'Mr. Okafor, the librarian, smiled and said that books get lost all the time.',
  'He asked her to look one more time while he helped the next child.',
  'Priya unzipped the small pocket of her backpack, the one she never used, and there was the book.',
  'She handed it over with a huge grin, glad she had told the truth instead of hiding it.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Priya tells the truth about a lost library book',
   d:['Priya reads a book about whales three times','A librarian loses a book and asks a child for help','Priya decides to keep a book that she loves'],ev:[1,5,6,10]},
  {t:'infer',q:'How did Priya most likely feel as she walked to the library desk?',a:'nervous, but ready to do the right thing',
   d:['proud that she had kept a secret','bored and eager to get home','angry at the librarian for asking'],ev:[5,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'After losing a book, a girl admits it and then finds it',
   d:['A girl hides a lost book so no one will find out','A librarian looks all over school for a lost book','A girl reads a whale book three times and then moves away'],ev:[1,5,9,10]},
  {t:'vocab',q:'In this story, "honest" means...',a:'telling the truth',d:['working very fast','keeping quiet about things','being very polite'],ev:[4]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Telling the truth is better than hiding a mistake',
   d:['You should always keep a book in your backpack','It is smart to search every room before you ask for help','Librarians do not mind when a book is lost for good'],ev:[4,5,10]}]},

{id:'g4f03',g:4,type:'f',title:'Lena\'s Rainy Day Stand',text:[
  'Lena had saved lemons, sugar, and cups for weeks so she could open a lemonade stand on Saturday.',
  'When she woke up, gray clouds hung low and a chilly rain tapped on the window.',
  'Lena set up her table anyway and waited under a big umbrella.',
  'An hour passed, and not one person stopped, because nobody wants a cold drink on a cold day.',
  'She was ready to pack up and go inside.',
  'Then her grandfather brought out a pot of warm apple cider and a bag of cinnamon sticks.',
  'Lena had an idea.',
  'She crossed out the word lemonade on her sign and wrote warm cider instead.',
  'Soon neighbors in raincoats lined up, holding out their coins for a hot cup.',
  'By noon the pot was empty, and Lena had earned more than she had planned.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Lena changes her plan so her stand works in the rain',
   d:['Lena wins a prize for the best lemonade in town','Lena and her grandfather bake apple pies for a fair','Lena gives up and waits inside for the sun to come out'],ev:[1,3,5,7,9]},
  {t:'infer',q:'Why did the neighbors line up for the cider?',a:'A hot drink felt good on a chilly, rainy day',
   d:['They had already bought lemonade from Lena earlier','Lena sold it for less than any other stand','Her new sign was the biggest one on the street'],ev:[8,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'Rain spoils her plan, so Lena sells warm cider',
   d:['Lena sells all her lemonade by noon on a sunny day','Lena\'s grandfather runs the stand while she watches','Lena waits in the rain and then goes home'],ev:[1,3,5,7,9]},
  {t:'vocab',q:'In this story, "chilly" means...',a:'cool enough to feel cold',d:['bright and sunny','noisy and loud','warm and cozy by the fire'],ev:[1]},
  {t:'theme',q:'Which lesson does this story teach?',a:'When a plan fails, a new idea can save the day',
   d:['Cold drinks sell best when it rains','You should never change a sign once it is made','Grandparents always know what to do'],ev:[4,6,7,9]}]},

{id:'g4f04',g:4,type:'f',title:'The Big Crumb',text:[
  'Early one morning, Ruby the ant found a crumb of bread that was bigger than she was.',
  '"Dinner for the whole colony!" she cheered.',
  'She pushed with all her might, but the crumb would not budge.',
  'Her friend Otis came to help, yet two ants could not move it either.',
  'Soon more ants arrived, and each one pushed from a different side.',
  'The crumb only wobbled in place while the ants bumped into one another and grumbled.',
  'Then old Mabel climbed onto a pebble and called, "Everyone, line up on this side, and push when I count to three!"',
  'The ants squeezed into one long row and pushed together.',
  'The crumb began to slide, slowly at first and then faster, all the way to the nest.',
  'That night, the whole colony shared the feast.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Ants find a way to move a crumb that is too big for one',
   d:['An ant builds a new nest under a pebble by the path','Two ants race to see who is faster','Mabel gets lost on her way home'],ev:[0,2,6,7,8]},
  {t:'infer',q:'Why did the crumb only wobble when many ants first came to help?',a:'They pushed from different sides instead of together',
   d:['The ants were too tired from digging all night','The crumb was stuck fast to the ground by sticky tree sap','Ruby told everyone to stop pushing'],ev:[4,5]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'The ants move a big crumb by pushing together',
   d:['Ruby eats a crumb alone and goes back to the nest','Otis and Ruby carry a crumb while others watch','Mabel finds a pebble and uses it to carry food'],ev:[0,2,6,7,8]},
  {t:'vocab',q:'In this story, "budge" means...',a:'move even a little',d:['break into pieces','taste very sweet and sticky','fall over'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Teamwork can solve problems one alone cannot',
   d:['The biggest ant is always the strongest','Grumbling helps a job get done faster','Food tastes best when it is eaten at night'],ev:[3,5,7,8]}]},

{id:'g4f05',g:4,type:'f',title:'Room 12',text:[
  'On his first day at Maple School, Amir walked into Room 12 holding his backpack straps tightly.',
  'Everyone else already knew each other, and no one seemed to notice him.',
  'At lunch, he sat at the end of a long table and drew tiny dragons on his napkin.',
  'Chloe, who sat across from him, leaned over and asked, "Did you draw those?"',
  'Amir nodded, a little shy.',
  'That afternoon, Mr. Park asked the class to make a poster for the science fair, but nobody could decide what to put on it.',
  'Chloe said that Amir should draw the picture.',
  'Amir sketched a bold, colorful volcano, and the others added labels and facts.',
  'When the poster was finished, the whole class clapped.',
  'At recess, three kids asked him to join their game, and Amir\'s shoulders finally relaxed.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'A new student makes friends by sharing his art',
   d:['A class argues about which science fair to join','Mr. Park teaches the class all about volcanoes','Chloe loses her lunch and a new student helps'],ev:[2,3,6,7,9]},
  {t:'infer',q:'Why was Amir holding his backpack straps tightly on the first day?',a:'He felt nervous about being new',
   d:['He was in a hurry to get to lunch','His backpack was too heavy to carry','He wanted to leave before class began'],ev:[0,1]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A shy new student shares his art and makes friends',
   d:['A student draws dragons all day and wins a big prize','A teacher asks Chloe to judge a science fair','A new student decides to sit alone at lunch'],ev:[1,2,6,7,9]},
  {t:'vocab',q:'In this story, "bold" means...',a:'strong and easy to see',d:['small and faint','plain and gray','smooth and cold'],ev:[7]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Sharing what you do well can help you make friends',
   d:['It is best to eat lunch alone','Science fair posters are the best part of every school day','Being new is always easy for everyone'],ev:[2,6,7,9]}]},

{id:'g4n01',g:4,type:'n',title:'How Paper Is Made',text:[
  'Most paper starts as a tree.',
  'First, workers cut logs into small chips about the size of a coin.',
  'The chips are cooked in water and chemicals until they break apart.',
  'This makes a wet, mushy mix called pulp.',
  'Next, the pulp is washed, and sometimes it is bleached to make it white.',
  'Then it is spread in a thin layer on a long moving screen.',
  'Water drips through the tiny holes in the screen, but the wood fibers stay on top.',
  'Heavy rollers press the layer flat and squeeze out more water.',
  'After that, hot rollers dry the sheet until it is stiff.',
  'The fibers lock together as they dry, and that is what makes paper strong.',
  'Finally, the long sheet is rolled up and cut into smaller pieces.',
  'Many mills also mix old paper into the pulp, which saves trees.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How paper is made from trees',
   d:['Why trees grow so tall','How to fold paper into shapes','Why some paper is white'],ev:[0,1,3,10]},
  {t:'infer',q:'Why does the screen need tiny holes?',a:'So water can drain while fibers stay',
   d:['So the pulp turns white','So the rollers can grab the sheet','So the chips get smaller'],ev:[6]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Wood is cooked into pulp, then pressed and dried into paper',
   d:['Trees are cut down and sold as logs','Paper is cut into pieces and sold','Pulp is a wet mix that is hard to use'],ev:[1,3,7,8]},
  {t:'vocab',q:'In this passage, "pulp" means...',a:'a wet, mushy mix of wood',d:['a hard wooden chip','a thin dry sheet','a heavy metal roller'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It tells steps in time order',
   d:['It compares two kinds of trees','It explains a problem and its solution','It describes one place in detail'],ev:[1,4,5,8,10]}]},
{id:'g4n02',g:4,type:'n',title:'Frogs and Toads',text:[
  'Frogs and toads look alike, and they are close relatives.',
  'Both are amphibians, so both begin life in water as tadpoles and later grow legs and lungs.',
  'Both eat insects, which they catch with a long, sticky tongue.',
  'Still, there are some clear differences.',
  'Most frogs have smooth, moist skin, while most toads have dry, bumpy skin.',
  'Frogs have long back legs that help them leap far, but toads have shorter legs and take small hops.',
  'Frogs stay close to ponds and streams, where it is easy to keep their skin moist.',
  'Toads spend more time on dry land and go to water mainly to lay eggs.',
  'Many frogs also have webbed back feet, which help them swim well.',
  'Knowing these clues can help you tell the two animals apart when you see one outdoors.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How frogs and toads are alike and different',
   d:['How tadpoles grow into frogs','Where frogs and toads find insects','Why toads have dry, bumpy skin'],ev:[0,3,4,5,7]},
  {t:'infer',q:'A bumpy animal with short legs is found far from any pond. It is most likely...',a:'a toad',
   d:['a frog','a young tadpole','a kind of insect'],ev:[7,4,5]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Frogs and toads are related, but differ in key ways',
   d:['Frogs and toads are really one animal with two names','Toads catch insects much better than frogs do','Amphibians spend their whole lives in the water'],ev:[0,4,5,7]},
  {t:'vocab',q:'In this passage, "leap" means...',a:'jump a long way',d:['crawl very slowly','dig a deep hole','swim underwater'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It shows how two things are alike and different',
   d:['It tells what happens first, next, and last in time','It names a problem and then solves it','It gives a cause and then lists its effects'],ev:[0,2,3,4]}]},

{id:'g4n03',g:4,type:'n',title:'Why We Have Seasons',text:[
  'Many places on Earth have warm summers and cold winters.',
  'Some people think Earth moves closer to the sun in summer, but that is not the reason.',
  'The real cause is that Earth is tilted.',
  'Earth spins around an imaginary line called its axis, and that line leans to one side.',
  'As Earth travels around the sun each year, the lean always points the same way in space.',
  'For part of the year, the top half of Earth leans toward the sun.',
  'Sunlight hits that half more directly, and its days are longer, so it has summer.',
  'At the same time, the bottom half leans away from the sun and has winter.',
  'Six months later, the two halves trade places.',
  'That is why it can be summer in Australia while it is winter in Canada.',
  'Without the tilt, there would be almost no seasons at all.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why Earth has seasons',
   d:['How fast Earth spins each day','Why the sun is so hot','How people travel to Australia'],ev:[2,5,6,7]},
  {t:'infer',q:'A town in the bottom half of Earth is having summer. What is true about the top half?',a:'It is having winter',
   d:['It is having summer too','It has stopped spinning','It is closer to the sun'],ev:[5,7,8]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Earth\'s tilt makes each half face the sun at different times',
   d:['Earth moves closer to the sun every summer','The sun gets hotter in summer and cooler in winter','Australia and Canada always have the same weather'],ev:[2,4,5,8]},
  {t:'vocab',q:'In this passage, "axis" means...',a:'an imaginary line Earth spins around',d:['a path around the sun','a kind of season','a line on a map'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It explains a cause and its effects',
   d:['It lists steps for making something','It tells a story about a family trip','It describes one animal using facts'],ev:[2,6,7,10]}]},
{id:'g4n04',g:4,type:'n',title:'Lighthouses',text:[
  'Long ago, sailors faced a big problem at night.',
  'Rocky coasts were hard to see in the dark, and ships could crash into hidden rocks.',
  'To solve it, people built tall towers called lighthouses along the shore.',
  'At the top of each tower, a strong light shone out across the water.',
  'Later, a curved glass lens gathered the light into a bright beam that could be seen from many miles away.',
  'Each lighthouse flashes in its own pattern, so a sailor can tell which one it is.',
  'A captain can match the pattern to a map and learn where the ship is.',
  'In fog, some lighthouses also sound a loud horn to warn ships.',
  'Today, most ships also use computers and satellites to find their way, but many lighthouses still shine.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How lighthouses help ships stay safe',
   d:['How sailors build tall towers','Why ships sail only at night','How satellites find rocky coasts'],ev:[1,2,5,6]},
  {t:'infer',q:'Why were lighthouses built as tall towers?',a:'A high light can be seen from farther away',
   d:['Tall towers kept fog from reaching the shore','Short towers cost too much to build','Sailors liked to climb up and rest'],ev:[2,4]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Lighthouses use light and signals to guide ships',
   d:['Sailors avoid the sea at night and in fog','Satellites have replaced all lighthouses today','Lighthouses store lenses for ships that need them'],ev:[1,2,5,7]},
  {t:'vocab',q:'In this passage, "lens" means...',a:'a curved piece of glass that bends light',
   d:['a tall stone tower on a hill','a loud horn that warns ships','a paper map of the coast'],ev:[4]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It names a problem and tells how it was solved',
   d:['It describes steps in order','It compares two kinds of towers','It tells how one event caused another'],ev:[0,1,2]}]},

{id:'g4n05',g:4,type:'n',title:'The Clever Octopus',text:[
  'An octopus is a sea animal with a soft body and eight strong arms.',
  'With no bones, an octopus can squeeze through a space almost as small as its beak, the only hard part of its body.',
  'This helps it hide in narrow cracks between rocks on the sea floor.',
  'An octopus also hides by changing color.',
  'Special cells in its skin let it match the sand, rocks, or seaweed around it.',
  'If a hungry fish gets close, an octopus can squirt a cloud of dark ink and dart away.',
  'Octopuses are also very smart for animals without a backbone.',
  'In labs, they have learned to open jars and find their way through mazes.',
  'In the wild, octopuses mostly eat crabs, shrimp, and clams.',
  'Strangest of all, an octopus has three hearts and blue blood.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The special body and skills of an octopus',
   d:['How octopuses lay eggs in the sea','Why mazes are hard for fish','How hearts pump blue blood'],ev:[0,1,3,6,9]},
  {t:'infer',q:'Why is it hard for a hungry fish to catch an octopus?',a:'The octopus can hide, squirt ink, and swim away fast',
   d:['The octopus is bigger than most fish','Its hard beak breaks the fish\'s teeth','It lives only in very deep water, far away from all fish'],ev:[5,3,2]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'An octopus is a soft, clever animal that can hide well',
   d:['An octopus is a hard-shelled animal that rests on sand','An octopus has arms and spends its life in mazes','An octopus is a large fish that is easy to catch'],ev:[0,2,4,7]},
  {t:'vocab',q:'In this passage, "dart" means...',a:'move away quickly',d:['sink slowly','sleep deeply','grow larger'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It describes one animal using facts and examples',
   d:['It lists steps in time order from first to last one','It compares two sea animals','It gives a problem and a solution'],ev:[0,3,6,9]}]}
]);

// ---- grade 5: 180-230 words, 5 questions: inference with evidence, compare, point of view, vocabulary, theme (fiction) or author's purpose (nonfiction) ----
COMPSPEC[5]={words:[180,230],sent:17,maxSent:26,fk:8.5,need:['infer','compare','pov','vocab']};
compAdd([
{id:'g5f01',g:5,type:'f',title:'Sam\'s Soccer Switch',text:[
  'Sam had one dream on the soccer field, and it was to score goals.',
  'At every practice, he stood near the other team\'s net and waited for the ball.',
  'So he was upset when Coach Diaz moved him to defense for the Saturday game.',
  '"Defenders just kick the ball away," he muttered to his friend Jada, who played goalie.',
  'Jada shrugged and said that scoring means little if the other team scores more.',
  'At the game, the other team\'s fastest player kept racing toward the net.',
  'Sam stayed back, watched her feet, and stepped in front of the ball again and again.',
  'Each time, he sent a long pass up the field to a teammate.',
  'One of those passes led to the only goal of the first half.',
  'Sam felt a warm glow when his team cheered for him.',
  'In the last minute, the fast player broke free, but Sam slid in and stole the ball.',
  'The whistle blew, and his team won by one goal.',
  'After the game, Coach Diaz said that a team needs players who stop goals as well as players who score them.',
  'Sam grinned and asked if he could play defense again next week.'],
 qs:[
  {t:'infer',q:'What does Sam\'s last question to the coach show?',a:'He now sees defense as an important job.',
   d:['He wants to quit the team.','He is still upset about the move.','He wants to play goalie like Jada.'],ev:[13,9]},
  {t:'compare',q:'How did Sam\'s view of defense at the start differ from his view at the end?',a:'First it seemed dull, then it seemed important.',
   d:['First it seemed fun, then it seemed boring.','First it seemed scary, then it seemed silly.','First it seemed unfair, then it seemed too easy.'],ev:[3,12,13]},
  {t:'pov',q:'How does Jada see Sam\'s complaint?',a:'Scoring matters little if the team lets in more.',
   d:['Defense is a job for players who cannot score.','Sam should ask to join another team.','Defenders are the most important players.'],ev:[4]},
  {t:'vocab',q:'In this story, "muttered" means...',a:'said in a low, unhappy voice',
   d:['shouted with joy','sang a happy tune','whispered a secret'],ev:[3]},
  {t:'theme',q:'Which sentence states the lesson of this story?',a:'Each player\'s job helps the whole team.',
   d:['Only the players who score can win games.','Fast players do not need any teammates.','Coaches should never change a plan.'],ev:[8,10,12]}]},

{id:'g5f02',g:5,type:'f',title:'The Quilt for Grandpa',text:[
  'Last winter, my sister Rosa and I decided to sew a quilt for Grandpa\'s birthday.',
  'We had twelve squares to fill, and we did not agree on a single one.',
  'I wanted a pattern of blue waves, because Grandpa loved the sea.',
  'Rosa wanted yellow stars, because he always told his stories under the night sky.',
  'We argued all afternoon, and Rosa finally stormed off to her room.',
  'I sat alone with the fabric and felt a knot in my stomach.',
  'Then I remembered that Grandpa liked to say a good story needs both a sea and a sky.',
  'I knocked on Rosa\'s door and held out a blue square with one small yellow star.',
  'She studied it for a moment and began to smile.',
  '"What if the bottom of the quilt is the sea and the top is the sky?" she asked.',
  'We spent the next week sewing waves along the bottom and stars along the top.',
  'Each of us taught the other our favorite stitch.',
  'On his birthday, Grandpa ran his fingers over the stitches and said it was the best gift he had ever gotten.',
  'I was proud that we had made it together, even though we had started out as rivals.'],
 qs:[
  {t:'infer',q:'How did the narrator feel after Rosa stormed off?',a:'Sad and worried about the fight',
   d:['Proud of the blue waves','Sleepy after a long day','Angry at Grandpa'],ev:[5,4]},
  {t:'compare',q:'How were the two first ideas for the quilt different?',a:'One wanted blue waves, and one wanted yellow stars.',
   d:['One wanted a plain quilt, and one wanted stripes.','One wanted to sew a quilt, and one wanted to buy it.','One wanted a small quilt, and one wanted a huge one.'],ev:[2,3]},
  {t:'pov',q:'From whose point of view is the story told?',a:'The narrator, who wanted blue waves',
   d:['Rosa, who wanted yellow stars','Grandpa, who received the quilt','A neighbor who watched them sew'],ev:[0,2]},
  {t:'vocab',q:'In this story, "studied" means...',a:'looked at it carefully',
   d:['sewed it together','put it away','forgot all about it'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of the story?',a:'Joining two ideas can beat either one alone.',
   d:['Arguing is the best way to make a choice.','Families should never make gifts together.','Store gifts are always better than made ones.'],ev:[9,10,13]}]},

{id:'g5f03',g:5,type:'f',title:'Hiro and the Missing Key',text:[
  'Hiro came home from school and found that his house key was not in his backpack.',
  'His parents were at work, and the front door was locked.',
  'At first, he dumped everything out on the porch and shoved it all back in, but the key still did not appear.',
  'He felt his heart pounding and wanted to run to a neighbor\'s house.',
  'Instead, he sat on the step and took a deep breath.',
  '"Think," he told himself. "Where did I last use it?"',
  'He remembered that he had unlocked the door that morning and put the key in his jacket pocket.',
  'Then he remembered something else: he had taken off the jacket at lunch because the sun was hot.',
  'Hiro walked back to school and found the jacket hanging on a hook in the hallway.',
  'The key was still zipped inside the pocket.',
  'He hurried home and let himself in.',
  'That night, he told his parents what had happened.',
  'They suggested a hook by the door, where he would always hang his key.',
  'Hiro put one up the next day, and he never lost the key again.'],
 qs:[
  {t:'infer',q:'Why was Hiro finally able to find the key?',a:'He thought back through his day step by step.',
   d:['A neighbor found it for him.','His parents brought a spare key.','He looked in his backpack again.'],ev:[6,7]},
  {t:'compare',q:'How were Hiro\'s first search and his later search different?',a:'First he searched at random, then he thought it through.',
   d:['First he thought it through, then he searched at random.','First he called a neighbor, then he called his parents.','First he waited for help, then he broke the lock.'],ev:[2,5,6]},
  {t:'pov',q:'At the start, how does Hiro feel about being locked out?',a:'Worried and ready to rush to a neighbor',
   d:['Calm and happy to wait','Angry at his parents','Bored and ready for a nap'],ev:[3]},
  {t:'vocab',q:'In this story, "pounding" means...',a:'beating hard and fast',
   d:['slowing down','making a song','getting cold'],ev:[3]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Staying calm helps you solve a problem.',
   d:['Backpacks should never be opened.','Neighbors always know where keys are.','Jackets are not worth wearing.'],ev:[4,5,6,7]}]},

{id:'g5f04',g:5,type:'f',title:'Marcus and the Solo',text:[
  'Marcus loved to sing in the shower, in the kitchen, and on long car rides.',
  'But when Ms. Reyes announced a solo for the spring concert, his stomach did a flip.',
  'Singing alone in front of the whole school was a different thing.',
  'He pictured hundreds of faces looking at him, and his voice shrank to a squeak.',
  '"You do not have to decide today," said Ms. Reyes kindly.',
  'That night, Marcus practiced in his room with the door closed.',
  'The next day, his friend Pilar offered to be his audience of one.',
  'She sat on a bench in the music room and clapped loudly when he finished.',
  'He had wobbled on the high note, but she did not seem to mind.',
  'The following week, Pilar brought two friends, and then a few more.',
  'Little by little, the crowd grew, and Marcus got used to being watched.',
  'On concert night, his hands still shook as he stepped to the front.',
  'He found Pilar\'s face in the third row and sang to her as if no one else were there.',
  'When the last note faded, the room burst into applause, and Marcus finally let out his breath.',
  'Afterward, he told Ms. Reyes that he wanted a solo again next year.'],
 qs:[
  {t:'infer',q:'What was Pilar\'s plan really helping Marcus do?',a:'Get used to singing for bigger groups',
   d:['Learn the words to the song','Sing louder than the rest of the choir','Win a prize at the concert'],ev:[10,9]},
  {t:'compare',q:'How did Marcus feel about singing alone at the start of the story and at the end?',a:'Afraid at first, and ready to do it again at the end',
   d:['Bored at first, and excited about a prize at the end','Calm at first, and afraid at the end','Proud at first, and embarrassed at the end'],ev:[1,3,14]},
  {t:'pov',q:'How does Ms. Reyes see Marcus\'s fear?',a:'As something he can take time to think about',
   d:['As a good reason to cancel the concert','As a sign that he cannot sing','As a silly worry that is not worth talking about'],ev:[4]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook in an unsteady way',
   d:['sang every note in perfect tune','ran out of breath','stood up straight'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Practice and support can help you face a fear.',
   d:['Singing alone is easier than singing in a group.','Friends should do the hard jobs for you.','Teachers should pick the shiest children.'],ev:[6,10,13]}]},

{id:'g5f05',g:5,type:'f',title:'The Borrowed Telescope',text:[
  'Zoe\'s neighbor, Mr. Tran, kept an old brass telescope on his porch.',
  'He had promised to show her the rings of Saturn on the first clear night.',
  'One cloudy afternoon, Zoe asked to borrow the telescope so she could practice setting it up.',
  'Mr. Tran said yes, as long as she was careful.',
  'Zoe carried it home with both hands, but she tripped on the front steps.',
  'The small finder scope on top snapped off and clattered to the ground.',
  'She thought about gluing it back and returning the telescope quickly, hoping he would not notice.',
  'But the glue left a bumpy line, and she knew he would see it.',
  'All evening she felt a heavy lump in her chest, and she could not finish her dinner.',
  'The next morning, she walked to his porch with the telescope and the broken piece in her hands.',
  '"I dropped it, and I am very sorry," she said.',
  'Mr. Tran looked it over and smiled gently.',
  '"Thank you for telling me the truth," he said.',
  '"A finder scope is easy to repair, but trust is harder to mend."',
  'They fixed it together that afternoon, and on Saturday night the sky cleared, and Saturn\'s rings shone in the lens.'],
 qs:[
  {t:'infer',q:'Why did Zoe feel a heavy lump in her chest?',a:'She felt guilty about hiding what happened.',
   d:['She was hungry because dinner was served late.','She was sad that the sky was cloudy.','She was afraid of the front steps.'],ev:[8,6]},
  {t:'compare',q:'How did Zoe\'s choice the next morning differ from her first plan?',a:'She told the truth instead of hiding the damage.',
   d:['She asked for a new telescope instead of fixing it.','She hid the damage instead of using glue.','She kept the telescope instead of returning it.'],ev:[6,9,10]},
  {t:'pov',q:'How does Mr. Tran see Zoe\'s honesty?',a:'As something to be thankful for',
   d:['As proof that she is careless','As a reason to take the telescope back','As a small thing that does not matter'],ev:[12,13]},
  {t:'vocab',q:'In this story, "repair" means...',a:'fix something that is broken',
   d:['carry something home','pay a lot of money for something','look through something'],ev:[13]},
  {t:'theme',q:'What is the theme of this story?',a:'Telling the truth beats hiding a mistake.',
   d:['Old telescopes are too hard for children to use.','Borrowing things is always a bad idea.','Glue can fix almost any problem.'],ev:[8,12,13]}]},

{id:'g5n01',g:5,type:'n',title:'Built for the Desert',text:[
  'A camel can walk through a hot desert for days with very little to drink.',
  'Many people believe that its hump holds water, but the hump actually stores fat.',
  'When food is hard to find, the camel\'s body uses this fat for energy, and the hump shrinks.',
  'A thirsty camel can also gulp a huge amount of water in just a few minutes.',
  'Its body is built for the desert in many other ways.',
  'Wide, flat feet spread out like snowshoes, so the camel does not sink into soft sand.',
  'Long eyelashes in two rows keep blowing sand out of its eyes.',
  'It can even close its nostrils to keep sand from getting in.',
  'A thick coat does more than keep a camel warm.',
  'It also shields the animal\'s skin from the hot sun.',
  'For thousands of years, people have counted on camels to carry goods and travelers across deserts.',
  'It is no surprise that camels are often called ships of the desert.',
  'Few other large animals are so well suited to such dry, hot, and sandy lands all year long.'],
 qs:[
  {t:'infer',q:'Why would a camel\'s hump shrink after a long trip?',a:'The camel used up fat when food was scarce.',
   d:['The camel drank all the water in the hump.','The camel lost its thick coat.','The camel grew too tired to eat.'],ev:[2,1]},
  {t:'compare',q:'How is the camel\'s hump different from what many people think?',a:'It stores fat, not water.',
   d:['It stores water, not fat.','It stores sand, not fat.','It holds air to keep the camel cool.'],ev:[1]},
  {t:'pov',q:'How does the author seem to feel about camels?',a:'Admiring of how well they fit the desert',
   d:['Worried that they are in danger','Bored by their slow walk','Sure that they are not very useful'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "shields" means...',a:'guards from harm',
   d:['warms up','makes brighter','points toward'],ev:[9]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how camels live in deserts',
   d:['To persuade readers to ride camels','To tell a story about a lost camel','To compare camels with horses'],ev:[0,1,5,6,7]}]},

{id:'g5n02',g:5,type:'n',title:'Two Ways to Cross a River',text:[
  'Long ago, people crossed rivers by laying a log or a flat stone across the water.',
  'Today, builders use two clever designs to carry roads over much wider gaps: the arch bridge and the suspension bridge.',
  'An arch bridge is built from a curved shape.',
  'When a heavy truck rolls across, the curve pushes the weight down and outward to strong supports at each end.',
  'Because the load spreads this way, stone arches built by ancient Romans still stand today.',
  'A suspension bridge works in a very different way.',
  'Tall towers rise from the riverbed, and thick steel cables hang between them in long curves.',
  'Smaller cables drop from these curves and hold up the flat road below.',
  'The main cables are anchored deep in the ground at both ends.',
  'Instead of pushing the weight, the cables pull, and steel is very good at being pulled.',
  'This is why suspension bridges can cross much wider spaces than arch bridges can.',
  'Arch bridges, however, are usually simpler and cheaper to build over narrow rivers.',
  'Engineers pick the design that best fits the place.',
  'Whichever they choose, a good bridge must be strong enough to carry its own weight plus everyone on it.'],
 qs:[
  {t:'infer',q:'Why would engineers pick a suspension bridge for a very wide river?',a:'Its cables let it cross wide gaps.',
   d:['It is always cheaper than an arch.','It is made of stone that lasts longer.','It needs no towers or supports.'],ev:[10,9]},
  {t:'compare',q:'How do the two kinds of bridges handle weight?',a:'Arches push it to the ends; suspension cables pull.',
   d:['Arches hang it from cables; suspension bridges push.','Both of them send it straight down into the water.','Both of them use stone blocks to hold it up.'],ev:[3,7,9]},
  {t:'pov',q:'Which statement best shows the author\'s view of choosing a bridge design?',a:'The best design depends on the place.',
   d:['Suspension bridges are always the best choice.','Arch bridges are too old to be useful.','Builders should avoid wide rivers.'],ev:[12]},
  {t:'vocab',q:'In this passage, "anchored" means...',a:'held firmly in place',
   d:['painted a bright color','lifted high into the air','cut into two parts'],ev:[8]},
  {t:'purpose',q:'The author wrote this passage mostly to...',a:'explain how two kinds of bridges work',
   d:['persuade towns to build more arch bridges','tell about a famous trip across a river','teach readers how to cross water on a log'],ev:[1,3,7,10]}]},

{id:'g5n03',g:5,type:'n',title:'Reading the Rings of a Tree',text:[
  'If you look at the cut end of a tree trunk, you can see a pattern of rings, like ripples in a pond.',
  'Each ring is one year of the tree\'s life.',
  'Counting the rings tells you how old the tree was.',
  'Every year, a tree grows a new layer of wood just under its bark.',
  'In spring and early summer, growth is fast, and the wood is light in color.',
  'Later, growth slows, and the wood becomes darker and denser.',
  'One light band and one dark band together make a single ring.',
  'The width of a ring also holds clues.',
  'In a year with plenty of sun and rain, the tree grows a lot, so the ring is wide.',
  'In a dry or very cold year, the ring is narrow.',
  'Scientists study rings from old trees to learn about the weather long ago.',
  'They often take a thin core with a hollow drill, so the tree does not have to be cut down.',
  'By matching patterns from many trees, they can measure time back thousands of years.',
  'A tree can be thought of as a diary of its own life.'],
 qs:[
  {t:'infer',q:'What can you tell about a year when a tree\'s ring is very narrow?',a:'The weather was dry or very cold.',
   d:['The tree was cut down early.','The tree grew a lot that year.','The wood turned light in color.'],ev:[9,8]},
  {t:'compare',q:'How is wood grown in spring different from wood grown later?',a:'Spring wood is lighter, and later wood is darker.',
   d:['Spring wood is darker, and later wood is lighter.','Spring wood is softer, and later wood is wetter.','Spring wood is thinner, and later wood is hollow.'],ev:[4,5]},
  {t:'pov',q:'How does the author see an old tree?',a:'As a record of the past',
   d:['As a danger to people','As a useless piece of wood','As a toy for scientists'],ev:[13,10]},
  {t:'vocab',q:'In this passage, "denser" means...',a:'packed more tightly',
   d:['much lighter in weight','easier to bend','brighter in color'],ev:[5]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain what tree rings can tell us',
   d:['To persuade readers to plant trees','To describe a trip to the forest','To teach how to cut down a tree'],ev:[1,2,8,10]}]},

{id:'g5n04',g:5,type:'n',title:'From Sand to Glass',text:[
  'Windows, jars, and eyeglasses all start with something as plain as sand.',
  'To make glass, workers mix sand with a little soda ash and limestone.',
  'The mixture goes into a furnace that is far hotter than any kitchen oven.',
  'At that heat, the sand melts into a glowing, thick liquid.',
  'While it is still soft, the glass can be shaped in several ways.',
  'A glassblower gathers some on the end of a long pipe and blows into it, like inflating a balloon.',
  'Factories make flat window glass in another way.',
  'They let the hot liquid float on melted tin, where it spreads out smooth and flat.',
  'Another method presses the soft glass into a mold to make jars and bottles.',
  'When the glass cools, it becomes hard and clear.',
  'Glass has a special advantage over many materials.',
  'It can be melted and shaped into new objects again and again without losing its quality.',
  'That makes glass one of the easiest things to recycle.',
  'So an old jar from your kitchen might be melted and become a brand new bottle on the shelf next year.'],
 qs:[
  {t:'infer',q:'Why do factories float melted glass on melted tin?',a:'To let it spread out smooth and flat',
   d:['To cool it down very fast','To turn it back into sand','To color it bright blue'],ev:[7,6]},
  {t:'compare',q:'How is blown glass different from window glass?',a:'Blown glass is shaped by air; window glass is floated.',
   d:['Blown glass is floated; window glass is shaped by air.','Blown glass is made of tin; window glass is made of sand.','Blown glass is pressed; window glass is blown.'],ev:[5,7]},
  {t:'pov',q:'What does the author think is special about glass?',a:'It can be recycled again and again.',
   d:['It is cheap to make.','It is heavier than most things.','It is very hard to break.'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "advantage" means...',a:'a helpful strength',
   d:['a kind of danger','an old tool','a high price'],ev:[10]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how glass is made and reused',
   d:['To persuade readers to buy windows','To tell a story about a glassblower','To compare sand with tin'],ev:[1,3,5,7,12]}]},

{id:'g5n05',g:5,type:'n',title:'Gift of the Nile',text:[
  'Ancient Egypt was mostly desert, yet one of the world\'s first great civilizations grew there.',
  'The reason was the Nile River, which flows north through the dry land to the sea.',
  'Each summer, heavy rains far to the south made the river rise and spill over its banks.',
  'When the water drained away, it left behind a layer of rich, dark mud called silt.',
  'Farmers planted wheat and barley in this fertile soil, and harvests were large.',
  'Egyptians watched the river closely, because a flood that was too high or too low could bring hard times.',
  'The Nile also gave them papyrus, a tall reed that grows along its banks.',
  'Workers cut the stems into strips, pressed them together, and dried them into smooth sheets for writing.',
  'Papyrus was lighter and easier to carry than the clay tablets used in other lands.',
  'Boats sailed up and down the river carrying grain, stone, and people.',
  'The current helped boats travel north, while the wind helped them sail south.',
  'Long ago, a Greek writer called Egypt the gift of the Nile, and it is easy to see why.'],
 qs:[
  {t:'infer',q:'Why would a flood that never came be a problem for Egyptians?',a:'Fields would get no fresh silt.',
   d:['The boats could not carry any stone.','The papyrus would grow too tall.','The desert would turn into a lake.'],ev:[3,5]},
  {t:'compare',q:'How was papyrus different from clay tablets?',a:'Papyrus was lighter and easier to carry.',
   d:['Papyrus was heavier and harder to carry.','Papyrus was used in other lands, but tablets were not.','Papyrus was made from mud, and tablets were made from reeds.'],ev:[7,8]},
  {t:'pov',q:'What does the author think about the Nile\'s importance?',a:'Egypt owed much of its success to the river.',
   d:['The river brought more trouble than good to farmers.','The desert mattered more than the river did.','Only farmers needed the river.'],ev:[11]},
  {t:'vocab',q:'In this passage, "fertile" means...',a:'good for growing crops',
   d:['dry and cracked like old clay','covered by water','hard to dig'],ev:[4]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how a river helped Egypt grow',
   d:['To persuade readers to take a trip to the desert','To tell a story about a farmer','To show how to build a boat'],ev:[1,3,4,6,11]}]}
]);

// ---- grade 6 (P2-29): 230-300 words, 5 questions: central idea, inference, figurative meaning, best evidence, author's purpose or claim ----
COMPSPEC[6]={words:[230,300],sent:24,maxSent:34,fk:10.5,need:['main','infer','figure','evidence']};
compAdd([
{id:'g6f01',g:6,type:'f',title:'The Silent Foghorn',text:[
  'Nell had lived her whole life on Gull Rock, where her grandfather kept the lighthouse.',
  'Every foggy night, the great foghorn gave three low blasts to warn the fishing boats away from the rocks.',
  'Then one gray evening, the horn coughed, rattled, and went quiet.',
  '"The motor is worn out," Grandpa said, wiping oil from his hands. "The part I need will not arrive until Friday."',
  'Nell stared out at the fog, which pressed against the window like a wet wool blanket.',
  'Three boats were still out on the water, and none of them could see the lamp through the thick air.',
  'Grandpa paced the floor, but Nell was thinking hard.',
  'She remembered the old brass bell in the shed, which her great-grandmother had rung to call the crews home.',
  '"Grandpa, a bell can carry across water too," she said.',
  'He frowned, and then a slow smile spread across his face.',
  'Together they dragged the heavy bell to the rocky edge of the island and hung it from an iron post.',
  'Nell took the rope and pulled three times, waited, and pulled three times again, the same pattern as the horn.',
  'Hour after hour her arms ached and her hands stung, but she kept the rhythm steady.',
  'Near midnight, a faint horn answered from the dark, and then another, and then another.',
  'One by one, the boats slid out of the fog and turned toward the harbor, safe.',
  'In the morning, Grandpa set the old bell on a shelf inside the lighthouse. "Some tools," he said, "just wait for their turn."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea of the story?',a:'Nell finds a new use for an old bell',
   d:'Fog is the greatest danger a lighthouse keeper faces|A broken motor can be fixed with a little oil|Grandparents always know the best way to work'.split('|'),ev:[7,8,10,11,13]},
  {t:'infer',q:'Why did Grandpa frown before he smiled?',a:'He first had to think about her idea',
   d:'He thought the bell was too valuable to use|He was upset that Nell had spoken up|He had not heard what Nell said'.split('|'),ev:[8,9]},
  {t:'figure',q:'The fog "pressed against the window like a wet wool blanket." This comparison shows that the fog was...',a:'thick and heavy',
   d:'warm and comforting|thin and patchy|quick to disappear'.split('|'),ev:[4]},
  {t:'evidence',q:'Which detail best shows that Nell kept going even though it hurt?',a:'"her arms ached and her hands stung"',
   d:'"She remembered the old brass bell in the shed"|"a faint horn answered from the dark"|"Nell stared out at the fog"'.split('|'),ev:[12]},
  {t:'purpose',q:'Why does the author end with Grandpa saying that some tools "just wait for their turn"?',a:'To show old things still have value',
   d:'To explain why the motor broke down|To hint that Grandpa will sell the bell|To show that Nell wants all new tools'.split('|'),ev:[15]}]},

{id:'g6f02',g:6,type:'f',title:'The Wobbling Robot Arm',text:[
  'Rosa had spent three weeks building a robot arm for the science fair, and she was sure it would win.',
  'It could lift a cup, turn, and set the cup down, all on its own.',
  'But on the morning of the fair, the arm shook like a leaf in the wind and spilled the cup across the table.',
  'Rosa tightened every screw, yet the wobble remained.',
  'Her classmate Dev, whose own project was only a plain chart about soil, watched from the next table.',
  '"Can I try something?" he asked quietly.',
  'Rosa hesitated, because she did not think he could possibly help.',
  'But the judges were only twenty minutes away, so she nodded.',
  'Dev did not touch the arm at all. He looked at the table and pressed on one corner.',
  '"Your table is uneven," he said. "Every time the arm swings, the whole thing rocks."',
  'Rosa felt her cheeks grow warm. She had checked every part of the robot except the one thing under it.',
  'Dev folded a card into a small square and slid it beneath the short leg.',
  'The arm lifted the cup, turned, and set it down without a drop spilled.',
  'The judges did not give Rosa the first prize, which went to a team with a solar oven.',
  'But they praised her robot, and Rosa walked straight to Dev\'s table.',
  '"Your sharp eyes saved my project," she said. "I am sorry I thought yours was too simple to matter."'],
 qs:[
  {t:'main',q:'What is the central idea of this story?',a:'Help can come from unexpected people',
   d:'Science fairs are won by the best builders|A wobbly robot can never be repaired|Charts are better projects than robots'.split('|'),ev:[4,9,12,15]},
  {t:'infer',q:'Why did Rosa\'s cheeks grow warm?',a:'She was embarrassed by her own mistake',
   d:'She was angry that Dev had touched her robot|She was excited about winning the prize|She was hot from standing near the table'.split('|'),ev:[9,10]},
  {t:'figure',q:'The arm "shook like a leaf in the wind." This means the arm was...',a:'trembling and unsteady',
   d:'moving smoothly and silently|spinning in fast circles|breaking into small pieces'.split('|'),ev:[2]},
  {t:'evidence',q:'Which detail shows that Rosa at first looked down on Dev?',a:'"she did not think he could possibly help"',
   d:'"Rosa tightened every screw"|"The judges did not give Rosa the first prize"|"he asked quietly"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author mention that the first prize went to a team with a solar oven?',a:'To show winning was not the main point',
   d:'To suggest that the judges were not fair|To explain why Dev\'s chart did not win|To show that robots never win prizes'.split('|'),ev:[13,14,15]}]},

{id:'g6f03',g:6,type:'f',title:'Water for Alder Creek',text:[
  'By midsummer, the spring that fed the village of Alder Creek had slowed to a trickle.',
  'Gardens drooped, and the town\'s only pump coughed up more air than water.',
  'Neighbors gathered in the square, and the talk grew louder with every minute.',
  '"We should dig a deeper well," said one man. "Or haul water from the lake," said another.',
  'Twelve-year-old Teo listened from the back, holding a bucket he knew was nearly empty.',
  'Both plans would take weeks, and weeks was longer than the gardens could wait.',
  'He thought about the spring itself. A storm last month had knocked trees across the hillside path, and no one had gone up to look.',
  '"Maybe the water is not gone," he said. "Maybe it is only stuck."',
  'A few adults smiled kindly, but nobody moved.',
  'So the next morning, Teo and his sister Ana climbed the hill alone, carrying gloves and a shovel.',
  'Near the top, they found the channel jammed with branches, leaves, and one broken log, with a pool of clear water backed up behind it.',
  'The two of them tugged and lifted for an hour, until their arms shook.',
  'When the last branch slid free, the water leapt forward and raced down the channel, laughing over the stones.',
  'By afternoon, the pump in the square was running strong again.',
  'The villagers were quiet for a moment. Then the man who had wanted a new well tipped his hat to Teo.',
  '"Next time," he said, "we ask the spring before we dig."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'A close look can beat a big plan',
   d:'A village should always dig a deeper well|Storms are the cause of every dry summer|Children are stronger than adults in a crisis'.split('|'),ev:[6,7,10,12,15]},
  {t:'infer',q:'Why did the adults smile kindly but not follow Teo?',a:'They doubted a boy\'s guess was worth a climb',
   d:'They were too busy hauling water from the lake|They had already cleared the hillside path|They were afraid of the steep hill'.split('|'),ev:[7,8]},
  {t:'figure',q:'The water raced down the channel, "laughing over the stones." This phrase suggests the water was moving...',a:'quickly and happily',
   d:'slowly and angrily|quietly and carefully|coldly and silently'.split('|'),ev:[12]},
  {t:'evidence',q:'Which sentence best shows that the storm caused the problem?',a:'"A storm last month had knocked trees"',
   d:'"Gardens drooped"|"Neighbors gathered in the square"|"The two of them tugged and lifted for an hour"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author end with the man\'s remark about asking the spring before digging?',a:'To show that the adults learned from Teo',
   d:'To show that he still wants a new well|To explain how the pump was fixed|To suggest that the spring will dry up again'.split('|'),ev:[14,15]}]},

{id:'g6f04',g:6,type:'f',title:'Marisol\'s Map',text:[
  'When Marisol\'s family moved to Pine Street, the whole neighborhood felt like a book written in a language she could not read.',
  'Every house looked the same to her, and every face belonged to a stranger.',
  'At school she ate lunch quietly and counted the minutes until she could go home.',
  'One rainy Saturday, she took out a pencil and a big sheet of paper and began to draw a map of the street.',
  'She drew her own house first, then the corner store, then the crooked maple tree by the bus stop.',
  'But soon she ran out of things to draw, and the map stayed mostly empty, like a table set for guests who had not arrived.',
  'The next day she carried the map up the street and knocked on a door.',
  '"I am making a map," she said, her voice barely a whisper. "Is there anything on this block that should be on it?"',
  'The woman who answered laughed. "You must add the pond behind the library, where the ducks sleep!"',
  'At the next house, a boy told her about a shortcut through the alley, and at the third, an old man described a bakery that opened at five every morning.',
  'By dusk, Marisol\'s paper was crowded with ink, arrows, and tiny drawings, and her pencil had worn down to a stub.',
  'More than that, she now knew eleven names she had not known before.',
  'On Monday, she pinned the map to the school bulletin board, and soon a small crowd gathered.',
  '"That is my street!" someone shouted. "You forgot the dog park!"',
  'Marisol grinned, picked up her pencil, and added it.'],
 qs:[
  {t:'main',q:'What is the central idea of the story?',a:'Reaching out turns a strange place into home',
   d:'Drawing is the best way to pass a rainy day|Every neighborhood has a pond with ducks|Shy people should not move to a brand new town'.split('|'),ev:[2,7,11,12,14]},
  {t:'infer',q:'Why was Marisol\'s voice barely a whisper at the first door?',a:'She felt shy about knocking',
   d:'She did not want anyone else to hear|She was tired from all her drawing|She was angry about moving away'.split('|'),ev:[7]},
  {t:'figure',q:'The neighborhood felt "like a book written in a language she could not read." This means it seemed...',a:'strange and hard to understand',
   d:'full of libraries and stories|bright and easy to enjoy|noisy and crowded with visitors'.split('|'),ev:[0,1]},
  {t:'evidence',q:'Which detail best shows that the map did more than show places?',a:'"eleven names she had not known before"',
   d:'"her pencil had worn down to a stub"|"the crooked maple tree by the bus stop"|"a bakery that opened at five every morning"'.split('|'),ev:[11]},
  {t:'purpose',q:'Why does the author end with Marisol adding the dog park?',a:'To show she now belongs on the street',
   d:'To prove that her first map was wrong|To explain why dogs live on Pine Street|To suggest that she will draw a second map'.split('|'),ev:[13,14]}]},

{id:'g6f05',g:6,type:'f',title:'The Tuba and the Train',text:[
  'Jonah loved the tuba because nobody could ignore it.',
  'When he blew, the low notes rolled across the band room and rattled the music stands.',
  'Mr. Lund, the band director, kept raising his hand to ask for softer playing, but Jonah thought softer meant smaller, and he did not want to be small.',
  'Before the spring concert, the flutes and clarinets complained that they could not hear themselves.',
  '"Your tuba is a freight train," whispered one clarinet player.',
  'Jonah\'s face burned, and that night he hid his horn in the closet and decided to quit.',
  'His older sister, who played in a community orchestra, found him sulking. "Do you know what the best tuba players do?" she asked. "They listen more than they play."',
  'She explained that a tuba is like the floor of a house: if the floor is steady, everything above it can stand.',
  'The next day, Jonah took out his horn and played softly while he listened to the melody above him.',
  'For the first time, he noticed how the flutes rose and fell like birds, and how his low notes could cradle them.',
  'At the concert, he matched his volume to the clarinets in the quiet parts and swelled only when the whole band swelled.',
  'When the last chord faded, the audience stayed silent for a heartbeat, then burst into applause.',
  'Afterward, the clarinet player who had teased him smiled. "Today," she said, "I could finally hear the whole song."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'Strength helps most when it supports the group',
   d:'Band directors should always ask for louder playing|The tuba is the hardest instrument to learn|Quitting is the best answer to teasing'.split('|'),ev:[2,7,10,12]},
  {t:'infer',q:'Why did Jonah hide his horn in the closet?',a:'He felt hurt and embarrassed',
   d:'He thought the horn was broken|He wanted to trade it for a flute|He planned to practice in secret'.split('|'),ev:[4,5]},
  {t:'figure',q:'The clarinet player says, "Your tuba is a freight train." She means that Jonah\'s playing was...',a:'loud and overpowering',
   d:'slow but very pleasant|smooth and easy to follow|too quiet to be heard'.split('|'),ev:[3,4]},
  {t:'evidence',q:'Which detail shows Jonah put his sister\'s advice into action at the concert?',a:'"he matched his volume to the clarinets"',
   d:'"Jonah\'s face burned"|"hid his horn in the closet"|"the audience stayed silent for a heartbeat"'.split('|'),ev:[10]},
  {t:'purpose',q:'Why does the author include the sister\'s comparison of a tuba to the floor of a house?',a:'To show that quiet roles matter',
   d:'To explain how houses are built|To show that she dislikes loud music|To prove tubas are the loudest instruments'.split('|'),ev:[7]}]},

{id:'g6n01',g:6,type:'n',title:'Riding the Tides',text:[
  'If you stand on a beach for six hours, you will notice that the sea does not stay still.',
  'The water creeps up the sand, covers the rocks, and later slides back out again.',
  'This rising and falling is called the tide, and it follows the moon.',
  'The moon\'s gravity pulls on everything on Earth, but water can move, so the ocean bulges toward the moon.',
  'A second bulge forms on the opposite side of Earth, because the whole planet is pulled toward the moon more strongly than the far water is.',
  'As Earth spins, a coastline passes through both bulges, so most coasts have two high tides and two low tides each day.',
  'The sun pulls on the ocean as well, but its tide-making effect is only about half the moon\'s, because the sun is so much farther away.',
  'When the sun, Earth, and moon line up at new moon and full moon, their pulls combine, and the tides grow extra large.',
  'These are called spring tides, even though they have nothing to do with the season.',
  'When the moon is at a quarter phase, the pulls work against each other, and the tides are smaller, called neap tides.',
  'Tides matter to people in many ways.',
  'Sailors in shallow harbors wait for high water so that their ships will not scrape the bottom.',
  'Walkers on the shore check tide tables so that rising water does not trap them on a narrow path.',
  'Scientists understand tides so well that these tables can be printed years ahead of time.',
  'The sea may look as if it is simply breathing in and out, but it is really answering a call from the moon.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'The moon makes the ocean rise and fall',
   d:'Sailors need tables to find harbors|The sun is the strongest force on Earth|Beaches change shape every season'.split('|'),ev:[2,3,5]},
  {t:'infer',q:'Based on the passage, what would be true of a shallow harbor at low tide?',a:'Ships could scrape the bottom',
   d:'Ships could sail in more easily|The tide would be at its highest|Sailors would not need tide tables'.split('|'),ev:[11]},
  {t:'figure',q:'The sea is "answering a call from the moon." This phrase means the ocean is...',a:'reacting to the moon\'s pull',
   d:'making noise at night|chasing the moon across the sky|sending signals to sailors'.split('|'),ev:[14,3]},
  {t:'evidence',q:'Which sentence best shows that the sun has less effect on tides than the moon?',a:'"its tide-making effect is only about half the moon\'s"',
   d:'"the ocean bulges toward the moon"|"the tides grow extra large"|"these tables can be printed years ahead"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author point out that spring tides have nothing to do with the season?',a:'To clear up a possible mix-up about the name',
   d:'To argue that spring is the best time to visit a beach|To show that tides change with the weather|To explain how the sun heats the ocean'.split('|'),ev:[8]}]},

{id:'g6n02',g:6,type:'n',title:'How Bees Share Directions',text:[
  'A honeybee that finds a patch of flowers has a problem, because the news is useless unless she can tell her sisters.',
  'Bees solve this with a dance, performed in the dark hive on the upright wall of the honeycomb, where the comb becomes a message board.',
  'When the flowers are very close, the bee runs in small circles.',
  'When they are farther away, she dances a figure eight with a straight middle run, during which she wiggles her whole body.',
  'That wiggling run is called the waggle.',
  'If the waggle points straight up the comb, the flowers lie in the same direction as the sun.',
  'If it points to the right of straight up, the flowers lie to the right of the sun.',
  'The length of the waggle tells the distance, since the longer the run, the farther away the flowers are.',
  'Other bees crowd close and touch the dancer with their antennae, learning the scent of the flowers she carries.',
  'Then they fly out and find the patch for themselves.',
  'Because the sun moves across the sky, a dancer who keeps dancing for hours slowly changes her angle to match.',
  'Researchers have confirmed this code by building a small robot bee that copied the dance, and real bees flew to the place the robot pointed.',
  'A brain smaller than a sesame seed can hold a message that carries both a direction and a distance.',
  'The waggle dance is one of the few animal signals that is known to share exact information with others of its kind.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Honeybees use a dance to share where food is',
   d:'Bees build honeycombs in the dark|Robot bees can replace real bees|Flowers grow best in the direction of the sun'.split('|'),ev:[0,1,5,7,13]},
  {t:'infer',q:'What would most likely happen if a dancing bee gave the wrong angle?',a:'Other bees would search the wrong way',
   d:'The hive would move to a new tree|The other bees would stop eating honey|The flowers would grow in the new place'.split('|'),ev:[5,6,9]},
  {t:'figure',q:'The honeycomb "becomes a message board." This phrase means that the comb is...',a:'a place to share information',
   d:'a wall covered in paper notes|a surface the bees paint on|a spot where bees rest after work'.split('|'),ev:[1]},
  {t:'evidence',q:'Which sentence shows that distance is part of the dance\'s message?',a:'"the longer the run, the farther away"',
   d:'"the bee runs in small circles"|"touch the dancer with their antennae"|"the flowers lie to the right of the sun"'.split('|'),ev:[7]},
  {t:'claim',q:'Which claim does the author make about the waggle dance?',a:'It shares exact information',
   d:'It is the loudest sound a bee makes|It is easy for people to copy|It is only done by the oldest bees'.split('|'),ev:[12,13]}]},

{id:'g6n03',g:6,type:'n',title:'Roads That Built an Empire',text:[
  'More than two thousand years ago, the Roman government began paving roads that would eventually stretch across Europe, North Africa, and parts of Asia.',
  'The roads were built for soldiers, but they soon carried merchants, messengers, and ordinary travelers too.',
  'Roman engineers dug a trench and filled it in layers, with large stones at the bottom, then gravel and sand, and then a top of fitted flat stones.',
  'The surface curved slightly upward in the middle, so rain ran off into ditches on both sides and the road stayed dry.',
  'Whenever possible, the builders made the road straight, because a straight line is the shortest way to travel.',
  'Where a river or valley was in the way, they built bridges and arches, and some still stand today.',
  'Stone markers along the roads told travelers how far they were from the nearest town, a help to anyone tired or lost.',
  'Messages moved far faster than a single rider could manage, because riders changed horses at stations along the route.',
  'With such roads, the government could send soldiers to trouble spots, collect taxes, and move grain to hungry cities.',
  'Historians agree that the roads helped hold the huge empire together, like threads in a woven cloth.',
  'When the empire weakened, many roads went unrepaired, yet their routes lasted.',
  'Many highways in Europe today still follow the paths that Roman builders chose, which shows how well those paths were planned.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Roman roads helped connect a large empire',
   d:'Roman soldiers preferred to travel by river|Straight lines are always the best design|Only messengers were allowed on the roads'.split('|'),ev:[1,7,8,9]},
  {t:'infer',q:'Which conclusion is best supported by the passage?',a:'Roman engineers built roads to last',
   d:'Roman roads were built in a single year|Roman builders did not care about rain|Travelers in Rome never needed bridges'.split('|'),ev:[2,3,5,11]},
  {t:'figure',q:'The roads were "like threads in a woven cloth." This comparison shows that the roads...',a:'tied the empire together',
   d:'were made of soft fabric|were too thin to be useful|could easily be pulled apart'.split('|'),ev:[9]},
  {t:'evidence',q:'Which detail best supports the idea that Roman roads were built to last?',a:'"some still stand today"',
   d:'"The roads were built for soldiers"|"told travelers how far they were"|"riders changed horses at stations"'.split('|'),ev:[5]},
  {t:'claim',q:'Which claim does the author make about Roman roads?',a:'They helped the empire stay united',
   d:'They were more useful than Roman ships|They were built mainly for sightseeing|They caused the empire to grow too large'.split('|'),ev:[8,9]}]},

{id:'g6n04',g:6,type:'n',title:'Why Leaves Change Color',text:[
  'In spring and summer, leaves are green because they are packed with chlorophyll, a substance that captures sunlight.',
  'The tree uses that light to turn air and water into sugar, which is its food.',
  'Yet green was never the leaf\'s only color.',
  'Yellow and orange pigments called carotenoids have been in the leaf all along, hidden beneath the green.',
  'As autumn arrives, the days grow shorter and the nights cooler.',
  'The tree senses these changes and begins to seal off the base of each leaf stem, closing the tiny tubes that carry water and food.',
  'Without a fresh supply of water, the leaf stops making chlorophyll, and the green slowly fades.',
  'Now the yellow and orange are revealed, as if someone had pulled a curtain aside.',
  'Reds and purples have a different story.',
  'Some trees make a new pigment in autumn from sugars trapped in the leaf.',
  'Bright, sunny days and cool nights help produce plenty of it, which is why some years the red is more brilliant than others.',
  'Brown comes from waste left in the leaf after the other colors are gone.',
  'At last, a thin layer of cells at the base of the stem weakens, and the leaf drops.',
  'The tree is not being wasteful.',
  'By letting go of leaves it could not keep supplied through winter, when water is frozen and sunlight is weak, the tree saves its energy.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Leaf colors change as the tree changes',
   d:'Trees lose their leaves because of wind|Red is the most common color in nature|Leaves are only green in the spring'.split('|'),ev:[3,6,7,10,14]},
  {t:'infer',q:'Why might a cloudy, warm autumn make the reds less brilliant?',a:'Less red pigment would form',
   d:'The trees would grow new green leaves|The yellow pigment would turn brown|The leaves would drop in summer'.split('|'),ev:[10]},
  {t:'figure',q:'The yellow and orange are revealed "as if someone had pulled a curtain aside." This means the colors...',a:'had been hidden from view',
   d:'were painted on by the tree|were blown in by the wind|were brand new to the leaf'.split('|'),ev:[7,3]},
  {t:'evidence',q:'Which sentence best shows that yellow was in the leaf before autumn?',a:'"have been in the leaf all along"',
   d:'"the days grow shorter and the nights cooler"|"the leaf stops making chlorophyll"|"a thin layer of cells at the base"'.split('|'),ev:[3]},
  {t:'purpose',q:'Why does the author end by saying the tree is "not being wasteful"?',a:'To show leaf loss helps the tree survive',
   d:'To argue that trees should keep their leaves|To explain why leaves turn red and purple|To warn that leaves can harm a tree'.split('|'),ev:[13,14]}]},

{id:'g6n05',g:6,type:'n',title:'Coral Reefs, Cities Under the Sea',text:[
  'A coral reef looks like a garden of rock, but it is built by animals.',
  'Each coral polyp is a soft creature with tentacles, usually only a few millimeters across.',
  'A polyp takes calcium from seawater and uses it to build a hard cup of limestone around its body.',
  'When polyps die, their skeletons remain, and new polyps build on top, so a reef grows very slowly over thousands of years.',
  'Living inside the polyps are tiny algae that make food from sunlight and share some of it with the coral.',
  'This is why reefs need clear, shallow, sunlit water, and why most of them form in warm seas.',
  'Reefs cover only a tiny part of the ocean floor, yet scientists estimate that about a quarter of all ocean species spend part of their lives there.',
  'Fish hide among the branches, crabs squeeze into cracks, and young sea creatures grow up in the shelter.',
  'A reef is a crowded city with food, homes, and nurseries all in one place.',
  'Reefs also protect coastlines by breaking the force of waves during storms.',
  'But corals are sensitive to change.',
  'If the water becomes too warm, polyps push out their algae and turn pale, an event called bleaching.',
  'A bleached coral is not yet dead and may recover if cooler water returns soon.',
  'That is why keeping ocean water clean and cool matters so much to reefs.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Reefs are animal-built homes for sea life',
   d:'Reefs are made of rocks that grow in the dark|Warm water is harmful to all ocean animals|Polyps live longer than other sea creatures'.split('|'),ev:[0,2,6,8]},
  {t:'infer',q:'Why would a reef most likely fail to grow in deep, dark water?',a:'The algae inside need sunlight',
   d:'Crabs cannot live in the cold|Waves would break the limestone cups|Polyps cannot make calcium at all'.split('|'),ev:[4,5]},
  {t:'figure',q:'A reef is called "a crowded city." This comparison shows that a reef is...',a:'a busy place full of living things',
   d:'a place with buildings made of stone|a noisy place full of traffic|a quiet place where few animals live'.split('|'),ev:[8,7]},
  {t:'evidence',q:'Which detail best supports the claim that reefs are important to ocean life?',a:'"about a quarter of all ocean species"',
   d:'"usually only a few millimeters across"|"a hard cup of limestone"|"push out their algae and turn pale"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author explain bleaching near the end of the passage?',a:'To show how a change in water can harm a reef',
   d:'To prove that corals are dead rock|To explain how polyps build limestone|To argue that reefs should be moved to cooler seas'.split('|'),ev:[10,11,13]}]}
]);
/* START-DIET (owner decision 2026-12-08: start-up diet): the last file of the lazy part comp, after d-comp.js. LEARN-2's passages (part
   hints) go AFTER the 50 of d-comp.js (saved review items keep a passage by its position, q.bk.bp): when hints came in first, it found no
   passages and added nothing, so it is asked again here (it adds once; tools/test.js reads the data last, so there it adds nothing). */
if (LEARN_W2 && typeof lw2On == 'function') lw2On(); // LEARN_W2: 39w-learnw2.js
/* SENT-W: the Sentence Workshop bank (part comp, APPGAPS: was hints; read only by 39z-sentw.js, and only with SENT_W1 on). Original sentences, grades 2 to 6.
   Field notes are at the top of 39z-sentw.js; tools/sentw-check.js checks every item (one accepted answer, the tiles make it, no
   repeats, grades, counts: at least 40 per type for each grade 2 to 6). */
const SWD = {
  // combine: [grade, sentence 1, sentence 2, 'tile|tile|tile' (the joined sentence; one tile is the joining word), wrong joining word]
  c: [
    [2, 'The sun came out.', 'We went to the park.', 'The sun came out,|so|we went to the park.', 'but'],
    [2, 'Mia sang.', 'Mia danced.', 'Mia sang|and|danced.', 'because'],
    [2, 'I was hungry.', 'I ate an apple.', 'I was hungry,|so|I ate an apple.', 'but'],
    [2, 'The dog barked.', 'It saw a cat.', 'The dog barked|because|it saw a cat.', 'so'],
    [2, 'Ben likes milk.', 'He does not like juice.', 'Ben likes milk,|but|he does not like juice.', 'so'],
    [2, 'We can paint.', 'We can play a game.', 'We can paint|or|play a game.', 'because'],
    [2, 'It was raining.', 'We stayed inside.', 'It was raining,|so|we stayed inside.', 'but'],
    [2, 'Ana ran fast.', 'Ana won the race.', 'Ana ran fast|and|won the race.', 'because'],
    [2, 'The cup fell.', 'It did not break.', 'The cup fell,|but|it did not break.', 'so'],
    [2, 'My cat is soft.', 'My cat is fluffy.', 'My cat is soft|and|fluffy.', 'because'],
    [2, 'Leo was cold.', 'He put on a coat.', 'Leo was cold,|so|he put on a coat.', 'but'],
    [2, 'I like the beach.', 'I like the pool.', 'I like the beach|and|the pool.', 'because'],
    [2, 'We were late.', 'The bus was slow.', 'We were late|because|the bus was slow.', 'so'],
    [2, 'Do you want an apple?', 'Do you want a pear?', 'Do you want an apple|or|a pear?', 'because'],
    [2, 'The baby smiled.', 'The baby clapped.', 'The baby smiled|and|clapped.', 'because'],
    [2, 'Sam jumped up.', 'He could not reach the branch.', 'Sam jumped up,|but|he could not reach the branch.', 'so'],
    [2, 'The plant got water.', 'It grew tall.', 'The plant got water,|so|it grew tall.', 'but'],
    [2, 'Kim smiled.', 'She got a new puppy.', 'Kim smiled|because|she got a new puppy.', 'so'],
    [2, 'We fed the ducks.', 'We fed the geese.', 'We fed the ducks|and|the geese.', 'because'],
    [2, 'The box was big.', 'It was not heavy.', 'The box was big,|but|it was not heavy.', 'so'],
    [2, 'The room was dark.', 'Dad turned on the lamp.', 'The room was dark,|so|Dad turned on the lamp.', 'but'],
    [2, 'Zoe wore boots.', 'It was snowing.', 'Zoe wore boots|because|it was snowing.', 'so'],
    [2, 'You can walk.', 'You can ride a bike.', 'You can walk|or|ride a bike.', 'because'],
    [2, 'Max read a book.', 'Max drew a picture.', 'Max read a book|and|drew a picture.', 'because'],
    [2, 'I looked for my hat.', 'I could not find it.', 'I looked for my hat,|but|I could not find it.', 'so'],
    [2, 'The bell rang.', 'We went to lunch.', 'The bell rang,|so|we went to lunch.', 'but'],
    [2, 'The kitten was sleepy.', 'It played all day.', 'The kitten was sleepy|because|it played all day.', 'so'],
    [2, 'Grandma baked bread.', 'Grandma made soup.', 'Grandma baked bread|and|made soup.', 'because'],
    [2, 'The water was cold.', 'We swam anyway.', 'The water was cold,|but|we swam anyway.', 'so'],
    [2, 'My shoe was untied.', 'I tied it.', 'My shoe was untied,|so|I tied it.', 'but'],
    [2, 'The frog jumped.', 'It heard a noise.', 'The frog jumped|because|it heard a noise.', 'so'],
    [2, 'Should we play inside?', 'Should we play outside?', 'Should we play inside|or|outside?', 'because'],
    [2, 'Eli has a red bike.', 'Eli has a blue helmet.', 'Eli has a red bike|and|a blue helmet.', 'because'],
    [2, 'The cookies smelled good.', 'They were too hot to eat.', 'The cookies smelled good,|but|they were too hot to eat.', 'so'],
    [2, 'The car was dirty.', 'We washed it.', 'The car was dirty,|so|we washed it.', 'but'],
    [2, 'Lily laughed.', 'The clown did a silly dance.', 'Lily laughed|because|the clown did a silly dance.', 'so'],
    [2, 'The bird built a nest.', 'The bird laid eggs.', 'The bird built a nest|and|laid eggs.', 'because'],
    [2, 'I wanted to swim.', 'The pool was closed.', 'I wanted to swim,|but|the pool was closed.', 'so'],
    [2, 'The snow melted.', 'The sun was warm.', 'The snow melted|because|the sun was warm.', 'so'],
    [2, 'We can have pizza.', 'We can have tacos.', 'We can have pizza|or|tacos.', 'because'],
    [2, 'Tom found a shell.', 'He gave it to his sister.', 'Tom found a shell|and|gave it to his sister.', 'because'],
    [3, 'The storm was loud.', 'Our dog hid under the bed.', 'The storm was loud,|so|our dog hid under the bed.', 'but'],
    [3, 'Jada practiced every day.', 'She still felt nervous.', 'Jada practiced every day,|but|she still felt nervous.', 'so'],
    [3, 'We planted seeds.', 'We watered them every morning.', 'We planted seeds|and|watered them every morning.', 'because'],
    [3, 'The library was quiet.', 'Everyone was reading.', 'The library was quiet|because|everyone was reading.', 'so'],
    [3, 'We washed our hands.', 'Then we ate lunch.', 'We washed our hands|before|we ate lunch.', 'after'],
    [3, 'The movie ended.', 'We walked home.', 'When|the movie ended,|we walked home.', 'Unless'],
    [3, 'My brother is tall.', 'He cannot reach the top shelf.', 'My brother is tall,|but|he cannot reach the top shelf.', 'so'],
    [3, 'Owls hunt at night.', 'Owls sleep during the day.', 'Owls hunt at night|and|sleep during the day.', 'because'],
    [3, 'The bridge was closed.', 'We took a different road.', 'The bridge was closed,|so|we took a different road.', 'but'],
    [3, 'The leaves turned red.', 'The weather got cold.', 'The leaves turned red|when|the weather got cold.', 'unless'],
    [3, 'You can write a story.', 'You can draw a comic.', 'You can write a story|or|draw a comic.', 'because'],
    [3, 'The baby was crying.', 'She was hungry.', 'The baby was crying|because|she was hungry.', 'so'],
    [3, 'Ravi studied his spelling words.', 'He got them all right.', 'Ravi studied his spelling words,|so|he got them all right.', 'but'],
    [3, 'The river looked calm.', 'The water moved fast.', 'The river looked calm,|but|the water moved fast.', 'so'],
    [3, 'We cleaned the classroom.', 'Then we went to recess.', 'We cleaned the classroom|before|we went to recess.', 'after'],
    [3, 'The puppy chewed the shoe.', 'It was bored.', 'The puppy chewed the shoe|because|it was bored.', 'so'],
    [3, 'Mom made pancakes.', 'Mom cut up strawberries.', 'Mom made pancakes|and|cut up strawberries.', 'because'],
    [3, 'The game was tied.', 'It went into extra time.', 'The game was tied,|so|it went into extra time.', 'but'],
    [3, 'We finished the puzzle.', 'Then we played outside.', 'After|we finished the puzzle,|we played outside.', 'Before'],
    [3, 'The farmer wanted rain.', 'The sky stayed clear.', 'The farmer wanted rain,|but|the sky stayed clear.', 'so'],
    [4, 'The wind was strong.', 'The kite flew high.', 'Because|the wind was strong,|the kite flew high.', 'Although'],
    [4, 'It was very cold.', 'We played in the snow for hours.', 'Although|it was very cold,|we played in the snow for hours.', 'Because'],
    [4, 'Dad cooked dinner.', 'I set the table.', 'While|Dad cooked dinner,|I set the table.', 'Unless'],
    [4, 'We waited by the door.', 'The rain stopped.', 'We waited by the door|until|the rain stopped.', 'because'],
    [4, 'The museum was crowded.', 'We still saw every painting.', 'The museum was crowded,|but|we still saw every painting.', 'so'],
    [4, 'Aisha finished her chores.', 'Then she went to the pool.', 'After|Aisha finished her chores,|she went to the pool.', 'Before'],
    [4, 'Bees carry pollen.', 'They help flowers make seeds.', 'Bees carry pollen,|so|they help flowers make seeds.', 'but'],
    [4, 'The lights went out.', 'We lit candles.', 'When|the lights went out,|we lit candles.', 'Unless'],
    [4, 'Marco is the youngest player.', 'He is the fastest runner.', 'Marco is the youngest player,|but|he is the fastest runner.', 'so'],
    [4, 'Plants need sunlight.', 'They make their own food with it.', 'Plants need sunlight|because|they make their own food with it.', 'so'],
    [4, 'The team practiced hard.', 'It won the championship.', 'Since|the team practiced hard,|it won the championship.', 'Although'],
    [4, 'We can visit the zoo.', 'We can go to the science center.', 'We can visit the zoo|or|go to the science center.', 'because'],
    [4, 'The ice cream melted.', 'We sat in the hot sun.', 'The ice cream melted|while|we sat in the hot sun.', 'unless'],
    [4, 'Lena forgot her lunch.', 'Her friend shared a sandwich.', 'Lena forgot her lunch,|so|her friend shared a sandwich.', 'but'],
    [4, 'The trail was steep.', 'We reached the top before noon.', 'Although|the trail was steep,|we reached the top before noon.', 'Because'],
    [4, 'The baby was sleeping.', 'We whispered.', 'We whispered|because|the baby was sleeping.', 'so'],
    [4, 'The pond froze.', 'The kids went skating.', 'When|the pond froze,|the kids went skating.', 'Unless'],
    [4, 'My sister loves soccer.', 'She practices every weekend.', 'My sister loves soccer,|so|she practices every weekend.', 'but'],
    [4, 'The map was old.', 'It still showed the right path.', 'The map was old,|but|it still showed the right path.', 'so'],
    [4, 'The puppy whined.', 'It wanted to go outside.', 'The puppy whined|because|it wanted to go outside.', 'so'],
    [5, 'The forecast called for rain.', 'We packed umbrellas.', 'Since|the forecast called for rain,|we packed umbrellas.', 'Although'],
    [5, 'Maya is shy.', 'She gave a great speech to the whole school.', 'Although|Maya is shy,|she gave a great speech to the whole school.', 'Because'],
    [5, 'The scientists collected samples.', 'They studied them in the lab.', 'The scientists collected samples|and|studied them in the lab.', 'because'],
    [5, 'The road was icy.', 'The buses ran late.', 'Because|the road was icy,|the buses ran late.', 'Although'],
    [5, 'Grandpa grew up on a farm.', 'He knows a lot about cows.', 'Grandpa grew up on a farm,|so|he knows a lot about cows.', 'but'],
    [5, 'The crowd cheered.', 'The runners crossed the finish line.', 'The crowd cheered|when|the runners crossed the finish line.', 'unless'],
    [5, 'Our team lost the game.', 'We were proud of how we played.', 'Although|our team lost the game,|we were proud of how we played.', 'Because'],
    [5, 'The power was out.', 'We read by flashlight.', 'While|the power was out,|we read by flashlight.', 'Until'],
    [5, 'Elena checked her answers.', 'Then she turned in the test.', 'Elena checked her answers|before|she turned in the test.', 'after'],
    [5, 'The bakery sells fresh bread.', 'People line up every morning.', 'The bakery sells fresh bread,|so|people line up every morning.', 'but'],
    [5, 'The hikers were tired.', 'They kept climbing toward the peak.', 'The hikers were tired,|but|they kept climbing toward the peak.', 'so'],
    [5, 'Jamal saved his allowance.', 'Then he bought a new telescope.', 'After|Jamal saved his allowance,|he bought a new telescope.', 'Before'],
    [5, 'Bats sleep during the day.', 'Bats hunt insects at night.', 'Bats sleep during the day|and|hunt insects at night.', 'because'],
    [5, 'The recipe needed eggs.', 'We went to the store.', 'Since|the recipe needed eggs,|we went to the store.', 'Although'],
    [5, 'The violin is small.', 'It can make a big sound.', 'Although|the violin is small,|it can make a big sound.', 'Because'],
    [5, 'We could take the train.', 'We could ride with our cousins.', 'We could take the train|or|ride with our cousins.', 'because'],
    [5, 'The library stayed open late.', 'Students had more time to study.', 'The library stayed open late,|so|students had more time to study.', 'but'],
    [5, 'Priya finished the race.', 'She thanked her coach.', 'When|Priya finished the race,|she thanked her coach.', 'Unless'],
    [5, 'The ship sailed through the fog.', 'The captain watched the radar closely.', 'While|the ship sailed through the fog,|the captain watched the radar closely.', 'Unless'],
    [5, 'The paint was still wet.', 'We did not touch the wall.', 'Because|the paint was still wet,|we did not touch the wall.', 'Although'],
    [6, 'The experiment failed the first time.', 'Then the students tried a new method.', 'After|the experiment failed the first time,|the students tried a new method.', 'Before'],
    [6, 'The author wrote every morning.', 'She finished her novel in a year.', 'Because|the author wrote every morning,|she finished her novel in a year.', 'Although'],
    [6, 'The city built a new bike lane.', 'More people ride to work.', 'Since|the city built a new bike lane,|more people ride to work.', 'Although'],
    [6, 'The desert gets little rain.', 'Many plants there store water.', 'The desert gets little rain,|so|many plants there store water.', 'but'],
    [6, 'The museum was free on Sunday.', 'Few people visited.', 'Although|the museum was free on Sunday,|few people visited.', 'Because'],
    [6, 'Keep stirring the soup.', 'It starts to bubble.', 'Keep stirring the soup|until|it starts to bubble.', 'because'],
    [6, 'The orchestra tuned their instruments.', 'The audience found their seats.', 'The orchestra tuned their instruments|while|the audience found their seats.', 'unless'],
    [6, 'Sound travels slower than light.', 'We see lightning before we hear thunder.', 'Sound travels slower than light,|so|we see lightning before we hear thunder.', 'but'],
    [6, 'Leah was nervous about the debate.', 'She spoke clearly and calmly.', 'Although|Leah was nervous about the debate,|she spoke clearly and calmly.', 'Because'],
    [6, 'The trail is muddy.', 'We will wear our boots.', 'If|the trail is muddy,|we will wear our boots.', 'Although'],
    [6, 'The farmers rotated their crops.', 'The soil stayed healthy.', 'The farmers rotated their crops,|so|the soil stayed healthy.', 'but'],
    [6, 'The coach explained the play.', 'The team listened closely.', 'While|the coach explained the play,|the team listened closely.', 'Unless'],
    [6, 'Ming had practiced the piece for weeks.', 'She still made one small mistake.', 'Ming had practiced the piece for weeks,|but|she still made one small mistake.', 'so'],
    [6, 'The satellite reached orbit.', 'Then it sent back its first pictures.', 'After|the satellite reached orbit,|it sent back its first pictures.', 'Before'],
    [6, 'Honeybees are important.', 'They pollinate many of our crops.', 'Honeybees are important|because|they pollinate many of our crops.', 'so'],
    [6, 'The town held a public meeting.', 'Then it voted on a new park.', 'Before|the town voted on a new park,|it held a public meeting.', 'After'],
    [6, 'The tide went out.', 'We explored the tide pools.', 'When|the tide went out,|we explored the tide pools.', 'Unless'],
    [6, 'The book was long.', 'I could not stop reading it.', 'Although|the book was long,|I could not stop reading it.', 'Because'],
    [6, 'The store ran out of paper.', 'We used the backs of old posters.', 'Since|the store ran out of paper,|we used the backs of old posters.', 'Although'],
    [6, 'The volunteers cleaned the beach.', 'They sorted the trash for recycling.', 'The volunteers cleaned the beach|and|sorted the trash for recycling.', 'because'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6 (appended, so the old items keep their places)
    [3, 'The sky got dark.', 'We hurried home.', 'The sky got dark,|so|we hurried home.', 'but'],
    [3, 'Nora wanted to play outside.', 'Her homework was not done.', 'Nora wanted to play outside,|but|her homework was not done.', 'so'],
    [3, 'Frogs can swim.', 'Frogs can hop on land.', 'Frogs can swim|and|hop on land.', 'because'],
    [3, 'The class cheered.', 'Our teacher brought a pet rabbit.', 'The class cheered|because|our teacher brought a pet rabbit.', 'so'],
    [3, 'You can read a book.', 'You can work on a puzzle.', 'You can read a book|or|work on a puzzle.', 'because'],
    [3, 'The batter swung hard.', 'She missed the ball.', 'The batter swung hard,|but|she missed the ball.', 'so'],
    [3, 'The milk smelled sour.', 'We poured it out.', 'The milk smelled sour,|so|we poured it out.', 'but'],
    [3, 'Diego wore sunscreen.', 'The sun was very strong.', 'Diego wore sunscreen|because|the sun was very strong.', 'so'],
    [3, 'We brushed our teeth.', 'Then we went to bed.', 'We brushed our teeth|before|we went to bed.', 'after'],
    [3, 'The whistle blew.', 'The players ran onto the field.', 'When|the whistle blew,|the players ran onto the field.', 'Unless'],
    [3, 'Grandpa fixed the fence.', 'Grandpa painted the shed.', 'Grandpa fixed the fence|and|painted the shed.', 'because'],
    [3, 'The ice was thin.', 'Nobody skated on the pond.', 'The ice was thin,|so|nobody skated on the pond.', 'but'],
    [3, 'Spiders have eight legs.', 'Insects have six legs.', 'Spiders have eight legs,|but|insects have six legs.', 'so'],
    [3, 'The cat hid under the porch.', 'It was afraid of the thunder.', 'The cat hid under the porch|because|it was afraid of the thunder.', 'so'],
    [3, 'Should we walk to school?', 'Should we ride the bus?', 'Should we walk to school|or|ride the bus?', 'because'],
    [3, 'We ate our snack.', 'Then we read a story.', 'After|we ate our snack,|we read a story.', 'Before'],
    [3, 'Hana lost her front tooth.', 'She smiled in every picture.', 'Hana lost her front tooth,|but|she smiled in every picture.', 'so'],
    [3, 'The garden needed water.', 'We turned on the hose.', 'The garden needed water,|so|we turned on the hose.', 'but'],
    [3, 'Our team ran fast.', 'Our team passed well.', 'Our team ran fast|and|passed well.', 'because'],
    [3, 'The bus was late.', 'It had a flat tire.', 'The bus was late|because|it had a flat tire.', 'so'],
    [4, 'The music started.', 'Everyone began to dance.', 'When|the music started,|everyone began to dance.', 'Unless'],
    [4, 'The goalie was tall.', 'She could not stop the last shot.', 'Although|the goalie was tall,|she could not stop the last shot.', 'Because'],
    [4, 'Mom read the newspaper.', 'I fed the fish.', 'While|Mom read the newspaper,|I fed the fish.', 'Unless'],
    [4, 'We stayed at the beach.', 'The sun went down.', 'We stayed at the beach|until|the sun went down.', 'because'],
    [4, 'Owen loves animals.', 'He wants to be a vet.', 'Owen loves animals,|so|he wants to be a vet.', 'but'],
    [4, 'The pool was crowded.', 'We found a spot in the shade.', 'The pool was crowded,|but|we found a spot in the shade.', 'so'],
    [4, 'It was the last day of school.', 'The class had a picnic.', 'Since|it was the last day of school,|the class had a picnic.', 'Although'],
    [4, 'Cactus plants store water.', 'They can live in dry places.', 'Cactus plants store water,|so|they can live in dry places.', 'but'],
    [4, 'The fans waved flags.', 'The players walked onto the court.', 'The fans waved flags|while|the players walked onto the court.', 'unless'],
    [4, 'We can take the stairs.', 'We can wait for the elevator.', 'We can take the stairs|or|wait for the elevator.', 'because'],
    [4, 'The moon looks bright.', 'It reflects light from the sun.', 'The moon looks bright|because|it reflects light from the sun.', 'so'],
    [4, 'Zara finished her book report.', 'Then she helped her brother.', 'After|Zara finished her book report,|she helped her brother.', 'Before'],
    [4, 'The rain was heavy.', 'The soccer game went on.', 'Although|the rain was heavy,|the soccer game went on.', 'Because'],
    [4, 'Keep the lid on the pot.', 'The water boils.', 'Keep the lid on the pot|until|the water boils.', 'because'],
    [4, 'The dog dug a hole.', 'It buried its bone.', 'The dog dug a hole|and|buried its bone.', 'because'],
    [4, 'The bakery smelled wonderful.', 'We stopped to buy muffins.', 'The bakery smelled wonderful,|so|we stopped to buy muffins.', 'but'],
    [4, 'Ruby was tired.', 'She finished the long hike.', 'Although|Ruby was tired,|she finished the long hike.', 'Because'],
    [4, 'My little sister napped.', 'I built a tower of blocks.', 'While|my little sister napped,|I built a tower of blocks.', 'Unless'],
    [4, 'The roads were covered in snow.', 'School started two hours late.', 'Since|the roads were covered in snow,|school started two hours late.', 'Although'],
    [4, 'The lifeguard blew her whistle.', 'A swimmer went too far out.', 'The lifeguard blew her whistle|because|a swimmer went too far out.', 'so'],
    [5, 'The storm knocked out the power.', 'We played board games by candlelight.', 'After|the storm knocked out the power,|we played board games by candlelight.', 'Before'],
    [5, 'The trail was marked clearly.', 'The hikers never got lost.', 'Because|the trail was marked clearly,|the hikers never got lost.', 'Although'],
    [5, 'Felix had a cold.', 'He still sang in the concert.', 'Although|Felix had a cold,|he still sang in the concert.', 'Because'],
    [5, 'The tide comes in.', 'The beach gets much smaller.', 'When|the tide comes in,|the beach gets much smaller.', 'Unless'],
    [5, 'The students worked quietly.', 'The principal visited the room.', 'The students worked quietly|while|the principal visited the room.', 'unless'],
    [5, 'Everyone is in a seat.', 'The bus cannot leave.', 'The bus cannot leave|unless|everyone is in a seat.', 'because'],
    [5, 'Whales are mammals.', 'They must come up for air.', 'Whales are mammals,|so|they must come up for air.', 'but'],
    [5, 'The bread had cooled.', 'Dad sliced it for sandwiches.', 'After|the bread had cooled,|Dad sliced it for sandwiches.', 'Before'],
    [5, 'The penguin cannot fly.', 'It is an excellent swimmer.', 'Although|the penguin cannot fly,|it is an excellent swimmer.', 'Because'],
    [5, 'Our class wrote to the mayor.', 'The city fixed the crosswalk.', 'After|our class wrote to the mayor,|the city fixed the crosswalk.', 'Before'],
    [5, 'The soil was dry.', 'The seeds did not sprout.', 'Since|the soil was dry,|the seeds did not sprout.', 'Although'],
    [5, 'Wait by the gate.', 'Your group leader arrives.', 'Wait by the gate|until|your group leader arrives.', 'because'],
    [5, 'Carla studied the map.', 'Her brother packed the snacks.', 'Carla studied the map|while|her brother packed the snacks.', 'unless'],
    [5, 'The puppy was small.', 'It pulled hard on the leash.', 'Although|the puppy was small,|it pulled hard on the leash.', 'Because'],
    [5, 'The lights dimmed.', 'The audience grew quiet.', 'When|the lights dimmed,|the audience grew quiet.', 'Unless'],
    [5, 'Earth spins on its axis.', 'We have day and night.', 'Earth spins on its axis,|so|we have day and night.', 'but'],
    [5, 'We could paint the fence.', 'We could plant a hedge.', 'We could paint the fence|or|plant a hedge.', 'because'],
    [5, 'The test was long.', 'Lucas finished it on time.', 'The test was long,|but|Lucas finished it on time.', 'so'],
    [5, 'The volcano is quiet now.', 'Scientists still watch it closely.', 'Although|the volcano is quiet now,|scientists still watch it closely.', 'Because'],
    [5, 'The baby birds chirped.', 'Their mother brought worms.', 'The baby birds chirped|when|their mother brought worms.', 'unless'],
    [6, 'The rover landed safely.', 'Scientists cheered in the control room.', 'When|the rover landed safely,|scientists cheered in the control room.', 'Unless'],
    [6, 'The novel had a slow start.', 'Its ending was thrilling.', 'Although|the novel had a slow start,|its ending was thrilling.', 'Because'],
    [6, 'Plants release oxygen.', 'Forests are important for clean air.', 'Plants release oxygen,|so|forests are important for clean air.', 'but'],
    [6, 'The architect sketched the design.', 'Her partner built a model.', 'While|the architect sketched the design,|her partner built a model.', 'Unless'],
    [6, 'Bake the bread.', 'The crust turns golden brown.', 'Bake the bread|until|the crust turns golden brown.', 'because'],
    [6, 'We leave by noon.', 'We will reach the coast before dark.', 'If|we leave by noon,|we will reach the coast before dark.', 'Although'],
    [6, 'The bridge was being repaired.', 'Drivers used the ferry.', 'Since|the bridge was being repaired,|drivers used the ferry.', 'Although'],
    [6, 'The moon has no wind.', 'Footprints there can last a very long time.', 'The moon has no wind,|so|footprints there can last a very long time.', 'but'],
    [6, 'The chess match lasted three hours.', 'Neither player looked tired.', 'Although|the chess match lasted three hours,|neither player looked tired.', 'Because'],
    [6, 'The mayor finished her speech.', 'Then the crowd asked questions.', 'After|the mayor finished her speech,|the crowd asked questions.', 'Before'],
    [6, 'The class compared two articles.', 'They wrote about the differences.', 'The class compared two articles|and|wrote about the differences.', 'because'],
    [6, 'Salt lowers the freezing point of water.', 'Trucks spread it on icy roads.', 'Trucks spread salt on icy roads|because|it lowers the freezing point of water.', 'so'],
    [6, 'The power returned.', 'The refrigerator hummed again.', 'When|the power returned,|the refrigerator hummed again.', 'Unless'],
    [6, 'The team trailed at halftime.', 'It rallied to win the game.', 'Although|the team trailed at halftime,|it rallied to win the game.', 'Because'],
    [6, 'You can present your project alone.', 'You can work with a partner.', 'You can present your project alone|or|work with a partner.', 'because'],
    [6, 'The scientist repeated the test.', 'She wanted to be sure of the results.', 'The scientist repeated the test|because|she wanted to be sure of the results.', 'so'],
    [6, 'The coastline is rocky.', 'Ships need a lighthouse to guide them.', 'Because|the coastline is rocky,|ships need a lighthouse to guide them.', 'Although'],
    [6, 'Keep practicing the scales.', 'Your fingers move smoothly.', 'Keep practicing the scales|until|your fingers move smoothly.', 'because'],
    [6, 'The students finished their survey.', 'Then they made a graph of the results.', 'After|the students finished their survey,|they made a graph of the results.', 'Before'],
    [6, 'The storm passed.', 'The sky turned a deep orange.', 'After|the storm passed,|the sky turned a deep orange.', 'Before'],
  ],
  // expand: [grade, template]; [kind:words] is a detail (adj what kind, where, when, how, why); the sentence without them is the bare one
  e: [
    [2, 'The [adj:tiny] kitten slept [where:in a basket].'],
    [2, '[when:After lunch,] we played [where:on the swings].'],
    [2, 'The [adj:red] ball rolled [where:under the bed].'],
    [2, 'The dog barked [how:loudly] [when:at night].'],
    [2, 'My [adj:little] brother ran [where:to the park].'],
    [2, 'The bird sang [how:sweetly] [when:in the morning].'],
    [2, '[when:On Saturday,] we baked [adj:yummy] cookies.'],
    [2, 'The [adj:hungry] goat ate grass [where:by the fence].'],
    [2, 'The frog jumped [where:into the pond] [how:with a splash].'],
    [2, 'The [adj:fluffy] cat sat [where:on the mat].'],
    [2, 'We read books [where:in the library] [when:every Friday].'],
    [2, 'The [adj:old] bus stopped [where:at the corner].'],
    [2, 'Mom smiled [how:happily] [when:after the show].'],
    [2, 'The [adj:shiny] fish swam [where:in the tank].'],
    [2, '[when:Last night,] I saw the [adj:bright] moon.'],
    [2, 'The [adj:busy] bees buzzed [where:around the flowers].'],
    [2, 'The baby slept [how:quietly] [where:in her crib].'],
    [2, 'The [adj:tall] tree swayed [when:during the storm].'],
    [2, 'We planted [adj:yellow] flowers [where:in the garden].'],
    [2, 'The puppy dug a hole [where:in the yard] [when:this morning].'],
    [2, '[when:At recess,] the [adj:happy] kids ran [where:around the field].'],
    [2, 'The [adj:green] turtle walked [how:slowly].'],
    [2, 'Dad made [adj:hot] soup [when:on Sunday].'],
    [2, 'The [adj:brave] firefighter climbed the ladder [how:quickly].'],
    [2, 'The kids sang [how:loudly] [where:on the bus].'],
    [2, '[when:In the winter,] we build a [adj:big] snowman.'],
    [2, 'The [adj:striped] cat hid [where:behind the couch].'],
    [2, 'The horse ran [how:fast] [where:across the field].'],
    [2, 'The [adj:soft] blanket kept me warm [when:at night].'],
    [2, 'Ana painted a [adj:purple] butterfly [when:after school].'],
    [2, 'The ducks swam [where:across the lake] [how:in a line].'],
    [2, 'The [adj:muddy] dog ran [where:into the house].'],
    [2, 'We ate lunch [where:under a tree] [when:on Monday].'],
    [2, 'The [adj:little] seed grew [how:slowly].'],
    [2, 'The cat purred [how:softly] [where:on my lap].'],
    [2, '[when:Before bed,] I read a [adj:funny] book.'],
    [2, 'The [adj:noisy] trucks drove [where:down the street].'],
    [2, 'The girl kicked the ball [how:hard] [where:into the net].'],
    [2, 'The [adj:gray] squirrel hid nuts [where:in the ground].'],
    [2, 'The children waved [how:excitedly] [where:from the window].'],
    [2, 'The [adj:sleepy] owl hooted [when:at midnight].'],
    [2, '[when:This morning,] we wore coats [why:because it was cold].'],
    [2, 'The [adj:hungry] baby cried [why:because she wanted milk].'],
    [3, '[when:Early in the morning,] the [adj:busy] baker made bread [where:in the kitchen].'],
    [3, 'The [adj:curious] puppy sniffed the box [how:carefully].'],
    [3, 'Our class planted trees [where:near the school] [why:to give the birds a home].'],
    [3, 'The [adj:loud] thunder rumbled [when:all night].'],
    [3, 'Jin practiced the piano [when:every day] [why:because he had a concert].'],
    [3, 'The [adj:clever] fox crept [where:through the tall grass].'],
    [3, '[when:During the storm,] the [adj:little] boat rocked [how:back and forth].'],
    [3, 'We walked [how:quietly] [where:past the sleeping baby].'],
    [3, 'The [adj:hungry] bears searched for berries [where:in the forest].'],
    [3, 'Lucy wore her [adj:warm] scarf [why:because the wind was cold].'],
    [3, 'The [adj:proud] team lifted the trophy [where:above their heads].'],
    [3, '[when:After the rain,] a [adj:bright] rainbow appeared [where:over the hills].'],
    [3, 'The students listened [how:carefully] [why:to learn the new song].'],
    [3, 'The [adj:huge] castle stood [where:on a hill].'],
    [3, 'My grandma knits [adj:cozy] sweaters [when:in the winter].'],
    [3, 'The firefighters raced [where:down the street] [how:with their sirens on].'],
    [3, '[when:Every summer,] my family camps [where:by the lake].'],
    [3, 'The [adj:tiny] ant carried a crumb [where:across the table].'],
    [3, 'Ben closed the door [how:gently] [why:so the baby would not wake up].'],
    [3, 'The [adj:colorful] kites danced [where:in the sky] [when:on Saturday].'],
    [4, '[when:At sunrise,] the [adj:patient] fisherman cast his line [where:into the river].'],
    [4, 'The [adj:enormous] whale rose [how:slowly] [where:out of the water].'],
    [4, '[when:After the field trip,] the scientist studied the rocks [how:with a magnifying glass].'],
    [4, 'Our neighbors planted a garden [where:behind their house] [why:to grow fresh vegetables].'],
    [4, 'The [adj:nervous] actor waited [where:behind the curtain].'],
    [4, '[when:Before the race,] the runners stretched [how:carefully].'],
    [4, 'The [adj:gentle] nurse wrapped my arm [how:with a soft bandage].'],
    [4, 'The town held a parade [when:on the Fourth of July] [where:down Main Street].'],
    [4, 'The [adj:mischievous] raccoon tipped over the trash can [when:at midnight].'],
    [4, 'Elena whispered the secret [how:softly] [why:so nobody else would hear].'],
    [4, 'The [adj:crowded] train rattled [where:through the tunnel].'],
    [4, '[when:During the winter,] many birds fly [where:to warmer places].'],
    [4, 'The chef chopped the onions [how:quickly] [where:on a wooden board].'],
    [4, 'The [adj:exhausted] hikers rested [where:beside the waterfall].'],
    [4, 'The puppy waited [where:by the door] [why:because it heard the car].'],
    [4, '[when:Last spring,] our class hatched [adj:fluffy] chicks.'],
    [4, 'The [adj:clever] engineer fixed the bridge [when:in two days].'],
    [4, 'The crowd clapped [how:loudly] [when:after the last song].'],
    [4, 'The [adj:rusty] gate creaked [when:every time we opened it].'],
    [4, 'Marcus saved his money [why:to buy a new bike] [when:all year].'],
    [5, '[when:As the sun set,] the [adj:weary] travelers reached the village.'],
    [5, 'The [adj:determined] climber pulled herself [where:onto the ledge] [how:with one last push].'],
    [5, 'The museum displayed the painting [where:in a glass case] [why:to protect it from dust].'],
    [5, '[when:While the soup simmered,] the [adj:hungry] children set the table.'],
    [5, 'The [adj:towering] waves crashed [where:against the rocky shore].'],
    [5, 'The volunteers sorted the donations [how:quickly and carefully] [where:in the gym].'],
    [5, '[when:Long before sunrise,] the [adj:dedicated] farmer milked the cows.'],
    [5, 'The team celebrated [where:in the locker room] [why:because they had won the final game].'],
    [5, 'The [adj:fragile] vase sat [where:on the highest shelf].'],
    [5, '[when:After weeks of practice,] the band played the song [how:without a single mistake].'],
    [5, 'The [adj:anxious] puppy paced [where:by the front window].'],
    [5, 'Grandpa repaired the old clock [how:with tiny tools] [why:so it would chime again].'],
    [5, '[when:During the eclipse,] the [adj:curious] students watched the sky [how:with special glasses].'],
    [5, 'The river flowed [how:swiftly] [where:through the narrow canyon].'],
    [5, 'The [adj:thoughtful] student wrote a letter [why:to thank the bus driver].'],
    [5, '[when:Every autumn,] the geese fly [where:over our town].'],
    [5, 'The [adj:sharp] detective examined the clue [how:with a careful eye].'],
    [5, 'The kids built a fort [where:in the backyard] [when:on the first snowy day].'],
    [5, 'The [adj:brilliant] fireworks lit up the sky [when:at midnight].'],
    [5, 'Nadia trained her dog [how:patiently] [why:so it could help at the hospital].'],
    [6, '[when:After the long debate,] the [adj:weary] council voted [where:in the town hall].'],
    [6, 'The [adj:meticulous] artist painted each leaf [how:with a tiny brush].'],
    [6, 'The researchers tracked the whales [how:using satellite tags] [why:to learn where they travel].'],
    [6, '[when:Throughout the night,] the [adj:relentless] wind howled [where:around the cabin].'],
    [6, 'The city planted trees [where:along the avenue] [why:to cool the streets].'],
    [6, 'The [adj:resourceful] campers built a shelter [how:out of branches and leaves].'],
    [6, '[when:Before the concert began,] the violinist tuned her instrument [how:with great care].'],
    [6, 'The [adj:dense] fog rolled [where:across the harbor] [when:early in the morning].'],
    [6, 'The students presented their findings [how:clearly and confidently] [where:to the school board].'],
    [6, 'The [adj:abandoned] lighthouse stood [where:at the edge of the cliff].'],
    [6, '[when:Since the new law passed,] the [adj:polluted] river has become cleaner.'],
    [6, 'The coach changed the lineup [why:because two players were hurt] [when:at halftime].'],
    [6, 'The [adj:ambitious] inventor tested her design [how:again and again].'],
    [6, 'The hikers crossed the stream [how:by stepping on flat stones] [why:to keep their boots dry].'],
    [6, '[when:In the final seconds,] the [adj:quick-thinking] goalie blocked the shot.'],
    [6, 'The [adj:faded] map showed a trail [where:through the mountains].'],
    [6, 'The editor read the article [how:line by line] [why:to catch every error].'],
    [6, '[when:Each spring,] [adj:migrating] butterflies rest [where:in our school garden].'],
    [6, 'The scientists sealed the samples [where:in airtight jars] [why:so they would not spoil].'],
    [6, 'The [adj:patient] tutor explained the problem [how:in three simple steps].'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, '[when:On Monday,] the [adj:excited] class visited the farm.'],
    [3, 'The [adj:playful] otters slid [where:down the muddy bank].'],
    [3, 'Mom read us a story [when:before bed] [how:in a soft voice].'],
    [3, 'The [adj:shiny] beetle crawled [where:along the log].'],
    [3, 'Our dog wags its tail [how:happily] [when:after school].'],
    [3, '[when:In the spring,] [adj:tiny] buds grow [where:on the branches].'],
    [3, 'Carlos kicked the ball [how:hard] [where:into the net].'],
    [3, 'The [adj:sleepy] bear crawled [where:into its den] [when:in the fall].'],
    [3, 'We ate [adj:juicy] watermelon [where:on the porch].'],
    [3, 'The kids laughed [how:loudly] [why:because the puppy did a flip].'],
    [3, 'Grandma waters her plants [when:every morning] [why:so they stay healthy].'],
    [3, 'The [adj:brave] lifeguard swam [how:quickly] [where:toward the swimmer].'],
    [3, '[when:After the game,] our team shared [adj:cold] oranges.'],
    [3, 'The chipmunk stored seeds [where:under the leaves] [why:to eat in the winter].'],
    [3, 'The [adj:fuzzy] bumblebees hummed [where:around the flowers].'],
    [3, 'Ella painted a picture [how:carefully] [when:on a rainy day].'],
    [3, 'The [adj:noisy] geese flew [where:over the lake].'],
    [3, 'Dad fixed my bike [how:with a wrench] [when:on Sunday].'],
    [3, 'The children whispered [how:softly] [where:in the library].'],
    [3, 'A [adj:gentle] breeze blew [when:all day].'],
    [4, '[when:Every Saturday,] my [adj:older] sister volunteers [where:at the animal shelter].'],
    [4, 'The [adj:curious] students examined the leaves [how:with hand lenses].'],
    [4, 'The [adj:speedy] cheetah chased the gazelle [where:across the plain].'],
    [4, 'Our class wrote letters [why:to thank the firefighters] [when:after their visit].'],
    [4, 'The [adj:tired] puppy curled up [where:beside the fireplace].'],
    [4, 'Ava decorated the cake [how:with tiny flowers] [why:to surprise her mom].'],
    [4, '[when:During recess,] we played tag [where:on the blacktop].'],
    [4, 'The river rushed [how:loudly] [where:over the rocks] [when:after the storm].'],
    [4, 'The [adj:wise] owl watched the field [when:all night].'],
    [4, 'Jordan practiced his lines [how:again and again] [why:so he would remember them].'],
    [4, 'The [adj:thirsty] elephants drank [where:at the water hole].'],
    [4, 'The workers repaired the road [when:in one week] [how:with big machines].'],
    [4, '[when:Each morning,] the [adj:hungry] birds searched [where:in the grass].'],
    [4, 'The [adj:patient] teacher explained fractions [how:with paper strips].'],
    [4, 'Maya walked her dog [where:around the block] [when:before dinner].'],
    [4, 'The [adj:gigantic] waves splashed [where:onto the beach].'],
    [4, 'Our family watched the fireworks [where:from the hill] [when:after sunset].'],
    [4, 'The scientist measured the plant [how:carefully] [why:to see how much it grew].'],
    [4, 'The [adj:cheerful] mail carrier whistled [where:down the sidewalk].'],
    [4, 'The kittens napped [where:in a sunny window] [when:after lunch].'],
    [5, '[when:As the storm approached,] the [adj:cautious] sailors lowered the sails.'],
    [5, 'The [adj:skilled] potter shaped the clay [how:with steady hands].'],
    [5, 'The volunteers planted seedlings [where:along the riverbank] [why:to prevent erosion].'],
    [5, 'The [adj:exhausted] marathon runners rested [where:under a shady tree].'],
    [5, '[when:Throughout the summer,] the [adj:diligent] ants gathered food.'],
    [5, 'The librarian sorted the returned books [how:quickly and neatly] [when:before the library opened].'],
    [5, 'The [adj:majestic] eagle perched [where:on a high branch] [when:at sunrise].'],
    [5, 'Our neighbor shoveled our sidewalk [why:because we were away] [when:after the blizzard].'],
    [5, 'The [adj:nervous] student read her poem [how:in a clear voice].'],
    [5, 'The scientists studied the coral [where:below the waves] [how:with underwater cameras].'],
    [5, '[when:After a long winter,] the [adj:hungry] deer searched for grass.'],
    [5, 'The orchestra rehearsed [where:in the auditorium] [why:to prepare for the concert].'],
    [5, 'The [adj:observant] hiker spotted a deer [where:between the trees].'],
    [5, 'The class tested the water [how:using test strips] [why:to see if it was clean].'],
    [5, 'The [adj:steady] rain fell [where:across the valley] [when:for three days].'],
    [5, 'The chef tasted the sauce [how:thoughtfully] [when:before serving it].'],
    [5, 'The [adj:dedicated] coach helped each player [how:patiently] [when:after practice].'],
    [5, '[when:Every winter,] [adj:hungry] birds visit the feeder [where:outside our kitchen].'],
    [5, 'The students designed a garden [where:behind the gym] [why:so the school could grow vegetables].'],
    [5, 'The [adj:tiny] hummingbird hovered [where:near the feeder] [how:with rapid wingbeats].'],
    [6, '[when:After weeks of research,] the [adj:determined] students presented their solution.'],
    [6, 'The [adj:experienced] pilot landed the plane [how:smoothly] [where:on the narrow runway].'],
    [6, 'The engineers reinforced the bridge [how:with steel cables] [why:so it could hold heavier trucks].'],
    [6, 'The [adj:persistent] woodpecker tapped [where:on the old oak] [when:every morning].'],
    [6, '[when:During the drought,] the [adj:thirsty] crops wilted [where:in the fields].'],
    [6, 'The historian examined the letters [how:with gloved hands] [why:to protect the fragile paper].'],
    [6, 'The [adj:vibrant] mural covered the wall [where:beside the library].'],
    [6, 'The council debated the proposal [how:respectfully] [when:throughout the evening].'],
    [6, 'The [adj:diligent] student revised her essay [how:carefully] [when:before the deadline].'],
    [6, 'The researchers released the tagged turtles [where:into the ocean] [why:to study their migration].'],
    [6, '[when:Before dawn broke,] the [adj:eager] photographers set up their cameras.'],
    [6, 'The [adj:gusty] wind scattered the leaves [where:across the courtyard].'],
    [6, 'The volunteers restored the trail [how:by hand] [why:so hikers could use it safely].'],
    [6, 'The [adj:reluctant] cat stepped [where:into the carrier] [how:slowly].'],
    [6, 'The astronomers observed the comet [how:with a powerful telescope] [when:last night].'],
    [6, 'The [adj:weathered] sailor told stories [where:on the dock] [when:each evening].'],
    [6, 'The town installed solar panels [where:on the library roof] [why:to save energy].'],
    [6, '[when:During the spelling bee,] the [adj:calm] speller answered [how:without hesitation].'],
    [6, 'The [adj:winding] creek trickled [where:through the valley].'],
    [6, 'The [adj:tireless] beavers stacked branches [where:in the stream] [when:all week].'],
  ],
  // fix: [grade, sentence with one mistake, the same sentence fixed, mistake]
  f: [
    [2, 'my cat likes milk.', 'My cat likes milk.', 'cap'],
    [2, 'the bus is yellow.', 'The bus is yellow.', 'cap'],
    [2, 'We went to the zoo with sam.', 'We went to the zoo with Sam.', 'name'],
    [2, 'Mom and i made a cake.', 'Mom and I made a cake.', 'I'],
    [2, 'Where is my red hat.', 'Where is my red hat?', 'endq'],
    [2, 'I like to play tag?', 'I like to play tag.', 'endp'],
    [2, 'Wow, we won the game.', 'Wow, we won the game!', 'endx'],
    [2, 'Two dogs runs fast.', 'Two dogs run fast.', 'sva'],
    [2, 'She play with her blocks.', 'She plays with her blocks.', 'sva'],
    [2, 'We went home we ate soup.', 'We went home. We ate soup.', 'runon'],
    [2, 'Ran to the park.', 'Lucy ran to the park.', 'frag'],
    [2, 'can you help me?', 'Can you help me?', 'cap'],
    [2, 'My dog is named max.', 'My dog is named Max.', 'name'],
    [2, 'Do you like apples.', 'Do you like apples?', 'endq'],
    [2, 'The sun is hot?', 'The sun is hot.', 'endp'],
    [2, 'He have a red kite.', 'He has a red kite.', 'sva'],
    [2, 'Three birds sings in the tree.', 'Three birds sing in the tree.', 'sva'],
    [2, 'i can tie my shoes.', 'I can tie my shoes.', 'I'],
    [2, 'We swim on sunday.', 'We swim on Sunday.', 'name'],
    [2, 'The cat is on the bed it is asleep.', 'The cat is on the bed. It is asleep.', 'runon'],
    [2, 'The big red ball.', 'The big red ball rolled away.', 'frag'],
    [2, 'my friend lives next door.', 'My friend lives next door.', 'cap'],
    [2, 'Is it time for lunch.', 'Is it time for lunch?', 'endq'],
    [2, 'We is going to the park.', 'We are going to the park.', 'sva'],
    [2, 'We live in texas.', 'We live in Texas.', 'name'],
    [2, 'Yesterday i saw a frog.', 'Yesterday I saw a frog.', 'I'],
    [2, 'The fish swim in the pond?', 'The fish swim in the pond.', 'endp'],
    [2, 'Hooray, it is snowing.', 'Hooray, it is snowing!', 'endx'],
    [2, 'Mia like to draw.', 'Mia likes to draw.', 'sva'],
    [2, 'Jumped over the log.', 'The frog jumped over the log.', 'frag'],
    [2, 'the leaves are falling.', 'The leaves are falling.', 'cap'],
    [2, 'Can we go outside now.', 'Can we go outside now?', 'endq'],
    [2, 'I have a dog his name is Rex.', 'I have a dog. His name is Rex.', 'runon'],
    [2, 'Our dog jack likes to dig.', 'Our dog Jack likes to dig.', 'name'],
    [2, 'The two kids was happy.', 'The two kids were happy.', 'sva'],
    [2, 'Under the table.', 'The cat hid under the table.', 'frag'],
    [2, 'It is cold outside?', 'It is cold outside.', 'endp'],
    [2, 'He run to the bus.', 'He runs to the bus.', 'sva'],
    [2, 'The sky is blue the grass is green.', 'The sky is blue. The grass is green.', 'runon'],
    [2, 'Did you feed the fish.', 'Did you feed the fish?', 'endq'],
    [2, 'Yay, we get a new puppy.', 'Yay, we get a new puppy!', 'endx'],
    [3, 'We bought apples pears and plums.', 'We bought apples, pears, and plums.', 'comma'],
    [3, 'Yesterday we walk to the library.', 'Yesterday we walked to the library.', 'tense'],
    [3, 'Our trip starts on June 3 2027.', 'Our trip starts on June 3, 2027.', 'comma'],
    [3, 'The puppy and the kitten plays together.', 'The puppy and the kitten play together.', 'sva'],
    [3, 'We visited the grand canyon.', 'We visited the Grand Canyon.', 'name'],
    [3, 'The bell rang, we lined up.', 'The bell rang, so we lined up.', 'splice'],
    [3, 'Because it was raining.', 'We stayed inside because it was raining.', 'frag'],
    [3, 'Last summer we swim in the lake every day.', 'Last summer we swam in the lake every day.', 'tense'],
    [3, 'Everyone in my class like recess.', 'Everyone in my class likes recess.', 'sva'],
    [3, 'Will you come to my party.', 'Will you come to my party?', 'endq'],
    [3, 'I need a pencil a ruler and glue.', 'I need a pencil, a ruler, and glue.', 'comma'],
    [3, 'We go to the beach in july.', 'We go to the beach in July.', 'name'],
    [3, 'My brother and i built a fort.', 'My brother and I built a fort.', 'I'],
    [3, 'The movie was long we watched it all.', 'The movie was long, but we watched it all.', 'runon'],
    [3, 'A big storm.', 'A big storm knocked down the fence.', 'frag'],
    [3, 'The flowers in the vase is pretty.', 'The flowers in the vase are pretty.', 'sva'],
    [3, 'Wow, that was a huge wave.', 'Wow, that was a huge wave!', 'endx'],
    [3, 'My cousin lives in Austin Texas.', 'My cousin lives in Austin, Texas.', 'comma'],
    [3, 'The baby is sleeping please be quiet.', 'The baby is sleeping. Please be quiet.', 'runon'],
    [3, 'Marcus and his dad goes fishing.', 'Marcus and his dad go fishing.', 'sva'],
    [4, 'I wanted to go, it was too late.', 'I wanted to go, but it was too late.', 'splice'],
    [4, 'Yes I finished my homework.', 'Yes, I finished my homework.', 'comma'],
    [4, 'When the bell rang.', 'When the bell rang, we went outside.', 'frag'],
    [4, 'The team practices every day, they want to win.', 'The team practices every day because they want to win.', 'splice'],
    [4, 'My dog and my cat sleeps on the couch.', 'My dog and my cat sleep on the couch.', 'sva'],
    [4, 'She opened the door and she sees a box.', 'She opened the door and she saw a box.', 'tense'],
    [4, 'We played chess, then we ate lunch.', 'We played chess, and then we ate lunch.', 'splice'],
    [4, 'The students in the band practices after school.', 'The students in the band practice after school.', 'sva'],
    [4, 'We could go to the movies or we could stay home.', 'We could go to the movies, or we could stay home.', 'comma'],
    [4, 'Jake ran to the store he bought milk.', 'Jake ran to the store. He bought milk.', 'runon'],
    [4, 'Running down the hall.', 'Running down the hall is not safe.', 'frag'],
    [4, 'The scientist looks through the microscope and saw cells.', 'The scientist looked through the microscope and saw cells.', 'tense'],
    [4, 'No we do not have school today.', 'No, we do not have school today.', 'comma'],
    [4, 'We read a book about the pacific ocean.', 'We read a book about the Pacific Ocean.', 'name'],
    [4, 'The plants grew tall, they got lots of sun.', 'The plants grew tall because they got lots of sun.', 'splice'],
    [4, 'One of my shoes are missing.', 'One of my shoes is missing.', 'sva'],
    [4, 'Is the library open on Saturday.', 'Is the library open on Saturday?', 'endq'],
    [4, 'The rain stopped, the sun came out.', 'The rain stopped, and the sun came out.', 'splice'],
    [4, 'Since it was her birthday.', 'Since it was her birthday, we made a card.', 'frag'],
    [4, 'Dad bakes bread every Sunday and gave some to the neighbors.', 'Dad bakes bread every Sunday and gives some to the neighbors.', 'tense'],
    [4, 'We need flour sugar eggs and butter.', 'We need flour, sugar, eggs, and butter.', 'comma'],
    [5, 'After we finished the science fair we packed up our project.', 'After we finished the science fair, we packed up our project.', 'comma'],
    [5, 'Sam can you pass the paint?', 'Sam, can you pass the paint?', 'comma'],
    [5, 'My aunt a nurse works at night.', 'My aunt, a nurse, works at night.', 'comma'],
    [5, 'The box of crayons are on the shelf.', 'The box of crayons is on the shelf.', 'sva'],
    [5, 'The players have numbers, they wear them on their shirts.', 'The players have numbers, and they wear them on their shirts.', 'splice'],
    [5, 'Although the test was hard.', 'Although the test was hard, I did my best.', 'frag'],
    [5, 'The hikers reached the top and they take a picture.', 'The hikers reached the top and they took a picture.', 'tense'],
    [5, 'The list of chores are on the fridge.', 'The list of chores is on the fridge.', 'sva'],
    [5, 'We visited Paris France last summer.', 'We visited Paris, France, last summer.', 'comma'],
    [5, 'The wind howled all night we could not sleep.', 'The wind howled all night, so we could not sleep.', 'runon'],
    [5, 'Because the river flooded the road.', 'Because the river flooded the road, we took the long way.', 'frag'],
    [5, 'There is three birds on the fence.', 'There are three birds on the fence.', 'sva'],
    [5, 'Yes Dr. Lee will see you now.', 'Yes, Dr. Lee will see you now.', 'comma'],
    [5, 'Mia finished her book, she started another one.', 'Mia finished her book, and she started another one.', 'splice'],
    [5, 'The class plants seeds in May and watched them grow all summer.', 'The class planted seeds in May and watched them grow all summer.', 'tense'],
    [5, 'Hoping to win the spelling bee.', 'Hoping to win the spelling bee, Omar studied every night.', 'frag'],
    [5, 'The teacher and the students was ready for the field trip.', 'The teacher and the students were ready for the field trip.', 'sva'],
    [5, 'Well I think we should try again.', 'Well, I think we should try again.', 'comma'],
    [5, 'The lake was frozen, we went skating.', 'The lake was frozen, so we went skating.', 'splice'],
    [5, 'Did you know that octopuses have three hearts.', 'Did you know that octopuses have three hearts?', 'endq'],
    [6, 'The scientists who studied the reef was surprised by the results.', 'The scientists who studied the reef were surprised by the results.', 'sva'],
    [6, 'While the audience waited the musicians tuned their instruments.', 'While the audience waited, the musicians tuned their instruments.', 'comma'],
    [6, 'The museum, which opened last year.', 'The museum, which opened last year, has a planetarium.', 'frag'],
    [6, 'The forecast predicted snow, the schools closed early.', 'The forecast predicted snow, so the schools closed early.', 'splice'],
    [6, 'Neither the coach nor the players knows the answer.', 'Neither the coach nor the players know the answer.', 'sva'],
    [6, 'In 1969, astronauts walk on the moon for the first time.', 'In 1969, astronauts walked on the moon for the first time.', 'tense'],
    [6, 'Our town, which sits beside a river floods every spring.', 'Our town, which sits beside a river, floods every spring.', 'comma'],
    [6, 'The committee met for hours they could not agree.', 'The committee met for hours, but they could not agree.', 'runon'],
    [6, 'Each of the students have a locker.', 'Each of the students has a locker.', 'sva'],
    [6, 'Determined to finish the race.', 'Determined to finish the race, Ava kept running.', 'frag'],
    [6, 'The author describes the forest and then explained why it matters.', 'The author describes the forest and then explains why it matters.', 'tense'],
    [6, 'However the plan did not work.', 'However, the plan did not work.', 'comma'],
    [6, 'My grandfather, a retired pilot loves to tell stories.', 'My grandfather, a retired pilot, loves to tell stories.', 'comma'],
    [6, 'The volcano erupted, ash covered the town.', 'The volcano erupted, and ash covered the town.', 'splice'],
    [6, 'Which planet is closest to the sun.', 'Which planet is closest to the sun?', 'endq'],
    [6, 'The news about the new park are exciting.', 'The news about the new park is exciting.', 'sva'],
    [6, 'Even though the trail was steep.', 'Even though the trail was steep, we reached the summit.', 'frag'],
    [6, 'We studied the map, then we planned our route.', 'We studied the map, and then we planned our route.', 'splice'],
    [6, 'If you heat ice it melts into water.', 'If you heat ice, it melts into water.', 'comma'],
    [6, 'The class reads the novel last month and wrote reports.', 'The class read the novel last month and wrote reports.', 'tense'],
    [6, 'I visited Chicago Illinois and Denver Colorado.', 'I visited Chicago, Illinois, and Denver, Colorado.', 'comma'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, 'I wanted pizza but we had soup.', 'I wanted pizza, but we had soup.', 'comma'],
    [3, 'The mail came, the dog barked.', 'The mail came, so the dog barked.', 'splice'],
    [3, 'Because the bus was late.', 'We missed the start of the show because the bus was late.', 'frag'],
    [3, 'My friends and i rode bikes.', 'My friends and I rode bikes.', 'I'],
    [3, 'Yesterday Pablo plants a sunflower.', 'Yesterday Pablo planted a sunflower.', 'tense'],
    [3, 'The birds in the tree sings every morning.', 'The birds in the tree sing every morning.', 'sva'],
    [3, 'My birthday is in october.', 'My birthday is in October.', 'name'],
    [3, 'What time does the game start.', 'What time does the game start?', 'endq'],
    [3, 'The sun was hot we sat in the shade.', 'The sun was hot, so we sat in the shade.', 'runon'],
    [3, 'Hooray, we won the game.', 'Hooray, we won the game!', 'endx'],
    [3, 'I packed a sandwich an apple and a drink.', 'I packed a sandwich, an apple, and a drink.', 'comma'],
    [3, 'The kitten was tired, it took a nap.', 'The kitten was tired, so it took a nap.', 'splice'],
    [3, 'Every morning.', 'Every morning, my dad makes oatmeal.', 'frag'],
    [3, 'Last week we bake cookies for our neighbors.', 'Last week we baked cookies for our neighbors.', 'tense'],
    [3, 'My sister play soccer on Saturdays.', 'My sister plays soccer on Saturdays.', 'sva'],
    [3, 'We swam in lake Erie last summer.', 'We swam in Lake Erie last summer.', 'name'],
    [3, 'Do you like apples or bananas.', 'Do you like apples or bananas?', 'endq'],
    [3, 'It started to snow we built a snowman.', 'It started to snow, so we built a snowman.', 'runon'],
    [3, 'The cookies is still warm.', 'The cookies are still warm.', 'sva'],
    [3, 'Mom and i made a card for Grandpa.', 'Mom and I made a card for Grandpa.', 'I'],
    [4, 'We saw lions tigers and bears at the zoo.', 'We saw lions, tigers, and bears at the zoo.', 'comma'],
    [4, 'I like to swim but my brother likes to run.', 'I like to swim, but my brother likes to run.', 'comma'],
    [4, 'The girl who won the race are my cousin.', 'The girl who won the race is my cousin.', 'sva'],
    [4, 'The book, which I borrowed from the library.', 'The book, which I borrowed from the library, is about whales.', 'frag'],
    [4, 'The wind blew hard, the tent shook.', 'The wind blew hard, and the tent shook.', 'splice'],
    [4, 'Mia can you hold the door?', 'Mia, can you hold the door?', 'comma'],
    [4, 'The players who scored a goal gets a sticker.', 'The players who scored a goal get a sticker.', 'sva'],
    [4, 'I finished my chores and I go to the park.', 'I finished my chores and I went to the park.', 'tense'],
    [4, 'The snow was deep we wore our tall boots.', 'The snow was deep, so we wore our tall boots.', 'runon'],
    [4, 'My family drove across the mississippi River.', 'My family drove across the Mississippi River.', 'name'],
    [4, 'Did you remember to feed the fish.', 'Did you remember to feed the fish?', 'endq'],
    [4, 'What a beautiful sunset that was.', 'What a beautiful sunset that was!', 'endx'],
    [4, 'Whenever it snows.', 'Whenever it snows, we build a fort in the yard.', 'frag'],
    [4, 'The students packed pencils crayons markers and glue.', 'The students packed pencils, crayons, markers, and glue.', 'comma'],
    [4, 'The movie ended, we clapped.', 'The movie ended, and we clapped.', 'splice'],
    [4, 'The fox that lives in the woods hunt at night.', 'The fox that lives in the woods hunts at night.', 'sva'],
    [4, 'Last night the owl hoots in the tree.', 'Last night the owl hooted in the tree.', 'tense'],
    [4, 'The music was loud I covered my ears.', 'The music was loud, so I covered my ears.', 'runon'],
    [4, 'The teacher who runs the chess club.', 'The teacher who runs the chess club is very kind.', 'frag'],
    [4, 'We can have tacos or we can have pasta.', 'We can have tacos, or we can have pasta.', 'comma'],
    [5, 'When the timer beeped we took the cake out.', 'When the timer beeped, we took the cake out.', 'comma'],
    [5, 'Meanwhile the other team rested.', 'Meanwhile, the other team rested.', 'comma'],
    [5, 'First we read the directions.', 'First, we read the directions.', 'comma'],
    [5, 'The crowd cheers when the band walked onto the stage.', 'The crowd cheered when the band walked onto the stage.', 'tense'],
    [5, 'Jenna opens the box and found a letter inside.', 'Jenna opened the box and found a letter inside.', 'tense'],
    [5, 'Since the store was closed.', 'Since the store was closed, we went home.', 'frag'],
    [5, 'The bag of apples are heavy.', 'The bag of apples is heavy.', 'sva'],
    [5, 'The bell rang, the students lined up.', 'The bell rang, and the students lined up.', 'splice'],
    [5, 'The hikers were thirsty they stopped at the spring.', 'The hikers were thirsty, so they stopped at the spring.', 'runon'],
    [5, 'Unless it rains tomorrow.', 'Unless it rains tomorrow, we will have a picnic.', 'frag'],
    [5, 'The members of the team is proud.', 'The members of the team are proud.', 'sva'],
    [5, 'As a result the park stayed clean.', 'As a result, the park stayed clean.', 'comma'],
    [5, 'The museum was closed for repairs, we visited the zoo.', 'The museum was closed for repairs, so we visited the zoo.', 'splice'],
    [5, 'Last summer my family travels to the coast and stayed in a cabin.', 'Last summer my family traveled to the coast and stayed in a cabin.', 'tense'],
    [5, 'Do you know where the atlas is.', 'Do you know where the atlas is?', 'endq'],
    [5, 'The rain stopped we went outside to play.', 'The rain stopped. We went outside to play.', 'runon'],
    [5, 'Although the puzzle had a thousand pieces.', 'Although the puzzle had a thousand pieces, we finished it in a day.', 'frag'],
    [5, 'There is two eggs left in the carton.', 'There are two eggs left in the carton.', 'sva'],
    [5, 'The test is on wednesday.', 'The test is on Wednesday.', 'name'],
    [5, 'If the river rises the bridge will close.', 'If the river rises, the bridge will close.', 'comma'],
    [6, 'Exhausted from the hike the campers fell asleep early.', 'Exhausted from the hike, the campers fell asleep early.', 'comma'],
    [6, 'In the early morning fog covered the valley.', 'In the early morning, fog covered the valley.', 'comma'],
    [6, 'To finish the project on time we divided the work.', 'To finish the project on time, we divided the work.', 'comma'],
    [6, 'Surprisingly the smallest plant grew the fastest.', 'Surprisingly, the smallest plant grew the fastest.', 'comma'],
    [6, 'The collection of rare stamps were displayed in the hall.', 'The collection of rare stamps was displayed in the hall.', 'sva'],
    [6, 'Either the students or the teacher have the key.', 'Either the students or the teacher has the key.', 'sva'],
    [6, 'Everyone on both teams want a rematch.', 'Everyone on both teams wants a rematch.', 'sva'],
    [6, 'The narrator explains the problem and then revealed the solution.', 'The narrator explains the problem and then reveals the solution.', 'tense'],
    [6, 'In 1903, the first airplane flight lasts only twelve seconds.', 'In 1903, the first airplane flight lasted only twelve seconds.', 'tense'],
    [6, 'Although the forecast called for sun.', 'Although the forecast called for sun, a storm rolled in.', 'frag'],
    [6, 'Hoping to see the eclipse.', 'Hoping to see the eclipse, we climbed the hill.', 'frag'],
    [6, 'The glacier melted slowly, the lake grew larger each year.', 'The glacier melted slowly, so the lake grew larger each year.', 'splice'],
    [6, 'The experiment worked, the class celebrated.', 'The experiment worked, and the class celebrated.', 'splice'],
    [6, 'The orchestra finished the piece the audience rose to its feet.', 'The orchestra finished the piece. The audience rose to its feet.', 'runon'],
    [6, 'How far is the nearest star from Earth.', 'How far is the nearest star from Earth?', 'endq'],
    [6, 'On the other hand the second plan costs less.', 'On the other hand, the second plan costs less.', 'comma'],
    [6, 'The volcano on the island have been quiet for years.', 'The volcano on the island has been quiet for years.', 'sva'],
    [6, 'The thunderstorm ended we went back outside.', 'The thunderstorm ended, so we went back outside.', 'runon'],
    [6, 'The ship crossed the atlantic Ocean.', 'The ship crossed the Atlantic Ocean.', 'name'],
    [6, 'After the votes were counted the winner gave a short speech.', 'After the votes were counted, the winner gave a short speech.', 'comma'],
  ],
  // order: [grade, 'R:part|R:part|...'] a sentence's parts in order with their roles (F front part, S who, V action, O what, A where,
  // when or how), or [grade, 'p', 'sentence|sentence|...'] a paragraph in order (its order words go up in rank: SW_TR)
  o: [
    [2, 'S:The cat|V:sat|A:on the mat.'],
    [2, 'S:My dog|V:chased|O:the ball|A:in the yard.'],
    [2, 'S:We|V:ate|O:pizza|A:for lunch.'],
    [2, 'S:The bird|V:built|O:a nest|A:in the tree.'],
    [2, 'F:After school,|S:we|V:played|O:tag.'],
    [2, 'S:Sam|V:kicked|O:the ball|A:to his friend.'],
    [2, 'S:The baby|V:drank|O:her milk.'],
    [2, 'S:The frog|V:jumped|A:into the pond.'],
    [2, 'S:Mom|V:read|O:a story|A:to us.'],
    [2, 'S:The kids|V:built|O:a sandcastle|A:at the beach.'],
    [2, 'S:A little fish|V:swam|A:under the rock.'],
    [2, 'F:On Monday,|S:our class|V:went|A:to the zoo.'],
    [2, 'S:The farmer|V:fed|O:the pigs.'],
    [2, 'S:I|V:wear|O:my boots|A:in the rain.'],
    [2, 'S:The bus|V:stopped|A:at the corner.'],
    [2, 'S:Lily|V:painted|O:a picture|A:of her cat.'],
    [2, 'S:The puppy|V:slept|A:on my bed.'],
    [2, 'F:In the morning,|S:I|V:eat|O:cereal.'],
    [2, 'S:The leaves|V:fell|A:from the tree.'],
    [2, 'S:Dad|V:fixed|O:the bike|A:in the garage.'],
    [2, 'S:The moon|V:shines|A:at night.'],
    [2, 'S:We|V:planted|O:seeds|A:in the garden.'],
    [2, 'S:The snail|V:crawled|A:up the wall|A:slowly.'],
    [2, 'S:The girls|V:jumped|O:rope|A:at recess.'],
    [2, 'S:My grandpa|V:grows|O:tomatoes.'],
    [2, 'F:At the park,|S:we|V:fed|O:the ducks.'],
    [2, 'S:The bear|V:caught|O:a fish|A:in the river.'],
    [2, 'S:Ben|V:shared|O:his snack|A:with me.'],
    [2, 'S:The rain|V:fell|A:all day.'],
    [2, 'S:The children|V:sang|O:a song|A:together.'],
    [2, 'p', 'First, I got out the bread.|Then, I spread the peanut butter.|Last, I ate my sandwich.'],
    [2, 'p', 'First, we dug a hole.|Next, we put in the seed.|Finally, we gave it water.'],
    [2, 'p', 'First, I put on my socks.|Then, I put on my shoes.|Last, I tied the laces.'],
    [2, 'p', 'First, the caterpillar ate leaves.|Next, it made a chrysalis.|Finally, it came out as a butterfly.'],
    [2, 'p', 'First, we mixed the flour and eggs.|Then, we baked the muffins.|Last, we shared them with friends.'],
    [2, 'p', 'First, I filled the tub with water.|Next, I washed my dog.|Finally, I dried him with a towel.'],
    [2, 'p', 'Our class made a snowman.|First, we rolled three big balls.|Last, we added a hat and a scarf.'],
    [2, 'p', 'First, Mia found a box.|Then, she painted it blue.|Last, she made it a bed for her doll.'],
    [2, 'p', 'First, the bird found twigs.|Next, it built a nest.|Finally, it laid two eggs.'],
    [2, 'p', 'We had a fun day at the lake.|First, we went swimming.|Then, we had a picnic.'],
    [2, 'p', 'First, I brushed my teeth.|Then, I put on my pajamas.|Last, Dad read me a story.'],
    [2, 'p', 'First, the ice cube was hard.|Then, it sat in the sun.|Finally, it melted into water.'],
    [3, 'S:The busy squirrel|V:buried|O:an acorn|A:under the oak tree.'],
    [3, 'F:Before dinner,|S:we|V:set|O:the table.'],
    [3, 'S:Our teacher|V:hung|O:a map|A:on the wall.'],
    [3, 'S:The children|V:splashed|A:in the puddles|A:after the storm.'],
    [3, 'F:During the game,|S:Maria|V:scored|O:two goals.'],
    [3, 'S:The tired hikers|V:rested|A:by the stream.'],
    [3, 'S:My cousin|V:plays|O:the drums|A:in a band.'],
    [3, 'F:Every night,|S:the owl|V:hunts|A:for mice.'],
    [3, 'S:The firefighters|V:rescued|O:a kitten|A:from the roof.'],
    [3, 'S:The wind|V:blew|O:the leaves|A:across the yard.'],
    [3, 'p', 'Plants need a few things to grow.|First, they need sunlight.|Next, they need water.|Finally, they need good soil.'],
    [3, 'p', 'First, Jamal read the directions.|Next, he gathered the materials.|Finally, he built the birdhouse.'],
    [3, 'p', 'Making lemonade is easy.|First, squeeze the lemons.|Then, stir in water and sugar.|Last, add some ice.'],
    [3, 'p', 'Our school had a book fair.|First, we looked at all the books.|Then, I picked a book about space.|In the end, I read it in two days.'],
    [3, 'p', 'First, the clouds turned dark.|Then, the rain began to fall.|Finally, a rainbow appeared.'],
    [3, 'p', 'Ella wanted a puppy.|First, she read about how to care for dogs.|Next, she saved her money.|Finally, she adopted a puppy named Pip.'],
    [3, 'p', 'Recycling is simple.|First, rinse the bottles and cans.|Next, sort them into the right bins.|Last, put the bins by the curb.'],
    [3, 'p', 'First, the seed sprouted.|Next, a small stem grew.|Finally, the plant had leaves and flowers.'],
    [3, 'p', 'We made a paper airplane.|First, we folded the paper in half.|Then, we folded the wings.|Finally, we threw it across the room.'],
    [3, 'p', 'Our field trip was exciting.|First, we rode the bus to the aquarium.|Then, we watched the sea lions.|At last, we headed back to school.'],
    [4, 'F:Early in the morning,|S:the baker|V:pulled|O:the bread|A:out of the oven.'],
    [4, 'S:The scientist|V:recorded|O:the temperature|A:every hour.'],
    [4, 'F:After the long winter,|S:the bears|V:left|O:their dens.'],
    [4, 'S:Our neighbor|V:planted|O:sunflowers|A:along the fence.'],
    [4, 'S:The orchestra|V:played|O:a lively song|A:at the festival.'],
    [4, 'F:With a loud crack,|S:the ice|V:broke|A:into pieces.'],
    [4, 'S:The students|V:presented|O:their project|A:to the class.'],
    [4, 'S:The eagle|V:soared|A:over the canyon|A:silently.'],
    [4, 'p', 'Volunteers helped clean the park.|First, they picked up trash.|Next, they planted new flowers.|Finally, they painted the benches.'],
    [4, 'p', 'Water moves in a cycle.|First, the sun warms the water in lakes and oceans.|Next, the water rises into the air and forms clouds.|Finally, it falls back down as rain or snow.'],
    [4, 'p', 'Our class held a bake sale.|First, we made posters.|Then, we baked cookies and muffins.|In the end, we raised money for the library.'],
    [4, 'p', 'Leo learned to ride a bike.|At first, he wobbled and fell.|Then, he practiced every day.|Finally, he rode all the way around the block.'],
    [4, 'p', 'Building a campfire takes care.|First, clear a safe spot.|Next, stack small sticks.|Finally, have an adult light the fire.'],
    [4, 'p', 'The town had a big storm.|First, the wind knocked down trees.|As a result, the power went out.|Finally, workers fixed the lines the next day.'],
    [4, 'p', 'Making a smoothie is quick.|First, put fruit in the blender.|Next, pour in some milk.|Finally, blend it until it is smooth.'],
    [4, 'p', 'Sofia wanted to join the swim team.|First, she took swimming lessons.|Then, she practiced at the pool every weekend.|In the end, she made the team.'],
    [4, 'p', 'A frog changes as it grows.|First, it hatches from an egg as a tadpole.|Then, it grows back legs and front legs.|Finally, it becomes an adult frog.'],
    [4, 'p', 'Our family planned a garden.|First, we chose a sunny spot.|Next, we turned the soil.|Finally, we planted beans and peppers.'],
    [4, 'p', 'The library got new computers.|First, the old ones were packed up.|Then, the new ones were set up.|Finally, students could use them for research.'],
    [4, 'p', 'Marcus had a busy Saturday.|First, he cleaned his room.|After that, he walked the dog.|Finally, he visited his grandmother.'],
    [5, 'F:Despite the heavy rain,|S:the team|V:finished|O:the game|A:on time.'],
    [5, 'S:The young musician|V:practiced|O:the difficult piece|A:for hours.'],
    [5, 'F:Every spring,|S:thousands of birds|V:return|A:to the wetlands.'],
    [5, 'S:The engineers|V:tested|O:the bridge|A:with heavy trucks.'],
    [5, 'F:Without a sound,|S:the cat|V:crept|A:toward the bird feeder.'],
    [5, 'S:The class|V:interviewed|O:a local author|A:about her books.'],
    [5, 'p', 'Our school started a recycling program.|First, each classroom got a blue bin.|Then, students learned what could be recycled.|As a result, the school threw away much less trash.'],
    [5, 'p', 'Exercise is good for your body.|For example, running makes your heart stronger.|As a result, you have more energy.|In conclusion, staying active helps you feel your best.'],
    [5, 'p', 'The town needed a new playground.|First, the students wrote letters to the mayor.|Next, families raised money at a fair.|Finally, the new playground opened in June.'],
    [5, 'p', 'Maya wanted to learn to code.|To begin, she watched videos about simple programs.|Then, she built a small game.|In the end, she showed it at the science fair.'],
    [5, 'p', 'Dogs can be wonderful helpers.|For example, some dogs guide people who cannot see.|Because of this, many people depend on them every day.|All in all, dogs do important jobs.'],
    [5, 'p', 'The storm hit the coast at night.|First, strong winds bent the palm trees.|Then, high waves washed over the beach.|Finally, the storm moved out to sea.'],
    [5, 'p', 'Bread rises for a reason.|First, the baker mixes yeast into the dough.|Then, the yeast makes tiny bubbles of gas.|As a result, the dough puffs up.'],
    [5, 'p', 'Our class planned a food drive.|First, we made a list of foods that were needed.|Next, we put collection boxes in the hallway.|Finally, we delivered the food to the food bank.'],
    [5, 'p', 'Learning a new language takes practice.|For example, you can learn ten new words each day.|As a result, you will understand more and more.|In the end, you will be able to have a conversation.'],
    [5, 'p', 'The class grew bean plants.|First, they planted the beans in cups.|Next, they put some cups in the sun and some in a closet.|Finally, they saw that the plants in the sun grew taller.'],
    [5, 'p', 'Kenji wanted a new bike.|First, he made a plan to save money.|Then, he did extra chores every week.|At last, he had enough to buy it.'],
    [5, 'p', 'Trees help our neighborhood.|For example, they give shade on hot days.|Because of that, people can play outside longer.|In conclusion, we should plant more trees.'],
    [5, 'p', 'The play was a big success.|First, the actors practiced their lines for weeks.|Then, the crew built the sets.|Finally, the audience gave them a standing ovation.'],
    [5, 'p', 'Our neighbor lost her cat.|First, we made posters with its picture.|Next, we knocked on doors.|At last, we found the cat hiding in a shed.'],
    [6, 'F:After months of planning,|S:the students|V:launched|O:their weather balloon|A:from the field.'],
    [6, 'S:The historian|V:compared|O:the two maps|A:with great care.'],
    [6, 'F:During the drought,|S:the farmers|V:saved|O:rainwater|A:in large barrels.'],
    [6, 'S:The city council|V:approved|O:the plan|A:after a long debate.'],
    [6, 'F:To protect the eggs,|S:the sea turtles|V:dig|O:deep nests|A:in the sand.'],
    [6, 'p', 'Our town should build a skate park.|First, kids need a safe place to skate.|In addition, a skate park would bring families together.|In conclusion, the park would help the whole town.'],
    [6, 'p', 'Scientists study ice from glaciers.|First, they drill long tubes of ice.|Then, they look at bubbles of old air trapped inside.|As a result, they learn what the air was like long ago.'],
    [6, 'p', 'The school day should start later.|To begin, many students are tired in the morning.|Also, studies show that rested students learn better.|In conclusion, a later start would help everyone.'],
    [6, 'p', 'Recycling aluminum saves energy.|First, used cans are collected and cleaned.|Next, they are melted down.|Finally, the metal is made into new cans.'],
    [6, 'p', 'Ana wanted to win the science fair.|At first, her experiment did not work.|Then, she changed one step and tried again.|In the end, she won second place.'],
    [6, 'p', 'Reading every day has many benefits.|For example, it builds your vocabulary.|As a result, you become a stronger writer.|All in all, reading is time well spent.'],
    [6, 'p', 'The bridge needed repairs.|First, engineers inspected every beam.|Next, workers replaced the rusty bolts.|Finally, the bridge opened again.'],
    [6, 'p', 'Bees are important to farmers.|For example, they carry pollen from flower to flower.|Because of this, many fruits and vegetables can grow.|In conclusion, protecting bees protects our food.'],
    [6, 'p', 'Our class debated school uniforms.|First, one team shared reasons for uniforms.|Then, the other team shared reasons against them.|Finally, the class voted on the best arguments.'],
    [6, 'p', 'Making paper by hand takes time.|First, tear old paper into small pieces.|Next, soak the pieces in water and blend them.|Lastly, press the pulp flat and let it dry.'],
    [6, 'p', 'A good night of sleep matters.|To start, sleep helps your body grow and heal.|Also, it helps your brain remember what you learned.|In conclusion, kids should get enough sleep every night.'],
    [6, 'p', 'The town wanted to save the old theater.|First, people formed a committee.|Then, they held concerts to raise money.|In the end, the theater was restored.'],
    [6, 'p', 'Water expands when it freezes.|First, water fills a crack in a rock.|Then, the water freezes and pushes the crack wider.|As a result, the rock slowly breaks apart.'],
    [6, 'p', 'The class wanted a cleaner lunchroom.|First, they counted how much food was thrown away.|Next, they made a compost bin.|Finally, the food waste dropped by half.'],
    [6, 'p', 'Lin learned to play chess.|At first, she lost almost every game.|Then, she studied famous matches.|At last, she won the school tournament.'],
    // MORE-ITEMS (2026-12-08): 20 more per grade for grades 3 to 6
    [3, 'S:The hungry rabbit|V:nibbled|O:the carrots|A:in the garden.'],
    [3, 'F:After school,|S:Gwen|V:walked|O:her dog.'],
    [3, 'S:Our class|V:sang|O:a song|A:for the parents.'],
    [3, 'S:The kite|V:floated|A:high|A:above the trees.'],
    [3, 'F:On Saturday,|S:my family|V:visited|O:the aquarium.'],
    [3, 'S:The frog|V:caught|O:a fly|A:with its tongue.'],
    [3, 'S:Grandpa|V:told|O:a funny story|A:at dinner.'],
    [3, 'F:In the winter,|S:the pond|V:freezes|A:solid.'],
    [3, 'S:The students|V:cleaned|O:the playground|A:after lunch.'],
    [3, 'S:A ladybug|V:landed|A:on my sleeve.'],
    [3, 'p', 'Planting a seed is easy.|First, fill a pot with soil.|Next, push the seed into the soil.|Finally, water it and wait.'],
    [3, 'p', 'We built a snowman together.|First, we rolled a big ball for the bottom.|Then, we added a smaller ball on top.|Last, we gave it a carrot nose.'],
    [3, 'p', 'Getting ready for school takes a few steps.|First, I eat breakfast.|Next, I brush my teeth.|Finally, I pack my backpack.'],
    [3, 'p', 'First, the caterpillar ate many leaves.|Next, it made a chrysalis.|Finally, it came out as a butterfly.'],
    [3, 'p', 'We made a fruit salad.|First, we washed the fruit.|Then, we cut it into pieces.|Finally, we mixed it in a big bowl.'],
    [3, 'p', 'Rosa took care of her new fish.|First, she filled the tank with clean water.|Next, she added the fish.|At last, she fed it a pinch of food.'],
    [3, 'p', 'First, the coach blew the whistle.|Then, the runners took off.|In the end, Kai crossed the finish line first.'],
    [3, 'p', 'Washing a dog can be messy.|First, get the dog wet.|Next, rub in the soap.|Last, rinse off all the bubbles.'],
    [3, 'p', 'Our family went camping.|First, we set up the tent.|Then, we cooked dinner over the campfire.|Finally, we looked at the stars.'],
    [3, 'p', 'Making a card is fun.|First, fold a sheet of paper.|Next, draw a picture on the front.|Finally, write a kind note inside.'],
    [4, 'F:During the storm,|S:the lights|V:flickered|A:on and off.'],
    [4, 'S:The mechanic|V:fixed|O:the flat tire|A:in ten minutes.'],
    [4, 'F:Before the test,|S:Kayla|V:reviewed|O:her notes.'],
    [4, 'S:The beavers|V:built|O:a lodge|A:in the pond.'],
    [4, 'S:The pilot|V:landed|O:the plane|A:smoothly.'],
    [4, 'F:At the science fair,|S:Devin|V:showed|O:his solar oven.'],
    [4, 'S:The whole audience|V:clapped|A:after the play.'],
    [4, 'S:The tour guide|V:led|O:our group|A:through the cave.'],
    [4, 'F:Every autumn,|S:the maple trees|V:drop|O:their leaves.'],
    [4, 'S:My grandmother|V:sews|O:quilts|A:for the hospital.'],
    [4, 'p', 'Our class cleaned up the beach.|First, we picked up plastic and cans.|Next, we sorted what we found.|Finally, we made a chart of the trash.'],
    [4, 'p', 'A spider builds a web in steps.|First, it lets out a long silk thread.|Next, it builds spokes like a wheel.|Finally, it adds a sticky spiral.'],
    [4, 'p', 'Diego trained for the big race.|At first, he could only run one mile.|Then, he ran a little farther each week.|In the end, he finished the whole race.'],
    [4, 'p', 'Our town had a spring festival.|First, a band played in the square.|After that, families shared food.|Finally, everyone watched the parade.'],
    [4, 'p', 'Making a bird feeder is simple.|First, cut a hole in a clean milk carton.|Next, fill the bottom with birdseed.|Last, hang it from a branch.'],
    [4, 'p', 'The snow day was full of fun.|First, we built a snow fort.|Then, we had a snowball contest.|At last, we drank warm cocoa inside.'],
    [4, 'p', 'Heavy rain can cause a flood.|First, rain falls for many days.|Next, rivers fill up with water.|As a result, the water spills over the banks.'],
    [4, 'p', 'Noor wanted to learn the guitar.|First, she learned how to hold it.|Next, she practiced three chords.|Finally, she played a whole song for her family.'],
    [4, 'p', 'Our class tested paper towels.|First, we spilled the same amount of water on each one.|Then, we measured how much each towel soaked up.|Finally, we chose the strongest towel.'],
    [4, 'p', 'Packing for a trip takes planning.|First, make a list of what you need.|Next, lay everything out on the bed.|Lastly, fold it all into the suitcase.'],
    [5, 'F:Despite the cold wind,|S:the sailors|V:raised|O:the sails.'],
    [5, 'S:The weather reporter|V:predicted|O:heavy snow|A:for Friday.'],
    [5, 'F:Before sunrise,|S:the fishermen|V:loaded|O:their nets|A:onto the boat.'],
    [5, 'S:The young chef|V:prepared|O:a three-course meal|A:for her family.'],
    [5, 'F:After the fire drill,|S:the students|V:returned|A:to their classrooms.'],
    [5, 'S:The volunteers|V:painted|O:a mural|A:on the community center.'],
    [5, 'F:With great patience,|S:the trainer|V:taught|O:the dog|A:a new trick.'],
    [5, 'S:Hummingbirds|V:beat|O:their wings|A:very quickly.'],
    [5, 'F:During the field trip,|S:our guide|V:pointed out|O:a bald eagle.'],
    [5, 'S:The swim team|V:practiced|A:in the pool|A:before school.'],
    [5, 'p', 'Our school garden needed help.|First, students pulled the weeds.|Next, they added fresh compost.|As a result, the vegetables grew much bigger.'],
    [5, 'p', 'Saving water at home is easy.|For example, you can take shorter showers.|Because of this, your family uses less water.|In conclusion, small changes make a big difference.'],
    [5, 'p', 'Ezra wanted to build a robot.|To start, he read a book about simple machines.|Then, he collected old parts.|At last, his robot rolled across the floor.'],
    [5, 'p', 'A thunderstorm forms in steps.|First, warm, wet air rises quickly.|Next, the air cools and forms tall clouds.|Finally, rain and lightning begin.'],
    [5, 'p', 'Our class held a spelling bee.|First, each student studied a list of words.|Then, we took turns spelling on stage.|In the end, two friends tied for first place.'],
    [5, 'p', 'Libraries offer more than books.|For example, many lend out tools and games.|Because of that, families can try new hobbies for free.|All in all, libraries help the whole community.'],
    [5, 'p', 'Kiara planned a surprise party.|First, she sent secret invitations.|Next, she baked a lemon cake.|Finally, everyone cheered when her mom walked in.'],
    [5, 'p', 'The town built a new library.|First, workers poured the foundation.|Then, they built the walls and roof.|Finally, the shelves were filled with books.'],
    [5, 'p', 'Recess is important for students.|For example, playing outside helps them move their bodies.|As a result, they focus better in class.|In conclusion, schools should keep recess.'],
    [5, 'p', 'Making pottery takes patience.|First, the potter shapes wet clay on a wheel.|Next, the pot dries for several days.|Finally, it is baked in a very hot oven called a kiln.'],
    [6, 'F:After the class vote,|S:the students|V:chose|O:a class motto.'],
    [6, 'S:The marine biologist|V:measured|O:the sea turtle|A:on the beach.'],
    [6, 'F:To save energy,|S:the school|V:installed|O:new windows.'],
    [6, 'F:Throughout the night,|S:the volunteers|V:watched|O:the rising river.'],
    [6, 'S:The reporter|V:interviewed|O:the town librarian|A:about the new program.'],
    [6, 'F:Unlike most birds,|S:the ostrich|V:cannot fly.'],
    [6, 'S:The robotics team|V:programmed|O:their robot|A:in under an hour.'],
    [6, 'F:During the eclipse,|S:the sky|V:darkened|A:for a few minutes.'],
    [6, 'F:With steady hands,|S:the artist|V:carved|O:a small bird|A:from a block of wood.'],
    [6, 'S:The student council|V:organized|O:a canned food drive|A:in November.'],
    [6, 'p', 'Our school should plant a pollinator garden.|First, it would give bees and butterflies a place to feed.|In addition, students could study the plants up close.|In conclusion, the garden would help both nature and learning.'],
    [6, 'p', 'Glaciers shape the land.|First, snow piles up and turns into thick ice.|Then, the heavy ice slowly slides downhill.|As a result, it carves deep valleys into the land.'],
    [6, 'p', 'Inez wanted to start a dog-walking business.|To begin, she made flyers for her neighbors.|Next, she set a fair price.|In the end, she walked five dogs every week.'],
    [6, 'p', 'Volunteering helps the volunteer too.|For example, it teaches new skills.|Because of this, volunteers often feel more confident.|All in all, helping others helps you grow.'],
    [6, 'p', 'A bill becomes a law in steps.|First, a member of Congress writes the bill.|Next, both houses of Congress vote on it.|Finally, the president signs it into law.'],
    [6, 'p', 'The class studied how sound travels.|First, they stretched a string between two cups.|Then, one student whispered into a cup.|As a result, the other student heard the whisper through the string.'],
    [6, 'p', 'Our team improved over the season.|At first, we lost our first three games.|Then, we practiced passing every day.|Finally, we won the last game of the year.'],
    [6, 'p', 'Composting turns scraps into soil.|First, collect fruit and vegetable scraps.|Next, mix them with dry leaves.|Lastly, turn the pile every week until it becomes rich soil.'],
    [6, 'p', 'Students should have a longer lunch.|To start, many students do not have time to finish eating.|Also, a longer lunch would give friends time to talk.|In conclusion, a few more minutes would make a big difference.'],
    [6, 'p', 'The town restored its old train station.|First, workers repaired the leaky roof.|After that, artists repainted the faded murals.|At last, the station reopened as a museum.'],
  ],
};

var COMP_VER='v235'; // last line: the whole file ran (checked by dataReady() before the app starts)
