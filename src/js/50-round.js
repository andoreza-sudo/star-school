/* ---------- game ---------- */
let G;
// v182: the Practice mistake hints (HINT-01, 39m-mist.js) are the lazy part hints: a round starts loading it once its first screen
// is painted; check() shows the generic hint alone until it is in (typeof hmHint). Nothing happens when it is in or loading.
function hintsWarm(){
  if(typeof hmHint=='function'||typeof partLoad!='function'||typeof requestAnimationFrame!='function')return;
  requestAnimationFrame(()=>setTimeout(()=>partLoad('hints'),0));
}
var ASK_LM=null; // ASK-01: the first wrong try of the last Practice question missed: {q, v, k (the child's save key)}
const newG=o=>(bankRound(),hintsWarm(),Object.assign({n:10,done:0,score:0,streak:0,best:0,missed:[],last:null,node:-1,path:null,t0:Date.now()},o)); // OLDER-14: t0, the round's start (the score card's time)
// START-DIET (owner decision 2026-12-08: start-up diet): the reading passages (d-comp.js) are the lazy part comp. Any round may ask one (a
// passage stop, or a due review item at a review slot), so every way into a round waits for it (open() in 46-home.js, startMix, startReview,
// testOut, CHK.start, a lesson's Practice; start() itself still builds the round at once): compWait(go) is false when it is in (go now); else
// it loads it (no waiting screen, as partThen in 90-app.js) and runs go once it is in if the same kind of screen still shows (a map that drew
// itself again as another part landed counts: the tap is not lost); Try again if it cannot load. Every map loads it on open: a tap rarely waits
const compWait=go=>{if(COMP.length||typeof partReady!='function'||partReady('comp'))return false;const k=()=>{const e=$('#app').firstElementChild;return e?e.className:''},at=k();
  partLoad('comp').then(ok=>{if(k()!==at)return;if(ok)go();else dataMissing(['comp'])});return true};
function start(p,i){if(S.grade<1&&typeof pkRQ>'g')return partThen('hints',()=>start(p,i));const n=NODES[p][i];G=newG({path:p,node:i,sk:n.sk,lv:n.lv,n:p=='disc'&&S.grade===-1?5:gradeCfg().n}); // RELA-YOUNG
  const rd=SK[n.sk].round&&SK[n.sk].round(n.lv); // a skill's own list of questions (passages); null = the usual round
  if(rd){G.pool=rd;G.n=rd.length}
  if(p=='es')spkProbe(); // S-SPK: is there a microphone (asked once per session)
  next()}
// The 10 questions of Tricky Mix / Mixed Practice: up to 7 due review items, then stops the child has reached (never a boss stop).
// R-01b: the stops are weighted toward what is recent and what is weak (it was an even pick over everything reached, so a 3rd
// grader got 38% Pre-K and K questions): each question is drawn from "recent" (the last MIX_RECENT stops reached on each path)
// 50% of the time, "weak" (other reached stops tried 3+ times with first-try accuracy under 80%, or passed with 1 star) 30%, and
// "older" (the rest) 20%. A group with nothing in it gives its share to recent.
const MIX_W={recent:.5,weak:.3,old:.2},MIX_RECENT=10;
function mixGroups(){const out={recent:[],weak:[],old:[]};
  for(const p in NODES){const c=curNode(p),ps=[];
    NODES[p].forEach((n,i)=>{if(n.sk!='boss'&&SK[n.sk]&&i<=c&&unlocked(p,i))ps.push([n,i])});
    ps.forEach(([n,i],j)=>{if(j>=ps.length-MIX_RECENT)return out.recent.push(n);const r=mastRec(nid(n));out[r&&r.n>=3&&r.p<.8||getSt(p,i)==1?'weak':'old'].push(n)})}
  if(!out.recent.length)out.recent.push(NODES.math[0]);
  return out}
function mixPick(gr){const x=rnd(),k=x<MIX_W.recent?'recent':x<MIX_W.recent+MIX_W.weak?'weak':'old';return pick(gr[k].length?gr[k]:gr.recent)}
function mixQs(){const qs=allMiss().slice(0,7).map(revQ).filter(Boolean),gr=mixGroups(); // P5-02: rebuilt from review items
  qs.push(...spcMix()); // SPACED-9: then up to 2 stops' check-ins that are due, within the day's cap (59-review.js)
  while(qs.length<10){const n=mixPick(gr),q=qNew(n.sk,n.lv,qs);qs.push(q)}
  return qs}
function startMix(){if(compWait(startMix))return;G=newG({mix:true,pool:runCap(shuffle(mixQs())),sk:'mix'});next()} // MIX-8 (b): the same 10, never three of one kind in a row where they allow it
const back=()=>G&&G.path?pathMap(G.path):home();
function worldPool(p,wi,k){const ns=NODES[p].filter(n=>n.wi==wi&&n.sk!='boss'),a=[];while(a.length<k){const n=pick(ns);a.push(qNew(n.sk,n.lv,a))}return a}
function bossIntro(p,i){const n=NODES[p][i],[e,name]=n.boss;
  view(RW.bossIn(p,name,e,n.prize)); // P4-11 (18-reward-art.js)
  SFX.rattle();setTimeout(SFX.rattle,500);if(S.voice)say(`Oh no! ${name} appears! Answer questions to zap ${name}!`);
  $('#nope').onclick=()=>pathMap(p);$('#fight').onclick=()=>{SFX.whoosh();G=newG({path:p,node:i,sk:'boss',boss:{e:RW.boss(name,'idle')||e,name},hp:7,pool:worldPool(p,n.wi,10)});next()}}
function testOut(p,wi){if(compWait(()=>testOut(p,wi)))return;const w=PATHS[p].worlds[wi],o=document.createElement('div');o.className='ovl rw-ovl';
  o.innerHTML=`<div class="rw-card" role="dialog" aria-modal="true"><div class="rw-disc">${ico('bolt',52)}</div><h2>Test out of ${esc(w.n)}?</h2>
   <p>10 questions from this whole world. Get <b>9 right</b> and you skip all of its stops!</p><div class="rw-acts">${UI.btn("Let's do it!",{kind:'primary',size:'lg',wide:true,icon:'bolt',id:'tgo'})}${UI.btn('Not now',{kind:'ghost',wide:true,id:'tno'})}</div></div>`;
  document.body.appendChild(o);o.querySelector('#tno').onclick=()=>o.remove();
  o.querySelector('#tgo').onclick=()=>{o.remove();SFX.whoosh();const bi=NODES[p].findIndex(n=>n.sk=='boss'&&n.wi==wi);G=newG({path:p,node:bi,sk:'test',test:{wi},pool:worldPool(p,wi,10)});next()}}
