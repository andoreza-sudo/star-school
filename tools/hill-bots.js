// HERO-HILL-PLAY: Hill Climb's bots, outside the test suite. Run: node tools/hill-bots.js [stageId ...] [--traj stageId] [--as N]
// Drives every stage of every world: a held gas at each driving-help level (0-3), and the driver who reads the road (hcBot in
// src/js/62-hill.js: its 'stars' drive for the hidden stars, its 'race' drive for the time). Prints what each drive finishes and earns.
const fs=require('fs'),path=require('path');
const src=['62-hill.js','62d-hill-play.js'].map(f=>fs.readFileSync(path.join(__dirname,'..','src','js',f),'utf8')).join('\n');
const S={grade:1,garage:{}},GH={bossRec:b=>b&&typeof b=='object'?b:{}};
const A=new Function('S','GH','today',src+';return{hcNew,hcStep,hcBitsOf,HC_ST,HCW,hcAng,hcWrap,hcSlopeL,hcH,hcCourse,hcEaseAt,hcPitAt,HC_AS,garageS,'+
  'hcBot:typeof hcBot=="undefined"?null:hcBot}')(S,GH,()=>'2026-12-01');
module.exports=A;
if(require.main===module){
  const {hcNew,hcStep,hcBitsOf,HC_ST,hcBot,hcH}=A,arg=process.argv.slice(2),ti=arg.indexOf('--traj'),ai=arg.indexOf('--as'),AS=ai>=0?+arg[ai+1]:0;
  const only=arg.filter((a,k)=>!a.startsWith('--')&&!(ai>=0&&k==ai+1)&&!(ti>=0&&k==ti+1));
  const drive=(w,i,as,mode)=>{const H=hcNew(w,i,{as});H.gasT=0;while(!H.over&&H.t<120){if(mode=='gas'){H.gas=true;H.brake=false}else hcBot(H,mode);if(H.gas&&H.fuel>0)H.gasT+=1/120;hcStep(H,1/120)}return H};
  const bits=H=>H.result=='win'?hcBitsOf(H):0,n3=b=>(b&1)+(b>>1&1)+(b>>2&1);
  const miss=H=>H.C.stars.map((q,k)=>H.took.has('s'+k)?'':(q.hm<1?'lo':'hi')+Math.round(q.x/20)).filter(Boolean).concat(H.C.looks.length&&!H.stopped?['look']:[]).join(',');
  const cell=H=>{const b=bits(H);return(H.result=='win'?n3(b)+'* '+H.t.toFixed(1)+'s':(H.result=='fuel'?'DRY ':'DNF ')+Math.round((H.maxX-60)/20)+'m')+(H.crashes?' r'+H.crashes:'')+' f'+Math.round(H.fuel)};
  if(ti>=0){ // a drive's path: time, metres, height above the road, speed, tilt, pedals
    const id=arg[ti+1],mode=arg[ti+2]||'race';HC_ST.forEach((ws,w)=>ws.forEach((s,i)=>{if(s[0]!=id)return;const H=hcNew(w,i,{as:AS});let k=0;
      while(!H.over&&H.t<60){if(mode=='gas'){H.gas=true;H.brake=false}else hcBot(H,mode);hcStep(H,1/120);
        if(++k%12==0){const cx=(H.w1.x+H.w2.x)/2,cy=(H.w1.y+H.w2.y)/2;console.log(H.t.toFixed(1),(cx/20).toFixed(1)+'m','h'+((cy-H.R-hcH(H.C,cx))/20).toFixed(1),'v'+Math.round(H.speed),'a'+A.hcAng(H).toFixed(2),(H.gas?'G':'-')+(H.brake?'B':'-'),(H.w1.g?'1':'.')+(H.w2.g?'2':'.'),'f'+Math.round(H.fuel),'*'+H.starN,'p'+H.perfect,'r'+H.rough,'c'+H.crashes)}}
      console.log(cell(H))}));return}
  console.log('stage (target) | held gas: no help | Little | Some | Most || reads the road, no help: stars drive | race drive | both || Most help: stars | race');
  const tot=[0,0,0,0],fin=[0,0,0,0],three=[0,0,0,0];let sk=0,sk3=0,bad=[];
  HC_ST.forEach((ws,w)=>ws.forEach((s,i)=>{if(only.length&&!only.includes(s[0]))return;const r=[0,1,2,3].map(as=>drive(w,i,as,'gas'));
    r.forEach((H,k)=>{const b=bits(H),n=n3(b);tot[k]+=n;fin[k]+=H.result=='win';three[k]+=n==3});
    const c=drive(w,i,0,'stars'),q=drive(w,i,0,'race'),c3=drive(w,i,3,'stars'),q3=drive(w,i,3,'race'),b=bits(c)|bits(q),b3=bits(c3)|bits(q3);sk+=b==7;sk3+=b3==7;if(b!=7)bad.push(s[0]);
    const tm=(s[3].find(m=>m[0]=='time')||[])[1];
    console.log(s[0]+' '+s[1].padEnd(16)+(tm?' ('+tm+'s)':'')+' | '+r.map(cell).join(' | ')+' || '+cell(c)+' *'+c.starN+'/'+c.starNeed+' '+miss(c)+' | '+cell(q)+' p'+q.perfect+' gas'+q.gasT.toFixed(1)+' | '+n3(b)+'* || '+cell(c3)+' '+miss(c3)+' | '+cell(q3)+' = '+n3(b3)+'*')}));
  console.log('held gas at help 0/1/2/3: finished of 30: '+fin.join(' / ')+'; stars of 90: '+tot.join(' / ')+'; 3-star stages: '+three.join(' / '));
  console.log('reads the road: 3 stars on '+sk+' of 30 with no help ('+bad.join(' ')+'), '+sk3+' of 30 with Most help');
}
