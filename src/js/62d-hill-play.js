/* ---------- 4x4 Hill Climb, HERO-HILL-PLAY (owner decision 2026-12-01: "Where's the gameplay?"): the driver who reads the road and the ghost ----------
   In the hillart part (tools/build.py), loaded with the Game Room beside 62-hill.js (games was over its 400 KB warning with these):
   hcBot      one step's pedals of a driver who reads the road; the tests drive every stage with it, the demo ghost is its drive
   hcGhost*   a stage's best drive kept as text (S.garage.gh), where it was at a time, the demo ghost, and its picture on the road
   Everything here is called only while a stage is driven or banked (hcStart, hcBank, hcDraw), never when 62-hill.js loads. */
/* ---- the rules (the numbers are in 62-hill.js: HC_TIP ... HC_GH_DT, and per help level in HC_AS) ----
   Air control: in the air Gas tips the nose down and Brake tips it up (HC_TIP). A flat landing after real air (both wheels down
   together, the car level with the ground: HC_FLAT) gives a short boost (HC_BOOST s); a landing more than HC_ROUGH rad off level
   wobbles (speed lost, up to HC_WOB of it); far off it flips, as before.
   Fuel: on a stage the tank holds HC_TANK s of gas (more with the tank upgrade), coasting burns none, cans refill it (a can may
   hang in the air on a line that needs speed, or sit low past a jump). An empty tank ends the drive at every help level.
   HERO-HILL-GAUGES: mistakes cost the truck, not fuel (the truck gauge, HC_HP below).
   Driving help softens, it does not drive: it levels the car only when it is more than its band off level (so a flat landing is
   always the child's own) and the pedals are let go, burns less fuel, and softens a rough landing.
   Stars: 1 the stage's goal, 2 its three hidden stars (low past a jump: ease off; high over one: full speed; at the lookout: stop),
   3 its target time. A ghost of the child's best drive on each stage (S.garage.gh) drives along. */
/* ---- the save (garageS in 62-hill.js) ----
   HERO-HILL-PLAY (owner decision 2026-12-01): the stars are won by skill now (1 the goal, 2 the three hidden stars, 3 the target
   time), so the two mission stars of an older save start again at zero. Nothing that was open closes: a stage that had any star
   keeps its first star, and the number of stars the save had is kept as a key (os) that opens what stars open (hcKey).
   sv 2 marks a save with the new stars. bt {stageId: best seconds}, gh {stageId: the best drive's ghost, hcGhostPack} */
// HERO-HILL-PLAY: a driver who reads the road, one step's pedals (H.gas, H.brake). It levels the car in the air for the ground it
// will land on, eases off when the nose lifts, and coasts down steep slopes when the tank is low. mode 'stars': it also slows
// before a low hidden star and stops at the lookout; mode 'race': it goes for the time. The tests drive every stage with it, and
// the demo ghost of a stage not yet won is its 'stars' drive (hcGhostDemo).
function hcBot(H,mode){const C=H.C,air=!H.w1.g&&!H.w2.g,cx=(H.w1.x+H.w2.x)/2,vx=(H.w1.x-H.w1.px)*120,av=hcAV(H)*120;
  let cap=1e9;
  if(mode!='race'){ // slow in good time: no faster than 0.8 of top speed from 45 m before (on the ground, no boost), then down to a crawl
    const pit=C.pits.some(p=>p.x0>cx-20&&p.x0<cx+HC_BOT_PIT);C.stars.forEach((q,k)=>{const m=q.x-cx;if(!pit&&!H.took.has('s'+k)&&q.hm<1&&m>-50&&m<1200)cap=Math.min(cap,H.maxV*.8,Math.sqrt(16900+1300*Math.max(0,m-300)))});
    if(!H.stopped)for(const z of C.looks){const m=(z.x0+z.x1)/2-cx;if(m>-40&&m<1200)cap=Math.min(cap,H.maxV*.8,m<400?Math.max(0,m*.7):Math.sqrt(78400+1300*(m-400)))}}
  if(air){ // where it comes down: the flight ahead in steps of 0.05 s
    const vy=((H.w1.y-H.w1.py)+(H.w2.y-H.w2.py))*60,g=HCW[H.wi].g*(H.ballT>0?.45:1)*(H.gm||1);let x=cx,y=(H.w1.y+H.w2.y)/2-H.R,t=0;
    while(t<3&&y>hcHL(C,x)){t+=.05;x=cx+vx*t;y=(H.w1.y+H.w2.y)/2-H.R+vy*t-g*t*t/2}
    const e=hcWrap(hcAng(H)-hcSlopeL(C,x,30))+av*.14,up=HC_TIP<0?e>.07:e<-.07,dn=HC_TIP<0?e<-.07:e>.07;H.gas=up&&H.fuel>0&&t>HC_BOT_LET;H.brake=dn}
  else{const err=hcWrap(hcAng(H)-hcSlopeL(C,cx,20)),low=H.fuel<35&&hcSlope(C,cx+30)<-.22&&vx>H.maxV*.6,wh=H.w1.g&&!H.w2.g&&err>.45; // wh: a wheelie
    H.gas=!wh&&vx<cap&&!low;H.brake=(wh&&err>.8)||(vx>cap+(cap<60?4:40)&&vx>0)}}
