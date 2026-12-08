/* Whistlestop comp v225. BUILT by tools/build.py from 37d-compchk.js, d-comp.js, d-compz.js: never edit by hand.
   index.html v225 loads this file on demand (partsThen in src/js/90-app.js, P6-02), after data.v225.js. */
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

/* Comprehension passages (P2-25: 2nd grade). Format and how to add a grade: header of src/js/37-comp.js.
   Fiction (type 'f') is the comp skill, level 3; nonfiction (type 'n') is the info skill, level 1. Original text, no brands, no real people.
   Append new grades below; never reorder or insert (saved review items remember a passage by its position). */

// ---- grade 2: 60-90 words, 5 questions: detail, sequence, vocabulary, main idea, inference ----
COMPSPEC[2]={words:[60,90],sent:11,maxSent:15,fk:3.5,need:['detail','sequence','vocab','main','infer']};
compAdd([
{id:'g2f01',g:2,type:'f',title:'The Lost Kite',text:[
  'Mia had a red kite with a long tail.',
  'One windy day, she ran to the park to fly it.',
  'The wind pulled hard, and the string slipped from her hand.',
  'The kite floated up over the trees.',
  'Mia felt sad and tried to follow it.',
  'Then she saw her friend Sam at the gate, holding the kite.',
  '"It landed on my fence," he said.',
  'Mia gave him a big hug, and they flew the kite together.'],
 qs:[
  {t:'detail',q:'What color was Mia\'s kite?',a:'red',d:['blue','green','yellow'],ev:[0]},
  {t:'sequence',q:'What happened right after the string slipped from Mia\'s hand?',a:'The kite floated over the trees',
   d:['Sam gave her a big hug at the gate','Mia flew the kite with Sam','Mia ran home to rest'],ev:[2,3]},
  {t:'vocab',q:'In this story, "floated" means...',a:'drifted through the air',d:['fell down fast','broke into bits','got very wet'],ev:[3]},
  {t:'main',q:'What is "The Lost Kite" mostly about?',a:'Mia loses her kite and gets it back',
   d:['Mia builds a brand new kite','Sam wins a kite contest at the park','A storm breaks the kite in two'],ev:[2,3,5,7]},
  {t:'infer',q:'How did Mia feel when she saw Sam with the kite?',a:'happy and thankful',d:['cross and upset','bored and a little sleepy','scared and shy'],ev:[5,7]}]},

{id:'g2f02',g:2,type:'f',title:'Ben and the Big Rain',text:[
  'Ben wanted to play ball outside.',
  'But dark clouds filled the sky, and rain began to fall.',
  'Ben sat by the window and frowned.',
  '"Why not splash instead?" asked Dad.',
  'Ben put on his boots and a yellow coat.',
  'He jumped in every puddle he could find.',
  'Water sprayed up high, and Ben laughed out loud.',
  'When he came in, he said, "Rain is not so bad!"'],
 qs:[
  {t:'detail',q:'What did Ben put on before he went out?',a:'boots and a yellow coat',d:['a blue hat, gloves and a scarf','a swim suit and fins','shorts and sandals'],ev:[4]},
  {t:'sequence',q:'What did Ben do before he put on his boots?',a:'He sat by the window and frowned',
   d:['He jumped in the puddles','He laughed out loud','He said rain is not so bad'],ev:[2,4]},
  {t:'vocab',q:'In this story, "frowned" means...',a:'made a sad or cross face',d:['gave a big smile','fell fast asleep','ran far away'],ev:[2]},
  {t:'main',q:'What is "Ben and the Big Rain" mostly about?',a:'Ben finds a fun way to enjoy a rainy day',
   d:['Ben loses his boots in a puddle','Ben and Dad go to a big ball game at the park','Ben stays inside all day and naps'],ev:[0,3,5,6]},
  {t:'infer',q:'Why did Ben say, "Rain is not so bad!"?',a:'He had fun in the puddles',
   d:['He wanted to stay inside','He lost his ball outside','Dad told him to say it'],ev:[5,6,7]}]},

{id:'g2f03',g:2,type:'f',title:'The Shy Turtle',text:[
  'Tilly the turtle was very shy.',
  'At the pond, the other turtles played tag on the log.',
  'Tilly watched from the reeds and said nothing.',
  'One day, a baby frog fell off the log and cried for help.',
  'Tilly swam fast and let the frog climb on her shell.',
  'She carried him safely to the bank.',
  'The turtles cheered, and Tilly smiled.',
  '"Come play with us!" they said, and she did.'],
 qs:[
  {t:'detail',q:'Where did Tilly carry the frog?',a:'to the bank',d:['to the log','to the reeds','to the deep end'],ev:[5]},
  {t:'sequence',q:'What happened after the baby frog cried for help?',a:'Tilly swam fast and let him climb up',
   d:['The turtles said, "Come play with us!"','The frog fell off the log','Tilly watched from the reeds'],ev:[3,4]},
  {t:'vocab',q:'In this story, "shy" means...',a:'nervous about talking to others',d:['loud and bossy','very fast','hungry and tired'],ev:[0]},
  {t:'main',q:'What is "The Shy Turtle" mostly about?',a:'Tilly helps a frog and makes new friends',
   d:['A frog teaches Tilly how to swim','Tilly wins a big game of tag with the turtles','The turtles move to a new pond'],ev:[3,4,6,7]},
  {t:'infer',q:'Why did the turtles ask Tilly to play?',a:'She was kind and brave',d:['She was the fastest swimmer','She had the biggest shell','She was the oldest turtle'],ev:[4,5,6,7]}]},

{id:'g2f04',g:2,type:'f',title:'The Cookie Surprise',text:[
  'Grandma baked a big batch of cookies.',
  'She set them on the table to cool.',
  'Then the phone rang, and she went to the hall.',
  'Max tiptoed into the kitchen.',
  'He took one cookie, then another, then a third.',
  'When Grandma came back, crumbs were on his shirt.',
  'Max looked down and turned red.',
  '"I am sorry," he said, "I will ask next time."',
  'Grandma smiled and shared a cookie with him.'],
 qs:[
  {t:'detail',q:'Where did Grandma put the cookies to cool?',a:'on the table',d:['in the hall','in a jar','on the porch'],ev:[1]},
  {t:'sequence',q:'What did Max do right after Grandma left the kitchen?',a:'He tiptoed in and took cookies',
   d:['He said he was sorry to her','He baked another big batch','He answered the ringing phone in the hall'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "batch" means...',a:'a group made at one time',d:['a kind of oven','a loud noise','a small plate'],ev:[0]},
  {t:'main',q:'What is "The Cookie Surprise" mostly about?',a:'Max takes cookies and then says sorry',
   d:['Grandma loses her phone at home','Max bakes cookies with Grandma','Max sells cookies at a small shop'],ev:[3,4,5,7]},
  {t:'infer',q:'How did Max feel when he looked at his shirt?',a:'sorry and embarrassed',d:['proud of what he did','sleepy from the long day','full of joy and pride'],ev:[5,6,7]}]},

{id:'g2f05',g:2,type:'f',title:'Zip the Robot',text:[
  'Zip was a small robot who loved to sweep.',
  'One night, his battery ran low and his lights went dim.',
  'Zip rolled slowly to the wall plug.',
  'But the cord was too short to reach.',
  'He beeped for help, and Nina woke up.',
  'She plugged in a longer cord.',
  'Soon, Zip\'s lights glowed bright again.',
  '"Thank you," he beeped, and he swept until morning.'],
 qs:[
  {t:'detail',q:'Why could Zip not reach the plug?',a:'The cord was too short',d:['The door was locked','His wheel was broken','Nina was asleep'],ev:[3]},
  {t:'sequence',q:'What did Nina do after she woke up?',a:'She plugged in a longer cord',
   d:['She swept the floor for Zip','She turned off all his lights','She gave him a brand new battery pack'],ev:[4,5]},
  {t:'vocab',q:'In this story, "dim" means...',a:'not bright',d:['very loud','very hot','broken in two'],ev:[1]},
  {t:'main',q:'What is "Zip the Robot" mostly about?',a:'Zip needs power and gets help from Nina',
   d:['Zip breaks the kitchen floor','Nina builds a brand new robot','Zip goes to sleep inside a box'],ev:[1,3,4,5,6]},
  {t:'infer',q:'What can you tell about Nina?',a:'She is kind and wants to help',d:['She is afraid of all small robots','She does not like to sweep','She is a robot too'],ev:[4,5,6]}]},

{id:'g2n01',g:2,type:'n',title:'Honey Bees',text:[
  'Honey bees live together in a hive.',
  'Each bee has a job to do.',
  'Some bees fly out to find flowers.',
  'They sip sweet nectar and carry it back.',
  'Other bees stay inside and take care of the babies.',
  'The bees turn nectar into honey.',
  'They store the honey in small wax rooms.',
  'Honey is food that helps the hive through the cold winter.'],
 qs:[
  {t:'detail',q:'What do bees carry back to the hive?',a:'nectar',d:['wax','water','seeds'],ev:[3]},
  {t:'sequence',q:'What do bees do after they bring nectar to the hive?',a:'They turn it into honey',
   d:['They fly out to find flowers','They carry water inside','They build new wax rooms'],ev:[3,5]},
  {t:'vocab',q:'In this passage, "hive" means...',a:'a home where bees live',d:['a big patch of flowers nearby','a jar for honey','a kind of wing'],ev:[0]},
  {t:'main',q:'What is this passage mostly about?',a:'How honey bees live and work',
   d:['How to cook with honey','Why flowers have bright colors','How bees sting people'],ev:[0,1,2,4,5]},
  {t:'infer',q:'What would happen if no bees went to find flowers?',a:'The hive would run out of food',
   d:['The flowers would grow faster','The babies would fly away','The wax rooms would melt'],ev:[2,3,5,7]}]},

{id:'g2n02',g:2,type:'n',title:'The Changing Moon',text:[
  'The moon does not make its own light.',
  'It shines because the sun lights it up.',
  'The moon moves around Earth.',
  'As it moves, we see more or less of its bright side.',
  'First, we see a thin curve in the sky.',
  'Then the curve grows into a half circle.',
  'Later, we see a big round circle.',
  'After that, the shape gets smaller again.'],
 qs:[
  {t:'detail',q:'What lights up the moon?',a:'the sun',d:['Earth','the stars','a lamp'],ev:[1]},
  {t:'sequence',q:'What shape do we see right after the thin curve?',a:'a half circle',d:['a big round circle','no moon at all','a bright star'],ev:[4,5]},
  {t:'vocab',q:'In this passage, "bright" means...',a:'full of light',d:['very small','far away','cold and wet'],ev:[3]},
  {t:'main',q:'What is this passage mostly about?',a:'Why the moon seems to change shape',
   d:['How the sun makes heat','How people travel to visit the moon','Why Earth is round'],ev:[2,3,4,5,6,7]},
  {t:'infer',q:'What would we see if the sun stopped shining on the moon?',a:'The moon would look dark',
   d:['The moon would look bigger','The moon would spin faster','The moon would shine the same'],ev:[0,1]}]},

{id:'g2n03',g:2,type:'n',title:'Frogs Grow Up',text:[
  'A frog starts life as a tiny egg in the water.',
  'After a few days, a tadpole hatches out.',
  'The tadpole has a tail and no legs.',
  'It swims and eats tiny plants.',
  'Soon, back legs grow, and then front legs.',
  'The tail gets shorter and shorter.',
  'At last, a young frog hops onto land.',
  'Now it can live on land and in water.'],
 qs:[
  {t:'detail',q:'What does a tadpole eat?',a:'tiny plants',d:['small fish','big bugs','frog eggs'],ev:[3]},
  {t:'sequence',q:'What grows after the back legs?',a:'front legs',d:['a longer tail','a new egg','two wings'],ev:[4]},
  {t:'vocab',q:'In this passage, "hatches" means...',a:'comes out of an egg',d:['falls into water','grows a long strong tail','jumps very high'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How a frog changes as it grows',
   d:['What frogs like to eat','Where frogs sleep at night','How to catch a frog'],ev:[0,1,4,6]},
  {t:'infer',q:'Why does a tadpole need a tail?',a:'to help it swim',d:['to help it hop','to catch its food','to dig in the mud'],ev:[2,3]}]},

{id:'g2n04',g:2,type:'n',title:'Growing a Plant',text:[
  'Plants need a few things to grow.',
  'First, put a seed in soft soil.',
  'Next, water the soil so it stays damp.',
  'Then, set the pot where the sun can shine on it.',
  'After some days, a tiny green shoot pops out.',
  'The shoot keeps growing taller each week.',
  'If you forget the water, the plant will droop.',
  'Daily care helps it stay strong.'],
 qs:[
  {t:'detail',q:'Where should you set the pot?',a:'where the sun can shine on it',d:['in a dark closet','under the bed','in the freezer'],ev:[3]},
  {t:'sequence',q:'What do you do right after you put the seed in the soil?',a:'water the soil',
   d:['set the pot in the sun','wait for a green shoot','pick the plant'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "droop" means...',a:'bend down and look weak',d:['grow very tall','turn bright red in the sun','float away'],ev:[6]},
  {t:'main',q:'What is this passage mostly about?',a:'How to help a seed grow into a plant',
   d:['How to cook with seeds','Why the sun is hot','How to build a pot'],ev:[0,1,2,3,5]},
  {t:'infer',q:'What will happen if you never water the plant?',a:'It will not grow well',
   d:['It will grow faster','It will turn into a tree','It will not need the sun'],ev:[2,6]}]},

{id:'g2n05',g:2,type:'n',title:'Penguins',text:[
  'Penguins are birds that cannot fly.',
  'Their wings work like flippers in the water.',
  'They swim fast to catch fish.',
  'Most penguins live in cold places.',
  'A thick layer of fat keeps them warm.',
  'When the wind blows, they stand close together.',
  'Then they take turns standing on the cold outer edge.',
  'This way, every penguin gets to be warm.',
  'Some penguins even carry an egg on their feet.'],
 qs:[
  {t:'detail',q:'What do penguins catch to eat?',a:'fish',d:['bugs','seeds','frogs'],ev:[2]},
  {t:'sequence',q:'What do penguins do after they stand close together?',a:'They take turns on the outer edge',
   d:['They swim far away from the wind','They catch more fish','They grow new feathers'],ev:[5,6]},
  {t:'vocab',q:'In this passage, "flippers" means...',a:'wings that work like paddles',d:['feathers that keep heat','feet that dig holes','tails that point up'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How penguins swim and stay warm',
   d:['How birds build nests','Why penguins fly south for winter','What penguins eat at the zoo'],ev:[1,2,4,5,6]},
  {t:'infer',q:'Why do penguins take turns on the outer edge?',a:'So no one stays cold all the time',
   d:['So they can swim faster','Because the middle is empty','To look for more fish'],ev:[5,6,7]}]}
]);

// ---- grade 3: 90-130 words, 5 questions: main idea, detail, cause and effect, vocabulary, character feeling (stories) or text feature (nonfiction) ----
COMPSPEC[3]={words:[90,130],sent:13,maxSent:18,fk:5,need:['main','detail','cause','vocab']};
compAdd([
{id:'g3f01',g:3,type:'f',title:'The Lost Book',text:[
  'Nina\'s library book was due on Friday, but it was not in her bag.',
  'She looked under her bed and behind the couch.',
  'She even checked the refrigerator, because she had been hungry the last time she read it.',
  'Nina felt worried, since she had promised the librarian she would be on time.',
  'Then she heard giggles from the next room.',
  'Her little brother Leo had stacked blocks into a tall tower, and the book was its roof.',
  '"I needed something flat," he said.',
  'Nina smiled and carefully lifted the book away.',
  'The tower wobbled, so she helped him build a new roof from a cookie tray.',
  'She returned the book on Thursday, one day early.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Nina searches for a lost book and finds it',
   d:['Nina and Leo build the tallest tower ever','Nina forgets to visit the library','Leo learns how to read a new book'],ev:[0,1,5,9]},
  {t:'detail',q:'Where did Nina find the book?',a:'As the roof of a tall tower',
   d:['Behind the couch','In the refrigerator','Under her bed'],ev:[5]},
  {t:'cause',q:'Why did Nina feel worried?',a:'She had promised to return the book on time',
   d:['She was too hungry to read','Her brother was angry with her','The librarian had lost her card'],ev:[0,3]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook from side to side',
   d:['fell flat on the floor','grew much taller','turned bright red'],ev:[8]},
  {t:'feel',q:'How did Nina feel when she could not find her book?',a:'worried that she might be late',
   d:['proud of her search','sleepy and bored','silly and cheerful'],ev:[3]}]},

{id:'g3f02',g:3,type:'f',title:'Rainy Day Recess',text:[
  'Rain fell all morning, so recess was moved inside.',
  'Kai groaned because he had wanted to play soccer.',
  'The other children sat at their desks with long faces.',
  '"We have no room to run," said Zoe.',
  'Kai looked at the chairs, the mats, and a long rope in the supply closet.',
  '"What if we make a game with these?" he asked.',
  'Soon the class had built an indoor obstacle course.',
  'Each child had to crawl under the rope, hop across the mats, and weave around the chairs.',
  'They timed each other with a clock, and everyone cheered.',
  'At the end of the day, Kai said it was the best rainy day ever.'],
 qs:[
  {t:'main',q:'What is "Rainy Day Recess" mostly about?',a:'A class turns a rainy recess into a fun game',
   d:['A class waits for the rain to stop','Kai wins a soccer game outside','Zoe teaches the class a new song'],ev:[0,4,6,9]},
  {t:'detail',q:'What did the children use to time each other?',a:'a clock',
   d:['a stopwatch','a sand timer','a song'],ev:[8]},
  {t:'cause',q:'Why did the class have recess inside?',a:'It rained all morning',
   d:['The playground was being painted','Kai had hurt his foot','The soccer ball was lost'],ev:[0]},
  {t:'vocab',q:'In this story, "groaned" means...',a:'made a sound of being unhappy',
   d:['laughed out loud','sang a short tune','asked a question'],ev:[1]},
  {t:'feel',q:'How did Kai feel at the end of the day?',a:'happy',
   d:['upset about the rain','tired and grumpy','jealous of Zoe'],ev:[9]}]},

{id:'g3f03',g:3,type:'f',title:'Lemonade for Sale',text:[
  'Marta set up a lemonade stand on the corner and waited.',
  'An hour passed, and nobody stopped.',
  'Then a man bought one cup, took a sip, and made a sour face.',
  '"It needs more sugar," he said politely.',
  'Marta tasted it and agreed, so she stirred in three spoonfuls of sugar.',
  'She also drew a bright sign with big yellow letters.',
  'Soon a line of neighbors stretched down the sidewalk.',
  'By afternoon, the pitcher was empty.',
  'Marta counted her coins and smiled.',
  'Next time, she planned to taste her lemonade first.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Marta makes her lemonade better',
   d:['Marta wins a big prize','Marta buys a new stand','A man teaches her to draw'],ev:[1,4,5,6]},
  {t:'detail',q:'How much sugar did Marta stir in?',a:'three spoonfuls',
   d:['two spoonfuls','one whole cup','a pinch'],ev:[4]},
  {t:'cause',q:'Why did Marta add more sugar?',a:'The lemonade tasted too sour',
   d:['The sign was hard to read','She ran out of cups','Her neighbors asked for ice'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "politely" means...',a:'in a kind way',
   d:['in a loud voice','with a big grin','in a rush'],ev:[3]},
  {t:'feel',q:'How did Marta feel when she counted her coins?',a:'pleased with her work',
   d:['worried about the sour taste','angry at the man','too tired to count'],ev:[8]}]},

{id:'g3f04',g:3,type:'f',title:'Eli and the Puppy',text:[
  'Eli found a small brown puppy shivering near the bus stop.',
  'It had no collar, so he could not tell who owned it.',
  'Eli carried the puppy home and gave it a bowl of water.',
  '"We must find its family," he told his mom.',
  'Together they made a poster with a drawing of the puppy and their phone number.',
  'They taped it to the lamp posts along Maple Street.',
  'That evening, the phone rang.',
  'A girl named Rosa said her puppy, Pepper, had slipped out the gate.',
  'When Rosa arrived, Pepper leaped into her arms and licked her chin.',
  'Eli felt a little sad to say goodbye, but mostly he felt proud.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Eli helps a lost puppy get home',
   d:['Eli gets a new pet puppy','Rosa teaches Eli to draw','A bus stop is moved to Maple Street'],ev:[0,3,4,8]},
  {t:'detail',q:'What was on the poster?',a:'a drawing of the puppy',
   d:['a map of Maple Street','a photo of Rosa','a picture of the bus stop'],ev:[4]},
  {t:'cause',q:'Why could Eli not tell who owned the puppy?',a:'The puppy had no collar',
   d:['The puppy ran away from him','Nobody was at the bus stop','His mom said it was too late'],ev:[1]},
  {t:'vocab',q:'In this story, "shivering" means...',a:'shaking from the cold',
   d:['running very fast','sleeping on the ground','barking loudly'],ev:[0]},
  {t:'feel',q:'How did Eli feel at the end of the story?',a:'proud, with a little sadness',
   d:['bored and sleepy','angry at Rosa','afraid of the puppy'],ev:[9]}]},

{id:'g3f05',g:3,type:'f',title:'Dev\'s Paper Boat',text:[
  'Dev built a boat from paper for the class boat race.',
  'He set it on the water, and it sank in a few seconds.',
  'His teammates frowned, and Dev felt like giving up.',
  'Then he remembered that wax keeps water out.',
  'He rubbed a candle stub along the bottom and sides until they shone.',
  'When he tried again, the boat floated across the tub.',
  'Then he added three pennies as cargo, and it still floated.',
  'The class clapped when his boat crossed the finish line first.',
  'Dev learned that one small change can fix a big problem.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Dev fixes his boat so that it floats',
   d:['Dev loses the boat race on purpose','Dev collects pennies from his class','Dev builds a boat out of candles'],ev:[1,3,4,5]},
  {t:'detail',q:'What did Dev rub on the boat?',a:'a candle stub',
   d:['a wet sponge','a coat of paint','a piece of tape'],ev:[4]},
  {t:'cause',q:'Why did the boat float the second time?',a:'The wax kept the water out',
   d:['The pennies made it heavier','The tub was filled with less water','His teammates held it up'],ev:[3,4,5]},
  {t:'vocab',q:'In this story, "cargo" means...',a:'things a boat carries',
   d:['the sails of a boat','a prize for the winner','the front end of a boat'],ev:[6]},
  {t:'feel',q:'How did Dev feel right after his boat sank?',a:'ready to give up',
   d:['excited to race','proud of his work','calm and sleepy'],ev:[2]}]},

{id:'g3n01',g:3,type:'n',title:'How Bees Make Honey',text:[
  'Honey bees make honey from a sweet liquid called nectar.',
  'First, a worker bee visits flowers and drinks nectar with her long tongue.',
  'She stores the nectar in a special stomach and flies back to the hive.',
  'There, other bees mix the nectar in their mouths and pass it along.',
  'Next, the bees spread the nectar into wax cells.',
  'They fan their wings to dry it out until it becomes thick honey.',
  'Finally, they cover each cell with a lid of wax.',
  'The honey stays safe inside until the bees need food in winter.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How bees turn nectar into honey',
   d:['How bees build wax hives','Why flowers grow in spring','How bees keep warm in winter'],ev:[0,1,3,5]},
  {t:'detail',q:'What does a worker bee use to drink nectar?',a:'her long tongue',
   d:['her sharp stinger','her wings','her six legs'],ev:[1]},
  {t:'cause',q:'Why do bees fan their wings over the honey?',a:'To dry it until it is thick',
   d:['To cool the hive down for winter','To call other bees to the flowers','To keep ants out of the cells'],ev:[5]},
  {t:'vocab',q:'In this passage, the "hive" is...',a:'the home where bees live',
   d:['a flower that makes nectar','a tool for making wax','a kind of honey'],ev:[2]},
  {t:'feature',q:'The words "First," "Next," and "Finally" are used to show...',a:'the order of the steps',
   d:['which bee is the biggest','where the flowers grow','how much honey is made'],ev:[1,4,6]}]},

{id:'g3n02',g:3,type:'n',title:'Shapes of the Moon',text:[
  'The Moon does not make its own light.',
  'It shines because it reflects light from the Sun.',
  'The Sun always lights up half of the Moon.',
  'As the Moon travels around Earth, we see different amounts of that bright half.',
  'This is why the Moon seems to change shape.',
  'When we see the whole bright half, it is called a full moon.',
  'When the bright half faces away from us, we cannot see it, and that is a new moon.',
  'It takes about one month for the Moon to go through all of its shapes.',
  'Then the pattern begins again.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why the Moon changes shape',
   d:['How the Sun makes its own light','How far away the Moon is from Earth','Why the Sun rises each morning'],ev:[3,4,7]},
  {t:'detail',q:'What does the Moon reflect?',a:'light from the Sun',
   d:['heat from Earth','light from the stars','water from the sea'],ev:[1]},
  {t:'cause',q:'Why does the Moon seem to change shape?',a:'We see more or less of its bright half as it moves',
   d:['Earth blocks the Moon every night','The Moon makes less light each week','Clouds cover part of the Moon'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "reflects" means...',a:'bounces back',
   d:['gives away','soaks up','turns off'],ev:[1]},
  {t:'feature',q:'What does the title tell the reader?',a:'It names the topic: the shapes of the Moon',
   d:['It tells a story about a girl','It lists the planets in order','It shows how to make a telescope'],ev:[4]}]},

{id:'g3n03',g:3,type:'n',title:'Rain Forest Layers',text:[
  'A rain forest has four layers, and each one is home to different living things.',
  'The tallest trees poke out above the rest in the top layer, called the emergent layer.',
  'Below it is the canopy, where leaves grow so thick that they form a green roof.',
  'Many monkeys, birds, and frogs live in the canopy.',
  'The understory is darker and has small trees and bushes.',
  'On the forest floor, it is dim and damp.',
  'Only a little sunlight can get through the thick leaves above.',
  'Because of this, few plants grow on the ground.',
  'Fallen leaves rot quickly there and feed the soil.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The four layers of a rain forest',
   d:['The animals of a desert','How trees grow from seeds','Why rain forests get so much rain'],ev:[0,2,4,5]},
  {t:'detail',q:'Which animals live in the canopy?',a:'monkeys, birds, and frogs',
   d:['snakes, bats, and ants','deer, wolves, and bears','fish, turtles, and crabs'],ev:[3]},
  {t:'cause',q:'Why do few plants grow on the forest floor?',a:'Only a little sunlight reaches the ground',
   d:['The soil is too dry','Too many monkeys live there','The trees drop too few leaves'],ev:[6,7]},
  {t:'vocab',q:'In this passage, "dim" means...',a:'not very bright',
   d:['very loud','full of animals','hot and dry'],ev:[5]},
  {t:'feature',q:'How does the passage help you understand the word "canopy"?',a:'It says the leaves form a green roof',
   d:['It shows a picture of a monkey','It lists the animals that eat leaves','It puts the word in a title'],ev:[2]}]},

{id:'g3n04',g:3,type:'n',title:'How Maps Help Us',text:[
  'A map is a drawing that shows where places are.',
  'Most maps have a key that explains the small pictures, called symbols.',
  'A tree symbol might show a park, and a blue line might show a river.',
  'Many maps also have a compass rose, which points out north, south, east, and west.',
  'If you know which way is north, you can tell which way to walk.',
  'Some maps have a scale, too.',
  'The scale tells how far a short line on the map is in real life.',
  'For example, one inch on the map might equal one mile on the ground.',
  'With these tools, a map can guide you to a place you have never visited.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The parts of a map and how they help us',
   d:['How to draw a picture of a park','Why rivers are blue','Where the oldest maps were found'],ev:[0,1,3,5,8]},
  {t:'detail',q:'What does the key of a map explain?',a:'the small pictures',
   d:['the names of cities','the age of the map','the best road to take'],ev:[1]},
  {t:'cause',q:'Why is a compass rose useful?',a:'It shows which way is north, south, east, and west',
   d:['It tells how long a trip will take','It shows where the rivers begin','It lists the streets in order'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "symbols" are...',a:'small pictures that stand for things',
   d:['long roads between towns','the names of mapmakers','words printed in red'],ev:[1]},
  {t:'feature',q:'Which part of a map tells how far apart two places are?',a:'the scale',
   d:['the key','the compass rose','the title'],ev:[5,6]}]},

{id:'g3n05',g:3,type:'n',title:'How Seeds Travel',text:[
  'Plants cannot walk, so their seeds need other ways to travel.',
  'Some seeds, like those of the dandelion, have fluffy parts that catch the wind.',
  'The wind carries them far from the parent plant.',
  'Other seeds, such as burrs, have tiny hooks.',
  'These hooks stick to the fur of passing animals.',
  'The animals carry the seeds along until they brush them off.',
  'Later, the seeds drop to the ground and begin to grow.',
  'Coconuts travel by water.',
  'A coconut can float across the sea and sprout on a faraway beach.',
  'Moving away gives young plants room to grow.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Ways that seeds travel to new places',
   d:['How animals find food in the fur','Why dandelions are yellow','How to plant a garden at home'],ev:[0,1,3,6]},
  {t:'detail',q:'What do burrs have that lets them stick to fur?',a:'tiny hooks',
   d:['fluffy parts','a hard shell','sweet juice'],ev:[3,4]},
  {t:'cause',q:'Why can dandelion seeds travel far?',a:'Their fluffy parts catch the wind',
   d:['They float on the sea','Animals eat them and fly away','Their roots pull them along'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "sprout" means...',a:'start to grow',
   d:['float away','break open','dry out'],ev:[8]},
  {t:'feature',q:'Why does the writer name the dandelion, the burr, and the coconut?',a:'They are examples of different ways seeds travel',
   d:['They are the only plants in the world','They are all grown in the same garden','They are the largest seeds'],ev:[1,3,7]}]}
]);

// ---- grade 4 (P2-27): 130-180 words, 5 questions: main idea, inference, summary choice, vocabulary, and theme (fiction) or text structure (nonfiction) ----
// comp level 5 (fiction), info level 3 (nonfiction)
COMPSPEC[4]={words:[130,180],sent:17,maxSent:24,fk:7,need:{f:['main','infer','summary','vocab','theme'],n:['main','infer','summary','vocab','structure']}};
compAdd([
{id:'g4f01',g:4,type:'f',title:'The Tuba Problem',text:[
  'Tomás was the smallest kid in the school band, and he had been given the biggest instrument, a shiny brass tuba.',
  'Every time he blew into it, the tuba let out a loud honk like an angry goose.',
  'The other students giggled, and Tomás wanted to quit.',
  '"Every player sounds funny at first," said Ms. Reyes, the band teacher.',
  'She showed him how to sit tall and breathe from his belly instead of his cheeks.',
  'That night Tomás practiced in the garage for twenty minutes, even though his lips felt tired.',
  'He practiced again the next day, and the next.',
  'By Friday, the honks had turned into low, round notes.',
  'At the school concert, the band played a slow song, and Tomás\'s deep notes held the whole tune together.',
  'When it ended, the same students who had giggled cheered the loudest.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Tomás gets better at the tuba by practicing',
   d:['Tomás is picked to lead the school band','A teacher gets upset about a goose in the music room','Tomás trades his tuba for a smaller instrument'],ev:[0,5,7,8]},
  {t:'infer',q:'Why did the students who had giggled cheer the loudest at the end?',a:'They were surprised by how well he played',
   d:['Ms. Reyes had asked them to cheer','They wanted the long concert to be over','They still thought the tuba was a funny sound'],ev:[9,8]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A boy practices until he can play the tuba well',
   d:['A band gets in trouble for being too noisy','A boy quits the band because others laugh at him','A boy wins a prize for the loudest tuba honk'],ev:[0,4,7,9]},
  {t:'vocab',q:'In this story, "giggled" means...',a:'laughed in a quiet, silly way',d:['shouted in an angry voice','whispered a secret to a friend nearby','clapped with excitement'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'With steady practice, a hard thing gets easier',
   d:['Small kids should wait to join a band','It is best to quit when others laugh','Loud music is better than quiet music'],ev:[4,5,6,7]}]},

{id:'g4f02',g:4,type:'f',title:'The Whale Book',text:[
  'Priya loved the library book about whales, and she had read it three times before it was due on Friday.',
  'On Thursday night, she looked for the book so she could pack it, but it was nowhere in sight.',
  'She searched under her bed, behind the couch, and inside every drawer.',
  'Her stomach felt tight, and for a moment she thought about pretending she had never borrowed it.',
  'Then she remembered Mr. Okafor saying that mistakes are easy to fix when people are honest.',
  'In the morning, Priya went to the desk and told him the whole truth.',
  '"I lost your whale book," she said quietly. "I am so sorry."',
  'Mr. Okafor, the librarian, smiled and said that books get lost all the time.',
  'He asked her to look one more time while he helped the next child.',
  'Priya unzipped the small pocket of her backpack, the one she never used, and there was the book.',
  'She handed it over with a huge grin, glad she had told the truth instead of hiding it.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Priya tells the truth about a lost library book',
   d:['Priya reads a book about whales three times','A librarian loses a book and asks a child for help','Priya decides to keep a book that she loves'],ev:[1,5,6,10]},
  {t:'infer',q:'How did Priya most likely feel as she walked to the library desk?',a:'nervous, but ready to do the right thing',
   d:['proud that she had kept a secret','bored and eager to get home','angry at the librarian for asking'],ev:[5,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'After losing a book, a girl admits it and then finds it',
   d:['A girl hides a lost book so no one will find out','A librarian looks all over school for a lost book','A girl reads a whale book three times and then moves away'],ev:[1,5,9,10]},
  {t:'vocab',q:'In this story, "honest" means...',a:'telling the truth',d:['working very fast','keeping quiet about things','being very polite'],ev:[4]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Telling the truth is better than hiding a mistake',
   d:['You should always keep a book in your backpack','It is smart to search every room before you ask for help','Librarians do not mind when a book is lost for good'],ev:[4,5,10]}]},

{id:'g4f03',g:4,type:'f',title:'Lena\'s Rainy Day Stand',text:[
  'Lena had saved lemons, sugar, and cups for weeks so she could open a lemonade stand on Saturday.',
  'When she woke up, gray clouds hung low and a chilly rain tapped on the window.',
  'Lena set up her table anyway and waited under a big umbrella.',
  'An hour passed, and not one person stopped, because nobody wants a cold drink on a cold day.',
  'She was ready to pack up and go inside.',
  'Then her grandfather brought out a pot of warm apple cider and a bag of cinnamon sticks.',
  'Lena had an idea.',
  'She crossed out the word lemonade on her sign and wrote warm cider instead.',
  'Soon neighbors in raincoats lined up, holding out their coins for a hot cup.',
  'By noon the pot was empty, and Lena had earned more than she had planned.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Lena changes her plan so her stand works in the rain',
   d:['Lena wins a prize for the best lemonade in town','Lena and her grandfather bake apple pies for a fair','Lena gives up and waits inside for the sun to come out'],ev:[1,3,5,7,9]},
  {t:'infer',q:'Why did the neighbors line up for the cider?',a:'A hot drink felt good on a chilly, rainy day',
   d:['They had already bought lemonade from Lena earlier','Lena sold it for less than any other stand','Her new sign was the biggest one on the street'],ev:[8,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'Rain spoils her plan, so Lena sells warm cider',
   d:['Lena sells all her lemonade by noon on a sunny day','Lena\'s grandfather runs the stand while she watches','Lena waits in the rain and then goes home'],ev:[1,3,5,7,9]},
  {t:'vocab',q:'In this story, "chilly" means...',a:'cool enough to feel cold',d:['bright and sunny','noisy and loud','warm and cozy by the fire'],ev:[1]},
  {t:'theme',q:'Which lesson does this story teach?',a:'When a plan fails, a new idea can save the day',
   d:['Cold drinks sell best when it rains','You should never change a sign once it is made','Grandparents always know what to do'],ev:[4,6,7,9]}]},

{id:'g4f04',g:4,type:'f',title:'The Big Crumb',text:[
  'Early one morning, Ruby the ant found a crumb of bread that was bigger than she was.',
  '"Dinner for the whole colony!" she cheered.',
  'She pushed with all her might, but the crumb would not budge.',
  'Her friend Otis came to help, yet two ants could not move it either.',
  'Soon more ants arrived, and each one pushed from a different side.',
  'The crumb only wobbled in place while the ants bumped into one another and grumbled.',
  'Then old Mabel climbed onto a pebble and called, "Everyone, line up on this side, and push when I count to three!"',
  'The ants squeezed into one long row and pushed together.',
  'The crumb began to slide, slowly at first and then faster, all the way to the nest.',
  'That night, the whole colony shared the feast.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Ants find a way to move a crumb that is too big for one',
   d:['An ant builds a new nest under a pebble by the path','Two ants race to see who is faster','Mabel gets lost on her way home'],ev:[0,2,6,7,8]},
  {t:'infer',q:'Why did the crumb only wobble when many ants first came to help?',a:'They pushed from different sides instead of together',
   d:['The ants were too tired from digging all night','The crumb was stuck fast to the ground by sticky tree sap','Ruby told everyone to stop pushing'],ev:[4,5]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'The ants move a big crumb by pushing together',
   d:['Ruby eats a crumb alone and goes back to the nest','Otis and Ruby carry a crumb while others watch','Mabel finds a pebble and uses it to carry food'],ev:[0,2,6,7,8]},
  {t:'vocab',q:'In this story, "budge" means...',a:'move even a little',d:['break into pieces','taste very sweet and sticky','fall over'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Teamwork can solve problems one alone cannot',
   d:['The biggest ant is always the strongest','Grumbling helps a job get done faster','Food tastes best when it is eaten at night'],ev:[3,5,7,8]}]},

{id:'g4f05',g:4,type:'f',title:'Room 12',text:[
  'On his first day at Maple School, Amir walked into Room 12 holding his backpack straps tightly.',
  'Everyone else already knew each other, and no one seemed to notice him.',
  'At lunch, he sat at the end of a long table and drew tiny dragons on his napkin.',
  'Chloe, who sat across from him, leaned over and asked, "Did you draw those?"',
  'Amir nodded, a little shy.',
  'That afternoon, Mr. Park asked the class to make a poster for the science fair, but nobody could decide what to put on it.',
  'Chloe said that Amir should draw the picture.',
  'Amir sketched a bold, colorful volcano, and the others added labels and facts.',
  'When the poster was finished, the whole class clapped.',
  'At recess, three kids asked him to join their game, and Amir\'s shoulders finally relaxed.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'A new student makes friends by sharing his art',
   d:['A class argues about which science fair to join','Mr. Park teaches the class all about volcanoes','Chloe loses her lunch and a new student helps'],ev:[2,3,6,7,9]},
  {t:'infer',q:'Why was Amir holding his backpack straps tightly on the first day?',a:'He felt nervous about being new',
   d:['He was in a hurry to get to lunch','His backpack was too heavy to carry','He wanted to leave before class began'],ev:[0,1]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A shy new student shares his art and makes friends',
   d:['A student draws dragons all day and wins a big prize','A teacher asks Chloe to judge a science fair','A new student decides to sit alone at lunch'],ev:[1,2,6,7,9]},
  {t:'vocab',q:'In this story, "bold" means...',a:'strong and easy to see',d:['small and faint','plain and gray','smooth and cold'],ev:[7]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Sharing what you do well can help you make friends',
   d:['It is best to eat lunch alone','Science fair posters are the best part of every school day','Being new is always easy for everyone'],ev:[2,6,7,9]}]},

{id:'g4n01',g:4,type:'n',title:'How Paper Is Made',text:[
  'Most paper starts as a tree.',
  'First, workers cut logs into small chips about the size of a coin.',
  'The chips are cooked in water and chemicals until they break apart.',
  'This makes a wet, mushy mix called pulp.',
  'Next, the pulp is washed, and sometimes it is bleached to make it white.',
  'Then it is spread in a thin layer on a long moving screen.',
  'Water drips through the tiny holes in the screen, but the wood fibers stay on top.',
  'Heavy rollers press the layer flat and squeeze out more water.',
  'After that, hot rollers dry the sheet until it is stiff.',
  'The fibers lock together as they dry, and that is what makes paper strong.',
  'Finally, the long sheet is rolled up and cut into smaller pieces.',
  'Many mills also mix old paper into the pulp, which saves trees.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How paper is made from trees',
   d:['Why trees grow so tall','How to fold paper into shapes','Why some paper is white'],ev:[0,1,3,10]},
  {t:'infer',q:'Why does the screen need tiny holes?',a:'So water can drain while fibers stay',
   d:['So the pulp turns white','So the rollers can grab the sheet','So the chips get smaller'],ev:[6]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Wood is cooked into pulp, then pressed and dried into paper',
   d:['Trees are cut down and sold as logs','Paper is cut into pieces and sold','Pulp is a wet mix that is hard to use'],ev:[1,3,7,8]},
  {t:'vocab',q:'In this passage, "pulp" means...',a:'a wet, mushy mix of wood',d:['a hard wooden chip','a thin dry sheet','a heavy metal roller'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It tells steps in time order',
   d:['It compares two kinds of trees','It explains a problem and its solution','It describes one place in detail'],ev:[1,4,5,8,10]}]},
{id:'g4n02',g:4,type:'n',title:'Frogs and Toads',text:[
  'Frogs and toads look alike, and they are close relatives.',
  'Both are amphibians, so both begin life in water as tadpoles and later grow legs and lungs.',
  'Both eat insects, which they catch with a long, sticky tongue.',
  'Still, there are some clear differences.',
  'Most frogs have smooth, moist skin, while most toads have dry, bumpy skin.',
  'Frogs have long back legs that help them leap far, but toads have shorter legs and take small hops.',
  'Frogs stay close to ponds and streams, where it is easy to keep their skin moist.',
  'Toads spend more time on dry land and go to water mainly to lay eggs.',
  'Many frogs also have webbed back feet, which help them swim well.',
  'Knowing these clues can help you tell the two animals apart when you see one outdoors.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How frogs and toads are alike and different',
   d:['How tadpoles grow into frogs','Where frogs and toads find insects','Why toads have dry, bumpy skin'],ev:[0,3,4,5,7]},
  {t:'infer',q:'A bumpy animal with short legs is found far from any pond. It is most likely...',a:'a toad',
   d:['a frog','a young tadpole','a kind of insect'],ev:[7,4,5]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Frogs and toads are related, but differ in key ways',
   d:['Frogs and toads are really one animal with two names','Toads catch insects much better than frogs do','Amphibians spend their whole lives in the water'],ev:[0,4,5,7]},
  {t:'vocab',q:'In this passage, "leap" means...',a:'jump a long way',d:['crawl very slowly','dig a deep hole','swim underwater'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It shows how two things are alike and different',
   d:['It tells what happens first, next, and last in time','It names a problem and then solves it','It gives a cause and then lists its effects'],ev:[0,2,3,4]}]},

{id:'g4n03',g:4,type:'n',title:'Why We Have Seasons',text:[
  'Many places on Earth have warm summers and cold winters.',
  'Some people think Earth moves closer to the sun in summer, but that is not the reason.',
  'The real cause is that Earth is tilted.',
  'Earth spins around an imaginary line called its axis, and that line leans to one side.',
  'As Earth travels around the sun each year, the lean always points the same way in space.',
  'For part of the year, the top half of Earth leans toward the sun.',
  'Sunlight hits that half more directly, and its days are longer, so it has summer.',
  'At the same time, the bottom half leans away from the sun and has winter.',
  'Six months later, the two halves trade places.',
  'That is why it can be summer in Australia while it is winter in Canada.',
  'Without the tilt, there would be almost no seasons at all.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why Earth has seasons',
   d:['How fast Earth spins each day','Why the sun is so hot','How people travel to Australia'],ev:[2,5,6,7]},
  {t:'infer',q:'A town in the bottom half of Earth is having summer. What is true about the top half?',a:'It is having winter',
   d:['It is having summer too','It has stopped spinning','It is closer to the sun'],ev:[5,7,8]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Earth\'s tilt makes each half face the sun at different times',
   d:['Earth moves closer to the sun every summer','The sun gets hotter in summer and cooler in winter','Australia and Canada always have the same weather'],ev:[2,4,5,8]},
  {t:'vocab',q:'In this passage, "axis" means...',a:'an imaginary line Earth spins around',d:['a path around the sun','a kind of season','a line on a map'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It explains a cause and its effects',
   d:['It lists steps for making something','It tells a story about a family trip','It describes one animal using facts'],ev:[2,6,7,10]}]},
{id:'g4n04',g:4,type:'n',title:'Lighthouses',text:[
  'Long ago, sailors faced a big problem at night.',
  'Rocky coasts were hard to see in the dark, and ships could crash into hidden rocks.',
  'To solve it, people built tall towers called lighthouses along the shore.',
  'At the top of each tower, a strong light shone out across the water.',
  'Later, a curved glass lens gathered the light into a bright beam that could be seen from many miles away.',
  'Each lighthouse flashes in its own pattern, so a sailor can tell which one it is.',
  'A captain can match the pattern to a map and learn where the ship is.',
  'In fog, some lighthouses also sound a loud horn to warn ships.',
  'Today, most ships also use computers and satellites to find their way, but many lighthouses still shine.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How lighthouses help ships stay safe',
   d:['How sailors build tall towers','Why ships sail only at night','How satellites find rocky coasts'],ev:[1,2,5,6]},
  {t:'infer',q:'Why were lighthouses built as tall towers?',a:'A high light can be seen from farther away',
   d:['Tall towers kept fog from reaching the shore','Short towers cost too much to build','Sailors liked to climb up and rest'],ev:[2,4]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Lighthouses use light and signals to guide ships',
   d:['Sailors avoid the sea at night and in fog','Satellites have replaced all lighthouses today','Lighthouses store lenses for ships that need them'],ev:[1,2,5,7]},
  {t:'vocab',q:'In this passage, "lens" means...',a:'a curved piece of glass that bends light',
   d:['a tall stone tower on a hill','a loud horn that warns ships','a paper map of the coast'],ev:[4]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It names a problem and tells how it was solved',
   d:['It describes steps in order','It compares two kinds of towers','It tells how one event caused another'],ev:[0,1,2]}]},

{id:'g4n05',g:4,type:'n',title:'The Clever Octopus',text:[
  'An octopus is a sea animal with a soft body and eight strong arms.',
  'With no bones, an octopus can squeeze through a space almost as small as its beak, the only hard part of its body.',
  'This helps it hide in narrow cracks between rocks on the sea floor.',
  'An octopus also hides by changing color.',
  'Special cells in its skin let it match the sand, rocks, or seaweed around it.',
  'If a hungry fish gets close, an octopus can squirt a cloud of dark ink and dart away.',
  'Octopuses are also very smart for animals without a backbone.',
  'In labs, they have learned to open jars and find their way through mazes.',
  'In the wild, octopuses mostly eat crabs, shrimp, and clams.',
  'Strangest of all, an octopus has three hearts and blue blood.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The special body and skills of an octopus',
   d:['How octopuses lay eggs in the sea','Why mazes are hard for fish','How hearts pump blue blood'],ev:[0,1,3,6,9]},
  {t:'infer',q:'Why is it hard for a hungry fish to catch an octopus?',a:'The octopus can hide, squirt ink, and swim away fast',
   d:['The octopus is bigger than most fish','Its hard beak breaks the fish\'s teeth','It lives only in very deep water, far away from all fish'],ev:[5,3,2]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'An octopus is a soft, clever animal that can hide well',
   d:['An octopus is a hard-shelled animal that rests on sand','An octopus has arms and spends its life in mazes','An octopus is a large fish that is easy to catch'],ev:[0,2,4,7]},
  {t:'vocab',q:'In this passage, "dart" means...',a:'move away quickly',d:['sink slowly','sleep deeply','grow larger'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It describes one animal using facts and examples',
   d:['It lists steps in time order from first to last one','It compares two sea animals','It gives a problem and a solution'],ev:[0,3,6,9]}]}
]);

