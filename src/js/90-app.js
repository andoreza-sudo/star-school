/* ---------- app mode: full screen, install button ---------- */
const isApp=()=>matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone===true;
let installEvt=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if($('.hero')&&$('#map'))home(true)});
addEventListener('appinstalled',()=>{installEvt=null});
/* FIX-PLAYUI (owner report 2026-11-30): full screen is asked for only in a browser tab, once per page load (the first tap). Never in the
   Play app (PLAY.on) or an installed app (isApp: standalone or fullscreen), which already fill the screen: there the request only made
   Chrome show "To exit full screen, drag from the top..." at every tap. Was: on every tap unless display-mode was fullscreen. */
let fsAsked=false;
document.addEventListener('pointerup',()=>{const d=document.documentElement;
  if(fsAsked||PLAY.on||isApp()||document.fullscreenElement||!d.requestFullscreen)return;fsAsked=true;d.requestFullscreen({navigationUI:'hide'}).catch(()=>{})},true);
document.addEventListener('contextmenu',e=>e.preventDefault());
/* v194 fix2: sw.js caches the recordings after it is active, when asked (swAudio: a message 'audio'), never at install: a few seconds after
   the start, when the browser is idle (not against the first paint), again when a new worker takes over, and on every later open, until
   every file is in (the worker skips the ones it has; one that failed is tried again the next time) */
const swAudio=()=>{try{navigator.serviceWorker.ready.then(x=>{if(x.active)x.active.postMessage('audio')}).catch(()=>{})}catch(e){}},
  swAudioLater=()=>setTimeout(()=>(window.requestIdleCallback||(f=>f()))(swAudio,{timeout:5000}),3000);
// sample fix (Fable): while the app speaks the worker holds its audio fill (sw.js 'hush'; sent at most every 2 s)
let swHushT=0;
function swHush(){const n=Date.now();if(n-swHushT<2000)return;swHushT=n;try{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(c)c.postMessage('hush')}catch(e){}}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{swAudioLater();navigator.serviceWorker.addEventListener('controllerchange',swAudioLater);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){r.update().catch(()=>{});swAudio()}})}).catch(()=>{});
/* RC-1: a new release's service worker took over (controllerchange). The page reloads into it only on a hub screen (Home, a map,
   Learn, the Brain Teasers hub, the Game Room; RC-2: not Grown-ups; no sheet open), never in a round, lesson, puzzle or game: until then SWU.due
   is set, and view() (40-view.js) tries again after every new screen, UI.sheet (14-ui.js) when a sheet closes. */
const SWU={due:0,
  hub:()=>![...document.querySelectorAll('.sheet-bg,.ovl')].some(b=>!b._closing)&&!!document.querySelector('#hs,#map,.lh,.bt-hub,.gh-room'), // RC-2: not Grown-ups (a voice recording there is never lost)
  go(){if(!SWU.due)SWU.due=1;SWU.try()},
  try(){if(SWU.due!==1||!SWU.hub())return;SWU.due=2;save();location.reload()}};
