/* RELA-SIZE: part sprint (loaded on demand: partThen('sprint', ...) in 45a-place.js). The Home card, the Grown-ups row and placeWorld
   are in 45a-place.js (part gen, read at start). */
/* ---------- placement quiz "Find my level" (P1-07; ROADMAP 3.2 step 3) ----------
   Optional, per graded path (math, reading; not Spanish, whose worlds are word sets in an order, not a ladder), not for Pre-K.
   Rules (ROADMAP 3.2):
     - starts one grade below the child's grade: the first world with g >= grade - 1 (the last world if none is)
     - a testlet is 4 questions from one world. 3 or 4 right: pass, go up one world. 0 or 1 right: not yet, go down one world.
       2 right: one more testlet at the same world, which then passes at 6 of 8.
       R-01b: the first pass of a quiz is confirmed: until a world has passed, 3 right also asks one more testlet (6 of 8 passes);
       4 of 4 passes at once. The quiz still stops at 20 questions, so a child far above the start world is placed a little lower
       more often (harmless: they can test out); a struggling child is placed too high far less often.
       R4-B (round-3 fix 4a): every world, not only the first passed, asks one more testlet after 2 or 3 of 4; 7 of 8 passes and
       moves up; 6 of 8 asks a third testlet, where 10 of 12 passes and fewer ends the quiz there (the map starts at that world:
       finish's edge). A child who misses about one question a world is placed at the first world where the misses repeat, not
       many worlds up; 4 of 4 every time still climbs (5 worlds at most in the 20 questions).
       R5-C3 (owner decision 2026-12-18, round-4 fix 3: testers in 2nd to 6th grade still saw Find my level skip a land where they
       missed, and Candy Canyon got a check mark): a world is never skipped with a miss in it. A pass with any miss (7 of 8: one slip,
       then a clean testlet; or 6 of 8 and its third testlet) ends the quiz there and the map starts at that world (finish's edge);
       only 4 of 4 every time climbs on. The unit tests had passed because 7 of 8 skipping its world was the rule they checked.
     - stops when a "not yet" world sits directly above a passed world, at either end of the path, or after 5 testlets (20 questions)
     - result: the map starts at the lowest world not passed (the one above the highest passed world). The worlds below it get
       S.skip[worldId] = 1: a check mark, no stars, still playable. With no world passed it starts at the lowest world asked.
   Two parts:
     PLACE.*      pure state machine: takes the world list, a seed and the number right per testlet; no S, no DOM, no Math.random.
                  The same seed and answers always give the same questions and the same result (tests rely on it).
     place*()     a thin screen on the question kinds (KIND render/bind): no stars, no buzz, no hints, one try per question,
                  a neutral pop and progress dots (no "Got it!" since play-test round 2). Nothing is saved until the last testlet is answered; quitting
                  (the X, or leaving the screen) changes nothing.
   Saved (only by placeApply, at the end): S.place[path] = {world, date, asked, right, g} (world id, today(), questions asked,
   right answers, the grade it was taken at) and S.skip[worldId] = 1 for the worlds below the result. It only ever adds: no star,
   stop, coin or skip is removed, nothing is re-locked. startWorld() (42-paths.js) reads the result through placeWorld(p) while
   the grade is unchanged, so the map opens on the placed world. A later run replaces S.place[path]; earlier skips stay. */
