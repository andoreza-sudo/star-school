// HERO-HILL-PLAY: Hill Climb's bots, outside the test suite. Run: node tools/hill-bots.js [stageId ...] [--traj stageId] [--as N]
// Drives every stage of every world: a held gas at each driving-help level (0-3), and the driver who reads the road (hcBot in
// src/js/62-hill.js: its 'stars' drive for the hidden stars, its 'race' drive for the time). Prints what each drive finishes and earns.
// HERO-HILL-FAIL: node tools/hill-bots.js --bots [--as 0,1,2,3] [--seeds 8] [stageId ...]: the drivers that check the fail rules
// (makeBots, also used by tools/test.js "HERO-HILL-FAIL"), a table per help level: held gas, mash, random, young child, skilled.
const fs=require('fs'),path=require('path');
const src=['62-hill.js','62d-hill-play.js','62e-hill-long.js'].map(f=>fs.readFileSync(path.join(__dirname,'..','src','js',f),'utf8')).join('\n');
const S={grade:1,garage:{}},GH={bossRec:b=>b&&typeof b=='object'?b:{}};
const A=new Function('S','GH','today',src+';return{hcNew,hcStep,hcBitsOf,HC_ST,HCW,hcAng,hcWrap,hcSlopeL,hcH,hcCourse,hcEaseAt,hcPitAt,HC_AS,garageS,'+
  'hcBot:typeof hcBot=="undefined"?null:hcBot,HC_HP,hcHp,setLet:v=>{HC_BOT_LET=v},hcAsNote,garageS,hcBitsOf,hcLong,hcGv,hcPLen,hcTg,HC_LCC,HC_CC}')(S,GH,()=>'2026-12-01');
// HERO-HILL-FAIL: the drivers. Each is made with a seed (and the stage and help level) and gives one step's pedals.
//   gas   holds the gas (a child who does only that)
//   mash  taps the gas at random: on 0.12-0.42 s, off 0.08-0.30 s
//   rand  random pedals: gas 60%, brake 15%, nothing 25%, each for 0.2-1.0 s
//   kid   a young child who has looked at the road: sees the car 0.5 s late; lets go of the gas where the road throws the car (the
//         flights of the race drive) with a timing error of -0.15..+0.35 s; in the air taps a pedal only when the car is far (0.9
//         rad) off level; eases a wheelie; now and then (every 8 s or so) presses the wrong pedal for 0.3 s
//   stars, race  the driver who reads the road (hcBot)
// HERO-HILL-LONG (owner decision 2026-12-02, longer roads): a drive may take up to TMAX s (was 120: the longest roads take a
// young child about 2 minutes); gv is the road's length variant (0 the base road, 1 3rd grade, 2 4th to 6th grade)
const TMAX=400;
function makeBots(A){const {hcNew,hcStep,hcBot,hcBitsOf,hcWrap,hcAng,hcSlopeL}=A,DT=1/120,KD=.5,KT=.9,FLY={};
  const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const fly=(w,i,as,gv)=>{const k=w+'/'+i+'/'+as+'/'+(gv|0);if(FLY[k])return FLY[k];const H=hcNew(w,i,{as,gv}),out=[];let x0=null,t0=0;
    while(!H.over&&H.t<TMAX){hcBot(H,'race');const a=!H.w1.g&&!H.w2.g,cx=(H.w1.x+H.w2.x)/2;if(a&&x0==null){x0=cx;t0=H.t}if(!a&&x0!=null){if(H.t-t0>.25)out.push([x0,cx]);x0=null}hcStep(H,DT)}return FLY[k]=out};
  const bots={gas:()=>H=>{H.gas=true;H.brake=false},
    mash:seed=>{const r=rng(seed);let t=0,on=true;return H=>{t-=DT;if(t<=0){on=!on;t=on?.12+r()*.3:.08+r()*.22}H.gas=on;H.brake=false}},
    rand:seed=>{const r=rng(seed);let t=0,g=1,b=0;return H=>{t-=DT;if(t<=0){const u=r();g=u<.6;b=u>=.85;t=.2+r()*.8}H.gas=g;H.brake=b}},
    kid:(seed,w,i,as,gv)=>{const r=rng(seed),hist=[],F=fly(w,i,as,gv),n=Math.round(KD/DT);let tau=0,tauT=0,wr=0,wh=0,tap=0,tg=false;
      return H=>{const cx=(H.w1.x+H.w2.x)/2,vx=(H.w1.x-H.w1.px)/DT,air=!H.w1.g&&!H.w2.g,err=hcWrap(hcAng(H)-hcSlopeL(H.C,cx+(air?vx*.3:0),30));
        hist.push({cx,vx,air,err});if(hist.length>n+1)hist.shift();const d=hist[0];
        tauT-=DT;if(tauT<=0){tau=-.15+r()*.5;tauT=.4+r()*.4}
        const v=Math.max(0,d.vx),xn=d.cx+v*KD,xp=xn+v*tau,flyAt=v>H.maxV*.6&&F.some(f=>xp>=f[0]&&xn<=f[1]);
        let g=true,b=false;tap-=DT;
        if(d.air||flyAt){g=false;if(d.air&&tap<=-.35&&Math.abs(d.err)>KT){tap=.12;tg=d.err>0}if(tap>0){if(tg)g=true;else b=true}}
        else if(d.err>.55)wh=.3;
        if(wh>0){wh-=DT;g=false}
        if(wr>0){wr-=DT;const x=g;g=b;b=x}else if(r()<DT/8)wr=.3;
        H.gas=g;H.brake=b}},
    stars:()=>H=>hcBot(H,'stars'),race:()=>H=>hcBot(H,'race')};
  const drive=(w,i,as,bot,o={})=>{const H=hcNew(w,i,Object.assign({as},o));while(!H.over&&H.t<TMAX){bot(H);hcStep(H,DT)}return H};
  const pass=H=>H.result=='win'&&!!(hcBitsOf(H)&1);
  return{bots,drive,pass,fly,seedOf:(w,i,k)=>1000*w+100*i+k*7+1}}
