/* ---------- 4x4 Hill Climb, HERO-HILL-LONG (owner decision 2026-12-02, after v210: "As the kids get older, as the game
   progresses, the tracks need to get longer and maybe a little more difficult") ----------
   In the hillart part (tools/build.py; games is at its 400 KB warning): the stages' added road. Each stage of HC_ST keeps its own
   hand-shaped road (its name, goal, weather, three hidden stars and the lookout) as the start; hcLong adds sections of the same
   pieces after it, before the flag, so that:
   - the road grows world by world (HC_LG: Green Meadow as it was, about 300-400 m, up to about 1,100-1,200 m on the Moon; stage 5
     of a world longer than stage 1) and the added sections get harder (hcLv: bigger jumps, wider gaps, steeper hills, bumpier
     rollers, more rocks, set-pieces back to back, fuel cans further apart);
   - older children get longer roads (hcGv, by S.grade: 3rd grade about a fifth more, 4th to 6th about a third more, Pre-K to 2nd
     the base road), made from the same pieces after the base road's own added sections.
   The road is a function of the stage and the length variant only (a seeded line, hcHash of the stage id and the variant), so the
   ghosts, best times and target times of a variant stay valid: the bests and ghosts are kept per variant (hcBk in 62-hill.js:
   'd1' the base road, 'd1~1' and 'd1~2' the longer ones) and each variant has its own target time (the stage's time mission
   ['time', base, 3rd grade, 4th-6th], timed from the skilled driver's race drive, hcTg). Old saves keep their stars; their bests
   and ghosts of the roads that grew (every world after Green Meadow) go once (garageS, rv 1), Green Meadow's base roads are as they were.
   A delivery stage's added road is gentler (no jumps, gaps or steep climbs, low rollers: crates fall off on rough landings).
   Checkpoints: before every fuel can and between sections (about every 40-90 m). A restart at a checkpoint finds the fuel cans
   after it again (hcRespawn), so a restart never strands a truck with an empty tank. The truck gauge: a checkpoint on the added road
   HC_LONG_FIX m (by world) or more past the last repair mends the truck (hcCpFix, the gauge fills, a picture of the mended truck),
   so a long road's knocks count stretch by stretch: a knock late on a long road costs no more than one on a short road, but the
   later worlds' stretches are longer. Fuel cans stay the only fuel. Told with bots in docs/PROGRESS.md HERO-HILL-LONG and
   node tools/hill-bots.js --bots --gv 0,1,2. */
const HC_LONG_FIX=[150,150,170,200,240,300]; // by world: the Moon's truck must last longer between repairs
// the length variant of the child's grade: 0 Pre-K to 2nd grade (the base road), 1 3rd grade, 2 4th to 6th
const hcGv=()=>{const g=typeof S!='undefined'&&S&&S.grade!=null?+S.grade:0;return g>=4?2:g==3?1:0};
const HC_GVK=[1,1.2,1.35];
// a road's length in metres from its pieces (as hcCourse lays them: 10 px a sample, 20 px a metre)
const hcPLen=p=>hcParse(p).reduce((a,[k,x=0])=>a+(/[fudhvwbo]/.test(k)?Math.max(1,Math.round(x*2))*10:k=='k'?(Math.round((x*2.4+2)*2)+3)*10:k=='p'?(23+Math.max(2,Math.round(x*2)))*10:k=='r'?x*90:0),0)/HC_PX;
// the base road's length (m) for a stage: Green Meadow keeps its own; later worlds grow by HC_LG a world and a little a stage
const HC_LG=[330,150,22];
const hcGoalLen=(wi,si,base)=>wi?Math.max(base,HC_LG[0]+HC_LG[1]*wi+HC_LG[2]*si):base;
// how hard the added sections are (0 .. 1): by world, a little by stage, a little more on the longer variants
const HC_LV=[0,.2,.35,.7,.45,1];
const hcLv=(wi,si,gv)=>Math.min(1,HC_LV[wi]+si*.03+gv*.04);
const HC_LCPM=80,HC_LCC={},HC_LCARGO=.55; // a delivery's added road is gentler (its crates fall off on rough landings)
// the added road (a piece string, '' for none). st: the stage, wi: its world, gv: the length variant
function hcLong(st,wi,gv){gv=gv|0;if(!st||!/^[a-z]\d$/.test(st[0])||st[0][0]=='h')return'';const key=st[0]+'~'+gv;if(HC_LCC[key]!=null)return HC_LCC[key];
  const si=Math.max(0,HC_ST[wi].indexOf(st)),base=hcPLen(st[5]),goal=hcGoalLen(wi,si,base),W=HCW[wi];
  const out=[];
  // the sections of each variant: the base road's own (variant 0), then the variants' further sections, each with its own seed
  // (the longer variants count their sections' real length, hcPLen, so 3rd grade's road is about 1.2 and 4th-6th's about 1.35 the base)
  let L0=base;for(let v=0;v<=gv;v++){const from=v==0?base:base+hcPLen(out.join(' '));if(v==1)L0=from;const to=v==0?goal:L0*HC_GVK[v],need=to-from;if(need<20)continue;
    {const cg=st[2][0]=='cargo';out.push(hcSecs(st[0]+'/'+v,W,hcLv(wi,si,v)*(cg?HC_LCARGO*(W.g<400?.5:1):1),need,cg,v>0))}}
  return HC_LCC[key]=out.filter(Boolean).join(' ')}
