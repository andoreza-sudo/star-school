# Early lessons read-through: the Pre-K to 2nd grade stops that have no lesson yet

status: unreviewed (draft only: no app code, no recordings; nothing here reaches a child)
made: 2026-12-10 by Claude, from v230 (7eef6222), branch lessondraft
plan, counts and order: docs/drafts/EARLY-LESSONS-plan.md

61 lessons, in map order: Math (Tiny Town to Treasure Bay), Reading (ABC Beach to Word
Workshop), Discover (Nature Trail, Discovery Garden), then Spanish (the stops a Pre-K or
K child sees). Each is what the child hears, written the way the batch read-throughs are
(BATCH4-READ.md, BATCH5R-READ.md, BATCH5S-READ.md): the beats, the pet's reasons when it
is caught, and tonight's question for you. Above each sheet: the lesson's goal, the
control it uses, the pet's typical mistake and the fix, and the Notebook note. Below it:
example Together and Check me items with their answers (the app draws its own items from
the stop's generator; these show the kind of item and what is right).

How to read the sheets:

- Every lesson here is the little one (Pre-K to 2nd grade). Lines keep the little pet's
  rules: 12 words or fewer, 90 characters or fewer, no digit and no number word (a number
  is a {slot} the app fills from the item, so a line cannot state a wrong number).
- The app fills each {slot}: {a} and {b} two things from what the child built or sorted,
  {n} and {k} numbers, {sum} and {diff} a total and a difference, {word} the word of the
  item, {other} a second word, {letter} a letter or letter team, {ans} the pet's answer.
- The app says each question and its choices itself, after the Together and Show lines.
- "Remember" is the shared warm-up line every lesson already has ("Do you remember this?"
  or "Here is a word from before." for Spanish); it is not repeated below unless it differs.
- "My turn. Check me!" and "I think it is {ans}. Am I right?" (or "I pick {ans}. Am I
  right?") are the shared Check me lines, already recorded.
- Pre-K stops (Tiny Town, ABC Beach): the app plays Watch (Name it), Together twice and
  Your turn twice. Explore and Check me are written so a child with no grade chosen still
  gets a whole lesson, but a Pre-K child never hears them. Nothing in a Pre-K lesson needs
  reading: pictures, sounds and the pet's voice only.
- Kindergarten stops (Shape Garden, Number Meadow, Letter Meadow, Nature Trail): one Check
  me turn, no sort or order Explore (the app skips it for K, as today), and nothing to
  read: numerals, shapes and pictures only.
- Spanish is the same map for every grade, so its lines suit every age. Spanish words in
  a line are written «hola»: the app says them in the Spanish voice.
- No magic, spells or evolution; no emoji used as pictures (where today's Practice shows
  an emoji, the lesson needs a drawing first: listed in the plan).

Codes in **bold** are new misconception codes (each needs a BUGS entry: what the idea is,
and the pet's repair line, which is one more teacher recording). Every other code already
exists in the app.

---

# Math

## 1. Trace Numbers (trace1)

Tiny Town, Pre-K.

- **Goal**: write the numbers zero to nine by starting at the top and following the arrows.
- **Control**: the trace kind and its "watch me" demo (KIND.trace, TR.demo in 47-trace.js),
  used inside a lesson for the first time; Check me is a choice of two drawn numbers.
- **Pet's typical mistake**: writes a number facing the wrong way (a backwards 3 or 7).
  **Fix**: the child taps the one that faces the right way, then traces it.
- **Notebook note**: Start at the top. Follow the arrows.

```text
Idea: Start at the top. Follow the arrows.

Explore:
  - Trace it any way you like. Then try from the top.
Name it:
  - Look. I start at the dot on top.
  - I follow the arrows down.
  - Start at the top. Follow the arrows.
Together:
  - Put your finger on the start dot.
  - Trace it with me. Slow and steady.
  - Now trace it on your own.
Check me:
  - My turn. Check me!
  - I wrote {ans}. Am I right?
Show:
  - The town signs need numbers. Trace each one.
Reasons the pet gives when it is caught:
  look: Oops. My number faced the wrong way.
Tonight's question: Ask {name} to draw a number in the air, starting at the top.
```

Together items: trace 2 with the demo first (done when traced); trace 5 with arrows (done);
trace 7 with dots only (done).
Check me items: the pet's 3 faces backwards (not right: tap the 3 that faces the right
way); the pet's 6 is right (right).

## 2. Little Scientist (lsci1)

Tiny Town, Pre-K.

- **Goal**: find out by looking and trying: what is alive, what is lighter, what floats.
- **Control**: the Discover lesson shape (TEACH-5S: guess, look, explain) on the Little
  Scientist drawings (PKX pictures); choice of two pictures.
- **Pet's typical mistake**: thinks the big wood block will sink. **Fix**: the child
  watches it float and picks "float".
- **Notebook note**: We can find out by looking and trying.

```text
Idea: We can find out by looking and trying.

Explore:
  - Guess: will it sink or float? Any guess is fine.
Name it:
  - Look! The {a} floated. The {b} sank.
  - We can find out by looking and trying.
Together:
  - Which one is alive? Which one grows?
  - Think of holding them. Which one is lighter?
  - Will it sink or float? Let's watch.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The little lab needs a helper. Pick the right one.
Reasons the pet gives when it is caught:
  dBig: Oops. It is big, but light for its size. It floats.
  dMove: Oops. It moves, but it does not grow.
Tonight's question: Ask {name}: will a spoon sink or float? Try it in the sink.
```

Together items: fish or umbrella, which is alive (fish); mouse or elephant, which is
lighter (mouse); the wood block, sink or float (float).
Check me items: the pet says the wood block sinks (not right: it floats); the pet says
the pumpkin is heavier than the strawberry (right).

## 3. Hear 11 to 20 (pk_num3)

Shape Garden, Kindergarten.

- **Goal**: hear a teen number and find it: a full ten and some more ones.
- **Control**: the ten frame with a full ten and more (frame, as Count to 20, pk_count3),
  then a numeral to tap (choice).
- **Pet's typical mistake**: hears fifteen and taps 51. **Fix**: the child taps 15: the
  one (the ten) comes first.
- **Notebook note**: A teen number is ten and some more.

```text
Idea: A teen number is ten and some more.

Explore:
  - Fill the top frame. Then add some more any way you like.
Name it:
  - You made ten and {n} more.
  - That is {sum}.
  - A teen number is ten and some more.
Together:
  - Put in {sum} with me. Fill the ten first.
  - Hear the number. Find it.
  - The one comes first. It means one ten.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The garden rows need numbers. Tap the one I say.
Reasons the pet gives when it is caught:
  swap: Oops. I turned it around. The ten comes first.
  look: Oops. That one only looks the same.
Tonight's question: Ask {name}: "What number is ten and three more?"
```

Together items: make 14 in the frames (a full ten and 4); hear "seventeen", tap 17
(17, 71, 70); hear "twelve", tap 12 (21, 12, 20).
Check me items: hear "fifteen", the pet taps 51 (not right: 15); hear "eleven", the pet
taps 11 (right).

## 4. More Shapes (shape2)

Shape Garden, Kindergarten.

- **Goal**: name the oval, the hexagon and the rhombus by their sides and corners.
- **Control**: the shape sort and shape choice of Find the Shape (shape1: sort kind with
  the shape drawings, then choice).
- **Pet's typical mistake**: taps the circle when asked for the oval. **Fix**: the child
  taps the oval: it is round but long.
- **Notebook note**: Count the sides and corners to name a shape.

```text
Idea: Count the sides and corners to name a shape.

Explore:
  - Sort the shapes any way you like.
Name it:
  - This is a {a}. Count its sides with me.
  - An oval has no corners at all.
  - Count the sides and corners to name a shape.
Together:
  - Find the hexagon. Count its sides.
  - Find the oval. It is round and long.
  - Find the rhombus. It looks like a square leaning over.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden beds have shapes. Tap the one I say.
Reasons the pet gives when it is caught:
  look: Oops. It looked close. Count the sides and corners.
Tonight's question: Ask {name} to find an oval at home, like an egg or a plate.
```

Together items: tap the hexagon (circle, square, hexagon: hexagon); tap the oval (circle,
oval, rectangle: oval); tap the rhombus (square, rhombus, triangle: rhombus).
Check me items: "Tap the oval": the pet taps the circle (not right: the oval); "Tap the
hexagon": the pet taps the hexagon (right).

## 5. Harder Patterns (pat2)

Shape Garden, Kindergarten.

- **Goal**: find the part that repeats (red red blue, green blue blue, red yellow blue) and
  say what comes next.
- **Control**: the pattern shape of What Comes Next (pat1: choice of the next shape); K has
  no sort Explore, so it opens on Name it.
- **Pet's typical mistake**: treats red red blue like red blue red blue and says red after
  "red red". **Fix**: the child says the whole part (red red blue) and taps blue.
- **Notebook note**: Find the part that repeats. Then keep it going.

```text
Idea: Find the part that repeats. Then keep it going.

Explore:
  - Make your own pattern with the shapes.
Name it:
  - Say it with me: {a}, {b}, {b}.
  - That part repeats again and again.
  - Find the part that repeats. Then keep it going.
Together:
  - Say the pattern out loud with me.
  - Find the part that repeats. Say it.
  - What comes next? Say the whole part first.
Check me:
  - My turn. Check me!
  - Next comes the {ans}!
Show:
  - The garden path needs stones in a pattern. What comes next?
Reasons the pet gives when it is caught:
  unit: Oops. I only looked at the last one. Say the whole part.
  rep: Oops. I said the last one again. What comes next?
Tonight's question: Ask {name} to make a pattern with spoons and forks: spoon, fork, fork.
```

New code **unit**: thinks every pattern goes one, other, one, other; does not find the
part that repeats (red red blue). Repair line: "Find the part that repeats. Say it all."

Together items: green blue blue green blue blue, next (green); red red blue red red blue
red, next (red); yellow green blue yellow green, next (blue).
Check me items: red red blue red red, the pet says red (not right: blue); green blue blue
green, the pet says blue (right).

## 6. Solid Shapes (shape3)

Shape Garden, Kindergarten.

- **Goal**: name the sphere, cube, cone and cylinder and match them to things (a ball, a
  box, an ice cream cone, a can).
- **Control**: sort kind (flat shapes and solid shapes) and choice, on the solid drawings
  Practice already has.
- **Pet's typical mistake**: calls a ball a circle. **Fix**: the child taps the sphere: a
  circle is flat, a ball you can hold.
- **Notebook note**: Solid shapes are not flat. We can hold them.

```text
Idea: Solid shapes are not flat. We can hold them.

Explore:
  - Sort these: flat shapes and solid shapes.
Name it:
  - A ball is a sphere. It rolls all around.
  - A can is a cylinder. It has flat ends.
  - Solid shapes are not flat. We can hold them.
Together:
  - Find the one shaped like a ball.
  - Find the cube. Every side is a square.
  - Which one can roll and also stack?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden shed has boxes and balls. Find each shape.
Reasons the pet gives when it is caught:
  flat: Oops. A circle is flat. A ball is a sphere.
Tonight's question: Ask {name} to find something shaped like a can in the kitchen.
```

New code **flat**: names the flat shape for a solid (a ball as a circle, a box as a
square). Repair line: "Is it flat, or can you hold it?"

Together items: shaped like a ball (sphere, cone, cylinder: sphere); tap the cube (sphere,
cube, cone: cube); rolls and stacks (sphere, cylinder, cube: cylinder).
Check me items: "Tap the sphere" (circle, sphere, cube): the pet taps the flat circle (not
right: the sphere); "Shaped like an ice cream cone": the pet taps the cone (right).

## 7. Sort by Kind (sort3)

Shape Garden, Kindergarten.

- **Goal**: sort things by what they are (food, animals, clothes, things that go), not by
  their color.
- **Control**: sort kind with two picture bins, and the "which one does not belong" choice.
- **Pet's typical mistake**: puts the red apple with the red bus. **Fix**: the child moves
  the apple to the food.
- **Notebook note**: Things that are the same kind go together.

```text
Idea: Things that are the same kind go together.

Explore:
  - Sort the pictures any way you like.
Name it:
  - These are all food. We can eat them.
  - These are all animals. They are alive.
  - Things that are the same kind go together.
Together:
  - Put the food in one box and the animals in the other.
  - Ask what it is, not what color it is.
  - Which one does not belong? Why not?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden shop needs its shelves sorted. Help me.
Reasons the pet gives when it is caught:
  sortLook: Oops. I went by the color. What is it?
Tonight's question: Ask {name} to sort the laundry: socks in one pile, shirts in another.
```

New code **sortLook**: sorts by color or size instead of by what the thing is. Repair
line: "Ask what it is, not what color it is." (the same sentence as Together's second line:
one recording).

Together items: banana, grapes, hen, pig (food: banana, grapes; animals: hen, pig); coat,
socks, bike, boat (clothes: coat, socks; things that go: bike, boat); shirt, hat, socks,
bike, which does not belong (bike).
Check me items: the pet puts the red apple with the red bus (not right: the apple is food);
the pet puts the dog with the hen (right).

## 8. Where Is It (pos1)

Shape Garden, Kindergarten.

- **Goal**: above, below, beside, in front of, behind, between.
- **Control**: the tap kind on a picture scene, as Practice; Explore lets the child tap any
  animal and the pet says where it is.
- **Pet's typical mistake**: taps the animal above the car when asked for below. **Fix**:
  the child taps the one under the car.
- **Notebook note**: Place words tell where something is.

```text
Idea: Place words tell where something is.

Explore:
  - Tap any animal. I will tell you where it is.
Name it:
  - The {a} is above. The {b} is below.
  - Place words tell where something is.
Together:
  - Tap the one below the car.
  - Tap the one behind the tree.
  - Tap the one between the frog and the pig.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden animals are hiding. Find each one I say.
Reasons the pet gives when it is caught:
  posFlip: Oops. I mixed up the place words.
Tonight's question: Ask {name} to put a toy above, below and beside a chair.
```

New code **posFlip**: picks the opposite place (above for below, in front for behind).
Repair line: "Below is under. Above is over the top."

Together items: below the car, cat on top and bug under (bug); behind the tree, duck behind
and hen in front (duck); between the frog and the pig (dog).
Check me items: "behind the car": the pet taps the cat in front (not right: the bug behind);
"below the car": the pet taps the bug (right).

## 9. Measure (meas1)

Shape Garden, Kindergarten.

- **Goal**: compare heights: taller, shorter, tallest; line up the bottoms first.
- **Control**: cube towers on the graph model's steppers (52n-bench3b.js), drawn as towers
  with no numbers (a new drawing mode of an existing control), and the tap kind.
- **Pet's typical mistake**: picks a short tower that stands on a box as the tallest.
  **Fix**: the child lines up the bottoms and taps the really tall one.
- **Notebook note**: Line up the bottoms. Then look at the tops.

```text
Idea: Line up the bottoms. Then look at the tops.

Explore:
  - Build any towers you like with the cubes.
Name it:
  - This tower is taller.
  - This one is shorter.
  - Line up the bottoms. Then look at the tops.
Together:
  - Tap the taller tower.
  - Tap the shortest tower.
  - Make this tower taller than mine.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden needs a tall fence post. Find the tallest.
Reasons the pet gives when it is caught:
  size: Oops. I picked the small one. Look how tall each one is.
  base: Oops. That one stood on a box. Line up the bottoms.
Tonight's question: Ask {name}: who is taller, you or the table? Stand side by side.
```

New code **base**: compares the tops when the bottoms are not lined up. Repair line: "Line
up the bottoms first."

Together items: towers of 2 and 3, the taller (3); towers of 4, 2 and 5, the shortest (2);
make a tower taller than the pet's 3 (any tower of 4 or more).
Check me items: "the shorter tower" of 3 and 1: the pet taps 3 (not right: 1); "the
tallest", where a tower of 2 stands on a box beside a tower of 4: the pet taps the 2 (not
right: the 4).

## 10. Count by 1s & 10s (cnt1)

Number Meadow, Kindergarten.

- **Goal**: count by ones and by tens to 100, and cross each ten (29, 30).
- **Control**: the number line with a pin (line kind, as Count On & Back, cnt4) and
  base-ten rods (b10).
- **Pet's typical mistake**: counts 27, 28, 29, 20. **Fix**: the child puts the pin on 30:
  at the end of a ten, a new ten starts.
- **Notebook note**: At the end of a ten, a new ten starts.

```text
Idea: At the end of a ten, a new ten starts.

Explore:
  - Put out rods any way you like. Count them by tens.
Name it:
  - You made {n} tens.
  - Count the rods by tens with me.
  - At the end of a ten, a new ten starts.
Together:
  - Count by tens. Put the pin on the next one.
  - Count by ones. Which number is missing?
  - Listen for the end of the ten. What comes next?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The meadow fence has numbered posts. Fill in the missing ones.
Reasons the pet gives when it is caught:
  decade: Oops. At the end of a ten, the next ten starts.
  off1: Oops. I skipped one. Count each one once.
Tonight's question: Ask {name} to count by tens on their fingers, all the way to 100.
```

New code **decade**: after a number that ends in nine, goes back to the same ten (29, then
20). Repair line: "At the end of a ten, a new ten starts." (the idea: one recording).

Together items: 10, 20, 30, 40, next (50); 24, ?, 26, 27, 28 on the line (25); 37, 38, 39,
next (40).
Check me items: 27, 28, 29, next: the pet says 20 (not right: 30); 50, ?, 70: the pet puts
the pin on 60 (right).

## 11. Story Problems (story1)

Number Meadow, Kindergarten.

- **Goal**: act out a story with counters to find how many now (join and take away, to 10).
- **Control**: the double ten frame with two colors (frame2) for joining, the ten frame for
  taking away (as Adding to 10 and Take Away, add1 and sub1). The app tells the story.
- **Pet's typical mistake**: adds when some were given away. **Fix**: the child shows the
  ones that went away and counts what is left.
- **Notebook note**: Act out the story. Then count.

```text
Idea: Act out the story. Then count.

Explore:
  - Hear the story. Show it with counters any way.
Name it:
  - First there were {a}. Then {b} more came.
  - Count them all. That is {sum}.
  - Act out the story. Then count.
Together:
  - Show the first part. Then show what happened.
  - Did more come, or did some go away?
  - Count what is there now.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The meadow friends have a story. How many now?
Reasons the pet gives when it is caught:
  op: Oops. Some went away. I added instead.
  given: Oops. I said a number from the story.
Tonight's question: Ask {name} to tell a story with four grapes, then eat one. How many now?
```

Together items: Ava has 2 crayons; Ben gives her 5 more (7); Ben had 6 balls and gave 5 to
Ava (1); Ava has 8 cookies and gets 1 more (9).
Check me items: Ava had 10 pencils and gave 1 to Ben: the pet says 11 (not right: 9); 5
pencils and 2 more: the pet says 7 (right).

## 12. Story Problems 2 (story2)

Candy Canyon, 1st grade.

- **Goal**: stories to 20, with "how many more" (compare) and "some more came; now there
  are" (a missing part).
- **Control**: the double ten frame (frame2) as two rows to match up (as More, Fewer, Same,
  pk_more2) and to count on (as Missing to 18, miss2).
- **Pet's typical mistake**: adds the two numbers when the story asks how many more.
  **Fix**: the child matches the rows and counts the extras.
- **Notebook note**: Match them up. The extra ones are how many more.

```text
Idea: Match them up. The extra ones are how many more.

Explore:
  - Make a row on top and a row below, any way.
Name it:
  - Match each one on top with one below.
  - These {diff} have no partner.
  - Match them up. The extra ones are how many more.
Together:
  - Make the first row. Then make the second row.
  - Match them up. Count the extras.
  - Some more came. Count on to the new total.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The candy shop has a story. Help me solve it.
Reasons the pet gives when it is caught:
  op: Oops. I added them. How many more means compare.
  given: Oops. That number was already in the story.
Tonight's question: Ask {name}: "You have 7 crackers and I have 4. Who has more? How many more?"
```

Together items: Sam has 11 toy cars and Ava has 3; how many more does Sam have (8); Sam has
9 apples, gets some more, now has 16; how many did he get (7); 6 cars, 3 fell off (3).
Check me items: Sam 11, Ava 3, how many more: the pet says 14 (not right: 8); 9 ducks and 9
more: the pet says 18 (right).

## 13. Story Problems 3 (story3)

Ocean Reef, 1st grade.

- **Goal**: stories where the start is missing ("Ava had some. She got 5 more. Now she has
  14."), and compare stories.
- **Control**: the double ten frame (frame2) with the whole shown and one part to find, as
  Missing to 18 (miss2): put in the part you know, count on to the whole.
- **Pet's typical mistake**: adds the two numbers it hears (5 + 14). **Fix**: the child
  puts in the 5, counts on to 14 and finds 9.
- **Notebook note**: Find the part we know. Count on to the whole.

```text
Idea: Find the part we know. Count on to the whole.

Explore:
  - Make the whole with counters any way you like.
Name it:
  - The whole is {sum}.
  - We know one part is {b}.
  - Find the part we know. Count on to the whole.
Together:
  - Put in the part we know.
  - Count on until you reach the whole.
  - How many did you add? That was the start.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The reef divers have a story. What was there at the start?
Reasons the pet gives when it is caught:
  op: Oops. I added. The whole was already there.
  given: Oops. I said the whole. We want the start.
Tonight's question: Ask {name}: "I had some cars. I got 2 more. Now I have 5. How many did I have?"
```

Together items: Ava had some pencils, Zoe gave her 5, now 14 (9); Ava has 9 ducks, Zoe has
4, how many more (5); 9 ducks in the yard and 8 by the door (17).
Check me items: some pencils, 5 more, now 14: the pet says 19 (not right: 9); 10 cars, gave
7 away: the pet says 3 (right).

## 14. Measure with Cubes (meas2)

Clock Tower, 1st grade.

- **Goal**: measure a length with cubes: start at the end, no gaps, stop at the other end.
- **Control**: **new control "cube row"**: a row of cubes laid beside a drawn object, a
  stepper adds or takes away one cube, the row starts at the object's end (it can be built
  on the graph model's stepper and cube drawing, laid flat).
- **Pet's typical mistake**: counts a cube that sticks out past the end. **Fix**: the child
  takes that cube away and counts again.
- **Notebook note**: Start at the end. No gaps. Count the cubes.

```text
Idea: Start at the end. No gaps. Count the cubes.

Explore:
  - Put cubes beside the pencil. As many as you like.
Name it:
  - The pencil is {n} cubes long.
  - The cubes start right at its end.
  - Start at the end. No gaps. Count the cubes.
Together:
  - Add cubes until you reach the end.
  - Count the cubes with me.
  - Stop at the end. Did one stick out?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The clock tower needs a rope this long. Measure it.
Reasons the pet gives when it is caught:
  off1: Oops. One cube went past the end.
Tonight's question: Ask {name} to measure a spoon with paper clips.
```

Together items: a pencil 8 cubes long (8); a paper strip 4 cubes long (4); a strip 11
cubes long (11).
Check me items: a strip 9 cubes long with one cube past its end: the pet says 10 (not
right: 9); a strip 6 long: the pet says 6 (right).

## 15. Picture Graphs (data1)

Clock Tower, 1st grade.

- **Goal**: read a picture graph: the most, the fewest, how many more, how many in all.
- **Control**: the graph model (bar graph with a stepper a row, 52n-bench3b.js) in a
  picture-graph drawing (pictures in rows, each picture one vote; a new drawing mode of an
  existing control).
- **Pet's typical mistake**: picks the shortest row when asked for the most. **Fix**: the
  child taps the longest row.
- **Notebook note**: Each picture is one vote. Count each row.

```text
Idea: Each picture is one vote. Count each row.

Explore:
  - Make a graph. Add pictures to each row.
Name it:
  - The {a} row has the most.
  - The {b} row has the fewest.
  - Each picture is one vote. Count each row.
Together:
  - Which has the most? Look for the longest row.
  - How many more chose {a} than {b}?
  - How many chose {a} or {b} in all?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The clock tower kids took a vote. Read their graph.
Reasons the pet gives when it is caught:
  fewer: Oops. I picked the shortest row. Most is the longest.
  op: Oops. I added. How many more means compare.
Tonight's question: Ask {name} to make a tally of everyone's favorite fruit at home.
```

Together items: tag 7, swings 3, slides 8, the most (slides); tag 5, swings 1, how many
more chose tag (4); plums 7, apples 3, plums or apples in all (10).
Check me items: pink 8, red 2, blue 5, the most: the pet picks red (not right: pink); cats
3, dogs 2, in all: the pet says 5 (right).

## 16. Sides & Corners (shape4)

Clock Tower, 1st grade.

- **Goal**: count the sides and the corners of a shape; a flat shape has as many corners as
  sides.
- **Control**: **new control "tap the sides"**: a drawn shape whose sides (or corners) the
  child taps one at a time; each lights up and the pet counts it aloud; a lit one cannot be
  counted again.
- **Pet's typical mistake**: counts one side twice. **Fix**: the child taps each side once
  and says the right number.
- **Notebook note**: Touch each side once. Sides and corners match.

```text
Idea: Touch each side once. Sides and corners match.

Explore:
  - Tap the sides of the shape. Count as you go.
Name it:
  - This shape has {n} sides.
  - It has {n} corners too.
  - Touch each side once. Sides and corners match.
Together:
  - Tap each side once. How many sides?
  - Now tap each corner. How many corners?
  - Look at the sides and corners. Which shape is it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The clock tower has windows of many shapes. Count their sides.
Reasons the pet gives when it is caught:
  off1: Oops. I counted one side twice. Touch each one once.
Tonight's question: Ask {name}: how many corners does a book have?
```

Together items: the sides of a hexagon (6); the corners of a trapezoid (4); a shape with 3
sides and 3 corners, which is it (triangle).
Check me items: the corners of a hexagon: the pet says 7 (not right: 6); the sides of a
square: the pet says 4 (right).

## 17. Equal Parts (frac1)

Clock Tower, 1st grade.

- **Goal**: equal parts are the same size; halves are 2 equal parts and fourths are 4.
- **Control**: the cut model (whole bars cut into equal parts, 52n-bench3b.js), the
  fraction bar to shade (parts) and the "which one shows halves" choice of Practice.
- **Pet's typical mistake**: says a circle cut into a big part and a small part shows
  halves. **Fix**: the child picks "no": halves must be the same size.
- **Notebook note**: Equal parts are the same size.

```text
Idea: Equal parts are the same size.

Explore:
  - Cut the bar into parts any way you like.
Name it:
  - You cut it into {n} parts.
  - Are they all the same size?
  - Equal parts are the same size.
Together:
  - Cut it into halves. Both parts the same size.
  - Is this one cut into equal parts?
  - Shade one of the {n} equal parts.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The clock tower cooks share a pie. Find the fair cut.
Reasons the pet gives when it is caught:
  uneq: Oops. One part was bigger. Halves must match.
Tonight's question: Ask {name} to cut a sandwich into fair halves.
```

New code **uneq**: calls parts halves or fourths when they are not the same size. Repair
line: "Equal parts are the same size." (the idea: one recording).

Together items: cut the bar into halves (2 equal parts); a rectangle cut into 4 parts that
do not match, equal parts? (no); shade one fourth of a bar of 4 (1 part shaded).
Check me items: a circle cut into a big and a small part, halves? the pet says yes (not
right: no); which shows fourths (2 equal, 4 equal): the pet picks the 4 equal (right).

## 18. Skip Count Big (cnt3)

Space Station, 2nd grade.

- **Goal**: count by ones, fives and tens from any number and past 100.
- **Control**: the number line with a pin (line kind), each hop drawn.
- **Pet's typical mistake**: counts by ones in a count by fives (55, 60, 65, 66).
  **Fix**: the child checks the jump and puts the pin on 70.
- **Notebook note**: Skip counting adds the same jump each time.

```text
Idea: Skip counting adds the same jump each time.

Explore:
  - Put the pin on any number. Then hop by tens.
Name it:
  - You hopped by {k}s.
  - Each hop is the same size.
  - Skip counting adds the same jump each time.
Together:
  - Count by {k}s. Where does the next hop land?
  - Count by ones past a hundred. What comes next?
  - Start at {a}. Count by tens.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The space station counts supply boxes. Fill in the gaps.
Reasons the pet gives when it is caught:
  skip: Oops. I used the wrong jump. Check the jump each time.
  decade: Oops. At the end of a ten, the next ten starts.
Tonight's question: Ask {name} to count by fives, starting at 35.
```

Together items: 80, 85, ?, 95 (90); 113, 114, 115, 116, next (117); 5, 15, 25, next (35).
Check me items: 55, 60, 65, next: the pet says 66 (not right: 70); 104, ?, 106: the pet
says 105 (right).

## 19. Even or Odd (eo1)

Space Station, 2nd grade.

- **Goal**: a number to 20 is even when it makes pairs with none left over, odd when one
  is left.
- **Control**: the ten frames (frame, frame2) read as pairs: each column of the frame is a
  pair.
- **Pet's typical mistake**: calls a number even when one counter has no partner.
  **Fix**: the child finds the counter with no partner and says odd.
- **Notebook note**: Make pairs. Even has none left over. Odd has one.

```text
Idea: Make pairs. Even has none left over. Odd has one.

Explore:
  - Put in counters any way you like. Then look for pairs.
Name it:
  - You made {n}.
  - Look for a counter with no partner.
  - Make pairs. Even has none left over. Odd has one.
Together:
  - Put in {n}. Fill each column as a pair.
  - Is one left over? Even or odd?
  - Pair them up. Then say even or odd.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The space crew walks in pairs. Even or odd?
Reasons the pet gives when it is caught:
  eoMix: Oops. One had no partner. That makes it odd.
Tonight's question: Ask {name} to pair up the socks. Is one left over?
```

New code **eoMix**: calls a number with one left over even, or the other way. Repair line:
"One left over means odd."

Together items: 3 (odd); 14 (even); 15 (odd).
Check me items: 9, the pet says even (not right: odd); 12, the pet says even (right).

## 20. Even/Odd to 99 (eo2)

Space Station, 2nd grade.

- **Goal**: tell even or odd to 99 by the ones digit: the tens always make pairs.
- **Control**: base-ten blocks (b10) and the even and odd sort (sort kind, as Practice).
- **Pet's typical mistake**: says 47 is even because 4 is even. **Fix**: the child looks at
  the 7 and sorts it into odd.
- **Notebook note**: Look at the ones. Tens always make pairs.

```text
Idea: Look at the ones. Tens always make pairs.

Explore:
  - Make any number with rods and cubes.
Name it:
  - You made {n}.
  - Each rod is ten. Ten makes pairs with none left.
  - Look at the ones. Tens always make pairs.
Together:
  - Look at the ones digit. Is it even?
  - Sort the numbers: even or odd.
  - Cover the tens. Say the ones. Even or odd?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The space crew has number badges. Sort them: even or odd.
Reasons the pet gives when it is caught:
  eoOnes: Oops. I looked at the tens. Look at the ones.
Tonight's question: Ask {name}: is our house number even or odd?
```

New code **eoOnes**: decides even or odd by the tens digit, not the ones. Repair line:
"Look at the ones. Tens always make pairs." (the idea: one recording).

Together items: 62 (even); 41 (odd); sort 40, 45, 48, 67, 75 (even: 40, 48; odd: 45, 67,
75).
Check me items: 47, the pet says even (not right: odd); 64, the pet says even (right).

## 21. Rulers (meas3)

Treasure Bay, 2nd grade.

- **Goal**: measure with a ruler in inches and centimeters, also when the thing does not
  start at zero.
- **Control**: the number line with a pin (line kind) drawn as a ruler with a strip lying on
  it; the pin marks where the strip ends (a new drawing mode of an existing control).
- **Pet's typical mistake**: a pencil lies from 2 to 11 and the pet says 11. **Fix**: the
  child counts the spaces from 2 and says 9.
- **Notebook note**: Start at zero. Count the spaces, not the lines.

```text
Idea: Start at zero. Count the spaces, not the lines.

Explore:
  - Lay the strip on the ruler. Put the pin at its end.
Name it:
  - The strip starts at zero.
  - It ends at {n}. It is {n} long.
  - Start at zero. Count the spaces, not the lines.
Together:
  - Where does the strip end? Put the pin there.
  - This one starts at {a}. Count the spaces.
  - How long is it? Say the units too.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The bay boat needs a rope. Measure it with the ruler.
Reasons the pet gives when it is caught:
  rEnd: Oops. It did not start at zero. I read the end.
  ticks: Oops. I counted lines. Count the spaces.
Tonight's question: Ask {name} to measure a fork with a ruler. Where does it start?
```

Together items: a strip from 0 to 12 cm (12 centimeters); a pencil from 2 to 11 inches (9
inches); a strip from 0 to 4 cm (4 centimeters).
Check me items: a pencil from 2 to 11 inches: the pet says 11 (not right: 9); a strip from
0 to 10 cm: the pet says 10 (right).

## 22. Bar Graphs (data2)

Treasure Bay, 2nd grade.

- **Goal**: read a bar graph whose scale counts by 2: the most, the least, how many more.
- **Control**: the graph model (bar graph with steppers and a fixed scale, 52n-bench3b.js),
  as Scaled Graphs (data3) at a smaller scale.
- **Pet's typical mistake**: counts the squares, not the numbers (a bar at 8 read as 4).
  **Fix**: the child reads across from the top of the bar to 8.
- **Notebook note**: Look across from the top of the bar to the number.

```text
Idea: Look across from the top of the bar to the number.

Explore:
  - Build any bars you like. Watch the numbers grow.
Name it:
  - This bar reaches {n}.
  - The {a} bar is the tallest.
  - Look across from the top of the bar to the number.
Together:
  - Which has the most? Find the tallest bar.
  - Read across. How many chose {a}?
  - How many more chose {a} than {b}?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The bay kids voted for pets. Read their bar graph.
Reasons the pet gives when it is caught:
  scale: Oops. I counted squares. Each line counts by more than one.
  op: Oops. I added. How many more means compare.
Tonight's question: Ask {name} to find a bar graph in a book or a newspaper.
```

Together items: cats 7, birds 3, fish 1, dogs 2, the most (cats); grapes 0, pears 8, plums
3, apples 7, the least (grapes); pink 5, blue 2, how many more chose pink (3).
Check me items: how many chose pears (8): the pet says 4 (not right: 8); the least of
plums 6, pears 9, apples 5, grapes 4: the pet says grapes (right).

## 23. Skip Counting More (cnt5)

Treasure Bay, 2nd grade.

- **Goal**: skip count by 3s, 4s and 100s from any number.
- **Control**: equal groups (groups, 52f-bench.js) and the number line with hops (line
  kind).
- **Pet's typical mistake**: uses the wrong jump (15, 18, 21, 23). **Fix**: the child finds
  the jump from the first two numbers and says 24.
- **Notebook note**: Find the jump. Add it again and again.

```text
Idea: Find the jump. Add it again and again.

Explore:
  - Make equal groups any way you like. Count them.
Name it:
  - Each group has {k}.
  - Count by {k}s to find how many.
  - Find the jump. Add it again and again.
Together:
  - What is the jump? Look at the first numbers.
  - Count by {k}s. What comes next?
  - Count by hundreds. Only the hundreds change.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The bay chests hold equal piles of shells. Skip count them.
Reasons the pet gives when it is caught:
  skip: Oops. I used the wrong jump. Check each jump.
Tonight's question: Ask {name} to count by threes while you clap.
```

Together items: 15, 18, 21, ?, 27 (24); 24, 28, ?, 36 (32); 500, 600, 700, 800, next (900).
Check me items: 87, 90, ?, 96: the pet says 92 (not right: 93); 80, ?, 88: the pet says 84
(right).

## 24. Two-Step Stories (story4)

Treasure Bay, 2nd grade.

- **Goal**: solve a story with two steps: do the first step, then use its answer.
- **Control**: the bar model with an extra box for a second step (tape, 52n-bench3b.js), as
  Story Problems 5 (story5) uses it.
- **Pet's typical mistake**: stops after the first step (Mia has 53, so "53 together").
  **Fix**: the child adds Ava's 30 for 83.
- **Notebook note**: Some stories have more than one step. Do them in order.

```text
Idea: Some stories have more than one step. Do them in order.

Explore:
  - Build a bar for the story any way you like.
Name it:
  - First we found {a}.
  - Then we used it to find {sum}.
  - Some stories have more than one step. Do them in order.
Together:
  - What happens first? Do that step.
  - Now use that answer for the next step.
  - Read the question again. Did we answer it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The bay sailors count their shells. Solve each story.
Reasons the pet gives when it is caught:
  oneStep: Oops. I stopped after one step. There is one more.
Tonight's question: Ask {name}: "I have 10 grapes. I eat 3, then get 5 more. How many now?"
```

Together items: Ava has 30 balls; Mia has 23 more than Ava; how many together (83); Leo
has 29 ducks, gets 26 more, gives away 38 (17); Ava has 40, Sam has 19 fewer, together
(61).
Check me items: Ava 30, Mia 23 more, together: the pet says 53 (not right: 83); Sam had 43,
found 17, lost 15: the pet says 45 (right).

## 25. Growing Patterns (pat3)

Treasure Bay, 2nd grade.

- **Goal**: find the jump in a number pattern that grows or shrinks, and keep it going.
- **Control**: the number line with hops (line kind).
- **Pet's typical mistake**: in 37, 28, 19, 10 it goes back up. **Fix**: the child sees the
  numbers going down and says 1.
- **Notebook note**: Find the jump between numbers. Keep it the same.

```text
Idea: Find the jump between numbers. Keep it the same.

Explore:
  - Hop along the line. Make every hop the same.
Name it:
  - Each hop was {k}.
  - The numbers change by {k} each time.
  - Find the jump between numbers. Keep it the same.
Together:
  - How far is each jump?
  - Is it going up or going down?
  - Make the next jump. Where do you land?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The lighthouse steps follow a pattern. What comes next?
Reasons the pet gives when it is caught:
  skip: Oops. I used the wrong jump. Check the jump.
  back: Oops. The numbers were going down. I went up.
Tonight's question: Ask {name}: "2, 4, 6, 8. What comes next? How do you know?"
```

Together items: 45, 50, 55, 60, next (65); 50, 45, 40, 35, next (30); 11, 17, 23, 29, next
(35).
Check me items: 37, 28, 19, 10, next: the pet says 19 (not right: 1); 46, 52, 58, 64,
next: the pet says 70 (right).

---

# Reading

## 26. Trace Big Letters (trace2)

ABC Beach, Pre-K.

- **Goal**: write the big letters by starting at the top and following the arrows.
- **Control**: the trace kind and its "watch me" demo inside a lesson (as Trace Numbers,
  trace1); Check me is a choice of two drawn letters.
- **Pet's typical mistake**: writes a letter facing the wrong way (a backwards J or S).
  **Fix**: the child taps the one that faces the right way.
- **Notebook note**: Start at the top. Follow the arrows. (shared with trace1)

```text
Idea: Start at the top. Follow the arrows.

Explore:
  - Trace the letter any way you like. Then try from the top.
Name it:
  - Look. I start at the dot on top.
  - Big letters stand tall.
  - Start at the top. Follow the arrows.
Together:
  - Put your finger on the start dot.
  - Trace it with me. Slow and steady.
  - Now trace it on your own.
Check me:
  - My turn. Check me!
  - I wrote {ans}. Am I right?
Show:
  - The beach signs need letters. Trace each one.
Reasons the pet gives when it is caught:
  look: Oops. My letter faced the wrong way.
Tonight's question: Ask {name} to write the first letter of their name in sand or on paper.
```

Together items: trace M with the demo (done); trace P with arrows (done); trace O with dots
only (done).
Check me items: the pet's S faces backwards (not right); the pet's B is right (right).

## 27. Trace Little Letters (trace3)

ABC Beach, Pre-K.

- **Goal**: write the little letters, top first; some have a tail that hangs down.
- **Control**: as trace2.
- **Pet's typical mistake**: writes b for d. **Fix**: the child taps the d that faces the
  right way.
- **Notebook note**: Start at the top. Follow the arrows. (shared)

```text
Idea: Start at the top. Follow the arrows.

Explore:
  - Trace the letter any way you like. Then try from the top.
Name it:
  - Look. I start at the dot on top.
  - Some little letters have a tail that hangs down.
  - Start at the top. Follow the arrows.
Together:
  - Put your finger on the start dot.
  - Trace it with me. Slow and steady.
  - Now trace it on your own.
Check me:
  - My turn. Check me!
  - I wrote {ans}. Am I right?
Show:
  - The beach buckets need name tags. Trace the letters.
Reasons the pet gives when it is caught:
  look: Oops. My letter faced the wrong way.
Tonight's question: Ask {name} to find a little g or y with a tail in a book.
```

Together items: trace a (done); trace g (done); trace d with dots only (done).
Check me items: the pet's d is a b (not right: d); the pet's m is right (right).

## 28. Feelings (feel1)

ABC Beach, Pre-K.

- **Goal**: notice how a friend feels and pick a kind thing to do (help, share, say sorry).
- **Control**: the choice of two drawn scenes (the Feelings pictures of Practice).
- **Pet's typical mistake** (heard only by a child with no grade chosen): takes the kite
  without asking. **Fix**: the child picks asking for a turn.
- **Notebook note**: When a friend feels sad, we can help.

```text
Idea: When a friend feels sad, we can help.

Explore:
  - Look at the faces. Tap any one.
Name it:
  - Look at the face. How does the friend feel?
  - We can help, share, or say sorry.
  - When a friend feels sad, we can help.
Together:
  - The friend fell down. What can we do?
  - The friend wants a turn. What can we do?
  - Oops! We bumped a friend. What can we say?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The beach friends need a kind helper. What can we do?
Reasons the pet gives when it is caught:
  kindPick: Oops. I did not think of my friend. I should ask first.
Tonight's question: Ask {name}: "What can we do when a friend feels sad?"
```

New code **kindPick**: picks taking over being kind (grabs a turn instead of asking).
Repair line: "How would your friend feel? Pick the kind way."

Together items: the friend fell down (help them up); the friend wants a turn on the bike
(share); we bumped a friend (say sorry).
Check me items: the friend wants a turn with the kite: the pet keeps the kite (not right:
share); the friend dropped books: the pet helps pick them up (right).

## 29. Put Sounds Together (blend1)

ABC Beach, Pre-K.

- **Goal**: hear the sounds of a short word one by one and blend them into the word.
- **Control**: the BLEND part's recorded speech sounds and its picture choice (58n-blend.js:
  "Listen to the sounds. Which picture is it?").
- **Pet's typical mistake**: hears the sounds of bat and picks hat. **Fix**: the child
  listens to the first sound again and picks bat.
- **Notebook note**: Put the sounds together to make a word.

```text
Idea: Put the sounds together to make a word.

Explore:
  - Listen to the sounds. Say them with me, slowly.
Name it:
  - Listen to the sounds of {word}.
  - Say them faster. {word}!
  - Put the sounds together to make a word.
Together:
  - Listen to the sounds. Which picture is it?
  - Say the sounds faster and faster. What word do you hear?
  - Listen again. Then tap the picture.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The beach friends talk in sounds. Find each picture.
Reasons the pet gives when it is caught:
  first: Oops. Listen to the very first sound.
  last: Oops. The last sound was different.
  mid: Oops. The middle sound was different.
Tonight's question: Ask {name}: "What word is d - o - g?" Say each sound slowly.
```

Together items: the sounds of cap, pictures bed, cap, bug (cap); the sounds of sun (sun);
the sounds of hat, pictures bat, hat, map (hat).
Check me items: the sounds of bat: the pet picks hat (not right: bat); the sounds of bug:
the pet picks bug (right).

## 30. Blend and Count Sounds (blend2)

Letter Meadow, Kindergarten.

- **Goal**: blend sounds into a word, and count the sounds in a word (one box a sound).
- **Control**: **new control "sound boxes"**: a row of boxes; each tap fills the next box
  and plays the next recorded sound of the word (a variant of the Clap button, K2MM.clap,
  52q-bench5r.js); and BLEND's two kinds (picture choice; tap the sounds in order).
- **Pet's typical mistake**: says bed has 2 sounds. **Fix**: the child taps a box for each
  sound and finds 3.
- **Notebook note**: Each sound gets its own box.

```text
Idea: Each sound gets its own box.

Explore:
  - Tap a box for each sound you say.
Name it:
  - {word} has {n} sounds.
  - One box for each sound.
  - Each sound gets its own box.
Together:
  - Tap the sounds of {word} in order.
  - How many sounds are in {word}?
  - Listen to the sounds. Which picture is it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The meadow animals talk in sounds. Count each word's sounds.
Reasons the pet gives when it is caught:
  sndCount: Oops. I missed a sound. Say it slowly.
Tonight's question: Ask {name}: how many sounds are in "sun"? (three: s, u, n)
```

New code **sndCount**: counts one sound too many or too few in a word. Repair line: "Say it
slowly. One box for each sound."

Together items: tap the sounds of bed in order (b, e, d); how many sounds in hen (3); the
sounds of egg, which picture (egg).
Check me items: how many sounds in bed: the pet says 2 (not right: 3); the sounds of bat,
which picture: the pet picks bat (right).

## 31. Blend Letter Teams (blend3)

Candy Canyon, 1st grade.

- **Goal**: a letter team (sh, ch, th, ck) makes one sound, so it fills one box.
- **Control**: the sound boxes (new in blend2) and BLEND's picture choice.
- **Pet's typical mistake**: gives sh two boxes (ship has 4 sounds). **Fix**: the child
  hears one sound for sh and finds 3.
- **Notebook note**: A letter team makes one sound. It gets one box.

```text
Idea: A letter team makes one sound. It gets one box.

Explore:
  - Tap a box for each sound you say.
Name it:
  - {word} has {n} sounds.
  - The {letter} team makes just one sound.
  - A letter team makes one sound. It gets one box.
Together:
  - How many sounds are in {word}?
  - Listen for the team. It is one sound.
  - Listen to the sounds. Which picture is it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The candy shop words have letter teams. Count their sounds.
Reasons the pet gives when it is caught:
  dig: Oops. Those letters make one sound. One box.
Tonight's question: Ask {name}: how many sounds are in "ship"? (three: sh, i, p)
```

Together items: how many sounds in chest (4); how many sounds in sock (3); the sounds of
duck, which picture (duck).
Check me items: how many sounds in sock: the pet says 4 (not right: 3, ck is one sound);
how many in chest: the pet says 4 (right).

## 32. Blend Silent E (blend4)

Ocean Reef, 1st grade.

- **Goal**: the quiet e at the end makes no sound of its own, so it gets no box.
- **Control**: the sound boxes and BLEND's picture choice.
- **Pet's typical mistake**: gives the quiet e a box (kite has 4 sounds). **Fix**: the child
  finds 3.
- **Notebook note**: The quiet e makes no sound. It gets no box.

```text
Idea: The quiet e makes no sound. It gets no box.

Explore:
  - Tap a box for each sound you say.
Name it:
  - {word} has {n} sounds.
  - The e at the end is quiet.
  - The quiet e makes no sound. It gets no box.
Together:
  - How many sounds are in {word}?
  - Say it slowly. Do you hear the e?
  - Listen to the sounds. Which picture is it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The reef words end in a quiet e. Count their sounds.
Reasons the pet gives when it is caught:
  silent: Oops. I gave the quiet e a box. It makes no sound.
Tonight's question: Ask {name}: how many sounds are in "cake"? (three: c, a, k)
```

Together items: how many sounds in whale (3); in plane (4); the sounds of cone, which
picture (cone).
Check me items: how many sounds in kite: the pet says 4 (not right: 3); in cone: the pet
says 3 (right).

## 33. Blend Vowel Teams (blend5)

Word Workshop, 2nd grade.

- **Goal**: a vowel team (oo, ee, ai, oa) or a vowel with r makes one sound, one box.
- **Control**: the sound boxes and BLEND's picture choice.
- **Pet's typical mistake**: gives oo two boxes (foot has 4 sounds). **Fix**: the child
  finds 3.
- **Notebook note**: A vowel team makes one sound. It gets one box.

```text
Idea: A vowel team makes one sound. It gets one box.

Explore:
  - Tap a box for each sound you say.
Name it:
  - {word} has {n} sounds.
  - The {letter} team makes just one sound.
  - A vowel team makes one sound. It gets one box.
Together:
  - How many sounds are in {word}?
  - Listen for the vowel team. It is one sound.
  - Listen to the sounds. Which picture is it?
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The workshop words have vowel teams. Count their sounds.
Reasons the pet gives when it is caught:
  team: Oops. Those vowels make one sound together.
Tonight's question: Ask {name}: how many sounds are in "boat"? (three: b, oa, t)
```

Together items: how many sounds in foot (3); the sounds of car, which picture (car); the
sounds of book, which picture (book).
Check me items: how many sounds in foot: the pet says 4 (not right: 3); the sounds of
shirt: the pet picks shirt (right).

## 34. Bossy R (pic5)

Space Station, 2nd grade.

- **Goal**: read words where r changes the vowel: ar (car), or (corn), er, ir, ur (her,
  bird, turn).
- **Control**: the phonics lesson shape of Vowel Teams (pic4; 52l-bench4.js): a sound sort,
  build from letter tiles, a picture to its word, a word to its picture; the pet reads with
  its letters in the word's boxes.
- **Pet's typical mistake**: reads car as cat (skips the r), or cart as curt. **Fix**: the
  child marks it and builds the word right.
- **Notebook note**: The r after a vowel changes its sound.

```text
Idea: The r after a vowel changes its sound.

Explore:
  - Say each picture. Does it have the {letter} sound?
Name it:
  - {a} has {letter}. Hear how the r changes it.
  - {other} has a different sound.
  - The r after a vowel changes its sound.
Together:
  - Build {word} with the tiles.
  - Which word goes with the picture?
  - Read the word. Then find its picture.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The space station has word cards. Read each one.
Reasons the pet gives when it is caught:
  bossR: Oops. I skipped the r. It changes the sound.
  mid: Oops. I read the wrong vowel. Look before the r.
Tonight's question: Ask {name} to find words with "ar" or "or" on a cereal box.
```

New code **bossR**: reads a vowel followed by r as a short vowel, or leaves out the r (car
as cat). Repair line: "The r after a vowel changes its sound." (the idea: one recording).

Together items: build cart (c, a, r, t); the picture of a scarf (scarf, scorf, scerf:
scarf); the word bird (picture of a bird).
Check me items: the pet reads car as cat (not right: car); the pet reads turtle as turtle
(right).

## 35. Build Bossy R (build5)

Space Station, 2nd grade.

- **Goal**: spell words with ar, or, er, ir, ur: the vowel and the r go side by side.
- **Control**: the Build lesson shape (build4): build the word from letter tiles, two extra
  tiles; the picture shows only while help is on.
- **Pet's typical mistake**: builds shark as shak (leaves out the r). **Fix**: the child
  adds the r after the a.
- **Notebook note**: Write the vowel and the r together.

```text
Idea: Write the vowel and the r together.

Explore:
  - Say each picture. Sort them by their sound.
Name it:
  - {word} has {letter}.
  - The vowel and the r sit side by side.
  - Write the vowel and the r together.
Together:
  - Build {word} with the tiles.
  - Find the {letter} in {word}.
  - Listen: {word}. Build it without a picture.
Check me:
  - My turn. Check me!
  - I think it is {ans}. Am I right?
Show:
  - The space crew needs name tags. Build each word.
Reasons the pet gives when it is caught:
  bossR: Oops. I left out the r. Both letters go in.
  mid: Oops. I used the wrong vowel.
Tonight's question: Ask {name} to spell "car" and "star" out loud.
```

Together items: build yarn (y, a, r, n); build cart (c, a, r, t); hear monster, build it
with no picture (m, o, n, s, t, e, r).
Check me items: the pet builds shark as s, h, a, k (not right: shark); the pet builds yarn
(right).

## 36. Fill the Gap (sent4)

Word Workshop, 2nd grade.

- **Goal**: try each word in the gap and pick the one that makes sense.
- **Control**: sort kind (word chips into "makes sense" and "sounds silly"; each chip says
  the whole sentence with its word in the gap: a small change to what a chip says) and the
  choice of Practice.
- **Pet's typical mistake**: picks a real word that does not make sense ("Fish climb in the
  sea."). **Fix**: the child reads it with each word and picks swim.
- **Notebook note**: Try each word in the gap. Pick the one that makes sense.

```text
Idea: Try each word in the gap. Pick the one that makes sense.

Explore:
  - Try each word in the sentence. Listen to how it sounds.
Name it:
  - {word} makes sense here.
  - {other} sounds silly in this sentence.
  - Try each word in the gap. Pick the one that makes sense.
Together:
  - Read the sentence. Which word fits?
  - Say the sentence with each word.
  - Does it make sense? Does it sound right?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop has sentences with holes. Fill each one.
Reasons the pet gives when it is caught:
  gapSense: Oops. That word did not make sense there.
Tonight's question: Ask {name} to finish this: "At night I ___ in my bed."
```

New code **gapSense**: picks a real word that does not make sense, or does not sound right,
in the sentence. Repair line: "Read it with the word. Does it make sense?"

Together items: We ___ our teeth every day (brush, kick, bake: brush); Birds can ___ in the
sky (fly, dig, bark: fly); I ___ a little frog (am, are, is: am).
Check me items: Fish ___ in the sea: the pet picks climb (not right: swim); Mom will ___ a
cake: the pet picks bake (right).

## 37. Compound Words (vocab3)

Word Workshop, 2nd grade.

- **Goal**: two small words join to make a new word (paint + brush = paintbrush).
- **Control**: the pairs match of Opposites (vocab1, match kind): match the two parts, then
  the choice of Practice.
- **Pet's typical mistake**: picks a word with only one of the parts (paint + brush =
  toothbrush). **Fix**: the child finds both small words in paintbrush.
