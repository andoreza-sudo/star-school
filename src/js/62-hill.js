/* ---------- 4x4 Hill Climb (G-HC2: worlds of hand-shaped stages, missions, a garage that matters) ----------
   A side-view drive: two wheels on a stiff bar (Verlet), gas and brake pedals, the car tips in the air.
   Journey: 6 worlds (HCW) of 5 hand-shaped stages each (HC_ST). A stage is a line of pieces (hcParse / hcCourse): flat, slopes,
   hills, rollers, kicker jumps, gaps over water / lava / craters, bridges, fords, rocks, mud / sand / ash / ice, checkpoints,
   bolts, fuel cans, balloons, a hidden star and boost pads; it ends at a finish flag. Each stage has a goal (reach the flag,
   collect N bolts, or deliver crates) and two missions (bolts, time, flips, big air, no restarts, all crates, the hidden star,
   a stop at the lookout):
   1 star for the goal, 1 for each mission, kept for good (S.garage.st {stageId: bits}). A stage opens when the one before is
   finished; a world opens with stars (HC_NEED). The menu's "Next goal" line says what to do next.
   Distance drive (endless, for older children): a long seeded course per world that gets harder, fuel cans further apart,
   the personal best as a flag on the road (S.garage.best).
   Garage: vehicles (VEH) and four upgrades (engine, tyres, suspension, fuel tank; 5 levels) bought with bolts earned by playing.
   Driving help (G-FEEL1, a dial of 4 levels in place of the old Easy driving switch; HC_AS, Grown-ups picks Auto or a level, the
   menu switch turns it on (Auto) or off): levels the car in the air, eases the gas when the nose lifts, softer landings, balloons
   that float the car over gaps, a car tipping over set back on its wheels. A flip or an empty tank restarts at the last checkpoint:
   no lives, nothing lost. G-FEEL1 missions need a decision, never just the gas: the hidden star sits low under a jump (ease off
   before it), the lookout sign wants a stop (brake and wait); time targets come from a careful bot's drive. Colours are tokens
   (hcC: --ill-* roles, --sc-* skies); no shake in calm mode or with reduced motion.
   The simulation (hcNew / hcStep) runs without the page, so tools/test.js drives every stage with bots.
   G-HC3 (R-03 H1-H4, A1-A5): fixed steps that catch up after a slow frame (hcAdvance: no slow motion on a slow tablet); 4 ranges
   behind the road that fade into the sky and a foreground strip; a new distance road every day (hcSeed) and today's drive
   (hcDay: one open world, a twist, a gold flag at 250 m, +30 bolts the first time a day, no streak); a calm music loop per world
   (hcMusic); a buzz on a crash or a flip (hcBuzz); garage level 2 (HC_T2: rims, trails, toppers, open from 30 stars) and a
   "save for" line on the menu (hcSaveLine).
   HERO-HILL-PLAY (owner decision 2026-12-01) changed the rules above: the stars are the goal, three hidden stars and a target
   time; Gas tips the nose down in the air; fuel or (HERO-HILL-GAUGES) a broken truck can end a stage drive; help softens. Told in 62d-hill-play.js. */
/* truck sound pack */
const ENG={jeep:[46,'sawtooth',0],buggy:[64,'sawtooth',0],monster:[33,'sawtooth',5],bike:[82,'square',0],tractor:[28,'square',9],bus:[37,'sawtooth',3]};
const hs=()=>S.sound&&(S.hcSnd||0)<2;
const HSND={
  scale:[72,74,76,79,81,84,86,88,91,93],
  coin(H){if(!hs())return;const now=H.t;H.cs=(now-(H.csT||-9)<1.2)?(H.cs||0)+1:0;H.csT=now;const m=this.scale[Math.min(H.cs,9)],w=['triangle','sine','square'][(H.cs/4|0)%3];tone(NOTE(m),.07,0,w,.06);tone(NOTE(m+12),.1,.05,'sine',.04)},
  cp(k){if(!hs())return;const J=[[[72,0],[76,.1],[79,.2],[84,.3]],[[67,0],[72,.12],[79,.24],[76,.36],[84,.48]],[[84,0],[79,.08],[84,.16],[88,.3]],[[60,0],[64,.1],[67,.2],[72,.3],[76,.4],[79,.5]],[[76,0],[74,.1],[76,.2],[81,.32]]];
    J[(k||0)%J.length].forEach(([m,t])=>tone(NOTE(m),.18,t,'triangle',.06));noise(.3,.3,.03,3000,8000)},
  fuel(){if(!hs())return;for(let i=0;i<5;i++)tone(300+i*90,.07,i*.07,'sine',.08,200);tone(900,.15,.38,'triangle',.06)},
  crash(water){if(!hs())return;if(water){SFX.splash&&SFX.splash();return}noise(.35,0,.3,400,1500);tone(160,.25,0,'square',.1,60)},
  land(v){if(!hs())return;tone(80,.18,0,'sine',Math.min(.25,v/2500),35);noise(.12,0,Math.min(.15,v/4000),300,120)},
  trick(mult){if(!hs())return;const b=[72,76,79,84][Math.min(3,mult-1)];[0,4,7,12].forEach((d,i)=>tone(NOTE(b+d),.1,i*.06,'square',.05))},
  shift(){if(!hs())return;tone(220,.05,0,'square',.025,140)},
  balloon(){if(!hs())return;[67,71,74,79].forEach((m,i)=>tone(NOTE(m),.12,i*.07,'sine',.06))},
  star(){if(!hs())return;[79,83,86,91].forEach((m,i)=>tone(NOTE(m),.14,i*.08,'triangle',.07))}};
let HC=null;