/* MIX-8 (BEST-APP roadmap 8, "Break up practice"; docs/drafts/MIX8.md). No new words: every line shown or said is one the round had.
   (b) the run cap is a reordering. pickQ already redraws the stop's own questions so a third of one kind in a row is rare (KINDS2);
     a review question (q.review: a due item at a review slot, or the older stop at question 4 or 8) is never redrawn, so when it
     would be the third of its kind in a row it waits: the round's next question comes first, and the review question is asked as
     soon as it is not a third in a row, at the latest as the round's last new question (it is never lost). While it waits, the
     questions made are the stop's own (no other review slot is filled then: a due item it would have taken stays due). It never
     waits at the last new question, nor at a stop known to give one kind only (KMONO: waiting could not help, so the review slots
     stay where they were). Misses wait for it too (backQ). A mix pool
     (Tricky Mix, Daily Review) is reordered the same way once, at the start (runCap). Other pools (passages, boss, test out,
     check-ins) keep their order.
   (c) a missed question (its answer shown after the second wrong try) comes back after BACK other questions of the round, not only
     at the end: between two new questions, at most one at a time, and never as the third of a kind in a row (unless the stop gives
     one kind only, KMONO); never while a review question waits (b); what is left at the
     end comes back then, as before. Test out keeps its misses for the end (unchanged). Scoring rule: a question coming back is a
     retry, as at the end before: it never adds to the score, stars, coins, done, the dots, the mastery record or a review box, and
     a wrong try at it is not booked again as a miss (addMiss runs on the question's first wrong try only); a retry missed again
     does not come back a second time. A retry, right or wrong, leaves the in-row count as it was: it counts first tries only
     (R-01b), so a miss coming back mid-round cannot break a run of first tries that the round's end would not have broken.
   (d) a hard start ends the round sooner: see hardStart. */
const BACK=2;
const MIX8={off:false}; // tools/test.js MIX-8 only: off gives the v197 round (to show what changed and what did not); never set by the app
const runKind=(g,k)=>{const h=g.kh||[];return h.length>1&&h[h.length-1]===k&&h[h.length-2]===k};
// a pure reordering of a pool: each next question is the first one left that is not a third of a kind in a row (else the first one left)
function runCap(a){if(MIX8.off)return a;const out=[],rest=a.slice(),g={kh:[]};
  while(rest.length){let i=rest.findIndex(q=>!runKind(g,q.kind));if(i<0)i=0;const q=rest.splice(i,1)[0];out.push(q);g.kh.push(q.kind)}
  return out}
// KINDS2: every question asked goes on G.kh (its kind), whatever its source; the stop's own questions come from pickQ (49b-kinds2.js)
function makeQ(){let q;const h=G.hold;
  if(h&&(!runKind(G,h.kind)||G.done>=G.n-1)){q=h;G.hold=null} // MIX-8 (b): the review question that waited
  else{if(h)G.nos=1;try{q=makeQ1()}finally{G.nos=0}
    if(!h&&q&&q.review&&!MIX8.off&&!G.pool&&runKind(G,q.kind)&&G.done<G.n-1&&!(typeof KMONO!='undefined'&&KMONO[G.sk+G.lv])){
      G.hold=q;G.nos=1;try{q=makeQ1()}finally{G.nos=0}}}
  if(q){(G.kh||(G.kh=[])).push(q.kind);qUse(G,q)}return q} // RELB-NOREPEAT: qUse, pickQ, qNew in 49b-kinds2.js
// MIX-8 (c): a missed question due back now, or null (one at a time, and not right after another one)
function backQ(g){if(MIX8.off||g.test||g.retry||g.hold||!g.missed.length)return null;
  const one=typeof KMONO!='undefined'&&KMONO[g.sk+g.lv]; // a stop of one kind: the run cap cannot hold there, so it does not wait
  const i=g.missed.findIndex(q=>q.back<=g.done&&(one||!runKind(g,q.kind)));if(i<0)return null;
  const q=g.missed.splice(i,1)[0];(g.kh||(g.kh=[])).push(q.kind);return q}
/* MIX-8 (d) a hard start: in a stop's own round of 8 or more questions (no pool, boss, test out, check-in or mix), within its first
   half, the first tries so far leave 1 star out of reach even if every question left is right on the first try with no hint (the
   score as finish() rates it: right first tries, less half of those with the hint showing, plus wrong Challenge answers, P1-08).
   Grade 1 and up (10 questions): 4 misses in the first 4 or 5. Kindergarten (8): 3 misses in the first 3 or 4. Pre-K (6) never.
   The round is then cut to ceil(60%) of its questions (6 of 10, 5 of 8), and never ends before the next question. It changes no
   pass and no stars: the round could not reach 1 star any more, and starNeed on the shorter round cannot be reached either
   (starNeed grows by at most 1 per question). Stars, coins and game time use the same formulas on the shorter round (sc of n).
   G.n0 keeps the length it had: the end card's "Get N right" names what the next full round needs. Once per round. */
const SHORT={MIN:8,F:.6};
function hardStart(g){
  if(!g||MIX8.off||g.n0||!g.path||!(g.node>=0)||g.pool||g.boss||g.test||g.mix||g.chk||g.n<SHORT.MIN||g.done*2>g.n)return false;
  if(g.score-(g.helped||0)/2+(g.forgive||0)+(g.n-g.done)>=starNeed(g.n,.7))return false;
  g.n0=g.n;g.n=Math.max(g.done+1,Math.ceil(g.n*SHORT.F-1e-9));return true}
