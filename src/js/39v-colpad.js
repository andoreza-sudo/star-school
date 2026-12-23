/* ---------- R9-A-6 (owner decision 2026-12-23, v236 review fix 6): one box per column in stacked + and − questions (part hints) ----------
   Help says "ones first", but the one answer slot wrote what was typed from left to right, so 0 then 9 gave "09" for 90. In a stacked
   whole-number + or − question (.veq with the answer slot under the line, 22-qhelpers.js and ST.vert) the slot now holds one box under
   each column. The ones box is active first; a digit fills the active box and moves on to the box at its left; a tap picks any box; the
   delete key clears the box filled last. There are as many boxes as the longest number has digits, and one more for +, whatever the answer
   is, so they give nothing away (a leading box may stay empty; a leading 0 is right too).
   Typed from left to right by habit, the answer stands exactly backwards: Check then says so and leaves the question open (no miss).
   Not here: facts within 20 (8 + 5, 13 − 5: typed as one number), a missing number inside the sum, × and ÷, decimals (their point needs
   the one slot), Speed Race (it submits by itself). KIND.num (49-kinds.js) is wrapped; until this part is in, the old slot is used, and
   a question on the screen with nothing typed yet changes over. st.cp: {q, v: a digit or '' per box, at: the active box, o: boxes in the
   order they were filled}. */
// how many boxes question q gets (0: it keeps the one slot)
function cpCols(q) {
  if (!q || q.kind != 'num' || q.sep || q.pad && q.pad != 'int') return 0;
  const m = /<div class="veq">([\s\S]*?)<div class="bar"><\/div><div><span class="slot" id="slot"><\/span><\/div>/.exec(q.html || '');
  const op = m && /class="op">([+−])</.exec(m[1]), ns = op ? m[1].replace(/<span class="op[^>]*>.<\/span>/g, '').replace(/<[^>]*>/g, ' ').replace(/,/g, '').trim().split(/\s+/) : [];
  if (ns.length < 2 || !ns.every(n => /^\d+$/.test(n)) || !/^\d+$/.test(q.ans)) return 0;
  if (Math.max(...ns) < 20 && ns.filter(n => +n > 9).length < 2) return 0;
  const n = Math.max(...ns.map(x => x.length)) + (op[1] == '+' ? 1 : 0);
  return q.ans.length > n ? 0 : n;
}
// what Check gets from the boxes: {v} the number, {gap: i} an empty box between digits, {back: 1} the right digits backwards, or null
function cpRead(q, v) {
  const raw = v.join(''), L = v.findIndex(x => x), gap = v.lastIndexOf('');
  if (!raw) return null;
  if (gap > L) return {gap};
  if (raw !== q.ans && [...raw].reverse().join('') === q.ans) return {back: 1};
  return {v: raw.replace(/^0+(?=\d)/, '')};
}
const CP_NAME = i => (typeof ST != 'undefined' && ST.NAME[i]) || '';
function cpDraw(st) {
  const c = st.cp, bs = $$('.cp-b');
  st.typed = c.v.join('');
  bs.forEach((b, i) => {
    b.textContent = c.v[i];
    b.classList.toggle('on', i == c.at);
    b.setAttribute('aria-label', CP_NAME(c.v.length - 1 - i) + (c.v[i] ? ' ' + c.v[i] : ''));
  });
  return bs[c.at];
}
function cpBind(q, st, submit, n) {
  const s = $('#slot'), V = s.closest('.veq');
  st.cp = {q, v: Array(n).fill(''), at: n - 1, o: []};
  V.classList.add('cp');
  V.style.setProperty('--n', n);
  for (const row of V.querySelectorAll(':scope>div:not(.bar)')) for (const t of [...row.childNodes]) if (t.nodeType == 3) {
    const e = document.createElement('span');
    e.className = 'cp-n';
    e.innerHTML = [...t.textContent.trim()].map(x => (x == ',' ? '<b>,</b>' : `<i>${x}</i>`)).join('');
    t.replaceWith(e);
  }
  s.classList.add('cp-s');
  s.innerHTML = '<button class="cp-b"></button>'.repeat(n);
  const c = st.cp, shake = i => { const b = $$('.cp-b')[i]; if (b && typeof k2Shake == 'function') k2Shake(b); };
  $$('.cp-b').forEach((b, i) => { b.onclick = () => { if (!st.lock) { c.at = i; SFX.pop(1); cpDraw(st); } }; });
  $$('.k').forEach(b => { b.onclick = () => {
    if (st.lock) return;
    const k = b.dataset.k;
    if (k == 'go') {
      const r = cpRead(q, c.v);
      if (!r) return;
      if (r.v != null) return submit(r.v, null);
      SFX.pop(1);
      c.at = r.back ? n - 1 : r.gap;
      if (r.back) fb('Check your tens and ones.', 'again', 2600);
      cpDraw(st);
      return shake(c.at);
    }
    if (k == 'del') {
      const i = c.o.pop();
      if (i != null) { c.v[i] = ''; c.at = i; }
      SFX.del();
    } else if (/^\d$/.test(k)) {
      if (c.at < 0) return shake(0); // every box is full
      c.o = c.o.filter(x => x != c.at).concat(c.at);
      c.v[c.at--] = k;
      SFX.key(+k);
    } else return;
    const a = cpDraw(st);
    if (a) bump(a);
  }; });
  cpDraw(st);
}
if (typeof KIND != 'undefined' && !KIND.num.cp) {
  const N = KIND.num, bind0 = N.bind, retry0 = N.retry, reveal0 = N.reveal;
  N.cp = 1;
  N.bind = (q, st, submit, o = {}) => {
    const n = o.auto ? 0 : cpCols(q), s = n && $('#slot');
    st.cp = null;
    return s && s.closest && s.closest('.veq') ? cpBind(q, st, submit, n) : bind0(q, st, submit, o);
  };
  N.retry = (q, st, ready) => {
    if (!st.cp || st.cp.q !== q) return retry0(q, st, ready);
    st.cp.v.fill('');
    st.cp.o = [];
    st.cp.at = st.cp.v.length - 1;
    cpDraw(st);
  };
  N.reveal = q => {
    const s = $('#slot'), bs = s && s.classList && s.classList.contains('cp-s') ? $$('.cp-b') : [];
    if (!bs.length) return reveal0(q);
    s.classList.add('rev');
    bs.forEach((b, i) => { b.textContent = q.ans.padStart(bs.length)[i].trim(); b.classList.remove('on'); });
  };
  if (typeof G != 'undefined' && G && G.q && !G.lock && !G.typed && !G.tries && !G.dead && cpCols(G.q)) try {
    if ($('#prompt') && $('#slot')) { N.bind(G.q, G, check); fit(); }
  } catch (e) { /* no question on the screen */ }
}
