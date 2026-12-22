/* ---------- RELB-PET (review fix 7): the child's pet in the Practice card (part hints, which every Practice round loads) ----------
   A Practice question's card (.qarea) had half of it empty, while a lesson shows the pet on its world. fit() (50-round.js) calls
   qpFit() after every fit: it puts the pet (petRigHTML, as the lessons draw it, no new words) on a small mound in the colours of the
   round's world (SCN.theme(w).g, the map's ground) in a bottom corner of the card: the left one, else the right one, else none, so it
   never covers the question, its picture, Hear it, Help or the hint (checked against what the card holds), and none when the card
   scrolls. Not in a boss round (its stage has the pet: 39u-stage.js), a lesson (.ls-play), a Brain Teaser, or for an older child who
   turned the pet off (petShown). petAn (50-round.js) calls qpRe: the pet's jump on a right answer, its wobble and "oops" face on a
   miss (anim, 12-speech.js). No idle loop (nothing moves between answers); calm mode and reduced motion stop the jump and the wobble
   as everywhere (20-base.css), the face still changes. Decoration only: aria-hidden, no taps. */
function qpOk(qa) {
  return typeof G != 'undefined' && G && !G.boss && !G.dead && typeof S != 'undefined' && S.pet && $('#qtrack') &&
    !qa.closest('.ls-play,.s-bt') && (typeof petShown != 'function' || petShown());
}
// the round's pet is drawn once and the same element moves to each new question's card (no SVG parsed again per question)
let QP = null;
function qpNew(qa) {
  if (QP && QP.g === G && !QP.el.isConnected && !(petAge() && typeof PET_AGED != 'undefined' && !QP.aged)) {
    const e = QP.el; e.className = 'qpet'; e.querySelector('.qp-pet').className = 'qp-pet rig'; qa.prepend(e); return e;
  }
  const e = qpMake(qa);
  QP = {g: G, el: e, aged: typeof PET_AGED != 'undefined'};
  return e;
}
function qpMake(qa) {
  const n = G.path && NODES[G.path] && NODES[G.path][G.node], w = n && PATHS[G.path].worlds[n.wi];
  const T = w && typeof SCN != 'undefined' && SCN.theme(w), g = T && T.g ? T.g : null;
  const gr = g ? ` style="--qp-g:var(--sc-${g[0]});--qp-g2:var(--sc-${g[1]})"` : '';
  qa.insertAdjacentHTML('afterbegin', `<div class="qpet" aria-hidden="true"><i class="qp-gr"${gr}></i>` +
    `<span class="qp-pet rig">${petRigHTML(Math.max(S.stars, GROW[1]), 'idle')}</span></div>`);
  if (petAge() && typeof PET_AGED == 'undefined' && typeof partLoad == 'function') {
    partLoad('petage').then(ok => { const p = ok && qa.isConnected && qa.querySelector('.qp-pet'); if (p) p.innerHTML = petRigHTML(Math.max(S.stars, GROW[1]), 'idle'); });
  }
  return qa.querySelector(':scope>.qpet');
}
// what the card shows: each child's box (the prompt's by its contents: it spans the card), empty ones left out
function qpBoxes(qa, e) {
  const out = [];
  for (const c of qa.children) {
    if (c === e) continue;
    let r = c.getBoundingClientRect();
    if (c.id == 'prompt') { const g = document.createRange(); g.selectNodeContents(c); r = g.getBoundingClientRect(); }
    if (r.width * r.height > 0) out.push(r);
  }
  return out;
}
/* R6-A5 (owner decision 2026-12-19, round-5 fix 10): a hint card is never cut off and never pushes the question out of the card (a phone,
   393x851 and 380x780; a tablet, 1024x600: the ten-frame hint hid "9 + 7"). PT2-B10 let a long hint scroll inside its card, where the
   rest of it could not be seen: now the hint shrinks as a whole (its words and its picture, CSS zoom, to 65%), then the model the child
   builds on (to 60%), then the question (to half its size without the hint), then the hint again (to 50%), until the card holds the
   question and all of the hint; then the hint grows back into any room left. The card shows from its top. Only a hint too big even then still scrolls inside itself. */
