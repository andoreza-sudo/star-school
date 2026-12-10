// ESVOW: the recordings of the Spanish vowel stop Las Vocales (owner approved building it and recording its lines 2026-12-10,
// docs/drafts word list words/spanish-k.md, vowels only). 13 clips in audio/esvow/, named like the other recordings (the hash of the
// recipe, the voice and the text), listed in src/data/d-esvow-audio.js (ESV_AUDIO, in the lazy part esvow: never in a start-up list).
//   node tools/esvow-audio.js          check only: every clip is there, the manifest is what this tool writes, no stray file
//   node tools/esvow-audio.js --rec    record the clips that have no file (xAI text to speech; the network proxy adds the key: the
//                                      request carries "Authorization: Bearer proxy-injected"), write the manifest, delete stray files
//   node tools/esvow-audio.js --dry    print what --rec would send (no API call, nothing written)
//   node tools/esvow-audio.js --write  write the manifest only (no API call), e.g. after the teacher's recordings changed
// What is recorded (the approved lines only, word for word):
//   - the English frame of each card, "In Spanish, A says" ... "In Spanish, U says": the teacher voice (luna, English, speed 0.95,
//     the recipe of the teacher lines, TEACH_FORMAT in tools/en-audio.js)
//   - the five Spanish vowel sounds a e i o u, and the keywords said alone that had no bare recording (avión, uvas, isla): the
//     Spanish recipe of tools/es-audio.js (es-MX, speed 0.9, FORMAT there) in the voice Leo, the voice of escuela and oso, the two
//     keywords already recorded bare (ES_AUDIO), so the Spanish of every card is one speaker
// The recipes are imported, so a clip's name is the name tools/es-audio.js or tools/en-audio.js would give the same line.
// The manifest also names the teacher's existing recordings of the two prompts (TEACH lines: audio/teach/, from src/data/d-teach-audio.js,
// nothing recorded here), so the part plays them without the lessons' manifest, and they stay out of the start-up list EN_TEACH0
// (tools/en-audio.js teachStart skips this part's files).
// ESLET (owner decision 2026-12-10: the other two stops, Letras y Sonidos and Más Letras, recordings approved): 32 more clips, the same
// recipes and voices: the 14 English frames ("In Spanish, M says" ... "In Spanish, enye says" for ñ), the 14 Spanish sounds (held:
// mmm sss lll nnn rrr fff jjj; a syllable for the stops: pa ti di ca ga ba; ño) and the keywords said alone that had none (nariz,
// diente, flor, jirafa). Text to speech says a letter's name for a bare run of letters ("jjj": "jota jota jota", "lll": "ele"), so a held
// sound is recorded from a spelling that it holds (SEND: "Mmm...", "sssss"; for the Spanish j, the breathy /x/, the Cyrillic "Хххх...",
// which it says as that sound and never as a name; the trials and their analysis are in the ESLET job's scratchpad). A clip with a
// SEND is named by the line and the text sent, so changing the spelling records it again. Every held sound is checked: speech to text
// never hears a Spanish letter name in it, and it is long enough.
const fs = require('fs'), path = require('path');
const VA = require('./voice-audio.js'), ES = require('./es-audio.js'), EN = require('./en-audio.js');
const ROOT = path.join(__dirname, '..');
const DIR = 'audio/esvow/', EXT = '.ogg';
const MANIFEST = path.join(ROOT, 'src', 'data', 'd-esvow-audio.js');
const VOW = ['a', 'e', 'i', 'o', 'u'];
const WORDS = {a: 'avión', e: 'escuela', i: 'isla', o: 'oso', u: 'uvas'}; // the keyword of each card (shown under its drawing)
const NEW_WORDS = ['avión', 'uvas', 'isla']; // the keywords with no bare recording in ES_AUDIO (escuela, oso have one)
// ESLET: the letters of Letras y Sonidos and Más Letras, their sounds, and the keywords with no bare recording (the rest are ES_AUDIO's)
const LET = ['m', 'p', 's', 'l', 't', 'n', 'd', 'c', 'g', 'b', 'r', 'f', 'j', 'ñ'];
const SOUND = {m: 'mmm', p: 'pa', s: 'sss', l: 'lll', t: 'ti', n: 'nnn', d: 'di', c: 'ca', g: 'ga', b: 'ba', r: 'rrr', f: 'fff', j: 'jjj', 'ñ': 'ño'};
const LET_WORDS = ['nariz', 'diente', 'flor', 'jirafa'];
const SEND = {mmm: 'Mmm...', nnn: 'Nnn...', sss: 'sssss', lll: 'Lllll...', fff: 'Fffff...', rrr: 'Rrrr...', jjj: 'Хххх...'}; // see above
const frame = v => v == 'ñ' ? 'In Spanish, enye says' : `In Spanish, ${v.toUpperCase()} says`;
const REC = {
  en: {lang: 'en', speed: 0.95, voice: EN.TEACH_VOICE, format: EN.TEACH_FORMAT},
  es: {lang: 'es-MX', speed: 0.9, voice: 'leo', format: ES.FORMAT},
};
// [text, recipe]: the 13 + 32 lines in the order of the manifest
const LINES = [...VOW.map(v => [frame(v), 'en']), ...VOW.map(v => [v, 'es']), ...NEW_WORDS.map(w => [w, 'es']),
  ...LET.map(v => [frame(v), 'en']), ...LET.map(v => [SOUND[v], 'es']), ...LET_WORDS.map(w => [w, 'es'])];