/* ---- colours: tokens only. A role ('g', 'g2', 'k', 'w1') is --ill-<hue>[-n]; 'sc-sky' is --sc-sky ---- */
const HC_HUE={r:'red',o:'orange',y:'yellow',g:'green',c:'aqua',b:'blue',v:'purple',p:'pink',n:'brown',t:'tan',s:'skin',m:'cream',e:'grey',w:'white',k:'ink'};
const hcTok=role=>role.startsWith('sc-')?'--'+role:'--ill-'+HC_HUE[role[0]]+(role[1]?'-'+role[1]:'');
let HC_COL={};
function hcC(role){if(HC_COL[role])return HC_COL[role];let v='';try{const cs=getComputedStyle(document.documentElement);v=cs.getPropertyValue?cs.getPropertyValue(hcTok(role)).trim():''}catch(e){}return v?(HC_COL[role]=v):''}
// a token with alpha (canvas): '#RRGGBB' -> 'rgba(r,g,b,a)'
function hcA(role,a){const c=hcC(role);if(!/^#[0-9a-f]{6}$/i.test(c))return c;const n=parseInt(c.slice(1),16);return`rgba(${n>>16},${(n>>8)&255},${n&255},${a})`}

/* ---- worlds and stages ----
   per world: g gravity (px/s^2), soft (the world's soft ground), pit (what a gap holds), sky (two --sc-* tokens), top/top2 (road),
   dirt/dirt2, far/far2/mid (background layers), prop (roadside things), water (the fill of gaps, fords, under bridges). fix v194: the
   meadow's far ranges blue hills behind green ones (b1 was the sky's own tone, so its caps floated; c2 read as a flat wall), no snow caps */
const HCW=[
  {id:'meadow',n:'Green Meadow',g:620,soft:'mud',pit:'water',sky:['sc-sky','sc-sky-1'],top:'g',top2:'g2',dirt:'n',dirt2:'n2',far:'g2',far2:'b',mid:'g1',water:'c',prop:'tree',snowcap:0},
  {id:'desert',n:'Sunny Desert',g:620,soft:'sand',pit:'water',sky:['sc-dusk','sc-sun'],top:'y',top2:'y2',dirt:'o2',dirt2:'o3',far:'o2',far2:'o3',mid:'t',water:'c',prop:'cactus'},
  {id:'jungle',n:'Jungle River',g:620,soft:'mud',pit:'water',sky:['sc-mint','sc-green'],top:'g2',top2:'g3',dirt:'n2',dirt2:'n3',far:'g3',far2:'g2',mid:'g2',water:'c2',prop:'palm'},
  {id:'snow',n:'Snowy Peaks',g:620,soft:'ice',pit:'water',sky:['sc-blue','sc-sky-1'],top:'w',top2:'w2',dirt:'e2',dirt2:'e3',far:'e2',far2:'e3',mid:'w2',water:'b1',prop:'pine',snowcap:1},
  {id:'volcano',n:'Volcano Island',g:620,soft:'ash',pit:'lava',sky:['sc-rose','sc-peach'],top:'e3',top2:'k2',dirt:'k2',dirt2:'k',far:'r3',far2:'k2',mid:'n3',water:'o',prop:'deadtree'},
  {id:'moon',n:'The Moon',g:250,soft:null,pit:'crater',sky:['sc-night','sc-night-1'],top:'e1',top2:'e',dirt:'e2',dirt2:'e3',far:'b3',far2:'k2',mid:'e3',water:'k2',prop:'antenna',space:1},
  {id:'city',n:'Junk City',g:620,soft:'oil',pit:'water',sky:['sc-lilac','sc-candy'],top:'e',top2:'e2',dirt:'e3',dirt2:'k2',far:'v2',far2:'v3',mid:'v3',water:'c',prop:'lamp',dist:1}];
const HC_NEED=[0,4,9,15,22,30]; // stars to open each stage world (the Moon: 30 of 75 before it)
const SOFT={mud:{grip:.38,drag:.996,c:'n3',c2:'n2',label:'MUD'},sand:{grip:.5,drag:.997,c:'y2',c2:'y3',label:'SAND'},ice:{grip:.22,drag:1,c:'c1',c2:'w',label:'ICE'},
  ash:{grip:.45,drag:.996,c:'e3',c2:'e',label:'ASH'},oil:{grip:.24,drag:1,c:'k',c2:'v3',label:'OIL'}};
// HERO-HILL-LONG (owner decision 2026-12-02, longer roads): a time mission is ['time', base road, 3rd grade, 4th-6th grade] (hcTg; the
// roads in 62e-hill-long.js), each from the skilled driver's race drive (its slowest at No, Little and Most help, plus 1 s and 3%)
// a stage: [id, name, goal, missions, weather, pieces]. goal: ['flag'] | ['coins', n] | ['cargo', crates]. missions: [kind, n]:
// bolts n (in one run), time s (reach the flag in s), flips n, air n (big airs), nocrash (no restarts), crates (all crates), star (the hidden star),
// stop (G-FEEL1: stop at the lookout, piece L). A hidden star for the star mission sits low in a dip just past a jump (ease off to drop onto it).
// weather: day | dusk | night | rain | snow | ash | dust. Pieces (metres; 1 m = 20 px), see hcCourse.
// HERO2 (owner decision 2026-12-01: "yes add the choice"): First Hills has one moment that needs a choice, the big jump after its
// first checkpoint (pieces E k3.5 d12,3). Held all the way, the gas spins the starter car onto its back in the air; letting go of
// the gas for the jump lands it on its wheels; with driving help (Some or Most, what Auto gives the youngest) the car levels itself
// and a held gas still wins. E marks the jump for the child: a road sign with the gas pedal crossed out, yellow stripes up the
// ramp, and the gas pedal's own ring while the car is on them (hcEaseAt). A flip starts again at the checkpoint 10 m before the ramp.
const HC_ST=[
  [['m1','First Hills',['flag'],[['star'],['time',14,18,19]],'day','f12 $5 h30,2.5 f4 S1.6 f6 c E f18 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 $5 f12 h36,3.5 f12 L6 f8 c w48,1,4 $8 f6 F h44,5.2 $5 f8 k3 $4 f16 v26,2 $4 f12'],
   ['m2','Muddy Puddles',['flag'],[['star'],['time',14,16,18]],'day','f12 m18 $5 f20 G k3.5 f4 S5.2 f20 c f6 k3 $4 f18 m16 v30,2 $6 f12 L5 f10 u22,4 $5 f8 k3 f16 d26,4 c m14 $5 f8 F E f18 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 $6 f12'],
   ['m3','Over the Pond',['flag'],[['star'],['time',16,19,21]],'day','f12 $5 h30,3 f8 b26 $8 f10 c o16 $4 f10 G k3 f4 F4.2 f24 A f2 p4 $4 f12 h40,5 $6 f12 L5 f6 c E f18 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f8 k3.5 f4 S5.2 f20 $5 f10'],
   ['m4','Farm Delivery',['cargo',3],[['star'],['time',17,21,23]],'dusk','f14 $5 h40,3 f10 c w44,1,3 $6 E f18 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 f6 b22 $5 f8 h44,4 c F f12 L6 f12 v36,2.5 $6 f10 G k3 f4 S4.2 f18 u22,3 $5 f16'],
   ['m5','Rolling Rollers',['coins',30],[['star'],['time',18,19,23]],'day','f12 $8 w60,1.6,4 $8 c E f18 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 $5 f5 w60,2,4 $8 f8 c G k3.5 f4 S5.2 f20 F h50,5 $6 f12 L5 f8 A f2 p5 $5 f12 w50,1.4,4 $8 f12']],
  [['d1','Dune Sea',['flag'],[['star'],['time',25,30,33]],'day','f12 m24 $5 h50,5 $6 f8 k3 f4 S4.2 f18 h60,6 c m18 $6 f12 L5 f8 w60,2,3 F $6 h50,5 $5 E f18 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 m16 $5 f14'],
   ['d2','Cactus Canyon',['flag'],[['star'],['time',21,25,31]],'day','f12 r3 f10 $5 u26,5 f8 k3.5 f4 S5.2 f20 r2 $4 d26,5 c F $6 f10 k3 d3,1.5 S0.5 d2,1 f1 u5,2.5 f5 r3 $6 h44,4 f12 L5 f8 r2 $5 f14'],
   ['d3','Oasis Jumps',['flag'],[['star'],['time',24,29,33]],'dust','f6 L5 f6 $5 h32,3 f8 k3 $4 f20 c o18 $5 f12 k4.5 f4 S5.8 f34 F A f2 p6 $4 f12 c $6 h50,5 f10 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f12 k3 $4 f22'],
   ['d4','Camel Post',['cargo',2],[['star'],['time',25,30,39]],'dusk','f14 m16 $5 h44,4 f10 c w50,1.4,3 $6 f8 r2 f14 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 f6 b24 $5 c F h56,5 $6 f12 L6 f10 m20 v40,3 $5 f8 k3 f4 S4.2 f18'],
   ['d5','Starry Dunes',['coins',30],[['star'],['time',26,31,34]],'night','f12 $6 h46,4 $6 f8 w56,1.8,3 $8 c f10 k3 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 $5 f7 h60,6 $6 F f12 c L5 f6 w60,2,4 $8 f8 k3.5 f4 S5.2 f20 A f2 p5 $5 f12 $6 f8']],
  [['j1','River Fords',['flag'],[['star'],['time',30,37,41]],'day','f12 $5 o14 f10 h40,4 $6 c o20 $5 f8 k3 f4 S4.2 f18 m20 h36,3.5 $5 f8 F o16 $5 f12 L5 f10 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 w44,1.4,3 $6 f14'],
   ['j2','Log Bridges',['flag'],[['star'],['time',30,38,41]],'rain','f12 $5 b20 f10 h40,4 c $6 b30 $6 f12 L5 f8 o14 $4 f14 k3.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f7 c F b24 $6 f10 k3 f4 S4.2 f18 h44,4.5 $5 f14'],
   ['j3','Monkey Hills',['coins',30],[['star'],['time',31,40,44]],'day','f12 $8 w70,2.4,4 $8 f8 c h60,7 $6 f8 F w70,2.6,4 $8 c f10 k3.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 $5 f12 L5 f6 k3.5 f4 S5.2 f20 w60,2,4 $8 f14'],
   ['j4','Banana Run',['cargo',3],[['star'],['time',36,44,49]],'dusk','f14 $5 m16 h40,3.5 f10 c o16 $5 f8 k3 f4 S4.2 f18 w50,1.2,4 $6 c F b26 $5 f10 u24,4 m14 $5 f12 L5 f10 d24,4 f10 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 f12'],
   ['j5','Waterfall Climb',['flag'],[['star'],['time',33,39,43]],'rain','f12 $5 u30,6 f8 $5 u30,6 f6 c $6 h40,4 f8 F A f2 p6 $4 f12 c u34,7 $5 f10 k3 f4 S4.2 f18 d40,8 $6 f14 L5 f8 o16 $5 f10 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f12']],
  [['s1','Icy Slopes',['flag'],[['star'],['time',34,41,47]],'snow','f12 i14 $5 h40,4 f10 i20 $6 f8 k3 f4 S4.2 f18 c w50,1.2,3 $6 i16 f10 F h44,4.5 $5 f14 L5 f8 i22 $5 f10 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f12'],
   ['s2','Frozen Lake',['flag'],[['star'],['time',41,48,53]],'day','f12 $5 i40 f32 L5 f8 c $6 h40,4 f8 b20 $4 f6 i30 F f24 k3.5 f4 S5.2 f20 $6 c f6 k3 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f7 i20 h36,3 $5 f14'],
   ['s3','Snowball Jumps',['coins',30],[['star'],['time',37,47,53]],'day','f12 $5 k3.5 $5 f18 k3 f4 S4.2 f18 c h44,4 F $6 f10 k4.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 $6 f13 c w50,1.6,3 $8 f12 L5 f6 k4 $5 f18 h40,4 $6 f14'],
   ['s4','Mountain Post',['cargo',3],[['star'],['time',38,47,53]],'snow','f14 $5 u30,5 f10 i14 $5 c h40,4 f10 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 F w44,1.2,3 $6 c b24 $5 u30,5 f8 L5 f10 i16 d30,5 $6 f8 k3 f4 S4.2 f18'],
   ['s5','Northern Lights',['flag'],[['star'],['time',39,46,50]],'night','f12 $5 h44,4 i16 f10 c $6 o14 f8 k3.5 f4 S5.2 f20 A f2 p5 $4 f12 F w50,1.6,3 $6 c f10 k3 d3,1.5 S0.5 d2,1 f1 u5,2.5 f7 i20 f14 L5 f6 h50,5 $6 f14']],
  [['v1','Ash Road',['flag'],[['star'],['time',47,55,59]],'ash','f12 m20 $5 h44,4.5 f8 r3 $5 c m24 $6 f6 k3 f4 S4.2 f18 w50,1.6,3 F f8 h50,5 $5 r2 f14 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f6 m14 $5 f12 L5 f10'],
   ['v2','Lava Leaps',['flag'],[['star'],['time',43,51,56]],'day','f12 $5 h30,3 f10 L5 f8 A f2 p5 $4 f12 c $5 h40,4 f10 k3.5 f4 S5.2 f20 F c A f2 p6 $4 f22 k3 d3,1.5 S0.5 d2,1 f1 u5,2.5 f20 A f2 p5 $4 f10 h40,4 $5 f14'],
   ['v3','Rumble Rocks',['coins',28],[['star'],['time',45,53,59]],'day','f12 r4 $5 f8 h40,4 $6 c r3 f10 k3 f4 S4.2 $5 f18 F r4 $6 c w60,2,4 $8 f12 L5 f8 k2.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 r3 $5 f14'],
   ['v4','Hot Delivery',['cargo',2],[['star'],['time',49,58,66]],'dusk','f14 $5 m16 h44,4 f10 c b26 $5 f8 r2 F f12 k2.5 d3,1.5 S0.5 d2,1 f1 u5,2.5 u30,5 $5 c d30,5 m18 f12 L5 f10 k3 f4 S4.2 f18 b20 $5 f16'],
   ['v5','Crater Rim',['flag'],[['star'],['time',44,51,59]],'ash','f12 $5 u36,7 f8 $5 h40,4 c A f2 p6 $4 f12 F u40,8 $6 f10 k3.5 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f9 c f8 L5 f6 d40,8 r3 $5 f10 k3.5 f4 S5.2 f20 w50,1.8,3 $6 f14']],
  [['o1','Moon Walk',['flag'],[['star'],['time',47,57,65]],'day','f12 $5 h50,4 $5 f10 k3 f12 S8 f30 w60,2,3 $6 c F h60,6 $6 f18 L5 f10 r3 $5 f18 k3 f1 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f14'],
   ['o2','Crater Hops',['flag'],[['star'],['time',51,63,68]],'day','f12 $5 f6 p6 $4 f14 c h50,5 $5 p7 $4 f24 L5 f12 F c k3 f1 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f24 k3 f12 S8 f36 p6 $4 f20'],
   ['o3','Space Rocks',['coins',25],[['star'],['time',57,66,74]],'day','f6 L5 f6 r3 $5 f10 k3 f12 S8 $6 f30 c w70,2.4,3 $8 F r4 $5 c k4 $6 f34 h60,6 $6 f18 k3 f1 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f14'],
   ['o4','Moon Base Post',['cargo',3],[['star'],['time',50,60,67]],'day','f14 $5 h50,4 f8 L5 f10 c f8 k3 f12 S8 f30 p6 $4 f14 r3 F $5 c w60,2,3 $6 f14 k3 f1 d3,1.5 S0.5 d2,1 f1 u5,2.5 f32 p5 $4 f20'],
   ['o5','Earthrise',['flag'],[['star'],['time',52,63,72]],'day','f24 $5 k3 f12 S8 $5 f30 c h60,7 $6 p7 $4 f14 F c u40,7 $5 f12 k3 f1 d3,1.5 S0.5 d2,1 F0.6 f1 u5,2.5 f16 c f8 L5 f6 d40,7 p6 $4 f10 w50,2,3 $6 f14']]];
const HC_SPW=5; // stages per world
const hcStage=id=>{for(let w=0;w<HC_ST.length;w++){const i=HC_ST[w].findIndex(s=>s[0]==id);if(i>=0)return{w,i,s:HC_ST[w][i]}}return null};

/* ---- vehicles, upgrades, paint ---- */
const VEH={jeep:{n:'Trail Truck',cost:0,R:20,L:74,acc:1,maxV:1,grip:1,lift:1,d:'All-around starter'},
  buggy:{n:'Dune Buggy',cost:250,R:17,L:70,acc:1.18,maxV:1.22,grip:.92,lift:1.2,d:'Super fast, tips up easily'},
  monster:{n:'Monster Truck',cost:500,R:27,L:84,acc:.96,maxV:.95,grip:1.3,lift:.82,d:'Huge tyres that climb anything'},
  bike:{n:'Dirt Bike',cost:350,R:18,L:58,acc:1.3,maxV:1.18,grip:.95,lift:1.55,d:'Wheelie machine, flips easily'},
  tractor:{n:'Tractor',cost:300,R:25,L:72,acc:.9,maxV:.78,grip:1.65,lift:.7,d:'Slow, but climbs walls'},
  bus:{n:'School Bus',cost:450,R:21,L:112,acc:.86,maxV:.92,grip:1.1,lift:.5,d:'Long and steady, hard to flip'}};
// [id, name, icon, what it does]
const UPG=[['engine','Engine','bolt','More speed and power'],['tires','Tyres','circle','Grip on hills, mud, sand and ice'],['susp','Suspension','wave','Softer landings: crates stay on, fewer bounces'],['tank','Fuel tank','drop','Drive farther on one tank']];
const UPCOST=[30,60,110,180,280];
// paint: [role, name, bolts]; old saves keep their colour (HC_OLDPAINT maps the old raw colours to roles)
const PAINTS=[['r','Red',0],['b','Blue',20],['g','Green',20],['o','Orange',20],['p','Pink',30],['v','Purple',30],['k2','Black',40],['y','Gold',60]];
// G-HC3 (R-03 A2): garage level 2, shown with its prices from the start and open from HC_T2_NEED stars: rims, trails behind the
// car and toppers on a pole. Fixed prices, nothing random, nothing that drives better (looks only). [id, kind, name, bolts]
const HC_T2=[['gold','rim','Gold rims',250],['spoke','rim','Spoke rims',400],['starrim','rim','Star rims',550],['rainbow','rim','Rainbow rims',700],
  ['sparkle','trail','Sparkle trail',350],['bubble','trail','Bubble trail',500],['confetti','trail','Confetti trail',700],['rainbowt','trail','Rainbow trail',900],
  ['pennant','top','Pennant',300],['checker','top','Checkered flag',450],['goldstar','top','Gold star',600],['sock','top','Wind sock',800]];
const HC_T2K=['rim','trail','top'],HC_T2N={rim:'Rims',trail:'Trails',top:'Toppers'},HC_T2_NEED=30;
const HC_OLDPAINT={ef4444:'r','3b82f6':'b','22c55e':'g',f59e0b:'o',ec4899:'p',a855f7:'v','111827':'k2',facc15:'y'};
// the numbers an upgrade sets (also used by the garage lines and tools/test.js)
function hcSpec(vk,up){const V=VEH[vk]||VEH.jeep,u=Object.assign({engine:0,tires:0,susp:0,tank:0},up);
  return{R:V.R,L:V.L,acc:(820+u.engine*150)*V.acc,maxV:(420+u.engine*75)*V.maxV,grip:(.9+u.tires*.12)*V.grip,tireUp:u.tires,lift:(5+u.engine*.12)*V.lift,
    susp:u.susp,drop:640+u.susp*110,tankSec:17+u.tank*9,tankSt:HC_TANK*(1+u.tank*.12)}}

/* ---- the save: S.garage (by id with defaults; old saves keep bolts, bests, vehicles, upgrades, paint) ---- */
const HC_OLDNEED={desert:300,snow:600,jungle:450,volcano:750,city:1050,moon:900}; // the old free-drive unlocks (kept: nothing that was open closes)
function garageS(){const g=S.garage||(S.garage={});
  if(!(g.bolts>=0))g.bolts=Math.max(0,Math.floor(+g.bolts||0));
  if(!g.up||typeof g.up!='object')g.up={};for(const [k] of UPG)g.up[k]=Math.max(0,Math.min(5,Math.floor(+g.up[k]||0)));
  if(!g.best||typeof g.best!='object')g.best={};for(const W of HCW)g.best[W.id]=Math.max(0,Math.floor(+g.best[W.id]||0));
  if(!g.vehs||typeof g.vehs!='object')g.vehs={};g.vehs.jeep=1;if(!VEH[g.veh]||!g.vehs[g.veh])g.veh='jeep';
  if(typeof g.paint=='string'&&g.paint[0]=='#')g.paint=HC_OLDPAINT[g.paint.slice(1).toLowerCase()]||'r';
  if(!g.paints||typeof g.paints!='object')g.paints={};
  for(const k of Object.keys(g.paints))if(k[0]=='#'){const r=HC_OLDPAINT[k.slice(1).toLowerCase()];if(r)g.paints[r]=1;delete g.paints[k]}
  g.paints.r=1;if(!PAINTS.some(p=>p[0]==g.paint)||!g.paints[g.paint])g.paint='r';
  if(!g.st||typeof g.st!='object')g.st={};for(const k of Object.keys(g.st)){const v=Math.floor(+g.st[k]||0)&7;if(!hcStage(k)||!v)delete g.st[k];else g.st[k]=v}
  // HERO-HILL-PLAY: an older save keeps each first star and its star count as a key (os); sv 2: the new stars (62d-hill-play.js)
  if(g.sv!==2){let n=0;for(const k of Object.keys(g.st)){n+=hcBits(g.st[k]);g.st[k]=1}if(n>0)g.os=Math.max(g.os>0?Math.floor(g.os):0,n);g.sv=2}
  if(g.os!=null&&!(g.os>=1&&g.os<=90&&Number.isInteger(g.os)))delete g.os;
  // HERO-HILL-LONG (owner decision 2026-12-02, longer roads): bests and ghosts per length variant (hcBk: 'd1', 'd1~1', 'd1~2'); the
  // roads after Green Meadow grew, so their older bests and ghosts go once (rv 1); a ghost holds up to 400 samples
  for(const f of['bt','gh']){if(!g[f]||typeof g[f]!='object'||Array.isArray(g[f]))g[f]={};for(const k of Object.keys(g[f])){const v=g[f][k],q=/^([a-z]\d)(~[12])?$/.exec(k),t=q&&hcStage(q[1]);if(!t||(g.rv!==1&&t.w>0)||(f=='bt'?!(v>0&&v<1e4):typeof v!='string'||v.length>2000||v.length%5))delete g[f][k]}}g.rv=1;
  // old missions (v155 and before): a mission done but not claimed pays its bolts once; missions are per stage now
  if(Array.isArray(g.missions)){for(const m of g.missions)if(m&&m.done&&m.r>0)g.bolts+=Math.floor(m.r);g.missions=[]}
  if(g.easy!==true&&g.easy!==false)delete g.easy;
  // G-FEEL1: driving help ('auto' or 0-3), Auto's step up (0-3) and the struggle count on one stage
  if(g.as!=='auto'&&!(g.as===0||g.as===1||g.as===2||g.as===3))delete g.as;
  if(g.asu!=null&&!(g.asu===1||g.asu===2||g.asu===3))delete g.asu;
  if(g.asf!=null&&!(g.asf&&typeof g.asf=='object'&&(hcStage(g.asf.s)||/^hb\d$/.test(g.asf.s))&&g.asf.n>=1&&g.asf.n<HC_AS_RS&&Number.isInteger(g.asf.n)))delete g.asf;
  // G-HC3: garage level 2 (own2 {itemId: 1}; rim, trail, top: the item in use or '') and day (the date today's drive paid its bonus)
  if(!g.own2||typeof g.own2!='object'||Array.isArray(g.own2))g.own2={};
  for(const k of Object.keys(g.own2))if(!HC_T2.some(t=>t[0]==k))delete g.own2[k];
  for(const kind of HC_T2K){const v=g[kind];if(typeof v!='string'||(v&&!(g.own2[v]&&HC_T2.some(t=>t[0]==v&&t[1]==kind))))g[kind]=''}
  if(typeof g.day!='string')delete g.day;
  // G-MOVES: hop (1 once the Hop's card was seen), bs (the rival runs: {worldId: {n: runs not won, w: wins}})
  if(g.hop!==1)delete g.hop;
  // owner approval 2026-12-02: pw {spin|bump|tow: 1-3}, how often the knock's words were shown (62d-hill-play.js hcPwSay)
  if(g.pw!=null){if(typeof g.pw!='object'||Array.isArray(g.pw))delete g.pw;else for(const k of Object.keys(g.pw))if(!/^(spin|bump|tow)$/.test(k)||!(g.pw[k]>=1&&g.pw[k]<=3&&Number.isInteger(g.pw[k])))delete g.pw[k]}
  g.bs=GH.bossRec(g.bs,k=>HC_BOSS.some((_,w)=>HCW[w].id===k));
  return g}
const hcBits=n=>(n&1)+(n>>1&1)+(n>>2&1);
// HERO-HILL-LONG: a drive's key for bests and ghosts (its length variant), a time mission's target for a variant (the child's own)
const hcBk=H=>H.st[0]+(H.gv?'~'+H.gv:''),hcTg=(m,gv=typeof hcGv=='function'?hcGv():0)=>m[1+gv]||m[1];
const hcStars=id=>hcBits((garageS().st[id])||0);
const hcWStars=w=>HC_ST[w].reduce((a,s)=>a+hcStars(s[0]),0);
const hcTot=()=>HC_ST.reduce((a,_,w)=>a+hcWStars(w),0);
const hcMax=()=>HC_ST.length*HC_SPW*3;
// what opens worlds, the Hop and garage level 2: the stars won, or the stars an older save had (never fewer than it had)
const hcKey=()=>Math.max(hcTot(),garageS().os||0);
// a world was open in an old save: old level stars there, or its old free-drive distance reached
function hcOldOpen(id){const g=garageS(),lv=g.lv&&g.lv[id];if(Array.isArray(lv)&&lv.some(v=>v>0))return true;const n=HC_OLDNEED[id];return n?Math.max(0,...HCW.map(W=>g.best[W.id]||0))>=n:false}
function hcWOpen(w){if(w==0)return true;const W=HCW[w];if(!W)return false;if(W.dist)return hcWOpen(4);return hcKey()>=HC_NEED[w]||hcOldOpen(W.id)||HC_ST[w].some(s=>hcStars(s[0])>0)}
function hcSOpen(w,i){return hcWOpen(w)&&(i==0||hcStars(HC_ST[w][i-1][0])>0||hcStars(HC_ST[w][i][0])>0)}
/* ---- G-FEEL1: driving help, a dial of 4 levels (HC_AS) in place of the old Easy driving switch. 3 is the old Easy driving, 0 the
   old Easy off. Per level: air (how hard the pedals spin the car in the air), lift (how hard the gas lifts the nose), lvl (the
   car turns itself level in the air; free: more of that while no pedal is held, so Little help rewards letting go in the air),
   wh (a wheelie is eased down), tc (traction control: the gas eases when the nose lifts), soft (crates stay on after a harder
   landing, px/s), ball (balloons float the car over gaps), save (a car tipping onto its back or side, not its roof, is set back
   on its wheels, this many times between checkpoints; not a restart).
   The grown-ups choice (S.garage.as): 'auto' (the default) or a fixed level. Old saves: Easy driving on is Most help (3), off is No
   help (0), never set is Auto (hcAsPick; the old easy field is kept as it was). Auto starts from the grade (hcAsBase), steps down by
   one for each world with HC_AS_DOWN stars or more, and steps up by one (S.garage.asu, at most 3) after HC_AS_CR crashes between two
   checkpoints in a drive or after HC_AS_RS struggling drives in a row on a stage (quit without the flag, or 3 crashes or more,
   S.garage.asf {s: stage id, n}); a clean win (at most one restart) steps it back down by one. ---- */
// HERO-HILL-FAIL (owner decision 2026-12-02): wait, lg, look and the fuel rules: 62d-hill-play.js
const HC_AS=[{air:1,lift:1,lvl:0,free:0,band:0,wh:0,tc:0,soft:0,ball:0,save:0,burn:1,airb:3.5,rough:1},
  {air:1,lift:1,lvl:0,free:.1,wait:.3,lg:4,look:.3,band:.3,wh:0,tc:0,soft:60,ball:0,save:1,burn:.95,airb:3,rough:1},
  {air:.95,lift:.85,lvl:0,free:.15,wait:.3,lg:6,look:.3,band:.25,wh:.01,tc:.5,soft:130,ball:1,save:1,burn:.9,airb:3,rough:.9},
  {air:.9,lift:.6,lvl:0,free:.2,wait:.3,lg:7,look:.3,band:.2,wh:.02,tc:1,soft:200,ball:1,save:1,burn:.85,airb:3,rough:.8}];
// HERO-HILL-PLAY (owner decision 2026-12-01): the drive needs skill; the rules these numbers set are told in 62d-hill-play.js
const HC_TIP=-1,HC_FLAT=.2,HC_ROUGH=.35,HC_WOB=.5,HC_BOOST=1.4,HC_BV=1.5,HC_BA=1.8,HC_LAND_AIR=.3,HC_TANK=10,HC_VMAX=1100,HC_GH_DT=.15,HC_NEW_WORDS=true; // HC_NEW_WORDS: the sentences of HERO-HILL-PLAY, on (owner approval 2026-12-02)
const HC_AS_DOWN=9,HC_AS_CR=3,HC_AS_RS=2;
const hcAsN=v=>Math.max(0,Math.min(3,Math.round(+v||0)));
// the grown-ups choice: 'auto' or 0-3
const hcAsPick=()=>{const g=garageS();return g.as!=null?g.as:g.easy===true?3:g.easy===false?0:'auto'};
// Auto's start: Most help for Pre-K to 2nd grade, Little help for 3rd, none from 4th
const hcAsBase=()=>{const gr=S.grade==null?0:+S.grade;return gr<=2?3:gr==3?1:0};
const hcAsAuto=()=>hcAsN(hcAsBase()-HC_ST.reduce((a,_,w)=>a+(hcWStars(w)>=HC_AS_DOWN),0)+(garageS().asu||0));
const hcAsLevel=()=>{const p=hcAsPick();return p=='auto'?hcAsAuto():p};
// any help on (the menu's switch; the old name kept)
const hcEasy=()=>hcAsLevel()>0;
// after a stage drive (won or quit): Auto's step up after struggling drives in a row on one stage, or down after a clean win; the
// help a drive took on by itself (H.asUp) is kept too. Returns the new step (S.garage.asu).
function hcAsNote(H){const g=garageS();if(!H.st)return g.asu||0;if(typeof hcEzNote=='function')hcEzNote(H,g);const id=H.st[0],win=H.result=='win'&&!(H.boss&&H.boss.lost);
  let u=(g.asu||0)+(H.asUp||0);
  if(!win||H.crashes>=3){const n=g.asf&&g.asf.s==id?g.asf.n+1:1;if(n>=HC_AS_RS){u++;delete g.asf}else g.asf={s:id,n}}
  else{delete g.asf;if(H.crashes<=1&&!H.asUp)u--}
  if(H.auto){u=Math.max(0,Math.min(3,u));if(u)g.asu=u;else delete g.asu}else delete g.asf;
  return g.asu||0}
// the next thing to do: {w, i (stage or null), t (the line)}
function hcNextGoal(){
  for(let w=0;w<HC_ST.length;w++){if(!hcWOpen(w))continue;for(let i=0;i<HC_SPW;i++){const s=HC_ST[w][i];if(!hcStars(s[0]))return{w,i,t:`Finish ${s[1]} (${HCW[w].n}, stage ${i+1}): ${hcGoalText(s)}.`}}}
  const nw=HCW.findIndex((W,w)=>w<HC_ST.length&&!hcWOpen(w));
  const miss=()=>{for(let w=0;w<HC_ST.length;w++)if(hcWOpen(w))for(let i=0;i<HC_SPW;i++){const s=HC_ST[w][i],b=garageS().st[s[0]]||0;for(let k=0;k<2;k++)if(!(b>>(k+1)&1))return{w,i,s,k}}return null};
  const m=miss();
  if(nw>0){const need=HC_NEED[nw]-hcKey();return{w:m?m.w:0,i:m?m.i:null,t:`Win ${need} more star${need==1?'':'s'} to open ${HCW[nw].n}.`+(m?` Try this one: ${hcMisText(m.s[3][m.k])} on ${m.s[1]}.`:'')}}
  if(m)return{w:m.w,i:m.i,t:`Win every star: ${hcMisText(m.s[3][m.k])} on ${m.s[1]}.`};
  return{w:0,i:null,t:`Every star won! Try a distance drive and beat your best.`}}
const hcGoalText=s=>s[2][0]=='coins'?`collect ${s[2][1]} bolts and reach the flag`:s[2][0]=='cargo'?`carry ${s[2][1]} crates to the flag`:'reach the flag';
const hcMisText=m=>({bolts:`collect ${m[1]} bolts`,time:`reach the flag in ${hcTg(m)} seconds`,flips:m[1]>1?`do ${m[1]} flips`:'do a flip',air:m[1]>1?`get big air ${m[1]} times`:'get big air',perfect:m[1]>1?`land ${m[1]} jumps on both wheels`:'land a jump on both wheels',
  nocrash:'finish with no restarts',crates:'keep every crate on',star:'find the 3 hidden stars',stop:'stop at the lookout sign'})[m[0]]||'';
const HC_MIC={bolts:'nut',time:'timer',flips:'rotate',air:'arrow-up',perfect:'check-circle',nocrash:'heart',crates:'gift',star:'star',stop:'eye'};
const HC_GIC={flag:'go',coins:'nut',cargo:'gift'};
// G-HC3 (R-03 A2): garage level 2 opens with stars; the next thing to save for (the cheapest thing not bought yet: a vehicle, an
// upgrade level, paint, then level 2), {name, cost} or {lock: true} when only the closed level 2 is left, or null when all is bought
const hcT2Open=()=>hcKey()>=HC_T2_NEED;
function hcSaveFor(){const g=garageS(),all=[];
  for(const [k,V] of Object.entries(VEH))if(!g.vehs[k])all.push({name:'the '+V.n,cost:V.cost});
  for(const [k,n] of UPG)if(g.up[k]<5)all.push({name:`${n} level ${g.up[k]+1}`,cost:UPCOST[g.up[k]]});
  for(const [c,n,cost] of PAINTS)if(!g.paints[c])all.push({name:n+' paint',cost});
  const t2=hcT2Open();if(t2)for(const [id,,n,cost] of HC_T2)if(!g.own2[id])all.push({name:n,cost});
  if(!all.length)return t2?null:{lock:true};
  return all.sort((a,b)=>a.cost-b.cost)[0]}
function hcSaveLine(){const s=hcSaveFor(),b=garageS().bolts;
  if(!s)return'Everything in the garage is yours!';
  if(s.lock)return`Garage level 2 opens at ${HC_T2_NEED} stars: rims, trails and toppers (you have ${hcKey()}).`;
  return b>=s.cost?`You can buy ${s.name} in the garage now (${s.cost} bolts)!`:`Save for ${s.name}: ${s.cost} bolts, ${s.cost-b} more to go.`}

/* ---- G-HC3 (R-03 H4, A5): today's drive and the daily road. From the date (the same all day, another tomorrow): the distance
   drives get a new road each day (a seed from the date), and today's drive is one open world with a twist and a gold flag to
   reach; the first time it is reached each day it pays HC_DAY_BONUS bolts. A missed day loses nothing; there is no streak.
   The stages stay exactly as they are. */
const HC_DAY_BONUS=30,HC_DAY_M=250;
// twists: [id, label, weather or null]; float = low gravity, jumps = more ramps and gaps, bolts = twice the bolts, fuel = more cans
const HC_TW=[['jumps','Jump day: more ramps and gaps',null],['bolts','Bolt rain: twice the bolts on the road',null],['float','Floaty day: the car is light as a feather',null],
  ['fuel','Fuel party: lots of fuel cans',null],['night','A night drive with headlights','night'],['rain','A drive in the rain','rain'],['dusk','A sunset drive','dusk']];
const hcHash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h};
// the daily road's seed for a world (1 .. 999983)
const hcSeed=(wi,key=today())=>hcHash('hillroad'+key+'/'+wi)%999983+1;
// today's drive: {key, wi, tw (twist id), label, wx, seed, goal (metres), done (bonus paid today)}
function hcDay(key=today()){const h=hcHash('hillday'+key),open=HCW.map((_,w)=>w).filter(w=>hcWOpen(w)),wi=open[h%open.length],W=HCW[wi];
  let t=HC_TW[(h>>>8)%HC_TW.length];
  // weathers that fit the world: no night or rain on the Moon (it is always night there), dust in the desert, ash on the volcano
  if(W.space&&t[2])t=HC_TW[0];
  let wx=t[2],label=t[1];
  if(wx=='rain'&&W.id=='desert'){wx='dust';label='A drive in a dust storm'}else if(wx=='rain'&&W.id=='volcano'){wx='ash';label='A drive in falling ash'}else if(wx=='rain'&&W.id=='snow'){wx='snow';label='A drive in the snow'}
  return{key,wi,tw:t[0],label,wx,seed:hcSeed(wi,key),goal:HC_DAY_M,done:garageS().day===key}}
// pays the bonus once a day when the run reached the gold flag; returns the bolts paid (0 or HC_DAY_BONUS)
function hcDayPay(H){const g=garageS();if(!H.day||!H.dayHit||g.day===H.day.key)return 0;g.day=H.day.key;g.bolts+=HC_DAY_BONUS;return HC_DAY_BONUS}

/* ---- G-MOVES (v188): a new move, the Hop, and a boss per world, the rival run ----
   Hop (opens with HC_HOP_NEED stars): a big button above Gas; with a wheel on the ground both wheels jump up at once (about 4 m high
   in every world: the Moon's low gravity gets a softer push), at most once in HC_HOP_CD s. It helps over rocks, logs and gaps;
   no stage needs it. Space or H on a keyboard. The move card shows once on the menu (S.garage.hop = 1 once seen).
   Rival run (opens when the world's stage 5 has a star): a friendly rival drives the world's own road (stage 3 then stage 5, no
   lookout and no hidden star) at a steady pace and reaches the flag HC_BOSS[w][3] seconds after the start; each run that is not won
   gives the rival HC_BOSS_EASE more time (up to HC_BOSS_MAX runs): hcBossT. Reach the flag first to win; nothing is lost if the
   rival is first, the drive goes on to the flag and the card offers another try. A win pays bolts (more the first time) and puts a
   crown on the world. S.garage.bs {worldId: {n: runs not won, w: wins}}. */
const HC_HOP_NEED=5,HC_HOPV=330,HC_HOP_CD=.6;
const hcHopOpen=()=>hcKey()>=HC_HOP_NEED;
// [name, face, helmet colour, seconds to the flag on the first run (a little under a held-gas drive with Most help on the starter
// truck: the first run wants a clean drive, a hop or an upgrade; the next runs are won by holding Gas), line]
const HC_BOSS=[['Bramble','beaver','g',32,'Race me to the flag!'],['Sunny','cat','o',31.5,'Race me over the dunes!'],['Kiki','bird','b',34.5,'Catch me by the river!'],
  ['Pepper','penguin','c',29,'Race me in the snow!'],['Rocky','bear','r',31.5,'Can you beat me to the top?'],['Luna','owl','v',35.5,'Moon race! Ready?']];
const HC_BOSS_EASE=.15,HC_BOSS_MAX=6,HC_BOSS_PAY=[60,10]; // more time each run not won (share of the first), up to 6 runs; bolts: first win, again
const hcBossId=w=>HCW[w].id;
const hcBossOpen=w=>w<HC_ST.length&&hcWOpen(w)&&hcStars(HC_ST[w][HC_SPW-1][0])>0;
const hcBossRec=w=>garageS().bs[hcBossId(w)]||{n:0,w:0};
const hcBossT=(w,n)=>HC_BOSS[w][3]*(1+HC_BOSS_EASE*Math.min(HC_BOSS_MAX,Math.max(0,n|0)));
const hcBossSt=w=>{const strip=p=>p.replace(/(^|\s)[LS][\d.,]*(?=\s|$)/g,'');return['hb'+w,'Rival run',['flag'],[],HC_ST[w][2][4],strip(HC_ST[w][2][5])+' '+strip(HC_ST[w][HC_SPW-1][5]).replace(/^f12 /,'')]};
// where the rival is at time t: a steady pace from the start line to the flag in T seconds (after a half-second start).
// Review fix (v186): once the runs not won reach HC_BOSS_MAX the rival may not pass the child: it stays HC_BOSS_GAP px (about
// 3 m) behind the furthest the truck has got (H.maxX, which a crash never takes back), so it drives on at its pace until it
// catches up, then keeps just behind. hcStep works it out once a step (H.boss.x); the drawing and the progress bar read that.
const HC_BOSS_GAP=70;
const hcRivalX=(H,t=H.t)=>{const B=H.boss,C=H.C,x=60+(C.fin-60)*Math.min(1,Math.max(0,t-.5)/B.T);return B.n<HC_BOSS_MAX?x:Math.min(x,Math.max(60,Math.min(H.maxX-HC_BOSS_GAP,C.fin-20)))};
function hcHop(H,dt){if(!H.hop||H.crashT>0||H.hopT>0||!(H.w1.g||H.w2.g))return false;const v=HC_HOPV*Math.sqrt(HCW[H.wi].g*(H.gm||1)/620);
  for(const p of[H.w1,H.w2]){p.py=p.y-v*dt;p.g=false}H.hopT=HC_HOP_CD;H.hops++;if(H.ui){hcPop('Hop!');HSND.balloon()}return true}
function hcBossMenu(w){const B=HC_BOSS[w],r=hcBossRec(w);
  GH.boss({id:'hill',key:`${HCW[w].n}: rival run`,name:B[0],kind:B[1],hat:'helmet',hue:B[2],line:B[4],goal:`Reach the flag before ${B[0]} does.`,
    prize:`Win: plus ${HC_BOSS_PAY[0]} bolts the first time and a crown.`,won:r.w>0,tries:r.n,easier:`${B[0]} goes a little slower each time you try.`,
    go:`Race ${B[0]}!`,start:()=>hcStart(w,null,null,true),back:()=>{hcMW=w;garage()}})}
// a rival run's record and pay (the drive's own bolts too): won when the flag was reached before the rival; else one more run not won
function hcBossDone(H,why){const gs=garageS(),id=hcBossId(H.wi),r=gs.bs[id]||(gs.bs[id]={n:0,w:0}),won=why=='win'&&!H.boss.lost;
  const first=won&&!r.w,pay=won?HC_BOSS_PAY[first?0:1]:0;if(won)r.w++;else r.n=Math.min(999,r.n+1);gs.bolts+=H.bolts+pay;
  // review fix (v186): a rival run counts for Auto driving help like a stage drive (a run the rival won is a struggling drive), so
  // Auto steps the help up after lost runs; a run left in its first 8 s does not count (as in stopHC)
  if(!H.noted&&(won||why=='win'||H.t>=8)){H.noted=1;hcAsNote(H)}
  save();return{won,first,pay}}
function hcBossEnd(H,why){const w=H.wi,B=HC_BOSS[w],{won,first,pay}=hcBossDone(H,why);
  if(why=='quit'){stopHC();return hcLevels(w)}
  won?SFX.fanfare():SFX.chime();if(S.voice)say(won?`You beat ${B[0]}!`:why=='time'?`Game time is up! Let's learn and earn more!`:`${B[0]} won this time. Try again!`);
  const lines=won?[['crown',first?`A crown for ${esc(HCW[w].n)}!`:`You won again!`]]:why=='win'?[['heart',`${esc(B[0])} got there first. Nothing is lost!`],['go',`${esc(B[0])} will go a little slower next time.`]]:[['nut',`Your ${H.bolts} bolts are saved.`]];
  hcCard(H,{win:won,title:won?`You beat ${B[0]}!`:why=='time'?"Game time's up!":`${B[0]} won this time`,pic:GH.faceSVG(B[1],'helmet',B[2]),
    // a win after the rival was held back (review fix: it never reached the flag) shows its place, not a time it never drove
    stats:[[Math.round(H.t)+' s','your time','timer'],won&&H.t>H.boss.T+.5?['2nd',B[0]+"'s place",'go']:[Math.round(H.boss.T)+' s',B[0]+"'s time",'go'],['+'+(H.bolts+pay),'bolts','nut']],lines,
    btns:ptLeft()<=0?NAV.end3({next:'hcnext',home:'hchome'}):NAV.end3({again:'hcagain',home:'hchome'})})} // NAV-01: game time up, Next goes to Learn

/* ---- G-HC3 (R-03 A1): music while driving, a calm loop per world made with tone() (the Sky Hop and Star Rally way): only with
   Sound effects and Music on and the truck sounds not off, never in Calm mode; it waits while the drive waits (paused, the
   Pause sheet, hidden, over) and goes quiet under the voice (the shared duck). [melody (MIDI, 0 a rest), bass, step in s] */
const HC_TUNE={
  meadow:[[67,71,74,71,72,0,71,0,69,71,72,74,71,0,67,0],[43,48,50,48],.28],
  desert:[[69,0,72,74,76,74,72,0,69,72,74,0,72,69,67,0],[45,50,52,50],.3],
  jungle:[[64,67,69,0,71,69,67,64,0,67,69,71,72,0,71,0],[40,45,47,45],.26],
  snow:[[76,79,81,0,79,76,74,0,72,74,76,0,74,72,71,0],[48,43,45,43],.32],
  volcano:[[62,65,67,0,69,67,65,62,0,60,62,65,67,0,65,0],[38,41,43,41],.3],
  moon:[[72,0,79,0,76,0,74,72,0,67,0,72,74,0,76,0],[48,43,41,43],.36],
  city:[[69,72,0,74,76,0,74,72,69,0,67,69,72,0,74,0],[45,41,43,45],.25]};
const hcMusicOn=H=>!!(H&&S.sound&&S.music&&!S.calm&&(S.hcSnd||0)<2&&!H.paused&&!H.over&&!(typeof GH!='undefined'&&GH.held)&&!(typeof document!='undefined'&&document.hidden));
function hcMusic(H){const a=typeof AC!='undefined'&&AC;
  if(!hcMusicOn(H)||!a||a.state!='running'){H.mb=0;return}
  const [mel,bass,step]=HC_TUNE[H.w]||HC_TUNE.meadow;
  if(!H.mb||H.mb<a.currentTime)H.mb=a.currentTime+.05;
  while(H.mb<a.currentTime+.15){const i=H.mi=((H.mi||0)+1)%64,n=mel[i%16],t=H.mb-a.currentTime;
    if(n)tone(NOTE(n+(i>=32&&i%4==2?12:0)),step*1.5,t,'triangle',.022);
    if(i%4==0)tone(NOTE(bass[(i>>2)%4]),step*3.6,t,'sine',.032);
    H.mb+=step}}

/* ---- courses: a stage's pieces (or a seeded endless line of them) as heights every 10 px and lists of things ----
   f L flat | u L,H up (eased) | d L,H down | h L,H hill | v L,H dip | w L,H,N rollers | k H kicker jump | p W gap (with its lip)
   b W bridge | o W ford (shallow water) | r N rocks | m L soft ground (the world's mud, sand, ash) | i L ice (m and i do not move on)
   c checkpoint | $N bolts | F fuel can | A balloon (driving help) | S H the hidden star H m up | > boost pad | L W the lookout, a stop
   zone W m long on the road ahead (G-FEEL1: the stop mission). The finish follows the last piece. */
const HC_PX=20,HC_CC={};
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
const hcParse=s=>s.trim().split(/\s+/).map(t=>{const m=t.match(/^([a-zA-Z$>])([\d.,]*)$/);return m?[m[1],...(m[2]?m[2].split(',').map(Number):[])]:null}).filter(Boolean);
function hcCourse(st,wi,endless,ekey,gv){const key=endless?ekey||'E'+wi:st[0]+(gv?'~'+gv:'');if(HC_CC[key])return HC_CC[key];
  const W=HCW[wi],h=[0],C={key,w:wi,pits:[],fords:[],bridges:[],soft:[],rocks:[],kicks:[],cps:[60],coins:[],fuel:[],fuelH:[],balloons:[],stars:[],pads:[],looks:[],eases:[],gos:[],fin:null};let y=0;
  const X=()=>(h.length-1)*10,add=(n,f)=>{const y0=y;for(let i=1;i<=n;i++){y=f(i/n,y0);h.push(y)}y=h[h.length-1]};
  const cosE=t=>(1-Math.cos(Math.PI*t))/2;
  for(const [k,a=0,b=0,c=1] of hcParse(endless||st[5]+(typeof hcLong=='function'?' '+hcLong(st,wi,gv):''))){ // HERO-HILL-LONG: the added road (62e-hill-long.js)
   const n=Math.max(1,Math.round(a*2)),H=b*HC_PX;
    if(k=='f')add(n,(t,y0)=>y0);
    else if(k=='u')add(n,(t,y0)=>y0+H*cosE(t));
    else if(k=='d')add(n,(t,y0)=>y0-H*cosE(t));
    else if(k=='h')add(n,(t,y0)=>y0+H*(1-Math.cos(2*Math.PI*t))/2);
    else if(k=='v')add(n,(t,y0)=>y0-H*(1-Math.cos(2*Math.PI*t))/2);
    else if(k=='w')add(n,(t,y0)=>y0+H*(1-Math.cos(2*Math.PI*c*t))/2);
    else if(k=='k'){const y0=y,Hk=a*HC_PX;add(Math.round((a*2.4+2)*2),t=>y0+Hk*t*t);const x0=X();add(3,t=>y0+Hk*(1-t));C.kicks.push({x0,x1:X()});y=y0;h[h.length-1]=y0;for(const e of[C.eases[C.eases.length-1],C.gos[C.gos.length-1]])if(e&&e.x1==null)e.x1=x0}
    else if(k=='p'){const y0=y,D=W.pit=='crater'?190:150;add(16,t=>y0+64*(t*t+t)/2);const x0=X();add(Math.max(2,Math.round(a*2)),()=>y0-D);
      C.pits.push({x0,x1:X(),y:y0,d:D});h[h.length-1]=y0-D;y=y0;add(1,()=>y0);add(6,()=>y0)}
    else if(k=='b'){const x0=X();add(n,(t,y0)=>y0);C.bridges.push({x0,x1:X(),y})}
    else if(k=='o'){const x0=X(),L=a;add(n,(t,y0)=>y0-24*Math.min(1,cosE(Math.min(1,t*L/2.5)),cosE(Math.min(1,(1-t)*L/2.5))));C.fords.push({x0,x1:X(),y:y-7})}
    else if(k=='r'){for(let i=0;i<a;i++){const x0=X(),Hr=(.75+.3*((i*7+h.length)%3))*HC_PX;add(5,(t,y0)=>y0+Hr*Math.sin(Math.PI*t));C.rocks.push({x0,x1:X(),h:Hr,y});add(4,(t,y0)=>y0)}}
    else if(k=='m'||k=='i')C.soft.push({x0:X(),x1:X()+a*HC_PX,k:k=='i'?'ice':W.soft||'mud'});
    else if(k=='c')C.cps.push(X());
    else if(k=='$')for(let j=0;j<a;j++)C.coins.push({x:X()+j*32});
    else if(k=='F'){C.fuel.push(X());C.fuelH.push(a||0)}
    else if(k=='A')C.balloons.push(X());
    else if(k=='S')C.stars.push({x:X(),hm:a});
    else if(k=='>')C.pads.push(X())
    else if(k=='G')C.gos.push({x0:X(),x1:null}) // HERO-HILL-PLAY: the next jump (k) is one to take at full speed (a hidden star or a can hangs over it)
    else if(k=='E')C.eases.push({x0:X(),x1:null}) // HERO2: the next jump (k) is one to let go of the gas for; its ramp is the marked zone
    else if(k=='L')C.looks.push({x0:X(),x1:X()+(a||5)*HC_PX})}
  C.eases=C.eases.filter(e=>e.x1!=null);C.gos=C.gos.filter(e=>e.x1!=null);
  if(!endless){C.fin=X();add(80,(t,y0)=>y0)}
  C.n=h.length;C.h=Float32Array.from(h);
  // per sample: 1 gap, 2 ford, 4 bridge; soft kind index into HC_SK (0 none)
  C.fl=new Uint8Array(C.n);C.sk=new Uint8Array(C.n);
  const mark=(list,bit)=>{for(const f of list)for(let i=Math.max(0,Math.floor(f.x0/10));i<=Math.min(C.n-1,Math.ceil(f.x1/10));i++)C.fl[i]|=bit};
  mark(C.pits,1);mark(C.fords,2);mark(C.bridges,4);
  for(const s of C.soft)for(let i=Math.max(0,Math.floor(s.x0/10));i<=Math.min(C.n-1,Math.ceil(s.x1/10));i++)if(!(C.fl[i]&1))C.sk[i]=HC_SK.indexOf(s.k);
  for(const o of C.coins){const p=C.pits.find(q=>o.x>=q.x0-40&&o.x<=q.x1+40);o.y=p?p.y+70+50*Math.sin(Math.PI*Math.max(0,Math.min(1,(o.x-p.x0+40)/(p.x1-p.x0+80)))):hcH(C,o.x)+44}
  for(const s of C.stars)s.y=hcH(C,s.x)+s.hm*HC_PX;
  C.coins.sort((a,b)=>a.x-b.x);
  return HC_CC[key]=C}
const HC_SK=['','mud','sand','ice','ash','oil'];
function hcH(C,x){const i=x/10;if(i<=0)return C.h[0];if(i>=C.n-1)return C.h[C.n-1];const i0=Math.floor(i),f=i-i0;return C.h[i0]+(C.h[i0+1]-C.h[i0])*f}
const hcIx=(C,x)=>Math.max(0,Math.min(C.n-1,Math.round(x/10)));
const hcSlope=(C,x)=>Math.atan((hcH(C,x+20)-hcH(C,x-20))/40);
// the ground to land on (a gap counts as its banks): the car in the air turns to match this
const hcHL=(C,x)=>{const p=C.fl[hcIx(C,x)]&1?C.pits.find(q=>x>=q.x0-10&&x<=q.x1+10):null;if(!p)return hcH(C,x);const a=hcH(C,p.x0-10),u=Math.max(0,Math.min(1,(x-p.x0+10)/(p.x1-p.x0+20)));return a+(p.y-a)*u};
const hcSlopeL=(C,x,d=40)=>Math.atan((hcHL(C,x+d)-hcHL(C,x-d))/(2*d));
const hcPitAt=(C,x)=>C.fl[hcIx(C,x)]&1?C.pits.find(p=>x>=p.x0-10&&x<=p.x1+10):null;
const hcFordAt=(C,x)=>C.fl[hcIx(C,x)]&2?C.fords.find(p=>x>=p.x0&&x<=p.x1):null;
const hcSoftAt=(C,x)=>{const k=C.sk[hcIx(C,x)];return k?SOFT[HC_SK[k]]:null};
// the distance drive (hcEndless): 62e-hill-long.js, in hillart (HERO-HILL-LONG: games is at its 400 KB warning)

/* ---- the simulation (no page needed): hcNew makes a run, hcStep moves it 1/120 s ---- */
// o: veh, up (upgrades), as (driving help 0-3; G-FEEL1) or easy (true: as 3, the old switch), auto (Auto may turn the help up during the drive), ui (true: messages, sounds and the end card), paint; G-HC3: seed (the day's road of a distance
// drive), day (today's drive, hcDay: its road, twist and gold flag)
function hcNew(wi,si,o={}){const st=o.boss?hcBossSt(wi):si==null?null:HC_ST[wi][si],day=st?null:o.day||null,C=st?hcCourse(st,wi,null,null,o.boss?0:o.gv|0):day?hcEndless(wi,day.seed,day.tw):hcEndless(wi,o.seed||0),sp=hcSpec(o.veh||'jeep',o.up),x0=60,
  y1=hcH(C,x0)+sp.R+2,y2=hcH(C,x0+sp.L)+sp.R+2,crates=st&&st[2][0]=='cargo'?st[2][1]:0,as=hcAsN(o.as!=null?o.as:o.easy?3:0);
  return Object.assign(sp,{wi,w:HCW[wi].id,st,si,C,gv:o.boss?0:o.gv|0,gdt:HC_GH_DT*Math.max(1,Math.ceil((C.fin||0)/8400)),veh:o.veh||'jeep',as,A:hcAsOf(o.boss,as,o.ez),auto:!!o.auto,asUp:0,cpCr:0,saves:HC_AS[as].save,saved:0,stopT:0,stopped:false,easy:as>=2,ui:!!o.ui,tankSec:st&&!o.boss?sp.tankSt:sp.tankSec*(st?1.5:1),fuel:100,starN:0,starNeed:C.stars.length+C.looks.length,rough:0,boosts:0,wobT:0,rec:o.rec?[]:null,recT:0,
    w1:{x:x0,y:y1,px:x0,py:y1,rot:0,g:true},w2:{x:x0+sp.L,y:y2,px:x0+sp.L,py:y2,rot:0,g:true},gas:false,brake:false,
    t0:o.ui?1:0,bolts:0,maxX:x0,cp:x0,cpi:0,cpCrates:crates,crates,crates0:crates,crashT:0,safeT:0,stuckT:0,lockT:o.ui?1:0,over:false,result:null,
    took:new Set(),ci:0,t:0,air:0,airRot:0,lastAng:Math.atan2(y2-y1,sp.L),flips:0,perfect:0,airs:0,wheelieT:0,wheelies:0,crashes:0,
    wasAir:false,slip:0,bob:0,bobV:0,combo:0,comboT:0,parts:[],pops:[],g1t:-1,g2t:-1,ballT:0,boostT:0,gotStar:false,speed:0,best:0,why:'',
    day,dayX:day?60+day.goal*HC_PX:null,dayHit:false,gm:day&&day.tw=='float'?.62:1,
    hop:!!o.hop,hopT:0,hops:0,hopQ:0,boss:o.boss?{T:hcBossT(wi,o.boss.n),n:o.boss.n|0,lost:false}:null})} // G-MOVES
function rotPts(H,a){const c=Math.cos(a),s=Math.sin(a),cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;for(const p of[H.w1,H.w2]){const dx=p.x-cx,dy=p.y-cy;p.x=cx+dx*c-dy*s;p.y=cy+dx*s+dy*c}}
const hcAng=H=>Math.atan2(H.w2.y-H.w1.y,H.w2.x-H.w1.x);
const hcAV=H=>{let d=hcAng(H)-Math.atan2(H.w2.py-H.w1.py,H.w2.px-H.w1.px);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
const hcWrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a};
function hcStep(H,dt){const C=H.C,Wd=HCW[H.wi],R=H.R,L=H.L,w=[H.w1,H.w2],A=H.A,ui=H.ui;
  H.t+=dt;if(H.sq)H.sq=Math.max(0,H.sq-dt/.14);H.bobV+=(-H.bob*260-H.bobV*(14+H.susp*4))*dt;H.bob+=H.bobV*dt;
  if(H.rec&&H.t>=H.recT&&H.rec.length<1200){H.recT+=H.gdt;H.rec.push((H.w1.x+H.w2.x)/2,(H.w1.y+H.w2.y)/2,hcAng(H))}
  if(H.wobT>0)H.wobT-=dt;
  if(H.boss){H.boss.x=hcRivalX(H);if(!H.boss.lost&&H.boss.x>=C.fin){H.boss.lost=true;if(ui){hcMsg(`${HC_BOSS[H.wi][0]} is at the flag! Keep going!`,2200)}}} // G-MOVES
  if(H.crashT>0){H.crashT-=dt;hcParts(H,dt);if(H.crashT<=0&&!hcDry(H))hcRespawn(H);return}
  if(H.hopT>0)H.hopT-=dt;if(H.hopQ){H.hopQ=0;hcHop(H,dt)} // G-MOVES: the Hop
  if(H.lockT>0)H.lockT-=dt;if(H.boostT>0)H.boostT-=dt;if(H.comboT>0){H.comboT-=dt;if(H.comboT<=0)H.combo=0}
  if(H.ballT>0){H.ballT-=dt;if(H.ballT<=0&&ui)hcPop('Pop!')}
  const ang0=hcAng(H),cx0=(H.w1.x+H.w2.x)/2,err0=hcWrap(ang0-hcSlopeL(C,cx0,20));
  let gas=H.gas&&H.fuel>0&&H.lockT<=0;const brk=H.brake||H.lockT>0;
  // driving help (A, HC_AS), traction control: the nose lifting off the ground eases the gas
  let tc=1;if(A.tc&&gas&&H.w1.g&&err0>.2)tc=1-(1-Math.max(.15,1-(err0-.2)*3.5))*A.tc;
  const g=Wd.g*(H.ballT>0?.45:1)*(H.gm||1),boost=H.boostT>0;
  if(H.ballT>0&&H.ballT<2&&H.w1.g&&H.w2.g&&!hcPitAt(C,cx0+H.L))H.ballT=.01; // the balloons pop once the car is down past the gap
  for(const p of w){let vx=(p.x-p.px)*.9994,vy=(p.y-p.py)*.9994;const vv=Math.hypot(vx,vy),vm=HC_VMAX*dt;if(vv>vm){vx*=vm/vv;vy*=vm/vv}p.px=p.x;p.py=p.y;p.x+=vx+(H.ballT>0&&H.gas?60*dt*dt:0);p.y+=vy-g*dt*dt}
  for(let i=0;i<4;i++){const dx=H.w2.x-H.w1.x,dy=H.w2.y-H.w1.y,d=Math.hypot(dx,dy)||1,f=(d-L)/d*.5;H.w1.x+=dx*f;H.w1.y+=dy*f;H.w2.x-=dx*f;H.w2.y-=dy*f}
  let ground=0,landV=0;H.slip=0;let wet=false;
  for(const p of w){let gy=hcH(C,p.x);const was=p.g;p.g=false;
    if(gy+R-p.y>30){const dx=p.x-p.px;p.x=p.px-dx*.3;gy=hcH(C,p.x)}
    if(p.y<gy+R&&gy+R-p.y<=30){const vyIn=(p.y-p.py)/dt;p.y=gy+R;p.g=true;ground++;if(!was){landV=Math.max(landV,-vyIn);if(p===H.w1)H.g1t=H.t;else H.g2t=H.t}
      const s=(hcH(C,p.x+1)-hcH(C,p.x-1))/2,l=Math.hypot(1,s),tx=1/l,ty=s/l,soft=hcSoftAt(C,p.x),ford=hcFordAt(C,p.x);
      let vt=(p.x-p.px)*tx+(p.y-p.py)*ty;
      const grip=soft?H.grip*soft.grip/.9+H.tireUp*.03:H.grip,tg=Wd.g==250?430:Wd.g,trac=grip*tg*1.5*tx+Wd.g*Math.max(0,-ty)*1.1,acc=H.acc*tc*(boost?HC_BA:1),a=Math.min(acc,trac)*dt*dt;
      const top=H.maxV*(boost?HC_BV:1)*(soft&&soft.drag<1?.6:1)*(ford?.55:1);
      if(gas){vt=Math.min(vt+a,Math.max(vt,top*dt));if(acc>trac)H.slip+=.5}
      else if(brk)vt=vt>0?Math.max(0,vt-Math.min(H.acc*1.4,trac*1.2)*dt*dt):Math.max(vt-a*.55,-H.maxV*dt*.4);
      else vt*=soft?soft.drag*.999:.997;
      if(soft&&soft.drag<1)vt*=soft.drag;
      if(ford){vt*=.995;wet=true}
      for(const px of C.pads)if(p.x>=px&&p.x<=px+60&&H.boostT<=0){H.boostT=.9;if(ui){hcPop('Zoom!');HSND.trick(1)}}
      p.px=p.x-tx*vt;p.py=p.y-ty*vt;p.rot+=vt/R*(gas&&H.acc>trac?1.6:1)}
    else p.rot+=(p.x-p.px)/R*.99}
  if(landV>200){H.bobV+=Math.min(landV,900)*.06/(1+H.susp*.15);if(ui&&!H.calm)H.sq=Math.min(1,landV/700);if(landV>380&&ui)HSND.land(landV);if(ui)hcLandFx(H,landV)}
  if(H.crates&&landV>H.drop+A.soft&&H.safeT<=0)hcCrate(H);
  let tq=0;const ang=hcAng(H),cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2,slopeB=hcSlopeL(C,cx,20);
  if(ground==0){tq=HC_TIP*((gas?4.6:0)-(brk?4.6:0))*A.air;H.air+=dt;if(!H.wasAir)H.airHeld=true;if(!H.gas)H.airHeld=false} // airHeld: the gas never let go in this flight
  else{if(gas&&H.w1.g)tq+=H.lift*(H.w2.g?1:.8)*tc*A.lift;if(brk&&H.w2.g)tq-=3.2}
  if(tq)rotPts(H,tq*dt*dt);
  const av=hcAV(H),err=hcWrap(ang-(ground?slopeB:hcSlopeL(C,cx)));
  // in the air with no pedal the spin slows; driving help turns the car to match the ground below (and eases a wheelie down)
  if(ground==0&&!gas&&!brk)rotPts(H,-av*.012);
  // HERO-HILL-PLAY: only beyond the help's band (inside it the car is the child's to level)
  H.relT=gas||brk||ground?0:(H.relT||0)+dt;const lv=A.lvl+(H.relT<=(A.wait||0)?0:A.free),el=A.look?hcWrap(ang-hcSlopeL(C,cx+(H.w1.x-H.w1.px)/dt*A.look)):err;if(ground==0&&lv&&Math.abs(el)>A.band)rotPts(H,(-(el-Math.sign(el)*A.band)*(A.lg||2.6)*dt-av)*lv);
  // a rough landing (the first wheel down after real air, the car far off level) wobbles: speed is lost
  if(ground&&H.wasAir&&!H.rghF&&H.air>HC_LAND_AIR&&H.safeT<=0&&(Math.abs(err)>HC_ROUGH||hcSpin(H,gas))){H.rghF=1;const k=1-Math.min(HC_WOB,.12+(Math.abs(err)-HC_ROUGH)*.9)*A.rough;
    for(const p of w){p.px=p.x-(p.x-p.px)*k;p.py=p.y-(p.y-p.py)*k}H.rough++;H.wobT=.5;H.bobV+=160;if(ui){HSND.land(700);if(!H.calm)H.shake=.2}if(hcHit(H,'bump',-err,gas))return H.saves>0?hcSave(H,cx):hcCrash(H,'flip')}
  if(ground&&A.wh&&H.w1.g&&!H.w2.g&&err>.3)rotPts(H,-(err-.3)*A.wh);
  // suspension: a landing's bounce is soaked up (better suspension, less spin left after touching down)
  if(ground&&H.wasAir)rotPts(H,-av*(.25+H.susp*.1));
  let da=ang-H.lastAng;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;H.lastAng=ang;
  if(ground==0)H.airRot+=da;
  if(ground==0&&!H.wasAir)rotPts(H,-av*.75);
  if(ground==2&&H.air>0){const fl=Math.round(Math.abs(H.airRot)/(2*Math.PI)-.15),airT=H.air;
    if(fl>=1){H.flips+=fl;hcTrick(H,`${H.airRot>0?'Backflip':'Front flip'}${fl>1?' x'+fl:''}`,10*fl);if(ui){hcBuzz(15);if(S.voice)say(H.airRot>0?'Backflip!':'Front flip!')}}
    else if(airT>.8){H.airs++;hcTrick(H,'Big air',Math.min(8,Math.round(airT*2)))}
    // a flat landing: a boost, unless the gas was held down for the whole flight (the flat landing is the child's own, never the help's or luck's)
    if(airT>HC_LAND_AIR&&Math.abs(H.g1t-H.g2t)<.14&&Math.abs(err)<HC_FLAT&&!H.airHeld){H.perfect++;H.boosts++;H.boostT=Math.max(H.boostT,HC_BOOST);hcTrick(H,'Perfect landing',1)}
    if(landV>520&&!H.calm)H.shake=.25;H.air=0;H.airRot=0;H.rghF=0}
  H.wasAir=ground==0;
  if(H.w1.g&&!H.w2.g&&err>.25){H.wheelieT+=dt;if(H.wheelieT>=2&&H.wheelieT-dt<2){H.wheelies++;hcTrick(H,'Wheelie',4)}}else H.wheelieT=0;
  const hr=48*(H.R/21)+(H.veh=='monster'?10:0),hx=cx-Math.sin(ang)*hr,hy=cy+Math.cos(ang)*hr,pit=hcPitAt(C,cx);
  if(H.safeT>0)H.safeT-=dt;
  else if(pit&&cy<pit.y-pit.d*.45)return hcCrash(H,'pit');
  else if(hy<hcH(C,hx)+5||(Math.abs(err)>2.4&&ground)){const why=hcPitAt(C,hx)||hcPitAt(C,cx+50)?'pit':'flip';
    // driving help: a car tipping onto its back or side (not on its roof) is set back on its wheels, once between checkpoints
    if(why=='flip'&&H.saves>0&&Math.abs(err)<2.95)return hcSave(H,cx);
    return hcCrash(H,why)}
  // stuck on its end (leaning on a wall, nose up or down): after 1.5 s it counts as a flip
  H.tiltT=ground<2&&Math.abs(err)>1.1&&H.speed<60?(H.tiltT||0)+dt:0;if(H.tiltT>1.5){H.tiltT=0;return hcCrash(H,'flip')}
  H.fuel=Math.max(0,H.fuel-dt*100/H.tankSec*(C.endless||H.boss?(gas?1:.25):gas?A.burn*(ground?1:A.airb):0));
  if(cx>H.maxX)H.maxX=cx;
  if(H.dayX&&!H.dayHit&&cx>=H.dayX){H.dayHit=true;if(ui){HSND.star();hcPop(H.day.done?"Today's flag!":`Today's flag! Plus ${HC_DAY_BONUS} bolts`)}}
  if(C.fin!=null&&cx>=C.fin){H.over=true;H.result='win';return}
  if(ui&&H.best>20&&!H.passedBest&&(cx-60)/20>H.best){H.passedBest=true;hcPop('New record!');SFX.fanfare()}
  // checkpoints: a flip or an empty tank starts again here (crates as they were)
  while(H.cpi+1<C.cps.length&&cx>=C.cps[H.cpi+1]){H.cpi++;H.cp=C.cps[H.cpi];H.cpCrates=Math.max(1,H.crates);H.saves=A.save;H.cpCr=0;if(typeof hcCpFix=='function')hcCpFix(H);
    if(C.endless)H.bolts+=5;if(ui){HSND.cp(H.cpi);hcMsg(C.endless?`${Math.round((H.cp-60)/20)} m! Plus 5 bolts`:'Checkpoint! A flip starts again here.',1600)}}
  for(let k=0;k<C.fuel.length;k++){const fx=C.fuel[k],fh=C.fuelH[k];if(Math.abs(fx-cx)<60&&(!fh||Math.abs(hcH(C,fx)+fh*HC_PX-cy)<60)&&!H.took.has('f'+k)){H.took.add('f'+k);H.fuel=100;if(ui){HSND.fuel();hcPop('Full tank!')}}}
  if(A.ball)for(let k=0;k<C.balloons.length;k++){const bx=C.balloons[k];if(Math.abs(bx-cx)<70&&!H.took.has('a'+k)&&H.crashT<=0){H.took.add('a'+k);H.ballT=2.6;if(ui){HSND.balloon();hcPop('Balloons! Float over!')}}}
  for(let k=0;k<C.stars.length;k++){const s=C.stars[k];if(!H.took.has('s'+k)&&Math.abs(s.x-cx)<50&&Math.abs(s.y-cy)<45){H.took.add('s'+k);H.starN++;H.gotStar=H.starN>=H.starNeed;H.bolts+=10;if(ui){HSND.star();hcPop('You found the star!');hcJuice(H,s.x,s.y,8)}}}
  // the lookout: stopped on it (both wheels down, hardly moving) for 0.4 s
  if(!H.stopped&&C.looks.length){const z=C.looks.find(q=>cx>=q.x0&&cx<=q.x1);if(z&&ground==2&&Math.hypot(H.w1.x-H.w1.px,H.w1.y-H.w1.py)/dt<15){H.stopT+=dt;if(H.stopT>=.4){H.stopped=true;H.bolts+=5;H.starN++;H.gotStar=H.starN>=H.starNeed;if(ui){HSND.star();hcPop('You found the star!');hcJuice(H,cx,cy+40,8)}}}else H.stopT=0}
  while(H.ci<C.coins.length&&C.coins[H.ci].x<cx-90)H.ci++;
  for(let j=H.ci;j<C.coins.length&&C.coins[j].x<cx+90;j++){const o=C.coins[j];if(H.took.has(j))continue;if(Math.abs(o.x-cx)<46&&Math.abs(o.y-cy)<62){H.took.add(j);H.bolts+=C.endless?1+Math.floor(o.x/10000):1;if(ui){HSND.coin(H);H.pops.push({x:o.x,y:o.y,l:.7});hcJuice(H,o.x,o.y,2)}}}
  const sp=Math.hypot(H.w1.x-H.w1.px,H.w1.y-H.w1.py)/dt;H.speed=sp;
  if(H.fuel<=0){if(sp<25&&ground)H.stuckT+=dt;else H.stuckT=0;if(H.stuckT>1.4||hcDryT(H,dt)){if(!H.boss){H.over=true;H.result='fuel';return}H.why='fuel';H.crashes++;H.crashT=.9;if(ui){hcMsg('Out of gas! Back to the checkpoint with a full tank.',2200);if(S.voice)say('Out of gas! Here is a full tank.')}return}}
  if(ui)hcFx(H,gas,ang,cx,cy,sp,wet);
  hcParts(H,dt)}
// GFX-1: a pick-up's little burst of stars and its flight to the bolts chip (JFX.fly, 59b-fx.js; neither in calm mode). fix v194: the
// burst has its own small budget (H.jp, at most 12 bits: a run of bolts never pushes out the dust or the crash bits, nor they it), and the
// canvas's place comes from JFX.rect (measured once per screen size) and the frame's camera numbers (H.sk, H.sx0, H.sy0), not a layout read
const HC_JP=12;
function hcJuice(H,wx,wy,n){if(H.calm)return;const jp=H.jp||(H.jp=[]);for(let i=0;i<n;i++){const a=i/n*6.28+H.t;jp.push({x:wx,y:wy,vx:Math.cos(a)*140,vy:Math.sin(a)*140+120,g:.5,l:.55,s:4,c:i%2?'y':'y1'})}
  if(jp.length>HC_JP)jp.splice(0,jp.length-HC_JP);
  const cv=document.getElementById('hcv');if(!cv||H.sk==null||typeof JFX=='undefined')return;const b=JFX.rect(cv),k=b.width/cv.width;JFX.fly(b.left+((wx-H.camX)*H.sk+H.sx0)*k,b.top+(H.sy0-(wy-H.camY)*H.sk)*k,'#hcb','nut')}
function hcParts(H,dt){const g=HCW[H.wi].g;for(const d of H.parts){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy-=g*dt*d.g;d.l-=dt}H.parts=H.parts.filter(d=>d.l>0);const pc=H.pcap||30;if(H.parts.length>pc)H.parts.splice(0,H.parts.length-pc);
  if(H.jp&&H.jp.length){for(const d of H.jp){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vy-=g*dt*d.g;d.l-=dt}H.jp=H.jp.filter(d=>d.l>0)}
  for(const p of H.pops){p.l-=dt;p.y+=60*dt}H.pops=H.pops.filter(p=>p.l>0)}
// dust, smoke, splashes and the engine note (only on screen)
// HERO-HILL: what a world's ground throws up: [bit kind, colour, gravity, extra bit kind, its colour]
const HC_BITS={meadow:['clod','n',1,'blade','g'],desert:['puff','t',.3,'clod','y2'],jungle:['clod','n2',1,'blade','g2'],snow:['puff','w',.25,'flake','w'],volcano:['puff','e3',.2,'spark','o'],moon:['puff','e1',.05,'clod','e2'],city:['puff','e2',.3,'spark','y']};
function hcFx(H,gas,ang,cx,cy,sp,wet){const C=H.C,Wd=HCW[H.wi],soft=hcSoftAt(C,H.w1.x),B=HC_BITS[Wd.id]||HC_BITS.meadow;
  if(H.eng){const t=ac().currentTime,band=H.maxV/4,gear=Math.min(3,Math.floor(sp/band)),inG=Math.min(1,(sp-gear*band)/band);if(gear!=H.gear){if(gear>(H.gear||0))HSND.shift();H.gear=gear}const f=H.eng.base*(1+inG*.9+gear*.12)+(gas?H.eng.base*.25:0)+H.slip*30;H.eng.o.frequency.setTargetAtTime(f,t,.05);H.eng.o2.frequency.setTargetAtTime(f/2,t,.05);H.eng.g.gain.setTargetAtTime(gas?.032:.014,t,.12);H.eng.f.frequency.setTargetAtTime(gas?650+inG*300:340,t,.1)}
  if(H.parts.length>120)return;
  const gy=hcH(C,H.w1.x)+6;
  if(gas&&H.w1.g&&Math.random()<(.2+H.slip*.5)){const ex=Math.random()<.4;H.parts.push({x:H.w1.x-14,y:gy,vx:-60-Math.random()*130,vy:60+Math.random()*130,l:.7,c:soft?soft.c2:ex?B[4]:B[1],k:soft?'clod':ex?B[3]:B[0],s:3.4+Math.random()*3.6,g:ex?1:B[2],tw:Math.random()-.5})}
  if(gas&&H.w1.g&&sp>60&&Math.random()<.16)H.parts.push({x:H.w1.x-18,y:gy+4,vx:-30-Math.random()*40,vy:16+Math.random()*24,l:.75,c:soft?soft.c2:B[0]=='clod'?'m3':B[1],k:'puff',s:4+Math.random()*3,g:-.03});
  // a skid: dust from both wheels while braking at speed
  if(H.brake&&sp>120&&(H.w1.g||H.w2.g)&&Math.random()<.4){const w=Math.random()<.5?H.w1:H.w2;if(w.g)H.parts.push({x:w.x+8,y:hcH(C,w.x)+5,vx:40+Math.random()*60,vy:20+Math.random()*30,l:.6,c:B[0]=='clod'?'m3':B[1],k:'puff',s:4+Math.random()*3,g:-.02})}
  if(gas&&Math.random()<.24)H.parts.push({x:cx-Math.cos(ang)*72,y:cy-Math.sin(ang)*72+30,vx:-20,vy:20,l:.8,c:'e',s:5,g:-.2,smoke:1});
  if(H.trail&&sp>40&&Math.random()<.08){const d=hcTrailBit(H.trail,H.tri=(H.tri||0)+1);H.parts.push({x:cx-Math.cos(ang)*58+Math.sin(ang)*20,y:cy-Math.sin(ang)*58+20,vx:-30-Math.random()*40,vy:30+Math.random()*50,l:.9,c:d.c,s:d.s,g:d.g,star:d.star,k:d.ring?'ring':'dot'})}
  if(H.boostT>0&&!H.calm&&Math.random()<.6)H.parts.push({x:cx-Math.cos(ang)*60,y:cy-Math.sin(ang)*60+18,vx:-120-Math.random()*120,vy:(Math.random()-.5)*80,l:.45,c:Math.random()<.5?'y':'o',k:'spark',s:4+Math.random()*3,g:.1}); // the boost of a flat landing
  if(wet&&sp>60&&Math.random()<.5)H.parts.push({x:H.w2.x+10,y:cy-10,vx:-40+Math.random()*120,vy:120+Math.random()*120,l:.6,c:'c1',k:'drop',s:4,g:1})}
// a landing: dust (snow, ash, sand) pushed out to both sides of each wheel; harder landings push more. Not in calm mode
function hcLandFx(H,v){if(H.calm||!H.ui)return;const C=H.C,Wd=HCW[H.wi],B=HC_BITS[Wd.id]||HC_BITS.meadow,n=v>520?4:v>340?3:2,k=Math.min(1.5,v/420);
  for(const w of[H.w1,H.w2])for(let i=0;i<n;i++){const d=i%2?1:-1;H.parts.push({x:w.x+d*10,y:hcH(C,w.x)+4,vx:d*(50+Math.random()*90)*k,vy:14+Math.random()*30,l:.5+Math.random()*.3,c:B[0]=='clod'?'m3':B[1],k:'puff',s:4+Math.random()*3*k,g:-.02})}
  if(v>340)for(let i=0;i<3;i++)H.parts.push({x:H.w1.x+Math.random()*H.L,y:hcH(C,H.w1.x)+8,vx:(Math.random()-.5)*220,vy:130+Math.random()*150,l:.7,c:B[4],k:B[3],s:3.4,g:1,tw:1})}
function hcTrick(H,name,b){H.combo=H.comboT>0?H.combo+1:1;H.comboT=4;const mult=Math.min(4,H.combo),got=b*mult;H.bolts+=got;if(!H.ui)return;hcPop(`${name}! Plus ${got}`);
  const c=$('#hcc');if(c){c.textContent=mult>1?`Combo x${mult}`:'';c.classList.toggle('on',mult>1)}HSND.trick(mult)}
function hcCrate(H){if(!H.crates)return;H.crates--;if(H.ui){const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;for(let i=0;i<10;i++)H.parts.push({x:cx-20,y:cy+40,vx:(Math.random()-.5)*300,vy:150+Math.random()*250,l:1,c:['n','n2','y'][i%3],k:'clod',tw:1,s:4+Math.random()*4,g:1});SFX.hit();
  hcPop(H.crates?`A crate fell off! ${H.crates} left`:'All the crates fell off!')}
  if(!H.crates&&H.crashT<=0){H.crashT=1.2;H.crashes++;H.why='cargo';if(H.ui)hcMsg('Back to the checkpoint to load up again. Land softly!',2400)}}
// R-03 A4: a short buzz on a crash and on landing a flip (buzz() in 10-sfx.js: the Grown-ups Buzz switch, never in Calm mode)
const hcBuzz=ms=>{try{if(typeof buzz=='function')buzz(ms)}catch(e){}};
// driving help: set back on the wheels where the car is, slowly (not a restart: no crash counted)
function hcSave(H,cx){const C=H.C,x=Math.max(H.cp,cx-H.L/2),y=hcH(C,x)+H.R+2,y2=hcH(C,x+H.L)+H.R+2;H.saves--;H.saved++;hcHit(H,'save');
  Object.assign(H.w1,{x,y,px:x,py:y,g:true});Object.assign(H.w2,{x:x+H.L,y:y2,px:x+H.L,py:y2,g:true});
  H.safeT=.6;H.air=0;H.airRot=0;H.wasAir=false;H.lastAng=Math.atan2(y2-y,H.L);H.tiltT=0;H.combo=0;
  if(H.ui){hcBuzz(15);hcMsg('Whoops! Back on the wheels. Ease off the gas on steep hills.',2000)}}
function hcCrash(H,why){if(H.crates)hcCrate(H);H.crashT=1.5;H.crashes++;hcHit(H,'tow');
  // Auto driving help: several crashes between two checkpoints turn the help up by one for the rest of the drive
  if(H.auto&&H.as<3&&++H.cpCr>=HC_AS_CR){H.as++;H.A=hcAsOf(H.boss,H.as,H.A.ez);H.asUp++;H.cpCr=0;H.saves=Math.max(H.saves,H.A.save);if(H.ui)hcPop('More driving help on!')}H.why=why;H.combo=0;if(!H.calm)H.shake=.4;if(!H.ui)return;hcBuzz(25);
  const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2,pk=HCW[H.wi].pit;
  if(why=='pit'&&pk!='crater'){pk=='lava'?(hs()&&(noise(.5,0,.3,400,100),tone(90,.4,0,'sawtooth',.1,40))):HSND.crash(1);for(let i=0;i<26;i++)H.parts.push({x:cx,y:cy,vx:(Math.random()-.5)*320,vy:150+Math.random()*260,l:1,c:pk=='lava'?['o','y','r'][i%3]:'c1',k:pk=='lava'?'spark':'drop',s:5+Math.random()*4,g:1})}
  else{HSND.crash();for(let i=0;i<12;i++)H.parts.push({x:cx,y:cy+20,vx:(Math.random()-.5)*260,vy:120+Math.random()*200,l:1,c:'y',s:5,g:.6,star:1})}
  hcMsg(why=='pit'?(pk=='lava'?'Too hot! Go fast up the ramp to jump the lava.':pk=='crater'?'Into the crater! Go faster up the ramp.':'Splash! Go fast up the ramp to jump the water.')+' Back to the checkpoint.':'Flipped! Ease off the gas on steep hills. Back to the checkpoint.',2200);
  if(S.voice)say(why=='pit'?'Splash! Go faster to jump!':'Oops! Ease off the gas!')}
function hcRespawn(H){const R=H.R,x=H.cp,C=H.C,y=hcH(C,x)+R+4,y2=hcH(C,x+H.L)+R+4;Object.assign(H.w1,{x,y,px:x,py:y,g:true});Object.assign(H.w2,{x:x+H.L,y:y2,px:x+H.L,py:y2,g:true});
  H.stuckT=0;H.safeT=1.2;H.air=0;H.airRot=0;H.wasAir=false;H.lastAng=Math.atan2(y2-y,H.L);H.ballT=0;H.boostT=0;H.bob=0;H.bobV=0;
  if(!hcRun(H)&&(H.why=='fuel'||H.fuel<30))H.fuel=H.why=='fuel'?100:30;if(H.crates0)H.crates=Math.max(H.crates,H.cpCrates);H.why='';
  // a balloon used before this checkpoint can be taken again
  for(let k=0;k<C.balloons.length;k++)if(C.balloons[k]>x)H.took.delete('a'+k);
  // HERO-HILL-LONG (owner decision 2026-12-02, longer roads): and the fuel cans after it come back (a restart never strands a truck with the cans behind it)
  for(let k=0;k<C.fuel.length;k++)if(C.fuel[k]>=x)H.took.delete('f'+k)}
// the result of a finished stage: bits (1 goal, 2 mission 1, 4 mission 2)
function hcBitsOf(H){const s=H.st;if(!s||H.result!='win')return 0;const g=s[2];let b=0;
  if(g[0]=='flag'||(g[0]=='coins'&&H.bolts>=g[1])||(g[0]=='cargo'&&H.crates>=1))b|=1;
  s[3].forEach((m,k)=>{const ok={bolts:H.bolts>=m[1],time:H.t-(H.t0||0)<=hcTg(m,H.gv),flips:H.flips>=m[1],air:H.airs>=m[1],perfect:H.perfect>=m[1],nocrash:H.crashes==0,crates:H.crates0>0&&H.crates==H.crates0,star:H.gotStar,stop:H.stopped}[m[0]];if(ok)b|=2<<k});
  return b}
// save a finished stage: new stars pay bolts (more in later worlds); returns {bits, old, gain, opened: [lines]}
function hcBank(H){const gs=garageS(),id=H.st?H.st[0]:null,bits=hcBitsOf(H),old=id?gs.st[id]||0:0,wasW=HCW.map((_,w)=>hcWOpen(w)),nxt=H.st&&H.si+1<HC_SPW?hcSOpen(H.wi,H.si+1):true;
  const fresh=bits&~old,gain=hcBits(fresh)*(8+4*H.wi);if(id&&bits)gs.st[id]=old|bits;if(id&&typeof xgRun=='function')xgRun('hill',bits);gs.bolts+=H.bolts+gain;if(id){H.noted=1;hcAsNote(H)}
  // HERO-HILL-PLAY: the best time of a won stage, and that drive as the ghost to race next time
  let best=false;const tm=Math.round((H.t-(H.t0||0))*100)/100,bk=hcBk(H);if(id&&hcStage(id)&&bits&1&&tm>0&&!(gs.bt[bk]<=tm)){best=gs.bt[bk]>0;gs.bt[bk]=tm;if(H.rec&&H.rec.length>=6)gs.gh[bk]=hcGhostPack(H.rec,H.gdt/HC_GH_DT)}
  const opened=[];HCW.forEach((W,w)=>{if(!wasW[w]&&hcWOpen(w))opened.push(W.n)});
  const nextOpen=H.st&&H.si+1<HC_SPW&&!nxt&&hcSOpen(H.wi,H.si+1)?HC_ST[H.wi][H.si+1][1]:null;
  return{bits,old,gain,opened,nextOpen,best,tm}}

/* ---- playing: the screen, pedals, the loop, game time ---- */
function stopHC(){for(const e of document.querySelectorAll('.nv-light'))if(e.stop)e.stop(); // G-FEEL2: a light end banner left open
  if(!HC)return;
  // G-FEEL1: a stage drive left without the flag after a while counts for Auto driving help (hcAsNote)
  if(HC.st&&HC.result!='win'&&!HC.noted&&(HC.t>=8||HC.result)){HC.noted=1;hcAsNote(HC);save()}cancelAnimationFrame(HC.raf);if(HC.eng){try{HC.eng.lfo&&HC.eng.lfo.stop();HC.eng.o.stop();HC.eng.o2.stop()}catch(e){}}removeEventListener('keydown',HC.kd);removeEventListener('keyup',HC.ku);if(HC.gl){GLX.end(HC.gl.R);HC.gl.off=true}if(typeof FPS!='undefined')FPS.tag=''; // GL-01: its WebGL context goes at once (a tablet keeps only a few)
  HC=null}
const HC_SNDI=['sound-on','music','sound-off']; // P4-16: the sound button's icon for S.hcSnd (all, no engine, off)
const hcCalm=()=>{try{return document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
// fixed steps of 1/120 s (G-HC3, R-03 H1): a slow frame (up to 0.1 s) runs more steps, so a slow tablet never plays in slow motion;
// returns the steps run
function hcAdvance(H,dt){H.acu=(H.acu||0)+Math.min(.1,Math.max(0,dt));let n=0;
  while(!H.over&&H.acu>=1/120-1e-9&&n<12){hcStep(H,1/120);H.acu-=1/120;n++}
  H.acu=Math.min(H.acu,1/120);return n}
// world index (a number or an old place name like 'meadow'); si: a stage of that world, or none for the distance drive (today's
// road); day: today's drive (hcDay) instead of the distance drive
function hcStart(world,si,day,boss){const wi=typeof world=='number'?world:Math.max(0,HCW.findIndex(W=>W.id==world)),gs=garageS();
  if(si!=null&&!HC_ST[wi])si=null;if(si!=null)day=null;if(boss&&!hcBossOpen(wi))boss=false;if(boss){si=null;day=null}
  const H=hcNew(wi,si,{gv:typeof hcGv=='function'?hcGv():0,veh:gs.veh,up:gs.up,as:hcAsLevel(),auto:hcAsPick()=='auto',ui:true,...hcEzOf(wi,si,boss),rec:si!=null,seed:hcSeed(wi),day,hop:hcHopOpen(),boss:boss?{n:hcBossRec(wi).n}:null}),st=H.st,C=H.C;H.calm=hcCalm();H.paint=hcC(gs.paint)||hcC('r');H.best=st||day?0:gs.best[H.w];
  H.wx=st?st[4]:day&&day.wx||'day';H.rim=gs.rim;H.top=gs.top;H.trail=gs.trail;
  // HERO-HILL-PLAY: the ghost of the best drive (or the demo ghost of a first-world stage not won yet); the pedals coach the tilt in the first world
  const g3=st&&!H.boss?st[3].find(m=>m[0]=='time'):null;
  if(g3){H.gho=gs.gh[hcBk(H)]||'';if(!H.gho&&wi==0&&!hcStars(st[0])){try{H.gho=hcGhostDemo(wi,si,H.gv);H.ghoDemo=1}catch(e){H.gho=''}}H.coach=wi==0;H.tgt=hcTg(g3,H.gv)}
  const ticks=st?C.cps.slice(1).map(x=>`<i class="hc-tick" style="left:${(x/C.fin*100).toFixed(1)}%"></i>`).join(''):'';
  view(`<div class="hc" id="hc"><canvas id="hcv"></canvas>
   ${GH.top('hill',{play:true,hud:true,sub:H.boss?`${HCW[wi].n}: race ${HC_BOSS[wi][0]}`:st?`${HCW[wi].n}, stage ${si+1}: ${st[1]}`:day?`Today's drive: ${HCW[wi].n}`:`${HCW[wi].n}, distance drive`,timeId:'hct',
    chips:`<span class="stat gh-nut" aria-label="Bolts">${ico('nut',32)}<b id="hcb">0</b></span>`,sound:GH.tool(HC_SNDI[S.hcSnd||0],'Sound','hcsnd')})}
   <div class="hc-hud2"><div class="hc-fuel" id="hcfuel" role="img" aria-label="Fuel">${ico('drop',28)}<span class="hc-gauge"><i id="hcf"></i></span></div>${hcHpEl(H)}
   <div class="hc-prog"><b id="hcd">0 m</b><span class="hc-track"><i id="hcpb"></i>${ticks}<i class="hc-bestm" id="hcbest"></i>${H.boss?'<span class="hc-rvw" id="hcrv"><i class="hc-rv"></i></span>':''}</span></div>
   ${g3?`<div class="hc-goal3" aria-hidden="true"><span class="hc-st3" id="hcst">${ico('star',28).repeat(H.starNeed)}</span><span class="hc-tm" id="hctm">${ico('timer',24)}<b id="hctt">0</b><i>/ ${H.tgt}</i></span></div>`:''}</div>
   <div class="pedal brake" id="pb">${ico('chevron-left',48)}<small>Brake</small></div><div class="pedal gas" id="pg">${ico('chevron-right',48)}<small>Gas</small></div>
   ${H.hop?`<button class="hc-hop" id="hchop" aria-label="Hop">${ico('arrow-up',40)}<small>Hop</small></button>`:''}
   <div class="hcmsg" id="hcm" role="status"></div><div class="hcpop" id="hcp" aria-hidden="true"></div><div class="hccombo" id="hcc" aria-hidden="true"></div></div>`);
  HC=H; // after view(): view() stops the drive before it
  if(g3)$('#hc').classList.add('hc-g3');
  const cv=$('#hcv'),dpr=Math.min(2,devicePixelRatio||1);
  // GL-01: the 3D look (62b-hill-gl.js) draws the world on a WebGL canvas under #hcv, which then only carries the small things on
  // top (so it keeps its alpha); without WebGL, or with the 3D look off, #hcv draws everything as before
  let glc=null;if(typeof hcGlWant=='function'&&hcGlWant()){glc=document.createElement('canvas');glc.id='hcgl';glc.setAttribute('aria-hidden','true');cv.parentNode.insertBefore(glc,cv);H.gl=hcGlStart(H,glc);if(!H.gl){glc.remove();glc=null}}
  const ctx=cv.getContext('2d',{alpha:!!H.gl});
  cv.setAttribute('role','img');cv.setAttribute('aria-label','The hill and your vehicle'); // P6-01
  // at most 1 million pixels; a slow tablet draws fewer (the canvas is stretched to the screen): 1, 0.85, 0.7 of them
  H.q=1;let slow=0,fast=0,sdt=0,k=dpr;const size=()=>{const cw=Math.max(1,cv.clientWidth),ch=Math.max(1,cv.clientHeight);k=Math.min(dpr,Math.sqrt(1e6/(cw*ch)))*H.q;cv.width=Math.round(cw*k);cv.height=Math.round(ch*k)};size();H.size=size;
  const hc=$('#hc');
  const setP=()=>{const ids=Object.values(H.ptIn);H.gas=ids.includes('g');H.brake=ids.includes('b');$('#pg').classList.toggle('on',H.gas);$('#pb').classList.toggle('on',H.brake)};H.ptIn={};
  hc.addEventListener('pointerdown',e=>{if(HC!==H||e.target.closest('.gh-top')||e.target.closest('#hchop'))return;e.preventDefault();H.ptIn[e.pointerId]=e.clientX>innerWidth/2?'g':'b';setP()});
  const rel=e=>{if(HC!==H)return;delete H.ptIn[e.pointerId];setP()};hc.addEventListener('pointerup',rel);hc.addEventListener('pointercancel',rel);hc.addEventListener('pointerleave',rel);
  // G-MOVES: the Hop button (its own touch, never Gas); Space or H on a keyboard
  const hop=$('#hchop');if(hop){hop.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(HC===H&&!H.paused)H.hopQ=1});hop.onclick=e=>{if(!e.detail&&HC===H&&!H.paused)H.hopQ=1}}
  H.kd=e=>{if((e.key==' '||e.key=='h'||e.key=='H')&&H.hop&&!H.paused){H.hopQ=1;e.preventDefault()}if(e.key=='ArrowRight'||e.key=='ArrowUp')H.gas=true;if(e.key=='ArrowLeft'||e.key=='ArrowDown')H.brake=true};H.ku=e=>{if(e.key=='ArrowRight'||e.key=='ArrowUp')H.gas=false;if(e.key=='ArrowLeft'||e.key=='ArrowDown')H.brake=false};
  addEventListener('keydown',H.kd);addEventListener('keyup',H.ku);
  // P4-16: Pause opens the shared sheet; it holds the drive (and the game-time clock) and its Quit ends the drive
  GH.wire({quit:()=>hcEnd('quit'),hold:on=>{if(HC!==H)return;H.paused=on;H.ptIn={};setP();if(on&&H.eng){try{H.eng.g.gain.setTargetAtTime(0,ac().currentTime,.05)}catch(e){}}}});
  $('#hcsnd').onclick=e=>{S.hcSnd=((S.hcSnd||0)+1)%3;save();e.currentTarget.innerHTML=ico(HC_SNDI[S.hcSnd]);hcMsg(['All sounds on','Engine off, other sounds on','Truck sounds off'][S.hcSnd],1400);if(S.hcSnd&&H.eng){try{H.eng.g.gain.setTargetAtTime(0,ac().currentTime,.05);H.eng.lfo.stop();H.eng.o.stop();H.eng.o2.stop()}catch(x){}H.eng=null}};
  if(S.sound&&(S.hcSnd||0)==0){try{const E=ENG[gs.veh]||ENG.jeep,a=ac(),o=a.createOscillator(),o2=a.createOscillator(),f=a.createBiquadFilter(),g=a.createGain(),am=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();o.type=E[1];o2.type='square';f.type='lowpass';f.frequency.value=420;g.gain.value=.02;
    o.connect(f);o2.connect(f);f.connect(am).connect(g).connect(MG);am.gain.value=1;lfo.frequency.value=E[2]||7;lg.gain.value=E[2]?.45:.08;lfo.connect(lg).connect(am.gain);lfo.start();o.frequency.value=E[0];o2.frequency.value=E[0]/2;o.start();o2.start();H.eng={o,o2,g,f,lfo,base:E[0]}}catch(e){}}
  hcMsg(H.boss?`Race ${HC_BOSS[wi][0]} to the flag!`:st?`${st[1]}: ${hcGoalText(st)[0].toUpperCase()+hcGoalText(st).slice(1)}!`:day?`${day.label}. Reach the gold flag at ${day.goal} m!`:`Distance drive: ${H.best?'beat '+H.best+' m!':'go as far as you can!'}`,2600);
  if(S.voice)say(H.boss?`${HC_BOSS[wi][0]}: ${HC_BOSS[wi][4]}`:st?`${st[1]}. ${hcGoalText(st)}!`:`Let's climb, ${S.name}!`);
  let last=0;const loop=ts=>{if(HC!==H)return;const dt=last?Math.min(.1,(ts-last)/1000):0;last=ts;
    if(!document.hidden&&!H.over&&!H.paused){hcAdvance(H,dt);if(!H.over)hcTime(H,dt)}
    hcMusic(H);
    // HERO2: a clearly slow machine (16 slow frames in a window that take over 36 ms on average: many of them miss two screen
    // refreshes; or 8 that take 0.6 s together) goes to the smallest picture at once in the 2D look, but not in a drive's first half second (its pictures are
    // still being made). Before, it took two windows of 45 such frames (about 5 s of a choppy drive) to get there one step at a
    // time; the steps below stay for a machine that is only a little slow
    if(H.gl&&hcGlPace(H,dt))slow=fast=sdt=0;else if(dt>.026){slow++;sdt+=dt}else if(dt>0)fast++;
    if((!H.gl||H.gl.off)&&(slow>=16||slow>=8&&sdt>.6)&&sdt>slow*.036&&H.q>.71&&H.t>.5){H.q=.7;size();slow=fast=sdt=0}
    if(slow+fast>=45){sdt=0;if(slow>30&&H.q>.71){H.q=H.q>.9?.85:.7;size()}else if(H.gl&&!H.gl.off&&slow>36){if(++H.gl.slow>=3)hcGlDrop(H,'slow')}else if(H.gl)H.gl.slow=0;slow=fast=0} // GL-01: still slow at the lowest scale: the 2D look
    if(H.result&&!H.shown){H.result=='win'?hcWin():hcEnd(H.result)}
    if(HC===H){hcDraw(ctx,cv.width,cv.height,k);H.raf=requestAnimationFrame(loop)}};H.raf=requestAnimationFrame(loop)}
function hcMsg(t,ms=1500){const m=$('#hcm');if(!m)return;m.textContent=t;m.classList.add('on');clearTimeout(m._t);m._t=setTimeout(()=>m.classList.remove('on'),ms)}
function hcPop(t){const m=$('#hcp');if(!m)return;m.textContent=t;m.classList.remove('on');void m.offsetWidth;m.classList.add('on')}
function hcTime(H,dt){const p=pt();H.ambT=(H.ambT??4)-dt;if(H.ambT<=0){H.ambT=5+Math.random()*8;hcAmb(H.w)}
  if(!H.timeUp){p.bank=Math.max(0,p.bank-dt);p.used+=dt;if(ptLeft()<=0){H.timeUp=true;H.graceT=25;hcMsg('Last run! Game time is up soon.',3000);SFX.rattle()}}
  else{H.graceT-=dt;if(H.graceT<=0){H.result='time';return}}
  H.saveT=(H.saveT||0)+dt;if(H.saveT>5){H.saveT=0;save()}
  if(H.comboT<=0){const c=$('#hcc');if(c&&c.classList.contains('on'))c.classList.remove('on')}
  GH.setTime($('#hct'),H.timeUp?H.graceT:null)}
function hcAmb(st){if(!hs()||Math.random()<.25)return;
  if(st=='meadow'){const n=2+Math.floor(Math.random()*3),f=2200+Math.random()*1200;for(let i=0;i<n;i++)tone(f,.07,i*.11,'sine',.035,f*1.5)}
  else if(st=='jungle'){const f=900+Math.random()*500;tone(f,.12,0,'triangle',.04,f*1.8);tone(f*1.6,.12,.14,'triangle',.04,f*.9)}
  else if(st=='desert'){tone(2400,.5,0,'sine',.03,1600);noise(1.2,0,.025,300,900)}
  else if(st=='snow'){noise(1.6,0,.035,500,1500)}
  else if(st=='volcano'){noise(1.4,0,.06,60,180);tone(45,1.2,0,'sine',.08,30)}
  else if(st=='city'){const f=pick([330,392,440]);tone(f,.12,0,'square',.03);tone(f*1.26,.18,.15,'square',.03)}
  else if(st=='moon'){[0,1,2].forEach(i=>tone(1200+i*300,.06,i*.1,'sine',.03))}}

/* ---- the end of a run: the shared end card (P4-16) ---- */
const hcEngOff=H=>{if(H.eng){try{H.eng.g.gain.setTargetAtTime(0,ac().currentTime,.1)}catch(e){}}};
function hcEnd(why){const H=HC;if(!H||H.shown)return;H.shown=true;H.over=true;const gs=garageS();hcEngOff(H);
  if(H.boss)return hcBossEnd(H,why); // G-MOVES
  if(H.st){gs.bolts+=H.bolts;save();if(why=='quit'){stopHC();return hcLevels(H.wi)}return hcStageCard(H,why)}
  const m=Math.floor((H.maxX-60)/20),D=H.day,rec=!D&&m>gs.best[H.w];if(rec)gs.best[H.w]=m;const pay=hcDayPay(H);gs.bolts+=H.bolts;save();
  if(why=='quit'){stopHC();return garage()}
  const win=(rec&&m>20)||(D&&H.dayHit);win?SFX.fanfare():SFX.chime();
  const dayLine=!D?[]:H.dayHit?[['sparkle',pay?`Today's drive done: plus ${pay} bolts! A new drive comes tomorrow.`:`Today's drive done again! A new drive comes tomorrow.`]]:
    [['target',`Today's gold flag is at ${D.goal} m. Try again: nothing is lost.`]];
  const o=hcGuard(GH.end('hill',{win,title:why=='time'?"Game time's up!":D&&H.dayHit?"Today's drive done!":'Out of gas!',tag:rec&&m>0?'New record!':'',
   stats:[[m+' m',D?(H.dayHit?'gold flag reached':'gold flag at '+D.goal+' m'):rec&&m>0?'new record':'best '+gs.best[H.w]+' m','ruler'],['+'+(H.bolts+pay),'bolts','nut'],[String(H.flips),'flips','rotate'],[String(H.perfect),'perfect landings','check-circle']],
   lines:[...dayLine,['drop','Fuel cans are further apart the farther you go. Ease off the gas in the air to save fuel.'],['target',esc(hcNextGoal().t)]],
   btns:why=='time'||ptLeft()<=0?NAV.end3({next:'hlearn',home:'hgar'}):NAV.end3({again:'hagain',home:'hgar'})})); // NAV-01: with no game time left, Next goes to Learn
  if(S.voice)say(why=='time'?`Game time is up! Let's learn and earn more!`:rec&&m>0?`New record! ${m} meters!`:`You drove ${m} meters!`);
  const go=f=>{o.remove();stopHC();f()};
  if(o.querySelector('#hagain'))o.querySelector('#hagain').onclick=()=>go(()=>D?hcStart(H.wi,null,hcDay()):hcStart(H.wi));
  if(o.querySelector('#hlearn'))o.querySelector('#hlearn').onclick=()=>go(()=>learnHub());
  o.querySelector('#hgar').onclick=()=>go(home)}
// game time ran out in a stage: bolts kept, no stars lost
function hcStageCard(H,why){SFX.chime();const C=H.C,m=Math.min(Math.floor((H.maxX-60)/20),Math.floor((C.fin-60)/20)),L=Math.floor((C.fin-60)/20);
  // HERO-HILL-GAUGES: an empty tank or a broken truck ends a stage drive: its own card (62d-hill-play.js)
  if(why=='fuel'||why=='broke')return hcFailCard(H,why,m,L);
  if(S.voice)say(`Game time is up! Let's learn and earn more!`);
  hcCard(H,{title:"Game time's up!",extra:UI.meter(m/L,{lg:true,kind:'good',label:`${m} of ${L} m`}),lines:[['nut',`Your ${H.bolts} bolts are saved.`],['go',`Only <b>${Math.max(0,L-m)} m</b> to the flag next time!`]],
   btns:NAV.end3({next:'hcnext',home:'hchome'})})} // NAV-01: no game time left: Next goes to Learn
// the finger still on the gas when the card opens must not press its buttons when it lifts: a button works after a new press
// on the card (a key press always works)
const hcGuard=o=>{o.addEventListener('pointerdown',()=>{o._armed=1},true);o.addEventListener('click',e=>{if(e.detail&&!o._armed){e.stopPropagation();e.preventDefault()}},true);return o};
// NAV-01: the end choices (NAV.end3, data-go again | next | home); Next with no game time left goes to Learn to earn more
function hcCard(H,c){const o=hcGuard(GH.end('hill',c));const go=f=>{o.remove();stopHC();f()};
  o.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const a=b.dataset.go;
    if(a=='again')go(()=>H.boss?hcStart(H.wi,null,null,true):hcStart(H.wi,H.si));
    else if(a=='next'){if(ptLeft()<=0)return go(learnHub);const n=hcAfter(H.wi,H.si);go(()=>n?hcStart(n[0],n[1]):hcLevels(H.wi))}
    else go(home)});return o}
