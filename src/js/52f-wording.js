/* ---------- owner decision 2026-12-15: round-2 wording (play-test rounds 1 and 2) ----------
   The lines the owner approved on 2026-12-15, word for word (WORDING-voice.md 1 and 2, WORDING-content.md draft 1). They are in teach12,
   the part every lesson loads right after teach (lsParts, 42b-lstop.js), because teach is at its 150 KB line. Until this part is in,
   each hook falls back to the line it had before (52-lesson.js).
     again   Show's one retry (LS.rtItem): the missed item asked again opens with it, in place of "show me" (showMe)
     hintGo  a lesson retry with no picture, older tones only (LS.answer): a pointer to the hint on the screen, said only when the item
             has a hint (shown with the retry); the little one has none: it always says its help line, as before
     notYet  the end card of a lesson not passed (LS.end), its title and first line, in place of "Great learning today!", while its
             next stop is still shut (LS.record's next); with the next stop open (a stop passed before) it stays "Great learning today!"
   The little one's "again" and "notYet" are recorded in the teacher voice (node tools/en-audio.js --teach, owner approval 2026-12-15);
   the older ages' new sentences are the tablet's voice (NO_REC in tools/en-audio.js); a sentence they share with the little one's
   lines ("Let's try that part again.", "Try again.") plays its recording, as every recorded sentence does (REC-ALL). */
Object.assign(LS_TONE.little, {again: "Let's try that part again. Show me!", hintGo: ''});
Object.assign(LS_TONE.kid, {again: "Let's try that part again. You've got this.", hintGo: 'Look at the hint. Try again.'});
Object.assign(LS_TONE.teen, {again: 'One more go at that part.', hintGo: 'Read the hint, then try again.'});
Object.assign(LS_TONE2.little, {notYet: "Good try! Let's learn it once more to open the next stop."});
Object.assign(LS_TONE2.kid, {notYet: 'Good try. One more run opens the next stop.'});
Object.assign(LS_TONE2.teen, {notYet: 'Close. Run it once more to unlock the next stop.'});
