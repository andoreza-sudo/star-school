/* ---------- content banks (P1-09) ---------- */
/* Fact content (grammar, vocabulary, passages, science) is DATA in src/data/d-*.js and is turned into questions here.
   Data files load after all code, so a data file may do `BANK.gram=[...]` at load time, but code in this file may read
   BANK and PASS only inside functions (at run time).

   BANK[id] = [item, ...]   item (CURRICULUM.md section 8):
     lv     skill level (whole number, 1 and up)                      required
     q      question text; '___' marks a blank (shown as a slot)      required (not for match)
     a      right answer (a list for form 'multi')
     d      2 or 3 wrong answers (forms choice, wide, multi)
     form   'choice' (default) | 'wide' | 'tap' | 'spell' | 'order' | 'match' | 'multi'
     sent   tap: the sentence; the child taps the word that is the answer
     order  order: the items in the right order      pairs  match: [[left, right], ...]
     label  short unique name for the report and review (default: q + answer; passages use title + number)
     topic  strand tag for the report card   hint  teaching hint   pic  icon name from ICONS   say  text to read instead of q
     em     [art name, emoji]: a picture of a thing above the prompt, through picFor (P2-22)
     grid   {max, points: [[x, y, 'A'?]]}: a coordinate grid (VIZ.coordGrid) above the prompt; points only mark what the prompt
            names, never the answer (R-01d)
     aloud  true (R-01d, Pre-K and K): the spoken prompt ends with the choices in the order shown ("... calf, foal, lamb or
            piglet?") and the text hint is read aloud too (hint.w)
     cp     {choice: [art name, emoji]} for every choice (R-01d): picture answers through picFor, the word small under each picture
   choice and wide make a `choice` question (wide = one button per row), tap a `choice` over the words of the sentence,
   spell a `build` question. order, match and multi need their own question kind (P1-03/P1-04): such a kind registers its
   builder as BANKF.form=(item, id)=>question; until it does, those items are never drawn.

   PASS[id] = [{lv, title, text, qs:[item, ...]}]: one passage and its questions (items as above, forms choice or wide).
   Every question of a passage carries q.ctx = {title, text}; renderQ shows it in a collapsible, scrollable panel
   (bankCtx) above the prompt; the words of the text are tap-to-hear.

   A skill uses a bank by calling genBank in its gen. A passage skill also gives a round hook: start() in 50-round.js calls
   SK[sk].round(lv) and plays the returned list of questions as the whole round (round length = list length).
     SK.gram={t:'Grammar',e:'...',area:'read',max:5,bank:'gram',gen:lv=>genBank('gram',lv)}
     SK.story={t:'Story',e:'...',area:'read',max:2,bank:'story',gen:lv=>genPassage('story',lv),round:lv=>passageRound('story','story',lv)}

   Choosing an item: in live play (a round has started: BANKLIVE) the least recently shown item of the level comes first, and
   never-shown ones before shown ones. Without a round (tests, review, race) the choice depends on the seed only, so
   genQ(sk, lv, seed) is reproducible. Every question carries q.bk, a small spec; bankRebuild(q.bk) makes the same question again. */
const BANK={};
const PASS={};
const BANKF={}; // builders for forms that need another question kind: BANKF.order=(item, id)=>question
const BANKFORMS=['choice','wide','tap','spell','order','match','multi','sort','mark'];
let BANKLIVE=false; // set by bankRound() when a round starts
let BANKTICK=0;
const BANKMEM={}; // 'id' or 'P:id' -> {index: tick when last shown}; this session only, never saved

function bankRound(){BANKLIVE=true}
function bankReset(){
  BANKLIVE=false;
  BANKTICK=0;
  for(const k in BANKMEM)delete BANKMEM[k];
}