- **Notebook note**: Small words can join to make a new word.

```text
Idea: Small words can join to make a new word.

Explore:
  - Match the word parts any way you like.
Name it:
  - {a} and {b} make {word}.
  - The new word has both parts in it.
  - Small words can join to make a new word.
Together:
  - What do {a} and {b} make together?
  - Which words make {word}?
  - Find both small words in the big word.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop glues words together. Make each one.
Reasons the pet gives when it is caught:
  cmpOne: Oops. Only one part matched. Both words must be there.
Tonight's question: Ask {name} to find compound words at home: toothbrush, doorbell, bedroom.
```

New code **cmpOne**: picks a compound that holds only one of the two words. Repair line:
"Both small words must be in the big word."

Together items: paint and brush (paintbrush); fire and fly (firefly); which two make
doghouse (dog + house).
Check me items: note and book: the pet picks bookshelf (not right: notebook); pop and corn:
the pet picks popcorn (right).

## 38. Sentence Stories (sent5)

Word Workshop, 2nd grade.

- **Goal**: put the sentences of a short story in order (first, then, last), and pick the
  sentence that tells about a picture.
- **Control**: the order kind with sentence tiles (as Build Sentences, sent3) and the choice
  of sentences for a picture.
- **Pet's typical mistake**: puts "Then it began to rain." first. **Fix**: the child finds
  the sentence that starts the story.