// ---- grade 5: 180-230 words, 5 questions: inference with evidence, compare, point of view, vocabulary, theme (fiction) or author's purpose (nonfiction) ----
COMPSPEC[5]={words:[180,230],sent:17,maxSent:26,fk:8.5,need:['infer','compare','pov','vocab']};
compAdd([
{id:'g5f01',g:5,type:'f',title:'Sam\'s Soccer Switch',text:[
  'Sam had one dream on the soccer field, and it was to score goals.',
  'At every practice, he stood near the other team\'s net and waited for the ball.',
  'So he was upset when Coach Diaz moved him to defense for the Saturday game.',
  '"Defenders just kick the ball away," he muttered to his friend Jada, who played goalie.',
  'Jada shrugged and said that scoring means little if the other team scores more.',
  'At the game, the other team\'s fastest player kept racing toward the net.',
  'Sam stayed back, watched her feet, and stepped in front of the ball again and again.',
  'Each time, he sent a long pass up the field to a teammate.',
  'One of those passes led to the only goal of the first half.',
  'Sam felt a warm glow when his team cheered for him.',
  'In the last minute, the fast player broke free, but Sam slid in and stole the ball.',
  'The whistle blew, and his team won by one goal.',
  'After the game, Coach Diaz said that a team needs players who stop goals as well as players who score them.',
  'Sam grinned and asked if he could play defense again next week.'],
 qs:[
  {t:'infer',q:'What does Sam\'s last question to the coach show?',a:'He now sees defense as an important job.',
   d:['He wants to quit the team.','He is still upset about the move.','He wants to play goalie like Jada.'],ev:[13,9]},
  {t:'compare',q:'How did Sam\'s view of defense at the start differ from his view at the end?',a:'First it seemed dull, then it seemed important.',
   d:['First it seemed fun, then it seemed boring.','First it seemed scary, then it seemed silly.','First it seemed unfair, then it seemed too easy.'],ev:[3,12,13]},
  {t:'pov',q:'How does Jada see Sam\'s complaint?',a:'Scoring matters little if the team lets in more.',
   d:['Defense is a job for players who cannot score.','Sam should ask to join another team.','Defenders are the most important players.'],ev:[4]},
  {t:'vocab',q:'In this story, "muttered" means...',a:'said in a low, unhappy voice',
   d:['shouted with joy','sang a happy tune','whispered a secret'],ev:[3]},
  {t:'theme',q:'Which sentence states the lesson of this story?',a:'Each player\'s job helps the whole team.',
   d:['Only the players who score can win games.','Fast players do not need any teammates.','Coaches should never change a plan.'],ev:[8,10,12]}]},

{id:'g5f02',g:5,type:'f',title:'The Quilt for Grandpa',text:[
  'Last winter, my sister Rosa and I decided to sew a quilt for Grandpa\'s birthday.',
  'We had twelve squares to fill, and we did not agree on a single one.',
  'I wanted a pattern of blue waves, because Grandpa loved the sea.',
  'Rosa wanted yellow stars, because he always told his stories under the night sky.',
  'We argued all afternoon, and Rosa finally stormed off to her room.',
  'I sat alone with the fabric and felt a knot in my stomach.',
  'Then I remembered that Grandpa liked to say a good story needs both a sea and a sky.',
  'I knocked on Rosa\'s door and held out a blue square with one small yellow star.',
  'She studied it for a moment and began to smile.',
  '"What if the bottom of the quilt is the sea and the top is the sky?" she asked.',
  'We spent the next week sewing waves along the bottom and stars along the top.',
  'Each of us taught the other our favorite stitch.',
  'On his birthday, Grandpa ran his fingers over the stitches and said it was the best gift he had ever gotten.',
  'I was proud that we had made it together, even though we had started out as rivals.'],
 qs:[
  {t:'infer',q:'How did the narrator feel after Rosa stormed off?',a:'Sad and worried about the fight',
   d:['Proud of the blue waves','Sleepy after a long day','Angry at Grandpa'],ev:[5,4]},
  {t:'compare',q:'How were the two first ideas for the quilt different?',a:'One wanted blue waves, and one wanted yellow stars.',
   d:['One wanted a plain quilt, and one wanted stripes.','One wanted to sew a quilt, and one wanted to buy it.','One wanted a small quilt, and one wanted a huge one.'],ev:[2,3]},
  {t:'pov',q:'From whose point of view is the story told?',a:'The narrator, who wanted blue waves',
   d:['Rosa, who wanted yellow stars','Grandpa, who received the quilt','A neighbor who watched them sew'],ev:[0,2]},
  {t:'vocab',q:'In this story, "studied" means...',a:'looked at it carefully',
   d:['sewed it together','put it away','forgot all about it'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of the story?',a:'Joining two ideas can beat either one alone.',
   d:['Arguing is the best way to make a choice.','Families should never make gifts together.','Store gifts are always better than made ones.'],ev:[9,10,13]}]},

{id:'g5f03',g:5,type:'f',title:'Hiro and the Missing Key',text:[
  'Hiro came home from school and found that his house key was not in his backpack.',
  'His parents were at work, and the front door was locked.',
  'At first, he dumped everything out on the porch and shoved it all back in, but the key still did not appear.',
  'He felt his heart pounding and wanted to run to a neighbor\'s house.',
  'Instead, he sat on the step and took a deep breath.',
  '"Think," he told himself. "Where did I last use it?"',
  'He remembered that he had unlocked the door that morning and put the key in his jacket pocket.',
  'Then he remembered something else: he had taken off the jacket at lunch because the sun was hot.',
  'Hiro walked back to school and found the jacket hanging on a hook in the hallway.',
  'The key was still zipped inside the pocket.',
  'He hurried home and let himself in.',
  'That night, he told his parents what had happened.',
  'They suggested a hook by the door, where he would always hang his key.',
  'Hiro put one up the next day, and he never lost the key again.'],
 qs:[
  {t:'infer',q:'Why was Hiro finally able to find the key?',a:'He thought back through his day step by step.',
   d:['A neighbor found it for him.','His parents brought a spare key.','He looked in his backpack again.'],ev:[6,7]},
  {t:'compare',q:'How were Hiro\'s first search and his later search different?',a:'First he searched at random, then he thought it through.',
   d:['First he thought it through, then he searched at random.','First he called a neighbor, then he called his parents.','First he waited for help, then he broke the lock.'],ev:[2,5,6]},
  {t:'pov',q:'At the start, how does Hiro feel about being locked out?',a:'Worried and ready to rush to a neighbor',
   d:['Calm and happy to wait','Angry at his parents','Bored and ready for a nap'],ev:[3]},
  {t:'vocab',q:'In this story, "pounding" means...',a:'beating hard and fast',
   d:['slowing down','making a song','getting cold'],ev:[3]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Staying calm helps you solve a problem.',
   d:['Backpacks should never be opened.','Neighbors always know where keys are.','Jackets are not worth wearing.'],ev:[4,5,6,7]}]},

{id:'g5f04',g:5,type:'f',title:'Marcus and the Solo',text:[
  'Marcus loved to sing in the shower, in the kitchen, and on long car rides.',
  'But when Ms. Reyes announced a solo for the spring concert, his stomach did a flip.',
  'Singing alone in front of the whole school was a different thing.',
  'He pictured hundreds of faces looking at him, and his voice shrank to a squeak.',
  '"You do not have to decide today," said Ms. Reyes kindly.',
  'That night, Marcus practiced in his room with the door closed.',
  'The next day, his friend Pilar offered to be his audience of one.',
  'She sat on a bench in the music room and clapped loudly when he finished.',
  'He had wobbled on the high note, but she did not seem to mind.',
  'The following week, Pilar brought two friends, and then a few more.',
  'Little by little, the crowd grew, and Marcus got used to being watched.',
  'On concert night, his hands still shook as he stepped to the front.',
  'He found Pilar\'s face in the third row and sang to her as if no one else were there.',
  'When the last note faded, the room burst into applause, and Marcus finally let out his breath.',
  'Afterward, he told Ms. Reyes that he wanted a solo again next year.'],
 qs:[
  {t:'infer',q:'What was Pilar\'s plan really helping Marcus do?',a:'Get used to singing for bigger groups',
   d:['Learn the words to the song','Sing louder than the rest of the choir','Win a prize at the concert'],ev:[10,9]},
  {t:'compare',q:'How did Marcus feel about singing alone at the start of the story and at the end?',a:'Afraid at first, and ready to do it again at the end',
   d:['Bored at first, and excited about a prize at the end','Calm at first, and afraid at the end','Proud at first, and embarrassed at the end'],ev:[1,3,14]},
  {t:'pov',q:'How does Ms. Reyes see Marcus\'s fear?',a:'As something he can take time to think about',
   d:['As a good reason to cancel the concert','As a sign that he cannot sing','As a silly worry that is not worth talking about'],ev:[4]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook in an unsteady way',
   d:['sang every note in perfect tune','ran out of breath','stood up straight'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Practice and support can help you face a fear.',
   d:['Singing alone is easier than singing in a group.','Friends should do the hard jobs for you.','Teachers should pick the shiest children.'],ev:[6,10,13]}]},

{id:'g5f05',g:5,type:'f',title:'The Borrowed Telescope',text:[
  'Zoe\'s neighbor, Mr. Tran, kept an old brass telescope on his porch.',
  'He had promised to show her the rings of Saturn on the first clear night.',
  'One cloudy afternoon, Zoe asked to borrow the telescope so she could practice setting it up.',
  'Mr. Tran said yes, as long as she was careful.',
  'Zoe carried it home with both hands, but she tripped on the front steps.',
  'The small finder scope on top snapped off and clattered to the ground.',
  'She thought about gluing it back and returning the telescope quickly, hoping he would not notice.',
  'But the glue left a bumpy line, and she knew he would see it.',
  'All evening she felt a heavy lump in her chest, and she could not finish her dinner.',
  'The next morning, she walked to his porch with the telescope and the broken piece in her hands.',
  '"I dropped it, and I am very sorry," she said.',
  'Mr. Tran looked it over and smiled gently.',
  '"Thank you for telling me the truth," he said.',
  '"A finder scope is easy to repair, but trust is harder to mend."',
  'They fixed it together that afternoon, and on Saturday night the sky cleared, and Saturn\'s rings shone in the lens.'],
 qs:[
  {t:'infer',q:'Why did Zoe feel a heavy lump in her chest?',a:'She felt guilty about hiding what happened.',
   d:['She was hungry because dinner was served late.','She was sad that the sky was cloudy.','She was afraid of the front steps.'],ev:[8,6]},
  {t:'compare',q:'How did Zoe\'s choice the next morning differ from her first plan?',a:'She told the truth instead of hiding the damage.',
   d:['She asked for a new telescope instead of fixing it.','She hid the damage instead of using glue.','She kept the telescope instead of returning it.'],ev:[6,9,10]},
  {t:'pov',q:'How does Mr. Tran see Zoe\'s honesty?',a:'As something to be thankful for',
   d:['As proof that she is careless','As a reason to take the telescope back','As a small thing that does not matter'],ev:[12,13]},
  {t:'vocab',q:'In this story, "repair" means...',a:'fix something that is broken',
   d:['carry something home','pay a lot of money for something','look through something'],ev:[13]},
  {t:'theme',q:'What is the theme of this story?',a:'Telling the truth beats hiding a mistake.',
   d:['Old telescopes are too hard for children to use.','Borrowing things is always a bad idea.','Glue can fix almost any problem.'],ev:[8,12,13]}]},

{id:'g5n01',g:5,type:'n',title:'Built for the Desert',text:[
  'A camel can walk through a hot desert for days with very little to drink.',
  'Many people believe that its hump holds water, but the hump actually stores fat.',
  'When food is hard to find, the camel\'s body uses this fat for energy, and the hump shrinks.',
  'A thirsty camel can also gulp a huge amount of water in just a few minutes.',
  'Its body is built for the desert in many other ways.',
  'Wide, flat feet spread out like snowshoes, so the camel does not sink into soft sand.',
  'Long eyelashes in two rows keep blowing sand out of its eyes.',
  'It can even close its nostrils to keep sand from getting in.',
  'A thick coat does more than keep a camel warm.',
  'It also shields the animal\'s skin from the hot sun.',
  'For thousands of years, people have counted on camels to carry goods and travelers across deserts.',
  'It is no surprise that camels are often called ships of the desert.',
  'Few other large animals are so well suited to such dry, hot, and sandy lands all year long.'],
 qs:[
  {t:'infer',q:'Why would a camel\'s hump shrink after a long trip?',a:'The camel used up fat when food was scarce.',
   d:['The camel drank all the water in the hump.','The camel lost its thick coat.','The camel grew too tired to eat.'],ev:[2,1]},
  {t:'compare',q:'How is the camel\'s hump different from what many people think?',a:'It stores fat, not water.',
   d:['It stores water, not fat.','It stores sand, not fat.','It holds air to keep the camel cool.'],ev:[1]},
  {t:'pov',q:'How does the author seem to feel about camels?',a:'Admiring of how well they fit the desert',
   d:['Worried that they are in danger','Bored by their slow walk','Sure that they are not very useful'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "shields" means...',a:'guards from harm',
   d:['warms up','makes brighter','points toward'],ev:[9]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how camels live in deserts',
   d:['To persuade readers to ride camels','To tell a story about a lost camel','To compare camels with horses'],ev:[0,1,5,6,7]}]},

{id:'g5n02',g:5,type:'n',title:'Two Ways to Cross a River',text:[
  'Long ago, people crossed rivers by laying a log or a flat stone across the water.',
  'Today, builders use two clever designs to carry roads over much wider gaps: the arch bridge and the suspension bridge.',
  'An arch bridge is built from a curved shape.',
  'When a heavy truck rolls across, the curve pushes the weight down and outward to strong supports at each end.',
  'Because the load spreads this way, stone arches built by ancient Romans still stand today.',
  'A suspension bridge works in a very different way.',
  'Tall towers rise from the riverbed, and thick steel cables hang between them in long curves.',
  'Smaller cables drop from these curves and hold up the flat road below.',
  'The main cables are anchored deep in the ground at both ends.',
  'Instead of pushing the weight, the cables pull, and steel is very good at being pulled.',
  'This is why suspension bridges can cross much wider spaces than arch bridges can.',
  'Arch bridges, however, are usually simpler and cheaper to build over narrow rivers.',
  'Engineers pick the design that best fits the place.',
  'Whichever they choose, a good bridge must be strong enough to carry its own weight plus everyone on it.'],
 qs:[
  {t:'infer',q:'Why would engineers pick a suspension bridge for a very wide river?',a:'Its cables let it cross wide gaps.',
   d:['It is always cheaper than an arch.','It is made of stone that lasts longer.','It needs no towers or supports.'],ev:[10,9]},
  {t:'compare',q:'How do the two kinds of bridges handle weight?',a:'Arches push it to the ends; suspension cables pull.',
   d:['Arches hang it from cables; suspension bridges push.','Both of them send it straight down into the water.','Both of them use stone blocks to hold it up.'],ev:[3,7,9]},
  {t:'pov',q:'Which statement best shows the author\'s view of choosing a bridge design?',a:'The best design depends on the place.',
   d:['Suspension bridges are always the best choice.','Arch bridges are too old to be useful.','Builders should avoid wide rivers.'],ev:[12]},
  {t:'vocab',q:'In this passage, "anchored" means...',a:'held firmly in place',
   d:['painted a bright color','lifted high into the air','cut into two parts'],ev:[8]},
  {t:'purpose',q:'The author wrote this passage mostly to...',a:'explain how two kinds of bridges work',
   d:['persuade towns to build more arch bridges','tell about a famous trip across a river','teach readers how to cross water on a log'],ev:[1,3,7,10]}]},

{id:'g5n03',g:5,type:'n',title:'Reading the Rings of a Tree',text:[
  'If you look at the cut end of a tree trunk, you can see a pattern of rings, like ripples in a pond.',
  'Each ring is one year of the tree\'s life.',
  'Counting the rings tells you how old the tree was.',
  'Every year, a tree grows a new layer of wood just under its bark.',
  'In spring and early summer, growth is fast, and the wood is light in color.',
  'Later, growth slows, and the wood becomes darker and denser.',
  'One light band and one dark band together make a single ring.',
  'The width of a ring also holds clues.',
  'In a year with plenty of sun and rain, the tree grows a lot, so the ring is wide.',
  'In a dry or very cold year, the ring is narrow.',
  'Scientists study rings from old trees to learn about the weather long ago.',
  'They often take a thin core with a hollow drill, so the tree does not have to be cut down.',
  'By matching patterns from many trees, they can measure time back thousands of years.',
  'A tree can be thought of as a diary of its own life.'],
 qs:[
  {t:'infer',q:'What can you tell about a year when a tree\'s ring is very narrow?',a:'The weather was dry or very cold.',
   d:['The tree was cut down early.','The tree grew a lot that year.','The wood turned light in color.'],ev:[9,8]},
  {t:'compare',q:'How is wood grown in spring different from wood grown later?',a:'Spring wood is lighter, and later wood is darker.',
   d:['Spring wood is darker, and later wood is lighter.','Spring wood is softer, and later wood is wetter.','Spring wood is thinner, and later wood is hollow.'],ev:[4,5]},
  {t:'pov',q:'How does the author see an old tree?',a:'As a record of the past',
   d:['As a danger to people','As a useless piece of wood','As a toy for scientists'],ev:[13,10]},
  {t:'vocab',q:'In this passage, "denser" means...',a:'packed more tightly',
   d:['much lighter in weight','easier to bend','brighter in color'],ev:[5]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain what tree rings can tell us',
   d:['To persuade readers to plant trees','To describe a trip to the forest','To teach how to cut down a tree'],ev:[1,2,8,10]}]},

{id:'g5n04',g:5,type:'n',title:'From Sand to Glass',text:[
  'Windows, jars, and eyeglasses all start with something as plain as sand.',
  'To make glass, workers mix sand with a little soda ash and limestone.',
  'The mixture goes into a furnace that is far hotter than any kitchen oven.',
  'At that heat, the sand melts into a glowing, thick liquid.',
  'While it is still soft, the glass can be shaped in several ways.',
  'A glassblower gathers some on the end of a long pipe and blows into it, like inflating a balloon.',
  'Factories make flat window glass in another way.',
  'They let the hot liquid float on melted tin, where it spreads out smooth and flat.',
  'Another method presses the soft glass into a mold to make jars and bottles.',
  'When the glass cools, it becomes hard and clear.',
  'Glass has a special advantage over many materials.',
  'It can be melted and shaped into new objects again and again without losing its quality.',
  'That makes glass one of the easiest things to recycle.',
  'So an old jar from your kitchen might be melted and become a brand new bottle on the shelf next year.'],
 qs:[
  {t:'infer',q:'Why do factories float melted glass on melted tin?',a:'To let it spread out smooth and flat',
   d:['To cool it down very fast','To turn it back into sand','To color it bright blue'],ev:[7,6]},
  {t:'compare',q:'How is blown glass different from window glass?',a:'Blown glass is shaped by air; window glass is floated.',
   d:['Blown glass is floated; window glass is shaped by air.','Blown glass is made of tin; window glass is made of sand.','Blown glass is pressed; window glass is blown.'],ev:[5,7]},
  {t:'pov',q:'What does the author think is special about glass?',a:'It can be recycled again and again.',
   d:['It is cheap to make.','It is heavier than most things.','It is very hard to break.'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "advantage" means...',a:'a helpful strength',
   d:['a kind of danger','an old tool','a high price'],ev:[10]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how glass is made and reused',
   d:['To persuade readers to buy windows','To tell a story about a glassblower','To compare sand with tin'],ev:[1,3,5,7,12]}]},

{id:'g5n05',g:5,type:'n',title:'Gift of the Nile',text:[
  'Ancient Egypt was mostly desert, yet one of the world\'s first great civilizations grew there.',
  'The reason was the Nile River, which flows north through the dry land to the sea.',
  'Each summer, heavy rains far to the south made the river rise and spill over its banks.',
  'When the water drained away, it left behind a layer of rich, dark mud called silt.',
  'Farmers planted wheat and barley in this fertile soil, and harvests were large.',
  'Egyptians watched the river closely, because a flood that was too high or too low could bring hard times.',
  'The Nile also gave them papyrus, a tall reed that grows along its banks.',
  'Workers cut the stems into strips, pressed them together, and dried them into smooth sheets for writing.',
  'Papyrus was lighter and easier to carry than the clay tablets used in other lands.',
  'Boats sailed up and down the river carrying grain, stone, and people.',
  'The current helped boats travel north, while the wind helped them sail south.',
  'Long ago, a Greek writer called Egypt the gift of the Nile, and it is easy to see why.'],
 qs:[
  {t:'infer',q:'Why would a flood that never came be a problem for Egyptians?',a:'Fields would get no fresh silt.',
   d:['The boats could not carry any stone.','The papyrus would grow too tall.','The desert would turn into a lake.'],ev:[3,5]},
  {t:'compare',q:'How was papyrus different from clay tablets?',a:'Papyrus was lighter and easier to carry.',
   d:['Papyrus was heavier and harder to carry.','Papyrus was used in other lands, but tablets were not.','Papyrus was made from mud, and tablets were made from reeds.'],ev:[7,8]},
  {t:'pov',q:'What does the author think about the Nile\'s importance?',a:'Egypt owed much of its success to the river.',
   d:['The river brought more trouble than good to farmers.','The desert mattered more than the river did.','Only farmers needed the river.'],ev:[11]},
  {t:'vocab',q:'In this passage, "fertile" means...',a:'good for growing crops',
   d:['dry and cracked like old clay','covered by water','hard to dig'],ev:[4]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how a river helped Egypt grow',
   d:['To persuade readers to take a trip to the desert','To tell a story about a farmer','To show how to build a boat'],ev:[1,3,4,6,11]}]}
]);

// ---- grade 6 (P2-29): 230-300 words, 5 questions: central idea, inference, figurative meaning, best evidence, author's purpose or claim ----
COMPSPEC[6]={words:[230,300],sent:24,maxSent:34,fk:10.5,need:['main','infer','figure','evidence']};
compAdd([
{id:'g6f01',g:6,type:'f',title:'The Silent Foghorn',text:[
  'Nell had lived her whole life on Gull Rock, where her grandfather kept the lighthouse.',
  'Every foggy night, the great foghorn gave three low blasts to warn the fishing boats away from the rocks.',
  'Then one gray evening, the horn coughed, rattled, and went quiet.',
  '"The motor is worn out," Grandpa said, wiping oil from his hands. "The part I need will not arrive until Friday."',
  'Nell stared out at the fog, which pressed against the window like a wet wool blanket.',
  'Three boats were still out on the water, and none of them could see the lamp through the thick air.',
  'Grandpa paced the floor, but Nell was thinking hard.',
  'She remembered the old brass bell in the shed, which her great-grandmother had rung to call the crews home.',
  '"Grandpa, a bell can carry across water too," she said.',
  'He frowned, and then a slow smile spread across his face.',
  'Together they dragged the heavy bell to the rocky edge of the island and hung it from an iron post.',
  'Nell took the rope and pulled three times, waited, and pulled three times again, the same pattern as the horn.',
  'Hour after hour her arms ached and her hands stung, but she kept the rhythm steady.',
  'Near midnight, a faint horn answered from the dark, and then another, and then another.',
  'One by one, the boats slid out of the fog and turned toward the harbor, safe.',
  'In the morning, Grandpa set the old bell on a shelf inside the lighthouse. "Some tools," he said, "just wait for their turn."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea of the story?',a:'Nell finds a new use for an old bell',
   d:'Fog is the greatest danger a lighthouse keeper faces|A broken motor can be fixed with a little oil|Grandparents always know the best way to work'.split('|'),ev:[7,8,10,11,13]},
  {t:'infer',q:'Why did Grandpa frown before he smiled?',a:'He first had to think about her idea',
   d:'He thought the bell was too valuable to use|He was upset that Nell had spoken up|He had not heard what Nell said'.split('|'),ev:[8,9]},
  {t:'figure',q:'The fog "pressed against the window like a wet wool blanket." This comparison shows that the fog was...',a:'thick and heavy',
   d:'warm and comforting|thin and patchy|quick to disappear'.split('|'),ev:[4]},
  {t:'evidence',q:'Which detail best shows that Nell kept going even though it hurt?',a:'"her arms ached and her hands stung"',
   d:'"She remembered the old brass bell in the shed"|"a faint horn answered from the dark"|"Nell stared out at the fog"'.split('|'),ev:[12]},
  {t:'purpose',q:'Why does the author end with Grandpa saying that some tools "just wait for their turn"?',a:'To show old things still have value',
   d:'To explain why the motor broke down|To hint that Grandpa will sell the bell|To show that Nell wants all new tools'.split('|'),ev:[15]}]},

{id:'g6f02',g:6,type:'f',title:'The Wobbling Robot Arm',text:[
  'Rosa had spent three weeks building a robot arm for the science fair, and she was sure it would win.',
  'It could lift a cup, turn, and set the cup down, all on its own.',
  'But on the morning of the fair, the arm shook like a leaf in the wind and spilled the cup across the table.',
  'Rosa tightened every screw, yet the wobble remained.',
  'Her classmate Dev, whose own project was only a plain chart about soil, watched from the next table.',
  '"Can I try something?" he asked quietly.',
  'Rosa hesitated, because she did not think he could possibly help.',
  'But the judges were only twenty minutes away, so she nodded.',
  'Dev did not touch the arm at all. He looked at the table and pressed on one corner.',
  '"Your table is uneven," he said. "Every time the arm swings, the whole thing rocks."',
  'Rosa felt her cheeks grow warm. She had checked every part of the robot except the one thing under it.',
  'Dev folded a card into a small square and slid it beneath the short leg.',
  'The arm lifted the cup, turned, and set it down without a drop spilled.',
  'The judges did not give Rosa the first prize, which went to a team with a solar oven.',
  'But they praised her robot, and Rosa walked straight to Dev\'s table.',
  '"Your sharp eyes saved my project," she said. "I am sorry I thought yours was too simple to matter."'],
 qs:[
  {t:'main',q:'What is the central idea of this story?',a:'Help can come from unexpected people',
   d:'Science fairs are won by the best builders|A wobbly robot can never be repaired|Charts are better projects than robots'.split('|'),ev:[4,9,12,15]},
  {t:'infer',q:'Why did Rosa\'s cheeks grow warm?',a:'She was embarrassed by her own mistake',
   d:'She was angry that Dev had touched her robot|She was excited about winning the prize|She was hot from standing near the table'.split('|'),ev:[9,10]},
  {t:'figure',q:'The arm "shook like a leaf in the wind." This means the arm was...',a:'trembling and unsteady',
   d:'moving smoothly and silently|spinning in fast circles|breaking into small pieces'.split('|'),ev:[2]},
  {t:'evidence',q:'Which detail shows that Rosa at first looked down on Dev?',a:'"she did not think he could possibly help"',
   d:'"Rosa tightened every screw"|"The judges did not give Rosa the first prize"|"he asked quietly"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author mention that the first prize went to a team with a solar oven?',a:'To show winning was not the main point',
   d:'To suggest that the judges were not fair|To explain why Dev\'s chart did not win|To show that robots never win prizes'.split('|'),ev:[13,14,15]}]},

{id:'g6f03',g:6,type:'f',title:'Water for Alder Creek',text:[
  'By midsummer, the spring that fed the village of Alder Creek had slowed to a trickle.',
  'Gardens drooped, and the town\'s only pump coughed up more air than water.',
  'Neighbors gathered in the square, and the talk grew louder with every minute.',
  '"We should dig a deeper well," said one man. "Or haul water from the lake," said another.',
  'Twelve-year-old Teo listened from the back, holding a bucket he knew was nearly empty.',
  'Both plans would take weeks, and weeks was longer than the gardens could wait.',
  'He thought about the spring itself. A storm last month had knocked trees across the hillside path, and no one had gone up to look.',
  '"Maybe the water is not gone," he said. "Maybe it is only stuck."',
  'A few adults smiled kindly, but nobody moved.',
  'So the next morning, Teo and his sister Ana climbed the hill alone, carrying gloves and a shovel.',
  'Near the top, they found the channel jammed with branches, leaves, and one broken log, with a pool of clear water backed up behind it.',
  'The two of them tugged and lifted for an hour, until their arms shook.',
  'When the last branch slid free, the water leapt forward and raced down the channel, laughing over the stones.',
  'By afternoon, the pump in the square was running strong again.',
  'The villagers were quiet for a moment. Then the man who had wanted a new well tipped his hat to Teo.',
  '"Next time," he said, "we ask the spring before we dig."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'A close look can beat a big plan',
   d:'A village should always dig a deeper well|Storms are the cause of every dry summer|Children are stronger than adults in a crisis'.split('|'),ev:[6,7,10,12,15]},
  {t:'infer',q:'Why did the adults smile kindly but not follow Teo?',a:'They doubted a boy\'s guess was worth a climb',
   d:'They were too busy hauling water from the lake|They had already cleared the hillside path|They were afraid of the steep hill'.split('|'),ev:[7,8]},
  {t:'figure',q:'The water raced down the channel, "laughing over the stones." This phrase suggests the water was moving...',a:'quickly and happily',
   d:'slowly and angrily|quietly and carefully|coldly and silently'.split('|'),ev:[12]},
  {t:'evidence',q:'Which sentence best shows that the storm caused the problem?',a:'"A storm last month had knocked trees"',
   d:'"Gardens drooped"|"Neighbors gathered in the square"|"The two of them tugged and lifted for an hour"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author end with the man\'s remark about asking the spring before digging?',a:'To show that the adults learned from Teo',
   d:'To show that he still wants a new well|To explain how the pump was fixed|To suggest that the spring will dry up again'.split('|'),ev:[14,15]}]},

{id:'g6f04',g:6,type:'f',title:'Marisol\'s Map',text:[
  'When Marisol\'s family moved to Pine Street, the whole neighborhood felt like a book written in a language she could not read.',
  'Every house looked the same to her, and every face belonged to a stranger.',
  'At school she ate lunch quietly and counted the minutes until she could go home.',
  'One rainy Saturday, she took out a pencil and a big sheet of paper and began to draw a map of the street.',
  'She drew her own house first, then the corner store, then the crooked maple tree by the bus stop.',
  'But soon she ran out of things to draw, and the map stayed mostly empty, like a table set for guests who had not arrived.',
  'The next day she carried the map up the street and knocked on a door.',
  '"I am making a map," she said, her voice barely a whisper. "Is there anything on this block that should be on it?"',
  'The woman who answered laughed. "You must add the pond behind the library, where the ducks sleep!"',
  'At the next house, a boy told her about a shortcut through the alley, and at the third, an old man described a bakery that opened at five every morning.',
  'By dusk, Marisol\'s paper was crowded with ink, arrows, and tiny drawings, and her pencil had worn down to a stub.',
  'More than that, she now knew eleven names she had not known before.',
  'On Monday, she pinned the map to the school bulletin board, and soon a small crowd gathered.',
  '"That is my street!" someone shouted. "You forgot the dog park!"',
  'Marisol grinned, picked up her pencil, and added it.'],
 qs:[
  {t:'main',q:'What is the central idea of the story?',a:'Reaching out turns a strange place into home',
   d:'Drawing is the best way to pass a rainy day|Every neighborhood has a pond with ducks|Shy people should not move to a brand new town'.split('|'),ev:[2,7,11,12,14]},
  {t:'infer',q:'Why was Marisol\'s voice barely a whisper at the first door?',a:'She felt shy about knocking',
   d:'She did not want anyone else to hear|She was tired from all her drawing|She was angry about moving away'.split('|'),ev:[7]},
  {t:'figure',q:'The neighborhood felt "like a book written in a language she could not read." This means it seemed...',a:'strange and hard to understand',
   d:'full of libraries and stories|bright and easy to enjoy|noisy and crowded with visitors'.split('|'),ev:[0,1]},
  {t:'evidence',q:'Which detail best shows that the map did more than show places?',a:'"eleven names she had not known before"',
   d:'"her pencil had worn down to a stub"|"the crooked maple tree by the bus stop"|"a bakery that opened at five every morning"'.split('|'),ev:[11]},
  {t:'purpose',q:'Why does the author end with Marisol adding the dog park?',a:'To show she now belongs on the street',
   d:'To prove that her first map was wrong|To explain why dogs live on Pine Street|To suggest that she will draw a second map'.split('|'),ev:[13,14]}]},

{id:'g6f05',g:6,type:'f',title:'The Tuba and the Train',text:[
  'Jonah loved the tuba because nobody could ignore it.',
  'When he blew, the low notes rolled across the band room and rattled the music stands.',
  'Mr. Lund, the band director, kept raising his hand to ask for softer playing, but Jonah thought softer meant smaller, and he did not want to be small.',
  'Before the spring concert, the flutes and clarinets complained that they could not hear themselves.',
  '"Your tuba is a freight train," whispered one clarinet player.',
  'Jonah\'s face burned, and that night he hid his horn in the closet and decided to quit.',
  'His older sister, who played in a community orchestra, found him sulking. "Do you know what the best tuba players do?" she asked. "They listen more than they play."',
  'She explained that a tuba is like the floor of a house: if the floor is steady, everything above it can stand.',
  'The next day, Jonah took out his horn and played softly while he listened to the melody above him.',
  'For the first time, he noticed how the flutes rose and fell like birds, and how his low notes could cradle them.',
  'At the concert, he matched his volume to the clarinets in the quiet parts and swelled only when the whole band swelled.',
  'When the last chord faded, the audience stayed silent for a heartbeat, then burst into applause.',
  'Afterward, the clarinet player who had teased him smiled. "Today," she said, "I could finally hear the whole song."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'Strength helps most when it supports the group',
   d:'Band directors should always ask for louder playing|The tuba is the hardest instrument to learn|Quitting is the best answer to teasing'.split('|'),ev:[2,7,10,12]},
  {t:'infer',q:'Why did Jonah hide his horn in the closet?',a:'He felt hurt and embarrassed',
   d:'He thought the horn was broken|He wanted to trade it for a flute|He planned to practice in secret'.split('|'),ev:[4,5]},
  {t:'figure',q:'The clarinet player says, "Your tuba is a freight train." She means that Jonah\'s playing was...',a:'loud and overpowering',
   d:'slow but very pleasant|smooth and easy to follow|too quiet to be heard'.split('|'),ev:[3,4]},
  {t:'evidence',q:'Which detail shows Jonah put his sister\'s advice into action at the concert?',a:'"he matched his volume to the clarinets"',
   d:'"Jonah\'s face burned"|"hid his horn in the closet"|"the audience stayed silent for a heartbeat"'.split('|'),ev:[10]},
  {t:'purpose',q:'Why does the author include the sister\'s comparison of a tuba to the floor of a house?',a:'To show that quiet roles matter',
   d:'To explain how houses are built|To show that she dislikes loud music|To prove tubas are the loudest instruments'.split('|'),ev:[7]}]},

{id:'g6n01',g:6,type:'n',title:'Riding the Tides',text:[
  'If you stand on a beach for six hours, you will notice that the sea does not stay still.',
  'The water creeps up the sand, covers the rocks, and later slides back out again.',
  'This rising and falling is called the tide, and it follows the moon.',
  'The moon\'s gravity pulls on everything on Earth, but water can move, so the ocean bulges toward the moon.',
  'A second bulge forms on the opposite side of Earth, because the whole planet is pulled toward the moon more strongly than the far water is.',
  'As Earth spins, a coastline passes through both bulges, so most coasts have two high tides and two low tides each day.',
  'The sun pulls on the ocean as well, but its tide-making effect is only about half the moon\'s, because the sun is so much farther away.',
  'When the sun, Earth, and moon line up at new moon and full moon, their pulls combine, and the tides grow extra large.',
  'These are called spring tides, even though they have nothing to do with the season.',
  'When the moon is at a quarter phase, the pulls work against each other, and the tides are smaller, called neap tides.',
  'Tides matter to people in many ways.',
  'Sailors in shallow harbors wait for high water so that their ships will not scrape the bottom.',
  'Walkers on the shore check tide tables so that rising water does not trap them on a narrow path.',
  'Scientists understand tides so well that these tables can be printed years ahead of time.',
  'The sea may look as if it is simply breathing in and out, but it is really answering a call from the moon.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'The moon makes the ocean rise and fall',
   d:'Sailors need tables to find harbors|The sun is the strongest force on Earth|Beaches change shape every season'.split('|'),ev:[2,3,5]},
  {t:'infer',q:'Based on the passage, what would be true of a shallow harbor at low tide?',a:'Ships could scrape the bottom',
   d:'Ships could sail in more easily|The tide would be at its highest|Sailors would not need tide tables'.split('|'),ev:[11]},
  {t:'figure',q:'The sea is "answering a call from the moon." This phrase means the ocean is...',a:'reacting to the moon\'s pull',
   d:'making noise at night|chasing the moon across the sky|sending signals to sailors'.split('|'),ev:[14,3]},
  {t:'evidence',q:'Which sentence best shows that the sun has less effect on tides than the moon?',a:'"its tide-making effect is only about half the moon\'s"',
   d:'"the ocean bulges toward the moon"|"the tides grow extra large"|"these tables can be printed years ahead"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author point out that spring tides have nothing to do with the season?',a:'To clear up a possible mix-up about the name',
   d:'To argue that spring is the best time to visit a beach|To show that tides change with the weather|To explain how the sun heats the ocean'.split('|'),ev:[8]}]},

{id:'g6n02',g:6,type:'n',title:'How Bees Share Directions',text:[
  'A honeybee that finds a patch of flowers has a problem, because the news is useless unless she can tell her sisters.',
  'Bees solve this with a dance, performed in the dark hive on the upright wall of the honeycomb, where the comb becomes a message board.',
  'When the flowers are very close, the bee runs in small circles.',
  'When they are farther away, she dances a figure eight with a straight middle run, during which she wiggles her whole body.',
  'That wiggling run is called the waggle.',
  'If the waggle points straight up the comb, the flowers lie in the same direction as the sun.',
  'If it points to the right of straight up, the flowers lie to the right of the sun.',
  'The length of the waggle tells the distance, since the longer the run, the farther away the flowers are.',
  'Other bees crowd close and touch the dancer with their antennae, learning the scent of the flowers she carries.',
  'Then they fly out and find the patch for themselves.',
  'Because the sun moves across the sky, a dancer who keeps dancing for hours slowly changes her angle to match.',
  'Researchers have confirmed this code by building a small robot bee that copied the dance, and real bees flew to the place the robot pointed.',
  'A brain smaller than a sesame seed can hold a message that carries both a direction and a distance.',
  'The waggle dance is one of the few animal signals that is known to share exact information with others of its kind.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Honeybees use a dance to share where food is',
   d:'Bees build honeycombs in the dark|Robot bees can replace real bees|Flowers grow best in the direction of the sun'.split('|'),ev:[0,1,5,7,13]},
  {t:'infer',q:'What would most likely happen if a dancing bee gave the wrong angle?',a:'Other bees would search the wrong way',
   d:'The hive would move to a new tree|The other bees would stop eating honey|The flowers would grow in the new place'.split('|'),ev:[5,6,9]},
  {t:'figure',q:'The honeycomb "becomes a message board." This phrase means that the comb is...',a:'a place to share information',
   d:'a wall covered in paper notes|a surface the bees paint on|a spot where bees rest after work'.split('|'),ev:[1]},
  {t:'evidence',q:'Which sentence shows that distance is part of the dance\'s message?',a:'"the longer the run, the farther away"',
   d:'"the bee runs in small circles"|"touch the dancer with their antennae"|"the flowers lie to the right of the sun"'.split('|'),ev:[7]},
  {t:'claim',q:'Which claim does the author make about the waggle dance?',a:'It shares exact information',
   d:'It is the loudest sound a bee makes|It is easy for people to copy|It is only done by the oldest bees'.split('|'),ev:[12,13]}]},

{id:'g6n03',g:6,type:'n',title:'Roads That Built an Empire',text:[
  'More than two thousand years ago, the Roman government began paving roads that would eventually stretch across Europe, North Africa, and parts of Asia.',
  'The roads were built for soldiers, but they soon carried merchants, messengers, and ordinary travelers too.',
  'Roman engineers dug a trench and filled it in layers, with large stones at the bottom, then gravel and sand, and then a top of fitted flat stones.',
  'The surface curved slightly upward in the middle, so rain ran off into ditches on both sides and the road stayed dry.',
  'Whenever possible, the builders made the road straight, because a straight line is the shortest way to travel.',
  'Where a river or valley was in the way, they built bridges and arches, and some still stand today.',
  'Stone markers along the roads told travelers how far they were from the nearest town, a help to anyone tired or lost.',
  'Messages moved far faster than a single rider could manage, because riders changed horses at stations along the route.',
  'With such roads, the government could send soldiers to trouble spots, collect taxes, and move grain to hungry cities.',
  'Historians agree that the roads helped hold the huge empire together, like threads in a woven cloth.',
  'When the empire weakened, many roads went unrepaired, yet their routes lasted.',
  'Many highways in Europe today still follow the paths that Roman builders chose, which shows how well those paths were planned.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Roman roads helped connect a large empire',
   d:'Roman soldiers preferred to travel by river|Straight lines are always the best design|Only messengers were allowed on the roads'.split('|'),ev:[1,7,8,9]},
  {t:'infer',q:'Which conclusion is best supported by the passage?',a:'Roman engineers built roads to last',
   d:'Roman roads were built in a single year|Roman builders did not care about rain|Travelers in Rome never needed bridges'.split('|'),ev:[2,3,5,11]},
  {t:'figure',q:'The roads were "like threads in a woven cloth." This comparison shows that the roads...',a:'tied the empire together',
   d:'were made of soft fabric|were too thin to be useful|could easily be pulled apart'.split('|'),ev:[9]},
  {t:'evidence',q:'Which detail best supports the idea that Roman roads were built to last?',a:'"some still stand today"',
   d:'"The roads were built for soldiers"|"told travelers how far they were"|"riders changed horses at stations"'.split('|'),ev:[5]},
  {t:'claim',q:'Which claim does the author make about Roman roads?',a:'They helped the empire stay united',
   d:'They were more useful than Roman ships|They were built mainly for sightseeing|They caused the empire to grow too large'.split('|'),ev:[8,9]}]},

