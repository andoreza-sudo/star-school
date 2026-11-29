/* ---------- REC-WHY: the recorded Discover lines (part teaches; the manifest is src/data/d-disc-audio.js, BUILT by tools/en-audio.js --disc) ----------
   The Discover why lines (q.after, d-why.js) and the Canyon Trail and Volcano Ridge question lines (q.say, d-disc46.js), recorded in the
   teacher voice luna at speed 1.0, audio/disc/<file>.ogg. 1,437 full text keys would be about 150 KB, so the manifest lists only the file
   names: a file is named discH(recipe + voice + text), a 53-bit hash the tool computes with this same function (it reads it from the app),
   and EN_DISC.lines[text] is that name when the manifest has it, else undefined. tchM(t) in 12-speech.js picks EN_DISC for a line it holds,
   so say() plays it like a teacher line (one file, the tablet's voice if it fails, off with ENA.off or "Tablet voice"). */
function discH(s) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
// o: {dir, ext, voice, f (the recipe), h (the file names, space separated)} -> the manifest, with lines looked up by text
function discMan(o) {
  const H = new Set(o.h.split(' ')), pre = o.f + '\n' + o.voice + '\n';
  o.n = H.size;
  o.lines = new Proxy({}, {get: (_, k) => { if (typeof k != 'string') return undefined; const f = discH(pre + k); return H.has(f) ? f : undefined; }});
  return o;
}
