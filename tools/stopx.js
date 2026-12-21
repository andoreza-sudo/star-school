// STOPX (owner decision 2026-12-15: stop totals the same on every screen): writes src/data/d-stopx.js, the stop ids each lazy part adds to
// a map (MATH-GAPS' mgApply, SENT-W's swApply, BLEND's blApply, DEEP-15's deep15Apply, DISC-46's disc46Apply), read from those parts'
// own tables. stopN() (42-paths.js) counts them before their part is in, so Home, Learn, Grown-ups and the report card show the totals
// the maps reach once every part is in. Run: node tools/stopx.js (prints the file) or node tools/stopx.js --write. tools/test.js checks
// the file is current ("stop totals STOPX"). Las Vocales (ESVOW) and the cut Spanish map of a Pre-K or K child follow the grade.
const fs = require('fs'), path = require('path'), vm = require('vm');
const E = require('./es-audio.js');
function build() {
  const ctx = E.loadApp();
  const r = x => vm.runInContext(x, ctx);
  const g = r(`({
    math: [['MG_W1', MG_STOPS.map(x => x[2][0] + x[2][1])]],
    read: [['SENT_W1', SW_AT.flatMap(x => x[2].map(lv => 'wsent' + lv))], ['BLEND_W1', BL_STOPS.map(x => 'blend' + x[2])]],
    es: [['DEEP15_ON', Object.values(D15.esAt).flat().map(n => n[0] + n[1])]], esv: ESV_SK, young: [...ES_YOUNG],
    disc: [['DEEP15_ON', D15.world.nodes.map(n => n[0] + n[1]).concat('boss_' + D15.world.id)],
      ['DISC46_ON', D46.worlds.flatMap(x => x.w.nodes.map(n => n[0] + n[1]).concat('boss_' + x.w.id))]]})`);
  const {esv, young} = g;delete g.esv;delete g.young;
  // Spanish for a Pre-K or K child: the cut map (esCut, 42-paths.js) keeps only the young ids of a later world; Las Vocales (ESVOW, esvFit
  // in 58o-esvow.js): its first stop for Pre-K and K, the other two from 1st grade, each also for a child who has played it
  const es = g.es[0][1], cut = es.filter(k => young.includes(k));
  g.es = [[g.es[0][0], `(c?'${cut.join(' ')}':'${es.join(' ')}')`]].concat(esv.map((k, st) => ['ESVOW_W1&&(' + (st ? 'g>=1' : 'g<1') + '||m.' + k + '1>0)', `'${k}1'`]));
  const body = Object.entries(g).map(([p, gs]) => `${p}:[${gs.map(([f, ids]) => `${f}&&${Array.isArray(ids) ? `'${ids.join(' ')}'` : ids}`).join(',')}]`).join(',\n  ');
  return `// STOPX: BUILT by tools/stopx.js (never edit; tools/test.js checks it is current). The stop ids a lazy part adds to each map when
// its switch is on: stopN() (42-paths.js) counts them before the part is in (owner decision 2026-12-15: the same totals everywhere).
function STOPX(p){const g=gradeOf(),m=S.maps.es||{},c=PATHS.es.worlds==PATHS.es.cut;return(({
  ${body}})[p]||[]).filter(Boolean).join(' ').split(' ').filter(Boolean)}
`;
}
const FILE = path.join(__dirname, '..', 'src', 'data', 'd-stopx.js');
if (require.main === module) {
  const s = build();
  if (process.argv.includes('--write')) { fs.writeFileSync(FILE, s); console.log('wrote ' + FILE + ' (' + s.length + ' bytes)'); } else process.stdout.write(s);
}
module.exports = { build, FILE };
