/* ---------- comprehension framework (P2-25) ----------
   Two skills share the passage engine of 37-bank.js: comp (stories) and info (nonfiction). One grade is one set of 10 passages
   (5 fiction, 5 nonfiction) written in src/data/d-comp.js; CURRICULUM.md section 4 "E-comp" has the table.

   HOW A GRADE IS ADDED (P2-26 to P2-29): in d-comp.js, above the passages of the grade, set the grade's rules and add the passages:
       COMPSPEC[3]={words:[90,130],sent:12,maxSent:18,fk:5,need:['main','detail','cause','vocab','feel']};
       compAdd([{id:'g3f01', g:3, type:'f', title:'...', text:['Sentence one.', ...],
                 qs:[{t:'main', q:'...', a:'...', d:['...','...','...'], ev:[2,5]}, ...]}, ...]);
   then, outside the data file: SK.comp.max and SK.info.max in 38-skills.js, the two stops in the grade's world in 42-paths.js
   (CURRICULUM section 2.2), and the grade's check in tools/test.js calls compProblems(grade) (the P2-25 check loops over every
   grade that has passages, so a new grade is covered as soon as its COMPSPEC row exists). Nothing else changes: compAdd turns the
   passages into PASS.comp / PASS.info items, and the round, hints, review and boss fights already work for them.

   Skill levels: comp 3..7 = grades 2..6 (comp 1 and 2 are the old picture stories of 32-gen-read.js, unchanged); info 1..5 =
   grades 2..6. compLv(type, grade) does the mapping. Never reorder or insert passages in the middle of d-comp.js: saved review
   items remember a passage by its position in PASS (q.bk.bp), so new passages are always appended. Data may be read here only at
   run time.

   Passage data (CURRICULUM section 4): text is a list of sentences; each question has
     t    type: main detail sequence vocab infer (grade 2); cause feel feature summary theme structure compare pov evidence purpose
          figure claim (later grades), see COMPTYPES
     ev   0-based indexes of the sentences that answer it (tested: they exist, and the answer's words are in the passage)
   compAdd also makes the hint: for detail, sequence, vocab and infer it quotes the evidence sentences that fit in 140 characters
   ("Look back at the story"); keep the first evidence sentence short enough to fit.
   A round is COMPN passages in a row (compRound); the passage panel stays open above each question (bankCtx). */
const COMP=[];            // the passages exactly as authored (type 'f' or 'n')
const COMPSPEC={};        // grade -> {words:[min,max], sent: most words per sentence on average, maxSent, fk: most Flesch-Kincaid grade, need:[types]}
const COMPN=2;            // passages in one round
const COMPSK={f:'comp',n:'info'};
const compLv=(type,g)=>type=='f'?g+1:g-1;
const COMPTYPES={
  main:'main idea',detail:'detail',sequence:'sequence',vocab:'vocabulary in context',infer:'inference',cause:'cause and effect',
  feel:'character feeling',feature:'text feature',summary:'summary',theme:'theme',structure:'text structure',compare:'compare',
  pov:'point of view',evidence:'best evidence',purpose:'author purpose',figure:'figurative meaning',claim:'claim'
};
const COMPHINT={
  main:'Think about the whole story. What is it mostly about?',
  detail:'Find the part of the story that tells you.',
  sequence:'Think about the order. What came first, next, and last?',
  vocab:'Read the sentence around the word. Which meaning fits?',
  infer:'The story does not say it. Use the clues to figure it out.'
};

/* Turns authored passages into PASS items (and keeps them in COMP for the tests). Appends only. */
function compAdd(list){
  for(const p of list){
    COMP.push(p);
    const sk=COMPSK[p.type],pool=PASS[sk]||(PASS[sk]=[]);
    pool.push({
      lv:compLv(p.type,p.g),id:p.id,g:p.g,title:p.title,text:p.text.join(' '),sents:p.text,
      qs:p.qs.map((it,j)=>{
        const long=[it.a,...it.d].some(x=>x.length>16);
        let hint=COMPHINT[it.t]||'Read the story again. Which one fits best?';
        if(['detail','sequence','vocab','infer'].includes(it.t)){
          // quote as many of the evidence sentences as fit in a hint (at least the first)
          for(let k=it.ev.length;k>0;k--){
            const h='Look back at the story: "'+it.ev.slice(0,k).map(i=>p.text[i]).join(' ')+'"';
            if(h.length<=140){hint=h;break}
          }
        }
        return{q:it.q,a:it.a,d:it.d,form:long?'wide':'choice',topic:it.t,hint,t:it.t,ev:it.ev,label:p.title+' #'+(j+1)+' '+it.t};
      })
    });
  }
}

/* The dispatcher of the Story Time skill: levels 1-2 are the old picture stories, 3 and up are passages. */
const genCompLv=lv=>lv>2?genPassage('comp',lv):genComp(lv);
const compRoundLv=lv=>lv>2?compRound('comp',lv):null; // null = an ordinary round of generated questions

/* A round of COMPN passages (fewer when the level has fewer), all questions of each in order. Questions are stamped with sk, lv
   and seed like genQ does. A passage is picked like genPassage picks it: never-shown first when a round is live. */
function compRound(sk,lv){
  const ps=PASS[sk]||[],s0=bankSeed();
  let cands=ps.map((p,i)=>i).filter(i=>ps[i].lv==lv);
  if(!cands.length)throw new Error('passages '+sk+' has none at level '+lv);
  const out=[];
  for(let k=0;k<COMPN&&cands.length;k++){
    const bp=bankChoose('P:'+sk,compFresh(ps,cands),bankSub(s0,k));compSaw(ps[bp]); // LEARN-FIX-1: rotation (03b-learnw.js)
    cands=cands.filter(i=>i!=bp);
    const pf=compProof(ps[bp],bankSub(s0,77+k));
    ps[bp].qs.forEach((_,qi)=>{
      const q=genPassage(sk,lv,{bp,qi,s:s0});
      if(pf&&qi==pf.j)pf.f(q);
      q.sk=sk;q.lv=lv;q.seed=s0;
      out.push(q);
    });
  }
  return out;
}

/* START-DIET: the validator (compProblems: tools/test.js, reused by P2-26 to P2-29 and tools/learnw2-check.js) is 37d-compchk.js, part comp */

/* Tests iterate skill levels 1..max; a passage level with no passages yet (until its grade chunk ships) cannot give a question.
   skLvEmpty says so, skLvPick moves a level down to the nearest one that has questions. Both are false/identity for every other skill. */
const skLvEmpty=(sk,lv)=>(sk=='info'||(sk=='comp'&&lv>2))&&!(PASS[sk]||[]).some(p=>p.lv==lv);
const skLvPick=(sk,lv)=>{while(lv>1&&skLvEmpty(sk,lv))lv--;return lv};
