// STOPX: BUILT by tools/stopx.js (never edit; tools/test.js checks it is current). The stop ids a lazy part adds to each map when
// its switch is on: stopN() (42-paths.js) counts them before the part is in (owner decision 2026-12-15: the same totals everywhere).
function STOPX(p){const g=gradeOf(),m=S.maps.es||{},c=PATHS.es.worlds==PATHS.es.cut;return(({
  math:[MG_W1&&'eqs1 eqs2 eqs3 tmul1 tmul2 amod1 amod2 hgrid1 dnl1 hgrid2 dnl2'],
  read:[SENT_W1&&'wsent1 wsent2 wsent3 wsent4 wsent5 wsent6 wsent7 wsent8 wsent9 wsent10 wsent11 wsent12',BLEND_W1&&'blend1 blend2 blend3 blend4 blend5'],
  es:[DEEP15_ON&&(c?'es_nature1 es_toy1':'es_nature1 es_nature2 es_toy1 es_toy2'),ESVOW_W1&&(g<1||m.esvow1>0)&&'esvow1',ESVOW_W1&&(g>=1||m.eslet1>0)&&'eslet1',ESVOW_W1&&(g>=1||m.esmas1>0)&&'esmas1'],
  disc:[DEEP15_ON&&'sci_plant1 sci_wx1 sci_rock1 sci_mach1 civ_past1 civ_work1 boss_d_garden',DISC46_ON&&'sci_enr1 sci_lite1 sci_shape1 sci_part1 civ_gov41 civ_reg1 boss_d_canyon sci_web1 sci_deep1 sci_storm1 sci_wres1 civ_river1 civ_class1 boss_d_ridge']})[p]||[]).filter(Boolean).join(' ').split(' ').filter(Boolean)}