if('serviceWorker' in navigator&&navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',SWU.go);
// RC-1: ask the browser to keep this site's storage (the saves) when the tablet runs low on space; a refusal changes nothing
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
/* ---------- A11, A11b, A11c: data banks and on-demand code live in more files ----------
   tools/build.py writes the question generators (gen, gen2; gen also carries the Grown-ups screens, ROOM), the Brain Teaser puzzle types and the Game Room (PARTS in build.py)
   to gen.<VER>.js, gen2.<VER>.js, bt.<VER>.js, games.<VER>.js, rally.<VER>.js (G-RALLY2: Star Rally), games2.<VER>.js (G-04a: the newer games)
   and games3.<VER>.js (G-BB2: Block Builder), and src/data/*.js to data.<VER>.js. index.html loads them with their own script tags after this code and before src/boot.js:
   gen, gen2, then data (bt on demand, P6-03; games, rally, games2, games3 on demand, P6-02). Each file's last line is `var <NAME>_VER='<VER>'`. src/boot.js starts the app only if dataReady():
   every file ran to the end and comes from the same release as this page. If not (one could not be downloaded, or a cache kept
   one half of an update), the app does not start, because a round or a puzzle would break on missing code or a missing bank.
   It asks to go online and try again. Nothing in the save changes except one line in the App log (S.err).
   A new entry in PARTS needs its line in appFiles(), in the same order (the check `code split A11b` compares the two lists). */
function appFiles() {
  return [
    ['gen', typeof GEN_VER === 'undefined' ? null : GEN_VER],
    ['gen2', typeof GEN2_VER === 'undefined' ? null : GEN2_VER],
    ['bt', typeof BT_VER === 'undefined' ? null : BT_VER],
    ['games', typeof GAMES_VER === 'undefined' ? null : GAMES_VER],
    ['rally', typeof RALLY_VER === 'undefined' ? null : RALLY_VER],
    ['games2', typeof GAMES2_VER === 'undefined' ? null : GAMES2_VER],
    ['games3', typeof GAMES3_VER === 'undefined' ? null : GAMES3_VER],
    ['petrig', typeof PETRIG_VER === 'undefined' ? null : PETRIG_VER],
    ['hillart', typeof HILLART_VER === 'undefined' ? null : HILLART_VER],
    ['hopart', typeof HOPART_VER === 'undefined' ? null : HOPART_VER],
    ['snackart', typeof SNACKART_VER === 'undefined' ? null : SNACKART_VER],
    ['artart', typeof ARTART_VER === 'undefined' ? null : ARTART_VER],
    ['xgame', typeof XGAME_VER === 'undefined' ? null : XGAME_VER],
    ['teach', typeof TEACH_VER === 'undefined' ? null : TEACH_VER],
    ['teach12', typeof TEACH12_VER === 'undefined' ? null : TEACH12_VER],
    ['teach35', typeof TEACH35_VER === 'undefined' ? null : TEACH35_VER],
    ['teachrd', typeof TEACHRD_VER === 'undefined' ? null : TEACHRD_VER],
    ['teaches', typeof TEACHES_VER === 'undefined' ? null : TEACHES_VER],
    ['teach6', typeof TEACH6_VER === 'undefined' ? null : TEACH6_VER],
    ['petage', typeof PETAGE_VER === 'undefined' ? null : PETAGE_VER],
    ['hints', typeof HINTS_VER === 'undefined' ? null : HINTS_VER],
    ['gate', typeof GATE_VER === 'undefined' ? null : GATE_VER],
    ['sprint', typeof SPRINT_VER === 'undefined' ? null : SPRINT_VER],
    ['discwhy', typeof DISCWHY_VER === 'undefined' ? null : DISCWHY_VER],
    ['prekh', typeof PREKH_VER === 'undefined' ? null : PREKH_VER],
    ['mgap', typeof MGAP_VER === 'undefined' ? null : MGAP_VER],
    ['comp', typeof COMP_VER === 'undefined' ? null : COMP_VER], // START-DIET: the reading passages (d-comp.js)
    ['data', typeof DATA_VER === 'undefined' ? null : DATA_VER],
  ];
}
// P6-02: the start-up files only; the parts in LAZY_PARTS load later (partsThen below)
function dataReady() {
  return appFiles().every(f => LAZY_PARTS.includes(f[0]) || f[1] === '__VER__');
}
// the Try again screen and one line in the App log: for the start-up files, or (P6-02) for the parts in stems that did not load on demand
function dataMissing(stems) {
  logErr(appFiles().filter(f => (stems ? stems.includes(f[0]) : !LAZY_PARTS.includes(f[0])) && f[1] !== '__VER__')
    .map(([n, v]) => n + ' file ' + (v === null ? 'missing' : v + ' does not match')).join(', ') + ' (app __VER__)');
  const again = UI.btn('Try again', { kind: 'primary', size: 'lg', icon: 'replay', id: 'dataretry' });
  view(`<div class="scroll" id="datamiss"><div class="wl-top">${UI.logo('', true, false)}</div>${UI.empty('download', 'Whistlestop needs to finish updating. Connect to the internet, then tap Try again.', again)}</div>`);
  $('#dataretry').onclick = () => location.reload();
}
/* ---------- P6-02: part files loaded on demand ----------
   The parts in LAZY_PARTS (the same list as LAZY in tools/build.py, in PARTS order) have no <script> tag in index.html, so a
   cheap tablet does not read and parse them at every start: the Game Room (games, rally, games2, games3, petrig: GAME_PARTS) loads the first time it opens,
   and (P6-03) the Brain Teaser puzzle code (bt) the first time a puzzle opens (BT.start; the hub and level strip start it early, BT.warm).
   sw.js still precaches every part, so this works offline. Each one is the same file with the same stamp as before: partLoad(stem)
   adds one plain script element, src <stem>.<VER>.js (a classic script, so it shares the one global scope like the others) and resolves
   true once its stamp equals the page's VER. A file that cannot be loaded resolves false and may be tried again later; a file of
   another release has already run, so it stays refused (Try again reloads the page).
   partsThen(stems, go) is the way in: go() runs at once when those parts are in. Otherwise it draws "Getting the games ready..."
   (with Back), loads the parts one after the other (rally and games2 call GH.reg from games while they load), then runs go() only if that
   screen is still showing, so a child who tapped Back meanwhile is never pulled into the games. A part that does not load shows
   the Try again screen. Keep it generic: a new game in games2 needs nothing here. */
const LAZY_PARTS = ['bt', 'games', 'rally', 'games2', 'games3', 'petrig', 'hillart', 'hopart', 'snackart', 'artart', 'xgame', 'teach', 'teach12', 'teach35', 'teachrd', 'teaches', 'teach6', 'petage', 'hints', 'gate', 'sprint', 'discwhy', 'prekh', 'mgap', 'comp']; // the same list as LAZY in tools/build.py (comments there: who loads each part)
const GAME_PARTS = ['games', 'rally', 'games2', 'games3', 'petrig', 'hillart', 'hopart', 'snackart', 'artart', 'xgame']; // the Game Room's parts (gameRoom in 58-playtime.js); bt is BT.start's (P6-03)
const partsAsked = {};
function partReady(stem) {
  const f = appFiles().find(x => x[0] === stem);
  return !!f && f[1] === '__VER__';
}
function partLoad(stem) {
  const f = appFiles().find(x => x[0] === stem);
  if (!f || f[1] === '__VER__') return Promise.resolve(!!f);
  if (f[1] !== null) return Promise.resolve(false); // a file of another release ran: refused
  return partsAsked[stem] || (partsAsked[stem] = new Promise(res => {
    const s = document.createElement('script');
    s.src = stem + '.__VER__.js';
    s.onload = () => { delete partsAsked[stem]; res(partReady(stem)); };
    s.onerror = () => { delete partsAsked[stem]; s.remove(); res(false); };
    document.body.appendChild(s);
  }));
}
// load the parts in order; resolves with the first one that did not load, or null when all of them are in
async function partsLoad(stems = LAZY_PARTS) {
  for (const s of stems) if (!(await partLoad(s))) return s;
  return null;
}
function partsThen(stems, go, o = {}) {
  if (stems.every(partReady)) return go();
  const { title = 'Game Room', icon = 'gamepad', line = 'Getting the games ready...' } = o;
  view(`<div class="top tbar s-play">${UI.ibtn('back', 'Back', { size: 'sm', id: 'back' })}<div class="ttl">${ico(icon, 30)}<span>${esc(title)}</span></div></div>` +
    `<div class="scroll" id="partwait"><div class="blank pw" role="status"><span class="bi">${ico(icon)}</span><p>${UI.t(line)}</p></div></div>`);
  $('#back').onclick = () => home();
  const wait = $('#partwait');
  // start once the waiting screen is painted: reading a part is one long parse on a cheap tablet
  requestAnimationFrame(() => setTimeout(() => partsLoad(stems).then(bad => {
    if (!wait.isConnected) return; // the child went elsewhere; what loaded stays loaded for next time
    if (bad) dataMissing([bad]); else go();
  }), 0));
}
// RELA-SIZE: a small lazy part a tap needs (sprint): go() at once when it is in; else no waiting screen, and go() runs once it has
// loaded only if the tapped screen is still showing. One that does not load shows the Try again screen, as partsThen.
function partThen(stem, go) {
  if (partReady(stem)) return go();
  const at = $('#app').firstElementChild;
  partLoad(stem).then(ok => { if (at && !at.isConnected) return; if (ok) go(); else dataMissing([stem]); });
}
