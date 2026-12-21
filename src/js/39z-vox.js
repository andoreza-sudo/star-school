/* ---------- PLAY-1 (owner decision 2026-12-15: play-test round 1): what the voice says, part hints ----------
   Loaded with every round (hintsWarm, 50-round.js) and lesson (LS.start). No new words: only text already on screen, said again.
   spkN (12-speech.js) is the text the tablet's voice is given: a decimal as its digits, as dsSayDec does ("4.25": "4 point 2 5"), a
   fraction as the app's fraction words (fcSay: "2/4": "2 fourths"; past twelfths "7 over 15"), no "…" read out, and a sentence that
   says again what the line already said is left out (vxDup: a sentence said twice, or a question asked again in other words).
   vxSay: the hint or the try-again toast now on screen, said in the tablet's voice after what is being said (the mistake's own line, the
   pet's help line), once per question: Practice in Pre-K to 3rd grade (as the questions are read: gradeCfg 'all', or "Read
   questions out loud" on; 4th to 6th grade tap Hear it), every lesson that speaks (LS.voice). A hint that says itself (its h.w, a step
   hint, a Spanish word) is not said twice; a lesson hint with counting words (h.w) says them, as Practice does.
   A tap on the answer area while the question is read stops the reading (a cheer plays on; the question queued behind it goes). */