const PLACE={
  TL:4,  // questions per testlet
  MAX:5, // testlets at most: 20 questions
  // The start world for a grade: the first world with g >= grade - 1, else the last world.
  first(worlds,grade){
    const k=worlds.findIndex(w=>w.g>=grade-1);
    return k<0?worlds.length-1:k;
  },
  // A new quiz. rec[wi] = {t: testlets, r: right, v: 'pass' | 'fail'} per world asked.
  begin(worlds,grade,seed){
    return{n:worlds.length,wi:PLACE.first(worlds,grade),seed:seed>>>0,k:0,asked:0,right:0,rec:{},done:false,at:-1,skip:[]};
  },
  // The 4 questions of the next testlet: [{sk, lv, seed}], from the stops (not the boss, not a skill marked noPlace) of world st.wi.
  // Stops are shuffled by a private stream from (seed, testlet number) and taken in turn, so a world with 2 stops gives 2 each.
  items(worlds,st){
    const r=mulberry32((st.seed^Math.imul(st.k+1,0x9E3779B1))>>>0);
    const ns=worlds[st.wi].nodes.filter(nd=>!(SK[nd[0]]&&SK[nd[0]].noPlace)); // P2-16: tracing is not asked in the quiz
    for(let i=ns.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[ns[i],ns[j]]=[ns[j],ns[i]]}
    const out=[];
    for(let i=0;i<PLACE.TL;i++){const nd=ns[i%ns.length];out.push({sk:nd[0],lv:nd[1],seed:Math.floor(r()*4294967296)>>>0})}
    return out;
  },
  // Score one testlet (right = how many of the 4 were right) and move on. Returns a new state; st is not changed.
  step(st,right){
    const s=JSON.parse(JSON.stringify(st));
    if(s.done)return s;
    right=Math.max(0,Math.min(PLACE.TL,right|0));
    const w=s.wi,rec=s.rec[w]||(s.rec[w]={t:0,r:0});
    rec.t++;rec.r+=right;s.k++;s.asked+=PLACE.TL;s.right+=right;
    let v=null;
    // R-01b: the quiz's first pass must be confirmed: 3 of 4 is not enough (a lucky guess or two moved a struggling child up).
    // R4-B (owner decision 2026-12-16, round-3 fix 4a: a 4th grader who missed rounding, a 6-digit sum, a fraction compare and perimeter,
    // about one in each world, was placed 11 worlds up at Decimal Desert, as after a first pass 3 of 4 passed at once): in every world,
    // 2 or 3 of 4 asks one more testlet; 7 of 8 (one slip, then a clean testlet) passes; 6 of 8 asks a third, and 10 of 12 passes. Fewer
    // than that over three testlets passes with misses: the quiz ends and the map starts there (finish: edge), that world not skipped.
    if(rec.t==1)v=right>=PLACE.TL?'pass':right<=1?'fail':null; // 2 or 3 right: one more testlet here
    else if(rec.t==2)v=rec.r>=7?'pass':rec.r==6?null:'fail';   // 6 of 8: a third testlet
    else v='pass';                                             // three testlets: 10 of 12 moves up, fewer ends here
    if(v)rec.v=v;
    const R=s.rec;
    let stop=s.k>=PLACE.MAX;
    if(v=='pass'){if(rec.r<PLACE.TL*rec.t||w+1>=s.n||(R[w+1]&&R[w+1].v=='fail'))stop=true;else if(!stop)s.wi=w+1} // R5-C3: a pass with a miss ends here (R4-B: under 10 of 12)
    if(v=='fail'){if(w==0||(R[w-1]&&R[w-1].v=='pass'))stop=true;else if(!stop)s.wi=w-1}
    if(stop)PLACE.finish(s);
    return s;
  },
  // Work out the result: s.at = the world to start at, s.skip = worlds to mark skipped, s.all = every world passed.
  // Play-test round 2 (a 4th grader missed 2 of 8 in the highest world passed, at 6 of 8, then the quiz ended and that world was
  // skipped): the highest world passed with 2 or more questions missed (a pass on its second testlet) is not skipped; the map starts
  // there (s.edge = 1). R5-C3: with 1 or more missed (7 of 8 was skipped). Every world below the result was passed 4 of 4 every time
  // or never asked (below the start world), so no skipped world holds a miss.
  finish(s){
    s.done=true;
    const ws=Object.keys(s.rec).map(Number),hi=Math.max(-1,...ws.filter(w=>s.rec[w].v=='pass'));
    const edge=hi>=0&&s.rec[hi].r<PLACE.TL*s.rec[hi].t;
    s.all=hi>=s.n-1&&!edge;
    s.at=hi<0?Math.min(...ws):edge?hi:Math.min(hi+1,s.n-1);
    s.edge=edge?1:0;
    s.skip=[];
    for(let i=0;i<(edge?hi:hi+1);i++)s.skip.push(i);
    return s;
  },
  // Run a whole quiz with an answer function ans(world index, item) -> true/false. Used by the tests.
  sim(worlds,grade,seed,ans){
    let st=PLACE.begin(worlds,grade,seed);
    while(!st.done){const its=PLACE.items(worlds,st);st=PLACE.step(st,its.filter(it=>ans(st.wi,it)).length)}
    return st;
  }
};