/* ---- HERO-HILL-PLAY: the ghost, the child's best drive on a stage as a faint car to race. A drive is recorded every HC_GH_DT s
   (H.rec: x, y, tilt of the car's middle) and kept as text, 5 characters a sample (x in steps of 3 px, y of 2 px, 64 tilts):
   about 0.6 KB a stage. hcGhostAt gives the place at a time, null once the ghost is at the flag. A stage of the first world not
   won yet shows a demo ghost instead: the stars drive of the driver who reads the road (hcBot), made when the stage starts. */
const HC_GC='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',HC_GD={};
// HERO-HILL-LONG (owner decision 2026-12-02, longer roads): a road longer than 420 m keeps a sample every k*0.15 s (H.gdt) and its
// places in steps of 3k px (k from the road's length, so 4095 steps reach past its flag); Green Meadow's base roads keep k=1 and their
// saved ghosts read as before
function hcGhostPack(rec,k=1){let s='';for(let i=0;i+2<rec.length;i+=3){const x=Math.max(0,Math.min(4095,Math.round(rec[i]/(3*k)))),y=Math.max(0,Math.min(4095,Math.round(rec[i+1]/2)+2048)),a=Math.max(0,Math.min(63,Math.round((hcWrap(rec[i+2])+Math.PI)/(2*Math.PI)*63)));
  s+=HC_GC[x>>6]+HC_GC[x&63]+HC_GC[y>>6]+HC_GC[y&63]+HC_GC[a]}return s}
function hcGhostAt(g,t,dt=HC_GH_DT){const n=g.length/5|0,f=t/dt,i=Math.floor(f),xu=3*Math.max(1,Math.round(dt/HC_GH_DT));if(!(i>=0)||i>=n-1)return null;
  const at=k=>{const o=k*5,c=j=>HC_GC.indexOf(g[o+j]);return[(c(0)*64+c(1))*xu,(c(2)*64+c(3)-2048)*2,c(4)/63*2*Math.PI-Math.PI]},a=at(i),b=at(i+1),u=f-i;
  return{x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,a:a[2]+hcWrap(b[2]-a[2])*u}}
function hcGhostDemo(wi,si,gv){const id=HC_ST[wi][si][0]+'~'+(gv|0);if(HC_GD[id])return HC_GD[id];const H=hcNew(wi,si,{rec:true,gv});let n=0;while(!H.over&&n++<24000){hcBot(H,'stars');hcStep(H,1/120)}return HC_GD[id]=hcGhostPack(H.rec,H.gdt/HC_GH_DT)}
// HERO-HILL-PLAY: the ghost: the car's own picture, faint, where the best drive was at this time (a small star over the demo ghost)
function hcGhostDraw(x,R,H,SX,SY,sc,left,right){const p=hcGhostAt(H.gho,H.t-(H.ghoDemo?H.t0:0),H.gdt);if(!p||p.x<left||p.x>right)return;
  // the car drawn once, washed pale (the same in both looks), then copied at its place and tilt
  const V=VEH[H.veh]||VEH.jeep,g=hcSpr(R,'ghost'+H.veh+H.paint,(V.L+130)*sc,190*sc,(y,w,h)=>{drawVehicle(y,H.veh,w/2,h/2,0,sc,H.paint,0,0,0,{});y.globalCompositeOperation='source-atop';y.fillStyle=hcA('w',.55);y.fillRect(0,0,w,h)});
  const lift=H.R+6,bx=SX(p.x)-Math.sin(p.a)*lift*sc,by=SY(p.y)-Math.cos(p.a)*lift*sc;
  x.save();x.globalAlpha=.5;x.translate(bx,by);x.rotate(-p.a);x.drawImage(g,-g.width/2,-g.height/2);x.restore();
  if(H.ghoDemo){x.globalAlpha=.85;hcStarD(x,bx,by-78*sc,9*sc);x.globalAlpha=1}}
