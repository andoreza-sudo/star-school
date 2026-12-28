/* Whistlestop esvow v237. BUILT by tools/build.py from 58o-esvow.css, 58o-esvow.js, d-esvow-audio.js: never edit by hand.
   index.html v237 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v237.js. */
(function(){var s=document.createElement('style');s.id='css-esvow';s.textContent="/* ESVOW (58o-esvow.js, part esvow): Las Vocales, the letter on the cards and the big letter of a see-the-letter question; 96 px taps */\n.esv-l{font-size:var(--fs-7);line-height:1;font-weight:700;color:var(--es-shade)}\n.esv-card{min-height:96px}\n.esv-big{font-weight:700;color:var(--es-shade);letter-spacing:.02em}\n.choices.esv-ch .choice.ch{min-width:96px;min-height:96px}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
/* ---------- ESVOW: Las Vocales, the Spanish vowels a e i o u for Pre-K and K (lazy part esvow) ----------
   Owner decision 2026-12-10: build the vowel stop of the Spanish letter-sound draft (words/spanish-k.md) exactly as drafted, vowels
   only (the m p s l t n and d c g b r f j ñ stops are not approved), with the draft's defaults: each card says the English frame
   "In Spanish, A says", then the Spanish sound and the keyword. ESVOW_W1 is on (42w-esvowon.js). With it off the app never loads this
   part, and if it is loaded anyway (a test) nothing is added.
   With it on, the app loads the part once it has started (the page's load event) and esvApply() at the end of this file adds the skill
   esvow and one side stop, Las Vocales, on Hola Plaza after ¡Hola! Read (after the Play app's free sample), shown only to a child in
   Pre-K or K (or one who has played it): buildNodes('es') is wrapped so a grade change (esRefit) puts it in or takes it out.
   The stop opens with picture cards (esvLearn, like the Spanish "Let's learn!" screen, learn() in 46-home.js), then one-tap questions:
     a  hear the word (Spanish), see its drawing, tap its first letter (3 lowercase letter tiles)
     b  see the letter (Aa), hear its Spanish sound, tap the picture that starts with it (3 drawings)
   Wrong choices are other vowels of this stop only, and never the first letter of the picture's English name (no English trap:
   the island picture is never a wrong choice for i). All from the round's seed (rnd()).
   The recordings: ESV_AUDIO (src/data/d-esvow-audio.js, made by tools/esvow-audio.js): the English frames (luna, the teacher voice),
   the Spanish sounds and the keywords avión, uvas, isla said alone (Leo); escuela and oso are ES_AUDIO's bare words. Played on the
   app's recording player (esaPlay, 12-speech.js), so hush() stops them; where recordings cannot play the tablet's voice says the line
   (an English frame in English, a Spanish line in Spanish). The two prompts are the teacher's recordings (audio/teach, named in
   ESV_AUDIO too, so they play without the lessons' manifest and stay out of the start-up list EN_TEACH0). The Spanish is routed by say(t, btn, 'esv') (wrapped below), so the
   Spanish lines of this part never reach ES_AUDIO's list (tools/es-audio.js collects lang 'es' only).
   ESLET (owner decision 2026-12-10): the draft's other two stops, for 1st grade and up (the draft's recommendation; Las Vocales stays Pre-K
   and K): Letras y Sonidos (m p s l t n, skill eslet) and Más Letras (d c g b r f j ñ, skill esmas), the same cards, questions, recordings
   and picture rule, under the same flag (one part). Each stop's sound is held (mmm, sss) or, for p t d c g b, the keyword's first
   syllable (pa, ti). The ñ card uses baño; ñ is never asked and never a choice (no drawable word starts with it). Wrong choices come
   from this stop and the stops before it (Letras y Sonidos: and the vowels). Both side stops follow ¡Hola! Read (and Las Vocales, for a
   child who has played it), so they are past the Play app's free sample (the first 5 stops). */
let ESVF = 0; // 1 once esvApply has added the stop

// ---- the cards: the letter, its keyword (said bare, shown under the drawing), the drawing (ART), its English name, the stop (st: 0 Las
// Vocales, 1 Letras y Sonidos, 2 Más Letras) and its Spanish sound (s; a vowel's is itself). card: on the cards only, never asked ----
const ESV_SK = ['esvow', 'eslet', 'esmas'];
const ESV_ALL = [
  {v: 'a', w: 'avión', art: 'plane', en: 'plane', st: 0},
  {v: 'e', w: 'escuela', art: 'school', en: 'school', st: 0},
  {v: 'i', w: 'isla', art: 'island', en: 'island', st: 0},
  {v: 'o', w: 'oso', art: 'bear', en: 'bear', st: 0},
  {v: 'u', w: 'uvas', art: 'grapes', en: 'grapes', st: 0},
  {v: 'm', s: 'mmm', w: 'manzana', art: 'apple', en: 'apple', st: 1},
  {v: 'p', s: 'pa', w: 'pato', art: 'duck', en: 'duck', st: 1},
  {v: 's', s: 'sss', w: 'silla', art: 'chair', en: 'chair', st: 1},
  {v: 'l', s: 'lll', w: 'libro', art: 'book', en: 'book', st: 1},
  {v: 't', s: 'ti', w: 'tijeras', art: 'scissors', en: 'scissors', st: 1},
  {v: 'n', s: 'nnn', w: 'nariz', art: 'nose', en: 'nose', st: 1},
  {v: 'd', s: 'di', w: 'diente', art: 'tooth', en: 'tooth', st: 2},
  {v: 'c', s: 'ca', w: 'casa', art: 'house', en: 'house', st: 2},
  {v: 'g', s: 'ga', w: 'gato', art: 'cat', en: 'cat', st: 2},
  {v: 'b', s: 'ba', w: 'barco', art: 'ship', en: 'ship', st: 2},
  {v: 'r', s: 'rrr', w: 'rana', art: 'frog', en: 'frog', st: 2},
  {v: 'f', s: 'fff', w: 'flor', art: 'flower', en: 'flower', st: 2},
  {v: 'j', s: 'jjj', w: 'jirafa', art: 'giraffe', en: 'giraffe', st: 2},
  {v: 'ñ', s: 'ño', w: 'baño', art: 'tub', en: 'tub', st: 2, card: 1}];
ESV_ALL.forEach(x => { if (!x.s) x.s = x.v; });
const ESV_D = ESV_ALL.filter(x => !x.st); // Las Vocales
const esvOf = v => ESV_ALL.find(x => x.v == v);
// a wrong choice for the picture x (letter tiles) or the letter v (pictures): never the first letter of the picture's English name
const esvTrap = (x, v) => x.en[0] == v && x.v != v;
// two drawings never offered together: the house (casa) and the school (escuela) look alike
const esvPair = (a, b) => [a.w, b.w].sort().join() == 'casa,escuela';

// ---- the words (owner approved 2026-12-10, words/spanish-k.md; every line but the stop's name and the frames was in the app) ----
const ESVW = {
  stop: 'Las Vocales',
  stops: ['Las Vocales', 'Letras y Sonidos', 'Más Letras'],
  frame: v => v == 'ñ' ? 'In Spanish, enye says' : `In Spanish, ${v.toUpperCase()} says`,
  qa: 'Tap the letter it starts with.',
  qb: 'Look at the letter. Find a picture that starts with it.',
  ha: 'Say it slowly. Listen to the very first sound.',
  hb: 'Listen to the first sound of each word.',
  hear: 'Hear it',
};

// ---- the sounds ----
const esvRec = t => typeof ESV_AUDIO != 'undefined' && ESV_AUDIO.lines[t] || null;
const esvEs = t => ESV_ALL.some(x => x.v == t || x.s == t || x.w == t);
// one line: its recording here, else say() (an English frame: the teacher's recording or the tablet's voice; a Spanish word: ES_AUDIO
// or the tablet's Spanish voice). q: wait for what is being said
function esvOne(t, btn, q, slow) {
  const m = esvRec(t), es = m ? m[1] == 'es' : esvEs(t);
  if (!m && !es && typeof enSplit == 'function') { const ps = enSplit(esKey(t)); if (ps.length > 1 && ps.every(esvRec)) return esvSeq(ps, btn, !q, slow); }
  const ok = m && !ESA.bad[m[0]] && typeof esaOk == 'function' && (es ? esaCan() : esaOk()) && !ESA.off && (es || !ENA.off && cheerMode() != 'tts');
  if (!ok) return ESV.say0(t, btn, es ? 'es' : null, q, slow);
  if (!q && cheerBusy()) { q = 1; ESA.q = []; }
  if (!q) hush();
  const it = {a: [[m[0], 0]], i: 0, t, ts: [t], btn, slow, m: m[2] ? {dir: m[2], ext: ESV_AUDIO.ext} : ESV_AUDIO}; // m[2]: a teacher recording's folder
  if (!es) it.tch = 1; // a frame that fails is said in English by the tablet's voice (esaFail); a Spanish one in Spanish
  if (q && speakBusy()) ESA.q.push(it); else esaPlay(it);
}
// several lines one after the other; now: the first one stops what is being said
const esvSeq = (ts, btn, now, slow) => ts.forEach((t, i) => esvOne(t, i ? null : btn, i || !now ? 1 : 0, slow));
const esvCard = x => [ESVW.frame(x.v), x.s, x.w];
const ESV = {say0: null};

// ---- the questions ----
// st: the stop (0 Las Vocales, 1 Letras y Sonidos, 2 Más Letras): its letters are asked; the wrong choices come from it and the stops before it
function esvQ(lv, st = 0) {
  const pool = ESV_ALL.filter(y => y.st <= st && !y.card), sk = ESV_SK[st];
  const m = rnd() < .5 && gradeOf() >= 0 ? 'a' : 'b', x = pick(pool.filter(y => y.st == st)); // Pre-K: the picture question only (a Pre-K Spanish question's choices are pictures)
  const base = {sk, lv: 1, auto: 'must', after: x.w, afterLang: 'esv', esv: {m, v: x.v, w: x.w}};
  if (m == 'a') {
    const o = shuffle([x.v, ...shuffle(pool.map(y => y.v).filter(v => v != x.v && !esvTrap(x, v))).slice(0, 2)]);
    return Object.assign(base, {kind: 'choice', cls: 'syms esv-ch', ans: x.v, say: ESVW.qa, label: sk + ' a: ' + x.w,
      html: `<div class="emo esv-pic">${picFor(x.art)}</div><div class="sub">${esc(ESVW.qa)}</div>`,
      choices: o.map(v => ({l: v, v})), hint: {k: 'say', lang: 'esv', w: x.w, slow: .75, s: ESVW.ha}});
  }
  const w = [];
  for (const y of shuffle(pool.filter(y => y.v != x.v && !esvTrap(y, x.v)))) if (w.length < 2 && ![x, ...w].some(z => esvPair(z, y))) w.push(y);
  const o = shuffle([x, ...w]);
  return Object.assign(base, {kind: 'choice', cls: 'pics esv-ch', ans: x.w, say: ESVW.qb, label: sk + ' b: ' + x.v,
    html: `<div class="emo esv-big" role="img" aria-label="${x.v.toUpperCase()} ${x.v}">${x.v.toUpperCase()}${x.v}</div><div class="sub">${esc(ESVW.qb)}</div>`,
    choices: o.map(y => ({l: `<span role="img" aria-label="${esc(y.en)}">${picFor(y.art)}</span>`, v: y.w, h: true})) /* named in English: the Spanish word would say its letter */, hint: {k: 'say', lang: 'esv', w: o.map(y => y.w).join('|'), s: ESVW.hb}});
}

// ---- Let's learn! (the Spanish learn screen's words and look, learn() in 46-home.js): one card per letter of the stop st ----
function esvLearn(p, i, st = 0) {
  view(`<div class="top tbar gx-mtop gx-learn s-es">${UI.ibtn('back', 'Back', {size: 'sm', id: 'back'})}<div class="ttl gx-ttl"><span class="gx-tb">${ico('path-es', 24)}</span><span>Let's learn!</span></div>${UI.btn('¡Vamos!', {kind: 'subject', p: 'es', icon: 'play', id: 'go', kid: 1, attrs: UI.kidOn() ? 'data-kidl="es"' : ''})}</div>
  <div class="scroll"><p class="sub" style="text-align:center">Tap each card to hear it in English, then Spanish. Then tap ¡Vamos!</p>
  <div class="lgrid esv-grid">${ESV_ALL.filter(x => x.st == st).map(x => `<button class="btn lcard esv-card" data-esv="${x.v}" aria-label="${x.v.toUpperCase()} ${x.v}, ${esc(x.w)}"><span class="esv-l" aria-hidden="true">${x.v.toUpperCase()}${x.v}</span><span class="lp">${picFor(x.art)}</span><small>${esc(x.w)}</small></button>`).join('')}</div></div>`);
  $('#back').onclick = () => pathMap(p);
  $('#go').onclick = () => { SFX.whoosh(); start(p, i); };
  $$('.esv-card').forEach(b => b.onclick = () => {
    esvSeq(esvCard(esvOf(b.dataset.esv)), b, 1);
    anim(b, 'jump'); b.classList.add('heard');
    if ($$('.esv-card').every(x => x.classList.contains('heard'))) { bump('#go'); fb('¡Muy bien! Tap ¡Vamos!'); }
  });
  if (S.voice) setTimeout(() => say('Tap each card to hear it in English and Spanish!'), 300);
}

// ---- the hooks (added by esvApply only, once; this part can be read again in tests) ----
function esvHooks() {
  if (say.esv) return;
  const s0 = ESV.say0 = say;
  // 'esv': a Spanish line of this part ("a|e|i": one after the other); the question's own prompt: the word (a) or the sound (b) first
  say = function (t, btn, lang, q, slow) {
    const Q = typeof G != 'undefined' && G && G.q;
    if (lang == 'esv') {
      const ps = String(t).split('|'), x = Q && Q.esv && t === Q.after && G.lock && G.tries >= 2 ? esvOf(Q.esv.v) : null;
      return esvSeq(x ? [x.w, ...esvCard(x)] : ps, btn, !q, slow); // the answer shown after a second miss: the word, then its card
    }
    if (Q && Q.esv && !lang && !q && t === Q.say) {
      if (Q.esv.m == 'a') { esvOne(Q.esv.w, btn, 0); if (!btn) esvOne(t, null, 1); return; } // Hear it: the word again
      esvOne(esvOf(Q.esv.v).s, btn, 0); return esvOne(t, btn, 1);
    }
    return s0.apply(this, arguments);
  };
  say.esv = 1;
  // a hear-the-word question's hint: a Hear it for the answer's sound
  const h0 = hintHTML;
  hintHTML = function (q) {
    const h = h0.apply(this, arguments);
    return q && q.esv && q.esv.m == 'a' ? h + UI.btn(ESVW.hear, {size: 'sm', icon: 'speak', cls: 'lsnd', attrs: `data-esvs="${q.esv.v}"`}) : h;
  };
  if (typeof document != 'undefined' && document.addEventListener)
    document.addEventListener('click', e => { const b = e.target && e.target.closest && e.target.closest('button[data-esvs]'); if (b && !b.disabled) esvOne(esvOf(b.dataset.esvs).s, b, 0); });
  // the stop opens with its cards (as a Spanish level 1 stop does)
  const o0 = ESV.open0 = open;
  open = function (p, i) {
    const n = NODES[p] && NODES[p][i];
    if (!n || !ESV_SK.includes(n.sk) || typeof d15Want == 'function' && d15Want(p) || typeof d46Want == 'function' && d46Want(p)) return o0.apply(this, arguments);
    if (typeof compWait == 'function' && compWait(nKeep(p, i, open))) return;
    esvLearn(p, i, ESV_SK.indexOf(n.sk));
  };
  const b0 = buildNodes;
  buildNodes = function (p) { if (p == 'es') esvFit(); return b0.apply(this, arguments); };
}
// on Hola Plaza after ¡Hola! Read: Las Vocales for a Pre-K or K child, Letras y Sonidos and Más Letras for 1st grade and up; each also
// for a child who has played it; never for others
function esvFit() {
  const P = PATHS.es, w = (P.cut && P.worlds === P.cut ? P.full : P.worlds).find(x => x.id == 'e_plaza'); // the whole path (buildNodes cuts it again)
  if (!w) return;
  const m = typeof S != 'undefined' && S && S.maps && S.maps.es || {}, g = gradeOf();
  const want = ESV_SK.filter((k, st) => ESVF && ((st ? g >= 1 : g < 1) || m[k + '1'] > 0)), now = w.nodes.filter(n => ESV_SK.includes(n[0])).map(n => n[0]);
  if (want.join() == now.join()) return;
  for (let k = w.nodes.length - 1; k >= 0; k--) if (ESV_SK.includes(w.nodes[k][0])) w.nodes.splice(k, 1);
  const j = w.nodes.findIndex(n => n[0] + n[1] == 'es_greet2');
  w.nodes.splice(j < 0 ? w.nodes.length : j + 1, 0, ...want.map(k => [k, 1, ESVW.stops[ESV_SK.indexOf(k)]]));
}
const esvPC = () => { try { const g = PCQ.find(x => x.id == 'esw'); for (const k of ESV_SK) if (!g.sk.split(' ').includes(k)) g.sk = (g.sk + ' ' + k).trim(); return 1; } catch (e) { return 0; } };
function esvApply() {
  if (!ESVOW_W1 || ESVF) return false;
  ESVF = 1;
  const g = typeof G != 'undefined' && G && G.path == 'es' && G.node >= 0 && NODES.es[G.node] ? nid(NODES.es[G.node]) : null;
  const W = PATHS.es.worlds, mw = typeof MAPW != 'undefined' && MAPW.es != null && W[MAPW.es] ? W[MAPW.es].id : null;
  // side (as tracing, 42-paths.js sideOpen): the stop never holds back the stop after it, so no saved stop locks again
  ESV_SK.forEach((k, st) => { SK[k] = {t: ESVW.stops[st], e: '', area: 'es', max: 1, side: true, noPlace: true, gen: lv => esvQ(lv, st)}; ICO_SK[k] = 'skill-abc'; });
  // the report card's Spanish words strand and the Parent corner's Spanish words dinner group (PCQ, part gate: now if it is in, else once it loads)
  const st = REP.STRANDS.find(x => x[0] == 'Spanish words');
  if (st) for (const k of ESV_SK) if (!st[1].split(' ').includes(k)) st[1] = (st[1] + ' ' + k).trim();
  if (!esvPC()) { const pl = partLoad; partLoad = s => pl(s).then(r => (s == 'gate' && esvPC(), r)); }
  esvHooks();
  buildNodes('es');
  if (mw) MAPW.es = Math.max(0, PATHS.es.worlds.findIndex(w => w.id == mw));
  if (g) G.node = NODES.es.findIndex(n => nid(n) == g);
  return true;
}
// with the words on: add the stop as soon as the part is in, and draw an open Spanish map again (as blApply, 58n-blend.js)
if (ESVOW_W1 && esvApply() && typeof MAPP != 'undefined' && MAPP == 'es' && $('#map')) pathMap('es');
/* ESVOW, ESLET: the recordings of Las Vocales, Letras y Sonidos and Más Letras (owner approved 2026-12-10), audio/esvow/: text -> [file, en|es]. BUILT by tools/esvow-audio.js: never edit by hand */
const ESV_AUDIO={dir:"audio/esvow/",ext:".ogg",lines:{
"In Spanish, A says":["b5f53ef04c40","en"],
"In Spanish, E says":["81dc0bb3fc04","en"],
"In Spanish, I says":["ebca0fa24b6a","en"],
"In Spanish, O says":["2b94d77fc3d2","en"],
"In Spanish, U says":["39305295f29c","en"],
"a":["affa84b38567","es"],
"e":["35535f9f8f43","es"],
"i":["9b7fc09b31d6","es"],
"o":["85bab5525b0c","es"],
"u":["d3ec4d38afc2","es"],
"avión":["7e2fdb1f6789","es"],
"uvas":["76a5744d1bb1","es"],
"isla":["784277253cc7","es"],
"In Spanish, M says":["660185bb4428","en"],
"In Spanish, P says":["3c00f7316da9","en"],
"In Spanish, S says":["57658395ff99","en"],
"In Spanish, L says":["a7e09b5eaf21","en"],
"In Spanish, T says":["21aa8c70f7e0","en"],
"In Spanish, N says":["e941dec278d4","en"],
"In Spanish, D says":["0cbdccd10542","en"],
"In Spanish, C says":["5e3ad4dbb243","en"],
"In Spanish, G says":["55ec1bbccb6b","en"],
"In Spanish, B says":["9b73eb658cb7","en"],
"In Spanish, R says":["fe124462d5bc","en"],
"In Spanish, F says":["e0df50fbec43","en"],
"In Spanish, J says":["50a87e5dae09","en"],
"In Spanish, enye says":["13dac1999bbf","en"],
"mmm":["cf4a1e5f8995","es"],
"pa":["2f0395cfd426","es"],
"sss":["7e7ec3c2e0ef","es"],
"lll":["d88dc9e87b6e","es"],
"ti":["d38db56ab3f5","es"],
"nnn":["8fefd4f34c31","es"],
"di":["fd44df29bcb5","es"],
"ca":["e34567d42358","es"],
"ga":["10fea3106a76","es"],
"ba":["8cc2ed30cde9","es"],
"rrr":["5b2c6dcfda99","es"],
"fff":["913b6c6fd3f8","es"],
"jjj":["8dc60abb65ef","es"],
"ño":["c7c2f230e105","es"],
"nariz":["e174a66df5a8","es"],
"diente":["ccd09288907d","es"],
"flor":["0e31b10aa8a1","es"],
"jirafa":["3f4decef6445","es"],
"Tap the letter it starts with.":["a65b3fc2e885","en","audio/teach/"],
"Look at the letter.":["933a81cd865a","en","audio/teach/"],
"Find a picture that starts with it.":["d88c45bc9c88","en","audio/teach/"]}};

var ESVOW_VER='v237'; // last line: the whole file ran (checked by dataReady() before the app starts)
