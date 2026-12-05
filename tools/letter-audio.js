// LETTER-SOUNDS: the 26 letter-sound clips the owner approved (2026-12-04), one per letter, in the teacher voice.
//   node tools/letter-audio.js <dir>   copy <dir>/A.ogg ... Z.ogg into audio/letters/<letter>-<hash>.ogg (byte for byte: never re-encoded),
//                                      write src/data/d-letter-audio.js, delete files the manifest no longer names
//   node tools/letter-audio.js         check only: every file is there and named by its bytes
// The clips were made with xAI text to speech, the voice luna (the teacher, EN_TEACH), speed 0.95, Opus 16 kbps mono, and the owner
// listened to each one with its exact spoken text (TEXT below). They are final: this tool never records or encodes anything.
// The spoken sounds ("aaa", "buh") are never shown to a child: the app shows the letter (and the picture of the example word), and plays
// the clip (letterSound in src/js/12-speech.js). tools/test.js "letter sounds LETTER-SOUNDS" checks the files, the manifest and sw.js.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const DIR = 'audio/letters/', EXT = '.ogg', VOICE = 'luna', SPEED = 0.95;
const MANIFEST = path.join(ROOT, 'src', 'data', 'd-letter-audio.js');
// the exact approved text of each clip (the short sounds, as taught to beginning readers)
const SND = {A: 'aaa', B: 'buh', C: 'kuh', D: 'duh', E: 'eh', F: 'ffff, like in fish, fan and fox', G: 'guh', H: 'hhh', I: 'ih', J: 'juh', K: 'kuh',
  L: 'lll, like in leg', M: 'mmm', N: 'nnn', O: 'o, like in octopus', P: 'puh', Q: 'kwuh', R: 'rrr', S: 'sss', T: 'tuh', U: 'uh', V: 'vuh', W: 'wuh',
  X: 'the sound at the end of fox and six', Y: 'yuh', Z: 'zzz'};
const TEXT = Object.fromEntries(Object.keys(SND).map(L => [L, `The letter ${L} says ${SND[L]}.`]));
// the spelled-out sounds, which must never be on screen (tools/test.js); the example words (fish, leg, octopus, fox) may be
const SPELLED = [...new Set(Object.values(SND).map(s => s.split(',')[0]).filter(s => !/ /.test(s) && s.length > 1))];
// a file's name: its letter, then the start of the hash of its bytes (a changed clip is a new name, so the offline cache takes it)
const fileOf = (L, b) => L.toLowerCase() + '-' + crypto.createHash('sha256').update(b).digest('hex').slice(0, 10);
const LETTERS = Object.keys(TEXT);

function write(files) {
  // the header is one line: the manifest loads at start (tools/test.js P6-03 keeps start-up 500 KB under its budget)
  const s = '/* LETTER-SOUNDS: the owner-approved letter sounds (2026-12-04), audio/letters/; t: the words (never shown). BUILT by tools/letter-audio.js: never edit by hand */\n'
    + 'const EN_LETTER={dir:' + JSON.stringify(DIR) + ',ext:' + JSON.stringify(EXT) + ',voice:' + JSON.stringify(VOICE) + ',f:{\n'
    + LETTERS.map(L => L + ':' + JSON.stringify(files[L])).join(',') + '},\nt:{\n'
    + LETTERS.map(L => L + ':' + JSON.stringify(TEXT[L])).join(',\n') + '}};\n';
  fs.writeFileSync(MANIFEST, s);
}

function main() {
  const src = process.argv[2], dir = path.join(ROOT, DIR);
  if (!src) { // check only
    const M = Function(fs.readFileSync(MANIFEST, 'utf8') + ';return EN_LETTER')(), bad = [];
    for (const L of LETTERS) { const p = path.join(dir, M.f[L] + EXT); if (!fs.existsSync(p) || fileOf(L, fs.readFileSync(p)) !== M.f[L]) bad.push(L); }
    console.log(bad.length ? 'not matching: ' + bad.join(' ') : '26 letter sounds match the manifest');
    if (bad.length) process.exitCode = 1;
    return;
  }
  fs.mkdirSync(dir, { recursive: true });
  const files = {};
  for (const L of LETTERS) {
    const b = fs.readFileSync(path.join(src, L + EXT));
    files[L] = fileOf(L, b);
    fs.writeFileSync(path.join(dir, files[L] + EXT), b);
  }
  const keep = new Set(Object.values(files).map(f => f + EXT));
  for (const f of fs.readdirSync(dir)) if (!keep.has(f)) fs.unlinkSync(path.join(dir, f));
  write(files);
  console.log('26 letter sounds: ' + Object.values(files).reduce((s, f) => s + fs.statSync(path.join(dir, f + EXT)).size, 0) + ' bytes');
}

module.exports = { DIR, EXT, VOICE, SPEED, TEXT, SPELLED, LETTERS, fileOf, MANIFEST };
if (require.main === module) main();
