// BLEND: the speech-sound clips of the blending and segmenting stops (owner approved recording them 2026-12-08: "yes record the sounds").
//   node tools/blend-audio.js <dir>   copy <dir>/<id>.ogg for every sound of SOUNDS into audio/blend/<id>-<hash>.ogg (byte for byte, never
//                                     re-encoded), write src/data/d-blend-audio.js (part blend), delete files the manifest no longer names
//   node tools/blend-audio.js         check only: every file is there and named by its bytes
// How the clips were made (2026-12-08, the scratchpad of the BLEND job; the listening table there): xAI text to speech, the teacher voice
// luna at speed 0.95 (the letter sounds' voice, tools/letter-audio.js), WAV 24 kHz. Text to speech says letter names for letters ("ess
// aitch"), so each sound is cut out of a recording where it is clean (tools/blend-cut.py, the recipe in SOUNDS):
//   pre     a voiceless sound at the start of a word, cut just before the voice starts (p from "pit", sh from "shh"): no "uh" after it
//   vowel   the vowel between two voiceless sounds (a from "hat"), stretched to 230 ms with the pitch kept (WSOLA)
//   cons N  a voiced sound at the start of a word, up to N ms into the vowel (b from "bat", 30 ms: a very short "uh", as teachers clip it)
//   coda    a voiced sound at the end of a word (ng from "ring")
//   head N  the first N ms of a held sound ("Nnn.", "sss"); whole: the held sound; letter M: the "mmm" of the owner-approved letter clip
// then 10 ms fades, the sound at -20 dBFS RMS (peak at most -1 dBFS), 20 ms of silence before and 250 ms after (the gap between the sounds
// of a word), Opus 16 kbps mono in Ogg (as tools/voice-audio.js). Each clip was checked three ways, and only clips that passed are here:
//   1. xAI speech to text on the clip alone: never a letter name with a vowel ("bee", "em", "zee"); it hears most held sounds as nothing,
//      even the owner-approved "mmm" and "rrr" of the letter clips, so this check alone cannot say which sound it is
//   2. analysis: how long it is, how much of it is voiced, and how much is vowel-like (letter names score 60-280 ms of vowel; the
//      voiceless clips 0, the held clips 0 to 40, the voiced stops 20 to 40)
//   3. speech to text on the clip inside carrier words made with other recordings (/m/ + the "at" of "hat" must be heard as "mat"):
//      at least 2 carriers and at least 40% of them (a long vowel: or its vowel heard, "Site" for i_e).
// The sounds ("sss", "buh") are never shown: the app shows letters, pictures and dots, and plays the clip (58n-blend.js); t is what the
// tablet's voice says where a clip cannot play. tools/test.js "BLEND" checks the files, the manifest, the budget and sw.js.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..');
const DIR = 'audio/blend/', EXT = '.ogg', VOICE = 'luna', SPEED = 0.95;
const MANIFEST = path.join(ROOT, 'src', 'data', 'd-blend-audio.js');
// id: [IPA, as in, recipe (the recorded text and the cut), stand-in for the tablet's voice]
const SOUNDS = {
  p: ['p', 'pig', 'pen pre, then tools/blend-ptone.py 2500 0 (the high band rolled off: the owner heard the first p, cut from "pit", as t)', 'puh'], t: ['t', 'top', 'tip pre', 'tuh'], k: ['k', 'cat, duck', 'kit pre', 'kuh'], ch: ['tʃ', 'chick', 'chip pre', 'chuh'],
  th: ['θ', 'moth', 'think pre', 'thh'], f: ['f', 'fish', 'fish pre', 'fff'], s: ['s', 'sun', 'sss head 300', 'sss'], sh: ['ʃ', 'ship', 'shh head 300', 'shh'],
  h: ['h', 'hat', 'hat pre', 'hhh'], m: ['m', 'map', 'letter M head 320', 'mmm'], n: ['n', 'nose', 'Nnn. head 320', 'nnn'], ng: ['ŋ', 'swing', 'ring coda', 'ng'],
  l: ['l', 'leaf', 'lip cons 0, held to 260 ms', 'lll'], r: ['r', 'red', 'rrrrat, the r', 'rrr'], v: ['v', 'van', 'vet cons 0', 'vvv'],
  z: ['z', 'nose', 'zoo cons 0, held to 260 ms', 'zzz'], dh: ['ð', 'this', 'thththat, the th', 'thh'], b: ['b', 'bat', 'bat cons 30', 'buh'],
  d: ['d', 'dog', 'dot cons 40', 'duh'], g: ['g', 'pig', 'got cons 15', 'guh'], j: ['dʒ', 'jet', 'jet cons 40', 'juh'], w: ['w', 'web, whale', 'wet cons 40', 'wuh'],
  y: ['j', 'yes', 'yes cons 30', 'yuh'],
  a: ['æ', 'cat', 'hat vowel', 'aa'], e: ['ɛ', 'bed', 'pet vowel', 'eh'], i: ['ɪ', 'pig', 'pit vowel', 'ih'], o: ['ɑ', 'dog', 'hot vowel', 'ah'],
  u: ['ʌ', 'sun', 'hut vowel', 'uh'], oo: ['u', 'moon', 'hoot vowel', 'oo'], uu: ['ʊ', 'book', 'foot vowel', 'uh'],
  ae: ['eɪ', 'cake, mail', 'hate vowel', 'ay'], ee: ['i', 'bee, leaf', 'heat vowel', 'ee'], ie: ['aɪ', 'kite', 'high vowel', 'eye'],
  oe: ['oʊ', 'bone, boat', 'hope vowel', 'oh'], ue: ['ju', 'cube', 'cute vowel', 'you'], ar: ['ɑr', 'car', 'heart vowel', 'ar'],
  or: ['ɔr', 'horn', 'fort vowel', 'or'], er: ['ɝ', 'shirt', 'hurt vowel', 'er'], ow: ['aʊ', 'cow, mouth', 'pout vowel', 'ow'], oi: ['ɔɪ', 'soil', 'hoist vowel', 'oy'],
};
const fileOf = (id, b) => id + '-' + crypto.createHash('sha256').update(b).digest('hex').slice(0, 10);
const IDS = Object.keys(SOUNDS);
const manifest = () => fs.existsSync(MANIFEST) ? Function(fs.readFileSync(MANIFEST, 'utf8') + ';return EN_BLEND')() : null;

