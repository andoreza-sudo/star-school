# Nature Trail (Pre-K and K): proposed "why" lines

status: reviewed owner 2026-11-28 (all lines approved in chat: "I approved all on your list"; question column of `sci_earth` 50 and `geo_world` 41 updated for the approved wording fixes of 2026-11-28, OWNER-DECISIONS-2026-11-28.md items 1 and 2, lines unchanged)

status: draft for owner review (not yet reviewed)

One spoken `after` line for every choice item of the Discover world `d_nature` (Nature Trail, `g:0`, `src/js/42-paths.js`):
`sci_life` 1, `sci_earth` 1, `sci_phys` 1, `geo_world` 1, `civ` 1. Items come from `src/data/d-disc.js` (the three science banks)
and `src/data/d-disc2-soc.js` (`geo_world`, `civ`) at level 1 (`genBank` draws by `lv`); `src/data/d-disc2-sci.js` adds only levels 2 and 3.
Sort, match, order and mark items (`d-disc3-kinds.js`, `d-disc4-kinds.js`) are not choice items and are left out.
No row here is built from a table, so there are no templates: every line is written by hand.

How the line is used (`src/js/50-round.js`): after a right answer it is said after the cheer; after a second miss it is said
**instead of** "The answer is ...". So every line names the right answer itself and reads fine either way. Same tone as the approved
grade-3 sample (`docs/drafts/WHY-LAB-READ.md`), cut down for 4 and 5 year olds: at most 14 words (longest here: 14), one or two short
sentences, words a kindergartner knows, something you can see, touch or do; no praise or "wrong", no questions, nothing against the
item's hint or the existing wrong-answer notes (`KD4WHY`). Every line is read aloud (all level 1 items are `aloud`).

Two RELA-YOUNG points shaped the lines:
- **Pre-K sees one wrong answer fewer** (`bankPre` drops the last one), so a line never names a wrong choice: it could name one the child never saw.
- **Rows marked `^` (g1)** are never given to Pre-K or K while other rows are left; they reach 1st graders who replay the trail.
  They are included and marked *(grade 1+)* after the question.

## Counts (for the recording estimate)

| Stop | Lines | of them grade 1+ | Characters |
|---|---|---|---|
| sci_life 1 | 95 | 1 | 5,765 |
| sci_earth 1 | 62 | 4 | 3,532 |
| sci_phys 1 | 51 | 2 | 2,855 |
| geo_world 1 | 65 | 16 | 3,641 |
| civ 1 | 65 | 7 | 3,699 |
| **Total** | **338** | **30** | **19,492** |

Written by hand: 338 lines, no templates. At about 3 KB of audio per short line, 338 lines is roughly 1.0 MB.

## Items worth a look (the items themselves, not the lines)

- `geo_world` 41: "People in the United States live on the continent of North America." Hawaii is not on any continent (it is in Oceania). The line here says only "The United States is on the continent of North America"; the question could say "Most people in the United States ...". Done (owner approved 2026-11-28): "People in most of the United States live on the continent of ___."
- `sci_earth` 50 and `geo_world` 60 are the same fact; `sci_earth` 50 says "Most of the Earth is covered by water": it is Earth's *surface* (as `geo_world` 60 says). Done (owner approved 2026-11-28): "Most of Earth's surface is covered by ___."

