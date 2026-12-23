// POLISH (2026-12-08): every emoji a Pre-K or K child can still see in a question. For grade -1 and 0, every stop of every map
// in the first world or a world for that grade or below (buildNodes, as the child's maps draw them; a boss mixes these stops), SEEDS seeds each, the question as the round shows it to that
// child (genQ, then pkRQ, the Pre-K/K change of 39y-prek.js), the prompt (q.html), each choice (choices[].l) and the hint card, with the drawings
// (<svg>...</svg>) and the Listen buttons' speaker (14-ui.js draws its speak icon over it) taken out: any emoji left is one the child sees. Prints counts by stop and by emoji; --json for tools/test.js.
// Run: node tools/pk-emoji-scan.js [--seeds=N] [--json]
const E = require('./es-audio.js'), vm = require('vm');
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=')[1];
const SEEDS = +(arg('seeds') || 80), JSON_OUT = process.argv.includes('--json'), BEFORE = process.argv.includes('--before');
// before: as the app was before POLISH (pkPics, part prekh, switched off), to count what the child saw
function scan(seeds = SEEDS, before = BEFORE) {
  const code = before ? E.appSource().replace('function pkPics(q) {', 'function pkPicsOff(q) {') + ';partLoad=function(){return Promise.resolve(false)};' : undefined;
  const ctx = E.loadApp(code);
  const out = vm.runInContext(`(()=>{
    const emo=/\\p{Extended_Pictographic}/u, all=/\\p{Extended_Pictographic}(\\uFE0F|\\u200D\\p{Extended_Pictographic})*/gu;
    const strip=h=>String(h||'').replace(/<button[^>]*\\bhear\\b[^>]*>\\u{1F50A}<\\/button>/gu,'').replace(/<svg[\\s\\S]*?<\\/svg>/g,'').replace(/<[^>]+>/g,' ');
    const by={},stops={},seen={},ctx={},err=[],dup=[];let n=0,qs=0;
    for(const g of [-1,0]){S.grade=g;
      for(const p of Object.keys(PATHS)){buildNodes(p);
        for(const nd of NODES[p]){if(nd.wi>0&&PATHS[p].worlds[nd.wi].g>g)continue;if(!nd.sk||nd.sk=='boss'||!SK[nd.sk])continue;const id=p+':'+nd.sk+nd.lv;if(seen[g+id])continue;seen[g+id]=1;
          for(let s=1;s<=${seeds};s++){let q;try{G={kh:[],built:[]};q=genQ(nd.sk,nd.lv,s);pkRQ(q,g)}catch(e){if(err.length<20)err.push(id+' '+s+': '+e.message);continue}qs++;
            if(q.choices){const pics=q.choices.map(c=>String(c.l)).filter(x=>/<svg/.test(x));// owner decision 2026-12-23 (v236 review fix 4): in sort 1 ("Which one does not belong?") the two that belong are the same picture; the odd one is never one of them
              const right=q.choices.findIndex(c=>c.v===q.ans),one=id=='math:sort1'&&pics.length==3&&pics.filter(x=>x===pics[right]).length==1;
              if(!one&&new Set(pics).size<pics.length&&dup.length<20)dup.push((g<0?'PreK ':'K ')+id+' seed '+s+': two choices show one picture ('+q.choices.map(c=>c.v).join(', ')+')')}
            let hh='';try{hh=hintHTML(q)}catch(e){}
            const parts=[[q.html,q.label],[hh,'hint: '+q.label],...(q.choices||[]).map(c=>[c.l,c.al||c.v]),...(q.items||[]).map(c=>[c.l||'',c.v]),...(q.tiles||[]).map(x=>[String(x),''])];
            for(const [h,w] of parts){const t=strip(h);if(!emo.test(t))continue;for(const m of t.match(all)||[]){n++;by[m]=(by[m]||0)+1;ctx[m]=ctx[m]||new Set();if(ctx[m].size<4)ctx[m].add(String(w).slice(0,40));
              const k=(g<0?'PreK ':'K ')+id;stops[k]=stops[k]||{};stops[k][m]=(stops[k][m]||0)+1}}}}}}
    return {n,qs,by,stops,err,dup,ctx:Object.fromEntries(Object.entries(ctx).map(([k,v])=>[k,[...v]]))};
  })()`, ctx);
  return out;
}
module.exports = { scan };
if (require.main === module) {
  const r = scan();
  if (JSON_OUT) { console.log(JSON.stringify(r)); return; }
  console.log(`${BEFORE ? 'before POLISH: ' : ''}${r.qs} questions (Pre-K and K, ${SEEDS} seeds per stop): ${r.n} emoji shown, ${Object.keys(r.by).length} different`);
  for (const x of r.err.concat(r.dup)) console.log(x);
  for (const [k, v] of Object.entries(r.stops).sort()) console.log(k.padEnd(28), Object.entries(v).map(([e, c]) => e + c).join(' '));
  if (process.argv.includes('--where')) for (const [e, w] of Object.entries(r.ctx)) console.log(e, r.by[e], w.join(' | '));
}