- **Notebook note**: A story goes in order: first, then, last.

```text
Idea: A story goes in order: first, then, last.

Explore:
  - Put the story cards in any order. Then read it.
Name it:
  - Listen for first, then, and last.
  - Each part leads to the next one.
  - A story goes in order: first, then, last.
Together:
  - Which part happens first?
  - Put the sentences in order.
  - Look at the pictures. Which sentence tells about them?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop has story strips. Put each story in order.
Reasons the pet gives when it is caught:
  wOrder: Oops. That part cannot come first. Read it in order.
  stOut: Oops. That was not in the picture.
Tonight's question: Ask {name} to tell you about their day: first, then, last.
```

Together items: At first, the sky was gray. / Then it began to rain. / Later, a rainbow
came out (that order); Ben filled the tub. / He got in. / He washed (that order); a crab and
a hat, which sentence (The crab is next to the hat.).
Check me items: the pet puts "Then it began to rain." first (not right); a bag and a hat:
the pet picks "The egg is next to the hat." (not right: The bag is next to the hat.).

## 39. Read a Story (comp3)

Word Workshop, 2nd grade.

- **Goal**: answer questions about a longer story: what happened next, how someone felt,
  what a word means, and what the story is mostly about.
- **Control**: the picture-story shape of Story Time (comp1, comp2): the story told aloud
  with a picture, then choices.