/* ---- HERO-HILL-FAIL (owner decision 2026-12-02: "There needs to be a way to fail a level and skill to pass it") and
   HERO-HILL-GAUGES (owner decision 2026-12-02, after v209: "needs to tell them why they are running out of gas ... it is more like
   they are running out of health from bad jumps sometimes than gas ... explained better or 2 gauges one for gas and one for
   health") ----
   Two gauges on a stage drive (not a rival run, not a distance or daily drive: those keep their own fuel rules and have no truck
   gauge), each with its own way to end the drive and its own card (hcFailCard):
     fuel   only driving burns it (Gas on the ground, more in the air: HC_AS burn, airb); fuel cans fill it. Mistakes cost no fuel.
            An empty tank ends the drive HC_DRY s after it runs dry (or at once when stuck, or at a crash): "Out of gas!"
     truck  H.hp (100 like new, 5 segments of 20 on the HUD; unset until the first knock, hcHp): every mistake knocks some off
            (HC_HP), at 0 the drive ends where the truck is: the broken-truck card. A knock is:
       tow   a crash (a flip, a pit, a nose-first landing): back to the checkpoint, 40 (two segments)
       save  a flip that driving help sets back on its wheels: 40 (the flip was the child's; help only spares the walk back)
       spin  landing with the gas held down (the wheels spin): 50 after real air (HC_HP.air s or more), 20 after a little hop
             (HC_HP.hop of it: rollers throw the car for a moment and nobody lets go for those); a crate falls off. A nose-first
             landing on the gas costs a whole spin's share (50) too
       bump  any other rough landing (more than HC_ROUGH off level): 10, and a crate falls off
       nose  landing nose-first (more than HC_HP.nose rad nose down) is a crash
     Help softens no knock and checkpoints repair nothing: either let the mash and random drivers through at Most help, and a
     repair of 17 a checkpoint carried a held gas to the flag (tools/hill-bots.js --bots; docs/PROGRESS.md HERO-HILL-GAUGES).
     Help softens the drive instead: the car levels itself, help sets a flip back on its wheels, less fuel burns.
   The why, at the moment, mostly without words (hcOuch): the truck gauge loses its segments, flashes and shakes; the truck puffs
   grey smoke, wobbles and clanks; a picture pops up over it for 1.2 s: the gas pedal crossed out (the road's "let go" sign) for a
   landing on the gas, a bumpy landing, a crash. The words beside the pictures and on the cards wait for the owner (HC_W2, off).
   Driving help levels the car in the air (gain A.lg, for the ground A.look s ahead), but only after the pedals are let go for
   A.wait s (so holding the gas never lands well).
   First Hills (m1) at Most help is the gentle first lesson (HC_TUT): landing on the gas, nose-first, roughly or set back on the
   wheels by help costs nothing there, so a child who only holds the gas still reaches the flag; a crash still costs and a broken
   truck or an empty tank still ends it. tools/hill-bots.js --bots checks the rules with drivers who hold the gas, mash it, press
   at random, a young child (0.5 s late, some wrong presses) and an expert. */
const hcRun=H=>!!(H.st&&!H.boss);
// a rival run keeps the help it had before (HERO-HILL-PLAY's HC_AS: it levels a car with the gas held), so the rival can still be
// beaten by a held gas with Most help by the third run and always at the cap (G-MOVES); it is a race, not a stage to pass
const HC_AS_RIVAL=[{air:1,lift:1,lvl:0,free:0,band:0,wh:0,tc:0,soft:0,ball:0,save:0,burn:1,airb:2.5,rough:1},
  {air:1,lift:1,lvl:0,free:.07,band:.3,wh:0,tc:0,soft:60,ball:0,save:1,burn:.9,airb:2.5,rough:1},
  {air:.7,lift:.85,lvl:.02,free:.05,band:.3,wh:.01,tc:.5,soft:130,ball:1,save:1,burn:.75,airb:1.6,rough:.9},
  {air:.35,lift:.6,lvl:.07,free:0,band:.3,wh:.02,tc:1,soft:200,ball:1,save:1,burn:.6,airb:1,rough:.8}];
