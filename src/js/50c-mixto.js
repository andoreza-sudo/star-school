/* ---------- R4-B (owner decision 2026-12-16, round-3 fixes 7 and 4b): Mixed Practice, Daily Review and a world's test-out ----------
   Part comp (tools/build.py), which every way into a round loads first (compWait, 50-round.js: startMix, startReview, testOut), so
   none of this is on the start-up path (start-up had about 200 bytes left). Moved here from 50-round.js, then changed:
   - Mixed Practice and Daily Review use only stops the child has opened (mixOpen): played a round of it (S.maps keeps its key, 0
     after a round not passed, passed it) or tried its lesson (S.know). The first stop of a subject that is only open (Spanish or
     Discover never played: 1st and 3rd grade got Discover at 0/39, 6th grade the locked Food stop) is not one. R5-C1 (owner
     decision 2026-12-18, round-4 fix 2): nor is a stop of a world skipped by Find my level or a test-out (the test-out's stars put
     every stop's key in S.maps): there a stop counts only once played SPC.OWN first tries (59-review.js, as the check-ins count it)
     or its lesson tried. Placed or tested ahead, a 2nd grader got 10 of 10 1st-grade review and a 6th grader 4 of 19 6th-grade items.
     R6-B6 (owner decision 2026-12-19, decision B option 1): nothing else. The fill-in that gave a path (math, reading) with fewer
     than 2 stops opened the first stops of its start world is gone: a 4th grader placed at Multiply Mountain and Story Summit got
     Arrays, Easy Times Facts (5 × 0, 7 × 1) and spelling words before opening anything. A child with nothing opened gets the first
     math stop only (the map's own stop, mixGroups' last line).
   - A review item of a stop the child never opened (Mixed Practice served such stops before this fix, and a miss there made one)
     is dropped (revJunk), so Daily Review never asks it and Home stops counting it. R5-C1 (R7-B fix 1: and math or reading of a land ahead, revMine): only Spanish and Discover items: every
     math and reading item is a miss of the child's own in a round they played (a first Mixed Practice's start stops, a test-out, a
     skipped world's round), and so is a Spanish or Discover miss in a skipped world (its test-out). Before, a new child's misses
     were dropped once Find my level moved the start world, and "1 to review" opened a Mixed Practice instead (2nd grade).
   - A world's test-out asks every stop it skips: k = the world's stops, 10 at least (worldPool gives each stop once before any
     comes again), and passes at k - 1 right (finish, 50-round.js). Decimal Desert (14 stops) asked 10 and skipped all 14. */

// Tricky Mix / Mixed Practice: up to 7 due review items, then reached stops (no boss). R-01b: 50% recent (the last MIX_RECENT on each
// path), 30% weak (3+ tries under 80%, or 1 star), 20% older; an empty group gives its share to recent.
const MIX_W={recent:.5,weak:.3,old:.2},MIX_RECENT=10,MIX_SIDE=3,MIX_CORE=['math','read'];
// play-test 1 (a 5th grader got 1 + 1): stops of the child's grade and the one below, or from the world they started in (mixAt; review items too)
const mixAt=(p,n)=>{const w=PATHS[p].worlds;return PATHS[p].byLevel||w[n.wi].g>=Math.min(gradeOf()-1,w[startWorld(p)].g)};
// R4-B: a stop the child has opened (see the head; R5-C1: in a skipped world, only one played SPC.OWN first tries or its lesson tried)
// (mixOpen is in 55-missions.js since R6-B6: Home's Mixed Practice line names what it gives, MIS.mixL)
// R5-C1: a review item of this stop is the child's own: opened, or in a skipped world (a passed test-out's misses), or (math, reading)
// a stop open on the map or in a world the child has reached (R5-C1: an old save's misses in its own land stay). R7-B fix 1 (owner
// decision 2026-12-21, round-6 fix 1): not a stop of a land ahead (a failed test-out's, in an old save: it filled Mixed Practice,
// Daily Review and the review slots); a new failed test-out leaves none (toUndo)
const revMine=(p,n,i)=>mixOpen(p,n)||worldSkipped(p,n.wi)||MIX_CORE.includes(p)&&(unlocked(p,i)||n.wi<=curWorld(p));
// an item the child's own (and, b, in the band); an item of no stop at all, a demo skill, is kept as before
const revOwn=(it,b)=>{let f=0;for(const p in NODES)for(const[i,n]of NODES[p].entries())if(n.sk==it.sk&&n.lv==it.lv){if((!b||mixAt(p,n))&&revMine(p,n,i))return 1;f=1}return!f};
const revAt=it=>revOwn(it,1);
// R7-B fix 1: an item of a math or reading stop of a land ahead only (a failed test-out's, in an old save): dueItems (59-review.js)
// leaves it out, so Home's count, the review slots, Daily Review and the Game Room's facts never ask it (revJunk drops it)
const revLk=it=>{let f=0;for(const p of MIX_CORE)for(const[i,n]of NODES[p].entries())if(n.sk==it.sk&&n.lv==it.lv){if(revMine(p,n,i))return 0;f=1}return f};
// Spanish or Discover (the subjects Mixed Practice gives at most MIX_SIDE of)
const mixSide=x=>{const s=mastStop(x.sk,x.lv);return!!s&&!MIX_CORE.includes(s.p)};
// R4-B: drops the review items of stops the child never opened (revMine) as a review starts; returns how many. R7-B fix 1: dueItems
// (59-review.js) asks revLk before that
function revJunk(){const a=REV.get(),n0=a.length;
  for(let i=a.length-1;i>=0;i--)if(!revOwn(a[i]))a.splice(i,1);
  if(a.length<n0)save();return n0-a.length}