{id:'g6n04',g:6,type:'n',title:'Why Leaves Change Color',text:[
  'In spring and summer, leaves are green because they are packed with chlorophyll, a substance that captures sunlight.',
  'The tree uses that light to turn air and water into sugar, which is its food.',
  'Yet green was never the leaf\'s only color.',
  'Yellow and orange pigments called carotenoids have been in the leaf all along, hidden beneath the green.',
  'As autumn arrives, the days grow shorter and the nights cooler.',
  'The tree senses these changes and begins to seal off the base of each leaf stem, closing the tiny tubes that carry water and food.',
  'Without a fresh supply of water, the leaf stops making chlorophyll, and the green slowly fades.',
  'Now the yellow and orange are revealed, as if someone had pulled a curtain aside.',
  'Reds and purples have a different story.',
  'Some trees make a new pigment in autumn from sugars trapped in the leaf.',
  'Bright, sunny days and cool nights help produce plenty of it, which is why some years the red is more brilliant than others.',
  'Brown comes from waste left in the leaf after the other colors are gone.',
  'At last, a thin layer of cells at the base of the stem weakens, and the leaf drops.',
  'The tree is not being wasteful.',
  'By letting go of leaves it could not keep supplied through winter, when water is frozen and sunlight is weak, the tree saves its energy.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Leaf colors change as the tree changes',
   d:'Trees lose their leaves because of wind|Red is the most common color in nature|Leaves are only green in the spring'.split('|'),ev:[3,6,7,10,14]},
  {t:'infer',q:'Why might a cloudy, warm autumn make the reds less brilliant?',a:'Less red pigment would form',
   d:'The trees would grow new green leaves|The yellow pigment would turn brown|The leaves would drop in summer'.split('|'),ev:[10]},
  {t:'figure',q:'The yellow and orange are revealed "as if someone had pulled a curtain aside." This means the colors...',a:'had been hidden from view',
   d:'were painted on by the tree|were blown in by the wind|were brand new to the leaf'.split('|'),ev:[7,3]},
  {t:'evidence',q:'Which sentence best shows that yellow was in the leaf before autumn?',a:'"have been in the leaf all along"',
   d:'"the days grow shorter and the nights cooler"|"the leaf stops making chlorophyll"|"a thin layer of cells at the base"'.split('|'),ev:[3]},
  {t:'purpose',q:'Why does the author end by saying the tree is "not being wasteful"?',a:'To show leaf loss helps the tree survive',
   d:'To argue that trees should keep their leaves|To explain why leaves turn red and purple|To warn that leaves can harm a tree'.split('|'),ev:[13,14]}]},