const bankSeed=()=>Math.floor(rnd()*4294967296)>>>0;
const bankSub=(s,i)=>(s^Math.imul(i+1,0x9E3779B1))>>>0;
// run fn with a private seeded random stream; the caller's stream is restored even when fn throws
function bankWith(seed,fn){
  const prev=RNG;
  RNG=mulberry32(seed>>>0);
  try{return fn()}
  finally{RNG=prev}
}
// which candidate index comes next. Live: least recently shown, never-shown first. Otherwise: by the seed only.
function bankChoose(key,cands,s){
  const P=mulberry32(s);
  if(!BANKLIVE)return cands[Math.floor(P()*cands.length)];
  const mem=BANKMEM[key]||(BANKMEM[key]={});
  const lo=Math.min(...cands.map(i=>mem[i]||0));
  const tie=cands.filter(i=>(mem[i]||0)==lo);
  const i=tie[Math.floor(P()*tie.length)];
  mem[i]=++BANKTICK;
  return i;
}
// KINDS2: the forms in BANKNEW (49b-kinds2.js) need their builder, and are never drawn with K2.off (the bank as before KINDS2)
const bankCan=it=>typeof BANKNEW=='undefined'||!BANKNEW.includes(it.form)?true:!K2.off&&!!BANKF[it.form];
const bankTxt=t=>esc(t).replace(/\*([^*]+)\*/g,'<b>$1</b>').replace(/___/g,SLOT); // a word between * stars * prints in bold (P2-23)
const bankSay=t=>String(t).replace(/\*/g,'').replace(/___/g,'blank');
const bankWords=t=>String(t).split(/[^A-Za-z']+/).filter(Boolean);
// R-01d: the prompt read aloud with its choices, in the order shown. "A baby cow is called a ___." -> "A baby cow is called a...
// calf, foal, lamb or piglet?"; a blank inside the sentence stays "blank" and the choices follow ("Is it ..."). Choices that hold a
// comma or "and" are read one by one ("food, water and air? Or sunlight and soil?") so the list is not one long blur.
function bankSayAll(t,vs){
  const ch=vs.map(String),many=ch.some(x=>/,| and /.test(x));
  const list=many?ch.join('? Or ')+'?':ch.slice(0,-1).join(', ')+' or '+ch[ch.length-1]+'?';
  const s=String(t).replace(/\*/g,'');
  if(/___[.?]?$/.test(s))return bankSay(s.replace(/\s*___[.?]?$/,''))+'... '+list;
  return bankSay(s)+(s.includes('___')?' Is it ':' ')+list;
}
// R-01d: a picture answer: the picture with its word under it (the word is for grown-ups and readers; it is also spoken)
const bankPicCh=(x,p)=>`<span class="pcap">${picFor(p[0],p[1])}<small>${esc(x)}</small></span>`;

// One question from one item. Call it inside bankWith so shuffle() uses the item's own random stream.
function bankBuild(id,it,pass){
  let why=null; // KINDS2-D: [text, why] distractors (spec 5) build q.why; the item is used with plain texts
  if(Array.isArray(it.d)&&it.d.some(Array.isArray)){why={};it=Object.assign({},it,{d:it.d.map(x=>Array.isArray(x)?(why[x[0]]=x[1],x[0]):x)})}
  const form=it.form||'choice';
  let pic0;const pic=it.em?`<div class="bpic bem">${picFor(it.em[0],it.em[1])}</div>`:it.pic&&ICONS[it.pic]?`<div class="bpic">${ico(it.pic,64)}</div>`
    :it.grid?`<div class="bpic bgrid">${VIZ.coordGrid(it.grid)}</div>`:typeof DPIC=='function'&&!pass&&(pic0=DPIC(id,it,form))?`<div class="bpic">${pic0}</div>`:''; // R-01d: the grid the question talks about
  // part teaches, none until it loads: DPIC (d-art-h.js, RELB-MAPS) a Discover map or diagram, DWHY (d-why.js, part discwhy) q.after
  let q;
  if(form=='spell'){
    const w=it.a,abc='abcdefghijklmnoprstuw';
    const extra=shuffle([...abc].filter(c=>!w.includes(c))).slice(0,2);
    q={kind:'build',word:w,tiles:shuffle([...w,...extra]),ans:w,hint:{k:'next'},
      html:`${pic}<div class="bq">${esc(it.q)}</div><div class="lslots">${[...w].map((_,i)=>`<span class="ls" id="ls${i}"></span>`).join('')}</div>`};
  }
  else if(form=='tap'&&(typeof K2=='undefined'||K2.off||!BANKF.tap)){ // KINDS2: BANKF.tap makes a mark question (49b-kinds2.js)
    const seen=new Set();
    const ws=bankWords(it.sent).filter(x=>!seen.has(x)&&seen.add(x));
    q={kind:'choice',cls:'bwords',ans:it.a,choices:ws.map(x=>({v:x,l:x})),
      html:`${pic}<div class="bq">${esc(it.q)}</div><div class="bsent">${esc(it.sent)}</div>`};
  }
  else if(form!='choice'&&form!='wide')q=BANKF[form](it,id,pic);
  // a word over 7 letters does not fit a half-width button at 380 px ("basketball"): one choice per row
  // R-01d: picture answers (cp): a 2 x 2 grid of pictures (3 in a row when there are 3), each with its word under it
  else if(it.cp&&form=='choice'&&!pass){const xs=shuffle([it.a,...it.d]);
    q={kind:'choice',cls:'pics bpics'+(xs.length==3?' n3':''),ans:it.a,choices:xs.map(x=>({v:x,l:bankPicCh(x,it.cp[x]),h:true})),
      html:`${pic}<div class="bq">${bankTxt(it.q)}</div>`}}
  else q={kind:'choice',cls:(form=='wide'||!pass&&[it.a,...it.d].some(x=>String(x).length>7)?'wide':'')+(pass?' bpass':''),ans:it.a,choices:shuffle([it.a,...it.d]).map(x=>({v:x,l:x})),
    html:`${pic}<div class="bq">${bankTxt(it.q)}</div>`};
  if(!q.hint)q.hint={k:'text',s:it.hint||'Read it again slowly. Which one fits best?'};
  else if(it.hint&&q.hint.k=='text')q.hint.s=it.hint;
  if(it.aloud&&q.hint.k=='text')q.hint.w=q.hint.s; // R-01d: Pre-K and K hear the hint (39-hints.js)
  q.say=it.say||(it.aloud&&(form=='choice'||form=='wide')?bankSayAll(it.q,q.choices.map(c=>c.v)):bankSay(it.q))
    +(it.aloud&&q.kind=='mark'&&!it.say?' '+it.sent:''); // AUD-DISC: a read-aloud mark item reads its sentence after the prompt
  if(it.label)q.label=it.label; // label: optional, for long prompts (passages)
  else{const av=it.a!=null?it.a:it.bins?Object.values(it.bins).flat():it.order||(it.pairs||[]).map(x=>x[0]); // KINDS2: sort, order, match
    const a=(Array.isArray(av)?av.join(','):av).slice(0,24);q.label=it.q.replace(/\*/g,'').slice(0,56-a.length)+' = '+a} // under 60 letters in all (P2-23)
  if(it.topic)q.topic=it.topic;
  if(pass)q.ctx={title:pass.title,text:pass.text};
  if(why&&q.kind=='choice'&&typeof K2!='undefined'&&!K2.off)k2WhySet(q,why);
  if(typeof DWHY=='function')DWHY(id,it,q);
  it.w2&&it.w2(q); // LEARN-2
  return q;
}

// RELA-YOUNG: no g1 item for a Pre-K or K child (a chosen grade) while others are left; Pre-K Discover: one wrong answer fewer.
// PREK-HOME: their Discover asks choices only (no word taps, sorts, matches, orders), with pictures when 6 or more have them
const bankYoung=(items,c,id)=>{if(!S||!(S.grade===-1||S.grade===0))return c;let y=c.filter(i=>!items[i].g1);y=y.length?y:c;
  if(!SK[id]||SK[id].area!='disc')return y;const f=y.filter(i=>/^(choice|wide)$/.test(items[i].form||'choice')),p=f.filter(i=>items[i].cp);return p.length>5?p:f.length?f:y};
const bankPre=(id,it)=>S&&S.grade===-1&&Array.isArray(it.d)&&it.d.length>2&&!!SK[id]&&SK[id].area=='disc'?Object.assign({},it,{d:it.d.slice(0,-1)}):it;
/* genBank(id, lv): one question from BANK[id] at level lv. o.bi forces the item and o.s the seed (both used by bankRebuild). */
function genBank(id,lv,o={}){
  const items=BANK[id]||[];
  const s0=o.s!=null?o.s:bankSeed();
  // KINDS2: items of the new forms (BANKNEW) are drawn by their share, with one more seeded draw after the usual choice
  const nw=i=>typeof BANKNEW!='undefined'&&BANKNEW.includes(items[i].form);
  const all=bankYoung(items,items.map((it,i)=>i).filter(i=>items[i].lv==lv&&!items[i].off&&bankCan(items[i])),id),old=all.filter(i=>!nw(i)),cands=old.length?old:all;
  if(!cands.length)throw new Error('bank '+id+' has no usable item at level '+lv);
  let bi=o.bi!=null?o.bi:bankChoose(id,cands,s0);
  if(o.bi==null&&old.length&&old.length<all.length){
    const d=mulberry32(bankSub(s0,0x4b32))();let acc=0;
    for(const f of BANKNEW){const fs=all.filter(i=>items[i].form==f);if(!fs.length)continue;acc+=bankShare(id,lv,f);
      if(d<acc){bi=bankChoose(id+':'+f,fs,bankSub(s0,0x4b33));break}}
  }
  const q=bankWith(bankSub(s0,bi),()=>bankBuild(id,bankPre(id,items[bi])));
  q.bk={id,lv,bi,s:s0};
  return q;
}

/* genPassage(id, lv): one question (with its passage as q.ctx) from a passage of level lv. Used as the skill's gen, so
   boss fights, mixed rounds and review can ask a passage question on its own. o.bp, o.qi, o.s force passage, question, seed. */
function genPassage(id,lv,o={}){
  const ps=PASS[id]||[];
  const s0=o.s!=null?o.s:bankSeed();
  const cands=ps.map((p,i)=>i).filter(i=>ps[i].lv==lv);
  if(!cands.length)throw new Error('passages '+id+' has none at level '+lv);
  const bp=o.bp!=null?o.bp:bankChoose('P:'+id,cands,s0);
  const qs=ps[bp].qs;
  const qi=o.qi!=null?o.qi:Math.floor(mulberry32(bankSub(s0,99))()*qs.length);
  const q=bankWith(bankSub(s0,bp*16+qi),()=>bankBuild(id,qs[qi],ps[bp]));
  q.bk={id,lv,bp,qi,s:s0};
  return q;
}

/* passageRound(sk, id, lv): a whole round for the SK[sk].round hook: one passage, all its questions in order. Questions are
   stamped with sk, lv and seed like genQ does (check() reads q.sk). */
function passageRound(sk,id,lv){
  const ps=PASS[id]||[];
  const s0=bankSeed();
  const cands=ps.map((p,i)=>i).filter(i=>ps[i].lv==lv);
  if(!cands.length)throw new Error('passages '+id+' has none at level '+lv);
  const bp=bankChoose('P:'+id,cands,s0);
  return ps[bp].qs.map((_,qi)=>{
    const q=genPassage(id,lv,{bp,qi,s:s0});
    q.sk=sk;q.lv=lv;q.seed=s0;
    return q;
  });
}

// the same question again from a saved q.bk
function bankRebuild(bk){
  return bk.qi!=null?genPassage(bk.id,bk.lv,{bp:bk.bp,qi:bk.qi,s:bk.s}):genBank(bk.id,bk.lv,{bi:bk.bi,s:bk.s});
}

/* The passage panel (q.ctx): a <details> that is open by default; the body scrolls when the text is long.
   renderQ puts bankCtx(q.ctx) above the prompt. The words use the existing .w spans, so renderQ's tap-to-hear works.
   The "Hear it" button uses data-say, which renderQ also binds. ontoggle re-fits the question after open/close. */
function bankCtx(c){
  // c.html (P2-35 Spanish dialogues): the panel body is made by the generator (a speak button per line) instead of the English text
  if(c.html)return `<details class="bctx dlg" open ontoggle="fit()"><summary class="bctx-h"><span class="bctx-t">${esc(c.title||'Read')}</span>`
    +`<span class="bctx-s"><span class="bctx-hide">Hide</span><span class="bctx-show">Show</span></span></summary><div class="bctx-b">${c.html}</div></details>`;
  return `<details class="bctx${c.text.length>700?' long':''}" open ontoggle="fit()"><summary class="bctx-h"><span class="bctx-t">${esc(c.title||'Read')}</span>`
    +'<span class="bctx-s"><span class="bctx-hide">Hide</span><span class="bctx-show">Show</span></span></summary>'
    +`<div class="bctx-b"><button class="btn sm bctx-say" data-say="${esc(c.text)}">${ico('speak',22)} Hear the story</button>`
    +`<p class="bctx-p">${words(c.text)}</p></div></details>`;
}

/* ---------- validator (run by tools/test.js; reused by content chunks) ---------- */
const BANKLIM={q:140,choice:60,hint:140,text:2000,title:40};
function bankBadWords(t){return bankWords(t).map(w=>w.toLowerCase()).filter(w=>BAD.test(w))}
// problems with one item; where is a label for the message
function bankItemProblems(it,where){
  const p=[],form=it.form||'choice',w=where+': ';
  const str=(v,max,name)=>{
    if(typeof v!=='string'||!v.trim()){p.push(w+name+' is not a text');return false}
    if(v.length>max)p.push(w+name+' is longer than '+max);
    for(const b of bankBadWords(v))p.push(w+name+' has a bad word: '+b);
    return true;
  };
  // KINDS2-D: a distractor may be [text, why] (spec 5): the why is a short sentence (90 letters at most) shown after that wrong answer
  if(Array.isArray(it.d)&&it.d.some(Array.isArray)){
    for(const x of it.d)if(Array.isArray(x)&&(x.length!==2||typeof x[0]!=='string'||!str(x[1],90,'why of "'+x[0]+'"')))p.push(w+'a [text, why] distractor needs a text and a why');
    if(form!=='choice'&&form!=='wide')p.push(w+'only choice items take [text, why] distractors');
    it=Object.assign({},it,{d:it.d.map(x=>Array.isArray(x)?x[0]:x)});
  }
  if(!Number.isInteger(it.lv)||it.lv<1)p.push(w+'lv must be a whole number from 1');
  if(!BANKFORMS.includes(form)){p.push(w+'unknown form '+form);return p}
  if(form!='match')str(it.q,BANKLIM.q,'q');
  if(it.hint!=null)str(it.hint,BANKLIM.hint,'hint');
  if(it.say!=null)str(it.say,BANKLIM.q,'say');
  if(it.pic!=null&&typeof ICONS!=='undefined'&&!ICONS[it.pic])p.push(w+'pic '+it.pic+' is not an icon');
  if(it.em!=null&&!(Array.isArray(it.em)&&it.em.length==2&&/^[a-z-]+$/.test(it.em[0])&&typeof it.em[1]=='string'&&it.em[1]))p.push(w+'em must be [art name, emoji]');
  // R-01d: grid, aloud and cp
  if(it.grid!=null&&!(it.grid&&Number.isInteger(it.grid.max)&&it.grid.max>=1&&it.grid.max<=10&&Array.isArray(it.grid.points)
    &&it.grid.points.every(q=>Array.isArray(q)&&q[0]>=0&&q[1]>=0&&q[0]<=it.grid.max&&q[1]<=it.grid.max)))p.push(w+'grid must be {max 1-10, points inside it}');
  if(it.aloud!=null&&it.aloud!==true)p.push(w+'aloud must be true or left out');
  if(it.cp!=null&&form=='sort'){const ws=it.bins&&typeof it.bins=='object'?Object.values(it.bins).flat():[];
    if(!ws.every(x=>Array.isArray(it.cp[x])&&it.cp[x].length==2&&/^[a-z-]+$/.test(it.cp[x][0])&&typeof it.cp[x][1]=='string'&&it.cp[x][1]))p.push(w+'cp needs [art name, emoji] for every sort item')}
  else if(it.cp!=null&&(form!=='choice'||!Array.isArray(it.d)||![it.a,...it.d].every(x=>Array.isArray(it.cp[x])&&it.cp[x].length==2
    &&/^[a-z-]+$/.test(it.cp[x][0])&&typeof it.cp[x][1]=='string'&&it.cp[x][1])))p.push(w+'cp needs [art name, emoji] for every choice');
  const distinct=(a,name)=>{if(new Set(a.map(x=>String(x).toLowerCase())).size!==a.length)p.push(w+name+' has duplicates')};
  if(form=='choice'||form=='wide'||form=='multi'){
    const as=form=='multi'?it.a:[it.a];
    if(form=='multi'&&(!Array.isArray(it.a)||it.a.length<2||it.a.length>4))p.push(w+'multi needs 2 to 4 answers in a');
    else{
      if(!Array.isArray(it.d)||it.d.length<2||it.d.length>3)p.push(w+'d needs 2 or 3 distractors');
      else{
        const all=[...as,...it.d];
        if(all.every(x=>str(x,BANKLIM.choice,'choice "'+x+'"')))distinct(all,'a and d');
      }
    }
  }
  else if(form=='tap'){
    str(it.sent,BANKLIM.q,'sent');
    if(typeof it.sent==='string'&&typeof it.a==='string'){
      const n=bankWords(it.sent).filter(x=>x==it.a).length;
      if(n!==1)p.push(w+'a must be one word that appears exactly once in sent (found '+n+')');
      if(bankWords(it.sent).length<2)p.push(w+'sent needs at least 2 words');
    }
  }
  else if(form=='mark'){ // KINDS2: tap the word or words (a: one word or a list of 1 to 4) in a sentence of at most 14 words
    str(it.sent,90,'sent');
    const as=Array.isArray(it.a)?it.a:[it.a];
    if(typeof it.sent==='string'){
      const toks=it.sent.trim().split(/\s+/);
      if(toks.length<2||toks.length>14)p.push(w+'sent needs 2 to 14 words');
      if(!as.length||as.length>4||as.some(x=>typeof x!=='string'))p.push(w+'mark a must be a word or a list of 1 to 4 words');
      else{distinct(as,'a');for(const x of as){const n=toks.filter(t=>bankWords(t).includes(x)).length;
        if(n!==1)p.push(w+'"'+x+'" must be in exactly one word of sent (found '+n+')')}}
    }
  }
  else if(form=='sort'){ // KINDS2: bins {name: [item, ...]}, 2 or 3 bins, 3 to 6 items, every bin used
    const ns=it.bins&&typeof it.bins=='object'&&!Array.isArray(it.bins)?Object.keys(it.bins):[];
    if(ns.length<2||ns.length>3)p.push(w+'sort needs 2 or 3 bins');
    else{
      ns.forEach(n=>str(n,24,'bin name'));
      if(ns.length==3&&ns.some(n=>n.length>9))p.push(w+'3 bins need names of 9 letters or fewer');
      if(ns.some(n=>!Array.isArray(it.bins[n])||!it.bins[n].length))p.push(w+'every sort bin needs at least one item');
      else{const all=ns.flatMap(n=>it.bins[n]);
        if(all.length<3||all.length>6)p.push(w+'sort needs 3 to 6 items');
        if(all.every(x=>str(x,40,'sort item')))distinct(all,'sort items')}
    }
  }
  else if(form=='spell'){
    if(typeof it.a!=='string'||!/^[a-z]{2,12}$/.test(it.a))p.push(w+'spell a must be 2 to 12 lowercase letters');
    else for(const b of bankBadWords(it.a))p.push(w+'a has a bad word: '+b);
  }
  else if(form=='order'){
    if(!Array.isArray(it.order)||it.order.length<3||it.order.length>6)p.push(w+'order needs 3 to 6 items');
    else if(it.order.every(x=>str(x,BANKLIM.choice,'order item')))distinct(it.order,'order');
  }
  else if(form=='match'){
    if(!Array.isArray(it.pairs)||it.pairs.length<3||it.pairs.length>5||it.pairs.some(x=>!Array.isArray(x)||x.length!==2))
      p.push(w+'pairs needs 3 to 5 [left, right] pairs');
    else if(it.pairs.flat().every(x=>str(x,BANKLIM.choice,'pair text'))){
      distinct(it.pairs.map(x=>x[0]),'pair lefts');
      distinct(it.pairs.map(x=>x[1]),'pair rights');
    }
  }
  return p;
}
// problems with a whole bank: every item, no duplicate q+a, at least min items for each level in levels
function bankProblems(id,o={}){
  const items=BANK[id],p=[];
  if(!Array.isArray(items)||!items.length)return['BANK.'+id+' is missing or empty'];
  const seen=new Set();
  items.forEach((it,i)=>{
    p.push(...bankItemProblems(it,'BANK.'+id+'['+i+']'));
    const k=(it.q||'')+'|'+JSON.stringify(it.a!=null?it.a:it.pairs||it.order||it.bins);
    if(seen.has(k))p.push('BANK.'+id+'['+i+']: same q and a as an earlier item');
    seen.add(k);
  });
  for(const lv of o.levels||[]){
    const n=items.filter(it=>it.lv==lv).length;
    if(n<(o.min||0))p.push('BANK.'+id+' level '+lv+' has '+n+' items, needs '+(o.min));
  }
  return p;
}
// problems with the passages of one id
function passageProblems(id){
  const ps=PASS[id],p=[];
  if(!Array.isArray(ps)||!ps.length)return['PASS.'+id+' is missing or empty'];
  ps.forEach((x,i)=>{
    const w='PASS.'+id+'['+i+']';
    if(!Number.isInteger(x.lv)||x.lv<1)p.push(w+': lv must be a whole number from 1');
    for(const [k,max] of [['title',BANKLIM.title],['text',BANKLIM.text]]){
      if(typeof x[k]!=='string'||!x[k].trim())p.push(w+': '+k+' is not a text');
      else{
        if(x[k].length>max)p.push(w+': '+k+' is longer than '+max);
        for(const b of bankBadWords(x[k]))p.push(w+': '+k+' has a bad word: '+b);
      }
    }
    if(!Array.isArray(x.qs)||x.qs.length<3||x.qs.length>6)p.push(w+': qs needs 3 to 6 questions');
    else x.qs.forEach((it,j)=>{
      p.push(...bankItemProblems({lv:x.lv,...it},w+'.qs['+j+']'));
      if(it.form&&it.form!='choice'&&it.form!='wide')p.push(w+'.qs['+j+']: passage questions use choice or wide');
    });
  });
  return p;
}