/* ---- R9 fix 8 (owner decision 2026-12-23): quiet help (ez), on top of the driving help level, stage drives only ----
   Nothing on the screen names it. The level is in the drive's help numbers (H.A.ez; hcAsOf gives them):
     1  a tank lasts longer (HC_EZ_BURN of the fuel) and a knock costs the truck half
     2  the same tank, and only a crash knocks the truck (as in the first lesson), so holding the gas can reach the flag
   The first two stages are the lesson for Pre-K to 2nd grade, stage 1 for everyone: level 2, with Most help's car in Auto.
   Any other stage: two failed drives (no gas, or a broken truck) that ended within HC_EZ_NEAR m of each other give level 1, two
   more level 2, until the stage is won (S.garage.ez {s: stage id, x: metres, n: failures there}, one stage at a time).
   Driving help set to off stays off. The road, the car's speed and the stars' goals are the same, so times and ghosts are too. */
const HC_EZ_BURN=.55,HC_EZ_NEAR=40;
const hcEzGet=g=>{const e=g.ez;return e&&typeof e=='object'&&hcStage(e.s)&&e.n>=1&&e.n<=9&&Number.isInteger(e.n)&&e.x>=0&&e.x<1e5?e:null};
// what hcStart adds to a stage drive's options: {ez} and, in the lesson with Auto, {as: 3}
function hcEzOf(wi,si,boss){if(boss||si==null||hcAsPick()===0)return{};
  const e=hcEzGet(garageS()),n=e&&e.s==HC_ST[wi][si][0]?e.n:0;
  if(wi==0&&(si==0||si==1&&hcGv()==0))return hcAsPick()=='auto'?{ez:2,as:3}:{ez:2};
  return{ez:n>=4?2:n>=2?1:0}}
function hcEzNote(H,g){const id=H.st[0],e=hcEzGet(g);if(H.boss||!hcStage(id))return;
  if(H.result=='win'){if(e&&e.s==id)delete g.ez;return}
  if(H.result!='fuel'&&H.result!='broke')return;
  const x=Math.round((H.maxX-60)/HC_PX),same=e&&e.s==id,near=same&&Math.abs(e.x-x)<=HC_EZ_NEAR;
  g.ez={s:id,x,n:near?Math.min(9,e.n+1):same&&e.n>=2?e.n:1}}
const hcAsOf=(boss,as,ez)=>{const A=(boss?HC_AS_RIVAL:HC_AS)[as];return ez?Object.assign({},A,{ez,burn:A.burn*HC_EZ_BURN}):A};
const HC_HP={tow:40,save:40,spin:50,bump:10,nose:.9,air:.5,hop:.4},HC_DRY=2,HC_TUT=3;
var HC_BOT_LET=.25,HC_BOT_PIT=400; // the expert lets go of the gas this many s before it lands (HERO-HILL-GAUGES: .15 -> .25, a landing on the gas costs the truck now)
const hcTut=H=>H.A.ez>1||H.wi==0&&H.si==0&&H.as>=HC_TUT;
// landing on the gas: a rough landing (not in the first lesson). HERO-HILL-GAUGES: the pedal held counts, also with an empty tank
const hcSpin=(H,gas)=>(gas||H.gas)&&hcRun(H)&&!hcTut(H);
// the truck gauge: 100 like new (H.hp is set at the first knock)
const hcHp=H=>H.hp==null?100:H.hp;
// a mistake k ('tow', 'save', 'bump'; e: how far the nose was down, gas: the gas held); true when the landing is a crash (the
// crash or help's save then calls again). A knock that breaks the truck stops it where it is (H.why 'broke', the crash's pause),
// and hcDry ends the drive
function hcHit(H,k,e,gas){if(!hcRun(H))return false;const t=hcTut(H);if(t&&k!='tow')return false;gas=gas||H.gas;
  const cr=k=='bump';if(cr){if(e>HC_HP.nose){H.nnose=(H.nnose||0)+1;H.ouN=gas?2:1;return true}if(gas)k='spin'}
  const sp=HC_HP.spin*(H.air<HC_HP.air?HC_HP.hop:1),d=k=="spin"?sp:Math.max(HC_HP[k],H.ouN==2?HC_HP.spin:0);
  H.hp=Math.max(0,hcHp(H)-(H.A.ez?d/2:d));H['n'+k]=(H['n'+k]||0)+1;
  if(H.ui)hcOuch(H,H.ouN==2?'spin':k);H.ouN=0;
  if(H.hp<=0&&k!='tow'&&H.crashT<=0){H.crashT=1.2;H.why='broke';H.combo=0}
  else if(cr&&H.crates)hcCrate(H); // a crate falls off (not when the knock broke the truck: the drive ends, no load-up restart)
  return false}