const ilvOn=g=>gradeOf()>=2&&!g.nos&&!!g.path&&g.node>=0&&!g.pool&&!g.boss&&!g.test&&!g.mix&&!g.chk&&g.n>=8; // LEARN-FIX-1: a normal stop round
function makeQ1(){if(G.pool)return G.pool.shift();
  // audit v195: the review slot comes before adaptation (challenge and support rounds took the slots after question 5); the mode is
  // still decided first, so the slot's question shows as the mode says. Nothing due: the round is unchanged.
  if(mastOn(G)&&G.done>=MAST.AT&&G.mode===undefined)G.mode=mastMode(G.fr||[],gradeOf());
  if(!G.nos){const rq=revSlot();if(rq){if(REV.SLOTS_PATH.includes(G.done))G.ilv=(G.ilv|0)+1;return rq}} // P5-02: a due review item at questions 2, 4, 6, 8 (59-review.js)
  // LEARN-FIX-1 (interleaving): from 2nd grade, every normal stop round asks two questions of older stops the child has passed, one in each
  // half: at question 4 and 8 as before, or, when a challenge or support question took that slot, at the next question
  const il=ilvOn(G)&&(G.done>=3&&(G.ilv|0)<1||G.done>=7&&(G.ilv|0)<2);
  if(!il){const aq=mastQ();if(aq)return aq} // P1-08: challenge / support / easier question (51-mastery.js)
  if(!G.nos&&G.path&&(il||G.done==3||G.done==7)){const N=NODES[G.path],old=N.filter((n,i)=>i<G.node&&n.sk!='boss'&&passed(G.path,i)&&!(n.sk==G.sk&&n.lv==G.lv));
    if(old.length){const n=pick(old),q=genQ(n.sk,n.lv);q.review=1;G.ilv=(G.ilv|0)+1;return q}}
  if(il){const aq=mastQ();if(aq)return aq}
  const q=pickQ(G.sk,G.lv,!G.chk&&!G.test&&!G.boss); // KINDS2: a new label, and never a third question of one kind in a row (49b-kinds2.js); mix: Practice only
  G.last=q.label;return q}
function next(){if(!G||G.dead)return;if(NAV.held){G.pend=true;return} // NAV-01: Go Home? is open: go on when Keep playing closes it
  if(spkHook())return; // S-SPK: a "Say it!" step between two questions (50-say.js); not a question, never scored
  if(G.done<G.n){const b=backQ(G);if(b){G.q=b;G.retry=true}else{G.q=makeQ();G.retry=false}} // MIX-8 (c)
  else if(G.missed.length){G.q=G.missed.shift();G.retry=true}
  else return finish();
  renderQ()}
// CH-FIT: a choice whose long word does not fit its button ("Composite" at 380 px) shrinks the font of its row of choices (not below
// 60%); the buttons keep their size (taps >= 48 px). Measured on the label (a Range): a centered flex button hides the overflow.
function fitCh(){for(const g of document.querySelectorAll('.choices')){const bs=[...g.querySelectorAll('.choice.ch')];if(!bs.length)continue;
  bs.forEach(b=>b.style.fontSize='');let k=1;
  for(const b of bs){if(b.scrollWidth<=b.clientWidth+1)continue;const cs=getComputedStyle(b),av=b.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
    const r=document.createRange();r.selectNodeContents(b);const w=r.getBoundingClientRect().width;if(w>av+1)k=Math.min(k,av/w)}
  if(k<1){const f=Math.max(.6,k*.97);bs.forEach(b=>b.style.fontSize=(parseFloat(getComputedStyle(b).fontSize)*f).toFixed(1)+'px')}}}
// P4-17: the step loop forces a layout per step, so an overflowing question tries the smallest --k first: still over (a boss's stage
// at 1024x600), it stops there at once; it fits, the loop finds the largest --k that fits.
const FIT_KMIN=(()=>{let k=1;while(k>.42)k-=.05;return k})();
function fit(){fit0();if(typeof qpFit=='function')qpFit()} // RELB-PET: the pet in the card (39v-qpet.js, part hints)
function fit0(){fitCh();const qa=$('.qarea'),pr=$('#prompt');if(!qa||!pr)return;
  const over=()=>qa.scrollHeight>qa.clientHeight+1||pr.scrollWidth>pr.clientWidth+1,b=qa.querySelector('.bctx-b'),o=()=>qa.scrollHeight-qa.clientHeight;
  if(b)b.style.maxHeight='';fitK(pr,over);
  // SMALL-FIX: a passage question (its line never under 18 px, 38-bank.css) still over: the panel gives the room (56 px at least, it scrolls)
  if(b&&o()>1){b.style.maxHeight=Math.max(56,b.clientHeight-o())+'px';fitK(pr,over)}}
function fitK(pr,over){let k=1;pr.style.setProperty('--k',1);if(!over())return;
  pr.style.setProperty('--k',FIT_KMIN);if(over())return;pr.style.setProperty('--k',1);
  while(k>.42&&over()){k-=.05;pr.style.setProperty('--k',k)}}
let rsT;addEventListener('resize',()=>{fit();clearTimeout(rsT);rsT=setTimeout(()=>{if($('#map'))drawMap(MAPP)},150)});
// R-01m: after a miss opens the hint, scroll the prompt card so the whole hint shows above the answer pad (on a phone the card
// scrolls, and the hint sat below its fold). The Help button already does this (smoothly) in renderQ.
const petAn=c=>{anim($('#runner'),c);if(typeof qpRe=='function')qpRe(c)}
function hintIn(){const h=$('#hint');if(h&&h.firstChild)h.scrollIntoView({block:'nearest'})}
function petSay(t){const b=$('#bub');if(!b)return;b.textContent=t;const far=G&&G.done/G.n>.5;b.style.left=far?'auto':'0';b.style.right=far?'0':'auto';b.classList.add('on');clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('on');b._t=setTimeout(()=>b.textContent='',500)},1400)}
// P4-10: the question screen. Top bar: the corner house (NAV-01), the track (one dot per question, the pet walks to the gift), streak and star chips.
// Then the prompt card (.qarea) and the input area (.inp) of the question's kind. Subject colour from the question's skill.
const qSubj=q=>{const a=skArea(q.sk,q.lv)||G.path;return['math','read','es','disc','bt'].includes(a)?a:'math'};
// the pet stands on the dot of the current question; after the last one it reaches the gift (column n+1 of the track)
const qLeft=()=>`translateX(${+((Math.min(G.done,G.n)+.5)/(G.n+1)*100).toFixed(3)}%)`; // moves #qwalk, a layer as wide as the track
// move the pet and refresh the dots after an answer (G.res marks questions that needed another try)
function qProg(){const w=$('#qwalk'),tr=$('#qtrack');if(w)w.style.transform=qLeft();
  if(tr){tr.style.setProperty('--p',Math.min(G.done,G.n)/G.n);const d=tr.querySelector('.dots');if(d)d.outerHTML=UI.dots(G.n,G.done,G.res)}}
