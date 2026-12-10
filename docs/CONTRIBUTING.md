# Contributing to Whistlestop

(The app was called Star School until v190; owner decision 2026-11-20. The repository, the storage keys `starschool-v2...`, the
IndexedDB names, the backup fields and the `starschool-` service worker caches keep the old name on purpose, so no save is lost.)

How anyone (Andy, another person, another account, or an AI model) picks up one chunk of the roadmap and ships it.

Read this file first, every time. Then read only your chunk in [ROADMAP.md](ROADMAP.md) and the one section it points to.

---

## 1. How Andy runs this (plain language)

1. Open [PROGRESS.md](PROGRESS.md). The top says which chunk is next.
2. Start a **new** session in the `star-school` repo. Pick the model the chunk names: Sonnet for most, Opus only where the roadmap says Opus.
3. Paste the prompt from section 8 below and fill in the chunk ID. That is the whole instruction.
4. Let it work. It will build, test, commit and push, then give a short report.
5. On a tablet with wifi: open the app, close it, open it again. The version number at the bottom of the home screen should match the report. Tap around the thing that changed.
6. If something looks wrong, say so in the same session. If the session is long already, start a new one and paste the "fix" prompt from section 8.
7. One chunk per session. Start fresh for the next one. That is what keeps the cost down.

Someone else helping (different account or person): they need the GitHub repo (as a collaborator, or a fork plus a pull request) and this file. Nothing else.

Only one chunk should be in progress on `main` at a time. If two people work at once, each uses a branch (section 6).

## 2. Setup

| Need | Why | Check |
|------|-----|-------|
| Python 3 | `tools/build.py` (BRAND, v193: it copies the committed icons from `docs/brand/icons/`, no Pillow needed) | `python3 --version` |
| Pillow (`pip install pillow`), only to redraw the icons | `node tools/brand-icons.js` draws `docs/brand/icons/*.png` and `docs/brand/store/icon-512.png` from `docs/brand/*.svg` with Chrome, then Pillow optimizes them; run it only when a logo SVG changes (DESIGN_SYSTEM 6.6) | `python3 -c "import PIL"` |
| Node 18 or newer | tests and harness | `node -v` |
| Google Chrome or Chromium | screenshots and smoke test | `/usr/bin/google-chrome --version`, or set `CHROME=/path/to/chrome` |
| `cd tools && npm install` (after chunk P0-01 exists) | installs `playwright-core` only; no browser download | `tools/node_modules` exists |

No other dependencies. Nothing is installed for the app itself.

## 3. Repo layout

### 3.1 Today (v30, before chunk P0-02)

```
src/src.html        THE source: HTML + CSS + one <script>, 2,442 lines, 323 KB
tools/build.py      builds index.html (fonts embedded), sw.js, manifest.json, icons into the repo root
tools/test.js       fuzzes every question generator
tools/fonts/        Andika woff2 (SIL OFL); the licence text is in LICENSES/OFL-Andika.txt and in Grown-ups > About (src/data/d-licences.js)
index.html, sw.js, manifest.json, icon-*.png    BUILT output, committed (GitHub Pages serves the repo root)
docs/               this plan
```

### 3.2 After chunk P0-02 (the layout every later chunk assumes)

```
src/shell.html      head, body skeleton; markers where CSS and JS are inserted
src/css/NN-name.css concatenated in filename order
src/js/NN-name.js   code, concatenated in filename order into ONE <script> (one global scope, no import/export); puzzle types
                    (NN-bt-*.js) and Game Room games go into bt.<VER>.js and games.<VER>.js instead (A11b, section 3.3)
src/data/d-name.js  data only (word lists, banks, passages, puzzle banks); concatenated, in filename order, into the second built file data.<VER>.js (A11)
src/boot.js         the start-up lines: if dataReady() then loadClips(); home(true); else dataMissing(); always last
tools/              build.py, test.js, shots.js, smoke.js, check.sh, lib/, fixtures/, puzzles/ (dev-time generators)
```

CSS files: `20-base.css`, `30-learn.css`, `40-games.css` from the split (cut at rule boundaries near source lines 58 and 162).
Added later: `00-tokens.css` (P4-01), `10-components.css` (P4-04).

JS files created by the split, with the source line ranges of `src/src.html` at v30:

| File | Lines | Contents |
|------|-------|----------|
| `00-core.js` | 322-335 | `$`, `$$`, `R`, `pick`, `shuffle`, `esc`, state `S`, `save()` (writes `SKEY`, the playing child's key, P5-10), `P()`, `today()`, `day()` |
| `05-pets.js` | 336-345 | `PETS`, growth stages, stickers list |
| `10-sfx.js` | 346-387 | Sound engine `SFX`, `tone()`, `noise()`, music |
| `12-speech.js` | 388-407 | `say()`, voices, `fb()` toast |
| `20-words.js` | 408-421 | Word lists `DOL`, `CVC`, `BLEND`, `MAGICE`, `TEAMS`, `BAD` filter |
| `22-qhelpers.js` | 422-432 | `SLOT`, `mathQ()`, `coin()` |
| `30-gen-math.js` | 433-483 | `genAdd`, `genMiss`, `genSub`, `genBig`, `genEO`, `genCnt`, `genStory` |
| `32-gen-read.js` | 484-573 | Reading generators; also `genCmp`, `genTime`, `genCoins`, `genMult` (they sit here today) |
| `34-gen-es.js` | 574-593 | Spanish data `SPN`, `genEs` |
| `36-gen-phonics.js` | 594-608 | `genSound`, `genRhyme` |
| `38-skills.js` | 609-637 | `SK` skill table |
| `39-hints.js` | 638-656 | `hintHTML()` |
| `40-view.js` | 657-661 | `view()`, pet phrases |
| `42-paths.js` | 662-704 | `PATHS`, `NODES`, map state helpers, shop data |
| `44-clips.js` | 705-733 | Recorded voice clips (IndexedDB) |
| `46-home.js` | 734-816 | `setup()`, `home()`, `pathMap()`, `drawMap()`, `learn()` |
| `48-shop.js` | 817-836 | Pet shop |
| `50-round.js` | 837-1004 | Round engine: `start`, `makeQ`, `renderQ`, `check`, `finish`, boss, test out |
| `52-balloons.js` | 1005-1044 | Balloon bonus game |
| `54-race.js` | 1045-1085 | Fact Race (called Speed Race until G-02; ids and `S.race` unchanged) |
| `56-petcare.js` | 1086-1106 | Pet care |
| `58-playtime.js` | 1107-1140 | Game time (`ptCfg`, `pt`, `ptLeft`, `ptEarn`, `ptCalc`), `gameRoom()` |
| `60-blocks.js` | 1141-1424 | Block Builder |
| `62-hill.js` | 1425-1865 | 4x4 Hill Climb |
| `64-gtimer.js` | 1866-1875 | Shared game timer |
| `66-colornum.js` | 1876-1927 | Color by number |
| `68-lowpoly.js` | 1928-2001 | Low-poly animal art |
| `70-art.js` | 2002-2156 | Art Studio |
| `72-shapes.js` | 2157-2368 | Shape coloring pages |
| `80-grown.js` | 2369-2426 | Grown-ups area |
| `81-backup.js` (P5-07) | | `BAK`: save a backup file, check and load one, undo the last load; used by the Grown-ups Backup card |
| `90-app.js` | 2427-2437 | Fullscreen, install, service worker registration |
| `src/boot.js` | 2438-2439 | `loadClips(); home(true);` (not in `src/js`; the tests leave it out) |

Files added by later chunks (names are fixed by the roadmap so everyone agrees):

| File | Chunk | Contents |
|------|-------|----------|
| `01-profiles.js`, `src/css/45-profiles.css` | P5-10 | `PRF`: up to 4 children per tablet, one save each (keys in the file header); picks the child at load, the "Who is playing?" picker, Home's switch button, the Grown-ups Children card, add / rename / delete |
| `14-ui.js` | P4-04 | `UI.*` helpers that return component markup (classes in `src/css/10-components.css`) |
| `15-icons.js`, `15-pics.js`, `16-art-*.js`, `17-pets-svg.js` | P4-02, pre-wave 5, P4-13+, P4-05 | Icon sprite; `ART`/`picArt`/`picFor`; object art (`Object.assign(ART, {...})`; set A in `16-art-a.js`, sets B and C and later in `src/data/d-art-b.js`, `d-art-c.js` ...); pet rig |
| `17b-pet-age.js` | PET-AGE2 | The pet grows up with the grade: `PET_AGED`, a body plan per species for the older kid (grades 3-4) and the grown-up (grades 5-6: T-Rex, majestic dragon, bird of prey, full-grown sea pal); in the lazy part `petage` |
| `18-reward-art.js` | P4-11 | Reward art (chest, stars, bosses, prize rosette) and the reward screens' markup (`RW.*`); CSS in `src/css/42-rewards.css` |
| `17-wear.js`, `src/data/d-wear.js` | P4-07 | Wearables: helpers, names, `wearOf` / `wearPic` / `wearBox` (code), and the drawings `WEAR` / `WEAR_EMB` keyed by the saved item ids (data file); Pet Shop and sticker book CSS in `src/css/43-shop.css` |
| `59-game-hub.js`, `src/css/48-game-hub.css` | P4-16 | Game Room hub (`GH.hub`, called by `gameRoom()`), the game registry (`GH.reg`), the drawn hub scene, ticket and game pictures, and the shared game chrome: top bar `GH.top`/`GH.wire`, pause sheet `GH.pause`, end card `GH.end`. Both go into `games.<VER>.js` (section 3.3, "Adding a game") |
| `65-game-snack.js`, `src/css/49-game-snack.css` | G-04a | Snack Stand (games2 file): food, places, the stand shop, drawings (food, stand, places, decorations), the day simulation (`snNew`, `snStep`, `snAdd`, `snServe`, `snChange`; no DOM, seeded), menu, shop, the day and its end card; save `S.snack` |
| `67-game-skyhop.js`, `src/css/49-game-skyhop.css` | G-04b | Sky Hop (games2 file): worlds and the 24 courses in a short text format (`HOP_PH` phrases, `hopBuild`), the simulation (`hopNew`, `hopStep`, `hopHelp`, `hopClone`, `hopRecord`; no DOM, fixed 1/60 s step, deterministic, the tests play every course with bots), drawings (SVG made once into canvases), the child's pet as a picture, the canvas renderer, menu, course and end card; save `S.hop` |
| `63-game-race.js`, `src/css/49-game-race.css` | G-02, G-02b, G-RALLY2 | Star Rally, the racing game (its own rally file since G-RALLY2; games2 from G-02b): places, 12 tracks (G-RALLY2: 15, plus 15 mirror tracks, garage level 2, today's twist, music) with their own layouts and hazards, cups, crashes, ghosts, upgrades, rivals and catch-up, the race simulation (`rlNew`, `rlStep`; no DOM, the tests run whole races), the canvas renderer (sprites from SVG, the road as one path per colour), menu, garage, race and end card; save `S.rally` |
| `23-viz.js` | P1-10 | Math visuals |
| `31-gen-math-early.js`, `33-gen-math-mid.js`, `35-gen-math-upper.js` | P2-01+ | New math generators |
| `37-bank.js` | P1-09 | Content bank engine |
| `39b-steps.js` | P2-08 | Step-hint builders (`stepsAdd`, `stepsSub`, `stepsMul`, `stepsDiv`, `stepsEquivFrac`, `stepsCommonDen`, `stepsStory`) and prompt layouts `ST.vert`, `ST.ldiv`; the renderer is in `39-hints.js`, CSS in `src/css/39-steps.css` |
| `src/data/d-*.js` (`d-spell`, `d-gram`, `d-vocab`, `d-comp`, `d-es`, `d-disc`, `d-trace`, `d-puz-*`) | P2, P3 | Data only. Built into `data.<VER>.js` (A11, section 3.3), which loads after all code, so code may read them only inside functions (at run time), never while the script is first loading. TRIM-START (v196): the Brain Teaser data (`d-puz-*`, `d-riddles`, `d-memory`, `d-words-bt`: `PUZ`, `RIDDLES`, `MEMW`, `BTW`, read only by the `NN-bt-*.js` types) is built into the lazy part `bt` instead, after its code |
| `45-placement.js`, `47-trace.js`, `49-kinds.js`, `51-mastery.js`, `57-fluency.js`, `59-review.js` | P1, P2, P5 | Engines |
| `45a-place.js`, `57a-flu.js` (gen); `45-placement.js`, `57-fluency.js` (part sprint) | RELA-SIZE | Find my level and Fact Sprint split: what start-up reads (the Home card, the Grown-ups row, `placeWorld`; `FLU`, `FL`, `stopFlu`) in gen; the quiz and the sprint screens in the lazy part sprint, loaded by `partThen('sprint', ...)` (90-app.js) |
| `51b-checkin.js`, `src/css/51b-checkin.css` | CHECK-IN | Mastery check-ins and stop badges (`CHK.*`; gen2 file): when one is offered, the 5-question check-in, the badge card, the map medal and Check-in button, the badge shelf; save `S.chk` (default `{}` in `migrate()`); hooks in 50-round.js, 46-home.js, 41-nav.js and the report card |
| `74-teasers.js`, `NN-bt-*.js` | P3 | Brain Teasers: the framework (index.html) and one file per puzzle type (built into `bt.<VER>.js`, section 3.3) |

Build order is: `src/js/*.js` sorted by name (minus the part files), then each part file (bt, games; their `src/js` sorted by name),
then `src/data/*.js` sorted by name, then `src/boot.js`.

### 3.3 Built output: index.html and six more files (A11 since v97, A11b since v105, A11c since v126, games2 since G-04a, games on demand since P6-02, bt on demand since P6-03)

```
index.html        shell + CSS + fonts + <script>src/js</script>                      (src minus the PARTS files below)
                  + <script src="gen.<VER>.js"></script> + <script src="gen2.<VER>.js"></script>
                  + <script src="data.<VER>.js"></script> + <script>src/boot.js</script>
                  (P6-02: no tag for games, rally, games2, games3: they are LAZY, loaded the first time the Game Room opens;
                   P6-03: nor for bt.<VER>.js, LAZY too, loaded the first time a puzzle opens)
gen.<VER>.js      question generators, part 1 (A11c): src/js/23-viz, 30-gen-math, 31-gen-math-early, 32-gen-read, 33-gen-math-mid,
                  34-gen-es; ROOM: the Grown-ups screens 80-grown, 81-backup, 82-report, 88-online (room in index.html, under its 1 MB
                  limit; loaded at start, so every caller has them); MERGE-186 (ROOM 2): 45-placement, 50-say, 50-say-cmp, 50-say-corner,
                  57-fluency (placement, Say it! and its sound check and listening corner, Fact Sprint: JS only, their CSS stays in
                  index.html; index.html 999 -> 930 KB); RELA-SIZE: of placement and Fact Sprint only what start-up reads is here
                  (45a-place, 57a-flu); ROOM-CSS (v204): 48-shop, 54-race, 56-petcare (Pet Shop, Speed Race, Pet Care: JS only), then  var GEN_VER='<VER>';
                  Rule for anything moved here: index.html's code may call it only inside functions that run after start-up (view()
                  calls stopFlu behind typeof, so the A11 Try again screen works without gen)
gen2.<VER>.js     question generators, part 2 (A11c): src/js/35-gen-math-upper, 36-gen-phonics, 37-bank, 37-comp, 39b-steps,
                  then  var GEN2_VER='<VER>';
bt.<VER>.js       Brain Teaser puzzle types: a <style> with src/css/NN-bt-*.css, then src/js/NN-bt-*.js, then  var BT_VER='<VER>';
bt2.<VER>.js      BT-SPLIT (v228): bt holds maze, pattern, number, sudoku, mdoku, logic and their banks; bt2 every other type and its
                  banks (tangram on), then  var BT2_VER='<VER>'; BT.P loads bt, then bt2 (both on demand, both precached)
games.<VER>.js    the Game Room: src/js/62-hill, 64-gtimer, 66-colornum, 68-lowpoly, 70-art, 72-shapes, 59-game-hub (and their CSS
                  40-games-room (ROOM-CSS: Coloring, Color by Number, Shapes, once in 40-games.css), 48-game-hub, 61-hill), then  var GAMES_VER='<VER>';
rally.<VER>.js    G-RALLY2: Star Rally on its own (src/js/63-game-race.js, src/css/49-game-race.css), then  var RALLY_VER='<VER>'; loads after games, before games2
games2.<VER>.js   the newer Game Room games (G-04a on): every other src/js/NN-game-*.js and src/css/NN-game-*.css (63-game-race since G-02b, 65-game-snack, 67-game-skyhop, 49-game-race, 49-game-snack, 49-game-skyhop),
                  then  var GAMES2_VER='<VER>';
petrig.<VER>.js   GFX-PET: the pet rig every Game Room game draws the child's pet with (src/js/59c-petrig.js: PETRIG.make, poses, faces, atlas;
                  its API is at the top of the file), then  var PETRIG_VER='<VER>'; LAZY: one of GAME_PARTS (games had 19 KB left under its warning)
artart.<VER>.js   HERO-ART: the Art Studio's art and feel (src/js/73-artx.js and 73b-artx-pics.js: AART, paper and crayon grain, the spreading fill, tap help,
                  the number pictures as line art, a finished picture coming alive, the three-mode menu; its API is at the top of the file;
                  its CSS is 49-game-art.css in games2), then  var ARTART_VER='<VER>'; LAZY: one of GAME_PARTS
hillart.<VER>.js  HERO-HILL: Hill Climb's art (src/js/62c-hill-art.js: HART, the worlds' skies, ranges, roadside things, ground, bits, the
                  menu's and the garage's pictures; its API is at the top of the file), then  var HILLART_VER='<VER>'; LAZY: one of GAME_PARTS
snackart.<VER>.js HERO-SNACK: Snack Stand's art (src/js/65c-snack-art.js: SNART, the rigged animal customers; 65d-snack-places.js: the
                  places' backdrops and what moves in them; 65e-snack-scene.js: the day's scene, the flying and pouring food, the
                  kitchen's sounds, the menu's pictures; src/css/49c-snack-art.css), then  var SNACKART_VER='<VER>'; LAZY: one of GAME_PARTS
teachrd.<VER>.js  TEACH-4: the reading lessons (K to 2nd) and the Pre-K lessons of Tiny Town and ABC Beach, src/js/52k-words4, 52l-bench4,
                  52m-lessons4, 52p-lessons4b (TEACH-3b), 52q-bench5r and 52r-lessons5r (READ-SHAPES: the reading lesson shapes) and
                  src/css/52k-teach4.css, 52q-teach5r.css; LAZY: the reading map loads it with teach and teach12 (Pre-K to 2nd), the math map too
                  for a Pre-K child (teachWarm in 46-home.js)
teaches.<VER>.js  TEACH-5S: the Spanish and Discover lessons, src/js/52s-bench5s (their shapes), 52s-words5 (reviewed words, LSW5) and
                  52t-lessons5s, and src/css/52s-teach5s.css; LAZY: the Spanish and Discover maps load it with teach, teach12 and teachrd
                  (teachWarm in 46-home.js)
teach6.<VER>.js   TEACH-6M: the grade 6 math lessons, src/js/52u-bench6 (their models) and 52v-lessons6 (the lessons, lsDraft3: grade 3-6
                  lessons in LS_B35, so their reviewed words go into teach35's 52h-words.js), and src/css/52u-teach6.css; LAZY: after teach35
                  (whose helpers it uses), loaded by the math map for a 5th grader up (teachWarm) and by a grade 6 lesson stop (lsParts)
gate.<VER>.js     RC-1 (v188): the Grown-ups PIN pad and Forgot PIN? (src/js/41b-pin.js) and the children's picture passwords (41c-kidpw.js), with their
                  CSS; LAZY: NAV.quiz, Grown-ups and the "Who is playing?" picker load it when asked for (if it cannot load, NAV.quiz falls back to
                  the old question, with an App log line). ROOM-CSS (v204): also the Grown-ups screens' CSS, src/css/36-report.css and 36b-grown.css
                  (the cards, the report card, backup, About, the Children card, the listening corner, the Unlock card and sheet, the table):
                  every way into Grown-ups is the PIN, which loads gate first; grown() and report() ask for it too (gwCss, 80-grown.js)
petage.<VER>.js   PET-AGE2: the older kid and grown-up pet drawings, src/js/17b-pet-age.js (PET_AGED), then  var PETAGE_VER='<VER>';
                  LAZY: Home loads it for a grade 3+ child (petAgeWarm in 17-pets-svg.js), the little one is drawn until it is in
hints.<VER>.js    v182: the Practice mistake hints (HINT-01), src/js/39m-mist.js and the generated 39n-hintw.js, then  var HINTS_VER='<VER>';
                  LAZY: a Practice round loads it as it starts (hintsWarm in 50-round.js, from newG); check() shows the generic hint until it is in
                  (PERS-01: the story themes 39p-pers.js, 39q-persw.js; ASK-01: the Ask the pet menu 39r-ask.js and its reviewed words 39s-askw.js,
                  loaded by the Ask button beside the pet; 39t-askon.js, the count of reviewed questions, stays in index.html)
discwhy.<VER>.js  SPLIT-WHY (v203): the Discover why lines of all six worlds, src/data/d-why.js (DWHY, which bankBuild calls), then  var DISCWHY_VER='<VER>';
                  LAZY: the Discover map loads it beside teaches (drawMap in 46-home.js); until it is in, a question has no why line. Out of teaches,
                  which passed its 400 KB warning with them (WHY-3); the recorded lines' manifest (EN_DISC) stays in teaches
sprint.<VER>.js   RELA-SIZE (v200): the Find my level quiz (src/js/45-placement.js) and the Fact Sprint screens (57-fluency.js), then  var SPRINT_VER='<VER>';
                  LAZY: the tap that opens one loads it first (partThen in 90-app.js; no waiting screen, and nothing opens if the child went elsewhere);
                  what start-up reads (45a-place.js, 57a-flu.js) is in gen; ROOM-CSS (v204): the CSS only those screens use is here too
                  (src/css/45-placement.css, 57-fluency.css); the Home card's and the Grown-ups row's stay in index.html (39-place.css)
data.<VER>.js     src/data/*.js in filename order (not the ones a part takes: d-teach-audio.js, teach12; the Brain Teaser data, bt), then the last line  var DATA_VER='<VER>';
sw.js             cache 'starschool-<VER>', precaches ./, index.html, gen/gen2/bt/games/games2/data.<VER>.js (the LAZY ones too), manifest.json, icons;
                  (install waits for these only); ES-AUDIO: cache 'starschool-audio' (kept across releases) gets every audio/es, en, teach
                  *.ogg AFTER activation (v194 fix2): the page posts 'audio' when idle after the start and on later opens; the worker
                  fetches the missing files 40 at a time, skips one that fails and tries it again next time. vercel.json: /audio/*.ogg immutable
audio/es/*.ogg    ES-AUDIO: the recorded Spanish (tools/es-audio.js); not loaded at start, fetched the first time a line is said
audio/en/*.ogg    EN-PRAISE: the recorded English encouragement, six voices (tools/en-audio.js); the same way
audio/teach/*.ogg TEACH-4: the pet's recorded teacher lines, one voice (node tools/en-audio.js --teach; manifest src/data/d-teach-audio.js,
                  EN_TEACH); REC-ALL: every fixed sentence of every lesson, Pre-K to 6th grade (speed 0.95 for the little pet's, 1.0 for the
                  older pet's); the same way and cache, inside the same audio budget. The manifest (62 KB) is built into teach12.<VER>.js, which
                  every lesson loads after teach (tools/build.py: a part may take a src/data file), not data.<VER>.js: needed only in a lesson
                  (fix2 v194: the lines said outside a lesson, Practice prompts and hints, are also in src/data/d-teach-start.js, EN_TEACH0,
                  in data.<VER>.js, about 2.5 KB: node tools/en-audio.js --teach-start writes it from the manifest; tchM() in 12-speech.js)
```

(The text below says "part" for gen, gen2, bt, games and games2 alike. Load order at start is the order of PARTS without the LAZY ones:
gen, gen2, then data; the LAZY parts bt, games, rally, games2, games3 follow on demand.)

The rule lives in one place, `PARTS` in `tools/build.py`: a file stem and a regular expression on whole file names in `src/js` and
`src/css`. A matching file goes into `<stem>.<VER>.js` (in filename order) instead of into index.html:
- `bt`: every `src/js/NN-bt-*.js` and `src/css/NN-bt-*.css`, and (TRIM-START, v196) the data only they read, `src/data/d-puz-*.js`,
  `d-riddles.js`, `d-memory.js` and `d-words-bt.js` (130 KB off the start-up path; code outside bt must not read `PUZ`, `RIDDLES`,
  `MEMW` or `BTW`, or must guard with `typeof`). The framework `74-teasers.js` and `48-teasers.css` stay in index.html
  (Home needs `BT.list()` for its card, and `view()` calls `BT.stop()`). P6-03: bt is LAZY; each type's name, icon, bands, allow and
  rules are in `BT.CAT` (74-teasers.js), so Home, the hub, the level strip, badges and the Puzzle of the Day work before bt loads; a
  type's file registers only `id`, `make`, `mount` and `solve` (a new type adds its line to `BT.CAT`; the check "performance P6-03"
  compares both lists). bt's CSS must not style anything outside a puzzle (it is in only once bt has loaded).
- `gen`, `gen2` (A11c): the question generators and their helpers (`genAdd`, `genEs`, `genBank`, `genPassage`, the `VIZ` visuals, step hints ...).
  They load first, because bt, games and data may use them while loading (`d-es.js` calls `esReg`, `d-comp.js` writes `COMPSPEC`).
  Index.html's own code may call them only inside functions that run after start-up. The one table that named them at load time, `SK`
  in `38-skills.js`, wraps each generator in an arrow (`gen:lv=>genAbc(lv)`); keep doing that for a new skill whose generator is in these files.
  A new generator file named `NN-gen-*.js` is NOT picked up by itself: add it to the `gen` or `gen2` regular expression in build.py.
- `games`: the seven Game Room files listed above, plus by name `59-game-hub.js` (P4-16: the hub and the shared game chrome) with
  `48-game-hub.css` and `60-game-blocks.css` (G-01). (G-02b moved `63-game-race.js` / `49-game-race.css`, Star Rally, to games2; G-RALLY2 to its own part `rally`, listed before games2 in `PARTS`.) `58-playtime.js` (game time and
  `gameRoom()`, which calls `GH.hub()`) and `40-games.css` (shared by Home, the map and the rewards) stay in index.html.
- `games2` (G-04a, v142): every other `src/js/NN-game-*.js` and `src/css/NN-game-*.css`, so a new game goes here by itself (G-04a: `65-game-snack.js`
  and `49-game-snack.css`, Snack Stand; G-04b: `67-game-skyhop.js` and `49-game-skyhop.css`, Sky Hop). It was added when the games file reached 394 KB of its 400 KB warning. It loads after `games`, so a game here
  may call `GH.reg` and the `gh*` drawing helpers while it loads; `appFiles()` lists it, so a missing or stale games2 file stops the start-up like the others.
- `games3` (G-BB2, v164): Block Builder (`60-blocks.js`, `60-game-blocks.css`), its WebGL renderer `61-bb-gl.js` and (HERO-BB) its living world `61b-bb-hero.js` (`BBH`: the sky, the sea and shore round the world, dust and chips, the landing sound, the child's pet), moved out of `games` when that
  file passed its 400 KB warning (games 419 -> 263 KB). LAZY like the other two, loaded after games2; the games2 rule skips `60-game-blocks.css` by name.

Loaded on demand (P6-02): `LAZY` in `tools/build.py` (`('bt', 'games', 'rally', 'games2', 'games3', 'petrig', 'hillart', 'hopart', 'snackart', 'artart', 'teach', 'teach12', 'teach35', 'teachrd', 'teaches', 'teach6', 'petage', 'hints', 'gate', 'sprint', 'discwhy')`) names the parts that index.html does not load at start, and
`LAZY_PARTS` in `src/js/90-app.js` is the same list (the A11b and P6-02 checks compare them). They are built, stamped and precached like
the others. `partsThen(stems, go)` (90-app.js) is the one way in: when those parts are in it runs `go()` at once; otherwise it draws
"Getting the games ready..." (a Back button and a drawn disc; `#partwait`), adds one plain `<script src="<stem>.<VER>.js">` per part, one
after the other (games2 needs games), and runs `go()` only if that screen is still showing (a child who tapped Back is never pulled into
the games). A part that cannot be read (offline before it was cached), or whose stamp is from another release, shows the Try again
screen (`dataMissing([stem])`, one App log line such as `games file v1 does not match (app v146)`); a stale file stays refused until the
reload. `gameRoom()` is `partsThen(GAME_PARTS, () => GH.hub())` (GAME_PARTS: LAZY_PARTS without bt); every game is opened from the hub, so a new game in games2 needs nothing
here. Code that opens a game from elsewhere (a mission, a test hook) goes through `partsThen(GAME_PARTS, ...)` too, never straight to a
game's function: index.html's code must not call LAZY code outside `partsThen`. Tests and smoke steps that call game functions directly
first `await partsLoad()` in the page (smoke P4-03 and P4-18, tools/shots.js); `node tools/test.js` evaluates every source together, so
its checks see the games as before. P6-03 (v172): `bt` is LAZY too (start-up 2.98 -> 2.40 MB). `BT.start()` is its way in: when the
type's code is not in, it shows "Getting the puzzles ready..." through `partsThen(['bt'], ...)` and starts again once loaded; the hub
and the level strip call `BT.warm()`, which starts loading bt once they are painted, so a level tap rarely waits. `BT.loaded(d)` is
false for a catalog type without its code, or after a bt file of another release ran. `openApp()` in tools/lib/browser.js loads bt
right after start for steps that call `BT.start`, `BT.make` or a puzzle's globals from `page.evaluate`; `lazy: true` keeps the cold start.

How it fits together:
- All scripts are plain classic scripts: they run in this order, synchronously, and share one global scope (a `const` in one file is
  visible to the others the same way as before). This works over `file://` too, so open `index.html` directly as always.
- Load order: index.html's own code, gen, gen2, data, boot (then, on demand, bt and the games). So a part file may use anything in index.html's code while it loads
  (`BT.reg`, `padHTML`, `ICONS`, `UI` ...), and the data file still loads after all code. index.html's code may call
  part code only inside functions that run after start-up (opening a puzzle or a game), never while loading: a `function` in a part
  file is not hoisted into index.html's script. Part code must not read data while loading either.
- A part's CSS is added by the file itself, as `<style id="css-bt">` appended to `<head>`, before its code runs. It lands after
  index.html's own CSS, which is where `49-bt-*.css` sorts anyway, so the cascade is the same as in one file. Nothing is on screen until
  `src/boot.js` runs, so the first paint already has it. Keep part CSS scoped to the part's own classes (`.mz`, `.pt-`, `.bn-` ...).
- Every file name carries `VER`, so an index.html can only ever ask for its own release's files, and no HTTP cache can hand it an older
  file under the same name. `tools/build.py` deletes every other `name.vNN.js` at the repo root.
- `src/boot.js` starts the app only if `dataReady()` (src/js/90-app.js): every stamp in `appFiles()` (`GEN_VER`, `GEN2_VER`, `BT_VER`,
  `DATA_VER`; P6-02: not the LAZY `GAMES_VER`, `GAMES2_VER`, which `partReady()` checks when they load) exists, so the whole file ran, and equals the page's `VER`. Otherwise `dataMissing()` shows "Whistlestop needs to finish
  updating. Connect to the internet, then tap Try again." and logs one line in the App log, such as `bt file missing (app v105)` or
  `games file v104 does not match (app v105)`. Nothing else in the save changes.
- Sizes (budgets in `tools/test.js`): index.html warn 1.2 MB / fail 1.5 MB (ROADMAP R1; the check `parts split A11c` wants it under 1.0 MB), each part file warn 400 KB / fail 800 KB,
  data file warn 1 MB / fail 2 MB. P6-02: **loaded at start** (index.html + the start-up parts + the data file) warn 2 MB / fail 3.0 MB;
  **precached** (every built file, the LAZY parts too) fail 4.5 MB (R-03 raised it from 3.6 MB for the game updates; the all-files limit G-04a raised from 3.0 to 3.3 MB for `games2`, G-01b to 3.6 MB for the Block Builder journey; with the
  games on demand, 3.0 MB holds again for what loads at start; ES-AUDIO raised it to 3.4 MB for the recordings' 28 KB manifest in the data file).
  ES-AUDIO: **audio** (`audio/es/*.ogg`, the recorded Spanish, and since EN-PRAISE `audio/en/*.ogg`, the recorded encouragement; REC-WHY: `audio/disc/*.ogg`, the Discover why lines and DISC-46 questions) is its
  own budget: warn 29.31 MB / fail 33 MB in all, and the whole app (every precached code file plus every recording) fails over 40 MB
  (owner decision 2026-11-29, "Raise to 40 MB total", for the recorded Discover lines; 2026-11-28: 24 / 30 MB, "we can change the size to 30 mb"; before that warn 10.66 / fail 12 MB, owner decision 2026-11-27: from 8.439 / 9.5 MB, for the read-along stories (REC-198:
  audio/story, the STORIES-7 stories, questions, spoken lines and word taps) and the new DEEP-15 Spanish words; owner decision 2026-11-24 (D2): from 7.995 / 9.0 MB to 8.439 / 9.5 MB, for the Spanish sort chips and the wrong forms the Spanish lessons read aloud; EN-PRAISE raised it from 2.5 / 3.0 MB to 4.0 / 4.5 MB; REC-ALL, owner decision 2026-11-24, to
  7.55 / 8.5 MB for every lesson line in the pet's recorded voice; REC-2, owner decision 2026-11-24 (9.0 MB), to 7.995 / 9.0 MB for the warm-up
  lines and the Explore lines of grade 3 and up), 40 KB a file
  (`AUDIO_*` in tools/test.js). It never counts toward the start-up bytes: say() fetches a file the first time its line is said (from the
  service worker's cache once installed). `python3 tools/build.py` prints the audio total. `bash tools/check.sh` prints them all, and `node tools/perf.js` the timings.
- ES-AUDIO: every Spanish line the app can say needs a recording. After changing Spanish text (d-es*.js, 34-gen-es.js, a new `say(..., 'es')`),
  run `node tools/es-audio.js` (records only the new lines, rewrites src/data/d-es-audio.js, deletes unused files) and commit audio/es and the
  manifest; the test.js check "recorded Spanish audio ES-AUDIO" names any line without one. A new place that says Spanish must be found by
  its collector (tools/es-audio.js): through a generator's `say`/`after`/hint/`data-sayes`, or added to its list.
- EN-PRAISE: the fixed English praise, try-again and well-done lines say() speaks are recorded in six voices (GROUPS in tools/en-audio.js).
  After adding or changing such a line (PRAISE, PET_YAY, PET_OOPS, an end card's cheer), add it to GROUPS if it is new, run
  `node tools/en-audio.js` (records the new lines in every voice, checks each file with speech to text, rewrites src/data/d-en-audio.js)
  and commit audio/en and the manifest; the check "recorded encouragement EN-PRAISE" names a listed line that is missing or no longer in
  src/js. Recording and encoding are shared with ES-AUDIO in tools/voice-audio.js. Questions, hints and anything with a name or a
  generated part stay the tablet's voice (a line may start with a recorded sentence: "New record! 120 meters!").
- The check `code split A11b (and data file split A11)` in `tools/test.js` covers all of this: script order, nothing of a part left in
  index.html, index.html's code loads alone and with only the data, each file's stamp, a missing or stale file refused, the precache
  list, no stale files, the budgets. It loads the built files in a fresh Node `vm` context, one script after the other, like the page.
- The check `parts split A11c` covers the generator parts: index.html under 1.0 MB, every part under its fail budget, the moved files
  in gen/gen2 and not in index.html, a fresh load of index.html + every part + data with every stamp equal to VER, a question built
  from each subject, and a missing or stale gen file refused.
- `tools/test.js` reads `PARTS` from build.py and evaluates the sources in the built order (`js` = index.html's src/js, then each part's,
  then src/data), so tests see every file.

Adding a puzzle type: name it `src/js/NN-bt-<id>.js` (and `src/css/49-bt-<id>.css`) and it goes into `bt2.<VER>.js` by itself (BT-SPLIT); no change
to build.py, sw.js, the shell or 90-app.js. At load it may call `BT.reg({...})` and anything else from index.html's code.

Adding a game (P4-16): name it `src/js/NN-game-<name>.js` (since G-04a it goes into `games2.<VER>.js`, which loads after the hub in `games.<VER>.js`; since P6-02 both load when the Game Room first opens) and register it with one
`GH.reg({...})` call at load. That entry is the whole hook: the hub card, its drawn picture, the top-bar badge, the pause sheet and the end
card come from it, and the smoke `// P4-16` block and the test.js check "game room P4-16" pick it up by themselves.

```js
GH.reg({
  id: 'race', btn: 'grace', name: 'Kart Race', short: 'Race', icon: 'car', p: 'bt',      // p: play | read | es | math | disc | bt
  sky: ['sky-1', 'sky'],                       // two --sc-* scene tokens behind the picture
  art: () => '...',                            // SVG markup on a 240 x 100 grid, object-art roles var(--a-x) only (DESIGN_SYSTEM 6.5)
  sub: () => '<span>Race your kart</span>',    // one short line under the name (escape what is not a literal)
  open: () => raceMenu(),                      // the game's first screen
  lock: () => '',                              // optional: '' or why it cannot be opened yet
  tapToPlay: '[data-track="0"]',               // the button on the first screen that starts play (smoke taps it)
  saved: 'Your race is saved.',                // optional line on the time-up card
});
```

The six games registered today: Hill Climb, Coloring, Block Builder (in `59-game-hub.js`), Star Rally (`63-game-race.js`, in its own rally part since G-RALLY2, G-02: a
canvas game with its own loop, stopped by `view()` through `rlStop`, like `stopHC`; it is a worked example of a canvas game on `GH.reg`) and
Snack Stand (`65-game-snack.js` in games2, G-04a: an HTML and SVG game with a 200 ms tick, stopped by `view()` through `snStop`; a worked example
of a game whose rules are a pure simulation the tests play whole days of, and of a game shop with its own coins) and
Sky Hop (`67-game-skyhop.js` in games2, G-04b: a canvas platform game on a fixed 1/60 s step, stopped by `view()` through `hopStop`; a worked
example of drawing the child's own pet into a canvas picture, and of a deterministic simulation that bots play to check every level).

Every screen of the game starts its `view()` with `${GH.top('race', {...})}` (Back on menus; `{play: true}` gives Pause; `sub`, `tools`,
`chips`, `sound` as in 59-game-hub.js), then calls `GH.wire({quit: () => ...})` on a play screen (Quit runs it; `hold: on => ...` pauses
the game while the sheet is open). The game-time clock is `gtStart('#gtm', onEnd)` (64-gtimer.js); it holds by itself while the sheet is
open. End of a game: `GH.end('race', {title, stars, stats, lines, btns, win})` (since v186 a card's buttons ignore a finger still down from the game: a pointer click works only after a new press on the card); time running out: `timeUpOverlay()`. CSS goes in
`src/css/NN-game-<name>.css`: since P4-16 the games rule also moves `NN-game-*.css` into `games.<VER>.js` (keep it scoped to the game's
own classes). Do not change `gameRoom()`; it only loads the games parts and calls `GH.hub()` (`partsThen(LAZY_PARTS, () => GH.hub())`, P6-02).

G-MOVES (v188): a game's new move and its boss use the shared pieces in `59-game-hub.js`: `GH.moveNew({name, icon, line, done})` puts the
"New move" card at the top of the game's menu once (the game saves that it was seen in `done`); `GH.boss({...})` is the boss's screen (the
rival's face from `GH.face`, its line, the goal, the prize, Back and the start button); `GH.bossRec` keeps the save's `{id: {n, w}}`
records (tries not won, wins). Each game keeps its own rules: what opens the move and the boss, how the boss gets easier each try, the pay.

Adding another part file (only if a part passes its budget, or a big new on-demand area comes): one line in `PARTS` (build.py), one line
in `appFiles()` (90-app.js, same order), and the expected stems in the A11b check and smoke's `// A11` block. sw.js and the shell
follow from build.py. To load it on demand, add its stem to `LAZY` (build.py) and `LAZY_PARTS` (90-app.js), or pass its stems to
`partsThen()` from the screen that needs it; nothing in index.html's code may call it outside that.

Adding a data file:
1. Create `src/data/d-name.js` (data only; it may call code helpers such as `compAdd`, `GR` or `BANK.x = ...` at load time, because all
   code has already loaded). Name globals with a feature prefix. A bank shared by several files uses `var X = X || {};` (like `PUZ`).
2. Nothing in `src/js` may read it while loading: only inside functions. The A11b check loads the built code without the data file and
   fails if that throws.
3. Build. It goes into `data.<VER>.js` automatically; no change to `tools/build.py`, `sw.js` or the shell. `tools/test.js` sees it too
   (tests evaluate `src/js` + `src/data`).
4. If a test reads a built file to see that your bank shipped, read `data.<VER>.js` (`DATA_FILE` in test.js), not index.html. Likewise
   puzzle and game code is in `PART_FILES` (test.js), not in index.html.

## 4. Build, test, look

Run from anywhere:

```bash
python3 tools/build.py           # writes index.html, bt/games/data.<VER>.js, sw.js, manifest.json, icons to the repo root
node tools/test.js               # generator fuzz + data checks; must exit 0
node tools/test.js --only a,b    # only the checks whose name contains "a" or "b" (case-insensitive); the report says how many were skipped
node tools/smoke.js              # bot plays through the app in headless Chrome; must exit 0   (after P0-01)
node tools/perf.js               # timings at 6x CPU throttle and memory over 30 rounds; exit 1 only if start is over 2.5 s   (P6-02)
node tools/shots.js home map question   # screenshots to tools/out/ at 600x960, 1024x600, 380x780   (after P0-01)
node tools/a11y.js [screen...]   # accessibility scan, DESIGN_SYSTEM 10 (P6-01); must print zero failures
node tools/brand-icons.js        # BRAND: redraw the app icons (docs/brand/icons/) and the Play icon from docs/brand/*.svg; only when a logo SVG changes
node tools/brand-feature.js      # BRAND: redraw the Play feature graphic into tools/out/brand/ and count the pixels that differ from docs/brand/store/feature-1024x500.png (--write replaces it)
bash tools/check.sh              # all of the above plus a11y and the size report; see "The full check" below             (after P0-01)
node tools/puzzles/build-banks.js [sudoku|mathdoku|logic|robot] # regenerate puzzle banks into src/data/d-puz-*.js from fixed seeds (after P3-02)
node tools/puzzles/build-banks.js --check    # regenerate in memory, compare with the committed bank files byte for byte
node tools/puzzles/verify-banks.js           # re-check every stored puzzle (also part of test.js)
```

Puzzle banks (`src/data/d-puz-*.js`) are generated, but committed so the build needs no Node step. Never edit them by hand:
change the generator in `tools/puzzles/`, rerun `build-banks.js`, then `node tools/test.js`. The solver core (`csp.js`,
`human.js`, `rng.js`) is documented in the header comment of each file; BRAIN_TEASERS.md section 6 lists the files.

Inner loop while you work (seconds, not an hour): `python3 tools/build.py && node tools/contrast.js && node tools/test.js --only X`,
where X is a word from the name of the check you are changing (the check names are the `run('...')` strings in `tools/test.js`).
`--only` is not available for `smoke.js`, but `--seg` is (CHK-FAST): `node tools/smoke.js --seg TEACH-1,KINDS2-A` runs only those
segments (the ids are the `if (seg('ID')) {` lines of `main()`; `node tools/smoke.js --plan` lists them by shard).

The full check, before you hand work in: `bash tools/check.sh` (CHK-FAST: about 35 minutes on 4 CPUs, half the old one-process run).
Build, contrast, the hex guard and the smoke shard plan run first and stop the run if they fail. Then the **shards** run side by side,
`JOBS` processes at once (5 with 4+ CPUs, fewer when free memory is short, about 1 GB each): `test.js --shard=i/N` (2), `a11y.js
--shard=i/N` (2, at nice 10) and `smoke.js --shard i/N` (8), each its own node and its own Chrome. Then the **timed** shards
(`test.js --shard=t`, then `smoke.js --shard tI/M`, 2) run one at a time, each with nothing else beside it, then `perf.js` alone and last. A failing
step does not stop the others: every step and shard writes its own log in a temp directory, and a table at the end gives step, pass
or fail, minutes and the log path; the `test`, `smoke` and `a11y` rows sum up their shards (test also checks that the shards' check
counts add up). The exit status is non-zero if any step failed. `KEEP_GOING=0 bash tools/check.sh` is the old behaviour: one step
after another on the terminal, no shards, stop at the first failure. `A11Y_PAR=n` sets how many screens each `a11y.js` shard scans
at once; `SMOKE_SHARDS`, `TIMED_SHARDS`, `TEST_SHARDS`, `A11Y_SHARDS` and `JOBS` override the counts.

How the smoke shards work (tools/lib/smoke-shards.js): `main()` of `tools/smoke.js` is a list of **segments**, each one top-level
`if (seg('ID')) {` ... `}` block that opens its own page(s) (`core` is the first page's run through steps 1 to 11). Nothing else may
stand between the segments but the shared lines listed in `ALLOWED`; the plan step and the test.js check "smoke shards" fail on a step
block outside a segment, so a new step can neither be lost nor run twice. Every segment lands in exactly one shard (balanced by
`WEIGHTS`, seconds measured with `SMOKE_SEG_TIMES=file node tools/smoke.js`; an unmeasured segment counts by its length). With no
flag, `node tools/smoke.js` still runs every segment, in order, in one browser. A new step block: give it its own `if (seg('ID')) {`
and its own pages, and add its weight once measured.

**TIMED** segments (the `TIMED` list in tools/lib/smoke-shards.js) are the steps that **measure real time against a limit**: frame
times and drawing at a CPU throttle, a tap answered within 100 ms, the gap between sounds, and the WebGL looks drawn on the CPU. On a
busy CPU they fail because the machine is slow, not the app, so they run only in the timed shards, after the others, one at a time with nothing
beside them (and test.js keeps its checks with time limits in `TEST_TIMED`, run by `--shard=t`). A new step
that measures time goes in TIMED.

A step that only **reads** the screen inside one of the app's short windows (a right answer's tick shows 1.2 s, 150 ms of real time
at the 8x clock, then the round moves on) is NOT timed: it must read at the right moment, in the page, so it holds on a busy CPU.
Never "tap, wait, then read" from Node for such a state. Use the helpers at the top of tools/smoke.js: `actRead(pg, act, [[ms, read]],
ev, sel)` (the trusted event of the act schedules `read` `ms` of virtual time later with the app's own `setTimeout`, so it runs in
order with the app's timers), `armShow(pg, sel, read)` (reads in the microtask after `sel` first shows), a `waitForFunction` that
returns the snapshot it saw, and, only for a bot act that must land inside an app window (a touch before a banner goes by itself),
`vspeed(pg, 1)` ... `vspeed(pg)` around it (the page's clock at real speed for that act; never shortens what the app waits for).

Smoke runs on a virtual clock (fixed day 2026-06-15 10:00, timers and `Date` run at `SMOKE_SPEED` times real time, default 8, see `tools/lib/browser.js`). Run `SMOKE_SPEED=1 node tools/smoke.js` for the real clock.

Rules:
- Hand-written files at the root (not build output): `privacy.html` (the privacy policy, static, no scripts; linked from Grown-ups >
  About and precached by sw.js), `.well-known/assetlinks.json` (Digital Asset Links for the Play app), `vercel.json`, `.vercelignore`,
  `api/ack.js`. See docs/PLAY-SETUP.md.
- Never edit `index.html`, `bt.<VER>.js`, `games.<VER>.js`, `data.<VER>.js`, `sw.js` or `manifest.json` by hand. They are build output. Edit `src/` or `tools/build.py`, then build.
- Never open `index.html` in an editor or print it: it contains two base64 fonts. Do not print the other built files either (140 to 235 KB each).
- Built files are committed, because GitHub Pages serves the repo root of `main`. That includes `bt.<VER>.js`, `games.<VER>.js` and
  `data.<VER>.js`, and the deletion of the previous ones (`git add -A` stages both).
- To try the app in a browser: open `index.html` directly (`file://`); `bt`, `games` and `data.<VER>.js` must sit next to it. The service worker only registers over http(s).

## 5. Release steps (every chunk)

1. Make the change in `src/` (and tests in `tools/`).
2. Bump `VER` in `tools/build.py` by one (`'v30'` -> `'v31'`). Every release, no exceptions: the service worker cache name and the number shown at the bottom of the home screen come from it.
3. `python3 tools/build.py`
4. `node tools/test.js` and `node tools/smoke.js` (or `bash tools/check.sh`).
5. Screenshots of what you touched; look at them.
6. Go through the checklist in ROADMAP.md section 7.1.
7. Add an entry at the top of the log in `docs/PROGRESS.md` and update its "Next up" line.
8. `git add -A && git commit -m "P#-##: short title (vNN)" && git push`
9. After a minute, https://andoreza-sudo.github.io/star-school/ shows the new version at the bottom of the home screen.

How updates reach tablets: the service worker fetches the page network-first, so a tablet on wifi gets the new version on the next open
(sometimes the one after). Offline tablets keep the last version they saw. This is why `VER` must change every time.

## 6. Branches and working in parallel

- Solo, one chunk at a time: working directly on `main` is fine.
- Two workers, or a chunk that may not finish in one session: use a branch named `P#-##-short-name`.
  Before merging: rebase on `main`, bump `VER` to one more than `main`'s, rebuild, retest, then merge. Built files will conflict on rebase; resolve by rebuilding, never by hand.
  The part and data files are named after `VER`, so a renumbered build writes new `bt/games/data.vNN.js` and deletes the old ones:
  stage both (`git add -A`).
- Unfinished work: push the branch as `wip/P#-##` and write a handoff note (section 9). Do not leave `main` half done.

## 7. Coding conventions for this codebase

| Topic | Convention |
|-------|-----------|
| Language | Plain browser JavaScript, one global scope. No modules, no classes needed, no build-time transforms, no TypeScript. |
| Helpers | Use what exists: `$`, `$$`, `R(a,b)`, `pick`, `shuffle`, `esc`, `view(html)`, `fb(text, kind)`, `say(text, btn, lang)`, `SFX.*`, `save()`. Grep for a helper before writing a new one. |
| Screens | A screen is a function that calls `view(templateString)` and then wires handlers with `$('#id').onclick = ...`. `view()` replaces the whole `#app`. |
| Cleanup | If a screen starts a timer, interval, animation frame or audio loop, it must have a stop function, and `view()` must call it (follow how `stopRace` and `stopHC` are done). |
| State | Everything persistent lives in `S`; call `save()` after changing it. New fields need defaults when read. Read ROADMAP.md section 9 before touching saved data. `S` is the save of the child who is playing (P5-10: up to 4 children, each with their own `S` under their own key; `save()` writes `SKEY`, never `KEY` directly). Anything a child owns goes in `S`; another per-child store (like Art Studio's) takes its key from `PRF.k(name)`. Never read or write another child's save except through `PRF` and `BAK` (01-profiles.js, 81-backup.js). |
| Escaping | Anything that is not a literal (child's name, words, data) goes through `esc()` before entering HTML. |
| Randomness | In generators use `rnd()`, `R`, `pick`, `shuffle`, `coin` only (after P1-01). Games may use `Math.random`. |
| Style of new code | Existing code is very dense. New files should be readable: one statement per line, lines under 140 characters, short comments on anything non-obvious. Do not reformat old code. |
| Names | New global names get a feature prefix or live in one object (`BT.*`, `VIZ.*`, `FLU.*`). Skill IDs never end in a digit. |
| CSS | Use tokens (after P4-01). Classes are short and feature-prefixed. Animate only `transform` and `opacity`. No `filter`, no `backdrop-filter`. |
| Assets | No external URLs of any kind. No image files; pictures are inline SVG. No new emoji outside `tools/emoji-allow.txt`. |
| Content pictures | Any picture of a thing in a question (counting objects, picture words, vocabulary) goes through `picFor(word, emoji)` from `src/js/15-pics.js`, never a bare emoji in `q.html`. It returns the emoji today and the drawing once object art for that word exists (P4-13+). |
| Sound | Synthesized through `SFX`. No audio files. |
| Speech | `say()` may fail silently when a voice is missing. Never make speech the only way to get information, except listening tasks with a visible fallback. |
| Grown-ups gate (RC-1, v188) | Everything for grown-ups goes through `NAV.quiz(then)` (41-nav.js): the 4-digit Grown-ups PIN (`PIN`, 41b-pin.js in the lazy part `gate`; a salted hash in its own key `starschool-v2-pin`, per tablet, never in a save or a backup). No PIN yet: the old times-table question (`NAV.askQ`), then the grown-up chooses one. Never open Grown-ups, the Unlock sheet, Erase or Delete any other way. RC-2: a screen that goes back to Grown-ups calls `NAV.gwBack()` (Grown-ups while the grown-up session is valid, else Home), never `grown()` (test.js checks every caller); a screen a child is handed goes Home. Picture passwords per child (`KPW`, 41c-kidpw.js, same part) live in the profile index (`pw`), asked by the "Who is playing?" picker. |
| Kid safety | No links out, no input that leaves the device, word lists must pass the `BAD` filter, nothing scary or rude. Wrong choices are real words from a checked list, never letters changed at random; any word code makes must pass `ksBad` and `ksLegal` (src/js/20-words.js; the blocklist is hashes only, in src/data/d-kidsafe.js, never write its words in a file). |
| Sharing needs a connection | The app works offline, but share, send, email, print and upload do not. Every such button shows `onlineNote()` ("Make sure the tablet is online to share or print.") and runs its action through `needOnline(action, {block})` from `src/js/88-online.js`: offline it shows a friendly message, then stops (share, send, upload) or carries on (print, which can still save a PDF). A named check in `tools/test.js` enforces this. |
| Play app (PLAY-01) | The Google Play app has a free sample (src/js/03-play.js): only the first `PLAY.FREE_STOPS` stops of the start world of the child's grade (`defStart`) are free; every Game Room game is free. A new way into a stop, world or puzzle must go through `unlocked()` / `worldOpen()` or `PLAY.btLocked` (BT.start). Purchases are acknowledged by `PLAY.ack` and the owner's `api/ack.js`. Children never see a price: purchase UI lives only in 89-play.js, behind `NAV.quiz` (since v188 the Grown-ups PIN, 41b-pin.js) or in Grown-ups (test.js "play PLAY-01" checks). The web version is never locked. |
| Sizes | Touch targets at least 48 px. Test at 600x960, 1024x600, 380x780. |
| Tests | Every new generator, bank or puzzle is covered by `tools/test.js`. Every new screen is reachable by `tools/smoke.js` and has a named entry in `tools/shots.js`. |

Staying cheap (see ROADMAP.md section 10 for the full list):
- Find things with `grep -n "name" src/js/*.js | cut -c1-200`. Lines here are long; always cut.
- Read line ranges, not files: `sed -n '120,180p' src/js/50-round.js | cut -c1-400`.
- Do not read files `60-` to `72-` (the games) unless your chunk is about them.
- Look at no more than 6 screenshots per session.

## 8. Copy-paste prompts

### 8.1 Start a chunk (Sonnet or Opus)

```
You are working on Whistlestop (formerly Star School), an offline kids' learning app (PWA) in this repo.
Your job is exactly one chunk of the roadmap: <CHUNK ID, e.g. P0-01>.

Read, in this order, and nothing else up front:
1. docs/CONTRIBUTING.md (all of it)
2. In docs/ROADMAP.md: section 6 "How to read a chunk", the block for <CHUNK ID>, section 7.1, section 9, section 10.
   Find the block with: grep -n "<CHUNK ID>" docs/ROADMAP.md
3. The one section of CURRICULUM.md, BRAIN_TEASERS.md or DESIGN_SYSTEM.md that the chunk names, if any.
4. The top 30 lines of docs/PROGRESS.md (what shipped last, any handoff note for this chunk).

Rules:
- Check that every chunk listed under "Deps" is marked done in PROGRESS.md. If not, stop and tell me.
- Stay inside the chunk's scope and its listed files. Do not tidy, rename or refactor anything else.
  If you see another problem, note it in PROGRESS.md under "Ideas and issues" instead of fixing it.
- Keep the session small: never print or open index.html; never read a whole large source file.
  Use grep with "| cut -c1-200" and read line ranges. Do not read the games files (60-72) unless the chunk says so.
- Never break saved progress. If you touch anything stored in S, follow ROADMAP section 9 and add a fixture test.
- The app must stay fully offline: no external URLs, fonts, images or scripts.
- Follow the release steps in CONTRIBUTING section 5: bump VER, build, test, smoke, screenshots, checklist,
  PROGRESS.md entry, one commit named "<CHUNK ID>: title (vNN)", push.
- If an acceptance item fails twice, or you are past roughly 60% of your context, stop: push your work to
  branch wip/<CHUNK ID> and write a handoff note in PROGRESS.md (CONTRIBUTING section 9).

When done, reply with a short report:
- chunk ID and new version number
- what changed (3 to 6 bullets) and files touched
- test results (test.js, smoke.js, sizes) and which screenshots you checked
- anything not done, and any ideas or issues you logged
- what I should tap on the tablet to see it
```

### 8.2 Continue an unfinished chunk

```
Continue Whistlestop chunk <CHUNK ID> from the handoff note.
Read docs/CONTRIBUTING.md, then the handoff note for <CHUNK ID> at the top of docs/PROGRESS.md,
then the chunk block in docs/ROADMAP.md (grep -n "<CHUNK ID>" docs/ROADMAP.md).
Check out branch wip/<CHUNK ID>. Do only what the note lists as remaining.
Same rules and same final report as a normal chunk (CONTRIBUTING section 8.1).
```

### 8.3 Hand one hard item to Opus

```
Whistlestop chunk <CHUNK ID> is stuck on one acceptance item: "<paste the item>".
Read docs/CONTRIBUTING.md, the chunk block in docs/ROADMAP.md, and the handoff note in docs/PROGRESS.md.
Branch: wip/<CHUNK ID>. Fix only that item, with the smallest change that makes it pass.
Explain the cause in two or three sentences in the PROGRESS.md entry. Then finish the release steps.
```

### 8.4 Fix something Andy noticed on the tablet

```
Whistlestop, version <vNN>. On the tablet I see this problem: <describe what you tapped and what happened>.
Read docs/CONTRIBUTING.md. Find the cause with grep (do not read whole files), fix only that,
add a test or smoke step that would have caught it, then do the release steps in section 5.
Report: cause, fix, new version.
```

## 9. Handoff note format (in PROGRESS.md)

```
### HANDOFF P#-## (date, who/model)
Branch: wip/P#-##   Last good build: vNN (not released)
Done:      - ...
Remaining: - ...
Acceptance status: item 1 pass, item 2 fail (what happens), item 3 not started
Tried and did not work: - ...
Where to look: file:function, file:function
```

## 10. Definition of done

A chunk is done when every acceptance item in its roadmap block is true, the checklist in ROADMAP.md section 7.1 is ticked,
the commit is pushed, the live site shows the new version, and PROGRESS.md says so. Not before.