// sections for about `need` metres at level lv, from the seed text sd: a checkpoint (and a can when due) before each section
function hcSecs(sd,W,lv,need,cg,ex){if(ex)need-=12; // ex: count real lengths (the last flat stretch included)
  const r=rng(hcHash(sd)%2147483646+1),R=(a,b)=>a+r()*(b-a),I=(a,b)=>Math.round(R(a,b)),F=v=>(+v.toFixed(1));
  const p=[],fuelGap=(95+lv*70)*(cg?.75:1);let d=0,lastF=0,lastC=0,lastK='';
  const water=W.pit=='water',soft=!!W.soft,moon=W.g<400,hs=moon?(cg?.45:.7):1; // hs: on the Moon a crest throws the car far, so its hills are lower
  // the sections: [kind, needs level, maker -> [pieces, metres]]
  const S=[
    ['hill',0,()=>{const L=I(34,54),H=F(hs*L*(cg?R(.05,.085):R(.07,.1+.15*lv)));return[`$5 h${L},${H}`,L]}],
    ['roll',0,()=>{const N=I(3,4+Math.round(lv*2)),L=I(34+N*4,48+N*6),H=F(hs*Math.min(L/N*.27,L/N*(cg?R(.03,.055):R(.05,.08+.13*lv))));return[`$6 w${L},${H},${N}`,L]}],
    ['kick',0,()=>{const k=F(R(2.6,3+1.8*lv));return[`f6 k${k} $4 f${I(14,20)}`,6+k*2.4+4+17]}],
    ['gap',.15,()=>{const g=I(4,4+3.5*lv);return[`f8 p${g} $4 f${I(12,18)}`,8+g+12+15]}],
    ['rock',0,()=>{const n=I(2,3+2*lv);return[`$4 r${n} f${I(8,12)}`,n*4.5+10]}],
    ['soft',0,()=>{const L=I(20,34);return[(soft?`m${L} `:W.id=='snow'?`i${L} `:'')+`$4 h${L},${F(hs*L*(cg?R(.05,.08):R(.06,.1+.1*lv)))}`,L]}],
    ['climb',.3,()=>{const L=I(26,36),H=F(hs*L*R(.18,.22+.2*lv));return[`$5 u${L},${H} f${I(6,10)} d${L},${H}`,L*2+8]}],
    ['dip',0,()=>{const L=I(30,44);return[`$5 v${L},${F(hs*L*(cg?R(.05,.08):R(.06,.1+.12*lv)))}`,L]}],
    ['water',0,()=>{const L=I(14,24);return water?[r()<.5?`$4 b${L}`:`$4 o${L}`,L]:[`$4 f${L}`,L]}],
    // set-pieces back to back (later worlds): rollers into a jump, a jump into a gap, rocks on a climb
    ['rjump',.45,()=>{const N=3,L=I(36,44),k=F(R(2.8,3.2+1.2*lv));return[`$6 w${L},${F(L/N*R(.06,.12))},${N} f4 k${k} f${I(16,22)}`,L+4+k*2.4+4+19]}],
    ['kgap',.55,()=>{const k=F(R(2.6,3.2)),g=I(4,5+2*lv);return[`f8 k${k} f${I(8,12)} p${g} $4 f${I(12,16)}`,8+k*2.4+4+10+g+12+14]}],
    ['rclimb',.6,()=>{const L=I(28,36),H=F(hs*L*R(.15,.2+.12*lv));return[`$4 u${L},${H} r${I(2,3)} f6 d${L},${H}`,L*2+20]}]];
  const pool=S.filter(s=>lv>=s[1]&&!(moon&&/water|kgap/.test(s[0]))&&!(cg&&/kick|gap|rjump|kgap|climb/.test(s[0]))),pickS=()=>{let s;for(let k=0;k<6;k++){s=pool[Math.floor(r()*pool.length)];if(s[0]!=lastK)break}lastK=s[0];return s};
  // a checkpoint and a full can open the added road
  p.push('f8 c F f6');d=14;
  while(d<need-10){let s=pickS(),[pc,m]=s[2]();
    // a longer variant ends close to its length: a section that would run well past it gives way to a shorter one, or to flat road
    if(ex){for(let k=0;k<6&&d+hcPLen(pc)>need+12;k++)[pc]=pickS()[2]();if(d+hcPLen(pc)>need+12){p.push('f'+Math.max(4,Math.round(need-d)));break}}
    p.push(pc);d+=ex?hcPLen(pc):m;
    if(d<need-30){const f=I(6,10);p.push('f'+f);d+=f;
      // a checkpoint before each can (a restart there finds the can again, hcRespawn), and between them now and then
      // and never more than HC_LCPM m without one (a flip goes back a short way); the draws as before, so the road is the same
      const fu=d-lastF>=fuelGap,rc=fu||r()<.6;if(rc||d-lastC>=HC_LCPM){p.push('c');lastC=d}if(fu){p.push('F');lastF=d}}}
  if(d-lastF>fuelGap*.45)p.push('c F'); // a last can when the flag is still far from the one before: a drive never runs dry in sight of the flag
  p.push('f10');
  return p.join(' ')}
