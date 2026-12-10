# Early lessons plan: the Pre-K to 2nd grade stops with no lesson

status: draft for the owner (no app code, no recordings)
made: 2026-12-10 by Claude, from v230 (7eef6222), branch lessondraft
the lessons themselves: docs/drafts/EARLY-LESSONS.md

## 1. How the stops were found

Every stop of the four maps was listed by loading the app in Node (tools/es-audio.js
loadApp, as tools/author.js does) with the feature words that are on at v230 applied
(DEEP-15, DISC-46, ES-MORE, Sentence Workshop, MATH-GAPS, BLEND, ESVOW, Pre-K Feelings and
Little Scientist). A stop "has a lesson" when `lsHasScript(id)` is true (LESSONS or
LS_DRAFTED, 52b-know.js), the same test the lesson stops (LS_STOPS, 42b-lstop.js) are
checked against. A stop is Pre-K to 2nd grade when its world's grade tag is -1 to 2
(Spanish: the map is the same for every grade, see below).

The count is larger than the "about 25" expected: **25 math stops alone** have no lesson,
plus 19 reading, 8 Discover and 9 Spanish stops a Pre-K or K child sees. **61 stops are
drafted.** Not drafted (section 3): the 2 MATH-GAPS stops of grades 1 and 2, and 50 other
Spanish stops (9 Read stops a Kindergartner sees, 41 for 1st grade and up).

## 2. The 61 stops, the control each uses, and the new sentences each needs

