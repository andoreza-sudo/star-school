# Whistlestop Roadmap: PreK to 6th Grade

Master plan for turning Star School into a polished, professional, fully offline learning app.
Written so that any person or AI model can pick up one small chunk and ship it without other context.

Companion docs: [CURRICULUM.md](CURRICULUM.md) (what to teach), [BRAIN_TEASERS.md](BRAIN_TEASERS.md) (puzzles),
[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) (look and feel), [CONTRIBUTING.md](CONTRIBUTING.md) (how to do a chunk, prompt template),
[PROGRESS.md](PROGRESS.md) (log of what has shipped).

Baseline when this plan was written: `VER = 'v30'`, one source file `src/src.html` (2,442 lines, 323 KB), built `index.html` 375 KB.

---

## 1. Vision and principles

Star School is the app a careful parent would build: a child opens a cheap tablet with no wifi, learns real grade-level
material for 15 to 20 minutes, and earns a fair amount of fun.

| # | Principle | What it means in practice |
|---|-----------|---------------------------|
| 1 | Offline always | After the first load, zero network. No CDN, no web fonts, no remote images. Everything is in the one built `index.html`. |
| 2 | Tablet first | Designed for a 7-inch, 600x960 CSS px, low-end Android tablet in Chrome. Portrait and landscape both work. Phone (380x780) must not break. |
| 3 | Kid safe | No accounts, no servers, no ads, no tracking, no links out, no free-text sharing. Grown-up area behind a hold gesture. |
| 4 | Fun first, learning real | Learning rounds are short (10 questions). Fun is earned by effort, not by grinding easy stops. |
| 5 | Mastery based | A child moves on by showing they know it. Missed items come back later (spaced review). Hints teach, they do not just reveal. |
| 6 | Never lose progress | Save data is versioned and migrated. No release may wipe or corrupt a child's stars, map or pet. |
| 7 | Audio first for little kids | PreK and K screens never require reading. Every prompt is spoken. |
| 8 | Small and fast | Built `index.html` stays under 1.5 MB (data banks, puzzle types and games in files of their own, A11 and A11b). 60 fps is not required, but every tap responds within 100 ms. |
| 9 | Boring technology | Plain HTML, CSS, JS. No framework, no bundler, no runtime dependencies. Build is one Python script. |

Non-goals: accounts or cloud sync, multiplayer, teacher dashboards, typing tutor (tablets have no keyboard),
open-ended writing grading, any generative AI at runtime.

## 2. Scope decision: subjects

| Subject | In scope | Grades | Why |
|---------|----------|--------|-----|
| Math | Yes, core | PreK-6 | Fully generatable, biggest payoff, already the strongest part. |
| Reading and Language Arts | Yes, core | PreK-6 | Phonics, sight words, spelling, grammar, vocabulary, comprehension. Needs authored word lists and passages. |
| Spanish | Yes, core | Level based (any grade) | Already exists. Grows from words to phrases and simple sentences (ACTFL Novice Low to Novice High). |
| Brain Teasers | Yes, core | PreK-6 in 4 bands | Requested. Logic, spatial and number puzzles. See BRAIN_TEASERS.md. |
| Handwriting (letter and number tracing) | Yes, small | PreK-K | Touch screens are ideal for it, and it is the main missing PreK skill. |
| Discover (science, geography, civics) | Yes, stretch | K-6 | Fact banks, not generators. Useful but lower priority and every fact needs review. Ships last in Phase 2. |
| Typing | No | | No physical keyboard. Spelling uses an in-app letter pad instead. |
| Writing/composition | No | | Cannot be checked offline without AI. |

## 3. Grade bands, placement and adaptation

### 3.1 Grade values

`S.grade` is a number: `-1` PreK, `0` K, `1`..`6` for 1st to 6th. Every world on a map has a grade tag `g`.

| g | Label | Typical age | Reading assumption | Round rules |
|---|-------|-------------|--------------------|-------------|
| -1 | Pre-K | 3-5 | None. Audio only. | 6 questions, 3 choices max, big pictures |
| 0 | K | 5-6 | Letters, a few sight words | 8 questions, audio on every prompt |
| 1 | 1st | 6-7 | Simple sentences | 10 questions, audio auto-plays |
| 2 | 2nd | 7-8 | Short paragraphs | 10 questions, audio on tap |
| 3-4 | 3rd-4th | 8-10 | Independent reader | 10 questions |
| 5-6 | 5th-6th | 10-12 | Independent reader | 10 questions, multi-step items |

### 3.2 How a child is placed

1. **Setup**: grown-up or child picks a grade (one tap, 8 big buttons). Stored in `S.grade`.
2. **World gating** (chunk P1-05): a world is open if it is the first world, or its grade `g <= S.grade`, or the previous world is
   finished/skipped, or the child already has progress in it. Nothing at or below the child's grade is ever locked.
3. **Placement quiz** (chunk P1-07), optional, per subject, not offered for PreK:
   - Starts one grade below `S.grade`. Asks 4 questions sampled from one world ("testlet").
   - 3 or 4 right: move up one world. 0 or 1 right: move down one world. 2 right: one more testlet at the same world (pass at 6 of 8).
   - Stops when a failed world sits directly above a passed world, or after 5 testlets (20 questions).
   - Result: the map starts at the lowest world not passed. Earlier worlds get a "skipped" check mark (not stars) and stay playable.
   - No "wrong" feedback during placement, only neutral "Got it". Can be re-run from Grown-ups.
4. **Test out** (exists today): 9 of 10 on a world skips it. Stays.

### 3.3 How difficulty adapts (chunk P1-08)

- Per stop (`skill + level`) the app keeps a mastery record: attempts, first-try accuracy as a moving average, median answer time, days practised.
- States: `new` -> `learning` -> `practised` (>= 70% over 10+ tries) -> `mastered` (>= 90% over 20+ tries on 2+ different days).
- Inside a round, after question 5:
  - 5 of 5 first-try and fast: remaining questions become **challenge** questions from the next harder stop of the same skill. Wrong challenge answers do not cost stars.
  - 2 or fewer of 5: **support** mode. Hint shows before the first try, and half the remaining questions come from the previous level of the same skill.
- 3 wrong in a row at any time: pet offers a hint and the next question is an easier one.
- Mastered stops earn less game time on replay (already true in `ptCalc`), and are the source of spaced review questions.

## 4. Architecture decisions (already made, do not reopen without cause)

| # | Decision | Reason |
|---|----------|--------|
| A1 | Output stays ONE `index.html`. Source is split into ordered files under `src/css` and `src/js`, concatenated by `tools/build.py` in filename order. No ES modules: everything stays in one global script scope. | The single biggest cost of every AI session is reading a 323 KB file. Small files fix that. Concatenation is byte-identical to today, so risk is near zero. Service worker stays unchanged. |
| A2 | No framework, no npm runtime deps. Dev-only deps allowed in `tools/` (playwright-core). | Offline, small, long-lived. |
| A3 | Save data has a schema number `S.v` and an ordered list of migrations. Storage key `starschool-v2` never changes. | Never wipe progress. |
| A4 | Skill IDs and the meaning of each `(skill, level)` are frozen forever. New material = new level number or new skill ID. Skill IDs must not end in a digit. | Progress is keyed by `skill + level` (for example `add1`). |
| A5 | Worlds get stable string IDs (`m_meadow`). Anything saved per world uses the ID, never the index. | Lets us insert PreK worlds before existing ones. |
| A6 | Question kinds live in a registry `KIND[name] = {render, bind, reveal, validate}`. Generators only return data. | Adding kinds without touching the round engine; one validator per kind for tests. |
| A7 | All generator randomness goes through a seedable `rnd()`. A question can be regenerated from `(skill, level, seed)`. | Spaced review stores 3 small values instead of stale HTML; tests are reproducible. |
| A8 | Puzzles that need a unique solution (sudoku, MathDoku, logic grids) are generated and verified at dev time by Node tools and shipped as compact banks. Runtime only transforms and checks them. | No heavy solver on a slow tablet; uniqueness is proven by tests. |
| A9 | Fact content (grammar, vocabulary, passages, science) lives in data files `src/data/d-*.js` using one bank format, consumed by one generic generator. | Content chunks become pure data entry that Sonnet does well, and audits are easy. |
| A10 | UI chrome uses an inline SVG icon sprite and design tokens. Emoji are allowed only as content pictures, and only from an allowlist known to render on old Android. | Professional look; cheap tablets show blank boxes for newer emoji. |
| A11 | If built `index.html` passes 1.5 MB, move data banks to a second precached file. Not before. **Done 2026-11-11 (v97)**, ahead of the 5th/6th grade worlds and puzzle types: `src/data/*.js` builds into `data.<VER>.js`, loaded by a plain `<script src>` between the code and `boot.js`, precached under the same `VER` cache; boot refuses to start on a missing or mismatched file (CONTRIBUTING 3.3). **Extended 2026-11-11 (A11b, v105)** when index.html was back at 1.39 MB: the Brain Teaser puzzle types (`src/js/NN-bt-*.js` with their `NN-bt-*.css`) build into `bt.<VER>.js` and the Game Room (`60-blocks` to `72-shapes`, any `NN-game-*.js`) into `games.<VER>.js`, by the `PARTS` list in `tools/build.py`; same plain script tags (code, bt, games, data, boot), same `VER` cache and stamp check. index.html went from 1,394,701 to 1,068,449 bytes. | Keep the simple model until it hurts. |

### Data model additions (all optional fields, added by migrations)

