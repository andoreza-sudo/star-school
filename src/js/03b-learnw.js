/* ---------- LEARN-FIX-1 (learning review, phase 1): the new and changed words a child sees or hears (index.html) ----------
   The owner approved every sentence here 2026-12-04 (LEARN-W1-ON): LEARN_W1 is on. With it off the app would show and say exactly the
   words it had before (the fixes that change no wording are live without it). Every use is written `LEARN_W1 ? LW1.x : <the old words>`,
   `if (LEARN_W1)` or `LEARN_W1 && ...` (tools/test.js LEARN-W1). The new lines said aloud are recorded (tools/en-audio.js: the effort
   praise in six voices, the proof prompt, the empty ten frame hint and the story bookmark line in the teacher voice); the others that
   are said hold a word or a number of the question, so the tablet's voice says them (12-speech.js).
   Preview: ?learnwords=1 turns them on, only on this computer (localhost, 127.0.0.1) or a *.vercel.app preview, never in the Play
   app or on app.whistlestoplearning.com (learnW1Preview). This file loads before every generator and data file, so a data file may
   read LEARN_W1 when it loads. */
var LEARN_W1 = true; // owner approved 2026-12-04 (all learning review phase 1 words)
const LW1 = {
  // praise for effort and strategy (40-view.js PET_YAY, 50-round.js)
  smart: 'You worked that out!', star: 'You kept going and it paid off!',
  tricky: 'That one was tricky, and you stuck with it.', fixed: 'You fixed it! Mistakes help us learn.',
  // a story read to the end (52x-story7.js)
  story: 'You read the whole story! Here is a bookmark for your shelf.',
  // the × and ÷ symbols, the first 20 times in grades 2 and 3 (50-round.js)
  mul: (a, b) => `${a} × ${b} means ${a} groups of ${b}`, div: (a, b) => `${a} ÷ ${b} means ${a} shared into ${b} equal groups`,
  // the proof question on a passage (37-comp.js)
  proof: 'Tap the sentence that proves it.', proofHint: 'Find the part of the story that tells you.',
  // phonics: the answer is a letter (36-gen-phonics.js)
  start: 'Which letter does it start with?', end: 'Which letter does it end with?',
  startSay: w => `${w}. Which letter does ${w} start with?`, endSay: w => `${w}. Which letter does ${w} end with?`,
  // hints
  ooo: 'Read the words in order. Use parentheses only when adding or subtracting must happen first. Test each choice against the words.',
  fixMul: 'Check each part. Work out each line again and compare.',
  // LEARN-W1-ON: "1 ten" / "1 hundred" for 7 × 10 and 7 × 100 (WORDS-MATH: no "1 tens")
  mbig: (a, t, tens) => `${a} × ${t} ${tens ? 'ten' : 'hundred'}${t == 1 ? '' : 's'} is ${a * t} ${tens ? 'tens' : 'hundreds'}. ${a * t} ${tens ? 'tens' : 'hundreds'} is ${a * t * (tens ? 10 : 100)}.`,
  cmp: 'The open side faces the bigger number. Read > as "is greater than" and < as "is less than".',
  cmpCol: c => `Look at the ${c} first. The open side faces the bigger number.`,
  paren: 'Work inside the parentheses first. Then times and divide, from left to right. Then plus and minus.',
  tenf0: 'Look at the frame. Are there any counters?',
  comma: 'In a list of three or more things, put a comma after each one except the last. This app puts a comma before "and" too.',
  // one word for regrouping per grade band: "trade" up to 2nd grade, "regroup" from 3rd (lwRg())
  sub1: (rg, a1, b1) => `${a1} − ${b1}? Too small! ${rg ? 'Regroup 1 ten as 10 ones' : 'Trade 1 ten for 10 ones'}:`,
  ten: rg => rg ? 'Regroup 1 ten as 10 ones:' : 'Trade 1 ten for 10 ones:',
  hun: rg => rg ? 'Regroup 1 hundred as 10 tens:' : 'Trade 1 hundred for 10 tens:',
  add1: (rg, d) => `Write ${d}. ${rg ? 'Regroup 10 ones as 1 ten!' : 'Trade 10 ones for 1 ten!'}`,
  zero: (rg, X, Y) => `${rg ? 'Regroup' : 'Trade'} from the hundreds: ${X} and 10 tens. Then ${rg ? 'regroup' : 'trade'} a ten: 9 tens and ${Y} ones.`,
  col: (rg, d, c, from, to) => `Write ${d}. ${rg ? `Regroup ${c * 10} ${from} as ${c} ${to}.` : `Trade ${c * 10} ${from} for ${c} ${to}.`}`,
  rg1: (one, name) => `Trade 1 ${one} for 10 ${name}.`, rgFrom: name => `Trade from the ${name}.`,
  rgSaid: (one, name) => `so we trade 1 ${one} for 10 ${name}.`, rgSaidFrom: name => `so we trade from the ${name}.`,
  why: (rg, d, one, next) => `Write the ${d}. ${rg ? `Regroup 10 ${one}s as 1 ${next}.` : `Trade 10 ${one}s for 1 ${next}.`}`,
  colHint: 'In the {place}, {x} take away {y} needs regrouping first.',
  // a new homophone in place of a spelling word that two levels had (d-spell.js level 5), and two in place of wish / which, which do
  // not sound alike (d-vocab.js level 6): [word, sentence], [sentence, answer, its homophone, two more wrong choices]
  spell5: ['hour', 'We waited one hour for the bus.'],
  voc6: [['A brown ___ hopped across the field.', 'hare', 'hair', 'here,hire'], ['She brushed her long ___ before bed.', 'hair', 'hare', 'hear,hire']],
  // a daily mission about effort, in turn with "Get a perfect round" (55-missions.js)
};
// "regroup" from 3rd grade, "trade" below (the child's grade)
const lwRg = () => typeof gradeOf == 'function' && gradeOf() >= 3;
function learnW1Preview(loc, play) {
  try {
    const h = String(loc.hostname || '').toLowerCase();
    if (play || h == 'app.whistlestoplearning.com' || !(/\.vercel\.app$/.test(h) || h == 'localhost' || h == '127.0.0.1')) return false;
    return /[?&]learnwords=1(&|$)/.test(String(loc.search || ''));
  } catch (e) { return false; }
}
try { if (typeof location != 'undefined' && learnW1Preview(location, typeof PLAY != 'undefined' && PLAY.on)) LEARN_W1 = true; } catch (e) {}