// the streak chip: lit from 2 in a row, bumps when it grows
function qStreak(){const sk=$('#stk');if(!sk)return;sk.querySelector('b').textContent=G.streak;sk.classList.toggle('off',G.streak<2);if(G.streak>=2)bump(sk)}
function renderQ(){const q=G.q;G.typed='';G.tries=0;G.built=[];G.lock=false;G.res=G.res||[];G.hq=false; // G.hq: the hint showed before the first try (R-01b)
  actQStart(q.sk,q.lv); // P5-05 (P2-17: the level picks the area of a skill with lvArea)
  const K=KIND[q.kind];
  if(!K)throw new Error('unknown question kind '+q.kind);
  const input=K.render(q),ar=qSubj(q);
  const track=G.boss?`<div class="bossbar"><span class="bossE" id="bossE">${G.boss.e}<div class="bubble" id="bub"></div></span><div class="hp"><div id="hpf" style="transform:scaleX(${G.hp/7})"></div></div><b id="hpn" aria-label="${G.hp} hearts">${GFX.hearts(G.hp)}</b></div>`
    :`<div class="qtrack" id="qtrack" style="--n:${G.n+1};--p:${Math.min(G.done,G.n)/G.n}">${UI.dots(G.n,G.done,G.res)}`
      +`<span class="qgoal${G.test?' test':''}" aria-hidden="true">${ico(G.test?'bolt':'gift')}</span>`
      +`<div class="qwalk" id="qwalk" style="transform:${qLeft()}"><div class="runner ${petAura()}" id="runner">${petHTML()}<div class="bubble" id="bub"></div></div></div></div>`;
  const gr=gradeOf(),pkb=q.pk||gr<1; // RELA-UI: the big round buttons for every Pre-K and K question
  const spk=!q.say?'':pkb?UI.ibtn('speak',q.pk?'Hear it again':'Hear it',{kind:'primary',size:'lg',id:'spk',cls:'pkspk'}):UI.btn('Hear it',{size:'sm',icon:'speak',id:'spk'});
  const help=pkb?UI.ibtn('hint','Help',{size:'lg',id:'hb',cls:'pkhb'}):UI.btn('Help',{size:'sm',icon:'hint',id:'hb'});
  view(`<div class="top tbar round qtop s-${ar}">${NAV.house('quit')}${track}
   ${UI.chip('flame',G.streak,{id:'stk',off:G.streak<2,aria:'In a row'})}${UI.chip('star',G.score,{id:'starc',aria:'Stars'})}</div>
  <div class="play qs s-${ar}${gr<3?' qy':''}"><div class="qarea">${q.review?UI.tag('Remember this one?','rtag','replay'):''}${q.ctx?bankCtx(q.ctx):''}<div class="prompt" id="prompt">${q.html}${symCap(q)}</div>
  <div class="tools">${spk}${help}</div><div class="qhint"><div id="hint" class="hint"></div><span class="hb" aria-hidden="true">${ico('hint')}</span></div></div>
  <div class="inp">${input}</div></div>`);
  UI.hear(); // P6-01: named speaker buttons in the prompt
  NAV.wire('quit',{hold:on=>{if(!on&&G&&G.pend){G.pend=false;next()}},leave:()=>{G.dead=true}}); // NAV-01: the corner house asks "Go Home?"; the next question waits while it is open (G.pend)
  if($('#spk'))$('#spk').onclick=e=>say(q.say,e.currentTarget,q.lang=='es'&&q.auto=='must'?'es':null);
  $$('[data-sayes]').forEach(b=>b.onclick=()=>say(b.dataset.sayes,b,'es'));
  $('#hb').onclick=()=>{if(G.tries==0&&!G.retry)G.hq=true;if(hintStep(q))return;const h=$('#hint');h.innerHTML=hintHTML(q);h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop');SFX.pop(3);fit();h.scrollIntoView({block:'nearest',behavior:'smooth'})};
  $$('[data-say]').forEach(b=>b.onclick=()=>say(b.dataset.say,b));
  $$('.w').forEach(s=>s.onclick=()=>{say(s.dataset.w);SFX.pop(1)});
  K.bind(q,G,check);esQFix(q);
  if(q.review)petSay('Remember this?');
  if(G.retry){fb("Let's try this one again!",'again');petSay('One more time!')}
  else if(G.done==0)petSay(G.mix?'Tricky mix!':"Let's go!");
  else if(G.done==G.n-1)petSay('Last one!');
  if(G.boss&&typeof bossStage=='function')bossStage(); // LESSON-STAGE: the boss on a stage (39u-stage.js, part hints)
  mastShow(q); // P1-08: Challenge tag, hint before the first try, answer clock
  if(G.chk&&typeof CHK!='undefined')CHK.show(q); // CHECK-IN: no Help button (51b-checkin.js)
  fit();if(document.fonts&&document.fonts.status!='loaded')document.fonts.ready.then(fit); // SYNC-1: fonts in: no second fit
  if(q.auto==='must'||q.pk||(q.auto&&S.voice)||(q.say&&gradeCfg().auto==='all'))setTimeout(()=>say(q.say,null,q.lang=='es'?'es':null),400)
  else autoRead(q)}
/* LEARN-FIX-1: in grades 1 to 3, a prompt not read out at the start is read once when the child has not answered after AUTOREAD ms
   (no tap yet, the same question still on screen, nothing else being said). Only with "Read questions out loud" on (S.voice), as the
   prompts read at the start; the words are the prompt's own (q.say). */
const AUTOREAD=6000;
function autoRead(q){const g=gradeOf();if(!(g>=1&&g<=3)||!S.voice||!q.say||!G)return;const gg=G;
  setTimeout(()=>{if(G!==gg||G.q!==q||G.dead||G.lock||G.tries||NAV.held||!$('#prompt'))return;try{if(speakBusy())return}catch(e){}
    say(q.say,null,q.lang=='es'?'es':null)},AUTOREAD)}
/* LEARN-FIX-1: the × and ÷ symbols in words, the first LW1N times each is seen in grades 2 and 3 (S.symN {x, d}; only with LEARN_W1) */
const LW1N=20;
function symCap(q){if(!LEARN_W1)return'';const g=gradeOf();if(!(g>=2&&g<=3)||!q||G.boss)return'';
  const t=String(q.html||'').replace(/<[^>]*>/g,' '),m=/(\d+)\s*([×÷])\s*(\d+)/.exec(t);if(!m)return'';
  const k=m[2]=='×'?'x':'d',o=S.symN&&typeof S.symN=='object'?S.symN:(S.symN={});if((o[k]|0)>=LW1N)return'';o[k]=(o[k]|0)+1;
  return`<div class="sub lw-sym">${esc(k=='x'?LEARN_W1&&LW1.mul(m[1],m[3]):LEARN_W1&&LW1.div(m[1],m[3]))}</div>`}
// MIX-8: a question coming back (G.retry) is not booked as a miss again: its first wrong try was
function addMiss(q){if(q.lsx||!MIX8.off&&G&&G.retry&&G.q===q)return;const p=P(q.sk),m=p.miss[q.label]||{tot:0};m.tot=(m.tot||0)+1;m.q={label:q.label};delete m.n;p.miss[q.label]=m; // P5-02: a tally only
  const ks=Object.keys(p.miss);if(ks.length>40){ks.sort((a,b)=>p.miss[a].tot-p.miss[b].tot);delete p.miss[ks[0]]}
  revMiss(q)} // P5-02: the review item (59-review.js)
/* TEACH-1: the lessons' switch (part teach, 52-lesson.js). TEACH.off gives the app as it was before them: no lesson offer on the map, and in
   Practice (this round) a two-choice question keeps its second try. With lessons on, a question with only two answers to tap (two
   choices, or two things to tap) gets one try: a second tap could only be right, so it is shown with its picture instead.
   TEACH-2: the switch is the save's S.lsOff (Grown-ups, Grade and level: "Lessons with <pet>"), so it is per child and kept. */
const TEACH={get off(){return!!(typeof S!='undefined'&&S&&S.lsOff)},set off(v){if(v)S.lsOff=1;else delete S.lsOff}};
const twoWay=q=>q.kind=='choice'&&q.choices.length==2||q.kind=='tap'&&new Set(String(q.html).match(/data-v="[^"]*"/g)||[]).size==2;
const PRAISE=['Great job!','You got it!','Awesome!','Super!','Nice!','Yes!','Way to go!','Brilliant!','Boom!','Nailed it!'];
const CHEERS=[...new Set([...PRAISE,...PET_YAY])]; // EN-PRAISE: a right answer shows and says one of these (recorded in six voices, tools/en-audio.js)
function check(v,el){if(G.lock)return;const q=G.q,K=KIND[q.kind],p=P(q.sk),ok=K.same?K.same(q,v):String(v)===String(q.ans);
  if(G.tries==0&&!G.retry){mastTry(q,ok,null,G.hq);spcTry(q,ok,G.hq)} // P1-08: mastery record and in-round adaptation (R-01b: a right answer with the hint showing counts half); SPACED-9: a stop's check-in moves on (59-review.js)
  const src=el||$('#slot')||$('.lslots')||$('.inp');
  if(ok){G.lock=true;if(el)el.classList.add('right');
    K.right(q);
    actQEnd(G.tries==0&&!G.retry,G.retry); // P5-05
    const first=G.tries==0&&!G.retry;
    if(!G.retry){G.done++;p.t++;if(G.tries==0){G.score++;p.c++;if(G.hq)G.helped=(G.helped||0)+1}} // R-01b: helped first tries, counted half for the pass
    if(!G.retry)hardStart(G); // MIX-8 (d)
    if(first&&!q.lsx&&revRight(q))G.fixed=(G.fixed||0)+1; // P5-02: a due review item moves up a box (59-review.js); fix2 v194: never for a lesson mix-in (lsx), whose label can be a review item's
    G.streak=first?G.streak+1:G.retry&&!MIX8.off?G.streak:0;G.best=Math.max(G.best,G.streak); // R-01b: first tries only (the end-of-round retries made a 6 of 10 round "10 in a row")
    SFX.right(G.streak);
    if(first)setTimeout(()=>flyStar(src),150);
    const r=src.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);
    if(!G.retry)G.res[G.done-1]=G.tries?'try':'';qProg();petAn('jump');
    let ko=false;if(G.boss&&!G.retry){G.hp=Math.max(0,G.hp-1);bossHit();if(G.hp==0){ko=true;G.won=true;G.asked=G.done;G.done=G.n;G.missed=[]}}
    qStreak();
    let wait=q.after?1900:1200;
    if(ko){wait+=1500;setTimeout(bossKO,500)}
    else if([3,5,8,10].includes(G.streak)){setTimeout(SFX.streak,350);fb(`${G.streak} in a row!`,'streak');petSay("You're on fire!");
      if(!q.after&&!playClip('cheer')&&S.voice){const w=pick(['Amazing','Wow','Incredible','Super']);say(enCheerOn()?`${G.streak} in a row! ${w}!`:`${G.streak} in a row! ${w}, ${S.name}!`)}wait+=300} // EN-PRAISE: recorded, without the name
    else if(G.boss){fb(pick(['Zap!','Pow!','Bam!','Zing!']),'zap');petSay(pick(['Ouch!','Hey!','Oof!','No fair!']))}
    else{const pr=LEARN_W1&&!first?pick([LW1.tricky,LW1.fixed]):pick(CHEERS);fb(pr);petSay(pick(PET_YAY));const cs=q.after&&hasClips('cheer')?false:cheerSay('cheer',pr,.3);if(cs=='clip')wait+=400;else if(cs&&q.after)wait+=700} // EN-PRAISE: said in a recorded voice (q.after waits for it); LEARN-FIX-1: right after a miss, praise for sticking with it
    if(q.after)say(q.after,null,q.afterLang);save();setTimeout(next,wait+(q.aw|0));return} // WHY-LAB: q.aw
  G.tries++;if(!G.retry||MIX8.off)G.streak=0;qStreak(); // MIX-8: a retry never touches the in-row count
  SFX.wrong();petAn('sad');if(G.boss){anim($('#bossE'),'jump');setTimeout(SFX.giggle,250)}const pr=$('#prompt');pr.classList.remove('shake');void pr.offsetWidth;pr.classList.add('shake');
  if(el){el.classList.add('wrong');el.disabled=true}
  const one=G.tries==1&&!G.chk&&!TEACH.off&&twoWay(q);if(one){G.tries=2;addMiss(q)} // TEACH-1: two choices, one try: the miss uses both tries
  if(G.tries==1&&G.chk)addMiss(q); // CHECK-IN: one try, no hint, no retry at the end (51b-checkin.js)
  if(G.tries==1&&!G.chk){addMiss(q);fb('Try again!','again');const oo=G.boss?'Try again!':pick(PET_OOPS);petSay(oo);if(!G.boss)cheerSay('oops',oo,.5,300);else if(Math.random()<.5)setTimeout(()=>playClip('oops'),300);
    ASK_LM={q,v,k:SKEY}; // ASK-01: the last mistake, for "Why did I get that wrong?" (39r-ask.js; this session only, never saved)
    G.hm='';let mh='';try{mh=typeof hmHint=='function'?hmHint(q,v):''}catch(e){} // HINT-01 (v182: guarded, a lazy part): this mistake's hint (39m-mist.js) above the generic one, once its words are approved
    $('#hint').innerHTML=mh+hintHTML(q);fit();hintIn();
    K.retry(q,G,()=>{$('#hint').innerHTML=mh+hintHTML(q);fit();hintIn()});
    save();return}
  G.lock=true;
  actQEnd(false,true); // audit v195: a revealed question's time is learning time too ("Learn first"); the question is not counted
  K.reveal(q);if(one&&q.hint){$('#hint').innerHTML=hintHTML(q);fit();hintIn()} // TEACH-1: the answer with its picture
  if(!G.retry){G.done++;p.t++;if(!G.boss&&!G.chk)G.missed.push(q);q.back=G.done+BACK;G.res[G.done-1]='try';hardStart(G)} // MIX-8 (c) back after BACK more, (d)
  qProg();
  fb("Here's the answer",'info');petSay("We'll get it next time!");say(q.after||K.spoken(q),null,q.afterLang);
  const lsL=S.voice&&typeof hintLsnd=='function'?hintLsnd(q):''; // LETTER-SOUNDS: Letter Sounds: then the answer's letter sound (its Hear it button is in the hint)
  const lsW=lsL&&letterSound(lsL,null,1)?2400:0;save();setTimeout(next,2600+(q.aw|0)+lsW)}

function bossHit(){const b=$('#bossE'),f=$('#hpf'),h=$('#hpn');if(f)f.style.transform=`scaleX(${G.hp/7})`;if(h){h.innerHTML=GFX.hearts(G.hp);h.setAttribute('aria-label',G.hp+' hearts')}
  if(b){b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');const r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,'zap')}SFX.hit()}
function bossKO(){const b=$('#bossE');if(b)b.classList.add('ko');SFX.ko();confetti(40);fb(`You beat ${G.boss.name}!`);if(S.voice)say(`You beat ${G.boss.name}!`)}
// STK-2 fair draws: a draw is random, but right after a double the next one is a sticker the child does not have yet (while any are missing),
// so at least one draw in two is new and the book fills. S.stkDry counts the doubles since the last new sticker.
function award(){if(!S.stickers||typeof S.stickers!="object")S.stickers={};const miss=STK.filter(x=>!stkN(x));let s=pick(STK);
  if(miss.length&&stkN(s)&&(S.stkDry|0)>=1)s=pick(miss);
  const isNew=!stkN(s);S.stkDry=isNew?0:(S.stkDry|0)+1;S.stickers[s]=(S.stickers[s]||0)+1;return{s,isNew}}
// STK-2 swap: doubles are extra copies (a sticker is never taken away: one copy always stays). SWAP_COST doubles buy one missing sticker.
const SWAP_COST=2;
const stkDup=s=>Math.max(0,(S.stickers[s]||0)-1);
const stkDoubles=()=>STK.reduce((a,s)=>a+stkDup(s),0);
function stkSwap(t){if(!STK.includes(t)||stkN(t)||stkDoubles()<SWAP_COST)return null;
  let k=SWAP_COST;for(const s of STK){while(k&&stkDup(s)){S.stickers[s]--;k--}}
  S.stickers[t]=1;S.stkDry=0;save();return{s:t,isNew:true}}
// P2 (owner 2026-11-24): right answers for share f of n, rounded up (5/6, 6/8, 4/5; 10 as before); one miss always passes
const starNeed=(n,f)=>Math.min(Math.max(1,n-1),Math.ceil(n*f-1e-9));
function finish(){if(G&&G.chk&&typeof CHK!='undefined')return CHK.finish(G); // CHECK-IN: its own end card (51b-checkin.js)
  const g=G,sc=g.score,n=g.n,best=g.best,before=S.stars,d=day(),p=g.path,ni=g.node,nd=p?NODES[p][ni]:null;
  let stars=0,newPass=false,wDone=false;
  let testOk=false,prize=null;
  const n1=!!p&&ni>=0&&ni+1<NODES[p].length,was1=n1&&unlocked(p,ni+1); // sample fix: was the next stop open before this round?
  const hp=(g.helped||0)/2; // R-01b: a right first try with the hint showing (support mode, an easier question, or Help) counts half for the pass and stars
  if(g.test){testOk=sc-hp>=9;if(testOk){NODES[p].forEach((n,i)=>{if(n.wi==g.test.wi&&getSt(p,i)<2)setSt(p,i,2)});newPass=true;
    (S.skip=S.skip||{})[worldId(p,g.test.wi)]=1}} // a tested-out world stays finished even if stops are added to it later
  else if(!g.mix){if(g.boss)stars=g.won?(g.asked<=7?3:g.asked<=8?2:1):0;else{P(g.sk).r++;const ss=Math.min(n,sc-hp+(g.forgive||0));stars=ss>=n?3:ss>=starNeed(n,.8)?2:ss>=starNeed(n,.7)?1:0} // P1-08: wrong challenge answers do not cost stars
    const prev=getSt(p,ni);g.prevSt=prev;setSt(p,ni,Math.max(prev,stars));newPass=!prev&&stars>0;
    if(g.boss&&g.won&&!S.owned[nd.prize]){prize=nd.prize;S.owned[prize]=1;S.wear.hat=prize}}
  if(newPass){const wk=nd.wid;if(!S.wdone[wk]&&worldDone(p,nd.wi)){S.wdone[wk]=1;wDone=true}}
  const unl=newPass&&n1&&!was1&&unlocked(p,ni+1); // sample fix: a stop really opened (not at the free sample's end, the map's end, or one open already)
  const prizes=[award()];if(sc==n)prizes.push(award());
  actRound(); // P5-05
  d.r++;const stk=streakTick();
  const mi=MIS.done({k:'round',p:g.path||'',mix:!!g.mix,test:!!g.test,boss:!!g.boss,daily:!!g.daily,perfect:!g.boss&&sc>=n,n:d.r}); // P5-08 (R-01b: n = rounds today)
  mi.won.forEach(w=>prizes.push(w.st));
  const mission=mi.bonus;if(mission)prizes.push(award());
  if(wDone)prizes.push(award());
  const bonus=(mission?5:0),coins=sc+bonus+(wDone?20:0),prevSt=g.test||g.mix?0:(g.prevSt||0),PT=ptCalc(g,sc,n,stars,prevSt,newPass&&!(n1&&PLAY.lockedS(p,ni+1)),testOk,nd,{mission}),ptSec=PT.sec;ptEarn(ptSec);
  S.stars+=sc+bonus;S.coins+=coins;S.best=Math.max(S.best||0,best);
  if(newPass||testOk)try{SPC.sync()}catch(e){logErr('spaced check-ins: '+e.message)} // SPACED-9: a stop passed (or a world tested out) joins the check-ins (59-review.js)
  const card=OLD14.card(g,sc,n,p,ni),np=OLD14.noPet(); // OLDER-14 (50b-older.js): grades 4 to 6 with the look approved, else null and false
  const grew=stage(S.stars)>stage(before)&&!np;save(); // OLDER-14: a hidden pet does not show the growing overlay (it still grows)
  // P4-11: the drawn chest, star rating, earned list and message cards come from RW (18-reward-art.js, 42-rewards.css).
  // The rewards above, the order of the sequence and its sounds are unchanged.
  // OLDER-14: everything above is paid before anything is drawn; the score card shows it at once (reveal() below, no chest to tap)
  if(card){view('<div class="center rw-fin" id="fin"><h1 id="sc"></h1></div>');return reveal()} // (the score's h1 at once: view() adds no second one)
  view(RW.pre());nrSay('Tap the treasure chest!','#chest',700); // AUDIO-12: the pre card's line, for a non-reader (12-speech.js)
  // P4-17: the chest rattles 4 times (sound and CSS), then waits quietly; nothing loops forever
  setTimeout(SFX.rattle,300);let rn=1;const rt=setInterval(()=>{if(!$('#chest')||rn>=4)return clearInterval(rt);rn++;SFX.rattle()},1200);
  let opened=false;
  $('#chest').onclick=()=>{if(opened)return;opened=true;clearInterval(rt);SFX.open();reveal()};
  function reveal(){const f=$('#fin');
    const nextI=!g.mix&&ni+1<NODES[p].length&&unlocked(p,ni+1)?ni+1:-1;
    const low=!g.mix&&!g.test&&stars==0;
    // audit v195: the line goes by the share right (6 of 6 said "Keep practicing"); a beaten boss shows the questions it took
    const shown=g.boss&&g.won&&g.asked>0?g.asked:n,sh=k=>sc*10>=k*shown;
    const line=sh(9)?(card?OLDW.top:LEARN_W1?LW1.star:'You are a superstar!'):sh(7)?'Fantastic work!':sh(5)?'Good job! Keep practicing!':'Nice try! Practice makes you stronger!';
    f.classList.add('rw-open');
    // a low score is met kindly, with the next step right under the score (it was the last message line before)
    const need=starNeed(g.n0||n,.7),half=hp>0&&(sc>=need||g.test&&sc>=9); // R-01b: say why when the hints are what kept it from passing
    const tip=g.test&&!testOk?(half?'So close! Answers with the hint showing count half. Get 9 right on your own to test out.':'So close! Get 9 right to test out. Or play the stops one by one.'):!g.mix&&!g.test&&!g.boss&&stars==0?(half?`Answers with the hint showing count half. Get ${need} right on your own to open the next stop. You can do it!`:`Get ${need} right to open the next stop. You can do it!`):'';
    f.innerHTML=RW.done({sc,n:shown,line,tip,rate:g.mix||g.test||!stars?-1:stars,next:nextI>=0&&(!g.test||testOk),card,np}); // NAV-01: Next whenever the next stop is open; OLDER-14: card, np
    RW.burst(f.querySelector('.rw-chest-o'),sc>=7?28:14);
    const live=()=>f.isConnected;let t=0;
    // P4-17: every sticker, row and card goes in at once, hidden in its place (.rw-wait), and is shown in turn: nothing on the screen moves
    const add=(id,h)=>{const c=$('#'+id);c.insertAdjacentHTML('beforeend',h);const e=c.lastElementChild;e.classList.add('rw-wait');return e};
    prizes.forEach((pz,k)=>{const e=add('prz',RW.sticker(pz.s,pz.isNew,k));setTimeout(()=>{if(!live())return;e.classList.remove('rw-wait');SFX.chime()},t);t+=600});
    for(let i=0;i<sc;i++){setTimeout(()=>{if(!live())return;RW.count(i+1);SFX.coin(i)},t);t+=150}
    setTimeout(()=>{if(!live())return;const d=$('#btns');d.style.visibility='visible';d.classList.add('on');
      $('#bonus').onclick=()=>balloons(g.mix||g.boss||g.test?(p||pick(['math','read','es'])):skArea(g.sk,g.lv),g);
      if($('#nxt'))$('#nxt').onclick=()=>{SFX.whoosh();open(p,nextI)};
      if($('#again'))$('#again').onclick=()=>{SFX.whoosh();g.mix?(g.daily?startReview():startMix()):g.test?testOut(p,g.test.wi):open(p,ni)};$('#ehome').onclick=()=>{SFX.whoosh();home()};
      if(grew)setTimeout(()=>growShow(before),300);else if(!playClip('done')&&S.voice)say((sc==1?'You got 1 star!':`You got ${sc} stars!`)+(unl?' You unlocked the next stop!':''))
      if(tip&&!grew)nrSay(tip,'#fin',0)},t); // AUDIO-12: a non-reader also hears why the next stop did not open (the tip under the score)
    t+=300;
    // what the child earned (game time with its reasons, coins), then one card per message: [where, html, sound, burst]
    const why=`<ul class="rw-pl">${PT.lines.map(([v,l])=>`<li${v<0?' class="neg"':''}>${ico(v<0?'replay':RW.ptIcon(l),18)}<span>${v<0?'−':'+'}${fmtM(Math.abs(v))} ${esc(l)}</span></li>`).join('')}</ul>`+
      (PT.mast&&nextI>=0?`<div class="rw-ph">${ico('hint',20)}<span>New stops earn way more game time!</span></div>`:PT.rep>=1?`<div class="rw-ph">${ico('hint',20)}<span>Try a different stop to earn more!</span></div>`:'');
    const msgs=[['earn',RW.row('ticket','ticket',`+${fmtM(ptSec)} of game time!${why}`),'coin'],['earn',RW.row('coin','coin',(np?OLD14.F(OLDW.coins,{n:coins}):`+${coins} coins for the pet shop!`).replace(/^\+1 coins/,'+1 coin'))/* owner decision 2026-12-10: "+1 coin" for one coin */,null]];
    const M=(art,h,s,kind,x)=>msgs.push(['msgs',RW.msg(art,h,kind),s,x]);
    if(best>=3)M('flame',`Best streak: ${best} in a row!`,null);
    if(unl&&nextI>=0)M('map',`Next stop unlocked: ${esc(NODES[p][nextI].t)}!`,'fanfare','win');
    const ck=!g.mix&&!g.boss&&!g.test&&typeof CHK!='undefined'&&CHK.ready(p,ni);if(ck)M('medal',CHK.offerHTML(),'chime','win'); // CHECK-IN: the stop is ready for one
    if(wDone)M('trophy',`You finished ${esc(PATHS[p].worlds[nd.wi].n)}! +20 coins`,'fanfare','win',1);
    if(g.boss){const nm=esc(g.boss.name);g.won?M(RW.boss(g.boss.name,'hit')||'crown',`You beat ${nm}!`,'fanfare','win boss'):M(RW.boss(g.boss.name)||'heart',`${nm} got away! Try again, you can beat it!`,null,'boss')}
    if(prize)M('gift',`New costume for ${esc(petN())}: ${RW.badge(prize)}`,'chime','win');
    if(g.test&&testOk)M('bolt',`You tested out of ${esc(PATHS[p].worlds[g.test.wi].n)}!`,'fanfare','win');
    mi.won.forEach(w=>M('target',`Mission done: ${esc(MIS.title(w.x))}!`,'fanfare','win'));
    if(mission)M('calendar','All 3 missions done! +5 bonus stars!','fanfare','win');
    if(stk.msg)M('flame',esc(RW.clean(stk.msg)),'fanfare','win');
    if(g.mix)M('target','Great practice on the tricky ones!',null);
    msgs.forEach(([to,h,s,x])=>{const e=add(to,h);setTimeout(()=>{if(!live())return;e.classList.remove('rw-wait');if(s)SFX[s]();if(x)RW.burst(e,28)},t);t+=650});
    if(ck)CHK.offerBind(p,ni);
    }
}
function growShow(before){const o=document.createElement('div');o.className='ovl rw-ovl';const hatch=stage(before)==0;
  o.innerHTML=`<div class="rw-card rw-growc">${RW.rays()}<div class="grow">${petArt(before)}</div><h1>${hatch?'Your egg is hatching!':`Whoa! ${esc(petN())} is growing!`}</h1></div>`;document.body.appendChild(o);
  hatch?SFX.hatch():SFX.rattle();setTimeout(()=>{if(!o.isConnected)return;SFX.chime();
    o.innerHTML=`<div class="rw-card rw-growc rw-again">${RW.rays()}<div class="grown ${petAura()}">${petHTML()}</div><h1>${stage()>=4?`${esc(petN())} is a SUPER pet!`:hatch?`Meet ${esc(petN())}!`:`${esc(petN())} grew up!`}</h1>`+
      `<div class="rw-acts">${UI.btn('Yay!',{kind:'primary',size:'lg',wide:true,icon:'star',id:'yay'})}</div></div>`;
    RW.burst(o.querySelector('.rw-card'),30);
    if(S.voice)say(hatch?`Your egg hatched! Meet ${petN()}!`:`Wow! ${petN()} grew!`);
    const y=o.querySelector('#yay');if(y)y.onclick=()=>{o.remove()}},1800)}
/* Error guard hook (called from logErr in 00-core.js): if a round is on screen, show a friendly way home instead of a frozen screen. */
function roundOops(){
  if(!G||G.dead||!$('#prompt')||$('#oops'))return;
  G.dead=true;
  const o=document.createElement('div');o.className='ovl';
  o.innerHTML='<h1>Oops!</h1><button class="btn big" id="oops">Oops, let\'s go home</button>';
  document.body.appendChild(o);
  $('#oops').onclick=()=>{o.remove();home(true)};
}