## Living Things: `sci_life` level 1 (95 items, 1 of them grade 1+)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Which one is alive? | a tree | A tree is alive. It drinks water, grows taller, and makes new leaves. |
| 2 | Which one is alive? | a puppy | A puppy is alive. It eats, drinks, grows, and runs around. |
| 3 | Which one is alive? | a daisy | A daisy is alive. It drinks water and grows from a tiny seed. |
| 4 | Which one is alive? | a goldfish | A goldfish is alive. It swims, eats fish food, and grows. |
| 5 | Which one is alive? | a butterfly | A butterfly is alive. It flies, sips from flowers, and lays eggs. |
| 6 | Which one is alive? | a worm | A worm is alive. It wiggles, eats bits of dirt and leaves, and grows. |
| 7 | Which one is NOT alive? | a rock | A rock is not alive. It never eats, drinks, or grows. |
| 8 | Which one is NOT alive? | a spoon | A spoon is not alive. It cannot eat, grow, or move by itself. |
| 9 | Which one is NOT alive? | a toy robot | A toy robot is not alive. It never eats, drinks, or grows. |
| 10 | Which one is NOT alive? | a bicycle | A bicycle is not alive. It moves only when someone pedals it. |
| 11 | Which one is NOT alive? | a blanket | A blanket is not alive. It keeps you warm, but it never grows. |
| 12 | Which one is NOT alive? | a snowman | A snowman is not alive. It is made of snow, and it melts. |
| 13 | Which one needs food and water to live? | a hamster | A hamster is alive, so it needs food and water every day. |
| 14 | Which thing do ALL living things do? | grow and change | All living things grow and change, like a tiny seed becoming a big plant. |
| 15 | A baby dog is called a ___. | puppy | A baby dog is a puppy. Puppies drink milk from their mom. |
| 16 | A baby cat is called a ___. | kitten | A baby cat is a kitten. Kittens play, purr, and grow into cats. |
| 17 | A baby cow is called a ___. | calf | A baby cow is a calf. A calf drinks milk from its mother. |
| 18 | A baby sheep is called a ___. | lamb | A baby sheep is a lamb. Lambs have soft, curly wool. |
| 19 | A baby horse is called a ___. | foal | A baby horse is a foal. A foal stands on long, wobbly legs. |
| 20 | A baby pig is called a ___. | piglet | A baby pig is a piglet. Piglets oink and stay close to their mom. |
| 21 | A baby chicken is called a ___. | chick | A baby chicken is a chick. Chicks are fluffy and say peep, peep. |
| 22 | A baby duck is called a ___. | duckling | A baby duck is a duckling. Ducklings swim behind their mother in a line. |
| 23 | A baby frog is called a ___. | tadpole | A baby frog is a tadpole. It swims in water with its tail. |
| 24 | A baby bear is called a ___. | cub | A baby bear is a cub. Cubs stay close to their mother bear. |
| 25 | A baby lion is called a ___. | cub | A baby lion is a cub. Lion cubs play and wrestle together. |
| 26 | A baby goat is called a ___. | kid | A baby goat is a kid. Kids love to jump and climb. |
| 27 | Which baby animal hatches from an egg? | a chick | A chick hatches from an egg. It pecks its way out of the shell. |
| 28 | A puppy grows up to be a ___. | dog | A puppy's mom and dad are dogs. A puppy grows into a dog. |
| 29 | A kitten grows up to be a ___. | cat | A kitten's mom and dad are cats. A kitten grows into a cat. |
| 30 | A tadpole grows up to be a ___. | frog | A tadpole grows legs and loses its tail. Then it is a frog. |
| 31 | Which animal is covered in feathers? | a duck | A duck is covered in feathers. They keep it warm and dry in water. |
| 32 | Which animal has fur? | a bear | A bear has thick, soft fur that keeps it warm. |
| 33 | Which animal has scales? | a fish | A fish has scales. They cover its body like tiny shiny tiles. |
| 34 | Which animal has a hard shell on its back? | a turtle | A turtle has a hard shell. It pulls its head inside to stay safe. |
| 35 | Which animal has thick wool? | a sheep | A sheep has thick wool. People make it into warm sweaters and socks. |
| 36 | What covers a bird's body? | feathers | Feathers cover a bird's body. They help it stay warm and fly. |
| 37 | What covers a fish's body? | scales | Scales cover a fish's body. They are smooth, slippery, and shiny. |
| 38 | What covers a dog's body? | fur | Fur covers a dog's body. You can pet its soft fur. |
| 39 | A turtle has a hard ___ on its back. | shell | A turtle has a hard shell on its back, like a suit of armor. |
| 40 | Which animal does NOT have fur? | a fish | A fish does not have fur. Its body is covered in scales. |
| 41 | Which animal lays eggs? | a hen | A hen lays eggs. The eggs we eat for breakfast come from hens. |
| 42 | What do wings and feathers help most birds do? | fly | Wings and feathers help most birds fly up into the sky. |
| 43 | Fur helps keep an animal ___. | warm | Fur keeps an animal warm, like a cozy coat on a cold day. |
| 44 | Where does a fish live? | in water | A fish lives in water. It swims with fins and breathes with gills. |
| 45 | The place where an animal lives is its ___. | habitat | An animal's home in nature is its habitat. It has food, water, and shelter. |
| 46 | Which animal lives in the ocean? | a whale | A whale lives in the ocean. It swims in the deep, salty sea. |
| 47 | Which animal lives in a pond? | a frog | A frog lives in a pond. It swims and hops on lily pads. |
| 48 | Which animal lives in a very cold, icy place? | a polar bear | A polar bear lives on cold ice and snow. Thick fur keeps it warm. |
| 49 | Which animal lives in a hot, dry desert? | a camel | A camel lives in the hot, dry desert. It can go days without drinking. |
| 50 | Which animal lives on a farm? | a cow | A cow lives on a farm. Farmers give it grass and hay to eat. |
| 51 | Which animal lives in a tree? | a monkey | A monkey lives in trees. It climbs and swings from branch to branch. |
| 52 | Where do many birds build their nests? | in trees | Many birds build nests in trees, high up and safe. |
| 53 | Where does a honeybee live? | in a hive | A honeybee lives in a hive with lots of other bees. |
| 54 | Where does a rabbit make its home? | in a burrow | A rabbit lives in a burrow, a hole it digs in the ground. |
| 55 | Which animal lives in a forest? | a deer | A deer lives in a forest. It eats leaves and hides among the trees. |
| 56 | A polar bear lives in a place that is ___. | cold and icy | A polar bear lives where it is cold and icy, near the North Pole. |
| 57 | A shark lives in the ___. | ocean | A shark lives in the ocean. It swims in salty sea water. |
| 58 | A cactus grows in the ___. | desert | A cactus grows in the desert. It can live a long time without rain. |
| 59 | A water lily grows in a ___. | pond | A water lily grows in a pond. It floats on the still water. |
| 60 | Which part of a plant is under the ground? | roots | Roots grow under the ground. They hold the plant in the soil. |
| 61 | Which part of a plant takes in water from the soil? | roots | Roots take in water from the soil, like straws for the plant. |
| 62 | Which part of a plant holds it up tall? | stem | The stem holds a plant up tall and carries water to the leaves. |
| 63 | The colorful part that makes seeds is the ___. | flower | The flower is the colorful part that makes seeds. Bees love to visit it. |
| 64 | Which part of a plant is usually green and flat? | leaf | A leaf is usually green and flat. It soaks up sunlight for the plant. |
| 65 | Leaves use sunlight to help a plant make its ___. *(grade 1+)* | food | Leaves use sunlight, air, and water to make the plant's food. |
| 66 | A new plant can grow from a ___. | seed | A new plant grows from a seed. Plant it, water it, and watch. |
| 67 | What do seeds need to start growing? | water and warmth | Seeds need water and warmth to start growing. Then a tiny root pokes out. |
| 68 | Which part of a plant is a carrot? | root | A carrot is a root. It grows down under the ground. |
| 69 | Which part of a plant is lettuce? | leaf | Each piece of lettuce is a leaf. We eat the green, crunchy leaves. |
| 70 | The pretty rose is the plant's ___. | flower | A rose is a flower. It has soft, colorful petals. |
| 71 | Where do most plants get their water? | from the soil | Most plants get water from the soil. Their roots drink it up. |
| 72 | Which part of a flower smells sweet and has bright colors? | petals | Petals are the bright, sweet-smelling parts of a flower. |
| 73 | The tall, strong middle part of a tree is its ___. | trunk | A tree's trunk is its tall, strong middle. Bark covers the outside. |
| 74 | What do plants need to grow? | sunlight and water | Plants need sunlight and water to grow. Without them, they droop. |
| 75 | What do animals need to live? | food, water and air | Animals need food, water, and air to live, just like you. |
| 76 | Which one do all living things need? | water | All living things need water. Without it, plants droop and animals get thirsty. |
| 77 | A plant on a dark shelf gets weak. What is it missing? | light | The plant is missing light. Plants need sunlight to grow strong. |
| 78 | A dog is thirsty. What does it need? | water | A thirsty dog needs water. Fill its bowl so it can drink. |
| 79 | A hungry kitten needs ___. | food | A hungry kitten needs food to grow big and strong. |
| 80 | A plant that never gets any water will ___. | droop and dry up | A plant that never gets water will droop and dry up. |
| 81 | What do we breathe in? | air | We breathe in air, all day and all night. |
| 82 | A shelter is ___. | a safe place to stay | A shelter is a safe place to stay, like a house, nest, or den. |
| 83 | Which one does a living thing NOT need to stay alive? | a video game | A video game is fun, but nobody needs one to stay alive. |
| 84 | Which body part do you use to see? | eyes | You see with your eyes. Close them, and everything goes dark. |
| 85 | Which body part do you use to hear? | ears | You hear with your ears. They catch sounds all around you. |
| 86 | Which body part do you use to smell? | nose | You smell with your nose, like when you sniff cookies baking. |
| 87 | Which body part do you use to taste? | tongue | You taste with your tongue. It can tell sweet from sour. |
| 88 | Which part of your body feels if something is soft or rough? | skin | Your skin feels if something is soft or rough when you touch it. |
| 89 | You smell a flower with your ___. | nose | You smell a flower with your nose. Breathe in slowly and sniff. |
| 90 | You taste ice cream with your ___. | tongue | You taste ice cream with your tongue when you lick it. |
| 91 | Which sense do you use to read a book? | sight | You read a book with sight. Your eyes see the words and pictures. |
| 92 | Which sense do you use to hear music? | hearing | You hear music with your sense of hearing. Your ears do the work. |
| 93 | Which sense tells you that a blanket is soft? | touch | Touch tells you a blanket is soft. You feel it with your skin. |
| 94 | Which sense tells you that a lemon is sour? | taste | Taste tells you a lemon is sour, the moment you bite it. |
| 95 | How many main senses do people have? | five | People have five main senses: sight, hearing, smell, taste, and touch. |