// after a crash (or the pause of a broken truck): a broken truck or an empty tank ends the drive instead of the restart
function hcDry(H){if(!hcRun(H))return false;if(hcHp(H)<=0){H.over=true;H.result='broke';return true}if(H.fuel>0)return false;H.over=true;H.result='fuel';return true}
// the tank empty for HC_DRY s in a row (called each step while it is empty)
function hcDryT(H,dt){if(!hcRun(H))return false;const k=Math.round(H.t/dt);H.dryT=H.dryK==k-1?H.dryT+dt:dt;H.dryK=k;return H.dryT>HC_DRY}
/* ---- HERO-HILL-GAUGES: the truck gauge, the why at the moment, the two fail cards, the words that wait for the owner ----
   hcHpEl(H)   the truck gauge for the drive's second row (stage drives only): the child's own kind of vehicle as a small picture
               (HC_TRK, the same truck as in the pop-ups) and 5 segments; the segments are set only when a knock lands (hcHpSet), never per frame
   hcOuch(H,k) a knock on the screen: the gauge loses its segments, flashes and shakes; grey smoke from the truck, a wobble, a clank,
               a short buzz; a picture of the cause pops up over the truck for HC_OUCH_MS (and its words with HC_W2)
   hcFailCard  the card of a drive that ran out of gas or broke the truck (hcStageCard, 62-hill.js), with the empty gauge's picture
   Why a truck and segments, not hearts: the bar belongs to the truck the child drives, so it reads as "how is my truck", not as
   lives; a knock takes whole segments a child can count (a crash two, a landing on the gas two and a half, a bump half of one). */
// HC_W2: the gauges' sentences, on (owner approval 2026-12-02: the owner approved all the Hill Climb words). The preview switch
// (?hcwords=1 on a *.vercel.app address or this computer, hcW2Preview) is kept but harmless now: it can only turn them on.
// The pop-up's words (spin, bump, tow) show the first HC_PW_N times each cause happens to a child (owner approval 2026-12-02: "the
// pop-ups for the first couple of times through them, that way they know how they're breaking their truck"; S.garage.pw
// {cause: times shown}, checked in garageS), then the picture alone
var HC_W2=true;const HC_PW_N=3;
const HC_W2T={spin:'Let go of the gas in the air!',bump:'Bumpy landing!',tow:'Crash!',
  brokeT:'Your truck needs a fix!',broke:'Too many bumpy landings. Let go of the gas in the air and land on both wheels.',
  fuel:'Grab the fuel cans on the way. The gas pedal uses fuel.',tip:'Two gauges: fuel to drive, and your truck. Bad landings hurt your truck.'};
function hcW2Preview(loc,play){try{const h=String(loc.hostname||'').toLowerCase();
  if(play||h=='app.whistlestoplearning.com'||!(/\.vercel\.app$/.test(h)||h=='localhost'||h=='127.0.0.1'))return false;
  return /[?&]hcwords=1(&|$)/.test(String(loc.search||''))}catch(e){return false}}