| Field | Added by | Shape |
|-------|----------|-------|
| `S.v` | P0-03 | integer schema version (3 after P0-03) |
| `S.err` | P0-05 | ring of last 20 `{t, msg, ver}` |
| `S.wdone` (re-keyed) | P1-05 | `{worldId: 1}` |
| `S.skip` | P1-05/07 | `{worldId: 1}` skipped by placement or test out |
| `S.grade` | P1-06 | -1..6 |
| `S.place` | P1-07 | `{path: {world, date, asked, right}}` |
| `S.mast` | P1-08 | `{nid: {n, p, ms, d, last}}` attempts, accuracy EWMA, median ms, distinct days, last day |
| `S.flu` | P5-01 | `{setId: {best, hist: [[day, sec, right]] (last 30)}}` |
| `S.rev` | P5-02 | `[{sk, lv, seed, label, box, due, n}]` max 150 |
| `S.streak` | P5-04 | `{days: {'YYYY-M-D': rounds}, best}` last 120 days |
| `S.day.m` | P5-08 | `[{k, p, d}]` three daily missions (k kind, p subject path, d 1 when done); lives inside `S.day` (`{d, r, done, m}`), which is replaced each new day; missing or damaged: drawn again; no migration |
| `S.log` | P5-05 | `[{d, sec, rounds, by: {math, read, es, bt, disc}}]` last 60 days |
| `S.bt` | P3-01 | `{type: {lvl, stars, seen: [], best}}`, plus `S.bt.daily` |
| `S.ptCfg.need` | P5-09 | integer 0-120, minutes of learning needed each day before the Game Room opens (absent = 0) |
| `S.pt.open`, `S.pt.met` | P5-09 | `open`: day key the grown-up opened the Game Room anyway; `met`: `{day, min}` learn-first already done today (both absent = none) |
| `S.ptCfg.ls1`, `.ls2`, `.ls3`, `.lsT` | LS-STOP | integers 0-10, minutes of game time a lesson pays: first pass (absent = 5), second pass (2), each later pass, once a day per lesson (1), a good try that did not pass, once a day, before the first pass, never more in all than the first pass (1); Grown-ups, Game time; read with `lsPayCfg()` |
| `S.lsPay` | LS-STOP | `{nid: {n, d, d3, t, td}}` lesson pay history: proven passes, day key of the last pass, of the last paid later pass, minutes paid for good tries, day key of the last paid try; optional, absent = never passed or paid; no migration |
| `S.lsOpen` | LS-STOP (migration 6, save v7); TEACH-3b (migration 7, save v8: the 21 lesson stops of v182); READ-SHAPES (migration 8, save v9: the 19 reading lesson stops of v184); TEACH-5S (migration 9, save v10: the 12 Spanish and Discover lesson stops of v187) | `{nid: 1}` lesson stops an old save had already reached (the stop before passed, or a later stop of its world passed) and not passed: kept open, not locked behind their lesson; absent = none |
| `S.rally` | G-02, G-02b | Star Rally: `{spk, races, best: {track: ms}, stars: {track: 0-3}, paint, paints: {hue: 1}, stk, stks: {id: 1}, body, mode, quiz, tilt, place}`; G-02b added by id with defaults: `cups: {cupId: {best: 1-4 (gold, silver, bronze, no trophy), runs}}`, `cup: {id, i: 0-2, pts: {you, fox, bunny, bear, penguin, frog}}` (a cup being raced; dropped if its cup is not open), `lap: {track: ms}` (best time-trial lap), `ghost: {track: {ms, g}}` (that lap, two letters per 0.1 s, at most 2400), `upg: {grip, turbo, bumper: 0-3}`; created when the game is first opened (absent = a new player); every field read with a default and checked (`rlS()`), sparkles never below 0; no migration (a G-02 save keeps its sparkles, stars, best times and purchases; cups with a raced track count as open). `S.race` stays Fact Race's bests. G-RALLY2 (v163) added by id with defaults, no migration: `kit` (`''` or a body kit id), `kits: {id: 1}`, `whl` (`''` or a wheels id), `whls`, `horn` (`'beep'` free, or a horn id), `horns`, `trail` (`''` or a trail id), `trails`, `tw` (the `today()` date the day's twist paid its bonus); a chosen item that is not owned falls back to the free one, unknown ids are dropped. The new tracks use the existing maps under their own ids (`stars`, `best`, `lap`, `ghost`: `'woods-0'`, mirror `'meadow-0m'`), the new cups `cups` (`maple`, `msprout`, `mwave`, `mfrost`, `mstar`, `mmaple`) |
| `S.buzz` | G-RALLY2 (R-03 A4) | Grown-ups switch "Buzz: a short vibration in games", per child: `false` = off; absent (or `true`) = on; never buzzes in Calm mode (`buzz()` in 10-sfx.js) |
| `S.garage` | G-HC2, G-HC3 (Hill Climb, older fields from the first versions) | `{bolts, up: {engine, tires, susp, tank: 0-5}, best: {world: m}, veh, vehs: {id: 1}, paint (a colour role: r b g o p v k2 y), paints: {role: 1}, st: {stageId: bits 1 goal, 2 mission 1, 4 mission 2}, easy (true / false; absent = on for Pre-K to 2nd grade), own2: {itemId: 1} (G-HC3 garage level 2), rim, trail, top (the level 2 item in use of each kind, or ''), day (today() of the last day today's drive paid its bonus; absent = never)}`; kept from older saves and still read: `lv` (old level stars open their world), `best` (old free-drive distances open their world and stay the distance-drive bests), `mode`, `rush`; `missions` (old random missions) pay their bolts once if done, then become `[]`. Every field read with a default and checked by `garageS()` (bolts an integer >= 0, levels 0-5, unknown stage ids dropped, old raw paint colours mapped to roles, a vehicle not owned falls back to the jeep); `susp`, `st` and `easy` added by id with defaults, no migration G-HC3: new fields by id with defaults, no migration: a G-HC2 save gets `own2 {}`, empty `rim`/`trail`/`top` and no `day`; an unknown item, an item not owned or of the wrong kind is dropped; no streak is kept. |
| `S.bb.bp` | G-01 | `{blueprintId: stars 1-3}` Block Builder blueprint stars by id (`tower`, `stairs`, `wall`, `gate`, `tree`, `bridge`, `pond`, `snowman`, `boat`, `castle`, `house`, `pyramid`, `palace`); made on first read from the old index array `S.bb.ch` (kept, still written for the ten old blueprints); absent = made again |
| Children (outside `S`) | P5-10 | up to 4 saves, one `S` each: child 1 stays `starschool-v2` (unchanged, never moved), children 2-4 `starschool-v2-p2` .. `-p4`; index `starschool-v2-profiles` = `{v: 1, ids: [slot order], cur}` (only written once a second child is added; never the only copy: slots that exist are children, a damaged index is kept under `-profiles-corrupt` and rebuilt); `starschool-v2-go` = the child just picked, read once by the next start. Per child: `<key>-bak`, `<key>-corrupt`, `<key>-undo`, `starschool-neon[-pN]`; voice clip ids of children 2-4 start with `pN:`. No field of `S` changes and no migration: each child's save is the same `S` (01-profiles.js header) |
| `S.bb.day`, `S.bb.days`, `S.bb.gal`, `S.bb.worlds[i].t`, `.bk`, `.st` | G-01b | Block Builder journey: `day` `{k: day key, s: stars 1-3}` today's build of the day (another day's key = not built today), `days` count of days a build of the day was built, `gal` `[{n: name, d: the world packed in runs (bbPack), t: day key}]` the gallery (at most 12); per world `t` its kind (`island` ... `sky`; absent = from the old name, else island), `bk` `{blockId: n}` blocks built (themed goals), `st` stamp indexes used. All by id with defaults, no migration; chapters, trophies and unlocks are worked out from `S.bb.bp` (nothing new stored); blueprint ids unchanged (`snowman` and `pyramid` now build with sand / ice brick, same ids and stars); 11 new ids (`stripes`, `snowwall`, `lodge`, `igloo`, `cabin`, `cloudfloor`, `starstairs`, `arch`, `rtower`, `skyship`, `skycastle`); block ids 27-36 added at the end (never renumbered) |
| `S.studio.gal`, `.gi`, `.done`, `.day`, `.nm`, `.mu` | G-ART2 | Art Studio: `gal` one gallery for every activity, newest first, at most 30 `[{i id, k kind (v page, sh number picture, px pixel art, fp Block Paint, n Neon strokes, ni Neon image), v picture key, n name, t time, h heart 0/1, d data}]` (fills as `{p: values, s: one letter a piece}`, pixel bits as hex or `all`, Neon strokes as `{v:1, s:[{b,h,z,y,m,r,p}]}`); when full the oldest without a heart goes (at most 24 hearts); `gi` last id; `done` `{pictureKey: 1}` pictures finished with Done (pack stars; `S.cbn.done` and `S.cbs.done` also count); `day` day key of today's picture done; `nm` 1 once the old Neon store (`starschool-neon[-pN]`, left untouched) was moved in (each drawing with a heart); `mu` music on. `S.studio.pal` may hold an old palette name with a picture in front (read by its last word). All read with defaults, no migration |
| `S.bb.gl` | G-BB2 | Block Builder look: `0` = the 2D look chosen in More ("3D look" off); absent = the 3D look where WebGL works (the 2D look otherwise). Optional, no migration; worlds unchanged |
| `S.bb.worlds[i].goals`, `.n`, `.kinds`, `S.bb.seen` | G-01 | per world: free-build goals done `{goalId: 1}`, blocks built (count), block ids used (array); `seen` 1 once the first tip showed. All optional, read with defaults; world data `d` unchanged |
| `S.bb.worlds[i].mk`, `.pj` | G-BB3 | per world: `mk` the blocks the child built (one bit a cell, 16 x 16 x 14, base64, about 600 letters; set by Build, Line, Wall and Floor in free build, cleared by Break, not set by stamps), read by the themed goals; absent or damaged = nothing built yet (old worlds: blocks from before v167 do not count for the new goals); `pj` `{projectId: steps done}` the big projects (`farm`, `harbour`, `mine`, `castle`, `oasis`, `town`, `playground`, `bigcastle`, `beachhouse`, `ship`, `village`, `palace`, `skycastle`, `rocket`), a finished project is also in `goals`. Both optional, no migration; the 42 new goal ids are new keys in `goals`, the 18 old ones unchanged |
| `S.snack` | G-04a | Snack Stand: `{coins, days, served, stars: {place: 0-3}, combo, own: {shopId: 1}, awn, sign, ctr, place, mode, till}`; created when the game is first opened (absent = a new player; the hub reads it without creating it, `snPeek()`); every field read with a default and checked by `snS()` (coins an integer >= 0, unknown places and shop ids dropped, a style not owned falls back to the free one, a place not yet open falls back to the park); no migration. Its coins are the game's own, not `S.coins` |
| `S.cheerV` | EN-PRAISE | Grown-ups "Cheer voices", per child: `'f'` female, `'m'` male, `'tts'` the tablet's voice; absent (or anything else) = Mixed. Read with `cheerMode()`; no migration |
| `S.snack` | G-04a | Snack Stand: `{coins, days, served, stars: {place: 0-3}, combo, own: {shopId: 1}, awn, sign, ctr, place, mode, till}`; created when the game is first opened (absent = a new player; the hub reads it without creating it, `snPeek()`); every field read with a default and checked by `snS()` (coins an integer >= 0, unknown places and shop ids dropped, a style not owned falls back to the free one, a place not yet open falls back to the park); no migration. Its coins are the game's own, not `S.coins`. G-04a2 adds, by id with defaults (no migration): `kind` ('mix' or an open kind of day; else 'mix'), `book` {dishId: times made} (unknown ids dropped), `cafe` {cafeId: 1} (the café journey stages and upgrades; unknown ids dropped), `kd` {kindId: best stars 0-3}, `tw` (the date string today's guest was served, else '') |
| `S.esSpk` | S-SPK | Grown-ups switch "Spanish speaking practice", per child: `false` = off; absent (or `true`) = on. Read with `spkOn()`; no migration |
| `S.day.spk` | S-SPK | integer 0-99, Spanish "Say it!" steps finished with "I said it!" today (the "Say 5 Spanish words" mission, kind `speak` in `S.day.m`); lives in `S.day`, replaced each new day; absent = 0. Recordings are not in the save (S-SPK2 keeps a few in IndexedDB for the Listening corner) |
| `S.spkKeep` | S-SPK2 | how long the Listening corner keeps this child's Say it! recordings (IndexedDB 'starschool-say', on the tablet only): `'day'` (absent), `'week'` or `'never'` (none kept); read with `spkKeep()`; no migration |
| `S.spkStars` | S-SPK2 | `[{es, t}]`, at most 10: stars a grown-up gave in the Listening corner, not yet shown; Home shows "Your grown-up gave you a star for ‘<es>’!" once with a sticker each (at most 3) and empties it; absent = none; no migration |
| `S.stkDry` | STK-2 | integer, doubles drawn since the last new sticker; after one double the next draw is a sticker the child does not have (while any is missing); absent or damaged = 0; no migration |
| `S.pin` | G-FEEL2 | the report card's "Practise this next" pin: `{p: path, sk, lv, t: stop name, d: day key it was pinned}`, or `null` (none). Added by id with the default `null` at the top of `migrate()` (no version step; nothing else in the save changes). On the first mission draw of a later day it becomes the first mission (`S.day.m[0]` = `{k: 'round', p, i: stop index, pin: 1, d}`) and is set back to `null`; a stop that is gone or not open is dropped quietly |
| `S.rally.gates` | G-FEEL2 | Star Rally boost gates, chosen on the rally menu or in Grown-ups: `'on'` / `'off'`; absent = on from 1st grade (an old `quiz: true` stays on; the old `quiz: false` was only the default, so it is not a choice). Read with `rlGatesOn()` (80-grown.js) without changing the save; `quiz` is never rewritten |
| `S.hop` | G-04b | Sky Hop: `{runs, best: {course: ms}, stars: {course: 0-7, one bit per hidden star}, medal: {course: 0-3}, mode: 'one' \| 'free', world: 0-3, trail, cur}`; created when the game is first opened (absent = a new player; the hub reads it without creating it, `hopPeek()`); every field read with a default and checked by `hopS()` (unknown course ids dropped, numbers clamped, a mode by grade, a trail without its stars falls back to none, a course or world not yet open falls back to an open one); no migration. Nothing in it changes while the app is closed |
| `S.day.spk` | S-SPK | integer 0-99, Spanish "Say it!" steps finished with "I said it!" today (the "Say 5 Spanish words" mission, kind `speak` in `S.day.m`); lives in `S.day`, replaced each new day; absent = 0. Recordings are never saved |
| `S.hop` | G-04b, G-04b2 | Sky Hop: `{runs, best: {course: ms}, stars: {course: 0-7, one bit per hidden star}, medal: {course: 0-3}, mode: 'one' \| 'free', world: 0-7, trail, cur}`; G-04b2 added by id with defaults: `ghost: {course: text}` (the best run, two letters every 0.2 s, at most 1600; kept only for a finished course and dropped when damaged), `own: {costume: 1}`, `wear` (a costume owned, else `none`), `spent` (stars spent on costumes), `bonus` (stars from today's twist), `day: {k: day key, c: course, tw: rule, done: 0/1}` (today's twist, kept for the day); season 2 course ids (`q1`-`q6`, `t1`-`t6`, `a1`-`a6`, `c1`-`c6`) use the same `best` / `stars` / `medal` maps; old saves keep every course, star, medal, trail and mode; created when the game is first opened (absent = a new player; the hub reads it without creating it, `hopPeek()`); every field read with a default and checked by `hopS()` (unknown course ids dropped, numbers clamped, a mode by grade, a trail without its stars falls back to none, a course or world not yet open falls back to an open one); no migration. Nothing in it changes while the app is closed |
| `S.garage.hop`, `.bs`; `S.rally.mv`, `.bs`; `S.snack.mv`, `.bs`; `S.hop.mv`, `.bs`; `S.bb.mv`, `.bs` | G-MOVES | One new move and one boss per game. `mv` / `hop`: `1` once the new move's card was seen (absent = not seen). `bs`: the bosses `{id: {n: tries not won, w: wins}}` by Hill world id (`meadow` ...), Rally cup id (`sprout` ... `maple`), Snack place id, Sky Hop world index (`'0'`-`'7'`), Block Builder chapter id (`meadow`, `beach`, `snow`, `sky`). Set by id with defaults in each game's own save reader (`garageS`, `rlS`, `snS`, `hopS`, `bbS` through `GH.bossRec`); unknown or damaged entries are dropped. No migration |
| `S.bb.half` | R9 fix 9 | Block Builder builds left half built, at most 8, one a build, the last touched last: `[{k, c, m?, a?, d?, t?, f?, h?}]`: `k` the blueprint id, `day`, `boss0`-`boss3` or `c:<challenge id>`; `c` the child's blocks packed in runs (bbPack of what differs from the build's start); `m`, `a` mistakes and their spots; `d` the day key (`day` only); `t`, `f`, `h` a challenge's tests, failed tests, help blocks. Absent = none; a finished build is taken out; a state that does not fit its build is ignored. No migration |
| `S.garage.ez` | R9 fix 8 | Hill Climb quiet help: `{s: stage id, x: metres, n: failed drives there 1-9}`, the last stage failed; two or more make that stage gentler until it is won. Absent or damaged = none. No migration |