// G-FEEL2: the light end of a won stage (GH.end {light: true}, NAV.light); Next with no game time left goes to Learn, as on the card
function hcLight(H,stars,nx){const go=f=>()=>{stopHC();f()};
  return hcGuard(GH.end('hill',{light:true,title:`${H.st[1]} done!`,stars,again:go(()=>hcStart(H.wi,H.si)),
    next:go(()=>ptLeft()<=0?learnHub():hcStart(nx[0],nx[1])),home:go(home)}))}
// the stage after (w, i) if it is open: [w, i] or null
function hcAfter(w,i){if(i+1<HC_SPW)return hcSOpen(w,i+1)?[w,i+1]:null;return w+1<HC_ST.length&&hcWOpen(w+1)?[w+1,0]:null}
function hcWin(){const H=HC;if(!H||H.shown)return;H.shown=true;H.over=true;H.result='win';hcEngOff(H);
  if(H.boss)return hcBossEnd(H,'win'); // G-MOVES
  const s=H.st,r=hcBank(H);save();const all=garageS().st[s[0]]||0,stars=hcBits(all),ok=r.bits&1,tm=(Math.floor(r.tm*10)/10).toFixed(1),nx=hcAfter(H.wi,H.si);
  ok?SFX.fanfare():SFX.chime();if(S.voice)say(!ok?'So close! Try again!':stars==3?'Three stars! Amazing!':'You made it!');
  const g=s[2],goal=g[0]=='coins'?`Collect ${g[1]} bolts (you got ${H.bolts})`:g[0]=='cargo'?`Carry the crates to the flag (${H.crates} of ${H.crates0})`:'Reach the flag';
  const lines=[[ok?'check-circle':'target',esc(goal)+(r.bits&1&&!(r.old&1)?' <b>New star!</b>':'')],
    ...s[3].map((m,k)=>{const now=r.bits>>(k+1)&1,was=r.old>>(k+1)&1;return[now||was?'check-circle':HC_MIC[m[0]],esc(hcMisText(m)[0].toUpperCase()+hcMisText(m).slice(1))+(now&&!was?' <b>New star!</b>':was?' (done before)':'')]}),
    ...(r.gain?[['nut',`Plus ${r.gain} bolts for new stars`]]:[]),...r.opened.map(n=>['sparkle',`${esc(n)} is open!`]),...(r.nextOpen?[['go',`Next: ${esc(r.nextOpen)} is open`]]:[]),
    ...(!r.opened.length&&!r.nextOpen?[['target',esc(hcNextGoal().t)]]:[])];
  // G-FEEL2: a won stage with the next stage of the same world open chains on: the light banner (Play again / Next / Home, the
  // stars in its title) goes to Next by itself after 2 s. The last stage of a world, a stage not won and no game time left keep the
  // full card. hcBank above has saved the stars and paid the bolts either way.
  if(ok&&nx&&nx[0]==H.wi&&ptLeft()>0&&!H.timeUp)return hcLight(H,stars,nx);
  hcCard(H,{win:!!ok,title:ok?`${s[1]} done!`:`So close! ${H.bolts} of ${g[1]} bolts`,stars,
   stats:[[tm+' s','time','timer'],['+'+(H.bolts+r.gain),'bolts','nut'],[String(H.crashes),'restarts','replay'],H.crates0?[`${H.crates}/${H.crates0}`,'crates','gift']:[String(H.flips),'flips','rotate']],
   lines,
   btns:ptLeft()<=0?NAV.end3({next:'hcnext',home:'hchome'}):NAV.end3({again:'hcagain',next:ok&&nx?'hcnext':'',home:'hchome'})})} // NAV-01