## Sky & Earth: `sci_earth` level 1 (62 items, 4 of them grade 1+)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | What do you wear on a rainy day? | a raincoat | A raincoat keeps you dry on a rainy day. Rain rolls right off. |
| 2 | What falls from clouds on a rainy day? | rain | Rain falls from clouds. Drops of water land on the ground. |
| 3 | Snow is frozen ___. | water | Snow is frozen water. Bring snow inside, and it melts into water. |
| 4 | A kite flies best on a ___ day. | windy | A kite flies best on a windy day. The wind lifts it up high. |
| 5 | What do we use to measure how hot or cold it is? | a thermometer | A thermometer measures how hot or cold it is. |
| 6 | A rainbow can appear when the sun shines after ___. | rain | A rainbow can appear when the sun shines after rain, through the leftover drops. |
| 7 | Which word tells about the weather? | cloudy | Cloudy tells about the weather. It means clouds fill the sky. |
| 8 | It is hot and bright and the sun is shining. What kind of day is it? | sunny | Hot and bright with the sun shining means it is a sunny day. |
| 9 | What kind of day is it when white flakes fall from the sky? | snowy | White flakes falling from the sky mean it is a snowy day. |
| 10 | Puddles, gray clouds and umbrellas. What kind of day is it? | rainy | Puddles, gray clouds, and umbrellas mean it is a rainy day. |
| 11 | Leaves and flags flutter and kites zoom up high. What kind of day is it? | windy | Fluttering leaves and zooming kites mean it is a windy day. |
| 12 | The sky is gray and full of clouds, but no rain is falling. What kind of day is it? | cloudy | A gray sky full of clouds, with no rain, is a cloudy day. |
| 13 | What do you wear on a cold, snowy day? | mittens | Mittens keep your hands warm on a cold, snowy day. |
| 14 | What can you hold over your head to stay dry in the rain? | an umbrella | An umbrella over your head keeps the rain off you. |
| 15 | Which one is NOT weather? | a tree | A tree is not weather. Weather is what the sky and air are doing. |
| 16 | Clouds are made of tiny drops of ___. *(grade 1+)* | water | Clouds are made of tiny drops of water, too small to see alone. |
| 17 | Which season is usually the coldest? | winter | Winter is usually the coldest season. It can bring ice and snow. |
| 18 | Which season is usually the hottest? | summer | Summer is usually the hottest season, time for shorts and sunscreen. |
| 19 | In which season do flowers start to bloom? | spring | Flowers start to bloom in spring, when the days get warmer. |
| 20 | In which season do many leaves turn red and orange and drop? | fall | In fall, many leaves turn red and orange and drop to the ground. |
| 21 | How many seasons are in a year? | four | A year has four seasons: spring, summer, fall, and winter. |
| 22 | Which season comes after winter? | spring | Spring comes after winter. The snow melts and flowers start to grow. |
| 23 | Which season comes after spring? | summer | Summer comes after spring. The days get long and hot. |
| 24 | Which season comes after summer? | fall | Fall comes after summer. The air gets cool and leaves drop. |
| 25 | Which season comes after fall? | winter | Winter comes after fall. The days get cold and short. |
| 26 | We build snowmen in the ___. | winter | We build snowmen in winter, when snow covers the ground. |
| 27 | Swimming at the beach is most fun in the ___. | summer | Summer is the hot season, so swimming at the beach is most fun then. |
| 28 | Mittens, hot cocoa and a snowman. Which season is it? | winter | Mittens, hot cocoa, and a snowman all mean it is winter. |
| 29 | When can we see stars in the sky? | at night | We see stars at night, when the sky is dark. |
| 30 | The sun rises in the ___. | morning | The sun rises in the morning, and the sky gets light. |
| 31 | The sun sets in the ___. | evening | The sun sets in the evening, and then it gets dark. |
| 32 | Which part of the day is dark? | night | Night is the dark part of the day, when we sleep. |
| 33 | During the day, most of our light comes from the ___. | sun | During the day, most of our light comes from the sun. |
| 34 | Which one shines in the night sky? | the moon | The moon shines in the night sky while we sleep. |
| 35 | Which animal is usually awake at night? | an owl | An owl is usually awake at night. It sleeps during the day. |
| 36 | A shadow is made when something blocks the ___. | light | A shadow is made when something blocks the light, like your hand. |
| 37 | Day ends and night begins when the sun ___. | goes down | Night begins when the sun goes down and the sky gets dark. |
| 38 | What time of day is it when the sun is high in the sky? | noon | At noon, the sun is high in the sky. It is lunchtime. |
| 39 | Which one is NOT in the sky at night? | a rainbow | A rainbow needs sunshine, so you do not see one at night. |
| 40 | The sun is a ___. | star | The sun is a star. It is the closest star to us. |
| 41 | Which one gives us heat and light? | the sun | The sun gives us heat and light. Feel it warm your face. |
| 42 | The moon shines because light from the ___ bounces off it. *(grade 1+)* | sun | The moon makes no light. Light from the sun bounces off it. |
| 43 | What shape does a full moon look like? | a circle | A full moon looks like a big, round circle. |
| 44 | Which one twinkles in the night sky? | stars | Stars twinkle in the night sky, like tiny blinking lights. |
| 45 | How does the sun make us feel on a bright summer day? | warm | The sun makes us feel warm on a bright summer day. |
| 46 | The sun looks small because it is very ___ away. *(grade 1+)* | far | The sun is huge, but it is very far away, so it looks small. |
| 47 | The star closest to Earth is the ___. *(grade 1+)* | sun | The sun is the star closest to Earth, so it looks big and bright. |
| 48 | The sun gives our world ___. | light and heat | The sun gives our world light and heat, every single day. |
| 49 | What is the moon mostly made of? | rock | The moon is mostly rock. Its ground is gray, bumpy, and dusty. |
| 50 | Most of Earth's surface is covered by ___. | water | Water covers most of the Earth. Look at a globe: it is mostly blue. |
| 51 | A very big body of salty water is called ___. | ocean | An ocean is a very big body of salty water. |
| 52 | Water that flows along in a long line is a ___. | river | A river is water that flows along in a long line. |
| 53 | Land with water all around it is called ___. | island | An island is land with water all around it. |
| 54 | A big body of water with land all around it is a ___. | lake | A lake is a big body of water with land all around it. |
| 55 | A very tall, rocky piece of land is a ___. | mountain | A mountain is very tall, rocky land. It takes a long time to climb. |
| 56 | The low land between mountains is a ___. | valley | A valley is the low land between mountains. |
| 57 | A small, round bump of land is a ___. | hill | A hill is a small, round bump of land. You can roll down one. |
| 58 | Sand along the edge of the ocean is a ___. | beach | A beach is the sand along the edge of the ocean. |
| 59 | A very dry place with lots of sand is a ___. | desert | A desert is a very dry place with lots of sand and little rain. |
| 60 | Ocean water tastes ___. | salty | Ocean water tastes salty, because it has lots of salt in it. |
| 61 | Which one is NOT a body of water? | a hill | A hill is land, not water. You can walk up a hill. |
| 62 | Which one is land, not water? | a mountain | A mountain is land, not water. You can climb up a mountain. |