try{if(typeof location!='undefined'&&hcW2Preview(location,typeof PLAY!='undefined'&&PLAY.on))HC_W2=true}catch(e){}
const HC_OUCH_MS=1200,HC_SEG=5;
// the pictures (48 x 48, token colours, no words): the truck (also the gauge's), the gas pedal crossed out (the road's "let go"
// sign), a bumpy landing (the truck tipped, one wheel hitting the ground, the jolt), a crash (the truck on its roof, a star)
const hcV=t=>`var(--ill-${t})`;
const HC_TRK=(c='red')=>`<rect x="6" y="20" width="31" height="11" rx="3" fill="${hcV(c+'-2')}"/><rect x="6" y="19" width="31" height="9" rx="3" fill="${hcV(c)}"/><path d="M24 19v-8h8.5l5.5 8v9H24z" fill="${hcV(c)}"/><path d="M26.5 13.5h5l3.6 5.5h-8.6z" fill="${hcV('aqua-1')}"/><rect x="38" y="22" width="4" height="5" rx="1.5" fill="${hcV('yellow')}"/>`+
  [14,33].map(x=>`<circle cx="${x}" cy="32" r="6" fill="${hcV('ink')}"/><circle cx="${x}" cy="32" r="2.4" fill="${hcV('grey-1')}"/>`).join('');