/* LWX: the words the generators show where LEARN_W1 changes them, the new words with the flag on, the old ones (as they were) with it off.
   The generators (parts gen and gen2, near their 400 KB warning) call these, so the words of both live here, in index.html. */
const LWX = {
  sub1: (a1, b1) => LEARN_W1 ? LW1.sub1(lwRg(), a1, b1) : `${a1} − ${b1}? Too small! Borrow a ten:`,
  add1: d => LEARN_W1 ? LW1.add1(lwRg(), d) : `Write ${d}, carry the 1 to the tens!`,
  ten: () => LEARN_W1 ? LW1.ten(lwRg()) : 'Borrow a ten:',
  hun: () => LEARN_W1 ? LW1.hun(lwRg()) : 'Borrow a hundred:',
  zero: (X, Y) => LEARN_W1 ? LW1.zero(lwRg(), X, Y) : `Borrow from the hundreds: ${X} and 10 tens. Then borrow a ten: 9 tens and ${Y} ones.`,
  col: (s, from, one, name) => { const c = Math.floor(s / 10); return LEARN_W1 ? LW1.col(lwRg(), s % 10, c, from, c == 1 ? one : name) : `Write ${s % 10}, carry ${c}.`; },
  // subtraction steps say "regroup" already: "trade" with the flag on, to 2nd grade
  rg1: (one, name) => LEARN_W1 && !lwRg() ? LW1.rg1(one, name) : `Regroup 1 ${one}.`,
  rgFrom: name => LEARN_W1 && !lwRg() ? LW1.rgFrom(name) : `Regroup from the ${name}.`,
  rgSaid: (one, name) => LEARN_W1 && !lwRg() ? LW1.rgSaid(one, name) : `so we regroup 1 ${one}.`,
  rgSaidFrom: name => LEARN_W1 && !lwRg() ? LW1.rgSaidFrom(name) : `so we regroup from the ${name}.`,
  why: (d, one, next) => LEARN_W1 ? LW1.why(lwRg(), d, one || 'one', next || 'ten') : one ? `Write the ${d} and carry 1 ${next}.` : `Write the ${d} and carry the 1 ten.`,
  mbig: (a, t, tens) => LEARN_W1 ? LW1.mbig(a, t, tens) : `Do ${a} × ${t} first. Then add ${tens ? 'one zero' : 'two zeros'} on the end.`,
  cmp: lv => LEARN_W1 ? (lv == 1 ? LW1.cmp : LW1.cmpCol(lv == 2 ? 'tens' : 'hundreds')) : lv == 1 ? 'The hungry alligator mouth opens toward the BIGGER number! 🐊' : `Look at the ${lv == 2 ? 'tens' : 'hundreds'} first. The alligator eats the bigger number! 🐊`,
  tenf0: () => LEARN_W1 ? LW1.tenf0 : 'Zero. The frame is empty.',
  ooo: () => LEARN_W1 ? LW1.ooo : 'Say the steps in order. Whatever happens first goes in parentheses. Multiplying and dividing happen before adding and subtracting, unless parentheses say otherwise. Test each choice against the words.',
  fixMul: () => LEARN_W1 ? LW1.fixMul : 'Check each part. A tens part ends in 0: 2 × 60 is 2 × 6 tens, which is 12 tens, or 120.',
  paren: () => LEARN_W1 ? LW1.paren : 'Work inside the brackets first. Then times and divide, from left to right. Then plus and minus.',
  snd: lv => LEARN_W1 ? (lv == 1 ? LW1.start : LW1.end) : lv == 1 ? 'What sound does it START with?' : 'What sound does it END with?',
  sndSay: (lv, w) => LEARN_W1 ? (lv == 1 ? LW1.startSay(w) : LW1.endSay(w)) : `${w}. What sound does ${w} ${lv == 1 ? 'start' : 'end'} with?`,
};
// LEARN-FIX-1 (live, no words): First / Last Sounds never offer j for a dr- or tr- word (drum can sound like "jrum" to a child who listens
// well), nor c beside s or x (c can say /s/). x: a wrong letter, ch: the answer, w: the word (36-gen-phonics.js)
const lwSnd = (x, ch, w) => !(x == 'j' && /^(dr|tr)/.test(w)) && !(x == 'c' && (ch == 's' || ch == 'x'));

