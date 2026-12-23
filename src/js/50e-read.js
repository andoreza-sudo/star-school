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