const VX = {said: new WeakMap(), t: 0, tg: 0, STOP: /^(what|does|do|is|equal|equals|the)$/, SKIP: /^(Try again!|Let's try this one again!)$/};
// the words of a sentence that make it the same question again, in any order ("341,518" is "341518")
const vxKey = s => String(s).toLowerCase().replace(/(\d),(?=\d{3})/g, '$1').match(/[\p{L}\p{N}]+/gu) || [];
function vxDup(t) {
  const ps = enSplit(String(t)), seen = new Set(), o = [];
  for (const p of ps) {
    const w = vxKey(p).filter(x => !VX.STOP.test(x)), k = w.sort().join(' ');
    if (w.length >= 2 && seen.has(k)) continue;
    seen.add(k);
    o.push(p);
  }
  return o.length == ps.length ? t : o.join(' ');
}
spkN = t => vxDup(String(t).replace(/(^|[^$\d.])(\d+)\.(\d+)/g, (m, p, a, b) => p + a + ' point ' + b.split('').join(' '))
  .replace(/(^|[^\d/])(\d+)\/(\d+)(?![\d/])/g, (m, p, n, d) => p + (+d > 1 && +d < 13 && typeof fcSay == 'function' ? fcSay(+n, +d) : n + ' over ' + d))
  .replace(/…|\.\.\./g, ' ').replace(/\s+/g, ' ').trim());
// the screen's question now: {q, key (said once per key), ls (a lesson)} or null
function vxCtx() {
  if (typeof LS != 'undefined' && LS.st && LS.u && !LS.u.lock && $('#lsplay')) { const it = LS.cur(LS.st); return it && it.q && LS.voice() ? {q: it.q, key: it, ls: 1} : null; }
  if (typeof G == 'undefined' || !G || !G.q || G.lock || G.dead || !$('.play.qs:not(.ls-play)')) return null;
  return gradeOf() <= 3 && (S.voice || gradeCfg().auto == 'all') ? {q: G.q, key: G.q} : null;
}
// the hint's own words as shown: not its pictures, buttons, the mistake's line (said by itself, 39m-mist.js) or emoji
function vxText(el) {
  const c = el.cloneNode(true);
  c.querySelectorAll('.hm,.emh,button,svg,[aria-hidden="true"],.a11y-h').forEach(e => e.remove());
  c.querySelectorAll('div,p,li,br').forEach(e => e.after(' '));
  const t = c.textContent.replace(/\p{Extended_Pictographic}|️/gu, '').replace(/\s+/g, ' ').trim();
  return /\p{L}{2}/u.test(t) ? t : '';
}
function vxSay() {
  const x = vxCtx(), tg = VX.tg;
  VX.tg = 0;
  if (!x) return;
  const q = x.q, h = q.hint, el = $('#hint'), said = VX.said.get(x.key) || new Set(), out = [];
  VX.said.set(x.key, said);
  const add = (t, lang, slow) => { t = t && String(t).trim(); if (t && !said.has(t) && !spkHas(t)) { said.add(t); out.push([t, lang, slow]); } };
  const tt = $('#toast');
  // R2-A (play-test round 2: two hints read back to back after one wrong answer): Practice says one hint for a miss: the mistake's own
  // line (it says itself, vxHm; else its words here), else a hint that says itself (h.w, a step, a word), else the try-again toast's
  // words, else the hint's words. A lesson says them all, as before
  if (!x.ls && el && el.firstChild) {
    const hm = el.querySelector('.hm'), self = h && (h.w || /^(say|next|steps|trace)$/.test(h.k));
    if (hm) { if (!vxHm(q)) add(vxText(hm)); }
    else if (!self) { const t = tg && tt && tt.classList.contains('on') && tt.classList.contains('try') ? tt.textContent.trim() : ''; if (t && !VX.SKIP.test(t)) add(t); else if (h) add(vxText(el)); }
    for (const [t, lang, slow] of out) say(t, null, lang, 1, slow);
    return;
  }
  if (tg && tt && tt.classList.contains('on') && tt.classList.contains('try')) { const t = tt.textContent.trim(); if (!VX.SKIP.test(t)) add(t); }
  if (el && el.firstChild && h) {
    if (x.ls && h.w) add(h.w, h.k == 'say' ? h.lang : null, h.slow); // a lesson: the counting words or the word, as Practice says them
    else if (x.ls || !(h.w || /^(say|next|steps|trace)$/.test(h.k))) add(vxText(el));
  }
  for (const [t, lang, slow] of out) say(t, null, lang, 1, slow);
}
// R2-A: Practice, a miss whose mistake line (39m-mist.js) is said by itself (G.hm; for Pre-K to 1st, or "Read questions out loud" on)
const vxHm = q => typeof G != 'undefined' && !!G && G.q === q && !!G.hm && G.tries == 1 && !(typeof LS != 'undefined' && LS.st && $('#lsplay'))
  && (gradeOf() <= 1 || !!S.voice);
// ... so the hint drawn under it does not say its own words too (h.w, its step's words: hintHTML0, 39-hints.js): that one line, asked
// within VX.DROP ms of the hint being drawn, is not said (once)
VX.DROP = 1000;
if (typeof hintHTML0 == 'function' && !hintHTML0.vx) {
  const h0 = hintHTML0;
  hintHTML0 = function (q) {
    const r = h0.apply(this, arguments), h = q && q.hint;
    if (h && vxHm(q)) { const t = h.k == 'steps' ? (h.steps[Math.min(HSTEP.get(q) || 0, h.steps.length - 1)] || {}).say : h.k == 'next' ? q.word : h.w; if (t) VX.drop = {t: String(t), at: Date.now(), q: h.k == 'say' && /^Listen/.test(h.s) && q}; }
    return r;
  };
  hintHTML0.vx = 1;
}
if (typeof say == 'function' && !say.vx) {
  const s0 = say;
  say = function (t) {
    const d = VX.drop, a = [...arguments];
    if (d && String(t) === d.t) {
      VX.drop = null;
      // R7-B fix 8 (owner decision 2026-12-21, round-6 fix 8): a hint that asks to listen ("Listen! Now find it.") is its word: said after
      // the mistake's line (queued at 250 ms), not left out
      if (Date.now() - d.at < VX.DROP) { if (d.q) { a[3] = 1; setTimeout(() => { if (G && G.q === d.q && !G.lock) s0.apply(this, a); }, 200); } return; }
    }
    return s0.apply(this, a);
  };
  say.vx = 1;
}
// a hint or a toast drawn on a question screen: said once the lines it comes with have started (the mistake's line at 250 ms)
function vxObs(ms) {
  const h = document.getElementById('hint');
  for (const m of ms) {
    const t = m.target, k = t.id == 'toast' ? 2 : h && (t === h || h.contains(t)) ? 1 : 0;
    if (!k) continue;
    if (k == 2) VX.tg = 1;
    clearTimeout(VX.t);
    VX.t = setTimeout(vxSay, 350);
  }
}
if (typeof document != 'undefined' && document.addEventListener && !VX.on) {
  VX.on = 1;
  if (typeof MutationObserver != 'undefined' && document.body) new MutationObserver(vxObs).observe(document.body, {childList: true, subtree: true});
  // Practice: a tap on the answer area stops the question being read (the child is answering)
  document.addEventListener('pointerdown', e => {
    const t = e.target;
    if (!t.closest || !t.closest('.play.qs:not(.ls-play) .inp') || typeof G == 'undefined' || !G || G.lock) return;
    if (cheerBusy()) ESA.q = []; else if (speakBusy()) hush();
  }, true);
}
