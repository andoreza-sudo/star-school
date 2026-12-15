/* ---------- Fact Race (called Speed Race until G-02, which added the racing game Star Rally; ids and S.race unchanged) ---------- */
let RC=null;
function stopRace(){if(RC){clearInterval(RC.iv);RC=null}}
const passedAny=(p,sk,lv)=>NODES[p].some((n,i)=>n.sk==sk&&n.lv>=lv&&passed(p,i));
const RACES={math:['➕','Math Facts','Add and take away, fast!'],sight:['👀','Sight Words','Hear it, tap it!'],es:['🌮','Spanish Words','Escucha y toca!']};
// P4-18: drawn race badges and colours (the emoji in RACES stay as data)
const RACE_GX={math:['path-math','math'],sight:['eye','read'],es:['path-es','es']};
// audit v195: a timed race of written sums is for grade 1 up, as Fact Sprint (FLU.on): no Home tile or Learn card for Pre-K and K
const raceOn=()=>gradeOf()>=1;
function raceMenu(){S.race=S.race||{};
  view(`<div class="top tbar gx-mtop s-play">${UI.ibtn('back','Back',{size:'sm',id:'back'})}<div class="ttl gx-ttl"><span class="gx-tb">${ico('bolt',24)}</span><span>Fact Race</span></div></div>
  <div class="scroll gx-list"><p class="gx-lead">How many can you get in 60 seconds? Beat your best score!</p>
  <div class="games">${Object.entries(RACES).map(([k,[e,t,d]])=>GFX.card({cls:'game',attrs:`data-r="${k}"`,p:RACE_GX[k][1],icon:RACE_GX[k][0],title:t,sub:esc(d),
    side:`<span class="gx-best">${ico('trophy',22)}<b>${S.race[k]||0}</b></span>`})).join('')}</div></div>`);
  NAV.bar('learn');$('#back').onclick=()=>NAV.back();$$('[data-r]').forEach(b=>b.onclick=()=>race(b.dataset.r))}
function raceQ(cat){
  // play-test 1: by grade (a 6th grader raced 68 one-digit sums), harder as the score climbs: 2nd + − of 2 to 9, 3rd also × ÷ to 5, 4th to 10, 5th to 12
  const g=gradeOf(),k=RC?RC.score/8|0:0,E=(h,a)=>({kind:'num',html:`<div class="eq">${h} = ${SLOT}</div>`,ans:String(a),say:''});
  if(cat=='math'&&g>=2){const t=Math.min(12,(g==3?5:g==4?10:12)+k),x=R(2,g>2&&coin()?t:9),y=R(2,g>2?t:9),m=g>2&&coin();
    return coin()?(m?E(`${x} × ${y}`,x*y):E(`${x} + ${y}`,x+y)):m?E(`${x*y} ÷ ${x}`,y):E(`${x+y} − ${x}`,y)}
  if(cat=='math'){const big=k>1||passedAny('math','add',1),sub=passedAny('math','sub',1)&&coin(),mx=big?18:10;
    if(sub){const a=R(2,mx),b=R(Math.max(0,a-9),Math.min(a,9));return{kind:'num',html:`<div class="eq">${a} − ${b} = ${SLOT}</div>`,ans:String(a-b),say:''}}
    const a=R(0,Math.min(9,mx)),b=R(0,Math.min(9,mx-a));return{kind:'num',html:`<div class="eq">${a} + ${b} = ${SLOT}</div>`,ans:String(a+b),say:''}}
  if(cat=='sight'){const lv=passedAny('read','sight',3)?3:passedAny('read','sight',2)?2:1;return genQ('sight',lv)}
  const sets=Object.keys(SPN).filter(k=>passedAny('es','es_'+k,1));return genQ('es_'+(sets.length?pick(sets):pick(['color','num'])),1)}
// R-01b: coins come with the race that pays game time (the first race of the day in a category with 5 or more right, ptRace), so
// they are capped per day like the game time: half a coin per right answer, +5 for a new record. Other races pay nothing.
const raceCoins=(sc,rec,ps)=>ps?Math.floor(sc/2)+(rec&&sc>0?5:0):0;
function race(cat){S.race=S.race||{};const best=S.race[cat]||0;
  const ar=cat=='sight'?'read':cat=='es'?'es':'math';
  view(`${GFX.speedTop(ar,'rbar',1,UI.chip('bolt',0,{id:'rsc',aria:'Right answers'})+UI.chip('trophy',best,{aria:'Best'}))}<div class="play qs s-${ar}" id="rplay"></div>`);
  RC={cat,score:0,left:60,iv:0,lock:false,typed:''};
  NAV.wire('quit',{hold:on=>{if(RC)RC.held=on},leave:stopRace}); // NAV-01: the clock holds while Go Home? is open
  const rq=()=>{if(!RC)return;const q=raceQ(cat);RC.q=q;RC.typed='';RC.lock=false;
    $('#rplay').innerHTML=`<div class="qarea"><div class="prompt" id="prompt">${q.html}</div></div><div class="inp">${KIND[q.kind].render(q)}</div>`;
    fit();if(q.auto)say(q.say,null,q.lang=='es'?'es':null);esQFix(q);
    UI.hear(); // P6-01
    $$('[data-sayes]').forEach(b=>b.onclick=()=>say(b.dataset.sayes,b,'es'));
    // same input as a round; race pads take 3 digits, answer as soon as the right number is typed, and stay quiet
    KIND[q.kind].bind(q,RC,ans,{max:3,auto:true,quiet:true})};
  const ans=(v,el)=>{if(!RC||RC.lock)return;RC.lock=true;const q=RC.q;
    if(String(v)===String(q.ans)){RC.score++;SFX.right(RC.score%10);UI.setChip($('#rsc'),RC.score);if(el)el.classList.add('right');KIND[q.kind].right(q);setTimeout(rq,250)}
    else{SFX.wrong();if(el)el.classList.add('wrong');KIND[q.kind].reveal(q);setTimeout(rq,800)}};
  setTimeout(()=>{fb('Ready… GO!','zap');SFX.fanfare();rq()},300);
  // R-01b: the clock stops while the app is hidden. (audit v195: this note sat inside the next line and cut off its gauge and tick)
  RC.iv=setInterval(()=>{if(!RC||document.hidden||RC.held)return;RC.left--;GFX.bar($('#rbar'),RC.left/60);if(RC.left<=5&&RC.left>0)SFX.tick();
    if(RC.left<=0){const sc=RC.score,rec=sc>best;stopRace();if(rec)S.race[cat]=sc;const ps=ptRace(cat,sc),coins=raceCoins(sc,rec,ps);S.coins+=coins;if(ps)ptEarn(ps);save();
      rec&&sc>0?(SFX.fanfare(),confetti(40)):SFX.chime();
      const o=GFX.endCard({rec:rec&&sc>0,title:`${sc} in 60 seconds!`,best:`Your best: ${best}`,
        earn:ps?`${ico('coin',28,'ic-coin')}<span>+${coins}</span>${ico('ticket',28)}<span>+1 min of game time</span>`:sc>=5?`<span>Free practice: the first race each day pays</span>`:'<span>Get 5 right to earn coins and game time</span>',
        btns:NAV.end3({again:'ragain',home:'rhome'})}); // NAV-01
      document.body.appendChild(o);if(S.voice)say(rec&&sc>0?`New record! ${sc}!`:`You got ${sc}!`);
      o.querySelector('#ragain').onclick=()=>{o.remove();race(cat)};o.querySelector('#rhome').onclick=()=>{o.remove();home()}}},1000)}