- **Pet's typical mistake**: says "The Lost Kite" is mostly about the kite floating over
  the trees (one small part). **Fix**: the child picks "Mia loses her kite and gets it back".
- **Notebook note**: Think about the whole story. What is it mostly about?

```text
Idea: Think about the whole story. What is it mostly about?

Explore:
  - Listen to the story. Look at the picture.
Name it:
  - Listen to the whole story.
  - Think about how each friend feels.
  - Think about the whole story. What is it mostly about?
Together:
  - What happened right after that?
  - How did they feel? Find the clue.
  - What is the story mostly about?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop has a story corner. Answer each question.
Reasons the pet gives when it is caught:
  stMain: Oops. That was one small part. Think about the whole story.
  stOut: Oops. That was not in the story.
Tonight's question: Ask {name} what a favorite book is mostly about.
```

New code **stMain**: picks one small part of a story when asked what it is mostly about.
Repair line: "Think about the whole story, not one part."

Together items: The Lost Kite, right after the string slipped (the kite floated over the
trees); how Mia felt when she saw Sam with the kite (happy and thankful); in Leila Learns to
Ride, "pedaled" means (pushed the pedals with her feet).
Check me items: what The Lost Kite is mostly about: the pet picks "A storm breaks the kite"
(not right: Mia loses her kite and gets it back); how Mia felt: the pet picks happy and
thankful (right).

