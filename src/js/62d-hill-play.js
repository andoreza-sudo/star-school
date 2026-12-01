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
   hang in the air on a line that needs speed, or sit low past a jump). With no help or Little help the drive ends when the tank
   is empty; with Some or Most help it starts again at the checkpoint with a full tank, as before.
   Driving help softens, it does not drive: it levels the car only when it is more than its band off level (so a flat landing is
   always the child's own), burns less fuel, and softens a rough landing.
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
    C.stars.forEach((q,k)=>{const m=q.x-cx;if(!H.took.has('s'+k)&&q.hm<1&&m>-50&&m<1200)cap=Math.min(cap,H.maxV*.8,Math.sqrt(16900+1300*Math.max(0,m-300)))});
    if(!H.stopped)for(const z of C.looks){const m=(z.x0+z.x1)/2-cx;if(m>-40&&m<1200)cap=Math.min(cap,H.maxV*.8,m<400?Math.max(0,m*.7):Math.sqrt(78400+1300*(m-400)))}}
  if(air){ // where it comes down: the flight ahead in steps of 0.05 s
    const vy=((H.w1.y-H.w1.py)+(H.w2.y-H.w2.py))*60,g=HCW[H.wi].g*(H.ballT>0?.45:1)*(H.gm||1);let x=cx,y=(H.w1.y+H.w2.y)/2-H.R,t=0;
    while(t<3&&y>hcHL(C,x)){t+=.05;x=cx+vx*t;y=(H.w1.y+H.w2.y)/2-H.R+vy*t-g*t*t/2}
    const e=hcWrap(hcAng(H)-hcSlopeL(C,x,30))+av*.14,up=HC_TIP<0?e>.07:e<-.07,dn=HC_TIP<0?e<-.07:e>.07;H.gas=up&&H.fuel>0;H.brake=dn}
  else{const err=hcWrap(hcAng(H)-hcSlopeL(C,cx,20)),low=H.fuel<35&&hcSlope(C,cx+30)<-.22&&vx>H.maxV*.6,wh=H.w1.g&&!H.w2.g&&err>.45; // wh: a wheelie
    H.gas=!wh&&vx<cap&&!low;H.brake=(wh&&err>.8)||(vx>cap+(cap<60?4:40)&&vx>0)}}
/* ---- HERO-HILL-PLAY: the ghost, the child's best drive on a stage as a faint car to race. A drive is recorded every HC_GH_DT s
   (H.rec: x, y, tilt of the car's middle) and kept as text, 5 characters a sample (x in steps of 3 px, y of 2 px, 64 tilts):
   about 0.6 KB a stage. hcGhostAt gives the place at a time, null once the ghost is at the flag. A stage of the first world not
   won yet shows a demo ghost instead: the stars drive of the driver who reads the road (hcBot), made when the stage starts. */
const HC_GC='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_',HC_GD={};
function hcGhostPack(rec){let s='';for(let i=0;i+2<rec.length;i+=3){const x=Math.max(0,Math.min(4095,Math.round(rec[i]/3))),y=Math.max(0,Math.min(4095,Math.round(rec[i+1]/2)+2048)),a=Math.max(0,Math.min(63,Math.round((hcWrap(rec[i+2])+Math.PI)/(2*Math.PI)*63)));
  s+=HC_GC[x>>6]+HC_GC[x&63]+HC_GC[y>>6]+HC_GC[y&63]+HC_GC[a]}return s}
function hcGhostAt(g,t){const n=g.length/5|0,f=t/HC_GH_DT,i=Math.floor(f);if(!(i>=0)||i>=n-1)return null;
  const at=k=>{const o=k*5,c=j=>HC_GC.indexOf(g[o+j]);return[(c(0)*64+c(1))*3,(c(2)*64+c(3)-2048)*2,c(4)/63*2*Math.PI-Math.PI]},a=at(i),b=at(i+1),u=f-i;
  return{x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u,a:a[2]+hcWrap(b[2]-a[2])*u}}
function hcGhostDemo(wi,si){const id=HC_ST[wi][si][0];if(HC_GD[id])return HC_GD[id];const H=hcNew(wi,si,{rec:true});let n=0;while(!H.over&&n++<7200){hcBot(H,'stars');hcStep(H,1/120)}return HC_GD[id]=hcGhostPack(H.rec)}
// HERO-HILL-PLAY: the ghost: the car's own picture, faint, where the best drive was at this time (a small star over the demo ghost)
function hcGhostDraw(x,R,H,SX,SY,sc,left,right){const p=hcGhostAt(H.gho,H.t-(H.ghoDemo?H.t0:0));if(!p||p.x<left||p.x>right)return;
  // the car drawn once, washed pale (the same in both looks), then copied at its place and tilt
  const V=VEH[H.veh]||VEH.jeep,g=hcSpr(R,'ghost'+H.veh+H.paint,(V.L+130)*sc,190*sc,(y,w,h)=>{drawVehicle(y,H.veh,w/2,h/2,0,sc,H.paint,0,0,0,{});y.globalCompositeOperation='source-atop';y.fillStyle=hcA('w',.55);y.fillRect(0,0,w,h)});
  const lift=H.R+6,bx=SX(p.x)-Math.sin(p.a)*lift*sc,by=SY(p.y)-Math.cos(p.a)*lift*sc;
  x.save();x.globalAlpha=.5;x.translate(bx,by);x.rotate(-p.a);x.drawImage(g,-g.width/2,-g.height/2);x.restore();
  if(H.ghoDemo){x.globalAlpha=.85;hcStarD(x,bx,by-78*sc,9*sc);x.globalAlpha=1}}