A.makeBots=makeBots;
module.exports=A;
if(require.main===module&&process.argv.includes('--bots')){
  const {HC_ST,HCW,hcBitsOf}=A,{bots,drive,pass,seedOf}=makeBots(A),arg=process.argv.slice(2),opt=k=>{const i=arg.indexOf('--'+k);return i>=0?arg[i+1]:null};
  const levels=(opt('as')||'0,1,2,3').split(',').map(Number),NS=+(opt('seeds')||8),gvs=(opt('gv')||'0').split(',').map(Number),only=arg.filter((a,k)=>!a.startsWith('--')&&!['--as','--seeds','--gv'].includes(arg[k-1]));
  // HERO-HILL-GAUGES: what ended a drive that did not pass: dry (the tank), brk (the truck), dnf (neither: the time limit, or no goal star)
  const why=H=>pass(H)?'ok':H.result=='fuel'?'dry':H.result=='broke'?'brk':'dnf';
  const cell=H=>(why(H)+' ')+String(Math.round((H.maxX-60)/20)).padStart(4)+'m'+(H.crashes?' r'+H.crashes:'')+' f'+Math.round(H.fuel)+' h'+Math.round(A.hcHp(H))+(pass(H)?' '+Math.round(H.t)+'s':'');
  // HERO-HILL-LONG (owner decision 2026-12-02, longer roads): --gv 0,1,2 drives each length variant; per world, the young child's
  // share of drives passed (all seeds) and its average time to the flag
  for(const gv of gvs)for(const as of levels){const P={gas:0,mash:0,rand:0,kid:0,skill:0,s3:0},W={mash:[0,0,0,0,0,0],rand:[0,0,0,0,0,0],kid:[0,0,0,0,0,0]},KS=[0,0,0,0,0,0],KT=[0,0,0,0,0,0],E={};
    const end=(b,H)=>{const e=E[b]||(E[b]={dry:0,brk:0,dnf:0,ok:0});e[why(H)]++;return H};
    console.log('variant '+gv+', help '+as+' ('+['No help','Little help','Some help','Most help'][as]+'): stage (m) | held gas | mash | random | young child | skilled stars drive / race drive');
    HC_ST.forEach((ws,w)=>ws.forEach((s,i)=>{if(only.length&&!only.includes(s[0]))return;const o={gv},g=end('gas',drive(w,i,as,bots.gas(),o));P.gas+=pass(g);let row=s[0]+' '+s[1].padEnd(16)+String(Math.round((g.C.fin-60)/20)).padStart(5)+' | '+cell(g);
      for(const b of ['mash','rand','kid']){let n=0;for(let k=0;k<NS;k++){const H=end(b,drive(w,i,as,bots[b](seedOf(w,i,k),w,i,as,gv),o)),ok=pass(H);n+=ok;if(b=='kid'){KS[w]+=ok;if(ok)KT[w]+=H.t}}if(n*2>=NS){P[b]++;W[b][w]++}row+=' | '+b+' '+n+'/'+NS}
      const c=end('skill',drive(w,i,as,bots.stars(),o)),q=end('skill',drive(w,i,as,bots.race(),o)),b3=(hcBitsOf(c)|hcBitsOf(q))==7;P.skill+=pass(c)&&pass(q);P.s3+=b3;
      console.log(row+' | '+cell(c)+' / '+cell(q)+(b3?' 3*':' <3*'))}));
    const n=only.length?0:5*NS;
    console.log('variant '+gv+', help '+as+': stages passed (half the seeds or more): held gas '+P.gas+', mash '+P.mash+', random '+P.rand+', young child '+P.kid+
      ' (by world '+W.kid.join(',')+'), skilled '+P.skill+' with 3 stars on '+P.s3);
    if(n)console.log('variant '+gv+', help '+as+': young child drives passed by world '+KS.map(k=>Math.round(k/n*100)+'%').join(' ')+'; its time to the flag by world '+KT.map((t,w)=>KS[w]?Math.round(t/KS[w])+' s':'-').join(' '));
    console.log('variant '+gv+', help '+as+': what ended each drive (ok passed, dry the tank, brk the truck, dnf neither): '+Object.entries(E).map(([b,e])=>b+' '+['ok','dry','brk','dnf'].map(k=>k+' '+e[k]).join(' ')).join(' | ')+'\n')}
  process.exit(0)}
