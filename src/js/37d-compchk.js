/* ---------- comprehension validator (P2-25), moved out of 37-comp.js by START-DIET (owner decision 2026-12-08: start-up diet) ----------
   Only tools/test.js (P2-25 to P2-29) and tools/learnw2-check.js call it, never the app: it is in the lazy part comp with the passages
   (d-comp.js), off the start-up path. Unchanged code. */
const COMPSTOP=new Set('the and was were her his she they them then that this with from have had has for are not but all can out one you its our your who how what when why where which than into over under after before while each some very just also too'.split(' '));
const compContent=t=>bankWords(t).map(w=>w.toLowerCase()).filter(w=>w.length>=3&&!COMPSTOP.has(w));
function compSyl(w){
  w=w.toLowerCase().replace(/[^a-z]/g,'');
  if(w.length<=3)return 1;
  w=w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');
  const m=w.match(/[aeiouy]{1,2}/g);
  return m?m.length:1;
}
// Flesch-Kincaid grade of a list of sentences
function compFK(sents){
  const ws=sents.flatMap(bankWords);
  const syl=ws.reduce((a,w)=>a+compSyl(w),0);
  return .39*ws.length/sents.length+11.8*syl/ws.length-15.59;
}
// problems with the passages of one grade (a spec for the grade must exist in COMPSPEC)
function compProblems(g){
  const sp=COMPSPEC[g],ps=COMP.filter(p=>p.g==g),p=[];
  if(!sp)return['COMPSPEC['+g+'] is missing'];
  const ids=new Set();
  for(const t of ['f','n']){
    const n=ps.filter(x=>x.type==t).length;
    if(n!==5)p.push('grade '+g+' has '+n+' '+(t=='f'?'fiction':'nonfiction')+' passages, needs 5');
  }
  const longest=[]; // is the right answer the longest choice?
  for(const x of ps){
    const w=x.id+': ';
    if(ids.has(x.id))p.push(w+'id used twice');
    ids.add(x.id);
    if(!/^g\d[fn]\d\d$/.test(x.id)||x.id[1]!=g||x.id[2]!=x.type)p.push(w+'id must look like g'+g+(x.type||'f')+'01');
    if(!Array.isArray(x.text)||!x.text.length||x.text.some(s=>typeof s!=='string'||!s.trim())){p.push(w+'text must be a list of sentences');continue}
    const words=x.text.flatMap(bankWords),lens=x.text.map(s=>bankWords(s).length);
    if(words.length<sp.words[0]||words.length>sp.words[1])p.push(w+words.length+' words, needs '+sp.words.join(' to '));
    if(Math.max(...lens)>sp.maxSent)p.push(w+'a sentence has '+Math.max(...lens)+' words, most is '+sp.maxSent);
    if(words.length/x.text.length>sp.sent)p.push(w+'sentences average '+(words.length/x.text.length).toFixed(1)+' words, most is '+sp.sent);
    const fk=compFK(x.text);
    if(fk>sp.fk)p.push(w+'reading grade '+fk.toFixed(1)+', most is '+sp.fk);
    const body=new Set(words.map(v=>v.toLowerCase()));
    if(x.qs.length!==5)p.push(w+'needs 5 questions');
    const types=x.qs.map(q=>q.t);
    for(const need of (Array.isArray(sp.need)?sp.need:sp.need[x.type]))if(!types.includes(need))p.push(w+'no '+need+' question');
    x.qs.forEach((q,j)=>{
      const ww=w+'qs['+j+'] ';
      if(!COMPTYPES[q.t])p.push(ww+'unknown type '+q.t);
      if(!Array.isArray(q.ev)||!q.ev.length||q.ev.some(i=>!Number.isInteger(i)||i<0||i>=x.text.length)){p.push(ww+'ev must list sentence indexes that exist');return}
      const evw=new Set(q.ev.flatMap(i=>compContent(x.text[i])));
      if(q.t=='detail'||q.t=='sequence'){
        const miss=compContent(q.a).filter(v=>!body.has(v));
        if(miss.length)p.push(ww+'answer words not in the passage: '+miss.join(' '));
        if(!compContent(q.a).some(v=>evw.has(v)))p.push(ww+'no answer word is in the evidence sentences');
      }
      if(q.t=='detail')for(const d of q.d){
        const c=compContent(d);
        if(c.length&&c.every(v=>evw.has(v)))p.push(ww+'wrong choice "'+d+'" is also supported by the evidence');
      }
      if(q.t=='vocab'){
        const m=/"([^"]+)"/.exec(q.q);
        if(!m)p.push(ww+'vocab question must quote the word');
        else if(!q.ev.some(i=>x.text[i].toLowerCase().includes(m[1].toLowerCase())))p.push(ww+'quoted word "'+m[1]+'" is not in the evidence sentence');
      }
      longest.push([q.a,...q.d].every(v=>v===q.a||v.length<q.a.length));
    });
  }
  const share=longest.filter(Boolean).length/(longest.length||1);
  if(share>.5)p.push('the right answer is the longest choice in '+Math.round(share*100)+'% of the questions (most 50%)');
  // the PASS items hold exactly these passages, in order
  for(const sk of ['comp','info']){
    const items=(PASS[sk]||[]).filter(q=>q.g==g);
    const want=ps.filter(x=>COMPSK[x.type]==sk);
    if(items.length!==want.length)p.push('PASS.'+sk+' has '+items.length+' grade '+g+' passages, COMP has '+want.length);
    items.forEach((it,i)=>{
      const x=want[i];
      if(x&&(it.text!==x.text.join(' ')||it.lv!==compLv(x.type,g)))p.push('PASS.'+sk+' '+it.id+' does not match its source');
    });
  }
  return p;
}