## 40. Learn About It (info1)

Word Workshop, 2nd grade.

- **Goal**: find facts in a short passage about real things (bees, beavers, plants,
  ladybugs), and what a new word means there.
- **Control**: the same story shape with a fact passage and a drawing.
- **Pet's typical mistake**: picks a fact that sounds right but is not in the passage
  (beavers block the stream with snow and ice). **Fix**: the child looks back and picks
  sticks, stones and mud.
- **Notebook note**: Facts teach us about real things. Look back to find them.

```text
Idea: Facts teach us about real things. Look back to find them.

Explore:
  - Listen to the facts. Look at the picture.
Name it:
  - We learned a new fact.
  - Some facts tell what a new word means.
  - Facts teach us about real things. Look back to find them.
Together:
  - Look back. Which fact answers it?
  - What does this word mean here?
  - What do you do first? Then what?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop has fact cards. Answer each question.
Reasons the pet gives when it is caught:
  stOut: Oops. That fact was not in the passage.
  stMain: Oops. That was one small part. Think about the whole story.
Tonight's question: Ask {name} to tell you three facts about a favorite animal.
```

Together items: what beavers use to block the stream (sticks, stones and mud); in Honey
Bees, "hive" means (a home where bees live); after the seed goes in the soil (water the
soil).
Check me items: what beavers use: the pet picks snow and ice (not right); "hatches" means:
the pet picks comes out of its egg (right).