function hintFit() {
  const qa = $('.qs .qarea'), h = qa && qa.querySelector('.qhint>#hint'), pr = $('#prompt'), vs = [...document.querySelectorAll('.qs .inp .mmv .viz')];
  if (!h) return;
  h.style.zoom = ''; h.parentNode.style.minHeight = ''; vs.forEach(v => v.style.maxHeight = ''); if (qa) { qa.classList.remove('vg-pin'); vgOff(qa); }
  if (!h.firstChild || !pr) return;
  const over = () => qa.scrollHeight > qa.clientHeight + 1 || h.scrollHeight > h.clientHeight + 1, z = k => { h.style.zoom = k / 20; },
    K = k => pr.style.setProperty('--k', k.toFixed(2));
  // fit() shrank the question for the open hint (to 40%): the question takes the size it has without the hint, the hint gives way first
  // R8-A C15/C30 (owner 2026-12-22): a graph's labels (.vgn) are never shrunk under 14 px (vgnOk, 50-round.js): the card scrolls
  let k0 = 1, k = 20;
  const hb = h.parentNode, ov = () => qa.scrollHeight > qa.clientHeight + 1 || pr.scrollWidth > pr.clientWidth + 1, g = !!pr.querySelector('.viz .vgn');
  hb.style.display = 'none';
  for (K(k0); k0 > 0.42 && ov() && vgnOk(pr);) K(k0 -= 0.05);
  if (!vgnOk(pr)) K(k0 += 0.05);
  hb.style.display = '';
  hb.style.minHeight = '0px'; // the card's room for the hint (PT2-B10: 96 px at least) is what the hint needs now
  while (k > 13 && over()) z(--k);
  const v0 = vs.map(v => v.getBoundingClientRect().height);
  for (let f = 0.9; f > 0.55 && v0.length && over(); f -= 0.05) vs.forEach((v, i) => { v.style.maxHeight = Math.round(v0[i] * f) + 'px'; });
  for (let f = 0.95; f > 0.45 && over(); f -= 0.05) { K(k0 * f); if (!vgnOk(pr)) { K(k0 * (f + .05)); break; } }
  while (k > 10 && over()) z(--k);
  if (over()) { hb.style.minHeight = ''; if (g) vgPin(qa, pr, h, z); return; }
  while (k < 20 && !over()) z(++k); // the room the question gave up: the hint takes back what it can
  if (over()) z(--k);
  qa.scrollTop = 0;
}
/* R8-A C15 follow-up (owner decision 2026-12-22): a graph card (labels .vgn) that still does not hold the graph and the hint together:
   the graph is pinned at the top of the card (vg-pin, 39v-qpet.css: the question's words scroll under it) and the card is scrolled to
   the hint, at its full size, or smaller (down to 65%) until the whole graph, the answer boxes and the whole hint show together. Where even that does
   not fit (a tall grid on a short phone), the hint keeps 65% and the card scrolls (smoke R8-A reports it) */
function vgPin(qa, pr, h, z) {
  const sv = pr.querySelector('svg.viz');
  if (!sv) return;
  qa.classList.add('vg-pin');
  qa.style.setProperty('--vgp', getComputedStyle(qa).paddingTop); // the card's top padding: the graph covers it too
  // and the answer boxes under the graph; first also Hear it and Next step (.tools), else without them (the card scrolls to them)
  const ok = t => { qa.scrollTop = qa.scrollHeight; const a = qa.getBoundingClientRect(), s = sv.getBoundingClientRect(), r = h.parentNode.getBoundingClientRect();
    return s.top >= a.top - 1 && r.top >= s.bottom - 1 && r.bottom <= a.bottom + 1 && h.scrollHeight <= h.clientHeight + 1
      && [...pr.querySelectorAll('.slot')].concat(t ? [...qa.querySelectorAll(':scope>.tools')] : []).every(e => e.getBoundingClientRect().top >= s.bottom - 1); };
  for (const t of [1, 0]) { let k = 20; for (z(k); k > 13 && !ok(t);) z(--k); if (ok(t)) break; }
  qa.scrollTop = qa.scrollHeight;
}
/* R8-A C15, no hint open: a graph kept at 14 px labels pushed the answer box and Hear it off a phone's card (393x727, "How far is it
   from A to B?"). When the card overflows: Hear it and Help become 48 px icon buttons in the free room at the right of the graph (a
   grid) or of the answer boxes (a line plot), the words go to 18 px (30-learn.css .sub's size on a short screen) and the rest of the
   prompt shrinks on while the graph keeps its size. The buttons keep their names (the text stays in the page). */
