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
   builds on (to 60%), then the question (R9-C: to 80% of its size without the hint), until the card holds the question and all of the
   hint; then the hint grows back into any room left. The card shows from its top. Only a hint too big even then still scrolls inside itself. */
function hintFit() {
  const qa = $('.qs .qarea'), h = qa && qa.querySelector('.qhint>#hint'), pr = $('#prompt'), vs = [...document.querySelectorAll('.qs .inp .mmv .viz')];
  if (!h) return;
  h.style.zoom = ''; h.parentNode.style.minHeight = ''; vs.forEach(v => v.style.maxHeight = ''); if (qa) { qa.classList.remove('vg-pin'); vgOff(qa); hrOff(qa); }
  if (pr) lsRoom(qa, pr);
  if (!h.firstChild && pr) hrPlain(qa, pr);
  const qs = qa && qa.closest('.qs');
  if (!h.firstChild && pr) qs.k1 = parseFloat(pr.style.getPropertyValue('--k')) || 1; // its size without the hint
  if (!h.firstChild || !pr) return;
  const over = () => qa.scrollHeight > qa.clientHeight + 1 || h.scrollHeight > h.clientHeight + 1, z = k => { h.style.zoom = k / 20; },
    K = k => pr.style.setProperty('--k', k.toFixed(2));
  // fit() shrank the question for the open hint (to 40%): the question takes the size it has without the hint, the hint gives way first
  // R8-A C15/C30 (owner 2026-12-22): a graph's labels (.vgn) are never shrunk under 14 px (vgnOk, 50-round.js): the card scrolls
  // R9-C (owner decision 2026-12-23, v236 review fix 12): nor the question under hrMin (16 px words, 12 px picture labels, 80% of the
  // size it has without the hint); the card makes room instead (hrRoom), then scrolls. The hint's words stay 14 px or more
  let k0 = 1, k = 20;
  const hb = h.parentNode, ov = () => qa.scrollHeight > qa.clientHeight + 1 || pr.scrollWidth > pr.clientWidth + 1, g = !!pr.querySelector('.viz text'); // R9-C: any labelled picture is pinned as a graph is
  const wide = () => pr.scrollWidth > pr.clientWidth + 1, m0 = hrMin(pr), hf = parseFloat(getComputedStyle(h).fontSize) || 18, zm = p => Math.min(20, Math.max(13, Math.ceil(20 * p / hf)));
  hb.style.display = 'none';
  for (K(k0); k0 > 0.42 && ov() && vgnOk(pr);) K(k0 -= 0.05);
  if (!vgnOk(pr)) K(k0 += 0.05);
  hb.style.display = '';
  hb.style.minHeight = '0px'; // the card's room for the hint (PT2-B10: 96 px at least) is what the hint needs now
  while (k0 < m0 && !wide()) K(k0 += 0.05);
  if (innerWidth <= 480 && !g) while (k0 < (qs.k1 || 0) * .82 && !wide()) K(k0 += .05);
  const kn = Math.min(k0, Math.max(m0, k0 * 0.82));
  while (k > zm(16) && over()) z(--k);
  hrRoom(qa, over);
  const v0 = vs.map(v => v.getBoundingClientRect().height);
  for (let f = 0.9; f > 0.55 && v0.length && over(); f -= 0.05) vs.forEach((v, i) => { v.style.maxHeight = Math.round(v0[i] * f) + 'px'; });
  for (let f = k0 - 0.05; f >= kn - 0.001 && over(); f -= 0.05) { K(f); if (!vgnOk(pr)) { K(f + .05); break; } }
  while (k > zm(14) && over()) z(--k);
  // a lesson or a wide screen, where nothing scrolled before: the question may give more, never under hrMin, if that holds the whole hint
  if (over() && !g && (innerWidth > 480 || qa.closest('.ls-play'))) { let f = kn; while (f - .05 >= m0 && over()) K(f -= .05); if (over()) K(kn); }
  if (over()) { hb.style.minHeight = ''; if (g) vgPin(qa, pr, h, z); return; }
  while (k < 20 && !over()) z(++k); // the room the question gave up: the hint takes back what it can
  if (over()) z(--k);
  qa.scrollTop = 0;
}
/* R9-C (v236 review fix 12): the smallest --k of a prompt: its words 16 px, its pictures' labels 8.6 px, which hrLab
   draws at 12 px (or their size at --k 1 when that
   is less). What does not shrink with --k sets no limit. */
