// BLEND (part blend): words not approved yet
var BLEND_W1=false;try{if(learnW1Preview(location,PLAY.on,'blendwords'))BLEND_W1=true}catch(e){}
const blWarm=p=>BLEND_W1&&p=='read'&&partsLoad(['blend']).then(b=>b||blApply()&&MAPP==p&&$('#map')&&pathMap(p));
