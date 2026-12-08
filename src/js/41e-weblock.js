/* ---------- WEBLOCK (owner decision 2026-12-08, "Lock it like Play"): the web version's free sample, its grown-ups' screens (part gate) ----------
   On the production web (app.whistlestoplearning.com and the old andoreza-sudo.github.io address) the web version has the same free
   sample as the Play app (PLAY.web, 03-play.js: PLAY.locked() is true there, so every lock of PLAY-01 applies: the first
   PLAY.FREE_STOPS stops of the start world in each subject, every Game Room game, the pet, stickers, missions, the report card, Mixed
   Practice, the check-ins, the Puzzle of the Day, one child). There is no web checkout (owner decision): where the Play app shows the
   price and Unlock (behind the Grown-ups PIN), the web shows this grown-ups-only sheet: the full version is the Play app (WEBL.STORE),
   iPhone and iPad come later. Children see only the Play app's calm line and OK (PLAY.kid), never a price or a way to buy.
   Locking never changes a save: progress outside the sample stays in S and comes back in an unlocked version (a backup loaded into
   the Play app with the unlock). A grown-up whose child has progress outside the sample (or a second child) is told once, kindly, in
   Grown-ups and on this sheet (WEBL.SEEN, a mark on the device, never in a save).
   Switches (03-play.js): WEBLOCK_ON (the lock) and WEBLOCK_W1 (these words); the lock needs both, so nothing locks before the owner
   approves the words. Previews (localhost, 127.0.0.1, *.vercel.app) and the test suite stay unlocked: ?weblock=1 there turns the
   lock on with these words (testing), ?weblockwords=1 the words alone. Never in the Play app (PLAY.on, or its launch referrer). */
const WEBL = {
  STORE: 'https://play.google.com/store/apps/details?id=com.whistlestoplearning.app', // the Google Play listing (one value to change)
  SEEN: KEY + '-weblock', // the one-time notice was read on this device ('1')
  W: { // WEBLOCK_W1: the owner approves these (words.md); grown-ups only, not spoken
    sub: 'This web version is a free sample. Everything opens in the Whistlestop app on Google Play.',
    more: 'See the full version',
    head: 'The full version',
    play: 'The full version is the Whistlestop app on Google Play, for Android tablets and phones. A grown-up buys it there, once. This web version cannot be unlocked.',
    ios: 'iPhone and iPad: coming later.',
    kept: 'Nothing is lost: everything your child has done stays saved on this device. To take it to the app, tap Save a backup under Backup in Grown-ups, then Load a backup in the app.',
    open: 'Open Google Play',
    noteH: 'Whistlestop on the web has changed',
    note: n => `This web version is now a free sample: the first ${n} stops of each subject at your child's grade, every Game Room game, the Puzzle of the Day and one child. Nothing your child has done is lost: it stays saved on this device and comes back in the full version, the Whistlestop app on Google Play (iPhone and iPad later).`,
    ok: 'Got it',
  },
  shut: false, // read in this session (when the device cannot keep the mark)
  seen() { try { return WEBL.shut || localStorage.getItem(WEBL.SEEN) === '1'; } catch (e) { return WEBL.shut; } },
  read() { WEBL.shut = true; try { localStorage.setItem(WEBL.SEEN, '1'); } catch (e) {} },
  // a family the lock changed something for: progress outside the sample, or more children than the one who plays
  old() { return PRF.ids.length > 1 || Object.keys(PATHS).some(p => NODES[p].some((n, i) => passed(p, i) && !PLAY.freeStop(p, i))); },
  noteHTML(btn) {
    if (WEBL.seen() || !WEBL.old()) return '';
    return `<div class="gw-note wl-note" id="wlnote" role="status">${ico('info', 22)}<div><p><b>${esc(WEBL.W.noteH)}</b></p><p>${esc(WEBL.W.note(PLAY.FREE_STOPS))}</p>` +
      (btn ? UI.btn(WEBL.W.ok, { size: 'sm', icon: 'check', id: 'wlok' }) : '') + '</div></div>';
  },
  // Grown-ups: the first card while locked (80-grown.js, PLAY.card): the notice once, what the full version has, one button
  card() {
    return GW.card('gw-play', 'star', 'Unlock Whistlestop', WEBL.noteHTML(1) + PLAY.incHTML() +
      `<div class="gw-bkrow pl-btns">${UI.btn(WEBL.W.more, { kind: 'primary', icon: 'star', id: 'wlgo' })}</div>`, { sub: esc(WEBL.W.sub) });
  },
  bind() {
    const ok = $('#wlok'), go = $('#wlgo');
    if (ok) ok.onclick = () => { SFX.click(); WEBL.read(); const n = $('#wlnote'); if (n) n.remove(); };
    // as the Play app's Unlock or restore: the PIN again unless Grown-ups was opened by the PIN in the last 2 minutes (NAV.pinOk)
    if (go) go.onclick = () => NAV.pinOk() ? (SFX.click(), WEBL.sheet()) : PLAY.grown(() => NAV.gwBack());
  },
  // the grown-ups' sheet (PLAY.grown, after the PIN): where the full version is; a link out only here, behind the PIN
  sheet() {
    const p = t => `<p class="gw-sub">${esc(t)}</p>`, note = WEBL.noteHTML(0);
    const s = UI.sheet(`<div class="pl-sh wl-sh" id="wlsheet"><h2>${esc(WEBL.W.head)}</h2>${note}<p class="gw-p">${esc(WEBL.W.play)}</p>` + PLAY.incHTML() +
      p(WEBL.W.ios) + (note ? '' : p(WEBL.W.kept)) +
      `<div class="gw-bkrow pl-btns"><a class="btn primary" id="wlstore" href="${WEBL.STORE}" target="_blank" rel="noopener">${ico('star')}<span>${esc(WEBL.W.open)}</span></a></div>` +
      `<div class="acts">${UI.btn('Not now', { kind: 'ghost', wide: true, id: 'wlno' })}</div></div>`, { onClose: () => { if (note) WEBL.read(); } });
    s.el.querySelector('#wlno').onclick = s.close;
    return s;
  },
};