{id:'g6n05',g:6,type:'n',title:'Coral Reefs, Cities Under the Sea',text:[
  'A coral reef looks like a garden of rock, but it is built by animals.',
  'Each coral polyp is a soft creature with tentacles, usually only a few millimeters across.',
  'A polyp takes calcium from seawater and uses it to build a hard cup of limestone around its body.',
  'When polyps die, their skeletons remain, and new polyps build on top, so a reef grows very slowly over thousands of years.',
  'Living inside the polyps are tiny algae that make food from sunlight and share some of it with the coral.',
  'This is why reefs need clear, shallow, sunlit water, and why most of them form in warm seas.',
  'Reefs cover only a tiny part of the ocean floor, yet scientists estimate that about a quarter of all ocean species spend part of their lives there.',
  'Fish hide among the branches, crabs squeeze into cracks, and young sea creatures grow up in the shelter.',
  'A reef is a crowded city with food, homes, and nurseries all in one place.',
  'Reefs also protect coastlines by breaking the force of waves during storms.',
  'But corals are sensitive to change.',
  'If the water becomes too warm, polyps push out their algae and turn pale, an event called bleaching.',
  'A bleached coral is not yet dead and may recover if cooler water returns soon.',
  'That is why keeping ocean water clean and cool matters so much to reefs.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Reefs are animal-built homes for sea life',
   d:'Reefs are made of rocks that grow in the dark|Warm water is harmful to all ocean animals|Polyps live longer than other sea creatures'.split('|'),ev:[0,2,6,8]},
  {t:'infer',q:'Why would a reef most likely fail to grow in deep, dark water?',a:'The algae inside need sunlight',
   d:'Crabs cannot live in the cold|Waves would break the limestone cups|Polyps cannot make calcium at all'.split('|'),ev:[4,5]},
  {t:'figure',q:'A reef is called "a crowded city." This comparison shows that a reef is...',a:'a busy place full of living things',
   d:'a place with buildings made of stone|a noisy place full of traffic|a quiet place where few animals live'.split('|'),ev:[8,7]},
  {t:'evidence',q:'Which detail best supports the claim that reefs are important to ocean life?',a:'"about a quarter of all ocean species"',
   d:'"usually only a few millimeters across"|"a hard cup of limestone"|"push out their algae and turn pale"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author explain bleaching near the end of the passage?',a:'To show how a change in water can harm a reef',
   d:'To prove that corals are dead rock|To explain how polyps build limestone|To argue that reefs should be moved to cooler seas'.split('|'),ev:[10,11,13]}]}
]);
/* START-DIET (owner decision 2026-12-08: start-up diet): the last file of the lazy part comp, after d-comp.js. LEARN-2's passages (part
   hints) go AFTER the 50 of d-comp.js (saved review items keep a passage by its position, q.bk.bp): when hints came in first, it found no
   passages and added nothing, so it is asked again here (it adds once; tools/test.js reads the data last, so there it adds nothing). */
if (LEARN_W2 && typeof lw2On == 'function') lw2On(); // LEARN_W2: 39w-learnw2.js

var COMP_VER='v225'; // last line: the whole file ran (checked by dataReady() before the app starts)
