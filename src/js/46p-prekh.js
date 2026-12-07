/* ---------- PREK-HOME (owner plan 2026-12-05; docs/PROGRESS.md PREK-HOME). The part prekh: home() loads it for a Pre-K or K child
   (46-home.js), 1st grade and up never do. CSS in src/css/46p-prekh.css.
   Pre-K Home: pictures only. The pet (a tap opens My Pet), one big picture per path, Brain Teasers and Games; each says its name when
     touched (UI.KID, 14-ui.js) and the screen says the usual "Pick a game!" line. No counts, tickets, missions, review or Test out.
   K Home: the usual Home with fewer words (no counts, grow line, ticket, card and mission subtitles); every button says its name.
   Pre-K map: only the next stop, big, with its own picture (a lesson stop too), the pet beside it pointing at it; no world strip,
     labels, tickets, Test out, stars or notebook. K map: as before; every stop, world and Test out says its name.
   The kid buttons of other screens are named here too (UI.KID): the lesson start and end cards, the end cards' three choices,
   Go Home?, the Game Room. A round or lesson file adopts kid buttons with UI.btn(label, {kid: 1}) or UI.kid(name) (14-ui.js).
   New words only with PREKH_W1 (03c-prekhw.js). */
UI.KID += ',.hm-path,.hm-mi,.hm-tile,.hm-act,.hm-pod,.hm-plb,#plno,#gear,#snd,.node,.lsn,.wchip,.tobtn,.nv-eb,#gquit,#gresume,' +
  '#lslearn,#lsknow,#lsprac,#lsagain,#lsmap,#lsnb,.gh-card,.gh-why .btn,.bt-type,#btkeep,#btday,#btbdg,.bt-lv,#btend';
UI.KIDN += ',.hm-pt,.hm-mt b,.hm-tl,.hm-podt b,.gh-name,.pc-t';
const PKH = {
  tile: (id, cls, art, name, at = '') => `<button class="pkh-t ${cls}" id="${id}"${at} data-kid="${esc(name)}">` +
    `<span class="pkh-art" aria-hidden="true">${art}</span><span class="kn">${esc(name)}</span></button>`,
  home(first) {
    const paths = Object.keys(PATHS).map(k => PKH.tile('pk-' + k, 'game s-' + k, hmArt(k), placeName(k), ` data-p="${k}"`)).join('');
    const bt = BT.list().length ? PKH.tile('btcard', 's-bt', hmArt('bt'), 'Brain Teasers') : '';
    view(`<div class="top tbar hm-top">${UI.logo('hm-logo')}<div class="sp"></div>` +
      `${UI.ibtn(S.sound ? 'sound-on' : 'sound-off', S.sound ? 'Sound is on' : 'Sound is off', { id: 'snd', size: 'sm', kid: 1 })}${PRF.homeBtn()}${NAV.gateHTML()}</div>
  <div class="scroll hm pkh" id="hs">${hmSaveWarn()}${hmGift()}<div class="pkh-grid">
   <button class="pkh-pet hm-stage sc-${esc(S.wear.scene || 'meadow')}" id="pet" data-kid="My Pet">${hmScene(S.wear.scene)}` +
      `<span class="petbig ${petAura()}">${petHTML()}</span><span class="kn">My Pet</span></button>
   <div class="pkh-paths">${paths}${bt}${PKH.tile('groom', 's-play', hmArt('play'), 'Games')}</div></div></div>`);
    NAV.bar('home'); NAV.mapFrom = 'home'; music(true);
    $$('.game').forEach(b => b.onclick = () => { SFX.whoosh(); pathMap(b.dataset.p); });
    $('#pet').onclick = () => { SFX.giggle(); care(); };
    $('#groom').onclick = () => { SFX.whoosh(); gameRoom(); };
    if ($('#btcard')) $('#btcard').onclick = () => { SFX.whoosh(); BT.hub(); };
    $('#snd').onclick = () => { S.sound = !S.sound; S.music = S.sound; save(); home(); };
    if ($('#svw')) { $('#svwspk').onclick = e => say(SAVE_LINE, e.currentTarget); if (S.voice) setTimeout(() => { if ($('#svw')) say(SAVE_LINE); }, 600); }
    else if ($('#hmgift') && S.voice) setTimeout(() => { const g = $('#hmgift'); if (g) say(g.textContent.trim()); }, 700);
    else if (S.voice) setTimeout(() => { if ($('.pkh')) say(first ? `Hi ${S.name}! Pick a game!` : 'Pick a game!'); }, 400);
    PRF.homeBind(); NAV.gateBind();
  },
  // K: the usual Home, fewer words (46p-prekh.css hides them; their words stay the buttons' spoken names)
  k() {
    const h = $('#hs'); if (!h) return;
    h.classList.add('pkh-k');
    h.querySelectorAll('.hm-tile:not([aria-label])').forEach(b => { const t = b.querySelector('.hm-tl'); if (t) b.setAttribute('aria-label', t.textContent.trim()); }); // their words are hidden
  },
  // the map (drawMap calls it last). Pre-K: only the glowing stop; a map with none glowing (all done) stays whole
  map(p, m, W) {
    const t = $('.mp-top');
    if (t) t.classList.add(gradeOf() < 0 ? 'pkh-pk' : 'pkh-km');
    if (gradeOf() >= 0) return;
    const c = m.querySelector('.lsn.cur') || m.querySelector('.node.cur'), s = $('#wstrip');
    if (!c) return;
    m.classList.add('pkm');
    if (s) s.classList.add('pkh-hide');
    const n = NODES[p][+(c.dataset.ls || c.dataset.n)], x = parseFloat(c.style.left), y = parseFloat(c.style.top), sd = x > W / 2 ? -1 : 1;
    c.classList.add('pkh-next');
    if (c.classList.contains('lsn')) c.innerHTML = nodeFace(n, false); // the stop's own picture, not a page
    c.dataset.kid = n.t;
    const pet = m.querySelector('.mappet');
    if (pet) { pet.style.left = (x + sd * 128) + 'px'; pet.style.top = (y + 52) + 'px'; }
    m.insertAdjacentHTML('beforeend', `<div class="pkh-pt" style="left:${x + sd * 92}px;top:${y}px;--pkh-dx:${-sd * 10}px" aria-hidden="true">${ico(sd > 0 ? 'arrow-left' : 'arrow-right', 48)}</div>`);
  },
};