// R7-B fix 1: a failed test-out leaves no review item behind: the items as they were before it (toAsk keeps them: g.rv0); a passed one
// keeps its misses (R5-C1)
function toUndo(g){if(!g.rv0)return;const o=new Map(g.rv0.map(x=>[revKey(x),x])),a=REV.get();
  for(let i=a.length-1;i>=0;i--){const x=o.get(revKey(a[i]));if(!x)a.splice(i,1);else if(a[i].n!==x.n)a[i]=x}}
// ps: only these paths (MIX_CORE: math and reading); the stops are opened ones (mixOpen) up to the map's own stop
function mixGroups(ps){const out={recent:[],weak:[],old:[]};
  for(const p in NODES){if(ps&&!ps.includes(p))continue;const c=curNode(p),st=[];
    NODES[p].forEach((n,i)=>{if(n.sk!='boss'&&SK[n.sk]&&i<=c&&unlocked(p,i)&&mixAt(p,n)&&mixOpen(p,n))st.push([n,i])});
    st.forEach(([n,i],j)=>{if(j>=st.length-MIX_RECENT)return out.recent.push(n);const r=mastRec(nid(n));out[r&&r.n>=3&&r.p<.8||getSt(p,i)==1?'weak':'old'].push(n)})}
  if(!ps&&!out.recent.length&&!out.weak.length&&!out.old.length)out.recent.push(NODES.math[curNode('math')]); // R6-B6: not for math and reading alone (mixQs' cap of Spanish and Discover)
  return out}
function mixPick(gr){const x=rnd(),k=x<MIX_W.recent?'recent':x<MIX_W.recent+MIX_W.weak?'weak':'old';return pick(gr[k].length?gr[k]:gr.recent.length?gr.recent:gr.weak.length?gr.weak:gr.old)}
function mixQs(){revJunk();const gr=mixGroups(),cg=mixGroups(MIX_CORE),core=[...cg.recent,...cg.weak,...cg.old].length?cg:null,qs=[];let sd=0;
  // R4-B: a Spanish or Discover question past MIX_SIDE is left out while math or reading has a stop to give
  const put=q=>{if(!q)return 0;const s=mixSide(q);if(s&&core&&sd>=MIX_SIDE)return 0;sd+=s;qs.push(q);return 1};
  let r=0;for(const it of allMiss().filter(revAt)){if(r>=7)break;r+=put(revQ(it))} // P5-02: rebuilt from review items
  for(const q of spcMix()){sd+=mixSide(q);qs.push(q)} // SPACED-9: then up to 2 stops' check-ins that are due, within the day's cap (59-review.js)
  for(let t=0;qs.length<10;t++){const n=mixPick(core&&sd>=MIX_SIDE?core:gr),q=qNew(n.sk,n.lv,qs);if(!put(q)&&t>60)qs.push(q)}
  return qs}