"New sentences" counts the sentences a lesson adds to the teacher recordings: the fixed
sentences of its Explore, Name it, Together, Check me (lines with {ans}) and Show lines,
and the repair line of each new misconception code, the way tools/en-audio.js collects
them (a sentence with a {slot} or a Spanish word is said by the tablet's voice or the
Spanish recordings, not recorded here). A sentence two lessons share is counted once, at
the first lesson in this table. Reasons (the pet's "Oops" lines) are not recorded today
and are not counted.

| # | Stop | Map, world, grade | Control (existing unless marked) | New control | New code | New sentences | Characters |
|---|------|-------------------|----------------------------------|-------------|----------|---------------|------------|
| 1 | Trace Numbers (trace1) | Math, Tiny Town, Pre-K | trace kind + TR.demo in a lesson (new glue); choice | none | none | 13 | 273 |
| 2 | Little Scientist (lsci1) | Math, Tiny Town, Pre-K | Discover shape (TEACH-5S) on the PKX pictures; choice | none | none | 8 | 188 |
| 3 | Hear 11 to 20 (pk_num3) | Math, Shape Garden, K | ten frames (frame, as pk_count3); numeral choice | none | none | 9 | 201 |
| 4 | More Shapes (shape2) | Math, Shape Garden, K | sort + choice with shape drawings (as shape1) | none | none | 11 | 280 |
| 5 | Harder Patterns (pat2) | Math, Shape Garden, K | pattern choice (as pat1) | none | unit | 9 | 236 |
| 6 | Solid Shapes (shape3) | Math, Shape Garden, K | sort + choice with solid drawings | none | flat | 14 | 346 |
| 7 | Sort by Kind (sort3) | Math, Shape Garden, K | sort kind, two picture bins; odd-one-out choice | none | sortLook | 10 | 288 |
| 8 | Where Is It (pos1) | Math, Shape Garden, K | tap kind on a scene (as Practice) | none | posFlip | 10 | 261 |
| 9 | Measure (meas1) | Math, Shape Garden, K | graph model steppers drawn as cube towers; tap kind | drawing mode | base | 11 | 279 |
| 10 | Count by 1s & 10s (cnt1) | Math, Number Meadow, K | number line with pin (line, as cnt4); rods (b10) | none | decade | 11 | 289 |
| 11 | Story Problems (story1) | Math, Number Meadow, K | frame2 / frame (as add1, sub1) | none | none | 11 | 237 |
| 12 | Story Problems 2 (story2) | Math, Candy Canyon, 1 | frame2 rows to match up (as pk_more2, miss2) | none | none | 10 | 259 |
| 13 | Story Problems 3 (story3) | Math, Ocean Reef, 1 | frame2, a known part and the whole (as miss2) | none | none | 9 | 246 |
| 14 | Measure with Cubes (meas2) | Math, Clock Tower, 1 | cube row beside an object | NEW: cube row | none | 12 | 264 |
| 15 | Picture Graphs (data1) | Math, Clock Tower, 1 | graph model as a picture graph | drawing mode | none | 8 | 172 |
| 16 | Sides & Corners (shape4) | Math, Clock Tower, 1 | tap each side or corner | NEW: tap the sides | none | 11 | 238 |
| 17 | Equal Parts (frac1) | Math, Clock Tower, 1 | cut model, parts (shade), choice | none | uneq | 8 | 226 |
| 18 | Skip Count Big (cnt3) | Math, Space Station, 2 | number line with hops (line) | none | none | 8 | 225 |
| 19 | Even or Odd (eo1) | Math, Space Station, 2 | ten frames read as pairs (frame, frame2) | none | eoMix | 12 | 255 |
| 20 | Even/Odd to 99 (eo2) | Math, Space Station, 2 | base-ten blocks (b10); even/odd sort | none | eoOnes | 11 | 254 |
| 21 | Rulers (meas3) | Math, Treasure Bay, 2 | line kind drawn as a ruler | drawing mode | none | 12 | 266 |
| 22 | Bar Graphs (data2) | Math, Treasure Bay, 2 | graph model (as data3) | none | none | 7 | 179 |
| 23 | Skip Counting More (cnt5) | Math, Treasure Bay, 2 | groups; number line with hops | none | none | 9 | 192 |
| 24 | Two-Step Stories (story4) | Math, Treasure Bay, 2 | bar model with a second box (tape, as story5) | none | none | 10 | 260 |
| 25 | Growing Patterns (pat3) | Math, Treasure Bay, 2 | number line with hops (line) | none | none | 9 | 215 |
| 26 | Trace Big Letters (trace2) | Reading, ABC Beach, Pre-K | trace kind + TR.demo (as trace1) | none | none | 3 | 86 |
| 27 | Trace Little Letters (trace3) | Reading, ABC Beach, Pre-K | trace kind + TR.demo (as trace1) | none | none | 3 | 99 |
| 28 | Feelings (feel1) | Reading, ABC Beach, Pre-K | choice of two drawn scenes (PKX) | none | kindPick | 14 | 303 |
| 29 | Put Sounds Together (blend1) | Reading, ABC Beach, Pre-K | BLEND sounds + picture choice | none | none | 11 | 261 |
| 30 | Blend and Count Sounds (blend2) | Reading, Letter Meadow, K | sound boxes; BLEND choice and order | NEW: sound boxes | sndCount | 5 | 143 |
| 31 | Blend Letter Teams (blend3) | Reading, Candy Canyon, 1 | sound boxes; BLEND choice | (sound boxes) | none | 6 | 140 |
| 32 | Blend Silent E (blend4) | Reading, Ocean Reef, 1 | sound boxes; BLEND choice | (sound boxes) | none | 5 | 118 |
| 33 | Blend Vowel Teams (blend5) | Reading, Word Workshop, 2 | sound boxes; BLEND choice | (sound boxes) | none | 3 | 91 |
| 34 | Bossy R (pic5) | Reading, Space Station, 2 | phonics shape (as pic4) | none | bossR | 6 | 161 |
| 35 | Build Bossy R (build5) | Reading, Space Station, 2 | Build shape (as build4) | none | (bossR) | 6 | 171 |
| 36 | Fill the Gap (sent4) | Reading, Word Workshop, 2 | sort kind (chip says the sentence); choice | chip text | gapSense | 11 | 270 |
| 37 | Compound Words (vocab3) | Reading, Word Workshop, 2 | pairs match (match, as vocab1); choice | none | cmpOne | 6 | 198 |
| 38 | Sentence Stories (sent5) | Reading, Word Workshop, 2 | order kind (as sent3); sentence choice | none | none | 10 | 298 |
| 39 | Read a Story (comp3) | Reading, Word Workshop, 2 | picture-story shape (as comp1, comp2) | none | stMain | 11 | 301 |
| 40 | Learn About It (info1) | Reading, Word Workshop, 2 | picture-story shape with a fact passage | none | (stMain) | 11 | 257 |
| 41 | Join Sentences (wsent1) | Reading, Word Workshop, 2 | order kind with tiles (as sent3) | none | joinWord | 13 | 354 |
| 42 | Add Details (wsent2) | Reading, Word Workshop, 2 | mark kind; choice; order with extra tiles | none | detail | 9 | 320 |
| 43 | Fix the Sentence (wsent3) | Reading, Word Workshop, 2 | sentence fixer (sfix, as gram1); mark kind | none | agree | 9 | 313 |
| 44 | Put It in Order (wsent4) | Reading, Word Workshop, 2 | order kind (as sent3) | none | none | 9 | 271 |
| 45 | Maps & Land (geo_world1) | Discover, Nature Trail, K | Discover shape (TEACH-5S) | none | dLand | 7 | 199 |
| 46 | Our Community (civ1) | Discover, Nature Trail, K | Discover shape | none | dWant | 9 | 230 |
| 47 | Seeds & Plants (sci_plant1) | Discover, Discovery Garden, 1 | Discover shape; match kind | none | dRoot | 7 | 214 |
| 48 | Weather Watch (sci_wx1) | Discover, Discovery Garden, 1 | Discover shape; match kind | none | dTool | 11 | 318 |
| 49 | Rocks, Soil & Sand (sci_rock1) | Discover, Discovery Garden, 1 | Discover shape; match kind | none | dFast | 10 | 270 |
| 50 | Ramps & Wheels (sci_mach1) | Discover, Discovery Garden, 1 | Discover shape; order kind | none | dPush | 8 | 268 |
| 51 | Long Ago & Today (civ_past1) | Discover, Discovery Garden, 1 | Discover shape | none | dPast | 11 | 292 |
| 52 | Goods & Jobs (civ_work1) | Discover, Discovery Garden, 1 | Discover shape | none | dGood | 12 | 269 |
| 53 | ¡Hola! Listen (es_greet1) | Spanish, Hola Plaza, all | Spanish shape, meaning sort | none | none | 6 | 144 |
| 54 | Colors (es_color1) | Spanish, Hola Plaza, all | Spanish shape, meaning sort on swatches | none | none | 7 | 171 |
| 55 | Numbers 1–10 (es_num1) | Spanish, Hola Plaza, all | ten frame (frame) said in Spanish; choice | none | none | 9 | 216 |
| 56 | Las Vocales (esvow1) | Spanish, Hola Plaza, Pre-K, K | Las Vocales cards in the sound sort shape (as sound1) | none | esVowEn | 8 | 215 |
| 57 | Numbers 11–20 (es_teen1) | Spanish, Fiesta Island, all | ten frames (as pk_count3) said in Spanish | none | none | 6 | 155 |
| 58 | Big Review: Listen (es_mix1) | Spanish, Gran Repaso, all | Spanish shape (el/la) | none | none | 3 | 88 |
| 59 | Feelings (es_feel1) | Spanish, La Casa, all | Spanish shape, meaning sort on drawn faces | none | none | 7 | 181 |
| 60 | Toys (es_toy1) | Spanish, La Casa, all | Spanish shape exactly (as es_animal1) | none | none | 2 | 73 |
| 61 | Nature (es_nature1) | Spanish, La Ciudad, all | Spanish shape exactly (as es_animal1) | none | none | 1 | 26 |

Totals: math 253 sentences (6,129 characters), reading 151 (4,155), Discover 75 (2,060),
Spanish 49 (1,269): **528 sentences, 13,613 characters**, plus 5 repair lines of existing
codes that no Pre-K to 2nd grade lesson uses yet (skip, rEnd, ticks, scale, oneStep: 215
characters). **About 533 new teacher sentences, about 13,800 characters.** The Pre-K
lessons' Explore and Check me lines (Pre-K never hears them; a child with no grade chosen
does) are 52 sentences of the total; the owner may drop them for Pre-K.

