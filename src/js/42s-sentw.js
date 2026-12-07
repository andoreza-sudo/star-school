// SENT-W: Sentence Workshop stops (part hints, 39z-sentw.js); off until the owner approves the words
var SENT_W1 = false;
try { if (learnW1Preview(location, PLAY.on, 'sentwords')) SENT_W1 = true; } catch (e) {}
let SWF = 0;
const swWarm = p => SENT_W1 && !SWF && p == 'read' && partLoad('hints').then(k => { if (k && !SWF) { SWF = 1; swApply(); if (MAPP == p && $('#map')) pathMap(p); } });