// at a checkpoint (hcStep): on the added road, the truck is mended when the last repair (or the start) is HC_LONG_FIX m or more
// behind, so a long road's knocks count stretch by stretch. A mend shows: the gauge fills again, a spanner over the truck, a chime
function hcCpFix(H){if(!hcRun(H)||H.hp==null)return;const C=H.C,lx=C.lx!=null?C.lx:(C.lx=hcPLen(H.st[5])*HC_PX);
  if(H.cp<lx||H.cp-(H.fixX||0)<HC_LONG_FIX[H.wi]*HC_PX)return;H.fixX=H.cp;if(H.hp>=100)return;H.hp=100;H.fixes=(H.fixes||0)+1;
  if(H.ui){hcHpSet(H,false);if(typeof HSND!='undefined')HSND.fuel();hcFixPop()}}
// the mend, as a picture over the road (no words): the truck with a green plus, the same pop-up as a knock's (hcOuch)
HC_PICS2.fix=()=>`<circle cx="24" cy="24" r="21" fill="${hcV('white')}"/><g transform="translate(-2 4)">${HC_TRK()}</g><circle cx="36" cy="12" r="9" fill="${hcV('green')}"/><path d="M36 7v10M31 12h10" stroke="${hcV('white')}" stroke-width="3.4" stroke-linecap="round"/>`;
function hcFixPop(){const hc=hcEl('hc');if(!hc)return;let o=document.getElementById('hcou');if(!o){o=document.createElement('div');o.id='hcou';o.setAttribute('aria-hidden','true');hc.appendChild(o)}
  o.style.left='50%';o.style.top='42%';o.className='hc-ouch k-fix';o.innerHTML=hcSvg('fix','hc-oui');void o.offsetWidth;o.classList.add('on');clearTimeout(o._t);o._t=setTimeout(()=>o.classList.remove('on'),HC_OUCH_MS)}
/* ---- moved here from 62-hill.js by HERO-HILL-LONG (games is at its 400 KB warning; called only when a drive starts, hcNew) ---- */
// the distance drive: 4 km of seeded pieces per world, harder as it goes, fuel cans further apart, a checkpoint every 100 m
// seed: 0 the old fixed road, else the day's road (hcSeed); tw: today's twist (jumps: more ramps and gaps, bolts: twice the bolts,
// fuel: cans closer together); the same seed and twist always build the same road
function hcEndless(wi,seed=0,tw=''){const key='E'+wi+(seed||tw?'/'+seed+'/'+tw:'');if(HC_CC[key])return HC_CC[key];const W=HCW[wi],r=rng(seed?seed:4242+wi*977),p=['f16 $5'];let d=16,nf=110,nc=100;
  const R=(a,b)=>a+r()*(b-a),jumps=tw=='jumps',fuel=tw=='fuel',nb=tw=='bolts'?2:1;
  while(d<4000){const lv=Math.min(1,d/2500);let t=r(),s,L;
    if(jumps&&t>=.68&&r()<.5)t=.52+r()*.16;
    if(d>=nc){p.push('c');nc+=100}
    if(d>=nf){p.push('F');nf+=fuel?60+d*.03:120+d*.07}
    if(t<.28){L=Math.round(R(30,60));s=`h${L},${R(2,3.5+lv*3).toFixed(1)}`}
    else if(t<.42){L=Math.round(R(40,70));s=`w${L},${R(1,1.6+lv).toFixed(1)},${Math.round(R(2,4))}`}
    else if(t<.52){L=Math.round(R(26,40));s=`${r()<.5?'u':'d'}${L},${R(2,3+lv*3).toFixed(1)}`}
    else if(t<.6){s=`k${R(2.5,3+lv).toFixed(1)}`;L=12}
    else if(t<.68&&d>150){s=`p${Math.round(R(4,5+lv*2))}`;L=16}
    else if(t<.74){s=`r${Math.round(R(2,4))}`;L=24}
    else if(t<.84&&W.soft){L=Math.round(R(16,30));s=`m${L} f${L}`}
    else if(t<.9&&W.pit=='water'){L=Math.round(R(14,24));s=r()<.5?`b${L}`:`o${L}`}
    else{L=Math.round(R(8,18));s='f'+L}
    p.push(s,'$'+Math.round(R(3,6))*nb,'f'+Math.round(R(6,12)));d+=L+9}
  const C=hcCourse(null,wi,p.join(' '),key);C.endless=1;return C}