// Save a finished quiz. Adds skips and the record; never removes or lowers anything.
function placeApply(p,st){
  if(!st||!st.done)return null;
  const ws=PATHS[p].worlds;
  S.skip=S.skip||{};
  for(const wi of st.skip)S.skip[ws[wi].id]=1;
  S.place=S.place||{};
  S.place[p]={world:ws[st.at].id,date:today(),asked:st.asked,right:st.right,g:gradeOf()};
  save();
  return S.place[p];
}

const placeBack=()=>home(); // RC-2: a child is handed the quiz: Back goes Home, never into Grown-ups (was: Grown-ups when started there)
function placeIntro(p,from){
  PL=null;
  if(G)G.dead=true; // a finished or left round must not fire its next-question timer into this screen
  const nm=esc(placeName(p));
  view(`<div class="center pl-in s-${p}"><div class="pl-big">${ico(UI.SUBJ_ICON[p]||'map',64)}<i class="pl-tg">${ico('target',26)}</i></div><h1>Let's find your level!</h1>
   <p class="sub">A few ${nm} questions. Some may be tricky, and that's OK. Just do your best!</p>
   <p class="small">No stars to win or lose. You can stop any time.</p>
   <div class="rowh">${UI.btn('Start',{kind:'primary',size:'lg',icon:'play',id:'plgo'})}${UI.btn('Not now',{id:'plback'})}</div></div>`);
  if(typeof partLoad=='function')partLoad('hints').catch(()=>{}); // R9-A-6: a box per column in its stacked questions (39v-colpad.js)
  if(S.voice)say(`Let's find your level! Some questions may be tricky. Just do your best!`);
  $('#plback').onclick=()=>{SFX.click();placeBack(from)};
  // R5-C4: Start waits for the reading passages (part comp, compWait in 50-round.js) as every round does: a 6th grader's Reading quiz
  // starts at Author Island, whose Read a Story 4 is a passage, and Start threw "passages comp has none at level 6" (nothing had loaded them)
  $('#plgo').onclick=()=>{
    SFX.whoosh();
    const seed=Math.floor(Math.random()*4294967296)>>>0;
    if(!compWait(()=>placeStart(p,from,seed)))placeStart(p,from,seed);
  };
}
// Start the quiz on path p with a seed (smoke and shots pass a fixed one).
function placeStart(p,from,seed){
  const ws=PATHS[p].worlds;
  PL={p,from:from||'home',ws,st:PLACE.begin(ws,gradeOf(),seed),its:null,qi:0,right:0,lock:false};
  placeTestlet();
}
function placeTestlet(){
  PL.its=PLACE.items(PL.ws,PL.st).map(it=>genQ(it.sk,it.lv,it.seed));
  PL.qi=0;PL.right=0;
  placeQ();
}
function placeQ(){if(NAV.held&&PL){PL.pend=true;return} // NAV-01: the next question waits while Go Home? is open
  const me=PL,q=PL.its[PL.qi],K=KIND[q.kind];
  PL.q=q;PL.lock=false;PL.typed='';PL.tries=0;PL.built=[];
  const dots=PL.its.map((_,i)=>`<span class="pl-dot ${i<PL.qi?'on':i==PL.qi?'now':''}"></span>`).join('');
  view(`<div class="top tbar round qtop pl-top s-${PL.p}">${NAV.house('quit')}
   <div class="pl-dots" aria-label="Question ${PL.qi+1} of ${PL.its.length}">${dots}</div><div class="sp"></div>
   <div class="pl-tag">${ico(UI.SUBJ_ICON[PL.p]||'map',24)}<span>Find my level</span></div></div>
  <div class="play qs s-${PL.p}"><div class="qarea">${q.ctx?bankCtx(q.ctx):''}<div class="prompt" id="prompt">${q.html}</div>
  <div class="tools">${q.say?UI.btn('Hear it',{size:'sm',icon:'speak',id:'spk'}):''}</div></div>
  <div class="inp">${K.render(q)}</div></div>`);
  NAV.wire('quit',{hold:on=>{if(!on&&PL&&PL.pend){PL.pend=false;placeQ()}},leave:()=>{PL=null}}); // NAV-01: the corner house (nothing is saved until the end, as before)
  if($('#spk'))$('#spk').onclick=e=>say(q.say,e.currentTarget,q.lang=='es'&&q.auto=='must'?'es':null);
  UI.hear(); // P6-01
  $$('[data-sayes]').forEach(b=>b.onclick=()=>say(b.dataset.sayes,b,'es'));
  $$('[data-say]').forEach(b=>b.onclick=()=>say(b.dataset.say,b));
  $$('.w').forEach(s=>s.onclick=()=>{say(s.dataset.w);SFX.pop(1)});
  K.bind(q,PL,placeSubmit);esQFix(q);
  fit();if(document.fonts)document.fonts.ready.then(fit);
  if(q.ctx&&typeof RDV=='object')RDV.show(me,q,()=>PL===me&&me.q===q,placeSaid(q)); // R9-C (v236 review fix 10): a phone reads the passage first (50e-read.js, part comp)
  // play-test round 2 (questions silent unless "Hear it"): read out as a Practice question is (placeSaid, the rule of newQ in 50-round.js)
  if(placeSaid(q))setTimeout(()=>{if(PL===me&&me.q===q&&!me.lock)say(q.say,null,q.lang=='es'?'es':null)},400);
}
// Is a question read out at once? The same rule as a Practice question (newQ, 50-round.js): a "must", a Pre-K picture, grades 1 to 3
// with "Read questions out loud" on, or a band whose questions are all read
function placeSaid(q,gr=gradeOf()){
  return q.auto==='must'||!!q.pk||!!((q.auto||q.say&&gr>0&&gr<4)&&S.voice)||!!(q.say&&gradeCfg().auto==='all');
}
// One try per question. Right or not, the same neutral pop and the next dot; nothing is saved here. Play-test round 2: no "Got it!",
// "Thanks!" or "Okay!" any more (a child read them as "right" after a wrong answer); the dot and the pop say the answer is in.
function placeSubmit(v,el){
  if(!PL||PL.lock)return;
  const me=PL,q=PL.q,K=KIND[q.kind];
  PL.lock=true;
  if(K.same?K.same(q,v):String(v)===String(q.ans))PL.right++;
  if(el)el.classList.add('pl-pick');
  SFX.pop(2);
  const d=$$('.pl-dot')[PL.qi];if(d)d.className='pl-dot on';
  setTimeout(()=>{
    if(PL!==me)return; // quit or left meanwhile
    PL.qi++;
    if(PL.qi<PL.its.length)return placeQ();
    PL.st=PLACE.step(PL.st,PL.right);
    if(PL.st.done)placeDone();else placeTestlet();
  },700);
}
function placeDone(){
  const {p,st,from}=PL,ws=PL.ws;
  PL=null;
  placeApply(p,st);
  const w=ws[st.at],sk=st.skip.map(i=>ws[i]);
  const other=placePaths().find(x=>x!=p&&!(S.place&&S.place[x]));
  view(`<div class="center pl-in"><div class="pl-done">${ico('trophy',64)}</div><h1>All done! Great work${S.name?', '+esc(S.name):''}!</h1>
   <p class="sub">${st.all?`You know a lot! Your ${esc(placeName(p))} map opens at the last world:`:`Your ${esc(placeName(p))} map starts here:`}</p>
   <div class="pl-res">${wBadge(p,st.at)}${esc(w.n)}</div>
   ${sk.length?`<p class="small pl-skip">${ico('check','1.2em')} Skipped: ${sk.map(x=>esc(x.n)).join(', ')}. You can still play ${sk.length>1?"them":"it"} any time.</p>`:''}
   <div class="pl-end">${NAV.end3({next:'plmap',home:'plhome',extra:other?UI.btn(placeName(other)+' next',{icon:UI.SUBJ_ICON[other]||'map',id:'plnext',attrs:`data-place="${other}"`}):''})}</div></div>`); // NAV-01
  SFX.fanfare();
  if(S.voice)say(`All done! Great work! Your map starts at ${w.n}.`);
  $('#plmap').onclick=()=>{SFX.whoosh();pathMap(p,st.at)};
  if($('#plnext'))$('#plnext').onclick=()=>{SFX.whoosh();placeIntro(other,from)};
  $('#plhome').onclick=()=>{SFX.click();home()};
}