function hrMin(pr) {
  pr.querySelectorAll('.viz text').forEach(e => { e.style.fontSize = ''; });
  const was = pr.style.getPropertyValue('--k'), T = [], w = document.createTreeWalker(pr, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const e = n.parentElement;
    if (n.data.trim() && !e.closest('title,desc,.lw-sym') && !T.includes(e) && e.getClientRects().length) T.push(e);
  }
  const px = k => { pr.style.setProperty('--k', k);
    return T.map(e => { const s = e.ownerSVGElement, m = s && e.getScreenCTM(); return parseFloat(getComputedStyle(e).fontSize) * (m ? Math.hypot(m.a, m.b) : 1); }); };
  const a = px(1), b = px(.5);
  pr.style.setProperty('--k', was);
  return Math.min(1, Math.max(.4, ...T.map((e, i) => { const f = e.ownerSVGElement ? (e.matches('.vgn') ? 12 : 8.6) : 16; return b[i] >= f - .1 || b[i] > a[i] * .95 ? 0 : f / (2 * b[i]); })));
}
// R9-C: a picture's labels that came out under 12 px on a phone are drawn up to 1.5 times bigger on the same picture; one that would
// then touch another label takes back as much as it needs
function hrLab(pr) {
  if (!pr || innerWidth > 480) return;
  const R = e => e.getBoundingClientRect(), big = [];
  for (const e of pr.querySelectorAll('.viz text:not(.vgn)')) {
    e.style.fontSize = '';
    const m = e.getScreenCTM(), f = parseFloat(getComputedStyle(e).fontSize), p = m ? f * Math.hypot(m.a, m.b) : 12;
    if (p > 1 && p < 12) big.push([e, f, Math.min(1.5, 12.1 / p)]);
  }
  for (const [e, f, x] of big) { e.style.fontSize = f * x + 'px'; e.ownerSVGElement.style.overflow = 'visible'; }
  for (const [e, f, x] of big) {
    const ts = [...e.ownerSVGElement.querySelectorAll('text')].filter(t => t !== e), hit = () => { const a = R(e); return ts.some(t => { const b = R(t); return a.left < b.right + 1 && b.left < a.right + 1 && a.top < b.bottom - 3 && b.top < a.bottom - 3; }); };
    for (let k = x - .1; k >= 1 && hit(); k -= .1) e.style.fontSize = f * k + 'px';
  }
}
/* R9-C: room for the hint on a phone, a step at a time while the card does not hold the question and the hint: a tighter card and 48 px
   number keys; the track of the round's questions (it has its own row there) goes while the hint is open; Hear it and Help go up beside
   the house as 48 px icons (their names stay). A graph card keeps them (vgPin), a Pre-K or K card keeps its big ones, 64 px. */