## 3. Stops left out of the drafts

- **MATH-GAPS, grades 1 and 2**: Same on Both Sides (eqs1, Candy Canyon) and Balance It
  (eqs2, Space Station). Left to the math lessons work in progress (the MATH-GAPS lessons,
  which the "about 1,554 lines after the math lessons" count includes). If that work does
  not cover them, they are two more lessons on the balance (mgbal) control.
- **Spanish stops a Kindergartner sees but cannot read** (the Read stops of the K cut):
  ¡Hola! Read, Read Colors, Read Numbers, Read Animals (Hola Plaza); Read Food, Read Body,
  Read Family, Read 11–20 (Fiesta Island); Big Review: Read (es_greet2, es_color2,
  es_num2, es_animal2, es_food2, es_body2, es_family2, es_teen2, es_mix2). PREK-FIX already
  plays them by picture and sound. Suggestion: one shared "read it in Spanish" lesson shape
  for all level 2 stops, its lines shared (about 1 to 2 new sentences a stop), after the
  owner says whether level 2 Spanish should have lessons at all.
- **Spanish stops for 1st grade and up** (41): es_house2, es_clothes2, es_school2,
  es_feel2, es_house3, es_clothes3, es_school3, es_toy2 (La Casa); es_days1, es_days2,
  es_months1, es_months2, es_weather1, es_weather2, es_big1, es_big2, es_time1, es_time2
  (El Tiempo); es_place1, es_place2, es_trans2, es_verb1, es_verb2, es_adj1, es_adj2,
  es_nature2 (La Ciudad); es_phrase1, es_phrase2, es_art2, es_ser1, es_ser2, es_ser3,
  es_gusta1, es_gusta2, es_sent1, es_sent2 (Las Frases); es_story1, es_story2, es_story3
  (Los Cuentos); and the side stops Letras y Sonidos and Más Letras (eslet, esmas, ESLET).
  Spanish is one map for every grade, so these are "Pre-K to 2nd grade" only in that a 1st
  or 2nd grader can reach them. Places in Town (es_place1) fits the TEACH-5S el/la shape
  exactly (about 1 new sentence) and is the cheapest next one.