## Push, Pull & Stuff: `sci_phys` level 1 (51 items, 2 of them grade 1+)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Kicking a ball is a ___. | push | Kicking a ball is a push. Your foot sends it away from you. |
| 2 | Pulling a wagon by its handle is a ___. | pull | Pulling a wagon is a pull. You tug the handle toward you. |
| 3 | Pushing a friend on a swing is a ___. | push | Pushing a swing is a push. Your hands send it away from you. |
| 4 | Opening a drawer by its knob is a ___. | pull | Opening a drawer is a pull. You tug the knob toward you. |
| 5 | Closing a door by pressing on it is a ___. | push | Closing a door by pressing on it is a push, away from you. |
| 6 | Which one is a pull? | tugging a rope | Tugging a rope is a pull. You bring the rope toward you. |
| 7 | Which one is a push? | pushing a stroller | Pushing a stroller is a push. Your hands move it away from you. |
| 8 | A push or a pull can make an object ___. | move | A push or a pull can make an object move, like a kicked ball. |
| 9 | What do we call a push or a pull? | a force | A push or a pull is called a force. |
| 10 | Which push will send a ball the farthest? | a big push | A big push sends a ball the farthest. Push hard, and it zooms. |
| 11 | A ball rolls on the grass and nobody pushes it again. What happens? | it slows down and stops | A rolling ball slows down and stops. The grass rubs against it. |
| 12 | You let go of a ball. Which way does it fall? | down | A ball you let go of falls down to the ground. |
| 13 | Which one is soft? | a pillow | A pillow is soft. It squishes when you squeeze it. |
| 14 | Which one is hard? | a rock | A rock is hard. Squeeze it, and it does not squish. |
| 15 | Which one is rough? | sandpaper | Sandpaper is rough. It feels scratchy and bumpy under your fingers. |
| 16 | Which one is smooth? | a glass marble | A glass marble is smooth. Your finger slides right over it. |
| 17 | Which one is shiny? | a mirror | A mirror is shiny. Light bounces off it, and you see yourself. |
| 18 | Which one is bendy? | a rubber band | A rubber band is bendy. It stretches and bends, then snaps back. |
| 19 | Which one can you see through? | a window | You can see through a window. Its clear glass lets light in. |
| 20 | A log from a tree is made of ___. | wood | A log is made of wood. Wood comes from trees. |
| 21 | A window is made of ___. | glass | A window is made of glass, so you can see through it. |
| 22 | A woolly sweater is made from the ___ of a sheep. | wool | A woolly sweater is made from a sheep's wool. |
| 23 | Which one would float on water? | a rubber duck | A rubber duck floats on water. It is light and full of air. |
| 24 | Which one would sink in water? | a rock | A rock sinks in water. It is heavy for its size. |
| 25 | Which one soaks up water best? | a sponge | A sponge soaks up water best. Its tiny holes fill with water. |
| 26 | What could keep you dry in the rain? | a raincoat | A raincoat keeps you dry. Rain slides right off it. |
| 27 | Which one can you bend easily? | paper | Paper bends easily. You can fold it in half. |
| 28 | How do you make sound with a drum? | hit it | You hit a drum to make a sound. Tap it and hear it boom. |
| 29 | When you pluck a guitar string you can see it ___. | shake | A plucked guitar string shakes back and forth. That shaking makes the sound. |
| 30 | Which one is the loudest? | a fire truck siren | A fire truck siren is the loudest. It is loud so everyone hears it. |
| 31 | Which one is the quietest? | a whisper | A whisper is the quietest. It is soft and hushed. |
| 32 | Which one makes its own light? | a flashlight | A flashlight makes its own light. Click it on, and it shines. |
| 33 | Which one makes its own light? | the sun | The sun makes its own light. It is a giant, glowing star. |
| 34 | What do you see when something blocks the light? | a shadow | When something blocks the light, you see a shadow. |
| 35 | A mirror ___ light so you can see yourself. *(grade 1+)* | bounces | A mirror bounces light back, so you can see yourself. |
| 36 | Which one can you hear but NOT hold in your hand? | a song | You can hear a song, but you cannot hold it in your hand. |
| 37 | If you hit a bell harder, the sound gets ___. | louder | Hit a bell harder, and the sound gets louder. |
| 38 | In a dark room, what helps you see? | a flashlight | A flashlight helps you see in a dark room. It lights the way. |
| 39 | Which one makes a sound when you shake it? | a rattle | A rattle makes a sound when you shake it, from the bits inside. |
| 40 | Which one is a liquid? | water | Water is a liquid. You can pour it, and it splashes. |
| 41 | Which one is a solid? | a ball | A ball is a solid. It keeps its shape, even when you hold it. |
| 42 | Which one keeps its shape on a table? | a block | A block is a solid, so it keeps its shape on a table. |
| 43 | Which one spreads out into a puddle if you spill it? | juice | Juice is a liquid. Spill it, and it spreads into a puddle. |
| 44 | Which one can be poured into a cup? | milk | Milk is a liquid, so you can pour it into a cup. |
| 45 | Ice is water that is ___. | frozen | Ice is frozen water. Water turns to ice when it gets very cold. |
| 46 | When ice gets warm it ___. | melts | When ice gets warm, it melts back into water. |
| 47 | Water put in the freezer becomes ___. | ice | Water in the freezer becomes ice. It gets cold and hard. |
| 48 | Which one is a solid? | ice | Ice is a solid. It keeps its shape until it melts. |
| 49 | Which one is a liquid? | honey | Honey is a liquid. It pours slowly, but it still pours. |
| 50 | Which one is NOT a liquid? | a crayon | A crayon is not a liquid. It is a solid that keeps its shape. |
| 51 | A liquid takes the shape of the ___ it is poured into. *(grade 1+)* | container | A liquid takes the shape of its container, like juice in a cup. |