/* ---- the menu: next goal, worlds and their stages, the distance drive, the garage, driving help (on: Auto, off: none) ---- */
let hcMW=null; // the world shown on the menu
// HERO-HILL: the menu's pictures (HART: a world's scene, a stage's own hills in its weather, the child's car on the road), drawn a
// few a frame after the screen is up and kept (HC_PICS), so a world tab tapped again costs nothing
const HC_PICS=new Map();
function hcPics(){const todo=[...document.querySelectorAll('canvas[data-pic]')];HC_PIC=null;
  const draw=c=>{const k=c.dataset.pic+'/'+c.width+'/'+(S.pet||'')+garageS().veh+garageS().paint,x=c.getContext&&c.getContext('2d');if(!x)return;let p=HC_PICS.get(k);
    if(!p){const[kind,a,b]=c.dataset.pic.split(':');p=hcCan(c.width,c.height);
      if(kind=='w')HART.thumb(p,+a,{});else if(kind=='s')HART.stage(p,+a,HC_ST[+a][+b]);
      else{HART.thumb(p,+a,{zoom:250,ry:.8,up:0});const gs=garageS(),V=VEH[gs.veh],z=p.height/250*1.08,g=hcPicRig(()=>{HC_PICS.delete(k);if(c.isConnected)draw(c)});
        drawVehicle(p.getContext('2d'),gs.veh,p.width*.2,p.height*.8-Math.sin(1+ +a)*p.height*.035-5*z-V.R*z-(V.R+6)*z,0,z,hcC(gs.paint)||hcC('r'),0,0,0,{rim:gs.rim,top:gs.top});if(g&&!g.ready)p._wait=1}
      if(!p._wait){if(HC_PICS.size>60)HC_PICS.clear();HC_PICS.set(k,p)}}
    x.clearRect(0,0,c.width,c.height);x.drawImage(p,0,0)};
  const step=()=>{for(let n=0;n<3&&todo.length;n++){const c=todo.shift();if(c.isConnected)try{draw(c)}catch(e){}}if(todo.length)requestAnimationFrame(step)};step()}