## 5. Phases

| Phase | Goal | Chunks | Opus |
|-------|------|--------|------|
| 0 Foundation and tooling | Safe, cheap sessions: tests, screenshots, split source, save versioning | 5 | 0 |
| 1 Architecture and content framework | Everything content needs: question kinds, grades, placement, adaptivity, visuals library | 11 | 5 |
| 2 Curriculum expansion | Math, ELA, Spanish, Discover from PreK to 6 | 37 | 2 |
| 3 Brain Teasers | Puzzle hub and 12 puzzle families | 17 | 4 |
| 4 Visual redesign | Tokens, icons, mascots, every screen restyled | 17 | 3 |
| 5 Retention | Fluency sprint, spaced review, streaks, report card, backup | 10 | 2 |
| 6 QA and release | Accessibility, performance, content audits, 1.0 | 5 | 3 |
| **Total** | | **102** | **19 (19%)** |

Sonnet does 83 chunks (81%). Opus gets only the hard cores: engine refactors, adaptive logic, solvers, and the three visual systems
that set the style everyone else copies.

The count is above a typical 40-80 because the scope is nine grade levels in four subjects and every chunk is deliberately small.
Chunks marked **STRETCH** (6 of them) can be skipped for a 1.0 release.

### 5.1 Execution order (waves)

Phase numbers group work by topic. This is the order to actually do it in. Within a wave, chunks can be done in any order
that respects the "Deps" line, but only one chunk at a time lands on `main`.

| Wave | Chunks | What the child or parent notices |
|------|--------|-----------------------------------|
| **1. Start here** | **P0-01, P0-02, P0-03, P0-04, P5-01** | Nothing breaks, then a daily "Beat your time" math sprint |
| 2 | P0-05, P5-04, P1-01, P1-02, P4-01, P4-02 | Streak calendar; first new icons |
| 3 | P1-03, P1-04, P1-05, P1-06, P1-09, P1-10, P1-11 | Grade pick at setup; nothing locked below grade |
| 4 | P1-07, P1-08, P5-02, P5-03, P5-05, P5-06 | Placement quiz, smarter rounds, spaced review, report card |
| 5 | P2-01 to P2-07 (math PreK-3), P2-15, P2-18, P2-19, P4-13 | Big content jump for younger grades, with drawn pictures for counting and core nouns |
| 6 | P4-03, P4-04, P4-05, P4-08, P4-10, P4-11, then P4-18 | App looks new on the main screens; a full graphics pass removes the flat, dated look everywhere |
| 7 | P2-08 to P2-14 (math 4-6), P2-20 to P2-29 (ELA) | Upper grades |
| 8 | P3-01 to P3-10 | Brain Teasers open |
| 9 | P4-06, P4-07, P4-09, P4-12, P4-14 to P4-17, P2-16, P2-17 | Rest of the redesign, tracing |
| 10 | P2-30 to P2-37, P3-11 to P3-17, P5-07 to P5-10 | Spanish growth, Discover, remaining puzzles |
| 11 | P6-01 to P6-05 | Version 1.0 |
| 12 | R-01, R-02 (queued by Andy) | Expert review of every teaching section and of every game, with a prioritised list of improvements |
| 13 | G-01 to G-04 (queued by Andy) | Fix Block Builder, a racing game, and new games chosen from what children play most |

Rule for anything built after P4-01 and P4-02 land: new UI must use design tokens and `ico()` icons, never new hard-coded colors or emoji chrome.
Content pictures go through `picFor(word, emoji)` (`src/js/15-pics.js`, added before wave 5) so object art replaces emoji everywhere without touching generators. P4-13 moved from wave 9 to wave 5 for the same reason.

## 6. Chunk catalog

### How to read a chunk

- **Model**: Sonnet or Opus.
- **Size**: S = up to about 150 changed lines, M = 150 to 500, L = 500 to 900. Anything bigger must be split before starting. All sizes fit one session if the budget rules in section 10 are followed.
- **Deps**: chunks that must be shipped first.
- **Files**: names assume the split layout from P0-02 (see CONTRIBUTING.md, "Repo layout"). Code files are in `src/js/`, data files named `d-*.js` are in `src/data/`. Before P0-02, the same code is in `src/src.html`.
- **Accept**: must all be true before commit. Every chunk also has to pass the release checklist in section 7.
- **Out**: things you must not do in this chunk.

Every chunk is independently shippable: build, test, bump `VER`, commit, push. `main` must never be broken.

---

### Phase 0: Foundation and tooling

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| P0-01 | Test and screenshot harness | Sonnet | M | none |
| P0-02 | Split source into ordered files (byte-identical build) | Sonnet | M | P0-01 |
| P0-03 | Save schema version, migration runner, backup | Sonnet | S | P0-02 |
| P0-04 | Generator test upgrade, emoji allowlist, size budget | Sonnet | S | P0-02 |
| P0-05 | Error guard and on-device debug log | Sonnet | S | P0-03 |

**P0-01 · Test and screenshot harness** · Sonnet · M · **DO FIRST**
- Files: new `tools/package.json` (devDependency `playwright-core` only), `tools/lib/browser.js`, `tools/shots.js`, `tools/smoke.js`, `tools/check.sh`, `tools/fixtures/*.json`, `.gitignore` (`tools/node_modules`, `tools/out`).
- Scope: `browser.js` launches system Chrome (`CHROME` env or `/usr/bin/google-chrome`), opens the built `index.html` via `file://`, can pre-seed `localStorage['starschool-v2']` from a fixture, collects console errors. `shots.js <screen...>` saves PNGs to `tools/out/` at 600x960, 1024x600, 380x780; screens are named entries that call existing globals (`home()`, `pathMap('math')`, `start('math',0)`, `gameRoom()`, `grown()`, finish screen, setup). `smoke.js` is a bot: fresh setup, plays one full round on each path by reading `G.q.ans` and tapping the right UI, opens Game Room, Grown-ups; fails on any console error or uncaught exception. Fixtures: `fresh.json`, `midway.json` (a v30 save with progress in all three paths, misses, coins, wearables), `maxed.json`. `check.sh` runs build, `test.js`, `smoke.js`, prints file sizes.
- Accept: `bash tools/check.sh` exits 0 on v30 code; `node tools/shots.js home map question` writes 9 PNGs; README section in CONTRIBUTING already describes these commands, keep names identical.
- Out: no app code changes; no browser download (use system Chrome).

