# Discovery Garden (grades 1-2): proposed "why" lines

status: reviewed owner 2026-11-29 (every line approved on the review page, no notes; question column of `civ_past` 1 #9 updated for the approved fix of 2026-11-29, "cook on a ___", line unchanged)

status: draft for owner review (not yet reviewed)

One spoken `after` line for every choice item of the Discover world `d_garden` (Discovery Garden, `g:1`): `sci_plant` 1, `sci_wx` 1,
`sci_rock` 1, `sci_mach` 1, `civ_past` 1, `civ_work` 1. The world and its six stops are not in `src/js/42-paths.js`: they are in
`D15.world` (`src/data/d-deep15.js`) and `deep15Apply` (`src/js/52y-deep15.js`) puts the world after Nature Trail, with `DEEP15_ON`
(reviewed owner 2026-11-27, `docs/drafts/DEEP15-READ.md`). Every choice row there is `lv: 1`, `grade: '1-2'`, read aloud (`d15Rows`).
Sort, match and order items (the `kinds` of each stop) are not choice items and are left out. Every line is written by hand, no templates.

How the line is used (`src/js/50-round.js`): after a right answer it is said after the cheer; after a second miss it is said
**instead of** "The answer is ...". So every line names the right answer itself and reads fine either way. Same tone as the approved
samples (`docs/drafts/WHY-LAB-READ.md`, `docs/drafts/WHY-NATURE-READ.md`), pitched for 6 and 7 year olds: at most 16 words
(longest here: 16), one or two short sentences, words a 1st grader knows; no praise or "wrong", no questions, nothing against the item's hint.
These stops have no wrong-answer notes (`KD4WHY` covers only the older banks). Checked by script: word counts, the content test's banned words, and that each line names its answer.

## Counts (for the recording estimate)

| Stop | Lines | Characters |
|---|---|---|
| sci_plant 1 | 24 | 1,594 |
| sci_wx 1 | 23 | 1,548 |
| sci_rock 1 | 22 | 1,446 |
| sci_mach 1 | 22 | 1,437 |
| civ_past 1 | 22 | 1,448 |
| civ_work 1 | 21 | 1,304 |
| **Total** | **134** | **8,777** |

Written by hand: 134 lines, no templates. At about 3 KB of audio per short line, 134 lines is roughly 0.4 MB.

## Items worth a look (the items themselves, not the lines)

- `sci_rock` 17: "Most of the water on Earth is in the ___." is tagged topic `change` (changes to the land). It has its own hint, so the child never
  sees the `change` hint, but the report files it under land changes. Topic `soil` or `rocks` would not fit either; a note only.
- `sci_mach` 14: "Simple machines help us by making work ___. / easier" is the usual grade 1-2 wording. Strictly, a machine makes a job take a smaller
  push, not less work. The line keeps the item's wording ("make work easier").
- `civ_past` 9: "Today many people cook in a ___. / stove": people cook *on* a stove (or in an oven). The line says "on a stove". Done (owner approved 2026-11-29, fourth batch): the item now reads "Today many people cook on a ___."
- `civ_past` 20: "Many photos from long ago are in ___. / black and white": true; the line says "most cameras back then", since some early color photos exist.
- `sci_wx` 16 and 17 (most daylight in summer; the sun sets earlier in winter) hold for the northern half of the world, where the app's
  users are; the lines say the same.

## Seeds & Plants: `sci_plant` level 1 (24 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Most plants start out as a tiny ___. | seed | Most plants start as a tiny seed. A baby plant waits inside it. |
| 2 | A seed is planted and watered. What grows out of it first? | a tiny root | A tiny root comes out first. It reaches down to drink water and hold on. |
| 3 | A young plant that has just come up out of the soil is called a ___. | seedling | A seedling is a young plant that just came up out of the soil. |
| 4 | What does a bean plant grow from? | a bean seed | A bean plant grows from a bean seed planted in the soil. |
| 5 | Many plants grow flowers. What can a flower make? | seeds | A flower makes seeds. Those seeds can grow into new plants. |
| 6 | A seedling gets water and sunlight for many days. What happens? | it grows taller | With water and sunlight, a seedling grows taller day by day. |
| 7 | What do plants need to live and grow? | water and sunlight | Plants need water and sunlight. Roots drink the water, and leaves catch the light. |
| 8 | A plant is kept in a dark closet for many days. What will happen to it? | it turns pale and weak | Without light, a plant cannot make its food. It turns pale and weak. |
| 9 | A plant gets no water for a long time. What happens? | it wilts and droops | Without water, a plant wilts and droops. Its leaves and stem go soft. |
| 10 | Water goes into a plant through its ___. | roots | Roots soak up water from the soil and send it up into the plant. |
| 11 | Plants need light. Where would a plant grow best? | by a sunny window | A plant grows best by a sunny window, where lots of light comes in. |
| 12 | Two plants get the same water. One sits in the sun and one sits in a dark cupboard. Which grows better? | the one in the sun | The one in the sun grows better. Plants need light to make their food. |
| 13 | Plants growing too close together have a hard time. What do they need more of? | space | Plants need space. Packed too close, they must share the water, light and soil. |
| 14 | Plants make their own food. What do they use to make it? | sunlight, air and water | Leaves use sunlight, air and water to make food for the plant. |
| 15 | When you eat a carrot, which part of the plant are you eating? | the root | A carrot is the root. It grows down under the ground. |
| 16 | When you eat lettuce, which part of the plant are you eating? | the leaves | Lettuce is the leaves of the plant. We eat its big green leaves. |
| 17 | When you eat a peanut, you are eating a plant's ___. | seed | A peanut is a seed. Plant one, and a peanut plant can grow. |
| 18 | An apple is the ___ of an apple tree. | fruit | An apple is the fruit of an apple tree. It holds the seeds inside. |
| 19 | A pea pod holds the plant's ___. | seeds | A pea pod holds the plant's seeds. Each little pea is a seed. |
| 20 | A dandelion seed has a fluffy top. What carries it far away? | the wind | The wind carries a dandelion seed far away. Its fluffy top helps it float. |
| 21 | A burr is a seed with tiny hooks. How does it travel? | it sticks to animal fur | A burr's tiny hooks stick to animal fur. The animal carries it to a new place. |
| 22 | A coconut can float. How can a coconut seed get to a new island? | by floating on water | A coconut floats on water. The sea can carry it to a new island. |
| 23 | A squirrel buries acorns and forgets some. What can a forgotten acorn do? | grow into an oak tree | An acorn is an oak seed. A forgotten acorn can grow into an oak tree. |
| 24 | Bees visit flowers. What do they carry from flower to flower that helps make seeds? | pollen | Bees carry pollen from flower to flower. Pollen helps flowers make seeds. |

## Weather Watch: `sci_wx` level 1 (23 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Which tool tells you how hot or cold it is outside? | a thermometer | A thermometer tells how hot or cold it is outside. |
| 2 | The red line in a thermometer goes up. What does that mean? | it is getting warmer | When it is getting warmer, the red line in a thermometer goes up. |
| 3 | A rain gauge is a tool that measures ___. | how much rain fell | A rain gauge catches rain, so it measures how much rain fell. |
| 4 | A windsock is flapping straight out. What does that tell you? | it is windy | A windsock flaps straight out when it is windy. Strong wind fills it up. |
| 5 | A forecast tells us ___. | what the weather will probably be | A forecast tells us what the weather will probably be, like rain or sun tomorrow. |
| 6 | The forecast says it will rain all day. What should you take outside? | an umbrella | An umbrella keeps you dry when the forecast says rain all day. |
| 7 | The forecast says it will be very cold and snowy. What should you wear? | a warm coat and mittens | A warm coat and mittens keep you warm on a cold, snowy day. |
| 8 | You hear thunder outside. What should you do? | go inside a building | Thunder means lightning is near. Go inside a building to stay safe. |
| 9 | Why is it not safe to stand under a tall tree in a thunderstorm? | lightning can hit tall things | Lightning can hit tall things, like trees. A building is a safer place to be. |
| 10 | A tornado warning comes on the radio. Where is the safest place to go? | the lowest floor, away from windows | Go to the lowest floor, away from windows. Strong wind can break glass. |
| 11 | A tornado is a ___. | spinning funnel of wind | A tornado is a spinning funnel of wind that reaches down from a storm cloud. |
| 12 | A hurricane is a giant storm that forms over ___. | warm ocean water | A hurricane forms over warm ocean water. The warm water gives the storm its power. |
| 13 | What happens to a puddle on a hot, sunny day? | it dries up | The hot sun warms the water, so the puddle dries up into the air. |
| 14 | You stand in bright sun, then you step under a big leafy tree. Where do you feel cooler? | in the shade | You feel cooler in the shade. The leafy tree blocks the sun's light. |
| 15 | Sunlight shines on a rock all afternoon. How does the rock feel? | warm | Sunlight warms what it shines on, so the rock feels warm. |
| 16 | Which season usually has the most hours of daylight? | summer | Summer has the most hours of daylight. The sun sets late on summer evenings. |
| 17 | In winter, the sun usually sets ___ than in summer. | earlier | In winter, the sun sets earlier than in summer, so the days are shorter. |
| 18 | What happens in the sky every single day? | the sun rises and sets | Every day, the sun rises in the morning and sets in the evening. |
| 19 | The Moon seems to change shape. About how long does it take to show all its shapes? | a month | The Moon shows all its shapes in about a month. Then it starts again. |
| 20 | Where does the sun come up in the morning? | in the east | The sun comes up in the east every morning and goes down in the west. |
| 21 | A thunderstorm is coming. What do the clouds look like? | tall and dark | Storm clouds are tall and dark. They are full of rain. |
| 22 | Hail is ___. | balls of ice from storm clouds | Hail is balls of ice that fall from storm clouds, even on a warm day. |
| 23 | A person whose job is to study the weather is a ___. | meteorologist | A meteorologist studies the weather and tells us the forecast. |

## Rocks, Soil & Sand: `sci_rock` level 1 (22 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Sand is made of tiny pieces of ___. | rock | Sand is made of tiny pieces of rock, broken down by water and wind. |
| 2 | Which one is the hardest? | a pebble | A pebble is a small rock, so it is the hardest one. |
| 3 | A very big rock is called a ___. | boulder | A very big rock is called a boulder. It is too big to lift. |
| 4 | A small, smooth, round rock from a river is a ___. | pebble | A pebble is a small, smooth, round rock, like the ones in a river. |
| 5 | Why are rocks in a river often smooth and round? | moving water rubs them for a long time | Moving water rubs river rocks for a long time. Their sharp edges wear away. |
| 6 | What is soil good for? | growing plants | Soil is good for growing plants. Roots hold on and get water there. |
| 7 | Which animal makes soil better by digging tunnels in it? | an earthworm | An earthworm digs tunnels in soil. The tunnels let air and water reach the roots. |
| 8 | Which kind of soil is sticky and can be shaped like dough when it is wet? | clay | Clay is sticky when it is wet, so you can shape it like dough. |
| 9 | You pour water on dry sand. What happens? | it soaks in quickly | Sand has lots of tiny spaces, so water soaks in quickly. |
| 10 | Fossils are often found inside ___. | rock | Fossils are often found inside rock. They are shapes and bones from long ago. |
| 11 | Which of these is NOT made of rock? | a wooden bench | A wooden bench is made of wood from trees, not rock. |
| 12 | Which material would make the best window? | glass | Glass makes the best window because you can see right through it. |
| 13 | Which material is best for a warm winter hat? | wool | Wool is soft and thick, so a wool hat keeps your head warm. |
| 14 | Which would keep you dry in the rain? | a plastic raincoat | Rain cannot soak through plastic, so a plastic raincoat keeps you dry. |
| 15 | Which would make the strongest walls for a house? | bricks | Bricks are hard and strong, so they make the strongest walls. |
| 16 | Which material bends and stretches easily? | rubber | Rubber bends and stretches easily, then goes back to its shape. |
| 17 | Most of the water on Earth is in the ___. | oceans | Most of Earth's water is in the oceans. Oceans cover most of the globe. |
| 18 | An earthquake shakes the ground for a few seconds. That is a ___ change to the land. | quick | An earthquake is a quick change. It shakes the land in just seconds. |
| 19 | A river slowly carves a deep canyon. How long does that take? | a very long time | Carving a deep canyon takes a very long time. Water wears rock away bit by bit. |
| 20 | Wind blows sand against a rock for many years. What happens to the rock? | it slowly wears away | Blowing sand rubs the rock, so it slowly wears away. |
| 21 | How can a farmer stop wind from blowing away soil? | plant rows of trees | Plant rows of trees. They block the wind, so it cannot blow the soil away. |
| 22 | Rain is washing a hill of dirt away. What can help hold the dirt in place? | planting grass | Planting grass helps. Grass roots hold the dirt in place when it rains. |

## Ramps & Wheels: `sci_mach` level 1 (22 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Which simple machine is a slanted surface that helps move things up? | a ramp | A ramp is a slanted surface. It helps you move heavy things up. |
| 2 | It is easier to push a heavy box up a ___ than to lift it straight up. | ramp | Pushing a box up a ramp takes a smaller push than lifting it straight up. |
| 3 | A wheel turns on a rod. What is the rod called? | an axle | The rod a wheel turns on is called an axle. |
| 4 | A seesaw is a kind of ___. | lever | A seesaw is a lever. It tips up and down on a middle point. |
| 5 | A rope on a flagpole goes over a small wheel at the top. That wheel is a ___. | pulley | That little wheel is a pulley. Pull the rope down, and the flag goes up. |
| 6 | An ax splits wood. Its sharp blade is a ___. | wedge | An ax blade is a wedge. Its thin, sharp edge pushes the wood apart. |
| 7 | Which simple machine is like a ramp wrapped around a pole? | a screw | A screw is like a ramp wrapped around a pole. Its ridges wind round and round. |
| 8 | Wagons and bikes are easy to move because they have ___. | wheels | Wheels roll, so wagons and bikes are easy to move. |
| 9 | A doorknob is a kind of ___. | wheel and axle | A doorknob is a wheel and axle. Turning the knob turns the rod inside. |
| 10 | A slide at the playground is shaped like a ___. | ramp | A slide is shaped like a ramp. It slants from high to low. |
| 11 | A shovel helps you lift dirt. It works like a ___. | lever | A shovel works like a lever. You push down on the handle to lift the dirt. |
| 12 | A doorstop is pushed under a door to hold it open. A doorstop is a ___. | wedge | A doorstop is a wedge. Its thin end slides under the door and holds it. |
| 13 | A jar lid twists on and off. The ridges on the lid work like a ___. | screw | A jar lid's ridges work like a screw. They twist to hold the lid tight. |
| 14 | Simple machines help us by making work ___. | easier | Simple machines make work easier, like a ramp for a heavy box. |
| 15 | You push a toy car softly, then hard. When does it go farther? | after the hard push | It goes farther after the hard push. A hard push makes the car go faster. |
| 16 | A ball rolls toward you and you push it back. What happens? | it goes back the other way | A push can change which way a ball moves, so it goes back the other way. |
| 17 | Pulling a sled on snow is easier than on grass. Why? | snow is smooth and slippery | Snow is smooth and slippery, so a sled slides easily. Grass rubs and slows it. |
| 18 | A shopping cart full of food is harder to push than an empty one. Why? | it is heavier | A full cart is heavier. Heavier things need a bigger push to move. |
| 19 | Which takes the smallest push to move? | a toy car with wheels | A toy car with wheels rolls easily, so it takes the smallest push. |
| 20 | A magnet pulls on which one? | a steel paper clip | A magnet pulls on some metals, like a steel paper clip. |
| 21 | What makes a swing go higher? | a bigger push | A bigger push makes a swing go higher. |
| 22 | Two ramps go up to the same step: a long, gentle ramp and a short, steep ramp. Which one is easier to push a wagon up? | the longer one | The longer, gentle ramp is easier. It needs a smaller push than the steep one. |

## Long Ago & Today: `civ_past` level 1 (22 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Long ago, before electric lights, people lit their homes with ___. | candles | Before electric lights, people lit their homes with candles. |
| 2 | Long ago, before cars, many people traveled on land by ___. | horse and wagon | Before cars, many people traveled on land by horse and wagon. |
| 3 | Long ago, people sent messages far away by writing ___. | letters | Long ago, people wrote letters. The mail carried them far away. |
| 4 | Long ago, people kept food cold in an icebox. Today we use a ___. | refrigerator | Today a refrigerator keeps food cold. Long ago, an icebox used a big block of ice. |
| 5 | Long ago, many children went to a school with ___. | one room for all grades | Many schools long ago had just one room. Children of all grades learned together. |
| 6 | Long ago, people washed clothes by hand on a ___. | washboard | Long ago, people scrubbed clothes by hand on a bumpy washboard. |
| 7 | Which of these is from long ago? | a horse-drawn wagon | A horse-drawn wagon is from long ago, before cars and buses. |
| 8 | Which one did people NOT have long ago? | cell phones | People long ago did not have cell phones. Phones like that are new. |
| 9 | Long ago, people cooked over a fire. Today many people cook on a ___. | stove | Today many people cook on a stove instead of over a fire. |
| 10 | Long ago, people used a spinning wheel to make ___. | yarn | A spinning wheel twists wool into yarn. People made clothes from the yarn. |
| 11 | Long ago, there were no big supermarkets. Many families got food by ___. | growing it on a farm | Many families long ago got food by growing it on their own farm. |
| 12 | What did children play long ago that children still play today? | tag | Children played tag long ago, and they still play it today. |
| 13 | Which is true about life long ago and today? | some things changed and some stayed the same | Some things changed, like lights and cars. Some stayed the same, like families and play. |
| 14 | Which word means the time that already happened? | past | The past is the time that already happened, like yesterday. |
| 15 | Which word means the time that has not happened yet? | future | The future is the time that has not happened yet, like tomorrow. |
| 16 | The time that is happening right now is called the ___. | present | The present is right now, the time that is happening today. |
| 17 | A timeline puts events in order by ___. | when they happened | A timeline puts events in order by when they happened, from first to last. |
| 18 | A calendar helps us keep track of ___. | days, weeks and months | A calendar helps us keep track of days, weeks and months. |
| 19 | How many days are in one week? | seven | One week has seven days, from Sunday to Saturday. |
| 20 | Many photos from long ago are in ___. | black and white | Many old photos are black and white. Most cameras back then could not show colors. |
| 21 | Which of these can show the history of your family? | old photos and letters | Old photos and letters show how your family lived long ago. |
| 22 | A museum is a place where we can see ___. | things from long ago | A museum keeps things from long ago, so we can see them and learn. |

## Goods & Jobs: `civ_work` level 1 (21 items)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Things people make or grow to sell, like bread and shoes, are called ___. | goods | Bread and shoes are goods. Goods are things people make or grow to sell. |
| 2 | Jobs people do to help others, like fixing teeth or cutting hair, are called ___. | services | Fixing teeth and cutting hair are services. A worker does a job for you. |
| 3 | Which of these is a good you can buy? | a loaf of bread | A loaf of bread is a good. You can hold it and take it home. |
| 4 | Which of these is a service someone does for you? | a haircut | A haircut is a service. A worker does the job for you. |
| 5 | A mail carrier brings letters to your home. That job is a ___. | service | Bringing the mail is a service. The mail carrier does a job for you. |
| 6 | A farmer who grows apples to sell is a ___. | producer | A farmer who grows apples to sell is a producer. Producers make or grow goods. |
| 7 | A person who buys and uses goods is called a ___. | consumer | A consumer buys and uses goods, like a family buying apples. |
| 8 | What does a factory do? | makes goods | A factory makes goods, like toys, cars and shoes. |
| 9 | A farmer grows wheat. A baker uses the wheat to make ___. | bread | Wheat is ground into flour, and a baker uses the flour to make bread. |
| 10 | Who fixes leaky pipes and sinks? | a plumber | A plumber fixes leaky pipes and sinks with tools like a wrench. |
| 11 | Who flies an airplane? | a pilot | A pilot flies an airplane and keeps it safe in the sky. |
| 12 | Who cooks meals in a restaurant? | a chef | A chef cooks meals in a restaurant kitchen. |
| 13 | Who fixes cars when they break? | a mechanic | A mechanic fixes cars when they break. |
| 14 | Who builds things out of wood, like tables and shelves? | a carpenter | A carpenter builds things out of wood, like tables and shelves, with a saw and hammer. |
| 15 | Most grown-ups work at jobs to ___. | earn money | Most grown-ups work to earn money. They use it to buy what they need. |
| 16 | You want a bike, but it costs more than you have. What can you do? | save your money | Save your money a little at a time, and soon you can buy the bike. |
| 17 | A place that keeps money safe is a ___. | bank | A bank keeps money safe until people need it. |
| 18 | Giving something to get something else back is called ___. | trading | Giving something to get something back is trading, like swapping a sticker for a ball. |
| 19 | The amount of money something costs is its ___. | price | The price is how much money something costs. |
| 20 | Coins and paper bills are kinds of ___. | money | Coins and paper bills are money. People use them to buy things. |
| 21 | Where do people go to buy food? | a grocery store | People buy food at a grocery store, like milk, bread and apples. |
