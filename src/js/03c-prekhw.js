/* PREK-HOME: new Pre-K and K words, off until the owner approves (docs/PROGRESS.md PREK-HOME). Every use is behind PREKH_W1
   (tools/test.js PREK-HOME); preview ?prekhomewords=1 on localhost, 127.0.0.1, *.vercel.app only (learnW1Preview, 03b-learnw.js) */
var PREKH_W1 = false;
const PKHW = { maze: 'Tap where the bear should go.' };
try { if (typeof location != 'undefined' && learnW1Preview(location, typeof PLAY != 'undefined' && PLAY.on, 'prekhomewords')) PREKH_W1 = true; } catch (e) {}