if(require.main===module){
  const {hcNew,hcStep,hcBitsOf,HC_ST,hcBot,hcH}=A,arg=process.argv.slice(2),ti=arg.indexOf('--traj'),ai=arg.indexOf('--as'),AS=ai>=0?+arg[ai+1]:0;
  const only=arg.filter((a,k)=>!a.startsWith('--')&&!(ai>=0&&k==ai+1)&&!(ti>=0&&k==ti+1)&&!(arg[k-1]=='--gv'));
  const gi=arg.indexOf('--gv'),GV=gi>=0?+arg[gi+1]:0; // --gv 1 or 2: the longer road of 3rd grade or 4th-6th
  const drive=(w,i,as,mode)=>{const H=hcNew(w,i,{as,gv:GV});H.gasT=0;while(!H.over&&H.t<TMAX){if(mode=='gas'){H.gas=true;H.brake=false}else hcBot(H,mode);if(H.gas&&H.fuel>0)H.gasT+=1/120;hcStep(H,1/120)}return H};
  const bits=H=>H.result=='win'?hcBitsOf(H):0,n3=b=>(b&1)+(b>>1&1)+(b>>2&1);
  const miss=H=>H.C.stars.map((q,k)=>H.took.has('s'+k)?'':(q.hm<1?'lo':'hi')+Math.round(q.x/20)).filter(Boolean).concat(H.C.looks.length&&!H.stopped?['look']:[]).join(',');
  const cell=H=>{const b=bits(H);return(H.result=='win'?n3(b)+'* '+H.t.toFixed(1)+'s':(H.result=='fuel'?'DRY ':'DNF ')+Math.round((H.maxX-60)/20)+'m')+(H.crashes?' r'+H.crashes:'')+' f'+Math.round(H.fuel)};
  if(ti>=0){ // a drive's path: time, metres, height above the road, speed, tilt, pedals
    const id=arg[ti+1],mode=arg[ti+2]||'race';HC_ST.forEach((ws,w)=>ws.forEach((s,i)=>{if(s[0]!=id)return;const H=hcNew(w,i,{as:AS,gv:GV});let k=0;
      while(!H.over&&H.t<TMAX){if(mode=='gas'){H.gas=true;H.brake=false}else hcBot(H,mode);hcStep(H,1/120);
        if(++k%12==0){const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;console.log(H.t.toFixed(1),(cx/20).toFixed(1)+'m','h'+((cy-H.R-hcH(H.C,cx))/20).toFixed(1),'v'+Math.round(H.speed),'a'+A.hcAng(H).toFixed(2),(H.gas?'G':'-')+(H.brake?'B':'-'),(H.w1.g?'1':'.')+(H.w2.g?'2':'.'),'f'+Math.round(H.fuel),'*'+H.starN,'p'+H.perfect,'r'+H.rough,'c'+H.crashes)}}
      console.log(cell(H))}));return}
  console.log('stage (target) | held gas: no help | Little | Some | Most || reads the road, no help: stars drive | race drive | both || Most help: stars | race');
  const tot=[0,0,0,0],fin=[0,0,0,0],three=[0,0,0,0];let sk=0,sk3=0,bad=[];
  HC_ST.forEach((ws,w)=>ws.forEach((s,i)=>{if(only.length&&!only.includes(s[0]))return;const r=[0,1,2,3].map(as=>drive(w,i,as,'gas'));
    r.forEach((H,k)=>{const b=bits(H),n=n3(b);tot[k]+=n;fin[k]+=H.result=='win';three[k]+=n==3});
    const c=drive(w,i,0,'stars'),q=drive(w,i,0,'race'),c3=drive(w,i,3,'stars'),q3=drive(w,i,3,'race'),b=bits(c)|bits(q),b3=bits(c3)|bits(q3);sk+=b==7;sk3+=b3==7;if(b!=7)bad.push(s[0]);
    const tmm=s[3].find(m=>m[0]=='time'),tm=tmm&&(tmm[1+GV]||tmm[1]);
    console.log(s[0]+' '+s[1].padEnd(16)+(tm?' ('+tm+'s)':'')+' | '+r.map(cell).join(' | ')+' || '+cell(c)+' *'+c.starN+'/'+c.starNeed+' '+miss(c)+' | '+cell(q)+' p'+q.perfect+' gas'+q.gasT.toFixed(1)+' | '+n3(b)+'* || '+cell(c3)+' '+miss(c3)+' | '+cell(q3)+' = '+n3(b3)+'*')}));
  console.log('held gas at help 0/1/2/3: finished of 30: '+fin.join(' / ')+'; stars of 90: '+tot.join(' / ')+'; 3-star stages: '+three.join(' / '));
  console.log('reads the road: 3 stars on '+sk+' of 30 with no help ('+bad.join(' ')+'), '+sk3+' of 30 with Most help');
}
