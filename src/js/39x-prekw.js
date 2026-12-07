/* ---------- PREK-LESSON: the new words a Pre-K or K child sees or hears (part hints; used by 39y-prek.js, 52-lesson.js, 52m-lessons4.js) ----------
   Owner approved 2026-12-06 (PREK-WORDS-ON); every use is `PREK_W1 ? PKW.x : <the old words, or none>` (tools/test.js PREK-LESSON).
   Preview ?prekwords=1: localhost, 127.0.0.1 and *.vercel.app only (learnW1Preview, 03b-learnw.js). This part loads before a Pre-K or
   K round or lesson starts, so the uses in the lesson parts read `typeof PREK_W1 != 'undefined' && PREK_W1`. */
var PREK_W1 = true; // owner approved 2026-12-06 (Pre-K/K lesson words)
const PKW = {
  watch: 'Watch',          // the lesson step where the pet shows the idea (screen readers: the step label)
  turn: 'Your turn',       // the lesson step of the two one-try items (screen readers: the step label)
  clap: 'Clap the Syllables',  // the Pre-K syllable lesson's title, as its map stop (owner decision 2026-12-07: "clap the syllables", not "Clap the Parts")
};
try { if (typeof location != 'undefined' && learnW1Preview(location, typeof PLAY != 'undefined' && PLAY.on, 'prekwords')) PREK_W1 = true; } catch (e) {}
