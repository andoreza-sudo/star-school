# Owner decisions 2026-12-18 (round-4 play-test fixes, round 5)

- "Fix the rest": round-4 fixes C1-C6 and D1-D8 (/tmp scratch FINDINGS-r4.md; tests R5-C*, R5-D-*).
- Lesson retry, option A: a first Show miss re-asks the same item before any answer is given; the answer and its hint come after a
  second miss (R5-D-9).
- Recorded in the teacher voice: "Game time is full for today." and "All done? Tap the check!" (tools/en-audio.js).
- "Approve all three" (2026-12-19):
  1. Placement stops at the first land with a miss; the check "placed within one world" is lowered from 95% to 80% (now 83.9%; at most
     1% placed more than one world too high, now 0.1%).
  2. Daily Review and Mixed Practice never take the repeat-play cut (ptCalc, 58-playtime.js); the daily max still caps play.
  3. With "Sound effects and recorded voices" off, the Spanish word recordings keep playing (esaCan, 12-speech.js); every other
     recording is muted.
