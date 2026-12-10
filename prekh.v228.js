/* Whistlestop prekh v228. BUILT by tools/build.py from 46p-prekh.css, 46p-prekh.js, 46q-pkpic.js: never edit by hand.
   index.html v228 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v228.js. */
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
/* ---------- POLISH (owner decision 2026-12-08: Pre-K/K polish): no emoji pictures for a Pre-K or K child ----------
   Part prekh (home() loads it for a Pre-K or K child before any map; pkRQ asks for it if a round starts without it), so none of these
   bytes load at start-up. tools/pk-emoji-scan.js found 47 emoji a Pre-K or K child could still see in a question (Living Things, Sky &
   Earth, the Spanish word pictures, the reading picture words, a shape hint): each one here is drawn in code like 16-art-a.js and
   39z-prekart.js (64 x 64, light from the top left, the --a-* roles of 21-art.css, no emoji), or is a drawing the app already has.
   pkPics(q) (called by pkRQ, 39y-prek.js, only for a Pre-K or K child) swaps each emoji in the question, its choices, items and hint card for its
   drawing; the words, answers and spoken lines stay as they were. ART is not changed, so 1st grade and up draw exactly as before. */
const PKP = (() => {
  const f = c => `fill="var(--a-${c})"`;
  const P = (c, d, x = '') => `<path ${f(c)} d="${d}"${x}/>`;
  const L = (c, w, d, x = '') => `<path fill="none" stroke="var(--a-${c})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${x}/>`;
  const C = (c, x, y, r, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" ${f(c)}${o}/>`;
  const E = (c, x, y, rx, ry, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${f(c)}${o}/>`;
  const R = (c, x, y, w, h, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${f(c)}${o}/>`;
  const sh = (w = 22, y = 59) => E('k', 32, y, w, 2.4, ' opacity="0.1"');
  const shine = (x, y, a = -35) => E('w', x, y, 3.4, 1.5, ` opacity="0.75" transform="rotate(${a} ${x} ${y})"`);
  const drop = (x, y, s = 1) => P('b', `M${x} ${y}Q${x - 4 * s} ${y + 7 * s} ${x} ${y + 9 * s}Q${x + 4 * s} ${y + 7 * s} ${x} ${y}Z`);
  const A = {};
  // ---- sky and earth ----
  const cloud = (c1, c2) => C(c2, 22, 26, 11) + C(c2, 35, 19, 14) + C(c2, 47, 27, 10) + R(c2, 12, 25, 44, 12, 6) + C(c1, 22, 25, 9.6) + C(c1, 34, 18, 12.4) + C(c1, 46, 26, 8.6) + R(c1, 14, 24, 40, 10, 5)
    + E('w', 30, 13, 6, 2.6, ' opacity="0.7"');
  A.rain = cloud('e1', 'e2') + drop(18, 42) + drop(30, 46) + drop(42, 42) + drop(24, 52, .7) + drop(48, 53, .7);
  A.wind = L('c2', 3.6, 'M5 24H36Q45 24 45 16Q45 9 38 9Q32 9 32 15') + L('c2', 3.6, 'M5 35H48Q57 35 57 43Q57 50 50 50Q44 50 44 44') + L('c1', 3, 'M10 46H30')
    + P('g', 'M14 8Q22 2 28 8Q22 14 14 8Z') + L('g2', 1.2, 'M14 8H25') + P('g', 'M24 52Q31 47 36 53Q30 58 24 52Z');
  A.sunrise = R('o1', 4, 6, 56, 52, 8) + C('y1', 32, 40, 20, ' opacity="0.6"') + C('y', 32, 40, 13) + L('y', 3, 'M32 20V13M18 26L13 21M46 26L51 21M12 38H6M52 38H58')
    + P('g', 'M4 42Q18 34 32 42Q46 50 60 40V50Q60 58 52 58H12Q4 58 4 50Z') + P('g2', 'M4 50Q20 44 36 50Q48 54 60 48V50Q60 58 52 58H12Q4 58 4 50Z');
  // ---- animals ----
  A.snake = sh(24) + L('g2', 9, 'M10 52Q30 58 42 50Q52 42 40 36Q28 30 26 22Q24 14 36 14') + L('g', 7, 'M10 52Q30 58 42 50Q52 42 40 36Q28 30 26 22Q24 14 36 14')
    + L('y', 2, 'M16 53.6L18 51.6M26 54.8L28 52.8M36 52L37 49.6M44 44L42 42.6M34 33L32.6 34.6M27 25L25 26M30 15.6L30 13') + E('g', 40, 14, 8, 6) + C('w', 41, 11.6, 2.4) + C('k2', 41.6, 11.6, 1.3)
    + L('r', 1.4, 'M48 15H53M53 15L56 13M53 15L56 17');
  A.goat = sh(24) + R('m3', 18, 40, 5, 16, 2) + R('m3', 38, 40, 5, 16, 2) + E('m2', 30, 36, 18, 11) + E('m', 29, 34.6, 16.6, 9.4) + R('m2', 22, 40, 5, 16, 2) + R('m2', 42, 40, 5, 16, 2)
    + R('e3', 21.6, 54, 5.8, 3, 1) + R('e3', 41.6, 54, 5.8, 3, 1) + L('m2', 3, 'M12 32Q8 28 9 24') + L('e3', 3, 'M47 18Q44 7 36 9') + L('e3', 3, 'M51 17Q52 7 46 4') + P('m2', 'M44 24Q46 14 54 16Q60 18 58 28Q56 34 50 34Z')
    + P('m', 'M45 24Q47 16 53.6 17.6Q58.6 19.6 57 27.6Q54 31 50 31Z') + P('m3', 'M52 32L50 42L56 34Z') + E('m2', 42, 22, 5, 2.4, ' transform="rotate(20 42 22)"') + C('k2', 52, 23, 1.5) + E('p1', 57, 29, 1.6, 1);
  A.rat = sh(22) + L('p2', 2.2, 'M14 44Q4 46 6 54Q8 60 16 58') + E('e2', 30, 41, 17, 11) + E('e1', 29.4, 39.6, 15.6, 9.6) + P('e1', 'M38 32Q52 34 59 43Q52 48 40 47Z') + C('e2', 41, 31, 6) + C('p1', 41, 31, 3.6)
    + C('k2', 50, 38.6, 1.6) + C('p', 59, 43, 2) + L('e3', .8, 'M56 42L62 39M56 44L62 45') + E('e3', 22, 51, 4, 2) + E('e3', 38, 51, 4, 2) + shine(24, 34, -20);
  A.ant = sh(24) + L('k2', 1.6, 'M30 36L22 48M34 36L34 50M38 36L46 48M30 32L22 22M34 31L34 20M38 32L46 22') + E('n3', 18, 35, 11, 8.6) + E('n3', 35, 34, 5.6, 4.6) + C('n3', 49, 31, 6.4)
    + L('k2', 1.4, 'M51 25Q52 16 58 14M48 25Q46 16 50 11') + C('w', 51, 30, 1.4) + shine(14, 31, -25) + shine(47, 27, -30);
  // ---- things ----
  A.nut = sh(20) + P('t2', 'M18 14Q30 8 36 18Q38 24 34 30Q32 34 36 40Q42 50 32 56Q20 60 16 48Q14 40 18 34Q20 30 16 24Q12 18 18 14Z', ' transform="rotate(-30 26 34)"')
    + P('t', 'M19 15.4Q29.6 10 34.6 18.6Q36.4 24 32.6 29.6Q30.6 34 34.6 40.4Q40 49 31.4 54Q21 57.4 17.6 47.6Q15.6 40.4 19.4 34.4Q21.4 30 17.4 24.4Q14 19 19 15.4Z', ' transform="rotate(-30 26 34)"')
    + L('t2', 1, 'M14 26L22 22M16 34L28 30M26 42L36 38M30 50L38 46M20 18L24 30M28 34L30 46', ' opacity="0.7"') + shine(18, 22, -60);
  A.mug = sh(18) + L('r2', 5, 'M44 28Q56 28 54 38Q52 46 44 45') + R('r2', 14, 22, 32, 36, 6) + R('r', 14, 21, 30, 35, 6) + R('r1', 17, 25, 4, 22, 2, ' opacity="0.7"') + E('n3', 29, 23, 13, 2.6)
    + L('e1', 2, 'M24 16Q21 12 24 8Q27 4 24 1M34 16Q31 12 34 8Q37 4 34 1', ' opacity="0.8"');
  A.van = sh(28, 56) + P('b2', 'M4 50V30Q4 22 12 20L44 18Q52 18 56 28L60 36V50Z') + P('b', 'M5 47V30Q5 23 12.6 21.4L44 19.4Q51 19.4 54.6 28L58.6 36V47Z') + P('c1', 'M40 23H47Q50 23 52 28L54 33H40Z')
    + R('c1', 10, 24, 12, 9, 2) + R('c1', 25, 24, 12, 9, 2) + L('b2', 1.4, 'M38 22V47') + R('y', 56, 38, 4, 4, 1) + R('e2', 4, 44, 56, 5, 2) + C('k2', 17, 50, 6) + C('e1', 17, 50, 2.6) + C('k2', 46, 50, 6) + C('e1', 46, 50, 2.6);
  A.can = sh(16) + R('e2', 16, 12, 32, 44, 4) + R('e1', 16, 11, 30, 44, 4) + R('r', 16, 20, 32, 26) + R('r1', 16, 20, 30, 4) + E('y', 32, 33, 9, 6) + E('o', 32, 33, 5, 3.4)
    + E('e2', 32, 12, 16, 3.4) + E('e1', 31.4, 11.4, 14.4, 2.6) + R('w', 19, 13, 3, 34, 1.5, ' opacity="0.6"');
  A.ten = sh(26) + R('n2', 5, 15, 54, 34, 4) + R('w', 7, 17, 50, 30, 3) + L('n1', 1.4, 'M17 17V47M27 17V47M37 17V47M47 17V47M7 32H57')
    + [12, 22, 32, 42, 52].map(x => C('r', x, 24.6, 4) + C('r', x, 39.6, 4)).join('');
  A.sled = sh(26) + L('r2', 3, 'M8 48H50Q58 48 58 40') + L('r2', 3, 'M16 38V48M42 38V48') + P('n2', 'M6 34H54Q58 34 58 38H6Z') + P('n', 'M6 30H54Q58 30 58 34H6Z') + L('n2', 1.4, 'M20 30.6V33.4M34 30.6V33.4M48 30.6V33.4')
    + L('y', 2, 'M8 30Q2 22 8 18');
  A.ring = sh(16) + `<circle cx="32" cy="40" r="15" fill="none" stroke="var(--a-y2)" stroke-width="7"/><circle cx="32" cy="39" r="15" fill="none" stroke="var(--a-y)" stroke-width="5"/>`
    + P('c2', 'M24 22L28 14H36L40 22L32 30Z') + P('c', 'M25 21.6L28.6 15H35.4L39 21.6L32 28.4Z') + P('c1', 'M28.6 15H32L30 21.6H25Z') + L('y1', 1.4, 'M20 46Q18 40 21 34', ' opacity="0.8"');
  A.plug = L('e3', 3, 'M8 60Q8 46 20 46Q30 46 30 38') + R('e2', 20, 22, 22, 20, 5) + R('e1', 20, 21, 21, 19, 5) + R('w', 23, 24, 4, 13, 2, ' opacity="0.6"') + R('y2', 25, 8, 4, 14, 1) + R('y2', 34, 8, 4, 14, 1)
    + R('y', 25, 8, 3, 13, 1) + R('y', 34, 8, 3, 13, 1) + R('e3', 26, 40, 10, 4, 2);
  A.pin = sh(10, 58) + L('e2', 2.6, 'M32 38V56') + P('r2', 'M20 38Q20 34 26 33V18Q20 17 20 12Q20 8 26 8H38Q44 8 44 12Q44 17 38 18V33Q44 34 44 38Z')
    + P('r', 'M21 37Q21.4 34 27 32.6V17Q21 16 21 12Q21 9 26 9H38Q43 9 43 12Q43 16 37 17V32.6Q42.6 34 43 37Z') + R('r1', 28, 18, 3, 13, 1.5, ' opacity="0.8"');
  A.bin = sh(20) + P('e2', 'M14 20H50L46 58H18Z') + P('e1', 'M15.4 20H48.6L45 56.4H19Z') + L('e2', 1.6, 'M24 26L26 52M32 26V52M40 26L38 52') + R('e3', 10, 14, 44, 7, 3) + R('e2', 10, 13, 43, 6, 3) + R('e3', 26, 8, 12, 6, 3)
    + R('w', 18, 23, 3, 28, 1.5, ' opacity="0.4"');
  A.kitchen = R('w2', 8, 20, 48, 40, 4) + R('w', 8, 19, 47, 39, 4) + R('e2', 14, 32, 36, 20, 3) + R('k2', 16, 34, 32, 16, 2) + R('w', 19, 36, 10, 3, 1.5, ' opacity="0.3"') + L('e3', 2, 'M26 28H38')
    + C('e2', 14, 25, 2) + C('e2', 20, 25, 2) + C('e2', 44, 25, 2) + C('e2', 50, 25, 2) + L('e3', 3, 'M44 14H58') + E('e3', 32, 15, 14, 4.6) + E('e2', 32, 14, 13, 3.6)
    + E('w', 30, 13.4, 7, 2.6) + C('y', 30, 13.4, 2.4);
  // ---- body ----
  const eye = (x, y) => E('k2', x, y, 12.6, 9.6) + E('w', x, y, 11.4, 8.4) + C('b', x, y, 5.8) + C('k', x, y, 3) + C('w', x - 2, y - 2, 1.6);
  A.eyes = L('n2', 2.6, 'M9 18Q20 11 31 17M33 17Q44 11 55 18') + eye(20, 33) + eye(44, 33) + L('k2', 1.6, 'M9 27L6 24M14 25L12 21M50 25L52 21M55 27L58 24');
  A.leg = sh(14, 60) + R('b2', 21, 4, 22, 16, 3) + R('b', 21, 4, 21, 14, 3) + P('s2', 'M24 17H38L36 40Q35 44 36 48L37 52H25L26 46Q27 42 26 38Z') + P('s', 'M24.6 17H37L35 40Q34 44 35 48L35.6 51H26L26.6 46Q27.6 42 26.6 38Z')
    + E('s2', 31, 37, 4, 2.4, ' opacity="0.5"') + P('r2', 'M22 50H38Q50 51 52 56Q53 60 48 60H22Z') + P('r', 'M23 50H38Q49 51 51 55.6Q51.4 58.4 48 58.4H23Z') + R('w', 22, 57, 30, 3, 1.5);
  // ---- people: the family (one person drawing; hair, age and what they wear) ----
  const face = (x, y, r) => C('k2', x - r * .36, y, r * .12) + C('k2', x + r * .36, y, r * .12) + L('k2', r * .12, `M${x - r * .3} ${y + r * .4}Q${x} ${y + r * .65} ${x + r * .3} ${y + r * .4}`)
    + E('p1', x - r * .55, y + r * .32, r * .17, r * .1, ' opacity="0.7"') + E('p1', x + r * .55, y + r * .32, r * .17, r * .1, ' opacity="0.7"');
  const who = (o) => {
    const kid = o.kid, hr = kid ? 12.6 : 10.6, hy = kid ? 28 : 25, top = hy - hr, h = o.hair;
    const body = kid ? P(o.shirt + '2', 'M14 62Q14 47 24 44H40Q50 47 50 62Z') + P(o.shirt, 'M16 62Q16 48 25 45.6H39Q48 48 48 62Z')
      : P(o.shirt + '2', 'M10 62Q10 44 22 41H42Q54 44 54 62Z') + P(o.shirt, 'M12 62Q12 46 23 43H41Q52 46 52 62Z');
    const back = o.long ? R(h, 32 - hr - 1.6, hy - 2, 2 * hr + 3.2, hr + (kid ? 10 : 14), 6) : '';
    const tails = o.tails ? C(h, 32 - hr - 3, hy + 2, 4.4) + C(h, 32 + hr + 3, hy + 2, 4.4) + C('r', 32 - hr - .6, hy - 1, 1.8) + C('r', 32 + hr + .6, hy - 1, 1.8) : '';
    const fringe = o.bald ? P(h, `M${32 - hr} ${hy + 2}Q${32 - hr - 1} ${hy - 5} ${32 - hr + 3} ${hy - 7}L${32 - hr + 4} ${hy + 1}Z`) + P(h, `M${32 + hr} ${hy + 2}Q${32 + hr + 1} ${hy - 5} ${32 + hr - 3} ${hy - 7}L${32 + hr - 4} ${hy + 1}Z`)
      : P(h, `M${32 - hr - .6} ${hy + 1}Q${32 - hr - 1} ${top - 1} 32 ${top - 1.4}Q${32 + hr + 1} ${top - 1} ${32 + hr + .6} ${hy + 1}Q${32 + hr - 2} ${hy - hr * .5} ${32 + 2} ${hy - hr * .55}Q${32 - hr * .6} ${hy - hr * .4} ${32 - hr - .6} ${hy + 1}Z`);
    const bun = o.bun ? C(h, 32, top - 2, 5) : '';
    const specs = o.specs ? `<g fill="none" stroke="var(--a-k2)" stroke-width="1.1"><circle cx="${32 - hr * .36}" cy="${hy}" r="${hr * .27}"/><circle cx="${32 + hr * .36}" cy="${hy}" r="${hr * .27}"/><path d="M${32 - hr * .1} ${hy}H${32 + hr * .1}"/></g>` : '';
    const beard = o.beard ? P(h, `M${32 - hr + 1} ${hy + 1}Q${32 - hr + 2} ${hy + hr + 2} 32 ${hy + hr + 2.6}Q${32 + hr - 2} ${hy + hr + 2} ${32 + hr - 1} ${hy + 1}Q${32 + hr - 4} ${hy + hr * .5} 32 ${hy + hr * .5}Q${32 - hr + 4} ${hy + hr * .5} ${32 - hr + 1} ${hy + 1}Z`) : '';
    const tache = o.tache ? P(h, `M${32 - 5} ${hy + 5.4}Q32 ${hy + 2.4} ${32 + 5} ${hy + 5.4}Q32 ${hy + 4.4} ${32 - 5} ${hy + 5.4}Z`) : '';
    return sh(20, 61) + back + tails + body + (o.extra || '') + R('s2', 28.6, hy + hr - 3, 7, 7, 2) + bun + C('s2', 32, hy + .6, hr + .6) + C('s', 32, hy, hr) + face(32, hy, hr) + beard + tache + fringe + specs;
  };
  A.grandma = who({hair: 'e1', bun: 1, specs: 1, shirt: 'v', extra: L('w', 1.6, 'M24 45Q32 52 40 45') + C('w', 28, 48.4, 1.4) + C('w', 32, 49.6, 1.4) + C('w', 36, 48.4, 1.4)});
  A.grandpa = who({hair: 'e1', bald: 1, specs: 1, tache: 1, shirt: 'n', extra: L('n2', 1.4, 'M32 44V62') + C('n2', 34.6, 50, 1.2) + C('n2', 34.6, 56, 1.2)});
  A.mom = who({hair: 'n2', long: 1, shirt: 'r', extra: C('y', 32, 46, 2)});
  A.man = who({hair: 'n3', beard: 1, shirt: 'b', extra: P('w', 'M27 42L32 48L37 42Z')});
  A.girl = who({kid: 1, hair: 'o2', long: 1, tails: 1, shirt: 'y'});
  A.boy = who({kid: 1, hair: 'n3', shirt: 'g', extra: L('g2', 2, 'M18 54H46', ' opacity="0.5"')});
  A.baby = sh(18) + E('c2', 32, 48, 18, 12) + E('c1', 32, 46.6, 17, 11) + P('c', 'M14 46Q32 56 50 46Q48 58 32 58Q16 58 14 46Z') + C('s2', 32, 29.6, 14.6) + C('s', 32, 29, 14)
    + L('n2', 1.8, 'M30 15Q34 10 36 14') + face(32, 30, 14) + C('c', 32, 38.4, 3.4) + C('c2', 32, 38.4, 1.6);
  // ---- feelings: one face, its eyes, brows and mouth ----
  const head = (extra = '') => sh(18, 61) + C('s2', 32, 34, 24) + C('s', 32, 33, 23) + P('n2', 'M10 30Q10 9 32 9Q54 9 54 30Q50 18 38 16Q30 21 18 20Q12 24 10 30Z') + extra;
  const dots = (r = 2.6, y = 34) => C('k2', 23, y, r) + C('k2', 41, y, r) + C('w', 22, y - 1, r * .35) + C('w', 40, y - 1, r * .35);
  const cheeks = (c = 'p1', o = '0.7') => E(c, 16, 42, 4, 2.4, ` opacity="${o}"`) + E(c, 48, 42, 4, 2.4, ` opacity="${o}"`);
  const lk = (d, w = 2.2) => L('k2', w, d);
  A['f-happy'] = head(dots() + cheeks() + lk('M22 43Q32 52 42 43'));
  A['f-sad'] = head(dots(2.4, 35) + lk('M17 27L27 25M47 27L37 25') + lk('M24 50Q32 43 40 50') + P('b1', 'M41 40Q38 46 41 48Q44 46 41 40Z'));
  A['f-angry'] = head(dots(2.4, 36) + lk('M16 26L28 31M48 26L36 31', 2.6) + lk('M24 49Q32 44 40 49') + cheeks('r', '0.45'));
  A['f-surprised'] = head(E('w', 23, 33, 5, 6) + E('w', 41, 33, 5, 6) + C('k2', 23, 34, 2.6) + C('k2', 41, 34, 2.6) + lk('M17 23Q23 19 28 23M36 23Q41 19 47 23') + E('k2', 32, 47, 4, 5.4) + E('r2', 32, 49, 2.4, 2));
  A['f-excited'] = head(lk('M18 34Q23 28 28 34M36 34Q41 28 46 34') + P('k2', 'M20 41H44Q42 54 32 54Q22 54 20 41Z') + P('r1', 'M25 49Q32 46 39 49Q36 53 32 53Q28 53 25 49Z') + cheeks()
    + P('v', 'M40 12L50 -2L56 14Z', ' transform="rotate(16 48 8)"') + C('y', 52, 1, 2.4) + R('y', 6, 10, 3, 3, .6, ' transform="rotate(20 7 11)"') + C('g', 58, 24, 1.8) + R('c', 4, 22, 3, 3, .6));
  A['f-calm'] = head(lk('M18 34Q23 38 28 34M36 34Q41 38 46 34') + lk('M26 45Q32 48 38 45') + cheeks());
  A['f-scared'] = head(E('w', 23, 34, 4.6, 5.4) + E('w', 41, 34, 4.6, 5.4) + C('k2', 23, 34, 2) + C('k2', 41, 34, 2) + lk('M17 25L27 22M47 25L37 22') + lk('M23 48Q26 45 29 48Q32 51 35 48Q38 45 41 48')
    + P('c1', 'M51 22Q47 29 50 32Q54 31 53 26Z'));
  A['f-tired'] = head(lk('M18 35H28M36 35H46') + E('s2', 23, 32, 6, 2.4, ' opacity="0.5"') + E('s2', 41, 32, 6, 2.4, ' opacity="0.5"') + E('k2', 32, 47, 3.4, 4) + lk('M50 10H58L50 18H58', 2) + lk('M44 1H49L44 6H49', 1.6));
  A['f-sick'] = head(lk('M18 33Q23 31 28 34M36 34Q41 31 46 33') + E('g1', 23, 38, 4, 2, ' opacity="0.6"') + E('g1', 41, 38, 4, 2, ' opacity="0.6"') + lk('M25 49Q32 45 39 49')
    + L('e1', 3.4, 'M32 48L50 56') + L('r', 3.4, 'M47 54.6L50 56') + P('b1', 'M20 6H44V12H20Z', ' transform="rotate(-8 32 9)"') + P('c1', 'M21 7H43V11H21Z', ' transform="rotate(-8 32 9)"'));
  A['f-please'] = head(C('k2', 23, 35, 5.4) + C('k2', 41, 35, 5.4) + C('w', 21, 33, 2) + C('w', 39, 33, 2) + C('w', 25, 37.6, 1) + C('w', 43, 37.6, 1) + lk('M16 26L27 23M48 26L37 23')
    + lk('M27 49Q32 46 37 49') + cheeks());
  // ---- greetings ----
  const hand = (o = '') => `<g${o}>` + [[19, 13], [26, 7], [33, 9], [40, 15]].map(([x, y]) => R('s2', x, y, 7, 30, 3.5) + R('s', x, y, 6, 29, 3)).join('')
    + R('s2', 7, 32, 8, 22, 4, ' transform="rotate(-38 11 43)"') + R('s', 7, 32, 7, 21, 3.5, ' transform="rotate(-38 11 43)"') + R('s2', 18, 28, 30, 26, 9) + R('s', 18, 28, 29, 25, 9)
    + L('s2', 1.2, 'M26 36V30M33 36V30M40 36V30', ' opacity="0.7"') + R('b2', 19, 52, 28, 10, 2) + R('b', 19, 51, 27, 10, 2) + '</g>';
  A.hello = hand(' transform="rotate(-14 32 40)"') + L('e1', 2.4, 'M8 14Q4 20 6 28M12 10Q7 16 8 22M56 18Q60 24 58 32M52 12Q57 17 56 24');
  const thumb = (o = '') => `<g${o}>` + R('b2', 8, 30, 12, 26, 3) + R('b', 8, 30, 11, 25, 3) + R('s2', 22, 6, 12, 30, 6) + R('s', 22, 6, 10.6, 29, 5.4) + R('s1', 24, 8, 6, 6, 3, ' opacity="0.6"')
    + R('s2', 18, 28, 34, 30, 8) + R('s', 18, 28, 32, 28, 8) + L('s2', 1.4, 'M34 36H50M34 43H50M34 50H48') + '</g>';
  A.yes = C('g1', 32, 32, 28, ' opacity="0.55"') + thumb(' transform="translate(1 1)"');
  A.no = C('r1', 32, 32, 28, ' opacity="0.45"') + thumb(' transform="translate(1 63) scale(1 -1)"');
  A.thanks = sh(22) + P('r2', 'M32 52Q12 40 12 26Q12 16 22 15Q28 15 32 21Q36 15 42 15Q52 16 52 26Q52 40 32 52Z') + P('r', 'M32 49.6Q14 38.6 14 26.4Q14 17.6 22.4 17Q27.6 17 32 23.6Q36.4 17 41.6 17Q50 17.6 50 26.4Q50 38.6 32 49.6Z')
    + shine(22, 23, -40) + P('s2', 'M4 60Q4 46 14 42Q20 40 26 46L30 52Q32 56 28 58L22 60Z') + P('s', 'M5.4 60Q5.4 47.4 14.4 43.6Q19.6 42 24.6 47.4L28.4 52.4Q30 55.6 27 57.4L21.6 59.4Z')
    + P('s2', 'M60 60Q60 46 50 42Q44 40 38 46L34 52Q32 56 36 58L42 60Z') + P('s', 'M58.6 60Q58.6 47.4 49.6 43.6Q44.4 42 39.4 47.4L35.6 52.4Q34 55.6 37 57.4L42.4 59.4Z');
  A.walk = sh(16) + L('e1', 2.4, 'M6 26H16M4 34H14M8 42H16') + L('b3', 5, 'M30 44L24 56L18 58M34 44L40 54L48 52') + L('s2', 4, 'M28 30L20 38M38 30L44 22') + P('b', 'M26 28Q26 24 32 24Q38 24 38 28V46H26Z')
    + R('s2', 30, 19, 5, 6, 2) + C('s', 32, 14, 8.6) + P('n3', 'M23.6 13Q24 4 33 5Q41 6 40.6 13Q36 9 30 10Q27 11 23.6 13Z') + C('k2', 35.4, 14, 1.1) + L('k2', 1.1, 'M33.4 18Q36 19 38 17') + C('s', 44.6, 21, 3) + C('s', 19.4, 38.4, 3);
  return A;
})();
// an emoji (its code point in hex: no emoji in the code) -> its drawing (PKP above, or one ART already has: the handbag, sock, ice cream, fish,
// flower)
const PKPE = {'1f327': 'rain', '1f4a8': 'wind', '1f305': 'sunrise', '1f40d': 'snake', '1f410': 'goat', '1f400': 'rat', '1f41c': 'ant', '1f95c': 'nut', '2615': 'mug', '1f690': 'van', '1f96b': 'can', '1f51f': 'ten',
  '1f6f7': 'sled', '1f48d': 'ring', '1f50c': 'plug', '1f4cc': 'pin', '1f5d1': 'bin', '1f373': 'kitchen', '1f440': 'eyes', '1f9b5': 'leg', '1f475': 'grandma', '1f474': 'grandpa', '1f469': 'mom', '1f468': 'man',
  '1f467': 'girl', '1f466': 'boy', '1f476': 'baby', '1f60a': 'f-happy', '1f622': 'f-sad', '1f620': 'f-angry', '1f62e': 'f-surprised', '1f973': 'f-excited', '1f60c': 'f-calm', '1f628': 'f-scared',
  '1f634': 'f-tired', '1f912': 'f-sick', '1f44b': 'hello', '1f44d': 'yes', '1f44e': 'no', '1f64f': 'thanks', '1f6b6': 'walk', '1f97a': 'f-please', '1f45c': 'purse', '1f9e6': 'sock', '1f366': 'icecream',
  '1f420': 'fish', '1f33c': 'flower'};
const pkPicSvg = n => PKP[n] ? `<svg class="art" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true" focusable="false">${PKP[n]}</svg>` : ART[n] ? picArt(n) : '';
// the emoji in a piece of html (never inside a tag) as drawings (a Listen button's speaker is drawn by 14-ui.js: its speak icon)
function pkPicHTML(h) {
  if (typeof h != 'string' || !/\p{Extended_Pictographic}/u.test(h)) return h;
  return h.split(/(<[^>]*>)/).map(t => t[0] == '<' ? t : t.replace(/\p{Extended_Pictographic}(\uFE0F|\u200D\p{Extended_Pictographic})*/gu, m => pkPicSvg(PKPE[m.codePointAt(0).toString(16)]) || m)).join('');
}
function pkPics(q) {
  if (!q) return q;
  q.html = pkPicHTML(q.html);
  // a choice that was only an emoji keeps a spoken name: its value (the emoji was its text, so screen readers named it)
  for (const k of ['choices', 'items', 'opts']) if (Array.isArray(q[k])) for (const c of q[k]) if (c && typeof c.l == 'string') {
    const l = pkPicHTML(c.l);
    if (l !== c.l && !c.al && !l.replace(/<[^>]*>/g, '').trim() && typeof c.v == 'string' && c.v.trim()) c.al = c.v;
    c.l = l;
  }
  if (q.hint && typeof q.hint.html == 'string') q.hint = Object.assign({}, q.hint, {html: pkPicHTML(q.hint.html)}); // the hint card's picture (a can)
  return q;
}

var PREKH_VER='v228'; // last line: the whole file ran (checked by dataReady() before the app starts)