const fileOf = (t, r) => VA.fileOf(REC[r].format, REC[r].voice, SEND[t] && r == 'es' ? t + '\n' + SEND[t] : t);
const TEACH = ['Tap the letter it starts with.', 'Look at the letter.', 'Find a picture that starts with it.']; // the prompts, sentence by sentence
const teachLines = () => Function(fs.readFileSync(path.join(ROOT, 'src', 'data', 'd-teach-audio.js'), 'utf8') + ';return EN_TEACH')();

function manifestText() {
  return '/* ESVOW, ESLET: the recordings of Las Vocales, Letras y Sonidos and Más Letras (owner approved 2026-12-10), audio/esvow/: text -> [file, en|es]. BUILT by tools/esvow-audio.js: never edit by hand */\n'
    + 'const ESV_AUDIO={dir:' + JSON.stringify(DIR) + ',ext:' + JSON.stringify(EXT) + ',lines:{\n'
    + LINES.map(([t, r]) => JSON.stringify(t) + ':[' + JSON.stringify(fileOf(t, r)) + ',' + JSON.stringify(r) + ']')
      .concat(TEACH.map(t => JSON.stringify(t) + ':[' + JSON.stringify(teachLines().lines[t] || '') + ',"en",' + JSON.stringify(EN.TEACH_DIR) + ']')).join(',\n') + '}};\n';
}

function check() {
  const p = [], dir = path.join(ROOT, DIR), want = new Set(LINES.map(([t, r]) => fileOf(t, r) + EXT));
  for (const f of want) if (!fs.existsSync(path.join(dir, f))) p.push('missing ' + DIR + f);
  const T = teachLines();
  for (const t of TEACH) if (!T.lines[t] || !fs.existsSync(path.join(ROOT, EN.TEACH_DIR, T.lines[t] + EXT))) p.push('no teacher recording of ' + t);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (!want.has(f)) p.push('stray ' + DIR + f);
  if (!fs.existsSync(MANIFEST) || fs.readFileSync(MANIFEST, 'utf8') !== manifestText()) p.push('src/data/d-esvow-audio.js is not what tools/esvow-audio.js writes');
  return p;
}

async function main() {
  const a = process.argv.slice(2);
  if (a.includes('--write')) { fs.writeFileSync(MANIFEST, manifestText()); console.log('wrote ' + MANIFEST); return; } // the manifest only (no API call)
  if (!a.includes('--rec') && !a.includes('--dry')) {
    const p = check();
    console.log(p.length ? p.join('\n') : LINES.length + ' Spanish letter-sound clips match the manifest');
    if (p.length) process.exitCode = 1;
    return;
  }
  let sent = 0, failed = [];
  for (const r of ['en', 'es']) {
    const o = REC[r], jobs = LINES.filter(x => x[1] == r).map(([t]) => ({text: t, send: r == 'es' && SEND[t] || undefined, voice: o.voice, file: fileOf(t, r)}));
    // an English frame must be heard as written (speech to text); a Spanish vowel is too short for it, so only its length is checked;
    // a held sound (SEND) must be long enough and never heard as a Spanish letter name
    const NAMES = /\b(jota|ele|efe|ese|eme|ene|erre|hache|equis|ka|j j|l l)\b/i;
    const ck = r == 'en' ? (j, f) => { const h = String(VA.stt(f, 'en') || '').toLowerCase().replace(/[^a-z ]/g, '');
      return h.includes('spanish') && /\bsays$/.test(h.trim()) ? null : 'heard "' + h + '"'; } // nothing after "says" (a take once added "says Z")
      : (j, f) => VA.durMs(f) < 150 ? 'too short' : j.send && (VA.durMs(f) < 500 || NAMES.test(VA.stt(f, 'es') || '')) ? 'not held: ' + VA.stt(f, 'es') : null;
    const res = await VA.record(jobs, {dir: DIR, ext: EXT, lang: o.lang, speed: o.speed, dry: a.includes('--dry'), check: ck});
    sent += res.sent; failed = failed.concat(res.failed);
  }
  if (a.includes('--dry')) return;
  fs.writeFileSync(MANIFEST, manifestText());
  const keep = new Set(LINES.map(([t, r]) => fileOf(t, r) + EXT)), [gone, bytes] = VA.prune(DIR, EXT, keep);
  console.log(`characters sent ${sent}; deleted ${gone} stray files; ${keep.size} clips, ${bytes} bytes`);
  if (failed.length) process.exitCode = 1;
}

module.exports = {DIR, EXT, MANIFEST, VOW, WORDS, NEW_WORDS, LET, SOUND, LET_WORDS, SEND, LINES, TEACH, REC, fileOf, manifestText, check};
if (require.main === module) main();