/* LEARN-FIX-1 (live): passage rotation for compRound (37-comp.js). S.pseen = {passage id: the day (mastDay) it was last shown in a round};
   in live play a passage shown in the last COMPGAP days waits while another passage of the level has not been shown in that time (then
   the least recently shown, as before). Keyed by the authored ids (g2f01), never positions; one entry per passage (60 at most). */
const COMPGAP = 7;
function compSeen() {
  if (typeof S == 'undefined' || !S) return {};
  let o = S.pseen; if (!o || typeof o != 'object' || Array.isArray(o)) o = S.pseen = {};
  for (const k in o) if (!/^g\d[fn]\d\d$/.test(k) || !Number.isFinite(o[k])) delete o[k];
  return o;
}
function compDay() { try { return typeof mastDay == 'function' ? mastDay() : null; } catch (e) { return null; } }
function compFresh(ps, cands) {
  const d = compDay(); if (!BANKLIVE || d == null) return cands;
  const seen = compSeen(), f = cands.filter(i => !(d - seen[ps[i].id] < COMPGAP && d >= seen[ps[i].id]));
  return f.length ? f : cands;
}
function compSaw(p) { const d = compDay(); if (BANKLIVE && d != null && p && p.id) compSeen()[p.id] = d; }
/* "Tap the sentence that proves it." (only with LEARN_W1: its prompt is new). One question of the passage whose answer one sentence gives
   (ev has one index; detail, sequence, vocabulary, inference) is shown with its answer; the passage's sentences are the choices, in
   order, and the evidence sentence is the answer. No passage panel (the sentences are the choices). */
function compProof(p, s) {
  if (!LEARN_W1 || !p || !Array.isArray(p.sents)) return null;
  const js = p.qs.map((it, j) => j).filter(j => { const it = p.qs[j]; return Array.isArray(it.ev) && it.ev.length == 1 && ['detail', 'sequence', 'vocab', 'infer'].includes(it.t); });
  if (!js.length) return null;
  const j = js[Math.floor(mulberry32(s)() * js.length)], it = p.qs[j];
  return {kind: 'choice', cls: 'wide bproof', ans: String(it.ev[0]), choices: p.sents.map((t, i) => ({v: String(i), l: t})), topic: 'evidence',
    html: `<div class="bq">${esc(it.q)} <b>${esc(it.a)}</b></div><div class="sub">${esc(LEARN_W1 && LW1.proof)}</div>`,
    say: `${bankSay(it.q)} ${it.a}. ${LEARN_W1 && LW1.proof}`, hint: {k: 'text', s: LEARN_W1 && LW1.proofHint}, label: p.title.slice(0, 40) + ' #' + (j + 1) + ' proof'};
}