## 41. Join Sentences (wsent1)

Word Workshop, 2nd grade (Sentence Workshop).

- **Goal**: join two short sentences with and, but, so or because.
- **Control**: the order kind with tiles (as Build Sentences, sent3): the two sentences as
  tiles and the joining words as tiles.
- **Pet's typical mistake**: "Lily laughed so the clown did a silly dance." **Fix**: the
  child swaps in because: it tells why.
- **Notebook note**: Joining words link ideas: and, but, so, because.

```text
Idea: Joining words link ideas: and, but, so, because.

Explore:
  - Join the sentences with any joining word. Hear how it sounds.
Name it:
  - And adds more. But shows a change.
  - So tells what happened next. Because tells why.
  - Joining words link ideas: and, but, so, because.
Together:
  - Which joining word fits best?
  - Is it the same person? Join them with and.
  - Read it out loud. Does it make sense?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop joins sentence pieces. Join each pair.
Reasons the pet gives when it is caught:
  joinWord: Oops. That joining word did not fit. Try another one.
Tonight's question: Ask {name} to make up a sentence with "because".
```

New code **joinWord**: joins with a word that does not fit the meaning (so for because),
or with no joining word. Repair line: "Pick the joining word that tells how they link."

Together items: Mia sang. Mia danced. (Mia sang and danced.); The room was dark. Dad turned
on the lamp. (The room was dark, so Dad turned on the lamp.); The bird built a nest. The bird
laid eggs. (The bird built a nest and laid eggs.).
Check me items: Lily laughed. The clown did a silly dance.: the pet joins with so (not
right: because); The bird built a nest. The bird laid eggs.: the pet joins with and
(right).

## 42. Add Details (wsent2)

Word Workshop, 2nd grade (Sentence Workshop).

- **Goal**: details tell what kind, how, when or where; they make a sentence a picture.
- **Control**: the mark kind (tap the word that tells what kind or how) and the choice of
  Practice; Explore uses the order kind with extra word tiles.
- **Pet's typical mistake**: picks "The turtle walked." as the sentence with the most
  details. **Fix**: the child picks "The green turtle walked slowly."
- **Notebook note**: Details tell what kind, how, when or where.

```text
Idea: Details tell what kind, how, when or where.

Explore:
  - Build a longer sentence with the word tiles.
Name it:
  - {word} tells what kind.
  - Details make a picture in our mind.
  - Details tell what kind, how, when or where.
Together:
  - Tap the word that tells what kind.
  - Which sentence tells when?
  - Which sentence has the most details?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop paints sentence pictures. Add the details.
Reasons the pet gives when it is caught:
  detail: Oops. That one had fewer details. Look for more.
Tonight's question: Ask {name} to add a detail: "The dog ran..." How? Where?
```

New code **detail**: picks a shorter sentence, or a word that does not describe, when asked
for details. Repair line: "Look for words that tell what kind, how or when."

Together items: My little brother ran to the park, tap what kind (little); Mom smiled, which
tells when (Mom smiled after the show.); The cat purred, most details (The cat purred softly
on my lap.).
Check me items: the most details: the pet picks "The turtle walked." (not right: The green
turtle walked slowly.); The children waved excitedly, tap how: the pet taps excitedly
(right).

## 43. Fix the Sentence (wsent3)

Word Workshop, 2nd grade (Sentence Workshop).

- **Goal**: fix a sentence: a capital at the start, a mark at the end, a whole thought, and
  words that match (three birds sing).
- **Control**: the sentence fixer of Capitals & End Marks (sfix, gram1) and the mark kind
  (tap the word with the mistake).
- **Pet's typical mistake**: leaves "Three birds sings in the tree." as it is. **Fix**: the
  child taps sings and picks sing.
- **Notebook note**: A sentence needs a capital, an end mark, and words that match.

```text
Idea: A sentence needs a capital, an end mark, and words that match.

Explore:
  - Fix the sentence any way you like. Then read it.
Name it:
  - This sentence was missing something.
  - Now it starts with a capital and ends with a mark.
  - A sentence needs a capital, an end mark, and words that match.
Together:
  - Tap the word with the mistake.
  - Which one is written the right way?
  - Do the words match? Read it out loud.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop has broken sentences. Fix each one.
Reasons the pet gives when it is caught:
  agree: Oops. Birds sing, not sings. The words must match.
  capOff: Oops. I forgot the capital letter.
  endMk: Oops. I used the wrong end mark.
Tonight's question: Ask {name}: which sounds right, "the dogs runs" or "the dogs run"?
```

New code **agree**: keeps a doing word that does not match who does it (three birds sings).
Repair line: "Read it out loud. Do the words match?"

Together items: Three birds sings in the tree, tap the mistake (sings); Under the table.,
which is written right (The cat hid under the table.); I like to play tag, which is right (I
like to play tag.).
Check me items: the pet picks "the cat hid under the table." (not right: no capital); the
pet picks "Lucy ran to the park." (right).

## 44. Put It in Order (wsent4)

Word Workshop, 2nd grade (Sentence Workshop).

- **Goal**: put words in an order that makes a sentence, and sentences in the order they
  happen.
- **Control**: the order kind (as Build Sentences, sent3).
- **Pet's typical mistake**: "Ate we pizza for lunch." **Fix**: the child taps We first.
- **Notebook note**: Put the words in an order that makes sense.

```text
Idea: Put the words in an order that makes sense.

Explore:
  - Put the word cards in any order. Then read it.
Name it:
  - First comes who. Then what they did.
  - Read it out loud. It should sound right.
  - Put the words in an order that makes sense.
Together:
  - Tap the words in order to make a sentence.
  - Tap the sentences in the order they happen.
  - Read it out loud. Does it sound right?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The workshop dropped its word cards. Put them in order.
Reasons the pet gives when it is caught:
  wOrder: Oops. That order sounds mixed up. Read it out loud.
Tonight's question: Ask {name} to tell you how to make a sandwich, step by step.
```

Together items: The frog / jumped / into the pond. (that order); First, Mia found a box. /
Then, she painted it blue. / Last, ... (that order); At the park, / we / fed / the ducks.
(that order).
Check me items: the pet builds "Ate we pizza for lunch." (not right: We ate pizza for
lunch.); the pet builds "On Monday, our class went to the zoo." (right).

---

# Discover

These use the Discover lesson shape of TEACH-5S (52s-bench5s.js): guess (sort four
pictures, any guess is fine), look (what really is so), explain (pick the reason), and
catch the pet's mistake. Nature Trail is Kindergarten (pictures only, nothing to read);
Discovery Garden is 1st and 2nd grade.

## 45. Maps & Land (geo_world1)

Nature Trail, Kindergarten.

- **Goal**: a map shows land and water from above; an island has water all around.
- **Control**: the Discover shape (sort kind into land and water, then choice).
- **Pet's typical mistake**: calls the beach water because water is next to it. **Fix**: the
  child sorts the beach into land: you can stand on it.
- **Notebook note**: A map shows land and water from above.

```text
Idea: A map shows land and water from above.

Explore:
  - Guess: is it land or water? Any guess is fine.
Name it:
  - Look! The {a} is land. The {b} is water.
  - A map shows land and water from above.
Together:
  - Sort them again: land or water?
  - Land with water all around is an island.
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The trail map needs labels. Help me.
Reasons the pet gives when it is caught:
  dLand: Oops. It is next to water, but you can stand on it.
Tonight's question: Ask {name} to point to land and water on a map or a globe.
```

New code **dLand**: calls land water because water is near it (a beach, an island).
Repair line: "Can you stand on it? Then it is land."

Together items: island, beach, valley, sea (land: island, beach, valley; water: sea);
land with water all around (island); the reason (you can stand on land).
Check me items: the pet sorts the beach into water (not right: land); the pet sorts the lake
into water (right).

## 46. Our Community (civ1)

Nature Trail, Kindergarten.

