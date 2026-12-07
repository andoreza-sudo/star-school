/* Whistlestop prekh v223. BUILT by tools/build.py from 46p-prekh.css, 46p-prekh.js: never edit by hand.
   index.html v223 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v223.js. */
(function(){var s=document.createElement('style');s.id='css-prekh';s.textContent="/* PREK-HOME (part prekh, 46p-prekh.js): the Pre-K Home of pictures, the K Home with fewer words, the Pre-K map of one big stop. Tokens only. */\n.pkh-grid{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:var(--s-5);align-items:stretch;max-width:1100px;margin:0 auto}\n.pkh-pet{grid-area:auto;min-height:300px;border:0;padding:0;cursor:pointer;font:inherit;box-shadow:var(--shadow),0 5px 0 var(--ledge-soft)}\n.hm .pkh-pet .petbig{font-size:120px;margin-bottom:34px}\n.pkh-pet .kn,.pkh-t .kn{font-family:var(--font-display);font-size:var(--fs-4);font-weight:700;line-height:1.1}\n.pkh-pet .kn{position:absolute;left:0;right:0;bottom:var(--s-2);text-align:center;color:var(--ink)}\n.pkh-paths{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:var(--s-4)}\n.pkh-t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--s-2);min-height:168px;padding:var(--s-3);border:0;\n  border-radius:var(--r-card);font:inherit;color:var(--surface);cursor:pointer;\n  background:linear-gradient(var(--hi),var(--hi-0) 45%) var(--c);box-shadow:0 6px 0 var(--c-shade);transition:transform var(--t-fast) var(--ease)}\n.pkh-t:active{transform:translateY(4px);box-shadow:0 2px 0 var(--c-shade)}\n.pkh-art{display:grid;place-items:center;width:108px;height:108px;border-radius:28px;background:var(--surface);box-shadow:inset 0 -6px 0 var(--c-tint)}\n.pkh-art .hm-svg{width:90px;height:90px}\n.pkh-art>.ic{width:64px;height:64px;color:var(--c)}\n@media (max-width:640px){.pkh-grid{grid-template-columns:1fr}.pkh-pet{min-height:220px}.hm .pkh-pet .petbig{font-size:96px}\n  .pkh-paths{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-3)}.pkh-t{min-height:150px}}\n/* K Home: no counts, grow line, ticket, missions text or subtitles (their words stay the spoken names; 46p-prekh.js names the tiles) */\n.pkh-k .hm-pm,.pkh-k .hm-pn,.pkh-k .hm-grow,.pkh-k .hm-ms>span:last-child,.pkh-k .hm-chips,.pkh-k .hm-mt>span,.pkh-k .hm-podt>span,\n.pkh-k .hm-podr,.pkh-k .hm-gsub,.pkh-k .hm-tl,.pkh-k .hm-ms{display:none}\n.pkh-k .hm-path{min-height:96px}\n/* the maps: no star count (K and Pre-K); Pre-K: one big stop, no strip, labels, tickets, Test out or notebook */\n.pkh-pk .stat,.pkh-km .stat,.pkh-pk #nbopen,.wstrip.pkh-hide{display:none}\n.pkm .node:not(.pkh-next),.pkm .lsn:not(.pkh-next),.pkm .nlab,.pkm .lsn-tk,.pkm .nnew,.pkm .tobtn,.pkm .wmore,.pkm .ck-go,.pkm .ck-mapm,\n.pkm .st7n,.pkm .wtitle,.pkm .ak-mp,.pkm .ls-go:not(.lsn),.pkm .mp-champ,.pkm .pl-band{display:none}\n.pkm .btn.pkh-next{width:136px;height:136px;min-height:136px;margin:-68px 0 0 -68px;border-radius:50%;z-index:4}\n.pkm .btn.pkh-next .ic{width:76px;height:76px}\n.pkm .btn.pkh-next::after{border-radius:50%}\n.pkm .mappet{font-size:72px;z-index:4}\n.pkh-pt{position:absolute;transform:translate(-50%,-50%);z-index:4;color:var(--star-shade);pointer-events:none;animation:pkh-pt 1.2s var(--ease) 6 alternate}\n.pkh-pt .ic{width:48px;height:48px}\n@keyframes pkh-pt{to{transform:translate(calc(-50% + var(--pkh-dx,-10px)),-50%)}}\nhtml.calm .pkh-pt{animation:none}\n/* Brain Teasers, Pre-K and K: the rules as the type's picture and a big speaker (74-teasers.js levels) */\n.bt-rk .bt-rpic{display:grid;place-items:center;width:104px;height:104px;border-radius:var(--r-card);background:var(--bt-tint);color:var(--bt)}\n.bt-rk .bt-rpic .ic{width:72px;height:72px}\n";document.head.appendChild(s)})(); // its src/css, after index.html's own CSS (the cascade order of a build without parts)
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

var PREKH_VER='v223'; // last line: the whole file ran (checked by dataReady() before the app starts)