## Maps & Land: `geo_world` level 1 (65 items, 16 of them grade 1+)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | On a compass, the letter N stands for ___. | north | On a compass, the letter N stands for north. |
| 2 | On most maps, north is at the ___ of the map. | top | On most maps, north is at the top. |
| 3 | On most maps, south is at the ___ of the map. | bottom | On most maps, south is at the bottom, across from north. |
| 4 | On most maps, east is on the ___ side of the map. | right | On most maps, east is on the right side. |
| 5 | On most maps, west is on the ___ side of the map. | left | On most maps, west is on the left side. |
| 6 | The Sun comes up in the east and goes down in the ___. | west | The Sun comes up in the east and goes down in the west. |
| 7 | The opposite of north is ___. | south | South is the opposite of north. They point opposite ways. |
| 8 | The opposite of east is ___. | west | West is the opposite of east. They point opposite ways. |
| 9 | If you face north, east is on your ___. *(grade 1+)* | right | When you face north, east is on your right side. |
| 10 | If you face north, west is on your ___. *(grade 1+)* | left | When you face north, west is on your left side. |
| 11 | A map is a drawing of a place as seen from ___. | above | A map shows a place from above, like a bird flying over it. |
| 12 | The tool that shows which way is north is a ___. | compass | A compass shows which way is north. Its needle points north. |
| 13 | A small picture on a map, such as a tree or a house, is a ___. | symbol | A small picture on a map, like a tree, is a symbol. |
| 14 | A map key tells you what the ___ on the map mean. | symbols | A map key tells what the symbols on the map mean. |
| 15 | Which one is a direction word? | south | South is a direction word, like north, east, and west. |
| 16 | A map of your classroom shows ___. | where things are | A classroom map shows where things are, like desks and the door. |
| 17 | Which one is a compass direction? | west | West is a compass direction, like north, east, and south. |
| 18 | If you walk toward the place where the Sun sets, you are walking ___. *(grade 1+)* | west | The Sun sets in the west, so walking toward it is walking west. |
| 19 | On a map, the top is north. Which way is the bottom of the map? | south | If the top is north, the bottom of the map is south. |
| 20 | A very tall landform with a peak is a ___. | mountain | A mountain is a very tall landform with a pointy peak on top. |
| 21 | A low area of land between mountains or hills is a ___. | valley | A valley is low land between mountains or hills. |
| 22 | Land that has water all around it is called ___. | island | An island is land with water all around it. |
| 23 | A big flat area of land is a ___. | plain | A plain is a big, flat area of land, flat like a table. |
| 24 | A hill is ___ than a mountain. | smaller | A hill is smaller than a mountain. A mountain is much taller. |
| 25 | A large area of very dry land with little rain is a ___. | desert | A desert is very dry land that gets little rain. |
| 26 | A body of water with land all around it is a ___. *(grade 1+)* | lake | A lake is a body of water with land all around it. |
| 27 | A stream of water that flows across the land to the sea is a ___. | river | A river is water that flows across the land to the sea. |
| 28 | A mountain that can erupt with hot melted rock is a ___. | volcano | A volcano is a mountain that can erupt with hot, melted rock. |
| 29 | Land with water on three sides is a ___. *(grade 1+)* | peninsula | A peninsula is land with water on three sides. One side touches more land. |
| 30 | A deep, narrow valley with steep sides, often cut by a river, is a ___. *(grade 1+)* | canyon | A canyon is a deep valley with steep sides, often cut by a river. |
| 31 | The sandy or rocky land beside the sea is a ___. | beach | A beach is the sandy or rocky land beside the sea. |
| 32 | Which one is NOT a landform? | a cloud | A cloud is not a landform. It floats in the sky, not on land. |
| 33 | Which one is a body of water? | an ocean | An ocean is a body of water, a huge, salty sea. |
| 34 | A flat-topped area of high land is a ___. *(grade 1+)* | plateau | A plateau is high land with a flat top, like a table. |
| 35 | A river that drops over a high cliff makes a ___. | waterfall | A river dropping over a high cliff makes a waterfall. |
| 36 | A part of the ocean that cuts into the land is a ___. *(grade 1+)* | bay | A bay is a part of the ocean that cuts into the land. |
| 37 | Which landform is usually the highest? | a mountain | A mountain is usually the highest landform, with a peak way up high. |
| 38 | How many continents are there? | seven | There are seven continents. You can count them on seven fingers. |
| 39 | Which continent is the biggest? | Asia | Asia is the biggest continent. It has the most land. |
| 40 | Which continent is the coldest and covered in ice? | Antarctica | Antarctica is the coldest continent. Thick ice covers almost all of it. |
| 41 | People in most of the United States live on the continent of ___. | North America | The United States is on the continent of North America. |
| 42 | Which continent has the Amazon rain forest? | South America | The Amazon rain forest is in South America. It is hot, wet, and green. |
| 43 | Which continent is mostly one country? *(grade 1+)* | Australia | Almost all of the continent of Australia is one country, also called Australia. |
| 44 | Which continent has the Sahara Desert? | Africa | The Sahara Desert is in Africa. It is huge, hot, and sandy. |
| 45 | Giraffes live in the wild on the continent of ___. | Africa | Giraffes live in the wild in Africa, eating leaves from tall trees. |
| 46 | The South Pole is on the continent of ___. | Antarctica | The South Pole is in Antarctica, the icy land at the bottom of Earth. |
| 47 | China is on the continent of ___. | Asia | China is on the continent of Asia. |
| 48 | Mexico is on the continent of ___. | North America | Mexico is in North America, just south of the United States. |
| 49 | Brazil is on the continent of ___. | South America | Brazil is in South America. The Amazon rain forest is there. |
| 50 | France is on the continent of ___. | Europe | France is on the continent of Europe. |
| 51 | A continent is a very large piece of ___. | land | A continent is a very large piece of land. Earth has seven. |
| 52 | Africa, Antarctica, Asia, Australia, Europe, North America and ___ are the seven continents. *(grade 1+)* | South America | The seventh continent is South America. It is south of North America. |
| 53 | Which one of these is a continent? *(grade 1+)* | Europe | Europe is a continent, a big piece of land with many countries. |
| 54 | Which continent has the most people? *(grade 1+)* | Asia | Asia has the most people of any continent. |
| 55 | Which is the biggest ocean? | the Pacific Ocean | The Pacific Ocean is the biggest ocean on Earth. |
| 56 | Which is the smallest ocean? *(grade 1+)* | the Arctic Ocean | The Arctic Ocean is the smallest ocean. It is cold and icy. |
| 57 | Which ocean is between North America and Europe? | the Atlantic Ocean | The Atlantic Ocean lies between North America and Europe. |
| 58 | Which ocean touches the west coast of the United States? | the Pacific Ocean | The Pacific Ocean touches the west coast of the United States. |
| 59 | Which ocean touches the east coast of the United States? | the Atlantic Ocean | The Atlantic Ocean touches the east coast of the United States. |
| 60 | Most of Earth's surface is covered by ___. | water | Water covers most of Earth's surface. A globe looks mostly blue. |
| 61 | Which one is an ocean? | the Atlantic | The Atlantic is an ocean, a huge body of salty water. |
| 62 | Ocean water tastes ___. | salty | Ocean water tastes salty. It has lots of salt in it. |
| 63 | Which ocean is at the very top of the world, around the North Pole? *(grade 1+)* | the Arctic Ocean | The Arctic Ocean is at the top of the world, around the North Pole. |
| 64 | Which ocean flows all the way around Antarctica? *(grade 1+)* | the Southern Ocean | The Southern Ocean flows all the way around Antarctica. |
| 65 | Earth's five oceans are the Pacific, Atlantic, Indian, Arctic and ___. *(grade 1+)* | Southern | The fifth ocean is the Southern Ocean. It circles Antarctica. |