function write(files) {
  const ids = IDS.filter(id => files[id]);
  const s = '/* BLEND: the speech-sound clips (owner approved recording them 2026-12-08), audio/blend/; t: the tablet voice\'s stand-in (never shown). BUILT by tools/blend-audio.js: never edit by hand */\n'
    + 'const EN_BLEND={dir:' + JSON.stringify(DIR) + ',ext:' + JSON.stringify(EXT) + ',voice:' + JSON.stringify(VOICE) + ',f:{\n'
    + ids.map(id => id + ':' + JSON.stringify(files[id])).join(',') + '},\nt:{'
    + ids.map(id => id + ':' + JSON.stringify(SOUNDS[id][3])).join(',') + '}};\n';
  fs.writeFileSync(MANIFEST, s);
}

function main() {
  const src = process.argv[2], dir = path.join(ROOT, DIR);
  if (!src) { // check only
    const M = manifest(), bad = [];
    if (!M) { console.log('no manifest'); process.exitCode = 1; return; }
    for (const id of Object.keys(M.f)) { const p = path.join(dir, M.f[id] + EXT); if (!fs.existsSync(p) || fileOf(id, fs.readFileSync(p)) !== M.f[id]) bad.push(id); }
    console.log(bad.length ? 'not matching: ' + bad.join(' ') : Object.keys(M.f).length + ' blend sounds match the manifest');
    if (bad.length) process.exitCode = 1;
    return;
  }
  fs.mkdirSync(dir, { recursive: true });
  const files = {};
  for (const id of IDS) {
    const p = path.join(src, id + EXT);
    if (!fs.existsSync(p)) { console.log('no clip for ' + id + ' (not shipped: it did not pass the checks; no word with it is used)'); continue; }
    const b = fs.readFileSync(p);
    files[id] = fileOf(id, b);
    fs.writeFileSync(path.join(dir, files[id] + EXT), b);
  }
  const keep = new Set(Object.values(files).map(f => f + EXT));
  for (const f of fs.readdirSync(dir)) if (!keep.has(f)) fs.unlinkSync(path.join(dir, f));
  write(files);
  console.log(Object.keys(files).length + ' blend sounds: ' + Object.values(files).reduce((s, f) => s + fs.statSync(path.join(dir, f + EXT)).size, 0) + ' bytes');
}

module.exports = { DIR, EXT, VOICE, SPEED, SOUNDS, IDS, fileOf, MANIFEST, manifest };
if (require.main === module) main();