function hcHubLine(){const gs=garageS();return`<span>${ico('star',18)}<b>${hcTot()}</b> of ${hcMax()} stars</span><span>${ico('nut',18)}<b>${gs.bolts}</b> bolts</span>`}
function garage(){const gs=garageS(),ng=hcNextGoal(),day=hcDay(),DW=HCW[day.wi];if(hcMW==null||!hcWOpen(hcMW)||hcMW>=HC_ST.length)hcMW=ng.w;const w=hcMW,W=HCW[w],left=ptLeft();
  const nextI=ng.w==w&&ng.i!=null?ng.i:HC_ST[w].findIndex((s,i)=>hcSOpen(w,i)&&hcStars(s[0])<3);const pi=nextI<0?0:nextI,ps=HC_ST[w][pi];
  view(`${GH.top('hill',{chips:`<span class="stat gh-nut" aria-label="Bolts">${ico('nut',32)}<b>${gs.bolts}</b></span>`})}
  <div class="scroll hc-menu">
  <div class="hc-hero"><canvas class="hc-heroc" width="1280" height="230" data-pic="h:${w}" aria-hidden="true"></canvas>
   <div class="hc-herob"><div class="hc-goal" id="hcnext">${ico('target',32)}<p><b>Next goal</b> ${esc(ng.t)}</p></div>
   ${UI.btn(`Play stage ${pi+1}: ${ps[1]}`,{kind:'primary',size:'lg',icon:'play',id:'hcgo',wide:true})}</div></div>
  <p class="hc-save" id="hcsave">${ico('nut',24)}<span>${esc(hcSaveLine())}</span></p>
  <div class="hc-wtabs" role="group" aria-label="Worlds">${HC_ST.map((_,k)=>{const ok=hcWOpen(k);return`<button class="btn hc-wt${k==w?' on':''}${ok?'':' lock'}" data-w="${k}" aria-pressed="${k==w}" style="--hc-a:var(--${HCW[k].sky[0]});--hc-b:var(--${HCW[k].sky[1]})">
    <canvas width="240" height="132" data-pic="w:${k}" aria-hidden="true"></canvas><b>${esc(HCW[k].n)}</b><span>${ok?ico('star',18)+hcWStars(k)+'/15':ico('lock',18)+HC_NEED[k]+' stars'}</span></button>`}).join('')}</div>
  <section class="hc-world" style="--hc-a:var(--${W.sky[0]});--hc-b:var(--${W.sky[1]})"><div class="hc-wh"><h2>${esc(W.n)}</h2>${UI.chip('star',`${hcWStars(w)}/15`,{aria:'Stars in this world'})}</div>
  <div class="hc-stages">${HC_ST[w].map((s,i)=>{const ok=hcSOpen(w,i),n=hcStars(s[0]),b=gs.st[s[0]]||0;return`<button class="btn hc-stg${ok?'':' lock'}${i==pi?' cur':''}" data-stg="${i}" aria-label="${esc(`Stage ${i+1}, ${s[1]}: ${ok?n+' of 3 stars':'locked'}`)}">
    <span class="hc-sp"><canvas width="360" height="150" data-pic="s:${w}:${i}" aria-hidden="true"></canvas><span class="hc-sn">${ok?i+1:ico('lock',24)}</span>${UI.stars(n,3,22)}</span>
    <span class="hc-sb"><b>${esc(s[1])}</b>
    <span class="hc-gl">${ico(HC_GIC[s[2][0]],20)}${esc(hcGoalText(s))}</span>
    <span class="hc-ms">${s[3].map((m,k)=>`<span class="${b>>(k+1)&1?'ok':''}">${ico(b>>(k+1)&1?'check':HC_MIC[m[0]],18)}${esc(hcMisText(m))}</span>`).join('')}</span></span>
    </button>`}).join('')}</div>${hcBossCard(w)}</section>
  ${UI.sw('Driving help: keeps the car level and brings balloons (how much: Grown-ups)',hcEasy(),'hceasy')}
  <button class="btn hc-day${day.done?' done':''}" id="hcday">
    <span class="hc-daydisc">${ico(day.done?'check-circle':'sparkle',32)}</span><span class="hc-dayt"><b>Today's drive: ${esc(DW.n)}</b><span>${esc(day.label)}</span>
    <small>${day.done?'Done today! A new drive comes tomorrow.':`Gold flag at ${day.goal} m: plus ${HC_DAY_BONUS} bolts the first time today.`}</small></span>${ico('play',32)}</button>
  <h2>Distance drive</h2><p class="hc-note">Go as far as you can. A new road every day. Fuel cans get further apart. Your best is a flag on the road.</p>
  <div class="hc-dist">${HCW.map((D,k)=>hcWOpen(k)?`<button class="btn hc-dw" data-st="${D.id}" style="--hc-a:var(--${D.sky[0]});--hc-b:var(--${D.sky[1]})"><canvas width="240" height="132" data-pic="w:${k}" aria-hidden="true"></canvas>${ico('ruler',24)}<span><b>${esc(D.n)}</b><small>${gs.best[D.id]?'Best '+gs.best[D.id]+' m':'No best yet'}</small></span></button>`:'').join('')}</div>
  <h2>Garage</h2><button class="btn hc-gar" id="hcgar"><canvas width="160" height="96" data-vc="${gs.veh}" aria-hidden="true"></canvas><span><b>${esc(VEH[gs.veh].n)}</b><small>Vehicles, upgrades and paint</small></span>${ico('chevron-right',28)}</button>
  <h2>How to drive</h2><ul class="hc-tips">
   <li>${ico('chevron-right',24)}<span>Hold <b>Gas</b> (right side) to go. Hold <b>Brake</b> (left side) to slow down and back up.</span></li>
   <li>${ico('rotate',24)}<span>${HC_NEW_WORDS?'In the air, Gas tips you forward and Brake tips you back. Land flat on both wheels for a boost.':'Land on both wheels.'}</span></li>
   ${hcHopOpen()?`<li>${ico('arrow-up',24)}<span>Tap <b>Hop</b> to jump over bumps and logs.</span></li>`:''}
   ${HC_NEW_WORDS?`<li>${ico('pin',24)}<span>A flip starts again at the last checkpoint, or your helper sets you back up. An empty tank or a broken truck ends the drive. Nothing is lost.</span></li>`:''}
   ${hcTipHp()}<li>${ico('nut',24)}<span>Bolts buy vehicles and upgrades in the garage. Stars open new stages and worlds.</span></li></ul></div>`);
  GH.wire({back:gameRoom});hcPics();
  $$('[data-vc]').forEach(hcVehPic);
  $$('[data-w]').forEach(b=>b.onclick=()=>{const k=+b.dataset.w;if(!hcWOpen(k)){SFX.wrong();fb(`Win ${HC_NEED[k]-hcKey()} more stars to open ${HCW[k].n}.`,'warn long',2600);return}SFX.pop(1);hcMW=k;garage()});
  const play=(k,i)=>{if(ptLeft()<=0){SFX.wrong();fbSay(ptWhyNot(),'warn long',3000);return}SFX.whoosh();hcStart(k,i)};
  $$('[data-stg]').forEach(b=>b.onclick=()=>{const i=+b.dataset.stg;if(!hcSOpen(w,i)){SFX.wrong();fb(`Finish ${HC_ST[w][i-1][1]} first!`,'warn long',2400);return}play(w,i)});
  $('#hcgo').onclick=()=>play(w,pi);
  $$('[data-st]').forEach(b=>b.onclick=()=>play(HCW.findIndex(D=>D.id==b.dataset.st),null));
  $('#hcday').onclick=()=>{if(ptLeft()<=0){SFX.wrong();fbSay(ptWhyNot(),'warn long',3000);return}SFX.whoosh();hcStart(day.wi,null,day)};
  $('#hcgar').onclick=()=>{SFX.pop(2);hcGarage()};
  const bb=$('#hcboss');if(bb)bb.onclick=()=>{if(!hcBossOpen(w)){SFX.wrong();fb(`Win a star on ${HC_ST[w][HC_SPW-1][1]} to meet ${HC_BOSS[w][0]}.`,'warn long',2600);return}SFX.pop(2);hcBossMenu(w)};
  if(hcHopOpen()&&!gs.hop)GH.moveNew({name:'Hop',icon:'arrow-up',line:'Tap Hop to jump over bumps and logs!',done:()=>{gs.hop=1;save()}}); // G-MOVES: once
  $('#hceasy').onchange=e=>{gs.as=e.target.checked?'auto':0;save();SFX.pop(2);fb(e.target.checked?'Driving help is on.':'Driving help is off.','',1400)}}