## 4. Controls

Existing controls cover 52 of the 61 lessons; 9 need one of these new ones:

1. **Cube row** (meas2): a row of cubes beside a drawn object, a stepper adds or takes one
   away, the row starts at the object's end. Can be built on the graph model's stepper and
   cube drawing (52n-bench3b.js), laid flat.
2. **Tap the sides** (shape4): a drawn shape whose sides or corners the child taps one at a
   time; each lights and is counted aloud; a lit one is not counted again.
3. **Sound boxes** (blend2 to blend5): a row of boxes; each tap fills the next box and
   plays the next recorded sound of the word (a variant of the Clap button, K2MM.clap,
   52q-bench5r.js, on BLEND's recorded sounds).
4. **The trace kind inside a lesson** (trace1, trace2, trace3): KIND.trace and TR.demo are
   not used in lessons yet; the lesson items need a wrapper. The trace stops are side stops:
   a lesson stop in front of a side stop is a new case for lsGate (42b-lstop.js).

Smaller changes to existing controls (no new control): cube towers and a picture graph as
drawing modes of the graph model (meas1, data1); the line kind drawn as a ruler (meas3); a
sort chip that says its whole sentence (sent4); the Spanish lesson shape sorting into two
meaning bins instead of el and la (es_greet1, es_color1, es_feel1).

## 5. New misconception codes (28)

unit, flat, sortLook, posFlip, base, decade, uneq, eoMix, eoOnes (math); kindPick,
sndCount, bossR, gapSense, cmpOne, stMain, joinWord, detail, agree (reading); dLand, dWant,
dRoot, dTool, dFast, dPush, dPast, dGood (Discover); esVowEn (Spanish). Each needs a BUGS
entry (what the idea is, the repair line: one recorded sentence each) and an LSREP.NOTE line
for the report card. Their repair lines are written under each lesson in EARLY-LESSONS.md.
Five repair lines (decade, uneq, eoOnes, bossR, sortLook) are a sentence the lesson already
says, so they cost no extra recording.
If 28 is too many, the eight Discover codes can share one code ("picks the everyday guess
over what the look showed") at the cost of a less specific report card line.

## 6. Teacher lines and audio: an owner decision

- **The cap**: the teacher-line cap is 1,560 and about 1,554 will be used after the math
  lessons, so about 6 are free. These 61 lessons need **about 533 more sentences (about
  13,800 characters)**, about 2,087 in all. Recording them needs the owner to raise the cap
  (to about 2,100, or batch by batch), or to record only some lessons. (At v230 alone,
  tools/en-audio.js collectTeach finds 1,560 sentences: 1,470 lesson lines and 90 non-reader
  lines; the test.js bound on the lesson lines reads 1,500.)
- **The audio budget**: recorded teacher lines average about 145 bytes a character, so
  about 2.0 MB more. The recordings tools/test.js sums (audio/es, en, teach, story, disc) are
  32.0 MB now against the 33.0 MB fail limit (AUDIO_FAIL), so recording all 61 would pass it
  by about 1 MB. The budget needs raising too, or fewer lessons recorded.
- Until a lesson is recorded it can run on the tablet's voice, as drafts do today.

Lines per lesson (the table): 1 to 14 new sentences, most 8 to 12; the Spanish el/la
lessons cost 1 to 3 because their lines are shared with TEACH-5S.

## 7. Pictures needed first (no emoji as pictures)

Today's Practice shows emoji for some of these words; the lessons need drawings (ART)
before they can use them: greetings (wave, thank you, please, good morning; es_greet1),
the feelings faces (es_feel1), puzzle, piñata and teddy bear (es_toy1), sea, desert and
mountain (es_nature1), and the shopping cart, scarf, monster, yarn, shark and handbag
pictures of pic5, build5 and sent5. New drawings also for: towers standing on a box (meas1),
a picture-graph row (data1), cube rows (meas2), a strip on a ruler (meas3), and pictures
for the Kindergarten Discover sorts that are words today (island, valley, sea; needs and
wants).

## 8. Suggested order, by value to children

1. **Story Problems, Story Problems 2, Story Problems 3** (story1-3): word problems are the
   K-1 skill most often guessed at, and no lesson teaches acting a story out.
2. **Count by 1s & 10s** (cnt1) and **Hear 11 to 20** (pk_num3): counting to 100 and teen
   numbers, the Kindergarten number core.
3. **Blend and Count Sounds** (blend2) and **Put Sounds Together** (blend1): blending and
   segmenting predict early reading more than anything else the map teaches.
4. **Bossy R** and **Build Bossy R** (pic5, build5): the one 2nd grade phonics pattern
   without a lesson.
5. **Equal Parts** (frac1), **Rulers** (meas3), **Measure with Cubes** (meas2).
6. **Even or Odd**, **Even/Odd to 99** (eo1, eo2); **Picture Graphs**, **Bar Graphs**
   (data1, data2); **Two-Step Stories** (story4).
7. **Read a Story**, **Learn About It** (comp3, info1); **Fill the Gap**, **Sentence
   Stories** (sent4, sent5); **Blend Letter Teams, Silent E, Vowel Teams** (blend3-5).
8. **Skip Count Big**, **Skip Counting More**, **Growing Patterns** (cnt3, cnt5, pat3).
9. Shapes and Kindergarten geometry: **Sides & Corners, More Shapes, Solid Shapes, Where Is
   It, Measure, Sort by Kind, Harder Patterns** (shape4, shape2, shape3, pos1, meas1, sort3,
   pat2).
10. **Sentence Workshop** (wsent1-4) and **Compound Words** (vocab3).
11. **Discover**: Nature Trail (geo_world1, civ1), then Discovery Garden (sci_plant1, sci_wx1,
    sci_rock1, sci_mach1, civ_past1, civ_work1).
12. **Spanish**: Numbers 1–10, ¡Hola!, Colors, Las Vocales, Numbers 11–20, Feelings; Toys and
    Nature any time (1 to 2 sentences each); Big Review last (suggested: no lesson).
13. **Pre-K side and soft stops last**: Trace Numbers, Trace Big Letters, Trace Little
    Letters (tracing already has its own watch-me demo), Little Scientist, Feelings.

The first 14 lessons (groups 1 to 5) need about 133 new sentences (about 3,200
characters): a first batch that fits a modest raise of the cap.

## 9. Decisions for the owner

1. **The teacher-line cap and the audio budget** (section 6): raise them (about 533 more
   sentences, about 2.0 MB, over the 33.0 MB limit), record in batches, or keep some lessons
   on the tablet's voice.
2. **Scope**: draft and build all 61, or a first batch (the suggestion: groups 1 to 5).
3. **Spanish beyond the Pre-K and K stops**: lessons for the other 50 Spanish stops (section 3), and whether level 2 "Read" stops get lessons at all.
4. **Review and side stops**: no lesson for Big Review (es_mix1)? Lesson stops in front of
   the tracing side stops (trace1-3), which today never hold back the stop after them?
5. **The 28 new misconception codes** (section 5), or fewer shared ones.
6. **The four new controls** (section 4): cube row, tap the sides, sound boxes, the trace
   kind in a lesson.
7. **Pictures** (section 7) before the lessons that need them.
8. **MATH-GAPS eqs1 and eqs2**: confirm the math lessons work covers them.
9. The read-through of every line in EARLY-LESSONS.md (as for every batch).

## 10. Building it later (for the developer, not now)

Each batch so far has: its lessons in LS_DRAFTED with a batch flag (b3b, b5r, b5s, b6m) and
`node tools/author.js --read ... --batch`; the words gate (lessons run on short hand-written
fallback words until approved); LS_STOPS gains the stops; a save migration (S.lsOpen) so a
stop a child already opened is not locked behind its new lesson stop (LATEST goes up); the
simulated-children check in tools/test.js; smoke and a11y screens for each new control.
The drafts here would be turned into the JSON draft files of docs/drafts/<stop>.md by the
developer, one per stop, once the owner has read them.