## Our Community: `civ` level 1 (65 items, 7 of them grade 1+)

| # | Question | Answer | Why (proposed) |
|---|---|---|---|
| 1 | Who helps put out fires? | a firefighter | A firefighter puts out fires with water from a big hose. |
| 2 | Who helps keep us safe in our town? | a police officer | A police officer helps keep everyone in our town safe. |
| 3 | Who helps sick people feel better? | a doctor | A doctor helps sick people feel better and stay healthy. |
| 4 | Who brings letters and packages to our homes? | a mail carrier | A mail carrier brings letters and packages to our homes. |
| 5 | Who teaches students at school? | a teacher | A teacher teaches students at school, like reading and counting. |
| 6 | Who takes care of your teeth? | a dentist | A dentist takes care of your teeth and helps keep them clean. |
| 7 | Who grows food for us on a farm? | a farmer | A farmer grows food for us, like corn, apples, and carrots. |
| 8 | Who drives the big yellow bus to school? | a bus driver | A bus driver drives the big yellow bus to school and home. |
| 9 | Who helps you find and borrow books? | a librarian | A librarian helps you find books and borrow them from the library. |
| 10 | Who takes care of sick pets and farm animals? | a veterinarian | A veterinarian, or vet, takes care of sick pets and farm animals. |
| 11 | Who builds houses and buildings? | a builder | A builder builds houses and buildings with wood, bricks, and tools. |
| 12 | Who collects the trash and recycling? | a sanitation worker | A sanitation worker collects the trash and recycling from our homes. |
| 13 | Community helpers are people who ___. | do jobs that help others | Community helpers do jobs that help others, like teaching or putting out fires. |
| 14 | Who makes bread and cakes in a bakery? | a baker | A baker makes bread and cakes in a bakery. |
| 15 | Why do we have rules at school? | to keep everyone safe and fair | School rules keep everyone safe and fair, so we can all learn. |
| 16 | What should you do before you cross a street? | stop and look both ways | Before you cross a street, stop and look both ways for cars. |
| 17 | At a red light, cars must ___. | stop | At a red light, cars must stop and wait. |
| 18 | A rule made for everyone in a town, state or country is called a ___. *(grade 1+)* | law | A rule for everyone in a town, state, or country is a law. |
| 19 | Who must follow the law? | everyone | Everyone must follow the law, kids and grown-ups too. |
| 20 | A good rule for the playground is to ___. | take turns | Taking turns is a good playground rule. Everyone gets to play. |
| 21 | If someone breaks a rule, there is a ___. *(grade 1+)* | consequence | Breaking a rule brings a consequence, like losing a turn. |
| 22 | Wearing a seat belt is a rule that keeps you ___. | safe | A seat belt keeps you safe in the car. |
| 23 | Raising your hand in class helps everyone ___. | get a turn to talk | Raising your hand helps everyone get a turn to talk. |
| 24 | Which is a fair way to share a toy? | take turns | Taking turns is a fair way to share. Everyone gets a turn. |
| 25 | A good citizen follows the rules and ___. | helps others | A good citizen follows the rules and helps others. |
| 26 | Voting is a fair way for a group to ___. | make a choice | Voting is a fair way for a group to make a choice. Everyone counts. |
| 27 | Walking in the hallway at school helps keep everyone ___. | safe | Walking in the hallway keeps everyone safe from bumps and falls. |
| 28 | The flag of the United States has ___ stripes. | 13 | The United States flag has 13 stripes, red and white. |
| 29 | The flag of the United States has ___ stars. | 50 | The United States flag has 50 stars, one for each state. |
| 30 | Each star on the United States flag stands for a ___. | state | Each star on the flag stands for a state. There are 50 stars. |
| 31 | The 13 stripes on the flag stand for the first 13 ___. *(grade 1+)* | colonies | The 13 stripes stand for the first 13 colonies, where our country began. |
| 32 | The Statue of Liberty is a symbol of ___. | freedom | The Statue of Liberty is a symbol of freedom. Liberty means freedom. |
| 33 | The bald eagle is a symbol of the ___. | United States | The bald eagle is a symbol of the United States. |
| 34 | The colors of the United States flag are red, white and ___. | blue | The flag's colors are red, white, and blue. |
| 35 | The Statue of Liberty holds a ___ in her raised hand. | torch | The Statue of Liberty holds a torch up high in her hand. |
| 36 | A symbol is a picture or thing that stands for an ___. *(grade 1+)* | idea | A symbol stands for an idea, like a heart stands for love. |
| 37 | A red eight-sided sign on a street corner tells drivers to ___. | stop | A red eight-sided sign is a stop sign. It tells drivers to stop. |
| 38 | A national anthem is a ___ about a country. *(grade 1+)* | song | A national anthem is a song about a country. |
| 39 | Which one is a United States symbol? | the bald eagle | The bald eagle is a symbol of the United States, strong and free. |
| 40 | The White House is where the President lives and ___. | works | The President lives and works in the White House. |
| 41 | Washington, D.C. is the ___ of the United States. *(grade 1+)* | capital | Washington, D.C. is the capital of the United States. Our country's leaders work there. |
| 42 | Which is a need? | food | Food is a need. Everyone must eat to live and grow. |
| 43 | Which is a want? | a new toy | A new toy is a want. It is fun, but not a must-have. |
| 44 | Which is a need? | clean water | Clean water is a need. We must drink it to stay healthy. |
| 45 | Which is a want? | a game | A game is a want. It is fun, but we can live without it. |
| 46 | People need ___ to stay safe from the weather. | shelter | People need shelter, like a home, to stay safe from the weather. |
| 47 | Food, water, clothes and a home are all ___. | needs | Food, water, clothes, and a home are needs. We must have them. |
| 48 | Things we would like to have but can live without are ___. | wants | Things we would like but can live without are wants. |
| 49 | A need is something you must have to ___. | live and stay healthy | A need is something you must have to live and stay healthy. |
| 50 | Which is a need on a freezing day? | a warm coat | A warm coat is a need on a freezing day. It keeps you warm. |
| 51 | Which is a want? | a toy robot | A toy robot is a want. It is fun, but not a must-have. |
| 52 | Saving money means keeping some to use ___. | later | Saving money means keeping some to use later. |
| 53 | A community is a group of people who ___. | live, work or play in the same place | A community is people who live, work, or play in the same place. |
| 54 | Where can you borrow books for free? | a library | You can borrow books for free at a library, then bring them back. |
| 55 | A big place with many people and tall buildings is a ___. | city | A city is a big place with many people and tall buildings. |
| 56 | A town park is a place for everyone to ___. | share and enjoy | A town park is for everyone to share and enjoy. |
| 57 | People in a community can help each other by ___. | working together | People in a community help each other by working together. |
| 58 | A mayor is the leader of a ___. *(grade 1+)* | town or city | A mayor is the leader of a town or city. |
| 59 | A principal is the leader of a ___. | school | A principal is the leader of a school. |
| 60 | Which is a way to be a good neighbor? | helping with a chore | Helping with a chore is a way to be a good neighbor. |
| 61 | What do we call the people who live near you? | neighbors | The people who live near you are your neighbors. |
| 62 | A fire station is where ___ work. | firefighters | Firefighters work at a fire station, where the fire trucks wait. |
| 63 | A post office is where you can ___. | mail a letter | At a post office, you can mail a letter. |
| 64 | A hospital is a place where ___. | sick people get care | A hospital is where sick people get care from doctors and nurses. |
| 65 | A bus or a train helps people ___. | get from place to place | A bus or a train helps people get from place to place. |