function vgOff(qa) {
  const was = qa.classList.contains('vg-side');
  qa.classList.remove('vg-side', 'vg-low', 'vg-flow');
  const v = qa.querySelector('#prompt svg.viz');
  if (v) { v.style.width = ''; v.style.removeProperty('--k'); }
  for (const e of qa.querySelectorAll(':scope>.tools')) e.style.top = '';
  if (was) fit0(); // it measured the card with the graph's size held
}
function vgSide(qa) {
  const pr = $('#prompt'), v = pr && pr.querySelector('svg.viz'), t = qa.querySelector(':scope>.tools'), h = $('#hint'),
    over = () => qa.scrollHeight > qa.clientHeight + 1;
  if (!v || !v.querySelector('.vgn') || !t || h && h.firstChild || !over()) return;
  const eq = pr.querySelector('.eq'), K = k => pr.style.setProperty('--k', k.toFixed(2)), R = e => e.getBoundingClientRect();
  let k = 1;
  qa.classList.add('vg-side');
  for (K(k); k > 0.42 && over() && vgnOk(pr);) K(k -= 0.05);
  if (!vgnOk(pr)) K(k += 0.05);
  v.style.width = R(v).width + 'px'; // the graph stays here; the words and the answer boxes may shrink on
  v.style.setProperty('--k', .5); // and its labels take their largest size (.vgn, 32-viz.css)
  // beside the graph, else beside the answer boxes (never over them), else under them as before
  const at = e => { t.style.top = Math.max(0, R(e).top - R(qa).top + qa.scrollTop + (e === v ? (R(e).height - R(t).height) / 2 : Math.max(0, (R(e).height - R(t).height) / 2))) + 'px'; };
  let low = R(v).right > R(t).left - 4 || R(v).height < R(t).height; // a low line plot: the column would lie on the words
  if (low) { qa.classList.add('vg-low'); if (!eq) { qa.classList.add('vg-flow'); low = false; } }
  const hit = () => { const g = document.createRange(); g.selectNodeContents(eq); return R(g).right > R(t).left - 8; };
  while (k > 0.42 && (over() || low && hit())) K(k -= 0.05);
  // a very small phone (360x640): the answer boxes must show, so the graph gives way last, no smaller than the prompt's smallest size
  for (let w = R(v).width, m = v.viewBox.baseVal.width * 0.42; w > m && over();) v.style.width = (w -= 6) + 'px';
  if (low && hit()) qa.classList.add('vg-flow');
  else if (!qa.classList.contains('vg-flow')) at(low ? eq : v);
}
function qpFit() {
  const qa = $('.qs .qarea');
  hintFit();
  if (!qa) return;
  vgSide(qa);
  let e = qa.querySelector(':scope>.qpet');
  if (!qpOk(qa)) { if (e) e.remove(); return; }
  if (!e) e = qpNew(qa);
  e.classList.remove('qp-r', 'qp-off');
  if (qa.scrollHeight > qa.clientHeight + 1) return e.classList.add('qp-off');
  const bs = qpBoxes(qa, e), m = 12;
  const free = () => { const p = e.getBoundingClientRect(); return !bs.some(r => r.left < p.right + m && r.right > p.left - m && r.top < p.bottom + m && r.bottom > p.top - m); };
  if (free()) return;
  e.classList.add('qp-r');
  if (!free()) e.classList.add('qp-off');
}
function qpRe(c) { const a = $('.qpet:not(.qp-off) .qp-pet'); if (a) anim(a, c); }
if (typeof G != 'undefined' && G) try { qpFit(); } catch (e) { /* no screen yet */ }