**P0-02 · Split source into ordered files** · Sonnet · M · **DO SECOND**
- Files: `src/shell.html`, `src/css/*.css`, `src/js/*.js`, `src/boot.js`, empty `src/data/`, `tools/build.py`, `tools/test.js`; delete `src/src.html`.
- Scope: cut `src/src.html` at the existing `/* ---------- name ---------- */` markers into the files listed in CONTRIBUTING.md "Repo layout" (line ranges given there). `build.py` concatenates `shell` head + all `src/css/*.css` (sorted) + middle + all `src/js/*.js` (sorted) + all `src/data/*.js` (sorted, none yet) + `src/boot.js` + tail, then does the existing `__VER__`/font replacement. `test.js` reads the same concatenation without `boot.js` (replacing today's string-strip of the boot lines). Use a script to do the cutting, do not retype code.
- Accept: with `VER` unchanged, the new build's `index.html` has the same SHA-256 as the old one (record both hashes in the commit message). Then bump `VER`. `tools/check.sh` passes. No JS file over 60 KB except `60-blocks.js`, `62-hill.js`, `72-shapes.js`.
- Out: no code edits, no renames, no reordering, no reformatting.

**P0-03 · Save schema version and migrations** · Sonnet · S · **DO THIRD**
- Files: `src/js/00-core.js`, `tools/test.js`, `tools/fixtures/`.
- Scope: implement section 9 of this doc: `S.v`, `MIGRATIONS` array, `migrate()` run once at load before any other code reads `S`, one-time backup to `starschool-v2-bak` before migrating, `save()` reports failure (quota) via a flag shown in Grown-ups. Fold the two existing inline migrations (`S.maps`, `S.mapv`) in as migrations 1 and 2 without changing their behaviour. New saves start at the latest version.
- Accept: test loads each fixture (plus an empty save and a corrupt-JSON save) through `migrate()` and asserts stars, coins, maps and pet are unchanged and `S.v` is latest; corrupt JSON does not crash and does not overwrite the bad data until first `save()` (keep it in `starschool-v2-corrupt`).
- Out: no new features; do not rename the storage key.

**P0-04 · Generator test upgrade, emoji allowlist, size budget** · Sonnet · S · **DO FOURTH**
- Files: `tools/test.js`, new `tools/emoji-allow.txt`, `tools/check.sh`.
- Scope: restructure `test.js` into named checks with a non-zero exit code on failure (today it only prints). Add: every `NODES` entry points at an existing skill and level; every skill level is reachable from some node; `label` is non-empty and under 60 chars; `say` exists for every question; no `undefined`/`NaN` in `html`; choice count 2 to 4. Emoji check: every pictographic character in the source must be in `emoji-allow.txt` (seed it with what v30 uses; mark any above Unicode 11 with `# risky`). Size budget: fail if `index.html` > 1.5 MB, warn > 1.2 MB.
- Accept: `node tools/test.js` exits 0 on current code and exits 1 when a generator is deliberately broken (prove once, then revert).
- Out: do not fix content issues found; list them in PROGRESS.md.

**P0-05 · Error guard and debug log** · Sonnet · S
- Files: `src/js/00-core.js`, `src/js/80-grown.js`.
- Scope: `window.onerror` and `unhandledrejection` push `{t, msg, ver}` to `S.err` (ring of 20). If an error happens during a round, show a friendly "Oops, let's go home" button instead of a frozen screen. Grown-ups gets a collapsed "App log" section showing version, save size in KB, storage errors, last errors.
- Accept: smoke test injects a thrown error mid-round and recovers to home; log shows it.
- Out: no remote reporting of any kind.

---

### Phase 1: Architecture and content framework

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| P1-01 | Seedable randomness and question identity | Sonnet | M | P0-04 |
| P1-02 | Question-kind registry | **Opus** | M | P1-01 |
| P1-03 | New kinds A: number pads, multi-select, order | Sonnet | M | P1-02 |
| P1-04 | New kinds B: match, tap, spell | Sonnet | M | P1-02 |
| P1-05 | Stable world IDs, grade tags, world gating, long maps | **Opus** | L | P0-03 |
| P1-06 | Grade pick at setup and in Grown-ups | Sonnet | M | P1-05 |
| P1-07 | Placement quiz | **Opus** | M | P1-06 |
| P1-08 | Mastery tracking and in-round adaptation | **Opus** | M | P1-01, P1-05 |
| P1-09 | Content bank format, round hook, passage panel | Sonnet | M | P1-02 |
| P1-10 | Math visuals library, core | **Opus** | M | P4-01 |
| P1-11 | Math visuals library, part 2 | Sonnet | M | P1-10 |

**P1-01 · Seedable randomness** · Sonnet · M
- Files: `00-core.js`, all `3x-gen-*.js`, `22-qhelpers.js`, `tools/test.js`.
- Scope: add `mulberry32`, `let RNG=Math.random`, `rnd()`. Make `R`, `pick`, `shuffle`, `coin` use `rnd()`. Replace every direct `Math.random` inside generator files with `rnd()`. Add `genQ(sk, lv, seed)`: sets `RNG` to a seeded generator, calls `SK[sk].gen(lv)`, restores `RNG`, stamps `q.sk`, `q.lv`, `q.seed`. Replace direct `SK[..].gen(..)` call sites in the round engine, race and boss with `genQ` (random seed when none given).
- Accept: test: for every skill and level, `genQ(sk, lv, s)` called twice gives deep-equal questions for 200 seeds; games and art code still use `Math.random` (do not touch files 52 and up).
- Out: do not change what any generator produces; do not change how misses are stored (that is P5-02).

**P1-02 · Question-kind registry** · Opus · M
- Files: `50-round.js`, `54-race.js`, new `49-kinds.js`, `tools/test.js`.
- Scope: design and implement `KIND = {num, choice, build}` where each kind has `render(q)` (returns input-area HTML), `bind(q, submit)` (wires events, calls `submit(value, el)`), `reveal(q)` (shows the answer), `retry(q)` (state after a wrong try), `validate(q)` (returns list of problems, used by tests). Rewrite `renderQ`, `check` and the reveal path to go through `KIND`. Speed Race uses the same `render/bind`. Document the question-object contract at the top of `49-kinds.js`.
- Accept: behaviour identical for all existing skills (smoke test plus before/after screenshots of one `num`, one `choice`, one `build` question in portrait and landscape); `test.js` calls `KIND[q.kind].validate`; unknown kind fails the test.
- Out: no new kinds, no visual changes.

**P1-03 · New kinds A** · Sonnet · M
- Files: `49-kinds.js`, `src/css/30-learn.css`, test.
- Scope: (1) `num` gets `q.pad`: `'int'` (default), `'dec'` (adds `.`), `'neg'` (adds `±`), `'frac'` (two stacked slots, numerator then denominator, answer string `'3/4'`); `q.sep:'R'` (two side-by-side slots for quotient and remainder, answer `'9R2'`; also used for whole + fraction); `q.eq:'value'` compares numerically (so `0.50` = `.5`, `2/4` = `1/2`) while default stays exact string. Max length `q.max` (default 4, allow up to 9). (2) `multi`: choose all that apply; `q.ans` is a sorted array of values; a "Check" button. (3) `order`: tap tiles to arrange words or numbers in order; generalizes `build` (keep `build` working). Each kind has `validate`.
- Accept: a hidden dev skill `zz_demo` (in a file excluded from maps) exercises each new kind; screenshots at the three sizes show nothing clipped; keypad keys at least 48 px.
- Out: no curriculum content.

**P1-04 · New kinds B** · Sonnet · M
- Scope: (1) `match`: two columns of 3 to 5 items, tap one then its partner; all pairs right to pass; one wrong tap counts as a miss. (2) `tap`: `q.html` contains elements with `data-v`; tapping one submits its value (number line ticks, parts of a picture, a word in a sentence). (3) `spell`: in-app A-Z keyboard (QWERTY rows, 44 px min keys in portrait, plus `ñ á é í ó ú ü` row when `q.lang=='es'`), word spoken via `say`, slots like `build`; no system keyboard ever opens.
- Accept and Out: as P1-03.

**P1-05 · Stable world IDs, grade tags, gating, long maps** · Opus · L
- Files: `42-paths.js`, `46-home.js` (`pathMap`, `drawMap`), `50-round.js` (`finish`, `testOut`, `worldPool`), `58-playtime.js` (`ptCalc` uses `nd.wi`), `00-core.js` (migration 3).
- Scope: add `id` and `g` to every world (IDs and grades are fixed in CURRICULUM.md section 2). Migration: re-key `S.wdone` from `path+index` to world id; boss progress `boss0..3` in `S.maps[path]` re-keyed to `boss_<worldId>`; `S.ptRep` keys. Gating rule from section 3.2, with `S.skip`. Passed stops are always replayable. Stops added later to a finished world show a "NEW" tag and never re-lock anything. Map: must stay fast with 16 worlds and 150 stops: show a world picker strip (one chip per world, grouped by grade) and render only the selected world plus neighbours; open on the child's current world. `ptCalc` "harder world" bonus uses grade relative to `S.grade` instead of raw index.
- Accept: fixtures `midway` and `maxed` migrate with identical visible progress (screenshot compare of all three maps before and after); a test inserts a fake world at index 0 and asserts no stop that was open becomes locked; map draw under 50 ms at 6x CPU throttle with 16 fake worlds.
- Out: no new content worlds; no visual redesign of the map (P4-09).

**P1-06 · Grade pick** · Sonnet · M
- Files: `46-home.js` (`setup`), `80-grown.js`, `00-core.js` (migration: infer `S.grade` for existing saves from the highest world with progress).
- Scope: setup gains a grade step (8 buttons, spoken labels). Grown-ups can change grade. `gradeCfg(g)` returns round length and audio rules from section 3.1; round engine uses it (`n` 6/8/10; `auto` speech forced on for g <= 0).
- Accept: fresh setup at each of the 8 grades opens the right world; existing saves get a sensible grade and lose nothing; smoke test covers PreK (6 questions) and 3rd (10).
- Out: placement quiz.

**P1-07 · Placement quiz** · Opus · M
- Files: new `45-placement.js`, `46-home.js`, `80-grown.js`.
- Scope: implement section 3.2 step 3 as a small state machine that is pure (takes world list and answers, returns next testlet or result) plus a thin UI on the round engine (no stars, no wrong buzz, progress dots). Offer after setup and from Grown-ups ("Find my level"). Writes `S.place`, `S.skip`.
- Accept: unit tests simulate students of known level (answers right with p=0.95 below their level and p=0.2 above): placed within one world of truth in 95% of 2,000 runs, never more than 20 questions; quitting midway changes nothing.
- Out: per-skill diagnostics.

**P1-08 · Mastery and adaptation** · Opus · M
- Files: new `51-mastery.js`, `50-round.js`, `58-playtime.js`.
- Scope: implement section 3.3. `S.mast` updated on every first try. `harder(node)`/`easier(node)` = next/previous stop of the same skill in path order. Challenge and support modes inside `makeQ`. `masteryState(nid)` exported for the report card and map (small badge). Keep star thresholds unchanged.
- Accept: simulation tests: a 100%-fast bot gets challenge questions from question 6; a 30% bot gets support questions and auto hints; `S.mast` stays under 30 KB with 400 stops; no change for a middling bot.
- Out: spaced review (P5-02), UI redesign.

**P1-09 · Content bank format, round hook, passage panel** · Sonnet · M
- Files: new `37-bank.js`, `50-round.js`, `49-kinds.js`.
- Scope: implement the bank format in CURRICULUM.md section 8: `BANK[id] = [items]`, `genBank(id, lv)` picks an unseen item (per-round memory, then least-recently-seen) and builds a `choice`, `multi`, `order`, `match` or `spell` question; `SK[id].round(lv)` optional hook returning a whole round (used for passages: one passage, 5 questions); `q.ctx` renders a collapsible, scrollable context panel above the prompt (passage text with tap-to-hear words). Bank validator in `test.js`: answer present, 3 distractors distinct from answer and each other, no bad words, length limits.
- Accept: demo bank of 6 items and one demo passage render correctly at all three sizes; validator catches a seeded bad item.
- Out: real content.

**P1-10 · Math visuals library, core** · Opus · M
- Files: new `23-viz.js`, `src/css/30-learn.css`.
- Scope: `VIZ` functions that return compact inline SVG strings sized by viewBox and styled with design tokens: `tenFrame(n, total)`, `base10(n)` (flats, rods, units up to 999), `numLine({min, max, step, marks, hide, tapValues})`, `fracBar(n, d, opts)`, `fracCircle(n, d)`, `clock(h, m)` (replace the current one only if identical in look), `array(rows, cols)`, `dots(n, layout)` for counting. Set the visual language: stroke weights, colors, rounded joins, how "selected" and "faded" look. Add a dev sheet `tools/shots.js viz`.
- Accept: sheet screenshot reviewed; each SVG under 2.5 KB for typical inputs; no `filter` usage; readable at 380 px width.
- Out: using them in generators.

**P1-11 · Math visuals library, part 2** · Sonnet · M
- Scope: following P1-10's style exactly: `ruler(len, unit, obj)`, `barGraph(data, scale)`, `pictograph`, `linePlot`, `shape(name, opts)` (2D set from CURRICULUM M-shape plus 3D solids), `areaGrid(w, h)`, `rectSides(w, h, labels)`, `angle(deg)`, `coordGrid({quadrants, points})`, `balance(left, right)`, `coinSVG(v)`, `tally(n)`, `tableInOut(rows)`.
- Accept and Out: as P1-10.

---

### Phase 2: Curriculum expansion

Every content chunk follows the same recipe:
1. Read the named section of CURRICULUM.md. Implement exactly those skill levels as generators in the named file.
2. Register them in `38-skills.js`, add the stops to the named world in the order given in CURRICULUM.md section 2 (create the world if it does not exist).
3. Hints for every level (`hint.k`), `say` text for every question, `label` unique per item.
4. `node tools/test.js` (3,000 samples per level, zero errors), smoke test, one screenshot per new level at 600x960 and one at 380x780.
5. Shared "Out": do not change existing levels; do not add skills not listed; no new question kinds.
6. A content chunk that is running long may ship in two commits (first half of the stops, then the rest). Each commit must pass the checklist and leave the world playable.

#### 2A Math

| ID | Title | Model | Size | Deps | Curriculum section | New file |
|----|-------|-------|------|------|--------------------|----------|
| P2-01 | PreK math: world Tiny Town | Sonnet | M | P1-06, P1-10 | M-PK | `31-gen-math-early.js` |
| P2-02 | K math: world Shape Garden | Sonnet | M | P2-01, P1-11 | M-K | same |
| P2-03 | 1st grade gaps: world Clock Tower | Sonnet | M | P1-11, P1-03 | M-1 | same |
| P2-04 | 2nd grade gaps: world Treasure Bay | Sonnet | M | P2-03 | M-2 | same |
| P2-05 | 3rd: world Multiply Mountain (facts) | Sonnet | M | P1-03 | M-3a | `33-gen-math-mid.js` |
| P2-06 | Fractions core (`frac` 2-8 generators; stops 2-5) | Sonnet | M | P1-10, P1-04 | M-frac | `33-gen-math-mid.js` |
| P2-07 | 3rd: world Fraction Forest | Sonnet | M | P2-06, P1-11 | M-3b | same |
| P2-08 | Step-by-step hint engine | **Opus** | M | P1-02 | M-hints | `39-hints.js` |
| P2-09 | 4th: world Factor Factory | Sonnet | M | P2-08, P2-05 | M-4a | `35-gen-math-upper.js` |
| P2-10 | 4th: world Decimal Desert | Sonnet | M | P2-07, P2-08 | M-4b | same |
| P2-11 | 5th: world Volcano Lab | Sonnet | M | P2-09 | M-5a | same |
| P2-12 | 5th: world Crystal Caves | Sonnet | M | P2-10 | M-5b | same |
| P2-13 | 6th: world Sky City | Sonnet | M | P2-12 | M-6a | same |
| P2-14 | 6th: world Galaxy Core | Sonnet | M | P2-13 | M-6b | same |

Extra notes:
- **P2-01** also adds the audio-first presentation: prompts auto-spoken, a big replay button, picture choices, no text needed. Accept: a non-reader can finish a round (smoke bot run with all text hidden via a debug flag still succeeds by tapping pictures after listening is simulated).
- **P2-05** depends on fact fluency sets from P5-01 if already shipped: add `mfact` and `dfact` sets to the sprint.
- **P2-08 (Opus)**: a generic `hint.k='steps'` renderer plus step builders for column addition and subtraction with regrouping, multi-digit multiplication (partial products and standard), long division (divide, multiply, subtract, bring down), equivalent fractions, common denominators. A step is `{html, say}`; the hint panel reveals one step per tap. Accept: 500 random problems per algorithm produce steps whose final line equals the answer (tested); panel fits at 380 px.
- **P2-09 to P2-14**: every multi-digit skill uses the vertical layout and step hints from P2-08. Answers with more than 4 digits use `q.max`.

#### 2B Reading and Language Arts

| ID | Title | Model | Size | Deps | Curriculum section | Files |
|----|-------|-------|------|------|--------------------|-------|
| P2-15 | Letters and early phonics: world ABC Beach | Sonnet | M | P1-06 | E-PK, E-K | `32-gen-read.js`, `20-words.js` |
| P2-16 | Tracing engine and digits 0-9 | **Opus** | M | P1-02 | E-trace | new `47-trace.js`, `d-trace.js` |
| P2-17 | Tracing data: A-Z and a-z | Sonnet | M | P2-16 | E-trace | `d-trace.js` |
| P2-18 | Phonics 1st-2nd: r-controlled, diphthongs, sight words 4-5 | Sonnet | M | P1-04 | E-phon | `20-words.js`, `32-gen-read.js` |
| P2-19 | Spelling levels 1-7 | Sonnet | M | P1-04 | E-spell | new `d-spell.js` |
| P2-20 | Grammar A (levels 1-5) | Sonnet | M | P1-09 | E-gram | new `d-gram.js` |
| P2-21 | Grammar B (levels 6-9) | Sonnet | M | P2-20 | E-gram | `d-gram.js` |
| P2-22 | Vocabulary A (levels 1-5) | Sonnet | M | P1-09 | E-vocab | new `d-vocab.js` |
| P2-23 | Vocabulary B (levels 6-10) | Sonnet | M | P2-22 | E-vocab | `d-vocab.js` |
| P2-24 | Sentences: unscramble and cloze (`sent` 3-5) | Sonnet | S | P1-03 | E-sent | `32-gen-read.js` |
| P2-25 | Comprehension framework and 2nd grade passages | Sonnet | M | P1-09 | E-comp | new `d-comp.js` |
| P2-26 | 3rd grade passages | Sonnet | M | P2-25 | E-comp | `d-comp.js` |
| P2-27 | 4th grade passages | Sonnet | M | P2-25 | E-comp | `d-comp.js` |
| P2-28 | 5th grade passages | Sonnet | M | P2-25 | E-comp | `d-comp.js` |
| P2-29 | 6th grade passages | Sonnet | M | P2-25 | E-comp | `d-comp.js` |

Extra notes:
- **P2-16 (Opus)**: stroke format (ordered polylines in a 100x100 box with start dots and direction arrows), matching algorithm (finger must pass ordered waypoints within a tolerance that scales with grade; lifting between strokes allowed; scribble rejection), kind `trace`, guided mode (animated demo, then dotted guide, then no guide), digits 0-9 authored and screenshot-verified. Accept: unit tests feed ideal, noisy (8 px jitter) and wrong (reversed, scribble) synthetic paths; ideal and noisy pass, wrong fail.
- **P2-17**: author strokes for 52 letters in the manuscript style Andika shows. Accept: `tools/shots.js trace` sheet shows every glyph over the Andika letter at 30% opacity; strokes sit on the letter.
- **P2-25 to P2-29**: 10 original passages per grade, mix of fiction and nonfiction, word counts and question types exactly per CURRICULUM E-comp. No copyrighted text, no real living people, no brands. Each chunk's accept adds: bank validator passes; every answer is supported by a sentence in the passage (the author lists the supporting sentence index in the data as `ev`, test checks it exists).

#### 2C Spanish

| ID | Title | Model | Size | Deps | Curriculum section |
|----|-------|-------|------|------|--------------------|
| P2-30 | Spanish framework: unit data format, level 3 (spell), voice fallback | Sonnet | M | P1-04 | S-frame |
| P2-31 | Vocabulary units batch 1: world La Casa | Sonnet | M | P2-30 | S-units 1 |
| P2-32 | Vocabulary units batch 2: world El Tiempo | Sonnet | M | P2-30 | S-units 2 |
| P2-33 | Units batch 3: world La Ciudad | Sonnet | M | P2-30 | S-units 3 |
| P2-34 | Phrases and grammar: world Las Frases | Sonnet | M | P2-33, P1-03 | S-gram |
| P2-35 | Mini dialogues: world Los Cuentos | Sonnet | M | P2-34, P1-09 | S-story |

Files: `34-gen-es.js`, new `d-es.js`. Accept for all: every Spanish string uses correct accents and `ñ`; gender and article agree (test: each noun entry has an explicit `el`/`la`); questions work with speech off (text shown) and when no Spanish voice exists (existing `noVoice` path).

#### 2D Discover (STRETCH)

| ID | Title | Model | Size | Deps | Curriculum section |
|----|-------|-------|------|------|--------------------|
| P2-36 | Discover path shell and Science K-2 | Sonnet | M | P1-09 | section 6, Lv 1 column (science) |
| P2-37 | Science 3-6 and Geography/Civics | Sonnet | M | P2-36 | section 6, rest of the table |

Files: new `d-disc.js`, `42-paths.js`. Accept: bank validator passes; every item has a grade tag and a topic tag; no item depends on a map image.

---

### Phase 3: Brain Teasers

Full design in BRAIN_TEASERS.md. Section numbers below refer to it.

| ID | Title | Model | Size | Deps | BT section |
|----|-------|-------|------|------|-----------|
| P3-01 | Teaser hub and puzzle framework | Sonnet | M | P1-06, P4-01 | 2, 3, 9 |
| P3-02 | Dev-time solver core and sudoku banks | **Opus** | L | P0-04 | 5.1, 6 |
| P3-03 | Sudoku UI (4x4, 6x6, 9x9) | Sonnet | M | P3-01, P3-02 | 5.1 |
| P3-04 | MathDoku generator and banks | **Opus** | M | P3-02 | 5.2 |
| P3-05 | MathDoku UI | Sonnet | S | P3-03, P3-04 | 5.2 |
| P3-06 | Logic grid generator and banks | **Opus** | M | P3-02 | 5.3 |
| P3-07 | Logic grid UI | Sonnet | M | P3-01, P3-06 | 5.3 |
| P3-08 | Mazes | Sonnet | M | P3-01 | 5.4 |
| P3-09 | Patterns, matrices, odd one out | Sonnet | M | P3-01, P1-11 | 5.5 |
| P3-10 | Number puzzles: pyramids, balance, make-the-number | Sonnet | M | P3-01 | 5.6 |
| P3-11 | Tangram engine and 8 puzzles | **Opus** | L | P3-01 | 5.7 |
| P3-12 | Tangram pack (24 more) and Shape Fit | Sonnet | M | P3-11 | 5.7 |
| P3-13 | Robot Path (pre-coding) | Sonnet | M | P3-01 | 5.8 |
| P3-14 | Riddles, Memory Match, Copy Cat | Sonnet | M | P3-01 | 5.9 |
| P3-15 | Word Search and Unscramble (STRETCH) | Sonnet | M | P3-01 | 5.10 |
| P3-16 | Spatial: cube count, rotations, symmetry (STRETCH) | Sonnet | M | P3-01 | 5.11 |
| P3-17 | Puzzle of the Day and badges | Sonnet | S | 3 puzzle types shipped | 9 |

Shared accept for P3 puzzle chunks: generator property test (1,000 puzzles per band: solvable, unique where required, within size limits);
playable by touch at 600x960 and 380x780; three hint tiers work; win screen awards stars and game time through the framework; smoke bot solves one puzzle per band using the stored solution.

---

### Phase 4: Visual redesign

Spec in DESIGN_SYSTEM.md. Section numbers below refer to it.

| ID | Title | Model | Size | Deps | DS section |
|----|-------|-------|------|------|-----------|
| P4-01 | Tokens and base layer | Sonnet | M | P0-02 | 2, 3 |
| P4-02 | Icon system and first 40 icons | **Opus** | M | P4-01 | 5 |
| P4-03 | Remaining UI icons (about 60) | **Opus** | M | P4-02 | 5 |
| P4-04 | Core components | **Opus** | M | P4-02 | 4 |
| P4-05 | Pet rig and dragon (4 stages, 5 moods) | **Opus** | L | P4-01 | 6 |
| P4-06 | Dino, bird, sea pal on the rig | **Opus** | M | P4-05 | 6 |
| P4-07 | Wearables, Pet Shop and Stickers screens | **Opus** | M | P4-05 | 6.4, 9 row 7 |
| P4-08 | Home screen | **Opus** | M | P4-04 | 9 row 2 |
| P4-09 | Map and world scenes | **Opus** | M | P4-04, P1-05 | 7, 9 row 3 |
| P4-10 | Question screen, keypads, feedback | **Opus** | M | P4-04, P1-02 | 9 row 4 |
| P4-11 | Rewards: finish, chest, stars, bosses | **Opus** | M | P4-04 | 6.3, 9 row 5 |
| P4-12 | Setup, Grown-ups, Pet Care, app icon | **Opus** | M | P4-04, P4-05 | 9 rows 1, 6, 10 |
| P4-13 | Object art set A (40 pictures) | Sonnet | M | P4-02 | 6.5 |
| P4-14 | Object art set B (40 pictures) | **Opus** | M | P4-13 | 6.5 |
| P4-15 | Object art set C (40 pictures) (STRETCH) | **Opus** | M | P4-14 | 6.5 |
| P4-16 | Game Room hub and shared game chrome | **Opus** | S | P4-04 | 9 row 8 |
| P4-17 | Motion and sound polish | **Opus** | M | P4-08, P4-10, P4-11 | 8 |
| P4-18 | Graphics quality pass: no flat clip-art anywhere | **Opus** | L | P4-08, P4-10, P4-11, P4-13b | 2, 5, 6, 7 |

Model change (2026-11-11, Andy): every remaining Phase 4 graphics chunk runs on Opus, because visual judgment matters more than cost here. Content, plumbing and test chunks stay on Sonnet. P4-13 (object art set A) shipped on Sonnet and may get an Opus review pass.

**P4-18 · Graphics quality pass** · Opus · L (added 2026-11-11 at Andy's request): the original plan capped pictures at "flat two-tone, under 900 bytes, no shading" for cheap tablets. Andy never asked for that, and it made the app look dated. Cheap tablets only need: no CSS filters or backdrop blur, animate transform/opacity, modest SVG path counts. This chunk reviews every visual in the app against the new illustration standard (DESIGN_SYSTEM 6.5 as rewritten by P4-13b) and fixes what still looks flat or dated: the 40 UI icons and P4-03 icons (keep them simple but not crude), the coin and flame, world chips and map, every remaining emoji used as a picture or chrome (path tiles, Game Room, stickers, pets other than the dragon, bosses, prizes), the math visuals (23-viz.js), the Fact Sprint, streak, review, placement and report screens, and the games' own art in files 60-72 where it is cheap to improve. Accept: before/after screenshots of every screen at 600x960 and 380x780; no remaining emoji in UI chrome; the art sheet, icon sheet and viz sheet reviewed at real size; check.sh passes; size stays under the 1.2 MB warning. Out: no behaviour or content changes.


Shared accept for P4: before and after screenshots at all three sizes attached to PROGRESS.md entry by filename; no layout overflow;
contrast script passes; no new hard-coded hex colors outside the token file (grep check in `check.sh`); frame time not worse
(run `tools/perf.js` once it exists, see P6-02).
Shared out: no behaviour changes, no content changes, do not touch game internals in files 60 to 72.

Notes:
- **P4-02 (Opus)** sets the icon drawing style, the `ico(name, size)` helper, the sprite, and an icon sheet (`tools/shots.js icons`). The 40 icons are the ones on home, map and question screens (list in DS 5.3).
- **P4-05 (Opus)** builds the reusable character rig: body parts as SVG symbols, moods by swapping eyes and mouth, idle/jump/sad/cheer animations as CSS on groups, growth stages by proportions. The dragon is the reference character.
- **P4-09 (Opus)** builds the scene generator: one function draws a world backdrop from a small recipe (sky gradient, 2 to 3 hill layers, 4 to 6 props), cheap to render, distinct per world.

---

### Phase 5: Retention features

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| P5-01 | Fact Sprint: 60-second "beat your time" | Sonnet | M | P0-03 |
| P5-02 | Spaced review engine | **Opus** | M | P1-01, P1-08 |
| P5-03 | Daily Review and Tricky Mix on the new engine | Sonnet | S | P5-02 |
| P5-04 | Streak calendar | Sonnet | S | P0-03 |
| P5-05 | Activity log (time on task) | Sonnet | S | P0-03 |
| P5-06 | Grown-ups report card | Sonnet | M | P5-05, P1-08 |
| P5-07 | Backup: export, import, reset | Sonnet | S | P0-03 |
| P5-08 | Daily missions v2 | Sonnet | S | P5-04 |
| P5-09 | Game-time rules v2 | Sonnet | S | P5-01, P3-01 |
| P5-10 | Multiple child profiles (STRETCH) | **Opus** | M | P5-07 |

**P5-01 · Fact Sprint** · Sonnet · M · **DO FIFTH**
- Files: new `57-fluency.js`, `46-home.js` (home button), `58-playtime.js`.
- Scope: a home button "Fact Sprint". Child picks a set that matches progress: `add10` (sums to 10), `add20`, `sub10`, `sub20` now; `mul` and `div` sets appear once those skills exist. Two modes: "60 seconds: how many can you get?" and "20 facts: beat your time". Big keypad, auto-submit when digit count matches, no hints, wrong answer shows the fact for 1 second and re-queues it. End screen: score, personal best, a 7-day sparkline, "New record!" celebration. One sprint per set per day earns game time (1 min, +1 for a new record); extra sprints are free practice. Saves to `S.flu`.
- Accept: smoke bot plays a sprint; record logic unit-tested (first run is always a record; ties are not); works in portrait and landscape; no question repeats back to back; timer pauses if the tab is hidden.
- Out: multiplication content, leaderboard between children.

**P5-02 · Spaced review engine** · Opus · M
- Scope: Leitner boxes over missed questions. Item `{sk, lv, seed, label, box 0-4, due day, n}`; intervals 0, 1, 3, 7, 21 days; right answer on review moves up a box, wrong resets to 0; leaves the system after box 4. Cap 150 items (drop highest box first). Migration converts every existing `S.prog[sk].miss` entry (which stores full question objects) into the new form and deletes the old HTML to shrink the save. `dueItems(n, path)` API; in-round injection replaces the current "30% chance of an old miss" and the question 3 and 7 review slots. If a regenerated question's label differs from the stored label (generator changed), fall back to a fresh question of the same skill and level and keep the item.
- Accept: simulated 60-day calendar test (items reappear on the right days, cap holds, save stays under 40 KB for review data); fixtures migrate with the same number of tricky items showing on home.
- Out: UI changes beyond what is needed.

**P5-03 · Daily Review** · Sonnet · S: home card "Today's review: N due" using `dueItems`; Tricky Mix becomes this. Empty state when nothing is due. Accept: with a fixture that has 12 due items, the round asks them first.

**P5-04 · Streak calendar** · Sonnet · S: a day counts when at least one learning round is finished. Home shows a flame with the count; tapping opens a month grid with stars on active days. One "rest day" per week does not break the streak (kind to kids). Rewards at 3, 7, 14, 30 days (sticker plus coins). Accept: unit tests over date sequences including month and year change and clock set backwards (never crash, never negative).

**P5-05 · Activity log** · Sonnet · S: record seconds of active learning time per day per subject (count only time with a question on screen, cap 60 s per question), rounds, questions, first-try right. Keep 60 days. Accept: test that idle time does not count; save growth under 6 KB.

**P5-06 · Report card** · Sonnet · M: Grown-ups "Report card" screen: this week vs last week (minutes, rounds, accuracy), per subject a grade-level bar (where the child is working vs chosen grade), mastery table grouped by strand (from `S.mast` and the strand tags in CURRICULUM), "Needs practice" top 5 with example items, "Recently mastered" list, fact sprint bests, streak. Plain language, no jargon. Printable via the browser (print stylesheet). Accept: screenshots with `fresh`, `midway`, `maxed` fixtures; empty states read sensibly; nothing clipped at 600x960.

**P5-07 · Backup** · Sonnet · S: Grown-ups: "Save a backup" downloads `starschool-<name>-<date>.json`; "Restore" reads a file, validates it, shows what it contains, asks to confirm, then runs migrations. "Start over" needs typing the child's name. Accept: export then import on a fresh profile reproduces identical `S`; a damaged file is rejected with a clear message. Any button that shares or sends the backup file (share sheet, email) shows `onlineNote()` and goes through `needOnline` (CONTRIBUTING section 7, "Sharing needs a connection"); saving the file to the tablet itself works offline.

**P5-08 · Missions v2** · Sonnet · S: three daily missions drawn from a pool that fits the grade (one learning round in the weakest subject, a fact sprint, a brain teaser, clear today's review, a perfect round). Accept: missions never ask for a feature the child has not unlocked. **Built v129:** seven kinds (round in the weakest subject, a round in another subject, perfect round, Fact Sprint, Brain Teaser, today's review, Mixed Practice); "round" is always one of the three; each mission gives a sticker once, all three the old 5 stars + 5 coins + sticker bonus; PROGRESS.md P5-08.

**P5-09 · Game-time rules v2** · Sonnet · S: extend `ptCalc` to Brain Teasers (by puzzle difficulty and hints used), Daily Review and missions; show the "why you earned this" lines everywhere. Add a grown-up setting "learning minutes needed before Game Room opens each day". Accept: table-driven unit tests for `ptCalc`.

**P5-10 · Profiles (STRETCH)** · Opus · M: up to 4 children per tablet. Save becomes `starschool-v2` = index plus one key per child; voice clips in IndexedDB get a profile prefix; migration wraps the existing child as profile 1. Accept: fixtures migrate; switching profiles never mixes data (test); backup works per child. **Built v141:** the index lives in `starschool-v2-profiles` and child 1's save stays in `starschool-v2` itself (so an older cached app still opens child 1, rule 9, and no data moves); "Who is playing?" picker, hold-to-switch on Home, Children card in Grown-ups, Save all children; PROGRESS.md P5-10.

---

### Phase 6: QA, accessibility, performance, release

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| P6-01 | Accessibility pass | Sonnet | M | Phase 4 screens done |
| P6-02 | Low-end performance pass | **Opus** | M | most content shipped |
| P6-03 | Content audit: math | **Opus** | M | Phase 2A done |
| P6-04 | Content audit: ELA, Spanish, Discover | **Opus** | M | Phase 2B-2D done |
| P6-05 | Release 1.0 | Sonnet | S | all non-stretch chunks |

- **P6-01**: checklist in DESIGN_SYSTEM.md section 10: contrast script over all token pairs, every tappable at least 48x48 CSS px (automated scan in `tools/a11y.js` over each screen), visible focus ring, `aria-label` on icon-only buttons, `prefers-reduced-motion` honoured plus an in-app "Calm mode" switch, sound never the only signal, text never below 16 px on child screens, color never the only signal for right/wrong. Accept: `a11y.js` reports zero failures on 12 named screens.
- **P6-02 (Opus)**: add `tools/perf.js` (Chrome with 6x CPU throttle: cold start to interactive, map open, question render, memory after 30 rounds). Budgets: start under 2.5 s throttled, question render under 100 ms, no long task over 200 ms outside game loads, heap growth under 5 MB over 30 rounds. Find and fix the top offenders (likely: big innerHTML swaps, `filter: drop-shadow`, timers not cleared in `view()`, SVG sprite size). Accept: budgets met and recorded in PROGRESS.md.
- **P6-03, P6-04 (Opus)**: `tools/sample.js <skill>` prints 25 questions per level as text. The auditor reads samples for every level and every bank item for: wrong answers, two right answers among choices, ambiguous wording, grade mismatch, awkward speech text, cultural or safety issues. Fixes small things directly; files anything large as a new chunk. Accept: an audit table per skill in PROGRESS.md (level, sampled, issues, fixed).
- **P6-05**: version `1.0.0` shown next to the build number; README and in-app "About" (licenses: Andika OFL, any other font); fresh-install test and upgrade-from-v30 test on a real tablet using the checklist in section 7.2; tag the release.

## 7. Release and QA checklist

### 7.1 Every chunk (copy into the PROGRESS.md entry)

- [ ] Only the files named in the chunk were changed (plus tests and built output).
- [ ] `VER` bumped by one in `tools/build.py`.
- [ ] `python3 tools/build.py` ran; `index.html`, `bt/games/data.<VER>.js` (and the old ones' deletion), `sw.js`, `manifest.json` rebuilt and staged.
- [ ] `node tools/test.js` exits 0.
- [ ] `node tools/smoke.js` exits 0 with zero console errors.
- [ ] Screenshots taken at 600x960, 1024x600, 380x780 for every screen the chunk touched, and looked at.
- [ ] Loading the `midway` fixture (an old save) still shows the same stars, coins, pet and map progress.
- [ ] Built sizes printed; `index.html` under 1.5 MB, each part file under 800 KB, data file under 2 MB, loaded at start under 3.0 MB, all precached under 3.6 MB (tools/test.js budgets).
- [ ] No network requests at runtime (smoke test runs with network blocked).
- [ ] No new emoji outside the allowlist; no new hard-coded colors after P4-01.
- [ ] PROGRESS.md entry added (chunk ID, version, date, what changed, anything left over).
- [ ] One commit, message `P#-##: title (vNN)`. Pushed. GitHub Pages shows the new version number at the bottom of the home screen.

### 7.2 On a real tablet (Andy, after each wave)

- [ ] Open the installed app on wifi, close it, open again: bottom of home shows the new version.
- [ ] Turn on airplane mode, force-close, reopen: app loads and a round can be played.
- [ ] Old progress is still there.
- [ ] Voice works; if the Spanish voice is missing the app says so instead of going silent.
- [ ] Rotate the tablet during a question: nothing is cut off.
- [ ] Hill Climb still runs smoothly.

## 8. Risk register

| # | Risk | Likelihood | Impact | Mitigation | Owner chunk |
|---|------|-----------|--------|------------|-------------|
| R1 | Built file grows past what a cheap tablet parses quickly | Medium | Medium | Size budget in tests (1.5 MB hard, 1.2 MB warn); compact data formats; decision A11 done in v97 (data file budget 2 MB hard, 1 MB warn; total 3 MB hard, 2 MB warn), extended by A11b in v105 (puzzle types and games in part files, 800 KB hard, 400 KB warn each); G-04a (v142) added a second games part `games2` and raised the total to 3.3 MB hard (2,959,816 -> 3,054,321 bytes): P6-02 (v146) loads `games` and `games2` on demand (the first Game Room open, `partsThen` in 90-app.js; still precached, so offline works): the total is now split into **loaded at start** (index.html + gen + gen2 + bt + data; warn 2 MB, fail 3.0 MB; 3,079,697 -> 2,595,346 bytes) and **precached** (every file; fail 3.3 MB; 3,084,007 bytes). G-01b (v155) raised the precached limit to **3.6 MB** for the Block Builder journey (games part 296,816 -> 340,057 bytes; precached 3,286,000 -> 3,329,324), the start-up limit stays 3.0 MB. `bt` stays at start (Home reads `BT.list()`); the next lever if start grows is another LAZY part | P0-04, P6-02 |
| R2 | A release damages or wipes a child's save | Low | Very high | Versioned migrations, automatic backup key, fixture tests on every chunk, export/import | P0-03, P5-07 |
| R3 | localStorage quota or eviction | Low | High | Save stays small (target under 300 KB; review items stored as seeds); `save()` failures surfaced; backup file | P0-03, P5-02 |
| R4 | Service worker serves a stale app (this already happened with cache-first) | Medium | High | Keep network-first for navigation; always bump `VER`; the other files, `bt.<VER>.js`, `games.<VER>.js` (A11b) and `data.<VER>.js` (A11), have `VER` in their names, are in the precache list and are checked against the page's `VER` before start; version visible on home; never add another cached JS file without updating the precache list and testing an upgrade | every chunk |
| R5 | Slow or janky on low-end tablets | Medium | High | Animate only transform and opacity; no blur filters; cap particles; render one world at a time; perf script with CPU throttle (`tools/perf.js`, P6-02: start, map, question, Game Room, long tasks and memory at 6x; `tools/check.sh` fails if start is over 2.5 s) | P1-05, P6-02 |
| R6 | Speech voices missing or poor (especially es-MX, and isolated letter sounds) | High | Medium | Never require speech to answer; show text alternative; avoid tasks that need isolated phonemes (use whole words); existing recorded-voice feature can cover gaps | P2-15, P2-30 |
| R7 | Emoji show as empty boxes on old Android | High | Medium | Allowlist test; replace chrome with SVG; object art sets | P0-04, P4-13+ |
| R8 | Refactor of the round engine breaks existing play | Medium | High | Do it once, early, by Opus, with before/after screenshots and smoke bot | P1-02 |
| R9 | Wrong or ambiguous content (math answer keys, grammar, Spanish, science facts) | Medium | High | Generator fuzz tests, bank validator, evidence index for passages, two Opus audits | P6-03, P6-04 |
| R10 | Two people work at once and collide on `VER` or built files | Medium | Low | One chunk on `main` at a time; work on a branch; rebase, rebuild and bump `VER` last (CONTRIBUTING) | process |
| R11 | A session runs out of credit mid-chunk | Medium | Low | Small chunks; work on a branch; handoff note format in CONTRIBUTING | process |
| R12 | World insertion re-locks progress | Low | High | Gating by grade and sticky world completion; dedicated test | P1-05 |
| R13 | Hand-drawn SVG art looks amateur | Medium | Medium | Opus sets each style once with a sheet; Sonnet copies with screenshots; strict style rules | P4-02, P4-05 |
| R14 | Copyright in content | Low | High | Only original passages and word lists; public word lists (Dolch); traditional riddles; OFL fonts | P2-25+, P3-14 |
| R15 | Too much reading for young kids | Medium | Medium | Audio-first rule, grade config, PreK smoke test with text hidden | P1-06, P2-01 |

## 9. Save-data migration rules

1. The key is `starschool-v2` forever. Voice clips stay in IndexedDB `starschool`. Since P5-10 it holds child 1's save; children 2-4
   have their own keys next to it (`starschool-v2-p2` ...), each the same `S` with the same migrations (section 4 table, "Children").
2. `S.v` is the schema version. Missing means 2 (v30 and earlier).
3. `MIGRATIONS[n]` is a function that upgrades `S` from version `n` to `n+1`. They run in order at startup, before anything else reads `S`.
   Each one is idempotent, never throws on missing fields, and is never edited after release (fix mistakes with a new migration).
4. Before the first migration of a session runs, the raw old string is copied to `starschool-v2-bak` (one slot, overwritten each time).
5. Migrations may add fields, re-key, or compact. They may never delete stars, coins, map progress, owned items, pet, stickers, recordings or settings.
6. New fields are read with defaults (`S.x || default`), so an old save without the field still works.
7. Skill IDs, level meanings and world IDs are permanent (decisions A4, A5). To retire content, hide the stop; keep the ID.
8. Every chunk that touches saved fields adds or updates a fixture and a test in `tools/test.js`.
9. A save from a newer version opened by older code (tablet offline with an old cached app): old code must not crash. Keep changes additive.
10. Corrupt JSON: keep the bad string under `starschool-v2-corrupt`, start fresh, tell the grown-up in the App log.

## 10. Credit-budget guidance (keeping every session small)

The expensive things are: reading big files, looking at many screenshots, and long conversations. Rules:

| Do | Do not |
|----|--------|
| Read CONTRIBUTING.md, then only your chunk's block in this file and the one section of the companion doc it names. | Read all five docs end to end. |
| Use `grep -n "name" src/js/*.js \| cut -c1-200` to find things; lines in this codebase are very long. | `cat` any file in `src/js` over 20 KB, or ever open `index.html` (it contains base64 fonts). |
| Read specific line ranges (`sed -n '120,180p' file \| cut -c1-400`). | Read games files (`60-` to `72-`) unless the chunk says so. |
| Put new code in new files where the chunk says so. | Refactor or "tidy" neighbouring code. |
| Let scripts check things (`test.js`, `smoke.js`, sizes, hashes). | Check by reading generated output yourself. |
| Look at no more than 6 screenshots per session, at 600x960 unless the bug is elsewhere. | Screenshot every screen "just in case". |
| Generate big data (word lists, banks) in one write, then validate with the script. | Rewrite a data file several times. |
| Stop when the chunk's acceptance list is green. | Add extras. Write them in PROGRESS.md as ideas instead. |

Targets per session: read under about 1,500 lines of source, change the files listed, one build-test loop per meaningful change, finish in one sitting.
If the context is more than about 60% used and the chunk is not done: commit work to a branch `wip/P#-##`, add a handoff note to PROGRESS.md
(what is done, what is left, what was tried), and stop. The next session continues from the note.

Choosing the model: use the model named on the chunk. If Sonnet fails the same acceptance item twice, stop and hand that one item to Opus with the handoff note; do not keep retrying.

## 10b. Queued reviews (added 2026-11-11 at Andy's request; run after wave 11 and P4-18)

These are review chunks: they read the app, play it through the screenshot and smoke tools, and write findings. They do not change the app. Each ends with a prioritised list Andy can approve; approved items become new chunks.

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| R-01 | Teaching and engagement review of every learning section | **Opus** | L (one agent per section) | wave 11, P4-18 |
| R-02 | Game replay review: what makes children come back again and again | **Opus** | M | wave 11, P4-18 |

**R-01 · Teaching and engagement review** · Opus: one review per section, run in parallel: Math (Pre-K to 6th, every world), Reading and Language Arts, Spanish, Discover, Brain Teasers, and the practice systems (Fact Sprint, Daily Review, Mixed Practice, placement, challenge/support rounds, streaks, rewards). Each review checks the section against current evidence-based teaching practice for that age and subject (for example: concrete to pictorial to abstract and number sense in early math; systematic phonics, decodable text and fluency in reading; comprehensible input and spaced retrieval in a second language; worked examples, immediate specific feedback, desirable difficulty, interleaving and spaced practice, mastery before moving on) and against engagement practice for young children (clear goals, short sessions, autonomy and choice, visible progress, kind feedback with no shaming, audio-first for non-readers, accessibility). It plays real rounds at each grade through the tools, samples generated questions for errors, ambiguity and age-fit, and reads the curriculum spec. Output: `docs/reviews/R-01-<section>.md` with what works, what to improve (each item: problem, evidence, suggested change, effort S/M/L, impact), and a top-10 list; plus a combined summary for Andy. No app changes.

**R-02 · Game replay review** · Opus: analyses every game and game-like feature (Game Room games: 4x4 Hill Climb, Art Studio, Block Builder, colour by number, shape colouring; Balloons, Speed Race, Pet Care, Pet Shop and stickers, Fact Sprint, streaks and missions, boss fights, the game-time economy) for what makes children want to play again and again in a healthy way: short satisfying loops, mastery and visible skill growth, variety and surprise, collection and customisation, goals at several time scales, fair challenge, social-free motivation, and no manipulative patterns (no loss-aversion pressure, no endless scrolling, game time stays earned by learning). It plays each game through the tools and reads its code. Output: `docs/reviews/R-02-games.md` with, per game, what keeps children coming back, what makes them stop, and a prioritised list of improvements (problem, suggested change, effort, impact), plus game-time economy recommendations. No app changes.

## 10c. Queued games (added 2026-11-11 at Andy's request; run after wave 12)

Andy: Block Builder is "really hard to use"; add a racing game and a few more games, looking at what tops the kids' charts on the
Play Store. The games are original Star School games in those genres (no copies of a specific game's name, characters, art, levels
or look). R-02's findings on what brings children back feed into all four.

| ID | Title | Model | Size | Deps |
|----|-------|-------|------|------|
| G-01 | Block Builder usability fix | **Opus** | M | R-02 |
| G-02 | Racing game | **Opus** | L | R-02, A11b (games file) |
| G-03 | Research: genres and mechanics children play most (Play Store kids charts), pick 2-3 new games | **Opus** | S | R-02 |
| G-04 | Build the new games picked in G-03 (one chunk per game) | **Opus** | M each | G-03 |

**G-01 · Block Builder usability fix** · Opus: watch the game played with real touch at 380x780 and 1024x600, list every point where a
child gets stuck (placing, rotating, choosing blocks, the camera, undo), fix them, and add smoke steps that build something by touch.

**G-02 · Racing game** · Opus: an original racing game for the Game Room (paid with game time like the others), drawn in the app's
style, playable by touch on a cheap tablet at 60 fps or close, with simple controls for young children and depth for older ones,
optional learning tie-ins (answer to boost) only if they don't spoil the fun; new file `src/js/NN-game-race*.js` (goes to the games
file).

**G-03 · Research** · Opus: look at the current top kids' and family games charts on the Play Store (and similar lists), sum up the
genres and the mechanics that keep children playing in a healthy way, check them against R-02, and propose 2-3 games for Star School
with a one-page design each; Andy picks or the merger picks if no answer.

**G-04 · New games** · Opus: one chunk per game picked in G-03, same rules as G-02.

## 10d. Queued after the paid lesson stops (added 2026-11-18 at Andy's request)

Andy decided (2026-11-18): no AI model on the tablet. Words a child sees are written at authoring time and approved by the owner;
the tablet only picks among approved sentences with simple rules. Size budget: the owner allows up to 20 MB for the whole offline
app (code plus audio); the start-up limit stays 3 MB.

**HINT-01 · A hint for each common mistake, in every practice question** · Opus: extend the lesson misconception codes
(`BUGS`, `q.bug`, the TEACH-3 and TEACH-4 codes) to every Practice question kind. For each question the app computes what each
known mistake would answer (forgot to carry, wrote 15 in the ones place, added instead of took away, read "cap" for "cat", ...)
and, when the child's wrong answer matches one, shows that mistake's approved hint with the real numbers filled in. Hints are
drafted with tools/author.js and go live only after the owner's read-through. Accept: every Practice skill has its common
mistakes coded; simulated children show the hint fires on the matching mistake and never on a right answer or a random guess.
*Built v181 (HINT-01): 117 mistake codes over the Practice skills whose wrong answers can be worked out; the hints are drafted and wait
for the owner's read-through (docs/drafts/HINTS-READ.md, then `node tools/author.js --hints-approve`). See PROGRESS.md HINT-01.*

**PERS-01 · Problems about the child's interests** · Sonnet: a grown-up or child picks a few interests (soccer, dinosaurs,
horses, space, cooking, ...); approved word lists per interest fill approved templates in word problems and stories. No sentence
is invented on the tablet. Accept: every template and word list reviewed; kid-safe list and content rules checked by test.js.

**ASK-01 · "Ask the pet"** · Sonnet: a short menu of questions per lesson or stop ("Why do we carry?", "What is a fraction?");
each answer written ahead of time and approved; spoken by the pet in its age tone. Accept: no free text; every answer reviewed.
Later steps, only after the menu version ships (owner will look again then, 2026-11-18): (1) typed questions for grades 3-6,
matched to the approved list with simple spelling-tolerant matching, the list shown when unsure; (2) "ask out loud" for younger
kids with the on-device speech recognition "Say it!" already uses (processLocally only; never a server; tap fallback where the
tablet can't), and every approved answer recorded in the pet's voice (tools/en-audio.js --teach); (3) only if real use shows simple
matching misses too often, a bench test of a small on-device matching model: a proven sentence-matching model (e.g. the MiniLM
family) against TinyDecide (huggingface.co/TheREZOR/TinyDecide, 6.2 MB, Apache-2.0, English only, ~82% on known question types,
self-scored, published Oct 2026). Pass bar: 90%+ right when confident on 200 kid-style questions with real misspellings, under
0.5 s on the cheapest tablet, list fallback when unsure. The model only picks among approved answers; it never writes words and
never marks a child wrong.
*Built v186 (ASK-01, the menu step only): 8 questions ("What should I do next?", "How do I do <stop>?", "Why did I get that wrong?", game
time, earning it, growing, feelings, "What if it is too hard?"), each answer chosen and filled from the child's real state; an Ask button
beside the pet on Home and on the map; drafted and waiting for the owner's read-through (docs/drafts/ASK-READ.md, then
`node tools/author.js --ask-approve all --by <name>`). See PROGRESS.md ASK-01. The later steps are not started.*

## 11. Later ideas (not planned)

Nonogram puzzles, crosswords, world map graphics for geography, cursive tracing, a second language, teacher mode with several classes,
printable worksheets, recorded human phoneme audio packs.
