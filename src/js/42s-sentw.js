var SENT_W1 = true; // owner approved 2026-12-08
try{if(learnW1Preview(location,PLAY.on,'sentwords'))SENT_W1=true}catch(e){}
const swWarm=p=>SENT_W1&&p=='read'&&!SK.wsent&&partLoad('hints').then(k=>{if(k&&swApply()&&MAPP==p&&$('#map'))pathMap(p)});