// G-MOVES: the world's rival run on the menu: the rival's face, its name, a crown once beaten; a lock until stage 5 has a star
function hcBossCard(w){if(w>=HC_BOSS.length)return'';const B=HC_BOSS[w],ok=hcBossOpen(w),r=hcBossRec(w);
  return`<button class="btn hc-boss${ok?'':' lock'}" id="hcboss" aria-label="${esc(ok?`Rival run: race ${B[0]}${r.w?', you won':''}`:`Rival run with ${B[0]}: locked`)}">
    <span class="hc-bface">${GH.faceSVG(B[1],'helmet',B[2])}</span><span class="hc-bt"><b>Rival run: ${esc(B[0])}</b>
    <small>${ok?(r.w?'You won! Race again any time.':esc(B[4])):`Win a star on ${esc(HC_ST[w][HC_SPW-1][1])} first.`}</small></span>${ico(ok?r.w?'crown':'play':'lock',32)}</button>`}
// the old levels screen: now the menu with a world picked
function hcLevels(w=0){hcMW=typeof w=='number'?w:Math.max(0,HCW.findIndex(W=>W.id==w));if(hcMW>=HC_ST.length)hcMW=0;garage()}
function hcVehPic(c){const x=c.getContext&&c.getContext('2d');if(!x)return;const g=hcPicRig(()=>{$$('[data-vc]').forEach(hcVehPic)}),P=g?null:hcPetSpr();if(P&&!P.c&&P.p&&!c._wait){c._wait=1;P.p.then(()=>{if(c.isConnected)hcVehPic(c)})}
  const V=VEH[c.dataset.vc],gs=garageS(),w=c.width,h=c.height,dec={rim:gs.rim,top:gs.top},paint=hcC(gs.paint)||hcC('r');x.clearRect(0,0,w,h);
  // HERO-HILL: the garage's big picture is a workshop with the car on the lift; the cards stand theirs on a soft floor
  if(c.dataset.shop){const p=HART.shop(c),s=Math.min(p.s*1.85,w*.5/(V.L+80));drawVehicle(x,c.dataset.vc,p.x,p.y-V.R*s-(V.R+6)*s,0,s,paint,0,0,0,dec);return}
  const s=Math.min(.62*w/160,.62*h/96);HART.stand(x,w,h);drawVehicle(x,c.dataset.vc,w/2,h-12*h/96-V.R*s-(V.R+6)*s,0,s,paint,0,0,0,dec)}
// what an upgrade does, in numbers a child can compare
function hcUpLine(k,lv){const a=hcSpec(garageS().veh,{[k]:lv});return k=='engine'?`Top speed ${Math.round(a.maxV/20*3.6)} km/h`:k=='tires'?`Grip ${Math.round(a.grip*100)}`:k=='susp'?`Crates stay on up to ${Math.round(a.drop/10)} bumps`:`One tank: ${Math.round(a.tankSec)} s of gas`}
function hcGarage(fit){const gs=garageS();HC_PIC=null;
  view(`${GH.top('hill',{sub:'Garage',chips:`<span class="stat gh-nut" aria-label="Bolts">${ico('nut',32)}<b>${gs.bolts}</b></span>`})}
  <div class="scroll hc-menu"><div class="hc-show"><canvas width="${innerWidth<700?720:1200}" height="${innerWidth<700?440:384}" data-shop="1" data-vc="${gs.veh}" role="img" aria-label="${esc(VEH[gs.veh].n)}"></canvas><b>${esc(VEH[gs.veh].n)}</b></div>
  <h2>Upgrades</h2><div class="hc-ups">${UPG.map(([k,n,ic,d])=>{const lv=gs.up[k],cost=UPCOST[lv];return`<div class="hc-up">${ico(ic,32)}<span><b>${n}</b><small>${d}</small>
    <small class="hc-num">${esc(hcUpLine(k,lv))}${lv<5?' '+ico('arrow-right',16)+' '+esc(hcUpLine(k,lv+1).replace(/^[A-Za-z ]+?(\d)/,'$1')):''}</small>
    <span class="hc-pips" role="img" aria-label="Level ${lv} of 5">${[0,1,2,3,4].map(i=>`<i class="${i<lv?'on':''}"></i>`).join('')}</span></span>
    ${lv<5?UI.btn(String(cost),{icon:'nut',kind:gs.bolts>=cost?'primary':'soft',attrs:`data-up="${k}" aria-label="${esc(`Buy ${n} level ${lv+1} for ${cost} bolts`)}"`}):`<b class="hc-max">Top level</b>`}</div>`}).join('')}</div>
  <h2>Vehicles</h2><div class="hc-vehs">${Object.entries(VEH).map(([k,V])=>`<button class="btn hc-veh${gs.veh==k?' on':''}" data-v="${k}" aria-pressed="${gs.veh==k}"><canvas width="160" height="96" data-vc="${k}" aria-hidden="true"></canvas><b>${esc(V.n)}</b><small>${esc(V.d)}</small>
    <span class="hc-vc">${gs.vehs[k]?(gs.veh==k?ico('check',18)+'Driving':'Tap to drive'):ico('nut',18)+V.cost}</span></button>`).join('')}</div>
  <h2>Paint</h2><div class="hc-paints">${PAINTS.map(([c,n,cost])=>`<button class="btn hc-paint${gs.paint==c?' on':''}" data-pc="${c}" aria-pressed="${gs.paint==c}" aria-label="${esc(n+(gs.paint==c?', on':gs.paints[c]?'':', '+cost+' bolts'))}"><span style="background:var(${hcTok(c)})"></span>${gs.paints[c]?(gs.paint==c?ico('check',18):esc(n)):ico('nut',18)+cost}</button>`).join('')}</div>
  <h2>Garage level 2</h2><p class="hc-note" id="hct2n">${hcT2Open()?'Rims, trails and toppers to make your car your own. Tap one you own to use it, tap again to take it off.':
    `Opens at ${HC_T2_NEED} stars (you have ${hcKey()}). Every price is here already: start saving!`}</p>
  ${HC_T2K.map(kind=>`<h3 class="hc-t2h">${HC_T2N[kind]}</h3><div class="hc-t2s">${HC_T2.filter(t=>t[1]==kind).map(([id,,n,cost])=>{const own=gs.own2[id],on=gs[kind]==id,open=hcT2Open();
    return`<button class="btn hc-t2${on?' on':''}${open?'':' lock'}" data-t2="${id}" aria-pressed="${on}" aria-label="${esc(n+(on?', in use':own?', yours':open?', '+cost+' bolts':', opens at '+HC_T2_NEED+' stars'))}">
    <canvas width="240" height="144" data-t2c="${id}" aria-hidden="true"></canvas><b>${esc(n)}</b><span class="hc-vc">${on?ico('check',18)+'In use':own?'Tap to use':(open?'':ico('lock',18))+ico('nut',18)+cost}</span></button>`}).join('')}</div>`).join('')}
  <p class="hc-note">Bolts come from driving: pick them up, do tricks, and win stars.</p></div>`);
  GH.wire({back:garage});$$('[data-vc]').forEach(hcVehPic);$$('[data-t2c]').forEach(hcT2Pic);
  $$('[data-t2]').forEach(b=>b.onclick=()=>{const id=b.dataset.t2,r=hcBuy2(id),it=HC_T2.find(t=>t[0]==id);
    if(r=='locked'){SFX.wrong();fb(`Garage level 2 opens at ${HC_T2_NEED} stars. You have ${hcKey()}.`,'warn long',2600);return}
    if(r=='short')return short(b,it[3]);
    if(r=='bought'){SFX.fanfare();confetti(20)}else SFX.pop(2);again()});
  const short=(b,cost)=>{SFX.wrong();anim(b,'sad');fb(`Need ${cost-gs.bolts} more bolts!`,'warn')};
  // HERO-HILL: a new part is fitted with a little pop of the car on its lift and a few sparkles (JFX: none in calm mode)
  const again=()=>{const y=$('.scroll').scrollTop;hcGarage(1);$('.scroll').scrollTop=y};
  if(fit&&typeof JFX!='undefined'&&JFX.pulse){const sc=$('.hc-show canvas');try{JFX.pulse(sc,.12);const b=sc.getBoundingClientRect();if(b.bottom>80)JFX.pop(b.left+b.width/2,b.top+b.height*.6,'sparkle',8)}catch(e){}}
  $$('[data-v]').forEach(b=>b.onclick=()=>{const k=b.dataset.v,V=VEH[k];if(!gs.vehs[k]){if(gs.bolts<V.cost)return short(b,V.cost);gs.bolts-=V.cost;gs.vehs[k]=1;SFX.fanfare();confetti(30)}else SFX.pop(2);gs.veh=k;save();again()});
  $$('[data-up]').forEach(b=>b.onclick=()=>{const k=b.dataset.up;hcBuyUp(k)?(SFX.fanfare(),confetti(16),again()):short(b,UPCOST[gs.up[k]])});
  $$('[data-pc]').forEach(b=>b.onclick=()=>{const c=b.dataset.pc,cost=PAINTS.find(x=>x[0]==c)[2];if(!gs.paints[c]){if(gs.bolts<cost)return short(b,cost);gs.bolts-=cost;gs.paints[c]=1;SFX.chime()}else SFX.pop(2);gs.paint=c;save();again()})}
// buy the next level of an upgrade with bolts: true when bought (never below 0 bolts, never above level 5)
function hcBuyUp(k){const gs=garageS(),lv=gs.up[k];if(!(lv<5)||gs.bolts<UPCOST[lv])return false;gs.bolts-=UPCOST[lv];gs.up[k]=lv+1;save();return true}
// G-HC3: a level 2 item: buy it (and use it), use it, or take it off. 'locked' | 'short' | 'bought' | 'on' | 'off'
function hcBuy2(id){const gs=garageS(),it=HC_T2.find(t=>t[0]==id);if(!it)return'locked';const kind=it[1];
  if(!gs.own2[id]){if(!hcT2Open())return'locked';if(gs.bolts<it[3])return'short';gs.bolts-=it[3];gs.own2[id]=1;gs[kind]=id;save();return'bought'}
  if(gs[kind]==id){gs[kind]='';save();return'off'}
  gs[kind]=id;save();return'on'}
// a level 2 item's picture: a rim on a wheel, a topper on its pole, a trail as a row of its bits
function hcT2Pic(c){const x=c.getContext&&c.getContext('2d');if(!x)return;const id=c.dataset.t2c,it=HC_T2.find(t=>t[0]==id),w=120,h=72,gs=garageS(),paint=hcC(gs.paint)||hcC('r');
  x.setTransform(c.width/w,0,0,c.width/w,0,0);x.clearRect(0,0,w,h);if(!it)return;
  if(it[1]=='rim'){wheel(x,w/2,h/2,0,1.45,0,0,.3,paint,21,id);return}
  if(it[1]=='top'){x.fillStyle=hcC('g2');x.fillRect(0,h-8,w,8);hcTopper(x,w/2-10,h-8,1.15,id,0);return}
  for(let i=0;i<7;i++){const d=hcTrailBit(id,i),px=w-14-i*15,py=h/2+Math.sin(i*1.3)*8,r=(d.s||5)*(1.15-i*.08);x.globalAlpha=1-i*.1;
    if(d.star)hcStarD(x,px,py,r*1.4);else{x.fillStyle=hcC(d.c);x.beginPath();x.arc(px,py,r,0,7);x.fill();if(d.ring){x.fillStyle=hcA('w',.6);x.beginPath();x.arc(px-r*.35,py-r*.35,r*.3,0,7);x.fill()}}}x.globalAlpha=1}

/* ---- drawing: vehicles (origin = body centre, wheels at (+-L/2, R+6) below), the world, the HUD ---- */
function shade(c,p){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+(p<0?v*p:(255-v)*p))));return'#'+[n>>16,(n>>8)&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join('')}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const hcSh=(c,p)=>/^#[0-9a-f]{6}$/i.test(c)?shade(c,p):c;
// the driver: the child's own pet (Sky Hop's drawn pet sprite, games2) peeking out of the window; until it is drawn, a helmet and a smiling face
function hcPetSpr(){try{return typeof hopPetSprite=='function'&&typeof S!='undefined'&&S.pet?hopPetSprite('happy',96):null}catch(e){return null}}
// GFX-PET: while hcBody cuts a vehicle in two (HC_CUT set) the driver's place is kept and what is drawn before it becomes the back
// layer; what follows (window frames, lights, decals) is the front layer, so the animated pet (PETRIG) sits between the two
let HC_CUT=null;
function hcHead(x,cx,cy,r,paint,clip){if(HC_CUT){const c=x.canvas,b=hcCan(c.width,c.height);b.getContext('2d').drawImage(c,0,0);x.save();x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.restore();HC_CUT.back=b;HC_CUT.seat=[cx,cy,r,clip];return}
  const q=clip||hcSeatBox([cx,cy,r]),g=HC_PIC;
  if(g&&g.ready){x.save();x.beginPath();x.rect(q[0],q[1],q[2]-q[0],q[3]-q[1]);x.clip();g.draw(x,cx,cy+r*1.9,r*4.4);x.restore();return}
  const P=hcPetSpr();if(P&&P.c){x.save();x.beginPath();x.rect(q[0],q[1],q[2]-q[0],q[3]-q[1]);x.clip();x.drawImage(P.c,cx-r*1.55,cy-r*1.45,r*3.1,r*3.1);x.restore();return}
  hcHelmet(x,cx,cy,r,paint)}
// HERO-HILL: the driver's box in body units: a closed cab gives its window (clip), an open car shows head and shoulders above the door
const hcSeatBox=st=>st[3]||[st[0]-st[2]*1.9,st[1]-st[2]*2.8,st[0]+st[2]*1.9,st[1]+st[2]*.7];
// the pet rig of the still pictures (the garage, the menu): made when a picture is first drawn, a steady pose
let HC_PIC=null;
function hcPicRig(then){if(typeof PETRIG=='undefined'||typeof S=='undefined'||!S.pet)return null;if(!HC_PIC){try{const g=HC_PIC=PETRIG.make({px:150});g.p.then(()=>{if(HC_PIC!==g)return;g.set('steer',0);g.look(1,0);g.update(.4,true);then&&then()})}catch(e){HC_PIC=null}}return HC_PIC}
function hcHelmet(x,cx,cy,r,paint){x.fillStyle=hcC('s');x.beginPath();x.arc(cx,cy+r*.2,r*.7,0,7);x.fill();x.fillStyle=hcSh(paint,-.15);x.beginPath();x.arc(cx,cy,r,Math.PI*1.05,Math.PI*1.95);x.lineTo(cx+r*.95,cy-r*.05);x.lineTo(cx-r*.95,cy-r*.05);x.fill();
  x.fillStyle=hcC('w');x.beginPath();x.ellipse(cx-r*.35,cy-r*.55,r*.22,r*.12,-.5,0,7);x.fill();x.fillStyle=hcC('k');x.beginPath();x.arc(cx+r*.12,cy+r*.15,r*.1,0,7);x.arc(cx+r*.42,cy+r*.15,r*.1,0,7);x.fill();
  x.strokeStyle=hcC('k');x.lineWidth=r*.1;x.beginPath();x.arc(cx+r*.27,cy+r*.35,r*.2,.3,2.6);x.stroke()}
