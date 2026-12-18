# Owner decisions 2026-12-16 (round-3 play-test fixes, round 4)

The owner approved all of this wording on 2026-12-16 ("Approve all wording").

| Line | Where | Who hears it |
|---|---|---|
| "Game time is full for today." | Round, Mixed Practice, Daily Review, test-out, lesson and check-in end cards, in place of the "+5 min" promises, once today's game time is full (PT_FULL, 58-playtime.js) | Lesson: every child with the lesson voice on. Other cards: non-readers |
| "All done? Tap the check!" | Pre-K/K build screens: said once if a child has built something and then waits 8 s without tapping the green Done check (PKX.DONE, 39y-prek.js) | Pre-K and K, spoken only |
| "You can do it!" (existing line) | The closing after a lesson not passed, every age (LS_TONE2.*.byeNo) | Every child with the lesson voice on |
| Test-out numbers | "N questions from this whole world. Get N-1 right…": one question per stop, at least 10 | Shown (as before) |
| "A bit of math and reading!" | Mixed Practice subtitle while nothing is learned yet (was "A bit of every subject!") | Shown |

Kept as it is: "Game time is full for today." may show while the timer still shows play time left today.

2026-12-18: the owner asked to record "Game time is full for today." and "All done? Tap the check!" in the teacher voice (luna, the little
pet's speed 0.95; tools/en-audio.js TEACH_GROUPS). Both are in the start-up list EN_TEACH0 (6,916 of its 7,000 bytes).
