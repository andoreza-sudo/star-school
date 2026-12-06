/* PREK-HOME: new Pre-K and K words, owner approved 2026-12-06 (docs/PROGRESS.md PREK-WORDS-ON). Every use is behind PREKH_W1
   (tools/test.js PREK-HOME); preview ?prekhomewords=1 on localhost, 127.0.0.1, *.vercel.app only (learnW1Preview, 03b-learnw.js) */
var PREKH_W1 = true; // owner approved 2026-12-06 (Pre-K home words)
const PKHW = { maze: 'Tap where the bear should go.' };
try { if (typeof location != 'undefined' && learnW1Preview(location, typeof PLAY != 'undefined' && PLAY.on, 'prekhomewords')) PREKH_W1 = true; } catch (e) {}