function hrRoom(qa, over, cs = ['hr1', 'hr2', 'hr3']) {
  const q = qa.closest('.qs'), t = $('.qtop'), l = qa.querySelector(':scope>.tools');
  if (q.matches('.ls-play')) { for (const c of ['lr1', 'lr3', 'lr4']) if (over()) q.classList.add(c); return; } // a lesson: the pet makes room, its line stays
  if (innerWidth > 480 || !t) return;
  const pk = q.matches('.pkm,.kkm') || !!q.querySelector('.pkspk'), g = $('#prompt .viz .vgn'), f = document.activeElement;
  for (const c of cs) {
    if (!over()) break;
    if (c == 'hr3' && (g || !l)) continue;
    (c == 'hr2' ? t : q).classList.add(c);
    if (c == 'hr3' && !pk) { $('#quit').after(l); if (f && l.contains(f)) f.focus({preventScroll: true}); }
  }
}
// no hint open: a phone's card that fit() shrank under hrMin (a box's sides at 6 px) makes the same room, and scrolls if it must
function hrPlain(qa, pr) {
  const over = () => qa.scrollHeight > qa.clientHeight + 1 || pr.scrollWidth > pr.clientWidth + 1, K = k => pr.style.setProperty('--k', k);
  let k = parseFloat(pr.style.getPropertyValue('--k')) || 1;
  if (innerWidth > 480 || k > .99 || qa.closest('.ls-play') || pr.querySelector('.viz .vgn')) return;
  const m = hrMin(pr);
  if (k > m - .01) return;
  K(m); // sideways it still has to fit
  if (pr.scrollWidth > pr.clientWidth + 1) return K(k);
  hrRoom(qa, over, ['hr1', 'hr3', 'hr2']);
  for (k = m; k < 1 && !over();) K(k += .05);
  if (over()) K(Math.max(m, k - .05));
}
function hrOff(qa) {
  const q = qa.closest('.qs'), t = $('.qtop'), l = t && t.querySelector(':scope>.tools'), f = document.activeElement;
  if (!q.matches('.hr1')) return;
  q.classList.remove('hr1', 'hr3');
  if (t) t.classList.remove('hr2');
  if (l) { $('#prompt').after(l); if (f && l.contains(f)) f.focus({preventScroll: true}); }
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
/* R9-C (owner decision 2026-12-23, v236 review fixes 11 and 13): a lesson screen, a build, and a phone's Pre-K or K card shows all of it: the question,
   the pet's whole line (its bubble has no line limit now), Hear it, the model with its buttons and Check. When it does not fit, a step at a
   time (classes on .qs, 39v-qpet.css; they stay until the next screen, so nothing jumps back): lr1 a tighter screen, a smaller pet;
   lr2 a phone's model with its buttons and Check in one row, then the model smaller (--fw, --mh); the question down to 80%; lr3 the
   line at 15 px; lr4 the pet itself makes way for its words; the question down to hrMin;
   then the card scrolls, and lr5 keeps the pet's line at its foot */
function lsRoom(qa, pr) {
  const p = qa.closest('.qs'), ls = p.matches('.ls-play'), mm = p.querySelector('.inp .mmw'), fr = !!mm && mm.matches('.mm-frame,.mm-frame2');
  if (!ls && (innerWidth > 480 && !fr || !mm && !p.matches('.pkm,.kkm') || $('#hint') && $('#hint').firstChild && !mm)) return p.classList.remove('lr1');
  const inp = p.querySelector('.inp'), K = k => pr.style.setProperty('--k', k), R = e => e.getBoundingClientRect(),
    over = () => qa.scrollHeight > qa.clientHeight + 1 || pr.scrollWidth > pr.clientWidth + 1 || !!inp && R(inp).bottom > innerHeight + 1;
  if (p.lrw !== innerWidth + 'x' + innerHeight) { p.lrw = innerWidth + 'x' + innerHeight; p.classList.remove('lr1', 'lr2', 'lr3', 'lr4', 'lr5', 'lr6', 'lrm'); }
  let k = 1;
  K(1);
  if (!over()) return;
  p.classList.add('lr1');
  if (mm && innerWidth <= 480 && over()) {
    const v = mm.querySelector('.mmv .viz'), set = (n, x) => p.style.setProperty(n, x + 'px');
    if (fr) {
      p.classList.add('lr2');
      const w0 = v ? R(v).width / (R(mm).width / mm.offsetWidth || 1) : 0, m = mm.querySelector('.mm-notap') ? 170 : 250;
      if (!p.lrf && w0) set('--fw', p.lrf = w0);
      while (p.lrf > m && over()) set('--fw', p.lrf -= 8);
    } else if (v) {
      p.classList.remove('lrm'); // measured again at every change: the picture grows with what is put in
      let h = R(v).height;
      const lo = Math.max(48, h * .55);
      set('--mh', h);
      p.classList.add('lrm');
      while (h - 6 >= lo && over()) set('--mh', h -= 6);
    }
  }
  const m = hrMin(pr), dn = lo => { while (k - .05 >= lo && over()) K(k -= .05); };
  dn(Math.max(m, .8));
  if (ls) for (const c of ['lr3', 'lr4']) if (over()) p.classList.add(c);
  dn(m);
  if (ls && mm && innerWidth <= 480 && over() && mm.querySelector('.ls-trs,.mms:nth-child(5)')) { p.classList.add('lr6'); while (k < 1 && !over()) K(k += .05); if (over() && k > m) K(k - .05); } // many rows of buttons: in two columns
  if (!ls && mm && over()) hrRoom(qa, over, ['hr1', 'hr3', 'hr2']);
}
// the pet's next line is in its bubble (LS.talk, 52-lesson.js): the screen is fitted again
function lsFit() { if ($('#lsplay .qarea') && document.createTreeWalker) fit(); }
function qpFit() {
  const qa = $('.qs .qarea');
  hintFit();
  if (!qa) return;
  vgSide(qa);
  hrLab($('#prompt'));
  if (qa.closest('.ls-play')) qa.closest('.qs').classList.toggle('lr5', qa.scrollHeight > qa.clientHeight + 1);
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
