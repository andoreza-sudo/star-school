/* ---------- play time ---------- */
/* Game time rules (P5-09). The bank (S.pt.bank, seconds) fills from learning and is spent in the Game Room.
   Earning: ptCalc() for a finished round, a Daily Review, a test, a boss and (g.bt) a solved puzzle. Each result has `lines`,
   the plain reasons the child sees ("+1 min Perfect score"). Fact Sprint (57-fluency.js) and Speed Race pay with their own lines.
   Spending: ptLeft() is the seconds a game may run now. It is 0 while any rule below says no, and ptLine() says why, in one plain line:
     1. paused by a grown-up (S.ptCfg.pause)
     2. learning first (S.ptCfg.need minutes of learning today, from the activity log; the grown-up can open today anyway: S.pt.open)
     3. the daily play limit (S.ptCfg.max minutes, 0 = none)
     4. nothing in the bank
   Every field is read with a default, so an old save works as before (need 0 = no learning first). The day turns at local midnight
   (today()). Games call ptLeft(), ptWhyNot() and pt() only. */
function ptCfg(){const c=S.ptCfg=Object.assign({per:3,max:30,pause:false,need:0},S.ptCfg||{});c.need=Math.max(0,Math.min(120,Math.floor(+c.need)||0));return c}
function pt(){const p=S.pt||(S.pt={bank:180,day:'',used:0});if(p.day!==today()){p.day=today();p.used=0}return p}
const fmtT=s=>{s=Math.max(0,Math.floor(s));return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
// learning first: seconds of learning today (all subjects, puzzles and sprints included) against the grown-up's minutes
function ptGate(){const c=ptCfg(),p=pt(),need=c.need*60,open=p.open===today();
  if(!need)return{need:0,done:0,more:0,open,locked:false};
  const met=p.met&&p.met.day===today()&&p.met.min>=c.need; // once met today it stays met, and the games do not read the log every frame
  let done=need;if(!met){try{const e=ACT.entry(today());done=e?e.sec:0}catch(e){done=0}if(done>=need)p.met={day:today(),min:c.need}}
  return{need,done:Math.min(done,need),more:Math.max(0,need-done),open,locked:done<need&&!open}}
function ptLeft(){const p=pt(),c=ptCfg();if(c.pause||ptGate().locked)return 0;const cap=c.max?c.max*60-p.used:1e9;return Math.max(0,Math.min(p.bank,cap))}
/* R4-B (round-3 fix 5, owner decision 2026-12-16): game time is full for today once the bank holds all the minutes the daily limit
   still lets the child play today: what more is earned today stays in the bank for another day, so no screen promises "+5 min"
   (lsPriceTag below says nothing) and the end cards say PT_FULL instead (finish, LS.end, a check-in). Grown-ups' "in the bank" is
   the whole bank; the child's chip is what can be played today (ptLeft): 50:42 banked and 2:03 used is 27:57 to play today. */
const PT_FULL='Game time is full for today.',ptFull=()=>{const c=ptCfg().max,p=pt();return!!c&&p.bank>=c*60-p.used};
function ptEarn(s){const p=pt(),c=ptCfg().max,b=p.bank;p.bank+=s;save();return c?Math.max(0,Math.min(s,c*60-p.used-b)):s}
/* LEARN-FIX-1: a story read to the end (the questions answered, 52x-story7.js) pays STORY_PAY seconds of game time and a sticker once
   per story a day (S.day.st7: the ids paid today) and puts a bookmark on its shelf card (S.st7bm {id: 1}, kept). The stories themselves never
   write the save; they call this. Returns the award ({s, isNew}) or null (already paid today). */
const STORY_PAY=60;
function storyPay(id){try{id=String(id);const d=day(),r=Array.isArray(d.st7)?d.st7:(d.st7=[]);
  const bm=S.st7bm&&typeof S.st7bm=='object'&&!Array.isArray(S.st7bm)?S.st7bm:(S.st7bm={});bm[id]=1;
  if(r.includes(id)){save();return null}r.push(id);ptEarn(STORY_PAY);const a=award();save();return a}catch(e){logErr('story reward: '+e.message);return null}}
/* RC-1 (owner): a grown-up gives (+) or takes away (-) game time in Grown-ups. It goes straight into the bank, never below 0. It is not
   learning: the activity log keeps it apart (ACT.gift, the report card's "from a grown-up" line), so "learn first" does not count it;
   the daily max still caps how much is played. S.pt.gift holds what was given since Home last said so ("A grown-up gave you ...").
   Returns the seconds the bank changed by. */
function ptGift(sec){const p=pt(),b0=p.bank;p.bank=Math.max(0,b0+Math.round(sec));const d=p.bank-b0;
  if(d){ACT.gift(d);p.gift=Math.max(0,(p.gift|0)+d)}save();return d}
// everything the screens and tests need to know about game time right now; why: ok, paused, learn, max or empty
function ptState(){const p=pt(),c=ptCfg(),g=ptGate(),left=ptLeft(),capSec=c.max?c.max*60:0;
  const why=c.pause?'paused':g.locked?'learn':c.max&&p.used>=capSec?'max':p.bank<=0?'empty':'ok';
  return{left,bank:p.bank,used:p.used,max:c.max,need:c.need,learned:g.done,more:g.more,open:g.open,paused:!!c.pause,why}}
const fmtM=s=>{const m=Math.round(s/30)/2;return(m%1?`${Math.floor(m)||''}½`:`${m}`)+' min'};
// one plain line for the child: how much time there is, and why it may not be spent
function ptLine(){const t=ptState(),min=Math.ceil(t.more/60),saved=t.bank>0?`You have ${fmtT(t.bank)} saved. `:'';
  if(t.why=='paused')return'Game time is paused by a grown-up.';
  if(t.why=='learn')return`${saved}Learn ${min} more minute${min==1?'':'s'} to open the Game Room today.`;
  if(t.why=='max')return`That's all the game time for today (${t.max} min). Come back tomorrow!`;
  if(t.why=='empty')return'Finish a learning round to earn game time!';
  return t.max&&t.left<t.bank?`You can play ${fmtT(t.left)} more today (the daily limit is ${t.max} min).`:'Every learning round earns more. Have fun!'}
function ptWhyNot(){return ptLine()}
// P5-09: a Brain Teaser result. b = {band, stars, paid, hints, first, daily, room (seconds still allowed today)}. Amounts: BT.gameSec / REPLAY_SEC / DAILY_SEC.
// R-01b: a first solve pays by `paid`, the stars the solve earns with its hints not counted (BT.finish), so hints no longer cut
// the game time; without `paid` it falls back to the stars (an old caller).
function ptBT(b,mis){const L=[];let t=0;const add=(v,l)=>{if(v>0){t+=v;L.push([v,l])}};
  if(b.first)add(BT.gameSec(b.band,b.paid>=1?b.paid:b.stars),b.hints?`Puzzle solved with ${b.hints} hint${b.hints>1?'s':''}`:b.stars>=3?'Puzzle solved, no hints':'Puzzle solved');
  else add(BT.REPLAY_SEC,'Played this one again');
  if(b.daily)add(BT.DAILY_SEC,'Puzzle of the Day');
  if(mis)add(60,'Daily mission done');
  const want=t,room=b.room==null?1e9:Math.max(0,b.room);
  if(want>room){L.push([room-want,'Puzzle game time is full for today']);t=room}
  return{sec:t,want,lines:L,mast:false,rep:0}}
// g: the round (or {bt:{...}} for a puzzle); x = {mission: true} when this result finished the daily mission (+1 min, once a day)
function ptCalc(g,sc,n,stars,prev,newPass,testOk,nd,x){const mis=!!(x&&x.mission);if(g.bt)return ptBT(g.bt,mis);
  const per=ptCfg().per*60,L=[];let t=0;const add=(v,l)=>{if(v>0){t+=v;L.push([v,l])}};
  if(g.test){add(testOk?per+60:60,testOk?'Tested out!':'Good try')}
  else if(g.mix&&g.daily){add(Math.round(per*Math.min(1,n/REVIEW_N)),'Daily review done');add((g.fixed||0)*30,`Fixed ${g.fixed} tricky one${g.fixed>1?'s':''}`)} // P4 (owner): by size, 10 = a full round
  else if(g.mix){add(Math.round(per*.6),'Practice round');add((g.fixed||0)*30,`Fixed ${g.fixed} tricky one${g.fixed>1?'s':''}`)}
  else{const acc=sc/n,mast=prev>=3&&!g.boss;
    if(mast)add(60,'Already mastered this one');
    else{add(Math.round(per*(acc<.5?.34:acc<.7?.67:1)),acc<.5?'Keep trying':'Round done');
      if(newPass)add(60,'New stop unlocked');else if(stars>prev&&prev>0)add(30,'Beat your old score');
      const hw=nd?worldStep(nd.p,nd.wi):0;if(hw>0)add(Math.min(90,30*hw),'Harder world')} // P1-05: by grade, not raw index
    if(sc==n)add(60,'Perfect score');if(g.boss&&g.won)add(120,'Beat the boss');add((g.fixed||0)*20,`Fixed ${g.fixed} old mistake${g.fixed>1?'s':''}`)}
  const rp=S.ptRep&&S.ptRep.day==today()?S.ptRep:(S.ptRep={day:today(),n:{}}),key=g.test?'t_'+worldId(g.path,g.test.wi):g.mix?(g.daily?'rev':'mix'):nd?nid(nd):'x',r=g.mix||!g.test&&!prev?0:rp.n[key]||0;rp.n[key]=(rp.n[key]||0)+1; // R5-C2: Daily Review and Mixed Practice never cut; R7-B D1: nor an unpassed stop
  if(r>0){const k=r==1?.6:.35,cut=Math.round(t*(1-k));t-=cut;L.push([-cut,`Played ${r+1} times today`])}
  if(mis){t+=60;L.push([60,'Daily mission done'])} // after the repeat cut: the mission is paid once a day, in full
  t=Math.max(30,Math.round(t/30)*30);return{sec:t,lines:L,mast:!g.test&&!g.mix&&prev>=3&&!g.boss,rep:r}}
/* LS-STOP (owner, 2026-11-18): what a lesson pays, in minutes, each a grown-up setting in the Game time card (S.ptCfg; absent = the
   default): ls1 the first pass (5), ls2 the second pass (2), ls3 each later pass (1, at most once a day per lesson: no farming), lsT a
   good try that did not pass (1: only before the first pass, at most once a day per lesson, and never more in all than the first pass
   pays, which the child still gets when they pass). A pass is Show passed with no help; it pays only when it was proven (tested out with
   the two show-me items, or the pet's mistake found in Check me), so guessing never pays. A good try went through every beat, found the
   pet's mistake and did not rush. The pay goes into the bank like any earned time (ptEarn): learn first, the daily limit and the bank
   rules are the same. Pay history per lesson: S.lsPay[nid] = {n passes, d day key of the last pass, d3 day key of the last paid later pass,
   t minutes paid for tries, td day key of the last paid try} (optional; absent = never passed or paid). */
const LS_PAY_D = {ls1: 5, ls2: 2, ls3: 1, lsT: 1}, LS_PAY_OPT = [0, 1, 2, 3, 5, 10];
function lsPayCfg(){const c=S.ptCfg||{},o={};for(const k in LS_PAY_D){const v=Math.floor(+c[k]);o[k]=c[k]!=null&&v>=0&&v<=10?v:LS_PAY_D[k]}return o}
const lsPayRec=id=>(S.lsPay&&typeof S.lsPay=='object'&&S.lsPay[id])||{};
// minutes the next pass of lesson id pays now
function lsPrice(id){const c=lsPayCfg(),r=lsPayRec(id),n=r.n|0;return n<1?c.ls1:n<2?c.ls2:r.d3===today()?0:c.ls3}
// what the map ticket and the lesson meter say: '+5 min', 'done today' (later passes already paid today), or '' (the settings pay nothing,
// or R4-B: today's game time is full)
function lsPriceTag(id){if(ptFull())return'';const m=lsPrice(id),r=lsPayRec(id);return m>0?`+${m} min`:(r.n|0)>=2&&r.d3===today()&&lsPayCfg().ls3>0?'done today':''}
// minutes a good try that did not pass pays now
function lsTryPrice(id){const c=lsPayCfg(),r=lsPayRec(id);return(r.n|0)<1&&r.td!==today()&&(r.t|0)+c.lsT<=c.ls1?c.lsT:0}
// pay a finished lesson: pass (Show passed), proof (tested out or found the pet's mistake), effort (a good try). Writes S.lsPay.
// Returns {sec, lines, kind: 'pass' | 'try' | 'guess' (passed, not proven) | 'none', min}
function lsPay(id,pass,proof,effort){const P=S.lsPay=S.lsPay&&typeof S.lsPay=='object'&&!Array.isArray(S.lsPay)?S.lsPay:{},r=Object.assign({},lsPayRec(id));
  let m=0,kind='none',l='';
  if(pass&&proof){const n0=r.n|0;m=lsPrice(id);r.n=n0+1;r.d=today();if(n0>=2&&m)r.d3=today();kind='pass';l=r.n==1?'Lesson learned':'Lesson passed again'}
  else if(pass)kind='guess';
  else if(effort){m=lsTryPrice(id);if(m){r.t=(r.t|0)+m;r.td=today();kind='try';l='Good try on the lesson'}}
  if(kind=='pass'||kind=='try')P[id]=r;
  return{sec:m*60,min:m,kind,lines:m?[[m*60,l]]:[]}}
// Fact Race (54-race.js, once Speed Race): the first race a day in each category that scores 5 or more pays 1 min; more races are free practice. Returns seconds.
function ptRace(cat,sc){if(sc<5)return 0;const rp=S.ptRep&&S.ptRep.day==today()?S.ptRep:(S.ptRep={day:today(),n:{}}),k='race_'+cat;if(rp.n[k])return 0;rp.n[k]=1;return 60}
// the lines of "How to earn more game time" (Game Room); R_ draws a small icon
// the lines of "How to earn more game time": [icon, what, how much]; the Game Room hub (59-game-hub.js) shows them, ptRules as HTML
function ptEarnList(){return[['doc','Pass a lesson with your pet',`+${lsPayCfg().ls1} min`],['sparkle','Unlock a new stop','+1 min'],['star','Get a perfect score','+1 min'],['globe','Play a harder world','up to +1½ min'],['crown','Beat a boss','+2 min'],['review','Do your Daily Review','a full round'],['review','Fix an old mistake','bonus seconds'],['chart','Beat your old score','+½ min'],['puzzle','Solve a Brain Teaser','up to 2 min'],['calendar',"Finish all three of today's missions",'+1 min'],['timer','Fact Sprint or Fact Race, first one of the day','+1 min']]}
function ptRules(R_){return ptEarnList().map(([i,t,v])=>`<div>${R_(i)} ${t} <b>${v}</b></div>`).join('')+'<div class="small">Replaying a stop you already mastered, or the same stop over and over, earns less.</div>'}

// P4-16: the Game Room hub (scene, game-time ticket, a drawn card per registered game) lives in games.<VER>.js with the games:
// GH.hub() in src/js/59-game-hub.js. P6-02: those files load the first time the Game Room opens (partsThen, 90-app.js), so
// gameRoom() is the one way into the games; a game is opened from the hub (or, later, partsThen(GAME_PARTS, () => GH.get(id).open())).
function gameRoom(){partsThen(GAME_PARTS,()=>GH.hub())}