const HC_PICS2={
  truck:()=>HC_TRK(),
  spin:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><circle cx="24" cy="25.5" r="12.5" fill="${hcV('green-3')}"/><circle cx="24" cy="24" r="12" fill="${hcV('green')}"/><path d="M20.5 17.5l7 6.5-7 6.5" fill="none" stroke="${hcV('white')}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="18" fill="none" stroke="${hcV('red')}" stroke-width="5"/><path d="M11.5 36.5l25-25" stroke="${hcV('red')}" stroke-width="5"/>`,
  bump:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><path d="M5 41h38" stroke="${hcV('brown-2')}" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-16 24 30) translate(1 3)">${HC_TRK()}</g><path d="M6 33l-3-3M9 31l-1-5M14 31l2-5" stroke="${hcV('orange')}" stroke-width="2.6" stroke-linecap="round"/>`,
  tow:()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><g transform="rotate(180 24 26) translate(0 -4)">${HC_TRK()}</g><path d="M37 6l2 5 5 .5-4 3 1.4 5-4.4-2.8-4.4 2.8 1.4-5-4-3 5-.5z" fill="${hcV('yellow')}" stroke="${hcV('yellow-3')}" stroke-width="1"/>`};
HC_PICS2.save=HC_PICS2.tow;
// the broken truck (the fail card): grey smoke rising from it
HC_PICS2.broke=()=>HC_TRK()+`<circle cx="30" cy="9" r="5" fill="${hcV('grey-1')}"/><circle cx="35" cy="5" r="4" fill="${hcV('grey-2')}"/><circle cx="25" cy="5" r="3.4" fill="${hcV('grey-2')}"/>`;
const hcSvg=(k,cls,z)=>`<svg class="${cls}"${z?` width="${z}" height="${z}"`:''} viewBox="0 0 48 48" aria-hidden="true" focusable="false">${HC_PICS2[k]()}</svg>`;
// the gauge on the drive's second row (stage drives only); its segments start full
function hcHpEl(H){if(!hcRun(H))return'';const V=typeof VEH!='undefined'&&VEH[H.veh];
  return`<div class="hc-hp" id="hchp" role="img" aria-label="${esc(HC_W2?'Your truck':V?V.n:'Truck')}">${hcSvg('truck','hc-hpi')}<span class="hc-segs">${'<i><b></b></i>'.repeat(HC_SEG)}</span></div>`}
// the segments for the truck's health (each 100 / HC_SEG; a part-worn one shows its part); hit: flash and shake
const hcEl=id=>typeof document!='undefined'&&document.getElementById?document.getElementById(id):null;
function hcHpSet(H,hit){const e=hcEl('hchp');if(!e)return;const v=hcHp(H),n=100/HC_SEG;
  e.querySelectorAll('.hc-segs b').forEach((b,k)=>{const f=Math.max(0,Math.min(1,(v-k*n)/n));b.style.transform=`scaleX(${f.toFixed(2)})`});
  e.classList.toggle('mid',v<=60&&v>30);e.classList.toggle('low',v<=30);
  if(hit){e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('hit'),700)}}
// a knock on the screen (k: 'spin' landing on the gas, 'bump' a rough landing, 'tow' a crash, 'save' a flip help set right)
function hcOuch(H,k){hcHpSet(H,true);const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;
  if(!H.calm){for(let i=0;i<7;i++)H.parts.push({x:cx-24+Math.random()*48,y:cy+24+Math.random()*16,vx:(Math.random()-.5)*90,vy:40+Math.random()*70,l:.9+Math.random()*.4,c:i%3?'e3':'e2',k:'puff',s:5+Math.random()*3,g:-.12,smoke:1});
    H.wobT=Math.max(H.wobT||0,.5);H.shake=Math.max(H.shake||0,.22)}
  hcClank(k);if(k=='spin'||k=='bump')hcBuzz(k=='bump'?12:22); // a crash buzzes in hcCrash
  const hc=hcEl('hc'),cv=hcEl('hcv');if(!hc)return;
  let o=document.getElementById('hcou');if(!o){o=document.createElement('div');o.id='hcou';o.className='hc-ouch';o.setAttribute('aria-hidden','true');hc.appendChild(o)}
  // over the truck: its place from the last frame's camera (no layout read); the camera follows the truck, so it stays near it
  let l=38,t=40;if(cv&&H.sk!=null&&cv.width){l=((cx-H.camX)*H.sk+H.sx0)/cv.width*100;t=(H.sy0-(cy+H.R+96-H.camY)*H.sk)/cv.height*100}
  // (with words, nearer the middle: the words wrap within 60% of the screen, so they stay on it at 380 px)
  const c=k=='save'?'tow':k,w=HC_W2&&hcPwSay(c)?HC_W2T[c]:'',m=w?31:12;
  o.style.left=Math.max(m,Math.min(100-m,l)).toFixed(1)+'%';o.style.top=Math.max(30,Math.min(80,t)).toFixed(1)+'%';o.className='hc-ouch k-'+k;o.innerHTML=hcSvg(k,'hc-oui')+(w?`<b>${esc(w)}</b>`:'');
  void o.offsetWidth;o.classList.add('on');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('on'),HC_OUCH_MS)}
// the pop-up's words for cause c: true (and counted, saved with the drive) the first HC_PW_N times for this child
function hcPwSay(c){const g=garageS(),p=g.pw&&typeof g.pw=='object'?g.pw:(g.pw={}),n=p[c]|0;if(n>=HC_PW_N)return false;p[c]=n+1;return true}
// the clank of a knock (under the truck sounds switch, hs): a metal hit, lower and longer for a crash
function hcClank(k){if(typeof hs!='function'||!hs())return;const big=k!='bump';
  tone(big?520:760,.09,0,'square',.05,big?300:520);tone(big?1170:1530,.12,.015,'triangle',.045,big?900:1300);noise(.08,0,.05,1800,5000);
  if(big)tone(95,.22,.02,'sawtooth',.06,55)}
// the card of a stage drive that ended on an empty tank (why 'fuel') or a broken truck ('broke'): what is kept, how far, the why
function hcFailCard(H,why,m,L){if(S.voice)say('So close! Try again!');const br=why=='broke';
  const pic=`<div class="hc-why ${br?'brk':'dry'}" aria-hidden="true">${br?hcSvg('broke','hc-whyi')+'<span class="hc-segs">'+'<i></i>'.repeat(HC_SEG)+'</span>':ico('drop',36)+'<span class="hc-gauge"><i style="transform:scaleX(0)"></i></span>'}</div>`;
  const tip=br?(HC_W2?['rotate',HC_W2T.broke]:['rotate','Land on both wheels.']):['drop',HC_W2?HC_W2T.fuel:'Fuel cans are further apart the farther you go. Ease off the gas in the air to save fuel.'];
  return hcCard(H,{title:br?(HC_W2?HC_W2T.brokeT:'Oops! Try again!'):'Out of gas!',extra:pic+UI.meter(m/L,{lg:true,kind:'good',label:`${m} of ${L} m`}),
    lines:[['nut',`Your ${H.bolts} bolts are saved.`],['go',`Only <b>${Math.max(0,L-m)} m</b> to the flag next time!`],tip],
    btns:ptLeft()<=0?NAV.end3({next:'hcnext',home:'hchome'}):NAV.end3({again:'hcagain',home:'hchome'})})}
// the menu's "How to drive" line about the two gauges (only with the owner's yes: HC_W2)
const hcTipHp=()=>HC_W2?`<li>${hcSvg('truck','ic',24)}<span>${HC_W2T.tip}</span></li>`:'';