- **Goal**: needs keep us alive and safe; wants are nice to have; helpers in our community.
- **Control**: the Discover shape (sort kind into needs and wants, then choice).
- **Pet's typical mistake**: calls a video game a need. **Fix**: the child sorts it into
  wants: we can live without it.
- **Notebook note**: Needs keep us alive and safe. Wants are nice to have.

```text
Idea: Needs keep us alive and safe. Wants are nice to have.

Explore:
  - Guess: is it a need or a want? Any guess is fine.
Name it:
  - Look! The {a} is a need. The {b} is a want.
  - Needs keep us alive and safe. Wants are nice to have.
Together:
  - Sort them again: need or want?
  - Who helps us in town? Find the helper.
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The trail town needs a shopping list. Help me.
Reasons the pet gives when it is caught:
  dWant: Oops. It is fun, but we can live without it.
Tonight's question: Ask {name}: is a toy a need or a want? Why?
```

New code **dWant**: calls a want a need (a toy, a game). Repair line: "Could you live
without it? Then it is a want."

Together items: clothes, sleep, video game, food, toy (needs: clothes, sleep, food; wants:
video game, toy); who makes bread in a bakery (a baker); the reason (we need it to stay
alive and safe).
Check me items: the pet sorts the video game into needs (not right: wants); the pet picks a
warm coat on a freezing day (right).

## 47. Seeds & Plants (sci_plant1)

Discovery Garden, 1st grade.

- **Goal**: each plant part has a job: roots take in water, leaves make food, flowers make
  seeds.
- **Control**: the Discover shape (sort, then the match kind of Practice: each part to its
  job).
- **Pet's typical mistake**: thinks the leaves drink the water from the soil. **Fix**: the
  child matches roots to drinking water.
- **Notebook note**: Each plant part has a job.

```text
Idea: Each plant part has a job.

Explore:
  - Guess: which part drinks the water? Any guess is fine.
Name it:
  - Look! The roots drink water from the soil.
  - The leaves use sunlight to make food.
  - Each plant part has a job.
Together:
  - Match each part to its job.
  - What can a flower make?
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden plants need labels. Help me.
Reasons the pet gives when it is caught:
  dRoot: Oops. The roots drink. The leaves make food.
Tonight's question: Ask {name} to show you the roots, stem and leaves of a plant.
```

New code **dRoot**: thinks a plant drinks through its leaves, or eats the soil. Repair
line: "Roots take in water. Leaves make the food."

Together items: match roots, leaves, flower (take in water, make food, make seeds); what a
flower can make (seeds); an apple is the ___ of an apple tree (fruit).
Check me items: the pet matches leaves to "take in water" (not right: roots); the pet says
bees carry pollen (right).

## 48. Weather Watch (sci_wx1)

Discovery Garden, 1st grade.

- **Goal**: weather tools show what the sky is doing: a windsock shows wind, a rain gauge
  shows how much rain fell.
- **Control**: the Discover shape (sort, match kind, choice).
- **Pet's typical mistake**: says a rain gauge shows how hot it is. **Fix**: the child picks
  how much rain fell.
- **Notebook note**: Weather tools help us see what the sky is doing.

```text
Idea: Weather tools help us see what the sky is doing.

Explore:
  - Guess: what does each tool show? Any guess is fine.
Name it:
  - Look! The windsock shows the wind.
  - The rain gauge shows how much rain fell.
  - Weather tools help us see what the sky is doing.
Together:
  - Match each weather word to what it means.
  - It will rain all day. What do you take?
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden weather station needs help. Read the tools.
Reasons the pet gives when it is caught:
  dTool: Oops. That tool shows something else.
Tonight's question: Ask {name} to look outside: is it windy, rainy or sunny? How can you tell?
```

New code **dTool**: mixes up what a weather tool measures. Repair line: "Each tool shows one
thing. Which thing?"

Together items: match hail, fog, drizzle (ice balls that fall; a cloud near the ground; a
light rain); rain all day (an umbrella); a windsock flapping straight out (it is windy).
Check me items: the pet says a rain gauge measures how hot it is (not right: how much rain
fell); the pet picks an umbrella for a rainy day (right).

## 49. Rocks, Soil & Sand (sci_rock1)

Discovery Garden, 1st grade.

- **Goal**: land changes: some changes are fast (an earthquake), some are very slow (rain
  wearing away rock); kinds of soil.
- **Control**: the Discover shape (sort into fast and slow, match kind).
- **Pet's typical mistake**: sorts "rain wears away a rock" into fast. **Fix**: the child
  sorts it into slow.
- **Notebook note**: Land changes. Some changes are fast. Some are slow.

```text
Idea: Land changes. Some changes are fast. Some are slow.

Explore:
  - Guess: fast change or slow change? Any guess is fine.
Name it:
  - Look! An earthquake shakes the land fast.
  - Rain wears rock away very slowly.
  - Land changes. Some changes are fast. Some are slow.
Together:
  - Sort the changes: fast or slow?
  - Match each soil to what it is like.
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden path has rocks and sand. Help me sort them.
Reasons the pet gives when it is caught:
  dFast: Oops. That change takes a very long time.
Tonight's question: Ask {name} to feel sand and soil. How are they different?
```

New code **dFast**: thinks a slow change to the land is fast (or the other way). Repair
line: "Some changes take a very long time."

Together items: an earthquake, a landslide, a river carving a canyon (fast, fast, slow);
match sand, clay, topsoil (gritty grains; sticky when wet; dark and good for plants); the
reason (rain and wind wear rock away a little at a time).
Check me items: the pet sorts "a river carves a canyon" into fast (not right: slow); the pet
sorts an earthquake into fast (right).

## 50. Ramps & Wheels (sci_mach1)

Discovery Garden, 1st grade.

- **Goal**: simple machines (a ramp, a wheel and axle, a lever) make work easier; heavier
  things need a bigger push.
- **Control**: the Discover shape (order kind: carts from easiest to hardest to push, then
  choice).
- **Pet's typical mistake**: says the cart full of rocks is easiest to push. **Fix**: the
  child puts the empty cart first.
- **Notebook note**: Simple machines make work easier.

```text
Idea: Simple machines make work easier.

Explore:
  - Guess: which cart is hardest to push? Any guess is fine.
Name it:
  - Look! The full cart was the hardest to push.
  - A ramp helps us move things up.
  - Simple machines make work easier.
Together:
  - Put the carts in order, easiest to hardest.
  - Which machine helps with this job?
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden needs to move a heavy pot. Pick a machine.
Reasons the pet gives when it is caught:
  dPush: Oops. Heavier things need a bigger push.
Tonight's question: Ask {name} to roll a toy car down a ramp made from a book.
```

New code **dPush**: thinks a heavier load is as easy to push, or easier. Repair line:
"Heavier things need a bigger push."

Together items: an empty cart, a cart with books, a cart full of rocks (that order); a
shovel lifts dirt like a (lever); a wheel turns on a rod called (an axle).
Check me items: the pet puts the cart full of rocks first (not right: the empty cart); the
pet says a magnet pulls the steel paper clip (right).

## 51. Long Ago & Today (civ_past1)

Discovery Garden, 1st grade.

- **Goal**: past and future words; how people lived long ago and the new ways today.
- **Control**: the Discover shape (sort kind: past or future, long ago or today; choice).
- **Pet's typical mistake**: sorts "tomorrow" into the past. **Fix**: the child sorts it
  into the future: it has not happened yet.
- **Notebook note**: Long ago, people did things differently. Today we have new ways.

```text
Idea: Long ago, people did things differently. Today we have new ways.

Explore:
  - Guess: long ago or today? Any guess is fine.
Name it:
  - Look! A candle gave light long ago.
  - Today we use a lamp.
  - Long ago, people did things differently. Today we have new ways.
Together:
  - Sort the words: past or future?
  - Long ago they used this. What do we use now?
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden museum needs labels. Help me.
Reasons the pet gives when it is caught:
  dPast: Oops. That has not happened yet. It is the future.
Tonight's question: Ask {name} to ask a grandparent what was different when they were small.
```

New code **dPast**: mixes up past and future words (tomorrow as past). Repair line: "Past
already happened. Future has not happened yet."

Together items: yesterday, last year, tomorrow, next week (past: yesterday, last year;
future: tomorrow, next week); an icebox long ago, today a (refrigerator); a horse and wagon
(long ago).
Check me items: the pet sorts tomorrow into past (not right: future); the pet sorts the
sailing ship into long ago (right).

## 52. Goods & Jobs (civ_work1)

Discovery Garden, 1st grade.

- **Goal**: goods are things we can buy and hold; services are jobs people do for us.
- **Control**: the Discover shape (sort kind: a good or a service; choice of jobs).
- **Pet's typical mistake**: sorts a haircut into goods. **Fix**: the child sorts it into
  services: someone does it for you.
- **Notebook note**: Goods are things we buy. Services are jobs people do for us.

```text
Idea: Goods are things we buy. Services are jobs people do for us.

Explore:
  - Guess: a good or a service? Any guess is fine.
Name it:
  - Look! Bread is a good. We can hold it.
  - A haircut is a service. Someone does it.
  - Goods are things we buy. Services are jobs people do for us.
Together:
  - Sort them: a good or a service?
  - Who does this job?
  - Now pick the reason.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The garden market needs signs. Help me.
Reasons the pet gives when it is caught:
  dGood: Oops. You cannot hold a haircut. It is a service.
Tonight's question: Ask {name} to name a good and a service you saw today.
```

New code **dGood**: calls a service a good, or a good a service. Repair line: "Can you hold
it? A good is a thing."

Together items: bread, shoes, a toy car, a haircut, a checkup (goods: bread, shoes, toy car;
services: haircut, checkup); who builds tables out of wood (a carpenter); where we buy food
(a grocery store).
Check me items: the pet sorts the haircut into goods (not right: services); the pet picks a
loaf of bread as a good (right).

---

# Spanish

These use the Spanish lesson shape of TEACH-5S (52s-bench5s.js): Explore sorts four
pictures, Name it names them and ends on "Say it with me!" (the engine's own line: nothing
listens), Together hears a word and taps its picture, Check me catches the pet. The
TEACH-5S shape sorts into el and la; for the units with no el or la (greetings, colors,
numbers, feelings, vowels) the same sort puts the pictures into two meaning bins instead
(a small change to the shape, not a new control). Remember is "Here is a word from before."

## 53. ¡Hola! Listen (es_greet1)

Hola Plaza, every grade (Pre-K and K see it).

- **Goal**: hear and say hola, adiós, gracias, por favor, buenos días, sí and no.
- **Control**: the Spanish shape with a meaning sort (hello words and goodbye words) and
  the hear-and-tap choice.
- **Pet's typical mistake**: says «adiós» to greet a friend. **Fix**: the child taps «hola».
- **Notebook note**: We say hola to greet and adiós to leave.

```text
Idea: We say «hola» to greet and «adiós» to leave.

Explore:
  - Listen. Is it a hello word or a goodbye word?
Name it:
  - «hola» means hello.
  - «adiós» means goodbye.
  - We say «hola» to greet and «adiós» to leave.
Together:
  - Listen to the whole word. Then tap its picture.
  - Someone helps us. What do we say?
  - We want something. What is the kind word?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The plaza friends are saying hello. Pick the right words.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different word.
Tonight's question: Ask {name} to say «gracias» at dinner tonight.
```