// G-HC3: where a topper's pole stands on each vehicle (body units)
const HC_TOPA={jeep:[-50,-27],buggy:[-44,-10],monster:[-54,-30],bike:[-30,-2],tractor:[-40,-66],bus:[-60,-50]};
// dec: the garage level 2 look {rim, top} (optional)
function drawVehicle(x,type,sx,sy,ang,sc,paint,rot1,rot2,bob,dec){const V=VEH[type]||VEH.jeep,hw=V.L/2,wy=V.R+6;
  x.save();x.translate(sx,sy);x.rotate(-ang);x.scale(sc,sc);x.translate(0,bob||0);x.textAlign='center';x.textBaseline='middle';
  const gb=x.createLinearGradient(0,-50,0,14);gb.addColorStop(0,hcSh(paint,.4));gb.addColorStop(.5,paint);gb.addColorStop(1,hcSh(paint,-.4));const edge=hcSh(paint,-.55);
  x.strokeStyle=hcC('e3');x.lineWidth=3;for(const wx of[-hw,hw]){x.beginPath();x.moveTo(wx*.9,2);for(let i=1;i<=6;i++)x.lineTo(wx*.9+(i%2?4:-4)+(wx-wx*.9)*i/6,2+(wy-2)*i/6);x.stroke()}
  x.strokeStyle=hcC('k2');x.lineWidth=5;x.beginPath();x.moveTo(-hw,wy-4);x.lineTo(-hw*.4,6);x.lineTo(hw*.4,6);x.lineTo(hw,wy-4);x.stroke();
  if(type=='buggy'){
    x.fillStyle=gb;x.strokeStyle=edge;x.lineWidth=2;x.beginPath();x.moveTo(-50,4);x.lineTo(-44,-10);x.lineTo(30,-12);x.lineTo(54,-2);x.lineTo(50,6);x.closePath();x.fill();x.stroke();
    x.strokeStyle=hcC('k2');x.lineWidth=3.5;x.beginPath();x.moveTo(-36,-10);x.lineTo(-24,-40);x.lineTo(8,-40);x.lineTo(24,-12);x.moveTo(-24,-40);x.lineTo(-6,-12);x.stroke();
    hcHead(x,-8,-27,11.5,paint);x.fillStyle=hcC('w');x.font='bold 11px sans-serif';x.fillText('7',22,-3);x.fillStyle=hcC('y1');rr(x,48,-4,6,5,2);x.fill();
    x.fillStyle=hcC('e3');x.fillRect(-58,-14,10,4);x.fillRect(-54,-14,3,12)}
  else if(type=='monster'){
    x.fillStyle=hcC('k2');rr(x,-48,-4,96,10,3);x.fill();
    x.fillStyle=gb;x.strokeStyle=edge;x.lineWidth=2.2;x.beginPath();x.moveTo(-62,-6);x.lineTo(-62,-24);x.quadraticCurveTo(-62,-30,-54,-30);x.lineTo(-26,-30);x.lineTo(-18,-64);x.lineTo(20,-64);x.lineTo(34,-30);x.lineTo(56,-28);x.quadraticCurveTo(64,-26,64,-18);x.lineTo(64,-6);x.closePath();x.fill();x.stroke();
    x.fillStyle=hcC('c1');x.beginPath();x.moveTo(-14,-32);x.lineTo(-9,-59);x.lineTo(16,-59);x.lineTo(27,-32);x.closePath();x.fill();
    hcHead(x,6,-44,11.5,paint,[-14,-59,27,-32]);
    x.fillStyle=hcC('y');x.beginPath();x.moveTo(-50,-20);x.lineTo(-36,-26);x.lineTo(-40,-18);x.lineTo(-28,-22);x.lineTo(-44,-12);x.lineTo(-40,-19);x.closePath();x.fill();
    x.fillStyle=hcC('y1');rr(x,59,-24,6,7,2);x.fill();x.fillStyle=hcC('e1');for(let i=0;i<4;i++){x.beginPath();x.arc(-12+i*9,-68,2.4,0,7);x.fill()}}
  else if(type=='bike'){
    x.strokeStyle=hcC('k2');x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(-hw,wy);x.lineTo(-10,-6);x.lineTo(14,-8);x.lineTo(hw,wy);x.moveTo(14,-8);x.lineTo(22,-26);x.lineTo(14,-30);x.stroke();x.lineCap='butt';
    x.fillStyle=gb;x.strokeStyle=edge;x.lineWidth=2;x.beginPath();x.moveTo(-22,-6);x.lineTo(-6,-16);x.lineTo(16,-18);x.lineTo(22,-8);x.lineTo(8,0);x.lineTo(-16,2);x.closePath();x.fill();x.stroke();
    x.beginPath();x.moveTo(-hw-6,6);x.quadraticCurveTo(-hw,-6,-hw+14,-4);x.lineTo(-hw+8,6);x.closePath();x.fill();x.beginPath();x.moveTo(hw-12,-2);x.quadraticCurveTo(hw,-6,hw+4,6);x.lineTo(hw-6,4);x.closePath();x.fill();
    x.fillStyle=hcC('k');rr(x,-24,-20,20,6,3);x.fill();
    x.strokeStyle=hcC('b3');x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-12,-20);x.lineTo(-4,-36);x.lineTo(12,-28);x.moveTo(-12,-20);x.lineTo(2,-8);x.stroke();x.lineCap='butt';
    hcHead(x,-3,-47,12.5,paint);x.fillStyle=hcC('w');rr(x,-18,-14,14,10,2);x.fill();x.fillStyle=hcC('k');x.font='bold 9px sans-serif';x.fillText('1',-11,-9);x.fillStyle=hcC('y1');rr(x,22,-28,5,6,2);x.fill()}
  else if(type=='tractor'){
    x.fillStyle=hcC('k2');rr(x,-40,-6,84,8,3);x.fill();
    x.fillStyle=gb;x.strokeStyle=edge;x.lineWidth=2;x.beginPath();x.moveTo(-12,-2);x.lineTo(-12,-28);x.lineTo(38,-26);x.quadraticCurveTo(48,-24,48,-14);x.lineTo(48,-2);x.closePath();x.fill();x.stroke();
    x.fillStyle=hcSh(paint,-.35);for(let i=0;i<4;i++)x.fillRect(16+i*7,-22,3,14);
    x.strokeStyle=hcC('k2');x.lineWidth=3.5;x.beginPath();x.moveTo(-42,-4);x.lineTo(-42,-64);x.lineTo(-8,-64);x.lineTo(-8,-4);x.stroke();x.fillStyle=hcSh(paint,-.2);rr(x,-46,-68,42,6,3);x.fill();
    x.fillStyle=hcA('c1',.6);x.fillRect(-40,-60,30,30);hcHead(x,-25,-44,12,paint,[-41,-62,-9,-28]);
    x.fillStyle=hcC('e3');x.fillRect(28,-46,5,20);x.fillStyle=hcC('k2');x.fillRect(27,-48,7,4);x.fillStyle=hcC('y1');rr(x,44,-20,6,7,2);x.fill()}
  else if(type=='bus'){
    const yb=x.createLinearGradient(0,-50,0,8);yb.addColorStop(0,hcC('y1'));yb.addColorStop(.5,hcC('y'));yb.addColorStop(1,hcC('y2'));x.fillStyle=yb;x.strokeStyle=hcC('n3');x.lineWidth=2;
    x.beginPath();x.moveTo(-68,6);x.lineTo(-68,-42);x.quadraticCurveTo(-68,-50,-60,-50);x.lineTo(56,-50);x.quadraticCurveTo(64,-50,66,-42);x.lineTo(70,-20);x.lineTo(70,6);x.closePath();x.fill();x.stroke();
    x.fillStyle=paint;x.fillRect(-68,-14,138,5);x.fillStyle=hcC('k');x.fillRect(-68,-4,138,3);
    for(let i=0;i<6;i++){x.fillStyle=hcC('c1');rr(x,-62+i*19,-44,15,16,3);x.fill();if(i%2==0){x.fillStyle=hcC(['s','s2','s3'][i/2]);x.beginPath();x.arc(-54.5+i*19,-33,4.5,0,7);x.fill()}}
    x.fillStyle=hcC('c1');x.beginPath();x.moveTo(46,-46);x.lineTo(62,-46);x.lineTo(67,-22);x.lineTo(46,-22);x.closePath();x.fill();hcHead(x,57,-33,8.4,paint,[46,-46,67,-22]);
    x.fillStyle=hcC('k');x.font='bold 7px sans-serif';x.fillText('SCHOOL BUS',0,-20);x.fillStyle=hcC('y1');rr(x,66,-14,5,7,2);x.fill();x.fillStyle=hcC('r');rr(x,-70,-40,4,8,2);x.fill();x.fillStyle=hcC('r2');x.fillRect(-72,-30,4,10)}
  else HART.jeep(x,paint);
  if(dec&&dec.top){const a=HC_TOPA[type]||HC_TOPA.jeep;hcTopper(x,a[0],a[1],1,dec.top)}
  x.restore();
  if(rot1==null)return; // the body only (the drive's cached sprite)
  const rim=dec&&dec.rim;wheel(x,sx,sy,ang,sc,-hw,wy,rot1,paint,V.R,rim);wheel(x,sx,sy,ang,sc,hw,wy,rot2,paint,V.R,rim)}
// a topper on its pole, the pole's foot at (px, py); the flags trail backwards (to the left)
function hcTopper(x,px,py,s,id){const t=py-36*s;x.strokeStyle=hcC('e1');x.lineWidth=2.5*s;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(px,t);x.stroke();x.lineCap='butt';
  if(id=='pennant'){x.fillStyle=hcC('y');x.strokeStyle=hcC('y3');x.lineWidth=1.2*s;x.beginPath();x.moveTo(px,t);x.lineTo(px-24*s,t+6*s);x.lineTo(px,t+12*s);x.closePath();x.fill();x.stroke()}
  else if(id=='checker'){for(let r=0;r<2;r++)for(let k=0;k<3;k++){x.fillStyle=hcC((r+k)%2?'k':'w');x.fillRect(px-(k+1)*7*s,t+r*6*s,7*s,6*s)}x.strokeStyle=hcC('k');x.lineWidth=1*s;x.strokeRect(px-21*s,t,21*s,12*s)}
  else if(id=='goldstar')hcStarD(x,px,t-5*s,10*s);
  else if(id=='sock'){for(let k=0;k<3;k++){const a=k*8*s,b=a+8*s,ha=6-k*1.3,hb=6-(k+1)*1.3;x.fillStyle=hcC(k%2?'w':'r');x.strokeStyle=hcC('r3');x.lineWidth=1*s;x.beginPath();x.moveTo(px-a,t+6*s-ha*s);x.lineTo(px-b,t+6*s-hb*s);x.lineTo(px-b,t+6*s+hb*s);x.lineTo(px-a,t+6*s+ha*s);x.closePath();x.fill();x.stroke()}}}
// a trail's bit number i: {c colour role, s size, star, ring, g (gravity: below 0 floats up)}
function hcTrailBit(id,i){
  if(id=='sparkle')return{c:'y',s:4,star:1,g:.2};
  if(id=='bubble')return{c:'c1',s:5,ring:1,g:-.35};
  if(id=='confetti')return{c:['p','y','b','g','o'][i%5],s:3.2,g:.8};
  return{c:['r','o','y','g','b','v'][i%6],s:5,g:-.05}}
function wheel(x,sx,sy,ang,sc,ox,oy,rot,paint,R=21,rim){const c=Math.cos(-ang),s=Math.sin(-ang),px=sx+(ox*c-oy*s)*sc,py=sy+(ox*s+oy*c)*sc,r=R*sc;
  x.save();x.translate(px,py);x.rotate(rot);
  // HERO-HILL: chunky lugs, a lit sidewall, a rim that sits deep in the tyre
  x.fillStyle=hcC('k');const nb=Math.round(R*.56);for(let i=0;i<nb;i++){x.save();x.rotate(i*2*Math.PI/nb);rr(x,-3.6*sc,-r-2.2*sc,7.2*sc,6*sc,1.8*sc);x.fill();x.restore()}
  x.beginPath();x.arc(0,0,r,0,7);x.fill();x.fillStyle=hcC('k2');x.beginPath();x.arc(0,0,r*.86,0,7);x.fill();
  x.strokeStyle=hcA('e3',.55);x.lineWidth=1.3*sc;x.beginPath();x.arc(0,0,r*.74,0,7);x.stroke();x.fillStyle=hcC('k');x.beginPath();x.arc(0,0,r*.6,0,7);x.fill();
  if(rim=='spoke'){x.strokeStyle=hcC('e1');x.lineWidth=2*sc;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.moveTo(Math.cos(a)*r*.2,Math.sin(a)*r*.2);x.lineTo(Math.cos(a)*r*.78,Math.sin(a)*r*.78)}x.stroke()}
  if(rim=='rainbow'){const cs=['r','o','y','g','b','v'];for(let i=0;i<6;i++){x.fillStyle=hcC(cs[i]);x.beginPath();x.moveTo(0,0);x.arc(0,0,r*.6,i*Math.PI/3,(i+1)*Math.PI/3);x.closePath();x.fill()}}
  else{x.fillStyle=rim=='gold'||rim=='starrim'?hcC('y2'):paint||hcC('e');x.beginPath();x.arc(0,0,r*.53,0,7);x.fill();x.fillStyle=hcA('w',.28);x.beginPath();x.arc(0,0,r*.53,0,7);x.arc(0,0,r*.44,0,7,true);x.fill()}
  x.fillStyle=hcC(rim=='gold'?'y':rim=='rainbow'?'w':'e1');x.beginPath();x.arc(0,0,r*(rim=='rainbow'?.22:.38),0,7);x.fill();
  if(rim=='starrim')hcStarD(x,0,0,r*.36);
  else{x.fillStyle=hcC(rim=='gold'?'y3':'e3');for(let i=0;i<5;i++){x.beginPath();x.arc(Math.cos(i*1.256)*r*.23,Math.sin(i*1.256)*r*.23,1.7*sc,0,7);x.fill()}x.fillStyle=hcC(rim=='gold'?'y1':'w');x.beginPath();x.arc(0,0,r*.09,0,7);x.fill()}x.restore()}
/* HERO-HILL: the pictures are HART's (62c-hill-art.js, the hillart part): the earth's texture, the roadside things, the flags */
function texFor(wi){return HART.tex(wi,HC&&HC.wi==wi?HC.wx:'day')}
// a little flag on a pole (checkpoints: done = green); its cloth waves, never in calm mode
function hcFlag(x,px,py,sc,col,lab){HART.flag(x,px,py,sc,col,lab,HC&&!HC.calm?HC.t:0)}
const HC_WX={day:null,dusk:['sc-dusk','sc-peach'],night:['sc-night','sc-night-1'],rain:['sc-stone','sc-blue'],snow:['sc-stone-2','sc-sky-1'],ash:['sc-rose-2','sc-stone'],dust:['sc-sand-2','sc-sun']};
/* ---- the renderer (G-HC2, R-03 H1): on a software canvas the cost is the pixels touched each frame, so almost nothing is drawn
   as shapes per frame. Cached per drive and screen size (H.rc): the sky with its sun, moon or Earth and stars (copied only down to
   where the hills start); 3-4 parallax layers, each a strip cropped to its own band and twice the screen wide, drawn again only
   when the camera has moved past it; the ground in chunks of 320 world px (texture, water, road, mud and ice, rocks, bridges,
   roadside props) made once each; sprites for the car body, its wheels, bolts, fuel cans and particles. Per frame: image copies,
   a few small shapes (flags, balloons, rain) and the HUD numbers. The canvas holds at most 1 million pixels and drops to 0.85
   and 0.7 of them when frames run long (hcStart): on a software canvas each frame is also copied whole, so pixels cost twice. */
const HC_CW=320; // world px per ground chunk
const hcCan=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
// the parallax layers: [parallax, colour role, base height (share of the screen), amplitude, f1, f2, snow caps, alpha, props]
// G-HC3 (R-03 H2): 4 ranges behind the road on every screen (a pale hazy range and the far range painted into the sky's strip,
// then two nearer strips: hills, and the near hills with trees), each fading toward the sky colour near its foot with a light rim
// on its ridge, and a foreground strip of tufts and stones in front of the earth at the bottom (parallax over 1). Each strip is
// cached and cropped to its band, so the frame copies as many pixels as before plus the low foreground band.
// pre (the sky strip only): the hazy range behind the far one [base height, amplitude, f1, f2, alpha]
function hcLayers(Wd,portrait){const a=portrait?1.45:1;
  return[[.07,Wd.far2,.5,130*a,.0028,.009,Wd.snowcap,1,0,[portrait?.4:.44,portrait?150:110,.0021,.007,.45]],
    [.18,Wd.far,.56,90*a,.0039,.012,Wd.id=='snow',1,0],[.35,Wd.mid,.6,64,.005,.013,0,1,1]]}
function hcRC(H,W,Hh,dpr){let R=H.rc;if(R&&R.W===W&&R.Hh===Hh)return R;const old=R;
  // HERO-HILL: a bigger car on the screen (the camera looks further ahead instead: hcDraw); the strips are HART's: [0] the sky with
  // the two far ranges, [1] the hills, [2] the near hills, each at hcLayers' own parallax, one period plus a screen wide
  const Wd=HCW[H.wi],portrait=Hh>W,sc=Math.min(Hh/410,W/(portrait?350:540))*1.05,wx=H.wx||'day';
  R=H.rc={W,Hh,dpr,sc,portrait,base:portrait?.66:.64,lay:hcLayers(Wd,portrait).map((l,i)=>({l,i,par:l[0],sky:i==0,c:null,top:0})),chunks:new Map(),spr:{},fore:{c:null}};
  R.skyCols=HC_WX[wx]||Wd.sky;HART.back(R,H);if(old)HART.rescale(old,R); // a step of the pixel scale keeps the pictures (scaled)
  return R}
// a layer strip (HART.strip): made once, placed for the camera; q.top moves a little with the camera's height
function hcStrip(R,H,q,camX){return HART.strip(R,H,q,camX)}
// G-HC3: the foreground strip: the world's plants and stones at the bottom edge, passing faster than the road (HART.fore)
function hcFore(R,H,camX){return HART.fore(R,H,camX)}
// a ground chunk: everything on the road that never moves, drawn once (HART.chunk)
function hcChunk(R,H,k){return HART.chunk(R,H,k)}
// small sprites (drawn once per screen size): a soft dot per colour, a bolt, a fuel can, the car body and its wheel
function hcDot(R,col){return HART.bit(R,'dot',col)}
function hcSpr(R,k,w,h,draw){if(R.spr[k])return R.spr[k];const c=hcCan(w,h);draw(c.getContext('2d'),c.width,c.height);return R.spr[k]=c}
// the car body; GFX-PET: with the rig, the back layer (.front: the front layer, .seat: the driver's [x, y, r] in body units)
function hcBody(R,H){const rig=typeof PETRIG!='undefined',P=rig?null:hcPetSpr(),k='body'+H.veh+H.paint+(H.top||'')+(P&&P.c?1:0)+(rig?'r':'');if(R.spr[k])return R.spr[k];const V=VEH[H.veh]||VEH.jeep,sc=R.sc,w=(V.L+160)*sc,h=170*sc;
  const c=hcCan(w,h);HC_CUT=rig?{}:null;try{drawVehicle(c.getContext('2d'),H.veh,c.width/2,h*.6,0,sc,H.paint,null,null,0,{top:H.top})}finally{var cut=HC_CUT;HC_CUT=null}
  const ink=b=>{b.ox=c.width/2;b.oy=h*.6;return typeof JFX!='undefined'?JFX.ink(b,Math.max(1.5,2.4*sc),{mix:.68}):b};
  if(!cut||!cut.back)return R.spr[k]=ink(c);
  const b=ink(cut.back);b.front=ink(c);b.seat=cut.seat;return R.spr[k]=b}
// GFX-PET: the driver, the child's pet rig (59c-petrig.js), in the window: it leans with the tilt and against the gas and brake,
// throws its arms up in the air (surprised in a flip), squashes on a landing, says oops on a crash and cheers at the flag
function hcDriver(H,R,dt){const b=hcBody(R,H),st=b.seat;if(!st||typeof PETRIG=='undefined')return null;
  const px=Math.round(4.4*st[2]*R.sc);if(!H.rig||Math.abs(H.rig.px-px)>px*.15){H.rig=PETRIG.make({px,ink:[Math.max(1,px/70),'--ill-ink',.7]});H.rig.px=px}
  const g=H.rig,ang=hcAng(H),air=H.air>.15&&H.crashT<=0;
  if(H.wasUp&&!air&&H.crashT<=0){g.land(H.sq||.5);if((H.sq||0)>.6)g.face('surprised',.4)}H.wasUp=air;
  if(H.result=='win')g.set('cheer');else if(H.crashT>0)g.set('oops');
  else if(air){g.set(Math.abs(H.airRot)>2.4?'fall':'jump',.3);if(H.air>.8&&Math.abs(H.airRot)<2.4)g.face('cheer',.2)}
  else g.set('steer',Math.max(-1,Math.min(1,ang*1.6+(H.brake&&(H.speed||0)>30?.45:0)-(H.gas?.35:0))));
  g.look(1,air?.5:-Math.max(-.6,Math.min(.6,ang*1.5)));g.update(dt,H.calm);return g}
// the driver between the body's two layers, in the body's frame (canvas pixels, origin at the body's origin): a little bigger than
// the old still picture, so head and shoulders fill the window and its face reads
function hcDriverDraw(x,b,g,sc){const[cx,cy,r]=b.seat,q=hcSeatBox(b.seat);x.save();x.beginPath();x.rect(q[0]*sc,q[1]*sc,(q[2]-q[0])*sc,(q[3]-q[1])*sc);x.clip();g.draw(x,cx*sc,(cy+r*1.9)*sc,r*4.4*sc);x.restore()}
// HERO-HILL: the 2D look's car as one picture: the body's back layer, the driver, the front layer, put together every other frame
// (copies 1:1 and the rig's parts at 30 a second), so a frame turns one picture with the car's tilt, not three
function hcCarPic(R,H,body,sc){if(!body.front)return body;let c=R.carc;if(!c||c.width!=body.width||c.height!=body.height||R.carB!==body){c=R.carc=hcCan(body.width,body.height);R.carB=body;R.carN=0}
  if(R.carN++%2)return c;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(body,0,0);
  if(H.rig&&H.rig.ready){x.save();x.translate(body.ox,body.oy);hcDriverDraw(x,body,H.rig,sc);x.restore()}x.drawImage(body.front,0,0);return c}
// the sun with its glow (or the moon, or the Earth seen from the Moon) and the drifting clouds, just after the sky's strip
function hcSun(x,R,wx,Wd){const H=HC,W=R.W,Hh=R.Hh,sc=R.sc,T=H.calm?0:H.t,sn=R.sun===undefined?(R.sun=HART.sun(R.A,sc)):R.sun;
  if(sn)x.drawImage(sn.c,Math.round(W*sn.x-sn.c.width/2),Math.round(Hh*sn.y-sn.c.height/2));
  const cl=HART.clouds(R);if(!cl)return;x.globalAlpha=cl.al;
  for(let i=0;i<5;i++){const a=cl.at[i],p=hcCloudAt(H,R,a,i,T);x.drawImage(cl.c,a[0],a[1],a[2],a[3],Math.round(p[0]),Math.round(p[1]),a[2],a[3])}x.globalAlpha=1}