// Daily Review (startReview, 59-review.js): the due items, most urgent first, once the items of stops never opened are dropped. Not
// filtered by grade band as Mixed Practice is: every item left is a miss of the child's own (revMine), and an item the
// review skipped would stay due for ever (Home's "1 due", the review mission never done)
function reviewQs(){revJunk();return dueItems(REVIEW_N).map(revQ).filter(Boolean)}

// a world's test-out: k questions, one per stop at least (see the head)
const toN=(p,wi)=>Math.max(10,NODES[p].filter(n=>n.wi==wi&&n.sk!='boss').length);
function toAsk(p,wi){const w=PATHS[p].worlds[wi],k=toN(p,wi),o=document.createElement('div');o.className='ovl rw-ovl';
  o.innerHTML=`<div class="rw-card" role="dialog" aria-modal="true"><div class="rw-disc">${ico('bolt',52)}</div><h2>Test out of ${esc(w.n)}?</h2>
   <p>${k} questions from this whole world. Get <b>${k-1} right</b> and you skip all of its stops!</p><div class="rw-acts">${UI.btn("Let's do it!",{kind:'primary',size:'lg',wide:true,icon:'bolt',id:'tgo'})}${UI.btn('Not now',{kind:'ghost',wide:true,id:'tno'})}</div></div>`;
  document.body.appendChild(o);o.querySelector('#tno').onclick=()=>o.remove();
  o.querySelector('#tgo').onclick=()=>{o.remove();SFX.whoosh();const bi=NODES[p].findIndex(n=>n.sk=='boss'&&n.wi==wi);G=newG({path:p,node:bi,sk:'test',test:{wi,k},n:k,pool:worldPool(p,wi,k),rv0:REV.get().map(x=>({...x}))});next()}}

/* R6-B1, B2, B7 (owner decision 2026-12-19, round-5 fixes 2 and 4, decision D): the end card of a round (finish, 50-round.js), here off
   the start-up path (every round waits for this part). */
// a test-out that can no longer pass: right first tries (a helped one counts half) and every new question left are under k - 1
const toLost=g=>g.score-hlp(g)+g.n-g.done<(g.test.k||10)-1;
// (rwSay, the end card's line queue, is in 50-round.js, at start-up)
// a failed test-out's tip: "So close!" only within 2 of the pass; under half right the new line (R6-B7, wording for the owner), else
// the same words without "So close!"; R8-B decision A: a test-out stopped early (e), the approved line
function toTip(sc,tk,n,half,e){return e?"Let's learn this land stop by stop.":half?`So close! Answers with the hint showing count half. Get ${tk} right on your own to test out.`
  :sc>=tk-2?`So close! Get ${tk} right to test out. Or play the stops one by one.`:sc*2<n?"Let's learn this land stop by stop.":`Get ${tk} right to test out. Or play the stops one by one.`}

/* R6-B3 (owner decision 2026-12-19, round-5 fix 6): "Remember this one?" brought a fact just fixed back as the very next question, and 3
   facts took 8 of 10 questions (1st grade). next() (50-round.js) books every question shown (g.ql: label -> [times, at]; g.qi: the
   questions so far), and a review slot (revSlot, 59-review.js) skips an item asked in this round fewer than REV_GAP questions ago, or
   twice already: the round's own question and a miss coming back (MIX-8) count. A fact comes back 3 questions later at the soonest
   (as a miss coming back does: BACK), and at most twice a round. */
const REV_GAP=3;
const qSeen=g=>{const l=g.ql||(g.ql={}),k=revLabel(g.q.label),x=l[k]||(l[k]=[0,0]);x[0]++;x[1]=g.qi=(g.qi|0)+1};
const revGap=(g,it)=>{const x=g.ql&&g.ql[it.label];return!x||x[0]<2&&(g.qi|0)+1-x[1]>=REV_GAP};