Together items: hear «gracias», tap thank you; someone helps us (gracias); we want something
(por favor).
Check me items: the pet greets with «adiós» (not right: hola); the pet says «gracias» for
thank you (right).

## 54. Colors (es_color1)

Hola Plaza, every grade.

- **Goal**: hear and say the colors: rojo, azul, verde, amarillo, morado, rosa and more.
- **Control**: the Spanish shape with a meaning sort (two color baskets) and the
  hear-and-tap choice on color swatches.
- **Pet's typical mistake**: hears «rosa» and taps purple. **Fix**: the child taps pink.
- **Notebook note**: Each color has a Spanish name. Listen and point.

```text
Idea: Each color has a Spanish name. Listen and point.

Explore:
  - Listen. Put each color in its basket.
Name it:
  - «rojo» is red.
  - «azul» is blue.
  - Each color has a Spanish name. Listen and point.
Together:
  - Listen to the whole word. Then tap its color.
  - Find something «verde» in the picture.
  - Listen again. Which color did you hear?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The plaza painter needs colors. Pick the right ones.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different color.
Tonight's question: Ask {name} the Spanish word for the color of their shirt.
```

Together items: hear «morado», tap purple; find something «verde» (the green leaf); hear
«amarillo», tap yellow.
Check me items: hear «rosa», the pet taps purple (not right: pink); hear «rojo», the pet
taps red (right).

## 55. Numbers 1–10 (es_num1)

Hola Plaza, every grade.

- **Goal**: count to ten in Spanish: uno, dos, tres ... diez.
- **Control**: the ten frame (frame, as Count to 5, pk_count1) with the number said in
  Spanish, and the numeral choice of Practice.
- **Pet's typical mistake**: hears «siete» and taps 6. **Fix**: the child listens again and
  taps 7.
- **Notebook note**: Spanish numbers count the same. Only the words change.

```text
Idea: Spanish numbers count the same. Only the words change.

Explore:
  - Fill the frame. I will count in Spanish.
Name it:
  - You put in {n}.
  - Let's count them in Spanish.
  - Spanish numbers count the same. Only the words change.
Together:
  - Hear the number. Put in that many.
  - Hear the number. Tap it.
  - Count with me in Spanish.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The plaza market counts fruit. Put in the right number.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different number.
Tonight's question: Ask {name} to count to ten in Spanish with you.
```

Together items: hear «cinco», put in 5; hear «ocho», tap 8 (10, 8, 6); count 1 to 5 in
Spanish together (said).
Check me items: hear «siete», the pet taps 6 (not right: 7); hear «dos», the pet taps 2
(right).

## 56. Las Vocales (esvow1)

Hola Plaza, Pre-K and K (the Las Vocales stop).

- **Goal**: the Spanish vowels a, e, i, o, u, each with one short clear sound, and a word
  that starts with each (avión, escuela, isla, oso, uvas).
- **Control**: the Las Vocales cards and recordings (part esvow, 58o-esvow.js) in the sound
  sort shape of First Sounds (sound1): sort pictures by first sound, then choice.
- **Pet's typical mistake**: says «i» with the English name (like "eye"). **Fix**: the child
  taps the picture of «isla» for the sound «i».
- **Notebook note**: Spanish vowels each make one short, clear sound.

```text
Idea: Spanish vowels each make one short, clear sound.

Explore:
  - Listen to each picture. Sort it by its first sound.
Name it:
  - «avión» starts with «a».
  - «oso» starts with «o».
  - Spanish vowels each make one short, clear sound.
Together:
  - Hear the word. Tap the letter it starts with.
  - Look at the letter. Find a picture that starts with it.
  - Say the sound with me.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The plaza has vowel signs. Find each sound.
Reasons the pet gives when it is caught:
  esVowEn: Oops. I said it the English way.
Tonight's question: Ask {name} to say the Spanish vowels with you: a, e, i, o, u.
```

New code **esVowEn**: gives a Spanish vowel its English name or sound (i as "eye", e as
"ee"). Repair line: "In Spanish, each vowel keeps one sound."

Together items: hear «isla», tap i (u, i, e); the letter e, find its picture (escuela); say
«o» with the pet (said).
Check me items: the pet taps «e» for «isla» (not right: i); the pet taps «a» for «avión»
(right).

## 57. Numbers 11–20 (es_teen1)

Fiesta Island, every grade.

- **Goal**: count from «once» to «veinte»; a teen number is ten and some more, in Spanish too.
- **Control**: the ten frames with a full ten and more (frame, as pk_count3), the number
  said in Spanish, and the numeral choice.
- **Pet's typical mistake**: hears «doce» and taps 2. **Fix**: the child taps 12.
- **Notebook note**: A teen number is ten and some more, in Spanish too.

```text
Idea: A teen number is ten and some more, in Spanish too.

Explore:
  - Fill the ten. Add some more. I will say it in Spanish.
Name it:
  - You made ten and {n} more.
  - Let's say it in Spanish.
  - A teen number is ten and some more, in Spanish too.
Together:
  - Hear the number. Tap it.
  - Hear the number. Put in that many.
  - Count with me in Spanish.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The fiesta needs party hats. Put in the right number.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different number.
Tonight's question: Ask {name} to say «quince» and show fifteen with fingers and toes.
```

Together items: hear «quince», tap 15 (11, 15, 12); hear «trece», put in 13; count 11 to 15
in Spanish together (said).
Check me items: hear «doce», the pet taps 2 (not right: 12); hear «veinte», the pet taps 20
(right).

## 58. Big Review: Listen (es_mix1)

Gran Repaso, every grade.

- **Goal**: remember the words of Hola Plaza and Fiesta Island: colors, animals, food,
  body, family, numbers.
- **Control**: the Spanish shape (el and la sort where the words take el or la) and the
  hear-and-tap choice over all those units.
- **Pet's typical mistake**: hears «la boca» and taps the nose. **Fix**: the child taps the
  mouth.
- **Notebook note**: Listen to the whole word. Then find its picture.
- **Note**: a review stop. The plan suggests it gets no lesson of its own (its words are
  taught in the lessons before it); this draft is here in case the owner wants one.

```text
Idea: Listen to the whole word. Then find its picture.

Explore:
  - Listen for el or la. Then sort each picture.
Name it:
  - {a} is an el word.
  - {b} is a la word.
  - Listen to the whole word. Then find its picture.
Together:
  - Listen to the whole word. Then tap its picture.
  - Sort these into el words and la words.
  - Say each one quietly. Which one sounds right?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The big review needs a helper. Pick the right words.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different word.
  esArt: Oops. I put the wrong little word in front.
Tonight's question: Ask {name} to name three things in Spanish: a color, an animal, a food.
```

Together items: hear «la zanahoria», tap the carrot; sort el pie, la boca, el perro, la
mamá (el: pie, perro; la: boca, mamá); hear «morado», tap purple.
Check me items: hear «la boca», the pet taps the nose (not right: the mouth); hear «el pie»,
the pet taps the foot (right).

## 59. Feelings (es_feel1)

La Casa, every grade (Pre-K and K see it).

- **Goal**: hear and say feelings: feliz, triste, enojado, cansado, sorprendido, asustado.
- **Control**: the Spanish shape with a meaning sort (happy feelings and not-happy
  feelings) and the hear-and-tap choice on drawn faces.
- **Pet's typical mistake**: hears «cansado» and taps the surprised face. **Fix**: the child
  taps the sleepy face.
- **Notebook note**: Look at the face. Then say the feeling in Spanish.

```text
Idea: Look at the face. Then say the feeling in Spanish.

Explore:
  - Listen. Is it a happy feeling or not?
Name it:
  - «feliz» means happy.
  - «triste» means sad.
  - Look at the face. Then say the feeling in Spanish.
Together:
  - Listen to the whole word. Then tap its face.
  - Listen again. Which face did you hear?
  - How do you feel today? Say it in Spanish.
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The house friends show their feelings. Pick the right words.
Reasons the pet gives when it is caught:
  esWord: Oops. I picked a different feeling.
Tonight's question: Ask {name}: «¿Cómo estás?» and wait for a Spanish answer.
```

Together items: hear «enojado», tap the angry face; hear «sorprendido», tap the surprised
face; say how you feel (said, any).
Check me items: hear «cansado», the pet taps the surprised face (not right: the sleepy
face); hear «feliz», the pet taps the happy face (right).

## 60. Toys (es_toy1)

La Casa, every grade (Pre-K and K see it; DEEP-15 unit).

- **Goal**: toy words come with el or la: el globo, el osito, la pelota, la guitarra.
- **Control**: the TEACH-5S Spanish shape exactly as Animals (es_animal1): el and la sort,
  say it with me, hear and tap, pick the right words.
- **Pet's typical mistake**: says "la globo". **Fix**: the child picks «el globo».
- **Notebook note**: Spanish words for things come with el or la. Learn them together.
  (shared with the TEACH-5S lessons)

```text
Idea: Spanish words for things come with el or la. Learn them together.

Explore:
  - Listen for el or la. Then sort each picture.
Name it:
  - {a} is an el word.
  - {b} is a la word.
  - Spanish words for things come with el or la. Learn them together.
Together:
  - Sort these into el words and la words.
  - Listen to the whole word. Then tap its picture.
  - Say each one quietly. Which one sounds right?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The toy shop needs name tags. Pick the right words.
Reasons the pet gives when it is caught:
  esArt: Oops. I put the wrong little word in front.
  esEnd: Oops. I went by the last letter. It is only a clue.
  esWord: Oops. I picked a different word.
Tonight's question: Ask {name}: is it "el globo" or "la globo"? (el globo)
```

Together items: sort el osito, el globo, la guitarra, la pelota (el: osito, globo; la:
guitarra, pelota); hear «el rompecabezas», tap the puzzle; pick the words for the balloon
(el globo).
Check me items: the pet says "la globo" (not right: el globo); the pet says «la guitarra»
(right).

## 61. Nature (es_nature1)

La Ciudad, every grade (Pre-K and K see it; DEEP-15 unit).

- **Goal**: nature words come with el or la: el mar, el árbol, la luna, la hoja, la concha.
- **Control**: the TEACH-5S Spanish shape exactly, as Toys.
- **Pet's typical mistake**: says "el luna". **Fix**: the child picks «la luna».
- **Notebook note**: Spanish words for things come with el or la. Learn them together.
  (shared)

```text
Idea: Spanish words for things come with el or la. Learn them together.

Explore:
  - Listen for el or la. Then sort each picture.
Name it:
  - {a} is an el word.
  - {b} is a la word.
  - Spanish words for things come with el or la. Learn them together.
Together:
  - Sort these into el words and la words.
  - Listen to the whole word. Then tap its picture.
  - Say each one quietly. Which one sounds right?
Check me:
  - My turn. Check me!
  - I pick {ans}. Am I right?
Show:
  - The town park needs signs. Pick the right words.
Reasons the pet gives when it is caught:
  esArt: Oops. I put the wrong little word in front.
  esEnd: Oops. I went by the last letter. It is only a clue.
  esWord: Oops. I picked a different word.
Tonight's question: Ask {name}: is it "el luna" or "la luna"? (la luna)
```

Together items: sort el mar, el árbol, la luna, la hoja (el: mar, árbol; la: luna, hoja);
hear «la concha», tap the shell; pick the words for the sea (el mar).
Check me items: the pet says "el luna" (not right: la luna); the pet says «el mar» (right).