// where cloud i (a: its box in the clouds' canvas) is at time T: each drifts at its own speed and moves a little with the camera
const hcCloudAt=(H,R,a,i,T)=>{const sp=R.W+a[2]+60*R.sc;return[(((i*.23+.07)*sp-H.camX*(.03+(i%2)*.025)*R.sc-T*(5+(i%3)*4)*R.dpr)%sp+sp)%sp-a[2],R.Hh*(.03+((i*7)%5)*.05)]};
function hcDraw(x,W,Hh,dpr){const H=HC,C=H.C,Wd=HCW[H.wi],wx=H.wx||'day',cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2,ang=hcAng(H);
  if(Math.abs(x.canvas.width-x.canvas.clientWidth*dpr)>2)H.size();
  const R=hcRC(H,W,Hh,dpr),sc=R.sc,sp=H.speed||0,T=H.calm?0:H.t,glOn=!!(H.gl&&!H.gl.off);
  if(H.camX==null){H.camX=cx;H.camY=cy;H.zm=1;H.ld=0;H.pit=0;H.sus=[0,0,0,0]}
  const now=performance.now(),fdt=H.lastF?Math.min(.1,(now-H.lastF)/1000):0,f60=fdt*60;H.lastF=now;
  // HERO-HILL: the camera looks further ahead the faster the car goes; the 3D look also steps back a little at speed and in the
  // air (the 2D look copies its cached pictures 1:1, so it keeps its scale). Calm mode: a steady camera
  {const u=Math.min(1,sp/(H.maxV*1.05));H.ld+=((H.calm?.35:u)-H.ld)*Math.min(1,.04*f60);H.zm+=((glOn&&!H.calm?1-.15*u-(H.air>.3?.04:0):1)-H.zm)*Math.min(1,.035*f60)}
  H.camX+=(cx+W*(.07+.13*H.ld)/sc-H.camX)*Math.min(1,.09*f60);H.camY+=(cy+30-H.camY)*Math.min(1,.07*f60);if(H.shake>0)H.shake-=1/60;
  const sh=H.shake>0&&!H.calm?Math.round((Math.random()-.5)*14*H.shake*dpr):0,zm=glOn?H.zm:1,zs=sc*zm;
  const SX=wxp=>(wxp-H.camX)*sc+W*.38+sh,SY=wy=>Hh*R.base-(wy-H.camY)*sc+sh,WX=sx=>(sx-W*.38)/zs+H.camX;H.sk=zs;H.sx0=W*.38+sh;H.sy0=Hh*R.base+sh;
  {if(typeof JFX!='undefined'){H.fxp=H.fxp||JFX.pool(30);H.fxp.frame(fdt);H.pcap=H.fxp.cap}
   const gas=!!H.gas;if(gas&&!H.gas0&&(H.speed||0)<80&&!H.calm)H.ant=.16;H.gas0=gas;H.ant=Math.max(0,(H.ant||0)-fdt);hcDriver(H,R,fdt);
   // the suspension, drawing only: each wheel hangs down in the air and springs back on the ground; the body squats on the gas
   // and dips on the brake (H.pit). None of it in calm mode
   const su=H.sus,dn=H.calm?0:1;for(let j=0;j<2;j++){const wh=j?H.w2:H.w1,tg=wh.g?0:6*dn;su[j+2]+=((tg-su[j])*170-su[j+2]*15)*fdt;su[j]=Math.max(-4,Math.min(8,su[j]+su[j+2]*fdt))}
   H.pit+=((H.calm||!(H.w1.g||H.w2.g)?0:H.brake&&sp>40?.055:H.gas&&H.fuel>0?-.04*(1-Math.min(1,sp/H.maxV)*.6):0)-H.pit)*Math.min(1,.14*f60)}
  // GL-01: the 3D look draws the sky, ranges, ground and car on its own canvas; this one is cleared and carries the rest
  const gl=!!(H.gl&&!H.gl.off&&hcGlFrame(H,W,Hh,dpr,sh)),left=WX(0)-80,right=WX(W)+80;
  if(typeof FPS!='undefined')FPS.tag=gl?'3D':'2D'; // GL-01: the speed box says which look is drawing
  if(gl)x.clearRect(0,0,W,Hh);
  else{
  // sky, clouds, parallax strips
  for(const q of R.lay){const l=hcStrip(R,H,q,H.camX);x.drawImage(q.c,Math.round(l),q.top);if(q.sky)hcSun(x,R,wx,Wd)}
  // the ground: cached chunks, and plain earth under them
  const dirt=HART.css(HART.mx(R.A.tone(Wd.dirt),'k',.5));
  for(let k=Math.floor(WX(0)/HC_CW);k<=Math.floor(WX(W)/HC_CW);k++){const ch=hcChunk(R,H,k),px=Math.round(SX(k*HC_CW)),py=Math.round(SY(ch.top));x.drawImage(ch.c,px,py);
    const yb=py+ch.c.height;if(yb<Hh){x.fillStyle=dirt;x.fillRect(px,yb-1,ch.c.width,Hh-yb+1)}}}
  x.textAlign='center';x.textBaseline='middle';
  // the 3D look's step back: the small things on this canvas are drawn through the same zoom, about the camera's point
  if(zm!==1)x.setTransform(zm,0,0,zm,(W*.38+sh)*(1-zm),(Hh*R.base+sh)*(1-zm));
  if(gl)hcGlLabels(x,H,SX,SY,left,right,sc);
  // checkpoints, the finish, the best
  C.cps.forEach((cpx,k)=>{if(!k||cpx<left||cpx>right)return;hcFlag(x,SX(cpx),SY(hcH(C,cpx)),sc,k<=H.cpi?'g':'o',C.endless?Math.round((cpx-60)/20)+' m':'')});
  if(H.best>5){const bx=60+H.best*20;if(bx>left&&bx<right)hcFlag(x,SX(bx),SY(hcH(C,bx)),sc*1.2,'y','Best')}
  if(H.dayX&&H.dayX>left&&H.dayX<right)hcFlag(x,SX(H.dayX),SY(hcH(C,H.dayX)),sc*1.3,H.dayHit?'g':'y','Today');
  if(C.fin!=null&&C.fin>left&&C.fin<right+200){const fin=HART.spr(R,'gate',150,220);x.drawImage(fin,Math.round(SX(C.fin)-fin.width/2),Math.round(SY(hcH(C,C.fin))-fin.height))}
  // pick-ups
  const can=HART.spr(R,'can',60,60);
  for(let k=0;k<C.fuel.length;k++){const fx=C.fuel[k];if(fx<left||fx>right||H.took.has('f'+k))continue;x.drawImage(can,Math.round(SX(fx)-can.width/2),Math.round(SY(hcH(C,fx)+(C.fuelH[k]?C.fuelH[k]*HC_PX:H.R+24)+Math.sin(T*3)*4)-can.height/2))}
  if(H.A.ball)for(let k=0;k<C.balloons.length;k++){const bx=C.balloons[k];if(bx<left||bx>right||H.took.has('a'+k))continue;hcBalloons(x,SX(bx),SY(hcH(C,bx)+60+Math.sin(T*2)*6),sc)}
  for(const z of C.looks){if(z.x1<left||z.x0>right)continue;const on=H.stopped,lk=HART.spr(R,'sign',130,130,on);
    x.fillStyle=hcA(on?'g':'b',.4);for(let q=z.x0;q<z.x1;q+=20){const a=SX(q),b=SY(hcH(C,q)),c=SX(q+12),d=SY(hcH(C,q+12));x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(c,d+6*sc);x.lineTo(a,b+6*sc);x.fill()}
    const mx=(z.x0+z.x1)/2;x.drawImage(lk,Math.round(SX(mx)-lk.width/2),Math.round(SY(hcH(C,mx))-lk.height))}
  // HERO2: a jump to let go of the gas for: yellow stripes up its ramp and the sign (the gas pedal crossed out) where the ramp begins
  for(const z of C.eases){if(z.x1<left||z.x0>right)continue;const es=HART.spr(R,'ease',110,150);
    for(let q=z.x0,j=0;q<z.x1-6;q+=20,j++){const a=SX(q),b=SY(hcH(C,q)),c=SX(q+12),d=SY(hcH(C,q+12));x.fillStyle=hcA(j%2?'k':'y',j%2?.5:.85);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(c,d+7*sc);x.lineTo(a,b+7*sc);x.fill()}
    x.drawImage(es,Math.round(SX(z.x0-30)-es.width/2),Math.round(SY(hcH(C,z.x0-30))-es.height))}
  // HERO-HILL-PLAY: a jump to take at full speed: green stripes up its ramp and the sign (the gas pedal with arrows up)
  for(const z of C.gos){if(z.x1<left||z.x0>right)continue;const es=HART.spr(R,'gosign',110,150);
    for(let q=z.x0,j=0;q<z.x1-6;q+=20,j++){const a=SX(q),b=SY(hcH(C,q)),c=SX(q+12),d=SY(hcH(C,q+12));x.fillStyle=hcA(j%2?'w':'g',j%2?.6:.85);x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(c,d+7*sc);x.lineTo(a,b+7*sc);x.fill()}
    x.drawImage(es,Math.round(SX(z.x0-30)-es.width/2),Math.round(SY(hcH(C,z.x0-30))-es.height))}
  for(let k=0;k<C.stars.length;k++){const s=C.stars[k];if(s.x<left||s.x>right||H.took.has('s'+k))continue;const st=HART.spr(R,'star',60,60),z=1+Math.sin(T*4)*.08;x.drawImage(st,SX(s.x)-st.width*z/2,SY(s.y)-st.height*z/2,st.width*z,st.height*z)}
  for(const px of C.pads){if(px<left||px>right)continue;for(let j=0;j<3;j++){const ax=SX(px+j*20),ay=SY(hcH(C,px+j*20)),u=H.calm?1:.55+.45*Math.sin(T*9-j*1.3);x.fillStyle=hcA('y1',.5*u);x.beginPath();x.moveTo(ax-3*sc,ay-18*sc);x.lineTo(ax+16*sc,ay-8*sc);x.lineTo(ax-3*sc,ay+2*sc);x.fill();x.fillStyle=hcC('o');x.beginPath();x.moveTo(ax,ay-14*sc);x.lineTo(ax+12*sc,ay-8*sc);x.lineTo(ax,ay-2*sc);x.fill()}}
  // bolts: gold nuts that turn as they hover (still in calm mode); each step of the turn is its own sprite, copied 1:1
  for(let j=Math.max(0,H.ci-3);j<C.coins.length;j++){const o=C.coins[j];if(o.x>right)break;if(o.x<left||H.took.has(j))continue;const nut=HART.turn(R,'nut',40,40,H.calm?0:Math.floor(T*7+j*1.3)%6);x.drawImage(nut,Math.round(SX(o.x)-nut.width/2),Math.round(SY(o.y)+Math.sin(T*4+j)*3*sc-nut.height/2))}
  if(H.pops.length){x.fillStyle=hcC('y');x.strokeStyle=hcC('n3');x.lineWidth=3*sc;x.font=`bold ${16*sc}px sans-serif`;for(const p of H.pops){x.globalAlpha=Math.min(1,p.l*2);x.strokeText('+1',SX(p.x),SY(p.y));x.fillText('+1',SX(p.x),SY(p.y))}x.globalAlpha=1}
  // bits: shaped and lit (HART.bitAt: each kept at a few sizes and copied 1:1): puffs grow as they fade
  for(let pi=0,pn=H.parts.length+(H.jp?H.jp.length:0);pi<pn;pi++){const d=pi<H.parts.length?H.parts[pi]:H.jp[pi-H.parts.length];x.globalAlpha=Math.max(0,Math.min(1,d.l*1.6))*(d.smoke?.55:1);if(d.star)hcStarD(x,SX(d.x),SY(d.y),7*sc);
    else{const kd=d.k||(d.smoke?'puff':'dot'),r=(kd=='puff'?d.s*1.5+(.8-Math.min(.8,d.l))*(d.smoke?20:26):d.s*1.3)*sc,b=HART.bitAt(R,kd,d.c,r*2);x.drawImage(b,Math.round(SX(d.x)-b.width/2),Math.round(SY(d.y)-b.height/2))}}x.globalAlpha=1;
  if(H.gho)hcGhostDraw(x,R,H,SX,SY,sc,left,right);
  if(H.boss)hcRivalDraw(x,R,H,SX,SY,sc,left,right,T); // G-MOVES: the rival (both looks draw it here, behind the car)
  // the car from its sprites (it blinks while it starts again); in the 3D look only its balloons are drawn here
  if(gl){if(H.ballT>0&&(H.crashT<=0||Math.floor(H.crashT*8)%2)){const lift=H.R+6,bx=SX(cx)-Math.sin(ang)*lift*sc,by=SY(cy)-Math.cos(ang)*lift*sc;hcBalloons(x,bx,by-90*sc,sc,bx,by-40*sc)}}
  else if(H.crashT<=0||Math.floor(H.crashT*8)%2){const dist=Math.max(0,(cy-hcH(C,cx))*sc),V=VEH[H.veh]||VEH.jeep,sd=hcSpr(R,'shd'+H.veh,(V.L+70)*sc,22*sc,(y,w,h)=>y.drawImage(HART.bit(R,'puff','k'),0,0,w,h));x.globalAlpha=Math.max(.12,.55-dist/420);x.drawImage(sd,Math.round(SX(cx)-sd.width/2),Math.round(SY(hcH(C,cx))-9*sc));x.globalAlpha=1;
    const lift=H.R+6,bx=SX(cx)-Math.sin(ang)*lift*sc,by=SY(cy)-Math.cos(ang)*lift*sc;
    if(H.ballT>0)hcBalloons(x,bx,by-90*sc,sc,bx,by-40*sc);
    const body=hcBody(R,H),q=H.sq||0,su=H.sus;x.save();x.translate(bx,by);x.rotate(-ang);x.save();x.translate(0,-H.bob*sc);x.rotate(H.pit+(H.wobT>0&&!H.calm?Math.sin(H.wobT*42)*.16*H.wobT:0));{if(q)x.scale(1+.08*q,1-.15*q);if(H.ant>0)x.rotate(-.05*Math.sin(H.ant/.16*Math.PI))}x.drawImage(hcCarPic(R,H,body,sc),-body.ox,-body.oy);
    if(H.crates){x.scale(sc,sc);const cp={jeep:[-46,-27],buggy:[-30,-12],monster:[-50,-30],bike:[-26,-20],tractor:[14,-26],bus:[-30,-50]}[H.veh]||[-40,-18];
      for(let i=0;i<H.crates;i++){const ox=cp[0]+(i==2?9:i*18),oy=cp[1]-(i==2?17:0)-17;x.fillStyle=hcC('n');x.strokeStyle=hcC('n3');x.lineWidth=2;x.fillRect(ox,oy,17,17);x.strokeRect(ox,oy,17,17);x.fillStyle=hcA('w',.3);x.fillRect(ox+1,oy+1,15,3);x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+17,oy+17);x.moveTo(ox+17,oy);x.lineTo(ox,oy+17);x.stroke()}}
    x.restore();
    // the wheels on their springs: they hang lower in the air and flatten a little under the load of a landing
    const wr=V.R*sc,wh=hcSpr(R,'wh'+H.veh+H.paint+(H.rim||''),wr*2+12*sc,wr*2+12*sc,(y,w,h)=>wheel(y,w/2,h/2,0,sc,0,0,0,H.paint,V.R,H.rim)),wy=V.R+6,fl=H.calm?0:.035+.11*q;
    [[-V.L/2,H.w1.rot,su[0]],[V.L/2,H.w2.rot,su[1]]].forEach(([ox,rot,dz])=>{x.save();x.translate(ox*sc,(wy+dz+V.R*fl)*sc);x.scale(1+fl*.7,1-fl);x.rotate(rot+ang);x.drawImage(wh,-wh.width/2,-wh.height/2);x.restore()});
    x.restore()}
  if(zm!==1)x.setTransform(1,0,0,1,0,0);
  // the foreground strip (in front of the earth at the bottom)
  if(!gl){const l=hcFore(R,H,H.camX);x.drawImage(R.fore.c,Math.round(l),Hh-R.fore.c.height)}
  // weather: one path a frame
  if(wx=='rain'||wx=='snow'||wx=='ash'||wx=='dust'){const n=wx=='rain'?70:50,fall=wx=='rain'?520:wx=='dust'?30:90,drift=wx=='dust'?-260:-40;x.fillStyle=x.strokeStyle=hcC(wx=='ash'?'e3':wx=='dust'?'t':'w');x.globalAlpha=wx=='rain'?.55:.8;x.lineWidth=1.5*dpr;x.beginPath();
    for(let i=0;i<n;i++){const px=(((i*97.3+T*drift*dpr-H.camX*sc*.6)%W)+W)%W,py=(((i*61.7+T*fall*dpr)%Hh)+Hh)%Hh;if(wx=='rain'){x.moveTo(px,py);x.lineTo(px-3*dpr,py+12*dpr)}else{const z=(2+(i%3))*dpr;x.rect(px,py,z,z)}}
    wx=='rain'?x.stroke():x.fill();x.globalAlpha=1}
  // embers rising over the volcano (a few squares in one path; still in calm mode)
  if(R.A.embers&&wx!='rain'){x.fillStyle=hcC('o1');x.globalAlpha=.8;x.beginPath();for(let i=0;i<16;i++){const px=(((i*137.3-T*(14+i%5*6)*dpr-H.camX*sc*.2)%W)+W)%W,py=Hh-(((i*83.1+T*(26+i%4*9)*dpr)%(Hh*.8))+Hh*.8)%(Hh*.8),z=(1.6+(i%3))*dpr;x.rect(px+Math.sin(T*2+i)*6*dpr,py,z,z)}x.fill();x.globalAlpha=1}
  // night: the dark is one shape with holes for the headlights and the glow round the car
  if(wx=='night'){const vx=W*.38+sh+(cx-H.camX)*zs,vy=Hh*R.base+sh-(cy-H.camY)*zs-20*zs,dx=Math.cos(ang),dy=-Math.sin(ang),L1=520*zs,s2=.42;x.fillStyle=hcA('sc-night',.62);x.beginPath();x.rect(0,0,W,Hh);
    x.moveTo(vx+dx*30*zs,vy+dy*30*zs);x.lineTo(vx+(dx*Math.cos(s2)-dy*Math.sin(s2))*L1,vy+(dy*Math.cos(s2)+dx*Math.sin(s2))*L1);x.lineTo(vx+(dx*Math.cos(-s2)-dy*Math.sin(-s2))*L1,vy+(dy*Math.cos(-s2)+dx*Math.sin(-s2))*L1);x.closePath();
    x.moveTo(vx+120*zs,vy);x.arc(vx,vy,120*zs,0,7);x.fill('evenodd');x.fillStyle=hcA('sc-night',.26);x.beginPath();x.moveTo(vx+120*zs,vy);x.arc(vx,vy,120*zs,0,7);x.fill()}
  // speedometer: the dial is a sprite (HART.dial); the needle, the lit part of the band and the number are drawn each frame
  const gr=Math.round(Math.min(W,Hh)*.09),gx=W/2,gy=Hh-Math.round(8*dpr),spd=Math.round(sp/20*3.6),fr=Math.min(1,sp/(H.maxV*1.15)),dl=HART.dial(R,gr),na=Math.PI+Math.PI*fr;
  x.drawImage(dl,Math.round(gx-dl.width/2),Math.round(gy-dl.height+4));x.lineWidth=gr*.1;x.strokeStyle=hcC(sp/H.maxV>.85?'r':fr>.55?'y':'g');x.beginPath();x.arc(gx,gy,gr*.84,Math.PI,na);x.stroke();
  x.strokeStyle=hcC('w');x.lineWidth=gr*.05;x.lineCap='round';x.beginPath();x.moveTo(gx+Math.cos(na)*gr*.62,gy+Math.sin(na)*gr*.62);x.lineTo(gx+Math.cos(na)*gr*.94,gy+Math.sin(na)*gr*.94);x.stroke();x.lineCap='butt';
  x.fillStyle=hcC('w');x.font=`bold ${gr*.4}px sans-serif`;x.fillText(spd,gx,gy-gr*.3);x.font=`${gr*.18}px sans-serif`;x.fillText('km/h',gx,gy-gr*.04);
  hcHud(H)}
function hcBalloons(x,px,py,sc,tx,ty){const cols=['r','y','b'];x.strokeStyle=hcC('e2');x.lineWidth=1.5*sc;for(let i=0;i<3;i++){const bx=px+(i-1)*16*sc,by=py-(i==1?10:0)*sc;x.beginPath();x.moveTo(bx,by+16*sc);x.lineTo(tx??px,ty??py+50*sc);x.stroke()}
  for(let i=0;i<3;i++){const bx=px+(i-1)*16*sc,by=py-(i==1?10:0)*sc;x.fillStyle=hcC(cols[i]);x.beginPath();x.ellipse(bx,by,12*sc,15*sc,0,0,7);x.fill();x.fillStyle=hcA('w',.6);x.beginPath();x.ellipse(bx-4*sc,by-5*sc,3*sc,5*sc,-.4,0,7);x.fill()}}
function hcStarD(x,px,py,r){x.fillStyle=hcC('y');x.strokeStyle=hcC('y3');x.lineWidth=Math.max(1,r*.12);x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;x.lineTo(px+Math.cos(a)*q,py+Math.sin(a)*q)}x.closePath();x.fill();x.stroke()}
// HERO2: is the car on a marked ramp (from a car's length before its stripes), or in the air just past its top?
function hcEaseAt(H){const cx=(H.w1.x+H.w2.x)/2;return H.crashT<=0&&H.C.eases.some(z=>cx>z.x0-60&&(cx<z.x1||cx<z.x1+500&&!H.w1.g&&!H.w2.g))}
// the HUD numbers (DOM): fuel gauge, distance or distance to the flag, bolts
function hcHud(H){const f=$('#hcf');if(f){const v=Math.round(H.fuel);if(v!==H._fv){H._fv=v;f.style.transform=`scaleX(${(v/100).toFixed(2)})`;f.parentNode.parentNode.classList.toggle('low',v<25)}}
  const C=H.C,m=Math.floor((H.maxX-60)/20),d=$('#hcd');
  if(d){const L=C.fin!=null?Math.floor((C.fin-60)/20):0,txt=C.fin!=null?`${Math.min(m,L)} / ${L} m`:`${m} m`;if(txt!==H._dt){H._dt=txt;d.textContent=txt;const pb=$('#hcpb'),goal=C.fin!=null?L:Math.max(H.best,100)*1.05;if(pb)pb.style.transform=`scaleX(${Math.min(1,m/goal).toFixed(3)})`;
    const bs=$('#hcbest');if(bs){bs.style.left=Math.min(100,H.best/goal*100)+'%';bs.style.display=C.fin==null&&H.best>5?'block':'none'}}}
  const b=$('#hcb');if(b&&b.textContent!=String(H.bolts))b.textContent=H.bolts;
  if(H.tgt){if(H.starN!==H._sn){H._sn=H.starN;const e=$('#hcst');if(e)[...e.children].forEach((c,k)=>c.classList.toggle('on',k<H.starN))}
    const sec=Math.max(0,Math.floor(H.t-H.t0));if(sec!==H._sec){H._sec=sec;const e=$('#hctt');if(e){e.textContent=sec;e.parentNode.classList.toggle('late',sec>=H.tgt)}}
    // the coach (first world): in the air the pedal that brings the car level wears a ring (Gas tips the nose down, Brake up)
    if(H.coach){const air=!H.w1.g&&!H.w2.g&&H.air>.12&&H.crashT<=0&&!hcEaseAt(H),cx=(H.w1.x+H.w2.x)/2,e=air?hcWrap(hcAng(H)-hcSlopeL(C,cx+(H.w1.x-H.w1.px)*40)):0,tip=e>.22?1:e<-.22?2:0;
      if(tip!==H._tip){H._tip=tip;const pg=$('#pg'),pb=$('#pb');if(pg)pg.classList.toggle('tip',tip==1);if(pb)pb.classList.toggle('tip',tip==2)}}}
  // HERO2: on a jump to let go of the gas for, the gas pedal shows a yellow ring (the same yellow as the stripes on the ramp)
  if(C.eases.length){const ez=hcEaseAt(H);if(ez!==H._ez){H._ez=ez;const pg=$('#pg');if(pg)pg.classList.toggle('ease',ez)}}
  // G-MOVES: the rival's dot (looked up once; moved by transform, a layer of its own: no layout each frame)
  if(H.boss&&C.fin){const rv=H._rvEl||(H._rvEl=$('#hcrv'));if(rv){const f=Math.round(((H.boss.x||60)-60)/(C.fin-60)*200)/2;if(f!==H._rv){H._rv=f;rv.style.transform=`translateX(${f}%)`}}}}
// G-MOVES: the rival's truck, a small sprite drawn once (body in its helmet colour, two wheels, a round head), on the road at its place
function hcRivalDraw(x,R,H,SX,SY,sc,left,right,T){const C=H.C,rx=H.boss.x!=null?H.boss.x:hcRivalX(H);if(rx<left||rx>right)return;const B=HC_BOSS[H.wi];
  // review fix (perf): the truck alone in a small sprite, the name in a sprite of its own drawn upright above it; no alpha, no
  // rotation on (nearly) flat ground
  const spr=hcSpr(R,'rival'+H.wi,124*sc,84*sc,(y,w,h)=>{const s=sc,cx=w/2,gy=h-6*s;
    y.fillStyle=hcC(B[2]+'2');rr(y,cx-54*s,gy-44*s,108*s,30*s,10*s);y.fill();y.fillStyle=hcC(B[2]);rr(y,cx-52*s,gy-46*s,104*s,26*s,10*s);y.fill();
    y.fillStyle=hcC('w');rr(y,cx-4*s,gy-70*s,34*s,26*s,6*s);y.fill();y.fillStyle=hcC('c1');rr(y,cx,gy-66*s,26*s,18*s,4*s);y.fill();
    y.fillStyle=hcC(B[2]+'2');y.beginPath();y.arc(cx+11*s,gy-56*s,10*s,Math.PI,0);y.fill();y.fillStyle=hcC('w');y.beginPath();y.arc(cx+16*s,gy-58*s,3.4*s,0,7);y.fill(); // the driver, facing ahead
    y.fillStyle=hcC('k');y.beginPath();y.arc(cx+17*s,gy-58*s,1.8*s,0,7);y.fill();
    y.fillStyle=hcC('e3');for(const ox of[-34,34]){y.beginPath();y.arc(cx+ox*s,gy-12*s,17*s,0,7);y.fill()}
    y.fillStyle=hcC('e1');for(const ox of[-34,34]){y.beginPath();y.arc(cx+ox*s,gy-12*s,7*s,0,7);y.fill()}
    y.fillStyle=hcC('y');rr(y,cx+46*s,gy-42*s,8*s,8*s,2*s);y.fill()}); // a headlight at the front
  const lab=hcSpr(R,'rivaln'+H.wi,Math.max(40,B[0].length*11+16)*sc,26*sc,(y,w,h)=>{const s=sc;
    y.fillStyle=hcC('w');y.font=`bold ${15*s}px sans-serif`;y.textAlign='center';y.textBaseline='middle';y.strokeStyle=hcC('k');y.lineWidth=4*s;y.strokeText(B[0],w/2,h/2);y.fillText(B[0],w/2,h/2)});
  const a=hcSlope(C,rx),px=SX(rx),py=SY(hcH(C,rx)),ox=-spr.width/2,oy=-spr.height-12*sc; // the wheels where they were on the old, taller sprite
  if(Math.abs(a)<.03)x.drawImage(spr,px+ox,py+oy);
  else{x.save();x.translate(px,py);x.rotate(-a);x.drawImage(spr,ox,oy);x.restore()}
  x.drawImage(lab,px-lab.width/2,py+oy-lab.height-4*sc)}
